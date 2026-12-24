// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "البيئة والسرعة",
      l: 2,
      n: "اختصارات هتوفر عليك ساعات",
      projects: [
        { lvl: 'صغير', t: R`ملف اختصاراتي`, what: R`[[~/.bash_aliases]] فيه ١٠ aliases من أكتر أوامرك (من التمرين بتاع [[history]])، و ٣ فانكشنز: [[mkcd]]، و [[up N]] (تطلع N فولدرات لفوق)، و [[bak FILE]] (تعمل نسخة [[FILE.bak-DATE]]). من درسي «alias و .bashrc» و «history».`, done: R`[[bash -n ~/.bash_aliases]] ساكت. في ترمنال جديد [[type up]] بيقول function، و [[up 2]] من [[~/lab/a/b]] بيوديك [[~/lab]]، و [[bak notes.txt]] بيعمل نسخة جنبه.`, sol: R`~~~bash ~/.bash_aliases
# ~/.bash_aliases: اختصاراتي (Ubuntu بيحمّله من ~/.bashrc لوحده)
alias ll='ls -lah'
alias la='ls -A'
alias ..='cd ..'
alias ...='cd ../..'
alias gs='git status -sb'
alias gl='git log --oneline -15'
alias gd='git diff'
alias ports='ss -tlnp'
alias dfh='df -h -x tmpfs -x overlay'
alias h='history | tail -25'

# mkcd DIR: اعمل الفولدر وادخل جواه
mkcd() { mkdir -p -- "$1" && cd -- "$1" || return; }

# up [N]: اطلع N فولدرات لفوق (الافتراضي 1)
up() {
  local n=$__{1:-1} p=""
  [[ $n =~ ^[0-9]+$ ]] || { echo "up: محتاج رقم، مش «$n»" >&2; return 2; }
  while (( n > 0 )); do p+="../"; (( n-- )); done
  cd -- "$__{p:-.}" || return
}

# bak FILE: نسخة FILE.bak-YYYY-MM-DD-HHMMSS جنبه
bak() {
  [[ -f $1 ]] || { echo "bak: مفيش ملف اسمه «$1»" >&2; return 1; }
  local to
  to="$1.bak-$(date +%F-%H%M%S)"
  cp -p -- "$1" "$to" && echo "اتعملت $to"
}
~~~

~~~text الناتج (ubuntu:24.04، بعد ما الملف اتنسخ في ~/.bash_aliases؛ اتشالت سطور تحذير job control اللي bash -ic بيطبعها من غير terminal)
$ bash -n ~/.bash_aliases; echo "exit=$?"
exit=0
$ shellcheck -s bash ~/.bash_aliases && echo shellcheck-clean
shellcheck-clean
$ bash -ic 'type up | head -1; cd ~/lab/a/b && up 2 && pwd; up x; echo "exit=$?"' 2>&1
up is a function
/home/ali/lab
up: محتاج رقم، مش «x»
exit=2
$ bash -ic 'cd ~/lab/p0 && bak notes.txt && ls; bak nofile; echo "exit=$?"' 2>&1
اتعملت notes.txt.bak-2026-12-23-114951
notes.txt
notes.txt.bak-2026-12-23-114951
bak: مفيش ملف اسمه «nofile»
exit=1
$ bash -ic 'cd ~/lab/p0; mkcd new/dir && pwd; cd /tmp && up 0 && pwd; mkcd /proc/x; echo "exit=$?"' 2>&1
/home/ali/lab/p0/new/dir
/tmp
mkdir: cannot create directory ‘/proc/x’: No such file or directory
exit=1
~~~

**هتشوف إيه:** في أي ترمنال جديد الـ ١٠ اختصارات والتلات فانكشنز جاهزين: [[up 2]] بيطلعك فولدرين، و [[bak]] بيعمل نسخة بالتاريخ والساعة جنب الملف، و [[mkcd]] بيعمل الفولدر ويدخلك.

**كل جزء بيعمل إيه:**
- **الـ aliases:** أوامر ثابتة من غير arguments في النص، فالـ alias كفاية. [[gs]] و [[gl]] و [[gd]] لـ git، و [[ports]] بيوريك مين سامع على أنهي بورت، و [[dfh]] بيخبّي الديسكات الوهمية ([[tmpfs]] و [[overlay]]).
- **[[up]]:** [[$__{1:-1}]] يعني «لو مفيش رقم خد 1». الـ regex [[^[0-9]+$]] بيرفض أي حاجة مش رقم برسالة وكود 2. اللوب بيلزق [[../]] N مرة، و [[$__{p:-.}]] بيخلي [[up 0]] يفضل مكانه بدل ما [[cd ""]] يعمل حاجة غريبة.
- **[[bak]]:** بيتأكد إن الملف موجود، و [[cp -p]] بيحافظ على الصلاحيات والوقت بتوع الأصل، و [[date +%F-%H%M%S]] بيخلّي كل نسخة باسم مختلف حتى لو عملت اتنين في نفس اليوم.
- **[[--]]** قبل المسارات في [[mkdir]] و [[cd]] و [[cp]]: لو اسم الملف بادئ بـ [[-]] ميتفهمش خيار.
- **[[|| return]]** بعد [[cd]]: shellcheck نبّه (SC2164) إن الـ cd ممكن يفشل، فالفانكشن بترجع بكود الفشل بدل ما تكمّل كأن مفيش حاجة.

**الغلطة الشائعة:** تعمل [[up]] كـ alias أو كسكربت: الـ alias مياخدش N في النص، والسكربت هيعمل cd جوه نفسه ويموت وانت مكانك. اللي بيغيّر فولدر الترمنال لازم يبقى function.` },
        { lvl: 'صغير', t: R`أكتر أوامرك`, what: R`[[topcmds.sh N]] بيقرا [[~/.bash_history]] (من غير سطور [[#]] اللي فيها الوقت)، ويشيل [[sudo]] من أول الأمر، ويطبع أكتر N أوامر وعددهم ونسبتهم. من درس «history».`, done: R`[[./topcmds.sh 5]] بيطبع ٥ سطور، و [[sudo apt]] بتتعد [[apt]]. ونسب أول ٥ مجموعها أقل من ١٠٠، ونسب كل الأوامر مجموعها حوالي ١٠٠ (ممكن تطلع ١٠٠.١ من تقريب كل نسبة لرقم عشري واحد). و [[./topcmds.sh]] من غير رقم بيستخدم ١٠.`, sol: R`~~~bash topcmds.sh
#!/usr/bin/env bash
# topcmds.sh [N]: أكتر N أوامر في ~/.bash_history ونسبة كل واحد (الافتراضي 10)
set -euo pipefail
n=$__{1:-10}
[[ $n =~ ^[1-9][0-9]*$ ]] || { echo "الاستخدام: $0 [N]" >&2; exit 2; }
hist=$__{HISTFILE:-$HOME/.bash_history}
[[ -s $hist ]] || { echo "مفيش history في $hist" >&2; exit 1; }

awk '
  /^#[0-9]+$/ { next }                       # سطر وقت من HISTTIMEFORMAT
  { sub(/^[ \t]*(sudo[ \t]+)?/, "") }        # شيل المسافات و sudo من الأول: sudo apt = apt
  NF { c[$1]++; total++ }
  END { for (k in c) printf "%5d  %5.1f%%  %s\n", c[k], 100 * c[k] / total, k }
' "$hist" | sort -k1,1nr -k3,3 | head -n "$n"
~~~

~~~text الناتج (على history تجربة فيها سطور وقت و sudo)
$ HISTFILE=./hist ./topcmds.sh 5
    4   30.8%  git
    3   23.1%  apt
    2   15.4%  ls
    1    7.7%  cd
    1    7.7%  docker
$ HISTFILE=./hist ./topcmds.sh 5 | awk '{s+=$2} END {print s"%"}'
84.7%
$ HISTFILE=./hist ./topcmds.sh | awk '{s+=$2} END {print NR" سطر، "s"%"}'
7 سطر، 100.1%
$ HISTFILE=./hist ./topcmds.sh x; echo "exit=$?"
الاستخدام: ./topcmds.sh [N]
exit=2
$ HISTFILE=./nothing ./topcmds.sh; echo "exit=$?"
مفيش history في ./nothing
exit=1
~~~

**هتشوف إيه:** جدول صغير: العدد، والنسبة من كل الأوامر، واسم الأمر، مترتب من الأكتر. [[sudo apt update]] و [[sudo apt install]] اتعدوا ٣ مع [[apt list]]، وسطر [[sudo]] لوحده اتعد [[sudo]] عادي (مش فاضي).

**كل جزء بيعمل إيه:**
- **[[n=$__{1:-10}]] والـ regex:** الافتراضي ١٠، وأي حاجة مش رقم موجب بترجع 2 برسالة الاستخدام.
- **[[HISTFILE]]:** السكربت بيقرا [[$__{HISTFILE:-$HOME/.bash_history}]]، فتقدر تجرّبه على ملف تجربة من غير ما تلمس الـ history بتاعك (زي الناتج فوق).
- **[[/^#[0-9]+$/ { next }]]:** سطور الوقت اللي [[HISTTIMEFORMAT]] بيكتبها في الملف بتتخطّى.
- **[[sub(/^[ \t]*(sudo[ \t]+)?/, "")]]:** بيشيل المسافات اللي في الأول و [[sudo ]] لو موجودة، فالخانة الأولى بقت اسم الأمر الحقيقي. ([[sudo]] لوحدها مفيش بعدها مسافة فبتفضل.)
- **[[c[$1]++; total++]]:** عدّاد لكل أمر وعدّاد للكل، وفي [[END]] النسبة = العدد ÷ الكل × ١٠٠.
- **[[sort -k1,1nr -k3,3]]:** بالعدد من الكبير، ولو اتساووا بالاسم أبجديًا، فالناتج ثابت كل مرة.

**ليه ١٠٠.١:** كل نسبة متقرّبة لرقم عشري واحد (٧.٦٩ بقت ٧.٧)، ولما تجمع كذا رقم متقرّب الفرق بيتجمّع. ده طبيعي في أي جدول نسب.

**الغلطة الشائعة:** تقرا [[history]] بدل الملف: [[history]] builtin جوه الترمنال التفاعلي، وجوه سكربت هيطلع فاضي. والتانية إنك تعد [[$2]] من [[history]] وفيه وقت، فالأمر الأشهر يطلع تاريخ النهارده.` },
        { lvl: 'متوسط', t: R`[[loadenv]]: حمّل .env صح`, what: R`فانكشن [[loadenv FILE VAR...]]: بتتجاهل السطور الفاضية والتعليقات، وبتشيل [[\r]] لو الملف جاي من ويندوز، وبتعمل export لكل متغير، وبتطلع بغلط لو أي VAR من اللي طلبتهم مش موجود. من دروس «export و env» و «alias و .bashrc».`, done: R`ملف بنهايات ويندوز ([[printf 'PORT=3000\r\n']]) بعد [[loadenv .env PORT]] [[printf '%s' "$PORT" | od -c]] مفيهوش [[\r]]. و [[loadenv .env DB_URL]] من غير DB_URL بيطبع اسمه ويرجع 1. و [[bash -c 'echo $PORT']] بعدها بيطبع 3000.`, sol: R`~~~bash loadenv.sh
# loadenv FILE [VAR...]: حمّل ملف .env وصدّر متغيراته، واتأكد إن الـ VARs المطلوبة موجودة
# بنقرا سطر سطر بدل source: الملف بيانات مش كود، و source بينفّذ $(...) وبيسيب \r
loadenv() {
  local file=$__{1-} line key val missing=0
  [[ -f $file ]] || { echo "loadenv: مفيش ملف «$file»" >&2; return 1; }
  shift
  while IFS= read -r line || [[ -n $line ]]; do
    line=$__{line%$'\r'}                              # نهاية سطر ويندوز
    [[ $line =~ ^[[:space:]]*(#|$) ]] && continue   # فاضي أو تعليق
    line=$__{line#export }
    key=$__{line%%=*} val=$__{line#*=}
    if [[ $line != *=* || ! $key =~ ^[A-Za-z_][A-Za-z0-9_]*$ ]]; then
      echo "loadenv: سطر مش مفهوم: $line" >&2; continue
    fi
    if [[ $val =~ ^\"(.*)\"$ || $val =~ ^\'(.*)\'$ ]]; then val=$__{BASH_REMATCH[1]}; fi
    export "$key=$val"
  done < "$file"
  for key; do
    [[ -n $__{!key-} ]] || { echo "loadenv: $key مش موجود في $file" >&2; missing=1; }
  done
  return "$missing"
}
~~~

~~~text الناتج (ملف .env بنهايات ويندوز ومن غير سطر جديد في الآخر)
$ printf 'PORT=3000\r\n# الإعدادات\r\n\r\nexport NAME="My Shop"\r\nDEBUG=1' > .env
$ set -a; . ./.env; set +a; printf '%s' "$PORT" | od -c | head -1
./.env: line 3: $'\r': command not found
0000000   3   0   0   0  \r
$ source loadenv.sh; loadenv .env PORT; echo "exit=$?"; printf "%s" "$PORT" | od -c | head -1
exit=0
0000000   3   0   0   0
$ echo "<$NAME> <$DEBUG>"
<My Shop> <1>
$ loadenv .env PORT DB_URL 2>&1; echo "exit=$?"
loadenv: DB_URL مش موجود في .env
exit=1
$ bash -c 'echo $PORT'
3000
$ printf 'PORT=3000\nTOKEN=$(touch hacked)\n2BAD=x\n' > .env2
$ loadenv .env2; echo "<$TOKEN>"; ls hacked 2>&1
loadenv: سطر مش مفهوم: 2BAD=x
<$(touch hacked)>
ls: cannot access 'hacked': No such file or directory
~~~

**هتشوف إيه:** الطريقة العادية ([[set -a; .]]) ساعتها [[PORT]] فيه [[\r]] في الآخر (باين في [[od -c]]) والسطر الفاضي طلّع غلط. [[loadenv]] طلّع [[3 0 0 0]] بس، وفك الـ quotes حوالين [[My Shop]]، وقرا آخر سطر مع إنه من غير newline، ولما DB_URL مش موجود قال اسمه ورجع 1، و [[bash -c]] (عملية ابن) شاف [[PORT]] يعني اتعمله export فعلًا.

**كل جزء بيعمل إيه:**
- **[[while IFS= read -r line]] ومعاه [[-n $line]] بعد [[||]]:** بيقرا سطر سطر من غير ما يشيل مسافات ([[IFS=]]) أو يفك backslash ([[-r]])، والجزء بعد [[||]] بيمسك آخر سطر لو الملف مخلّص من غير newline (من غيره [[DEBUG=1]] كان هيضيع).
- **[[$__{line%$'\r'}]]:** بيشيل [[\r]] من آخر السطر لو موجودة.
- **أول [[continue]]:** الـ regex بيمسك سطر كله مسافات أو بادئ بـ [[#]]، فالفاضي والتعليق بيتخطّوا.
- **[[$__{line#export }]]:** بيقبل الشكل [[export NAME=...]] اللي ناس كتير بتكتبه.
- **[[key=$__{line%%=*}]] و [[val=$__{line#*=}]]:** الاسم قبل أول [[=]]، والقيمة كل اللي بعده (فقيمة فيها [[=]] زي connection string بتفضل سليمة).
- **التحقق من الاسم:** لازم حرف أو [[_]] في الأول وبعدين حروف وأرقام، فـ [[2BAD]] بيترفض برسالة بدل ما [[export]] يطلّع غلط مش مفهوم.
- **[[$__{BASH_REMATCH[1]}]]:** لو القيمة بين علامتين مزدوجتين أو مفردتين بناخد اللي جوه بس.
- **[[export "$key=$val"]]:** القيمة بتتحط زي ما هي، مبتتنفّذش. علشان كده [[$(touch hacked)]] فضل نص وملف [[hacked]] متعملش، عكس [[source]] اللي كان هينفّذه.
- **[[$__{!key-}]]:** indirect expansion: قيمة المتغير اللي **اسمه** جوه [[key]]. والـ [[-]] بتمنع غلط لو شغّال بـ [[set -u]].

**الغلطة الشائعة:** تحط [[loadenv]] في سكربت وتشغّله ([[bash loadenv.sh]]) وتستنى المتغيرات في الترمنال: هتتعمل في العملية دي وتموت معاها. لازم [[source loadenv.sh]] (أو تحطه في [[.bashrc]]) عشان الفانكشن تشتغل جوه الشل بتاعك.` },
        { lvl: 'متوسط', t: R`[[cheat]]: ورقة الغش بتاعتك`, what: R`[[cheat CMD]] بيطبع ملاحظاتك انت من [[~/cheats/CMD.md]] لو موجودة، ولو لأ يجرّب [[tldr CMD]]، ولو مش متسطّب يطبع أول ٣٠ سطر من [[CMD --help]]. و [[cheat -e CMD]] بيفتح ملفك في المحرر. من درس «man / --help».`, done: R`أمر ليه ملف عندك بيطبع ملفك. أمر ملوش ملف ولا tldr بيطبع أول ٣٠ سطر من [[--help]]. أمر مش موجود خالص بيقول كده ويخرج 1. و [[-e]] بيعمل الملف لو مش موجود.`, sol: R`~~~bash ~/bin/cheat
#!/usr/bin/env bash
# cheat [-e] CMD: ملاحظاتي من ~/cheats/CMD.md، وإلا tldr، وإلا أول 30 سطر من --help
set -uo pipefail
dir=$__{CHEAT_DIR:-$HOME/cheats}
edit=0
if [[ $__{1-} == -e ]]; then edit=1; shift; fi
cmd=$__{1-}
[[ -n $cmd ]] || { echo "الاستخدام: cheat [-e] CMD" >&2; exit 2; }
file=$dir/$cmd.md

if (( edit )); then
  mkdir -p -- "$dir"
  [[ -f $file ]] || printf '# %s\n\n' "$cmd" > "$file"
  exec "$__{EDITOR:-nano}" "$file"
fi

if [[ -f $file ]]; then
  cat -- "$file"
elif command -v tldr >/dev/null 2>&1 && tldr "$cmd" 2>/dev/null; then
  :
elif command -v -- "$cmd" >/dev/null 2>&1; then
  "$cmd" --help </dev/null 2>&1 | head -n 30
else
  echo "cheat: مفيش أمر اسمه «$cmd» ولا ملاحظات ليه" >&2
  exit 1
fi
exit 0
~~~

~~~text الناتج
$ printf '# tar\nفك: tar -xzf file.tar.gz -C dir\nاعمل: tar -czf out.tar.gz dir/\n' > ~/cheats/tar.md
$ cheat tar
# tar
فك: tar -xzf file.tar.gz -C dir
اعمل: tar -czf out.tar.gz dir/
$ cheat rsync | head -3; cheat rsync | wc -l
rsync  version 3.2.8  protocol version 31
Copyright (C) 1996-2026 by Andrew Tridgell, Wayne Davison, and others.
Web site: https://rsync.samba.org/
30
$ cheat nosuchcmd; echo "exit=$?"
cheat: مفيش أمر اسمه «nosuchcmd» ولا ملاحظات ليه
exit=1
$ EDITOR=cat cheat -e jq; ls ~/cheats
# jq

jq.md
tar.md
$ cheat; echo "exit=$?"
الاستخدام: cheat [-e] CMD
exit=2
~~~

~~~text فرع tldr (الـ lab مفيهوش tldr، فحطّينا سكربت وهمي اسمه tldr في ~/bin عشان نتأكد من الترتيب بس)
$ cheat rsync
(tldr وهمي للتجربة) صفحة rsync
~~~

**هتشوف إيه:** ملاحظاتك انت الأول ([[tar]])، ولو مفيش يجرّب tldr، ولو مش موجود أول ٣٠ سطر من [[--help]] بالظبط ([[wc -l]] = 30)، وأمر مش موجود خالص برسالة وكود 1. و [[-e]] عمل [[jq.md]] بعنوان جاهز وفتحه (هنا [[EDITOR=cat]] بدل nano عشان التجربة تخلص لوحدها).

**كل جزء بيعمل إيه:**
- **[[CHEAT_DIR]]:** الفولدر الافتراضي [[~/cheats]]، وتقدر تغيّره من غير ما تعدّل السكربت.
- **[[-e]]:** لو أول argument [[-e]] نشيله بـ [[shift]] ونفتكر إننا في وضع التعديل. [[exec]] بيستبدل السكربت بالمحرر، فلما تقفل المحرر ترجع للترمنال على طول.
- **الترتيب بـ [[if / elif]]:** ملفك، وبعدين [[command -v tldr && tldr "$cmd"]] (لو tldr موجود **ونجح**؛ لو ملوش صفحة للأمر بيكمّل للي بعده)، وبعدين [[command -v -- "$cmd"]] يعني الأمر موجود، فنطبع [[--help]].
- **[[</dev/null]] و [[2>&1]]:** أمر ممكن يستنى input أو يطبع المساعدة على stderr، فالأول بيمنعه يعلّق والتاني بيخليه يعدّي على [[head]].
- **[[exit 0]] في الآخر:** [[head -n 30]] بيقفل بدري، والأمر اللي قبله ممكن ياخد SIGPIPE، فمع [[pipefail]] كود الخروج كان هيطلع غلط مع إن كل حاجة تمام.

**الغلطة الشائعة:** تخلي [[cheat -e]] يفتح [[$EDITOR]] من غير قيمة افتراضية: على سيرفر [[EDITOR]] مش متعرّف، فـ [[exec ""]] هيقع. [[$__{EDITOR:-nano}]] بيحل ده.` },
        { lvl: 'كبير', t: R`dotfiles في repo وسكربت تركيب`, what: R`فولدر [[~/dotfiles]] (git repo) فيه [[bash_aliases]] و [[bashrc.local]] و [[inputrc]]، و [[install.sh]] بـ [[set -euo pipefail]]: لكل ملف، لو فيه ملف حقيقي مكانه ياخد منه نسخة [[.bak-DATE]] وبعدين يعمل symlink، ويضيف سطر [[source ~/.bashrc.local]] لـ [[.bashrc]] **مرة واحدة بس** ([[grep -qxF]])، ويعمل [[bash -n]] على كل ملف قبل ما يربطه، وفيه [[--dry-run]] ولوج. من دروس الوحدة كلها ودروس الملفات والـ [[ln -s]].`, done: R`تشغيل [[install.sh]] مرتين: التانية بتطبع «كله مظبوط» ومبتعملش نسخ احتياطي جديدة، و [[grep -c 'bashrc.local' ~/.bashrc]] بيطبع 1. ملف فيه syntax error بيوقف التركيب قبل ما يغيّر حاجة. [[--dry-run]] مبيغيّرش [[ls -la ~]]. وجرّبه في container جديد ([[docker run --rm -it ubuntu:24.04]] وانسخ الفولدر): ترمنال جديد بيفتح من غير أخطاء والاختصارات شغالة.`, ext: R`زوّد [[uninstall.sh]] بيرجّع النسخ الاحتياطي، أو ملفات خاصة بكل جهاز ([[bashrc.$(hostname)]])، أو GitHub Action بيعمل [[bash -n]] و [[shellcheck]] على كل push.`, sol: R`~~~bash ~/dotfiles/install.sh
#!/usr/bin/env bash
# install.sh [--dry-run]: يربط ملفات ~/dotfiles في الـ home بأمان، ويتشغّل كذا مرة من غير ضرر
set -euo pipefail
DOT=$(cd -- "$(dirname -- "$0")" && pwd)
DRY=0
[[ $__{1-} == --dry-run ]] && DRY=1
LOG=$DOT/install.log
stamp=$(date +%F-%H%M%S)
changed=0
files=(bash_aliases bashrc.local inputrc)

log() { echo "$*"; (( DRY )) || printf '%s %s\n' "$(date '+%F %T')" "$*" >> "$LOG"; }
run() { if (( DRY )); then echo "  [dry-run] $*"; else "$@"; fi; }

# ١) افحص كل الملفات قبل أي تغيير: غلطة في ملف = مفيش حاجة تتغيّر
for f in "$__{files[@]}"; do
  [[ -f $DOT/$f ]] || { echo "ناقص $DOT/$f، مفيش حاجة اتغيّرت" >&2; exit 1; }
  [[ $f == inputrc ]] && continue          # inputrc مش bash
  bash -n "$DOT/$f" || { echo "syntax error في $f، مفيش حاجة اتغيّرت" >&2; exit 1; }
done

# ٢) اربط كل ملف، وخد نسخة من أي ملف حقيقي مكانه
for f in "$__{files[@]}"; do
  src=$DOT/$f dst=$HOME/.$f
  if [[ -L $dst && $(readlink -- "$dst") == "$src" ]]; then
    continue                                # مربوط صح من قبل
  fi
  if [[ -e $dst || -L $dst ]]; then
    run mv -- "$dst" "$dst.bak-$stamp"
    log "نسخة احتياطي: $dst.bak-$stamp"
  fi
  run ln -s -- "$src" "$dst"
  log "ربط: $dst -> $src"
  changed=1
done

# ٣) سطر الـ source في .bashrc مرة واحدة بس
line='[ -f ~/.bashrc.local ] && . ~/.bashrc.local'
if ! grep -qxF -- "$line" "$HOME/.bashrc" 2>/dev/null; then
  if (( DRY )); then echo "  [dry-run] هيتضاف لـ .bashrc: $line"
  else printf '\n%s\n' "$line" >> "$HOME/.bashrc"; fi
  log "اتضاف سطر source لـ .bashrc"
  changed=1
fi

(( changed )) || echo "كله مظبوط، مفيش حاجة اتغيّرت"
~~~

~~~text الملفات اللي في الـ repo
~/dotfiles/
├── bash_aliases     # ll و la و .. و mkcd
├── bashrc.local     # HISTCONTROL و HISTSIZE و HISTTIMEFORMAT و histappend و EDITOR
├── inputrc          # $include /etc/inputrc، والسهم لفوق بيدوّر باللي كتبته
└── install.sh
~~~

~~~text الناتج (جلسة واحدة في home تجربة فيه .inputrc قديم؛ الـ home كان ~/lab/p4/home والمسارات متقصّرة لـ /home/ali، واتشالت سطور تحذير job control بتاعة bash -ic)
$ cd ~/dotfiles && git init -q && git -c user.name=lab -c user.email=lab@example.com add . && git -c user.name=lab -c user.email=lab@example.com commit -qm "dotfiles" && git log --oneline; cd ~
3185788 dotfiles
$ ls -la ~ > ../before.txt; ~/dotfiles/install.sh --dry-run | grep -c dry-run; ls -la ~ > ../after.txt; diff ../before.txt ../after.txt && echo "dry-run مغيّرش حاجة"
5
dry-run مغيّرش حاجة
$ ~/dotfiles/install.sh
ربط: /home/ali/.bash_aliases -> /home/ali/dotfiles/bash_aliases
ربط: /home/ali/.bashrc.local -> /home/ali/dotfiles/bashrc.local
نسخة احتياطي: /home/ali/.inputrc.bak-2026-12-23-115040
ربط: /home/ali/.inputrc -> /home/ali/dotfiles/inputrc
اتضاف سطر source لـ .bashrc
$ ~/dotfiles/install.sh
كله مظبوط، مفيش حاجة اتغيّرت
$ ls -a ~ | grep -c bak; grep -c bashrc.local ~/.bashrc
1
1
$ bash -ic 'type ll; type mkcd | head -1; echo $HISTSIZE; bind -v | grep completion-ignore-case' 2>&1
ll is aliased to $__btls -lah'
mkcd is a function
10000
set completion-ignore-case on
$ echo 'if then' >> ~/dotfiles/bashrc.local
(هنا شيلنا الـ link ورجّعنا ~/.bash_aliases ملف عادي، نسخة من ملف المشروع الأول، عشان نشوف هيتلمس ولا لأ)
$ ~/dotfiles/install.sh; echo "exit=$?"; test -L ~/.bash_aliases || echo "~/.bash_aliases لسه ملف عادي"
/home/ali/dotfiles/bashrc.local: line 7: syntax error near unexpected token $__btthen'
/home/ali/dotfiles/bashrc.local: line 7: $__btif then'
syntax error في bashrc.local، مفيش حاجة اتغيّرت
exit=1
~/.bash_aliases لسه ملف عادي
~~~

~~~text container جديد (docker run --rm ubuntu:24.04، والفولدر متنسخ فيه)
ربط: /root/.bash_aliases -> /root/dotfiles/bash_aliases
ربط: /root/.bashrc.local -> /root/dotfiles/bashrc.local
ربط: /root/.inputrc -> /root/dotfiles/inputrc
اتضاف سطر source لـ .bashrc
ll is aliased to $__btls -lah'
mkcd is a function
HISTSIZE=10000
كله مظبوط، مفيش حاجة اتغيّرت
~~~

**هتشوف إيه:** أول تشغيل بيربط التلات ملفات ويحفظ [[.inputrc]] القديم باسم فيه التاريخ، والتاني بيقول «كله مظبوط» من غير نسخ جديدة، والسطر في [[.bashrc]] موجود مرة واحدة. ترمنال جديد فيه الاختصارات والـ HISTSIZE الجديد وإعداد [[inputrc]]. ولو أي ملف فيه غلط مفيش ولا حاجة بتتغيّر. وفي container فاضي كل ده اشتغل من أول مرة.

**كل جزء بيعمل إيه:**
- **[[DOT=$(cd -- "$(dirname -- "$0")" && pwd)]]:** المسار الكامل لفولدر السكربت، فيشتغل سواء شغّلته من جوه الفولدر أو من برّه.
- **[[log]] و [[run]]:** [[run]] في وضع [[--dry-run]] بيطبع الأمر بدل ما ينفّذه، و [[log]] بيطبع دايمًا وبيكتب في [[install.log]] بس لو مش dry-run. كده كل الأوامر اللي بتغيّر حاجة بتعدّي من مكان واحد.
- **الخطوة ١ (الفحص قبل أي تغيير):** لوب منفصل بيتأكد إن كل ملف موجود وبيعمل [[bash -n]] على ملفات bash (والـ inputrc مش bash فبيتخطّاه). لو حاجة غلط بيخرج قبل ما يلمس الـ home، وده اللي حصل في تجربة الـ syntax error.
- **الخطوة ٢ (الربط):** لو [[~/.X]] أصلًا link رايح للملف الصح ([[readlink]]) نتخطّاه، وده اللي بيخلّي التشغيل التاني ميعملش حاجة. لو فيه أي حاجة تانية مكانه (ملف أو link قديم) بننقلها لـ [[.bak-التاريخ]] الأول، وبعدين [[ln -s]].
- **الخطوة ٣ ([[grep -qxF]]):** [[-x]] السطر كله لازم يطابق، و [[-F]] النص حرفيًا مش regex (السطر فيه نقط وأقواس مربعة)، و [[-q]] من غير طباعة. لو مش موجود بس بنضيفه، فمهما شغّلته يفضل مرة واحدة. والسطر نفسه بيبدأ بـ [[-f]] فمبيقعش لو الملف اتشال.
- **[[changed]]:** لو ولا خطوة غيّرت حاجة بيطبع «كله مظبوط».

**الغلطة الشائعة:** تعمل [[>>]] للسطر في [[.bashrc]] من غير ما تتأكد إنه موجود: كل مرة تشغّل السكربت السطر بيتكرر، والـ bashrc بيتحمّل الملف ٥ مرات. والتانية إنك تفحص الملف وتربطه في نفس اللوب: ملف رقم ٣ فيه غلط بعد ما الأولين اتربطوا، والـ home يفضل نص متغيّر.` },
        { lvl: 'فكرة', t: R`مساعد الترمنال`, what: R`حاجة بتراقب الـ history بتاعك وتقترح: أوامر طويلة بتكتبها كتير محتاجة alias، وأوامر بتغلط فيها كتير (زي [[gti]])، وتطبع اقتراح أسبوعي.`, done: R`كل أسبوع بتطلعلك ٣ اقتراحات alias حقيقية من استخدامك، وتقدر تقبل واحد فيتضاف لـ [[~/.bash_aliases]] لوحده.`, ext: R`خلّيه يحسب الوقت اللي وفّرته (عدد الحروف × عدد المرات)، أو يكتشف الأوامر اللي فيها باسوردات في الـ history وينبّهك تمسحها.`, sol: R`~~~bash suggest.sh
#!/usr/bin/env bash
# suggest.sh [--accept N]: ٣ اقتراحات alias من الـ history، وأوامر بتغلط في كتابتها
set -euo pipefail
hist=$__{HISTFILE:-$HOME/.bash_history}
aliases=$__{ALIASES:-$HOME/.bash_aliases}
min=$__{MIN_LEN:-15}             # أقصر أمر يستاهل alias
touch -- "$aliases"

# الأوامر الطويلة اللي اتكررت ٣ مرات أو أكتر، مترتبة بالحروف اللي هتتوفّر
candidates() {
  awk -v min="$min" '
    /^#[0-9]+$/ { next }
    { sub(/^[ \t]+/, "") }
    length($0) >= min { c[$0]++ }
    END { for (k in c) if (c[k] >= 3) printf "%d\t%d\t%s\n", c[k] * (length(k) - 4), c[k], k }
  ' "$hist" | sort -t$'\t' -k1,1nr |
  while IFS=$'\t' read -r saved n cmd; do
    grep -qF -- "='$(quote "$cmd")'" "$aliases" && continue   # متعمله alias قبل كده
    printf '%s\t%s\t%s\n' "$saved" "$n" "$cmd"
  done | head -3
}

# اسم مقترح: أول حرف من أول ٤ كلمات (docker compose logs -f api -> dcla)
name_for() {
  local name
  name=$(awk '{ n = ""; for (i = 1; i <= NF && i <= 4; i++) { w = $i; gsub(/[^a-zA-Z]/, "", w); n = n substr(w, 1, 1) } print tolower(n) }' <<< "$1")
  while type -t "$name" >/dev/null 2>&1 || grep -q "^alias $name=" "$aliases"; do name+=2; done
  echo "$name"
}

# جوه '...' العلامة ' بتتكتب '\'' (اقفل، علامة متهرّبة، افتح)
quote() { local q="'\\''"; printf "%s" "$__{1//\'/$q}"; }

sorted() { grep -o . <<< "$1" | sort | tr -d '\n'; }

if [[ $__{1-} == --accept ]]; then
  pick=$__{2:?اكتب رقم الاقتراح}
  line=$(candidates | sed -n "$__{pick}p")
  [[ -n $line ]] || { echo "مفيش اقتراح رقم $pick" >&2; exit 1; }
  cmd=$__{line#*$'\t'*$'\t'}
  new="alias $(name_for "$cmd")='$(quote "$cmd")'"
  printf '%s\n' "$new" >> "$aliases"
  bash -n "$aliases" && echo "اتضاف لـ $aliases: $new"
  exit 0
fi

echo "== اقتراحات alias"
i=0
while IFS=$'\t' read -r saved n cmd; do
  i=$((i + 1))
  echo "$i) $cmd  ($n مرات) -> alias $(name_for "$cmd")  (هيوفّر حوالي $saved حرف)"
done < <(candidates)
(( i )) || echo "مفيش أوامر طويلة متكررة لسه"

echo "== أوامر بتغلط في كتابتها"
awk '/^#[0-9]+$/ { next } { print $1 }' "$hist" | sort | uniq -c |
while read -r n w; do
  (( n >= 2 )) || continue
  type -t "$w" >/dev/null 2>&1 && continue                 # أمر حقيقي
  for real in git ls cd docker npm grep sudo ssh; do
    [[ $w != "$real" && $(sorted "$w") == "$(sorted "$real")" ]] && echo "«$w» اتكتبت $n مرات، غالبًا قصدك $real"
  done
done
echo "(اقبل اقتراح بـ: $0 --accept رقمه)"
~~~

~~~text الناتج (على history تجربة، والـ aliases في ملف تجربة)
$ export HISTFILE=./hist ALIASES=./aliases
$ ./suggest.sh
== اقتراحات alias
1) ssh deploy@lab-web 'tail -f /var/log/app.log'  (3 مرات) -> alias sdtf  (هيوفّر حوالي 123 حرف)
2) docker compose logs -f api  (4 مرات) -> alias dclf  (هيوفّر حوالي 88 حرف)
3) kubectl get pods -n shop-staging  (3 مرات) -> alias kgpn  (هيوفّر حوالي 84 حرف)
== أوامر بتغلط في كتابتها
«gti» اتكتبت 2 مرات، غالبًا قصدك git
(اقبل اقتراح بـ: ./suggest.sh --accept رقمه)
$ ./suggest.sh --accept 1; cat aliases
اتضاف لـ ./aliases: alias sdtf='ssh deploy@lab-web '\''tail -f /var/log/app.log'\'''
alias sdtf='ssh deploy@lab-web '\''tail -f /var/log/app.log'\'''
$ bash -c "shopt -s expand_aliases; . ./aliases; alias sdtf"
alias sdtf='ssh deploy@lab-web '\''tail -f /var/log/app.log'\'''
$ ./suggest.sh | sed -n "1,3p"
== اقتراحات alias
1) docker compose logs -f api  (4 مرات) -> alias dclf  (هيوفّر حوالي 88 حرف)
2) kubectl get pods -n shop-staging  (3 مرات) -> alias kgpn  (هيوفّر حوالي 84 حرف)
$ ./suggest.sh --accept 9; echo "exit=$?"
مفيش اقتراح رقم 9
exit=1
~~~

**هتشوف إيه:** أطول ٣ أوامر بتكررها، مترتبين بالحروف اللي هتوفّرها، وكل واحد باسم alias مقترح. الأمر اللي فيه [[gti]] اتمسك. ولما قبلت الاقتراح الأول اتضاف للملف واختفى من الاقتراحات.

**كل جزء بيعمل إيه:**
- **[[candidates]]:** awk بيعد كل سطر طوله ١٥ حرف أو أكتر (من غير سطور الوقت)، وبيطلّع اللي اتكرر ٣ مرات أو أكتر، والترتيب بـ «المرات × (الطول - ٤)» يعني تقريبًا الحروف اللي هتتوفّر لو الـ alias ٤ حروف. وبعدها لوب بيشيل أي أمر متعمله alias قبل كده.
- **[[name_for]]:** أول حرف من أول ٤ كلمات (بعد ما نشيل أي حاجة مش حروف). ولو الاسم ده أمر موجود ([[type -t]]) أو alias عندك، بيزوّد [[2]].
- **[[quote]]:** جوه quotes مفردة مفيش أي هروب، فالعلامة [[']] نفسها بتتكتب [[']] (اقفل) + [[\']] + [[']] (افتح). ده اللي خلّى الأمر اللي فيه [[tail -f ...]] بين quotes يتسجّل صح.
- **[[--accept N]]:** بياخد سطر رقم N من نفس الاقتراحات، ويضيف الـ alias، ويعمل [[bash -n]] على الملف عشان تعرف لو حاجة باظت.
- **الأخطاء الإملائية:** أول كلمة في كل سطر اتكررت مرتين وهي مش أمر موجود ([[type -t]] فشل)، ولو حروفها مترتبة = حروف أمر معروف مترتبة ([[gti]] و [[git]] الاتنين [[git]] بعد الترتيب) يبقى غالبًا غلطة كتابة. و [[$w != "$real"]] بيمنع إن أمر يطلع غلطة لنفسه (أول نسخة طلّعت «docker غالبًا قصدك docker» لأن docker مش متسطّب في الـ lab).

**كل أسبوع:** سطر cron زي [[0 9 * * 1 $HOME/bin/suggest.sh > $HOME/suggest.txt]] بيكتب الاقتراحات كل اتنين الصبح، وتقراها وتقبل اللي عاجبك.

**الغلطة الشائعة:** تكتب الأمر بين quotes من غير هروب. أول نسخة من السكربت كتبت [[alias sdtf='ssh deploy@lab-web 'tail -f /var/log/app.log'']]، و [[bash -n]] عدّاها لأنها syntax سليم، لكن لما الملف اتحمّل:

~~~text
./bad-al: line 1: alias: -f: not found
./bad-al: line 1: alias: /var/log/app.log: not found
alias sdtf='ssh deploy@lab-web tail'
~~~

يعني الـ alias اتعمل ناقص والباقي اتفهم أسماء aliases تانية. [[bash -n]] بيمسك الـ syntax بس، مش المعنى، فجرّب الـ alias نفسه بعد ما تضيفه.` },
      ],
      items: [
        {
          cmd: "export و env",
          title: "متغيرات البيئة",
          desc: R`متغيرات البيئة إعدادات بتتبعت لأي برنامج تشغّله: أنهي بورت، وأنهي قاعدة بيانات، و development ولا production. و [[$]] قبل الاسم بتجيب القيمة: [[$HOME]] فولدرك، و [[$PATH]] لستة الفولدرات اللي الشيل بيدوّر فيها على البرامج، مفصولة بـ [[:]].

[[export API_URL=http://localhost:3000]] بيعمل متغير والبرامج اللي هتشغّلها بعده تشوفه (في Node بـ [[process.env.API_URL]])، ومن غير مسافات حوالين [[=]]. ومن غير [[export]] المتغير بيفضل جوه الشيل بس والبرامج متشوفهوش. و [[env]] بيطبع كل متغيرات البيئة، ومع [[| grep NODE]] تدوّر على واحد.

المتغير بيعيش في الترمنال ده بس، ولما تقفله يروح. عشان يبقى دايم حطه في [[~/.bashrc]]، وللمشاريع استخدم ملف [[.env]].`,
          example: R`echo $HOME
echo $PATH
export API_URL=http://localhost:3000
env | grep NODE`,
          try: "اعمل export لمتغير، اطبعه، اقفل الترمنال وافتح تاني ولاحظ إنه راح.",
          ref: [
            { t: R`bash(1): ENVIRONMENT و export`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`Bash Reference Manual: Environment`, url: "https://www.gnu.org/software/bash/manual/html_node/Environment.html" },
            { t: R`env(1)`, url: "https://man7.org/linux/man-pages/man1/env.1.html" },
          ],
          pre: [
            { to: "bash/echo", why: R`echo $HOME هو أول أمر في الدرس` },
            { to: "bash/|", why: R`env | grep بيستخدم الـ pipe` },
          ],
          practice: [
            { lvl: 'سريع', t: R`**قارن وقيس:** الفرق بين متغير عادي ومتغير بيئة: [[X=1; bash -c 'echo "<$X>"']]، وبعدين [[export X=1; bash -c 'echo "<$X>"']].`, done: R`الأولى بتطبع [[<>]] (البرنامج الابن مشافش X)، والتانية بتطبع [[<1>]]. يعني [[export]] هو اللي بيخلّي البرامج اللي بتشغّلها (node و python و docker) تشوف المتغير.`, sol: R`~~~bash
X=1; bash -c 'echo "<$X>"'
export X=1; bash -c 'echo "<$X>"'
~~~

~~~text الناتج (ubuntu:24.04، bash 5.2)
$ X=1; bash -c 'echo "<$X>"'
<>
$ export X=1; bash -c 'echo "<$X>"'
<1>
~~~

**ليه كده:** [[X=1]] لوحده بيعمل متغير **في الشل ده بس**. أول ما تكتب [[bash -c]] انت بتشغّل برنامج جديد (عملية ابن)، والابن بياخد نسخة من **البيئة** (environment) بس، مش من كل متغيرات الشل. [[export]] بيعلّم المتغير إنه يتنسخ للبيئة، فالابن شافه. والعلامات [[<>]] حوالين المتغير بتخليك تشوف بعينك إنه فاضي بدل سطر فاضي ممكن متاخدش بالك منه. والـ quotes المفردة حوالين الكود بتمنع الشل بتاعك إنه يفك [[$X]] قبل ما [[bash -c]] يستلمه.

**الغلطة الشائعة:** تعمل [[X=1]] في الترمنال وتشغّل [[node app.js]] وتستغرب إن [[process.env.X]] فاضي. أي برنامج بتشغّله محتاج [[export]] (أو [[X=1 node app.js]] للأمر ده بس).` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** متغير لأمر واحد بس من غير ما يفضل في الشل: [[PORT=4000 python3 -c 'import os; print(os.environ["PORT"])']]، وبعدين [[echo "<$PORT>"]].`, done: R`الأول بيطبع 4000، والتاني بيطبع [[<>]]: المتغير وصل للأمر ده بس ومفضلش في الترمنال. ده اللي بتعمله لما تشغّل [[NODE_ENV=production npm start]].`, sol: R`~~~bash
PORT=4000 python3 -c 'import os; print(os.environ["PORT"])'
echo "<$PORT>"
~~~

~~~text الناتج
$ PORT=4000 python3 -c 'import os; print(os.environ["PORT"])'
4000
$ echo "<$PORT>"
<>
~~~

**ليه كده:** لما تكتب [[VAR=value]] قبل الأمر على نفس السطر، bash بيحط المتغير في بيئة **الأمر ده بس** وهو بيشغّله، ومبيعملوش في الشل نفسه. فـ python شافه (4000)، وبعد ما خلص الشل لسه معندوش [[PORT]]، فالـ echo طبع [[<>]].

**الغلطة الشائعة:** تكتبهم على سطرين ([[PORT=4000]] وبعدين [[python3 ...]]): كده بقى متغير شل عادي مش متصدّر، والبرنامج مش هيشوفه (زي التمرين اللي فات). أو تحط [[;]] بينهم ([[PORT=4000; npm start]]) بنفس النتيجة.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** في ترمنال تجربة (أو جوه [[( ... )]]) اكتب [[export PATH=~/bin]] وبعدين [[ls]]. صلّحه.`, done: R`طلع [[bash: ls: command not found]] والكود 127: انت مسحت كل المسارات القديمة. الصح [[export PATH="$HOME/bin:$PATH"]] بيزوّد قدامهم. ولو حصلت فعلًا افتح ترمنال جديد، أو اكتب [[export PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin]].`, sol: R`~~~bash
( export PATH=~/bin; ls; echo "exit=$?" )
( export PATH="$HOME/bin:$PATH"; ls -d /tmp; echo "exit=$?"; echo "$PATH" | cut -d: -f1-2 )
~~~

~~~text الناتج (اتجرّب في ترمنال تفاعلي)
$ ( export PATH=~/bin; ls; echo "exit=$?" )
bash: ls: command not found
exit=127
$ ( export PATH="$HOME/bin:$PATH"; ls -d /tmp; echo "exit=$?"; echo "$PATH" | cut -d: -f1-2 )
/tmp
exit=0
/home/ali/bin:/usr/local/sbin
~~~

**ليه كده:** [[PATH]] هو قايمة الفولدرات اللي bash بيدوّر فيها على أي أمر تكتبه. [[PATH=~/bin]] **استبدل** القايمة كلها بفولدر واحد، فـ [[ls]] (اللي في [[/usr/bin]]) مبقاش له أثر، والكود 127 معناه «الأمر مش موجود». النسخة الصح بتحط [[~/bin]] **قدام** القديم و [[:]] بينهم، فبيدوّر في فولدرك الأول وبعدين في الباقي، و [[cut -d: -f1-2]] بيوريك أول مسارين بس. والقوسين [[( ... )]] بيشغّلوا التجربة في subshell، فأي بوظان بيختفي أول ما تقفل القوس.

**الغلطة الشائعة:** تكتب السطر البايظ في [[~/.bashrc]] نفسه: كل ترمنال جديد هيفتح بايظ. ساعتها شغّل الأوامر بمسارها الكامل ([[/usr/bin/nano ~/.bashrc]]) وصلّح السطر، أو اكتب الـ PATH الافتراضي اللي في الـ done.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[run.sh]] بيحمّل [[.env]] بـ [[set -a; . ./.env; set +a]]، وبيتأكد إن المتغيرات المهمة موجودة بسطر زي [[: "$__{DB_URL:?missing}"]] قبل ما يكمّل، وبعدين يطبع [[env | grep -E '^(DB_URL|PORT)=']].`, done: R`من غير [[DB_URL]] في الملف، [[bash run.sh]] بيقف عند السطر ده برسالة فيها [[DB_URL: missing]] و [[echo $?]] = 1 ومبيطبعش حاجة بعدها. ومع [[DB_URL]] بيكمّل والـ grep بيطلّع السطرين، يعني المتغيرات بقت export للبرامج اللي السكربت هيشغّلها.`, sol: R`~~~bash run.sh
#!/usr/bin/env bash
# run.sh: يحمّل .env ويتأكد من المتغيرات المهمة قبل ما يكمّل
set -a; . ./.env; set +a
: "$__{DB_URL:?missing}"
: "$__{PORT:?missing}"
env | grep -E '^(DB_URL|PORT)=' | sort
~~~

~~~text الناتج (مرة من غير DB_URL ومرة بيه)
$ printf 'PORT=3000\n# DB_URL لسه مش متحط\n' > .env
$ bash run.sh; echo "exit=$?"
run.sh: line 4: DB_URL: missing
exit=1
$ printf 'PORT=3000\nDB_URL=postgres://app@localhost/shop\n' > .env
$ bash run.sh; echo "exit=$?"
DB_URL=postgres://app@localhost/shop
PORT=3000
exit=0
~~~

**ليه كده:**
- [[set -a]] بيخلّي أي متغير يتعمل بعده يتعمله export لوحده، فالسطور اللي في [[.env]] (اللي شكلها [[PORT=3000]]) بقت متغيرات بيئة. و [[set +a]] بيقفل الوضع ده تاني عشان باقي السكربت ميتأثرش.
- [[: "$__{DB_URL:?missing}"]]: الأمر [[:]] مبيعملش حاجة، بس bash لازم يفك الـ argument بتاعه الأول، و [[:?]] معناها «لو المتغير مش موجود أو فاضي اطبع الرسالة واقفل السكربت بكود 1». كده السكربت بيقع في أول سطر بدل ما يكمّل ويفشل بعدين في حتة مش مفهومة.
- [[env | grep]] بيثبت إن المتغيرات بقت في **البيئة** (يعني أي برنامج هيشغّله السكربت هيشوفها)، مش بس متغيرات شل.

**الغلطة الشائعة:** تنسى [[set -a]] وتكتب [[. ./.env]] بس: المتغيرات هتبقى موجودة في السكربت لكن [[node]] أو [[docker]] اللي بتشغّلهم مش هيشوفوها، و [[env | grep]] مش هيطلّع حاجة. وخلي بالك إن [[.]] بينفّذ الملف كود: سطر فيه [[$(...)]] هيتنفّذ، وملف بنهايات ويندوز هيحط [[\r]] في آخر كل قيمة (المشروع «loadenv» بيحل الاتنين). وshellcheck بيقول SC1091 (info) لأنه مش شايف [[.env]]؛ سطر [[# shellcheck source=/dev/null]] فوقه بيسكّته.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من [[env --help]] لاقي الفلاج اللي بيشغّل الأمر ببيئة فاضية، واللي بيشيل متغير واحد. جرّب [[env -i bash -c 'echo "<$HOME> <$PATH>"']] و [[X=1 env -u X bash -c 'echo "<$X>"']].`, done: R`[[-i]] و [[-u]]. الأولى طبعت [[<>]] للـ HOME، والـ PATH طلع [[/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin]] (ده الافتراضي اللي bash بيحطه لوحده)، والتانية طبعت [[<>]]. كده بتختبر سكربت كأنه شغال من cron اللي بيئته شبه فاضية.`, sol: R`~~~bash
env --help | grep -E '^ +-(i|u)'
env -i bash -c 'echo "<$HOME> <$PATH>"'
X=1 env -u X bash -c 'echo "<$X>"'
~~~

~~~text الناتج
$ env --help | grep -E '^ +-(i|u)'
  -i, --ignore-environment  start with an empty environment
  -u, --unset=NAME     remove variable from the environment
$ env -i bash -c 'echo "<$HOME> <$PATH>"'
<> </usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin>
$ X=1 env -u X bash -c 'echo "<$X>"'
<>
~~~

**ليه كده:** سطور الخيارات في [[--help]] بتبدأ بمسافات وبعدين [[-]] وحرف، فالـ regex [[^ +-(i|u)]] بيلاقي السطرين دول بس. [[env -i]] بيشغّل الأمر ببيئة فاضية تمامًا: مفيش HOME، و PATH اللي ظهر مش من بيئتك، ده قيمة افتراضية bash بيحطها لنفسه لما ميلاقيش PATH. و [[env -u X]] بيشيل متغير واحد بس من بيئة الأمر وسايب الباقي.

**الغلطة الشائعة:** تفتكر إن السكربت اللي اشتغل في الترمنال هيشتغل زي ما هو في cron أو systemd. هناك البيئة شبه فاضية، فـ [[env -i bash script.sh]] بيوريك المشكلة بدري (أوامر في [[~/bin]] مش لاقيها، أو [[$HOME]] فاضي).` },
          ],
          deep: {
            why: "البرامج محتاجة إعدادات: أنهي قاعدة بيانات تتصل بيها، وأنهي بورت، وشغالة development ولا production. متغيرات البيئة هي الطريقة اللي بتدّي بيها الإعدادات دي من غير ما تكتبها جوه الكود.",
            how: R`فيه نوعين متغيرات في الشيل، والفرق بينهم مهم.

لو كتبت [[NAME=Ali]] بس، المتغير بيبقى موجود جوه الشيل ده بس. أي برنامج تشغّله مش هيشوفه.

[[export NAME=Ali]] بيخليه «متغير بيئة»: كل برنامج تشغّله بعد كده بياخد نسخة منه. عشان كده لما تعمل [[export DATABASE_URL=...]] وتشغّل node، الكود يقدر يقراه بـ [[process.env.DATABASE_URL]].

وكلمة «نسخة» مهمة: البرنامج بياخد نسخة، فلو غيّرها جواه مش بتتغير عندك (نفس فكرة [[cd]] جوه السكربت).

والمتغيرات دي بتتمسح لما تقفل الترمنال. عشان تبقى دايمة، تحطها في [[~/.bashrc]].

وممكن تدّي متغير لأمر واحد بس: [[NODE_ENV=production node app.js]].`,
            when: "تجربة مشروع بإعدادات مختلفة. معرفة إعداد معين موجود ولا لأ: [[env | grep NODE]]. وفي Docker والسيرفرات كل الإعدادات بتتحط كمتغيرات بيئة.",
            mistakes: "مسافات حوالين [[=]]: [[export NAME = Ali]] غلط. ونسيان [[export]]، فالبرنامج مش شايف المتغير. وكتابة مفاتيح API حقيقية في الترمنال، لأنها بتتحفظ في الـ history، والأسلم تحطها في ملف .env."
          },
          teach: R`## متغيرات البيئة: إعدادات بتتبعت لكل برنامج تشغّله

كل الأوامر اتشغّلت على أوبونتو 24.04 جوه Docker كيوزر [[ali]]، ومعاها Node عشان نشوف البرنامج شايف إيه.

---

## ١. [[echo $HOME]]

[[$]] قبل اسم المتغير معناها «حط قيمته هنا». الشيل بيبدّل [[$HOME]] قبل ما [[echo]] يشتغل، فـ echo بيستلم المسار جاهز:

~~~text اتشغّل فعلًا: جلسة واحدة لكل الدرس (container أوبونتو 24.04 فيه Node 18، bash تفاعلي حقيقي جوه script كيوزر ali، والـ prompt هو اللي ظهر فعلًا)
ali@lab:~$ echo $HOME
/home/ali
~~~

---

## ٢. [[echo $PATH]]

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ echo $PATH
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin
~~~

لستة فولدرات مفصولة بـ [[:]]. لما تكتب [[ls]]، الشيل بيدوّر على ملف اسمه ls في الأول، وبعدين التاني، وهكذا، وأول واحد يلاقيه يشغّله ([[/usr/bin/ls]]). عشان كده برنامج متسطب في فولدر مش في الـ PATH بيطلّع [[command not found]].

---

## ٣. [[export API_URL=http://localhost:3000]]

حتتين:

| الحتة | معناها |
|---|---|
| [[API_URL=http://localhost:3000]] | اعمل متغير اسمه API_URL. **من غير مسافات** حوالين [[=]] |
| [[export]] | وابعته لأي برنامج هشغّله بعد كده |

جربنا Node يقراه:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ export API_URL=http://localhost:3000
ali@lab:~$ node -e 'console.log(process.env.API_URL)'
http://localhost:3000
~~~

[[-e]] بيشغّل الكود اللي بعده، و [[process.env]] هو متغيرات البيئة جوه Node.

### من غير [[export]]

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ NAME=Ali
ali@lab:~$ node -e 'console.log(process.env.NAME)'
undefined
ali@lab:~$ echo $NAME
Ali
ali@lab:~$ bash -c 'echo "child sees: [$NAME]"'
child sees: []
ali@lab:~$ export NAME
ali@lab:~$ bash -c 'echo "child sees: [$NAME]"'
child sees: [Ali]
~~~

المتغير موجود في الشيل ([[echo $NAME]] يطبع Ali)، بس البرنامج الجديد مشافهوش. ونفس الكلام مع bash جديد: [[bash -c 'echo "child sees: [$NAME]"']] طبع [[child sees: []]]. ولما عملنا [[export NAME]] (من غير قيمة: «صدّر الموجود») وكررنا، طبع [[child sees: [Ali]]].

### لأمر واحد بس

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ NODE_ENV=production node -e 'console.log(process.env.NODE_ENV)'
production
ali@lab:~$ echo "after: [$NODE_ENV]"
after: []
~~~

[[VAR=قيمة أمر]] في نفس السطر: الأمر ده بس يشوفه، والشيل نفسه لأ.

### المسافات

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ export API_URL = http://x
bash: export: $__bt=': not a valid identifier
bash: export: $__bthttp://x': not a valid identifier
~~~

الشيل قسم السطر عند المسافات لـ ٣ كلمات، وفهم كل واحدة اسم متغير، و [[=]] مش اسم ينفع.

---

## ٤. [[env | grep NODE]]

[[env]] من غير حاجة بيطبع كل متغيرات البيئة، سطر لكل واحد [[اسم=قيمة]]:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ export NODE_OPTIONS=--max-old-space-size=512
ali@lab:~$ env | head -5
SHELL=/bin/bash
API_URL=http://localhost:3000
NODE_OPTIONS=--max-old-space-size=512
NAME=Ali
PWD=/home/ali
~~~

و [[| grep NODE]] يسيب السطور اللي فيها NODE:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ env | grep NODE
NODE_OPTIONS=--max-old-space-size=512
~~~

(كنا عاملين [[export NODE_OPTIONS=...]] قبلها. [[NODE_ENV]] مش ظاهر لأنه كان لأمر واحد بس.)

---

## بيعيش فين؟

فتحنا شيل جديد بـ [[bash -c]] من نفس الترمنال: شاف [[API_URL]]، لأنه ابن الشيل ده:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~$ bash -c 'echo "new shell sees: [$API_URL]"'
new shell sees: [http://localhost:3000]
~~~

بس ترمنال جديد خالص (شباك تاني) بيبدأ من الصفر، ومش هيلاقيه. عشان يبقى دايم: سطر [[export]] في [[~/.bashrc]].

| النظام | اقرا | اعمل للجلسة دي |
|---|---|---|
| bash (لينكس، Git Bash) | [[echo $HOME]] | [[export X=1]] |
| zsh (الماك) | [[echo $HOME]] | [[export X=1]]، ودايم في [[~/.zshrc]] |
| PowerShell | [[$env:USERPROFILE]] | [[$env:X = "1"]] |
| CMD | [[echo %USERPROFILE%]] | [[set X=1]] |

## [[printenv]]

~~~text اتشغّل فعلًا: تشغيلة واحدة لجداول الوحدة دي (container أوبونتو 24.04، bash 5.2.21، كيوزر ali على جهاز اسمه lab)
ali@lab:~/x$ printenv HOME USER
/home/ali
ali
ali@lab:~/x$ city=cairo; printenv city; echo "exit=$?"; export city; printenv city
exit=1
cairo
ali@lab:~/x$ printenv | wc -l; set | wc -l
12
48
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[printenv HOME USER]] | يطبع قيمة متغيرات البيئة بالاسم (من غير [[$]]). من غير أسامي = كلهم زي [[env]] |
| [[printenv city]] | [[city]] لسه مش [[export]] فـ printenv مش شايفه (exit 1)، وبعد [[export]] ظهر. ده أسرع اختبار «البرامج اللي هشغّلها هتشوف المتغير ده؟» |
| [[printenv \| wc -l]] و [[set \| wc -l]] | البيئة 12 سطر بس، و [[set]] 48 لأنه بيطبع كمان متغيرات الشيل اللي مش exported والفانكشنز |

## متغيرات جاهزة في bash

bash بيملا المتغيرات دي لوحده. اعرفها عشان ماتعملش متغير بنفس الاسم وعشان توفّر عليك أوامر:

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ echo "$BASH_VERSION"; echo "$__{BASH_VERSINFO[0]}.$__{BASH_VERSINFO[1]}"
5.2.21(1)-release
5.2
ali@lab:~/x$ echo "$HOSTNAME $OSTYPE $UID"; echo "$__{GROUPS[@]}"; id -G
lab linux-gnu 1001
1001
1001
ali@lab:~/x$ echo "$$ $BASHPID $PPID"; ( echo "$$ $BASHPID $BASH_SUBSHELL" )
13 13 12
13 30 1
ali@lab:~/x$ echo "$SHLVL"; bash -c "echo \$SHLVL"
1
2
ali@lab:~/x$ echo "$RANDOM $RANDOM"; echo "$SRANDOM"
24849 26141
3736184404
ali@lab:~/x$ SECONDS=0; sleep 1; echo "$SECONDS"
1
ali@lab:~/x$ echo "$EPOCHSECONDS"; echo "$EPOCHREALTIME"
1798103708
1798103708.384623
ali@lab:~/x$ echo "$__{TMPDIR:-/tmp}"; TMPDIR=$HOME/x mktemp
/tmp
/home/ali/x/tmp.BsXcVJVVVk
ali@lab:~/x$ echo "$-"; bash -i -c "echo \$-" 2>/dev/null
hB
hiBHc
ali@lab:~/x$ ls /etc/hostname > /dev/null; echo "$_"
/etc/hostname
ali@lab:~/x$ echo "$__{COLUMNS:-not set}"; bash -i -c "shopt checkwinsize" 2>/dev/null
not set
checkwinsize   	on
ali@lab:~/x$ read <<< "hello"; echo "$REPLY"
hello
ali@lab:~/x$ printf "a\nb\nc\n" > l.txt; mapfile < l.txt; echo "[$__{MAPFILE[1]}]"; mapfile -t < l.txt; echo "[$__{MAPFILE[1]}] $__{#MAPFILE[@]}"
[b
]
[b] 3
ali@lab:~/x$ set -- -n 5; getopts n: opt; echo "$opt $OPTARG"
n 5
ali@lab:~/x$ TIMEFORMAT="took %R s"; time sleep 0.2
took 0.202 s
ali@lab:~/x$ TMOUT=1; read n < <(sleep 3); echo "exit=$?"; unset TMOUT
exit=142
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[BASH_VERSION]] و [[BASH_VERSINFO]] | نسخة bash كنص، وكـ array أرقام ([[$__{BASH_VERSINFO[0]}]] = 5) عشان تقارن: [[(( BASH_VERSINFO[0] >= 4 ))]] قبل ما تستخدم حاجة جديدة |
| [[HOSTNAME]] و [[OSTYPE]] و [[UID]] | اسم الجهاز، ونوع النظام ([[linux-gnu]]، وفي Git Bash على ويندوز [[cygwin]] أو [[msys]] حسب النسخة (Git Bash 5.3 اللي جربنا عليه طلّع [[cygwin]])، وماك بيبدأ بـ [[darwin]])، ورقم اليوزر (0 = root) من غير ما تشغّل [[hostname]] أو [[id -u]] |
| [[GROUPS]] | array بأرقام الجروبات (زي [[id -G]]) |
| [[BASHPID]] | رقم البروسيس الحالي فعلًا. [[$$]] فضل 13 جوه الـ subshell، بس [[BASHPID]] بقى 30 |
| [[BASH_SUBSHELL]] | إنت جوه كام subshell: 0 برا، 1 جوه [[( )]] |
| [[PPID]] | رقم البروسيس الأب (اللي شغّل الشيل) |
| [[SHLVL]] | كام bash جوه بعض: 1، وفي [[bash -c]] بقى 2. لو عالي بشكل غريب يبقى إنت فاتح شيل جوه شيل ومش واخد بالك |
| [[RANDOM]] و [[SRANDOM]] | رقم عشوائي: [[RANDOM]] من 0 لـ 32767 (مش للأمان)، و [[SRANDOM]] (bash 5.1+) رقم 32-bit من مصدر عشوائي حقيقي |
| [[SECONDS]] | ثواني من ساعة ما الشيل بدأ، أو من آخر مرة اديتها قيمة: [[SECONDS=0]] في أول السكربت و [[echo $SECONDS]] في الآخر = مدة التشغيل |
| [[EPOCHSECONDS]] و [[EPOCHREALTIME]] | الوقت كـ epoch، والتاني بالمايكروثانية، من غير ما تشغّل [[date +%s]] كل مرة |
| [[TMPDIR]] | الفولدر المؤقت. مش متعرّف افتراضيًا (فـ [[/tmp]])، بس [[mktemp]] وبرامج كتير بتحترمه: الملف اتعمل في [[~/x]] |
| [[$-]] | الـ options الشغالة كحروف: في السكربت [[hB]]، والتفاعلي فيه [[i]] (interactive) و [[H]] (history expansion). [[[[ $- == *i* ]]]] = «أنا في شيل تفاعلي؟» جوه [[.bashrc]] |
| [[$_]] | آخر argument في الأمر اللي فات: [[mkdir -p new/dir && cd "$_"]] |
| [[COLUMNS]] | عرض الترمنال. مش متعرّف في سكربت، وبيتملا في الشيل التفاعلي لأن [[checkwinsize]] شغال هناك |
| [[REPLY]] | [[read]] من غير اسم متغير بيحط السطر فيه |
| [[MAPFILE]] | [[mapfile]] من غير اسم بيحط السطور فيه. من غير [[-t]] كل عنصر آخره [[\n]] (القوس اتقفل في السطر اللي بعده)، فاستخدم [[mapfile -t]] دايمًا |
| [[OPTARG]] | قيمة الـ option الحالي في [[getopts]]: [[-n 5]] → [[$opt]] = [[n]] و [[$OPTARG]] = 5 |
| [[TIMEFORMAT]] | شكل ناتج [[time]]: [[%R]] الوقت الفعلي. ينفع تطلّعه في لوج بسطر واحد |
| [[TMOUT]] | مهلة: [[read]] من غير [[-t]] بيستناها وبعدها يفشل (exit 142 = أكبر من 128 = timeout). وفي الشيل التفاعلي بيقفل الترمنال لو سايبه فاضي المدة دي (بيتحط على سيرفرات للأمان) |

## متغيرات للـ debugging

~~~text اتشغّل فعلًا (نفس تشغيلة جداول الوحدة)
ali@lab:~/x$ echo "echo loaded from BASH_ENV" > ~/env.sh; BASH_ENV=~/env.sh bash -c "echo script runs"
loaded from BASH_ENV
script runs
ali@lab:~/x$ exec 5> trace.log; BASH_XTRACEFD=5; set -x; echo visible; set +x; cat trace.log
visible
++ echo visible
++ set +x
ali@lab:~/x$ printf "f() { echo \"called from line \$__{BASH_LINENO[0]}\"; }\necho start\nf\n" > s.sh; bash s.sh
start
called from line 3
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[BASH_ENV]] | ملف bash بيقراه قبل أي سكربت **غير تفاعلي**. ساعات بيتحط فيه إعدادات للـ cron. ولو سكربت بيتصرف غريب على جهاز معيّن، بص هل [[BASH_ENV]] متعرّف |
| [[BASH_XTRACEFD]] | رقم fd يروح عليه ناتج [[set -x]] بدل الـ stderr: الشاشة فضل عليها [[visible]] بس والـ trace راح [[trace.log]]. عدد الـ [[+]] = عمق التنفيذ: هنا [[++]] لأن سكربت المعمل بيشغّل كل أمر جوه [[eval]]؛ لو كتبته في الشيل على طول هتشوف [[+]] واحدة |
| [[BASH_LINENO]] | array: [[$__{BASH_LINENO[0]}]] = رقم السطر اللي نادى الفانكشن الحالية. مفيد في فانكشن [[die]] تقول الخطأ حصل فين |

## الخلاصة

[[export NAME=value]] من غير مسافات، والبرامج اللي بتشغّلها بعدها بتشوفه. [[env]] يعرض الكل. والترمنال يتقفل، المتغير يروح.`,
          lines: [
            R`[[$HOME]] متغير الشيل بيحط فيه مسار فولدرك (زي [[/home/ali]])، و [[echo]] بيطبعه. الـ [[$]] قبل الاسم معناها «حط قيمة المتغير هنا»، ومن غيرها هيطبع كلمة HOME نفسها.`,
            "اطبع الفولدرات اللي الشيل بيدوّر فيها على البرامج.",
            R`[[export]] بيعمل المتغير ويعلّمه إنه يتبعت لأي برنامج يتشغّل من الترمنال ده (زي node). من غير [[export]] المتغير بيفضل جوه الشيل بس والبرامج مش هتشوفه. وبيروح أول ما تقفل الترمنال.`,
            "اعرض كل المتغيرات، وسيب اللي فيها NODE."
          ],
          sol: R`بعد [[export API_URL=http://localhost:3000]]، [[echo $API_URL]] بيطبع [[http://localhost:3000]]. اقفل وافتح ترمنال جديد، [[echo $API_URL]] هيطبع سطر فاضي. المتغير كان عايش في ذاكرة الشيل ده والبرامج اللي بيشغّلها بس، ومتسجلش في أي ملف.

عشان يفضل موجود: حطه في [[~/.bashrc]] (أو [[~/.zshrc]] على الماك)، وللمشاريع استخدم [[.env]]. والغلطة الشائعة [[export API_URL = http://...]] بمسافات، ودي بتطلّع [[not a valid identifier]].`
        },
        {
          cmd: "alias و .bashrc",
          title: "اختصاراتك الشخصية",
          desc: R`[[alias]] بيعمل اسم قصير لأمر طويل: [[alias ll='ls -lah']] معناها لما تكتب [[ll]] الشيل يحط مكانها [[ls -lah]]. من غير مسافات حوالين [[=]]، والأمر بين single quotes.

بس الـ alias بيضيع لما تقفل الترمنال. [[~/.bashrc]] ملف bash بيتنفذ أوتوماتيك مع كل ترمنال جديد، فأي alias تحطه فيه يفضل موجود. و [[echo "..." >> ~/.bashrc]] بيضيف السطر في آخره ([[>>]] مش [[>]]، وإلا هتمسح الملف كله!).

وبعد التعديل [[source ~/.bashrc]] بينفّذ الملف في الترمنال الحالي، فالتعديل يشتغل من غير ما تقفل وتفتح. والـ aliases للترمنال بتاعك بس، مش بتشتغل جوه السكربتات.`,
          example: R`alias ll='ls -lah'
alias gs='git status'
echo "alias ll='ls -lah'" >> ~/.bashrc
source ~/.bashrc`,
          try: "اعمل alias اسمه dc لـ [[docker compose]] وحطه في .bashrc.",
          ref: [
            { t: R`bash(1): ALIASES و INVOCATION (.bashrc)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`Bash Reference Manual: Aliases`, url: "https://www.gnu.org/software/bash/manual/html_node/Aliases.html" },
            { t: R`Bash Reference Manual: Bash Startup Files`, url: "https://www.gnu.org/software/bash/manual/html_node/Bash-Startup-Files.html" },
          ],
          pre: [
            { to: "bash/> و >>", why: R`السطر بيتزوّد في .bashrc بـ >>` },
            { to: "bash/which / type", why: R`type بيقول الاسم ده alias ولا برنامج` },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[alias ll='ls -lah']]، وبعدين [[type ll]]، وبعدين [[unalias ll]] و [[type ll]] تاني.`, done: R`الأولى بتطبع [[ll is aliased to]] وبعدها [[ls -lah]] بين علامتين. بعد [[unalias]] بتطبع [[type: ll: not found]]. و [[type]] ده اللي تستخدمه لما أمر يعمل حاجة غريبة وعايز تعرف هو alias ولا برنامج.`, sol: R`~~~bash
alias ll='ls -lah'
type ll
unalias ll
type ll
~~~

~~~text الناتج (ترمنال تفاعلي)
$ alias ll='ls -lah'
$ type ll
ll is aliased to $__btls -lah'
$ unalias ll
$ type ll
bash: type: ll: not found
~~~

**ليه كده:** [[alias]] بيقول لـ bash «لما تلاقي الكلمة دي أول الأمر بدّلها بالنص ده». [[type]] بيقولك bash هيعمل إيه بالكلمة: alias ولا function ولا builtin ولا برنامج في PATH. بعد [[unalias]] الكلمة مبقتش أي حاجة، فـ type قال not found وخرج بكود 1.

**الغلطة الشائعة:** تجرّب الـ aliases جوه سكربت ([[bash script.sh]]): الـ aliases مبتتفكّش في الشل غير التفاعلي، وفي تجربتنا [[type ll]] جوه سكربت قال not found حتى بعد [[alias ll=...]] على طول. في السكربتات استخدم function.` },
            { lvl: 'تطبيق', t: R`الـ alias مبياخدش arguments في النص، فاعمل فانكشن: [[mkcd() { mkdir -p "$1" && cd "$1"; }]] في [[~/.bashrc]]، و [[source ~/.bashrc]]، وجرّبها.`, done: R`[[mkcd ~/lab/a/b]] بيعمل الفولدرين ويدخلك جوه، و [[pwd]] بيطبع المسار ده. و [[type mkcd]] أول سطر فيه [[mkcd is a function]] وتحته الكود.`, sol: R`~~~bash
echo 'mkcd() { mkdir -p "$1" && cd "$1"; }' >> ~/.bashrc
source ~/.bashrc
mkcd ~/lab/a1/x/y && pwd
type mkcd | head -3
~~~

~~~text الناتج
$ mkcd ~/lab/a1/x/y && pwd
/home/ali/lab/a1/x/y
$ type mkcd | head -3
mkcd is a function
mkcd ()
{
~~~

**ليه كده:** الـ alias نص بيتلزق أول السطر، فمينفعش تحط [[$1]] في نصه. الـ function بتاخد arguments زي أي سكربت ([[$1]] أول واحد)، وبتتنفّذ **جوه الشل بتاعك**، فـ [[cd]] اللي فيها بيغيّر فولدرك انت (سكربت منفصل مكانش هيقدر). [[mkdir -p]] بيعمل كل الفولدرات اللي في السكة، و [[&&]] بيمنع الـ cd لو الـ mkdir فشل. و [[source]] بيقرا [[.bashrc]] في الترمنال الحالي بدل ما تفتح واحد جديد.

**الغلطة الشائعة:** تعملها سكربت [[~/bin/mkcd]]: الفولدر بيتعمل بس انت مبتدخلوش، لأن السكربت شغال في عملية لوحده والـ cd بيحصل جواها وبيموت معاها.` },
            { lvl: 'تحدي', t: R`نظّم اختصاراتك في [[~/.bash_aliases]] بدل ما تحطها في [[.bashrc]] نفسه: ٥ aliases وفانكشن [[mkcd]]. واتأكد إن الملف بيتحمّل، وجرّب تعدّي الـ alias وتشغّل الأمر الأصلي.`, done: R`[[grep -n bash_aliases ~/.bashrc]] بيلاقي سطر [[if [ -f ~/.bash_aliases ]; then]] (موجود في .bashrc الافتراضي في أوبونتو). [[bash -n ~/.bash_aliases]] مبيطبعش حاجة. في ترمنال جديد [[alias]] فيه اختصاراتك، و [[\ls]] أو [[command ls]] بيشغّل [[ls]] الأصلي من غير الـ alias.`, sol: R`~~~bash ~/.bash_aliases
# ~/.bash_aliases: اختصاراتي (بيتحمّل من .bashrc)
alias ll='ls -lah'
alias la='ls -A'
alias ..='cd ..'
alias gs='git status -sb'
alias ports='ss -tlnp'
mkcd() { mkdir -p "$1" && cd "$1"; }
~~~

~~~text الناتج
$ grep -n bash_aliases ~/.bashrc
101:# ~/.bash_aliases, instead of adding them here directly.
104:if [ -f ~/.bash_aliases ]; then
105:    . ~/.bash_aliases
$ bash -n ~/.bash_aliases; echo "exit=$?"
exit=0
$ bash -ic 'alias | head -5; type ls'
alias ..='cd ..'
alias alert='notify-send --urgency=low -i "$([ $? = 0 ] && echo terminal || echo error)" ...'
alias egrep='egrep --color=auto'
alias fgrep='fgrep --color=auto'
alias grep='grep --color=auto'
ls is aliased to $__btls --color=auto'
$ alias ls='ls -F'
$ ls
notes.txt  src/
$ \ls
notes.txt  src
$ command ls
notes.txt  src
~~~

**ليه كده:** [[.bashrc]] بتاع أوبونتو فيه بالفعل [[if [ -f ~/.bash_aliases ]; then]] يعني «لو الملف موجود حمّله»، فملفك بيتقري في كل ترمنال جديد من غير ما تلمس [[.bashrc]]، ولو بوّظت حاجة بتعرف تشيلها لوحدها. [[bash -n]] بيقرا الملف ويتأكد من الـ syntax من غير ما ينفّذه. [[bash -ic]] بيفتح شل تفاعلي (بيحمّل [[.bashrc]]) ينفّذ أمر ويقفل، فدي طريقة سريعة تجرّب «ترمنال جديد». والـ alias اللي عملته على [[ls]] بيزوّد [[-F]] (لاحظ [[src/]])، والـ backslash قبل الأمر ([[\ls]]) أو [[command ls]] بيتخطّوا الـ alias ويشغّلوا الأمر نفسه.

**الغلطة الشائعة:** تسمّي alias باسم أمر موجود وتنسى، وبعدين أمر يعمل حاجة غريبة. [[type الاسم]] أول حاجة تعملها، و [[\الاسم]] لما تحتاج الأصلي.` },
          ],
          mac: ["diff", "على الماك الملف اسمه [[~/.zshrc]]."],
          deep: {
            why: "فيه أوامر طويلة بتكتبها عشرين مرة في اليوم. alias بيخليك تكتبها بكلمتين.",
            how: R`[[alias ll='ls -lah']] معناها: لما تكتب [[ll]] كأول كلمة في الأمر، الشيل يحط مكانها [[ls -lah]] قبل ما ينفّذ. مجرد استبدال نص.

بس الـ alias بيضيع لما تقفل الترمنال. عشان كده فيه [[~/.bashrc]]: ملف سكربت bash بيشغّله أوتوماتيك كل ما تفتح ترمنال جديد. أي alias أو export تحطه فيه، هيبقى موجود كل مرة.

وبعد ما تعدّل [[.bashrc]]، التعديل مش هيتطبق على الترمنال المفتوح. [[source ~/.bashrc]] بينفّذ الملف جوه الشيل الحالي نفسه. ليه مش [[bash ~/.bashrc]]؟ لأن ده بيشغّل شيل جديد، ينفّذ الملف جواه ويقفل، فالتعديلات تروح معاه، ونفس فكرة [[cd]] جوه السكربت.`,
            when: "اختصارات لأوامر git و docker. [[alias dc='docker compose']] و [[alias gs='git status']] من أشهرهم.",
            mistakes: "تعدّل [[.bashrc]] وتنسى [[source]] وتستغرب إنه مش شغال. وتعمل alias باسم أمر موجود فتخفيه. والـ aliases مش بتشتغل جوه السكربتات، فمتستخدمهاش فيها."
          },
          teach: R`## [[alias]] اسم قصير لأمر طويل، و [[~/.bashrc]] بيخليه دايم

اتشغّل على أوبونتو 24.04 جوه Docker في bash تفاعلي كيوزر [[ali]]، جوه فولدر فيه git repo فاضي.

---

## ١. [[alias ll='ls -lah']]

| الحتة | معناها |
|---|---|
| [[alias]] | الأمر |
| [[ll]] | الاسم الجديد |
| [[=]] | من غير مسافات حواليها (زي المتغيرات) |
| [['ls -lah']] | اللي هيتكتب مكانه. single quotes عشان المسافة اللي جواه |

ميطبعش حاجة. [[type]] بيقولك [[ll]] بقى إيه:

~~~text اتشغّل فعلًا: جلسة واحدة لكل الدرس (container أوبونتو 24.04، bash تفاعلي حقيقي جوه script كيوزر ali، و ~/proj فيه git init فاضي)
ali@lab:~$ cd ~/proj
ali@lab:~/proj$ alias ll='ls -lah'
ali@lab:~/proj$ type ll
ll is aliased to $__btls -lah'
~~~

ولما كتبنا [[ll]]:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/proj$ ll
total 12K
drwxrwxr-x 3 ali ali 4.0K Dec 24 06:00 .
drwxr-x--- 1 ali ali 4.0K Dec 24 06:00 ..
drwxrwxr-x 7 ali ali 4.0K Dec 24 06:00 .git
~~~

ده ناتج [[ls -lah]]: [[-l]] تفاصيل، و [[-a]] حتى المخفي، و [[-h]] أحجام مقروءة. bash شاف إن أول كلمة [[ll]]، بدّلها بالنص، ونفّذ.

---

## ٢. [[alias gs='git status']]

نفس الفكرة:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/proj$ alias gs='git status'
ali@lab:~/proj$ gs
On branch master

No commits yet

nothing to commit (create/copy files and use "git add" to track)
~~~

---

## ٣. [[echo "alias ll='ls -lah'" >> ~/.bashrc]]

| الحتة | معناها |
|---|---|
| [[echo "..."]] | اطبع السطر ده. الـ double quotes بره عشان الـ single quotes اللي جوه تتطبع زي ما هي |
| [[>>]] | بدل الشاشة، زوّده في **آخر** الملف |
| [[~/.bashrc]] | الملف اللي bash بيشغّله مع كل ترمنال جديد |

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/proj$ echo "alias ll='ls -lah'" >> ~/.bashrc
ali@lab:~/proj$ tail -1 ~/.bashrc
alias ll='ls -lah'
~~~

[[>]] واحدة كانت هتمسح الملف كله وتحط السطر ده بس.

---

## ٤. [[source ~/.bashrc]]

عشان نتأكد إنه بيشتغل من الملف، شلنا الـ alias الأول بـ [[unalias ll]]:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/proj$ unalias ll
ali@lab:~/proj$ type ll
bash: type: ll: not found
~~~

وبعد [[source ~/.bashrc]]:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/proj$ source ~/.bashrc
ali@lab:~/proj$ type ll
ll is aliased to $__btls -lah'
~~~

[[source]] بينفّذ الملف جوه الشيل الحالي نفسه، فكل alias فيه بيتعرّف هنا. ([[bash ~/.bashrc]] كان هيشغّل شيل تاني ويقفل، والـ aliases تروح معاه.)

---

## [[alias]] لوحده

بيعرض كل الـ aliases. على أوبونتو لقينا جاهزين من الأول:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/proj$ alias
alias alert='notify-send --urgency=low -i "$([ $? = 0 ] && echo terminal || echo error)" "$(history|tail -n1|sed -e '\''s/^\s*[0-9]\+\s*//;s/[;&|]\s*alert$//'\'')"'
alias egrep='egrep --color=auto'
alias fgrep='fgrep --color=auto'
alias grep='grep --color=auto'
alias gs='git status'
alias l='ls -CF'
alias la='ls -A'
alias ll='ls -lah'
alias ls='ls --color=auto'
ali@lab:~/proj$ grep -n "alias ll" ~/.bashrc
91:alias ll='ls -alF'
118:alias ll='ls -lah'
~~~

يعني [[.bashrc]] بتاع أوبونتو فيه أصلًا [[alias ll='ls -alF']]، والسطر بتاعنا في الآخر غطّى عليه لأنه اتقري بعده. وعشان كده [[ls]] بيطلع ملوّن من غير ما تكتب حاجة (درس «LS_COLORS و --color»).

---

| النظام | اعمل alias | يفضل دايم في |
|---|---|---|
| bash (لينكس، Git Bash) | [[alias ll='ls -lah']] | [[~/.bashrc]] |
| zsh (الماك) | نفس الشكل | [[~/.zshrc]] (من الـ docs) |
| PowerShell | [[Set-Alias]] لأمر واحد من غير flags، أو [[function ll { ls -Force }]] | الملف اللي في [[$PROFILE]] |

## [[unalias]] و [[hash]] و [[complete]]

[[a.in]] بيتبعت لـ [[bash -i]] لأن الـ aliases مش شغالة في السكربتات. أول سطرين تحذير عادي لأن الشيل مش على ترمنال حقيقي:

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ bash -i < a.in 2>&1 | grep -v "^ali@lab"
bash: cannot set terminal process group (13): Inappropriate ioctl for device
bash: no job control in this shell
ll is aliased to $__btls -l'
bash: type: ll: not found
removed 'l.txt'
hash: hash table empty
hits	command
   2	/usr/bin/cat
complete -W 'start stop status' svc
start
status
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[unalias ll]] | يمسح alias في الشيل ده ([[type ll]] بعدها: [[not found]]). [[unalias -a]] يمسحهم كلهم |
| [[\rm -v l.txt]] | الـ [[\]] قبل الاسم = تجاهل الـ alias مرة واحدة: [[rm]] متعرّف [[rm -i]] بس اتمسح من غير ما يسأل |
| [[hash]] | bash بيفتكر مكان كل أمر دوّر عليه في [[PATH]] وكام مرة استخدمه ([[hits]]). [[hash -r]] يفضّي الذاكرة دي: محتاجها لما تنقل برنامج لمكان تاني وbash لسه بيدوّر في القديم ([[No such file or directory]] لبرنامج موجود) |
| [[complete -W "start stop status" svc]] | لما تكتب [[svc ]] وتدوس Tab يكمّل من الكلمات دي. [[complete -p svc]] يوريك الإكمال المتسجل |
| [[compgen -W "..." -- sta]] | نفس منطق الإكمال من غير Tab: اختبره في سكربت. [[sta]] طلّع [[start]] و [[status]] |

## خيارات [[shopt]] للشيل التفاعلي

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ cat s.in; bash -i < s.in 2>/dev/null
shopt -s autocd cdspell
cd ~
projects
pwd
cd ~/projetcs/shop
pwd
/home/ali/projects
/home/ali/projects/shop
/home/ali/projects/shop
ali@lab:~/x$ bash -i < h.in 2>/dev/null
1
2
   16  for i in 1 2; do echo $i; done
   17  history | tail -2
3
   19  for i in 3
   20  do echo $i
   21  done
   22  history | tail -4
ali@lab:~/x$ bash -i -c "shopt checkwinsize histappend" 2>/dev/null; grep -n "histappend\|checkwinsize" ~/.bashrc
checkwinsize   	on
histappend     	on
16:shopt -s histappend
24:shopt -s checkwinsize
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[shopt -s autocd]] | اكتب اسم فولدر لوحده فيعمل [[cd]] ليه: [[projects]] ودّانا [[/home/ali/projects]] |
| [[shopt -s cdspell]] | يصلّح غلطة حرف في [[cd]]: [[projetcs]] اتصلحت لـ [[projects]] |
| [[shopt -s cmdhist]] | أمر على كذا سطر يتسجل في الـ history سطر واحد ([[for i in 1 2; do echo $i; done]]) فتقدر ترجعله بسهم فوق. مقفول = كل سطر لوحده (18 و 19 و 20) |
| [[shopt -s histappend]] | الشيل يزوّد أوامره على [[~/.bash_history]] لما يقفل بدل ما يكتب الملف من الأول، فلو فاتح كذا ترمنال ماحدش يمسح أوامر التاني (من الدليل). أوبونتو مشغّله في [[.bashrc]] (السطر 16) |
| [[shopt -s checkwinsize]] | بعد كل أمر يحدّث [[COLUMNS]] و [[LINES]] بحجم الشباك، فلو كبّرت الترمنال البرامج تعرف. مشغّل في [[.bashrc]] (السطر 24) |

## [[~/.bash_profile]] و [[~/.profile]]: الـ login shell

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~/x$ ls -a ~ | grep -E "^\.(bash|profile)"
.bash_history
.bash_logout
.bashrc
.profile
ali@lab:~/x$ echo "echo from .bash_profile" > ~/.bash_profile; echo "echo from .bashrc" >> ~/.bashrc
ali@lab:~/x$ bash -l -c "shopt login_shell"; bash -c "shopt login_shell"
from .bash_profile
login_shell    	on
login_shell    	off
ali@lab:~/x$ bash -l -c true; echo ---; bash -i -c true 2>/dev/null
from .bash_profile
---
from .bashrc
ali@lab:~/x$ rm ~/.bash_profile; bash -l -c true; echo ---; bash -l -i -c true 2>/dev/null
---
from .bashrc
~~~

| الأمر | بيعمل إيه |
|---|---|
| login shell | الشيل اللي بيفتح لما تدخل ([[ssh]]، أو [[su -]]، أو [[bash -l]]): [[shopt login_shell]] = [[on]]. بيقرا [[~/.bash_profile]]، ولو مش موجود [[~/.profile]] |
| [[~/.bashrc]] | بيتقري في الشيل التفاعلي **اللي مش login** (ترمنال جديد على desktop، [[bash -i]]) |
| [[bash -l -c true]] | قرا [[.bash_profile]] بس، مش [[.bashrc]]. عشان كده لو عملت [[.bash_profile]] ونسيت تعمل جواه [[source ~/.bashrc]] الـ aliases بتاعتك تختفي في ssh |
| [[rm ~/.bash_profile]] ثم [[bash -l]] | رجع يقرا [[.profile]] بتاع أوبونتو، وده بيعمل source لـ [[.bashrc]]. بس [[.bashrc]] نفسه في أوله ([[case $- in]]، السطور 6 لـ 9) بيعمل [[return]] لو الشيل مش تفاعلي، فطلع [[from .bashrc]] مع [[-l -i]] بس |

القاعدة: الإعدادات بتاعة البيئة ([[PATH]] و [[export]]) في [[~/.profile]]، والـ aliases والـ prompt في [[~/.bashrc]].

## الخلاصة

[[alias اسم='أمر']]، و [[>>]] للـ [[.bashrc]]، و [[source]] عشان يشتغل دلوقتي. و [[type اسم]] يقولك هو alias ولا أمر حقيقي.`,
          lines: [
            "اعمل اختصار: لما تكتب ll يتنفذ ls -lah.",
            "اختصار gs لـ git status.",
            "احفظ الاختصار في آخر ملف .bashrc عشان يفضل موجود كل مرة.",
            "اقرا .bashrc تاني دلوقتي عشان الاختصار يشتغل من غير ما تقفل الترمنال."
          ],
          sol: R`[[echo "alias dc='docker compose'" >> ~/.bashrc]] وبعدين [[source ~/.bashrc]]. اتأكد بـ [[type dc]]، هيطبع [[dc is aliased to ...docker compose...]]، وجرّب [[dc version]] هيطبع نسخة Docker Compose اللي عندك.

لو [[dc: command not found]] في ترمنال جديد، يبقى كتبت في ملف الشيل الغلط: على الماك zsh بيقرا [[~/.zshrc]] مش [[.bashrc]]. وخلي بالك إن [[dc]] اسم حاسبة قديمة في بعض التوزيعات، والـ alias بيغطي عليها في الترمنال بتاعك، ومفيش مشكلة.`
        },
        {
          cmd: "history",
          title: "الأوامر اللي فاتت",
          desc: R`bash بيحفظ كل أمر بتكتبه، و [[history]] بيعرضهم برقم جنب كل واحد، فـ [[history | tail -20]] آخر ٢٠. [[!!]] بتتبدّل بآخر أمر، و [[!42]] بالأمر رقم 42 في اللستة.

أهم اختصار هنا Ctrl+R: ابدأ اكتب أي جزء من أمر قديم، فيجيبلك آخر أمر فيه الكلام ده؛ Ctrl+R تاني للي قبله، و Enter ينفّذ. والسهم لفوق بيجيب الأوامر اللي فاتت واحد واحد، و Tab بيكمّل أسامي الأوامر والملفات (اضغطه مرتين يوريك الاحتمالات).

واختصارات تحريك السطر: Ctrl+A أول السطر، و Ctrl+E آخره، و Ctrl+W تمسح الكلمة اللي قبل المؤشر، و Ctrl+L تمسح الشاشة. ومتكتبش باسوردات جوه الأوامر، لأنها بتتحفظ في [[~/.bash_history]].`,
          example: R`history | tail -20
!!
!42`,
          try: "اضغط Ctrl+R واكتب [[mkdir]]، هيجيبلك آخر mkdir كتبته. اضغط Ctrl+R تاني للي قبله.",
          ref: [
            { t: R`bash(1): HISTORY و HISTORY EXPANSION`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`Bash Reference Manual: Bash History Facilities`, url: "https://www.gnu.org/software/bash/manual/html_node/Bash-History-Facilities.html" },
            { t: R`Bash Reference Manual: History Expansion`, url: "https://www.gnu.org/software/bash/manual/html_node/History-Interaction.html" },
          ],
          pre: [
            { to: "bash/|", why: R`history | tail بيستخدم الـ pipe` },
            { to: "bash/head / tail", why: R`tail -20 بيسيب آخر سطور` },
          ],
          practice: [
            { lvl: 'سريع', t: R`[[cat /etc/shadow]] (هيقول Permission denied)، وبعدين [[sudo !!]].`, done: R`bash بيطبع الأمر كامل [[sudo cat /etc/shadow]] قبل ما ينفّذه (عشان تشوف إيه اللي هيتشغّل)، والمرة دي بيشتغل بعد الباسورد. و [[history | tail -2]] فيه الأمر الكامل مش [[!!]].`, sol: R`~~~bash
cat /etc/shadow
sudo !! | head -2
history | tail -2
~~~

~~~text الناتج (الـ lab فيه sudo من غير باسورد، عندك هيسألك عليه)
$ cat /etc/shadow
cat: /etc/shadow: Permission denied
$ sudo !! | head -2
sudo cat /etc/shadow | head -2
root:*:20801:0:99999:7:::
daemon:*:20801:0:99999:7:::
$ history | tail -2
   27  sudo cat /etc/shadow | head -2
   28  history | tail -2
~~~

**ليه كده:** [[!!]] معناها «الأمر اللي فات بالظبط»، و bash بيبدّلها **قبل** ما ينفّذ وبيطبع السطر بعد التبديل (السطر التاني في الناتج) عشان تشوف إيه اللي اتشغّل. و [[history]] بيسجّل السطر بعد التبديل، مش [[!!]]، فلو رجعت له بعدين هتلاقي الأمر الحقيقي. أنا زوّدت [[| head -2]] عشان الملف فيه بيانات الباسوردات؛ والـ [[!!]] بيتبدّل بالأمر بس والباقي فضل زي ما هو.

**الغلطة الشائعة:** تكتب [[sudo !!]] بعد أمر مختلف عن اللي في دماغك (مثلًا بعد [[ls]]) فيتنفّذ [[sudo ls]]. ولو عايز تشوف التبديل من غير تنفيذ: [[!!:p]] بيطبعه بس.` },
            { lvl: 'تطبيق', t: R`أكتر ١٠ أوامر بتستخدمها: [[history | awk '{print $2}' | sort | uniq -c | sort -rn | head]].`, done: R`١٠ سطور، كل سطر رقم واسم أمر، مترتبين من الأكتر للأقل. ودول أول ناس تعملهم alias. (لو عندك [[HISTTIMEFORMAT]] الخانة التانية هتبقى التاريخ، فاستخدم [[$4]] بدل [[$2]].)`, sol: R`~~~bash
history | awk '{print $2}' | sort | uniq -c | sort -rn | head
~~~

~~~text الناتج (على history تجربة فيه أوامر git و ls و docker)
      7 git
      5 ls
      3 docker
      3 cd
      2 type
      2 sudo
      2 npm
      2 history
      2 alias
      1 unalias
~~~

**ليه كده:** [[history]] بيطبع كل سطر برقمه وبعده الأمر، فالخانة التانية ([[$2]] في awk) هي اسم البرنامج. [[sort]] بيجمّع الأسماء المتشابهة جنب بعض عشان [[uniq -c]] (اللي بيعد السطور المتكررة **المتجاورة** بس) يعدهم صح، و [[sort -rn]] بيرتّب بالعدد من الكبير للصغير، و [[head]] بياخد أول ١٠. لاحظ إن [[sudo]] اتعد اسم أمر لوحده، فـ [[sudo apt]] مش محسوب على [[apt]] (المشروع «أكتر أوامرك» بيصلّح ده).

**الغلطة الشائعة:** تشيل [[sort]] الأولانية: [[uniq -c]] هيعد كل مجموعة متجاورة لوحدها، و [[git]] هيظهر كذا مرة بأرقام صغيرة.` },
            { lvl: 'تحدي', t: R`ظبّط الـ history في [[~/.bashrc]]: [[HISTCONTROL=ignoreboth]] و [[HISTSIZE=10000]] و [[HISTTIMEFORMAT='%F %T ']] و [[shopt -s histappend]] و [[PROMPT_COMMAND='history -a']]. وافتح ترمنالين.`, done: R`[[history | tail -3]] كل سطر فيه تاريخ ووقت قبل الأمر. أمر بادئ بمسافة (زي [[ echo secret]]) مبيظهرش في [[history]] خالص. وأمر كتبته في ترمنال بيظهر في [[tail -2 ~/.bash_history]] على طول من غير ما تقفل (وقبله سطر [[#]] ورقم، وده الوقت).`, sol: R`~~~bash ~/.bashrc (آخر الملف)
# history: أكبر، بالوقت، ومن غير تكرار أو أوامر بادئة بمسافة
HISTCONTROL=ignoreboth
HISTSIZE=10000
HISTFILESIZE=20000
HISTTIMEFORMAT='%F %T '
shopt -s histappend
PROMPT_COMMAND='history -a'
~~~

~~~text الناتج (ترمنال جديد بعد التعديل)
$ echo visible
visible
$  echo secret
secret
$ echo visible
visible
$ history | tail -3
    1  2026-12-23 11:40:42 . ~/.bashrc; PS1='$ '
    2  2026-12-23 11:40:43 echo visible
    3  2026-12-23 11:40:47 history | tail -3
$ bash -c 'tail -4 ~/.bash_history'
#1798026043
echo visible
#1798026047
history | tail -3
~~~

**ليه كده:**
- [[ignoreboth]] = [[ignorespace]] (الأمر البادئ بمسافة مبيتسجّلش، فـ [[ echo secret]] اختفى) + [[ignoredups]] (الأمر المكرر ورا بعضه بيتسجّل مرة، فـ [[echo visible]] التانية مظهرتش).
- [[HISTSIZE]] عدد الأوامر في الذاكرة، و [[HISTFILESIZE]] عددها في الملف.
- [[HISTTIMEFORMAT]] بيضيف التاريخ والوقت في [[history]]، وفي الملف بيتسجّل الوقت سطر [[#]] ورقم (ثواني من ١٩٧٠) قبل كل أمر.
- [[histappend]] بيخلّي الترمنال لما يقفل **يزوّد** على الملف بدل ما يكتب فوقه (من غيره آخر ترمنال يتقفل بيمسح أوامر الباقيين).
- [[PROMPT_COMMAND='history -a']] بيشغّل [[history -a]] قبل كل prompt، فكل أمر بيتكتب في الملف على طول. علشان كده [[tail]] من شل تاني لقى الأوامر والترمنال لسه مفتوح.

**الغلطة الشائعة:** تعتمد على المسافة عشان تخبّي باسورد وانت ناسي [[HISTCONTROL]]: من غيره الأمر بيتسجّل عادي. والأحسن أصلًا متكتبش الباسورد في الأمر (خليه يتقري من ملف أو من [[read -s]]).` },
          ],
          mac: ["diff", "في zsh [[history]] بتعرض آخر 16 بس، اكتب [[history 1]] عشان الكل."],
          deep: {
            why: "عشان متكتبش أوامر طويلة تاني، وعشان تفتكر كتبت إيه امبارح لما حاجة اشتغلت وعايز تكررها.",
            how: R`bash بيحفظ كل أمر بتكتبه في الذاكرة، ولما تقفل الترمنال بيكتبهم في ملف اسمه [[~/.bash_history]]، فيفضلوا موجودين المرة الجاية. و [[history]] بيعرضهم برقم جنب كل واحد.

و [[!!]] و [[!42]] الشيل بيبدّلهم قبل ما ينفّذ: [[!!]] بتبقى آخر أمر، و [[!42]] الأمر رقم 42.

وأقوى طريقة في الحقيقة Ctrl+R: بتبدأ تكتب أي جزء من الأمر، وهو بيجيبلك آخر أمر فيه الكلام ده وانت بتكتب. Ctrl+R تاني يجيب اللي قبله، و Enter ينفّذ، والأسهم تعدّله الأول.

وحيلة مفيدة: لو بدأت الأمر بمسافة، على أوبونتو مش هيتحفظ في الـ history. مفيد لو فيه باسورد.`,
            when: "كل يوم. أمر docker طويل كتبته امبارح: Ctrl+R واكتب docker.",
            mistakes: "كتابة باسوردات أو مفاتيح جوه الأوامر، فتتحفظ في ملف أي حد يقدر يقراه لو دخل الجهاز. و [[!]] جوه نص بين double quotes ممكن الشيل يفهمه كأمر history."
          },
          teach: R`## bash فاكر كل أمر كتبته، وده بيرجّعهولك

اتشغّل على أوبونتو 24.04 جوه Docker في bash تفاعلي كيوزر [[ali]]، وكتبنا قبل المثال: [[mkdir -p lab]] و [[cd lab]] و [[echo one]] و [[ echo secret-with-space]] (بمسافة في أوله) و [[ls]].

---

## ١. [[history | tail -20]]

[[history]] بيطبع اللستة كلها برقم جنب كل أمر، و [[| tail -20]] بيسيب آخر ٢٠. عندنا كانت ٥ بس:

~~~text اتشغّل فعلًا: جلسة واحدة لكل الدرس (container أوبونتو 24.04، bash تفاعلي حقيقي جوه script كيوزر ali، من غير history قديم)
ali@lab:~$ mkdir -p lab
ali@lab:~$ cd lab
ali@lab:~/lab$ echo one
one
ali@lab:~/lab$  echo secret-with-space
secret-with-space
ali@lab:~/lab$ ls
ali@lab:~$ mkdir -p lab
ali@lab:~$ cd lab
ali@lab:~/lab$ echo one
one
ali@lab:~/lab$  echo secret-with-space
secret-with-space
ali@lab:~/lab$ ls
~~~

لاحظ حاجتين:

- الأمر [[history | tail -5]] نفسه دخل اللستة (رقم 5).
- [[echo secret-with-space]] **مش موجود**. أوبونتو حاطط [[HISTCONTROL=ignoreboth]]، يعني: الأمر اللي بيبدأ بمسافة ميتسجلش، والأمر المكرر ورا بعضه يتسجل مرة واحدة.

~~~text اتشغّل فعلًا (نفس الجلسة؛ الأمر ده اتكتب في الآخر، بعد !42)
ali@lab:~/lab$ echo $HISTCONTROL $HISTSIZE $HISTFILESIZE $HISTFILE
ignoreboth 1000 2000 /home/ali/.bash_history
ali@lab:~/lab$ exit
exit
~~~

| المتغير | معناه |
|---|---|
| [[HISTSIZE]] | كام أمر يفضل في الذاكرة: 1000 |
| [[HISTFILESIZE]] | كام سطر في الملف: 2000 |
| [[HISTFILE]] | الملف اللي بيتحفظ فيه لما تقفل الترمنال |

---

## ٢. [[!!]]

bash بيبدّل [[!!]] بآخر أمر **قبل** التنفيذ، وبيطبع الأمر بعد التبديل عشان تعرف اتنفذ إيه:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/lab$ !!
history | tail -5
    1  mkdir -p lab
    2  cd lab
    3  echo one
    4  ls
    5  history | tail -5
~~~

أول سطر هو الأمر اللي [[!!]] بقت هو. أشهر استخدام: [[sudo !!]] لما أمر يقولك Permission denied.

---

## ٣. [[!42]]

[[!]] ورقم = الأمر رقم كذا في اللستة. عندنا [[!3]]:

~~~text اتشغّل فعلًا (نفس الجلسة)
ali@lab:~/lab$ !3
echo one
one
ali@lab:~/lab$ !42
bash: !42: event not found
~~~

السطر الأول الأمر (رقم 3 = [[echo one]])، والتاني ناتجه. ولو الرقم مش موجود: [[bash: !42: event not found]] (آخر سطرين).

---

## الملف

لما قفلنا الشيل، اتكتب في [[~/.bash_history]]:

~~~text اتشغّل فعلًا (نفس التشغيلة، بعد ما الجلسة قفلت)
ali@lab:~$ cat ~/.bash_history
mkdir -p lab
cd lab
echo one
ls
history | tail -5
echo one
echo $HISTCONTROL $HISTSIZE $HISTFILESIZE $HISTFILE
exit
~~~

[[!!]] و [[!3]] اتسجلوا بالأوامر اللي بقوا هي ([[history | tail -5]] مرة واحدة بس عشان ignoreboth، و [[echo one]])، و [[!42]] اللي فشل متسجلش، و [[exit]] نفسه اتسجل. وده ملف نص عادي: أي حد يقدر يقرا الـ home بتاعك يشوف أوامرك، فمتكتبش باسورد في أمر.

---

## الاختصارات (في الترمنال التفاعلي)

| الزرار | بيعمل |
|---|---|
| Ctrl+R | دوّر في الـ history وانت بتكتب، و Ctrl+R تاني للأقدم |
| السهم لفوق | الأمر اللي قبله |
| Tab | كمّل الاسم، ومرتين يعرض الاحتمالات |
| Ctrl+A و Ctrl+E | أول السطر وآخره |
| Ctrl+W | امسح الكلمة اللي قبل المؤشر |
| Ctrl+L | امسح الشاشة |

> zsh على الماك: [[!!]] و [[!42]] و Ctrl+R نفس الكلام، بس [[history]] لوحده بيعرض آخر 16 بس و [[history 1]] الكل (من الـ docs). وفي PowerShell: [[Get-History]] أو [[h]]، و [[r 42]] بينفّذ رقم 42، و Ctrl+R شغال.

## [[HISTCONTROL]] و [[HISTIGNORE]] و [[HISTTIMEFORMAT]]

[[h.in]] فيه أوامر بتتبعت لـ [[bash -i]] (شيل تفاعلي فيه history):

~~~text اتشغّل فعلًا: تشغيلة واحدة (container أوبونتو 24.04، bash 5.2.21، كيوزر ali)
ali@lab:~/x$ cat h.in
HISTFILE=~/x/h.hist; HISTCONTROL=ignoreboth; HISTIGNORE="ls*:pwd"; HISTTIMEFORMAT="%H:%M  "
echo one
 echo secret
echo one
ls -la
pwd
echo two
^two^three
history
ali@lab:~/x$ bash -i < h.in 2>/dev/null
one
secret
one
total 24
drwxrwxr-x 2 ali ali 4096 Dec 24 09:15 .
drwxr-x--- 1 ali ali 4096 Dec 24 09:15 ..
-rw-rw-r-- 1 ali ali  162 Dec 24 09:15 h.in
-rw-rw-r-- 1 ali ali    6 Dec 24 09:15 l.txt
-rw-rw-r-- 1 ali ali   64 Dec 24 09:15 s.sh
-rw------- 1 ali ali    0 Dec 24 09:15 tmp.BsXcVJVVVk
-rw-rw-r-- 1 ali ali   26 Dec 24 09:15 trace.log
/home/ali/x
two
three
    1  09:15  HISTFILE=~/x/h.hist; HISTCONTROL=ignoreboth; HISTIGNORE="ls*:pwd"; HISTTIMEFORMAT="%H:%M  "
    2  09:15  echo one
    3  09:15  echo two
    4  09:15  echo three
    5  09:15  history
ali@lab:~/x$ bash -c "set -o | grep -E \"histexpand|vi \""; bash -i -c "set -o | grep histexpand" 2>/dev/null
histexpand     	off
vi             	off
histexpand     	on
ali@lab:~/x$ bash -i -c "set +H; echo \"hi!\"" 2>/dev/null
hi!
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[HISTCONTROL=ignoreboth]] | [[ignorespace]] (الأمر اللي قبله مسافة مايتسجلش: [[ echo secret]] مش في الـ history) + [[ignoredups]] (التكرار ورا بعضه: [[echo one]] التانية مااتسجلتش). حط مسافة قبل أي أمر فيه باسورد |
| [[HISTIGNORE="ls*:pwd"]] | patterns مفصولة بـ [[:]] ماتتسجلش: [[ls -la]] و [[pwd]] اختفوا |
| [[HISTTIMEFORMAT="%H:%M  "]] | [[history]] يطبع وقت كل أمر (صيغة [[date]]). مفيد لما تحاول تفتكر عملت إيه على السيرفر إمتى |
| [[^two^three]] | history expansion: كرر آخر أمر وبدّل [[two]] بـ [[three]]. الأمر اللي اتنفذ فعلًا ([[echo three]]) هو اللي اتسجل |
| [[set -o histexpand]] (أو [[set -H]]) | تشغيل الـ [[!]] و [[^]]. مقفول في السكربتات وشغال في التفاعلي |
| [[set +H]] | قفّله: [[echo "hi!"]] اشتغل عادي. من غيره [[!]] جوه double quotes ممكن يتفسر كـ history |
| [[set -o vi]] | تعديل سطر الأوامر بمفاتيح vi بدل emacs (من الدليل: محتاج ترمنال حقيقي تجربه فيه). [[set -o emacs]] يرجّع الافتراضي |

## الخلاصة

[[history]] اللستة، و [[!!]] آخر أمر، و [[!رقم]] أمر معين، و Ctrl+R أسرعهم. والأمر اللي بيبدأ بمسافة مش بيتسجل على أوبونتو.`,
          lines: ["اعرض آخر ٢٠ أمر كتبتهم.", R`[[!!]] الشيل بيبدّلها بآخر أمر كتبته، وبيطبعه قبل ما ينفّذه عشان تشوف هيشغّل إيه. أشهر استخدام: أمر فشل بـ Permission denied، فتكتب [[sudo !!]] بدل ما تكتبه تاني.`, "كرر الأمر رقم ٤٢ في الـ history."],
          sol: R`Ctrl+R بيحوّل الـ prompt لـ [[(reverse-i-search)]]، وأول ما تكتب [[mkdir]] بيظهر آخر أمر فيه الكلمة دي. Ctrl+R تاني بيجيب اللي قبله، وهكذا. Enter بينفّذه زي ما هو، والسهم يمين أو شمال بيحطه في السطر تعدّله، و Ctrl+G (أو Ctrl+C) بيلغي.

لو كتبت ومظهرش حاجة (أو ظهر [[failed reverse-i-search]])، يبقى مفيش أمر فيه الكلمة دي في الـ history. ولو فوّت الأمر اللي عايزه بـ Ctrl+R زيادة، الغي وابدأ تاني؛ Ctrl+S (اللي المفروض يرجع لقدام) في أغلب الترمنالات بتجمّد الشاشة بدل كده، ولو حصل Ctrl+Q بيفكها.`
        },
        {
          cmd: "man / --help",
          title: "الشرح الرسمي",
          desc: R`مش محتاج تحفظ كل flag، محتاج تعرف تلاقيه. [[man grep]] (من manual) بيفتح الدليل الرسمي للأمر جوه [[less]]، فـ [[/]] تدوّر جواه على الكلمة أو الـ flag، و [[q]] تخرج. وفي جزء SYNOPSIS أي حاجة بين أقواس مربعة اختيارية، و [[...]] معناها ممكن تتكرر.

[[ls --help]] نسخة مختصرة في صفحة واحدة بتتطبع على الشاشة. و [[tldr tar]] بيجيبلك أشهر الأمثلة الجاهزة للأمر، وده غالبًا اللي انت محتاجه؛ محتاج تسطّبه الأول: على أوبونتو 24.04 [[pipx install tldr]] (باكدجات apt القديمة [[tldr]] و [[tealdeer]] مبقتش بتعرف تنزّل الصفحات)، وعلى أوبونتو 26.04 [[sudo apt install tealdeer]] وبعدها [[tldr --update]].

ومتقراش الـ man من أوله لآخره: دوّر بـ [[/]] على اللي محتاجه على طول. ولو فيه رمز مش فاهمه في أمر، شوف تاب «الرموز».`,
          example: R`man grep
ls --help
tldr tar`,
          try: "سطّب tldr واقرا أمثلة [[find]].",
          ref: [
            { t: R`man(1)`, url: "https://man7.org/linux/man-pages/man1/man.1.html" },
            { t: R`man-pages(7): أقسام الدليل`, url: "https://man7.org/linux/man-pages/man7/man-pages.7.html" },
            { t: R`tldr-pages`, url: "https://tldr.sh/" },
          ],
          pre: [
            { to: "bash/less", why: R`man بيفتح الصفحة جوه less` },
            { to: "bash/grep", why: R`--help | grep -- عشان تلاقي flag` },
          ],
          practice: [
            { lvl: 'سريع', t: R`لاقي معنى خيار من غير ما تفتح الـ manual كله: [[ls --help | grep -- ' -S ']].`, done: R`سطر واحد: [[-S]] وجنبه [[sort by file size, largest first]]. و [[--]] معناها «اللي بعدي مش خيارات»: هنا الكلمة بادئة بمسافة فـ grep كان هيفهمها من غيرها كمان، لكن لو كتبت [[grep '-S']] من غير مسافة grep بيفتكرها خيار ليه ويقول [[invalid option -- 'S']]. فعوّد نفسك على [[--]] قبل أي كلمة بتدوّر عليها بادئة بـ [[-]].`, sol: R`~~~bash
ls --help | grep -- ' -S '
ls --help | grep '-S'; echo "exit=$?"
~~~

~~~text الناتج
$ ls --help | grep -- ' -S '
  -S                         sort by file size, largest first
$ ls --help | grep '-S'; echo "exit=$?"
grep: invalid option -- 'S'
Usage: grep [OPTION]... PATTERNS [FILE]...
Try 'grep --help' for more information.
exit=2
~~~

**ليه كده:** [[--help]] بيطبع كل الخيارات سطر سطر، و grep بيجيب السطر اللي فيه [[ -S ]] بالمسافات حواليه (عشان ميجيبش [[--size]] أو كلمات فيها S). و [[--]] بتقول لـ grep «خلّصت الخيارات، اللي جاي ده الكلمة». في السطر التاني الكلمة [[-S]] من غير مسافة قبلها، فـ grep افتكرها خيار ليه وقال invalid option وخرج بكود 2.

**الغلطة الشائعة:** تشيل المسافات وتكتب [[grep -- -S]]: هيطلّع كل سطر فيه [[-S]] في أي حتة، زي [[--si]] لو بقت كابيتال أو أمثلة. المسافات جزء من الـ pattern.` },
            { lvl: 'تطبيق', t: R`لاقي أمر من غير ما تعرف اسمه: [[man -k partition]] (أو [[apropos partition]]). وبعدين قارن [[man crontab]] بـ [[man 5 crontab]].`, done: R`[[man -k]] بيطلّع سطور شكلها اسم أمر وجنبه رقم بين قوسين وشرح قصير (زي [[fdisk (8)]]). و [[man 5 crontab]] بيفتح شرح **شكل الملف** (الخمس خانات)، مش شرح الأمر اللي في section 1.`, sol: R`~~~bash
man -k partition | head -5
whatis crontab
man crontab
man 5 crontab
~~~

~~~text الناتج (ubuntu:24.04 بعد ما رجّعنا الـ man pages: الصورة الأصلية «minimized» ومن غيرها man بيطبع رسالة بس)
$ man -k partition | head -5
proc_partitions (5)  - major and minor numbers of partitions
addpart (8)          - tell the kernel about the existence of a partition
cfdisk (8)           - display or manipulate a disk partition table
delpart (8)          - tell the kernel to forget about a partition
fdisk (8)            - manipulate disk partition table
$ whatis crontab
crontab (1)          - maintain crontab files for individual users (Vixie Cron)
crontab (5)          - tables for driving cron
$ MANPAGER=cat man crontab | sed -n "/^NAME/,+1p"
NAME
       crontab - maintain crontab files for individual users (Vixie Cron)
$ MANPAGER=cat man 5 crontab | grep -m1 -A6 "field.*allowed values"
              field          allowed values
              -----          --------------
              minute         0-59
              hour           0-23
              day of month   0-31
              month          0-12 (or names, see below)
              day of week    0-7 (0 or 7 is Sun, or use names)
~~~

**ليه كده:** [[man -k]] (هو نفسه [[apropos]]) بيدوّر في **أسماء وأوصاف** كل الصفحات مش في محتواها، فبتلاقي [[fdisk]] وانت مش عارف اسمه. الرقم بين القوسين هو الـ section: 1 أوامر عادية، 5 أشكال ملفات، 8 أوامر إدارة النظام. [[whatis]] بيوريك إن [[crontab]] له صفحتين، و [[man crontab]] من غير رقم بيفتح أول واحدة (الأمر)، و [[man 5 crontab]] بيفتح شكل الملف بجدول الخمس خانات. و [[MANPAGER=cat]] بيطبع الصفحة بدل ما يفتحها في [[less]]، فتقدر تعدّيها على grep.

**الغلطة الشائعة:** (من الدوكيومنتيشن، لأن احنا عملنا [[mandb]] قبل أول تجربة) [[man -k]] يطبع [[nothing appropriate]] على سيرفر جديد: قاعدة البيانات بتاعته لسه متعملتش، و [[sudo mandb]] بيعملها. وفي صور Docker الصغيرة الصفحات نفسها متشالة، والحل هناك [[unminimize]] أو [[--help]].` },
            { lvl: 'تحدي', t: R`الأوامر اللي جوه bash نفسه: [[type -a echo]] و [[type cd]]، وبعدين [[help cd]] بدل [[man cd]]، ولاقي فيه الفرق بين [[-P]] و [[-L]].`, done: R`[[type -a echo]] بيطبع [[echo is a shell builtin]] وبعدها مسار أو اتنين زي [[/usr/bin/echo]]، يعني فيه نسختين والـ builtin هو اللي بيشتغل. [[type cd]] بيقول builtin بس (مفيش برنامج اسمه cd)، و [[help cd]] بيشرح [[-L]] (يمشي ورا الـ symlinks) و [[-P]] (المسار الحقيقي).`, sol: R`~~~bash
type -a echo
type cd; type -a cd
help cd | grep -E '^ +-(L|P)' -A1
~~~

~~~text الناتج
$ type -a echo
echo is a shell builtin
echo is /usr/bin/echo
echo is /bin/echo
$ type cd; type -a cd
cd is a shell builtin
cd is a shell builtin
$ help cd | grep -E '^ +-(L|P)' -A1
      -L	force symbolic links to be followed: resolve symbolic
    		links in DIR after processing instances of $__bt..'
      -P	use the physical directory structure without following
    		symbolic links: resolve symbolic links in DIR before
~~~

**ليه كده:** [[type -a]] بيطبع **كل** حاجة بالاسم ده بالترتيب اللي bash بيدوّر بيه، والأولى هي اللي بتشتغل: [[echo]] الـ builtin بيكسب على [[/usr/bin/echo]] (و [[/bin/echo]] نفس الملف لأن [[/bin]] في أوبونتو link لـ [[/usr/bin]]). [[cd]] builtin بس: لازم يكون جوه الشل لأنه بيغيّر فولدر الشل نفسه. والـ builtins ملهاش [[man]] لوحدها (هتفتحلك صفحة bash الضخمة كلها)، و [[help]] هو الـ manual بتاعها. [[-L]] (الافتراضي) بيمشي ورا الـ symlink ويفتكر المسار اللي دخلت منه، و [[-P]] بيروح للمسار الحقيقي على الديسك.

**الغلطة الشائعة:** تقرا [[man echo]] وتستخدم خيار من هناك وميشتغلش زي ما متوقّع: انت بتقرا صفحة [[/usr/bin/echo]] والشغال هو الـ builtin. [[help echo]] هو المرجع الصح.` },
          ],
          mac: ["diff", "أوامر كتير على الماك مش بتفهم [[--help]]، استخدم [[man]]."],
          deep: {
            why: "مستحيل تحفظ كل flag لكل أمر. ومش محتاج. محتاج تعرف تلاقي المعلومة بسرعة، حتى من غير نت.",
            how: R`[[man]] (من manual) بيفتح الدليل الرسمي للأمر، وبيفتحه جوه [[less]]، فكل اللي اتعلمته هناك شغال: [[/]] تدوّر، و [[q]] تخرج.

الدليل مقسّم أجزاء: NAME إيه الأمر، و SYNOPSIS شكل كتابته، و DESCRIPTION و OPTIONS شرح كل flag، وأحيانًا EXAMPLES. وفي SYNOPSIS: أي حاجة بين أقواس مربعة اختيارية، والنقط [[...]] معناها «ممكن تكرر».

و [[--help]] نسخة مختصرة في صفحة واحدة. و [[tldr]] أداة بتجيبلك أشهر ٥ أمثلة للأمر، وده غالبًا اللي انت محتاجه.`,
            when: "نسيت flag. عايز تعرف أمر بيقدر يعمل إيه كمان. شايف أمر في شرح أونلاين ومش فاهم جزء منه.",
            mistakes: "إنك تقرا الـ man من أوله لآخره. دوّر بـ [[/]] على الكلمة أو الـ flag اللي محتاجه على طول."
          },
          teach: R`## ٣ مستويات شرح: [[man]] الكامل، و [[--help]] المختصر، و [[tldr]] الأمثلة

اتشغّلوا على أوبونتو 24.04 جوه Docker. ملحوظة: صورة Docker «minimized»، فـ [[man grep]] فيها بيطبع [[This system has been minimized by removing packages and content...]] ومفيش صفحات. عشان نجرّب رجّعنا الصفحات (زي أوبونتو العادي على لابتوب).

---

## ١. [[man grep]]

[[man]] = manual. بيفتح الدليل جوه [[less]] (الأسهم و Space تتحرك، و [[/كلمة]] تدوّر، و [[n]] اللي بعدها، و [[q]] تخرج). أوله:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس (container أوبونتو 24.04؛ أول جزء كـ root بيرجّع الصفحات، والباقي كيوزر ali بـ MANPAGER=cat و MANWIDTH=80 عشان الصفحة تتطبع بدل less)
root@lab:~# man grep
This system has been minimized by removing packages and content that are
not required on a system that users do not log into.

root@lab:~# rm /etc/dpkg/dpkg.cfg.d/excludes; apt-get install -y -qq --reinstall man-db manpages grep coreutils tar > /dev/null 2>&1
root setup: /usr/bin/man pipx=/usr/bin/pipx
root@lab:~# man grep
This system has been minimized by removing packages and content that are
not required on a system that users do not log into.

root@lab:~# rm /etc/dpkg/dpkg.cfg.d/excludes; apt-get install -y -qq --reinstall man-db manpages grep coreutils tar > /dev/null 2>&1
root setup: /usr/bin/man pipx=/usr/bin/pipx
~~~

### [[GREP(1)]]

الرقم بين القوسين «القسم»: [[1]] أوامر عادية، و [[5]] شكل ملفات الإعدادات، و [[8]] أوامر الأدمن. فيه أسامي في أكتر من قسم، فـ [[man 5 passwd]] شكل ملف [[/etc/passwd]] و [[man passwd]] الأمر.

### نقرا SYNOPSIS

[[grep [OPTION...] PATTERNS [FILE...]]]:

| الحتة | معناها |
|---|---|
| [[grep]] | اسم الأمر نفسه، بتكتبه زي ما هو |
| [[[OPTION...]]] | بين أقواس مربعة = اختياري، و [[...]] = ممكن أكتر من واحد |
| [[PATTERNS]] | من غير أقواس = لازم |
| [[[FILE...]]] | ملف أو أكتر، اختياري (من غيره بيقرا الـ stdin) |

### دوّر على flag

بدل ما تقرا كله: [[/-i]] وانت جوه man. اللي هتلاقيه:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ man grep | grep -A2 -- '-i, --ignore-case'
       -i, --ignore-case
              Ignore  case  distinctions  in  patterns and input data, so that
              characters that differ only in case match each other.
ali@lab:~$ man 5 passwd | head -1; man passwd | head -1
PASSWD(5)               File Formats and Configuration               PASSWD(5)
PASSWD(1)                        User Commands                       PASSWD(1)
~~~

الشكل القصير [[-i]] والطويل [[--ignore-case]] نفس الحاجة.

---

## ٢. [[ls --help]]

البرنامج نفسه بيطبع ملخص على الشاشة (من غير less):

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ls --help | head -6
Usage: ls [OPTION]... [FILE]...
List information about the FILEs (the current directory by default).
Sort entries alphabetically if none of -cftuvSUX nor --sort is specified.

Mandatory arguments to long options are mandatory for short options too.
  -a, --all                  do not ignore entries starting with .
ali@lab:~$ ls --help | wc -l
139
~~~

بس هو 139 سطر، فـ [[ls --help | grep -- -h,]] أسرع:

~~~text اتشغّل فعلًا (نفس التشغيلة)
ali@lab:~$ ls --help | grep -- -h,
  -h, --human-readable       with -l and -s, print sizes like 1K 234M 2G etc.
~~~

[[--]] قبل [[-h,]] بتقول لـ grep «اللي بعدي مش flag ليك، ده الكلمة اللي بدوّر عليها».

---

## ٣. [[tldr tar]]

[[tldr]] (too long; didn't read) بيجيب صفحة قصيرة فيها أشهر الأمثلة من مشروع tldr-pages على النت. **مش متسطب لوحده، وجربنا طرق التسطيب على أوبونتو 24.04**:

| الطريقة | النتيجة |
|---|---|
| [[sudo apt install tldr]] (نسخة 0.9.2) | [[tldr --update]] فشل: [[Did not find end of central directory signature]] |
| [[sudo apt install tealdeer]] (1.6.1) | فشل في تنزيل الصفحات: [[invalid Zip archive]] |
| [[npm i -g tldr]] مع Node 18 بتاع apt | وقع بـ [[ERR_REQUIRE_ESM]] |
| [[pipx install tldr]] (نسخة 3.4.4) | اشتغل ونزّل الصفحات من غير مشاكل |

~~~text اتشغّل فعلًا: تشغيلة تانية (container أوبونتو 24.04 جديد، أول صفين في الجدول)
ali@lab:~$ sudo apt-get install -y -qq tldr > /dev/null 2>&1; tldr --version 2>&1 | head -1
0.9.2
ali@lab:~$ mkdir -p ~/.local/share; timeout 90 tldr --update 2>&1 | head -3
Downloading tldr pages to /home/ali/.local/share/tldr
tldr: Data.Binary.Get.runGet at position 4: Did not find end of central directory signature
CallStack (from HasCallStack):
ali@lab:~$ sudo apt-get remove -y -qq tldr > /dev/null 2>&1; sudo apt-get install -y -qq tealdeer > /dev/null 2>&1; tldr --version; timeout 90 tldr --update 2>&1 | tail -2
tealdeer 1.6.1
    0: Could not decompress downloaded ZIP archive
    1: invalid Zip archive: Could not find central directory end
~~~

(صف npm من تجربة قبل كده، متكررش في التشغيلة دي.) النسخ القديمة بتنزّل الصفحات من رابط اتغير. وعلى أوبونتو 26.04 [[sudo apt install tealdeer]] (1.8.1) اشتغل بعد [[tldr --update]] (برضه من تجربة قبل كده). ناتج [[tldr tar]]:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ لحد أول مثال بس. الناتج رايح لـ head، فكل مثال طلع في سطر: الجملة وبعدها الأمر)
ali@lab:~$ pipx install tldr 2>&1 | tail -2
  These manual pages are now globally available
    - man1/tldr.1
ali@lab:~$ ~/.local/bin/tldr --version; ~/.local/bin/tldr tar | head -14
tldr 3.4.4 (Client Specification 2.3)
  tar
  Archiving utility.  Often combined with a compression method, such as $__btgzip$__bt or $__btbzip2$__bt.  More information: https://www.gnu.org/software/tar/manual/tar.html.
  - [c]reate an archive and write it to a [f]ile:    tar cf path/to/target.tar path/to/file1 path/to/file2 ...
~~~

كل مثال: جملة بتقول بيعمل إيه (والحروف بين [[[ ]]] بتشاور على الـ flag جت منين)، وبعدها الأمر. و [[path/to/...]] بتتبدل بمساراتك.

---

الترتيب العملي:

1. مثال سريع: [[tldr]].
2. flag نسيته: [[--help]] ومعاه [[grep]].
3. كل التفاصيل: [[man]] وجواه [[/]].

> على الماك [[man]] موجود، وأوامر كتير هناك (نسخ BSD) مبتفهمش [[--help]] (من الـ docs). وفي PowerShell: [[Get-Help Get-ChildItem -Examples]]، بس الأمثلة مش بتيجي مع PowerShell 7 (جربناها وطلّعت ملخص قصير)، فمحتاج [[Update-Help]] مرة أو [[-Online]].

## الخلاصة

[[tldr]] الأول، و [[--help]] لو محتاج flag، و [[man]] لما تحتاج كل حاجة. وجوه man متقراش، دوّر بـ [[/]].`,
          lines: [
            "manual: الدليل الكامل لأمر grep. q للخروج.",
            R`[[--help]] بيطبع شرح مختصر للأمر وكل الـ flags بتاعته على الشاشة مرة واحدة، من غير ما يفتح [[less]]. أسرع من [[man]] لما تكون عارف الأمر وناسي flag بس. معظم الأوامر بتفهمه، بس مش كلها.`,
            "أمثلة جاهزة ومختصرة (محتاج تسطّب tldr الأول)."
          ],
          sol: R`على أوبونتو 24.04: [[sudo apt install pipx]] وبعدين [[pipx install tldr]] (بيحطه في [[~/.local/bin]]، و [[pipx ensurepath]] يزوّده للـ PATH). جربنا البدايل ومنفعتش: [[apt install tldr]] (0.9.2) و [[apt install tealdeer]] (1.6.1) فشلوا في تنزيل الصفحات، و [[npm i -g tldr]] مع Node 18 بتاع apt وقع بـ [[ERR_REQUIRE_ESM]]. وعلى أوبونتو 26.04 [[sudo apt install tealdeer]] وبعدين [[tldr --update]] اشتغل. وعلى الماك [[brew install tlrc]] (من الـ docs). بعدها [[tldr find]] بيطبع وصف في سطر وتحته أمثلة جاهزة، زي البحث بالاسم أو الامتداد، والبحث بتاريخ التعديل، وتنفيذ أمر على كل نتيجة.

لو قالك [[No tldr entry for find]] أو [[Page cache not found]]، يبقى الصفحات لسه ماتحمّلتش (أو الجهاز مش واصل للنت)، شغّل [[tldr --update]]. ولو شفت flag في tldr وعايز تفاصيله، ساعتها [[man find]] وابحث جواه بـ [[/]] زي less.`
        },
        {
          cmd: "Git Bash و سويتشات ويندوز",
          title: "tasklist /FI من Git Bash: Invalid argument 'C:/Program Files/Git/FI'، والحل //FI",
          learn: R`تعرف إن Git Bash بيحوّل أي argument شكله مسار ([[/FI]]) لمسار ويندوز قبل ما يبعته لبرنامج ويندوز، وتمنع ده بـ [[//]] أو [[MSYS_NO_PATHCONV=1]]، وتقفل أو تستنى عملية ويندوز من سكربت bash صح.`,
          out: R`[[tasklist //FI "IMAGENAME eq explorer.exe" //NH]] بيطبع سطر [[explorer.exe]]، و [[taskkill //PID 99999 //F]] بيقول [[not found]] بدل [[Invalid argument]].`,
          desc: R`من Git Bash على ويندوز كتبت أمر ويندوز عادي:

[[tasklist /FI "IMAGENAME eq explorer.exe"]]

ورجع: [[ERROR: Invalid argument/option - 'C:/Program Files/Git/FI'.]]

انت كتبت [[/FI]]، و [[tasklist]] استلم [[C:/Program Files/Git/FI]]. السبب: Git Bash (مبني على MSYS2) لما بيشغّل برنامج ويندوز ([[.exe]] مش من أدوات MSYS)، بيحوّل أي argument أوله [[/]] لمسار ويندوز، لأن [[/]] في Git Bash هو فولدر تسطيب Git. ده بيخلي [[notepad /c/Users/you/a.txt]] يشتغل، بس بيبوّظ سويتشات ويندوز اللي بتبدأ بـ [[/]].

الحلول: [[//FI]] (الاتنين بيتحوّلوا لـ [[/FI]] واحدة)، أو [[MSYS_NO_PATHCONV=1]] قبل الأمر (يقفل التحويل للأمر ده بس)، أو [[MSYS2_ARG_CONV_EXCL='*']]. وفي سكربت: [[taskkill //PID 123 //F]]، ولفّة تستنى العملية تخلص بـ [[tasklist | grep]] (لأن [[tasklist]] بيرجع 0 حتى لو ملقاش حاجة).`,
          example: R`# Git Bash (Windows):
tasklist /FI "IMAGENAME eq explorer.exe"
tasklist //FI "IMAGENAME eq explorer.exe" //NH
MSYS_NO_PATHCONV=1 tasklist /FI "IMAGENAME eq explorer.exe" /NH
cmd //c echo /FI //PID /c/x
taskkill //PID 99999 //F; echo "exit=$?"
ping -n 30 127.0.0.1 >/dev/null & pid=$(tasklist //FI "IMAGENAME eq PING.EXE" //NH //FO CSV | head -1 | cut -d, -f2 | tr -d '"'); echo "bash=$! windows=$pid"
taskkill //PID "$pid" //F
for i in $(seq 1 30); do tasklist //FI "IMAGENAME eq PING.EXE" //NH | grep -qi ping || break; sleep 2; done; echo "gone (i=$i)"`,
          lines: [
            R`الغلطة: [[/FI]] اتحوّلت لـ [[C:/Program Files/Git/FI]] قبل ما توصل، و [[tasklist]] رد [[ERROR: Invalid argument/option]] وكود 1.`,
            R`الحل الأول: [[//FI]] و [[//NH]]. Git Bash بيشوف [[//]] فبيشيل واحدة ومبيحوّلش. و [[/NH]] = من غير سطر العناوين.`,
            R`الحل التاني: [[MSYS_NO_PATHCONV=1]] قبل الأمر = متغيّر بيئة للأمر ده بس، بيقفل التحويل خالص، فتكتب الأمر بشكل ويندوز العادي.`,
            R`عشان تشوف بعينك إيه اللي بيوصل: [[cmd //c echo]] بيطبع الـ arguments زي ما استلمها. [[/FI]] بقت مسار، و [[//PID]] بقت [[/PID]]، و [[/c/x]] بقت [[C:/x]].`,
            R`[[taskkill]] برقم مش موجود (آمن): [[//PID]] و [[//F]] (force). الرد [[ERROR: The process "99999" not found.]] وكود 128، يعني السويتشات وصلت صح.`,
            R`شغّل [[ping]] في الخلفية ([[&]])، وهات رقمه **في ويندوز** من [[tasklist]] بصيغة CSV ([[//FO CSV]]): العمود التاني هو الـ PID. [[$!]] رقم bash، وده مختلف.`,
            R`اقفلها بالرقم بتاع ويندوز: [[SUCCESS: The process with PID ... has been terminated.]]`,
            R`استنى عملية تخلص: كل ٢ ثانية لحد ٣٠ مرة، [[grep -qi]] بيرجع 1 لما الاسم يختفي فـ [[||]] بيعمل [[break]]. ومنعتمدش على كود [[tasklist]] لأنه 0 حتى لو مفيش نتايج.`,
          ],
          mac: ["linux", "ده في Git Bash على ويندوز بس. bash على لينكس والماك و WSL مبيحوّلش arguments خالص، ومفيهوش [[tasklist]] أصلًا (فيه [[ps]] و [[kill]])."],
          try: R`في Git Bash: جرّب [[tasklist /FI ...]] وبعدين [[//FI]] و [[MSYS_NO_PATHCONV=1]]، و [[cmd //c echo /FI //PID /c/x /usr]] واقرا كل argument وصل إزاي. وبعدين شغّل [[ping -n 30 127.0.0.1 >/dev/null &]] وقارن [[$!]] بالرقم في [[tasklist]] وفي [[ps]] (عمود [[WINPID]])، واقفله بـ [[taskkill //PID]].`,
          teach: R`## العَرَض

سكربت bash بيشتغل في Git Bash على ويندوز، ومحتاج يعرف برنامج شغّال ولا لأ، ويقفله:

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في Git Bash على ويندوز 11 (اسم اليوزر في المسارات اتغيّر لـ ahmed)
$ tasklist /FI "IMAGENAME eq explorer.exe"
ERROR: Invalid argument/option - 'C:/Program Files/Git/FI'.
Type "TASKLIST /?" for usage.
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ taskkill /PID 99999 /F
ERROR: Invalid argument/option - 'C:/Program Files/Git/PID'.
Type "TASKKILL /?" for usage.
~~~

الأمر نفسه شغّال في CMD و PowerShell. يبقى المشكلة في **اللي بين bash والبرنامج**.

---

## ١. البرنامج استلم إيه؟

[[cmd //c echo]] بيطبع الـ arguments زي ما وصلته، فبيكشف التحويل:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ cmd //c echo /FI /usr /c/x //PID "a b"
"C:/Program Files/Git/FI" "C:/Program Files/Git/usr" C:/x /PID "a b"
$ echo /FI; printf '%s\n' /FI
/FI
/FI
~~~

| كتبت | وصل | ليه |
|---|---|---|
| [[/FI]] | [["C:/Program Files/Git/FI"]] | أوله [[/]] فاتعامل كمسار جوه Git Bash، و [[/]] هنا = [[C:/Program Files/Git]] |
| [[/usr]] | [["C:/Program Files/Git/usr"]] | نفس الحكاية (وده فولدر حقيقي فعلًا) |
| [[/c/x]] | [[C:/x]] | [[/c/]] في Git Bash = درايف [[C:]] |
| [[//PID]] | [[/PID]] | [[//]] = «ده مش مسار»، فبيشيل واحدة ويسيبها |
| [["a b"]] | [["a b"]] | مش مسار، ما اتغيّرش |

التحويل ده اسمه **MSYS path conversion**. Git Bash مش لينكس: البرامج اللي بتشغّلها من جوّاه برامج ويندوز عادية مبتفهمش [[/c/Users]]، فـ Git Bash بيترجم المسارات قبل ما يبعتها. ده اللي بيخلي [[notepad /c/Users/you/a.txt]] يفتح الملف. بس سويتشات ويندوز ([[/FI]] و [[/PID]] و [[/F]] و [[/all]]) شكلها مسارات، فبتتبوّظ.

وده بيحصل بس مع برامج ويندوز. أوامر bash نفسها مش بتتأثر ([[echo /FI]] و [[printf '%s' /FI]] بيطبعوا [[/FI]]).

أمثلة تانية اتجرّبت:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ مختصر: بعدها طبع صفحة الاستخدام كلها)
$ ipconfig /all

Error: unrecognized or incomplete command line.
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة؛ < /dev/null عشان CMD يلاقي نهاية الدخل ويقفل)
$ cmd /c "echo x" < /dev/null
Microsoft Windows [Version 10.0.26300.10253]
(c) Microsoft Corporation. All rights reserved.

C:\Users\ahmed\lab>
~~~

التانية خطيرة: [[/c]] اتحوّلت لـ [[C:/]]، فـ [[cmd]] ماشافش [[/c]] خالص، وفتح CMD تفاعلي **جوه** Git Bash (وكان هيستنى أوامر لو مفيش EOF). الحل [[cmd //c]].

---

## ٢. ٣ حلول

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ tasklist //FI "IMAGENAME eq explorer.exe" //NH

explorer.exe                 12680 Console                    1    294,648 K
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ MSYS_NO_PATHCONV=1 tasklist /FI "IMAGENAME eq explorer.exe" /NH

explorer.exe                 12680 Console                    1    294,648 K
~~~

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ MSYS2_ARG_CONV_EXCL='*' tasklist /FI "IMAGENAME eq explorer.exe" /NH

explorer.exe                 12680 Console                    1    294,648 K
~~~

| الحل | إمتى |
|---|---|
| [[//FI]] | سويتش أو اتنين في أمر واحد. أسرع حاجة |
| [[MSYS_NO_PATHCONV=1 cmd ...]] | أمر فيه سويتشات كتير. ده متغيّر خاص بـ Git for Windows، بيقفل التحويل للأمر ده بس |
| [[MSYS2_ARG_CONV_EXCL='*']] | الطريقة الرسمية في MSYS2 (بتشتغل في Git Bash كمان). ممكن بدل [['*']] تكتب بدايات معينة متتحوّلش، زي [['/FI;/PID']] |
| [[export MSYS_NO_PATHCONV=1]] في أول السكربت | سكربت كله أوامر ويندوز. بس خد بالك: أي مسار bash بعدها ([[/c/Users/...]]) مش هيتحوّل، فاكتب مسارات ويندوز ([[C:/Users/...]]) |

> متغيّر اسمه [[MSYS_NO_PCONV]] بيتكتب في أماكن على النت: **مش شغّال**. اتجرّب: [[MSYS_NO_PCONV=1 tasklist /FI ...]] طلّع نفس [[Invalid argument/option - 'C:/Program Files/Git/FI']]. الاسم الصح [[MSYS_NO_PATHCONV]]:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ MSYS_NO_PCONV=1 tasklist /FI "IMAGENAME eq explorer.exe" /NH
ERROR: Invalid argument/option - 'C:/Program Files/Git/FI'.
Type "TASKLIST /?" for usage.
~~~

ومسار من Git Bash لويندوز أو العكس من غير تخمين: [[cygpath]].

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ cygpath -w /usr/bin
C:\Program Files\Git\usr\bin
$ cygpath -u 'C:\Windows\System32'
/c/Windows/System32
$ cygpath -m ~
C:/Users/ahmed
~~~

[[-w]] شكل ويندوز بـ [[\]]، و [[-u]] شكل Git Bash، و [[-m]] (mixed) شكل ويندوز بـ [[/]] (بيشتغل في أغلب برامج ويندوز ومش محتاج escaping في bash).

---

## ٣. اقفل عملية ويندوز من سكربت bash

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ taskkill //PID 99999 //F; echo "exit=$?"
ERROR: The process "99999" not found.
exit=128
~~~

([[99999]] رقم مش موجود، فالتجربة آمنة.) الرسالة اتغيّرت من [[Invalid argument]] لـ [[not found]]: السويتشات وصلت صح.

وفخ تاني: رقم العملية في bash مش هو رقمها في ويندوز.

~~~text اتشغّل فعلًا (نفس التشغيلة؛ sleep 1 عشان ping يلحق يبان في tasklist)
$ ping -n 30 127.0.0.1 >/dev/null & sleep 1; pid=$(tasklist //FI "IMAGENAME eq PING.EXE" //NH //FO CSV | head -1 | cut -d, -f2 | tr -d '"'); echo "bash=$! windows=$pid"
bash=121368 windows=2628
$ ps | awk 'NR==1 || /ping/'
      PID    PPID    PGID     WINPID   TTY         UID    STIME COMMAND
   121368  121336  121320       2628  ?         197609 07:50:33 /c/WINDOWS/system32/ping
$ taskkill //PID "$pid" //F
SUCCESS: The process with PID 2628 has been terminated.
$ sleep 1; jobs; ps | grep -ci ping
[1]+  Exit 1                     ping -n 30 127.0.0.1 > /dev/null
0
~~~

| الرقم | منين | بيتستخدم في |
|---|---|---|
| [[$!]] و [[PID]] في [[ps]] | Git Bash (MSYS) بيدّي أرقام خاصة بيه | [[kill]] و [[wait]] جوه bash |
| [[WINPID]] في [[ps]]، والعمود التاني في [[tasklist]] | رقم ويندوز الحقيقي | [[taskkill]] و Task Manager و PowerShell |

و [[ps -W]] بيعرض عمليات ويندوز كلها (مش بس اللي اتشغّلت من Git Bash) بعمود [[WINPID]].

---

## ٤. استنى لحد ما العملية تخلص

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ ping -n 1 127.0.0.1 | grep -i loss
    Packets: Sent = 1, Received = 0, Lost = 1 (100% loss),
$ ping -n 6 127.0.0.1 >/dev/null &
$ for i in $(seq 1 30); do tasklist //FI "IMAGENAME eq PING.EXE" //NH | grep -qi ping || break; sleep 2; done; echo "gone (i=$i)"
gone (i=14)
$ echo "after ~$SECONDS s"
after ~31 s
~~~

[[i=14]]: اللفّة شافته موجود ١٣ مرة (بعد كل مرة [[sleep 2]])، والمرة الـ ١٤ [[grep]] ملقاهوش فخرجت. و [[ping -n 6]] خد هنا حوالي ٣٠ ثانية مش ٥، لأن الجهاز ده مش بيرد على ping لـ 127.0.0.1 (أول سطر: [[100% loss]])، فكل محاولة بتستنى الـ timeout. ده بالظبط سبب إن اللفّة بتسأل لحد ما العملية تختفي بدل ما تستنى وقت ثابت.

ليه [[grep]] ومش كود [[tasklist]]؟

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ tasklist //FI "IMAGENAME eq PING.EXE" //NH; echo "exit=$?"
INFO: No tasks are running which match the specified criteria.
exit=0
~~~

[[tasklist]] بيرجع **0** حتى لو مفيش ولا عملية. فـ [[if tasklist ...]] دايمًا صح. [[grep -qi ping]] هو اللي بيقول «لسه موجودة» (0) أو «اختفت» (1). و [[seq 1 30]] مع [[sleep 2]] = أقصى ٦٠ ثانية، فاللفّة مبتعلقش للأبد. وفي الحالة الحقيقية نفس السطر كان بيستنى برنامج النفق يقفل بعد ما الأداة تطلب منه:

~~~bash
for i in $(seq 1 30); do tasklist | grep -qi vpnlab || break; sleep 2; done
~~~

---

## ٥. فخ: المسار جوه كود [[python -c]] مبيتحوّلش

التحويل بيحصل للـ **arguments** اللي شكلها مسار بس. لو المسار مكتوب **جوه** نص الكود نفسه، Git Bash مبيلمسوش:

~~~text اتشغّل فعلًا (نفس التشغيلة؛ الفولدر ~/lab فيه report/users.csv، و python هو Python 3.14 بتاع ويندوز)
$ cd report; python --version
Python 3.14.3
$ python -c "print(open('$PWD/users.csv').read())"
Traceback (most recent call last):
  File "<string>", line 1, in <module>
    print(open('/c/Users/ahmed/lab/report/users.csv').read())
          ~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
FileNotFoundError: [Errno 2] No such file or directory: '/c/Users/ahmed/lab/report/users.csv'
~~~

الملف موجود. بس [[$PWD]] في Git Bash شكله [[/c/Users/...]]، و bash حطه جوه النص، والنص كله argument واحد شكله كود مش مسار، فاتبعت زي ما هو. وبايثون على ويندوز برنامج ويندوز عادي، مبيعرفش يعني إيه [[/c/]]. (وبرضه مسار [[/tmp/...]] في Git Bash مش [[C:\tmp]]: [[cd /tmp && pwd -W]] طلّع فولدر الـ Temp بتاع اليوزر في ويندوز، مش [[C:\tmp]].)

**الحل:** ابعت المسار كـ argument لوحده، فـ Git Bash يحوّله:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ python -c "import sys; print(sys.argv[1]); print(open(sys.argv[1]).read())" "$PWD/users.csv"
C:/Users/ahmed/lab/report/users.csv
id,name
1,mona

$ python -c "print(open(r'$(cygpath -w "$PWD/users.csv")').read())"
id,name
1,mona

$ python -c "print(open('users.csv').read())"
id,name
1,mona
~~~

| الطريقة | ليه بتشتغل |
|---|---|
| المسار argument لوحده ([[sys.argv[1] ]]) | Git Bash بيحوّله لـ [[C:/Users/...]] قبل ما يبعته. أحسن حل |
| [[$(cygpath -w ...)]] جوه النص | [[cygpath]] بيحوّل بإيدك لـ [[C:\Users\...]]، و [[r'...']] في بايثون عشان الـ [[\]] متتقريش escape |
| مسار نسبي ([['users.csv']]) | مفيش [[/c/]] خالص. بس لازم تكون في الفولدر الصح |

ونفس الكلام في متغير بيئة: [[CSV="$PWD/users.csv" python -c "import os; print(os.environ['CSV'])"]] طبع [[C:/Users/...]]: Git Bash حوّل قيمة المتغير لأنها شكلها مسار. ونفس الفخ مع [[node -e]] بس الرسالة شكلها تاني: Node بيقرا [[/c/Users/...]] كمسار من أول الدرايف الحالي، فبيدوّر على [[C:\c\Users\...]] ويقول [[Error: ENOENT: no such file or directory, open 'C:\c\Users\...\users.csv']]. لو شفت [[\c\]] في مسار، ده نفس السبب.

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ CSV="$PWD/users.csv" python -c "import os; print(os.environ['CSV'])"
C:/Users/ahmed/lab/report/users.csv
$ node -e "require('fs').readFileSync('$PWD/users.csv')" 2>&1 | grep '^Error'
Error: ENOENT: no such file or directory, open 'C:\c\Users\ahmed\lab\report\users.csv'
~~~

---

## البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| تشغّل الأوامر دي من CMD أو PowerShell بدل Git Bash | ممكن، بس السكربت كله bash (grep و seq و curl)، فالأسهل تصلّح السطرين |
| [[export MSYS_NO_PATHCONV=1]] في [[.bashrc]] | بيبوّظ كل أمر بيعتمد على التحويل (أي برنامج ويندوز بتبعتله [[/c/...]]) |
| [[kill $!]] على برنامج ويندوز | ساعات بيشتغل، بس لو البرنامج عمل عمليات ابن، [[taskkill //T]] هو اللي بيقفل الشجرة كلها |
| [[MSYS_NO_PCONV=1]] | الاسم ده مش موجود (اتجرّب) |

---

## الخلاصة

| عايز | اكتب في Git Bash |
|---|---|
| سويتش ويندوز | [[//FI]] و [[//PID]] و [[//F]] و [[//NH]] |
| أمر كله سويتشات | [[MSYS_NO_PATHCONV=1 tasklist /FI ... /NH]] |
| تشوف إيه وصل | [[cmd //c echo ...]] |
| مسار بين العالمين | [[cygpath -w]] و [[-u]] و [[-m]] |
| رقم ويندوز | [[tasklist //FO CSV]] العمود التاني، أو [[ps]] عمود [[WINPID]] |
| استنى عملية | لفّة [[tasklist | grep -qi || break]] بحد أقصى |`,
          deep: {
            why: R`سكربتات كتير بتتكتب bash عشان تشتغل على لينكس والماك، وبعدين حد يشغّلها في Git Bash على ويندوز، وأول سطر فيه أمر ويندوز بيقع بخطأ مش مفهوم ([[C:/Program Files/Git/FI]]). لو عارف السبب، الحل حرفين.`,
            how: R`Git for Windows مبني على MSYS2 (فرع من Cygwin). البرامج اللي متبنية لـ MSYS ([[ls]] و [[grep]] و [[bash]]) فاهمة مسارات [[/c/...]] لوحدها. لكن لما bash بيشغّل [[.exe]] عادي (native)، runtime بتاع MSYS بيلف على الـ arguments ومتغيرات البيئة، وأي حاجة شكلها مسار POSIX (تبدأ بـ [[/]]، أو فيها [[:]] بين مسارات) بيترجمها لمسار ويندوز. وفيه استثناءات: [[//]] في الأول، و arguments فيها [[=]] بقواعد خاصة، والمتغيرين [[MSYS_NO_PATHCONV]] (Git for Windows) و [[MSYS2_ARG_CONV_EXCL]] (MSYS2). وأرقام العمليات في MSYS افتراضية فوق أرقام ويندوز، فـ [[ps]] بيعرض الاتنين.`,
            when: R`كل ما تكتب أمر ويندوز من Git Bash: [[tasklist]] و [[taskkill]] و [[ipconfig]] و [[netsh]] و [[robocopy]] و [[schtasks]] و [[cmd /c]] و [[reg]] و [[sc]]. وكل ما سكربت bash بيشتغل في CI على [[windows-latest]] بـ [[shell: bash]] (ده Git Bash).`,
            mistakes: R`تكتب [[MSYS_NO_PCONV]] (اسم غلط). وتعمل [[export MSYS_NO_PATHCONV=1]] لكل حاجة وتنسى إن المسارات كمان مبقتش بتتحوّل. وتستخدم [[$!]] مع [[taskkill]]. وتعتمد على كود [[tasklist]] عشان تعرف العملية موجودة. وتكتب [[cmd /c]] فيفتح CMD تفاعلي ويعلّق السكربت. وتنسى حد أقصى للفّة الانتظار. وتحط [[$PWD]] أو أي مسار [[/c/...]] جوه نص كود ([[python -c "open('$PWD/x')"]]) فميتحوّلش ويقع [[FileNotFoundError]]: ابعته argument لوحده أو حوّله بـ [[cygpath -w]].`
          },
          sol: R`[[tasklist /FI ...]]: [[ERROR: Invalid argument/option - 'C:/Program Files/Git/FI'.]] وكود 1، و [[taskkill /PID 99999 /F]]: [[Invalid argument/option - 'C:/Program Files/Git/PID'.]] و [[ipconfig /all]]: [[Error: unrecognized or incomplete command line.]]، و [[cmd /c "echo x"]] فتح CMD تفاعلي. و [[cmd //c echo /FI /usr /c/x //PID "a b"]] طبع [["C:/Program Files/Git/FI" "C:/Program Files/Git/usr" C:/x /PID "a b"]]. و [[//FI]] و [[MSYS_NO_PATHCONV=1]] و [[MSYS2_ARG_CONV_EXCL='*']] طلّعوا سطر [[explorer.exe]]، و [[MSYS_NO_PCONV=1]] طلّع نفس الخطأ. و [[taskkill //PID 99999 //F]]: [[ERROR: The process "99999" not found.]] وكود 128. و [[$!]] = 11213 والـ WINPID = 45712، و [[taskkill //PID 45712 //F]]: [[SUCCESS]]. و [[tasklist]] على اسم مش موجود: [[INFO: No tasks are running which match the specified criteria.]] وكود 0.

اتجرّب في Git Bash (Git 2.56، [[UCRT64]]) على ويندوز 11.`,
          ref: [
            { t: R`MSYS2: Filesystem Paths (path conversion و MSYS2_ARG_CONV_EXCL)`, url: "https://www.msys2.org/docs/filesystem-paths/" },
            { t: R`Cygwin: cygpath`, url: "https://cygwin.com/cygwin-ug-net/cygpath.html" },
            { t: R`Microsoft: tasklist`, url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tasklist" },
            { t: R`Microsoft: taskkill`, url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill" },
          ],
          pre: [
            { to: "bash/ps", why: R`رقم العملية في ps (PID و WINPID)` },
            { to: "bash/&& و || و ;", why: R`اللفّة بتستخدم || break` },
          ],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: ليه [[tasklist /FI]] بيفشل في Git Bash؟ واكتب ٣ طرق تصلّحه.`, done: R`كتبت إن [[/FI]] بيتحوّل لمسار تحت فولدر Git لأن البرنامج native، والحلول [[//FI]] و [[MSYS_NO_PATHCONV=1]] و [[MSYS2_ARG_CONV_EXCL='*']]، وجرّبت واحد منهم.`, sol: R`~~~bash
# Git Bash (Windows):
tasklist /FI "IMAGENAME eq explorer.exe"; echo "exit=$?"
tasklist //FI "IMAGENAME eq explorer.exe" //NH
MSYS_NO_PATHCONV=1 tasklist /FI "IMAGENAME eq explorer.exe" /NH
MSYS2_ARG_CONV_EXCL='*' tasklist /FI "IMAGENAME eq explorer.exe" /NH
~~~

~~~text الناتج (Git Bash على ويندوز 11)
$ tasklist /FI "IMAGENAME eq explorer.exe"; echo "exit=$?"
ERROR: Invalid argument/option - 'C:/Program Files/Git/FI'.
Type "TASKLIST /?" for usage.
exit=1
$ tasklist //FI "IMAGENAME eq explorer.exe" //NH

explorer.exe                 11940 Console                    1    231,972 K
$ MSYS_NO_PATHCONV=1 tasklist /FI "IMAGENAME eq explorer.exe" /NH

explorer.exe                 11940 Console                    1    231,972 K
$ MSYS2_ARG_CONV_EXCL='*' tasklist /FI "IMAGENAME eq explorer.exe" /NH

explorer.exe                 11940 Console                    1    231,972 K
~~~

**ليه كده:** [[tasklist]] برنامج ويندوز عادي (native) مش جزء من Git Bash، فقبل ما Git Bash يشغّله بيحوّل أي argument شكله مسار Linux لمسار ويندوز عشان البرنامج يفهمه. [[/FI]] شكله مسار من الجذر، والجذر في Git Bash هو فولدر تسطيب Git، فوصل لـ tasklist [[C:/Program Files/Git/FI]] (باين في رسالة الغلط). الحلول التلاتة:
- [[//FI]]: الشرطتين معناها «ده مش مسار» فبيتبعت [[/FI]] زي ما هو. أسهل حل لأمر واحد.
- [[MSYS_NO_PATHCONV=1]] قبل الأمر: بيقفل التحويل خالص للأمر ده بس (Git for Windows بس، مش MSYS2 العادي).
- [[MSYS2_ARG_CONV_EXCL='*']]: بيستثني أي argument يبدأ بالـ prefix ده، و [[*]] يعني كله (بيشتغل في MSYS2 كمان).

**الغلطة الشائعة:** تعمل [[export MSYS_NO_PATHCONV=1]] في [[.bashrc]] عشان «تخلص»: كده المسارات اللي **محتاجة** تتحوّل (زي [[/c/Users/ali/file.txt]] لبرنامج ويندوز) مش هتتحوّل وهتبوظ حاجات تانية. خلّيه قبل الأمر اللي محتاجه بس.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: إيه اللي هيوصل لـ [[cmd //c echo]] من دول: [[/all]]، و [[//all]]، و [[/c/Windows]]، و [[C:/x]]، و [[--x=/tmp]]، و [[a/b]]. اكتب توقعك وبعدين شغّل.`, done: R`كتبت التوقعات الست، والـ ٣ الأولى طابقت ([[/all]] بقت مسار تحت Git، و [[//all]] بقت [[/all]]، و [[/c/Windows]] بقت [[C:/Windows]])، واللي ماطابقش كتبت جنبه السبب من ناتج التجربة.`, sol: R`~~~bash
# Git Bash (Windows):
cmd //c echo /all //all /c/Windows C:/x --x=/tmp a/b
~~~

~~~text الناتج
$ cmd //c echo /all //all /c/Windows C:/x --x=/tmp a/b
"C:/Program Files/Git/all" /all C:/Windows C:/x --x=C:/Users/ali/AppData/Local/Temp a/b
~~~

| اللي كتبته | اللي وصل | ليه |
|---|---|---|
| [[/all]] | [[C:/Program Files/Git/all]] | بادئ بـ [[/]] فاتعامل مسار من جذر Git |
| [[//all]] | [[/all]] | الـ [[//]] معناها «مش مسار»، فشال واحدة وبعته |
| [[/c/Windows]] | [[C:/Windows]] | [[/c/]] هو درايف C في Git Bash |
| [[C:/x]] | [[C:/x]] | ده مسار ويندوز أصلًا، مفيش حاجة تتحوّل |
| [[--x=/tmp]] | [[--x=C:/Users/ali/AppData/Local/Temp]] | اللي بعد [[=]] بيتحوّل لو شكله مسار، و [[/tmp]] في Git Bash هو فولدر Temp بتاعك |
| [[a/b]] | [[a/b]] | مسار نسبي مش بادئ بـ [[/]] فمتلمسش |

**ليه كده:** [[cmd //c echo]] بيطبع الـ arguments زي ما وصلت لبرنامج ويندوز، فدي أحسن طريقة تشوف التحويل بعينك. و [[//c]] نفسها لازم تبقى بشرطتين، وإلا [[/c]] هتتحوّل لـ [[C:/]] (حرف واحد بعد [[/]] بيتفهم درايف) و cmd هيفتح شل تفاعلي بدل ما ينفّذ.

**الغلطة الشائعة:** تتوقع إن [[--x=/tmp]] متلمسش لأنه بادئ بـ [[--]]: التحويل بيبص على اللي بعد [[=]] كمان، وده اللي بيبوّظ أوامر زي [[docker run -v /data:/data]] و [[--prefix=/usr]] من Git Bash.` },
            { lvl: 'تطبيق', t: R`صلّح السكربت ده اللي بيتشغّل في Git Bash: [[pid=$!; if tasklist /FI "PID eq $pid" >/dev/null; then taskkill /PID $pid /F; fi]]. فيه ٣ مشاكل.`, done: R`لقيت: السويتشات بتتحوّل (محتاج [[//]])، و [[$!]] رقم bash مش ويندوز (محتاج [[WINPID]] من [[ps]] أو [[tasklist //FO CSV]])، و [[tasklist]] بيرجع 0 دايمًا فالـ [[if]] مالوش لازمة (محتاج [[grep]]). والنسخة الجديدة قفلت [[ping]] تجربة فعلًا.`, sol: R`~~~text الأول: السكربت الأصلي وهو بيفشل بهدوء
$ ping -n 30 127.0.0.1 >/dev/null & pid=$!
$ echo "bash pid=$pid"; if tasklist /FI "PID eq $pid" >/dev/null; then taskkill /PID $pid /F; fi; echo "exit=$?"
bash pid=15070
ERROR: Invalid argument/option - 'C:/Program Files/Git/FI'.
Type "TASKLIST /?" for usage.
exit=0
$ tasklist //FI "PID eq 999999" //NH; echo "exit=$?"
INFO: No tasks are running which match the specified criteria.
exit=0
~~~

~~~bash killping.sh
#!/usr/bin/env bash
# killping.sh: يشغّل ping في الخلفية ويقفله بالـ PID بتاع ويندوز (Git Bash)
ping -n 30 127.0.0.1 >/dev/null &
pid=$!
sleep 1
winpid=$(ps -p "$pid" | awk 'NR == 2 { print $4 }')   # عمود WINPID
echo "bash pid=$pid  windows pid=$winpid"
if tasklist //FI "PID eq $winpid" //NH | grep -qi 'ping'; then
  taskkill //PID "$winpid" //F
fi
sleep 1
tasklist //FI "PID eq $winpid" //NH
~~~

~~~text الناتج
$ bash killping.sh
bash pid=15078  windows pid=17988
SUCCESS: The process with PID 17988 has been terminated.
INFO: No tasks are running which match the specified criteria.
~~~

**ليه كده:** التلات مشاكل:
- **السويتشات:** [[/FI]] و [[/PID]] و [[/F]] اتحوّلوا لمسارات تحت Git. الحل [[//]].
- **الرقم الغلط:** [[$!]] رقم العملية **عند Git Bash** (15070)، وويندوز ميعرفوش. [[ps -p]] في Git Bash بيطبع عمود [[WINPID]] (الخانة الرابعة) وده الرقم اللي [[tasklist]] و [[taskkill]] بيفهموه.
- **الـ if مالوش لازمة:** [[tasklist]] بيرجع 0 حتى لو ملقاش حاجة (شوف [[999999]] فوق)، فالـ if كان هيبقى صح دايمًا. [[grep -qi ping]] بيرجع 0 بس لو السطر موجود فعلًا.

ولاحظ إن السكربت الأصلي طبع [[exit=0]] مع إن ولا حاجة اشتغلت: الـ if فشل في الشرط فمدخلش، والـ [[$?]] بعد [[fi]] بيبقى 0. علشان كده الغلط ده مبيبانش غير لما تبص إن ping لسه شغال.

**الغلطة الشائعة:** تفتكر إن [[kill]] بتاع Git Bash بيوصل لأي برنامج. لو انت اللي شغّلت ping من نفس Git Bash، [[kill $!]] قفله فعلًا في تجربتنا ([[wait]] رجّع 143). لكن ping اتشغّل من PowerShell (رقمه في ويندوز 33924) ملوش رقم عند bash أصلًا:

~~~text
$ kill 33924; echo "kill exit=$?"
bash: kill: (33924) - No such process
kill exit=1
$ /usr/bin/kill -f 33924; echo "kill -f exit=$?"
kill: 33924: No such process
kill -f exit=0
$ tasklist //FI "PID eq 33924" //NH
PING.EXE                     33924 Console                    1      5,552 K
~~~

[[kill -f]] كمان قال No such process **ورجع 0** والبرنامج لسه شغال. أي برنامج مش من الشل ده، [[taskkill //PID]] بالرقم بتاع ويندوز هو اللي بيقفله.` },
            { lvl: 'تطبيق', t: R`ابني function [[winkill]] في [[.bashrc]] بتاخد اسم برنامج ([[winkill PING.EXE]])، وتقفل كل نسخه بـ [[taskkill //IM ... //F]]، وتستنى لحد ١٠ ثواني إنها تختفي، وترجع 0 لو اختفت و 1 لو لأ.`, done: R`مع ٣ [[ping]] شغّالين في الخلفية: [[winkill PING.EXE]] بيقفلهم ويرجع 0 في أقل من ثانيتين، ومن غير ولا [[ping]] بيرجع 0 برسالة إنه مش شغّال، والـ function مش بتعمل [[export MSYS_NO_PATHCONV]].`, sol: R`~~~bash ~/.bashrc
# winkill IMAGE: يقفل كل نسخ برنامج ويندوز ويستنى لحد ١٠ ثواني إنها تختفي
winkill() {
  local img=$__{1:?اكتب اسم البرنامج زي PING.EXE} i
  if ! tasklist //FI "IMAGENAME eq $img" //NH | grep -qi -- "$img"; then
    echo "$img مش شغّال"; return 0
  fi
  taskkill //IM "$img" //F >/dev/null
  for (( i = 0; i < 20; i++ )); do
    tasklist //FI "IMAGENAME eq $img" //NH | grep -qi -- "$img" || { echo "$img اتقفل"; return 0; }
    sleep 0.5
  done
  echo "$img لسه شغّال بعد ١٠ ثواني" >&2; return 1
}
~~~

~~~text الناتج (٣ ping شغالين في الخلفية)
$ for i in 1 2 3; do ping -n 60 127.0.0.1 >/dev/null & done
$ tasklist //FI "IMAGENAME eq PING.EXE" //NH | grep -ci ping
3
$ time winkill PING.EXE; echo "exit=$?"
PING.EXE اتقفل

real	0m0.834s
user	0m0.121s
sys	0m0.123s
exit=0
$ winkill PING.EXE; echo "exit=$?"
PING.EXE مش شغّال
exit=0
$ declare -p MSYS_NO_PATHCONV
bash: declare: MSYS_NO_PATHCONV: not found
~~~

**ليه كده:**
- [[$__{1:?...}]] بيوقف الـ function برسالة لو نسيت الاسم.
- أول [[tasklist | grep]] بيفرّق بين «مش شغال» (نرجع 0، ده مش غلط) و «شغال».
- [[taskkill //IM ... //F]] بيقفل **كل** النسخ بالاسم مرة واحدة، و [[//F]] بالعافية.
- اللوب ٢٠ لفة × نص ثانية = ١٠ ثواني: الـ taskkill بيبعت الأمر ويرجع، والبرنامج ممكن ياخد لحظة يختفي، فبنتأكد بعينينا بدل ما نصدّق.
- كل السويتشات مكتوبة [[//]] جوه الـ function نفسها، فمش محتاجين [[MSYS_NO_PATHCONV]] خالص، والسطر الأخير بيثبت إنه مش متعرّف في الشل.

**الغلطة الشائعة:** ترجع 1 لما البرنامج مش شغال: سكربت بيعمل [[winkill app.exe && start]] هيقف من غير سبب. «مش شغّال» هي النتيجة اللي انت عايزها أصلًا.` },
            { lvl: 'تحدي', t: R`قارن وقيس: اعمل جدول بـ ٨ أوامر ويندوز فيها سويتشات ([[ipconfig /all]]، و [[netstat -ano]]، و [[findstr /i]]، و [[robocopy /L]]، و [[schtasks /Query]]، و [[sc query]]، و [[where /?]]، و [[cmd /c]])، وجرّب كل واحد في Git Bash من غير تعديل. أنهي اتبوّظ وأنهي لأ؟ ليه [[netstat -ano]] مثلًا سليم؟`, done: R`الجدول ٨ سطور بالنتيجة الحقيقية، واللي بيستخدم [[-]] (زي [[netstat -ano]]) سليم لأن التحويل للـ [[/]] بس، واللي اتبوّظ اتصلّح بـ [[//]] واتجرّب تاني.`, sol: R`~~~text الناتج (كل أمر اتجرّب في Git Bash من غير تعديل، وبعدين بـ //؛ مكتوب سطر واحد مهم من الناتج)
ipconfig /all                  exit=1   Error: unrecognized or incomplete command line.
ipconfig //all                 exit=0   Windows IP Configuration
netstat -ano                   exit=0   Active Connections
echo Hello | findstr /i hello  exit=1   FINDSTR: Cannot open hello
echo Hello | findstr //i hello exit=0   Hello
robocopy /L src dst            exit=16  ERROR 3 (0x00000003) Accessing Source Directory L:\
robocopy //L src dst           exit=1   (قايمة الملفات اللي كانت هتتنسخ)
schtasks /Query                exit=1   ERROR: Invalid argument/option - 'C:/Program Files/Git/Query'.
schtasks //Query //FO LIST     exit=0   Folder: \
sc query Spooler               exit=0   SERVICE_NAME: Spooler
where /?                       exit=0   WHERE [/R dir] [/Q] [/F] [/T] pattern...
where //?                      exit=2   ERROR: Invalid argument or option - '//?'.
cmd /c echo hi                 exit=0   Microsoft Windows [Version 10.0.26300.10253]
cmd //c echo hi                exit=0   hi
~~~

| الأمر | من غير تعديل | ليه |
|---|---|---|
| [[ipconfig /all]] | اتبوّظ | [[/all]] بقى مسار تحت Git |
| [[netstat -ano]] | سليم | بيستخدم [[-]] والتحويل بيبص على [[/]] بس |
| [[findstr /i]] | اتبوّظ بهدوء | [[/i]] حرف واحد فبقى [[I:/]]، و findstr افتكره الكلمة و [[hello]] اسم ملف |
| [[robocopy /L]] | اتبوّظ (16) | [[/L]] بقى درايف [[L:]]، و 16 في robocopy = غلط خطير. و 1 مع [[//L]] معناها «فيه ملفات هتتنسخ» مش غلط |
| [[schtasks /Query]] | اتبوّظ | زي ipconfig |
| [[sc query]] | سليم | مفيش سويتشات بـ [[/]] أصلًا |
| [[where /?]] | سليم | الـ argument اللي فيه [[?]] مبيتحوّلش خالص، وعلشان كده [[//?]] وصل زي ما هو واتبوّظ |
| [[cmd /c]] | اتبوّظ | [[/c]] بقى [[C:/]]، فـ cmd فتح شل تفاعلي بدل ما ينفّذ |

**ليه كده:** القاعدة اللي بتطلع من الجدول: أي argument بادئ بـ [[/]] واحدة بيتحوّل، وحرف واحد بعدها ([[/c]] و [[/i]] و [[/L]]) بيتفهم درايف. والأوامر اللي بتاخد [[-]] (زي netstat) أو مبتاخدش سويتشات سليمة. والاستثناء الغريب [[/?]] اللي التحويل بيسيبه.

**الغلطة الشائعة:** تصدّق كود الخروج لوحده: [[findstr /i]] رجع 1 وده نفس كود «ملقتش حاجة»، فسكربت هيفتكر إن الكلمة مش موجودة وهو أصلًا مدوّرش. ولما تجرّب الأوامر دي متنسخش الناتج الكامل في أي حتة عامة: [[ipconfig /all]] فيه عناوين الكروت و [[netstat -ano]] فيه الاتصالات بتاعتك.` },
            { lvl: 'تحدي', t: R`دوّر بنفسك: من صفحة «Known issues» أو الـ release notes بتاعة Git for Windows ومن وثائق MSYS2 (Filesystem Paths)، اكتب ٣ قواعد للتحويل غير اللي في الدرس (مثلًا arguments فيها [[=]] أو [[;]] أو [[:]]).`, done: R`كتبت ٣ قواعد ومعاهم مثال اتجرّب بـ [[cmd //c echo]] لكل واحدة والناتج الحقيقي.`, sol: R`~~~bash
# Git Bash (Windows):
cmd //c echo x=/tmp /a:/b -I/usr/include "/a;/b" //server/share /c/x:/d/y @/tmp "-X:/tmp"
MSYS2_ARG_CONV_EXCL="--x=" cmd //c echo --x=/tmp /tmp
~~~

~~~text الناتج (Git for Windows، MSYS runtime 3.6)
$ cmd //c echo x=/tmp /a:/b -I/usr/include "/a;/b" //server/share /c/x:/d/y @/tmp "-X:/tmp"
x=C:/Users/ali/AppData/Local/Temp a:/b "-IC:/Program Files/Git/usr/include" /a;/b //server/share C:\x;D:\y @C:/Users/ali/AppData/Local/Temp -X:C:/Users/ali/AppData/Local/Temp
$ MSYS2_ARG_CONV_EXCL="--x=" cmd //c echo --x=/tmp /tmp
--x=/tmp C:/Users/ali/AppData/Local/Temp
~~~

القواعد (من صفحة MSYS2 «Filesystem Paths» وكل واحدة متأكد منها بالناتج فوق):

1. **[[=]]:** اللي بعد [[=]] بيتحوّل لو شكله مسار ([[x=/tmp]] بقت [[x=C:/Users/ali/...]]).
2. **[[:]] بين مسارين:** بيتفهم قايمة مسارات زي PATH، فبيتحوّل كل واحد ويتحط [[;]] بينهم بأسلوب ويندوز ([[/c/x:/d/y]] بقت [[C:\x;D:\y]]).
3. **[[;]]:** argument فيه [[;]] بيتفهم إنه قايمة ويندوز جاهزة فمبيتلمسش ([[/a;/b]] وصلت زي ما هي).
4. **خيار لازق فيه مسار:** [[-I/usr/include]] و [[-X:/tmp]] و [[@/tmp]] اتحوّلوا كلهم، يعني الـ prefix قبل المسار مش بيحميه.
5. **[[//server/share]]:** مسار شبكة (UNC) وصل زي ما هو.
6. **[[MSYS2_ARG_CONV_EXCL]]** بياخد prefixes مفصولة بـ [[;]]، والـ argument اللي بادئ بيها بس هو اللي بيتساب ([[--x=/tmp]] اتساب و [[/tmp]] اتحوّل في نفس الأمر).

**ليه كده:** Git Bash مبيعرفش البرنامج اللي بيشغّله بيستنى إيه، فبيخمّن من **شكل** كل argument. القواعد دي هي التخمين ده. والـ [[/a:/b]] اللي بقت [[a:/b]] مثال على تخمين غلط: اتفهمت قايمة فيها حرف درايف.

**الغلطة الشائعة:** تحفظ القواعد وتبطّل تجرّب. التحويل بيتغيّر بين نسخ Git for Windows، فأول ما أمر ويندوز يتصرّف غريب في Git Bash، [[cmd //c echo]] بنفس الـ arguments بيوريك اللي وصل فعلًا في ثانية.` },
            { lvl: 'تطبيق', t: R`صلّح الكود البايظ: السطر ده في Git Bash بيقع بـ [[FileNotFoundError]] والملف موجود: [[python -c "import json; print(len(json.load(open('$PWD/data/orders.json'))))"]]. اعمل فولدر تجربة فيه [[data/orders.json]] (array من ٣ عناصر)، وصلّحه بطريقتين.`, done: R`الطريقتين بيطبعوا [[3]]، وعارف تقول ليه المسار في الأول متحوّلش وفي التاني اتحوّل.`, sol: R`~~~bash
mkdir -p ~/lab/orders/data && cd ~/lab/orders
echo '[{"id":1},{"id":2},{"id":3}]' > data/orders.json
python -c "import json; print(len(json.load(open('$PWD/data/orders.json'))))"      # بيقع
python -c "import json,sys; print(len(json.load(open(sys.argv[1]))))" "$PWD/data/orders.json"
python -c "import json; print(len(json.load(open(r'$(cygpath -w "$PWD/data/orders.json")'))))"
~~~

~~~text الناتج (Git Bash، المسار اتقصّر)
FileNotFoundError: [Errno 2] No such file or directory: '/c/Users/lab/lab/orders/data/orders.json'
3
3
~~~

**ليه:** في الأول المسار جزء من نص الكود، والنص ده argument واحد مش شكله مسار، فـ Git Bash سابه [[/c/...]] وبايثون مش فاهمه. في التاني المسار argument لوحده فاتحوّل لـ [[C:/Users/...]]. في التالت [[cygpath -w]] حوّله قبل ما يتحط في النص، و [[r'...']] عشان [[\U]] في [[C:\Users]] متتقريش escape في بايثون (من غير [[r]] بيقع بـ [[SyntaxError: (unicode error)]]).

الغلطة الشائعة: تحط [[MSYS_NO_PATHCONV=1]] قدام الأمر. ده بيقفل التحويل، يعني بيخلي المشكلة أسوأ مش أحسن.` },
          ],
          ci: [
            { os: [R`windows`], sh: R`pwsh`, run: R`$gb = Join-Path $env:ProgramFiles 'Git\bin\bash.exe'
& $gb -c 'cmd //c echo /FI //PID /c/x'
& $gb -c 'tasklist /FI "IMAGENAME eq none.exe" 2>&1; echo "exit=$?"'
& $gb -c 'tasklist //FI "IMAGENAME eq none.exe" //NH; echo "exit=$?"'
& $gb -c 'MSYS_NO_PATHCONV=1 cmd /c echo /FI'
& $gb -c 'taskkill //PID 99999 //F 2>&1'`, expect: [R`"C:/Program Files/Git/FI" /PID C:/x`, R`Invalid argument/option - 'C:/Program Files/Git/FI'`, R`exit=1`, R`INFO: No tasks are running which match the specified criteria.`, R`exit=0`, R`/FI`, R`ERROR: The process "99999" not found.`] },
          ],
        },
        {
          cmd: "ln -s في Git Bash عمل نسخة مش link",
          title: "ln -s في Git Bash على ويندوز: من غير إعداد بينسخ الفولدر كله، و winsymlinks:native ممكن يعمل link برامج ويندوز مبتعرفش تفتحه. ls -ld و du و dir بيكشفوا، والـ Junction هو اللي نفع",
          learn: R`تعرف إن [[ln -s]] في Git Bash (MSYS2) من غير إعداد بيعمل **نسخة** كاملة من الفولدر و [[exit 0]]، وتكشفها بـ [[ls -ld]] ([[drwx]] مش [[lrwx]]) و [[du -sh]] و [[test -L]]. وتعرف إن [[MSYS=winsymlinks:nativestrict]] بيرفض من غير Developer Mode أو أدمن، وإن [[winsymlinks:native]] ممكن يعمل link شكله سليم في bash بس [[node]] بيقول [[EACCES]]. والحل اللي اشتغل لفولدر: [[New-Item -ItemType Junction]] في pwsh.`,
          out: R`[[ls -ld]] = [[drwxr-xr-x]] و [[du -sh]] = [[2.0M]] و [[not a symlink]]. بعد الـ Junction: [[node readdir: [ 'pkg' ]]] و [[LinkType=Junction]].`,
          desc: R`عملت [[ln -sf ../site/node_modules node_modules_site]] في Git Bash عشان أداة تشوف فولدر مشروع تاني. الأمر نجح، وبعدين الأداة (Tailwind مثلًا) قرت الملفات اللي جواه كأنها ملفاتك، والفولدر بقى 21MB.
1. **العَرَض:** مفيش أي error، والمساحة زادت، وأي تعديل في الأصل مبيبانش في «اللينك».
2. **التضييق:** [[ls -ld]] = [[drwx]] (فولدر) مش [[lrwx]] (link)، و [[du -sh]] = الحجم كله، و [[test -L]] = لأ.
3. **السبب:** MSYS2 من غير [[winsymlinks]] بيعمل نسخة (ويندوز محتاج صلاحية عشان symlink حقيقي).
4. **الحل:** فولدر: [[New-Item -ItemType Junction]] في pwsh (من غير أدمن). ملف أو symlink حقيقي: Developer Mode + [[MSYS=winsymlinks:nativestrict]]. أو متعملش link خالص (مسار في الإعدادات).
5. **التأكيد:** [[(Get-Item nm_junc).LinkType]] = [[Junction]]، و [[node]] بيقرا جواه. ([[dir]] مش كفاية: بيكتب [[<JUNCTION>]] حتى للـ link البايظ.)
6. **المنع:** بعد أي [[ln -s]] في Git Bash: [[ls -ld]].`,
          example: R`ln -sf ../site/node_modules node_modules_site
ls -ld node_modules_site
du -sh node_modules_site
test -L node_modules_site && echo "is symlink" || echo "not a symlink"`,
          lines: [
            R`بيحاول يعمل link اسمه [[node_modules_site]] بيشاور على [[../site/node_modules]]. [[-f]] بيكتب فوق لو الاسم موجود. في Git Bash بيرجّع [[0]] حتى لو عمل نسخة.`,
            R`أول حرف بيقول النوع: [[d]] فولدر حقيقي، [[l]] link. هنا [[drwxr-xr-x]]: نسخة.`,
            R`حجم اللي جواه: [[2.0M]] (حجم الأصل كله). الـ link الحقيقي على لينكس [[0]].`,
            R`[[test -L]] بيرجّع نجاح لو الاسم symlink. هنا [[not a symlink]].`,
          ],
          try: R`في Git Bash: اعمل فولدر فيه ملف 2MB ([[head -c 2000000 /dev/zero > big.bin]])، وجرّب [[ln -s]] عليه، وشوف [[ls -ld]] و [[du -sh]]. وبعدين جرّبه في [[docker run --rm ubuntu:24.04]] وقارن.`,
          teach: R`## ١. المعمل

~~~text اتشغّل فعلًا: تشغيلة واحدة لكل الدرس في Git Bash على ويندوز 11 من غير Developer Mode (MSYS 3.6، واسم اليوزر اتغيّر لـ ahmed)
$ uname -r
3.6.12-d25c02bd.x86_64
$ mkdir -p site/node_modules/pkg tool
$ head -c 2000000 /dev/zero > site/node_modules/pkg/big.bin
$ cd tool
$ echo "MSYS=[$MSYS]"
MSYS=[]
$ ln -sf ../site/node_modules node_modules_site; echo "exit=$?"
exit=0
$ ls -ld node_modules_site
drwxr-xr-x 1 ahmed 197609 0 Dec 24 07:52 node_modules_site
$ du -sh node_modules_site
2.0M	node_modules_site
$ test -L node_modules_site && echo "is symlink" || echo "not a symlink"
not a symlink
~~~

ونفس الأوامر في [[ubuntu:24.04]]:

~~~text اتشغّل فعلًا: تشغيلة تانية، نفس الأوامر في container أوبونتو 24.04 كـ root
root@lab:/tmp/lab-ln/tool# ln -sf ../site/node_modules node_modules_site; echo "exit=$?"
exit=0
root@lab:/tmp/lab-ln/tool# ls -ld node_modules_site
lrwxrwxrwx 1 root root 20 Dec 24 05:52 node_modules_site -> ../site/node_modules
root@lab:/tmp/lab-ln/tool# du -sh node_modules_site
0	node_modules_site
root@lab:/tmp/lab-ln/tool# test -L node_modules_site && echo "is symlink" || echo "not a symlink"
is symlink
~~~

## ٢. ليه؟

symlink حقيقي في ويندوز محتاج صلاحية [[SeCreateSymbolicLinkPrivilege]]: يا أدمن، يا **Developer Mode** متفعّل. MSYS2 (اللي Git Bash مبني عليه) مش عايز [[ln -s]] يقع، فبيعمل **نسخة كاملة** (deepcopy) ويرجّع نجاح. الإعداد ده اسمه [[winsymlinks]] جوه متغير البيئة [[MSYS]] (من وثائق MSYS2):

| [[MSYS=winsymlinks:...]] | بيعمل إيه |
|---|---|
| (فاضي) | نسخة. |
| [[nativestrict]] | symlink ويندوز حقيقي، ولو مفيش صلاحية **يقع**. |
| [[native]] | يحاول symlink ويندوز، ولو مفيش صلاحية يرجع لحاجة تانية. |

## ٣. التلاتة على جهاز من غير Developer Mode

~~~text اتشغّل فعلًا (نفس التشغيلة؛ شلنا النسخة الأول)
$ rm -rf node_modules_site
$ MSYS=winsymlinks:nativestrict ln -sf ../site/node_modules node_modules_site; echo "exit=$?"
ln: failed to create symbolic link 'node_modules_site': Operation not permitted
exit=1
$ MSYS=winsymlinks:native ln -sf ../site/node_modules node_modules_site; echo "exit=$?"
exit=0
$ ls -ld node_modules_site
lrwxrwxrwx 1 ahmed 197609 20 Dec 24 07:52 node_modules_site -> ../site/node_modules
~~~

[[nativestrict]] رفض بصراحة، وده كويس. [[native]] نجح و [[ls]] بيقول [[lrwx]]. بس اسأل ويندوز:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ cmd //c "dir /a" | grep -i node_modules
12/24/2026  07:52 AM    <JUNCTION>     node_modules_site [...]
$ cmd //c "fsutil reparsepoint query node_modules_site" | head -1
Reparse Tag Value : 0xa000001d
$ node -e 'try{require("fs").readdirSync("node_modules_site")}catch(e){console.log("node:",e.code)}'
node: EACCES
~~~

[[dir]] كتب [[<JUNCTION>]]، فـ **[[dir]] مش بيفرّق** بين ده والـ Junction السليم. الـ tag [[0xa000001d]] هو نوع link بتاع لينكس-على-ويندوز (WSL)، مش symlink ويندوز ([[0xa000000c]]). أدوات Git Bash بتفهمه، و [[node.exe]] (وأي برنامج ويندوز) مبيقدرش يفتحه. **«[[ls]] قال link» مش دليل إن البرنامج اللي هيستخدمه شايفه.**

## ٤. اللي نفع: Junction

**Junction** نوع link قديم في ويندوز للفولدرات بس، ومش محتاج أدمن:

~~~text اتشغّل فعلًا (نفس التشغيلة، من pwsh 7.7.1 في نفس الفولدر tool)
PS> $PSVersionTable.PSVersion.ToString()
7.7.1
PS> New-Item -ItemType SymbolicLink -Path nm_sym -Target ..\site\node_modules
New-Item: Administrator privilege required for this operation.
PS> New-Item -ItemType Junction -Path nm_junc -Target (Resolve-Path ..\site\node_modules)
    Directory: C:\Users\ahmed\lab-ln\tool
Mode                 LastWriteTime         Length Name
----                 -------------         ------ ----
l----          12/24/2026  7:52 AM                nm_junc -> C:\Users\ahmed\lab-ln\site\node_modules
PS> (Get-Item nm_junc).LinkType
Junction
PS> node -e "console.log('node readdir:', require('fs').readdirSync('nm_junc'))"
node readdir: [ 'pkg' ]
~~~

- [[SymbolicLink]] رفض من غير أدمن (نفس سبب MSYS).
- [[Junction]] اشتغل، و [[node]] قرا اللي جواه.
- [[Resolve-Path]]: الـ Junction بيتخزّن بمسار كامل، فإدّيله مسار كامل.
- من Git Bash: [[ls -ld]] بيقول link، و [[du -sh]] صفر لأنه مبيدخلش جواه:

~~~text اتشغّل فعلًا (نفس التشغيلة، رجعنا لـ Git Bash)
$ ls -ld nm_junc
lrwxrwxrwx 1 ahmed 197609 39 Dec 24 07:52 nm_junc -> /c/Users/ahmed/lab-ln/site/node_modules
$ du -sh nm_junc
0	nm_junc
$ rm nm_junc; ls ../site/node_modules/pkg
big.bin
~~~

**مسح Junction:** [[rm nm_junc]] في Git Bash (من غير [[-r]]) شال الـ link بس، والأصل فضل ([[ls site/node_modules/pkg]] = [[big.bin]]). وفي pwsh [[Remove-Item nm_junc]] من غير [[-Recurse]] (من الـ docs).

## ٥. البدايل اللي اترفضت

| البديل | ليه لأ |
|---|---|
| [[ln -s]] من غير إعداد | نسخة صامتة. الأداة قرت الملفات كأنها جزء من مشروعك. |
| [[winsymlinks:native]] | link بيشتغل في bash بس، و [[node]] بيقول [[EACCES]]. أسوأ من الفشل الصريح. |
| تشغيل الترمنال أدمن | بيحل الصلاحية، بس كل حاجة تانية في الجلسة بقت أدمن عشان link واحد. |
| [[mklink /J]] في cmd | نفس الـ Junction بالظبط. تمام لو انت في cmd. |
| إعداد في الأداة نفسها (مسار مباشر) | **غالبًا الأحسن:** مفيش link خالص. لو الأداة بتقبل مسار، اديها [[../site/node_modules]]. |

## ٦. المنع

- بعد أي [[ln -s]] في Git Bash: [[ls -ld]]. لو [[d]]، ده نسخة: امسحها.
- لو محتاج symlinks حقيقية دايمًا: فعّل Developer Mode، وحط [[export MSYS=winsymlinks:nativestrict]] في [[~/.bashrc]]، فأي فشل يبان.
- في git: الـ symlinks اللي في الريبو بتطلع ملفات نصية فيها المسار لو [[core.symlinks=false]] (الافتراضي في Git for Windows من غير Developer Mode، من الوثائق).`,
          deep: {
            why: R`ويندوز ولينكس الاتنين فيهم symlinks، بس ويندوز بيحميها بصلاحية. MSYS2 بيختار إن [[ln -s]] ميقعش، فبيعمل حاجة تانية (نسخة أو link من نوع تاني) ويرجّع نجاح. والنتيجة: أمر «نجح» وعمل حاجة غير اللي انت فاكره، وده أخطر من أمر وقع.`,
            how: R`[[ls -ld]] أول حرف ([[d]] ولا [[l]])، و [[du -sh]] (link = تقريبًا صفر)، و [[test -L]]. ولأن [[ls]] ممكن يقول [[l]] لـ link برامج ويندوز مش فاهماه، اسأل ويندوز كمان: [[(Get-Item <name>).LinkType]] في pwsh ([[Junction]] أو [[SymbolicLink]]، وفاضي للـ link اللي MSYS عمله بـ [[native]])، و [[fsutil reparsepoint query]] (الـ tag). و [[cmd //c "dir /a"]] لوحده مش كفاية: كتب [[<JUNCTION>]] للـ link البايظ كمان. والأهم: البرنامج اللي هيستخدمه ([[node -e "fs.readdirSync(...)"]]). ولو محتاج link لفولدر من غير صلاحيات، [[New-Item -ItemType Junction]] بمسار كامل، واختبره بنفس البرنامج.`,
            when: R`أي [[ln -s]] في Git Bash، وأي سكربت مكتوب للينكس وبيتشغّل على ويندوز، وأي أداة بتمشي على الفولدرات (Tailwind، أو bundler، أو [[du]]، أو backup) وفجأة بقت تشوف ملفات زيادة.`,
            mistakes: R`- تصدّق [[exit 0]] من [[ln -s]].
- تصدّق [[ls]] لما قال [[lrwx]] من غير ما تجرّب البرنامج الحقيقي.
- تمسح «اللينك» بـ [[rm -rf]] وهو Junction (ابدأ بـ [[rm]] من غير [[-r]]: لو فولدر حقيقي هيرفض).
- تعمل Junction بمسار نسبي.
- تشغّل كل حاجة أدمن عشان link.`,
          },
          sol: R`اتجرّب في Git Bash (MSYS 3.6، من غير Developer Mode): نسخة و [[2.0M]]، و [[nativestrict]] = [[Operation not permitted]]، و [[native]] = link بـ tag [[0xa000001d]] و [[node]] = [[EACCES]] و [[LinkType]] فاضي و [[dir]] = [[<JUNCTION>]]. pwsh 7.7: [[SymbolicLink]] = [[Administrator privilege required for this operation.]]، و [[Junction]] اشتغل و [[node]] قرا [[pkg]]. لينكس في [[ubuntu:24.04]]: [[lrwx]] و [[0]]. جدول [[winsymlinks]] و [[core.symlinks]] من وثائق MSYS2 و Git for Windows. رقم الـ tag [[0xa000000c]] لـ symlink ويندوز من وثائق Microsoft.`,
          ref: [
            { t: "MSYS2: Symlinks", url: "https://www.msys2.org/docs/symlinks/" },
            { t: "Cygwin: Symbolic links (winsymlinks modes)", url: "https://cygwin.com/cygwin-ug-net/using.html#pathnames-symlinks" },
            { t: "Microsoft: New-Item (SymbolicLink, Junction)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/new-item" },
            { t: "Microsoft: Reparse point tags", url: "https://learn.microsoft.com/en-us/openspecs/windows_protocols/ms-fscc/c8e77b37-3909-4fe6-a4ea-2b9d423b1ee4" },
            { t: "Git for Windows: Symbolic Links", url: "https://github.com/git-for-windows/git/wiki/Symbolic-Links" },
          ],
          pre: ["bash/ln -s", "bash/Git Bash و سويتشات ويندوز"],
          practice: [
            { lvl: 'سريع', t: R`في Git Bash اعمل [[ln -s]] لفولدر فيه ملف 2MB، وقول بتلات أوامر مختلفة إن ده نسخة مش link.`, done: R`[[drwxr-xr-x]]، و [[2.0M]]، و [[not a symlink]].`, sol: R`~~~bash
mkdir -p site/node_modules/pkg tool
head -c 2000000 /dev/zero > site/node_modules/pkg/big.bin
cd tool && ln -sf ../site/node_modules node_modules_site
ls -ld node_modules_site
du -sh node_modules_site
test -L node_modules_site && echo "is symlink" || echo "not a symlink"
~~~

~~~text Git Bash
drwxr-xr-x 1 me 197609 0 Dec 22 23:48 node_modules_site
2.0M	node_modules_site
not a symlink
~~~

- [[head -c 2000000 /dev/zero]]: ملف ٢ مليون بايت أصفار، عشان الحجم يبان.
- تلات أدلة مستقلة: النوع ([[d]])، والحجم (كله)، و [[test -L]]. واحد لوحده ممكن يغشّك (زي ما [[ls]] غشّ مع [[native]]).` },
            { lvl: 'تطبيق', t: R`جرّب [[MSYS=winsymlinks:native]] و [[MSYS=winsymlinks:nativestrict]]. مين نجح؟ وبعدين اسأل ويندوز و [[node]] عن اللي اتعمل: link بجد ولا لأ؟`, done: R`[[nativestrict]] = [[Operation not permitted]] و [[exit=1]]. [[native]] = [[lrwx]] في bash، و [[0xa000001d]] في [[fsutil]]، و [[node: EACCES]].`, sol: R`~~~bash
rm -rf node_modules_site
MSYS=winsymlinks:nativestrict ln -sf ../site/node_modules node_modules_site; echo "exit=$?"
MSYS=winsymlinks:native ln -sf ../site/node_modules node_modules_site; echo "exit=$?"
ls -ld node_modules_site
cmd //c "fsutil reparsepoint query node_modules_site" | head -1
node -e 'try{require("fs").readdirSync("node_modules_site")}catch(e){console.log("node:",e.code)}'
~~~

~~~text Git Bash، من غير Developer Mode
ln: failed to create symbolic link 'node_modules_site': Operation not permitted
exit=1
exit=0
lrwxrwxrwx 1 me 197609 20 Dec 22 23:48 node_modules_site -> ../site/node_modules
Reparse Tag Value : 0xa000001d
node: EACCES
~~~

- [[MSYS=... ln]]: المتغير للأمر ده بس.
- [[cmd //c]]: الـ [[//]] عشان Git Bash ميحوّلش [[/c]] لمسار [[C:\]].
- [[0xa000001d]] = link من نوع WSL. ويندوز نفسه مبيعرفش يمشي فيه، فـ [[node.exe]] اترفض.
- الخلاصة: [[nativestrict]] أصدق، لأنه بيقع بدل ما يعمل حاجة نص نص.` },
            { lvl: 'تحدي', t: R`اعمل link للفولدر **يشتغل** مع [[node]] من غير أدمن ومن غير Developer Mode. أثبت إن [[node]] شايف اللي جواه، وإن مسح الـ link مش هيمسح الأصل.`, done: R`[[LinkType=Junction]]، و [[node readdir: [ 'pkg' ]]]، و [[rm nm_junc]] سابت [[big.bin]] في الأصل.`, sol: R`~~~powershell
New-Item -ItemType Junction -Path nm_junc -Target (Resolve-Path ..\site\node_modules) | Out-Null
(Get-Item nm_junc).LinkType
node -e "console.log('node readdir:', require('fs').readdirSync('nm_junc'))"
~~~

~~~text pwsh 7.7
Junction
node readdir: [ 'pkg' ]
~~~

~~~bash
ls -ld nm_junc
rm nm_junc; echo "exit=$?"
ls ../site/node_modules/pkg
~~~

~~~text Git Bash
lrwxrwxrwx 1 me 197609 29 Dec 22 23:49 nm_junc -> /tmp/lab-ln/site/node_modules
exit=0
big.bin
~~~

- [[Junction]]: للفولدرات بس، ومش محتاج صلاحية خاصة. لملف واحد مش هينفع.
- [[(Resolve-Path ...)]]: مسار كامل، لأن الـ Junction بيتخزّن كده.
- [[| Out-Null]]: يسكّت جدول [[New-Item]].
- [[rm]] من غير [[-r]]: لو الاسم link بيتشال، ولو فولدر حقيقي هيرفض ([[Is a directory]])، فده أمان. [[rm -rf]] على link لفولدر **من غير** [[/]] في الآخر بيشيل الـ link بس، بس غلطة [[/]] واحدة ممكن تمسح اللي جواه، فمتعوّدش عليه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`], sh: R`bash`, run: R`mkdir -p site/nm/pkg tool && echo x > site/nm/pkg/a && cd tool && ln -sf ../site/nm link && ls -ld link | cut -c1 && test -L link && echo "is symlink"`, expect: [R`l`, R`is symlink`] },
            { os: [R`windows`], sh: R`bash`, run: R`mkdir -p site/nm/pkg tool && echo x > site/nm/pkg/a && cd tool && MSYS= ln -sf ../site/nm link; test -L link && echo "is symlink" || echo "not a symlink"; ls -ld link | cut -c1`, expect: [R`not a symlink`, R`d`] },
          ],
        }
      ]
    }
]);
