// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "مشروع: أداة صلاحيات",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`فاحص [[.env]] لكل مشاريعك`, what: R`سطر [[find]] واحد (أو سكربت صغير) بيلف على [[~/projects]] ويطبع كل [[.env]] و [[*.pem]] صلاحيته مش 600 بـ [[-printf '%m %p\n']]، ويستبعد [[node_modules]] و [[.git]]. من درس «find بشروط الصلاحيات».`, done: R`ملف [[.env]] بـ 644 بيطلع في سطر زي [[644 /home/you/projects/app/.env]]، وبعد [[chmod 600]] عليه مبيطلعش، وملف جوه [[node_modules]] عمره ما بيظهر.`, sol: R`سطر واحد:

~~~bash
find ~/projects \( -name node_modules -o -name .git \) -prune -o -type f \( -name .env -o -name '*.pem' \) ! -perm 600 -printf '%m %p\n'
~~~

**هتشوف إيه:** فولدر تجربة فيه [[app/.env]] بـ 644، ونسخة منه جوه [[node_modules]] وجوه [[.git]] بـ 644 برضه، و [[api/certs/server.pem]] بـ 640، و [[site/.env]] بـ 600. السطر طلّع اتنين بس، وبعد [[chmod 600]] الـ [[.env]] اختفى:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ find ~/projects \( -name node_modules -o -name .git \) -prune -o -type f \( -name .env -o -name '*.pem' \) ! -perm 600 -printf '%m %p\n'
640 /home/ali/projects/api/certs/server.pem
644 /home/ali/projects/app/.env
$ chmod 600 ~/projects/app/.env
$ find ~/projects \( -name node_modules -o -name .git \) -prune -o -type f \( -name .env -o -name '*.pem' \) ! -perm 600 -printf '%m %p\n'
640 /home/ali/projects/api/certs/server.pem
~~~

**كل جزء بيعمل إيه:**
- **[[\( -name node_modules -o -name .git \) -prune]]:** أي فولدر بالاسم ده [[find]] مبيدخلوش. فالنسختين اللي جوه مظهروش رغم إنهم 644.
- **[[-o]] اللي بعد [[-prune]]:** «أو»، يعني الشروط اللي بعدها على أي حاجة مش فولدر من دول.
- **[[\( -name .env -o -name '*.pem' \)]]:** الأقواس لازم، لأن من غيرها [[! -perm 600]] هتتطبق على [[*.pem]] بس.
- **[[! -perm 600]]:** أي صلاحية غير 600 بالظبط. فـ [[640]] طلعت (الجروب بيقرا المفتاح)، مش بس 644.
- **[[-printf '%m %p\n']]:** الصلاحية والمسار في سطر، سهل تعمله [[sort]] أو [[grep]].

**الغلطة الشائعة:** تنسى [[-printf]] (أو [[-print]]) في الآخر. ساعتها [[find]] بيطبع كل حاجة اتطابقت، **ومنها الفولدرات اللي عملتلها [[-prune]] نفسها**:

~~~text اتشغّل فعلًا (نفس الفولدر، من غير -printf)
$ find ~/projects \( -name node_modules -o -name .git \) -prune -o -type f -name .env | sort
/home/ali/projects/app/.env
/home/ali/projects/app/.git
/home/ali/projects/app/node_modules
/home/ali/projects/site/.env
~~~

[[.git]] و [[node_modules]] ظهروا في الناتج كأنهم ملفات [[.env]]. لما تستخدم [[-prune]]، اكتب الطباعة صريحة في آخر الفرع التاني.` },
        { lvl: 'صغير', t: R`واجهة محترمة لسكربت قديم`, what: R`خد أي سكربت كتبته قبل كده وزوّد له [[usage]] بـ [[<<'EOF']] وحلقة arguments فيها [[-h]] وخيار واحد بقيمة وخيار طويل، والأخطاء على stderr. من درسين «الواجهة و --help» و «حلّل الـ arguments».`, done: R`[[-h]] بيطبع المساعدة و [[echo $?]] بيطبع 0، وخيار مش معروف بيطبع رسالة ومساعدة على stderr و [[echo $?]] بيطبع 2، و [[./script.sh --nope 2>/dev/null]] مبيطبعش حاجة.`, sol: R`السكربت القديم سطر واحد:

~~~bash logsum.sh (القديم)
#!/bin/bash
# logsum.sh: how many ERROR lines in a log file (old version: no options at all)
grep -c ERROR "$1"
~~~

والجديد بنفس الشغل، ومعاه واجهة:

~~~bash logsum.sh (الجديد)
#!/usr/bin/env bash
set -euo pipefail

PATTERN="ERROR"
QUIET=0

usage() {
    cat <<'EOF'
logsum.sh — عدّ سطور نمط معيّن في ملف لوج

  logsum.sh [-p PATTERN] [--quiet] [-h] FILE

  -p PATTERN   النمط اللي بيتعدّ (الافتراضي: ERROR)
  --quiet      اطبع الرقم بس، من غير اسم الملف
  -h, --help   المساعدة دي

  كود الخروج: 0 تمام، 2 خطأ في الاستخدام
EOF
}

while [ $# -gt 0 ]; do
    case "$1" in
        -p)
            [ $# -ge 2 ] || { echo "logsum.sh: -p محتاج نمط" >&2; exit 2; }
            PATTERN=$2; shift 2 ;;
        --quiet) QUIET=1; shift ;;
        -h|--help) usage; exit 0 ;;
        -*) echo "logsum.sh: خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
        *) break ;;
    esac
done

[ $# -eq 1 ] || { echo "logsum.sh: محتاج ملف واحد" >&2; usage >&2; exit 2; }
[ -r "$1" ] || { echo "logsum.sh: مش قادر أقرا: $1" >&2; exit 2; }

n=$(grep -c -- "$PATTERN" "$1" || true)
if [ "$QUIET" -eq 1 ]; then
    echo "$n"
else
    echo "$1: $n سطر فيه $PATTERN"
fi
~~~

**هتشوف إيه:** القديم من غير ملف بيطلّع خطأ [[grep]] غريب، و [[-h]] بيتفهم كخيار لـ [[grep]] نفسه. الجديد [[-h]] بـ 0، والخيار الغلط رسالة ومساعدة على stderr و 2، و [[2>/dev/null]] بيخفي كل حاجة:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ./logsum-old.sh app.log
2
$ ./logsum-old.sh; echo "exit=$?"
grep: : No such file or directory
exit=2
$ ./logsum-old.sh -h </dev/null; echo "exit=$?"
0
exit=1
$ ./logsum.sh app.log
app.log: 2 سطر فيه ERROR
$ ./logsum.sh -p WARN --quiet app.log
1
$ ./logsum.sh -h; echo "exit=$?"
logsum.sh — عدّ سطور نمط معيّن في ملف لوج

  logsum.sh [-p PATTERN] [--quiet] [-h] FILE

  -p PATTERN   النمط اللي بيتعدّ (الافتراضي: ERROR)
  --quiet      اطبع الرقم بس، من غير اسم الملف
  -h, --help   المساعدة دي

  كود الخروج: 0 تمام، 2 خطأ في الاستخدام
exit=0
$ ./logsum.sh --nope; echo "exit=$?"
logsum.sh: خيار مش معروف: --nope
logsum.sh — عدّ سطور نمط معيّن في ملف لوج

  logsum.sh [-p PATTERN] [--quiet] [-h] FILE

  -p PATTERN   النمط اللي بيتعدّ (الافتراضي: ERROR)
  --quiet      اطبع الرقم بس، من غير اسم الملف
  -h, --help   المساعدة دي

  كود الخروج: 0 تمام، 2 خطأ في الاستخدام
exit=2
$ ./logsum.sh --nope 2>/dev/null; echo "exit=$?"
exit=2
$ ./logsum.sh -p; echo "exit=$?"
logsum.sh: -p محتاج نمط
exit=2
$ ./logsum.sh; echo "exit=$?"
logsum.sh: محتاج ملف واحد
logsum.sh — عدّ سطور نمط معيّن في ملف لوج

  logsum.sh [-p PATTERN] [--quiet] [-h] FILE

  -p PATTERN   النمط اللي بيتعدّ (الافتراضي: ERROR)
  --quiet      اطبع الرقم بس، من غير اسم الملف
  -h, --help   المساعدة دي

  كود الخروج: 0 تمام، 2 خطأ في الاستخدام
exit=2
$ ./logsum.sh nofile.log; echo "exit=$?"
logsum.sh: مش قادر أقرا: nofile.log
exit=2
$ ./logsum.sh -p "-v" --quiet app.log
0
~~~

**كل جزء بيعمل إيه:**
- **القديم مع [[-h]]:** [[grep -c ERROR -h]] قرا [[-h]] كخيار بتاعه (مطبعش اسم الملف)، ومفيش ملف، فقرا من الـ stdin. هنا الـ stdin فاضي ([[</dev/null]]) فطبع 0 و 1. في الترمنال كان هيقف مستني تكتب.
- **[[usage]] بـ [[<<'EOF']]:** نص ثابت، فيه سطر الاستخدام والخيارات وأكواد الخروج.
- **[[-p)]] بفحص [[$#]]:** خيار بقيمة، فلازم يبقى بعده argument. و [[-p]] لوحدها رسالة و 2.
- **[[--quiet)]]:** الخيار الطويل، [[shift]] واحدة.
- **[[-*)]] قبل [[*)]]:** أي حاجة بتبدأ بشرطة ومش معروفة = غلط. وأي حاجة تانية ([[*) break]]) = أول اسم ملف، فالحلقة بتقف.
- **[[[ $# -eq 1 ]]] بعد الحلقة:** اللي فاضل لازم يبقى ملف واحد بالظبط.
- **[[grep -c -- "$PATTERN"]]:** الـ [[--]] بيقول لـ [[grep]] «مفيش خيارات بعد كده»، فنمط زي [[-v]] بيتدوّر عليه كنص (آخر سطر: 0) بدل ما يتفهم كخيار.

**الغلطة الشائعة:** تطبع المساعدة على stdout في حالة الغلط. ساعتها [[./logsum.sh --nope > out.txt]] بيكتب المساعدة جوه الملف، والسكربت اللي بيقرا الناتج بياخد نص المساعدة كأنه نتيجة. المساعدة لما تطلبها ([[-h]]) على stdout و 0، ولما تيجي بسبب غلط على stderr و 2.` },
        { lvl: 'متوسط', t: R`[[perm.sh]] كاملة + اختبار`, what: R`جمّع الخمس خطوات في [[perm.sh]] واحدة، واكتب [[test-perm.sh]] بيعمل فولدر تجربة بـ [[mktemp -d]] فيه الحالات التلاتة، ويشغّل الأداة ويتأكد من الأكواد بالترتيب (1 ثم 0 بـ [[--fix]] ثم 0)، ويمسح الفولدر بـ [[trap]]. من كل دروس الوحدة.`, done: R`[[./test-perm.sh]] بيطبع «PASS» لكل حالة و [[echo $?]] بيطبع 0. لو بوّظت عمدًا سطر في [[report]] (مثلًا شيلت [[chmod]])، الاختبار بيطبع «FAIL» عند الحالة اللي اتكسرت و [[echo $?]] بيطبع 1. ومفيش فولدرات تجربة فاضلة في [[/tmp]].`, sol: R`[[perm.sh]] نفسها هي اللي اتجمّعت من الخمس دروس (نفس الملف اللي ناتجه في درس «التقرير والإصلاح»). والاختبار:

~~~bash test-perm.sh
#!/usr/bin/env bash
# test-perm.sh: build the three problem cases in a temp dir, run perm.sh, check exit codes in order
set -uo pipefail

PERM=$__{PERM:-./perm.sh}
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

mkdir -p "$tmp/src"
echo "SECRET=1" > "$tmp/.env";                  chmod 644 "$tmp/.env"
echo "x" > "$tmp/src/app.js";                   chmod 666 "$tmp/src/app.js"
printf '#!/bin/bash\necho hi\n' > "$tmp/build.sh"; chmod 644 "$tmp/build.sh"

fails=0
check() {   # check NAME WANTED-CODE ARGS...
    local name=$1 want=$2 got=0
    shift 2
    "$PERM" "$@" >/dev/null 2>&1 || got=$?
    if [ "$got" -eq "$want" ]; then
        echo "PASS $name (exit $got)"
    else
        echo "FAIL $name: wanted exit $want, got $got"
        fails=$((fails + 1))
    fi
}

check "report finds problems"  1 -d "$tmp"
check "--fix fixes them"       0 -d "$tmp" --fix
check "second run is clean"    0 -d "$tmp"
check "unknown option"         2 --nope

modes=$(stat -c '%a' "$tmp/.env" "$tmp/src/app.js" "$tmp/build.sh" | tr '\n' ' ')
if [ "$modes" = "600 644 755 " ]; then
    echo "PASS modes after fix ($modes)"
else
    echo "FAIL modes after fix: $modes"
    fails=$((fails + 1))
fi

[ "$fails" -eq 0 ]
~~~

**هتشوف إيه:** خمس [[PASS]] و 0. وبعدين نسخة بايظة من [[perm.sh]] (اتشال منها سطر [[chmod]]): [[--fix]] لسه بيرجّع 0 وبيقول «اتصلح»، بس الاختبار مسكها في الحالة التالتة وفي الصلاحيات، و 1. وفولدر الـ [[mktemp]] فاضي بعد التشغيلتين:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ export TMPDIR=~/lab/p2/tmp
$ ./test-perm.sh; echo "exit=$?"
PASS report finds problems (exit 1)
PASS --fix fixes them (exit 0)
PASS second run is clean (exit 0)
PASS unknown option (exit 2)
PASS modes after fix (600 644 755 )
exit=0
$ diff perm.sh perm-broken.sh
50d49
<             chmod "$mode" "$f"
$ PERM=./perm-broken.sh ./test-perm.sh; echo "exit=$?"
PASS report finds problems (exit 1)
PASS --fix fixes them (exit 0)
FAIL second run is clean: wanted exit 0, got 1
PASS unknown option (exit 2)
FAIL modes after fix: 644 666 644 
exit=1
$ ls -A "$TMPDIR" | wc -l
0
$ bash -c 'd=$(mktemp -d); echo "$d"'
/home/ali/lab/p2/tmp/tmp.wawLhxvyWD
~~~

**كل جزء بيعمل إيه:**
- **[[PERM=$__{PERM:-./perm.sh}]]:** الأداة اللي بتتختبر بتيجي من متغيّر، فنقدر نجرّب النسخة البايظة من غير ما نلمس الأصلية.
- **[[mktemp -d]] و [[trap 'rm -rf "$tmp"' EXIT]]:** فولدر جديد لكل تشغيلة، والـ trap بيمسحه في أي خروج، حتى لو الاختبار فشل. [[TMPDIR]] اتغيّر للتجربة بس عشان نعدّ الفولدرات بسهولة؛ من غيره [[mktemp]] بيستخدم [[/tmp]] بنفس الطريقة.
- **[[check NAME CODE ARGS]]:** بيشغّل الأداة، ويقارن الكود باللي متوقعه. و [[|| got=$?]] عشان الكود اللي مش صفر ميوقّفش الاختبار.
- **[[set -uo pipefail]] من غير [[-e]]:** عن قصد. الاختبار لازم يكمّل بعد أول [[FAIL]] عشان يوريك كل اللي اتكسر.
- **فحص الصلاحيات نفسها:** الكود لوحده مش كفاية. النسخة البايظة رجّعت 0 مع [[--fix]] وهي معملتش حاجة، والسطر ده هو اللي قال [[644 666 644]].
- **[[[ "$fails" -eq 0 ]]] آخر سطر:** ده كود خروج الاختبار كله.

**الغلطة الشائعة:** تختبر أكواد الخروج بس. الأداة ممكن ترجّع 0 وتطبع «اتصلح» وهي ماصلحتش حاجة، زي النسخة البايظة هنا. افحص النتيجة الفعلية ([[stat]]) جنب الكود.` },
        { lvl: 'متوسط', t: R`[[perm.sh]] في git hook وفي CI`, what: R`[[pre-commit]] بيشغّل [[perm.sh]] على الريبو ويرفض لو فيه مشاكل، و job في GitHub Actions بيشغّل نفس الأمر على كل push. من درس «التقرير والإصلاح».`, done: R`commit فيه [[.env]] بـ 644 بيترفض محليًا، و push فيه سكربت [[.sh]] مش قابل للتنفيذ بيخلّي الـ job يفشل بنفس رسالة الأداة، وبعد [[--fix]] و [[git add]] و commit الاتنين بيعدّوا ([[git ls-files -s]] بيبيّن [[100755]]). ولو [[.env]] نفسه اتعمله commit، الـ job هيفشل دايمًا (git مبيحفظش 600، فالـ clone بيطلّعه 644)، والحل إنه يخرج من الريبو بـ [[git rm --cached]] و [[.gitignore]].`, sol: R`الـ hook هو نفس اللي في تمرين «التقرير والإصلاح»:

~~~bash .git/hooks/pre-commit
#!/usr/bin/env bash
# pre-commit: refuse the commit when perm.sh finds permission problems in the working tree
if ! ./tools/perm.sh -d . >/dev/null; then
    echo "pre-commit: فيه صلاحيات غلط. شغّل: ./tools/perm.sh -d . --fix" >&2
    exit 1
fi
~~~

والـ job:

~~~yaml .github/workflows/perm.yml
name: perm
on: [push]
jobs:
  perm:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: permissions
        run: bash tools/perm.sh -d .
~~~

**هتشوف إيه:** ريبو فيه [[deploy.sh]] بـ 644. الـ hook رفض الـ commit. عدّيناه بـ [[--no-verify]] (زي ما أي حد ممكن يعمل)، فالسكربت اتعمله push بـ [[100644]]. وعشان نشوف اللي الـ job هيعمله، عملنا اللي هو بيعمله بالظبط: clone جديد من الريبو، وبعدين سطر [[run:]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43.0، ريبو bare محلي مكان GitHub، يوزر ali)
$ cat .github/workflows/perm.yml
name: perm
on: [push]
jobs:
  perm:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: permissions
        run: bash tools/perm.sh -d .
$ git add -A && git commit -q -m "add deploy"; echo "exit=$?"
pre-commit: فيه صلاحيات غلط. شغّل: ./tools/perm.sh -d . --fix
exit=1
$ git commit -q --no-verify -m "add deploy"; echo "exit=$?"
exit=0
$ git ls-files -s deploy.sh tools/perm.sh | awk '{print $1, $4}'
100644 deploy.sh
100755 tools/perm.sh
$ git push -q origin main 2>&1; echo "exit=$?"
exit=0
--- what the CI job does: a fresh checkout, then the run: line
$ git clone -q ~/lab/p3/origin.git ~/lab/p3/ci1 && cd ~/lab/p3/ci1 && bash tools/perm.sh -d .; echo "exit=$?"
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  ./deploy.sh
فيه 1 مشكلة. شغّل بـ --fix عشان تتصلح.
exit=1
$ ./tools/perm.sh -d . --fix; echo "exit=$?"
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  ./deploy.sh  -> 755
اتصلح: 1
exit=0
$ git status --short
 M deploy.sh
$ git diff deploy.sh
diff --git a/deploy.sh b/deploy.sh
old mode 100644
new mode 100755
$ git add deploy.sh && git commit -q -m "deploy.sh executable"; echo "exit=$?"
exit=0
$ git ls-files -s deploy.sh | awk '{print $1, $4}'
100755 deploy.sh
$ git push -q origin main 2>&1; echo "exit=$?"
exit=0
$ git clone -q ~/lab/p3/origin.git ~/lab/p3/ci2 && cd ~/lab/p3/ci2 && bash tools/perm.sh -d .; echo "exit=$?"
نضيف: مفيش مشاكل في .
exit=0
~~~

الـ clone الأول فشل بنفس رسالة الأداة و 1، فالـ job كان هيبقى أحمر. وبعد [[--fix]] و commit و push، الـ clone الجديد «نضيف» و 0.

**وفيه حاجة الـ hook مش هيقولهالك:** commit فيه [[.env]] بـ 600 عدّى من الـ hook، بس في الـ clone الجديد [[.env]] بقى 644 والـ job فشل:

~~~text اتشغّل فعلًا (نفس الريبو)
$ git add .env && git commit -q -m "add .env"; echo "exit=$?"
exit=0
$ git push -q origin main 2>&1; echo "exit=$?"
exit=0
$ git clone -q ~/lab/p3/origin.git ~/lab/p3/ci3 && cd ~/lab/p3/ci3 && stat -c "%a %n" .env && bash tools/perm.sh -d .; echo "exit=$?"
644 .env
أسرار مكشوفة (المفروض 600):
  644  ./.env
فيه 1 مشكلة. شغّل بـ --fix عشان تتصلح.
exit=1
$ git rm -q --cached .env && echo ".env" >> .gitignore && git add .gitignore && git commit -q -m "stop tracking .env"; echo "exit=$?"
exit=0
$ git push -q origin main 2>&1; git clone -q ~/lab/p3/origin.git ~/lab/p3/ci4 && cd ~/lab/p3/ci4 && ls -a && bash tools/perm.sh -d .; echo "exit=$?"
.
..
.git
.github
.gitignore
deploy.sh
tools
نضيف: مفيش مشاكل في .
exit=0
~~~

**كل جزء بيعمل إيه:**
- **git بيحفظ بت التنفيذ بس:** [[git ls-files -s]] بيبيّن [[100644]] أو [[100755]]، ومفيش غيرهم. فلما [[perm.sh --fix]] عمل [[chmod 755]]، git شاف تغيير ([[old mode 100644]] و [[new mode 100755]]) ولازم [[git add]] و commit عشان يوصل لأي clone.
- **و 600 مش بيتحفظ خالص:** أي clone بيعمل الملفات بالـ umask (644 هنا). فـ [[.env]] اللي اتعمله commit هيطلع 644 في CI كل مرة مهما عملت. ومشكلته الحقيقية مش الصلاحية: السر نفسه اتحط في الريبو. الحل [[git rm --cached .env]] و [[.gitignore]]، وبعدها الـ job عدّى.
- **[[actions/checkout@v4]] ثم [[bash tools/perm.sh -d .]]:** نفس اللي عملناه بإيدينا: clone وتشغيل. [[bash]] قبل اسم السكربت عشان الـ job ميقعش لو [[perm.sh]] نفسها فقدت بت التنفيذ.
- **ليه الاتنين:** الـ hook بيمسك الغلط بدري على جهازك، بس بيتعدّى بـ [[--no-verify]] ومش بيتنسخ مع الريبو. الـ job بيتشغّل على كل push مهما حصل.

ملف الـ workflow ده متشغّلش على GitHub هنا؛ اللي اتشغّل هو نفس خطواته على clone محلي. شكل الملف من توثيق GitHub Actions.

**الغلطة الشائعة:** تصلّح بـ [[chmod +x]] وتعمل push من غير [[git add]]. على جهازك السكربت شغال، والـ job لسه أحمر، لأن الـ commit فيه [[100644]]. بعد أي [[chmod]] بص على [[git status]]: لازم تشوف [[M]] جنب الملف.` },
        { lvl: 'كبير', t: R`[[perm-audit]] لسيرفر بالرجوع`, what: R`نسخة سيرفر من الأداة: بتقرا الفولدرات من ملف [[/etc/perm-audit.conf]]، وبتستبعد أنماط من [[.permignore]]، وبتدوّر كمان على setuid جديد (تقارن بلستة محفوظة). [[--fix]] بيكتب الصلاحيات القديمة الأول في ملف رجوع ([[stat -c '%a %n']]) و [[--restore FILE]] بيرجّعها. [[set -euo pipefail]]، والأسامي بـ [[-print0]]، وكل تشغيلة سطر في لوج بالوقت وعدد المشاكل. من الوحدة دي ومن دروس «trap» و «mktemp».`, done: R`[[--fix]] ثم [[--restore]] بيرجّع [[stat -c %a]] لكل ملف زي ما كان بالظبط. ملف اسمه فيه مسافة أو سطر جديد بيتصلح صح. برنامج setuid جديد بيطلع كتحذير. وتشغيلها مرتين ورا بعض بـ [[--fix]] التانية بتقول «نضيف» و [[echo $?]] بيطبع 0، واللوج فيه سطرين.`, ext: R`زوّد [[--json]] عشان أداة مراقبة تقراه، وشغّلها من systemd timer كل يوم وابعت التقرير لما يبقى فيه مشاكل بس.`, sol: R`~~~bash /usr/local/sbin/perm-audit
#!/usr/bin/env bash
# perm-audit: server version of perm.sh. Folders from a conf file, ignore patterns per folder,
# warns about new setuid programs, --fix writes a restore file first, --restore FILE undoes it,
# and every audit run appends one line to the log.
set -euo pipefail

CONF=$__{PERM_AUDIT_CONF:-/etc/perm-audit.conf}
LOG=$__{PERM_AUDIT_LOG:-/var/log/perm-audit.log}
STATE=$__{PERM_AUDIT_STATE:-/var/lib/perm-audit}
FIX=0
RESTORE=""
BASELINE=0

usage() {
    cat <<'EOF'
perm-audit — فحص صلاحيات السيرفر

  perm-audit [--fix] [--restore FILE] [--update-baseline] [-h]

  --fix               صلّح، بعد ما تكتب الصلاحيات القديمة في ملف رجوع
  --restore FILE      رجّع الصلاحيات من ملف رجوع
  --update-baseline   احفظ برامج setuid الحالية على إنها معروفة
  -h                  المساعدة دي

  الفولدرات: /etc/perm-audit.conf (فولدر في كل سطر)
  الاستثناءات: .permignore جوه كل فولدر (نمط في كل سطر)
  كود الخروج: 0 نضيف، 1 فيه مشاكل أو تحذيرات، 2 خطأ في الاستخدام
EOF
}

while [ $# -gt 0 ]; do
    case "$1" in
        --fix) FIX=1; shift ;;
        --restore)
            [ $# -ge 2 ] || { echo "--restore محتاج ملف" >&2; exit 2; }
            RESTORE=$2; shift 2 ;;
        --update-baseline) BASELINE=1; shift ;;
        -h|--help) usage; exit 0 ;;
        *) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
    esac
