// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "توصل للأمر بنفسك",
      l: 1,
      projects: [
        { lvl: 'صغير', t: R`[[cheat.sh]]: الخلاصة من الدليل`, what: R`[[./cheat.sh mkdir]] بيطبع سطر [[whatis]] وقسم الـ SYNOPSIS بس من [[man]] (بـ [[sed -n '/^SYNOPSIS/,/^DESCRIPTION/p']]). من دروس «الطريقة» و «SYNOPSIS».`, done: R`[[./cheat.sh mkdir]] بيطبع [[mkdir [OPTION]... DIRECTORY...]] من غير حروف غريبة ([[man]] وهو بيكتب في pipe بيطلّع نص عادي)، و [[./cheat.sh nope]] بيطبع رسالة على stderr و [[echo $?]] مش صفر.`, sol: R`~~~bash cheat.sh
#!/usr/bin/env bash
# cheat.sh NAME: the whatis line and the SYNOPSIS section of NAME's man page, nothing else
set -euo pipefail
name=$__{1:?usage: cheat.sh NAME}
if ! page=$(man "$name" 2>/dev/null); then
  echo "cheat.sh: no man page for '$name' (try: $name --help, or help $name)" >&2
  exit 1
fi
whatis "$name" 2>/dev/null | head -1
printf '%s\n' "$page" | sed -n '/^SYNOPSIS/,/^DESCRIPTION/p' | sed '$d'
~~~

**هتشوف إيه:** سطر الـ whatis وقسم الـ SYNOPSIS بس. اسم مالوش صفحة بيطبع رسالة على stderr و 1. و [[grep -c $'\b']] = 0، يعني مفيش حروف تنسيق مخفية في الناتج:

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root، cheat.sh في ~/bin)
$ cheat.sh mkdir
mkdir (1)            - make directories
SYNOPSIS
       mkdir [OPTION]... DIRECTORY...

$ cheat.sh nope; echo "exit=$?"
cheat.sh: no man page for 'nope' (try: nope --help, or help nope)
exit=1
$ cheat.sh mkdir | grep -c $'\b'
0
~~~

**كل جزء بيعمل إيه:**
- **[[if ! page=$(man "$name" 2>/dev/null)]]:** بنجيب الصفحة كلها مرة واحدة في متغيّر، ونعرف من الـ exit code لو مفيش صفحة. الرسالة بتاعتنا بتقول الخطوة الجاية ([[--help]] أو [[help]]).
- **[[sed -n '/^SYNOPSIS/,/^DESCRIPTION/p']]:** من سطر [[SYNOPSIS]] لحد سطر [[DESCRIPTION]]، و [[sed '$d']] بيشيل سطر [[DESCRIPTION]] نفسه.
- **ليه مفيش حروف غريبة:** [[man]] لما الناتج رايح لـ pipe أو متغيّر بيطلّع نص عادي من غير الـ bold والـ underline اللي بيتعملوا بـ backspace في الترمنال. [[grep -c $'\b']] (backspace) = 0 بيثبت ده.
- **[[whatis ... | head -1]]:** لو الاسم ليه أكتر من قسم، أول سطر بس.

**الغلطة الشائعة:** تعمل [[man "$name" | sed ...]] على طول. لو مفيش صفحة، [[sed]] بيخرج بـ 0 والسكربت بيطبع ولا حاجة وكأنه نجح. خد الصفحة في متغيّر الأول وافحص الكود.` },
        { lvl: 'صغير', t: R`أمر جديد كل يوم`, what: R`سكربت بيختار أمر عشوائي من [[compgen -c | sort -u | shuf -n 1]] ويطبع [[whatis]] بتاعه، ولو مالوش صفحة يختار غيره. حطه في آخر [[~/.bashrc]]. من دروس «compgen» و «الطريقة».`, done: R`كل ترمنال جديد بيطبع سطر واحد فيه اسم أمر وشرحه، وعمره ما بيطبع [[nothing appropriate]]، و [[bash -n ~/.bashrc]] مبيطلّعش أخطاء.`, sol: R`~~~bash ~/bin/daily-cmd.sh
#!/usr/bin/env bash
# daily-cmd.sh: print one random command that has a man page, with its whatis line (for the end of ~/.bashrc)
for _ in 1 2 3 4 5 6 7 8 9 10; do
  c=$(compgen -c | grep -E '^[a-z][a-z0-9._-]*$' | sort -u | shuf -n 1)
  line=$(whatis "$c" 2>/dev/null | head -1) || continue
  [[ -n $line ]] && { echo "today's command: $line"; exit 0; }
done
exit 0
~~~

وآخر سطر في [[~/.bashrc]]:

~~~bash
[ -x ~/bin/daily-cmd.sh ] && ~/bin/daily-cmd.sh
~~~

**هتشوف إيه:** كل ترمنال تفاعلي جديد ([[bash -i]]) طبع سطر واحد. و ٢٠ تشغيلة: صفر [[nothing appropriate]] و ٢٠ سطر:

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ tail -1 ~/.bashrc; bash -n ~/.bashrc && echo "bash -n: ok"
[ -x ~/bin/daily-cmd.sh ] && ~/bin/daily-cmd.sh
bash -n: ok
$ for i in 1 2 3; do bash -i -c true 2>/dev/null; done
today's command: groff (1)            - front end to the GNU roff document formatting system
today's command: gunzip (1)           - compress or expand files
today's command: top (1)              - display Linux processes
$ for i in $(seq 20); do daily-cmd.sh; done | grep -c "nothing appropriate"; for i in $(seq 20); do daily-cmd.sh; done | grep -c "^today"
0
20
~~~

**كل جزء بيعمل إيه:**
- **[[compgen -c | grep -E '^[a-z][a-z0-9._-]*$' | sort -u | shuf -n 1]]:** كل الأوامر، من غير الرموز ([[[]] و [[{]]) والأسماء الغريبة، من غير تكرار، وواحد عشوائي.
- **[[whatis ... || continue]]:** builtins وكلمات زي [[if]] مالهاش صفحة، و [[whatis]] بيخرج بكود مش صفر، فنجرّب غيره. ١٠ محاولات بالكتير عشان الترمنال ميعلّقش لو الصفحات مش متسطّبة.
- **[[exit 0]] في الآخر:** سطر في [[.bashrc]] مش لازم يبوّظ فتح الترمنال لو ملقاش حاجة.
- **[[[ -x ... ] &&]] في [[.bashrc]]:** لو مسحت السكربت بعدين، الترمنال يفتح عادي من غير [[No such file]].
- **[[bash -n ~/.bashrc]]:** بيتأكد إن السطر اللي زوّدته مبوّظش الـ syntax قبل ما تفتح ترمنال جديد.

**الغلطة الشائعة:** تحط في [[.bashrc]] أمر بطيء أو بيطبع كلام في كل shell. ده هنا آمن لأن أوبونتو بيخرج من [[.bashrc]] بدري لو الشيل مش تفاعلي ([[case $- in *i*]] في أوله)، فالسكربتات و [[scp]] مش هيشوفوا السطر. لو حطيته في [[.profile]] أو في أول [[.bashrc]] قبل السطر ده، ممكن يبوّظ [[scp]] (حسب توثيق OpenSSH عن الناتج في ملفات الشيل، متجرّبش هنا).` },
        { lvl: 'متوسط', t: R`[[what]]: الدليل المناسب لأي كلمة`, what: R`دالة [[what NAME...]] بتشوف [[type -t]] لكل اسم وتفتح الدليل الصح: [[help]] للـ builtin والـ keyword، و [[man]] (أو [[--help]] لو مفيش صفحة) للملف، و [[alias NAME]] للـ alias، و [[declare -f]] للدالة. من دروس «help و type -a» و «أقسام man».`, done: R`[[what cd ls if ll what]] بيطلّع لكل واحد النوع والدليل الصح، و [[what nope]] بيطبع «مش معروف» على stderr و [[echo $?]] بيطبع 1، والدالة شغالة في [[~/.bashrc]] بعد [[source]].`, sol: R`~~~bash ~/bin/what.sh
# what.sh: source it, then: what NAME...  shows what each name is and the right place to read about it
what() {
  local rc=0 c t
  for c; do
    t=$(type -t "$c") || { echo "what: $c: مش معروف (no alias, function, builtin or command)" >&2; rc=1; continue; }
    case $t in
      alias)    printf '%-6s alias    -> %s\n' "$c" "$(alias "$c")" ;;
      function) printf '%-6s function -> declare -f %s (first line: %s)\n' "$c" "$c" "$(declare -f "$c" | head -1)" ;;
      builtin|keyword)
                printf '%-6s %-8s -> help %s: %s\n' "$c" "$t" "$c" "$(help -d "$c" 2>/dev/null | sed 's/^[^ ]* - //')" ;;
      file)
        if w=$(whatis "$c" 2>/dev/null | head -1) && [[ -n $w ]]; then
                printf '%-6s file     -> man %s: %s\n' "$c" "$c" "$__{w#*- }"
        else
                printf '%-6s file     -> %s --help (no man page)\n' "$c" "$c"
        fi ;;
    esac
  done
  return "$rc"
}
~~~

**هتشوف إيه:** كل اسم ونوعه والدليل الصح وسطر منه. اسم مش معروف: رسالة على stderr و 1. وبعد ما اتضافت لـ [[~/.bashrc]] بقت شغّالة في أي ترمنال جديد:

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root؛ shopt -s expand_aliases عشان الـ alias يتسجّل من السكربت)
$ source ~/bin/what.sh; shopt -s expand_aliases; alias ll='ls -l'
$ what cd ls if ll what
cd     builtin  -> help cd: Change the shell working directory.
ls     file     -> man ls: list directory contents
if     keyword  -> help if: Execute commands based on conditional.
ll     alias    -> alias ll='ls -l'
what   function -> declare -f what (first line: what () )
$ what nope; echo "exit=$?"
what: nope: مش معروف (no alias, function, builtin or command)
exit=1
$ bash -n ~/.bashrc && echo "bash -n: ok"; bash -i -c "what cd mkdir" 2>/dev/null | grep -v "^today"
bash -n: ok
cd     builtin  -> help cd: Change the shell working directory.
mkdir  file     -> man mkdir: make directories
~~~

**كل جزء بيعمل إيه:**
- **[[t=$(type -t "$c") || {...; continue; }]]:** [[type -t]] بيخرج بـ 1 مع اسم مش معروف، فبنطبع الرسالة ونكمّل باقي الأسماء، ونفتكر الفشل في [[rc]].
- **[[case $t in]]:** لكل نوع دليله:
  - alias ← [[alias NAME]] بيطبع تعريفه.
  - function ← [[declare -f]] (الكود نفسه هو الدليل).
  - builtin و keyword ← [[help -d]] (سطر الوصف).
  - file ← [[whatis]] لو فيه صفحة، وإلا اقتراح [[--help]].
- **[[local]]:** المتغيّرات جوه الدالة متوسّخش الشيل اللي عمل [[source]].
- **[[return "$rc"]]:** مش [[exit]]، عشان الدالة شغّالة جوه الترمنال نفسه، و [[exit]] كان هيقفله.

**الغلطة الشائعة:** تكتبها سكربت عادي ([[what.sh cd]]) بدل دالة. السكربت بيتشغّل في شيل جديد، فمش هيشوف الـ aliases والدوال اللي في ترمنالك، وهيقول على [[ll]] «مش معروف». عشان كده بتتعمل [[source]].` },
        { lvl: 'متوسط', t: R`مين بيغطّي على مين في الـ PATH`, what: R`سكربت بيلف على كل فولدر في [[$PATH]] بالترتيب (مع [[realpath]] عشان [[/bin]] و [[/usr/bin]] ميتعدّوش مرتين) ويطبع كل اسم موجود في أكتر من فولدر حقيقي، وجنبه كل المسارات من [[type -a]]. من دروس «help و type -a» و «compgen».`, done: R`على جهاز نضيف مبيطلّعش حاجة غلط بسبب [[/bin]] الرابط. ولو عملت [[~/bin/ls]] وحطيته أول الـ [[PATH]]، السكربت بيطلّع [[ls]] وجنبه المسارين بالترتيب. وفي الآخر بيفكّرك بـ [[hash -r]].`, sol: R`~~~bash path-shadow.sh
#!/usr/bin/env bash
# path-shadow.sh: names that exist in more than one real folder of $PATH, with every path in the order bash tries them
set -euo pipefail
declare -A seen_dir=() where=()
order=()
IFS=: read -r -a dirs <<< "$PATH"
for d in "$__{dirs[@]}"; do
  [[ -d $d ]] || continue
  real=$(realpath "$d")
  [[ -n $__{seen_dir[$real]:-} ]] && continue          # /bin -> /usr/bin: the same folder, count it once
  seen_dir[$real]=1
  for f in "$d"/*; do
    [[ -f $f && -x $f ]] || continue
    n=$__{f##*/}
    [[ -z $__{where[$n]:-} ]] && order+=("$n")
    where[$n]+="$f "
  done
done
found=0
for n in "$__{order[@]}"; do
  read -r -a paths <<< "$__{where[$n]}"
  (( $__{#paths[@]} > 1 )) || continue
  found=1
  echo "$n: $__{paths[*]}   (bash runs $__{paths[0]})"
done
(( found )) || echo "no name is in two real PATH folders"
echo "after adding or removing a command in an open terminal: hash -r"
~~~

**هتشوف إيه:** على الصورة النضيفة مفيش حاجة غلط رغم إن [[/bin]] و [[/usr/bin]] الاتنين في الـ PATH. ولما عملنا [[~/bin/ls]] وحطينا [[~/bin]] أول الـ PATH، طلع [[ls]] بالمسارين بالترتيب:

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، يوزر root)
$ path-shadow.sh
no name is in two real PATH folders
after adding or removing a command in an open terminal: hash -r
$ PATH="$HOME/bin:$PATH" path-shadow.sh
ls: /root/bin/ls /usr/bin/ls   (bash runs /root/bin/ls)
after adding or removing a command in an open terminal: hash -r
~~~

**كل جزء بيعمل إيه:**
- **[[IFS=: read -r -a dirs <<< "$PATH"]]:** بيقسم الـ PATH على [[:]] في array، بالترتيب.
- **[[realpath "$d"]] و [[seen_dir]]:** [[/bin]] بيبقى [[/usr/bin]] بعد [[realpath]]، فالفولدر بيتلف عليه مرة واحدة. من غير ده كل أمر في النظام كان هيطلع «متكرر».
- **[[where[$n]+="$f "]]:** associative array: لكل اسم لستة المسارات اللي لقيناه فيها، و [[order]] بتحفظ ترتيب أول ظهور.
- **[[-f $f && -x $f]]:** ملفات قابلة للتشغيل بس.
- **[[(bash runs ...)]]:** أول مسار هو اللي bash هيشغّله، لأن الـ PATH بيتقرا من الشمال.
- **سطر [[hash -r]]:** الترمنالات المفتوحة ممكن تكون حافظة المسار القديم (درس «help و type -a»، التمرين التالت).

**الغلطة الشائعة:** تعتمد على [[type -a NAME]] لكل الأسماء. على أوبونتو [[type -a ls]] بيطبع [[/usr/bin/ls]] و [[/bin/ls]]، وده نفس الملف من فولدرين، مش حاجة بتغطي على حاجة. [[realpath]] هو اللي بيفرّق.` },
        { lvl: 'كبير', t: R`[[offline-docs.sh]]: دوّر في الدليل بمهمة`, what: R`[[./offline-docs.sh "compress files"]] بيعمل [[man -k]] بالكلمات، ولو مفيش نتيجة بيجرّب كل كلمة لوحدها، وبيطبع لكل نتيجة سطر الـ whatis والـ SYNOPSIS وأول مثال من قسم EXAMPLES لو موجود. أوله [[set -euo pipefail]]، وبيتعامل مع كود 16 بتاع [[man]] من غير ما يقع، وبيكتب كل بحث في [[~/.cache/offline-docs/log]]، وبيخزّن النتايج عشان التشغيلة التانية تبقى أسرع. من الوحدة دي ومن درس «مشروع — set -euo pipefail».`, done: R`[[./offline-docs.sh "split a file"]] بيطلّع [[split]] و [[csplit]] بالـ SYNOPSIS بتاعهم. كلمات ملهاش أي نتيجة بتطبع «ملقتش» و [[echo $?]] بيطبع 1 من غير رسالة [[unbound variable]] ولا خروج مفاجئ. التشغيلة التانية لنفس البحث بتقرا من الكاش (اللوج بيقول كده)، و [[bash -n]] على السكربت مبيطلّعش أخطاء.`, ext: R`زوّد [[--section 8]] عشان تدوّر في أوامر الأدمن بس، ولون للأسامي، و [[--open]] بيفتح أول نتيجة في [[man]] على طول.`, sol: R`~~~bash offline-docs.sh
#!/usr/bin/env bash
# offline-docs.sh "TASK WORDS": find commands for a task in the local man pages (whatis, SYNOPSIS, first example)
set -euo pipefail
q=$__{1:?usage: offline-docs.sh "task words"}
cache=$__{XDG_CACHE_HOME:-$HOME/.cache}/offline-docs
mkdir -p "$cache"
log() { echo "$(date '+%F %T') $*" >> "$cache/log"; }
key=$(printf '%s' "$q" | tr -cs 'a-zA-Z0-9' '_')
if [[ -s $cache/$key.txt ]]; then
  log "query '$q': from cache"
  cat "$cache/$key.txt"
  exit 0
fi
# man -k exits 16 when nothing matches: that is an answer, not a crash
page_names() { awk 'NF && $2 ~ /^\([0-9]/ {print $1 "." substr($2, 2, 1)}' | sort -u; }
names=$(man -k "$q" 2>/dev/null | page_names) || names=""
if [[ -z $names ]]; then
  # no page has the whole phrase: try each word, and put first the pages that matched the most words
  names=$(for w in $q; do
            (( $__{#w} > 2 )) || continue
            man -k "$w" 2>/dev/null | page_names || true
          done | sort | uniq -c | sort -k1,1nr -k2,2 | awk '{print $2}')
fi
names=$(printf '%s\n' "$names" | sed '/^$/d' | head -8)
if [[ -z $names ]]; then
  log "query '$q': nothing"
  echo "offline-docs: ملقتش حاجة لـ '$q' (جرّب كلمة تانية بمعناها)" >&2
  exit 1
fi
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
while IFS=. read -r name sec; do
  page=$(man "$sec" "$name" 2>/dev/null) || continue
  {
    whatis -s "$sec" "$name" 2>/dev/null | head -1
    printf '%s\n' "$page" | sed -n '/^SYNOPSIS/,/^[A-Z]/{/^[A-Z]/d;/^ *$/d;p}'
    ex=$(printf '%s\n' "$page" | sed -n '/^EXAMPLES/,/^[A-Z]/{/^[A-Z]/d;/^ *$/d;p}' | head -1)
    [[ -n $ex ]] && echo "  example:$ex"
    echo
  } >> "$tmp"
done <<< "$names"
cp "$tmp" "$cache/$key.txt"
log "query '$q': $(printf '%s\n' "$names" | wc -l) results, cached"
cat "$tmp"
~~~

**هتشوف إيه:** [[split a file]] طلّع [[csplit]] و [[split]] بالـ SYNOPSIS. كلمات ملهاش نتيجة: «ملقتش» و 1 من غير [[unbound variable]]. التشغيلة التانية قرت من الكاش في جزء من الثانية واللوج قال كده. و [[compress files]] (مفيش صفحة فيها الجملة دي بالظبط) رجع للكلمات لوحدها وحط في الأول الصفحات اللي فيها الكلمتين:

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ offline-docs.sh "split a file"
csplit (1)           - split a file into sections determined by context lines
       csplit [OPTION]... FILE PATTERN...

split (1)            - split a file into pieces
       split [OPTION]... [FILE [PREFIX]]

$ offline-docs.sh "qwzx flurb"; echo "exit=$?"
offline-docs: ملقتش حاجة لـ 'qwzx flurb' (جرّب كلمة تانية بمعناها)
exit=1
$ time offline-docs.sh "split a file" > /dev/null; cat ~/.cache/offline-docs/log

real	0m0.013s
user	0m0.001s
sys	0m0.008s
2026-12-24 01:04:37 query 'split a file': 2 results, cached
2026-12-24 01:04:37 query 'qwzx flurb': nothing
2026-12-24 01:04:37 query 'split a file': from cache
$ offline-docs.sh "compress files" | head -12
gunzip (1)           - compress or expand files
       gzip [ -acdfhklLnNrtvV19 ] [-S suffix] [ name ...  ]
       gunzip [ -acfhklLnNrtvV ] [-S suffix] [ name ...  ]
       zcat [ -fhLV ] [ name ...  ]

gzexe (1)            - compress executable files in place
       gzexe name ...

gzip (1)             - compress or expand files
       gzip [ -acdfhklLnNrtvV19 ] [-S suffix] [ name ...  ]
       gunzip [ -acfhklLnNrtvV ] [-S suffix] [ name ...  ]
       zcat [ -fhLV ] [ name ...  ]
$ bash -n ~/bin/offline-docs.sh && echo "bash -n: ok"
bash -n: ok
~~~

**كل جزء بيعمل إيه:**
- **[[names=$(man -k "$q" | page_names) || names=""]]:** [[man -k]] بيخرج بـ 16 لو ملقاش، ومع [[set -e]] و [[pipefail]] ده كان هيقفل السكربت. الـ [[|| names=""]] بتقول «ملقاش» نتيجة عادية مش crash.
- **[[page_names]]:** من [[split (1) - ...]] بيطلّع [[split.1]] (الاسم والقسم)، عشان نفتح الصفحة من القسم الصح.
- **الرجوع للكلمات:** كل كلمة أطول من حرفين لوحدها، و [[uniq -c]] بيعد كل صفحة ظهرت كام مرة، و [[sort -k1,1nr]] بيحط اللي طابقت كلمات أكتر الأول. من غيره [[compress files]] كان بيطلّع [[cat]] و [[cmp]] (فيهم كلمة [[files]]) قبل [[gzip]].
- **[[sed -n '/^SYNOPSIS/,/^[A-Z]/{...}']]:** من [[SYNOPSIS]] لحد أول عنوان بعده، من غير العناوين والسطور الفاضية. ونفس الفكرة لأول سطر في [[EXAMPLES]] لو موجود.
- **الكاش:** اسم الملف من البحث نفسه ([[tr -cs]] بيحوّل المسافات والرموز لـ [[_]])، ولو موجود ومش فاضي ([[-s]]) بنطبعه على طول.
- **[[mktemp]] و [[cp]] في الآخر:** النتيجة بتتكتب في ملف مؤقت الأول، فلو السكربت وقع في النص مش هيسيب كاش ناقص يتقري المرة الجاية.
- **اللوج:** سطر لكل بحث بالوقت والنتيجة، و [[from cache]] لما يقرا من الكاش.

**الغلطة الشائعة:** [[hits=$(man -k "$q")]] مع [[set -e]] من غير [[||]]. أول بحث ملوش نتيجة بيقفل السكربت بـ 16 من غير ولا رسالة. أي أمر «عدم النتيجة» عنده كود مش صفر ([[grep]] و [[man -k]] و [[find]] أحيانًا) محتاج المعاملة دي.` },
        { lvl: 'فكرة', t: R`الكتيّب بتاعك`, what: R`من الـ history بتاعك طلّع أكتر ٣٠ أمر بتستخدمهم ([[history | awk '{print $2}' | sort | uniq -c | sort -rn]])، ولكل واحد اعرف بالدورة نوعه وأهم ٣ فلاجات انت مش عارفهم، واكتبهم في ملف واحد بأمثلة من شغلك انت.`, done: R`ملف فيه ٣٠ أمر، لكل واحد سطر الـ whatis والنوع من [[type -t]] و ٣ أمثلة جربتها بنفسك، وكل مثال جنبه الكود اللي رجع.`, ext: R`خليه سكربت بيحدّث نفسه كل شهر من الـ history، ويعلّمك على الأوامر الجديدة اللي بقيت بتستخدمها.`, sol: R`~~~bash handbook.sh
#!/usr/bin/env bash
# handbook.sh [HISTFILE] [N]: your N most used commands, each with type and whatis line, as a markdown list
set -uo pipefail
hist=$__{1:-$HOME/.bash_history}
n=$__{2:-30}
[[ -r $hist ]] || { echo "handbook.sh: can't read $hist" >&2; exit 2; }
echo "# my commands (top $n from $hist)"
awk '{print $1}' "$hist" | grep -vE '^(sudo|#)' | sort | uniq -c | sort -rn | head -n "$n" |
while read -r count cmd; do
  t=$(type -t "$cmd" 2>/dev/null) || t="not found here"
  w=$(whatis "$cmd" 2>/dev/null | head -1) || w=""
  [[ -z $w && $t == builtin ]] && w="$cmd - $(help -d "$cmd" 2>/dev/null | sed 's/^[^ ]* - //')"
  desc=$__{w#*- }; [[ -n $w ]] || desc="(no man page here)"
  printf -- '- **%s** (%s times, %s): %s\n' "$cmd" "$count" "$t" "$desc"
done
~~~

في المعمل جرّبناه على ملف history صغير مخترع بـ ١٥ سطر بدل الـ history بتاعك:

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، يوزر root؛ git و docker و make مش متسطّبين في الصورة دي)
$ handbook.sh ~/lab/hist.txt 6
# my commands (top 6 from /root/lab/hist.txt)
- **git** (5 times, not found here): (no man page here)
- **ls** (3 times, file): list directory contents
- **docker** (2 times, not found here): (no man page here)
- **cd** (2 times, builtin): Change the shell working directory.
- **make** (1 times, not found here): (no man page here)
- **grep** (1 times, file): print lines that match patterns
$ handbook.sh /nope; echo "exit=$?"
handbook.sh: can't read /nope
exit=2
~~~

**التصميم وليه:**
- **[[awk '{print $1}']]:** أول كلمة في كل سطر هي الأمر. [[sudo]] بيتشال عشان مش هو اللي بتتعلمه.
- **[[sort | uniq -c | sort -rn | head -n "$n"]]:** العد والترتيب من الأكتر للأقل، نفس الأمر اللي في المهمة.
- **[[type -t]] قبل [[whatis]]:** النوع بيقولك تقرا فين: [[cd]] builtin فوصفه من [[help -d]]، و [[ls]] ملف فوصفه من [[whatis]].
- **[[not found here]] و [[(no man page here)]]:** الـ history جاي من جهاز تاني فيه [[git]] و [[docker]]، والصورة هنا مفيهاش. السكربت بيقول ده بدل ما يطبع سطر فاضي أو يقع.
- **[[HISTFILE]] كـ argument:** تقدر تشغّله على history سيرفر نزّلته، أو على [[~/.bash_history]] بتاعك.

**ابني بتاعك:** شغّله على الـ history بتاعك ([[history -a]] الأول عشان الترمنال الحالي يتكتب في الملف)، وخد أكتر ٣٠ أمر. لكل واحد: افتح الدليل الصح من النوع ([[help]] أو [[man]] أو [[--help]])، واختار ٣ فلاجات مكنتش تعرفها، وجرّب كل واحد على حاجة من شغلك واكتب جنبه الكود اللي رجع. الملف ده هيبقى مرجعك أسرع من أي بحث.` },
      ],
      n: R`لينكس فيه آلاف الأوامر ومستحيل تحفظهم. بس الدليل كله موجود على جهازك: تدوّر فيه بالموضوع، وتقرا سطر الاستخدام، وتعرف الأمر ده أصلًا إيه. القسم ده الطريقة`,
      items: [
        {
          cmd: "الطريقة: من مهمة لأمر",
          title: "عندك مهمة ومش عارف الأمر؟ دي الدورة",
          desc: R`الدليل كله جوه جهازك، والطريقة خمس خطوات بتتكرر مع أي مهمة:

**١ — دوّر بالموضوع:** [[man -k "كلمة"]] (أو [[apropos]]) بيدوّر في **وصف** كل الأوامر المتسطبة، مش في أساميها. فلو مش عارف اسم الأمر، ابدأ من هنا.

**٢ — شوف الوصف السريع:** [[whatis ls]] بيطبع سطر واحد: الأمر ده بيعمل إيه. أسرع من فتح الصفحة كلها.

**٣ — اقرا سطر الاستخدام:** [[man ls]] وبعدها [[/SYNOPSIS]] جوه الصفحة. السطر ده بيقولك الشكل والإجباري والاختياري.

**٤ — جرّب على حاجة مش مهمة:** اعمل فولدر تجربة. ولو الأمر بيدعمها، [[--dry-run]] (زي [[rsync]] و [[rm]] في بعض الأنظمة).

**٥ — اتأكد:** [[echo $?]] بعد الأمر: صفر يعني نجح، وأي رقم تاني يعني فشل.

ولو الأمر مش موجود في [[man]] خالص (زي [[cd]])، يبقى ده **أمر جوه bash نفسه**، وشرحه في [[help cd]] مش [[man cd]]. و [[type -t cd]] بيقولك النوع في كلمة واحدة.

**على ويندوز:** في Git Bash مفيش [[man]] ولا [[apropos]] ولا [[whatis]] خالص (جربناها). استخدم [[--help]] و [[help]]، أو افتح WSL.`,
          example: R`man -k "list directory"
whatis ls printf
man ls
ls --help | head
ls /nope 2>/dev/null; echo $?`,
          mac: ["both", "نفس الأوامر شغالة على الماك. بس أول [[man -k]] ممكن تحتاج [[sudo /usr/libexec/makewhatis]] عشان الفهرس يتبني."],
          try: R`امشي بالدورة على مهمة: «عايز أعرف المساحة الفاضية على الديسك». دوّر بـ [[man -k "disk space"]]، وبعدين [[whatis]] على اللي لقيته، وبعدين [[--help]] بتاعه.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** المهمة: «عايز أعرف الفولدر ده واخد مساحة قد إيه». دوّر بـ [[man -k "disk usage"]] الأول، ولو مطلعش حاجة غيّر الكلمات لـ [[man -k "file space"]].`, done: R`على ubuntu:24.04 الكلمتين الأولانيين طلّعوا [[disk usage: nothing appropriate.]]، والتانيين طلّعوا [[du (1) - estimate file space usage]]. وبعدها [[du -sh ~/lab]] بيطبع رقم بوحدة زي [[K]] أو [[M]]، يعني الدليل بيتكلم بكلماته هو مش كلماتك، فجرّب أكتر من صيغة.`, sol: R`~~~bash
man -k "disk usage"
man -k "file space"
du -sh ~/lab
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ man -k "disk usage"; man -k "file space"; du -sh ~/lab
disk usage: nothing appropriate.
du (1)               - estimate file space usage
116K	/root/lab
~~~

**ليه كده:**
- [[man -k]] (زي [[apropos]]) بيدوّر في سطر الوصف القصير بتاع كل صفحة، مش في الصفحة كلها. الوصف بتاع [[du]] هو [[estimate file space usage]]، ومفيهوش الجملة [[disk usage]] لازقة، فالبحث الأول طلّع [[nothing appropriate.]].
- [[file space]] موجودة حرفيًا في الوصف، فطلع [[du]] على طول.
- [[du -sh]]: [[-s]] رقم واحد للفولدر كله بدل كل فولدر جواه، و [[-h]] بوحدة مقروءة ([[K]] و [[M]]).

**الغلطة الشائعة:** تجرّب كلمة واحدة وتقول «مفيش أمر للحاجة دي». الدليل مكتوب بكلمات اللي كتبوه: جرّب مرادفات ([[space]] و [[size]] و [[usage]])، وكلمة واحدة بدل جملة. و [[man -k]] على صورة Docker الخام مبيطلّعش حاجة أصلًا، لأن الصفحات متشالة (المعمل هنا اتعمله [[unminimize]]).` },
            { lvl: 'تطبيق', t: R`**مسألة:** المهمة: «عندي ملف ٢٥٠ سطر وعايز أقسمه لحتت كل حتة ١٠٠ سطر». لاقي الأمر بـ [[man -k split]]، والفلاج من [[--help]] بتاعه، وقسّم ملف [[seq 250 > big.txt]].`, done: R`[[man -k split]] طلّع [[split (1) - split a file into pieces]] (ومعاه [[csplit]])، و [[ls part_*]] بعد [[split -l 100 big.txt part_]] بيطبع [[part_aa]] و [[part_ab]] و [[part_ac]]، و [[cat part_* | wc -l]] بيطبع 250.`, sol: R`~~~bash
man -k split
split --help | grep -E "^ +-l|^Usage"
seq 250 > big.txt
split -l 100 big.txt part_
ls part_*
cat part_* | wc -l
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ man -k split; split --help | grep -E "^ +-l|^Usage"
csplit (1)           - split a file into sections determined by context lines
dpkg-split (1)       - Debian package archive split/join tool
split (1)            - split a file into pieces
Usage: split [OPTION]... [FILE [PREFIX]]
  -l, --lines=NUMBER      put NUMBER lines/records per output file
$ seq 250 > big.txt; split -l 100 big.txt part_; ls part_*; cat part_* | wc -l
part_aa
part_ab
part_ac
250
~~~

**ليه كده:**
- [[man -k split]] طلّع ٣: [[csplit]] (بيقسم حسب محتوى)، و [[dpkg-split]] (لباكدجات دبيان، مش لينا)، و [[split]] اللي وصفه [[split a file into pieces]] هو المطلوب.
- سطر [[Usage]] (فوق في الناتج) بيقول: الملف، وبعده بادئة لأسماء الحتت، والاتنين اختياريين (بين أقواس). و [[-l NUMBER]] عدد السطور في كل حتة.
- ٢٥٠ سطر على ١٠٠ = ٣ حتت: [[part_aa]] و [[part_ab]] (١٠٠ لكل واحد) و [[part_ac]] (٥٠). الحروف [[aa]] و [[ab]] هي الترقيم الافتراضي.
- [[cat part_* | wc -l]] = 250: مفيش سطر ضاع. الـ glob بيرتب الأسماء أبجديًا، فالترتيب الأصلي بيرجع.

**الغلطة الشائعة:** تنسى البادئة فتطلع الحتت باسم [[xaa]] و [[xab]] في الفولدر الحالي، وتتلخبط مع ملفات تانية. و [[split -b]] بيقسم بالبايتات، فممكن يقطع سطر في النص؛ للملفات النصية استخدم [[-l]].` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** المهمة: «أقلب ترتيب حاجة». دوّر بـ [[man -k reverse]]، وقبل ما تجرّب الأوامر اللي طلعت توقّع [[seq 3 | tac]] و [[echo abc | rev]] هيطبعوا إيه من الوصف بس.`, done: R`[[man -k reverse]] طلّع [[tac (1) - concatenate and print files in reverse]] و [[rev (1) - reverse lines characterwise]] (ومعاهم [[col]]). [[seq 3 | tac]] طبع [[3]] و [[2]] و [[1]] (السطور بالعكس)، و [[echo abc | rev]] طبع [[cba]] (الحروف بالعكس): كلمة واحدة في المهمة وأمرين مختلفين، والوصف هو اللي بيفرّق.`, sol: R`~~~bash
man -k reverse
seq 3 | tac
echo abc | rev
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ man -k reverse
col (1)              - filter reverse line feeds from input
rev (1)              - reverse lines characterwise
tac (1)              - concatenate and print files in reverse
$ seq 3 | tac; echo abc | rev
3
2
1
cba
~~~

**ليه كده:**
- الوصف هو اللي بيفرّق: [[tac]] = [[print files in reverse]] (الملف كله بالعكس، يعني ترتيب السطور)، و [[rev]] = [[reverse lines characterwise]] (كل سطر حرف بحرف).
- [[col]] وصفه [[filter reverse line feeds]]: كلمة [[reverse]] فيه بمعنى تاني خالص، فاتشال من غير ما نجرّبه.
- [[seq 3 | tac]]: السطور [[3]] و [[2]] و [[1]]. [[echo abc | rev]]: [[cba]].

**الغلطة الشائعة:** تاخد أول نتيجة من [[man -k]] وتشغّلها. هنا أول نتيجة ([[col]]) ملهاش علاقة بالمهمة. اقرا الوصف كله، وجرّب على داتا صغيرة (٣ سطور) قبل ملف حقيقي.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** المهمة من غير إنترنت: «أنهي ملفات في [[/etc]] اتعدّلت آخر ٧ أيام؟». امشي الدورة كلها: [[man -k]] لحد ما تلاقي الأمر، وجوه [[man]] بتاعه دوّر بـ [[/-mtime]] و [[n]]، وبعدين شغّل الأمر، واتأكد من كود الخروج.`, done: R`[[man -k "search for files"]] وصّلك لـ [[find (1) - search for files in a directory hierarchy]]، والأمر النهائي زي [[find /etc -type f -mtime -7 2>/dev/null]] بيطبع لستة (ممكن تبقى فاضية) و [[echo $?]] بعده 0. ولو كيوزر عادي فيه فولدر مقفول زي [[/etc/ssl/private]]، شيل [[2>/dev/null]] هتشوف [[Permission denied]]، والكود بيبقى 1 حتى لو الرسايل متخبّية: [[find]] بيحسب أي فولدر مقدرش يدخله فشل.`, sol: R`~~~bash
man -k "search for files"
man find | grep -n -A3 -- "^ *-mtime n"
find /etc -type f -mtime -7 2>/dev/null | head -5
find /etc -type f -mtime -7 > /dev/null 2>&1; echo "exit=$?"
~~~

جوه [[man find]] التفاعلي بتكتب [[/-mtime]] وبعدين [[n]] للنتيجة اللي بعدها. في المعمل الناتج رايح لـ pipe، فعملنا نفس البحث بـ [[grep -n]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ man -k "search for files"
find (1)             - search for files in a directory hierarchy
$ man find | grep -n -A3 -- "^ *-mtime n"
526:       -mtime n
527-              File's data was last modified less than, more  than  or  exactly
528-              n*24  hours  ago.  See the comments for -atime to understand how
529-              rounding affects the interpretation of file modification times.
$ find /etc -type f -mtime -7 2>/dev/null | head -5; find /etc -type f -mtime -7 > /dev/null 2>&1; echo "exit=$?"
/etc/resolv.conf
/etc/pam.d/common-auth
/etc/pam.d/common-session
/etc/pam.d/common-password
/etc/pam.d/common-session-noninteractive
exit=0
~~~

وكيوزر عادي ([[ubuntu]]، UID 1000) على نفس الصورة بعد ما اتسطّب [[openssl]] (اللي بيعمل [[/etc/ssl/private]] مقفول):

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، openssl متسطّب، يوزر ubuntu)
$ id -un; ls -ld /etc/ssl/private | cut -c1-10
ubuntu
drwx------
$ find /etc -type f -mtime -7 > /dev/null; echo "exit=$?"
find: ‘/etc/ssl/private’: Permission denied
exit=1
$ find /etc -type f -mtime -7 2>/dev/null | wc -l; find /etc -type f -mtime -7 > /dev/null 2>&1; echo "exit=$?"
11
exit=1
~~~

**ليه كده:**
- [[-mtime n]]: آخر تعديل من [[n]] يوم. [[-7]] = أقل من ٧ أيام، و [[+7]] = أكتر، و [[7]] لوحدها = بالظبط. الصفحة بتقول [[less than, more than or exactly]].
- [[-type f]]: ملفات بس، من غير فولدرات.
- كـ root: الكود 0. الصورة لسه متعمولة النهارده، فالملفات اللي اتغيرت فيها كتير.
- كيوزر عادي: [[find]] مقدرش يدخل [[/etc/ssl/private]]، فطبع [[Permission denied]] وخرج بـ 1. والتشغيلة التانية بـ [[2>/dev/null]]: الرسالة اختفت بس الكود لسه 1.

**الغلطة الشائعة:** [[2>/dev/null]] وبعدين [[if find ...; then]] في سكربت. الرسالة متخبّية، فمتعرفش ليه الفرع الغلط اشتغل. [[find]] بيحسب أي فولدر مقدرش يدخله فشل، حتى لو لقى الملفات اللي انت عايزها.` },
            { lvl: 'تحدي', t: R`**اشرحها:** زميلك عايز يشيل السطور المتكررة من ملف ومش عارف الأمر. اكتبله الدورة في ٤ سطور، كل سطر أمر جربته وطلع معاك إيه، وابدأ بـ [[man -k duplicate]].`, done: R`[[man -k duplicate]] و [[man -k "remove duplicate"]] طلّعوا [[nothing appropriate.]]، و [[man -k repeated]] طلّع [[uniq (1) - report or omit repeated lines]]، و [[uniq --help]] قال إنه بيقارن السطور اللي جنب بعض بس، والأمر النهائي [[sort ملف | uniq]]. زميلك مشي على السطور الأربعة ووصل من غير ما يسألك. (في Git Bash مفيش [[man]]، فالدورة بتبقى [[--help]] بس.)`, sol: R`~~~bash
man -k duplicate; man -k "remove duplicate"; man -k repeated
uniq --help | sed -n "1,4p"
printf "b\na\nb\na\n" > names.txt; uniq names.txt; echo ---; sort names.txt | uniq
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ man -k duplicate; man -k "remove duplicate"; man -k repeated
duplicate: nothing appropriate.
remove duplicate: nothing appropriate.
uniq (1)             - report or omit repeated lines
yes (1)              - output a string repeatedly until killed
$ uniq --help | sed -n "1,4p"
Usage: uniq [OPTION]... [INPUT [OUTPUT]]
Filter adjacent matching lines from INPUT (or standard input),
writing to OUTPUT (or standard output).

$ printf "b\na\nb\na\n" > names.txt; uniq names.txt; echo ---; sort names.txt | uniq
b
a
b
a
---
a
b
~~~

**السطور الأربعة لزميلك:**
1. [[man -k duplicate]] و [[man -k "remove duplicate"]]: [[nothing appropriate.]]
2. [[man -k repeated]]: [[uniq (1) - report or omit repeated lines]] (و [[yes]]، ملوش علاقة).
3. [[uniq --help]]: [[Filter adjacent matching lines]]، يعني السطور المتكررة **اللي جنب بعض** بس.
4. [[sort names.txt | uniq]]: كل سطر مرة واحدة.

**ليه كده:**
- [[uniq names.txt]] لوحده طبع الملف زي ما هو، لأن مفيش سطرين متطابقين جنب بعض ([[b a b a]]).
- [[sort]] بيحط المتطابقين جنب بعض، وبعدين [[uniq]] بيشيلهم. أو [[sort -u]] في أمر واحد.
- في Git Bash مفيش [[man]] خالص ([[man: command not found]] و 127)، بس [[uniq --help]] موجود:

~~~text اتشغّل فعلًا (Git Bash 5.3 على Windows 11)
$ man ls; echo "exit=$?"; uniq --help | head -1
lab30.sh: line 3: man: command not found
exit=127
Usage: uniq [OPTION]... [INPUT [OUTPUT]]
~~~

**الغلطة الشائعة:** [[uniq]] لوحده على ملف مش مترتب، والناتج بيبان «صح» لو المتكرر كان جنب بعض بالصدفة. سطر الـ [[--help]] الأول بيقولك الشرط ده من غير ما تجرّب.` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04 في Docker)
root@lab:/# man -k "list directory"
dir (1)              - list directory contents
ls (1)               - list directory contents
vdir (1)             - list directory contents

root@lab:/# whatis ls printf
ls (1)               - list directory contents
printf (1)           - format and print data
printf (3)           - formatted output conversion

root@lab:/# ls /nope 2>/dev/null; echo $?
2
~~~

لـ «المساحة الفاضية»، [[man -k "disk space"]] بيوصّلك لـ [[df (1) - report file system disk space usage]]، وبعدها [[df --help]].

**ولاحظ حاجتين في الناتج:**
- [[man -k]] لقى تلات أوامر بنفس الوصف: [[dir]] و [[ls]] و [[vdir]]. دول فعلًا تلات نسخ من نفس البرنامج بإعدادات عرض مختلفة.
- [[printf]] طلع **مرتين** بأرقام مختلفة: [[(1)]] الأمر، و [[(3)]] دالة في لغة C. ده موضوع درس «أقسام man».`,
          deep: {
            why: R`الفرق بين حد مرتاح في لينكس وحد بيخاف منه مش عدد الأوامر اللي حافظها. الفرق إن الأول عارف الدليل موجود فين وبيدوّر فيه في ثانية.

وأغلب الناس بتفتح جوجل على طول، فبتلاقي إجابة لتوزيعة تانية أو لنسخة قديمة، بينما [[man]] على جهازك بيتكلم عن **النسخة المتسطبة عندك**.`,
            how: R`**الدورة بترد على خمس أسئلة:**

| السؤال | الأمر |
|---|---|
| فيه أمر بيعمل كذا؟ | [[man -k "كلمة"]] أو [[apropos "كلمة"]] |
| الأمر ده بيعمل إيه؟ | [[whatis اسم]] |
| بياخد إيه؟ | [[man اسم]] ثم [[/SYNOPSIS]] |
| هيعمل إيه؟ | جرّب في فولدر تجربة، أو [[--dry-run]] |
| نجح؟ | [[echo $?]] |

**[[$?]]** فيه كود خروج آخر أمر: [[0]] نجح، وأي حاجة تانية فشل. والأرقام ليها معاني متفق عليها نسبيًا:

| الكود | المعنى الشائع |
|---|---|
| [[0]] | نجح، وده الكود الوحيد اللي معناه نجاح |
| [[1]] | فشل عام من غير تفاصيل، والأمر بيقول السبب في رسالته |
| [[2]] | استخدام غلط (أو ملف مش موجود في [[ls]]) |
| [[126]] | الملف موجود بس مش قابل للتنفيذ |
| [[127]] | الأمر مش موجود |
| [[130]] | وقفته بـ Ctrl+C |

**لو مفيش [[man]]:** الأوامر الداخلية (builtins) زي [[cd]] و [[export]] و [[alias]] ملهاش صفحات man لأنها مش برامج، هي جزء من bash. شرحها في [[help]] (درس «help و type»).

**الفرق بين الأنظمة:**

| | لينكس | ماك | Git Bash على ويندوز | WSL |
|---|---|---|---|---|
| [[man]] | ✔ | ✔ | ✘ | ✔ |
| [[apropos]] / [[whatis]] | ✔ | ✔ (بعد بناء الفهرس) | ✘ | ✔ |
| [[--help]] | ✔ | ناقص في أوامر كتير | ✔ | ✔ |
| [[help]] و [[type]] | ✔ | ✔ | ✔ | ✔ |`,
            when: "أول حاجة في أي مهمة جديدة، وقبل ما تنسخ أمر من النت.",
            mistakes: R`تبدأ من جوجل. الإجابة هناك ممكن تكون لتوزيعة تانية أو نسخة قديمة أو لـ macOS (اللي أوامره مختلفة عن GNU).

وتنسى [[echo $?]] وتفترض إن الأمر نجح لأنه مطبعش حاجة. كتير من الأوامر الناجحة مبتطبعش، وكتير من الفاشلة بتطبع على stderr اللي ممكن تكون وجّهته.

وتقرا صفحة man من أولها لآخرها. دوّر فيها بـ [[/]].`
          },
          teach: R`## الفكرة

مش هنحفظ أوامر. هنتعلم إزاي نلاقي أي أمر من غير نت. المهمة: **«عايز أعرف أمر بيعرض محتوى فولدر»** — وهنتظاهر إننا مش عارفين إنه [[ls]].

كل الناتج اللي تحت من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]] بعد تسطيب صفحات الدليل.

---

## ١. [[man -k "list directory"]]: دوّر بالموضوع

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ man -k "list directory"
dir (1)              - list directory contents
ls (1)               - list directory contents
vdir (1)             - list directory contents
~~~

### نقرا الناتج

| الحتة | معناها |
|---|---|
| [[ls]] | اسم الأمر اللي هتكتبه في الترمنال |
| [[(1)]] | رقم القسم في الدليل: 1 = أوامر عادية |
| [[- list directory contents]] | الوصف المختصر، وهو اللي [[man -k]] بيدوّر فيه |

**[[man -k]] بيدوّر في الأوصاف مش في الأسامي.** عشان كده هو نقطة البداية لما متكونش عارف الاسم.

> [[apropos]] نفس الأمر بالظبط. [[man -k ls]] و [[apropos ls]] بيدّوا نفس الناتج.

### ولاقينا تلاتة بنفس الوصف

[[dir]] و [[ls]] و [[vdir]] فعلًا تلات نسخ من نفس البرنامج بإعدادات عرض مختلفة. ومعرفة دي مجانية — إحنا كنا بندوّر على واحد ولقينا التلاتة.

---

## ٢. [[whatis]]: سطر واحد بدل صفحة

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ whatis ls printf
ls (1)               - list directory contents
printf (1)           - format and print data
printf (3)           - formatted output conversion
~~~

| | [[man -k]] | [[whatis]] |
|---|---|---|
| بيدوّر في | الأوصاف | **الأسامي** بالظبط |
| بتستخدمه لما | متعرفش الاسم | تعرف الاسم وعايز تفكّر |

### و [[printf]] طلع مرتين!

~~~text
printf (1)  ← أمر تكتبه في الترمنال
printf (3)  ← دالة في لغة C
~~~

الأرقام دي **أقسام الدليل**، وهي موضوع الدرس التالت في القسم ده.

---

## ٣. [[man ls]]: الصفحة الكاملة

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man ls | head -12
LS(1)                            User Commands                           LS(1)

NAME
       ls - list directory contents

SYNOPSIS
       ls [OPTION]... [FILE]...

DESCRIPTION
       List  information  about  the FILEs (the current directory by default).
       Sort entries alphabetically if none of -cftuvSUX nor --sort  is  speci‐
       fied.
~~~

### أقسام الصفحة

| القسم | فيه إيه |
|---|---|
| [[NAME]] | الاسم والوصف في سطر |
| [[SYNOPSIS]] | **شكل الاستخدام** — أهم سطر في الصفحة |
| [[DESCRIPTION]] | الشرح وكل الـ options |
| [[EXAMPLES]] | أمثلة (مش موجود في كل صفحة) |
| [[SEE ALSO]] | أوامر ليها علاقة |
| [[EXIT STATUS]] | معاني أكواد الخروج |

### التنقل جوه الصفحة

الصفحة بتتفتح في [[less]]، يعني:

| الزرار | بيعمل إيه |
|---|---|
| [[/كلمة]] | دوّر عن الكلمة من مكانك لتحت، واضغط Enter |
| [[n]] / [[N]] | النتيجة اللي بعدها / اللي قبلها |
| [[g]] / [[G]] | أول / آخر الصفحة |
| مسافة | صفحة لقدام |
| [[q]] | اقفل الصفحة وارجع للترمنال |

**متقراش الصفحة من أولها.** دوّر على اللي محتاجه بـ [[/]].

---

## ٤. [[ls --help]]: النسخة المختصرة

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ ls --help | head
Usage: ls [OPTION]... [FILE]...
List information about the FILEs (the current directory by default).
Sort entries alphabetically if none of -cftuvSUX nor --sort is specified.

Mandatory arguments to long options are mandatory for short options too.
  -a, --all                  do not ignore entries starting with .
  -A, --almost-all           do not list implied . and ..
      --author               with -l, print the author of each file
  -b, --escape               print C-style escapes for nongraphic characters
      --block-size=SIZE      with -l, scale sizes by SIZE when printing them;
~~~

| | [[man]] | [[--help]] |
|---|---|---|
| الطول | صفحات | شاشة أو اتنين |
| بيفتح في | [[less]] | بيتطبع على طول |
| ينفع تعمله pipe | صعب | [[\| grep]] سهل |
| موجود على | لينكس وماك وWSL | لينكس و Git Bash؛ **ناقص في أوامر الماك** |

### الحيلة العملية

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ ls --help | grep -- "-t"
      --file-type            likewise, except do not append '*'
      --full-time            like -l --time-style=full-iso
      --dereference-command-line-symlink-to-dir
                             file-type (--file-type), classify (-F)
                             time (-t), version (-v), extension (-X), width
      --time=WORD            select which timestamp used to display or sort;
      --time-style=TIME_STYLE
  -t                         sort by time, newest first; see --time
  -T, --tabsize=COLS         assume tab stops at each COLS instead of 8
~~~

[[--]] قبل [[-t]] معناها «اللي بعدي ده نص مش option»، عشان [[grep]] ميفهمش [[-t]] على إنها flag بتاعته.

---

## ٥. [[echo $?]]: نجح ولا لأ

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ ls /nope 2>/dev/null; echo $?
2
$ ls /tmp >/dev/null; echo $?
0
~~~

| الحتة | معناها |
|---|---|
| [[ls /nope]] | اعرض فولدر مش موجود، فالأمر هيفشل عن قصد |
| [[2>/dev/null]] | ارمي رسالة الخطأ (المجرى رقم 2) |
| [[;]] | شغّل اللي بعدها بعد ما اللي قبلها يخلص، نجح أو فشل |
| [[echo $?]] | اطبع كود خروج آخر أمر |

النتيجة [[2]] مش [[0]]، يعني **فشل** — برغم إن الشاشة مفيهاش أي رسالة لأننا رمينا الخطأ.

### جدول الأكواد

| الكود | معناه |
|---|---|
| [[0]] | نجح، وده الكود الوحيد اللي معناه نجاح |
| [[1]] | فشل عام من غير تفاصيل، والأمر بيقول السبب في رسالته |
| [[2]] | استخدام غلط أو ملف مش موجود |
| [[126]] | موجود بس مش قابل للتنفيذ |
| [[127]] | الأمر مش موجود |
| [[130]] | وقفته بـ Ctrl+C (128 + رقم إشارة INT اللي هو 2) |

> [[$?]] بيتغير بعد **كل** أمر، حتى [[echo]]. فاقراه في السطر اللي بعد الأمر على طول.

---

## ٦. والأوامر اللي ملهاش [[man]]

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ man cd
No manual entry for cd
$ help cd | head -3
cd: cd [-L|[-P [-e]] [-@]] [dir]
    Change the shell working directory.
~~~

مش عطل. [[cd]] **مش برنامج**، دي حاجة جوه bash نفسه، وشرحها في [[help cd]] (تاني أمر فوق).

تفاصيل ده في درس «help و type -a» في نفس القسم.

---

## ٧. على ويندوز

جرّبنا الأدوات دي في Git Bash على ويندوز 11:

~~~text اتشغّل فعلًا (Git Bash على ويندوز 11)
$ for c in man apropos whatis help type compgen; do printf "%-9s : " "$c"; if type -t "$c" >/dev/null; then echo موجود; else echo "مش موجود"; fi; done
man       : مش موجود
apropos   : مش موجود
whatis    : مش موجود
help      : موجود
type      : موجود
compgen   : موجود
~~~

**السبب:** [[man]] و [[apropos]] برامج منفصلة محتاجة صفحات دليل متسطبة، و Git Bash مجموعة أدوات صغيرة مش توزيعة كاملة. أما [[help]] و [[type]] و [[compgen]] فدول **جوه bash نفسه**، فموجودين في أي مكان فيه bash.

| عايز man على ويندوز؟ | |
|---|---|
| WSL | [[wsl man ls]] |
| Docker | [[docker run --rm ubuntu:24.04 ...]] |
| أونلاين | صفحات man على الويب |

---

## الدورة في جدول

| الخطوة | السؤال | الأمر |
|---|---|---|
| ١ | فيه أمر بيعمل كذا؟ | [[man -k "كلمة"]] |
| ٢ | بيعمل إيه بالظبط؟ | [[whatis اسم]] |
| ٣ | بياخد إيه؟ | [[man اسم]] ثم [[/SYNOPSIS]] |
| ٤ | هيعمل إيه؟ | جرّب في فولدر تجربة |
| ٥ | نجح؟ | [[echo $?]] |

---

## الخلاصة

- الدليل كله على جهازك وبيتكلم عن **نسختك انت**، مش نسخة في بوست قديم.
- [[man -k]] بيدوّر في الأوصاف (لما متعرفش الاسم)، و [[whatis]] في الأسامي.
- أهم سطر في أي صفحة man هو [[SYNOPSIS]]. ادخل عليه بـ [[/SYNOPSIS]].
- [[--help]] أسرع وينفع تعمله [[| grep]]؛ [[man]] أشمل.
- [[echo $?]] بعد الأمر على طول: [[0]] نجح.
- [[No manual entry]] لأمر زي [[cd]] معناها إنه builtin، وشرحه في [[help]].
- Git Bash مفيهوش [[man]]؛ [[help]] و [[type]] و [[compgen]] شغالين لأنهم جوه bash.`,
          lines: [
            R`[[man -k]] (زي [[apropos]]) بيدوّر في **الوصف المختصر** لكل صفحات man المتسطبة، مش في الأسامي، وبيطبع كل أمر وصفه فيه الكلام ده. ده أول أمر لما تعرف المهمة ومتعرفش اسم الأمر. والتنصيص عشان الكلمتين يتدوّر عليهم كجملة واحدة.`,
            R`[[whatis]] بياخد أسامي أوامر انت عارفها وبيطبع لكل واحد سطر الوصف بتاعه بس، أسرع من فتح الصفحة كلها. ومع [[printf]] بيطلّع سطرين، لأن فيه صفحة في القسم ١ (الأمر) وصفحة في القسم ٣ (دالة C).`,
            R`[[man ls]] بيفتح الصفحة الكاملة جوه [[less]]. وانت جواها اكتب [[/SYNOPSIS]] واضغط Enter عشان تنط لسطر الاستخدام، و [[q]] للخروج. هي المرجع الكامل لكل option.`,
            R`[[--help]] بيطبع مساعدة مختصرة على الشاشة على طول من غير [[less]]، فينفع تبعتها بـ [[|]] لأمر تاني. و [[head]] بياخد أول ١٠ سطور بس، فتشوف سطر الاستخدام من غير ما المساعدة كلها تغرق الشاشة.`,
            R`[[ls /nope]] بيفشل عن قصد لأن الفولدر مش موجود، و [[2>/dev/null]] بيرمي رسالة الخطأ (المجرى رقم 2) فالشاشة تفضل فاضية. و [[;]] بتشغّل [[echo $?]] بعده في كل الأحوال، و [[$?]] فيه كود خروج آخر أمر: [[2]] هنا، يعني فشل حتى من غير رسالة.`
          ],
          ref: [
            { t: R`apropos(1) (man -k)`, url: "https://man7.org/linux/man-pages/man1/apropos.1.html" },
            { t: R`whatis(1)`, url: "https://man7.org/linux/man-pages/man1/whatis.1.html" },
            { t: R`man(1): البحث جوه الصفحة والـ exit status`, url: "https://man7.org/linux/man-pages/man1/man.1.html" },
            { t: R`split(1)`, url: "https://man7.org/linux/man-pages/man1/split.1.html" },
          ],
          pre: [
            "bash/ls",
            "bash/find",
            "bash/sort و uniq",
          ],
        },

        {
          cmd: "أقسام man",
          title: "ليه printf موجود مرتين، و man 5 crontab",
          desc: R`الدليل في لينكس مقسوم لـ **أقسام مرقّمة**، وكل قسم لنوع مختلف من الصفحات. وعشان كده ممكن تلاقي نفس الاسم أكتر من مرة.

[[printf (1)]] الأمر اللي بتكتبه في الترمنال. [[printf (3)]] دالة في لغة C. اسم واحد، حاجتين مختلفتين تمامًا.

**الأقسام المهمة:**
[[1]] الأوامر اللي أي يوزر بيشغّلها ([[ls]] و [[grep]]).
[[2]] نداءات النظام (system calls) — دي للمبرمجين ([[open]] و [[read]]).
[[3]] دوال المكتبات ([[printf]] و [[malloc]]).
[[5]] **صيغ الملفات** — ودي أهم قسم بيتنسى: [[man 5 crontab]] بيشرح شكل ملف الكرون، و [[man 5 passwd]] بيشرح شكل [[/etc/passwd]].
[[7]] مفاهيم عامة ([[man 7 signal]] و [[man 7 regex]]).
[[8]] أوامر إدارة النظام ([[mount]] و [[useradd]]).

[[man 3 printf]] بتفتح القسم ده بالتحديد. و [[man -a printf]] بتعرضلك كل الأقسام واحدة ورا التانية. و [[man -aw printf]] بتطبع **مسارات** الصفحات من غير ما تفتحها.

ومن غير رقم، [[man]] بيفتح **أقل رقم** موجود. عشان كده [[man printf]] بيفتح الأمر مش الدالة.

**الفخ الشائع:** [[man crontab]] بيفتح صفحة **الأمر** (إزاي تشغّله)، واللي انت محتاجه غالبًا [[man 5 crontab]] (شكل الملف وسطوره).`,
          example: R`whatis printf
man -aw printf
man 1 printf
man 3 printf
man 5 crontab`,
          mac: ["both", "نفس الأقسام على الماك، وكمان [[man -a]] و [[man -aw]]. بس [[man 5 crontab]] على الماك بيشرح نسخة BSD من الـ crontab."],
          try: R`اعرف كام قسم فيه صفحة اسمها [[passwd]] بـ [[whatis passwd]]، وافتح صفحة **صيغة الملف** بتاعتها (القسم 5) واقرا أول خمس سطور.`,
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** شغّل [[whatis passwd]] و [[man -aw passwd]]، وافتح القسم اللي بيشرح صيغة الملف بـ [[man 5 passwd]].`, done: R`[[whatis]] طلّع [[passwd (1) - change user password]] و [[passwd (5) - the password file]]، و [[man -aw]] طلّع مسارين، واحد في [[man1]] وواحد في [[man5]]. وصفحة القسم 5 بتشرح الحقول السبعة اللي بين النقطتين.`, sol: R`~~~bash
whatis passwd; man -aw passwd
man 5 passwd | grep -E "^ +•"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ whatis passwd; man -aw passwd
passwd (1)           - change user password
passwd (5)           - the password file
/usr/share/man/man1/passwd.1.gz
/usr/share/man/man5/passwd.5.gz
$ man 5 passwd | grep -E "^ +•"
       •   login name
       •   optional encrypted password
       •   numerical user ID
       •   numerical group ID
       •   user name or comment field
       •   user home directory
       •   optional user command interpreter
~~~

**ليه كده:**
- نفس الاسم ليه صفحتين: [[passwd (1)]] الأمر اللي بيغيّر الباسورد، و [[passwd (5)]] صيغة الملف [[/etc/passwd]]. الرقم بين القوسين هو القسم.
- [[man -aw]]: [[-a]] كل الصفحات مش أول واحدة بس، و [[-w]] المسار بدل ما يفتحها. المسارين في [[man1]] و [[man5]].
- [[man 5 passwd]] فيها لستة بالحقول السبعة بالترتيب، و [[grep]] على علامة [[•]] بيطلّعها.

**الغلطة الشائعة:** تكتب [[man passwd]] وانت عايز صيغة الملف. من غير رقم، [[man]] بيفتح أول قسم فيه الاسم، وده القسم 1 (الأمر). حدد الرقم.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** من [[man 5 passwd]] اعرف رقم الحقل اللي فيه الـ UID، واطبع اليوزرز الحقيقيين بس (UID من 1000 وفوق) بـ [[awk -F:]].`, done: R`[[awk -F: '$3>=1000 {print $1, $3}' /etc/passwd]] على ubuntu:24.04 طبع [[ubuntu 1000]] و [[nobody 65534]]. وبعد ما تزوّد [[&& $3<65534]] بيفضل [[ubuntu]] بس، لأن [[nobody]] مش يوزر حقيقي رغم إن رقمه كبير.`, sol: R`~~~bash
man 5 passwd | grep -n -i "numerical user id"
awk -F: '$3>=1000 {print $1, $3}' /etc/passwd
awk -F: '$3>=1000 && $3<65534 {print $1, $3}' /etc/passwd
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، يوزر root)
$ man 5 passwd | grep -n -i "numerical user id"
14:       •   numerical user ID
$ awk -F: '$3>=1000 {print $1, $3}' /etc/passwd; echo ---; awk -F: '$3>=1000 && $3<65534 {print $1, $3}' /etc/passwd
nobody 65534
ubuntu 1000
---
ubuntu 1000
~~~

**ليه كده:**
- الـ UID هو الحقل التالت في اللستة (اسم، باسورد، UID، GID...)، فـ [[$3]] في [[awk]].
- [[-F:]] بيقسم السطر على [[:]].
- [[nobody]] رقمه 65534، وده يوزر النظام اللي «ملوش صلاحيات»، مش شخص. [[&& $3<65534]] شاله، وفضل [[ubuntu]] بس (اليوزر اللي الصورة جاية بيه).

**الغلطة الشائعة:** تعتبر كل UID من 1000 وفوق «يوزر حقيقي». [[nobody]] بيعدّي الشرط. ورقم البداية (1000) جاي من [[/etc/login.defs]] ([[UID_MIN]]) وممكن يختلف على توزيعات تانية (حسب man login.defs، متجرّبش هنا).` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** على ubuntu:24.04 من غير ما تسطّب حاجة، توقّع [[man 3 printf]] هيعمل إيه، وبعدين جرّب [[man -w 3 printf; echo $?]].`, done: R`طبع [[No manual entry for printf in section 3]] والكود 16: صفحات القسم 3 (دوال C) بتيجي مع [[manpages-dev]] ومش متسطّبة. بعد [[apt install manpages-dev]] نفس الأمر بيفتح [[printf]] بتاعة C.`, sol: R`~~~bash
man -w 3 printf; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ man -w 3 printf; echo "exit=$?"
No manual entry for printf in section 3
exit=16
~~~

وبعد [[apt-get install manpages-dev]] في نفس الكونتينر (في آخر المعمل):

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ apt-get -qq update && apt-get -qq install -y manpages-dev > /dev/null 2>&1; man -w 3 printf; echo "exit=$?"; whatis printf
/usr/share/man/man3/printf.3.gz
exit=0
printf (1)           - format and print data
printf (3)           - formatted output conversion
~~~

**ليه كده:**
- القسم 3 دوال المكتبات (هنا [[printf]] بتاعة C). صفحاته مش جزء من النظام الأساسي، بتيجي مع [[manpages-dev]].
- [[man]] من غير صفحة بيطبع [[No manual entry for printf in section 3]] ويخرج بـ 16. الرقم ده من [[man]] نفسه.
- بعد التسطيب [[man -w]] طلّع المسار في [[man3]] بـ 0، و [[whatis]] بقى بيعرض الاتنين.

**الغلطة الشائعة:** تفتكر إن «مفيش صفحة» معناها «الحاجة مش موجودة». [[printf]] بتاعة C موجودة في كل نظام؛ الوثيقة بس مش متسطّبة. لو بتدوّر على دالة في C، سطّب [[manpages-dev]] الأول.` },
            { lvl: 'تحدي', t: R`**ابني:** اكتب دالة [[mansec]] بتاخد اسم وتطبع أرقام الأقسام اللي ليه صفحة فيها، كل رقم في سطر، من [[man -aw]] و [[sed]]. وخلّيها ترجّع كود غير صفر لو الاسم مالوش صفحة.`, done: R`[[mansec passwd]] بيطبع [[1]] وتحته [[5]]، و [[mansec nope]] بيطبع [[No manual entry for nope]] على stderr و [[echo $?]] بيطبع 16 (ده كود [[man]] لما مفيش صفحة).`, sol: R`~~~bash
mansec() { local out; out=$(man -aw "$1") || return; printf '%s\n' "$out" | sed -E 's|.*/man([0-9]+)[^/]*/.*|\1|' | sort -un; }
mansec passwd; echo "exit=$?"; mansec printf; mansec nope; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root؛ قبل manpages-dev)
$ declare -f mansec
mansec () 
{ 
    local out;
    out=$(man -aw "$1") || return;
    printf '%s\n' "$out" | sed -E 's|.*/man([0-9]+)[^/]*/.*|\1|' | sort -un
}
$ mansec passwd; echo "exit=$?"; mansec printf; mansec nope; echo "exit=$?"
1
5
exit=0
1
No manual entry for nope
exit=16
~~~

**ليه كده:**
- **[[out=$(man -aw "$1") || return]]:** لو [[man]] فشل، [[return]] من غير رقم بيرجّع كود آخر أمر، يعني 16 بتاع [[man]]. رسالته وصلت stderr لوحدها لأن [[$( )]] بياخد stdout بس.
- **ليه مش pipe على طول:** [[man -aw "$1" | sed ...]] كان هيرجّع كود [[sed]] (0) حتى لو [[man]] فشل.
- **[[sed -E 's|.*/man([0-9]+)[^/]*/.*|\1|']]:** من [[/usr/share/man/man5/passwd.5.gz]] بياخد الرقم اللي بعد [[man]]. و [[[^/]*]] بعده عشان فولدرات زي [[man1ssl]] لو موجودة.
- **[[sort -un]]:** كل رقم مرة واحدة، مترتب كأرقام.

**الغلطة الشائعة:** تكتب [[local out=$(man -aw "$1") || return]] في سطر واحد. [[local]] نفسه أمر بيرجّع 0، فالـ [[||]] عمره ما هيشتغل. عشان كده [[local out]] لوحده الأول (ده سلوك موثّق في [[help local]]، ونفس الحكاية بتحصل مع [[export]]).` },
            { lvl: 'تحدي', t: R`**اشرحها:** اكتب جدول صغير بـ ٣ أقسام بتستخدمها كل يوم (1 و 5 و 8): رقم القسم ومعناه وأمر حقيقي لقيته فيه بـ [[whatis]].`, done: R`الجدول فيه [[ls (1) - list directory contents]] للأوامر العادية، و [[passwd (5) - the password file]] لصيغ الملفات، و [[useradd (8) - create a new user or update default new user information]] لأوامر الأدمن (زي اللي محتاجة sudo). وتقدر تقول ليه [[whatis crontab]] طلّع [[nothing appropriate.]] على صورة Docker الخام: [[cron]] مش متسطّب.`, sol: R`~~~bash
whatis ls passwd useradd crontab; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ whatis ls passwd useradd crontab; echo "exit=$?"
crontab: nothing appropriate.
ls (1)               - list directory contents
passwd (1)           - change user password
passwd (5)           - the password file
useradd (8)          - create a new user or update default new user information
exit=0
~~~

| القسم | معناه | مثال من [[whatis]] |
|---|---|---|
| 1 | أوامر اليوزر العادية | [[ls (1) - list directory contents]] |
| 5 | صيغ الملفات والإعدادات | [[passwd (5) - the password file]] |
| 8 | أوامر الأدمن (غالبًا محتاجة [[sudo]]) | [[useradd (8) - create a new user or update default new user information]] |

**ليه كده:**
- [[whatis]] بياخد أكتر من اسم، وبيطبع كل الأقسام لكل اسم ([[passwd]] طلعت مرتين).
- [[crontab: nothing appropriate.]]: [[cron]] مش متسطّب في الصورة الخام، فمفيش صفحته. الكود لسه 0 لأن باقي الأسماء اتلقت.

**الغلطة الشائعة:** تفتكر إن [[nothing appropriate]] معناها إن الأمر مش موجود في Linux. ممكن يبقى مش متسطّب، أو صفحته مش متسطّبة. [[command -v crontab]] بيقولك الأمر نفسه موجود ولا لأ.` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04)
root@lab:/# whatis printf
printf (1)           - format and print data
printf (3)           - formatted output conversion

