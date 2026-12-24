// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "الشبكات بعمق",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`DNS اتنشر؟`, what: R`سكربت [[dns-check.sh DOMAIN]] بيسأل [[1.1.1.1]] و [[8.8.8.8]] و [[9.9.9.9]] بـ [[dig +short]]، ويرتب كل إجابة بـ [[sort]]، ويقول «متطابقين» أو يطبع الفرق. من درس «dig».`, done: R`على [[example.com]] بيقول «متطابقين»، وعلى دومين مش موجود بيقول إن مفيش إجابة بدل ما يطبع سطر فاضي، وترتيب الـ IPs مبيعملش فرق وهمي.`, sol: R`~~~bash dns-check.sh
#!/usr/bin/env bash
# dns-check.sh DOMAIN [TYPE]: بيسأل 3 سيرفرات DNS عامة ويقول إجاباتهم متطابقة ولا لأ
set -uo pipefail
domain=$__{1:?استخدام: dns-check.sh DOMAIN [TYPE]}
type=$__{2:-A}
read -ra servers <<< "$__{DNS_SERVERS:-1.1.1.1 8.8.8.8 9.9.9.9}"   # تقدر تغيّرهم: DNS_SERVERS="1.1.1.1 10.0.0.20"
declare -A ans
for s in "$__{servers[@]}"; do
  # dig +short بيكتب رسالة الغلط (timed out) على stdout، فبنشيك على الكود الأول
  if out=$(dig +short +time=3 +tries=2 "@$s" "$domain" "$type"); then
    # sort: الترتيب بيتغيّر من سؤال للتاني (round robin)، فبنرتّب عشان الفرق يبقى في المحتوى بس
    ans[$s]=$(grep -v '^;;' <<< "$out" | sort)
  else
    ans[$s]="(السيرفر مردّش)"
  fi
done
first=$__{ans[$__{servers[0]}]}
same=1
for s in "$__{servers[@]:1}"; do [[ $__{ans[$s]} == "$first" ]] || same=0; done
if (( same )); then
  [[ -n $first ]] || { echo "$domain ($type): مفيش إجابة من ولا سيرفر (الاسم مش موجود أو مفيش سجل $type)"; exit 2; }
  echo "$domain ($type): متطابقين في الـ $__{#servers[@]} سيرفرات"
  while read -r line; do echo "  $line"; done <<< "$first"
  exit 0
fi
echo "$domain ($type): مختلفين"
for s in "$__{servers[@]}"; do
  printf '  %-9s %s\n' "$s" "$(paste -sd' ' <<< "$__{ans[$s]:-(مفيش)}")"
done
exit 1
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة في container على شبكة المعمل (10.0.0.20 فيه سيرفر DNS صغير للتجربة بيرد على أي اسم بـ 203.0.113.80، كأنه لسه شايف IP قديم)
$ shellcheck /labs/u17/*.sh && echo clean
clean
$ dns-check.sh example.com; echo "exit=$?"
example.com (A): متطابقين في الـ 3 سيرفرات
  104.20.23.154
  172.66.147.243
exit=0
$ dns-check.sh no-such-name-12345.com; echo "exit=$?"
no-such-name-12345.com (A): مفيش إجابة من ولا سيرفر (الاسم مش موجود أو مفيش سجل A)
exit=2
$ for i in 1 2 3; do dig +short @1.1.1.1 example.com | paste -sd" "; done
172.66.147.243 104.20.23.154
104.20.23.154 172.66.147.243
104.20.23.154 172.66.147.243
--- 10.0.0.20 سيرفر DNS في المعمل لسه بيرد بالـ IP القديم
$ DNS_SERVERS="1.1.1.1 8.8.8.8 10.0.0.20" dns-check.sh example.com; echo "exit=$?"
example.com (A): مختلفين
  1.1.1.1   104.20.23.154 172.66.147.243
  8.8.8.8   104.20.23.154 172.66.147.243
  10.0.0.20 203.0.113.80
exit=1
~~~

**هتشوف إيه:** example.com «متطابقين» في التلاتة. الاسم اللي مش موجود بيقول «مفيش إجابة» بكود 2 بدل سطر فاضي. اللوب بيوري إن [[1.1.1.1]] نفسه بيرجّع نفس العنوانين بترتيب مختلف من سؤال للتاني، وده سبب الـ [[sort]]. ولما واحد من السيرفرات بيرد بعنوان تاني (هنا سيرفر المعمل، وفي الحقيقة سيرفر لسه الكاش عنده قديم) بيقول «مختلفين» ويطبع كل واحد في سطر بكود 1.

**كل جزء بيعمل إيه:**
- **[[read -ra servers <<< "$__{DNS_SERVERS:-...}"]]:** لستة السيرفرات من متغير بقيمة افتراضية، فتقدر تجرّب بسيرفرات تانية من غير ما تعدّل السكربت.
- **[[if out=$(dig ...); then]]:** [[dig +short]] لما السيرفر ميردش بيكتب [[;; communications error ... timed out]] على **stdout** وبيرجّع كود 9، فلو خدنا الناتج على طول كان سطر الغلط هيبقى «إجابة». الكود الأول، وبعدين [[grep -v '^;;']] احتياطي.
- **[[+time=3 +tries=2]]:** من غيرهم سيرفر واقع بياخد ١٥ ثانية (٥ ثواني × ٣ محاولات).
- **[[declare -A ans]]:** associative array: الإجابة متخزنة باسم السيرفر، فالمقارنة والطباعة سهلة.
- **أكواد الخروج:** 0 متطابقين، 1 مختلفين، 2 مفيش إجابة خالص، فتقدر تستخدمه في [[until dns-check.sh site.com; do sleep 60; done]] تستنى الانتشار.

**الغلطة اللي حصلت:** أول نسخة كانت بتاخد ناتج [[dig]] على طول، وفي تشغيلة لما [[8.8.8.8]] مردّش السكربت طبع «مختلفين» والإجابة بتاعته كانت [[;; communications error to 8.8.8.8#53: timed out ;; no servers could be reached]]. اتصلّحت بفحص كود dig. وفي تشغيلة تانية [[1.1.1.1]] نفسه مردّش (الشبكة في المعمل بطيئة) فطلع «(السيرفر مردّش)» مكان الإجابة، وده السلوك الصح.` },
        { lvl: 'صغير', t: R`tunnel بكلمة واحدة`, what: R`[[alias dbup]] في [[~/.bashrc]] بيفتح [[ssh -f -N -o ExitOnForwardFailure=yes -L 5433:127.0.0.1:5432]] لسيرفرك، و [[alias dbdown]] بيقفله بـ [[pkill -f]]. من درس «ssh -L» ودرس «alias و .bashrc».`, done: R`بعد [[dbup]] الـ [[nc -zv localhost 5433]] بيقول succeeded، وبعد [[dbdown]] بيقول refused، و [[dbup]] مرتين ورا بعض مبيفتحش اتنين (التاني بيفشل بكود 255).`, sol: R`~~~bash ~/.bashrc
alias dbup='ssh -f -N -o ExitOnForwardFailure=yes -L 5433:127.0.0.1:5432 deploy@10.0.0.20'
alias dbdown="pkill -f 'L 5433:127.0.0.1:5432'"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (المعمل: السيرفر 10.0.0.20 عليه حاجة سامعة على 127.0.0.1:5432 مكان Postgres؛ script -qec بيفتح bash تفاعلي عشان الـ aliases بتشتغل في الترمنال التفاعلي بس)
$ tail -2 ~/.bashrc
alias dbup='ssh -f -N -o ExitOnForwardFailure=yes -L 5433:127.0.0.1:5432 deploy@10.0.0.20'
alias dbdown="pkill -f 'L 5433:127.0.0.1:5432'"
$ script -qec "bash -ic 'dbup; echo exit=\$?'" /dev/null | tr -d '\r'
exit=0
$ nc -zv localhost 5433; echo "exit=$?"
Connection to localhost (::1) 5433 port [tcp/*] succeeded!
exit=0
$ script -qec "bash -ic 'dbup; echo exit=\$?'" /dev/null | tr -d '\r'
bind [127.0.0.1]:5433: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: 5433
Could not request local forwarding.
exit=255
$ pgrep -fc 'L 5433:'
1
$ script -qec "bash -ic 'dbdown; echo exit=\$?'" /dev/null | tr -d '\r'
exit=0
$ nc -zv localhost 5433; echo "exit=$?"
nc: connect to localhost (::1) port 5433 (tcp) failed: Connection refused
nc: connect to localhost (127.0.0.1) port 5433 (tcp) failed: Connection refused
exit=1
~~~

**هتشوف إيه:** [[dbup]] الأولى رجّعت 0 والـ prompt رجع على طول (الـ tunnel في الخلفية)، و [[nc]] قال succeeded على 5433. التانية وقعت بـ [[Address already in use]] وكود 255 من غير ما تفتح تاني ([[pgrep -fc]] لسه 1). و [[dbdown]] قفله و [[nc]] بقى refused بكود 1.

**كل جزء بيعمل إيه:**
- **[[-f -N]]:** في الخلفية ومن غير ترمنال على السيرفر، فالـ alias بيرجّعلك الـ prompt.
- **[[ExitOnForwardFailure=yes]]:** هو اللي خلّى التانية تقع بكود 255 بدل ما تفتح ssh تاني من غير tunnel (درس «ssh -L» تمرين التحدي).
- **[[pkill -f 'L 5433:127.0.0.1:5432']]:** بيدوّر في سطر الأمر كله على النص ده بالظبط، فمبيقفلش أي ssh تاني عندك.
- **single quotes في [[dbup]]:** مفيش فيه متغيرات، فالـ quotes المفردة بتمنع أي توسيع وقت التعريف. و [[dbdown]] بـ double quotes من بره عشان جواه single quotes.

**ليه التجربة بـ script و bash -ic:** في سكربت أو [[bash -c]] الـ alias مش موجود حتى لو عملت [[source ~/.bashrc]]:

~~~text اتشغّل فعلًا (نفس الـ container)
$ bash -c 'source ~/.bashrc; dbup'; echo "exit=$?"
bash: line 1: dbup: command not found
exit=127
~~~

سببين: [[.bashrc]] بتاع أوبونتو أوله [[case $- in *i*) ;; *) return;; esac]] فبيرجع على طول لو الشيل مش تفاعلي، والشيل غير التفاعلي مبيفكّش الـ aliases أصلًا (إلا بـ [[shopt -s expand_aliases]]). لو عايز [[dbup]] في سكربتات كمان، اعملها function في ملف لوحده وتعمله [[source]].` },
        { lvl: 'متوسط', t: R`مراقب الشهادات`, what: R`[[domains.txt]] فيه دومين في كل سطر، وسكربت بيطبع لكل واحد [[notAfter]] و «تمام» أو «بتخلص قريب» بـ [[-checkend 1209600]] (١٤ يوم)، وبيخرج بكود 1 لو فيه واحد على الأقل قرّب. من درس «openssl s_client».`, done: R`بـ [[example.com]] لوحده الكود 0، ولما تزوّد [[expired.badssl.com]] بيتعلّم «خلصت» (تاريخها عدّى) والكود 1، ودومين مش موجود بيطبع error لوحده ومبيوقّفش الباقي. ولو كبّرت الحد (مثلًا ٤٠٠ يوم) example.com نفسه بيتعلّم «بتخلص قريب»، وده بيأكد إن الحد شغال.`, sol: R`~~~bash certwatch.sh
#!/usr/bin/env bash
# certwatch.sh [domains.txt] [days]: notAfter لكل دومين، وكود 1 لو فيه واحد خلص أو هيخلص خلال الأيام دي
set -uo pipefail
list=$__{1:-domains.txt}
days=$__{2:-14}
[[ -r $list ]] || { echo "certwatch: مش لاقي $list" >&2; exit 2; }
secs=$(( days * 86400 ))
rc=0
while read -r d _; do
  [[ -z $d || $d == \#* ]] && continue
  pem=$(echo | timeout 10 openssl s_client -connect "$d:443" -servername "$d" 2>/dev/null | openssl x509 2>/dev/null)
  if [[ -z $pem ]]; then
    printf '%-22s %-26s %s\n' "$d" "-" "error: مفيش شهادة (الاسم أو البورت)" >&2
    rc=1; continue
  fi
  end=$(openssl x509 -noout -enddate <<< "$pem" | cut -d= -f2)
  if ! openssl x509 -noout -checkend 0 <<< "$pem" >/dev/null; then
    state="خلصت خلاص"; rc=1
  elif openssl x509 -noout -checkend "$secs" <<< "$pem" >/dev/null; then
    state="تمام"
  else
    state="بتخلص قريب (أقل من $days يوم)"; rc=1
  fi
  printf '%-22s %-26s %s\n' "$d" "$end" "$state"
done < "$list"
exit "$rc"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (one.txt فيه example.com بس، و domains.txt فيه example.com و expired.badssl.com ودومين مش موجود)
$ certwatch.sh one.txt; echo "exit=$?"
example.com            Feb 22 23:53:08 2027 GMT   تمام
exit=0
$ certwatch.sh domains.txt; echo "exit=$?"
example.com            Feb 22 23:53:08 2027 GMT   تمام
expired.badssl.com     Apr 12 23:59:59 2015 GMT   خلصت خلاص
no-such-name-12345.com -                          error: مفيش شهادة (الاسم أو البورت)
exit=1
$ certwatch.sh one.txt 400; echo "exit=$?"
example.com            Feb 22 23:53:08 2027 GMT   بتخلص قريب (أقل من 400 يوم)
exit=1
~~~

**هتشوف إيه:** example.com لوحده «تمام» والكود 0. مع القايمة: [[expired.badssl.com]] «خلصت خلاص» (تاريخها ٢٠١٥)، والدومين اللي مش موجود سطر error لوحده والباقي اتفحص عادي، والكود 1. وبحد ٤٠٠ يوم نفس example.com بقى «بتخلص قريب» والكود 1، وده بيأكد إن الحد شغال.

**كل جزء بيعمل إيه:**
- **[[pem=$(... | openssl x509)]]:** بنجيب الشهادة مرة واحدة في متغير ونسأله كذا سؤال بـ [[<<<]]، بدل ٣ اتصالات بالسيرفر.
- **[[timeout 10]]:** سيرفر مبيردش ميعلّقش السكربت كله.
- **[[-checkend 0]] قبل [[-checkend $secs]]:** «خلصت فعلًا» غير «هتخلص قريب»، والأولى أخطر.
- **الـ error على stderr ([[>&2]]):** لو حوّلت التقرير لملف، الأخطاء تفضل قدامك على الشاشة.
- **[[while read -r d _]]:** أول كلمة في السطر هي الدومين، وأي حاجة بعدها (تعليق مثلًا) بتروح في [[_]]. والسطور الفاضية و [[#]] بتتعدّى.

**الغلطة اللي حصلت:** أول نسخة كانت بتكتب «بتخلص قريب (أقل من 14 يوم)» لـ [[expired.badssl.com]] اللي خلصت من ٢٠١٥، لأنها كانت بتسأل [[-checkend 1209600]] بس. بقت تسأل [[-checkend 0]] الأول.` },
        { lvl: 'متوسط', t: R`سيرفرك من بره قبل وبعد`, what: R`احفظ [[nmap -p- -oG - HOST | grep -o '[0-9]*/open' | sort]] في [[before.txt]]، وغيّر حاجة (شغّل أو اقفل خدمة في كونتينر تجربة)، وخد [[after.txt]] وقارن بـ [[diff]]. من دروس «nmap» و «diff».`, done: R`الـ diff بيوري البورت اللي اتفتح أو اتقفل بس، ولو مفيش تغيير مفيش ناتج والكود 0، وكل ده على كونتينر أو سيرفر بتاعك انت.`, sol: R`~~~bash
nmap -p- -oG - 10.0.0.20 | grep -o '[0-9]*/open' | sort > before.txt; cat before.txt
ssh deploy@10.0.0.20 'nohup python3 -m http.server 8081 > /dev/null 2>&1 &'   # التغيير
nmap -p- -oG - 10.0.0.20 | grep -o '[0-9]*/open' | sort > after.txt; diff before.txt after.txt; echo "exit=$?"
nmap -p- -oG - 10.0.0.20 | grep -o '[0-9]*/open' | sort > after2.txt; diff after.txt after2.txt; echo "exit=$?"
nmap -p- 10.0.0.20 | tail -6
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (10.0.0.20 container السيرفر بتاع المعمل، على شبكة Docker داخلية)
$ nmap -p- -oG - 10.0.0.20 | grep -o '[0-9]*/open' | sort > before.txt; cat before.txt
22/open
$ ssh deploy@10.0.0.20 'nohup python3 -m http.server 8081 > /dev/null 2>&1 &'
$ nmap -p- -oG - 10.0.0.20 | grep -o '[0-9]*/open' | sort > after.txt; diff before.txt after.txt; echo "exit=$?"
1a2
> 8081/open
exit=1
$ nmap -p- -oG - 10.0.0.20 | grep -o '[0-9]*/open' | sort > after2.txt; diff after.txt after2.txt; echo "exit=$?"
exit=0
$ nmap -p- 10.0.0.20 | tail -6
Not shown: 65533 closed tcp ports (conn-refused)
PORT     STATE SERVICE
22/tcp   open  ssh
8081/tcp open  blackice-icecap

Nmap done: 1 IP address (1 host up) scanned in 2.49 seconds
~~~

**هتشوف إيه:** قبل التغيير بورت 22 بس (sshd). بعد ما شغّلنا سيرفر على 8081 الـ diff طلّع [[> 8081/open]] بس والكود 1. ومن غير تغيير الـ diff ساكت والكود 0. والـ scan الكامل بيوري إن الـ ٦٥٥٣٣ التانيين [[closed]]، ومفيش أثر لـ 3000 و 5432 اللي شغالين على السيرفر على [[127.0.0.1]].

