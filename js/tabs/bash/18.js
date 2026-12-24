// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "الأجهزة اللي معاك على الشبكة",
      l: 2,
      projects: [
        { lvl: 'صغير', t: R`أجهزة البيت بأساميها`, what: R`ملف [[names.txt]] فيه [[MAC اسم]] لكل جهاز تعرفه، وأمر بيعمل [[arp-scan --localnet --plain]] ويحط الاسم جنب كل جهاز بـ [[awk]] (اقرا الملف الأول في array زي تمرين [[awk]])، واللي مش معروف يكتب قدامه «؟». من درس «nmap -sn و arp-scan».`, done: R`كل جهاز معروف بيظهر باسمه، والمجهول بـ «؟»، وعدد السطور بيساوي عدد الأجهزة في [[arp-scan]] من غير [[awk]].`, sol: R`~~~text names.txt
02:00:00:00:01:01 router
02:00:00:00:01:14 nas
02:00:00:00:01:28 printer
~~~

~~~bash who.sh
#!/usr/bin/env bash
# who.sh: الأجهزة اللي على الشبكة بأساميها من names.txt، والمجهول بعلامة ؟
# (cd / عشان arp-scan بيدوّر على ملف الشركات في الفولدر الحالي الأول، ومن فولدر صلاحياته 750 زي الـ home بيطبع WARNING ومبيعرفش الشركات)
set -euo pipefail
NAMES=$__{1:-names.txt}
(cd / && sudo arp-scan --localnet --plain) |
  awk -F'\t' -v OFS='\t' '
    NR == FNR { split($0, f, " "); name[tolower(f[1])] = f[2]; next }
    { mac = tolower($2); print $1, $2, (mac in name ? name[mac] : "؟") }
  ' "$NAMES" -
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (معمل «شبكة بيت» في Docker: 192.168.1.0/24، راوتر ونَاس وطابعة وكمبيوتر مكتب بـ MAC من عندنا 02:00:00:00:01:xx، وانت على laptop)
ali@laptop:~/home-net$ cat names.txt
02:00:00:00:01:01 router
02:00:00:00:01:14 nas
02:00:00:00:01:28 printer
ali@laptop:~/home-net$ shellcheck who.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@laptop:~/home-net$ bash who.sh
192.168.1.1	02:00:00:00:01:01	router
192.168.1.20	02:00:00:00:01:14	nas
192.168.1.30	02:00:00:00:01:1e	؟
192.168.1.40	02:00:00:00:01:28	printer
ali@laptop:~/home-net$ bash who.sh | wc -l; (cd / && sudo arp-scan --localnet --plain) | wc -l
4
4
~~~

**هتشوف إيه:** كل جهاز في سطر: الـ IP والـ MAC والاسم. التلاتة اللي في [[names.txt]] بأساميهم، والـ desk (مش في الملف) قدامه [[؟]]. وعدد السطور 4 زي arp-scan لوحده بالظبط، يعني مفيش جهاز اتشال ولا اتكرر.

**كل جزء بيعمل إيه:**
- **[[(cd / && sudo arp-scan --localnet --plain)]]:** الـ [[cd /]] جوه قوسين (subshell) عشان arp-scan بيدوّر على ملف الشركات في الفولدر الحالي الأول، ومن فولدر جوه الـ home (750) بيطبع WARNING ومبيعرفش الشركات (درس «nmap -sn و arp-scan»). والقوسين بيخلّوا الـ cd ميأثرش على باقي السكربت.
- **[[awk ... "$NAMES" -]]:** awk بيقرا ملفين ورا بعض: [[names.txt]] الأول، وبعدين [[-]] (يعني stdin: ناتج arp-scan).
- **[[NR == FNR]]:** صح في الملف الأول بس ([[NR]] العداد الكلي و [[FNR]] عداد الملف الحالي). فيه بنملى [[name[mac] = اسم]] و [[next]] بيعدّي للسطر اللي بعده.
- **[[tolower]]:** arp-scan بيطبع الـ MAC small، و [[names.txt]] ممكن تكتبه capital، فبنوحّد قبل المقارنة.
- **[[(mac in name ? name[mac] : "؟")]]:** لو الـ MAC في الـ array الاسم، وإلا [[؟]].
- **[[-F'\t' -v OFS='\t']]:** الفاصل tab في الدخول والخروج، فالناتج ينفع يتقطع بـ [[cut -f3]].

**الغلطة الشائعة:** تكتب الـ MACs في [[names.txt]] بـ [[-]] زي ويندوز ([[02-00-00-00-01-14]]): مفيش ولا جهاز هيتطابق والكل هيطلع [[؟]]. اكتبها بـ [[:]] زي arp-scan، أو زوّد [[gsub(/-/, ":", f[1])]] في أول جزء.

~~~text اتشغّل فعلًا (نفس اللابتوب: names.txt بـ - بدل :)
ali@laptop:~/home-net$ sed 's/:/-/g' names.txt > names-dash.txt; cat names-dash.txt; bash who.sh names-dash.txt
02-00-00-00-01-01 router
02-00-00-00-01-14 nas
02-00-00-00-01-28 printer
192.168.1.1	02:00:00:00:01:01	؟
192.168.1.20	02:00:00:00:01:14	؟
192.168.1.30	02:00:00:00:01:1e	؟
192.168.1.40	02:00:00:00:01:28	؟
~~~` },
        { lvl: 'صغير', t: R`صحّي الجهاز باسمه`, what: R`[[alias wake-pc='wakeonlan -i 192.168.1.255 AA:BB:...']] في [[~/.bashrc]] بالـ MAC الحقيقي بتاع جهازك. من درس «wakeonlan و ethtool».`, done: R`[[wake-pc]] بيطبع [[Sending magic packet]]، والجهاز بيصحى، وبعد دقيقة [[ping -c 1]] عليه بيرد.`, sol: R`~~~bash ~/.bashrc
alias wake-pc='wakeonlan -i 192.168.1.255 02:00:00:00:01:1e'
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل؛ الـ desk «نايم»: مبيردش على أي حاجة غير magic packet، ولما يوصله بيقوم بعد 12 ثانية كأنه بيعمل boot)
ali@laptop:~/home-net$ echo "alias wake-pc='wakeonlan -i 192.168.1.255 02:00:00:00:01:1e'" >> ~/.bashrc; tail -1 ~/.bashrc
alias wake-pc='wakeonlan -i 192.168.1.255 02:00:00:00:01:1e'
ali@laptop:~/home-net$ ping -c 1 -W 1 192.168.1.30 | tail -2
1 packets transmitted, 0 received, 100% packet loss, time 0ms

--- ترمنال جديد (bash تفاعلي، فبيقرا ~/.bashrc)
ali@laptop:~/home-net$ script -qec "bash -ic 'wake-pc'" /dev/null | tr -d '\r'
Sending magic packet to 192.168.1.255:9 with 02:00:00:00:01:1e
ali@laptop:~/home-net$ sleep 60; ping -c 1 -W 1 192.168.1.30 | tail -2
1 packets transmitted, 1 received, 0% packet loss, time 0ms
rtt min/avg/max/mdev = 0.173/0.173/0.173/0.000 ms
~~~

**هتشوف إيه:** قبل: الـ ping مفيش رد ([[100% packet loss]]). في ترمنال جديد [[wake-pc]] طبع [[Sending magic packet to 192.168.1.255:9]]، وبعد دقيقة الـ ping رد.

**كل جزء بيعمل إيه:**
- **[[alias]] في آخر [[~/.bashrc]]:** كل ترمنال تفاعلي جديد بيقرا الملف، فالاسم بيبقى أمر (درس «alias و .bashrc»). عشان كده جرّبناه في [[bash -ic]] جوه [[script]] (ترمنال جديد)، مش في نفس الشيل اللي زوّدنا فيه السطر.
- **[[-i 192.168.1.255]]:** عنوان الـ broadcast بتاع الشبكة (آخر عنوان في [[/24]])، فكل الأجهزة على السلك بتستلمه، ومنهم الكارت «النايم» اللي ملوش IP شغال.
- **الـ MAC:** بتاع كارت السلك في الجهاز اللي هيصحى، من [[ip -br link]] عليه وهو شغال.

**الغلطة الشائعة:** تجرّب [[wake-pc]] في نفس الترمنال اللي كتبت فيه [[echo ... >> ~/.bashrc]] وتلاقي [[command not found]]: الملف بيتقري لما الترمنال يفتح بس. افتح ترمنال جديد أو [[source ~/.bashrc]].

~~~text اتشغّل فعلًا (نفس اللابتوب، ترمنال bash تفاعلي واحد، وفي الآخر مسحنا السطر)
ali@laptop:~$ echo "alias hello='echo hi'" >> ~/.bashrc
ali@laptop:~$ hello
bash: hello: command not found
ali@laptop:~$ source ~/.bashrc
ali@laptop:~$ hello
hi
ali@laptop:~$ sed -i '/alias hello=/d' ~/.bashrc
~~~` },
        { lvl: 'متوسط', t: R`كاشف الأجهزة الغريبة`, what: R`سكربت بيعمل scan، ويقارن الـ MACs بـ [[known.txt]] بـ [[diff]] (تحدي درس arp-scan)، ويطبع كل جهاز جديد بالـ IP والشركة، وبيزوّد سطر في [[intruders.log]] بالتاريخ لكل جهاز جديد. جرّبه على شبكة docker بتاعتك.`, done: R`من غير أجهزة جديدة مبيطبعش حاجة والكود 0. كونتينر جديد على الشبكة بيظهر بالـ IP والـ MAC والكود 1، ومش بيتكرر في اللوج لو شغّلته تاني وهو لسه موجود (أو بيتكرر بتاريخ جديد، انت اللي تقرر وتكتب ده).`, sol: R`~~~bash intruders.sh
#!/usr/bin/env bash
# intruders.sh: أي جهاز MAC بتاعه مش في known.txt: يطبعه ويسجّله مرة واحدة في intruders.log، والكود 1 لو فيه جديد
set -euo pipefail
cd "$(dirname "$0")"
KNOWN=known.txt
LOG=intruders.log
touch "$LOG"

scan=$(mktemp)
trap 'rm -f "$scan"' EXIT
(cd / && sudo arp-scan --localnet --plain) | sort -t$'\t' -k2,2 > "$scan"

new=$(join -t$'\t' -1 2 -2 1 -v 1 "$scan" <(sort "$KNOWN") || true)
[ -z "$new" ] && exit 0

while IFS=$'\t' read -r mac ip vendor; do
  printf 'NEW  %-15s %s  %s\n' "$ip" "$mac" "$vendor"
  if ! grep -q "$mac" "$LOG"; then
    printf '%s %s %s %s\n' "$(date '+%F %T')" "$ip" "$mac" "$vendor" >> "$LOG"
  fi
done <<< "$new"
exit 1
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل؛ «الجهاز الغريب» كونتينر اتشغّل من الجهاز اللي عليه Docker بـ MAC من عندنا 02:00:00:00:01:63، واتشال في الآخر)
ali@laptop:~/home-net$ shellcheck intruders.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@laptop:~/home-net$ (cd / && sudo arp-scan --localnet --plain) | cut -f2 | sort > known.txt; cat known.txt
02:00:00:00:01:01
02:00:00:00:01:14
02:00:00:00:01:1e
02:00:00:00:01:28
ali@laptop:~/home-net$ bash intruders.sh; echo "exit=$?"; cat intruders.log
exit=0
you@pc:~$ docker run -d --name bl-guest --network bl-home --ip 192.168.1.99 --mac-address 02:00:00:00:01:63 ubuntu-lab sleep 600 > /dev/null
ali@laptop:~/home-net$ bash intruders.sh; echo "exit=$?"; cat intruders.log
NEW  192.168.1.99    02:00:00:00:01:63  (Unknown: locally administered)
exit=1
2026-12-23 21:18:46 192.168.1.99 02:00:00:00:01:63 (Unknown: locally administered)
ali@laptop:~/home-net$ sleep 2; bash intruders.sh; echo "exit=$?"; cat intruders.log
NEW  192.168.1.99    02:00:00:00:01:63  (Unknown: locally administered)
exit=1
2026-12-23 21:18:46 192.168.1.99 02:00:00:00:01:63 (Unknown: locally administered)
you@pc:~$ docker rm -f bl-guest > /dev/null
ali@laptop:~/home-net$ bash intruders.sh; echo "exit=$?"
exit=0
~~~

**هتشوف إيه:** من غير جديد: ولا كلمة والكود 0. لما الكونتينر دخل: سطر [[NEW]] بالـ IP والـ MAC والشركة والكود 1، وسطر في اللوج بالتاريخ. التشغيلة التانية وهو لسه موجود: طبعه تاني (لسه غريب) بس اللوج فضل سطر واحد. بعد ما اتشال: الكود 0.

**التصميم وليه:**
- **القرار: بيطبع كل مرة وبيسجّل مرة:** الشاشة بتقولك الوضع دلوقتي (الغريب لسه هنا)، واللوج بيقولك إمتى ظهر أول مرة. لو عايز تعرف كل مرة شفته، شيل الـ [[grep -q]].
- **[[join -v 1]] بدل [[diff]]:** [[join]] بيربط ملفين بعمود مشترك (الـ MAC: العمود 2 في الـ scan و 1 في known.txt)، و [[-v 1]] بيطبع سطور الأول اللي ملهاش مقابل في التاني. ميزته إنه بيرجّع السطر كله (MAC و IP والشركة) مش الـ MAC بس زي الـ diff في التمرين. ولازم الاتنين مترتبين على عمود الربط: [[sort -t$'\t' -k2,2]] للـ scan و [[sort]] لـ known.txt.
- **[[|| true]] بعد join:** مع [[pipefail]] أي فشل في الـ process substitution ممكن يوقف السكربت؛ الحالة العادية «مفيش جديد» لازم تعدّي.
- **[[exit 1]] لو فيه جديد:** عشان ينفع يتحط في cron أو [[if]] ويبعت تنبيه.

**الغلطة الشائعة:** تعمل [[known.txt]] من arp-scan بالترتيب اللي طالع وتنسى [[sort]]: [[join]] بيفترض إن الملفين مترتبين، ولو مش مترتبين بيطبع [[join: input is not in sorted order]]، وبيطلّع أجهزة معروفة على إنها غريبة (تحت: ٣ من الـ ٤ المعروفين طلعوا «جداد»)، ومع [[|| true]] في السكربت الرسالة دي ممكن تعدّي من غير ما تاخد بالك.

~~~text اتشغّل فعلًا (نفس اللابتوب: known.txt مش مترتب)
ali@laptop:~/home-net$ printf "02:00:00:00:01:28\n02:00:00:00:01:01\n02:00:00:00:01:1e\n02:00:00:00:01:14\n" > known-unsorted.txt; (cd / && sudo arp-scan --localnet --plain) | sort -t$'\t' -k2,2 > scan.txt; join -t$'\t' -1 2 -2 1 -v 1 scan.txt known-unsorted.txt; echo "join exit=$?"
02:00:00:00:01:01	192.168.1.1	(Unknown: locally administered)
02:00:00:00:01:14	192.168.1.20	(Unknown: locally administered)
02:00:00:00:01:1e	192.168.1.30	(Unknown: locally administered)
join: known-unsorted.txt:2: is not sorted: 02:00:00:00:01:01
join: input is not in sorted order
join exit=1
~~~` },
        { lvl: 'متوسط', t: R`باك أب على الـ NAS`, what: R`سكربت بيعمل [[tar czf]] لفولدر (درس «tar»)، ويرفعه بـ [[smbclient -A ~/.smbcred -c 'put ...']] على الفولدر المشترك، وبعدين [[smbclient -c 'ls']] يتأكد إنه وصل بنفس الحجم. من دروس «smbclient و mount -t cifs» و «tar».`, done: R`الأرشيف بيظهر على الـ NAS أو ويندوز بنفس الحجم اللي في [[ls -l]] عندك، والباسورد مش مكتوب في السكربت (جاي من الملف الـ 600)، ولو الجهاز مطفي السكربت بيطلع error وكود غير صفر.`, sol: R`~~~bash nas-backup.sh
#!/usr/bin/env bash
# nas-backup.sh DIR: أرشيف للفولدر يترفع على Docs في الـ NAS ويتأكد إنه وصل بنفس الحجم
set -euo pipefail
NAS=//192.168.1.20/Docs
CRED=$HOME/.smbcred
DIR=$__{1:?usage: nas-backup.sh DIR}

[ "$(stat -c %a "$CRED")" = 600 ] || { echo "$CRED لازم يبقى 600" >&2; exit 2; }

name="$(basename "$DIR")-$(date +%F-%H%M%S).tar.gz"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
tar czf "$tmp/$name" -C "$(dirname "$DIR")" "$(basename "$DIR")"
local_size=$(stat -c %s "$tmp/$name")

smbclient "$NAS" -A "$CRED" -c "lcd $tmp; put $name" > /dev/null
remote_size=$(smbclient "$NAS" -A "$CRED" -c "ls $name" | awk -v n="$name" '$1 == n {print $3}')

if [ "$remote_size" = "$local_size" ]; then
  echo "ok: $name ($local_size bytes) on $NAS"
else
  echo "size mismatch: local $local_size, NAS $__{remote_size:-missing}" >&2
  exit 1
fi
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل؛ الـ nas عليه samba ومشاركة Docs، و ~/.smbcred من تمرين «smbclient و mount -t cifs». «الـ NAS مطفي» معمول بإننا وقّفنا samba عليه من الجهاز اللي عليه Docker)
ali@laptop:~/home-net$ shellcheck nas-backup.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@laptop:~/home-net$ mkdir -p photos && seq 1 2000 > photos/list.txt && head -c 50000 /dev/urandom > photos/img1.raw; stat -c "%a %n" ~/.smbcred
600 /home/ali/.smbcred
ali@laptop:~/home-net$ bash nas-backup.sh photos; echo "exit=$?"
putting file photos-2026-12-23-211855.tar.gz as \photos-2026-12-23-211855.tar.gz (18357.8 kb/s) (average 18358.4 kb/s)
ok: photos-2026-12-23-211855.tar.gz (56397 bytes) on //192.168.1.20/Docs
exit=0
ali@laptop:~/home-net$ smbclient //192.168.1.20/Docs -A ~/.smbcred -c ls | grep photos
  photos-2026-12-23-211855.tar.gz      A    56397  Wed Dec 23 21:18:55 2026
ali@laptop:~/home-net$ chmod 644 ~/.smbcred; bash nas-backup.sh photos; echo "exit=$?"; chmod 600 ~/.smbcred
/home/ali/.smbcred لازم يبقى 600
exit=2
you@pc:~$ docker exec bl-nas systemctl stop smbd
ali@laptop:~/home-net$ time bash nas-backup.sh photos; echo "exit=$?"
do_connect: Connection to 192.168.1.20 failed (Error NT_STATUS_CONNECTION_REFUSED)

real	0m0.092s
user	0m0.039s
sys	0m0.035s
exit=1
you@pc:~$ docker exec bl-nas systemctl start smbd
~~~

**هتشوف إيه:** الأرشيف اترفع، والحجم اللي على الـ NAS [[56397]] هو هو اللي عندك، والسكربت قال [[ok]]. لما صلاحيات الملف بقت 644 رفض يكمّل بكود 2. ولما samba وقف: [[NT_STATUS_CONNECTION_REFUSED]] والكود 1 في أقل من عُشر ثانية، من غير ما يعلّق.

**كل جزء بيعمل إيه:**
- **[[stat -c %a "$CRED"]] لازم 600:** الملف فيه الباسورد، فلو حد غيّر صلاحياته السكربت بيرفض بدل ما يكمّل ساكت.
- **[[DIR=$__{1:?usage: ...}]]:** من غير فولدر بيقف برسالة.
- **[[mktemp -d]] و [[trap ... EXIT]]:** الأرشيف بيتعمل في فولدر مؤقت بيتمسح في الآخر حتى لو حصل غلط.
- **[[tar czf ... -C "$(dirname "$DIR")" "$(basename "$DIR")"]]:** [[-C]] بيدخل الفولدر اللي فوق الأول، فجوه الأرشيف المسار بيبدأ بـ [[photos/]] مش بالمسار الكامل بتاعك (درس «tar»).
- **[[smbclient -A "$CRED" -c "lcd $tmp; put $name"]]:** [[-A]] الباسورد من الملف، و [[lcd]] بيغيّر الفولدر المحلي (اللي هيترفع منه)، و [[put]] بيرفع.
- **[[smbclient ... -c "ls $name" | awk '$1 == n {print $3}']]:** سطر الملف في لستة الـ NAS، والعمود التالت الحجم بالبايت، وبنقارنه بـ [[stat -c %s]] المحلي.
- **[[set -e]]:** لما smbclient فشل في الاتصال، السكربت وقف عند [[put]] وكوده بقى كود smbclient (1)، فمطبعش [[ok]].

**الغلطة الشائعة:** تتأكد إن الرفع نجح من كود [[put]] بس: لو الديسك على الـ NAS اتملى في النص، أو الاتصال اتقطع، ممكن يتكتب ملف ناقص. مقارنة الحجم بعد الرفع هي اللي بتثبت إن اللي وصل هو اللي عندك.` },
        { lvl: 'كبير', t: R`wake-and-ssh.sh`, what: R`سكربت أوله [[set -euo pipefail]] بياخد اسم جهاز من ملف [[hosts.conf]] (اسم و MAC و IP)، ويبعت magic packet، ويستنى لحد ما [[nc -zw 2 IP 22]] ينجح بحد أقصى ٣ دقايق (كل ٥ ثواني محاولة)، وبعدين يعمل [[ssh]]. كل محاولة بتتكتب في [[wake.log]] بالوقت. ولو الجهاز صاحي أصلًا يدخل على طول من غير ما يبعت حاجة.`, done: R`اسم مش في الملف بيطلع رسالة وكود 2. جهاز صاحي بيدخل ssh في ثانية. جهاز مطفي بيصحى وبيدخل لوحده، واللوج فيه عدد المحاولات. ولو الـ ٣ دقايق خلصوا بيطبع «مصحيش» وكود 1 من غير ما يعلّق للأبد.`, ext: R`زوّد أجهزة كتير في [[hosts.conf]] وخيار يصحّيهم كلهم، وخيار للصحيان من غير ssh، ورسالة بـ [[notify-send]] لما الجهاز يصحى.`, sol: R`~~~text hosts.conf
# name  MAC                IP
desk    02:00:00:00:01:1e  192.168.1.30
ghost   02:00:00:00:01:5a  192.168.1.50
~~~

~~~bash wake-and-ssh.sh
#!/usr/bin/env bash
# wake-and-ssh.sh NAME [ssh command...]: يصحّي الجهاز لو نايم ويستنى SSH يفتح (كل 5 ثواني، بحد أقصى WAIT ثانية) وبعدين يدخل
set -euo pipefail
cd "$(dirname "$0")"
CONF=hosts.conf
LOG=wake.log
WAIT=$__{WAIT:-180}
USER_AT=$__{SSH_USER:-deploy}
log() { printf '%s %s\n' "$(date '+%F %T')" "$*" >> "$LOG"; }

NAME=$__{1:-}
[ -n "$NAME" ] || { echo "usage: $0 NAME [command]" >&2; exit 2; }
shift
read -r _ MAC IP < <(awk -v n="$NAME" '$1 == n' "$CONF") || true
if [ -z "$__{MAC:-}" ]; then
  echo "$NAME مش في $CONF (الموجود: $(awk '!/^#/ {print $1}' "$CONF" | paste -sd' '))" >&2
  exit 2
fi

if nc -zw 2 "$IP" 22 2> /dev/null; then
  log "$NAME already awake"
else
  wakeonlan -i 192.168.1.255 "$MAC" > /dev/null
  log "$NAME: magic packet sent to $MAC"
  tries=0
  start=$SECONDS
  until nc -zw 2 "$IP" 22 2> /dev/null; do
    tries=$((tries + 1))
    if [ $((SECONDS - start)) -ge "$WAIT" ]; then
      log "$NAME: no SSH after $tries tries ($WAIT s)"
      echo "$NAME مصحيش بعد $WAIT ثانية" >&2
      exit 1
    fi
    sleep 5
  done
  log "$NAME: SSH up after $tries tries, $((SECONDS - start)) s"
fi

exec ssh -o ConnectTimeout=5 "$USER_AT@$IP" "$@"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل؛ الـ desk نايم في الأول وبيقوم بعد 12 ثانية من الـ magic packet، و ghost جهاز مش موجود، وجربناه بـ WAIT=20 بدل 180 عشان التجربة متاخدش ٣ دقايق)
ali@laptop:~/home-net$ shellcheck wake-and-ssh.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@laptop:~/home-net$ cat hosts.conf
# name  MAC                IP
desk    02:00:00:00:01:1e  192.168.1.30
ghost   02:00:00:00:01:5a  192.168.1.50
ali@laptop:~/home-net$ bash wake-and-ssh.sh laptop2; echo "exit=$?"
laptop2 مش في hosts.conf (الموجود: desk ghost)
exit=2
ali@laptop:~/home-net$ time bash wake-and-ssh.sh desk hostname; echo "exit=$?"
desk

real	0m16.330s
user	0m0.123s
sys	0m0.038s
exit=0
ali@laptop:~/home-net$ time bash wake-and-ssh.sh desk hostname; echo "exit=$?"
desk

real	0m0.279s
user	0m0.108s
sys	0m0.012s
exit=0
ali@laptop:~/home-net$ time WAIT=20 bash wake-and-ssh.sh ghost hostname; echo "exit=$?"
ghost مصحيش بعد 20 ثانية

real	0m24.105s
user	0m0.031s
sys	0m0.026s
exit=1
ali@laptop:~/home-net$ cat wake.log
2026-12-23 21:19:01 desk: magic packet sent to 02:00:00:00:01:1e
2026-12-23 21:19:15 desk: SSH up after 2 tries, 14 s
2026-12-23 21:19:16 desk already awake
2026-12-23 21:19:19 ghost: magic packet sent to 02:00:00:00:01:5a
2026-12-23 21:19:41 ghost: no SSH after 4 tries (20 s)
~~~

**هتشوف إيه:** اسم مش في الملف: رسالة فيها الأسامي الموجودة والكود 2. [[desk]] وهو نايم: ١٦ ثانية والـ ssh نفّذ [[hostname]] وطبع [[desk]]، واللوج قال «محاولتين، 14 ثانية». تاني مرة وهو صاحي: ربع ثانية، واللوج [[already awake]]. و [[ghost]]: بعد ٢٠ ثانية [[مصحيش]] والكود 1 (٤ محاولات في اللوج).

**كل جزء بيعمل إيه:**
- **[[read -r _ MAC IP < <(awk -v n="$NAME" '$1 == n' "$CONF")]]:** السطر اللي أول كلمة فيه الاسم بالظبط (مش [[grep]] اللي كان هيطابق [[desk2]] مع [[desk]])، و [[_]] بيتجاهل الاسم. [[|| true]] لأن [[read]] بيفشل لو مفيش سطر.
- **[[nc -zw 2 "$IP" 22]] الأول:** لو البورت مفتوح يبقى صاحي، فمبيبعتش حاجة وبيدخل على طول.
- **[[until nc ...; do ... sleep 5; done]]:** بيحاول كل ٥ ثواني لحد ما ينجح (الـ until بالتفصيل في وحدة «اللوب والفانكشنز»).
- **[[SECONDS]]:** متغير في bash بيعد الثواني من أول السكربت، فـ [[$((SECONDS - start))]] الوقت اللي فات. لو عدّى [[WAIT]] بيخرج بـ 1 بدل ما يفضل مستني للأبد.
- **[[WAIT=$__{WAIT:-180}]]:** ٣ دقايق افتراضي، وينفع تغيّره من برا للتجربة ([[WAIT=20 bash ...]]).
- **[[exec ssh ... "$@"]]:** [[exec]] بيبدّل السكربت بـ ssh (مفيش bash فاضل مستني وراه)، و [[$@]] أي أمر بعد الاسم بيتبعت لـ ssh.

**الغلطة الشائعة:** تستخدم [[ping]] عشان تعرف الجهاز صحي: على جهاز حقيقي (مش في المعمل، الـ desk هنا بيرجع كله مرة واحدة) الكارت والشبكة بيشتغلوا بدري في الـ boot، و SSH مبيفتحش غير بعد ما الخدمات تقوم، فالسكربت بيحاول ssh بدري ويفشل. استنى البورت اللي هتستخدمه نفسه ([[22]]).` },
        { lvl: 'فكرة', t: R`خريطة شبكة البيت`, what: R`ابني أداة بتجمع كل اللي اتعلمته عن أجهزة البيت: مين متوصل (arp-scan)، ومين بيعلن عن خدمات (avahi)، ومين عليه فولدرات مشتركة (smbclient -L)، ومين ينفع يصحى (MAC محفوظ). انت اللي بتقرر شكل التقرير.`, done: R`تقرير واحد فيه كل جهاز في سطر واحد: IP و MAC والاسم والخدمات، وكل حاجة فيه جاية من أمر مش مكتوبة بإيدك.`, ext: R`احفظ التقرير كل يوم وقارن بـ [[diff]]، أو طلّعه HTML بسيط بـ [[printf]] تفتحه من الموبايل.`, sol: R`~~~bash homemap.sh
#!/usr/bin/env bash
# homemap.sh: كل جهاز على الشبكة في سطر: IP و MAC والاسم والخدمات (mDNS) والفولدرات المشتركة (SMB)
set -uo pipefail
NAMES=$__{NAMES:-names.txt}
CRED=$__{CRED:-$HOME/.smbcred}

declare -A svc
# avahi-browse -apkrt: سطور مفصولة بـ ; (العمود 5 نوع الخدمة زي _smb._tcp، و 8 العنوان). -k عشان النوع يفضل زي ما هو مش وصف طويل
while IFS=';' read -r flag _ proto _ type _ _ addr _; do
  if [ "$flag" != "=" ] || [ "$proto" != IPv4 ]; then continue; fi
  case " $__{svc[$addr]:-} " in *" $type "*) ;; *) svc[$addr]="$__{svc[$addr]:-} $type" ;; esac
done < <(avahi-browse -apkrt 2> /dev/null)

printf '%-14s %-18s %-8s %-22s %s\n' IP MAC NAME SERVICES SHARES
(cd / && sudo arp-scan --localnet --plain) | sort -t. -k4,4n | while IFS=$'\t' read -r ip mac _; do
  name=$(awk -v m="$mac" 'tolower($1) == tolower(m) {print $2}' "$NAMES")
  shares=$(smbclient -L "//$ip" -A "$CRED" -g 2> /dev/null | awk -F'|' '$1 == "Disk" {print $2}' | paste -sd, -)
  services=$(echo "$__{svc[$ip]:-}" | sed 's/\._tcp//g; s/ _/ /g; s/^ //')
  printf '%-14s %-18s %-8s %-22s %s\n' "$ip" "$mac" "$__{name:-?}" "$__{services:--}" "$__{shares:--}"
done
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل؛ names.txt من مشروع «أجهزة البيت بأساميها» و ~/.smbcred من التمرين)
ali@laptop:~/home-net$ shellcheck homemap.sh; echo "shellcheck exit=$?"
shellcheck exit=0
ali@laptop:~/home-net$ avahi-browse -apkrt | grep "^=" | grep IPv4 | cut -d";" -f4,5,8 | sort -u
NAS;_device-info._tcp;192.168.1.20
NAS;_smb._tcp;192.168.1.20
Office\032Printer;_ipp._tcp;192.168.1.40
ali@laptop:~/home-net$ bash homemap.sh
IP             MAC                NAME     SERVICES               SHARES
192.168.1.1    02:00:00:00:01:01  router   -                      -
192.168.1.20   02:00:00:00:01:14  nas      device-info smb        print$,Docs
192.168.1.30   02:00:00:00:01:1e  ?        -                      -
192.168.1.40   02:00:00:00:01:28  printer  ipp                    -
~~~

**التصميم وليه:** سطر لكل جهاز رد على arp-scan، وكل عمود جاي من أمر:
- **IP و MAC:** من [[arp-scan --plain]]، مترتب بآخر رقم في الـ IP ([[sort -t. -k4,4n]]).
- **NAME:** من [[names.txt]] بـ awk (نفس فكرة المشروع الأول)، والمجهول [[?]].
- **SERVICES:** من [[avahi-browse -apkrt]]: [[-p]] سطور مفصولة بـ [[;]] تتقري بسهولة، و [[-k]] بيسيب نوع الخدمة زي [[_smb._tcp]] بدل الوصف الطويل [[Microsoft Windows Network]]، و [[-r]] عشان العنوان، و [[-t]] يخلص. بنجمّعهم في [[declare -A svc]] (array بمفتاح نصي: المفتاح الـ IP)، والـ [[case]] بيمنع تكرار نفس الخدمة.
- **SHARES:** من [[smbclient -L -g]]: [[-g]] ناتج مفصول بـ [[|]] ([[Disk|Docs|]])، فـ awk بياخد اسم المشاركة لو نوعها [[Disk]].
- **[[set -uo pipefail]] من غير [[-e]]:** جهاز ملوش samba هيخلّي smbclient يفشل، وده عادي، فمش عايزين السكربت يقف.

**الغلطة اللي حصلت:** أول نسخة كانت بـ [[avahi-browse -aprt]] من غير [[-k]]، فعمود الخدمات طلع [[Device Info Microsoft Windows Network]] وفيه مسافات وطول بوّظ الأعمدة، و shellcheck نبّه على [[a && b || continue]] (SC2015) فبقت [[if]].` },
      ],
      n: "مين متوصل على الواي فاي، والطابعة اسمها إيه، وفولدر مشترك من ويندوز، وتشغيل جهاز مطفي. كل ده على شبكتك انت أو بإذن صاحبها بس",
      items: [
        {
          cmd: "nmap -sn و arp-scan",
          title: "مين متوصل على شبكتك",
          desc: R`[[nmap -sn]] و [[arp-scan]] بيلفّوا على كل العناوين في شبكتك المحلية ويقولولك مين موجود: IP كل جهاز، والـ MAC، والشركة اللي عاملة الكارت (Apple و Samsung و TP-Link...). فتعرف IP الطابعة أو الـ Raspberry Pi أو التلفزيون، أو تكتشف جهاز غريب داخل على الواي فاي. استخدمهم على شبكتك انت أو بإذن صاحبها بس: الـ scan على شبكة شغل أو كافيه أو جيران من غير إذن ممكن يبقى مخالف لسياسة المكان أو للقانون.

أول خطوة تعرف شبكتك: [[ip -br a]] هيطلّع حاجة زي [[wlan0 UP 192.168.1.23/24]]. الـ [[/24]] معناها أول ٣ أرقام ثابتين، فالشبكة [[192.168.1.0/24]] = من 192.168.1.1 لـ 192.168.1.254. و [[ip route]] بيقولك الراوتر ([[default via 192.168.1.1]]).

[[sudo nmap -sn 192.168.1.0/24]]: [[-sn]] (no port scan) بيسأل «انت موجود؟» بس، من غير ما يفحص بورتات (البورتات في درس nmap). مع sudo وعلى نفس الشبكة بيستخدم ARP، وده السؤال اللي الأجهزة بتسأله لبعض «مين صاحب IP كذا؟»، فسريع ومفيش جهاز يقدر يتجاهله حتى لو الفايروول بتاعه قافل الـ ping، وبيطلّع الـ MAC والشركة. من غير sudo بيجرّب يتصل ببورتات 80 و 443 بس، فأجهزة كتير مش هتظهر ومفيش MAC (جربت الاتنين). و [[-n]] متدوّرش على الأسامي (أسرع)، و [[-oG -]] شكل سطر لكل جهاز ينفع مع grep.

[[sudo arp-scan --localnet]]: بيبعت ARP لكل الشبكة بتاعة الكارت ([[-I wlan0]] لو عندك أكتر من كارت) ويطبع سطر لكل جهاز: IP و MAC والشركة، من ملف [[ieee-oui.txt]] اللي جاي معاه. و [[(Unknown: locally administered)]] معناها الـ MAC عشوائي: الموبايلات والأجهزة الحديثة (iOS و Android و Windows) بتعمل MAC عشوائي لكل شبكة واي فاي (Private Wi-Fi Address)، فمش هتعرف الشركة منه، ودي حماية خصوصية مش جهاز مريب.

[[ip neigh]] (neighbor) جدول الـ kernel: الأجهزة اللي جهازك كلّمها فعلًا مؤخرًا وعارف الـ MAC بتاعها: [[REACHABLE]] لسه متأكد منه، و [[STALE]] من شوية، و [[FAILED]] أو [[INCOMPLETE]] سأل ومحدش رد. مش بيعمل scan، فمش هتلاقي فيه غير الراوتر واللي اتكلمت معاه (حتى بعد nmap، لأن nmap بيبعت الـ ARP بنفسه من غير ما يعدّي على الجدول ده). وده البديل الحديث لـ [[arp -a]].`,
          example: R`ip -br a
ip route
sudo apt install nmap arp-scan
sudo nmap -sn 192.168.1.0/24
sudo arp-scan --localnet
ip neigh`,
          try: R`على شبكة بيتك: اعرف الـ subnet بتاعتك، وطلّع لستة الأجهزة بالاتنين وقارنهم. حاول تعرف كل جهاز مين (الشركة، أو افصل جهاز وشوف مين اختفى). كام واحد طلع MAC عشوائي؟`,
          practice: [
            { lvl: 'سريع', t: R`اعرف الـ subnet بتاعتك من [[ip -br a]] (الرقم اللي بعد [[/]])، وشغّل [[sudo nmap -sn]] عليها، واقرا آخر سطر.`, done: R`آخر سطر شكله [[Nmap done: 256 IP addresses (N hosts up) scanned in ...]] لو الـ subnet [[/24]]، و N هو عدد الأجهزة اللي ردت، ومن ضمنهم جهازك والراوتر.`, sol: R`~~~text اتشغّل فعلًا (معمل «شبكة بيت» في Docker: 192.168.1.0/24 فيها راوتر ونَاس وطابعة وكمبيوتر مكتب، كلهم كونتينرات بـ MAC من عندنا 02:00:00:00:01:xx. انت على laptop)
ali@laptop:~$ ip -br a
lo               UNKNOWN        127.0.0.1/8 ::1/128 
eth0@if141       UP             192.168.1.10/24 
ali@laptop:~$ sudo nmap -sn 192.168.1.0/24
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-23 21:14 UTC
Nmap scan report for bl-router.bl-home (192.168.1.1)
Host is up (0.000085s latency).
MAC Address: 02:00:00:00:01:01 (Unknown)
Nmap scan report for bl-nas.bl-home (192.168.1.20)
Host is up (0.000013s latency).
MAC Address: 02:00:00:00:01:14 (Unknown)
Nmap scan report for bl-desk.bl-home (192.168.1.30)
Host is up (0.000071s latency).
MAC Address: 02:00:00:00:01:1E (Unknown)
Nmap scan report for bl-printer.bl-home (192.168.1.40)
Host is up (0.000048s latency).
MAC Address: 02:00:00:00:01:28 (Unknown)
Nmap scan report for laptop (192.168.1.10)
Host is up.
Nmap done: 256 IP addresses (5 hosts up) scanned in 1.88 seconds
~~~

**ليه كده:** [[ip -br a]] قال [[192.168.1.10/24]]: الـ [[/24]] معناها أول ٣ أرقام ثابتة، فالشبكة [[192.168.1.0/24]] (256 عنوان). [[nmap -sn]] (ping scan، من غير فحص بورتات) بـ sudo على نفس الشبكة بيبعت ARP لكل عنوان، فاللي يرد بيطلع ومعاه الـ MAC. آخر سطر: [[256 IP addresses (5 hosts up)]]: ٤ أجهزة + جهازك (جهازك من غير MAC لأنه مش بيسأل نفسه). الأسامي [[bl-nas.bl-home]] جاية من DNS بتاع Docker؛ في البيت بتيجي من الراوتر لو بيعرفها.

**الغلطة الشائعة:** تشغّله من غير [[sudo]]: nmap مبيقدرش يبعت ARP، فبيجرّب اتصال TCP بدل كده، ومبيطلعش ولا MAC (تحت: مفيش ولا سطر MAC، والأجهزة اللي بتتجاهل الاتصال مش هتبان).

~~~text اتشغّل فعلًا (نفس المعمل، من غير sudo)
ali@laptop:~$ nmap -sn 192.168.1.0/24 | grep -E "MAC|done"
Nmap done: 256 IP addresses (4 hosts up) scanned in 2.41 seconds
~~~` },
            { lvl: 'تطبيق', t: R`احفظ لستة نضيفة: [[sudo arp-scan --localnet --plain | sort > devices-$(date +%F).txt]].`, done: R`الملف من غير سطور العنوان والملخص اللي بتظهر من غير [[--plain]]، وكل سطر IP و MAC والشركة مفصولين بـ tab، فـ [[cut -f2 devices-*.txt]] بيطبع الـ MACs بس.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل، من فولدر الـ home)
ali@laptop:~$ sudo arp-scan --localnet
Interface: eth0, type: EN10MB, MAC: 02:00:00:00:01:0a, IPv4: 192.168.1.10
WARNING: Cannot open MAC/Vendor file ieee-oui.txt: Permission denied
WARNING: Cannot open MAC/Vendor file mac-vendor.txt: Permission denied
Starting arp-scan 1.10.0 with 256 hosts (https://github.com/royhills/arp-scan)
192.168.1.1	02:00:00:00:01:01	(Unknown: locally administered)
192.168.1.20	02:00:00:00:01:14	(Unknown: locally administered)
192.168.1.30	02:00:00:00:01:1e	(Unknown: locally administered)
192.168.1.40	02:00:00:00:01:28	(Unknown: locally administered)

4 packets received by filter, 0 packets dropped by kernel
Ending arp-scan 1.10.0: 256 hosts scanned in 1.845 seconds (138.75 hosts/sec). 4 responded
ali@laptop:~$ sudo arp-scan --localnet --plain | sort > devices-$(date +%F).txt; cat -A devices-$(date +%F).txt
WARNING: Cannot open MAC/Vendor file ieee-oui.txt: Permission denied
WARNING: Cannot open MAC/Vendor file mac-vendor.txt: Permission denied
192.168.1.1^I02:00:00:00:01:01^I(Unknown: locally administered)$
192.168.1.20^I02:00:00:00:01:14^I(Unknown: locally administered)$
192.168.1.30^I02:00:00:00:01:1e^I(Unknown: locally administered)$
192.168.1.40^I02:00:00:00:01:28^I(Unknown: locally administered)$
ali@laptop:~$ cut -f2 devices-*.txt
02:00:00:00:01:01
02:00:00:00:01:14
02:00:00:00:01:1e
02:00:00:00:01:28
~~~

**ليه كده:** من غير [[--plain]] arp-scan بيطبع سطر الكارت فوق وسطرين الملخص تحت. [[--plain]] بيشيلهم، فالملف فيه أجهزة بس، و [[cat -A]] بيوري إن الفاصل [[^I]] (tab)، فـ [[cut -f2]] (الفاصل الافتراضي tab) بيجيب عمود الـ MAC. والشركة هنا [[(Unknown: locally administered)]] لأن الـ MACs بتاعة المعمل متألفة (أول رقم [[02]] = عنوان محلي مش متسجل لشركة).

**الغلطة اللي حصلت:** سطرين [[WARNING: Cannot open MAC/Vendor file ieee-oui.txt: Permission denied]]. arp-scan بيدوّر على ملف الشركات في الفولدر اللي انت فيه الأول، وفولدر الـ home على أوبونتو 24.04 صلاحياته [[750]]، و arp-scan حتى وهو بـ sudo مقدرش يدخله (شكله بيقلل صلاحياته بعد ما يبدأ)، فمحمّلش ملف الشركات خالص: على شبكة حقيقية كل الأجهزة هتطلع من غير اسم الشركة. من [[/tmp]] الإنذار اختفى (تحت). الحل: شغّله من فولدر زي [[/]] أو [[/tmp]]، أو اديله المسار: [[-O /usr/share/arp-scan/ieee-oui.txt]].

~~~text اتشغّل فعلًا (نفس المعمل: من الـ home ومن /tmp)
ali@laptop:~$ stat -c "%a %n" ~; sudo arp-scan --localnet --plain | head -3
750 /home/ali
WARNING: Cannot open MAC/Vendor file ieee-oui.txt: Permission denied
WARNING: Cannot open MAC/Vendor file mac-vendor.txt: Permission denied
192.168.1.1	02:00:00:00:01:01	(Unknown: locally administered)
192.168.1.20	02:00:00:00:01:14	(Unknown: locally administered)
192.168.1.30	02:00:00:00:01:1e	(Unknown: locally administered)
ali@laptop:/tmp$ sudo arp-scan --localnet --plain | head -3
192.168.1.1	02:00:00:00:01:01	(Unknown: locally administered)
192.168.1.20	02:00:00:00:01:14	(Unknown: locally administered)
192.168.1.30	02:00:00:00:01:1e	(Unknown: locally administered)
~~~` },
            { lvl: 'تحدي', t: R`اعمل [[known.txt]] فيه الـ MACs اللي تعرفها، وقارن اللستة الجديدة بيها: [[diff <(sort known.txt) <(cut -f2 devices-$(date +%F).txt | sort)]]. جرّبها على شبكة docker انت عاملها: خد اللستة، وشغّل كونتينر جديد عليها، وخدها تاني.`, done: R`أول مرة مفيش فرق، وبعد الكونتينر الجديد الـ diff بيطبع سطر واحد بيبدأ بـ [[>]] فيه الـ MAC بتاعه. ده بالظبط «جهاز غريب دخل الشبكة».`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل، والكونتينر الجديد اتشغّل من الجهاز اللي عليه Docker بـ MAC من عندنا 02:00:00:00:01:63)
ali@laptop:~$ cut -f2 devices-$(date +%F).txt > known.txt; diff <(sort known.txt) <(cut -f2 devices-$(date +%F).txt | sort); echo "diff exit=$?"
diff exit=0
you@pc:~$ docker run -d --name bl-guest --network bl-home --ip 192.168.1.99 --mac-address 02:00:00:00:01:63 ubuntu-lab sleep 600 > /dev/null
ali@laptop:~$ sudo arp-scan --localnet --plain | sort > devices-$(date +%F).txt; diff <(sort known.txt) <(cut -f2 devices-$(date +%F).txt | sort); echo "diff exit=$?"
WARNING: Cannot open MAC/Vendor file ieee-oui.txt: Permission denied
WARNING: Cannot open MAC/Vendor file mac-vendor.txt: Permission denied
4a5
> 02:00:00:00:01:63
diff exit=1
you@pc:~$ docker rm -f bl-guest > /dev/null
~~~

**ليه كده:** [[known.txt]] اتعمل من نفس اللستة، فالـ diff فاضي والكود 0. بعد ما «جهاز» جديد دخل الشبكة، الـ diff طبع [[4a5]] (سطر اتضاف بعد السطر الرابع) و [[> 02:00:00:00:01:63]]: [[>]] يعني موجود في التاني (الشبكة دلوقتي) ومش في الأول (المعروف). والكود 1 = فيه فرق، فينفع يتحط في [[if]]. وكل جنب بيتعمله [[sort]] عشان الـ diff يقارن سطر بسطر بنفس الترتيب.

**الغلطة الشائعة:** تقارن بالـ IP بدل الـ MAC: الراوتر بيوزّع الـ IPs بالـ DHCP، فجهاز معروف ممكن ياخد IP تاني بكرة ويطلع «غريب»، وجهاز غريب ياخد IP قديم ويعدّي. الـ MAC هو اللي ثابت مع الكارت. (وبرضه موبايلات كتير بتعمل MAC عشوائي لكل شبكة واي فاي، فالـ MAC بتاعها بيبدأ بـ [[x2]] أو [[x6]] أو [[xA]] أو [[xE]] زي المعمل.)` },
          ],
          mac: ["diff", R`[[brew install nmap arp-scan]] ونفس الأوامر، و [[sudo arp-scan -I en0 --localnet]]. ومفيش [[ip]]: [[ipconfig getifaddr en0]] للـ IP، و [[arp -a]] بدل [[ip neigh]].`],
          deep: {
            why: R`عايز توصل لجهاز ومش عارف الـ IP بتاعه (طابعة، Raspberry Pi لسه متسطب، كاميرا). أو النت بطيء وعايز تعرف مين على الواي فاي. أو بتراجع أمان شبكة البيت أو المكتب الصغير: فيه أجهزة مش معروفة؟`,
            how: R`جوه شبكة واحدة الأجهزة بتتكلم بالـ MAC مش الـ IP. فقبل ما جهازك يبعت لـ 192.168.1.40، بيبعت broadcast «مين عنده 192.168.1.40؟» والجهاز ده بيرد بالـ MAC بتاعه. arp-scan و nmap بيبعتوا السؤال ده لكل العناوين ورا بعض ويسجّلوا مين رد. ولأن أي جهاز عايز يتكلم على الشبكة لازم يرد على ARP، الطريقة دي بتلاقي حتى الأجهزة اللي قافلة ping.

والـ ARP مبيعدّيش الراوتر، فده بيشتغل على الشبكة المحلية بس. ولشبكة تانية، nmap بيستخدم ping وبورتات، والنتيجة أقل دقة. وأول ٣ bytes من الـ MAC (اسمها OUI) متسجّلة باسم الشركة المصنّعة، ومن هنا اسم الشركة.`,
            when: R`Raspberry Pi جديد ومش عارف عنوانه. جهاز غريب عايز تعرف هو إيه. قبل ما تختار IP ثابت لجهاز (تتأكد إنه فاضي). وبعد ما الراوتر يعيد توزيع العناوين وتطبعتك «اختفت».`,
            mistakes: R`تعمل scan على شبكة مش بتاعتك (شغل، جامعة، كافيه) من غير إذن: ممكن يتعمل لك حظر أو مشكلة. وتشغّل nmap من غير sudo وتفتكر الأجهزة اللي مظهرتش مش موجودة. وتفتكر MAC عشوائي يعني جهاز مخترق. وتدوّر بـ [[ip neigh]] بس فتفتكر الشبكة فيها جهازين.`
          },
          teach: R`## الاتنين بيسألوا كل عنوان في شبكتك «انت موجود؟» ويطبعوا اللي رد

جهّزت شبكة Docker [[192.168.1.0/24]] شبه شبكة البيت، فيها جهاز بيمثّل الراوتر ([[.1]]) و ٤ أجهزة أوبونتو: لابتوب [[.10]] (اللي بشغّل منه)، و NAS [[.20]]، وديسكتوب [[.30]]، وطابعة [[.40]]. كل جهاز container، والـ MACs أنا اللي اخترتها ([[02:00:00:00:01:xx]]). وعلى اللابتوب كنت يوزر ali وبستخدم [[sudo]] زي ما هتعمل عندك.

---

## ١. [[ip -br a]]

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo)
$ ip -br a
lo               UNKNOWN        127.0.0.1/8 ::1/128 
eth0@if698       UP             192.168.1.10/24 
~~~

[[/24]] = أول ٣ أرقام ثابتين، فالشبكة [[192.168.1.0/24]]: من [[.1]] لـ [[.254]]. ([[.0]] اسم الشبكة و [[.255]] الـ broadcast.)

## ٢. [[ip route]]

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo)
$ ip route
default via 192.168.1.254 dev eth0 
192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.10 
~~~

الـ gateway هنا [[192.168.1.254]]: ده Docker نفسه، ومتظبط في المعمل إنه ميردش على حاجة، فالجهاز اللي على [[.1]] هو اللي بيمثّل الراوتر في الـ scan. في البيت الاتنين واحد، وغالبًا [[.1]].

## ٣. [[sudo apt install nmap arp-scan]]

## ٤. [[sudo nmap -sn 192.168.1.0/24]]

[[-sn]] = scan من غير بورتات، «مين موجود» بس:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo)
$ sudo ip neigh flush all
$ sudo nmap -sn 192.168.1.0/24
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-24 04:14 UTC
Nmap scan report for bl-router.bl-home (192.168.1.1)
Host is up (0.000063s latency).
MAC Address: 02:00:00:00:01:01 (Unknown)
Nmap scan report for bl-nas.bl-home (192.168.1.20)
Host is up (0.000015s latency).
MAC Address: 02:00:00:00:01:14 (Unknown)
Nmap scan report for bl-desk.bl-home (192.168.1.30)
Host is up (0.000018s latency).
MAC Address: 02:00:00:00:01:1E (Unknown)
Nmap scan report for bl-printer.bl-home (192.168.1.40)
Host is up (0.000059s latency).
MAC Address: 02:00:00:00:01:28 (Unknown)
Nmap scan report for laptop (192.168.1.10)
Host is up.
Nmap done: 256 IP addresses (5 hosts up) scanned in 1.92 seconds
~~~