root@lab:/# man -aw printf
/usr/share/man/man1/printf.1.gz
/usr/share/man/man3/printf.3.gz
~~~

[[man 1 printf]] بيبدأ كده:

~~~text
PRINTF(1)                        User Commands                       PRINTF(1)

NAME
       printf - format and print data

SYNOPSIS
       printf FORMAT [ARGUMENT]...
       printf OPTION
~~~

و [[man 3 printf]] حاجة تانية خالص:

~~~text
printf(3)                  Library Functions Manual                  printf(3)

NAME
       printf, fprintf, dprintf, sprintf, snprintf, vprintf, ... - formatted
       output conversion

LIBRARY
       Standard C library (libc, -lc)

SYNOPSIS
       #include <stdio.h>

       int printf(const char *restrict format, ...);
~~~

**نفس الاسم، وصفحتين مالهمش علاقة ببعض.** الأولى أمر ترمنال، والتانية دالة C بتحتاج [[#include]].

أما [[passwd]] فبيطلع في قسمين: [[passwd (1)]] الأمر اللي بيغيّر الباسورد، و [[passwd (5)]] شكل ملف [[/etc/passwd]].`,
          deep: {
            why: R`لو مش عارف الأقسام، هتدوّر على شكل ملف إعدادات وتلاقي صفحة الأمر وتقول «الدليل مفيهوش اللي أنا عايزه». هو فيه، بس في قسم تاني.

والقسم 5 بالذات هو الكنز: كل ملف إعدادات في لينكس تقريبًا ليه صفحة بتشرح كل سطر فيه.`,
            how: R`**الأقسام التمانية:**

| القسم | لمين | أمثلة |
|---|---|---|
| 1 | أوامر المستخدم | [[ls]] و [[grep]] و [[tar]] |
| 2 | نداءات النظام | [[open]] و [[fork]] و [[stat]] |
| 3 | دوال المكتبات | [[printf]] و [[malloc]] |
| 4 | ملفات الأجهزة | [[man 4 random]] |
| 5 | **صيغ الملفات** | [[crontab]] و [[passwd]] و [[fstab]] و [[sshd_config]] |
| 6 | الألعاب | — |
| 7 | مفاهيم | [[man 7 signal]] و [[man 7 regex]] و [[man 7 hier]] |
| 8 | إدارة النظام | [[mount]] و [[useradd]] و [[iptables]] |

**الأوامر:**

| الأمر | بيعمل إيه |
|---|---|
| [[man printf]] | أقل قسم موجود |
| [[man 3 printf]] | القسم ده بالتحديد |
| [[man -a printf]] | كل الأقسام واحدة ورا التانية |
| [[man -aw printf]] | مسارات الملفات بس |
| [[whatis printf]] | سطر لكل قسم |
| [[man -k "^printf$"]] | بحث بـ regex |

**صفحات القسم 5 اللي تستاهل تعرفها:**

| الصفحة | بتشرح |
|---|---|
| [[man 5 crontab]] | الخمس حقول في سطر الكرون |
| [[man 5 passwd]] | الحقول السبعة في كل سطر من [[/etc/passwd]] |
| [[man 5 fstab]] | الأقراص اللي بتتركّب لوحدها مع الإقلاع وخياراتها |
| [[man 5 hosts]] | شكل ملف [[/etc/hosts]] اللي بيربط أسامي بعناوين IP |
| [[man 5 sshd_config]] | **كل** إعداد في SSH |
| [[man 5 proc]] | كل ملف في [[/proc]] بيقول إيه عن الجهاز والعمليات |

**و [[man 7 hier]]** بيشرح شجرة فولدرات لينكس كلها: [[/usr]] و [[/var]] و [[/etc]] وكل واحد فيهم لإيه.

**لو مش لاقي صفحة:** [[man -k]] بيحتاج فهرس اسمه whatis database. لو [[man -k]] بيقول [[nothing appropriate]] والصفحات موجودة، شغّل [[sudo mandb]] (أو على الماك [[sudo /usr/libexec/makewhatis]]).`,
            when: "لما تدوّر على شكل ملف إعدادات، أو لما [[man اسم]] يفتحلك حاجة مش اللي قصدها.",
            mistakes: R`[[man crontab]] لما تكون عايز شكل الملف. ده بيفتح صفحة الأمر؛ انت عايز [[man 5 crontab]].

وتفتكر إن [[man printf]] هو الدالة لما تكون بتكتب C. ده الأمر؛ الدالة [[man 3 printf]].

وتنسى [[sudo mandb]] بعد ما تسطّب صفحات جديدة، فـ [[man -k]] مبيلاقيش.`
          },
          teach: R`## الفكرة

الدليل مش قايمة واحدة، ده **تمن أقسام مرقّمة**. ونفس الاسم ممكن يبقى في أكتر من قسم ويعني حاجة مختلفة في كل واحد.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]] بعد تسطيب صفحات الدليل.

