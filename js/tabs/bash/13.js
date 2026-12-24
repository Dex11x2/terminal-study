// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "شكّل الترمنال بتاعك",
      l: 2,
      n: "prompt بيقولك انت فين وعلى أنهي branch، وألوان تفرّق الملف من الفولدر، وأدوات بتلاقي الملف أو الفولدر أو الأمر القديم بكلمتين",
      projects: [
        { lvl: 'صغير', t: R`الـ prompt بتاعك`, what: R`prompt في [[~/.bashrc]] فيه: كود الخروج بالأحمر لو آخر أمر فشل، والمسار مختصر بـ [[PROMPT_DIRTRIM=2]]، واسم الـ branch و [[*]] لو فيه تعديلات، ولون مختلف على السيرفر ([[$SSH_CONNECTION]] مش فاضي). من درس «PS1».`, done: R`[[false]] بيطلّع الرقم، و [[true]] بيخفيه. في repo فيه تعديل بيظهر [[*]]. وانت داخل بـ ssh اللون بيتغيّر. و [[bash -n ~/.bashrc]] ساكت.`, sol: R`~~~bash ~/.bashrc.d/prompt.sh (وفي آخر ~/.bashrc: . ~/.bashrc.d/prompt.sh)
# prompt: كود الخروج بالأحمر، ومسار مختصر، و git branch، ولون تاني على السيرفر
[ -r /usr/lib/git-core/git-sh-prompt ] && . /usr/lib/git-core/git-sh-prompt
PROMPT_DIRTRIM=2
# shellcheck disable=SC2034  # المتغير ده بتقراه __git_ps1 من الملف اللي فوق
GIT_PS1_SHOWDIRTYSTATE=1
__prompt() {
  local rc=$?                                   # أول سطر، قبل ما أي أمر يغيّره
  local red='\[\e[1;31m\]' green='\[\e[32m\]' magenta='\[\e[1;35m\]'
  local blue='\[\e[34m\]' yellow='\[\e[33m\]' reset='\[\e[0m\]'
  local host=$green
  [[ -n $__{SSH_CONNECTION-} ]] && host=$magenta  # داخل بـ ssh
  PS1=''
  (( rc != 0 )) && PS1+="$__{red}[$__{rc}]$__{reset} "
  PS1+="$__{host}\u@\h$__{reset}:$__{blue}\w$__{reset}"
  # بين quotes مفردة: __git_ps1 بتتنفّذ وقت عرض الـ prompt، واسم الـ branch مبيتفكّش تاني
  declare -F __git_ps1 >/dev/null && PS1+="$__{yellow}"'$(__git_ps1 " (%s)")'"$__{reset}"
  PS1+='\$ '
}
PROMPT_COMMAND=__prompt
~~~

~~~text الناتج (ترمنال حقيقي في repo فيه commit واحد، أوبونتو 24.04)
$ bash -n prompt.sh; echo "exit=$?"
exit=0
$ shellcheck -s bash prompt.sh
In prompt.sh line 2:
[ -r /usr/lib/git-core/git-sh-prompt ] && . /usr/lib/git-core/git-sh-prompt
                                            ^-- SC1091 (info): Not following: /usr/lib/git-core/git-sh-prompt was not specified as input (see shellcheck -x).
$ . prompt.sh
ali@lab:~/lab/p0/repo (main)$ false
[1] ali@lab:~/lab/p0/repo (main)$ true
ali@lab:~/lab/p0/repo (main)$ echo x >> a
ali@lab:~/lab/p0/repo (main *)$ cd ~/lab/a/b/c/d
ali@lab:~/.../c/d$ cd ~/lab/p0/repo
ali@lab:~/lab/p0/repo (main *)$
~~~

~~~text نفس الـ prompt بالألوان زي ما وصلت للترمنال (^[ = ESC)، محلي وبعدين بـ SSH_CONNECTION
^[[32mali@lab^[[0m:^[[34m~/lab/p0/repo^[[0m^[[33m (main *)^[[0m$ SSH_CONNECTION="192.0.2.5 50000 192.0.2.10 22"
^[[1;35mali@lab^[[0m:^[[34m~/lab/p0/repo^[[0m^[[33m (main *)^[[0m$
~~~

~~~text و ssh حقيقي بيحط المتغير ده لوحده
$ ssh lab-web 'echo "SSH_CONNECTION=$SSH_CONNECTION"'
SSH_CONNECTION=127.0.0.1 44310 127.0.0.1 22
~~~

**هتشوف إيه:** بعد [[false]] الـ prompt بيبدأ بـ [[[1]]] أحمر وبيختفي بعد [[true]]. وبعد ما عدّلت ملف بقى [[(main *)]]. وفي فولدر عميق المسار بقى [[~/.../c/d]]. واليوزر والجهاز أخضر ([[32m]]) محليًا وبنفسجي غامق ([[1;35m]]) لما [[SSH_CONNECTION]] فيه قيمة، وده اللي ssh بيعمله فعلًا (آخر fence).

**كل جزء بيعمل إيه:**
- **[[PROMPT_COMMAND=__prompt]]:** bash بيشغّل الفانكشن قبل كل prompt، فالـ PS1 بيتبني من جديد بعد كل أمر بالكود بتاعه.
- **[[local rc=$?]] أول سطر:** أي أمر قبله (حتى [[local red=...]]) كان هيغيّر [[$?]] لـ 0.
- **[[\[ \]]] حوالين الألوان:** بيقولوا لـ readline إن الرموز دي مش بتاخد مكان على الشاشة. من غيرها السطر الطويل بيلف غلط والأسهم بتبوّظ اللي مكتوب.
- **[[PROMPT_DIRTRIM=2]]:** [[\w]] بيوري آخر فولدرين بس وقبلهم [[...]].
- **[[GIT_PS1_SHOWDIRTYSTATE=1]]:** [[__git_ps1]] بيحط [[*]] لو فيه تعديلات مش متضافة. shellcheck بيفتكر المتغير مش مستخدم (SC2034) لأنه مش شايف الملف اللي بيقراه، فالتعليق [[# shellcheck disable=SC2034]] بيقوله إن ده مقصود. وتحذير SC1091 الباقي معلومة بس: shellcheck مبيدخلش الملفات اللي بتتعمل [[.]] من غير [[-x]].
- **[['$(__git_ps1 " (%s)")']] بين quotes مفردة:** كده [[$( )]] بتتنفّذ كل ما الـ prompt يتعرض. لو بين quotes مزدوجة كانت هتتنفّذ مرة وقت بناء PS1 بس، وده كان شغال برضه هنا لأن الفانكشن بتتبني كل مرة، بس الـ single quotes بتمنع كمان إن اسم branch فيه [[$(...)]] يتنفّذ كأمر.
- **[[declare -F __git_ps1]]:** لو git مش متسطّب الملف مش موجود، فمنضيفش الجزء ده بدل ما يطلّع [[command not found]] في كل prompt.

**الغلطة اللي حصلت:** أول نسخة shellcheck طلّع عليها SC2034 (warning)، والحل كان التعليق اللي فوق المتغير، مش [[export]]: [[__git_ps1]] فانكشن في نفس الشيل فبتشوفه من غير export.` },
        { lvl: 'صغير', t: R`اقرا اللوج بألوان`, what: R`فانكشن [[logview FILE]] بتلوّن [[ERROR]] أحمر و [[WARN]] أصفر بـ [[grep --color=always -E 'ERROR|WARN|$']] (الـ [[$]] عشان باقي السطور تفضل ظاهرة) وتفتح الناتج في [[less -R]]، ولما الناتج رايح لـ pipe أو ملف تطبع النص من غير ألوان. وقارن بـ [[batcat -l log]] على نفس الملف: بيلوّن إيه وميلوّنش إيه. من درسي «LS_COLORS و --color» و «bat و eza».`, done: R`على ملف فيه ١٠ سطور منهم ٢ ERROR و ١ WARN: كل الـ ١٠ ظاهرين، والكلمات دي بس ملوّنة. و [[logview FILE | cat]] مبيكسرش حاجة.`, sol: R`~~~bash ~/.bashrc.d/logview.sh
# logview FILE: ERROR بالأحمر و WARN بالأصفر، وفي الترمنال يفتح في less
logview() {
  local f=$__{1:?اكتب اسم ملف اللوج}
  [[ -r $f ]] || { echo "logview: مش قادر أقرا «$f»" >&2; return 1; }
  if [[ ! -t 1 ]]; then            # رايح لـ pipe أو ملف: النص زي ما هو
    cat -- "$f"; return
  fi
  # 'ERROR|$': كل سطر بيطابق (الـ $ آخر السطر) فكله بيظهر، والكلمة بس اللي بتتلوّن
  GREP_COLORS='ms=01;31' grep --color=always -E 'ERROR|$' -- "$f" |
    GREP_COLORS='ms=01;33' grep --color=always -E 'WARN|$' |
    less -RFX                      # R ألوان، F يخرج لو الملف قد الشاشة، X ميمسحش الشاشة
}
~~~

~~~text app.log (١٠ سطور: ٢ ERROR و ١ WARN)
10:00 INFO server started
10:01 WARN slow query: 1.8s
10:02 INFO GET /orders 200
10:02 ERROR db: connection refused
10:03 INFO retrying
10:03 ERROR db: connection refused
10:04 INFO GET /health 200
10:05 INFO GET /products 200
10:06 INFO GET /health 200
10:07 INFO shutdown requested
~~~

~~~text الناتج
$ shellcheck -s bash logview.sh && echo clean
clean
$ logview app.log | cat | wc -l; logview app.log | grep -c $'\e'
10
0
$ logview nofile; echo "exit=$?"
logview: مش قادر أقرا «nofile»
exit=1
~~~

~~~text في ترمنال حقيقي: السطور اللي فيها ألوان زي ما وصلت (^[ = ESC، و 01;31 أحمر و 01;33 أصفر)
10:01 ^[[01;33mWARN^[[m slow query: 1.8s^[[m
10:02 ^[[01;31mERROR^[[m db: connection refused^[[m
10:03 ^[[01;31mERROR^[[m db: connection refused^[[m
~~~

~~~text المقارنة: batcat -l log على نفس الملف (bat 0.24.0، الثيم الافتراضي)
^[[38;5;141m10^[[0m^[[38;5;231m:^[[0m^[[38;5;141m01^[[0m^[[38;5;231m ^[[0m^[[38;5;231mWARN^[[0m^[[38;5;231m slow query: ^[[0m^[[38;5;141m1^[[0m^[[38;5;231m.8s^[[0m
^[[38;5;141m10^[[0m^[[38;5;231m:^[[0m^[[38;5;141m02^[[0m^[[38;5;231m ^[[0m^[[38;5;231mERROR^[[0m^[[38;5;231m db: connection refused^[[0m
~~~

**هتشوف إيه:** الـ ١٠ سطور كلهم في الترمنال، و [[ERROR]] بس أحمر و [[WARN]] بس أصفر. ولما الناتج رايح لـ pipe ([[| cat]]) مفيش ولا رمز ESC ([[grep -c]] = 0) والسطور ١٠ زي ما هي.

**كل جزء بيعمل إيه:**
- **[['ERROR|$']]:** الـ [[$]] بيطابق آخر أي سطر (مطابقة فاضية)، فـ grep بيطبع كل السطور، بس التلوين بيقع على [[ERROR]] بس لأن المطابقة الفاضية مفيهاش حروف تتلوّن. من غير [[|$]] كانت هتطلع سطرين بس.
- **grep مرتين بلونين:** [[GREP_COLORS='ms=01;31']] قبل الأولى و [[ms=01;33]] قبل التانية. التانية بتقرا ناتج الأولى (فيه ألوان) وبتلوّن [[WARN]] بس.
- **[[[[ ! -t 1 ]]]]:** [[-t 1]] صح لو الـ stdout ترمنال. لو مش ترمنال بنطبع الملف زي ما هو، فـ [[logview app.log | grep ...]] بيشتغل على نص نضيف.
- **[[less -RFX]]:** [[-R]] يعرض الألوان بدل ما يطبع الرموز، و [[-F]] يخرج لوحده لو الملف أقصر من الشاشة، و [[-X]] ميمسحش الشاشة وهو خارج فالسطور تفضل قدامك.
- **[[$__{1:?...}]]:** من غير اسم ملف الفانكشن بتقف برسالة بدل ما [[grep]] يستنى على stdin.

**ليه شلنا [[batcat]]:** أول نسخة كانت بتستخدم [[batcat -l log]] لو موجود. القياس (آخر fence) بيوري إنه بيلوّن التاريخ والأرقام ([[38;5;141]] بنفسجي) بس [[ERROR]] و [[WARN]] بنفس لون النص العادي ([[38;5;231]])، فكان بيفشل في المطلوب الأساسي. فالنسخة النهائية [[grep]] بس، و batcat مفيد لو عايز تشوف الأرقام والتواريخ بوضوح.` },
        { lvl: 'متوسط', t: R`عدّة fzf`, what: R`٤ فانكشنز: [[fe]] (اختار ملف وافتحه في المحرر)، و [[fkill]] (اختار عمليات واقفلها)، و [[fcd]] (اختار فولدر وادخله)، و [[fh]] (اختار أمر من الـ history وحطه في السطر). كلهم بيتعاملوا صح مع Esc ومع أسماء فيها مسافات. من دروس «fzf» و «zoxide» و «bat و eza».`, done: R`كل فانكشن مع Esc بترجع من غير ما تعمل حاجة ومن غير رسالة غلط. [[fe]] على ملف اسمه [[my notes.txt]] بيفتحه صح. [[fkill]] على اتنين [[sleep]] بيخلّي [[pgrep -c sleep]] ينقص اتنين.`, sol: R`~~~bash ~/.bashrc.d/fzf-tools.sh
# عدّة fzf: fe و fkill و fcd و fh. Esc في أي واحدة = ترجع من غير ما تعمل حاجة

# fe: اختار ملف وافتحه في المحرر
fe() {
  local f
  f=$(fzf --preview 'batcat --color=always --style=numbers -- {} 2>/dev/null || cat -- {}') || return 0
  "$__{EDITOR:-nano}" -- "$f"
}

# fkill: اختار عملية أو أكتر (Tab) واقفلها
fkill() {
  local pids
  pids=$(ps -u "$USER" -o pid=,etime=,cmd= | fzf -m --layout=reverse --header 'Tab = اختار أكتر من واحدة' | awk '{print $1}') || return 0
  xargs -r kill <<< "$pids"
}

# fcd: اختار فولدر (من غير .git و node_modules) وادخله
fcd() {
  local d
  d=$(find "$__{1:-.}" \( -name .git -o -name node_modules \) -prune -o -type d -print 2>/dev/null |
      fzf --preview 'ls -A -- {}') || return 0
  cd -- "$d" || return
}

# fh: اختار أمر من الـ history، يتحط في السطر تعدّله، و Enter يشغّله
fh() {
  local cmd
  cmd=$(HISTTIMEFORMAT='' history | sed 's/^ *[0-9]* *//' | tac | awk '!seen[$0]++' | fzf --no-sort) || return 0
  read -r -e -i "$cmd" -p '$ ' cmd || return 0
  history -s "$cmd"
  eval "$cmd"
}
~~~

~~~text الناتج (ترمنال حقيقي، fzf 0.44.1؛ الضغطات اتبعتت لـ fzf، و EDITOR محرر تجربة بيطبع اسم الملف اللي وصله)
$ shellcheck -s bash fzf-tools.sh && echo clean
clean
$ . fzf-tools.sh; export EDITOR=~/edit.sh
$ fe
# Esc
$ echo "exit=$?"
exit=0
$ fe
# كتبت notes و Enter
EDITOR got: [my notes.txt]
hello from my notes

$ sleep 700 & sleep 701 & sleep 702 &
$ pgrep -c sleep
3
$ fkill
# كتبت sleep 70 و Tab و Tab و Enter
$ pgrep -c sleep
1
$ fkill
# Esc
$ echo "exit=$?"; pgrep -c sleep
exit=0
1

$ fcd
# كتبت old و Enter
$ pwd
/home/ali/lab/p2/docs/old stuff
$ fcd
# Esc
$ echo "exit=$?"; pwd
exit=0
/home/ali/lab/p2/docs/old stuff

$ echo first-cmd
first-cmd
$ echo second-cmd
second-cmd
$ echo first-cmd
first-cmd
$ fh
# اللستة (الأحدث تحت جنب البحث، و first-cmd مرة واحدة بس):
#   . fzf-tools.sh
#   echo second-cmd
#   echo first-cmd
# كتبت first و Enter، فالأمر اتحط في السطر جاهز للتعديل، و Enter تاني
$ echo first-cmd
first-cmd
$ fh
# Esc
$ echo "exit=$?"
exit=0
~~~

**هتشوف إيه:** كل فانكشن مع Esc رجعت بـ 0 ومن غير ولا رسالة. [[fe]] فتح [[my notes.txt]] كاسم واحد رغم المسافة، و [[fkill]] قفل اتنين من التلاتة ([[3]] ← [[1]])، و [[fcd]] دخل [[old stuff]]، و [[fh]] حط الأمر في السطر تعدّله قبل ما يشتغل.

**كل جزء بيعمل إيه:**
- **[[|| return 0]] في كل واحدة:** Esc بيخلّي fzf يخرج بـ 130، و [[var=$(...)]] بياخد الكود ده، فبنرجع قبل ما نعمل أي حاجة. ونرجّع 0 لأن الإلغاء مش غلط.
- **المسافات:** [[$f]] و [[$d]] دايمًا بين quotes، و [[--]] قبل المسار عشان اسم ملف أوله [[-]] ميتقريش كـ option. و [[{}]] في [[--preview]] fzf بيحطه بين quotes لوحده.
- **[[--layout=reverse]] في fkill:** Tab في fzf «علّم وانزل لتحت»، وفي الشكل العادي أول سطر تحت خالص، فـ Tab التانية كانت هتلغي الأولى (اتجرّب في درس fzf). مع reverse اللستة من فوق لتحت فـ Tab بتمشي معاها.
- **[[ps -u "$USER" -o pid=,etime=,cmd=]]:** عملياتك انت بس (مش هتقدر تقفل غيرها أصلًا)، و [[=]] بعد كل عمود بيشيل العناوين. [[awk '{print $1}']] الـ PID، و [[xargs -r kill <<< "$pids"]] مبيشغّلش kill لو فاضي.
- **[[find ... -prune -o -type d -print]]:** بيقطع [[.git]] و [[node_modules]] من غير ما يدخلهم خالص (أسرع بكتير في مشروع Node)، والباقي فولدرات بس.
- **[[fh]]:** [[HISTTIMEFORMAT='']] عشان الوقت ميدخلش في السطر، و [[sed]] بيشيل الرقم، و [[tac]] الأحدث الأول، و [[awk '!seen[$0]++']] بيشيل التكرار ويسيب أول ظهور (الأحدث). [[read -e -i "$cmd"]] بيحط الأمر في سطر readline تعدّله، و [[history -s]] بيسجّله في الـ history كأنك كتبته (من غيره [[fh]] هو اللي هيتسجّل)، و [[eval]] بيشغّله بكل الـ pipes والـ quotes اللي فيه.

**الغلطة اللي حصلت:** أول تجربة لـ [[fkill]] كانت من غير [[--layout=reverse]]، وقفلت واحدة بس من الاتنين. والتانية: أول تجربة لـ [[fh]] كانت بتعرض أوامر من جلسات قديمة لأن [[history]] بيقرا [[~/.bash_history]]، وده صح؛ بس للتجربة مسحنا الملف عشان اللستة تبقى واضحة.` },
        { lvl: 'متوسط', t: R`تجهيز ترمنال جديد`, what: R`[[setup-term.sh]]: لكل أداة (fzf و zoxide و bat و eza و starship) بيشوف بـ [[command -v]] هي موجودة، ولو لأ يسطّبها بـ [[apt]]، وبيضيف سطر الـ init بتاعها لـ [[~/.bashrc]] لو مش موجود ([[grep -qF]])، وبيطبع جدول في الآخر: الأداة، والنسخة، واتعملت دلوقتي ولا كانت موجودة. من دروس الوحدة كلها.`, done: R`تشغيله مرتين: التانية كل الأدوات «كانت موجودة» و [[grep -c 'zoxide init' ~/.bashrc]] لسه 1. ترمنال جديد بيفتح من غير أخطاء و [[z]] و Ctrl+R (fzf) شغالين.`, sol: R`~~~bash setup-term.sh
#!/usr/bin/env bash
# setup-term.sh: يسطّب أدوات الترمنال الناقصة ويضيف سطور الـ init لـ .bashrc مرة واحدة
# shellcheck disable=SC2016  # سطور الـ init لازم تتكتب في .bashrc زي ما هي: $( ) يتفك هناك مش هنا
set -euo pipefail
RC=$__{RC:-$HOME/.bashrc}
order=(fzf zoxide batcat eza starship)            # اسم الأمر
declare -A pkg=([fzf]=fzf [zoxide]=zoxide [batcat]=bat [eza]=eza)   # اسم الباكدج في apt
declare -A init=(
  [zoxide]='eval "$(zoxide init bash)"'
  [starship]='eval "$(starship init bash)"'
)
declare -A state
updated=0

for tool in "$__{order[@]}"; do
  if command -v "$tool" >/dev/null; then
    state[$tool]="كانت موجودة"
  else
    if [[ $tool == starship ]]; then             # مش في apt بتاع أوبونتو 24.04
      curl -fsSL https://starship.rs/install.sh | sh -s -- -y >/dev/null
    else
      (( updated )) || { sudo apt-get update -qq; updated=1; }
      sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq "$__{pkg[$tool]}" >/dev/null
    fi
    state[$tool]="اتسطبت دلوقتي"
  fi
done

# fzf 0.48 أو أحدث عنده --bash، والأقدم (أوبونتو 24.04) ملفه في examples
if fzf --bash >/dev/null 2>&1; then
  init[fzf]='eval "$(fzf --bash)"'
else
  kb=/usr/share/doc/fzf/examples/key-bindings.bash
  if [[ ! -r $kb ]]; then        # أوبونتو المتصغّر (صور Docker) بيشيل /usr/share/doc وقت التسطيب
    kb=$HOME/.local/share/fzf/key-bindings.bash
    if [[ ! -r $kb ]]; then      # نطلّعه من ملف الـ .deb نفسه
      tmp=$(mktemp -d)
      (cd "$tmp" && apt-get download -qq fzf >/dev/null 2>&1 && dpkg-deb -x fzf_*.deb x)
      mkdir -p -- "$__{kb%/*}"
      cp -- "$tmp/x/usr/share/doc/fzf/examples/key-bindings.bash" "$kb"
      rm -rf -- "$tmp"
    fi
  fi
  init[fzf]=". $kb"
fi

touch -- "$RC"
for tool in fzf zoxide starship; do
  grep -qxF -- "$__{init[$tool]}" "$RC" || printf '%s\n' "$__{init[$tool]}" >> "$RC"
done

printf '%-9s %-8s %s\n' "الأداة" "النسخة" "الحالة"
for tool in "$__{order[@]}"; do
  ver=$("$tool" --version 2>/dev/null | grep -oE '[0-9]+\.[0-9]+(\.[0-9]+)?' | head -1 || true)
  printf '%-9s %-8s %s\n' "$tool" "$__{ver:-?}" "$__{state[$tool]}"
done
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة في container ubuntu:24.04 جديد، يوزر عنده sudo، والسكربت متشغّل مرتين
$ shellcheck -s bash setup-term.sh >/dev/null && echo clean
clean
$ ./setup-term.sh
debconf: delaying package configuration, since apt-utils is not installed
debconf: delaying package configuration, since apt-utils is not installed
debconf: delaying package configuration, since apt-utils is not installed
debconf: delaying package configuration, since apt-utils is not installed
الأداة النسخة الحالة
fzf       0.44.1   اتسطبت دلوقتي
zoxide    0.9.3    اتسطبت دلوقتي
batcat    0.24.0   اتسطبت دلوقتي
eza       0.18.2   اتسطبت دلوقتي
starship  1.28.1   اتسطبت دلوقتي
$ ./setup-term.sh
الأداة النسخة الحالة
fzf       0.44.1   كانت موجودة
zoxide    0.9.3    كانت موجودة
batcat    0.24.0   كانت موجودة
eza       0.18.2   كانت موجودة
starship  1.28.1   كانت موجودة
$ grep -c 'zoxide init' ~/.bashrc
1
$ tail -3 ~/.bashrc
. /home/ali/.local/share/fzf/key-bindings.bash
eval "$(zoxide init bash)"
eval "$(starship init bash)"
$ bash -ic true 2>&1 | grep -v "job control\|terminal process" | wc -l
0
$ bash -ic "type z | head -1; bind -X | grep fzf; bind -s | grep -o '^\"[^\"]*\".*__fzf_cd__' | cut -c1-30" 2>&1 | grep -v "job control\|terminal process"
z is a function
"\C-r": "__fzf_history__"
"\C-t": "fzf-file-widget"
"\ec": " \C-b\C-k \C-u$__bt__fzf_c
~~~

**هتشوف إيه:** أول مرة الخمسة «اتسطبت دلوقتي»، والتانية «كانت موجودة»، وسطر [[zoxide init]] في [[.bashrc]] مرة واحدة بس. وترمنال جديد بيفتح من غير ولا رسالة، و [[z]] فانكشن، و [[bind -X]] فيه الاختصارين اللي بيشغّلوا فانكشن: [[\C-r]] (Ctrl+R، الـ history) و [[\C-t]] (Ctrl+T، ملف). و Alt+C مش في [[bind -X]] لأنه macro بيكتب أمر [[__fzf_cd__]] ويشغّله، فبيظهر في [[bind -s]] باسم [[\ec]] (يعني Esc+c، وهو نفسه Alt+C). الأمر الأخير بيقص السطر عند ٣٠ حرف عشان الـ macro طويل. سطور [[debconf: delaying...]] تنبيه عادي من apt في صورة مفيهاش apt-utils، مش غلط.

**كل جزء بيعمل إيه:**
- **[[declare -A pkg]]:** اسم الأمر مش دايمًا اسم الباكدج ([[batcat]] جاي من باكدج [[bat]])، فالـ associative array بيربط الاتنين.
- **[[(( updated )) || { ...; updated=1; }]]:** [[apt-get update]] مرة واحدة بس وأول ما نحتاجه، مش مع كل أداة، ولا خالص لو كله موجود.
- **starship:** مش في apt بتاع أوبونتو 24.04، فبيتسطّب من السكربت الرسمي بـ [[-y]] من غير أسئلة.
- **[[grep -qxF]]:** [[-x]] السطر كله بالظبط، و [[-F]] نص مش regex (السطر فيه [[$]] و [[(]])، و [[-q]] ساكت. لو موجود منكتبوش تاني: ده اللي بيخلّي التشغيل التاني ميكررش.
- **[[# shellcheck disable=SC2016]] قبل [[set]]:** shellcheck بينبّه إن [[$( )]] جوه quotes مفردة مش هتتفك، واحنا عايزين كده بالظبط. التعليق قبل أول أمر في الملف بيطبّق على الملف كله.

**الغلطات اللي حصلت وإزاي اتصلحت:**
1. **ملف fzf مش موجود:** أول تشغيل كتب [[. /usr/share/doc/fzf/examples/key-bindings.bash]] وترمنال جديد طلّع [[bash: /usr/share/doc/fzf/examples/key-bindings.bash: No such file or directory]] و [[bind -X | grep -c fzf]] = 0. السبب: صور أوبونتو الخاصة بـ Docker «متصغّرة»: فيها [[/etc/dpkg/dpkg.cfg.d/excludes]] بسطر [[path-exclude=/usr/share/doc/*]]، فـ apt بيسطّب fzf من غير الملف ده، مع إنه موجود في الباكدج ([[dpkg -c fzf_*.deb]] بيوريه). الحل: لو الملف مش موجود، نطلّعه من الـ .deb نفسه بـ [[apt-get download]] و [[dpkg-deb -x]] في [[~/.local/share/fzf]]. على أوبونتو عادي (مش Docker) الملف موجود والفرع ده مش بيشتغل.
2. **shellcheck مكانش ساكت:** التعليق كان في السطر الرابع بعد [[set]]، فطبّق على السطر اللي بعده بس. نقلناه قبل أول أمر.
3. **[[bash -ic exit]] كان بيطلّع سطر:** الشيل التفاعلي بيطبع كلمة [[exit]] على stderr وهو خارج، فالعد كان 1 مع إن مفيش غلط. الفحص بقى بـ [[bash -ic true]].` },
        { lvl: 'كبير', t: R`dotfiles الترمنال`, what: R`[[~/.bashrc.d/]] فيه ملف لكل حاجة ([[10-history.sh]] و [[20-prompt.sh]] و [[30-aliases.sh]] و [[40-fzf.sh]] و [[50-zoxide.sh]])، و [[.bashrc]] بيحمّلهم بالترتيب بلوب [[for f in ~/.bashrc.d/*.sh]]. كل ملف بيشتغل حتى لو أداته مش موجودة ([[command -v]] وإلا يعدّي بهدوء). و [[install.sh]] بـ [[set -euo pipefail]] بيعمل symlinks، وياخد نسخة من الموجود، ويعمل [[bash -n]] على كل ملف، ويكتب لوج، ويتشغّل تاني من غير ما يكرر حاجة. وتست: [[docker run --rm]] بيركّب ويفتح [[bash -ic exit]] ويتأكد إن مفيش stderr. من دروس الوحدة دي و «البيئة والسرعة».`, done: R`في container أوبونتو نضيف: التركيب بيعدّي، و [[bash -ic true 2>&1 | wc -l]] بيطبع 0 (مفيش ولا رسالة غلط؛ و [[true]] مش [[exit]] لأن الشيل التفاعلي بيطبع كلمة [[exit]] على stderr وهو خارج) حتى من غير fzf و zoxide متسطّبين. على جهازك بعد التركيب كل الأدوات شغالة. التركيب التاني مبيعملش نسخ جديدة. وملف فيه غلطة بيوقف التركيب برسالة فيها اسمه.`, ext: R`زوّد ثيمات (فاتح وغامق) بتتغيّر بأمر واحد، أو ملف لكل جهاز، أو قيس وقت فتح الترمنال ([[time bash -ic exit]]) وخليه تحت ٢٠٠ ملّي ثانية.`, sol: R`~~~text الشجرة
~/term/
├── install.sh
├── test.sh
└── bashrc.d/
    ├── 10-history.sh
    ├── 20-prompt.sh
    ├── 30-aliases.sh
    ├── 40-fzf.sh
    └── 50-zoxide.sh
~~~

~~~bash ~/term/install.sh
#!/usr/bin/env bash
# install.sh: يربط ملفات bashrc.d في ~/.bashrc.d ويضيف لوب التحميل لـ .bashrc مرة واحدة
set -euo pipefail
SRC=$(cd -- "$(dirname -- "$0")" && pwd)/bashrc.d
DEST=$HOME/.bashrc.d
LOG=$(dirname -- "$SRC")/install.log
stamp=$(date +%F-%H%M%S)
changed=0
log() { echo "$*"; printf '%s %s\n' "$(date '+%F %T')" "$*" >> "$LOG"; }

# ١) افحص كل الملفات الأول
for f in "$SRC"/*.sh; do
  bash -n "$f" || { echo "غلطة في $(basename -- "$f")، مفيش حاجة اتغيّرت" >&2; exit 1; }
done

# ٢) اربط كل ملف، وخد نسخة من أي حاجة تانية مكانه
mkdir -p -- "$DEST"
for f in "$SRC"/*.sh; do
  dst=$DEST/$(basename -- "$f")
  [[ -L $dst && $(readlink -- "$dst") == "$f" ]] && continue
  if [[ -e $dst || -L $dst ]]; then
    mv -- "$dst" "$dst.bak-$stamp"; log "نسخة احتياطي: $dst.bak-$stamp"
  fi
  ln -s -- "$f" "$dst"; log "ربط: $dst"
  changed=1
done

# ٣) لوب التحميل في .bashrc (سطر واحد عشان grep -qxF)
loader='for f in ~/.bashrc.d/*.sh; do [ -r "$f" ] && . "$f"; done; unset f'
touch -- "$HOME/.bashrc"
if ! grep -qxF -- "$loader" "$HOME/.bashrc"; then
  printf '\n%s\n' "$loader" >> "$HOME/.bashrc"; log "اتضاف لوب التحميل لـ .bashrc"; changed=1
fi
(( changed )) || echo "كله مظبوط، مفيش حاجة اتغيّرت"
~~~

~~~bash ~/term/bashrc.d/10-history.sh
# 10-history.sh: history أكبر وبالوقت ومن غير تكرار
HISTCONTROL=ignoreboth
HISTSIZE=10000
HISTFILESIZE=20000
HISTTIMEFORMAT='%F %T '
shopt -s histappend
~~~

~~~bash ~/term/bashrc.d/20-prompt.sh
# prompt: كود الخروج بالأحمر، ومسار مختصر، و git branch، ولون تاني على السيرفر
[ -r /usr/lib/git-core/git-sh-prompt ] && . /usr/lib/git-core/git-sh-prompt
PROMPT_DIRTRIM=2
# shellcheck disable=SC2034  # المتغير ده بتقراه __git_ps1 من الملف اللي فوق
GIT_PS1_SHOWDIRTYSTATE=1
__prompt() {
  local rc=$?                                   # أول سطر، قبل ما أي أمر يغيّره
  local red='\[\e[1;31m\]' green='\[\e[32m\]' magenta='\[\e[1;35m\]'
  local blue='\[\e[34m\]' yellow='\[\e[33m\]' reset='\[\e[0m\]'
  local host=$green
  [[ -n $__{SSH_CONNECTION-} ]] && host=$magenta  # داخل بـ ssh
  PS1=''
  (( rc != 0 )) && PS1+="$__{red}[$__{rc}]$__{reset} "
  PS1+="$__{host}\u@\h$__{reset}:$__{blue}\w$__{reset}"
  # بين quotes مفردة: __git_ps1 بتتنفّذ وقت عرض الـ prompt، واسم الـ branch مبيتفكّش تاني
  declare -F __git_ps1 >/dev/null && PS1+="$__{yellow}"'$(__git_ps1 " (%s)")'"$__{reset}"
  PS1+='\$ '
}
PROMPT_COMMAND=__prompt
~~~

~~~bash ~/term/bashrc.d/30-aliases.sh
# 30-aliases.sh: اختصارات بتشتغل بالأداة لو موجودة، وببديل لو لأ
if command -v eza >/dev/null; then
  alias ll='eza -la --git --group-directories-first'
  alias lt='eza --tree --level=2 --git-ignore'
else
  alias ll='ls -lah'
  alias lt='find . -maxdepth 2 -not -path "*/.git*"'
fi
if command -v batcat >/dev/null; then alias bat='batcat'; fi
alias ..='cd ..'
~~~

~~~bash ~/term/bashrc.d/40-fzf.sh
# 40-fzf.sh: Ctrl+R و Ctrl+T بتوع fzf، لو fzf موجود
command -v fzf >/dev/null || return 0
if fzf --bash >/dev/null 2>&1; then
  eval "$(fzf --bash)"
elif [ -r /usr/share/doc/fzf/examples/key-bindings.bash ]; then
  . /usr/share/doc/fzf/examples/key-bindings.bash
fi
~~~

~~~bash ~/term/bashrc.d/50-zoxide.sh
# 50-zoxide.sh: z و zi، لو zoxide موجود
command -v zoxide >/dev/null || return 0
eval "$(zoxide init bash)"
~~~

~~~bash ~/term/test.sh
#!/usr/bin/env bash
# test.sh: يركّب في container أوبونتو نضيف ويتأكد إن الترمنال بيفتح من غير ولا سطر على stderr
set -euo pipefail
# Git Bash: pwd -W بيدي C:/... اللي docker على ويندوز فاهمه، وعلى لينكس pwd العادي
here=$(cd -- "$(dirname -- "$0")" && { pwd -W 2>/dev/null || pwd; })
MSYS_NO_PATHCONV=1 docker run --rm -t -v "$here:/src:ro" ubuntu:24.04 bash -euc '
  cp -r /src ~/term
  ~/term/install.sh >/dev/null
  n=$(bash -ic true 2>&1 >/dev/null | wc -l)
  echo "stderr lines: $n"
  bash -ic "type ll" | head -1
  [ "$n" -eq 0 ]
  bash -ic "type ll" | grep -q "ls -lah"'
echo "PASS"
~~~

~~~text الناتج: test.sh من Git Bash على ويندوز
$ ./test.sh; echo "exit=$?"
stderr lines: 0
ll is aliased to $__btls -lah'
PASS
exit=0
~~~

~~~text اتشغّل فعلًا: تشغيلة واحدة في container ubuntu:24.04 نضيف (يوزر ali)، فيه 30-aliases.sh قديم في ~/.bashrc.d. النص الأول من غير fzf ولا zoxide ولا eza، والتاني في نفس الـ container بعد ما سطّبناهم
--- من غير الأدوات
$ command -v fzf zoxide eza; echo "found: $?"
found: 1
$ for f in ~/term/install.sh ~/term/test.sh ~/term/bashrc.d/*.sh; do shellcheck -S warning -s bash "$f" || echo "WARN $f"; done; echo checked
checked
$ ~/term/install.sh
ربط: /home/ali/.bashrc.d/10-history.sh
ربط: /home/ali/.bashrc.d/20-prompt.sh
نسخة احتياطي: /home/ali/.bashrc.d/30-aliases.sh.bak-2026-12-23-191436
ربط: /home/ali/.bashrc.d/30-aliases.sh
ربط: /home/ali/.bashrc.d/40-fzf.sh
ربط: /home/ali/.bashrc.d/50-zoxide.sh
اتضاف لوب التحميل لـ .bashrc
$ script -qec "bash -ic true" /dev/null | wc -l
0
$ script -qec "bash -ic '. /tmp/chk.sh'" /dev/null | tr -d '\r'
ll is aliased to $__btls -lah'
bash: type: z: not found
HISTSIZE=10000
0
ok
$ ~/term/install.sh; ls ~/.bashrc.d | grep -c bak
كله مظبوط، مفيش حاجة اتغيّرت
1
$ grep -cxF 'for f in ~/.bashrc.d/*.sh; do [ -r "$f" ] && . "$f"; done; unset f' ~/.bashrc
1
$ cut -c21- ~/term/install.log
ربط: /home/ali/.bashrc.d/10-history.sh
ربط: /home/ali/.bashrc.d/20-prompt.sh
نسخة احتياطي: /home/ali/.bashrc.d/30-aliases.sh.bak-2026-12-23-191436
ربط: /home/ali/.bashrc.d/30-aliases.sh
ربط: /home/ali/.bashrc.d/40-fzf.sh
ربط: /home/ali/.bashrc.d/50-zoxide.sh
اتضاف لوب التحميل لـ .bashrc
$ echo 'if [ 1 ; then' >> ~/term/bashrc.d/30-aliases.sh
$ ~/term/install.sh; echo "exit=$?"
/home/ali/term/bashrc.d/30-aliases.sh: line 12: syntax error: unexpected end of file
غلطة في 30-aliases.sh، مفيش حاجة اتغيّرت
exit=1
$ sed -i '$d' ~/term/bashrc.d/30-aliases.sh
$ time (script -qec "bash -ic true" /dev/null)

real	0m0.024s
user	0m0.006s
sys	0m0.004s
--- نفس الـ container: نسطّب الأدوات زي أوبونتو الديسكتوب (صورة Docker بتشيل /usr/share/doc وقت التسطيب، فبنشيل الاستثناء ده الأول)
$ sudo rm /etc/dpkg/dpkg.cfg.d/excludes
$ sudo apt-get update -qq && sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq fzf zoxide eza >/dev/null 2>&1; command -v fzf zoxide eza
/usr/bin/fzf
/usr/bin/zoxide
/usr/bin/eza
$ script -qec "bash -ic true" /dev/null | wc -l
0
$ script -qec "bash -ic '. /tmp/chk.sh'" /dev/null | tr -d '\r'
ll is aliased to $__bteza -la --git --group-directories-first'
z is a function
HISTSIZE=10000
2
ok
~~~

**هتشوف إيه:** على أوبونتو نضيف التركيب عدّى والترمنال فتح من غير ولا سطر، و [[ll]] بقى [[ls -lah]] لأن eza مش موجود، و [[z]] مش موجود، واختصارات fzf صفر، ومفيش ولا رسالة غلط (كل ملف أداة خرج بهدوء بـ [[return 0]]). بعد ما سطّبنا الأدوات في نفس الـ container ومن غير ما نشغّل التركيب تاني: [[ll]] بقى eza و [[z]] فانكشن واختصارات fzf اتحمّلت ([[2]]: Ctrl+R و Ctrl+T)، لأن ملفات [[bashrc.d]] بتفحص الأدوات كل ما ترمنال يفتح. التركيب التاني «كله مظبوط» ومفيش نسخة احتياطي جديدة ([[grep -c bak]] لسه 1). وملف فيه غلطة وقف التركيب باسمه وبكود 1. وفتح الترمنال ٢٤ ملّي ثانية في الـ container، تحت الـ ٢٠٠ اللي في الـ ext بكتير.

(ليه شلنا [[excludes]]: صورة أوبونتو بتاعة Docker متصغّرة ومبتسطّبش [[/usr/share/doc]]، وملف اختصارات fzf 0.44 جوه الفولدر ده، فـ [[40-fzf.sh]] مكانش هيلاقيه. على أوبونتو الديسكتوب أو السيرفر العادي الملف موجود من غير الخطوة دي. لو هتستخدم التركيب جوه صور Docker، زوّد في [[40-fzf.sh]] مكان تاني للملف زي اللي [[setup-term.sh]] بيطلّعه فيه.)

**ترتيب البناء:**
1. ملفات [[bashrc.d]] الأول، كل واحد لوحده، وكل ملف أداة يبدأ بـ [[command -v X >/dev/null || return 0]]: [[return]] في ملف متعمله [[.]] بيخرج من الملف ده بس، فالباقي بيكمّل.
2. [[install.sh]]: الفحص كله قبل أي تغيير (لو [[bash -n]] فشل في ملف، ولا لينك اتعمل)، وبعدين اللينكات، وبعدين سطر التحميل.
3. [[test.sh]] في container نضيف، عشان «شغال على جهازي» ميخدعكش (جهازك فيه الأدوات، والسيرفر الجديد لأ).

**كل جزء مهم بيعمل إيه:**
- **الأرقام في أول الأسماء:** اللوب [[for f in ~/.bashrc.d/*.sh]] بيمشي بالترتيب الأبجدي، فـ [[10-history]] قبل [[20-prompt]]. الـ prompt محتاج يتعمل قبل fzf و zoxide لأن zoxide بيضيف نفسه لـ [[PROMPT_COMMAND]] اللي الـ prompt بيعيّنه.
- **[[[[ -L $dst && $(readlink -- "$dst") == "$f" ]]]]:** لو اللينك موجود ومشاور على نفس الملف نعدّيه، وده اللي بيخلّي التركيب التاني ساكت. وأي حاجة تانية مكانه (ملف قديم أو لينك لمكان تاني) بتتنقل لـ [[.bak-التاريخ]] مش بتتمسح.
- **سطر التحميل في سطر واحد:** عشان [[grep -qxF]] يقدر يتأكد إنه موجود بالظبط مرة واحدة.
- **[[shellcheck -S warning]]:** بيطلّع التحذيرات والأخطاء بس. اللي اتبقى من غيره [[info]]: SC2016 في [[install.sh]] (السطر لازم يتكتب زي ما هو) و SC1091 (ملفات بتتعمل [[.]] shellcheck مش بيفتحها).

**الغلطات اللي حصلت وإزاي اتصلحت:**
1. **التست كان بيعدّي وهو فاشل:** أول نسخة من [[test.sh]] اتشغّلت من Git Bash فطبعت [[cp: cannot stat '/src': No such file or directory]] وبعدها [[stderr lines: 0]] وكود 0! سببين: Git Bash حوّل مسار الـ [[-v]] لحاجة docker مفهمهاش فالفولدر متركّبش، والسكربت اللي جوه الـ container كان من غير [[-e]] فكمّل بعد ما [[cp]] فشل، و [[bash -ic]] على أوبونتو من غير تركيب برضه ساكت. الحل: [[bash -euc]] جوه الـ container، و [[pwd -W]] و [[MSYS_NO_PATHCONV=1]] على ويندوز، وفحص إن [[ll]] هو بتاعنا ([[ls -lah]]) مش بتاع أوبونتو ([[ls -alF]])، عشان التست يفشل لو التركيب ماحصلش.
2. **[[bash -ic exit]]:** بيطبع [[exit]] على stderr، فاتغيّر لـ [[bash -ic true]] (والـ done اتصلّح).` },
        { lvl: 'فكرة', t: R`ترمنالك بشخصيتك`, what: R`اعمل ترمنال يحسّسك إنه بتاعك: ترحيب بيتغيّر حسب الوقت، ورسالة لو فيه تحديثات أو الديسك قرب يتملى، وprompt بيوري حاجات تهمك انت (Docker context، نسخة Node في المشروع، الـ venv).`, done: R`أي حد يقعد على ترمنالك يعرف إنه بتاعك، وانت بتعرف حالة الجهاز والمشروع من أول نظرة من غير ما تكتب ولا أمر.`, ext: R`شيّره كـ repo مع صورة قبل وبعد، أو خلّيه يتظبط لوحده على أي سيرفر جديد بتدخله بـ ssh.`, sol: R`~~~bash ~/.bashrc.d/60-welcome.sh
# 60-welcome.sh: ترحيب حسب الوقت وتنبيهات الجهاز، و prompt فيه حالة المشروع
__welcome() {
  local h msg use
  h=$(date +%H); h=$__{h#0}
  if   (( h < 12 )); then msg="صباح الخير"
  elif (( h < 18 )); then msg="مساء النور"
  else                    msg="سهرانين النهارده"
  fi
  echo "$msg يا $USER، النهارده $(date '+%A %d %B')"
  use=$(df --output=pcent / | tail -1 | tr -dc '0-9')
  (( use >= $__{DISK_WARN:-85} )) && echo "⚠ الديسك / مليان $__{use}%"
  if [[ -r /var/lib/update-notifier/updates-available ]]; then
    grep -m1 -E '^[0-9]+ ' /var/lib/update-notifier/updates-available
  fi
  return 0
}
# أجزاء بتظهر بس لما يكون ليها معنى
__ctx() {
  local out=()
  if [[ -n $__{VIRTUAL_ENV-} ]]; then
    local v=$__{VIRTUAL_ENV##*/}
    [[ $v == .venv || $v == venv ]] && { v=$__{VIRTUAL_ENV%/*}; v=$__{v##*/}; }   # .venv مش اسم مفيد: خد اسم المشروع
    out+=("venv:$v")
  fi
  if [[ -f package.json ]]; then
    out+=("node:$(node -v 2>/dev/null || echo '?')")
  fi
  if command -v docker >/dev/null; then
    local c; c=$(docker context show 2>/dev/null)
    [[ -n $c && $c != default ]] && out+=("docker:$c")
  fi
  (( $__{#out[@]} )) && printf '[%s] ' "$__{out[*]}"
  return 0
}
[[ $- == *i* ]] && __welcome
# بيتضاف قدام أي PS1 (حتى لو فانكشن prompt تانية بتبنيه من جديد كل مرة)، ومرة واحدة بس
__ctx_ps1() { [[ $PS1 == '$(__ctx)'* ]] || PS1='$(__ctx)'"$PS1"; }
PROMPT_COMMAND="$__{PROMPT_COMMAND:+$PROMPT_COMMAND; }__ctx_ps1"
~~~

~~~text الناتج (ترمنال حقيقي الساعة ٢ الضهر؛ DISK_WARN=1 عشان نشوف التنبيه، والـ container مفيهوش node)
$ shellcheck -S warning -s bash 60-welcome.sh && echo clean
clean
$ DISK_WARN=1 . 60-welcome.sh
مساء النور يا ali، النهارده Wednesday 23 December
⚠ الديسك / مليان 1%
$ cd ~/lab/p5/shop-web
[node:?] $ cd ../api
$ VIRTUAL_ENV=/home/ali/lab/p5/api/.venv
[venv:api] $ true
[venv:api] $
~~~

~~~text مع الـ prompt بتاع المشروع الأول (فانكشن بتبني PS1 من الأول كل مرة)
$ . prompt.sh; . 60-welcome.sh
مساء النور يا ali، النهارده Wednesday 23 December
ali@lab:~/lab$ cd ~/lab/p5/shop-web
[node:?] ali@lab:~/lab/p5/shop-web$ false
[node:?] [1] ali@lab:~/lab/p5/shop-web$
$ bash -c ". 60-welcome.sh" | wc -l
0
~~~

**التصميم وليه:** الفكرة إن الترمنال يقولك اللي محتاج تعرفه من غير ما تسأل، ويسكت لما مفيش حاجة. فالترحيب سطر واحد، والتنبيهات (الديسك والتحديثات) بتظهر بس لو فيه مشكلة، وأجزاء الـ prompt بتظهر بس في المكان اللي ليها فيه معنى: [[node]] في فولدر فيه [[package.json]]، و [[venv]] لما يكون فيه venv شغال، و Docker لو الـ context مش الافتراضي. كده الـ prompt مبيطولش على الفاضي.

**كل جزء بيعمل إيه:**
- **[[h=$__{h#0}]]:** [[date +%H]] بيطلّع [[08]] و [[09]]، و [[(( ))]] بيقرا الرقم اللي أوله صفر كـ octal فـ [[09]] بيطلّع [[value too great for base]]. شيل الصفر الأول الأول.
- **[[df --output=pcent /]]:** النسبة بس، و [[tr -dc '0-9']] بيشيل [[%]] والمسافات فيبقى رقم ينفع في [[(( ))]].
- **[[[[ $- == *i* ]]]]:** [[$-]] فيه [[i]] لو الشيل تفاعلي. كده [[scp]] أو [[bash -c]] اللي بيقروا الملف مش بيطبعوا ترحيب (آخر سطر: [[wc -l]] = 0). ترحيب في شيل مش تفاعلي ممكن يبوّظ [[scp]] و [[rsync]].
- **[[__ctx_ps1]] في [[PROMPT_COMMAND]]:** بيضيف [[$(__ctx)]] قدام أي PS1 لو مش موجود، فبيشتغل مع أي prompt حتى لو فانكشن تانية بتبنيه من جديد كل مرة (زي بتاع المشروع الأول). و [[$__{PROMPT_COMMAND:+...; }]] بيزوّد على الموجود بدل ما يمسحه.
- **[[return 0]] في آخر الفانكشنز:** آخر سطر فيهم شرط ممكن يبقى false، والـ prompt بتاع المشروع الأول كان هيطلّع [1] أحمر بعد كل أمر.

**الغلطة اللي حصلت:** أول نسخة كانت بتطلّع [[venv:.venv]] لأن أغلب الناس بيسمّوا الفولدر [[.venv]]. دلوقتي لو الاسم [[.venv]] أو [[venv]] بناخد اسم الفولدر اللي فوقه ([[api]]).` },
      ],
      items: [
        {
          cmd: "PS1",
          title: "غيّر شكل الـ prompt",
          desc: R`[[PS1]] متغير في bash فيه شكل الـ prompt، النص اللي بيظهر قبل كل أمر زي [[ali@laptop:~/projects/shop$]]. بتغيّره عشان يوريك اللي محتاجه من نظرة: انت مين، وعلى أنهي جهاز، وفي أنهي فولدر، وعلى أنهي branch في git، وكل حاجة بلون.

جوه [[PS1]] رموز بتبدأ بـ backslash، و bash بيبدّلها قبل ما يطبع: [[\u]] اسم اليوزر، و [[\h]] اسم الجهاز (لحد أول نقطة)، و [[\w]] الفولدر الحالي بمساره و [[~]] مكان فولدرك، و [[\W]] اسم الفولدر الحالي لوحده، و [[\t]] الساعة بنظام ٢٤ ساعة، و [[\n]] سطر جديد. و [[\$]] بتطلع [[$]] لو انت يوزر عادي و [[#]] لو root، فتعرف من غير ما تسأل.

الألوان أكواد بيفهمها الترمنال: [[\e[32m]] معناها «اللي جاي أخضر»، و [[\e]] هو حرف Escape، و [[32]] رقم اللون (31 أحمر، 32 أخضر، 33 أصفر، 34 أزرق، 36 سماوي)، و [[1;]] قبل الرقم bold، و [[\e[0m]] بيرجّع اللون العادي. وكل كود لازم يتحط بين [[\[]] و [[\]]]: دول بيقولوا لـ bash «اللي بينّا مش بيظهر على الشاشة، متعدّوش». من غيرهم bash بيعدّ الأكواد كأنها حروف، فلما تكتب أمر طويل السطر بيلف في المكان الغلط ويكتب فوق أوله.

[[PS1]] بيتكتب بين single quotes، عشان [[$(...)]] اللي جواه تتنفّذ مع كل prompt جديد مش مرة واحدة. ده اللي بيخلي [[$(__git_ps1 " (%s)")]] يطبع الـ branch الحالي كل مرة: [[__git_ps1]] فانكشن جاية مع git في ملف [[/usr/lib/git-core/git-sh-prompt]] على أوبونتو، بتحط اسم الـ branch مكان [[%s]] لو انت جوه repo، ومبتطبعش حاجة لو بره. و [[GIT_PS1_SHOWDIRTYSTATE=1]] بيزوّد [[*]] لو فيه ملفات متعدّلة لسه من غير [[git add]]، و [[+]] لو فيه حاجات اتعملها add ولسه من غير commit.

و [[echo "$__{PS1@P}"]] بيطبع الـ prompt بعد ما bash يفك رموزه، فتشوف النتيجة على طول ([[@P]] بتعمل في المتغير نفس اللي bash بيعمله في الـ prompt). والتغيير بيعيش في الترمنال ده بس؛ عشان يفضل، حط نفس السطور في آخر [[~/.bashrc]] (درس «alias و .bashrc»).`,
          example: R`# جرّبهم واحد واحد، وكل واحد بيغيّر الـ prompt في الترمنال ده بس
PS1='\u@\h:\w\$ '
PS1='[\t] \W \$ '
PS1='\[\e[1;32m\]\u@\h\[\e[0m\]:\[\e[1;34m\]\w\[\e[0m\]\$ '
source /usr/lib/git-core/git-sh-prompt
GIT_PS1_SHOWDIRTYSTATE=1
PS1='\[\e[32m\]\u\[\e[0m\]:\[\e[34m\]\w\[\e[33m\]$(__git_ps1 " (%s)")\[\e[0m\]\$ '
echo "$__{PS1@P}"`,
          try: R`جرّب السطور واحد واحد، وبعد آخر [[PS1]] ادخل فولدر فيه git repo. عدّل ملف فيه واتفرج على الـ prompt، واعمل [[git add]] واتفرج تاني. وبعدين خلّي آخر prompt دايم في [[~/.bashrc]] وافتح ترمنال جديد تتأكد.`,
          practice: [
            { lvl: 'سريع', t: R`جرّب prompt فيه الساعة واسم الفولدر بس: [[PS1='(\t) \W \$ ']]، وبعدين اطبعه كنص بـ [[echo "$__{PS1@P}"]].`, done: R`الـ prompt بقى شكله [[(14:05:09) lab $ ]] (الساعة بالثواني واسم الفولدر الحالي بس من غير المسار)، و [[echo "$__{PS1@P}"]] بيطبع نفس الشكل كسطر عادي، فتقدر تجرّب أي PS1 من غير ما تبوّظ الترمنال. وترمنال جديد بيرجع للقديم.`, sol: R`~~~bash
PS1='(\t) \W \$ '
echo "$__{PS1@P}"
cd /etc
~~~

~~~text الناتج (ترمنال تفاعلي)
$ PS1='(\t) \W \$ '
(11:53:56) lab $ echo "$__{PS1@P}"
(11:53:57) lab $
(11:53:57) lab $ cd /etc
(11:53:59) etc $
~~~

**ليه كده:** [[PS1]] متغير عادي، والترمنال بيفكّ الرموز اللي فيه قبل كل سطر: [[\t]] الساعة بالثواني، و [[\W]] اسم الفولدر الحالي بس (مش المسار كله زي [[\w]])، و [[\$]] بتبقى [[$]] لليوزر العادي و [[#]] للـ root. الـ quotes المفردة مهمة: من غيرها الشل كان هيحاول يفك الـ backslashes وقت التعريف. و [[$__{PS1@P}]] بيعمل نفس فكّ الـ prompt ويديهولك كنص، فـ echo طبع سطر شكله زي الـ prompt بالظبط. بعد [[cd /etc]] الـ [[\W]] بقت [[etc]] لوحدها. والتغيير في الترمنال ده بس: أي ترمنال جديد بيقرا [[PS1]] من [[.bashrc]] تاني.

**الغلطة الشائعة:** تكتب [[PS1="(\t) \W \$ "]] بـ quotes مزدوجة: الشل بيفك [[\$]] لـ [[$]] وقت التعريف، فالـ root هيشوف [[$]] بدل [[#]] ومش هيعرف إنه root.` },
            { lvl: 'تطبيق', t: R`اعرض كود الخروج في الـ prompt بالأحمر **بس** لو آخر أمر فشل: فانكشن [[set_ps1]] بتاخد [[$?]] في أول سطر، وتبني [[PS1]] منه، و [[PROMPT_COMMAND=set_ps1]].`, done: R`بعد [[false]] الـ prompt بيبدأ بـ [1] أحمر، وبعد [[ls /nope]] بـ [2]، وبعد [[true]] الرقم بيختفي. ولو نسيت تاخد [[$?]] في **أول** سطر في الفانكشن، هتلاقيه دايمًا 0 لأن أي أمر جواها بيغيّره.`, sol: R`~~~bash ps1.sh
# كود الخروج بالأحمر قبل الـ prompt لو آخر أمر فشل
set_ps1() {
  local rc=$?                       # لازم أول سطر: أي أمر بعده هيغيّر $?
  local red='\[\e[1;31m\]' reset='\[\e[0m\]'
  PS1=''
  (( rc != 0 )) && PS1+="$__{red}[$__{rc}]$__{reset} "
  PS1+='\W \$ '
}
PROMPT_COMMAND=set_ps1
~~~

~~~text الناتج (ترمنال تفاعلي؛ الرقم بيظهر أحمر في الترمنال)
$ . ~/lab/ps1/ps1.sh
ps1 $ false
[1] ps1 $ ls /nope
ls: cannot access '/nope': No such file or directory
[2] ps1 $ true
ps1 $
~~~

~~~text نفس الفكرة بس $? مقروء بعد أوامر تانية جوه الفانكشن
$ . ~/lab/ps1/ps1-bad.sh
ps1 $ false
ps1 $ ls /nope
ls: cannot access '/nope': No such file or directory
ps1 $
~~~

**ليه كده:**
- [[PROMPT_COMMAND]] فانكشن بيشغّلها bash قبل ما يطبع كل prompt، فـ [[PS1]] بيتبني من جديد بعد كل أمر.
- [[local rc=$?]] في أول سطر بياخد كود الأمر اللي انت كتبته قبل ما أي حاجة تانية تغيّره. في النسخة البايظة أول سطر كان [[local red=...]]، وده أمر نجح فـ [[$?]] بقت 0، فالرقم عمره ما ظهر.
- «\[ ... \]» حوالين كود اللون بتقول لـ bash «دول حروف مبتاخدش مكان في السطر»، فبيحسب طول الـ prompt صح.
- [[\e[1;31m]] أحمر غامق و [[\e[0m]] رجوع للعادي.

**الغلطة الشائعة:** تنسى «\[ \]» حوالين الألوان: الـ prompt بيبان كويس، بس لما تكتب أمر طويل أو ترجع في الـ history السطر بيلف في مكان غلط ويكتب فوق نفسه، لأن bash فاكر إن الـ prompt أطول من الحقيقة.` },
            { lvl: 'تحدي', t: R`prompt كامل للشغل: [[PROMPT_DIRTRIM=2]] عشان المسارات الطويلة، واسم الـ branch بـ [[__git_ps1]] مع [[GIT_PS1_SHOWDIRTYSTATE=1]]، ولون أحمر ونهاية [[#]] لو [[$EUID]] = 0. وخليه دايم في [[~/.bashrc]].`, done: R`في [[~/lab/a/b/c/d]] الـ prompt بيطبع [[~/.../c/d]]. في git repo بيظهر [[(main)]]، وبعد ما تعدّل ملف بيبقى [[(main *)]]. [[bash -n ~/.bashrc]] ساكت، وترمنال جديد بيفتح بيه. و [[sudo -i]] بيحمّل [[.bashrc]] بتاع root مش بتاعك، فهتشوف prompt الـ root العادي؛ عشان تشوف الفرع الأحمر اللي آخره [[#]] جرّب [[sudo bash --rcfile ~/.bashrc -i]] (أو حط نفس السطور في [[/root/.bashrc]]).`, sol: R`~~~bash ~/.bashrc (آخر الملف)
# prompt الشغل: مسار مختصر، و git branch، وأحمر بـ # للـ root
. /usr/lib/git-core/git-sh-prompt
PROMPT_DIRTRIM=2
GIT_PS1_SHOWDIRTYSTATE=1
if (( EUID == 0 )); then
  PS1='\[\e[1;31m\]\u@\h:\w$(__git_ps1 " (%s)")\[\e[0m\]# '
else
  PS1='\[\e[32m\]\u@\h\[\e[0m\]:\[\e[34m\]\w\[\e[33m\]$(__git_ps1 " (%s)")\[\e[0m\]\$ '
fi
~~~

~~~text الناتج (ترمنال جديد بيحمّل .bashrc)
$ bash -n ~/.bashrc; echo "exit=$?"
exit=0
ali@lab:~/lab/ps2/repo (main)$ cd ~/lab/a/b/c/d
ali@lab:~/.../c/d$ cd ~/lab/ps2/repo
ali@lab:~/lab/ps2/repo (main)$ echo change >> f
ali@lab:~/lab/ps2/repo (main *)$ true
ali@lab:~/lab/ps2/repo (main *)$ sudo -i
root@lab:~# exit
logout
ali@lab:~/lab/ps2/repo (main *)$ sudo bash --rcfile /home/ali/.bashrc -i
root@lab:.../ps2/repo (main *)# exit
exit
~~~

**ليه كده:**
- [[git-sh-prompt]] ملف بييجي مع git فيه الفانكشن [[__git_ps1]]، و [[.]] بيحمّله. الفانكشن بتطبع اسم الـ branch بالشكل اللي تديهوله ([[" (%s)"]])، وبرّه أي repo مبتطبعش حاجة.
- [[GIT_PS1_SHOWDIRTYSTATE=1]] بيزوّد [[*]] لو فيه تعديل مش متعمله add.
- [[PROMPT_DIRTRIM=2]] بيخلّي [[\w]] يوري آخر فولدرين بس ويحط [[...]] مكان الباقي.
- [[$(__git_ps1 ...)]] جوه quotes مفردة، فبيتنفّذ مع كل prompt مش مرة واحدة وقت التعريف.
- [[EUID]] رقم اليوزر الفعلي، والـ root رقمه 0.

ولاحظ [[sudo -i]]: فتح شل root بـ [[.bashrc]] بتاع root (اللي فيه prompt أوبونتو العادي)، فمظهرش الفرع الأحمر. لما حمّلنا ملفك انت بـ [[--rcfile]] ظهر [[#]] والـ branch، والمسار بقى [[.../ps2/repo]] لأن [[~]] بتاع root هو [[/root]] فالمسار مش تحته.

**الغلطة الشائعة:** تكتب [[$(__git_ps1)]] جوه quotes مزدوجة: بيتنفّذ مرة واحدة وانت بتعرّف PS1، فالـ branch اللي يظهر يفضل هو هو مهما تنقّلت.` },
          ],
          mac: ["diff", R`الماك بيستخدم zsh، والـ prompt هناك متغير اسمه [[PROMPT]] في [[~/.zshrc]] ورموزه بـ [[%]]: [[%n]] اليوزر، و [[%m]] الجهاز، و [[%~]] الفولدر، بدل [[\u]] و [[\h]] و [[\w]]. ولو شغال bash على الماك، [[PS1]] زي ما هو، بس ملف [[git-sh-prompt]] مكانه بيختلف حسب طريقة تسطيب git.`],
          deep: {
            why: R`الـ prompt بتبص عليه قبل كل أمر بتكتبه. لو بيقولك انت على أنهي جهاز، وفي أنهي فولدر، وعلى أنهي branch، هتبطّل تكتب [[pwd]] و [[git branch]] كل شوية، وهتاخد بالك قبل ما تعمل commit على main بالغلط، أو تمسح حاجة على سيرفر الإنتاج وانت فاكره سيرفر التجارب.`,
            how: R`قبل ما bash يطبع الـ prompt بيعمل تلات حاجات على [[PS1]]: يبدّل الرموز اللي بـ backslash ([[\u]] و [[\w]] وغيرهم)، ويفك المتغيرات و [[$(...)]]، ويطبع الناتج. عشان كده لما تكتبه بين single quotes، [[$(__git_ps1)]] بتفضل نص لحد لحظة الطباعة، فتتنفّذ من جديد مع كل prompt. لو كتبته بين double quotes، الشيل هيفكها مرة واحدة وانت بتعرّف المتغير، والـ branch هيفضل ثابت على اللي كان ساعتها.

الترمنال لما يستقبل حرف Escape وبعده [[[32m]] مبيطبعهمش، بيفهمهم أمر «غيّر اللون». و [[\e]] و [[\033]] نفس الحرف (رقمه 27)، وهتلاقي الاتنين في الشروحات؛ إعداد أوبونتو الافتراضي بيستخدم [[\033[01;32m]].

وليه [[\[ \]]]؟ bash لازم يعرف عرض الـ prompt بالظبط، عشان يعرف السطر هيلف فين، وعشان لما تمسح أو تتحرك بالأسهم يرجع للمكان الصح. هو بيعدّ الحروف، فلو فيه ١٠ بايت أكواد ألوان مش متعلّمة، هيفتكر الـ prompt أطول بـ ١٠ حروف من الحقيقة. [[\[]] و [[\]]] بيقولوله «اللي بينّا ملوش عرض».

و [[~/.bashrc]] الافتراضي في أوبونتو بيعرّف [[PS1]] ملوّن (لو الترمنال بيدعم ألوان)، وبيزوّد قبله جزء [[\[\e]0;\u@\h: \w\a\]]] بيكتب عنوان نافذة الترمنال. لما تحط [[PS1]] بتاعك في آخر الملف بيغطي على ده كله، فلو عايز عنوان النافذة يفضل يتغير، حط الجزء ده في أول [[PS1]] بتاعك.`,
            when: R`أول ما تبدأ تشتغل بـ git من الترمنال: اسم الـ branch في الـ prompt بيمنع commits على الـ branch الغلط. وعلى السيرفرات: لون مختلف لكل سيرفر (أحمر للإنتاج مثلًا) و [[\h]] في الـ prompt، فمتتلخبطش بين الشبابيك. ولو عايز شكل جاهز بأيقونات من غير ما تكتب أكواد، شوف درس starship.`,
            mistakes: R`أكواد ألوان من غير [[\[ \]]]، فالسطر يلف غلط والسهم لفوق يسيب حروف على الشاشة. و double quotes بدل single، فالـ branch يتجمّد. ونسيان [[\e[0m]] في الآخر، فكل اللي بتكتبه بعد الـ prompt يطلع ملوّن. و [[PS1]] بتاعك في أول [[.bashrc]]، فسطور أوبونتو اللي بعده تمسحه؛ حطه في الآخر. و [[__git_ps1]] من غير [[source]] للملف على سيرفر مفيهوش bash-completion، فكل prompt يطبع [[command not found]].`
          },
          teach: R`## [[PS1]] متغير، و bash بيطبعه قبل كل أمر بعد ما يبدّل رموزه

[[PS1]] = prompt string 1. كل سطر في المثال بيدّيله قيمة جديدة. عشان نشوف الناتج من غير ما نبص على شاشة، استخدمنا [[echo "$__{PS1@P}"]] (آخر سطر في المثال) بعد كل واحد. اتشغّل على أوبونتو 24.04 جوه Docker، واسم الجهاز [[laptop]]، واليوزر [[ali]]، والفولدر [[~/projects/shop]] فيه git repo على [[main]].

---

## ١. [[PS1='\u@\h:\w\$ ']]

| الرمز | بيتبدل بـ |
|---|---|
| [[\u]] | user: اسم اليوزر |
| [[@]] و [[:]] | نفسهم، حروف عادية |
| [[\h]] | host: اسم الجهاز لحد أول نقطة |
| [[\w]] | working directory: المسار، و [[~]] مكان الـ home |
| [[\$]] | [[$]] ليوزر عادي و [[#]] لـ root |
| المسافة في الآخر | عشان اللي تكتبه ميلزقش في [[$]] |

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 اسمه laptop، كيوزر ali؛ قبل كل أمر prompt ثابت عشان القراية، والـ prompt الجديد هو اللي echo "$__{PS1@P}" بيطبعه)
ali@laptop:~/projects/shop$ PS1='\u@\h:\w\$ '
ali@laptop:~/projects/shop$ echo "$__{PS1@P}"
ali@laptop:~/projects/shop$ 
~~~

ونفس السطر كـ root طلّع [[#]] بدل [[$]]:

~~~text اتشغّل فعلًا (نفس التشغيلة، كـ root قبل ما ندخل بـ ali)
root@laptop:/# PS1='\u@\h:\w\$ '
root@laptop:/# echo "$__{PS1@P}"
root@laptop:/# 
~~~

### ليه single quotes؟

عشان الشيل ميلمسش الـ backslashes ولا أي [[$]] وانت بتعرّف المتغير. التبديل يحصل وقت طباعة الـ prompt، مش وقت التعريف.

---

## ٢. [[PS1='[\t] \W \$ ']]

[[\t]] الساعة HH:MM:SS، و [[\W]] (كابيتال) اسم الفولدر الحالي لوحده من غير المسار. و [[[ ]]] حروف عادية:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@laptop:~/projects/shop$ PS1='[\t] \W \$ '
ali@laptop:~/projects/shop$ echo "$__{PS1@P}"
[05:26:51] shop $ 
~~~

الساعة دي وقت ما الـ prompt اتطبع، فتعرف الأمر اللي قبله خلص إمتى.

---

## ٣. الألوان

~~~bash
PS1='\[\e[1;32m\]\u@\h\[\e[0m\]:\[\e[1;34m\]\w\[\e[0m\]\$ '
~~~

نفس رقم ١، ومزروع فيه ٤ أكواد ألوان. نفك واحد:

~~~text
\[  \e[1;32m  \]
~~~

| الحتة | معناها |
|---|---|
| [[\e]] | حرف Escape (رقمه 27). الترمنال لما يشوفه مبيطبعش اللي بعده، بيفهمه أمر |
| [[[1;32m]] | [[1]] bold، و [[32]] أخضر، و [[m]] نهاية الكود |
| [[\[]] و [[\]]] | لـ bash: «اللي بينّا مالوش عرض على الشاشة، متعدّوش» |

و [[\e[0m]] بيرجّع اللون العادي، و [[1;34]] أزرق bold. الأرقام: 31 أحمر، 32 أخضر، 33 أصفر، 34 أزرق، 36 سماوي.

[[cat -v]] بيوري الحروف المخفية، و Escape بيظهر [[^[]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@laptop:~/projects/shop$ PS1='\[\e[1;32m\]\u@\h\[\e[0m\]:\[\e[1;34m\]\w\[\e[0m\]\$ '
ali@laptop:~/projects/shop$ echo "$__{PS1@P}" | cat -v
^[[1;32mali@laptop^[[0m:^[[1;34m~/projects/shop^[[0m$ 
~~~

[[\[]] و [[\]]] اختفوا (دول لـ bash بس)، وفضلت الأكواد. على الشاشة: [[ali@laptop]] أخضر والمسار أزرق.

---

## ٤. [[source /usr/lib/git-core/git-sh-prompt]]

[[source]] بينفّذ الملف ده جوه الشيل الحالي، فبيتعرّف فيه فانكشن اسمها [[__git_ps1]] جاية مع git.

## ٥. [[GIT_PS1_SHOWDIRTYSTATE=1]]

متغير بتقراه [[__git_ps1]]: لو موجود، تزوّد علامة لحالة الملفات.

## ٦. الـ prompt بالـ branch

~~~bash
PS1='\[\e[32m\]\u\[\e[0m\]:\[\e[34m\]\w\[\e[33m\]$(__git_ps1 " (%s)")\[\e[0m\]\$ '
~~~

الجديد [[$(__git_ps1 " (%s)")]]: [[$( )]] نفّذ اللي جوايا وحط ناتجه هنا، و [[__git_ps1]] بتطبع النص [[" (%s)"]] بعد ما تحط اسم الـ branch مكان [[%s]]، وبره أي repo مبتطبعش حاجة. جربناها (من غير ألوان عشان القراية):

| الحالة | الـ prompt |
|---|---|
| repo نضيف | [[ali:~/projects/shop (main)$]] |
| عدّلنا ملف | [[ali:~/projects/shop (main *)$]] |
| بعد [[git add]] | [[ali:~/projects/shop (main +)$]] |
| [[cd /tmp]] | [[ali:/tmp$]] |

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@laptop:~/projects/shop$ source /usr/lib/git-core/git-sh-prompt
ali@laptop:~/projects/shop$ GIT_PS1_SHOWDIRTYSTATE=1
ali@laptop:~/projects/shop$ PS1='\u:\w$(__git_ps1 " (%s)")\$ '
ali@laptop:~/projects/shop$ echo "$__{PS1@P}"
ali:~/projects/shop (main)$ 
ali@laptop:~/projects/shop$ echo "console.log(2)" >> app.js; echo "$__{PS1@P}"
ali:~/projects/shop (main *)$ 
ali@laptop:~/projects/shop$ git add app.js; echo "$__{PS1@P}"
ali:~/projects/shop (main +)$ 
ali@laptop:~/projects/shop$ cd /tmp; echo "$__{PS1@P}"; cd - >/dev/null
ali:/tmp$ 
~~~

وبالألوان:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@laptop:~/projects/shop$ PS1='\[\e[32m\]\u\[\e[0m\]:\[\e[34m\]\w\[\e[33m\]$(__git_ps1 " (%s)")\[\e[0m\]\$ '
ali@laptop:~/projects/shop$ echo "$__{PS1@P}" | cat -v
^[[32mali^[[0m:^[[34m~/projects/shop^[[33m (main +)^[[0m$ 
~~~

[[33]] أصفر للـ branch، و [[0m]] قبل [[$]].

### ليه single quotes مهمة هنا بالذات

جربنا نفس الفكرة بـ double quotes: [[PS1="\u:\w$(__git_ps1 " (%s)")\$ "]]، وبعدين [[git switch -c feature]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@laptop:~/projects/shop$ PS1="\u:\w$(__git_ps1 " (%s)")\$ "
ali@laptop:~/projects/shop$ git switch -q -c feature; git branch --show-current
feature
ali@laptop:~/projects/shop$ echo "$__{PS1@P}"
ali:~/projects/shop (main +)$ 
~~~

لسه [[main]] مع إننا على [[feature]]. الـ double quotes خلت الشيل ينفّذ [[$( )]] **مرة واحدة** وقت التعريف ويحط الناتج ثابت. الـ single quotes بتسيبه نص، فيتنفذ مع كل prompt.

---

## ٧. [[echo "$__{PS1@P}"]]

[[$__{PS1}]] قيمة المتغير، و [[@P]] بتقول لـ bash «فكّه زي ما بتفك الـ prompt». مفيد تجرّب بيه قبل ما تحط حاجة في [[.bashrc]].

---

## أوبونتو بيعمل إيه أصلًا

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@laptop:~/projects/shop$ grep -n 'PS1=' ~/.bashrc
60:    PS1='$__{debian_chroot:+($debian_chroot)}\[\033[01;32m\]\u@\h\[\033[00m\]:\[\033[01;34m\]\w\[\033[00m\]\$ '
62:    PS1='$__{debian_chroot:+($debian_chroot)}\u@\h:\w\$ '
69:    PS1="\[\e]0;$__{debian_chroot:+($debian_chroot)}\u@\h: \w\a\]$PS1"
~~~

نفس رقم ٣ بالظبط بس بـ [[\033]] (نفس Escape بالـ octal). وسطر 69 بيكتب عنوان شباك الترمنال. عشان كده [[PS1]] بتاعك يتحط في **آخر** الملف.

| النظام | المتغير | اليوزر / الجهاز / المسار |
|---|---|---|
| bash | [[PS1]] | [[\u]] [[\h]] [[\w]] |
| zsh (الماك) | [[PROMPT]] | [[%n]] [[%m]] [[%~]] (من الـ docs) |
| PowerShell | فانكشن اسمها [[prompt]] | [[function prompt { "$(Get-Location)> " }]] |

## [[PROMPT_DIRTRIM]] وألوان الـ prompt جوه [[\[ \]]]

ملفات [[.in]] بتتبعت لـ [[bash -i]] (شيل تفاعلي)، فالـ prompt بيظهر قبل كل أمر:

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ cat p.in; bash -i < p.in 2>&1 | grep -v "job control\|process group"; echo
PS1="\w\$ "
cd ~/projects/shop/src/api
PROMPT_DIRTRIM=2
:
exit
ali@lab:~/x$ PS1="\w\$ "
~/x$ cd ~/projects/shop/src/api
~/projects/shop/src/api$ PROMPT_DIRTRIM=2
~/.../src/api$ :
~/.../src/api$ exit
exit

ali@lab:~/x$ cat c.in; bash -i < c.in 2>&1 | grep -v "job control\|process group" | cat -v; echo
PS1="\[\e[1;32m\]\u\[\e[0m\]:\w\$ "
:
exit
ali@lab:~/x$ PS1="\[\e[1;32m\]\u\[\e[0m\]:\w\$ "
^[[1;32mali^[[0m:~/x$ :
^[[1;32mali^[[0m:~/x$ exit
exit
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[PROMPT_DIRTRIM=2]] | [[\w]] يبيّن آخر فولدرين بس والباقي [[...]]: [[~/projects/shop/src/api]] بقت [[~/.../src/api]]. الـ prompt مايبقاش نص الشاشة في مشروع عميق |
| [[PS1="\[\e[1;32m\]\u\[\e[0m\]:\w\$ "]] | [[\e[1;32m]] = أخضر عريض، و [[\e[0m]] = رجّع العادي. [[cat -v]] بيّن الأكواد (ESC ظاهر [[^[]] وبعده [[[1;32m]]) اللي الترمنال بيحوّلها ألوان |
| [[\[ ... \]]] | لازم تلف **كل** كود لون بيهم: بيقولوا لـ bash «دول مش حروف بتاخد مكان». من غيرهم bash بيحسب طول الـ prompt غلط، والسطر الطويل يلف فوق نفسه أو الكتابة تتلخبط لما ترجع في الـ history (من الدليل: محتاج ترمنال حقيقي تشوفه) |

## الخلاصة

single quotes، وكل كود لون بين [[\[ \]]]، و [[\e[0m]] في الآخر، و [[echo "$__{PS1@P}"]] تجرّب. ودايم في آخر [[.bashrc]].`,
          lines: [
            R`[[\u]] اليوزر و [[@]] و [[\h]] الجهاز و [[:]] و [[\w]] المسار، و [[\$]] بتبقى [[$]] أو [[#]] لـ root.`,
            R`[[\t]] الساعة وقت طباعة الـ prompt، و [[\W]] اسم الفولدر الحالي بس.`,
            R`نفس الأول بألوان: [[\[\e[1;32m\]]] أخضر bold، و [[\[\e[0m\]]] رجّع العادي، و [[\[\e[1;34m\]]] أزرق bold للمسار.`,
            R`حمّل فانكشن [[__git_ps1]] اللي جاية مع git.`,
            R`خلّيها تزوّد [[*]] لو فيه تعديلات و [[+]] لو فيه حاجة اتعملها add.`,
            R`اليوزر أخضر والمسار أزرق، وبعدين الـ branch بالأصفر بين قوسين لو انت جوه repo، ورجّع اللون العادي قبل [[\$]].`,
            R`اطبع الـ prompt بعد ما bash يفك رموزه ([[@P]])، عشان تشوف النتيجة.`
          ],
          sol: R`بعد أول سطر الـ prompt بقى [[ali@laptop:~/projects/shop$]]، وبعد التاني [[[10:11:26] shop $]]، والساعة هنا وقت ما الـ prompt اتطبع، مش ساعة شغالة. التالت نفس الأول، بس [[ali@laptop]] أخضر bold والمسار أزرق bold، ودي نفس ألوان أوبونتو الافتراضية.

بعد آخر [[PS1]]، جوه repo على main: [[ali:~/projects/shop (main)$]]. عدّل ملف تلاقيه [[(main *)]]، و [[git add]] يخليه [[(main +)]]، و [[cd /tmp]] (بره أي repo) الجزء ده بيختفي: [[ali:/tmp$]]. ولو انت root هتلاقي [[#]] في الآخر بدل [[$]].

عشان يفضل: الكود اللي تحت بيزوّد السطور في آخر [[~/.bashrc]]. لو ظهر [[__git_ps1: command not found]] قبل كل prompt، يبقى سطر [[source]] مش موجود أو بعد سطر [[PS1]]. ولو السطر بيلف غلط لما تكتب أمر طويل، أو السهم لفوق بيسيب حروف، يبقى فيه كود لون مش محطوط بين [[\[ \]]].`,
          solCode: R`cat >> ~/.bashrc <<'EOF'
source /usr/lib/git-core/git-sh-prompt
GIT_PS1_SHOWDIRTYSTATE=1
PS1='\[\e[32m\]\u\[\e[0m\]:\[\e[34m\]\w\[\e[33m\]$(__git_ps1 " (%s)")\[\e[0m\]\$ '
EOF
source ~/.bashrc`,
          ref: [
            { t: R`Bash Reference Manual: Controlling the Prompt (رموز PS1)`, url: "https://www.gnu.org/software/bash/manual/html_node/Controlling-the-Prompt.html" },
            { t: R`Bash Reference Manual: Bash Variables (PROMPT_COMMAND و PROMPT_DIRTRIM)`, url: "https://www.gnu.org/software/bash/manual/html_node/Bash-Variables.html" },
            { t: R`git-sh-prompt (__git_ps1)`, url: "https://github.com/git/git/blob/master/contrib/completion/git-prompt.sh" },
          ],
          pre: [
            { to: "bash/export و env", why: R`PS1 متغير شيل، والفرق بينه وبين المتغير اللي بيتعمله export` },
            { to: "bash/alias و .bashrc", why: R`التغيير بيتحفظ في .bashrc` },
          ],
        },
        {
          cmd: "LS_COLORS و --color",
          title: "ألوان ls و grep",
          desc: R`[[ls]] بيلوّن الفولدرات أزرق والملفات اللي بتتشغّل أخضر والـ links سماوي، و [[grep]] بيلوّن الكلمة اللي لقاها أحمر. اللي بيشغّل الألوان [[--color=auto]]، واللي بيحدد كل نوع ملف لونه إيه متغير اسمه [[LS_COLORS]].

[[--color]] ليه ٣ قيم: [[auto]] يلوّن بس لو الناتج رايح للشاشة، و [[always]] يلوّن دايمًا حتى لو رايح لملف أو pipe، و [[never]] من غير ألوان. وعلى أوبونتو [[~/.bashrc]] الافتراضي فيه [[alias ls='ls --color=auto']] و [[alias grep='grep --color=auto']]، عشان كده بتشوف ألوان من غير ما تكتب حاجة، و [[type ls grep]] يوريك الـ aliases دي. و [[less -R]] بيعرض الألوان صح بدل ما يطبع أكوادها، فـ [[ls --color=always | less -R]] لفولدر فيه ملفات كتير.

[[dircolors]] هو اللي بيبني [[LS_COLORS]]. [[dircolors -p]] بيطبع قاعدة الألوان الافتراضية بشكل مقري، سطر لكل نوع زي [[DIR 01;34]] (فولدر: bold أزرق) و [[EXEC 01;32]] (ملف عليه x: bold أخضر). والأرقام نفس أكواد ألوان الترمنال في درس PS1: [[01]] bold، و [[31]] أحمر، و [[33]] أصفر، و [[34]] أزرق، و [[90]] رمادي. و [[.bashrc]] بتاع أوبونتو بيعمل [[eval "$(dircolors -b)"]]: [[dircolors -b]] بيطبع أمر bash جاهز [[LS_COLORS='...'; export LS_COLORS]]، و [[eval]] بينفّذ النص ده كأنك كتبته.

[[LS_COLORS]] نفسه لستة مفصولة بـ [[:]]، كل عنصر [[نوع=لون]]: [[di]] فولدر، و [[ln]] link، و [[ex]] ملف بيتشغّل، و [[*.log]] أي ملف امتداده .log. و [[tr ':' '\n']] بيحوّل كل [[:]] لسطر جديد عشان تقراها. ولو زوّدت عناصر في الآخر، الأخيرة هي اللي بتكسب: [[LS_COLORS="$LS_COLORS:di=1;33:*.log=90"]] بيخلي الفولدرات أصفر وملفات الـ log رمادي في الترمنال ده. وعشان يفضل: [[dircolors -p > ~/.dircolors]] وعدّل الملف، و [[.bashrc]] بتاع أوبونتو بيقراه لوحده لو موجود.

و grep لونه في متغير تاني: [[GREP_COLORS='mt=01;32']] بيخلي الكلمة اللي لقاها أخضر ([[mt]] من matched text). والمتغير القديم [[GREP_COLOR]] (من غير S) بيطلّع تحذير deprecated في grep 3.8 وأحدث (أوبونتو 24.04 فيها 3.11).`,
          example: R`ls --color=auto
ls --color=always | less -R
type ls grep
dircolors -p | grep -E '^(DIR|LINK|EXEC) '
echo "$LS_COLORS" | tr ':' '\n' | head -5
LS_COLORS="$LS_COLORS:di=1;33:*.log=90"
ls --color=auto
echo "error: disk full" | GREP_COLORS='mt=01;32' grep --color=auto error`,
          try: R`في [[~/lab]] اعمل فولدر [[src]] وملف [[app.log]] وسكربت [[run.sh]] عليه [[chmod +x]] وملف [[archive.tar.gz]]، وبص على ألوانهم. بعدين خلّي الفولدرات أصفر وملفات الـ log رمادي، وخلّي التعديل دايم بـ [[~/.dircolors]].`,
          practice: [
            { lvl: 'سريع', t: R`[[ls --color=always /etc | less]]، وبعدين نفس الأمر بـ [[less -R]]. وبعدين [[ls --color=auto /etc | less]].`, done: R`من غير [[-R]] بتشوف رموز زي [[ESC[01;34m]] جنب الأسماء بدل الألوان، ومع [[-R]] الألوان بتظهر. ومع [[--color=auto]] مفيش ألوان ولا رموز خالص، لأن [[ls]] عرف إن الناتج رايح لـ pipe مش لترمنال.`, sol: R`~~~bash
ls --color=always /etc | less
ls --color=always /etc | less -R
ls --color=auto /etc | less
~~~

~~~text اللي بيظهر في less من غير -R (أول السطور)
adduser.conf
ESC[0mESC[01;34malternativesESC[0m
ESC[01;34mapparmor.dESC[0m
ESC[01;34maptESC[0m
~~~

~~~text نفس السطر من جوه الترمنال (الحروف الخام، ^[ هو ESC)
$ ls --color=always /etc | less -R
^[[0m^[[01;34malternatives^[[0m
$ ls --color=auto /etc | less
alternatives
~~~

**ليه كده:** الألوان في الترمنال مش حاجة سحرية: هي حروف تحكم بتبدأ بـ ESC ([[ESC[01;34m]] يعني أزرق غامق، و [[ESC[0m]] رجّع العادي). [[--color=always]] بيبعتها حتى لو الناتج رايح لـ pipe. [[less]] من غير [[-R]] بيعرض الحروف دي كنص («ESC[...]»)، و [[-R]] بيسيبها توصل للترمنال فتبقى ألوان. و [[--color=auto]] (اللي الـ alias بتاع أوبونتو بيستخدمه) بيبص: الناتج رايح لترمنال؟ لو لأ مبيبعتش ألوان خالص، فالـ pipe بيستلم الأسماء نظيفة.

**الغلطة الشائعة:** تلاقي [[ls --color=always]] مش ملوّن جوه [[docker exec]] أو cron. في تجربتنا من غير [[TERM]]: [[ls --color=always /etc | head -2 | cat -v]] طلّع الأسماء من غير ولا ESC، ومع [[TERM=xterm-256color]] طلّع [[alternatives]] وقبلها ESC وكود اللون [01;34m. لما [[LS_COLORS]] مش متعرّف، ls بيبص على [[TERM]] عشان يعرف الترمنال بيدعم ألوان ولا لأ.` },
            { lvl: 'تطبيق', t: R`خلّي ملفات [[.bak]] تظهر أحمر في كل ترمنال: [[dircolors -p > ~/.dircolors]]، ولاقي فيه سطر [[.bak]] (الافتراضي [[00;90]] يعني رمادي) وغيّره لـ [[.bak 01;31]]، وفي [[~/.bashrc]] [[eval "$(dircolors -b ~/.dircolors)"]].`, done: R`[[echo "$LS_COLORS" | tr ':' '\n' | grep bak]] بيطبع سطر واحد [[*.bak=01;31]] (لو زوّدت سطر جديد بدل ما تعدّل القديم هتلاقي الاتنين، والأخير هو اللي بيكسب)، و [[touch x.bak; ls]] في ترمنال جديد بيطلّع [[x.bak]] أحمر غامق.`, sol: R`~~~bash
dircolors -p > ~/.dircolors
grep -n '^\.bak' ~/.dircolors
sed -i 's/^\.bak .*/.bak 01;31/' ~/.dircolors
echo 'eval "$(dircolors -b ~/.dircolors)"' >> ~/.bashrc
~~~

~~~text الناتج
$ dircolors -p > ~/.dircolors; grep -n "^\.bak" ~/.dircolors
216:.bak 00;90
$ sed -i 's/^\.bak .*/.bak 01;31/' ~/.dircolors; grep -n '^\.bak' ~/.dircolors
216:.bak 01;31
$ eval "$(dircolors -b ~/.dircolors)"; echo "$LS_COLORS" | tr ":" "\n" | grep bak
*.bak=01;31
$ touch x.bak y.txt; ls --color=always | cat -v
^[[0m^[[01;31mx.bak^[[0m
y.txt
~~~

~~~text لو زوّدت سطر جديد بدل ما تعدّل القديم
$ echo ".bak 01;32" >> ~/.dircolors; eval "$(dircolors -b ~/.dircolors)"; echo "$LS_COLORS" | tr ":" "\n" | grep bak; ls --color=always x.bak | cat -v
*.bak=01;31
*.bak=01;32
^[[0m^[[01;32mx.bak^[[0m
~~~

**ليه كده:** [[dircolors -p]] بيطبع الإعدادات الافتراضية كاملة (٢٣٦ سطر) كملف تقدر تعدّله: كل سطر امتداد وجنبه كود اللون ([[00;90]] رمادي، و [[01;31]] أحمر غامق). [[dircolors -b FILE]] بيحوّل الملف لأمر شل بيعمل [[LS_COLORS]] ويصدّره، و [[eval]] بينفّذ الأمر ده، فبيتحط في [[.bashrc]] عشان يحصل في كل ترمنال. و [[tr ':' '\n']] بيفرد [[LS_COLORS]] (اللي هو سطر واحد طويل مفصول بـ [[:]]) عشان grep يلاقي سطر [[*.bak]]. ولما الامتداد اتكرر، الأخير (الأخضر) هو اللي ls استخدمه.

**الغلطة الشائعة:** تجرّب [[dircolors -b]] في مكان [[TERM]] فيه فاضي أو ترمنال مش معروف: الملف فيه سطور [[TERM ...]] بتحدد الترمنالات اللي تتلوّن، و [[TERM= dircolors -b ~/.dircolors]] طلّع [[LS_COLORS='';]] بس، يعني كل الألوان راحت.` },
            { lvl: 'تحدي', t: R`سكربت [[status.sh]] بيطبع [[ERROR]] بالأحمر **بس** لو الناتج رايح لترمنال ([[test -t 1]]) ومفيش متغير [[NO_COLOR]]، زي ما [[ls --color=auto]] بيعمل.`, done: R`[[./status.sh]] في الترمنال ملوّن. [[./status.sh | grep -c $'\e']] بيطبع 0 (مفيش ولا رمز ESC لما بيروح لـ pipe أو ملف). و [[NO_COLOR=1 ./status.sh]] من غير ألوان حتى في الترمنال.`, sol: R`~~~bash status.sh
#!/usr/bin/env bash
# status.sh: ERROR بالأحمر بس لو الناتج رايح لترمنال ومفيش NO_COLOR
if [[ -t 1 && -z $__{NO_COLOR-} ]]; then
  red=$'\e[1;31m' green=$'\e[32m' reset=$'\e[0m'
else
  red='' green='' reset=''
fi
echo "$__{green}OK$__{reset}    web: 200"
echo "$__{red}ERROR$__{reset} db: connection refused"
~~~

~~~text الناتج
$ ./status.sh | grep -c $'\e'
0
$ ./status.sh > out.txt; grep -c $'\e' out.txt
0
~~~

~~~text في الترمنال (الحروف الخام، ^[ هو ESC)
$ ./status.sh
^[[32mOK^[[0m    web: 200
^[[1;31mERROR^[[0m db: connection refused
$ NO_COLOR=1 ./status.sh
OK    web: 200
ERROR db: connection refused
~~~

**ليه كده:** [[test -t 1]] (أو «[[ -t 1 ]]» جوه [[if]]) بيسأل: الـ file descriptor 1 (stdout) متوصّل بترمنال؟ في الترمنال آه، ومع [[|]] أو [[>]] لأ. [[$'\e[1;31m']] بيعمل حرف ESC حقيقي (الـ quoting ده بيفك [[\e]]). و [[$__{NO_COLOR-}]] بيقرا المتغير من غير غلط لو مش موجود، و [[NO_COLOR]] عُرف متفق عليه بين برامج كتير: أي قيمة فيه معناها «مش عايز ألوان». ولما الألوان مقفولة المتغيرات بتبقى فاضية، فنفس سطور [[echo]] بتشتغل في الحالتين.

**الغلطة الشائعة:** تلوّن دايمًا: [[./status.sh | grep ERROR]] هيشتغل، بس [[grep -c '^ERROR']] هيطلع 0 لأن السطر بيبدأ بـ ESC مش بـ E، واللوج اللي بيتكتب في ملف هيبقى مليان ESC وأكواد زي [1;31m.` },
          ],
          mac: ["diff", R`[[ls]] بتاع الماك بيلوّن بـ [[ls -G]] (أو [[export CLICOLOR=1]] في [[~/.zshrc]])، وألوانه في متغير اسمه [[LSCOLORS]] بصيغة حروف مختلفة، ومفيش [[dircolors]]. لو عايز نفس سلوك لينكس: [[brew install coreutils]] و [[gls --color=auto]]. و [[grep --color=auto]] شغال زي ما هو.`],
          deep: {
            why: R`الألوان بتخليك تفرق الفولدر من الملف من السكربت من غير ما تقرا الصلاحيات، والكلمة اللي grep لقاها بتبان وسط سطر طويل. ولما تعرف هي جاية منين، هتفهم ليه الألوان بتختفي ساعات (في pipe أو سكربت)، وليه سيرفر شكله مختلف عن جهازك.`,
            how: R`الألوان أكواد Escape بتتطبع قبل الاسم وبعده، والترمنال بيفهمها ومبيعرضهاش (نفس أكواد درس PS1). و [[ls]] و [[grep]] مبيطلّعوهاش غير لو طلبتها بـ [[--color]].

ليه [[auto]] مش [[always]]؟ لأن الناتج ساعات بيروح لبرنامج تاني مش لعينك: [[ls | wc -l]]، أو سكربت بيقرا ناتج grep. لو الأكواد اتبعتت هناك هتبقى حروف زيادة في النص وتبوّظ المقارنة. فـ [[auto]] بيسأل «الناتج رايح لترمنال؟» (نفس فكرة [[-t]] في درس «log() والألوان»)، ويلوّن بس لو أيوه.

و [[ls]] بيقرا [[LS_COLORS]] كل مرة بيشتغل، والمتغير ده بيتعمل في [[.bashrc]]: من [[~/.dircolors]] لو موجود، وإلا من القاعدة الافتراضية اللي جوه [[dircolors]] نفسه. عشان كده الألوان مبتظهرش في شيل مش تفاعلي زي السكربتات أو cron: لا الـ alias ولا [[LS_COLORS]] موجودين هناك.

والترتيب: نوع الملف الأول (فولدر، link، ملف عليه x)، وبعدين الامتداد. عشان كده [[run.sh]] أخضر عشان عليه x، ولو شلت الـ x بيرجع من غير لون.`,
            when: R`لما لون مش واضح على خلفية الترمنال بتاعك (الأزرق الغامق على خلفية سودا مثلًا). لما تبعت ناتج [[ls]] أو [[grep]] لـ [[less]] وعايز الألوان تفضل: [[--color=always | less -R]]. ولما تلاقي سيرفر من غير ألوان: غالبًا [[.bashrc]] بتاعه مفيهوش الـ aliases، فضيفها.`,
            mistakes: R`[[--color=always]] جوه alias، فكل ناتج رايح لملف أو لسكربت يتملي أكواد. وتعديل [[LS_COLORS]] من غير [[$LS_COLORS:]] في الأول، فتمسح كل الألوان التانية. وإنك تفتكر الامتداد هو اللي بيخلي الملف أخضر؛ الأخضر معناه عليه صلاحية تشغيل. وإنك تعتمد على الألوان في سكربت: استخدم [[-d]] و [[-x]] جوه [[if]] بدلها.`
          },
          teach: R`## الألوان أكواد بتتطبع جنب الأسامي، و [[--color]] بيقرر تتطبع ولا لأ

اتشغّل على أوبونتو 24.04 جوه Docker في bash تفاعلي، في فولدر فيه فولدر [[src]]، وملفات [[app.log]] و [[archive.tar.gz]] و [[run.sh]] (عليه [[chmod +x]])، و link اسمه [[link]]. عشان نشوف الأكواد نفسها بنعدّي الناتج على [[cat -v]]، اللي بيكتب حرف Escape كـ [[^[]].

> ملحوظة من التجربة: أول مرة الـ container كان من غير متغير [[TERM]]، فـ [[dircolors]] طلّع [[LS_COLORS='']] ومفيش ألوان خالص. dircolors بيلوّن بس لو [[TERM]] نوع ترمنال معروف. أي ترمنال حقيقي بيظبطه لوحده.

---

## ١. [[ls --color=auto]]

[[--color]] ليه ٣ قيم: [[auto]] لوّن لو الناتج رايح لترمنال، و [[always]] دايمًا، و [[never]] أبدًا. جربنا auto وهو رايح لـ pipe:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04، bash -i كيوزر ali عشان يقرا .bashrc، و TERM=xterm-256color)
ali@lab:~/lc$ echo "TERM=$TERM"; ls -l
TERM=xterm-256color
total 8
-rw-rw-r-- 1 ali ali    0 Dec 24 05:27 app.log
-rw-rw-r-- 1 ali ali    0 Dec 24 05:27 archive.tar.gz
lrwxrwxrwx 1 ali ali    3 Dec 24 05:27 link -> src
-rwxrwxr-x 1 ali ali   18 Dec 24 05:27 run.sh
drwxrwxr-x 2 ali ali 4096 Dec 24 05:27 src
ali@lab:~/lc$ echo "TERM=$TERM"; ls -l
TERM=xterm-256color
total 8
-rw-rw-r-- 1 ali ali    0 Dec 24 05:27 app.log
-rw-rw-r-- 1 ali ali    0 Dec 24 05:27 archive.tar.gz
lrwxrwxrwx 1 ali ali    3 Dec 24 05:27 link -> src
-rwxrwxr-x 1 ali ali   18 Dec 24 05:27 run.sh
drwxrwxr-x 2 ali ali 4096 Dec 24 05:27 src
~~~

من غير أكواد: [[auto]] شاف إن الناتج رايح لبرنامج تاني مش لعينك، فمطبعهاش.

## ٢. [[ls --color=always | less -R]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/lc$ ls --color=always | cat -v
app.log
^[[0m^[[01;31marchive.tar.gz^[[0m
^[[01;36mlink^[[0m
^[[01;32mrun.sh^[[0m
^[[01;34msrc^[[0m
~~~

دلوقتي الأكواد ظاهرة. نقرا واحد: [[^[]] = Escape، وبعده [[[01;34m]]: [[01]] bold، و [[34]] أزرق. وبعد الاسم [[[0m]] رجّع العادي. فـ:

| الملف | الكود | اللون | ليه |
|---|---|---|---|
| [[src]] | [[01;34]] | أزرق bold | فولدر |
| [[link]] | [[01;36]] | سماوي bold | symbolic link |
| [[run.sh]] | [[01;32]] | أخضر bold | عليه x |
| [[archive.tar.gz]] | [[01;31]] | أحمر bold | امتداد أرشيف |
| [[app.log]] | مفيش | عادي | مفيش قاعدة لـ .log |

و [[less -R]] (raw) بيعدّي الأكواد للترمنال فتشوف ألوان، بدل ما يطبعها [[ESC[01;34m]].

---

## ٣. [[type ls grep]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/lc$ type ls grep
ls is aliased to $__btls --color=auto'
grep is aliased to $__btgrep --color=auto'
~~~

ده سر الألوان من غير ما تكتب حاجة: [[.bashrc]] بتاع أوبونتو عامل الـ aliases دي.

---

## ٤. [[dircolors -p | grep -E '^(DIR|LINK|EXEC) ']]

[[dircolors -p]] (print) بيطبع القاعدة الافتراضية: 236 سطر. و grep بيسيب ٣: [[-E]] regex، و [[^]] أول السطر، و [[(DIR|LINK|EXEC)]] واحدة من التلاتة، والمسافة بعدها عشان [[DIR]] متطابقش [[DIRS]] مثلًا:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/lc$ dircolors -p | grep -E '^(DIR|LINK|EXEC) '
DIR 01;34 # directory
LINK 01;36 # symbolic link. (If you set this to 'target' instead of a
EXEC 01;32
ali@lab:~/lc$ dircolors -p | wc -l
236
~~~

نفس الأكواد اللي شفناها فوق.

---

## ٥. [[echo "$LS_COLORS" | tr ':' '\n' | head -5]]

[[LS_COLORS]] نفسه سطر واحد طويل. [[tr ':' '\n']] (translate) بيبدّل كل [[:]] بسطر جديد:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/lc$ echo "$LS_COLORS" | tr ':' '\n' | head -5
rs=0
di=01;34
ln=01;36
mh=00
pi=40;33
~~~

نفس القاعدة بأسامي قصيرة: [[di]] directory، و [[ln]] link، و [[pi]] pipe ([[40;33]] أصفر على خلفية سودا). ومين عمله؟ [[.bashrc]] بيشغّل [[eval "$(dircolors -b)"]]:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ cut -c1-60 قص السطر الطويل)
ali@lab:~/lc$ grep -n dircolors ~/.bashrc | head -3
76:if [ -x /usr/bin/dircolors ]; then
77:    test -r ~/.dircolors && eval "$(dircolors -b ~/.dircolors)" || eval "$(dircolors -b)"
ali@lab:~/lc$ dircolors -b | cut -c1-60
LS_COLORS='rs=0:di=01;34:ln=01;36:mh=00:pi=40;33:so=01;35:do
export LS_COLORS
ali@lab:~/lc$ env -u TERM dircolors -b | head -1
LS_COLORS='';
~~~

[[-b]] (bourne shell) بيطبع أوامر bash جاهزة، و [[eval]] بينفّذها.

---

## ٦. [[LS_COLORS="$LS_COLORS:di=1;33:*.log=90"]]

[[$LS_COLORS]] القديم كله، وبعده [[:]] وقاعدتين جداد. ولو نفس النوع متكرر، الأخيرة بتكسب. [[1;33]] أصفر bold، و [[*.log]] أي اسم آخره .log، و [[90]] رمادي.

## ٧. [[ls --color=auto]] تاني

(بـ always عشان cat -v):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/lc$ LS_COLORS="$LS_COLORS:di=1;33:*.log=90"
ali@lab:~/lc$ ls --color=always | cat -v
^[[0m^[[90mapp.log^[[0m
^[[01;31marchive.tar.gz^[[0m
^[[01;36mlink^[[0m
^[[01;32mrun.sh^[[0m
^[[1;33msrc^[[0m
~~~

[[src]] بقى [[1;33]] و [[app.log]] بقى [[90]].

---

## ٨. [[echo "error: disk full" | GREP_COLORS='mt=01;32' grep --color=auto error]]

[[GREP_COLORS='mt=01;32']] قبل grep في نفس السطر = متغير للأمر ده بس (درس export). و [[mt]] (matched text) لون الكلمة اللي لقاها:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ always بدل auto عشان الناتج رايح لـ cat -v)
ali@lab:~/lc$ echo "error: disk full" | grep --color=always error | cat -v
^[[01;31m^[[Kerror^[[m^[[K: disk full
ali@lab:~/lc$ echo "error: disk full" | GREP_COLORS='mt=01;32' grep --color=always error | cat -v
^[[01;32m^[[Kerror^[[m^[[K: disk full
~~~

[[31]] أحمر بقى [[32]] أخضر. ([[[K]] بعد Escape كود «امسح لآخر السطر»، grep بيحطه عشان الخلفية متبوظش.) والمتغير القديم:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/lc$ echo "error: disk full" | GREP_COLOR='01;32' grep --color=always error | cat -v
grep: warning: GREP_COLOR='01;32' is deprecated; use GREP_COLORS='mt=01;32'
^[[01;32m^[[Kerror^[[m^[[K: disk full
ali@lab:~/lc$ grep --version | head -1
grep (GNU grep) 3.11
~~~

ده grep 3.11 (آخر سطر). لسه بيشتغل (الكلمة طلعت خضرا)، بس بالتحذير ده، فاستخدم [[GREP_COLORS]].

---

### الأخضر مش عشان [[.sh]]

بعد [[chmod -x run.sh]]، [[ls --color=always run.sh | cat -v]] طبع [[run.sh]] من غير أي كود. اللون جاي من صلاحية التشغيل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/lc$ chmod -x run.sh; ls --color=always run.sh | cat -v
run.sh
~~~

> على الماك: [[ls -G]] و [[CLICOLOR=1]] ومتغير اسمه [[LSCOLORS]] بشكل تاني، ومفيش dircolors (من الـ docs). وعلى ويندوز PowerShell 7.2+ بيلوّن [[Get-ChildItem]] لوحده، والألوان في [[$PSStyle.FileInfo]] (جربناها في PowerShell 7.7.1: [[$PSStyle.FileInfo.Directory]] طلع [[ESC[44;1m]]).

## الخلاصة

[[--color=auto]] (من الـ alias) بيلوّن للشاشة بس، والألوان جاية من [[LS_COLORS]] اللي dircolors بيعمله. تعدّل بـ [[$LS_COLORS:]] في الأول، وتخليه دايم بـ [[~/.dircolors]].`,
          lines: [
            R`لوّن لو الناتج رايح للشاشة (ودي اللي الـ alias بيعملها).`,
            R`لوّن حتى في الـ pipe، و [[less -R]] يعرض الألوان مش أكوادها.`,
            R`اتأكد إن ls و grep عليهم alias فيه [[--color=auto]].`,
            R`اطبع قاعدة الألوان، وسيب سطور الفولدر والـ link والملف اللي بيتشغّل بس ([[-E]] regex، و [[^]] أول السطر، و [[|]] أو).`,
            R`أول ٥ عناصر في [[LS_COLORS]]، كل عنصر في سطر.`,
            R`زوّد قاعدتين في الآخر: الفولدرات أصفر bold، و .log رمادي.`,
            R`نفس ls، وشوف الألوان الجديدة.`,
            R`لوّن الكلمة اللي grep لقاها أخضر بدل أحمر، للأمر ده بس.`
          ],
          sol: R`[[ls --color=auto]] في الترمنال: [[src]] أزرق bold، و [[run.sh]] أخضر (عشان عليه x، مش عشان امتداده .sh)، و [[archive.tar.gz]] أحمر، و [[app.log]] من غير لون لأن مفيش قاعدة لـ .log في الافتراضي. ولو عملت [[ls --color=auto | cat -v]] مش هتلاقي أكواد، لأن الناتج رايح لـ pipe؛ ومع [[--color=always]] هتلاقي قبل [[src]] حاجة زي [[01;34m]]، وده كود اللون.

بعد الكود اللي تحت: [[src]] بقى أصفر bold و [[app.log]] رمادي، و [[echo "$LS_COLORS" | tr ':' '\n' | grep -E '^(di|\*\.log)=']] بيطبع [[di=01;33]] و [[*.log=00;90]]. لو مفيش تغيير، اتأكد إن [[ls]] عليه [[--color=auto]] ([[type ls]])، وإن [[.bashrc]] بتاعك فيه سطر [[dircolors]] (بيبقى فيه على أوبونتو، بس ممكن يكون اتمسح).`,
          solCode: R`mkdir -p ~/lab/colors/src && cd ~/lab/colors
touch app.log archive.tar.gz run.sh && chmod +x run.sh
ls --color=always | cat -v
dircolors -p > ~/.dircolors
sed -i 's/^DIR 01;34/DIR 01;33/' ~/.dircolors
echo '.log 00;90' >> ~/.dircolors
source ~/.bashrc
ls`,
          ref: [
            { t: R`GNU Coreutils: ls General output formatting (--color)`, url: "https://www.gnu.org/software/coreutils/manual/html_node/General-output-formatting.html" },
            { t: R`GNU Coreutils: dircolors invocation`, url: "https://www.gnu.org/software/coreutils/manual/html_node/dircolors-invocation.html" },
            { t: R`GNU grep: Environment Variables (GREP_COLORS)`, url: "https://www.gnu.org/software/grep/manual/html_node/Environment-Variables.html" },
            { t: R`NO_COLOR`, url: "https://no-color.org/" },
          ],
          pre: [
            "bash/ls",
            "bash/less",
          ],
        },
        {
          cmd: "starship",
          title: "prompt جاهز بأيقونات",
          desc: R`[[starship]] برنامج بيرسم الـ prompt بدل [[PS1]] اللي بتكتبه بإيدك: الفولدر، والـ branch وحالة git، ونسخة المشروع و Node أو Python لو انت جوه مشروع، والأمر خد قد إيه لو طوّل، من غير ولا كود لون. ونفس البرنامج ونفس ملف الإعدادات بيشتغلوا في bash و zsh و PowerShell، فالـ prompt بيبقى شبه بعضه على لينكس والماك وويندوز.

التسطيب على لينكس بالسكربت الرسمي: [[curl -sS https://starship.rs/install.sh | sh]]. [[-s]] من غير شريط تقدّم، و [[-S]] اطبع الـ error لو حصل، و [[| sh]] شغّل السكربت اللي اتحمّل. السكربت بيسألك [[[y/N]]] قبل ما يحط البرنامج في [[/usr/local/bin]]، وبيطلب sudo لو محتاج. على أوبونتو 22.04 و 24.04 starship مش في apt، فده الطريق؛ وعلى 26.04 فيه [[sudo apt install starship]] بس نسخته أقدم من آخر إصدار. وعلى الماك [[brew install starship]]، وعلى ويندوز [[winget install --id Starship.Starship]].

بعدها [[eval "$(starship init bash)"]] في آخر [[~/.bashrc]]: [[starship init bash]] بيطبع كود bash بيخلي الشيل ينادي starship كل ما يحتاج يرسم prompt، و [[eval]] بينفّذ الكود ده. وفي zsh نفس السطر بـ [[zsh]] في [[~/.zshrc]]، وفي PowerShell [[Invoke-Expression (&starship init powershell)]] في الملف اللي [[$PROFILE]] بيشاور عليه.

الإعدادات كلها في ملف واحد [[~/.config/starship.toml]] بصيغة TOML: [[[اسم_الجزء]]] وتحته [[مفتاح = قيمة]]. و [[starship preset --list]] بيعرض الأشكال الجاهزة، و [[starship preset اسمه -o ~/.config/starship.toml]] بيكتب واحد منهم في الملف ([[-o]] من output). والشكل الافتراضي ومعظم الـ presets فيهم أيقونات محتاجة خط Nerd Font في الترمنال، وإلا هتظهر مربعات أو علامات استفهام (شوف درس «Nerd Font» في تاب «اختصارات النظام»). ولو مش عايز تغيّر الخط، preset [[plain-text-symbols]] أو [[no-nerd-font]] بيستخدموا حروف عادية.`,
          example: R`curl -sS https://starship.rs/install.sh | sh
starship --version
echo 'eval "$(starship init bash)"' >> ~/.bashrc
source ~/.bashrc
starship preset --list
mkdir -p ~/.config
starship preset plain-text-symbols -o ~/.config/starship.toml`,
          try: R`سطّبه وادخل فولدر فيه git repo و [[package.json]] وبص على الـ prompt. شغّل [[sleep 3]] واتفرج على السطر اللي بعده، وبعدين [[false]]. وبعدين اكتب ملف إعدادات بنفسك: من غير السطر الفاضي اللي قبل الـ prompt، ورمز الـ branch كلمة [[git]]، ومن غير نسخة Node.`,
          practice: [
            { lvl: 'سريع', t: R`بعد التسطيب، في فولدر git repo: [[starship explain]].`, done: R`بيطبع [[Here's a breakdown of your prompt:]] وتحته كل جزء ظاهر في الـ prompt دلوقتي (الفولدر، والـ branch، والـ character [[❯]]) وجنب كل واحد شرحه في سطر. ولو الـ prompt بطيء، [[starship timings]] بيقولك كل جزء أخد قد إيه.`, sol: R`~~~bash
cd ~/lab/st0/repo      # git repo فيه commit واحد
starship explain
~~~

~~~text الناتج (starship 1.28.1 جوه container، والألوان باينة كأكواد)
 Here's a breakdown of your prompt:
 [1;36mrepo[0m         -  The current working directory
 on [1;35m main[0m    -  The active branch of the current Git repo
 [1;2;31m⬢ [Docker][0m   -  The container indicator, if inside a container.
 [1;32m❯[0m            -  A character (usually an arrow) beside where the text is entered in your terminal
~~~

**ليه كده:** starship بيبني الـ prompt من modules، كل واحد بيظهر بس لو ليه معنى في الفولدر ده: [[directory]] دايمًا، و [[git_branch]] عشان احنا جوه repo، و [[container]] عشان التجربة جوه Docker (على جهازك مش هيظهر)، و [[character]] السهم. [[starship explain]] بيطبع الأجزاء الظاهرة **دلوقتي** وجنب كل واحد بيعمل إيه. والأرقام زي 1;36m أكواد الألوان، باينة هنا لأن الناتج اتنسخ لملف؛ في الترمنال بتبقى ألوان.

**الغلطة الشائعة:** تدوّر على module في [[explain]] ومتلاقيهوش فتفتكر الإعداد بايظ: بيظهر بس لو شرطه متحقق (مثلًا [[nodejs]] مش هيظهر غير في فولدر فيه [[package.json]]).` },
            { lvl: 'تطبيق', t: R`في [[~/.config/starship.toml]]: [[add_newline = false]]، وتحت قسم [[cmd_duration]] سطر [[min_time = 500]]. وبعدين [[sleep 1]] وبص على السطر اللي بعده.`, done: R`مفيش سطر فاضي قبل الـ prompt، وبعد [[sleep 1]] الـ prompt فيه [[took 1s]] (أي أمر أطول من نص ثانية بيظهر وقته). وتقدر تشوف نفس الكلام من غير ما تستنى: [[starship prompt --cmd-duration 1500]] فيه [[took 1s]].`, sol: R`~~~toml ~/.config/starship.toml
add_newline = false

[cmd_duration]
min_time = 500
~~~

~~~text الناتج (الألوان متشالة)
$ starship prompt --cmd-duration 1500
~/lab/st1 took 1s
⬢ [Docker] ❯
$ starship prompt --cmd-duration 300
~/lab/st1
⬢ [Docker] ❯
~~~

~~~text في الترمنال بعد eval "$(starship init bash)"
~/lab/st1
⬢ [Docker] ❯ sleep 1
~/lab/st1 took 1s
⬢ [Docker] ❯ true
~/lab/st1
⬢ [Docker] ❯
~~~

**ليه كده:** [[add_newline = false]] بيشيل السطر الفاضي اللي starship بيحطه قبل كل prompt. قسم «[cmd_duration]» هو إعدادات module وقت الأمر، و [[min_time]] بالملّي ثانية: أي أمر أطول من 500ms بيظهر وقته. [[sleep 1]] أخد ثانية فظهر [[took 1s]]، و [[true]] بعدها خلص على طول فاختفى. و [[starship prompt --cmd-duration 1500]] بيطبع الـ prompt كأن آخر أمر أخد 1500ms، فبتجرّب الإعداد من غير ما تستنى (و 300 أقل من الحد فمظهرش).

**الغلطة الشائعة:** تكتب [[min_time = 500]] فوق خالص من غير «[cmd_duration]»: كده بقى إعداد عام starship مبيعرفوش، ومش هيتطبّق على الـ module.` },
            { lvl: 'تحدي', t: R`module بتاعك: قسم اسمه [[custom.envfile]] فيه [[when = "test -f .env"]] و [[format = "[.env](red) "]]، عشان تفتكر إن فيه أسرار في الفولدر ده قبل ما تعمل [[git add .]].`, done: R`في فولدر فيه [[.env]] الـ prompt فيه [[.env]] بالأحمر، وفي فولدر من غيره مش ظاهر. [[starship prompt]] في الفولدرين بيأكد ده، و [[starship explain]] بيعرض الـ module بتاعك في اللستة وجنبه [[<custom config>]].`, sol: R`~~~toml ~/.config/starship.toml (زيادة)
[custom.envfile]
when = "test -f .env"
format = "[.env](red) "
~~~

~~~text الناتج (<c> مكان كود لون)
$ cd with && starship prompt | cat -v | sed "s/\^\[\[[0-9;]*m/<c>/g"
<c>lab/st2/with<c> <c>.env<c>
...
$ cd without && starship prompt | cat -v | sed "s/\^\[\[[0-9;]*m/<c>/g"
<c>lab/st2/without<c>
...
$ cd with && starship explain | grep -A1 -i env
 [31m.env[0m            -  <custom config>
~~~

**ليه كده:** أي قسم اسمه [[custom.NAME]] بيعمل module جديد. [[when]] أمر شل بيتشغّل في الفولدر الحالي، ولو رجع 0 الـ module بيظهر. [[test -f .env]] بيرجع 0 بس لو الملف موجود. و [[format]] بيقول يظهر إزاي: «[.env](red)» يعني النص [[.env]] بالأحمر (الكود 31m في الناتج). في [[with]] ظهر، وفي [[without]] لأ، و [[explain]] كتب جنبه [[<custom config>]] لأنه module انت عامله.

**الغلطة الشائعة:** تحط أمر تقيل في [[when]] (زي [[git status]] على repo كبير): بيتشغّل مع كل prompt، فالترمنال يبقى بطيء. خلّيه حاجة سريعة زي [[test -f]]، ولو بطيء [[starship timings]] بيوريك مين السبب.` },
          ],
          mac: ["both", R`[[brew install starship]]، والسطر في [[~/.zshrc]]: [[eval "$(starship init zsh)"]]. وملف [[starship.toml]] نفسه تنسخه زي ما هو بين الماك ولينكس وويندوز.`],
          deep: {
            why: R`[[PS1]] بإيدك محتاج أكواد ألوان وفانكشنز، وكل معلومة بتزوّدها (نسخة Node، حالة git، وقت الأمر) بتخليه أصعب في القراية والصيانة. starship بيديك ده كله جاهز، بملف إعدادات واحد بتنقله على أي جهاز وأي شيل، فمتعيدش نفس الشغل في bash على السيرفر و zsh على الماك و PowerShell على ويندوز.`,
            how: R`[[starship init bash]] مبيغيّرش حاجة لوحده، هو بيطبع شوية كود bash. لما تعمله [[eval]]، الكود ده بيخلي bash قبل كل prompt يشغّل [[starship prompt]] ويبعتله exit code آخر أمر ومدته، ويحط اللي رجع في [[PS1]].

starship برنامج واحد مكتوب بـ Rust، بيبص في الفولدر اللي انت فيه: فيه [[.git]]؟ يقرا الـ branch والحالة. فيه [[package.json]]؟ يقرا نسخة المشروع ويسأل [[node --version]]. كل جزء من دول اسمه module، وليه قسم في [[starship.toml]] باسمه زي [[[git_branch]]] و [[[nodejs]]] تغيّر فيه الرمز واللون، أو تقفله بـ [[disabled = true]].

والأوامر اللي بيشغّلها ليها حد وقت اسمه [[command_timeout]]، افتراضيًا 500 مللي ثانية، فلو برنامج بطيء starship بيسيبه ويكمّل بدل ما يعلّق الـ prompt. و [[STARSHIP_CONFIG]] متغير بيخليك تحط ملف الإعدادات في مكان تاني.

والأيقونات زي رمز الـ branch مش emoji: دي حروف في منطقة خاصة جوه خطوط Nerd Font، والخط العادي ملوش شكل ليها فبيرسم مربع.`,
            when: R`لو عايز prompt مفيد من غير ما تكتب [[PS1]] وتصونه، أو بتشتغل على أكتر من جهاز وشيل وعايز نفس الشكل في كله. على سيرفر بتدخله بـ ssh كل فين وفين، [[PS1]] بسيط من درس PS1 كفاية ومش محتاج تسطّب حاجة.`,
            mistakes: R`سطر [[eval]] قبل حاجة في [[.bashrc]] بتغيّر [[PS1]] بعده، فتلغيه؛ خليه آخر سطر. ومربعات مكان الأيقونات لأن خط الترمنال مش Nerd Font، والخط بيتغيّر من إعدادات الترمنال نفسه (و VS Code ليه إعداد خط منفصل للترمنال). و [[starship preset ... -o ~/.config/starship.toml]] قبل ما فولدر [[~/.config]] يتعمل. و [[curl ... | sh]] من أي مصدر والسلام: هنا ده الموقع الرسمي، بس متعملهاش مع سكربت متعرفش جاي منين.`
          },
          teach: R`## starship برنامج بيرسم الـ prompt، و bash بينادي عليه قبل كل سطر

اتشغّل على أوبونتو 24.04 جوه Docker كيوزر [[ali]] (عنده sudo)، وطلعت نسخة starship 1.28.1. ولأن الـ prompt بيظهر على الشاشة، طبعناه بـ [[starship prompt]] (نفس الأمر اللي bash بينادي عليه) وشلنا أكواد الألوان.

---

## ١. [[curl -sS https://starship.rs/install.sh | sh]]

- [[curl]] نزّل الملف من الرابط (درس curl).
- [[-s]] silent: من غير شريط تقدّم.
- [[-S]] show error: بس لو حصل error اطبعه.
- [[|]] وبعده [[sh]]: ابعت السكربت اللي نزل لـ [[sh]] يشغّله على طول من غير ما يتحفظ.

السكربت بيعرف نظامك ويسألك قبل ما يكتب حاجة:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 كيوزر ali عنده sudo؛ السكربت اشتغل جوه script عشان يلاقي ترمنال يسأل فيه، وجاوبنا y. مختصر: بعدها بيطبع سطر التشغيل لكل شيل)
ali@lab:~$ curl -sS https://starship.rs/install.sh | sh

  Configuration
> Bin directory: /usr/local/bin
> Platform:      unknown-linux-musl
> Arch:          x86_64

> Tarball URL: https://github.com/starship/starship/releases/latest/download/starship-x86_64-unknown-linux-musl.tar.gz
? Install Starship latest to /usr/local/bin? [y/N] ! Escalated permissions are required to install to /usr/local/bin
> Installing Starship as root, please wait…
✓ Starship latest installed

> Please follow the steps for your shell to complete the installation:
~~~

[[y]] وبيستخدم sudo لأن [[/usr/local/bin]] ملك root (اليوزر هنا عنده sudo من غير باسورد، فمسألش). ومن غير ترمنال يرد، زي سكربت:

~~~text اتشغّل فعلًا: تشغيلة تانية (container جديد كـ root، من غير ترمنال)
root@lab:~# curl -sS https://starship.rs/install.sh | sh; echo "exit=$?"
...
? Install Starship latest to /usr/local/bin? [y/N] sh: 275: cannot open /dev/tty: No such device or address
x Error reading from prompt (please re-run with the '--yes' option)
exit=1
~~~

[[sh -s -- -y]] بيجاوب yes لوحده.

---

## ٢. [[starship --version]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ starship --version
starship 1.28.1
tag:v1.28.1
commit_hash:0403b33
build_time:2026-12-19 17:30:44 +00:00
build_env:rustc 1.100.1 (20ddd0171 2026-11-25),
~~~

أول سطر هو اللي يهمك.

---

## ٣. [[echo 'eval "$(starship init bash)"' >> ~/.bashrc]]

الـ single quotes بره بتخلي السطر يتكتب **زي ما هو** في الملف من غير ما الشيل ينفّذ [[$( )]] دلوقتي:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ echo 'eval "$(starship init bash)"' >> ~/.bashrc
ali@lab:~$ tail -1 ~/.bashrc
eval "$(starship init bash)"
~~~

وكل ترمنال جديد هيعمل كده:

1. [[starship init bash]] بيطبع كود bash. جربناه لوحده:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ starship init bash; echo
eval -- "$(/usr/local/bin/starship init bash --print-full-init)"
~~~

2. [[$( )]] بتحط النص ده مكانها، و [[eval]] بينفّذه كأنك كتبته. وده بدوره بيجيب الكود الكامل (فانكشنز بتخلي bash قبل كل prompt يشغّل [[starship prompt]] ويحط ناتجه في [[PS1]]).

---

## ٤. [[source ~/.bashrc]]

نفّذ الملف دلوقتي، فالـ prompt يتغير من غير ما تفتح ترمنال جديد (درس alias).

جوه فولدر [[shop]] فيه git على branch [[feature/login]] و [[package.json]] نسخته 1.2.0، الشكل الافتراضي طلّع:

~~~text اتشغّل فعلًا (نفس التشغيلة: فولدر shop فيه git على feature/login و package.json لسه من غير add)
ali@lab:~/star-lab/shop$ node --version; git status --short
v18.19.1
?? package.json
ali@lab:~/star-lab/shop$ starship prompt | sed -E 's/\x1b\[[0-9;]*m//g'; echo

shop on  feature/login [?] is 📦 v1.2.0 via  v18.19.1 
⬢ [Docker] ❯ 
~~~

| الحتة | منين |
|---|---|
| السطر الفاضي فوق | [[add_newline]] افتراضيًا true |
| [[shop]] | module [[directory]]: الفولدر (جوه repo بيبدأ من اسم الـ repo) |
| أيقونة و [[feature/login]] | [[git_branch]]. الأيقونة حرف Nerd Font |
| [[[?]]] | [[git_status]]: فيه ملف untracked (هنا [[package.json]] لسه من غير add) |
| [[📦 v1.2.0]] | [[package]]: النسخة من [[package.json]] |
| أيقونة و [[v18.19.1]] | [[nodejs]]: ناتج [[node --version]] |
| [[⬢ [Docker]]] | [[container]]: ظهر لأننا جوه container، على جهازك مش هيظهر |
| [[❯]] | [[character]]: أخضر، أو أحمر لو آخر أمر فشل |

وبعد أمر خد 3 ثواني وفشل (starship بياخدهم من bash: [[--status=1 --cmd-duration=3000]]):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/star-lab/shop$ starship prompt --status=1 --cmd-duration=3000 | sed -E 's/\x1b\[[0-9;]*m//g'; echo

shop on  feature/login [?] is 📦 v1.2.0 via  v18.19.1 took 3s 
⬢ [Docker] ❯ 
~~~

زوّد [[took 3s]]، و [[❯]] بقى أحمر.

---

## ٥. [[starship preset --list]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/star-lab/shop$ starship preset --list
bracketed-segments
catppuccin-powerline
gruvbox-rainbow
jetpack
nerd-font-symbols
no-empty-icons
no-nerd-font
no-runtime-versions
pastel-powerline
plain-text-symbols
pure-preset
tokyo-night
~~~

أشكال جاهزة بأسامي.

---

## ٦. [[mkdir -p ~/.config]]

السطر الجاي بيكتب ملف جوه [[~/.config]]. جربناه من غير الفولدر:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/star-lab/shop$ ls -d ~/.config
ls: cannot access '/home/ali/.config': No such file or directory
ali@lab:~/star-lab/shop$ starship preset plain-text-symbols -o ~/.config/starship.toml
Error writing preset to "/home/ali/.config/starship.toml": Error creating temporary file: No such file or directory (os error 2) at path "/home/ali/.config/.tmpdSzsq0"
~~~

## ٧. [[starship preset plain-text-symbols -o ~/.config/starship.toml]]

[[-o]] (output) اكتب الـ preset في الملف ده:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/star-lab/shop$ mkdir -p ~/.config
ali@lab:~/star-lab/shop$ starship preset plain-text-symbols -o ~/.config/starship.toml
ali@lab:~/star-lab/shop$ head -5 ~/.config/starship.toml
"$schema" = 'https://starship.rs/config-schema.json'

continuation_prompt = "[.](bright-black) "

[character]
~~~

صيغة TOML: [[[character]]] اسم module، وتحته [[مفتاح = قيمة]]. والـ prompt بقى بكلام بدل أيقونات:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/star-lab/shop$ starship prompt | sed -E 's/\x1b\[[0-9;]*m//g'; echo

shop on git feature/login [?] is pkg v1.2.0 via nodejs v18.19.1 
container  [Docker] > 
~~~

---

## ملف الإعدادات بتاعك (الحل)

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/star-lab/shop$ cat ~/.config/starship.toml
add_newline = false

[directory]
truncation_length = 2

[git_branch]
symbol = "git "

[nodejs]
disabled = true
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/star-lab/shop$ starship prompt | sed -E 's/\x1b\[[0-9;]*m//g'; echo
shop on git feature/login [?] is 📦 v1.2.0 
⬢ [Docker] ❯ 
ali@lab:~/star-lab/shop$ cd /usr/share/doc/git && starship prompt | sed -E 's/\x1b\[[0-9;]*m//g'; echo; cd - >/dev/null
doc/git🔒 
⬢ [Docker] ❯ 
~~~

من غير سطر فاضي، و [[git]] كلمة، ومن غير Node. وبره الـ repo المسار اتقصر لآخر فولدرين ([[truncation_length = 2]])، و 🔒 لأن الفولدر مش بتاعك تكتب فيه.

---

| الشيل | السطر | الملف |
|---|---|---|
| bash | [[eval "$(starship init bash)"]] | [[~/.bashrc]] |
| zsh (الماك) | [[eval "$(starship init zsh)"]] | [[~/.zshrc]] |
| PowerShell | [[Invoke-Expression (&starship init powershell)]] | [[$PROFILE]] |

(الماك و PowerShell من الـ docs.) و [[starship.toml]] واحد للكل.

## الخلاصة

سطّب، وحط سطر [[eval]] في **آخر** ملف الشيل، وعدّل [[~/.config/starship.toml]]. ولو مربعات مكان الأيقونات: الخط مش Nerd Font، أو استخدم [[plain-text-symbols]].`,
          lines: [
            R`نزّل سكربت التسطيب الرسمي ([[-s]] من غير شريط تقدّم، و [[-S]] اطبع الأخطاء) وشغّله بـ sh. هيسألك قبل ما يحط البرنامج في [[/usr/local/bin]].`,
            R`اتأكد إنه اتسطب واعرف نسخته.`,
            R`ضيف سطر التشغيل في آخر [[.bashrc]]. الـ single quotes بتخلي السطر يتكتب زي ما هو.`,
            R`نفّذ [[.bashrc]] في الترمنال ده، فالـ prompt الجديد يظهر على طول.`,
            R`اعرض أسامي الأشكال الجاهزة.`,
            R`اعمل فولدر الإعدادات لو مش موجود ([[-p]] متعملش error لو موجود).`,
            R`اكتب preset من غير أيقونات Nerd Font في ملف الإعدادات ([[-o]] الملف اللي هيتكتب فيه).`
          ],
          sol: R`على جهاز فيه Nerd Font، جوه repo على branch [[feature/login]] وفيه [[package.json]] نسخته 1.2.0، الشكل الافتراضي بيطبع سطر فاضي، وبعدين سطر فيه [[shop on]] وأيقونة branch و [[feature/login is 📦 v1.2.0 via]] وأيقونة Node ونسخة node عندك (مثلًا [[v18.19.1]] بتاعة apt في أوبونتو 24.04)، وتحته [[❯]] أخضر تكتب بعده. بعد [[sleep 3]] السطر بيزيد [[took 3s]]، وبعد [[false]] الـ [[❯]] بيبقى أحمر لأن آخر أمر فشل. واسم اليوزر مبيظهرش غير لو انت root أو داخل بـ ssh. ولو الأيقونات طلعت مربعات، الخط مش Nerd Font.

ومع [[plain-text-symbols]] نفس السطر بحروف عادية: [[shop on git feature/login is pkg v1.2.0 via nodejs v18.19.1]] وتحته [[>]]. وبالملف اللي تحت: [[shop on git feature/login is 📦 v1.2.0]] من غير سطر فاضي قبله ومن غير Node، ولو فيه ملف جديد لسه من غير [[git add]] هتلاقي [[[?]]] بعد اسم الـ branch. و [[truncation_length = 2]] بيقصّر المسار بره أي repo لآخر فولدرين (جوه repo بيبدأ من اسم الـ repo أصلًا).

لو مفيش أي تغيير بعد [[source ~/.bashrc]]: اتأكد إن سطر [[eval]] في آخر الملف وإن [[starship --version]] شغال. ولو [[starship preset]] قالك [[Error writing preset]]، يبقى فولدر [[~/.config]] مش موجود.`,
          solCode: R`cat > ~/.config/starship.toml <<'EOF'
add_newline = false

[directory]
truncation_length = 2

[git_branch]
symbol = "git "

[nodejs]
disabled = true
EOF`,
          ref: [
            { t: R`Starship: Installation`, url: "https://starship.rs/guide/" },
            { t: R`Starship: Configuration`, url: "https://starship.rs/config/" },
            { t: R`Starship: Presets`, url: "https://starship.rs/presets/" },
          ],
          pre: [
            "bash/PS1",
          ],
        },
        {
          cmd: "fzf",
          title: "دوّر في أي لستة بكلمتين",
          desc: R`[[fzf]] بياخد أي لستة (ملفات، أو أوامر قديمة، أو branches) ويفتحلك مربع بحث: تكتب حروف من اللي في دماغك بالترتيب حتى لو مش ورا بعض، واللستة بتقصر وانت بتكتب، و Enter بيطبع اللي اخترته. يعني [[btn]] بتلاقي [[src/components/Button.jsx]].

أكتر حاجة هتستخدمه فيها ٣ اختصارات بيضيفها لـ bash: Ctrl+R يدوّر في كل الـ history في لستة بدل واحد واحد، و Ctrl+T يحط مسار ملف تختاره مكان المؤشر في الأمر اللي بتكتبه، و Alt+C يعمل [[cd]] لفولدر تختاره. والاختصارات دي مبتشتغلش غير لما تحمّلها في [[~/.bashrc]]، والطريقة بتختلف حسب نسخة fzf ([[fzf --version]]):
• fzf 0.48 وأحدث (أوبونتو 26.04، و brew، أو [[git clone --depth 1 https://github.com/junegunn/fzf.git ~/.fzf && ~/.fzf/install]]): [[eval "$(fzf --bash)"]].
• أوبونتو 24.04 (fzf 0.44) و 22.04 (fzf 0.29): [[--bash]] مش موجود وهيقولك [[unknown option: --bash]]، فاعمل [[source /usr/share/doc/fzf/examples/key-bindings.bash]].

ولوحده: [[nano "$(fzf)"]] بيفتح الملف اللي تختاره: [[$( )]] بتحط ناتج fzf جوه الأمر (درس [[$( )]])، والـ double quotes عشان الأسامي اللي فيها مسافات؛ ونفس الفكرة مع [[vim]] أو [[code]]. و [[--preview 'أمر {}']] بيعرض جنب اللستة ناتج أمر على السطر اللي انت واقف عليه، و [[{}]] بيتبدّل بالسطر ده؛ [[batcat --color=always {}]] بيعرض الملف ملوّن (درس «bat و eza»). و [[--height 60%]] بيفتحه في جزء من الشاشة، و [[--reverse]] بيحط مربع البحث فوق.

جوه fzf: الأسهم أو Ctrl+J و Ctrl+K تتحرك، و Enter تختار، و Esc تلغي. ومع [[-m]] تختار كذا حاجة بـ Tab، بس خلي بالك: Tab بتعلّم السطر وتنزل لتحت، وفي الشكل العادي أول سطر هو اللي تحت خالص، فـ Tab التانية بتقع على نفس السطر وتلغيه (اتجرّب في fzf 0.44: العداد رجع من (1) لـ (0)). استخدم Shift+Tab (بتعلّم وتطلع لفوق)، أو افتحه بـ [[--reverse]] فتبقى Tab ماشية مع اللستة. وفي البحث: [['main]] بعلامة ' قبلها تطابق الكلمة بالظبط مش حروف متفرقة، و [[^src]] لازم في أول السطر، و [[.js$]] لازم في آخره، و [[!test]] اللي مفيهوش test.`,
          example: R`sudo apt install fzf
fzf --version
# أوبونتو 24.04 و 22.04. لو fzf 0.48 أو أحدث، حط بدل السطر الجاي: echo 'eval "$(fzf --bash)"' >> ~/.bashrc
echo 'source /usr/share/doc/fzf/examples/key-bindings.bash' >> ~/.bashrc
source ~/.bashrc
nano "$(fzf)"
fzf --preview 'batcat --color=always {}' --height 60% --reverse
git switch "$(git branch --format='%(refname:short)' | fzf)"`,
          try: R`فعّل الاختصارات، واضغط Ctrl+R واكتب [[dock]]. وفي فولدر مشروع اكتب [[cat ]] (بمسافة) واضغط Ctrl+T واختار ملف. وجرّب Alt+C، و [[nano "$(fzf)"]] واكتب حروف متفرقة من اسم ملف.`,
          practice: [
            { lvl: 'سريع', t: R`fzf من غير شاشة (للسكربتات): [[printf 'apple\nbanana\napricot\n' | fzf --filter ap]].`, done: R`بيطبع [[apple]] و [[apricot]] بس ويخلص على طول من غير ما يفتح شاشة الاختيار، لأن [[--filter]] بيعمل نفس البحث ويطبع اللي طابق.`, sol: R`~~~bash
printf 'apple\nbanana\napricot\n' | fzf --filter ap; echo "exit=$?"
printf 'apple\nbanana\n' | fzf --filter zz; echo "exit=$?"
~~~

~~~text الناتج (fzf 0.44.1، أوبونتو 24.04)
$ printf 'apple\nbanana\napricot\n' | fzf --filter ap; echo "exit=$?"
apple
apricot
exit=0
$ printf 'apple\nbanana\n' | fzf --filter zz; echo "exit=$?"
exit=1
~~~

**ليه كده:** [[--filter ap]] بيعمل نفس البحث اللي بتعمله وانت بتكتب في الشاشة، بس من غير شاشة: بيقرا اللستة، ويطبع السطور اللي فيها [[a]] وبعدها [[p]] بالترتيب، ويخلص. [[banana]] فيها [[a]] بس مفيهاش [[p]] بعدها فاتشالت. ولما مفيش ولا سطر طابق، كود الخروج 1 زي [[grep]]، فتقدر تكتب [[if fzf --filter "$q" < list >/dev/null; then]] في سكربت.

**الغلطة الشائعة:** تستخدم [[fzf]] العادي جوه سكربت بيشتغل من cron أو CI: مفيش ترمنال، فـ fzf بيقع على طول. في السكربتات استخدم [[--filter]] (أو [[grep]] لو مش محتاج البحث المتفرّق):

~~~text اتشغّل فعلًا (container من غير ترمنال، زي cron)
$ tty
not a tty
$ printf "apple\nbanana\n" | fzf; echo "exit=$?"
inappropriate ioctl for device
exit=2
$ printf "apple\nbanana\n" | fzf --filter ap; echo "exit=$?"
apple
exit=0
~~~` },
            { lvl: 'تطبيق', t: R`اقفل عمليات بالاختيار: شغّل ٣ [[sleep 600 &]]، وبعدين [[ps -ef | sed 1d | fzf -m | awk '{print $2}' | xargs -r kill]]. اكتب [[sleep]] واختار اتنين بـ Shift+Tab (أو Tab وانت فاتحه بـ [[--reverse]]) ودوس Enter.`, done: R`[[pgrep -c sleep]] بقى 1. ولو دوست Esc من غير ما تختار، [[xargs -r]] مبيشغّلش [[kill]] أصلًا فمفيش حاجة بتتقفل.`, sol: R`~~~bash
sleep 600 & sleep 601 & sleep 602 &
pgrep -c sleep
ps -ef | sed 1d | fzf -m | awk '{print $2}' | xargs -r kill
# جوه fzf: اكتب 'sleep 60 وبعدين Shift+Tab مرتين و Enter
pgrep -c sleep
ps -ef | sed 1d | fzf -m | awk '{print $2}' | xargs -r kill
# المرة دي Esc على طول
echo "pipe=$__{PIPESTATUS[*]}"; pgrep -c sleep
~~~

~~~text الناتج (ترمنال حقيقي، الضغطات اتبعتت لـ fzf 0.44.1؛ شاشة fzf نفسها مش ظاهرة هنا)
$ sleep 600 & sleep 601 & sleep 602 &
$ pgrep -c sleep
3
$ ps -ef | sed 1d | fzf -m | awk '{print $2}' | xargs -r kill
$ pgrep -c sleep
1
$ ps -ef | sed 1d | fzf -m | awk '{print $2}' | xargs -r kill
$ echo "pipe=$__{PIPESTATUS[*]}"; pgrep -c sleep
pipe=0 0 130 0 0
1
~~~

~~~text نفس الخطوات بـ Tab مرتين بدل Shift+Tab: واحدة بس اتقفلت
$ pgrep -c sleep
3
$ ps -ef | sed 1d | fzf -m | awk '{print $2}' | xargs -r kill
$ pgrep -c sleep
2
~~~

**ليه كده:**
- [[ps -ef | sed 1d]]: كل العمليات من غير سطر العناوين، عشان fzf ميعرضوش كاختيار.
- [['sleep 60]]: الـ [[']] بيخلّي البحث مطابقة بالظبط مش حروف متفرقة، فبتفضل سطور [[sleep 600]] و [[601]] و [[602]] بس.
- [[fzf -m]]: اختيار أكتر من سطر، والسطور المختارة بتطلع كل واحد في سطر. [[awk '{print $2}']] بياخد العمود التاني (الـ PID)، و [[xargs -r kill]] بيقفلهم.
- **ليه Tab مرتين قفلت واحدة بس؟** Tab في fzf معناها «علّم وانزل لتحت»، وفي الشكل العادي أول سطر هو اللي تحت خالص، فمفيش تحت تنزله: Tab التانية وقعت على نفس السطر ولغت علامته، و Enter طلّع السطر اللي واقف عليه بس. العداد اللي جنب البحث بيوريها: [[3/3 (1)]] وبعدين [[3/3 (0)]]. Shift+Tab بتعلّم وتطلع لفوق، فاتعلّم اتنين فعلًا ([[(2)]]). ونفس Tab بتشتغل صح لو فتحت fzf بـ [[--reverse]].
- **Esc:** fzf بيخرج بـ 130 من غير ما يطبع حاجة. [[PIPESTATUS]] بيوري كود كل أمر في الـ pipe: [[0 0 130 0 0]]. و [[xargs -r]] لما ميوصلوش ولا سطر مبيشغّلش [[kill]] أصلًا؛ من غير [[-r]] كان هيشغّل [[kill]] فاضي ويطبع رسالة الاستخدام بتاعته.

**الغلطة الشائعة:** تقرا الـ PID بـ [[cut -d' ' -f2]]: [[ps]] بيحط مسافات كتير بين الأعمدة، فـ cut هيطلّع فاضي. [[awk]] بيعتبر أي عدد مسافات فاصل واحد.` },
            { lvl: 'تحدي', t: R`فانكشن [[gb]] في [[~/.bashrc]]: لستة الـ branches في fzf مع [[--preview 'git log --oneline -5 {}']]، و [[git switch]] للي اخترته، ومتعملش حاجة لو دوست Esc.`, done: R`في repo فيه ٣ branches، [[gb]] بيعرضهم وجنب كل واحد آخر ٥ commits، واختيار واحد بيخلّي [[git branch --show-current]] يطبع اسمه. Esc بيرجّعك من غير رسالة غلط والـ branch زي ما هو (fzf بيخرج بـ 130 لما تلغي، فافحص الكود قبل [[git switch]]).`, sol: R`~~~bash ~/.bashrc (أو ملف لوحده وتعمله source)
# gb: اختار branch من fzf (وجنبه آخر ٥ commits) وروح عليه
gb() {
  local b
  b=$(git branch --format='%(refname:short)' |
      fzf --height 40% --preview 'git log --oneline -5 {}') || return 0
  git switch "$b"
}
~~~

~~~text الناتج (repo فيه main و feature-login و fix-cart؛ ترمنال حقيقي والضغطات اتبعتت لـ fzf)
$ shellcheck -s bash gb.sh && echo shellcheck-clean
shellcheck-clean
$ . gb.sh
$ gb
# كتبت fix: الـ preview على اليمين فيه آخر commits بتوع fix-cart، و Enter
3bb6c4d fix cart total
b947e3a init
Switched to branch 'fix-cart'
$ git branch --show-current
fix-cart
$ gb
# Esc على طول
$ echo "exit=$?"; git branch --show-current
exit=0
fix-cart
~~~

**ليه كده:**
- [[git branch --format='%(refname:short)']] بيطبع أسامي الـ branches بس، من غير [[*]] ولا مسافات قدام الحالي، فاللي هيطلع من fzf اسم صافي ينفع يتدّى لـ [[git switch]] على طول. لو استخدمت [[git branch]] العادي، الحالي هيطلع [[* main]].
- [[--preview 'git log --oneline -5 {}']]: fzf بيشغّل الأمر ده لكل سطر انت واقف عليه، و [[{}]] بيتبدّل باسم الـ branch.
- [[|| return 0]]: لو دوست Esc، fzf بيخرج بـ 130 والـ [[$( )]] بياخد الكود ده، فالفانكشن بترجع بهدوء قبل ما توصل لـ [[git switch]]. من غيرها كان [[git switch ""]] هيتنفّذ ويطبع غلط.
- [[local b]] في سطر لوحده: لو كتبت [[local b=$(...)]] في سطر واحد، كود الخروج هيبقى بتاع [[local]] (دايمًا 0) مش بتاع fzf، و [[|| return]] عمره ما هيشتغل.

**الغلطة الشائعة:** [[return]] من غير رقم بعد Esc: الفانكشن هترجع 130، والـ prompt اللي بيلوّن الأكواد هيطلّع [130] أحمر كأن فيه مشكلة. [[return 0]] لأن الإلغاء مش غلط.` },
          ],
          mac: ["both", R`[[brew install fzf]] بيجيب آخر نسخة، فحط [[source <(fzf --zsh)]] في [[~/.zshrc]] (السطر اللي في شرح fzf الرسمي لـ zsh)، أو [[eval "$(fzf --bash)"]] لو bash. وعشان Alt+C يشتغل في Terminal فعّل «Use Option as Meta key».`],
          deep: {
            why: R`أغلب وقتك في الترمنال بتدوّر: على أمر كتبته امبارح، على ملف جوه مشروع فيه ألف ملف، على branch اسمه طويل. البحث العادي (Ctrl+R بتاع bash، و [[find]]، و Tab) بيطلب منك تفتكر الكلام بالظبط أو بدايته. fzf بيخليك تكتب أي حروف فاكرها وتختار من لستة قدامك.`,
            how: R`fzf في فكرته بسيط: بيقرا سطور من الـ stdin، ويعرضها، ويطبع اللي اخترته على الـ stdout. عشان كده بيشتغل مع أي أمر: [[git branch | fzf]] و [[ps aux | fzf]] و [[docker ps | fzf]]. ولو مفيش stdin (كتبت [[fzf]] لوحده)، بيلف على الفولدر الحالي واللي تحته ويعرض الملفات.

البحث «fuzzy»: [[btn]] بتطابق أي سطر فيه b وبعدها t وبعدها n، وبيدّي درجة أعلى لو الحروف ورا بعض أو في أول كلمة أو بعد [[/]]، فـ [[Button.jsx]] بتطلع فوق. ولو دوست Enter ومفيش ولا سطر مطابق بيخرج بـ exit code 1، ولو لغيت بـ Esc أو Ctrl+C بيخرج بـ 130.

والاختصارات: ملف [[key-bindings.bash]] بيستخدم [[bind -x]] عشان يربط Ctrl+R بفانكشن بتطلّع الـ history وتبعتها لـ fzf، واللي تختاره بيتحط في [[READLINE_LINE]]، وده المتغير اللي فيه السطر اللي بتكتبه. و [[fzf --bash]] في النسخ الجديدة بيطبع نفس الكود ده (ومعاه الإكمال بـ [[**]] و Tab)، و [[eval]] بينفّذه.

وتقدر تغيّر الأمر اللي بيجيب الملفات بمتغيرات زي [[FZF_DEFAULT_COMMAND]] و [[FZF_CTRL_T_COMMAND]]، والإعدادات الافتراضية بـ [[FZF_DEFAULT_OPTS]].`,
            when: R`كل يوم: Ctrl+R بدل ما تدوس السهم لفوق خمسين مرة، و Ctrl+T لما تكتب أمر محتاج مسار ملف بعيد. وفي السكربتات الصغيرة بتاعتك على جهازك: أي مكان محتاج «اختار من لستة» ([[git switch]]، أو [[docker logs]] لـ container، أو [[kill]] لعملية) حط fzf في النص.`,
            mistakes: R`[[eval "$(fzf --bash)"]] على أوبونتو 24.04، فيطلع [[unknown option: --bash]] مع كل ترمنال جديد والاختصارات متشتغلش. و [[nano $(fzf)]] من غير double quotes، فالاسم اللي فيه مسافة يتقسم لملفين. و fzf في سكربت هيشتغل من cron أو CI: مفيش حد يختار، فهيفشل أو يعلّق. وإنك تشغّله في [[/]] أو فولدر ضخم من غير فلتر، فيلف على مئات الآلاف من الملفات.`
          },
          teach: R`## [[fzf]]: لستة تدخل، تكتب حروف، سطر واحد يطلع

fzf بيقرا سطور (من pipe، أو أسامي الملفات لو مفيش pipe)، ويعرضهم، وانت بتكتب، واللي تختاره بيتطبع على الـ stdout. اتشغّل على أوبونتو 24.04 جوه Docker (fzf 0.44.1)، في فولدر [[shop]] فيه [[src/components/Button.jsx]] و [[Navbar.jsx]] و [[src/app.js]] و [[README.md]] و [[.env]] و [[node_modules/x/index.js]]، و branches [[main]] و [[feature/login]] و [[fix/header-bug]]. الاختيار بالكيبورد اتجرب بـ [[script]] (بيعمل ترمنال وهمي)، وفي الباقي استخدمنا [[--filter]]: بيعمل نفس البحث من غير شاشة ويطبع كل اللي طابق.

---

## ١. [[sudo apt install fzf]]

## ٢. [[fzf --version]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 كيوزر ali، في فولدر shop متجهز زي ما مكتوب فوق. الاختيار بالكيبورد اتعمل جوه script وكتبنا الحروف واحد واحد، والظاهر هو اللي الأمر طبعه بس، مش شاشة fzf)
ali@lab:~/fzf-lab/shop$ sudo apt-get install -y -qq fzf > /dev/null 2>&1; fzf --version
0.44.1 (debian)
~~~

الرقم ده بيحدد السطر الجاي. جربنا الطريقة الجديدة:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/fzf-lab/shop$ fzf --bash; echo "exit=$?"
unknown option: --bash
exit=2
~~~

[[--bash]] بدأ من 0.48، فهنا لازم الملف.

---

## ٣. [[echo 'source /usr/share/doc/fzf/examples/key-bindings.bash' >> ~/.bashrc]]

بيزوّد سطر [[source]] في آخر [[.bashrc]]. والملف ده جاي مع باكدج fzf:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/fzf-lab/shop$ ls /usr/share/doc/fzf/examples/key-bindings.bash
ls: cannot access '/usr/share/doc/fzf/examples/key-bindings.bash': No such file or directory
ali@lab:~/fzf-lab/shop$ dpkg -L fzf | grep key-bind
/usr/share/doc/fzf/examples/key-bindings.bash
/usr/share/doc/fzf/examples/key-bindings.fish
/usr/share/doc/fzf/examples/key-bindings.zsh
~~~

> في صورة Docker «minimized» الملف ده مش بيتسطب أصلًا (كل [[/usr/share/doc]] بيتشال)، فلو جربت في container هتلاقي [[No such file or directory]]. على أوبونتو عادي موجود.

جواه بيربط الزراير بفانكشنز:

~~~text اتشغّل فعلًا (نفس التشغيلة: شلنا قاعدة الـ minimized ورجّعنا تسطيب fzf عشان الملف يتكتب)
ali@lab:~/fzf-lab/shop$ cat /etc/dpkg/dpkg.cfg.d/excludes | grep doc
# Drop all documentation ...
path-exclude=/usr/share/doc/*
path-include=/usr/share/doc/*/copyright
path-include=/usr/share/doc/*/changelog.*
ali@lab:~/fzf-lab/shop$ sudo rm /etc/dpkg/dpkg.cfg.d/excludes; sudo apt-get install -y -qq --reinstall fzf > /dev/null 2>&1
ali@lab:~/fzf-lab/shop$ cd /usr/share/doc/fzf/examples && grep "bind -m emacs-standard -x" key-bindings.bash; cd - > /dev/null
  bind -m emacs-standard -x '"\C-t": fzf-file-widget'
  bind -m emacs-standard -x '"\C-r": __fzf_history__'
~~~

[[bind -x]] = لما تدوس الزرار ده شغّل الفانكشن دي. [[\C-t]] يعني Ctrl+T، و [[\C-r]] Ctrl+R.

## ٤. [[source ~/.bashrc]]

نفّذ الملف دلوقتي.

---

## ٥. [[nano "$(fzf)"]]

من جوه لبرة:

1. [[fzf]] من غير pipe بيلف على الفولدر الحالي واللي تحته ويعرض الملفات.
2. [[$( )]] بتستنى fzf يخلص وتحط اللي طبعه مكانها.
3. الـ double quotes حواليها عشان لو الاسم فيه مسافة يفضل كلمة واحدة.
4. [[nano]] بيفتح الملف ده.

اللستة اللي fzf عرضها:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ --filter فاضي بيطبع كل اللي fzf هيعرضه، وجوه script عشان يلف على الفولدر زي ما بيعمل في الترمنال)
ali@lab:~/fzf-lab/shop$ fzf --filter ""
node_modules/x/index.js
src/app.js
src/components/Button.jsx
src/components/Navbar.jsx
README.md
~~~

[[.env]] مش موجود (0.44 بيخفي الملفات المخفية)، و [[node_modules]] موجود. ولما كتبنا [[btn]] و Enter:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ كتبنا btn و Enter)
ali@lab:~/fzf-lab/shop$ echo "picked=[$(fzf)]"
picked=[src/components/Button.jsx]
~~~

[[btn]] طابقت لأن b و t و n موجودين **بالترتيب** في [[Button]] (B-u-t-t-o-n). ولو دوست Esc:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ دوسنا Esc)
ali@lab:~/fzf-lab/shop$ out=$(fzf); echo "exit=$? out=[$out]"
exit=130 out=[]
~~~

fzf مطبعش حاجة وخرج بـ 130، فـ nano هيفتح ملف جديد فاضي.

---

## ٦. [[fzf --preview 'batcat --color=always {}' --height 60% --reverse]]

| الحتة | معناها |
|---|---|
| [[--preview '...']] | اعرض جنب اللستة ناتج الأمر ده على السطر اللي انت واقف عليه |
| [[{}]] | بيتبدل بالسطر ده (اسم الملف) |
| [[batcat --color=always]] | اعرض الملف ملوّن (درس «bat و eza»). [[always]] لأن الناتج رايح لـ fzf مش لترمنال |
| [[--height 60%]] | افتح في ٦٠٪ من الشاشة بس، والأوامر اللي قبله تفضل باينة |
| [[--reverse]] | مربع البحث فوق واللستة تحته |

---

## ٧. [[git switch "$(git branch --format='%(refname:short)' | fzf)"]]

من جوه لبرة: [[git branch]] لوحده بيطبع:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/fzf-lab/shop$ git branch
  feature/login
  fix/header-bug
* main
~~~

والمسافات والـ [[*]] هتبوّظ الاسم. [[--format='%(refname:short)']] أسامي بس:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/fzf-lab/shop$ git branch --format='%(refname:short)'
feature/login
fix/header-bug
main
~~~

بعدها [[| fzf]] تختار، و [[$( )]] تحط الاسم، و [[git switch]] يروحله. اخترنا بكتابة [[login]] و Enter:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ اخترنا بكتابة login و Enter. الـ format مكتوب بـ backslash بدل quotes عشان سكربت المعمل، ونفس المعنى. رسالة git راحت للترمنال مع شاشة fzf، فسألنا git بعدها)
ali@lab:~/fzf-lab/shop$ git switch "$(git branch --format=%\(refname:short\) | fzf)"
ali@lab:~/fzf-lab/shop$ git branch --show-current
feature/login
~~~

---

## البحث جوه fzf

جربنا على لستة فيها [[src/main.js]] و [[test/main.test.js]] و [[src/util.js]] و [[README.md]]:

| تكتب | معناها | طلع |
|---|---|---|
| [['main]] | الكلمة بالظبط | [[src/main.js]] و [[test/main.test.js]] |
| [[^src]] | في أول السطر | [[src/main.js]] و [[src/util.js]] |
| [[.js$ !test]] | آخره .js، ومفيهوش test | [[src/main.js]] و [[src/util.js]] |

~~~text اتشغّل فعلًا (نفس التشغيلة؛ آخر أمر كتبنا فيه zzz ودوسنا Enter)
ali@lab:~/fzf-lab/shop$ printf 'src/main.js\ntest/main.test.js\nsrc/util.js\nREADME.md\n' > list.txt
ali@lab:~/fzf-lab/shop$ fzf --filter "'main" < list.txt
src/main.js
test/main.test.js
ali@lab:~/fzf-lab/shop$ fzf --filter "^src" < list.txt
src/main.js
src/util.js
ali@lab:~/fzf-lab/shop$ fzf --filter ".js$ !test" < list.txt
src/main.js
src/util.js
ali@lab:~/fzf-lab/shop$ fzf < list.txt; echo "exit=$?"
exit=1
~~~

والمسافة بين كلمتين = الاتنين لازم. ولو مفيش ولا سطر طابق ودوست Enter، fzf بيخرج بـ 1.

---

| الزرار (بعد تحميل الاختصارات) | بيعمل |
|---|---|
| Ctrl+R | يدوّر في الـ history ويحط الأمر في السطر |
| Ctrl+T | يحط مسار ملف تختاره مكان المؤشر |
| Alt+C | [[cd]] لفولدر تختاره |

| النظام | تحميل الاختصارات |
|---|---|
| أوبونتو 24.04 و 22.04 | [[source /usr/share/doc/fzf/examples/key-bindings.bash]] |
| fzf 0.48+ (أوبونتو 26.04، brew) | [[eval "$(fzf --bash)"]] |
| الماك zsh | [[source <(fzf --zsh)]] في [[~/.zshrc]] (من الـ docs) |
| ويندوز | [[winget install fzf]]، والاختصارات من module اسمه PSFzf (من الـ docs) |

## الخلاصة

[[أمر | fzf]] لاختيار سطر، و [[$(fzf)]] تحطه في أمر تاني. والاختصارات Ctrl+R و Ctrl+T و Alt+C محتاجة سطر في [[.bashrc]] حسب النسخة.`,
          lines: [
            R`بيسطّب fzf من مستودعات أوبونتو. نسخة apt ممكن تبقى أقدم من آخر نسخة على GitHub، وعشان كده السطر اللي بعده بيشوف النسخة قبل ما تحمّل الاختصارات.`,
            R`اعرف النسخة، عشان تعرف تحمّل الاختصارات بأنهي طريقة.`,
            R`ضيف سطر تحميل الاختصارات (Ctrl+R و Ctrl+T و Alt+C) في آخر [[.bashrc]].`,
            R`نفّذ [[.bashrc]] دلوقتي عشان الاختصارات تشتغل في الترمنال ده.`,
            R`اختار ملف من كل الملفات اللي تحت الفولدر الحالي، وافتحه في nano.`,
            R`نفس الاختيار، بس جنبه معاينة للملف ملوّنة، وفي ٦٠٪ من الشاشة، ومربع البحث فوق.`,
            R`اختار branch من لستة وروحله. [[--format='%(refname:short)']] بيطبع أسامي الـ branches بس، من غير [[*]] اللي جنب الحالي.`
          ],
          sol: R`Ctrl+R بيفتح لستة بالأوامر القديمة، جنب كل أمر رقمه في الـ history، والأحدث تحت جنب مربع البحث، وفوق المربع عدّاد زي [[4/4]]: اللي باين من الكل. أول ما تكتب [[dock]] اللستة بتقصر على الأوامر اللي فيها d و o و c و k بالترتيب، و Enter بيحط الأمر في السطر من غير ما ينفّذه، فتعدّل فيه أو تدوس Enter تاني.

و Ctrl+T بعد [[cat ]] بيكمّل السطر بالمسار اللي اخترته: [[cat src/components/Button.jsx]]. و Alt+C بيدخلك الفولدر على طول ويرجعلك الـ prompt. وفي fzf 0.44 بتاع أوبونتو 24.04 الملفات المخفية زي [[.env]] مبتظهرش، و [[node_modules]] بتظهر وبتزحم اللستة؛ ومن 0.48 العكس: [[.env]] بتظهر، و [[node_modules]] و [[.git]] بيتخطوا لوحدهم.

لو Ctrl+R لسه بيعمل البحث القديم [[(reverse-i-search)]]، يبقى ملف الاختصارات ماتحمّلش: اتأكد من السطر في [[~/.bashrc]] واعمل [[source ~/.bashrc]]. ولو Alt+C على الماك بيكتب [[ç]]، فعّل «Use Option as Meta key» في إعدادات Terminal. ولو دوست Esc في [[nano "$(fzf)"]]، fzf مبيطبعش حاجة و nano بيفتح ملف جديد فاضي.`,
          ref: [
            { t: R`fzf README (البحث والاختصارات و --preview)`, url: "https://github.com/junegunn/fzf#readme" },
            { t: R`fzf(1) man page`, url: "https://manpages.ubuntu.com/manpages/noble/man1/fzf.1.html" },
          ],
          pre: [
            { to: "bash/$( )", why: R`nano "$(fzf)" بيحط ناتج fzf جوه الأمر` },
            { to: "bash/xargs", why: R`fzf -m | xargs -r kill` },
            "bash/history",
          ],
        },
        {
          cmd: "zoxide",
          title: "cd أذكى بيفتكر فولدراتك",
          desc: R`[[zoxide]] بيفتكر كل فولدر بتدخله، وبيدّي لكل واحد درجة حسب بتدخله قد إيه وآخر مرة كانت إمتى. فبدل [[cd ~/work/clients/acme/shop-api]] تكتب [[z api]] من أي مكان ويوديك هناك.

التسطيب: على أوبونتو 24.04 و 26.04 [[sudo apt install zoxide]] (نسخة 0.9.3 و 0.9.8). أوبونتو 22.04 فيها 0.4.3 قديمة جدًا، فهناك استخدم السكربت الرسمي [[curl -sSfL https://raw.githubusercontent.com/ajeetdsouza/zoxide/main/install.sh | sh]] اللي بيحطه في [[~/.local/bin]]. وعلى الماك [[brew install zoxide]]، وعلى ويندوز [[winget install ajeetdsouza.zoxide]]. وبعدين [[eval "$(zoxide init bash)"]] في آخر [[~/.bashrc]]، وده بيعمل أمرين [[z]] و [[zi]]، وبيخلي الشيل يسجّل كل فولدر بتوصله.

[[z]] بياخد كلمة أو أكتر ويروح لأعلى فولدر في الدرجات بيطابقها: [[z shop]]، أو [[z shop web]] لو عندك كذا فولدر فيه shop. الكلمات لازم تيجي بنفس ترتيبها في المسار، وآخر كلمة لازم تطابق آخر جزء فيه، يعني [[z projects]] مش هتوديك [[projects/shop]]. و [[z]] مبيرجعكش للفولدر اللي انت فيه أصلًا، بيدوّر في الباقي. و [[zi shop]] بيوريك كل اللي بيطابق في لستة تختار منها بـ fzf (الدرس اللي فات). و [[z]] مع مسار موجود، أو [[..]] أو [[-]] أو لوحدها، بتشتغل زي [[cd]] بالظبط.

zoxide مبيعرفش فولدر غير لما تدخله بنفسك مرة، فأول يوم مش هيفرق كتير. و [[zoxide query -ls]] بيوريك الفولدرات اللي حافظها ودرجة كل واحد ([[-l]] الكل و [[-s]] بالدرجة)، و [[zoxide remove مسار]] يشيل واحد. ولو عايز [[cd]] نفسه يبقى ذكي: [[eval "$(zoxide init bash --cmd cd)"]] بيخلي اسم الأمرين [[cd]] و [[cdi]] بدل [[z]] و [[zi]].`,
          example: R`sudo apt install zoxide fzf
echo 'eval "$(zoxide init bash)"' >> ~/.bashrc
source ~/.bashrc
mkdir -p ~/lab/projects/shop-api ~/lab/projects/shop-web ~/lab/projects/blog
cd ~/lab/projects/shop-api
cd ~/lab/projects/shop-web
cd ~
z api
z shop
zi shop
zoxide query -ls`,
          try: R`بعد التسطيب ادخل [[shop-api]] مرة و [[shop-web]] مرتين و [[blog]] مرة (كل [[cd]] في سطر لوحده)، وارجع [[cd ~]]. جرّب [[z shop]] و [[z api]] و [[z -]]، وبعدين [[zoxide query -ls]]، و [[z]] بكلمة مش موجودة.`,
          practice: [
            { lvl: 'سريع', t: R`بعد ما تدخل [[shop-api]] مرة و [[shop-web]] مرتين (زي الـ try)، اسأل zoxide من غير ما تتنقل: [[zoxide query shop]] و [[zoxide query api]].`, done: R`[[zoxide query shop]] بيطبع مسار [[shop-web]] (اللي زرته أكتر)، و [[zoxide query api]] بيطبع [[shop-api]]. و [[zoxide query -ls]] بيعرض الاتنين وجنب كل واحد الـ score بتاعه.`, sol: R`~~~bash
eval "$(zoxide init bash)"
cd ~/lab/projects/shop-api
cd ~/lab/projects/shop-web
cd ~
cd ~/lab/projects/shop-web
cd ~/lab/projects/blog
cd ~
zoxide query shop
zoxide query api
zoxide query -ls
~~~

~~~text الناتج (zoxide 0.9.3، أوبونتو 24.04)
$ zoxide query shop
/home/ali/lab/projects/shop-web
$ zoxide query api
/home/ali/lab/projects/shop-api
$ zoxide query -ls
   8.0 /home/ali/lab/projects/shop-web
   4.0 /home/ali/lab/projects/blog
   4.0 /home/ali/lab/projects/shop-api
~~~

**ليه كده:** كل [[cd]] بيزوّد الـ score بتاع الفولدر (بعد [[zoxide init]] فيه hook بيشغّل [[zoxide add]] كل ما الفولدر يتغيّر). [[shop-web]] اتزار مرتين فالـ score بتاعه 8، والباقي مرة بس فـ 4. [[zoxide query shop]] بيدوّر على الكلمة في المسار ويختار أعلى score، فطلع [[shop-web]] مش [[shop-api]]. و [[query api]] مفيش غير فولدر واحد فيه [[api]]. و [[-l]] لستة كلها و [[-s]] جنبها الـ score، فتعرف ليه [[z]] اختار اللي اختاره. الـ home نفسه مش في اللستة لأن zoxide بيستبعده لوحده (القيمة الافتراضية لـ [[_ZO_EXCLUDE_DIRS]] هي [[$HOME]]).

**الغلطة الشائعة:** تستغرب إن [[z shop]] وداك لـ [[shop-web]] وانت عايز [[shop-api]]. اكتب كلمة أدق ([[z shop api]] أو [[z api]])، أو [[zi shop]] يفتحلك الاتنين في fzf تختار.` },
            { lvl: 'تطبيق', t: R`نضّف القايمة: [[zoxide remove ~/lab/projects/blog]]، وبعدين [[zoxide query -l | grep -c blog]].`, done: R`بيطبع 0، و [[z blog]] بعدها مبيلاقيش حاجة. ده اللي تعمله لما تمسح أو تنقل مشروع ومش عايز [[z]] يوديك لمكانه القديم.`, sol: R`~~~bash
zoxide remove ~/lab/projects/blog
zoxide query -l | grep -c blog
z blog; echo "exit=$?"; pwd
~~~

~~~text الناتج (نفس الجلسة اللي فاتت)
$ zoxide remove ~/lab/projects/blog
$ zoxide query -l | grep -c blog
0
$ z blog; echo "exit=$?"; pwd
zoxide: no match found
exit=1
/home/ali
~~~

**ليه كده:** [[zoxide remove]] بيشيل المسار من قاعدة البيانات بتاعته ([[~/.local/share/zoxide/db.zo]]) من غير ما يلمس الفولدر نفسه. بعدها [[grep -c blog]] بيطبع 0، و [[z blog]] بيقول [[no match found]] وبيرجّع 1 ومبيتنقلش ([[pwd]] لسه الـ home). ده اللي تعمله بعد ما تمسح أو تنقل مشروع، عشان [[z]] ميوديكش لمكان قديم.

**الغلطة الشائعة:** تفتكر إن [[zoxide remove]] بيمسح الفولدر. هو بينسى المسار بس، والفولدر زي ما هو. ولو دخلت الفولدر تاني بـ [[cd]] هيرجع للستة.` },
            { lvl: 'تحدي', t: R`امنع فولدرات معينة تتسجّل: [[export _ZO_EXCLUDE_DIRS="$HOME:/tmp/*"]] قبل سطر [[zoxide init]] في [[~/.bashrc]]، وبعدين ادخل [[/tmp/x]] وكام فولدر تاني.`, done: R`[[zoxide query -l | grep -c /tmp]] بيطبع 0 بعد ما دخلت [[/tmp/x]]، والفولدرات التانية ظاهرة عادي. ووثائق zoxide بتقول المتغيرات تتعمل **قبل** [[zoxide init]]؛ في 0.9.3 جرّبناه بعده واشتغل برضه لأن [[zoxide add]] بيقرا المتغير كل مرة، بس خليه قبل عشان ده المضمون في كل نسخة.`, sol: R`~~~bash ~/.bashrc
export _ZO_EXCLUDE_DIRS="$HOME:/tmp/*"   # قبل سطر init
eval "$(zoxide init bash)"
~~~

~~~text الناتج (قاعدة zoxide فاضية في الأول)
$ export _ZO_EXCLUDE_DIRS="$HOME:/tmp/*"
$ eval "$(zoxide init bash)"
$ cd /tmp/x
$ cd ~/lab/projects/blog
$ cd ~
$ cd ~/lab/projects/shop-api
$ zoxide query -l
/home/ali/lab/projects/shop-api
/home/ali/lab/projects/blog
$ zoxide query -l | grep -c /tmp
0
~~~

~~~text نفس التجربة والمتغير بعد init (zoxide 0.9.3): برضه 0
$ eval "$(zoxide init bash)"
$ export _ZO_EXCLUDE_DIRS="$HOME:/tmp/*"
$ cd /tmp/x
$ cd ~
$ zoxide query -l | grep -c /tmp
0
~~~

**ليه كده:**
- [[_ZO_EXCLUDE_DIRS]] لستة patterns بينهم [[:]] زي [[PATH]]. [[/tmp/*]] بيمسك أي حاجة جوه [[/tmp]]، و [[$HOME]] الـ home نفسه.
- ليه [[$HOME]] في اللستة؟ لأن القيمة الافتراضية للمتغير ده هي [[$HOME]] بس، ولما تحط قيمتك بتستبدلها مش بتزوّد عليها. لو كتبت [[/tmp/*]] لوحدها الـ home هيبدأ يتسجّل.
- **قبل ولا بعد init؟** الـ hook اللي init بيعمله بيشغّل [[zoxide add]] كبرنامج منفصل في كل [[cd]]، والبرنامج ده بيقرا الـ environment ساعتها، فالـ export اللي بعد init اشتغل في 0.9.3. الوثائق بتقول «قبل init»، فاكتبه قبل: كده مضمون حتى لو نسخة جاية بقت تقرا المتغير وقت init.
- [[export]] مهم: من غيره المتغير بيفضل في الشيل بس، و [[zoxide add]] (برنامج تاني) مش هيشوفه.

**الغلطة الشائعة:** تستبعد [[/tmp]] من غير [[/*]]: ده بيستبعد [[/tmp]] نفسه بس، و [[/tmp/x]] هيتسجّل عادي.` },
          ],
          mac: ["both", R`[[brew install zoxide]]، والسطر في [[~/.zshrc]]: [[eval "$(zoxide init zsh)"]]. مكان قاعدة البيانات بيختلف، بس الاستخدام واحد.`],
          deep: {
            why: R`في الشغل الحقيقي بتتنقل بين نفس ٥ أو ١٠ فولدرات طول اليوم، ومساراتها طويلة. Tab بيساعد بس لسه بتكتب المسار من أوله، و alias لكل مشروع بيتنسي. zoxide بيتعلم لوحده من استخدامك، فبعد كام يوم [[z]] وكلمة بتوديك أي مكان بتروحه كتير.`,
            how: R`[[zoxide init bash]] بيطبع كود bash، و [[eval]] بينفّذه. الكود ده بيعمل حاجتين: فانكشن اسمها [[z]] (وفانكشن [[zi]])، وبيزوّد [[__zoxide_hook]] في [[PROMPT_COMMAND]]، وده متغير فيه أوامر bash بيشغّلها قبل ما يطبع كل prompt. الـ hook بيشوف: الفولدر الحالي اتغير من آخر prompt؟ لو أيوه يعمل [[zoxide add]] للفولدر ده. ولأن الفحص ده بيحصل عند الـ prompt بس، الفولدرات اللي عدّيت عليها في نص سطر واحد مبتتسجّلش.

الدرجة (frecency، من frequency و recency): كل زيارة بتزوّد 1، ووقت البحث الرقم بيتضرب في 4 لو آخر زيارة في آخر ساعة، و 2 لو في آخر يوم، وبيتقسم على 2 لو في آخر أسبوع، وعلى 4 لو أقدم. فالفولدر اللي بتدخله كتير ودخلته من شوية بيكسب. ولما مجموع الدرجات يعدّي حد ([[_ZO_MAXAGE]]، افتراضيًا 10000) zoxide بيصغّر الكل، والفولدرات اللي بقت أقل من 1 بتتشال، فاللي بطّلت تستخدمه بيختفي لوحده.

و [[z api]] بيدوّر في قاعدة البيانات (ملف في [[~/.local/share/zoxide]]) على المسارات اللي آخر جزء فيها فيه api، من غير ما يفرق بين كابيتال وسمول، وياخد أعلى درجة. والـ home نفسه متجاهَل افتراضيًا ([[_ZO_EXCLUDE_DIRS]]). ولو الكلمة مسار موجود فعلًا جنبك، بيعمل [[cd]] عادي من غير ما يدوّر.`,
            when: R`أول ما يبقى عندك أكتر من كام مشروع، أو بتتنقل كتير بين فولدر المشروع وفولدرات زي [[/var/log]] و [[/etc/nginx]] على السيرفر. وفي السكربتات استخدم [[cd]] بمسار كامل: [[z]] بتعتمد على الـ history بتاعك، فنتيجتها بتختلف من جهاز للتاني.`,
            mistakes: R`سطر [[eval]] في نص [[.bashrc]] وبعده حاجة بتكتب [[PROMPT_COMMAND]] من جديد بـ [[=]]، فالـ hook يضيع ومفيش فولدر بيتسجّل؛ حطه آخر سطر. و [[zi]] من غير fzf متسطب. وإنك تتوقع [[z]] تعرف فولدر عمرك ما دخلته. وإنك تستخدم [[z]] في سكربت أو alias هيشتغل على جهاز تاني.`
          },
          teach: R`## zoxide بيسجّل كل فولدر بتدخله، و [[z]] بيوديك لأعلاهم درجة بكلمة

اتشغّل على أوبونتو 24.04 جوه Docker (zoxide 0.9.3 من apt) في bash تفاعلي كيوزر [[ali]]، بنفس ترتيب المثال.

---

## ١. [[sudo apt install zoxide fzf]]

[[fzf]] معاه عشان [[zi]] بيستخدمه للاختيار (الدرس اللي فات).

## ٢. [[echo 'eval "$(zoxide init bash)"' >> ~/.bashrc]]

نفس فكرة starship: [[zoxide init bash]] بيطبع كود bash، و [[eval]] بينفّذه مع كل ترمنال. والكود ده فيه (أرقام السطور من ناتج [[zoxide init bash]]):

~~~text اتشغّل فعلًا: جلسة واحدة لكل الدرس (container أوبونتو 24.04، bash تفاعلي حقيقي جوه script كيوزر ali، والـ prompt اللي قبل كل أمر هو اللي ظهر فعلًا)
ali@lab:~$ zoxide --version
zoxide 0.9.3
ali@lab:~$ echo 'eval "$(zoxide init bash)"' >> ~/.bashrc
ali@lab:~$ zoxide init bash | grep -nE '^function (__zoxide_hook|z|zi)\(\)|PROMPT_COMMAND="__zoxide_hook'
25:function __zoxide_hook() {
38:    PROMPT_COMMAND="__zoxide_hook;$__{PROMPT_COMMAND#;}"
81:function z() {
86:function zi() {
~~~

| الحتة | بتعمل |
|---|---|
| [[__zoxide_hook]] | فانكشن بتسجّل الفولدر الحالي |
| [[PROMPT_COMMAND]] | متغير فيه أوامر bash بيشغّلها قبل كل prompt. zoxide بيحط الـ hook في أوله |
| [[z]] و [[zi]] | الأمرين اللي هتستخدمهم |

## ٣. [[source ~/.bashrc]]

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ source ~/.bashrc
ali@lab:~$ type z | head -2
z is a function
z () 
~~~

[[z]] مش برنامج، فانكشن جوه الشيل (عشان [[cd]] لازم يحصل في الشيل نفسه، درس [[cd]] جوه السكربت).

---

## ٤. [[mkdir -p ~/lab/projects/shop-api ~/lab/projects/shop-web ~/lab/projects/blog]]

٣ فولدرات، و [[-p]] يعمل [[lab]] و [[projects]] لو مش موجودين.

## ٥ و ٦ و ٧. [[cd]] للأول، وللتاني، ولـ [[~]]

كل [[cd]] في سطر لوحده، فبعد كل واحد الـ prompt بيظهر، والـ hook بيسجّل. والـ home نفسه zoxide بيتجاهله.

---

## ٨. [[z api]]

zoxide دوّر على مسار آخر جزء فيه [[api]]:

~~~text اتشغّل فعلًا (نفس الجلسة: الأوامر من ٤ لـ ٨)
ali@lab:~$ mkdir -p ~/lab/projects/shop-api ~/lab/projects/shop-web ~/lab/projects/blog
ali@lab:~$ cd ~/lab/projects/shop-api
ali@lab:~/lab/projects/shop-api$ cd ~/lab/projects/shop-web
ali@lab:~/lab/projects/shop-web$ cd ~
ali@lab:~$ z api
ali@lab:~/lab/projects/shop-api$ pwd
/home/ali/lab/projects/shop-api
~~~

## ٩. [[z shop]]

فيه اتنين بيطابقوا shop، ودرجتهم وقتها متساوية. بس انت **جوه** shop-api، و [[z]] مبيرجعكش لمكانك:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/lab/projects/shop-api$ z shop
ali@lab:~/lab/projects/shop-web$ pwd
/home/ali/lab/projects/shop-web
~~~

## ١٠. [[zi shop]]

نفس البحث، بس بيفتح fzf بكل اللي طابق وانت تختار (محتاج ترمنال حقيقي، فمجربناهوش هنا).

## ١١. [[zoxide query -ls]]

[[query]] اسأل قاعدة البيانات، و [[-l]] (list) الكل، و [[-s]] (score) بالدرجات:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/lab/projects/shop-web$ zoxide query -ls
   8.0 /home/ali/lab/projects/shop-api
   8.0 /home/ali/lab/projects/shop-web
~~~

كل فولدر اتزار مرتين (مرة [[cd]] ومرة [[z]])، وكل زيارة بـ 1، والرقم بيتضرب في 4 لأن آخر زيارة في آخر ساعة: 2 × 4 = 8. و [[blog]] مش هنا لأننا لسه مدخلناهوش.

---

## حاجات جربناها كمان

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/lab/projects/shop-web$ z nothing; echo "exit=$?"
zoxide: no match found
exit=1
ali@lab:~/lab/projects/shop-web$ z projects
zoxide: no match found
ali@lab:~/lab/projects/shop-web$ z -; pwd
/home/ali/lab/projects/shop-api
ali@lab:~/lab/projects/shop-api$ z lab/projects/blog; pwd
zoxide: no match found
/home/ali/lab/projects/shop-api
~~~

موجود في المسار، بس **آخر** كلمة لازم تطابق **آخر** جزء، و [[projects]] مش آخر جزء في أي فولدر محفوظ.

[[z -]] زي [[cd -]]: الفولدر اللي كنت فيه قبل كده. و [[z lab/projects/blog]] من جوه shop-api طلع [[no match]]: المسار ده مش موجود **من الفولدر الحالي**، فـ z عامله كلمات بحث، و [[blog]] عمره ما اتزار. (z بيدخل مسار على طول لو موجود من مكانك زي [[cd]]، من الـ docs.)

وبعد [[cd /tmp && cd /var && cd /etc]] في سطر واحد:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/lab/projects/shop-api$ cd /tmp && cd /var && cd /etc
ali@lab:/etc$ zoxide query -ls
  12.0 /home/ali/lab/projects/shop-api
   8.0 /home/ali/lab/projects/shop-web
   4.0 /etc
~~~

[[/etc]] بس اتسجل، لأن الـ hook شغال عند الـ prompt، والـ prompt ظهر مرة واحدة بعد السطر كله. و shop-api بقى [[12.0]] لأن [[z -]] رجّعنا له (زيارة تالتة).

---

سطر التشغيل في كل شيل:

- bash: [[eval "$(zoxide init bash)"]] في [[~/.bashrc]].
- zsh (الماك): [[eval "$(zoxide init zsh)"]] في [[~/.zshrc]] (من الـ docs).
- PowerShell: [[Invoke-Expression (& { (zoxide init powershell | Out-String) })]] في الملف اللي [[$PROFILE]] بيشاور عليه (من الـ docs).

## الخلاصة

zoxide بيتعلم من [[cd]] بتاعك. [[z كلمة]] لأعلى فولدر آخر جزء فيه الكلمة، و [[zi]] تختار بنفسك، و [[zoxide query -ls]] تشوف الدرجات. وفي السكربتات [[cd]] بمسار كامل.`,
          lines: [
            R`سطّب zoxide، و fzf عشان [[zi]].`,
            R`ضيف سطر التشغيل في آخر [[.bashrc]].`,
            R`[[source]] بينفّذ [[.bashrc]] في الترمنال اللي انت فيه دلوقتي، فالسطر اللي لسه ضايفه يشتغل من غير ما تقفل الترمنال وتفتحه. من غيره [[z]] هيقولك command not found.`,
            R`اعمل ٣ فولدرات للتجربة.`,
            R`[[cd]] عادي، بس zoxide بقى شغال في الخلفية فبيسجّل الفولدر ده في قاعدة البيانات بتاعته. كل مرة تدخل فولدر درجته بتزيد، وده اللي [[z]] بيختار بيه بعد كده.`,
            R`تاني فولدر بيتسجّل بنفس الطريقة. دلوقتي zoxide عارف shop-api و shop-web، والاتنين فيهم كلمة shop، ودي اللي هنجرّبها تحت.`,
            R`ارجع للـ home (الـ home نفسه مبيتسجّلش).`,
            R`روح لأعلى فولدر آخر جزء فيه api: shop-api.`,
            R`روح لـ shop: انت دلوقتي في shop-api، و [[z]] مبيرجعكش لنفس مكانك، فبيوديك shop-web.`,
            R`اعرض كل اللي بيطابق shop في لستة واختار بنفسك.`,
            R`اعرض الفولدرات المحفوظة ودرجة كل واحد.`
          ],
          sol: R`بالترتيب ده ([[shop-api]] مرة، و [[shop-web]] مرتين، و [[blog]] مرة)، [[z shop]] بيوديك [[/home/ali/lab/projects/shop-web]] لأن درجته أعلى، و [[z api]] بيوديك [[shop-api]]، و [[z -]] بيرجعك [[shop-web]]. و [[zoxide query -ls]] بيطبع:
[[16.0 /home/ali/lab/projects/shop-web]]
[[8.0 /home/ali/lab/projects/shop-api]]
[[4.0 /home/ali/lab/projects/blog]]
الأرقام دي عدد الزيارات (و [[z]] نفسها زيارة) مضروب في 4، لأن كلها في آخر ساعة. والـ home مش في اللستة لأن zoxide بيتجاهله.

و [[z nothing]] بيطبع [[zoxide: no match found]] ويرجّع 1 ومكانك مبيتغيرش. ولو [[z]] قالك [[command not found]]، يبقى سطر [[eval]] مش في [[.bashrc]] أو لسه ماعملتش [[source]]. ولو فولدر دخلته ومش ظاهر، اتأكد إنك دخلته في ترمنال فيه zoxide شغال، وإن [[cd]] كان في سطر لوحده: zoxide بيسجّل مكانك لما الـ prompt يظهر، فـ [[cd a && cd b]] بيسجّل b بس.`,
          ref: [
            { t: R`zoxide README (z و zi والمتغيرات _ZO_*)`, url: "https://github.com/ajeetdsouza/zoxide#readme" },
            { t: R`zoxide(1) man page`, url: "https://manpages.ubuntu.com/manpages/noble/man1/zoxide.1.html" },
          ],
          pre: [
            "bash/cd",
            "bash/fzf",
          ],
        },
        {
          cmd: "bat و eza",
          title: "cat و ls بشكل أحدث",
          desc: R`[[bat]] زي [[cat]] بس بيلوّن الكود حسب لغته، وبيرقّم السطور، وبيعلّم السطور اللي اتغيرت في git. و [[eza]] زي [[ls]] بألوان أوضح، وبعمود فيه حالة git لكل ملف، وشجرة فولدرات بـ [[--tree]]. الاتنين إضافة على جهازك مش بديل: [[cat]] و [[ls]] الأصليين هما اللي هتلاقيهم على أي سيرفر، وهما اللي تستخدمهم في السكربتات.

على أوبونتو [[sudo apt install bat]] بيسطّب البرنامج باسم [[batcat]] مش [[bat]]، لأن فيه باكدج تاني قديم واخد الاسم. فإما تكتب [[batcat]]، أو تعمل link باسم [[bat]] في [[~/.local/bin]] ([[ln -s]] من درس ln). و [[~/.profile]] بتاع أوبونتو بيحط الفولدر ده في الـ PATH لو موجود، بس بيتقري وقت الدخول، فبعد أول مرة اعمل [[source ~/.profile]] أو اخرج وادخل تاني.

flags bat: [[-n]] أرقام السطور من غير الإطار، و [[-r 10:20]] (line-range) السطور من 10 لـ 20 بس، و [[-l json]] تحدد اللغة لو الملف من غير امتداد أو جاي من pipe، و [[-A]] بيظهر الحروف المخفية: [[·]] للمسافة، و [[├──┤]] للتاب، و [[␍]] لحرف CR اللي ويندوز بيحطه في آخر كل سطر وبيبوّظ سكربتات bash وملفات [[.env]]. والملف الطويل بيتفتح في [[less]] (q للخروج)، و [[--paging=never]] بيطبعه على طول. ولما الناتج رايح لـ pipe أو ملف، bat بيطبع المحتوى زي cat من غير ألوان ولا إطار.

[[eza]] موجود في أوبونتو 24.04 وأحدث: [[sudo apt install eza]] (مش موجود في 22.04، هناك محتاج الـ repo بتاعهم). [[-l]] تفاصيل و [[-a]] حتى المخفي زي ls، و [[--git]] عمودين قبل الاسم: الأول للي في الـ staging والتاني للي لسه، و [[N]] جديد و [[M]] متعدّل و [[-]] مفيش تغيير. و [[--group-directories-first]] الفولدرات فوق، و [[--tree --level=2]] شجرة لحد مستويين (زي [[tree -L 2]])، و [[--icons]] أيقونة جنب كل ملف ومحتاجة خط Nerd Font (شوف درس «Nerd Font» في تاب «اختصارات النظام»).`,
          example: R`sudo apt install bat eza
# في فولدر مشروع فيه git
batcat app.js
batcat -n -r 1:20 server.js
batcat -A .env
mkdir -p ~/.local/bin && ln -s /usr/bin/batcat ~/.local/bin/bat
eza -l --git --group-directories-first
eza --tree --level=2
alias ll='eza -la --git --group-directories-first'`,
          try: R`في فولدر مشروع فيه git: عدّل سطر في ملف .js وضيف سطر جديد، واعمل ملف تاني جديد واعمله [[git add]]، وبعدين [[batcat]] على الملف المتعدّل و [[eza -l --git]]. واعمل [[.env]] بنهايات ويندوز ([[printf 'PORT=3000\r\nNAME=my shop\r\n' > .env]]) وشوفه بـ [[batcat -A]].`,
          practice: [
            { lvl: 'سريع', t: R`اعمل [[.env]] بنهايات ويندوز ([[printf 'PORT=3000\r\nNAME=my shop\r\n' > .env]])، واعرضه بـ [[batcat -A .env]]، وصلّحه بـ [[sed -i 's/\r$//' .env]]، واعرضه تاني.`, done: R`أول مرة كل سطر آخره [[␍␊]] (CR وبعده LF)، والمسافة في [[my shop]] بتظهر [[·]]. بعد [[sed]] كل سطر آخره [[␊]] بس. وده سبب أخطاء زي [[$'\r': command not found]] في السكربتات اللي اتكتبت على ويندوز.`, sol: R`~~~bash
printf 'PORT=3000\r\nNAME=my shop\r\n' > .env
batcat -A .env
sed -i 's/\r$//' .env
batcat -A .env
~~~

~~~text الناتج (bat 0.24)
$ batcat -A .env
PORT=3000␍␊
NAME=my·shop␍␊
$ sed -i 's/\r$//' .env; batcat -A .env
PORT=3000␊
NAME=my·shop␊
~~~

**ليه كده:** [[-A]] (show-all) بيخلّي bat يرسم الحروف اللي مبتتشافش: [[␍]] هو CR ([[\r]])، و [[␊]] هو LF ([[\n]])، و [[·]] مسافة. ويندوز بيخلّص السطر بالاتنين، ولينكس بـ LF بس، فالـ CR الزيادة بيبقى جزء من القيمة ([[3000\r]]). [[sed 's/\r$//']] بيشيل CR لو في آخر السطر، و [[-i]] بيعدّل الملف نفسه.

**الغلطة الشائعة:** تكتب [[sed 's/\r//g']] وتفتكرها زي بعض: بتشيل أي CR في أي حتة في السطر، حتى لو كان مقصود جوه قيمة. [[\r$]] بيشيل اللي في الآخر بس، وده اللي ويندوز بيحطه.` },
            { lvl: 'تطبيق', t: R`في مشروع git فيه [[.gitignore]] فيه [[node_modules]]: قارن [[eza --tree --level=2]] بـ [[eza --tree --level=2 --git-ignore]].`, done: R`الأولى فيها [[node_modules]] وكل اللي جواه، والتانية مفيهاش، فبتشوف شكل المشروع الحقيقي بس. ده الأمر اللي تستخدمه لما تشرح لحد المشروع متقسّم ازاي.`, sol: R`~~~bash
eza --tree --level=2
eza --tree --level=2 --git-ignore
~~~

~~~text الناتج (مشروع فيه .gitignore فيه node_modules، eza 0.18)
$ eza --tree --level=2
.
├── node_modules
│  ├── express
│  └── lodash
├── package.json
└── src
   └── app.js
$ eza --tree --level=2 --git-ignore
.
├── package.json
└── src
   └── app.js
~~~

**ليه كده:** [[--tree]] بيرسم الفولدرات جوه بعض، و [[--level=2]] بيقف عند مستويين (من غيره كان هيدخل جوه [[express/lib]] وكل حاجة). [[--git-ignore]] بيقرا [[.gitignore]] ويخبّي أي حاجة متجاهلة، فبيفضل اللي git بيتابعه بس، وده شكل المشروع الحقيقي.

**الغلطة الشائعة:** (من الدوكيومنتيشن) تجرّب [[--git-ignore]] في فولدر مش git repo (من غير [[git init]]): eza مش هيقرا [[.gitignore]] و [[node_modules]] هيفضل ظاهر.` },
            { lvl: 'تحدي', t: R`اختصارات بتشتغل حتى على جهاز مفيهوش الأدوات دي: في [[~/.bashrc]] [[if command -v eza >/dev/null; then alias ll='eza -la --git'; else alias ll='ls -lah'; fi]]، ونفس الفكرة لـ [[bat]] (اسمه [[batcat]] على أوبونتو).`, done: R`[[bash -n ~/.bashrc]] ساكت. على جهازك [[type ll]] بيقول eza. وفي container جديد مفيهوش eza ولا bat ([[docker run --rm -it ubuntu:24.04]] وانسخ الـ .bashrc) الترمنال بيفتح من غير ولا رسالة غلط، و [[type ll]] بيقول [[ls -lah]].`, sol: R`~~~bash ~/.bashrc
# اختصارات بتشتغل حتى على جهاز مفيهوش eza و bat
if command -v eza >/dev/null; then
  alias ll='eza -la --git --group-directories-first'
else
  alias ll='ls -lah'
fi
if command -v batcat >/dev/null; then
  alias bat='batcat'          # أوبونتو بيسمّيه batcat
elif ! command -v bat >/dev/null; then
  alias bat='cat'
fi
~~~

~~~text الناتج على جهاز فيه eza و bat (أوبونتو 24.04)
$ bash -n rc-tools.sh; echo "exit=$?"
exit=0
$ bash -ic ". ./rc-tools.sh; type ll; type bat"
ll is aliased to $__bteza -la --git --group-directories-first'
bat is aliased to $__btbatcat'
~~~

~~~text الناتج في ubuntu:24.04 نضيف مفيهوش ولا واحد فيهم
$ command -v eza batcat bat; echo "exit=$?"
exit=1
$ bash -ic ". ./rc-tools.sh; type ll; type bat"
ll is aliased to $__btls -lah'
bat is aliased to $__btcat'
$ bash -ic ". ./rc-tools.sh" 2>&1 | grep -v "job control\|terminal process" | wc -l
0
~~~

**ليه كده:**
- [[command -v eza >/dev/null]] بيرجّع 0 لو الأمر موجود في الـ PATH و 1 لو لأ، من غير ما يطبع حاجة، فبيتحط في [[if]] على طول. ده اللي بيخلّي نفس الـ [[.bashrc]] ينفع على جهازك وعلى أي سيرفر.
- أوبونتو بيسمّي bat [[batcat]] (فيه برنامج تاني اسمه bat)، فالأول بنشوف [[batcat]]، ولو مش موجود ومفيش [[bat]] برضه، [[bat]] يبقى [[cat]] عشان إيدك متتعودش على أمر يطلّع [[command not found]].
- السطرين اللي اتشالوا بـ [[grep -v]] هما تحذير [[bash -ic]] من غير ترمنال حقيقي ([[cannot set terminal process group]] و [[no job control]])، مش من الملف. في ترمنال حقيقي مش بيظهروا.

**الغلطة الشائعة:** تكتب [[alias ll='eza -la'; ]] من غير شرط: على السيرفر [[ll]] هيطلّع [[eza: command not found]] كل مرة، والأسوأ إنك مش هتلاحظ إن [[ls]] العادي كان كفاية.` },
          ],
          mac: ["both", R`[[brew install bat eza]]، والأمر هناك اسمه [[bat]] على طول من غير [[batcat]].`],
          deep: {
            why: R`وانت بتقرا كود أو ملف إعدادات في الترمنال، الألوان وأرقام السطور بتفرق جدًا، خصوصًا لما error يقولك «السطر 47». و [[ls]] مبيقولكش أنهي ملف اتعدّل من آخر commit؛ [[eza --git]] بيقولك من غير [[git status]]. وأهم حاجة عملية: [[bat -A]] بيكشف الحروف المخفية زي CR اللي بتعمل errors غريبة في السكربتات.`,
            how: R`[[bat]] بيعرف لغة الملف من امتداده (أو من أول سطر زي [[#!/usr/bin/env bash]])، وبيلوّنه بنفس قواعد تلوين محررات زي Sublime Text، وفيه أكتر من 170 لغة ([[batcat --list-languages]]). وبيسأل git عن الفرق بين الملف وآخر commit عشان يحط العلامات جنب السطور.

وبيشوف الـ stdout رايح فين، زي [[--color=auto]] في درس LS_COLORS: لو ترمنال بيرسم الإطار والألوان ويفتح [[less]] لو الملف أطول من الشاشة، ولو pipe أو ملف بيطبع المحتوى زي ما هو. عشان كده [[batcat file | grep x]] شغال عادي.

و [[eza]] بيقرا نفس المعلومات اللي [[ls -l]] بيقراها، بس بيعرضها بشكل تاني: الحجم مقري على طول من غير [[-h]]، والتاريخ أقصر، والصلاحيات ملوّنة حرف حرف. ومع [[--git]] بيقرا حالة الـ repo مرة واحدة ويحطها جنب كل ملف.

والاسم [[batcat]] على أوبونتو وديبيان: كان فيه باكدج قديم فيه برنامج اسمه bat (أداة تانية خالص)، فديبيان غيّرت اسم الملف اللي بيتسطب عشان ميتخانقوش.`,
            when: R`على جهازك وانت بتقرا كود أو لوجات أو ملفات إعدادات، و [[batcat -A]] أول ما سكربت يطلّع error غريب زي [[$'\r': command not found]]. و [[eza --tree]] لما تشرح شكل مشروع لحد. أما على سيرفر حد تاني، أو في سكربت هيشتغل في مكان تاني، استخدم [[cat]] و [[ls]].`,
            mistakes: R`إنك تكتب [[bat]] على أوبونتو وتستغرب [[command not found]]، والأمر اسمه [[batcat]]. و [[alias cat=bat]] أو [[alias ls=eza]] ونسيان إن السكربتات والسيرفرات مفيهاش الكلام ده، فتتعوّد على flags مش موجودة في الأصلي. و [[--icons]] من غير Nerd Font فتطلع مربعات. وإنك تعتمد على شكل ناتج eza في سكربت: شكله ممكن يتغير بين النسخ، و [[ls]] و [[find]] أثبت.`
          },
          teach: R`## [[batcat]] = [[cat]] بألوان وأرقام وعلامات git، و [[eza]] = [[ls]] بعمود git

اتشغّلوا على أوبونتو 24.04 جوه Docker (bat 0.24.0 و eza 0.18.2) في فولدر [[shop]] فيه git repo. بعد آخر commit: زودنا سطر تاني في [[app.js]] وغيّرنا [[3000]] لـ [[8080]] في سطر تاني، وعملنا [[config.json]] جديد و [[git add]] له، و [[.env]] بنهايات سطور ويندوز. وعشان bat بيرسم الإطار بس لو الناتج رايح لترمنال، شغّلناه جوه [[script]] (ترمنال وهمي) وشلنا أكواد الألوان.

---

## ١. [[sudo apt install bat eza]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04 كيوزر ali، في فولدر shop متجهز زي ما مكتوب فوق)
ali@lab:~/bat-lab/shop$ which bat; echo "exit=$?"
exit=1
ali@lab:~/bat-lab/shop$ sudo apt-get install -y -qq bat eza > /dev/null 2>&1; batcat --version; eza --version | sed -n 2p
bat 0.24.0
v0.18.2 [+git]
~~~

باكدج [[bat]] بيسطّب البرنامج باسم [[batcat]]، لأن اسم bat كان واخده برنامج تاني قديم في ديبيان.

---

## ٢. [[batcat app.js]]

~~~text اتشغّل فعلًا (نفس التشغيلة؛ batcat اشتغل جوه script بعرض 60 عمود عشان يشوف ترمنال، وأكواد الألوان اتشالت)
ali@lab:~/bat-lab/shop$ batcat app.js
───────┬────────────────────────────────────────────────────
       │ File: app.js
───────┼────────────────────────────────────────────────────
   1   │ const express = require("express");
   2 + │ // new line
   3   │ const app = express();
   4 ~ │ app.listen(8080);
───────┴────────────────────────────────────────────────────
ali@lab:~/bat-lab/shop$ batcat --list-languages | wc -l
173
~~~

| الحتة | معناها |
|---|---|
| [[File: app.js]] | اسم الملف فوق |
| [[1]] [[2]] ... | أرقام السطور على الشمال، عشان تعرف تروح لسطر الـ error |
| [[+]] | سطر جديد من آخر commit |
| [[~]] | سطر اتعدّل من آخر commit |
| الكود | ملوّن حسب اللغة (عرفها من [[.js]]) |

وفيه 173 لغة ([[batcat --list-languages | wc -l]]). ولو الملف أطول من الشاشة بيفتحه في [[less]] (q للخروج).

### لما الناتج مش لترمنال

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/bat-lab/shop$ batcat app.js | head -2
const express = require("express");
// new line
~~~

من غير إطار ولا أرقام ولا ألوان، زي cat بالظبط. عشان كده ينفع في pipe.

---

## ٣. [[batcat -n -r 1:20 server.js]]

[[-n]] (number) أرقام السطور بس من غير الإطار، و [[-r 1:20]] (line-range) من سطر 1 لـ 20. جربناها بـ [[1:5]]:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ server.js فيه ٨ سطور)
ali@lab:~/bat-lab/shop$ batcat -n -r 1:5 server.js
console.log(1);
console.log(2);
console.log(3);
console.log(4);
console.log(5);
~~~

---

## ٤. [[batcat -A .env]]

[[-A]] (show-all) بيرسم الحروف اللي مش بتبان:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/bat-lab/shop$ batcat -A .env
PORT=3000␍␊
NAME=my·shop␍␊
├──┤TAB=1␊
~~~

| الرمز | الحرف |
|---|---|
| [[␊]] | LF: نهاية سطر لينكس ([[\n]]) |
| [[␍]] | CR: ويندوز بيحطه قبل الـ LF ([[\r\n]]) |
| [[·]] | مسافة عادية (space)، كل نقطة مسافة واحدة |
| [[├──┤]] | حرف Tab واحد، وطوله على الشاشة بيتغير |

أول سطرين فيهم [[␍␊]]: الملف ده اتكتب على ويندوز. وده اللي بيخلي [[PORT]] يتقري [[3000\r]] وسكربتات bash تطلّع [[$'\r': command not found]].

---

## ٥. [[mkdir -p ~/.local/bin && ln -s /usr/bin/batcat ~/.local/bin/bat]]

[[&&]] التاني يشتغل بس لو الأول نجح. و [[ln -s]] بيعمل link اسمه [[bat]] بيشاور على [[batcat]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/bat-lab/shop$ mkdir -p ~/.local/bin && ln -s /usr/bin/batcat ~/.local/bin/bat
ali@lab:~/bat-lab/shop$ ls -l ~/.local/bin
total 0
lrwxrwxrwx 1 ali ali 15 Dec 24 05:36 bat -> /usr/bin/batcat
ali@lab:~/bat-lab/shop$ which bat; echo "exit=$?"
exit=1
~~~

بس [[~/.local/bin]] مش في الـ PATH لسه في الشيل ده. [[~/.profile]] بتاع أوبونتو بيزوّده لو الفولدر موجود، وقت الدخول بس. جربنا login shell جديد:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/bat-lab/shop$ bash -lc 'which bat'
/home/ali/.local/bin/bat
~~~

[[-l]] (login) خلاه يقرا [[~/.profile]]. في ترمنالك: [[source ~/.profile]] أو اخرج وادخل.

---

## ٦. [[eza -l --git --group-directories-first]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/bat-lab/shop$ eza -l --git --group-directories-first
drwxrwxr-x   - ali 24 Dec 05:35 -- src
.rw-rw-r--  89 ali 24 Dec 05:35 -M app.js
.rw-rw-r--   8 ali 24 Dec 05:35 N- config.json
.rw-rw-r--  16 ali 24 Dec 05:35 -- package.json
.rw-rw-r-- 128 ali 24 Dec 05:35 -- server.js
ali@lab:~/bat-lab/shop$ eza -la --git --group-directories-first
drwxrwxr-x   - ali 24 Dec 05:35 -I .git
drwxrwxr-x   - ali 24 Dec 05:35 -- src
.rw-rw-r--  32 ali 24 Dec 05:35 -N .env
.rw-rw-r--  89 ali 24 Dec 05:35 -M app.js
.rw-rw-r--   8 ali 24 Dec 05:35 N- config.json
.rw-rw-r--  16 ali 24 Dec 05:35 -- package.json
.rw-rw-r-- 128 ali 24 Dec 05:35 -- server.js
~~~

| العمود | معناه |
|---|---|
| [[.rw-rw-r--]] | الصلاحيات زي [[ls -l]]، و [[.]] أوله يعني ملف عادي (ls بيكتب [[-]]) |
| [[89]] | الحجم بالبايت، و [[-]] للفولدر |
| [[ali]] | اليوزر صاحب الملف (المالك) |
| [[24 Dec 05:32]] | آخر مرة محتوى الملف اتغيّر |
| [[-M]] و [[N-]] | حالة git (تحت) |

عمود git حرفين: الأول للـ staging (اللي اتعمله [[git add]])، والتاني للي لسه:

| الحالة | معناها |
|---|---|
| [[--]] | زي آخر commit |
| [[-M]] | اتعدّل ولسه من غير add |
| [[N-]] | ملف جديد واتعمله add |

و [[--group-directories-first]] حط [[src]] فوق. ومع [[-a]] ظهر كمان [[-N .env]] (جديد ومن غير add) و [[-I .git]] ([[I]] = ignored).

---

## ٧. [[eza --tree --level=2]]

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/bat-lab/shop$ eza --tree --level=2
.
├── app.js
├── config.json
├── package.json
├── server.js
└── src
~~~

[[--level=2]] لحد مستويين (زي [[tree -L 2]]). [[src]] فاضي فمفيش تحته حاجة.

---

## ٨. [[alias ll='eza -la --git --group-directories-first']]

[[ll]] بقى eza بكل الإعدادات دي (درس alias). ولو عايزه دايم في [[.bashrc]].

---

| النظام | التسطيب | اسم الأمر |
|---|---|---|
| أوبونتو 24.04 | [[sudo apt install bat eza]] | [[batcat]] و [[eza]] |
| الماك | [[brew install bat eza]] | [[bat]] و [[eza]] (من الـ docs) |
| ويندوز | [[winget install sharkdp.bat]] | [[bat]] (من الـ docs) |

## الخلاصة

[[batcat]] للقراية (و [[-A]] يكشف CR ويندوز)، و [[eza -l --git]] تعرف أنهي ملف اتغير. على جهازك بس: في السكربتات والسيرفرات [[cat]] و [[ls]].`,
          lines: [
            R`سطّب الاتنين (eza في 24.04 وأحدث).`,
            R`اعرض الملف ملوّن بأرقام السطور وعلامات git، وفي less لو طويل.`,
            R`أرقام السطور بس ([[-n]])، ومن السطر 1 لـ 20 ([[-r 1:20]]).`,
            R`اظهر الحروف المخفية: المسافات والتابات و CR ويندوز.`,
            R`اعمل [[~/.local/bin]] واعمل جواه link اسمه bat بيشاور على batcat.`,
            R`تفاصيل الملفات، وحالة كل ملف في git، والفولدرات الأول.`,
            R`شجرة الفولدر لحد مستويين.`,
            R`اختصار ll بيستخدم eza (ولو عايزه دايم حطه في [[.bashrc]]).`
          ],
          sol: R`[[batcat app.js]] في الترمنال بيطبع إطار فوقه [[File: app.js]]، وجنب كل سطر رقمه، والكود ملوّن. والسطر اللي اتعدّل ولسه من غير commit جنبه [[~]]، والسطر الجديد جنبه [[+]]. و [[eza -l --git]] بيطلّع حاجة زي:
[[.rw-r--r-- 61 ali  2 Oct 10:30 -M app.js]]
[[.rw-r--r--  3 ali  2 Oct 10:30 N- config.json]]
[[.rw-r--r-- 34 ali  2 Oct 10:09 -- package.json]]
[[-M]] متعدّل ولسه من غير add، و [[N-]] ملف جديد عملتله [[git add]]، و [[--]] زي ما هو في آخر commit. ولو عملت add للملف المتعدّل هيبقى [[M-]].

و [[batcat -A .env]] بيطبع [[PORT=3000␍␊]] و [[NAME=my·shop␍␊]]: الـ [[␍]] هو الـ CR، يعني الملف ده محتاج يتحوّل ([[sed -i 's/\r$//' .env]] أو [[dos2unix]]). ولو [[bat]] قالك [[command not found]] وانت عامل الـ link، يبقى [[~/.local/bin]] لسه مش في الـ PATH: [[source ~/.profile]].`,
          ref: [
            { t: R`bat README`, url: "https://github.com/sharkdp/bat#readme" },
            { t: R`eza README`, url: "https://github.com/eza-community/eza#readme" },
          ],
          pre: [
            "bash/cat",
            "bash/ls",
            "bash/tree",
          ],
        }
      ]
    }
]);