| الحتة | معناها |
|---|---|
| [[Nmap scan report for اسم (IP)]] | جهاز رد. الاسم جه من DNS (هنا DNS بتاع Docker، وفي البيت من الراوتر أو مفيش) |
| [[latency]] | الرد خد قد إيه |
| [[MAC Address]] | عنوان الكارت، وبين قوسين الشركة لو معروفة |
| [[laptop]] من غير MAC | ده جهازي انا اللي بيعمل الفحص، و nmap مبيكتبش MAC لنفسه |
| [[256 IP addresses (5 hosts up)]] | جرّب ٢٥٦ عنوان، ورد ٥ |

و [[(Unknown)]] لأن الـ MACs في المعمل متعملة بإيدي ومش تبع أي شركة؛ في البيت هتلاقي [[(Apple)]] أو [[(Samsung Electronics)]].

### [[-n]] و [[-oG -]]

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo)
$ sudo nmap -sn -n 192.168.1.0/24 -oG -
# Nmap 7.94SVN scan initiated Thu Dec 24 04:14:22 2026 as: nmap -sn -n -oG - 192.168.1.0/24
Host: 192.168.1.1 ()	Status: Up
Host: 192.168.1.20 ()	Status: Up
Host: 192.168.1.30 ()	Status: Up
Host: 192.168.1.40 ()	Status: Up
Host: 192.168.1.10 ()	Status: Up
# Nmap done at Thu Dec 24 04:14:24 2026 -- 256 IP addresses (5 hosts up) scanned in 1.91 seconds
~~~