---

## ١. الدليل على إن الأقسام حقيقية

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ whatis printf
printf (1)           - format and print data
printf (3)           - formatted output conversion
~~~

**اسم واحد، صفحتين.** الرقم بين القوسين هو القسم.

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ man -aw printf
/usr/share/man/man1/printf.1.gz
/usr/share/man/man3/printf.3.gz
~~~

| الحتة | معناها |
|---|---|
| [[-a]] | كل الأقسام مش أول واحد |
| [[-w]] | اطبع **المسار** بدل ما تفتح |
| [[man1]] / [[man3]] | فولدر لكل قسم |
| [[.gz]] | الصفحات مضغوطة على القرص |

فعلًا ملفين منفصلين على القرص.

---

## ٢. [[man 1 printf]]: الأمر

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man 1 printf | head -10
PRINTF(1)                        User Commands                       PRINTF(1)

NAME
       printf - format and print data

SYNOPSIS
       printf FORMAT [ARGUMENT]...
       printf OPTION

DESCRIPTION
~~~

- [[User Commands]] في الترويسة: ده قسم ١.
- الـ SYNOPSIS شكل أمر ترمنال: [[printf FORMAT [ARGUMENT]...]].

---

## ٣. [[man 3 printf]]: الدالة

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man 3 printf | head -14
printf(3)                  Library Functions Manual                  printf(3)