done

# --restore: apply the records from the newest to the oldest, so a file fixed twice ends at its first mode
if [ -n "$RESTORE" ]; then
    [ -f "$RESTORE" ] || { echo "ملف الرجوع مش موجود: $RESTORE" >&2; exit 2; }
    mapfile -d '' -t recs < "$RESTORE"
    for ((i = $__{#recs[@]} - 1; i >= 0; i--)); do
        chmod "$__{recs[i]%% *}" -- "$__{recs[i]#* }"
    done
    echo "رجعت $__{#recs[@]} صلاحية من $RESTORE"
    exit 0
fi

[ -r "$CONF" ] || { echo "ملف الإعدادات مش موجود: $CONF" >&2; exit 2; }
mapfile -t dirs < <(grep -v -e '^[[:space:]]*#' -e '^[[:space:]]*$' "$CONF")
[ "$__{#dirs[@]}" -gt 0 ] || { echo "مفيش فولدرات في $CONF" >&2; exit 2; }

mkdir -p "$STATE"
issues=0
fixed=0
warns=0
undo=""
[ "$FIX" -eq 1 ] && undo="$STATE/restore-$(date +%Y%m%d-%H%M%S)-$$.bin"

skip_for() {   # fills SKIP with find tests for .git and DIR/.permignore
    local d=$1 p
    SKIP=( ! -path '*/.git/*' )
    [ -f "$d/.permignore" ] || return 0
    while IFS= read -r p; do
        case $p in ''|'#'*) continue ;; esac
        SKIP+=( ! -path "$d/$p" )
    done < "$d/.permignore"
}

report() {   # report LABEL MODE, NUL-separated names on stdin
    local label=$1 mode=$2 f found=0
    while IFS= read -r -d '' f; do
        if [ "$found" -eq 0 ]; then
            printf '%s (المفروض %s):\n' "$label" "$mode"
            found=1
        fi
        issues=$((issues + 1))
        printf '  %-4s %q' "$(stat -c '%a' -- "$f")" "$f"
        if [ "$FIX" -eq 1 ]; then
            printf '%s %s\0' "$(stat -c '%a' -- "$f")" "$f" >> "$undo"
            chmod "$mode" -- "$f"
            fixed=$((fixed + 1))
            printf '  -> %s' "$mode"
        fi
        printf '\n'
    done
}

live=()
for d in "$__{dirs[@]}"; do
    if [ ! -d "$d" ]; then
        echo "تحذير: فولدر مش موجود: $d"
        warns=$((warns + 1))
        continue
    fi
    live+=("$d")
    skip_for "$d"
    report "ملفات الكل يقدر يكتب فيها في $d" 644 \
        < <(find "$d" -type f -perm -o+w "$__{SKIP[@]}" -print0)
    report "أسرار مكشوفة في $d" 600 \
        < <(find "$d" -type f \( -name '.env' -o -name '*.pem' -o -name 'id_rsa' \) ! -perm 600 "$__{SKIP[@]}" -print0)
    report "سكربتات مش قابلة للتنفيذ في $d" 755 \
        < <(find "$d" -type f -name '*.sh' ! -perm -u+x "$__{SKIP[@]}" -print0)
done

# setuid: compare what is there now with the saved list
base="$STATE/setuid.list"
now=()
[ "$__{#live[@]}" -eq 0 ] || mapfile -d '' -t now < <(find "$__{live[@]}" -type f -perm -4000 -print0 | sort -z)
if [ "$BASELINE" -eq 1 ] || [ ! -f "$base" ]; then
    : > "$base"
    [ "$__{#now[@]}" -eq 0 ] || printf '%s\0' "$__{now[@]}" > "$base"
    echo "اتحفظت لستة setuid: $__{#now[@]} برنامج"
else
    while IFS= read -r -d '' f; do
        printf 'تحذير: setuid جديد: %q\n' "$f"
        warns=$((warns + 1))
    done < <(comm -z -13 "$base" <([ "$__{#now[@]}" -eq 0 ] || printf '%s\0' "$__{now[@]}"))
fi

printf '%s fix=%d issues=%d fixed=%d warns=%d\n' "$(date '+%F %T')" "$FIX" "$issues" "$fixed" "$warns" >> "$LOG"

if [ "$issues" -eq 0 ] && [ "$warns" -eq 0 ]; then
    echo "نضيف"
    exit 0
fi
if [ "$FIX" -eq 1 ] && [ "$warns" -eq 0 ]; then
    echo "اتصلح: $fixed. ملف الرجوع: $undo"
    exit 0
fi
[ "$fixed" -eq 0 ] || echo "اتصلح: $fixed. ملف الرجوع: $undo"
[ "$issues" -eq "$fixed" ] || echo "فيه $((issues - fixed)) مشكلة. شغّل بـ --fix."
[ "$warns" -eq 0 ] || echo "فيه $warns تحذير محتاج إيدك (البرنامج ده المفروض يبقى setuid؟)"
exit 1
~~~

**هتشوف إيه:** سيرفر تجربة (ubuntu:24.04، root). فيه [[/srv/app]] فيه [[.env]] بـ 666، وملف [[my key.pem]] (فيه مسافة) بـ 644، وسكربت اسمه فيه سطر جديد بـ 644، وملف cache بـ 666 متستثني في [[.permignore]]. وفيه كمان [[/opt/tools/helper]] عليه setuid:

~~~text اتشغّل فعلًا (docker run --rm ubuntu:24.04، root)
$ cat /etc/perm-audit.conf /srv/app/.permignore
# folders perm-audit checks
/srv/app
/opt/tools
cache/*
$ find /srv/app /opt/tools -type f -printf "%m %p\0" | sort -z | tr "\0" "\n"
4755 /opt/tools/helper
644 /srv/app/.permignore
644 /srv/app/bin/run
me.sh
644 /srv/app/my key.pem
666 /srv/app/.env
666 /srv/app/cache/page.html
755 /srv/app/bin/good.sh
~~~

[[--fix]] مرتين ورا بعض: الأولى صلّحت ٤ وحفظت لستة setuid (أول تشغيلة)، والتانية «نضيف» و 0، واللوج سطرين:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ perm-audit --fix; echo "exit=$?"
ملفات الكل يقدر يكتب فيها في /srv/app (المفروض 644):
  666  /srv/app/.env  -> 644
أسرار مكشوفة في /srv/app (المفروض 600):
  644  /srv/app/.env  -> 600
  644  /srv/app/my\ key.pem  -> 600
سكربتات مش قابلة للتنفيذ في /srv/app (المفروض 755):
  644  $'/srv/app/bin/run\nme.sh'  -> 755
اتحفظت لستة setuid: 1 برنامج
اتصلح: 4. ملف الرجوع: /var/lib/perm-audit/restore-20261224-011538-25.bin
exit=0
$ perm-audit --fix; echo "exit=$?"
نضيف
exit=0
$ cat /var/log/perm-audit.log
2026-12-24 01:15:38 fix=1 issues=4 fixed=4 warns=0
2026-12-24 01:15:38 fix=1 issues=0 fixed=0 warns=0
$ ls /var/lib/perm-audit
restore-20261224-011538-25.bin
setuid.list
~~~

[[--restore]] بملف الرجوع، وبعدين مقارنة صلاحيات كل حاجة في الفولدرين بالصورة اللي اتاخدت قبل أي إصلاح:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ tr "\0" "\n" < /var/lib/perm-audit/restore-*.bin
666 /srv/app/.env
644 /srv/app/.env
644 /srv/app/my key.pem
644 /srv/app/bin/run
me.sh
$ perm-audit --restore /var/lib/perm-audit/restore-*.bin; echo "exit=$?"
رجعت 4 صلاحية من /var/lib/perm-audit/restore-20261224-011538-25.bin
exit=0
$ cmp /root/before.bin /root/after.bin && echo "نفس الصلاحيات بالظبط"
نفس الصلاحيات بالظبط
$ stat -c "%a %n" /srv/app/.env "/srv/app/my key.pem"
666 /srv/app/.env
644 /srv/app/my key.pem
~~~

ولو رجّعت السجلات **بالترتيب** بدل من الآخر للأول ([[--fix]] تاني، وبعدين حلقة عادية على نسخة من ملف الرجوع):

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ while IFS= read -r -d "" rec; do chmod "$__{rec%% *}" -- "$__{rec#* }"; done < /root/undo.bin
$ stat -c "%a %n" /srv/app/.env
644 /srv/app/.env
~~~

[[.env]] رجع 644 مش 666، لأنه اتصلح مرتين (666 ثم 644 ثم 600). وبرنامج setuid جديد، وبعدين [[--update-baseline]]، وأخطاء الاستخدام:

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ perm-audit; echo "exit=$?"
أسرار مكشوفة في /srv/app (المفروض 600):
  644  /srv/app/.env
  644  /srv/app/my\ key.pem
سكربتات مش قابلة للتنفيذ في /srv/app (المفروض 755):
  644  $'/srv/app/bin/run\nme.sh'
تحذير: setuid جديد: /srv/app/bin/sneaky
فيه 3 مشكلة. شغّل بـ --fix.
فيه 1 تحذير محتاج إيدك (البرنامج ده المفروض يبقى setuid؟)
exit=1
$ perm-audit --update-baseline; echo "exit=$?"
أسرار مكشوفة في /srv/app (المفروض 600):
  644  /srv/app/.env
  644  /srv/app/my\ key.pem
سكربتات مش قابلة للتنفيذ في /srv/app (المفروض 755):
  644  $'/srv/app/bin/run\nme.sh'
اتحفظت لستة setuid: 2 برنامج
فيه 3 مشكلة. شغّل بـ --fix.
exit=1
$ perm-audit; echo "exit=$?"
أسرار مكشوفة في /srv/app (المفروض 600):
  644  /srv/app/.env
  644  /srv/app/my\ key.pem
سكربتات مش قابلة للتنفيذ في /srv/app (المفروض 755):
  644  $'/srv/app/bin/run\nme.sh'
فيه 3 مشكلة. شغّل بـ --fix.
exit=1
$ perm-audit -h | head -3; echo "exit=$__{PIPESTATUS[0]}"
perm-audit — فحص صلاحيات السيرفر

  perm-audit [--fix] [--restore FILE] [--update-baseline] [-h]
exit=0
$ perm-audit --restore; echo "exit=$?"
--restore محتاج ملف
exit=2
$ perm-audit --nope 2>/dev/null; echo "exit=$?"
exit=2
$ PERM_AUDIT_CONF=/nope perm-audit; echo "exit=$?"
ملف الإعدادات مش موجود: /nope
exit=2
$ tail -3 /var/log/perm-audit.log
2026-12-24 01:15:38 fix=0 issues=3 fixed=0 warns=1
2026-12-24 01:15:38 fix=0 issues=3 fixed=0 warns=0
2026-12-24 01:15:38 fix=0 issues=3 fixed=0 warns=0
~~~

**التصميم وليه:**
- **الإعدادات في ملف:** فولدر في كل سطر، والسطور الفاضية و [[#]] بتتشال بـ [[grep -v]]. ونقدر نغيّر المسار بـ [[PERM_AUDIT_CONF]] للتجربة (آخر تشغيلة: ملف مش موجود = 2).
- **[[.permignore]] في كل فولدر:** كل سطر بيبقى [[! -path "$d/$p"]] زيادة في الـ [[find]]. والمصفوفة [[SKIP]] بتتبني لكل فولدر لوحده عشان الأنماط تبقى نسبية ليه. [[cache/page.html]] كان 666 وعمره ما ظهر.
- **[[-print0]] و [[read -d '']]:** الأسامي بتتنقل بالـ byte صفر من [[find]] لـ [[report]]، فـ [[my key.pem]] والاسم اللي فيه سطر جديد اتصلحوا صح. و [[printf '%q']] بيطبعهم في سطر واحد مفهوم ([[my\ key.pem]] و [[$'...run\nme.sh']]).
- **ملف الرجوع بيتكتب قبل [[chmod]]:** كل سجل فيه الصلاحية ومسافة والمسار، وبعده byte صفر، مش سطر جديد. [[stat -c '%a %n']] بسطور كان هيقسم الاسم اللي فيه سطر جديد لسجلين. واسم الملف فيه الوقت و [[$$]] (رقم العملية)، عشان تشغيلتين في نفس الثانية ميكتبوش في نفس الملف.
- **الرجوع من الآخر للأول:** الملف اللي اتصلح مرتين ليه سجلين، والأقدم هو صلاحيته الأصلية. الترتيب العادي بيخلي السجل الأحدث (644) هو الأخير، وده اللي حصل في التجربة.
- **setuid بلستة محفوظة:** أول تشغيلة بتحفظ اللي موجود. بعد كده [[comm -z -13]] بيطبع اللي في «دلوقتي» ومش في «المحفوظ». الأداة مبتشيلش setuid لوحدها، لأن ممكن يكون مقصود؛ بتحذّر وترجّع 1 لحد ما حد يقرر ويعمل [[--update-baseline]].
- **اللوج:** سطر لكل فحص فيه الوقت و [[fix]] و [[issues]] و [[fixed]] و [[warns]]، فسهل تعمل [[grep -c 'warns=[1-9]' /var/log/perm-audit.log]] أو تعدّ.
- **الأكواد:** 0 نضيف أو اتصلح كله، و 1 فيه مشاكل لسه أو تحذير، و 2 غلط في الاستخدام أو الإعدادات.

**الغلطة الشائعة:** تعمل [[--restore]] بحلقة على الملف من أوله، أو تكتب ملف الرجوع بعد [[chmod]] بدل قبله. الاتنين بيدّوك «رجّعت» من غير ما يرجّعوا الصلاحية الأصلية. اختبر الرجوع بالطريقة اللي فوق: صورة قبل، وإصلاح، ورجوع، و [[cmp]] على الصورتين.` },
        { lvl: 'فكرة', t: R`أداة فحص بتاعتك بنفس الهيكل`, what: R`نفس الخمس خطوات (واجهة، و arguments، و [[find]] بشرط، وتقرير وإصلاح بعدّاد، و strict mode) على مشكلة تانية بتقابلك: لوجات أكبر من حجم معيّن، أو روابط مكسورة ([[find -xtype l]])، أو ملفات قديمة في [[/tmp]] بتاعك. انت اللي تختار.`, done: R`الأداة ليها [[-h]] وأكواد خروج 0 و 1 و 2 زي [[perm.sh]]، و [[--fix]] (أو [[--delete]]) مبيعملش حاجة من غير ما تطلبه، واستخدمتها مرة على حاجة حقيقية عندك.`, ext: R`خليها تقبل أكتر من فحص في نفس التشغيلة بـ [[--check NAME]]، واكتبلها اختبار زي [[test-perm.sh]].`, sol: R`**ابني بتاعك.** ده مثال واحد اتعمل بنفس الخمس خطوات: الروابط المكسورة.

~~~bash linkcheck.sh
#!/usr/bin/env bash
# linkcheck.sh: find broken symlinks under a folder; --delete removes them only when asked
set -euo pipefail

DIR="."
DELETE=0

usage() {
    cat <<'EOF'
linkcheck.sh — دوّر على الروابط المكسورة

  linkcheck.sh [-d DIR] [--delete] [-h]

  -d DIR     الفولدر (الافتراضي: الفولدر الحالي)
  --delete   امسح الروابط المكسورة فعلًا. من غيرها بيعرض بس.
  -h         المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه روابط مكسورة، 2 خطأ في الاستخدام
EOF
}

while [ $# -gt 0 ]; do
    case "$1" in
        -d) [ $# -ge 2 ] || { echo "-d محتاج فولدر" >&2; exit 2; }; DIR=$2; shift 2 ;;
        --delete) DELETE=1; shift ;;
        -h|--help) usage; exit 0 ;;
        *) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
    esac
done
[ -d "$DIR" ] || { echo "الفولدر مش موجود: $DIR" >&2; exit 2; }

n=0
while IFS= read -r -d '' l; do
    n=$((n + 1))
    printf '  %q -> %s' "$l" "$(readlink -- "$l")"
    if [ "$DELETE" -eq 1 ]; then
        rm -- "$l"
        printf '  (اتمسح)'
    fi
    printf '\n'
done < <(find "$DIR" -xtype l ! -path '*/.git/*' -print0)

if [ "$n" -eq 0 ]; then echo "نضيف: مفيش روابط مكسورة في $DIR"; exit 0; fi
if [ "$DELETE" -eq 1 ]; then echo "اتمسح: $n"; exit 0; fi
echo "فيه $n رابط مكسور. شغّل بـ --delete عشان تتمسح."
exit 1
~~~

**هتشوف إيه:** فولدر [[site]] فيه رابط سليم ([[current.conf]] لـ [[real.conf]])، ورابطين مكسورين (واحد اسمه فيه مسافة). [[-h]] بـ 0، والعرض بـ 1 ومبيمسحش، و [[--delete]] بيمسح المكسورين بس والسليم فاضل، والخيار الغلط 2. وفي الآخر اشتغلت على فولدر الـ home بتاع يوزر المعمل كله:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ./linkcheck.sh -h; echo "exit=$?"
linkcheck.sh — دوّر على الروابط المكسورة

  linkcheck.sh [-d DIR] [--delete] [-h]

  -d DIR     الفولدر (الافتراضي: الفولدر الحالي)
  --delete   امسح الروابط المكسورة فعلًا. من غيرها بيعرض بس.
  -h         المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه روابط مكسورة، 2 خطأ في الاستخدام
exit=0
$ ./linkcheck.sh -d site; echo "exit=$?"
  site/old/my\ link -> /nope/x
  site/old/app.conf -> ../conf/gone.conf
فيه 2 رابط مكسور. شغّل بـ --delete عشان تتمسح.
exit=1
$ ls site/old
app.conf
my link
$ ./linkcheck.sh -d site --delete; echo "exit=$?"
  site/old/my\ link -> /nope/x  (اتمسح)
  site/old/app.conf -> ../conf/gone.conf  (اتمسح)
اتمسح: 2
exit=0
$ ./linkcheck.sh -d site; echo "exit=$?"
نضيف: مفيش روابط مكسورة في site
exit=0
$ ls site/conf site/old
site/conf:
current.conf
real.conf

site/old:
$ ./linkcheck.sh --what; echo "exit=$?"
خيار مش معروف: --what
linkcheck.sh — دوّر على الروابط المكسورة

  linkcheck.sh [-d DIR] [--delete] [-h]

  -d DIR     الفولدر (الافتراضي: الفولدر الحالي)
  --delete   امسح الروابط المكسورة فعلًا. من غيرها بيعرض بس.
  -h         المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه روابط مكسورة، 2 خطأ في الاستخدام
exit=2
--- real use: the home folder of this lab user
$ ./linkcheck.sh -d ~ ; echo "exit=$?"
نضيف: مفيش روابط مكسورة في /home/ali
exit=0
~~~

**كل جزء بيعمل إيه:**
- **[[find -xtype l]]:** [[-type l]] = أي رابط. و [[-xtype l]] = الحاجة اللي الرابط بيشاور عليها نفسها رابط أو مش موجودة، يعني عمليًا: الرابط مكسور. فـ [[current.conf]] مظهرش.
- **[[readlink]]:** بيطبع الرابط بيشاور على إيه، فتعرف إيه اللي اتمسح قبل ما تمسح.
- **[[--delete]] بس هو اللي بيمسح:** نفس فكرة [[--fix]]. التشغيل العادي عرض بس و 1.
- **[[rm -- "$l"]]:** الـ [[--]] عشان اسم يبدأ بشرطة ميتفهمش خيار. و [[rm]] على رابط بيمسح الرابط نفسه، مش الحاجة اللي بيشاور عليها.

**الغلطة الشائعة:** تستخدم [[-type l]] بدل [[-xtype l]]، فتمسح كل الروابط ومنها السليمة. جرّب العرض الأول دايمًا وبص على القايمة قبل [[--delete]].

**ابني بتاعك:** اختار مشكلة بتقابلك فعلًا (لوجات أكبر من حجم معيّن بـ [[find -size +100M]]، أو ملفات قديمة في فولدر بـ [[find -mtime +30]])، وابنيها بنفس الهيكل: [[usage]] بـ [[<<'EOF']]، وحلقة [[case]]، و [[find ... -print0]]، وتقرير بعدّاد، و [[--fix]] أو [[--delete]] بطلب، و [[set -euo pipefail]]، وأكواد 0 و 1 و 2. واكتبلها اختبار زي [[test-perm.sh]] فيه حالة «مفيش مشاكل» وحالة «فيه» وحالة «خيار غلط».` },
      ],
      n: R`أداة [[perm.sh]] بتفحص مشروع وتقولك إيه الملفات اللي صلاحياتها غلط: أسرار مكشوفة، وملفات الكل يقدر يكتب فيها، وسكربتات مش قابلة للتنفيذ. وبـ [[--fix]] بتصلّحها. ٥ خطوات، وكل خطوة اتشغّلت على ubuntu:24.04`,
      items: [
        {
          cmd: "مشروع — الواجهة و --help",
          title: "اكتب الاستخدام وأكواد الخروج قبل الكود",
          desc: R`نفس القاعدة في أي أداة: **اكتب شكل الاستخدام الأول**. والجديد في bash إن الـ [[--help]] بتاعتك بتتكتب بإيدك، مفيش حاجة بتولّدها لوحدها.

الواجهة اللي اتفقنا عليها:

[[./perm.sh]] افحص الفولدر الحالي واعرض.
[[./perm.sh -d /srv/app]] افحص فولدر معين.
[[./perm.sh --fix]] صلّح فعلًا.
[[./perm.sh -h]] المساعدة.

**وأهم قرار في التصميم:** الأداة **بتعرض بس افتراضيًا**، والإصلاح محتاج [[--fix]] صريحة. دي نفس فكرة [[-WhatIf]] في PowerShell: الوضع الآمن هو الافتراضي.

[[usage()]] دالة بتطبع المساعدة بـ [[cat <<'EOF']] (heredoc). وعلامات التنصيص حوالين [[EOF]] مهمة: من غيرها bash هيفسّر [[$]] والـ backtick جوه النص.

**وأكواد الخروج اتقررت من دلوقتي** واتكتبت في المساعدة نفسها:
[[0]] نضيف، أو الإصلاح نجح.
[[1]] فيه مشاكل (مع [[--fix]] يعني «لقيت وصلّحت»، من غيرها «لقيت وسبتها»).
[[2]] خطأ في الاستخدام.

الفرق بين [[1]] و [[2]] مهم: [[1]] نتيجة، و [[2]] غلطة منك. والـ CI بيفرّق بينهم.`,
          example: R`#!/usr/bin/env bash
set -euo pipefail

DIR="."
FIX=0

usage() {
    cat <<'EOF'
perm.sh — افحص صلاحيات مشروع

  perm.sh [-d DIR] [--fix] [-h]

  -d DIR   الفولدر اللي هيتفحص (الافتراضي: الفولدر الحالي)
  --fix    صلّح فعلًا. من غيرها بيعرض بس.
  -h       المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه مشاكل، 2 خطأ في الاستخدام
EOF
}`,
          flag: "script",
          try: R`احفظه باسم [[perm.sh]]، و [[chmod +x perm.sh]]، وضيف في آخره [[usage]] عشان تناديها، وشغّل [[./perm.sh]]. وبعدين شيل علامات التنصيص من [['EOF']] وحط فيه [[$HOME]] وشوف الفرق.`,
          practice: [
            { lvl: 'سريع', t: R`اكتب heredoc فيه [[$(whoami)]] مرة بـ [[<<EOF]] ومرة بـ [[<<'EOF']]، وشغّل الاتنين.`, done: R`الأولى طبعت اسم اليوزر (زي [[root]])، يعني الأمر اتنفّذ جوه النص. والتانية طبعت [[$(whoami)]] زي ما هي بالحرف.`, sol: R`الملف فيه heredoc مرتين، نفس السطر بالظبط، والفرق الوحيد التنصيص حوالين [[EOF]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cat here.sh
cat <<EOF
من غير تنصيص: $(whoami)
EOF
cat <<'EOF'
بتنصيص: $(whoami)
EOF
$ bash here.sh
من غير تنصيص: ali
بتنصيص: $(whoami)
~~~

**ليه كده:**
- [[<<EOF]] من غير تنصيص: bash بيعامل النص كأنه بين علامتين [["]]، فبيفك [[$(whoami)]] و [[$VAR]] و [[$__bt...$__bt]] قبل ما يبعته لـ [[cat]]. عشان كده طلع [[ali]].
- [[<<'EOF']] بالتنصيص: النص بيتبعت زي ما هو بالحرف، ولا حاجة بتتفك.
- التنصيص على الكلمة اللي بعد [[<<]] بس، مش على السطر الأخير. السطر اللي بيقفل لازم يبقى [[EOF]] لوحده من غير علامات.

**الغلطة الشائعة:** تكتب نص مساعدة فيه مثال زي [[$HOME/notes]] أو [[$(date)]] بـ [[<<EOF]]، فيطلع للقارئ [[/home/ali/notes]] أو تاريخ النهارده بدل المثال. نص المساعدة اللي مفيهوش متغيرات خليه دايمًا [[<<'EOF']] زي [[usage]] بتاعة [[perm.sh]].` },
            { lvl: 'تطبيق', t: R`جوه دالة [[usage]] متزحزحة بـ Tab، استخدم [[<<-EOF]] عشان النص يبان متزحزح في الكود ومش في الناتج، وشغّلها وحوّل الناتج لـ [[cat -A]].`, done: R`[[cat -A]] مبيبيّنش [[^I]] في أول أي سطر، يعني الـ Tabs اتشالت. ولو الزحزحة بمسافات مش Tab، المسافات بتفضل في الناتج، و [[<<-]] بيشيل Tabs بس.`, sol: R`تلات ملفات صغيرة اتعملت بـ [[printf]] عشان الـ Tab يبقى Tab فعلًا: [[tabs.sh]] كله Tabs، و [[mixed.sh]] النص بمسافات والـ [[EOF]] بـ Tab، و [[spaces.sh]] كله مسافات. و [[cat -A]] بيبيّن الـ Tab كـ [[^I]] وآخر السطر كـ [[$]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cat -A tabs.sh
usage() {$
^Icat <<-EOF$
^I^Iperm.sh [-d DIR] [--fix] [-h]$
^I^I  -d DIR   folder to scan$
^IEOF$
}$
usage$
$ bash tabs.sh | cat -A
perm.sh [-d DIR] [--fix] [-h]$
  -d DIR   folder to scan$
$ cat -A mixed.sh
usage() {$
^Icat <<-EOF$
        perm.sh [-d DIR] [--fix] [-h]$
^IEOF$
}$
usage$
$ bash mixed.sh | cat -A
        perm.sh [-d DIR] [--fix] [-h]$
$ cat -A spaces.sh | head -4
usage() {$
    cat <<-EOF$
        perm.sh [-d DIR] [--fix] [-h]$
          -d DIR   folder to scan$
$ bash spaces.sh | cat -A; echo "exit=$__{PIPESTATUS[0]}"
spaces.sh: line 8: warning: here-document at line 2 delimited by end-of-file (wanted $__btEOF')
spaces.sh: line 9: syntax error: unexpected end of file
exit=2
~~~

**ليه كده:**
- [[<<-EOF]] (بشرطة) بيشيل **كل الـ Tabs اللي في أول كل سطر** من النص ومن سطر [[EOF]]. فـ [[tabs.sh]] متزحزح في الكود، والناتج من غير ولا [[^I]]. و [[  -d DIR]] فضلت فيها المسافتين لأنهم مسافات بعد الـ Tabs، مش Tabs.
- [[mixed.sh]]: النص متزحزح بمسافات، فالمسافات التمانية فضلت في الناتج زي ما هي. [[<<-]] مبيلمسش المسافات خالص.
- [[spaces.sh]] هو الفخ الحقيقي: سطر [[    EOF]] بمسافات مبقاش [[EOF]] في نظر bash، فالـ heredoc فضل مفتوح لحد آخر الملف، و bash قال [[here-document at line 2 delimited by end-of-file]] وبعدها [[syntax error]] و 2. والسطر الأخير ([[echo]]) متنفّذش أصلًا.

**الغلطة الشائعة:** المحرر يحوّل الـ Tab لمسافات لوحده (إعداد [[insertSpaces]] في VS Code مثلًا)، فـ [[<<-EOF]] اللي كان شغال يقع فجأة بالخطأ اللي فوق. لو مش متأكد من المحرر، استخدم [[<<'EOF']] والنص من أول السطر من غير زحزحة، زي [[usage]] في [[perm.sh]].` },
            { lvl: 'تحدي', t: R`اعمل [[backup.sh -h]] بنص مساعدة فيه رقم النسخة من متغير [[VERSION=1.4]] ومثال فيه [[$HOME]] لازم يفضل حرفيًا. استخدم [[<<EOF]] من غير تنصيص واكتب [[\$HOME]] للي عايزه يفضل.`, done: R`[[./backup.sh -h]] بيطبع [[v1.4]] و [[$HOME]] حرفيًا في نفس النص، و [[echo $?]] بعدها 0، و [[bash -n backup.sh]] مبيطلّعش أخطاء.`, sol: R`~~~bash backup.sh
#!/usr/bin/env bash
VERSION=1.4

usage() {
    cat <<EOF
backup.sh v$VERSION — نسخة احتياطية لفولدر

  backup.sh [-h] SRC

  مثال: backup.sh \$HOME/notes
EOF
}

case "$__{1:-}" in
    -h|--help) usage; exit 0 ;;
esac
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ./backup.sh -h; echo "exit=$?"
backup.sh v1.4 — نسخة احتياطية لفولدر

  backup.sh [-h] SRC

  مثال: backup.sh $HOME/notes
exit=0
$ bash -n backup.sh && echo "bash -n: مفيش أخطاء"
bash -n: مفيش أخطاء
~~~

**ليه كده:**
- [[<<EOF]] من غير تنصيص عشان [[$VERSION]] تتفك لـ [[1.4]].
- [[\$HOME]]: الشرطة المايلة قبل [[$]] بتقول لـ bash «ده حرف عادي»، فطلع [[$HOME/notes]] بالحرف. وده الحل لما تبقى محتاج متغير يتفك ومتغير تاني يفضل في نفس النص.
- [[case "$__{1:-}"]]: لو اتشغّل من غير arguments، [[$1]] مش موجودة، و [[:-]] بتديها قيمة فاضية بدل ما السكربت يقع لو فيه [[set -u]].
- [[bash -n]] بيقرا السكربت من غير ما ينفّذه، فبيمسك heredoc مش مقفول أو [[case]] ناقص [[esac]].

**الغلطة الشائعة:** تنسى الشرطة المايلة، فالمساعدة تطبع [[/home/ali/notes]] على جهازك وتفتكر إنها صح، وعند غيرك تطبع مسار تاني. أو تنصّص [[<<'EOF']] عشان [[$HOME]]، فيطلع [[v$VERSION]] بالحرف.` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04)
$ ./perm.sh
perm.sh — افحص صلاحيات مشروع

  perm.sh [-d DIR] [--fix] [-h]

  -d DIR   الفولدر اللي هيتفحص (الافتراضي: الفولدر الحالي)
  --fix    صلّح فعلًا. من غيرها بيعرض بس.
  -h       المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه مشاكل، 2 خطأ في الاستخدام
~~~

**والفرق في علامات التنصيص.** جرّبناه كده في الكونتينر (اللي الـ home فيه [[/root]]):

~~~bash
cat <<EOF
الافتراضي: $HOME
EOF
~~~

~~~text الناتج
الافتراضي: /root
~~~

~~~bash
cat <<'EOF'
الافتراضي: $HOME
EOF
~~~

~~~text الناتج
الافتراضي: $HOME
~~~

**في نص المساعدة استخدم [['EOF']] دايمًا**، لأن المساعدة فيها رموز زي [[$1]] والـ backtick و [[*]] المفروض تظهر زي ما هي.`,
          deep: {
            why: R`أداة من غير [[--help]] محترمة = أداة مش هتتستخدم. ولو كتبت المساعدة في الآخر، هتلاقي نفسك بتشرح واجهة وحشة بدل ما تكون صمّمتها.

وأكواد الخروج لو مقررتهاش من البداية، هتلاقي نفسك بتخرج بـ [[exit 1]] من كل مكان، والـ CI مش هيعرف الفرق بين «فيه مشاكل» و «الأداة نفسها بايظة».`,
            how: R`**الـ heredoc:**

~~~bash
cat <<'EOF'
نص
EOF
~~~

| الشكل | بيفسّر [[$var]] و [[$(cmd)]]؟ |
|---|---|
| [[<<EOF]] | **أيوه**، المتغيرات والأوامر جواه بتتبدّل بقيمها |
| [[<<'EOF']] | لأ، كل حرف زي ما هو |
| [[<<-EOF]] | أيوه، وبيشيل الـ tabs من أول السطور |

للمساعدة استخدم [[<<'EOF']].

> والـ [[EOF]] اللي بتقفل لازم تبقى في **أول السطر** من غير مسافات (إلا مع [[<<-]] واللي بتشيل tabs بس، مش مسافات).

**ليه الوضع الآمن افتراضي؟**

أداة بتعدّل صلاحيات ملفات ممكن تقفل عليك مشروع. فالافتراضي «اعرض»، والتعديل محتاج [[--fix]] صريحة. ده نفس منطق [[-WhatIf]]، و [[rsync --dry-run]]، و [[git clean -n]].

وفيه مدرسة تانية بتعمل العكس: [[--dry-run]] اختيارية والتنفيذ افتراضي. **متعملهاش** في أداة بتعدّل حاجات.

**أكواد الخروج المتفق عليها:**

| الكود | معناه | مين بيستخدمه |
|---|---|---|
| 0 | نجح / نضيف | الكل |
| 1 | نتيجة سلبية (لقى مشاكل) | [[grep]] و [[diff]] و linters |
| 2 | استخدام غلط | [[grep]] و [[ls]] |
| 126 | مش قابل للتنفيذ | bash |
| 127 | الأمر مش موجود | bash |

[[grep]] نموذج كويس: [[0]] لقى، [[1]] ملقاش، [[2]] غلطة. وده بيخلي [[if grep -q ...]] تشتغل صح.

**و [[#!/usr/bin/env bash]] مش [[#!/bin/bash]]:** الأولى بتدوّر على bash في الـ [[PATH]]، فبتشتغل على الماك (اللي فيه bash حديث في [[/opt/homebrew/bin]]) وعلى أنظمة bash فيها مش في [[/bin]].`,
            when: "أول خطوة في أي سكربت هيستخدمه حد غيرك (أو انت بعد شهر).",
            mistakes: R`[[cat <<EOF]] من غير تنصيص في نص المساعدة، فالرموز اللي في النص تتفسّر.

ومسافة قبل [[EOF]] اللي بتقفل، فالـ heredoc ميقفلش والسكربت يبلع باقي الملف.

و [[exit 1]] لكل حاجة، فمفيش طريقة تفرّق بين «لقيت مشاكل» و «الأداة وقعت».`
          },
          teach: R`## الفكرة

قبل الكود: الاستخدام، والافتراضي الآمن، وأكواد الخروج. التلاتة دول بيتقرروا في خمس دقايق وبيحددوا شكل الأداة كله.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]] (bash 5.2.21).

---

## ١. الواجهة

~~~text شكل الاستخدام
./perm.sh                  ← افحص الفولدر الحالي واعرض
./perm.sh -d /srv/app      ← افحص فولدر معين
./perm.sh --fix            ← صلّح فعلًا
./perm.sh -h               ← المساعدة
~~~

### القرار الأهم

**الافتراضي بيعرض بس.** الإصلاح محتاج [[--fix]] صريحة.

| الأداة | الافتراضي | التنفيذ |
|---|---|---|
| [[perm.sh]] | اعرض | [[--fix]] |
| [[rsync]] | نفّذ | [[--dry-run]] للعرض |
| [[git clean]] | يرفض | [[-f]] للتنفيذ |
| PowerShell | نفّذ | [[-WhatIf]] للعرض |

إحنا اخترنا الشكل الأأمن: **زي [[git clean]]**. الأداة بتلمس صلاحيات ملفات، وغلطة فيها ممكن تقفل عليك مشروع.

---

## ٢. [[#!/usr/bin/env bash]]

~~~bash
#!/usr/bin/env bash
~~~

السطر ده (الـ shebang) بيقول للنظام يشغّل الملف بإيه.

| الشكل | المشكلة |
|---|---|
| [[#!/bin/bash]] | على الماك ده bash 3.2 من 2007 |
| [[#!/usr/bin/env bash]] | بيدوّر في الـ [[PATH]]، فبياخد الأحدث |

(التفاصيل في درس «#!/usr/bin/env bash».)

---

## ٣. [[set -euo pipefail]]

~~~bash
set -euo pipefail
~~~

تلات إعدادات بتخلي bash يوقف بدل ما يكمّل وهو بايظ. التفاصيل في آخر خطوة من المشروع، ودلوقتي يكفي إنها **أول سطر في أي سكربت جدي**.

---

## ٤. المتغيرات والافتراضيات

~~~bash
DIR="."
FIX=0
~~~

| المتغير | الافتراضي | معناه |
|---|---|---|
| [[DIR]] | [[.]] الفولدر الحالي | فين نفحص |
| [[FIX]] | [[0]] | لأ، متصلحش |

في bash مفيش [[true]]/[[false]] كأنواع، فالعادة [[0]] و [[1]] كأرقام، والمقارنة [[[ "$FIX" -eq 1 ]]].

---

## ٥. [[usage()]] والـ heredoc

~~~bash
usage() {
    cat <<'EOF'
perm.sh — افحص صلاحيات مشروع

  perm.sh [-d DIR] [--fix] [-h]

  -d DIR   الفولدر اللي هيتفحص (الافتراضي: الفولدر الحالي)
  --fix    صلّح فعلًا. من غيرها بيعرض بس.
  -h       المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه مشاكل، 2 خطأ في الاستخدام
EOF
}
~~~

### نفك الـ heredoc

| الحتة | معناها |
|---|---|
| [[cat]] | اطبع اللي جالك على الـ stdin، وهنا الـ stdin هو النص اللي جوه الـ heredoc |
| [[<<'EOF']] | «اللي جاي لحد سطر فيه EOF هو المدخل» |
| [[EOF]] | أي كلمة، بس المتعارف عليه EOF |
| علامات التنصيص | **متفسّرش أي حاجة جوه النص** |

### ليه التنصيص مهم؟

~~~text اتشغّل فعلًا (ubuntu:24.04 كـ root)
$ cat <<EOF
الافتراضي: $HOME
EOF
الافتراضي: /root
~~~

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ cat <<'EOF'
الافتراضي: $HOME
EOF
الافتراضي: $HOME
~~~

**ونص المساعدة فيه رموز كتير** ([[$1]] و [[*]] والـ backtick) المفروض تظهر زي ما هي. فاستخدم [['EOF']] دايمًا هنا.

> والـ [[EOF]] اللي بتقفل **لازم في أول السطر** من غير أي مسافة. ودي أشهر غلطة في الـ heredoc: مسافة واحدة وبقى السكربت كله جزء من النص.

### ولاحظ إن أكواد الخروج مكتوبة في المساعدة

~~~text
  كود الخروج: 0 نضيف، 1 فيه مشاكل، 2 خطأ في الاستخدام
~~~

ده مش تزويق. ده عقد: أي حد (أو CI) هيستخدم أداتك محتاج يعرف الأرقام دي.

---

## ٦. نشغّلها

ضيف في آخر الملف مؤقتًا:

~~~bash
usage
~~~

وبعدين:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، perm.sh لحد هنا)
$ chmod +x perm.sh
$ ./perm.sh
perm.sh — افحص صلاحيات مشروع

  perm.sh [-d DIR] [--fix] [-h]

  -d DIR   الفولدر اللي هيتفحص (الافتراضي: الفولدر الحالي)
  --fix    صلّح فعلًا. من غيرها بيعرض بس.
  -h       المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه مشاكل، 2 خطأ في الاستخدام
~~~

**الأداة بتشرح نفسها، ولسه مكتبناش أي منطق.**

---

## ٧. ليه أكواد الخروج التلاتة دي

~~~text
0  ← نضيف، أو --fix نجح
1  ← فيه مشاكل  (نتيجة، مش غلطة)
2  ← خطأ في الاستخدام  (غلطة منك)
~~~

**الفرق بين 1 و 2 هو اللي بيخلي الأداة تنفع في CI:**

~~~bash
./perm.sh -d ./src
case $? in
    0) echo "تمام" ;;
    1) echo "فيه صلاحيات غلط، شوف اللوج" ;;
    2) echo "أنا كاتب الأمر غلط" ;;
esac
~~~

ودي نفس اتفاقية [[grep]]: [[0]] لقى، [[1]] ملقاش، [[2]] غلطة في الاستخدام.

---

## الخلاصة

- اكتب الاستخدام والافتراضيات وأكواد الخروج **قبل** أي منطق.
- خلي الوضع الآمن هو الافتراضي: [[--fix]] صريحة، مش [[--dry-run]] اختيارية.
- [[#!/usr/bin/env bash]] مش [[#!/bin/bash]].
- [[cat <<'EOF']] بالتنصيص لنص المساعدة، و [[EOF]] في أول السطر.
- أكواد الخروج: [[0]] نجح، [[1]] نتيجة سلبية، [[2]] غلطة استخدام. واكتبهم في المساعدة.`,
          lines: [
            R`الوضع الصارم: [[-e]] يوقّف السكربت عند أول أمر يفشل، و [[-u]] يزعق لو استخدمت متغير مش معرّف، و [[pipefail]] يحسب فشل أي أمر في نص الأنبوبة. أداة بتغيّر صلاحيات لازم تقف عند أول غلطة بدل ما تكمّل على معلومة غلط (التفاصيل في آخر خطوة).`,
            R`القيمة الافتراضية للفولدر اللي هنفحصه: [[.]] يعني الفولدر اللي انت واقف فيه. بنحطها في الأول عشان لو اليوزر مبعتش [[-d]] السكربت يبقى عارف يشتغل فين، ومع [[set -u]] المتغير لازم يكون معرّف قبل ما نستخدمه.`,
            R`[[FIX=0]] معناها «متصلحش، اعرض بس». ده الوضع الآمن: الأداة متغيّرش ولا ملف إلا لو اليوزر كتب [[--fix]] بإيده، فلو حد شغّلها غلط مفيش حاجة بتبوظ.`,
            R`دالة [[usage]] بتطبع نص المساعدة. حطيناها في دالة عشان هنناديها من أكتر من مكان: لما اليوزر يكتب [[-h]]، ولما يكتب خيار غلط.`,
            R`[[cat <<'EOF']] بيطبع كل السطور اللي جاية لحد سطر فيه [[EOF]] لوحدها (ده اسمه heredoc). والتنصيص حوالين [[EOF]] معناه «متفسّرش [[$]] ولا أقواس جوه النص»، فكل حرف بيظهر زي ما هو.`,
            R`أول سطر في المساعدة: اسم الأداة وبتعمل إيه في جملة واحدة، عشان اللي فتح المساعدة يعرف على طول هو في المكان الصح ولا لأ.`,
            R`سطر الاستخدام بنفس علامات SYNOPSIS في الـ man: كل حاجة بين [[[ ]]] اختيارية، و [[DIR]] بحروف كبيرة معناها «حط هنا قيمة من عندك». فاليوزر يعرف إن [[-d]] محتاجة فولدر بعدها والباقي من غير قيمة.`,
            R`شرح [[-d]]: بتاخد فولدر بعدها، ولو متكتبتش الأداة بتفحص الفولدر الحالي. كتابة القيمة الافتراضية في المساعدة بتوفّر على اليوزر إنه يجرّب عشان يعرف.`,
            R`شرح [[--fix]]: هي الخيار الوحيد اللي بيحوّل الأداة من «اعرض المشاكل» لـ «غيّر الصلاحيات فعلًا». وبنكتب صراحة إن من غيرها مفيش تغيير، عشان اليوزر يطمّن يجرّبها الأول.`,
            R`شرح [[-h]]: بيطبع المساعدة دي ويخرج. خيار متعارف عليه في أغلب الأدوات، فاليوزر هيجرّبه أول حاجة.`,
            R`أكواد الخروج جزء من العقد مع اللي بيستخدم الأداة: سكربت تاني أو الـ CI بيقرا [[$?]] ويقرر. [[0]] كله تمام، [[1]] لقينا صلاحيات غلط، [[2]] الأمر نفسه اتكتب غلط. فكتبناهم هنا عشان محدش يخمّن.`,
            R`[[EOF]] لوحدها بتقفل الـ heredoc. لازم تبقى في أول السطر من غير مسافات قبلها ولا بعدها، وإلا bash مش هيعرفها وهيكمّل يقرا باقي السكربت كأنه جزء من النص.`,
            R`[[}]] بيقفل دالة [[usage]].`
          ],
          ref: [
            { t: R`Bash manual: Redirections (Here Documents و <<-)`, url: "https://www.gnu.org/software/bash/manual/html_node/Redirections.html" },
            { t: R`Bash manual: Quoting (الشرطة المايلة قبل $)`, url: "https://www.gnu.org/software/bash/manual/html_node/Quoting.html" },
            { t: R`Bash manual: Invoking Bash (bash -n)`, url: "https://www.gnu.org/software/bash/manual/html_node/Invoking-Bash.html" },
          ],
          pre: [
            "bash/heredoc و tee",
            "bash/shift و --help",
          ],
        },

        {
          cmd: "مشروع — حلّل الـ arguments بإيدك",
          title: "الحلقة اللي بتفهم -d و --fix مع بعض",
          desc: R`[[getopts]] (درس «getopts») سهل وقياسي، بس **مش بيفهم الخيارات الطويلة** زي [[--fix]]. وعشان كده أغلب السكربتات الحقيقية بتكتب حلقة بإيدها.

الشكل المعتاد تلات حاجات مع بعض:
[[while [ $# -gt 0 ]]] طول ما لسه فيه arguments.
[[case "$1" in ... esac]] شوف أول واحد ده إيه.
[[shift]] شيله من الليستة وكمّل.

[[$#]] عدد الـ arguments الباقية، و [[$1]] أولهم. و [[shift]] بتشيل الأول فيبقى [[$2]] هو [[$1]] الجديد. فالحلقة بتاكل الـ arguments واحد واحد لحد ما [[$#]] تبقى صفر.

[[shift 2]] بتشيل اتنين مرة واحدة، ودي للخيارات اللي بتاخد قيمة: [[-d]] وقيمتها.

و [[$__{2:-}]] معناها «قيمة [[$2]]، ولو مش موجودة سيبها فاضية». من غيرها، [[set -u]] هيوقّف السكربت لو حد كتب [[-d]] من غير قيمة.

والحالة الأخيرة [[*)]] بتمسك أي حاجة مش معروفة، وبتخرج بـ [[2]] بعد ما تطبع المساعدة **على stderr** ([[>&2]])، عشان الخطأ ميتلخبطش مع الناتج العادي.`,
          example: R`while [ $# -gt 0 ]; do
    case "$1" in
        -d) DIR="$__{2:-}"; shift 2 ;;
        --fix) FIX=1; shift ;;
        -h|--help) usage; exit 0 ;;
        *) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
    esac
done

[ -d "$DIR" ] || { echo "الفولدر مش موجود: $DIR" >&2; exit 2; }`,
          flag: "script",
          try: R`ضيف بعد الحلقة [[echo "DIR=$DIR FIX=$FIX"]] وشغّل: [[./perm.sh]]، و [[./perm.sh --fix]]، و [[./perm.sh -d /tmp --fix]]، و [[./perm.sh --nope]]. شوف الأربعة بيطلّعوا إيه وكود الخروج بتاعهم.`,
          practice: [
            { lvl: 'سريع', t: R`زوّد خيار [[-v|--verbose]] بيخلي [[VERBOSE=1]]، واطبع [[DIR]] و [[FIX]] و [[VERBOSE]] بعد الحلقة. جرّب [[./perm.sh -v -d /tmp]] و [[./perm.sh -d /tmp -v]].`, done: R`الاتنين طبعوا [[DIR=/tmp FIX=0 VERBOSE=1]]، يعني ترتيب الخيارات مش فارق، و [[./perm.sh --nope 2>/dev/null; echo $?]] لسه بيطبع 2 بس.`, sol: R`~~~bash perm.sh (الجزء اللي فوق لحد الحلقة، ومعاه -v)
#!/usr/bin/env bash
set -euo pipefail

DIR="."
FIX=0
VERBOSE=0

usage() { echo "perm.sh [-d DIR] [--fix] [-v] [-h]"; }

while [ $# -gt 0 ]; do
    case "$1" in
        -d) DIR="$__{2:-}"; shift 2 ;;
        --fix) FIX=1; shift ;;
        -v|--verbose) VERBOSE=1; shift ;;
        -h|--help) usage; exit 0 ;;
        *) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
    esac
done

echo "DIR=$DIR FIX=$FIX VERBOSE=$VERBOSE"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ./perm.sh -v -d /tmp
DIR=/tmp FIX=0 VERBOSE=1
$ ./perm.sh -d /tmp -v
DIR=/tmp FIX=0 VERBOSE=1
$ ./perm.sh --nope 2>/dev/null; echo "exit=$?"
exit=2
~~~

**ليه كده:**
- الحلقة بتاخد أول argument، تشوفه في [[case]]، تشيله بـ [[shift]]، وترجع. فمش فارق الترتيب: [[-v]] الأول أو الآخر، هييجي دوره.
- [[-v|--verbose)]]: الـ [[|]] جوه [[case]] معناها «أو»، فالشكلين القصير والطويل بيعملوا نفس الحاجة.
- [[--nope]] نزل في [[*)]]: الرسالة والمساعدة راحوا على stderr ([[>&2]])، فـ [[2>/dev/null]] خفاهم، وفضل الكود 2 بس.

**الغلطة الشائعة:** تحط [[*)]] قبل [[-v|--verbose)]]. [[case]] بياخد أول نمط يطابق، و [[*]] بيطابق أي حاجة، فـ [[-v]] هتتقال «خيار مش معروف». الـ [[*)]] دايمًا آخر واحد.` },
            { lvl: 'تطبيق', t: R`شغّل [[./perm.sh -d; echo $?]] (من غير فولدر بعد [[-d]]) بالسكربت زي ما هو، وبعدين صلّحه.`, done: R`قبل التصليح: مفيش أي رسالة و [[echo $?]] بيطبع 1، لأن [[shift 2]] فشل (فيه argument واحد بس) و [[set -e]] قفل السكربت ساكت. بعد ما تزوّد [[[ $# -ge 2 ] || { echo "-d محتاج فولدر" >&2; exit 2; }]] بيطبع الرسالة و [[echo $?]] بيطبع 2.`, sol: R`[[perm.sh]] زي ما هو في الدرس، والتصليح سطر واحد:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ./perm.sh -d; echo "exit=$?"
exit=1
$ bash -x ./perm.sh -d 2>&1 | tail -4
+ '[' 1 -gt 0 ']'
+ case "$1" in
+ DIR=
+ shift 2
$ diff perm.sh perm-fixed.sh
23c23
<         -d) DIR="$__{2:-}"; shift 2 ;;
---
>         -d) [ $# -ge 2 ] || { echo "-d محتاج فولدر" >&2; exit 2; }; DIR="$2"; shift 2 ;;
$ ./perm-fixed.sh -d; echo "exit=$?"
-d محتاج فولدر
exit=2
$ ./perm-fixed.sh -d /tmp/clean; echo "exit=$?"
نضيف: مفيش مشاكل في /tmp/clean
exit=0
~~~

**ليه كده:**
- [[bash -x]] بيوضح اللي حصل: [[DIR=]] (فاضي، لأن [[$__{2:-}]] مش موجودة)، وبعدها [[shift 2]] وخلاص، مفيش أي سطر تاني.
- [[shift 2]] و فيه argument واحد بس: bash مبيشيلش حاجة وبيرجّع كود مش صفر. ومع [[set -e]] ده كفاية إن السكربت يقفل ساكت بـ 1. ولو مكانش فيه [[set -e]]، الحلقة كانت هتلف على [[-d]] للأبد لأن مفيش حاجة بتتشال.
- التصليح بيفحص العدد **قبل** ما ياخد القيمة: [[[ $# -ge 2 ] || { ...; exit 2; }]]. كده الرسالة واضحة والكود 2 (غلط في الاستخدام)، و [[-d /tmp/clean]] لسه شغال.

**الغلطة الشائعة:** تفتكر إن [[$__{2:-}]] لوحدها حماية. هي بتمنع [[set -u]] يقع، بس بتخلي [[DIR]] فاضي والمشكلة تتنقل لـ [[shift]]. افحص [[$#]] صريح لكل خيار بياخد قيمة.` },
            { lvl: 'تحدي', t: R`خلّي الحلقة تفهم [[--dir=PATH]] كمان جنب [[-d PATH]]، بـ [[--dir=*)]] في الـ [[case]] و [[$__{1#*=}]]، وارفض [[--dir=]] الفاضي.`, done: R`[[./perm.sh --dir=/tmp]] بيطبع [[DIR=/tmp]]، و [[./perm.sh --dir=]] بيطبع رسالة على stderr و [[echo $?]] بيطبع 2، و [[-d /tmp]] لسه شغال زي الأول.`, sol: R`~~~bash perm.sh (الحلقة بـ -d و --dir=)
#!/usr/bin/env bash
set -euo pipefail

DIR="."
FIX=0

usage() { echo "perm.sh [-d DIR] [--dir=DIR] [--fix] [-h]"; }

while [ $# -gt 0 ]; do
    case "$1" in
        -d)
            [ $# -ge 2 ] || { echo "-d محتاج فولدر" >&2; exit 2; }
            DIR="$2"; shift 2 ;;
        --dir=*)
            DIR="$__{1#*=}"
            [ -n "$DIR" ] || { echo "--dir= محتاج فولدر بعد =" >&2; exit 2; }
            shift ;;
        --fix) FIX=1; shift ;;
        -h|--help) usage; exit 0 ;;
        *) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
    esac
done

echo "DIR=$DIR FIX=$FIX"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ./perm.sh --dir=/tmp; echo "exit=$?"
DIR=/tmp FIX=0
exit=0
$ ./perm.sh --dir=; echo "exit=$?"
--dir= محتاج فولدر بعد =
exit=2
$ ./perm.sh -d /tmp; echo "exit=$?"
DIR=/tmp FIX=0
exit=0
$ ./perm.sh -d; echo "exit=$?"
-d محتاج فولدر
exit=2
~~~

**ليه كده:**
- [[--dir=*)]]: النمط في [[case]] glob، فـ [[--dir=/tmp]] بيطابقه وكمان [[--dir=]] الفاضية.
- [[$__{1#*=}]]: شيل من أول [[$1]] أقصر حتة بتنتهي بـ [[=]]، فـ [[--dir=/tmp]] تبقى [[/tmp]].
- هنا [[shift]] واحدة بس، لأن الاسم والقيمة في argument واحد. ومع [[-d]] اتنين.
- [[--dir=]] الفاضية بتدي [[DIR]] فاضي، والفحص [[[ -n "$DIR" ]]] بيرفضها بـ 2 بدل ما الأداة تفحص الفولدر الحالي من غير ما تقول.

**الغلطة الشائعة:** تكتب [[$__{1##*=}]] (شرطتين) بدل [[#]]. دي بتشيل **أطول** حتة، فـ [[--dir=a=b]] (فولدر اسمه فيه [[=]]) تبقى [[b]] بدل [[a=b]]:

~~~text اتشغّل فعلًا (نفس المعمل)
$ a="--dir=a=b"; echo "$__{a#*=}"; echo "$__{a##*=}"
a=b
b
~~~` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04)
$ ./perm.sh
DIR=. FIX=0

$ ./perm.sh --fix
DIR=. FIX=1

$ ./perm.sh -d /tmp --fix
DIR=/tmp FIX=1

$ ./perm.sh --nope
خيار مش معروف: --nope
perm.sh — افحص صلاحيات مشروع
...
$ echo $?
2
~~~

والفولدر المش موجود:

~~~text
$ ./perm.sh -d /nope
الفولدر مش موجود: /nope
$ echo $?
2
~~~

**لاحظ إن رسايل الخطأ راحت على stderr.** تقدر تتأكد:

~~~bash
./perm.sh --nope 2>/dev/null
~~~

مش هيطبع حاجة خالص، لأن كل اللي اتطبع كان على stderr.`,
          deep: {
            why: R`[[getopts]] مبيعرفش [[--fix]]، و [[getopt]] (من غير s) برنامج خارجي بسلوك مختلف بين الأنظمة. الحلقة اليدوية ١٠ سطور، وبتشتغل في أي مكان، وبتقراها كأنها جدول.`,
            how: R`**الثلاثي: [[$#]] و [[$1]] و [[shift]]**

~~~text
./perm.sh -d /tmp --fix

البداية:   $# = 3   $1 = -d      $2 = /tmp   $3 = --fix
بعد shift 2: $# = 1   $1 = --fix
بعد shift:   $# = 0   ← الحلقة بتقف
~~~

**[[$__{2:-}]]:**

| الشكل | معناه |
|---|---|
| [[$2]] | القيمة، و [[set -u]] بيوقف لو مش موجودة |
| [[$__{2:-}]] | القيمة، ولو مش موجودة: نص فاضي |
| [[$__{2:-/tmp}]] | القيمة، ولو مش موجودة: [[/tmp]] |
| [[$__{2:?محتاج قيمة}]] | القيمة، ولو مش موجودة: وقّف بالرسالة دي |

الشكل الرابع أحلى هنا لو عايز رسالة واضحة.

**[[>&2]]:**

| المجرى | رقمه | لإيه |
|---|---|---|
| stdout | 1 | الناتج العادي |
| stderr | 2 | الأخطاء والتحذيرات |

[[echo "خطأ" >&2]] بتبعت على stderr. **ليه مهم؟** عشان:

~~~bash
./perm.sh -d ./src > report.txt
~~~

الأخطاء تفضل على الشاشة، والتقرير بس يروح الملف.

**[[{ ... }]] مقابل [[( ... )]]:**

~~~bash
[ -d "$DIR" ] || { echo "..." >&2; exit 2; }
~~~

[[{ }]] بتجمّع الأوامر **في نفس الشيل**، فـ [[exit]] جواها بتخرج من السكربت. لو كتبتها [[( )]] الأوامر بتتنفذ في شيل فرعي، و [[exit]] هتخرج من الشيل الفرعي بس **والسكربت هيكمّل**.

> ولازم فاصلة منقوطة قبل [[}]]، ومسافة بعد [[{]]. دي من غرايب bash.

**[[||]] كـ if:**

[[A || B]] معناها «لو A فشلت، نفّذ B». ودي أقصر من:

~~~bash
if [ ! -d "$DIR" ]; then
    echo "..." >&2
    exit 2
fi
~~~

الاتنين صح. استخدم [[||]] للسطر الواحد، و [[if]] لما الكلام يطول.

**ترتيب الحالات في [[case]]:** [[*)]] آخر واحدة دايمًا، لأنها بتطابق أي حاجة.`,
            when: "أي سكربت بياخد أكتر من argument، أو محتاج خيارات طويلة.",
            mistakes: R`تنسى [[shift]] في حالة من الحالات، فالحلقة تلف للأبد.

وتستخدم [[shift]] بدل [[shift 2]] للخيار اللي بياخد قيمة، فالقيمة تتقري كخيار في اللفة الجاية.

وتكتب [[$2]] من غير [[$__{2:-}]] مع [[set -u]]، فالسكربت يقع برسالة [[unbound variable]] بدل رسالتك.

وتحط [[*)]] في أول الـ [[case]]، فهي تبلع كل حاجة.`
          },
          teach: R`## الفكرة

[[getopts]] مبيعرفش [[--fix]]. الحل حلقة من ١٠ سطور بتقراها كأنها جدول.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]].

---

## ١. الحلقة

~~~bash
while [ $# -gt 0 ]; do
    case "$1" in
        -d) DIR="$__{2:-}"; shift 2 ;;
        --fix) FIX=1; shift ;;
        -h|--help) usage; exit 0 ;;
        *) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
    esac
done
~~~

### الثلاثي اللي بيحرّكها

| | معناه |
|---|---|
| [[$#]] | عدد الـ arguments الباقية |
| [[$1]] | أول argument من اللي فاضلين، وبيتغيّر بعد كل [[shift]] |
| [[shift]] | شيل الأول، واللي بعده يبقى [[$1]] |

### نتابع تشغيلة حقيقية

~~~bash
./perm.sh -d /tmp --fix
~~~

~~~text
اللفة ١:  $# = 3   $1 = -d
          case طابقت -d  →  DIR="/tmp"  →  shift 2

اللفة ٢:  $# = 1   $1 = --fix
          case طابقت --fix  →  FIX=1  →  shift

اللفة ٣:  $# = 0   →  الشرط [ $# -gt 0 ] بقى غلط  →  الحلقة وقفت
~~~

**الحلقة بتاكل الـ arguments واحد واحد لحد ما تخلص.**

---

## ٢. كل حالة لوحدها

### [[-d) DIR="$__{2:-}"; shift 2 ;;]]

| الحتة | معناها |
|---|---|
| [[-d)]] | الحالة دي بتشتغل لو [[$1]] بيساوي [[-d]] بالظبط |
| [[DIR="$__{2:-}"]] | خد الـ argument اللي بعد [[-d]] وحطه في [[DIR]] |
| [[shift 2]] | شيل **اتنين**: الخيار وقيمته |
| [[;;]] | نهاية الحالة (لازمة في bash) |

**ليه [[$__{2:-}]] مش [[$2]]؟**

لو حد كتب [[./perm.sh -d]] من غير قيمة، [[$2]] مش موجودة. ومع [[set -u]] في أول السكربت:

~~~text اتشغّل فعلًا (perm-bad.sh نفس السكربت بـ "$2" بدل "$__{2:-}")
$ ./perm-bad.sh -d; echo "exit=$?"
./perm-bad.sh: line 24: $2: unbound variable
exit=1
~~~

رسالة وحشة ومش بتقول المشكلة. [[$__{2:-}]] بتدّي نص فاضي فالسطر ده مبيقعش. بس خلي بالك: بعده على طول [[shift 2]]، ومفيش غير argument واحد، فـ [[shift 2]] بيفشل، و [[set -e]] بيقفل السكربت **ساكت** بكود 1 (الناتج تحت: ولا كلمة، والكود 1). الفحص اللي تحت عمره ما بيوصله. لو عايز رسالة واضحة: [[$__{2:?محتاج قيمة بعد -d}]] (آخر صف في الجدول تحت)، أو افحص [[$#]] قبل الـ [[shift]].

~~~text اتشغّل فعلًا (perm.sh بـ "$__{2:-}")
$ ./perm.sh -d; echo "exit=$?"
exit=1
~~~

| الشكل | لو [[$2]] مش موجودة |
|---|---|
| [[$2]] | السكربت بيقع برسالة [[unbound variable]] بسبب [[set -u]] |
| [[$__{2:-}]] | بيدّيك نص فاضي، والفحص اللي بعده يقرر |
| [[$__{2:-/tmp}]] | بيدّيك [[/tmp]] كقيمة افتراضية بدل الفاضي |
| [[$__{2:?محتاج قيمة بعد -d}]] | السكربت بيقف وبيطبع رسالتك انت على stderr |

### [[--fix) FIX=1; shift ;;]]

خيار من غير قيمة، فـ [[shift]] واحدة.

### [[-h|--help) usage; exit 0 ;;]]

[[|]] جوه [[case]] معناها «أو». والخروج بـ [[0]] لأن طلب المساعدة **مش خطأ**.

### [[*) ... exit 2 ;;]]

[[*]] بتطابق أي حاجة، فهي **لازم تبقى الأخيرة**.

~~~bash
*) echo "خيار مش معروف: $1" >&2; usage >&2; exit 2 ;;
~~~

- الرسالة فيها [[$1]] نفسه، فاليوزر يعرف غلط في إيه.
- [[>&2]] على الاتنين: الخطأ والمساعدة على stderr.
- [[exit 2]] = غلطة استخدام.

---

## ٣. نجرّب الأربعة

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، ومعاه echo تشخيصي بعد الحلقة)
$ ./perm.sh
DIR=. FIX=0
$ ./perm.sh --fix
DIR=. FIX=1
$ ./perm.sh -d /tmp --fix
DIR=/tmp FIX=1
$ ./perm.sh --nope
خيار مش معروف: --nope
perm.sh — افحص صلاحيات مشروع

  perm.sh [-d DIR] [--fix] [-h]

  -d DIR   الفولدر اللي هيتفحص (الافتراضي: الفولدر الحالي)
  --fix    صلّح فعلًا. من غيرها بيعرض بس.
  -h       المساعدة دي

  كود الخروج: 0 نضيف، 1 فيه مشاكل، 2 خطأ في الاستخدام
$ echo $?
2
~~~

---

## ٤. التحقق من الفولدر

~~~bash
[ -d "$DIR" ] || { echo "الفولدر مش موجود: $DIR" >&2; exit 2; }
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، perm.sh لحد هنا ومعاه echo تشخيصي بعد الحلقة)
$ ./perm.sh -d /nope; echo "exit=$?"
DIR=/nope FIX=0
الفولدر مش موجود: /nope
exit=2
~~~

### نفك السطر

| الحتة | معناها |
|---|---|
| [[[ -d "$DIR" ]]] | «ده فولدر موجود؟» |
| [[\|\|]] | «لو اللي قبلي فشل، نفّذ اللي بعدي» |
| [[{ ... ; }]] | جمّع الأمرين في مجموعة |
| [[>&2]] | ابعت الرسالة على stderr، فمتختلطش بالناتج العادي |
| [[exit 2]] | اخرج بكود ٢، يعني «غلطة في طريقة الاستخدام» |

### ليه [[{ }]] مش [[( )]]؟

~~~bash
[ -d "$DIR" ] || ( echo "..."; exit 2 )   # غلط!
~~~

[[( )]] بتشغّل الأوامر في **شيل فرعي**. فـ [[exit 2]] بتخرج من الشيل الفرعي، **والسكربت بيكمّل عادي**.

[[{ }]] بتشغّلهم في نفس الشيل، فـ [[exit]] بتخرج من السكربت.

> ومن غرايب bash: لازم **مسافة بعد [[{]]** و **فاصلة منقوطة قبل [[}]]**. من غيرهم بتاخد syntax error.

### و [[" "]] حوالين [[$DIR]]

~~~bash
[ -d "$DIR" ]
~~~

لو المسار فيه مسافة ([[/tmp/my folder]])، من غير علامات التنصيص bash هيفكّه لكلمتين و [[test]] هياخد arguments غلط. **حُط التنصيص على كل متغير في المسارات.**

---

## ٥. ليه مش [[getopts]]؟

~~~bash
while getopts ":d:fh" opt; do
    case $opt in
        d) DIR="$OPTARG" ;;
        f) FIX=1 ;;
        h) usage; exit 0 ;;
    esac
done
~~~

[[getopts]] أقصر وقياسي، بس:

| | [[getopts]] | الحلقة اليدوية |
|---|---|---|
| [[-d /tmp]] | ✔ | ✔ |
| [[--fix]] | ✘ **مش بيعرفها** | ✔ |
| [[-df /tmp]] مدمجة | ✔ | ✘ |
| موجود في أي شيل | ✔ | ✔ |

**والخيارات الطويلة هي السبب.** اليوزر بيتوقع [[--help]] و [[--fix]]، مش [[-h]] و [[-f]] بس.

> فيه كمان [[getopt]] (من غير s) وهو برنامج خارجي بيدعم الطويلة، بس سلوكه بيختلف بين لينكس والماك، فالحلقة اليدوية أأمن.

---

## الخلاصة

- [[while [ $# -gt 0 ]]] + [[case "$1"]] + [[shift]] = قارئ خيارات كامل في ١٠ سطور.
- [[shift 2]] للخيار اللي بياخد قيمة، [[shift]] للي من غير.
- [[$__{2:-}]] عشان [[set -u]] ميوقعش السكربت قبل رسالتك.
- [[>&2]] على كل رسالة خطأ، عشان [[> file]] ميبلعهاش.
- [[{ }]] مش [[( )]] لما يكون جواها [[exit]].
- [[*)]] آخر حالة دايمًا.
- [[getopts]] مبيعرفش [[--fix]]، وده سبب الحلقة اليدوية.`,
          lines: [
            R`[[$#]] فيه عدد الـ arguments اللي لسه متقريتش، و [[-gt 0]] يعني «أكبر من صفر». فاللوب بيفضل يلف طول ما فيه حاجة لسه متقريتش، وكل لفة بتاكل واحد أو اتنين بـ [[shift]] لحد ما العدد يوصل صفر ويقف.`,
            R`[[$1]] دايمًا هو أول argument **باقي**، لأن [[shift]] بيشيل اللي اتقرا. و [[case]] بيقارنه بالأشكال اللي تحت واحد واحد وبيشغّل أول واحد يطابق. والتنصيص حوالين [[$1]] عشان لو فيه مسافة يفضل قيمة واحدة.`,
            R`خيار بقيمة: [[$2]] هو اللي بعد [[-d]] (الفولدر)، و [[$__{2:-}]] معناها «لو مش موجود خده نص فاضي» عشان [[set -u]] ميوقعش السكربت برسالة [[unbound variable]]. و [[shift 2]] بيشيل الخيار وقيمته. خلي بالك: لو [[-d]] جت آخر حاجة من غير قيمة، [[shift 2]] بيفشل لأن مفيش اتنين يتشالوا، و [[set -e]] بيوقّف السكربت بكود ١ من غير رسالة.`,
            R`خيار من غير قيمة: وجوده لوحده هو المعلومة، فبنحط [[FIX=1]] (نرفع العلم) و [[shift]] واحدة بتشيله هو بس. و [[;;]] بتقفل الحالة دي عشان bash ميكمّلش على اللي بعدها.`,
            R`[[|]] جوه [[case]] معناها «أو»، فالحالة دي بتطابق [[-h]] أو [[--help]]. بنطبع المساعدة ونخرج بـ [[0]] لأن اليوزر طلبها بنفسه، ده مش خطأ.`,
            R`[[*]] بتطابق أي حاجة، فلازم تبقى آخر حالة: هي «أي خيار معرفتوش». بنطبع الخيار الغلط نفسه ([[$1]]) عشان اليوزر يعرف غلط فين، و [[>&2]] بيبعت الرسالة والمساعدة لـ stderr، و [[exit 2]] يعني «الأمر اتكتب غلط» حسب العقد اللي في المساعدة.`,
            R`[[esac]] ([[case]] بالمقلوب) بتقفل الـ [[case]].`,
            R`[[done]] بيقفل لوب الـ [[while]]، فبيرجع يفحص [[$#]] تاني.`,
            R`بعد ما قرينا الخيارات بنتأكد إن [[DIR]] فولدر موجود فعلًا: [[-d]] هنا اختبار «ده فولدر؟» (مش الخيار)، و [[||]] بتشغّل اللي بعدها بس لو فشل. والقوسين [[{ ...; }]] بيجمّعوا الرسالة و [[exit 2]] من غير شيل فرعي، فـ [[exit]] بتخرج من السكربت فعلًا. والتنصيص حوالين [[$DIR]] عشان المسارات اللي فيها مسافات.`
          ],
          ref: [
            { t: R`Bash manual: Conditional Constructs (case)`, url: "https://www.gnu.org/software/bash/manual/html_node/Conditional-Constructs.html" },
            { t: R`Bash manual: Bourne Shell Builtins (shift)`, url: "https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html" },
            { t: R`Bash manual: Shell Parameter Expansion ($__{1#*=} و $__{2:-})`, url: "https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html" },
          ],
          pre: [
            "bash/case",
            "bash/shift و --help",
            "bash/مشروع — الواجهة و --help",
          ],
        },

        {
          cmd: "مشروع — find بشروط الصلاحيات",
          title: "-perm 644 و -perm -o+w و -perm /o+w: تلات معاني",
          desc: R`قلب الأداة هو [[find]] بشرط صلاحيات. و [[-perm]] ليها **تلات أشكال** معناهم مختلف تمامًا، والخلط بينهم بيدي نتايج غلط من غير أي رسالة:

[[-perm 644]] الصلاحيات **بالظبط** 644، ولا بت زيادة ولا ناقصة.
[[-perm -o+w]] **على الأقل** البت دي: أي ملف الكل يقدر يكتب فيه، مهما كان الباقي. (الشرطة في الأول معناها «كل البتّات دي موجودة».)
[[-perm /o+w]] **أي واحدة** من البتّات دي موجودة. (مفيدة لما تسأل عن أكتر من بت بـ «أو».)

والنفي بـ [[!]]: [[! -perm 600]] يعني «أي حاجة صلاحياتها مش 600 بالظبط».

وبنستخدم التلاتة في تلات فحوصات:

[[find "$DIR" -type f -perm -o+w]] ملفات الكل يقدر يكتب فيها.
[[find "$DIR" -type f \( -name '.env' -o -name '*.pem' \) ! -perm 600]] أسرار صلاحياتها مش 600 بالظبط.
[[find "$DIR" -type f -name '*.sh' ! -perm -u+x]] سكربتات مش قابلة للتنفيذ لصاحبها.

و [[mapfile -t arr < <(find ...)]] بتحط كل سطر من الناتج في عنصر في مصفوفة. [[-t]] بتشيل سطر النهاية، و [[< <( )]] (process substitution) بتخلي ناتج الأمر يتقرا كأنه ملف — ودي ضرورية، لأن [[find | mapfile]] العادية مش هتشتغل (الـ pipe بيعمل شيل فرعي).`,
          example: R`find . -maxdepth 1 -type f -perm 644
find . -maxdepth 1 -type f -perm -o+w
find . -maxdepth 1 -type f ! -perm 600
find . -maxdepth 1 -type f -perm /o+w
mapfile -t ww < <(find "$DIR" -type f -perm -o+w ! -path '*/.git/*')`,
          flag: "script",
          try: R`اعمل أربع ملفات بصلاحيات [[644]] و [[666]] و [[600]] و [[777]]، وشغّل الأربع أوامر الأولى، وقارن مين طلع في كل واحدة وافهم ليه.`,
          practice: [
            { lvl: 'سريع', t: R`دوّر على البرامج اللي بتشتغل بصلاحيات صاحبها (setuid) بـ [[find /usr/bin -perm -4000 -type f]]، وبعدين [[ls -l /usr/bin/passwd]].`, done: R`على ubuntu:24.04 طلعت ٨: [[chfn]] و [[chsh]] و [[gpasswd]] و [[mount]] و [[newgrp]] و [[passwd]] و [[su]] و [[umount]]، و [[ls -l]] بيبدأ بـ [[-rwsr-xr-x]]: الـ [[s]] مكان [[x]] بتاع صاحب الملف.`, sol: R`~~~text اتشغّل فعلًا (docker run --rm ubuntu:24.04، root)
$ grep PRETTY /etc/os-release
PRETTY_NAME="Ubuntu 24.04.5 LTS"
$ find /usr/bin -perm -4000 -type f
/usr/bin/mount
/usr/bin/chsh
/usr/bin/gpasswd
/usr/bin/passwd
/usr/bin/umount
/usr/bin/newgrp
/usr/bin/su
/usr/bin/chfn
$ find /usr/bin -perm -4000 -type f | wc -l
8
$ ls -l /usr/bin/passwd
-rwsr-xr-x 1 root root 64152 May 30  2024 /usr/bin/passwd
$ stat -c "%a %A %n" /usr/bin/passwd
4755 -rwsr-xr-x /usr/bin/passwd
~~~

**ليه كده:**
- [[-perm -4000]]: «البت ده موجود، والباقي ميهمنيش». و [[4000]] هو بت setuid، فبيطلع أي برنامج عليه setuid مهما كانت باقي الصلاحيات.
- التمانية دول كلهم محتاجين يكتبوا في ملفات بتاعة root: [[passwd]] بيكتب في [[/etc/shadow]]، و [[su]] بيبدّل اليوزر، و [[mount]] بيركّب ديسكات. فاليوزر العادي بيشغّلهم وهم شغالين كـ root.
- [[-rwsr-xr-x]]: الـ [[s]] في مكان [[x]] بتاع صاحب الملف = setuid و قابل للتنفيذ. و [[stat]] بيطبعها [[4755]]: الـ [[4]] في الأول هو setuid.

**الغلطة الشائعة:** تكتب [[-perm 4000]] من غير شرطة. دي مطابقة تامة، يعني الصلاحية لازم تبقى [[4000]] بالظبط ([[---S------]])، ومفيش برنامج كده، فالناتج فاضي وتفتكر إن الجهاز نضيف. وعلى سيرفرك الرقم هيبقى أكتر من ٨. في معمل تاني (أوبونتو نفسها ومتسطّب عليها [[sudo]]) طلعوا ٩:

~~~text اتشغّل فعلًا (ubuntu:24.04 ومعاها sudo، يوزر ali)
$ find /usr/bin -perm -4000 -type f | wc -l
9
$ find /usr/bin -perm -4000 -type f -name sudo
/usr/bin/sudo
~~~` },
            { lvl: 'تطبيق', t: R`اعمل [[mkdir -p ~/lab/open && chmod 777 ~/lab/open]]، ودوّر على الفولدرات اللي الكل يقدر يكتب فيها ومن غير sticky bit: [[find ~/lab -type d -perm -0002 ! -perm -1000]]. وقارن بـ [[ls -ld /tmp]].`, done: R`[[~/lab/open]] طلع في الناتج، و [[ls -ld /tmp]] بيبدأ بـ [[drwxrwxrwt]]: الـ [[t]] في الآخر هو الـ sticky bit، وده اللي بيمنع أي حد يمسح ملفات غيره في [[/tmp]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ stat -c "%A %a %n" ~/lab/f1/*
drwxr-xr-x 755 /home/ali/lab/f1/normal
drwxrwxrwx 777 /home/ali/lab/f1/open
drwxrwxrwt 1777 /home/ali/lab/f1/shared
$ find ~/lab/f1 -type d -perm -0002 ! -perm -1000
/home/ali/lab/f1/open
$ ls -ld /tmp | cut -c1-10
drwxrwxrwt
~~~

**ليه كده:**
- فيه تلات فولدرات: [[normal]] بـ 755، و [[open]] بـ 777، و [[shared]] بـ 1777 (زي [[/tmp]]).
- [[-perm -0002]]: بت «الكل يكتب» موجود، فبيطلع [[open]] و [[shared]]. و [[! -perm -1000]]: ومش عليه sticky bit، فبيشيل [[shared]]. فاضل [[open]] لوحده، وهو الخطر الحقيقي.
- [[drwxrwxrwt]]: الـ [[t]] مكان آخر [[x]] هو الـ sticky bit. في فولدر عليه البت ده، أي حد يقدر يعمل ملف، بس محدش يقدر يمسح أو يغيّر اسم ملف مش بتاعه.

**الغلطة الشائعة:** تعمل فولدر مشترك بـ [[chmod 777]] عشان «الكل يقدر يكتب»، فأي يوزر يقدر يمسح شغل غيره. الصح [[chmod 1777]] زي [[/tmp]]، أو أحسن: جروب مشترك و [[chmod 2775]].` },
            { lvl: 'تحدي', t: R`اطبع كل سكربتات [[*.sh]] اللي مش قابلة للتنفيذ بالصلاحية وصاحب الملف والمسار في سطر واحد بـ [[-printf '%m %u %p\n']]، مع استبعاد [[.git]] و [[node_modules]].`, done: R`ملف [[a.sh]] بـ 644 بيطلع كده: [[644 root ./a.sh]] (أو اسم اليوزر بتاعك)، والرقم من غير صفر في الأول. وملف جوه [[node_modules]] بنفس الصلاحية مش ظاهر.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ find . \( -name .git -o -name node_modules \) -prune -o -type f -name '*.sh' ! -perm -u+x -printf '%m %u %p\n'
644 ali ./a.sh
$ find . -type f -name '*.sh' ! -perm -u+x -printf '%m %u %p\n' | sort
644 ali ./.git/d.sh
644 ali ./a.sh
644 ali ./node_modules/x/c.sh
~~~

**ليه كده:**
- [[\( -name .git -o -name node_modules \) -prune]]: أول ما [[find]] يوصل لفولدر بالاسم ده بيقف ومبيدخلوش خالص. و [[-o]] بعدها معناها «أو كمّل باقي الشروط على أي حاجة تانية».
- [[-printf '%m %u %p\n']]: [[%m]] الصلاحية أوكتال من غير صفر في الأول ([[644]] مش [[0644]])، و [[%u]] اسم صاحب الملف، و [[%p]] المسار. والـ [[\n]] لازم تكتبها بنفسك.
- [[sub/b.sh]] مش ظاهر لأنه 755 أصلًا. والتشغيلة التانية من غير [[-prune]] بيّنت الاتنين المستخبيين ([[.git/d.sh]] و [[node_modules/x/c.sh]]): ده اللي كان هيطلع لو نسيت الاستبعاد.

**الغلطة الشائعة:** تستخدم [[! -path '*/node_modules/*']] بدل [[-prune]]. النتيجة نفسها، بس [[find]] بيدخل كل فولدر جوه [[node_modules]] (آلاف) وبعدين يرمي النتيجة. [[-prune]] مبيدخلش أصلًا، فالمفروض يبقى أسرع بكتير على مشروع Node حقيقي (حسب طريقة شغل [[find]] في توثيقه؛ الوقت متقاسش هنا).` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04)
$ ls -l
-rw-r--r-- a      (644)
-rw-rw-rw- b      (666)
-rw------- c      (600)
-rwxrwxrwx e      (777)

$ find . -maxdepth 1 -type f -perm 644
./a

$ find . -maxdepth 1 -type f -perm -o+w
./b
./e

$ find . -maxdepth 1 -type f ! -perm 600
./b
./a
./e

$ find . -maxdepth 1 -type f -perm /o+w
./b
./e
~~~

| الأمر | طلّع | ليه |
|---|---|---|
| [[-perm 644]] | [[a]] بس | مطابقة **تامة** |
| [[-perm -o+w]] | [[b]] و [[e]] | الاتنين فيهم بت الكتابة للكل |
| [[! -perm 600]] | [[a]] و [[b]] و [[e]] | كل اللي مش 600 بالظبط |
| [[-perm /o+w]] | [[b]] و [[e]] | نفس [[-o+w]] هنا لأن بت واحدة |

**[[-o+w]] و [[/o+w]] طلّعوا نفس النتيجة** لأن إحنا بنسأل عن **بت واحدة**. الفرق بيبان مع أكتر من واحدة: [[-perm -u+w,o+w]] يعني «الاتنين»، و [[-perm /u+w,o+w]] يعني «واحدة على الأقل».`,
          deep: {
            why: R`الفرق بين التلاتة مش واضح من الشكل، والنتيجة الغلط مش بترمي error — بترجّع ليستة ناقصة أو زيادة. وفي أداة بتعدّل صلاحيات، ده فرق بين أداة مفيدة وأداة بتكسر مشروعك.`,
            how: R`**التلات أشكال:**

~~~text
-perm 644     ← بالظبط. الـ 9 بتّات كلها لازم تطابق.
-perm -644    ← على الأقل. كل بت في 644 لازم تكون موجودة (وممكن زيادة).
-perm /644    ← أي واحدة. بت واحدة على الأقل من 644 موجودة.
~~~

وبالصيغة الرمزية:

| الشكل | معناه |
|---|---|
| [[-perm -o+w]] | بت الكتابة للآخرين موجودة |
| [[-perm -u+x,g+x]] | **الاتنين** موجودين: المالك والجروب عندهم تنفيذ |
| [[-perm /u+x,g+x]] | **واحد على الأقل** موجود: المالك أو الجروب عنده تنفيذ |
| [[! -perm 600]] | مش 600 بالظبط |

**الأقواس والـ [[-o]]:**

~~~bash
find "$DIR" -type f \( -name '.env' -o -name '*.pem' \) ! -perm 600
~~~

| الحتة | معناها |
|---|---|
| [[\( ... \)]] | تجميع. الشرطة المايلة عشان bash ميفسّرش الأقواس |
| [[-o]] | أو (في [[find]] مش في الشيل) |
| [[! -perm 600]] | و **مش** 600 |

الشروط المتجاورة في [[find]] معناها **و** ضمنيًا. فالسطر معناه: ملف، و(اسمه .env أو اسمه *.pem)، ومش 600.

**من غير الأقواس** كان هيبقى: ملف واسمه .env، **أو** (اسمه *.pem ومش 600). نتيجة مختلفة خالص.

**[[mapfile]] و process substitution:**

~~~bash
mapfile -t ww < <(find ...)
~~~

| الحتة | معناها |
|---|---|
| [[mapfile -t arr]] | حط كل سطر في عنصر، [[-t]] تشيل سطر النهاية |
| [[< <( )]] | اقرا من ناتج الأمر كأنه ملف |

**ليه مش [[find ... \| mapfile -t ww]]؟**

لأن الـ pipe بيشغّل الطرف اليمين في **شيل فرعي**، فالمصفوفة بتتملى هناك وتموت. وده من أشهر فخاخ bash:

~~~bash
n=0
find . -type f | while read -r f; do n=$((n+1)); done
echo "$n"      # بيطبع 0!
~~~

**وفخ الأسامي اللي فيها سطر جديد:** اسم ملف ممكن يحتوي على [[\n]] نظريًا. الحل الكامل:

~~~bash
mapfile -d '' -t ww < <(find ... -print0)
~~~

[[-print0]] بتفصل بـ byte صفر، و [[-d '']] بتقول لـ mapfile تستخدم نفس الفاصل. (درس «find -print0 | while read».)

**[[! -path '*/.git/*']]** بتستثني فولدر git، وإلا هتلاقي الأداة بتعدّل في ملفات git الداخلية.`,
            when: "أي فحص أو تنظيف على ملفات بشرط صلاحيات أو نوع أو اسم.",
            mistakes: R`[[-perm 644]] وانت قاصد «على الأقل». دي بتطلّع 644 بالظبط بس، فملف 664 مش هيتمسك.

ونسيان [[\( \)]] حوالين شروط الـ [[-o]]، فالأولوية تطلع غلط.

و [[find | while read]] وانت عايز تعدّل متغير برّاني. الـ pipe بيعمل شيل فرعي.

ونسيان [[! -path '*/.git/*']]، فالأداة تلعب في ملفات git.`
          },
          teach: R`## الفكرة

[[-perm]] ليها تلات معاني مختلفة حسب أول حرف. والخطأ فيها **مش بيرمي رسالة**، بيرجّع ليستة غلط.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]] على أربع ملفات تجربة.

---

## ١. الملفات اللي هنجرّب عليها

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، bash 5.2.21)
$ : > a; chmod 644 a
: > b; chmod 666 b
: > c; chmod 600 c
: > e; chmod 777 e
$ ls -l
total 0
-rw-r--r-- 1 root root 0 Dec 24 02:39 a
-rw-rw-rw- 1 root root 0 Dec 24 02:39 b
-rw------- 1 root root 0 Dec 24 02:39 c
-rwxrwxrwx 1 root root 0 Dec 24 02:39 e
~~~

> [[: > a]] بتعمل ملف فاضي. الـ [[:]] أمر مبيعملش حاجة وبينجح، و [[>]] بتعمل الملف.

---

## ٢. [[-perm 644]]: بالظبط

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، bash 5.2.21)
$ find . -maxdepth 1 -type f -perm 644
./a
~~~

**ملف واحد بس.** [[a]] هو الوحيد اللي صلاحياته **644 بالظبط**.

[[b]] (666) و [[e]] (777) فيهم بت الكتابة للكل، بس مش مطابقين، فاتسابوا.

---

## ٣. [[-perm -o+w]]: على الأقل

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، bash 5.2.21)
$ find . -maxdepth 1 -type f -perm -o+w
./b
./e
~~~

**الشرطة في الأول** معناها: «البتّات دي موجودة، ومش مهم الباقي».

| الملف | الصلاحيات | فيه [[o+w]]؟ |
|---|---|---|
| [[a]] | 644 | لأ |
| [[b]] | 666 | **أيوه** |
| [[c]] | 600 | لأ |
| [[e]] | 777 | **أيوه** |

**ودي اللي إحنا محتاجينها** في الفحص: «أي ملف الكل يقدر يكتب فيه»، مش «ملف بالظبط 666».

---

## ٤. [[! -perm 600]]: النفي

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، bash 5.2.21)
$ find . -maxdepth 1 -type f ! -perm 600
./b
./a
./e
~~~

كل حاجة **ما عدا** [[c]]. و [[!]] بتنفي الشرط اللي بعدها.

**وده اللي بنستخدمه للأسرار:** ملف [[.env]] المفروض يبقى [[600]] بالظبط (صاحبه بس). أي حاجة تانية مشكلة.

---

## ٥. [[-perm /o+w]]: أي واحدة

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، bash 5.2.21)
$ find . -maxdepth 1 -type f -perm /o+w
./b
./e
~~~

نفس ناتج [[-o+w]]. **ليه؟** لأن إحنا بنسأل عن **بت واحدة**، والفرق بين «كلهم» و «واحد على الأقل» بيبان مع أكتر من بت:

| الشرط | معناه |
|---|---|
| [[-perm -u+x,g+x]] | المالك **و** الجروب الاتنين عندهم تنفيذ |
| [[-perm /u+x,g+x]] | واحد منهم **على الأقل** |

---

## ٦. جدول التلاتة

~~~text
-perm 644      بالظبط        ← a
-perm -o+w     على الأقل     ← b, e
-perm /o+w     أي واحدة      ← b, e
! -perm 600    النفي         ← a, b, e
~~~

| البادئة | معناها | تستخدمها لما |
|---|---|---|
| مفيش | مطابقة تامة | عايز قيمة محددة ([[.env]] = 600) |
| [[-]] | كل البتّات دي موجودة | عايز تمسك خطر ([[o+w]]) |
| [[/]] | واحدة على الأقل | عايز «أو» بين بتّات |
| [[!]] | النفي | عايز اللي **مش** مطابق |

---

## ٧. الفحوصات التلاتة بتاعتنا

~~~bash
mapfile -t ww  < <(find "$DIR" -type f -perm -o+w ! -path '*/.git/*')
mapfile -t sec < <(find "$DIR" -type f \( -name '.env' -o -name '*.pem' -o -name 'id_rsa' \) ! -perm 600 ! -path '*/.git/*')
mapfile -t shs < <(find "$DIR" -type f -name '*.sh' ! -perm -u+x ! -path '*/.git/*')
~~~

### السطر التاني بالذات

~~~bash
find "$DIR" -type f \( -name '.env' -o -name '*.pem' -o -name 'id_rsa' \) ! -perm 600
~~~

| الحتة | معناها |
|---|---|
| [[-type f]] | ملفات عادية بس، من غير فولدرات ولا روابط |
| [[\( ... \)]] | تجميع، والشرطة المايلة عشان bash ميفسّرش الأقواس |
| [[-o]] | **أو** (دي بتاعة find مش بتاعة الشيل) |
| [[! -perm 600]] | ومش 600 بالظبط |

**الشروط المتجاورة في find معناها «و» ضمنيًا.** فالسطر: ملف، **و**(اسمه كذا أو كذا أو كذا)، **و**مش 600.

### من غير الأقواس

~~~bash
find . -type f -name '.env' -o -name '*.pem' ! -perm 600
~~~

ده معناه: (ملف واسمه .env) **أو** (اسمه *.pem ومش 600). **نتيجة مختلفة تمامًا**، ومفيش رسالة تنبهك:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0)
$ stat -c "%a %n" .env key.pem old.pem
600 .env
644 key.pem
600 old.pem
$ find . -type f \( -name '.env' -o -name '*.pem' \) ! -perm 600
./key.pem
$ find . -type f -name '.env' -o -name '*.pem' ! -perm 600
./.env
./key.pem
~~~

[[.env]] صلاحياته 600 وطلع برضه، لأن نصه الأول ملوش علاقة بـ [[! -perm 600]].

### [[! -path '*/.git/*']]

بتستثني كل اللي جوه [[.git]]. من غيرها الأداة هتعدّل في ملفات git الداخلية — وده بيبوّظ المستودع.

---

## ٨. [[mapfile]] وليه [[< <( )]]

~~~bash
mapfile -t ww < <(find ...)
~~~

| الحتة | معناها |
|---|---|
| [[mapfile -t arr]] | حط كل سطر في عنصر من المصفوفة |
| [[-t]] | شيل سطر النهاية من كل عنصر |
| [[< <( )]] | اقرا ناتج الأمر كأنه ملف (process substitution) |

### ليه مش pipe؟

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، bash 5.2.21)
$ find . -type f | mapfile -t ww
echo "$__{#ww[@]}"
0
$ mapfile -t ww < <(find . -type f)
echo "$__{#ww[@]}"
4
~~~

**صفر.** الـ pipe بيشغّل الطرف اليمين في **شيل فرعي**، فالمصفوفة اتملت هناك وماتت مع الشيل الفرعي.

ونفس الفخ في:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU findutils 4.9.0، bash 5.2.21)
$ n=0
find . -type f | while read -r f; do n=$((n+1)); done
echo "$n"
0
~~~

[[< <( )]] بتتفادى ده: الحلقة بتشتغل في الشيل الأصلي، والأمر هو اللي في الفرعي.

> وللأسامي اللي فيها سطر جديد (نادرة بس ممكنة): [[mapfile -d '' -t ww < <(find ... -print0)]].

---

## الخلاصة

- [[-perm 644]] بالظبط، [[-perm -644]] على الأقل، [[-perm /644]] أي واحدة، [[!]] للنفي.
- الخطأ في اختيارهم **مش بيرمي رسالة**، بيرجّع ليستة غلط.
- الشروط المتجاورة في [[find]] معناها «و»؛ [[-o]] للـ «أو»، و [[\( \)]] للتجميع.
- [[! -path '*/.git/*']] في أي أداة بتعدّل ملفات.
- [[mapfile -t arr < <(cmd)]] مش [[cmd | mapfile]]: الـ pipe بيعمل شيل فرعي والمصفوفة بتموت فيه.`,
          lines: [
            R`[[-maxdepth 1]] بيخلي [[find]] يبص في الفولدر الحالي بس من غير ما ينزل جوه الفولدرات، و [[-type f]] ملفات عادية بس من غير فولدرات. و [[-perm 644]] من غير علامة قبل الرقم معناها مطابقة **تامة**: الصلاحيات لازم تكون 644 بالظبط، فملف 664 مثلًا مش هيطلع.`,
            R`[[-perm -o+w]] بالشرطة قبلها معناها «على الأقل»: أي ملف فيه بت الكتابة للآخرين ([[o]] = others، [[w]] = write) مهما كان باقي الصلاحيات. ده اللي بيمسك الملفات الخطر اللي أي يوزر على الجهاز يقدر يعدّل فيها.`,
            R`[[!]] قبل الشرط بتقلبه: «كل ملف صلاحياته **مش** 600 بالظبط». مفيد للملفات اللي المفروض تبقى 600 (زي [[.env]] والمفاتيح)، فأي حاجة غير كده تطلع.`,
            R`[[-perm /o+w]] بالشرطة المايلة معناها «أي بت واحدة على الأقل من دول». هنا طلّعت نفس نتيجة [[-o+w]] لأننا بنسأل عن بت واحدة، والفرق بيبان مع أكتر من بت: [[-u+w,o+w]] الاتنين لازم، و [[/u+w,o+w]] واحدة منهم تكفي.`,
            R`[[mapfile -t ww]] بتحط كل سطر من ناتج [[find]] (مسار ملف) عنصر في مصفوفة [[ww]]، و [[-t]] بتشيل الـ newline من آخر كل مسار. و [[! -path '*/.git/*']] بتستثني ملفات git الداخلية عشان الأداة متلمسهاش. و [[< <( )]] مش [[|]] لأن الـ pipe بيشغّل [[mapfile]] في شيل فرعي والمصفوفة بتموت معاه.`
          ],
          ref: [
            { t: R`find(1): -perm و -prune و -printf`, url: "https://man7.org/linux/man-pages/man1/find.1.html" },
            { t: R`chmod(1)`, url: "https://man7.org/linux/man-pages/man1/chmod.1.html" },
            { t: R`inode(7): بتات setuid و sticky`, url: "https://man7.org/linux/man-pages/man7/inode.7.html" },
          ],
          pre: [
            "bash/find",
            "bash/chmod",
            "bash/setuid و setgid و sticky bit",
          ],
        },

        {
          cmd: "مشروع — التقرير والإصلاح",
          title: "دالة واحدة بتعرض وتصلّح، والعدّاد بيحدد كود الخروج",
          desc: R`دلوقتي عندنا تلات مصفوفات بالمشاكل. فاضل نعرضها، ونصلّحها لو اليوزر طلب.

والفكرة اللي بتوفّر تكرار: **دالة واحدة** بتاخد اسم المجموعة، والصلاحية الصح، وقايمة الملفات — وبتعمل الاتنين (العرض والإصلاح) حسب [[$FIX]].

[[report "أسرار مكشوفة" 600 "$__{sec[@]}"]]

[[stat -c '%a' "$f"]] بتطبع الصلاحيات الحالية بالأرقام ([[644]]). و [[%a]] هو «access rights in octal».

[[local]] جوه الدالة بتخلي المتغير محلي، وده مهم لأن [[f]] و [[found]] أسامي عامة ممكن تتعارض.

و [[issues]] **مش** [[local]] عن قصد: هو عدّاد عام بيتجمّع من التلات نداءات، وفي الآخر بيحدد كود الخروج.

**وترتيب الطباعة مقصود:** العنوان بيتطبع **مرة واحدة** وبس لما يبقى فيه مشكلة فعلًا. [[found=0]] في الأول و [[found=1]] بعد أول ملف هو اللي بيعمل ده. من غيره الأداة هتطبع تلات عناوين فاضية على مشروع نضيف.

وفي الآخر تلات حالات: نضيف ([[exit 0]])، أو اتصلح ([[exit 0]])، أو فيه مشاكل ومتصلحتش ([[exit 1]]).`,
          example: R`report() {
    local label="$1" mode="$2"; shift 2
    local f found=0
    for f in "$@"; do
        [ -e "$f" ] || continue
        if [ "$found" -eq 0 ]; then
            printf '%s (المفروض %s):\n' "$label" "$mode"
            found=1
        fi
        issues=$((issues + 1))
        printf '  %-4s %s' "$(stat -c '%a' "$f")" "$f"
        if [ "$FIX" -eq 1 ]; then
            chmod "$mode" "$f"
            printf '  -> %s' "$mode"
        fi
        printf '\n'
    done
}`,
          flag: "script danger",
          try: R`اعمل فولدر [[proj]] فيه [[.env]] بصلاحية 644، و [[src/app.js]] بـ 666، و [[build.sh]] بـ 644. شغّل الأداة من غير [[--fix]] وشوف كود الخروج، وبعدين بـ [[--fix]]، وبعدين تاني من غيرها.`,
          practice: [
            { lvl: 'سريع', t: R`زوّد فئة رابعة: فولدرات الكل يقدر يكتب فيها ([[-type d -perm -o+w]]) والمفروض 755، بنفس [[report]] من غير ما تغيّر الدالة.`, done: R`فولدر بـ 777 ظهر تحت العنوان الجديد، وبعد [[--fix]] بقى [[stat -c %a]] عليه بيطبع 755، والتشغيلة اللي بعدها بتقول «نضيف» و [[echo $?]] بيطبع 0.`, sol: R`الفئة الرابعة سطرين بس، و [[report]] زي ما هي. [[diff]] بيبيّن الفرق عن [[perm.sh]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ diff perm.sh perm4.sh
34a35
> mapfile -t wd  < <(find "$DIR" -type d -perm -o+w ! -path '*/.git/*')
59a61
> report "فولدرات الكل يقدر يكتب فيها" 755 "$__{wd[@]}"
$ ./perm4.sh -d proj; echo "exit=$?"
فولدرات الكل يقدر يكتب فيها (المفروض 755):
  777  proj/open
فيه 1 مشكلة. شغّل بـ --fix عشان تتصلح.
exit=1
$ ./perm4.sh -d proj --fix; echo "exit=$?"
فولدرات الكل يقدر يكتب فيها (المفروض 755):
  777  proj/open  -> 755
اتصلح: 1
exit=0
$ stat -c %a proj/open
755
$ ./perm4.sh -d proj; echo "exit=$?"
نضيف: مفيش مشاكل في proj
exit=0
~~~

**ليه كده:**
- [[report]] مبتعرفش هي بتفحص إيه: بتاخد عنوان وصلاحية وقايمة مسارات. فأي فئة جديدة = [[mapfile]] بـ [[find]] جديد، ونداء [[report]] جديد.
- [[-type d -perm -o+w]]: فولدرات بس، وبت «الكل يكتب» موجود. و [[proj/src]] مش ظاهر لأنه 755.
- [[chmod 755]] على فولدر = صاحبه يكتب، والباقي يقرا ويدخل. والتشغيلة التالتة «نضيف» و 0.

**الغلطة الشائعة:** تحط [[755]] على فولدر مشترك قاصد إن الكل يكتب فيه (زي فولدر رفع ملفات)، فالأداة تبوّظه. فولدر زي ده المفروض يبقى [[1777]] (sticky)، وساعتها حط [[! -perm -1000]] في الـ [[find]] عشان الأداة تسيبه.` },
            { lvl: 'تطبيق', t: R`اعمل [[.git/hooks/pre-commit]] في repo تجربة بيشغّل [[perm.sh -d . >/dev/null]]، ولو رجع غير صفر يطبع «شغّل perm.sh --fix» ويرفض. جرّب [[git commit]] و [[.env]] بـ 644.`, done: R`[[git commit]] اترفض برسالتك و [[echo $?]] بيطبع 1، وبعد [[perm.sh -d . --fix]] نفس الـ commit عدّى بـ 0.`, sol: R`~~~bash .git/hooks/pre-commit
#!/usr/bin/env bash
# pre-commit: refuse the commit when perm.sh finds permission problems in the working tree
if ! ./tools/perm.sh -d . >/dev/null; then
    echo "pre-commit: فيه صلاحيات غلط. شغّل: ./tools/perm.sh -d . --fix" >&2
    exit 1
fi
~~~

ريبو تجربة فيه [[tools/perm.sh]] و [[.env]] بـ 644، والاتنين متضافين بـ [[git add]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، git 2.43.0، يوزر ali)
$ cat .git/hooks/pre-commit
#!/usr/bin/env bash
# pre-commit: refuse the commit when perm.sh finds permission problems in the working tree
if ! ./tools/perm.sh -d . >/dev/null; then
    echo "pre-commit: فيه صلاحيات غلط. شغّل: ./tools/perm.sh -d . --fix" >&2
    exit 1
fi
$ git commit -q -m "first"; echo "exit=$?"
pre-commit: فيه صلاحيات غلط. شغّل: ./tools/perm.sh -d . --fix
exit=1
$ git log --oneline 2>&1 | head -1
fatal: your current branch 'main' does not have any commits yet
$ ./tools/perm.sh -d . --fix; echo "exit=$?"
أسرار مكشوفة (المفروض 600):
  644  ./.env  -> 600
اتصلح: 1
exit=0
$ git commit -q -m "first"; echo "exit=$?"
exit=0
$ git log --oneline | wc -l
1
~~~

**ليه كده:**
- git بيشغّل [[.git/hooks/pre-commit]] قبل كل commit، ولو رجع غير صفر الـ commit بيتلغي. عشان كده [[git log]] قال إن مفيش commits لسه.
- [[>/dev/null]] بيخفي تقرير الأداة، فاليوزر بيشوف سطر واحد واضح فيه الأمر اللي يصلّح. والرسالة على stderr عشان git بيعرضها.
- الـ hook لازم يبقى قابل للتنفيذ ([[chmod +x]])، وإلا git بيعدّيه (التجربة تحت).
- بعد [[--fix]] نفس الـ commit عدّى بـ 0 من غير ما نعمل [[git add]] تاني: git مبيحفظش 600 ولا 644 (بيحفظ بت التنفيذ بس)، فتغيير [[.env]] مش تغيير في نظره.

جرّبنا نشيل [[x]] من الـ hook: git عدّاه، وطبع [[hint]] بس، والـ commit عدّى بـ 0. يعني الفحص اتلغى فعليًا، والتنبيه ده سهل يعدّي من غير ما تاخد بالك:

~~~text اتشغّل فعلًا (نفس الريبو بعد chmod -x على الـ hook)
$ git commit -q -m "hook not executable"; echo "exit=$?"
hint: The '.git/hooks/pre-commit' hook was ignored because it's not set as executable.
hint: You can disable this warning with $__btgit config advice.ignoredHook false$__bt.
exit=0
~~~

**الغلطة الشائعة:** تفتكر إن الـ hook بيحمي الريبو. هو بيتشغّل على جهازك بس، ومش بيتنسخ مع [[git clone]]، وأي حد يقدر يعدّيه بـ [[git commit --no-verify]]. الحماية الحقيقية في CI (المشروع «perm.sh في git hook وفي CI»).` },
            { lvl: 'تحدي', t: R`اعمل ملف اسمه فيه سطر جديد: [[touch $'bad\nname.sh'; chmod 644 $'bad\nname.sh']] وشغّل الأداة. وبعدين حوّل الـ [[mapfile]] لـ [[mapfile -d '' -t]] مع [[find ... -print0]].`, done: R`قبل التصليح الأداة قالت «نضيف» و [[echo $?]] طبع 0 رغم إن الملف 644: [[mapfile -t]] قسم الاسم لاتنين ملهمش وجود، وسطر [[-e]] اللي قبل [[continue]] عدّاهم ساكت. بعد [[-print0]] الملف ظهر، و [[--fix]] خلّى [[stat -c %a]] عليه يطبع 755.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ ls t | cat -A
bad$
name.sh$
$ find t -type f -name '*.sh' ! -perm -u+x | cat -A
t/bad$
name.sh$
$ ./perm.sh -d t; echo "exit=$?"
نضيف: مفيش مشاكل في t
exit=0
$ diff perm.sh perm0.sh
32,34c32,34
< mapfile -t ww  < <(find "$DIR" -type f -perm -o+w ! -path '*/.git/*')
< mapfile -t sec < <(find "$DIR" -type f \( -name '.env' -o -name '*.pem' -o -name 'id_rsa' \) ! -perm 600 ! -path '*/.git/*')
< mapfile -t shs < <(find "$DIR" -type f -name '*.sh' ! -perm -u+x ! -path '*/.git/*')
---
> mapfile -d '' -t ww  < <(find "$DIR" -type f -perm -o+w ! -path '*/.git/*' -print0)
> mapfile -d '' -t sec < <(find "$DIR" -type f \( -name '.env' -o -name '*.pem' -o -name 'id_rsa' \) ! -perm 600 ! -path '*/.git/*' -print0)
> mapfile -d '' -t shs < <(find "$DIR" -type f -name '*.sh' ! -perm -u+x ! -path '*/.git/*' -print0)
$ ./perm0.sh -d t; echo "exit=$?"
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  t/bad
name.sh
فيه 1 مشكلة. شغّل بـ --fix عشان تتصلح.
exit=1
$ ./perm0.sh -d t --fix; echo "exit=$?"
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  t/bad
name.sh  -> 755
اتصلح: 1
exit=0
$ stat -c %a t/bad*
755
~~~

**ليه كده:**
- [[ls t | cat -A]] و [[find ... | cat -A]] بيّنوا إن الاسم الواحد طالع سطرين: [[t/bad]] و [[name.sh]].
- [[mapfile -t]] بتقطّع على كل سطر جديد، فالمصفوفة بقى فيها مسارين ملهمش وجود. و [[[ -e "$f" ] || continue]] في [[report]] عدّاهم ساكت، والنتيجة «نضيف» و 0 والملف لسه 644.
- [[-print0]] بيفصل المسارات بـ byte صفر، وده الحرف الوحيد اللي مينفعش يبقى في اسم ملف. و [[mapfile -d '']] بتقطّع على نفس الحرف، فالاسم رجع عنصر واحد.
- السطر الجديد ظاهر في التقرير نفسه لأن [[printf '%s']] بيطبع الاسم زي ما هو. والإصلاح اشتغل: [[stat]] قال 755.

**الغلطة الشائعة:** تشيل سطر [[[ -e "$f" ] || continue]] عشان «الأداة بتسكت». من غيره [[stat]] بيشتكي على النصين، والعدّاد بيقول 2 بدل 1 (الملف لسه 644 في التشغيلة دي):

~~~text اتشغّل فعلًا (perm.sh من غير سطر -e)
$ ./perm-noe.sh -d t; echo "exit=$?"
سكربتات مش قابلة للتنفيذ (المفروض 755):
stat: cannot statx 't/bad': No such file or directory
       t/bad
stat: cannot statx 'name.sh': No such file or directory
       name.sh
فيه 2 مشكلة. شغّل بـ --fix عشان تتصلح.
exit=1
~~~

الصوت العالي أحسن من السكوت، بس الأرقام غلط. الحل الصح هو [[-print0]] من الأول. ولو عايز التقرير يبيّن الأسامي الغريبة في سطر واحد، اطبعها بـ [[printf '%q']] (زي [[perm-audit]] في مشروع السيرفر).` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04، اتشغّل فعلًا)
$ ./perm.sh -d /tmp/proj
ملفات الكل يقدر يكتب فيها (المفروض 644):
  666  /tmp/proj/src/app.js
أسرار مكشوفة (المفروض 600):
  644  /tmp/proj/.env
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  /tmp/proj/build.sh
فيه 3 مشكلة. شغّل بـ --fix عشان تتصلح.
exit=1

$ ./perm.sh -d /tmp/proj --fix
ملفات الكل يقدر يكتب فيها (المفروض 644):
  666  /tmp/proj/src/app.js  -> 644
أسرار مكشوفة (المفروض 600):
  644  /tmp/proj/.env  -> 600
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  /tmp/proj/build.sh  -> 755
اتصلح: 3
exit=0

$ ./perm.sh -d /tmp/proj
نضيف: مفيش مشاكل في /tmp/proj
exit=0
~~~

**والملفات فعلًا اتغيّرت** (كانت 644 و 644 و 666):

~~~text اتشغّل فعلًا (نفس التشغيلة)
$ stat -c "%A %a %n" /tmp/proj/.env /tmp/proj/build.sh /tmp/proj/src/app.js
-rw------- 600 /tmp/proj/.env
-rwxr-xr-x 755 /tmp/proj/build.sh
-rw-r--r-- 644 /tmp/proj/src/app.js
~~~

لاحظ التلات أكواد: [[1]] «فيه مشاكل»، و [[0]] «اتصلح»، و [[0]] «نضيف». وده بيخلي ده شغال في CI:

~~~bash
./perm.sh -d ./src || echo "راجع الصلاحيات قبل الدمج"
~~~`,
          deep: {
            why: R`الأداة اللي بتعرض بس نص أداة، واللي بتصلّح على طول خطر. الدالة الواحدة اللي بتعمل الاتنين بتخلي الكود نص الحجم، وبتضمن إن اللي اتعرض هو اللي اتصلح بالظبط.`,
            how: R`**[[shift 2]] جوه الدالة:**

~~~bash
report() {
    local label="$1" mode="$2"; shift 2
    for f in "$@"; do ...
}
~~~

[[$@]] هي كل الـ arguments. بعد ما ناخد أول اتنين في متغيرات، [[shift 2]] بتشيلهم، فـ [[$@]] تبقى **الملفات بس**. حيلة بسيطة وبتخلي الحلقة نضيفة.

**[[local]]:**

من غيرها، [[f]] و [[found]] بيبقوا متغيرات عامة. ولو فيه دالة تانية بتستخدم [[f]]، هتلاقي قيم بتتغير لوحدها. **خلي كل متغير داخلي [[local]]**.

وبنستثني [[issues]] عن قصد: عايزينه يتجمّع عبر النداءات التلاتة.

> في bash، [[local x=1 y=2]] في سطر واحد شغالة. بس [[local x=$(cmd)]] بتبلع كود خروج [[cmd]]، فلو محتاجه اكتب [[local x; x=$(cmd)]].

**[[printf]] مش [[echo]]:**

~~~bash
printf '  %-4s %s' "$(stat -c '%a' "$f")" "$f"
~~~

| | [[echo]] | [[printf]] |
|---|---|---|
| تنسيق أعمدة | ✘ | [[%-4s]] |
| سلوك موحّد | ✘ (يختلف بين الأصداف) | ✔ |
| سطر جديد | تلقائي | بتكتبه [[\n]] |

[[%-4s]] = نص، محاذاة شمال، عرض ٤ خانات. وده اللي بيخلي الأرقام تحت بعضها.

وإحنا قسمنا الطباعة على تلات [[printf]]: الصلاحيات والاسم، وبعدين السهم لو فيه إصلاح، وبعدين سطر جديد. كده السطر بيتبني بالتدريج.

**[[stat -c '%a']]:**

| الصيغة | بتطبع |
|---|---|
| [[%a]] | الصلاحيات أوكتال: [[644]] |
| [[%A]] | الشكل النصي: [[-rw-r--r--]] |
| [[%U]] | اسم اليوزر اللي مالك الملف، زي [[root]] |
| [[%s]] | حجم الملف بالبايت |
| [[%n]] | اسم الملف زي ما اتكتب في الأمر |

> على الماك [[stat]] مختلف: [[stat -f '%Lp']] بدل [[stat -c '%a']]. ولو السكربت هيشتغل على الاتنين، اتفحص بـ [[uname]].

**[[found]] وليه مش نطبع العنوان دايمًا:**

~~~bash
local f found=0
for f in "$@"; do
    [ -e "$f" ] || continue
    if [ "$found" -eq 0 ]; then
        printf '%s:\n' "$label"
        found=1
    fi
    ...
done
~~~

لو طبعنا العنوان قبل الحلقة، مشروع نضيف هيطلّع تلات عناوين فاضية. ودي تفصيلة صغيرة بتفرق في إحساس الأداة.

**[[[ -e "$f" ] || continue]]:**

[[mapfile]] على ناتج فاضي بيدي مصفوفة فيها عنصر واحد فاضي في بعض الحالات. والفحص ده بيتجاهله.

**الخروج:**

~~~bash
if [ "$issues" -eq 0 ]; then echo "نضيف..."; exit 0; fi
if [ "$FIX" -eq 1 ]; then echo "اتصلح: $issues"; exit 0; fi
echo "فيه $issues مشكلة..."; exit 1
~~~

تلات حالات، كل واحدة بسطرين. أوضح من [[if/elif/else]] متداخلة.`,
            when: "أي أداة فحص. والنمط ده (اعرض افتراضيًا، صلّح بطلب) بيتكرر في linters و formatters.",
            mistakes: R`تنسى [[local]]، فالمتغيرات تتسرّب بين الدوال.

وتطبع العنوان قبل الحلقة، فتطلّع عناوين فاضية.

وتستخدم [[echo]] للأعمدة، فالمحاذاة تبوظ.

وتخلي [[issues]] محلي، فالعدّاد يرجع صفر بعد كل نداء وكود الخروج يطلع غلط.`
          },
          teach: R`## الفكرة

دالة واحدة بتعرض وتصلّح، وعدّاد عام بيحدد كود الخروج.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]].

---

## ١. الفولدر اللي هنجرّب عليه

~~~bash
mkdir -p /tmp/proj/src && cd /tmp/proj
echo "SECRET=1" > .env        && chmod 644 .env
echo "x" > src/app.js          && chmod 666 src/app.js
printf '#!/bin/bash\necho hi\n' > build.sh && chmod 644 build.sh
~~~

| الملف | الصلاحية | المشكلة |
|---|---|---|
| [[.env]] | 644 | سر مكشوف (المفروض 600) |
| [[src/app.js]] | 666 | الكل يقدر يكتب فيه |
| [[build.sh]] | 644 | سكربت مش قابل للتنفيذ |

---

## ٢. الدالة

~~~bash
report() {
    local label="$1" mode="$2"; shift 2
    local f found=0
    for f in "$@"; do
        [ -e "$f" ] || continue
        if [ "$found" -eq 0 ]; then
            printf '%s (المفروض %s):\n' "$label" "$mode"
            found=1
        fi
        issues=$((issues + 1))
        printf '  %-4s %s' "$(stat -c '%a' "$f")" "$f"
        if [ "$FIX" -eq 1 ]; then
            chmod "$mode" "$f"
            printf '  -> %s' "$mode"
        fi
        printf '\n'
    done
}
~~~

### [[local label="$1" mode="$2"; shift 2]]

| الحتة | معناها |
|---|---|
| [[local]] | المتغيرات دي جوه الدالة بس |
| [[$1]] [[$2]] | أول اتنين arguments: الاسم والصلاحية الصح |
| [[shift 2]] | شيلهم، فـ [[$@]] تبقى **الملفات بس** |

فالنداء:

~~~bash
report "أسرار مكشوفة" 600 "$__{sec[@]}"
~~~

بيبقى: [[label="أسرار مكشوفة"]]، [[mode=600]]، و [[$@]] = قايمة الملفات.

### [[local f found=0]]

[[f]] متغير الحلقة، و [[found]] علم «طبعنا العنوان ولا لسه».

**ليه [[local]]؟** من غيرها دول متغيرات عامة، ولو دالة تانية بتستخدم [[f]] هتلاقي قيمتها بتتغير لوحدها. ودي من أصعب الأخطاء في bash.

### [[[ -e "$f" ] || continue]]

لو العنصر مش ملف موجود، عدّيه. [[mapfile]] على ناتج فاضي ممكن يدي عنصر فاضي.

### العنوان مرة واحدة

~~~bash
if [ "$found" -eq 0 ]; then
    printf '%s (المفروض %s):\n' "$label" "$mode"
    found=1
fi
~~~

**لو طبعنا العنوان قبل الحلقة**، مشروع نضيف هيطلّع:

~~~text اتشغّل فعلًا (ubuntu:24.04، perm-early.sh نفس السكربت والعنوان قبل الحلقة، على فولدر نضيف)
$ ./perm-early.sh -d /tmp/clean
ملفات الكل يقدر يكتب فيها (المفروض 644):
أسرار مكشوفة (المفروض 600):
سكربتات مش قابلة للتنفيذ (المفروض 755):
نضيف: مفيش مشاكل في /tmp/clean
~~~

تلات عناوين فاضية. مع [[found]]:

~~~text اتشغّل فعلًا (perm.sh الكامل على نفس الفولدر)
$ ./perm.sh -d /tmp/clean
نضيف: مفيش مشاكل في /tmp/clean
~~~

### [[issues=$((issues + 1))]]

[[$(( ))]] حساب رقمي. و [[issues]] **مش** [[local]] عن قصد: بيتجمّع عبر التلات نداءات.

### [[printf '  %-4s %s']]

| الحتة | معناها |
|---|---|
| [[%-4s]] | نص، محاذاة شمال، عرض ٤ |
| [[%s]] | مكان نص تاني، وهنا بياخد اسم الملف |
| [[$(stat -c '%a' "$f")]] | صلاحيات الملف الحالية بالأرقام (أوكتال) زي [[644]]، وبتملا أول [[%s]] |

[[%-4s]] هي اللي بتخلي الأرقام تحت بعضها مهما كان طولها.

### الإصلاح

~~~bash
if [ "$FIX" -eq 1 ]; then
    chmod "$mode" "$f"
    printf '  -> %s' "$mode"
fi
printf '\n'
~~~

السطر بيتبني على تلات مراحل: الصلاحيات والاسم، وبعدين السهم لو فيه إصلاح، وبعدين السطر الجديد.

---

## ٣. التشغيل الأول: عرض بس

~~~text اتشغّل فعلًا (ubuntu:24.04، perm.sh كامل، نفس الكونتينر بالترتيب)
$ ./perm.sh -d /tmp/proj
echo "exit=$?"
ملفات الكل يقدر يكتب فيها (المفروض 644):
  666  /tmp/proj/src/app.js
أسرار مكشوفة (المفروض 600):
  644  /tmp/proj/.env
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  /tmp/proj/build.sh
فيه 3 مشكلة. شغّل بـ --fix عشان تتصلح.
exit=1
~~~

**محصلش أي تغيير.** والكود [[1]] = فيه مشاكل.

---

## ٤. التشغيل التاني: [[--fix]]

~~~text اتشغّل فعلًا (ubuntu:24.04، perm.sh كامل، نفس الكونتينر بالترتيب)
$ ./perm.sh -d /tmp/proj --fix
echo "exit=$?"
ملفات الكل يقدر يكتب فيها (المفروض 644):
  666  /tmp/proj/src/app.js  -> 644
أسرار مكشوفة (المفروض 600):
  644  /tmp/proj/.env  -> 600
سكربتات مش قابلة للتنفيذ (المفروض 755):
  644  /tmp/proj/build.sh  -> 755
اتصلح: 3
exit=0
~~~

نفس الليستة بالظبط، وزيادة السهم اللي بيقول اتغيّرت لإيه.

**وده مقصود:** العرض والإصلاح من نفس الكود، فاللي شفته هو اللي اتعمل.

---

## ٥. التشغيل التالت: نتأكد

~~~text اتشغّل فعلًا (ubuntu:24.04، perm.sh كامل، نفس الكونتينر بالترتيب)
$ ./perm.sh -d /tmp/proj
echo "exit=$?"
نضيف: مفيش مشاكل في /tmp/proj
exit=0
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، perm.sh كامل، نفس الكونتينر بالترتيب)
$ stat -c "%A %a %n" /tmp/proj/.env /tmp/proj/build.sh /tmp/proj/src/app.js
-rw------- 600 /tmp/proj/.env
-rwxr-xr-x 755 /tmp/proj/build.sh
-rw-r--r-- 644 /tmp/proj/src/app.js
~~~

[[%A]] الشكل اللي بتشوفه في [[ls -l]]، و [[%a]] نفس الصلاحية بالأرقام. كانت 644 و 644 و 666.

**التلاتة اتصلحوا فعلًا.**

---

## ٦. الخروج: تلات حالات

~~~bash
if [ "$issues" -eq 0 ]; then
    echo "نضيف: مفيش مشاكل في $DIR"
    exit 0
fi

if [ "$FIX" -eq 1 ]; then
    echo "اتصلح: $issues"
    exit 0
fi

echo "فيه $issues مشكلة. شغّل بـ --fix عشان تتصلح."
exit 1
~~~

| الحالة | الكود | معناها |
|---|---|---|
| مفيش مشاكل | 0 | نضيف |
| فيه مشاكل و [[--fix]] | 0 | اتصلحت |
| فيه مشاكل من غير [[--fix]] | **1** | لسه موجودة |

### وده بيخلي ده شغال

~~~bash
./perm.sh -d ./src || echo "راجع الصلاحيات قبل الدمج"
~~~

~~~bash
./perm.sh -d ./src && git commit -m "..."
~~~

**تلات أسطر [[if]] بسيطة** أوضح من [[if/elif/else]] متداخلة، لأن كل واحدة بتخرج.

---

## ٧. ملاحظة الماك

~~~bash
stat -c '%a' file     # GNU (لينكس)
stat -f '%Lp' file    # BSD (ماك)
~~~

لو السكربت هيشتغل على الاتنين:

~~~bash
if stat -c '%a' . >/dev/null 2>&1; then
    STAT_FMT=(-c '%a')
else
    STAT_FMT=(-f '%Lp')
fi
stat "$__{STAT_FMT[@]}" "$f"
~~~

(جرّبنا GNU بس هنا؛ صيغة BSD من دليل الماك.)

---

## الخلاصة

- دالة واحدة بتعرض وبتصلّح، فاللي شفته هو اللي اتعمل.
- [[shift 2]] جوه الدالة بتخلي [[$@]] الملفات بس.
- [[local]] على كل متغير داخلي؛ و [[issues]] استثناء مقصود.
- [[printf '%-4s']] للأعمدة، و [[echo]] مش بتعمل تنسيق.
- [[stat -c '%a']] للصلاحيات أوكتال (وعلى الماك [[-f '%Lp']]).
- علم [[found]] بيمنع العناوين الفاضية.
- تلات حالات خروج بتلات [[if]] منفصلة، وكل واحدة بتخرج.`,
          lines: [
            R`دالة [[report]] بتعرض مجموعة واحدة من المشاكل وبتصلّحها لو اليوزر طلب. بنناديها تلات مرات (أسرار، ملفات الكل يكتب فيها، سكربتات) بدل ما نكتب نفس الكود تلات مرات، زي [[report "أسرار مكشوفة" 600 "$__{sec[@]}"]].`,
            R`[[$1]] هو اسم المجموعة اللي هيتطبع كعنوان، و [[$2]] الصلاحية الصح زي [[600]]. بنحطهم في متغيرات [[local]] بأسامي واضحة، وبعدين [[shift 2]] بيشيلهم من الـ arguments، فـ [[$@]] يفضل فيه الملفات بس.`,
            R`[[f]] متغير اللوب و [[found]] علم «طبعنا العنوان ولا لسه» ويبدأ بـ ٠. [[local]] عشان الأسامي العامة دي متدوسش على متغيرات بنفس الاسم بره الدالة.`,
            R`[[for f in "$@"]] بيلف على كل ملف اتبعت للدالة. والتنصيص حوالين [[$@]] مهم: بيخلي كل مسار عنصر لوحده حتى لو فيه مسافات، من غيره [[my file.txt]] هتتقسم لاتنين.`,
            R`[[-e]] بتسأل «الملف ده موجود؟»، ولو لأ [[continue]] بتعدّيه وتروح للي بعده. احتياط: لو الملف اتمسح أو اتنقل بعد ما [[find]] لقاه، [[stat]] و [[chmod]] كانوا هيفشلوا و [[set -e]] يوقّف الأداة كلها.`,
            R`[[-eq 0]] مقارنة أرقام: «لسه مطبعناش العنوان؟». الشرط ده بيتحقق مع أول ملف بس، فالعنوان بيتطبع مرة واحدة، ومبيتطبعش خالص لو المجموعة فاضية.`,
            R`[[printf]] بيبدّل كل [[%s]] بالقيمة اللي بعده بالترتيب: الأولى اسم المجموعة والتانية الصلاحية الصح، و [[\n]] سطر جديد. فيطلع مثلًا [[أسرار مكشوفة (المفروض 600):]] واليوزر يعرف المشكلة والحل في سطر.`,
            R`[[found=1]] بيرفع العلم بعد ما طبعنا العنوان، فالـ [[if]] اللي فوق مش هيتحقق تاني مع باقي الملفات في نفس المجموعة.`,
            R`[[fi]] بيقفل الـ [[if]] بتاع العنوان.`,
            R`[[$(( ))]] بتعمل حساب، فبنزوّد [[issues]] واحد مع كل ملف فيه مشكلة. وهو **مش** [[local]] عن قصد: عدّاد عام بيتجمّع من التلات نداءات، وفي الآخر بيحدد كود الخروج (٠ لو صفر، ١ لو فيه مشاكل).`,
            R`[[stat -c '%a']] بيطبع صلاحيات الملف الحالية بالأرقام زي [[644]]، و [[$( )]] بتحط الناتج مكان أول [[%s]]. و [[%-4s]] معناها «نص في خانة عرضها ٤، محاذي شمال»، فالأسامي كلها تبدأ من نفس العمود. ومفيش [[\n]] هنا لأن السطر لسه هيكمل.`,
            R`[[FIX]] بقى ١ لو اليوزر كتب [[--fix]]. و [[-eq 1]] مقارنة أرقام، فالإصلاح مبيحصلش غير بطلب صريح والوضع العادي عرض بس.`,
            R`[[chmod]] بيغيّر صلاحيات الملف فعلًا للقيمة الصح اللي جت في [[mode]] (زي [[600]]). ده السطر الوحيد في الأداة اللي بيغيّر حاجة على القرص، وعشان كده جوه شرط [[FIX]].`,
            R`بنكمّل على نفس السطر بسهم والصلاحية الجديدة، زي [[644  .env  -> 600]]، فاليوزر يشوف القديم والجديد جنب بعض.`,
            R`[[fi]] بيقفل شرط الإصلاح اللي بيشتغل مع [[--fix]] بس.`,
            R`[[printf '\n']] بيقفل السطر بسطر جديد. قسمنا الطباعة على تلات [[printf]] عشان السهم يتضاف في النص بس لو فيه إصلاح، والسطر الجديد ييجي في الآخر في الحالتين.`,
            R`[[done]] بيقفل لوب الـ [[for]] على الملفات.`,
            R`[[}]] بيقفل دالة [[report]].`
          ],
          ref: [
            { t: R`stat(1): -c و %a`, url: "https://man7.org/linux/man-pages/man1/stat.1.html" },
            { t: R`Bash manual: Bash Builtins (mapfile و local و printf)`, url: "https://www.gnu.org/software/bash/manual/html_node/Bash-Builtins.html" },
            { t: R`githooks(5): pre-commit`, url: "https://git-scm.com/docs/githooks" },
          ],
          pre: [
            "bash/file / stat",
            "bash/printf",
            "bash/مشروع — find بشروط الصلاحيات",
          ],
        },

        {
          cmd: "مشروع — set -euo pipefail",
          title: "السطر اللي بيخلي السكربت يقف بدل ما يكمّل وهو بايظ",
          desc: R`السطر ده في أول أي سكربت جدي، وهو **تلات إعدادات منفصلة**. والأسهل تفهمها لما تشوف السلوك من غيرها.

[[-e]] (errexit): لو أي أمر فشل، وقّف. من غيرها bash بيكمّل. تخيّل سكربت بيعمل [[cd /app]] وبعدها [[rm -rf *]]: لو الـ [[cd]] فشل، الـ [[rm]] هتشتغل في الفولدر الغلط.

[[-u]] (nounset): استخدام متغير مش متعرّف = خطأ. من غيرها bash بيعتبره نص فاضي، فـ [[rm -rf "$DIR/"]] مع [[DIR]] فاضية بتبقى [[rm -rf "/"]].

[[-o pipefail]]: لو أي أمر في الـ pipeline فشل، الـ pipeline كله فاشل. من غيرها الكود بيبقى بتاع **آخر** أمر بس، فـ [[false | true]] بتنجح.

**وكلهم ليهم استثناءات:**
مع [[-e]]، الأمر اللي في شرط [[if]] أو بعد [[||]] أو [[&&]] مش بيوقّف السكربت.
مع [[-u]]، [[$__{VAR:-}]] بتدي فاضي بدل الوقوع.
و [[cmd || true]] بتقول «عادي لو ده فشل».

**و [[-e]] مش سحر:** فيه حالات مشهورة مبتمسكهاش، أشهرها الأمر الأخير في دالة بتتنادى في شرط. فمتعتمدش عليها لوحدها في الحاجات الحساسة؛ افحص بنفسك كمان.`,
          example: R`bash -c 'false; echo "كمّل برغم الفشل"'
bash -c 'set -e; false; echo "مش هيتطبع"'
bash -c 'echo "[$NOPE]"'
bash -c 'set -u; echo "[$NOPE]"'
bash -c 'false | true; echo $?'
bash -c 'set -o pipefail; false | true; echo $?'`,
          flag: "script",
          try: R`شغّل الستة واحد واحد وقارن. وبعدين جرّب [[bash -c 'set -e; false || true; echo "اتطبع"']] — ليه ده بيطبع برغم [[-e]]؟`,
          practice: [
            { lvl: 'سريع', t: R`شغّل [[bash -c 'set -e; f(){ false; echo inside; }; f || echo failed']] وخمّن قبلها هيطبع إيه.`, done: R`طبع [[inside]] ومطبعش [[failed]]: لما الدالة بتتنادى جوه [[||]] (أو [[if]]) الـ [[-e]] بيتلغي جواها كلها، فـ [[false]] مبيوقّفش حاجة والدالة بترجّع 0 من آخر [[echo]].`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ bash -c 'set -e; f(){ false; echo inside; }; f || echo failed'
inside
$ bash -c 'set -e; f(){ false; echo inside; }; f; echo after'; echo "exit=$?"
exit=1
~~~

**ليه كده:**
- في التشغيلة الأولى [[f]] اتنادت على شمال [[||]]. bash بيلغي [[-e]] لأي أمر في المكان ده، و **ده بيمتد لكل اللي جوه الدالة**. فـ [[false]] جوه [[f]] ماوقفتش حاجة، و [[echo inside]] اتنفذت، والدالة رجعت 0 (كود آخر أمر)، فـ [[echo failed]] مااتنفذتش.
- التشغيلة التانية نفس الدالة لوحدها في سطر: [[-e]] شغالة، فـ [[false]] قفلت الشيل كله بـ 1 ومطبعش [[inside]] ولا [[after]].

**الغلطة الشائعة:** تكتب [[if deploy; then ...]] أو [[deploy || rollback]] وتفتكر إن [[set -e]] هتوقف [[deploy]] عند أول أمر فشل جواها. مش هتوقفه. جوه الدوال المهمة افحص كل خطوة بنفسك: [[cp ... || return 1]].` },
            { lvl: 'تطبيق', t: R`سكربت [[greet.sh]] فيه [[set -u]] و [[echo "Hello $1"]]. شغّله من غير arguments، وبعدين صلّحه بقيمة افتراضية [[$__{1:-world}]].`, done: R`قبل: [[./greet.sh: line 3: $1: unbound variable]] (رقم السطر حسب ملفك) و [[echo $?]] بيطبع 1. بعد: بيطبع [[Hello world]] و [[./greet.sh Ali]] بيطبع [[Hello Ali]].`, sol: R`~~~bash greet.sh بعد التصليح
#!/usr/bin/env bash
set -u
echo "Hello $__{1:-world}"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ cat -n greet.sh
     1	#!/usr/bin/env bash
     2	set -u
     3	echo "Hello $1"
$ ./greet.sh; echo "exit=$?"
./greet.sh: line 3: $1: unbound variable
exit=1
$ ./greet-fixed.sh; ./greet-fixed.sh Ali
Hello world
Hello Ali
~~~

**ليه كده:**
- [[set -u]] بيخلي أي متغير مش متعرّف خطأ، و [[$1]] من غير arguments مش متعرّفة. الرسالة فيها اسم السكربت ورقم السطر (3)، والسكربت خرج بـ 1.
- [[$__{1:-world}]]: لو [[$1]] مش موجودة أو فاضية، استخدم [[world]]. فـ [[set -u]] مبتشتكيش.
- لاحظ إن [[bash -c 'set -u; echo "[$NOPE]"']] في مثال الدرس خرج بـ 127 مش 1. نفس الخطأ، بس bash بيخرج بكود مختلف لما يكون شغال بـ [[-c]] عن لما يكون شغال من ملف. فمتعتمدش على رقم معيّن؛ اعتمد إنه مش صفر.

**الغلطة الشائعة:** تستخدم [[$__{1:?}]] وانت عايز قيمة افتراضية، أو العكس. [[:-]] = «استخدم دي بدالها»، و [[:?]] = «اقفل برسالة». لـ argument إجباري: [[$__{1:?usage: greet.sh NAME}]].` },
            { lvl: 'تحدي', t: R`فخّين مع [[set -eo pipefail]]: شغّل [[bash -c 'set -o pipefail; yes | head -1; echo $?']]، وبعدين سكربت فيه [[n=$(grep -c x file)]] على ملف مفيهوش [[x]]. صلّح التاني.`, done: R`الأول طبع [[y]] وبعدها [[141]]: [[yes]] اتقتل بـ SIGPIPE لما [[head]] قفل، و [[pipefail]] حسبها فشل. التاني خرج بـ 1 ومطبعش [[n]] خالص لأن [[grep -c]] بيطبع 0 بس بيرجّع 1. بعد [[|| true]] بيطبع [[n=0]] ويكمّل.`, sol: R`~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21، يوزر ali)
$ bash -c 'set -o pipefail; yes | head -1; echo $?'
y
141
$ bash -c 'yes | head -1; echo $?'
y
0
$ cat count.sh
#!/usr/bin/env bash
set -eo pipefail
n=$(grep -c x data.txt)
echo "n=$n"
$ ./count.sh; echo "exit=$?"
exit=1
$ grep -c x data.txt; echo "exit=$?"
0
exit=1
$ diff count.sh count-fixed.sh
3c3
< n=$(grep -c x data.txt)
---
> n=$(grep -c x data.txt || true)
$ ./count-fixed.sh; echo "exit=$?"
n=0
exit=0
~~~

**ليه كده:**
- [[yes]] بيكتب [[y]] للأبد. [[head -1]] بياخد سطر ويقفل، فأول ما [[yes]] يكتب تاني بيتقتل بـ SIGPIPE، وكوده [[128 + 13 = 141]]. من غير [[pipefail]] الكود بتاع [[head]] (0)، ومع [[pipefail]] أي أمر فشل في الـ pipeline بيحسب.
- [[grep -c x data.txt]] طبع [[0]] بس رجّع 1، لأن [[grep]] بيرجّع 1 لما مبيلاقيش. و [[n=$(...)]] بتاخد كود الأمر اللي جوه، و [[set -e]] قفل السكربت قبل [[echo]]، فمفيش ولا سطر.
- [[|| true]] جوه [[$( )]] بيقول «لو [[grep]] ملقاش، عادي»، والرقم اللي طبعه ([[0]]) لسه هو اللي بيتحط في [[n]].

**الغلطة الشائعة:** تفتكر إن [[|| true]] مالهاش تمن. هي بتبلع **أي** فشل: لو الملف مش موجود ([[grep]] بيرجّع 2)، [[n]] بتبقى فاضية والسكربت بيكمّل. الأدق [[|| [ $? -eq 1 ]]] يعني «1 بس هو المقبول»، فالملف المفقود بيفضل فشل (ومع [[set -e]] بيوقّف السكربت):

~~~text اتشغّل فعلًا (نفس الفولدر، في الشيل من غير set -e)
$ n=$(grep -c x data.txt) || true; echo "n=$n"
n=0
$ n=$(grep -c x nofile.txt) || true; echo "n=[$n]"
grep: nofile.txt: No such file or directory
n=[]
$ n=$(grep -c x data.txt) || [ $? -eq 1 ]; echo "exit=$? n=$n"
exit=0 n=0
$ n=$(grep -c x nofile.txt) || [ $? -eq 1 ]; echo "exit=$? n=[$n]"
grep: nofile.txt: No such file or directory
exit=1 n=[]
~~~` },
          ],
          sol: R`~~~text الناتج (ubuntu:24.04، bash 5.2.21)
$ bash -c 'false; echo "كمّل برغم الفشل"'
كمّل برغم الفشل

$ bash -c 'set -e; false; echo "مش هيتطبع"'
$ echo $?
1

$ bash -c 'echo "[$NOPE]"'
[]

$ bash -c 'set -u; echo "[$NOPE]"'
bash: line 1: NOPE: unbound variable
$ echo $?
127

$ bash -c 'false | true; echo $?'
0

$ bash -c 'set -o pipefail; false | true; echo $?'
1
~~~

| التجربة | من غير | مع |
|---|---|---|
| [[-e]] | كمّل بعد الفشل | وقف، كود 1 |
| [[-u]] | طبع [[[]]] (فاضي) | [[unbound variable]] |
| [[pipefail]] | [[0]] (نجاح!) | [[1]] |

**و [[false || true]] بتطبع برغم [[-e]]** لأن [[||]] معناها «أنا متوقع إن ده يفشل». [[-e]] بتتجاهل أي أمر على شمال [[||]] أو [[&&]] أو جوه شرط [[if]] أو [[while]].

ودي مش ثغرة، دي الطريقة الرسمية تقول «الفشل هنا عادي»: [[rm /tmp/x || true]].`,
          deep: {
            why: R`السكربت من غير السطر ده بيكمّل بعد الفشل، وده بيحوّل خطأ صغير لكارثة. أشهر مثال: [[cd $DIR && rm -rf *]] مقابل [[cd $DIR; rm -rf *]] — لو [[DIR]] مش موجودة، التانية بتمسح الفولدر اللي انت فيه.`,
            how: R`**التلاتة بالتفصيل:**

| الإعداد | الاسم الطويل | بيعمل إيه |
|---|---|---|
| [[-e]] | [[set -o errexit]] | أي أمر فاشل بيوقّف السكربت |
| [[-u]] | [[set -o nounset]] | متغير مش متعرّف = خطأ |
| [[-o pipefail]] | — | أي فشل في pipeline = فشل الكل |

**استثناءات [[-e]] (مهمة):**

الأمر **مش** بيوقّف السكربت لو كان:

~~~bash
if cmd; then ... fi          # في شرط
while cmd; do ... done       # في شرط
cmd || fallback              # شمال ||
cmd && next                  # شمال &&
! cmd                        # منفي
~~~

فلو عايز أمر يفشل من غير ما يوقّف:

~~~bash
rm /tmp/maybe || true
~~~

**استثناءات [[-u]]:**

~~~bash
echo "$__{NOPE:-}"          # فاضي بدل الوقوع
echo "$__{NOPE:-default}"   # قيمة احتياطية
echo "$__{NOPE:?لازم}"      # وقّف برسالتك
~~~

و [[$@]] و [[$*]] مع صفر arguments مش بتوقع في bash 4.4+.

**الحالات اللي [[-e]] مبتمسكهاش:**

~~~bash
set -e
f() { false; echo "اتطبع"; }
if f; then echo "ok"; fi
~~~

[[f]] اتنادت في شرط، فـ [[-e]] اتعطّلت **جواها كلها**.

~~~bash
set -e
x=$(false)       # دي بتمسك
echo "$(false)"  # دي ممكن متمسكش
~~~

**فالقاعدة:** [[set -euo pipefail]] بتقلّل الأخطاء كتير، بس مش بديل عن إنك تفحص بنفسك في الحاجات الحساسة:

~~~bash
cd "$DIR" || { echo "فشل cd" >&2; exit 2; }
~~~

**[[trap]] بتكمّلها:**

~~~bash
trap 'echo "فشل عند السطر $LINENO" >&2' ERR
trap 'rm -f "$TMP"' EXIT
~~~

الأولى بتطبع مكان الفشل، والتانية بتنضّف مهما حصل. (درس «trap».)

**و [[shellcheck]]** بيمسك حاجات [[set -e]] مبتمسكهاش. شغّله على أي سكربت قبل ما تستخدمه (درس «shellcheck»).`,
            when: "أول سطر في أي سكربت هيعمل حاجة حقيقية. وفي السكربتات الصغيرة جدًا اللي بتجربها في الترمنال ممكن تستغنى عنه.",
            mistakes: R`تفتكر إن [[-e]] بتمسك كل حاجة. فيه استثناءات، وأهمها الدوال اللي بتتنادى في شروط.

وتنسى [[|| true]] على أمر متوقع يفشل، فالسكربت يقف في مكان عادي.

وتكتب [[set -e]] بس من غير [[-u]]، فمتغير غلط الاسم يبقى فاضي ويعمل كارثة.

وتحط [[set -euo pipefail]] في نص الملف. حطها فوق قبل أي كود.`
          },
          teach: R`## الفكرة

تلات إعدادات في سطر. هنشوف كل واحد **من غيره وبيه** على نفس الأمر.

كل الناتج من تشغيل حقيقي في [[docker run --rm ubuntu:24.04]] (bash 5.2.21).

---

## ١. [[-e]]: وقّف عند أول فشل

### من غيره

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'false; echo "كمّل برغم الفشل"'
كمّل برغم الفشل
~~~

[[false]] أمر وظيفته إنه يفشل. ومع ذلك السطر اللي بعده اشتغل.

### بيه

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'set -e; false; echo "مش هيتطبع"'
echo $?
1
~~~

**مطبعش حاجة**، والسكربت خرج بكود [[1]].

### ليه ده مهم

~~~bash
cd /app
rm -rf *
~~~

لو [[/app]] مش موجودة، [[cd]] بيفشل، و **[[rm -rf *]] بتشتغل في الفولدر اللي انت فيه**.

مع [[set -e]]، السكربت بيقف بعد [[cd]].

---

## ٢. [[-u]]: المتغير المش موجود خطأ

### من غيره

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'echo "[$NOPE]"'
[]
~~~

[[$NOPE]] مش موجودة، و bash حطّ **نص فاضي** من غير أي تنبيه.

### بيه

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'set -u; echo "[$NOPE]"'
echo $?
bash: line 1: NOPE: unbound variable
127
~~~

### ليه ده مهم

~~~bash
rm -rf "$BACKUP_DIR/"
~~~

لو [[BACKUP_DIR]] اتكتبت غلط (أو الـ export اتنسي)، السطر بيبقى:

~~~bash
rm -rf "/"
~~~

**غلطة حرف واحد في اسم متغير.** و [[-u]] بتمسكها.

### والاستثناءات المقصودة

~~~bash
echo "$__{NOPE:-}"
echo "$__{NOPE:-افتراضي}"
echo "$__{NOPE:?لازم تحدد ده}"
~~~

| الشكل | لو مش موجودة |
|---|---|
| [[$__{NOPE:-}]] | بيدّيك نص فاضي من غير ما [[-u]] يزعق |
| [[$__{NOPE:-افتراضي}]] | بيدّيك القيمة اللي بعد [[:-]] كقيمة افتراضية |
| [[$__{NOPE:?رسالة}]] | السكربت بيقف وبيطبع رسالتك انت على stderr |

وعشان كده كتبنا [[$__{2:-}]] في حلقة الـ arguments.

---

## ٣. [[-o pipefail]]: الـ pipeline كله

### من غيره

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'false | true; echo $?'
0
~~~

**صفر؟!** [[false]] فشلت بوضوح.

السبب: كود خروج أي pipeline هو كود **آخر** أمر فيه. و [[true]] نجحت.

### بيه

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'set -o pipefail; false | true; echo $?'
1
~~~

### ليه ده مهم

~~~bash
curl -fsS https://example.com/data.json | jq '.items'
~~~

من غير [[pipefail]]: لو [[curl]] فشل (نت مقطوع)، [[jq]] بياخد مدخل فاضي ويطلّع [[null]] وينجح. **الـ pipeline بينجح والبيانات مش موجودة.**

---

## ٤. الاستثناء اللي بيلخبط

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'set -e; false || true; echo "اتطبع"'
اتطبع
~~~

**[[false]] فشلت و [[-e]] متفعّلة، وبرغم ده السكربت كمّل.**

### ليه؟

لأن [[-e]] بتتجاهل أي أمر انت **متوقع** إنه يفشل. ودي الحالات:

~~~bash
if cmd; then ... fi      # في شرط if
while cmd; do ... done   # في شرط while
cmd || fallback          # شمال ||
cmd && next              # شمال &&
! cmd                    # منفي
~~~

### وده مفيد مش عيب

~~~bash
rm /tmp/maybe-exists || true
~~~

دي الطريقة الرسمية تقول: «الفشل هنا عادي، كمّل».

---

## ٥. الحالة اللي [[-e]] مبتمسكهاش

~~~text اتشغّل فعلًا (ubuntu:24.04، bash 5.2.21)
$ bash -c 'set -e
f() { false; echo "اتطبع"; }
if f; then echo "ok"; fi'
اتطبع
ok
~~~

[[f]] اتنادت **في شرط [[if]]**، فـ [[-e]] اتعطّلت **جوه الدالة كلها**. فالسطر اللي بعد [[false]] اشتغل.

### القاعدة العملية

[[set -euo pipefail]] بتقلّل الأخطاء كتير، **بس مش بديل عن الفحص الصريح** في الحاجات الحساسة:

~~~bash
cd "$DIR" || { echo "فشل cd إلى $DIR" >&2; exit 2; }
~~~

وده بالظبط اللي عملناه في [[perm.sh]] مع فحص الفولدر.

---

## ٦. [[trap]] بتكمّلها

~~~bash
trap 'echo "فشل عند السطر $LINENO" >&2' ERR
trap 'rm -f "$TMP"' EXIT
~~~

| السطر | بيعمل إيه |
|---|---|
| [[trap ... ERR]] | ينفّذ لما أي أمر يفشل |
| [[trap ... EXIT]] | ينفّذ عند الخروج **مهما كان السبب** |

التانية بالذات مهمة للملفات المؤقتة: بتتنضّف حتى لو السكربت وقع أو اتقفل بـ Ctrl+C. (درس «trap».)

---

## ٧. و [[shellcheck]]

~~~bash
shellcheck perm.sh
~~~

بيمسك حاجات [[set -e]] مش شايفاها: متغيرات من غير تنصيص، ومقارنات غلط، و [[cd]] من غير فحص. **شغّله على أي سكربت قبل ما تستخدمه.** (درس «shellcheck».)

---

## ٨. المشروع خلص: اللي اتعلمناه

| الخطوة | المهارة |
|---|---|
| ١ | الواجهة والـ heredoc وأكواد الخروج، والوضع الآمن افتراضي |
| ٢ | حلقة [[$#]]/[[case]]/[[shift]]، و [[$__{2:-}]]، و [[>&2]]، و [[{ }]] مش [[( )]] |
| ٣ | [[-perm]] بتلات معاني، و [[\( -o \)]]، و [[mapfile < <( )]] |
| ٤ | دالة بتعرض وتصلّح، و [[local]]، و [[printf]] للأعمدة، وكود الخروج من عدّاد |
| ٥ | [[set -euo pipefail]] واستثناءاتها، و [[trap]]، و [[shellcheck]] |

---

## الخلاصة

- [[-e]] وقّف عند أول فشل، [[-u]] المتغير المش موجود خطأ، [[pipefail]] الـ pipeline كله.
- [[false | true]] بتنجح من غير [[pipefail]] — ودي بتخفي فشل [[curl]] قبل [[jq]].
- [[-e]] بتتجاهل اللي في شروط [[if]]/[[while]] وشمال [[||]]/[[&&]]. وده مقصود.
- [[cmd || true]] = «الفشل هنا عادي».
- [[$__{VAR:-}]] مع [[-u]].
- [[-e]] مبتمسكش الدالة اللي بتتنادى في شرط. افحص صراحة في الحاجات الحساسة.
- [[trap ... EXIT]] للتنضيف، و [[shellcheck]] لما [[-e]] مش شايفاه.`,
          lines: [
            R`[[bash -c '...']] بيشغّل النص اللي بين التنصيص كسكربت صغير في bash جديد، فكل تجربة تبدأ نضيفة. و [[false]] أمر وظيفته الوحيدة إنه يفشل (يرجّع ١). من غير [[-e]] bash بيتجاهل الفشل وبيكمّل، فبيطبع «كمّل برغم الفشل» وكأن مفيش حاجة حصلت.`,
            R`نفس التجربة بس بـ [[set -e]] في الأول: أول ما [[false]] فشل، الشيل وقف وخرج بكود ١ والـ [[echo]] متنفّذتش خالص. ده اللي عايزينه في أداة بتغيّر ملفات: أول غلطة توقّف كل حاجة.`,
            R`[[$NOPE]] متغير محدش عرّفه. من غير [[-u]] bash بيعتبره نص فاضي بصمت، فبيطبع [[[]]] ومحدش يعرف. وده خطر لو كان اسم المتغير متكتب غلط في أمر زي [[rm -rf "$DIR/"]].`,
            R`مع [[set -u]]: bash بيوقف برسالة [[NOPE: unbound variable]] بدل ما يكمّل بقيمة فاضية (والكود اللي طلع لما جرّبناها في ubuntu:24.04 كان 127). لو المتغير ممكن فعلًا ميكونش موجود، استخدم [[$__{NOPE:-}]].`,
            R`[[|]] بيوصّل ناتج [[false]] لـ [[true]]، و [[$?]] بعدها فيه كود الـ pipeline كله. من غير [[pipefail]] الكود ده هو كود **آخر** أمر بس ([[true]])، فبيطبع [[0]] مع إن أول أمر فشل. نفس الفخ اللي بيخلي [[curl]] فاشل قبل [[jq]] يعدّي من غير ما تحس.`,
            R`مع [[set -o pipefail]]: كود الـ pipeline بقى كود آخر أمر فشل فيها، فطبع [[1]]. ومع [[-e]] كمان السكربت كان هيقف هنا. عشان كده التلاتة بيتكتبوا مع بعض في أول أي سكربت: [[set -euo pipefail]].`
          ],
          ref: [
            { t: R`Bash manual: The Set Builtin (-e و -u و pipefail)`, url: "https://www.gnu.org/software/bash/manual/html_node/The-Set-Builtin.html" },
            { t: R`Bash manual: Pipelines`, url: "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html" },
            { t: R`grep(1): EXIT STATUS`, url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
          ],
          pre: [
            "bash/set -euo pipefail",
            "bash/مشروع — التقرير والإصلاح",
          ],
        }
      ]
    }
]);