[[-n]] من غير أسامي، و [[-oG -]] (output grepable) سطر لكل جهاز على الشاشة ([[-]])، تعدّي عليه [[grep Up]].

### من غير sudo

كيوزر عادي نفس الأمر لقى الـ ٥ (لأن أجهزة Docker بترد على بورتات 80 و 443 حتى وهي مقفولة)، بس عدد سطور [[MAC Address]] كان صفر. في البيت أجهزة كتير مبترودش على البورتات دي، فهتختفي. وفيه فرق تاني ظهر في التجربة: من غير sudo، nmap بيكلّم كل عنوان من الطريق العادي بتاع الـ kernel، فجدول الجيران ([[ip neigh]]، تحت في ٦) اتملى سطر لكل عنوان في الشبكة:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo؛ بعد الـ scans اللي بـ sudo)
$ nmap -sn 192.168.1.0/24 > plain.txt; tail -1 plain.txt; grep -c "MAC Address" plain.txt
Nmap done: 256 IP addresses (5 hosts up) scanned in 2.50 seconds
0
$ ip neigh | awk '{print $NF}' | sort | uniq -c
    250 INCOMPLETE
      4 REACHABLE
$ ip neigh | grep REACHABLE
192.168.1.40 dev eth0 lladdr 02:00:00:00:01:28 REACHABLE 
192.168.1.1 dev eth0 lladdr 02:00:00:00:01:01 REACHABLE 
192.168.1.30 dev eth0 lladdr 02:00:00:00:01:1e REACHABLE 
192.168.1.20 dev eth0 lladdr 02:00:00:00:01:14 REACHABLE 
~~~

