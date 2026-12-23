// تكملة تاب sshc: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/sshc/01.js (شرح حقول الدرس في أوله)
MORE("sshc", [
  {
    t: "SOCKS والشهادات وتأمين السيرفر",
    l: 1,
    n: "بروكسي من غير VPN، وشهادات بدل نسخ المفاتيح، ومفاتيح ليها حدود، و Match، وفحص السيرفر",
    items: [
      {
        cmd: "ssh -D",
        title: "SOCKS proxy: شوف الشبكة الداخلية من جهازك",
        desc: R`[[ssh -D 1080]] بيفتح على جهازك SOCKS proxy على البورت 1080، وأي برنامج يكلّمه بيطلع للنت **من ناحية السيرفر**. فتفتح لوحة تحكم داخلية أو API مش مكشوف للنت من متصفحك، من غير VPN ومن غير ما تعمل [[-L]] لكل خدمة.

اتجرّب على ٣ containers [[ubuntu:24.04]] و nginx: جهاز ([[laptop]])، وسيرفر ([[b2a-srv]]) عليه OpenSSH 9.6، وموقع داخلي ([[b2a-web]]) السيرفر بس اللي يوصله.`,
        example: R`ssh -f -N -D 1080 deploy@b2a-srv
ss -tlnp | grep 1080
curl -s --socks5-hostname 127.0.0.1:1080 http://b2a-web/ | grep -o "<title>.*</title>"
curl -sS -m 5 --socks5 127.0.0.1:1080 http://b2a-web/
# in ~/.ssh/config:
Host lab-socks
    HostName b2a-srv
    User deploy
    DynamicForward 1080`,
        try: "افتح [[ssh -D 1080]] لسيرفرك، وفي Firefox: Settings ثم Network Settings ثم Manual proxy ثم SOCKS Host [[127.0.0.1]] بورت [[1080]] و SOCKS v5، وفعّل «Proxy DNS when using SOCKS v5». افتح موقع يعرض الـ IP بتاعك وقارنه من غير البروكسي.",
        flag: "script",
        deep: {
          why: "عندك Grafana و RabbitMQ admin و Kibana على الشبكة الداخلية للسيرفر، ومش مكشوفين للنت (وده الصح). [[-L]] محتاج سطر لكل خدمة وبورت. [[-D]] بروكسي واحد وكل حاجة وراه بتتفتح بأساميها الداخلية.",
          how: R`[[-D 1080]] (D = dynamic): ssh بيسمع على [[127.0.0.1:1080]] على جهازك ويتكلم بروتوكول SOCKS. البرنامج بيقول للبروكسي «وصّلني بـ [[b2a-web:80]]»، و ssh يبعت الطلب ده جوه الاتصال المشفّر، والسيرفر هو اللي يفتح الاتصال الحقيقي. فالموقع الداخلي شايف الطلب جاي من السيرفر.

[[-f]] اشتغل في الخلفية بعد الدخول، و [[-N]] متشغّلش أمر (tunnel بس).

DNS: [[--socks5-hostname]] (أو [[socks5h://]]) بيبعت **الاسم** للبروكسي فالسيرفر هو اللي يحلّه، وده اللي محتاجه للأسامي الداخلية. [[--socks5]] بيحل الاسم على جهازك الأول، فالاسم الداخلي بيفشل. نفس الفكرة في Firefox: «Proxy DNS when using SOCKS v5».

في config: [[DynamicForward 1080]] = [[-D 1080]]. والبروكسي بيسمع على localhost بس افتراضيًا؛ [[-D 0.0.0.0:1080]] بيخلي أي حد على شبكتك يستخدمه، فمتعملهاش.

السيرفر لازم يسمح: لو [[AllowTcpForwarding no]] في sshd_config، الاتصال بيقوم بس كل طلب بيترفض بـ [[administratively prohibited]].`,
          when: "لوحات إدارة داخلية، و APIs داخلية للتجربة، وتشوف موقع زي ما بيظهر من بلد السيرفر. شرح SOCKS نفسه في درس [[socks_proxy]] في تاب الشبكات بعمق.",
          mistakes: R`[[--socks5]] بدل [[--socks5-hostname]] مع اسم داخلي: [[Could not resolve host]]. و [[-D 0.0.0.0:1080]] فتبقى بروكسي مفتوح للشبكة. وتفتكره VPN: البرامج اللي مش متظبطة على البروكسي بتطلع عادي من جهازك.`
        },
        teach: R`## الفكرة: بروكسي على جهازك، والطلب بيطلع من السيرفر

~~~text المعمل
laptop  ──ssh (مشفّر)──►  b2a-srv  ──HTTP──►  b2a-web
(البروكسي على 1080)       (بيفتح الاتصال)      (داخلي: السيرفر بس يوصله)
~~~

الـ [[laptop]] على شبكة مع السيرفر بس. الـ [[b2a-web]] على شبكة تانية مع السيرفر بس. من الـ laptop مباشرة:

~~~text الناتج
curl: (6) Could not resolve host: b2a-web
~~~

---

## ١. [[ssh -f -N -D 1080 deploy@b2a-srv]]

| الحتة | معناها |
|---|---|
| [[-D 1080]] | D = dynamic: افتح SOCKS proxy على البورت 1080 عندي |
| [[-N]] | متشغّلش أمر على السيرفر، الاتصال للـ tunnel بس |
| [[-f]] | بعد ما تدخل، روح للخلفية ورجّعلي الترمنال |
| [[deploy@b2a-srv]] | اليوزر والسيرفر |

الأمر بيرجع على طول من غير ناتج.

---

## ٢. [[ss -tlnp | grep 1080]]: البروكسي سامع؟

[[ss]] بيعرض الاتصالات: [[-t]] TCP، و [[-l]] اللي سامعة (listening)، و [[-n]] أرقام مش أسامي، و [[-p]] اسم البرنامج. و [[grep 1080]] يفلتر:

~~~text الناتج
LISTEN 0      128        127.0.0.1:1080       0.0.0.0:*    users:(("ssh",pid=48,fd=5))
LISTEN 0      128            [::1]:1080          [::]:*    users:(("ssh",pid=48,fd=4))
~~~

- [[127.0.0.1:1080]] و [[[::1]:1080]]: على localhost بس (IPv4 و IPv6)، يعني جهازك بس اللي يستخدمه.
- [[ssh]] و [[pid=48]]: البرنامج اللي فاتحه. ده الرقم اللي هتقفله بيه بعدين: [[kill 48]].

---

## ٣. [[curl --socks5-hostname]]: الطلب عبر البروكسي

~~~bash
curl -s --socks5-hostname 127.0.0.1:1080 http://b2a-web/ | grep -o "<title>.*</title>"
~~~

- [[--socks5-hostname 127.0.0.1:1080]]: ابعت الطلب للبروكسي، **وابعت الاسم زي ما هو** (السيرفر يحلّه).
- [[-s]] من غير شريط التقدم.
- [[grep -o "<title>.*</title>"]]: [[-o]] يطبع الجزء المطابق بس، و [[.*]] أي حاجة.

~~~text الناتج
<title>Welcome to nginx!</title>
~~~

والموقع الداخلي شاف الطلب جاي من IP السيرفر على الشبكة الداخلية، مش من الـ laptop:

~~~text لوج nginx في b2a-web
172.25.0.2 - - [..] "GET / HTTP/1.1" 200 896 "-" "curl/8.5.0" "-"
~~~

[[172.25.0.2]] هو [[b2a-srv]] على الشبكة الداخلية.

---

## ٤. [[--socks5]] من غير hostname

~~~bash
curl -sS -m 5 --socks5 127.0.0.1:1080 http://b2a-web/
~~~

~~~text الناتج
curl: (97) Could not resolve host: b2a-web
~~~

[[--socks5]] بيحل الاسم **على جهازك** الأول، وجهازك ميعرفش [[b2a-web]]. الفرق:

| الخيار | مين بيحل الاسم | للأسامي الداخلية |
|---|---|---|
| [[--socks5]] | جهازك | ✗ |
| [[--socks5-hostname]] أو [[socks5h://]] | السيرفر | ✓ |

[[-sS]]: ساكت بس اطبع الأخطاء. [[-m 5]]: استنى ٥ ثواني بالكتير.

---

## ٥. في الـ config

~~~text
Host lab-socks
    HostName b2a-srv
    User deploy
    DynamicForward 1080
~~~

[[DynamicForward 1080]] = [[-D 1080]]. [[ssh -G lab-socks]] أكد:

~~~text الناتج
user deploy
hostname b2a-srv
dynamicforward 1080
~~~

فـ [[ssh -f -N lab-socks]] بيفتح نفس البروكسي.

---

## ٦. لو السيرفر قافل الـ forwarding

لما حطينا [[AllowTcpForwarding no]] في sshd_config (درس [[sshd Match و ssh-audit]])، الاتصال قام، بس الطلب اترفض:

~~~text الناتج
curl: (97) connection to proxy closed
channel 2: open failed: administratively prohibited: open failed
~~~

السطر التاني من لوج ssh على الجهاز ([[-E /tmp/d.log]] بيكتب اللوج في ملف). [[administratively prohibited]] = السيرفر رافض بإعداده.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| بروكسي | [[ssh -f -N -D 1080 server]] |
| الأسامي الداخلية تتحل | [[--socks5-hostname]] أو [[socks5h://]] أو «Proxy DNS» في Firefox |
| دايمًا | [[DynamicForward 1080]] في الـ config |
| تقفله | [[kill PID]] بالرقم اللي ظهر في [[ss -tlnp]] |`,
        lines: [
          R`افتح SOCKS proxy على 1080 في الخلفية من غير أمر.`,
          R`اتأكد إنه سامع على localhost.`,
          R`اطلب الموقع الداخلي عبر البروكسي، والسيرفر يحل الاسم.`,
          R`نفس الطلب بس جهازك يحل الاسم: بيفشل.`,
          R`Host اسمه [[lab-socks]].`,
          R`السيرفر.`,
          R`اليوزر.`,
          R`= [[-D 1080]].`
        ],
        sol: R`في المعمل: [[ss -tlnp]] وراني [[127.0.0.1:1080]] و [[[::1]:1080]] لـ [[ssh]]، و [[--socks5-hostname]] جاب [[<title>Welcome to nginx!</title>]] من [[b2a-web]] اللي الجهاز مايشوفوش، و [[--socks5]] قال [[curl: (97) Could not resolve host: b2a-web]].

في Firefox نفس الحكاية: من غير «Proxy DNS when using SOCKS v5» الأسامي الداخلية مش هتفتح، والمواقع العامة هتظهر بـ IP السيرفر.`
      },
      {
        cmd: "شهادات المستخدمين",
        title: "SSH certificates: مفتاح موقّع بصلاحية ٨ ساعات",
        desc: R`بدل ما تنسخ المفتاح العام بتاع كل واحد في [[authorized_keys]] على كل سيرفر، بتعمل CA (مفتاح توقيع) مرة، والسيرفرات بتثق فيه بسطر [[TrustedUserCAKeys]]. وكل ما حد محتاج يدخل، الـ CA بيوقّع مفتاحه بشهادة ليها اسم يوزر ومدة صلاحية.

اتجرّب بـ OpenSSH 9.6 في containers [[ubuntu:24.04]]: شهادة لـ [[deploy]] بـ [[-V +8h]] دخلت، وبيوزر تاني اترفضت، والمنتهية اترفضت.`,
        example: R`ssh-keygen -t ed25519 -f user_ca -C "user-ca"
ssh-keygen -s user_ca -I ali@laptop -n deploy -V +8h ~/.ssh/id_ed25519.pub
ssh-keygen -Lf ~/.ssh/id_ed25519-cert.pub
# on the server:
echo "TrustedUserCAKeys /etc/ssh/user_ca.pub" | sudo tee /etc/ssh/sshd_config.d/10-ca.conf
sudo sshd -t && sudo systemctl reload ssh
ssh deploy@b2a-srv`,
        try: "في containers تجربة: اعمل CA ووقّع مفتاحك بـ [[-V +5m]]، وادخل، واستنى ٦ دقايق وجرّب تاني. وبعدين وقّع بـ [[-n admin]] وجرّب تدخل بـ deploy.",
        flag: "script",
        deep: {
          why: "فريق ١٠ أشخاص و ٢٠ سيرفر = ٢٠٠ سطر authorized_keys. حد ساب الشركة؟ لازم تلف على الـ ٢٠ تمسح سطره، ولو نسيت واحد فاضل يدخل للأبد. بالشهادات: السيرفر بيثق في الـ CA بس، والشهادة بتنتهي لوحدها بعد ساعات.",
          how: R`الـ CA مجرد مفتاح ssh عادي ([[user_ca]]) بتحفظه في مكان آمن. [[ssh-keygen -s user_ca]] (s = sign) بيوقّع المفتاح العام بتاعك ويطلّع ملف [[id_ed25519-cert.pub]] جنبه. ssh بيلاقيه لوحده ويبعته مع المفتاح.

جوه الشهادة: [[-I]] (key ID) اسم بيظهر في لوج السيرفر عشان تعرف مين دخل، و [[-n]] (principals) اليوزرز المسموح يدخل بيهم (مفصولين بفاصلة)، و [[-V]] الصلاحية ([[+8h]] من دلوقتي لـ ٨ ساعات، أو [[-2h:-1h]] من لـ). و [[-O]] بيزوّد قيود زي [[source-address=10.0.0.0/8]] أو [[no-port-forwarding]].

السيرفر: [[TrustedUserCAKeys]] بيشاور على المفتاح **العام** بتاع الـ CA. أي شهادة موقّعة منه، وصالحة دلوقتي، وفيها اسم اليوزر اللي بتدخل بيه في الـ principals = دخول، من غير authorized_keys. ولو حد اتسرّبت شهادته قبل ما تنتهي: [[RevokedKeys]] في sshd_config بملف فيه المفاتيح الملغية.

الـ CA بيتحفظ بعيد عن السيرفرات (Vault أو Teleport أو step-ca بيعملوا ده أوتوماتيك مع تسجيل دخول الشركة)، لأن اللي معاه الـ CA يدخل أي سيرفر.`,
          when: "أكتر من ٣ أشخاص أو ١٠ سيرفرات. وأي مكان محتاج تسحب الوصول بسرعة أو تدّي وصول مؤقت (contractor، أو on-call لليلة).",
          mistakes: R`تحط مفتاح الـ CA **الخاص** على السيرفر بدل العام. وتنسى [[-n]]: الشهادة بتطلع [[Principals: (none)]]، و sshd 9.6 رفضها في المعمل بـ [[Certificate lacks principal list]] (أدوات تانية أو [[AuthorizedPrincipalsFile]] ممكن تتعامل معاها بشكل مختلف، فاكتب [[-n]] دايمًا). وتعمل شهادات بصلاحية سنين فترجع لنفس مشكلة المفاتيح الدايمة.`
        },
        teach: R`## الفكرة: السيرفر بيثق في «ختم»، مش في كل مفتاح لوحده

| | authorized_keys | الشهادات |
|---|---|---|
| السيرفر بيعرف | مفتاح كل واحد | مفتاح الـ CA بس |
| موظف جديد | تنسخ مفتاحه على كل سيرفر | توقّع مفتاحه مرة |
| حد مشي | تمسحه من كل سيرفر | شهادته بتنتهي لوحدها |
| مين دخل؟ | بصمة مفتاح | اسم واضح في اللوج ([[-I]]) |

---

## ١. الـ CA: مفتاح عادي

~~~bash
ssh-keygen -t ed25519 -f user_ca -C "user-ca"
~~~

بيطلّع ملفين: [[user_ca]] (الخاص، **ده الكنز**) و [[user_ca.pub]] (العام، ده اللي بيروح السيرفرات). [[-C]] تعليق بس. (في المعمل زودنا [[-N ""]] عشان من غير passphrase؛ في الحقيقة الـ CA ليه passphrase قوي.)

---

## ٢. التوقيع

~~~bash
ssh-keygen -s user_ca -I ali@laptop -n deploy -V +8h ~/.ssh/id_ed25519.pub
~~~

| الحتة | معناها |
|---|---|
| [[-s user_ca]] | وقّع بالـ CA ده (s = sign) |
| [[-I ali@laptop]] | key ID: الاسم اللي هيظهر في لوج السيرفر |
| [[-n deploy]] | principals: اليوزرز المسموح يدخل بيهم |
| [[-V +8h]] | صالحة من دلوقتي لـ ٨ ساعات |
| [[~/.ssh/id_ed25519.pub]] | المفتاح العام اللي بنوقّعه |

~~~text الناتج
Signed user key /root/.ssh/id_ed25519-cert.pub: id "ali@laptop" serial 0 for deploy valid from 2026-10-27T22:38:00 to 2026-10-28T06:39:13
~~~

الشهادة اتحطت جنب المفتاح باسم [[-cert.pub]]، و ssh بيدوّر عليها هناك لوحده. والـ [[valid from]] قبل دلوقتي بدقيقة تقريبًا عشان لو ساعة السيرفر متأخرة شوية.

---

## ٣. [[ssh-keygen -Lf]]: إيه اللي جوه الشهادة؟

[[-L]] اعرض الشهادة، و [[-f]] الملف:

~~~text الناتج
        Type: ssh-ed25519-cert-v01@openssh.com user certificate
        Signing CA: ED25519 SHA256:bkq7p66SZrh2YCa/Mjq40hll79mDUaBUQdc8I978HGk (using ssh-ed25519)
        Key ID: "ali@laptop"
        Serial: 0
        Valid: from 2026-10-27T22:38:00 to 2026-10-28T06:39:13
        Principals:
                deploy
        Critical Options: (none)
        Extensions:
                permit-X11-forwarding
                permit-agent-forwarding
                permit-port-forwarding
                permit-pty
                permit-user-rc
~~~

- [[user certificate]]: شهادة يوزر (فيه نوع تاني للسيرفرات، الدرس الجاي).
- [[Signing CA]]: بصمة الـ CA اللي وقّع.
- [[Serial]]: رقم تقدر تلغي بيه شهادة بعينها ([[-z]] وقت التوقيع بيحدده).
- [[Critical Options]]: قيود بـ [[-O]] (زي [[source-address]]). هنا مفيش.
- [[Extensions]]: المسموح، وده الافتراضي. [[-O no-port-forwarding]] مثلًا بيشيل واحدة.

---

## ٤. السيرفر

~~~bash
echo "TrustedUserCAKeys /etc/ssh/user_ca.pub" | sudo tee /etc/ssh/sshd_config.d/10-ca.conf
sudo sshd -t && sudo systemctl reload ssh
~~~

- [[TrustedUserCAKeys]]: «أي شهادة موقّعة من المفتاح ده مقبولة». الملف ده نسخة من [[user_ca.pub]] (العام).
- [[tee]] عشان الكتابة محتاجة sudo. وملف في [[sshd_config.d]] (أوبونتو بيقراهم في أول الإعدادات).
- [[sshd -t]]: افحص الإعدادات، و [[&&]]: لو سليمة اعمل reload. (في المعمل مفيش systemd، فعملنا [[kill -HUP]] لـ sshd بالـ PID بتاعه، وده نفس اللي reload بيعمله.)

وشلنا [[authorized_keys]] بتاع deploy خالص، ودخلنا:

~~~text الناتج
logged in as deploy with cert
~~~

ولوج السيرفر:

~~~text الناتج
Accepted publickey for deploy from 172.24.0.3 port 56758 ssh2: ED25519-CERT SHA256:MR5pl2Yy/hYwFuo4OLCFLJIsRKxESyR2CjSqg34sJe4 ID ali@laptop (serial 0) CA ED25519 SHA256:bkq7p66SZrh2YCa/Mjq40hll79mDUaBUQdc8I978HGk
~~~

[[ED25519-CERT]] و [[ID ali@laptop]]: دخل بشهادة، وعارفين مين.

---

## ٥. إمتى بيرفض؟

| التجربة | لوج السيرفر |
|---|---|
| [[ssh admin@b2a-srv]] بشهادة principal بتاعها [[deploy]] | [[Certificate invalid: name is not a listed principal]] |
| شهادة اتوقّعت بـ [[-V -2h:-1h]] (خلصت من ساعة) | [[Certificate invalid: expired]] |

وفي الحالتين الجهاز بيشوف بس [[Permission denied (publickey,password)]]، فالسبب الحقيقي دايمًا في لوج السيرفر.

---

## الخلاصة

1. [[ssh-keygen -s CA -I اسم -n يوزرز -V مدة key.pub]] بيطلّع [[key-cert.pub]].
2. السيرفر: [[TrustedUserCAKeys ca.pub]].
3. مفيش authorized_keys، والصلاحية بتنتهي لوحدها.

> الـ CA الخاص هو مفتاح كل السيرفرات. مكانه بره السيرفرات، وبـ passphrase، والأحسن في أداة زي Vault أو step-ca.`,
        lines: [
          R`اعمل مفتاح الـ CA.`,
          R`وقّع مفتاحك: اسم في اللوج، يوزر [[deploy]]، ٨ ساعات.`,
          R`اعرض اللي جوه الشهادة.`,
          R`السيرفر يثق في المفتاح العام بتاع الـ CA.`,
          R`افحص الإعدادات واعمل reload.`,
          R`ادخل: ssh بيبعت الشهادة لوحده.`
        ],
        sol: R`في المعمل (OpenSSH 9.6): شهادة [[-V +5m]] دخلت، وبعد المدة لوج السيرفر قال [[Certificate invalid: expired]] والجهاز شاف [[Permission denied (publickey,password)]].

وشهادة [[-n admin]] لما تدخل بـ [[deploy]] (أو العكس): [[Certificate invalid: name is not a listed principal]]. الـ principal لازم يطابق اليوزر اللي بتدخل بيه بالظبط.`
      },
      {
        cmd: "شهادات السيرفر",
        title: "@cert-authority: مفيش «Are you sure» تاني",
        desc: R`نفس فكرة شهادات اليوزرز بالعكس: الـ CA بيوقّع مفتاح **السيرفر** ([[ssh-keygen -h]])، والسيرفر بيقدّم الشهادة ([[HostCertificate]])، وجهازك بيثق في الـ CA بسطر [[@cert-authority]] واحد في [[known_hosts]]. فأي سيرفر جديد (أو اتعمل من جديد) بيتعرف من أول مرة من غير سؤال ومن غير تحذير البصمة.

اتجرّب بـ OpenSSH 9.6 في containers: [[StrictHostKeyChecking yes]] ودخل من غير ما known_hosts فيه بصمة السيرفر.`,
        example: R`ssh-keygen -t ed25519 -f host_ca -C host-ca
ssh-keygen -s host_ca -I srv-host -h -n b2a-srv,srv.lab -V +52w ssh_host_ed25519_key.pub
# on the server, /etc/ssh/sshd_config.d/20-hostcert.conf:
HostCertificate /etc/ssh/ssh_host_ed25519_key-cert.pub
# on your machine, ~/.ssh/known_hosts:
@cert-authority b2a-srv,*.lab ssh-ed25519 AAAAC3Nza...host-ca-public-key
ssh -o StrictHostKeyChecking=yes deploy@b2a-srv`,
        try: "في المعمل: امسح known_hosts، وحط سطر [[@cert-authority]] بس، وادخل بـ [[-v]] ودوّر على [[Server host certificate]]. بعدين ادخل بالـ IP بدل الاسم وشوف إيه اللي بيحصل.",
        flag: "script",
        deep: {
          why: "كل مرة سيرفر يتعمل من جديد (autoscaling، أو rebuild) بيطلع بمفتاح host جديد، والناس بتتعود تكتب yes أو تعمل [[StrictHostKeyChecking no]]، وده بالظبط اللي بيفتح الباب لهجوم في النص. شهادة الـ host بتخلي التحقق أوتوماتيك وصح.",
          how: R`[[-h]] بيقول لـ ssh-keygen إن دي شهادة host مش user. [[-n]] هنا أسامي السيرفر (الـ hostnames أو الـ IPs) اللي الشهادة صالحة ليها، وجهازك بيقارنها باللي انت كتبته في الأمر. [[-V +52w]] سنة (السيرفرات بتاخد مدة أطول من اليوزرز، وتتجدد بأداة).

السيرفر: [[HostCertificate]] في sshd_config بيشاور على [[...-cert.pub]] جنب مفتاح الـ host. وده بيتضاف للمفتاح العادي، مش بداله.

جهازك: سطر في [[known_hosts]] بيبدأ بـ [[@cert-authority]]، وبعده الأسامي (فيها [[*]] مسموح)، وبعدها المفتاح العام بتاع الـ CA. أي سيرفر اسمه مطابق للنمط ومعاه شهادة من الـ CA ده بيتقبل.

مهم: النمط في [[known_hosts]] والأسامي في [[-n]] الاتنين لازم يطابقوا اللي بتكتبه. لو دخلت بالـ IP ومش في الاتنين، ssh بيرجع للطريقة العادية (بصمة السيرفر نفسه).

ولإلغاء شهادة سيرفر: سطر [[@revoked]] في known_hosts.`,
          when: "أي fleet سيرفرات بتتغير، أو أي فريق فيه ناس كتير بتدخل نفس السيرفرات. وفي CI بدل ssh-keyscan.",
          mistakes: R`تكتب في [[-n]] اسم مختلف عن اللي الناس بتكتبه ([[srv]] والناس بتكتب [[srv.lab]]). وتنسى إن [[@cert-authority]] لازم يكون في أول السطر بالظبط. وتفتكر إن الـ host CA ينفع هو نفسه الـ user CA: افصلهم، لأن تسريب واحد ميوقعش التاني.`
        },
        teach: R`## الفكرة: بدل ما تحفظ بصمة كل سيرفر، احفظ بصمة الـ CA

درس [[known_hosts]] شرح التحذير الكبير لما بصمة سيرفر تتغير. الشهادات بتحل ده من الأساس: جهازك مش محتاج يعرف بصمة كل سيرفر، محتاج يعرف الـ CA بس.

---

## ١. توقيع مفتاح السيرفر

~~~bash
ssh-keygen -t ed25519 -f host_ca -C host-ca
ssh-keygen -s host_ca -I srv-host -h -n b2a-srv,srv.lab -V +52w ssh_host_ed25519_key.pub
~~~

- الأول: CA تاني خاص بالسيرفرات (منفصل عن بتاع اليوزرز).
- [[ssh_host_ed25519_key.pub]]: المفتاح العام بتاع السيرفر، موجود في [[/etc/ssh/]] من أول ما اتسطّب.
- [[-h]]: شهادة **host**.
- [[-n b2a-srv,srv.lab]]: الأسامي اللي الشهادة صالحة ليها.
- [[-V +52w]]: ٥٢ أسبوع.

~~~text الناتج
Signed host key /ca/srv_host-cert.pub: id "srv-host" serial 0 for b2a-srv,srv.lab valid from 2026-10-27T22:38:00 to 2027-10-26T22:39:35
~~~

---

## ٢. السيرفر بيقدّم الشهادة

~~~text /etc/ssh/sshd_config.d/20-hostcert.conf
HostCertificate /etc/ssh/ssh_host_ed25519_key-cert.pub
~~~

حطينا الشهادة في المسار ده، و [[sshd -t]]، و reload.

---

## ٣. جهازك يثق في الـ CA

~~~text ~/.ssh/known_hosts
@cert-authority b2a-srv,*.lab ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAICtA...
~~~

| الحتة | معناها |
|---|---|
| [[@cert-authority]] | السطر ده CA، مش سيرفر |
| [[b2a-srv,*.lab]] | يطبّق على الأسامي دي ([[*]] أي حاجة) |
| [[ssh-ed25519 AAAA...]] | محتوى [[host_ca.pub]] |

ومسحنا أي بصمة قديمة للسيرفر، فده السطر الوحيد في الملف.

---

## ٤. الدخول

~~~bash
ssh -v -o StrictHostKeyChecking=yes deploy@b2a-srv "echo ok, no prompt"
~~~

[[StrictHostKeyChecking=yes]]: ارفض أي سيرفر مش معروف، من غير سؤال. و [[-v]] لوج تفصيلي:

~~~text الناتج (السطور المهمة)
debug1: Server host certificate: ssh-ed25519-cert-v01@openssh.com SHA256:DJGy1tvq/X33A2E8tnsmTEJWQBx0XWPuUbO/9RBg3Ag, serial 0 ID "srv-host" CA ssh-ed25519 SHA256:5jN8ME6COB/rMFOA8TACMY1TGjk2gTIcl/gt3jpK9Vc valid from 2026-10-27T22:38:00 to 2027-10-26T22:39:35
debug1: Host 'b2a-srv' is known and matches the ED25519-CERT host certificate.
ok, no prompt
~~~

- السيرفر قدّم شهادة [[ID "srv-host"]] موقّعة من الـ CA.
- [[is known and matches the ED25519-CERT host certificate]]: اتقبل بالشهادة، مع إن بصمته نفسها مش في known_hosts.
- ولا سؤال، ولا تحذير.

---

## ٥. بالـ IP

~~~bash
ssh -o StrictHostKeyChecking=yes deploy@172.24.0.2 true
~~~

~~~text الناتج
No ED25519 host key is known for 172.24.0.2 and you have requested strict checking.
Host key verification failed.
~~~

[[172.24.0.2]] مش في نمط [[@cert-authority]] ولا في [[-n]]، فـ ssh رجع للطريقة العادية ومش لاقي بصمة. لو الناس بتدخل بالـ IP، حطه في الاتنين.

---

## الخلاصة

| فين | إيه |
|---|---|
| الـ CA | [[ssh-keygen -s host_ca -h -n أسامي -V مدة key.pub]] |
| السيرفر | [[HostCertificate ...-cert.pub]] |
| جهازك | [[@cert-authority أنماط مفتاح_CA]] في known_hosts |

> الاسم اللي بتكتبه في [[ssh]] لازم يطابق نمط [[@cert-authority]] **و** principals الشهادة.`,
        lines: [
          R`اعمل CA للسيرفرات.`,
          R`وقّع مفتاح السيرفر كشهادة host بأساميه، لسنة.`,
          R`السيرفر يقدّم الشهادة.`,
          R`جهازك يثق في الـ CA للأسامي دي (المفتاح مختصر هنا).`,
          R`ادخل من غير ما بصمة السيرفر تكون معروفة.`
        ],
        sol: R`بـ [[-v]] ظهر [[debug1: Server host certificate: ssh-ed25519-cert-v01@openssh.com ... ID "srv-host"]] و [[Host 'b2a-srv' is known and matches the ED25519-CERT host certificate.]] من غير أي سؤال.

وبالـ IP: [[No ED25519 host key is known for 172.24.0.2 and you have requested strict checking.]] لأن الـ IP مش في النمط ولا في principals الشهادة.`
      },
      {
        cmd: "authorized_keys options",
        title: "مفتاح يعمل حاجة واحدة بس",
        desc: R`كل سطر في [[authorized_keys]] ممكن يبدأ بقيود قبل المفتاح: [[restrict]] يقفل كل حاجة (tunnels و agent و terminal)، و [[command="..."]] يشغّل أمر ثابت مهما الطرف التاني طلب، و [[from="..."]] يقبل المفتاح من IPs معينة بس، و [[permitopen="host:port"]] يسمح بـ tunnel لمكان واحد.

اتجرّب بـ OpenSSH 9.6 في containers: مفتاح backup طلب [[rm -rf]] فاتنفّذ الـ backup بداله، ومفتاح tunnel فتح البورت 80 بس.`,
        example: R`# ~/.ssh/authorized_keys on the server (one line per key):
restrict,command="/usr/local/bin/backup-only",from="172.24.0.0/16" ssh-ed25519 AAAA... backup@laptop
restrict,port-forwarding,permitopen="b2a-web:80",command="echo tunnel-only key" ssh-ed25519 AAAA... tunnel@laptop
# from the laptop:
ssh -i ~/.ssh/backup_key deploy@b2a-srv "rm -rf /home/deploy"
ssh -i ~/.ssh/tunnel_key -f -N -L 8080:b2a-web:80 deploy@b2a-srv`,
        try: "في المعمل: اعمل مفتاح بـ [[command=\"date\"]] و [[restrict]] واطلب بيه [[ssh ... whoami]]. بعدين غيّر [[from]] لشبكة غلط وشوف لوج السيرفر بيقول إيه.",
        flag: "script",
        deep: {
          why: "سكربت backup على جهاز تاني محتاج يدخل السيرفر بمفتاح من غير passphrase. لو المفتاح ده اتسرق، اللي معاه بقى عنده shell كامل. القيود بتخلي المفتاح ينفع للحاجة اللي اتعمل عشانها بس.",
          how: R`القيود بتتكتب في أول السطر، مفصولة بفاصلة، من غير مسافات، وبعدها مسافة والمفتاح.

[[restrict]]: يقفل port forwarding و agent forwarding و X11 و الـ terminal (PTY) و [[~/.ssh/rc]]. وبعده تفتح اللي محتاجه بس: [[port-forwarding]] أو [[pty]].

[[command="..."]]: الأمر ده بيتنفّذ بدل أي حاجة طلبها الطرف التاني. اللي طلبه بيوصل في متغير [[SSH_ORIGINAL_COMMAND]]، فالسكربت يقدر يقراه ويقرر (rsync أو borg بيستخدموا ده). ومن غيره، حتى مع [[restrict]]، المفتاح يقدر يشغّل أي أمر من غير terminal.

[[from="172.24.0.0/16"]]: IP أو شبكة أو أسامي بـ [[*]]، ومن مكان تاني المفتاح بيترفض حتى لو صح.

[[permitopen="host:port"]]: مع [[port-forwarding]]، [[-L]] مسموح للمكان ده بس. وفيه [[permitlisten]] لـ [[-R]]، و [[expiry-time="YYYYMMDD"]] للمفتاح المؤقت، و [[environment]].

ده كله في [[man authorized_keys]] (قسم AUTHORIZED_KEYS FILE FORMAT في [[man sshd]]).`,
          when: "أي مفتاح بيستخدمه سكربت أو سيرفر تاني: backup، و deploy من CI، و tunnel لقاعدة البيانات، و git على سيرفر. مفتاحك الشخصي مش محتاج.",
          mistakes: R`[[restrict,port-forwarding]] من غير [[command]] وتفتكره tunnel بس: في تجربتنا [[ssh ... whoami]] رجّع [[deploy]] عادي. ومسافة بعد الفاصلة فالسطر كله يبوظ. و [[command]] لسكربت بيشغّل [[$SSH_ORIGINAL_COMMAND]] من غير ما يتأكد منه.`
        },
        teach: R`## الفكرة: المفتاح مش «مفتاح الشقة كلها»

السطر العادي في authorized_keys:

~~~text
ssh-ed25519 AAAA... backup@laptop
~~~

= أي حد معاه المفتاح الخاص ده ياخد shell كامل. لما تزوّد قيود **قبله**، بتحدد هو يقدر يعمل إيه.

---

## ١. مفتاح الـ backup

~~~text
restrict,command="/usr/local/bin/backup-only",from="172.24.0.0/16" ssh-ed25519 AAAA... backup@laptop
~~~

| القيد | معناه |
|---|---|
| [[restrict]] | اقفل كل حاجة: tunnels و agent و X11 و terminal |
| [[command="/usr/local/bin/backup-only"]] | مهما طلب، شغّل ده بس |
| [[from="172.24.0.0/16"]] | من الشبكة دي بس ([[/16]] = أول رقمين ثابتين) |

والسكربت على السيرفر:

~~~bash
#!/bin/sh
echo "backup-only: you asked for: $__{SSH_ORIGINAL_COMMAND:-<nothing>}"
echo "running the backup instead"
~~~

[[SSH_ORIGINAL_COMMAND]] فيه الأمر اللي الطرف التاني طلبه. و [[:-<nothing>]] معناها «لو فاضي اكتب <nothing>».

### التجربة

~~~bash
ssh -i ~/.ssh/backup_key deploy@b2a-srv "rm -rf /home/deploy"
~~~

~~~text الناتج
backup-only: you asked for: rm -rf /home/deploy
running the backup instead
~~~

الـ [[rm]] **متنفّذش**. وصل كنص بس، والسكربت قرر يعمل الـ backup.

وطلب terminal بـ [[-tt]]:

~~~text الناتج
PTY allocation request failed on channel 0
~~~

[[restrict]] قافل الـ PTY.

### [[from]] غلط

غيّرنا [[from]] لـ [[10.0.0.0/8]] (والجهاز على [[172.24.0.3]]):

~~~text لوج السيرفر
/home/deploy/.ssh/authorized_keys:1: Authentication tried for deploy with correct key but not from a permitted host (host=172.24.0.3, ip=172.24.0.3, required=10.0.0.0/8).
~~~

المفتاح صح، بس من المكان الغلط، فاترفض. حتى لو اتسرق، ميشتغلش من بره.

---

## ٢. مفتاح الـ tunnel

~~~text
restrict,port-forwarding,permitopen="b2a-web:80",command="echo tunnel-only key" ssh-ed25519 AAAA... tunnel@laptop
~~~

- [[restrict]] قفل كل حاجة، و [[port-forwarding]] رجّع الـ tunnels بس.
- [[permitopen="b2a-web:80"]]: [[-L]] لمكان واحد بس.
- [[command="echo tunnel-only key"]]: عشان لو حد طلب أمر.

~~~bash
ssh -i ~/.ssh/tunnel_key -f -N -L 8080:b2a-web:80 -L 8443:b2a-web:443 deploy@b2a-srv
curl -s localhost:8080 | grep -o "<title>.*</title>"
curl -s -m 5 localhost:8443
~~~

~~~text الناتج
<title>Welcome to nginx!</title>
channel 4: open failed: administratively prohibited: open failed
~~~

البورت 80 اشتغل، والـ 443 اترفض. ولوج السيرفر:

~~~text لوج السيرفر
Received request from 172.24.0.3 port 41974 to connect to host b2a-web port 443, but the request was denied.
~~~

### من غير [[command]]

في الأول كتبنا السطر من غير [[command=...]]، وجرّبنا:

~~~bash
ssh -i ~/.ssh/tunnel_key deploy@b2a-srv whoami
~~~

~~~text الناتج
deploy
~~~

[[restrict]] قفل الـ terminal، بس **مقفلش تنفيذ الأوامر**. بعد ما زوّدنا [[command]]:

~~~text الناتج
tunnel-only key
~~~

و [[-N]] لسه شغال لأنه مش بيطلب أمر أصلًا.

---

## الخلاصة

| عايز | القيود |
|---|---|
| مفتاح سكربت لأمر واحد | [[restrict,command="..."]] |
| من مكان معين بس | [[from="IP أو شبكة"]] |
| tunnel لمكان واحد | [[restrict,port-forwarding,permitopen="host:port",command="..."]] |
| مفتاح مؤقت | [[expiry-time="20261231"]] |

> القيود من غير مسافات بينها. وأي مفتاح بيستخدمه سكربت لازم يبقى عليه [[restrict]] و [[command]].`,
        lines: [
          R`مفتاح backup: مقفول، وأمر ثابت، ومن الشبكة دي بس.`,
          R`مفتاح tunnel: مقفول إلا الـ tunnel لـ [[b2a-web:80]]، وأي أمر يطبع جملة.`,
          R`اطلب [[rm -rf]] بمفتاح الـ backup: بيشغّل الـ backup بداله.`,
          R`افتح tunnel بمفتاح الـ tunnel.`
        ],
        sol: R`مع [[command="date"]] و [[restrict]]، [[ssh ... whoami]] بيطبع التاريخ مش [[deploy]]: الأمر الثابت بيكسب دايمًا (زي ما حصل في المعمل مع [[backup-only]]).

ومع [[from]] على شبكة غلط، الجهاز بيشوف [[Permission denied (publickey,password)]]، ولوج السيرفر بيقول [[Authentication tried for deploy with correct key but not from a permitted host (host=172.24.0.3, ip=172.24.0.3, required=10.0.0.0/8).]]`
      },
      {
        cmd: "Match و Include",
        title: "إعدادات بشرط، وملف config مقسوم",
        desc: R`[[Include]] بيقرا ملفات تانية جوه الـ config (ملف لكل شغل أو عميل). و [[Match]] بلوك بيطبق بشرط أوسع من [[Host]]: [[originalhost]] (الاسم اللي كتبته)، و [[exec]] (أمر لو نجح الشرط يتحقق)، و [[user]] و [[localnetwork]] وغيرهم.

المثال: بره المكتب ادخل عبر jump host، وفي المكتب ادخل مباشرة. اتجرّب بـ [[ssh -G]] في OpenSSH 9.6.`,
        example: R`# ~/.ssh/config
Include ~/.ssh/config.d/*.conf

Match originalhost *.lab !exec "test -f /tmp/office"
    ProxyJump jump.example.com

Host *.lab
    User deploy
# ~/.ssh/config.d/lab.conf
Host srv.lab
    HostName b2a-srv`,
        try: "اعمل الملفين، وشغّل [[ssh -G srv.lab | grep -E \"^(hostname|user|proxyjump) \"]] مرة من غير [[/tmp/office]] ومرة بعد [[touch /tmp/office]]. بعدين غيّر [[originalhost]] لـ [[host]] وشوف الفرق.",
        flag: "script",
        deep: {
          why: "الـ config بيكبر: سيرفرات شغل وعملاء ومشاريع شخصية في ملف واحد ٣٠٠ سطر. وفيه إعدادات بتتغير حسب انت فين: في المكتب السيرفرات على الشبكة، وبره لازم bastion.",
          how: R`[[Include]] بياخد مسار أو نمط ([[*.conf]])، والملفات بتتقري مكانه بالترتيب الأبجدي. مكانه بيفرق: لو جوه بلوك [[Host]] أو [[Match]] بيطبق بس جوه البلوك ده، فالأفضل في أول الملف.

[[Match]] بياخد شروط، وكلهم لازم يتحققوا: [[originalhost]] الاسم زي ما كتبته في الأمر، و [[host]] الاسم **بعد** [[HostName]] (لو اتغير)، و [[user]] اليوزر، و [[localuser]] اليوزر على جهازك، و [[exec "أمر"]] بيشغّل الأمر ولو رجع 0 الشرط يتحقق، و [[localnetwork]] (OpenSSH 9.4+) شبكة جهازك، و [[all]] و [[final]]. و [[!]] قبل أي شرط بتعكسه.

القاعدة القديمة لسه شغالة: لكل إعداد، أول قيمة تتقري هي اللي بتكسب، والـ Match بيتقيّم في مكانه من الملف بالقيم اللي اتقرت لحد هناك.

[[ssh -G]] بيطبع الإعدادات النهائية من غير اتصال، فده طريقتك تتأكد إن الـ Match اشتغل.`,
          when: "Include لما الملف يكبر أو لما أداة بتولّد config (زي Terraform أو أداة الشركة). Match exec لما الطريق للسيرفر بيتغير حسب الشبكة أو الـ VPN.",
          mistakes: R`[[Match host]] بدل [[originalhost]] لما الاسم بيتغير بـ HostName. و [[Match user root]] قبل ما [[User]] يتحدد فيطبق على الكل. و [[exec]] بأمر بطيء (ping على سيرفر واقع) فكل ssh يستنى. و [[Include]] جوه بلوك [[Host]] بالغلط.`
        },
        teach: R`## الفكرة: الـ config بقى «برنامج» صغير

[[Host]] بيقارن الاسم بس. [[Match]] بيقارن أي حاجة: الاسم، اليوزر، ونتيجة أمر. و [[Include]] بيقسم الملف.

---

## ١. [[Include]]

~~~text ~/.ssh/config
Include ~/.ssh/config.d/*.conf
~~~

~~~text ~/.ssh/config.d/lab.conf
Host srv.lab
    HostName b2a-srv
~~~

- أي ملف [[.conf]] في الفولدر بيتقري مكان السطر ده، بالترتيب الأبجدي.
- في أول الملف عشان يبقى «عام». لو حطيته تحت [[Host x]] بيطبق على [[x]] بس.

---

## ٢. [[Match originalhost *.lab !exec "test -f /tmp/office"]]

نقراه حتة حتة:

| الحتة | معناها |
|---|---|
| [[Match]] | البلوك ده بشروط |
| [[originalhost *.lab]] | الاسم اللي كتبته في الأمر بينتهي بـ [[.lab]] |
| [[exec "test -f /tmp/office"]] | شغّل الأمر ده؛ لو رجع 0 الشرط اتحقق |
| [[!]] قبل [[exec]] | اعكس: الشرط اتحقق لو الأمر **فشل** |

[[test -f /tmp/office]] بيرجع 0 لو الملف موجود. في الحقيقة هتحط بداله أمر بيعرف انت على شبكة المكتب ولا لأ. فالمعنى: «لو سيرفر [[.lab]] **وانت مش في المكتب**، ادخل عبر [[jump.example.com]]».

---

## ٣. التجربة بـ [[ssh -G]]

[[-G]] بيطبع الإعدادات النهائية من غير ما يتصل:

~~~bash
ssh -G srv.lab | grep -E "^(hostname|user|proxyjump) "
~~~

### بره المكتب

~~~text الناتج
user deploy
hostname b2a-srv
proxyjump jump.example.com
~~~

- [[hostname b2a-srv]]: من الملف اللي اتعمله Include.
- [[user deploy]]: من [[Host *.lab]].
- [[proxyjump]]: الـ Match اشتغل.

### بعد [[touch /tmp/office]]

~~~text الناتج
user deploy
hostname b2a-srv
~~~

الـ [[proxyjump]] اختفى، والدخول اشتغل مباشرة:

~~~text الناتج
connected as deploy
~~~

---

## ٤. فخ [[host]] و [[originalhost]]

في الأول كتبنا [[Match host *.lab]]، والـ proxyjump **مظهرش أبدًا**، حتى بره المكتب. ليه؟ [[host]] بيتقارن بالاسم **بعد** [[HostName]]، يعني [[b2a-srv]]، وده مش [[*.lab]]. [[originalhost]] بيقارن [[srv.lab]] اللي كتبته.

---

## ٥. فخ الترتيب مع [[Match user]]

جرّبنا ملفين بنفس السطور بترتيب مختلف، والأمر [[ssh -F الملف -G srv.lab]] ([[-F]] = استخدم الملف ده بدل الـ config):

~~~text الملف الأول: Host قبل Match
Host *.lab
    User deploy
Match user root
    IdentityFile ~/.ssh/admin_key
~~~

~~~text الناتج
user deploy
identityfile ~/.ssh/id_rsa
...
~~~

~~~text الملف التاني: Match قبل Host
Match user root
    IdentityFile ~/.ssh/admin_key
Host *.lab
    User deploy
~~~

~~~text الناتج
user deploy
identityfile ~/.ssh/admin_key
~~~

في التاني، وقت ما ssh وصل لـ [[Match user root]]، الـ [[User]] لسه متحددش، فاتقارن باليوزر المحلي ([[root]] في الـ container) واتطبق، مع إن الاتصال النهائي بـ [[deploy]]. الـ Match بيشوف القيم اللي اتقرت **لحد مكانه** بس.

---

## الخلاصة

| عايز | اكتب |
|---|---|
| تقسم الملف | [[Include ~/.ssh/config.d/*.conf]] في الأول |
| بالاسم اللي كتبته | [[Match originalhost]] |
| بشرط أمر | [[Match exec "..."]] (و [[!exec]] للعكس) |
| تتأكد | [[ssh -G اسم]] |

> اكتب الـ Match بعد الإعدادات اللي بيعتمد عليها، وجرّب بـ [[ssh -G]] قبل ما تعتمد عليه.`,
        lines: [
          R`اقرا كل ملفات [[.conf]] في الفولدر هنا.`,
          R`لو الاسم اللي كتبته [[*.lab]] و [[/tmp/office]] مش موجود...`,
          R`...ادخل عبر jump host.`,
          R`أي سيرفر [[.lab]]...`,
          R`...باليوزر [[deploy]].`,
          R`في ملف تاني: الاسم المختصر...`,
          R`...واسمه الحقيقي.`
        ],
        sol: R`من غير [[/tmp/office]]: [[user deploy]] و [[hostname b2a-srv]] و [[proxyjump jump.example.com]]. بعد [[touch /tmp/office]]: الـ proxyjump اختفى.

ولو كتبت [[Match host *.lab]]: الـ proxyjump مش هيظهر في الحالتين، لأن [[host]] بيتقارن بـ [[b2a-srv]] (بعد HostName)، مش [[srv.lab]].`
      },
      {
        cmd: "sshd Match و ssh-audit",
        title: "قواعد السيرفر لكل يوزر، وفحص الخوارزميات",
        desc: R`بعد الأساسيات (root والباسورد في درس [[sshd_config]] في تاب VPS)، فيه ٣ حاجات: [[AllowUsers]] يحدد مين يدخل أصلًا، و [[Match]] في sshd_config يدّي يوزر أو شبكة إعدادات مختلفة، و [[sshd -T -C]] يوريك الإعدادات النهائية لاتصال معين قبل ما تجرّب. وبعدين [[ssh-audit]] يفحص الخوارزميات من بره.

اتجرّب على OpenSSH 9.6 في [[ubuntu:24.04]]، و ssh-audit 3.9.0 من container تاني.`,
        example: R`# /etc/ssh/sshd_config.d/30-harden.conf
PasswordAuthentication no
PermitRootLogin no
AllowUsers deploy admin
MaxAuthTries 3
AllowTcpForwarding no
X11Forwarding no
KexAlgorithms sntrup761x25519-sha512@openssh.com,curve25519-sha256,curve25519-sha256@libssh.org
MACs hmac-sha2-512-etm@openssh.com,hmac-sha2-256-etm@openssh.com,umac-128-etm@openssh.com
HostKeyAlgorithms ssh-ed25519,ssh-ed25519-cert-v01@openssh.com,rsa-sha2-512,rsa-sha2-256
Match User admin Address 172.24.0.0/16
    AllowTcpForwarding yes
# then:
sudo sshd -t
sudo sshd -T -C user=deploy,host=laptop,addr=172.24.0.3 | grep allowtcpforwarding
pip install ssh-audit && ssh-audit b2a-srv`,
        try: "على سيرفر تجربة أو container: شغّل [[ssh-audit]] قبل أي تعديل وعد الـ [[fail]]. حط الملف، و [[sshd -t]]، و reload، وسيب جلسة ssh مفتوحة وجرّب من جلسة جديدة، وبعدين ssh-audit تاني.",
        flag: "script",
        deep: {
          why: "السيرفر عليه ٥ يوزرز بس اتنين بس المفروض يدخلوا. واحد محتاج tunnels والباقي لأ. وإعدادات التشفير الافتراضية فيها خوارزميات قديمة عشان تشتغل مع عملاء قديمة. ده كله بيتظبط في ملف واحد وبيتفحص قبل ما تقفل على نفسك.",
          how: R`[[AllowUsers deploy admin]]: أي يوزر تاني مرفوض حتى بمفتاح صح ([[AllowGroups]] نفس الفكرة بالجروبات). [[MaxAuthTries 3]]: ٣ محاولات لكل اتصال. [[AllowTcpForwarding no]]: مفيش [[-L]] و [[-D]] و [[-R]]. [[X11Forwarding no]].

[[Match User admin Address 172.24.0.0/16]]: السطور اللي تحته بتطبق بس لما **الشرطين** يتحققوا (يوزر admin ومن الشبكة دي). وبيفضل شغال لحد [[Match]] تاني أو آخر الملف، عشان كده في الآخر. وفيه [[Group]] و [[Host]] و [[LocalPort]].

الخوارزميات: [[KexAlgorithms]] (تبادل المفاتيح)، و [[MACs]] (التحقق من الرسايل)، و [[HostKeyAlgorithms]] (نوع مفتاح السيرفر). القيم دي طلعت من توصيات ssh-audit لـ OpenSSH 9.6، مع ترك curve25519 عشان التوافق.

[[sshd -t]]: يفحص الصياغة. [[sshd -T]]: يطبع الإعدادات النهائية بعد كل الملفات. [[-C user=...,host=...,addr=...]]: يحسبها لاتصال افتراضي، فتشوف الـ Match اشتغل.

ssh-audit (أداة Python): بيتصل بالسيرفر، ويقرا الخوارزميات اللي بيعرضها، ويقيّم كل واحدة ([[info]] و [[warn]] و [[fail]]) ويطلّع توصيات ([[rec]]). وكمان بيجرّب rate limiting ([[--skip-rate-test]] يقفله). fail2ban (حظر الـ IPs اللي بتجرّب باسوردات) في درس [[fail2ban]] في تاب VPS.`,
          when: "أي سيرفر على النت، بعد ما تقفل root والباسورد. و ssh-audit بعد أي تحديث كبير لـ OpenSSH.",
          mistakes: R`[[AllowUsers]] من غير يوزرك فتقفل على نفسك (سيب جلسة مفتوحة دايمًا). و [[Match]] في نص الملف فكل اللي بعده يبقى جواه. وتشيل كل الخوارزميات اللي عليها warn فعملاء قديمة (أو أدوات CI) متعرفش تتصل.`
        },
        teach: R`## الفكرة: ٣ أدوات

| الأداة | بتجاوب على |
|---|---|
| [[AllowUsers]] و [[Match]] | مين يدخل، وكل واحد مسموحله بإيه |
| [[sshd -T -C]] | الإعدادات النهائية لاتصال معين، قبل ما تجرّب |
| [[ssh-audit]] | التشفير بتاع السيرفر كويس ولا قديم |

---

## ١. الملف

في [[/etc/ssh/sshd_config.d/30-harden.conf]]. أوبونتو 24.04 بيقرا الفولدر ده في **أول** [[sshd_config]]:

~~~text الناتج من grep على sshd_config
12:Include /etc/ssh/sshd_config.d/*.conf
99:X11Forwarding yes
~~~

ولأن أول قيمة بتكسب، [[X11Forwarding no]] في ملفنا غلبت [[yes]] اللي في سطر 99.

### الأساسيات

| السطر | معناه |
|---|---|
| [[PasswordAuthentication no]] و [[PermitRootLogin no]] | درس [[sshd_config]] في تاب VPS |
| [[AllowUsers deploy admin]] | دول بس، وأي يوزر تاني مرفوض |
| [[MaxAuthTries 3]] | ٣ محاولات لكل اتصال |
| [[AllowTcpForwarding no]] | مفيش tunnels |
| [[X11Forwarding no]] | مفيش برامج رسومية |

### الخوارزميات

~~~text
KexAlgorithms sntrup761x25519-sha512@openssh.com,curve25519-sha256,curve25519-sha256@libssh.org
MACs hmac-sha2-512-etm@openssh.com,hmac-sha2-256-etm@openssh.com,umac-128-etm@openssh.com
HostKeyAlgorithms ssh-ed25519,ssh-ed25519-cert-v01@openssh.com,rsa-sha2-512,rsa-sha2-256
~~~

- [[KexAlgorithms]]: إزاي الطرفين بيتفقوا على مفتاح الجلسة. [[sntrup761x25519]] خليط بين خوارزمية مقاومة للكمبيوتر الكمي و X25519.
- [[MACs]]: التحقق إن الرسايل متغيرتش. [[-etm]] = encrypt-then-MAC، الأأمن.
- [[HostKeyAlgorithms]]: نوع مفتاح السيرفر. شلنا [[ecdsa-sha2-nistp256]].

### الـ Match

~~~text
Match User admin Address 172.24.0.0/16
    AllowTcpForwarding yes
~~~

[[admin]] **ومن** الشبكة دي: مسموحله tunnels. في آخر الملف لأن الـ Match بيفضل مفتوح لحد آخره.

---

## ٢. [[sshd -t]] و [[sshd -T -C]]

~~~bash
sudo sshd -t
~~~

من غير ناتج = الملف سليم. وبعدين:

~~~bash
sudo sshd -T -C user=deploy,host=laptop,addr=172.24.0.3 | grep -E "^(allowtcpforwarding|passwordauthentication|permitrootlogin|maxauthtries|x11forwarding|allowusers) "
~~~

[[-T]]: اطبع الإعدادات النهائية. [[-C]]: احسبها لاتصال بالمواصفات دي:

~~~text الناتج
maxauthtries 3
permitrootlogin no
passwordauthentication no
x11forwarding no
allowtcpforwarding no
allowusers deploy
allowusers admin
~~~

ونفس الأمر لـ [[admin]]:

| [[-C]] | [[allowtcpforwarding]] |
|---|---|
| [[user=deploy,addr=172.24.0.3]] | [[no]] |
| [[user=admin,addr=172.24.0.3]] | [[yes]] |
| [[user=admin,addr=10.9.9.9]] | [[no]] (الشبكة مش مطابقة) |

اتأكدت من الـ Match من غير ولا اتصال.

### وفي الحقيقة

[[deploy]] جرّب [[ssh -D]]: الاتصال قام، و tunnel اترفض بـ [[administratively prohibited]]، ولوج السيرفر:

~~~text الناتج
refused local port forward: originator 127.0.0.1 port 47014, target b2a-web port 80
~~~

ودخول بباسورد: [[deploy@b2a-srv: Permission denied (publickey).]] (كلمة password اختفت من القايمة).

---

## ٣. [[ssh-audit]]

اتسطّب بـ [[pip install ssh-audit]] (3.9.0) في container [[python:3.13-slim]] على نفس الشبكة:

~~~bash
ssh-audit b2a-srv
~~~

قبل الملف (إعدادات أوبونتو الافتراضية)، أمثلة من الناتج:

~~~text الناتج (مختصر)
(gen) banner: SSH-2.0-OpenSSH_9.6p1 Ubuntu-3ubuntu13.20
(kex) ecdh-sha2-nistp256                    -- [fail] using elliptic curves that are suspected as being backdoored by the U.S. National Security Agency
(key) ecdsa-sha2-nistp256                   -- [fail] using elliptic curves that are suspected as being backdoored by the U.S. National Security Agency
(mac) hmac-sha1                             -- [fail] using broken SHA-1 hash algorithm
(mac) umac-64-etm@openssh.com               -- [warn] using small 64-bit tag size
(rec) -ecdh-sha2-nistp256                   -- kex algorithm to remove
(rec) -hmac-sha1                            -- mac algorithm to remove
~~~

- كل سطر: النوع بين قوسين، والخوارزمية، والتقييم.
- [[(rec)]] توصية: [[-]] شيلها.
- إجمالي: ٦ سطور [[fail]] و ١٨ [[warn]].

وكمان سطر عن الـ rate:

~~~text الناتج
(nfo) Potentially insufficient connection throttling detected, resulting in possible vulnerability to the DHEat DoS attack (CVE-2002-20001).  38 connections were created in 0.204 seconds, ...
~~~

ده معناه السيرفر بيقبل اتصالات كتير بسرعة. الحل الأشمل [[PerSourceMaxStartups]] أو fail2ban.

بعد الملف ([[--skip-rate-test]] عشان نركّز على الخوارزميات):

~~~text الناتج (مختصر)
(kex) sntrup761x25519-sha512@openssh.com  -- [info] available since OpenSSH 8.5
(kex) curve25519-sha256                   -- [warn] does not provide protection against post-quantum attacks
(mac) hmac-sha2-512-etm@openssh.com       -- [info] available since OpenSSH 6.2
(rec) -curve25519-sha256                  -- kex algorithm to remove
~~~

صفر [[fail]] و ٢ [[warn]]: الاتنين curve25519، وسبناهم عن قصد عشان العملاء اللي مش بتدعم sntrup761. ودخول [[deploy]] لسه شغال.

---

## الخلاصة

1. [[AllowUsers]] + الأساسيات في ملف في [[sshd_config.d]].
2. [[Match]] في آخر الملف، وتتأكد منه بـ [[sshd -T -C]].
3. [[sshd -t]] قبل أي reload، وجلسة مفتوحة وانت بتجرّب.
4. [[ssh-audit]] قبل وبعد.`,
        lines: [
          R`مفيش باسوردات.`,
          R`مفيش root.`,
          R`دول بس اللي يدخلوا.`,
          R`٣ محاولات لكل اتصال.`,
          R`مفيش tunnels.`,
          R`مفيش X11.`,
          R`خوارزميات تبادل المفاتيح.`,
          R`خوارزميات التحقق من الرسايل.`,
          R`أنواع مفتاح السيرفر.`,
          R`للـ admin من الشبكة دي بس...`,
          R`...tunnels مسموحة.`,
          R`افحص الصياغة.`,
          R`الإعدادات النهائية لاتصال deploy من الـ IP ده.`,
          R`سطّب ssh-audit وافحص السيرفر.`
        ],
        sol: R`في المعمل: ssh-audit 3.9.0 على أوبونتو 24.04 الافتراضي طلّع ٦ سطور [[fail]] (ecdh-sha2-nistp و ecdsa-sha2-nistp256 و hmac-sha1) و ١٨ [[warn]]. بعد الملف: صفر [[fail]] و ٢ [[warn]] (curve25519)، والدخول بالمفتاح شغال.

و [[sshd -T -C user=admin,host=laptop,addr=172.24.0.3]] طلّع [[allowtcpforwarding yes]]، ولـ deploy [[no]].`
      },
      {
        cmd: "مفاتيح FIDO2",
        title: "مفتاح ssh جوه YubiKey",
        desc: R`[[ssh-keygen -t ed25519-sk]] بيعمل مفتاح الجزء الخاص منه جوه مفتاح أمان (YubiKey أو أي FIDO2)، وملف [[id_ed25519_sk]] على جهازك مجرد «مقبض» مش نافع لوحده. كل دخول محتاج تلمس المفتاح، فلو حد سرق الملفات من جهازك ميقدرش يدخل.

اتجرّب في container [[ubuntu:24.04]] (OpenSSH 9.6) من غير مفتاح أمان، فطلع [[Key enrollment failed: device not found]]. الباقي من الـ docs ([[man ssh-keygen]] و OpenSSH 8.2 release notes).`,
        example: R`ssh -Q key | grep sk
ssh-keygen -t ed25519-sk -C ali@laptop
ssh-keygen -t ed25519-sk -O resident -O verify-required -C ali@laptop
ssh-keygen -K`,
        try: "لو معاك YubiKey: اعمل مفتاح [[ed25519-sk]]، وحط الـ [[.pub]] على سيرفر تجربة، وادخل. هيطلب منك تلمس المفتاح. وانقل ملف [[id_ed25519_sk]] لجهاز من غير المفتاح وجرّب.",
        deep: {
          why: "المفتاح العادي ملف على جهازك. malware أو backup متسرّب أو لابتوب اتسرق = حد معاه المفتاح للأبد (حتى لو عليه passphrase، ممكن يتكسر). مع FIDO2 الجزء الخاص عمره ما بيخرج من الجهاز الصغير، وكل استخدام محتاج لمسة.",
          how: R`[[-sk]] = security key. النوعين: [[ed25519-sk]] و [[ecdsa-sk]] (الأخير للمفاتيح القديمة اللي مش بتدعم ed25519). [[ssh -Q key]] بيعرض الأنواع اللي نسختك بتدعمها، وظهر فيها [[sk-ssh-ed25519@openssh.com]] (موجود من OpenSSH 8.2).

وقت الإنشاء ssh-keygen بيكلّم المفتاح عبر USB (أو NFC)، والمفتاح بيعمل زوج مفاتيح جواه ويرجّع «key handle». الملف [[id_ed25519_sk]] فيه الـ handle ده، مش المفتاح الخاص. و [[.pub]] عادي بتحطه في authorized_keys.

[[-O resident]]: المفتاح يتخزن على الـ YubiKey نفسه، فـ [[ssh-keygen -K]] على أي جهاز جديد بيطلّع الملفات منه. [[-O verify-required]]: لازم PIN كمان مع اللمسة. وعلى السيرفر [[PubkeyAuthOptions verify-required]] يفرض ده.

السيرفر لازم OpenSSH 8.2 أو أحدث. وعلى ويندوز، OpenSSH اللي مع ويندوز (اتشغّل هنا [[OpenSSH_for_Windows_9.5p2]]) بيكلّم المفتاح عبر Windows Hello (من الـ docs). وعلى الماك، ssh اللي مع النظام ممكن ميدعمش sk، والحل OpenSSH من Homebrew (من الـ docs).`,
          when: "مفاتيح الدخول للإنتاج وحسابات GitHub المهمة. ومع ssh certificates: الـ CA يوقّع مفتاح sk فيبقى عندك الاتنين.",
          mistakes: R`مفتاح أمان واحد بس: لو ضاع مقفول بره كل حاجة. اعمل مفتاحين وحط الاتنين في authorized_keys. وتنسى إن [[ForwardAgent]] مع sk لسه بيطلب لمسة على جهازك، فسكربتات كتير بتعلّق مستنية. وسيرفر قديم (أقل من 8.2) فالمفتاح ميتقبلش.`
        },
        teach: R`## الفكرة: المفتاح الخاص في جهاز صغير مبيطلّعهوش

| | مفتاح عادي | مفتاح [[-sk]] |
|---|---|---|
| الجزء الخاص | ملف على الديسك | جوه الـ YubiKey |
| لو الملفات اتسرقت | الحرامي يدخل | مينفعش من غير المفتاح الصغير |
| كل دخول | ولا حاجة (أو passphrase مرة في الـ agent) | لمسة على المفتاح |

---

## ١. نسختك بتدعمه؟

~~~bash
ssh -Q key | grep sk
~~~

[[-Q key]] اعرض أنواع المفاتيح المدعومة:

~~~text الناتج (OpenSSH 9.6 على أوبونتو 24.04)
sk-ssh-ed25519@openssh.com
sk-ssh-ed25519-cert-v01@openssh.com
sk-ecdsa-sha2-nistp256@openssh.com
sk-ecdsa-sha2-nistp256-cert-v01@openssh.com
~~~

النوعين، ومعاهم نسخ الشهادات ([[-cert-v01]])، يعني ينفع تدمجه مع درس [[شهادات المستخدمين]].

---

## ٢. [[ssh-keygen -t ed25519-sk]]

~~~bash
ssh-keygen -t ed25519-sk -C ali@laptop
~~~

من غير مفتاح أمان متوصّل (الـ container مفيهوش USB):

~~~text الناتج
Generating public/private ed25519-sk key pair.
You may need to touch your authenticator to authorize key generation.
Key enrollment failed: device not found
~~~

- [[touch your authenticator]]: لو متوصّل، المفتاح بينوّر ومستني لمسة.
- [[device not found]]: مفيش. ده اللي هيظهر لو نسيت توصّله.

ومع مفتاح متوصّل (من الـ docs): بعد اللمسة بيطلع [[id_ed25519_sk]] و [[id_ed25519_sk.pub]]. والـ [[.pub]] بيبدأ بـ [[sk-ssh-ed25519@openssh.com]] وبتحطه في [[authorized_keys]] زي أي مفتاح.

---

## ٣. الخيارات بـ [[-O]]

~~~bash
ssh-keygen -t ed25519-sk -O resident -O verify-required -C ali@laptop
ssh-keygen -K
~~~

| الخيار | معناه |
|---|---|
| [[-O resident]] | خزّن المفتاح على الـ YubiKey نفسه |
| [[-O verify-required]] | PIN مع كل لمسة |
| [[ssh-keygen -K]] | على جهاز جديد: طلّع ملفات المفاتيح الـ resident من الـ YubiKey |

من غير [[resident]] لازم تنقل ملف [[id_ed25519_sk]] للجهاز الجديد (لوحده مش نافع، بس محتاجه مع المفتاح).

---

## ٤. على كل نظام (من الـ docs)

| النظام | ملاحظة |
|---|---|
| لينكس | OpenSSH 8.2+ و [[libfido2]] (أوبونتو 24.04 جاهز) |
| ويندوز | ssh اللي مع ويندوز ([[OpenSSH_for_Windows_9.5p2]] على جهاز التجربة) بيستخدم Windows Hello |
| ماك | ssh بتاع النظام ممكن ميدعمش sk؛ [[brew install openssh]] |
| السيرفر | OpenSSH 8.2+، و [[PubkeyAuthOptions verify-required]] لو عايز تفرض الـ PIN |

---

## الخلاصة

- [[ssh-keygen -t ed25519-sk]] والجزء الخاص بيفضل في الـ YubiKey.
- [[-O resident]] عشان تاخده معاك، و [[-O verify-required]] للـ PIN.
- اعمل مفتاحين أمان، والاتنين في authorized_keys.`,
        lines: [
          R`الأنواع المدعومة اللي فيها sk.`,
          R`مفتاح ed25519 جوه مفتاح الأمان.`,
          R`نفس الحكاية بس متخزن على الـ YubiKey و بـ PIN.`,
          R`على جهاز جديد: هات المفاتيح من الـ YubiKey.`
        ],
        sol: R`المتوقع حسب الـ docs: ssh-keygen يطلب لمسة (و PIN لو [[verify-required]])، وبعدين كل [[ssh]] للسيرفر يطلب لمسة تاني. وملف [[id_ed25519_sk]] على جهاز تاني من غير الـ YubiKey مش بيدخل.

ولو مش معاك مفتاح: [[Key enrollment failed: device not found]]، زي ما طلع في الـ container هنا.`
      },
      {
        cmd: "أتمتة SSH من غير باسورد",
        title: "سكربت أو أداة بتدخل السيرفر بالباسورد (sshpass و paramiko): بيتسرّب فين، والبديل بمفتاح محدود",
        learn: R`تعرف الباسورد بيتسرّب فين لما سكربت أو أداة (أو مساعد AI) يدخل بيه ([[ps]] و [[history]] والشات والملفات)، وتفرق بين [[sshpass -p]] و [[-e]] و [[-f]]، وتحوّل لمفتاح ed25519 محدود بـ [[from=]] وتقفل الباسورد على السيرفر صح، وتغيّر أي باسورد اتكتب في شات.`,
        out: R`[[ssh -i ... -o BatchMode=yes]] بيرجّع [[hostname]]، و [[ssh -o PubkeyAuthentication=no]] بيرجّع [[Permission denied (publickey).]]، و [[sshd -T]] بيقول [[passwordauthentication no]]، و [[passwd -S]] بيقول [[L]].`,
        desc: R`عشان أداة أو سكربت (أو مساعد AI) يشغّل أوامر على السيرفر، الطريق السهل: الباسورد في متغير ([[SSHPASS]] أو [[SSH_PW]]) و [[sshpass -e ssh ...]] أو مكتبة [[paramiko]] في Python. وده اللي حصل في حالة حقيقية: الباسوردات اتكتبت في الشات، وسكربت paramiko دخل بيها، وبين السيرفرين [[sshpass -e]].

المشكلة مش «sshpass وحش». المشكلة إن الباسورد بقى **نص** بيتنقل: في الشات، وفي [[~/.bash_history]]، وفي سكربت، وفي env كل برنامج بيتشغّل من نفس الـ shell، وفي سطر أوامر أي [[bash -c "..."]] بيبان في [[ps]] لأي يوزر. والسيرفر لازم يفضل قابل باسوردات، يعني أي حد معاه الباسورد (أو بيخمّنه) يدخل.

البديل: مفتاح [[ed25519]] للأداة دي بس، متضاف بـ [[ssh-copy-id]] وعليه [[from="..."]] وقيود، والدخول بـ [[-o BatchMode=yes]] (يفشل على طول بدل ما يستنى باسورد)، وبعدين [[PasswordAuthentication no]] في [[/etc/ssh/sshd_config.d/]] بـ [[sshd -t]] قبل الـ reload، وأي باسورد اتكتب في شات يتغيّر أو يتقفل. ودرس «كونسول الاستضافة بيقول login:» في تاب التشخيص بيوري [[sshpass -p]] في [[ps]] و [[grep -rn sshpass]]؛ هنا الأتمتة نفسها.`,
        example: R`ssh-keygen -t ed25519 -N "" -C "deploy-bot@ci" -f ~/.ssh/deploy_ed25519
ssh-copy-id -i ~/.ssh/deploy_ed25519.pub deployer@203.0.113.10
ssh -i ~/.ssh/deploy_ed25519 -o BatchMode=yes -o IdentitiesOnly=yes deployer@203.0.113.10 hostname
echo "PasswordAuthentication no" | sudo tee /etc/ssh/sshd_config.d/01-no-passwords.conf
sudo sshd -t && sudo sshd -T | grep -E "^(passwordauthentication|kbdinteractiveauthentication) "
sudo systemctl reload ssh
ssh -o PubkeyAuthentication=no -o PreferredAuthentications=password deployer@203.0.113.10 true
sudo passwd -l deployer && sudo passwd -S deployer`,
        lines: [
          R`على الجهاز اللي هيشغّل الأتمتة: مفتاح جديد لها هي بس. [[-t ed25519]] النوع الحديث (صغير وسريع)، و [[-N ""]] من غير passphrase عشان يشتغل من غير حد (فلازم يتحمى بالقيود تحت)، و [[-C]] تعليق بيظهر في [[authorized_keys]] فتعرف ده مفتاح مين، و [[-f]] اسم الملف.`,
          R`انسخ الجزء العام للسيرفر. ده آخر مرة الباسورد بيتكتب (بإيدك، مش في سكربت)، و [[ssh-copy-id]] بيحطه في [[~/.ssh/authorized_keys]] بالصلاحيات الصح.`,
          R`جرّب بالمفتاح: [[-i]] المفتاح ده، و [[BatchMode=yes]] ممنوع أي سؤال (لو المفتاح مش شغّال يفشل بـ 255 بدل ما يستنى باسورد)، و [[IdentitiesOnly=yes]] متجرّبش مفاتيح تانية من الـ agent.`,
          R`على السيرفر: قفل الباسوردات في ملف جوه [[sshd_config.d]]. الاسم يبدأ بـ [[01-]] عشان أول قيمة بتكسب والملفات بتتقرا بالترتيب الأبجدي.`,
          R`[[sshd -t]] بيفحص الـ syntax (ولو غلط بيقول الملف والسطر)، و [[sshd -T]] بيطبع الإعدادات النهائية فعلًا بعد كل الملفات.`,
          R`طبّق من غير ما تقطع الجلسات المفتوحة. (على أوبونتو الخدمة اسمها [[ssh]]، وفي توزيعات تانية [[sshd]].)`,
          R`اتأكد من ترمنال **تاني** إن الباسورد اترفض فعلًا: لازم [[Permission denied (publickey).]].`,
          R`الباسورد اللي اتكتب في الشات: اقفله ([[-l]] = lock، بيحط [[!]] قدامه في [[/etc/shadow]])، والمفتاح يفضل شغّال. و [[passwd -S]] بيطبع الحالة: [[L]] مقفول، و [[P]] فيه باسورد.`,
        ],
        try: R`في [[ubuntu:24.04]] في Docker: [[apt-get install -y openssh-server sshpass python3-paramiko]]، واعمل ٣ يوزرز ([[deployer]] بباسورد، و [[bot]] للأتمتة، و [[intern]] يوزر عادي تاني)، وشغّل [[sshd]]. من [[bot]] شغّل [[sshpass -e]] جوه [[bash -c "..."]] و [[sleep]]، ومن [[intern]] بص على [[ps -eo user,args]]. وبعدين امشي على المثال سطر سطر، وجرّب [[PasswordAuthentication no]] في ملف اسمه [[60-...]] الأول.`,
        teach: R`## الحكاية

أداة أتمتة (في الحالة الحقيقية مساعد AI، والطريقة نفسها في أي CI أو cron) لازم تشغّل أوامر على سيرفرين. اللي حصل:
- الباسوردات اتكتبت في الشات.
- سكربت Python بمكتبة [[paramiko]] بيدخل بالباسورد من متغير بيئة [[SSH_PW]].
- ومن سيرفر للتاني [[sshpass -e]] (الباسورد من متغير [[SSHPASS]]).

كله اشتغل. والسؤال: الباسورد ده بقى موجود فين؟

---

## المعمل

container [[ubuntu:24.04]] فيه OpenSSH 9.6 و [[sshpass]] 1.09 و [[paramiko]] 2.12 من apt. ٣ يوزرز: [[deployer]] (على «السيرفر»، باسورد [[Lab-only-Pass-9]] للمعمل بس)، و [[bot]] (اللي بيشغّل الأتمتة)، و [[intern]] (أي يوزر تاني على نفس الجهاز). و [[sshd]] شغّال على نفس الـ container، وفيه ملف [[50-cloud-init.conf]] فيه [[PasswordAuthentication yes]] زي صور السيرفرات السحابية.

---

## ١. الباسورد بيتسرّب فين؟

### (أ) سطر الأوامر: [[ps]]

[[bot]] شغّل الأتمتة من سكربت بـ [[bash -c]]، والباسورد مكتوب في السطر:

~~~bash
su - bot -c "SSHPASS=Lab-only-Pass-9 sshpass -e ssh deployer@localhost \"sleep 4; hostname\" &"
su - intern -c "ps -eo user,args"
~~~

~~~text اللي intern شافه (مختصر)
root     bash -c  su - bot -c "SSHPASS=Lab-only-Pass-9 sshpass -e ssh deployer@localhost \"sleep 4; hostname\" > /tmp/bot-out.txt 2>&1 &" ...
bot      sshpass -e ssh deployer@localhost sleep 4; hostname
bot      ssh deployer@localhost sleep 4; hostname
~~~

[[sshpass -e]] نفسه نضيف: سطره مفيهوش الباسورد. بس الـ shell اللي شغّله ([[bash -c "..."]]) سطره كله ظاهر، والباسورد جواه. أي يوزر على الجهاز يقدر يشوف [[ps]]. ([[sshpass -p 'pass']] أسوأ: درس «كونسول الاستضافة بيقول login:» بيوري إن الباسورد بيبان في سطر الأب حتى لو sshpass غطّاه.)

### (ب) الـ environment

~~~text محاولات قراية /proc/<pid>/environ بتاع sshpass
intern:  cat: /proc/3726/environ: Permission denied
root:    /proc/3726/environ: Permission denied     ← في Docker، الـ container مفيهوش CAP_SYS_PTRACE
bot:     SSHPASS=xxxxxxxxxxxxxxx
~~~

- يوزر تاني مش بيقدر يقرا env بتاع برنامجك. وده الفرق الحقيقي بين [[-e]] و [[-p]].
- [[sshpass]] بيكتب [[x]] فوق قيمة [[SSHPASS]] في الذاكرة بتاعته أول ما يقراها. (و root على سيرفر عادي بيقدر يقرا أي env؛ في المعمل اترفض لأن Docker بيشيل صلاحية [[ptrace]].)
- **بس:** لو عملت [[export SSHPASS=...]] في الـ shell، كل برنامج تشغّله من الـ shell ده بعد كده بياخده في الـ env بتاعه:

~~~text su - bot -c "export SSHPASS=Lab-only-Pass-9; env | grep -c SSHPASS; python3 -c '...'"
1
Lab-...
~~~

أي سكربت Python أو npm package أو أداة بتجمع «معلومات النظام» عند crash بتشوفه.

### (ج) الـ history

~~~bash
printf "export SSHPASS=Lab-typed-1\n export SSHPASS=Lab-typed-2\nexit\n" | su - bot -c "bash -i"
cat /home/bot/.bash_history
~~~

~~~text الناتج
export SSHPASS=Lab-typed-1
exit
~~~

السطر الأول اتسجّل في [[~/.bash_history]] بالباسورد. التاني (أوله مسافة) متسجّلش، لأن أوبونتو حاطط [[HISTCONTROL=ignoreboth]] في [[~/.bashrc]] (السطر ١٣): السطور اللي أولها مسافة والمكررة متتسجّلش. والأحسن خالص إنه مايتكتبش:

~~~bash
read -rs SSHPASS && export SSHPASS
~~~

[[read -s]] بيقرا من غير ما يظهر اللي بتكتبه، و [[-r]] متفكّش [[\]]. مفيش سطر في الـ history فيه الباسورد.

### (د) الملف والشات

- [[sshpass -f ~/.deployer.pass]]: الباسورد في ملف بصلاحيات [[-rw-------]] (بـ [[umask 077]] قبل ما تكتبه). [[ps]] بيوري اسم الملف بس. ده أحسن الـ ٣ في sshpass، بس الملف ده باسورد نصّي على الديسك وفي أي backup للفولدر.
- **الشات:** أي باسورد اتكتب في شات (مع AI أو زميل أو جروب) اتخزّن في سيرفرات حد تاني، وممكن يظهر في export أو screenshot أو لوج. اعتبره اتسرّب.

| الطريقة | [[ps]] | الـ env | history | ملف |
|---|---|---|---|---|
| [[sshpass -p 'pass']] | بيبان في سطر الأب | — | لو اتكتب بإيدك | لو في سكربت |
| [[SSHPASS=... sshpass -e]] | بيبان لو جوه [[bash -c "..."]] | نفس اليوزر و root | لو [[export]] اتكتب | لو في سكربت |
| [[sshpass -f file]] | اسم الملف بس | — | — | الملف نفسه |
| مفتاح | — | — | — | مفتاح خاص بس، وممكن تحدّه |

### نتايج [[sshpass]] لما حاجة تغلط

~~~text الناتج
Permission denied, please try again.
exit=5      ← باسورد غلط
exit=6      ← السيرفر مش في known_hosts (sshpass مبيوافقش لوحده)
~~~

---

## ٢. [[paramiko]] بالباسورد، وبالمفتاح

السكربت اللي اتعمل:

~~~python
# الطريقة اللي اتعملت في الشات: باسورد من متغير بيئة
import os, paramiko

client = paramiko.SSHClient()
client.set_missing_host_key_policy(paramiko.AutoAddPolicy())   # بيقبل أي سيرفر من غير سؤال
client.connect("localhost", username="deployer", password=os.environ["SSH_PW"])
_, out, _ = client.exec_command("hostname")
print(out.read().decode().strip())
client.close()
~~~

~~~text SSH_PW=... python3 run_pw.py ثم من غير SSH_PW
c404b0de6983
KeyError: 'SSH_PW'
~~~

مشكلتين: الباسورد، و [[AutoAddPolicy]]: أي سيرفر بيرد على العنوان ده (حد عامل نفسه السيرفر في نص الطريق) بيتقبل، والباسورد بيتبعتله. النسخة الصح:

~~~python
# الأصح: مفتاح، والسيرفر لازم يكون معروف في known_hosts
import os, paramiko

client = paramiko.SSHClient()
client.load_system_host_keys()                                  # ~/.ssh/known_hosts بتاع اليوزر بس
client.set_missing_host_key_policy(paramiko.RejectPolicy())     # سيرفر مش معروف = ارفض
client.connect(
    "localhost",
    username="deployer",
    key_filename=os.path.expanduser("~/.ssh/deploy_ed25519"),
    allow_agent=False,
    look_for_keys=False,
)
_, out, _ = client.exec_command("hostname")
print(out.read().decode().strip())
client.close()
~~~

~~~text أول تشغيل
paramiko.ssh_exception.SSHException: Server 'localhost' not found in known_hosts
~~~

حتى لو [[/etc/ssh/ssh_known_hosts]] فيه السيرفر ([[ssh]] نفسه شايفه): [[load_system_host_keys()]] في paramiko بيقرا [[~/.ssh/known_hosts]] بس. فضيف السيرفر هناك، **بعد ما تتأكد من البصمة**:

~~~bash
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
ssh-keyscan -t ed25519 localhost 2>/dev/null > /tmp/scan; ssh-keygen -lf /tmp/scan
cat /tmp/scan >> ~/.ssh/known_hosts && python3 run_key.py
~~~

~~~text الناتج
256 SHA256:xWjslgmhq8bImbgN/WkJOTUppDwFh/anmlDcn5NKPnU root@c404b0de6983 (ED25519)
256 SHA256:xWjslgmhq8bImbgN/WkJOTUppDwFh/anmlDcn5NKPnU localhost (ED25519)
c404b0de6983
~~~

السطر الأول اتشغّل **على السيرفر** (من كونسول الاستضافة أو جلسة موثوقة)، والتاني من جهاز الأتمتة. نفس البصمة = مفيش حد في النص. ([[ssh-keyscan]] لوحده بيصدّق أي حد بيرد، زي [[AutoAddPolicy]].) و [[allow_agent=False]] و [[look_for_keys=False]] = استخدم المفتاح ده بس.

---

## ٣. المفتاح

~~~text ssh -o BatchMode=yes deployer@localhost hostname (قبل المفتاح)
deployer@localhost: Permission denied (publickey,password).
exit=255
~~~

[[BatchMode=yes]] فشل على طول بدل ما يسأل باسورد ويعلّق السكربت. والقوسين بيقولوا السيرفر بيقبل إيه: [[publickey,password]].

~~~text ssh-keygen ثم ssh-copy-id
Generating public/private ed25519 key pair.
Your identification has been saved in /home/bot/.ssh/deploy_ed25519
Your public key has been saved in /home/bot/.ssh/deploy_ed25519.pub
/usr/bin/ssh-copy-id: INFO: Source of key(s) to be installed: "/home/bot/.ssh/deploy_ed25519.pub"
/usr/bin/ssh-copy-id: INFO: attempting to log in with the new key(s), to filter out any that are already installed
/usr/bin/ssh-copy-id: INFO: 1 key(s) remain to be installed -- if you are prompted now it is to install the new keys

Number of key(s) added: 1
~~~

~~~text ssh -i ~/.ssh/deploy_ed25519 -o BatchMode=yes deployer@localhost hostname
c404b0de6983
exit=0
~~~

و [[ssh-copy-id]] حط الصلاحيات الصح: [[drwx------]] لـ [[~/.ssh]] و [[-rw-------]] لـ [[authorized_keys]] (لو أوسع من كده sshd بيتجاهل الملف). وفي المعمل الباسورد اتدّى لـ [[ssh-copy-id]] بـ [[sshpass -e]] عشان المعمل بيتشغّل لوحده؛ على سيرفر حقيقي بتكتبه بإيدك مرة واحدة. (ولو [[ssh-copy-id]] مش موجود، زي ويندوز: درس «نقل مفتاح SSH» في تاب VPS.)

---

## ٤. مفتاح لأداة من بره (أو مساعد AI): بحدود

«أنا هضيف مفتاحك بدل الباسورد»: الأداة بتعمل مفتاحها عندها وتدّيك الـ [[.pub]] بس، وانت بتضيفه بقيود:

~~~bash
echo "from=\"127.0.0.1,::1\",no-agent-forwarding,no-port-forwarding,no-X11-forwarding $(cat agent_ed25519.pub)" >> ~/.ssh/authorized_keys
~~~

| القيد | معناه |
|---|---|
| [[from="..."]] | المفتاح ده مقبول من العناوين دي بس. في الحقيقة: IP الجهاز أو الـ runner اللي بتشتغل منه الأداة |
| [[no-agent-forwarding]] | ميقدرش يستخدم مفاتيح تانية من الـ agent بتاعه على السيرفر |
| [[no-port-forwarding]] | ميعملش tunnels للشبكة الداخلية عن طريق السيرفر |
| [[no-X11-forwarding]] | مفيش شاشات |

(الشرح الكامل وقيود زي [[command=]] في درس «authorized_keys options».)

**الفخ اللي حصل:** أول مرة [[from="127.0.0.1"]] بس:

~~~text ssh -i ~/.ssh/agent_ed25519 -o BatchMode=yes deployer@localhost whoami
deployer@localhost: Permission denied (publickey).
~~~

~~~text ssh -v ... | grep Connecting
debug1: Connecting to localhost [::1] port 22.
~~~

[[localhost]] راح لـ IPv6 ([[::1]])، مش [[127.0.0.1]]. نفس الحكاية على سيرفر حقيقي لو الأداة عندها IPv6: حط العنوانين، و [[ssh -v]] بيقولك اتوصل منين. بعد [[from="127.0.0.1,::1"]]: [[deployer]].

ولما الشغل يخلص، شيله:

~~~bash
sed -i "/ ai-agent$/d" ~/.ssh/authorized_keys
grep -c ai-agent ~/.ssh/authorized_keys
~~~

~~~text الناتج
0
deployer@localhost: Permission denied (publickey).
~~~

[[/ ai-agent$/d]]: امسح أي سطر آخره [[ ai-agent]] (التعليق اللي اتحط بـ [[-C]] لما المفتاح اتعمل). عشان كده التعليق مهم.

---

## ٥. اقفل الباسوردات على السيرفر

~~~bash
echo "PasswordAuthentication no" > /etc/ssh/sshd_config.d/60-no-passwords.conf
sshd -t; echo "sshd -t exit=$?"
sshd -T | grep -E "^(passwordauthentication|kbdinteractiveauthentication|pubkeyauthentication|permitrootlogin) "
~~~

~~~text الناتج
sshd -t exit=0
permitrootlogin without-password
pubkeyauthentication yes
passwordauthentication yes
kbdinteractiveauthentication no
~~~

[[yes]]! الـ syntax سليم بس الإعداد مااتطبقش. [[sshd_config]] في أوبونتو أول حاجة فيه (السطر ١٢) [[Include /etc/ssh/sshd_config.d/*.conf]]، والملفات بتتقرا بالترتيب الأبجدي، و sshd بياخد **أول** قيمة لكل إعداد. [[50-cloud-init.conf]] قبل [[60-...]]، فـ [[yes]] كسبت. (نفس الفخ في درس «sshd_config» في تاب VPS.) الحل: اسم أقل، أو عدّل [[50-cloud-init.conf]] نفسه:

~~~bash
rm /etc/ssh/sshd_config.d/60-no-passwords.conf
printf "PasswordAuthentication no\nKbdInteractiveAuthentication no\n" > /etc/ssh/sshd_config.d/01-no-passwords.conf
sshd -t && echo "syntax ok"
sshd -T | grep -E "^(passwordauthentication|kbdinteractiveauthentication) "
~~~

~~~text الناتج
syntax ok
passwordauthentication no
kbdinteractiveauthentication no
~~~

و [[KbdInteractiveAuthentication]] لازم [[no]] كمان: ده طريق تاني بيسأل باسورد (عن طريق PAM). وغلطة كتابة واحدة:

~~~text PasswordAuthentication noo
/etc/ssh/sshd_config.d/01-no-passwords.conf line 1: unsupported option "noo".
sshd -t exit=255
~~~

عشان كده [[sshd -t]] **قبل** الـ reload دايمًا: sshd بإعداد بايظ ممكن ميقومش، وانت داخل بـ SSH.

### الـ reload، والتأكيد من ترمنال تاني

~~~text قبل الـ reload: الباسورد لسه شغّال
c404b0de6983
exit=0
~~~

الملف اتغيّر بس sshd لسه شغّال بالإعداد القديم. على السيرفر [[systemctl reload ssh]] (في المعمل مفيش systemd، فـ [[kill -HUP]] على الـ PID اللي في [[/run/sshd.pid]]، وده نفس اللي [[reload]] بيعمله). الـ reload مبيقفلش الجلسات المفتوحة.

~~~text بعد الـ reload، من ترمنال تاني
ssh -o PreferredAuthentications=password,keyboard-interactive -o PubkeyAuthentication=no deployer@localhost hostname
deployer@localhost: Permission denied (publickey).
exit=255

ssh -i ~/.ssh/deploy_ed25519 -o BatchMode=yes deployer@localhost hostname
c404b0de6983
exit=0
~~~

[[(publickey)]] لوحدها = السيرفر مبقاش بيعرض الباسورد خالص. وسيب الجلسة الأولى مفتوحة لحد ما التأكيد ده يعدّي.

---

## ٦. الباسورد اللي اتكتب في الشات

~~~text passwd -S ثم passwd -l ثم passwd -S
deployer P 2026-11-03 0 99999 7 -1
passwd: password changed.
deployer L 2026-11-03 0 99999 7 -1
~~~

- [[P]] = فيه باسورد، و [[L]] = مقفول. [[passwd -l]] بيحط [[!]] قدام الـ hash في [[/etc/shadow]]، فمفيش باسورد يطابق.
- المفتاح لسه شغّال بعدها (اتجرّب: [[hostname]] رجع). لو محتاج باسورد لـ [[sudo]] أو الكونسول: [[passwd deployer]] بباسورد جديد طويل محدش شافه، مش القديم.
- وشوف حد دخل بيه ولا لأ. على السيرفر: [[journalctl -u ssh --since "7 days ago" | grep -E "Accepted (password|publickey)"]] (من الوثائق؛ المعمل مفيهوش systemd). في المعمل sshd اتشغّل بـ [[-E /var/log/sshd.log]]:

~~~text grep -E "Accepted|Connection closed" /var/log/sshd.log
Accepted publickey for deployer from ::1 port 50000 ssh2: ED25519 SHA256:4Gmm9HJNM2UCIAfFoR4uF2VsNo9xKNfP01uF3OwuXIc
Connection closed by authenticating user deployer ::1 port 50000 [preauth]
~~~

السطر الأول دخول بمفتاح (والبصمة بتقول أنهي مفتاح). التاني محاولة من غير مفتاح اتقفلت قبل الدخول. أي [[Accepted password]] من عنوان مش معروف بعد ما الباسورد اتكتب في الشات = اعتبر السيرفر مخترق.

---

## ٧. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| [[sshpass -p]] في سكربت | بيبان في [[ps]] وفي الملف والـ history |
| [[sshpass -e]] و [[export SSHPASS]] | أحسن في [[ps]]، بس في env كل برنامج بعده، وفي الـ history لو اتكتب، والسيرفر لازم يقبل باسوردات |
| [[sshpass -f]] | أحسن الـ ٣، بس لسه باسورد نصّي، ومينفعش تحدّه بـ [[from=]] |
| [[paramiko]] بـ [[AutoAddPolicy]] | بيبعت الباسورد (أو بيثق) في أي سيرفر بيرد |
| تسيب الباسورد بعد ما المفتاح يشتغل | اتكتب في شات، فهو مش سر |
| تضيف المفتاح العام للأداة من غير قيود | لو اتسرّب، داخل من أي مكان وبيعمل tunnels |

---

## الخلاصة

| الخطوة | الأمر | المتوقع |
|---|---|---|
| مفتاح للأداة | [[ssh-keygen -t ed25519 -N "" -C name -f key]] | ملفين [[key]] و [[key.pub]] |
| حطه | [[ssh-copy-id -i key.pub user@host]] | [[Number of key(s) added: 1]] |
| حدّه | [[from="IP",no-port-forwarding,...]] في [[authorized_keys]] | من عنوان تاني: [[Permission denied]] |
| جرّب | [[ssh -i key -o BatchMode=yes]] | الأمر اشتغل، ولو لأ 255 على طول |
| اقفل الباسورد | ملف [[01-...]] في [[sshd_config.d]] و [[sshd -t]] و [[sshd -T]] و reload | [[passwordauthentication no]] |
| اتأكد | [[ssh -o PubkeyAuthentication=no]] | [[Permission denied (publickey).]] |
| الباسورد المتسرّب | [[passwd -l]] أو [[passwd]] جديد، واللوج | [[L]]، ومفيش [[Accepted password]] غريب |`,
        deep: {
          why: R`الباسورد سر واحد بيفتح كل حاجة، ومينفعش تحدّه بمكان ولا بأوامر، ولما يتنقل كنص (شات، سكربت، env) بيوصل لأماكن انت مش متحكم فيها. المفتاح بيفضل على الجهاز اللي اتعمل عليه، والسيرفر عنده الجزء العام بس (مش سر)، وتقدر تحدّه وتشيله لوحده من غير ما تغيّر حاجة لحد تاني. وطالما السيرفر بيقبل باسوردات، أي bot على الإنترنت بيجرّب يخمّن (fail2ban بيخفف بس).`,
          how: R`[[sshpass]] بيفتح pseudo-terminal، ويشغّل [[ssh]] جواه، ولما ssh يطبع [[password:]] بيكتب الباسورد. فلازم السيرفر يسأل باسورد. و [[ps]] بيقرا [[/proc/<pid>/cmdline]] اللي أي يوزر يقدر يقراه، و [[/proc/<pid>/environ]] محمي بـ ptrace (نفس اليوزر أو root بالصلاحية). و [[ssh-copy-id]] بيدخل بأي طريقة متاحة ويضيف المفتاح لـ [[authorized_keys]]. وعند الدخول بالمفتاح، السيرفر بيتأكد إن المفتاح العام في الملف وبيطلب توقيع بالمفتاح الخاص، والقيود في أول السطر بتتطبق بعد ما المفتاح يتقبل. و [[sshd]] بيقرا الإعدادات من فوق لتحت وبياخد أول قيمة، و [[Include]] في أول الملف بيخلّي ملفات [[sshd_config.d]] أولى من الملف الأساسي. و [[SIGHUP]] (reload) بيخلّي sshd يعيد قراية الإعدادات للاتصالات الجديدة بس.`,
          when: R`أي سكربت أو cron أو CI أو مساعد AI أو أداة نشر بتدخل سيرفر. وأي مرة تلاقي [[sshpass]] أو [[password=]] في سكربت أو ملف إعدادات، أو باسورد اتكتب في شات أو تذكرة. وبعد ما تسلّم سيرفر لحد أو تستلمه.`,
          mistakes: R`تكتب الباسورد في الشات أو في السكربت. وتعمل [[export SSHPASS]] في ترمنال وتكمّل شغل عادي فيه. وتستخدم [[AutoAddPolicy]] أو [[StrictHostKeyChecking=no]] عشان «الأداة متعلّقش». وتستخدم مفتاحك الشخصي للأداة بدل مفتاح ليها. وتضيف مفتاح الأداة من غير [[from=]]. وتنسى [[::1]] أو IPv6 في [[from=]]. وتحط [[PasswordAuthentication no]] في ملف اسمه بعد [[50-cloud-init.conf]]. وتعمل reload من غير [[sshd -t]]. وتقفل الباسورد قبل ما تجرّب المفتاح من ترمنال تاني. ومتغيّرش الباسورد اللي اتكتب في الشات.`
        },
        sol: R`[[ps]] من [[intern]]: سطر [[bash -c ... SSHPASS=Lab-only-Pass-9 ...]] ظاهر، وسطر [[sshpass -e ssh ...]] من غير باسورد. [[environ]]: [[Permission denied]] لـ [[intern]]، و [[SSHPASS=xxxxxxxxxxxxxxx]] لـ [[bot]]. الـ history: السطر من غير مسافة بس. [[sshpass]]: [[exit=5]] باسورد غلط، و [[exit=6]] سيرفر مش معروف. paramiko بالمفتاح أول مرة: [[Server 'localhost' not found in known_hosts]]. [[BatchMode]] من غير مفتاح: [[Permission denied (publickey,password).]] و 255. بعد [[ssh-copy-id]]: [[Number of key(s) added: 1]] و [[hostname]]. [[from="127.0.0.1"]] لوحده: [[Permission denied (publickey).]] لأن [[Connecting to localhost [::1]]]. ملف [[60-...]]: [[passwordauthentication yes]]، و [[01-...]]: [[no]]. [[noo]]: [[unsupported option "noo".]] و 255. بعد الـ reload: [[Permission denied (publickey).]]، والمفتاح شغّال. [[passwd -S]]: [[P]] ثم [[L]].

اتجرّب في [[ubuntu:24.04]] في Docker (OpenSSH 9.6p1، sshpass 1.09، paramiko 2.12.0). [[systemctl reload ssh]] و [[journalctl -u ssh]] من الوثائق (مفيش systemd في الـ container).`,
        practice: [
          { lvl: 'سريع', t: R`من غير ما تبص: اكتب ٤ أماكن الباسورد ممكن يتسرّب فيها لما سكربت يستخدم [[sshpass]]، وجنب كل واحد أمر تتأكد بيه.`, done: R`ذكرت [[ps]] ([[ps -eo user,args]] من يوزر تاني)، والـ env ([[cat /proc/<pid>/environ]] أو [[env]] في برنامج ابن)، والـ history ([[cat ~/.bash_history]])، والملفات ([[grep -rn "sshpass\|SSHPASS" ~ /etc]])، وأي واحد الشات.` },
          { lvl: 'تطبيق', t: R`اقرا وتوقّع: ملفات [[sshd_config.d]] فيها [[10-hardening.conf]] ([[PasswordAuthentication no]]) و [[50-cloud-init.conf]] ([[PasswordAuthentication yes]]) و [[99-local.conf]] ([[PasswordAuthentication yes]] و [[PermitRootLogin no]]). توقّع [[sshd -T]] لـ [[passwordauthentication]] و [[permitrootlogin]]، وبعدين اعملهم في المعمل.`, done: R`توقعت [[passwordauthentication no]] (من [[10-]]، أول ملف) و [[permitrootlogin no]] (أول مرة الإعداد ده يظهر في [[99-]]، لأن سطره في الملف الأساسي متعلّق عليه)، و [[sshd -T]] طلّع الاتنين كده (اتجرّب على Ubuntu 24.04)، وكتبت قاعدة «أول قيمة تكسب» بكلامك.` },
          { lvl: 'تطبيق', t: R`صلّح الكود البايظ: [[deploy.py]] فيه [[client.set_missing_host_key_policy(paramiko.AutoAddPolicy())]] و [[password="Summer2026"]] مكتوب في الملف، و [[deploy.sh]] فيه [[sshpass -p "$PW" ssh -o StrictHostKeyChecking=no ...]]. حوّل الاتنين لمفتاح و known_hosts، واكتب إيه اللي هيحصل لو حد عمل نفسه السيرفر في كل نسخة.`, done: R`الاتنين شغّالين بمفتاح ([[key_filename]] و [[ssh -i ... -o BatchMode=yes]])، وسيرفر بمفتاح host مختلف بيترفض في الاتنين ([[not found in known_hosts]] و [[Host key verification failed.]])، و [[grep -rn "password=\|sshpass" .]] فاضي.` },
          { lvl: 'تطبيق', t: R`ابني [[add-tool-key.sh <pubkey-file> <from-ips> <label>]] على السيرفر: بيتأكد إن الملف مفتاح صالح ([[ssh-keygen -lf]])، ويضيفه لـ [[authorized_keys]] بـ [[from=]] والقيود والـ label في الآخر، ومبيضيفوش مرتين لو موجود، و [[--remove <label>]] بيشيله.`, done: R`إضافة مرتين = سطر واحد ([[grep -c label]] = 1)، وملف مش مفتاح بيترفض برسالة، والدخول من IP مش في اللستة [[Permission denied]]، و [[--remove]] بيرجّع العدد 0 والدخول بيترفض.` },
          { lvl: 'تحدي', t: R`محاكاة: ٣ سيرفرات (٣ containers فيها sshd) بتقبل باسوردات، وواحد عليه [[sshpass]] في cron. اعمل خطة ونفّذها: مفتاح للأداة على الـ ٣، وتغيير الـ cron، وقفل الباسورد بالترتيب الآمن (من غير ما تتقفل بره ولا الأداة تقف دقيقة)، وتأكيد آلي في الآخر.`, done: R`سكربت تأكيد بيلف على الـ ٣ ويطبع لكل واحد: المفتاح [[OK]]، والباسورد [[refused]]، و [[sshd -T]] [[no]]، والـ cron اشتغل بعد التغيير (سطر في اللوج بالوقت)، ومفيش [[sshpass]] في أي ملف.` },
          { lvl: 'تحدي', t: R`اشرحها: اكتب الرسالة اللي تبعتها لمساعد AI (أو زميل) بدل الباسورد: إزاي يعمل مفتاحه، ويبعتلك إيه بالظبط، وانت هتعمل إيه، وهيدخل إزاي، وإمتى المفتاح هيتشال. من غير ما الرسالة فيها أي سر.`, done: R`الرسالة فيها: [[ssh-keygen -t ed25519 -C <label>]] عنده، يبعت [[.pub]] بس، انت هتضيفه بـ [[from=]] وقيود، هيدخل بـ [[-o BatchMode=yes]]، وهيتشال بعد المهمة بـ [[sed -i "/ <label>$/d"]]، ومفيش ولا باسورد أو مفتاح خاص فيها.` },
        ],
        ci: [
          { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`ssh-keygen -q -t ed25519 -N "" -C "ai-agent" -f ./agent_ed25519
ssh-keygen -lf ./agent_ed25519.pub | awk '{print $1, $NF}'
echo "from=\"127.0.0.1,::1\",no-agent-forwarding,no-port-forwarding,no-X11-forwarding $(cat agent_ed25519.pub)" > authorized_keys
echo "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOtherKeyOtherKeyOtherKeyOtherKeyOther other@laptop" >> authorized_keys
grep -c " ai-agent$" authorized_keys
cut -d' ' -f1 authorized_keys | head -1
sed -i.bak "/ ai-agent$/d" authorized_keys
echo "after remove: $(grep -c ai-agent authorized_keys)"
wc -l < authorized_keys | tr -d ' '`, expect: [R`256 (ED25519)`, R`from="127.0.0.1,::1",no-agent-forwarding,no-port-forwarding,no-X11-forwarding`, R`after remove: 0`] },
        ],
      },
        {
          cmd: "من ويندوز للسيرفر: المفتاح بسطر واحد، و BatchMode، وتنصيص بيضيع",
          title: "من PowerShell على ويندوز لسيرفر لينكس: تحط المفتاح العام بـ pipe لـ ssh (مفيش ssh-copy-id)، وتتأكد إنه شغال بـ BatchMode=yes، وتقفل الباسورد بأمان. وفخين: «The token '&&' is not a valid statement separator» في 5.1، و «Cannot: command not found» لما علامات \" جوه الأمر بتضيع",
          learn: R`تحط مفتاحك على السيرفر من PowerShell في سطر واحد ([[Get-Content key.pub | ssh … "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 …"]])، وتعرف إن اللي بين التنصيص بيتنفّذ على السيرفر مش عندك. تتأكد إن الدخول بالمفتاح شغال من غير ما يسألك باسورد ([[-o BatchMode=yes]])، وبعدها بس تقفل [[PasswordAuthentication]] بعد [[sshd -t]]. وتفهم ليه [[&&]] بيقع في Windows PowerShell 5.1، وليه أمر فيه [[" "]] جوه [[' ']] بيتكسر على السيرفر من 5.1 وبيشتغل من pwsh 7.`,
          out: R`قبل المفتاح: [[Permission denied (publickey,password,keyboard-interactive).]] و [[exit=255]]. بعد الـ pipe: [[ok]] و [[-rw------- authorized_keys]]. بعد قفل الباسورد: [[Permission denied (publickey).]] للباسورد، و [[key still ok]]. ومن 5.1: [[bash: line 1: Cannot: command not found]]، ومن pwsh 7.7 نفس السطر طلّع النتيجة.`,
          desc: R`عايز تدخل سيرفر لينكس بمفتاح بدل الباسورد، وانت على ويندوز. الشات قالك تلصق [[mkdir -p ~/.ssh && echo '…' >> ~/.ssh/authorized_keys]]. لصقته في PowerShell **على جهازك** بالغلط.
1. **العَرَض الأول:** [[The token '&&' is not a valid statement separator in this version.]]: ده Windows PowerShell 5.1 (مفيهوش [[&&]])، ومحصلش أي حاجة. (في pwsh 7 [[&&]] شغال، والسطر كان هيتنفّذ **على جهازك** مش السيرفر.)
2. **الطريقة الصح من جهازك:** [[Get-Content key.pub | ssh user@host "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"]]. المفتاح بيعدّي على الـ stdin، واللي بين التنصيص بيتنفّذ في bash على السيرفر.
3. **[[Permission denied, please try again.]] تلات مرات:** الباسورد غلط. في الـ console القديم [[Ctrl+V]] ممكن ميلصقش في خانة الباسورد (ومبيظهرش حاجة)، فالصق بكليك يمين.
4. **التأكيد:** [[ssh -o BatchMode=yes user@host echo ok]]: [[BatchMode]] بيمنع أي سؤال، فلو المفتاح مش شغال بيقول [[Permission denied (publickey,…)]] على طول بدل ما يسألك باسورد ويخبّي المشكلة.
5. **بعدها:** [[PasswordAuthentication no]] و [[sshd -t]] و reload، وانت سايب جلسة مفتوحة.
6. **الفخ التاني:** أمر زي [['pm2 logs api --nostream | grep -iE "error|Cannot find"']] من 5.1 طلّع [[bash: line 1: Cannot: command not found]]: علامات [["]] ضاعت وهي رايحة لـ [[ssh.exe]]، فالـ [[|]] اللي جوه النمط بقى pipe على السيرفر.`,
          example: R`Get-Content key.pub | ssh -p 2222 app@127.0.0.1 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"
ssh -p 2222 -i key -o BatchMode=yes app@127.0.0.1 echo ok
sudo sshd -t && sudo systemctl reload ssh
ssh app@host 'pm2 logs api --nostream | grep -iE "error|Cannot find|listening"'
ssh app@host 'pm2 logs api --nostream | grep -iE error\|listening\|Cannot.find'
ssh app@host 'pm2 logs api --nostream | grep -iE ''error|Cannot find|listening'''`,
          lines: [
            R`[[Get-Content key.pub]] بيطبع المفتاح العام، و [[|]] بيبعته لـ stdin بتاع ssh. على السيرفر: [[mkdir -p]] بيعمل الفولدر لو مش موجود، و [[cat >>]] بيضيف اللي جاي من الـ stdin في آخر الملف (من غير ما يمسح مفاتيح قديمة)، و [[chmod 600]] لأن sshd بيرفض الملف لو حد تاني يقدر يكتب فيه. السطر بيسألك الباسورد مرة واحدة.`,
            R`[[-i key]] المفتاح الخاص، و [[BatchMode=yes]] = ممنوع تسألني أي حاجة. [[ok]] = المفتاح شغال. أي حاجة تانية = لسه.`,
            R`على السيرفر: [[sshd -t]] بيفحص ملف الإعدادات من غير ما يغيّر حاجة، والـ reload بيحصل بس لو الفحص عدّى (الخدمة اسمها [[ssh]] في Ubuntu و [[sshd]] في توزيعات تانية).`,
            R`من Windows PowerShell 5.1 ده بيتكسر: علامات [["]] بتضيع، والسيرفر بيشوف [[grep -iE error|Cannot find|listening]].`,
            R`الحل الأبسط: نمط من غير مسافات ولا [["]]. [[\|]] = «أو» في الـ regex، و [[.]] بدل المسافة (أي حرف).`,
            R`أو جوه [[' ']] في PowerShell، علامة [[']] بتتكتب [['']] (اتنين ورا بعض)، فالسيرفر بيستلم النمط بين [[' ']].`,
          ],
          try: R`شغّل سيرفر SSH في Docker (القسم ١)، واعمل مفتاح جديد في فولدر المعمل، وحطه بالـ pipe من PowerShell، واتأكد بـ [[BatchMode]]. وبعدين جرّب سطر [[grep]] اللي فيه [["]] من [[powershell]] (5.1) ومن [[pwsh]] (7).`,
          pre: [{ to: "bash/ssh", why: R`[[ssh-keygen]] و [[ssh-copy-id]] والمفتاح العام والخاص أول مرة` }, { to: "sshc/أتمتة SSH من غير باسورد", why: R`لما المفتاح يشتغل، السكربتات بتعتمد على [[BatchMode]]` }, { to: "ps/; و && و ||", why: R`ليه [[&&]] موجود في 7 ومش في 5.1` }],
          teach: R`## ١. المعمل: سيرفر SSH في Docker على جهازك

~~~bash
docker run -d --name lab-sshd -p 127.0.0.1:2222:22 alpine:3.20 sh -c '
  for i in 1 2 3 4 5; do apk add --no-cache openssh bash && break; sleep 3; done
  ssh-keygen -A
  adduser -D -s /bin/bash app && echo "app:lab-pass-123" | chpasswd
  sed -i "s/^#*PasswordAuthentication.*/PasswordAuthentication yes/" /etc/ssh/sshd_config
  exec /usr/sbin/sshd -D -e'
docker logs lab-sshd 2>&1 | tail -2
~~~

~~~text
Server listening on 0.0.0.0 port 22.
Server listening on :: port 22.
~~~

- [[-p 127.0.0.1:2222:22]]: البورت ٢٢ جوه الكونتينر يبان على ٢٢٢٢ على جهازك بس (مش على الشبكة).
- اللوب حوالين [[apk add]]: النت كان بيقطع، وأول مرة طلع [[openssh (no such package)]] لأن الفهرس مانزلش. التكرار حلّها.
- [[ssh-keygen -A]]: مفاتيح السيرفر نفسه. و [[app]] مستخدم بباسورد معمل.

وعلى جهازك مفتاح جديد **في فولدر المعمل** (مش [[~/.ssh]] بتاعك)، وملف إعدادات فاضي و known_hosts خاص بالمعمل:

~~~bash
: > cfg && ssh-keygen -q -t ed25519 -N "" -C "lab-laptop" -f key
O="-F cfg -o UserKnownHostsFile=kh -o StrictHostKeyChecking=accept-new -p 2222"
~~~

[[-F cfg]]: متقراش [[~/.ssh/config]] بتاعك. [[UserKnownHostsFile=kh]]: متكتبش في الـ known_hosts بتاعك. ([[-N ""]] = من غير passphrase، للمعمل بس. مفتاحك الحقيقي يبقى عليه passphrase و [[ssh-agent]].)

## ٢. الفخ الأول: لصقت أوامر السيرفر في PowerShell عندك

~~~text powershell -NoProfile (Windows PowerShell 5.1)
PS> mkdir -p ~/.ssh && echo 'ssh-ed25519 AAAA lab' >> ~/.ssh/authorized_keys
At line:1 char:17
+ mkdir -p ~/.ssh && echo 'ssh-ed25519 AAAA lab' >> ~/.ssh/authorized_k ...
+                 ~~
The token '&&' is not a valid statement separator in this version.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : InvalidEndOfLine
~~~

- ده خطأ **قراية** (ParserError): السطر ماتنفّذش خالص، ولا حتى [[mkdir]]. كويس إنه وقع.
- [[&&]] دخل PowerShell في نسخة 7. في pwsh 7 نفس السطر كان هيشتغل **على جهازك**: [[mkdir -p ~/.ssh]] على ويندوز، والمفتاح يتكتب في ملف على اللابتوب. مفيش خطأ، ومفيش حاجة اتعملت على السيرفر.
- القاعدة: أوامر السيرفر تتكتب **بعد** ما تدخل السيرفر (البرومبت بيبقى [[app@server:~$]])، أو جوه التنصيص بتاع [[ssh]] زي الجاي.

## ٣. قبل المفتاح: BatchMode بيقولك الحقيقة

~~~text ssh $O -i key -o BatchMode=yes app@127.0.0.1 echo ok; echo "exit=$?"
Warning: Permanently added '[127.0.0.1]:2222' (ED25519) to the list of known hosts.
app@127.0.0.1: Permission denied (publickey,password,keyboard-interactive).
exit=255
~~~

من غير [[BatchMode]]، ssh كان هيسألك الباسورد، وانت تكتبه وتدخل، وتفتكر المفتاح شغال. [[BatchMode=yes]] بيقول «لو مش هتعرف تدخل من غير ما تسألني، افشل». والقوسين بيقولوا السيرفر بيقبل إيه: [[publickey]] و [[password]] و [[keyboard-interactive]]. [[exit=255]] = ssh نفسه فشل (مش الأمر اللي على السيرفر).

## ٤. الباسورد الغلط

~~~text (الباسورد غلط، ومن غير المفتاح)
Permission denied, please try again.
Permission denied, please try again.
app@127.0.0.1: Permission denied (publickey,password,keyboard-interactive).
~~~

تلات محاولات (رقم افتراضي في sshd) والتالتة بتقفل. لو متأكد إنك بتكتبه صح: خانة الباسورد مبتعرضش حاجة، و [[Ctrl+V]] في console قديم ممكن ميلصقش. الصق بكليك يمين، أو اكتبه بإيدك. ولو لوحة الـ VPS فيها «Browser terminal»، ادخل منها وحط المفتاح من هناك.

(في المعمل الباسورد اتبعت بـ [[SSH_ASKPASS]] و [[SSH_ASKPASS_REQUIRE=force]]: برنامج صغير بيطبع الباسورد بدل ما تكتبه، عشان التجربة تتعاد من غير إيد. متستخدمهاش بباسورد حقيقي محطوط في ملف.)

## ٥. حط المفتاح بسطر واحد

~~~bash
cat key.pub | ssh $O -o PubkeyAuthentication=no app@127.0.0.1 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"
ssh $O -i key -o BatchMode=yes app@127.0.0.1 echo ok
ssh $O -i key -o BatchMode=yes app@127.0.0.1 'ls -l ~/.ssh/authorized_keys; wc -l < ~/.ssh/authorized_keys'
~~~

~~~text
ok
-rw-------    1 app      app             92 Dec 23 00:32 /home/app/.ssh/authorized_keys
1
~~~

- اللي بين التنصيص بيتنفّذ في bash **على السيرفر**. [[~]] هناك = [[/home/app]].
- [[cat >>]] على السيرفر بيقرا اللي جاي في الـ stdin بتاع ssh، وده المفتاح اللي [[cat key.pub]] بعته.
- [[-rw-------]]: صاحب الملف بس. لو الملف أو الفولدر مفتوحين للكتابة لغيرك، sshd بيتجاهل المفتاح (والرسالة في لوج السيرفر، مش عندك).

ونفس الحركة من **pwsh** بـ [[ssh.exe]] بتاع ويندوز، لمفتاح تاني (والدخول بالأول):

~~~text pwsh 7.7 (OpenSSH_for_Windows_9.5p2)
PS> Get-Content key2.pub | ssh.exe -F cfg -o UserKnownHostsFile=kh -p 2222 -i key app@127.0.0.1 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"; "exit=$LASTEXITCODE"
exit=0
PS> ssh.exe -F cfg -o UserKnownHostsFile=kh -p 2222 -i key2 -o BatchMode=yes app@127.0.0.1 "wc -l < ~/.ssh/authorized_keys"
2
~~~

على جهازك الحقيقي المفتاح في [[$env:USERPROFILE\.ssh\id_ed25519.pub]]. وفي Git Bash فيه [[ssh-copy-id]] بيعمل نفس الحاجة.

## ٦. اقفل الباسورد، بالترتيب ده

~~~bash
ssh $O -i key -o BatchMode=yes app@127.0.0.1 true && echo "key works, safe to turn passwords off"
# على السيرفر (في المعمل بـ docker exec، وعلى VPS بـ sudo):
sed -i "s/^PasswordAuthentication yes/PasswordAuthentication no/; s/^#*KbdInteractiveAuthentication.*/KbdInteractiveAuthentication no/" /etc/ssh/sshd_config
sshd -t && echo "config ok" && kill -HUP 1
~~~

~~~text
key works, safe to turn passwords off
config ok
~~~

~~~text بعدها: الباسورد، والمفتاح
app@127.0.0.1: Permission denied (publickey).
key still ok
~~~

- **الترتيب:** المفتاح يتأكد بـ BatchMode **الأول**. لو قفلت الباسورد والمفتاح مش شغال، اتقفلت بره السيرفر.
- [[sshd -t]] قبل الـ reload. سطر غلط في الملف:

~~~text
/etc/ssh/sshd_config line 122: unsupported option "maybe".
~~~

  والـ [[&&]] بيمنع الـ reload، فالسيرفر بيفضل شغال بالإعدادات القديمة.
- [[kill -HUP 1]] في الكونتينر (sshd هو البروسس رقم ١). على VPS بـ systemd: [[sudo systemctl reload ssh]].
- القوسين بقوا [[(publickey)]] بس: السيرفر مبقاش بيقبل باسورد.
- **سيب جلسة مفتوحة** وانت بتعدّل، وجرّب من جلسة جديدة. لو حاجة باظت، صلّح من القديمة.
- في Ubuntu فيه ملفات في [[/etc/ssh/sshd_config.d/]] (زي ملف cloud-init) ممكن تكتب [[PasswordAuthentication yes]] وتغلب الملف الأساسي (من وثائق Ubuntu). [[sudo sshd -T | grep -i passwordauth]] بيطبع القيمة اللي sshd هيستخدمها فعلًا.

## ٧. الفخ التاني: علامات " بتضيع في الطريق لـ ssh.exe

على السيرفر برنامج اسمه [[pm2]] (هنا سكربت معمل بيطبع ٣ سطور لوج). عايز السطور اللي فيها [[error]] أو [[Cannot find]] أو [[listening]]:

~~~powershell q.ps1
$ssh = 'C:\Windows\System32\OpenSSH\ssh.exe'
$o = @('-F','cfg','-o','UserKnownHostsFile=kh','-p','2222','-i','key','-o','BatchMode=yes','app@127.0.0.1')
"== PS $($PSVersionTable.PSVersion) mode=$PSNativeCommandArgumentPassing"
'--- A: double quotes inside single quotes'
& $ssh @o 'pm2 logs api --nostream | grep -iE "error|Cannot find|listening"'
'--- B: pattern without spaces or quotes'
& $ssh @o 'pm2 logs api --nostream | grep -iE error\|listening\|Cannot.find'
"--- C: single quotes doubled"
& $ssh @o 'pm2 logs api --nostream | grep -iE ''error|Cannot find|listening'''
~~~

~~~text powershell -NoProfile -File q.ps1   (Windows PowerShell 5.1)
== PS 5.1.26100.10248 mode=
--- A: double quotes inside single quotes
bash: line 1: Cannot: command not found
bash: line 1: listening: command not found
--- B: pattern without spaces or quotes
0|api | Server listening on port 3000
0|api | Error: Cannot find module x
--- C: single quotes doubled
0|api | Server listening on port 3000
0|api | Error: Cannot find module x
~~~

~~~text pwsh -NoProfile -File q.ps1   (pwsh 7.7)
== PS 7.7.1 mode=Windows
--- A: double quotes inside single quotes
0|api | Server listening on port 3000
0|api | Error: Cannot find module x
...
~~~

اللي حصل في A على 5.1:

1. PowerShell بيبني سطر أوامر نصّي لـ [[ssh.exe]] (البرامج العادية في ويندوز بتاخد سطر واحد وتقسمه بنفسها).
2. 5.1 بيحط الـ argument بين [["]] من غير ما يهرّب الـ [["]] اللي جواه، فـ [[ssh.exe]] بيقسم السطر غلط والعلامات بتختفي.
3. السيرفر استلم [[pm2 logs api --nostream | grep -iE error|Cannot find|listening]]: تلات pipes. [[Cannot find]] و [[listening]] بقوا أسامي أوامر: [[command not found]].

**إزاي تعرف إن ده السبب:** الأمر اللي قبل أول [[|]] اشتغل، والكلمات اللي في الخطأ ([[Cannot]]، [[listening]]) **من جوه النمط بتاعك**. يعني المشكلة في التنصيص عندك، مش في السيرفر.

**pwsh 7.3 والأحدث** بيهرّب العلامات صح (المتغير [[$PSNativeCommandArgumentPassing]] قيمته [[Windows]] على ويندوز). ولو حد رجّعه لـ [[Legacy]]:

~~~text pwsh 7.7 و $PSNativeCommandArgumentPassing = "Legacy"
--- A: double quotes inside single quotes
bash: line 1: Cannot: command not found
bash: line 1: listening: command not found
~~~

| الحل | يشتغل في | ليه |
|---|---|---|
| B: نمط من غير مسافات ولا [["]] | 5.1 و 7 و Git Bash | مفيش حاجة تتهرّب |
| C: [['']] جوه [[' ']] | 5.1 و 7 | السيرفر بيستلم النمط بين [[' ']]، و bash هناك بيحميه |
| شغّل الأمر من Git Bash | Git Bash | bash بيبعت الـ argument زي ما هو (جرّبته: نفس السطور) |
| pwsh 7.3+ | 7 بس | التهريب اتصلّح |
| سكربت على السيرفر ([[ssh host ./logs.sh]]) | كله | مفيش تنصيص معقد بيعدّي خالص |

## ٨. اللي اترفض

| البديل | ليه لأ |
|---|---|
| تنسخ المفتاح وتلصقه في [[nano]] على السيرفر | بيشتغل، بس السطر الطويل بيتقسم أو بيتقص وانت بتلصق، والمفتاح يبوظ من غير رسالة |
| تقفل الباسورد قبل BatchMode | لو المفتاح مش شغال، اتقفلت بره |
| [[chmod 777 ~/.ssh]] «عشان يشتغل» | sshd بيرفض المفاتيح لما الملفات مفتوحة لغيرك |
| تصلّح [[command not found]] على السيرفر (تسطّب حاجة) | الكلمة من جوه النمط بتاعك: التنصيص هو المشكلة |`,
          deep: {
            why: R`ssh بيبعت الأمر للسيرفر كنص واحد، وبيعدّي الـ stdin زي ما هو، فده بيخليك تحط ملف على السيرفر بـ pipe من غير أي أداة. والـ BatchMode بيشيل الاحتمال الوحيد اللي بيخبّي المشكلة (إنك تدخل بالباسورد وتفتكره المفتاح). وفخ التنصيص بييجي من إن ويندوز بيدّي البرامج سطر نصّي واحد، وكل shell بيبني السطر ده بطريقته، و 5.1 كان بيبنيه غلط لما يكون فيه [["]] جوه.`,
            how: R`(١) [[Get-Content key.pub | ssh host "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"]]. (٢) [[ssh -o BatchMode=yes host echo ok]]. (٣) على السيرفر: [[PasswordAuthentication no]]، و [[sshd -t]]، و [[sshd -T | grep passwordauth]]، و reload، وجلسة قديمة مفتوحة. (٤) أمر فيه [[|]] أو [["]] من 5.1: نمط من غير مسافات، أو [['']]، أو Git Bash، أو سكربت على السيرفر. (٥) لو الكلمة اللي في [[command not found]] من جوه نمطك، المشكلة في التنصيص عندك: جرّب نفس السطر من Git Bash أو pwsh 7 قبل ما تلمس السيرفر.`,
            when: R`أول مرة تدخل VPS جديد، أو بتضيف جهاز تاني لسيرفر، أو بتقفل الدخول بالباسورد بعد ما لاقيت محاولات كتير في اللوج، أو بتشغّل أوامر سريعة على السيرفر من PowerShell (لوج، حالة خدمة).`,
            mistakes: R`- تلصق أوامر السيرفر في PowerShell عندك.
- تقول «المفتاح شغال» لأنك دخلت (وانت دخلت بالباسورد).
- تقفل الباسورد من غير [[sshd -t]] ومن غير جلسة احتياطي.
- [[>]] بدل [[>>]]: بيمسح المفاتيح اللي كانت موجودة.
- تنسى ملفات [[sshd_config.d]] اللي بتغلب.
- تدوّر على [[Cannot]] على السيرفر وهو جزء من نمطك.`,
          },
          sol: R`اتجرّب على ويندوز 11: [[ssh]] بتاع Git Bash (OpenSSH 10.6p2) و [[ssh.exe]] بتاع ويندوز (OpenSSH_for_Windows 9.5p2) من pwsh 7.7.1 و Windows PowerShell 5.1، ضد سيرفر [[alpine:3.20]] فيه openssh على [[127.0.0.1:2222]]، بمفاتيح وملف known_hosts وإعدادات في فولدر المعمل (من غير ما نلمس [[~/.ssh]]). [[systemctl reload ssh]] وملفات [[sshd_config.d]] في Ubuntu من وثائق Ubuntu (المعمل استخدم [[kill -HUP 1]]). سطر [[mkdir -p ~/.ssh && …]] في pwsh 7 متشغّلش عشان ميكتبش في بروفايل الجهاز.`,
          ref: [
            { t: "ssh(1): BatchMode, -i, -F", url: "https://man.openbsd.org/ssh" },
            { t: "sshd_config(5): PasswordAuthentication, KbdInteractiveAuthentication", url: "https://man.openbsd.org/sshd_config" },
            { t: "sshd(8): -t and -T", url: "https://man.openbsd.org/sshd" },
            { t: "about_Parsing: passing arguments to native commands ($PSNativeCommandArgumentPassing)", url: "https://learn.microsoft.com/powershell/module/microsoft.powershell.core/about/about_parsing" },
            { t: "OpenSSH key management on Windows", url: "https://learn.microsoft.com/windows-server/administration/openssh/openssh_keymanagement" },
            { t: "Ubuntu Server: OpenSSH server", url: "https://documentation.ubuntu.com/server/how-to/security/openssh-server/" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** من Windows PowerShell 5.1، أنهي سطر من دول هيوصل للسيرفر سليم؟ (أ) [[ssh h 'grep -c "a b" f']] (ب) [[ssh h 'grep -c a.b f']] (ج) [[ssh h 'grep -c ''a b'' f']]. وليه؟`, done: R`قلت (ب) و (ج)، وعرفت إن (أ) هيوصل [[grep -c a b f]] (تلات arguments).`, sol: R`**الإجابة:** (ب) و (ج).

جرّبتها من 5.1 على ملف [[f]] على السيرفر فيه سطرين ([[a b]] و [[ab]]):

~~~text
(a)
f:2
grep: b: No such file or directory
(b)
1
(c)
1
~~~

- (أ): 5.1 شال علامات [["]] اللي جوه، فالسيرفر استلم [[grep -c a b f]]: [[grep]] دوّر على [[a]] في ملفين [[b]] و [[f]]. [[b]] مش موجود، و [[f:2]] = السطرين فيهم [[a]]. رقم غلط **ومعاه** خطأ، بس لو الخطأ اتبلع في سكربت هتصدّق الـ ٢.
- (ب): [[.]] في الـ regex = أي حرف، فبتطابق [[a b]] من غير مسافة في الأمر.
- (ج): [[''a b'']] جوه [[' ']] بتاعة PowerShell = [['a b']]، والسيرفر بيستلمها بين [[' ']].

اتجرّبت الحالة A بالظبط في الشرح (القسم ٧): [[bash: line 1: Cannot: command not found]] من 5.1، والنتيجة الصح من B و C.` },
            { lvl: 'تطبيق', t: R`**ابني:** من pwsh، اعمل مفتاح تاني ([[key2]])، وحطه على سيرفر المعمل بالـ pipe وانت داخل بالمفتاح الأول، واثبت بـ BatchMode إن [[key2]] لوحده بيدخل وإن الملف فيه سطرين.`, done: R`[[exit=0]] بعد الإضافة، و [[2]] من [[wc -l]] وانت داخل بـ [[key2]].`, sol: R`~~~powershell
ssh-keygen -q -t ed25519 -N '""' -C "lab-desktop" -f key2      # من pwsh: '""' = باسورد فاضي
Get-Content key2.pub | ssh.exe -F cfg -o UserKnownHostsFile=kh -p 2222 -i key app@127.0.0.1 "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys"; "exit=$LASTEXITCODE"
ssh.exe -F cfg -o UserKnownHostsFile=kh -p 2222 -i key2 -o BatchMode=yes app@127.0.0.1 "wc -l < ~/.ssh/authorized_keys"
~~~

~~~text
exit=0
2
~~~

- الدخول هنا بـ [[-i key]] (المفتاح الأول)، فمفيش سؤال باسورد، والسطر يتعاد في سكربت.
- [[>>]] مش [[>]]: الأول بيضيف. [[>]] كان هيمسح [[key]] من السيرفر، وتتقفل بره لو [[key2]] فيه مشكلة.
- [[-i key2 -o BatchMode=yes]]: الدليل إن [[key2]] لوحده كفاية.
- [[-N '""']] من pwsh 7.7: اتجرّب، والمفتاح اتعمل من غير passphrase ([[ssh-keygen -y -P '""' -f key3]] قرا المفتاح العام من غير ما يسأل). في Git Bash بتتكتب [[-N ""]].` },
            { lvl: 'تحدي', t: R`**رتّب وصلّح:** زميلك عايز يقفل الباسورد، وكتب الخطوات دي بالترتيب ده: (١) [[sed -i 's/yes/no/' /etc/ssh/sshd_config]] (٢) [[systemctl restart ssh]] (٣) يقفل الجلسة (٤) يجرّب المفتاح. لاقي ٤ مشاكل واكتب الترتيب الصح بأوامره.`, done: R`لقيت: المفتاح مش متجرّب الأول، و [[sed]] بيغيّر كل [[yes]] في الملف، ومفيش [[sshd -t]]، وقفل الجلسة قبل التجربة.`, sol: R`**المشاكل:**

1. المفتاح بيتجرّب **في الآخر**. لو مش شغال، هو برّه السيرفر خلاص.
2. [[s/yes/no/]] بيغيّر أول [[yes]] في **كل سطر**، مش سطر الباسورد بس (فيه سطور تانية فيها yes). لازم يحدد السطر: [[s/^PasswordAuthentication yes/PasswordAuthentication no/]].
3. مفيش [[sshd -t]]: ملف فيه غلطة + restart = ممكن sshd ميقومش.
4. قفل الجلسة قبل التجربة من جلسة جديدة.

**الترتيب الصح:**

~~~bash
ssh -o BatchMode=yes -i ~/.ssh/id_ed25519 app@host true && echo "key ok"     # (١) من جهازك
# (٢) في جلسة مفتوحة على السيرفر، وتسيبها مفتوحة:
sudo sed -i 's/^#*PasswordAuthentication .*/PasswordAuthentication no/' /etc/ssh/sshd_config
sudo sshd -t && sudo sshd -T | grep -i '^passwordauthentication'               # (٣) فحص + القيمة الفعلية
sudo systemctl reload ssh                                                      # (٤) reload مش restart
ssh -o BatchMode=yes app@host echo ok                                          # (٥) من جلسة جديدة
~~~

في المعمل: [[sshd -t]] على سطر غلط طلّع [[/etc/ssh/sshd_config line 122: unsupported option "maybe".]]، وبعد الإعداد الصح الباسورد بقى [[Permission denied (publickey).]] والمفتاح [[key still ok]]. و [[reload]] بيخلّي الجلسات المفتوحة شغالة.` },
          ],
        },
    ]
  }
]);