**كل جزء بيعمل إيه:**
- **[[-p-]]:** كل البورتات من 1 لـ 65535 مش أشهر ألف بس، عشان خدمة على بورت غريب متستخباش. على شبكة داخلية خد ٢.٥ ثانية.
- **[[-oG -]]:** ناتج grepable: كل الجهاز في سطر واحد زي [[Ports: 22/open/tcp//ssh///]]، و [[-]] يعني على الشاشة مش ملف. و [[grep -o '[0-9]*/open']] بيطلّع [[رقم/open]] بس.
- **[[sort]] قبل الحفظ:** عشان الترتيب ميعملش فرق وهمي في [[diff]].
- **[[diff]] كوده 0 لو مفيش فرق و 1 لو فيه:** ينفع في cron يبعتلك بس لما حاجة تتغيّر.

**الغلطة اللي حصلت:** مفيش غلطة في التشغيل، بس لاحظ: لو اكتفيت بـ [[nmap HOST]] من غير [[-p-]]، [[8081]] كان هيظهر لأنه في قايمة الألف، بس خدمة على بورت زي [[40633]] لأ.` },
        { lvl: 'كبير', t: R`فحص صحة موقع من بره`, what: R`سكربت [[site-health.sh DOMAIN]] أوله [[set -euo pipefail]] وبيعمل ٥ فحوصات بالترتيب: الاسم بيرد في [[dig +short]]، وبورت 443 مفتوح ([[nc -zw 3]])، والشهادة [[Verify return code: 0]]، ومش هتخلص قبل ١٤ يوم، و [[curl -fsS -o /dev/null]] نجح. كل فحص سطر بـ [[printf]] في جدول، وكله بيتكتب في [[site-health.log]] بالوقت، والكود النهائي 0 لو كله عدّى و 1 لو أي فحص فشل. الفحص اللي بيفشل مبيوقّفش الباقي (اعمله [[|| true]] وسجّل النتيجة).`, done: R`[[example.com]] كله ✓ والكود 0. [[expired.badssl.com]] فحص الشهادة بيفشل والباقي بيتطبع والكود 1. دومين مش موجود بيفشل في DNS وبيقول كده. وتشغيله كذا مرة ورا بعض بيزوّد سطور في اللوج وبس.`, ext: R`اقرا الدومينات من ملف وافحصهم بالتوازي بـ [[xargs -P]]، وابعت تنبيه بس لما النتيجة تتغير عن آخر مرة.`, sol: R`~~~bash site-health.sh
#!/usr/bin/env bash
# site-health.sh DOMAIN: ٥ فحوصات بالترتيب، كل واحد سطر، وكله في site-health.log
set -euo pipefail
domain=$__{1:?استخدام: site-health.sh DOMAIN}
LOG=$__{SITE_HEALTH_LOG:-site-health.log}
fails=0
row() {   # row NAME ok|fail "تفاصيل"
  local mark="✓"; [[ $2 == ok ]] || { mark="✗"; fails=$((fails + 1)); }
  printf '%s %-9s %s\n' "$mark" "$1" "$3"
  printf '%s %s %s %s %s\n' "$(date '+%F %T')" "$domain" "$1" "$2" "$3" >> "$LOG"
}
ip=$(dig +short +time=3 +tries=1 "$domain" A | grep -E '^[0-9.]+$' | head -1 || true)
if [[ -n $ip ]]; then row DNS ok "$ip"; else row DNS fail "مفيش A record"; fi
if [[ -n $ip ]] && nc -zw 3 "$ip" 443 2>/dev/null; then row port443 ok "مفتوح"; else row port443 fail "مقفول أو مفيش IP"; fi
tls=$(echo | timeout 10 openssl s_client -connect "$domain:443" -servername "$domain" 2>/dev/null || true)
code=$(grep -o 'Verify return code: .*' <<< "$tls" || true)
if [[ $code == "Verify return code: 0 (ok)" ]]; then row cert ok "0 (ok)"; else row cert fail "$__{code:-مفيش رد TLS}"; fi
if openssl x509 -noout -checkend 1209600 <<< "$tls" >/dev/null 2>&1; then
  row expiry ok "$(openssl x509 -noout -enddate <<< "$tls" | cut -d= -f2)"
else
  row expiry fail "بتخلص خلال ١٤ يوم أو خلصت"
fi
if err=$(curl -fsS -o /dev/null --max-time 10 "https://$domain/" 2>&1); then
  row curl ok "2xx/3xx"
else
  err=$__{err%%$'\n'*}                  # أول سطر بس، curl بيكمّل شرح في سطور تانية
  row curl fail "$__{err#curl: }"
fi
(( fails == 0 )) || { echo "فشل $fails من ٥"; exit 1; }
echo "كله عدّى"
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (site-health.log فاضي في الأول)
$ site-health.sh example.com; echo "exit=$?"
✓ DNS       172.66.147.243
✓ port443   مفتوح
✓ cert      0 (ok)
✓ expiry    Feb 22 23:53:08 2027 GMT
✓ curl      2xx/3xx
كله عدّى
exit=0
$ site-health.sh expired.badssl.com; echo "exit=$?"
✓ DNS       104.154.89.105
✓ port443   مفتوح
✗ cert      Verify return code: 10 (certificate has expired)
✗ expiry    بتخلص خلال ١٤ يوم أو خلصت
✗ curl      (60) SSL certificate problem: certificate has expired
فشل 3 من ٥
exit=1
$ site-health.sh no-such-name-12345.com; echo "exit=$?"
✗ DNS       مفيش A record
✗ port443   مقفول أو مفيش IP
✗ cert      مفيش رد TLS
✗ expiry    بتخلص خلال ١٤ يوم أو خلصت
✗ curl      (6) Could not resolve host: no-such-name-12345.com
فشل 5 من ٥
exit=1
$ wc -l < site-health.log; tail -2 site-health.log
15
2026-12-23 20:08:55 no-such-name-12345.com expiry fail بتخلص خلال ١٤ يوم أو خلصت
2026-12-23 20:08:59 no-such-name-12345.com curl fail (6) Could not resolve host: no-such-name-12345.com
~~~

**هتشوف إيه:** example.com الخمسة ✓ والكود 0. [[expired.badssl.com]] الاسم والبورت تمام، وفشل في الشهادة والتاريخ و curl، والسطور كلها اتطبعت مش وقف عند أول فشل، والكود 1. والاسم اللي مش موجود فشل في الخمسة وكل سطر بيقول ليه. واللوج فيه ١٥ سطر (٥ لكل دومين) بالوقت.

**كل جزء بيعمل إيه:**
- **[[set -euo pipefail]] مع فحوصات بتفشل:** كل أمر ممكن يفشل جوه [[if]] أو بعده [[|| true]]، فالفشل بيتسجّل ومبيوقّفش السكربت. ده الفرق بين «الفحص فشل» و «السكربت وقع».
- **[[row]]:** فانكشن واحدة بتطبع السطر وتكتبه في اللوج وتعد الفشل، فكل فحص سطر واحد.
- **الأسماء بالإنجليزي في العمود الأول:** [[printf '%-9s']] بيعد **بايتات** مش حروف، والحرف العربي ٢ بايت، فالأسماء العربي كانت بتطلع الجدول معووج.
- **[[nc -zw 3 "$ip" 443]]:** على أول IP بس، عشان الدومين اللي ليه عنوانين ميضاعفش الوقت (درس «nc»).
- **[[err=$__{err%%$'\n'*}]]:** رسالة curl للشهادة الغلط ٥ سطور، فبناخد أول سطر بس للجدول.

**الغلطات اللي حصلت:**
1. **الجدول معووج:** أول نسخة كانت أسماؤها «شهادة» و «تاريخ»، وطلعت [[✓ شهادة   0 (ok)]] مزقوقة عن الباقي، لأن [[%-12s]] حسب كل حرف عربي بـ ٢. الحل أسماء إنجليزي (أو تحسب الطول بـ [[$__{#var}]] اللي بيعد حروف لما الـ locale UTF-8: [[v=شهادة]] طلع [[5]] حروف بـ [[$__{#v}]] و [[10]] بايت بـ [[wc -c]]).
2. **curl ملا الشاشة:** أول نسخة طبعت رسالة curl كلها ([[More details here: ...]] وفقرة كاملة) جوه الجدول. بقت أول سطر بس.` },
        { lvl: 'فكرة', t: R`اقفش الطلب`, what: R`اعمل عدّة تشخيص لمشكلة «الطلب مش واصل»: تشغّل [[tcpdump]] على البورت في الخلفية وتحفظ pcap باسم فيه الوقت، وتعمل الطلب، وتقفل الـ capture، وتطبع ملخص بعدد الـ SYN والردود. انت اللي بتقرر تفحص إيه بالظبط.`, done: R`بأمر واحد بيطلع ملف pcap وملخص، وتقدر تقول من الملخص هل الطلب وصل الكارت ولا لأ، وهل حد رد.`, ext: R`زوّد [[dig]] و [[openssl s_client]] للطلبات اللي بالدومين، واطبع الناتج كـ JSON بـ [[jq -n]] عشان تبعته في تيكت.`, sol: R`~~~bash catch.sh
#!/usr/bin/env bash
# catch.sh PORT -- COMMAND...: بيسجّل الباكتات على البورت وقت ما الأمر شغال، ويطبع ملخص
set -uo pipefail
port=$__{1:?استخدام: catch.sh PORT -- COMMAND...}; shift
[[ $__{1:-} == -- ]] && shift
(( $# )) || { echo "catch: محتاج أمر بعد --" >&2; exit 2; }
iface=$__{CATCH_IF:-any}
pcap="catch-$port-$(date +%Y%m%d-%H%M%S).pcap"
sudo tcpdump -i "$iface" -n -U -w "$pcap" "tcp port $port" 2>/dev/null &
tp=$!
sleep 1                       # tcpdump محتاج لحظة يبدأ قبل الطلب
"$@" > /dev/null 2>&1; rc=$?
sleep 1
sudo kill -INT "$tp"; wait "$tp" 2>/dev/null
sudo chown "$(id -u)" "$pcap"
syn=$(tcpdump -r "$pcap" -n 'tcp[tcpflags] == tcp-syn' 2>/dev/null | wc -l)
synack=$(tcpdump -r "$pcap" -n 'tcp[tcpflags] & (tcp-syn|tcp-ack) == (tcp-syn|tcp-ack)' 2>/dev/null | wc -l)
rst=$(tcpdump -r "$pcap" -n 'tcp[tcpflags] & tcp-rst != 0' 2>/dev/null | wc -l)
total=$(tcpdump -r "$pcap" -n 2>/dev/null | wc -l)
printf 'الملف: %s\nكود الأمر: %s\nباكتات: %s  SYN: %s  SYN-ACK: %s  RST: %s\n' "$pcap" "$rc" "$total" "$syn" "$synack" "$rst"
if   (( syn == 0 ));    then echo "→ الطلب مطلعش من الكارت أصلًا (DNS؟ البرنامج؟ البورت غلط؟)"
elif (( synack > 0 ));  then echo "→ الطلب وصل وفيه حد رد (المشكلة فوق TCP: التطبيق أو TLS)"
elif (( rst > 0 ));     then echo "→ الطلب وصل والجهاز رفضه (مفيش حد سامع على البورت)"
else                         echo "→ الطلب طلع ومحدش رد (firewall بيرمي أو الجهاز مش موجود)"
fi
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة (سيرفر محلي على 8000، ومفيش حاجة على 8001، وبعدين السيرفر 10.0.0.20 بيرمي tcp/8000 بـ iptables، وفي الآخر اسم مش موجود)
$ CATCH_IF=lo catch.sh 8000 -- curl -s 127.0.0.1:8000
الملف: catch-8000-20261223-200900.pcap
كود الأمر: 0
باكتات: 13  SYN: 1  SYN-ACK: 1  RST: 0
→ الطلب وصل وفيه حد رد (المشكلة فوق TCP: التطبيق أو TLS)
$ CATCH_IF=lo catch.sh 8001 -- curl -s 127.0.0.1:8001
الملف: catch-8001-20261223-200903.pcap
كود الأمر: 7
باكتات: 2  SYN: 1  SYN-ACK: 0  RST: 1
→ الطلب وصل والجهاز رفضه (مفيش حد سامع على البورت)
$ ssh deploy@10.0.0.20 'sudo iptables -A INPUT -p tcp --dport 8000 -j DROP'
$ catch.sh 8000 -- curl -s -m 3 http://10.0.0.20:8000
الملف: catch-8000-20261223-200905.pcap
كود الأمر: 28
باكتات: 3  SYN: 3  SYN-ACK: 0  RST: 0
→ الطلب طلع ومحدش رد (firewall بيرمي أو الجهاز مش موجود)
$ catch.sh 8000 -- curl -s -m 3 http://no-such-name-12345.com:8000
الملف: catch-8000-20261223-200910.pcap
كود الأمر: 28
باكتات: 0  SYN: 0  SYN-ACK: 0  RST: 0
→ الطلب مطلعش من الكارت أصلًا (DNS؟ البرنامج؟ البورت غلط؟)
$ ls catch-*.pcap | wc -l
4
~~~

**التصميم وليه:** السؤال اللي بيتسأل في أي مشكلة «الطلب مش واصل» هو: الطلب طلع من جهازي؟ وصل؟ حد رد؟ ورد بإيه؟ أول باكت في أي اتصال TCP بتجاوب: SYN طالع يعني الطلب خرج، SYN-ACK راجع يعني حد سامع ورد، RST يعني الجهاز وصله ورفض، ولا حاجة يعني اترمى في السكة. فالعدّة بتعد الأنواع دي وتدّي حكم، وبتسيب الـ pcap بالوقت في اسمه عشان تفتحه في Wireshark أو تبعته في تيكت.

**هتشوف إيه:** الأربع حالات بأربع أحكام مختلفة: السيرفر الشغال SYN-ACK، والبورت الفاضي RST وكود curl 7، والـ firewall ٣ SYN من غير أي رد (curl بيعيد) وكود 28، والاسم الغلط صفر باكتات لأن الطلب وقف عند الـ DNS قبل ما يطلع أي TCP.

**كل جزء بيعمل إيه:**
- **[["$@"]] بعد [[--]]:** أي أمر بالـ arguments بتاعته زي ما هي، فالعدّة تشتغل مع curl أو nc أو psql.
- **[[tcpdump -U -w]]:** [[-U]] بيكتب كل باكت في الملف أول ما ييجي بدل ما يستنى البافر يتملي، فلما نقفله مفيش حاجة تضيع.
- **[[sleep 1]] قبل الأمر وبعده:** tcpdump محتاج لحظة يبدأ، والرد الأخير محتاج لحظة يوصل.
- **فلاتر [[tcp[tcpflags]]]:** بتقرا بايت الـ flags في header الـ TCP: [[== tcp-syn]] SYN لوحده، و [[& (tcp-syn|tcp-ack) == (tcp-syn|tcp-ack)]] الاتنين مع بعض.
- **[[CATCH_IF]]:** الافتراضي [[any]] (كل الكروت)، بس الطلبات لـ [[127.0.0.1]] بتبان مرتين على [[any]]، فللتجربة المحلية [[lo]].

**ليه مش JSON دلوقتي:** الـ ext بيقترح [[jq -n]]؛ الملخص هنا سطرين بيتقروا بالعين، و JSON يستاهل لما تبعته لحاجة بتقراه أوتوماتيك.` },
      ],
      n: "",
      items: [
        {
          cmd: "dig",
          title: "الـ DNS بالتفصيل",
          desc: "[[@1.1.1.1]] يسأل DNS معين، مفيد لما تغيّر DNS وعايز تعرف هو اتنشر ولا لسه. [[NS]] مين الشركة اللي ماسكة الدومين، [[MX]] سيرفرات الإيميل، [[TXT]] سجلات التحقق زي SPF. و [[+trace]] بيوريك رحلة السؤال من الأول.",
          example: R`dig +short example.com
dig @1.1.1.1 +short example.com
dig @8.8.8.8 +short example.com
dig example.com NS +short
dig example.com MX +short
dig example.com TXT +short
dig +trace example.com`,
          try: "اسأل 1.1.1.1 و 8.8.8.8 عن دومين غيّرت الـ DNS بتاعه حالًا وقارن.",
          practice: [
            { lvl: 'سريع', t: R`[[dig +short example.com A]] وبعدين [[dig +short example.com AAAA]].`, done: R`الأول بيطبع عنوان IPv4 أو أكتر (أربع أرقام بنقط)، والتاني IPv6 (فيه [[:]]). ده نفس الدومين بنوعين سجلات. (جوه container على Docker Desktop التاني طلع فاضي، لأن الـ DNS بتاع Docker رجّع AAAA فاضي؛ [[dig @1.1.1.1 +short example.com AAAA]] جاب العنوانين.)`, sol: R`~~~bash
dig +short example.com A
dig +short example.com AAAA
dig @1.1.1.1 +short example.com AAAA
~~~

~~~text اتشغّل فعلًا (container ubuntu:24.04 على Docker Desktop، dig 9.18)
$ dig +short example.com A
172.66.147.243
104.20.23.154
$ dig +short example.com AAAA
$ dig @1.1.1.1 +short example.com AAAA
2606:4700:10::ac42:93f3
2606:4700:10::6814:179a
~~~

**ليه كده:** [[A]] و [[AAAA]] نوعين سجلات لنفس الاسم: [[A]] عنوان IPv4 (أربع أرقام بنقط) و [[AAAA]] عنوان IPv6 (أرقام hex بـ [[:]]، و [[::]] اختصار لأصفار ورا بعض). [[+short]] بيطبع الإجابة بس من غير باقي التقرير. الدومين هنا ليه عنوانين من كل نوع، والترتيب بيتغيّر من سؤال للتاني.

والسطر التاني فاضي مش لأن example.com مالوش IPv6: الـ container بيسأل الـ DNS بتاع Docker ([[127.0.0.11]] في [[/etc/resolv.conf]])، وده رجّع [[AAAA]] فاضي على Docker Desktop. لما سألنا [[1.1.1.1]] على طول بـ [[@]] الإجابة ظهرت. على جهازك العادي غالبًا التاني هيطلع زي التالت.

**الغلطة الشائعة:** تشوف إجابة فاضية وتستنتج إن السجل مش موجود. فاضي معناه «السيرفر ده رد بمفيش»، فاسأل سيرفر تاني بـ [[@1.1.1.1]] قبل ما تحكم.` },
            { lvl: 'تطبيق', t: R`[[dig example.com | grep status]] وبعدين نفس الأمر لدومين مش موجود زي [[dig no-such-name-12345.com]].`, done: R`الأول [[status: NOERROR]] والتاني [[status: NXDOMAIN]]. لما حد يقولك «الموقع مش بيفتح»، NXDOMAIN معناها الاسم نفسه مش متسجل أو مكتوب غلط، مش السيرفر. (جوه Docker الـ DNS بتاعه رجّع [[SERVFAIL]] بدلها؛ [[dig @1.1.1.1 ...]] رجّع [[NXDOMAIN]]. [[SERVFAIL]] معناها السيرفر معرفش يجاوب، مش حكم على الاسم.)`, sol: R`~~~bash
dig example.com | grep status
dig no-such-name-12345.com | grep status
dig @1.1.1.1 no-such-name-12345.com | grep status
grep nameserver /etc/resolv.conf
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ dig example.com | grep status
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 42763
$ dig no-such-name-12345.com | grep status
;; ->>HEADER<<- opcode: QUERY, status: SERVFAIL, id: 1257
$ dig @1.1.1.1 no-such-name-12345.com | grep status
;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 39331
$ grep nameserver /etc/resolv.conf
nameserver 127.0.0.11
~~~

**ليه كده:** [[status]] في سطر الـ HEADER هو رد السيرفر على السؤال: [[NOERROR]] «سؤالك تمام ودي الإجابة»، و [[NXDOMAIN]] «الاسم ده مش موجود خالص» (Non-eXistent DOMAIN)، و [[SERVFAIL]] «أنا السيرفر معرفتش أجاوب» (مشكلة عند السيرفر أو اللي وراه، مش حكم على الاسم). الـ DNS بتاع Docker ([[127.0.0.11]]) رجّع [[SERVFAIL]] للاسم اللي مش موجود، و [[1.1.1.1]] رجّع الإجابة الصح [[NXDOMAIN]]. الـ [[id]] رقم عشوائي بيربط السؤال بالرد، وبيتغيّر كل مرة.

**الغلطة الشائعة:** تعامل [[SERVFAIL]] زي [[NXDOMAIN]]. [[NXDOMAIN]] معناها اكتب الاسم صح أو سجّله؛ [[SERVFAIL]] معناها اسأل سيرفر تاني أو شوف الـ DNS بتاعك (أو الـ DNSSEC بتاع الدومين) قبل ما تلوم الاسم.` },
            { lvl: 'تحدي', t: R`زوّد [[127.0.0.1 example.com]] في [[/etc/hosts]] (درس «/etc/hosts»)، وقارن [[getent hosts example.com]] بـ [[dig +short example.com]]، وبعدين امسح السطر.`, done: R`[[getent]] بيطبع [[127.0.0.1]] لأنه بيقرا [[/etc/hosts]] زي المتصفح، و [[dig]] بيطبع الـ IPs الحقيقية لأنه بيسأل الـ DNS على طول. فلو الاتنين مختلفين على جهاز حد، يبقى فيه سطر في hosts.`, sol: R`~~~bash
echo '127.0.0.1 example.com' | sudo tee -a /etc/hosts
getent hosts example.com
dig +short example.com
# المسح: ملف مؤقت و cp (جوه Docker الـ sed -i على /etc/hosts بيفشل، درس «/etc/hosts»)
sed '/^127.0.0.1 example.com$/d' /etc/hosts > /tmp/hosts && sudo cp /tmp/hosts /etc/hosts
getent hosts example.com
~~~

~~~text اتشغّل فعلًا (نفس الـ container، يوزر عادي معاه sudo)
$ echo '127.0.0.1 example.com' | sudo tee -a /etc/hosts
127.0.0.1 example.com
$ getent hosts example.com
127.0.0.1       example.com
$ dig +short example.com
104.20.23.154
172.66.147.243
$ sed '/^127.0.0.1 example.com$/d' /etc/hosts > /tmp/hosts && sudo cp /tmp/hosts /etc/hosts
$ getent hosts example.com
104.20.23.154   example.com
172.66.147.243  example.com
~~~

**ليه كده:** [[getent hosts]] بيسأل بطريقة البرامج نفسها: بيقرا [[/etc/nsswitch.conf]] اللي بيقول «[[files]] الأول وبعدين [[dns]]»، فلقى السطر في [[/etc/hosts]] ووقف. [[dig]] أداة DNS بس: بيبعت السؤال لسيرفر الـ DNS على طول ومبيفتحش [[/etc/hosts]]، فجاب العناوين الحقيقية. وبعد المسح [[getent]] رجع للـ DNS وجاب نفس عناوين [[dig]]. الـ regex [[^127.0.0.1 example.com$]] بالـ [[^]] و [[$]] بيمسح السطر ده بالظبط بس.

**الغلطة الشائعة:** تنسى السطر في [[/etc/hosts]] بعد تجربة، وبعد أسبوع الموقع «مش بيفتح» عندك بس، و [[dig]] بيقول كله تمام. لو [[getent]] و [[dig]] مختلفين، أول حاجة [[grep example.com /etc/hosts]].` },
          ],
          deep: {
            why: "غيّرت الـ DNS لدومين، والموقع لسه بيفتح القديم عند ناس ومش عند ناس. أو الإيميلات مش بتوصل. [[dig]] بيوريك الـ DNS بيقول إيه بالظبط.",
            how: R`الـ DNS مش «دليل تليفون» واحد. هو سلسلة: فيه سيرفرات رئيسية (root) بتعرف مين مسؤول عن [[.com]]، وسيرفرات [[.com]] بتعرف مين مسؤول عن [[example.com]]، وده اسمه الـ nameserver بتاعك (غالبًا عند الشركة اللي اشتريت منها الدومين أو Cloudflare)، وهو اللي عنده الإجابة الحقيقية.

وعشان السلسلة دي بطيئة، كل حد في الطريق بيحفظ الإجابة فترة اسمها TTL. عشان كده لما تغيّر الـ DNS، الناس بتشوف الجديد في أوقات مختلفة، حسب إمتى الكاش عندهم خلص. وده «انتشار الـ DNS».

و [[dig]] بيسأل ويوريك الإجابة. [[+short]] الإجابة بس. [[@1.1.1.1]] اسأل سيرفر DNS معين بدل اللي جهازك بيستخدمه، فتقارن. و [[+trace]] بيمشي السلسلة كلها من الأول ويوريك كل خطوة.

وأنواع السجلات: [[A]] الـ IP، و [[MX]] سيرفرات الإيميل، و [[NS]] مين مسؤول عن الدومين، و [[TXT]] نصوص للتحقق (زي تحقق جوجل وإعدادات SPF للإيميل).`,
            when: "بعد أي تغيير DNS: هل اتنشر؟ الإيميل مش بيوصل: [[MX]] و [[TXT]]. قبل certbot: الدومين بيشاور على السيرفر؟",
            mistakes: "إنك تفتكر إن التغيير فشل لأنه لسه مظهرش عندك، وهو محتاج وقت. قارن [[@1.1.1.1]] بـ [[@8.8.8.8]]، ولو واحد فيهم جاب الجديد يبقى التغيير سليم وبينتشر."
          },
          teach: R`## [[dig]] بيسأل الـ DNS سؤال، وبيوريك الإجابة زي ما هي

[[dig]] من domain information groper، وجاي في باكدج [[dnsutils]] على أوبونتو. اتشغّل على container أوبونتو 24.04 (dig نسخة 9.18) على [[example.com]] الحقيقي.

---

## الأول: الناتج الكامل من غير [[+short]]

عشان تفهم [[+short]] بيختصر إيه:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 على شبكة Docker، كيوزر ali، والـ DNS بتاع الجهاز هو 127.0.0.11 بتاع Docker؛ sed بيطبع من سطر HEADER لسطر SERVER بس)
ali@lab:~$ dig -v
DiG 9.18.39-0ubuntu0.24.04.9-Ubuntu
ali@lab:~$ dig example.com | sed -n "/HEADER/,/SERVER/p"
;; ->>HEADER<<- opcode: QUERY, status: NOERROR, id: 25301
;; flags: qr rd ra; QUERY: 1, ANSWER: 2, AUTHORITY: 0, ADDITIONAL: 0

;; QUESTION SECTION:
;example.com.			IN	A

;; ANSWER SECTION:
example.com.		300	IN	A	104.20.23.154
example.com.		300	IN	A	172.66.147.243

;; Query time: 1180 msec
;; SERVER: 127.0.0.11#53(127.0.0.11) (UDP)
~~~

| الحتة | معناها |
|---|---|
| [[status: NOERROR]] | السؤال اتجاوب. لو الدومين مش موجود: [[NXDOMAIN]] |
| [[QUESTION]] | سألت عن [[example.com]] نوع [[A]] (عنوان IPv4) |
| [[ANSWER]] | الإجابة نفسها: هنا الدومين ليه عنوانين IP |
| [[300]] | الـ TTL بالثواني: الإجابة دي تفضل في الكاش ٣٠٠ ثانية. ولو سألت تاني بعد شوية هتلاقيه بيقل، لأن الكاش بيعد تنازلي |
| [[IN]] | Internet، دايمًا كده |
| [[Query time]] | السؤال خد قد إيه: [[1180 msec]] لأن محدش كان سأل عن الاسم ده قبلي فراح لحد بره |
| [[SERVER]] | مين جاوب. هنا [[127.0.0.11]] الـ DNS بتاع Docker |

---

## ١. [[dig +short example.com]]

[[+short]] الإجابة بس:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ dig +short example.com
104.20.23.154
172.66.147.243
ali@lab:~$ dig @1.1.1.1 +short example.com
104.20.23.154
172.66.147.243
ali@lab:~$ dig @8.8.8.8 +short example.com
;; communications error to 8.8.8.8#53: timed out
172.66.147.243
104.20.23.154
~~~

عنوانين لأن الموقع ورا Cloudflare، والمتصفح بيختار واحد.

## ٢ و ٣. [[dig @1.1.1.1 +short]] و [[dig @8.8.8.8 +short]]

[[@]] وبعدها عنوان = اسأل السيرفر ده مباشرة بدل اللي جهازك متظبط عليه. [[1.1.1.1]] بتاع Cloudflare و [[8.8.8.8]] بتاع جوجل. الاتنين ردوا نفس العنوانين (الترتيب مش مهم). وأول محاولة لـ [[8.8.8.8]] ضاعت في السكة ([[communications error ... timed out]])، و dig جرّب تاني لوحده ونجح: على UDP مفيش ضمان إن الـ packet توصل، فـ dig بيعيد ([[+tries]] بيتحكم في العدد، من الـ man page). يعني سطر [[timed out]] واحد قبل الإجابة مش مشكلة؛ المشكلة لو مفيش إجابة خالص. وعلى دومين لسه متغيّر، ممكن واحد يرد بالجديد والتاني بالقديم لحد ما الـ TTL يخلص عنده.

و [[dig @8.8.8.8 example.com +noall +answer]] بيطبع سطور الإجابة بالـ TTL من غير الباقي:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ dig @8.8.8.8 example.com +noall +answer
example.com.		300	IN	A	172.66.147.243
example.com.		300	IN	A	104.20.23.154
~~~

## ٤. [[dig example.com NS +short]]

[[NS]] (name server): مين ماسك الدومين وعنده الإجابة الأصلية:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ dig example.com NS +short
elliott.ns.cloudflare.com.
hera.ns.cloudflare.com.
~~~

والنقطة في الآخر معناها «اسم كامل لحد الجذر».

## ٥. [[dig example.com MX +short]]

[[MX]] (mail exchanger) سيرفرات الإيميل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ dig example.com MX +short
0 .
~~~

ده سجل اسمه «null MX»: الدومين ده بيقول صراحة «مفيش إيميل هنا». على دومين عنده إيميل زي gmail.com:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ dig gmail.com MX +short
20 alt2.gmail-smtp-in.l.google.com.
30 alt3.gmail-smtp-in.l.google.com.
10 alt1.gmail-smtp-in.l.google.com.
40 alt4.gmail-smtp-in.l.google.com.
5 gmail-smtp-in.l.google.com.
~~~

الرقم الأولوية: الأصغر بيتجرّب الأول.

## ٦. [[dig example.com TXT +short]]

[[TXT]] نصوص حرة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ dig example.com TXT +short
"v=spf1 -all"
"_k2n1y4vw3qtb4skdx9e7dxt97qrmmq9"
~~~

الأول سجل SPF: [[-all]] يعني «مفيش سيرفر مسموحله يبعت إيميل باسمي». والتاني كود تحقق من نوع اللي بتحطه عشان تثبت إن الدومين بتاعك لخدمة ما.

## ٧. [[dig +trace example.com]]

[[+trace]] بيمشي السلسلة بنفسه من الأول. من جوه Docker فشل ([[Received 17 bytes from 127.0.0.11]] بعد ٤ ثواني ومن غير إجابة) لأن DNS بتاع Docker مش بيجاوب على سؤال الجذر، فشغّلته بـ [[@1.1.1.1]] و [[+nodnssec]] (يشيل سطور التوقيع الطويلة). الناتج أكتر من ٥٠ سطر، فحفظته في [[trace.txt]] وقريته بـ grep: سطور [[Received]] بتقول مين جاوب في كل خطوة، و [[grep -c]] بيعد أسامي السيرفرات (١٣ للجذر و ١٣ لـ [[.com]]):

~~~text اتشغّل فعلًا (نفس التشغيلة؛ الناتج الكامل طويل فحفظته في ملف وطلّعت منه السطور المهمة بـ grep)
ali@lab:~$ dig +trace example.com | tail -4
; <<>> DiG 9.18.39-0ubuntu0.24.04.9-Ubuntu <<>> +trace example.com
;; global options: +cmd
;; Received 17 bytes from 127.0.0.11#53(127.0.0.11) in 4000 ms

ali@lab:~$ dig @1.1.1.1 +trace +nodnssec example.com > trace.txt; grep Received trace.txt
;; Received 239 bytes from 1.1.1.1#53(1.1.1.1) in 308 ms
;; Received 836 bytes from 198.97.190.53#53(h.root-servers.net) in 268 ms
;; Received 359 bytes from 192.12.94.30#53(e.gtld-servers.net) in 92 ms
;; Received 72 bytes from 173.245.58.162#53(hera.ns.cloudflare.com) in 252 ms
ali@lab:~$ grep -cE "^\.\s.*NS" trace.txt; grep -cE "^com\.\s.*NS" trace.txt
13
13
ali@lab:~$ grep -E "^example\.com\." trace.txt
example.com.		172800	IN	NS	hera.ns.cloudflare.com.
example.com.		172800	IN	NS	elliott.ns.cloudflare.com.
example.com.		300	IN	A	172.66.147.243
example.com.		300	IN	A	104.20.23.154
~~~

وعشان تشوف أول سطر بس من كل مستوى، [[awk '!seen[$1 $4]++']] بيطبع السطر لو التركيبة (الاسم + النوع) أول مرة تظهر. ولازم بين [[' ']] مش [[" "]]: في ترمنال تفاعلي [[!]] جوه [[" "]] معناها «هات أمر من الـ history»، فـ bash بيرد [[event not found]] قبل ما awk يشتغل أصلًا (جربتها):

~~~text اتشغّل فعلًا (نفس ملف trace.txt من التشغيلة اللي فوق، الأمر ده اتشغّل عليه بعدها)
ali@lab:~$ ls -l trace.txt
-rw-r--r-- 1 ali ali 1596 Dec 24 04:33 trace.txt
ali@lab:~$ grep -E '^(\.|com\.|example\.com\.)\s' trace.txt | awk '!seen[$1 $4]++'
.			518371	IN	NS	a.root-servers.net.
com.			172800	IN	NS	a.gtld-servers.net.
example.com.		172800	IN	NS	hera.ns.cloudflare.com.
example.com.		300	IN	A	172.66.147.243
~~~

اقراه ٤ خطوات:

| الخطوة | سأل مين | قاله إيه |
|---|---|---|
| ١ | [[1.1.1.1]] | سيرفرات الجذر ([[.]]) أساميهم كذا |
| ٢ | [[h.root-servers.net]] (واحد من الـ ١٣، dig بيختار) | [[.com]] مسؤول عنه [[gtld-servers.net]] |
| ٣ | [[e.gtld-servers.net]] | [[example.com]] مسؤول عنه Cloudflare ([[hera]] و [[elliott]]) |
| ٤ | [[hera.ns.cloudflare.com]] | العنوان هو كذا (الإجابة النهائية، بـ TTL 300) |

والـ TTL بتاع سطور الـ [[NS]] كبير ([[172800]] = يومين) لأن أسامي السيرفرات المسؤولة نادرًا ما بتتغيّر، أما العنوان نفسه ([[300]]) بيتغيّر أسرع.

> على الماك dig موجود من الأول وبنفس الشكل (من الـ man page).

## الخلاصة

[[dig +short اسم]] للعنوان، و [[@سيرفر]] تسأل مين، والنوع بعد الاسم ([[NS]] و [[MX]] و [[TXT]]). والرقم قبل [[IN]] هو الـ TTL.`,
          lines: [
            R`بيسأل الـ DNS الدومين ده بيشاور على أنهي IP (سجل [[A]]، لأنه الافتراضي لو مقلتش نوع). [[+short]] بيطبع العناوين بس من غير الأقسام الطويلة (QUESTION و ANSWER والإحصائيات)، فينفع تستخدم الناتج في سكربت على طول. لو مطلعش حاجة يبقى الدومين ملوش سجل A.`,
            R`نفس السؤال، بس [[@1.1.1.1]] بيخلي [[dig]] يسأل سيرفر Cloudflare DNS بدل الـ DNS اللي جهازك متظبط عليه. مفيد لما تشك إن الـ DNS بتاع الراوتر أو الشركة بيرجّع إجابة قديمة من الكاش.`,
            R`نفس السؤال لـ Google DNS. لو غيّرت سجل الدومين من شوية وقارنت السطرين ده باللي فوقه ولقيت عناوين مختلفة، يبقى التغيير لسه بيوصل (propagation) والسيرفرات لسه شايلة القديم لحد ما الـ TTL يخلص.`,
            R`[[NS]] بيسأل عن الـ nameservers: السيرفرات اللي الدومين متسجل عندها وهي اللي بتقول الإجابة الرسمية. لو نقلت الدومين لـ Cloudflare مثلًا وده لسه بيطلع أسامي الشركة القديمة، يبقى أي تعديل هتعمله في Cloudflare مش هيأثر.`,
            R`[[MX]] (mail exchanger) بيسأل مين السيرفرات اللي بتستقبل إيميلات الدومين ده. كل سطر فيه رقم أولوية والأصغر بيتجرّب الأول، وبعده اسم السيرفر. لو الإيميلات مش بتوصل، ده أول حاجة تبص عليها.`,
            R`[[TXT]] سجلات نص حر بيحطها صاحب الدومين: إثبات ملكية لخدمات زي Google، وإعدادات الإيميل زي SPF (مين مسموحله يبعت باسم الدومين). لو خدمة طلبت منك تحط سجل تحقق، ده الأمر اللي تتأكد بيه إنه اتحط.`,
            R`[[+trace]] بيتجاهل الكاش ويمشي السلسلة بنفسه من الأول: يسأل الـ root servers، فيحولوه لسيرفرات [[.com]]، اللي تحوله للـ nameservers بتوع الدومين، وبيطبع كل خطوة. مفيد لما تحب تعرف بالظبط مين بيدّي الإجابة الغلط.`
          ],
          sol: R`[[dig @1.1.1.1 +short yourdomain.com]] و [[dig @8.8.8.8 +short yourdomain.com]] كل واحد بيطبع IP أو أكتر. بعد تغيير حديث طبيعي تلاقي واحد بيرد بالـ IP الجديد والتاني لسه بالقديم، لأن كل resolver شايل الإجابة القديمة في الكاش لحد ما الـ TTL بتاعها يخلص.

عشان تشوف الـ TTL الفاضل: [[dig @8.8.8.8 yourdomain.com +noall +answer]]، والرقم بعد اسم الدومين بالثواني. والإجابة الأكيدة من الـ nameserver نفسه: [[dig yourdomain.com NS +short]] وبعدين [[dig @ns1.xxx +short yourdomain.com]]. لو الـ NS نفسه لسه بيرد بالقديم، يبقى التغيير متحفظش عند شركة الـ DNS، ومش مسألة انتظار.`,
          ref: [
            { t: R`dig(1) man page (BIND 9)`, url: "https://bind9.readthedocs.io/en/latest/manpages.html#dig-dns-lookup-utility" },
            { t: R`RFC 1035: DNS (أنواع السجلات A و MX و NS و TXT)`, url: "https://www.rfc-editor.org/rfc/rfc1035" },
            { t: R`RFC 3596: سجل AAAA لـ IPv6`, url: "https://www.rfc-editor.org/rfc/rfc3596" },
          ],
          pre: [
            "bash/ping",
            "bash/grep",
          ],
        },
        {
          cmd: "ssh -L",
          title: "SSH tunnel: اوصل لحاجة مقفولة على السيرفر",
          desc: "قاعدة البيانات على السيرفر سامعة على 127.0.0.1 ومقفولة بالفايروول، وده الصح. الـ tunnel بيفتح بورت 5433 على جهازك يوصل لـ 5432 جوه السيرفر من خلال SSH، فتقدر تفتحها بـ DBeaver أو pgAdmin على localhost:5433 من غير ما تفتح أي بورت للنت. [[-N]] من غير shell، و [[-f]] في الخلفية.",
          example: R`ssh -N -L 5433:127.0.0.1:5432 deploy@203.0.113.10
psql -h localhost -p 5433 -U postgres
ssh -f -N -L 8080:127.0.0.1:3000 deploy@203.0.113.10`,
          try: "افتح tunnel لتطبيق شغال على سيرفر التجربة على بورت 3000، وافتحه من المتصفح على localhost:8080.",
          practice: [
            { lvl: 'سريع', t: R`على السيرفر شغّل [[python3 -m http.server 3000 --bind 127.0.0.1]]، ومن جهازك [[ssh -N -L 8080:127.0.0.1:3000 user@server]]، وفي ترمنال تاني [[curl -sI http://localhost:8080 | head -1]].`, done: R`بيطبع [[HTTP/1.0 200 OK]] من جهازك، مع إن [[curl http://IP-السيرفر:3000]] من جهازك بيفشل: البورت مش مفتوح للنت، والطلب داخل من جوه الـ SSH.`, sol: R`~~~bash
# على السيرفر (10.0.0.20، يوزر deploy):
python3 -m http.server 3000 --bind 127.0.0.1
# من جهازك:
ssh -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20 &
curl -sI http://localhost:8080 | head -1
curl -sS -m 3 http://10.0.0.20:3000; echo "exit=$?"
kill %1
~~~

~~~text اتشغّل فعلًا (معمل Docker: جهازك 10.0.0.10 والسيرفر 10.0.0.20 على شبكة داخلية، ودخول بمفتاح)
$ ssh deploy@10.0.0.20 'ss -tln | grep 3000'
LISTEN 0      5          127.0.0.1:3000       0.0.0.0:*          
$ ssh -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20 &
$ curl -sI http://localhost:8080 | head -1
HTTP/1.0 200 OK
$ curl -sS -m 3 http://10.0.0.20:3000; echo "exit=$?"
curl: (7) Failed to connect to 10.0.0.20 port 3000 after 0 ms: Couldn't connect to server
exit=7
$ kill %1
~~~

**ليه كده:** أول سطر بيأكد إن السيرفر سامع على [[127.0.0.1:3000]] بس، يعني من جوه السيرفر نفسه. [[-L 8080:127.0.0.1:3000]] بيفتح 8080 على جهازك، وأي اتصال عليه بيتبعت جوه SSH، والسيرفر هو اللي بيتصل بـ [[127.0.0.1:3000]] عنده، فالبرنامج شايف الطلب جاي من جوه وبيرد [[200]]. ونفس البورت من بره مباشرة اترفض فورًا (كود 7، [[after 0 ms]]): مفيش حاجة سامعة على [[10.0.0.20:3000]]. [[-N]] من غير ترمنال على السيرفر، و [[&]] عشان الترمنال يفضل معاك، و [[kill %1]] قفل الـ tunnel.

**الغلطة الشائعة:** تكتب [[-L 8080:10.0.0.20:3000]] على أساس إنه عنوان السيرفر: العنوان التاني في [[-L]] بيتفهم **من ناحية السيرفر**، والبرنامج سامع على [[127.0.0.1]] بس، فالـ tunnel هيفتح بس الطلب هيترفض جوه.` },
            { lvl: 'تطبيق', t: R`افتح نفس الـ tunnel في الخلفية بـ [[-f -N]]، ولاقيه بـ [[ss -tlnp | grep 8080]]، واقفله بـ [[pkill -f 'L 8080:']]، واتأكد بـ [[nc -zv localhost 8080]] (درس «nc»).`, done: R`[[ss]] بيوري [[ssh]] سامع على [[127.0.0.1:8080]] (وغالبًا على [[::1]] بنفس البورت كمان)، وبعد الـ pkill الـ nc بيقول [[Connection refused]] والكود 1.`, sol: R`~~~bash
ssh -f -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20
ss -tlnp | grep 8080
pkill -f 'L 8080:'
nc -zv localhost 8080; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (نفس المعمل)
$ ssh -f -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20
$ ss -tlnp | grep 8080
LISTEN 0      128        127.0.0.1:8080       0.0.0.0:*    users:(("ssh",pid=493,fd=5))
LISTEN 0      128            [::1]:8080          [::]:*    users:(("ssh",pid=493,fd=4))
$ pkill -f 'L 8080:'
$ nc -zv localhost 8080; echo "exit=$?"
nc: connect to localhost (::1) port 8080 (tcp) failed: Connection refused
nc: connect to localhost (127.0.0.1) port 8080 (tcp) failed: Connection refused
exit=1
~~~

**ليه كده:** [[-f]] بيخلّي ssh يروح للخلفية بعد ما يتصل، فالـ prompt رجع على طول. [[ss -tlnp]] بيوري مين سامع على البورت: [[ssh]] نفسه على [[127.0.0.1:8080]] و [[[::1]:8080]] (IPv4 و IPv6 المحليين، مش على الشبكة). [[pkill -f]] بيدوّر في سطر الأمر كله، و [[L 8080:]] جزء مميز منه فمبيقفلش أي ssh تاني. وبعدها [[nc -zv]] جرّب [[localhost]] بالعنوانين واترفض في الاتنين، والكود 1.

**الغلطة الشائعة:** [[pkill ssh]] من غير [[-f]] وجزء مميز: هيقفل كل ssh عندك، ومنها الجلسة اللي انت شغال منها على السيرفر لو بتعمل كده من جوه.` },
            { lvl: 'تحدي', t: R`شغّل حاجة على 8080 عندك الأول ([[python3 -m http.server 8080]])، وبعدين افتح الـ tunnel على نفس البورت بـ [[ssh -o ExitOnForwardFailure=yes -N -L 127.0.0.1:8080:127.0.0.1:3000 user@server; echo $?]] (أول [[127.0.0.1:]] بتحدد العنوان اللي هيسمع عليه عندك).`, done: R`بيطبع [[bind [127.0.0.1]:8080: Address already in use]] و [[Could not request local forwarding.]] وبيخرج على طول والكود [[255]]. من غير [[ExitOnForwardFailure]] كان ssh هيكمّل ويفضل مفتوح من غير tunnel، وانت فاكره شغال.`, sol: R`~~~bash
python3 -m http.server 8080 &
ssh -o ExitOnForwardFailure=yes -N -L 127.0.0.1:8080:127.0.0.1:3000 deploy@10.0.0.20; echo $?
timeout 3 ssh -N -L 127.0.0.1:8080:127.0.0.1:3000 deploy@10.0.0.20; echo "exit=$?"
kill %1
~~~

~~~text اتشغّل فعلًا (نفس المعمل، وفيه python سامع على 8080 عندك)
$ ss -tln | grep 8080
LISTEN 0      5            0.0.0.0:8080       0.0.0.0:*          
$ ssh -o ExitOnForwardFailure=yes -N -L 127.0.0.1:8080:127.0.0.1:3000 deploy@10.0.0.20; echo $?
bind [127.0.0.1]:8080: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: 8080
Could not request local forwarding.
255
--- نفس الأمر من غير ExitOnForwardFailure (بنقفله بعد 3 ثواني)
$ timeout 3 ssh -N -L 127.0.0.1:8080:127.0.0.1:3000 deploy@10.0.0.20; echo "exit=$?"
bind [127.0.0.1]:8080: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: 8080
Could not request local forwarding.
exit=124
~~~

**ليه كده:** البورت 8080 محجوز لـ python ([[0.0.0.0:8080]] بيشمل [[127.0.0.1]])، فـ ssh معرفش يفتحه. مع [[ExitOnForwardFailure=yes]] ssh اعتبرها غلطة وخرج على طول بكود [[255]] (كود ssh لأي فشل عنده). من غيرها طبع نفس الرسايل **وكمّل مفتوح** من غير tunnel، ومقفلش غير لما [[timeout]] قتله بعد ٣ ثواني (كود 124). يعني في سكربت أو alias من غير الخيار ده الأمر «نجح» وانت مفيش في إيدك حاجة.

**الغلطة الشائعة:** تعتمد على إن «الأمر اشتغل من غير ما يقع» يبقى الـ tunnel شغال. الرسالة اتطبعت على stderr والأمر فضل مفتوح، فلو في الخلفية بـ [[-f]] مش هتشوفها خالص. حط [[ExitOnForwardFailure=yes]] دايمًا، أو في [[~/.ssh/config]].` },
          ],
          deep: {
            why: "قاعدة البيانات على السيرفر سامعة على 127.0.0.1 بس ومقفولة في الفايروول، وده الصح. بس انت محتاج تفتحها بـ DBeaver أو pgAdmin من جهازك، من غير ما تفتح بورت للنت.",
            how: R`الـ SSH tunnel بيعمل «ممر» جوه اتصال SSH اللي انت أصلًا فاتحه وآمن.

[[-L 5433:127.0.0.1:5432]] اقراه كده: «افتح بورت 5433 على جهازي انا. أي حاجة تتبعت عليه، ابعتها جوه SSH للسيرفر، والسيرفر يبعتها لـ 127.0.0.1:5432». والـ 127.0.0.1 هنا من ناحية السيرفر، يعني السيرفر نفسه.

النتيجة: لما DBeaver يتصل بـ localhost:5433 على جهازك، هو فعليًا بيكلّم قاعدة البيانات على السيرفر، والبيانات ماشية متشفّرة جوه SSH. ومن ناحية قاعدة البيانات، الاتصال جاي من السيرفر نفسه، فبتقبله.

واخترنا 5433 مش 5432 عشان لو عندك Postgres على جهازك أصلًا، ميتخانقوش على البورت.

و [[-N]] معناها «متفتحليش ترمنال على السيرفر، عايز الممر بس». و [[-f]] «اشتغل في الخلفية». والممر بيفضل مفتوح طول ما الأمر شغال.`,
            when: "تفتح قاعدة بيانات الإنتاج من جهازك بأداة رسومية. تجرّب تطبيق شغال على السيرفر على بورت داخلي من المتصفح عندك.",
            mistakes: R`إنك تفتح بورت قاعدة البيانات في الفايروول بدل ما تستخدم tunnel. وتنسى الـ tunnel شغال في الخلفية بـ [[-f]]، فتلاقي البورت مشغول بعدين، فاقفله بـ [[pkill -f "ssh -f -N -L"]].`
          },
          teach: R`## [[ssh -L]] بيفتح بورت على جهازك، وأي حاجة تدخله بتطلع جوه السيرفر

جهّزت شبكة Docker فيها لابتوب ([[10.0.0.10]]، يوزر ali) وسيرفر ([[10.0.0.20]]، يوزر deploy بمفتاح SSH)، والاتنين أوبونتو 24.04. على السيرفر Postgres 16.16 سامع على [[127.0.0.1:5432]] (الإعداد الافتراضي بتاعه)، وتطبيق ويب صغير على [[127.0.0.1:3000]]. (العنوان [[203.0.113.10]] في المثال للأمثلة، فاستخدمت عنوان السيرفر.)

قبل الـ tunnel، من اللابتوب:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (لابتوب lab على 10.0.0.10 كيوزر ali بمفتاح SSH، وسيرفر srv على 10.0.0.20 فيه Postgres 16 على 127.0.0.1:5432 وتطبيق على 127.0.0.1:3000)
ali@lab:~$ curl -sS -m 3 http://10.0.0.20:3000; echo "direct exit=$?"
curl: (7) Failed to connect to 10.0.0.20 port 3000 after 0 ms: Couldn't connect to server
direct exit=7
ali@lab:~$ nc -zv -w 3 10.0.0.20 5432
nc: connect to 10.0.0.20 port 5432 (tcp) failed: Connection refused
~~~

مقفولين من بره، وده الصح. ([[exit=7]] في curl يعني مقدرش يتصل، و [[Connection refused]] يعني الجهاز رد «مفيش حد سامع هنا» لأن البرامج سامعة على [[127.0.0.1]] بس.)

---

## ١. [[ssh -N -L 5433:127.0.0.1:5432 deploy@10.0.0.20]]

### نفك [[-L 5433:127.0.0.1:5432]]

~~~text
-L  5433  :  127.0.0.1  :  5432
    عندي      من ناحية السيرفر
~~~

| الحتة | معناها |
|---|---|
| [[-L]] | local forward: البورت هيتفتح على جهازي انا |
| [[5433]] | البورت اللي هيتفتح عندي |
| [[127.0.0.1]] | السيرفر يبعت لمين. ده بيتحسب **من ناحية السيرفر**، يعني السيرفر نفسه |
| [[5432]] | على أنهي بورت هناك |
| [[-N]] | No command: متفتحش شيل على السيرفر، الممر بس |
| [[deploy@10.0.0.20]] | اليوزر والسيرفر زي أي ssh |

الترمنال بيفضل ساكت. ده طبيعي: [[-N]] معناها مفيش حاجة تطبعها. عادةً بتسيبه وتفتح ترمنال تاني؛ في المعمل حطيت [[&]] في الآخر عشان يشتغل في الخلفية وأكمّل:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ & في الآخر عشان أكمّل في نفس الترمنال)
ali@lab:~$ ssh -N -L 5433:127.0.0.1:5432 deploy@10.0.0.20 &
ali@lab:~$ ss -tln | grep 5433
LISTEN 0      128        127.0.0.1:5433       0.0.0.0:*
LISTEN 0      128            [::1]:5433          [::]:*
~~~

ssh نفسه بقى سامع على 5433، على [[127.0.0.1]] و [[::1]] (الـ IPv6 بتاع localhost) بس، فمحدش من بره اللابتوب يقدر يستخدمه.

## ٢. [[psql -h localhost -p 5433 -U postgres]]

[[psql]] برنامج Postgres في الترمنال: [[-h]] host، و [[-p]] port، و [[-U]] user. سألته سؤال يوضح الحكاية:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ باسورد Postgres محفوظ في ~/.pgpass فـ psql مسألش عليه)
ali@lab:~$ psql -h localhost -p 5433 -U postgres -c "select inet_server_addr(), inet_client_addr(), version();"
 inet_server_addr | inet_client_addr |                                                                 version
------------------+------------------+------------------------------------------------------------------------------------------------------------------------------------------
 127.0.0.1        | 127.0.0.1        | PostgreSQL 16.16 (Ubuntu 16.16-0ubuntu0.24.04.1) on x86_64-pc-linux-gnu, compiled by gcc (Ubuntu 13.3.0-6ubuntu2~24.04.1) 13.3.0, 64-bit
(1 row)
~~~

Postgres شايف الاتصال جاي من [[127.0.0.1]]، يعني من السيرفر نفسه، فقبله. وهو فعلًا جاي من اللابتوب جوه SSH.

~~~text
psql  ->  localhost:5433  ->  [ SSH متشفّر ]  ->  السيرفر  ->  127.0.0.1:5432
~~~

## ٣. [[ssh -f -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20]]

نفس الفكرة للتطبيق، و [[-f]] (fork) يعني بعد ما يتصل يروح للخلفية ويرجّعلك الترمنال:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ssh -f -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20; echo "exit=$?"
exit=0
ali@lab:~$ curl -s localhost:8080
<h1>my app</h1>
~~~

ده التطبيق اللي على 3000 جوه السيرفر.

---

## الأخطاء اللي هتقابلها (جربتهم)

البورت مشغول عندك (شغّلت نفس الأمر مرتين):

~~~text اتشغّل فعلًا (نفس التشغيلة؛ نفس الأمر للمرة التانية)
ali@lab:~$ ssh -f -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20; echo "exit=$?"
bind [127.0.0.1]:8080: Address already in use
channel_setup_fwd_listener_tcpip: cannot listen to port: 8080
Could not request local forwarding.
exit=0
ali@lab:~$ pgrep -af "ssh -f -N -L 8080"
1015 ssh -f -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20
1020 ssh -f -N -L 8080:127.0.0.1:3000 deploy@10.0.0.20
~~~

ومع [[-f]] ssh كمّل في الخلفية رغم كده و exit بـ 0، و [[pgrep]] بيوري نسختين شغالين: واحدة بس اللي ماسكة البورت، والتانية ممر بايظ قاعد على الفاضي. فاتأكد إن البورت فاضي الأول ([[ss -tln | grep 8080]]).

ممر لبورت مفيش عليه حاجة في السيرفر ([[3999]]): مرة بـ [[-f]] ومرة بـ [[&]]:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ ولا حاجة سامعة على 3999 في السيرفر)
ali@lab:~$ ssh -f -N -L 8081:127.0.0.1:3999 deploy@10.0.0.20; curl -sS localhost:8081; echo "curl exit=$?"
curl: (56) Recv failure: Connection reset by peer
curl exit=56
ali@lab:~$ ssh -N -L 8082:127.0.0.1:3999 deploy@10.0.0.20 &
ali@lab:~$ curl -sS localhost:8082; echo "curl exit=$?"
channel 2: open failed: connect failed: Connection refused
curl: (56) Recv failure: Connection reset by peer
curl exit=56
ali@lab:~$ pkill -f "ssh -f -N -L"; kill %1 %2; sleep 1; ss -tln | grep -E ":(5433|8080|8081|8082) " || echo "no tunnels"
no tunnels
~~~

في الحالتين curl اتصل بالبورت اللي عندي، وبعدين الاتصال اتقفل ([[Connection reset by peer]]، exit 56)، يعني الممر نفسه شغال والمشكلة في الناحية التانية. بس سطر ssh [[channel 2: open failed: connect failed: Connection refused]] ظهر مع [[&]] بس: مع [[-f]] ssh بيبطّل يطبع رسايل زي دي بعد ما يروح الخلفية، فلو بتدوّر على سبب، شغّل الممر من غير [[-f]] الأول.

وتقفل الممر: Ctrl+C لو شغال قدامك، وللي في الخلفية [[pkill -f "ssh -f -N -L"]].

| الحرف | معناه |
|---|---|
| [[-L عندي:هدف:بورت]] | افتح بورت عندي يوصل للهدف من ناحية السيرفر |
| [[-N]] | ممر بس من غير ما يفتحلك شيل على السيرفر |
| [[-f]] | يروح الخلفية بعد الباسورد ويرجّعلك الترمنال |

> على الماك و Windows (OpenSSH اللي جوه ويندوز 10 و 11) نفس الأمر بالظبط (من الـ docs).

## الخلاصة

[[-L 5433:127.0.0.1:5432]] اقراها «بورت 5433 عندي = 5432 عند السيرفر». قاعدة البيانات تفضل مقفولة للنت، وانت توصلها كأنها على جهازك.`,
          lines: [
            R`[[-L 5433:127.0.0.1:5432]] بيفتح بورت 5433 على جهازك، وأي اتصال عليه بيتبعت جوه SSH ويطلع من السيرفر لـ [[127.0.0.1:5432]] (والـ 127.0.0.1 هنا من ناحية السيرفر، يعني Postgres اللي جواه). استخدمنا 5433 عشان لو عندك Postgres محلي على 5432 ميتخانقوش. [[-N]] ممر بس من غير شيل على السيرفر، فالترمنال هيفضل واقف: سيبه مفتوح طول ما انت محتاج الممر.`,
            R`في ترمنال تاني: [[-h localhost]] و [[-p 5433]] بيخلوا [[psql]] يتصل بالبورت اللي فتحه الممر، و [[-U postgres]] اسم يوزر الداتابيز. الاتصال بيوصل للداتابيز اللي على السيرفر وكله متشفر جوه SSH، من غير ما تفتح بورت 5432 للنت في الـ firewall.`,
            R`ممر تاني لتطبيق سامع على بورت 3000 جوه السيرفر، فتفتح [[localhost:8080]] في المتصفح عندك وتشوفه. [[-f]] بيخلي SSH يروح الخلفية بعد ما يسألك الباسورد، فترجعلك الترمنال. عشان تقفله بعدين لازم تدوّر عليه بـ [[ps]] أو [[pgrep ssh]] وتعمله [[kill]].`
          ],
          sol: R`على سيرفر التجربة اتأكد الأول إن التطبيق شغال على 3000: [[curl -I localhost:3000]] من جوه السيرفر. من جهازك: [[ssh -N -L 8080:127.0.0.1:3000 user@IP]]، والترمنال هيفضل ساكت، وده طبيعي لأن [[-N]] معناها «متفتحش شيل». افتح [[http://localhost:8080]] في المتصفح هتلاقي تطبيقك، و Ctrl+C في الترمنال بيقفل النفق.

لو المتصفح قال connection refused والترمنال طبع [[channel 2: open failed: connect failed: Connection refused]]، يبقى النفق شغال بس مفيش حاجة بتسمع على 3000 في السيرفر. ولو ssh نفسه قال [[bind: Address already in use]]، يبقى 8080 مشغول على جهازك؛ اختار بورت تاني.`,
          ref: [
            { t: R`ssh(1): -L و -N و -f`, url: "https://man.openbsd.org/ssh.1" },
            { t: R`ssh_config(5): ExitOnForwardFailure`, url: "https://man.openbsd.org/ssh_config.5" },
          ],
          pre: [
            "bash/ssh",
            "bash/127.0.0.1 و 0.0.0.0",
          ],
        },
        {
          cmd: "openssl s_client",
          title: "شهادة SSL: تبع مين وبتخلص إمتى",
          desc: R`الأمر ده بيتصل بموقعك بـ HTTPS زي المتصفح ويطبع بيانات شهادة SSL: لمين، ومين أصدرها، وبتخلص إمتى. مفيد لما حد يقولك «الموقع بيقول غير آمن»، أو عايز تتأكد إن التجديد الأوتوماتيك شغال.

هو جزئين بـ pipe. الأول [[openssl s_client -connect example.com:443]] بيتصل ويستلم الشهادة، و [[-servername]] بيقول للسيرفر انت عايز شهادة أنهي دومين (لو عليه كذا موقع)، و [[echo |]] في الأول بتخليه يقفل الاتصال على طول بدل ما يستنى، و [[2>/dev/null]] بيخفي الرسايل الكتير. التاني [[openssl x509 -noout]] بيقرا الشهادة من غير ما يطبعها كلها، و [[-subject]] و [[-issuer]] و [[-dates]] الأجزاء المهمة.

أهم سطر [[notAfter]]: تاريخ الانتهاء. ولو نسيت [[-servername]] ممكن تاخد شهادة موقع تاني على نفس السيرفر.`,
          example: "echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -subject -issuer -dates",
          try: "اعرف شهادة موقعك بتخلص إمتى، ومين اللي مصدرها.",
          practice: [
            { lvl: 'سريع', t: R`شغّل أمر الدرس على [[example.com]].`, done: R`٤ سطور: [[subject=]] و [[issuer=]] و [[notBefore=]] و [[notAfter=]]. تاريخ [[notAfter]] هو آخر يوم الشهادة شغالة.`, sol: R`~~~bash
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -subject -issuer -dates
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، OpenSSL 3.0)
$ echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -subject -issuer -dates
subject=CN = example.com
issuer=C = US, O = SSL Corporation, CN = Cloudflare TLS Issuing ECC CA 3
notBefore=Nov 24 23:48:34 2026 GMT
notAfter=Feb 22 23:53:08 2027 GMT
~~~

**ليه كده:** [[s_client]] بيعمل اتصال TLS زي المتصفح وبيطبع الشهادة اللي السيرفر بعتها. [[echo |]] بيبعتله سطر فاضي فيقفل الاتصال بدل ما يستنى تكتب. [[-servername]] بيقول للسيرفر انت عايز أنهي موقع (SNI)، لأن سيرفر واحد ممكن يشيل شهادات مواقع كتير. [[2>/dev/null]] بيخفي رسايل الاتصال. و [[openssl x509]] بيقرا الشهادة من الـ pipe: [[subject]] الشهادة لمين، و [[issuer]] مين اللي مضاها (الـ CA)، و [[notBefore]] و [[notAfter]] الفترة اللي هي صالحة فيها، بتوقيت GMT.

**الغلطة الشائعة:** تنسى [[-servername]] على سيرفر شايل كذا موقع (زي Cloudflare): ممكن ياخد شهادة افتراضية لموقع تاني أو الاتصال يفشل، فتفتكر الشهادة غلط وهي سليمة.` },
            { lvl: 'تطبيق', t: R`اسأل «الشهادة هتخلص خلال ٣٠ يوم؟» من غير ما تحسب تواريخ: نفس أمر الدرس بس آخره [[openssl x509 -noout -checkend 2592000; echo $?]] (2592000 ثانية = ٣٠ يوم).`, done: R`لو قدامها أكتر من ٣٠ يوم بيطبع [[Certificate will not expire]] والكود 0، ولو أقل [[Certificate will expire]] والكود 1. الكود ده اللي هتستخدمه في سكربت مراقبة.`, sol: R`~~~bash
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -checkend 2592000; echo $?
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -checkend 31536000; echo $?
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -checkend 2592000; echo $?
Certificate will not expire
0
$ echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -checkend 31536000; echo $?
Certificate will expire
1
~~~

**ليه كده:** [[-checkend N]] بيسأل «الشهادة هتكون خلصت بعد N ثانية من دلوقتي؟». الشهادة دي آخرها ٢٢ فبراير وقدامها أكتر من ٣٠ يوم، فطبع [[will not expire]] والكود 0. السطر التاني بسنة ([[31536000]] ثانية) عشان نشوف الحالة التانية: السنة أطول من الباقي، فطبع [[will expire]] والكود 1. الكود هو اللي السكربت هيعتمد عليه، مش النص.

**الغلطة الشائعة:** تحسب الأيام بإيدك من نص [[notAfter]] بـ [[date -d]]: الصيغة والمنطقة الزمنية بيلخبطوا. [[-checkend]] بيعمل الحساب ويدّيك كود جاهز لـ [[if]].` },
            { lvl: 'تحدي', t: R`قارن موقع شهادته سليمة بموقع شهادته منتهية عمدًا: [[echo | openssl s_client -connect expired.badssl.com:443 -servername expired.badssl.com 2>/dev/null | grep 'Verify return code']]، وبعدين نفس الأمر على [[example.com]].`, done: R`[[expired.badssl.com]] بيطبع [[Verify return code: 10 (certificate has expired)]]، و [[example.com]] بيطبع [[Verify return code: 0 (ok)]]. ده نفس الفحص اللي المتصفح بيعمله قبل ما يقول «غير آمن».`, sol: R`~~~bash
echo | openssl s_client -connect expired.badssl.com:443 -servername expired.badssl.com 2>/dev/null | grep 'Verify return code'
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | grep 'Verify return code'
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ echo | openssl s_client -connect expired.badssl.com:443 -servername expired.badssl.com 2>/dev/null | grep 'Verify return code'
    Verify return code: 10 (certificate has expired)
$ echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | grep 'Verify return code'
Verify return code: 0 (ok)
~~~

**ليه كده:** [[s_client]] بيتحقق من الشهادة بنفس شهادات الـ CA اللي في الجهاز ([[ca-certificates]])، وبيكتب النتيجة في سطر [[Verify return code]]. [[0 (ok)]] معناها السلسلة سليمة والتاريخ صالح والـ CA معروف. [[10 (certificate has expired)]] معناها الشهادة خلصت: [[badssl.com]] موقع معمول للتجارب ده، وشهادته منتهية عن قصد. السطر الأول مزاح بمسافات لأن s_client بيطبعه جوه جزء تاني من التقرير في الحالة دي، و [[grep]] بيلاقيه في الحالتين.

**الغلطة الشائعة:** تعتمد على كود خروج [[s_client]] نفسه: بيرجّع 0 حتى لو الشهادة منتهية (الاتصال نفسه نجح). الحكم من سطر [[Verify return code]]، أو [[-verify_return_error]] لو عايز الأمر يفشل:

~~~text اتشغّل فعلًا (نفس الـ container)
$ echo | openssl s_client -connect expired.badssl.com:443 -servername expired.badssl.com > /dev/null 2>&1; echo "exit=$?"
exit=0
$ echo | openssl s_client -verify_return_error -connect expired.badssl.com:443 -servername expired.badssl.com > /dev/null 2>&1; echo "exit=$?"
exit=1
~~~` },
          ],
          deep: {
            why: "حد بيقولك إن الموقع بيطلع «Your connection is not private»، أو عايز تعرف شهادة SSL بتخلص إمتى قبل ما تخلص فعلًا وتوقّع الموقع.",
            how: R`الأمر ده من جزئين متوصلين بـ pipe.

الأول [[openssl s_client]] بيعمل اتصال HTTPS بالسيرفر زي المتصفح، ويستقبل الشهادة. و [[-servername]] مهمة: السيرفر الواحد ممكن يبقى عليه شهادات لمواقع كتير، فلازم تقوله انت عايز شهادة أنهي دومين (دي اسمها SNI). و [[echo |]] في الأول بتبعتله «سطر فاضي» فيقفل الاتصال على طول بدل ما يستنى. و [[2>/dev/null]] بتخفي الرسايل الكتير.

التاني [[openssl x509]] بيقرا الشهادة ويطبع الأجزاء المهمة: [[-subject]] الشهادة لأنهي دومين، و [[-issuer]] مين اللي مصدرها (زي Let's Encrypt)، و [[-dates]] بتبدأ إمتى وبتخلص إمتى ([[notAfter]]).`,
            when: "تتأكد إن التجديد الأوتوماتيك شغال فعلًا (التاريخ بيتغير). تشخّص خطأ شهادة: هل الشهادة للدومين الصح؟ ولا خلصت؟",
            mistakes: "نسيان [[-servername]]، فتجيلك شهادة موقع تاني على نفس السيرفر وتتلخبط."
          },
          teach: R`## أمرين بـ pipe: الأول يجيب الشهادة من السيرفر، والتاني يقراها

اتشغّل على container أوبونتو 24.04 (OpenSSL 3) على [[example.com]] الحقيقي. الأمر كله سطر واحد:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04، OpenSSL 3.0.13، كيوزر ali، على example.com الحقيقي يوم 24 ديسمبر 2026)
ali@lab:~$ openssl version
OpenSSL 3.0.13 30 Jan 2024 (Library: OpenSSL 3.0.13 30 Jan 2024)
ali@lab:~$ echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -subject -issuer -dates
subject=CN = example.com
issuer=C = US, O = SSL Corporation, CN = Cloudflare TLS Issuing ECC CA 3
notBefore=Nov 24 23:48:34 2026 GMT
notAfter=Feb 22 23:53:08 2027 GMT
~~~

هنفكه بترتيب التنفيذ.

---

## ١. [[openssl s_client -connect example.com:443]]

[[openssl]] برنامج فيه أدوات كتير، و [[s_client]] واحدة منهم: «client لـ SSL/TLS». [[-connect]] اتصل بالعنوان والبورت ده (443 = HTTPS). بيعمل نفس الـ handshake بتاع المتصفح وبيستلم الشهادة.

## ٢. [[-servername example.com]]

السيرفر الواحد ممكن عليه مواقع كتير، وكل موقع شهادته. [[-servername]] بيبعت اسم الموقع في أول الاتصال (اسمها SNI) عشان السيرفر يختار الشهادة الصح.

## ٣. [[echo |]]

s_client بعد ما يتصل بيستنى تكتب حاجة تبعتها. [[echo]] بيبعت سطر فاضي وبعده نهاية المدخل، فالاتصال يتقفل على طول.

## ٤. [[2>/dev/null]]

s_client بيطبع تفاصيل التحقق على الـ stderr (القناة رقم 2). نشوفها من غير ما نخفيها:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ 2>&1 >/dev/null = الـ stderr على الشاشة والـ stdout يترمي)
ali@lab:~$ echo | openssl s_client -connect example.com:443 -servername example.com 2>&1 >/dev/null
depth=3 C = US, O = SSL Corporation, CN = SSL.com TLS ECC Root CA 2022
verify return:1
depth=2 C = US, O = SSL Corporation, CN = SSL.com TLS Transit ECC CA R2
verify return:1
depth=1 C = US, O = SSL Corporation, CN = Cloudflare TLS Issuing ECC CA 3
verify return:1
depth=0 CN = example.com
verify return:1
DONE
~~~

دي سلسلة الثقة: depth 3 هو الـ root اللي جهازك بيثق فيه، وكل واحد مضى على اللي تحته لحد depth 0 شهادة الموقع نفسه. و [[verify return:1]] يعني الحلقة دي تمام، و [[DONE]] يعني الاتصال اتقفل بعد ما [[echo]] خلص. و [[/dev/null]] مكان بيرمي أي حاجة تتكتب فيه، فـ [[2>/dev/null]] بيرمي الكلام ده.

واللي على الـ stdout (القناة 1) أول سطوره:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | head
CONNECTED(00000003)
---
Certificate chain
 0 s:CN = example.com
   i:C = US, O = SSL Corporation, CN = Cloudflare TLS Issuing ECC CA 3
   a:PKEY: id-ecPublicKey, 256 (bit); sigalg: ecdsa-with-SHA256
   v:NotBefore: Nov 24 23:48:34 2026 GMT; NotAfter: Feb 22 23:53:08 2027 GMT
 1 s:C = US, O = SSL Corporation, CN = Cloudflare TLS Issuing ECC CA 3
   i:C = US, O = SSL Corporation, CN = SSL.com TLS Transit ECC CA R2
   a:PKEY: id-ecPublicKey, 256 (bit); sigalg: ecdsa-with-SHA384
ali@lab:~$ echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | grep -c "BEGIN CERTIFICATE"
1
~~~

[[s:]] subject (لمين)، و [[i:]] issuer (مين مضى)، و [[a:]] نوع المفتاح والتوقيع، و [[v:]] الصلاحية. ونزولًا في الناتج فيه الشهادة نفسها (واحدة بس، [[grep -c]] عدّها) بين [[-----BEGIN CERTIFICATE-----]] و [[-----END CERTIFICATE-----]].

## ٥. [[| openssl x509 -noout -subject -issuer -dates]]

[[x509]] اسم صيغة الشهادات. البرنامج بيدوّر في اللي جايله على أول [[BEGIN CERTIFICATE]] ويقراها:

| الحتة | بيطبع |
|---|---|
| [[-noout]] | متطبعش الشهادة نفسها (الكلام المشفّر) |
| [[-subject]] | [[CN = example.com]]: CN = common name، الدومين |
| [[-issuer]] | مين أصدرها: هنا Cloudflare عن طريق SSL.com |
| [[-dates]] | [[notBefore]] بتبدأ إمتى و [[notAfter]] بتخلص إمتى |

الشهادة دي مدتها من 24 نوفمبر 2026 لـ 22 فبراير 2027: ٩٠ يوم تقريبًا، وده شائع في الشهادات الأوتوماتيك. والتواريخ بتوقيت [[GMT]]، فقارنها بـ [[date -u]] مش بساعة جهازك.

---

## لو حاجة غلط

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo | openssl s_client -connect nosuch.invalid:443 2>&1 | head -3
4057CCFBBC730000:error:10080002:BIO routines:BIO_lookup_ex:system lib:../crypto/bio/bio_addr.c:738:Temporary failure in name resolution
connect:errno=11
ali@lab:~$ echo | openssl s_client -connect nosuch.invalid:443 2>/dev/null | openssl x509 -noout -dates; echo "exit=$?"
Could not read certificate from <stdin>
Unable to load certificate
exit=1
~~~

[[BIO_lookup_ex]] و [[name resolution]] = الاسم متحوّلش لـ IP، فمفيش اتصال أصلًا ([[.invalid]] امتداد محجوز عمره ما يبقى دومين حقيقي). ولو خبّيت ده بـ [[2>/dev/null]]، اللي بيظهر من x509 هو [[Could not read certificate from <stdin>]] و [[Unable to load certificate]] و exit 1: يعني مفيش شهادة وصلت، بس مش بيقولك ليه. شيل [[2>/dev/null]] عشان تعرف السبب.

> على الماك [[openssl]] الموجود هو LibreSSL، والأوامر دي شغالة بيه (من الـ docs). ولو اتعرضت حاجة غريبة، [[brew install openssl]].

## الخلاصة

الأول يجيب الشهادة، والتاني يطبع منها ٣ حاجات. أهم سطر [[notAfter]]، ومتنساش [[-servername]].`,
          lines: [
            R`[[s_client -connect example.com:443]] بيعمل اتصال TLS زي المتصفح ويجيب الشهادة، و [[-servername]] بيبعت اسم الموقع (SNI) عشان لو السيرفر شايل كذا موقع على نفس الـ IP يدّيك شهادة الموقع الصح. الـ [[echo]] في الأول بيبعت مدخل فاضي فالاتصال يتقفل على طول بدل ما يستنى تكتب. [[2>/dev/null]] بيرمي رسايل التشخيص اللي على stderr. والـ pipe بيبعت الشهادة لـ [[openssl x509]]: [[-noout]] متطبعش الشهادة المشفرة نفسها، و [[-subject]] الموقع اللي هي ليه، و [[-issuer]] مين أصدرها (زي Let's Encrypt)، و [[-dates]] بتبدأ امتى وبتخلص امتى ([[notAfter]] ده اللي يهمك عشان متخلصش من غير ما تاخد بالك).`
          ],
          sol: R`الأمر بيطبع 4 سطور: [[subject=CN = example.com]] (الدومين اللي الشهادة معمولة له)، و [[issuer=...]] زي [[O = Let's Encrypt]] (مين اللي مصدرها)، و [[notBefore=]] و [[notAfter=Dec 21 12:00:00 2026 GMT]]، وده تاريخ الانتهاء. شهادات Let's Encrypt مدتها قصيرة (90 يوم أو أقل)، فلو فاضل على الانتهاء أقل من 30 يوم، غالبًا التجديد التلقائي مش شغال.

لو الـ issuer طلع اسم شركة أو proxy مش متوقع، يبقى فيه حاجة في الشبكة بتفتح الـ TLS وتقفله (شبكة شغل مثلًا)، جرّب من جهاز أو شبكة تانية. ولو مطلعش حاجة خالص، شيل [[2>/dev/null]] وشوف الـ error؛ غالبًا الدومين غلط أو بورت 443 مقفول. ومتنساش [[-servername]]، من غيرها ممكن تاخد شهادة موقع تاني على نفس السيرفر.`,
          ref: [
            { t: R`openssl-s_client(1)`, url: "https://docs.openssl.org/3.0/man1/openssl-s_client/" },
            { t: R`openssl-x509(1): -checkend و -dates`, url: "https://docs.openssl.org/3.0/man1/openssl-x509/" },
            { t: R`badssl.com: مواقع بشهادات غلط للتجربة`, url: "https://badssl.com/" },
          ],
          pre: [
            "bash/curl",
          ],
        },
        {
          cmd: "nmap",
          title: "إيه البورتات المفتوحة على سيرفرك",
          desc: "بيعمل scan للبورتات من بره، يعني بيوريك سيرفرك زي ما أي حد على النت شايفه. استخدمه على سيرفراتك انت بس: عمل scan لسيرفرات مش بتاعتك من غير إذن ممكن يبقى مخالف للقانون ولشروط شركة الاستضافة. [[-sV]] بيحاول يعرف البرنامج ونسخته.",
          example: R`sudo apt install -y nmap
nmap 203.0.113.10
nmap -p 1-65535 203.0.113.10
nmap -sV -p 22,80,443 203.0.113.10`,
          try: "من جهازك اعمل scan لسيرفر التجربة قبل ufw وبعده، وقارن.",
          practice: [
            { lvl: 'سريع', t: R`شغّل [[python3 -m http.server 8000 &]] وبعدين [[nmap -p 8000,8001 127.0.0.1]].`, done: R`سطر [[8000/tcp open]] وسطر [[8001/tcp closed]]. closed معناها الجهاز رد «مفيش حد هنا»، مش إن فايروول قفله.`, sol: R`~~~bash
python3 -m http.server 8000 &
nmap -p 8000,8001 127.0.0.1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، nmap 7.94)
$ nmap -p 8000,8001 127.0.0.1
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-23 20:01 UTC
Nmap scan report for localhost (127.0.0.1)
Host is up (0.00025s latency).

PORT     STATE  SERVICE
8000/tcp open   http-alt
8001/tcp closed vcom-tunnel

Nmap done: 1 IP address (1 host up) scanned in 0.02 seconds
~~~

**ليه كده:** [[-p 8000,8001]] بيحدد البورتات بدل الألف بورت الافتراضيين. [[open]] يعني فيه برنامج قبل الاتصال (python). [[closed]] يعني الجهاز رد فورًا «مفيش حد هنا» (TCP RST). عمود [[SERVICE]] مجرد تخمين من جدول أسماء البورتات المشهورة ([[/usr/share/nmap/nmap-services]])، مش البرنامج الحقيقي: 8001 مفيهوش حاجة أصلًا واسمه طلع [[vcom-tunnel]].

**الغلطة الشائعة:** تصدّق عمود [[SERVICE]] على إنه اللي شغال. ده اسم البورت في جدول؛ البرنامج الحقيقي بيبان بـ [[-sV]] (التمرين الجاي).` },
            { lvl: 'تطبيق', t: R`اعرف البرنامج اللي ورا البورت: [[nmap -sV -p 8000 127.0.0.1]].`, done: R`عمود [[VERSION]] فيه [[SimpleHTTPServer]] ورقم نسخة Python. ده نفس اللي أي حد بيعمل scan لسيرفرك هيشوفه، وعشان كده [[-sV]] بيوريك إنت بتعلن عن إيه.`, sol: R`~~~bash
nmap -sV -p 8000 127.0.0.1
~~~

~~~text اتشغّل فعلًا (نفس الـ container والسيرفر لسه شغال)
$ nmap -sV -p 8000 127.0.0.1
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-23 20:01 UTC
Nmap scan report for localhost (127.0.0.1)
Host is up (0.00020s latency).

PORT     STATE SERVICE VERSION
8000/tcp open  http    SimpleHTTPServer 0.6 (Python 3.12.3)

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 6.32 seconds
~~~

**ليه كده:** [[-sV]] بيتكلم مع البرنامج نفسه (بيبعت طلبات تجريبية ويقرا الرد، هنا الـ header [[Server: SimpleHTTP/0.6 Python/3.12.3]])، فعرف إنه HTTP وعرف البرنامج ونسخة Python بالظبط. عشان كده خد ٦ ثواني بدل جزء من الثانية. و [[SERVICE]] بقى [[http]] الحقيقي بدل [[http-alt]] بتاع الجدول.

**الغلطة الشائعة:** تسيب السيرفر بتاعك يعلن عن نسخته بالظبط: أي حد بيعمل [[-sV]] بيعرف النسخة ويدوّر على ثغراتها. في nginx مثلًا [[server_tokens off;]] بيشيل الرقم.` },
            { lvl: 'تحدي', t: R`اعمل شبكة docker بتاعتك ([[docker network create scanlab]]) وكونتينرين عليها. في الأول شغّل سيرفر على [[0.0.0.0:8000]] وسيرفر على [[127.0.0.1:9000]]، ومن التاني [[nmap -p 8000,9000 اسم-الأول]]. وفي الآخر امسح الكونتينرات والشبكة.`, done: R`8000 [[open]] و 9000 [[closed]]، مع إن الاتنين شغالين لو سألت من جوه الكونتينر الأول بـ [[ss -tln]]. ده درس «127.0.0.1 و 0.0.0.0» شايفه من بره.`, sol: R`~~~bash
docker network create scanlab > /dev/null
# --mac-address اختياري: بيحدد MAC مخترع بدل اللي Docker بيولّده
docker run -d --name scan1 --network scanlab --mac-address 02:00:00:00:00:31 bash-lab-net bash -c "python3 -m http.server 8000 --bind 0.0.0.0 & python3 -m http.server 9000 --bind 127.0.0.1 & wait" > /dev/null
docker exec scan1 ss -tln | grep -E "8000|9000"
docker run --rm --network scanlab bash-lab-net nmap -p 8000,9000 scan1
docker rm -f scan1 > /dev/null; docker network rm scanlab
~~~

~~~text اتشغّل فعلًا (Docker Desktop على ويندوز من Git Bash؛ bash-lab-net صورة أوبونتو 24.04 فيها python3 و nmap، والـ MAC متحدد بـ --mac-address عشان ميظهرش عنوان حقيقي)
$ docker network create scanlab > /dev/null
$ docker run -d --name scan1 --network scanlab --mac-address 02:00:00:00:00:31 bash-lab-net bash -c "python3 -m http.server 8000 --bind 0.0.0.0 & python3 -m http.server 9000 --bind 127.0.0.1 & wait" > /dev/null
$ docker exec scan1 ss -tln | grep -E "8000|9000"
LISTEN 0      5            0.0.0.0:8000       0.0.0.0:*          
LISTEN 0      5          127.0.0.1:9000       0.0.0.0:*          
$ docker run --rm --network scanlab bash-lab-net nmap -p 8000,9000 scan1
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-23 20:09 UTC
Nmap scan report for scan1 (172.20.0.2)
Host is up (0.000066s latency).
rDNS record for 172.20.0.2: scan1.scanlab

PORT     STATE  SERVICE
8000/tcp open   http-alt
9000/tcp closed cslistener
MAC Address: 02:00:00:00:00:31 (Unknown)

Nmap done: 1 IP address (1 host up) scanned in 0.13 seconds
$ docker rm -f scan1 > /dev/null; docker network rm scanlab
scanlab
~~~

**ليه كده:** الاتنين شغالين جوه [[scan1]] زي ما [[ss]] بيوري، بس [[9000]] سامع على [[127.0.0.1]] بس، فمن container تاني على نفس الشبكة طلع [[closed]]: الـ kernel بتاع [[scan1]] رفض الاتصال اللي جاي على كارت الشبكة. و [[8000]] على [[0.0.0.0]] فبان [[open]]. Docker بيدّي كل container على شبكة بتاعتك DNS باسمه، فـ [[nmap scan1]] اشتغل بالاسم، و nmap طبع عنوان الـ MAC لأنه على نفس الشبكة.

**الغلطة الشائعة:** تعمل scan لجهاز أو سيرفر مش بتاعك عشان «تجرّب». ده ممكن يتحسب هجوم، وشركات السيرفرات بتقفل الحسابات بسببه. جرّب على containers بتاعتك زي هنا، أو على [[scanme.nmap.org]] اللي nmap نفسهم سامحين بيه.` },
          ],
          mac: ["diff", "[[brew install nmap]]."],
          deep: {
            why: "عايز تشوف سيرفرك زي ما المهاجم شايفه من بره: إيه البورتات المفتوحة فعلًا؟ ممكن تكون فاكر إن الفايروول قافل حاجة وهي مفتوحة.",
            how: R`[[nmap]] بيجرّب يتصل بكل بورت ويسجّل النتيجة. افتراضيًا بيجرّب أشهر ١٠٠٠ بورت بس. [[-p 1-65535]] بيجرّب كلهم، وده بياخد وقت أكتر.

والنتيجة لكل بورت: [[open]] فيه برنامج بيرد، و [[closed]] الجهاز رد إن مفيش حد هنا، و [[filtered]] مفيش رد خالص، غالبًا فايروول بيرمي الطلب.

و [[-sV]] بيروح أبعد: بيحاول يعرف البرنامج اللي على البورت ونسخته. ومن هنا خطورة النسخ القديمة: المهاجم بيعرف انت شغال بنسخة إيه، ويدوّر على ثغراتها.

ومهم: شغّله من جهازك مش من السيرفر نفسه. لو شغّلته على السيرفر على نفسه، هتعدّي من الفايروول ومش هتشوف الصورة الحقيقية.

والأهم: على سيرفراتك انت بس. عمل scan لأجهزة مش بتاعتك من غير إذن ممكن يبقى مخالف للقانون ولشروط شركة الاستضافة.`,
            when: "بعد ما تجهّز أي سيرفر: المفروض تلاقي 22 و 80 و 443 بس. وبعد أي تغيير في Docker أو الفايروول.",
            mistakes: "تشغيله من السيرفر نفسه. وتشغيله على أي حاجة مش ملكك."
          },
          teach: R`## [[nmap]] بيخبّط على البورتات من بره ويقولك مين رد

اتشغّل nmap 7.94 من container لابتوب ([[10.0.0.10]]) على container سيرفر بتاعي، على شبكة Docker عملتها للتجربة ([[10.0.0.20]] بدل [[203.0.113.10]]). على السيرفر: SSH على 22، وسيرفر ويب على 80، وبرنامج على 8123 سامع على [[0.0.0.0]]، و Postgres على 5432 وتطبيق على 3000 سامعين على [[127.0.0.1]] بس ([[ss -tln]] على السيرفر في أول الناتج تحت بيوري ده).

---

## ١. [[sudo apt install -y nmap]]

## ٢. [[nmap 10.0.0.20]]

من غير أي flags بيجرّب أشهر ١٠٠٠ بورت. جربته مرة كيوزر عادي ومرة بـ [[sudo]]، لأن الفرق بيبان:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (لابتوب lab على 10.0.0.10 كيوزر ali، بيفحص سيرفر srv على 10.0.0.20 على نفس الشبكة؛ MAC السيرفر من عندنا)
ali@lab:~$ nmap --version | head -1
Nmap version 7.94SVN ( https://nmap.org )
root@srv:~# ss -tln | grep -v 127.0.0.11
State  Recv-Q Send-Q Local Address:Port  Peer Address:PortProcess
LISTEN 0      200        127.0.0.1:5432       0.0.0.0:*
LISTEN 0      5            0.0.0.0:80         0.0.0.0:*
LISTEN 0      128          0.0.0.0:22         0.0.0.0:*
LISTEN 0      1            0.0.0.0:8123       0.0.0.0:*
LISTEN 0      5          127.0.0.1:3000       0.0.0.0:*
LISTEN 0      128             [::]:22            [::]:*
LISTEN 0      200            [::1]:5432          [::]:*
ali@lab:~$ nmap 10.0.0.20
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-24 04:43 UTC
Nmap scan report for bl-srv.bl-a (10.0.0.20)
Host is up (0.00027s latency).
Not shown: 998 closed tcp ports (conn-refused)
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http

Nmap done: 1 IP address (1 host up) scanned in 0.07 seconds
ali@lab:~$ sudo nmap 10.0.0.20
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-24 04:43 UTC
Nmap scan report for bl-srv.bl-a (10.0.0.20)
Host is up (0.000018s latency).
Not shown: 998 closed tcp ports (reset)
PORT   STATE SERVICE
22/tcp open  ssh
80/tcp open  http
MAC Address: 02:00:00:00:00:20 (Unknown)

Nmap done: 1 IP address (1 host up) scanned in 0.19 seconds
~~~

| السطر | معناه |
|---|---|
| [[Host is up]] | الجهاز موجود ورد |
| [[Not shown: 998 closed]] | ٩٩٨ بورت مقفولين ومش هيعرضهم |
| [[(reset)]] و [[(conn-refused)]] | عرف إنهم مقفولين لأن الجهاز رد «مفيش حد». من غير sudo nmap بيفتح اتصال كامل بالطريقة العادية ([[conn-refused]])، ومع sudo بيبعت أول packet بس ويقرا الرد ([[reset]]) من غير ما يكمّل الاتصال (SYN scan، من الـ docs بتاعة nmap) |
| [[PORT]] | رقم البورت والبروتوكول، زي [[22/tcp]] |
| [[STATE]] | الحالة: [[open]] فيه برنامج سامع، [[closed]] مفيش، [[filtered]] firewall بيرمي الباكتات |
| [[SERVICE]] | اسم البورت المشهور، مش البرنامج الفعلي |
| [[MAC Address]] | بيظهر بس لو الجهاز على نفس شبكتك ومع [[sudo]] (كيوزر عادي مظهرش) |

5432 و 3000 مظهروش أصلًا، لأنهم على [[127.0.0.1]]: من بره كأنهم مش موجودين. و 8123 مظهرش لأنه مش من أشهر ١٠٠٠. ومن هنا ورايح شغّلت كل الفحوصات بـ [[sudo]] زي آخر واحد فوق، فهتلاقي [[sudo nmap]] في الناتج.

## ٣. [[nmap -p 1-65535 10.0.0.20]]

[[-p]] (ports) البورتات دي، و [[1-65535]] كلهم (أعلى رقم بورت ممكن). وتختصرها [[-p-]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo nmap -p- 10.0.0.20
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-24 04:43 UTC
Nmap scan report for bl-srv.bl-a (10.0.0.20)
Host is up (0.000019s latency).
Not shown: 65532 closed tcp ports (reset)
PORT     STATE SERVICE
22/tcp   open  ssh
80/tcp   open  http
8123/tcp open  polipo
MAC Address: 02:00:00:00:00:20 (Unknown)

Nmap done: 1 IP address (1 host up) scanned in 1.77 seconds
~~~

8123 ظهر. و [[polipo]] مجرد اسم برنامج قديم كان بيستخدم الرقم ده، مش اللي شغال فعلًا. الوقت هنا [[1.77 seconds]] لأن الجهاز جنبي؛ على النت بيبقى دقايق.

## ٤. [[nmap -sV -p 22,80,443 10.0.0.20]]

[[-sV]] (service version) بيكلّم البرنامج ويحاول يعرف اسمه ونسخته. و [[-p 22,80,443]] لستة بفواصل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ sudo nmap -sV -p 22,80,443 10.0.0.20
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-24 04:43 UTC
Nmap scan report for bl-srv.bl-a (10.0.0.20)
Host is up (0.000047s latency).

PORT    STATE  SERVICE VERSION
22/tcp  open   ssh     OpenSSH 9.6p1 Ubuntu 3ubuntu13.20 (Ubuntu Linux; protocol 2.0)
80/tcp  open   http    SimpleHTTPServer 0.6 (Python 3.12.3)
443/tcp closed https
MAC Address: 02:00:00:00:00:20 (Unknown)
Service Info: OS: Linux; CPE: cpe:/o:linux:linux_kernel

Service detection performed. Please report any incorrect results at https://nmap.org/submit/ .
Nmap done: 1 IP address (1 host up) scanned in 6.31 seconds
~~~

عمود [[VERSION]] بيكشف النسخة بالظبط، ومنها نسخة أوبونتو. ده اللي أي حد على النت يقدر يشوفه.

---

## الحالة التالتة: [[filtered]]

حطيت على السيرفر قاعدة فايروول بترمي أي حاجة لـ 8123 ([[-j DROP]]، درس nft بيشرح الفكرة)، وفحصت ٣ بورتات، وشلت القاعدة بعدها:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ القاعدة اتحطت على srv كـ root، واتشالت في الآخر)
root@srv:~# iptables -A INPUT -p tcp --dport 8123 -j DROP; iptables -L INPUT -n
Chain INPUT (policy ACCEPT)
target     prot opt source               destination
DROP       6    --  0.0.0.0/0            0.0.0.0/0            tcp dpt:8123
ali@lab:~$ sudo nmap -p 22,443,8123 10.0.0.20
Starting Nmap 7.94SVN ( https://nmap.org ) at 2026-12-24 04:43 UTC
Nmap scan report for bl-srv.bl-a (10.0.0.20)
Host is up (0.000084s latency).

PORT     STATE    SERVICE
22/tcp   open     ssh
443/tcp  closed   https
8123/tcp filtered polipo
MAC Address: 02:00:00:00:00:20 (Unknown)

Nmap done: 1 IP address (1 host up) scanned in 1.36 seconds
root@srv:~# iptables -D INPUT -p tcp --dport 8123 -j DROP; iptables -L INPUT -n | tail -n +3 | wc -l
0
~~~

| الحالة | الجهاز عمل إيه | معناها |
|---|---|---|
| [[open]] | رد وقبل الاتصال | فيه برنامج |
| [[closed]] | رد بـ «لأ» فورًا | مفيش برنامج، ومفيش فايروول قافله |
| [[filtered]] | مردش خالص | فايروول بيرمي |

> على الماك [[brew install nmap]] ونفس الأوامر (من الـ docs). وافحص أجهزتك انت بس.

## الخلاصة

[[nmap IP]] أشهر ١٠٠٠، و [[-p-]] الكل، و [[-sV]] النسخ. شغّله من بره السيرفر، والمفروض متلاقيش غير 22 و 80 و 443.`,
          lines: [
            R`[[nmap]] مش متسطب افتراضيًا. [[-y]] بيوافق على التسطيب من غير ما يسأل. وافحص بيه سيرفراتك انت بس: فحص أجهزة ناس تانية ممكن يتعتبر هجوم ويخالف شروط شركة الاستضافة.`,
            R`من غير أي options، [[nmap]] بيفحص أشهر ١٠٠٠ بورت TCP ويطبع البورتات وحالتها، ويخبّي الحالة المتكررة كتير (عادةً [[closed]]): [[open]] يعني فيه برنامج سامع وأي حد على النت يوصله، و [[filtered]] يعني firewall بيرمي الباكتات. الهدف إنك تتأكد إن مفيش حاجة فاتحة غير اللي انت قاصده، زي داتابيز نسيتها مفتوحة.`,
            R`[[-p 1-65535]] بيفحص كل البورتات الممكنة مش الأشهر بس، فبيلاقي حاجات على بورتات غريبة زي سيرفر تجربة على 8081 نسيته شغال. بياخد وقت أطول بكتير، فاستخدمه لما الفحص العادي ميكفيش.`,
            R`[[-p 22,80,443]] بيحدد البورتات دي بس، و [[-sV]] (service version) بيكلّم البرنامج اللي على كل بورت عشان يعرف هو إيه ونسخته (زي OpenSSH ونسخته بدل اسم [[ssh]] بس). مفيد تعرف لو فيه نسخة قديمة مكشوفة للنت محتاجة تحديث.`
          ],
          sol: R`قبل ufw، [[nmap IP]] بيطلّع جدول [[PORT STATE SERVICE]] زي [[22/tcp open ssh]] و [[80/tcp open http]] و [[443/tcp open https]]، ولو فيه [[5432/tcp open postgresql]] أو [[3000/tcp open]] يبقى دي حاجات مكشوفة للنت. بعد [[sudo ufw default deny incoming]] و [[sudo ufw allow 22,80,443/tcp]] و [[sudo ufw enable]]، نفس الـ scan هيطلّع التلاتة دول بس، والباقي [[filtered]] أو مش هيظهر.

[[nmap IP]] بيفحص أشهر 1000 بورت بس، فبورت زي 8123 ممكن يفوته؛ استخدم [[-p-]] للكل. ولو بورت منشور من Docker لسه ظاهر open بعد ufw، ده مش غلط في الـ scan: Docker بيكتب قواعد iptables بتعدّي ufw. وافحص سيرفراتك انت بس.`,
          ref: [
            { t: R`nmap(1) Reference Guide`, url: "https://nmap.org/book/man.html" },
            { t: R`Nmap: Port Scanning Basics (open و closed و filtered)`, url: "https://nmap.org/book/man-port-scanning-basics.html" },
            { t: R`Nmap: Service and Version Detection (-sV)`, url: "https://nmap.org/book/man-version-detection.html" },
          ],
          pre: [
            "bash/127.0.0.1 و 0.0.0.0",
            "bash/ss / lsof",
          ],
        },
        {
          cmd: "tcpdump",
          title: "شوف الـ packets نفسها",
          desc: "للمشاكل اللي مفيش أي أداة تانية حلّتها: هل الطلب واصل للسيرفر أصلًا؟ [[-i any]] كل الكروت، [[-n]] أرقام من غير أسامي، [[-c]] عدد packets ويقف. و [[-w]] يحفظ ملف تفتحه في Wireshark.",
          example: R`sudo tcpdump -i any -n port 80 -c 20
sudo tcpdump -i any -n host 198.51.100.7
sudo tcpdump -i any -n port 443 -w capture.pcap`,
          try: "شغّله على port 80، وافتح الموقع بـ http من جهازك، وشوف الطلب وصل.",
          practice: [
            { lvl: 'سريع', t: R`في ترمنال [[sudo tcpdump -i lo -n -c 3 port 8000]]، وفي التاني [[curl -s 127.0.0.1:8000 > /dev/null]] (والسيرفر شغال). اكتب الـ IP مش [[localhost]]: localhost بيجرب IPv6 ([[::1]]) الأول، وده بيزوّد سطور تانية.`, done: R`٣ سطور وبعدها بيقف لوحده: الأول فيه [[Flags [S] ]] والتاني [[Flags [S.] ]] والتالت [[Flags [.] ]]. دول الـ three-way handshake بتاع TCP.`, sol: R`~~~bash
sudo tcpdump -i lo -n -c 3 port 8000 &
sleep 1; curl -s 127.0.0.1:8000 > /dev/null; wait $!
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، tcpdump 4.99، والسيرفر شغال على 8000)
$ sudo tcpdump -i lo -n -c 3 port 8000 & sleep 1; curl -s 127.0.0.1:8000 > /dev/null; wait $!
tcpdump: verbose output suppressed, use -v[v]... for full protocol decode
listening on lo, link-type EN10MB (Ethernet), snapshot length 262144 bytes
20:02:46.174168 IP 127.0.0.1.35726 > 127.0.0.1.8000: Flags [S], seq 1964985872, win 65495, options [mss 65495,sackOK,TS val 3829829291 ecr 0,nop,wscale 10], length 0
20:02:46.174184 IP 127.0.0.1.8000 > 127.0.0.1.35726: Flags [S.], seq 3149405010, ack 1964985873, win 65483, options [mss 65495,sackOK,TS val 1692488029 ecr 3829829291,nop,wscale 10], length 0
20:02:46.174196 IP 127.0.0.1.35726 > 127.0.0.1.8000: Flags [.], ack 1, win 64, options [nop,nop,TS val 3829829291 ecr 1692488029], length 0
3 packets captured
26 packets received by filter
0 packets dropped by kernel
~~~

**ليه كده:** (هنا في ترمنال واحد: tcpdump في الخلفية بـ [[&]]، و [[sleep 1]] يدّيله وقت يبدأ، و [[wait $!]] يستنى لحد ما يقف.) كل سطر باكت: الوقت، والعنوان والبورت من > لـ، والـ Flags. [[S]] = SYN «عايز أتصل» من curl (بورت عشوائي 35726) للسيرفر، و [[S.]] = SYN-ACK «ماشي» من السيرفر، و [[.]] = ACK «تمام» من curl. دول الـ three-way handshake، وبعدهم [[-c 3]] وقّف الالتقاط. [[-n]] بيسيب الأرقام زي ما هي من غير ما يحوّلها لأسماء. والـ [[26 packets received by filter]]: الفلتر شاف باقي الطلب كمان (والـ lo بيعدّ الباكت مرتين)، بس [[-c 3]] طبع ٣ بس.

**الغلطة الشائعة:** [[tcpdump]] من غير [[-i]]: هيختار أول كارت (غالبًا [[eth0]]) ومش هتشوف حاجة لأن الطلب على [[lo]]. وعلى سيرفر حقيقي من غير [[port]] أو [[host]] هيطبع آلاف السطور في ثانية، منها جلسة الـ SSH بتاعتك نفسها.` },
            { lvl: 'تطبيق', t: R`شوف الطلب نفسه كنص: [[sudo tcpdump -i lo -n -A -c 10 port 8000]] وابعت نفس الـ curl.`, done: R`وسط الناتج فيه [[GET / HTTP/1.1]] و [[User-Agent: curl/]] ورقم النسخة. يعني HTTP من غير S بيتبعت نص مقروء لأي حد في النص.`, sol: R`~~~bash
sudo tcpdump -i lo -n -A -c 10 port 8000 2>/dev/null | grep -aE "GET /|Host:|User-Agent" &
sleep 1; curl -s 127.0.0.1:8000 > /dev/null; wait $!
~~~

~~~text اتشغّل فعلًا (نفس الـ container؛ grep بيطلّع سطور الطلب بس من وسط الناتج الطويل)
$ sudo tcpdump -i lo -n -A -c 10 port 8000 2>/dev/null | grep -aE "GET /|Host:|User-Agent" & sleep 1; curl -s 127.0.0.1:8000 > /dev/null; wait $!
..MB.V..GET / HTTP/1.1
Host: 127.0.0.1:8000
User-Agent: curl/8.5.0
~~~

**ليه كده:** [[-A]] بيطبع محتوى كل باكت كـ ASCII. الطلب HTTP نص عادي، فظهر زي ما curl كتبه: [[GET / HTTP/1.1]] و [[Host:]] و [[User-Agent: curl/8.5.0]]. الحروف الغريبة قبل [[GET]] هي آخر بايتات الـ TCP header اتطبعت كحروف. [[grep -a]] بيعامل الناتج كنص حتى لو فيه بايتات مش مقروءة، و [[2>/dev/null]] بيشيل رسايل tcpdump نفسه.

**الغلطة الشائعة:** تفتكر إن HTTP العادي «محدش هيشوفه». أي حد على نفس الشبكة أو في الطريق (واي فاي عام، راوتر) يقدر يعمل نفس الأمر ده ويقرا الطلب كله، ومعاه أي باسورد أو cookie. عشان كده HTTPS.` },
            { lvl: 'تحدي', t: R`سجّل في ملف: [[sudo tcpdump -i lo -n -w cap.pcap port 8000]]، وابعت ٣ طلبات [[curl -s 127.0.0.1:8000]]، واقفل بـ Ctrl+C، وبعدين اقرا الملف: [[tcpdump -r cap.pcap -n | grep -c 'Flags \[S\]']].`, done: R`بيطبع [[3]]: طلب جديد واحد لكل curl. والملف [[cap.pcap]] نفسه ينفع تفتحه في Wireshark على جهازك.`, sol: R`~~~bash
sudo tcpdump -i lo -n -w cap.pcap port 8000 &
T=$!; sleep 1
for i in 1 2 3; do curl -s 127.0.0.1:8000 > /dev/null; done
sleep 1; sudo pkill -INT -x tcpdump; wait $T
ls -l cap.pcap | cut -d" " -f3-5
tcpdump -r cap.pcap -n | grep -c 'Flags \[S\]'
~~~

~~~text اتشغّل فعلًا (نفس الـ container)
$ sudo tcpdump -i lo -n -w cap.pcap port 8000 & T=$!; sleep 1
tcpdump: listening on lo, link-type EN10MB (Ethernet), snapshot length 262144 bytes
$ for i in 1 2 3; do curl -s 127.0.0.1:8000 > /dev/null; done
$ sleep 1; sudo pkill -INT -x tcpdump; wait $T
38 packets captured
76 packets received by filter
0 packets dropped by kernel
$ ls -l cap.pcap | cut -d" " -f3-5
tcpdump tcpdump 4568
$ tcpdump -r cap.pcap -n | grep -c 'Flags \[S\]'
reading from file cap.pcap, link-type EN10MB (Ethernet), snapshot length 262144
3
~~~

**ليه كده:** [[-w]] بيكتب الباكتات الخام في ملف بدل ما يطبعها. [[pkill -INT]] هو نفس Ctrl+C: tcpdump بيقفل الملف صح ويطبع العدد (٣٨ باكت لـ ٣ طلبات كاملة). الملف ملك يوزر [[tcpdump]] مش root ولا ali: tcpdump على أوبونتو بيتنازل عن صلاحيات root ليوزر عادي اسمه tcpdump (خيار [[-Z]] في [[man tcpdump]])، وبيخلّي الملف ملكه. [[-r]] بيقرا الملف من غير sudo، و [[Flags \[S\]]] بيمسك الـ SYN لوحده بس (مش [[S.]]) لأن [[\[]] بيخلّي القوس حرف عادي في الـ regex. ٣ SYN = ٣ اتصالات جديدة = ٣ curl. سطر [[reading from file]] على stderr فـ [[grep -c]] معدّهوش.

**الغلطة الشائعة:** تقفل tcpdump بـ [[kill -9]]: آخر الباكتات اللي لسه في الذاكرة مش هتتكتب، والملف ممكن يبقى ناقص. Ctrl+C أو [[-INT]] بس.` },
          ],
          mac: ["diff", "موجود على الماك، بس استخدم [[-i en0]] بدل [[-i any]]."],
          deep: {
            why: "للمشاكل اللي مفيش أداة تانية حلّتها: هل الطلب أصلًا بيوصل السيرفر؟ ولا بيتوقف في النص؟ [[tcpdump]] بيوريك الـ packets نفسها اللي داخلة وخارجة.",
            how: R`كل البيانات على النت بتتقسم لحتت صغيرة اسمها packets. [[tcpdump]] بيسمع على كارت الشبكة ويطبع سطر لكل packet: جاية منين، ورايحة فين، وأنهي بورت.

[[-i any]] اسمع على كل الكروت. [[-n]] اعرض الـ IPs والبورتات أرقام بدل ما تحاول تحوّلها لأسامي (أسرع وأوضح). [[-c 20]] وقّف بعد ٢٠ packet، ودي مهمة لأن على سيرفر شغال الشاشة هتتملى في ثانية.

وبعد كده الفلتر: [[port 80]] أو [[host 198.51.100.7]] أو الاتنين مع بعض بـ [[and]].

و [[-w capture.pcap]] بيحفظ في ملف بدل الشاشة، وتفتحه بعدين على جهازك في Wireshark، وده برنامج بيعرض كل packet بالتفصيل بواجهة رسومية.

ومحتاج sudo لأنه بيقرا كل البيانات اللي على الكارت.`,
            when: "حد بيقولك «الموقع مش بيفتح عندي»، وانت عايز تعرف: طلبه وصل السيرفر ولا لأ؟ شغّل tcpdump بفلتر الـ IP بتاعه، وخليه يجرّب.",
            mistakes: "تشغيله من غير فلتر ومن غير [[-c]] على سيرفر عليه زيارات، فيغرقك. ومع HTTPS هتشوف إن البيانات عدّت، بس محتواها متشفّر ومش هتقراه، وده طبيعي."
          },
          teach: R`## [[tcpdump]] بيطبع سطر لكل packet بتعدّي على الكارت

اتشغّل tcpdump 4.99 على container سيرفر أوبونتو 24.04 اسمه [[srv]] ([[10.0.0.20]]) عليه سيرفر ويب على 80، والطلبات جاية من container لابتوب [[lab]] ([[10.0.0.10]]). على السيرفر انا [[ali]] بـ [[sudo]]. tcpdump محتاج صلاحيات root، ومن غيرها:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (tcpdump شغال على srv وفي نفس الوقت lab بيبعت طلبات؛ «srv screen» = اللي ظهر على شاشة srv)
ali@srv:~$ tcpdump --version | head -1
tcpdump version 4.99.4
ali@srv:~$ tcpdump -i any -c 1; echo "exit=$?"
tcpdump: any: You don't have permission to perform this capture on that device
(socket: Operation not permitted)
exit=1
~~~

---

## ١. [[sudo tcpdump -i any -n port 80 -c 20]]

| الحتة | معناها |
|---|---|
| [[-i any]] | interface: اسمع على كل الكروت |
| [[-n]] | متحوّلش العناوين لأسامي (أسرع وأوضح) |
| [[port 80]] | فلتر: اللي رايح أو جاي من بورت 80 بس |
| [[-c 20]] | count: وقف بعد ٢٠ packet |

شغّلته على [[srv]]، ومن [[lab]] عملت [[curl]] مرة واحدة. ولأن الطلب طلع أقل من ٢٠ packet، tcpdump كان هيفضل مستني، فقفلته بعد ٦ ثواني بـ [[timeout -s INT 6]] (نفس Ctrl+C بالظبط):

~~~text اتشغّل فعلًا (نفس التشغيلة)
########## 1 (srv listens, lab runs curl at the same time; timeout -s INT 6 = Ctrl+C after 6 s)
ali@srv:~$ sudo timeout -s INT 6 tcpdump -i any -n port 80 -c 20
ali@lab:~$ curl -s -o /dev/null -w "%{http_code}\n" http://10.0.0.20/
200
--- srv screen:
tcpdump: data link type LINUX_SLL2
tcpdump: verbose output suppressed, use -v[v]... for full protocol decode
listening on any, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144 bytes
04:44:01.316050 eth0  In  IP 10.0.0.10.55924 > 10.0.0.20.80: Flags [S], seq 3507720456, win 64240, options [mss 1460,sackOK,TS val 1722151646 ecr 0,nop,wscale 10], length 0
04:44:01.316071 eth0  Out IP 10.0.0.20.80 > 10.0.0.10.55924: Flags [S.], seq 2029844540, ack 3507720457, win 65160, options [mss 1460,sackOK,TS val 2127800466 ecr 1722151646,nop,wscale 10], length 0
04:44:01.316092 eth0  In  IP 10.0.0.10.55924 > 10.0.0.20.80: Flags [.], ack 1, win 63, options [nop,nop,TS val 1722151646 ecr 2127800466], length 0
04:44:01.316203 eth0  In  IP 10.0.0.10.55924 > 10.0.0.20.80: Flags [P.], seq 1:73, ack 1, win 63, options [nop,nop,TS val 1722151647 ecr 2127800466], length 72: HTTP: GET / HTTP/1.1
04:44:01.316209 eth0  Out IP 10.0.0.20.80 > 10.0.0.10.55924: Flags [.], ack 73, win 64, options [nop,nop,TS val 2127800467 ecr 1722151647], length 0
04:44:01.316821 eth0  Out IP 10.0.0.20.80 > 10.0.0.10.55924: Flags [P.], seq 1:186, ack 73, win 64, options [nop,nop,TS val 2127800467 ecr 1722151647], length 185: HTTP: HTTP/1.0 200 OK
04:44:01.316857 eth0  In  IP 10.0.0.10.55924 > 10.0.0.20.80: Flags [.], ack 186, win 63, options [nop,nop,TS val 1722151647 ecr 2127800467], length 0
04:44:01.316883 eth0  Out IP 10.0.0.20.80 > 10.0.0.10.55924: Flags [P.], seq 186:202, ack 73, win 64, options [nop,nop,TS val 2127800467 ecr 1722151647], length 16: HTTP
04:44:01.316909 eth0  In  IP 10.0.0.10.55924 > 10.0.0.20.80: Flags [.], ack 202, win 63, options [nop,nop,TS val 1722151647 ecr 2127800467], length 0
04:44:01.316938 eth0  Out IP 10.0.0.20.80 > 10.0.0.10.55924: Flags [F.], seq 202, ack 73, win 64, options [nop,nop,TS val 2127800467 ecr 1722151647], length 0
04:44:01.316962 eth0  In  IP 10.0.0.10.55924 > 10.0.0.20.80: Flags [F.], seq 73, ack 203, win 63, options [nop,nop,TS val 1722151647 ecr 2127800467], length 0
04:44:01.316970 eth0  Out IP 10.0.0.20.80 > 10.0.0.10.55924: Flags [.], ack 74, win 64, options [nop,nop,TS val 2127800467 ecr 1722151647], length 0

12 packets captured
12 packets received by filter
0 packets dropped by kernel
~~~

### نقرا سطر واحد

السطر الأول، من غير الحتة الطويلة اللي في النص ([[seq]] و [[win]] و [[options]] تفاصيل TCP داخلية، متشغلش بالك بيها دلوقتي):

~~~text
04:44:01.316050  eth0  In  IP  10.0.0.10.55924  >  10.0.0.20.80  Flags [S]  length 0
الوقت            الكارت  داخل      من (IP.بورت)       لـ (IP.بورت)      نوعها       حجم البيانات
~~~

البورت [[55924]] عند اللابتوب رقم عشوائي بيختاره النظام لكل اتصال، و [[80]] عند السيرفر. و [[In]] داخل للسيرفر و [[Out]] خارج منه.

### الـ Flags

| الـ Flag | معناه | في الطلب ده |
|---|---|---|
| [[Flags [S] ]] | SYN: عايز أفتح اتصال | أول سطر |
| [[Flags [S.] ]] | SYN + ACK: موافق | رد السيرفر |
| [[Flags [.] ]] | ACK: استلمت | تأكيد |
| [[Flags [P.] ]] | PUSH: فيه بيانات | الطلب [[GET /]] والرد [[200 OK]] |
| [[Flags [F.] ]] | FIN: خلصت، هقفل | آخر ٣ سطور |

أول ٣ سطور (S، و S.، و .) اسمهم الـ three-way handshake، وأي اتصال TCP بيبدأ بيهم. و [[length]] في آخر السطر حجم البيانات نفسها: صفر في الـ handshake، و ٧٢ بايت للطلب، و ١٨٥ لأول حتة من الرد. والطلب كله طلع ١٢ packet، فـ [[-c 20]] موصلش، و Ctrl+C (هنا timeout) هو اللي وقفه وطبع الملخص.

---

## ٢. [[sudo tcpdump -i any -n host 10.0.0.10]]

[[host]] فلتر بالعنوان: اللي منه أو ليه. زوّدت [[-c 4]] وعملت [[ping]] مرتين من اللابتوب:

~~~text اتشغّل فعلًا (نفس التشغيلة)
########## 2
ali@srv:~$ sudo tcpdump -i any -n host 10.0.0.10 -c 4
ali@lab:~$ ping -c 2 10.0.0.20 | tail -2
2 packets transmitted, 2 received, 0% packet loss, time 1015ms
rtt min/avg/max/mdev = 0.070/0.127/0.184/0.057 ms
--- srv screen:
tcpdump: data link type LINUX_SLL2
tcpdump: verbose output suppressed, use -v[v]... for full protocol decode
listening on any, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144 bytes
04:44:06.500249 eth0  In  ARP, Request who-has 10.0.0.20 tell 10.0.0.10, length 28
04:44:06.500256 eth0  Out ARP, Reply 10.0.0.20 is-at 02:00:00:00:00:20, length 28
04:44:08.364976 eth0  In  IP 10.0.0.10 > 10.0.0.20: ICMP echo request, id 20892, seq 1, length 64
04:44:08.365028 eth0  Out IP 10.0.0.20 > 10.0.0.10: ICMP echo reply, id 20892, seq 1, length 64
4 packets captured
4 packets received by filter
0 packets dropped by kernel
~~~

مفاجأة: أول ٢ مش ping خالص. [[ARP]] سؤال «مين عنده 10.0.0.20؟» والسيرفر رد بالـ MAC بتاعه (درس «nmap -sn و arp-scan» بيشرحه)، وده كمان من الـ host ده فالفلتر عدّاه. فالـ ٤ خلصوا عند أول ping، والتاني ([[seq 2]]) راح ورجع والـ ping قال [[2 received]] بس tcpdump كان وقف. الدرس: [[host]] بيمسك **أي** حاجة من العنوان، مش البروتوكول اللي في دماغك؛ لو عايز الـ ping بس: [[host 10.0.0.10 and icmp]].

والـ ping مش TCP، فمفيش بورتات: [[echo request]] رايح و [[echo reply]] راجع. وفي الآخر الملخص: اتمسك ٤ زي ما طلبت، و [[dropped by kernel 0]] يعني مفيش حاجة فاتته.

## ٣. [[sudo tcpdump -i any -n port 443 -w capture.pcap]]

[[-w]] (write) اكتب في ملف بدل الشاشة. جربته على بورت 80 ووقفته بعد ٦ ثواني:

~~~text اتشغّل فعلًا (نفس التشغيلة)
########## 3
ali@srv:~$ sudo timeout -s INT 6 tcpdump -i any -n port 80 -w capture.pcap
ali@lab:~$ curl -s -o /dev/null -w "%{http_code}\n" http://10.0.0.20/
200
--- srv screen:
tcpdump: data link type LINUX_SLL2
tcpdump: listening on any, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144 bytes
13 packets captured
13 packets received by filter
0 packets dropped by kernel
ali@srv:~$ ls -l capture.pcap
-rw-r--r-- 1 tcpdump tcpdump 1457 Dec 24 04:44 capture.pcap
ali@srv:~$ tcpdump -r capture.pcap -n | head -3
reading from file capture.pcap, link-type LINUX_SLL2 (Linux cooked v2), snapshot length 262144
Warning: interface names might be incorrect
04:44:12.483923 eth0  In  IP 10.0.0.10.55556 > 10.0.0.20.80: Flags [S], seq 1125523287, win 64240, options [mss 1460,sackOK,TS val 1605885773 ecr 0,nop,wscale 10], length 0
04:44:12.483947 eth0  Out IP 10.0.0.20.80 > 10.0.0.10.55556: Flags [S.], seq 2009292518, ack 1125523288, win 65160, options [mss 1460,sackOK,TS val 2321677288 ecr 1605885773,nop,wscale 10], length 0
04:44:12.483971 eth0  In  IP 10.0.0.10.55556 > 10.0.0.20.80: Flags [.], ack 1, win 63, options [nop,nop,TS val 1605885773 ecr 2321677288], length 0
~~~

- مفيش سطور packets على الشاشة، راحوا الملف ([[capture.pcap]]، 1457 بايت).
- الملف صاحبه يوزر اسمه [[tcpdump]] مش root: tcpdump بيتنازل عن صلاحيات root بعد ما يفتح الكارت، عشان لو فيه ثغرة في قراءة الـ packets متبقاش بصلاحيات root (من الـ man page، الـ flag [[-Z]] بيحدد اليوزر ده).
- [[tcpdump -r capture.pcap -n]] بيقراه تاني، ومن غير sudo (قراية ملف مش محتاجة صلاحيات)، أو تفتحه في Wireshark. و [[Warning: interface names]] معناه إن أسامي الكروت في الملف ممكن متطابقش الجهاز اللي بتقرا عليه.
- ومع 443 هتشوف نفس الـ handshake، بس البيانات متشفرة.

| الفلتر | معناه |
|---|---|
| [[port 80]] | أي packet رايحة أو جاية من بورت 80 |
| [[host IP]] | أي packet من العنوان ده أو ليه (حتى ARP) |
| [[host IP and port 80]] | الشرطين مع بعض: العنوان ده وعلى بورت 80 بس |
| [[udp port 53]] | أسئلة وردود الـ DNS، لأنها UDP على بورت 53 |

## على الماك

tcpdump موجود، بس مفيش [[-i any]]: استخدم اسم الكارت [[-i en0]] (من الـ man page).

## الخلاصة

دايمًا فلتر و [[-c]]. [[Flags [S] ]] من غير [[Flags [S.] ]] بعدها = الطلب وصل والسيرفر مردش. ومفيش سطور خالص = الطلب موصلش الجهاز أصلًا.`,
          lines: [
            R`[[tcpdump]] بيلقط الـ packets اللي ماشية على كارت الشبكة ومحتاج [[sudo]]. [[-i any]] اسمع على كل الكروت، و [[-n]] متحوّلش العناوين والبورتات لأسامي (أسرع وبيوريك الأرقام الحقيقية)، و [[port 80]] فلتر يسيب بس اللي رايح أو جاي من بورت 80، و [[-c 20]] يقف بعد ٢٠ packet بدل ما يفضل شغال. كده تشوف هل الطلبات بتوصل السيرفر أصلًا.`,
            R`نفس الفكرة بس الفلتر [[host 198.51.100.7]]: أي packet جاية من العنوان ده أو رايحة له، على أي بورت. مفيد لما عميل معين بيقول «مش بيفتح» وعايز تعرف طلباته بتوصل ولا لأ.`,
            R`[[-w capture.pcap]] بيحفظ الـ packets الخام في ملف بدل ما يطبعها، فتفتحه بعدين في Wireshark أو بـ [[tcpdump -r capture.pcap]]. Ctrl+C بيوقف ويقفل الملف. ومع 443 الكلام متشفر، فهتشوف مين كلّم مين وامتى وأحجام البيانات، مش محتواها.`
          ],
          sol: R`لما تفتح [[http://IP]] من جهازك هتشوف سطور زي [[IP 198.51.100.7.52344 > 203.0.113.10.80: Flags [S], ...]]، وده أول packet في الـ handshake، وبعده [[Flags [S.]]] الرد، و [[Flags [.]]]، وبعدين packet فيه [[length]] أكبر وده الطلب نفسه (تقدر تشوف [[GET / HTTP/1.1]] لو زوّدت [[-A]]). وبعد 20 packet بيقف لوحده بسبب [[-c 20]].

لو مظهرش حاجة: يا إما الموقع بيحوّل لـ https فالمتصفح راح 443 على طول (جرّب [[curl http://IP]] بدل المتصفح)، يا إما فيه Cloudflare قدام السيرفر فالطلب جاي من IP بتاعها مش بتاعك. وعلى الماك [[-i en0]] بدل [[-i any]].`,
          ref: [
            { t: R`tcpdump(1)`, url: "https://www.tcpdump.org/manpages/tcpdump.1.html" },
            { t: R`pcap-filter(7): port و host و tcp[tcpflags]`, url: "https://www.tcpdump.org/manpages/pcap-filter.7.html" },
          ],
          pre: [
            "bash/nc",
            "bash/grep",
          ],
        },
        {
          cmd: "nethogs",
          title: "مين بياكل النت",
          desc: R`[[nethogs]] زي [[htop]] بس للشبكة: بيعرض كل برنامج بيبعت ويستقبل كام في الثانية، لايف ومترتبين بالأكتر استهلاكًا. مفيد لما السيرفر بطيء والمعالج والرام تمام، أو فاتورة الـ bandwidth عالية، أو عايز تكتشف برنامج بيبعت بيانات مش مفروض يبعتها.

مش متسطب افتراضيًا ([[sudo apt install -y nethogs]]، و [[-y]] يعني وافق على التسطيب من غير ما يسألك)، ومحتاج [[sudo]] عشان يشوف اتصالات كل البرامج. وجواه [[m]] بيبدّل بين السرعة والإجمالي، و [[q]] للخروج.

بيوريك البرامج بس مش المواقع أو الـ IPs اللي بتكلّمها؛ للتفاصيل [[ss]] أو [[tcpdump]].`,
          example: R`sudo apt install -y nethogs
sudo nethogs`,
          try: "شغّله وانت بتعمل [[docker compose pull]].",
          practice: [
            { lvl: 'سريع', t: R`افتح [[sudo nethogs]] في ترمنال، وفي التاني [[wget -O /dev/null https://proof.ovh.net/files/100Mb.dat]].`, done: R`[[wget]] بيطلع أول سطر في عمود RECEIVED بأكبر رقم، و [[q]] بيقفل nethogs. (جوه container ممكن تلاقي الاتصال نفسه زي [[10.0.0.10:40418-...:443]] و PID [[?]] بدل [[wget]]: Docker بيشيل صلاحية SYS_PTRACE فـ nethogs مبيعرفش صاحب الاتصال. وبعد ما التحميل وقف السطر ممكن يفضل ثواني بآخر رقم.)`, sol: R`~~~bash
# ترمنال ١:
sudo nethogs
# ترمنال ٢:
wget -O /dev/null https://proof.ovh.net/files/100Mb.dat
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة في container على شبكة المعمل (10.0.0.10)، و nethogs شغال جوه tmux عشان نصوّر الشاشة بـ capture-pane؛ النت في المعمل بطيء (~١٠٠ KB/s)
$ tmux capture-pane -p -t hogs
NetHogs version 0.8.7-2build2

    PID USER     PROGRAM                                        DEV         SENT      RECEIVED
      ? root     10.0.0.10:40418-141.95.207.211:443                         3.042      88.444 KB/sec
      ? root     unknown TCP                                                0.000       0.000 KB/sec

  TOTAL                                                                     3.042      88.444 KB/sec

--- wget وقف
$ tmux capture-pane -p -t hogs
NetHogs version 0.8.7-2build2

    PID USER     PROGRAM                                        DEV         SENT      RECEIVED
      ? root     10.0.0.10:40418-141.95.207.211:443                         3.762     103.941 KB/sec
      ? root     unknown TCP                                                0.000       0.000 KB/sec

  TOTAL                                                                     3.762     103.941 KB/sec

$ tmux has-session -t hogs 2>/dev/null && echo "لسه شغال" || echo "nethogs قفل بـ q"
nethogs قفل بـ q
~~~

**ليه كده:** nethogs بيقيس الشبكة **لكل برنامج** مش لكل كارت: بيقرا الـ packets ويربط كل اتصال بالبرنامج اللي فاتحه، وبيعرض SENT و RECEIVED بالـ KB/s، والأكتر فوق. هنا عمود PROGRAM طلع فيه الاتصال نفسه ([[10.0.0.10:40418-141.95.207.211:443]]: من عندنا لسيرفر التحميل على 443) والـ PID [[?]]، بدل [[/usr/bin/wget]]. السبب إن nethogs بيعرف صاحب الاتصال من [[/proc/PID/fd]]، وجوه Docker حتى root مش بيقدر يقرا الـ fd بتاعة يوزر تاني لأن Docker بيشيل صلاحية [[CAP_SYS_PTRACE]]:

~~~text اتشغّل فعلًا (نفس الـ container: sleep شغال بيوزر ali، و ls بـ sudo)
$ sudo ls -l /proc/2116/fd | head -3
ls: cannot read symbolic link '/proc/2116/fd/0': Permission denied
ls: cannot read symbolic link '/proc/2116/fd/1': Permission denied
ls: cannot read symbolic link '/proc/2116/fd/2': Permission denied
total 0
lr-x------ 1 ali ali 64 Dec 23 20:29 0
~~~

ومع [[--cap-add SYS_PTRACE]] نفس التجربة طلّعت اسم البرنامج:

~~~text اتشغّل فعلًا (container تاني على نفس الشبكة بـ --cap-add SYS_PTRACE)
$ sudo nethogs -t -c 3 | grep -v "^$"
Adding local address: 10.0.0.2
Ethernet link detected
Refreshing:
unknown TCP/0/0	0	0
Refreshing:
wget/7/1001	0.119727	0.0273438
unknown TCP/0/0	0	0
Refreshing:
wget/7/1001	0.119727	0.0273438
unknown TCP/0/0	0	0
~~~

على جهازك العادي (مش container) هتشوف اسم البرنامج على طول. وبعد ما وقّفنا wget السطر **فضل** بآخر رقم بعد ٤ ثواني (nethogs بيسيب الاتصال لحد ما يتأكد إنه خلص)، و [[q]] قفل البرنامج.

**الغلطة الشائعة:** تشغّل nethogs من غير [[sudo]]: محتاج يقرا الـ packets، فمن غير root بيقع. وجوه container بتلاقي [[?]] وتفتكر إن البرنامج مش شغال؛ ده من صلاحيات Docker مش من nethogs.` },
            { lvl: 'تطبيق', t: R`شغّله بشكل ينفع لسكربت: [[sudo nethogs -t -c 5]] (trace mode، ٥ مرات وبيقف).`, done: R`بيطبع كذا مرة كلمة [[Refreshing:]] وتحتها سطر لكل برنامج: الاسم و [[/PID/UID]]، وبعده المبعوت والمستلم مفصولين بـ tab، وبعد ٥ مرات بيقف لوحده من غير ما تدوس حاجة.`, sol: R`~~~bash
sudo nethogs -t -c 5
~~~

~~~text اتشغّل فعلًا (نفس الـ container الأولاني، و wget شغال في الخلفية)
$ time sudo nethogs -t -c 5
Adding local address: 10.0.0.10
Ethernet link detected

Refreshing:
unknown TCP/0/0	0	0

Refreshing:
10.0.0.10:48464-141.95.207.211:443/0/0	0.0128906	1.67734
unknown TCP/0/0	0	0

Refreshing:
10.0.0.10:48464-141.95.207.211:443/0/0	0.785156	33.7047
unknown TCP/0/0	0	0

Refreshing:
10.0.0.10:48464-141.95.207.211:443/0/0	1.275	46.1539
unknown TCP/0/0	0	0

Refreshing:
10.0.0.10:48464-141.95.207.211:443/0/0	2.24766	70.0828
unknown TCP/0/0	0	0

real	0m3.159s
user	0m0.000s
sys	0m0.031s
~~~

**ليه كده:** [[-t]] (trace) بيطبع نص عادي بدل الشاشة، فينفع تحوّله لملف أو [[grep]]. كل مرة سطر [[Refreshing:]] وتحته سطر لكل اتصال أو برنامج: الاسم وبعده [[/PID/UID]]، وبعدين المبعوت والمستلم بالـ KB/s مفصولين بـ tab. [[-c 5]] خمس مرات وبيقف لوحده (خد ٣ ثواني هنا). أول تحديث فاضي لأن لسه مفيش قياس. والاسم هنا اتصال مش [[wget]] لنفس سبب التمرين اللي فات (container من غير SYS_PTRACE)؛ على جهاز عادي بيبقى زي [[wget/7/1001]].

**الغلطة الشائعة:** تستخدم الشاشة التفاعلية في سكربت أو cron: مفيش ترمنال، والناتج escape codes. في السكربتات [[-t -c]] دايمًا.` },
            { lvl: 'تحدي', t: R`سجّل ٢٠ قراية في ملف وانت بتحمّل حاجة: [[sudo nethogs -t -c 20 > hogs.txt]]، وطلّع البرنامج اللي استلم أكتر في قراية واحدة: [[grep -v Refreshing hogs.txt | sort -t$'\t' -k3 -rn | head -1]].`, done: R`سطر واحد فيه أعلى رقم استلام في قراية واحدة، واسم البرنامج (غالبًا [[wget]] أو [[curl]]، أو الاتصال نفسه جوه container). [[-t$'\t']] عشان الحقول مفصولة بـ tab، والاسم نفسه ممكن يبقى فيه مسافة زي [[unknown TCP]].`, sol: R`~~~bash
sudo nethogs -t -c 20 > hogs.txt
grep -c Refreshing hogs.txt
grep -v Refreshing hogs.txt | sort -t$'\t' -k3 -rn | head -1
~~~

~~~text اتشغّل فعلًا (نفس الـ container و wget لسه بيحمّل)
$ sudo nethogs -t -c 20 > hogs.txt
$ grep -c Refreshing hogs.txt
20
$ grep -v Refreshing hogs.txt | sort -t$'\t' -k3 -rn | head -1
10.0.0.10:48464-141.95.207.211:443/0/0	5.14102	148.221
~~~

**ليه كده:** ٢٠ مرة [[Refreshing]] = ٢٠ قراية. [[grep -v Refreshing]] بيشيل العناوين ويسيب سطور البرامج، و [[sort -t$'\t' -k3 -rn]] بيرتّب بالعمود التالت (المستلم) كرقم من الأكبر، فأول سطر هو أعلى استلام في قراية واحدة: ١٤٨ KB/s. [[$'\t']] هو الـ tab نفسه (من غير [[$'...']] كان [[sort]] هياخد [[\t]] كحرفين). والفاصل tab مش مسافة عشان الاسم نفسه ممكن يبقى فيه مسافات زي [[unknown TCP]].

**الغلطة الشائعة:** [[sort -k3 -rn]] من غير [[-t$'\t']]: الفاصل يبقى المسافات، و [[unknown TCP]] كلمتين، فالعمود التالت بيتلخبط بين السطور والترتيب يطلع غلط.` },
          ],
          mac: ["linux", "مش موجود على الماك. Activity Monitor فيه تاب Network بيعمل نفس الحاجة."],
          deep: {
            why: "السيرفر بقى بطيء، أو فاتورة الـ bandwidth عالية، وعايز تعرف أنهي برنامج بيستهلك النت.",
            how: R`أدوات زي [[htop]] بتوريك استهلاك المعالج والرام لكل برنامج، بس مش النت. [[nethogs]] بيعمل ده للنت: بيربط كل اتصال بالبرنامج اللي فاتحه، ويعرض كل برنامج بيبعت وبيستقبل كام في الثانية، لايف.

وبيرتبهم من الأكتر استهلاكًا، فأول سطر هو المتهم.

و q للخروج، زي htop.`,
            when: "السيرفر بطيء والمعالج والرام تمام. تكتشف برنامج بيبعت بيانات مش مفروض يبعتها، وده ممكن يكون علامة اختراق.",
            mistakes: "إنك تتوقع إنه يوريك المواقع أو الـ IPs. هو بيوريك البرامج بس. للتفاصيل استخدم [[ss]] أو [[tcpdump]]."
          },
          teach: R`## [[nethogs]] بيربط كل اتصال بالبرنامج اللي فاتحه، ويعرض كل برنامج بيستهلك كام

اتشغّل nethogs 0.8.7 على container أوبونتو 24.04 اسمه [[lab]] ([[10.0.0.10]]، كيوزر [[ali]] بـ [[sudo]])، وانا بحمّل ملف ١٠ ميجا بـ curl من سيرفر جنبي في نفس الوقت. و [[--limit-rate 1M]] بيبطّأ curl عشان التحميل ياخد كام ثانية وتلحق تشوفه.

---

## ١. [[sudo apt install -y nethogs]]

[[-y]] وافق على التسطيب من غير سؤال.

## ٢. [[sudo nethogs]]

بيفتح شاشة لايف (زي htop) بتتحدّث كل ثانية، فيها سطر لكل برنامج والأعمدة دي (من الـ docs، لأن الشاشة التفاعلية متتنسخش كنص):

| العمود | معناه |
|---|---|
| [[PID]] | رقم البرنامج (تقفله بـ [[kill PID]] لو محتاج) |
| [[USER]] | شغال باسم مين |
| [[PROGRAM]] | مسار البرنامج أو اسمه، ولو مش عارفه بيكتب [[unknown TCP]] |
| [[DEV]] | كارت الشبكة اللي الترافيك ماشي عليه، زي [[eth0]] |
| [[SENT]] | بيبعت كام كيلوبايت في الثانية |
| [[RECEIVED]] | بيستقبل كام كيلوبايت في الثانية |

والبرامج مترتبة بالأعلى استهلاكًا فوق، وفي الآخر سطر [[TOTAL]]. وجوه الشاشة: [[m]] يبدّل بين KB/sec والإجمالي من ساعة ما فتحته، و [[q]] يخرج.

### من غير sudo

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container lab على 10.0.0.10 كيوزر ali، والملف بيتحمّل من سيرفر 10.0.0.20 جنبه)
ali@lab:~$ nethogs -V
 version 0.8.7-2build2
ali@lab:~$ nethogs -t eth0; echo "exit=$?"
Error opening handler for device eth0
To run nethogs without being root, you need to enable capabilities on the program (cap_net_admin, cap_new_raw). See the documentation for details.
Error opening pcap handlers for all devices.
Adding local address: 10.0.0.10

exit=1
~~~

محتاج صلاحيات root عشان يقرا الـ packets بتاعة كل البرامج.

### الشكل النصي: [[-t]]

[[-t]] (trace) بيطبع سطور بدل الشاشة، ومفيد لو عايز تحفظه أو تشغّله في سكربت. و [[-d 2]] (delay) حدّث كل ثانيتين، و [[eth0]] الكارت. وقفلته بعد ٧ ثواني بـ [[timeout -s INT 7]] (زي [[q]]):

~~~text اتشغّل فعلًا (نفس التشغيلة؛ curl شغال كيوزر ali)
ali@lab:~$ curl -s --limit-rate 1M -o /dev/null http://10.0.0.20/10mb.bin &
ali@lab:~$ sudo timeout -s INT 7 nethogs -t -d 2 eth0
Adding local address: 10.0.0.10
Ethernet link detected

Refreshing:
unknown TCP/0/0	0	0

Refreshing:
10.0.0.10:52320-10.0.0.20:80/0/0	0.285937	483.837
unknown TCP/0/0	0	0

Refreshing:
10.0.0.10:52320-10.0.0.20:80/0/0	0.481641	758.594
unknown TCP/0/0	0	0

Refreshing:
10.0.0.10:52320-10.0.0.20:80/0/0	0.481641	709.437
unknown TCP/0/0	0	0
ali@lab:~$ wait; echo "curl done"
curl done
~~~

كل سطر: [[البرنامج/PID/UID]] وبعده المبعوت والمستقبَل بالـ KB/sec. بس هنا مكان اسم البرنامج طلع **الاتصال نفسه** ([[10.0.0.10:52320-10.0.0.20:80]]) و PID صفر: nethogs شاف الترافيك بس معرفش مين صاحبه. السبب إن curl شغال كـ ali و nethogs كـ root، وعشان يربط الاتصال ببرنامج لازم يقرا ملفات [[/proc/PID/fd]] بتاعة البرنامج ده، وده بالنسبة ليوزر تاني محتاج صلاحية اسمها [[CAP_SYS_PTRACE]] (من الـ man page بتاعة proc). Docker بيشيلها من root جوه الـ container. نفس الكلام بـ curl شغال كـ root:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ المرة دي curl كـ root)
ali@lab:~$ sudo curl -s --limit-rate 1M -o /dev/null http://10.0.0.20/10mb.bin &
ali@lab:~$ sudo timeout -s INT 5 nethogs -t -d 2 eth0
Adding local address: 10.0.0.10
Ethernet link detected

Refreshing:
unknown TCP/0/0	0	0

Refreshing:
curl/1142/0	2.11758	2007.43
unknown TCP/0/0	0	0

Refreshing:
curl/1142/0	2.11758	2007.43
unknown TCP/0/0	0	0
ali@lab:~$ wait; echo "curl done"
curl done
ali@lab:~$ grep CapEff /proc/self/status; sudo grep CapEff /proc/self/status
CapEff:	0000000000000000
CapEff:	00000000a80435fb
~~~

- دلوقتي الاسم ظهر: [[curl/1142/0]] = برنامج curl، رقمه 1142، والـ UID [[0]] يعني root.
- [[CapEff]] الصلاحيات الفعلية: صفر لـ ali، وقيمة تانية لـ root. والـ bit بتاع [[CAP_SYS_PTRACE]] (رقم 19) مش فيها، وده اللي منع الحالة الأولانية. على جهاز عادي root عنده كل الصلاحيات، فهتشوف أسامي كل البرامج.
- الأرقام تقريبية: [[2007]] KB/sec مع إن curl محدود بـ [[1M]]. خدها مؤشر «مين الأكتر»، مش عدّاد بالظبط.

وعشان أتأكد إن الصلاحية دي هي السبب فعلًا، شغّلت container تالت زيه بالظبط بس زوّدت [[--cap-add SYS_PTRACE]]، و curl كـ ali تاني:

~~~text اتشغّل فعلًا: تشغيلة تانية (container lab2 على 10.0.0.11، نفس الصورة ونفس اليوزر، بس معاه SYS_PTRACE)
ali@lab2:~$ sudo grep CapEff /proc/self/status
CapEff:	00000000a80c35fb
ali@lab2:~$ curl -s --limit-rate 1M -o /dev/null http://10.0.0.20/10mb.bin &
ali@lab2:~$ sudo timeout -s INT 5 nethogs -t -d 2 eth0
Adding local address: 10.0.0.11
Ethernet link detected

Refreshing:
unknown TCP/0/0	0	0

Refreshing:
curl/13/1001	0.716016	1442.56
unknown TCP/0/0	0	0

Refreshing:
curl/13/1001	0.9375	1883.74
unknown TCP/0/0	0	0
ali@lab2:~$ wait; echo "curl done"
curl done
~~~

[[CapEff]] زاد ([[a80435fb]] بقى [[a80c35fb]]، الفرق هو bit رقم 19)، والاسم ظهر وهو شغال كـ ali: [[curl/13/1001]]، و [[1001]] الـ UID بتاع ali.
- و [[unknown TCP]] اتصالات nethogs مقدرش يربطها ببرنامج (هنا صفر).

| المفتاح أو الفلاج | معناه |
|---|---|
| [[m]] | يبدّل العرض بين السرعة في الثانية والإجمالي من ساعة ما فتحت |
| [[q]] | اقفل nethogs وارجع للترمنال |
| [[-t]] | يطبع سطور ورا بعض بدل الشاشة اللي بتتحدث، ينفع تحفظها في ملف |
| [[-d ثواني]] | كل قد إيه يحدّث |
| [[nethogs eth0]] | كارت معين بس |

> على الماك مفيش nethogs. Activity Monitor فيه تاب Network بيعرض نفس الكلام لكل برنامج (من دليل Apple).

## الخلاصة

[[sudo nethogs]] وبص على أول سطر: ده اللي واكل النت. بيوريك البرامج، مش المواقع اللي بتكلّمها. ولو شفت عنوان بدل اسم برنامج، يبقى nethogs معندوش صلاحية يشوف البرنامج ده.`,
          lines: [
            R`[[nethogs]] مش متسطب افتراضيًا. [[-y]] بيوافق على التسطيب من غير ما يسأل.`,
            R`بيفتح شاشة بتتحدث لوحدها فيها كل برنامج وبيبعت ويستقبل كام كيلوبايت في الثانية، والأعلى فوق. الفرق عن أدوات زي [[iftop]] إنه بيجمّع الترافيك على البرنامج نفسه، فتعرف مين اللي خانق النت. محتاج [[sudo]] عشان يشوف اتصالات كل البرامج مش بتاعتك بس، و [[q]] بيخرج.`
          ],
          sol: R`[[sudo nethogs]] بيفتح جدول لايف فيه [[PID USER PROGRAM DEV SENT RECEIVED]]. وانت بتعمل [[docker compose pull]] هتلاقي [[dockerd]] (أو [[containerd]]، حسب إعداد Docker) طالع فوق وعمود RECEIVED فيه أرقام كبيرة بالـ KB/sec، لأن الـ daemon هو اللي بيحمّل الـ layers مش أمر docker اللي كتبته. [[m]] بيبدّل بين السرعة والإجمالي، و [[q]] بيخرج.

لو ظهر [[unknown TCP]] كتير، دي اتصالات nethogs مش قادر يربطها ببرنامج (غالبًا من جوه containers). ولو الجدول فاضي خالص، اتأكد إنك شغّلته بـ sudo. وعلى الماك مفيش nethogs، استخدم تاب Network في Activity Monitor.`,
          ref: [
            { t: R`nethogs(8) (Ubuntu noble)`, url: "https://manpages.ubuntu.com/manpages/noble/man8/nethogs.8.html" },
            { t: R`NetHogs على GitHub`, url: "https://github.com/raboof/nethogs" },
          ],
          pre: [
            "bash/wget",
            "bash/sort و uniq",
          ],
        }
      ]
    }
]);
