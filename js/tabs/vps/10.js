// تكملة تاب vps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/vps/01.js (شرح حقول الدرس في أوله)
MORE("vps", [
    {
      t: "استضافة مشتركة (cPanel / Hostinger)",
      l: 3,
      n: "مفيش root ولا Docker: SSH و git و PHP و .htaccess، ولوحة التحكم للباقي",
      projects: [
        // ladder
        { lvl: 'صغير', t: R`[[outside-check.sh]]: الاستضافة مكشوف فيها إيه؟`, what: R`موقع اترفع بكل اللي كان في الفولدر: [[.git]] و [[.env]] و [[backup.sql]] ونسخة [[.bak]] من الإعدادات، وملف PHP متنكّر في [[uploads/]]. اكتب سكربت بيسأل من بره زي أي غريب، ويقول كل باب مفتوح ولا مقفول، وبعدين [[.htaccess]] يقفلهم. من درسين «.htaccess» و «curl -I .git/config».`, done: R`قبل: ٨ سطور [[OPEN]] وكود خروج 1. بعد: كلهم [[closed]]، والصورة العادية لسه شغالة، وكود 0. ولو الموقع نفسه واقع بيقول [[STOP]] مش «كله مقفول».`, sol: R`## شكله

~~~text bash outside-check.sh http://127.0.0.1:8080   (قبل)
OPEN    200  /.git/config   [remote "origin"] url = https://git.exam
OPEN    200  /.env   DB_PASS=lab-only
OPEN    200  /includes/config.php
OPEN    200  /includes/config.php.bak   <?php $pass = "lab-only";
OPEN    200  /backup.sql   INSERT INTO customers VALUES (1);
OPEN    200  /uploads/   <!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML
OPEN    200  /uploads/photo.php   ran: 42
OPEN    200  /uploads/photo.php/x.jpg   ran: 42
works   200  /uploads/rose.jpg
~~~

~~~text وبعد .htaccess
closed  404  /.git/config
closed  404  /.env
closed  403  /includes/config.php
closed  404  /includes/config.php.bak
closed  404  /backup.sql
closed  403  /uploads/
closed  403  /uploads/photo.php
closed  403  /uploads/photo.php/x.jpg
works   200  /uploads/rose.jpg
~~~

## المعمل (لكل مشاريع الوحدة)

استضافة مشتركة على جهازك: Apache و PHP و git و ssh، ويوزر عادي من غير root. اعمل فولدر وحط فيه التلات ملفات دي، والمشاريع كلها بتشتغل من نفس الفولدر:

~~~dockerfile Dockerfile
FROM alpine:3.20
RUN apk add --no-cache openssh-server git apache2 php83 php83-apache2 php83-session
RUN ln -sf /usr/bin/php83 /usr/bin/php \
 && ssh-keygen -A && adduser -D -s /bin/sh u742 && passwd -u u742 \
 && mkdir -p /home/u742/.ssh /home/u742/public_html && chown -R u742 /home/u742 && chmod 700 /home/u742/.ssh && chmod 755 /home/u742 \
 && sed -i -e 's#^Listen 80#Listen 8080#' -e 's#^User apache#User u742#' -e 's#/var/www/localhost/htdocs#/home/u742/public_html#g' \
    -e 's#AllowOverride None#AllowOverride All#' -e 's|^#LoadModule rewrite_module|LoadModule rewrite_module|' -e 's|^#ServerName.*|ServerName localhost|' /etc/apache2/httpd.conf
CMD ["sh", "-c", "httpd && exec /usr/sbin/sshd -D -e -p 2222"]
~~~

~~~bash conn.sh
# conn.sh : إعدادات الاتصال، بتتقري بـ source من باقي السكربتات
HOST=$__{HOST:-u742@127.0.0.1} PORT=$__{PORT:-2222}
SSH=(ssh -p "$PORT" -i ./deploy -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=5 -o UserKnownHostsFile=./known "$HOST")
~~~

~~~bash host.sh
#!/usr/bin/env bash
# host.sh : الاستضافة المشتركة على جهازك. ssh على 2222، والموقع على 8080، واليوزر u742
set -euo pipefail
docker build -q -t php-host . > /dev/null
docker run -d --rm --name php-host -p 127.0.0.1:2222:2222 -p 127.0.0.1:8080:8080 php-host > /dev/null
[ -f deploy ] || ssh-keygen -t ed25519 -N "" -C site-deploy -f ./deploy -q
docker exec -i php-host sh -c 'cd /home/u742/.ssh && cat > authorized_keys && chown u742 authorized_keys && chmod 600 authorized_keys' < deploy.pub
sleep 2; ssh-keyscan -p 2222 127.0.0.1 > known 2> /dev/null
source ./conn.sh; "$__{SSH[@]}" 'echo "host is up: $(php -r "echo PHP_VERSION;")"' < /dev/null
~~~

~~~bash
bash host.sh              # host is up: 8.3.36
docker rm -f php-host     # لما تخلّص خالص
~~~

## الكود

~~~bash open-site.sh
#!/usr/bin/env bash
# open-site.sh : موقع مخترع اترفع بكل حاجة كانت في الفولدر
set -euo pipefail
source ./conn.sh
rm -rf site; mkdir -p site/uploads site/includes site/.git
echo '<?php echo "<h1>Flower shop</h1>";' > site/index.php
echo '[remote "origin"] url = https://git.example/shop.git' > site/.git/config
echo 'DB_PASS=lab-only' > site/.env
echo '<?php $pass = "lab-only";' > site/includes/config.php
cp site/includes/config.php site/includes/config.php.bak
echo 'INSERT INTO customers VALUES (1);' > site/backup.sql
echo '<?php echo "ran: " . (6 * 7);' > site/uploads/photo.php        # ملف «صورة» رفعه غريب
echo 'fake image' > site/uploads/rose.jpg
tar czf - -C site . | "$__{SSH[@]}" 'tar xzf - -C public_html'
~~~

~~~bash outside-check.sh
#!/usr/bin/env bash
# outside-check.sh <url> : اللي المفروض يبقى مقفول، مقفول فعلًا؟ بيسأل من بره زي أي غريب
base=$__{1%/}; bad=0
code() { curl -s -m 10 -o /tmp/body.$$ -w '%{http_code}' "$base$1"; }
trap 'rm -f /tmp/body.$$' EXIT

# من غير السؤالين دول باقي الفحص ملوش معنى
[ "$(code /)" = 200 ] || { echo "STOP: the home page does not answer 200, nothing was checked"; exit 2; }
[ "$(code "/no-such-page-$$")" = 404 ] || { echo "STOP: a missing page does not answer 404, so the codes below would lie"; exit 2; }

for path in /.git/config /.env /includes/config.php /includes/config.php.bak /backup.sql /uploads/ /uploads/photo.php /uploads/photo.php/x.jpg; do
  c=$(code "$path")
  case $c in
    403|404) echo "closed  $c  $path";;
    000)     echo "BLIND   ---  $path (no answer)"; bad=1;;
    *)       echo "OPEN    $c  $path   $(head -c 40 /tmp/body.$$ | tr -d '\n')"; bad=1;;
  esac
done
for path in /uploads/rose.jpg; do
  c=$(code "$path"); [ "$c" = 200 ] && echo "works   $c  $path" || { echo "BROKEN  $c  $path"; bad=1; }
done
exit $bad
~~~

~~~text htaccess
Options -Indexes
RewriteEngine On
RewriteRule (^|/)\.(?!well-known/) - [R=404,L]
RewriteRule \.(bak|sql|log|old|orig|swp)$ - [R=404,NC,L]
RewriteRule ^includes/ - [F,L]
RewriteRule ^uploads/.*\.(php|phtml|phar|php[0-9])(/|$) - [F,NC,L]
~~~

~~~bash
bash open-site.sh
bash outside-check.sh http://127.0.0.1:8080; echo "exit=$?"
source ./conn.sh; "$__{SSH[@]}" 'cat > public_html/.htaccess' < htaccess
bash outside-check.sh http://127.0.0.1:8080; echo "exit=$?"
~~~

## ليه كده

- **أول سؤالين أهم من الباقي.** لو الموقع واقع، كل المسارات هترجع خطأ والفحص هيقول «كله مقفول». ولو الموقع بيرد 200 على أي حاجة، كله هيبان مفتوح. لو واحد من الاتنين غلط السكربت بيقف بـ [[STOP]] وكود 2.
- بيطبع **أول ٤٠ حرف** من الرد: ده اللي بيفرّق بين [[.env]] الحقيقي وصفحة عادية رجعت 200.
- [[works]] لصورة سليمة: قفل كل [[uploads/]] كان هيعدّي الفحص ويبوّظ الموقع.
- [[(?!well-known/)]]: [[/.well-known/]] فولدر أوله نقطة ولازم يفضل مفتوح، شهادات HTTPS بتتجدد منه.
- [[/includes/config.php]] ظهر [[OPEN]] ومن غير نص: PHP اتنفّذ ومطبعش حاجة. لسه لازم يتقفل، لأن يوم ما PHP يقف Apache هيبعته نص.

## الغلطة اللي حصلت

أول [[.htaccess]] كان آخر سطر فيه [[(php|phtml|phar|php[0-9])$]]، والفحص قال كله مقفول. جرّبت [[/uploads/photo.php/x.jpg]] فطبع [[ran: 42]]: Apache شغّل [[photo.php]] واعتبر الباقي معلومة زيادة، والمسار آخره [[.jpg]] فعدّى من القاعدة. [[(/|$)]] قفلتها، والمسار ده دخل قايمة الفحص. الدرس: فحصك بيمسك اللي انت فكرت فيه بس، فزوّد كل حيلة تعرفها.

والأحسن من كل ده إن الحاجات دي **متترفعش أصلًا**. القفل خط دفاع تاني، مش الحل.` },
        { lvl: 'صغير', t: R`[[safe-pull.sh]]: نشر بـ git بيرفض كود مكسور`, what: R`[[git pull]] على الاستضافة بيغيّر الموقع الشغال فورًا، ولو فيه [[;]] ناقصة الموقع كله صفحة بيضا. السكربت بيجيب النسخة الجديدة، ويفحص كل ملفات PHP فيها بـ [[php -l]] **بنسخة PHP بتاعة الاستضافة**، وبعدها بس يدمج. من درسين «ssh 'git pull'» و «php -l».`, done: R`نشرة سليمة بتعدّي، ونشرة فيها خطأ بتقف والموقع على القديم، وملف حد عدّله على الاستضافة بيوقف النشر باسمه.`, sol: R`## شكله

~~~text bash safe-pull.sh   (تلات مرات في تلات حالات)
37d6698 -> 1abdbd1, 2 php file(s) checked
exit=0

PHP Parse error:  syntax error, unexpected token "}", expecting ";" in ./price.php on line 1
STOP: 799c050 does not parse on PHP 8.3.36, the site stays at 1abdbd1
exit=1

STOP: somebody edited files on the host:
 M index.php
exit=3
~~~

## الكود

المعمل من المشروع اللي فات ([[Dockerfile]] و [[conn.sh]] و [[host.sh]]).

~~~bash setup.sh
#!/usr/bin/env bash
# setup.sh : ريبو على الاستضافة (مكان GitHub في المعمل)، والموقع clone منه
set -euo pipefail
source ./conn.sh
"$__{SSH[@]}" 'git init -q --bare -b main repo.git' < /dev/null
rm -rf shop; git init -q -b main shop; cd shop
echo '<?php echo "<h1>Shop v1</h1>";' > index.php
echo '<?php function price($n) { return $n * 1.14; }' > price.php
printf 'RewriteEngine On\nRewriteRule (^|/)\\.git - [R=404,L]\n' > .htaccess
git add . && git commit -qm "shop v1"
cd ..; bash push.sh
"$__{SSH[@]}" 'rm -rf public_html && git clone -q repo.git public_html' < /dev/null
~~~

~~~bash push.sh
#!/usr/bin/env bash
# push.sh : git push بمفتاح المعمل. في الحقيقة: git push عادي لـ GitHub
export GIT_SSH_COMMAND="ssh -i '$PWD/deploy' -o IdentitiesOnly=yes -o UserKnownHostsFile='$PWD/known'"
git -C shop push -q ssh://u742@127.0.0.1:2222/home/u742/repo.git main
~~~

~~~sh on-host.sh
# on-host.sh : بيشتغل على الاستضافة نفسها، من safe-pull.sh. الموقع مبيتلمسش غير في آخر سطر
set -eu
cd ~/public_html
[ -z "$(git status --porcelain)" ] || { echo "STOP: somebody edited files on the host:"; git status --short; exit 3; }
git fetch -q origin main
old=$(git rev-parse --short HEAD) new=$(git rev-parse --short FETCH_HEAD)
[ "$old" != "$new" ] || { echo "already at $new"; exit 0; }
git merge-base --is-ancestor HEAD FETCH_HEAD || { echo "STOP: the host has commits that are not in main"; exit 3; }

tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
git archive FETCH_HEAD | tar x -C "$tmp"
cd "$tmp"; bad=0 n=0
find . -name '*.php' > list
while IFS= read -r f; do
  n=$((n + 1))
  php -l "$f" > out 2>&1 || { bad=1; grep -m1 'error' out; }
done < list
[ "$bad" -eq 0 ] || { echo "STOP: $new does not parse on PHP $(php -r 'echo PHP_VERSION;'), the site stays at $old"; exit 1; }
cd ~/public_html
git merge -q --ff-only FETCH_HEAD
echo "$old -> $new, $n php file(s) checked"
~~~

~~~bash safe-pull.sh
#!/usr/bin/env bash
# safe-pull.sh : نشر على الاستضافة بأمر واحد، وبيقف لو النسخة الجديدة فيها ملف مبيتقريش
source ./conn.sh
"$__{SSH[@]}" 'sh -s' < on-host.sh
~~~

~~~bash
bash setup.sh; bash safe-pull.sh                      # already at …
sed -i 's/v1/v2/' shop/index.php; git -C shop commit -qam v2; bash push.sh; bash safe-pull.sh
echo '<?php function price($n) { return $n * 1.14 }' > shop/price.php
git -C shop commit -qam v3; bash push.sh; bash safe-pull.sh; echo "exit=$?"
curl -s http://127.0.0.1:8080/                        # لسه v2
~~~

## ليه كده

- **[[fetch]] مش [[pull]].** [[fetch]] بيجيب الـ commits من غير ما يلمس ولا ملف في الموقع. و [[git archive FETCH_HEAD]] بيطلّع الملفات الجديدة في فولدر مؤقت نفحصها هناك.
- الفحص **على الاستضافة** مش على جهازك: كود بيستخدم حاجة من PHP 8.4 هيعدّي عندك وهيقع هناك على 8.3.
- [[git status --porcelain]] الأول: حد صلّح حاجة من لوحة التحكم ومكتبهاش في git. [[git pull]] كان هيقف بتعارض أو يخلط. هنا بيقولك أنهي ملف وانت تقرر.
- [[merge --ff-only]] آخر سطر، وهو الوحيد اللي بيغيّر الموقع.
- [[sh -s < on-host.sh]] بيبعت السكربت نفسه في الاتصال، فمفيش نسخة منه على الاستضافة تقدم.

**حدوده:** [[php -l]] بيقرا الكود ومبيشغّلوش. نداء لدالة مش موجودة هيعدّي منه. ده اللي مشروع [[ship.sh]] بيمسكه.

الغلطة الشائعة: [[find … -exec php -l {} \;]] وتبص على كود خروج [[find]]: بيرجّع 0 حتى لو [[php]] وقع في كل ملف. عشان كده فيه لفّة [[while]] ومتغير [[bad]].` },
        { lvl: 'متوسط', t: R`[[reminders.php]]: تذكير بالمواعيد مبيتبعتش مرتين`, what: R`كل يوم الصبح cron بيبعت تذكير لحجوزات بكرة. الصعب مش الإرسال: الـ cron ممكن يتشغّل مرتين، أو يتقتل في النص، أو يلاقي إيميل غلط، أو العميل ينقل ميعاده. من درس «cron PHP».`, done: R`[[try.sh]] بيجرّب الست حالات: تشغيلة تانية بتقول [[sent 0, already sent 2]]، ونسختين مع بعض واحدة بس بتشتغل، وبعد القتل كل عميل عنده رسالة واحدة.`, sol: R`## شكله

~~~text bash try.sh
--- first
2026-12-24 21:50:05 FAILED booking 3
2026-12-24 21:50:05 2027-02-10: sent 2, already sent 0, failed 1
exit=1
--- again
2026-12-24 21:50:05 FAILED booking 3
2026-12-24 21:50:05 2027-02-10: sent 0, already sent 2, failed 1
exit=1
--- two at once
2026-12-24 21:50:05 another copy is running, nothing to do
2026-12-24 21:50:05 FAILED booking 3
2026-12-24 21:50:05 2027-02-10: sent 2, already sent 0, failed 1
--- killed after the first message
2026-12-24 21:50:06 FAILED booking 3
2026-12-24 21:50:06 2027-02-10: sent 1, already sent 1, failed 1
outbox:
to mona@mail.example: see you on 2027-02-10 at 18:00
to omar@mail.example: see you on 2027-02-10 at 19:30
--- moved to another day
2026-12-24 21:50:07 2027-02-11: sent 2, already sent 0, failed 0
to mona@mail.example: see you on 2027-02-11 at 18:00
to sara@mail.example: see you on 2027-02-11 at 18:00
--- half a file
JsonException: Control character error, poss
~~~

## الكود

المعمل من أول مشروع في الوحدة. وفي فولدر المشروع:

~~~php reminders.php
<?php
// reminders.php : رسالة تذكير لكل حجز بكرة، مرة واحدة بس. من cron أو من الترمنال
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }          // اللينك من المتصفح ميشغّلش حاجة
date_default_timezone_set('Africa/Cairo');

$dir  = __DIR__;
$say  = fn(string $m) => print(date('Y-m-d H:i:s') . " $m\n");

$lock = fopen("$dir/reminders.lock", 'c');
if (!flock($lock, LOCK_EX | LOCK_NB)) { $say('another copy is running, nothing to do'); exit(0); }

$read = function (string $file, bool $required) {
    if (!is_file($file)) { if ($required) { fwrite(STDERR, "missing $file\n"); exit(2); } return []; }
    return json_decode(file_get_contents($file), true, 512, JSON_THROW_ON_ERROR);
};
$bookings = $read("$dir/bookings.json", true);
$sent     = $read("$dir/sent.json", false);
$tomorrow = $argv[1] ?? date('Y-m-d', strtotime('tomorrow'));

function deliver(string $dir, array $b): bool {                     // في الحقيقة: mail() أو API الرسايل
    if (!filter_var($b['email'] ?? '', FILTER_VALIDATE_EMAIL)) return false;
    usleep(300000);
    return file_put_contents("$dir/outbox.log", "to {$b['email']}: see you on {$b['date']} at {$b['time']}\n", FILE_APPEND) !== false;
}

$ok = $failed = $skipped = 0;
foreach ($bookings as $b) {
    if ($b['date'] !== $tomorrow) continue;
    $key = "{$b['id']}@{$b['date']}";                               // ميعاد اتنقل = تذكير جديد
    if (isset($sent[$key])) { $skipped++; continue; }
    if (!deliver($dir, $b)) { $failed++; $say("FAILED booking {$b['id']}"); continue; }
    $sent[$key] = date('c');
    file_put_contents("$dir/sent.json.tmp", json_encode($sent, JSON_PRETTY_PRINT));
    rename("$dir/sent.json.tmp", "$dir/sent.json");                 // بعد كل رسالة، مش في الآخر
    $ok++;
}
$say("$tomorrow: sent $ok, already sent $skipped, failed $failed");
exit($failed ? 1 : 0);
~~~

~~~json bookings.json
[
  { "id": 1, "email": "mona@mail.example", "date": "2027-02-10", "time": "18:00" },
  { "id": 2, "email": "omar@mail.example", "date": "2027-02-10", "time": "19:30" },
  { "id": 3, "email": "not an email",      "date": "2027-02-10", "time": "20:00" },
  { "id": 4, "email": "sara@mail.example", "date": "2027-02-11", "time": "18:00" }
]
~~~

~~~bash try.sh
#!/usr/bin/env bash
# try.sh : مرتين ورا بعض، ونسختين مع بعض، ونسخة اتقتلت في النص
source ./conn.sh
"$__{SSH[@]}" 'mkdir -p cron && cd cron && rm -f *' < /dev/null
tar cf - reminders.php bookings.json | "$__{SSH[@]}" 'tar xf - -C cron'
"$__{SSH[@]}" 'sh -s' <<'REMOTE'
cd ~/cron
echo "--- first";  php reminders.php 2027-02-10; echo "exit=$?"
echo "--- again";  php reminders.php 2027-02-10; echo "exit=$?"
rm -f sent.json outbox.log
echo "--- two at once"; php reminders.php 2027-02-10 & sleep 0.1; php reminders.php 2027-02-10; wait
rm -f sent.json outbox.log
echo "--- killed after the first message"; php reminders.php 2027-02-10 & sleep 0.45; kill -9 $!; wait 2> /dev/null
php reminders.php 2027-02-10; echo "outbox:"; cat outbox.log
echo "--- moved to another day"; sed -i 's/"id": 1, \(.*\)2027-02-10/"id": 1, \12027-02-11/' bookings.json; php reminders.php 2027-02-11; tail -2 outbox.log
echo "--- half a file"; head -c 60 bookings.json > x && mv x bookings.json; php reminders.php 2027-02-10 2>&1 | grep -o 'JsonException: [^i]*'
REMOTE
~~~

سطر الـ cron في لوحة الاستضافة (من درس «cron PHP»، متشغّلش هنا: المعمل مفيهوش cron):

~~~text
0 9 * * * /usr/bin/php /home/u742/cron/reminders.php >> /home/u742/cron/reminders.log 2>&1
~~~

## ليه كده

- **الفولدر [[cron/]] بره [[public_html]]**، وأول سطر بيرفض أي تشغيل من المتصفح. فمحدش يقدر يفتح لينك ويبعت رسايل لعملائك.
- [[flock]] من نظام التشغيل: لو النسخة ماتت القفل بيتفك لوحده. ملف [[running.txt]] عادي كان هيفضل ويوقّف التذكير للأبد.
- **[[sent.json]] بيتحفظ بعد كل رسالة، مش في الآخر.** لو اتحفظ في الآخر، القتل بعد الرسالة الأولى كان هيخلّي منى تاخد اتنين.
- [[rename]] بعد كتابة [[.tmp]]: مفيش لحظة الملف فيها نصه مكتوب.
- المفتاح [[id@date]] مش [[id]] بس: ميعاد اتنقل ليوم تاني محتاج تذكير جديد.
- إيميل غلط ميوقّفش الباقيين، بس كود الخروج 1 عشان حد يعرف.
- ملف مقطوع بيرمي [[JsonException]] ومبيبعتش حاجة. من غير [[JSON_THROW_ON_ERROR]] كان [[json_decode]] هيرجّع [[null]]، والسكربت هيكمّل لحد «sent 0» وكأن مفيش حجوزات.

**اللي لسه ممكن يحصل:** لو اتقتل بالظبط **بين** الإرسال والحفظ، الرسالة دي هتتبعت تاني. مفيش حل كامل من غير مساعدة من خدمة الإرسال نفسها (بعض الخدمات بتقبل مفتاح idempotency). اختارنا «مرة زيادة نادرًا» بدل «مرة ناقصة نادرًا»، وده صح للتذكير وغلط للدفع.

الغلطة الشائعة: تنسى [[date_default_timezone_set]]. سيرفر الاستضافة غالبًا على UTC، فـ «بكرة» عنده بتبدأ متأخرة ساعتين أو تلاتة.` },
        { lvl: 'متوسط', t: R`[[doctor.php]]: الإعدادات جاهزة للموقع ده؟`, what: R`نقلت الموقع لاستضافة جديدة و«مش شغال» ومفيش رسالة. اكتب أداة بتقرا بس وبتطبع سطر لكل حاجة لازم تبقى مظبوطة: مفاتيح [[config.php]] قصاد النموذج، ومكانه وصلاحياته، ونسخة PHP والإضافات، وفولدر الجلسات، وحماية الرفع. ومن غير ما تطبع ولا سر. من دروس «config.sample.php» و «.user.ini» و «.htaccess».`, done: R`قبل: ٨ حاجات محتاجة تصليح ومعاها التصليح. بعد: [[ready]] وكود 0. والناتج مفيهوش ولا قيمة من [[config.php]].`, sol: R`## شكله

~~~text bash try.sh   (قبل التصليح)
FIX   config.php is outside the site folder   -> move it to ./config.php
FIX   config: DB_NAME   -> missing, empty, or still the sample value
FIX   config: DB_PASS   -> missing, empty, or still the sample value
FIX   config: CRON_KEY   -> missing, empty, or still the sample value
ok    php extension json
ok    php extension session
ok    php 8.3.36
FIX   sessions have their own folder   -> session.save_path in .user.ini, and mkdir -p it
FIX   session cookie is httponly   -> session.cookie_httponly = 1
FIX   uploads cannot run php   -> the uploads rule in .htaccess
FIX   nothing is writable by everybody   -> chmod o-w uploads
8 thing(s) to fix
exit=1
~~~

بعد التصليح نفس السطور [[ok]]، وآخر سطر [[ready]] و [[exit=0]].

## الكود

المعمل من أول مشروع في الوحدة. وفي فولدر المشروع:

~~~php doctor.php
<?php
// doctor.php : الإعدادات جاهزة للموقع ده؟ php doctor.php <فولدر الموقع>. مبيطبعش ولا قيمة سر
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$site = rtrim($argv[1] ?? '', '/');
if (!is_dir($site)) { fwrite(STDERR, "usage: php doctor.php <site folder>\n"); exit(2); }
$bad = 0;
$check = function (string $what, bool $ok, string $fix = '') use (&$bad) { echo $ok ? "ok    $what\n" : "FIX   $what   -> $fix\n"; if (!$ok) $bad++; };
$mode = fn(string $f) => substr(decoct(fileperms($f)), -3);

// ١) كل مفتاح في النموذج موجود في الحقيقي ومليان
$sample = (require "$site/config.sample.php");
$file   = dirname($site) . '/config.php';
$check('config.php is outside the site folder', is_file($file) && !is_file("$site/config.php"), "move it to $file");
$config = is_file($file) ? require $file : [];
foreach ($sample as $key => $example) {
    $check("config: $key", isset($config[$key]) && $config[$key] !== '' && $config[$key] !== $example, 'missing, empty, or still the sample value');
}
foreach (array_diff_key($config, $sample) as $key => $_) $check("config: $key", false, 'not in config.sample.php: the next person will not know about it');
if (is_file($file)) $check('config.php is readable by you only', in_array($mode($file), ['600', '400'], true), "chmod 600 (now {$mode($file)})");

// ٢) الـ PHP نفسه
foreach (['json', 'session'] as $ext) $check("php extension $ext", extension_loaded($ext), 'turn it on in the panel');
$check('php ' . PHP_VERSION, version_compare(PHP_VERSION, '8.2', '>='), 'choose 8.2 or newer in the panel');

// ٣) الجلسات والرفع
$ini  = is_file("$site/.user.ini") ? parse_ini_file("$site/.user.ini") : [];
$path = $ini['session.save_path'] ?? '';
$check('sessions have their own folder', $path !== '' && is_dir($path) && is_writable($path), 'session.save_path in .user.ini, and mkdir -p it');
$check('session cookie is httponly', ($ini['session.cookie_httponly'] ?? '') === '1', 'session.cookie_httponly = 1');
$ht = is_file("$site/.htaccess") ? file_get_contents("$site/.htaccess") : '';
$check('uploads cannot run php', !is_dir("$site/uploads") || preg_match('/^\s*RewriteRule\s+\^uploads\/.*php/m', $ht) === 1, 'the uploads rule in .htaccess');
$loose = [];
foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($site, FilesystemIterator::SKIP_DOTS), RecursiveIteratorIterator::SELF_FIRST) as $f)
    if ($f->getPerms() & 0002) $loose[] = substr((string) $f, strlen($site) + 1);
$check('nothing is writable by everybody', !$loose, 'chmod o-w ' . implode(' ', array_slice($loose, 0, 3)));
echo $bad ? "$bad thing(s) to fix\n" : "ready\n";
exit($bad ? 1 : 0);
~~~

~~~bash try.sh
#!/usr/bin/env bash
# try.sh : موقع إعداداته ناقصة، والدكتور قبل التصليح وبعده
source ./conn.sh
"$__{SSH[@]}" 'cat > doctor.php' < doctor.php
"$__{SSH[@]}" 'sh -s' <<'REMOTE'
cd ~; rm -rf shop config.php; mkdir -p shop/uploads
cat > shop/config.sample.php <<'P'
<?php return ['DB_NAME' => 'shop', 'DB_PASS' => 'change-me', 'CRON_KEY' => 'change-me'];
P
cat > shop/config.php <<'P'
<?php return ['DB_NAME' => 'flowers', 'DB_PASS' => 'change-me', 'SMTP_PASS' => 'lab-only'];
P
chmod 777 shop/uploads
echo "--- before"; php doctor.php shop; echo "exit=$?"
mv shop/config.php config.php; chmod 600 config.php
cat > config.php <<'P'
<?php return ['DB_NAME' => 'flowers', 'DB_PASS' => 'lab-only-1', 'CRON_KEY' => 'lab-only-2', 'SMTP_PASS' => 'lab-only-3'];
P
sed -i "s/'CRON_KEY'/'SMTP_PASS' => 'change-me', 'CRON_KEY'/" shop/config.sample.php
mkdir -p tmp/sessions; chmod 755 shop/uploads
printf 'session.save_path = "/home/u742/tmp/sessions"\nsession.cookie_httponly = 1\n' > shop/.user.ini
printf 'RewriteEngine On\nRewriteRule ^uploads/.*\\.(php|phtml|phar)(/|$) - [F,NC,L]\n' > shop/.htaccess
echo "--- after"; php doctor.php shop; echo "exit=$?"
REMOTE
~~~

## ليه كده

- **[[config.sample.php]] هو المرجع.** الأداة مبتعرفش مشروعك محتاج إيه؛ النموذج اللي في git بيقولها. والمقارنة في الاتجاهين: مفتاح ناقص عندك، ومفتاح عندك ومش في النموذج (اللي بعدك مش هيعرفه).
- **قيمة زي النموذج = ناقصة.** [[change-me]] مكتوبة في git، يعني باسورد معروف للكل.
- [[config.php]] بره [[public_html]]: حتى لو PHP وقف وبقى Apache بيبعت الملفات نص، مفيش رابط يوصله. و [[__DIR__ . '/../config.php']] بيجيبه في الكود.
- كل [[FIX]] معاه أمر أو سطر يتكتب. أداة بتقول «غلط» بس بتسيبك تدوّر.
- الناتج أسامي مفاتيح مش قيم، فتقدر تبعته لأي حد يساعدك.
- [[$f->getPerms() & 0002]]: بت الكتابة لأي حد. على استضافة مشتركة «أي حد» فيها جيرانك على نفس السيرفر.

**حدوده:** بيقرا [[.user.ini]] كملف، مش القيمة اللي PHP شغال بيها. و [[.user.ini]] بيشتغل مع PHP-FPM و CGI (زي أغلب الاستضافات)، ومبيشتغلش مع [[mod_php]]، ومعملنا [[mod_php]]. للتأكد على استضافتك: صفحة مؤقتة فيها [[echo ini_get('session.save_path');]] وتمسحها على طول.

الغلطة الشائعة: [[chmod 777 uploads]] «عشان الرفع يشتغل». على الاستضافة المشتركة PHP شغال باليوزر بتاعك، فـ [[755]] كفاية.` },
        { lvl: 'كبير', t: R`[[ship.sh]]: نشر كامل على استضافة مشتركة، وبيرجع لوحده`, what: R`أداة نشر لموقع PHP من غير git على السيرفر ومن غير [[rsync]] ومن غير root: ترفع نسخة في فولدر جديد، وتقارن كل ملف بـ [[md5sum]]، وتفحص الـ PHP، وتبدّل، وبعدها تفتح الموقع من بره زي الزائر. لو صفحة واحدة مش زي المتوقع، القديم يرجع لوحده. ومعاها [[--back]]، وقفل، ولوج، ومسح النسخ القديمة، وصور العملاء مبتتلمسش. من كل دروس الوحدة.`, done: R`[[test.sh]] بيطلّع ١٢ [[PASS]]: منهم ملف مبيتقريش، وملف بيتقري وبيقع لما يتفتح، واتنين بينشروا مع بعض.`, ext: R`زوّد [[--dry-run]] بيطبع الملفات اللي هتتغيّر بس، ونسخة من الداتابيز قبل التبديل، ورسالة على Telegram فيها آخر سطر من [[ship.log]]. وشغّلها من GitHub Actions والمفتاح في الـ secrets.`, sol: R`## شكله

~~~text ship.log بعد test.sh
2026-12-24 21:54:10 LIVE 20261224-215407 (2 files)
2026-12-24 21:54:14 LIVE 20261224-215412 (2 files)
2026-12-24 21:54:18 STOP: PHP Parse error:  syntax error, unexpected token ";" in ./order.php on line 1
2026-12-24 21:54:21 SMOKE /order.php: curl: (22) The requested URL returned error: 500
2026-12-24 21:54:22 ROLLED BACK to 20261224-215412
2026-12-24 21:54:23 LOCKED: another deploy is running, or there is no connection. Nobody is deploying? rmdir ~/uploading
2026-12-24 21:54:25 BACK: 20261224-215412 -> 20261224-215407
~~~

## الملفات

~~~text
على جهازك                       على الاستضافة (/home/u742)
  conn.sh   الاتصال                public_html/        النسخة الشغالة
  ship.sh   الأداة                 releases/<تاريخ>/   النسخ اللي قبلها
  smoke.txt اللي لازم يبان         shared/uploads/     صور العملاء، بره كل النسخ
  site/     الموقع                 live.txt            اسم النسخة الشغالة
~~~

المعمل من أول مشروع في الوحدة، وابدأه جديد: [[docker rm -f php-host; bash host.sh]].

~~~bash ship.sh
#!/usr/bin/env bash
# ship.sh <فولدر الموقع> <url> : ارفع، قارن، افحص الـ PHP، بدّل، جرّب من بره، وارجع لوحدك لو التجربة وقعت
# ship.sh --back <url>         : رجّع النسخة اللي قبل دي
set -euo pipefail
export LC_ALL=C
source ./conn.sh
KEEP=3; what=$1; url=$__{2%/}; id=$(date +%Y%m%d-%H%M%S)
say() { echo "$*"; echo "$(date '+%F %T') $*" >> ship.log; }
host() { "$__{SSH[@]}" "set -eu; cd ~; $1" < /dev/null; }

swap() { host "mv public_html releases/$1; mv releases/$2 public_html; echo $2 > live.txt"; }     # swap <الشغالة> <الجديدة>
smoke() {                                                 # smoke.txt: مسار، وبعده النص اللي لازم يبان
  local path want body
  while IFS='|' read -r path want; do
    body=$(curl -fsS -m 10 "$url$path" 2>&1) || { say "SMOKE $path: $__{body:0:80}"; return 1; }
    [[ $body == *"$want"* ]] || { say "SMOKE $path: the page opens but [$want] is not in it"; return 1; }
  done < smoke.txt
}

host 'mkdir uploading' 2> /dev/null || { say "LOCKED: another deploy is running, or there is no connection. Nobody is deploying? rmdir ~/uploading"; exit 3; }
trap 'host "rmdir uploading"' EXIT
now=$(host 'mkdir -p releases shared public_html
  if [ ! -f live.txt ]; then                              # أول مرة: صور العملاء تطلع بره النسخ
    if [ -d public_html/uploads ] && [ ! -L public_html/uploads ]; then mv public_html/uploads shared/uploads; ln -s ../shared/uploads public_html/uploads; fi
    mkdir -p shared/uploads; echo 00000000-first > live.txt
  fi
  cat live.txt')

if [ "$what" = --back ]; then
  prev=$(host 'ls releases' | sort | awk -v now="$now" '$0 < now' | tail -1)
  [ -n "$prev" ] || { say "there is nothing before $now"; exit 1; }
  swap "$now" "$prev"; say "BACK: $now -> $prev"; smoke; exit
fi

[ -s "$what/index.php" ] || [ -s "$what/index.html" ] || { say "no index file in $what"; exit 2; }
drop() { say "$1"; host "rm -rf releases/$id"; exit 1; }
tar czf - -C "$what" . | "$__{SSH[@]}" "mkdir releases/$id && tar xzf - -C releases/$id" || drop "STOP: the upload was cut"

sums='find . -type f -exec md5sum {} +'
here=$(cd "$what" && eval "$sums" | sed 's/^\([0-9a-f]\{32\}\) \*/\1  /' | sort -k2)
there=$(host "cd releases/$id && $sums" | sort -k2)
[ -n "$there" ] && [ "$here" = "$there" ] || drop "STOP: what arrived is not what was sent"
broken=$(host "cd releases/$id && find . -name '*.php' -exec php -l {} \; 2>&1" | grep -E '(Parse|Fatal) error' || true)
[ -z "$broken" ] || drop "STOP: $__{broken%%$'\n'*}"

host "rm -rf releases/$id/uploads; ln -s ../shared/uploads releases/$id/uploads"
swap "$now" "$id"
if smoke; then
  say "LIVE $id ($(wc -l <<< "$here" | tr -d ' ') files)"
  host "ls releases | sort | head -n -$((KEEP - 1)) | while read -r r; do rm -rf \"releases/\$r\"; done"
else
  swap "$id" "$now"; drop "ROLLED BACK to $now"
fi
~~~

~~~text smoke.txt
/|<h1>Flower shop
/order.php|Total: 
/uploads/rose.jpg|rose
~~~

~~~bash make-site.sh
#!/usr/bin/env bash
# make-site.sh <نسخة> : موقع PHP صغير
rm -rf site; mkdir -p site/uploads
echo "<?php echo '<h1>Flower shop $1</h1>';" > site/index.php
echo '<?php echo "Total: " . 3 * 45;' > site/order.php
~~~

~~~bash test.sh
#!/usr/bin/env bash
# test.sh : كل طريقة ممكن النشر يقع بيها. لازم كله PASS
U=http://127.0.0.1:8080; source ./conn.sh; fail=0
check() { if [[ $2 == *"$3"* ]]; then echo "PASS  $1"; else echo "FAIL  $1: got [$2]"; fail=1; fi; }
# الموقع قبل الأداة: فولدر عادي، وفيه صورة رفعها عميل
"$__{SSH[@]}" 'rm -rf releases shared public_html uploading live.txt; mkdir -p public_html/uploads; echo "a rose" > public_html/uploads/rose.jpg; echo old > public_html/index.html' < /dev/null

bash make-site.sh v1; check "first deploy"                      "$(bash ship.sh site $U)" "LIVE"
sleep 1; bash make-site.sh v2; check "second deploy"            "$(bash ship.sh site $U)" "LIVE"
check "visitors see v2"                                         "$(curl -s $U/)" "v2"
check "a customer's upload is still there"                      "$(curl -s $U/uploads/rose.jpg)" "a rose"

sleep 1; bash make-site.sh v3; echo '<?php echo "Total: " . ;' > site/order.php
check "a file that does not parse never goes live"              "$(bash ship.sh site $U)" "STOP: PHP Parse error"
check "still v2"                                                "$(curl -s $U/)" "v2"
sleep 1; echo '<?php echo total(3);' > site/order.php
check "parses, but breaks when opened: back alone"              "$(bash ship.sh site $U)" "ROLLED BACK"
check "still v2 again"                                          "$(curl -s $U/)" "v2"

"$__{SSH[@]}" 'mkdir uploading' < /dev/null
check "a second person is refused"                              "$(bash ship.sh site $U)" "LOCKED"
"$__{SSH[@]}" 'rmdir uploading' < /dev/null
check "back by hand"                                            "$(bash ship.sh --back $U)" "BACK"
check "visitors see v1"                                         "$(curl -s $U/)" "v1"
for v in v4 v5 v6; do sleep 1; bash make-site.sh $v; bash ship.sh site $U > /dev/null; done
check "old releases are cleaned, 3 stay"                        "$("$__{SSH[@]}" 'ls -d releases/* public_html | wc -l' < /dev/null)" "3"
exit $fail
~~~

~~~bash
bash test.sh; echo "exit=$?"
bash make-site.sh v7 && bash ship.sh site http://127.0.0.1:8080
bash ship.sh --back http://127.0.0.1:8080
~~~

~~~text bash test.sh
PASS  first deploy
PASS  second deploy
PASS  visitors see v2
PASS  a customer's upload is still there
PASS  a file that does not parse never goes live
PASS  still v2
PASS  parses, but breaks when opened: back alone
PASS  still v2 again
PASS  a second person is refused
PASS  back by hand
PASS  visitors see v1
PASS  old releases are cleaned, 3 stay
~~~

## ليه كده

كل خطوة بتمسك حاجة اللي قبلها مبتشوفهاش:

| الخطوة | بتمسك |
|---|---|
| [[md5sum]] للطرفين | ملف وصل مقطوع أو موصلش |
| [[php -l]] هناك | ملف مبيتقريش على نسخة PHP دي |
| [[smoke.txt]] من بره | دالة مش موجودة، إعداد ناقص، صفحة بتفتح فاضية |

- **[[smoke.txt]] فيه النص اللي لازم يبان،** مش الكود بس. صفحة بيضا بـ 200 أشهر عطل في PHP، و [[curl -f]] لوحده كان هيعدّيها.
- **[[shared/uploads]]:** صور العملاء بتتكتب وقت ما الموقع شغال، فمينفعش تبقى جوه نسخة بتتبدّل. كل نسخة فيها رابط ليها. وأول مرة تشغّل الأداة على موقع قديم، الصور بتتنقل هناك.
- [[mkdir uploading]] قفل بينجح لواحد بس، و [[trap]] بيشيله حتى لو النشر وقع.
- [[drop]] بيمسح النسخة الفاشلة، فـ [[releases/]] فيه نسخ اشتغلت بس، و [[--back]] عمره ما يرجّعك لواحدة بايظة.
- بين الـ [[mv]] الأولى والتانية فيه لحظة صغيرة من غير [[public_html]]. الاتنين في أمر واحد على السيرفر، فهي أجزاء من الثانية.

## الغلطات اللي حصلت

**١) الرابط (symlink) و PHP.** أول نسخة كانت بتخلّي [[public_html]] رابط على [[releases/…]] وتبدّل الرابط، زي ما كل الشروحات بتقول. الاختبار قال [[LIVE]] على نسخة **بايظة**، وبعدها الصفحة السليمة رجّعت 500. قستها لوحدها: بدّلت الرابط من v1 لـ v2 وفضلت أطلب الصفحة:

~~~text
من ٠ لـ ١٢٠ ثانية     v1
بعد ١٢٠ ثانية         v2
~~~

PHP بيحفظ «المسار ده بيوصل لأنهي ملف» في ذاكرته (realpath cache) لمدة [[realpath_cache_ttl]]: ١٢٠ ثانية افتراضيًا، ومن وثائق PHP مينفعش تتغيّر من [[.user.ini]]. فالفحص كان بيشوف القديم ويقول تمام. على سيرفر بتاعك بتعمل reload لـ PHP-FPM بعد التبديل. هنا معندكش صلاحية، فالحل إن [[public_html]] يفضل فولدر حقيقي ونبدّل بـ [[mv]].

**٢) [[grep error]].** أول فحص للـ PHP كان [[php -l … | grep error]]، ووقّف **كل** نشرة: لما الملف سليم [[php -l]] بيطبع [[No syntax errors detected]]، وفيها كلمة error. الاختبار مسكها من أول سطر. النمط بقى [[(Parse|Fatal) error]].

**حدوده:** لو النشرة غيّرت جداول الداتابيز، رجوع الملفات مبيرجّعش الجداول. خلّي أي تعديل في الجداول يشتغل مع النسختين القديمة والجديدة.` },
        { lvl: 'فكرة', t: R`نسخة احتياطية بتثبت إنها نسخة`, what: R`«عندنا backup» جملة محدش بيتأكد منها غير يوم الكارثة. صمّم سحب يومي من الاستضافة لجهازك، بشرط واحد: ملف متفكّش ومتقارنش ميتسمّاش نسخة. وفكّر في الأسئلة: الموقع بيتغيّر وقت النسخ، والموقع نفسه اتمسح ونسختك الجديدة هتمسح القديمة، واحتفظ بكام. ده تصميم واحد.`, done: R`نسخة عادية بتقول [[opened and compared]]، وموقع نصه اتمسح بيتقال عليه [[SUSPICIOUS]] ومبيتحفظش فوق السليم، والقديم بيتمسح لوحده.`, ext: R`زوّد نسخة الداتابيز ([[mysqldump --single-transaction]] على ssh)، ونسخة تانية في مكان تالت، ورسالة لو عدّى يومين من غير نسخة سليمة: السكربت اللي مبيشتغلش مبيشتكيش.`, sol: R`## شكله

~~~text bash try.sh
--- normal
saved site-20261224-220213.tgz: 21 files, 601694 bytes, opened and compared
exit=0
--- half deleted
SUSPICIOUS: 11 files, last time 21. Look at the site first. If it is right: FORCE=1
exit=1
--- a visitor uploads all the time
try 1: the site changed while it was being copied
saved site-20261224-220219.tgz: 12 files, 301036 bytes, opened and compared
exit=0
--- keep 2
saved site-20261224-220222.tgz: 12 files, 301036 bytes, opened and compared
removed old site-20261224-220213.tgz
saved site-20261224-220224.tgz: 12 files, 301036 bytes, opened and compared
removed old site-20261224-220219.tgz
4
--- wrong folder
sh: cd: line 0: can't cd to /home/u742/nothing: No such file or directory
exit=2
~~~

## الكود

المعمل من أول مشروع في الوحدة. وفي فولدر المشروع:

~~~bash pull-backup.sh
#!/usr/bin/env bash
# pull-backup.sh <فولدر على الاستضافة> : نسخة بتتسحب، وبتتفك، وبتتقارن. لو مثبتتش مبتتسمّاش نسخة
set -euo pipefail
export LC_ALL=C
source ./conn.sh
src=$1 KEEP=$__{KEEP:-7}; mkdir -p backups
mkdir backups/.lock 2> /dev/null || { echo "another backup is running, or one died: backups/.lock"; exit 3; }
tmp=$(mktemp -d); trap 'rm -rf "$tmp" backups/.lock' EXIT
sums='find . -type f -exec md5sum {} +'

for try in 1 2 3; do
  "$__{SSH[@]}" "cd ~/$src && $sums" < /dev/null | sort -k2 > "$tmp/before"
  "$__{SSH[@]}" "tar czf - -C ~/$src ." < /dev/null > "$tmp/site.tgz"
  rm -rf "$tmp/open"; mkdir "$tmp/open"; tar xzf "$tmp/site.tgz" -C "$tmp/open"           # الاختبار: اتفكت فعلًا؟
  (cd "$tmp/open" && eval "$sums") | sed 's/^\([0-9a-f]\{32\}\) \*/\1  /' | sort -k2 > "$tmp/copy"
  [ -s "$tmp/copy" ] || { echo "EMPTY: nothing came from ~/$src"; exit 2; }
  if cmp -s "$tmp/before" "$tmp/copy"; then ok=1; break; fi
  ok=0; echo "try $try: the site changed while it was being copied"
done
[ "$ok" = 1 ] || { echo "FAILED: no clean copy in 3 tries, nothing was saved"; exit 1; }

files=$(wc -l < "$tmp/copy" | tr -d ' ')
last=$(ls backups | grep '\.md5$' | tail -1 || true)
if [ -n "$last" ] && [ -z "$__{FORCE:-}" ]; then
  was=$(wc -l < "backups/$last" | tr -d ' ')
  [ $((files * 10)) -ge $((was * 7)) ] || { echo "SUSPICIOUS: $files files, last time $was. Look at the site first. If it is right: FORCE=1"; exit 1; }
fi
name=site-$(date +%Y%m%d-%H%M%S)
mv "$tmp/site.tgz" "backups/$name.tgz"; mv "$tmp/copy" "backups/$name.md5"
echo "saved $name.tgz: $files files, $(wc -c < "backups/$name.tgz" | tr -d ' ') bytes, opened and compared"
ls backups | grep '\.tgz$' | sort | awk -v keep="$KEEP" '{ a[NR] = $0 } END { for (i = 1; i <= NR - keep; i++) print a[i] }' |
  while IFS= read -r old; do rm -f "backups/$old" "backups/$__{old%.tgz}.md5"; echo "removed old $old"; done
~~~

~~~bash try.sh
#!/usr/bin/env bash
# try.sh : نسخة عادية، وموقع نصه اتمسح، وموقع بيتغيّر وقت النسخ
source ./conn.sh; rm -rf backups
"$__{SSH[@]}" 'rm -rf shop; mkdir -p shop/img; echo hi > shop/index.html; for i in $(seq 20); do head -c 30000 /dev/urandom > "shop/img/photo $i.jpg"; done' < /dev/null
echo "--- normal";        bash pull-backup.sh shop; echo "exit=$?"
echo "--- half deleted";  "$__{SSH[@]}" 'rm -f shop/img/photo\ 1?.jpg' < /dev/null; sleep 1; bash pull-backup.sh shop; echo "exit=$?"; ls backups
echo "--- a visitor uploads all the time"
"$__{SSH[@]}" 'touch busy; while [ -e busy ]; do date +%N > shop/counter.txt; sleep 0.05; done' < /dev/null & sleep 1
FORCE=1 bash pull-backup.sh shop; echo "exit=$?"; "$__{SSH[@]}" 'rm busy' < /dev/null; wait
echo "--- keep 2";        for i in 1 2; do sleep 1; FORCE=1 KEEP=2 bash pull-backup.sh shop; done; ls backups | wc -l
echo "--- wrong folder";  bash pull-backup.sh nothing; echo "exit=$?"
~~~

## ليه التصميم ده

- **سحب من عندك، مش رفع من الاستضافة.** لو حد اخترق الاستضافة ومعاها مفتاح لمكان النسخ، هيمسحهم كمان. هنا الاستضافة متعرفش النسخ فين.
- **الاختبار جوه النسخ:** الأرشيف بيتفك في فولدر مؤقت، وبصمة كل ملف بتتقارن بالاستضافة. الاسم النهائي بييجي بعد كده بس، فأي [[site-….tgz]] في الفولدر اتفك فعلًا مرة.
- **القايمة [[before]] بتتاخد قبل السحب.** لو ملف اتغيّر في النص المقارنة بتقع وبيعيد لحد ٣ مرات. ملف بيتغيّر كل لحظة على موقع كبير ممكن يفشّل التلاتة: ساعتها استثنيه بالاسم، ومتلغيش المقارنة.
- **[[SUSPICIOUS]] هو أهم سطر.** أخطر سيناريو: الموقع اتمسح، والنسخ التلقائي حفظ الفاضي ٧ أيام ورا بعض، ومسح آخر نسخة سليمة. هنا أي نقص أكتر من ٣٠٪ بيوقّف ويستنى عين، ومفيش قديم بيتمسح غير بعد جديد سليم.
- [[.md5]] جنب كل نسخة: تتأكد منها بعد سنة، وتقارن نسختين من غير ما تفكّهم.

الغلطة الشائعة: تقيس بحجم الملف. أرشيف مقطوع بحجم معقول، وأرشيف كامل لموقع اتخرّب، الاتنين شكلهم سليم. واللي الأداة دي **مبتمسكوش**: ملفات اتغيّر محتواها بس وعددها زي ما هو (موقع اتخرّب). عشان كده بنحتفظ بـ ٧ مش واحدة.` },
        // end ladder
      ],
      items: [
        {
          cmd: "ssh 'git pull'",
          title: "deploy بسطر واحد على استضافة مشتركة",
          desc: "على الاستضافة المشتركة مفيش Docker ولا CI، بس غالبًا فيه SSH و git. السيرفر نفسه عامل clone للريبو جوه فولدر الموقع، فالـ deploy كله [[git pull]] من جهازك عن طريق ssh، وبعدها تقارن آخر commit هناك باللي عندك. و [[~/.ssh/config]] بيحفظ البورت واليوزر والمفتاح في اسم قصير.",
          example: R`# ~/.ssh/config على جهازك
Host shared
    HostName 203.0.113.10
    Port 65002
    User deploy
    IdentityFile ~/.ssh/id_ed25519
ssh shared 'cd ~/domains/example.com/public_html && git pull -q origin main && git log --oneline -1'
git log --oneline -1`,
          try: "اعمل commit صغير (تعديل نص في الصفحة)، ادفعه، وشغّل سطر الـ ssh. الـ hash اللي راجع لازم يطابق [[git log --oneline -1]] عندك.",
          deep: {
            why: "رفع الملفات بالـ File Manager أو FTP بطيء، وسهل تنسى ملف، ومفيش رجوع. git على السيرفر بيخلي الـ deploy أمر واحد، وتعرف بالظبط أنهي نسخة شغالة، والرجوع [[git checkout]] لـ commit قديم.",
            how: R`أول مرة بس: فعّل SSH من لوحة الاستضافة (غالبًا على بورت غير 22 زي 65002)، وضيف المفتاح العام بتاعك فيها. على السيرفر اعمل مفتاح ([[ssh-keygen -t ed25519]]) وحطه في GitHub كـ Deploy Key للقراية بس، وبعدين [[git clone]] جوه [[public_html]] (لازم يكون فاضي).

[[Host shared]] في [[~/.ssh/config]]: بعدها [[ssh shared]] بدل [[ssh -p 65002 deploy@203.0.113.10]].

السطر نفسه: [[cd]] للفولدر، و [[git pull -q]] بهدوء، و [[git log --oneline -1]] يطبع آخر commit هناك. [[&&]] بيضمن إن لو الـ pull فشل مفيش حاجة بعده تتنفذ. والعلامات المفردة حوالين الأمر عشان يتنفذ كله على السيرفر مش عندك.

الملفات اللي مش في git (ملف الإعدادات، والصور اللي العملاء رفعوها، والفيديوهات) بتتظبط على السيرفر بإيدك مرة واحدة ومبتتلمسش من الـ pull. وقاعدة البيانات ليها باك أب منفصل من اللوحة.

بعد الـ pull: [[php -l]] على الملفات المهمة، و smoke test بـ curl (الدروس اللي بعده، وتاب التشخيص).`,
            when: "أي موقع PHP أو static على استضافة مشتركة فيها SSH.",
            mistakes: "في مشروع حقيقي الاتصال كان عن طريق سكربت Python وسيط شايل الباسورد بدل مفتاح SSH مباشر. وحد يعدّل ملف من File Manager على السيرفر فالـ pull يفشل بـ [[Your local changes would be overwritten]]؛ اعمل [[git status]] هناك، واعمل التعديل في الريبو مش على السيرفر. والأخطر: فولدر [[.git]] جوه [[public_html]] مكشوف للنت لو مش مقفول (درس .htaccess)."
          },
          teach: R`## الأول: الـ deploy كله = [[git pull]] على السيرفر

على الاستضافة المشتركة السيرفر نفسه عامل [[git clone]] للريبو جوه فولدر الموقع. فلما تعمل push من جهازك، الـ deploy بقى إنك تقول للسيرفر «اسحب آخر نسخة»، من جهازك عن طريق ssh، في سطر واحد. المثال جزئين: ملف [[~/.ssh/config]] بيختصر بيانات الاتصال، والسطر نفسه.

مفيش استضافة حقيقية هنا، فاتجرّب بـ ٢ أوبونتو 24.04 جوه Docker: واحد «السيرفر» (SSH على بورت 65002 زي Hostinger، ويوزر [[deploy]])، وواحد «جهازك» بمفتاح تجربة اتعمل للتجربة دي بس. والـ GitHub هنا ريبو bare على السيرفر نفسه.

---

## ١. [[~/.ssh/config]] على جهازك

~~~bash
Host shared
    HostName 203.0.113.10
    Port 65002
    User deploy
    IdentityFile ~/.ssh/id_ed25519
~~~

| السطر | معناه |
|---|---|
| [[Host shared]] | اسم مختصر انت بتختاره. كل السطور اللي تحته بتاعته |
| [[HostName 203.0.113.10]] | العنوان الحقيقي (IP أو دومين). ده IP للأمثلة بس، حط بتاعك |
| [[Port 65002]] | بورت SSH. الاستضافات المشتركة غالبًا مش 22 |
| [[User deploy]] | اليوزر على السيرفر |
| [[IdentityFile ~/.ssh/id_ed25519]] | المفتاح الخاص اللي هتدخل بيه |

المسافات في أول السطور للقراية بس. ومن غير الملف ده كنت هتكتب كل مرة:

~~~bash
ssh -p 65002 -i ~/.ssh/id_ed25519 deploy@203.0.113.10
~~~

وبيه بقت [[ssh shared]]. في التجربة (الـ HostName كان اسم كونتينر السيرفر)، أول اتصال:

~~~text ssh shared "hostname; whoami"
Warning: Permanently added '[vps02-sd]:65002' (ED25519) to the list of known hosts.
vps1
deploy
~~~

[[Permanently added]] أول مرة بس: جهازك حفظ «بصمة» السيرفر في [[~/.ssh/known_hosts]]، ولو اتغيرت بعد كده هيحذرك. والبورت بين أقواس مربعة لأنه مش 22.

---

## ٢. سطر الـ deploy

~~~bash
ssh shared 'cd ~/domains/example.com/public_html && git pull -q origin main && git log --oneline -1'
~~~

### علامات التنصيص المفردة

كل اللي بين [[' ']] بيتبعت للسيرفر كنص واحد ويتنفذ **هناك**. من غيرها، شيل جهازك كان هيشوف [[&&]] ويفتكر إن [[git pull]] أمر تاني يتنفذ عندك انت. وكمان [[~]] جوه التنصيص المفرد بتتحوّل على السيرفر لـ [[/home/deploy]] مش لفولدرك انت.

### الأوامر التلاتة (على السيرفر)

| الأمر | بيعمل إيه |
|---|---|
| [[cd ~/domains/example.com/public_html]] | ادخل فولدر الموقع (ده شكل المسار على Hostinger، و cPanel غالبًا [[~/public_html]]) |
| [[git pull -q origin main]] | اسحب branch main من origin وادمجه. [[-q]] (quiet) من غير رسايل التقدم |
| [[git log --oneline -1]] | اطبع آخر commit في سطر واحد ([[-1]] = واحد بس) |

و [[&&]] بينهم: كل واحد يتنفذ بس لو اللي قبله نجح. فلو الـ pull فشل، [[git log]] مش هيتنفذ، ومش هتشوف hash يضحك عليك.

---

## ٣. السطر الأخير: [[git log --oneline -1]] على جهازك

عدّلت نص في [[index.php]] على جهازي، و commit و push، وبعدين السطرين:

~~~text الناتج من السيرفر
8ccafb5 fix: header text
~~~

~~~text الناتج على جهازك
8ccafb5 fix: header text
~~~

نفس الـ hash ([[8ccafb5]]، أول ٧ حروف من رقم الـ commit) ونفس الرسالة = السيرفر عليه آخر نسخة بالظبط.

---

## ٤. لما ميتطابقوش

### نسيت [[git push]]

عملت commit ومعملتش push:

~~~text السيرفر
8ccafb5 fix: header text
~~~

~~~text جهازك
203e7f5 not pushed
~~~

السيرفر سحب آخر حاجة **على origin**، واللي عندك لسه موصلتهاش.

### حد عدّل ملف على السيرفر بإيده

عدّلت [[index.php]] على السيرفر مباشرة (زي ما حد يعدّل من File Manager)، وبعدين جرّبت الـ deploy:

~~~text الناتج
error: Your local changes to the following files would be overwritten by merge:
	index.php
Please commit your changes or stash them before you merge.
Aborting
~~~

و exit 1، فـ [[git log]] متنفذش. git رفض يمسح التعديل اللي على السيرفر. شوف إيه اللي اتغير هناك:

~~~text ssh shared 'cd ~/domains/example.com/public_html && git status --short'
 M index.php
~~~

[[M]] = modified. لو التعديل ده مهم، انقله للريبو على جهازك. ولو لأ، [[git checkout -- index.php]] على السيرفر بيرجّعه زي الريبو، وبعدها الـ pull اشتغل وطلّع [[969d4d4 about page]].

### مش قادر يتصل

~~~text بورت غلط (22)
ssh: connect to host vps02-sd port 22: Connection refused
~~~

~~~text مفتاح مش متضاف
deploy@vps02-sd: Permission denied (publickey,password).
~~~

[[Connection refused]] = البورت أو العنوان غلط في الـ config. و [[Permission denied (publickey...)]] = وصلت للسيرفر بس المفتاح بتاعك مش في لوحة الاستضافة (أو [[IdentityFile]] بيشاور على مفتاح تاني).

---

## الخلاصة

| الخطوة | فين | الأمر |
|---|---|---|
| مرة واحدة | جهازك | [[~/.ssh/config]] بـ Host و Port و User و IdentityFile |
| كل deploy | جهازك | [[git push]] |
| | جهازك ← السيرفر | [[ssh shared 'cd ... && git pull -q origin main && git log --oneline -1']] |
| تتأكد | جهازك | [[git log --oneline -1]] لازم نفس السطر |`,
          lines: [
            "اسم مختصر للسيرفر.",
            "العنوان.",
            "بورت SSH بتاع الاستضافة.",
            "اليوزر.",
            "المفتاح.",
            "على السيرفر: ادخل الفولدر، اسحب آخر نسخة، واطبع آخر commit.",
            "آخر commit عندك: لازم يطابق."
          ],
          sol: R`سطر الـ ssh بيطبع (بسبب [[-q]]) سطر واحد بس من [[git log --oneline -1]] على السيرفر، زي [[a1b2c3d fix: header text]]. و [[git log --oneline -1]] عندك بيطبع نفس السطر بالظبط، نفس الـ hash ونفس الرسالة. ده دليل إن السيرفر عليه آخر نسخة.

وبعد ريفريش للموقع (Ctrl+F5) التعديل ظاهر.

الأغلاط الشائعة: الـ hash مختلف: نسيت [[git push]] قبل الـ ssh. و [[error: Your local changes to the following files would be overwritten by merge]]: حد عدّل ملف على السيرفر بإيده. و [[Host key verification failed]] أو [[Permission denied]]: البورت (Hostinger مثلًا [[65002]]) أو اليوزر في [[~/.ssh/config]] غلط.`
        },
        {
          cmd: "php -l",
          title: "فحص أخطاء syntax في PHP من غير تشغيل",
          desc: "[[php -l]] بيقرا الملف ويتأكد إن مفيهوش غلطة syntax من غير ما ينفذه. على الاستضافة المشتركة غلطة واحدة في ملف متضمّن في كل الصفحات معناها الموقع كله صفحة بيضا أو 500. شغّله قبل الـ push، وبعد الـ pull على السيرفر نفسه عشان نسخة PHP هناك.",
          example: R`php -l index.php
for f in index.php login.php contact.php; do php -l "$f" | tail -1; done
find . -name "*.php" -not -path "./vendor/*" -exec php -l {} \; | grep -v "No syntax errors"
ssh shared 'cd ~/domains/example.com/public_html && php -v | head -1 && php -l index.php'`,
          try: "امسح [[;]] من سطر في ملف PHP وشغّل [[php -l]] عليه: هيقولك رقم السطر. وبعدين قارن [[php -v]] عندك وعلى السيرفر.",
          deep: {
            why: "على الاستضافة المشتركة مفيش لوج قدامك وقت الـ deploy، وغالبًا [[display_errors]] مقفول. فالغلطة بتبان للزوار قبلك. [[php -l]] بيمسكها في ثانية.",
            how: R`[[-l]] يعني lint: PHP بيعمل parse للملف بس. لو سليم يطبع [[No syntax errors detected]]، ولو لأ يطبع الغلطة ورقم السطر ويرجّع exit code غير صفر.

اللوب بيفحص الملفات المهمة ويطبع السطر الأخير بس من كل نتيجة. و [[find ... -exec php -l {} \;]] بيفحص كل ملفات المشروع ما عدا [[vendor]]، و [[grep -v]] بيخفي السليم فمبيفضلش غير المشاكل.

حدوده: syntax بس. دالة مش موجودة، أو [[require]] لملف مش موجود، أو متغير غلط، مش هيشوفهم. دول بيبانوا وقت التشغيل (smoke test).

النسخة مهمة: كود بيستخدم ميزة من PHP 8.3 يعدّي عندك ويفشل على سيرفر 8.1. وعلى cPanel نسخة [[php]] في SSH ممكن تبقى غير النسخة اللي الموقع شغال بيها (MultiPHP)، فشوف نسخة الموقع من اللوحة، وشغّل النسخة دي بالمسار الكامل لو لازم.`,
            when: "قبل كل push، وبعد كل pull على السيرفر، وفي CI لو عندك.",
            mistakes: "تفتكر إن [[No syntax errors]] معناها إن الصفحة شغالة. وتفحص بنسخة PHP على جهازك وتنسى إن السيرفر أقدم."
          },
          teach: R`## الأول: افحص من غير ما تشغّل

[[php -l]] ([[l]] من lint) بيخلي PHP يقرا الملف ويتأكد إن الكلام مكتوب صح (syntax)، من غير ما ينفّذ ولا سطر. المثال ٤ سطور: ملف واحد، وكذا ملف، وكل المشروع، وعلى السيرفر. اتجرّب بـ PHP 8.3.6 على أوبونتو 24.04 جوه Docker (جهاز وسيرفر تجربة زي الدرس اللي فات)، بملف [[index.php]] شلت منه [[;]] عن قصد:

~~~bash
<?php
$title = "Home"
echo $title;
~~~

---

## ١. [[php -l index.php]]

~~~text الناتج
PHP Parse error:  syntax error, unexpected token "echo" in index.php on line 3
Errors parsing index.php
~~~

و exit code 255. نقرا الرسالة:

| الجزء | معناه |
|---|---|
| [[Parse error]] | PHP مقدرش يفهم الكود (parse = يقرا ويحلل) |
| [[unexpected token "echo"]] | لقى [[echo]] في مكان مكانش مستنيه |
| [[on line 3]] | السطر اللي لقى فيه المشكلة |

الغلطة الحقيقية في السطر **2** ([[;]] ناقصة)، بس PHP مخدش باله غير لما وصل [[echo]] في سطر 3 وهو لسه مستني نهاية السطر اللي قبله. فلما يقولك سطر رقم كذا، بص عليه وعلى اللي قبله. والملف السليم:

~~~text الناتج
No syntax errors detected in login.php
~~~

---

## ٢. [[for f in index.php login.php contact.php; do php -l "$f" | tail -1; done]]

| الحتة | معناها |
|---|---|
| [[for f in ...; do ...; done]] | لوب: لكل اسم في القايمة، حطه في المتغير [[f]] ونفّذ اللي بين do و done |
| [[php -l "$f"]] | افحص الملف ده. علامات التنصيص عشان لو الاسم فيه مسافة |
| [[tail -1]] | آخر سطر بس من ناتج كل ملف |

~~~text الناتج
PHP Parse error:  syntax error, unexpected token "echo" in index.php on line 3
Errors parsing index.php
No syntax errors detected in login.php
No syntax errors detected in contact.php
~~~

ليه ملف index طلع سطرين مع إننا قلنا [[tail -1]]؟ لأن سطر [[Parse error]] بيطلع على قناة الأخطاء (stderr)، والـ pipe بيعدّي القناة العادية (stdout) بس. فالخطأ بيعدّي من جنب tail ويظهر على طول، وده كويس: الخطأ مش هيستخبى.

---

## ٣. [[find . -name "*.php" -not -path "./vendor/*" -exec php -l {} \; | grep -v "No syntax errors"]]

نفكّه بالترتيب:

| الحتة | معناها |
|---|---|
| [[find .]] | دوّر في الفولدر ده وكل اللي جواه |
| [[-name "*.php"]] | الملفات اللي اسمها آخره [[.php]] |
| [[-not -path "./vendor/*"]] | ما عدا فولدر vendor (مكتبات Composer، مش كودك) |
| [[-exec php -l {} \;]] | لكل ملف لقيته نفّذ [[php -l]]، و [[{}]] مكانها اسم الملف، و [[\;]] نهاية الأمر |
| [[grep -v "No syntax errors"]] | [[-v]] اعكس: اطبع كل السطور **ما عدا** السليمة |

ضفت ملف [[vendor/lib/x.php]] بايظ وملف [[inc/util.php]] بايظ:

~~~text الناتج
PHP Parse error:  syntax error, unexpected token "echo" in ./index.php on line 3
PHP Parse error:  syntax error, unexpected token "}", expecting ";" in ./inc/util.php on line 1
Errors parsing ./index.php
Errors parsing ./inc/util.php
~~~

الملفات السليمة اختفت، وملف vendor البايظ متفحصش أصلًا. اللي فاضل هو المشاكل بس. ولو مفيش مشاكل خالص: ولا سطر.

---

## ٤. [[ssh shared 'cd ... && php -v | head -1 && php -l index.php']]

نفس الفحص على السيرفر نفسه (اسم [[shared]] من [[~/.ssh/config]] في الدرس اللي فات):

~~~text الناتج
PHP 8.3.6 (cli) (built: Sep  2 2026 12:56:02) (NTS)
No syntax errors detected in index.php
~~~

| الحتة | معناها |
|---|---|
| [[php -v]] | النسخة. [[head -1]] أول سطر بس |
| [[cli]] | النسخة دي بتاعة سطر الأوامر |
| [[NTS]] | Non-Thread-Safe، النوع العادي، مش مهم هنا |

ليه تفحص على السيرفر وانت فحصت عندك؟ لأن الكود ممكن يبقى سليم على PHP 8.4 عندك وغلط على 8.1 على السيرفر (ميزة جديدة السيرفر مش فاهمها). وفي التجربة الجهازين كانوا 8.3.6. وعلى cPanel، [[php]] في SSH ممكن يبقى نسخة غير اللي الموقع شغال بيها، فبص على نسخة الموقع في اللوحة.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| ملف واحد | [[php -l file.php]] |
| المشروع كله، المشاكل بس | [[find . -name "*.php" -not -path "./vendor/*" -exec php -l {} \; ...]] |
| بنسخة السيرفر | نفس الأمر جوه [[ssh shared '...']] |

[[php -l]] بيمسك syntax بس. دالة مش موجودة، أو [[require]] لملف مش موجود، أو قاعدة واقعة، مش هيشوفهم: دول بيبانوا لما الصفحة تتفتح فعلًا.`,
          lines: [
            "افحص ملف واحد.",
            "افحص الملفات المهمة واطبع النتيجة بس.",
            "كل ملفات المشروع ما عدا vendor، واعرض المشاكل بس.",
            "على السيرفر: نسخة PHP هناك، وافحص بيها."
          ],
          sol: R`بعد ما تمسح [[;]]: [[php -l index.php]] بيطبع [[PHP Parse error: syntax error, unexpected token "echo" in index.php on line 3]] و [[Errors parsing index.php]] ويخرج بـ 255. لاحظ إن رقم السطر هو السطر اللي بعد اللي فيه الغلطة، لأن PHP اكتشف المشكلة لما لقى [[echo]]. جربتها.

الملف السليم بيطبع [[No syntax errors detected in login.php]]. و [[php -v]] عندي كان [[PHP 8.4.19 (cli)]]؛ قارنه بالسيرفر، ولو السيرفر أقدم (زي 8.1) ممكن كود شغال عندك يقع هناك.

الغلط الشائع: تفتكر [[php -l]] بيلاقي كل الأخطاء؛ هو syntax بس. فانكشن مش موجودة أو متغير فاضي مش هيبانوا غير وقت التشغيل.`
        },
        {
          cmd: "config.sample.php",
          title: "ملف الإعدادات الحقيقي بره Git",
          desc: "الريبو فيه نسخة نموذج من ملف الإعدادات بقيم وهمية، والملف الحقيقي (باسورد قاعدة البيانات والمفاتيح) في [[.gitignore]]. على أي سيرفر جديد: [[cp]] من النموذج وتملى القيم هناك. كده الأسرار عمرها ما بتوصل GitHub.",
          example: R`grep -n "config.php" .gitignore
git ls-files | grep -E "config\.php$|\.env$"
cp config.sample.php config.php
nano config.php
chmod 600 config.php`,
          try: "في مشروع PHP عندك: اعمل config.sample.php بقيم زي YOUR_DB_PASSWORD، وحط config.php في .gitignore، واتأكد إن [[git ls-files]] مش بيطلّعه.",
          deep: {
            why: "مشاريع PHP القديمة بتكتب باسورد قاعدة البيانات في ملف [[config.php]] جوه الريبو. أول ما الريبو يبقى public، أو حد ياخد نسخة منه، الباسورد راح.",
            how: R`[[config.sample.php]]: نفس شكل الملف الحقيقي بالظبط، بس بقيم زي [[YOUR_DB_PASSWORD]]، ومتعمله commit. أي حد ياخد المشروع يعرف محتاج إيه.

[[.gitignore]] فيه [[config.php]]، فـ [[git add .]] مبيشوفهوش. و [[git ls-files | grep]] بيتأكد إنه مش متتبع أصلًا (لو ظهر، اتعمله commit قبل كده: [[git rm --cached]] وغيّر كل اللي فيه، تاب الأمن).

[[chmod 600]]: القراية لصاحب الملف بس. على أغلب الاستضافات PHP بيشتغل بيوزرك فده كفاية. لو الموقع طلع 500 بعدها، PHP شغال بيوزر تاني، جرّب 640.

الأحسن كمان: حط الملف فولدر فوق [[public_html]] واعمله [[require __DIR__ . '/../config.php']]. لو إعداد PHP باظ في يوم والسيرفر بعت ملفات [[.php]] كنص، الأسرار مش هتبان لأن الملف مش جوه فولدر الموقع أصلًا. ولو لازم يفضل جوه، اقفل الوصول ليه بـ .htaccess.`,
            when: "من أول يوم في أي مشروع فيه باسورد أو مفتاح، PHP أو غيره (نفس فكرة .env.example).",
            mistakes: "النموذج نفسه فيه القيم الحقيقية لأنه اتنسخ من الحقيقي. وإضافة [[config.php]] لـ [[.gitignore]] بعد ما اتعمله commit وتفتكر إن ده كفاية."
          },
          teach: R`## الأول: ملفين بنفس الشكل

| الملف | فيه إيه | في git؟ |
|---|---|---|
| [[config.sample.php]] | نفس شكل الإعدادات بقيم وهمية زي [[YOUR_DB_PASSWORD]] | أيوه |
| [[config.php]] | القيم الحقيقية (باسورد القاعدة، والمفاتيح) | لأ، في [[.gitignore]] |

المثال ٥ أوامر: أول اتنين بيتأكدوا إن الحقيقي برا git، والتلاتة الباقيين على السيرفر. اتجرّب على أوبونتو 24.04 جوه Docker، في ريبو تجربة فيه [[config.sample.php]] بسطرين [[define]].

---

## ١. [[grep -n "config.php" .gitignore]]

[[.gitignore]] ملف بيقول لـ git «الأسامي دي اتجاهلها». و [[grep -n]] بيدوّر على النص ويطبع رقم السطر ([[n]] من number):

~~~text الناتج
3:config.php
~~~

السطر التالت. لو مطبعش حاجة، يبقى الملف مش في [[.gitignore]] وأي [[git add .]] هيضيفه.

---

## ٢. [[git ls-files | grep -E "config\.php$|\.env$"]]

| الحتة | معناها |
|---|---|
| [[git ls-files]] | كل الملفات اللي git **متتبعها** فعلًا (مش اللي في الفولدر) |
| [[grep -E]] | دوّر بـ regex موسّع ([[E]] = extended)، عشان [[|]] تشتغل كـ «أو» |
| [[config\.php$]] | اسم آخره [[config.php]]. [[\.]] نقطة حقيقية (النقطة لوحدها في regex = أي حرف)، و [[$]] = آخر الاسم |
| [[|]] | أو |
| [[\.env$]] | اسم آخره [[.env]] |

النتيجة الصح: **ولا سطر** (و grep بيخرج بـ 1 لأنه ملقاش). و [[config.sample.php]] مش هيطلع لأن آخره [[sample.php]]، والـ [[$]] بتمنع [[config.php]] يطابق في نص الاسم.

### ليه الأمر ده مع إن الملف في [[.gitignore]]؟

لأن [[.gitignore]] بيأثر على الملفات **الجديدة** بس. جربت: عملت commit لـ [[config.php]] بالعافية ([[git add -f]])، فالأمر طلّع:

~~~text الناتج
config.php
~~~

مع إنه في [[.gitignore]]. وبعد [[git rm --cached config.php]] (شيله من تتبع git وسيبه على الديسك) و commit، الأمر رجع مبيطبعش حاجة. بس:

~~~text git show HEAD~1:config.php
<?php
define("DB_PASS", "s3cret");
~~~

الباسورد لسه في التاريخ، أي حد معاه الريبو يشوفه. عشان كده الحل الكامل: [[git rm --cached]]، وكمان **غيّر** الباسورد نفسه.

---

## ٣. [[cp config.sample.php config.php]]

على السيرفر الجديد بعد الـ clone: انسخ النموذج باسم الملف الحقيقي. [[cp]] = copy، المصدر الأول وبعدين الجديد.

---

## ٤. [[nano config.php]]

افتحه وحط القيم الحقيقية مكان [[YOUR_DB_PASSWORD]] وغيرها. والملف ده بيتعمل **على السيرفر** بس، فالقيم عمرها ما بتعدّي على جهازك ولا على GitHub. وبعدها [[git status --short]] مبيطبعش حاجة: git مش شايف الملف أصلًا.

---

## ٥. [[chmod 600 config.php]]

~~~text ls -l config.php
-rw------- 1 root root 59 Oct  6 12:15 config.php
~~~

[[600]] رقمين معناهم كده:

| الرقم | لمين | الصلاحية |
|---|---|---|
| [[6]] | صاحب الملف | قراية (4) + كتابة (2) |
| [[0]] | الجروب | ولا حاجة |
| [[0]] | أي حد تاني | ولا حاجة |

فـ [[-rw-------]]: صاحبه بس يقرا ويكتب. (في التجربة صاحبه root لأني شغّلت كـ root، على الاستضافة هيبقى يوزرك.) لو الموقع طلع 500 بعدها، PHP شغال بيوزر تاني ومش قادر يقرا، جرّب [[640]] (الجروب يقرا).

---

## الخلاصة

| السؤال | الأمر | الإجابة الصح |
|---|---|---|
| الحقيقي متجاهل؟ | [[grep -n "config.php" .gitignore]] | رقم سطر |
| ومش متتبع من قبل كده؟ | [[git ls-files | grep -E ...]] | ولا سطر |
| سيرفر جديد | [[cp config.sample.php config.php]] ثم [[nano]] | |
| محدش غيرك يقراه | [[chmod 600 config.php]] | [[-rw-------]] |
| لقيته متتبع | [[git rm --cached config.php]] وغيّر الأسرار | |`,
          lines: [
            "الملف الحقيقي في .gitignore؟",
            "اتأكد إن Git مش متتبعه ولا .env.",
            "على السيرفر: انسخ النموذج.",
            "املى القيم الحقيقية.",
            "القراية لصاحبه بس."
          ],
          sol: R`[[grep -n "config.php" .gitignore]] بيطبع رقم السطر زي [[3:config.php]]. و [[git ls-files | grep -E "config\.php$|\.env$"]] المفروض مايطبعش ولا سطر. [[config.sample.php]] مش هيظهر لأن الـ regex بيدوّر على اسم آخره [[config.php]] بالظبط، وده آخره [[sample.php]].

لو ظهر [[config.php]]، يبقى اتعمله commit قبل ما تضيفه لـ .gitignore، و .gitignore مابيأثرش على ملف متتبع. الحل [[git rm --cached config.php]] وبعدين commit، وغيّر الباسوردات اللي كانت فيه لأنها لسه في التاريخ.

و [[ls -l config.php]] بعد [[chmod 600]] بيوري [[-rw-------]]. الغلط الشائع: تحط الباسورد الحقيقي في [[config.sample.php]] بالغلط.`
        },
        {
          cmd: ".htaccess",
          title: "تأمين موقع PHP على Apache من غير صلاحيات سيرفر",
          desc: "أغلب الاستضافات المشتركة Apache، و [[.htaccess]] هو المكان الوحيد اللي تتحكم فيه. الملف ده بيمنع تنفيذ PHP في فولدر الرفع، ويقفل ملفات الإعدادات و [[.git]] و [[.env]]، ويمنع عرض محتوى الفولدرات، ويوحّد الدومين، ويعمل روابط من غير .php بشرط إن الملف موجود.",
          example: R`RewriteEngine On
RewriteRule ^uploads/.*\.(php|phtml|phar|php[0-9])(/|$) - [NC,F,L]
RewriteRule ^includes/.*\.php(/|$) - [NC,F,L]
RewriteCond %{HTTP_HOST} ^www\.example\.com$ [NC]
RewriteRule ^(.*)$ https://example.com/$1 [R=301,L]
RedirectMatch 404 /\.(git|env)
<FilesMatch "^(\.env|composer\.(json|lock)|README\.md)$">
    Require all denied
</FilesMatch>
Options -Indexes
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.php -f
RewriteRule ^([^\.]+)$ $1.php [NC,L]
ErrorDocument 404 /404.php
<IfModule mod_headers.c>
    Header always set Strict-Transport-Security "max-age=31536000"
    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>`,
          try: "بعد أي تعديل: [[curl -sI https://example.com/nope | head -1]] لازم 404، و [[curl -sI https://example.com/login | head -1]] لازم 200. غلطة في الملف بتوقّع الموقع كله بـ 500.",
          flag: "script",
          deep: {
            why: "أشهر اختراق لمواقع PHP: حد يرفع ملف [[shell.php]] على إنه صورة ويفتحه من المتصفح فينفذ أوامر على السيرفر. وتاني أشهر واحد: [[.git]] مكشوف فأي حد ينزّل الكود كله بتاريخه. الملف ده بيقفل الاتنين من غير ما تحتاج root.",
            how: R`في أول قاعدتين: [[-]] يعني متغيّرش الرابط، [[F]] يرجع 403، [[NC]] من غير فرق بين الحروف الكبيرة والصغيرة، [[L]] آخر قاعدة. السطر الأول بيمنع أي ملف PHP بأي امتداد جوه [[uploads/]]، والتاني بيمنع فتح ملفات [[includes/]] (اللي فيها الإعدادات) مباشرة.

الـ www: [[RewriteCond]] شرط على الدومين، ولو تحقق [[R=301]] بيحوّل لنسخة واحدة (محركات البحث تشوف موقع واحد مش اتنين).

[[RedirectMatch 404]]: أي مسار فيه [[/.git]] أو [[/.env]] يرجع 404 كأنه مش موجود. و [[FilesMatch]] مع [[Require all denied]] بيقفل ملفات بالاسم.

[[Options -Indexes]]: فولدر من غير index ميعرضش قايمة ملفاته.

الروابط النضيفة: [[/login]] يفتح [[login.php]]. الشرطين قبلها أساسيين: الطلب مش فولدر ([[!-d]])، وفيه فعلًا ملف بالاسم ده + [[.php]] ([[-f]]). [[$1]] هو اللي اتطابق بين القوسين.

[[ErrorDocument 404]]: صفحة 404 بتاعتك، وبترجع كود 404 حقيقي.

[[Header always set]] جوه [[IfModule]]: headers الأمان، ولو [[mod_headers]] مش موجود الملف ميبوظش.`,
            when: "أي موقع PHP على Apache. وخصوصًا لو فيه رفع ملفات من المستخدمين.",
            mistakes: R`في مشروع حقيقي كان فيه [[RewriteRule ^([^\.]+)$ $1.php]] من غير شرط إن ملف [[.php]] موجود، فأي رابط غلط زي [[/nope]] بيتحول لـ [[nope.php]] اللي مش موجود، و [[/admin/]] بيتحول لـ [[admin/.php]] (جربتها على Apache 2.4.58: الـ 404 بقت جاية من ملف مش موجود بدل الصفحة نفسها)، وعلى إعدادات تانية ممكن يلف في loop ويطلع 500 بدل 404. وكان فيه قاعدة بتحوّل أي فولدر لصفحة تانية بـ 302 والدومين مكتوب فيها ثابت. واختبر بـ curl بعد كل تعديل، وشوف [[error_log]] من لوحة الاستضافة لو طلع 500.`
          },
          teach: R`## الأول: [[.htaccess]] = إعدادات Apache لفولدر واحد

على الاستضافة المشتركة مش بتلمس إعدادات Apache نفسه، بس بتحط ملف اسمه [[.htaccess]] في فولدر الموقع، و Apache بيقراه مع **كل طلب** ويطبّقه على الفولدر ده واللي جواه. المثال ١٩ سطر، كل مجموعة منهم بتقفل باب.

اتجرّب بالظبط على Apache 2.4.58 مع mod_php (أوبونتو 24.04 جوه Docker)، بموقع تجربة فيه [[index.php]] و [[login.php]] و [[uploads/shell.php]] و [[includes/config.php]] و [[.env]] وفولدر [[.git]]، وطلبات بـ curl على http (مفيش شهادة هنا) مع [[Host: example.com]]. ده الفرق قبل الملف وبعده:

| الطلب | من غير .htaccess | بالملف |
|---|---|---|
| [[/login]] | 404 | 200 |
| [[/nope]] | 404 | 404 (صفحتك) |
| [[/uploads/shell.php]] | 200 (اتنفذ!) | 403 |
| [[/uploads/x.phtml]] | 200 (اتنفذ!) | 403 |
| [[/uploads/a.jpg]] | 200 | 200 |
| [[/uploads/]] | 200 (قايمة الملفات) | 403 |
| [[/includes/config.php]] | 200 | 403 |
| [[/.env]] | 200 | 403 |
| [[/.git/config]] | 200 | 404 |
| [[/composer.json]] و [[/README.md]] | 200 | 403 |
| [[www.example.com/login]] | 404 | 301 لـ [[https://example.com/login]] |

لاحظ إن Apache من غير الملف كان بيدّي [[.env]] لأي حد، وبينفّذ PHP مرفوع في uploads.

---

## ١. [[RewriteEngine On]]

شغّل mod_rewrite (موديول بيعيد كتابة الروابط) للفولدر ده. من غيره أي سطر [[RewriteRule]] بيتجاهل.

---

## ٢. أول قاعدتين: منع

~~~bash
RewriteRule ^uploads/.*\.(php|phtml|phar|php[0-9])(/|$) - [NC,F,L]
RewriteRule ^includes/.*\.php(/|$) - [NC,F,L]
~~~

[[RewriteRule]] ليها ٣ أجزاء: الـ pattern (regex على المسار من غير [[/]] الأولانية)، والهدف، والـ flags بين [[[ ]]].

### الـ pattern بتاع السطر الأول

| الحتة | معناها |
|---|---|
| [[^]] | أول المسار |
| [[uploads/]] | فولدر uploads |
| [[.*]] | أي حاجة (أي حرف، أي عدد) |
| [[\.]] | نقطة حقيقية |
| القوسين وجواهم الامتدادات | واحد منهم: [[php]] أو [[phtml]] أو [[phar]] أو [[php[0-9]]] (يعني php5 و php7 وغيرهم). الخط العمودي بينهم معناه «أو» |
| القوس الأخير | بعد الامتداد: [[/]]، أو [[$]] يعني آخر المسار |

ليه مش [[$]] لوحدها؟ لأن Apache بيقبل كلام زيادة بعد اسم الملف (اسمه path info). على Apache 2.4.67 طلب [[/uploads/photo.php/x.jpg]] **نفّذ** [[photo.php]] مع إن القاعدة بـ [[$]] موجودة: المسار آخره [[.jpg]] فمطابقش. بـ [[(/|$)]] رجع 403.

ليه كل الامتدادات؟ لأن السيرفر بينفّذ أكتر من امتداد: في التجربة [[x.phtml]] اتنفذ وطبع [[pwned]] قبل الملف.

### الهدف والـ flags

| الحتة | معناها |
|---|---|
| [[-]] | متغيّرش الرابط |
| [[NC]] | No Case: [[SHELL.PHP]] زي [[shell.php]] |
| [[F]] | Forbidden: رجّع 403 |
| [[L]] | Last: متكمّلش باقي القواعد |

والسطر التاني نفس الفكرة لـ [[includes/]]: الملفات دي بتتعمل [[require]] من جوه PHP، ومحدش يفتحها من المتصفح مباشرة.

---

## ٣. الـ www

~~~bash
RewriteCond %{HTTP_HOST} ^www\.example\.com$ [NC]
RewriteRule ^(.*)$ https://example.com/$1 [R=301,L]
~~~

[[RewriteCond]] شرط على القاعدة اللي بعده على طول. [[%{HTTP_HOST}]] الدومين اللي الزائر كتبه. فـ «لو الدومين www.example.com»: خد المسار كله [[(.*)]]، و [[$1]] هو اللي اتمسك بين القوسين، وابعته لـ [[https://example.com/$1]]. و [[R=301]] تحويل دائم (المتصفح ومحركات البحث بيحفظوه):

~~~text curl -sI -H "Host: www.example.com" localhost/login
HTTP/1.1 301 Moved Permanently
Location: https://example.com/login
~~~

---

## ٤. [[RedirectMatch 404 /\.(git|env)]]

أي مسار فيه [[/.git]] أو [[/.env]] رجّع 404، كأنه مش موجود أصلًا. [[RedirectMatch]] من موديول تاني (mod_alias) فمش محتاج [[RewriteEngine]]. في التجربة [[/.git/config]] و [[/.git/HEAD]] بقوا 404 (قبلها [[/.git/HEAD]] كان بيرجّع [[ref: refs/heads/main]]).

---

## ٥. [[FilesMatch]]

~~~bash
<FilesMatch "^(\.env|composer\.(json|lock)|README\.md)$">
    Require all denied
</FilesMatch>
~~~

[[<FilesMatch "regex">]] ... [[</FilesMatch>]] بلوك: اللي جواه بيتطبق على الملفات اللي اسمها بيطابق. و [[Require all denied]] = محدش يوصله (403). ده اللي خلى [[/.env]] يرجع 403 مش 404: الاتنين اتطبقوا، و 403 كسب.

---

## ٦. [[Options -Indexes]]

لو حد فتح فولدر مفيهوش [[index.php]] أو [[index.html]]، Apache بيعرض قايمة بكل الملفات اللي فيه. قبل الملف [[/uploads/]] رجّع صفحة عنوانها [[Index of /uploads]] وفيها [[a.jpg]]. [[-Indexes]] بتقفل ده: 403.

---

## ٧. الروابط من غير [[.php]]

~~~bash
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.php -f
RewriteRule ^([^\.]+)$ $1.php [NC,L]
~~~

| السطر | معناه |
|---|---|
| [[%{REQUEST_FILENAME}]] | مسار الملف على الديسك اللي الطلب بيشاور عليه |
| [[!-d]] | [[-d]] = فولدر موجود، و [[!]] = مش. يعني «الطلب مش فولدر» |
| [[.php -f]] | ولو ضفت [[.php]] للمسار، فيه ملف ([[-f]]) بالاسم ده فعلًا |
| [[^([^\.]+)$]] | مسار كله من غير ولا نقطة. [[[^\.]]] = أي حرف غير النقطة |
| [[$1.php]] | افتح نفس الاسم + .php |

فـ [[/login]] بيفتح [[login.php]] (200)، و [[/nope]] مبيتلمسش لأن [[nope.php]] مش موجود، فبيوصل لـ 404 عادي. ومن غير الشرطين جربت: [[/admin/]] اتحوّل لـ [[admin/.php]]، و [[/nope]] بقى طلب لـ [[nope.php]]، يعني القاعدة بتلعب في روابط ملهاش علاقة بيها.

---

## ٨. [[ErrorDocument 404 /404.php]]

لما الرد يبقى 404، اعرض الصفحة دي. في التجربة [[/nope]] طبع [[custom 404]] والـ status فضل 404 (لأن [[404.php]] نفسه بيقول [[http_response_code(404)]]).

---

## ٩. headers الأمان

~~~bash
<IfModule mod_headers.c>
    Header always set Strict-Transport-Security "max-age=31536000"
    Header always set X-Content-Type-Options "nosniff"
    Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
~~~

| الحتة | معناها |
|---|---|
| [[<IfModule mod_headers.c>]] | طبّق اللي جوه بس لو الموديول موجود، وإلا اتجاهله من غير ما توقّع الموقع |
| [[Header always set]] | ضيف الـ header ده لكل رد، حتى ردود الأخطاء ([[always]]) |
| [[Strict-Transport-Security]] | المتصفح يستخدم https بس للدومين ده لمدة 31536000 ثانية (سنة) |
| [[X-Content-Type-Options: nosniff]] | المتصفح ميخمّنش نوع الملف (فملف مرفوع كصورة ميتنفذش كـ script) |
| [[Referrer-Policy]] | لما حد يدوس لينك لموقع تاني، ابعتله الدومين بس مش الرابط كامل |

والثلاثة ظهروا فعلًا في رد [[curl -sI]].

---

## ١٠. غلطة واحدة = الموقع كله 500

Apache بيقرا الملف مع كل طلب، فأي سطر مش فاهمه بيوقّع كل الصفحات. جربت سطرين:

~~~text RewriteRule ^x$ y [R=301 L]   (الفاصلة ناقصة بين الـ flags)
/                            500
/login                       500
.htaccess: RewriteRule: bad flag delimiters
~~~

~~~text Headr always set X-A b   (اسم مكتوب غلط)
/                            500
.htaccess: Invalid command 'Headr', perhaps misspelled or defined by a module not included in the server configuration
~~~

السطر التالت في كل واحد من [[error.log]] (على cPanel: Errors أو error_log). فبعد أي تعديل: [[curl -sI]] على صفحة موجودة وصفحة مش موجودة، ولو 500 رجّع النسخة القديمة فورًا.

---

## الخلاصة

| السطور | بتقفل إيه |
|---|---|
| قاعدتين [[F]] | تنفيذ PHP في uploads، وفتح includes مباشرة |
| [[RewriteCond %{HTTP_HOST}]] | نسختين من الموقع (www ومن غيرها) |
| [[RedirectMatch 404]] و [[FilesMatch]] | [[.git]] و [[.env]] وملفات المشروع |
| [[Options -Indexes]] | قايمة ملفات الفولدر |
| آخر ٣ Rewrite | روابط من غير .php، بس لملف موجود فعلًا |
| [[ErrorDocument]] | صفحة 404 بكود 404 |
| [[IfModule]] و [[Header]] | headers الأمان من غير ما توقّع الموقع |`,
          lines: [
            "شغّل محرك الـ rewrite.",
            "أي ملف PHP جوه uploads: ممنوع (403).",
            "ملفات includes (الإعدادات) متتفتحش مباشرة.",
            "لو الدومين بالـ www...",
            "...حوّله لنسخة واحدة من غير www (301).",
            "أي مسار فيه .git أو .env يرجع 404.",
            "الملفات دي بالاسم...",
            "...ممنوعة.",
            "قفلة.",
            "الفولدر من غير index ميعرضش ملفاته.",
            "لو الطلب مش فولدر...",
            "...وفيه ملف بنفس الاسم + .php...",
            "...افتحه: /login يفتح login.php.",
            "صفحة 404 بكود 404 حقيقي.",
            "لو mod_headers موجود:",
            "المتصفح يستخدم https بس لمدة سنة.",
            "متخمّنش نوع الملف.",
            "ابعت الدومين بس للمواقع التانية مش الرابط كامل.",
            "قفلة."
          ],
          sol: R`بعد أي تعديل: [[curl -sI https://example.com/nope | head -1]] لازم [[HTTP/2 404]]، و [[curl -sI https://example.com/login | head -1]] لازم [[HTTP/2 200]] (الـ login من غير .php اشتغل بسبب آخر 3 سطور Rewrite). و [[/.env]] أو [[/.git/config]] بيرجعوا [[403]] أو [[404]].

لو أي واحد رجّع [[HTTP/2 500]] بعد تعديل: الملف فيه غلطة (غالبًا directive من موديول مش موجود أو قوس ناقص)، والموقع كله واقع. رجّع النسخة القديمة فورًا، و error log في cPanel بيقول السطر ([[Invalid command 'Header'...]] أو [[RewriteRule: bad flag delimiters]]).

جربت الملف ده بالظبط على Apache 2.4.58 (أوبونتو 24.04 جوه Docker، على http بـ Host header): [[/nope]] رجّع 404 بصفحة [[404.php]]، و [[/login]] 200، و [[uploads/shell.php]] و [[/.env]] و [[includes/config.php]] 403، و [[/.git/config]] 404، و www اتحوّل بـ 301. وسطر [[RewriteRule ^x$ y [R=301 L]]] (الفاصلة ناقصة) وقّع الموقع كله بـ 500 واللوج قال [[RewriteRule: bad flag delimiters]]. الغلط الشائع: [[/login]] بيرجع 404: الـ [[RewriteCond %{REQUEST_FILENAME}.php -f]] محتاج الملف [[login.php]] يبقى في نفس الفولدر، أو [[RewriteEngine On]] مش في الأول.`
        },
        {
          cmd: "curl -I .git/config",
          title: "اتأكد من بره إن الملفات الحساسة مقفولة",
          desc: "مش كفاية تكتب قواعد المنع، لازم تجرّبها من بره زي أي زائر. [[.git/config]] و [[.env]] وملف الإعدادات لازم يرجعوا 403 أو 404. لو واحد فيهم رجع 200، دي حالة طوارئ: الكود أو الأسرار متاحين لأي حد.",
          example: R`curl -sI https://example.com/.git/config | head -1
curl -sI https://example.com/.env | head -1
curl -sI https://example.com/includes/config.php | head -1
curl -sI https://example.com/uploads/ | head -1
curl -sI https://example.com | grep -iE "strict-transport|x-content-type"`,
          try: "شغّلهم على موقعك دلوقتي. وبعدين جرّب [[curl -s https://example.com/.git/HEAD]]: لو رجع [[ref: refs/heads/main]] يبقى .git مكشوف فعلًا.",
          deep: {
            why: "[[.git]] مكشوف معناه إن أدوات جاهزة تقدر تنزّل الريبو كله ملف ملف وتعيد بناءه، بكل التاريخ، بما فيه أي باسورد اتعمله commit في يوم. والبوتات بتدوّر على [[/.git/config]] و [[/.env]] على كل موقع في النت كل يوم.",
            how: R`[[-sI]]: هادي، و headers بس. [[head -1]]: سطر الـ status بس ([[HTTP/2 404]] مثلًا).

المتوقع: [[.git/config]] و [[.env]]: 403 أو 404. [[includes/config.php]]: 403 (لو مش مقفول ممكن يرجع 200 بصفحة فاضية، لأن PHP بينفذه ومبيطبعش حاجة. مش مكشوف بس الأحسن يبقى مقفول). [[uploads/]]: 403 (مفيش عرض ملفات).

السطر الأخير: headers الأمان موجودة فعلًا في الرد.

ولو لقيت حاجة مكشوفة: اقفلها الأول، وبعدين اعتبر كل الأسرار اللي كانت في الريبو أو [[.env]] اتسربت وغيّرها، لأنك مش عارف مين نزّلها قبل ما تاخد بالك.`,
            when: "بعد أول deploy، وبعد أي تعديل في .htaccess أو إعداد السيرفر، وضيفه في smoke test الـ deploy.",
            mistakes: "تجرّب من المتصفح وهو فاكر نسخة قديمة. وتجرّب على http بس وتنسى https (ممكن يبقوا virtual hosts مختلفين). وتقفل .git وتفتكر إن الموضوع خلص من غير ما تغيّر الأسرار."
          },
          teach: R`## الأول: جرّب زي أي زائر

القواعد اللي في [[.htaccess]] مش بتتأكد منها بقرايتها، بتتأكد منها بطلب من بره. المثال ٥ طلبات بـ [[curl]] على أكتر ملفات بتتسرق، والإجابة الصح لكل واحد. اتجرّب على Apache 2.4.58 (أوبونتو 24.04 جوه Docker) بموقع التجربة بتاع الدرس اللي فات، مرة بملف [[.htaccess]] ومرة من غيره. والطلبات كانت على [[http://localhost]] مع [[-H "Host: example.com"]] (مفيش شهادة هنا)، فالسطر الأول بيطلع [[HTTP/1.1]]. على موقعك الحقيقي بـ https هتشوف [[HTTP/2]].

---

## ١. نفك أول سطر

~~~bash
curl -sI https://example.com/.git/config | head -1
~~~

| الحتة | معناها |
|---|---|
| [[curl]] | اطلب الرابط |
| [[-s]] | silent: من غير شريط تقدم |
| [[-I]] | headers بس (طلب HEAD)، من غير محتوى الملف |
| [[/.git/config]] | ملف إعدادات git. موجود في أي ريبو، فالبوتات بتجرّبه على كل المواقع |
| [[head -1]] | أول سطر بس من الرد: سطر الـ status |

والسطور التلاتة اللي بعده نفس الشكل بمسارات تانية.

---

## ٢. الناتج: محمي ولا لأ

| الطلب | محمي (بـ .htaccess) | مكشوف (من غيره) |
|---|---|---|
| [[/.git/config]] | [[HTTP/1.1 404 Not Found]] | [[HTTP/1.1 200 OK]] |
| [[/.env]] | [[HTTP/1.1 403 Forbidden]] | [[HTTP/1.1 200 OK]] |
| [[/includes/config.php]] | [[HTTP/1.1 403 Forbidden]] | [[HTTP/1.1 200 OK]] |
| [[/uploads/]] | [[HTTP/1.1 403 Forbidden]] | [[HTTP/1.1 200 OK]] |

| الرقم | معناه هنا |
|---|---|
| [[200]] | السيرفر بعت الملف. **مشكلة** في أول ٣ سطور |
| [[403]] | Forbidden: الملف موجود والسيرفر رافض |
| [[404]] | Not Found: السيرفر بيقول مش موجود (حتى لو موجود). ده الأحسن لـ [[.git]]: مبيأكدش وجوده |

### الـ 200 معناها إيه بالظبط؟

من غير [[.htaccess]] طلبت الملفات نفسها من غير [[-I]]:

~~~text curl -s .../.env
DB_PASS=secret
~~~

~~~text curl -s .../.git/HEAD
ref: refs/heads/main
~~~

الباسورد اتقري، و [[.git/HEAD]] رجّع محتواه، يعني فولدر [[.git]] كله متاح، وأدوات زي git-dumper بتنزّل الريبو ملف ملف وتبنيه بكل تاريخه. ومع الحماية نفس الطلب رجّع صفحة الـ 404 بتاعة الموقع ([[custom 404]]).

وفي [[includes/config.php]]: الـ 200 هنا رجّع صفحة فاضية، لأن PHP نفّذ الملف وهو مبيطبعش حاجة. يعني مش مكشوف زي [[.env]]، بس الأحسن 403: لو إعداد PHP باظ في يوم، الملف هيتبعت كنص.

---

## ٣. السطر الأخير: headers الأمان

~~~bash
curl -sI https://example.com | grep -iE "strict-transport|x-content-type"
~~~

| الحتة | معناها |
|---|---|
| [[curl -sI https://example.com]] | headers الصفحة الرئيسية |
| [[grep -i]] | من غير فرق بين الحروف الكبيرة والصغيرة (HTTP/2 بيكتب الأسامي صغيرة، و HTTP/1.1 زي ما اتكتبت) |
| [[-E "a|b"]] | السطر اللي فيه ده أو ده |

~~~text الناتج (محمي)
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
~~~

ومن غير [[.htaccess]] الأمر مطبعش ولا سطر: الـ headers مش موجودة.

---

## الخلاصة

| الطلب | الصح | لو طلع 200 |
|---|---|---|
| [[/.git/config]] | 404 أو 403 | الكود كله بتاريخه متاح: اقفله، وغيّر أي سر اتعمله commit في يوم |
| [[/.env]] | 403 أو 404 | الأسرار اتقرت: اقفله وغيّرها كلها |
| [[/includes/config.php]] | 403 | مش كارثة، بس اقفله |
| [[/uploads/]] | 403 | قايمة الملفات المرفوعة ظاهرة: [[Options -Indexes]] |
| headers | السطرين ظاهرين | [[mod_headers]] مش شغال أو الـ IfModule مش متطبق |

وجرّب على https مش http بس، ومن curl مش المتصفح (المتصفح ممكن يعرض نسخة قديمة من الـ cache).`,
          lines: [
            "فولدر Git: لازم 403 أو 404.",
            "ملف الأسرار: نفس الكلام.",
            "ملف الإعدادات: 403.",
            "فولدر الرفع: مفيش قايمة ملفات.",
            "headers الأمان موجودة في الرد؟"
          ],
          sol: R`في الحالة الآمنة كل الأوامر الأربعة الأولى بترجع [[HTTP/2 403]] أو [[HTTP/2 404]]، والأخير بيطبع [[strict-transport-security: max-age=31536000]] و [[x-content-type-options: nosniff]].

و [[curl -s https://example.com/.git/HEAD]] المفروض يرجع صفحة 404 أو 403 (HTML)، مش [[ref: refs/heads/main]]. جربت سيرفر PHP من غير حماية وفولدر [[.git]] جواه: رجّع [[ref: refs/heads/main]] بالظبط، يعني أي حد يقدر ينزّل الكود كله بأدوات زي git-dumper.

لو ظهر مكشوف: اقفله فورًا ([[RedirectMatch 404 /\.(git|env)]] في .htaccess)، وغيّر كل الأسرار اللي كانت في الريبو. الغلط الشائع: [[/uploads/]] بيرجع 200 وقايمة ملفات: [[Options -Indexes]] مش شغال.`
        },
        {
          cmd: "cron PHP",
          title: "مهمة مجدولة PHP على الاستضافة",
          desc: "من لوحة الاستضافة (Cron Jobs) شغّل السكربت بـ PHP CLI بالمسار الكامل، مش عن طريق رابط. وجوه السكربت شرط [[php_sapi_name()]] بيمنع حد يشغّله من المتصفح. ولو الاستضافة مش بتدي غير cron بـ URL، المفتاح يبقى طويل وعشوائي وفي ملف الإعدادات بره git، مش مكتوب في السكربت.",
          example: R`0 8 * * * /usr/bin/php /home/deploy/domains/example.com/public_html/cron/reminders.php >> /home/deploy/cron.log 2>&1
<?php
// cron/reminders.php
require __DIR__ . '/../../config.php';
if (php_sapi_name() !== 'cli') {
    $key = (string)($_GET['key'] ?? '');
    if (CRON_KEY === '' || !hash_equals(CRON_KEY, $key)) { http_response_code(403); exit('forbidden'); }
}
date_default_timezone_set('Africa/Cairo');
echo "done " . date('Y-m-d H:i') . "\n";`,
          try: "افتح رابط السكربت من المتصفح من غير key: لازم forbidden. وشغّله من SSH بـ [[php cron/reminders.php]]: لازم يشتغل.",
          flag: "script",
          deep: {
            why: "مهام زي التذكيرات والتقارير لازم تشتغل لوحدها. لو السكربت جوه [[public_html]] ومن غير حماية، أي حد يعرف الرابط يشغّله ١٠٠ مرة ويبعت ١٠٠ إيميل لكل عميل.",
            how: R`سطر الـ cron: نفس صيغة crontab. المسار الكامل لـ PHP (اللوحة بتقولك هو إيه، وعلى cPanel ممكن يبقى زي [[/opt/alt/php82/usr/bin/php]] لنسخة معينة)، والمسار الكامل للسكربت، والناتج لملف لوج.

[[php_sapi_name()]]: بترجع [[cli]] لما السكربت شغال من الترمنال أو cron. من المتصفح بترجع حاجة تانية، فهنا بنطلب المفتاح.

[[hash_equals]]: مقارنة بتاخد نفس الوقت مهما كان الفرق، فمحدش يقدر يخمّن المفتاح حرف حرف من سرعة الرد. و [[CRON_KEY === '']] عشان لو المفتاح فاضي في الإعدادات ميبقاش الباب مفتوح.

[[config.php]] فوق [[public_html]] (مش جوه الموقع) وفيه [[CRON_KEY]]، تولّده بـ [[openssl rand -hex 32]].

لو مفيش غير cron بـ URL: [[curl -fsS "https://example.com/cron/reminders.php?key=..." > /dev/null]]. بس المفتاح في الرابط بيتسجل في access log، فالـ CLI أحسن دايمًا.

والمهمة لازم تتحمل إنها تشتغل مرتين: سجّل كل تذكير اتبعت في جدول، ومتبعتش اللي اتسجل.`,
            when: "أي مهمة متكررة على استضافة مشتركة: تذكيرات، وتقارير، وتنضيف جلسات قديمة.",
            mistakes: "في مشروع حقيقي المفتاح السري كان مكتوب جوه ملف الـ cron نفسه ومترفوع على git، يعني أي حد شاف الريبو يقدر يشغّل المهمة؛ الحل تنقله لملف الإعدادات بره git وتغيّره. و [[php]] من غير مسار كامل في cron ياخد نسخة PHP غير نسخة الموقع."
          },
          teach: R`## الأول: سطر cron + سكربت بيحمي نفسه

المثال جزئين: سطر cron بتحطه في لوحة الاستضافة (Cron Jobs) بيشغّل السكربت بـ PHP من سطر الأوامر، وأول السكربت نفسه، اللي بيتأكد إن محدش بيشغّله من المتصفح من غير مفتاح. اتجرّب على أوبونتو 24.04 جوه Docker: PHP 8.3 من سطر الأوامر، و Apache 2.4.58 بـ mod_php للطلبات من «المتصفح» (بـ curl)، والسكربت في [[/var/www/site/cron/reminders.php]] و [[config.php]] في [[/var/www]] (فولدر فوق الموقع، زي ما هيبقى فوق [[public_html]]).

---

## ١. سطر الـ cron

~~~bash
0 8 * * * /usr/bin/php /home/deploy/domains/example.com/public_html/cron/reminders.php >> /home/deploy/cron.log 2>&1
~~~

| الحتة | معناها |
|---|---|
| [[0 8 * * *]] | كل يوم ٨:٠٠ الصبح بتوقيت السيرفر (درس صيغة cron) |
| [[/usr/bin/php]] | PHP نفسه بمسار كامل. على أوبونتو ده اختصار لـ [[/etc/alternatives/php]] |
| المسار الطويل | السكربت بمسار كامل، لأن cron مش بيبدأ من فولدر الموقع |
| [[>> /home/deploy/cron.log 2>&1]] | ضيف الناتج والأخطاء في لوج |

الأهم: السكربت بيتشغّل كـ **ملف** بـ PHP، مش بطلب رابط. فمفيش مفتاح بيعدّي على النت ولا بيتسجل في أي لوج. ولوحة الاستضافة بتقولك مسار PHP عندها (على cPanel ممكن يبقى [[/usr/local/bin/php]] أو مسار لنسخة محددة).

---

## ٢. أول السكربت

~~~bash
<?php
// cron/reminders.php
require __DIR__ . '/../../config.php';
~~~

| الحتة | معناها |
|---|---|
| [[<?php]] | بداية كود PHP |
| [[// ...]] | تعليق، PHP بيتجاهله |
| [[require]] | اقرا الملف ده ونفّذه هنا، ولو مش موجود اقف خالص |
| [[__DIR__]] | الفولدر اللي السكربت نفسه فيه ([[/var/www/site/cron]] في التجربة) |
| [[.]] | لزق نصين في PHP |
| [[/../../config.php]] | اطلع فولدرين ([[..]] = الفولدر اللي فوق): من [[cron]] لـ [[site]] لـ [[www]] |

ليه [[__DIR__]] مش مسار نسبي بس؟ لأن cron بيشغّل من فولدر تاني، والمسار النسبي بيتحسب من المكان اللي cron واقف فيه مش من مكان السكربت. ولو الملف مش في مكانه، جربت:

~~~text الناتج (أوله)
PHP Warning:  require(/var/www/site/cron/../../config.php): Failed to open stream: No such file or directory in /var/www/site/cron/reminders.php on line 3
PHP Fatal error:  Uncaught Error: Failed opening required '/var/www/site/cron/../../config.php' ...
~~~

الرسالة بتقولك المسار اللي دوّر فيه بالظبط، فتعرف محتاج كام [[..]].

---

## ٣. الحارس

~~~bash
if (php_sapi_name() !== 'cli') {
    $key = (string)($_GET['key'] ?? '');
    if (CRON_KEY === '' || !hash_equals(CRON_KEY, $key)) { http_response_code(403); exit('forbidden'); }
}
~~~

### [[php_sapi_name()]]

[[SAPI]] = Server API: PHP شغال إزاي. جربت ملف بيطبعها:

| شغّلته من | طبع |
|---|---|
| الترمنال أو cron ([[php file.php]]) | [[cli]] |
| المتصفح على Apache بـ mod_php | [[apache2handler]] |
| المتصفح على PHP-FPM (أغلب الاستضافات) | [[fpm-fcgi]] (من الـ docs) |

و [[!==]] = «مش بيساوي» (بالنوع كمان). فـ «لو مش cli» يعني «جاي من الويب»: هات المفتاح.

### [[$key = (string)($_GET['key'] ?? '');]]

| الحتة | معناها |
|---|---|
| [[$_GET['key']]] | قيمة [[?key=...]] من الرابط |
| [[?? '']] | لو مش موجودة، خد نص فاضي (بدل ما PHP يطلع warning) |
| [[(string)]] | حوّلها نص. لو حد بعت [[?key[]=x]] هتبقى array، وده بيضمن إنها نص |

### الشرط

| الحتة | معناها |
|---|---|
| [[CRON_KEY === '']] | لو المفتاح في الإعدادات فاضي، ارفض. من غيرها مفتاح فاضي + [[?key=]] فاضي = الباب مفتوح |
| [[hash_equals(CRON_KEY, $key)]] | قارن النصين في وقت ثابت، فمحدش يقدر يعرف كام حرف صح من سرعة الرد |
| [[||]] و [[!]] | «أو» و «مش». الشرط كله: فاضي أو مش مطابق |
| [[http_response_code(403)]] | الـ status يبقى 403 |
| [[exit('forbidden')]] | اطبع forbidden واقف، مفيش سطر بعده يتنفذ |

---

## ٤. آخر سطرين

~~~bash
date_default_timezone_set('Africa/Cairo');
echo "done " . date('Y-m-d H:i') . "\n";
~~~

[[date_default_timezone_set]] بيخلي [[date()]] يحسب بتوقيت القاهرة مهما كان توقيت السيرفر. و [[date('Y-m-d H:i')]] سنة-شهر-يوم ساعة:دقيقة. السطر ده مكان الشغل الحقيقي (التذكيرات)، وبيطبع إنه خلص عشان يتكتب في [[cron.log]].

---

## ٥. التجربة (الـ try)

المفتاح اتعمل بـ [[openssl rand -hex 32]]: ٣٢ byte عشوائي مكتوبين hex = ٦٤ حرف، وحطيته في [[config.php]] كـ [[define("CRON_KEY", "...")]].

| التشغيل | الناتج |
|---|---|
| [[php cron/reminders.php]] (زي cron) | [[done 2026-10-06 15:18]] و exit 0 |
| من الويب من غير key | [[forbidden]] و 403 |
| من الويب بـ [[?key=abc]] | [[forbidden]] و 403 |
| من الويب بالمفتاح الصح | [[done 2026-10-06 15:18]] و 200 |
| [[CRON_KEY]] فاضي و [[?key=]] فاضي | [[forbidden]] و 403 |

لاحظ [[15:18]]: السيرفر كان UTC (الساعة 12:18)، والسكربت طبع بتوقيت القاهرة. ولما شغّلته بالمفتاح من الويب، Apache سجّل الرابط كله في الـ access log:

~~~text other_vhosts_access.log (مقطوع)
"GET /cron/reminders.php?key=4aecdb1129443463c5cb6be2c1ee346c...
~~~

يعني المفتاح بقى مكتوب في ملف لوج. عشان كده الـ CLI أحسن دايمًا، والرابط بالمفتاح للاستضافة اللي مفيهاش غيره بس.

---

## الخلاصة

| الحاجة | ليه |
|---|---|
| cron بيشغّل [[/usr/bin/php file.php]] | مفيش مفتاح على النت، و SAPI = cli |
| [[require __DIR__ . '/../../config.php']] | الإعدادات بره الموقع، والمسار شغال من أي مكان |
| [[php_sapi_name() !== 'cli']] | الويب بس هو اللي بيتسأل على مفتاح |
| [[CRON_KEY === '']] | مفتاح فاضي = مقفول |
| [[hash_equals]] | مقارنة متتخمنش |
| [[date_default_timezone_set]] | الوقت بتوقيتك مش توقيت السيرفر |`,
          lines: [
            "كل يوم ٨ الصبح: شغّل السكربت بـ PHP CLI، والناتج للوج.",
            "بداية ملف PHP.",
            "الإعدادات من فولدر فوق الموقع (فيها CRON_KEY).",
            "لو مش شغال من cron أو الترمنال...",
            "...خد المفتاح من الرابط.",
            "مفتاح فاضي أو غلط: 403 واقف.",
            "قفلة.",
            "التوقيت.",
            "اطبع إنه خلص (بيتكتب في اللوج)."
          ],
          sol: R`من المتصفح من غير key: الصفحة بتطبع [[forbidden]] والـ status [[403]]. ومع [[?key=]] الصح بتشتغل. ومن SSH: [[php cron/reminders.php]] بيطبع [[done 2026-09-30 08:05]] بتوقيت القاهرة. جربت التلات حالات بسيرفر PHP محلي وطلعوا كده.

ده لأن [[php_sapi_name()]] بيرجع [[cli]] من الترمنال و cron، فالسكربت مش محتاج key، ومن الويب بيرجع حاجة تانية زي [[fpm-fcgi]] فبيطلب key.

الأغلاط الشائعة: [[Failed opening required '.../config.php']]: المسار [[/../../config.php]] معمول على إن config بره public_html بمستويين؛ عدّله حسب مكانه. و cron مابيشتغلش: [[/usr/bin/php]] على الاستضافة ممكن يبقى نسخة تانية (cPanel بيدّيك مسار زي [[/usr/local/bin/php]] أو [[ea-php82]]). اقرا [[cron.log]].`
        },
        {
          cmd: ".user.ini",
          title: "إعدادات PHP للجلسات من غير php.ini",
          desc: "على الاستضافة المشتركة مش بتعدّل [[php.ini]]، بس تقدر تحط [[.user.ini]] في فولدر الموقع. السطور دي بتأمّن كوكي الجلسة: JavaScript مش بيقراها، ومبتتبعتش غير على https، و SameSite ضد CSRF، والجلسات في فولدر بتاعك انت.",
          example: R`session.use_strict_mode = 1
session.cookie_httponly = 1
session.cookie_secure = 1
session.cookie_samesite = "Lax"
session.save_path = "/home/deploy/tmp/sessions"`,
          try: "اعمل الفولدر الأول ([[mkdir -p ~/tmp/sessions && chmod 700 ~/tmp/sessions]])، وبعد ٥ دقايق افتح DevTools وشوف كوكي PHPSESSID: HttpOnly و Secure عليهم علامة.",
          flag: "script",
          deep: {
            why: "كوكي الجلسة هو الدخول نفسه. لو JavaScript يقدر يقراها، أي ثغرة XSS بتسرقها. ولو بتتبعت على http، أي حد على نفس الواي فاي ياخدها. والإعدادات الافتراضية على كتير من الاستضافات مش مقفولة.",
            how: R`[[use_strict_mode]]: PHP ميقبلش session id هو اللي معملهوش (ضد session fixation). [[cookie_httponly]]: [[document.cookie]] مش شايفها. [[cookie_secure]]: https بس. [[cookie_samesite = "Lax"]]: الكوكي مبتتبعتش مع طلبات POST جاية من مواقع تانية.

[[save_path]]: الافتراضي فولدر [[/tmp]] مشترك، وتنضيف الجلسات فيه ماشي بإعدادات حد تاني. فولدر بتاعك بصلاحيات 700، ولازم يكون موجود وإلا الجلسات تفشل. ولو الفولدر ده مش بيتنضف لوحده، ضيف cron يمسح القديم.

[[.user.ini]] بيشتغل مع PHP-FPM و CGI (أغلب الاستضافات النهاردة). مع mod_php القديم مش بيتقري، وهناك بتكتب [[php_value]] في .htaccess. و PHP بيقراه كل ٥ دقايق ([[user_ini.cache_ttl]])، فالتغيير مش فوري. تتأكد بـ [[ini_get('session.cookie_secure')]] في صفحة تجربة، وامسحها بعدها.`,
            when: "أي موقع PHP فيه login على استضافة مشتركة.",
            mistakes: "في مشروع حقيقي مسار الجلسات كان مكتوب بـ [[session_save_path()]] وفيه اسم حساب الاستضافة، ومتكرر في عشرات الملفات؛ مكانه سطر واحد هنا. و [[cookie_secure]] وانت لسه بتجرّب على http فالدخول ميشتغلش. وتعدّل وتختبر فورًا وتفتكر إنه مشتغلش (استنى الـ cache)."
          },
          teach: R`## الأول: [[php.ini]] صغير لفولدر واحد

[[php.ini]] ملف إعدادات PHP للسيرفر كله، ومش في إيدك على الاستضافة المشتركة. بس PHP بيدوّر كمان على ملف اسمه [[.user.ini]] في فولدر الصفحة اللي بتتفتح (والفولدرات اللي فوقه لحد أول الموقع)، ويطبّق اللي فيه. المثال ٥ سطور كلهم عن كوكي الجلسة ([[PHPSESSID]]): الكوكي اللي بيقول للسيرفر «ده نفس اليوزر اللي عمل login».

اتجرّب على أوبونتو 24.04 جوه Docker: Apache 2.4.58 و PHP 8.3 بـ PHP-FPM (زي أغلب الاستضافات)، وصفحة فيها [[session_start()]] بتطبع [[php_sapi_name()]] و [[ini_get(...)]].

---

## ١. صيغة السطر

[[اسم.الإعداد = القيمة]]: نفس صيغة [[php.ini]]. [[1]] = شغّال، و [[0]] = مقفول، والنصوص بين علامات تنصيص.

---

## ٢. السطور الخمسة

| السطر | معناه |
|---|---|
| [[session.use_strict_mode = 1]] | لو المتصفح بعت session id السيرفر معملهوش، ارفضه واعمل واحد جديد. ده بيمنع session fixation: حد يدّيك رابط فيه id هو عارفه، وبعد ما تعمل login يدخل بيه |
| [[session.cookie_httponly = 1]] | JavaScript مش شايف الكوكي ([[document.cookie]] مبيرجّعهاش)، فثغرة XSS متقدرش تسرقها |
| [[session.cookie_secure = 1]] | الكوكي متتبعتش غير على https، فمحدش على نفس الواي فاي يشوفها |
| [[session.cookie_samesite = "Lax"]] | الكوكي متتبعتش مع طلب POST جاي من موقع تاني (ضد CSRF)، بس بتتبعت لو حد دخل من لينك عادي |
| [[session.save_path = "..."]] | ملفات الجلسات تتحفظ في الفولدر ده بدل [[/tmp]] المشترك مع كل اللي على السيرفر |

---

## ٣. التجربة: قبل وبعد

[[Set-Cookie]] header بيبعته السيرفر عشان المتصفح يحفظ الكوكي. من غير [[.user.ini]]:

~~~text الناتج
Set-Cookie: PHPSESSID=8onpco2amknfp6fioad8e0o7k6; path=/
fpm-fcgi  /var/lib/php/sessions
~~~

السطر التاني من الصفحة: SAPI = [[fpm-fcgi]]، و [[httponly]] فاضي (مقفول)، والجلسات في المكان الافتراضي. وبعد ما حطيت الملف:

~~~text الناتج
Set-Cookie: PHPSESSID=s6lrmic6n6ei1evjdhgh4bgq47; path=/; secure; HttpOnly; SameSite=Lax
fpm-fcgi 1 /home/deploy/tmp/sessions
~~~

[[secure]] و [[HttpOnly]] و [[SameSite=Lax]] اتضافوا للكوكي، و [[ini_get]] بقى [[1]] والمسار الجديد. ده نفس اللي هتشوفه في DevTools ← Application ← Cookies.

---

## ٤. ليه مش بيتطبق على طول أحيانًا: [[user_ini.cache_ttl]]

~~~text php -r 'echo ini_get("user_ini.cache_ttl");'
300
~~~

كل عملية PHP-FPM بتقرا [[.user.ini]] وتحفظه ٣٠٠ ثانية (٥ دقايق) قبل ما تبص عليه تاني. ومع FPM فيه كذا عملية شغالين مع بعض، كل واحدة ليها نسختها. ده اتشاف في التجربة: غيّرت [[save_path]] لفولدر تاني وبعدين رجّعته، و ٦ طلبات ورا بعض طلّعوا:

~~~text الناتج
fpm-fcgi 1 /home/deploy/tmp/sessions
fpm-fcgi 1 /home/deploy/tmp/nope
fpm-fcgi 1 /home/deploy/tmp/sessions
fpm-fcgi 1 /home/deploy/tmp/nope
~~~

نص العمليات لسه شايلة الإعداد القديم. فبعد أي تعديل، استنى ٥ دقايق قبل ما تحكم.

---

## ٥. فولدر الجلسات لازم يبقى موجود ويتكتب فيه

الـ try بيعمله الأول:

~~~bash
mkdir -p ~/tmp/sessions && chmod 700 ~/tmp/sessions
~~~

[[700]] = صاحبه بس يدخل ويقرا ويكتب. على الاستضافة PHP بيشتغل بيوزرك، فده كفاية. في التجربة PHP كان شغال بيوزر تاني ([[www-data]]) ومقدرش يوصل لفولدر جوه home اليوزر:

~~~text error.log (مختصر)
PHP Warning:  session_start(): open(/home/deploy/tmp/sessions/sess_8d5n1jctkuan7pdjfuo2qlrjs6, O_RDWR) failed: Permission denied
~~~

الصفحة نفسها اتعرضت عادي، بس الجلسة متحفظتش: يعني الـ login هيقع مع كل صفحة. بعد ما صلّحت الصلاحيات، الفولدر بقى فيه ملفات زي [[sess_2fougmi1md68tlkfg18ucqa3aa]]، ملف لكل جلسة باسم الـ id بتاعها.

---

## ٦. مش كل PHP بيقرا [[.user.ini]]

| PHP شغال إزاي ([[php_sapi_name()]]) | بيقرا [[.user.ini]]؟ |
|---|---|
| [[fpm-fcgi]] (PHP-FPM) | أيوه (اتجرّب) |
| [[cgi-fcgi]] | أيوه (من الـ docs) |
| [[apache2handler]] (mod_php) | لأ، وهنا بتكتب [[php_value]] و [[php_flag]] في [[.htaccess]] |
| [[cli-server]] ([[php -S]] للتجربة على جهازك) | لأ: جربته والكوكي طلعت من غير أي حاجة من دول |

---

## الخلاصة

| عايز | السطر |
|---|---|
| id مزوّر يترفض | [[use_strict_mode = 1]] |
| JavaScript ميشوفش الكوكي | [[cookie_httponly = 1]] |
| https بس | [[cookie_secure = 1]] (وعلى http الـ login مش هيشتغل) |
| ضد CSRF | [[cookie_samesite = "Lax"]] |
| جلساتك في فولدرك | [[save_path]] لفولدر موجود بصلاحية 700 |

وبعد أي تعديل استنى ٥ دقايق، واتأكد من [[Set-Cookie]] أو DevTools، مش من إنك عدّلت الملف.`,
          lines: [
            "متقبلش session id مش انت اللي عامله.",
            "JavaScript مش شايف الكوكي.",
            "https بس.",
            "متتبعتش مع POST من مواقع تانية.",
            "الجلسات في فولدر بتاعك (لازم يكون موجود)."
          ],
          sol: R`بعد حوالي ٥ دقايق (PHP بيقرا [[.user.ini]] كل [[user_ini.cache_ttl]] = 300 ثانية)، في DevTools › Application › Cookies، كوكي [[PHPSESSID]] عليه علامة في [[HttpOnly]] و [[Secure]]، و [[SameSite]] مكتوب [[Lax]].

للتأكد من غير DevTools: صفحة فيها [[<?php echo ini_get('session.cookie_httponly'), ini_get('session.save_path');]] بتطبع [[1]] والمسار بتاعك. و [[ls ~/tmp/sessions]] بعد ما تفتح الموقع بيوري ملفات [[sess_...]].

جربتها على Apache و PHP-FPM (أوبونتو 24.04 جوه Docker) مش على استضافة حقيقية: الكوكي طلع [[secure; HttpOnly; SameSite=Lax]]، ومع [[php -S]] أو mod_php الملف اتجاهل. الأغلاط الشائعة: مفيش أي تغيير بعد ساعة: الاستضافة شغالة بـ mod_php مش FPM/CGI، و [[.user.ini]] مابيتقريش أصلًا؛ جرّب [[php_value]] في .htaccess. و [[session_start(): open(...) failed: No such file]]: الفولدر مش موجود أو المسار فيه اسم يوزر غلط، والجلسات كلها بتقع.`
        },
        {
          cmd: "موقع ثابت كبير: tar على ssh",
          title: "الموقع عدّى حد GitHub Pages: الكود في git، والملفات الكبيرة برّه، والرفع بـ tar على ssh من غير rsync",
          learn: R`تقيس قبل ما تقرر (حجم، وعدد ملفات، وهل الضغط هيفرق)، وتعمل مفتاح SSH للنشر بس، وترفع الكود في فولدر جانبي وتبدّله فرفع اتقطع ميبوّظش الموقع، وترفع الملفات الجديدة بس بـ [[comm -13]]، وتظبط الكاش في [[.htaccess]]، وتخلي GitHub Actions ينشر بعد ما الفحص ينجح.`,
          out: R`[[deploy-code.sh]] بيطبع [[deployed: <h1>Words v3]]، ورفع مقطوع بيقف بـ [[exit=2]] والموقع لسه على النسخة اللي قبله، و [[audio-sync.sh]] تاني مرة بيقول [[nothing to upload]]، و [[curl -sI]] بيرجّع [[no-cache]] لـ [[sw.js]] و [[immutable]] للملف اللي اسمه فيه بصمة.`,
          desc: R`موقع ثابت (HTML و JS) شغّال على GitHub Pages، وكل شوية بيزيد فيه ملفات صوت. لحد ما الحجم قرّب من حد Pages (الموقع المنشور مايعدّيش ١ جيجا)، والريبو نفسه بقى تقيل لأن كل ملف صوت اتعمله commit بيفضل في التاريخ للأبد. القرار: الموقع يروح استضافة مشتركة (Apache و SSH من غير root)، و git يفضل للكود والفحوصات بس.
الطريقة بالترتيب:
1. قيس: [[du -sm]] و [[find | wc -l]] و [[ffprobe]] (الصوت أصلًا mono و 48 kbps؟ يبقى الضغط هيوفّر قليل).
2. مفتاح SSH للنشر بس: العام في لوحة الاستضافة، والسري في GitHub Secrets بس.
3. Git Bash مفيهوش [[rsync]]، فالرفع بـ [[tar czf - ... | ssh ... "tar xzf -"]].
4. الكود يتفك في فولدر جانبي برّه [[public_html]]، وبعدين يتبدّل، فلو الرفع اتقطع الموقع ميتلمسش.
5. الصوت: لستة السيرفر ولستتك، و [[comm -13]] يطلّع الجديد بس، و [[tar -T -]] يرفعه.
6. [[.htaccess]]: تحويل لـ HTTPS، و [[no-cache]] لـ [[index.html]] و [[sw.js]]، وكاش سنة للملفات اللي اسمها فيه بصمة.`,
          example: R`du -sm audio/words audio/slow && find audio -type f | wc -l
ffprobe -v error -show_entries format=bit_rate,duration:stream=sample_rate,channels -of csv=p=0 audio/words/w0001.mp3
which rsync
ssh-keygen -t ed25519 -N "" -C "site-deploy" -f ./deploy -q && cat deploy.pub
ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes -o BatchMode=yes u123@203.0.113.20 'hostname'
tar czf - .htaccess index.html sw.js css js | ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes -o BatchMode=yes u123@203.0.113.20 'set -e; cd domains/shop.example; rm -rf .upload && mkdir .upload; tar xzf - -C .upload; echo unpacked'
ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes u123@203.0.113.20 'cd domains/shop.example/public_html && find audio -type f | LC_ALL=C sort' > have.txt
find audio -type f | LC_ALL=C sort > want.txt
LC_ALL=C comm -13 have.txt want.txt > new.txt && wc -l < new.txt
tar czf - -T new.txt | ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes u123@203.0.113.20 'cd domains/shop.example/public_html && tar xzf -'
curl -s -o /dev/null -D - https://shop.example/sw.js | grep -i "^cache-control"`,
          lines: [
            R`القياس الأول: [[du -sm]] حجم كل فولدر بالميجا (مقرّب لفوق)، و [[find audio -type f | wc -l]] عدد الملفات. العدد مهم زي الحجم: آلاف الملفات الصغيرة بتبطّأ أي رفع ملف ملف.`,
            R`[[ffprobe]] بيقرا ملف صوت ويطبع اللي طلبته بس: [[-v error]] من غير كلام زيادة، و [[-show_entries]] الحقول دي، و [[-of csv=p=0]] قيم بفواصل من غير أسامي. الناتج سطرين: [[44100,1]] (sample rate وعدد القنوات) و [[1.500000,50522]] (المدة والـ bit rate).`,
            R`هل [[rsync]] موجود؟ في Git Bash بيقول [[which: no rsync in (...)]]، فالأداة المتاحة [[tar]] و [[ssh]].`,
            R`مفتاح للنشر بس: [[-t ed25519]] النوع، و [[-N ""]] من غير passphrase (عشان GitHub Actions يستخدمه من غير ما حد يكتب)، و [[-C]] تعليق يقولك ده بتاع إيه، و [[-f ./deploy]] الملفين [[deploy]] (السري) و [[deploy.pub]] (العام)، و [[-q]] من غير الرسمة. العام بس هو اللي يتلزق في لوحة الاستضافة.`,
            R`تجربة الدخول بالمفتاح ده بالذات: [[-p 2222]] بورت SSH عند الاستضافة، و [[-i ./deploy]] المفتاح، و [[IdentitiesOnly=yes]] متجرّبش مفاتيح تانية من [[~/.ssh]]، و [[BatchMode=yes]] لو المفتاح مرفوض افشل على طول بدل ما تسأل عن باسورد.`,
            R`رفع الكود: [[tar czf -]] بيعمل أرشيف مضغوط على الـ stdout، والـ pipe بيبعته جوه ssh، وعلى السيرفر [[tar xzf - -C .upload]] بيفكه في فولدر جانبي برّه [[public_html]]. [[set -e]] = أي أمر يفشل يوقف الباقي. (السكربت الكامل اللي بيبدّل الفولدرات في الشرح.)`,
            R`لستة ملفات الصوت اللي على السيرفر، مترتبة بـ [[LC_ALL=C sort]] (ترتيب البايتات، نفسه على أي جهاز)، ومتحفوظة في [[have.txt]] عندك.`,
            R`نفس اللستة من جهازك، بنفس الترتيب بالظبط، في [[want.txt]].`,
            R`[[comm]] بيقارن لستتين مترتبين ويطلّع ٣ عواميد: اللي في الأول بس، واللي في التاني بس، واللي في الاتنين. [[-13]] = اخفي العمود ١ و ٣، فيفضل «عندي ومش على السيرفر». و [[wc -l]] عددهم.`,
            R`[[tar -T new.txt]] بياخد أسامي الملفات من الملف ده (سطر لكل ملف، والمسافة جوه الاسم عادي)، فبيترفع الجديد بس في stream واحد.`,
            R`على الموقع الحقيقي: [[-D -]] بيطبع الـ headers، و [[grep]] يطلّع [[Cache-Control]] بس. لـ [[sw.js]] لازم [[no-cache]].`,
          ],
          try: R`ابني المعمل اللي في الشرح: container [[alpine:3.20]] فيه [[openssh]] (اليوزر [[u123]] والبورت منشور على [[127.0.0.1:2222]])، ومفتاح نشر في فولدر المعمل مش في [[~/.ssh]] (ومعاه [[-o UserKnownHostsFile=./known]])، وموقع صغير فيه ١٨٠ ملف صوت بـ [[ffmpeg -f lavfi -i sine=...]] وواحد اسمه فيه مسافة. ارفع الكود بالسكربت، واقطع رفع في النص بـ [[head -c 200]] وتأكد إن الموقع متلمسش، وزوّد ملفين صوت وشوف [[comm -13]] بيطلّعهم هما بس.`,
          teach: R`## العَرَض

موقع ثابت على GitHub Pages: [[index.html]] و [[css]] و [[js]] و [[sw.js]] (service worker)، وفولدر [[audio]] بيكبر كل أسبوع. حاجتين حصلوا مع بعض:

- الموقع المنشور قرّب من حد Pages: **الموقع المنشور مايعدّيش ١ جيجا**، والريبو المستحسن يفضل تحت ١ جيجا (من وثائق GitHub Pages).
- [[git clone]] بقى بياخد وقت، لأن أي ملف صوت اتعمله commit مرة بيفضل في التاريخ حتى لو اتمسح بعدين.

قبل ما تختار حل، **قيس**.

---

## المعمل

كل اللي تحت اتشغّل على ويندوز من Git Bash، والسيرفر container [[alpine:3.20]] فيه [[openssh]] ويوزر [[u123]] من غير root (زي الاستضافة المشتركة)، والبورت [[65002]] جوه منشور على [[127.0.0.1:2222]]. في الأمثلة هتلاقي [[u123@203.0.113.20]] مكان [[u123@127.0.0.1]]. والموقع مخترع: [[shop.example]].

~~~bash
ssh-keygen -t ed25519 -N "" -C "site-deploy" -f ./deploy -q
docker run -d --name lab-host -p 127.0.0.1:2222:65002 lab-host
MSYS_NO_PATHCONV=1 docker exec -i lab-host sh -c 'cat >> /home/u123/.ssh/authorized_keys && chown u123 /home/u123/.ssh/authorized_keys && chmod 600 /home/u123/.ssh/authorized_keys' < deploy.pub
~~~

السطر التالت بيعمل اللي لوحة الاستضافة بتعمله لما تلزق المفتاح العام: بيزوّده في [[~/.ssh/authorized_keys]]. ([[MSYS_NO_PATHCONV=1]] عشان Git Bash ميحوّلش [[/home/...]] لمسار ويندوز، درس «Git Bash و سويتشات ويندوز» في تاب bash.)

---

## ١. القياس

~~~bash
find audio -type f | wc -l
du -sm audio/words audio/slow
ffprobe -v error -show_entries format=bit_rate,duration:stream=sample_rate,channels -of csv=p=0 audio/words/w0001.mp3
~~~

~~~text الناتج
181
2	audio/words
1	audio/slow
44100,1
1.500000,50522
~~~

- [[du -sm]]: [[-s]] رقم واحد للفولدر كله، و [[-m]] بالميجا **مقرّب لفوق** (فولدر فيه ٣٠٠ كيلو بيطلع [[1]]). على آلاف الملفات [[du]] بياخد وقت لأنه بيعدّي عليهم واحد واحد.
- [[ffprobe]]: السطر الأول من [[stream]] (القناة: [[44100]] هرتز و [[1]] قناة يعني mono)، والتاني من [[format]] (الملف كله: [[1.5]] ثانية و [[50522]] bit/s يعني حوالي 48 kbps).

**هل الضغط يحل المشكلة؟** جرّب على ملف واحد قبل ما تفكر:

~~~bash
ffmpeg -v error -y -i audio/words/w0001.mp3 -ac 1 -b:a 32k /tmp/w32.mp3
wc -c audio/words/w0001.mp3 /tmp/w32.mp3
awk -v a=9473 -v b=6391 'BEGIN{printf "saved %d%%\n", 100-100*b/a}'
~~~

~~~text الناتج
 9473 audio/words/w0001.mp3
 6391 /tmp/w32.mp3
saved 32%
~~~

الصوت أصلًا mono وبـ bit rate قليل، فالضغط وفّر الثلث بس، وبجودة أقل. يعني الموقع هيوصل للحد تاني بعد شوية. **الحل مش الضغط، الحل المكان.** (ملاحظة: [[bc]] مش موجود في Git Bash، فالحساب بـ [[awk]].)

---

## ٢. القرار

| الحاجة | تروح فين | ليه |
|---|---|---|
| الكود والفحوصات ([[html]] و [[js]] و [[css]] و [[tools]]) | git و GitHub | التاريخ والـ PR والفحص في Actions |
| ملفات الصوت | برّه git خالص، على الاستضافة بس | ملف كبير في التاريخ بيفضل يتقّل الريبو للأبد |
| النشر | سكربت بـ [[tar]] على [[ssh]] | شغّال من Git Bash ومن Actions |

ولو الصوت اتعمله commit قبل كده: [[git rm -r --cached audio]] و [[audio/]] في [[.gitignore]] بيوقفوا الزيادة، بس التاريخ القديم بيفضل تقيل لحد ما تنضّفه (درس تنضيف التاريخ في تاب git).

---

## ٣. مفتاح للنشر بس

~~~bash
ssh-keygen -t ed25519 -N "" -C "site-deploy" -f ./deploy -q
cat deploy.pub
ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes -o BatchMode=yes u123@203.0.113.20 'hostname; pwd'
~~~

~~~text الناتج
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIBN4... site-deploy
9e8e59e51b63
/home/u123
~~~

- مفتاح **منفصل** للنشر، مش مفتاحك الشخصي: لو اتسرّب من GitHub تمسحه من اللوحة لوحده، ومفاتيحك التانية متتأثرش.
- [[deploy.pub]] (العام) بس اللي يتلزق في لوحة الاستضافة (قسم SSH Keys). [[deploy]] (السري) ميتبعتش لحد، ومكانه الوحيد برّه جهازك هو GitHub Secrets.
- [[BatchMode=yes]]: لو المفتاح مرفوض، الأمر بيفشل على طول بـ [[Permission denied (publickey)]] بدل ما يقف يستنى باسورد، وده اللي عايزه في سكربت.

---

## ٤. Git Bash مفيهوش rsync

~~~text which rsync
which: no rsync in (/c/Users/me/bin:/usr/local/bin:/usr/bin:/bin:...)
~~~

[[rsync]] هو الأداة المعتادة للمزامنة، بس مش جاي مع Git for Windows. بدل ما تسطّب حاجة، [[tar]] و [[ssh]] موجودين في كل مكان، والفكرة:

~~~text
جهازك                                 السيرفر
tar czf - ملفات  ──(stdout)──► ssh ──(stdin)──► tar xzf -
~~~

[[-]] مكان اسم الملف = الـ stdout عند [[c]] (create)، والـ stdin عند [[x]] (extract). الملفات كلها بتعدّي في stream واحد، فـ ١٨٠ ملف صغير مبياخدوش ١٨٠ اتصال.

---

## ٥. الكود: فك في فولدر جانبي، وبعدين بدّل

لو فكيت الأرشيف **جوه** [[public_html]] على طول والرفع اتقطع، الزوار هيشوفوا ملفات نصها جديد ونصها قديم، أو ملف مقطوع. ده اللي حصل في المعمل لما الـ stream اتقطع بعد ٦٠ ألف بايت:

~~~text tar czf - big.html | head -c 60000 | (cd live && tar xzf -)
gzip: stdin: unexpected end of file
tar: Unexpected EOF in archive
tar: Unexpected EOF in archive
tar: Error is not recoverable: exiting now
~~~

و [[wc -c live/big.html]] طلّع [[78336]] من [[270177]] بايت: **نص ملف اتكتب فوق الملف الحي.**

السكربت الصح بيفك في [[.upload]] جنب [[public_html]] (مش جواه، عشان محدش يفتحه من المتصفح)، وبعدين ينقل كل حاجة مكانها، و [[index.html]] آخر واحد:

~~~bash deploy-code.sh
#!/usr/bin/env bash
set -euo pipefail
OPTS=(-p 2222 -i ./deploy -o IdentitiesOnly=yes -o BatchMode=yes)
tar czf - .htaccess index.html sw.js css js | ssh "$__{OPTS[@]}" u123@203.0.113.20 'set -e
cd domains/shop.example
rm -rf .upload .old && mkdir .upload .old
tar xzf - -C .upload
cd public_html
for f in css js sw.js .htaccess index.html; do
  if [ -e "$f" ]; then mv "$f" ../.old/; fi
  mv "../.upload/$f" .
done
echo "deployed: $(grep -o "<h1>[^<]*" index.html)"'
~~~

~~~text bash deploy-code.sh
deployed: <h1>Words v3
~~~

| الحتة | ليه |
|---|---|
| [[set -euo pipefail]] (عندك) | لو [[tar]] أو [[ssh]] فشل السكربت يقف ويرجع كود غير صفر |
| [[OPTS=(...)]] و [[$__{OPTS[@]}]] | array، فكل خيار بيوصل كلمة لوحده حتى لو فيه مسافة |
| [[' ... ']] حوالين سكربت السيرفر | علامات مفردة: [[$f]] و [[$(grep ...)]] بيتفكّوا **على السيرفر** مش عندك |
| [[set -e]] (على السيرفر) | لو [[tar xzf]] فشل، الـ [[for]] متتنفذش، والموقع متلمسش |
| [[mv]] | على نفس الديسك بيغيّر الاسم بس، فبيخلص في لحظة |
| [[.old]] | النسخة اللي قبلها، للرجوع |
| [[index.html]] آخر واحد | الصفحة الجديدة مبتظهرش غير لما الـ [[css]] و [[js]] بتوعها يبقوا موجودين |

**التجربة اللي تثبت إنه آمن:** نفس سكربت السيرفر، والأرشيف مقطوع بـ [[head -c 200]]:

~~~text tar czf - ... | head -c 200 | ssh ... 'set -e; ...'
gzip: unexpected end of file
tar: Child returned status 1
tar: Error is not recoverable: exiting now
exit=2
~~~

وبعدها [[grep -o "<h1>[^<]*" public_html/index.html]] لسه بيقول [[<h1>Words v3]]: الموقع متلمسش.

**والرجوع** لو النسخة الجديدة فيها مشكلة: نفس الـ [[for]] بالعكس من [[.old]]. (الاتنين بيتكتبوا في سكربت، والرجوع يتشغّل لوحده **بس** لما تحتاجه، متحطوش في نفس الرسالة جنب أوامر الفحص فيتنسخ معاها.)

---

## ٦. الصوت: ارفع الجديد بس

الكود صغير فبيترفع كله كل مرة. الصوت آلاف الملفات، فبنرفع اللي ناقص بس:

~~~bash
ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes u123@203.0.113.20 'cd domains/shop.example/public_html && find audio -type f | LC_ALL=C sort' > have.txt
find audio -type f | LC_ALL=C sort > want.txt
LC_ALL=C comm -13 have.txt want.txt | tee new.txt
tar czf - -T new.txt | ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes u123@203.0.113.20 'cd domains/shop.example/public_html && tar xzvf -'
~~~

~~~text الناتج (بعد ما زوّدت ٣ ملفات عندك)
audio/slow/good night.mp3
audio/words/Zebra.mp3
audio/words/apple.mp3
audio/slow/good night.mp3
audio/words/Zebra.mp3
audio/words/apple.mp3
~~~

أول ٣ سطور من [[tee]] (اللستة)، والتلاتة اللي بعدهم من [[tar xzvf]] على السيرفر ([[v]] = اطبع كل ملف بيتفك). و [[find audio -type f | wc -l]] على السيرفر بقى [[184]] بدل [[181]].

[[comm]] بيطلّع ٣ عواميد، والأرقام بتخفي:

~~~text comm have want   (have: a b d   want: a c d e)
		a.mp3          ← العمود ٣: في الاتنين
b.mp3                  ← العمود ١: على السيرفر بس
	c.mp3              ← العمود ٢: عندك بس
		d.mp3
	e.mp3
~~~

| الأمر | بيطلّع | استخدامه هنا |
|---|---|---|
| [[comm -13 have want]] | عندك بس | اللي لازم يترفع |
| [[comm -23 have want]] | على السيرفر بس | اتمسح عندك، تقرر تمسحه هناك ولا لأ |
| [[comm -12 have want]] | في الاتنين | الموجود |

و [[tar -T new.txt]] بياخد الأسامي سطر سطر، فـ [[good night.mp3]] بالمسافة عدّى عادي. (اسم فيه سطر جديد هو اللي بيكسرها، وده نادر جدًا في ملفات موقع.)

**ملاحظة:** المقارنة بالاسم بس. ملف اتغيّر محتواه بنفس الاسم مش هيترفع. عشان كده أسامي ملفات الصوت ثابتة (ملف جديد = اسم جديد)، ولو لازم تقارن المحتوى: [[md5sum]] على الناحيتين بدل [[find]].

---

## ٧. فخ: الترتيب لازم يبقى واحد على الناحيتين

[[comm]] بيمشي على اللستتين مع بعض، فلو الترتيب مختلف بيطلّع نتيجة غلط. جرّبت لستة السيرفر بـ [[LC_ALL=C sort]] ولستتي بـ [[sort -f]] (من غير فرق كبير وصغير)، والصح إن مفيش ولا ملف جديد:

~~~text comm -13 have2.txt want-f.txt
comm: file 2 is not in sorted order
audio/words/Zebra.mp3
comm: input is not in sorted order
~~~

[[Zebra.mp3]] موجود على السيرفر، و [[comm]] قال إنه جديد. ولو الغلط بالعكس كان ممكن **ميرفعش** ملف ناقص. الترتيب بيعتمد على الـ locale: [[C]] بيرتّب بالبايت (الكبير قبل الصغير)، و [[en_US.UTF-8]] على سيرفر تاني ممكن يرتّب [[apple]] قبل [[Zebra]]. عشان كده [[LC_ALL=C]] على [[sort]] الناحيتين وعلى [[comm]] نفسه. والتحذير [[is not in sorted order]] معناه: وقف، النتيجة مش مضمونة.

---

## ٨. .htaccess: HTTPS والكاش

الاستضافة Apache، والمكان الوحيد اللي تتحكم فيه هو [[.htaccess]] جنب [[index.html]]:

~~~apache .htaccess
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [R=301,L]

<IfModule mod_headers.c>
  <FilesMatch "^(index\.html|sw\.js)$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
  <FilesMatch "\.[0-9a-f]{6,}\.(css|js)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  <FilesMatch "\.mp3$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>
~~~

اتجرّب على [[httpd:2.4-alpine]] في Docker (مع [[mod_rewrite]] و [[mod_headers]] و [[AllowOverride All]]):

~~~text curl -sI http://127.0.0.1:8088/sw.js
HTTP/1.1 301 Moved Permanently
Location: https://127.0.0.1:8088/sw.js
~~~

~~~text curl -s -o /dev/null -D - -H "X-Forwarded-Proto: https" <url> | grep -i ^cache-control
/                            Cache-Control: no-cache
/index.html                  Cache-Control: no-cache
/sw.js                       Cache-Control: no-cache
/css/app.3f9a1c.css          Cache-Control: public, max-age=31536000, immutable
/js/app.8b21d0.js            Cache-Control: public, max-age=31536000, immutable
/audio/words/w0001.mp3       Cache-Control: public, max-age=2592000
~~~

| السطر | معناه |
|---|---|
| [[RewriteCond %{HTTPS} off]] و [[X-Forwarded-Proto]] | حوّل لـ https لو الطلب مش https، وكمان مش جاي من proxy قدام السيرفر قال إنه https (من غير السطر التاني، استضافة فيها proxy بتعمل redirect loop) |
| [[no-cache]] لـ [[index.html]] و [[sw.js]] | المتصفح يسأل السيرفر كل مرة «اتغيّر؟». لو [[sw.js]] اتكاش، الزوار هيفضلوا على النسخة القديمة من الموقع كله |
| [[immutable]] سنة للملفات اللي اسمها فيه بصمة | [[app.3f9a1c.css]] عمره ما هيتغيّر؛ أي تعديل = اسم جديد في [[index.html]] |
| شهر للـ [[mp3]] | الاسم ثابت والمحتوى مش بيتغيّر |
| [[/]] أخد [[no-cache]] | Apache بيطلب [[index.html]] من جوه ([[DirectoryIndex]])، فالـ [[FilesMatch]] اشتغل عليه |

السطر [[-H "X-Forwarded-Proto: https"]] في التجربة عشان المعمل مفيهوش شهادة، فمن غيره كل طلب بيرجع 301.

---

## ٩. أوتوماتيك: GitHub Actions بعد ما الفحص ينجح

~~~yaml .github/workflows/deploy-hosting.yml
name: deploy-hosting
on:
  workflow_run:
    workflows: [check]
    types: [completed]
    branches: [main]
concurrency: deploy-hosting
jobs:
  deploy:
    if: github.event.workflow_run.conclusion == 'success'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          ref: $__{{ github.event.workflow_run.head_sha }}
      - name: secrets present?
        id: s
        env:
          KEY: $__{{ secrets.HOSTING_KEY }}
        run: |
          if [ -z "$KEY" ]; then
            echo "::notice::HOSTING_KEY not set yet, skipping deploy"
            echo "ready=no" >> "$GITHUB_OUTPUT"
          else
            echo "ready=yes" >> "$GITHUB_OUTPUT"
          fi
      - name: upload
        if: steps.s.outputs.ready == 'yes'
        env:
          KEY: $__{{ secrets.HOSTING_KEY }}
          KNOWN: $__{{ secrets.HOSTING_KNOWN_HOSTS }}
        run: |
          install -m 700 -d ~/.ssh
          printf '%s\n' "$KEY" > ~/.ssh/deploy && chmod 600 ~/.ssh/deploy
          printf '%s\n' "$KNOWN" > ~/.ssh/known_hosts
          bash tools/deploy-code.sh
~~~

| الحتة | ليه |
|---|---|
| [[workflow_run]] على [[check]] و [[completed]] | النشر يستنى الفحص يخلص. [[completed]] بييجي في النجاح والفشل، فـ... |
| [[if: ...conclusion == 'success']] | ...الشرط ده اللي بيمنع النشر لو الفحص وقع |
| [[ref: ...head_sha]] | ينشر نفس الـ commit اللي اتفحص بالظبط، مش آخر حاجة على [[main]] |
| [[concurrency]] | نشرتين مبيشتغلوش مع بعض |
| خطوة [[secrets present?]] | لو المفتاح لسه متحطّش، الـ job يعدّي بـ notice بدل ما يقع أحمر على كل push |
| [[HOSTING_KNOWN_HOSTS]] | بصمة السيرفر من [[ssh-keyscan -p 2222 <host>]] اتعملت مرة من جهازك واتراجعت، عشان Actions ميقبلش أي سيرفر بيرد |

> الـ workflow ده مكتوب من وثائق GitHub Actions ([[workflow_run]] و [[GITHUB_OUTPUT]]) واتفحص بـ [[actionlint]] (في Docker: [[rhysd/actionlint]]، خرج بـ 0 من غير ملاحظات)، بس متشغّلش فعلًا: محتاج ريبو حقيقي على GitHub واستضافة. السكربت اللي بيناديه هو [[deploy-code.sh]] اللي اتجرّب فوق.

---

## ١٠. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تضغط الصوت وتفضل على Pages | وفّر ٣٢٪ بس في القياس، وبجودة أقل، والحد هيتعدّى تاني |
| Git LFS للصوت | الملفات برضه بتعدّي على GitHub وليها حد مساحة وباندويدث، و Pages مبيقدّمش ملفات LFS كملفات عادية |
| تسطّب [[rsync]] على ويندوز | ممكن (مع WSL أو MSYS2)، بس كل جهاز وكل runner لازم يتظبط، و [[tar]] موجود في كل حتة |
| [[scp -r]] للفولدر كله | بيرفع كل حاجة كل مرة، ومفيهوش فولدر جانبي فرفع مقطوع بيسيب ملفات ناقصة |
| تفك الأرشيف جوه [[public_html]] على طول | اتجرّب: نص ملف اتكتب فوق الحي |
| FTP من لوحة الاستضافة | يدوي، ملف ملف، ومفيهوش سجل |

---

## ١١. اتأكد، ومتتكررش

- [[bash audio-sync.sh]] تاني مرة لازم يقول [[nothing to upload]].
- [[curl -s https://shop.example/ | grep -o "<h1>[^<]*"]] = النسخة اللي لسه رافعها.
- [[curl -sI]] على [[sw.js]] فيه [[no-cache]].
- رفع اتقطع (جرّبه بنفسك في المعمل بـ [[head -c]]) بيرجع كود غير صفر والموقع متلمسش.
- [[.gitignore]] فيه [[audio/]]، و [[git count-objects -vH]] مبيزيدش مع كل ملف صوت جديد.

---

## الخلاصة

| السؤال | الأمر |
|---|---|
| كام وقد إيه؟ | [[find ... | wc -l]] و [[du -sm]] |
| الضغط هيفرق؟ | [[ffprobe ... -of csv=p=0]] وجرّب ملف واحد بـ [[ffmpeg -b:a]] |
| مفتاح النشر | [[ssh-keygen -t ed25519 -N "" -C site-deploy -f ./deploy]] |
| الرفع من غير rsync | [[tar czf - ... | ssh ... 'tar xzf - -C .upload']] ثم [[mv]] |
| الجديد بس | [[LC_ALL=C sort]] الناحيتين، [[comm -13]]، [[tar -T]] |
| الكاش | [[no-cache]] لـ [[index.html]] و [[sw.js]]، و [[immutable]] للاسم اللي فيه بصمة |`,
          deep: {
            why: R`الملفات الكبيرة جوه git بتبوّظ حاجتين: الريبو بيتقّل للأبد (التاريخ مبيتمسحش بسهولة)، والخدمات المجانية زي Pages ليها حد. وفصل «الكود» عن «الملفات» بيخلي كل واحد ليه أداته: git للتاريخ والمراجعة، والاستضافة للتخزين والتقديم. والرفع بـ [[tar]] على [[ssh]] بيشتغل من أي مكان فيه shell من غير تسطيب.`,
            how: R`[[tar czf -]] بيكتب أرشيف gzip على الـ stdout، و ssh بيوصّل الـ stdout بتاعك لـ stdin الأمر اللي على السيرفر، و [[tar xzf -]] بيفك منه. لو الـ stream اتقطع، [[gzip]] بيقول [[unexpected end of file]] و [[tar]] بيخرج بـ 2، و [[set -e]] بيوقف الباقي. و [[mv]] على نفس الـ filesystem هو [[rename()]]: لحظة واحدة، يا القديم يا الجديد. و [[comm]] بيقرا اللستتين سطر سطر مرة واحدة (عشان كده لازم يبقوا مترتبين بنفس الطريقة)، و [[tar -T]] بياخد الأسامي من ملف أو من [[-]] (الـ stdin).`,
            when: R`أي موقع ثابت أو SPA على استضافة مشتركة أو VPS من غير git على السيرفر، ولما عندك ملفات كتير (صور، صوت، PDF) بتزيد ومش بتتغيّر. ولما [[rsync]] مش موجود (Git Bash، container صغير، استضافة قافلة أدوات). ولو [[rsync]] موجود على الناحيتين، [[rsync -a --checksum]] بيعمل الحكاية دي في أمر واحد.`,
            mistakes: R`تفك الأرشيف جوه [[public_html]] على طول. وتنسى [[set -e]] على السيرفر فالـ [[mv]] يتنفذ بعد فك فاشل. وتعمل [[sort]] بـ locale مختلف على كل ناحية وتصدّق [[comm]] رغم التحذير. وتستخدم مفتاحك الشخصي في GitHub Secrets. وتكاش [[sw.js]] فالزوار يفضلوا على نسخة قديمة أسابيع. وتنسى [[X-Forwarded-Proto]] فتعمل redirect loop ورا proxy. وتحط أمر الرجوع في نفس الرسالة مع أوامر الفحص. وتقارن بالاسم وتغيّر محتوى ملف بنفس الاسم.`
          },
          sol: R`المعمل: [[find audio -type f | wc -l]] = [[181]]، و [[ffprobe]] = [[44100,1]] و [[1.500000,50522]]، والضغط لـ 32k وفّر [[32%]]. [[which rsync]] = [[no rsync in (...)]]. الدخول بالمفتاح طبع اسم الـ container و [[/home/u123]]. [[deploy-code.sh]] طبع [[deployed: <h1>Words v3]]، والرفع المقطوع بـ [[head -c 200]] طلّع [[gzip: unexpected end of file]] و [[exit=2]] والصفحة فضلت [[v3]]. أول [[comm -13]] طلّع ١٨١ ملف واترفعوا في [[0.2]] ثانية، وبعد ٣ ملفات جداد طلّع التلاتة بس (منهم [[good night.mp3]] بالمسافة) والسيرفر بقى [[184]]. ترتيب مختلف طلّع [[comm: file 2 is not in sorted order]] و [[Zebra.mp3]] بالغلط. Apache: [[301]] لـ https، و [[no-cache]] لـ [[/]] و [[index.html]] و [[sw.js]]، و [[immutable]] للـ css و js اللي فيهم بصمة.

اتجرّب على ويندوز 11 (Git Bash و OpenSSH 10 و GNU tar 1.35) مع container [[alpine:3.20]] فيه [[openssh]]، و Apache في [[httpd:2.4-alpine]]. الـ workflow من وثائق GitHub Actions، و [[actionlint]] عدّاه، بس متشغّلش على GitHub. الدومين والـ IP واليوزر مخترعين.`,
          ref: [
            { t: "GitHub Docs: GitHub Pages limits", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits" },
            { t: "OpenBSD manual: ssh-keygen(1)", url: "https://man.openbsd.org/ssh-keygen" },
            { t: "GNU tar manual: Reading Names from a File (-T)", url: "https://www.gnu.org/software/tar/manual/html_node/files.html" },
            { t: "GNU coreutils: comm", url: "https://www.gnu.org/software/coreutils/manual/html_node/comm-invocation.html" },
            { t: "Apache: mod_headers", url: "https://httpd.apache.org/docs/2.4/mod/mod_headers.html" },
            { t: "GitHub Docs: workflow_run event", url: "https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_run" },
          ],
          pre: ["vps/ssh 'git pull'", "vps/.htaccess", { to: "gha/deploy عبر SSH", why: R`لو لسه معملتش deploy من Actions بـ ssh` }],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: اكتب الأوامر اللي بتطلّع (١) الملفات اللي عندك ومش على السيرفر، (٢) اللي على السيرفر ومش عندك، (٣) اللي في الاتنين، من [[have.txt]] و [[want.txt]] المترتبين. وقول ليه [[LC_ALL=C]].`, done: R`التلات أوامر صح، وجربتهم على لستتين صغيرين وطلعوا زي ما توقعت.`, sol: R`~~~bash
LC_ALL=C comm -13 have.txt want.txt   # عندك بس: يترفع
LC_ALL=C comm -23 have.txt want.txt   # على السيرفر بس: اتمسح عندك
LC_ALL=C comm -12 have.txt want.txt   # في الاتنين
~~~

الرقم بعد [[-]] هو العمود اللي **بيستخبى**: ١ = اللي في الأول بس، ٢ = اللي في التاني بس، ٣ = المشترك. فـ [[-13]] بيسيب العمود ٢.

بعد ما مسحت [[w0007.mp3]] و [[good night.mp3]] من جهازي في المعمل:

~~~text الناتج
--- only on server (-23):
audio/slow/good night.mp3
audio/words/w0007.mp3
--- new (-13):
0
--- both (-12):
182
~~~

[[LC_ALL=C]] لأن [[comm]] محتاج اللستتين بنفس الترتيب، و [[C]] بيرتّب بالبايتات فبيطلع نفس الترتيب على ويندوز ولينكس ومهما كانت لغة النظام.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: [[have]] فيه [[a.mp3 b.mp3 d.mp3]] و [[want]] فيه [[a.mp3 c.mp3 d.mp3 e.mp3]] (كل اسم في سطر). اكتب ناتج [[comm have want]] بالعواميد، و [[-13]] و [[-23]] و [[-12]]، وبعدين شغّل.`, done: R`كتبت التوقع قبل التشغيل، وطابق، وعارف كل سطر في أنهي عمود وليه.`, sol: R`~~~bash
printf 'a.mp3\nb.mp3\nd.mp3\n' > have
printf 'a.mp3\nc.mp3\nd.mp3\ne.mp3\n' > want
comm have want | cat -A | sed 's/\^I/<TAB>/g'
comm -13 have want; comm -23 have want; comm -12 have want
~~~

~~~text الناتج
<TAB><TAB>a.mp3$
b.mp3$
<TAB>c.mp3$
<TAB><TAB>d.mp3$
<TAB>e.mp3$
c.mp3
e.mp3
b.mp3
a.mp3
d.mp3
~~~

[[comm]] بيفصل العواميد بـ TAB: من غير TAB = العمود ١ (في [[have]] بس)، و TAB واحد = العمود ٢ (في [[want]] بس)، واتنين = المشترك. [[cat -A]] بيظهر الـ TAB كـ [[^I]] وآخر السطر كـ [[$]]، و [[sed]] بيكتبها [[<TAB>]] عشان تتقري. فـ [[-13]] = [[c e]] (يترفعوا)، و [[-23]] = [[b]] (على السيرفر بس)، و [[-12]] = [[a d]].` },
            { lvl: 'تطبيق', t: R`صلّح الكود البايظ: سكربت النشر ده شغّال في الأيام العادية: [[tar czf - index.html css js | ssh ... 'cd domains/shop.example/public_html; tar xzf -']]. إيه اللي يحصل لو النت قطع في النص؟ اثبته في المعمل بملف كبير و [[head -c]]، وبعدين صلّحه.`, done: R`ورّيت ملف مقطوع اتكتب فوق الحي (رقم [[wc -c]] أصغر من الأصلي)، وبعد التصليح الرفع المقطوع بيخرج بكود غير صفر والصفحة الحية زي ما هي.`, sol: R`**المشكلة:** الفك بيكتب فوق الملفات الحية على طول، ومفيش [[set -e]]. اتجرّب بملف ٢٧٠ ألف بايت والـ stream مقطوع بعد ٦٠ ألف:

~~~bash
head -c 200000 /dev/urandom | base64 > big.html
mkdir -p live && tar czf - big.html | head -c 60000 | (cd live && tar xzf -); echo "exit=$?"
wc -c big.html live/big.html
~~~

~~~text الناتج
gzip: stdin: unexpected end of file
tar: Unexpected EOF in archive
tar: Unexpected EOF in archive
tar: Error is not recoverable: exiting now
exit=2
270177 big.html
78336 live/big.html
~~~

الملف الحي بقى نصه بس. **التصليح:** فك في فولدر جانبي برّه [[public_html]]، و [[set -e]]، وبدّل بـ [[mv]] بعد ما الفك ينجح:

~~~bash
tar czf - index.html css js | ssh -p 2222 -i ./deploy -o IdentitiesOnly=yes -o BatchMode=yes u123@203.0.113.20 'set -e
cd domains/shop.example
rm -rf .upload .old && mkdir .upload .old
tar xzf - -C .upload
cd public_html
for f in css js index.html; do
  if [ -e "$f" ]; then mv "$f" ../.old/; fi
  mv "../.upload/$f" .
done
echo deployed'
~~~

ونفس الأمر بـ [[| head -c 200 |]] قبل [[ssh]]:

~~~text الناتج
gzip: unexpected end of file
tar: Child returned status 1
tar: Error is not recoverable: exiting now
exit=2
~~~

و [[index.html]] الحي لسه [[<h1>Words v3]]. الغلطة الشائعة: تحط [[.upload]] جوه [[public_html]]، فالملفات نص المرفوعة تبقى مفتوحة للزوار على [[/.upload/]].` },
            { lvl: 'تطبيق', t: R`ابني [[audio-sync.sh]]: بيجيب لستة السيرفر ولستتك، ويطبع العدد على الناحيتين وعدد الجديد وعدد اللي على السيرفر بس، و [[--dry-run]] بيطبع اللي هيترفع من غير ما يرفع، ومن غيره بيرفع بـ [[tar -T]]. والملفات المؤقتة تتمسح حتى لو السكربت وقع.`, done: R`أول مرة بـ [[--dry-run]] بيطبع [[would upload: ...]]، وبعدها بيرفع، وتالت مرة بيقول [[nothing to upload]]، واسم فيه مسافة عدّى.`, sol: R`~~~bash audio-sync.sh
#!/usr/bin/env bash
# audio-sync.sh [--dry-run]: يرفع ملفات audio/ اللي مش على السيرفر بس
set -euo pipefail
export LC_ALL=C
HOST=$__{HOST:-u123@203.0.113.20}
DIR=$__{DIR:-domains/shop.example/public_html}
SSH=(ssh -p "$__{PORT:-2222}" -i "$__{KEY:-./deploy}" -o IdentitiesOnly=yes -o BatchMode=yes)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
"$__{SSH[@]}" "$HOST" "cd $DIR && find audio -type f 2>/dev/null | LC_ALL=C sort" > "$tmp/have"
find audio -type f | sort > "$tmp/want"
comm -13 "$tmp/have" "$tmp/want" > "$tmp/new"
n=$(wc -l < "$tmp/new"); gone=$(comm -23 "$tmp/have" "$tmp/want" | wc -l)
echo "server: $(wc -l < "$tmp/have")  local: $(wc -l < "$tmp/want")  new: $n  only-on-server: $gone"
if [ "$n" -eq 0 ]; then echo "nothing to upload"; exit 0; fi
if [ "$__{1:-}" = "--dry-run" ]; then sed 's/^/would upload: /' "$tmp/new"; exit 0; fi
tar czf - -T "$tmp/new" | "$__{SSH[@]}" "$HOST" "cd $DIR && tar xzf -"
echo "uploaded $n file(s)"
~~~

~~~text bash audio-sync.sh --dry-run; bash audio-sync.sh; bash audio-sync.sh
server: 184  local: 184  new: 2  only-on-server: 2
would upload: audio/words/thank you.mp3
would upload: audio/words/w0200.mp3
server: 184  local: 184  new: 2  only-on-server: 2
uploaded 2 file(s)
server: 186  local: 184  new: 0  only-on-server: 2
nothing to upload
~~~

- [[export LC_ALL=C]] أول السكربت، فـ [[sort]] و [[comm]] عندك بنفس الترتيب، وعلى السيرفر مكتوبة في الأمر نفسه لأن الـ env بتاعك مبيوصلش هناك.
- [[$__{HOST:-...}]] = قيمة افتراضية لو المتغير مش موجود، فتقدر تغيّر السيرفر بـ [[HOST=... bash audio-sync.sh]].
- [[trap 'rm -rf "$tmp"' EXIT]]: الفولدر المؤقت بيتمسح في أي خروج، حتى لو [[ssh]] فشل.
- [[2>/dev/null]] على [[find]] السيرفر: أول مرة فولدر [[audio]] مش موجود، فاللستة فاضية بدل خطأ.
- لاحظ [[local: 184]] و [[server: 186]]: فيه ملفين اتمسحوا عندي ولسه على السيرفر، والسكربت بيقول بس ومبيمسحش (المسح قرار تاني).` },
            { lvl: 'تحدي', t: R`قارن وقيس: قبل ما حد يقترح «اضغط الصوت»، اعمل فولدر فيه ٢٠ ملف [[mp3]] مختلفين (مدد مختلفة بـ [[ffmpeg -f lavfi -i "sine=frequency=...:duration=..."]] و [[-b:a 48k]])، واضغطهم لـ 32k في فولدر تاني، واطلع بالحجم قبل وبعد والنسبة، وبالـ bit rate لكل ملف بـ [[ffprobe]].`, done: R`جدول فيه الحجم الكلي قبل وبعد والنسبة، والنسبة حوالي الثلث، وكتبت ليه ده مش حل لحد ١ جيجا.`, sol: R`~~~bash
mkdir -p in out
for i in $(seq 1 20); do
  ffmpeg -v error -y -f lavfi -i "sine=frequency=$((200+i*20)):duration=$((i % 5 + 1))" -ac 1 -b:a 48k in/s$i.mp3
done
for f in in/*.mp3; do ffmpeg -v error -y -i "$f" -ac 1 -b:a 32k "out/$(basename "$f")"; done
a=$(cat in/*.mp3 | wc -c); b=$(cat out/*.mp3 | wc -c)
awk -v a=$a -v b=$b 'BEGIN{printf "before %d  after %d  saved %d%%\n", a, b, 100-100*b/a}'
for f in in/s1.mp3 out/s1.mp3; do ffprobe -v error -show_entries format=bit_rate -of csv=p=0 "$f"; done
~~~

~~~text الناتج
before 369396  after 247776  saved 32%
49804
33504
~~~

- [[cat in/*.mp3 | wc -c]] = مجموع البايتات الحقيقي (مش [[du]] اللي بيقرّب لحجم البلوك على الديسك).
- [[ffprobe]] بياخد ملف واحد بس: [[ffprobe ... in/s1.mp3 out/s1.mp3]] بيقع بـ [[Argument 'out/s1.mp3' provided as input filename, but 'in/s1.mp3' was already specified.]]، عشان كده الـ [[for]].
- [[$((i % 5 + 1))]] المدة من ١ لـ ٥ ثواني، و [[$((200+i*20))]] تردد مختلف لكل ملف.

النسبة ٣٢٪ على الـ ٢٠ ملف زي الملف الواحد بالظبط، لأن الـ bit rate بيتحكم في الحجم مباشرة (49804 ← 33504 bit/s، يعني الثلث تقريبًا). **الخلاصة اللي تتكتب:** موقع ١ جيجا بيبقى حوالي ٠.٦٧ جيجا، والصوت بيزيد كل أسبوع، فالحد هيتعدّى تاني بعد شوية، وبجودة أقل. الحل إن الملفات تروح مكان مالوش الحد ده، مش إنها تصغر.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export LC_ALL=C
mkdir -p site/audio/words server/audio/words
for f in a b c "good morning"; do echo "$f" > "site/audio/words/$f.mp3"; done
cp site/audio/words/a.mp3 site/audio/words/b.mp3 server/audio/words/
(cd server && find audio -type f | sort) > have.txt
(cd site && find audio -type f | sort) > want.txt
comm -13 have.txt want.txt > new.txt
cat new.txt
(cd site && tar czf - -T ../new.txt) | (cd server && tar xzf -)
echo "server files: $(cd server && find audio -type f | wc -l | tr -d ' ')"
(cd server && find audio -type f | sort) > have.txt
echo "new now: $(comm -13 have.txt want.txt | wc -l | tr -d ' ')"`, expect: [R`audio/words/c.mp3`, R`audio/words/good morning.mp3`, R`server files: 4`, R`new now: 0`] },
          ],
        },
        {
          cmd: "الدومين في حساب تاني: TXT",
          title: "اللوحة رافضة الـ subdomain: «main domain is already owned by another user»، والحل إثبات ملكية بسجل TXT",
          learn: R`تقرا اسم الدومين من اليمين وتعرف إمتى الاسم يبقى subdomain من دومين عندك، وتفهم الفرق بين «حد يدير الحساب» و «الحساب يملك الدومين»، وتضيف سجل TXT على [[@]] صح، وتتأكد إنه ظهر بـ [[dig]] و [[Resolve-DnsName]] قبل ما تدوس «تحقق»، وتستنى بسكربت بدل ما تعيد التحميل.`,
          out: R`[[dig +short TXT example.test]] بيطلّع سطرين: سجل الـ SPF القديم زي ما هو، وسجل [[hosting-site-verification=...]] الجديد، و [[wait-txt.sh]] بيقول [[found after 6s]]، و [[dig +short A learn.example.test]] بيرجّع IP الاستضافة.`,
          desc: R`الدومين [[example.test]] مسجّل في حساب عند شركة استضافة (حساب صاحب الشغل)، والاستضافة اللي هتحط عليها الموقع في حساب تاني عند **نفس الشركة** (حسابك). لما تضيف موقع باسم [[learn.example.test]] في لوحة الاستضافة، بترفض: [[The subdomain's main domain is already owned by another user]].
السبب: اللوحة شايفة إن [[example.test]] بتاع حساب تاني، فمش هتسمح لأي حساب غيره يعمل منه subdomain إلا لما يثبت إنه بيتحكم فيه. و «Grant access» (إنك تدي حسابك صلاحية على حساب الدومين) بيخليك **تدير** الحساب التاني، بس مبيغيّرش مين **صاحب** الدومين.
الحلول بالترتيب:
1. إثبات ملكية: سجل TXT على [[@]] في DNS بتاع الحساب اللي عليه الدومين، بالقيمة اللي اللوحة بتديهالك. الدومين بيفضل مكانه، والسجل مبيأثرش على الموقع ولا الإيميل.
2. نقل الدومين للحساب التاني: الملكية بتتنقل، وده قرار صاحب الدومين مش قرار تقني.
3. دومين مؤقت من الشركة عشان الشغل ميقفش: بيأجّل القرار بس.`,
          example: R`dig +short TXT example.test
dig @127.0.0.1 +noall +answer TXT example.test
dig +short TXT example.test | grep -c "hosting-site-verification=4f1c9a7e2b"
dig A learn.example.test | grep -o "status: [A-Z]*"
dig +short A learn.example.test
sh wait-txt.sh example.test hosting-site-verification=4f1c9a7e2b 1.1.1.1 900`,
          lines: [
            R`كل سجلات TXT على الدومين نفسه ([[@]]). [[+short]] القيم بس من غير الكلام اللي حواليها. قبل ما تضيف حاجة: شوف إيه الموجود (غالبًا سجل SPF بتاع الإيميل).`,
            R`نفس السؤال لسيرفر DNS معيّن ([[@127.0.0.1]] في المعمل، أو [[@1.1.1.1]] و [[@8.8.8.8]] على النت). [[+noall +answer]] = قسم الإجابة بس، وفيه الـ TTL بالثواني: المدة اللي أي resolver هيحتفظ فيها بالإجابة قبل ما يسأل تاني.`,
            R`[[grep -c]] بيعدّ السطور اللي فيها القيمة. [[1]] = السجل موجود، و [[0]] = لسه.`,
            R`حالة الاسم: [[NOERROR]] موجود، و [[NXDOMAIN]] مش موجود في الدومين ده، و [[REFUSED]] السيرفر ده مش مسؤول عن الدومين ده أصلًا.`,
            R`بعد ما اللوحة تقبل: الـ subdomain بيشاور على IP الاستضافة؟`,
            R`سكربت بيسأل كل ثانيتين لحد ما القيمة تظهر أو الوقت يخلص (هنا ١٥ دقيقة)، بدل ما تقعد تدوس «تحقق» في اللوحة.`,
          ],
          try: R`اعمل DNS معمل بـ [[dnsmasq]] في container [[alpine:3.20]] ([[apk add dnsmasq bind-tools]])، وفيه [[example.test]] بـ A وسجل SPF. اسأل عن [[learn.example.test]] و [[example.learn.test]] وشوف الفرق بين [[NXDOMAIN]] و [[REFUSED]]. زوّد سجل التحقق، و [[docker restart]]، واسأل تاني من Git Bash ومن PowerShell بـ [[Resolve-DnsName -Server 127.0.0.1]]. وبعدين اعمل الغلطة المشهورة: السجل باسم [[example.test]] في خانة Host.`,
          teach: R`## العَرَض

في لوحة الاستضافة: «Add website» ← الاسم [[learn.example.test]] ← رسالة:

~~~text
The subdomain's main domain is already owned by another user
~~~

ومعاك صلاحية على الحساب التاني (Grant access)، وبرضه نفس الرسالة. قبل أي حاجة، افهم الاسم نفسه.

---

## ١. الدومين بيتقري من اليمين

~~~text
learn . example . test
  │        │       └── TLD (زي com و cloud)
  │        └────────── الدومين اللي اتشترى: example.test
  └─────────────────── subdomain: صاحب example.test بيعمله ببلاش
~~~

| الاسم | تبع مين؟ | تقدر تعمله لو معاك [[example.test]]؟ |
|---|---|---|
| [[learn.example.test]] | [[example.test]] | أيوه، subdomain |
| [[a.b.example.test]] | [[example.test]] | أيوه، subdomain جوه subdomain |
| [[example.learn.test]] | [[learn.test]] | لأ: محتاج تملك [[learn.test]] |
| [[myexample.test]] | [[myexample.test]] | لأ: دومين تاني خالص، الشبه في الحروف بس |

جرّبتها على DNS المعمل اللي مسؤول عن [[example.test]] بس:

~~~text for n in ...; do dig @127.0.0.1 A $n | grep -o "status: [A-Z]*"; done
learn.example.test     status: NOERROR
a.b.example.test       status: NXDOMAIN
example.learn.test     status: REFUSED
myexample.test         status: REFUSED
~~~

- [[NOERROR]]: موجود ([[learn]] كان ليه سجل A).
- [[NXDOMAIN]]: السيرفر مسؤول عن [[example.test]] وبيقولك «الاسم ده مش موجود عندي». يعني تقدر تعمله.
- [[REFUSED]]: السيرفر مش مسؤول عن الدومين ده خالص. [[example.learn.test]] و [[myexample.test]] برّه [[example.test]] تمامًا.

---

## ٢. ليه «Grant access» محلّش؟

| | Grant access (صلاحية على الحساب) | ملكية الدومين |
|---|---|---|
| معناها | حساب تاني يدخل يدير الحساب ده | الدومين مسجّل باسم الحساب ده |
| بتغيّر مين صاحب الدومين؟ | لأ | هي نفسها الإجابة |
| اللوحة بتبص عليها؟ | لأ | أيوه، دي اللي بتتحقق منها |

اللوحة بتتأكد إن **الحساب اللي فيه الاستضافة** هو صاحب [[example.test]]، أو إنه أثبت إنه بيتحكم في الـ DNS بتاعه. الصلاحية على الحساب التاني مبتدخلش في الحسبة دي.

---

## ٣. التلات حلول

| الحل | بيعمل إيه | إمتى |
|---|---|---|
| (أ) سجل TXT | تثبت إنك بتتحكم في DNS بتاع [[example.test]]، والدومين يفضل في حسابه | أغلب الحالات: أسرع، ومن غير نقل ملكية |
| (ب) نقل الدومين للحساب التاني | الملكية والفواتير بتتنقل | لو صاحب الدومين عايز كل حاجة في حساب واحد. قراره هو |
| (ج) دومين مؤقت من الشركة | الموقع يشتغل على اسم مؤقت | لو مستني (أ) أو (ب)، عشان الشغل ميقفش. بيأجّل بس |

> خطوات اللوحة نفسها (فين بتلاقي قيمة التحقق، وكام تستنى) من صفحة مساعدة الشركة عن verify domain ownership، ومش متجرّبة هنا. المعمل تحت بيجرّب جزء الـ DNS: السجل اتضاف صح، وظاهر.

---

## ٤. المعمل: DNS مكان الحساب اللي عليه الدومين

container فيه [[dnsmasq]] (سيرفر DNS صغير) و [[bind-tools]] (فيه [[dig]]):

~~~text dnsmasq.conf
no-resolv
no-hosts
local=/example.test/
local-ttl=3600
host-record=example.test,203.0.113.10
host-record=www.example.test,203.0.113.10
txt-record=example.test,"v=spf1 include:_spf.mail.example.test ~all"
~~~

| السطر | معناه |
|---|---|
| [[no-resolv]] و [[no-hosts]] | ميسألش حد تاني ومايقراش [[/etc/hosts]]: يجاوب من الملف ده بس |
| [[local=/example.test/]] | هو المسؤول عن [[example.test]]: اسم مش في الملف يرجع [[NXDOMAIN]] |
| [[local-ttl=3600]] | الإجابات بـ TTL ساعة، زي أغلب لوحات الـ DNS |
| [[txt-record=example.test,"v=spf1 ..."]] | سجل SPF بتاع الإيميل، موجود من قبل |

~~~bash
docker network create lab-dnsnet
MSYS_NO_PATHCONV=1 docker run -d --name lab-dns --network lab-dnsnet -p 127.0.0.1:53:53/udp -v "$PWD:/cfg" lab-dns dnsmasq -k -C /cfg/dnsmasq.conf
~~~

- [[lab-dns]] image مبنية من [[alpine:3.20]] و [[apk add dnsmasq bind-tools]]. و [[-k]] = افضل في المقدمة (عشان الـ container ميخرجش)، و [[-C]] ملف الإعدادات.
- [[-p 127.0.0.1:53:53/udp]]: الـ DNS على UDP بورت 53، ومنشور على جهازك بس، فتقدر تسأله من ويندوز.
- [[MSYS_NO_PATHCONV=1]] في Git Bash بس: من غيره Git Bash بيحوّل [[/cfg]] و [[$PWD]] لمسارات ويندوز قبل ما يوصلوا لـ docker (درس «Git Bash ومسارات docker» في تاب docker).

---

## ٥. قبل ما تضيف: إيه الموجود؟

~~~bash
dig @127.0.0.1 +short TXT example.test
dig @127.0.0.1 +noall +answer TXT example.test
~~~

~~~text الناتج
"v=spf1 include:_spf.mail.example.test ~all"
example.test.		3600	IN	TXT	"v=spf1 include:_spf.mail.example.test ~all"
~~~

ومن ويندوز (البورت منشور على [[127.0.0.1:53]]):

~~~powershell
Resolve-DnsName -Type TXT example.test -Server 127.0.0.1
nslookup -type=TXT example.test 127.0.0.1
~~~

~~~text الناتج
Name         Type  TTL Strings
----         ----  --- -------
example.test  TXT 3600 {v=spf1 include:_spf.mail.example.test ~all}

Server:  UnKnown
Address:  127.0.0.1

example.test	text =

	"v=spf1 include:_spf.mail.example.test ~all"
~~~

سجل الـ SPF ده بتاع الإيميل: **متعدّلوش ومتمسحوش.** سجل التحقق بيتضاف **جنبه** كسجل TXT تاني على نفس الاسم. (الممنوع إن يبقى فيه سجلين **SPF** اتنين، أي اتنين بيبدأوا بـ [[v=spf1]]. سجل تحقق جنب SPF عادي.)

---

## ٦. ضيف السجل

في لوحة DNS بتاعة **الحساب اللي عليه الدومين** (مش حساب الاستضافة):

| الخانة | القيمة |
|---|---|
| Type | [[TXT]] |
| Name / Host | [[@]] (يعني الدومين نفسه) |
| Value | القيمة اللي لوحة الاستضافة ادتهالك، بالحرف |
| TTL | الافتراضي |

في المعمل ده سطر زيادة في [[dnsmasq.conf]] و [[docker restart lab-dns]]:

~~~text dig @127.0.0.1 +short TXT example.test
"hosting-site-verification=4f1c9a7e2b"
"v=spf1 include:_spf.mail.example.test ~all"
~~~

~~~text (Resolve-DnsName -Type TXT example.test -Server 127.0.0.1).Strings
hosting-site-verification=4f1c9a7e2b
v=spf1 include:_spf.mail.example.test ~all
~~~

الاتنين موجودين، والـ SPF زي ما هو. ترتيب السجلات مش مهم.

---

## ٧. الغلطة المشهورة: الدومين في خانة Host

أغلب اللوحات بتزوّد اسم الدومين لوحدها على اللي تكتبه في Host. فلو كتبت [[example.test]] بدل [[@]]:

~~~text dig @127.0.0.1 +noall +answer TXT example.test.example.test
example.test.example.test. 3600	IN	TXT	"hosting-site-verification=4f1c9a7e2b"
~~~

السجل اتعمل على اسم تاني خالص ([[example.test.example.test]])، واللوحة هتفضل تقول «مش لاقياه». ونفس الحكاية لو كتبت [[learn]] في Host: السجل هيبقى على [[learn.example.test]] مش على [[@]]. **الدليل الوحيد:** [[dig +short TXT example.test]] (الاسم اللي اللوحة طالباه بالظبط) فيه القيمة.

---

## ٨. استنى بسكربت، مش بالضغط على «تحقق»

السجل الجديد ممكن ياخد دقايق لحد ما يظهر، ولو سألت عنه **قبل** ما يتضاف، الـ resolver بيفتكر «مفيش» لمدة (negative caching، من وثائق DNS). السكربت ده بيسأل لحد ما يلاقيه:

~~~bash wait-txt.sh
#!/bin/sh
# wait-txt.sh <name> <value> [server] [max-seconds]: يستنى لحد ما سجل TXT بالقيمة دي يظهر
name=$1; want=$2; server=$__{3:+@$3}; max=$__{4:-600}; waited=0
until dig $server +short TXT "$name" | tr -d '"' | grep -qxF "$want"; do
  if [ "$waited" -ge "$max" ]; then echo "not found after $__{max}s: $name TXT $want"; exit 1; fi
  sleep 2; waited=$((waited + 2))
done
echo "found after $__{waited}s: $name TXT $want"
~~~

| الحتة | معناها |
|---|---|
| [[$__{3:+@$3}]] | لو فيه argument تالت، اكتب [[@]] قبله ([[@1.1.1.1]])، ولو مفيش سيبها فاضية (يسأل الـ resolver العادي) |
| [[$__{4:-600}]] | الحد الأقصى، وافتراضيًا ١٠ دقايق |
| [[tr -d '"']] | [[dig]] بيطبع القيمة بين علامات تنصيص، فبنشيلها |
| [[grep -qxF]] | [[q]] من غير طباعة، و [[x]] السطر كله بالظبط، و [[F]] نص عادي مش regex (القيمة فيها [[=]] و [[.]]) |
| [[until ...; do ... done]] | كرر لحد ما الشرط ينجح |

في المعمل: السكربت اشتغل من container تاني على نفس الشبكة، والسجل اتضاف بعد ٦ ثواني:

~~~text sh wait-txt.sh example.test hosting-site-verification=4f1c9a7e2b lab-dns 60
found after 6s: example.test TXT hosting-site-verification=4f1c9a7e2b
~~~

ومن غير السجل وبحد ٤ ثواني:

~~~text
not found after 4s: example.test TXT hosting-site-verification=4f1c9a7e2b
exit=1
~~~

على النت الحقيقي: اسأل [[1.1.1.1]] و [[8.8.8.8]] الاتنين. لما الاتنين يلاقوه، دوس «تحقق» في اللوحة.

---

## ٩. بعد القبول

اللوحة بتعمل الموقع، وبتطلب (أو بتعمل لوحدها) سجل A أو CNAME للـ subdomain بيشاور على الاستضافة:

~~~text dig @127.0.0.1 +short A learn.example.test; dig @127.0.0.1 +short A example.test
198.51.100.7
203.0.113.10
~~~

[[learn]] رايح للاستضافة الجديدة، و [[example.test]] نفسه لسه على سيرفره القديم: الـ subdomain مستقل. وسجل TXT التحقق ممكن يفضل (أغلب الشركات بتطلب يفضل) ومبيأثرش على حاجة.

---

## ١٠. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تفضل تدوس Grant access وتعيد | الصلاحية مش ملكية، والرسالة مش هتتغيّر |
| تعمل الموقع باسم [[example.learn.test]] | محتاج تملك [[learn.test]]، مش [[example.test]] |
| تمسح سجل SPF وتحط التحقق مكانه | الإيميل بيبوظ، ومفيش داعي: سجلين TXT عادي |
| تنقل الدومين على طول | قرار ملكية وفواتير لصاحب الدومين، مش خطوة تقنية تعملها لوحدك |

---

## الخلاصة

| السؤال | الإجابة |
|---|---|
| [[a.example.test]] تبع مين؟ | اقرا من اليمين: [[example.test]] |
| الرسالة معناها؟ | الدومين في حساب تاني، والاستضافة محتاجة إثبات |
| أسرع حل؟ | TXT على [[@]] في DNS الحساب اللي عليه الدومين |
| اتضاف صح؟ | [[dig +short TXT example.test]] و [[Resolve-DnsName -Type TXT]] |
| إمتى أدوس «تحقق»؟ | لما [[wait-txt.sh]] يقول [[found]] على [[1.1.1.1]] و [[8.8.8.8]] |`,
          deep: {
            why: R`أي حد شغّال مع عملاء بيقابل ده: الدومين في حساب صاحب الشغل، والاستضافة في حساب المطوّر أو الشركة، والاتنين عند نفس المزوّد. الشركة لازم تتأكد إن محدش يقدر يعمل [[shop.yourbank.test]] على حسابه وخلاص، وأسهل إثبات إنك بتتحكم في دومين هو إنك تكتب فيه قيمة هي اختارتها، لأن الـ DNS مبيتعدّلش غير من عند صاحبه.`,
            how: R`سجل TXT مجرد نص مربوط باسم. اللوحة بتولّد قيمة عشوائية، وبتسأل الـ DNS العام عن TXT على [[@]]؛ لو لقيتها، يبقى اللي أضافها بيتحكم في zone الدومين. وأي اسم في DNS بيتقري من اليمين لأن كل نقطة هي مستوى: الـ TLD بيقول مين مسؤول عن [[example.test]]، و [[example.test]] بيجاوب عن كل حاجة تحته. و [[REFUSED]] من سيرفر = «مش أنا المسؤول»، و [[NXDOMAIN]] = «أنا المسؤول والاسم مش موجود».`,
            when: R`لما لوحة استضافة أو خدمة إيميل أو Google Search Console أو أي خدمة تقولك «verify your domain». ولما تحط subdomain من دومين حد تاني على استضافتك. وقبل أي «الموقع مش بيتأكد» اسأل [[dig]] الأول.`,
            mistakes: R`تكتب الدومين في خانة Host فيتعمل [[example.test.example.test]]. وتمسح سجل SPF وتحط التحقق مكانه. وتضيف السجل في حساب الاستضافة بدل حساب الدومين. وتدوس «تحقق» قبل ما السجل يظهر، وتسأل كتير وهو مش موجود فالـ resolver يفتكر «مفيش». وتفتكر إن [[example.learn.test]] subdomain من [[example.test]]. وتنسخ القيمة ناقصة حرف أو فيها مسافة في الآخر.`
          },
          sol: R`المعمل: [[dig +short TXT example.test]] قبل = سطر SPF بس. [[learn.example.test]] [[NOERROR]] (بعد سجل A)، و [[a.b.example.test]] [[NXDOMAIN]]، و [[example.learn.test]] و [[myexample.test]] [[REFUSED]]. بعد السجل: سطرين (التحقق و SPF)، و [[grep -c]] = [[1]]، و [[Resolve-DnsName]] من ويندوز طلّع نفس القيمتين. الغلطة في Host عملت [[example.test.example.test. 3600 IN TXT ...]]. [[wait-txt.sh]] قال [[found after 6s]]، ومن غير السجل [[not found after 4s]] و [[exit=1]]. [[dig +short A learn.example.test]] = [[198.51.100.7]].

اتجرّب على [[dnsmasq]] و [[dig]] في container [[alpine:3.20]]، و [[Resolve-DnsName]] و [[nslookup]] من ويندوز 11. خطوات لوحة الاستضافة نفسها من صفحة مساعدة الشركة، مش متجرّبة. الدومينات والـ IPs مخترعة.`,
          ref: [
            { t: "RFC 1034: Domain Names, Concepts and Facilities", url: "https://www.rfc-editor.org/rfc/rfc1034" },
            { t: "RFC 2308: Negative Caching of DNS Queries", url: "https://www.rfc-editor.org/rfc/rfc2308" },
            { t: "dnsmasq man page", url: "https://thekelleys.org.uk/dnsmasq/docs/dnsmasq-man.html" },
            { t: "Microsoft Learn: Resolve-DnsName", url: "https://learn.microsoft.com/en-us/powershell/module/dnsclient/resolve-dnsname" },
          ],
          pre: [{ to: "net/dns", why: R`لو لسه مش عارف DNS بيشتغل إزاي` }, "vps/موقع ثابت كبير: tar على ssh"],
          practice: [
            { lvl: 'سريع', t: R`معاك [[example.test]] بس. مين من دول تقدر تعمله وليه: [[learn.example.test]]، [[a.b.example.test]]، [[example.learn.test]]، [[myexample.test]]؟ وبعدين اسأل DNS المعمل عن الأربعة وفسّر كل [[status]].`, done: R`قلت أيوه للأولين ولأ للتانيين قبل ما تشغّل، وفسّرت الفرق بين [[NXDOMAIN]] و [[REFUSED]].`, sol: R`~~~bash
for n in learn.example.test a.b.example.test example.learn.test myexample.test; do
  printf "%-22s %s\n" "$n" "$(dig @127.0.0.1 A $n | grep -o "status: [A-Z]*")"
done
~~~

~~~text الناتج
learn.example.test     status: NOERROR
a.b.example.test       status: NXDOMAIN
example.learn.test     status: REFUSED
myexample.test         status: REFUSED
~~~

- [[learn.example.test]] و [[a.b.example.test]]: آخرهم [[.example.test]]، فهما تحته. الأول ليه سجل فـ [[NOERROR]]، والتاني لسه متعملش فـ [[NXDOMAIN]] («أنا المسؤول، ومفيش الاسم ده»): تقدر تعمله.
- [[example.learn.test]]: آخره [[.learn.test]]، يعني تبع اللي شاري [[learn.test]]. السيرفر بتاعك مالوش دعوة بيه فـ [[REFUSED]].
- [[myexample.test]]: مفيش نقطة قبل [[example]]، فده دومين تاني خالص، الشبه في الحروف بس.

الغلطة الشائعة: تقرا الاسم من الشمال وتفتكر إن أي اسم فيه [[example]] تبعك.` },
            { lvl: 'تطبيق', t: R`في المعمل: زوّد سجل التحقق [[hosting-site-verification=4f1c9a7e2b]] على [[@]] من غير ما تلمس سجل SPF، واتأكد من Git Bash ومن PowerShell إن الاتنين موجودين، وبعدد السطور.`, done: R`[[dig +short TXT example.test | wc -l]] = [[2]]، و [[Resolve-DnsName]] بيطلّع القيمتين، والـ SPF زي ما هو بالحرف.`, sol: R`~~~bash
echo 'txt-record=example.test,"hosting-site-verification=4f1c9a7e2b"' >> dnsmasq.conf
docker restart lab-dns
docker exec lab-dns dig @127.0.0.1 +short TXT example.test
~~~

~~~text الناتج
"hosting-site-verification=4f1c9a7e2b"
"v=spf1 include:_spf.mail.example.test ~all"
~~~

~~~powershell
(Resolve-DnsName -Type TXT example.test -Server 127.0.0.1).Strings
~~~

~~~text الناتج
hosting-site-verification=4f1c9a7e2b
v=spf1 include:_spf.mail.example.test ~all
~~~

- [[>>]] بيزوّد سطر في آخر الملف (مش [[>]] اللي بيمسح الملف ويكتب من الأول، وكان هيمسح كل السجلات).
- [[dnsmasq]] بيقرا الإعدادات وهو بيقوم بس، فلازم [[restart]]. في لوحة حقيقية السجل بيتحفظ لوحده.
- [[.Strings]] في PowerShell بيطلّع القيم بس من الـ objects اللي [[Resolve-DnsName]] بيرجّعها.
- لاحظ إن [[dig]] بيطبع القيمة بين [[" "]] و PowerShell من غيرها. ده عرض بس، القيمة واحدة.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك ضاف السجل وكتب في خانة Host [[example.test]]، واللوحة بقالها ساعة بتقول «مش لاقياه». ابني الغلطة في المعمل ([[txt-record=example.test.example.test,...]])، ووري بأمر واحد السجل راح فين، وقول إيه اللي يتكتب في Host.`, done: R`[[dig]] على [[example.test.example.test]] طلّع السجل، وعلى [[example.test]] مطلّعوش، وكتبت إن الصح [[@]].`, sol: R`~~~bash
echo 'txt-record=example.test.example.test,"hosting-site-verification=4f1c9a7e2b"' >> dnsmasq.conf
docker restart lab-dns
docker exec lab-dns dig @127.0.0.1 +noall +answer TXT example.test.example.test
docker exec lab-dns dig @127.0.0.1 +short TXT example.test
~~~

~~~text الناتج
example.test.example.test. 3600	IN	TXT	"hosting-site-verification=4f1c9a7e2b"
"v=spf1 include:_spf.mail.example.test ~all"
~~~

السجل موجود، بس على اسم تاني: اللوحة بتزوّد [[.example.test]] لوحدها على اللي في Host، فـ [[example.test]] بقى [[example.test.example.test]]. والسؤال على [[example.test]] نفسه مفيهوش غير الـ SPF، وده اللي اللوحة بتسأل عليه.

**التصليح:** امسح السجل الغلط، واعمله تاني بـ Host = [[@]] (بعض اللوحات بتقبل الخانة فاضية بنفس المعنى). وبعدين [[dig +short TXT example.test]] لازم يطلّع سطر التحقق. الغلطة الشائعة: تضيف السجل الصح وتسيب الغلط، فيفضل سجل زبالة في الـ zone.` },
            { lvl: 'تطبيق', t: R`ابني [[wait-txt.sh <name> <value> [server] [max]]]: بيسأل كل ثانيتين لحد ما TXT بالقيمة دي بالظبط يظهر، ويطبع بعد كام ثانية، ويخرج بـ 1 لو الوقت خلص. جرّبه مرة والسجل مش موجود بحد صغير، ومرة والسجل بيتضاف وهو شغّال.`, done: R`[[not found after 4s]] و [[exit=1]] في الأولى، و [[found after Ns]] و [[exit=0]] في التانية، والقيمة بتتطابق بالسطر كله مش جزء منه.`, sol: R`~~~bash wait-txt.sh
#!/bin/sh
# wait-txt.sh <name> <value> [server] [max-seconds]: يستنى لحد ما سجل TXT بالقيمة دي يظهر
name=$1; want=$2; server=$__{3:+@$3}; max=$__{4:-600}; waited=0
until dig $server +short TXT "$name" | tr -d '"' | grep -qxF "$want"; do
  if [ "$waited" -ge "$max" ]; then echo "not found after $__{max}s: $name TXT $want"; exit 1; fi
  sleep 2; waited=$((waited + 2))
done
echo "found after $__{waited}s: $name TXT $want"
~~~

التجربة التانية محتاجة السكربت يشتغل من **container تاني**، لأن [[docker restart lab-dns]] بيقتل أي أمر شغّال جوه [[lab-dns]] نفسه (جرّبتها الأول جوّاه وخرج بـ [[137]] = اتقتل بـ SIGKILL):

~~~bash
(sleep 6; echo 'txt-record=example.test,"hosting-site-verification=4f1c9a7e2b"' >> dnsmasq.conf; docker restart lab-dns) &
MSYS_NO_PATHCONV=1 docker run --rm --network lab-dnsnet -v "$PWD:/cfg" lab-dns sh /cfg/wait-txt.sh example.test hosting-site-verification=4f1c9a7e2b lab-dns 60; echo "exit=$?"
~~~

~~~text الناتج
found after 6s: example.test TXT hosting-site-verification=4f1c9a7e2b
exit=0
~~~

ومن غير السجل وبحد ٤:

~~~text الناتج
not found after 4s: example.test TXT hosting-site-verification=4f1c9a7e2b
exit=1
~~~

- [[grep -x]] مهم: من غيره قيمة قديمة زي [[hosting-site-verification=4f1c9a7e2b-old]] كانت هتعدّي.
- [[dig @lab-dns]]: [[dig]] بيقبل اسم السيرفر مش IP بس، وجوه شبكة Docker الاسم بيتحل لوحده.
- [[&]] في الأول بيشغّل الإضافة في الخلفية بعد ٦ ثواني، عشان تشوف السكربت بيستنى فعلًا.` },
            { lvl: 'تحدي', t: R`اشرحها: صاحب الشغل بيقول «أنا اديتك access على حسابي، ليه لسه مش شغال؟ وليه مش عايزين ننقل الدومين وخلاص؟». اكتب له ٥ سطور من غير مصطلحات، فيها الحلول التلاتة ومين بيقرر إيه.`, done: R`الكلام بيفرّق بين «تدير الحساب» و «تملك الدومين»، وفيه إن السجل مبيأثرش على الإيميل والموقع، وإن نقل الدومين قراره هو.`, sol: R`**إجابة نموذجية:**

1. الـ access اللي ادتهولي بيخليني أدخل حسابك وأعدّل فيه، بس الشركة لسه شايفة إن الدومين بتاعك انت، والموقع الجديد على حساب تاني فهي رافضة لحد ما نثبت إننا نفس الناس.
2. أسهل إثبات: أكتب سطر صغير في إعدادات الدومين عندك (اسمه سجل TXT)، الشركة بتقراه وتعرف إن صاحب الدومين موافق. الدومين بيفضل في حسابك.
3. السطر ده مالوش أي تأثير على الموقع الحالي ولا على الإيميل، ونقدر نسيبه.
4. الحل التاني إننا ننقل الدومين كله لحساب الاستضافة، وده معناه إن الدومين وتجديده وفلوسه يبقوا هناك. ده قرارك انت مش قراري.
5. ولو مستعجلين، نشغّل الموقع على اسم مؤقت من الشركة النهارده، ونحوّله للاسم الحقيقي أول ما واحد من الاتنين يخلص.

ليه الشكل ده: كل سطر فكرة واحدة، والقرار اللي محتاجه منه (نقل ولا لأ) واضح إنه بتاعه، ومفيش ولا كلمة زي DNS zone أو verification.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`printf '"hosting-site-verification=4f1c9a7e2b"\n"v=spf1 include:_spf.mail.example.test ~all"\n' > answer.txt
tr -d '"' < answer.txt | grep -qxF "hosting-site-verification=4f1c9a7e2b" && echo "exact: found"
tr -d '"' < answer.txt | grep -qxF "hosting-site-verification=4f1c9a7e" || echo "partial: not matched"
for n in learn.example.test a.b.example.test example.learn.test myexample.test; do
  case "$n" in *.example.test) echo "$n: under example.test";; *) echo "$n: not yours";; esac
done`, expect: [R`exact: found`, R`partial: not matched`, R`learn.example.test: under example.test`, R`a.b.example.test: under example.test`, R`example.learn.test: not yours`, R`myexample.test: not yours`] },
          ],
        },
        {
          cmd: "كل ملف وصل؟ md5sum للطرفين",
          title: "رفعت الموقع على ssh والعدد مظبوط، وصورة واحدة مقطوعة: قارن محتوى كل ملف على الطرفين، وبدّل الفولدر بعد ما يثبت، واعرف من رسالة ssh المشكلة مفتاح ولا شبكة",
          learn: R`تفرّق من رسالة [[ssh]] الواحدة بين مفتاح مش متضاف، وبورت غلط، وسيرفر مش بيرد. وتعمل قايمة بصمات [[md5sum]] على الطرفين وتقارنهم بـ [[cmp]]، فتمسك الملف المقطوع والناقص والزيادة بالاسم. وتخلّي التبديل مستحيل قبل ما المقارنة تنجح، وتبعت المتغيّر بس.`,
          out: R`العدد متساوي و [[comm]] بيقول مفيش فرق، و [[verify.sh]] بيقول [[DIFFERENT ./img/leaf-33.bin]] ويخرج بـ 1. ورفع سليم: [[identical: 63 files]] وبعده [[live now: <h1>Plants v1]]. ورفع مقطوع: الموقع فضل على القديم.`,
          desc: R`موقع نباتات static على استضافة مشتركة، والرفع بـ [[tar]] على [[ssh]] (درس «موقع ثابت كبير: tar على ssh»). الرفعة خلصت من غير رسالة غلط، وعدد الملفات على السيرفر نفس اللي عندك. تاني يوم حد قال: صورة في المعرض نصها رمادي.
عدد الملفات بيجاوب على «كام ملف؟»، والسؤال كان «كل ملف وصل **كامل**؟». ملف اتقطع في النص ليه اسم، وبيتعدّ.
الطريقة:
1. [[ready.sh]]: ينفع أرفع دلوقتي؟ ولو لأ، مين السبب.
2. ارفع في فولدر جديد [[next]]، مش فوق الشغال.
3. [[verify.sh]]: بصمة كل ملف هنا وهناك، ومقارنة.
4. لو متطابقين بس: بدّل [[next]] مكان [[live]]، والقديم يفضل في [[prev]].`,
          example: R`bash ready.sh
find site -type f -exec md5sum {} + | head -2
tar czf - -C site . | ssh -p 2222 -i ./deploy -o BatchMode=yes -o UserKnownHostsFile=./known u742@127.0.0.1 'mkdir -p site/next && tar xzf - -C site/next'
bash verify.sh site /home/u742/site/next
bash put.sh site
bash put-changed.sh site`,
          lines: [
            R`سؤال قبل الرفع: المفتاح مقبول والسيرفر بيرد؟ بيطبع سبب واحد واضح لو لأ.`,
            R`[[md5sum]] بيقرا الملف كله ويطلّع ٣٢ حرف: بصمة للمحتوى. بايت واحد اتغيّر = بصمة تانية. [[-exec … {} +]] بيبعتله ملفات كتير في نداء واحد.`,
            R`[[-C site .]] = ادخل الفولدر وخد كل اللي جواه، والفك في [[next]]، فولدر محدش بيزوره. المسار هناك من غير [[/]] في أوله، فبيتحسب من فولدر اليوزر [[/home/u742]].`,
            R`المقارنة: [[identical]]، أو اسم كل ملف ناقص أو زيادة أو مختلف.`,
            R`الخطوات كلها مع بعض: ارفع، اثبت، بدّل. لو الإثبات فشل بيقف.`,
            R`نفس الحكاية، بس بيبعت الملفات اللي **محتواها** اتغيّر، حتى لو بنفس الاسم.`,
          ],
          try: R`في المعمل، بعد ما ترفع في [[next]]، اكتب نص صورة بإيدك: [[ssh … 'head -c 4096 > /home/u742/site/next/img/leaf-33.bin' < site/img/leaf-33.bin]]. عدّ الملفات على الطرفين، وبعدين شغّل [[verify.sh]].`,
          pre: ["vps/موقع ثابت كبير: tar على ssh", { to: "bash/diff <( ) و comm و cmp", why: R`لو لسه ماستخدمتش [[cmp]] و [[comm]]` }],
          teach: R`## المعمل

الاستضافة container فيه سيرفر SSH ويوزر عادي، والبورت مفتوح على جهازك بس:

~~~dockerfile Dockerfile
FROM alpine:3.20
RUN apk add --no-cache openssh-server && ssh-keygen -A && adduser -D -s /bin/sh u742 && passwd -u u742
RUN mkdir -p /home/u742/.ssh /home/u742/site/live && chown -R u742 /home/u742 && chmod 700 /home/u742/.ssh
CMD ["/usr/sbin/sshd", "-D", "-e", "-p", "2222"]
~~~

~~~bash make-site.sh
#!/usr/bin/env bash
# make-site.sh : موقع تجربة ٦٣ ملف، منهم اسم فيه مسافة
mkdir -p site/img site/js
echo '<h1>Plants v1</h1><script src="js/app.js"></script>' > site/index.html
echo 'console.log("v1")' > site/js/app.js
for i in $(seq -w 1 60); do head -c $((3000 + 10#$i * 400)) /dev/urandom > "site/img/leaf-$i.bin"; done
cp site/img/leaf-01.bin "site/img/leaf 01 copy.bin"
~~~

~~~bash
docker build -q -t plants-host . && docker run -d --rm --name plants-host -p 127.0.0.1:2222:2222 plants-host
bash make-site.sh
ssh-keygen -t ed25519 -N "" -C plants-deploy -f ./deploy -q      # مفتاح للرفع ده بس، في فولدر المعمل
~~~

إعدادات الاتصال في ملف واحد، وكل السكربتات بتقراه:

~~~bash conn.sh
# conn.sh : إعدادات الاتصال، بتتقري بـ source من باقي السكربتات
HOST=$__{HOST:-u742@127.0.0.1} PORT=$__{PORT:-2222}
SSH=(ssh -p "$PORT" -i ./deploy -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=5 -o UserKnownHostsFile=./known "$HOST")
~~~

| الاختيار | ليه |
|---|---|
| [[-i ./deploy]] و [[IdentitiesOnly=yes]] | المفتاح ده بس، متجرّبش مفاتيحي التانية |
| [[BatchMode=yes]] | ممنوع تسأل عن باسورد: افشل فورًا |
| [[ConnectTimeout=5]] | السيرفر الساكت ميوقّفنيش دقيقتين |
| [[UserKnownHostsFile=./known]] | بصمة سيرفر المعمل متدخلش ملفك الحقيقي |

---

## ١. «مش بيرفع»: مفتاح ولا شبكة؟

الاتنين بيخرجوا بنفس الكود، [[255]]، فالكود لوحده مبيقولش حاجة. الفرق في الرسالة:

~~~bash ready.sh
#!/usr/bin/env bash
# ready.sh : ينفع أرفع دلوقتي؟ ولو لأ، المشكلة فين
source ./conn.sh
if err=$("$__{SSH[@]}" true 2>&1 </dev/null); then echo "ready"; exit 0; fi
case $err in
  *"Permission denied"*)             echo "KEY: the server answers, this key is not accepted. Add deploy.pub in the panel";;
  *"Host key verification failed"*)  echo "HOST KEY: unknown or changed server key. Compare the fingerprint first";;
  *"refused"*)                       echo "PORT: the machine answers, nothing listens on port $PORT";;
  *"timed out"*)                     echo "NETWORK: no reply within 5s. Firewall, wrong address, or server down";;
  *"Could not resolve"*)             echo "NAME: this host name does not exist";;
  *)                                 echo "OTHER: $err";;
esac
exit 1
~~~

~~~text
(أول مرة خالص)                          HOST KEY: unknown or changed server key. Compare the fingerprint first
(بعد known، والمفتاح لسه متضافش)        KEY: the server answers, this key is not accepted. Add deploy.pub in the panel
(بعد ما ضفته)                           ready
PORT=2223 bash ready.sh                 PORT: the machine answers, nothing listens on port 2223
(docker pause plants-host)              NETWORK: no reply within 5s. Firewall, wrong address, or server down
HOST=u742@hosting.example bash ready.sh NAME: this host name does not exist
~~~

- **KEY** معناها إن الشبكة والعنوان والبورت **كلهم سليمين**. متلمسش الفايروول.
- **NETWORK** معناها إنك لسه موصلتش للمفتاح أصلًا. متعملش مفتاح جديد.
- **HOST KEY** أول مرة طبيعية: [[ssh-keyscan -p 2222 127.0.0.1 > known]]، وبعدها [[ssh-keygen -lf known]] وقارن البصمة باللي في لوحة الاستضافة. لو طلعت بعد شهور من الشغل، السيرفر اتغيّر أو حد في النص: وقف واسأل.
- لو الاتصال نجح، [[ssh]] بيرجّع كود **الأمر نفسه**: [[ssh … 'exit 7']] رجّع [[7]]. عشان كده [[255]] معناها «الاتصال» مش «الأمر».

إضافة المفتاح في المعمل (في الحقيقة: تلزق [[deploy.pub]] في اللوحة):

~~~bash
docker exec -i plants-host sh -c 'cat > /home/u742/.ssh/authorized_keys; chown u742 /home/u742/.ssh/authorized_keys; chmod 600 /home/u742/.ssh/authorized_keys' < deploy.pub
~~~

---

## ٢. العدد مش دليل

رفعت الـ ٦٣ ملف في [[next]] (سطر [[tar]] اللي في المثال)، وبعدها كتبت نص صورة واحدة بس فوق الكاملة، زي نقل وقع في النص:

~~~bash
source ./conn.sh
"$__{SSH[@]}" 'head -c 4096 > site/next/img/leaf-33.bin' < site/img/leaf-33.bin
(cd site; find . -type f | LC_ALL=C sort) > here.txt
"$__{SSH[@]}" 'cd site/next; find . -type f' < /dev/null | LC_ALL=C sort > there.txt
wc -l here.txt there.txt; comm -3 here.txt there.txt | wc -l
~~~

~~~text
  63 here.txt
  63 there.txt
 126 total
0
~~~

نفس العدد، ونفس الأسامي، و [[comm]] بيقول مفيش ولا فرق. والملف بايظ. الحجم الكلي ([[du]]) كمان بيقرّب، وبيختلف بين نظامين من غير أي مشكلة.

---

## ٣. قارن المحتوى: [[verify.sh]]

~~~bash verify.sh
#!/usr/bin/env bash
# verify.sh <local dir> <remote dir> : كل ملف وصل بنفس المحتوى؟
set -euo pipefail
export LC_ALL=C
source ./conn.sh
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
list='find . -type f -exec md5sum {} +'
(cd "$1" && eval "$list") | sed 's/^\([0-9a-f]\{32\}\) \*/\1  /' | sort -k2 > "$tmp/here"
"$__{SSH[@]}" "cd '$2' && $list" </dev/null | sort -k2 > "$tmp/there"
[ -s "$tmp/here" ] && [ -s "$tmp/there" ] || { echo "EMPTY LIST: nothing was compared"; exit 2; }
if cmp -s "$tmp/here" "$tmp/there"; then echo "identical: $(wc -l < "$tmp/here" | tr -d ' ') files"; exit 0; fi
awk '{ h = substr($0, 1, 32); f = substr($0, 35) }
     NR == FNR { here[f] = h; next }
     !(f in here)   { print "EXTRA     " f; next }
     here[f] != h   { print "DIFFERENT " f }
     { delete here[f] }
     END { for (f in here) print "MISSING   " f }' "$tmp/here" "$tmp/there" | sort
exit 1
~~~

~~~text bash verify.sh site /home/u742/site/next
DIFFERENT ./img/leaf-33.bin
exit=1
~~~

وبعد ما مسحت ملف هناك وزوّدت واحد:

~~~text
DIFFERENT ./img/leaf-33.bin
EXTRA     ./old.txt
MISSING   ./img/leaf 01 copy.bin
~~~

حتة حتة:

- [[cd]] الأول وبعده [[find .]]: عشان الأسامي تطلع [[./img/…]] على الطرفين. لو كتبت المسار الكامل كل السطور هتختلف.
- **الـ [[sed]] ده مش زينة.** نفس الملف، ونفس البصمة، وسطرين مختلفين:

~~~text
e26d35ce95912f8b8e3c75c7a27eae54 *index.html      (Git Bash على ويندوز)
e26d35ce95912f8b8e3c75c7a27eae54  index.html      (السيرفر)
~~~

  النجمة = «قريته binary». من غير ما نشيلها [[cmp]] هيقول إن **كل** الملفات مختلفة. لو فحص قالك «كله غلط»، شك في الفحص الأول.
- [[sort -k2]] مع [[LC_ALL=C]]: ترتيب بالاسم، ونفس الترتيب على أي جهاز.
- [[cmp -s]]: الملفين متطابقين بايت ببايت؟ من غير كلام، كود الخروج بس.
- [[awk]] بيشتغل لو فيه فرق: بيحفظ اللي هنا، ويقارن اللي هناك، واللي فضل في الآخر = ناقص.
- [[</dev/null]] على [[ssh]]: عشان ميسحبش الـ stdin بتاع السكربت.

**حاول تكسره:** أخطر فحص هو اللي بيقول «تمام» وهو مشافش حاجة. قايمتين فاضيين متطابقين!

~~~text
bash verify.sh site /home/u742/nothing    sh: cd: line 0: can't cd to /home/u742/nothing: No such file or directory   exit=2
bash verify.sh فولدر-فاضي …/next          EMPTY LIST: nothing was compared                                            exit=2
~~~

[[pipefail]] مسك الأولى، وسطر [[-s]] مسك التانية.

---

## ٤. متبدّلش غير بعد الإثبات: [[put.sh]]

~~~bash put.sh
#!/usr/bin/env bash
# put.sh <local dir> : يرفع لفولدر جديد، ويثبت إنه وصل، وبعدين يبدّل
set -euo pipefail
source ./conn.sh
R=/home/u742/site
"$__{SSH[@]}" "mkdir $R/uploading" </dev/null || { echo "LOCKED: another upload is running, or one died. If nobody is uploading: rmdir $R/uploading"; exit 3; }
trap '"$__{SSH[@]}" "rmdir $R/uploading" </dev/null' EXIT
"$__{SSH[@]}" "rm -rf $R/next && mkdir -p $R/next" </dev/null
tar czf - -C "$1" . | "$__{SSH[@]}" "tar xzf - -C $R/next"
bash verify.sh "$1" "$R/next"
"$__{SSH[@]}" "set -e; cd $R; rm -rf prev; if [ -e live ]; then mv live prev; fi; mv next live" </dev/null
echo "live now: $("$__{SSH[@]}" "grep -o '<h1>[^<]*' $R/live/index.html" </dev/null)"
~~~

~~~text bash put.sh site
identical: 63 files
live now: <h1>Plants v1
~~~

- [[set -e]] هو اللي بيحمي الموقع: [[verify.sh]] لو خرج بـ 1، سطر التبديل مبيتنفذش.
- [[mkdir $R/uploading]] علامة «فيه رفع شغال». [[mkdir]] بينجح لواحد بس، حتى لو اتنين كتبوه في نفس اللحظة. من غيرها رفعتين مع بعض (انت وزميلك، أو انت والـ CI) هيمسحوا [[next]] من تحت بعض، وممكن التانية تمسح بعد ما الأولى اتأكدت وقبل ما تبدّل. جرّبت الاتنين مع بعض (في آخر التجارب، بعد التمرين التالت، فالموقع كان بقى ٦٤ ملف ونسخة v3):

~~~text
B mkdir: can't create directory '/home/u742/site/uploading': File exists
B LOCKED: another upload is running, or one died. If nobody is uploading: rmdir /home/u742/site/uploading
A identical: 64 files
A live now: <h1>Plants v3
~~~

- [[trap … EXIT]] بيشيل العلامة لما السكربت يخلص، نجح أو فشل. لو النت قطع خالص هتفضل، والرسالة بتقولك تشيلها إزاي.

وجرّبت أقطع الـ stream بعد ٩٠ ألف بايت ([[| head -c 90000 |]] في النص، التمرين الرابع):

~~~text
tar: -: Cannot write: Broken pipe
tar: Error is not recoverable: exiting now
tar: unexpected end of file
tar: short read
exit=1
~~~

والموقع فضل على النسخة اللي كانت شغالة. والرجوع للي قبله تبديل عكسي على السيرفر:

~~~bash
ssh … 'set -e; cd /home/u742/site; mv live bad; mv prev live; mv bad prev'
~~~

**حدود الطريقة:** بين الـ [[mv]] الأولى والتانية فيه لحظة مفيهاش [[live]]. على موقع static عليه زحمة استخدم رابط (symlink) بيتبدّل مرة واحدة (مشروع «نشر بنسخ ورجوع» في تاب bash). لو الموقع PHP متستخدمش الرابط قبل ما تقرا «الغلطة اللي حصلت» في مشروع [[ship.sh]] آخر الوحدة دي. وفي استضافة مبتسمحش تغيّر اسم [[public_html]] بدّل اللي جواه، زي درس «موقع ثابت كبير».

و [[md5]] هنا لكشف **التلف** بس. لو خايف من حد بيغيّر الملفات قصدًا استخدم [[sha256sum]] (نفس السكربت، والبصمة ٦٤ حرف فـ [[32]] تبقى [[64]] و [[35]] تبقى [[67]]).

---

## ٥. البدايل

| البديل | ليه لأ هنا |
|---|---|
| عدد الملفات أو [[du]] | ملف مقطوع بيتعدّ |
| الحجم لكل ملف | بيمسك المقطوع، ومبيمسكش تعديل بنفس الطول |
| [[rsync -c]] | ممتاز ومش محتاج كل ده، بس مش موجود في Git Bash ولا في كل استضافة |
| تفتح الموقع وتبص | هتبص على خمس صور من ستين |
| [[md5sum -c]] على السيرفر | شغال، بس مبيقولكش على الملفات **الزيادة** |

---

## الخلاصة

| السؤال | الأداة |
|---|---|
| مفتاح ولا شبكة؟ | رسالة [[ssh]] مع [[BatchMode]] و [[ConnectTimeout]] |
| وصل كام ملف؟ | [[find | wc -l]]، ومش كفاية |
| كل ملف سليم؟ | [[md5sum]] على الطرفين و [[cmp]] |
| إمتى أبدّل؟ | بعد [[identical]] بس |`,
          deep: {
            why: R`«مفيش رسالة غلط» و «العدد مظبوط» الاتنين بيبقوا صح والموقع بايظ. ملف JS مقطوع بيوقّع الصفحة كلها، وصورة مقطوعة بيلاقيها عميل بعد أسبوع. المقارنة الكاملة بتاخد ثواني، ومفيش بعدها «يمكن».`,
            how: R`البصمة بتتحسب من كل بايت في الملف، على كل طرف لوحده، واللي بيتنقل على الشبكة سطر لكل ملف مش الملف. فمقارنة موقع كبير بتكلّف قراية الديسك بس. والقايمتين بنفس الشكل ونفس الترتيب، فـ [[cmp]] بيقول نعم أو لأ، و [[awk]] بيقول مين.`,
            when: R`أي نقل ملفات مش بـ [[rsync]]: موقع static، نسخة احتياطية قبل ما تمسح الأصل، نقل صور لسيرفر جديد. وقبل أي [[rm]] للنسخة القديمة.`,
            mistakes: R`- تعدّ الملفات وتقول «وصل».
- تقارن بعد ما بدّلت، مش قبل.
- تنسى نجمة Git Bash فكل حاجة تبان مختلفة.
- قايمتين فاضيين = «متطابق».
- تعمل مفتاح جديد والمشكلة في البورت.
- تفك الأرشيف فوق الموقع الشغال.`,
          },
          sol: R`[[find | wc -l]] على الطرفين [[63]]، و [[comm -3]] بيقول صفر فروق. [[verify.sh]] قال [[DIFFERENT ./img/leaf-33.bin]] وخرج بـ 1، ولو كان جوه [[put.sh]] مكانش هيبدّل.

اتجرّب من Git Bash على ويندوز 11 لـ [[alpine:3.20]] فيه OpenSSH (المفتاح في فولدر المعمل). اليوزر والموقع مخترعين.`,
          ref: [
            { t: "ssh_config(5): BatchMode, ConnectTimeout, IdentitiesOnly", url: "https://man.openbsd.org/ssh_config" },
            { t: "ssh(1): exit status (255 on error)", url: "https://man.openbsd.org/ssh" },
            { t: "md5sum(1)", url: "https://man7.org/linux/man-pages/man1/md5sum.1.html" },
            { t: "cmp(1)", url: "https://man7.org/linux/man-pages/man1/cmp.1.html" },
            { t: "comm(1)", url: "https://man7.org/linux/man-pages/man1/comm.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا الرسالة:** لكل واحدة قول السبب، وأول حاجة تعملها، وحاجة **متعملهاش**: (أ) [[Permission denied (publickey)]] (ب) [[Connection refused]] (ج) [[Connection timed out during banner exchange]] (د) [[Host key verification failed]] بعد ست شهور شغل.`, done: R`أربع إجابات، وفي كل واحدة «متعملش» منطقية.`, sol: R`~~~text
(أ) وصلت للسيرفر والمفتاح مش مقبول.   ضيف deploy.pub في اللوحة، واتأكد من اسم اليوزر   |  متلمسش الفايروول
(ب) الجهاز بيرد ومفيش حاجة على البورت. راجع رقم البورت في اللوحة                       |  متعملش مفتاح جديد
(ج) الاتصال اتفتح والسيرفر ساكت.       استنى وجرّب، وبعدين اسأل الاستضافة               |  متعيدش الرفع في لوب
(د) بصمة السيرفر غير اللي عندك.        قارنها باللي في لوحة الاستضافة                  |  متمسحش سطر known_hosts على طول
~~~

الغلطة الشائعة في (د): تعمل اللي الرسالة بتقترحه وتمسح السطر. لو الاستضافة فعلًا غيّرت السيرفر هتلاقي إعلان أو بصمة جديدة في اللوحة. لو مفيش، ممكن حد في النص بيستقبل ملفاتك.` },
            { lvl: 'تطبيق', t: R`**صلّح البايظ:** السكربت ده بيقول «upload OK» دايمًا: [[[ "$(find site -type f | wc -l)" = "$(find t2 -type f | wc -l)" ] && echo "upload OK"]]. اثبت إنه غلط بنسخة محلية ([[cp -r site t2]]) فيها ملف مقطوع، وصلّحه بسطر أو اتنين من غير ssh.`, done: R`القديم بيقول OK على النسخة البايظة، والجديد بيقول اسم الملف.`, sol: R`~~~bash
cp -r site t2; head -c 100 site/img/leaf-10.bin > t2/img/leaf-10.bin
[ "$(find site -type f | wc -l)" = "$(find t2 -type f | wc -l)" ] && echo "upload OK"
diff <(cd site && find . -type f -exec md5sum {} + | LC_ALL=C sort -k2) \
     <(cd t2   && find . -type f -exec md5sum {} + | LC_ALL=C sort -k2) && echo "really OK"
~~~

~~~text الناتج
upload OK
11c11
< 66be7a64a356a08e842f4f44261654b6 *./img/leaf-10.bin
---
> e8150d4897150ba125e97f4c7603bc61 *./img/leaf-10.bin
~~~

- الاتنين على نفس الجهاز، فمش محتاجين نشيل النجمة.
- [[<( )]] بيخلي ناتج الأمر يتقري كأنه ملف (درس «diff <( ) و comm و cmp»).
- [[really OK]] مطلعتش لأن [[diff]] خرج بـ 1. ولو الفولدرين فاضيين هتطلع! ده نفس فخ القايمتين الفاضيين، وعشان كده [[verify.sh]] فيه [[-s]].` },
            { lvl: 'تطبيق', t: R`**ابني [[put-changed.sh]]:** الموقع ٦٠ صورة وبتعدّل سطر واحد. ابعت الملفات اللي محتواها اتغيّر أو الجديدة بس، فوق **نسخة** من اللي شغال، واثبت، وبدّل. وجرّب حالة ملف اتمسح عندك.`, done: R`بيطبع [[send]] للمتغيّر بس، ومرة تانية [[nothing to send]]، وملف ممسوح عندك بيوقف التبديل بـ [[EXTRA]].`, sol: R`~~~bash put-changed.sh
#!/usr/bin/env bash
# put-changed.sh <local dir> : يبعت اللي محتواه اتغيّر أو جديد بس، فوق نسخة من اللي شغال
set -euo pipefail
export LC_ALL=C
source ./conn.sh
R=/home/u742/site
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
list='find . -type f -exec md5sum {} +'
(cd "$1" && eval "$list") | sed 's/^\([0-9a-f]\{32\}\) \*/\1  /' | sort > "$tmp/here"
"$__{SSH[@]}" "cd $R/live && $list" </dev/null | sort > "$tmp/there"
[ -s "$tmp/here" ] && [ -s "$tmp/there" ] || { echo "EMPTY LIST"; exit 2; }
comm -23 "$tmp/here" "$tmp/there" | cut -c35- > "$tmp/send"
[ -s "$tmp/send" ] || { echo "nothing to send"; bash verify.sh "$1" "$R/live"; exit; }
sed 's/^/send /' "$tmp/send"
"$__{SSH[@]}" "mkdir $R/uploading" </dev/null || { echo "LOCKED: another upload is running, or one died"; exit 3; }
trap '"$__{SSH[@]}" "rmdir $R/uploading" </dev/null; rm -rf "$tmp"' EXIT
"$__{SSH[@]}" "rm -rf $R/next && cp -a $R/live $R/next" </dev/null
tar czf - -C "$1" -T "$tmp/send" | "$__{SSH[@]}" "tar xzf - -C $R/next"
bash verify.sh "$1" "$R/next"
"$__{SSH[@]}" "set -e; cd $R; rm -rf prev; mv live prev; mv next live" </dev/null
echo "live now: $("$__{SSH[@]}" "grep -o '<h1>[^<]*' $R/live/index.html" </dev/null)"
~~~

~~~text الناتج (غيّرت صورة وصفحة، وزوّدت ملف)
send ./img/leaf-20.bin
send ./img/new leaf.txt
send ./index.html
identical: 64 files
live now: <h1>Plants v2
~~~

- الترتيب هنا بالسطر كله ([[sort]] من غير [[-k2]]) لأن [[comm]] بيقارن السطر كله: بصمة واسم مع بعض. فملف بنفس الاسم وبصمة تانية بيبان «عندك بس». ده الفرق عن مقارنة الأسامي.
- [[cut -c35-]] = من الحرف ٣٥: بعد ٣٢ حرف بصمة ومسافتين.
- [[cp -a live next]] على السيرفر نفسه: الستين صورة مبيتنقلوش على النت.
- ملف مسحته عندك:

~~~text
send ./index.html
EXTRA     ./img/leaf-05.bin
exit=1
~~~

السكربت وقف ومبدّلش، ومامسحش من نفسه. القرار ليك: امسحه من [[next]]، أو ارفع كله بـ [[put.sh]]. الغلطة الشائعة: تخلّي السكربت يمسح أي زيادة لوحده، ويوم ما تشغّله من الفولدر الغلط يمسح الموقع.` },
            { lvl: 'تحدي', t: R`**اكسر [[put.sh]]:** اقطع الـ stream في نص الرفع، واتأكد إن الموقع متلمسش. وبعدين فكّر: لو شلت سطر [[verify.sh]]، إيه القطع اللي لسه [[set -o pipefail]] هيمسكه، وإيه اللي هيعدّي منه؟`, done: R`الموقع على النسخة القديمة بعد القطع، وكتبت مثال واحد على الأقل بيعدّي من [[pipefail]].`, sol: R`~~~bash
sed 's/tar czf - -C "$1" . |/tar czf - -C "$1" . | head -c 90000 |/' put.sh > put-cut.sh
bash put-cut.sh site; echo "exit=$?"
~~~

~~~text الناتج
tar: -: Cannot write: Broken pipe
tar: Error is not recoverable: exiting now
tar: unexpected end of file
tar: short read
exit=1
~~~

[[pipefail]] بيمسك أي أمر في السلسلة خرج بغلط، والـ [[tar]] على الناحيتين خرجوا بغلط هنا. اللي بيعدّي منه: حاجة محدش بلّغ عنها.

- ملف اتعدّل على السيرفر بعد الفك (حد تاني، أو سكربت الاستضافة).
- ملف نسيت تزوّده في قايمة [[tar]]: مفيش غلط، هو بس مش موجود.
- أداة بتنقل وبتخرج بـ 0 وهي متخطية ملفات.

[[pipefail]] بيقول «محدش اشتكى». [[verify.sh]] بيقول «هما هما». محتاج الاتنين.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`export LC_ALL=C
mkdir -p site/img; for i in 1 2 3; do head -c $((i * 5000)) /dev/urandom > "site/img/leaf $i.bin"; done; echo hi > site/index.html
cp -r site there; head -c 4096 "site/img/leaf 2.bin" > "there/img/leaf 2.bin"
echo "count: $(find site -type f | wc -l | tr -d ' ') $(find there -type f | wc -l | tr -d ' ')"
rm there/index.html; echo x > there/old.txt
list() { (cd "$1" && find . -type f -exec md5sum {} +) | sed 's/^\([0-9a-f]\{32\}\) \*/\1  /' | sort -k2; }
list site > a.txt; list there > b.txt
awk '{ h = substr($0, 1, 32); f = substr($0, 35) }
     NR == FNR { here[f] = h; next }
     !(f in here)   { print "EXTRA     " f; next }
     here[f] != h   { print "DIFFERENT " f }
     { delete here[f] }
     END { for (f in here) print "MISSING   " f }' a.txt b.txt | sort`, expect: [R`count: 4 4`, R`DIFFERENT ./img/leaf 2.bin`, R`EXTRA     ./old.txt`, R`MISSING   ./index.html`] },
          ],
        },
      ]
    }
]);