NAME
       printf,  fprintf,  dprintf,  sprintf,  snprintf, vprintf, vfprintf, vd‐
       printf, vsprintf, vsnprintf - formatted output conversion

LIBRARY
       Standard C library (libc, -lc)

SYNOPSIS
       #include <stdio.h>

       int printf(const char *restrict format, ...);
       int fprintf(FILE *restrict stream,
~~~

### قارن الاتنين

| | [[printf (1)]] | [[printf (3)]] |
|---|---|---|
| الترويسة | [[User Commands]] | [[Library Functions Manual]] |
| ده إيه | برنامج في [[/usr/bin]] | دالة في مكتبة C |
| الـ SYNOPSIS | [[printf FORMAT ...]] | [[int printf(const char *...)]] |
| بتستخدمه في | الترمنال والسكربتات | كود C |

**صفحتين مالهمش علاقة ببعض خالص.** ولو كنت بتدوّر على الأولى وفتحت التانية، هتفتكر إن الدليل غلط.

> و [[man printf]] من غير رقم بيفتح **أقل** قسم موجود، يعني [[1]].

---

## ٤. القسم ٥: الكنز المنسي

أغلب الناس بتعرف إن الأوامر ليها صفحات. اللي مش معروف إن **ملفات الإعدادات ليها صفحات كمان**، وهي في القسم ٥.

~~~bash
man 5 crontab
~~~

دي بتشرح **شكل السطر** في ملف الكرون: الخمس حقول، ومعنى [[*]] و [[*/5]] و [[1-5]]، والمختصرات زي [[@daily]].

بينما:

~~~bash
man 1 crontab
~~~

دي بتشرح **الأمر** [[crontab]]: [[-e]] للتحرير و [[-l]] للعرض و [[-r]] للمسح.

### الفرق في جملة

~~~text
man 1 crontab  →  إزاي تفتح الملف
man 5 crontab  →  إيه اللي تكتبه جواه
~~~

**وانت غالبًا محتاج التانية.**

### صفحات قسم ٥ اللي تستاهل

| الصفحة | بتشرح |
|---|---|
| [[man 5 crontab]] | الخمس حقول في سطر الكرون (دقيقة ساعة يوم شهر يوم الأسبوع) |
| [[man 5 passwd]] | الحقول السبعة في كل سطر من [[/etc/passwd]] |
| [[man 5 fstab]] | الأقراص اللي بتتركّب لوحدها مع الإقلاع وخياراتها |
| [[man 5 hosts]] | شكل ملف [[/etc/hosts]] اللي بيربط أسامي بعناوين IP |
| [[man 5 sshd_config]] | كل إعداد في SSH |
| [[man 5 proc]] | كل ملف في [[/proc]] بيقول إيه عن الجهاز والعمليات |

---

## ٥. خريطة الأقسام

~~~text
1  أوامر المستخدم        ls, grep, tar          ← اللي بتكتبه كل يوم
2  نداءات النظام         open, fork, stat       ← للمبرمجين
3  دوال المكتبات         printf, malloc         ← للمبرمجين
4  ملفات الأجهزة         random, tty
5  صيغ الملفات           crontab, passwd, fstab ← ملفات الإعدادات
6  الألعاب
7  مفاهيم                signal, regex, hier    ← شروحات عامة
8  إدارة النظام          mount, useradd         ← محتاجة sudo غالبًا
~~~

**و [[man 7 hier]]** تستاهل تقراها مرة: بتشرح شجرة فولدرات لينكس كلها وليه [[/usr]] غير [[/var]] غير [[/opt]].

---

## ٦. لما [[man -k]] ميلاقيش

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، والفهرس ممسوح بـ rm -rf /var/cache/man/*)
$ man -k directory
directory: nothing appropriate.
$ mandb -q
$ man -k directory | head -3
alphasort (3)        - scan a directory for matching entries
basename (1)         - strip directory and suffix from filenames
chdir (2)            - change working directory
~~~

[[man -k]] مش بيدوّر في الملفات، بيدوّر في **فهرس** اسمه whatis database. ولو الفهرس مش مبني:

~~~bash
sudo mandb
~~~

وعلى الماك:

~~~bash
sudo /usr/libexec/makewhatis
~~~

بعدها [[man -k]] بيشتغل. (ده حصل معانا فعلًا في Docker: الصفحات اتسطبت و [[man -k]] فضل فاضي لحد ما شغّلنا [[mandb]].)

---

## الخلاصة

- الدليل **تمن أقسام**، والرقم بين القوسين في [[whatis]] هو القسم.
- [[man اسم]] بيفتح أقل قسم؛ [[man 3 اسم]] بيفتح اللي انت عايزه.
- [[man -aw اسم]] بيوريك كل الصفحات الموجودة بالمسار.
- **القسم 5 لصيغ الملفات**: [[man 5 crontab]] مش [[man crontab]].
- القسم 1 للأوامر، 3 لدوال C، 8 لإدارة النظام، 7 للمفاهيم.
- [[man 7 hier]] بتشرح شجرة الفولدرات كلها.
- [[man -k]] محتاج فهرس؛ [[sudo mandb]] بيبنيه.`,
          lines: [
            R`[[whatis]] بيطبع سطر لكل قسم فيه صفحة بالاسم ده، والرقم بين القوسين هو القسم. مع [[printf]] بيطلع [[printf (1)]] و [[printf (3)]]، فتعرف إن الاسم ده بيشاور على حاجتين مختلفتين قبل ما تفتح الغلط.`,
            R`[[-a]] معناها «كل الأقسام مش أول واحد بس»، و [[-w]] معناها «اطبع مسار ملف الصفحة بدل ما تفتحها». فبيطلع مسار لكل صفحة زي [[/usr/share/man/man1/printf.1.gz]]، والفولدر [[man1]] أو [[man3]] بيقولك القسم.`,
            R`رقم القسم قبل الاسم بيفتح الصفحة دي بالذات. القسم ١ = أوامر المستخدم، يعني [[printf]] اللي بتكتبه في الترمنال والسكربتات. من غير رقم، [[man]] بيفتح أقل قسم موجود، وده هنا ١ برضه.`,
            R`القسم ٣ = دوال المكتبات، فدي [[printf]] بتاعة لغة C، حاجة تانية خالص بنفس الاسم. مفيدة لو بتكتب C، بس لو فتحتها وانت عايز الأمر هتتلخبط من [[int printf(const char *format, ...)]]. ولو مش موجودة عندك، محتاج باكدج [[manpages-dev]] على أوبونتو.`,
            R`القسم ٥ = صيغ الملفات: الصفحة دي بتشرح **شكل** سطر الكرون (الخمس حقول وبعدين الأمر)، مش أمر [[crontab]] نفسه اللي بيفتح الملف. [[man crontab]] من غير رقم كان هيفتح القسم ١ (الأمر) ومكنتش هتلاقي شرح الحقول.`
          ],
          ref: [
            { t: R`man-pages(7): أقسام الدليل`, url: "https://man7.org/linux/man-pages/man7/man-pages.7.html" },
            { t: R`man(1): -a و -w و رقم القسم`, url: "https://man7.org/linux/man-pages/man1/man.1.html" },
            { t: R`passwd(5)`, url: "https://man7.org/linux/man-pages/man5/passwd.5.html" },
          ],
          pre: [
            "bash/الطريقة: من مهمة لأمر",
            "bash/awk",
            "bash/cut",
          ],
        },

        {
          cmd: "SYNOPSIS: اقرا سطر الاستخدام",
          title: "الأقواس والنقط التلاتة معناها إيه",
          desc: R`سطر الـ [[SYNOPSIS]] في أي صفحة man بيلخّص الأمر كله. وفيه أربع علامات بس:

[[[ ]]] **اختياري**. [[ls [OPTION]... [FILE]...]] يعني الاتنين ممكن تسيبهم.
[[...]] **ممكن يتكرر**. [[[FILE]...]] يعني ملف أو أكتر.
[[|]] **أو**. في [[help cd]] هتلاقي [[-L]] أو [[-P]] مكتوبين بالعلامة دي: يعني واحد منهم، مش الاتنين.
**الكلام من غير أقواس = إجباري**. [[printf FORMAT [ARGUMENT]...]] يعني [[FORMAT]] لازم.

والحروف الكبيرة ([[FILE]] و [[MODE]]) معناها «حط قيمتك هنا»، مش إنك تكتبها حرفيًا.

**وأكتر من سطر = أكتر من طريقة استعمال**، بالظبط زي parameter sets في PowerShell:

[[cp [OPTION]... SOURCE DEST]]
[[cp [OPTION]... SOURCE... DIRECTORY]]
[[cp [OPTION]... -t DIRECTORY SOURCE...]]

تلات أشكال، وانت تختار واحد. والتاني بيوضّح إن [[cp a.txt b.txt dir/]] شغالة.

وفيه شكل مركّب: [[chmod [OPTION]... MODE[,MODE]... FILE...]] — الأقواس **جوه** الكلمة معناها «ممكن تضيف فاصلة وMODE تاني».

> ونفس اللغة دي بتتكتب في [[--help]] بس بكلمة [[Usage:]] في الأول.`,
          example: R`man cp
man chmod
ls --help | head -1
printf --help | head -3`,
          mac: ["both", "نفس اللغة على الماك، بس صفحات BSD أقصر وأحيانًا بتستخدم حروف صغيرة للقيم ([[file]] بدل [[FILE]])."],
          try: R`افتح [[man tar]] واقرا الـ SYNOPSIS: كام شكل مختلف فيه؟ وبعدين [[man mkdir]] واعرف إيه الإجباري فيه.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اقرا الـ SYNOPSIS في [[man mv]]، وقبل ما تجرّب قول [[mv]] لوحده هيعمل إيه، وبعدين شغّله.`, done: R`[[mv]] لوحده طبع [[mv: missing file operand]] وتحته [[Try 'mv --help' for more information.]] و [[echo $?]] طبع 1، لأن [[SOURCE]] و [[DEST]] مكتوبين من غير أقواس، يعني إجباريين.`, sol: R`~~~bash
man mv | sed -n '/^SYNOPSIS/,/^DESCRIPTION/p'
mv; echo "exit=$?"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root؛ syn = نفس الـ sed على قسم SYNOPSIS)
$ syn mv
SYNOPSIS
       mv [OPTION]... [-T] SOURCE DEST
       mv [OPTION]... SOURCE... DIRECTORY
       mv [OPTION]... -t DIRECTORY SOURCE...

$ mv; echo "exit=$?"
mv: missing file operand
Try 'mv --help' for more information.
exit=1
~~~

**ليه كده:**
- في الـ SYNOPSIS: اللي بين [[[ ]]] اختياري، واللي من غير أقواس إجباري. [[SOURCE]] و [[DEST]] من غير أقواس، فلازم الاتنين.
- [[...]] بعد اسم معناها «ممكن تتكرر». [[SOURCE...]] = ملف أو أكتر.
- [[mv]] لوحده طبع [[missing file operand]] وسطر يقولك تشوف [[--help]]، وخرج بـ 1.

**الغلطة الشائعة:** تفتكر إن كل أداة بتخرج بنفس الكود لما ينقصها argument. [[mv]] هنا 1، وأدوات تانية بتخرج بـ 2 (زي [[ls]] و [[grep]] لاستخدام غلط). لو سكربتك بيقرر على الكود، جرّبه على الأداة نفسها.` },
            { lvl: 'تطبيق', t: R`**مسألة:** في [[man cp]] فيه شكل فيه [[-t DIRECTORY]] قبل الملفات. استخدمه عشان تنسخ كل ملفات [[*.log]] من فولدر [[logs]] لـ [[backup/]] بـ [[find ... -exec cp -t backup/ {} +]].`, done: R`[[ls backup]] فيه كل ملفات الـ log، والأمر اشتغل مرة واحدة لكل الملفات ([[+]] مش [[\;]]). والشكل ده هو اللي بيخلي [[{}]] تيجي في الآخر، وده اللي [[-exec ... +]] محتاجه.`, sol: R`~~~bash
mkdir -p logs backup; touch logs/app.log logs/db.log logs/notes.txt
man cp | sed -n '/^SYNOPSIS/,/^DESCRIPTION/p'
find logs -name '*.log' -exec cp -t backup/ {} +; ls backup
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ syn cp
SYNOPSIS
       cp [OPTION]... [-T] SOURCE DEST
       cp [OPTION]... SOURCE... DIRECTORY
       cp [OPTION]... -t DIRECTORY SOURCE...

$ find logs -name '*.log' -exec cp -t backup/ {} +; ls backup
app.log
db.log
~~~

**ليه كده:**
- الشكل التالت في الـ SYNOPSIS: [[cp [OPTION]... -t DIRECTORY SOURCE...]]: الفولدر الهدف **قبل** الملفات.
- [[-exec ... {} +]] بيحط كل الأسماء اللي لقاها مكان [[{}]] في أمر واحد، والـ [[{}]] لازم تبقى آخر حاجة قبل [[+]]. عشان كده [[-t backup/]] لازم ييجي قبلها.
- [[notes.txt]] متنسخش لأن [[-name '*.log']].

**الغلطة الشائعة:** [[-exec cp {} backup/ +]]. [[find]] بيرفض الشكل ده لأن [[{}]] مش آخر حاجة قبل [[+]] (حسب man find، متجرّبش هنا)، فالناس بتهرب لـ [[\;]] اللي بيشغّل [[cp]] مرة لكل ملف. [[-t]] بيحل المشكلة من غير ما تخسر السرعة.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** اقرا الـ SYNOPSIS في [[man find]]، وقول من غير تجربة: ينفع تكتب [[find]] لوحده من غير ولا مسار؟ وبعدين جرّب [[find | head -3]].`, done: R`السطر [[find [-H] [-L] [-P] [-D debugopts] [-Olevel] [starting-point...] [expression]]]: [[starting-point]] بين أقواس فاختياري. و [[find | head -3]] اشتغل وأول سطر [[.]]: من غير مسار بيبدأ من الفولدر الحالي.`, sol: R`~~~bash
man find | sed -n '/^SYNOPSIS/,/^DESCRIPTION/p'
cd ~/lab/tree && find | head -3
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root؛ tree فيه a.txt و sub/b.txt)
$ syn find
SYNOPSIS
       find  [-H]  [-L] [-P] [-D debugopts] [-Olevel] [starting-point...] [ex‐
       pression]

$ find | head -3
.
./a.txt
./sub
~~~

**ليه كده:**
- كل حاجة في السطر بين [[[ ]]]، حتى [[[starting-point...]]] و [[[expression]]]، يعني [[find]] لوحده سليم.
- من غير مسار بيبدأ من [[.]] (الفولدر الحالي)، ومن غير expression بيطبع كل حاجة. أول سطر [[.]] نفسه.
- الـ SYNOPSIS اتقسم على سطرين بسبب عرض الشاشة ([[ex‐]] و [[pression]]) وده تنسيق بس.

**الغلطة الشائعة:** تكتب [[find -name "*.log"]] في الفولدر الغلط وتفتكر إنه دوّر في الجهاز كله. من غير مسار هو الفولدر الحالي بس. اكتب المسار دايمًا في السكربتات.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت عندك (باك أب مثلًا) اكتبله سطر SYNOPSIS بنفس اللغة: [[Usage: backup.sh [-k N] SOURCE... DEST]]، وخلّيه يرفض لو ناقصه حاجة إجبارية بنفس أسلوب [[mkdir]].`, done: R`[[./backup.sh]] لوحده بيطبع [[backup.sh: missing operand]] وسطر الـ Usage على stderr و [[echo $?]] بيطبع 2، و [[./backup.sh --help | head -1]] بيبدأ بـ [[Usage:]] زي [[ls --help | head -1]] بالظبط.`, sol: R`~~~bash backup.sh
#!/usr/bin/env bash
# backup.sh [-k N] SOURCE... DEST: copy each SOURCE into DEST/NAME-DATE_TIME, keep the newest N copies of each (default 7)
set -euo pipefail
prog=$__{0##*/}
usage() { echo "Usage: $prog [-k N] SOURCE... DEST"; }
keep=7
case $__{1:-} in -h|--help) usage; exit 0 ;; esac
while getopts ':k:' opt; do
  case $opt in
    k) [[ $OPTARG =~ ^[0-9]+$ ]] || { echo "$prog: -k needs a number, got '$OPTARG'" >&2; usage >&2; exit 2; }; keep=$OPTARG ;;
    *) echo "$prog: unknown option: -$OPTARG" >&2; usage >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