## ٥. [[sudo arp-scan --localnet]]

[[--localnet]] = كل الشبكة بتاعة الكارت (حسبها من [[/24]]):

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo)
$ sudo arp-scan --localnet
Interface: eth0, type: EN10MB, MAC: 02:00:00:00:01:0a, IPv4: 192.168.1.10
Starting arp-scan 1.10.0 with 256 hosts (https://github.com/royhills/arp-scan)
192.168.1.1	02:00:00:00:01:01	(Unknown: locally administered)
192.168.1.20	02:00:00:00:01:14	(Unknown: locally administered)
192.168.1.30	02:00:00:00:01:1e	(Unknown: locally administered)
192.168.1.40	02:00:00:00:01:28	(Unknown: locally administered)

4 packets received by filter, 0 packets dropped by kernel
Ending arp-scan 1.10.0: 256 hosts scanned in 2.012 seconds (127.24 hosts/sec). 4 responded
~~~

| الحتة | معناها |
|---|---|
| [[Interface: eth0 ... IPv4]] | الكارت اللي بعت منه وعنوانه |
| [[type: EN10MB]] | Ethernet (الاسم القديم لأي Ethernet) |
| كل سطر | IP و MAC والشركة |
| [[4 responded]] | رد ٤ (هو مش بيعدّ نفسه) |

و [[locally administered]]: الـ MAC بيقول عن نفسه إنه متعمل عشوائي مش من مصنع. Docker بيعمل كده، والموبايلات كمان (Private Wi-Fi Address). وفي المعمل ده الاتنين خلصوا في حوالي ثانيتين.

## ٦. [[ip neigh]]

مسحت الجدول ([[sudo ip neigh flush all]]) قبل الـ scans، وبعد [[sudo nmap]] و [[arp-scan]] الجدول فضل فاضي:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo)
$ ip neigh
~~~

الاتنين بيبعتوا ARP بنفسهم ومش بيكتبوا في الجدول ده (إنما nmap من غير sudo ملاه، زي ما شفنا فوق). ومسحته تاني وعملت [[ping]] لـ [[.40]] ولعنوان مش موجود [[.99]]:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali بـ sudo)
$ sudo ip neigh flush all
$ ping -c 1 -W 1 192.168.1.40 > /dev/null; ping -c 1 -W 1 192.168.1.99 > /dev/null
$ ip neigh
192.168.1.40 dev eth0 lladdr 02:00:00:00:01:28 REACHABLE 
192.168.1.99 dev eth0 INCOMPLETE 
~~~

| الحالة | معناها |
|---|---|
| [[REACHABLE]] | كلمته من شوية ورد |
| [[STALE]] | عارف الـ MAC بس من بدري |
| [[INCOMPLETE]] أو [[FAILED]] | سأل ومحدش رد |

و [[lladdr]] (link-layer address) = الـ MAC.

| الأداة | بتعمل scan؟ | MAC | الشركة |
|---|---|---|---|
| [[sudo nmap -sn]] | أيوه | أيوه | أيوه |
| [[nmap -sn]] من غير sudo | أيوه، أضعف | لأ | لأ |
| [[sudo arp-scan --localnet]] | أيوه، الشبكة المحلية بس | أيوه | أيوه |
| [[ip neigh]] | لأ | اللي كلمته بس | لأ |

> على الماك [[brew install nmap arp-scan]] ونفس الأوامر بـ [[-I en0]]، و [[arp -a]] بدل [[ip neigh]] (من الـ docs). وعلى شبكتك انت بس.

## الخلاصة

اعرف الشبكة من [[ip -br a]]، وبعدين [[sudo arp-scan --localnet]] أبسط حاجة للشبكة المحلية، و [[sudo nmap -sn]] لو محتاج الأسامي. و MAC عشوائي مش معناه جهاز مريب.`,
          lines: [
            R`بيعرض عنوان جهازك على كل كارت في سطر. بص على عنوان الكارت الحقيقي (زي [[192.168.1.37/24]]): الـ [[/24]] معناها إن شبكتك هي [[192.168.1.0]] لحد [[192.168.1.255]]، وده الرينج اللي هنفحصه في السطور الجاية.`,
            R`جدول الطرق: [[default via 192.168.1.1]] هو عنوان الراوتر، والسطر اللي فيه [[192.168.1.0/24]] بيأكد إن دي شبكتك المحلية. كده عرفت الراوتر عشان متتلخبطش فيه وسط الأجهزة اللي هتظهر.`,
            R`الأداتين مش متسطبين افتراضيًا. ومن غير [[-y]]، [[apt]] هيسألك [[Y/n]] قبل التسطيب، فدوس Enter أو [[y]].`,
            R`[[-sn]] (no port scan) بيدوّر بس مين موجود على الشبكة من غير ما يفحص بورتات، فبيخلص بسرعة. [[192.168.1.0/24]] يعني الـ ٢٥٦ عنوان كلهم. و [[sudo]] بتخلي nmap يسأل بـ ARP على الشبكة المحلية، وده أدق وبيطلّع الـ MAC واسم الشركة؛ من غيرها بيجرّب يتصل ببورتات ويفوّت أجهزة كتير.`,
            R`[[arp-scan]] بيبعت سؤال ARP («مين صاحب العنوان ده؟») لكل عنوان في الشبكة، و [[--localnet]] بيحسب الرينج لوحده من عنوان كارتك فمش محتاج تكتبه. الأجهزة لازم ترد على ARP حتى لو بتتجاهل الـ ping، فبيلاقي موبايلات وأجهزة nmap ممكن يفوّتها، ومعاها الـ MAC واسم الشركة المصنّعة. محتاج [[sudo]] عشان يبعت packets خام.`,
            R`بيعرض الـ ARP cache بتاع الكيرنل: الأجهزة اللي جهازك كلّمها مؤخرًا وعناوينها والـ MAC بتاعها، وحالة كل واحد ([[REACHABLE]] لسه متكلم معاه، [[STALE]] من فترة). مبيبعتش أي حاجة على الشبكة، فهادي بس ناقص: جهاز عمرك ما كلّمته مش هيظهر.`
          ],
          sol: R`ناتج حقيقي من شبكة Docker عملتها فيها ٤ containers وراوتر ([[172.30.0.0/24]] بدل 192.168.1.0/24)، من container بـ NET_ADMIN و NET_RAW. [[sudo nmap -sn 172.30.0.0/24]]:
[[Nmap scan report for bl-nm.bl-lan (172.30.0.10)]]
[[Host is up (0.000026s latency).]]
[[MAC Address: 02:4F:4A:14:65:AC (Unknown)]]
... ونفس الكلام لـ 172.30.0.1 و .40 و .41، وفي الآخر [[Nmap done: 256 IP addresses (5 hosts up) scanned in 2.11 seconds]] (الخامس هو جهازي). والأسامي جاية من DNS بتاع Docker؛ في البيت هتلاقي أسامي من الراوتر أو من غير اسم.

[[sudo arp-scan --localnet]]:
[[Interface: eth0, type: EN10MB, MAC: b6:e9:5f:a9:3a:92, IPv4: 172.30.0.5]]
[[172.30.0.40	6e:db:2b:c1:d3:88	(Unknown: locally administered)]]
... و [[256 hosts scanned in 1.999 seconds (128.06 hosts/sec). 4 responded]]. هنا كلهم [[locally administered]] لأن Docker بيعمل MACs عشوائية؛ في البيت هتلاقي [[(Apple, Inc.)]] أو [[(TP-LINK TECHNOLOGIES CO.,LTD.)]] لأجهزة كتير.

