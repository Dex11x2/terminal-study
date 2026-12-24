// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "سكربتات أتمتة جاهزة",
      l: 3,
      n: "سكربتات كاملة ومجرّبة لمهام بتتكرر: انسخها في ~/bin، وعدّلها على مزاجك، وجدولها بـ cron",
      projects: [
        { lvl: 'صغير', t: R`جدول الصبح`, what: R`حط [[disk-alert.sh]] و [[site-check.sh]] في crontab: الديسك كل ساعة والموقع كل ٥ دقايق، والناتج في [[~/logs]] (درس cron). جرّب كل سطر بـ [[env -i]] قبل ما تحطه.`, done: R`[[crontab -l]] فيه السطرين، وبعد ١٠ دقايق [[~/logs/site.log]] فيه سطرين على الأقل، و [[env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/disk-alert.sh 90]] بيشتغل من غير [[command not found]].`, sol: R`~~~text crontab (p0.cron)
0 * * * * $HOME/bin/disk-alert.sh 90 >> $HOME/logs/disk.log 2>&1
*/5 * * * * $HOME/bin/site-check.sh http://127.0.0.1:8080/ >> $HOME/logs/site.log 2>&1
~~~

~~~bash
cp disk-alert.sh site-check.sh ~/bin/ && chmod +x ~/bin/*.sh
mkdir -p ~/logs
env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/disk-alert.sh 90; echo "exit=$?"
env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/site-check.sh http://127.0.0.1:8080/; echo "exit=$?"
crontab p0.cron
crontab -l
# 10 minutes later:
cat ~/logs/site.log
~~~

**هتشوف إيه:** السكربتين اشتغلوا في بيئة فاضية زي cron من غير [[command not found]]، والـ crontab فيه السطرين، وبعد ما cron شغّل السطر التاني مرتين لوحده، [[site.log]] فيه سطرين UP:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر ali؛ موقع تجربة بـ python3 -m http.server على 8080، والاستنا لحد ما cron يكتب سطرين)
$ env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/disk-alert.sh 90; echo "exit=$?"
All disks below 90%
exit=0
$ env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/site-check.sh http://127.0.0.1:8080/; echo "exit=$?"
UP 200 http://127.0.0.1:8080/
exit=0
$ crontab p0.cron; crontab -l; date +%T
0 * * * * $HOME/bin/disk-alert.sh 90 >> $HOME/logs/disk.log 2>&1
*/5 * * * * $HOME/bin/site-check.sh http://127.0.0.1:8080/ >> $HOME/logs/site.log 2>&1
23:43:03
$ date +%T; cat ~/logs/site.log; ls ~/logs
23:50:02
UP 200 http://127.0.0.1:8080/
UP 200 http://127.0.0.1:8080/
app.log
backup.log
ops-kit-install.log
site.log
tidy.log
weekly-report.log
~~~

**كل جزء بيعمل إيه:**
- **[[env -i HOME="$HOME" PATH=/usr/bin:/bin]]:** بيشغّل السكربت ببيئة أفقر من cron. لو اشتغل هنا، مش هيقع من cron بسبب PATH.
- **[[$HOME]] جوه السطر:** cron بيشغّل السطر بـ [[/bin/sh]]، و sh بيفك [[$HOME]] من البيئة اللي cron حطها. [[~]] كمان بتشتغل في sh، بس [[$HOME]] أوضح.
- **[[>> ... 2>&1]]:** الناتج والأخطاء في نفس اللوج. disk.log مش هيظهر غير أول الساعة الجاية، عشان كده مش في [[ls ~/logs]] لسه (اللوجات التانية من المشاريع اللي بعده).
- **[[*/5]]:** بيشتغل على الدقايق اللي بتقبل القسمة على ٥، مش بعد ٥ دقايق من التسطيب. عشان كده أول سطر ممكن ييجي بعد دقيقة.

**الغلطة الشائعة:** تحط السطر في crontab من غير ما تجرّبه بـ [[env -i]]، وتعرف إنه واقع بعد أسبوع لما تحتاجه. ولو اللوج فاضي خالص، ابدأ بالـ PATH (تمرين بيئة cron في درس cron) وبعدين صلاحية التشغيل ([[chmod +x]]).` },
        { lvl: 'صغير', t: R`logrotate للوجات سكربتاتك`, what: R`[[/etc/logrotate.d/my-scripts]] لـ [[/home/USER/logs/*.log]]: [[weekly]] و [[rotate 4]] و [[compress]] و [[missingok]] و [[notifempty]] و [[copytruncate]] (لأن cron بيفتح الملف ويقفله كل مرة، بس الأمان أحسن)، وجرّبه بـ [[-d]] وبعدين [[-f]] (درس logrotate).`, done: R`[[sudo logrotate -d /etc/logrotate.d/my-scripts]] مفيهوش [[error]]، وبعد [[-f]] فيه [[.1.gz]] لكل لوج مش فاضي ([[compress]] من غير [[delaycompress]] بيضغط على طول)، و [[ls -l ~/logs]] اللوج الأصلي لسه صاحبه انت (copytruncate مبيغيّرش الملف نفسه). ولو الفولدر بتاعك writable للجروب هتشوف رسالة [[insecure permissions]] وهتحتاج [[su USER USER]].`, sol: R`~~~text /etc/logrotate.d/my-scripts
/home/ali/logs/*.log {
    su ali ali
    weekly
    rotate 4
    compress
    missingok
    notifempty
    copytruncate
}
~~~

~~~bash
sudo tee /etc/logrotate.d/my-scripts > /dev/null < my-scripts.conf
sudo logrotate -d /etc/logrotate.d/my-scripts 2>&1 | grep -ciE "^error"
sudo logrotate -f /etc/logrotate.d/my-scripts
ls -l ~/logs
~~~

**هتشوف إيه:** [[-d]] من غير ولا error، و [[-f]] لف كل لوج فيه كلام: جنبه [[.1.gz]]، واللوج الأصلي لسه صاحبه ali و 0 بايت. [[empty.log]] الفاضي متلفش بسبب [[notifempty]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd، يوزر ali بـ sudo؛ ~/logs فيه لوجات من المشاريع اللي فاتت)
$ cat /etc/logrotate.d/my-scripts; sudo logrotate -d /etc/logrotate.d/my-scripts 2>&1 | grep -ciE "^error"
/home/ali/logs/*.log {
    su ali ali
    weekly
    rotate 4
    compress
    missingok
    notifempty
    copytruncate
}
0
$ sudo logrotate -f /etc/logrotate.d/my-scripts; ls -l ~/logs
total 24
-rw-r--r-- 1 ali ali   0 Dec 23 23:50 app.log
-rw-r--r-- 1 ali ali  52 Dec 23 23:43 app.log.1.gz
-rw-r--r-- 1 ali ali   0 Dec 23 23:50 backup.log
-rw-r--r-- 1 ali ali  31 Dec 23 23:50 backup.log.1.gz
-rw-r--r-- 1 ali ali   0 Dec 23 23:50 empty.log
-rw-r--r-- 1 ali ali   0 Dec 23 23:50 ops-kit-install.log
-rw-r--r-- 1 ali ali 255 Dec 23 23:43 ops-kit-install.log.1.gz
-rw-rw-r-- 1 ali ali   0 Dec 23 23:50 site.log
-rw-rw-r-- 1 ali ali  51 Dec 23 23:50 site.log.1.gz
-rw-r--r-- 1 ali ali   0 Dec 23 23:50 tidy.log
-rw-r--r-- 1 ali ali 112 Dec 23 23:43 tidy.log.1.gz
-rw-r--r-- 1 ali ali   0 Dec 23 23:50 weekly-report.log
-rw-r--r-- 1 ali ali  73 Dec 23 23:43 weekly-report.log.1.gz
~~~

**كل جزء بيعمل إيه:**
- **[[su ali ali]]:** logrotate بيشتغل root، والسطر ده بيخليه يلف الفولدر ده كأنه ali. من غيره، فولدر الجروب يقدر يكتب فيه بيترفض.
- **[[copytruncate]]:** بينسخ المحتوى لـ [[.1]] ويفضّي الملف نفسه، فالملف مبيتغيرش: نفس الصاحب ونفس الصلاحيات، وأي سكربت فاتحه بيكمّل فيه.
- **[[compress]] من غير [[delaycompress]]:** النسخة القديمة بتتضغط في نفس اللفة، فطلعت [[.1.gz]] على طول. [[delaycompress]] مهم بس لتطبيق ممكن يكون لسه بيكتب في [[.1]]، وهنا copytruncate مخلّي الكتابة في الملف الأصلي.
- **[[site.log]] صلاحياته [[rw-rw-r--]]:** cron هو اللي عمله بالـ umask بتاعه، و copytruncate سابه بنفس الصلاحيات.
- **[[weekly]] و [[rotate 4]]:** شهر تقريبًا من اللوجات، والأقدم بيتمسح.

**الغلطة اللي بتحصل:** فولدر اللوجات بقى 775 (الجروب يكتب فيه)، والـ config من غير [[su]]:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ نسخة من الـ config من غير سطر su، و chmod 775 ~/logs)
$ ls -ld ~/logs; sudo logrotate -d /etc/logrotate.d/my-scripts-nosu 2>&1 | grep -iE "^error"; sudo logrotate -d /etc/logrotate.d/my-scripts 2>&1 | grep -ciE "^error"
drwxrwxr-x 2 ali ali 4096 Dec 23 23:50 /home/ali/logs
error: skipping "/home/ali/logs/app.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
error: skipping "/home/ali/logs/backup.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
error: skipping "/home/ali/logs/empty.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
error: skipping "/home/ali/logs/ops-kit-install.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
error: skipping "/home/ali/logs/site.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
error: skipping "/home/ali/logs/tidy.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
error: skipping "/home/ali/logs/weekly-report.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
0
~~~

logrotate رفض يلف وقال السبب. نفس الفولدر مع [[su ali ali]] عدّى من غير ولا error.` },
        { lvl: 'متوسط', t: R`مراقب موقع كامل`, what: R`[[site-check.sh]] من cron كل ٥ دقايق على ٣ مواقع من ملف، بتنبيه بعد ٣ مرات فشل ورا بعض وتنبيه لما يرجع، ولوجه بيتلف بـ logrotate، و [[disk-alert.sh]] كل ساعة بتنبيه مرة في اليوم. التنبيه بيتكتب في [[alerts.log]] (أو Telegram لو عملته في تاب VPS).`, done: R`وقّف سيرفر التجربة ١٥ دقيقة: سطر DOWN واحد بس، ولما يرجع سطر RECOVERED واحد. [[crontab -l]] فيه ٣ سطور بالظبط. و [[logrotate -d]] بيقول إنه بيعتبر لوج الموقع.`, sol: R`~~~text crontab (p2.cron)
PATH=/usr/local/bin:/usr/bin:/bin
*/5 * * * * flock -n /tmp/site.lock $HOME/bin/check-all.sh $HOME/sites.txt >> $HOME/logs/site.log 2>&1
0 * * * * $HOME/bin/disk-alert.sh 90 >> $HOME/logs/disk.log 2>&1
~~~

~~~text sites.txt
http://127.0.0.1:8080/
http://127.0.0.1:8081/
http://127.0.0.1:8083/
~~~

~~~bash تشغيل سطر cron زي cron بالظبط (بدل ما تستنى ١٥ دقيقة)
tick() {
  env -i HOME="$HOME" LOGNAME=ali SHELL=/bin/sh \
    PATH="$(crontab -l | sed -n 's/^PATH=//p')" \
    sh -c "$(crontab -l | grep check-all | cut -d' ' -f6-)"
}
~~~

السكربتات: [[site-check.sh]] بعداد الـ ٣ مرات (التمرين التالت في درس site-check.sh)، و [[check-all.sh]] (التمرين التاني)، و [[disk-alert.sh]] بتاع «مرة في اليوم» (التمرين التالت في درس disk-alert.sh)، ولوجهم في [[~/logs]] اللي [[my-scripts]] بتاع المشروع اللي فات بيلفه.

**هتشوف إيه:** ٣ مواقع شغالين. وقفنا 8083 وشغّلنا السطر ٣ مرات (يعني ١٥ دقيقة من cron): DOWN واحد بس في alerts.log. رجّعناه: RECOVERED واحد. و [[crontab -l]] ٣ سطور، و logrotate بيعتبر site.log، والديسك بينبّه مرة واحدة:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر ali؛ كل «tick» بيشغّل سطر الـ crontab بنفس البيئة اللي cron بيديها)
$ crontab p2.cron; crontab -l; crontab -l | wc -l
PATH=/usr/local/bin:/usr/bin:/bin
*/5 * * * * flock -n /tmp/site.lock $HOME/bin/check-all.sh $HOME/sites.txt >> $HOME/logs/site.log 2>&1
0 * * * * $HOME/bin/disk-alert.sh 90 >> $HOME/logs/disk.log 2>&1
3
$ tick; tail -n 4 ~/logs/site.log
UP 200 http://127.0.0.1:8080/
UP 200 http://127.0.0.1:8081/
UP 200 http://127.0.0.1:8083/
down: 0
$ for i in 1 2 3; do tick; done; tail -n 2 ~/logs/site.log; cat ~/.cache/site-check/alerts.log
DOWN 000 http://127.0.0.1:8083/ (fail 3)
down: 1
[2026-12-23 23:50:04] DOWN: http://127.0.0.1:8083/ returned 000 (3 times in a row)
$ tick; tail -n 4 ~/logs/site.log; cat ~/.cache/site-check/alerts.log; grep -c DOWN ~/.cache/site-check/alerts.log
UP 200 http://127.0.0.1:8081/
[2026-12-23 23:50:05] RECOVERED: http://127.0.0.1:8083/ is back (200)
UP 200 http://127.0.0.1:8083/
down: 0
[2026-12-23 23:50:04] DOWN: http://127.0.0.1:8083/ returned 000 (3 times in a row)
[2026-12-23 23:50:05] RECOVERED: http://127.0.0.1:8083/ is back (200)
1
$ sudo logrotate -d /etc/logrotate.d/my-scripts 2>&1 | grep "considering log /home/ali/logs/site.log"
considering log /home/ali/logs/site.log
$ env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/disk-alert.sh 1; env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/disk-alert.sh 1; echo "exit=$?"; cat ~/.cache/disk-alert/alerts.log
[2026-12-23 23:50:05] WARNING: /etc/hosts is 2% full (limit 1%)
exit=1
[2026-12-23 23:50:05] WARNING: /etc/hosts is 2% full (limit 1%)
~~~

**التصميم وليه:**
- **[[PATH=]] في أول الـ crontab:** بيتطبّق على كل السطور اللي تحته، فكل سطر بيلاقي نفس البرامج على أي توزيعة.
- **[[flock -n /tmp/site.lock]]:** لو موقع بطيء وفحص الـ ٣ أخد أكتر من ٥ دقايق، التشغيلة الجاية بتخرج بدل ما تتراكم.
- **العداد في ملف لكل موقع:** cron بيشغّل عملية جديدة كل مرة، فالذاكرة الوحيدة بين التشغيلات ملفات. علشان كده [[~/.cache/site-check]] و [[~/.cache/disk-alert]].
- **الـ tick:** بياخد سطر الـ check-all من [[crontab -l]] نفسه ويشغّله بـ [[sh -c]] بالبيئة اللي cron بيديها، فاللي اتجرّب هو السطر المتسطب مش نسخة منه. وسيرفر واقع ١٥ دقيقة من cron هو نفس ٣ تشغيلات ورا بعض.
- **disk-alert بحد 1:** عشان يبقى فيه تحذير نجرّب عليه. اتنين ورا بعض، [[alerts.log]] سطر واحد، والكود 1 لأن المشكلة لسه موجودة.

**الغلطة الشائعة:** سطر لكل موقع في الـ crontab. ٣ مواقع يعني ٣ سطور بنفس الشكل، وموقع رابع يعني تعدّل الـ crontab. اللستة في ملف بيخلّي التعديل في [[sites.txt]] بس، و [[crontab -l]] ثابت ٣ سطور.` },
        { lvl: 'متوسط', t: R`تنضيف أسبوعي للـ Downloads`, what: R`[[weekly-tidy.sh]]: بيشغّل [[organize.sh]] على [[~/Downloads]]، وبعدين [[cleanup-old.sh ~/Downloads/Other 30 --delete]]، و [[rename.sh]] على Images، ويكتب سطر ملخص (اتنقل كام واتمسح كام) في [[~/logs/tidy.log]]. من cron كل جمعة بـ [[flock -n]] عشان ميتشغّلش مرتين.`, done: R`على نسخة تجربة من فولدر Downloads: الملفات في فولدراتها، والقديم في Other اتمسح، والجديد لأ. تشغيلة تانية على طول: السطر في اللوج بيقول صفر. وتشغيلتين مع بعض: التانية بتخرج على طول من غير ما تعمل حاجة.`, sol: R`~~~bash weekly-tidy.sh
#!/usr/bin/env bash
# weekly-tidy.sh [DIR]: organize DIR (default ~/Downloads), delete Other/ files older than 30 days,
# rename Images/, and write one summary line to ~/logs/tidy.log. Only one copy runs at a time.
set -euo pipefail
DIR="$__{1:-$HOME/Downloads}"
BIN="$(cd "$(dirname "$0")" && pwd)"
LOG="$HOME/logs/tidy.log"
mkdir -p "$HOME/logs"

exec 9> /tmp/weekly-tidy.lock
flock -n 9 || { echo "weekly-tidy is already running" >&2; exit 1; }
[[ -n $__{TIDY_PAUSE:-} ]] && sleep "$TIDY_PAUSE"            # test hook: hold the lock for a while

moved=$(bash "$BIN/organize.sh" "$DIR" 2>/dev/null | wc -l)
deleted=0
if [[ -d "$DIR/Other" ]]; then
  deleted=$(bash "$BIN/cleanup-old.sh" "$DIR/Other" 30 --delete | sed -n 's/^Deleted \([0-9]*\) files.*/\1/p')
fi
renamed=0
if [[ -d "$DIR/Images" ]]; then
  renamed=$(cd "$DIR/Images" && bash "$BIN/rename.sh" | wc -l)
fi
line="$(date '+%F %T') moved=$moved deleted=$__{deleted:-0} renamed=$renamed dir=$DIR"
echo "$line" >> "$LOG"
echo "$line"
~~~

~~~text سطر الـ crontab
0 10 * * 5 $HOME/bin/weekly-tidy.sh >> $HOME/logs/tidy-cron.log 2>&1
~~~

**هتشوف إيه:** في الأول الملفات مرمية، وبعد التشغيل كل واحد في فولدره، وصور Images اتغيرت أساميها، و [[old-thing.bin]] (عمره ٦٠ يوم) اتمسح و [[fresh.bin]] لأ. التشغيلة التانية كلها أصفار (أول سطر هو اللي طبعته، وبعده [[tidy.log]] بسطرين). تشغيلتين مع بعض: التانية خرجت على طول بـ 1. وسطر الـ crontab اتجرّب واتشال تاني:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر ali؛ نسخة تجربة من Downloads)
$ find /home/ali/lab/p3/Downloads -type f | sort | sed 's#/home/ali/lab/p3/Downloads/##'
Beach Day.JPG
Other/fresh.bin
Other/old-thing.bin
README
Team Photo.png
notes.xyz
report.pdf
setup.deb
$ bash ~/bin/weekly-tidy.sh /home/ali/lab/p3/Downloads; find /home/ali/lab/p3/Downloads -type f | sort | sed 's#/home/ali/lab/p3/Downloads/##'
2026-12-23 23:43:03 moved=5 deleted=1 renamed=2 dir=/home/ali/lab/p3/Downloads
Documents/report.pdf
Images/2026-10-29_beach-day.jpg
Images/2026-10-29_team-photo.png
Installers/setup.deb
Other/fresh.bin
Other/notes.xyz
README
$ bash ~/bin/weekly-tidy.sh /home/ali/lab/p3/Downloads; cat ~/logs/tidy.log
2026-12-23 23:43:03 moved=0 deleted=0 renamed=0 dir=/home/ali/lab/p3/Downloads
2026-12-23 23:43:03 moved=5 deleted=1 renamed=2 dir=/home/ali/lab/p3/Downloads
2026-12-23 23:43:03 moved=0 deleted=0 renamed=0 dir=/home/ali/lab/p3/Downloads
$ TIDY_PAUSE=3 bash ~/bin/weekly-tidy.sh /home/ali/lab/p3/Downloads > /dev/null & sleep 0.5; bash ~/bin/weekly-tidy.sh /home/ali/lab/p3/Downloads; echo "exit=$?"; wait
weekly-tidy is already running
exit=1
$ (crontab -l; echo '0 10 * * 5 $HOME/bin/weekly-tidy.sh >> $HOME/logs/tidy-cron.log 2>&1') | crontab -; crontab -l | tail -n 1; crontab ~/lab/p0-saved.cron; crontab -l | wc -l
0 10 * * 5 $HOME/bin/weekly-tidy.sh >> $HOME/logs/tidy-cron.log 2>&1
2
~~~

**كل جزء بيعمل إيه:**
- **[[BIN="$(cd "$(dirname "$0")" && pwd)"]]:** بيلاقي organize.sh و cleanup-old.sh و rename.sh جنبه في نفس الفولدر، من غير ما يعتمد على PATH.
- **[[exec 9> /tmp/weekly-tidy.lock]] و [[flock -n 9]]:** القفل جوه السكربت نفسه، فسطر الـ crontab بسيط، وأي حد يشغّله بإيده وهو شغال من cron بيخرج على طول. القفل بيتفك لوحده لما السكربت يخلص، حتى لو وقع.
- **[[TIDY_PAUSE]]:** باب للتجربة بس: بيمسك القفل ٣ ثواني عشان نلحق نشغّل التانية جنبه. من cron مش موجود فمبيعملش حاجة.
- **الأعداد:** organize بيطبع سطر لكل ملف اتنقل، فـ [[wc -l]] هو العدد. cleanup-old بيطبع [[Deleted N files]]، و [[sed -n 's/.../\1/p']] بيطلّع الرقم بس. و rename بيطبع سطر لكل اسم اتغير.
- **README فضل برا:** organize.sh الأصلي بيلف على [[*.*]] بس. لو عايزه يتنقل، استخدم نسخة التمرين التالت في درس organize.sh.

**الغلطة الشائعة:** تحط [[flock -n]] في الـ crontab بس. التشغيلة بإيدك مش هتعدّي على القفل، وهتشتغل جنب بتاعة cron وانت مش واخد بالك.` },
        { lvl: 'كبير', t: R`ops-kit: تسطيب أدواتك على أي سيرفر`, what: R`[[install.sh]] بينسخ سكربتات الوحدة دي لـ [[~/bin]] لو اتغيرت بس ([[cmp -s]])، ويضيف سطور crontab من غير تكرار ([[crontab -l | grep -qF]] وبعدين [[(crontab -l; echo ...) | crontab -]])، ويكتب config لـ logrotate بـ [[sudo tee]] ويجرّبه بـ [[logrotate -d]]، وكل cron job بـ [[flock -n]] ولوج، و [[--uninstall]] بيشيل كل ده. [[set -euo pipefail]]، و trap ERR، ولوج للتسطيب نفسه.`, done: R`تشغيل [[install.sh]] تلات مرات: [[crontab -l | sort | uniq -d]] مبيطبعش حاجة (مفيش سطر متكرر)، و [[~/bin]] نفس الملفات. [[logrotate -d]] من غير error. و [[install.sh --uninstall]] بيرجّع [[crontab -l]] زي ما كان قبل التسطيب ([[diff]] على نسخة حفظتها). وخطوة فاشلة بتطبع رقم سطرها ومبتسيبش crontab نص متعدّل.`, ext: R`خليه يشتغل على سيرفر تاني بـ [[ssh host 'bash -s' < install.sh]]، وزوّد [[--check]] بيقولك إيه اللي مش متسطب من غير ما يغيّر حاجة.`, sol: R`~~~bash install.sh
#!/usr/bin/env bash
# install.sh [--uninstall]: put the ops scripts in ~/bin, their cron jobs in crontab, and a logrotate config.
# Run it as many times as you like: it only changes what is different. Our crontab lines end with "# ops-kit".
set -Eeuo pipefail
KIT="$(cd "$(dirname "$0")" && pwd)/scripts"
BIN="$HOME/bin"
LOGS="$HOME/logs"
TAG="# ops-kit"
ROT=/etc/logrotate.d/ops-kit-$USER
ILOG="$LOGS/ops-kit-install.log"
MANIFEST="$BIN/.ops-kit-files"      # the files this kit put in ~/bin (only these get removed on --uninstall)
mkdir -p "$BIN" "$LOGS"
say() { echo "$(date '+%F %T') $*" | tee -a "$ILOG"; }
trap 'say "FAILED at line $LINENO: $BASH_COMMAND (crontab not touched by this step)"' ERR

JOBS=(
  "0 * * * * flock -n /tmp/ops-disk.lock $BIN/disk-alert.sh 90 >> $LOGS/disk.log 2>&1 $TAG"
  "*/5 * * * * flock -n /tmp/ops-site.lock $BIN/check-all.sh $HOME/sites.txt >> $LOGS/site.log 2>&1 $TAG"
  "30 4 * * * flock -n /tmp/ops-logs.lock $BIN/log-cleanup.sh $HOME/myapp/logs >> $LOGS/log-cleanup.log 2>&1 $TAG"
)

install_crontab() {                  # install_crontab FILE: replace the whole crontab in one step
  crontab "$1"
}

if [[ $__{1:-} == --uninstall ]]; then
  NEW=$(mktemp); trap 'rm -f "$NEW"' EXIT
  crontab -l 2>/dev/null | grep -vF "$TAG" > "$NEW" || true
  if [[ -s $NEW ]]; then install_crontab "$NEW"; else crontab -r 2>/dev/null || true; fi
  if [[ -f $MANIFEST ]]; then
    while read -r dest; do
      if [[ -f "$dest.before-ops-kit" ]]; then mv -f "$dest.before-ops-kit" "$dest"   # put back the user's own copy
      else rm -f "$dest"; fi
    done < "$MANIFEST"
    rm -f "$MANIFEST"
  fi
  sudo rm -f "$ROT"
  say "uninstalled"
  exit 0
fi

# 1) scripts: copy only the ones that changed
for f in "$KIT"/*.sh; do
  dest="$BIN/$__{f##*/}"
  if cmp -s "$f" "$dest"; then say "ok      $dest"; continue; fi
  mine=0; grep -qxF "$dest" "$MANIFEST" 2>/dev/null && mine=1
  if [[ -e $dest && ! -e $dest.before-ops-kit ]] && (( ! mine )); then   # not ours: keep the first copy
    cp -p "$dest" "$dest.before-ops-kit"
  fi
  cp "$f" "$dest"; chmod 755 "$dest"
  (( mine )) || echo "$dest" >> "$MANIFEST"
  say "changed $dest"
done

# 2) logrotate: write, then let logrotate -d check it
NEWROT=$(mktemp); trap 'rm -f "$NEWROT" "$__{NEWCRON:-}"' EXIT
cat > "$NEWROT" <<EOF
$LOGS/*.log {
    su $USER $USER
    weekly
    rotate 4
    compress
    missingok
    notifempty
    copytruncate
}
EOF
# shellcheck disable=SC2024  # the redirect reads our own temp file as us: only tee needs root
if sudo cmp -s "$NEWROT" "$ROT"; then say "ok      $ROT"
else sudo tee "$ROT" < "$NEWROT" > /dev/null; sudo chmod 644 "$ROT"; say "changed $ROT"; fi
sudo logrotate -d "$ROT" 2>&1 | grep -q '^error' && { say "logrotate -d found errors in $ROT"; exit 1; }

# 3) crontab last: build the whole new crontab in a file, then install it in one step
NEWCRON=$(mktemp)
crontab -l 2>/dev/null > "$NEWCRON" || true
added=0
for job in "$__{JOBS[@]}"; do
  grep -qxF "$job" "$NEWCRON" || { echo "$job" >> "$NEWCRON"; added=$((added + 1)); }
done
if (( added )); then install_crontab "$NEWCRON"; say "changed crontab (+$added lines)"; else say "ok      crontab"; fi
~~~

~~~text الفولدر
ops-kit/
├── install.sh
└── scripts/
    ├── check-all.sh
    ├── disk-alert.sh
    ├── log-cleanup.sh
    └── site-check.sh
~~~

**هتشوف إيه:** قبل التسطيب في [[~/bin]] نسخة log-cleanup.sh بتاعة اليوزر نفسه، read-only. أول تشغيلة وقعت عند نسخ الملف ده: الرسالة فيها رقم السطر والأمر، والـ crontab زي ما هو بالظبط. بعد [[chmod 644]] اشتغل، والتشغيلات اللي بعدها كلها ok. مفيش سطر متكرر، والـ manifest فيه الملفات اللي التسطيب حطها بس. و [[--uninstall]] رجّع الـ crontab زي الأول، ورجّع نسخة log-cleanup.sh بتاعة اليوزر، وساب disk-alert.sh و site-check.sh لأنهم كانوا موجودين قبله:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر ali بـ sudo؛ الـ crontab فيه سطرين المشروع الأول قبل التسطيب)
$ crontab -l > before.cron; cat before.cron; ls -l ~/bin/log-cleanup.sh
0 * * * * $HOME/bin/disk-alert.sh 90 >> $HOME/logs/disk.log 2>&1
*/5 * * * * $HOME/bin/site-check.sh http://127.0.0.1:8080/ >> $HOME/logs/site.log 2>&1
-r--r--r-- 1 ali ali 36 Dec 23 23:43 /home/ali/bin/log-cleanup.sh
$ bash ops-kit/install.sh; echo "exit=$?"; crontab -l | diff before.cron - && echo "crontab untouched"
2026-12-23 23:43:06 changed /home/ali/bin/check-all.sh
2026-12-23 23:43:06 ok      /home/ali/bin/disk-alert.sh
cp: cannot create regular file '/home/ali/bin/log-cleanup.sh': Permission denied
2026-12-23 23:43:06 FAILED at line 50: cp "$f" "$dest" (crontab not touched by this step)
exit=1
crontab untouched
$ chmod 644 ~/bin/log-cleanup.sh; bash ops-kit/install.sh
2026-12-23 23:43:06 ok      /home/ali/bin/check-all.sh
2026-12-23 23:43:06 ok      /home/ali/bin/disk-alert.sh
2026-12-23 23:43:06 changed /home/ali/bin/log-cleanup.sh
2026-12-23 23:43:06 ok      /home/ali/bin/site-check.sh
2026-12-23 23:43:06 changed /etc/logrotate.d/ops-kit-ali
2026-12-23 23:43:07 changed crontab (+3 lines)
$ bash ops-kit/install.sh > /dev/null; bash ops-kit/install.sh | tail -n 3
2026-12-23 23:43:07 ok      /home/ali/bin/site-check.sh
2026-12-23 23:43:07 ok      /etc/logrotate.d/ops-kit-ali
2026-12-23 23:43:07 ok      crontab
$ crontab -l | sort | uniq -d | wc -l; crontab -l | wc -l; cat ~/bin/.ops-kit-files; ls ~/bin
0
5
/home/ali/bin/check-all.sh
/home/ali/bin/log-cleanup.sh
check-all.sh
cleanup-old.sh
disk-alert.sh
log-cleanup.sh
log-cleanup.sh.before-ops-kit
organize.sh
rename.sh
site-check.sh
weekly-report.sh
weekly-tidy.sh
$ sudo logrotate -d /etc/logrotate.d/ops-kit-ali 2>&1 | grep -ciE "^error"; sudo logrotate -d /etc/logrotate.d/ops-kit-ali 2>&1 | grep -m1 "rotating pattern"
0
rotating pattern: /home/ali/logs/*.log  weekly (4 rotations)
$ bash ops-kit/install.sh --uninstall; crontab -l | diff before.cron - && echo "crontab is back to before"; ls /etc/logrotate.d/ | grep -c ops-kit; ls -A ~/bin; cat ~/bin/log-cleanup.sh
2026-12-23 23:43:07 uninstalled
crontab is back to before
0
cleanup-old.sh
disk-alert.sh
log-cleanup.sh
organize.sh
rename.sh
site-check.sh
weekly-report.sh
weekly-tidy.sh
#!/bin/sh
echo "my own log-cleanup"
~~~

**التصميم وليه:**

| الجزء | بيعمل إيه | ليه |
|---|---|---|
| [[cmp -s]] قبل [[cp]] | بينسخ اللي اتغير بس | التشغيلة التانية متلمسش حاجة، و «ok» بتقول إن كل حاجة زي ما هي |
| [[.ops-kit-files]] | ملف فيه كل ملف التسطيب حطه | [[--uninstall]] بيمسح اللي في الملف ده بس |
| [[.before-ops-kit]] | نسخة من ملف اليوزر قبل ما نكتب فوقه | [[--uninstall]] بيرجّعها. أول نسخة بس، عشان تشغيلة تانية متكتبش فوق الأصل |
| [[sudo tee]] ثم [[logrotate -d]] | الـ config بيتكتب ويتفحص | config غلط يوقف التسطيب قبل الـ crontab |
| الـ crontab آخر خطوة | الجديد بيتبني في ملف مؤقت وبيتركّب مرة واحدة | لو حاجة قبله وقعت، الـ crontab متلمسش خالص |
| [[grep -qxF]] و [[# ops-kit]] | السطر بيتزود لو مش موجود بالحرف، وكل سطر عليه علامة | مفيش تكرار، و [[grep -vF]] بيشيل سطورنا بس |
| [[flock -n]] في كل job | تشغيلة واحدة بس من كل job | فحص بطيء ميتراكمش |
| [[trap ... ERR]] و [[set -E]] | سطر في اللوج فيه رقم السطر والأمر | [[ops-kit-install.log]] بيقول إيه اللي وقع |

**الغلطة اللي حصلت:** أول نسخة من [[--uninstall]] كانت بتمسح من [[~/bin]] أي ملف اسمه زي ملفات الكيت. جرّبناها على home فيه disk-alert.sh و site-check.sh من قبل التسطيب:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ install-v1.sh = النسخة الأولى، و HOME فولدر تجربة)
$ ls ~/lab/cp4-home/bin; HOME=~/lab/cp4-home bash ops-kit/install-v1.sh > /dev/null; HOME=~/lab/cp4-home bash ops-kit/install-v1.sh --uninstall; ls ~/lab/cp4-home/bin; crontab -l | diff before.cron - && echo "crontab is back to before"
disk-alert.sh
site-check.sh
2026-12-23 23:43:07 uninstalled
crontab is back to before
~~~

الـ crontab رجع صح، بس سكربتين مكانوش بتوع التسطيب اتمسحوا، وسطور المشروع الأول في الـ crontab بقت بتشغّل ملفات مش موجودة. وفيه غلطة تانية لقيناها في التجربة: أول نسخة من الـ backup كانت بتتعمل كل مرة بـ [[cp -p]]، فلما الأصل كان read-only، النسخة طلعت read-only، والتشغيلة اللي بعدها وقعت وهي بتكتب فوقها. الحل: الـ backup بيتعمل مرة واحدة بس. الدرس: uninstall يشيل اللي انت حطيته بس، ويرجّع اللي كان موجود.` },
        { lvl: 'فكرة', t: R`أتمت أكتر حاجة بتزهق منها`, what: R`اختار مهمة بتتكرر عندك كل أسبوع (تنضيف، باك أب، تقارير، تحويل ملفات، فحص حاجة) وحوّلها لسكربت بنفس شكل سكربتات الوحدة: وضع تجربة، ولوج، وآمن لو اتشغّل مرتين، ومتجدول بـ cron، ولوجه بيتلف.`, done: R`السكربت اشتغل لوحده من cron أسبوع كامل من غير ما تلمسه، ولوجه بيقول عمل إيه كل مرة، ولما كسرته بقصد (ديسك مليان، ملف مش موجود) طلع رسالة مفهومة و exit code غير صفر.`, ext: R`زوّد تنبيه لو فشل (إيميل أو Telegram)، و README صغير لزميلك يسطّبه بنفسه.`, sol: R`مثال: تقرير أسبوعي صغير عن اللوجات (كام سطر وكام ERROR في كل لوج) بدل ما تفتحهم واحد واحد كل اتنين.

~~~bash weekly-report.sh
#!/usr/bin/env bash
# weekly-report.sh [-n]: a small weekly report of ~/logs (size, lines, ERROR lines) into ~/reports/report-YEAR-wWEEK.txt
# Safe to run twice in a week: the report is rewritten only if it changed. -n prints it and writes nothing.
set -euo pipefail
DRY=0; [[ "$__{1:-}" == "-n" ]] && DRY=1
LOGS="$__{LOGS:-$HOME/logs}"
OUT_DIR="$HOME/reports"
RUNLOG="$HOME/logs/weekly-report.log"
[[ -d "$LOGS" ]] || { echo "no logs folder: $LOGS (nothing to report)" >&2; exit 2; }

week=$(date +%G-w%V)
OUT="$OUT_DIR/report-$week.txt"
NEW=$(mktemp); trap 'rm -f "$NEW"' EXIT
{
  echo "report for $week"
  printf '%-22s %8s %7s %7s\n' FILE SIZE LINES ERRORS
  shopt -s nullglob
  for f in "$LOGS"/*.log; do
    [[ "$f" == "$RUNLOG" ]] && continue          # this script's own log changes every run
    printf '%-22s %8s %7d %7d\n' "$__{f##*/}" "$(du -h "$f" | cut -f1)" "$(wc -l < "$f")" "$(grep -c ERROR "$f" || true)"
  done
} > "$NEW"

if (( DRY )); then cat "$NEW"; exit 0; fi
mkdir -p "$OUT_DIR"
if cmp -s "$NEW" "$OUT"; then
  result="ok (no change)"
else
  cp "$NEW" "$OUT"; result="written"
fi
echo "$(date '+%F %T') $week $result" >> "$RUNLOG"
echo "$OUT: $result"
~~~

~~~text سطر الـ crontab
0 8 * * 1 $HOME/bin/weekly-report.sh >> $HOME/logs/weekly-report.log 2>&1
~~~

**هتشوف إيه:** [[-n]] طبع التقرير ومعملش فولدر. التشغيلة الأولى كتبت الملف، والتانية في نفس الأسبوع قالت [[ok (no change)]]. ولوجات مش موجودة طلّعت رسالة مفهومة وكود 2:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر ali؛ ~/logs فيه app.log بسطرين ERROR ولوجات المشاريع اللي فاتت)
$ bash ~/bin/weekly-report.sh -n; ls ~/reports 2>&1
report for 2026-w52
FILE                       SIZE   LINES  ERRORS
app.log                    4.0K       4       2
backup.log                 4.0K       1       0
tidy.log                   4.0K       3       0
ls: cannot access '/home/ali/reports': No such file or directory
$ bash ~/bin/weekly-report.sh; bash ~/bin/weekly-report.sh; cat ~/logs/weekly-report.log
/home/ali/reports/report-2026-w52.txt: written
/home/ali/reports/report-2026-w52.txt: ok (no change)
2026-12-23 23:43:06 2026-w52 written
2026-12-23 23:43:06 2026-w52 ok (no change)
$ LOGS=/nope bash ~/bin/weekly-report.sh; echo "exit=$?"
no logs folder: /nope (nothing to report)
exit=2
$ (crontab -l; echo '0 8 * * 1 $HOME/bin/weekly-report.sh >> $HOME/logs/weekly-report.log 2>&1') | crontab -; crontab -l | tail -n 1; crontab ~/lab/p0-saved.cron
0 8 * * 1 $HOME/bin/weekly-report.sh >> $HOME/logs/weekly-report.log 2>&1
~~~

**التصميم وليه:**
- **وضع تجربة:** [[-n]] بيبني التقرير في ملف مؤقت ويطبعه، ومبيعملش [[~/reports]].
- **آمن لو اتشغّل مرتين:** اسم الملف فيه السنة ورقم الأسبوع ([[%G-w%V]])، و [[cmp -s]] بيمنع الكتابة لو مفيش جديد. لوج السكربت نفسه مش في التقرير، لأنه بيتغير كل تشغيلة.
- **لوج لكل تشغيلة:** سطر في [[weekly-report.log]] بيقول كتب ولا لأ. ولوجه جوه [[~/logs]]، فـ logrotate بتاع [[my-scripts]] بيلفه.
- **الفشل مفهوم:** فولدر مش موجود يعني رسالة و [[exit 2]]، فـ cron-run.sh أو أي حاجة بتراقب الكود هتشوفه.
- **[[grep -c ERROR "$f" || true]]:** grep بيخرج 1 لو ملقاش، و [[set -e]] كان هيوقف السكربت عند أول لوج نضيف.

**ابني بتاعك:** اكتب ٣ مهام بتعملها كل أسبوع، واختار أكتر واحدة بتزهقك. اكتبها أوامر الأول وانت بتعملها بإيدك، وبعدين حوّلها لسكربت: [[-n]] الأول، وبعدين لوج، وبعدين جرّب تشغّله مرتين ورا بعض وشوف التانية بتعمل إيه. جرّبه بـ [[env -i]]، وحطه في cron، وخلّي لوجه في [[~/logs]] عشان يتلف. وبعد أسبوع اقرا اللوج: لو فيه يوم مش مفهوم إيه اللي حصل فيه، الرسالة محتاجة تتحسن.` },
      ],
      items: [
        {
          cmd: "rename.sh",
          title: "غيّر أسامي ملفات كتير مرة واحدة",
          desc: R`سكربت بينضّف أسامي الملفات في الفولدر اللي انت فيه: المسافات تبقى شرط، والحروف كلها سمول، وقبل الاسم تاريخ الملف نفسه (آخر تعديل)، فـ [[My Trip Photo.JPG]] تبقى [[2026-09-28_my-trip-photo.jpg]]. الأسامي دي بتترتب بالتاريخ وبتشتغل في الترمنال والـ URLs من غير علامات تنصيص.

[[-n]] بيشغّله «بروفة» (dry run): يطبع كل تغيير هيحصل من غير ما يغيّر حاجة، وده أول تشغيل دايمًا. و [[date -r "$f" +%F]] تاريخ آخر تعديل للملف. و [[$__{f// /-}]] و [[$__{new,,}]] الاستبدال والسمول (درس [[$__{VAR/old/new} و $__{VAR,,}]]). والملفات اللي اسمها بيبدأ بتاريخ بتتعدّى، فتشغيله مرتين ميضيفش تاريخين.

وقبل أي [[mv]] بيتأكد إن الاسم الجديد مش موجود، و [[mv -n]] كمان مبيكتبش فوق حاجة، و [[--]] بتمنع اسم بيبدأ بشرطة يتفهم option. فمفيش ملف يضيع لو اسمين بقوا نفس الاسم بعد التحويل.`,
          example: R`#!/usr/bin/env bash
# rename.sh: المسافات تبقى -، والأسامي سمول، وتاريخ الملف في الأول. -n تجربة بس
set -euo pipefail
DRY_RUN=0
[[ "$__{1:-}" == "-n" ]] && DRY_RUN=1
shopt -s nullglob

for f in *; do
  [[ -f "$f" ]] || continue
  [[ "$f" == "$__{0##*/}" ]] && continue
  [[ "$f" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}_ ]] && continue
  new="$__{f// /-}"
  new="$(date -r "$f" +%F)_$__{new,,}"
  if [[ -e "$new" ]]; then
    echo "skip: $new already exists" >&2
    continue
  fi
  echo "$f  ->  $new"
  [[ $DRY_RUN -eq 1 ]] || mv -n -- "$f" "$new"
done`,
          try: R`في فولدر تجربة اعمل [[touch "My Trip Photo.JPG" "Report Final.PDF" notes.txt]]، وشغّل [[bash ~/bin/rename.sh -n]] الأول، وبعدين من غير [[-n]]، وبعدين تاني وشوف إنه معملش حاجة.`,
          practice: [
            { lvl: 'سريع', t: R`غيّر شكل التاريخ في أول الاسم لـ [[20261029_]] ([[date -r "$f" +%Y%m%d]])، وغيّر الـ regex اللي بيعدّي الملفات المتغيرة قبل كده بنفس الشكل.`, done: R`التشغيلة التانية مبتطبعش حاجة. ولو نسيت الـ regex، التشغيلة التانية بتزوّد تاريخ تاني قدام الاسم، وده الفخ اللي بتختبره.`, sol: R`~~~bash rename.sh (قبل وبعد)
# before:
  [[ "$f" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}_ ]] && continue
  new="$(date -r "$f" +%F)_$__{new,,}"
# after:
  [[ "$f" =~ ^[0-9]{8}_ ]] && continue
  new="$(date -r "$f" +%Y%m%d)_$__{new,,}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ الملفين تاريخهم 2026-10-29 بـ touch -d)
$ bash ~/lab/bin/rename0.sh; ls
My Trip Photo.JPG  ->  20261029_my-trip-photo.jpg
Notes 2026.txt  ->  20261029_notes-2026.txt
20261029_my-trip-photo.jpg
20261029_notes-2026.txt
$ bash ~/lab/bin/rename0.sh; ls
20261029_my-trip-photo.jpg
20261029_notes-2026.txt
~~~

**ليه كده:** [[date -r FILE]] بيطبع تاريخ آخر تعديل للملف نفسه مش تاريخ النهارده، و [[+%Y%m%d]] بيطلّعه ٨ أرقام لازقين. الـ regex [[^[0-9]{8}_]] معناه: الاسم بيبدأ بـ ٨ أرقام وبعدهم [[_]]، وده بالظبط الشكل الجديد، فالتشغيلة التانية بتعدّي الملفين ومبتطبعش حاجة.

**الغلطة اللي بتحصل:** تغيّر الشكل وتنسى الـ regex. ده سكربت غيّر سطر التاريخ بس وساب الـ regex القديم بتاع [[2026-10-29_]]، واتشغّل مرتين:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ bash ~/lab/bin/rename0-noregex.sh; bash ~/lab/bin/rename0-noregex.sh; ls
My Trip Photo.JPG  ->  20261029_my-trip-photo.jpg
20261029_my-trip-photo.jpg  ->  20261029_20261029_my-trip-photo.jpg
20261029_20261029_my-trip-photo.jpg
~~~

الـ regex القديم مبقاش بيعرف الاسم الجديد، فالتشغيلة التانية حطت تاريخ تاني قدام الاسم. أي سكربت بيغيّر أسامي لازم يعرف شغله القديم، وإلا كل تشغيلة بتزوّد.` },
            { lvl: 'تطبيق', t: R`undo: كل [[mv]] يكتب سطر في [[rename-undo.sh]] بـ [[printf 'mv -n -- %q %q\n' "$new" "$f"]].`, done: R`[[cat rename-undo.sh]] فيه أسامي زي [[My\ Trip\ Photo.JPG]]، و [[bash rename-undo.sh]] بيرجّع الأسامي الأصلية و [[ls]] زي ما كان قبل خالص. [[%q]] هو اللي بيحمي المسافات وعلامات التنصيص.`, sol: R`~~~bash rename.sh
#!/usr/bin/env bash
# rename.sh: spaces become -, names lowercase, file date first. -n = dry run. Writes rename-undo.sh to go back.
set -euo pipefail
DRY_RUN=0
[[ "$__{1:-}" == "-n" ]] && DRY_RUN=1
UNDO=rename-undo.sh
shopt -s nullglob
(( DRY_RUN )) || printf '#!/usr/bin/env bash\n' > "$UNDO"

for f in *; do
  [[ -f "$f" ]] || continue
  [[ "$f" == "$__{0##*/}" || "$f" == "$UNDO" ]] && continue
  [[ "$f" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}_ ]] && continue
  new="$__{f// /-}"
  new="$(date -r "$f" +%F)_$__{new,,}"
  if [[ -e "$new" ]]; then
    echo "skip: $new already exists" >&2
    continue
  fi
  echo "$f  ->  $new"
  if (( ! DRY_RUN )); then
    mv -n -- "$f" "$new"
    printf 'mv -n -- %q %q\n' "$new" "$f" >> "$UNDO"
  fi
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ before.txt = ناتج ls قبل التشغيل)
$ bash ~/lab/bin/rename1.sh
My Trip Photo.JPG  ->  2026-10-29_my-trip-photo.jpg
Notes 2026.txt  ->  2026-10-29_notes-2026.txt
it's done.md  ->  2026-10-29_it's-done.md
$ cat rename-undo.sh
#!/usr/bin/env bash
mv -n -- 2026-10-29_my-trip-photo.jpg My\ Trip\ Photo.JPG
mv -n -- 2026-10-29_notes-2026.txt Notes\ 2026.txt
mv -n -- 2026-10-29_it\'s-done.md it\'s\ done.md
$ bash rename-undo.sh; rm rename-undo.sh; ls | diff ../before.txt - && echo "same as before"
same as before
~~~

**ليه كده:**
- [[%q]] في printf بيكتب النص بالشكل اللي bash يقراه تاني زي ما هو: المسافة بقت [[\ ]] والعلامة [[']] بقت [[\']]. فلما [[bash rename-undo.sh]] قرا الملف، كل [[mv]] خد اسمين بالظبط.
- الملف بيتعمل من الأول في أول كل تشغيلة حقيقية ([[>]] مش [[>>]])، والسطور بتتزود جوه اللوب بـ [[>>]]. ومع [[-n]] مبيتكتبش خالص، لأن مفيش حاجة اتنقلت عشان ترجع.
- السكربت بيعدّي ملف الـ undo نفسه، وإلا كان هيغيّر اسمه هو كمان.
- [[diff]] بين ls قبل وبعد مطلعش حاجة، فطبع [[same as before]].

**الغلطة اللي بتحصل:** تكتب السطر بـ [[%s]] بدل [[%q]]:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ printf 'mv -n -- %s %s\n' "2026-10-29_it's-done.md" "it's done.md" > bad-undo.sh; cat bad-undo.sh; bash bad-undo.sh; echo "exit=$?"
mv -n -- 2026-10-29_it's-done.md it's done.md
mv: cannot stat '2026-10-29_its-done.md its': No such file or directory
exit=1
~~~

العلامتين [[']] اللي في الاسمين قفلوا على بعض: bash اعتبر اللي بينهم نص واحد وشال العلامات، فـ mv دوّر على ملف اسمه [[2026-10-29_its-done.md its]]، ومفيش ملف بالاسم ده، فالـ undo وقع ومرجّعش حاجة. ولو الاسم فيه مسافة بس، المسافة هتقسمه لكلمتين.` },
            { lvl: 'تحدي', t: R`شغّله على كل الفولدرات اللي جوه (الملفات بس) بـ [[find . -type f -print0]] و [[while read -d '']]، والتغيير على اسم الملف من غير الفولدر ([[$__{p##*/}]] و [[$__{p%/*}]]).`, done: R`[[find . -type f -name '* *']] مبيطبعش حاجة، وعدد الملفات قبل وبعد زي ما هو. وملفين هيبقوا نفس الاسم (زي [["A B.txt"]] و [[a-b.txt]] في نفس الفولدر ونفس اليوم) واحد منهم بيطلع skip ومحدش بيتمسح.`, sol: R`~~~bash rename-tree.sh
#!/usr/bin/env bash
# rename-tree.sh [-n]: like rename.sh, but for every file in every folder below here (folder names stay)
set -euo pipefail
DRY_RUN=0
[[ "$__{1:-}" == "-n" ]] && DRY_RUN=1
self="$__{0##*/}"
renamed=0 skipped=0

while IFS= read -r -d '' p; do
  dir="$__{p%/*}" base="$__{p##*/}"
  [[ "$base" == "$self" ]] && continue
  [[ "$base" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}_ ]] && continue
  new="$__{base// /-}"
  new="$(date -r "$p" +%F)_$__{new,,}"
  if [[ -e "$dir/$new" ]]; then
    echo "skip: $dir/$new already exists" >&2
    skipped=$((skipped + 1))
    continue
  fi
  echo "$p  ->  $dir/$new"
  [[ $DRY_RUN -eq 1 ]] || mv -n -- "$p" "$dir/$new"
  renamed=$((renamed + 1))
done < <(find . -type f -print0)
echo "renamed $renamed, skipped $skipped"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ ٥ ملفات في ٣ فولدرات، منهم A B.txt و a-b.txt في نفس الفولدر)
$ find . -type f | wc -l; bash ~/lab/bin/rename2.sh
5
./Trip 2026/A B.txt  ->  ./Trip 2026/2026-10-29_a-b.txt
skip: ./Trip 2026/2026-10-29_a-b.txt already exists
./Trip 2026/raw/IMG 01.JPG  ->  ./Trip 2026/raw/2026-10-29_img-01.jpg
./top file.txt  ->  ./2026-10-29_top-file.txt
./docs/Big File.PDF  ->  ./docs/2026-10-29_big-file.pdf
renamed 4, skipped 1
$ find . -type f -name '* *'; find . -type f | wc -l; find . -type f | sort
5
./2026-10-29_top-file.txt
./Trip 2026/2026-10-29_a-b.txt
./Trip 2026/a-b.txt
./Trip 2026/raw/2026-10-29_img-01.jpg
./docs/2026-10-29_big-file.pdf
~~~

**ليه كده:**
- [[find . -type f -print0]] بيطبع كل مسار وبعده بايت صفر بدل سطر جديد، و [[read -r -d '']] بيقرا لحد البايت ده. فاسم فيه مسافة أو حتى سطر جديد بيوصل كامل.
- [[$__{p%/*}]] بيشيل آخر [[/]] وكل اللي بعدها فيفضل الفولدر، و [[$__{p##*/}]] بيشيل كل اللي قبل آخر [[/]] فيفضل اسم الملف. التغيير على الاسم بس، فـ [[Trip 2026]] فضل زي ما هو، و [[find . -type f -name '* *']] مطبعش حاجة لأن [[-type f]] بيدور على ملفات بس.
- [[A B.txt]] و [[a-b.txt]] الاتنين هيبقوا [[2026-10-29_a-b.txt]]. الأول اتنقل، والتاني لقى الاسم موجود فطلع skip، وعدد الملفات فضل ٥ قبل وبعد.
- اللوب بياخد الدخل من [[< <(find ...)]] مش من pipe، عشان العدادات تفضل في الشيل الأساسي وتتطبع صح في الآخر.

**الغلطة اللي بتحصل:** تكتبها [[find ... | while read]]. اللوب بيشتغل في subshell، والعداد بيضيع لما يخلص:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ فولدر فيه ملفين)
$ n=0; find . -type f -print0 | while IFS= read -r -d '' p; do n=$((n + 1)); done; echo "n=$n"
n=0
$ n=0; while IFS= read -r -d '' p; do n=$((n + 1)); done < <(find . -type f -print0); echo "n=$n"
n=2
~~~

نفس اللوب لفّ على الملفين في الحالتين، بس مع الـ pipe الـ n اللي اتزود كان في subshell ومات معاه.` },
          ],
          flag: "script",
          mac: ["diff", R`[[$__{new,,}]] محتاج bash 4 (على الماك [[brew install bash]]، أو بدّلها بـ [[tr '[:upper:]' '[:lower:]']]). و [[date -r ملف]] موجودة في date بتاع الماك كمان.`],
          deep: {
            why: "فولدر صور من الموبايل أو ملفات نازلة من النت، أسامي فيها مسافات وكابيتال، وكل مرة تكتب اسم منهم في الترمنال محتاج علامات تنصيص، وترتيبها مش بالتاريخ. تغيير مئات الأسامي بإيدك مستحيل، وبسكربت ثواني.",
            how: R`امشي عليه سطر سطر. [[-n]] بتتقري من [[$__{1:-}]] (بالقيمة الافتراضية عشان [[set -u]] ميوقفش لو مفيش argument). و nullglob عشان الفولدر الفاضي.

في اللوب، تلات أسباب يتعدّى بيها الملف بـ [[continue]]: مش ملف عادي (فولدر مثلًا)، أو هو السكربت نفسه ([[$__{0##*/}]] اسم السكربت من غير مساره، لو كان في نفس الفولدر)، أو اسمه بيبدأ بتاريخ (اتسمّى قبل كده).

الاسم الجديد بيتبني على خطوتين: المسافات شرط، وبعدين التاريخ وشرطة تحتية والاسم سمول.

ولو الاسم الجديد موجود، رسالة على stderr ويتعدّى. وفي آخر سطر: لو تجربة، الشرط ([[$DRY_RUN -eq 1]]) بيرجع صح فالـ mv اللي بعد [[||]] ميتنفذش؛ لو مش تجربة، الشرط بيرجع غلط فالـ [[||]] بتنفّذ الـ mv.`,
            when: "فولدر صور أو مستندات قبل ما ترفعه أو تأرشفه. وغيّر القواعد على مزاجك: شيل التاريخ، أو استبدل الأقواس، أو رقّم الملفات بـ [[printf '%03d']].",
            mistakes: R`تشغيله في فولدر غلط من غير [[-n]] (زي الـ home نفسه). وتشغيله على فولدر مشروع كود: أسامي الملفات مستخدمة جوه الكود في الـ imports وهتبوظ. ونسيان [[mv -n]] والفحص اللي قبله. وخلي بالك إن البروفة مش بتكشف إن ملفين هيبقوا نفس الاسم، لأن ولا واحد اتغير لسه؛ التشغيل الحقيقي بيتخطى التاني ويقولك.`
          },
          teach: R`## الفكرة

السكربت بيلف على كل ملف في الفولدر اللي انت فيه، ويبني له اسم جديد (مسافات ← شرط، سمول، والتاريخ في الأول)، ويغيّره بـ [[mv]] لو الاسم الجديد فاضي. اتجرب في container أوبونتو 24.04 (bash 5.2) على:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، coreutils 9.4، يوزر bob، والنهارده 2026-12-24؛ rename.sh هو الـ example ومنسوخ في نفس الفولدر)
$ touch "My Trip Photo.JPG" "Report Final.PDF" notes.txt
touch -d 2026-09-28 "My Trip Photo.JPG"
mkdir sub; ls -l --time-style=+%F
total 8
-rw-r--r-- 1 bob bob    0 2026-09-28 My Trip Photo.JPG
-rw-r--r-- 1 bob bob    0 2026-12-24 Report Final.PDF
-rw-r--r-- 1 bob bob    0 2026-12-24 notes.txt
-rwxr-xr-x 1 bob bob  588 2026-12-24 rename.sh
drwxr-xr-x 2 bob bob 4096 2026-12-24 sub
~~~

([[touch -d]] بيغيّر تاريخ آخر تعديل، عشان نشوف التاريخ في الاسم.)

---

## ١. البروفة: [[-n]]

~~~bash
DRY_RUN=0
[[ "$__{1:-}" == "-n" ]] && DRY_RUN=1
~~~

[[$__{1:-}]] أول argument أو فاضي. من غير [[:-]] و [[set -u]] شغال، التشغيل من غير arguments كان هيقع:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، coreutils 9.4، يوزر bob، والنهارده 2026-12-24)
$ bash -uc '[[ "$1" == "-n" ]] && echo dry'
bash: line 1: $1: unbound variable
~~~

و [[[[ ... == ... ]]]] مقارنة نصوص، و [[&&]] لو صح خلّي [[DRY_RUN=1]].

---

## ٢. [[shopt -s nullglob]]

لو الفولدر فاضي، [[*]] من غير nullglob بتفضل [[*]] حرفيًا واللوب يلف مرة على اسم مش موجود. مع nullglob بتختفي.

---

## ٣. التلات [[continue]]

~~~bash
[[ -f "$f" ]] || continue
[[ "$f" == "$__{0##*/}" ]] && continue
[[ "$f" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}_ ]] && continue
~~~

[[continue]] يعني «سيب الملف ده وروح للي بعده».

| السطر | بيعدّي إيه |
|---|---|
| [[-f "$f"]] مش صح | أي حاجة مش ملف عادي (الفولدر [[sub]] في التجربة) |
| [[$__{0##*/}]] | السكربت نفسه: [[##*/]] بتشيل كل حاجة لحد آخر [[/]]، فـ [[/home/ali/bin/rename.sh]] تبقى [[rename.sh]] |
| [[=~ ^[0-9]{4}-...]] | اسم بيبدأ بتاريخ زي [[2026-09-28_]]: اتسمّى قبل كده |

و [[=~]] مقارنة بـ regex: [[^]] أول الاسم، و [[[0-9]{4}]] ٤ أرقام، وبعدها شرطة ورقمين وهكذا.

---

## ٤. الاسم الجديد

~~~bash
new="$__{f// /-}"
new="$(date -r "$f" +%F)_$__{new,,}"
~~~

كل خطوة لوحدها على [[My Trip Photo.JPG]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، coreutils 9.4، يوزر bob، والنهارده 2026-12-24)
$ f="My Trip Photo.JPG"
echo "$__{f// /-}"
new="$__{f// /-}"; echo "$__{new,,}"
date -r "$f" +%F
My-Trip-Photo.JPG
my-trip-photo.jpg
2026-09-28
~~~

[[// /-]] استبدل **كل** مسافة بشرطة، و [[,,]] حوّل كله سمول، و [[date -r ملف]] (reference) تاريخ آخر تعديل للملف بدل النهارده.

---

## ٥. لو الاسم موجود

~~~bash
if [[ -e "$new" ]]; then
  echo "skip: $new already exists" >&2
  continue
fi
~~~

[[-e]] أي حاجة بالاسم ده موجودة. جرّبنا ملفين بيبقوا نفس الاسم:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، coreutils 9.4، يوزر bob، والنهارده 2026-12-24؛ فولدر تاني فيه ملفين بيبقوا نفس الاسم، وملف اسمه بيبدأ بشرطة)
$ touch -d 2026-09-29 "Report Final.PDF" "report final.pdf"; touch -- "-x File"
$ bash rename.sh; echo "exit=$?"
-x File  ->  2026-12-24_-x-file
Report Final.PDF  ->  2026-09-29_report-final.pdf
skip: 2026-09-29_report-final.pdf already exists
exit=0
$ ls
2026-09-29_report-final.pdf
2026-12-24_-x-file
rename.sh
report final.pdf
~~~

---

## ٦. السطر الأخير

~~~bash
echo "$f  ->  $new"
[[ $DRY_RUN -eq 1 ]] || mv -n -- "$f" "$new"
~~~

لو بروفة الشرط صح، فالـ [[||]] مبتنفّذش mv. لو مش بروفة، الشرط غلط فـ mv بيتنفذ. و [[mv -n]] (no-clobber) متكتبش فوق ملف موجود، و [[--]] نهاية الـ options: ملف اسمه [[-x File]] اتسمّى عادي [[2026-12-24_-x-file]] بدل ما mv يفهمه flag.

---

## ٧. التلات تشغيلات

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، coreutils 9.4، يوزر bob، والنهارده 2026-12-24)
$ bash rename.sh -n
My Trip Photo.JPG  ->  2026-09-28_my-trip-photo.jpg
Report Final.PDF  ->  2026-12-24_report-final.pdf
notes.txt  ->  2026-12-24_notes.txt
$ ls
My Trip Photo.JPG
Report Final.PDF
notes.txt
rename.sh
sub
$ bash rename.sh
My Trip Photo.JPG  ->  2026-09-28_my-trip-photo.jpg
Report Final.PDF  ->  2026-12-24_report-final.pdf
notes.txt  ->  2026-12-24_notes.txt
$ ls
2026-09-28_my-trip-photo.jpg
2026-12-24_notes.txt
2026-12-24_report-final.pdf
rename.sh
sub
$ bash rename.sh; echo "exit=$?"
exit=0
~~~

البروفة طبعت الخطة بس، و [[ls]] بعدها لسه بالأسامي القديمة. ومن غير [[-n]] نفس السطور، والأسامي اتغيّرت فعلًا ([[sub]] و [[rename.sh]] زي ما هم).

والتالتة مطبعتش حاجة وخرجت بـ 0، لأن كل ملف بقى اسمه بيبدأ بتاريخ.

> ملحوظة من التجربة: [[mv -n]] في أوبونتو 24.04 (coreutils 9.4) لما بيرفض يكتب فوق ملف بيطبع [[mv: not replacing 'mb']] ويرجع 1، ومع [[set -e]] ده كان هيوقف السكربت. عشان كده فحص [[-e]] اللي قبله مهم: mv عمره ما بيوصل للحالة دي.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، coreutils 9.4، يوزر bob، والنهارده 2026-12-24)
$ touch ma mb; mv -n ma mb; echo "exit=$?"
mv: not replacing 'mb'
exit=1
~~~

---

## الخلاصة

- أول تشغيل دايمًا [[-n]].
- كل ملف: اتأكد إنه ملف، ومش السكربت، ومش متسمّي قبل كده.
- الاسم: [[$__{f// /-}]] ثم [[$__{new,,}]] ثم [[date -r]].
- متكتبش فوق حاجة: فحص [[-e]] و [[mv -n --]].
- على الماك [[$__{new,,}]] محتاجة bash 4 ([[brew install bash]]) أو [[tr '[:upper:]' '[:lower:]']]، و [[date -r ملف]] موجودة هناك (من الـ man page).`,
          lines: [
            R`الوضع الصارم: [[-e]] يوقف السكربت أول ما أمر يفشل بدل ما يكمّل على غلط، و [[-u]] يعتبر استخدام متغير مش متعرّف غلطة (بدل ما يبقى نص فاضي بهدوء)، و [[-o pipefail]] يخلي الـ pipe يفشل لو أي أمر جواه فشل مش آخر واحد بس. في سكربت بيغيّر أسامي ملفات، الوقوف بدري أأمن من الكمالة.`,
            R`متغير بيقول إحنا في بروفة ولا لأ. [[0]] يعني التشغيل حقيقي والأسامي هتتغير فعلًا، والسطر اللي بعده بيخليه [[1]] لو اليوزر طلب بروفة. بنديله قيمة من الأول عشان [[set -u]] ميوقفش السكربت لما نقراه في الآخر.`,
            R`لو أول argument هو [[-n]] خلّي [[DRY_RUN=1]] (بروفة: اطبع بس متغيّرش). [[$__{1:-}]] معناها «قيمة أول argument، ولو مش موجود خليها فاضية»؛ من غير [[:-]] كان [[set -u]] هيوقف السكربت لما تشغّله من غير arguments. والـ [[&&]] بتنفّذ اللي بعدها بس لو المقارنة صح.`,
            R`[[shopt -s]] بيشغّل اختيار في bash، و nullglob معناه: لو النمط [[*]] ملقاش ولا ملف، يختفي خالص. من غيره، في فولدر فاضي اللوب كانت هتلف مرة واحدة على النص [[*]] نفسه كأنه اسم ملف.`,
            R`لف على كل اسم في الفولدر الحالي (ملفات وفولدرات)، وفي كل لفة الاسم بيتحط في [[f]]. الـ [[*]] مش بيجيب الملفات المخفية اللي بتبدأ بنقطة، فدي مش هتتلمس.`,
            R`لو [[f]] مش ملف عادي (فولدر مثلًا) [[continue]] تنط للفة الجاية. [[-f]] بيسأل «ده ملف عادي؟»، و [[||]] بتنفّذ اللي بعدها بس لو الفحص فشل. و [[$f]] بين علامات تنصيص عشان الاسم اللي فيه مسافات يفضل حتة واحدة.`,
            R`لو الاسم ده هو اسم السكربت نفسه (لو حاطه في نفس الفولدر)، عدّيه عشان السكربت ميغيّرش اسم نفسه وهو شغال. [[$0]] هو المسار اللي اتشغّل بيه السكربت، و [[$__{0##*/}]] بتشيل كل اللي لحد آخر [[/]] فيفضل الاسم بس (زي [[rename.sh]]).`,
            R`[[=~]] بتقارن بـ regex، والنمط هنا: من أول الاسم أربع أرقام وشرطة ورقمين وشرطة ورقمين وبعدهم [[_]]، يعني شكل [[2026-09-28_]]. لو الاسم بيبدأ كده يبقى اتسمّى في تشغيلة قبل كده فبنعدّيه؛ من غير السطر ده، تشغيل السكربت مرتين كان هيحط تاريخين قدام الاسم.`,
            R`نسخة من الاسم كل مسافة فيها بقت [[-]]: [[$__{f// /-}]] يعني «في [[f]] استبدل كل ([[//]]) مسافة بشرطة». [[f]] نفسه مبيتغيرش، فلسه نقدر نستخدمه في الـ [[mv]] كاسم قديم.`,
            R`الاسم النهائي: [[date -r "$f" +%F]] بتطبع تاريخ آخر تعديل للملف نفسه بشكل [[2026-09-28]] (مش تاريخ النهارده)، وبعده [[_]]، وبعدين [[$__{new,,}]] يعني [[new]] بحروف سمول كلها. الـ [[$( )]] بتحط ناتج الأمر جوه النص.`,
            R`لو فيه حاجة اسمها زي الاسم الجديد بالظبط ([[-e]] = موجود، ملف أو فولدر)... ده بيحصل مثلًا لو [[A B.txt]] و [[a-b.txt]] الاتنين هيبقوا نفس الاسم بعد التحويل.`,
            R`...اطبع إننا هنسيبه. [[>&2]] بتبعت الرسالة لـ stderr (مكان الأخطاء) مش stdout، فلو حد بيحفظ ناتج السكربت في ملف تفضل التحذيرات ظاهرة قدامه ومتختلطش بقايمة التغييرات.`,
            R`...و [[continue]] تنط للملف الجاي من غير ما توصل للـ [[mv]]، فالملف ده والملف اللي موجود الاتنين يفضلوا زي ما هم ومفيش حاجة تتكتب فوق حاجة.`,
            R`[[fi]] بتقفل الـ [[if]] اللي بتفحص الاسم الموجود (هي [[if]] بالمقلوب).`,
            R`اطبع الاسم القديم والجديد جنب بعض، في البروفة وفي التشغيل الحقيقي. في البروفة ده الناتج الوحيد، فتشوف كل تغيير قبل ما يحصل.`,
            R`لو [[DRY_RUN]] بـ [[1]] الفحص صح فالـ [[||]] متنفّذش اللي بعدها (بروفة: مفيش تغيير). غير كده [[mv]] بيغيّر الاسم: [[-n]] (no-clobber) متكتبش فوق ملف موجود كشبكة أمان تانية، و [[--]] بتقول «خلصت الـ options» فاسم بيبدأ بـ [[-]] ميتفهمش على إنه option.`,
            R`[[done]] بتقفل لوب الـ [[for]]، والسكربت بيخلص بعد آخر ملف.`,
          ],
          sol: R`مع [[-n]] بيطبع سطر لكل ملف زي [[My Trip Photo.JPG  ->  2026-10-01_my-trip-photo.jpg]] (تاريخ النهارده لأنك لسه عاملهم بـ touch)، و [[ls]] بعدها بيوريك الأسامي القديمة زي ما هي. من غير [[-n]] نفس السطور، و [[ls]] بيوريك [[2026-10-01_my-trip-photo.jpg]] و [[2026-10-01_notes.txt]] و [[2026-10-01_report-final.pdf]]. والمرة التالتة مبيطبعش حاجة، لأن كل الأسامي بقت بتبدأ بتاريخ.

جرّبته على ملفين [[Report Final.PDF]] و [[report-final.pdf]] بنفس التاريخ: الأول اتسمّى، والتاني طلّع [[skip: 2026-09-29_report-final.pdf already exists]] وفضل زي ما هو. ولو عايز التاريخ يبقى تاريخ الصورة الحقيقي، استخدم [[touch -d 2026-09-28 file]] للتجربة، أو أداة بتقرا بيانات الصورة زي exiftool.`,
          ref: [
            { t: R`date(1): -r (تاريخ الملف) وأشكال التاريخ`, url: "https://man7.org/linux/man-pages/man1/date.1.html" },
            { t: R`bash(1): Parameter Expansion و printf %q و read -d`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`mv(1): -n و --`, url: "https://man7.org/linux/man-pages/man1/mv.1.html" },
          ],
          pre: [
            "bash/date +%F",
            "bash/${VAR/old/new} و ${VAR,,}",
            "bash/=~ و BASH_REMATCH",
          ],
        },
        {
          cmd: "organize.sh",
          title: "رتّب فولدر Downloads في فولدرات حسب النوع",
          desc: R`سكربت بيدخل فولدر (الافتراضي [[~/Downloads]]) ويوزّع الملفات في فولدرات حسب الامتداد: الصور في [[Images]]، والـ PDF والمستندات في [[Documents]]، والمضغوط في [[Archives]]، وهكذا، واللي مش معروف في [[Other]].

[[$__{1:-$HOME/Downloads}]] الفولدر من أول argument، ولو مفيش خد Downloads. و [[$__{f##*.}]] الامتداد (درس [[$__{VAR%.*} و $__{VAR##*.}]])، و [[$__{ext,,}]] سمول عشان [[JPG]] و [[jpg]] يبقوا واحد. و [[case]] بيختار الفولدر، و [[jpg|jpeg|png]] يعني أي واحد منهم.

السكربت بينقل بس ومبيمسحش، فكل حاجة ترجع بإيدك لو حبيت. ولو فيه ملف بنفس الاسم في الفولدر الهدف بيسيبه مكانه ويقولك. والملفات اللي من غير امتداد والمخفية والفولدرات مش بيلمسها.`,
          example: R`#!/usr/bin/env bash
# organize.sh [DIR]: رتّب الملفات في فولدرات حسب الامتداد
set -euo pipefail
DIR="$__{1:-$HOME/Downloads}"
cd "$DIR"
shopt -s nullglob

for f in *.*; do
  [[ -f "$f" ]] || continue
  ext="$__{f##*.}"
  case "$__{ext,,}" in
    jpg|jpeg|png|gif|webp|svg) folder="Images" ;;
    pdf|doc|docx|txt|md|xlsx|csv|pptx) folder="Documents" ;;
    zip|tar|gz|tgz|rar|7z) folder="Archives" ;;
    mp4|mkv|mov|mp3|wav|m4a) folder="Media" ;;
    deb|rpm|appimage|exe|msi|dmg|sh) folder="Installers" ;;
    *) folder="Other" ;;
  esac
  mkdir -p "$folder"
  if [[ -e "$folder/$f" ]]; then
    echo "skip (exists): $folder/$f" >&2
  else
    mv -- "$f" "$folder/"
    echo "$f -> $folder/"
  fi
done`,
          try: R`جرّبه على نسخة الأول: [[mkdir ~/lab/dl]] وجواه [[touch "Cat Pic.JPG" invoice.pdf backup.tar.gz song.mp3 weird.xyz README]]، وشغّل [[bash organize.sh ~/lab/dl]]، وبعدين [[find ~/lab/dl | sort]].`,
          practice: [
            { lvl: 'سريع', t: R`ضيف فولدر Code لـ [[py|js|json|html|css]].`, done: R`بعد [[touch app.py index.html]] وتشغيله، [[ls Code]] فيه الاتنين.`, sol: R`~~~bash organize.sh (السطر الجديد جوه case، قبل *)
    py|js|json|html|css) folder="Code" ;;
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash ~/lab/bin/organize0.sh .; ls Code
app.py -> Code/
index.html -> Code/
notes.txt -> Documents/
app.py
index.html
~~~

**ليه كده:** [[case]] بيجرّب الأنماط بالترتيب ويقف عند أول واحد ينفع، و [[|]] جوه النمط معناها «أو». الامتداد اتحوّل سمول قبلها بـ [[$__{ext,,}]]، فـ [[APP.PY]] كمان هيروح Code.

**الغلطة اللي بتحصل:** تحط السطر الجديد تحت [[*)]]. النمط [[*]] بيمسك أي حاجة، فاللي بعده عمره ما هيتجرّب:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ ext=py; case $ext in *) echo Other ;; py) echo Code ;; esac
Other
~~~` },
            { lvl: 'تطبيق', t: R`ضيف [[-n]]: بيطبع [[file -> Folder/]] من غير ما يعمل فولدرات ولا ينقل حاجة.`, done: R`بعد [[bash organize.sh -n ~/lab/dl]]، [[find ~/lab/dl -mindepth 1 -type d]] مبيطبعش حاجة، و [[ls ~/lab/dl]] زي ما هو.`, sol: R`~~~bash organize.sh (الإضافات)
# organize.sh [-n] [DIR]: sort files into folders by extension. -n = only show what would move
DRY=0
[[ "$__{1:-}" == "-n" ]] && { DRY=1; shift; }
# ... and inside the loop, right after esac and BEFORE mkdir:
  if (( DRY )); then echo "$f -> $folder/"; continue; fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ ~/lab/dl فيه ٥ ملفات)
$ bash ~/lab/bin/organize1.sh -n ~/lab/dl; find ~/lab/dl -mindepth 1 -type d; ls ~/lab/dl
app.js -> Code/
data.bin -> Other/
photo.JPG -> Images/
report.pdf -> Documents/
song.mp3 -> Media/
app.js
data.bin
photo.JPG
report.pdf
song.mp3
~~~

**ليه كده:**
- [[shift]] بيشيل [[-n]] من الـ arguments، فالفولدر رجع [[$1]] تاني، والسطر [[DIR="$__{1:-$HOME/Downloads}"]] شغال من غير تعديل.
- [[continue]] قبل [[mkdir]] و [[mv]]، فوضع التجربة بيطبع ويروح للملف اللي بعده. [[find -mindepth 1 -type d]] مطبعش حاجة: مفيش فولدر اتعمل، و ls زي ما هو.

**الغلطة اللي بتحصل:** تحط سطر الـ DRY بعد [[mkdir -p]]. ده نفس السكربت والسطرين متبدلين:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ ~/lab/dl2 فيه ملفين)
$ bash ~/lab/bin/organize1-late.sh -n ~/lab/dl2; find ~/lab/dl2 -mindepth 1 -type d | sort
photo.JPG -> Images/
report.pdf -> Documents/
/home/ali/lab/dl2/Documents
/home/ali/lab/dl2/Images
~~~

مفيش ملف اتنقل، بس وضع التجربة ساب فولدرات فاضية. التجربة لازم متغيرش أي حاجة، ولا فولدر.` },
            { lvl: 'تحدي', t: R`بدل skip لو الاسم موجود، سمّيه [[invoice (1).pdf]] وبعده [[invoice (2).pdf]] (الاسم من [[$__{f%.*}]] والامتداد من [[$__{f##*.}]]). شغّله، واعمل [[invoice.pdf]] تاني وشغّله تاني.`, done: R`[[ls Documents]] فيه [[invoice.pdf]] و [[invoice (1).pdf]]، ومحدش اتكتب فوقه (عدد الملفات قبل وبعد زي ما هو). وملف من غير امتداد زي README لسه بيروح Other.`, sol: R`~~~bash organize.sh
#!/usr/bin/env bash
# organize.sh [DIR]: sort files into folders by extension; a name that's taken gets " (1)", " (2)"...
set -euo pipefail
DIR="$__{1:-$HOME/Downloads}"
cd "$DIR"
shopt -s nullglob

free_name() {            # free_name FOLDER FILE: prints a name in FOLDER that isn't taken
  local folder=$1 f=$2 base ext n=1 try
  [[ -e "$folder/$f" ]] || { printf '%s\n' "$f"; return; }
  base="$__{f%.*}" ext="$__{f##*.}"
  while :; do
    try="$base ($n).$ext"
    [[ -e "$folder/$try" ]] || { printf '%s\n' "$try"; return; }
    n=$((n + 1))
  done
}

for f in *; do
  [[ -f "$f" ]] || continue
  [[ "$f" == "$__{0##*/}" ]] && continue
  if [[ "$f" == *.* ]]; then ext="$__{f##*.}"; else ext=""; fi
  case "$__{ext,,}" in
    py|js|json|html|css) folder="Code" ;;
    jpg|jpeg|png|gif|webp|svg) folder="Images" ;;
    pdf|doc|docx|txt|md|xlsx|csv|pptx) folder="Documents" ;;
    zip|tar|gz|tgz|rar|7z) folder="Archives" ;;
    mp4|mkv|mov|mp3|wav|m4a) folder="Media" ;;
    deb|rpm|appimage|exe|msi|dmg|sh) folder="Installers" ;;
    *) folder="Other" ;;
  esac
  mkdir -p "$folder"
  target=$(free_name "$folder" "$f")
  mv -n -- "$f" "$folder/$target"
  echo "$f -> $folder/$target"
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ في الأول invoice.pdf و README و photo.png)
$ bash ~/lab/bin/organize2.sh .; touch invoice.pdf; bash ~/lab/bin/organize2.sh .; touch invoice.pdf; bash ~/lab/bin/organize2.sh .
README -> Other/README
invoice.pdf -> Documents/invoice.pdf
photo.png -> Images/photo.png
invoice.pdf -> Documents/invoice (1).pdf
invoice.pdf -> Documents/invoice (2).pdf
$ ls Documents Other Images; find . -type f | wc -l
Documents:
invoice (1).pdf
invoice (2).pdf
invoice.pdf

Images:
photo.png

Other:
README
5
~~~

**ليه كده:**
- [[free_name]] بيرجّع الاسم زي ما هو لو مش موجود. لو موجود، بيقسمه: [[$__{f%.*}]] الاسم من غير آخر امتداد و [[$__{f##*.}]] الامتداد، ويجرّب [[(1)]] وبعده [[(2)]] لحد ما يلاقي اسم فاضي.
- [[mv -n]] حماية تانية: لو حاجة ظهرت بالاسم ده بين الفحص والنقل، مش هيكتب فوقها.
- اللوب بقى [[for f in *]] بدل [[*.*]]، والملف اللي من غير نقطة امتداده فاضي فبيروح Other. عدد الملفات ٥ في الآخر: invoice تلات مرات و photo و README.

**الغلطة اللي بتحصل:** السكربت الأصلي فيه حاجتين بيبانوا هنا: [[*.*]] مبيشوفش README خالص، والاسم الموجود بيطلع skip ويفضل برا:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ Documents فيه invoice.pdf من قبل)
$ bash ~/lab/bin/organize.sh .; ls
skip (exists): Documents/invoice.pdf
Documents
README
invoice.pdf
~~~` },
          ],
          flag: "script",
          mac: ["diff", R`[[$__{ext,,}]] محتاج bash 4 ([[brew install bash]]). وعلى الماك ضيف [[heic]] للصور و [[pkg]] للـ Installers.`],
          deep: {
            why: "Downloads بيبقى فيه مئات الملفات من شهور، والدوران فيه بيضيع وقت. والترتيب بإيدك ممل لدرجة إنك مش هتعمله. سكربت بتشغّله مرة في الأسبوع (أو من cron) بيخليه مترتب دايمًا.",
            how: R`[[cd "$DIR"]] بيدخل الفولدر، ومع [[set -e]] لو الفولدر مش موجود السكربت يقف قبل ما ينقل أي حاجة في مكان غلط.

[[*.*]] أي اسم فيه نقطة، فالملفات اللي من غير امتداد (زي README) مش بتدخل. والملفات المخفية مش بتدخل أصلًا لأن [[*]] مش بتمسكها. و [[-f]] بيعدّي الفولدرات اللي في اسمها نقطة.

[[backup.tar.gz]] امتداده عند السكربت [[gz]] (اللي بعد آخر نقطة)، وده موجود في Archives فمفيش مشكلة.

و [[mkdir -p]] بيعمل الفولدر أول مرة بس. والفحص قبل mv لأن mv العادي بيكتب فوق الملف القديم من غير ما يسأل.

ولو عايز تضيف نوع: زوّد الامتداد في السطر المناسب، أو سطر جديد بفولدر جديد قبل [[*)]].`,
            when: "Downloads و Desktop، وفولدر ملفات نازلة من شات أو إيميل. وممكن تشغّله من cron كل يوم (درس [[cron للسكربت]]).",
            mistakes: R`تشغيله على فولدر مشروع، فيفصل ملفات الكود عن بعض ويبوّظ المشروع. ونسيان الفحص قبل mv، فملف قديم بنفس الاسم يضيع. ونسيان [[$__{ext,,}]]، فالـ JPG الكابيتال يروح Other.`
          },
          teach: R`## الفكرة

السكربت بيدخل فولدر، ولكل ملف فيه امتداد بيقرر يروح أنهي فولدر بـ [[case]]، وبعدين ينقله لو مفيش ملف بنفس الاسم هناك. اتجرب في container أوبونتو 24.04 على فولدر تجربة فيه:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob، والسكربت في ~/bin/organize.sh)
$ touch "Cat Pic.JPG" invoice.pdf backup.tar.gz song.mp3 weird.xyz README .hidden.txt
mkdir old.stuff
ls -A
.hidden.txt
Cat Pic.JPG
README
backup.tar.gz
invoice.pdf
old.stuff
song.mp3
weird.xyz
~~~

---

## ١. [[DIR="$__{1:-$HOME/Downloads}"]] و [[cd "$DIR"]]

أول argument، ولو مفيش خد [[~/Downloads]]. و [[cd]] مع [[set -e]]: لو الفولدر مش موجود السكربت يقف قبل ما ينقل حاجة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob، والسكربت في ~/bin/organize.sh)
$ bash ~/bin/organize.sh /nope; echo "exit=$?"
/home/bob/bin/organize.sh: line 5: cd: /nope: No such file or directory
exit=1
~~~

---

## ٢. [[for f in *.*]]

[[*.*]] أي اسم فيه نقطة. فـ [[README]] مش هيدخل (ملوش امتداد)، و [[.hidden.txt]] مش هيدخل لأن [[*]] مبتمسكش الأسامي اللي بتبدأ بنقطة. و [[old.stuff]] فولدر في اسمه نقطة، فهيدخل اللوب، والسطر اللي بعده بيعدّيه:

~~~bash
[[ -f "$f" ]] || continue
~~~

يعني «لو مش ملف عادي، روح للي بعده».

---

## ٣. [[ext="$__{f##*.}"]]

[[##*.]] شيل من الأول لحد **آخر** نقطة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob، والسكربت في ~/bin/organize.sh)
$ f=backup.tar.gz; echo "$__{f##*.}"; echo "$__{f#*.}"
gz
tar.gz
~~~

و [[#*.]] (علامة واحدة) لحد **أول** نقطة كانت هتطلّع [[tar.gz]]. و [[gz]] موجود في Archives فتمام.

---

## ٤. [[case "$__{ext,,}" in]]

[[$__{ext,,}]] سمول ([[JPG]] ← [[jpg]]). و [[case]] بيقارن القيمة بكل سطر لحد ما يلاقي واحد مطابق:

~~~bash
case "$__{ext,,}" in
  jpg|jpeg|png|gif|webp|svg) folder="Images" ;;
  ...
  *) folder="Other" ;;
esac
~~~

| الحتة | معناها |
|---|---|
| [[jpg|jpeg|png]] | أي واحد منهم |
| [[)]] | نهاية النمط، وبعده الأوامر |
| [[;;]] | نهاية الأوامر بتاعة النمط ده |
| [[*)]] | أي حاجة تانية (لازم تبقى آخر واحد) |
| [[esac]] | نهاية الـ case ([[case]] بالمقلوب) |

---

## ٥. النقل

~~~bash
mkdir -p "$folder"
if [[ -e "$folder/$f" ]]; then
  echo "skip (exists): $folder/$f" >&2
else
  mv -- "$f" "$folder/"
  echo "$f -> $folder/"
fi
~~~

[[mkdir -p]] أول مرة بس. والفحص لأن [[mv]] العادي بيكتب فوق الملف القديم من غير ما يسأل. و [[--]] عشان اسم بيبدأ بشرطة. و [[$folder/]] بالـ [[/]] في الآخر يعني «جوه الفولدر ده».

---

## ٦. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob، والسكربت في ~/bin/organize.sh)
$ bash ~/bin/organize.sh ~/lab/dl
Cat Pic.JPG -> Images/
backup.tar.gz -> Archives/
invoice.pdf -> Documents/
song.mp3 -> Media/
weird.xyz -> Other/
~~~

(الترتيب حسب لغة الجهاز؛ هنا الكابيتال جه الأول.) و [[find]] بيطبع كل حاجة تحت الفولدر، و [[sort]] يرتّبها:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob، والسكربت في ~/bin/organize.sh)
$ find ~/lab/dl | sort
/home/bob/lab/dl
/home/bob/lab/dl/.hidden.txt
/home/bob/lab/dl/Archives
/home/bob/lab/dl/Archives/backup.tar.gz
/home/bob/lab/dl/Documents
/home/bob/lab/dl/Documents/invoice.pdf
/home/bob/lab/dl/Images
/home/bob/lab/dl/Images/Cat Pic.JPG
/home/bob/lab/dl/Media
/home/bob/lab/dl/Media/song.mp3
/home/bob/lab/dl/Other
/home/bob/lab/dl/Other/weird.xyz
/home/bob/lab/dl/README
/home/bob/lab/dl/old.stuff
~~~

و [[README]] و [[.hidden.txt]] و [[old.stuff]] فضلوا مكانهم. وبعد [[touch invoice.pdf]] (ملف جديد بنفس الاسم) وتشغيل تاني، السكربت عدّاه ومكتبش فوق القديم:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، LANG=C.UTF-8، يوزر bob، والسكربت في ~/bin/organize.sh)
$ touch invoice.pdf; bash ~/bin/organize.sh ~/lab/dl; echo "exit=$?"
skip (exists): Documents/invoice.pdf
exit=0
~~~

---

## الخلاصة

- [[$__{1:-...}]] فولدر افتراضي، و [[cd]] مع [[set -e]] يحمي من فولدر غلط.
- [[$__{f##*.}]] الامتداد، و [[,,]] سمول، و [[case]] يختار الفولدر.
- بينقل بس ومبيكتبش فوق حاجة.
- على الماك [[$__{ext,,}]] محتاجة bash 4 ([[brew install bash]])، وضيف [[heic]] و [[pkg]] (من الـ docs).`,
          lines: [
            R`الوضع الصارم: أي أمر يفشل يوقف السكربت ([[-e]])، والمتغير المش متعرّف غلطة ([[-u]])، والـ pipe يفشل لو أي جزء فيه فشل ([[pipefail]]). أهميته هنا في السطر التالت: لو الـ [[cd]] فشل، من غيره كان السكربت هيكمّل وينقل ملفات الفولدر اللي انت واقف فيه بالغلط.`,
            R`الفولدر اللي هيترتّب: [[$__{1:-$HOME/Downloads}]] يعني «أول argument لو اتبعت، وإلا [[~/Downloads]]». فـ [[organize.sh]] لوحدها ترتّب Downloads، و [[organize.sh ~/Desktop]] ترتّب الديسكتوب. والعلامات حوالين الكل عشان المسار اللي فيه مسافات.`,
            R`ادخل الفولدر، فكل الأسامي بعد كده (الملفات والفولدرات الجديدة) بتبقى جواه. لو الفولدر مش موجود [[cd]] بيفشل و [[set -e]] بيوقف السكربت هنا، قبل ما يلمس أي ملف في المكان الغلط.`,
            R`لو مفيش ولا اسم ماشي مع النمط، النمط يختفي بدل ما يفضل نص. من غيره، في فولدر مفيهوش ملفات بنقطة، اللوب كانت هتلف مرة على [[*.*]] نفسها كأنها اسم ملف.`,
            R`لف على كل اسم فيه نقطة، يعني ملف ليه امتداد زي [[report.pdf]]. الملفات اللي ملهاش امتداد خالص (زي [[Makefile]]) مش هتتلمس، والمخفية اللي بتبدأ بنقطة الـ [[*]] مش بتجيبها أصلًا.`,
            R`لو الاسم فولدر (زي فولدر اسمه [[my.photos]]) أو أي حاجة غير ملف عادي، [[continue]] تعدّيه. [[-f]] = «ملف عادي؟»، و [[||]] تنفّذ [[continue]] بس لو الإجابة لأ.`,
            R`[[$__{f##*.}]] بتشيل من أول الاسم لحد آخر نقطة، فيفضل الامتداد: [[photo.JPG]] تدّي [[JPG]]. ولو الاسم [[backup.tar.gz]] الناتج [[gz]] بس، لأن [[##]] بتشيل أطول حتة ممكنة لحد آخر نقطة.`,
            R`[[case]] بتقارن الامتداد بالأنماط اللي تحت بالترتيب، وأول نمط يركب هو اللي بيتنفّذ. [[$__{ext,,}]] الامتداد بحروف سمول، فـ [[JPG]] و [[jpg]] و [[Jpg]] كلهم يروحوا لنفس الفولدر من غير ما نكتب كل الأشكال.`,
            R`لو الامتداد واحد من امتدادات الصور دي يبقى الفولدر [[Images]]. الـ [[|]] جوه [[case]] معناها «أو»، والقوس [[)]] بيقفل قايمة الأنماط، و [[;;]] نهاية الحالة دي فمفيش حالة تانية بتتجرّب.`,
            R`المستندات (PDF و Word و Excel و PowerPoint ونصوص و Markdown و CSV) تروح [[Documents]]. نفس الشكل: أنماط بينها [[|]]، وبعدها الأمر، وبعدها [[;;]].`,
            R`الأرشيفات المضغوطة تروح [[Archives]]. و [[backup.tar.gz]] بتيجي هنا عن طريق [[gz]]، لأن الامتداد اللي طلّعناه هو اللي بعد آخر نقطة بس.`,
            R`ملفات الفيديو ([[mp4]] و [[mkv]] و [[mov]]) والصوت ([[mp3]] و [[wav]] و [[m4a]]) تروح [[Media]].`,
            R`ملفات التسطيب: [[deb]] و [[rpm]] و [[appimage]] للينكس، و [[exe]] و [[msi]] للويندوز، و [[dmg]] للماك، و [[sh]] سكربتات التسطيب، كلهم في [[Installers]].`,
            R`[[*]] بتركب على أي حاجة، ولأنها آخر حالة فهي بتمسك أي امتداد ملقاش مكان فوق، فيروح [[Other]]. من غيرها، [[folder]] كانت هتفضل بقيمتها من الملف اللي قبله فالملف يتنقل لفولدر غلط، أو في أول ملف متبقاش متعرّفة خالص و [[set -u]] يوقف السكربت.`,
            R`[[esac]] بتقفل الـ [[case]] (هي [[case]] بالمقلوب). لحد هنا [[folder]] فيها اسم الفولدر المناسب للملف ده.`,
            R`اعمل الفولدر، و [[-p]] معناها «لو موجود متعملش error»، فتشغيله مع كل ملف (أو تشغيل السكربت كذا مرة) ميوقفش السكربت بـ [[File exists]].`,
            R`لو فيه ملف بنفس الاسم جوه الفولدر ده من قبل (من تشغيلة فاتت مثلًا)... الفحص ده موجود لأن [[mv]] العادي كان هيكتب فوق الملف القديم ويضيّعه من غير ما يسأل.`,
            R`...متنقلوش، واطبع على stderr ([[>&2]]) إنه اتساب والسبب، فتعرف إن فيه ملفين بنفس الاسم تحلّهم بإيدك.`,
            R`[[else]]: الفرع ده بيتنفّذ لو مفيش ملف بنفس الاسم، يعني النقل أمان.`,
            R`انقل الملف جوه الفولدر. الـ [[/]] في آخر [[$folder/]] بتأكد إن ده فولدر، و [[--]] بتقفل الـ options فملف اسمه بيبدأ بشرطة (زي [[-notes.txt]]) ميتفهمش على إنه option لـ [[mv]].`,
            R`اطبع كل ملف راح فين، فتعرف السكربت عمل إيه بالظبط، ولو حاجة راحت مكان غلط تلاقيها بسرعة.`,
            R`[[fi]] بتقفل الـ [[if]] اللي بتختار بين «سيبه» و «انقله».`,
            R`[[done]] بتقفل اللوب، والسكربت بيخلص بعد آخر ملف.`,
          ],
          sol: R`بيطبع [[backup.tar.gz -> Archives/]] و [[Cat Pic.JPG -> Images/]] و [[invoice.pdf -> Documents/]] و [[song.mp3 -> Media/]] و [[weird.xyz -> Other/]]. و [[find]] بيوريك الفولدرات الجديدة وكل ملف جوه فولدره، و [[README]] لسه برّه لأنه من غير امتداد.

لو شغّلته تاني بعد ما تعمل [[touch ~/lab/dl/invoice.pdf]]، هيطبع [[skip (exists): Documents/invoice.pdf]] ويسيب النسخة الجديدة برّه. ولو طلّع [[bad substitution]]، انت على bash قديم (الماك).`,
          ref: [
            { t: R`bash(1): case والأنماط`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`mv(1): -n`, url: "https://man7.org/linux/man-pages/man1/mv.1.html" },
          ],
          pre: [
            "bash/case",
            "bash/${VAR%.*} و ${VAR##*.}",
            "bash/shopt -s nullglob",
          ],
        },
        {
          cmd: "cleanup-old.sh",
          title: "امسح الملفات الأقدم من N يوم، بأمان",
          desc: R`سكربت بيلاقي الملفات اللي آخر تعديل فيها أقدم من عدد أيام في فولدر معين (وكل اللي جواه)، ويعرضها. ومبيمسحش إلا لو كتبت [[--delete]] صريح في الآخر، فأول تشغيل دايمًا بيوريك هيمسح إيه.

[[$__{1:?$USAGE}]] و [[$__{2:?$USAGE}]] بيوقفوا السكربت برسالة الاستخدام لو الفولدر أو الأيام ناقصين. وقبل أي حاجة ٣ فحوصات أمان: الفولدر موجود، والأيام رقم بس ([[=~ ^[0-9]+$]])، والفولدر مش [[/]] نفسه. و [[find -mtime +7]] معناها «أقدم من ٧ أيام كاملة» (يعني ٨ أو أكتر).

الـ find اللي بيمسح هو نفس الـ find اللي بيعرض بنفس الشروط بالظبط، والفرق [[-delete]] بس في الآخر، فاللي شفته هو اللي هيتمسح.`,
          example: R`#!/usr/bin/env bash
# cleanup-old.sh DIR DAYS [--delete]: من غير --delete بيعرض بس
set -euo pipefail
USAGE="Usage: cleanup-old.sh DIR DAYS [--delete]"
DIR="$__{1:?$USAGE}"
DAYS="$__{2:?$USAGE}"
MODE="$__{3:-}"

[[ -d "$DIR" ]] || { echo "Not a folder: $DIR" >&2; exit 2; }
[[ "$DAYS" =~ ^[0-9]+$ ]] || { echo "DAYS must be a number" >&2; exit 2; }
[[ "$(cd "$DIR" && pwd)" != "/" ]] || { echo "Refusing to touch /" >&2; exit 2; }

find "$DIR" -type f -mtime +"$DAYS" -print
COUNT=$(find "$DIR" -type f -mtime +"$DAYS" | wc -l)

if [[ "$MODE" == "--delete" ]]; then
  find "$DIR" -type f -mtime +"$DAYS" -delete
  echo "Deleted $COUNT files older than $DAYS days"
else
  echo "$COUNT files would be deleted. Run again with --delete to delete them."
fi`,
          try: R`في [[~/lab]] اعمل فولدر files وجواه ملفات بتواريخ قديمة: [[touch -d "40 days ago" files/old.log]] و [[touch -d "8 days ago" files/eight.log]] و [[touch files/new.log]]. شغّل [[bash cleanup-old.sh files 7]]، وبعدين [[bash cleanup-old.sh files 30 --delete]]، وبعدين [[ls files]].`,
          practice: [
            { lvl: 'سريع', t: R`جرّب الحمايات: [[bash cleanup-old.sh / 1]] و [[bash cleanup-old.sh files abc]] ومن غير arguments، واطبع [[echo $?]] بعد كل واحد.`, done: R`الأول [[Refusing to touch /]] و [[2]] (وكمان [[/etc/..]] بيترفض لأن cd بيوصل لـ /)، والتاني [[DAYS must be a number]] و [[2]]، والتالت رسالة الـ Usage و [[1]] لأن [[$__{1:?}]] بيخرج بـ 1.`, sol: R`~~~bash
bash cleanup-old.sh / 1; echo "exit=$?"
bash cleanup-old.sh /etc/.. 1; echo "exit=$?"
bash cleanup-old.sh files abc; echo "exit=$?"
bash cleanup-old.sh; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash ~/lab/bin/cleanup-old.sh / 1; echo "exit=$?"
Refusing to touch /
exit=2
$ bash ~/lab/bin/cleanup-old.sh /etc/.. 1; echo "exit=$?"
Refusing to touch /
exit=2
$ bash ~/lab/bin/cleanup-old.sh files abc; echo "exit=$?"
DAYS must be a number
exit=2
$ bash ~/lab/bin/cleanup-old.sh; echo "exit=$?"
/home/ali/lab/bin/cleanup-old.sh: line 5: 1: Usage: cleanup-old.sh DIR DAYS [--delete]
exit=1
~~~

**ليه كده:**
- السكربت بيقارن الفولدر بعد [[cd "$DIR" && pwd]]، يعني المسار الحقيقي. [[/etc/..]] بيوصل لـ [[/]]، فاترفض زيه بـ 2.
- [[DAYS]] لازم يطابق [[^[0-9]+$]]، و abc مش أرقام فخرج 2.
- من غير arguments، [[$__{1:?MSG}]] بيطبع الرسالة ويخرج 1 قبل أي سطر تاني. الرسالة فيها [[1:]] لأن اسم المتغير اللي ناقص هو [[1]].

**الغلطة اللي بتحصل:** تفحص النص نفسه بدل المسار الحقيقي:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ DIR=/etc/..; [[ "$DIR" == "/" ]] && echo "refused" || echo "string check lets $DIR through"; (cd "$DIR" && pwd)
string check lets /etc/.. through
/
~~~

فحص النص عدّى [[/etc/..]]، مع إنه هو هو [[/]]. أي فحص لمسار خطير يتعمل على الناتج بعد [[cd]] أو [[realpath]].` },
            { lvl: 'تطبيق', t: R`بعد المسح، امسح الفولدرات اللي فضيت: [[find "$DIR" -mindepth 1 -type d -empty -delete]].`, done: R`لملف قديم في [[files/a/b/old.log]]: بعد [[--delete]]، [[find files]] بيطبع [[files]] بس. الفولدر نفسه لسه موجود لأن [[-mindepth 1]] بتحميه.`, sol: R`~~~bash cleanup-old.sh (السطر الجديد بعد المسح، جوه فرع --delete)
  find "$DIR" -mindepth 1 -type d -empty -delete
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ files/a/b/old.log عمره ٤٠ يوم، و files/keep/new.log جديد)
$ bash ~/lab/bin/cleanup1.sh files 30 --delete; find files
files/a/b/old.log
Deleted 1 files older than 30 days
files
files/keep
files/keep/new.log
~~~

**ليه كده:**
- [[-delete]] بيخلّي find يمشي من جوه لبرا (زي [[-depth]])، فـ [[b]] بيتمسح الأول، وبعدها [[a]] بقى فاضي فبيتمسح في نفس اللفة.
- [[keep]] متمسحش لأن فيه ملف جديد. التجربة هنا فيها ملف جديد عشان تبين الفرق: من غيره كان [[find files]] هيطبع [[files]] بس.
- [[-mindepth 1]] معناه «ابدأ من اللي جوه»، فـ [[files]] نفسه مبيتعدّش.

**الغلطة اللي بتحصل:** تنسى [[-mindepth 1]]. لما الفولدر يفضى كله، find بيمسحه هو كمان:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ e/x فولدرين فاضيين)
$ find e -type d -empty -delete; ls -d e; echo "exit=$?"
ls: cannot access 'e': No such file or directory
exit=2
~~~` },
            { lvl: 'تحدي', t: R`[[shrink.sh DIR MB]]: امسح الأقدم الأول لحد ما الفولدر يبقى MB ميجا أو أقل ([[du -sm]] و [[ls -1tr | head -1]]). جرّبه على ١٠ ملفات كل واحد 1 ميجا بتواريخ مختلفة ([[touch -d]]).`, done: R`بحد 5: [[du -sm DIR]] بعدها 5 أو أقل، والملفات اللي فاضلة هي الأحدث (قارن بـ [[ls -lt]]). وخد بالك إن [[du]] بيقرّب لفوق، فـ ١٠ ملفات 1 ميجا ممكن يطلعوا 11.`, sol: R`~~~bash shrink.sh
#!/usr/bin/env bash
# shrink.sh DIR MB: delete the oldest files in DIR (top level) until DIR is MB megabytes or less
set -euo pipefail
DIR="$__{1:?Usage: shrink.sh DIR MB}"
MAX="$__{2:?Usage: shrink.sh DIR MB}"
[[ -d "$DIR" ]] || { echo "Not a folder: $DIR" >&2; exit 2; }
[[ "$MAX" =~ ^[0-9]+$ ]] || { echo "MB must be a number" >&2; exit 2; }
[[ "$(cd "$DIR" && pwd)" != "/" ]] || { echo "Refusing to touch /" >&2; exit 2; }

size() { du -sm "$DIR" | cut -f1; }
while (( $(size) > MAX )); do
  oldest=$(ls -1tr -- "$DIR" | head -1)
  [[ -n "$oldest" ]] || break
  [[ -f "$DIR/$oldest" ]] || { echo "oldest entry is not a file: $oldest, stopping" >&2; exit 1; }
  rm -f -- "$DIR/$oldest"
  echo "deleted $oldest (now $(size) MB)"
done
echo "$DIR is $(size) MB (limit $MAX)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ ١٠ ملفات كل واحد 1 ميجا، f1 عمره يوم و f10 عمره ١٠ أيام)
$ du -sm box; bash ~/lab/bin/shrink.sh box 5
11	box
deleted f10.bin (now 10 MB)
deleted f9.bin (now 9 MB)
deleted f8.bin (now 8 MB)
deleted f7.bin (now 7 MB)
deleted f6.bin (now 6 MB)
deleted f5.bin (now 5 MB)
box is 5 MB (limit 5)
$ ls -lt --time-style=+%F box | tail -n +2
-rw-r--r-- 1 ali ali 1048576 2026-12-22 f1.bin
-rw-r--r-- 1 ali ali 1048576 2026-12-21 f2.bin
-rw-r--r-- 1 ali ali 1048576 2026-12-20 f3.bin
-rw-r--r-- 1 ali ali 1048576 2026-12-19 f4.bin
~~~

**ليه كده:**
- [[du -sm]] بيقرّب لفوق، فـ ١٠ ملفات كل واحد 1 ميجا طلعوا 11 (الفولدر نفسه بياخد مساحة صغيرة). عشان كده وقف عند 5 بعد ٦ ملفات مش ٥.
- [[ls -1tr]] بيرتّب من الأقدم للأحدث، و [[head -1]] بياخد الأقدم. f10 الأول وبعده f9 وهكذا، والباقي f1 لـ f4، وهم الأحدث زي ما [[ls -lt]] بيبين.
- لو الأقدم فولدر مش ملف بيقف بـ 1 بدل ما يمسح حاجة مش متأكد منها، ولو الفولدر فضي بيخرج من اللوب بـ break.

**الغلطة اللي بتحصل:** [[ls]] بيطبع الأسامي سطر سطر، فاسم فيه سطر جديد بيتقسم:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ ملف اسمه a ثم سطر جديد ثم b.bin، وهو الأقدم)
$ ls -1tr | head -1; ls -1tr | head -1 | od -c | head -2
a
0000000   a  \n
0000002
~~~

[[head -1]] خد [[a]] بس، ولو السكربت مسحه هيقول مش موجود ويقف. هنا الأسامي من عندك فمفيش مشكلة. لفولدر فيه أسامي من برا، استخدم [[find "$DIR" -maxdepth 1 -type f -printf '%T@ %p\0' | sort -zn]].` },
          ],
          flag: "script danger",
          mac: ["both", R`[[find -mtime]] و [[-delete]] شغالين على الماك. و [[touch -d]] في التجربة لينكس بس؛ على الماك [[touch -t 202608200000 files/old.log]] (السنة والشهر واليوم والساعة والدقيقة).`],
          deep: {
            why: "فولدرات بتكبر لوحدها: باك أب قديم، ولوجات، وملفات مؤقتة، وتحميلات. لو مفيش حاجة بتنضّفها، الديسك هيتملي في يوم. بس سكربت مسح غلطة واحدة فيه ممكن تمسح حاجات مهمة، عشان كده السكربت ده مبني على «اعرض الأول» و«ارفض أي حاجة غريبة».",
            how: R`الفحوصات اللي في الأول كل واحد سطر: الشرط، وبعده [[||]] وأقواس معقوفة [[{ ...; }]] فيها أكتر من أمر (رسالة وخروج). ده شكل مختصر لـ if.

[[$(cd "$DIR" && pwd)]] بيحوّل أي شكل للمسار ([[.]] أو [[../..]] أو [[/tmp/..]]) للمسار الحقيقي الكامل، فالفحص بيمسك [[/]] حتى لو اتكتب بطريقة ملتوية.

و [[-mtime +7]]: find بيحسب عمر الملف بالأيام الكاملة ويقرّب لتحت، و [[+7]] يعني أكبر من 7، فملف عمره ٧ أيام ونص مش داخل، وعمره ٨ داخل.

و [[-type f]] ملفات بس، فالفولدرات نفسها بتفضل حتى لو فضيت. و [[$COUNT]] بيتحسب قبل المسح عشان يطبع اتمسح كام.

ولو عايز تجربة من غير مسح خالص وانت بتعدّل السكربت، بدّل [[-delete]] بـ [[-print]].`,
            when: "فولدر باك أب (لو مش بيمسح القديم لوحده زي backup.sh)، و [[~/Downloads]]، وفولدرات temp و cache بتاعة أدوات. ومع cron بعد ما تتأكد من الأرقام.",
            mistakes: R`تشغيله على طول بـ [[--delete]] من غير ما تشوف القايمة. ورقم أيام غلط (0 مثلًا معناها أي حاجة أقدم من يوم!). ومتغير فاضي في المسار: من غير [[:?]] لو الـ argument نسيته، [[find ""]] بيطلّع error، بس في سكربتات تانية متغير فاضي في مسار [[rm]] بيبقى كارثة. ونسيان إن [[-mtime]] بيبص على آخر تعديل مش آخر فتح.`
          },
          teach: R`## الفكرة

[[cleanup-old.sh DIR DAYS]] بيعرض الملفات الأقدم من DAYS يوم، ومع [[--delete]] في الآخر بيمسحها. وقبل أي حاجة ٣ فحوصات أمان. اتجرب في container أوبونتو 24.04 على فولدر فيه ملفات بتواريخ مزيفة بـ [[touch -d]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، GNU find، يوزر bob، والسكربت في ~/bin/cleanup-old.sh؛ التواريخ متزيّفة بـ touch -d "8 days ago" وهكذا)
$ date +%F; ls -l --time-style=+%F files files/sub
2026-12-24
files:
total 4
-rw-r--r-- 1 bob bob    0 2026-12-16 eight.log
-rw-r--r-- 1 bob bob    0 2026-12-24 new.log
-rw-r--r-- 1 bob bob    0 2026-11-14 old.log
-rw-r--r-- 1 bob bob    0 2026-12-17 seven.log
drwxr-xr-x 2 bob bob 4096 2026-12-24 sub

files/sub:
total 0
-rw-r--r-- 1 bob bob 0 2026-11-04 deep.txt
~~~

[[old.log]] عمره ٤٠ يوم، وجوه [[sub]] ملف [[deep.txt]] عمره ٥٠ يوم.

---

## ١. الـ arguments

~~~bash
USAGE="Usage: cleanup-old.sh DIR DAYS [--delete]"
DIR="$__{1:?$USAGE}"
DAYS="$__{2:?$USAGE}"
MODE="$__{3:-}"
~~~

الرسالة في متغير عشان تتكتب مرة واحدة. [[:?]] للإجباري، و [[:-]] للاختياري (فاضي لو مش موجود):

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، GNU find، يوزر bob، والسكربت في ~/bin/cleanup-old.sh؛ من غير arguments، وبعدين بفولدر بس)
$ bash ~/bin/cleanup-old.sh; echo "exit=$?"
/home/bob/bin/cleanup-old.sh: line 5: 1: Usage: cleanup-old.sh DIR DAYS [--delete]
exit=1
$ bash ~/bin/cleanup-old.sh files; echo "exit=$?"
/home/bob/bin/cleanup-old.sh: line 6: 2: Usage: cleanup-old.sh DIR DAYS [--delete]
exit=1
~~~

---

## ٢. الفحوصات التلاتة

~~~bash
[[ -d "$DIR" ]] || { echo "Not a folder: $DIR" >&2; exit 2; }
[[ "$DAYS" =~ ^[0-9]+$ ]] || { echo "DAYS must be a number" >&2; exit 2; }
[[ "$(cd "$DIR" && pwd)" != "/" ]] || { echo "Refusing to touch /" >&2; exit 2; }
~~~

الشكل: الشرط، و [[||]] لو فشل، و [[{ ...; }]] بتجمع أمرين (رسالة وخروج). ولازم مسافة بعد [[{]] و [[;]] قبل [[}]].

| الفحص | معناه |
|---|---|
| [[-d]] | صح لو المسار موجود وهو فولدر، فملف عادي أو مسار غلط يترفض |
| [[^[0-9]+$]] | من أول النص لآخره أرقام بس، رقم واحد على الأقل |
| [[$(cd "$DIR" && pwd)]] | المسار الحقيقي الكامل، ومش [[/]] |

جرّبنا الـ regex: [[12]] رقم، و [[-1]] و [[1.5]] لأ. والفحص التالت: [[(cd /tmp/.. && pwd)]] طبع [[/]]، فـ [[/tmp/..]] اترفض زي [[/]] بالظبط. والـ [[cd]] جوه [[$( )]] بيحصل في subshell فمش بيغيّر مكان السكربت.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، GNU find، يوزر bob، والسكربت في ~/bin/cleanup-old.sh)
$ for d in 12 -1 1.5; do [[ $d =~ ^[0-9]+$ ]] && echo "$d: number" || echo "$d: no"; done
12: number
-1: no
1.5: no
$ (cd /tmp/.. && pwd)
/
$ bash ~/bin/cleanup-old.sh files abc; echo "exit=$?"
DAYS must be a number
exit=2
$ bash ~/bin/cleanup-old.sh nope 3; echo "exit=$?"
Not a folder: nope
exit=2
$ bash ~/bin/cleanup-old.sh / 1; echo "exit=$?"
Refusing to touch /
exit=2
$ bash ~/bin/cleanup-old.sh /tmp/.. 1; echo "exit=$?"
Refusing to touch /
exit=2
~~~

وكلهم exit 2، مختلف عن الـ 1 بتاع [[:?]]، فسكربت تاني بيشغّله يعرف نوع الغلطة.

---

## ٣. العرض والعد

~~~bash
find "$DIR" -type f -mtime +"$DAYS" -print
COUNT=$(find "$DIR" -type f -mtime +"$DAYS" | wc -l)
~~~

[[-type f]] ملفات بس، و [[-mtime +7]] آخر تعديل من **أكتر** من ٧ أيام كاملة (يعني ٨ أو أكتر)، و [[-print]] اطبع المسار. و [[wc -l]] عدد السطور، يعني عدد الملفات.

---

## ٤. المسح أو لأ

~~~bash
if [[ "$MODE" == "--delete" ]]; then
  find "$DIR" -type f -mtime +"$DAYS" -delete
  echo "Deleted $COUNT files older than $DAYS days"
else
  echo "$COUNT files would be deleted. Run again with --delete to delete them."
fi
~~~

نفس الـ find بنفس الشروط، و [[-delete]] بدل [[-print]]: اللي اتعرض هو اللي هيتمسح.

---

## ٥. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، GNU find، يوزر bob، والسكربت في ~/bin/cleanup-old.sh)
$ bash ~/bin/cleanup-old.sh files 7
files/eight.log
files/sub/deep.txt
files/old.log
3 files would be deleted. Run again with --delete to delete them.
~~~

[[seven.log]] (٧ أيام بالظبط) و [[new.log]] مش في القايمة، و [[deep.txt]] جوه فولدر فرعي اتمسك لأن find بيدخل الفولدرات.

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، GNU find، يوزر bob، والسكربت في ~/bin/cleanup-old.sh)
$ bash ~/bin/cleanup-old.sh files 30 --delete
files/sub/deep.txt
files/old.log
Deleted 2 files older than 30 days
$ find files
files
files/eight.log
files/sub
files/new.log
files/seven.log
~~~

و [[find files]] بعدها: [[eight.log]] و [[new.log]] و [[seven.log]] والفولدر [[sub]] فاضي (الفولدرات مش بتتمسح).

---

## الخلاصة

- الإجباري بـ [[:?]]، والاختياري بـ [[:-]].
- ٣ فحوصات قبل أي حاجة: فولدر، ورقم، ومش [[/]].
- [[-mtime +N]] = أكتر من N يوم كاملة.
- من غير [[--delete]] عرض بس، ومعاها نفس الـ find بـ [[-delete]].
- على الماك find و [[-delete]] زي ما هم، و [[touch -d]] بدّله بـ [[touch -t 202608200000 ملف]] (من الـ man page).`,
          lines: [
            R`الوضع الصارم: أي أمر يفشل يوقف السكربت ([[-e]])، والمتغير المش متعرّف غلطة ([[-u]])، والـ pipe يفشل لو أي جزء فيه فشل ([[pipefail]]). في سكربت ممكن يمسح، ده بيضمن إن غلطة صغيرة متتحولش لمسح على مسار غلط.`,
            R`رسالة الاستخدام في متغير واحد، لأنها هتتطبع من أكتر من مكان (لو الفولدر ناقص أو الأيام ناقصة). كده لو غيّرتها مرة تتغير في كل حتة.`,
            R`[[$__{1:?$USAGE}]] معناها «أول argument، ولو مش موجود أو فاضي اطبع رسالة الاستخدام على stderr ووقّف السكربت بـ exit code 1». فمستحيل يكمّل من غير فولدر ويشتغل على مسار فاضي.`,
            R`نفس الفكرة لتاني argument: عدد الأيام. من غيره، [[cleanup-old.sh /var/log]] لوحده كان هيوصل لـ [[find]] بـ [[-mtime +]] من غير رقم.`,
            R`تالت argument اختياري: [[$__{3:-}]] يعني «لو مش موجود خليه فاضي» (من غير [[:-]] كان [[set -u]] هيوقف السكربت). فاضي يبقى عرض بس، و [[--delete]] يبقى مسح فعلي. العرض هو الافتراضي عشان المسح ميحصلش بالغلط.`,
            R`لو [[DIR]] مش فولدر موجود ([[-d]]) نفّذ اللي جوه [[{ }]]: رسالة على stderr وخروج بـ [[2]]. الـ [[{ ...; }]] بتجمع أمرين يتنفّذوا مع بعض بعد [[||]]، والكود [[2]] متعارف عليه لـ «استخدام غلط».`,
            R`[[=~]] بتقارن بـ regex، والنمط معناه «من أول النص لآخره أرقام بس، رقم واحد على الأقل». فـ [[30]] تعدّي، و [[30d]] أو [[-1]] أو [[1.5]] تترفض برسالة وخروج قبل ما توصل لـ [[find]] وتعمل حاجة مش متوقعة.`,
            R`بيحسب المسار الحقيقي للفولدر: [[cd]] جوه [[$( )]] بيحصل في subshell فمكان السكربت مش بيتغير، و [[pwd]] بتطبع المسار الكامل. لو طلع [[/]] (حتى لو اتكتب [[/tmp/..]]) السكربت يرفض، لأن مسح الملفات القديمة من الـ root يبوّظ النظام.`,
            R`اعرض كل ملف عادي ([[-type f]]) آخر تعديل ليه ([[-mtime]]) من أكتر من DAYS يوم. find بيعد الأيام الكاملة ويرمي الكسر، فـ [[+30]] عمليًا يعني ٣١ يوم أو أكتر. و [[-print]] تطبع المسار، فتشوف القايمة قبل أي مسح.`,
            R`نفس الـ find من غير طباعة على الشاشة، والناتج داخل في pipe لـ [[wc -l]] اللي بيعد السطور، يعني عدد الملفات (سطر لكل ملف). و [[$( )]] بتحط الرقم في [[COUNT]] عشان نطبعه في الرسالة.`,
            R`لو التالت هو [[--delete]] بالظبط... أي حاجة تانية (حتى غلطة كتابة زي [[--delet]]) بتروح لفرع العرض، فالسكربت ميمسحش إلا لو اتطلب منه بشكل صريح.`,
            R`...نفس شروط الـ find اللي اتعرضت حرف بحرف ومعاها [[-delete]] في الآخر، فاللي هيتمسح هو بالظبط اللي شفته. و [[-delete]] لازم تيجي بعد الشروط؛ find بيقرا من الشمال لليمين، فلو اتحطت قبلهم بيمسح كل حاجة في الفولدر.`,
            R`...واطبع عدد الملفات اللي اتمسحت (الرقم اتحسب في [[COUNT]] قبل المسح) وعمرها، فيبقى عندك سجل باللي حصل.`,
            R`[[else]]: يعني مفيش [[--delete]]، فالتشغيل ده عرض بس ومفيش أي ملف بيتلمس.`,
            R`قول كام ملف كان هيتمسح، وإن المسح الحقيقي محتاج [[--delete]]، فاليوزر يراجع القايمة اللي فوق الأول وبعدين يقرر.`,
            R`[[fi]] بتقفل الـ [[if]] اللي بتختار بين المسح والعرض.`,
          ],
          sol: R`[[files 7]] بيطبع [[files/old.log]] و [[files/eight.log]] و [[2 files would be deleted. Run again with --delete to delete them.]]، و [[new.log]] مش في القايمة. و [[files 30 --delete]] بيطبع [[files/old.log]] و [[Deleted 1 files older than 30 days]]، و [[ls files]] بعدها: [[eight.log  new.log]].

جرّبته كمان بملف [[touch -d "7 days ago"]]: مطلعش مع [[7]]، لأن عمره ٧ أيام بالظبط و [[+7]] يعني أكتر من ٧. ومن غير arguments: [[cleanup-old.sh: line 5: 1: Usage: cleanup-old.sh DIR DAYS [--delete] ]] و exit 1، وبـ [[files abc]]: [[DAYS must be a number]] و exit 2، وبـ [[/ 1]]: [[Refusing to touch /]].`,
          ref: [
            { t: R`find(1): -mtime و -empty و -mindepth و -delete`, url: "https://man7.org/linux/man-pages/man1/find.1.html" },
            { t: R`du(1): -s و -m`, url: "https://man7.org/linux/man-pages/man1/du.1.html" },
          ],
          pre: [
            "bash/find",
            "bash/exit 0 و 1 و 2",
            "bash/${VAR:-default}",
          ],
        },
        {
          cmd: "convert-all.sh",
          title: "حوّل وصغّر كل الصور في فولدر",
          desc: R`سكربت بيلف على كل الصور في الفولدر (png و jpg و webp)، ويحوّل كل واحدة لـ JPG مصغّرة جوه فولدر [[out]]، والأصل بيفضل زي ما هو. مفيد قبل ما ترفع صور على موقع أو تبعتها.

بيستخدم ImageMagick: برنامج تحويل صور من الترمنال ([[sudo apt install imagemagick]]). اسم الأمر في النسخة الجديدة [[magick]] وفي القديمة [[convert]]، فالسكربت بيدوّر على الاتنين. و [[-auto-orient]] بيلف الصورة حسب الموبايل اللي صوّرها، و [[-resize "1600x1600>"]] بيصغّرها لحد ١٦٠٠ بكسل في أي اتجاه (والـ [[>]] معناها صغّر بس، متكبّرش الصغيرة)، و [[-quality 85]] جودة JPG.

و [[$__{f%.*}.jpg]] نفس الاسم بامتداد jpg. والصورة اللي اتحوّلت قبل كده بتتعدّى، فلو السكربت وقف في النص تشغّله تاني يكمّل. ونفس اللوب بالظبط بيشتغل مع أي أداة تانية: ffmpeg للفيديو والصوت مثلًا.`,
          example: R`#!/usr/bin/env bash
# convert-all.sh: كل الصور اللي هنا تبقى JPG مصغّرة جوه out (محتاج ImageMagick)
set -euo pipefail
OUT="out"
if command -v magick > /dev/null; then IM=magick; else IM=convert; fi
command -v "$IM" > /dev/null || { echo "Install ImageMagick: sudo apt install imagemagick" >&2; exit 1; }

shopt -s nullglob nocaseglob
mkdir -p "$OUT"
count=0
for f in *.png *.jpg *.jpeg *.webp; do
  target="$OUT/$__{f%.*}.jpg"
  [[ -e "$target" ]] && continue
  "$IM" "$f" -auto-orient -resize "1600x1600>" -quality 85 "$target"
  echo "ok: $f -> $target"
  count=$((count + 1))
done
echo "converted $count files"`,
          try: R`سطّب ImageMagick، وحط ٣ صور في فولدر تجربة (واحدة على الأقل اسمها فيه مسافة وامتدادها كابيتال)، وشغّل السكربت، وقارن الأحجام بـ [[du -sh *.* out]]. وبعدين شغّله تاني وشوف [[converted 0 files]].`,
          practice: [
            { lvl: 'سريع', t: R`غيّر المقاس لـ [[800x800>]] والجودة 70، وجرّب على صورة كبيرة وصورة أصغر من 800.`, done: R`[[identify -format '%f %w %h\n' out/*.jpg]] مفيهوش رقم أكبر من 800، والصورة الصغيرة فضلت بمقاسها بسبب [[>]].`, sol: R`~~~bash convert-all.sh (قبل وبعد)
# before:
  "$IM" "$f" -auto-orient -resize "1600x1600>" -quality 85 "$target"
# after:
  "$IM" "$f" -auto-orient -resize "800x800>" -quality 70 "$target"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 + ImageMagick 6، يوزر ali؛ big.png مقاسها 2000x1500 و small.png مقاسها 400x300)
$ bash ~/lab/bin/convert0.sh
ok: big.png -> out/big.jpg
ok: small.png -> out/small.jpg
converted 2 files
$ identify -format '%f %w %h\n' out/*.jpg
big.jpg 800 600
small.jpg 400 300
~~~

**ليه كده:** [[800x800]] معناه «خلّيها تدخل في مربع 800»، والنسبة بتفضل زي ما هي: 2000x1500 بقت 800x600. و [[>]] معناه «صغّر بس»: الصورة الأصغر من 800 فضلت 400x300.

**الغلطة اللي بتحصل:** تشيل [[>]]. ImageMagick بيكبّر الصورة الصغيرة كمان، وتطلع مفلطحة ومشوشة:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ convert small.png -resize '800x800' big-now.jpg; identify -format '%f %w %h\n' big-now.jpg
big-now.jpg 800 600
~~~` },
            { lvl: 'تطبيق', t: R`options بـ getopts (الوحدة اللي فاتت): [[-s SIZE]] و [[-o DIR]] و [[-q]].`, done: R`[[bash convert-all.sh -s 640 -o small]] بيعمل [[small/]] فيه صور أكبر ضلع فيها 640، و [[-s abc]] بيخرج [[2]].`, sol: R`~~~bash convert-all.sh (الأول لحد التحقق، والسطرين اللي اتغيروا جوه اللوب)
# convert-all.sh [-s SIZE] [-o DIR] [-q]: every image here becomes a JPG, longest side SIZE, inside DIR
SIZE=1600 OUT=out QUIET=0
usage() { echo "Usage: $0 [-s SIZE] [-o DIR] [-q]"; }
while getopts ":s:o:qh" opt; do
  case $opt in
    s) SIZE=$OPTARG ;;
    o) OUT=$OPTARG ;;
    q) QUIET=1 ;;
    h) usage; exit 0 ;;
    :) echo "-$OPTARG needs a value" >&2; exit 2 ;;
    *) echo "Unknown option: -$OPTARG" >&2; usage >&2; exit 2 ;;
  esac
done
[[ $SIZE =~ ^[0-9]+$ ]] || { echo "-s must be a number of pixels, got: $SIZE" >&2; exit 2; }
# inside the loop:
  "$IM" "$f" -auto-orient -resize "$__{SIZE}x$__{SIZE}>" -quality 85 "$target"
  (( QUIET )) || echo "ok: $f -> $target"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 + ImageMagick 6، يوزر ali)
$ bash ~/lab/bin/convert1.sh -s 640 -o small
ok: big.png -> small/big.jpg
ok: small.png -> small/small.jpg
converted 2 files
$ identify -format '%f %w %h\n' small/*.jpg
big.jpg 640 480
small.jpg 400 300
$ bash ~/lab/bin/convert1.sh -s abc; echo "exit=$?"
-s must be a number of pixels, got: abc
exit=2
~~~

**ليه كده:**
- في [[":s:o:qh"]]: الـ [[:]] الأولى بتخلّي getopts ساكت ويسيب الرسايل ليك. و [[:]] بعد s و o معناها «الاختيار ده بياخد قيمة» بتيجي في [[$OPTARG]].
- الفرع [[:)]] بيمسك اختيار جه من غير قيمته، و [[*)]] بيمسك أي اختيار مش معروف.
- getopts مبيفحصش القيمة نفسها، فالسطر اللي بعد اللوب هو اللي رفض abc وخرج 2 قبل ما يلمس أي صورة.

**الغلطة اللي بتحصل:** تنسى [[:]] بعد الحرف. getopts بيعتبر [[-s]] من غير قيمة، والرقم بيفضل argument عادي:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ getopts بـ ":so:" من غير : بعد s)
$ f(){ local o OPTIND; while getopts ":so:" o; do echo "opt=$o arg=$__{OPTARG:-none}"; done; shift $((OPTIND - 1)); echo "left: $*"; }; f -s 640
opt=s arg=none
left: 640
~~~` },
            { lvl: 'تحدي', t: R`ملخص و exit code: عدّ converted و skipped و failed، وحط صورة بايظة ([[echo x > bad.png]]). كمّل لو صورة فشلت بدل ما set -e يوقف كله، واخرج 1 لو فيه failed.`, done: R`ImageMagick بيقول [[improper image header]] على bad.png، والسكربت بيعدّها failed ويكمّل الباقي، و [[echo $?]] بيطبع [[1]]. والتشغيلة التانية converted 0 و failed لسه 1.`, sol: R`~~~bash convert-all.sh
#!/usr/bin/env bash
# convert-all.sh: every image here becomes a smaller JPG in out/. A broken image is counted, not fatal.
set -euo pipefail
OUT="out"
if command -v magick > /dev/null; then IM=magick; else IM=convert; fi
command -v "$IM" > /dev/null || { echo "Install ImageMagick: sudo apt install imagemagick" >&2; exit 1; }

shopt -s nullglob nocaseglob
mkdir -p "$OUT"
converted=0 skipped=0 failed=0
for f in *.png *.jpg *.jpeg *.webp; do
  target="$OUT/$__{f%.*}.jpg"
  if [[ -e "$target" ]]; then skipped=$((skipped + 1)); continue; fi
  if "$IM" "$f" -auto-orient -resize "1600x1600>" -quality 85 "$target"; then
    echo "ok: $f -> $target"
    converted=$((converted + 1))
  else
    echo "FAILED: $f" >&2
    rm -f "$target"
    failed=$((failed + 1))
  fi
done
echo "converted $converted, skipped $skipped, failed $failed"
(( failed == 0 ))
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 + ImageMagick 6، يوزر ali؛ bad.png فيه حرف x بس)
$ bash ~/lab/bin/convert2.sh; echo "exit=$?"
convert-im6.q16: improper image header $__btbad.png' @ error/png.c/ReadPNGImage/4195.
convert-im6.q16: no images defined $__btout/bad.jpg' @ error/convert.c/ConvertImageCommand/3234.
FAILED: bad.png
ok: big.png -> out/big.jpg
ok: small.png -> out/small.jpg
converted 2, skipped 0, failed 1
exit=1
$ bash ~/lab/bin/convert2.sh; echo "exit=$?"
convert-im6.q16: improper image header $__btbad.png' @ error/png.c/ReadPNGImage/4195.
convert-im6.q16: no images defined $__btout/bad.jpg' @ error/convert.c/ConvertImageCommand/3234.
FAILED: bad.png
converted 0, skipped 2, failed 1
exit=1
~~~

**ليه كده:**
- الأمر جوه [[if ...; then]] مبيوقفش [[set -e]]، فالفشل بقى فرع [[else]]: بيكتب FAILED، ويمسح أي ملف نص مكتوب، ويزوّد العداد، ويكمّل للصورة اللي بعدها.
- آخر سطر [[(( failed == 0 ))]] هو اللي بيحدد الـ exit code: صح يعني 0، غلط يعني 1. ده اللي cron أو أي سكربت تاني بيشوفه.
- في التشغيلة التانية big و small ليهم ملفات في out فاتعدّوا skipped. bad.png ملوش ملف (اتمسح بعد الفشل)، فاتجرّب تاني وفشل تاني: failed لسه 1.

**الغلطة اللي بتحصل:** السكربت الأصلي بيقف عند أول صورة بايظة ويسيب اللي بعدها:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ a.png و bad.png و c.png، بالترتيب ده)
$ bash ~/lab/bin/convert-all.sh; echo "exit=$?"; ls out
ok: a.png -> out/a.jpg
convert-im6.q16: improper image header $__btbad.png' @ error/png.c/ReadPNGImage/4195.
convert-im6.q16: no images defined $__btout/bad.jpg' @ error/convert.c/ConvertImageCommand/3234.
exit=1
a.jpg
~~~

[[c.png]] متحوّلتش، لأن set -e وقف السكربت عند bad.png.` },
          ],
          flag: "script",
          mac: ["diff", R`على الماك [[brew install imagemagick]]، واسم الأمر هناك [[magick]] والسكربت بيلاقيه لوحده. ولو مش عايز تسطّب حاجة، [[sips]] اللي جاي مع الماك بيصغّر: [[sips -Z 1600 photo.png --out out/]].`],
          deep: {
            why: "صور الموبايل حجمها ٤ لـ ٨ ميجا، والموقع محتاج ٣٠٠ كيلو. تحويل ٥٠ صورة بإيدك في برنامج صور ساعة، وبالسكربت ثواني، ونفس الإعدادات بالظبط على كل صورة.",
            how: R`سطر [[if command -v magick]] بيختار اسم الأمر ويحطه في [[IM]]، والسطر اللي بعده بيتأكد إن واحد منهم موجود فعلًا وإلا يوقف برسالة بتقولك تسطّب إيه.

[[nocaseglob]] عشان [[*.jpg]] تمسك [[.JPG]]، و [[nullglob]] عشان الأنماط اللي ملهاش ملفات تختفي (درس [[shopt -s nullglob]]).

سطر [[-e "$target"]] وبعده [[&& continue]]: لو الناتج موجود عدّي، وده بيخلي السكربت ينفع يتعاد. و [["$IM"]] بين علامات تنصيص لأنه متغير فيه اسم الأمر.

و [["1600x1600>"]] لازم بين علامات تنصيص، لأن [[>]] من غيرها الشيل هيفهمها توجيه لملف اسمه 1600x1600.

ولو حوّلت صورة PNG فيها خلفية شفافة لـ JPG، الشفاف بيبقى أسود أو أبيض حسب النسخة؛ زوّد [[-background white -flatten]] قبل اسم الناتج لو عايزها بيضا.`,
            when: "صور لموقع أو متجر، وصور منتجات، وأي مجموعة ملفات محتاجة نفس التحويل: فيديوهات لصوت بـ ffmpeg، أو مستندات لـ PDF بـ libreoffice.",
            mistakes: R`إنك تكتب الناتج في نفس الفولدر بنفس الامتداد، فتكتب فوق الأصل. ونسيان علامات التنصيص حوالين [[1600x1600>]]: الشيل بيفهم [[>]] توجيه، فيعمل ملف فاضي اسمه [[-quality]] (الكلمة اللي بعدها)، و convert بيدوّر على صورة اسمها 85 والتحويل يفشل. وأداة زي ffmpeg جوه لوب [[while read]]: بتقرا من الـ stdin وتاكل باقي الأسامي؛ استخدم [[ffmpeg -nostdin]] أو [[< /dev/null]].`
          },
          teach: R`## الفكرة

لوب على كل الصور في الفولدر، وكل صورة بتتحوّل بـ ImageMagick لـ JPG مصغّرة جوه [[out]]. اتجرب في container أوبونتو 24.04 بعد [[apt install imagemagick]]، على ٣ صور عملناها بـ ImageMagick نفسه:

~~~text اتشغّل فعلًا (ubuntu:24.04، ImageMagick 6.9.12-98 من apt، يوزر bob؛ الصور اتعملت بـ convert من plasma و gradient)
$ identify -format '%f %m %wx%h %b\n' 'Beach Day.PNG' a.jpg b.webp
Beach Day.PNG PNG 3000x2000 31.5055MB
a.jpg JPEG 800x600 19458B
b.webp WEBP 2400x1200 150520B
~~~

---

## ١. اختيار اسم الأمر

~~~bash
if command -v magick > /dev/null; then IM=magick; else IM=convert; fi
command -v "$IM" > /dev/null || { echo "Install ImageMagick: sudo apt install imagemagick" >&2; exit 1; }
~~~

ImageMagick 7 اسم أمره [[magick]]، و 6 اسمه [[convert]]. على أوبونتو 24.04:

~~~text اتشغّل فعلًا (ubuntu:24.04، ImageMagick 6.9.12-98 من apt، يوزر bob)
$ command -v magick; echo "magick=$?"; convert -version | head -1
magick=1
Version: ImageMagick 6.9.12-98 Q16 x86_64 18038 https://legacy.imagemagick.org
~~~

[[magick]] مش موجود (رجع 1)، فـ [[IM=convert]]. والسطر التاني بيتأكد إن اللي اختاره موجود فعلًا، وإلا رسالة وخروج.

---

## ٢. [[shopt -s nullglob nocaseglob]]

| الاختيار | بيعمل إيه |
|---|---|
| [[nullglob]] | نمط ملوش ملفات يختفي، بدل ما يفضل [[*.png]] حرفيًا |
| [[nocaseglob]] | الأنماط متفرّقش بين كابيتال وسمول |

من غير nocaseglob، [[*.png]] مسكتش [[Beach Day.PNG]] واللوب مطبعش حاجة:

~~~text اتشغّل فعلًا (ubuntu:24.04، ImageMagick 6.9.12-98 من apt، يوزر bob)
$ shopt -s nullglob; for f in *.png; do echo "found: $f"; done; echo "---"; shopt -s nocaseglob; for f in *.png; do echo "found: $f"; done
---
found: Beach Day.PNG
~~~

---

## ٣. اللوب واسم الناتج

~~~bash
for f in *.png *.jpg *.jpeg *.webp; do
  target="$OUT/$__{f%.*}.jpg"
  [[ -e "$target" ]] && continue
~~~

[[%.*]] شيل من الآخر لحد آخر نقطة:

~~~text اتشغّل فعلًا (ubuntu:24.04، ImageMagick 6.9.12-98 من apt، يوزر bob)
$ f="Beach Day.PNG"; echo "$__{f%.*}"; f=a.b.png; echo "$__{f%.*}"
Beach Day
a.b
~~~

فالناتج [[out/Beach Day.jpg]]. والسطر التالت: لو الناتج موجود عدّي، فالسكربت لو وقف في النص تشغّله تاني يكمّل من مكانه.

---

## ٤. التحويل

~~~bash
"$IM" "$f" -auto-orient -resize "1600x1600>" -quality 85 "$target"
~~~

| الحتة | معناها |
|---|---|
| [["$IM"]] | الأمر من المتغير (convert هنا) |
| [["$f"]] | الصورة الأصلية اللي اللوب واقفة عليها، بين علامات تنصيص عشان الاسم اللي فيه مسافات |
| [[-auto-orient]] | لف الصورة حسب بيانات الموبايل اللي صوّرها |
| [[-resize "1600x1600>"]] | صغّرها عشان تدخل في مربع ١٦٠٠×١٦٠٠ من غير ما تتمط، و [[>]] = صغّر بس، متكبّرش |
| [[-quality 85]] | جودة JPG من 100 |
| [["$target"]] | الناتج، وامتداده [[.jpg]] بيحدد الصيغة |

### ليه [["1600x1600>"]] بين علامات تنصيص؟

جرّبناها من غير:

~~~text اتشغّل فعلًا (ubuntu:24.04، ImageMagick 6.9.12-98 من apt، يوزر bob؛ فولدر تجربة فيه a.jpg وفولدر out فاضي)
$ convert a.jpg -auto-orient -resize 1600x1600> -quality 85 out/a.jpg; echo "exit=$?"
convert-im6.q16: unable to open image $__bt85': No such file or directory @ error/blob.c/OpenBlob/2964.
convert-im6.q16: no decode delegate for this image format $__bt' @ error/constitute.c/ReadImage/581.
exit=1
$ ls -l
total 24
-rw-r--r-- 1 bob bob     0 Dec 24 03:22 -quality
-rw-r--r-- 1 bob bob 19458 Dec 24 03:22 a.jpg
drwxr-xr-x 2 bob bob  4096 Dec 24 03:22 out
~~~

الشيل فهم [[>]] توجيه، وعمل ملف فاضي اسمه [[-quality]] (الكلمة اللي بعدها)، و convert فضل معاه [[85]] فافتكرها اسم صورة.

---

## ٥. العدّاد

[[count=0]] قبل اللوب، و [[count=$((count + 1))]] بعد كل صورة، و [[echo "converted $count files"]] في الآخر.

---

## ٦. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، ImageMagick 6.9.12-98 من apt، يوزر bob؛ convert-all.sh هو الـ example)
$ bash convert-all.sh
ok: Beach Day.PNG -> out/Beach Day.jpg
ok: a.jpg -> out/a.jpg
ok: b.webp -> out/b.jpg
converted 3 files
$ identify -format '%f %m %wx%h %b\n' out/*
Beach Day.jpg JPEG 1600x1067 239893B
a.jpg JPEG 800x600 16236B
b.jpg JPEG 1600x800 149247B
$ ls -lh "Beach Day.PNG" "out/Beach Day.jpg"
-rw-r--r-- 1 bob bob  31M Dec 24 03:22 Beach Day.PNG
-rw-r--r-- 1 bob bob 235K Dec 24 03:22 out/Beach Day.jpg
$ bash convert-all.sh
converted 0 files
~~~

الـ PNG من 31M لـ 235K تقريبًا، ومقاسها 1600x1067 (النسبة ٣:٢ زي ما هي). و [[a.jpg]] فضل 800x600 بسبب [[>]]. والتشغيلة التانية: [[converted 0 files]].

ودعم الصيغ:

~~~text اتشغّل فعلًا (ubuntu:24.04، ImageMagick 6.9.12-98 من apt، يوزر bob)
$ convert -list format | grep -i webp
             Compression options: None, Fax/Group3, Group4, JBIG, JPEG, LZW, LZMA, RLE, ZIP, ZSTD, WEBP
             Compression options: None, Fax/Group3, Group4, JBIG, JPEG, LZW, LZMA, RLE, ZIP, ZSTD, WEBP
             Compression options: None, Fax/Group3, Group4, JBIG, JPEG, LZW, LZMA, RLE, ZIP, ZSTD, WEBP
             Compression options: None, Fax/Group3, Group4, JBIG, JPEG, LZW, LZMA, RLE, ZIP, ZSTD, WEBP
     WEBP* WEBP      rw+   WebP Image Format (libwebp 1.3.2 [020F])
~~~

آخر سطر [[WEBP* WEBP rw+]] يعني بيقرا ويكتب webp ([[r]] read و [[w]] write). والسطور اللي فوقه من صيغ تانية بتقبل ضغط WEBP جواها.

---

## الخلاصة

- [[magick]] أو [[convert]]، والسكربت بيختار.
- [[nullglob nocaseglob]]: مفيش أنماط فاضية، و [[.PNG]] زي [[.png]].
- [[$__{f%.*}.jpg]] جوه [[out]]: الأصل ميتلمسش، واللي اتعمل بيتعدّى.
- علامات التنصيص حوالين [["1600x1600>"]] إجبارية.
- على الماك [[brew install imagemagick]] والأمر [[magick]]، أو [[sips -Z 1600]] اللي جاي مع الجهاز (من الـ docs).`,
          lines: [
            R`الوضع الصارم: لو تحويل صورة فشل السكربت يقف ([[-e]])، والمتغير المش متعرّف غلطة ([[-u]])، والـ pipe يفشل لو أي جزء فيه فشل ([[pipefail]]). كده متكمّلش على صور بايظة وانت فاكر كله تمام.`,
            R`اسم الفولدر اللي الصور الجديدة هتتحط فيه. بنحطه في متغير عشان يتغير من مكان واحد، وعشان الصور الأصلية تفضل زي ما هي ومحدش يكتب فوقها.`,
            R`ImageMagick 7 اسم أمره [[magick]]، والنسخ الأقدم (زي اللي في أوبونتو) اسمها [[convert]]. [[command -v]] بتطبع مكان الأمر لو موجود وترجّع نجاح، و [[> /dev/null]] بترمي اللي اتطبع لأننا عايزين الإجابة بس (موجود ولا لأ). فـ [[IM]] بيبقى فيه الاسم الشغال.`,
            R`اتأكد إن الأمر اللي اخترناه موجود فعلًا. لو مش موجود، اطبع على stderr إزاي تسطّبه واخرج بـ [[1]]، بدل ما كل صورة تفشل برسالة [[command not found]] مش مفهومة.`,
            R`اختيارين لـ bash: [[nullglob]] يخلي النمط اللي ملهوش ملفات يختفي (فلو مفيش صور [[webp]] اللوب متلفّش على النص [[*.webp]] نفسه)، و [[nocaseglob]] يخلي الأنماط مش فارق معاها كابيتال وسمول، فـ [[*.jpg]] تجيب [[IMG.JPG]] كمان.`,
            R`اعمل فولدر [[out]]، و [[-p]] تخليها متشتكيش لو موجود، فتقدر تشغّل السكربت تاني على نفس الفولدر من غير error.`,
            R`عدّاد الصور اللي اتحولت، بيبدأ من صفر وبيزيد مع كل صورة، وبنطبعه في الآخر عشان تعرف كام صورة اتحولت فعلًا (اللي اتحولت في تشغيلة قبل كده مش بتتعد).`,
            R`لف على كل صورة بأي امتداد من الأربعة. كل نمط بيتفك لأسامي الملفات اللي ماشية معاه، ولأن nullglob شغال النمط اللي ملهوش ملفات بيختفي.`,
            R`اسم الناتج: [[$__{f%.*}]] بتشيل من آخر الاسم لحد آخر نقطة (يعني الامتداد)، فـ [[cat.png]] تبقى [[cat]]، وبعدين نزوّد [[.jpg]] وقبلها [[out/]]. فالناتج [[out/cat.jpg]] مهما كان الامتداد الأصلي.`,
            R`لو الناتج موجود من تشغيلة قبل كده، عدّي الصورة دي. كده تقدر توقف السكربت وتكمّله بعدين من غير ما يعيد الشغل كله. وخلي بالك: لو عندك [[cat.png]] و [[cat.jpg]] الاتنين ناتجهم [[out/cat.jpg]]، فالتانية هتتعدّى.`,
            R`التحويل نفسه: [[-auto-orient]] بتلف الصورة حسب معلومة الاتجاه اللي الموبايل حطها جوه الملف، و [[-resize "1600x1600>"]] بتصغّرها تدخل في مربع ١٦٠٠ من غير ما تتمط، والـ [[>]] يعني صغّر بس متكبّرش (والعلامات حواليها لازم، وإلا الشيل يفهم [[>]] redirect). و [[-quality 85]] جودة JPG، وامتداد [[$target]] هو اللي بيحدد إن الناتج JPG.`,
            R`اطبع اسم الصورة الأصلية ومكان الناتج، فتتابع الشغل صورة صورة وتعرف لو السكربت وقف عند أنهي واحدة.`,
            R`زوّد العدّاد واحد. [[$((count + 1))]] حساب أرقام في bash. وبنكتبها كده مش [[((count++))]] لأن الأخيرة بترجّع فشل لما القيمة تكون صفر، و [[set -e]] كان هيوقف السكربت بعد أول صورة.`,
            R`[[done]] بتقفل اللوب على الصور.`,
            R`اطبع العدد الكلي للصور اللي اتحولت في التشغيلة دي، فتعرف بنظرة واحدة الشغل خلص على كام صورة.`,
          ],
          sol: R`مع [[Beach Day.PNG]] و [[a.jpg]] و [[b.webp]] بيطبع [[ok: Beach Day.PNG -> out/Beach Day.jpg]] وسطر لكل صورة، وفي الآخر [[converted 3 files]]. و [[du -sh]] بيوريك فولدر out أصغر بكتير لو الصور الأصلية كبيرة: صورة PNG مقاسها 3000x2000 وحجمها 31M طلعت JPG مقاسها 1600x1067 وحجمها أقل من 250K، والصورة اللي أصغر من 1600 فضلت بمقاسها. والمرة التانية: [[converted 0 files]] لأن كل الناتج موجود. على أوبونتو 24.04 الأمر اسمه [[convert]] (ImageMagick 6)، والسكربت بيختاره لوحده.

لو طلّع [[Install ImageMagick]] يبقى لا magick ولا convert موجودين. ولو ImageMagick رفض ملف webp أو heic، النسخة عندك متسطبتش بدعم الصيغة دي؛ [[magick -list format | grep -i webp]] (أو [[convert -list format]]) بيقولك.`,
          ref: [
            { t: R`ImageMagick: Command-line Processing (المقاسات و >)`, url: "https://imagemagick.org/script/command-line-processing.php" },
            { t: R`bash(1): getopts`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/for",
            "bash/getopts",
            "bash/set -euo pipefail",
          ],
        },
        {
          cmd: "new-project.sh",
          title: "مشروع جديد جاهز في أمر واحد",
          desc: R`كل مشروع جديد بتعمل فيه نفس الخطوات: فولدرات، و README، و [[.gitignore]]، و [[git init]]، وأول commit. السكربت ده بيعملهم كلهم: [[new-project.sh my-app]] وخلاص.

[[$__{1:?...}]] الاسم إجباري، و [[=~]] بيتأكد إنه حروف وأرقام و [[. _ -]] بس (من غير مسافات)، والسطر اللي بعده بيرفض لو فيه فولدر بنفس الاسم عشان ميدوسش على مشروع موجود. و [[{src,tests,docs,scripts}]] بتعمل الأربع فولدرات مرة واحدة. و README بيتكتب بـ printf، و [[.gitignore]] بـ heredoc علامته بين single quotes فكل حاجة تتكتب زي ما هي.

و [[.gitkeep]] ملف فاضي، لأن git مش بيحفظ الفولدرات الفاضية. و [[git init -q -b main]] بيعمل repo والـ branch اسمها main ([[-q]] ساكت)، وبعدين أول commit. و git لازم يكون متظبط فيه اسمك وإيميلك، وإلا الـ commit هيفشل (شوف تاب Git).`,
          example: R`#!/usr/bin/env bash
# new-project.sh NAME: فولدر مشروع جاهز فيه هيكل و README و .gitignore و git
set -euo pipefail
NAME="$__{1:?Usage: new-project.sh NAME}"
[[ "$NAME" =~ ^[a-zA-Z0-9._-]+$ ]] || { echo "Use letters, numbers, . _ - only" >&2; exit 2; }
[[ ! -e "$NAME" ]] || { echo "$NAME already exists" >&2; exit 1; }

mkdir -p "$NAME"/{src,tests,docs,scripts}
cd "$NAME"
printf '# %s\n\nCreated on %s.\n' "$NAME" "$(date +%F)" > README.md
cat > .gitignore <<'EOF'
node_modules/
.env
*.log
dist/
.DS_Store
EOF
touch src/.gitkeep tests/.gitkeep docs/.gitkeep scripts/.gitkeep

git init -q -b main
git add .
git commit -q -m "Initial commit"
echo "Created $NAME:"
git log --oneline`,
          try: R`حطه في [[~/bin/new-project]] و [[chmod +x]]، وفي [[~/lab]] اكتب [[new-project my-app]]، وبعدين [[cd my-app && git status && cat .gitignore]]. وجرّب نفس الاسم تاني، واسم فيه مسافة.`,
          practice: [
            { lvl: 'سريع', t: R`ضيف [[.editorconfig]] بـ heredoc للمشروع الجديد.`, done: R`[[git -C my-app show --stat HEAD]] فيه [[.editorconfig]]، و [[git -C my-app status --short]] فاضي.`, sol: R`~~~bash new-project.sh (بعد سطر الـ .gitignore وقبل git init)
cat > .editorconfig <<'EOF'
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
EOF
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash ~/lab/bin/newproj0.sh my-app > /dev/null; git -C my-app show --stat --format=%s HEAD; git -C my-app status --short | wc -l
Initial commit

 .editorconfig    | 8 ++++++++
 .gitignore       | 5 +++++
 README.md        | 3 +++
 docs/.gitkeep    | 0
 scripts/.gitkeep | 0
 src/.gitkeep     | 0
 tests/.gitkeep   | 0
 7 files changed, 16 insertions(+)
0
~~~

**ليه كده:** [[<<'EOF']] بالعلامات معناه إن bash مش هيفك أي حاجة جوه، فالملف بيتكتب زي ما هو. والملف اتعمل قبل [[git add .]]، فدخل في أول commit، و [[status --short]] فاضي (0 سطور).

**الغلطة اللي بتحصل:** تحط الـ heredoc بعد الـ commit. الملف بيتعمل بس بيفضل برا git:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ ريبو فيه commit، وبعده اتعمل .editorconfig)
$ git status --short
?? .editorconfig
~~~` },
            { lvl: 'تطبيق', t: R`[[-t node|python]]: node بيزوّد [[package.json]] بسيط، و python بيزوّد [[requirements.txt]] و [[.venv/]] في الـ gitignore.`, done: R`بعد [[new-project -t python api]]، [[grep -c venv api/.gitignore]] بيطبع [[1]] و [[git -C api log --oneline | wc -l]] بيطبع [[1]].`, sol: R`~~~bash new-project.sh (الأول، والإضافة قبل git init)
# new-project.sh [-t node|python] NAME: project folder with structure, README, .gitignore and git
set -euo pipefail
TYPE=""
while getopts ":t:" opt; do
  case $opt in
    t) TYPE=$OPTARG ;;
    :) echo "-$OPTARG needs node or python" >&2; exit 2 ;;
    *) echo "Usage: new-project.sh [-t node|python] NAME" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
case $TYPE in ""|node|python) ;; *) echo "unknown type: $TYPE (node or python)" >&2; exit 2 ;; esac
NAME="$__{1:?Usage: new-project.sh [-t node|python] NAME}"
# ... right before git init:
case $TYPE in
  node)   printf '{\n  "name": "%s",\n  "version": "0.1.0",\n  "private": true\n}\n' "$NAME" > package.json ;;
  python) printf '# one package per line, e.g.\n# requests==2.32.3\n' > requirements.txt
          printf '.venv/\n__pycache__/\n' >> .gitignore ;;
esac
# ... and the last message:
echo "Created $NAME$__{TYPE:+ ($TYPE)}:"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ bash ~/lab/bin/newproj1.sh -t python api; grep -c venv api/.gitignore; git -C api log --oneline | wc -l
Created api (python):
a5474e8 Initial commit
1
1
$ bash ~/lab/bin/newproj1.sh -t node web > /dev/null; cat web/package.json; bash ~/lab/bin/newproj1.sh -t rust x; echo "exit=$?"
{
  "name": "web",
  "version": "0.1.0",
  "private": true
}
unknown type: rust (node or python)
exit=2
~~~

**ليه كده:**
- [[shift $((OPTIND - 1))]] بيشيل [[-t python]]، فالاسم رجع [[$1]].
- النوع بيتفحص قبل [[mkdir]]، فـ rust اترفض بـ 2 ومفيش فولدر اتعمل.
- [[$__{TYPE:+ ($TYPE)}]] معناه: لو TYPE مش فاضي حط [[ (python)]]، ولو فاضي ولا حاجة.
- ملفات النوع بتتعمل قبل [[git add .]]، فـ commit واحد فيه كل حاجة.

**الغلطة اللي بتحصل:** تشغّل السكربت القديم (من غير getopts) بـ [[-t]]:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ new-project.sh الأصلي)
$ bash ~/lab/bin/new-project.sh -t python api; echo "exit=$?"; ls -A
mkdir: invalid option -- 't'
Try 'mkdir --help' for more information.
exit=1
~~~

[[-t]] بقى هو الاسم: الـ regex بيسمح بـ [[-]]، فالسكربت كمّل لحد [[mkdir]]، و mkdir فهم [[-t]] كـ option.` },
            { lvl: 'تحدي', t: R`لو أي خطوة فشلت، امسح الفولدر اللي اتعمل نصه (trap على ERR). جرّبه في container جديد مفيهوش [[user.name]] لـ git.`, done: R`git commit بيفشل بـ [[Author identity unknown]] و [[unable to auto-detect email address]]، و [[ls my-app]] بيقول No such file (الـ trap مسحه)، و exit code مش 0. بعد [[git config --global user.name]] و [[user.email]] بيشتغل عادي.`, sol: R`~~~bash new-project.sh (الإضافات بعد فحوصات الاسم)
set -Eeuo pipefail
# ... after the name checks:
TOP=$PWD
cleanup() {
  echo "failed at line $1, removing the half-made $NAME/" >&2
  cd "$TOP" && rm -rf -- "$NAME"
}
trap 'cleanup $LINENO' ERR
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ HOME=~/lab/np2-home فولدر فاضي، فـ git مش لاقي user.name ولا user.email)
$ HOME=~/lab/np2-home bash ~/lab/bin/newproj2.sh my-app; echo "exit=$?"; ls my-app
Author identity unknown

*** Please tell me who you are.

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"

to set your account's default identity.
Omit --global to set the identity only in this repository.

fatal: unable to auto-detect email address (got 'ali@lab.(none)')
failed at line 29, removing the half-made my-app/
exit=128
ls: cannot access 'my-app': No such file or directory
$ bash ~/lab/bin/newproj2.sh my-app; echo "exit=$?"
Created my-app:
5f0de2e Initial commit
exit=0
~~~

**ليه كده:**
- [[trap ... ERR]] بيشتغل لما أمر يفشل و set -e يوقف السكربت. [[$LINENO]] جوه الـ trap بيبقى رقم سطر الأمر اللي فشل (git commit هنا).
- الـ trap اتحط بعد فحص «الاسم موجود قبل كده»، فلو الفولدر موجود من قبل السكربت بيخرج بـ 1 من غير ما يمسح حاجة مش بتاعته.
- [[cd "$TOP"]] الأول، لأن السكربت كان جوه الفولدر اللي هيتمسح. و [[-E]] بيخلّي الـ trap يشتغل جوه الفانكشنز كمان.
- الـ exit code بتاع السكربت [[128]] هو كود git نفسه. ولما الـ identity موجودة، اشتغل عادي و 0.

**الغلطة اللي بتحصل:** من غير الـ trap، السكربت الأصلي بيسيب فولدر نصه معمول:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ new-project.sh الأصلي ونفس الـ HOME الفاضي)
$ HOME=~/lab/np2-home bash ~/lab/bin/new-project.sh my-app > /dev/null 2>&1; echo "exit=$?"; ls -A my-app; git -C my-app log 2>&1 | head -1
exit=128
.git
.gitignore
README.md
docs
scripts
src
tests
fatal: your current branch 'main' does not have any commits yet
~~~

[[.git]] موجود ومفيهوش ولا commit. ولو شغّلت السكربت تاني بعد ما تظبط git، هيقول [[my-app already exists]]، ولازم تمسحه بإيدك الأول.` },
          ],
          flag: "script",
          mac: ["both", R`شغال على الماك. [[git init -b]] محتاج git 2.28 أو أحدث (اللي مع Xcode حديث كفاية). و [[.DS_Store]] في الـ gitignore مخصوص للماك.`],
          deep: {
            why: "أول ربع ساعة في أي مشروع بتروح في نفس التجهيزات، وكل مرة بتنسى حاجة: الـ gitignore فاضي فـ node_modules يترفع، أو مفيش README. السكربت بيخلي كل مشاريعك تبدأ بنفس الشكل الصح في ثانية.",
            how: R`السطرين اللي بعد NAME شكل مختصر لـ if: الشرط، وبعده [[||]] وأقواس معقوفة فيها رسالة وخروج.

[[mkdir -p "$NAME"/{src,...}]]: الاسم بين علامات تنصيص والأقواس بره التنصيص، عشان الشيل يفك الأقواس ويحافظ على الاسم.

[[cd "$NAME"]] جوه السكربت بيغيّر فولدر السكربت بس، مش الترمنال بتاعك (درس cd)، فبعد ما يخلص هتلاقي نفسك مكانك، وتعمل [[cd my-app]] بنفسك.

[[printf '# %s\n\n...']]: [[%s]] الأولى الاسم والتانية التاريخ، والقالب بين single quotes. و heredoc الـ gitignore علامته [['EOF']] عشان [[*.log]] متتفكش.

و [[set -e]] مهم هنا: لو git مش متظبط والـ commit فشل، السكربت بيقف بدل ما يطبع «Created» وهو مخلصش.`,
            when: "كل مشروع جديد، أو تجربة سريعة عايزها في git من أول دقيقة. وعدّله على شغلك: [[npm init -y]] لمشروع Node، أو [[python3 -m venv .venv]] لـ Python، أو انسخ ملفات بداية من فولدر templates.",
            mistakes: R`تنسى [[.gitignore]] قبل أول [[git add .]]، فـ .env أو node_modules يتسجلوا في التاريخ. واسم فيه مسافات بيعمل مشاكل في كل الأدوات بعد كده، عشان كده السكربت بيرفضه. وتشغيله جوه فولدر هو أصلًا git repo، فيبقى repo جوه repo؛ شغّله في فولدر المشاريع.`
          },
          teach: R`## الفكرة

[[new-project my-app]] بيعمل فولدر مشروع فيه ٤ فولدرات، و README، و [[.gitignore]]، و git repo بأول commit. اتجرب في container أوبونتو 24.04 (git 2.43) كيوزر عادي، والسكربت محطوط في [[~/bin/new-project]] و [[~/bin]] في الـ PATH.

---

## ١. الاسم والفحوصات

~~~bash
NAME="$__{1:?Usage: new-project.sh NAME}"
[[ "$NAME" =~ ^[a-zA-Z0-9._-]+$ ]] || { echo "Use letters, numbers, . _ - only" >&2; exit 2; }
[[ ! -e "$NAME" ]] || { echo "$NAME already exists" >&2; exit 1; }
~~~

- [[:?]] الاسم إجباري.
- [[^[a-zA-Z0-9._-]+$]]: من الأول للآخر حروف أو أرقام أو [[.]] أو [[_]] أو [[-]]. والشرطة في الآخر جوه الأقواس عشان تتفهم حرف مش مدى.
- [[! -e]]: مفيش حاجة بالاسم ده. لو فيه، ارفض.

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر bob، والسكربت في ~/bin/new-project و ~/bin في الـ PATH)
$ mkdir my-app; new-project my-app; echo "exit=$?"
my-app already exists
exit=1
$ new-project "my app"; echo "exit=$?"
Use letters, numbers, . _ - only
exit=2
$ new-project; echo "exit=$?"
/home/bob/bin/new-project: line 4: 1: Usage: new-project.sh NAME
exit=1
~~~

---

## ٢. [[mkdir -p "$NAME"/{src,tests,docs,scripts}]]

الأقواس المعقوفة (brace expansion) بتتفك قبل ما الأمر يشتغل:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر bob، والسكربت في ~/bin/new-project و ~/bin في الـ PATH)
$ echo x/{src,tests}; echo "my app"/{a,b}; echo "x/{a,b}"
x/src x/tests
my app/a my app/b
x/{a,b}
~~~

والاسم بين علامات تنصيص والأقواس **بره**: [[echo "my app"/{a,b}]] طبع [[my app/a my app/b]]. ولو الأقواس جوه التنصيص مبتتفكش: [[echo "x/{a,b}"]] طبع [[x/{a,b}]].

---

## ٣. [[cd "$NAME"]]

جوه السكربت بس. بعد ما خلص، [[pwd]] في الترمنال طبع [[/home/bob/lab/n4]] (في ناتج القسم ٧): انت لسه مكانك.

---

## ٤. README بـ printf

~~~bash
printf '# %s\n\nCreated on %s.\n' "$NAME" "$(date +%F)" > README.md
~~~

[[%s]] الأولى بتتملي بأول قيمة والتانية بالتانية، و [[\n]] سطر جديد:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر bob، والسكربت في ~/bin/new-project و ~/bin في الـ PATH)
$ cat my-app/README.md
# my-app

Created on 2026-12-24.
~~~

---

## ٥. [[.gitignore]] بـ heredoc

[[cat > .gitignore <<'EOF']] والعلامة بين single quotes، فـ [[*.log]] بتتكتب زي ما هي:

| السطر | بيتجاهل |
|---|---|
| [[node_modules/]] | المكتبات اللي npm بيسطّبها، كبيرة وبتتعمل تاني من [[package.json]] |
| [[.env]] | ملف الأسرار (باسوردات ومفاتيح)، عشان ميترفعش مع الكود |
| [[*.log]] | أي ملف لوج بيتعمل وانت شغال |
| [[dist/]] | ناتج الـ build |
| [[.DS_Store]] | ملف بيعمله الماك في كل فولدر |

---

## ٦. [[touch src/.gitkeep ...]]

git بيحفظ ملفات بس، والفولدر الفاضي مش بيتسجل. فملف فاضي جوه كل فولدر بيخليه يتسجل. [[.gitkeep]] اسم متعارف عليه مش حاجة خاصة بـ git.

---

## ٧. git

~~~bash
git init -q -b main
git add .
git commit -q -m "Initial commit"
git log --oneline
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git init -q -b main]] | repo جديد، و [[-b main]] اسم الـ branch، و [[-q]] ساكت |
| [[git add .]] | جهّز كل الملفات للـ commit |
| [[git commit -q -m "..."]] | اعمل أول commit بالرسالة اللي بعد [[-m]]، و [[-q]] من غير تفاصيل |
| [[git log --oneline]] | كل commit في سطر |

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر bob، والسكربت في ~/bin/new-project و ~/bin في الـ PATH؛ git متظبط فيه user.name و user.email)
$ rmdir my-app; new-project my-app; pwd
Created my-app:
4f44c0a Initial commit
/home/bob/lab/n4
$ git -C my-app ls-files; git -C my-app status
.gitignore
README.md
docs/.gitkeep
scripts/.gitkeep
src/.gitkeep
tests/.gitkeep
On branch main
nothing to commit, working tree clean
~~~

و [[git ls-files]] طلّع الـ 6 ملفات: [[.gitignore]] و [[README.md]] والأربع [[.gitkeep]]. و [[git status]]: [[nothing to commit, working tree clean]].

---

## ٨. لو git مش عارف انت مين

جرّبناه بـ HOME فاضي (من غير [[user.name]] و [[user.email]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43، يوزر bob، والسكربت في ~/bin/new-project و ~/bin في الـ PATH؛ HOME فولدر جديد فاضي، فمفيش user.name ولا user.email)
$ HOME=$(mktemp -d) new-project p2; echo "exit=$?"; ls -A p2
Author identity unknown

*** Please tell me who you are.

Run

  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"

to set your account's default identity.
Omit --global to set the identity only in this repository.

fatal: unable to auto-detect email address (got 'bob@lab.(none)')
exit=128
.git
.gitignore
README.md
docs
scripts
src
tests
~~~

و [[set -e]] وقّف السكربت بكود git ([[128]]) فمطبعش «Created». بس الفولدر اتعمل نص ([[ls -A]] فيه [[.git]] والفولدرات من غير commit)، فامسحه بعد ما تظبط git.

---

## الخلاصة

- الاسم: إجباري، وحروف بسيطة، ومش موجود.
- [[{a,b}]] بره علامات التنصيص.
- [[<<'EOF']] للمحتوى الحرفي، و [[.gitkeep]] للفولدرات الفاضية.
- [[git init -b main]] محتاج git 2.28 أو أحدث، وده موجود على الماك مع Xcode (من الـ docs).`,
          lines: [
            R`الوضع الصارم: لو أي خطوة فشلت (مثلًا [[git commit]]) السكربت يقف ([[-e]])، والمتغير المش متعرّف غلطة ([[-u]])، والـ pipe يفشل لو أي جزء فيه فشل ([[pipefail]]). فمتطلعش بمشروع نصه متعمل وانت فاكره كامل.`,
            R`اسم المشروع من أول argument. [[$__{1:?...}]] معناها لو مفيش argument اطبع الكلام اللي بعد [[?]] على stderr ووقّف السكربت بـ [[1]]؛ فلو شغّلته من غير اسم يقولك [[Usage: new-project.sh NAME]] بدل ما يكمّل من غير اسم.`,
            R`[[=~]] بتقارن الاسم بـ regex: من أوله لآخره حروف إنجليزي أو أرقام أو [[.]] أو [[_]] أو [[-]] بس. فاسم فيه مسافة أو [[/]] أو حروف غريبة يترفض برسالة وخروج بـ [[2]] (استخدام غلط)، لأنه كان هيبوّظ المسارات والأوامر اللي بعد كده.`,
            R`[[!]] بتقلب الفحص: «مفيش حاجة اسمها كده ([[-e]])؟». لو فيه، اطبع إنه موجود واخرج بـ [[1]]، عشان السكربت ميكتبش README و .gitignore فوق مشروع حقيقي موجود.`,
            R`اعمل فولدر المشروع وجواه ٤ فولدرات مرة واحدة. [[{src,tests,docs,scripts}]] (brace expansion) بتتفك لأربع مسارات قبل ما [[mkdir]] يشتغل، ولازم تكون برا علامات التنصيص عشان تتفك. و [[-p]] بتعمل الفولدر الأب لو مش موجود.`,
            R`ادخل فولدر المشروع، فكل الملفات اللي جاية تتعمل جواه. الـ [[cd]] ده بيغيّر مكان السكربت بس؛ الترمنال بتاعك بيفضل مكانه بعد ما السكربت يخلص.`,
            R`اكتب [[README.md]]. [[printf]] بتحط القيم مكان كل [[%s]] بالترتيب: الأول الاسم (عنوان Markdown بعد [[#]])، والتاني تاريخ النهارده من [[date +%F]]، و [[\n]] سطر جديد. و [[>]] بتكتب الناتج في الملف بدل الشاشة.`,
            R`اكتب [[.gitignore]] من heredoc: كل السطور اللي جاية لحد سطر [[EOF]] بتدخل الملف. والـ [[EOF]] بين single quotes معناها «حرفيًا»: مفيش [[$]] بتتفك ولا [[*]] بتتغير، فـ [[*.log]] تتكتب زي ما هي.`,
            R`سطر في .gitignore: فولدر المكتبات اللي [[npm install]] بيعمله. حجمه كبير وبيتعمل تاني من [[package.json]] في أي وقت، فمالوش لازمة في git.`,
            R`ملف الأسرار (باسوردات و API keys). لو دخل git واترفع، أي حد يشوف الـ repo يشوفها، ومسحه بعدين مش بيشيله من الـ history.`,
            R`أي ملف امتداده [[.log]]: لوجات بتتعمل وانت شغال، بتتغير كل شوية ومالهاش لازمة لحد غيرك.`,
            R`فولدر ناتج الـ build. بيتعمل من الكود بأمر، فلو اتحفظ في git هيتغير في كل commit من غير فايدة.`,
            R`ملف مخفي الماك بيعمله في كل فولدر تفتحه بالـ Finder (فيه إعدادات العرض). مالوش علاقة بالمشروع، فبنمنعه عشان لو حد على ماك شغال معاك ميدخلش git بالغلط.`,
            R`سطر [[EOF]] لوحده بيقفل الـ heredoc. لازم يكون لوحده في السطر من غير مسافات قبله، وإلا bash مش هيعرف إن الملف خلص.`,
            R`اعمل ملف فاضي اسمه [[.gitkeep]] جوه كل فولدر. git بيحفظ ملفات بس والفولدر الفاضي مش بيتسجل، فمن غير الملفات دي الفولدرات الأربعة كانت هتختفي لما حد يعمل clone للمشروع. الاسم متعارف عليه، مش حاجة خاصة بـ git.`,
            R`اعمل git repo جديد في الفولدر. [[-q]] (quiet) متطبعش رسالة البداية، و [[-b main]] اسم أول branch يبقى [[main]] بدل الافتراضي اللي ممكن يكون [[master]] (و [[-b]] محتاجة git 2.28 أو أحدث).`,
            R`جهّز كل الملفات للـ commit ([[.]] = الفولدر الحالي وكل اللي جواه)، ما عدا اللي .gitignore بيقول عليه.`,
            R`اعمل أول commit بالرسالة اللي بعد [[-m]]، و [[-q]] من غير تفاصيل. لو git لسه مش عارف اسمك وإيميلك ([[git config --global user.name]] و [[user.email]]) الأمر ده غالبًا بيفشل، و [[set -e]] يوقف السكربت هنا.`,
            R`رسالة إن المشروع اتعمل، والسطر اللي بعدها بيوري الدليل.`,
            R`اعرض الـ commits، كل واحد في سطر ([[--oneline]]): رقم قصير والرسالة. هيظهر سطر واحد [[Initial commit]]، يعني الـ repo اتعمل والملفات اتسجلت فعلًا.`,
          ],
          sol: R`[[new-project my-app]] بيطبع [[Created my-app:]] وتحتها [[70c03d3 Initial commit]] (الرقم هيختلف). وجوه المشروع [[git status]] بيقول [[nothing to commit, working tree clean]]، و [[cat .gitignore]] بيطبع الخمس سطور. ونفس الاسم تاني: [[my-app already exists]] و exit 1. واسم فيه مسافة: [[Use letters, numbers, . _ - only]] و exit 2.

ولو وقف عند الـ commit برسالة [[Please tell me who you are]]، اظبط git مرة واحدة: [[git config --global user.name "Ali"]] و [[git config --global user.email "ali@example.com"]]، وامسح الفولدر اللي اتعمل نص وشغّله تاني.`,
          ref: [
            { t: R`git-init(1): -b`, url: "https://git-scm.com/docs/git-init" },
            { t: R`EditorConfig`, url: "https://editorconfig.org/" },
            { t: R`bash(1): trap ERR و set -E`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/heredoc و tee",
            "bash/trap",
            "bash/getopts",
          ],
        },
        {
          cmd: "site-check.sh",
          title: "الموقع وقع؟ نبّهني مرة واحدة، ولما يرجع قولّي",
          desc: R`سكربت بيطلب صفحة من موقعك ويشوف الـ status code. لو 2xx أو 3xx الموقع شغال، غير كده (أو مفيش رد خالص) واقع. ولما يقع بيبعت تنبيه مرة واحدة بس، مش كل ٥ دقايق، ولما يرجع يبعت إنه رجع.

[[curl -s -o /dev/null -w '%{http_code}']] بيرمي الصفحة ويطبع الكود بس (درس [[curl -w '%{http_code}']])، و [[--max-time 10]] عشان ميعلقش، و [[-L]] يتبع التحويلات. ولو موصلش خالص الكود بيطلع [[000]]. و [[=~ ^[23] ]] يعني الكود بيبدأ بـ 2 أو 3.

والسر في «مرة واحدة»: ملف حالة (state). أول ما الموقع يقع، السكربت بينبّه ويعمل ملف بـ [[touch]]. المرات اللي بعدها الملف موجود فمبينبهش تاني. ولما يرجع يلاقي الملف، فينبّه إنه رجع ويمسحه. واسم الملف من الـ URL بعد ما أي حرف مش حرف أو رقم يبقى [[_]] ([[$__{URL//[^a-zA-Z0-9]/_}]])، فكل موقع ليه ملفه.`,
          example: R`#!/usr/bin/env bash
# site-check.sh URL: لو الموقع وقع نبّه مرة واحدة، ولما يرجع نبّه إنه رجع
set -uo pipefail
URL="$__{1:?Usage: site-check.sh URL}"
STATE_DIR="$HOME/.cache/site-check"
STATE="$STATE_DIR/$__{URL//[^a-zA-Z0-9]/_}.down"
mkdir -p "$STATE_DIR"

alert() {
  echo "[$(date '+%F %T')] $*" | tee -a "$STATE_DIR/alerts.log" >&2
  # notify-send "site-check" "$*"     تنبيه على الديسكتوب
  # أو ابعته على Telegram (درس «تنبيه Telegram» في تاب VPS)
}

code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 -L "$URL")
if [[ "$code" =~ ^[23] ]]; then
  if [[ -f "$STATE" ]]; then
    alert "RECOVERED: $URL is back ($code)"
    rm -f "$STATE"
  fi
  echo "UP $code $URL"
else
  if [[ ! -f "$STATE" ]]; then
    alert "DOWN: $URL returned $code"
    touch "$STATE"
  fi
  echo "DOWN $code $URL" >&2
  exit 1
fi`,
          try: R`شغّل سيرفر تجربة [[python3 -m http.server 8765]] في ترمنال، وفي التاني [[bash site-check.sh http://127.0.0.1:8765/]]. وقّف السيرفر بـ Ctrl+C وشغّل السكربت مرتين، وبعدين شغّل السيرفر تاني وشغّل السكربت، وبص على [[~/.cache/site-check/alerts.log]].`,
          practice: [
            { lvl: 'سريع', t: R`شغّله على [[http://127.0.0.1:9/]] (مفيش حاجة شغالة على البورت ده).`, done: R`بيطبع [[DOWN 000 http://127.0.0.1:9/]] و exit 1. الكود [[000]] معناه curl موصلش للسيرفر خالص (curl نفسه بيخرج بـ 7)، مش إن السيرفر رد بخطأ.`, sol: R`~~~bash
bash site-check.sh http://127.0.0.1:9/; echo "exit=$?"
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:9/; echo "curl exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ مفيش حاجة شغالة على بورت 9)
$ bash ~/lab/bin/site-check.sh http://127.0.0.1:9/; echo "exit=$?"
[2026-12-23 23:41:49] DOWN: http://127.0.0.1:9/ returned 000
DOWN 000 http://127.0.0.1:9/
exit=1
$ curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:9/; echo "curl exit=$?"
000
curl exit=7
~~~

**ليه كده:** أي سيرفر بيرد بكود من 100 لـ 599. [[000]] معناه curl مستلمش رد خالص، و curl نفسه خرج بـ [[7]] (موصلش للبورت). السكربت اعتبره DOWN، وكتب تنبيه في alerts.log مرة واحدة، وخرج 1.

**الغلطة اللي بتحصل:** تقرا [[000]] كأنها خطأ من السيرفر وتدوّر في لوجات التطبيق. هنا الطلب موصلش أصلًا، فدوّر على الشبكة: البورت، والـ firewall، والسيرفر شغال ولا لأ.` },
            { lvl: 'تطبيق', t: R`[[sites.txt]] فيه ٣ URLs منهم واحد واقع، ولوب [[while read]] بيشغّل site-check.sh على كل واحد ويخرج 1 لو أي واحد واقع. امسح [[alerts.log]] قبل التجربة.`, done: R`سطر DOWN واحد و exit 1. وبعد ما تشغّله مرتين، [[grep -c DOWN ~/.cache/site-check/alerts.log]] بيطبع [[1]] مش 2: التنبيه مرة واحدة.`, sol: R`~~~bash check-all.sh
#!/usr/bin/env bash
# check-all.sh [FILE]: run site-check.sh on every URL in FILE (default sites.txt); exit 1 if any is down
set -uo pipefail
FILE="$__{1:-sites.txt}"
HERE="$(cd "$(dirname "$0")" && pwd)"
down=0
while read -r url _; do
  [[ -z "$url" || "$url" == \#* ]] && continue
  bash "$HERE/site-check.sh" "$url" < /dev/null || down=$((down + 1))
done < "$FILE"
echo "down: $down"
(( down == 0 ))
~~~

~~~text sites.txt
http://127.0.0.1:8081/
http://127.0.0.1:8082/
# the old one:
http://127.0.0.1:9/
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ python3 -m http.server شغال على 8081 و 8082، و alerts.log ممسوح قبلها)
$ bash ~/lab/bin/check-all.sh sites.txt; echo "exit=$?"
UP 200 http://127.0.0.1:8081/
UP 200 http://127.0.0.1:8082/
[2026-12-23 23:41:50] DOWN: http://127.0.0.1:9/ returned 000
DOWN 000 http://127.0.0.1:9/
down: 1
exit=1
$ bash ~/lab/bin/check-all.sh sites.txt > /dev/null 2>&1; echo "exit=$?"; grep -c DOWN ~/.cache/site-check/alerts.log
exit=1
1
~~~

**ليه كده:**
- [[read -r url _]] بياخد أول كلمة في السطر بس. والسطور الفاضية واللي بتبدأ بـ [[#]] بتتعدّى.
- [[< /dev/null]] على site-check عادة كويسة: لو أي أمر جوه اللوب قرا من stdin، هياكل باقي سطور الملف واللوب هيخلص بدري.
- [[|| down=...]] بيعدّ الواقعين، وآخر سطر بيخرج 1 لو فيه واحد على الأقل.
- التشغيلة التانية لقت ملف الحالة بتاع بورت 9 موجود، فمكتبتش تنبيه تاني: [[grep -c DOWN]] لسه 1.

**الغلطة اللي بتحصل:** تنسى سطر الـ [[#]]. سطر التعليق بيتبعت كأنه موقع:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ HOME مؤقت عشان التنبيه ميختلطش)
$ HOME=~/lab/csc1-home bash ~/lab/bin/site-check.sh "# the old one:"; echo "exit=$?"; curl -s -o /dev/null "# the old one:"; echo "curl exit=$?"
[2026-12-23 23:41:50] DOWN: # the old one: returned 000
DOWN 000 # the old one:
exit=1
curl exit=3
~~~

curl رفض الـ URL ([[3]] معناها URL مش مظبوط)، والسكربت كتب تنبيه DOWN لموقع مش موجود أصلًا.` },
            { lvl: 'تحدي', t: R`متنبّهش غير بعد ٣ مرات فشل ورا بعض (عشان الشبكة ممكن تهنّج ثانية): خلّي ملف الحالة فيه عدّاد.`, done: R`وقّف السيرفر وشغّل السكربت مرتين: مفيش DOWN في alerts.log. التالتة: سطر DOWN واحد. شغّل السيرفر تاني: سطر RECOVERED، والعدّاد رجع صفر.`, sol: R`~~~bash site-check.sh
#!/usr/bin/env bash
# site-check.sh URL: alert only after 3 failures in a row, and once when it's back
set -uo pipefail
URL="$__{1:?Usage: site-check.sh URL}"
LIMIT=$__{LIMIT:-3}
STATE_DIR="$HOME/.cache/site-check"
STATE="$STATE_DIR/$__{URL//[^a-zA-Z0-9]/_}.fails"     # holds the number of failures in a row
mkdir -p "$STATE_DIR"

alert() { echo "[$(date '+%F %T')] $*" | tee -a "$STATE_DIR/alerts.log" >&2; }

fails=0
[[ -f "$STATE" ]] && fails=$(< "$STATE")
code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 -L "$URL")
if [[ "$code" =~ ^[23] ]]; then
  (( fails >= LIMIT )) && alert "RECOVERED: $URL is back ($code)"
  rm -f "$STATE"
  echo "UP $code $URL"
else
  fails=$((fails + 1))
  echo "$fails" > "$STATE"
  (( fails == LIMIT )) && alert "DOWN: $URL returned $code ($fails times in a row)"
  echo "DOWN $code $URL (fail $fails)" >&2
  exit 1
fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ بورت 8083 مقفول، وبعدين python3 -m http.server اشتغل عليه قبل آخر تشغيلة)
$ for i in 1 2; do bash ~/lab/bin/site-check3.sh http://127.0.0.1:8083/; done; ls ~/.cache/site-check/; cat ~/.cache/site-check/*.fails; grep -c DOWN ~/.cache/site-check/alerts.log 2>/dev/null || echo "no alerts.log yet"
DOWN 000 http://127.0.0.1:8083/ (fail 1)
DOWN 000 http://127.0.0.1:8083/ (fail 2)
http___127_0_0_1_8083_.fails
2
no alerts.log yet
$ bash ~/lab/bin/site-check3.sh http://127.0.0.1:8083/; bash ~/lab/bin/site-check3.sh http://127.0.0.1:8083/; cat ~/.cache/site-check/alerts.log
[2026-12-23 23:41:50] DOWN: http://127.0.0.1:8083/ returned 000 (3 times in a row)
DOWN 000 http://127.0.0.1:8083/ (fail 3)
DOWN 000 http://127.0.0.1:8083/ (fail 4)
[2026-12-23 23:41:50] DOWN: http://127.0.0.1:8083/ returned 000 (3 times in a row)
$ bash ~/lab/bin/site-check3.sh http://127.0.0.1:8083/; cat ~/.cache/site-check/alerts.log; ls ~/.cache/site-check/
[2026-12-23 23:41:51] RECOVERED: http://127.0.0.1:8083/ is back (200)
UP 200 http://127.0.0.1:8083/
[2026-12-23 23:41:50] DOWN: http://127.0.0.1:8083/ returned 000 (3 times in a row)
[2026-12-23 23:41:51] RECOVERED: http://127.0.0.1:8083/ is back (200)
alerts.log
~~~

**ليه كده:**
- ملف الحالة فيه رقم: عدد مرات الفشل ورا بعض. كل فشل بيزوّده، وأي نجاح بيمسحه.
- التنبيه بيتكتب لما العدد يساوي [[LIMIT]] بالظبط: مرة التالتة كتبت DOWN، والرابعة لأ.
- RECOVERED بيتكتب بس لو العدد كان وصل LIMIT. فهزّة مرة أو مرتين مبتطلعش لا DOWN ولا RECOVERED.
- بعد الرجوع الملف اتمسح، و [[ls]] فيه [[alerts.log]] بس.

**الغلطة اللي بتحصل:** تكتب الشرط [[>=]] بدل [[==]]:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ نفس السكربت بعد sed 's/fails == LIMIT/fails >= LIMIT/'، ٥ مرات على بورت 9)
$ for i in 1 2 3 4 5; do bash sc-ge.sh http://127.0.0.1:9/ 2>/dev/null; done; grep -c DOWN ~/.cache/site-check/alerts.log
3
~~~

٣ تنبيهات بدل واحد: من التالتة لحد ما يرجع، كل تشغيلة بتنبّه. من cron كل ٥ دقايق ده تنبيه كل ٥ دقايق طول ما هو واقع.` },
          ],
          flag: "script",
          mac: ["both", R`شغال على الماك. بدل [[notify-send]] استخدم [[osascript -e 'display notification "down" with title "site-check"']].`],
          deep: {
            why: "عايز تعرف إن موقعك وقع قبل ما العميل يقولك. وأول نسخة من أي سكربت مراقبة بتعمل غلطة مشهورة: بتبعت تنبيه كل ٥ دقايق طول ما الموقع واقع، فبعد ساعة عندك ١٢ رسالة وبتبطّل تقرا التنبيهات خالص.",
            how: R`[[set -uo pipefail]] من غير [[-e]] عن قصد: curl لما يفشل بيرجع رقم غير صفر، وإحنا عايزين نكمّل ونتعامل مع الفشل بنفسنا مش السكربت يقف.

[[$HOME/.cache/site-check]] مكان معروف لملفات الحالة واللوج. و [[mkdir -p]] أول مرة بس.

فانكشن [[alert]] بتكتب السطر بالوقت في [[alerts.log]] وعلى الشاشة (stderr) بـ [[tee -a]]. ودي المكان الوحيد اللي تغيّره عشان التنبيه يوصلك بطريقة تانية: إشعار ديسكتوب، أو Telegram، أو إيميل.

ملف الحالة بيحوّل السكربت من «صورة للحظة» لحاجة فاكرة اللي فات: وجوده يعني «آخر مرة كان واقع». فالتنبيه بيحصل بس لما الحالة تتغير: من شغال لواقع، أو من واقع لشغال.

و [[exit 1]] لما يكون واقع، عشان لو حد شغّله من سكربت تاني أو CI يعرف.`,
            when: "مع cron كل ٥ دقايق (درس [[cron للسكربت]]) لكل موقع أو API عندك، ويفضل من جهاز أو سيرفر تاني غير اللي عليه الموقع، لأن لو السيرفر نفسه وقع السكربت هيقع معاه.",
            mistakes: R`تنبيه في كل تشغيلة من غير ملف حالة. و curl من غير [[--max-time]]، فسيرفر معلّق يعلّق السكربت. ونسيان [[-L]]، فموقع بيحوّل لـ https يطلع 301 (ودي محسوبة شغال هنا، بس لو صفحة login بتحوّل لصفحة error مش هتعرف). وتشغيل الفحص من نفس السيرفر.`
          },
          teach: R`## الفكرة

السكربت بيجيب الـ status code بتاع الموقع، ويقارنه بالمرة اللي فاتت عن طريق ملف حالة: لو الحالة اتغيّرت (وقع أو رجع) بينبّه، لو زي ما هي بيسكت. اتجرب في container أوبونتو 24.04 مع سيرفر تجربة [[python3 -m http.server 8765]].

---

## ١. [[set -uo pipefail]] من غير [[-e]]

curl بيرجع رقم غير صفر لما الموقع واقع، وإحنا عايزين نتعامل مع ده بنفسنا مش السكربت يقف.

---

## ٢. ملف الحالة

~~~bash
URL="$__{1:?Usage: site-check.sh URL}"
STATE_DIR="$HOME/.cache/site-check"
STATE="$STATE_DIR/$__{URL//[^a-zA-Z0-9]/_}.down"
mkdir -p "$STATE_DIR"
~~~

[[$__{URL//[^a-zA-Z0-9]/_}]]: [[//]] استبدل الكل، و [[[^a-zA-Z0-9]]] أي حرف **مش** حرف ولا رقم ([[^]] جوه الأقواس = «مش»)، و [[_]] البديل:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، والسيرفر python3 -m http.server 8765)
$ URL='https://example.com/a?b=1'; echo "$__{URL//[^a-zA-Z0-9]/_}"
https___example_com_a_b_1
~~~

فاسم الملف مفيهوش [[/]] ولا [[:]]، وكل URL ليه ملفه. وفي التجربة اتعمل [[http___127_0_0_1_8765_.down]].

---

## ٣. فانكشن [[alert]]

~~~bash
alert() {
  echo "[$(date '+%F %T')] $*" | tee -a "$STATE_DIR/alerts.log" >&2
}
~~~

السطر بالوقت، و [[tee -a]] يضيفه في [[alerts.log]]، و [[>&2]] النسخة اللي على الشاشة تروح stderr. والسطرين المتعلّقين ([[#]]) أماكن تحط فيها تنبيه حقيقي.

---

## ٤. [[code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 -L "$URL")]]

| الحتة | معناها |
|---|---|
| [[-s]] | ساكت: من غير شريط التقدم ولا رسايل الأخطاء |
| [[-o /dev/null]] | ارمي الصفحة نفسها |
| [[-w '%{http_code}']] | write-out: اطبع الـ status code بعد ما تخلص |
| [[--max-time 10]] | ١٠ ثواني بالكتير وإلا اعتبره فشل |
| [[-L]] | لو الصفحة عملت redirect امشي وراه، وخد كود آخر صفحة |

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، والسيرفر python3 -m http.server 8765؛ 8766 مفيش عليه حاجة، و /sub فولدر فالسيرفر بيحوّل لـ /sub/)
$ curl -s -o /dev/null -w '%{http_code}\n' --max-time 10 -L http://127.0.0.1:8765/
200
$ curl -s -o /dev/null -w '%{http_code}\n' --max-time 10 -L http://127.0.0.1:8766/; echo "curl exit=$?"
000
curl exit=7
$ curl -s -o /dev/null -w '%{http_code}\n' --max-time 10 http://127.0.0.1:8765/sub
301
$ curl -s -o /dev/null -w '%{http_code}\n' --max-time 10 -L http://127.0.0.1:8765/sub
200
~~~

---

## ٥. القرار

~~~bash
if [[ "$code" =~ ^[23] ]]; then
  if [[ -f "$STATE" ]]; then
    alert "RECOVERED: $URL is back ($code)"
    rm -f "$STATE"
  fi
  echo "UP $code $URL"
else
  if [[ ! -f "$STATE" ]]; then
    alert "DOWN: $URL returned $code"
    touch "$STATE"
  fi
  echo "DOWN $code $URL" >&2
  exit 1
fi
~~~

[[^[23]]] الكود بيبدأ بـ 2 أو 3. والجدول ده كل الحالات:

| الموقع دلوقتي | ملف الحالة | بيعمل إيه |
|---|---|---|
| شغال | مش موجود | [[UP]] بس |
| شغال | موجود | تنبيه RECOVERED، ويمسح الملف |
| واقع | مش موجود | تنبيه DOWN، ويعمل الملف |
| واقع | موجود | [[DOWN]] بس، من غير تنبيه |

---

## ٦. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، والسيرفر python3 -m http.server 8765؛ السيرفر شغال)
$ bash site-check.sh http://127.0.0.1:8765/; echo "exit=$?"
UP 200 http://127.0.0.1:8765/
exit=0
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، والسيرفر python3 -m http.server 8765؛ وقّفناه، أول مرة)
$ bash site-check.sh http://127.0.0.1:8765/; echo "exit=$?"
[2026-12-24 03:23:42] DOWN: http://127.0.0.1:8765/ returned 000
DOWN 000 http://127.0.0.1:8765/
exit=1
$ ls ~/.cache/site-check
alerts.log
http___127_0_0_1_8765_.down
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، والسيرفر python3 -m http.server 8765؛ لسه واقف، تاني مرة)
$ bash site-check.sh http://127.0.0.1:8765/; echo "exit=$?"
DOWN 000 http://127.0.0.1:8765/
exit=1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، والسيرفر python3 -m http.server 8765؛ شغّلناه تاني)
$ bash site-check.sh http://127.0.0.1:8765/; echo "exit=$?"
[2026-12-24 03:23:43] RECOVERED: http://127.0.0.1:8765/ is back (200)
UP 200 http://127.0.0.1:8765/
exit=0
$ cat ~/.cache/site-check/alerts.log
[2026-12-24 03:23:42] DOWN: http://127.0.0.1:8765/ returned 000
[2026-12-24 03:23:43] RECOVERED: http://127.0.0.1:8765/ is back (200)
~~~

و [[alerts.log]] فيه سطرين بس: DOWN و RECOVERED. ومسار مش موجود ([[/nope]]) طلّع [[DOWN 404]] وتنبيه، لأن 404 مش 2xx ولا 3xx:

~~~text اتشغّل فعلًا (ubuntu:24.04، curl 8.5.0، يوزر bob، والسيرفر python3 -m http.server 8765)
$ bash site-check.sh http://127.0.0.1:8765/nope; echo "exit=$?"
[2026-12-24 03:23:43] DOWN: http://127.0.0.1:8765/nope returned 404
DOWN 404 http://127.0.0.1:8765/nope
exit=1
~~~

---

## الخلاصة

- [[curl -s -o /dev/null -w '%{http_code}' --max-time 10 -L]] = الكود بس، و 000 = مفيش رد.
- ملف الحالة بيخلي التنبيه مرة عند الوقوع ومرة عند الرجوع.
- [[exit 1]] لما يكون واقع.
- على الماك شغال زي ما هو، وبدل [[notify-send]] استخدم [[osascript -e 'display notification ...']] (من الـ docs).`,
          lines: [
            R`صارم في حاجتين: [[-u]] المتغير المش متعرّف غلطة، و [[-o pipefail]] الـ pipe يفشل لو أي جزء فيه فشل. ومن غير [[-e]] عن قصد: لما الموقع يقع [[curl]] بيفشل، ولو [[-e]] شغالة السكربت كان هيقف عند الـ curl قبل ما ينبّه، والتنبيه هو الهدف.`,
            R`الـ URL من أول argument. [[$__{1:?...}]]: لو مش موجود اطبع سطر الاستخدام على stderr واخرج بـ [[1]]، فالسكربت ميشتغلش على عنوان فاضي.`,
            R`فولدر [[~/.cache/site-check]] فيه ملف الحالة لكل موقع ولوج التنبيهات. [[~/.cache]] المكان المتعارف عليه في لينكس للملفات اللي البرامج بتعملها لنفسها، فمتتلخبطش مع ملفاتك.`,
            R`مسار ملف الحالة: الاستبدال ده بيحوّل كل حرف مش حرف إنجليزي ولا رقم في الـ URL لـ [[_]]، فـ [[https://example.com]] يبقى [[https___example_com.down]]. لأن [[/]] مينفعش في اسم ملف، وكده كل موقع ليه ملف حالة لوحده.`,
            R`اعمل الفولدر، و [[-p]] متشتكيش لو موجود (وهو هيبقى موجود من تاني تشغيلة)، وبتعمل الفولدرات الأب لو ناقصة.`,
            R`بداية فانكشن اسمها [[alert]]، بنستخدمها في مكانين (الموقع وقع / الموقع رجع)، فشكل التنبيه ومكانه يتغيروا من حتة واحدة. لو حبيت تبعت التنبيه على Telegram أو إيميل، تزوّده هنا بس.`,
            R`[[$*]] كل الكلام اللي اتبعت للفانكشن في نص واحد، وقبله الوقت من [[date '+%F %T']] (تاريخ وساعة). الـ pipe بيدّي السطر لـ [[tee -a]] اللي بيضيفه في آخر [[alerts.log]] ([[-a]] = append، من غيرها الملف يتمسح كل مرة) وبيطبعه كمان، و [[>&2]] بتخلي الطباعة دي على stderr.`,
            R`[[}]] بتقفل الفانكشن [[alert]].`,
            R`[[curl]] بيطلب الصفحة: [[-s]] من غير شريط تقدم ولا رسايل، و [[-o /dev/null]] ارمي محتوى الصفحة، و [[-w '%{http_code}']] اطبع الـ status code بس (زي [[200]]) فيتحفظ في [[code]]، و [[--max-time 10]] متستناش أكتر من ١٠ ثواني، و [[-L]] امشي ورا الـ redirects. لو السيرفر مردش خالص الكود بيطلع [[000]].`,
            R`لو الكود بيبدأ برقم 2 (نجاح زي [[200]]) أو 3 (redirect)، يبقى الموقع شغال... أي حاجة تانية ([[000]] أو [[404]] أو [[500]]) بتروح لفرع الوقوع تحت.`,
            R`...ولو ملف الحالة موجود ([[-f]])، يبقى آخر فحص كان شايف الموقع واقع، فده رجوع جديد يستاهل تنبيه.`,
            R`...ابعت تنبيه [[RECOVERED]] فيه الـ URL والكود، فتعرف إن المشكلة اتحلت ومتفضلش قلقان.`,
            R`...وامسح ملف الحالة، فالفحوصات الجاية تعرف إن الموقع شغال ومتنبّهش بـ «رجع» تاني. [[-f]] مع [[rm]] معناها متشتكيش لو الملف مش موجود.`,
            R`[[fi]] بتقفل الـ [[if]] اللي بتسأل «كان واقع آخر مرة؟».`,
            R`اطبع سطر [[UP]] بالكود والـ URL على stdout في كل فحص ناجح، فلو بتشغّله من cron وبتحفظ الناتج في لوج يبقى عندك سجل بكل الفحوصات.`,
            R`[[else]]: الكود مش 2xx ولا 3xx (مثلًا [[000]] لو السيرفر مردش، أو [[500]] أو [[404]])، يعني الموقع واقع.`,
            R`...ولو ملف الحالة مش موجود ([[!]] بتقلب [[-f]])، يبقى ده أول فحص يلاحظ إن الموقع وقع.`,
            R`...ابعت تنبيه [[DOWN]] بالـ URL والكود اللي رجع، فتعرف نوع المشكلة: [[000]] السيرفر مش بيرد خالص، و [[5xx]] غلطة في التطبيق نفسه.`,
            R`...واعمل ملف الحالة فاضي بـ [[touch]]. ده «الذاكرة» بين التشغيلات: الفحص الجاي يلاقيه فمينبّهش تاني، فمتجيلكش رسالة كل ٥ دقايق طول ما الموقع واقع.`,
            R`[[fi]] بتقفل الـ [[if]] اللي بتسأل «أول مرة نلاحظ؟».`,
            R`اطبع [[DOWN]] على stderr ([[>&2]]) في كل فحص فاشل، حتى لو التنبيه اتبعت قبل كده، فاللوج يبين الموقع فضل واقع قد إيه.`,
            R`اخرج بـ [[1]] (فشل)، فأي حاجة شغّلت السكربت (cron أو سكربت تاني أو [[&&]]) تعرف إن الموقع واقع من الـ exit code من غير ما تقرا الكلام.`,
            R`[[fi]] بتقفل الـ [[if]] الكبيرة (شغال ولا واقع). ولو الموقع شغال السكربت بيخلص بـ [[0]].`,
          ],
          sol: R`والسيرفر شغال: [[UP 200 http://127.0.0.1:8765/]] و exit 0. بعد ما توقفه، أول تشغيلة: [[[2026-10-01 16:16:17] DOWN: http://127.0.0.1:8765/ returned 000]] و [[DOWN 000 ...]] و exit 1، والتانية [[DOWN 000 ...]] بس من غير تنبيه. وبعد ما ترجّعه: [[RECOVERED: http://127.0.0.1:8765/ is back (200)]] و [[UP 200 ...]]. و alerts.log فيه سطرين بس: DOWN و RECOVERED.

الـ 000 معناها curl موصلش خالص (مفيش حاجة على البورت). ولو جرّبت مسار مش موجود زي [[/nope]] هتاخد [[DOWN 404]]، وده صح لأن 404 مش 2xx ولا 3xx. ولو عايز تبدأ من الأول امسح [[~/.cache/site-check]].`,
          ref: [
            { t: R`curl(1): -w و http_code و EXIT CODES`, url: "https://man7.org/linux/man-pages/man1/curl.1.html" },
            { t: R`bash(1): read و while`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
          ],
          pre: [
            "bash/curl -w '%{http_code}'",
            "bash/while read",
            "bash/date +%F",
          ],
        },
        {
          cmd: "disk-alert.sh",
          title: "نبّهني قبل ما الديسك يتملي",
          desc: R`سكربت بيقرا نسبة الامتلاء لكل ديسك حقيقي من [[df]]، ولو أي واحد عدّى حد معين (الافتراضي 85%) بيطبع تحذير ويخرج بـ 1. تحطه في cron كل ساعة، فتعرف قبل ما الديسك يوصل 100% والدنيا تقع.

[[df -P]] بيطبع كل ديسك في سطر واحد بشكل ثابت (P من POSIX)، و awk بياخد العمود الخامس (النسبة زي [[69%]]) والسادس (مكان الديسك زي [[/]])، ويسيب بس الديسكات الحقيقية اللي اسمها بيبدأ بـ [[/dev/]] ومش [[loop]]، فيتجاهل tmpfs و snap. و [[while read -r use mount]] بيقرا العمودين في متغيرين. و [[$__{use%\%}]] بيشيل علامة [[%]] من آخر الرقم عشان نقارنه.

[[status]] بيبدأ 0، وأي ديسك فوق الحد بيخليه 1، والسكربت بيخرج بيه في الآخر، فـ cron أو سكربت تاني يعرف إن فيه مشكلة.`,
          example: R`#!/usr/bin/env bash
# disk-alert.sh [LIMIT]: نبّه لو أي ديسك حقيقي عدّى النسبة دي (الافتراضي 85)
set -euo pipefail
LIMIT="$__{1:-85}"
status=0

while read -r use mount; do
  pct="$__{use%\%}"
  if [[ "$pct" -ge "$LIMIT" ]]; then
    echo "WARNING: $mount is $__{pct}% full (limit $__{LIMIT}%)" >&2
    status=1
  fi
done < <(df -P | awk 'NR > 1 && $1 ~ /^\/dev\// && $1 !~ /loop/ {print $5, $6}')

[[ $status -eq 0 ]] && echo "All disks below $__{LIMIT}%"
exit $status`,
          try: R`شغّله عادي، وبعدين بحد صغير جدًا زي [[bash disk-alert.sh 5]] عشان تشوف شكل التحذير، واطبع [[echo $?]] بعد كل مرة.`,
          practice: [
            { lvl: 'سريع', t: R`[[bash disk-alert.sh 100; echo $?]] وبعده [[bash disk-alert.sh 1; echo $?]].`, done: R`الأول [[All disks below 100%]] و [[0]] (إلا لو ديسك مليان على الآخر)، والتاني سطر WARNING لكل ديسك مستخدم ١٪ أو أكتر و [[1]].`, sol: R`~~~bash
bash disk-alert.sh 100; echo "exit=$?"
bash disk-alert.sh 1; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 في Docker، يوزر ali)
$ bash ~/lab/bin/disk-alert.sh 100; echo "exit=$?"
All disks below 100%
exit=0
$ bash ~/lab/bin/disk-alert.sh 1; echo "exit=$?"
WARNING: /etc/hosts is 2% full (limit 1%)
exit=1
~~~

**ليه كده:**
- الحد 100: مفيش ديسك مليان على الآخر، فطبع [[All disks below 100%]] و 0.
- الحد 1: أي ديسك مستخدم ١٪ أو أكتر بيطلع، و 1.
- جوه Docker السطر الوحيد اللي بيبدأ بـ [[/dev/]] هو [[/etc/hosts]]: ملف Docker بيركّبه من الديسك الحقيقي. على جهازك هتشوف [[/]] و [[/boot]] وأي ديسك تاني.

**الغلطة اللي بتحصل:** تشيل فلتر [[/dev/]] من awk. ده اللي كان هيدخل:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ أنظمة الملفات اللي مش ديسك حقيقي بس)
$ df -P -t overlay -t tmpfs | awk 'NR > 1 {print $1, $5, $6}'
overlay 2% /
tmpfs 0% /dev
shm 0% /dev/shm
tmpfs 1% /run
tmpfs 0% /run/lock
~~~

[[tmpfs]] في الرامات وبيتمسح مع الريستارت، و overlay هو طبقات الـ container. تنبيه عليهم بيبقى إزعاج مش مشكلة ديسك.` },
            { lvl: 'تطبيق', t: R`نفس الفحص للـ inodes بـ [[df -iP]]: الديسك ممكن يبقى فيه مساحة والـ inodes خلصت من ملايين الملفات الصغيرة.`, done: R`أول سطر في [[df -iP]] بيبين إن العمود الخامس [[IUse%]]، و [[bash disk-alert.sh 1]] بيطبع سطور فيها كلمة inodes جنب سطور المساحة.`, sol: R`~~~bash disk-alert.sh
#!/usr/bin/env bash
# disk-alert.sh [LIMIT]: warn if any real disk is past LIMIT% full, in space or in inodes (default 85)
set -euo pipefail
LIMIT="$__{1:-85}"
status=0

check() {            # check WHAT DF_FLAGS: one line per real disk over the limit
  local what=$1 flags=$2 use mount pct
  while read -r use mount; do
    pct="$__{use%\%}"
    [[ "$pct" == "-" ]] && continue                     # some filesystems have no inode count
    if [[ "$pct" -ge "$LIMIT" ]]; then
      echo "WARNING: $mount $what is $__{pct}% used (limit $__{LIMIT}%)" >&2
      status=1
    fi
  done < <(df "$flags" | awk 'NR > 1 && $1 ~ /^\/dev\// && $1 !~ /loop/ {print $5, $6}')
}
check space  -P
check inodes -iP

[[ $status -eq 0 ]] && echo "All disks below $__{LIMIT}% (space and inodes)"
exit $status
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 في Docker، يوزر ali)
$ df -iP | head -1
Filesystem       Inodes   IUsed    IFree IUse% Mounted on
$ df -iP | awk 'NR > 1 && $1 ~ /^\/dev\//'
/dev/sdd       67108864  149820 66959044    1% /etc/hosts
$ bash ~/lab/bin/disk-alert1.sh 1; echo "exit=$?"
WARNING: /etc/hosts space is 2% used (limit 1%)
WARNING: /etc/hosts inodes is 1% used (limit 1%)
exit=1
~~~

**ليه كده:**
- [[df -iP]] نفس الأعمدة، بس بيعدّ الـ inodes (مكان لكل ملف) بدل البايتات. العمود الخامس [[IUse%]] بنفس شكل [[Use%]]، فنفس الـ awk نافع.
- اللوب بقى فانكشن بتاخد الـ flags، وبتتنادى مرتين.
- [[-]] بيتعدّى: بعض أنظمة الملفات مبتعدّش inodes، و df بيطبع [[-]] مكان النسبة.

**الغلطة اللي بتحصل:** تنسى سطر الـ [[-]]:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ pct="-"; [[ "$pct" -ge 85 ]]; echo "exit=$?"
environment: line 1: [[: -: syntax error: operand expected (error token is "-")
exit=1
~~~

bash طبع غلطة syntax وكود 1. جوه [[if]] الغلطة بتتحسب «لأ» والسكربت بيكمّل، بس كل تشغيلة من cron هتكتب الغلطة دي في اللوج على كل نظام ملفات من غير inodes، ومحدش هيعرف إن الفحص ده مبيشتغلش.` },
            { lvl: 'تحدي', t: R`نبّه مرة واحدة في اليوم لكل mount: ملف حالة باسم الـ mount فيه التاريخ، زي site-check.`, done: R`شغّله مرتين بحد 1: [[alerts.log]] فيه سطر واحد لكل mount مش اتنين، والـ exit code [[1]] في المرتين (الحالة لسه وحشة). ولو غيّرت التاريخ اللي في ملف الحالة لامبارح بينبّه تاني.`, sol: R`~~~bash disk-alert.sh
#!/usr/bin/env bash
# disk-alert.sh [LIMIT]: warn once a day per mount (a state file per mount holds the day it last warned)
set -euo pipefail
LIMIT="$__{1:-85}"
STATE_DIR="$HOME/.cache/disk-alert"
mkdir -p "$STATE_DIR"
today=$(date +%F)
status=0

while read -r use mount; do
  pct="$__{use%\%}"
  [[ "$pct" -ge "$LIMIT" ]] || continue
  status=1
  state="$STATE_DIR/$__{mount//\//_}.day"
  if [[ -f "$state" && "$(< "$state")" == "$today" ]]; then
    continue                                     # already warned today
  fi
  echo "[$(date '+%F %T')] WARNING: $mount is $__{pct}% full (limit $__{LIMIT}%)" | tee -a "$STATE_DIR/alerts.log" >&2
  echo "$today" > "$state"
done < <(df -P | awk 'NR > 1 && $1 ~ /^\/dev\// && $1 !~ /loop/ {print $5, $6}')

[[ $status -eq 0 ]] && echo "All disks below $__{LIMIT}%"
exit $status
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 في Docker، يوزر ali)
$ bash ~/lab/bin/disk-alert2.sh 1; echo "exit=$?"; bash ~/lab/bin/disk-alert2.sh 1; echo "exit=$?"
[2026-12-23 23:41:51] WARNING: /etc/hosts is 2% full (limit 1%)
exit=1
exit=1
$ wc -l < ~/.cache/disk-alert/alerts.log; ls ~/.cache/disk-alert/
1
_etc_hosts.day
alerts.log
$ date -d yesterday +%F > ~/.cache/disk-alert/_etc_hosts.day; bash ~/lab/bin/disk-alert2.sh 1; echo "exit=$?"; wc -l < ~/.cache/disk-alert/alerts.log
[2026-12-23 23:41:51] WARNING: /etc/hosts is 2% full (limit 1%)
exit=1
2
~~~

**ليه كده:**
- لكل mount ملف حالة اسمه من المسار بعد ما الـ [[/]] تبقى [[_]] ([[$__{mount//\//_}]])، وجواه تاريخ آخر تنبيه.
- لو التاريخ اللي جوه هو النهارده، مفيش تنبيه تاني، و alerts.log فضل سطر واحد.
- [[status=1]] بيتحط قبل الفحص، فالـ exit code 1 في المرتين. التنبيه اتمنع بس، المشكلة لسه موجودة وأي حاجة بتراقب الكود هتشوفها.
- لما التاريخ بقى امبارح، نبّه تاني، و alerts.log بقى سطرين.

**الغلطة اللي بتحصل:** تخرج 0 لما التنبيه يتمنع ([[exit 0]] في فرع «نبّهت النهارده»). كده التشغيلة التانية هتقول إن كل حاجة تمام والديسك لسه مليان.` },
          ],
          flag: "script",
          mac: ["both", R`[[df -P]] موجود على الماك والأعمدة نفس الترتيب، والديسكات اسمها زي [[/dev/disk3s1]]. على الماك هتلاقي كذا volume من نفس الديسك، وده طبيعي.`],
          deep: {
            why: "لما الديسك يتملي، قاعدة البيانات بتقف، واللوجات بتفشل، والموقع بيطلع errors غريبة. والمشكلة بتيجي فجأة: لوج كبر، أو باك أب اتراكم. تحذير عند ٨٥% بيديك وقت تتصرف (درس [[df / du]] بيقولك تدوّر إزاي).",
            how: R`[[NR > 1]] في awk بيعدّي سطر العناوين، و [[$1 ~ /^\/dev\//]] أول عمود بيبدأ بـ [[/dev/]]، و [[!~ /loop/]] مش loop (أوبونتو بيعمل loop لكل برنامج snap، وكلهم 100% مليانين ودي حاجة طبيعية).

و [[< <(...)]] عشان اللوب يفضل في الشيل الأصلي و [[status]] بعده يبقى فيه القيمة الصح (درس [[find -print0 | while read]]). لو استخدمت [[df | while]] كان status هيفضل 0 دايمًا.

[[$__{use%\%}]]: [[%]] الأولى معناها «شيل من الآخر»، و [[\%]] التانية علامة % حرفية. فـ [[69%]] تبقى [[69]].

والسطر قبل الأخير بيطبع رسالة الاطمئنان بس لو كله تمام، و [[exit $status]] بيرجّع 0 أو 1.`,
            when: "على كل سيرفر، من cron كل ساعة، ومعاه تنبيه يوصلك (زي alert في درس site-check.sh). وعلى جهازك لو مساحته صغيرة.",
            mistakes: R`إنك تفحص [[/]] بس وقاعدة البيانات على ديسك تاني. وتسيب loop و tmpfs في الفحص، فيجيلك تنبيه كل ساعة على حاجة مش مشكلة. و [[df | while read]] مع متغير status، فالسكربت يقول «تمام» دايمًا. والـ inodes: ممكن الديسك يبقى فيه مساحة بس ميقدرش يعمل ملفات جديدة لأن عدد الملفات خلص؛ [[df -i]] بيوريك ده.`
          },
          teach: R`## الفكرة

[[df]] بيطلّع جدول الديسكات، و awk بيختار منه الديسكات الحقيقية ويطبع النسبة والمكان، واللوب بيقارن كل نسبة بالحد. اتجرب في container أوبونتو 24.04 جديد (من غير فولدرات متوصلة).

---

## ١. [[LIMIT="$__{1:-85}"]] و [[status=0]]

الحد من أول argument أو 85. و [[status]] هيبقى 1 لو لقينا مشكلة، والسكربت بيخرج بيه.

---

## ٢. [[df -P]]

[[-P]] (POSIX) كل ديسك في سطر واحد بأعمدة ثابتة:

~~~text اتشغّل فعلًا (ubuntu:24.04 container جديد على Docker Desktop من غير فولدرات متوصلة، bash 5.2.21، يوزر root)
$ df -P
Filesystem     1024-blocks     Used Available Capacity Mounted on
overlay         1055762868 14327316 987732080       2% /
tmpfs                65536        0     65536       0% /dev
shm                  65536        0     65536       0% /dev/shm
/dev/sdd        1055762868 14327316 987732080       2% /etc/hosts
tmpfs                    4        0         4       0% /proc/acpi
~~~

العمود الأول اسم الديسك، والخامس النسبة، والسادس مكانه في الشجرة.

---

## ٣. [[awk 'NR > 1 && $1 ~ /^\/dev\// && $1 !~ /loop/ {print $5, $6}']]

awk بيمشي على السطور، ولكل سطر: لو الشرط صح نفّذ اللي بين [[{ }]].

| الحتة | معناها |
|---|---|
| [[NR > 1]] | رقم السطر أكبر من 1: عدّي سطر العناوين |
| [[$1 ~ /^\/dev\//]] | العمود الأول بيبدأ بـ [[/dev/]] (و [[\/]] شرطة حرفية) |
| [[$1 !~ /loop/]] | ومش فيه loop (برامج snap على أوبونتو، دايمًا 100%) |
| [[{print $5, $6}]] | اطبع النسبة والمكان |

~~~text اتشغّل فعلًا (ubuntu:24.04 container جديد على Docker Desktop من غير فولدرات متوصلة، bash 5.2.21، يوزر root)
$ df -P | awk 'NR > 1 && $1 ~ /^\/dev\// && $1 !~ /loop/ {print $5, $6}'
2% /etc/hosts
~~~

جوه Docker الـ [[/]] اسمه [[overlay]] فاتشال، واللي فضل [[/etc/hosts]]: ملف Docker بيوصّله من الديسك الحقيقي. على سيرفر عادي هتلاقي [[/]] نفسه زي [[/dev/sda1]].

---

## ٤. اللوب

~~~bash
while read -r use mount; do
  pct="$__{use%\%}"
  if [[ "$pct" -ge "$LIMIT" ]]; then
    echo "WARNING: $mount is $__{pct}% full (limit $__{LIMIT}%)" >&2
    status=1
  fi
done < <(df -P | awk '...')
~~~

### [[read -r use mount]]

بيقرا سطر ويقسمه على المسافات: أول كلمة في [[use]] ([[2%]]) والباقي في [[mount]].

### [[$__{use%\%}]]

[[%]] الأولى «شيل من الآخر»، و [[\%]] علامة % حرفية. [[69%]] بقت [[69]]، ومن غير الـ backslash [[$__{use%%}]] رجّعت [[69%]] زي ما هي:

~~~text اتشغّل فعلًا (ubuntu:24.04 container جديد على Docker Desktop من غير فولدرات متوصلة، bash 5.2.21، يوزر root)
$ use=69%; echo "$__{use%\%}"; echo "$__{use%%}"
69
69%
~~~

### [[-ge]] و [[$__{pct}%]]

[[-ge]] مقارنة أرقام. و [[$__{pct}]] بالأقواس عشان الـ [[%]] اللي بعدها متلزقش في الاسم.

### [[done < <(...)]]

[[<(...)]] بيحوّل ناتج الأمر لملف، و [[<]] بيدخّله للوب. والفرق عن [[df | while]]: الـ pipe بيشغّل اللوب في subshell، فـ [[status]] بيتغيّر هناك ويضيع:

~~~text اتشغّل فعلًا (ubuntu:24.04 container جديد على Docker Desktop من غير فولدرات متوصلة، bash 5.2.21، يوزر root؛ المتغير A فيه برنامج الـ awk اللي فوق)
$ status=0; df -P | awk "$A" | while read -r use mount; do status=1; done; echo "status=$status (pipe)"
status=0 (pipe)
$ status=0; while read -r use mount; do status=1; done < <(df -P | awk "$A"); echo "status=$status (< <(...))"
status=1 (< <(...))
~~~

---

## ٥. الآخر

~~~bash
[[ $status -eq 0 ]] && echo "All disks below $__{LIMIT}%"
exit $status
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 container جديد على Docker Desktop من غير فولدرات متوصلة، bash 5.2.21، يوزر root؛ disk-alert.sh هو الـ example)
$ bash disk-alert.sh; echo "exit=$?"
All disks below 85%
exit=0
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 container جديد على Docker Desktop من غير فولدرات متوصلة، bash 5.2.21، يوزر root)
$ bash disk-alert.sh 1; echo "exit=$?"
WARNING: /etc/hosts is 2% full (limit 1%)
exit=1
~~~

---

## الخلاصة

| الجزء | ليه |
|---|---|
| [[df -P]] | سطر لكل ديسك |
| awk | الديسكات الحقيقية بس، والنسبة والمكان |
| [[< <(...)]] | [[status]] يفضل في الشيل الأصلي |
| [[$__{use%\%}]] | الرقم من غير % |
| [[exit $status]] | cron أو سكربت تاني يعرف |

وفيه تاني: [[df -i]] بيوري الـ inodes (عدد الملفات). على الماك [[df -P]] بنفس الأعمدة، والديسكات اسمها زي [[/dev/disk3s1]] (من الـ man page).`,
          lines: [
            R`الوضع الصارم: [[-e]] أي أمر يفشل يوقف السكربت، و [[-u]] المتغير المش متعرّف غلطة (فغلطة في اسم متغير متعديش بهدوء)، و [[-o pipefail]] الـ pipe يفشل لو أي جزء فيه فشل مش آخر واحد بس.`,
            R`الحد من أول argument، و [[$__{1:-85}]] يعني لو مفيش argument خليه [[85]]. فـ [[disk-alert.sh]] لوحدها تنبّه عند ٨٥٪، و [[disk-alert.sh 90]] عند ٩٠٪.`,
            R`المتغير ده هيبقى الـ exit code في الآخر: [[0]] (تمام) لحد ما ديسك يعدّي الحد. بنكمّل نفحص كل الديسكات بدل ما نخرج عند أول واحد، وبعدين نخرج بالنتيجة.`,
            R`[[read]] بيقرا سطر سطر من اللي داخل للوب (من آخر سطر في [[done]])، ويقسم السطر على المسافات: أول كلمة في [[use]] (زي [[91%]]) والباقي كله في [[mount]] (زي [[/]]). و [[-r]] بتخلي الـ backslash يتقري زي ما هو.`,
            R`[[$__{use%\%}]] بتشيل علامة [[%]] من آخر النسبة ([[%]] جوه الأقواس معناها «شيل من الآخر»، و [[\%]] هي العلامة نفسها)، فـ [[91%]] تبقى [[91]]، لأن المقارنة اللي جاية محتاجة رقم.`,
            R`[[-ge]] (greater or equal) بتقارن كأرقام: «أكبر من أو يساوي الحد؟». لو استخدمت [[>]] بدلها كانت هتقارن كنصوص حرف حرف، فـ [[9]] تطلع أكبر من [[85]].`,
            R`...اطبع تحذير على stderr ([[>&2]]) فيه مكان الديسك ونسبته والحد. [[$__{pct}]] بالأقواس عشان [[%]] لازقة في آخر المتغير، والأقواس بتوضّح فين الاسم بيخلص.`,
            R`...وخلّي [[status=1]] عشان السكربت يخرج بفشل في الآخر، من غير ما نوقف اللوب، فكل الديسكات اللي فوق الحد تتطبع.`,
            R`[[fi]] بتقفل الـ [[if]] اللي بتقارن بالحد.`,
            R`[[done]] بتقفل اللوب، و [[< <( )]] بتدخّل له ناتج الأوامر اللي جوه كأنه ملف. [[df -P]] بيطبع كل ديسك في سطر واحد ثابت الشكل، و [[awk]] بيسيب السطور اللي: بعد سطر العناوين ([[NR > 1]])، وأول عمود فيها بيبدأ بـ [[/dev/]] (ديسك حقيقي) ومش [[loop]] (صور snap)، ويطبع العمود 5 (النسبة) و 6 (المكان). ومنستخدمش [[df | while]] لأن اللوب ساعتها بتشتغل في subshell و [[status=1]] كانت هتضيع.`,
            R`لو [[status]] لسه [[0]] اطبع إن كل الديسكات تحت الحد. من غير السطر ده، التشغيل الناجح مكانش هيطبع حاجة ومش هتعرف هو اشتغل ولا لأ.`,
            R`اخرج بـ [[$status]]: [[0]] لو كله تمام و [[1]] لو فيه ديسك فوق الحد، فـ cron أو أي سكربت تاني يقدر يتصرف على الـ exit code (يبعت إيميل مثلًا).`,
          ],
          sol: R`عادي (على جهاز ديسكه 69%): [[All disks below 85%]] و exit 0. و [[bash disk-alert.sh 5]]: [[WARNING: / is 69% full (limit 5%)]] و exit 1، وسطر تحذير لكل ديسك عدّى الحد (زي [[/boot/efi]] لو موجود ونسبته فوق 5).

لو مطلعش ولا سطر حتى مع 5، يبقى df عندك مطلّعش ديسكات بتبدأ بـ [[/dev/]]. وجوه Docker container الـ [[/]] اسمه [[overlay]] فمش بيتفحص، والسطر الوحيد اللي بيطلع [[/etc/hosts]] (ملف Docker بيوصّله من الديسك الحقيقي، زي [[WARNING: /etc/hosts is 2% full (limit 1%)]]). وفي WSL الـ [[/]] ديسك حقيقي (زي [[/dev/sdc]]) فبيتفحص عادي، بس ديسكات ويندوز (زي [[C:\]] على [[/mnt/c]]) مش بتتفحص، لأن اسمها مش بيبدأ بـ [[/dev/]].`,
          ref: [
            { t: R`df(1): -P و -i`, url: "https://man7.org/linux/man-pages/man1/df.1.html" },
          ],
          pre: [
            "bash/df / du",
            "bash/awk",
            "bash/while read",
          ],
        },
        {
          cmd: "log-cleanup.sh",
          title: "اضغط اللوجات القديمة وامسح الأقدم",
          desc: R`تطبيقك بيكتب لوج لكل يوم ([[app-2026-09-30.log]])، ومفيش حاجة بتنضّفهم. السكربت ده بيضغط أي لوج عدّى عليه أكتر من يوم بـ gzip (الملف بيصغر جدًا وبيبقى [[.log.gz]])، وبيمسح المضغوط اللي أقدم من ٣٠ يوم.

[[find ... -exec gzip -f {} +]]: لكل اللوجات اللي اتلقت شغّل gzip عليهم مرة واحدة، و [[-f]] بيكتب فوق [[.gz]] قديم بنفس الاسم لو موجود، و [[-print]] قبله بيطبع اسم كل ملف. والـ find التاني بيمسح بـ [[-delete]]. و [[du -sh]] قبل وبعد بيوريك وفّرت قد إيه. و gzip بيحافظ على تاريخ الملف، فـ [[-mtime]] بتاع المضغوط هو تاريخ اللوج الأصلي.

ده للوجات اللي التطبيق بيقفلها (ملف لكل يوم). لو تطبيقك بيكتب في ملف واحد بيكبر على طول، استخدم logrotate (درس «heredoc و tee») أو [[truncate -s 0]]، لأن ضغط ملف التطبيق لسه فاتحه بيضيّع اللي بيتكتب.`,
          example: R`#!/usr/bin/env bash
# log-cleanup.sh [DIR]: اضغط اللوجات القديمة وامسح الأقدم (لتطبيق بيكتب لوج لكل يوم)
set -euo pipefail
LOG_DIR="$__{1:-$HOME/myapp/logs}"
COMPRESS_AFTER=1
DELETE_AFTER=30

[[ -d "$LOG_DIR" ]] || { echo "No such folder: $LOG_DIR" >&2; exit 2; }
echo "before: $(du -sh "$LOG_DIR" | cut -f1)"
find "$LOG_DIR" -type f -name "*.log" -mtime +"$COMPRESS_AFTER" -print -exec gzip -f {} +
find "$LOG_DIR" -type f -name "*.log.gz" -mtime +"$DELETE_AFTER" -print -delete
echo "after:  $(du -sh "$LOG_DIR" | cut -f1)"`,
          try: R`اعمل لوجات تجربة بتواريخ قديمة: [[for d in 1 3 10 45; do f="logs/app-$d.log"; seq 1 50000 > "$f"; touch -d "$d days ago" "$f"; done]] (بعد [[mkdir logs]])، وشغّل [[bash log-cleanup.sh logs]] وبعدين [[ls -l logs]].`,
          practice: [
            { lvl: 'سريع', t: R`خلّي المدد تتغير من env: [[COMPRESS_AFTER="$__{COMPRESS_AFTER:-1}"]] و [[DELETE_AFTER="$__{DELETE_AFTER:-30}"]].`, done: R`على لوجات التجربة الجديدة، [[DELETE_AFTER=5 bash log-cleanup.sh logs]] بيمسح [[app-10.log.gz]] كمان، و [[ls logs]] فيه [[app-1.log]] و [[app-3.log.gz]] بس.`, sol: R`~~~bash log-cleanup.sh (قبل وبعد)
# before:
COMPRESS_AFTER=1
DELETE_AFTER=30
# after:
COMPRESS_AFTER="$__{COMPRESS_AFTER:-1}"
DELETE_AFTER="$__{DELETE_AFTER:-30}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ ٤ لوجات عمرهم 1 و 3 و 10 و 45 يوم)
$ DELETE_AFTER=5 bash ~/lab/bin/logclean0.sh logs; ls logs
before: 1.2M
logs/app-10.log
logs/app-45.log
logs/app-3.log
logs/app-10.log.gz
logs/app-45.log.gz
after:  292K
app-1.log
app-3.log.gz
~~~

**ليه كده:**
- [[$__{VAR:-default}]] بياخد قيمة VAR لو موجودة ومش فاضية، وإلا الافتراضي. و [[DELETE_AFTER=5 bash ...]] بيحط المتغير في بيئة الأمر ده بس.
- app-10 و app-45 اتضغطوا، وبعدها اتمسحوا في نفس التشغيلة: [[gzip]] بيحافظ على تاريخ الملف، فالمضغوط عمره ١٠ و ٤٥ يوم، أكبر من 5.
- app-1 عمره يوم واحد، و [[-mtime +1]] معناها أكتر من يوم كامل، فمتلمسش.

**الغلطة اللي بتحصل:** تحط المتغير في سطر لوحده قبل الأمر:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ DELETE_AFTER=5; bash -c 'echo "the script sees: $__{DELETE_AFTER:-30}"'; DELETE_AFTER=5 bash -c 'echo "the script sees: $__{DELETE_AFTER:-30}"'
the script sees: 30
the script sees: 5
~~~

[[DELETE_AFTER=5;]] في سطر لوحده بيعمل متغير في الشيل بتاعك بس، والسكربت عملية تانية مبتشوفهوش. يا إما قدام الأمر في نفس السطر، يا إما [[export]].` },
            { lvl: 'تطبيق', t: R`ضيف [[-n]]: بيطبع اللي هيتضغط واللي هيتمسح من غير ما يعمل حاجة ([[-print]] من غير [[-exec]] ولا [[-delete]]).`, done: R`[[ls -l logs > /tmp/before.txt]]، وبعد التشغيل بـ [[-n]]، [[ls -l logs | diff /tmp/before.txt -]] مبيطبعش حاجة. وخد بالك إن [[app-45.log]] هيظهر في «هيتضغط» بس مش في «هيتمسح»، لأن المضغوط لسه مااتعملش: اكتب ده في الرسالة.`, sol: R`~~~bash log-cleanup.sh (الإضافات)
# log-cleanup.sh [-n] [DIR]: gzip logs older than COMPRESS_AFTER days, delete .gz older than DELETE_AFTER. -n = show only
DRY=0
[[ "$__{1:-}" == "-n" ]] && { DRY=1; shift; }
# ... after the folder check:
if (( DRY )); then
  echo "would compress:"
  find "$LOG_DIR" -type f -name "*.log" -mtime +"$COMPRESS_AFTER" -print
  echo "would delete (only .gz that exist now; logs compressed in this run aren't counted):"
  find "$LOG_DIR" -type f -name "*.log.gz" -mtime +"$DELETE_AFTER" -print
  exit 0
fi
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ نفس الأربع لوجات)
$ ls -l logs > /tmp/before.txt; bash ~/lab/bin/logclean1.sh -n logs; ls -l logs | diff /tmp/before.txt - && echo "nothing changed"
would compress:
logs/app-10.log
logs/app-45.log
logs/app-3.log
would delete (only .gz that exist now; logs compressed in this run aren't counted):
nothing changed
~~~

**ليه كده:**
- نفس شروط find بالظبط، بس [[-print]] مكان [[-exec gzip]] و [[-delete]]، و [[exit 0]] قبل الشغل الحقيقي.
- [[diff]] بين ls قبل وبعد مطلعش حاجة، فطبع [[nothing changed]].
- «would delete» فاضية مع إن app-45 هيتمسح لو شغّلته بجد: المضغوط بتاعه لسه مااتعملش. الرسالة بتقول ده صراحة عشان التجربة متكدبش.

**الغلطة اللي بتحصل:** وضع تجربة بيقول «مش هيتمسح حاجة» والتشغيلة الحقيقية تمسح. لو مش هتقدر تحسب كل حاجة من غير ما تعملها، اكتب في الرسالة إيه اللي مش محسوب.` },
            { lvl: 'تحدي', t: R`اعتمد على التاريخ اللي في الاسم مش الـ mtime: لوجات اسمها زي [[app-2026-09-01.log]]، اضغط اللي التاريخ في اسمه أقدم من يومين حتى لو حد عمله [[touch]] النهارده (BASH_REMATCH يطلّع التاريخ، و [[date -d "$d" +%s]] للمقارنة).`, done: R`ملف اسمه من شهر و mtime بتاعه النهارده بيتضغط. وملف باسم النهارده ([[app-$(date +%F).log]]) مبيتلمسش، وملف اسمه مش على الشكل ده مبيتلمسش.`, sol: R`~~~bash log-cleanup-bydate.sh
#!/usr/bin/env bash
# log-cleanup-bydate.sh [DIR]: gzip app-YYYY-MM-DD.log files whose NAME date is older than KEEP days (mtime ignored)
set -euo pipefail
LOG_DIR="$__{1:-$HOME/myapp/logs}"
KEEP="$__{KEEP:-2}"
[[ -d "$LOG_DIR" ]] || { echo "No such folder: $LOG_DIR" >&2; exit 2; }
limit=$(date -d "$KEEP days ago" +%s)

shopt -s nullglob
for f in "$LOG_DIR"/*.log; do
  name="$__{f##*/}"
  if [[ "$name" =~ ([0-9]{4}-[0-9]{2}-[0-9]{2})\.log$ ]]; then
    d="$__{BASH_REMATCH[1]}"
    if (( $(date -d "$d" +%s) < limit )); then
      gzip -f -- "$f"
      echo "compressed $name (dated $d)"
    else
      echo "kept       $name (dated $d)"
    fi
  else
    echo "ignored    $name (no date in the name)"
  fi
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali؛ التلات ملفات اتعملوا النهارده، واحد اسمه من ٣٠ يوم)
$ ls -l --time-style=+%F logs | tail -n +2; bash ~/lab/bin/logclean2.sh logs; ls logs
-rw-r--r-- 1 ali ali 4 2026-12-23 app-2026-11-23.log
-rw-r--r-- 1 ali ali 4 2026-12-23 app-2026-12-23.log
-rw-r--r-- 1 ali ali 2 2026-12-23 app.log
compressed app-2026-11-23.log (dated 2026-11-23)
kept       app-2026-12-23.log (dated 2026-12-23)
ignored    app.log (no date in the name)
app-2026-11-23.log.gz
app-2026-12-23.log
app.log
~~~

**ليه كده:**
- الـ mtime بتاع التلاتة النهارده (عمود التاريخ في ls). السكربت مبيبصّش عليه خالص.
- [[=~]] بيطابق التاريخ في آخر الاسم، والجزء اللي بين القوسين بيتحط في [[$__{BASH_REMATCH[1]}]].
- [[date -d "$d" +%s]] بيحوّل التاريخ لثواني من 1970، فالمقارنة بقت مقارنة أرقام عادية مع الحد ([[KEEP]] يوم فات).
- الاسم القديم اتضغط، واسم النهارده فضل، و [[app.log]] اتعدّى لأن مفيهوش تاريخ.

**الغلطة اللي بتحصل:** تحط الـ regex بين علامات تنصيص:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ [[ app-2026-11-23.log =~ "([0-9]{4})" ]] && echo match || echo "no match"; [[ app-2026-11-23.log =~ ([0-9]{4}) ]] && echo "match: $__{BASH_REMATCH[1]}"
no match
match: 2026
~~~

جوه [[[[ ]]]] الجزء اللي بين علامات تنصيص بعد [[=~]] بيتقري نص عادي مش regex. حطه من غير علامات، أو في متغير: [[re='([0-9]{4})'; [[ $f =~ $re ]]]].` },
          ],
          flag: "script danger",
          mac: ["both", R`[[find -exec ... +]] و [[gzip]] و [[du -sh]] زي ما هم على الماك. و [[touch -d]] و [[seq]] في التجربة: [[seq]] موجود، و [[touch -d]] بدّله بـ [[touch -t]].`],
          deep: {
            why: "لوج يوم واحد ممكن يبقى مئات الميجات، وبعد شهور الديسك بيتملي. واللوجات القديمة محتاجها نادرًا، فضغطها بيوفر ٧٠ لـ ٩٠٪ من مساحتها وتفضل تقدر تقراها بـ [[zcat]] و [[zgrep]] (درس zgrep في المستوى ٢)، والأقدم من شهر غالبًا مالوش لازمة.",
            how: R`[[-mtime +1]] معناها عمره أكتر من يوم كامل، يعني يومين أو أكتر، فلوج امبارح بيستنى للتشغيلة الجاية. ده مقصود: التطبيق ممكن يكون لسه بيكتب في لوج امبارح أول دقايق اليوم.

[[-exec gzip -f {} +]]: [[{}]] بيتبدّل بأسامي الملفات و [[+]] معناها «حطهم كلهم في أمر واحد». و [[-print]] قبلها بيطبع كل اسم، وده لوج للسكربت نفسه.

و gzip بيعمل [[app.log.gz]] ويمسح [[app.log]]، والمضغوط بياخد نفس تاريخ التعديل. فلوج عمره ٤٥ يوم بيتضغط وبعدين في نفس التشغيلة الـ find التاني بيمسحه.

والأرقام في متغيرات فوق، فتغيّر المدد من مكان واحد.`,
            when: "تطبيقات بتعمل ملف لوج لكل يوم من غير logrotate، وفولدرات لوج بتاعة سكربتاتك انت ([[~/logs]]). شغّله من cron مرة في اليوم.",
            mistakes: R`ضغط لوج التطبيق لسه فاتحه بيكتب فيه: gzip بيعمل ملف جديد ويمسح القديم، والتطبيق يفضل بيكتب في ملف ممسوح والكلام يضيع لحد ما يعيد تشغيله. وأنماط أسامي عامة زي [[*]] بدل [[*.log]]، فيضغط أو يمسح حاجات مش لوجات. و [[-delete]] قبل الشروط (درس find).`
          },
          teach: R`## الفكرة

اتنين [[find]]: الأول بيضغط اللوجات اللي عدّى عليها أكتر من يوم، والتاني بيمسح المضغوط اللي أقدم من ٣٠ يوم، و [[du]] قبل وبعد. اتجرب في container أوبونتو 24.04 على لوجات تجربة:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU find و gzip 1.12، يوزر bob)
$ mkdir logs
for d in 1 3 10 45; do f="logs/app-$d.log"; seq 1 50000 > "$f"; touch -d "$d days ago" "$f"; done
$ date +%F; ls -l --time-style=+%F logs
2026-12-24
total 1136
-rw-r--r-- 1 bob bob 288894 2026-12-23 app-1.log
-rw-r--r-- 1 bob bob 288894 2026-12-14 app-10.log
-rw-r--r-- 1 bob bob 288894 2026-12-21 app-3.log
-rw-r--r-- 1 bob bob 288894 2026-11-09 app-45.log
~~~

[[seq 1 50000]] بيطبع الأرقام من 1 لـ 50000 (288894 بايت)، و [[touch -d "3 days ago"]] بيرجّع تاريخ التعديل ٣ أيام.

---

## ١. الإعدادات والفحص

~~~bash
LOG_DIR="$__{1:-$HOME/myapp/logs}"
COMPRESS_AFTER=1
DELETE_AFTER=30
[[ -d "$LOG_DIR" ]] || { echo "No such folder: $LOG_DIR" >&2; exit 2; }
~~~

الفولدر من أول argument أو الافتراضي، والمدد في متغيرات فوق. وفولدر مش موجود:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU find و gzip 1.12، يوزر bob)
$ bash log-cleanup.sh nope; echo "exit=$?"
No such folder: nope
exit=2
~~~

---

## ٢. [[echo "before: $(du -sh "$LOG_DIR" | cut -f1)"]]

[[du -sh]] (disk usage) الحجم الكلي ([[-s]] رقم واحد، [[-h]] بالـ K و M). بيطبع الحجم و Tab والاسم، و [[cut -f1]] بياخد أول عمود (الفاصل الافتراضي Tab):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU find و gzip 1.12، يوزر bob)
$ du -sh logs; du -sh logs | cut -f1
1.2M	logs
1.2M
~~~

---

## ٣. الضغط

~~~bash
find "$LOG_DIR" -type f -name "*.log" -mtime +"$COMPRESS_AFTER" -print -exec gzip -f {} +
~~~

| الحتة | معناها |
|---|---|
| [[-type f -name "*.log"]] | ملفات اسمها بينتهي [[.log]] |
| [[-mtime +1]] | آخر تعديل من أكتر من يوم كامل (يومين أو أكتر) |
| [[-print]] | اطبع اسم كل ملف قبل ما يتضغط، فاللوج يبين اتعمل إيه |
| [[-exec gzip -f {} +]] | شغّل gzip، و [[{}]] مكان الأسامي، و [[+]] كلهم في أمر واحد |

الفرق بين [[+]] و [[\;]] (أمر لكل ملف):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU find و gzip 1.12، يوزر bob؛ فولدر ex فيه a.log و b.log فاضيين)
$ find ex -name '*.log' -exec echo gzip {} \;
gzip ex/b.log
gzip ex/a.log
$ find ex -name '*.log' -exec echo gzip {} +
gzip ex/b.log ex/a.log
~~~

و gzip بيعمل [[app.log.gz]] ويمسح [[app.log]]، وبيحافظ على تاريخ التعديل. و [[-f]] لو فيه [[.gz]] قديم بنفس الاسم: من غيرها gzip رفض ([[gzip: c.log.gz already exists;	not overwritten]] و exit 2)، ومعاها كتب فوقه:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU find و gzip 1.12، يوزر bob)
$ echo new > ex/c.log; echo old | gzip > ex/c.log.gz
gzip ex/c.log; echo "exit=$?"
gzip -f ex/c.log; echo "exit=$?"; zcat ex/c.log.gz
gzip: ex/c.log.gz already exists;	not overwritten
exit=2
exit=0
new
~~~

---

## ٤. المسح

~~~bash
find "$LOG_DIR" -type f -name "*.log.gz" -mtime +"$DELETE_AFTER" -print -delete
~~~

نفس الشكل بس على [[.log.gz]] و [[+30]] و [[-delete]]. ولأن المضغوط واخد تاريخ اللوج الأصلي، [[app-45.log]] اتضغط واتمسح في نفس التشغيلة.

---

## ٥. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU find و gzip 1.12، يوزر bob؛ log-cleanup.sh هو الـ example)
$ bash log-cleanup.sh logs
before: 1.2M
logs/app-10.log
logs/app-45.log
logs/app-3.log
logs/app-45.log.gz
after:  504K
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU find و gzip 1.12، يوزر bob)
$ ls -l --time-style=+%F logs
total 500
-rw-r--r-- 1 bob bob 288894 2026-12-23 app-1.log
-rw-r--r-- 1 bob bob 109155 2026-12-14 app-10.log.gz
-rw-r--r-- 1 bob bob 109154 2026-12-21 app-3.log.gz
$ zcat logs/app-3.log.gz | tail -2
49999
50000
$ bash log-cleanup.sh logs
before: 504K
after:  504K
~~~

[[app-1.log]] عمره يوم واحد بس فاستنى. وكل لوج من 288894 لـ حوالي 109000 بايت، يعني وفّر ٦٢٪ (لوجات حقيقية فيها كلام متكرر بتوفّر أكتر). و [[zcat logs/app-3.log.gz | tail -2]] طبع [[49999]] و [[50000]]: المحتوى سليم. والتشغيلة التانية مطبعتش أسامي، و before و after نفس الرقم.

---

## الخلاصة

- [[-mtime +1]] اضغط، و [[-mtime +30]] امسح، والأرقام في متغيرات.
- [[-exec gzip -f {} +]] أمر واحد لكل الملفات.
- المضغوط بياخد تاريخ الأصلي.
- لملفات بيكتب فيها التطبيق دلوقتي: logrotate مش السكربت ده.
- على الماك find و gzip و du زي ما هم، و [[touch -d]] بدّله بـ [[touch -t]] (من الـ man page).`,
          lines: [
            R`الوضع الصارم: [[-e]] أي أمر يفشل (زي gzip على ملف مش مسموحلك تعدّله) يوقف السكربت، و [[-u]] المتغير المش متعرّف غلطة، و [[-o pipefail]] الـ pipe يفشل لو أي جزء فيه فشل.`,
            R`فولدر اللوجات من أول argument، ولو مفيش [[$__{1:-...}]] بتحط [[~/myapp/logs]]. فتقدر تشغّله على أي فولدر من غير ما تعدّل السكربت.`,
            R`عدد الأيام قبل ما اللوج يتضغط. find بيعد أيام كاملة، فـ [[+1]] عمليًا يعني يومين أو أكتر، وده بيضمن إن لوج النهارده اللي التطبيق لسه بيكتب فيه ميتضغطش.`,
            R`عدد الأيام قبل ما الملف المضغوط يتمسح خالص. [[gzip]] بيحافظ على تاريخ آخر تعديل للملف الأصلي، فالعد بيبدأ من آخر مرة اللوج اتكتب فيه، مش من وقت الضغط.`,
            R`لو الفولدر مش موجود ([[-d]] = فولدر موجود؟)، اطبع على stderr رسالة واضحة واخرج بـ [[2]] (استخدام غلط)، بدل error مش مفهوم من find.`,
            R`اطبع حجم الفولدر قبل التنضيف: [[du -sh]] بيطبع الحجم الكلي ([[-s]] summary) بشكل مقروء زي [[120M]] ([[-h]]) وجنبه المسار، و [[cut -f1]] بياخد أول عمود بس (الفاصل Tab). والـ [[$( )]] بتحط الرقم جوه الجملة.`,
            R`لكل ملف عادي ([[-type f]]) اسمه بينتهي بـ [[.log]] وآخر تعديل ليه أقدم من [[COMPRESS_AFTER]]: [[-print]] اطبع اسمه، و [[-exec gzip -f {} +]] اضغطه. [[{}]] مكان الأسامي، و [[+]] بتجمعهم في أمر gzip واحد، و [[-f]] بتكتب فوق [[.gz]] قديم بنفس الاسم بدل ما gzip يرفض.`,
            R`لكل ملف [[.log.gz]] آخر تعديل ليه أقدم من [[DELETE_AFTER]] يوم: اطبع اسمه وامسحه بـ [[-delete]]. الطباعة قبل المسح بتسيب في اللوج أسامي اللي اتمسح، و [[-delete]] لازم تكون آخر حاجة بعد الشروط.`,
            R`اطبع الحجم بعد التنضيف بنفس الطريقة، والمسافة الزيادة بعد [[after:]] عشان الرقمين ييجوا تحت بعض، فتشوف وفّرت قد إيه.`,
          ],
          sol: R`بيطبع [[before: 1.2M]]، وبعدين أسامي اللوجات اللي اتضغطت ([[logs/app-3.log]] و [[logs/app-10.log]] و [[logs/app-45.log]])، وبعدين [[logs/app-45.log.gz]] اللي اتمسح، وفي الآخر حاجة زي [[after:  504K]] (الترتيب والأرقام ممكن يختلفوا شوية). و [[ls -l logs]] بيوريك [[app-1.log]] زي ما هو (عمره يوم واحد بس) و [[app-3.log.gz]] و [[app-10.log.gz]] بتواريخهم الأصلية.

التشغيلة التانية مبتطبعش أسامي والحجم مبيتغيرش، لأن مفيش جديد. ولو [[app-1.log]] اتضغط، يبقى [[touch -d]] اتكتب غلط والتاريخ أقدم من المقصود.`,
          ref: [
            { t: R`find(1): -mtime و -exec و -delete`, url: "https://man7.org/linux/man-pages/man1/find.1.html" },
            { t: R`gzip(1)`, url: "https://manpages.ubuntu.com/manpages/noble/man1/gzip.1.html" },
            { t: R`date(1): -d و +%s`, url: "https://man7.org/linux/man-pages/man1/date.1.html" },
          ],
          pre: [
            "bash/find",
            "bash/zgrep / zcat",
            "bash/${VAR:-default}",
          ],
        },
        {
          cmd: "logrotate",
          title: "سيب اللوج يتلف لوحده",
          desc: R`logrotate هو الأداة اللي لينكس نفسه بيستخدمها عشان لوجات [[/var/log]] متملاش الديسك: كل يوم أو أسبوع بيغيّر اسم اللوج لـ [[app.log.1]]، ويضغط القديم، ويسيب عدد نسخ انت بتحدده، ويمسح الأقدم، ويعمل لوج جديد فاضي بالصاحب والصلاحيات الصح. انت بتكتب ملف صغير في [[/etc/logrotate.d/myapp]] والباقي بيحصل لوحده من الـ timer أو cron.

الفرق عن [[log-cleanup.sh]] (الدرس اللي فات): السكربت ده بيشتغل على لوجات التطبيق بيقفلها (ملف لكل يوم). أما logrotate فمعمول للوج اللي التطبيق لسه فاتحه وبيكتب فيه: بعد ما يغيّر الاسم بيقول للتطبيق «افتح الملف من جديد» ([[postrotate]])، أو بينسخ الملف ويفضّيه مكانه ([[copytruncate]]) لو التطبيق مبيعرفش يفتحه تاني.

وبتجرّب من غير ما تلمس حاجة بـ [[logrotate -d]]، وتجبره يلف دلوقتي بـ [[logrotate -f]]، وتعرف آخر مرة لف إمتى من [[/var/lib/logrotate/status]].`,
          example: R`sudo tee /etc/logrotate.d/myapp > /dev/null <<'EOF'
/var/log/myapp/*.log {
    daily
    rotate 7
    compress
    delaycompress
    missingok
    notifempty
    create 0640 www-data adm
    sharedscripts
    postrotate
        [ -f /run/myapp.pid ] && kill -HUP "$(cat /run/myapp.pid)" || true
    endscript
}
EOF
sudo logrotate -d /etc/logrotate.d/myapp
sudo logrotate -f /etc/logrotate.d/myapp
ls -l /var/log/myapp
sudo cat /var/lib/logrotate/status`,
          try: R`في container ([[docker run --rm -it ubuntu:24.04]] وبعدين [[apt-get update && apt-get install -y logrotate]]) أو سيرفر تجربة: اعمل [[mkdir -p /var/log/myapp]] و [[seq 1 2000 > /var/log/myapp/app.log]] و [[chown www-data:adm /var/log/myapp/app.log]]، واكتب الـ config اللي في المثال. شغّل [[logrotate -d]] الأول، وبعدين [[logrotate -f]]، وبعدين [[echo hi >> /var/log/myapp/app.log]] و [[logrotate -f]] تاني، وبص على [[ls -l]] والـ status بعد كل خطوة.`,
          practice: [
            { lvl: 'سريع', t: R`[[sudo logrotate -d /etc/logrotate.d/myapp]] على الـ config بتاعك قبل أي حاجة، و [[ls -l /var/log/myapp]] قبله وبعده.`, done: R`الناتج فيه [[considering log /var/log/myapp/app.log]]، و [[ls -l]] قبل وبعد زي ما هو بالظبط: [[-d]] مبيلمسش حاجة. ولو أول مرة هتلاقي [[log does not need rotating (log has already been rotated)]]، لأن logrotate بيعتبر أي لوج جديد عليه كأنه لسه لافف.`, sol: R`~~~bash
ls -l --time-style=+%T /var/log/myapp > /tmp/before.txt
sudo logrotate -d /etc/logrotate.d/myapp 2>&1 | grep -E "considering|rotating|does not need"
ls -l --time-style=+%T /var/log/myapp | diff /tmp/before.txt - && echo "-d changed nothing"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd، يوزر ali بـ sudo؛ الـ config بتاع مثال الدرس، و new.log لوج جديد logrotate مشافهوش قبل كده)
$ ls -l --time-style=+%T /var/log/myapp > /tmp/before.txt; sudo logrotate -d /etc/logrotate.d/myapp 2>&1 | grep -E "considering|rotating|does not need"; ls -l --time-style=+%T /var/log/myapp | diff /tmp/before.txt - && echo "-d changed nothing"
rotating pattern: /var/log/myapp/*.log  after 1 days (7 rotations)
considering log /var/log/myapp/app.log
  log does not need rotating (log has already been rotated)
considering log /var/log/myapp/new.log
  log does not need rotating (log has already been rotated)
-d changed nothing
~~~

**ليه كده:**
- [[-d]] بيقرا الـ config ويقول هيعمل إيه في كل لوج، ومبيلمسش حاجة. [[diff]] مطلعش فرق.
- [[new.log]] قال «already been rotated» مع إنه عمره ما اتلف: logrotate لما يقابل لوج جديد بيكتبه في ملف الحالة بوقت النهارده، ويستنى المدة ([[daily]] هنا) من الوقت ده.

**الغلطة اللي بتحصل:** تجرّب بـ [[-f]] على أساس إنه «تجربة». [[-f]] بيلف بجد (التمرينين اللي جايين بيبينوا ده)، فجرّب بـ [[-d]] الأول.` },
            { lvl: 'تطبيق', t: R`تطبيق مبيعرفش يفتح اللوج تاني: شغّل «تطبيق» بيكتب سطر كل نص ثانية بـ [[exec 3>> /var/log/myapp/app.log]] من غير trap، واعمل config فيه [[copytruncate]] بدل postrotate و create، و [[sudo logrotate -f]]. وبعدين جرّب نفس التطبيق على config من غير copytruncate ولا postrotate.`, done: R`مع copytruncate: بعد ثانيتين [[stat -c %s /var/log/myapp/app.log]] بيكبر تاني و [[app.log.1]] فيه السطور القديمة. من غير الاتنين: مفيش [[app.log]] خالص (logrotate عمل mv ومحدش عمل ملف جديد)، و [[app.log.1]] هو اللي بيكبر، يعني التطبيق لسه بيكتب في الملف القديم.`, sol: R`~~~bash
# the "app": opens the log once and keeps writing to it
sudo bash -c 'exec 3>> /var/log/myapp/app.log; i=0; while :; do i=$((i+1)); echo "line $i" >&3; sleep 0.5; done' &
# config 1:
printf '/var/log/myapp/*.log {\n    rotate 3\n    copytruncate\n    missingok\n}\n' | sudo tee /etc/logrotate.d/myapp > /dev/null
# config 2 (new app, clean folder):
printf '/var/log/myapp/*.log {\n    rotate 3\n    missingok\n}\n' | sudo tee /etc/logrotate.d/myapp > /dev/null
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd، يوزر ali بـ sudo)
$ cat /etc/logrotate.d/myapp; sudo logrotate -f /etc/logrotate.d/myapp; sleep 2; stat -c "%n %s" /var/log/myapp/app.log /var/log/myapp/app.log.1; tail -n 1 /var/log/myapp/app.log.1; cat /var/log/myapp/app.log
/var/log/myapp/*.log {
    rotate 3
    copytruncate
    missingok
}
/var/log/myapp/app.log 28
/var/log/myapp/app.log.1 35
line 5
line 6
line 7
line 8
line 9
$ cat /etc/logrotate.d/myapp; sudo logrotate -f /etc/logrotate.d/myapp; s1=$(stat -c %s /var/log/myapp/app.log.1); sleep 2; ls /var/log/myapp; stat -c "%n %s" /var/log/myapp/app.log.1; echo "app.log.1 grew from $s1"
/var/log/myapp/*.log {
    rotate 3
    missingok
}
app.log.1
/var/log/myapp/app.log.1 63
app.log.1 grew from 35
~~~

**ليه كده:**
- [[exec 3>> FILE]] بيفتح الملف مرة واحدة، والتطبيق بيكتب في الـ file descriptor ده، مش في الاسم.
- **مع copytruncate:** logrotate نسخ المحتوى لـ [[app.log.1]] وفضّى [[app.log]] نفسه (نفس الملف). التطبيق كمّل كتابة فيه، فبعد ثانيتين بقى 28 بايت، أول سطر فيه [[line 5]].
- **من غيره:** logrotate عمل [[mv]] لـ app.log وسماه app.log.1. التطبيق لسه ماسك نفس الملف، فكمّل كتابة فيه: [[app.log.1]] كبر من 35 لـ 63. ومفيش [[app.log]] خالص، لأن مفيش [[create]] ولا حد فتحه تاني.

**الغلطة اللي بتحصل:** تلف لوج تطبيق مبيعرفش يفتح الملف تاني من غير copytruncate ولا postrotate. الدسك بيفضل يتملي، واللوج الجديد مش موجود، والكلام كله في ملف اسمه قديم. ولـ copytruncate تمن: حسب man logrotate، السطور اللي تتكتب بين النسخ والتفضية ممكن تضيع (متجرّبش هنا).` },
            { lvl: 'تحدي', t: R`config فيه [[rotate 3]]، ولوب ٦ مرات: [[echo "run $i" > /var/log/myapp/app.log; logrotate -f /etc/logrotate.d/myapp]]. وبعدين خلّي logrotate يلف لوحده من غير [[-f]]: غيّر تاريخ السطر بتاع اللوج في [[/var/lib/logrotate/status]] لامبارح (زي [[2026-10-28-0:0:0]]) وشغّل [[logrotate -v]].`, done: R`بعد اللوب [[ls /var/log/myapp]] فيه [[app.log.1]] و [[app.log.2.gz]] و [[app.log.3.gz]] بس (مفيش [[app.log]]، لأن الـ config مفيهوش create وآخر لفة عملت mv ليه)، و [[zcat /var/log/myapp/app.log.2.gz]] بيطبع [[run 5]]. وبعد تعديل الـ status الناتج فيه [[Last rotated at]] بتاريخ امبارح و [[log needs rotating]]: logrotate بيقرر من ملف الحالة مش من تاريخ الملف.`, sol: R`~~~bash
printf '/var/log/myapp/*.log {\n    daily\n    rotate 3\n    compress\n    delaycompress\n    missingok\n}\n' | sudo tee /etc/logrotate.d/myapp > /dev/null
for i in $(seq 6); do echo "run $i" | sudo tee /var/log/myapp/app.log > /dev/null; sudo logrotate -f /etc/logrotate.d/myapp; done
ls /var/log/myapp; zcat /var/log/myapp/app.log.2.gz
echo "run 7" | sudo tee /var/log/myapp/app.log > /dev/null
sudo sed -i "s#\(\"/var/log/myapp/app.log\"\) .*#\1 $(date -d yesterday +%Y-%m-%d)-0:0:0#" /var/lib/logrotate/status
sudo logrotate -v /etc/logrotate.d/myapp 2>&1 | grep -E "Last rotated|needs rotating|does not need"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd، يوزر ali بـ sudo)
$ for i in $(seq 6); do echo "run $i" | sudo tee /var/log/myapp/app.log > /dev/null; sudo logrotate -f /etc/logrotate.d/myapp; done; ls /var/log/myapp; zcat /var/log/myapp/app.log.2.gz
app.log.1
app.log.2.gz
app.log.3.gz
run 5
$ echo "run 7" | sudo tee /var/log/myapp/app.log > /dev/null; sudo grep myapp /var/lib/logrotate/status
"/var/log/myapp/app.log" 2026-12-23-23:42:1
$ sudo sed -i "s#\(\"/var/log/myapp/app.log\"\) .*#\1 $(date -d yesterday +%Y-%m-%d)-0:0:0#" /var/lib/logrotate/status; sudo grep myapp /var/lib/logrotate/status; sudo logrotate -v /etc/logrotate.d/myapp 2>&1 | grep -E "Last rotated|needs rotating|does not need"
"/var/log/myapp/app.log" 2026-12-22-0:0:0
  Last rotated at 2026-12-22 00:00
  log needs rotating
~~~

**ليه كده:**
- [[rotate 3]] بيسيب ٣ نسخ قديمة بس: [[.1]] و [[.2.gz]] و [[.3.gz]]، والأقدم بيتمسح.
- [[delaycompress]] بيسيب [[.1]] من غير ضغط لحد اللفة الجاية، فهو الوحيد اللي مش gz.
- [[.1]] فيه run 6 (آخر لفة)، فـ [[.2.gz]] فيه run 5.
- مفيش [[app.log]] في الآخر: الـ config مفيهوش [[create]]، وكل لفة بتعمل mv للملف. اللوب كان بيعمله تاني بـ tee قبل كل لفة.
- ملف الحالة فيه وقت آخر لفة لكل لوج. لما الوقت بقى امبارح، [[-v]] (من غير [[-f]]) قال [[log needs rotating]]: logrotate بيقرر من الملف ده، مش من تاريخ اللوج.

**الغلطة اللي بتحصل:** تستنى [[app.log]] جديد بعد اللف وانت مش حاطط [[create]] ولا التطبيق بيفتح الملف تاني. أي برنامج بيكتب بـ [[>>]] بعد كده هيعمله، بس صلاحياته هتبقى صلاحيات البرنامج ده مش اللي انت عايزها.` },
          ],
          flag: "script",
          mac: ["linux", R`logrotate لسيرفرات لينكس. الماك فيه أداة تانية اسمها [[newsyslog]] بإعدادات في [[/etc/newsyslog.conf]] و [[/etc/newsyslog.d]] (من الـ docs الرسمية، مش مجرّبة هنا). جرّب الدرس ده في Docker أو على السيرفر.`],
          deep: {
            why: R`اللوج اللي محدش بيلفه بيكبر لحد ما الديسك يتملي، والسيرفر كله بيقف: الداتابيز مبتعرفش تكتب، و Docker مبيعرفش يعمل container. وكتابة سكربت بـ [[find -mtime]] و [[gzip]] بإيدك بتنفع للوجات اللي اتقفلت، بس مش للوج اللي التطبيق ماسكه: لو ضغطته أو مسحته التطبيق بيفضل يكتب في ملف ممسوح والمساحة مبترجعش. logrotate بيحل ده، وهو أصلًا متسطب على أغلب سيرفرات لينكس وبيلف لوجات apt و dpkg و nginx من غير ما تكتب حاجة.`,
            how: R`الـ timer ([[logrotate.timer]] على أوبونتو، أو [[/etc/cron.daily/logrotate]] لو مفيش systemd) بيشغّل [[logrotate /etc/logrotate.conf]] مرة في اليوم. الملف ده فيه الإعدادات العامة ([[weekly]] و [[rotate 4]] و [[create]]) وبيعمل [[include /etc/logrotate.d]]، فكل ملف هناك بيتقري.

لكل لوج، logrotate بيبص في [[/var/lib/logrotate/status]] على آخر مرة لفه. لو عدّت المدة (يوم مع [[daily]]) بيلف: [[app.log.6.gz]] يبقى [[app.log.7.gz]]، وكده لحد [[app.log]] اللي يبقى [[app.log.1]]، واللي بعد [[rotate N]] بيتمسح. وبعدين [[create]] بيعمل [[app.log]] جديد، و [[postrotate]] بيبعت للتطبيق إشارة يفتح الملف الجديد.

مع [[copytruncate]] مفيش تغيير اسم: بينسخ [[app.log]] لـ [[app.log.1]] ويفضّي الأصلي مكانه، فالتطبيق بيكمّل في نفس الملف.`,
            when: R`أي تطبيق انت بتشغّله بنفسك على سيرفر وبيكتب في ملف لوج: تطبيق Node أو Python بـ systemd بيكتب في [[/var/log/myapp]]، أو سكربتات cron بتاعتك اللي بتكتب في [[~/logs]]. ولو التطبيق في Docker وبيكتب على stdout، اللوجات بيلفها Docker نفسه بـ [[max-size]] في إعدادات الـ logging (تاب Docker) مش logrotate.`,
            mistakes: R`الأشهر: postrotate بيبعت [[HUP]] لتطبيق مبيتعاملش معاه: [[HUP]] من غير trap بيقفل البرنامج («Hangup»)، فاتأكد إن تطبيقك بيفهمه، أو استخدم أمر الـ reload بتاعه، أو copytruncate.

ونسيان postrotate و copytruncate الاتنين: التطبيق بيفضل يكتب في [[app.log.1]] (وبعدين في الملف المضغوط اللي اتمسح) و [[app.log]] الجديد فاضي.

و copytruncate مع تطبيق فاتح الملف من غير append ([[>]] مش [[>>]]): بعد ما يتفضّى التطبيق بيكمّل من نفس المكان، والملف بيبقى أوله أصفار ([[\0]]).

وغلطة إملائية في الـ config: [[logrotate -d]] بيقول [[unknown option 'dailyy' -- ignoring line]] بس بيخرج بـ 0، فاقرا الناتج مش [[$?]] بس. وفولدر اللوج writable لجروب أو لأي حد بيخلي logrotate يرفض ([[parent directory has insecure permissions]]) لحد ما تظبط الصلاحيات أو تزوّد [[su]].`
          },
          teach: R`## الفكرة: تدوير اللوجات

«تدوير» (rotation) يعني: اللوج الحالي يتغيّر اسمه ويتحفظ كنسخة قديمة، ويبدأ لوج جديد فاضي، والنسخ القديمة تتضغط، والأقدم من عدد معين يتمسح. logrotate بيعمل ده من ملف إعدادات صغير. كل اللي تحت اتجرب في container أوبونتو 24.04 شغال فيه systemd، و logrotate متسطّب ([[apt-get install -y logrotate]])، كـ root.

---

## ١. اللي موجود أصلًا

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ logrotate --version
logrotate 3.21.0

    Default mail command:       /usr/bin/mail
    Default compress command:   /bin/gzip
    Default uncompress command: /bin/gunzip
    Default compress extension: .gz
    Default state file path:    /var/lib/logrotate/status
    ACL support:                yes
    SELinux support:            yes
~~~

والإعدادات العامة في [[/etc/logrotate.conf]] (من غير التعليقات):

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ grep -v '^#' /etc/logrotate.conf | grep -v '^$'
weekly
su root adm
rotate 4
create
include /etc/logrotate.d
~~~

وفي [[/etc/logrotate.d]] ملفات جاهزة للباكدجات (هنا [[apt]] و [[dpkg]] و [[btmp]] و [[wtmp]] و [[alternatives]] و [[nginx]]، و [[myapp]] اللي هنعمله تحت)، يعني لوجات النظام بتتلف من غير ما تعمل حاجة. والباكدج بيجيب معاه [[logrotate.timer]] (يومي) و [[/etc/cron.daily/logrotate]] اللي أول سطر فيه بيخرج لو [[/run/systemd/system]] موجود، فمش هيلفوا مرتين. و [[systemctl list-timers logrotate.timer]] بيوريك المرة الجاية واللي فاتت:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ ls /etc/logrotate.d
alternatives
apt
btmp
dpkg
myapp
nginx
wtmp
$ systemctl list-timers logrotate.timer --no-pager
NEXT                        LEFT LAST                              PASSED UNIT            ACTIVATES
Fri 2026-12-25 00:00:00 UTC  20h Thu 2026-12-24 00:00:08 UTC 3h 25min ago logrotate.timer logrotate.service

1 timers listed.
Pass --all to see loaded but inactive timers, too.
~~~

---

## ٢. ملف الإعدادات سطر سطر

~~~text /etc/logrotate.d/myapp
/var/log/myapp/*.log {
    daily
    rotate 7
    compress
    delaycompress
    missingok
    notifempty
    create 0640 www-data adm
    sharedscripts
    postrotate
        [ -f /run/myapp.pid ] && kill -HUP "$(cat /run/myapp.pid)" || true
    endscript
}
~~~

| السطر | معناه |
|---|---|
| [[daily]] (أو [[weekly]] أو [[monthly]]) | كل قد إيه يلف |
| [[rotate 7]] | سيب ٧ نسخ قديمة، والتامنة تتمسح |
| [[compress]] | اضغط النسخ القديمة بـ gzip |
| [[delaycompress]] | متضغطش [[app.log.1]]، استنى للفة الجاية |
| [[missingok]] | لو اللوج مش موجود متطلعش error |
| [[notifempty]] | لو اللوج فاضي متلفوش |
| [[create 0640 www-data adm]] | اعمل [[app.log]] جديد بالصلاحيات والصاحب والجروب دول |
| [[sharedscripts]] | شغّل postrotate مرة واحدة لكل اللوجات اللي في النمط، مش مرة لكل ملف |
| [[postrotate]] ... [[endscript]] | أوامر shell بتتنفذ بعد اللف |

و [[delaycompress]] مهم مع postrotate: لحظة اللف التطبيق ممكن يكون لسه بيكتب كام سطر في [[app.log.1]] قبل ما يفتح الجديد، فلو اتضغط على طول السطور دي تضيع.

---

## ٣. جرّب من غير ما تلمس حاجة: [[logrotate -d]]

[[-d]] (debug) بيقولك هيعمل إيه ومبيعملش حاجة. أول مرة على لوج جديد:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root؛ app.log فيه ٤٠٠٠ سطر و myapp لسه متحطّ)
$ logrotate -d /etc/logrotate.d/myapp
warning: logrotate in debug mode does nothing except printing debug messages!  Consider using verbose mode (-v) instead if this is not what you want.

reading config file /etc/logrotate.d/myapp
Reading state from file: /var/lib/logrotate/status
Allocating hash table for state file, size 64 entries
Creating new state
Creating new state
Creating new state
Creating new state
Creating new state
Creating new state

Handling 1 logs

rotating pattern: /var/log/myapp/*.log  after 1 days (7 rotations)
empty log files are not rotated, old logs are removed
considering log /var/log/myapp/app.log
Creating new state
  Now: 2026-12-24 03:25
  Last rotated at 2026-12-24 03:00
  log does not need rotating (log has already been rotated)
not running postrotate script, since no logs were rotated
$ ls -l /var/log/myapp
total 52
-rw-r--r-- 1 www-data adm 50893 Dec 24 03:25 app.log
~~~

المفاجأة: أول مرة بيقول «already rotated». logrotate لما بيقابل لوج مش في ملف الحالة بيسجّله كأنه اتلف أول الساعة دي، فاللفة الحقيقية الأولى بتحصل بكرة مع [[daily]]. و [[ls -l]] بعدها زي ما هو: [[-d]] ملمسش الملف.

وخد بالك: [[logrotate -d /etc/logrotate.d/myapp]] بيقرا الملف ده بس من غير الإعدادات العامة. عشان تختبر اللي الـ timer هيعمله بالظبط: [[logrotate -d /etc/logrotate.conf]]، وفي الناتج:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ logrotate -d /etc/logrotate.conf 2>&1 | grep -E 'including|reading config file myapp|Handling'
including /etc/logrotate.d
reading config file myapp
Handling 8 logs
~~~

يعني قرا الفولدر كله، ومنه [[myapp]]، و ٨ لوجات (بتوعنا وبتوع الباكدجات).

---

## ٤. لف دلوقتي: [[logrotate -f]]

[[-f]] (force) بيلف حتى لو المدة معدّتش:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ logrotate -f /etc/logrotate.d/myapp
ls -l /var/log/myapp
total 52
-rw-r----- 1 www-data adm     0 Dec 24 03:25 app.log
-rw-r--r-- 1 www-data adm 50893 Dec 24 03:25 app.log.1
~~~

[[app.log]] الجديد فاضي و [[-rw-r-----]] (0640) زي ما [[create]] قال، و [[app.log.1]] هو القديم بصلاحياته القديمة ومش مضغوط بسبب [[delaycompress]]. لفة كمان على طول من غير ما حاجة تتكتب:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ logrotate -fv /etc/logrotate.d/myapp 2>&1 | grep 'does not need'
  log does not need rotating (log is empty)
~~~

حتى [[-f]] مبيلفش لوج فاضي بسبب [[notifempty]]. بعد [[echo hi >> /var/log/myapp/app.log]] و [[-f]] تاني:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ echo hi >> /var/log/myapp/app.log; logrotate -f /etc/logrotate.d/myapp; ls -l /var/log/myapp
total 16
-rw-r----- 1 www-data adm    0 Dec 24 03:25 app.log
-rw-r----- 1 www-data adm    3 Dec 24 03:25 app.log.1
-rw-r--r-- 1 www-data adm 9480 Dec 24 03:25 app.log.2.gz
~~~

النسخة القديمة زقّت لـ [[.2]] واتضغطت (من 50893 لـ 9480 بايت). ولما جرّبت [[rotate 3]] وست لفات ورا بعض (بملف حالة تاني بـ [[-s]] عشان ميلخبطش الأصلي)، فضل [[app.log]] و [[app.log.1]] و [[app.log.2.gz]] و [[app.log.3.gz]] بس، والأقدم اتمسح لوحده:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ cat /tmp/r3.conf
/var/log/r3/app.log {
    rotate 3
    create
    compress
    delaycompress
}
$ for i in 1 2 3 4 5 6; do echo "line $i" >> /var/log/r3/app.log; logrotate -f -s /tmp/r3.status /tmp/r3.conf; done; ls /var/log/r3
app.log
app.log.1
app.log.2.gz
app.log.3.gz
~~~

---

## ٥. ملف الحالة: [[/var/lib/logrotate/status]]

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ grep -E 'state|myapp' /var/lib/logrotate/status
logrotate state -- version 2
"/var/log/myapp/app.log" 2026-12-24-3:25:45
~~~

سطر لكل لوج فيه آخر مرة اتلف. ده اللي logrotate بيقرر بيه، مش تاريخ الملف. ولما غيّرت السطر لامبارح ([[2026-12-23-0:0:0]]) وزوّدت سطر في اللوج، وشغّلته من غير [[-f]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ sed -i 's#^"/var/log/myapp/app.log" .*#"/var/log/myapp/app.log" 2026-12-23-0:0:0#' /var/lib/logrotate/status; echo more >> /var/log/myapp/app.log
$ logrotate -v /etc/logrotate.d/myapp 2>&1 | grep -E 'Last rotated|needs rotating|renaming /var/log/myapp/app.log '
  Last rotated at 2026-12-23 00:00
  log needs rotating
renaming /var/log/myapp/app.log to /var/log/myapp/app.log.1
~~~

فلو اللوج «مش بيتلف»، أول حاجة تبص عليها السطر بتاعه هنا. و [[-s FILE]] بيخليك تستخدم ملف حالة تاني (مفيد لو بتشغّل logrotate كيوزر عادي على لوجاتك).

---

## ٦. postrotate ولا copytruncate؟

بعد ما اللوج يتغيّر اسمه، التطبيق لسه ماسك الملف القديم: لينكس بيربط البرنامج بالملف نفسه (الـ inode) مش بالاسم. فيه ٣ حالات، كلها بتطبيق تجربة بيكتب سطر كل نص ثانية:

~~~bash
#!/usr/bin/env bash
# /usr/local/bin/myapp: تطبيق تجربة
echo $$ > /run/myapp.pid
exec 3>> /var/log/myapp/app.log
trap 'exec 3>> /var/log/myapp/app.log' HUP
i=0
while true; do i=$((i+1)); echo "$(date +%T) request $i" >&3; sleep 0.5; done
~~~

السطر بتاع [[trap ... HUP]] معناه «لما توصلك إشارة HUP افتح اللوج من جديد»، وده اللي nginx وأغلب السيرفرات بيعملوه.

**أ. postrotate بيبعت HUP، والتطبيق بيفهمه:** حجم الملفين بعد اللف بلحظة وبعد ثانيتين:

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root؛ الـ config اللي في القسم ٢، والتطبيق شغال في الخلفية، و s بتطبع حجم الملفين بـ stat)
$ logrotate -f /etc/logrotate.d/myapp; s; sleep 2; s
app.log=0 app.log.1=76
app.log=76 app.log.1=76
~~~

[[app.log]] الجديد بيكبر و [[app.log.1]] وقف: صح.

**ب. من غير postrotate، والتطبيق مبيفتحش تاني:**

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root؛ نفس الـ config من غير sharedscripts و postrotate)
$ logrotate -f /etc/logrotate.d/myapp; s; sleep 2; s
app.log=0 app.log.1=76
app.log=0 app.log.1=152
~~~

التطبيق لسه بيكتب في [[app.log.1]]، وبكرة لما يتضغط ويتمسح الكلام هيروح في ملف ممسوح. ولو بعتّ HUP لنفس التطبيق من غير سطر الـ trap ([[myapp-notrap]] = نفس السكربت من غيره)، bash قفله: الـ HUP من غير ما البرنامج يتعامل معاه بيقفله، و [[129]] = 128 + 1 (رقم إشارة HUP):

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root)
$ /usr/local/bin/myapp-notrap & sleep 1; kill -HUP $!; wait $!; echo "exit=$?"
environment: line 1: 204605 Hangup                  /usr/local/bin/myapp-notrap
exit=129
~~~

**ج. [[copytruncate]] (من غير create ولا postrotate):**

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root؛ copytruncate بدل create و postrotate، و s بتطبع حجم الملفين بـ stat)
$ logrotate -fv /etc/logrotate.d/myapp 2>&1 | grep -E '^(copying|truncating)'; s; sleep 2; s
copying /var/log/myapp/app.log to /var/log/myapp/app.log.1
truncating /var/log/myapp/app.log
app.log=19 app.log.1=76
app.log=76 app.log.1=76
~~~

التطبيق مكمّل في نفس الملف من غير ما يعرف حاجة. التمن: السطور اللي اتكتبت بين النسخ والتفضية بتضيع، والملف بيتنسخ كله (تقيل لو كبير).

| الحالة | استخدم |
|---|---|
| التطبيق بيفهم إشارة أو عنده reload (nginx، و rsyslog، وتطبيقك لو كتبتله handler) | [[postrotate]] + [[create]] |
| التطبيق مبيعرفش يفتح اللوج تاني ومش في إيدك تعدّله | [[copytruncate]] |
| التطبيق بيكتب ملف لكل يوم بنفسه | سكربت [[log-cleanup.sh]] من الدرس اللي فات |

---

## ٧. أخطاء هتقابلها

فولدر اللوج writable لأي حد ([[chmod 777]]):

~~~text اتشغّل فعلًا (ubuntu:24.04 شغال فيه systemd، logrotate 3.21.0، يوزر root؛ app.log فيه سطر، وبعدين ملف config من غير missingok واللوج مش موجود، وملف فيه dailyy)
$ chmod 777 /var/log/myapp; logrotate -f /etc/logrotate.d/myapp; echo "exit=$?"
error: skipping "/var/log/myapp/app.log" because parent directory has insecure permissions (It's world writable or writable by group which is not "root") Set "su" directive in config file to tell logrotate which user/group should be used for rotation.
exit=1
$ logrotate -f -s /tmp/lr.status /tmp/nomiss.conf; echo "exit=$?"
error: stat of /var/log/myapp/app.log failed: No such file or directory
exit=1
$ logrotate -d /tmp/bad.conf 2>&1 | grep dailyy; logrotate -s /tmp/lr.status /tmp/bad.conf; echo "exit=$?"
error: /tmp/bad.conf:2 unknown option 'dailyy' -- ignoring line
error: /tmp/bad.conf:2 unknown option 'dailyy' -- ignoring line
exit=0
~~~

و exit 1. الحل صلاحيات صح للفولدر (755)، أو [[su USER GROUP]] جوه الـ config. ولوج مش موجود من غير [[missingok]]: [[error: stat of /var/log/myapp/app.log failed: No such file or directory]] و exit 1. وغلطة إملائية زي [[dailyy]]: [[error: /tmp/bad.conf:2 unknown option 'dailyy' -- ignoring line]] بس exit 0، فاقرا الناتج.

---

## ٨. ليه أحسن من [[find -mtime]] بإيدك؟

- بيعرف يتعامل مع لوج التطبيق فاتحه (postrotate أو copytruncate)، و find مبيعرفش.
- بيعد النسخ ([[rotate 7]]) مش الأيام، فلو السيرفر كان واقف أسبوع مش هيمسح كل حاجة مرة واحدة.
- [[create]] بيعمل الملف الجديد بالصاحب والصلاحيات الصح، فالتطبيق ميقعش لأنه مش قادر يكتب.
- ملف حالة بيمنع إنه يلف مرتين في نفس اليوم لو اتشغّل مرتين.
- متسطب ومتجدول أصلًا، وكل حاجة بـ [[-d]] تتجرب قبلها.

---

## الخلاصة

- ملف في [[/etc/logrotate.d/]]: المدة و [[rotate N]] و [[compress]] و [[delaycompress]] و [[missingok]] و [[notifempty]] و [[create MODE USER GROUP]].
- postrotate لو التطبيق بيفتح اللوج تاني، و copytruncate لو لأ.
- [[logrotate -d]] تجربة، و [[logrotate -f]] لف دلوقتي، و [[logrotate -d /etc/logrotate.conf]] زي الـ timer بالظبط.
- [[/var/lib/logrotate/status]] فيه آخر مرة لكل لوج، وأول مرة بيتسجّل كأنه لسه لافف.`,
          lines: [
            R`[[sudo tee]] بيكتب في [[/etc/logrotate.d/myapp]] بصلاحيات root (درس «heredoc و tee»)، و [[> /dev/null]] عشان tee ميطبعش الكلام على الشاشة كمان، و [[<<'EOF']] بعلامات تنصيص عشان [[$(cat ...)]] اللي جوه يتكتب زي ما هو ومايتنفذش دلوقتي.`,
            R`النمط: كل ملف بينتهي بـ [[.log]] في [[/var/log/myapp]]، وكل الإعدادات بين القوسين بتتطبق عليهم. ممكن تكتب أكتر من مسار قبل القوس.`,
            R`لف كل يوم. البدايل [[weekly]] و [[monthly]] و [[yearly]]، و [[maxsize 100M]] كمان بيلف بدري لو اللوج كبر قبل المعاد.`,
            R`سيب ٧ نسخ قديمة ([[app.log.1]] لحد [[app.log.7.gz]])، ولما تيجي التامنة الأقدم بيتمسح. مع daily ده أسبوع لوجات.`,
            R`اضغط النسخ القديمة بـ gzip ([[.gz]]). اللوجات نصوص متكررة فبتصغر كتير، وتقراها بعدين بـ [[zcat]] و [[zgrep]].`,
            R`أجّل ضغط [[app.log.1]] للفة الجاية، عشان لو التطبيق كتب فيه كام سطر قبل ما يفتح الجديد ميضيعوش. وكمان تقدر تقراه بـ [[tail]] عادي.`,
            R`لو مفيش ملفات بتطابق النمط (التطبيق لسه مااشتغلش)، كمّل من غير error. من غيرها logrotate بيطبع [[stat of ... failed]] ويخرج بـ 1.`,
            R`لو اللوج فاضي متلفوش، حتى مع [[-f]]. فمتطلعش نسخ قديمة فاضية تاخد مكان من الـ ٧.`,
            R`بعد ما يغيّر الاسم، اعمل [[app.log]] جديد صلاحياته [[0640]] (صاحبه يقرا ويكتب، والجروب يقرا بس)، وصاحبه [[www-data]] (اليوزر اللي التطبيق شغال بيه) والجروب [[adm]] (جروب أوبونتو اللي بيقرا اللوجات). لو اليوزر مش موجود logrotate بيقول [[unknown user]] ويعدّي اللوج ده خالص ([[found error in ... skipping]]) ويخرج بـ 1.`,
            R`شغّل postrotate مرة واحدة بعد ما كل الملفات اللي في النمط تتلف، بدل مرة لكل ملف. مهم مع [[*.log]] لو فيه أكتر من لوج.`,
            R`[[postrotate]] بيفتح بلوك أوامر shell بتتنفذ بـ [[/bin/sh]] بعد ما الملفات تتلف وقبل الضغط. هنا بتقول للتطبيق يسيب الملف القديم. وفيه كمان [[prerotate]] لأوامر قبل اللف.`,
            R`لو ملف الـ PID موجود، ابعت للتطبيق إشارة [[HUP]] عشان يقفل اللوج القديم ويفتح [[app.log]] الجديد. و [[|| true]] عشان لو التطبيق مش شغال اللفة متتحسبش فاشلة. بدّلها بأمر تطبيقك لو عنده (زي [[systemctl reload myapp]]).`,
            R`[[endscript]] لازم يبقى في سطر لوحده عشان يقفل بلوك postrotate. لو نسيته logrotate هيعتبر باقي الملف كله أوامر shell والـ config هيبوظ، و [[logrotate -d]] هيقولك.`,
            R`القوس ده بيقفل إعدادات النمط [[/var/log/myapp/*.log]]. أي سطر بعده برا القوس بيبقى إعداد عام أو نمط جديد بقوس بتاعه.`,
            R`[[EOF]] لوحده في أول السطر بيقفل الـ heredoc، فـ tee بيكتب كل اللي فوقه في الملف ويقفله. لو قبله مسافة bash مش هيعرفه وهيكمّل يقرا.`,
            R`تجربة: [[-d]] بيقرا الـ config ويقولك هيعمل إيه لكل لوج، من غير ما يغيّر ولا ملف ولا حتى ملف الحالة. لو فيه غلطة في الإعدادات هتظهر هنا.`,
            R`لف دلوقتي حتى لو المدة معدّتش ([[-f]] = force). ده للتجربة أو لو اللوج كبر فجأة، والعادي إن الـ timer هو اللي يشغّله.`,
            R`شوف النتيجة: [[app.log]] جديد فاضي بصلاحيات [[-rw-r-----]]، و [[app.log.1]] النسخة القديمة.`,
            R`ملف الحالة: سطر لكل لوج فيه آخر مرة اتلف. ده اللي logrotate بيقرر بيه إن المدة عدّت ولا لأ.`,
          ],
          sol: R`[[logrotate -d]] بيطبع [[considering log /var/log/myapp/app.log]] وفي الآخر [[log does not need rotating (log has already been rotated)]] لأنها أول مرة، و [[ls -l]] زي ما هو. بعد [[logrotate -f]]: [[app.log]] حجمه 0 وصلاحياته [[-rw-r-----]] وصاحبه [[www-data adm]]، و [[app.log.1]] فيه الـ 2000 سطر. [[logrotate -f]] تاني من غير ما تكتب بيقول [[log is empty]] ومبيعملش حاجة. وبعد [[echo hi >>]] و [[-f]]: [[app.log.1]] فيه [[hi]] (3 بايت) والقديم بقى [[app.log.2.gz]].

وملف الحالة فيه سطر زي [[2026-10-29-19:10:27]] جنب اسم اللوج، والوقت بيتغير مع كل [[-f]].`,
          solCode: R`apt-get update && apt-get install -y logrotate
mkdir -p /var/log/myapp
seq 1 2000 > /var/log/myapp/app.log
chown www-data:adm /var/log/myapp/app.log
# اكتب الـ config اللي في المثال (من غير sudo لو انت root في الـ container)
logrotate -d /etc/logrotate.d/myapp
logrotate -f /etc/logrotate.d/myapp
ls -l /var/log/myapp
logrotate -f /etc/logrotate.d/myapp
echo hi >> /var/log/myapp/app.log
logrotate -f /etc/logrotate.d/myapp
ls -l /var/log/myapp
cat /var/lib/logrotate/status`,
          ref: [
            { t: R`logrotate(8): copytruncate و create و delaycompress و su و ملف الحالة`, url: "https://manpages.ubuntu.com/manpages/noble/man8/logrotate.8.html" },
          ],
          pre: [
            "bash/sudo",
            "bash/heredoc و tee",
            "bash/log-cleanup.sh",
          ],
        },
        {
          cmd: "cron للسكربت",
          title: "شغّل سكربتاتك لوحدها بمواعيد",
          desc: R`آخر خطوة في الأتمتة إن السكربت يشتغل لوحده: الباك أب كل يوم الساعة ٣، وفحص الموقع كل ٥ دقايق. ده شغل cron: [[crontab -e]] بيفتح جدول مهامك، وكل سطر فيه ٥ خانات للوقت (دقيقة، ساعة، يوم في الشهر، شهر، يوم في الأسبوع) وبعدين الأمر. [[0 3 * * *]] كل يوم ٣:٠٠، و [[*/5 * * * *]] كل ٥ دقايق، و [[0 * * * *]] أول كل ساعة. والصيغة بالتفصيل في دروس crontab في تاب VPS.

cron بيشغّل سكربتك في بيئة فقيرة: ٦ متغيرات بس، والـ PATH مفيهوش [[~/bin]] ولا أي حاجة من [[.bashrc]] (على أوبونتو بياخده من [[/etc/environment]]، وعلى أنظمة تانية [[/usr/bin:/bin]] بس)، والشيل [[/bin/sh]]، والفولدر الحالي هو الـ home. فاكتب مسارات كاملة، وجرّب السكربت الأول في بيئة شبهها: [[env -i]] بيشغّل الأمر بمتغيرات البيئة اللي انت تحددها بس.

و [[>> ملف 2>&1]] في آخر كل سطر بيحفظ الناتج والأخطاء في لوج، لأن مفيش شاشة. و [[flock -n ملف.lock]] بيمنع تشغيلتين من نفس السكربت في نفس الوقت: لو القديمة لسه شغالة، الجديدة بتخرج على طول.`,
          example: R`mkdir -p ~/logs
env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/backup.sh ~/projects
crontab -e
# السطور اللي هتضيفها في الملف اللي اتفتح:
0 3 * * * flock -n /tmp/backup.lock $HOME/bin/backup.sh $HOME/projects >> $HOME/logs/backup.log 2>&1
*/5 * * * * $HOME/bin/site-check.sh https://example.com >> $HOME/logs/site.log 2>&1
0 * * * * $HOME/bin/disk-alert.sh 90 >> $HOME/logs/disk.log 2>&1
crontab -l
tail -n 20 ~/logs/backup.log`,
          try: R`جرّب backup.sh بـ [[env -i]] الأول. وبعدين ضيف سطر مؤقت [[* * * * * $HOME/bin/disk-alert.sh 5 >> $HOME/logs/disk.log 2>&1]]، واستنى دقيقتين، و [[cat ~/logs/disk.log]]، وبعدين امسح السطر من [[crontab -e]].`,
          practice: [
            { lvl: 'سريع', t: R`اكتب الخمس خانات لـ: كل يوم اتنين ٩:٣٠ الصبح، وكل ربع ساعة، وأول يوم في الشهر الساعة ٢ بالليل.`, done: R`[[30 9 * * 1]] و [[*/15 * * * *]] و [[0 2 1 * *]]. لو حطيت أي واحد فيهم في [[crontab -e]] للتجربة، امسحه بعدها و [[crontab -l]] يأكد.`, sol: R`~~~text try.cron
30 9 * * 1 echo monday
*/15 * * * * echo quarter
0 2 1 * * echo first
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ cron، يوزر ali)
$ crontab try.cron; crontab -l
30 9 * * 1 echo monday
*/15 * * * * echo quarter
0 2 1 * * echo first
$ echo '60 9 * * 1 echo bad' | crontab -; echo "exit=$?"; crontab -l | wc -l
"-":0: bad minute
errors in crontab file, can't install.
exit=1
3
$ crontab -r; crontab -l; echo "exit=$?"
no crontab for ali
exit=1
~~~

**ليه كده:**
- الخانات بالترتيب: دقيقة، ساعة، يوم في الشهر، شهر، يوم في الأسبوع (0 أو 7 الحد، 1 الاتنين).
- [[*/15]] معناها «كل ١٥ دقيقة» من صفر: 0 و 15 و 30 و 45.
- [[crontab FILE]] بيركّب الملف وبيفحصه قبلها: سطر بدقيقة 60 اترفض بـ [[bad minute]] وكود 1، والقديم فضل (3 سطور).
- [[crontab -r]] مسح الكل، و [[crontab -l]] بيقول [[no crontab for ali]] وكود 1.

**الغلطة اللي بتحصل:** تفتكر إن [[crontab FILE]] أو [[... | crontab -]] بيزوّد على اللي موجود. هو بيحط الملف مكان الـ crontab كله:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ crontab فيه سطرين قبلها)
$ crontab -l | wc -l; echo '0 1 * * * echo one' | crontab -; crontab -l
2
0 1 * * * echo one
~~~

عشان تزوّد سطر: [[(crontab -l; echo 'LINE') | crontab -]].` },
            { lvl: 'تطبيق', t: R`[[cron-run.sh NAME CMD...]]: غلاف لأي أمر في cron، بيظبط [[PATH]]، ويكتب في [[~/logs/NAME.log]] سطر بداية وسطر نهاية فيه [[exit=N]] والمدة.`, done: R`[[env -i HOME="$HOME" bash cron-run.sh test false]] وبعدين [[tail -n 1 ~/logs/test.log]] فيه [[exit=1]]، ونفس الكلام بـ [[true]] فيه [[exit=0]].`, sol: R`~~~bash cron-run.sh
#!/usr/bin/env bash
# cron-run.sh NAME CMD...: run CMD the way cron should: a known PATH, and log lines with start, end, exit code and time
set -uo pipefail
NAME=$__{1:?Usage: cron-run.sh NAME CMD...}; shift
(( $# )) || { echo "Usage: cron-run.sh NAME CMD..." >&2; exit 2; }
export PATH="$HOME/bin:/usr/local/bin:/usr/bin:/bin"
LOG="$HOME/logs/$NAME.log"
mkdir -p "$HOME/logs"
start=$(date +%s)
echo "[$(date '+%F %T')] start: $*" >> "$LOG"
"$@" >> "$LOG" 2>&1
rc=$?
echo "[$(date '+%F %T')] end: exit=$rc took=$(( $(date +%s) - start ))s" >> "$LOG"
exit $rc
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali)
$ env -i HOME="$HOME" bash ~/lab/bin/cron-run.sh test false; echo "exit=$?"; tail -n 1 ~/logs/test.log
exit=1
[2026-12-23 23:42:01] end: exit=1 took=0s
$ env -i HOME="$HOME" bash ~/lab/bin/cron-run.sh test true; tail -n 1 ~/logs/test.log; cat ~/logs/test.log
[2026-12-23 23:42:01] end: exit=0 took=0s
[2026-12-23 23:42:01] start: false
[2026-12-23 23:42:01] end: exit=1 took=0s
[2026-12-23 23:42:01] start: true
[2026-12-23 23:42:01] end: exit=0 took=0s
~~~

**ليه كده:**
- [[env -i HOME="$HOME"]] بيشغّل الغلاف ببيئة فاضية، زي cron وأفقر. الغلاف بيحط PATH بنفسه، فـ [[false]] و [[date]] اتلقوا.
- [[shift]] بيشيل الاسم، و [[$@]] بين علامات تنصيص بيشغّل الأمر بالـ arguments بتاعته زي ما هي، حتى لو فيها مسافات.
- [[rc=$?]] على طول بعد الأمر، قبل أي echo، و [[exit $rc]] بيرجّع نفس الكود للي شغّله.

**الغلطة اللي بتحصل:** تاخد [[$?]] بعد سطر اللوج بدل بعد الأمر. ساعتها هتسجل كود echo، وهو 0 دايمًا تقريبًا:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ false; echo "logging..." > /dev/null; echo "rc=$?"
rc=0
~~~` },
            { lvl: 'تحدي', t: R`شوف بيئة cron الحقيقية: سطر مؤقت [[* * * * * env > /tmp/cron-env.txt]]، استنى دقيقة، وقارن [[wc -l /tmp/cron-env.txt]] بـ [[env | wc -l]] في الترمنال بتاعك.`, done: R`ملف cron فيه سطور قليلة جدًا (على أوبونتو 24.04: [[HOME LANG LOGNAME PATH PWD SHELL]])، و [[SHELL=/bin/sh]] مش bash. و [[grep ^PATH /tmp/cron-env.txt]] مفيهوش [[~/bin]]: على أوبونتو cron بياخد PATH من [[/etc/environment]] (عن طريق pam_env)، ولو النظام مفيهوش ده هيبقى [[/usr/bin:/bin]]. امسح السطر بعدها و [[crontab -l]] مفيهوش.`, sol: R`~~~bash
(crontab -l 2>/dev/null; echo '* * * * * env > /tmp/cron-env.txt') | crontab -
# wait a minute, then:
wc -l < /tmp/cron-env.txt; env | wc -l
grep -E "^(PATH|SHELL)=" /tmp/cron-env.txt
crontab -l | grep -v cron-env.txt | crontab -
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر ali؛ الترمنال هنا docker exec فبيئته صغيرة أصلًا، في ترمنال عادي env بيطبع عشرات السطور)
$ (crontab -l 2>/dev/null; echo '* * * * * env > /tmp/cron-env.txt') | crontab -; crontab -l
* * * * * env > /tmp/cron-env.txt
$ cat /etc/environment; grep -n "^session.*pam_env" /etc/pam.d/cron
PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin"
10:session       required   pam_env.so
13:session       required   pam_env.so envfile=/etc/default/locale
$ wc -l < /tmp/cron-env.txt; env | wc -l; grep -E "^(PATH|SHELL)=" /tmp/cron-env.txt; cut -d= -f1 /tmp/cron-env.txt | sort | tr "\n" " "; echo
6
9
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin
SHELL=/bin/sh
HOME LANG LOGNAME PATH PWD SHELL 
$ crontab -l | grep -v cron-env.txt | crontab -; crontab -l; echo "lines left: $(crontab -l 2>/dev/null | wc -l)"
lines left: 0
~~~

**ليه كده:**
- بيئة cron ٦ متغيرات بس: [[HOME LANG LOGNAME PATH PWD SHELL]]. مفيش أي حاجة من [[.bashrc]].
- [[SHELL=/bin/sh]]: السطر نفسه بيتنفذ بـ sh مش bash.
- PATH هنا طويل ومش [[/usr/bin:/bin]]: على أوبونتو 24.04، [[/etc/pam.d/cron]] فيه [[pam_env]]، وده بيقرا [[/etc/environment]]، فـ cron خد الـ PATH اللي هناك. على نظام مفيهوش ده، الـ PATH بيبقى [[/usr/bin:/bin]].
- في الحالتين مفيش [[~/bin]] ولا [[~/.local/bin]] ولا مسار nvm. ده سبب [[command not found]] اللي بيحصل من cron بس.
- السطر الأخير شال سطر التجربة: [[grep -v]] طلّع كل السطور ما عدا ده، و [[crontab -]] ركّب الباقي (صفر سطور هنا).

**الغلطة اللي بتحصل:** تبني على PATH الترمنال بتاعك، أو على PATH جهاز تاني. اكتب المسارات كاملة، أو حط [[PATH=...]] في أول الـ crontab أو أول السكربت، وجرّب بـ [[env -i]] قبل ما تجدول.` },
          ],
          flag: "script",
          mac: ["diff", R`crontab موجود على الماك، بس macOS ممكن يمنع cron من فولدرات زي Documents و Desktop إلا لو اديته Full Disk Access، والطريقة الرسمية هناك launchd. و [[flock]] مش موجود على الماك افتراضيًا.`],
          deep: {
            why: "سكربت لازم تفتكر تشغّله مش أتمتة. بس سكربت بيشتغل من cron ممكن يفشل في صمت أسابيع: اشتغل تمام وانت بتجرّبه، وفي cron مش لاقي node لأن الـ PATH مختلف، ومفيش حد شايف الـ error. الدرس ده عن الحاجات اللي بتفرق بين التشغيل بإيدك والتشغيل من cron.",
            how: R`[[env -i]] بيمسح كل متغيرات البيئة، وبعدها انت بتحدد اللي عايزه: [[HOME]] و [[PATH]] بنفس قيم cron تقريبًا. لو السكربت اشتغل كده، غالبًا هيشتغل من cron. ولو قال [[node: command not found]]، ضيف في أول السكربت [[export PATH="/usr/local/bin:/usr/bin:/bin:$HOME/bin"]] (أو مسار nvm بتاعك)، أو اكتب المسار الكامل للبرنامج.

cron بيشغّل الأمر بـ [[/bin/sh]] من فولدر الـ home، فـ [[$HOME]] بتتفك عادي، بس أي مسار نسبي في السكربت بيتحسب من الـ home. عشان كده السكربتات اللي بتشتغل على ملفات جنبها بتعمل [[cd]] لفولدرها (درس [[source lib.sh]]).

[[flock -n /tmp/backup.lock أمر]]: flock بيمسك قفل على الملف ويشغّل الأمر، والقفل بيتفك لما الأمر يخلص. و [[-n]] معناها «لو مقفول متستناش، اخرج». فلو باك أب الليلة اللي فاتت لسه شغال، التاني مش هيبدأ فوقه.

ومن غير [[>> log 2>&1]] cron بيحاول يبعت الناتج إيميل، وعلى أغلب السيرفرات مفيش إيميل فبيضيع. واللوجات دي بتكبر، فنضّفها (درس [[log-cleanup.sh]]). وعلامة [[%]] في سطر الـ crontab نفسه ليها معنى خاص (سطر جديد)، فـ [[date +%F]] جوه السطر لازم backslash، والأسهل تحطها جوه السكربت.`,
            when: "أي سكربت من القسم ده: backup.sh كل يوم، و site-check.sh كل ٥ دقايق، و disk-alert.sh كل ساعة، و log-cleanup.sh كل يوم. ولو محتاج «شغّل تاني لو فاتت» أو لوجات أحسن، شوف «systemd timer» في تاب VPS.",
            mistakes: R`مسارات نسبية أو أوامر مش في [[/usr/bin]]. ومفيش توجيه للوج، فمتعرفش فشل ولا لأ. وتجرّبه بإيدك بس من ترمنالك اللي فيه كل حاجة. ونسيان [[chmod +x]]، فاللوج يقول [[Permission denied]] (أو شغّله بـ [[bash script.sh]] في السطر). و [[sudo crontab -e]] لسكربت مش محتاج root، فيشتغل كـ root وملفاته تبقى ملك root.`
          },
          teach: R`## الفكرة

المثال ٣ خطوات: جرّب السكربت في بيئة شبه cron، وبعدين ضيفه في جدول cron، وبعدين اتأكد من اللوج. اتجرب في container أوبونتو 24.04: سطّبنا cron وشغّلناه، وحطينا crontab تجربة ليوزر عادي ([[ali]] في القسم ٥، و [[bob]] في الباقي) واستنينا كام دقيقة، وبعدين مسحناه بـ [[crontab -r]].

---

## ١. [[mkdir -p ~/logs]]

فولدر لوجات السكربتات، لأن cron مفيهوش شاشة.

---

## ٢. [[env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/backup.sh ~/projects]]

[[env]] بيشغّل أمر بمتغيرات بيئة معينة، و [[-i]] (ignore) يبدأ من الصفر. فالأمر ده بيشوف متغيرين بس:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob)
$ env -i HOME="$HOME" PATH=/usr/bin:/bin env
HOME=/home/bob
PATH=/usr/bin:/bin
~~~

قارنه بالـ PATH العادي: [[/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin]]. وده قريب من اللي cron بيديه. في التجربة الباك أب اشتغل:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob؛ backup.sh هو سكربت درس backup.sh، و ~/projects فيه ملف واحد)
$ env -i HOME="$HOME" PATH=/usr/bin:/bin bash ~/bin/backup.sh ~/projects
Saved /home/bob/backups/projects-2026-12-24_03-27.tar.gz
~~~

وبرنامج متسطب في فولدر تاني (عملنا [[mytool]] في [[~/.local/mybin]]) اشتغل من الترمنال، وفي البيئة دي:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob؛ mytool في ~/.local/mybin)
$ export PATH="$HOME/.local/mybin:$PATH"; mytool
mytool works
$ env -i HOME="$HOME" PATH=/usr/bin:/bin bash -c mytool; echo "exit=$?"
bash: line 1: mytool: command not found
exit=127
~~~

ده بالظبط اللي بيحصل لـ node المتسطب بـ nvm جوه cron.

---

## ٣. [[crontab -e]] وشكل السطر

[[crontab -e]] (edit) بيفتح جدولك في محرر، وكل سطر:

~~~text الشكل
دقيقة  ساعة  يوم-في-الشهر  شهر  يوم-في-الأسبوع   الأمر
  0      3        *          *          *         ...
~~~

[[*]] يعني «أي قيمة»، و [[*/5]] «كل ٥».

| الوقت | معناه |
|---|---|
| [[0 3 * * *]] | كل يوم ٣:٠٠ |
| [[*/5 * * * *]] | كل ٥ دقايق |
| [[0 * * * *]] | أول كل ساعة |
| [[* * * * *]] | كل دقيقة (للتجربة بس) |

---

## ٤. سطر الباك أب

~~~text السطر
0 3 * * * flock -n /tmp/backup.lock $HOME/bin/backup.sh $HOME/projects >> $HOME/logs/backup.log 2>&1
~~~

### [[flock -n /tmp/backup.lock أمر]]

flock بيقفل الملف ويشغّل الأمر، والقفل بيتفك لما يخلص. و [[-n]] (nonblock) لو مقفول اخرج على طول. جرّبنا: تشغيلة شغالة ٣ ثواني، وتانية في نفس الوقت:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob)
$ flock -n /tmp/bob-backup.lock sleep 3 & sleep 0.5
flock -n /tmp/bob-backup.lock echo "second ran"; echo "second exit=$?"
wait; flock -n /tmp/bob-backup.lock echo "third ran"
second exit=1
third ran
~~~

التانية مشتغلتش ورجعت 1، والتالتة بعد ما الأولى خلصت اشتغلت.

### [[>> $HOME/logs/backup.log 2>&1]]

[[>>]] ضيف الناتج في آخر الملف، و [[2>&1]] ابعت الأخطاء (2) لنفس مكان الناتج (1). ولازم الترتيب ده: [[2>&1]] بعد [[>>]].

---

## ٥. البيئة جوه cron فعلًا

حطينا سطر مؤقت بيكتب البيئة في ملف، واستنينا دقيقة، وبعدين شلناه:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر ali؛ الترمنال هنا docker exec فبيئته صغيرة أصلًا)
$ (crontab -l 2>/dev/null; echo '* * * * * env > /tmp/cron-env.txt') | crontab -; crontab -l
* * * * * env > /tmp/cron-env.txt
$ cat /etc/environment; grep -n "^session.*pam_env" /etc/pam.d/cron
PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin"
10:session       required   pam_env.so
13:session       required   pam_env.so envfile=/etc/default/locale
$ wc -l < /tmp/cron-env.txt; env | wc -l; grep -E "^(PATH|SHELL)=" /tmp/cron-env.txt; cut -d= -f1 /tmp/cron-env.txt | sort | tr "\n" " "; echo
6
9
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin
SHELL=/bin/sh
HOME LANG LOGNAME PATH PWD SHELL 
$ crontab -l | grep -v cron-env.txt | crontab -; crontab -l; echo "lines left: $(crontab -l 2>/dev/null | wc -l)"
lines left: 0
~~~

٦ متغيرات بس، والشيل [[/bin/sh]] (مش bash). الـ PATH هنا طويل لأن أوبونتو بيخلّي cron يقرا [[/etc/environment]] (السطر [[pam_env.so]] في [[/etc/pam.d/cron]])، بس مفيهوش [[~/bin]] ولا أي حاجة من [[.bashrc]]. على نظام مفيهوش pam_env، الـ PATH بيبقى [[/usr/bin:/bin]] بس.

---

## ٦. غلطات جرّبناها

حطينا السطور دي واستنينا دقيقتين ونص، فكل سطر اتنفّذ ٣ مرات:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob)
$ crontab /tmp/bob-cron.txt; crontab -l
* * * * * $HOME/bin/noexec.sh >> $HOME/logs/noexec.log 2>&1
* * * * * $HOME/bin/nope.sh >> $HOME/logs/nope.log 2>&1
* * * * * echo "pct: $(date +%F)" >> $HOME/logs/pct.log 2>&1
* * * * * echo "pct: $(date +\%F)" >> $HOME/logs/pct2.log 2>&1
* * * * * $HOME/bin/disk-alert.sh 1 >> $HOME/logs/disk.log 2>&1
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob؛ سكربت من غير chmod +x)
$ cat ~/logs/noexec.log
/bin/sh: 1: /home/bob/bin/noexec.sh: Permission denied
/bin/sh: 1: /home/bob/bin/noexec.sh: Permission denied
/bin/sh: 1: /home/bob/bin/noexec.sh: Permission denied
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob؛ مسار غلط)
$ cat ~/logs/nope.log
/bin/sh: 1: /home/bob/bin/nope.sh: not found
/bin/sh: 1: /home/bob/bin/nope.sh: not found
/bin/sh: 1: /home/bob/bin/nope.sh: not found
~~~

وسطر فيه [[$(date +%F)]]: ملف اللوج **متعملش أصلًا**، لأن cron بيعتبر [[%]] نهاية الأمر (والباقي input له)، فالسطر اتقطع قبل [[>>]]. ولما كتبناها [[\%F]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob؛ pct.log متعملش، و pct2.log فيه سطر كل دقيقة)
$ ls ~/logs
disk.log
noexec.log
nope.log
pct2.log
$ cat ~/logs/pct2.log
pct: 2026-12-24
pct: 2026-12-24
pct: 2026-12-24
~~~

سطر كل دقيقة.

---

## ٧. [[crontab -l]] و [[tail -n 20]]

[[crontab -l]] (list) بيطبع الجدول المحفوظ. ولو مفيش جدول ([[crontab -r]] بيمسح الجدول كله من غير ما يسأل):

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob)
$ crontab -r; crontab -l
no crontab for bob
~~~

و [[tail -n 20 ~/logs/backup.log]] آخر ٢٠ سطر من اللوج. وفي التجربة [[disk.log]] اتملى بـ [[WARNING: /etc/hosts is 2% full (limit 1%)]] (الحد 1 عشان يبان):

~~~text اتشغّل فعلًا (ubuntu:24.04 بـ systemd و cron، يوزر bob)
$ cat ~/logs/disk.log
WARNING: /etc/hosts is 2% full (limit 1%)
WARNING: /etc/hosts is 2% full (limit 1%)
WARNING: /etc/hosts is 2% full (limit 1%)
~~~

---

## الخلاصة

| الحاجة | ليه |
|---|---|
| [[env -i HOME=... PATH=/usr/bin:/bin]] | جرّب في بيئة cron قبل ما تحطه |
| مسارات كاملة و [[$HOME]] | cron بيبدأ من الـ home بـ PATH صغير |
| [[>> log 2>&1]] | مفيش شاشة، فاللوج هو اللي هيقولك |
| [[flock -n]] | مفيش تشغيلتين فوق بعض |
| [[\%]] في السطر | [[%]] ليها معنى خاص في crontab |

على الماك crontab موجود بس macOS ممكن يمنعه من Documents و Desktop من غير Full Disk Access، والطريقة الرسمية launchd، و [[flock]] مش موجود افتراضيًا (من الـ docs، مش متجرّب هنا).`,
          lines: [
            R`اعمل فولدر [[~/logs]] (و [[-p]] متشتكيش لو موجود). cron مش بيوريك الناتج على أي شاشة، فكل مهمة هنكتب ناتجها في ملف هنا عشان تعرف حصل إيه.`,
            R`جرّب السكربت في بيئة شبه cron قبل ما تجدوله: [[env -i]] بيشغّل الأمر ببيئة فاضية خالص، وبنحط فيها [[HOME]] و [[PATH]] صغير بس ([[/usr/bin:/bin]] زي cron). لو اشتغل هنا يبقى هيشتغل من cron؛ لو قال [[command not found]] يبقى السكربت معتمد على PATH بتاعك.`,
            R`افتح جدول مهام يوزرك في محرر (أول مرة بيسألك تختار محرر، و nano الأسهل). بتكتب السطور اللي جاية وتحفظ، و cron بيقرا الجدول الجديد لوحده.`,
            R`كل يوم الساعة ٣:٠٠ الفجر (الخانات: دقيقة 0، ساعة 3، وأي يوم وأي شهر وأي يوم في الأسبوع) شغّل الباك أب. [[flock -n /tmp/backup.lock]] بيمسك قفل على الملف ده، ولو تشغيلة إمبارح لسه شغالة بيخرج فورًا بدل ما يشغّل نسخة تانية فوقها. و [[>>]] بتضيف الناتج للوج، و [[2>&1]] بتبعت الأخطاء لنفس الملف.`,
            R`[[*/5]] في خانة الدقايق يعني كل ٥ دقايق، فـ site-check يفحص الموقع ١٢ مرة في الساعة، والناتج والأخطاء يتضافوا لـ [[site.log]]. بنكتب [[$HOME]] والمسار كامل لأن cron مش بيدوّر في PATH بتاعك.`,
            R`[[0]] في الدقايق و [[*]] في الساعات يعني الدقيقة صفر من كل ساعة، فـ disk-alert يفحص الديسكات مرة كل ساعة بحد ٩٠٪، ولوجه في [[disk.log]].`,
            R`اعرض الجدول اللي اتحفظ ([[-l]] = list)، عشان تتأكد إن السطور اتسجلت صح وإن المحرر محفظش ملف فاضي.`,
            R`بعد ما الباك أب يشتغل، [[tail -n 20]] بتعرض آخر ٢٠ سطر من لوجه: هنا تشوف نجح ولا لأ، وأي error هيبقى هنا برضه بسبب [[2>&1]].`,
          ],
          sol: R`[[env -i ... bash ~/bin/backup.sh ~/projects]] بيطبع [[Saved /home/ali/backups/projects-2026-10-01_16-30.tar.gz]] لو كله تمام في البيئة الصغيرة. وبعد دقيقتين من السطر المؤقت، [[cat ~/logs/disk.log]] فيه سطرين أو أكتر زي [[WARNING: / is 69% full (limit 5%)]]، سطر كل دقيقة. بعدها امسح السطر عشان ميفضلش يكتب.

لو اللوج فاضي خالص بعد دقيقتين: اتأكد إن cron شغال ([[systemctl status cron]])، وبص في [[grep CRON /var/log/syslog]] هل الأمر اتنفذ (تاب VPS). ولو فيه [[Permission denied]] يبقى السكربت من غير [[chmod +x]]، ولو [[No such file or directory]] يبقى المسار غلط.`,
          ref: [
            { t: R`crontab(5): شكل السطر والمتغيرات اللي cron بيحطها`, url: "https://manpages.ubuntu.com/manpages/noble/man5/crontab.5.html" },
            { t: R`crontab(1): -e و -l و -r`, url: "https://manpages.ubuntu.com/manpages/noble/man1/crontab.1.html" },
            { t: R`pam_env(8): /etc/environment`, url: "https://man7.org/linux/man-pages/man8/pam_env.8.html" },
            { t: R`flock(1): -n`, url: "https://man7.org/linux/man-pages/man1/flock.1.html" },
            { t: R`env(1): -i`, url: "https://man7.org/linux/man-pages/man1/env.1.html" },
          ],
          pre: [
            "bash/export و env",
            "bash/2>&1",
            "bash/disk-alert.sh",
          ],
        }
      ]
    }
]);