if (( $# < 2 )); then echo "$prog: missing operand" >&2; usage >&2; exit 2; fi
dest=$__{!#}
mkdir -p "$dest"
for src in "$__{@:1:$#-1}"; do
  name=$(basename "$src")
  cp -a "$src" "$dest/$name-$(date +%Y%m%d_%H%M%S)"
  all=( "$dest/$name"-* )                     # date_time in the names: the glob order is oldest first
  if (( $__{#all[@]} > keep )); then rm -rf -- "$__{all[@]:0:$__{#all[@]}-keep}"; fi
  echo "backed up $src -> $dest (keeping $keep)"
done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر root، bash 5.2)
$ ./backup.sh; echo "exit=$?"; ./backup.sh --help | head -1; ls --help | head -1
backup.sh: missing operand
Usage: backup.sh [-k N] SOURCE... DEST
exit=2
Usage: backup.sh [-k N] SOURCE... DEST
Usage: ls [OPTION]... [FILE]...
$ ./backup.sh -k nope src /tmp/dest; echo "exit=$?"; ./backup.sh -k 2 src /tmp/dest; echo "exit=$?"
backup.sh: -k needs a number, got 'nope'
Usage: backup.sh [-k N] SOURCE... DEST
exit=2
backed up src -> /tmp/dest (keeping 2)
exit=0
~~~

**ليه كده:**
- **سطر الـ Usage:** [[[-k N]]] بين أقواس (اختياري)، و [[SOURCE...]] واحد أو أكتر، و [[DEST]] إجباري. نفس لغة [[man]].
- **[[missing operand]] على stderr و 2:** زي ما [[mkdir]] و [[mv]] بيقولوا، وبعدها سطر الـ Usage. والـ 2 = «استخدمتني غلط».
- **[[--help]] على stdout و 0:** وأول سطر بيبدأ بـ [[Usage:]] زي [[ls --help | head -1]].
- **[[getopts ':k:']]:** [[k:]] معناها إن [[-k]] بياخد قيمة. وبنتأكد إنها رقم بـ [[=~ ^[0-9]+$]]، فـ [[-k nope]] اترفض قبل أي نسخ.
- **[[dest=$__{!#}]]:** آخر argument (indirect expansion لـ [[$#]])، و [[$__{@:1:$#-1}]] كل اللي قبله.
- **الـ glob array:** النسخ أسماءها فيها التاريخ والوقت، فالترتيب الأبجدي = الأقدم الأول، والـ slice بيمسح الزيادة عن [[N]].

**الغلطة الشائعة:** سطر Usage مكتوب بإيدك وبعدين السكربت يتغير وهو لأ. خلّي دالة [[usage]] واحدة هي اللي بتطبعه في كل الحالات (زي هنا)، فلما تزوّد خيار تعدّل مكان واحد.` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** حد كتب [[ln -s current releases/v2]] وهو عايز [[current]] يشاور على [[releases/v2]]. شغّله و [[ls releases/v2/current/]]، وبعدين صلّحه من سطر SYNOPSIS بتاع [[ln]].`, done: R`[[ls]] طبع [[Too many levels of symbolic links]] والكود 2: الأمر عمل لينك جوه [[releases/v2]] اسمه [[current]] بيشاور على نفسه. الـ SYNOPSIS بيقول [[ln [OPTION]... [-T] TARGET LINK_NAME]]: الهدف الأول والاسم التاني، فالصح [[ln -sfn releases/v2 current]]. (في Git Bash الغلط ده بيطلع [[failed to create symbolic link]] لأن [[ln -s]] بينسخ ومفيش [[current]] ينسخه.)`, sol: R`~~~bash
mkdir -p releases/v2; echo "v2 page" > releases/v2/index.html
ln -s current releases/v2; ls releases/v2/current/; echo "exit=$?"
man ln | sed -n '/^SYNOPSIS/,/^DESCRIPTION/p' | head -4
unlink releases/v2/current
ln -sfn releases/v2 current; ls -l current; cat current/index.html
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize و man-db، يوزر root)
$ ln -s current releases/v2; ls releases/v2/current/; echo "exit=$?"; ls -l releases/v2 | tail -1
ls: cannot access 'releases/v2/current/': Too many levels of symbolic links
exit=2
-rw-r--r-- 1 root root 8 Dec 24 00:57 index.html
$ syn ln | head -4
SYNOPSIS
       ln [OPTION]... [-T] TARGET LINK_NAME
       ln [OPTION]... TARGET
       ln [OPTION]... TARGET... DIRECTORY
$ ln -sfn releases/v2 current; ls -l current; cat current/index.html
lrwxrwxrwx 1 root root 11 Dec 24 00:57 current -> releases/v2
v2 page
~~~

**ليه كده:**
- الـ SYNOPSIS: [[ln [OPTION]... [-T] TARGET LINK_NAME]]: الهدف (اللي هيتشاور عليه) الأول، واسم اللينك التاني. والشكل التالت [[TARGET... DIRECTORY]]: لو آخر حاجة فولدر، اللينك بيتعمل **جواه**.
- [[ln -s current releases/v2]]: [[releases/v2]] فولدر، فالشكل التالت اشتغل: لينك اسمه [[current]] جوه [[releases/v2]]، بيشاور على [[current]]، يعني على نفسه. [[ls]] قال [[Too many levels of symbolic links]] و 2.
- التصليح [[ln -sfn releases/v2 current]]: [[-f]] يبدّل لو [[current]] موجود، و [[-n]] ميدخلش جوه [[current]] لو كان لينك قديم لفولدر (وده بالظبط اللي بيحصل في الديبلوي التاني).
- في Git Bash الغلط نفسه بيطلع بشكل تاني، والتصليح بيعمل **نسخة** مش لينك:

~~~text اتشغّل فعلًا (Git Bash 5.3 على Windows 11، من غير Developer Mode)
$ ln -s current releases/v2; echo "exit=$?"; ls releases/v2
ln: failed to create symbolic link 'releases/v2/current': No such file or directory
exit=1
index.html
$ ln -sfn releases/v2 current; echo "exit=$?"; [ -L current ] && echo "current: a symlink" || echo "current: a copy, not a link"; cat current/index.html
exit=0
current: a copy, not a link
v2 page
~~~

**الغلطة الشائعة:** تكتب [[ln -sf releases/v3 current]] من غير [[-n]] في الديبلوي التاني. [[current]] لينك لفولدر، فـ [[ln]] بيدخل جواه ويعمل لينك [[v3]] جوه [[releases/v2]]، و [[current]] يفضل على v2 (حسب man ln، [[-n]]: treat LINK_NAME as a normal file if it is a symbolic link to a directory؛ متجرّبش هنا).` },
          ],
          sol: R`[[mkdir]] الـ SYNOPSIS بتاعه سطر واحد:

~~~text
SYNOPSIS
       mkdir [OPTION]... DIRECTORY...
~~~

| الحتة | معناها |
|---|---|
| [[[OPTION]...]] | اختياري، وممكن أكتر من واحد |
| [[DIRECTORY...]] | **إجباري** (مفيش أقواس)، وممكن أكتر من واحد |

يعني [[mkdir]] لوحده هيفشل، و [[mkdir a b c]] شغالة.

ونتأكد:

~~~text الناتج (ubuntu:24.04)
root@lab:/# mkdir
mkdir: missing operand
Try 'mkdir --help' for more information.
root@lab:/# echo $?
1
~~~

**[[missing operand]]** = الحاجة الإجبارية ناقصة، وده بالظبط اللي الـ SYNOPSIS كان بيقوله.

أما [[tar]] فالـ SYNOPSIS بتاعه في GNU سطر واحد طويل ([[tar [OPTION...] [FILE]...]])، والأشكال الحقيقية مشروحة تحت في [[Examples]] — ودي حالة الـ SYNOPSIS فيها مش كفاية ولازم تنزل تقرا.`,
          deep: {
            why: R`صفحة man ممكن تبقى ٨٠٠ سطر. سطر الـ SYNOPSIS بيدّيك الشكل كله في سطر أو تلاتة. لو عرفت تقراه، مش هتحتاج تقرا الباقي غالبًا.`,
            how: R`**العلامات:**

| العلامة | معناها | مثال |
|---|---|---|
| [[[ ]]] | اختياري | [[[OPTION]]] |
| [[...]] | ممكن يتكرر | [[[FILE]...]] |
| [[|]] | أو | [[-L|-P]] |
| حروف كبيرة | قيمة انت بتحطها | [[FILE]] و [[MODE]] |
| حروف صغيرة أو رموز | اكتبها زي ما هي | [[-l]] و [[--all]] |
| أكتر من سطر | أشكال استعمال مختلفة | [[cp]] |

**مثال مفكوك — [[cp]]:**

~~~text
cp [OPTION]... [-T] SOURCE DEST
cp [OPTION]... SOURCE... DIRECTORY
cp [OPTION]... -t DIRECTORY SOURCE...
~~~

| الشكل | يعني | مثال |
|---|---|---|
| ١ | ملف واحد لوجهة واحدة | [[cp a.txt b.txt]] |
| ٢ | ملف أو أكتر **لفولدر** | [[cp a.txt b.txt dir/]] |
| ٣ | الفولدر الأول (مفيد مع [[xargs]]) | [[cp -t dir/ a.txt b.txt]] |

الشكل التالت موجود عشان [[xargs]]: [[find . -name "*.log" \| xargs cp -t /backup]]، لأن [[xargs]] بتحط الأسامي في الآخر.

**مثال مفكوك — [[chmod]]:**

~~~text
chmod [OPTION]... MODE[,MODE]... FILE...
chmod [OPTION]... OCTAL-MODE FILE...
chmod [OPTION]... --reference=RFILE FILE...
~~~

- [[MODE[,MODE]...]]: الأقواس **جوه** الحتة. يعني [[u+x]] شغالة، و [[u+x,g-w]] شغالة كمان.
- [[OCTAL-MODE]]: الشكل الرقمي ([[755]]).
- [[--reference=RFILE]]: «خلي صلاحياته زي الملف ده».

**الفرق بين SYNOPSIS و Usage:**

[[--help]] بيستخدم نفس اللغة بس بيبدأ بكلمة [[Usage:]]:

~~~text
Usage: ls [OPTION]... [FILE]...
~~~

**حالة الـ SYNOPSIS مش كفاية فيها:** أوامر زي [[tar]] و [[find]] و [[git]] الـ SYNOPSIS بتاعهم عام جدًا، والاستعمال الحقيقي في قسم [[EXAMPLES]] أو في صفحات فرعية ([[man git-commit]]).`,
            when: "أول ما تفتح أي صفحة man. اقرا الـ SYNOPSIS الأول، وبعدين انزل للتفاصيل اللي محتاجها.",
            mistakes: R`تكتب [[FILE]] حرفيًا. الحروف الكبيرة مكان تحط فيه قيمتك.

وتخلط بين شكلين من أشكال الاستعمال، زي [[cp -t dir a.txt dir2]].

وتفتكر إن [[...]] معناها «وكمان حاجات». لأ، معناها «الحتة اللي قبلي ممكن تتكرر».`
          },
          teach: R`## الفكرة

أربع علامات بس في سطر الـ SYNOPSIS. لما تحفظهم، أي صفحة man بقت مقروءة في ٣٠ ثانية.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]].

---

## ١. العلامات الأربعة

~~~text خريطة
[ ]        اختياري
...        ممكن يتكرر
|          أو
HURUF      حروف كبيرة = حط قيمتك هنا
-l --all   حروف صغيرة ورموز = اكتبها زي ما هي
~~~

---

## ٢. أبسط مثال: [[ls]]

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man ls | sed -n '/^SYNOPSIS/,/^$/p'
SYNOPSIS
       ls [OPTION]... [FILE]...
~~~

| الحتة | معناها |
|---|---|
| [[[OPTION]...]] | صفر أو أكتر من options |
| [[[FILE]...]] | صفر أو أكتر من ملفات |

**كله اختياري**، عشان كده [[ls]] لوحده شغال.

~~~text أمثلة كلها صح
ls
ls -l
ls -l -a
ls /tmp /var
ls -la /tmp /var
~~~

---

## ٣. إجباري مقابل اختياري: [[mkdir]]

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man mkdir | sed -n '/^SYNOPSIS/,/^$/p'
SYNOPSIS
       mkdir [OPTION]... DIRECTORY...
~~~

[[DIRECTORY...]] **من غير أقواس** = إجباري.

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man mkdir | sed -n '/^SYNOPSIS/,/^$/p'
SYNOPSIS
       mkdir [OPTION]... DIRECTORY...
~~~

**[[missing operand]]** = الحاجة الإجبارية ناقصة. السطر كان بيقولك.

و [[...]] يعني ممكن أكتر من واحد:

~~~bash
mkdir a b c
~~~

شغالة، وبتعمل التلاتة.

---

## ٤. أكتر من شكل: [[cp]]

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man cp | sed -n '/^SYNOPSIS/,/^$/p'
SYNOPSIS
       cp [OPTION]... [-T] SOURCE DEST
       cp [OPTION]... SOURCE... DIRECTORY
       cp [OPTION]... -t DIRECTORY SOURCE...
~~~

**تلات سطور = تلات طرق مختلفة.** زي parameter sets في PowerShell.

| الشكل | الاستعمال | مثال |
|---|---|---|
| [[SOURCE DEST]] | ملف لملف | [[cp a.txt b.txt]] |
| [[SOURCE... DIRECTORY]] | ملفات لفولدر | [[cp a.txt b.txt dir/]] |
| [[-t DIRECTORY SOURCE...]] | الفولدر الأول | [[cp -t dir/ a.txt b.txt]] |

### ليه الشكل التالت موجود؟

عشان [[xargs]]:

~~~bash
find . -name "*.log" | xargs cp -t /backup
~~~

[[xargs]] بتحط الأسامي **في الآخر**، فمحتاجة شكل يكون الفولدر فيه في الأول. والشكل التالت معمول للحالة دي بالظبط.

**والفرق ده مكتوب في سطر واحد في الـ SYNOPSIS.** من غيره كنت هتفضل تقرا.

---

## ٥. أقواس جوه الكلمة: [[chmod]]

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man chmod | sed -n '/^SYNOPSIS/,/^$/p'
SYNOPSIS
       chmod [OPTION]... MODE[,MODE]... FILE...
       chmod [OPTION]... OCTAL-MODE FILE...
       chmod [OPTION]... --reference=RFILE FILE...
~~~

### نفك [[MODE[,MODE]...]]

~~~text
MODE [,MODE] ...
 │     │      └── الحتة اللي قبلي ممكن تتكرر
 │     └───────── اختياري: فاصلة و MODE تاني
 └─────────────── إجباري: MODE واحد على الأقل
~~~

يعني كل دول صح:

~~~bash
chmod u+x file
chmod u+x,g-w file
chmod u+x,g-w,o-r file
~~~

### والشكلين التانيين

| الشكل | يعني |
|---|---|
| [[OCTAL-MODE]] | الصلاحيات بالأرقام مرة واحدة: [[chmod 755 file]] |
| [[--reference=RFILE]] | «زي صلاحيات الملف ده»: [[chmod --reference=a.txt b.txt]] |

**التالتة دي مش معروفة** ومفيدة جدًا، وانت لقيتها من غير ما تدوّر عليها، لأنها في الـ SYNOPSIS.

---

## ٦. [[|]]: أو

من [[help cd]]:

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ help cd | head -1
cd: cd [-L|[-P [-e]] [-@]] [dir]
~~~

~~~text نفكها
[-L | [-P [-e]] [-@]]
 │      │   │     │
 │      │   │     └── اختياري، مع -P
 │      │   └──────── اختياري، جوه -P
 │      └──────────── الشكل التاني
 └─────────────────── الشكل الأول
~~~

يعني: يا [[-L]]، يا [[-P]] (وممكن معاها [[-e]] و [[-@]]). مش الاتنين.

---

## ٧. نفس اللغة في [[--help]]

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ ls --help | head -1
Usage: ls [OPTION]... [FILE]...
~~~

نفس السطر بالظبط، بس بكلمة [[Usage:]] في الأول بدل عنوان [[SYNOPSIS]].

---

## ٨. لما الـ SYNOPSIS ميكفيش

أوامر زي [[tar]] و [[find]] و [[git]] الـ SYNOPSIS بتاعهم عام:

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ tar --help | head -1
Usage: tar [OPTION...] [FILE]...
~~~

ده مش بيقولك حاجة. و [[man tar]] بيروح للناحية التانية: أشكال كتير، كل واحد بحروفه:

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man)
$ MANWIDTH=80 man tar | sed -n '/^SYNOPSIS/,/^DESCRIPTION/p' | head -14
SYNOPSIS
   Traditional usage
       tar {A|c|d|r|t|u|x}[GnSkUWOmpsMBiajJzZhPlRvwo] [ARG...]

   UNIX-style usage
       tar -A [OPTIONS] -f ARCHIVE ARCHIVE...

       tar -c [-f ARCHIVE] [OPTIONS] [FILE...]

       tar -d [-f ARCHIVE] [OPTIONS] [FILE...]

       tar -r [-f ARCHIVE] [OPTIONS] [FILE...]

       tar -t [-f ARCHIVE] [OPTIONS] [MEMBER...]
~~~

ساعتها:

| تعمل إيه | إزاي |
|---|---|
| انزل لقسم [[EXAMPLES]] | اكتب [[/EXAMPLES]] وانت فاتح [[man]] واضغط Enter |
| صفحة فرعية | [[man git-commit]] مش [[man git]] |
| [[tldr]] | أشهر ٥ أمثلة (محتاج تسطيب) |

---

## الخلاصة

| العلامة | معناها |
|---|---|
| [[[x]]] | اختياري، تكتبه أو لأ |
| [[x]] من غير أقواس | إجباري، الأمر مش هيشتغل من غيره |
| [[x...]] | ممكن يتكرر، تكتب واحد أو أكتر |
| [[a\|b]] | واحد منهم بس، مش الاتنين |
| [[HURUF]] | حروف كبيرة: حط قيمتك انت مكانها |
| [[-x]] [[--xx]] | اكتبها زي ما هي |
| سطور كتير | أشكال استعمال، اختار واحد |

- اقرا الـ SYNOPSIS الأول دايمًا، وبعدين انزل للي محتاجه.
- [[missing operand]] معناها نسيت حاجة إجبارية كانت مكتوبة من غير أقواس.
- أشكال [[cp]] التلاتة بتفسّر ليه [[cp -t]] موجودة أصلًا.
- في [[tar]] و [[git]] الـ SYNOPSIS عام، فانزل لـ [[EXAMPLES]] أو للصفحة الفرعية.`,
          lines: [
            R`افتح صفحة [[cp]] واقرا الـ SYNOPSIS: فيه تلات سطور، يعني تلات أشكال للأمر: ملف لملف، ملفات لفولدر، و [[-t]] اللي بيحط الفولدر الأول. كل سطر بيقولك إيه الإجباري (من غير أقواس) وإيه الاختياري (بين [[[ ]]]).`,
            R`[[chmod]] فيه تلات أشكال كمان: [[MODE]] بالحروف زي [[u+x]]، و [[OCTAL-MODE]] بالأرقام زي [[755]]، و [[--reference=RFILE]] اللي بينسخ صلاحيات ملف تاني. و [[MODE[,MODE]...]] معناها «mode واحد إجباري، وبعده ممكن تضيف غيره بفاصلة».`,
            R`[[ls --help]] بيطبع المساعدة المختصرة، و [[head -1]] بياخد أول سطر بس: [[Usage: ls [OPTION]... [FILE]...]]. نفس علامات الـ SYNOPSIS، بس بيبدأ بكلمة [[Usage]] وبيتطبع على طول من غير [[less]].`,
            R`[[printf]] في bash أمر داخلي، فـ [[--help]] هنا بتطبع مساعدة الـ builtin (نفس [[help printf]])، وأول سطر فيها: [[printf [-v var] format [arguments]]]. حتى هنا نفس العلامات: اللي بين أقواس اختياري. ولو عايز مساعدة نسخة GNU اللي على القرص: [[/usr/bin/printf --help]].`
          ],
          ref: [
            { t: R`man-pages(7): قسم SYNOPSIS وأقواسه`, url: "https://man7.org/linux/man-pages/man7/man-pages.7.html" },
            { t: R`cp(1): -t DIRECTORY`, url: "https://man7.org/linux/man-pages/man1/cp.1.html" },
            { t: R`ln(1): TARGET LINK_NAME و -n`, url: "https://man7.org/linux/man-pages/man1/ln.1.html" },
          ],
          pre: [
            "bash/الطريقة: من مهمة لأمر",
            "bash/cp",
            "bash/ln -s",
            "bash/getopts",
          ],
        },

        {
          cmd: "help و type -a",
          title: "ليه man cd مش شغال، والأمر ده أصلًا إيه",
          desc: R`لما تكتب كلمة في الترمنال، bash بيدوّر عليها في **أربع حاجات مختلفة** بالترتيب: alias، ثم keyword، ثم function، ثم builtin، ثم ملف في الـ [[PATH]]. و [[type]] بيقولك وصل لإيه.

[[type -t cd]] بيطبع كلمة واحدة: [[alias]] أو [[keyword]] أو [[function]] أو [[builtin]] أو [[file]].
[[type -a printf]] بيطبع **كل** الأماكن اللي الاسم ده موجود فيها، وده بيكشف حاجات مهمة.

والسبب إن [[man cd]] بيقول [[No manual entry for cd]] إن [[cd]] **مش برنامج**: مفيش ملف اسمه [[cd]] في [[/usr/bin]]. هو أمر جوه bash نفسه (builtin)، وشرحه في:

[[help cd]]

و [[help]] من غير أي حاجة بيطبع كل الأوامر الداخلية، و [[help -d cd]] بيطبع سطر الوصف بس.

**وأهم اكتشاف بيطلع من [[type -a]]:** أوامر زي [[printf]] و [[echo]] و [[test]] موجودة **مرتين**: builtin في bash، وملف في [[/usr/bin]]. واللي بيتنفّذ هو الـ builtin (أسرع)، والاتنين **سلوكهم مختلف شوية**. فلما تقرا [[man printf]] انت بتقرا صفحة الملف، مش الـ builtin اللي بيشتغل فعلًا.`,
          example: R`type -t cd ls if
type -a printf
help cd
help -d cd pwd
command -v ls`,
          mac: ["both", "نفس الأوامر. بس bash على الماك نسخة 3.2 قديمة، فناتج [[help]] فيه options أقل."],
          try: R`شغّل [[type -a printf]] وبعدين قارن: [[printf '%s\\n' hello]] و [[/usr/bin/printf '%s\\n' hello]]. وبعدين [[type -t]] على [[if]] و [[echo]] و [[grep]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اعمل [[alias ll='ls -l']] وبعدين [[type ll]] و [[type -t ll]].`, done: R`[[type ll]] طبع [[ll is aliased to $__btls -l']] و [[type -t ll]] طبع [[alias]] بس، وده اللي بيخليه سهل تستخدمه جوه [[if]].`, sol: R`~~~bash
alias ll='ls -l'
type ll
type -t ll
~~~

في سكربت (زي المعمل) الـ alias مبيتسجّلش أصلًا لو [[expand_aliases]] مقفولة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2 من سكربت، من غير expand_aliases)
$ alias ll='ls -l'; type ll
environment: line 1: type: ll: not found
~~~

فشغّلناه بعد [[shopt -s expand_aliases]]، وده الوضع العادي في الترمنال التفاعلي:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ shopt -s expand_aliases; alias ll='ls -l'; type ll; type -t ll
ll is aliased to $__btls -l'
alias
~~~

**ليه كده:**
- [[type ll]] بيقول النوع ونص الـ alias: [[ll is aliased to $__btls -l']].
- [[type -t ll]] بيطبع كلمة واحدة بس ([[alias]] أو [[builtin]] أو [[file]] أو [[function]] أو [[keyword]])، فتقدر تقارنها في [[if [ "$(type -t ll)" = alias ]]].

**الغلطة الشائعة:** تعمل alias في سكربت وتستخدمه في السطر اللي بعده. زي ما التشغيلة الأولى بيّنت، السكربت مش شايفه. في السكربتات استخدم دالة بدل الـ alias.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اعمل دالة [[ls() { echo fake; }]] وبعدين [[type -a ls]] و [[ls]] و [[command ls]]، وفي الآخر [[unset -f ls]].`, done: R`[[type -a ls]] أول سطر فيه [[ls is a function]] وبعده [[ls is /usr/bin/ls]]، و [[ls]] طبع [[fake]]، و [[command ls]] عرض الملفات بجد، وبعد [[unset -f ls]] رجع [[type -t ls]] يطبع [[file]].`, sol: R`~~~bash
ls() { echo fake; }
type -a ls
ls
command ls -d /etc
unset -f ls
type -t ls
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر root، bash 5.2)
$ ls() { echo fake; }; type -a ls; ls; command ls -d /etc; unset -f ls; type -t ls
ls is a function
ls () 
{ 
    echo fake
}
ls is /usr/bin/ls
ls is /bin/ls
fake
/etc
file
~~~

**ليه كده:**
- [[type -a]] بيطبع **كل** حاجة بالاسم ده بالترتيب اللي bash بيدوّر بيه: الدالة الأول (مع كودها)، وبعدين الملفات في الـ PATH. [[/usr/bin/ls]] و [[/bin/ls]] الاتنين لأن [[/bin]] رابط لـ [[/usr/bin]] والاتنين في الـ PATH.
- [[ls]] شغّل الدالة: [[fake]].
- [[command ls]] بيتخطى الدوال والـ aliases ويشغّل الأمر الحقيقي. كتبنا [[-d /etc]] عشان الناتج يبقى سطر واحد.
- [[unset -f ls]] شال الدالة، و [[type -t]] رجع [[file]].

**الغلطة الشائعة:** دالة اسمها زي أمر (زي [[ls]] أو [[cd]]) بتنادي الأمر جواها من غير [[command]]: [[ls() { ls --color "$@"; }]] بتنادي نفسها للأبد. جواها اكتب [[command ls]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من غير إنترنت: اعرف أنهي builtin بيقرا سطور في array، وأنهي بيستنى الشغلانات اللي في الخلفية، وأنهي بيفصل شغلانة عن الشيل. ابدأ بـ [[help]] لوحده واقرا اللستة، وبعدين [[help -d]] على اللي شكّيت فيهم.`, done: R`[[help -d mapfile wait disown]] طبع [[mapfile - Read lines from the standard input into an indexed array variable.]] و [[wait - Wait for job completion and return exit status.]] و [[disown - Remove jobs from current shell.]]: سطر لكل واحد من غير ما تفتح صفحة كاملة. نفس الناتج في Git Bash.`, sol: R`~~~bash
help | sed -n "1,3p"; help | wc -l
help -d mapfile wait disown
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر root، bash 5.2)
$ help | sed -n "1,3p"; help | wc -l
GNU bash, version 5.2.21(1)-release (x86_64-pc-linux-gnu)
These shell commands are defined internally.  Type $__bthelp' to see this list.
Type $__bthelp name' to find out more about the function $__btname'.
46
$ help -d mapfile wait disown
mapfile - Read lines from the standard input into an indexed array variable.
wait - Wait for job completion and return exit status.
disown - Remove jobs from current shell.
~~~

**ليه كده:**
- [[help]] لوحده بيطبع لستة كل الـ builtins في عمودين (٤٦ سطر هنا). من اللستة بتلاقي أسماء زي [[mapfile]] و [[wait]] و [[disown]].
- [[help -d]] بيطبع سطر الوصف بس لكل اسم، فتتأكد من غير ما تفتح الصفحة كاملة.
- نفس الناتج حرفيًا في Git Bash:

~~~text اتشغّل فعلًا (Git Bash 5.3 على Windows 11)
$ help -d mapfile wait disown
mapfile - Read lines from the standard input into an indexed array variable.
wait - Wait for job completion and return exit status.
disown - Remove jobs from current shell.
~~~

**الغلطة الشائعة:** تكتب [[man wait]] أو [[man mapfile]]. دول builtins، ومالهمش صفحة لوحدهم: صفحتهم جوه [[man bash]] الطويلة. [[help]] هو الدليل الصح للـ builtins، وبيشتغل كمان في Git Bash اللي مفيهوش [[man]] أصلًا.` },
            { lvl: 'تحدي', t: R`**محاكاة:** [[~/bin]] موجود أول الـ [[PATH]] من الأول (زي ما [[~/.profile]] بيعمل لو الفولدر موجود وقت الدخول). شغّل [[ls]] مرة، وبعدين اعمل سكربت اسمه [[ls]] في [[~/bin]] بيطبع [[mine]]. شغّل [[type ls]] و [[ls]]، وبعدين [[hash -r]] وكرّر. وجرّب كمان: لو زوّدت [[~/bin]] للـ [[PATH]] **بعد** ما شغّلت [[ls]]، إيه اللي بيتغير؟`, done: R`قبل [[hash -r]]: [[type ls]] طبع [[ls is hashed (/usr/bin/ls)]] و [[ls]] شغّل الأصلي رغم إن سكربتك أول الـ [[PATH]]. بعد [[hash -r]]: [[type ls]] طبع [[ls is /root/bin/ls]] (أو home بتاعك) و [[ls]] طبع [[mine]]. ولو زوّدت [[~/bin]] للـ [[PATH]] بعد [[ls]]: [[type ls]] بيطلّع [[~/bin/ls]] على طول، لأن أي تغيير في [[PATH]] بيفضّي الجدول. امسح السكربت في الآخر.`, sol: R`~~~bash
# ~/bin موجود أول الـ PATH من الأول (زي ما ~/.profile بيعمل لو الفولدر موجود وقت الدخول)
echo "$PATH" | cut -d: -f1
ls -d /etc
type ls
printf '#!/bin/sh\necho mine\n' > ~/bin/ls; chmod +x ~/bin/ls
type ls; ls -d /etc
hash -r
type ls; ls
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر root، bash 5.2)
$ echo "$PATH" | cut -d: -f1; ls -d /etc; type ls; printf "#!/bin/sh\necho mine\n" > ~/bin/ls; chmod +x ~/bin/ls; type ls; ls -d /etc; hash -r; type ls; ls
/root/bin
/etc
ls is hashed (/usr/bin/ls)
ls is hashed (/usr/bin/ls)
/etc
ls is /root/bin/ls
mine
~~~

**ليه كده:**
- bash بيحفظ مسار كل أمر شغّله في جدول (الـ hash) عشان ميدوّرش في الـ PATH كل مرة. أول [[ls]] اتحفظ [[/usr/bin/ls]].
- لما عملنا [[~/bin/ls]] بعدها، bash مدوّرش تاني: [[type ls]] لسه [[hashed (/usr/bin/ls)]] و [[ls -d /etc]] شغّل الأصلي.
- [[hash -r]] فضّى الجدول، فـ bash دوّر في الـ PATH من الأول ولقى [[~/bin/ls]] الأول: [[mine]].

**لو غيّرت الـ PATH بعد ما شغّلت الأمر:** bash بيفضّي الجدول لوحده مع أي تغيير في [[PATH]]، فالمشكلة مبتظهرش:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ ~/bin مش في الـ PATH لحد السطر اللي بيزوّده)
$ ls -d /etc; type ls; PATH="$HOME/bin:$PATH"; printf "#!/bin/sh\necho mine\n" > ~/bin/ls; chmod +x ~/bin/ls; type ls; ls
/etc
ls is hashed (/usr/bin/ls)
ls is /root/bin/ls
mine
~~~

**الغلطة الشائعة:** تسطّب نسخة جديدة من أداة في مكان أول في الـ PATH (زي [[~/.local/bin]] بعد [[pip install --user]]) والـ PATH فيه المكان ده من الأول، والترمنال المفتوح يفضل يشغّل القديمة. [[hash -r]] أو [[type -a]] بيبيّنوا ده على طول.` },
            { lvl: 'تحدي', t: R`**ابني:** اعمل دالة [[what]] بتاخد أسامي كتير وتطبع نوع كل واحد أو missing: [[what() { for c; do printf '%-6s %s\n' "$c" "$(type -t "$c" || echo missing)"; done; }]]، وجرّبها على [[cd ls if nope]].`, done: R`طبعت ٤ سطور: [[cd builtin]] و [[ls file]] و [[if keyword]] و [[nope missing]]. وفي ترمنال أوبونتو تفاعلي [[ls]] ممكن يطلع [[alias]] بدل [[file]] لأن [[.bashrc]] بيعمل [[alias ls='ls --color=auto']].`, sol: R`~~~bash
what() { for c; do printf '%-6s %s\n' "$c" "$(type -t "$c" || echo missing)"; done; }
what cd ls if nope
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر root، bash 5.2 من سكربت)
$ declare -f what | head -3; what cd ls if nope
what () 
{ 
    for c in "$@";
cd     builtin
ls     file
if     keyword
nope   missing
~~~

**ليه كده:**
- [[for c; do]] من غير [[in]] = لف على كل الـ arguments ([[declare -f]] بيبيّنها [[for c in "$@"]]).
- [[type -t]] بيطبع النوع، ومع اسم مش معروف مبيطبعش حاجة وبيرجّع 1، فـ [[|| echo missing]] اشتغل.
- [[%-6s]] بيخلّي الأسماء في عمود عرضه ٦.
- [[ls]] طلع [[file]] هنا لأن السكربت مبيقراش [[~/.bashrc]]. في ترمنال أوبونتو تفاعلي ممكن يطلع [[alias]] بسبب [[alias ls='ls --color=auto']] في [[.bashrc]].

**الغلطة الشائعة:** [[$(type -t "$c")]] من غير [[|| echo missing]]: الأسماء المش معروفة بتطلع فاضية جنب الاسم، وممكن تفتكرها نجحت. خلّي الحالة دي تقول حاجة صريحة.` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04)
root@lab:/# type -a printf
printf is a shell builtin
printf is /usr/bin/printf
printf is /bin/printf

root@lab:/# type -t cd ls if
builtin
file
keyword
~~~

**[[printf]] موجود في تلات أماكن:**
- builtin جوه bash — **ده اللي بيتنفّذ**.
- [[/usr/bin/printf]] — برنامج حقيقي.
- [[/bin/printf]] — نفس الملف (على أوبونتو الحديثة [[/bin]] رابط لـ [[/usr/bin]]).

والـ builtin أسرع لأنه مش محتاج يفتح عملية جديدة.

و [[type -t]] على التلاتة طلّع تلات أنواع مختلفة:

| الأمر | النوع | يعني |
|---|---|---|
| [[cd]] | [[builtin]] | جوه bash |
| [[ls]] | [[file]] | برنامج في الـ PATH |
| [[if]] | [[keyword]] | جزء من **لغة** bash |

ولو عرّفت [[alias ll="ls -la"]]، [[type -a ll]] بيقول:

~~~text
ll is aliased to $__btls -la'
~~~`,
          deep: {
            why: R`سؤال «ليه الأمر ده بيتصرف كده؟» إجابته كتير أوي في نوعه. [[time]] كـ keyword غير [[/usr/bin/time]]، و [[echo]] الـ builtin غير [[/bin/echo]] في الـ flags، و alias متعرّف في [[.bashrc]] ممكن يغيّر سلوك أمر انت فاكره الأصلي.`,
            how: R`**ترتيب البحث في bash:**

~~~text
alias  →  keyword  →  function  →  builtin  →  ملف في PATH
~~~

أول واحد يتلاقى هو اللي بيشتغل. وعشان كده alias اسمه [[ls]] بيغطي [[ls]] الحقيقي.

**تتخطّى الترتيب ده إزاي:**

| تكتب | بيشغّل |
|---|---|
| [[ls]] | الترتيب الطبيعي: alias الأول، وبعدين function، وبعدين builtin، وبعدين ملف |
| [[\ls]] | يتخطى الـ alias |
| [[command ls]] | يتخطى alias و function |
| [[builtin cd]] | نسخة bash الداخلية بالذات، حتى لو فيه function بنفس الاسم |
| [[/usr/bin/ls]] | الملف ده بالظبط، من غير alias ولا بحث في الـ PATH |

**[[type]] مقابل [[which]] مقابل [[command -v]]:**

| الأداة | بتشوف | موجود فين |
|---|---|---|
| [[type]] | الكل (alias، keyword، function، builtin، ملف) | builtin في bash |
| [[command -v]] | الكل، وبيطبع سطر واحد | builtin، وموجود في POSIX |
| [[which]] | **ملفات بس** | برنامج خارجي، مش موجود في كل نظام |

**في السكربتات استخدم [[command -v]]:**

~~~bash
if command -v git >/dev/null 2>&1; then
    echo "git موجود"
fi
~~~

[[which]] مش مضمون يكون متسطب، و [[type]] بتطبع كلام مش موحّد بين الأصداف.

**الـ builtins اللي ليها نسخة ملف كمان:**

[[printf]] و [[echo]] و [[test]] و [[[]] و [[kill]] و [[pwd]] و [[true]] و [[false]]. والسبب تاريخي: لازم يكونوا موجودين كبرامج عشان [[find -exec]] و [[xargs]] يقدروا ينادوهم.

**والفرق بيبان:**

~~~bash
echo -e "a\tb"        # الـ builtin: بيفهم -e
/bin/echo -e "a\tb"   # الملف: برضه بيفهمها في GNU، بس مش في كل نظام
~~~

عشان كده السكربتات المحمولة بتستخدم [[printf]] بدل [[echo -e]].

**[[help]]:**

| الأمر | بيعمل إيه |
|---|---|
| [[help]] | قايمة كل الـ builtins |
| [[help cd]] | الشرح الكامل لأمر داخلي واحد |
| [[help -d cd]] | سطر الوصف بس |
| [[help -s cd]] | سطر الاستخدام بس |
| [[help]] باسم فيه رموز | حتى الرموز ليها شرح |`,
            when: "لما أمر يتصرف بشكل غريب، أو لما [[man]] ميلاقيش، أو في السكربتات عشان تتأكد إن أداة متسطبة.",
            mistakes: R`تستخدم [[which]] في سكربت. مش مضمون موجود، وبيشوف الملفات بس.

وتقرا [[man printf]] وتتوقع إنه يشرح الـ builtin. الصفحة دي للملف؛ الـ builtin في [[help printf]].

وتنسى إن alias في [[.bashrc]] ممكن يكون مغيّر سلوك أمر. [[type -a]] بيكشفه.`
          },
          teach: R`## الفكرة

لما تكتب كلمة، bash بيدوّر عليها في خمس حاجات مختلفة. [[type]] بيقولك وصل لفين، وده بيفسّر حاجات كتير غريبة.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]] وفي Git Bash على ويندوز 11.

---

## ١. ليه [[man cd]] مش شغال

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ man cd
No manual entry for cd
~~~

**مش عطل.** صفحات man للـ **برامج**، و [[cd]] مش برنامج.

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ type -t cd
builtin
~~~

[[cd]] أمر جوه bash نفسه. وشرحه:

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ help cd | head -3
cd: cd [-L|[-P [-e]] [-@]] [dir]
    Change the shell working directory.
~~~

### ليه [[cd]] لازم يكون builtin؟

لأنه بيغيّر **مكان الشيل نفسه**. لو كان برنامج منفصل، كان هيغيّر مكان نفسه ويموت، والشيل يفضل مكانه. فيه حاجات لازم تكون جوه الشيل: [[cd]] و [[export]] و [[alias]] و [[source]].

---

## ٢. [[type -t]]: النوع في كلمة

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ type -t cd ls if
builtin
file
keyword
~~~

| الأمر | النوع | يعني |
|---|---|---|
| [[cd]] | [[builtin]] | أمر جوه bash |
| [[ls]] | [[file]] | برنامج في الـ PATH |
| [[if]] | [[keyword]] | جزء من **نحو** اللغة |

ولو عرّفنا alias:

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ alias ll="ls -la"
$ type -t ll
alias
~~~

### الخمس أنواع

~~~text ترتيب البحث في bash
alias  →  keyword  →  function  →  builtin  →  ملف في PATH
~~~

**أول واحد يتلاقى هو اللي بيشتغل.**

---

## ٣. [[type -a]]: الاكتشاف المهم

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ alias ll="ls -la"
$ type -t ll
alias
~~~

**[[printf]] موجود في تلات أماكن!**

| المكان | ده إيه |
|---|---|
| [[shell builtin]] | جوه bash — **ده اللي بيتنفّذ** |
| [[/usr/bin/printf]] | برنامج حقيقي على القرص |
| [[/bin/printf]] | نفس الملف ([[/bin]] رابط لـ [[/usr/bin]] في أوبونتو الحديثة) |

### وده بيفسّر حاجة مهمة

لما تقرا [[man printf]]، انت بتقرا صفحة **البرنامج**. بس اللي بيتنفّذ لما تكتب [[printf]] هو **الـ builtin**. والاتنين مش متطابقين ١٠٠٪.

شرح الـ builtin الصح:

~~~bash
help printf
~~~

### الأوامر اللي ليها نسختين

[[printf]] و [[echo]] و [[test]] و [[[]] و [[kill]] و [[pwd]] و [[true]] و [[false]].

**ليه؟** الـ builtin أسرع (مش بيفتح عملية جديدة)، بس البرنامج لازم يفضل موجود عشان [[find -exec]] و [[xargs]] يقدروا ينادوه (دول بينادوا برامج مش builtins).

---

## ٤. تتخطّى الترتيب

~~~bash
alias ls="ls --color=always"
~~~

ودلوقتي كل [[ls]] فيها ألوان. طب لو عايز الأصلي مرة واحدة؟

| تكتب | بيشغّل |
|---|---|
| [[ls]] | الـ alias لو موجود، زي [[ls --color=auto]] |
| [[\ls]] | يتخطى الـ alias |
| [[command ls]] | يتخطى alias و function |
| [[builtin pwd]] | نسخة bash الداخلية بالذات، حتى لو فيه function بنفس الاسم |
| [[/usr/bin/ls]] | الملف ده بالظبط، من غير alias ولا بحث في الـ PATH |

الشرطة المايلة [[\]] قبل الاسم أسهل واحدة وبتتنسى كتير.

---

## ٥. [[help]] بتفاصيله

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ help -d cd pwd
cd - Change the shell working directory.
pwd - Print the name of the current working directory.
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[help]] | قايمة كل الـ builtins |
| [[help cd]] | الشرح الكامل لأمر داخلي واحد |
| [[help -d cd]] | سطر الوصف بس |
| [[help -s cd]] | سطر الاستخدام بس |

### وحتى الرموز ليها شرح

~~~bash
help "[["
help for
help test
~~~

القوسين المربعين المزدوجين و [[for]] و [[test]] كلهم ليهم صفحات في [[help]]. ودي معلومة بتوفّر وقت: كتير بيدوّروا على شرحهم في جوجل وهم موجودين جوه [[help]] نفسه.

---

## ٦. [[type]] و [[which]] و [[command -v]]

~~~text اتشغّل فعلًا (ubuntu:24.04 مع صفحات man، bash 5.2.21)
$ command -v ls
/usr/bin/ls
~~~

| الأداة | بتشوف | ده إيه |
|---|---|---|
| [[type]] | الكل | builtin في bash |
| [[command -v]] | الكل، سطر واحد | builtin، ومعيار POSIX |
| [[which]] | **ملفات بس** | برنامج خارجي |

### في السكربتات استخدم [[command -v]]

~~~bash
if command -v git >/dev/null 2>&1; then
    echo "git موجود"
else
    echo "سطّب git الأول"
    exit 1
fi
~~~

**ليه مش [[which]]؟**

- مش مضمون يكون متسطب (في صور Docker صغيرة مش موجود).
- بيشوف الملفات بس، فـ [[which cd]] بيفشل برغم إن [[cd]] شغال.
- ناتجه مش موحّد بين الأنظمة.

---

## ٧. على ويندوز

جرّبنا في Git Bash:

~~~text اتشغّل فعلًا (Git Bash على ويندوز 11)
$ for c in help type compgen man; do printf "%-9s : " "$c"; if type -t "$c" >/dev/null; then echo موجود; else echo "مش موجود"; fi; done
help      : موجود
type      : موجود
compgen   : موجود
man       : مش موجود
$ type -t cd
builtin
$ type -t ls
file
~~~

**الأدوات دي كلها جوه bash نفسه**، فهي شغالة في أي مكان فيه bash — Git Bash أو WSL أو ماك أو لينكس. أما [[man]] فبرنامج منفصل، وده اللي مش موجود.

---

## الخلاصة

- bash بيدوّر بالترتيب: alias ← keyword ← function ← builtin ← ملف.
- [[type -t]] بيقول النوع في كلمة، و [[type -a]] بيقول كل الأماكن.
- [[man cd]] بيفشل لأن [[cd]] builtin؛ شرحه في [[help cd]].
- [[printf]] و [[echo]] موجودين **كـ builtin وكملف**، واللي بيتنفّذ هو الـ builtin — فـ [[man printf]] مش بيشرح اللي بيشتغل عندك.
- [[\ls]] أو [[command ls]] بيتخطوا الـ alias.
- في السكربتات استخدم [[command -v]] مش [[which]].
- [[help]] شغال حتى مع الرموز (القوسين المربعين المزدوجين)، و [[help for]] كمان: نحو bash متشرح جوه bash.`,
          lines: [
            R`[[type]] بيقولك الاسم ده هيتنفّذ إزاي، و [[-t]] بتختصر الإجابة لكلمة واحدة لكل اسم: [[cd]] طلع [[builtin]] (جوه bash)، و [[ls]] طلع [[file]] (برنامج في الـ PATH)، و [[if]] طلع [[keyword]] (جزء من لغة bash نفسها). النوع بيقولك فين الشرح: [[help]] للأولاني و [[man]] للتاني.`,
            R`[[-a]] بتطبع **كل** الأماكن اللي فيها الاسم ده بالترتيب اللي bash بيدوّر بيه، مش أول واحد بس. مع [[printf]] بيطلع [[shell builtin]] الأول وبعدين [[/usr/bin/printf]]، يعني فيه نسختين والـ builtin هو اللي بيتنفّذ، فشرحه في [[help]] مش [[man]].`,
            R`[[help]] بيطبع شرح الأوامر الداخلية في bash، اللي أغلبها ملهاش صفحة man خالص ([[man cd]] مش هيلاقي حاجة). الشرح فيه سطر الاستخدام وكل الـ options وكود الخروج.`,
            R`[[-d]] بتطبع سطر الوصف بس لكل اسم، زي [[whatis]] بس للـ builtins، وينفع تديها أكتر من اسم في نفس الأمر. مفيد لما تشوف builtin مش عارفه وعايز تعرف هو إيه في ثانية.`,
            R`[[command -v]] بيطبع هيتنفّذ إيه لما تكتب الاسم ده (هنا [[/usr/bin/ls]])، ولو الأمر مش موجود مبيطبعش حاجة وبيرجّع كود غير صفر. وده اللي بتستخدمه في سكربت تتأكد إن أمر متسطب: [[command -v docker >/dev/null || echo "مش متسطب"]]. وهو معيار POSIX فبيشتغل في أي صدفة، عكس [[which]].`
          ],
          ref: [
            { t: R`bash(1): SHELL BUILTIN COMMANDS (type و help و hash و command)`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`Bash manual: Command Search and Execution`, url: "https://www.gnu.org/software/bash/manual/html_node/Command-Search-and-Execution.html" },
          ],
          pre: [
            "bash/which / type",
            "bash/alias و .bashrc",
            "bash/function",
          ],
        },

        {
          cmd: "compgen",
          title: "اطبع كل حاجة الشيل عارفها",
          desc: R`[[compgen]] هو المحرك اللي ورا زرار Tab. وتقدر تناديه بنفسك عشان **تطبع** قوايم كاملة بدل ما تلف عليها بالزرار.

[[compgen -c]] كل الأوامر اللي الشيل يعرف يشغّلها (أوامر وbuiltins وaliases وfunctions).
[[compgen -b]] الأوامر الداخلية (builtins) بس.
[[compgen -k]] الكلمات المحجوزة في اللغة ([[if]] و [[for]] و [[case]]...).
[[compgen -a]] الـ aliases.
[[compgen -A function]] الدوال المعرّفة.
[[compgen -v]] المتغيرات.
[[compgen -e]] متغيرات البيئة بس.

وكلهم بياخدوا بادئة: [[compgen -c ssh]] بيطلّع الأوامر اللي بتبدأ بـ [[ssh]].

**الاستعمال العملي:** «أنا عارف إن فيه أمر بيبدأ بـ [[sys]]... إيه هو؟»

[[compgen -c sys | sort -u]]

ودي أسرع من Tab لما القايمة طويلة، ولأنها بتطبع نص عادي تقدر تعمل عليها [[grep]] و [[wc]] و [[sort]].

> و [[compgen]] builtin، يعني شغال في Git Bash و WSL والماك ولينكس من غير تسطيب.`,
          example: R`compgen -b | wc -l
compgen -c | wc -l
compgen -k | tr '\n' ' '
compgen -c ch | sort -u | head -8
compgen -v | head -5`,
          mac: ["both", "شغال على الماك كمان، بس bash 3.2 بتاع الماك عدد الـ builtins فيه أقل."],
          try: R`اعرف كام أمر الشيل عندك يقدر يشغّله بـ [[compgen -c | sort -u | wc -l]]. وبعدين دوّر على كل الأوامر اللي فيها كلمة [[zip]] بـ [[compgen -c | grep zip]].`,
          practice: [
            { lvl: 'سريع', t: R`**بيانات حقيقية:** اطبع كل الأوامر اللي بتبدأ بـ [[apt]] بـ [[compgen -c apt | sort -u]].`, done: R`على ubuntu:24.04 طلّع [[apt]] و [[apt-cache]] و [[apt-cdrom]] و [[apt-config]] و [[apt-get]] و [[apt-key]] و [[apt-mark]]، يعني نفس اللي Tab-Tab كان هيعرضه بس في لستة تقدر تعمل عليها [[grep]] و [[wc]].`, sol: R`~~~bash
compgen -c apt | sort -u
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، يوزر root)
$ compgen -c apt | sort -u
apt
apt-cache
apt-cdrom
apt-config
apt-get
apt-key
apt-mark
~~~

**ليه كده:**
- [[compgen -c PREFIX]] بيطبع كل الأوامر (ملفات في الـ PATH و builtins ودوال و aliases) اللي بتبدأ بالـ PREFIX، نفس اللي Tab-Tab بيعرضه.
- [[sort -u]]: [[/bin]] و [[/usr/bin]] الاتنين في الـ PATH والأول رابط للتاني، فكل اسم بيطلع مرتين من غيره.

**الغلطة الشائعة:** تعد الأوامر بـ [[compgen -c | wc -l]] من غير [[sort -u]] وتطلع برقم ضعف الحقيقي تقريبًا (التمرين التالت بيبيّن الفرق بالأرقام).` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** قارن [[compgen -u]] (اليوزرز) بأول حقل في [[/etc/passwd]]: [[diff <(compgen -u | sort) <(cut -d: -f1 /etc/passwd | sort)]].`, done: R`[[diff]] مطبعش حاجة و [[echo $?]] طبع 0، يعني [[compgen -u]] بيقرا نفس الملف. وبنفس الطريقة [[compgen -g]] للجروبات و [[compgen -e]] للمتغيرات المصدّرة.`, sol: R`~~~bash
diff <(compgen -u | sort) <(cut -d: -f1 /etc/passwd | sort); echo "exit=$?"
compgen -u | wc -l
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، يوزر root)
$ diff <(compgen -u | sort) <(cut -d: -f1 /etc/passwd | sort); echo "exit=$?"; compgen -u | wc -l
exit=0
19
~~~

**ليه كده:**
- [[<( )]] (process substitution) بيخلّي ناتج أمر يبان لـ [[diff]] كأنه ملف.
- [[diff]] مطبعش حاجة وخرج بـ 0: نفس الـ ١٩ اسم في الاتنين. [[compgen -u]] بيقرا اليوزرز من نفس المصدر.
- [[sort]] على الاتنين عشان [[diff]] بيقارن سطر بسطر بالترتيب.

**الغلطة الشائعة:** على جهاز متوصّل بـ LDAP أو AD، اليوزرز مش كلهم في [[/etc/passwd]]، فالمقارنة دي ممكن تختلف، و [[getent passwd]] هو اللي بيجيب الكل (حسب man getent، متجرّبش هنا).` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[help compgen]] لاقي الحرف اللي بيطبع الدوال بس. اعمل دالة [[f() { :; }]] وجرّبه.`, done: R`[[-A function]] (والسطر الأول في [[help compgen]] فيه كل الحروف: [[-abcdefgjksuv]]). [[compgen -A function]] طبع [[f]] وأي دوال تانية متعرّفة عندك، يعني تقدر تعرف الشيل بتاعك محمّل إيه من [[.bashrc]].`, sol: R`~~~bash
help compgen | head -3
f() { :; }
compgen -A function
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر root، bash 5.2 من سكربت المعمل)
$ help compgen | head -3
compgen: compgen [-abcdefgjksuv] [-o option] [-A action] [-G globpat] [-W wordlist] [-F function] [-C command] [-X filterpat] [-P prefix] [-S suffix] [word]
    Display possible completions depending on the options.
    
$ f() { :; }; compgen -A function
f
mansec
syn
t
what
~~~

**ليه كده:**
- أول سطر في [[help compgen]] فيه كل الخيارات: [[-abcdefgjksuv]] و [[-A action]]. الحروف اختصارات لـ [[-A]] (زي [[-b]] = builtins)، والدوال ملهاش حرف قصير في اللستة دي، فبتتكتب [[-A function]].
- الناتج فيه [[f]] اللي عملناها، وكمان [[mansec]] و [[syn]] و [[t]] و [[what]]: دوال المعمل اللي اتعرّفت قبلها. يعني ده بيقولك الشيل محمّل إيه فعلًا.

**الغلطة الشائعة:** تدوّر على [[-f]] للدوال. [[compgen -f]] معناها **ملفات** (أسماء الملفات في الفولدر)، مش functions.` },
            { lvl: 'تحدي', t: R`**مسألة:** عايز الأوامر اللي ليها builtin وملف في نفس الوقت. جرّب الأول [[compgen -c | sort | uniq -d]] وشوف ليه مش نافع، وبعدين لف على [[compgen -b]] واسأل [[type -P]] عن كل واحد.`, done: R`[[uniq -d]] طلّع مئات الأسامي لأن [[/bin]] و [[/usr/bin]] الاتنين في الـ [[PATH]] و [[/bin]] رابط لـ [[/usr/bin]]، فكل ملف بيتعد مرتين (في المعمل على ubuntu:24.04 بعد [[unminimize]]: [[compgen -c | wc -l]] طلّع 989 و [[sort -u]] طلّع 531). واللوب على [[compgen -b]] طلّع [[[]] و [[echo]] و [[false]] و [[kill]] و [[printf]] و [[pwd]] و [[test]] و [[true]]، و [[type -a echo]] بيأكد إن الـ builtin هو الأول.`, sol: R`~~~bash
compgen -c | wc -l; compgen -c | sort -u | wc -l; compgen -c | sort | uniq -d | wc -l
for b in $(compgen -b); do type -P "$b" > /dev/null && printf "%s " "$b"; done; echo
type -a echo
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، يوزر root)
$ compgen -c | wc -l; compgen -c | sort -u | wc -l; compgen -c | sort | uniq -d | wc -l
989
531
450
$ for b in $(compgen -b); do type -P "$b" > /dev/null && printf "%s " "$b"; done; echo; type -a echo
[ echo false kill printf pwd test true 
echo is a shell builtin
echo is /usr/bin/echo
echo is /bin/echo
~~~

**ليه كده:**
- [[uniq -d]] طلّع 450 اسم متكرر، مش builtins بس: [[/bin]] رابط لـ [[/usr/bin]] والاتنين في الـ PATH، فكل ملف بيتعد مرتين. الفرق بين 989 و 531 من هنا.
- [[type -P NAME]] بيدوّر على **ملف** بالاسم ده بس في الـ PATH (متجاهل الـ builtin). اللوب على الـ ٦١ builtin طلّع اللي ليهم ملف كمان: [[[]] و [[echo]] و [[false]] و [[kill]] و [[printf]] و [[pwd]] و [[test]] و [[true]].
- [[type -a echo]]: الـ builtin الأول، وده اللي بيشتغل لما تكتب [[echo]].

**الغلطة الشائعة:** تفتكر إن [[echo]] في سكربتك هو [[/usr/bin/echo]]. الـ builtin بيكسب، والاتنين بيتعاملوا مع [[-e]] و [[-n]] بشكل مختلف أحيانًا، فلو محتاج سلوك ثابت استخدم [[printf]].` },
            { lvl: 'تحدي', t: R`**ابني:** اعمل دالة [[suggest]] بتطبع أول ٥ أوامر بتبدأ بالحروف اللي اديتهالها: [[suggest() { compgen -c "$1" | sort -u | head -5; }]]، وجرّبها بـ [[suggest ls]].`, done: R`على ubuntu:24.04 طبعت [[ls]] و [[lsattr]] و [[lsblk]] و [[lscpu]] و [[lsipc]]، من غير تكرار ([[sort -u]] شال تكرار [[/bin]] و [[/usr/bin]]). ده Tab-Tab بس في لستة تقدر تكمّل عليها [[grep]].`, sol: R`~~~bash
suggest() { compgen -c "$1" | sort -u | head -5; }
suggest ls
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04 بعد unminimize، يوزر root)
$ suggest() { compgen -c "$1" | sort -u | head -5; }; suggest ls
ls
lsattr
lsblk
lscpu
lsipc
~~~

**ليه كده:**
- [[compgen -c "$1"]] كل الأوامر اللي بتبدأ بالحروف، و [[sort -u]] شال تكرار [[/bin]] و [[/usr/bin]]، و [[head -5]] أول خمسة.
- الـ quotes حوالين [[$1]] عشان لو اديت حاجة فيها مسافة أو [[*]] متتقسمش.

**الغلطة الشائعة:** [[suggest]] من غير argument: [[compgen -c ""]] بيطبع **كل** الأوامر، و [[head -5]] بيطلّع أول خمسة من غير معنى. لو عايزها تبقى صريحة، زوّد [[: "$__{1:?usage: suggest PREFIX}"]] في أولها.` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04)
root@lab:/# compgen -b | wc -l
61
root@lab:/# compgen -c | wc -l
984
root@lab:/# compgen -k | tr '\n' ' '
if then else elif fi case esac for select while until do done in function time { } ! [[ ]] coproc
root@lab:/# compgen -c ch | sort -u | head -8
chage
chattr
chcon
chcpu
chfn
chgpasswd
chgrp
chmem
~~~

**٦١ أمر داخلي، و ٩٨٤ أمر إجمالًا** على صورة أوبونتو فاضية. على جهاز حقيقي الرقم بيبقى أكبر بكتير.

و [[compgen -k]] طلّع كلمات اللغة: دي مش أوامر، دي **نحو** bash. ولاحظ إن القوسين المربعين المزدوجين والأقواس المعقوفة منهم كمان، وده بيفسّر ليه مش هتلاقيلهم ملفات.

و [[compgen -c ch]] طلّع الأوامر اللي بتبدأ بـ [[ch]]: [[chage]] و [[chattr]] و [[chgrp]]... وده اللي Tab بيعمله بالظبط لما تكتب [[ch]] وتدوس Tab مرتين.`,
          deep: {
            why: R`Tab بيوريك الاحتمالات واحد واحد أو في قايمة مؤقتة. [[compgen]] بيطبعها **كنص**، يعني تقدر تعمل عليها [[grep]] و [[sort]] و [[wc]] وتحطها في متغير.

والأهم: بيرد على سؤال «إيه الموجود أصلًا؟» بدل «كمّلي الاسم ده».`,
            how: R`**الأنواع:**

| الـ flag | بيطلّع |
|---|---|
| [[-c]] | كل اسم ينفع تكتبه كأمر: برامج الـ PATH و builtins و aliases و functions |
| [[-b]] | الأوامر الداخلية في bash (builtins)، اللي شرحها في [[help]] |
| [[-k]] | الكلمات المحجوزة في اللغة زي [[if]] و [[for]] و [[done]] |
| [[-a]] | أسامي الـ aliases المعرّفة في الجلسة دي |
| [[-A function]] | أسامي الدوال المعرّفة في الجلسة دي |
| [[-v]] | أسامي كل متغيرات الشيل، العادية والبيئة |
| [[-e]] | المتغيرات المعمول لها [[export]] بس |
| [[-f]] | أسامي الملفات والفولدرات في المكان ده |
| [[-d]] | أسامي الفولدرات بس، من غير الملفات |
| [[-u]] | أسامي كل اليوزرز اللي على الجهاز |
| [[-g]] | أسامي كل الجروبات اللي على الجهاز |
| [[-s]] | أسامي خدمات الشبكة من [[/etc/services]] (زي [[ssh]])، مش خدمات systemd |

**البادئة:**

~~~bash
compgen -c git
compgen -v HO
compgen -d /etc/
~~~

**وصفات عملية:**

~~~bash
# كل الأوامر المتسطبة، مرتبة ومن غير تكرار
compgen -c | sort -u | wc -l

# فيه أمر عن الضغط؟
compgen -c | grep -E 'zip|tar|gz' | sort -u

# كل المتغيرات اللي بتبدأ بـ XDG
compgen -v XDG

# الدوال اللي عرّفتها في .bashrc
compgen -A function

# كل يوزرات النظام
compgen -u
~~~

**الفرق بين [[compgen -c]] و [[ls /usr/bin]]:**

[[compgen -c]] بيشوف **كل حاجة الشيل يقدر يشغّلها**: كل فولدرات الـ PATH، والـ builtins، والـ aliases، والدوال. أما [[ls /usr/bin]] فبيشوف فولدر واحد.

**علاقته بـ Tab:**

Tab بينادي نظام اسمه programmable completion. أساسه [[compgen]]، وفوقه [[complete]] اللي بتعرّف إكمال مخصص لكل أمر. مثلًا [[git <Tab>]] بيكمّل [[commit]] و [[push]] لأن حزمة [[git]] بتسجّل completion خاص بيها.

~~~bash
complete -p git
~~~

بيطبع الإكمال المسجّل لـ [[git]] **لو** حزمة [[bash-completion]] متسطبة. على صورة أوبونتو فاضية جربناها وطلعت:

~~~text
bash: complete: git: no completion specification
~~~

يعني مفيش قاعدة مسجّلة، وعشان كده [[git <Tab>]] هناك بيكمّل أسامي ملفات بس.`,
            when: "لما تسأل «إيه الأوامر الموجودة عن كذا؟»، أو عايز قايمة تعمل عليها pipeline.",
            mistakes: R`تنسى [[sort -u]]. [[compgen -c]] بيكرر الأسامي اللي في أكتر من فولدر في الـ PATH.

وتفتكر إن [[compgen -c]] بيطلّع كل البرامج على الجهاز. هو بيطلّع اللي في الـ PATH بس.

وتستخدمه في سكربت للتأكد إن أداة موجودة. ده شغل [[command -v]].`
          },
          teach: R`## الفكرة

[[compgen]] بيطبع كل حاجة الشيل عارفها: الأوامر، والمتغيرات، وكلمات اللغة. وهو المحرك اللي ورا Tab.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]].

---

## ١. كام أمر داخلي؟

~~~text اتشغّل فعلًا (ubuntu:24.04 فاضية، bash 5.2.21)
$ compgen -b | wc -l
61
~~~

| الحتة | معناها |
|---|---|
| [[compgen -b]] | اطبع كل الـ builtins (سطر لكل واحد) |
| [[\| wc -l]] | عدّ السطور، يعني عدد الـ builtins |

**٦١ أمر جوه bash نفسه.** دول اللي ملهمش صفحات man (درس «help و type -a»).

---

## ٢. كام أمر إجمالًا؟

~~~text اتشغّل فعلًا (ubuntu:24.04 فاضية، bash 5.2.21)
$ compgen -c | wc -l
910
~~~

٩١٠ على **صورة أوبونتو فاضية**. على جهاز فيه أدواتك الرقم بيبقى آلاف.

> ودي الإجابة العملية على «هحفظهم إزاي؟» — **مش هتحفظهم**.

### مع [[sort -u]]

~~~text اتشغّل فعلًا (ubuntu:24.04 فاضية، bash 5.2.21)
$ compgen -c | sort -u | wc -l
489
~~~

**من ٩١٠ لـ ٤٨٩.** الفرق تكرار: [[compgen -c]] بيعدّ الاسم مرة لكل فولدر في الـ PATH فيه نسخة منه، و [[/bin]] في أوبونتو الحديثة رابط لـ [[/usr/bin]]، فكل أمر بيتعدّ مرتين.

---

## ٣. كلمات اللغة

| الحتة | معناها |
|---|---|
| [[compgen -k]] | اطبع الكلمات المحجوزة في اللغة، كلمة في كل سطر |
| [[tr '\n' ' ']] | حوّل السطور لمسافات عشان يبانوا في سطر |

~~~text اتشغّل فعلًا (ubuntu:24.04 فاضية، bash 5.2.21)
$ compgen -k | tr '\n' ' '; echo
if then else elif fi case esac for select while until do done in function time { } ! [[ ]] coproc 
~~~

### دي مش أوامر

دي **نحو** bash. عشان كده:

- مش هتلاقيلهم ملفات في [[/usr/bin]].
- [[type -t if]] بيقول [[keyword]] مش [[file]].
- والقوسين المربعين المزدوجين والأقواس المعقوفة منهم كمان — وده بيفسّر ليه [[man]] مش بيلاقيلهم صفحة بينما [[help]] بيشرحهم.

---

## ٤. دوّر ببادئة

~~~text اتشغّل فعلًا (ubuntu:24.04 فاضية، bash 5.2.21)
$ compgen -c ch | sort -u | head -8
chage
chattr
chcon
chcpu
chfn
chgpasswd
chgrp
chmem
~~~

**ده بالظبط اللي Tab بيعمله** لما تكتب [[ch]] وتدوس Tab مرتين.

والفرق إن هنا الناتج **نص**، فتقدر تعمل عليه pipeline:

~~~bash
compgen -c ch | sort -u | wc -l
compgen -c | grep -E 'zip|tar' | sort -u
~~~

---

## ٥. المتغيرات

~~~text اتشغّل فعلًا (ubuntu:24.04 فاضية، bash 5.2.21)
$ compgen -v | head -5
BASH
BASHOPTS
BASHPID
BASH_ALIASES
BASH_ARGC
~~~

| الـ flag | بيطلّع |
|---|---|
| [[-v]] | **كل** المتغيرات (المحلية والبيئة) |
| [[-e]] | متغيرات البيئة بس |

~~~bash
compgen -v XDG
~~~

بيطلّع اللي بيبدأ بـ [[XDG]] بس.

---

## ٦. جدول كامل

| الـ flag | بيطلّع | مثال |
|---|---|---|
| [[-c]] | كل الأوامر | [[compgen -c git]] |
| [[-b]] | builtins | [[compgen -b]] |
| [[-k]] | كلمات اللغة | [[compgen -k]] |
| [[-a]] | aliases | [[compgen -a]] |
| [[-A function]] | الدوال | [[compgen -A function]] |
| [[-v]] | المتغيرات | [[compgen -v XDG]] |
| [[-e]] | متغيرات البيئة | [[compgen -e]] |
| [[-d]] | فولدرات | [[compgen -d /etc/]] |
| [[-f]] | ملفات وفولدرات | [[compgen -f]] |
| [[-u]] | المستخدمين | [[compgen -u]] |
| [[-g]] | الجروبات | [[compgen -g]] |

---

## ٧. وصفات عملية

### «فيه أمر عن الضغط؟»

~~~bash
compgen -c | grep -E 'zip|tar|gz' | sort -u
~~~

### «الدوال اللي أنا عرّفتها فين؟»

~~~bash
compgen -A function
~~~

وبعدين عشان تشوف كود واحدة:

~~~bash
type اسم_الدالة
~~~

### «إيه الـ aliases اللي شغالة عندي؟»

~~~bash
compgen -a
~~~

---

## ٨. العلاقة بـ Tab

Tab بينادي نظام اسمه **programmable completion**:

~~~text
Tab
 └─→ complete  ←  قواعد إكمال مخصصة لكل أمر (git, docker, ssh...)
       └─→ compgen  ←  المحرك اللي بيولّد القوايم
~~~

عشان كده [[git <Tab>]] بيكمّل [[commit]] و [[push]] مش أسامي ملفات: حزمة [[git]] سجّلت قاعدة خاصة.

~~~text اتشغّل فعلًا (ubuntu:24.04 فاضية، bash 5.2.21)
$ complete -p git
environment: line 1: complete: git: no completion specification
~~~

مفيش قاعدة، لأن حزمة [[bash-completion]] مش متسطبة في الصورة. على جهاز عادي بتكون متسطبة، والناتج بيبقى سطر [[complete -o bashdefault -o default -o nospace -F __git_wrap__git_main git]].

> فلو الإكمال الذكي مش شغال عندك: [[sudo apt install bash-completion]].

---

## الخلاصة

- [[compgen]] بيطبع كل اللي الشيل عارفه، كـ**نص** تقدر تعمل عليه pipeline.
- [[-c]] الأوامر، [[-b]] builtins، [[-k]] كلمات اللغة، [[-v]] المتغيرات.
- كلهم بياخدوا بادئة: [[compgen -c ssh]].
- استخدم [[sort -u]] دايمًا مع [[-c]] عشان التكرار.
- [[compgen -k]] بيفسّر ليه القوسين المربعين المزدوجين و [[for]] ملهمش ملفات.
- Tab بيستخدم [[complete]] فوق [[compgen]]، وعشان كده [[git <Tab>]] بيكمّل أوامر git.
- [[compgen]] builtin، فشغال في Git Bash و WSL والماك من غير تسطيب.`,
          lines: [
            R`[[compgen -b]] بيطبع اسم كل أمر داخلي في bash (builtin) في سطر، و [[|]] بيبعت الليستة لـ [[wc -l]] اللي بيعدّ السطور. في bash 5.2 على ubuntu:24.04 طلعوا 61. دول الأوامر اللي شرحها في [[help]] مش في [[man]].`,
            R`[[-c]] بيطبع كل اسم الشيل يقدر يشغّله: برامج الـ PATH، و builtins، و aliases، و functions، و keywords. والعدد بيختلف من جهاز لجهاز حسب اللي متسطب. وفيه أسامي بتتكرر (زي [[printf]] builtin وملف)، فالعدد ده أكتر شوية من الأوامر المختلفة فعلًا.`,
            R`[[-k]] بيطبع الكلمات المحجوزة في اللغة زي [[if]] و [[then]] و [[done]]، كلمة في كل سطر. و [[tr '\n' ' ']] بيبدّل كل سطر جديد بمسافة، فالليستة كلها تيجي في سطر واحد تقراه مرة واحدة.`,
            R`كلمة بعد [[-c]] بتفلتر على الأوامر اللي بتبدأ بيها، وده بالظبط اللي Tab بيعمله لما تكتب [[ch]] وتضغطه. [[sort -u]] بيرتّب ويشيل التكرار، و [[head -8]] أول ٨ بس. مفيد لما تفتكر أول حروف أمر ومش فاكر الباقي.`,
            R`[[-v]] بيطبع أسامي كل المتغيرات المعرّفة في الجلسة دي، العادية ومتغيرات البيئة، مترتبة أبجديًا. و [[head -5]] أول خمسة بس، وغالبًا هتلاقيهم متغيرات bash نفسه زي [[BASH]] و [[BASHOPTS]] لأن الحروف الكبيرة بتيجي الأول.`
          ],
          ref: [
            { t: R`bash(1): compgen و Programmable Completion`, url: "https://man7.org/linux/man-pages/man1/bash.1.html" },
            { t: R`Bash manual: Programmable Completion Builtins`, url: "https://www.gnu.org/software/bash/manual/html_node/Programmable-Completion-Builtins.html" },
          ],
          pre: [
            "bash/help و type -a",
            "bash/sort و uniq",
            "bash/diff <( ) و comm و cmp",
          ],
        },
        {
          cmd: "--help لأداة مبتعرفهاش ممكن يشغّلها",
          title: "جرّبت node check-all.js --help عشان تعرف الأداة بتعمل إيه، فشغّلت كل الفحوص وكتبت ملفات: الأداة بتعتبر أول argument اسم ومبتعرفش --help. تقرا أولها قبل ما تشغّلها، وتجرّبها في فولدر فاضي، ولما تكتب أداة: --help يطبع الاستخدام ويخرج 0، وأي argument مجهول يخرج 2",
          learn: R`تعرف إن [[--help]] اتفاق بين الأدوات الكبيرة ([[git]] و [[curl]] و [[ls]])، مش قانون، فسكربت داخلي ممكن يعامله كاسم ويشتغل. قبل ما تشغّل أداة مبتعرفهاش: تقرا أولها ([[head]] و [[grep -n process.argv]] أو [[$1]])، أو تشغّلها في فولدر فاضي وتشوف كتبت إيه ([[find . -newer .start]]). ولما تكتب أداة: [[--help]] و [[-h]] يطبعوا الاستخدام ويخرجوا بـ 0، وأي argument مجهول يطبع الاستخدام على stderr ويخرج بـ 2، من غير ما يعمل أي حاجة.`,
          out: R`[[node check-all.js --help]] طبع [[checking bash... done]] لحد [[ps]] وكتب ٤ ملفات [[report-*.txt]]. الأداة المصلّحة: [[--help]] ← الاستخدام و [[exit=0]]، و [[--verbose]] و [[gti]] ← [[unknown argument]] و [[exit=2]] ومن غير ملفات.`,
          desc: R`في المشروع أداة داخلية اسمها [[check-all.js]]. عايز تعرف بتعمل إيه، فكتبت [[node check-all.js --help]] زي ما بتعمل مع أي أمر. بدل ما تطبع طريقة الاستخدام، شغّلت كل الفحوص وكتبت تقارير.
1. **العَرَض:** [[--help]] شغّل الأداة كلها.
2. **السبب:** الأداة بتاخد [[process.argv[2]]] كاسم تاب من غير ما تبص عليه. [[--help]] مطابقش أي تاب، والكود بيرجع لـ «كله» لما مفيش تطابق.
3. **قبل ما تشغّل أداة مش بتاعتك:** [[head -20 tool.js]] و [[grep -n "process.argv" tool.js]] (أو [[$1]] و [[getopts]] في bash، أو [[sys.argv]] و [[argparse]] في Python). أداة فيها [[argparse]] أو [[commander]] أو [[getopts]] غالبًا بتفهم [[--help]]. أداة بتقرا [[argv[2]]] على طول، لأ.
4. **أو جرّبها في فولدر فاضي:** انسخها هناك، وبعد التشغيل [[find . -newer .start]] بيقولك كتبت إيه.
5. **لما تكتب أداة:** [[--help]] و [[-h]] = الاستخدام و exit 0. argument مجهول = الاستخدام على stderr و exit 2، وقبل أي شغل.`,
          example: R`head -5 check-all.js; grep -n "process.argv" check-all.js
mkdir probe && cp check-all.js probe/ && cd probe && touch .start
node check-all.js --help > /dev/null; find . -newer .start -type f
node check-tab.js --help; echo "exit=$?"
node check-tab.js --verbose; echo "exit=$?"
case "$__{1:-}" in -h|--help) usage; exit 0 ;; -*) usage >&2; exit 2 ;; esac`,
          lines: [
            R`أول سطور الملف (فيها غالبًا تعليق الاستخدام)، وأماكن قراية الـ arguments. هنا: [[const only = process.argv[2];]]: أول argument بيتاخد كما هو، من غير أي فحص لـ [[--help]].`,
            R`فولدر فاضي، ونسخة من الأداة، وملف [[.start]] كعلامة وقت. أي ملف أحدث منه = الأداة هي اللي كتبته.`,
            R`[[find . -newer .start -type f]]: الملفات اللي اتعدلت بعد العلامة. هنا ٤ تقارير: الأداة اشتغلت فعلًا.`,
            R`الأداة المصلّحة: بتطبع الاستخدام وتخرج بـ 0.`,
            R`argument مجهول: الاستخدام على stderr، و exit 2، ومفيش أي ملف اتكتب.`,
            R`نفس الفكرة في bash: [[case]] على أول argument قبل أي شغل. [[$__{1:-}]] = فاضي لو مفيش argument (عشان [[set -u]] ميزعقش).`,
          ],
          try: R`انسخ [[check-all.js]] لفولدر فاضي وشغّله بـ [[--help]]، و [[find . -newer .start]] بعدها. وبعدين اقرا السطر اللي فيه [[process.argv]] وقول ليه [[--help]] بقى «كل التابات».`,
          pre: [{ to: "bash/الطريقة: من مهمة لأمر", why: R`[[--help]] و [[man]] للأدوات اللي بتحترم الاتفاق` }, { to: "bash/SYNOPSIS: اقرا سطر الاستخدام", why: R`شكل سطر الاستخدام اللي أداتك هتطبعه` }],
          mac: ["both", "نفس الكلام. و [[find -newer]] موجود في find بتاع الماك."],
          teach: R`## ١. الأداة اللي عملت كده

~~~js check-all.js
// internal tool: node check-all.js [tab]   (runs the checks for one tab, or for all tabs)
const fs = require('fs');
const tabs = ['bash', 'git', 'docker', 'ps'];
const only = process.argv[2];                       // whatever the first argument is
const list = only ? tabs.filter(t => t.includes(only) || only.includes(t)) : tabs;
for (const t of (list.length ? list : tabs)) {
  fs.writeFileSync($__btreport-$__{t}.txt$__bt, $__btchecked $__{t}\n$__bt);
  console.log($__btchecking $__{t}... done (wrote report-$__{t}.txt)$__bt);
}
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، Node 18.19، يوزر sara)
$ node check-all.js --help; ls report-*
checking bash... done (wrote report-bash.txt)
checking git... done (wrote report-git.txt)
checking docker... done (wrote report-docker.txt)
checking ps... done (wrote report-ps.txt)
report-bash.txt
report-docker.txt
report-git.txt
report-ps.txt
~~~

- [[process.argv[2]]] = أول حاجة بعد اسم الملف، أيًا كانت. [[--help]] بقى «اسم تاب».
- الفلتر مطابقش حاجة، و [[list.length ? list : tabs]] رجّع **كل** التابات. يعني أي كلمة غلط (حتى [[gti]] بدل [[git]]) بتشغّل كله.
- هنا الأداة بتكتب تقارير بس. أداة تانية بنفس الشكل ممكن تنشر، أو تمسح، أو تبعت إيميلات.

**الاتفاق مش قانون:** [[git --help]] و [[curl --help]] بيطبعوا مساعدة لأن اللي كتبهم عمل كده. السكربتات الصغيرة الداخلية كتير منها مبيعملش.

## ٢. قبل ما تشغّل: اقرا، أو جرّب في فولدر فاضي

~~~text اتشغّل فعلًا (ubuntu:24.04، Node 18.19، يوزر sara)
$ head -5 check-all.js; grep -n "process.argv" check-all.js
// internal tool: node check-all.js [tab]   (runs the checks for one tab, or for all tabs)
const fs = require('fs');
const tabs = ['bash', 'git', 'docker', 'ps'];
const only = process.argv[2];                       // whatever the first argument is
const list = only ? tabs.filter(t => t.includes(only) || only.includes(t)) : tabs;
4:const only = process.argv[2];                       // whatever the first argument is
~~~

علامات إن الأداة **مش** هتفهم [[--help]]: قراية [[argv[2]]] أو [[$1]] أو [[sys.argv[1]]] مباشرة، ومفيش كلمة [[help]] ولا [[usage]] في الملف ([[grep -c -i "help\|usage" tool.js]]). وعلامات إنها هتفهم: [[argparse]] (Python)، [[commander]] أو [[yargs]] أو [[parseArgs]] (Node)، [[getopts]] (bash).

ولو الملف كبير ومش فاهمه، شغّله في مكان مايضرّش:

~~~text اتشغّل فعلًا (ubuntu:24.04، Node 18.19، يوزر sara)
$ mkdir probe && cp check-all.js probe/ && cd probe && touch .start
node check-all.js --help > /dev/null
find . -newer .start -type f | sort
./report-bash.txt
./report-docker.txt
./report-git.txt
./report-ps.txt
~~~

- [[touch .start]]: ملف وقته «دلوقتي». [[-newer .start]] = أي ملف اتعدل بعده.
- الطريقة دي بتكشف الملفات اللي جوه الفولدر بس. أداة بتكتب في مسار ثابت ([[~/.config]]، داتابيز، API) مش هتبان هنا: لده الكونتينر ([[docker run --rm]]) هو الفولدر الفاضي الحقيقي.
- و [[npx some-tool --help]] بينزّل الحزمة **ويشغّل كودها** حتى لو بس عايز المساعدة. اقرا صفحتها الأول.

## ٣. لما تكتب الأداة: --help وأي حاجة مجهولة

~~~js check-tab.js
// node check-tab.js [tab]   runs the checks for one tab (or all with no argument)
const fs = require('fs');
const tabs = ['bash', 'git', 'docker', 'ps'];
const usage = $__btusage: node check-tab.js [tab]\n  tabs: $__{tabs.join(', ')}\n  no tab = all tabs$__bt;
const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) { console.log(usage); process.exit(0); }
const bad = args.filter(a => a.startsWith('-') || !tabs.includes(a));
if (bad.length || args.length > 1) { console.error($__btunknown argument: $__{bad[0] || args[1]}\n$__{usage}$__bt); process.exit(2); }
for (const t of args.length ? args : tabs) {
  fs.writeFileSync($__btreport-$__{t}.txt$__bt, $__btchecked $__{t}\n$__bt);
  console.log($__btchecking $__{t}... done$__bt);
}
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، Node 18.19، يوزر sara)
$ node check-tab.js --help; echo "exit=$?"
usage: node check-tab.js [tab]
  tabs: bash, git, docker, ps
  no tab = all tabs
exit=0
$ node check-tab.js --verbose; echo "exit=$?"
unknown argument: --verbose
usage: node check-tab.js [tab]
  tabs: bash, git, docker, ps
  no tab = all tabs
exit=2
$ node check-tab.js gti; echo "exit=$?"
unknown argument: gti
usage: node check-tab.js [tab]
  tabs: bash, git, docker, ps
  no tab = all tabs
exit=2
$ node check-tab.js git; echo "exit=$?"
checking git... done
exit=0
~~~

| الحالة | الصح | ليه |
|---|---|---|
| [[--help]] أو [[-h]] | الاستخدام على **stdout**، و exit **0** | المستخدم طلبه، فده نجاح، ويقدر يعمله [[| less]] |
| argument مجهول أو كتير | الاستخدام على **stderr**، و exit **2** | 2 هو الرقم المتعارف عليه لـ «استخدام غلط» (زي [[grep]] و [[ls]] و [[bash]] نفسه) |
| الفحص ده | **قبل** أي شغل | أداة تقع في النص بعد ما كتبت نص الملفات أوحش من أداة متشتغلش خالص |
| مطابقة جزئية ([[includes]]) | لأ: المساواة بس | [[gti]] متشغّلش حاجة. الكلمة الغلط تبقى خطأ مش «كله» |

**وعندنا في المشروع:** [[tools/ci-run.js]] بيقرا أول argument كاسم تاب، فـ [[node tools/ci-run.js --help]] بيشغّل كل الفحوص. محتاج نفس الإصلاح ده (لسه متعملش).

## ٤. اللي اترفض

| البديل | ليه لأ |
|---|---|
| «هجرّب [[--help]] وأشوف» على أداة مش بتاعتك | ده بالظبط اللي شغّل كل حاجة |
| «اللي مش تاب معروف = كله» | أي غلطة إملائية بتبقى أكبر تشغيل ممكن |
| مساعدة بـ exit 1 | السكربتات بتفتكر [[--help]] فشل |`,
          deep: {
            why: R`[[--help]] مش حاجة بيفهمها نظام التشغيل، ده نص عادي بيوصل للبرنامج زي أي argument. البرنامج اللي مبيدوّرش عليه بيتعامل معاه كقيمة. والأدوات الصغيرة بتتكتب بسرعة للحالة السعيدة، فأول argument بيتاخد كما هو، والقيمة اللي مش متوقعة بتروح للـ default، والـ default غالبًا «اعمل كله».`,
            how: R`(١) أداة مش بتاعتك: [[head]] و [[grep -n "argv\|\$1\|getopts\|argparse"]] قبل التشغيل. (٢) مش واضحة: فولدر فاضي و [[touch .start]] و [[find . -newer .start]]، أو [[docker run --rm]] لو ممكن تلمس حاجات بره الفولدر. (٣) أداتك: فحص الـ arguments كلها الأول: [[--help]] ← stdout و 0، مجهول ← stderr و 2، ومساواة مش مطابقة جزئية. (٤) جرّب [[--help]] و [[--bogus]] وكلمة غلط قبل ما تسلّمها.`,
            when: R`سكربت في [[tools/]] أو [[scripts/]] في مشروع استلمته، أو أداة زميل، أو سكربت نزّلته من issue، أو أي أداة بتكتب أو بتنشر أو بتمسح. وكل مرة تكتب أداة حد تاني هيستخدمها.`,
            mistakes: R`- [[--help]] على أداة داخلية من غير ما تقرا أولها.
- [[npx tool --help]] من غير ما تعرف الحزمة.
- أداة بتعتبر القيمة المجهولة «كله».
- [[includes]] أو مطابقة جزئية لأسامي.
- المساعدة على stderr أو بـ exit 1.
- فحص الـ arguments بعد ما الشغل بدأ.`,
          },
          sol: R`اتجرّب في Git Bash على ويندوز بـ Node 24 و bash 5، والأدوات والتابات مخترعة. جملة [[tools/ci-run.js]] من قراية كوده (السطر اللي بيقرا [[process.argv[2]]])، ومتشغّلش بـ [[--help]] عشان ميشغّلش كل الفحوص.`,
          ref: [
            { t: "GNU Coding Standards: --help", url: "https://www.gnu.org/prep/standards/html_node/_002d_002dhelp.html" },
            { t: "Node.js util.parseArgs", url: "https://nodejs.org/api/util.html#utilparseargsconfig" },
            { t: "Bash manual: getopts", url: "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html" },
            { t: "find(1): -newer", url: "https://man7.org/linux/man-pages/man1/find.1.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في [[check-all.js]]، إيه اللي هيحصل مع [[node check-all.js gi]]؟ ومع [[node check-all.js gti]]؟ ومع [[node check-all.js ""]]؟`, done: R`[[gi]] = git بس، [[gti]] = كله، و [[""]] = كله.`, sol: R`~~~bash
node check-all.js gi | cut -d' ' -f2 | tr '\n' ' '; echo
node check-all.js gti | cut -d' ' -f2 | tr '\n' ' '; echo
node check-all.js "" | cut -d' ' -f2 | tr '\n' ' '; echo
~~~

كل تشغيلة في فولدر فاضي فيه نسخة من [[check-all.js]] اللي في الشرح، و [[cut]] بياخد اسم التاب بس من كل سطر.

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، node 18)
$ cd ~/lab/p0; node check-all.js "gi" | cut -d' ' -f2 | tr '\n' ' '; echo
git... 
$ cd ~/lab/p0; node check-all.js "gti" | cut -d' ' -f2 | tr '\n' ' '; echo
bash... git... docker... ps... 
$ cd ~/lab/p0; node check-all.js "" | cut -d' ' -f2 | tr '\n' ' '; echo
bash... git... docker... ps... 
~~~

**ليه كده:**
- **[[gi]]:** الفلتر [[t.includes(only) || only.includes(t)]]. [['git'.includes('gi')]] صح، والباقيين لأ، فـ [[git]] بس.
- **[[gti]]:** مفيش تاب جواه [[gti]]، ولا [[gti]] جواه اسم تاب، فالفلتر رجّع لستة فاضية. السطر [[list.length ? list : tabs]] شاف الفاضية ورجّع **كل** التابات. غلطة إملائية = أكبر تشغيل ممكن.
- **[[""]]:** النص الفاضي في JavaScript قيمته false، فـ [[only ? ... : tabs]] اختار [[tabs]] على طول، يعني كله.

**الغلطة الشائعة:** تفتكر إن [[gti]] هيطلع خطأ «مش لاقي التاب». الكود مفيهوش أي مسار بيطلع خطأ: كل حاجة مش مفهومة بتبقى «كله». ده نفس السبب اللي خلّى [[--help]] يشغّل كله في الشرح.` },
            { lvl: 'تطبيق', t: R`**ابني:** سكربت bash [[backup.sh [-n] DIR]] بينسخ الفولدر لـ [[DIR.bak-YYYYMMDD]]، و [[-n]] dry run. [[-h]]/[[--help]] = الاستخدام و 0، وأي option تاني أو من غير فولدر = الاستخدام على stderr و 2. جرّب الأربع حالات.`, done: R`[[--help]] ← 0، و [[-x]] ← [[unknown option: -x]] و 2، ومن غير arguments ← 2، و [[-n notes]] ← [[would copy notes -> notes.bak-…]] و 0.`, sol: R`~~~bash backup.sh
#!/usr/bin/env bash
# backup.sh [-n] DIR: copy DIR to DIR.bak-YYYYMMDD; -n = only say what would happen
set -euo pipefail
prog=$__{0##*/}
usage() { echo "usage: $prog [-n] DIR"; echo "  copies DIR to DIR.bak-YYYYMMDD; -n = dry run, nothing is written"; }
dry=0
case $__{1:-} in -h|--help) usage; exit 0 ;; esac
while getopts ':n' opt; do
  case $opt in
    n) dry=1 ;;
    *) echo "unknown option: -$OPTARG" >&2; usage >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
(( $# == 1 )) || { usage >&2; exit 2; }
dir=$__{1%/}
[[ -d $dir ]] || { echo "$prog: not a folder: $dir" >&2; exit 2; }
to="$dir.bak-$(date +%Y%m%d)"
if (( dry )); then echo "would copy $dir -> $to"; exit 0; fi
cp -a "$dir" "$to"
echo "copied $dir -> $to"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، bash 5.2؛ فولدر notes فيه ملف واحد)
$ ./backup.sh --help; echo "exit=$?"
usage: backup.sh [-n] DIR
  copies DIR to DIR.bak-YYYYMMDD; -n = dry run, nothing is written
exit=0
$ ./backup.sh -x notes; echo "exit=$?"
unknown option: -x
usage: backup.sh [-n] DIR
  copies DIR to DIR.bak-YYYYMMDD; -n = dry run, nothing is written
exit=2
$ ./backup.sh; echo "exit=$?"
usage: backup.sh [-n] DIR
  copies DIR to DIR.bak-YYYYMMDD; -n = dry run, nothing is written
exit=2
$ ./backup.sh -n notes; echo "exit=$?"; ls -d notes*
would copy notes -> notes.bak-20261224
exit=0
notes
$ ./backup.sh notes; echo "exit=$?"; ls -d notes*
copied notes -> notes.bak-20261224
exit=0
notes
notes.bak-20261224
~~~

**ليه كده:**
- **[[case $__{1:-} in -h|--help)]] قبل [[getopts]]:** [[getopts]] مبيفهمش الخيارات الطويلة زي [[--help]]، فبنمسكها الأول بإيدنا. [[$__{1:-}]] بيمنع [[set -u]] يزعق لو مفيش arguments.
- **الاستخدام على stdout و 0 مع [[--help]]:** المستخدم طلبه، فده نجاح.
- **[[getopts ':n']]:** الـ [[:]] في الأول بتخلّي [[getopts]] ميطبعش رسالته هو، ويحط الحرف المجهول في [[OPTARG]]، فبنطبع رسالتنا ([[unknown option: -x]]) والاستخدام على stderr و 2.
- **[[(( $# == 1 ))]]:** من غير فولدر أو بأكتر من واحد: الاستخدام على stderr و 2.
- **[[-n]]:** بيطبع [[would copy]] ويخرج قبل [[cp]]، و [[ls -d notes*]] بيأكد إن مفيش نسخة اتعملت. التشغيلة العادية بعدها عملت [[notes.bak-20261224]].
- كل الفحوص **قبل** أي نسخ.

**الغلطة الشائعة:** تفحص [[-n]] بـ [[[ "$1" = -n ]]] وبعدين تاخد [[$2]] كفولدر. ساعتها [[backup.sh notes -n]] هيعتبر [[-n]] اسم فولدر، و [[backup.sh -x notes]] هيعدّي من غير رسالة. [[getopts]] بيتعامل مع كل ده.` },
            { lvl: 'تحدي', t: R`**دوّر بنفسك:** من وثائق Node، اكتب [[check-tab.js]] تاني بـ [[util.parseArgs]] بدل الفحص اليدوي، بحيث [[--help]] شغال، و [[--verbose]] مجهول يطلع خطأ. إيه الخطأ اللي [[parseArgs]] بيرميه لوحده مع option مجهول؟`, done: R`[[--help]] بيطبع الاستخدام، و [[--verbose]] بيطلع [[ERR_PARSE_ARGS_UNKNOWN_OPTION]] وانت مسكته وطلعت بـ 2.`, sol: R`~~~js check-tab.js (بـ util.parseArgs)
// node check-tab2.js [--help] [tab]   same tool, arguments parsed by util.parseArgs (Node 18.3+)
const fs = require('fs');
const { parseArgs } = require('util');
const tabs = ['bash', 'git', 'docker', 'ps'];
const usage = $__btusage: node check-tab2.js [--help] [tab]\n  tabs: $__{tabs.join(', ')}\n  no tab = all tabs$__bt;
let parsed;
try {
  parsed = parseArgs({ options: { help: { type: 'boolean', short: 'h' } }, allowPositionals: true });
} catch (e) {
  console.error($__bt$__{e.code}: $__{e.message}\n$__{usage}$__bt);
  process.exit(2);
}
if (parsed.values.help) { console.log(usage); process.exit(0); }
const pos = parsed.positionals;
if (pos.length > 1 || (pos.length && !tabs.includes(pos[0]))) { console.error($__btunknown tab: $__{pos.join(' ')}\n$__{usage}$__bt); process.exit(2); }
for (const t of pos.length ? pos : tabs) {
  fs.writeFileSync($__btreport-$__{t}.txt$__bt, $__btchecked $__{t}\n$__bt);
  console.log($__btchecking $__{t}... done$__bt);
}
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، node 18؛ الملف في المعمل اسمه check-tab2.js عشان يفضل جنب النسخة اليدوية)
$ node check-tab2.js --help; echo "exit=$?"
usage: node check-tab2.js [--help] [tab]
  tabs: bash, git, docker, ps
  no tab = all tabs
exit=0
$ node check-tab2.js --verbose; echo "exit=$?"
ERR_PARSE_ARGS_UNKNOWN_OPTION: Unknown option '--verbose'. To specify a positional argument starting with a '-', place it at the end of the command after '--', as in '-- "--verbose"
usage: node check-tab2.js [--help] [tab]
  tabs: bash, git, docker, ps
  no tab = all tabs
exit=2
$ node check-tab2.js git; echo "exit=$?"; node check-tab2.js gti; echo "exit=$?"
checking git... done
exit=0
unknown tab: gti
usage: node check-tab2.js [--help] [tab]
  tabs: bash, git, docker, ps
  no tab = all tabs
exit=2
~~~

**ليه كده:**
- **[[parseArgs({ options, allowPositionals: true })]]:** بتعرّف الخيارات اللي تقبلها بس ([[help]] و [[-h]] اختصاره). [[allowPositionals]] عشان اسم التاب (من غير [[-]]) يتقبل.
- **الخطأ:** مع خيار مش متعرّف، [[parseArgs]] بيرمي exception الـ [[code]] بتاعه [[ERR_PARSE_ARGS_UNKNOWN_OPTION]] ورسالته فيها اسم الخيار. ده الافتراضي ([[strict: true]]).
- **[[try/catch]]:** مسكنا الخطأ وطبعنا الكود والرسالة والاستخدام على stderr وخرجنا بـ 2. من غيره node كان هيطبع stack trace ويخرج بـ 1.
- **التاب نفسه:** [[parseArgs]] مبيعرفش أسماء التابات، فلسه فاحصينها بالمساواة ([[tabs.includes]] على اللستة)، و [[gti]] اترفض.

**الغلطة الشائعة:** تحط [[strict: false]] عشان «الأداة متقعش». ساعتها [[--verbose]] بيعدّي من غير خطأ، ونرجع للمشكلة اللي في الشرح: كلام مش مفهوم بيعدّي ساكت (حسب توثيق Node لـ [[util.parseArgs]]، متجرّبش هنا).` },
          ],
        },
      ]
    }
]);