و [[ip neigh]] بعد الـ scan كان فيه سطر واحد: [[172.30.0.1 dev eth0 lladdr 9a:bb:c3:01:61:60 REACHABLE]]، وبعد [[ping]] لـ .40 ولعنوان مش موجود زاد [[172.30.0.40 ... REACHABLE]] و [[172.30.0.99 dev eth0 INCOMPLETE]]. ومن غير sudo، [[nmap -sn]] لقى ٣ من ٥ ومن غير MAC.`,
          ref: [
            { t: R`nmap(1): Host Discovery (-sn)`, url: "https://nmap.org/book/man-host-discovery.html" },
            { t: R`arp-scan(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/arp-scan.1.html" },
          ],
          pre: [
            "bash/ip a / ip route",
            "bash/diff",
            "bash/sudo",
          ],
        },
        {
          cmd: "avahi-browse و .local",
          title: "الطابعة والأجهزة اللي بتعلن عن نفسها",
          desc: R`أجهزة كتير على الشبكة بتعلن عن اسمها والخدمات اللي عندها من غير DNS ولا إعداد: الطابعات، والـ Chromecast والتلفزيونات، والماك، والـ NAS، وأي لينكس عليه Avahi. الطريقة اسمها mDNS (multicast DNS) ومعاها DNS-SD (اكتشاف الخدمات)، وأبل بتسميها Bonjour. و Avahi هو اللي بيعملها على لينكس: [[ping printer.local]] بيوصل من غير ما تعرف الـ IP، و [[avahi-browse]] بيوريك كل اللي بيعلن.

الأسماء اللي بتخلص بـ [[.local]] مش بتروح لسيرفر DNS: جهازك بيسأل الشبكة كلها «مين اسمه printer.local؟» (على العنوان 224.0.0.251 بورت 5353 UDP) والجهاز نفسه بيرد بالـ IP. على أوبونتو Desktop شغال من الأول (باكدج [[avahi-daemon]] و [[libnss-mdns]])، وسطر [[hosts:]] في [[/etc/nsswitch.conf]] فيه [[mdns4_minimal]] قبل [[dns]]، فـ [[ping]] و [[ssh pi@raspberrypi.local]] وأي برنامج بيفهموها. وعلى سيرفر: [[sudo apt install avahi-daemon avahi-utils libnss-mdns]]، وجهازك نفسه هيبقى اسمه [[hostname.local]].

[[avahi-browse]]: [[-a]] (all) كل أنواع الخدمات، و [[-r]] (resolve) هات الاسم والـ IP والبورت لكل خدمة، و [[-t]] (terminate) اطبع اللي لقيته واخرج بدل ما يفضل يتابع، و [[-p]] (parsable) سطور مفصولة بـ [[;]] للسكربتات. وفي الناتج: [[+]] خدمة ظهرت، و [[=]] تفاصيلها بعد الـ resolve، و [[-]] خدمة اختفت. وأنواع مشهورة: [[_ipp._tcp]] طابعة (Internet Printer)، و [[_smb._tcp]] فولدر مشترك (Microsoft Windows Network)، و [[_googlecast._tcp]] Chromecast، و [[_ssh._tcp]]، و [[_airplay._tcp]]. و [[avahi-browse -rt _ipp._tcp]] للطابعات بس. وسطر [[txt]] فيه تفاصيل زيادة زي موديل الطابعة.

[[avahi-resolve -n printer.local]] (name) يحوّل اسم لـ IP عن طريق Avahi مباشرة، مفيد لما تشك في nsswitch. ولو الاسم مش موجود بيطبع [[Timeout reached]] بعد ثواني.

مع الأجهزة التانية: الماك بيعلن عن نفسه ويرد على [[اسمه.local]] من غير أي إعداد. وويندوز 10 و 11 بيقدروا يحلّوا أسماء [[.local]]، فـ [[ping laptop.local]] من ويندوز بيوصل لجهاز لينكس عليه Avahi، لكن الفولدرات المشتركة في ويندوز ممكن متظهرش في avahi-browse (الدرس الجاي بيوصلها بالـ IP). ولو مفيش حاجة بتظهر: فايروول بيمنع UDP 5353 ([[sudo ufw allow 5353/udp]])، أو شبكة الضيوف في الراوتر بتعزل الأجهزة عن بعض، أو الأجهزة على شبكات مختلفة؛ mDNS مبيعدّيش الراوتر.`,
          example: R`sudo apt install avahi-daemon avahi-utils libnss-mdns
grep hosts /etc/nsswitch.conf
ping -c 2 printer.local
avahi-resolve -n printer.local
avahi-browse -art
avahi-browse -rt _ipp._tcp`,
          try: R`على شبكة بيتك: [[avahi-browse -art]] وشوف مين بيعلن (طابعة؟ تلفزيون؟ ماك؟). وبعدين جرّب [[ping اسم-جهازك.local]] من موبايل أو جهاز تاني على نفس الواي فاي.`,
          practice: [
            { lvl: 'سريع', t: R`بعد تسطيب [[libnss-mdns]]: [[grep hosts /etc/nsswitch.conf]].`, done: R`السطر فيه [[mdns4_minimal [NOTFOUND=return] ]] قبل [[dns]]: يعني أي اسم آخره [[.local]] بيتسأل بـ mDNS على الشبكة، ولو مردش حد مبيروحش للـ DNS العادي.`, sol: R`~~~text اتشغّل فعلًا (اللابتوب في المعمل: ubuntu:24.04 عليه libnss-mdns)
ali@laptop:~$ grep hosts /etc/nsswitch.conf
hosts:          files mdns4_minimal [NOTFOUND=return] dns
~~~

**ليه كده:** سطر [[hosts:]] هو الترتيب اللي البرامج بتدوّر بيه على اسم: [[files]] (يعني [[/etc/hosts]]) الأول، وبعدين [[mdns4_minimal]] (اسأل الشبكة بـ mDNS لو الاسم آخره [[.local]])، و [[[NOTFOUND=return]]] معناها لو mDNS قال «مش موجود» وقّف هنا ومتسألش الـ DNS العادي، وبعدين [[dns]] لكل الأسامي التانية.

**الغلطة الشائعة:** تسطّب [[avahi-daemon]] بس وتستغرب إن [[ping printer.local]] مش شغال. [[avahi-browse]] بيكلم avahi مباشرة فبيلاقي الجهاز، بس [[ping]] و [[curl]] و [[ssh]] بيسألوا عن طريق سطر [[hosts:]]، ومن غير [[mdns4_minimal]] فيه (اللي بيضيفه [[libnss-mdns]]) بيقولوا الاسم مش موجود (تحت: شلنا الكلمة مؤقتًا ورجعناها).

~~~text اتشغّل فعلًا (نفس اللابتوب: سطر hosts من غير mdns4_minimal، وبعدين رجّعناه)
ali@laptop:~$ sudo cp /etc/nsswitch.conf /tmp/ns.bak; sudo sed -i "s/mdns4_minimal \[NOTFOUND=return\] //" /etc/nsswitch.conf; grep hosts /etc/nsswitch.conf
hosts:          files dns
ali@laptop:~$ getent hosts printer.local; echo "getent exit=$?"; ping -c 1 printer.local
getent exit=2
ping: printer.local: No address associated with hostname
ali@laptop:~$ sudo cp /tmp/ns.bak /etc/nsswitch.conf; getent hosts printer.local
192.168.1.40    printer.local
~~~` },
            { lvl: 'تطبيق', t: R`على شبكة فيها طابعة أو ماك أو تلفزيون: [[avahi-browse -rt _ipp._tcp]] (أو [[avahi-browse -art]] لكل حاجة)، وخد اسم جهاز، واسأل [[avahi-resolve -n الاسم.local]] و [[getent hosts الاسم.local]].`, done: R`[[avahi-resolve]] و [[getent]] بيطلّعوا نفس الـ IP، ونفس الـ IP ده بيظهر في [[address]] في ناتج avahi-browse. يعني البرامج العادية بقت تعرف [[.local]] لوحدها.`, sol: R`~~~text اتشغّل فعلًا (نفس المعمل: الطابعة بتعلن عن نفسها بـ _ipp._tcp على 631)
ali@laptop:~$ avahi-browse -rt _ipp._tcp
+   eth0 IPv4 Office Printer                                Internet Printer     local
=   eth0 IPv4 Office Printer                                Internet Printer     local
   hostname = [printer.local]
   address = [192.168.1.40]
   port = [631]
   txt = ["ty=Lab LaserJet"]
ali@laptop:~$ avahi-resolve -n printer.local; getent hosts printer.local
printer.local	192.168.1.40
192.168.1.40    printer.local
~~~

**ليه كده:** [[avahi-browse -rt _ipp._tcp]]: [[_ipp._tcp]] نوع الخدمة (طباعة)، و [[-t]] بيخلّص لما الإجابات تيجي بدل ما يفضل مستني، و [[-r]] بيـ resolve كل خدمة: السطر [[+]] (لقى) وبعده [[=]] ومعاه الاسم والـ IP والبورت والـ TXT. [[avahi-resolve -n]] و [[getent hosts]] رجّعوا نفس [[192.168.1.40]] اللي في [[address]]: [[getent]] بيسأل بنفس طريقة أي برنامج، فده دليل إن ping و ssh هيعرفوا [[printer.local]].

**الغلطة الشائعة:** [[avahi-browse]] من غير [[-r]]: بيطبع سطر [[+]] بالاسم بس من غير IP ولا بورت (تحت)، فتفتكر إنه مش لاقي العنوان.

~~~text اتشغّل فعلًا (نفس المعمل، من غير -r)
ali@laptop:~$ avahi-browse -t _ipp._tcp
+   eth0 IPv4 Office Printer                                Internet Printer     local
~~~` },
            { lvl: 'تحدي', t: R`أعلن عن سيرفر بتاعك: [[python3 -m http.server 8000 &]] وبعدين [[avahi-publish -s "My web" _http._tcp 8000]]، ومن جهاز تاني على نفس الواي فاي [[avahi-browse -rt _http._tcp]] (أو [[dns-sd -B _http._tcp]] على ماك).`, done: R`الجهاز التاني بيلاقي [[My web]] ومعاه اسم جهازك والبورت 8000، و [[curl http://اسم-جهازك.local:8000]] من هناك بيرد. ولما تقفل [[avahi-publish]] بـ Ctrl+C الإعلان بيختفي.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (على اللابتوب python3 -m http.server 8000 و avahi-publish شغالين في الخلفية، والأوامر من جهاز تاني nas على نفس الشبكة)
--- على اللابتوب شغالين في الخلفية: python3 -m http.server 8000 و avahi-publish -s "My web" _http._tcp 8000
ali@nas:~$ avahi-browse -rt _http._tcp
+   eth0 IPv4 My web                                        Web Site             local
=   eth0 IPv4 My web                                        Web Site             local
   hostname = [laptop.local]
   address = [192.168.1.10]
   port = [8000]
   txt = []
ali@nas:~$ curl -sI http://laptop.local:8000 | head -1
HTTP/1.0 200 OK
--- اتقفل avahi-publish على اللابتوب (Ctrl+C)
ali@nas:~$ avahi-browse -rt _http._tcp; echo "lines: $(avahi-browse -rt _http._tcp | wc -l)"
lines: 0
~~~

**ليه كده:** [[avahi-publish -s "My web" _http._tcp 8000]] بيعلن على الشبكة «فيه موقع اسمه My web على البورت 8000 عند الجهاز ده». الـ nas لقاه بالاسم ومعاه [[laptop.local]] و [[192.168.1.10]] والبورت، و [[curl http://laptop.local:8000]] رد [[200 OK]] من غير ما حد يكتب IP. ولما [[avahi-publish]] اتقفل بـ Ctrl+C (SIGINT)، الإعلان اتشال، و [[avahi-browse]] مبقاش لاقي حاجة (٠ سطور). الإعلان عايش طول ما البرنامج شغال.

**الغلطة الشائعة:** تشغّل [[avahi-publish]] في ترمنال وتقفل الترمنال وتفتكر إن الخدمة لسه معلنة: الإعلان بيموت معاه. للإعلان الدايم حط ملف [[.service]] في [[/etc/avahi/services/]] (زي الطابعة في المعمل)، و avahi-daemon بيعلن عنه لوحده.` },
          ],
          mac: ["diff", R`Bonjour جوه الماك من الأول: [[ping printer.local]] شغال، والتصفح بـ [[dns-sd -B _services._dns-sd._udp]] (أنواع الخدمات الموجودة) و [[dns-sd -B _ipp._tcp]] (الطابعات)، و [[dns-sd -G v4 printer.local]] بدل avahi-resolve. و dns-sd مبيخلصش لوحده: Ctrl+C.`],
          deep: {
            why: R`في البيت أو مكتب صغير مفيش DNS داخلي، والراوتر بيدّي عناوين بتتغير. فبدل ما تحفظ إن الطابعة 192.168.1.37 النهارده، تكتب [[printer.local]]. وبرامج الطباعة والـ Chromecast والـ AirPlay كلها بتلاقي الأجهزة بالطريقة دي، فلما «الطابعة مش ظاهرة»، avahi-browse بيقولك المشكلة في الإعلان ولا في الطباعة.`,
            how: R`كل جهاز عليه mDNS بيسمع على 224.0.0.251:5353. لما برنامج يسأل عن اسم بيخلص بـ [[.local]]، Avahi بيبعت السؤال multicast للشبكة كلها، واللي اسمه كده بيرد بالـ IP. ونفس الفكرة للخدمات: «مين عنده [[_ipp._tcp]]؟» وكل طابعة بترد باسمها والبورت والتفاصيل.

و [[mdns4_minimal [NOTFOUND=return]]] في nsswitch معناها: الاسم بيخلص بـ .local؟ اسأل mDNS، ولو ملقتش متكمّلش لـ DNS العادي. وأي جهاز بيعلن خدماته من ملفات في [[/etc/avahi/services/]]، وبرامج زي Samba و CUPS بتعلن لوحدها.`,
            when: R`[[ssh pi@raspberrypi.local]] أول مرة بعد تسطيب Raspberry Pi OS. تلاقي IP الطابعة عشان تضيفها يدوي. تتأكد إن الـ NAS بيعلن. وتشغّل Avahi على سيرفر البيت عشان تدخله بالاسم بدل الـ IP.`,
            mistakes: R`تفتكر [[.local]] بيشتغل من برّه البيت أو عبر VPN، وهو على الشبكة المحلية بس. وتسمّي دومين داخلي في شركتك [[.local]] فيتعارض مع mDNS. ونسيان [[libnss-mdns]] على سيرفر، فـ avahi-browse يلاقي الأجهزة بس ping مش عارف الاسم. وفايروول قافل 5353.`
          },
          teach: R`## الأجهزة بتعلن عن نفسها على الشبكة، و [[.local]] و [[avahi-browse]] بيسمعوا الإعلانات دي

نفس معمل البيت بتاع الدرس اللي فات، وعلى كل جهاز avahi-daemon و D-Bus: [[printer]] ([[192.168.1.40]]) بيعلن عن طابعة بملف في [[/etc/avahi/services/]]، و [[nas]] ([[192.168.1.20]]) عليه Samba، و [[laptop]] اللي بشغّل منه.

---

## ١. [[sudo apt install avahi-daemon avahi-utils libnss-mdns]]

| الباكدج | فيه إيه |
|---|---|
| [[avahi-daemon]] | الخدمة اللي بتعلن وبتسمع |
| [[avahi-utils]] | أدوات الترمنال [[avahi-browse]] و [[avahi-resolve]] اللي بنكلّم بيها الخدمة |
| [[libnss-mdns]] | بتخلي أي برنامج ([[ping]] و [[ssh]]) يفهم [[.local]] |

وعلى اللابتوب التلاتة متسطبين:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ dpkg -l avahi-daemon avahi-utils libnss-mdns | grep ^ii | cut -c1-40
ii  avahi-daemon      0.8-13ubuntu6.3 am
ii  avahi-utils       0.8-13ubuntu6.3 am
ii  libnss-mdns:amd64 0.15.1-4build1  am
~~~

## ٢. [[grep hosts /etc/nsswitch.conf]]

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ grep hosts /etc/nsswitch.conf
hosts:          files mdns4_minimal [NOTFOUND=return] dns
~~~

ده ترتيب البحث عن أي اسم، من الشمال:

| الحتة | معناها |
|---|---|
| [[files]] | دوّر في [[/etc/hosts]] الأول قبل أي شبكة |
| [[mdns4_minimal]] | لو الاسم بيخلص بـ [[.local]]، اسأل الشبكة بـ mDNS (IPv4) |
| [[[NOTFOUND=return] ]] | ولو mDNS ملقاش، اقف ومتسألش DNS |
| [[dns]] | باقي الأسماء لسيرفر الـ DNS |

[[libnss-mdns]] هي اللي زوّدت [[mdns4_minimal]] لما اتسطبت.

## ٣. [[ping -c 2 printer.local]]

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ ping -c 2 printer.local
PING printer.local (192.168.1.40) 56(84) bytes of data.
64 bytes from bl-printer.bl-home (192.168.1.40): icmp_seq=1 ttl=64 time=0.242 ms
64 bytes from bl-printer.bl-home (192.168.1.40): icmp_seq=2 ttl=64 time=0.101 ms

--- printer.local ping statistics ---
2 packets transmitted, 2 received, 0% packet loss, time 1001ms
rtt min/avg/max/mdev = 0.101/0.171/0.242/0.070 ms
~~~

جهازي بعت سؤال للشبكة كلها «مين printer.local؟»، والطابعة ردت بعنوانها. (الاسم اللي في سطور الرد من DNS بتاع Docker، مش مهم.)

## ٤. [[avahi-resolve -n printer.local]]

[[-n]] (name) حوّل اسم لعنوان عن طريق Avahi مباشرة:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ avahi-resolve -n printer.local
printer.local	192.168.1.40
~~~

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ avahi-resolve -n nothere.local; echo "exit=$?"
Failed to resolve host name 'nothere.local': Timeout reached
exit=0
~~~

ولاحظ إن exit code كان 0 رغم إنه ملقاش، فلو بتستخدمه في سكربت افحص الناتج نفسه مش الـ exit code.

## ٥. [[avahi-browse -art]]

[[-a]] (all) كل الأنواع، و [[-r]] (resolve) هات التفاصيل، و [[-t]] (terminate) اخرج بعد ما تخلص:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ avahi-browse -art
+   eth0 IPv4 Office Printer                                Internet Printer     local
+   eth0 IPv4 NAS                                           Device Info          local
+   eth0 IPv4 NAS                                           Microsoft Windows Network local
=   eth0 IPv4 NAS                                           Device Info          local
   hostname = [nas.local]
   address = [192.168.1.20]
   port = [0]
   txt = ["model=MacSamba"]
=   eth0 IPv4 NAS                                           Microsoft Windows Network local
   hostname = [nas.local]
   address = [192.168.1.20]
   port = [445]
   txt = []
=   eth0 IPv4 Office Printer                                Internet Printer     local
   hostname = [printer.local]
   address = [192.168.1.40]
   port = [631]
   txt = ["ty=Lab LaserJet"]
~~~

### نقرا سطر [[+]]

| العمود | القيمة | معناها |
|---|---|---|
| أول علامة | [[+]] | خدمة ظهرت. و [[=]] تفاصيلها، و [[-]] اختفت |
| الكارت | [[eth0]] | سمعها على أنهي كارت |
| البروتوكول | [[IPv4]] | |
| الاسم | [[Office Printer]] | اسم الخدمة اللي الجهاز اختاره |
| النوع | [[Internet Printer]] | اسم مقروء لـ [[_ipp._tcp]] |
| الدومين | [[local]] | |

### وسطور [[=]]

[[hostname]] اسم الجهاز، و [[address]] عنوانه، و [[port]] البورت (631 بتاع الطباعة، و 445 بتاع SMB)، و [[txt]] تفاصيل زيادة: هنا موديل الطابعة. وكمان Samba على الـ NAS أعلن عن [[Microsoft Windows Network]] ([[_smb._tcp]]) و [[Device Info]] لوحده من غير ما أكتب أي ملف.

## ٦. [[avahi-browse -rt _ipp._tcp]]

نوع واحد بس بدل [[-a]]:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ avahi-browse -rt _ipp._tcp
+   eth0 IPv4 Office Printer                                Internet Printer     local
=   eth0 IPv4 Office Printer                                Internet Printer     local
   hostname = [printer.local]
   address = [192.168.1.40]
   port = [631]
   txt = ["ty=Lab LaserJet"]
~~~

و [[-p]] (parsable) لو هتعالجه بسكربت، والمسافة بتتكتب [[\032]]:

~~~text اتشغّل فعلًا (معمل Docker للبيت، شبكة 192.168.1.0/24؛ من اللابتوب 192.168.1.10، يوزر ali)
$ dpkg -l avahi-daemon avahi-utils libnss-mdns | grep ^ii | cut -c1-40
ii  avahi-daemon      0.8-13ubuntu6.3 am
ii  avahi-utils       0.8-13ubuntu6.3 am
ii  libnss-mdns:amd64 0.15.1-4build1  am
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[ping اسم.local]] | أي برنامج بيفهم .local |
| [[avahi-resolve -n اسم.local]] | حوّل الاسم لعنوان IP عن طريق Avahi مباشرة |
| [[avahi-browse -art]] | كل الخدمات بالتفاصيل |
| [[avahi-browse -rt نوع]] | خدمات نوع واحد بس، زي الطابعات |

## على الماك

Bonjour موجود من الأول، و [[ping printer.local]] شغال، والتصفح بـ [[dns-sd -B _ipp._tcp]] (من الـ man page، و dns-sd مبيخلصش لوحده: Ctrl+C).

## الخلاصة

[[.local]] = اسأل الشبكة المحلية مش الـ DNS. و [[avahi-browse -art]] بيوريك كل جهاز بيعلن: اسمه وعنوانه وبورته. وده جوه الشبكة بس.`,
          lines: [
            R`[[avahi-daemon]] الخدمة اللي بتعلن اسم جهازك على الشبكة كـ [[اسم.local]] وبتسمع لإعلانات الأجهزة التانية، و [[avahi-utils]] فيها أوامر الترمنال، و [[libnss-mdns]] بتخلي أي برنامج ([[ping]] و [[ssh]] والمتصفح) يفهم أسامي [[.local]]. على أوبونتو Desktop متسطبين، وعلى Server غالبًا لأ.`,
            R`بيطبع سطر [[hosts:]] من الملف اللي بيحدد ترتيب البحث عن أي اسم. لازم تلاقي [[mdns4_minimal]] قبل [[dns]]؛ لو مش موجود، أسامي [[.local]] هتروح للـ DNS العادي اللي ميعرفهاش، والـ ping هيقول الاسم مش موجود.`,
            R`[[-c 2]] اتنين packets بس ويقف. الاسم بيخلص بـ [[.local]]، فجهازك بيسأل الشبكة كلها بـ mDNS «مين printer.local؟» والجهاز نفسه بيرد بعنوانه، من غير أي سيرفر DNS. لو أول سطر طلع فيه IP، يبقى حل الأسماء شغال.`,
            R`[[-n]] (name) بيحوّل الاسم لـ IP عن طريق Avahi مباشرة من غير [[nsswitch.conf]]. لو ده نجح والـ ping فشل، يبقى المشكلة في سطر [[hosts:]] مش في الشبكة أو الجهاز.`,
            R`[[-a]] (all) كل أنواع الخدمات اللي الأجهزة معلنة عنها، و [[-r]] (resolve) لكل واحدة اسم الجهاز وعنوانه والبورت والتفاصيل، و [[-t]] (terminate) يطبع اللي لقاه ويخرج؛ من غير [[-t]] بيفضل شغال مستني إعلانات جديدة لحد Ctrl+C.`,
            R`بدل كل الخدمات، نوع واحد: [[_ipp._tcp]] يعني بروتوكول الطباعة IPP على TCP، يعني الطابعات اللي على الشبكة وعناوينها. وبنفس الطريقة [[_ssh._tcp]] للأجهزة اللي فاتحة SSH، و [[_smb._tcp]] للفولدرات المشتركة.`
          ],
          sol: R`ناتج حقيقي من ٣ containers أوبونتو 24.04 على شبكة Docker واحدة، عليهم avahi-daemon 0.8: واحد اسمه printer بيعلن [[_ipp._tcp]] بملف في [[/etc/avahi/services]]، وواحد اسمه nas عليه Samba، وجهازي. [[avahi-browse -art]]:
[[+   eth0 IPv4 NAS                                           Device Info          local]]
[[+   eth0 IPv4 NAS                                           Microsoft Windows Network local]]
[[+   eth0 IPv4 Office LaserJet                               Internet Printer     local]]
[[=   eth0 IPv4 Office LaserJet                               Internet Printer     local]]
[[   hostname = [printer.local]]]
[[   address = [172.30.0.40]]]
[[   port = [631]]]
[[   txt = ["ty=HP LaserJet Pro" "rp=printers/office"]]]
ولاحظ إن Samba أعلن عن [[_smb._tcp]] لوحده (بالـ port 445). و [[ping -c 2 printer.local]] طبع [[PING printer.local (172.30.0.40) 56(84) bytes of data.]] ورد مرتين، و [[avahi-resolve -n printer.local]] طبع [[printer.local	172.30.0.40]]، و [[getent hosts nas.local]] طبع [[172.30.0.41     nas.local]]. واسم مش موجود: [[Failed to resolve host name 'nothere.local': Timeout reached]]. وسطر nsswitch: [[hosts:          files mdns4_minimal [NOTFOUND=return] dns]].`,
          ref: [
            { t: R`avahi-browse(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/avahi-browse.1.html" },
            { t: R`avahi-publish(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/avahi-publish.1.html" },
            { t: R`nsswitch.conf(5)`, url: "https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html" },
          ],
          pre: [
            "bash/ping",
            "bash/curl",
          ],
        },
        {
          cmd: "smbclient و mount -t cifs",
          title: "افتح فولدر مشترك من ويندوز",
          desc: R`الفولدرات المشتركة في ويندوز (و NAS زي Synology، و Samba على لينكس) بتشتغل ببروتوكول اسمه SMB (أو CIFS، اسمه القديم). [[smbclient]] بيدخلها من الترمنال زي FTP: تشوف وتنزّل وترفع، و [[mount -t cifs]] بيركّبها كفولدر عادي جوه لينكس، فأي برنامج يفتح ملفاتها كأنها على جهازك.

التسطيب: [[sudo apt install smbclient cifs-utils]]؛ الأولى للتصفح، والتانية فيها [[mount.cifs]] اللي mount بيحتاجه. [[smbclient -L //192.168.1.20 -U ali]] (list) يعرض الفولدرات المشتركة على الجهاز ده، و [[-U ali]] اليوزر وهيسألك الباسورد. وتعرف IP جهاز الويندوز من [[ipconfig]] عليه أو من [[arp-scan]]؛ الـ IP أضمن من الاسم. وفي آخر الناتج سطر [[SMB1 disabled -- no workgroup available]]، وده عادي: SMB1 القديم مقفول لأسباب أمنية، فـ smbclient مش بيعرض لستة الـ workgroup.

[[smbclient //192.168.1.20/Docs -U ali]] يدخل الفولدر Docs ويفتحلك [[smb: \>]]، وجواه: [[ls]] و [[cd]]، و [[get ملف]] تنزيل، و [[put ملف]] رفع، و [[mget *.pdf]] كذا ملف، و [[lcd]] يغيّر فولدرك المحلي، و [[exit]]. و [[-c "ls; get file"]] ينفّذ أوامر ويخرج من غير prompt.

mount: [[sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o username=ali,uid=$(id -u),gid=$(id -g),vers=3.0]]:
• [[-t cifs]] النوع، و [[-o]] الإعدادات مفصولة بفواصل.
• [[username=ali]] وهيسأل الباسورد.
• [[uid]] و [[gid]]: الملفات تبان ملكك انت. من غيرهم بتبان ملك root ومش هتعرف تكتب. و [[$(id -u)]] بيتحسب في الشيل بتاعك قبل sudo، فبيبقى رقمك انت.
• [[vers=3.0]] نسخة SMB. من غيرها بيتفاوض على الأعلى (عندي طلعت 3.1.1). و [[vers=1.0]] اترفض في الـ kernel الحديث، ولو جهاز قديم جدًا محتاجها الأحسن تحدّثه.

ثابت بعد الريستارت: الباسورد في ملف credentials مش في [[/etc/fstab]] (لأن fstab أي يوزر يقراه): ملف فيه [[username=]] و [[password=]] بـ [[chmod 600]]. وسطر fstab فيه [[_netdev]] (ده محتاج شبكة، استنى لما تقوم)، و [[nofail]] (لو الجهاز التاني مقفول، كمّل الـ boot عادي)، و [[mount -a]] يجرّب السطر قبل الريستارت (شوف درس «lsblk / mount» في تاب «VPS»).

من ناحية ويندوز: على الفولدر Properties ← Sharing ← Share. واليوزر هو يوزر ويندوز؛ ولو داخل بحساب مايكروسوفت، غالبًا الإيميل وباسورده (مش الـ PIN). والشبكة لازم متعرّفة Private مش Public عشان File and Printer Sharing (بورت 445) يبقى مفتوح في الفايروول. والأخطاء: [[NT_STATUS_LOGON_FAILURE]] يوزر أو باسورد غلط، و [[NT_STATUS_BAD_NETWORK_NAME]] اسم الفولدر غلط، و [[mount error(13): Permission denied]] نفس الأولى من mount، و [[mount error(22): Invalid argument]] غالبًا [[vers]] مش مدعوم (و [[sudo dmesg | tail]] بيقول السبب).`,
          example: R`sudo apt install smbclient cifs-utils
smbclient -L //192.168.1.20 -U ali
smbclient //192.168.1.20/Docs -U ali
sudo mkdir -p /mnt/docs
sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o username=ali,uid=$(id -u),gid=$(id -g),vers=3.0
df -hT /mnt/docs
sudo umount /mnt/docs`,
          try: R`شيّر فولدر من جهاز ويندوز في البيت (أو استخدم NAS). اعرض الفولدرات بـ [[-L]]، وادخل نزّل ملف وارفع ملف بـ smbclient. وبعدين ركّبه على [[/mnt/docs]] واعمل ملف جواه من لينكس وشوفه ظهر على ويندوز. وفي الآخر خليه ثابت بالـ credentials و fstab.`,
          practice: [
            { lvl: 'سريع', t: R`[[smbclient -L //IP-الجهاز -U اسمك]] واكتب الباسورد.`, done: R`جدول [[Sharename]] فيه الفولدرات المشتركة ومعاهم [[IPC$]] (وعلى ويندوز كمان [[ADMIN$]] و [[C$]]). لو طلع [[NT_STATUS_LOGON_FAILURE]] يبقى اليوزر أو الباسورد غلط، مش الشبكة.`, sol: R`~~~text اتشغّل فعلًا (اللابتوب في ترمنال حقيقي، والـ nas عليه samba ومشاركة Docs. الباسورد اتكتب ومبيظهرش؛ المرة التانية باسورد غلط)
ali@laptop:~$ smbclient -L //192.168.1.20 -U ali
Password for [WORKGROUP\ali]:

	Sharename       Type      Comment
	---------       ----      -------
	print$          Disk      Printer Drivers
	Docs            Disk      
	IPC$            IPC       IPC Service (nas server (Samba, Ubuntu))
SMB1 disabled -- no workgroup available
ali@laptop:~$ smbclient -L //192.168.1.20 -U ali
Password for [WORKGROUP\ali]:
session setup failed: NT_STATUS_LOGON_FAILURE
~~~

**ليه كده:** [[-L]] بيطلب لستة المشاركات. [[Docs]] المشاركة اللي عملناها، و [[print$]] بتاعة samba للطابعات، و [[IPC$]] قناة داخلية موجودة دايمًا. و [[SMB1 disabled -- no workgroup available]] مش غلط: smbclient بيحاول يجيب لستة الـ workgroup بالبروتوكول القديم SMB1 اللي مقفول. بالباسورد الغلط: [[NT_STATUS_LOGON_FAILURE]]، يعني الشبكة شغالة والسيرفر رد، والمشكلة في اليوزر أو الباسورد.

**الغلطة الشائعة:** تفتكر كل error من smbclient مشكلة باسورد. لو الجهاز مش موجود أو مطفي الرسالة بتبقى عن الاتصال نفسه (تحت: عنوان مفيهوش جهاز)، فاقرا الرسالة قبل ما تغيّر الباسورد.

~~~text اتشغّل فعلًا (نفس اللابتوب: عنوان مفيش عليه جهاز)
ali@laptop:~$ smbclient -L //192.168.1.99 -A ~/.smbcred; echo "exit=$?"
do_connect: Connection to 192.168.1.99 failed (Error NT_STATUS_HOST_UNREACHABLE)
exit=1
~~~` },
            { lvl: 'تطبيق', t: R`من غير ما تدخل الـ prompt: [[smbclient //IP/Docs -U اسمك -c 'ls; put notes.txt; get report.pdf']].`, done: R`بيطبع لستة الملفات، و [[notes.txt]] بيظهر على الجهاز التاني، و [[ls -l report.pdf]] عندك موجود. ده الشكل اللي تحطه في سكربت باك أب.`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (اللابتوب في ترمنال حقيقي والباسورد اتكتب، وبعدين بصّينا على الفولدر في الـ nas نفسه)
ali@laptop:~$ echo "meeting notes" > notes.txt; ls
devices-2026-12-23.txt
known.txt
lab
notes.txt
ali@laptop:~$ smbclient //192.168.1.20/Docs -U ali -c 'ls; put notes.txt; get report.pdf'
Password for [WORKGROUP\ali]:
  .                                   D        0  Wed Dec 23 21:12:40 2026
  ..                                  D        0  Wed Dec 23 21:12:40 2026
  report.pdf                          N       18  Wed Dec 23 21:12:40 2026

		1055762868 blocks of size 1024. 991341364 blocks available
putting file notes.txt as \notes.txt (13.7 kb/s) (average 13.7 kb/s)
getting file \report.pdf of size 18 as report.pdf (17.6 KiloBytes/sec) (average 17.6 KiloBytes/sec)
ali@laptop:~$ ls -l report.pdf; cat report.pdf
-rw-r--r-- 1 ali ali 18 Dec 23 21:15 report.pdf
quarterly numbers
ali@nas:~$ ls -l /srv/docs
total 8
-rwxr--r-- 1 ali ali 14 Dec 23 21:15 notes.txt
-rw-r--r-- 1 ali ali 18 Dec 23 21:12 report.pdf
~~~

**ليه كده:** [[-c]] بيشغّل أوامر smbclient ورا بعض ويخرج، من غير الـ prompt التفاعلي: [[ls]] لستة الفولدر المشترك، و [[put notes.txt]] رفع الملف (من الفولدر الحالي عندك)، و [[get report.pdf]] نزّل الملف. وعلى الـ nas [[notes.txt]] ظهر ومالكه [[ali]] (اليوزر اللي دخلنا بيه)، و [[report.pdf]] عندك بنفس الـ 18 بايت.

**الغلطة الشائعة:** اسم فيه مسافة جوه [[-c]] من غير تنصيص: smbclient بيقسم الأمر هو كمان، فـ [[put my notes.txt]] بيفهمها «ارفع الملف [[my]] باسم [[notes.txt]]»، وبيقول [[my does not exist]] والكود 1 (تحت). حط الاسم بين [[" "]] جوه الـ [[-c]].

~~~text اتشغّل فعلًا (نفس اللابتوب: ملف اسمه my notes.txt)
ali@laptop:~$ echo x > "my notes.txt"; smbclient //192.168.1.20/Docs -A ~/.smbcred -c "put my notes.txt"; echo "exit=$?"
my does not exist
exit=1
ali@laptop:~$ smbclient //192.168.1.20/Docs -A ~/.smbcred -c 'put "my notes.txt"'; echo "exit=$?"
putting file my notes.txt as \my notes.txt (1.0 kb/s) (average 1.0 kb/s)
exit=0
~~~` },
            { lvl: 'تحدي', t: R`اعمل [[~/.smbcred]] فيه [[username=]] و [[password=]] و [[chmod 600]] عليه (درس «chmod»)، وركّب بـ [[-o credentials=$HOME/.smbcred,uid=$(id -u),gid=$(id -g)]]، واعمل ملف جوه من غير sudo.`, done: R`[[stat -c %a ~/.smbcred]] بيطبع [[600]]، و [[findmnt /mnt/docs]] بيوري [[cifs]]، و [[touch /mnt/docs/x]] من غير sudo بينجح، و [[ls -l /mnt/docs/x]] المالك انت مش root، والباسورد مش في [[history]].`, sol: R`~~~text اتشغّل فعلًا: تشغيلة واحدة (نفس المعمل؛ الكونتينر --privileged عشان mount، والكيرنل فيه cifs)
ali@laptop:~$ printf "username=ali\npassword=Lab-pass1\n" > ~/.smbcred; chmod 600 ~/.smbcred; stat -c "%a %U %n" ~/.smbcred
600 ali /home/ali/.smbcred
ali@laptop:~$ sudo mkdir -p /mnt/docs; sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o credentials=$HOME/.smbcred,uid=$(id -u),gid=$(id -g),vers=3.0; echo "exit=$?"
exit=0
ali@laptop:~$ findmnt -o TARGET,SOURCE,FSTYPE /mnt/docs; touch /mnt/docs/x; ls -l /mnt/docs/x
TARGET    SOURCE              FSTYPE
/mnt/docs //192.168.1.20/Docs cifs
-rwxr-xr-x 1 ali ali 0 Dec 23 21:15 /mnt/docs/x
ali@nas:~$ ls -l /srv/docs/x
-rwxr--r-- 1 ali ali 0 Dec 23 21:15 /srv/docs/x
ali@laptop:~$ sudo umount /mnt/docs; findmnt /mnt/docs; echo "findmnt exit=$?"
findmnt exit=1
~~~

**ليه كده:** [[~/.smbcred]] فيه اليوزر والباسورد، و [[chmod 600]] خلّاه ليك بس ([[stat]] قال [[600 ali]]). [[credentials=]] بيخلّي mount ياخد الباسورد من الملف، فمش مكتوب في الأمر ولا في الـ history ولا ظاهر في [[ps]]. و [[uid=$(id -u),gid=$(id -g)]] بيخلّي الملفات جوه [[/mnt/docs]] تبان ملكك، فـ [[touch]] من غير sudo نجح، و [[x]] ظهر على الـ nas. و [[findmnt]] قال [[cifs]]، وبعد [[umount]] مبقاش فيه حاجة (الكود 1).

**الغلطة الشائعة:** تركّب من غير [[uid]] و [[gid]]: الملفات بتبان ملك root، و [[touch]] كيوزر عادي بيفشل بـ Permission denied، فتروح تعمل كل حاجة بـ sudo (تحت).

~~~text اتشغّل فعلًا (نفس اللابتوب: mount من غير uid و gid)
ali@laptop:~$ sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o credentials=$HOME/.smbcred,vers=3.0; ls -ld /mnt/docs; touch /mnt/docs/y; echo "touch exit=$?"; sudo umount /mnt/docs
drwxr-xr-x 2 root root 0 Dec 23 21:21 /mnt/docs
touch: cannot touch '/mnt/docs/y': Permission denied
touch exit=1
~~~` },
          ],
          mac: ["diff", R`على الماك Finder: Cmd+K واكتب [[smb://192.168.1.20/Docs]]. ومن الترمنال: [[smbutil view //ali@192.168.1.20]] الفولدرات المشتركة، و [[mkdir ~/docs && mount_smbfs //ali@192.168.1.20/Docs ~/docs]] يركّب من غير sudo.`],
          deep: {
            why: R`ملفات على جهاز ويندوز أو NAS في البيت أو المكتب ومحتاجها على لينكس: باك أب بيتكتب على الـ NAS، أو سكربت بيعالج ملفات على فولدر مشترك، أو بس تنقل ملفات من غير فلاشة. ومن الترمنال بالذات على سيرفر من غير واجهة.`,
            how: R`SMB بروتوكول على بورت 445 TCP: العميل يتصل، ويتفاوض على النسخة (SMB 2 أو 3)، ويسجّل دخول بيوزر وباسورد (NTLM غالبًا)، ويفتح «share». و smbclient برنامج عادي بيعمل ده بنفسه (مكتبة Samba). أما [[mount -t cifs]] فالـ kernel نفسه هو اللي بيكلّم السيرفر، و [[mount.cifs]] بس بيجهّز الإعدادات ويدّيها للـ kernel.

ولأن الملفات على ويندوز ملهاش UID و GID لينكس، الـ kernel بيعرضها كلها بصاحب واحد: اللي في [[uid=]] (من غيره root)، وصلاحيات واحدة ([[file_mode]] و [[dir_mode]]، والافتراضي 0755). عشان كده الصلاحيات الحقيقية بيحددها ويندوز، مش [[chmod]].`,
            when: R`نقل ملفات بين ويندوز ولينكس على نفس الشبكة. باك أب من سيرفر البيت على NAS: mount ثابت في fstab وسكربت [[rsync]]. سكربت بياخد ملفات من فولدر مشترك في الشغل (بإذن). و smbclient لو محتاج ملف واحد ومش عايز تركّب حاجة.`,
            mistakes: R`الباسورد في fstab نفسه أو في الـ history ([[password=]] في الأمر). ونسيان [[uid]] فتلاقي الملفات ملك root. ونسيان [[nofail]] و [[_netdev]] فالجهاز يعلّق في الـ boot لو الويندوز مقفول. وشبكة ويندوز Public فالفايروول قافل 445. و [[vers=1.0]] من شرح قديم.`
          },
          teach: R`## [[smbclient]] بيدخل الفولدر المشترك زي FTP، و [[mount -t cifs]] بيخليه فولدر عادي عندك

بدل جهاز ويندوز، الـ NAS في معمل البيت (container أوبونتو 24.04 عليه Samba 4.19، [[192.168.1.20]]) فيه فولدر مشترك اسمه [[Docs]] ويوزر [[ali]]. والعميل هو اللابتوب، والـ mount اشتغل عليه لأنه container بـ [[--privileged]] (mount محتاج صلاحيات على الـ kernel).

---

## ١. [[sudo apt install smbclient cifs-utils]]

[[smbclient]] للتصفح، و [[cifs-utils]] فيه [[mount.cifs]] اللي [[mount -t cifs]] بيشغّله.

## ٢. [[smbclient -L //192.168.1.20 -U ali]]

| الحتة | معناها |
|---|---|
| [[-L]] | list: اعرض الفولدرات المشتركة |
| [[//192.168.1.20]] | الجهاز. الشرطتين في الأول شكل عناوين SMB |
| [[-U ali]] | user، وهيسألك الباسورد |

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ pw "$P" | script -qec 'smbclient -L //192.168.1.20 -U ali' /dev/null | tr -d '\r'
Password for [WORKGROUP\ali]:

	Sharename       Type      Comment
	---------       ----      -------
	print$          Disk      Printer Drivers
	Docs            Disk      
	IPC$            IPC       IPC Service (nas server (Samba, Ubuntu))
SMB1 disabled -- no workgroup available
~~~

| السطر | معناه |
|---|---|
| [[WORKGROUP\ali]] | اسم المجموعة (الافتراضي في ويندوز) والـ user |
| [[Docs Disk]] | الفولدر المشترك بتاعنا، و [[Disk]] يعني ملفات مش طابعة |
| [[print$]] و [[IPC$]] | مشاركات نظام، الـ [[$]] في الآخر يعني مخفية في ويندوز |
| [[SMB1 disabled]] | عادي، شرحه في الـ desc |

## ٣. [[smbclient //192.168.1.20/Docs -U ali]]

العنوان بقى [[//الجهاز/الفولدر]]. بعد الباسورد بيطبع [[Try "help" to get a list of possible commands.]] ويفتح prompt [[smb: \>]]. ونفّذت الأوامر دي جواه (بـ [[-c]] عشان تبقى في سطر):

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ pw "$P" | script -qec 'smbclient //192.168.1.20/Docs -U ali -c "ls; cd reports; get q3.csv; put upload.txt; ls"' /dev/null | tr -d '\r'
Password for [WORKGROUP\ali]:
  .                                   D        0  Thu Dec 24 04:17:04 2026
  ..                                  D        0  Thu Dec 24 04:17:04 2026
  report.pdf                          N       18  Thu Dec 24 04:13:11 2026
  readme.txt                          N       14  Thu Dec 24 04:17:04 2026
  reports                             D        0  Thu Dec 24 04:17:04 2026

		1055762868 blocks of size 1024. 987658568 blocks available
getting file \reports\q3.csv of size 15 as q3.csv (14.6 KiloBytes/sec) (average 14.6 KiloBytes/sec)
putting file upload.txt as \reports\upload.txt (5.9 kb/s) (average 5.9 kb/s)
  .                                   D        0  Thu Dec 24 04:17:09 2026
  ..                                  D        0  Thu Dec 24 04:17:04 2026
  upload.txt                          A        6  Thu Dec 24 04:17:09 2026
  q3.csv                              N       15  Thu Dec 24 04:17:04 2026

		1055762868 blocks of size 1024. 987658560 blocks available
$ ls
q3.csv
upload.txt
~~~

| في [[ls]] | الحرف ده معناه إيه |
|---|---|
| [[D]] | directory: فولدر تقدر تدخله بـ [[cd]] |
| [[N]] | normal: ملف عادي |
| [[A]] | archive: ملف اتغيّر (هنا اللي رفعته لسه) |
| الرقم | الحجم بالبايت |
| [[blocks available]] | المساحة الفاضية على الجهاز التاني |

و [[get]] نزّل الملف للفولدر اللي انا فيه، و [[put]] رفع. والـ [[\]] بدل [[/]] لأن SMB بيكتب المسارات بشكل ويندوز.

### الأخطاء

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ pw wrong-pass | script -qec 'smbclient //192.168.1.20/Docs -U ali -c ls' /dev/null | tr -d '\r'
Password for [WORKGROUP\ali]:
session setup failed: NT_STATUS_LOGON_FAILURE
~~~

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ pw "$P" | script -qec 'smbclient //192.168.1.20/Nope -U ali -c ls' /dev/null | tr -d '\r'
Password for [WORKGROUP\ali]:
tree connect failed: NT_STATUS_BAD_NETWORK_NAME
~~~

---

## ٤. [[sudo mkdir -p /mnt/docs]]

فولدر فاضي هيبقى «باب» للفولدر المشترك. [[-p]] متشتكيش لو موجود.

## ٥. [[sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o username=ali,uid=$(id -u),gid=$(id -g),vers=3.0]]

| الحتة | معناها |
|---|---|
| [[-t cifs]] | نوع الـ filesystem |
| [[//192.168.1.20/Docs]] | المصدر: الجهاز التاني واسم الفولدر المشترك عليه |
| [[/mnt/docs]] | الفولدر عندك اللي الملفات هتبان جواه |
| [[-o]] | options مفصولة بفواصل من غير مسافات |
| [[username=ali]] | اليوزر، والباسورد هيتسأل |
| [[uid=$(id -u)]] | الملفات تبان ملك رقمك انت. [[$(id -u)]] بيتحسب قبل sudo، عند ali هنا طلع [[1001]] |
| [[gid=$(id -g)]] | نفس الكلام للـ group |
| [[vers=3.0]] | نسخة بروتوكول SMB اللي هيتكلم بيها، و 3.0 بتدعم التشفير |

## ٦. [[df -hT /mnt/docs]]

[[-h]] بالجيجا، و [[-T]] (type) اكتب النوع:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ sudo mkdir -p /mnt/docs
$ pw "$P" | script -qec 'sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o username=ali,uid=$(id -u),gid=$(id -g),vers=3.0' /dev/null | tr -d '\r'
Password for ali@//192.168.1.20/Docs: 
$ df -hT /mnt/docs
Filesystem          Type  Size  Used Avail Use% Mounted on
//192.168.1.20/Docs cifs 1007G   65G  942G   7% /mnt/docs
~~~

النوع [[cifs]]، والمساحة دي بتاعة الجهاز التاني مش جهازك. و [[ls -l /mnt/docs]]:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ ls -l /mnt/docs
total 8
-rwxr-xr-x 1 ali ali 14 Dec 24 04:17 readme.txt
-rwxr-xr-x 1 ali ali 18 Dec 24 04:13 report.pdf
drwxr-xr-x 2 ali ali  0 Dec 24 04:17 reports
$ echo hi > /mnt/docs/from-ali.txt; ls -l /mnt/docs/from-ali.txt
-rwxr-xr-x 1 ali ali 3 Dec 24 04:17 /mnt/docs/from-ali.txt
~~~

الملفات ملك [[ali]] بسبب [[uid]] و [[gid]]، و ali كتب ملف جوه عادي. ومن غير [[uid]] و [[gid]]:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ sudo umount /mnt/docs
$ pw "$P" | script -qec 'sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o username=ali' /dev/null | tr -d '\r'
Password for ali@//192.168.1.20/Docs: 
$ ls -ln /mnt/docs | head -3
total 12
-rwxr-xr-x 1 0 0  3 Dec 24 04:17 from-ali.txt
-rwxr-xr-x 1 0 0 14 Dec 24 04:17 readme.txt
$ findmnt -no OPTIONS /mnt/docs | tr ',' '\n' | grep -E '^(vers|uid|gid|file_mode|dir_mode)='
vers=3.1.1
uid=0
gid=0
file_mode=0755
dir_mode=0755
$ sudo umount /mnt/docs
~~~

نفس الملفات بانت [[0 0]] (root)، و [[findmnt]] بيّن [[vers=3.1.1]] (اتفاوض على الأعلى). و [[vers=1.0]]:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ pw "$P" | script -qec 'sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o username=ali,vers=1.0' /dev/null | tr -d '\r'
Password for ali@//192.168.1.20/Docs: 
mount error(22): Invalid argument
Refer to the mount.cifs(8) manual page (e.g. man mount.cifs) and kernel log messages (dmesg)
$ sudo dmesg | grep -o 'CIFS: VFS: vers=1.0.*' | tail -1
CIFS: VFS: vers=1.0 (cifs) mount not permitted when legacy dialects disabled
~~~

و [[dmesg]] قال السبب (آخر سطر): الـ kernel قافل النسخ القديمة. وباسورد غلط:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ pw wrong-pass | script -qec 'sudo mount -t cifs //192.168.1.20/Docs /mnt/docs -o username=ali,vers=3.0' /dev/null | tr -d '\r'
Password for ali@//192.168.1.20/Docs: 
mount error(13): Permission denied
Refer to the mount.cifs(8) manual page (e.g. man mount.cifs) and kernel log messages (dmesg)
~~~

## ٧. [[sudo umount /mnt/docs]]

[[umount]] (من غير n) فك التركيب، و [[/mnt/docs]] رجع فولدر فاضي:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10 للـ NAS 192.168.1.20، يوزر ali؛ pw دالة بتكتب الباسورد في terminal وهمي عامله script زي ما انت بتكتبه)
$ findmnt /mnt/docs || echo "not mounted"
not mounted
$ ls -A /mnt/docs | wc -l
0
~~~

---

## الحل: ثابت بعد الريستارت

- ملف [[/root/.smb-pc]] فيه [[username=]] و [[password=]]، و [[chmod 600]] خلاه [[-rw-------]]: root بس يقراه.
- سطر fstab: المصدر، والمكان، والنوع، والإعدادات ([[credentials=]] بدل الباسورد، و [[_netdev]] و [[nofail]])، و [[0 0]] (مفيش dump ولا fsck).
- [[sudo mount -a]] ركّب كل اللي في fstab، ورجع 0، و [[findmnt /mnt/docs]] بيّن [[cifs]].

| الأمر | بيعمل إيه |
|---|---|
| [[smbclient -L //جهاز -U يوزر]] | اعرض الفولدرات المشتركة على الجهاز ده |
| [[smbclient //جهاز/فولدر -U يوزر]] | ادخل: ls و get و put |
| [[mount -t cifs ... -o ...]] | ركّب الفولدر المشترك كأنه فولدر عندك |
| [[umount]] | فك التركيب، والملفات تفضل على الجهاز التاني |

## على الماك

Finder ثم Cmd+K و [[smb://192.168.1.20/Docs]]، أو [[mount_smbfs]] من الترمنال (من الـ man page).

## الخلاصة

smbclient لملف أو اتنين، و mount لما تحتاج الفولدر كأنه عندك. ومتنساش [[uid]] و [[gid]]، والباسورد في ملف credentials مش في fstab.`,
          lines: [
            R`[[smbclient]] بيتصفح الفولدرات المشتركة وينقل ملفات زي FTP، و [[cifs-utils]] فيها [[mount.cifs]] اللي [[mount -t cifs]] بيحتاجه؛ من غيرها الـ mount هيفشل بـ error إن نوع الـ filesystem مش معروف.`,
            R`[[-L]] (list) بيعرض الفولدرات المشتركة على الجهاز ده، والعنوان بيتكتب [[//جهاز]] بشرط عادية حتى لو ويندوز بيكتبها بالعكس. [[-U ali]] اسم اليوزر، والباسورد هيتسأل. هتلاقي الفولدرات العادية نوعها [[Disk]]، واللي اسمها بيخلص بـ [[$]] مشاركات نظام مخفية.`,
            R`بيدخل فولدر [[Docs]] نفسه ويديك prompt [[smb: \>]]: [[ls]] تشوف الملفات، و [[get]] تنزّل ملف للفولدر اللي انت فيه، و [[put]] ترفع ملف، و [[exit]] تخرج. مناسب لو عايز ملف أو اتنين من غير ما تركّب حاجة.`,
            R`الـ mount محتاج فولدر فاضي عندك تظهر فيه الملفات (mount point). [[/mnt]] المكان المتعارف عليه للتركيب اليدوي، و [[-p]] مايعملش error لو موجود، و [[sudo]] لأن [[/mnt]] ملك root.`,
            R`[[-t cifs]] نوع الـ filesystem (اسم SMB على لينكس)، وبعده المصدر [[//192.168.1.20/Docs]] ومكان التركيب. [[-o]] options بفواصل من غير مسافات: [[username=ali]] والباسورد هيتسأل، و [[uid=$(id -u)]] و [[gid=$(id -g)]] بيتحسبوا بالشيل بتاعك قبل [[sudo]] فبيبقوا رقمك انت، فالملفات تبان ملكك وتقدر تكتب فيها من غير sudo (من غيرهم كلها هتبان ملك root). و [[vers=3.0]] نسخة SMB؛ أجهزة قديمة ممكن تحتاج [[2.0]].`,
            R`[[-h]] أحجام مقروءة و [[-T]] يضيف عمود النوع. لازم تلاقي [[cifs]] والمساحة بتاعة ديسك الجهاز التاني. لو لقيت [[ext4]] ومساحة ديسكك انت، يبقى التركيب ماحصلش وانت بتكتب في الفولدر المحلي الفاضي.`,
            R`[[umount]] (من غير n بعد الـ u) بيفك التركيب، والفولدر يرجع فاضي والملفات تفضل على الجهاز التاني. لو قال [[target is busy]] يبقى فيه ترمنال واقف جوه الفولدر أو ملف مفتوح منه: اطلع بـ [[cd]] الأول.`
          ],
          sol: R`ناتج حقيقي: Samba 4.19 على container أوبونتو 24.04 اسمه nas (بدل ويندوز)، والعميل container تاني. [[smbclient -L //nas.local -U ali]]:
[[Sharename       Type      Comment]]
[[print$          Disk      Printer Drivers]]
[[Docs            Disk]]
[[IPC$            IPC       IPC Service (nas server (Samba, Ubuntu))]]
[[SMB1 disabled -- no workgroup available]]
وجوه Docs: [[ls]] طبع [[readme.txt N 15]] و [[reports D 0]]، و [[get q3.csv]] طبع [[getting file \reports\q3.csv of size 11 as q3.csv (10.7 KiloBytes/sec)]]، و [[put upload.txt]] طبع [[putting file upload.txt as \reports\upload.txt]]. وباسورد غلط: [[session setup failed: NT_STATUS_LOGON_FAILURE]]، و share مش موجود: [[tree connect failed: NT_STATUS_BAD_NETWORK_NAME]].

الـ mount (في container بـ [[--privileged]]): [[df -hT /mnt/docs]] طبع [[//nas.local/Docs cifs 1007G 66G 942G 7% /mnt/docs]]، و [[ls -l]] بيّن الملفات [[sara sara]] بسبب [[uid]] و [[gid]]، وسارة كتبت ملف جواه عادي. ومن غير uid الملفات بانت [[uid=0]]. و [[vers=1.0]]: [[mount error(22): Invalid argument]] و dmesg قال [[CIFS: VFS: vers=1.0 (cifs) mount not permitted when legacy dialects disabled]]. وسطر fstab اللي تحت اتجرّب بـ [[mount -a]] و [[findmnt]] بيّن [[vers=3.0]] و [[uid=1001]].`,
          solCode: R`sudo tee /root/.smb-pc >/dev/null <<'EOF'
username=ali
password=PASSWORD_HERE
EOF
sudo chmod 600 /root/.smb-pc
echo "//192.168.1.20/Docs /mnt/docs cifs credentials=/root/.smb-pc,uid=$(id -u),gid=$(id -g),vers=3.0,_netdev,nofail 0 0" | sudo tee -a /etc/fstab
sudo mount -a
findmnt /mnt/docs`,
          ref: [
            { t: R`smbclient(1)`, url: "https://www.samba.org/samba/docs/current/man-html/smbclient.1.html" },
            { t: R`mount.cifs(8)`, url: "https://manpages.ubuntu.com/manpages/noble/man8/mount.cifs.8.html" },
          ],
          pre: [
            "bash/chmod",
            "bash/sudo",
          ],
        },
        {
          cmd: "wakeonlan و ethtool",
          title: "شغّل جهاز مطفي من على الشبكة",
          desc: R`Wake-on-LAN بيخليك تشغّل جهاز مطفي (أو نايم) بإنك تبعتله packet مخصوص اسمه magic packet من أي جهاز على نفس الشبكة. مفيد لسيرفر في البيت أو جهاز المكتب: تصحّيه وتدخله بـ ssh من غير ما تقوم تدوس الزرار.

الـ magic packet: ٦ bytes [[FF]] وبعدهم الـ MAC بتاع الجهاز اللي عايز تصحّيه متكرر ١٦ مرة (102 byte)، وبيتبعت broadcast للشبكة كلها لأن الجهاز المطفي ملوش IP. وكارت الشبكة نفسه بيفضل صاحي على كهربا قليلة مستني الشكل ده.

الإرسال (من أي جهاز صاحي):
• [[wakeonlan AA:BB:CC:DD:EE:FF]] بيبعته UDP على بورت 9 للعنوان [[255.255.255.255]]، و [[-i 192.168.1.255]] على broadcast شبكتك بس (لو عندك أكتر من كارت أو الأول مش بيوصل).
• [[sudo etherwake -i eth0 AA:BB:CC:DD:EE:FF]] بيبعته Ethernet خام من غير IP، ومحتاج sudo و [[-i]] الكارت.
والـ MAC تجيبه من الجهاز نفسه وهو شغال ([[ip link]]) أو من [[arp-scan]] (درس «nmap -sn و arp-scan»).

الجهاز اللي هيصحى (لينكس):
1. الـ BIOS أو UEFI: اختيار بأسامي زي «Wake on LAN» أو «Power On By PCI-E» أو «Resume by LAN» لازم Enabled، وأحيانًا «ErP» لازم Disabled (لأنها بتقطع الكهربا عن الكارت وهو مطفي).
2. الكارت: [[sudo ethtool eth0 | grep Wake-on]] بيطبع سطرين: [[Supports Wake-on: pumbg]] (اللي الكارت يقدر عليه) و [[Wake-on: d]] (المفعّل دلوقتي، و [[d]] يعني disabled). و [[sudo ethtool -s eth0 wol g]] يفعّل [[g]]. والحروف من الـ man page: [[p]] أي نشاط على السلك، و [[u]] unicast، و [[m]] multicast، و [[b]] broadcast، و [[a]] ARP، و [[g]] magic packet، و [[d]] مقفول.
3. إعداد ethtool بيروح مع الريستارت، فثبّته: NetworkManager: [[nmcli con mod "Wired connection 1" 802-3-ethernet.wake-on-lan magic]]، أو netplan على السيرفر: [[wakeonlan: true]] تحت الكارت.
4. الواي فاي غالبًا مبيدعمش ده، فخلي الجهاز على سلك.

وبيشتغل جوه نفس الشبكة بس، لأن الراوتر مبيعدّيش broadcast من النت. من برّه البيت: ادخل الشبكة بـ VPN (زي WireGuard) وابعت من جهاز صاحي جوه، أو من تطبيق الراوتر لو بيدعمها.`,
          example: R`sudo apt install wakeonlan etherwake ethtool
# على الجهاز اللي هيصحى (وهو شغال):
ip link show eth0
sudo ethtool eth0 | grep Wake-on
sudo ethtool -s eth0 wol g
sudo nmcli con mod "Wired connection 1" 802-3-ethernet.wake-on-lan magic
# من أي جهاز تاني على الشبكة، بعد ما تطفيه:
wakeonlan AA:BB:CC:DD:EE:FF
wakeonlan -i 192.168.1.255 AA:BB:CC:DD:EE:FF
sudo etherwake -i eth0 AA:BB:CC:DD:EE:FF`,
          try: R`لو عندك جهاز ديسكتوب على سلك: فعّل WoL في الـ BIOS وبـ ethtool، واكتب الـ MAC، واطفيه، وصحّيه من اللابتوب. ولو مفيش، شغّل [[sudo tcpdump -i any -n udp port 9 -X]] في ترمنال وابعت magic packet من ترمنال تاني وعِد الـ FF والـ MAC.`,
          practice: [
            { lvl: 'سريع', t: R`اطبع الـ MAC بتاع كارت السلك: [[ip -br link show eth0]] (استبدل eth0 باسم كارتك).`, done: R`سطر واحد: الاسم والحالة وبعدهم MAC بالشكل [[aa:bb:cc:dd:ee:ff]]. ده اللي هتديه لـ [[wakeonlan]]، واكتبه في مكان قبل ما تطفي الجهاز.`, sol: R`~~~text اتشغّل فعلًا (اللابتوب في المعمل)
ali@laptop:~$ ip -br link show eth0
eth0@if141       UP             02:00:00:00:01:0a <BROADCAST,MULTICAST,UP,LOWER_UP> 
~~~

**ليه كده:** [[ip -br link show eth0]] سطر واحد: الاسم ([[@if141]] رقم الطرف التاني من الكابل الافتراضي، تجاهله)، والحالة [[UP]]، والـ MAC [[02:00:00:00:01:0a]]، والـ flags. الـ MAC ده اللي بتكتبه في [[wakeonlan]] من جهاز تاني.

**الغلطة الشائعة:** تاخد الـ MAC بتاع كارت الواي فاي ([[wlan0]] أو [[wlp...]]) بدل كارت السلك ([[eth0]] أو [[enp...]]). أغلب الأجهزة مبتصحاش من الواي فاي وهي مطفية، فاكتب MAC كارت السلك والجهاز متوصل بكابل.` },
            { lvl: 'تطبيق', t: R`شوف الـ magic packet بعينك: في ترمنال [[sudo tcpdump -i any -n -c 1 -X udp port 9]]، وفي التاني [[wakeonlan -i 127.0.0.1 AA:BB:CC:DD:EE:FF]] (أو [[-i 192.168.1.255]] على شبكتك).`, done: R`wakeonlan بيطبع [[Sending magic packet to 127.0.0.1:9 with AA:BB:CC:DD:EE:FF]]، والـ tcpdump بيطبع [[UDP, length 102]]: ٦ بايت [[ff]] وبعدهم الـ MAC متكرر ١٦ مرة (6 + 16×6 = 102)، وتقدر تشوف [[aabb ccdd eeff]] بتتكرر في الـ hex.`, sol: R`~~~text اتشغّل فعلًا (اللابتوب: tcpdump في الخلفية و wakeonlan على 127.0.0.1 بـ MAC الـ desk في المعمل 02:00:00:00:01:1e)
ali@laptop:~$ sudo timeout 10 tcpdump -i any -n -c 1 -X udp port 9 & sleep 2; wakeonlan -i 127.0.0.1 02:00:00:00:01:1e; wait
tcpdump: data link type LINUX_SLL2
tcpdump: verbose output suppressed, use -v[v]... for full protocol decode
listening on any, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144 bytes
Sending magic packet to 127.0.0.1:9 with 02:00:00:00:01:1e
21:15:39.118292 lo    In  IP 127.0.0.1.38086 > 127.0.0.1.9: UDP, length 102
	0x0000:  4500 0082 6bd9 4000 4011 d08f 7f00 0001  E...k.@.@.......
	0x0010:  7f00 0001 94c6 0009 006e fe81 ffff ffff  .........n......
	0x0020:  ffff 0200 0000 011e 0200 0000 011e 0200  ................
	0x0030:  0000 011e 0200 0000 011e 0200 0000 011e  ................
	0x0040:  0200 0000 011e 0200 0000 011e 0200 0000  ................
	0x0050:  011e 0200 0000 011e 0200 0000 011e 0200  ................
	0x0060:  0000 011e 0200 0000 011e 0200 0000 011e  ................
	0x0070:  0200 0000 011e 0200 0000 011e 0200 0000  ................
	0x0080:  011e                                     ..
1 packet captured
2 packets received by filter
0 packets dropped by kernel
~~~

**ليه كده:** wakeonlan بعت UDP على بورت 9، و tcpdump مسكه: [[UDP, length 102]]. في الـ hex بعد الـ headers ([[0x0000]] لحد [[ffff ffff]] في السطر التاني): ٦ بايت [[ff]] وبعدهم [[0200 0000 011e]] (الـ MAC) متكرر ١٦ مرة: 6 + 16×6 = 102. الكارت وهو «نايم» بيدوّر على النمط ده بالظبط في أي packet توصله.

**الغلطة الشائعة:** تبعت لـ [[127.0.0.1]] في الحقيقة وتستنى الجهاز يصحى: ده للتجربة بس، الـ packet مبتطلعش من جهازك. للصحيان ابعت broadcast على شبكتك ([[-i 192.168.1.255]])، لأن الجهاز المطفي ملوش IP يتبعتله عليه.` },
            { lvl: 'تحدي', t: R`على الديسكتوب: [[sudo ethtool eth0 | grep Wake-on]]، فعّل بـ [[ethtool -s eth0 wol g]]، وثبّته بسطر [[nmcli]] اللي في الدرس، واعمل ريستارت واقرا تاني.`, done: R`فيه سطرين: [[Supports Wake-on:]] لازم فيه [[g]]، و [[Wake-on:]] بقى [[g]] حتى بعد الريستارت (من غير nmcli الإعداد بيروح مع الريستارت ويرجع [[d]] زي ما الدرس قال). وبعدها الجهاز بيصحى من اللابتوب.`, sol: R`~~~text اتشغّل فعلًا (اللابتوب في المعمل: الكارت افتراضي veth فملوش Wake-on)
ali@laptop:~$ sudo ethtool eth0 | grep -i wake; echo "grep exit=$?"
grep exit=1
ali@laptop:~$ sudo ethtool eth0 | head -4; sudo ethtool -i eth0 | head -1
Settings for eth0:
	Supported ports: [  ]
	Supported link modes:   Not reported
	Supported pause frame use: No
driver: veth
ali@laptop:~$ sudo ethtool -s eth0 wol g; echo "exit=$?"
netlink error: Operation not supported
exit=75
~~~

**ليه كده:** في المعمل الكارت [[veth]] (كابل افتراضي بتاع Docker): [[ethtool]] مفيهوش سطور Wake-on خالص (grep كوده 1)، و [[ethtool -s eth0 wol g]] رجع [[Operation not supported]] (الكود 75). فالتمرين ده محتاج ديسكتوب حقيقي بكارت سلك. اللي هتشوفه هناك (من [[man ethtool]]): سطر [[Supports Wake-on: pumbg]] (الحروف اللي الكارت بيدعمها، و [[g]] = magic packet)، وسطر [[Wake-on: d]] (الحالي، [[d]] = مقفول). بعد [[ethtool -s eth0 wol g]] بيبقى [[Wake-on: g]]، بس الإعداد ده بيروح مع الريستارت، وسطر [[nmcli ... 802-3-ethernet.wake-on-lan magic]] هو اللي بيخلّي NetworkManager يرجّعه كل مرة الكارت يشتغل.

**الغلطة الشائعة:** تفعّل WOL في لينكس وتنسى الـ BIOS/UEFI: في أجهزة كتير لازم اختيار زي «Wake on LAN» أو «Power On by PCI-E» يتفعّل كمان، وإلا الكارت بيتقفل خالص لما الجهاز يطفي.` },
          ],
          mac: ["diff", R`الإرسال: [[brew install wakeonlan]] ونفس الأمر. وعشان الماك نفسه يصحى: System Settings ← Energy (أو Battery ← Options) ← «Wake for network access»، أو [[sudo pmset -a womp 1]].`],
          deep: {
            why: R`سيرفر في البيت (NAS، جهاز ألعاب بتعمله stream، جهاز builds) مش لازم يفضل شغال ٢٤ ساعة ياكل كهربا. WoL بيخليه يطفي ويصحى لما تحتاجه، حتى من الموبايل جوه البيت أو من بره بـ VPN.`,
            how: R`لما الجهاز يطفي وفيه WoL مفعّل، الماذربورد بتسيب كهربا قليلة للكارت، والكارت بيبص على كل packet داخلة من غير ما يحتاج نظام تشغيل. أول ما يلاقي الشكل (FF ستة مرات وبعده الـ MAC بتاعه ١٦ مرة) في أي مكان في الـ packet، يبعت إشارة للماذربورد تشغّل الجهاز.

عشان كده بورت 9 أو أي بورت مش فارق، ومش لازم IP صح: المهم الـ packet توصل لسلك الكارت ده، و broadcast بيضمن ده جوه الشبكة. و [[ethtool -s wol g]] بيقول للـ driver يسيب الكارت في الوضع ده وهو بيطفي.`,
            when: R`جهاز في البيت بتدخله بـ ssh أو Remote Desktop أحيانًا. NAS بيصحى قبل الباك أب بسكربت cron على جهاز تاني صاحي (Raspberry Pi مثلًا). ومعمل فيه أجهزة كتير بتصحّيهم كلهم بـ [[wakeonlan -f macs.txt]].`,
            mistakes: R`تفعّله بـ ethtool وتنسى تثبّته، فيشتغل مرة ويقف بعد الريستارت. ونسيان إعداد الـ BIOS أو ErP. ومحاولة WoL على الواي فاي. وتبعته من شبكة تانية أو من النت مباشرة. وتكتب MAC كارت تاني (الواي فاي بدل السلك).`
          },
          teach: R`## magic packet = ٦ بايت FF وبعدهم الـ MAC ١٦ مرة، والكارت المطفي بيصحى لما يشوفها

اتشغّل في معمل البيت: اللابتوب ([[192.168.1.10]]) بعت لـ MAC الـ NAS ([[02:00:00:00:01:14]])، والطابعة ([[192.168.1.40]]) بتسمع بـ tcpdump. الـ NAS container مش جهاز حقيقي فمش هيصحى فعلًا، بس نقدر نشوف الـ packet نفسها. والـ MAC [[AA:BB:CC:DD:EE:FF]] في المثال مكان الـ MAC بتاعك.

---

## ١. [[sudo apt install wakeonlan etherwake ethtool]]

[[wakeonlan]] و [[etherwake]] برنامجين بيبعتوا، و [[ethtool]] بيظبط الكارت.

## ٢. [[ip link show eth0]] (على الجهاز اللي هيصحى)

~~~text اتشغّل فعلًا (معمل البيت؛ على الـ NAS 192.168.1.20، يوزر ali بـ sudo)
$ ip link show eth0
2: eth0@if699: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc noqueue state UP mode DEFAULT group default 
    link/ether 02:00:00:00:01:14 brd ff:ff:ff:ff:ff:ff link-netnsid 0
~~~

الـ MAC بعد [[link/ether]]: [[02:00:00:00:01:14]]. اكتبه. و [[brd ff:ff:ff:ff:ff:ff]] ده عنوان الـ broadcast: «لكل الأجهزة».

## ٣. [[sudo ethtool eth0 | grep Wake-on]]

[[ethtool eth0]] بيطبع مواصفات الكارت. على كارت الـ container (اسمه veth، كارت وهمي):

~~~text اتشغّل فعلًا (معمل البيت؛ على الـ NAS 192.168.1.20، يوزر ali بـ sudo)
$ sudo ethtool eth0 | grep -E 'Speed|Duplex|Port|Link detected'
	Speed: 10000Mb/s
	Duplex: Full
	Port: Twisted Pair
	Link detected: yes
$ sudo ethtool eth0 | grep -c Wake-on
0
~~~

ومفيش سطور [[Wake-on]] خالص، لأن الكارت الوهمي ملوش كهربا يصحى بيها. على كارت حقيقي هتلاقي سطرين (من [[man ethtool]]):

~~~text على كارت حقيقي (من الـ docs)
	Supports Wake-on: pumbg
	Wake-on: d
~~~

| الحرف | يصحى على |
|---|---|
| [[p]] | أي نشاط على السلك |
| [[u]] | unicast: packet ليه هو |
| [[m]] | multicast: packet رايحة لمجموعة أجهزة هو منهم |
| [[b]] | broadcast: أي packet رايحة لكل الشبكة |
| [[a]] | ARP: حد بيسأل عن الـ MAC بتاع العنوان بتاعه |
| [[g]] | magic packet، ده اللي عايزينه |
| [[d]] | disabled: الصحيان مقفول خالص |

## ٤. [[sudo ethtool -s eth0 wol g]]

[[-s]] (set) غيّر، و [[wol g]] خلي الـ Wake-on يبقى [[g]]. على الكارت الوهمي:

~~~text اتشغّل فعلًا (معمل البيت؛ على الـ NAS 192.168.1.20، يوزر ali بـ sudo)
$ sudo ethtool -s eth0 wol g; echo "exit=$?"
netlink error: Operation not supported
exit=75
~~~

على كارت بيدعمها مبيطبعش حاجة، و [[ethtool eth0 | grep Wake-on]] يبقى [[Wake-on: g]] لحد الريستارت.

## ٥. [[sudo nmcli con mod "Wired connection 1" 802-3-ethernet.wake-on-lan magic]]

[[802-3-ethernet]] اسم إعدادات السلك في NetworkManager (802.3 رقم معيار الـ Ethernet). جربته على NetworkManager جوه الـ NAS، على profile جديد للكارت. الكارت نفسه unmanaged (أول أمر)، فالـ profile مش هيتفعّل ومش هيلمس شبكة الـ container:

~~~text اتشغّل فعلًا (معمل البيت؛ على الـ NAS 192.168.1.20، يوزر ali بـ sudo)
$ nmcli -t dev | grep eth0
eth0:ethernet:unmanaged:
$ sudo nmcli con add type ethernet ifname eth0 con-name "Wired connection 1" autoconnect no
Connection 'Wired connection 1' (6f768317-ff41-4968-bdd9-b8fa47ff0eb5) successfully added.
$ nmcli -g 802-3-ethernet.wake-on-lan con show "Wired connection 1"
default
~~~

وبعد الأمر:

~~~text اتشغّل فعلًا (معمل البيت؛ على الـ NAS 192.168.1.20، يوزر ali بـ sudo)
$ sudo nmcli con mod "Wired connection 1" 802-3-ethernet.wake-on-lan magic
$ nmcli -g 802-3-ethernet.wake-on-lan con show "Wired connection 1"
magic
$ sudo ls /etc/netplan/
90-NM-6f768317-ff41-4968-bdd9-b8fa47ff0eb5.yaml
$ sudo grep -rn -B1 wakeonlan /etc/netplan/
/etc/netplan/90-NM-6f768317-ff41-4968-bdd9-b8fa47ff0eb5.yaml-9-      dhcp6: true
/etc/netplan/90-NM-6f768317-ff41-4968-bdd9-b8fa47ff0eb5.yaml:10:      wakeonlan: true
~~~

واتكتب في ملف netplan بتاع الـ connection سطر [[wakeonlan: true]]. ده اللي بيخليه يفضل بعد الريستارت.

---

## ٦. [[wakeonlan AA:BB:CC:DD:EE:FF]] (من جهاز تاني)

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10، يوزر ali)
$ wakeonlan 02:00:00:00:01:14
Sending magic packet to 255.255.255.255:9 with 02:00:00:00:01:14
~~~

[[255.255.255.255]] = broadcast لكل الشبكة، و [[:9]] بورت 9 UDP. والـ tcpdump على الجهاز التالت مسكها:

~~~text اتشغّل فعلًا (معمل البيت؛ على الطابعة 192.168.1.40 كـ root، و -c 2 وقفه بعد packetين)
$ tcpdump -i any -n -X -c 2 udp port 9
tcpdump: data link type LINUX_SLL2
tcpdump: verbose output suppressed, use -v[v]... for full protocol decode
listening on any, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144 bytes
04:18:56.070406 eth0  B   IP 192.168.1.10.49132 > 255.255.255.255.9: UDP, length 102
	0x0000:  4500 0082 e6cf 4000 4011 91e9 c0a8 010a  E.....@.@.......
	0x0010:  ffff ffff bfec 0009 006e c231 ffff ffff  .........n.1....
	0x0020:  ffff 0200 0000 0114 0200 0000 0114 0200  ................
	0x0030:  0000 0114 0200 0000 0114 0200 0000 0114  ................
	0x0040:  0200 0000 0114 0200 0000 0114 0200 0000  ................
	0x0050:  0114 0200 0000 0114 0200 0000 0114 0200  ................
	0x0060:  0000 0114 0200 0000 0114 0200 0000 0114  ................
	0x0070:  0200 0000 0114 0200 0000 0114 0200 0000  ................
	0x0080:  0114                                     ..
04:18:56.087493 eth0  B   IP 192.168.1.10.40956 > 192.168.1.255.9: UDP, length 102
	0x0000:  4500 0082 bc1b 4000 4011 f9f5 c0a8 010a  E.....@.@.......
	0x0010:  c0a8 01ff 9ffc 0009 006e 84d9 ffff ffff  .........n......
	0x0020:  ffff 0200 0000 0114 0200 0000 0114 0200  ................
	0x0030:  0000 0114 0200 0000 0114 0200 0000 0114  ................
	0x0040:  0200 0000 0114 0200 0000 0114 0200 0000  ................
	0x0050:  0114 0200 0000 0114 0200 0000 0114 0200  ................
	0x0060:  0000 0114 0200 0000 0114 0200 0000 0114  ................
	0x0070:  0200 0000 0114 0200 0000 0114 0200 0000  ................
	0x0080:  0114                                     ..
2 packets captured
2 packets received by filter
0 packets dropped by kernel
~~~

[[-X]] بيطبع البايتات hex. ابدأ من [[ffff ffff ffff]] (آخر سطر [[0x0010]] وأول [[0x0020]]): ده الـ ٦ بايت FF. وبعدها [[0200 0000 0114]] = [[02:00:00:00:01:14]] متكرر. و [[length 102]] = 6 + (6 × 16) = 102 بايت.

## ٧. [[wakeonlan -i 192.168.1.255 AA:BB:CC:DD:EE:FF]]

[[-i]] (IP) ابعت لعنوان broadcast شبكتك بدل [[255.255.255.255]]. عندي [[192.168.1.255]]:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10، يوزر ali)
$ wakeonlan -i 192.168.1.255 02:00:00:00:01:14
Sending magic packet to 192.168.1.255:9 with 02:00:00:00:01:14
~~~

و tcpdump مسكها برضه: الـ packet التانية في الناتج اللي فوق.

## ٨. [[sudo etherwake -i eth0 AA:BB:CC:DD:EE:FF]]

نفس الـ magic packet بس كـ Ethernet خام من غير IP خالص، فلازم [[-i eth0]] تقوله يطلع من أنهي كارت. مطبعش حاجة ورجع 0:

~~~text اتشغّل فعلًا (معمل البيت؛ من اللابتوب 192.168.1.10، يوزر ali)
$ sudo etherwake -i eth0 02:00:00:00:01:14; echo "exit=$?"
exit=0
~~~

| الأمر | بيبعت إزاي | محتاج |
|---|---|---|
| [[wakeonlan MAC]] | UDP لـ 255.255.255.255:9 | ولا حاجة |
| [[wakeonlan -i broadcast MAC]] | UDP لـ broadcast شبكتك | |
| [[etherwake -i كارت MAC]] | Ethernet خام | sudo |

## على الماك

[[brew install wakeonlan]] للإرسال بنفس الأمر. وعشان الماك نفسه يصحى: «Wake for network access» في الإعدادات أو [[sudo pmset -a womp 1]] (من دليل Apple).

## الخلاصة

على الجهاز اللي هيصحى: BIOS، و [[ethtool -s eth0 wol g]]، وتثبيت في nmcli أو netplan. ومن أي جهاز صاحي على نفس الشبكة: [[wakeonlan MAC]].`,
          lines: [
            R`[[wakeonlan]] بيبعت الـ magic packet كـ UDP، و [[etherwake]] بيبعتها Ethernet خام، و [[ethtool]] بيعرض ويغيّر إعدادات كارت الشبكة ومنها الصحيان. محتاج الأداتين الأولانيين على الجهاز اللي هيصحّي، و [[ethtool]] على اللي هيصحى.`,
            R`على الجهاز اللي هيصحى وهو شغال: الـ MAC بعد [[link/ether]] (زي [[aa:bb:cc:dd:ee:ff]]). اكتبه عندك، لأن الجهاز وهو مطفي ملوش IP، والـ magic packet بتوصله بالـ MAC بس.`,
            R`[[ethtool eth0]] بيطبع كل إعدادات الكارت، و [[grep Wake-on]] بيسيب السطرين المهمين: [[Supports Wake-on]] الحروف اللي الكارت يقدر عليها، و [[Wake-on]] المفعّل دلوقتي. لازم [[g]] تكون في سطر [[Supports]]، ولو سطر [[Wake-on]] فيه [[d]] يبقى الصحيان مقفول.`,
            R`[[-s]] (set) بيغيّر إعداد، و [[wol g]] بيفعّل الصحيان بالـ magic packet بس. التغيير ده بيروح مع الريستارت لأن الدرايفر بيرجع لإعداده، عشان كده السطر اللي جاي. وكمان لازم الصحيان يبقى مسموح من الـ BIOS.`,
            R`بيحفظ الإعداد في الـ profile بتاع NetworkManager، فيتطبق كل مرة الاتصال يقوم حتى بعد الريستارت. [[802-3-ethernet]] اسم مجموعة إعدادات الكارت السلك، و [[magic]] نفس [[g]] بتاعة ethtool.`,
            R`من جهاز تاني على نفس الشبكة: بيبعت الـ magic packet (٦ بايت [[FF]] وبعدها الـ MAC متكرر ١٦ مرة) كـ broadcast على [[255.255.255.255]] بورت 9. كل الأجهزة بتستقبلها، والكارت اللي الـ MAC بتاعه هو بس اللي يصحّي الجهاز.`,
            R`[[-i 192.168.1.255]] بيبعتها على عنوان الـ broadcast بتاع شبكتك انت بدل العام. مفيد لو جهازك عليه أكتر من كارت أو شبكة، والـ broadcast العام بيطلع من الكارت الغلط.`,
            R`[[etherwake]] بيبعتها كـ Ethernet frame خام مش UDP، و [[-i eth0]] بيحدد الكارت اللي تطلع منه لأن مفيش IP يختار بيه. محتاج [[sudo]] عشان الـ packets الخام. استخدمه لو [[wakeonlan]] ماصحّاش الجهاز، لأن كروت معينة بترد على الشكل ده بس.`
          ],
          sol: R`ناتج حقيقي من containers على شبكة Docker. [[wakeonlan 6e:db:2b:c1:d3:88]] طبع [[Sending magic packet to 255.255.255.255:9 with 6e:db:2b:c1:d3:88]]، و [[-i 172.30.0.255]] طبع [[Sending magic packet to 172.30.0.255:9 with ...]]، و tcpdump مسكه: [[IP 172.30.0.5.33534 > 255.255.255.255.9: UDP, length 102]] وفي البايتات [[ffff ffff ffff]] وبعدها [[6edb 2bc1 d388]] متكررة.

أما ethtool فكارت الـ container (veth، مش كارت حقيقي): [[ethtool eth0]] طبع [[Speed: 10000Mb/s]] و [[Link detected: yes]] ومفيش سطور Wake-on، و [[ethtool -s eth0 wol g]] رد [[netlink error: Operation not supported]]. على كارت حقيقي هتلاقي [[Supports Wake-on: pumbg]] و [[Wake-on: d]]، وبعد [[wol g]] يبقى [[Wake-on: g]] (الحروف من [[man ethtool]]). و [[nmcli -g 802-3-ethernet.wake-on-lan con show "Wired connection 1"]] كان [[default]] وبعد الأمر بقى [[magic]]، ودي اتكتبت في ملف netplan بتاع الـ connection.`,
          ref: [
            { t: R`ethtool(8): wol`, url: "https://man7.org/linux/man-pages/man8/ethtool.8.html" },
            { t: R`wakeonlan(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/wakeonlan.1.html" },
            { t: R`nm-settings-nmcli(5): 802-3-ethernet.wake-on-lan`, url: "https://networkmanager.dev/docs/api/latest/nm-settings-nmcli.html" },
          ],
          pre: [
            "bash/tcpdump",
            "bash/nmcli",
            "bash/ip link و ip addr add",
          ],
        }
      ]
    }
]);
