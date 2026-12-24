// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "الدمج المتقدم: افهم الـ conflict قبل ما تحلّه",
      l: 3,
      time: R`حوالي ١٠ ساعات (٩ دروس على ريبو المعمل، و ٦ مشاريع بحلولها)`,
      n: R`تعرف مين غيّر إيه وليه وقت الـ conflict، وتختار الاستراتيجية الصح، وتتعامل مع المسح والنقل، وتعرف نتيجة الـ merge قبل ما تعمله، وترجع فيه بأمان، وتعلّم git يدمج ملفات معينة بطريقتك`,
      goal: [
        R`تراجع نتيجة الـ merge وتشغّلها **قبل** ما تبقى commit، وتكتب رسالته بنفسك.`,
        R`تطلّع النسخ التلاتة لأي ملف فيه conflict، والـ commits اللي عملته بالاسم.`,
        R`تفرّق بين [[-X ours]] و [[-s ours]]، وتعرف أنهي واحدة بتضيّع شغل في سكوت.`,
        R`تحلّ conflict من غير علامات: ملف اتمسح هنا واتعدّل هناك، أو اتنقل لمكانين.`,
        R`تعرف مين هيخبط في مين من غير ما تلمس ملفاتك، وتكتشف merge قديم ضيّع ميزة.`,
        R`ترجع في merge اترفع، وتدمج الفرع تاني بعدها من غير ما نصه يختفي.`,
        R`تعمل merge driver لـ [[package.json]]، وتدخل مشروع جوه فولدر في مشروع تاني بتاريخه.`,
      ],
      use: {
        work: R`الـ conflict نفسه مش مشكلة. المشكلة اللي بتكلّف هي الـ conflict اللي اتحل بـ «خد بتاعي» فميزة زميلك اختفت، ومحدش خد باله غير بعد أسبوع. الوحدة دي عشان تشوف الناحيتين قبل ما تختار، وتلاقي اللي ضاع لو ضاع.`,
        cs: R`الـ merge مقارنة تلات نسخ: الأصل، وبتاعتك، وبتاعتهم. القاعدة سطر واحد: اللي اتغيّر في ناحية واحدة بس ياخد التغيير، واللي اتغيّر في الاتنين بشكلين يقف. كل أوامر الوحدة يا إما بتعرض التلاتة دول، يا إما بتغيّر مين فيهم بيكسب.`,
        prog: R`هتكتب hook بيمنع العلامات المنسية، وسكربت بيجرّب الـ merge والاختبارات بره شغلك، وأداة Node بتدمج JSON بالمفتاح ومعاها ١٢ اختبار، ومراجع بيفتّش كل الـ merges القديمة.`,
      },
      lab: R`mkdir -p ~/lab/gitmerge && cd ~/lab/gitmerge
# make.sh: نفس سكربت وحدة «اقرا التاريخ» (أول درس فيها). احفظه هنا
# clash.sh: في أول درس هنا. احفظه هنا هو كمان
sh make.sh && cd shop && sh ../clash.sh
# كل تجربة من الأول: امسح shop و shop.git وشغّل السطر اللي فوق تاني`,
      pre: [
        { to: "git/git merge", why: R`fast-forward و merge commit` },
        { to: "git/الـ conflicts", why: R`العلامات التلاتة، والخطوات الخمسة` },
        { to: "git/A..B و A...B و merge-base", why: R`الأصل المشترك اللي كل merge بيتبني عليه` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[conflict-guide.sh]]: دليل لكل ملف واقف`, what: R`merge وقف على خمس ملفات بخمس أنواع مختلفة من الـ conflict. السكربت بيقولك لكل ملف: نوعه بالكلام، والـ commits اللي لمسته من الناحيتين بأسامي أصحابها، والأمر اللي بيحلّه. من درسين «git show :1: و zdiff3 و log --merge» و «CONFLICT من غير علامات».`, done: R`بيطلّع شرح لـ [[UU]] و [[DU]] و [[DD]] و [[AU]] و [[UA]] في نفس الـ merge، وبيرجّع ١ طول ما فيه فاضل و ٠ لما يخلصوا.`, sol: R`## شكله

فرع مسح [[coupon.js]] ونقل [[search.js]]، والتاني عدّل الأول ونقل التاني لاسم غيره، ومعاهم conflict عادي في [[price.js]]:

~~~text bash conflict-guide.sh   (رقم الخروج 1)
DU  src/coupon.js
   إنت مسحته، وهمّ عدّلوه
   امسحه: git rm   |   سيبه: git add
   عندهم > 2481b00 Ahmed: feat: SAVE20, lookup.js
   عندك < 791bd88 Ahmed: refactor: drop coupons, find.js
   عندك < d3c0c88 Ahmed: refactor: rename applyCoupon to withCoupon
AU  src/find.js
   الاسم أو المكان اللي عندك
   تختاره: git add   |   ترفضه: git rm
   عندك < 791bd88 Ahmed: refactor: drop coupons, find.js
UA  src/lookup.js
   الاسم أو المكان اللي عندهم
   تختاره: git add   |   ترفضه: git rm
   عندهم > 2481b00 Ahmed: feat: SAVE20, lookup.js
UU  src/price.js
   الطرفين عدّلوا
   افتحه وحلّه، وبعدين: git add
   عندك < 32ac552 Ahmed: fix: round total to quarter pounds
   عندهم > aca8166 Sara: feat: 5% off for members
DD  src/search.js
   اتنقل من هنا لمكانين مختلفين
   الاسم القديم: git rm
   عندهم > 2481b00 Ahmed: feat: SAVE20, lookup.js
   عندك < 791bd88 Ahmed: refactor: drop coupons, find.js
فاضل 5
~~~

## الكود

~~~bash conflict-guide.sh
#!/usr/bin/env bash
# conflict-guide.sh: كل ملف فيه conflict، نوعه، مين لمسه، والأمر اللي بيحلّه
git rev-parse -q --verify MERGE_HEAD >/dev/null || { echo "مفيش merge شغال" >&2; exit 2; }
n=0
while IFS= read -r -d '' line; do
  code=$__{line:0:2} file=$__{line:3}
  case $code in
    UU) what="الطرفين عدّلوا"                 how="افتحه وحلّه، وبعدين: git add" ;;
    AA) what="الطرفين ضافوا ملف بنفس الاسم"   how="افتحه وحلّه (مفيش أصل)، وبعدين: git add" ;;
    DU) what="إنت مسحته، وهمّ عدّلوه"          how="امسحه: git rm   |   سيبه: git add" ;;
    UD) what="إنت عدّلته، وهمّ مسحوه"          how="سيبه: git add   |   امسحه: git rm" ;;
    DD) what="اتنقل من هنا لمكانين مختلفين"    how="الاسم القديم: git rm" ;;
    AU) what="الاسم أو المكان اللي عندك"       how="تختاره: git add   |   ترفضه: git rm" ;;
    UA) what="الاسم أو المكان اللي عندهم"      how="تختاره: git add   |   ترفضه: git rm" ;;
    *)  continue ;;
  esac
  n=$((n + 1))
  printf '%s  %s\n   %s\n   %s\n' "$code" "$file" "$what" "$how"
  git log --left-right --merge --format='   %m %h %an: %s' -- "$file" | sed 's/^   </   عندك </; s/^   >/   عندهم >/'
done < <(git status --porcelain -z --no-renames)
[ "$n" -eq 0 ] && { echo "✓ مفيش ملفات فاضلة: git merge --continue"; exit 0; }
echo "فاضل $n"
exit 1
~~~

## جرّبه

~~~bash
git switch -c drop main
git rm src/coupon.js && git mv src/search.js src/find.js && git commit -m "refactor: drop coupons, find.js"
git switch -c mix feature/discount
sed 's/SAVE10: 0.10/SAVE10: 0.10, SAVE20: 0.20/' src/coupon.js > t && cat t > src/coupon.js && rm t
git mv src/search.js src/lookup.js && git commit -am "feat: SAVE20, lookup.js"
git switch drop && git merge mix
bash ../conflict-guide.sh
~~~

لما تحلّهم كلهم:

~~~text bash conflict-guide.sh   (رقم الخروج 0)
✓ مفيش ملفات فاضلة: git merge --continue
~~~

## الشرح

- **[[MERGE_HEAD]]:** ملف بيتعمل أول ما merge يبدأ وبيتمسح لما يخلص. وجوده هو السؤال «هل أنا في نص merge؟».
- **[[git status --porcelain -z]]:** شكل ثابت للسكربتات، وبين كل ملف والتاني حرف صفر، فالمسافات والعربي في الاسم مبيكسروش حاجة. و [[--no-renames]] عشان سطر النقل مبيبقاش فيه اسمين.
- **الحرفين:** الأول انت والتاني همّ. [[D]] مسح، و [[A]] إضافة، و [[U]] لسه متحلش. من التركيبة دي لوحدها بتعرف القصة.
- **[[git log --merge]]:** الـ commits اللي لمست **الملفات الواقفة** بس من الناحيتين، مش كل الفرع. و [[--left-right]] بيحط [[<]] لبتاعتك و [[>]] لبتاعتهم.
- **رقم الخروج:** ١ لو فاضل حاجة، فينفع تكتب [[bash conflict-guide.sh && git merge --continue]].

**الغلط الشائع:** تقرا الـ conflict من [[git status]] العادي وتفتكر إن [[deleted by us]] معناها «git مسح الملف». معناها إن **إنت** اللي مسحته في فرعك، وهمّ عدّلوه.` },
        { lvl: 'صغير', t: R`[[check-markers.sh]]: مفيش [[<<<<<<<]] يدخل الريبو`, what: R`[[git commit -am]] بيقبل ملف لسه فيه علامات الـ conflict من غير أي اعتراض. السكربت بيقف قبل الـ commit لو لقى علامة منسية، أو ملف [[.orig]] سابه mergetool. ونفسه بيشتغل في الـ CI على الـ PR كله. من درسين «git show :1: و zdiff3 و log --merge» و «git mergetool».`, done: R`كـ hook بيمنع الـ commit ويقول الملف ورقم السطر، وبيعدّي الـ commit النضيف، وفي الـ CI بيمسك علامة دخلت من commit قديم في الفرع.`, sol: R`## شكله

~~~text git commit -am 'Merge discount'   (العلامات لسه في الملف)
✗ علامات conflict منسية:
  src/price.js:6: leftover conflict marker
  src/price.js:8: leftover conflict marker
  src/price.js:11: leftover conflict marker
~~~

~~~text بعد mergetool و git add .
✗ علامات conflict منسية:
  src/price.js.orig:6: leftover conflict marker
  src/price.js.orig:8: leftover conflict marker
  src/price.js.orig:11: leftover conflict marker
✗ ملفات سايبها mergetool:
  src/price.js.orig
~~~

## الكود

~~~bash check-markers.sh
#!/bin/sh
# check-markers.sh [range]: يمنع علامات conflict وملفات .orig من إنها تدخل الـ commit
# من غير حاجة: اللي متجهّز للـ commit. مع range (في الـ CI): origin/main...HEAD
if [ $# -gt 0 ]; then set -- "$1"; else set -- --cached; fi
bad=0
marks=$(git diff --check "$@" | grep 'leftover conflict marker')
if [ -n "$marks" ]; then
  echo "✗ علامات conflict منسية:"; printf '%s\n' "$marks" | sed 's/^/  /'; bad=1
fi
junk=$(git -c core.quotePath=false diff --name-only --diff-filter=A "$@" |
  grep -E '\.orig$|_(BACKUP|BASE|LOCAL|REMOTE)_[0-9]+(\.|$)')
if [ -n "$junk" ]; then
  echo "✗ ملفات سايبها mergetool:"; printf '%s\n' "$junk" | sed 's/^/  /'; bad=1
fi
exit $bad
~~~

## ركّبه

~~~bash
cp check-markers.sh .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit
~~~

وفي الـ CI، على كل اللي الفرع ضافه:

~~~yaml .github/workflows/check.yml (الجزء المهم)
- uses: actions/checkout@v7
  with: { fetch-depth: 0 }
- run: sh check-markers.sh "origin/$__{{ github.base_ref }}...HEAD"
~~~

~~~text sh check-markers.sh HEAD~1...HEAD   (رقم الخروج 1)
✗ علامات conflict منسية:
  src/price.js:6: leftover conflict marker
  src/price.js:8: leftover conflict marker
  src/price.js:11: leftover conflict marker
~~~

الـ YAML شكله من وثائق GitHub Actions، والسكربت نفسه هو اللي اتشغّل هنا.

## الشرح

- **[[git diff --check]]** بيدوّر على علامات الـ conflict والمسافات الزيادة في آخر السطر. احنا عايزين الأولى بس، فالـ [[grep]] بيصفّي [[leftover conflict marker]]. من غيره hook هيوقفك على مسافة.
- **السطور المضافة بس:** ملف شرح قديم فيه [[<<<<<<<]] مقصودة مش هيوقف كل commit. بس لو كتبت واحد جديد هيقف، وساعتها [[--no-verify]].
- **[[--diff-filter=A]]:** الملفات اللي **داخلة** دلوقتي. لو فيه [[.orig]] قديم وبتمسحه، المسح يعدّي.
- **النمط التاني:** [[price_LOCAL_1234.js]] وإخواته: ملفات mergetool المؤقتة لو قفلته في النص.
- **ليه hook و CI؟** الـ hook على جهازك بس، ومبيتنقلش مع الـ clone. والـ CI هو اللي بيمنع فعلًا.

**جرّبته بعلامة [[=======]] لوحدها؟** [[git diff --check]] بيمسكها هي كمان. ولو عندك ملف Markdown عنوانه متحطوط تحته [[=======]] (٧ بالظبط) هيتمسك غلط: زوّد علامة يساوي.` },
        { lvl: 'متوسط', t: R`[[try-merge.sh]]: جرّب الـ merge والاختبار من غير ما تلمس شغلك`, what: R`أخطر merge هو اللي بيعدّي من غير conflict والكود بايظ: حد غيّر اسم دالة، وحد تاني كتب ملف جديد بيستخدم الاسم القديم. السكربت بيدمج في فولدر مؤقت، ويشغّل اختبارك هناك، ويقولك النتيجة من تلاتة. من درس «git merge --no-commit و -m و --squash».`, done: R`على فروع المعمل: gift يطلع جاهز (٠)، و discount فيه conflict (١)، و report اندمج بس وقع (٢)، ومفيش أي أثر في [[git status]] أو [[git worktree list]].`, sol: R`## شكله

~~~text bash try-merge.sh feature/gift node --check src/gift.js   (0)
اندمج نضيف. بشغّل: node --check src/gift.js
✓ feature/gift جاهز يندمج
~~~

~~~text bash try-merge.sh feature/discount node src/report.js   (1)
✗ conflict مع feature/discount:
  src/price.js
~~~

~~~text bash try-merge.sh feature/report node src/report.js   (2)
اندمج نضيف. بشغّل: node src/report.js
✗ اندمج من غير conflict، بس الاختبار وقع:
  SyntaxError: The requested module './coupon.js' does not provide an export named 'applyCoupon'
~~~

التالتة هي اللي عشانها السكربت اتكتب. في مشروعك الأمر هيبقى [[bash try-merge.sh feature/x npm test]].

## الكود

~~~bash try-merge.sh
#!/usr/bin/env bash
# try-merge.sh <branch> <أمر الاختبار...>: يجرّب الـ merge والاختبار في فولدر تاني، من غير ما يلمس شغلك
# الخروج: 0 تمام، 1 فيه conflict، 2 اندمج بس الاختبار وقع، 3 غلط في التشغيل
[ $# -ge 2 ] || { echo "usage: bash try-merge.sh <branch> <command...>" >&2; exit 3; }
branch=$1; shift
git rev-parse -q --verify "$branch^{commit}" >/dev/null || { echo "مفيش branch اسمه $branch" >&2; exit 3; }
dir=$(git rev-parse --absolute-git-dir)/try-merge.$$
cleanup() { git worktree remove --force "$dir" >/dev/null 2>&1; git worktree prune; }
trap cleanup EXIT
trap 'exit 130' INT TERM
git worktree add -q --detach "$dir" HEAD || exit 3
if ! out=$(git -C "$dir" merge --no-ff --no-commit "$branch" 2>&1); then
  echo "✗ conflict مع $branch:"
  git -C "$dir" -c core.quotePath=false diff --name-only --diff-filter=U | sed 's/^/  /'
  exit 1
fi
case $out in *"Already up to date"*) echo "✓ $branch جوه أصلًا"; exit 0 ;; esac
echo "اندمج نضيف. بشغّل: $*"
if (cd "$dir" && "$@") >"$dir.log" 2>&1; then
  rm -f "$dir.log"; echo "✓ $branch جاهز يندمج"; exit 0
fi
echo "✗ اندمج من غير conflict، بس الاختبار وقع:"
grep -m1 -E 'Error|error|not ok|✖' "$dir.log" | sed 's/^/  /'
rm -f "$dir.log"
exit 2
~~~

## الشرح

- **[[git worktree add --detach]]:** فولدر تاني بنفس الريبو، واقف على [[HEAD]] من غير ما يحجز اسم فرع. ملفاتك والتعديلات اللي فيها متتلمسش، وممكن تشغّله وشجرتك مش نضيفة.
- **جوه [[.git]]:** مبيظهرش في [[git status]]، و Node بيلاقي [[node_modules]] بتاعتك وهو طالع لفوق.
- **[[--no-ff --no-commit]]:** لازم الاتنين. [[--no-commit]] لوحدها مع fast-forward بتتجاهَل (في الدرس).
- **[[trap cleanup EXIT]]:** الفولدر بيتشال لو نجح، أو وقع، أو ضغطت [[Ctrl+C]]. و [[worktree prune]] بينضّف السجل.
- **تلات أرقام خروج:** «conflict» و «اندمج وبايظ» محتاجين تصرّف مختلف، فمينفعش يرجّعوا نفس الرقم.

**ليه الأقواس في [[(cd "$dir" && "$@")]]؟** جرّبتها من غيرهم على ويندوز: [[error: failed to delete '.../wt1': Permission denied]]. السكربت نفسه كان واقف جوه الفولدر اللي الـ [[trap]] عايز يمسحه. الأقواس بتعمل shell فرعي، فالـ [[cd]] بيخلص معاه. على لينكس كانت هتعدّي من غير ما تاخد بالك.

**مش بديل للـ CI:** GitHub بيشغّل اختبارات الـ PR على نتيجة الـ merge أصلًا، بس على main بتاعة **وقت** ما اتشغّلت. السكربت ده بيجاوبك دلوقتي.` },
        { lvl: 'متوسط', t: R`[[undo-merge.sh]]: ارجع في الـ merge بالطريقة الصح لوحدها`, what: R`نفس الجملة «عايز ارجع في الـ merge» ليها حلّين: [[reset]] لو مترفعش، و [[revert -m 1]] لو اترفع. السكربت بيشوف الحالة ويختار، ويعرض الخطة الأول، وينفّذ بـ [[--yes]]، ويقولك تعمل إيه يوم ما تحب تدمج الفرع تاني. من درس «ORIG_HEAD و revert -m».`, done: R`بيرفض commit عادي، وبيختار reset للي مترفعش و revert للي على [[origin/main]]، ومن غير [[--yes]] مبيغيّرش حاجة.`, sol: R`## شكله

~~~text لسه عامله ومترفعش: bash undo-merge.sh
الـ merge: 7ddb748 Merge branch 'feature/gift'
هيرجّع: 1 file changed, 3 insertions(+)
مترفعش، وهو آخر commit ← reset
الأمر: git reset --merge 7ddb748^1
(معاينة بس. للتنفيذ: --yes)
~~~

~~~text اترفع، وفوقه commit: bash undo-merge.sh HEAD~1 --yes
الـ merge: d1caa2e Merge branch 'feature/gift'
هيرجّع: 1 file changed, 3 insertions(+)
موجود على origin/main ← revert -m 1
الأمر: git revert --no-edit -m 1 d1caa2e
[main 40f84e4] Revert "Merge branch 'feature/gift'"
 Date: Sun Dec 20 03:04:16 2026 +0200
 1 file changed, 3 deletions(-)
 delete mode 100644 src/gift.js
✓ اترجع بـ commit جديد. لما تصلّح الفرع وتعوز تدمجه تاني:
    git revert 40f84e4    # الأول، وبعدين git merge
~~~

~~~text على commit عادي (رقم الخروج 1)
✗ d3c0c88 «refactor: rename applyCoupon to withCoupon» مش merge commit
~~~

## الكود

~~~bash undo-merge.sh
#!/usr/bin/env bash
# undo-merge.sh [merge] [--yes]: يختار reset ولا revert حسب الـ merge اترفع ولا لأ
set -e
yes=0 target=HEAD
for a in "$@"; do case $a in --yes) yes=1 ;; *) target=$a ;; esac; done
stop() { echo "✗ $*" >&2; exit 1; }
if git rev-parse -q --verify MERGE_HEAD >/dev/null; then stop "الـ merge لسه مخلصش: git merge --abort"; fi
m=$(git rev-parse -q --verify "$target^{commit}") || stop "مش لاقي $target"
git rev-parse -q --verify "$m^2" >/dev/null || stop "$(git log -1 --format='%h «%s»' "$m") مش merge commit"
git merge-base --is-ancestor "$m" HEAD || stop "الـ merge ده مش في تاريخ الفرع اللي انت عليه"
short=$(git rev-parse --short "$m")
echo "الـ merge: $(git log -1 --format='%h %s' "$m")"
echo "هيرجّع: $(git diff --shortstat "$m^1" "$m" | sed 's/^ *//')"
pushed=$(git branch -r --contains "$m" | head -1 | sed 's/^ *//')
if [ -z "$pushed" ] && [ "$(git rev-parse HEAD)" = "$m" ]; then
  how=reset; set -- git reset --merge "$m^1"
  echo "مترفعش، وهو آخر commit ← reset"
else
  how=revert; set -- git revert --no-edit -m 1 "$m"
  [ -n "$pushed" ] && echo "موجود على $pushed ← revert -m 1" || echo "مترفعش، بس فيه commits فوقه ← revert -m 1"
fi
echo "الأمر: git $how $([ $how = reset ] && echo "--merge $short^1" || echo "--no-edit -m 1 $short")"
[ $yes = 1 ] || { echo "(معاينة بس. للتنفيذ: --yes)"; exit 0; }
"$@"
if [ $how = revert ]; then
  echo "✓ اترجع بـ commit جديد. لما تصلّح الفرع وتعوز تدمجه تاني:"
  echo "    git revert $(git rev-parse --short HEAD)    # الأول، وبعدين git merge"
else
  echo "✓ رجعت لـ $(git log -1 --format='%h %s'). غيّرت رأيك؟ git merge --ff-only $short"
fi
~~~

## الشرح

- **[[$m^2]]:** أب تاني موجود = merge commit. ده الفحص كله.
- **[[git branch -r --contains]]:** فيه فرع على السيرفر فيه الـ commit ده؟ لو أيوه، [[reset]] معناه إنك هتحتاج force push على فرع زمايلك واقفين عليه. وآخر [[git fetch]] قديم ممكن يخدعه، فاعمل fetch قبله.
- **شرط تاني للـ reset:** إن الـ merge يكون آخر commit. لو فوقه شغل، [[reset]] هيمسحه معاه.
- **[[reset --merge]] مش [[--hard]]:** بيسيب التعديلات اللي لسه متعملهاش commit في ملفات الـ merge ملمسهاش، ولو هتتعارض بيرفض.
- **المعاينة هي الوضع العادي:** أمر بيرجّع شغل لازم تشوف هو ناوي على إيه قبل ما يعمله.
- **سطر [[git revert 38a9d46]]:** أهم سطر في السكربت. من غيره، بعد أسبوع هتدمج الفرع بعد تصليحه وتلاقي نصه بس رجع (التفاصيل في الدرس).

**رجعت في كلامك؟** بعد الـ reset، الـ merge commit لسه موجود: [[git merge --ff-only 9685b9f]] بيرجّعه زي ما كان.` },
        { lvl: 'كبير', t: R`[[json-merge.mjs]]: merge driver بيدمج [[package.json]] بالمفتاح`, what: R`إنت زوّدت [[express]] وزميلك زوّد [[dayjs]]، و git بيقف بـ conflict لأنهم وقعوا في نفس السطر، مع إن مفيش أي تعارض. الأداة بتفهم JSON: بتدمج كل مفتاح لوحده، وبتقف بس لو نفس المفتاح اتغيّر بقيمتين، وساعتها بتسيبلك العلامات العادية. Node من غير مكتبات، ومعاها ١٢ اختبار. من درس «git merge-file و merge drivers».`, done: R`المكتبتين بيدخلوا مترتبين، ورقم نسخة اتغيّر في الناحيتين بيقف وبيقول اسم المفتاح، وملف JSON بايظ بيرجع للدمج العادي، والـ ١٢ اختبار ناجحين.`, ext: R`خلّيها تدمج المصفوفات اللي ترتيبها مش مهم ([[keywords]] و [[files]])، وزوّد خيار لرقم النسخة: الأعلى يكسب. وانشرها كحزمة npm ليها أمر [[install]] بيكتب سطرين الـ config.`, sol: R`## المشكلة

~~~text git merge dep-a
Auto-merging package.json
CONFLICT (content): Merge conflict in package.json
Automatic merge failed; fix conflicts and then commit the result.
~~~

~~~text package.json
  "dependencies": {
    "axios": "1.7.0",
<<<<<<< HEAD
    "express": "4.19.0",
=======
    "dayjs": "1.11.0",
>>>>>>> dep-a
    "zod": "3.23.0"
  }
}
~~~

الاتنين عايزين يفضلوا. مفيش قرار هنا، بس حد لازم يمسح العلامات بإيده، ويفتكر الفاصلة.

## نفس الـ merge بالأداة

~~~text git merge --no-edit dep-a
Auto-merging package.json
Merge made by the 'ort' strategy.
 package.json | 3 ++-
 1 file changed, 2 insertions(+), 1 deletion(-)
~~~

~~~text package.json
{
  "name": "shop",
  "version": "1.1.0",
  "type": "module",
  "dependencies": {
    "axios": "1.7.0",
    "dayjs": "1.11.0",
    "express": "4.19.0",
    "zod": "3.23.0"
  }
}
~~~

## الملفات وترتيب البناء

~~~text
tools/
  json-merge.mjs         الأداة
  json-merge.test.mjs    الاختبارات
.gitattributes           مين يستخدمها
.git/config              أنهي أمر يتشغّل (عند كل واحد)
~~~

1. [[merge3()]]: القاعدة نفسها، من غير ملفات ولا git.
2. [[orderedKeys()]]: ترتيب المفاتيح، عشان الـ diff يفضل صغير.
3. [[mergeText()]]: نص داخل ونص طالع، بنفس المسافات ونهايات السطور.
4. [[main()]]: التعامل مع git: الملفات، ورقم الخروج، والرجوع للدمج العادي.

## الكود

~~~js json-merge.mjs
#!/usr/bin/env node
// json-merge.mjs %O %A %B [%P]: merge driver بيدمج JSON بالمفتاح، مش بالسطر
// الخروج: 0 اندمج (والناتج في %A)، 1 فيه conflict (وفي %A علامات عادية)
import { readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { pathToFileURL } from 'node:url'
import { isDeepStrictEqual as same } from 'node:util'

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v)
const has = (o, k) => Object.hasOwn(o, k)

// بترجّع { value, conflicts }. undefined معناها «المفتاح مش موجود»
export function merge3(base, ours, theirs, path = []) {
  if (same(ours, theirs)) return { value: ours, conflicts: [] }
  if (same(base, ours)) return { value: theirs, conflicts: [] }
  if (same(base, theirs)) return { value: ours, conflicts: [] }
  if (!isObj(ours) || !isObj(theirs)) return { value: ours, conflicts: [path.join('.')] }
  const b = isObj(base) ? base : {}
  const value = {}, conflicts = []
  for (const k of orderedKeys(b, ours, theirs)) {
    const pick = o => (has(o, k) ? o[k] : undefined)
    const r = merge3(pick(b), pick(ours), pick(theirs), [...path, k])
    conflicts.push(...r.conflicts)
    if (r.value !== undefined) Object.defineProperty(value, k, { value: r.value, enumerable: true, writable: true, configurable: true })
  }
  return { value, conflicts }
}

// ترتيبنا هو الأساس، والجديد عندهم بيدخل بعد الجار اللي كان قبله.
// لو القسم كان مترتب أبجدي (زي dependencies) بيفضل مترتب
function orderedKeys(b, ours, theirs) {
  const keys = Object.keys(ours)
  let prev = -1
  for (const k of Object.keys(theirs)) {
    const at = keys.indexOf(k)
    if (at >= 0) prev = at
    else keys.splice(++prev, 0, k)
  }
  const sorted = o => Object.keys(o).every((k, i, a) => i === 0 || a[i - 1] < k)
  return Object.keys(b).length > 1 && sorted(b) && sorted(ours) && sorted(theirs) ? keys.sort() : keys
}

export function mergeText(baseText, oursText, theirsText) {
  const bom = /^\uFEFF/
  const parse = t => (t.trim() === '' ? undefined : JSON.parse(t.replace(bom, '')))
  const { value, conflicts } = merge3(parse(baseText), parse(oursText), parse(theirsText))
  const indent = /\n([ \t]+)"/.exec(oursText)?.[1] ?? 2
  const eol = oursText.includes('\r\n') ? '\r\n' : '\n'
  const text = JSON.stringify(value, null, indent) + (/\n$/.test(oursText) ? '\n' : '')
  return { text: text.replace(/\n/g, eol), conflicts }
}

function main([O, A, B, P = A]) {
  if (!B) { console.error('usage: json-merge.mjs %O %A %B %P'); return 2 }
  const textMerge = why => {            // نرجع للـ merge العادي بالسطور والعلامات
    console.error($__btjson-merge: $__{P}: $__{why}$__bt)
    const r = spawnSync('git', ['merge-file', '-L', 'ours', '-L', 'base', '-L', 'theirs', A, O, B], { stdio: 'inherit' })
    return r.status === 0 ? 0 : 1
  }
  let r
  try { r = mergeText(...[O, A, B].map(f => readFileSync(f, 'utf8'))) }
  catch (e) { return textMerge(e instanceof SyntaxError ? 'مش JSON سليم' : e.message) }
  if (r.conflicts.length) { textMerge($__btنفس المفتاح اتغيّر في الناحيتين: $__{r.conflicts.join(', ')}$__bt); return 1 }
  writeFileSync(A, r.text)
  return 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2))
~~~

~~~js json-merge.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { merge3, mergeText } from './json-merge.mjs'

const tool = fileURLToPath(new URL('./json-merge.mjs', import.meta.url))
const j = v => JSON.stringify(v, null, 2) + '\n'

test('مكتبتين جداد جنب بعض: الاتنين يدخلوا، ومترتبين', () => {
  const r = merge3({ d: { axios: '1', zod: '3' } }, { d: { axios: '1', dayjs: '1', zod: '3' } }, { d: { axios: '1', express: '4', zod: '3' } })
  assert.deepEqual(r.conflicts, [])
  assert.deepEqual(Object.keys(r.value.d), ['axios', 'dayjs', 'express', 'zod'])
})
test('طرف واحد بس غيّر', () => {
  assert.equal(merge3({ v: 1 }, { v: 1 }, { v: 2 }).value.v, 2)
  assert.equal(merge3({ v: 1 }, { v: 2 }, { v: 1 }).value.v, 2)
})
test('نفس التغيير في الناحيتين مش conflict', () => {
  assert.deepEqual(merge3({ v: 1 }, { v: 2 }, { v: 2 }), { value: { v: 2 }, conflicts: [] })
})
test('نفس المفتاح بقيمتين: conflict بمساره', () => {
  assert.deepEqual(merge3({ d: { x: 1 } }, { d: { x: 2 } }, { d: { x: 3 } }).conflicts, ['d.x'])
})
test('طرف مسح والتاني ملمسوش: يتمسح', () => {
  assert.deepEqual(merge3({ a: 1, b: 2 }, { a: 1 }, { a: 1, b: 2 }).value, { a: 1 })
})
test('طرف مسح والتاني عدّل: conflict', () => {
  assert.deepEqual(merge3({ b: 1 }, {}, { b: 2 }).conflicts, ['b'])
})
test('مصفوفة اتغيّرت في الناحيتين: conflict، مبنخمّنش', () => {
  assert.deepEqual(merge3({ f: [1] }, { f: [1, 2] }, { f: [1, 3] }).conflicts, ['f'])
})
test('الشكل بيفضل: tab و CRLF وسطر أخير', () => {
  const r = mergeText('{\r\n\t"a": 1\r\n}\r\n', '{\r\n\t"a": 1,\r\n\t"b": 2\r\n}\r\n', '{\r\n\t"a": 5\r\n}\r\n')
  assert.equal(r.text, '{\r\n\t"a": 5,\r\n\t"b": 2\r\n}\r\n')
})
test('__proto__ بيتعامل كمفتاح عادي', () => {
  const t = JSON.parse('{"__proto__":{"x":1}}')
  assert.equal(JSON.stringify(merge3({}, { a: 1 }, t).value), '{"__proto__":{"x":1},"a":1}')
  assert.equal({}.x, undefined)
})

function run(O, A, B) {
  const dir = mkdtempSync(join(tmpdir(), 'jm-'))
  const f = ['O', 'A', 'B'].map(n => join(dir, n))
  ;[O, A, B].forEach((t, i) => writeFileSync(f[i], t))
  const p = spawnSync(process.execPath, [tool, ...f, 'package.json'], { encoding: 'utf8' })
  const out = readFileSync(f[1], 'utf8')
  rmSync(dir, { recursive: true, force: true })
  return { code: p.status, out, err: p.stderr }
}
test('كأداة: نجاح بيكتب في A ويرجّع 0', () => {
  const r = run(j({ a: 1 }), j({ a: 1, b: 1 }), j({ a: 1, c: 1 }))
  assert.equal(r.code, 0)
  assert.deepEqual(JSON.parse(r.out), { a: 1, b: 1, c: 1 })
})
test('كأداة: conflict بيرجّع 1 ويسيب علامات', () => {
  const r = run(j({ v: 1 }), j({ v: 2 }), j({ v: 3 }))
  assert.equal(r.code, 1)
  assert.match(r.out, /<<<<<<< ours/)
  assert.match(r.err, /: v/)
})
test('كأداة: JSON بايظ بيرجع للـ merge العادي', () => {
  const r = run('{ "a": 1,\n\n\n\n"b": 1 }\n', '{ "a": 2,\n\n\n\n"b": 1 }\n', '{ "a": 1,\n\n\n\n"b": 1, }\n')
  assert.equal(r.code, 0)
  assert.match(r.out, /"a": 2/)
  assert.match(r.out, /"b": 1, \}/)
})
~~~

~~~text node --test   (آخر سطور)
ℹ tests 12
ℹ pass 12
ℹ fail 0
~~~

## ركّبها

~~~bash
echo 'package.json merge=json' >> .gitattributes      # ده بيتعمله commit
git config merge.json.name "JSON by key"              # ودول على كل جهاز
git config merge.json.driver "node tools/json-merge.mjs %O %A %B %P"
~~~

git مبينقلش الـ config مع الـ clone عن قصد: أمر بيتشغّل على جهازك لازم إنت اللي توافق عليه. عشان محدش ينسى، حطهم في [[scripts.prepare]] في الـ [[package.json]]، فيتشغّلوا مع [[npm install]].

## الشرح

- **الأسطر التلاتة الأولى في [[merge3]] هي الـ merge كله:** الاتنين زي بعض؟ خلاص. أنا ملمستش؟ خد بتاعهم. همّ ملمسوش؟ خد بتاعي. غير كده، لو الاتنين objects ادخل جواهم، وإلا conflict.
- **المسح:** مفتاح مش موجود = [[undefined]]، فنفس القواعد بتشتغل عليه. مسحته وهمّ ملمسوهوش: يتمسح. مسحته وهمّ عدّلوه: conflict.
- **الناتج بيتكتب في [[%A]]:** ده اتفاق git مع أي driver. ورقم الخروج صفر = اندمج.
- **الرجوع لـ [[git merge-file]]:** أداة ذكية بتقف مش مفهوم ليه أسوأ من مفيش. لو الـ JSON بايظ أو فيه conflict حقيقي، بتاخد العلامات اللي متعود عليها.
- **الترتيب:** لو [[dependencies]] كانت مترتبة أبجدي في النسخ التلاتة، الناتج كمان مترتب (زي ما npm بيعمل). غير كده، ترتيبك هو الأساس.
- **[[Object.defineProperty]]:** مفتاح اسمه [[__proto__]] في ملف جاي من فرع حد غريب ميغيّرش حاجة في البرنامج نفسه.

~~~text نفس المفتاح في الناحيتين
json-merge: package.json: نفس المفتاح اتغيّر في الناحيتين: version
Auto-merging package.json
CONFLICT (content): Merge conflict in package.json
Automatic merge failed; fix conflicts and then commit the result.
~~~

## ليه [[.mjs]]؟

أول نسخة كانت [[.js]]، واشتغلت على Node 24 ووقعت على Node 18: [[Cannot use import statement outside a module]]. والأسوأ من الخطأ: git اعتبر وقوع الأداة **conflict عادي**، وساب الملف بتاعك زي ما هو من غير علامات. لو شفت [[UU]] على ملف مفيهوش ولا علامة، أول حاجة تشك فيها هي الـ driver.

## حدودها

- [[package-lock.json]] لأ: خد نسخة main وشغّل [[npm install]]، وهو يبنيه صح.
- بتعيد كتابة الملف بشكل [[JSON.stringify]]: مصفوفة مكتوبة في سطر واحد هتتفرد.
- زرار الدمج على GitHub مبيشغّلش drivers. الأداة بتخدمك وإنت بتحدّث فرعك عندك.` },
        { lvl: 'فكرة', t: R`[[merge-audit.sh]]: فتّش الـ merges القديمة`, what: R`ميزة كانت شغالة واختفت، ومفيش commit بيمسحها. غالبًا راحت جوه merge: حد حل conflict بـ «خد بتاعي»، أو زوّد سطر وهو بيحل. السكربت بيمرّ على كل merge في التاريخ ويقول اتحل إزاي. من درس «git merge-tree و --remerge-diff».`, done: R`بيطلّع ✓ للنضيف، و • للي اتحل فيه conflict (وبيقول لو نسخة ناحية اتاخدت كاملة)، و ✗ للي فيه تغيير من غير conflict.`, ext: R`خليه يطلّع HTML فيه الـ diff، أو شغّله في الـ CI على الـ merges الجديدة بس، أو زوّد عدّاد: أكتر ملفات بيحصل فيها conflict في السنة (دي إشارة إن الملف محتاج يتقسم).`, sol: R`## شكله

تلات merges على المعمل: gift نضيف، و report اتصلّح جواه سطر، و discount اتحل بـ [[checkout --ours]]:

~~~text bash merge-audit.sh   (رقم الخروج 1)
•  2ee1bad Ahmed: Merge branch 'feature/discount'
     src/price.js: conflict، واتاخدت نسخة الفرع اللي استقبل كاملة (شغل التاني ضاع؟)
✗  7ee39cc Ahmed: Merge branch 'feature/report'
     src/report.js: اتغيّر جوه الـ merge من غير conflict
✓  c1278df Ahmed: Merge branch 'feature/gift'
✓  afe9ffb Ahmed: Merge branch 'feature/search'
~~~

السطر التاني هو الميزة اللي ضاعت: خصم الأعضاء متسجّل إنه اندمج، ومش موجود في الكود.

## الكود

~~~bash merge-audit.sh
#!/usr/bin/env bash
# merge-audit.sh [range]: كل merge في التاريخ: اتحل إزاي، وهل فيه حاجة دخلت من الباب الخلفي؟
range=$__{1:-HEAD}
git rev-list --quiet "$range" 2>/dev/null || { echo "مش فاهم: $range" >&2; exit 2; }
export GIT_PAGER=cat
found=0
while read -r m; do
  [ -n "$m" ] || continue
  title=$(git log -1 --format='%h %an: %s' "$m")
  if git rev-parse -q --verify "$m^3" >/dev/null; then echo "?  $title   (octopus: راجعه بإيدك)"; continue; fi
  # كل ملف مختلف عن اللي git كان هيطلّعه لوحده، وجنبه: كان فيه conflict ولا لأ
  rows=$(git -c core.quotePath=false show --remerge-diff --format= "$m" | awk '
    /^diff --git / { if (f != "") print k "\t" f; f = $0; sub(/^diff --git a\/.* b\//, "", f); k = "silent" }
    /^remerge CONFLICT/ { k = "conflict" }
    END { if (f != "") print k "\t" f }')
  if [ -z "$rows" ]; then echo "✓  $title"; continue; fi
  case $rows in *silent*) mark="✗" found=1 ;; *) mark="•" ;; esac
  echo "$mark  $title"
  printf '%s\n' "$rows" | while IFS="$(printf '\t')" read -r kind file; do
    if [ "$kind" = silent ]; then echo "     $file: اتغيّر جوه الـ merge من غير conflict"; continue; fi
    for p in 1 2; do
      if [ "$(git rev-parse -q --verify "$m:$file")" = "$(git rev-parse -q --verify "$m^$p:$file")" ]; then
        [ $p = 1 ] && who="الفرع اللي استقبل" || who="الفرع اللي اندمج"
        echo "     $file: conflict، واتاخدت نسخة $who كاملة (شغل التاني ضاع؟)"; continue 2
      fi
    done
    echo "     $file: conflict اتحل بإيد حد"
  done
done < <(git rev-list --merges "$range")
exit $found
~~~

## الشرح

- **[[git show --remerge-diff]]:** git بيعيد الـ merge من الأول في الذاكرة، ويقارن نتيجته باللي اتسجّل فعلًا. لو مفيش فرق، محدش لمس حاجة بإيده.
- **ملف فيه فرق ومفيش [[remerge CONFLICT]]:** حد غيّره جوه الـ merge من غير ما git يطلب. ساعات مقصود (زي تصليح الاسم في report)، وساعات باب خلفي: تغيير محدش راجعه، لأن [[git show]] العادي بالكاد بيوريه.
- **مقارنة الهاش بالأبهات:** [[$m:FILE]] هو هاش المحتوى. لو زي بتاع الأب الأول بالظبط، يبقى الناحية التانية اترمت كلها.
- **[[while ... < <(...)]] مش [[| while]]:** مع الـ pipe اللوب بيشتغل في shell فرعي، و [[found=1]] كانت هتضيع، والسكربت هيرجّع صفر دايمًا.
- **octopus:** [[--remerge-diff]] بيشتغل على merge بأبّين بس، فالسكربت بيقول كده بدل ما يقول ✓ كدابة.

## ليه التصميم ده؟

كان ممكن يعيد كل merge فعليًا في worktree، بس ده أبطأ بكتير وبيلمس الديسك. و [[--remerge-diff]] موجودة من Git 2.35. والسكربت **بيرشّح** مش بيحكم: [[•]] مع نسخة كاملة ممكن تكون قرار صح، فهو بيسأل «شغل التاني ضاع؟» ومبيقولش «غلط».` },
      ],
      items: [

        {
          cmd: "git merge --no-commit و -m و --squash",
          title: "وقّف الـ merge قبل ما يتسجّل: راجع، جرّب، واكتب رسالتك",
          learn: R`تدمج من غير commit وتشغّل الكود الأول، وتصلّح جوه الـ merge نفسه، وتكتب رسالته، وتختار بين merge و fast-forward و squash وانت عارف كل واحد بيسيب إيه في التاريخ.`,
          out: R`merge من غير ولا conflict، بس [[node src/report.js]] وقع. صلّحته قبل ما يتسجّل، و [[git log --graph]] فيه merge commit واحد شغال.`,
          desc: R`[[git merge feature/x]] بيعمل حاجتين ورا بعض: بيدمج الملفات، وبيعمل commit. الدرس ده عن اللي بينهم. [[--no-commit]] بيوقف بعد الأولى، فتشغّل الاختبارات على النتيجة قبل ما تبقى تاريخ.

ومعاه باقي خيارات الـ merge اللي هتقابلها كل يوم: [[-m]] و [[-F]] للرسالة، و [[--ff-only]] و [[--no-ff]] لشكل التاريخ، و [[--squash]] اللي بياخد التغييرات وينسى الفرع، و [[--continue]] و [[--abort]] لما يقف في النص.`,
          example: R`git merge --no-ff --no-commit feature/report
node src/report.js
git add src/report.js && git merge --continue
git merge -m "Merge gift cards (#15)" feature/gift
git merge --ff-only origin/main
git merge --squash feature/gift
git merge --abort`,
          lines: [
            R`ادمج الملفات واقف قبل الـ commit. [[--no-ff]] لازم معاها: من غيرها الـ fast-forward بيعدّي من غير ما يقف.`,
            R`جرّب النتيجة. دي اللحظة اللي الأمر كله عشانها.`,
            R`لو صلّحت حاجة: [[add]]، وبعدين كمّل الـ merge. بيفتح المحرر بالرسالة الجاهزة.`,
            R`رسالة مكتوبة منك بدل [[Merge branch '...']]. وبتمنع فتح المحرر.`,
            R`حدّث main لو الموضوع مجرد تحريك لقدام. لو الفرعين اتفرّقوا بيرفض، ومبيعملش merge commit من وراك.`,
            R`حط تغييرات الفرع كلها في الـ staging كأنها شغلك، من غير commit ومن غير ما الفرع يتسجّل كأب.`,
            R`إلغي الـ merge اللي واقف وارجع لقبله.`,
          ],
          try: R`على ريبو المعمل: ادمج [[feature/report]] من غير commit، وشغّل [[node src/report.js]]. صلّح اللي وقع، وكمّل. وبعدها هات بأمر واحد أبهات الـ commit الجديد.`,
          sol: R`~~~bash
git merge --no-ff --no-commit feature/report
node src/report.js                          # SyntaxError: ... applyCoupon
# غيّر applyCoupon لـ withCoupon في src/report.js (في مكانين)
node src/report.js                          # after coupon: 90
git add src/report.js && git merge --continue
git log -1 --format='%h %s | %p'
~~~

لو [[git merge --continue]] فتح المحرر: احفظ واقفل. وآخر أمر بيطبع هاشين بعد [[|]]: أول واحد main قبل الدمج، والتاني آخر commit في [[feature/report]].`,
          teach: R`## المعمل: main وتلات فروع

الوحدة كلها على ريبو [[shop]] (السكربت [[make.sh]] في درس «سمّي أي commit») وفوقه السكربت ده. احفظه جنب [[make.sh]]:

~~~bash clash.sh
#!/bin/sh
# شغّله جوه shop: main وتلات فروع — discount هيعمل conflict، و report هيندمج نضيف بس بايظ، و gift نضيف
set -e
who() { # who <الاسم> <الإيميل> <التاريخ>
  export GIT_AUTHOR_NAME="$1" GIT_AUTHOR_EMAIL="$2" GIT_AUTHOR_DATE="$3T10:00:00+0200"
  export GIT_COMMITTER_NAME="$1" GIT_COMMITTER_EMAIL="$2" GIT_COMMITTER_DATE="$3T10:00:00+0200"; }
save() { git add . && git commit -q -m "$1"; }
git switch -q main
who Ahmed ahmed@example.com 2026-11-30
echo '{ "type": "module" }' > package.json
save "chore: use ES modules"

git switch -q -c feature/discount
who Sara sara@example.com 2026-12-01
cat > src/price.js <<'JS'
const TAX = 0.14

export function total(items, member) {
    let sum = 0
    for (const i of items) sum += i.price * i.qty
    const off = member ? 0.05 : 0
    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
}
JS
save "feat: 5% off for members"
who Sara sara@example.com 2026-12-02
echo "export const isMember = user => Boolean(user.card)" > src/member.js
save "feat: member check"

git switch -q -c feature/report main
who Mona mona@example.com 2026-12-02
cat > src/report.js <<'JS'
import { applyCoupon } from './coupon.js'

console.log('after coupon:', applyCoupon(100, 'SAVE10'))
JS
save "feat: daily report"

git switch -q main
who Ahmed ahmed@example.com 2026-12-03
sed 's/\* 100) \/ 100/* 4) \/ 4/' src/price.js > tmp && cat tmp > src/price.js && rm tmp
save "fix: round total to quarter pounds"
who Ahmed ahmed@example.com 2026-12-04
sed 's/applyCoupon/withCoupon/' src/coupon.js > tmp && cat tmp > src/coupon.js && rm tmp
save "refactor: rename applyCoupon to withCoupon"
git log --oneline --graph --all --not main~3
~~~

~~~bash
mkdir -p ~/lab/gitmerge && cd ~/lab/gitmerge     # وحط فيه الملفين
sh make.sh && cd shop && sh ../clash.sh
~~~

~~~text آخر الناتج
* d3c0c88 refactor: rename applyCoupon to withCoupon
* 32ac552 fix: round total to quarter pounds
| * 7788cc4 feat: member check
| * aca8166 feat: 5% off for members
|/  
| * 110e33e feat: daily report
|/  
 \ 
  * 32ae554 chore: use ES modules
* 5d117a1 feat: add gift cards
~~~

| الفرع | فيه إيه | لما يندمج |
|---|---|---|
| [[feature/gift]] | ملف جديد لوحده | نضيف وشغال |
| [[feature/report]] | ملف بيستخدم [[applyCoupon]]، و main غيّرت اسمها | نضيف **وبايظ** |
| [[feature/discount]] | عدّل نفس سطر الحساب اللي main عدّلته | conflict |

الهاشات ثابتة، فهتطلع عندك زي هنا. الـ merge commits بس اللي هاشها هيختلف لأن وقتها وقتك.

---

## ١. [[git merge --no-commit]]: اقف قبل التسجيل

~~~text git merge --no-commit --no-ff feature/report
Automatic merge went well; stopped before committing as requested
~~~

git مقالش أي conflict. الملفات اتدمجت، واتعملها [[add]]، ومستنيينك:

~~~text git status
All conflicts fixed but you are still merging.
  (use "git commit" to conclude merge)

Changes to be committed:
	new file:   src/report.js
~~~

[[you are still merging]]: إنت في نص merge. دلوقتي السؤال المهم: شغال؟

~~~text node src/report.js
SyntaxError: The requested module './coupon.js' does not provide an export named 'applyCoupon'
~~~

وقع. main غيّرت اسم الدالة، والفرع كتب ملف جديد بيستخدم الاسم القديم. **مفيش سطر واحد اتعدّل في الناحيتين**، فـ git عنده حق: مفيش conflict. بس البرنامج بايظ. ده اسمه semantic conflict، ومفيش أداة بتلاقيه غير تشغيل الكود.

صلّح في نفس المكان، وبعدين كمّل:

~~~text git add src/report.js && git merge --continue
[main 934952e] Merge branch 'feature/report'
~~~

~~~text git log --oneline --graph -4
*   934952e Merge branch 'feature/report'
|\  
| * 110e33e feat: daily report
* | d3c0c88 refactor: rename applyCoupon to withCoupon
* | 32ac552 fix: round total to quarter pounds
|/  
~~~

التصليح جوه الـ merge commit نفسه، فمفيش ولا commit على main الكود فيه مكسور.

> **إيه اللي ينفع يتصلّح جوه merge؟** اللي اتكسر **بسبب** الدمج بس. ميزة جديدة أو تنضيف مالوش علاقة يبقى commit لوحده، لأن محدش بيراجع جوه الـ merge commits.

---

## ٢. فين الحالة دي متسجلة؟

طول ما الـ merge واقف، فيه ملفات صغيرة جوه [[.git]]:

| الملف | فيه |
|---|---|
| [[.git/MERGE_HEAD]] | هاش الـ commit اللي بتدمجه. وجوده هو معنى «في نص merge» |
| [[.git/MERGE_MSG]] | الرسالة اللي المحرر هيفتح بيها |
| [[.git/MERGE_MODE]] | مكتوب فيه [[no-ff]] لو طلبتها |

أول ما تعمل commit، git بيلاقي [[MERGE_HEAD]] فيحط أبّين بدل واحد، ويمسح التلاتة. عشان كده [[git commit]] العادي بيكمّل الـ merge هو كمان.

| الأمر | بيعمل |
|---|---|
| [[git merge --continue]] | زي [[git commit]]، بس بيتأكد الأول إنك فعلًا في نص merge |
| [[git merge --abort]] | يرجّع كل حاجة لقبل الـ merge |
| [[git merge --quit]] | ينسى إنه كان في merge ويسيب الملفات زي ما هي. نادر، ومش هو [[--abort]] |

لو فيه ملف لسه متحلش:

~~~text git merge --continue   (رقم الخروج 128)
error: Committing is not possible because you have unmerged files.
hint: Fix them up in the work tree, and then use 'git add/rm <file>'
hint: as appropriate to mark resolution and make a commit.
fatal: Exiting because of an unresolved conflict.
U	src/price.js
~~~

ولو مفيش merge أصلًا:

~~~text git merge --abort
fatal: There is no merge to abort (MERGE_HEAD missing).
~~~

---

## ٣. الفخ: [[--no-commit]] بتتجاهَل مع الـ fast-forward

فرع واقف ورا main بـ commit واحد، ومعملش حاجة من عنده:

~~~text git merge --no-commit main
Updating d3c0c88..934952e
Fast-forward
 src/report.js | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 src/report.js
~~~

مفيش [[stopped before committing]]. الفرع اتحرك خلاص. السبب إن الـ fast-forward مبيعملش commit من الأساس، فمفيش حاجة يقف قبلها. عشان كده اكتبهم سوا دايمًا: [[git merge --no-ff --no-commit X]].

---

## ٤. شكل التاريخ: [[--ff]] و [[--ff-only]] و [[--no-ff]]

| الخيار | لو ينفع fast-forward | لو الفرعين اتفرّقوا |
|---|---|---|
| [[git merge --ff]] (العادي) | يحرّك الفرع لقدام من غير commit | يعمل merge commit |
| [[git merge --ff-only]] | يحرّك الفرع لقدام من غير commit | **يرفض** ومبيغيّرش حاجة |
| [[git merge --no-ff]] | يعمل merge commit برضه | يعمل merge commit |

~~~text git merge --ff-only main   (الفرع فيه commit من عنده، رقم الخروج 128)
hint: Diverging branches can't be fast-forwarded, you need to either:
hint:
hint: 	git merge --no-ff
hint:
hint: or:
hint:
hint: 	git rebase
hint:
hint: Disable this message with "git config set advice.diverging false"
fatal: Not possible to fast-forward, aborting.
~~~

- **[[--ff-only]] لتحديث main المحلي:** لو رفض، يبقى عندك commit على main مش على السيرفر، وده غالبًا غلطة وكويس إنه وقّفك.
- **[[--no-ff]] لدمج ميزة:** بيسيب علامة إن الـ commits دي دخلت مع بعض، فتقدر ترجع فيها كلها بأمر واحد (درس «ORIG_HEAD و revert -m»).

وممكن تثبّت واحدة في الـ config: [[git config merge.ff only]] أو [[false]]. والخيار المكتوب في الأمر بيكسب على الـ config.

---

## ٥. الرسالة: [[-m]] و [[-F]] و [[--edit]] و [[--log]]

~~~text git merge -m 'Merge gift cards (#15)' feature/gift
Merge made by the 'ort' strategy.
 src/gift.js | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 src/gift.js
~~~

| الخيار | الرسالة هتبقى |
|---|---|
| [[git merge -m]] | النص اللي كتبته، ومن غير محرر |
| [[git merge -F msg.txt]] أو [[git merge --file]] | محتوى الملف. لرسالة من كذا سطر أو جاية من سكربت |
| [[git merge --edit]] أو [[-e]] | يفتح المحرر حتى مع [[-m]]، عشان تكمّل عليها |
| [[git merge --no-edit]] | الرسالة الجاهزة زي ما هي من غير محرر |
| [[git merge --log]] | الجاهزة، وتحتها عنوان كل commit في الفرع |
| [[git merge --into-name release]] | تكتب [[into release]] مكان اسم الفرع الحالي |

~~~text git merge --log --no-edit feature/gift ثم git log -1 --format=%B
Merge branch 'feature/gift'

* feature/gift:
  feat: add gift cards
~~~

وخيارات بتتحكم في اللي بيتعمل ويتطبع:

| الخيار | بيعمل |
|---|---|
| [[git merge --commit]] | يكمّل ويعمل commit. ده العادي، وفايدته يلغي [[--no-commit]] لو جاية من alias |
| [[git merge --quiet]] أو [[-q]] | ميطبعش حاجة لو نجح. للسكربتات |
| [[git merge --no-stat]] أو [[-n]] | من غير ملخص الملفات في الآخر |
| [[git merge --compact-summary]] | الملخص وجنب الملف الجديد [[(new)]]. مش موجودة في Git 2.43، وموجودة في 2.56 |

---

## ٦. [[git merge --squash]]: خد التغيير وانسى الفرع

على فرع [[rel]] عايزين كروت الهدايا كـ commit واحد:

~~~text git merge --squash feature/gift
Updating e233c3b..5d117a1
Fast-forward
Squash commit -- not updating HEAD
 src/gift.js | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 src/gift.js
~~~

[[not updating HEAD]]: التغييرات في الـ staging بس، ومفيش [[MERGE_HEAD]]. لازم إنت تعمل [[git commit]]، والـ commit ده **عادي**:

~~~text git commit -m 'feat: gift cards (#15)' ثم git log -1
42001a5 Ahmed | parents: e233c3b | feat: gift cards (#15)
~~~

أب واحد، والكاتب Ahmed مع إن الشغل كله شغل Sara. (زرار Squash على GitHub بيكتب أصحاب الـ commits في [[Co-authored-by]] لوحده، وهنا لازم تكتبها بإيدك.) ولأن مفيش أب تاني، git ميعرفش إن الفرع اندمج:

~~~text git branch -d feature/gift
error: the branch 'feature/gift' is not fully merged
~~~

| | merge commit | squash |
|---|---|---|
| الـ commits الصغيرة | موجودة في التاريخ | اختفت، واحد بس |
| مين كتب إيه ([[blame]]) | كل سطر لصاحبه | كله باسم اللي عمل squash |
| [[git branch --merged]] | الفرع ظاهر | الفرع مش ظاهر |
| تكمّل شغل على نفس الفرع بعدها | عادي | **لأ**: الدمج الجاي ممكن يخبط في نفسه |

القاعدة: بعد squash، امسح الفرع ([[git branch -D]]) وابدأ واحد جديد.

---

## ٧. شجرة مش نضيفة

عندك تعديل مش محفوظ في ملف الـ merge محتاج يلمسه:

~~~text git merge feature/discount   (رقم الخروج 2)
error: Your local changes to the following files would be overwritten by merge:
	src/price.js
Please commit your changes or stash them before you merge.
Aborting
~~~

git وقف **قبل** ما يبدأ، وتعديلك سليم. لو التعديل في ملف تاني خالص، الـ merge بيعدّي عادي. وبدل ما تعمل [[stash]] بإيدك:

~~~text git merge --no-edit --autostash feature/gift
Created autostash: 7fc5885
Merge made by the 'ort' strategy.
 src/gift.js | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 src/gift.js
Applied autostash.
 M src/price.js
~~~

خبّاهم، ودمج، ورجّعهم. بس لو الدمج نفسه وقف بـ conflict، شغلك بيفضل متخبي لحد ما تكمّل أو تعمل [[--abort]].

## الخلاصة

- قبل دمج حاجة كبيرة: [[git merge --no-ff --no-commit X]]، وشغّل الاختبارات، وبعدين [[--continue]].
- «مفيش conflict» معناها السطور متخانقتش، مش إن الكود شغال.
- تحديث main: [[--ff-only]]. دمج ميزة: [[--no-ff]]. فرع كله WIP: [[--squash]] وامسحه.`,
          deep: {
            why: R`أغلب الأعطال اللي بتيجي من الدمج بتيجي من merge **نجح**. الـ conflict بيوقفك غصب عنك، لكن دالة اتغيّر اسمها وملف جديد بيناديها بيعدّوا في سكوت. التوقف قبل الـ commit بيديك فرصة تمسكها وهي لسه عندك، مش بعد ما main تقع عند الفريق كله.`,
            how: R`git بيعمل three-way merge في الذاكرة بين الأصل المشترك والطرفين، ويكتب الناتج في الـ index وفي الملفات. بعدها بس بييجي الـ commit، وهو مجرد object فيه شجرة الملفات وأسامي الأبهات. [[--no-commit]] بيقف بين الخطوتين ويسيب [[MERGE_HEAD]] عشان الـ commit الجاي ياخد أبّين. و [[--squash]] بيعمل نفس الخطوة الأولى بالظبط، بس مبيكتبش [[MERGE_HEAD]]، فالـ commit بيطلع بأب واحد والعلاقة بالفرع بتضيع.`,
            when: R`[[--no-commit]] لما الفرع عايش بقاله كتير، أو main اتعمل فيها refactor، أو وانت بتحدّث مكتبة. [[-F]] في سكربتات الإصدار. [[--ff-only]] في أي [[pull]] على main وعلى السيرفر. و [[--squash]] لما الـ commits جوه الفرع [[wip]] و [[fix typo]] ومحدش هيستفيد منها.`,
            mistakes: R`تكتب [[--no-commit]] من غير [[--no-ff]] فيعدّي fast-forward. وتكمّل شغل على فرع اتعمله squash فيخبط في نفسه. وتحط تعديلات مالهاش علاقة جوه الـ merge commit. وتستخدم [[--quit]] وانت قصدك [[--abort]]: الأولى بتسيب الملفات نص مدموجة وتنسى الموضوع.`,
          },
          ref: [
            { t: "git docs: git-merge", url: "https://git-scm.com/docs/git-merge" },
            { t: "Pro Git: Basic Branching and Merging", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging" },
          ],
          pre: ["git/git merge", { to: "git/HEAD~2 و @{u} و commit:file", why: R`فيه [[make.sh]] اللي بيعمل ريبو المعمل` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) ادمج [[feature/x]] واقف قبل الـ commit، مهما كان شكل التاريخ. (٢) حدّث main من [[origin/main]]، وارفض لو فيه commits محلية. (٣) الرسالة في ملف [[notes.txt]]. (٤) إلغي merge واقف. (٥) هات الفرع كله كـ commit واحد باسم [[feat: x]].`, done: R`خمس أوامر، والأول فيه خيارين مش واحد.`, sol: R`~~~bash
git merge --no-ff --no-commit feature/x
git merge --ff-only origin/main
git merge -F notes.txt feature/x
git merge --abort
git merge --squash feature/x && git commit -m "feat: x"
~~~

الغلط الشائع في الخامس: تفتكر إن [[--squash]] عمل الـ commit. هو بيطبع [[Squash commit -- not updating HEAD]]، يعني لسه عليك.` },
            { lvl: 'تطبيق', t: R`توقّع قبل ما تجرب: من [[main~1]] اعمل فرع جديد [[t3]] وشغّل عليه [[git merge --no-commit main]]. هيقف؟ [[git status]] هيقول إيه؟ وإيه اللي تغيّره في الأمر عشان يقف فعلًا؟`, done: R`عرفت ليه الأمر مقفش، وجرّبت النسخة اللي بتقف.`, sol: R`مش هيقف. [[t3]] مفيهوش حاجة من عنده، فـ git عمل fast-forward، والـ [[status]] نضيف والفرع بقى على نفس commit main.

~~~bash
git switch -c t3 main~1
git merge --no-commit main               # Fast-forward
git reset --hard ORIG_HEAD               # ارجع لقبلها (فرع تجربة، ومفيش شغل مش محفوظ)
git merge --no-ff --no-commit main       # stopped before committing as requested
git merge --abort && git switch main && git branch -D t3
~~~

[[--no-commit]] بتمنع الـ **commit**. والـ fast-forward مفيهوش commit يتمنع.` },
            { lvl: 'تطبيق', t: R`الـ squash بالأرقام: اعمل [[git merge --squash feature/report]] على main واعمل commit. مين الكاتب؟ وكام أب؟ بعدها زوّد سطر في الفرع نفسه، وارجع main واعمل merge عادي للفرع. إيه اللي حصل وليه؟`, done: R`شفت [[CONFLICT (add/add)]] على ملف محدش غيرك لمسه.`, sol: R`~~~bash
git merge --squash feature/report && git commit -m 'feat: daily report (#22)'
git log -1 --format='%an | %p'
git switch feature/report && echo "// v2" >> src/report.js && git commit -am "docs: v2"
git switch main && git merge feature/report
~~~

~~~text git log -1 --format='%an | %p'
Ahmed | d3c0c88
~~~

~~~text git merge feature/report
Auto-merging src/report.js
CONFLICT (add/add): Merge conflict in src/report.js
Automatic merge failed; fix conflicts and then commit the result.
~~~

الكاتب إنت مش Mona، والأب واحد. git ميعرفش إن [[report.js]] اللي على main **هو نفسه** اللي جاي من الفرع: الأصل المشترك لسه قبل الملف، فشايف ناحيتين ضافوا ملف بنفس الاسم ومحتوى مختلف.

**الحل:** [[git merge --abort]]، وامسح الفرع بعد أي squash. ولو لازم تكمّل عليه: [[git rebase --onto main LAST_SQUASHED]] (آخر commit دخل في الـ squash)، عشان اللي بعده بس ينتقل.` },
            { lvl: 'تطبيق', t: R`main وقعت بعد merge نضيف: [[node src/report.js]] بيقول [[does not provide an export named 'applyCoupon']]. زميلك عايز يعمل commit بعده اسمه [[fix report]]. اعملها أنضف: ارجع، وادمج وصلّح جوه الـ merge، وبعدين ورّي المراجع **التصليح لوحده** بأمر واحد.`, done: R`الأمر الأخير طبع السطرين اللي غيّرتهم بس، مش الملف كله.`, sol: R`~~~bash
git reset --hard ORIG_HEAD                    # لسه مترفعش
git merge --no-ff --no-commit feature/report
sed 's/applyCoupon/withCoupon/' src/report.js > tmp && cat tmp > src/report.js && rm tmp
node src/report.js                            # after coupon: 90
git add src/report.js && git commit --no-edit
git show --remerge-diff
~~~

~~~text git show --oneline --remerge-diff
b0eccdf Merge branch 'feature/report'
diff --git a/src/report.js b/src/report.js
index 1c3ff04..d3a2b66 100644
--- a/src/report.js
+++ b/src/report.js
@@ -1,3 +1,3 @@
-import { applyCoupon } from './coupon.js'
+import { withCoupon } from './coupon.js'
 
-console.log('after coupon:', applyCoupon(100, 'SAVE10'))
+console.log('after coupon:', withCoupon(100, 'SAVE10'))
~~~

[[--remerge-diff]] بيعيد الـ merge لوحده ويقارنه باللي إنت سجّلته، فالفرق هو شغل إيدك بالظبط (تفاصيله في درس «merge-tree و --remerge-diff»).

**ليه أحسن من commit بعده؟** لأن [[git bisect]] لو وقف على الـ merge commit هيلاقي الكود شغال. مع commit تصليح منفصل فيه نقطة في التاريخ مكسورة من غير سبب.

لو كان اترفع خلاص، commit التصليح هو الصح: متغيّرش تاريخ الناس شايفاه.` },
            { lvl: 'سريع', t: R`شخّص: [[git merge feature/discount]] رد بـ [[Your local changes to the following files would be overwritten by merge]]. (١) الملفات اتغيّرت ولا لأ؟ (٢) محتاج [[--abort]]؟ (٣) هات تلات طرق تكمّل بيهم.`, done: R`عارف ليه [[--abort]] هتدّيك خطأ هنا.`, sol: R`1. لأ. git فحص الأول ووقف قبل ما يلمس أي ملف.
2. لأ. مفيش merge بدأ، فـ [[git merge --abort]] هيقول [[There is no merge to abort (MERGE_HEAD missing)]].
3. التلات طرق:
   - [[git commit]] لشغلك، لو خلصان.
   - [[git merge --autostash feature/discount]]: يخبّيه ويرجّعه بعد الدمج.
   - [[git restore src/price.js]] لو التعديل مش عايزه. ده بيمسحه نهائي، فبص على [[git diff]] الأول.` },
            { lvl: 'تحدي', t: R`سكربت [[merge-pr.sh <branch> <number>]]: يعمل merge commit زي زرار GitHub. العنوان هو عنوان أول commit في الفرع ومعاه رقم الـ PR، وتحته سطر لكل commit باسم كاتبه. ولو فيه conflict يلغي ويسيب الشجرة نضيفة.`, done: R`[[feature/report 22]] بيطلع [[feat: daily report (#22)]]، و [[feature/discount 21]] بيرجّع ١ و [[git status]] نضيف.`, sol: R`~~~bash merge-pr.sh
#!/usr/bin/env bash
# merge-pr.sh <branch> <رقم الـ PR>: merge commit برسالة فيها ملخص الفرع، زي زرار GitHub
set -e
[ $# -eq 2 ] || { echo "usage: bash merge-pr.sh <branch> <number>" >&2; exit 2; }
[ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "فيه تعديلات مش محفوظة" >&2; exit 1; }
first=$(git log --reverse --format=%s "HEAD..$1" | head -1)
[ -n "$first" ] || { echo "$1 جوه أصلًا" >&2; exit 1; }
msg=$(git rev-parse --absolute-git-dir)/MERGE_PR_MSG
{ echo "$first (#$2)"; echo; git log --reverse --no-merges --format='- %s (%an)' "HEAD..$1"; } > "$msg"
if ! git merge --no-ff -q -F "$msg" "$1"; then git merge --abort; echo "فيه conflict: حدّث الفرع الأول" >&2; exit 1; fi
git log -1 --format='%h %B'
~~~

~~~text bash merge-pr.sh feature/report 22
b541880 feat: daily report (#22)

- feat: daily report (Mona)
~~~

~~~text bash merge-pr.sh feature/discount 21   (رقم الخروج 1)
Auto-merging src/price.js
CONFLICT (content): Merge conflict in src/price.js
Automatic merge failed; fix conflicts and then commit the result.
فيه conflict: حدّث الفرع الأول
~~~

- **[[-F "$msg"]] مش [[-m]]:** الرسالة كذا سطر وفيها كلام ناس. من ملف، مفيش علامة تنصيص تكسرها.
- **[[HEAD..$1]]:** الـ commits اللي في الفرع ومش عندنا. لو فاضية، الفرع جوه أصلًا.
- **[[--untracked-files=no]]:** ملف جديد عندك مالوش علاقة ميمنعش الدمج. التعديلات على ملفات متتبّعة هي اللي تمنع، عشان [[--abort]] يبقى آمن.
- **الملف جوه [[.git]]:** مبيظهرش في [[git status]] ومش محتاج تنضيف.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > a; git add .; git commit -qm base; git branch old
git switch -q -c feat; echo b > b; git add .; git commit -qm "feat: b"; git switch -q main
git switch -q -c t; git merge --no-commit feat > /dev/null; echo "ff ignored: $(git log -1 --format=%s)"
git switch -q main; git merge --no-ff --no-commit feat | tail -n 1
test -f .git/MERGE_HEAD && echo merging; git merge --abort; git status -s | wc -l | tr -d ' '
git merge -q --no-ff -m "Merge b (#1)" feat; git log -1 --format='%s %p' | wc -w | tr -d ' '
git switch -q old; git merge --squash feat > /dev/null; test -f .git/MERGE_HEAD || echo "no MERGE_HEAD"; git commit -qm "feat: b, squashed"
git branch --no-merged | tr -d ' *' | grep -x feat
git merge --ff-only main > /dev/null 2>&1; echo "ff-only=$?"
git merge --abort > /dev/null 2>&1; echo "abort=$?"`, expect: [R`ff ignored: feat: b`, R`stopped before committing as requested`, R`merging`, R`no MERGE_HEAD`, R`feat`, R`ff-only=128`, R`abort=128`] },
          ],
        },

        {
          cmd: "git show :1: و zdiff3 و log --merge",
          title: "الـ conflict تلات نسخ مش اتنين: شوف الأصل، واعرف مين غيّر وليه",
          learn: R`تطلّع النسخ التلاتة لأي ملف فيه conflict، وتخلّي git يعرض الأصل جوه العلامات، وتجيب الـ commits اللي عملت المشكلة بالاسم، وتعيد الملف لأوله لو بوّظته.`,
          out: R`conflict على سطر الحساب: main غيّرت التقريب، والفرع زوّد خصم. بعد ما شفت الأصل كتبت سطر فيه الاتنين، والناتج ١٠٨.٢٥.`,
          desc: R`العلامات العادية بتوريك نسختين: بتاعتك وبتاعتهم. وده ناقص، لأن السؤال الحقيقي هو «كل واحد **غيّر إيه**؟»، وده مبيتجاوبش من غير الأصل اللي الاتنين بدأوا منه.

git محتفظ بالتلاتة وقت الـ conflict، وأرقامهم ١ و ٢ و ٣. هتعرضهم بـ [[git show :1:file]]، وتخليهم يبانوا لوحدهم بـ [[merge.conflictStyle]]، وتعرف أصحابهم بـ [[git log --merge]].`,
          example: R`git config --global merge.conflictStyle zdiff3
git merge feature/discount
git ls-files -u
git show :1:src/price.js
git diff :1:src/price.js :2:src/price.js
git diff :1:src/price.js :3:src/price.js
git log --oneline --left-right --merge -p
git checkout --conflict=zdiff3 src/price.js`,
          lines: [
            R`من دلوقتي كل conflict هيوري الأصل في النص. مرة واحدة على جهازك.`,
            R`بيقف بـ conflict في [[src/price.js]].`,
            R`اعرض النسخ المتخزنة للملفات الواقفة: لكل ملف لحد تلات سطور، وقبل الاسم رقم النسخة.`,
            R`نسخة ١: الأصل المشترك، قبل ما أي حد فيكم يغيّر.`,
            R`إنت غيّرت إيه عن الأصل.`,
            R`همّ غيّروا إيه عن الأصل. الفرقين دول هما كل اللي محتاج تعرفه عشان تحل.`,
            R`الـ commits اللي لمست الملفات الواقفة من الناحيتين، ومعاها الرسالة والتغيير.`,
            R`بوّظت الملف وانت بتحل؟ ده بيرجّع العلامات من أول وجديد. بيمسح اللي كتبته في الملف ده.`,
          ],
          try: R`ادمج [[feature/discount]]، واكتب سطر واحد لكل ناحية: «غيّرت إيه عن الأصل». بعدها حل الـ conflict بحيث التغييرين يفضلوا، واتأكد إن عضو بيدفع على ١٠٠ جنيه ١٠٨.٢٥.`,
          sol: R`- main: [[* 100) / 100]] بقت [[* 4) / 4]] (تقريب لربع جنيه).
- الفرع: زوّد باراميتر [[member]]، وخصم ٥٪ قبل الضريبة.

السطر اللي فيه الاتنين:

~~~js src/price.js (النص)
    const off = member ? 0.05 : 0
    return Math.round(sum * (1 - off) * (1 + TAX) * 4) / 4
~~~

~~~bash
node -e "import('./src/price.js').then(m => console.log(m.total([{price: 100, qty: 1}], true)))"
git add src/price.js && git merge --continue
~~~

بيطبع [[108.25]]. لو طلع ١٠٨.٣ أخدت نسختهم كاملة، ولو ١١٤ أخدت نسختك كاملة.`,
          teach: R`## ١. العلامات العادية ناقصة

~~~text git merge feature/discount
Auto-merging src/price.js
CONFLICT (content): Merge conflict in src/price.js
Automatic merge failed; fix conflicts and then commit the result.
~~~

~~~text src/price.js
export function total(items, member) {
    let sum = 0
    for (const i of items) sum += i.price * i.qty
<<<<<<< HEAD
    return Math.round(sum * (1 + TAX) * 4) / 4
=======
    const off = member ? 0.05 : 0
    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
>>>>>>> feature/discount
}
~~~

اقرا اللي فوق واسأل: التقريب لربع جنيه ([[* 4) / 4]]) جديد، ولا هو القديم والفرع التاني هو اللي غيّره لقرشين؟ من هنا **مينفعش تعرف**. لو خمّنت غلط هترجّع تصليح حد لورا.

---

## ٢. [[git ls-files --unmerged]]: النسخ التلاتة

~~~text git ls-files -u
100644 8ba04ac54110b9ee300c0bf7b9b40f0f4514815a 1	src/price.js
100644 92b0d3ebe8627acc70018e843fb9240d19a543c2 2	src/price.js
100644 57292721217980b74b5227bb0745ccd5e6f2bd44 3	src/price.js
~~~

في العادي كل ملف في الـ index ليه نسخة واحدة رقمها صفر. وقت الـ conflict بيبقى ليه لحد تلاتة:

| الرقم | هي إيه | اسمها في الأوامر |
|---|---|---|
| [[:1:file]] | الأصل المشترك (merge base) | [[--base]] |
| [[:2:file]] | نسختك: الفرع اللي واقف عليه | [[--ours]] |
| [[:3:file]] | نسختهم: الفرع اللي بيدخل | [[--theirs]] |

[[git ls-files --stage]] أو [[-s]] بيعرض **كل** الملفات بأرقامها، والسليم منها قدامه صفر:

~~~text git ls-files -s src
100644 7d39fad596b5972098465493560a7fab0dd3c608 0	src/coupon.js
100644 f5f1334c168722e3235ea7e705423d5dff0589d3 0	src/member.js
100644 8ba04ac54110b9ee300c0bf7b9b40f0f4514815a 1	src/price.js
100644 92b0d3ebe8627acc70018e843fb9240d19a543c2 2	src/price.js
100644 57292721217980b74b5227bb0745ccd5e6f2bd44 3	src/price.js
100644 8009fb22462849ed20c0c616c775b10649b3fb3b 0	src/search.js
~~~

والمحتوى بـ [[git show]]، زي أي ملف في أي commit:

~~~text git show :1:src/price.js
const TAX = 0.14

export function total(items) {
    let sum = 0
    for (const i of items) sum += i.price * i.qty
    return Math.round(sum * (1 + TAX) * 100) / 100
}
~~~

الأصل كان بيقرّب لقرشين. يبقى main هي اللي غيّرت التقريب، والفرع سابه زي ما هو.

---

## ٣. «كل واحد غيّر إيه؟» بفرقين

~~~text git diff :1:src/price.js :2:src/price.js   (إنت)
@@ -3,5 +3,5 @@ const TAX = 0.14
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
-    return Math.round(sum * (1 + TAX) * 100) / 100
+    return Math.round(sum * (1 + TAX) * 4) / 4
 }
~~~

~~~text git diff :1:src/price.js :3:src/price.js   (همّ)
@@ -1,7 +1,8 @@
 const TAX = 0.14
 
-export function total(items) {
+export function total(items, member) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
-    return Math.round(sum * (1 + TAX) * 100) / 100
+    const off = member ? 0.05 : 0
+    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
 }
~~~

دلوقتي الحل واضح ومن غير تخمين: خد كود الفرع التاني، وحط فيه [[* 4) / 4]].

> **الطريقة اللي تنفع في أي conflict:** ابدأ من نسخة الناحية اللي غيّرت **أكتر**، وطبّق عليها التغيير الصغير بتاع الناحية التانية. أسهل بكتير من إنك تركّب الاتنين من الصفر.

---

## ٤. [[merge.conflictStyle]]: خلّي الأصل يبان لوحده

~~~bash
git config --global merge.conflictStyle zdiff3
~~~

نفس الـ merge بعدها:

~~~text src/price.js
<<<<<<< HEAD
    return Math.round(sum * (1 + TAX) * 4) / 4
||||||| 32ae554
    return Math.round(sum * (1 + TAX) * 100) / 100
=======
    const off = member ? 0.05 : 0
    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
>>>>>>> feature/discount
~~~

ظهر قسم رابع بين [[|||||||]] و [[=======]]: **الأصل**، وجنبه الـ commit بتاعه.

| القيمة | بتعرض |
|---|---|
| [[merge.conflictStyle merge]] | الناحيتين بس. ده العادي |
| [[merge.conflictStyle diff3]] | الناحيتين والأصل، والحتة كلها زي ما هي |
| [[merge.conflictStyle zdiff3]] | زي diff3، بس السطور المتشابهة في أول وآخر الحتة بتطلع برة العلامات |

الفرق بين الأخيرتين يبان لما الناحيتين يكتبوا نفس الكلام تقريبًا. الأصل كان سطر واحد [[const A = 1]]، والاتنين كتبوا قايمة روابط:

~~~text diff3
<<<<<<< ours
const links = [
  'home',
  'search',
  'cart',
]
||||||| base
const A = 1
=======
const links = [
  'home',
  'offers',
  'cart',
]
>>>>>>> theirs
~~~

~~~text zdiff3
const links = [
  'home',
<<<<<<< ours
  'search',
||||||| base
const A = 1
=======
  'offers',
>>>>>>> theirs
  'cart',
]
~~~

نفس المعلومة، والاختلاف الحقيقي سطر واحد: [[search]] ولا [[offers]]. [[zdiff3]] موجودة من Git 2.35.

---

## ٥. [[git checkout --conflict]]: ابدأ الملف من الأول

بتحل الـ conflict ولخبطت الدنيا، ومش عايز تلغي الـ merge كله؟

| الأمر | بيعمل |
|---|---|
| [[git checkout -m src/price.js]] | يرجّع العلامات من جديد، بالشكل اللي في الـ config |
| [[git checkout --conflict=zdiff3 src/price.js]] | نفسه، وبتختار الشكل للمرة دي بس |
| [[git restore --conflict=zdiff3 src/price.js]] | نفس الحاجة بالأمر الأحدث |
| [[git checkout --ours src/price.js]] | يحط نسختك **كاملة** مكان الملف |
| [[git checkout --theirs src/price.js]] | يحط نسختهم **كاملة** مكان الملف |

الأولى بتشتغل حتى بعد [[git add]]، طول ما الـ merge لسه مخلصش:

~~~text git add src/price.js وبعدها git checkout -m src/price.js
Recreated 1 merge conflict
~~~

~~~text git status -s
A  src/member.js
UU src/price.js
~~~

العلامات الجديدة مكتوب عليها [[ours]] و [[base]] و [[theirs]] بدل أسامي الفروع. المعنى واحد.

> **فخ [[--ours]] و [[--theirs]]:** بياخدوا **الملف كله**، مش الحتة الواقفة بس. لو الفرع التاني صلّح حاجة تانية في نفس الملف واندمجت لوحدها، هتختفي معاه. (في التمرين التالت هتشوفها بعينك.)

---

## ٦. [[git log --merge]]: مين عمل كده وليه

~~~text git log --oneline --left-right --merge
< 32ac552 fix: round total to quarter pounds
> aca8166 feat: 5% off for members
~~~

من كل الـ commits في الناحيتين، دول بس اللي لمسوا **الملفات الواقفة**. [[<]] بتاعتك و [[>]] بتاعتهم. زوّد [[-p]] تشوف التغيير، أو شيل [[--oneline]] تقرا الرسالة كلها. ولو مش فاهم ليه، دلوقتي عندك اسم تسأله.

قارنها بكل اللي في الناحيتين:

~~~text git log --oneline --left-right HEAD...MERGE_HEAD
< d3c0c88 refactor: rename applyCoupon to withCoupon
< 32ac552 fix: round total to quarter pounds
> 7788cc4 feat: member check
> aca8166 feat: 5% off for members
~~~

أربعة، واتنين منهم مالهمش علاقة بالمشكلة. وبرّه الـ merge الأمر بيقول خطأ:

~~~text git log --oneline --merge   (Git 2.56)
fatal: --merge requires one of the pseudorefs MERGE_HEAD, CHERRY_PICK_HEAD, REVERT_HEAD or REBASE_HEAD
~~~

في Git 2.43 النص [[fatal: --merge without MERGE_HEAD?]]، ومبيشتغلش غير مع merge. الجديد بيشتغل مع cherry-pick و revert و rebase كمان.

---

## ٧. [[git diff]] في نص الـ merge: علامتين بدل واحدة

~~~text git diff   (بعد ما حلّيت، وقبل add)
diff --cc src/price.js
index 92b0d3e,5729272..0000000
--- a/src/price.js
+++ b/src/price.js
@@@ -1,7 -1,8 +1,8 @@@
  const TAX = 0.14
  
- export function total(items) {
+ export function total(items, member) {
      let sum = 0
      for (const i of items) sum += i.price * i.qty
-     return Math.round(sum * (1 + TAX) * 4) / 4
+     const off = member ? 0.05 : 0
 -    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
++    return Math.round(sum * (1 - off) * (1 + TAX) * 4) / 4
  }
~~~

اسمه combined diff، وليه عمودين: الأول مقارنة ببتاعتك، والتاني ببتاعتهم.

| العمودين | معناهم |
|---|---|
| [[+]] وبعدها مسافة، أو مسافة وبعدها [[+]] | السطر جه من ناحية واحدة، والتانية مكنش عندها |
| [[++]] | سطر **مش موجود في أي ناحية**: إنت اللي كتبته |
| [[- ]] أو [[ -]] | سطر كان عند ناحية واحدة ومدخلش |
| [[--]] | سطر كان عند الاتنين وإنت مسحته |

السطر المهم هنا هو اللي قدامه [[++]]: ده قرارك إنت، وده اللي المراجع لازم يقراه. وعشان تقارن بناحية واحدة بس:

| الأمر | بيقارن اللي في الملف دلوقتي بـ |
|---|---|
| [[git diff --base src/price.js]] | الأصل: كل اللي هيتغيّر عن زمان |
| [[git diff --ours src/price.js]] | نسختك: إيه اللي الـ merge هيدخّله عليك |
| [[git diff --theirs src/price.js]] | نسختهم: إيه اللي هيتغيّر في شغلهم |
| [[git diff AUTO_MERGE]] | الملف بعلاماته زي ما git سابه: إنت عملت إيه من ساعتها |

---

## ٨. على PowerShell

[[git show :1:src/price.js]] شغال زي ما هو. بس حفظه في ملف بـ [[>]] مختلف: PowerShell 5.1 بيكتبه UTF-16، فأول بايتات الملف بتبقى [[255,254]] وأدوات كتير مش هتقراه. في PowerShell 7 بيتكتب سليم. الأسهل على 5.1: اكتب السطر ده من Git Bash.

## الخلاصة

1. [[merge.conflictStyle zdiff3]] من دلوقتي.
2. وقف؟ [[git log --merge -p]]: مين غيّر إيه وليه.
3. [[git diff :1:f :2:f]] و [[git diff :1:f :3:f]] لو لسه مش واضح.
4. ابدأ من الناحية الكبيرة، وحط عليها الصغيرة.
5. لخبطت؟ [[git checkout -m f]]. وقبل [[add]]: دوّر على [[++]] في [[git diff]].`,
          deep: {
            why: R`أغلب الحلول الغلط سببها إن الواحد بيختار بين نسختين وهو مش عارف أنهي فيهم الجديد. من غير الأصل إنت بتخمّن. بالأصل السؤال بيتحول من «أختار مين؟» لـ «كل واحد كان عايز إيه؟»، وغالبًا الإجابة: الاتنين يدخلوا.`,
            how: R`الـ index فيه لكل ملف: المسار، والهاش، ورقم stage. صفر يعني سليم. لما الـ merge يلاقي تلات نسخ مختلفة ومش عارف يدمجهم، بيمسح رقم صفر ويكتب ١ و ٢ و ٣، ويكتب في الملف نفسه نسخة فيها علامات. [[git add]] بيعمل العكس: يمسح التلاتة ويكتب صفر، وده معنى «اتحل» عند git، من غير ما يبص في المحتوى. وبيحتفظ بالتلاتة القدام في ركن في الـ index، فـ [[git checkout -m]] بيقدر يرجّعهم بعد الـ [[add]]. و [[AUTO_MERGE]] اسم لشجرة الملفات بعلاماتها زي ما اتكتبت أول مرة.`,
            when: R`[[zdiff3]] على طول. و [[log --merge]] أول خطوة في أي conflict مش بتاعك. والنسخ التلاتة لما الحتة كبيرة أو الملف generated. و [[checkout -m]] لما تمسح علامة غلط أو تقبل الناحية الغلط في المحرر.`,
            mistakes: R`تعمل [[git checkout --ours]] على ملف فيه تغييرات تانية اندمجت كويس فتضيع. وتفتكر إن [[ours]] دايمًا شغلك: في الـ rebase معكوسة (درس «ours و theirs في rebase»). وتعمل [[git add .]] والعلامات لسه جوه: git مبيفتحش الملف، وهيقبله. وتعيد الحل من الأول بـ [[merge --abort]] وهو ملف واحد بس اللي لخبط.`,
          },
          ref: [
            { t: "Pro Git: Advanced Merging", url: "https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging" },
            { t: "git docs: git-merge (How to resolve conflicts)", url: "https://git-scm.com/docs/git-merge#_how_to_resolve_conflicts" },
            { t: "git docs: git-checkout --conflict", url: "https://git-scm.com/docs/git-checkout#Documentation/git-checkout.txt---conflictstyle" },
            { t: "git docs: git-ls-files", url: "https://git-scm.com/docs/git-ls-files" },
          ],
          pre: ["git/الـ conflicts", { to: "git/git merge --no-commit و -m و --squash", why: R`فيه [[clash.sh]] اللي بيعمل الفروع` }],
          practice: [
            { lvl: 'سريع', t: R`في نص merge، اكتب الأمر: (١) الملف قبل ما أي حد يغيّره. (٢) أسامي الملفات الواقفة بس، سطر لكل ملف. (٣) مين لمس الملفات الواقفة من فرعهم هم بس. (٤) رجّع العلامات لملف واحد بعد ما حلّيته غلط. (٥) اتأكد إن مفيش علامة منسية.`, done: R`خمس أوامر من غير [[merge --abort]].`, sol: R`~~~bash
git show :1:src/price.js
git diff --name-only --diff-filter=U
git log --oneline --merge HEAD..MERGE_HEAD
git checkout -m src/price.js
git diff --check
~~~

في التاني: [[git ls-files -u]] بيطبع كل ملف لحد تلات مرات، فمينفعش للعدّ. والخامس لازم **قبل** [[git add]]؛ بعدها [[git diff --check --cached]].` },
            { lvl: 'تطبيق', t: R`اقرا ده من غير ما تفتح المشروع، وقول main عملت إيه، والفرع عمل إيه، والسطر النهائي:
~~~text
<<<<<<< HEAD
  timeout: 30,
||||||| 4c1a9e2
  timeout: 10,
=======
  timeout: 10, retries: 3,
>>>>>>> feature/retry
~~~`, done: R`السطر النهائي فيه التغييرين.`, sol: R`- الأصل [[timeout: 10]].
- main رفعته لـ ٣٠.
- الفرع ملمسش الـ timeout، وزوّد [[retries: 3]].

~~~js السطر النهائي
  timeout: 30, retries: 3,
~~~

**من غير قسم الأصل** كنت هتشوف ٣٠ في ناحية و ١٠ في التانية، وممكن تفتكر إن الفرع **قلّلها** لـ ١٠ عن قصد عشان بقى فيه إعادة محاولة. الأصل بيقول إنه ملمسهاش.

**سؤال لصاحب الفرع قبل ما تكمّل:** ٣ محاولات × ٣٠ ثانية = دقيقة ونص انتظار. التغييرين سليمين لوحدهم، ومع بعض محتاجين قرار. git مش هيقولك ده.` },
            { lvl: 'تطبيق', t: R`الفخ بعينك: ملف [[src/nav.js]] فيه قايمة روابط و [[footer = 'old']]. الفرع غيّر الرابط **و** خلّى الـ footer [[new]]، و main غيّرت الرابط بس. اعمل الموقف، وقول [[git checkout --ours src/nav.js]] هيعمل إيه في الـ footer. وبعدين هات طريقة تاخد ناحيتك في الحتة الواقفة **بس**.`, done: R`في المحاولة الأولى الـ footer رجع [[old]]، وفي التانية [[new]].`, sol: R`~~~bash
git switch main
printf "const links = [\n  'home',\n]\n\nexport const footer = 'old'\n" > src/nav.js
git add . && git commit -m "chore: nav"
git switch -c feature/menu
printf "const links = [\n  'offers',\n]\n\nexport const footer = 'new'\n" > src/nav.js
git commit -am "feat: offers, new footer"
git switch main
printf "const links = [\n  'search',\n]\n\nexport const footer = 'old'\n" > src/nav.js
git commit -am "feat: search" && git merge feature/menu
~~~

~~~text git checkout --ours src/nav.js; cat src/nav.js
Updated 1 path from the index
const links = [
  'search',
]

export const footer = 'old'
~~~

الـ footer كان مندمج لوحده ومن غير أي مشكلة، ورجع [[old]]. شغل حد ضاع والـ conflict «اتحل».

الصح: [[git merge-file --ours]] على النسخ التلاتة، بياخد ناحيتك في المكان الواقف بس:

~~~text git merge-file --ours --object-id -p :2:src/nav.js :1:src/nav.js :3:src/nav.js
const links = [
  'search',
]

export const footer = 'new'
~~~

لو الناتج عاجبك: زوّد [[> src/nav.js]] وبعدين [[git add]]. و [[--object-id]] محتاجة Git 2.43 أو أحدث. على أقدم: طلّع التلاتة ملفات بـ [[git show :N:]] واديهم للأمر من غيرها. وزرار Accept Current في VS Code بيشتغل على الحتة برضه، مش على الملف.` },
            { lvl: 'تطبيق', t: R`حلّيت [[src/price.js]] بـ Accept Both من غير ما تبص، وعملت [[git add]]. الملف فيه سطرين [[return]] ورا بعض. من غير ما تلغي الـ merge: رجّع الملف لأوله، وحلّه صح، وأثبت بـ [[git diff]] قبل الـ [[add]] إن السطر الجديد كتبته إنت.`, done: R`في [[git diff]] سطر واحد قدامه [[++]]، والناتج ١٠٨.٢٥.`, sol: R`~~~bash
git checkout -m src/price.js          # Recreated 1 merge conflict
# عدّل الملف: سيب كود الفرع، وخلّي التقريب * 4) / 4
git diff
node -e "import('./src/price.js').then(m => console.log(m.total([{price: 100, qty: 1}], true)))"
git add src/price.js && git merge --continue
~~~

~~~text آخر ٤ سطور في git diff
+     const off = member ? 0.05 : 0
 -    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
++    return Math.round(sum * (1 - off) * (1 + TAX) * 4) / 4
  }
~~~

[[++]] يعني «مش موجود لا عندك ولا عندهم»، وده السطر المدموج. سطرين [[return]] ورا بعض عمرهم ما هيطلّعوا [[++]]، لأن كل واحد فيهم جاي من ناحية، وعشان كده Accept Both بيخدع: شكله متراجع.` },
            { lvl: 'تحدي', t: R`سكربت [[stages.sh <file>]]: يطلّع النسخ التلاتة لملف فيه conflict كملفات جوه [[.git/stages]]، عشان تفتحهم في أي برنامج مقارنة. لو ناحية مفيهاش الملف (اتمسح) يقول كده، ولو الملف مفيهوش conflict يرجّع ١.`, done: R`طلع تلات ملفات بأساميهم، و [[git status]] مفيهوش أي ملف زيادة.`, sol: R`~~~bash stages.sh
#!/usr/bin/env bash
# stages.sh <file>: يطلّع النسخ التلاتة ملفات جنب بعض في .git/stages عشان تفتحهم في أي برنامج
f=$1; out=$(git rev-parse --absolute-git-dir)/stages; mkdir -p "$out"
git ls-files -u -- "$f" | grep -q . || { echo "$f مفيهوش conflict" >&2; exit 1; }
i=0
for name in base ours theirs; do
  i=$((i + 1)); to="$out/$name-$__{f##*/}"; rm -f "$to"
  if git cat-file -e ":$i:$f" 2>/dev/null; then git show ":$i:$f" > "$to"; echo "$name: $(grep -c '' "$to") سطر"
  else echo "$name: مش موجود في الناحية دي"; fi
done
~~~

~~~text bash stages.sh src/price.js ثم ls .git/stages
base: 7 سطر
ours: 7 سطر
theirs: 8 سطر
base-price.js
ours-price.js
theirs-price.js
~~~

~~~text bash stages.sh src/coupon.js   (رقم الخروج 1)
src/coupon.js مفيهوش conflict
~~~

- **[[git cat-file -e]]:** بيسأل «موجود؟» برقم الخروج بس. في modify/delete واحدة من التلاتة ناقصة، ومن غير السؤال ده هتلاقي ملف فاضي وتفتكره نسخة فاضية.
- **[[git rev-parse --absolute-git-dir]] مش [[.git]]:** جوه worktree أو submodule، [[.git]] ملف مش فولدر.
- **الامتداد فضل زي ما هو** ([[base-price.js]])، فالمحرر هيلوّن الكود.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'a\nx = 1\nb\n' > f; git add .; git commit -qm base
git switch -q -c feat; printf 'a\nx = 1, y = 3\nb\n' > f; git commit -qam "feat: y"; echo 1 > other; git add .; git commit -qm other
git switch -q main; printf 'a\nx = 2\nb\n' > f; git commit -qam "fix: x"
git merge feat > /dev/null; git ls-files -u | cut -d' ' -f3 | cut -c1 | tr '\n' ' '; echo
echo "base: $(git show :1:f | sed -n 2p)"; echo "theirs: $(git show :3:f | sed -n 2p)"
git log --left-right --merge --format='%m %s'
git checkout -q --conflict=zdiff3 f; grep -c '^|||||||' f
printf 'a\nx = 2, y = 3\nb\n' > f; git diff | grep '^++x'
git add f; git ls-files -u | wc -l | tr -d ' '; git checkout -q -m f; git status -s f
git checkout -q --ours f; sed -n 2p f
git merge --abort; git log --merge > /dev/null 2>&1; echo "outside=$?"`, expect: [R`1 2 3`, R`base: x = 1`, R`theirs: x = 1, y = 3`, R`< fix: x`, R`> feat: y`, R`++x = 2, y = 3`, R`UU f`, R`outside=128`] },
          ],
        },

        {
          cmd: "git merge -X و -s",
          title: "الاستراتيجيات: [[-X ours]] حاجة و [[-s ours]] حاجة تانية خالص",
          learn: R`تقول لـ git يتصرف إزاي لما يتلخبط: يفضّل ناحية في الحتة الواقفة بس، أو يتجاهل المسافات، أو يمشي ورا ملف اتغيّر اسمه كتير، أو يسجّل إن الفرع اندمج من غير ما ياخد منه حاجة.`,
          out: R`merge بـ [[-X ours]] نجح من غير سؤال، وعضو دفع ١١٤ بدل ١٠٨.٢٥: الميزة اختفت والأمر رجّع صفر. وهتعرف تستخدمها فين من غير ما ده يحصل.`,
          desc: R`الـ merge فيه طبقتين. **الاستراتيجية** ([[-s]]) هي الطريقة كلها، والعادية اسمها [[ort]] ومش محتاج تكتبها. و**خيارات الاستراتيجية** ([[-X]]) ظبط صغير جواها: مين يكسب في الحتة الواقفة، وتتحسب المسافات ولا لأ.

الخطر كله في كلمة [[ours]]: مع [[-X]] معناها «لو وقفت في حتة خد بتاعتي»، ومع [[-s]] معناها «**ارمي شغلهم كله** وسجّل إنه اندمج».`,
          example: R`git merge -X theirs origin/main
git merge -X ignore-space-change feature/format
git merge -X find-renames=30% refactor
git merge -X renormalize old-windows-branch
git merge -s ours release/1~1
git merge feature/gift feature/report`,
          lines: [
            R`ادمج عادي، ولو حتة وقفت خد نسختهم هم في الحتة دي بس.`,
            R`سطر الفرق فيه مسافات بس؟ خد الناحية اللي غيّرت كلام فعلًا، ومتقفش.`,
            R`اعتبر الملفين «نفس الملف باسم جديد» لو متشابهين ٣٠٪، بدل ٥٠٪.`,
            R`وحّد نهايات السطور في النسخ التلاتة قبل المقارنة. للفرع اللي اتعمل قبل [[.gitattributes]].`,
            R`سجّل إن الـ commit ده اندمج، ومتاخدش منه ولا سطر.`,
            R`فرعين في merge واحد (octopus). بيرفض لو فيه أي conflict محتاج إيدك.`,
          ],
          try: R`على المعمل: [[git merge -X ours --no-edit feature/discount]]. الأمر هينجح. شغّل حساب عضو على ١٠٠ جنيه، وافتح [[src/price.js]]، وقول إيه اللي بقى غريب في سطر تعريف الدالة.`,
          sol: R`~~~bash
git merge -X ours --no-edit feature/discount
node -e "import('./src/price.js').then(m => console.log(m.total([{price: 100, qty: 1}], true)))"
git reset --hard ORIG_HEAD
~~~

بيطبع [[114]] بدل [[108.25]]. والدالة بقت [[total(items, member)]] بس [[member]] **مش مستخدم في أي سطر**: تعريف الدالة اندمج من عندهم لأنه موقفش، وسطر الحساب اتاخد من عندك لأنه وقف. نص ميزة.`,
          teach: R`## ١. [[git merge --strategy-option]] أو [[-X]]: ناحية تكسب في الحتة الواقفة

نفس الـ conflict بتاع [[src/price.js]]، بس من غير ما يقف:

~~~text git merge -X ours --no-edit feature/discount
Auto-merging src/price.js
Merge made by the 'ort' strategy.
 src/member.js | 1 +
 src/price.js  | 2 +-
 2 files changed, 2 insertions(+), 1 deletion(-)
 create mode 100644 src/member.js
~~~

مفيش كلمة CONFLICT. بص على الملف:

~~~text src/price.js
const TAX = 0.14

export function total(items, member) {
    let sum = 0
    for (const i of items) sum += i.price * i.qty
    return Math.round(sum * (1 + TAX) * 4) / 4
}
~~~

الباراميتر [[member]] موجود، وسطر الخصم مش موجود. واللي هيجرّب هيلاقي:

~~~text حساب عضو على 100 جنيه
114
~~~

١١٤ يعني من غير خصم. مفيش خطأ، ومفيش تحذير، والميزة متسجلة في التاريخ إنها دخلت. [[-X theirs]] بيعمل العكس: الخصم يدخل، وتقريب ربع جنيه يضيع.

| الأمر | الحتة الواقفة | باقي تغييراتهم |
|---|---|---|
| [[git merge -X ours]] | بتاعتك | بتدخل عادي |
| [[git merge -X theirs]] | بتاعتهم | بتدخل عادي |
| [[git merge -s ours]] | بتاعتك | **مبتدخلش خالص** |

**إمتى [[-X]] آمنة؟** لما تكون عارف مقدمًا إن الناحية التانية في الملفات دي ملهاش قيمة: فرع إصدار بيتحدّث من main، وكل اختلافه رقم نسخة. ولما تستخدمها على كود، شوف اللي ضاع بعدها فورًا: [[git show --remerge-diff]].

> [[-X ours]] مبتحلّش غير الـ conflict اللي جوه المحتوى. ملف اتمسح هنا واتعدّل هناك لسه هيقف (الدرس الجاي).

---

## ٢. [[-X]] للمسافات والأسامي

فرع عمل format للملف كله (مسافتين بدل أربعة)، وفرعك غيّر كلام في سطرين:

~~~text git merge --no-edit tabs
Auto-merging src/price.js
CONFLICT (content): Merge conflict in src/price.js
Automatic merge failed; fix conflicts and then commit the result.
~~~

~~~text git merge --no-edit -X ignore-space-change tabs
Auto-merging src/price.js
Merge made by the 'ort' strategy.
~~~

| الخيار | بيعمل |
|---|---|
| [[-X ignore-space-change]] | فرق في **عدد** المسافات مش تغيير. لو ناحية غيّرت مسافات والتانية غيّرت كلام، الكلام يكسب |
| [[-X ignore-all-space]] | أي مسافة زادت أو نقصت مش تغيير |
| [[-X ignore-space-at-eol]] | المسافات اللي في آخر السطر بس |
| [[-X ignore-cr-at-eol]] | فرق [[CRLF]] و [[LF]] بس |
| [[-X renormalize]] | يطبّق قواعد [[.gitattributes]] على النسخ التلاتة الأول |
| [[-X find-renames=30%]] | يدوّر على ملف اتغيّر اسمه حتى لو محتواه اتغيّر كتير |
| [[-X no-renames]] | متدوّرش على تغيير أسامي خالص |
| [[-X diff-algorithm=patience]] | طريقة مقارنة غير العادية ([[histogram]]). جرّبها لما الحتة الواقفة تبقى سطور متلخبطة مالهاش علاقة ببعض |

> في Python و YAML المسافة معنى. بعد [[ignore-space-change]] شغّل الملف قبل ما تكمّل.

### [[merge.renormalize]]: main نضّفت نهايات السطور

main زوّدت [[*.txt text eol=lf]]، وفرع قديم لسه ملفاته [[CRLF]]. من غير مساعدة **كل** سطر مختلف عن كل سطر، والملف كله conflict. مع [[-X renormalize]]:

~~~text git merge --no-edit -X renormalize old; cat notes.txt
Auto-merging notes.txt
Merge made by the 'ort' strategy.
 notes.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
one 1
two
three
four
five
six 6
~~~

تعديل كل ناحية دخل في مكانه. ولو عندك فروع قديمة كتير: [[git config merge.renormalize true]].

### ملف اتنقل واتعدّل كتير

git مبيسجّلش إن ملف اتغيّر اسمه. بيستنتج: ملف اختفى وملف ظهر ومتشابهين ٥٠٪ أو أكتر. [[coupon.js]] بقى [[codes.js]] واتكتب من جديد تقريبًا:

~~~text git merge mv
CONFLICT (modify/delete): src/coupon.js deleted in mv and modified in HEAD.  Version HEAD of src/coupon.js left in tree.
Automatic merge failed; fix conflicts and then commit the result.
~~~

فاكر إنك عدّلت ملف هم مسحوه. شوف نسبة التشابه الحقيقية، ونزّل الحد:

~~~text git diff -M01% --summary main mv
 rename src/{coupon.js => codes.js} (31%)
~~~

~~~text git merge -X find-renames=30% mv
Auto-merging src/codes.js
CONFLICT (content): Merge conflict in src/codes.js
Automatic merge failed; fix conflicts and then commit the result.
~~~

لسه conflict، بس conflict **صح**: في الملف الجديد، والناحيتين جنب بعض.

---

## ٣. [[git merge --strategy]] أو [[-s]]: الطريقة كلها

| الاستراتيجية | بتعمل إيه | تكتبها بإيدك؟ |
|---|---|---|
| [[ort]] | فرعين، وبتتابع تغيير الأسامي. العادية | لأ |
| [[recursive]] | الاسم القديم. في Git الجديد بيشغّل [[ort]] نفسها | لأ، هتشوفها في شرح قديم |
| [[octopus]] | أكتر من فرعين سوا | لأ، بتيجي لوحدها |
| [[ours]] | تسجّل الدمج وترمي محتواهم | أيوه، وإنت عارف ليه |
| [[subtree]] | زي ort، بس مشروع جوه فولدر في مشروع | نادر (درس «git read-tree --prefix») |
| [[resolve]] | أبسط وأقدم، ومن غير تتبّع أسامي | لو ort طلّعت نتيجة غريبة وعايز تقارن |

### [[-s ours]]

~~~text git merge -s ours --no-edit feature/discount ثم git merge feature/discount
Merge made by the 'ours' strategy.
Already up to date.
~~~

الملفات متغيّرش فيها حرف، و git بقى مقتنع إن الفرع جوه. أي merge جاي للفرع ده هيقول [[Already up to date]].

استخدامها الحقيقي: تصليح اتعمل على فرع الإصدار القديم **ليه هو بس** (ضريبة ١٥٪ للنسخة القديمة)، ومش عايزه في main، بس عايز اللي بعده:

~~~bash
git merge -s ours --no-edit release/1~1     # ده سجّله ومتاخدوش
git merge --no-edit release/1               # واللي بعده هاته عادي
~~~

~~~text head -1 src/price.js; tail -1 src/search.js
const TAX = 0.14
// fixed
~~~

الضريبة فضلت ١٤٪، وتصليح البحث وصل.

### مفيش [[-s theirs]]

~~~text git merge -s theirs feature/discount
Could not find merge strategy 'theirs'.
Available strategies are: octopus ours recursive resolve subtree.
~~~

بالقصد: «ارمي شغلي كله» غالبًا معناها إنك محتاج [[reset]] مش merge. لو فعلًا محتاجها (فرع جديد بيحل محل القديم والتاريخ لازم يفضل)، التمرين الأخير بيعملها بأمرين.

---

## ٤. octopus: كذا فرع سوا

~~~text git merge --no-edit feature/gift feature/report
Trying simple merge with feature/gift
Trying simple merge with feature/report
Merge made by the 'octopus' strategy.
~~~

~~~text git log -1 --format='%h %s%nparents: %p'
0ff45fc Merge branches 'feature/gift' and 'feature/report'
parents: d3c0c88 5d117a1 110e33e
~~~

تلات أبهات. ولو واحد فيهم بيخبط:

~~~text git merge --no-edit feature/gift feature/discount
Trying simple merge with feature/gift
Trying simple merge with feature/discount
Simple merge did not work, trying automatic merge.
Auto-merging src/price.js
ERROR: content conflict in src/price.js
fatal: merge program failed
Automatic merge failed; fix conflicts and then commit the result.
~~~

إلغيه بـ [[git merge --abort]] وادمجهم واحد واحد. octopus معمول لفروع صغيرة مالهاش علاقة ببعض، زي تحديثات المكتبات.

---

## ٥. عايز تشوف git بيعمل إيه؟

[[GIT_MERGE_VERBOSITY]] من ٠ لـ ٥ (العادي ٢)، وبيكسب على [[merge.verbosity]] في الـ config:

~~~text GIT_MERGE_VERBOSITY=0 git merge feature/discount   (Git 2.56)
Automatic merge failed; fix conflicts and then commit the result.
~~~

صفر شال سطور [[Auto-merging]] و [[CONFLICT]] من الناتج، ومفيد لسكربت بيطبع رسالته هو. (Git 2.43 بيفضل يطبع سطر الـ CONFLICT.)

## الخلاصة

- [[-X ours]]: الحتة الواقفة بس. [[-s ours]]: كل حاجة.
- بعد أي [[-X ours]] أو [[-X theirs]] على كود: [[git show --remerge-diff]] وشغّل الاختبارات.
- conflict في ملف كامل؟ اسأل: مسافات ([[ignore-space-change]])؟ نهايات سطور ([[renormalize]])؟ اسم اتغيّر ([[find-renames]])؟`,
          deep: {
            why: R`نص الـ conflicts الكبيرة مش خلاف حقيقي: formatter عدّى، أو نهايات سطور اتوحّدت، أو ملف اتنقل. خيار واحد بيشيلهم ويسيبلك الخلاف اللي بجد. وفي المقابل، نفس الخيارات دي لو اتكتبت عشان «الـ conflict يسكت» بتمسح شغل حد من غير ما يعرف.`,
            how: R`[[ort]] بتجيب الأصل المشترك، وتشوف الملفات اللي اتغيّر اسمها في كل ناحية، وبعدين تدمج كل ملف سطر بسطر. [[-X ours]] بيوصل لآخر خطوة بس: لما حتة تطلع مختلفة في الناحيتين، بدل ما يكتب علامات بيكتب ناحية. عشان كده السطور اللي موقفتش بتدخل من الناحيتين، وتطلع نص ميزة. أما [[-s ours]] فمبتوصلش للملفات أصلًا: بتاخد شجرة ملفاتك زي ما هي، وتعمل commit بأبّين. وكل merge بعدها بيحسب الأصل المشترك من الـ commit ده، فشايف شغلهم قديم ومندمج.`,
            when: R`[[ignore-space-change]] و [[renormalize]] بعد أي توحيد format. و [[-X theirs]] لملفات متولّدة هتتبني تاني. و [[-s ours]] للـ backport، ولإقفال فرع اتعمل شغله بطريقة تانية مع الاحتفاظ بتاريخه. و octopus في سكربتات بتجمع فروع تحديثات.`,
            mistakes: R`تكتب [[-s ours]] وقصدك [[-X ours]]: الفرع كله اترمى، و git هيرفض يدمجه تاني. وتستخدم [[-X theirs]] عشان «تخلص» في ملف كود. وتدوّر على [[-s theirs]]. وتنزّل [[find-renames]] لـ ١٠٪ فيربط ملفين مالهمش علاقة ببعض.`,
          },
          ref: [
            { t: "git docs: Merge strategies", url: "https://git-scm.com/docs/merge-strategies" },
            { t: "Pro Git: Advanced Merging (Other Types of Merges)", url: "https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging#_other_types_of_merges" },
            { t: "git docs: merge.renormalize", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-mergerenormalize" },
          ],
          pre: [{ to: "git/git show :1: و zdiff3 و log --merge", why: R`يعني إيه ours و theirs والأصل` }, { to: "git/الـ diff بيقول الملف كله اتغيّر", why: R`قصة CRLF و [[.gitattributes]]` }],
          practice: [
            { lvl: 'سريع', t: R`أنهي خيار؟ (١) الفرع عمل Prettier للملف كله وإنت عدّلت سطرين. (٢) فرع إصدار، وكل الـ conflicts في رقم النسخة، وعايز رقم main. إنت واقف على فرع الإصدار وبتدمج main. (٣) فرع تجربة فشل، وعايزه يبان مدموج ومن غير كوده. (٤) الفرع من قبل ما تحطوا [[.gitattributes]]، والملف كله conflict. (٥) تلات فروع Dependabot كل واحد في ملف لوحده.`, done: R`خمس إجابات، ومفرّق بين [[-X]] و [[-s]] في التانية والتالتة.`, sol: R`1. [[git merge -X ignore-space-change feature/format]]. وفي Python: لأ، حلّه بإيدك.
2. [[git merge -X theirs main]]. انت على الإصدار، فـ main هي [[theirs]].
3. [[git merge -s ours experiment]].
4. [[git merge -X renormalize old]].
5. [[git merge deps/a deps/b deps/c]]: octopus لوحده من غير [[-s]].

الغلط الشائع في التانية: تكتب [[-X ours]] عشان «رقمنا». [[ours]] هو الفرع اللي **واقف عليه**، مش اللي بتحبه.` },
            { lvl: 'تطبيق', t: R`زميلك دمج بـ [[-X ours]] من أسبوع، والدعم بيقول خصم الأعضاء مش شغال. من غير ما تقرا الكود كله: أثبت إن الـ merge هو السبب، وورّي السطور اللي اترمت، ورجّعها.`, done: R`أمر واحد ورّى السطور المرمية، وبعد التصليح العضو بيدفع ١٠٨.٢٥.`, sol: R`~~~bash
git merge -X ours --no-edit feature/discount          # الموقف
git log --merges --oneline -3                         # أنهي merge
git show --remerge-diff HEAD -- src/price.js          # إيه اللي اتحل وإزاي
~~~

[[--remerge-diff]] بيعيد الدمج من غير [[-X]]، فبتشوف قسم [[=======]] الأحمر وفيه سطرين الخصم: دول اللي اترموا.

التصليح commit جديد عادي، مش merge تاني (git هيقول [[Already up to date]]):

~~~js src/price.js (النص)
    const off = member ? 0.05 : 0
    return Math.round(sum * (1 - off) * (1 + TAX) * 4) / 4
~~~

~~~bash
git commit -am "fix: restore member discount lost in merge"
~~~

**تمنعها إزاي؟** اختبار واحد لخصم الأعضاء كان هيوقف الـ merge. الميزة اللي مالهاش اختبار بتضيع في سكوت.` },
            { lvl: 'تطبيق', t: R`اعمل فرع [[tabs]] من main غيّر فيه المسافات في [[src/price.js]] من ٤ لـ ٢، وفرع [[vat]] من main غيّر فيه [[let sum = 0]] لـ [[let sum = 0.0]]. ادمج الأول في التاني مرة عادي ومرة بـ [[-X ignore-space-change]]. الناتج بقى فيه كام مسافة في سطر [[let]]؟ وليه؟`, done: R`المرة الأولى وقفت، والتانية عدّت، وعارف المسافات جت من مين.`, sol: R`~~~bash
git switch -c tabs main
sed 's/^    /  /' src/price.js > t && cat t > src/price.js && rm t && git commit -am "style: 2 spaces"
git switch -c vat main
sed 's/let sum = 0/let sum = 0.0/' src/price.js > t && cat t > src/price.js && rm t && git commit -am "fix: 0.0"
git merge --no-edit tabs                              # CONFLICT
git merge --abort
git merge --no-edit -X ignore-space-change tabs       # Merge made
grep 'let sum' src/price.js
~~~

سطر [[let]] فيه **٤** مسافات، والملف كله كمان: ناحيتهم غيّرت مسافات بس، وده اتحسب «مفيش تغيير»، فاتاخدت نسختك زي ما هي. يعني الـ format بتاعهم **مدخلش** الملف ده. بعد الـ merge شغّل الـ formatter مرة كمان.` },
            { lvl: 'تطبيق', t: R`الـ backport: على [[release/1]] فيه commitين: ضريبة ١٥٪ (للنسخة القديمة بس)، وبعده تصليح بحث. عايز main تاخد التصليح من غير الضريبة، **ومتسألكش عن الضريبة تاني في أي merge جاي**. اعملها، وقارنها بـ [[cherry-pick]].`, done: R`الضريبة في main لسه 0.14، والتصليح وصل، و [[git merge release/1]] بيقول [[Already up to date]].`, sol: R`~~~bash
git switch -c release/1 main~2
sed 's/0.14/0.15/' src/price.js > t && cat t > src/price.js && rm t && git commit -am "chore: 15% tax on 1.x only"
echo "// fixed" >> src/search.js && git commit -am "fix: search"
git switch main
git merge -s ours --no-edit release/1~1
git merge --no-edit release/1
~~~

~~~text الدمجتين
Merge made by the 'ours' strategy.
Merge made by the 'ort' strategy.
 src/search.js | 1 +
 1 file changed, 1 insertion(+)
~~~

| | [[cherry-pick]] للتصليح | [[-s ours]] وبعدها merge |
|---|---|---|
| main أخدت الضريبة؟ | لأ | لأ |
| [[git branch --merged]] بيوري الفرع؟ | لأ، الـ commit نسخة بهاش جديد | أيوه |
| الـ merge الجاي من الفرع | هيجيب الضريبة معاه | الجديد بس |

لو التصليح مرة واحدة: cherry-pick أبسط. لو الفرع عايش وكل شوية تاخد منه: دي.` },
            { lvl: 'تحدي', t: R`سكربت [[take-theirs.sh <branch>]]: الاستراتيجية اللي مش موجودة. الناتج merge commit بأبّين، وملفاته **نسخة طبق الأصل** من الفرع التاني، وبيثبت ده في الآخر بالهاش. ويرفض لو الشجرة مش نضيفة.`, done: R`الهاش بتاع الشجرة بعده هو هاش شجرة الفرع بالظبط، و [[git log -1 --format=%p]] فيه أبّين.`, sol: R`~~~bash take-theirs.sh
#!/usr/bin/env bash
# take-theirs.sh <branch>: merge والنتيجة هي ملفات الفرع التاني بالظبط (الاستراتيجية theirs اللي مش موجودة)
set -e
[ -z "$(git status --porcelain)" ] || { echo "نضّف الشجرة الأول" >&2; exit 1; }
git merge -q -s ours --no-commit --no-ff "$1"
git read-tree -m -u "$1"
git commit -q -m "Merge $1, take its files entirely"
[ "$(git rev-parse 'HEAD^{tree}')" = "$(git rev-parse "$1^{tree}")" ] && echo "✓ نفس ملفات $1، والأبهات: $(git log -1 --format=%p)"
~~~

~~~text bash take-theirs.sh feature/discount   (آخر سطر)
✓ نفس ملفات feature/discount، والأبهات: d3c0c88 7788cc4
~~~

- **[[-s ours --no-commit]]:** بيجهّز merge بأبّين ومحتواك إنت، ويقف.
- **[[git read-tree -m -u]]:** بيبدّل الـ index والملفات بشجرة الفرع التاني، بما فيها الملفات اللي عندك ومش عندهم (بتتمسح).
- **[[HEAD^{tree}]]:** هاش لكل ملفات المشروع مع بعض. لو الهاشين زي بعض، مفيش حرف مختلف. في PowerShell لازم علامات تنصيص: [['HEAD^{tree}']].

**الفرق عن [[-X theirs]]:** دي كانت هتسيب [[withCoupon]] اللي اتغيّرت عندك في [[coupon.js]] لأنها موقفتش. [[take-theirs]] رجّعتها [[applyCoupon]]، لأن فرعهم كده.

**وعن [[git reset --hard]]:** الـ reset بيمسح تاريخك ومحتاج force push. هنا كل حاجة لسه في التاريخ وتقدر ترجعلها.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'a\n    x = 1\nb\nc\nd\ntop = 1\n' > f; git add .; git commit -qm base
git switch -q -c feat; printf 'a\n    x = 3\nb\nc\nd\ntop = 2\n' > f; git commit -qam theirs; echo n > new; git add .; git commit -qm new
git switch -q -c fmt main; printf 'a\n  x = 1\nb\nc\nd\ntop = 1\n' > f; git commit -qam fmt
git switch -q main; printf 'a\n    x = 2\nb\nc\nd\ntop = 1\n' > f; git commit -qam ours
git merge -q -X ours --no-edit feat > /dev/null; echo "X: $(sed -n 2p f | tr -d ' ') $(tail -n 1 f | tr -d ' ') $(ls | wc -l | tr -d ' ')"
git reset -q --hard HEAD~1; git merge -q -s ours --no-edit feat; echo "s: $(tail -n 1 f | tr -d ' ') $(ls | wc -l | tr -d ' ')"
git merge feat; git reset -q --hard HEAD~1
git merge -s theirs feat > /dev/null 2>&1; echo "theirs=$?"
git merge fmt > /dev/null 2>&1; echo "fmt=$?"; git merge --abort
git merge -q --no-edit -X ignore-space-change fmt > /dev/null; echo "ignore=$?"; sed -n 2p f
git merge -s ours -q --no-commit --no-ff feat > /dev/null 2>&1; git read-tree -m -u feat; git commit -qm take
[ "$(git rev-parse 'HEAD^{tree}')" = "$(git rev-parse 'feat^{tree}')" ] && echo same-tree`, expect: [R`X: x=2 top=2 2`, R`s: top=1 1`, R`Already up to date.`, R`theirs=1`, R`fmt=1`, R`ignore=0`, R`    x = 2`, R`same-tree`] },
          ],
        },

        {
          cmd: "CONFLICT من غير علامات",
          title: "ملف اتمسح هنا واتعدّل هناك، أو اتنقل لمكانين: conflict مفيهوش [[<<<<<<<]]",
          learn: R`تقرا نوع الـ conflict من حرفين في [[git status -s]]، وتعرف لكل نوع الملف راح فين والقرار إيه، وتتعامل مع المسح والنقل والصور والملفات اللي git مش متابعها.`,
          out: R`[[DU]] و [[AA]] و [[UA]] و [[DD]] مبقوش طلاسم: كل واحد فيهم قصة من جملة واحدة وأمر واحد بيحلّه.`,
          desc: R`بتفتح الملف تدوّر على [[<<<<<<<]] ومتلاقيش حاجة، و git لسه بيقول CONFLICT. السبب إن الخلاف مش على سطر: الخلاف على **الملف نفسه**. موجود ولا لأ؟ اسمه إيه؟ في أنهي فولدر؟

git مش هيخمّن في دي كمان. بيكتبلك رسالة فيها النوع بين قوسين، وبيسيب الملفات في حالة معينة. والحل هنا مش تعديل نص: هو [[git add]] للي هيفضل، و [[git rm]] للي هيمشي.`,
          example: R`git status -s
git log --oneline --left-right --merge -- src/coupon.js
git diff :1:src/coupon.js :3:src/coupon.js
git rm src/coupon.js
git add src/promo.js
git checkout --theirs logo.png
git commit --no-edit`,
          lines: [
            R`حرفين قبل كل ملف واقف: الأول إنت، والتاني همّ. [[D]] مسح، و [[A]] ضاف، و [[U]] عدّل أو لسه متحلش.`,
            R`مين مسح ومين عدّل، وليه. القرار محتاج السبب مش المحتوى بس.`,
            R`الناحية اللي عدّلت غيّرت إيه بالظبط، عشان لو مسحت الملف تعرف هتنقل إيه لمكانه الجديد.`,
            R`القرار: الملف يتمسح ومعاه تعديلهم، فاتأكد الأول إن محدش محتاجه.`,
            R`القرار: الملف ده يفضل زي ما هو دلوقتي.`,
            R`الصورة مبتتدمجش: خد نسخة ناحية كاملة، وبعدها [[git add]].`,
            R`كل الملفات اتقرر فيها؟ كمّل الـ merge.`,
          ],
          try: R`من main: فرع [[drop-coupon]] بيمسح [[src/coupon.js]]، وفرع [[coupon20]] بيزوّد فيه كود [[SAVE20]]. ادمج التاني في الأول. إيه الحرفين؟ الملف موجود على الديسك ولا لأ؟ ومحتواه نسخة مين؟`,
          sol: R`~~~bash
git switch -c drop-coupon main && git rm src/coupon.js && git commit -m "refactor: remove coupons"
git switch -c coupon20 main
sed 's/SAVE10: 0.10/SAVE10: 0.10, SAVE20: 0.20/' src/coupon.js > t && cat t > src/coupon.js && rm t
git commit -am "feat: SAVE20"
git switch drop-coupon && git merge coupon20
git status -s
cat src/coupon.js
~~~

[[DU src/coupon.js]]: إنت مسحته وهمّ عدّلوه. والملف **رجع** على الديسك بنسختهم كاملة، ومن غير ولا علامة. الغلط الشائع: تشوفه سليم فتعمل [[git add .]]، فيرجع ملف الفريق قرر يمسحه.`,
          teach: R`## ١. الحرفين بيحكوا القصة

| الحرفين | الرسالة في [[git status]] | اللي حصل | الحل |
|---|---|---|---|
| [[UU]] | [[both modified]] | الاتنين عدّلوا نفس السطور | عدّل النص، وبعدين [[git add]] |
| [[AA]] | [[both added]] | الاتنين ضافوا ملف بنفس الاسم | زي UU، بس مفيش أصل تقارن بيه |
| [[DU]] | [[deleted by us]] | إنت مسحت، وهمّ عدّلوا | [[git rm]] أو [[git add]] |
| [[UD]] | [[deleted by them]] | إنت عدّلت، وهمّ مسحوا | [[git add]] أو [[git rm]] |
| [[DD]] | [[both deleted]] | الاسم القديم لملف اتنقل لمكانين | [[git rm]] |
| [[AU]] | [[added by us]] | الاسم الجديد اللي إنت اخترته | [[git add]] أو [[git rm]] |
| [[UA]] | [[added by them]] | الاسم الجديد اللي همّ اختاروه | [[git add]] أو [[git rm]] |

الفكرة ورا كلهم واحدة: أنهي نسخة من التلاتة ناقصة؟ في [[DU]] نسخة رقم ٢ (بتاعتك) مش موجودة:

~~~text git ls-files -u
100644 7d39fad596b5972098465493560a7fab0dd3c608 1	src/coupon.js
100644 d3a9242d18022e03fcbe3e1603852dfb36fd791c 3	src/coupon.js
~~~

---

## ٢. [[CONFLICT (modify/delete)]]

~~~text git merge coupon20   (إنت على فرع مسح الكوبونات)
CONFLICT (modify/delete): src/coupon.js deleted in HEAD and modified in coupon20.  Version coupon20 of src/coupon.js left in tree.
Automatic merge failed; fix conflicts and then commit the result.
~~~

الرسالة بتقول كل حاجة: مين مسح ([[HEAD]])، ومين عدّل ([[coupon20]])، وأنهي نسخة سابها على الديسك.

قبل ما تختار، اسأل سؤالين:

~~~text git log --oneline --left-right --merge -- src/coupon.js   (ليه؟)
> 192f25d feat: SAVE20
< 9f3e7ef refactor: remove coupons
~~~

~~~text git diff :1:src/coupon.js :3:src/coupon.js   (عدّلوا إيه؟)
@@ -1,4 +1,4 @@
-const CODES = { SAVE10: 0.10 }
+const CODES = { SAVE10: 0.10, SAVE20: 0.20 }
 
~~~

| القرار | الأمر |
|---|---|
| المسح صح، والتعديل ملوش لازمة | [[git rm src/coupon.js]] |
| المسح صح، بس التعديل لازم ينتقل لمكان جديد | انقله بإيدك في الملف الجديد و [[git add]] له، وبعدين [[git rm src/coupon.js]] |
| الملف لازم يفضل | [[git add src/coupon.js]] |

الحالة التانية هي اللي بتتنسي: الملف اتمسح لأن الكود **اتنقل**، والتعديل لازم يمشي وراه.

و [[--ours]] هنا مالهاش معنى، لأن مفيش نسخة ليك:

~~~text git checkout --ours src/coupon.js
error: path 'src/coupon.js' does not have our version
~~~

ولا [[-X ours]] ولا [[-X theirs]] بيحلّوها: الاتنين اتجرّبوا، والـ [[DU]] فضل زي ما هو.

---

## ٣. [[CONFLICT (add/add)]]

الاتنين عملوا [[src/vat.js]] من غير ما يعرفوا عن بعض:

~~~text git status -s; git ls-files -u; cat src/vat.js
AA src/vat.js
100644 c79ce804b672498a047766dd768c2a2997e15946 2	src/vat.js
100644 6042a2570414473151fcf73ffea5d68ddab58f00 3	src/vat.js
<<<<<<< HEAD
export const VAT = 14
export const pct = VAT / 100
=======
export const VAT = 0.14
>>>>>>> tax-a
~~~

فيه علامات، بس **مفيش نسخة رقم ١**، فـ [[zdiff3]] مش هيوريك أصل. اقرا هدف كل ملف: لو نفس الفكرة ادمجهم (هنا واحد بيخزّن ١٤ والتاني 0.14، ودي مصيبة لو اتخلطوا)، ولو فكرتين مختلفتين سمّي واحد فيهم اسم تاني.

---

## ٤. [[CONFLICT (rename/rename)]]: نفس الملف اسمين

~~~text git merge r1
CONFLICT (rename/rename): src/coupon.js renamed to src/promo.js in HEAD and to src/codes.js in r1.
Automatic merge failed; fix conflicts and then commit the result.
~~~

~~~text git status -s
UA src/codes.js
DD src/coupon.js
AU src/promo.js
~~~

تلات سطور لمشكلة واحدة: القديم ([[DD]])، واسمك ([[AU]])، واسمهم ([[UA]]). والملفين موجودين على الديسك. اختار اسم وشيل الاتنين التانيين:

~~~bash
git rm src/coupon.js src/codes.js
git add src/promo.js
git commit --no-edit
~~~

لو سبت الاتنين، هيبقى عندك نسختين من نفس الكود. وبعد ما تختار، دوّر على اللي بينادي الاسم التاني: [[git grep codes.js]].

| الرسالة | اللي حصل | الشكل |
|---|---|---|
| [[CONFLICT (rename/delete)]] | ناحية غيّرت الاسم والتانية مسحت الملف | [[DU]] أو [[UD]] على الاسم **الجديد** |
| ملفين مختلفين اتنقلوا لنفس الاسم | بيتحسبوا ملفين جداد باسم واحد | [[CONFLICT (add/add)]] و [[AA]] |
| ناحية غيّرت الاسم والتانية عدّلت المحتوى | مفيش conflict: التعديل بيروح للاسم الجديد لوحده | نضيف |

الأخيرة مهمة: git بيتابع النقل. انقل براحتك، طالما مش بتعيد كتابة الملف في نفس الـ commit (لو التشابه نزل عن ٥٠٪ بيتحسب مسح وإضافة).

---

## ٥. الفولدر اتنقل، وحد ضاف ملف في القديم

إنت نقلت [[src]] كله لـ [[lib]]. وحد في فرعه ضاف [[src/new.js]]:

~~~text git merge newfile
CONFLICT (file location): src/new.js added in newfile inside a directory that was renamed in HEAD, suggesting it should perhaps be moved to lib/new.js.
Automatic merge failed; fix conflicts and then commit the result.
~~~

git فهم، وحط الملف في [[lib/new.js]] فعلًا، ووقف عشان ياخد موافقتك. موافق: [[git add lib/new.js]]. مش موافق: [[git mv]] لمكانه الأصلي.

| القيمة | [[merge.directoryRenames]] بتعمل |
|---|---|
| [[conflict]] | ينقل الملف ويقف يسألك. دي العادية |
| [[true]] | ينقله ويكمّل من غير سؤال |
| [[false]] | يسيبه في [[src]] القديم، فيرجع فولدر كنت فاكره راح |

---

## ٦. صور و PDF وملف في مكان فولدر

~~~text git merge img2
warning: Cannot merge binary files: logo.png (HEAD vs. img2)
Auto-merging logo.png
CONFLICT (content): Merge conflict in logo.png
Automatic merge failed; fix conflicts and then commit the result.
~~~

الصورة اللي على الديسك بتاعتك، ومفيش علامات. خد واحدة كاملة: [[git checkout --ours logo.png]] أو [[--theirs]]، وبعدين [[git add]]. عايز تشوف الاتنين؟ [[git show :3:logo.png > theirs.png]] (من Git Bash، أو PowerShell 7).

ولو ناحية عملت ملف اسمه [[config]] والتانية فولدر بنفس الاسم:

~~~text git merge fd1
CONFLICT (file/directory): directory in the way of config from fd1; moving it to config~fd1 instead.
Automatic merge failed; fix conflicts and then commit the result.
~~~

مينفعش الاتنين يبقوا على الديسك، فالملف اتسمّى [[config~fd1]] مؤقتًا. سمّيه اسم حقيقي بـ [[git mv]].

---

## ٧. ملفات git مش متابعها: رفض، ومسح في سكوت

عندك [[src/gift.js]] عملته ولسه متعملوش [[add]]، والفرع فيه ملف بنفس الاسم:

~~~text git merge feature/gift
error: The following untracked working tree files would be overwritten by merge:
	src/gift.js
Please move or remove them before you merge.
Aborting
Merge with strategy ort failed.
~~~

git رفض، وملفك سليم. بس لو الملف في [[.gitignore]]، الموضوع **مختلف**:

~~~text git status -s; cat local.env; git merge envb; cat local.env
KEY=mine
Updating 9dc9f5c..ae90b74
Fast-forward
 local.env | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 local.env
KEY=theirs
~~~

[[KEY=mine]] بقت [[KEY=theirs]] ومن غير أي تحذير: git بيعتبر الملف المتجاهَل حاجة ممكن تتعمل تاني. ده بيحصل لما حد يعمل commit لملف [[.env]] بالغلط بـ [[git add -f]].

[[git merge --no-overwrite-ignore]] بيرفض زي الحالة الأولى، بس جرّبته: بيشتغل مع الـ fast-forward بس، ومع merge حقيقي الملف اتمسح برضه. الحماية الحقيقية: نسخة من [[.env]] برة المشروع، وفحص في الـ CI يمنع دخوله.

## الخلاصة

- مفيش علامات؟ اقرا الكلمة اللي بين القوسين، والحرفين.
- الأول إنت والتاني همّ. [[add]] يعني يفضل، و [[rm]] يعني يمشي.
- قبل ما توافق على مسح: التعديل بتاعهم اتنقل لمكانه الجديد؟
- [[.env]] المتجاهَل مش محمي من merge.`,
          deep: {
            why: R`دي أكتر conflicts بتضيّع شغل، عشان مفيهاش شكل مخيف. الملف قدامك سليم، فتعمل [[git add .]] وتكمّل، ويا ترجّع ملف اتمسح عن قصد، يا تمسح تصليح حد عمله امبارح في المكان القديم.`,
            how: R`git بيقارن تلات شجرات: الأصل، وإنت، وهمّ. لكل مسار بيشوف موجود في أنهي واحدة وبنفس الهاش ولا لأ. موجود في الأصل ومتغيّر عندهم ومش موجود عندك؟ modify/delete. وقبل ده بيعمل خطوة زيادة: ياخد الملفات اللي اختفت واللي ظهرت في كل ناحية، ويحسب التشابه بينهم، ولو ٥٠٪ أو أكتر يعتبرهم نقل. من هنا بتيجي [[rename/rename]] و [[rename/delete]]. و git مبيخزّنش النقل في الـ commit: بيحسبه كل مرة.`,
            when: R`أي merge بعد refactor كبير: نقل فولدرات، أو مسح كود قديم، أو تغيير أسامي. وقّعه مرة: [[git diff --name-status -M main...refactor]] بيوريك كل النقل والمسح قبل ما تبدأ.`,
            mistakes: R`[[git add .]] قبل ما تقرر في كل ملف. وتنقل الملف وتعيد كتابته في نفس الـ commit، فالنقل ميتعرفش عليه. وتقرا [[deleted by us]] على إنها «git مسحه»، ومعناها فرعك إنت. وتسيب نسختين من نفس الملف بعد rename/rename. وتحط الـ [[.env]] الوحيد اللي عندك جوه المشروع من غير نسخة.`,
          },
          ref: [
            { t: "git docs: git-status (Short Format)", url: "https://git-scm.com/docs/git-status#_short_format" },
            { t: "git docs: git-merge", url: "https://git-scm.com/docs/git-merge" },
            { t: "git docs: merge.directoryRenames", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-mergedirectoryRenames" },
          ],
          pre: [{ to: "git/git show :1: و zdiff3 و log --merge", why: R`النسخ ١ و ٢ و ٣` }, { to: "git/git mv و git rm --cached و commit -a", why: R`git بيعرف النقل إزاي` }],
          practice: [
            { lvl: 'سريع', t: R`إنت على main وبتدمج [[feature/x]]. قول القصة والأمر لكل سطر: (١) [[UD src/old.js]] (٢) [[AA docs/setup.md]] (٣) [[DU src/tax.js]] (٤) [[UU logo.png]] (٥) [[DD a.js]] ومعاها [[AU b.js]] و [[UA c.js]].`, done: R`خمس جمل، وفي الأولى والتالتة عارف مين اللي مسح.`, sol: R`1. إنت عدّلت وهمّ مسحوا. لو المسح صح: [[git rm src/old.js]]. وإلا [[git add]].
2. الاتنين ضافوا نفس الملف. ادمج النص بإيدك وبعدين [[git add]].
3. إنت مسحت وهمّ عدّلوا. شوف تعديلهم بـ [[git diff :1:src/tax.js :3:src/tax.js]] الأول، يمكن لازم يتنقل.
4. صورة اتغيّرت في الناحيتين: [[git checkout --ours logo.png]] أو [[--theirs]]، وبعدين [[git add]].
5. [[a.js]] اتنقل: إنت سمّيته [[b.js]] وهمّ [[c.js]]. اختار واحد: [[git rm a.js c.js && git add b.js]].` },
            { lvl: 'تطبيق', t: R`القرار الصعب: main نقلت الأكواد من [[src/coupon.js]] لـ [[src/codes.json]] ومسحت الملف. وفرع [[coupon20]] زوّد [[SAVE20: 0.20]] في الملف القديم. ادمج، وخلّي الملف القديم ممسوح **والكود الجديد شغال**.`, done: R`[[SAVE20]] موجود في [[src/codes.json]]، و [[src/coupon.js]] مش موجود، والـ merge خلص.`, sol: R`~~~bash
git switch main && echo '{ "SAVE10": 0.10 }' > src/codes.json
git rm src/coupon.js && git add . && git commit -m "refactor: codes in JSON"
git merge coupon20                                   # CONFLICT (modify/delete)
git diff :1:src/coupon.js :3:src/coupon.js           # زوّدوا SAVE20: 0.20
echo '{ "SAVE10": 0.10, "SAVE20": 0.20 }' > src/codes.json
git rm src/coupon.js
git add src/codes.json && git commit -m "Merge branch 'coupon20' (SAVE20 moved to codes.json)"
~~~

لو كنت كتبت [[git rm]] على طول، الـ merge هينجح، والفرع هيبان مندمج، وكود [[SAVE20]] مش هيشتغل عند أي عميل. وكتبت في الرسالة إن التعديل اتنقل، عشان اللي يراجع ميدوّرش عليه في ملف ممسوح.` },
            { lvl: 'تطبيق', t: R`نقلت [[coupon.js]] لـ [[codes.js]] وكتبته من جديد في نفس الـ commit، و git طلّع [[modify/delete]] بدل ما يفهم النقل. (١) هات نسبة التشابه. (٢) خلّيه يفهم في الـ merge ده. (٣) كنت تعمل إيه من الأول عشان ده ميحصلش؟`, done: R`الـ conflict بقى جوه [[codes.js]] نفسه، وفيه الناحيتين.`, sol: R`~~~text (١) git diff -M01% --summary main mv
 rename src/{coupon.js => codes.js} (31%)
~~~

[[-M01%]]: اعتبر أي تشابه من ١٪ نقل، عشان تشوف الرقم. ٣١٪ أقل من ٥٠٪.

~~~bash
git merge --abort
git merge -X find-renames=30% mv
~~~

~~~text (٢) git status -s; cat src/codes.js
UU src/codes.js
D  src/coupon.js
<<<<<<< HEAD:src/coupon.js
const CODES = { SAVE10: 0.10, SAVE20: 0.20 }
=======
export const CODES = { SAVE10: 0.10 }
>>>>>>> mv:src/codes.js

export function withCoupon(sum, code) {
  const off = CODES[code] ?? 0
  return sum - sum * off
}
~~~

لاحظ أسامي الملفات في العلامات: [[HEAD:src/coupon.js]] و [[mv:src/codes.js]].

(٣) commitين: الأول [[git mv]] بس من غير ولا حرف، والتاني إعادة الكتابة. ملحوظة مهمة: الـ merge بيقارن **الأصل بالآخر** مش commit بـ commit، فالتقسيم لوحده مش هينقذ ملف اتكتب كله من جديد. اللي بينقذ: ادمج commit النقل في main الأول، وبعدين اكتب براحتك.` },
            { lvl: 'تطبيق', t: R`أعمل الفخ بإيدك: [[local.env]] في [[.gitignore]] وفيه [[KEY=mine]]، وفرع تاني حد عمل فيه [[git add -f local.env]]. ادمج. ملفك راح فين؟ ينفع ترجّعه بـ git؟ واقترح حاجتين يمنعوا ده.`, done: R`شفت الملف اتغيّر من غير تحذير، وعندك طريقتين منع.`, sol: R`~~~bash
git switch main && echo local.env > .gitignore && git add . && git commit -m "chore: ignore local.env"
git switch -c oops && echo "KEY=theirs" > local.env && git add -f local.env && git commit -m "oops: env"
git switch main                      # الملف المتتبّع بيختفي مع تغيير الفرع
echo "KEY=mine" > local.env
git merge oops && cat local.env      # KEY=theirs
~~~

**مينفعش يرجع بـ git:** عمره ما دخل الـ index ولا أي commit، فمفيش object ليه. يا نسخة عندك، يا Local History في VS Code.

**المنع:**
1. فحص في الـ CI: [[git ls-files | grep -E '\.env$' && exit 1]]. أي [[.env]] متتبّع يوقف الـ PR.
2. [[git diff --name-status HEAD...oops]] قبل الـ merge: أي [[A]] قدام اسم ملف عندك محلي يبقى خطر.
3. نسخة من القيم في مدير أسرار، مش في فولدر المشروع.

ولو [[.env]] دخل الريبو فعلًا: القيم اللي فيه اتكشفت. غيّرها، المسح مش كفاية.` },
            { lvl: 'تحدي', t: R`وقف merge على تلات ملفات: [[package-lock.json]] ([[UU]])، و [[src/old-api.js]] ([[UD]])، و [[logo.svg]] ([[UU]]). اكتب خطواتك بالترتيب: لكل ملف السؤال اللي هتسأله، والأمر، وإزاي تتأكد إن مفيش حاجة ضاعت. من غير ما تفتح ولا علامة في الـ lock file.`, done: R`خطة فيها أمر لكل ملف، وفحص في الآخر، ومفيش تعديل يدوي في ملف متولّد.`, sol: R`**١. [[src/old-api.js]]:** همّ مسحوه وإنت عدّلته. ليه؟

~~~bash
git log --oneline --left-right --merge -- src/old-api.js
git diff :1:src/old-api.js :2:src/old-api.js       # تعديلي أنا
git grep -n old-api                                # لسه حد بيستخدمه؟
~~~

لو اتنقل: ودّي تعديلك للملف الجديد، وبعدين [[git rm src/old-api.js]].

**٢. [[logo.svg]]:** نص، فالعلامات جواه، بس محدش بيحل SVG بإيده. شوف الاتنين واختار:

~~~bash
git checkout --theirs logo.svg && git add logo.svg
~~~

**٣. [[package-lock.json]] في الآخر**، لأنه ناتج من [[package.json]]، فلازم ده يبقى محلول الأول:

~~~bash
git checkout --theirs package-lock.json
npm install                          # بيظبطه على package.json المدموج
git add package.json package-lock.json
~~~

**٤. الفحص قبل الـ commit:**

~~~bash
git diff --check --cached            # مفيش علامات
git ls-files -u                      # فاضي
npm test
git merge --continue
git show --remerge-diff --stat       # الملفات اللي قررت فيها بإيدك
~~~

الترتيب مهم: الكود الأول، والمتولّد في الآخر. أوامر npm هنا من غير ناتج لأن المعمل مفيهوش مكتبات، والباقي كله اتجرّب في الدروس.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
mkdir src; printf '1\n2\n3\n4\n5\n' > src/a.js; printf 'x\ny\nz\nw\n' > src/b.js; git add .; git commit -qm base
git switch -q -c edit; printf '1\n2\n3\n4\n5 new\n' > src/a.js; git commit -qam edit
git switch -q -c name1 main; git mv src/b.js src/one.js; git commit -qm one
git switch -q -c name2 main; git mv src/b.js src/two.js; git commit -qm two
git switch -q -c drop main; git rm -q src/a.js; git commit -qm drop
git merge edit > /dev/null; git status -s; git checkout --ours src/a.js 2>&1 | cut -d: -f1; git merge --abort
git merge -q -X theirs edit > /dev/null; echo "Xtheirs=$?"; git merge --abort
git switch -q name2; git merge name1 > /dev/null; git status -s
git rm -q src/b.js src/one.js; git add src/two.js; git commit -q --no-edit; ls src
git switch -q -c lib main; git mv src lib; git commit -qm lib
git switch -q -c add main; echo n > src/new.js; git add .; git commit -qm new; git switch -q lib
git -c merge.directoryRenames=true merge -q --no-edit add > /dev/null; ls lib | grep new
git switch -q main; echo e > .gitignore; git add .; git commit -qm ign; git switch -q -c oops; echo theirs > e; git add -f e; git commit -qm oops
git switch -q main; echo mine > e; git merge -q oops; cat e`, expect: [R`DU src/a.js`, R`error`, R`Xtheirs=1`, R`UA src/one.js`, R`DD src/b.js`, R`AU src/two.js`, R`new.js`, R`theirs`] },
          ],
        },

        {
          cmd: "git mergetool",
          title: "افتح كل conflict في برنامج: VS Code أو سكربت من عندك",
          learn: R`تخلّي أمر واحد يعدّي على كل الملفات الواقفة ويفتحها في البرنامج اللي تختاره، وتظبطه على VS Code في أي نسخة git، وتتعامل مع ملفات [[.orig]]، وتعرف امتى بيقول «اتحل» وهو متحلش.`,
          out: R`[[git mergetool]] بيفتح الملفات الواقفة ورا بعض، والـ [[add]] بيتعمل لوحده، وملفات [[.orig]] مبتدخلش الريبو.`,
          desc: R`لحد دلوقتي بتفتح كل ملف بإيدك، وتحل، وتعمل [[add]]. [[git mergetool]] بيعمل اللفة دي: لكل ملف واقف بيجهّز النسخ التلاتة كملفات، ويشغّل برنامج عليهم، ولما البرنامج يقفل بيعمل [[git add]].

البرنامج ممكن يبقى VS Code أو Meld أو vimdiff، أو **أي أمر** إنت كاتبه. و git مش بيفهم في الحل نفسه: بيصدّق البرنامج. وده مصدر الراحة ومصدر المشكلة.`,
          example: R`git mergetool --tool-help
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd 'code --wait --merge "$REMOTE" "$LOCAL" "$BASE" "$MERGED"'
git config --global mergetool.keepBackup false
git mergetool
git mergetool -t vimdiff src/price.js`,
          lines: [
            R`البرامج اللي git عارفها: اللي موجود عندك فوق، واللي يعرفه بس مش متسطّب تحت.`,
            R`البرنامج العادي بتاعك، بدل ما يسأل أو يختار هو.`,
            R`الأمر اللي بيتشغّل. الأسامي اللي بـ [[$]] git بيملاها بملفات كل conflict. [[--wait]] عشان git يستنى لحد ما تقفل التاب.`,
            R`متسيبش نسخة [[.orig]] جنب كل ملف.`,
            R`ابدأ: كل ملف واقف بالدور.`,
            R`ملف واحد بس، وببرنامج تاني للمرة دي.`,
          ],
          try: R`من غير ما تسطّب حاجة: اعمل tool اسمه [[show]] أمره [[sh ../show.sh "$BASE" "$LOCAL" "$REMOTE" "$MERGED"]]، والسكربت يطبع الأربعة ويخرج بـ ١. شغّله في نص الـ merge. الأسامي شكلها إيه؟ والملف اتحل؟`,
          sol: R`~~~bash
cat > ../show.sh <<'J'
echo "BASE=$1"; echo "LOCAL=$2"; echo "REMOTE=$3"; echo "MERGED=$4"; exit 1
J
git merge feature/discount
git config merge.tool show
git config mergetool.show.cmd 'sh ../show.sh "$BASE" "$LOCAL" "$REMOTE" "$MERGED"'
git config mergetool.show.trustExitCode true
git mergetool
git status -s
~~~

أول تلاتة ملفات مؤقتة زي [[./src/price_BASE_22728.js]]، والرابع ملفك الحقيقي. ولسه [[UU]]: السكربت خرج بـ ١، فـ git اعتبره فشل ومعملش [[add]].`,
          teach: R`## ١. [[git mergetool --tool-help]]: عندك إيه؟

~~~text git mergetool --tool-help   (ويندوز، Git 2.56، أول الناتج)
'git mergetool --tool=<tool>' may be set to one of the following:
		vimdiff          Use Vim with a custom layout (see $__btgit help mergetool$__bt's $__btBACKEND SPECIFIC HINTS$__bt section)
		vimdiff1         Use Vim with a 2 panes layout (LOCAL and REMOTE)
		vimdiff2         Use Vim with a 3 panes layout (LOCAL, MERGED and REMOTE)
		vimdiff3         Use Vim where only the MERGED file is shown
		vscode           Use Visual Studio Code (requires a graphical session)

The following tools are valid, but not currently available:
		araxis           Use Araxis Merge (requires a graphical session)
		bc               Use Beyond Compare (requires a graphical session)
		bc3              Use Beyond Compare (requires a graphical session)
~~~

القسم الأول شغال عندك دلوقتي. التاني git عارف يشغّله لو سطّبته. (على Ubuntu نضيف القسم الأول فاضي.)

| الأمر | بيعمل |
|---|---|
| [[git mergetool]] | يعدّي على كل الملفات الواقفة بالبرنامج اللي في [[merge.tool]] |
| [[git mergetool src/price.js]] | ملف واحد. ولو فولدر: كل الواقف جواه |
| [[git mergetool --tool=meld]] أو [[-t meld]] | برنامج تاني المرة دي بس |
| [[git mergetool --no-prompt]] أو [[-y]] | من غير «دوس Enter» قبل كل ملف. ده العادي لو البرنامج متحدد |
| [[git mergetool --gui]] أو [[-g]] | يستخدم [[merge.guitool]] بدل [[merge.tool]]، لو عندك واحد للشاشة وواحد لـ ssh |

لو [[merge.tool]] مش متحدد، git بيختار أول حاجة يلاقيها، وغالبًا vimdiff. لو لقيت نفسك جواه: [[:cq]] بيخرج من Vim برقم خطأ، فالملف يفضل واقف.

---

## ٢. VS Code

~~~bash
git config --global merge.tool vscode
~~~

في Git 2.56 السطر ده كفاية لأن [[vscode]] موجود في القايمة. في 2.43 (Ubuntu 24.04) مش موجود، وبيقول [[merge.tool set to unknown tool: vscode]] ويدوّر على غيره، فزوّد:

~~~bash
git config --global mergetool.vscode.cmd 'code --wait --merge "$REMOTE" "$LOCAL" "$BASE" "$MERGED"'
~~~

ده نفس الأمر اللي git الجديد بيشغّله، فاكتبه في الحالتين ومش هيضر. لازم [[code]] يشتغل من الترمنال؛ على الماك: من Command Palette شغّل [[Shell Command: Install 'code' command in PATH]].

حسب وثائق VS Code: الشاشة فوق فيها Incoming و Current، وتحت Result وهو الملف اللي بيتحفظ. لما تخلص دوس Complete Merge، واقفل التاب، و git هيكمّل للي بعده.

> **وإنت جوه VS Code أصلًا؟** مش محتاج [[mergetool]]: افتح الملف من Source Control ودوس Resolve in Merge Editor. الأمر ده مفيد من الترمنال، ومع برامج تانية، ومع السكربتات.

---

## ٣. [[mergetool.<tool>.cmd]]: أي أمر ينفع

git بيحط أربع متغيرات ويشغّل الأمر في shell:

| المتغير | فيه |
|---|---|
| [[$BASE]] | ملف مؤقت بالأصل (نسخة ١) |
| [[$LOCAL]] | ملف مؤقت بنسختك (نسخة ٢) |
| [[$REMOTE]] | ملف مؤقت بنسختهم (نسخة ٣) |
| [[$MERGED]] | ملفك الحقيقي. **النتيجة لازم تتكتب هنا** |

اثبتها من غير أي شاشة: أداة بتاخد الناحيتين ورا بعض:

~~~bash
git config mergetool.both.cmd 'git merge-file -p --union "$LOCAL" "$BASE" "$REMOTE" > "$MERGED"'
git config mergetool.both.trustExitCode true
git mergetool -t both
~~~

~~~text git status -s
A  src/member.js
M  src/price.js
?? src/price.js.orig
~~~

اتعمله [[add]] لوحده، وظهر ملف زيادة. وبص جوه [[price.js]]:

~~~text آخر ٤ سطور
    return Math.round(sum * (1 + TAX) * 4) / 4
    const off = member ? 0.05 : 0
    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
}
~~~

git راضي، والكود بايظ: أول [[return]] بيرجّع قبل الخصم. دي أداة تنفع لـ CHANGELOG مش لكود.

ولو كتبت اسم مش موجود:

~~~text git mergetool --tool=nope
Merging:
src/price.js

error: mergetool.nope.cmd not set for tool 'nope'
~~~

(في Git 2.43 نفس رقم الخروج ١، بس سطر الـ [[error]] مش بيظهر.)

---

## ٤. [[mergetool.<tool>.trustExitCode]]: مين بيقول «اتحل»؟

لما البرنامج يقفل، git لازم يقرر يعمل [[add]] ولا لأ:

| القيمة | git بيقرر إزاي |
|---|---|
| [[true]] | رقم الخروج: صفر = اتحل، غيره = لأ |
| [[false]] (العادي) | لو الملف اتحفظ من جديد يبقى اتحل. لو متلمسش، يسألك |

السؤال شكله كده (أمر مبيعملش حاجة غير إنه يطبع):

~~~text git mergetool -t noop   (وجاوبنا n)
  {local}: modified file
  {remote}: modified file
opened src/price.js
src/price.js seems unchanged.
Was the merge successful [y/n]? merge of src/price.js failed
~~~

**الفخ:** في الحالتين git **مبيفتحش الملف** يدوّر على علامات. أداة [[trustExitCode]] بتاعتها [[true]] وبتخرج بصفر من غير ما تعمل حاجة:

~~~text git status -s; grep -c '<<<<' src/price.js
A  src/member.js
M  src/price.js
1
~~~

[[M]]: جاهز للـ commit. وجواه علامة. نفس اللي يحصل لو حفظت الملف في VS Code وفيه حتة لسه متحلتش. عشان كده [[git diff --check --cached]] قبل الـ commit مش رفاهية.

---

## ٥. ملفات [[.orig]] والملفات المؤقتة

[[price.js.orig]] هو الملف بعلاماته قبل ما الأداة تلمسه. مفيد مرة، ومزعج على طول: [[git add .]] هياخده.

| الإعداد | بيعمل |
|---|---|
| [[mergetool.keepBackup false]] | يمسح [[.orig]] بعد كل ملف اتحل |
| [[mergetool.keepTemporaries true]] | يسيب [[_BASE_]] و [[_LOCAL_]] و [[_REMOTE_]] لو الأداة فشلت، عشان تفحصهم |
| [[mergetool.writeToTemp true]] | يحط الملفات المؤقتة في فولدر الـ temp بره المشروع. مفيد لو عندك watcher بيعيد البناء مع كل ملف جديد |
| [[mergetool.hideResolved true]] | يخبّي عن الأداة الحتت اللي git حلّها لوحده، فتشوف الواقف بس |

ولو قفلت الترمنال والأداة شغالة، الأربعة المؤقتين بيفضلوا:

~~~text ملفات سابها mergetool اتقفل في النص
?? src/price_BACKUP_22480.js
?? src/price_BASE_22480.js
?? src/price_LOCAL_22480.js
?? src/price_REMOTE_22480.js
~~~

امسحهم بالمعاينة الأول: [[git clean -n]]، وبعدين [[git clean -f]]. وحط [[*.orig]] في [[.gitignore]] العام بتاعك.

---

## ٦. ملف اتمسح

البرنامج مبيتفتحش أصلًا، و git بيسألك هو:

~~~text git mergetool   (modify/delete)
Merging:
src/coupon.js

Deleted merge conflict for 'src/coupon.js':
  {local}: deleted
  {remote}: modified file
Use (m)odified or (d)eleted file, or (a)bort? 
~~~

[[m]] يخلّي الملف المعدّل، و [[d]] يمسحه، و [[a]] يسيبه واقف.

---

## ٧. على ويندوز

في PowerShell 7 علامات التنصيص المفردة اللي فوق بتشتغل زي ما هي. في **PowerShell 5.1** العلامات المزدوجة اللي جوه بتتشال، وجرّبتها: اللي اتحفظ في الـ config كان [[$LOCAL $BASE]] من غير [["]]. هتشتغل لحد أول ملف في اسمه مسافة. اكتب الأمر ده من Git Bash، أو عدّل الملف بإيدك: [[git config --global --edit]].

## ٨. [[git difftool]]: نفس البرنامج، بس للفرجة

[[mergetool]] للملفات الواقفة في merge. لو عايز **تشوف فرق** في نفس البرنامج، من غير تعارض ومن غير ما git يكتب حاجة، الأمر هو [[git difftool]]. بياخد نفس اللي [[git diff]] بياخده: من غير حاجة، أو [[HEAD]]، أو commitين، أو مسار.

~~~bash
git difftool --tool-help                          # البرامج اللي git يعرفها، واللي متسطّب منها فوق
git config --global diff.tool vscode              # البرنامج العادي
git config --global difftool.vscode.cmd 'code --wait --diff "$LOCAL" "$REMOTE"'
git config --global difftool.prompt false         # من غير «دوس Enter» قبل كل ملف
git difftool HEAD~1 HEAD -- src/price.js          # ملف واحد بين commitين
~~~

([[vscode]] بقى جاهز لوحده في النسخ الجديدة: في Git 2.56 على ويندوز ظهر في [[--tool-help]] من غير سطر [[cmd]]. السطر لازم في نسخة قديمة زي 2.43 اللي على Ubuntu 24.04.)

عشان نشوف git بيدّي البرنامج إيه، هنعمل أداة بتطبع بدل ما تفتح شاشة:

~~~bash
cat > ../show.sh <<'END'
echo "== $3"; diff "$1" "$2"
END
git config difftool.show.cmd 'sh ../show.sh "$LOCAL" "$REMOTE" "$MERGED"'
git config diff.tool show
git difftool -y
~~~

~~~text git difftool -y
== notes.txt
1c1
< hi
---
> hi all
== src/price.js
1c1
< export const price = 10;
---
> export const price = 12;
~~~

الأداة اتفتحت **مرة لكل ملف**، ورا بعض. [[$LOCAL]] هو القديم، و [[$REMOTE]] هو الجديد (مالوش علاقة بـ remote السيرفر)، و [[$MERGED]] مسار الملف في المشروع. ولو الجديد هو الملف اللي على الديسك، [[$REMOTE]] بيبقى الملف الحقيقي نفسه، فاللي تعدّله في البرنامج بيتحفظ عندك. بين commitين الاتنين نسخ مؤقتة، وأي تعديل فيهم بيضيع.

| الخيار | بيعمل إيه |
|---|---|
| [[git difftool -y]] أو [[--no-prompt]] | يفتح على طول. من غيرها بيسأل قبل كل ملف: [[Launch 'show']] |
| [[git difftool -t meld]] أو [[--tool=meld]] | برنامج تاني المرة دي بس |
| [[git difftool -d]] أو [[--dir-diff]] | يجمّع كل الملفات في فولدرين [[left]] و [[right]] ويفتح البرنامج مرة واحدة. ده المريح لو الفرق ٢٠ ملف |
| [[git difftool -x 'diff --brief']] | أمر على طول من غير إعداد: git بيزوّد عليه مساري الملفين |
| [[git difftool --trust-exit-code]] | لو الأداة خرجت بغلط، اقف. من غيرها الأمر بيرجّع 0 حتى لو الأداة وقعت |

ولو مفيش [[diff.tool]] متظبط، git بيقولك [['diff.tool' is not configured]] وبيجرّب اللي يلاقيه، وغالبًا هيفتحلك vimdiff. الخروج منه: [[:qa]].

---

## الخلاصة

- مرة واحدة: [[merge.tool]]، والـ [[cmd]] لو git قديم، و [[keepBackup false]].
- بعدها في أي conflict: [[git mergetool]].
- «اتحل» عند git = الأداة قالت كده. [[git diff --check --cached]] هو اللي بيتأكد.`,
          deep: {
            why: R`merge فيه ١٥ ملف واقف معناه ١٥ مرة: افتح، حل، [[add]]، دوّر على اللي بعده. الأمر ده بيشيل اللفة ويسيبلك الحل بس. وأهم من كده إنه بيدي أي برنامج النسخ التلاتة جاهزة، فتقدر تكتب أداة لنوع ملفات معيّن.`,
            how: R`[[git mergetool]] سكربت shell، مش جزء من قلب git. بيجيب أسامي الملفات الواقفة، ولكل ملف بيطلّع النسخ من الـ index بنفس فكرة [[git show :1:]] في ملفات اسمها فيه رقم العملية، وياخد نسخة احتياطي، ويعمل [[eval]] للأمر اللي في [[mergetool.<tool>.cmd]] أو تعريف جاهز عنده لكل برنامج مشهور. بعدها بيبص على رقم الخروج أو وقت تعديل الملف، وينفّذ [[git add]] ويمسح المؤقت.`,
            when: R`لما بتشتغل من الترمنال وعايز شاشة مقارنة تلاتية. وعلى سيرفر بـ ssh مع vimdiff. ولما فيه نوع ملفات ليه قاعدة ثابتة وعايز تطبّقها وقت الحل بس، من غير ما تحطها [[merge driver]] لكل الناس.`,
            mistakes: R`تنسى [[--wait]] فالأمر يرجع فورًا، و git يسألك والملف لسه مفتوح. وتكتب [[trustExitCode true]] لأداة بتخرج بصفر دايمًا. وتعمل [[git add .]] فيدخل [[.orig]]. وتحط علامات تنصيص مزدوجة بره، فالـ shell يملا [[$BASE]] بفاضي وقت كتابة الـ config.`,
          },
          ref: [
            { t: "git docs: git-mergetool", url: "https://git-scm.com/docs/git-mergetool" },
            { t: "Pro Git: External Merge and Diff Tools", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Configuration#_external_merge_tools" },
            { t: "VS Code docs: Resolve merge conflicts", url: "https://code.visualstudio.com/docs/sourcecontrol/overview#_resolve-merge-conflicts" },
          ],
          pre: [{ to: "git/git show :1: و zdiff3 و log --merge", why: R`BASE و LOCAL و REMOTE هما النسخ ١ و ٢ و ٣` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الإعداد أو الأمر: (١) البرامج اللي شغالة عندك. (٢) VS Code هو العادي. (٣) متسيبش [[.orig]]. (٤) حل ملف واحد بـ vimdiff. (٥) الأداة بتاعتك بترجّع ١ لو فشلت، وعايز git يصدّقها.`, done: R`خمس سطور، والخامس باسم الأداة في النص.`, sol: R`~~~bash
git mergetool --tool-help
git config --global merge.tool vscode
git config --global mergetool.keepBackup false
git mergetool -t vimdiff src/price.js
git config --global mergetool.mytool.trustExitCode true
~~~

[[keepBackup]] إعداد عام لكل الأدوات، و [[trustExitCode]] لكل أداة لوحدها.` },
            { lvl: 'تطبيق', t: R`صلّح الإعداد: زميلك كتب السطر ده في Git Bash، وبيفتحله VS Code بملفات فاضية، والـ [[git mergetool]] بيسأله فورًا «Was the merge successful» قبل ما يلحق يبص. فيه غلطتين:
~~~bash
git config --global mergetool.vscode.cmd "code --merge $REMOTE $LOCAL $BASE $MERGED"
~~~`, done: R`[[git config --get mergetool.vscode.cmd]] بيطبع الأربع أسامي بالـ [[$]] وحواليهم علامات تنصيص.`, sol: R`**١. علامات مزدوجة بره:** الـ shell ملا [[$REMOTE]] وإخواته **وقت كتابة الأمر**، وهما فاضيين، فاللي اتحفظ [[code --merge    ]]. لازم مفردة، عشان تتحفظ زي ما هي و git يملاها وقتها.

**٢. من غير [[--wait]]:** [[code]] بيفتح النافذة ويرجع على طول، فـ git افتكر إنك خلصت.

~~~bash
git config --global mergetool.vscode.cmd 'code --wait --merge "$REMOTE" "$LOCAL" "$BASE" "$MERGED"'
git config --get mergetool.vscode.cmd
~~~

والمزدوجة اللي **جوه** حوالين كل متغير: عشان ملف اسمه [[my page.js]] ميتقسمش اتنين.` },
            { lvl: 'تطبيق', t: R`الكدابة: اعمل أداة [[liar]] أمرها [[true]] و [[trustExitCode]] بتاعها [[true]]، وشغّلها على الـ conflict. [[git status]] قال إيه؟ والملف فيه إيه؟ رجّعه واقف من جديد من غير ما تلغي الـ merge، وقول أنهي فحص كان هيمسكها.`, done: R`الملف رجع [[UU]]، وعندك أمر بيخرج بـ ٢ لما العلامات موجودة.`, sol: R`~~~bash
git merge feature/discount
git config mergetool.liar.cmd true
git config mergetool.liar.trustExitCode true
git mergetool -t liar
git status -s                        # M  src/price.js ... كأنه اتحل
git diff --check --cached; echo $?   # leftover conflict marker، و 2
git checkout -m src/price.js         # Recreated 1 merge conflict
git status -s                        # UU
~~~

الفحص ده هو قلب [[check-markers.sh]] في مشاريع الوحدة: hook بيمنع الـ commit. الأداة ممكن تكدب، والـ hook بيبص في الملف.` },
            { lvl: 'تطبيق', t: R`الريبو فيه ١٢ ملف [[.orig]] اتعملهم commit من سنة، وناس لسه بتضيف. نضّفهم من الريبو، وامنعهم من عند كل واحد، ومن عندك في كل مشاريعك.`, done: R`[[git ls-files '*.orig']] فاضي، وملف [[.orig]] جديد مبيظهرش في [[git status]].`, sol: R`~~~bash
git ls-files '*.orig'                          # شوفهم الأول
git rm -q -- '*.orig'
echo '*.orig' >> .gitignore
git add .gitignore && git commit -m "chore: drop mergetool backups"
# وعندك إنت، لكل المشاريع:
git config --global mergetool.keepBackup false
~~~

علامات التنصيص حوالين [['*.orig']] مهمة: عشان **git** هو اللي يفهم النجمة ويدوّر في كل الفولدرات، مش الـ shell اللي بيبص في الفولدر الحالي بس.

[[.gitignore]] لوحده مكنش هينضّف حاجة: بيأثر على الملفات اللي لسه مش متتبّعة.` },
            { lvl: 'تحدي', t: R`أداة [[safe-tool.sh]] لـ [[mergetool]]: ملفات [[.md]] تتدمج لوحدها (سطور الناحيتين)، وأي حاجة تانية تفتح في المحرر، و**مستحيل** تقول نجحت وفي الملف علامة. وجرّبها من غير شاشة بمتغير [[MERGE_EDITOR]].`, done: R`README اتحل لوحده، و [[price.js]] بمحرر وهمي فضل [[UU]] ومعاه رسالة.`, sol: R`~~~bash safe-tool.sh
#!/usr/bin/env bash
# safe-tool.sh BASE LOCAL REMOTE MERGED: الـ .md يتجمّع لوحده، وغيره يفتح في VS Code، ومفيش نجاح وفيه علامات
case $4 in
  *.md) git merge-file -p --union "$2" "$1" "$3" > "$4" ;;
  *)    $__{MERGE_EDITOR:-code --wait} "$4" ;;
esac
if grep -qE '^(<<<<<<<|>>>>>>>)' "$4"; then echo "لسه فيه علامات في $4" >&2; exit 1; fi
~~~

~~~bash
git config merge.tool safe
git config mergetool.safe.cmd 'bash ../safe-tool.sh "$BASE" "$LOCAL" "$REMOTE" "$MERGED"'
git config mergetool.safe.trustExitCode true
git config mergetool.keepBackup false
~~~

~~~text README اتغيّر في الناحيتين: git mergetool; git status -s; tail -2 README.md
M  README.md
- b
- a
~~~

~~~text MERGE_EDITOR=true git mergetool; git status -s
لسه فيه علامات في src/price.js
merge of src/price.js failed
A  src/member.js
UU src/price.js
~~~

- **[[MERGE_EDITOR=true]]:** الأمر [[true]] بيخرج بصفر ومبيعملش حاجة، فبيمثّل حد فتح المحرر وقفله من غير ما يحل.
- **الـ [[grep]] بيدوّر على [[<<<<<<<]] و [[>>>>>>>]] بس:** عنوان Markdown تحته [[=======]] مش علامة conflict.
- **رقم الخروج هو كل حاجة:** مع [[trustExitCode true]]، [[exit 1]] معناها إن git ميعملش [[add]]. من غير الإعداد ده، git كان هيبص على وقت الملف ويعتبره اتحل.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo base > f.js; git add .; git commit -qm base
git switch -q -c feat; echo theirs > f.js; git commit -qam t; git switch -q main; echo ours > f.js; git commit -qam o
git merge feat > /dev/null
git config mergetool.both.cmd 'git merge-file -p --union "$LOCAL" "$BASE" "$REMOTE" > "$MERGED"'; git config mergetool.both.trustExitCode true
git mergetool -t both > /dev/null 2>&1; echo "both=$?"; tr '\n' ' ' < f.js; echo; git status -s
git checkout -q -m f.js; rm -f f.js.orig; git config mergetool.keepBackup false
git config mergetool.liar.cmd true; git config mergetool.liar.trustExitCode true
git mergetool -t liar > /dev/null 2>&1; git status -s; git diff --check --cached > /dev/null; echo "check=$?"
git checkout -q -m f.js; git config mergetool.fail.cmd false; git config mergetool.fail.trustExitCode true
git mergetool -t fail > /dev/null 2>&1; echo "fail=$?"; git status -s
git mergetool -t nope > /dev/null 2>&1; echo "nope=$?"`, expect: [R`both=0`, R`ours theirs`, R`M  f.js`, R`?? f.js.orig`, R`check=2`, R`fail=1`, R`UU f.js`, R`nope=1`] },
          ],
        },

        {
          cmd: "git merge-tree و --remerge-diff",
          title: "اعرف نتيجة الـ merge قبل ما تعمله، وفتّش في اللي اتعمل",
          learn: R`تسأل «الفرع ده هيخبط؟» من غير ما تلمس ملف واحد عندك، وتلف السؤال على كل الفروع، وتشوف أي merge قديم اتحل بالإيد فيه إيه، وتلاقي ميزة ضاعت جواه.`,
          out: R`سطر لكل فرع: [[gift: clean]] و [[discount: conflict]]، وشجرتك متلمستش. و merge قديم شكله فاضي طلع مرمي فيه خصم الأعضاء.`,
          desc: R`سؤالين شكلهم مختلف وإجابتهم واحدة. قبل الدمج: «هيحصل إيه لو دمجت؟». وبعده: «اللي اتسجّل ده git اللي عمله ولا إيد حد؟». في الاتنين محتاج git يعمل الـ merge **في الذاكرة** ويديك النتيجة.

[[git merge-tree --write-tree]] بيجاوب الأول، ورقم الخروج لوحده كفاية لسكربت. و [[--remerge-diff]] مع [[git show]] و [[git log]] بيجاوب التاني: بيعيد الـ merge ويوريك الفرق عن اللي اتسجّل.`,
          example: R`git merge-tree --write-tree main feature/gift
git merge-tree --write-tree --name-only --no-messages main feature/discount
git show HEAD
git show --remerge-diff HEAD
git log --merges --oneline --remerge-diff -- src/price.js
git rev-list --merges --count HEAD
git diff HEAD^1 HEAD --stat`,
          lines: [
            R`ادمج الاتنين في الذاكرة. نضيف؟ بيطبع هاش شجرة الملفات الناتجة ويخرج بصفر.`,
            R`فيه conflict؟ بيخرج بـ ١، وتحت الهاش أسامي الملفات الواقفة بس، من غير رسايل.`,
            R`عرض الـ merge commit العادي: بيوري السطور اللي مختلفة عن **الناحيتين** بس، فساعات بيبقى فاضي.`,
            R`أعد الـ merge وقارنه باللي اتسجّل: كل اللي الإيد عملته، وبس.`,
            R`كل الـ merges اللي اتحلت بالإيد في ملف معيّن.`,
            R`عدد الـ merge commits في التاريخ.`,
            R`الـ merge ده دخّل إيه على main (الأب الأول).`,
          ],
          try: R`من غير [[git merge]] ولا مرة: اعرف أنهي فرع من [[gift]] و [[report]] و [[discount]] هيقف مع main، واعرض محتوى [[src/gift.js]] من نتيجة دمج [[feature/gift]]. وفي الآخر أثبت إن [[git status]] ومكان main زي ما هم.`,
          sol: R`~~~bash
for b in gift report discount; do
  git merge-tree --write-tree main feature/$b >/dev/null && echo "$b: clean" || echo "$b: conflict"
done
git show $(git merge-tree --write-tree main feature/gift):src/gift.js
git status -s; git log --oneline -1
~~~

[[discount]] بس اللي هيقف. ولاحظ إن [[report]] طالع [[clean]] مع إنه هيكسر البرنامج: الأمر بيجاوب «فيه conflict؟» مش «شغال؟».`,
          teach: R`## ١. [[git merge-tree --write-tree]]

~~~text git merge-tree --write-tree main feature/gift
25ccc609b4820db2da292101f82cbccd345ff6e1
~~~

سطر واحد: هاش **شجرة** (tree)، يعني كل ملفات المشروع زي ما هتبقى بعد الدمج. مفيش commit اتعمل، ومفيش فرع اتحرك، ومفيش ملف عندك اتغيّر. تقدر تستخدمه زي أي commit:

~~~text git diff --stat main $(git merge-tree --write-tree main feature/gift)
 src/gift.js | 3 +++
 1 file changed, 3 insertions(+)
~~~

ولما يبقى فيه conflict (رقم الخروج ١):

~~~text git merge-tree --write-tree main feature/discount
a1aa3a669eb5aef30a2856992806923a9948b62c
100644 8ba04ac54110b9ee300c0bf7b9b40f0f4514815a 1	src/price.js
100644 92b0d3ebe8627acc70018e843fb9240d19a543c2 2	src/price.js
100644 57292721217980b74b5227bb0745ccd5e6f2bd44 3	src/price.js

Auto-merging src/price.js
CONFLICT (content): Merge conflict in src/price.js
~~~

تلات أقسام: هاش الشجرة (وجواها الملف **بالعلامات**)، وبعدين النسخ زي [[ls-files -u]]، وبعد سطر فاضي رسايل الـ merge العادية.

| الأمر | بيتحكم في |
|---|---|
| [[git merge-tree --name-only]] | أسامي الملفات الواقفة بدل سطور النسخ |
| [[git merge-tree --no-messages]] | من غير الرسايل اللي في الآخر |
| [[git merge-tree -X ours]] | نفس خيارات [[git merge -X]]، عشان تجرّبها من غير ما تدمج |
| [[git merge-tree --merge-base=COMMIT]] | أصل مشترك إنت بتختاره بدل اللي git بيحسبه |
| [[git merge-tree --quiet]] | رقم الخروج بس وأسرع. في 2.56، ومش موجودة في 2.43 |

| رقم الخروج | معناه |
|---|---|
| [[0]] | هيندمج نضيف |
| [[1]] | فيه conflict. أو اسم الفرع غلط، فاقرا الرسالة |
| أكبر من كده | الدمج نفسه معرفش يكمّل |

اسم غلط بيرجّع ١ هو كمان:

~~~text git merge-tree --write-tree main nope
merge-tree: nope - not something we can merge
~~~

فقبلها في أي سكربت: [[git rev-parse -q --verify "$b^{commit}"]].

> **شكل قديم:** [[git merge-tree BASE A B]] بتلات أسامي ومن غير [[--write-tree]] أمر تاني خالص، ناتجه شبه diff وقديم ومهجور. لو لقيت إجابة على النت شكلها كده، دي من قبل Git 2.38.

---

## ٢. لفّة على كل الفروع

~~~bash
for b in gift report discount; do
  git merge-tree --write-tree main feature/$b >/dev/null && echo "$b: clean" || echo "$b: conflict"
done
~~~

~~~text الناتج
gift: clean
report: clean
discount: conflict
~~~

ده أسرع بكتير من [[git merge]] و [[--abort]] لكل فرع، وآمن تشغّله وعندك شغل مش محفوظ.

---

## ٣. merge من غير working tree

على السيرفر الريبو bare، مفيش ملفات تدمج فيها. بتلات أوامر تعمل merge كامل:

~~~bash
tree=$(git merge-tree --write-tree main feature/report)                          # الملفات
c=$(git commit-tree $tree -p main -p feature/report -m 'Merge report')           # الـ commit بأبّين
git update-ref refs/heads/main $c                                                # حرّك الفرع
~~~

| الأمر | بيعمل |
|---|---|
| [[git commit-tree -p PARENT]] | يعمل commit من شجرة جاهزة. كل [[-p]] أب، فاتنين يعني merge commit. بيطبع الهاش وبس |
| [[git write-tree]] | يعمل شجرة من الـ index الحالي. ده نص [[git commit]] الأول |
| [[git ls-tree HEAD]] | يعرض اللي جوه شجرة: النوع والهاش والاسم |
| [[git update-ref]] | يخلّي اسم فرع يشاور على commit. من غير أي فحص، فمتلعبش بيه على فرع حد |

دي المكونات اللي خدمات الاستضافة بتبني عليها زرار Merge: الدمج بيحصل على سيرفر مفيهوش نسخة من ملفاتك مفتوحة.

---

## ٤. merge قديم: إيه اللي اتعمل بالإيد؟

merge اتحل فيه conflict في [[price.js]]، وحد زوّد كمان سطر في [[coupon.js]] من غير داعي:

~~~text git show --oneline --remerge-diff
161fccc Merge branch 'feature/discount'
diff --git a/src/coupon.js b/src/coupon.js
index 7d39fad..5549e14 100644
--- a/src/coupon.js
+++ b/src/coupon.js
@@ -3,3 +3,4 @@ const CODES = { SAVE10: 0.10 }
 export function withCoupon(sum, code) {
   return sum * (1 - (CODES[code] || 0))
 }
+export const DEBUG = true
diff --git a/src/price.js b/src/price.js
remerge CONFLICT (content): Merge conflict in src/price.js
index 7614cc7..fa55d15 100644
--- a/src/price.js
+++ b/src/price.js
@@ -3,10 +3,6 @@ const TAX = 0.14
 export function total(items, member) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
-<<<<<<< d3c0c88 (refactor: rename applyCoupon to withCoupon)
-    return Math.round(sum * (1 + TAX) * 4) / 4
-=======
     const off = member ? 0.05 : 0
-    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
->>>>>>> 7788cc4 (feat: member check)
+    return Math.round(sum * (1 - off) * (1 + TAX) * 4) / 4
 }
~~~

اقراه كده: الأحمر هو اللي git كان هيطلّعه لوحده (بالعلامات)، والأخضر هو اللي الشخص كتبه.

- [[remerge CONFLICT]]: الملف ده كان واقف، فالتعديل متوقع.
- [[coupon.js]] **من غير** السطر ده: محدش طلب منه يلمسه. الـ [[DEBUG]] دخل جوه merge، ومحدش هيشوفه في مراجعة commit عادي. اسمه evil merge.

| الأمر | بيقارن الـ merge بـ |
|---|---|
| [[git show HEAD]] | الأبّين مع بعض ([[--cc]])، والسطور المختلفة عن الاتنين بس |
| [[git show -c HEAD]] | نفسه، من غير ما يخبّي الحتت اللي زي ناحية واحدة |
| [[git show -m HEAD]] | كل أب لوحده: diff مرتين |
| [[git show --first-parent HEAD]] | الأب الأول بس: «دخل إيه على main» |
| [[git show --remerge-diff HEAD]] | اللي git كان هيعمله لوحده |

[[--remerge-diff]] من Git 2.35. وبتشتغل على merge بأبّين بس.

---

## ٥. الفخ: merge شكله فاضي

حد حل الـ conflict بـ [[git checkout --ours]]. خصم الأعضاء اترمى كله:

~~~text git show --oneline
0b75f2c Merge branch 'feature/discount'
~~~

فاضي! لأن [[--cc]] بيوري اللي مختلف عن **الاتنين**، والملف هنا نسخة طبق الأصل من ناحية. إنما:

~~~text git show --oneline --remerge-diff
+++ b/src/price.js
@@ -1,12 +1,7 @@
 const TAX = 0.14
 
-export function total(items, member) {
+export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
-<<<<<<< d3c0c88 (refactor: rename applyCoupon to withCoupon)
     return Math.round(sum * (1 + TAX) * 4) / 4
-=======
-    const off = member ? 0.05 : 0
-    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
->>>>>>> 7788cc4 (feat: member check)
 }
~~~

السطرين الأحمر بتوع [[member]] مالهمش مقابل أخضر: اترموا. لو بتراجع merge فيه conflict، ده الأمر الوحيد اللي بيوريك الحقيقة.

---

## ٦. الـ merges في الأرقام والتقارير

| الأمر | بيطبع |
|---|---|
| [[git rev-list --merges HEAD]] | هاش كل merge commit، لسكربت يلف عليهم |
| [[git rev-list --no-merges HEAD]] | هاش كل commit عادي |
| [[git rev-list --merges --count HEAD]] | العدد بس |
| [[git shortlog --merges HEAD]] | مين دمج إيه، متجمّع بالاسم |
| [[git log --merges --first-parent]] | اللي اندمج في main مباشرة، من غير اللي جوه الفروع |

~~~text git shortlog --merges HEAD
Ahmed (3):
      Merge branch 'feature/search'
      Merge branch 'feature/gift'
      Merge branch 'feature/report'
~~~

اكتب [[HEAD]] دايمًا مع [[shortlog]] في سكربت: من غيره ومن غير ترمنال بيستنى يقرا من الـ stdin، فبيطلّع ولا حاجة.

## الخلاصة

- هيخبط ولا لأ: [[git merge-tree --write-tree A B]] ورقم الخروج.
- اتحل إزاي: [[git show --remerge-diff M]].
- [[git show M]] فاضي مش معناه إن مفيش حاجة ضاعت.
- نضيف مش معناه شغال: الاختبارات برضه.`,
          deep: {
            why: R`الـ conflict المفاجئ بيحصل يوم الإصدار، لما خمس فروع يدخلوا ورا بعض. لو عارف من الأول مين بيخبط في مين، بترتّبهم أو تتكلم مع اتنين من أسبوع قبلها. والناحية التانية: الـ merge commit هو الوحيد في التاريخ اللي تقريبًا محدش بيراجعه، فأي حاجة تضيع بتضيع هناك.`,
            how: R`[[merge-tree]] بيشغّل نفس كود [[ort]] بتاع [[git merge]]، بس الناتج بيتكتب objects في [[.git/objects]] بدل الـ index والملفات. الشجرة اللي بترجع مش مربوطة بأي فرع، فـ git بينضّفها بعدين لوحده. و [[--remerge-diff]] بيعمل نفس الحركة على أبهات merge قديم في مكان مؤقت، وبعدين diff بين الشجرتين. عشان كده بيديك نفس الإجابة حتى لو الـ merge من سنين، بشرط إنه بيعيده **من غير** خيارات [[-X]] اللي اتكتبت وقتها، لأنها مبتتسجّلش.`,
            when: R`[[merge-tree]] في بوت بيعلّق على الـ PR «هيخبط مع #12»، وقبل ما تبدأ merge كبير، وعلى سيرفر bare. و [[--remerge-diff]] في مراجعة أي merge فيه conflict، ولما ميزة تختفي ومفيش commit مسحها. و [[--first-parent]] لتقرير «دخل إيه الشهر ده».`,
            mistakes: R`تقرا [[clean]] على إنها «شغال». وتعتبر رقم ١ دايمًا conflict وهو اسم فرع غلط. وتراجع merge بـ [[git show]] العادي وتلاقيه فاضي فتوافق. وتنسخ أمر [[merge-tree]] القديم بالتلات أسامي.`,
          },
          ref: [
            { t: "git docs: git-merge-tree", url: "https://git-scm.com/docs/git-merge-tree" },
            { t: "git docs: --remerge-diff", url: "https://git-scm.com/docs/git-show#Documentation/git-show.txt---remerge-diff" },
            { t: "git docs: git-commit-tree", url: "https://git-scm.com/docs/git-commit-tree" },
            { t: "git docs: git-rev-list", url: "https://git-scm.com/docs/git-rev-list" },
          ],
          pre: [{ to: "git/git show :1: و zdiff3 و log --merge", why: R`شكل [[ls-files -u]] والـ combined diff` }, { to: "git/جوه .git/: objects و refs و HEAD", why: R`يعني إيه tree و commit object` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) [[feature/x]] هيخبط مع [[origin/main]]؟ من غير ناتج، رقم الخروج بس، ولازم يشتغل على Git 2.43. (٢) أسامي الملفات اللي هتقف. (٣) الـ merge [[a1b2c3]] دخّل إيه على main؟ (٤) الشخص عمل إيه بإيده في [[a1b2c3]]؟ (٥) كام merge بين [[v1.0.0]] و [[HEAD]]؟`, done: R`خمس أوامر، والأول من غير [[--quiet]].`, sol: R`~~~bash
git merge-tree --write-tree origin/main feature/x > /dev/null
git merge-tree --write-tree --name-only --no-messages origin/main feature/x | tail -n +2
git show --first-parent a1b2c3
git show --remerge-diff a1b2c3
git rev-list --merges --count v1.0.0..HEAD
~~~

في التاني أول سطر هو هاش الشجرة، فـ [[tail -n +2]] بيبدأ من التاني.` },
            { lvl: 'تطبيق', t: R`main فيها [[total]] من غير خصم الأعضاء، و [[git branch --merged]] بيقول [[feature/discount]] اندمج. دوّر: جرّب [[git log -S'member ?' -- src/price.js]] الأول. إيه اللي هيحصل؟ وبعدين لاقي أنهي merge رمى الكود، ومين عمله، ورجّعه.`, done: R`عارف ليه [[log -S]] طلع فاضي، وعندك هاش الـ merge.`, sol: R`جهّز الموقف: [[git merge feature/discount]]، وبعدين [[git checkout --ours src/price.js]]، و [[git add .]]، و [[git commit --no-edit]].

~~~text git log --oneline -S'member ?' -- src/price.js
(ولا حاجة)
~~~

غريبة: الـ commit اللي ضاف السطر **موجود** في التاريخ. السبب: لما تحدد ملف، git بيمشي في الناحية اللي الملف فيها زي النتيجة، ويتجاهل التانية كلها. والـ merge خد ملفنا كامل، فالفرع كله اتشال من البحث. عشان يبص في الاتنين:

~~~text git log --oneline --full-history -S'member ?' -- src/price.js
aca8166 feat: 5% off for members
~~~

يعني الكود اتكتب فعلًا. مين رماه؟

~~~text git log --oneline --merges --remerge-diff -S'member ?' --name-only -- src/price.js
518cae6 Merge branch 'feature/discount'
src/price.js
~~~

هو ده. [[git show --remerge-diff <hash>]] يوريك السطور، و [[git log -1 --format=%an]] الاسم. والترجيع commit جديد:

~~~bash
git checkout feature/discount -- src/price.js     # نسختهم، وبعدين عدّل التقريب لـ * 4) / 4
git commit -am "fix: restore member discount lost in merge"
~~~` },
            { lvl: 'تطبيق', t: R`سيرفر مفيهوش غير ريبو bare: ادمج [[feature/report]] في main بتاعته من غير clone. ولو فيه conflict متعملش حاجة.`, done: R`[[git log --graph main]] على السيرفر بيوري merge commit بأبّين.`, sol: R`~~~bash
git clone --bare . ../srv.git && cd ../srv.git
git config user.name Ahmed && git config user.email ahmed@example.com
old=$(git rev-parse main)
if tree=$(git merge-tree --write-tree main feature/report); then
  c=$(git commit-tree "$tree" -p main -p feature/report -m 'Merge report')
  git update-ref refs/heads/main "$c" "$old"
  git log --oneline --graph -3 main
else
  echo "conflict: مفيش حاجة اتغيّرت"
fi
~~~

- **الهوية:** [[commit-tree]] محتاج اسم وإيميل، والـ bare repo الجديد مفيهوش.
- **التالت في [[update-ref]]:** «غيّر بس لو الفرع لسه على [[$old]]». لو حد عمل push في النص، الأمر يرفض بدل ما يمسح شغله.
- **الترتيب:** الـ [[if]] واقف على رقم خروج [[merge-tree]]، فمع conflict مفيش commit بيتعمل.

على ريبو الفريق الحقيقي اعمل PR عادي. ده لفهم زرار Merge، ولسكربتات الأتمتة.` },
            { lvl: 'تطبيق', t: R`راجع merge زميلك بعينك: اعمل merge لـ [[feature/discount]] بـ conflict، حلّه صح، وزوّد [[export const DEBUG = true]] في آخر [[src/coupon.js]] قبل الـ commit. قارن التلات أوامر: [[git show]]، و [[git show --first-parent --stat]]، و [[git show --remerge-diff]]. أنهي واحد بيقول «السطر ده مالوش علاقة بالدمج»؟`, done: R`فرّقت بين [[coupon.js]] و [[price.js]] من سطر [[remerge CONFLICT]].`, sol: R`~~~text git show --oneline --first-parent --stat
161fccc Merge branch 'feature/discount'
 src/coupon.js | 1 +
 src/member.js | 1 +
 src/price.js  | 5 +++--
 3 files changed, 5 insertions(+), 2 deletions(-)
~~~

| الأمر | بيوري الـ DEBUG؟ | وبيقول إنه غريب؟ |
|---|---|---|
| [[git show]] | أيوه، بـ [[++]] | لأ، شكله زي السطر المدموج في [[price.js]] |
| [[git show --first-parent --stat]] | ملف زيادة في القايمة | لأ، مخلوط مع شغل الفرع |
| [[git show --remerge-diff]] | أيوه | **أيوه:** ملف فيه فرق ومن غير [[remerge CONFLICT]] |

القاعدة اللي تطلع بيها: ملف في [[--remerge-diff]] من غير السطر ده = حد غيّره من غير ما git يطلب. اسأل ليه. على آخر ٥٠ merge: مشروع [[merge-audit.sh]].` },
            { lvl: 'تحدي', t: R`سكربت [[conflict-matrix.sh]]: من غير ما يدمج حاجة، يقول أنهي فرعين مفتوحين هيخبطوا **في بعض** لو الاتنين دخلوا، وفي أنهي ملفات. الفروع المندمجة متتحسبش، وكل زوج مرة واحدة.`, done: R`على فروع المعمل بيقول مفيش، ولما تعمل [[feature/gift2]] يغيّر نفس سطر [[feature/gift]] بيطلع الزوج ورقم الخروج ١.`, sol: R`~~~bash conflict-matrix.sh
#!/usr/bin/env bash
# conflict-matrix.sh [pattern]: كل فرعين مفتوحين: لو الاتنين دخلوا، هيخبطوا في بعض؟
bad=0
branches=$(git for-each-ref --format='%(refname:short)' --no-merged HEAD "refs/heads/$__{1:-*/*}")
for a in $branches; do
  for b in $branches; do
    [[ $a < $b ]] || continue
    if out=$(git merge-tree --write-tree --name-only --no-messages "$a" "$b"); then continue; fi
    bad=1; echo "✗ $a × $b: $(printf '%s\n' "$out" | tail -n +2 | paste -sd' ' -)"
  done
done
[ $bad = 0 ] && echo "✓ مفيش فرعين بيخبطوا"
exit $bad
~~~

~~~text فروع المعمل
✓ مفيش فرعين بيخبطوا
~~~

~~~text بعد ما اتنين غيّروا نفس السطر في gift.js   (رقم الخروج 1)
✗ feature/gift × feature/gift2: src/gift.js
~~~

- **[[--no-merged HEAD]]:** المندمج مبيخبطش في حد.
- **[[$a < $b]]:** كل زوج مرة واحدة، ومفيش فرع مع نفسه.
- **[[tail -n +2]]:** أول سطر هو هاش الشجرة.
- **ليه الفروع مع بعض مش مع main؟** كل واحد ممكن يبقى نضيف مع main، وأول ما الأول يدخل التاني يقف. دي المفاجأة اللي السكربت بيشيلها.

عدد المقارنات بيزيد بالتربيع: ٢٠ فرع = ١٩٠ زوج. لو الريبو كبير، حدد نمط: [[bash conflict-matrix.sh 'feature/*']].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > f; echo k > keep; git add .; git commit -qm base
git switch -q -c good; echo g > g; git add .; git commit -qm good
git switch -q -c bad main; echo 2 > f; git commit -qam bad; git switch -q main; echo 3 > f; git commit -qam main3
git merge-tree --write-tree main good > /dev/null; echo "good=$?"
git merge-tree --write-tree --name-only --no-messages main bad > ../o; echo "bad=$?"; tail -n +2 ../o
git status -s | wc -l | tr -d ' '; git log -1 --format=%s
git show "$(git merge-tree --write-tree main good):g"
c=$(git commit-tree "$(git merge-tree --write-tree main good)" -p main -p good -m m); git log -1 --format=%p $c | wc -w | tr -d ' '
git merge bad > /dev/null; git checkout -q --ours f; echo x >> keep; git add .; git commit -qm "merge bad"
echo "cc: [$(git show --format= -- f)]"
git show --remerge-diff --format= | grep -E '^remerge|^-2|^\+x'
git rev-list --merges --count HEAD; git shortlog -s --merges HEAD | tr -d ' ' | cut -c1`, expect: [R`good=0`, R`bad=1`, R`f`, R`main3`, R`g`, R`cc: []`, R`remerge CONFLICT (content): Merge conflict in f`, R`-2`, R`+x`] },
          ],
        },

        {
          cmd: "ORIG_HEAD و revert -m",
          title: "ارجع في الـ merge: قبل الـ push بطريقة، وبعده بطريقة، وادمج الفرع تاني صح",
          learn: R`ترجّع merge محلي من غير ما تخسر شغل مش محفوظ، وترجّع merge اترفع من غير force push، وتفهم ليه الفرع بعدها بيقول [[Already up to date]]، وتخرج منها.`,
          out: R`main رجعت زي ما كانت بـ commit واحد جديد، وبعد أسبوع الفرع اندمج تاني **كامل**، مش نصه.`,
          desc: R`عملت merge وطلع غلط. السؤال الأول مش «إزاي أرجع؟»، السؤال: **اترفع ولا لأ؟**

لو لسه عندك: الفرع بيرجع مكانه بـ [[git reset]]، و git محتفظلك بالمكان القديم باسم [[ORIG_HEAD]]. لو اترفع: الناس بنت عليه، فبتعمل commit جديد بيعكسه بـ [[git revert -m 1]]. والتانية ليها تمن بييجي متأخر: يوم ما تصلّح الفرع وتدمجه تاني، git هيقولك إنه مدموج أصلًا.`,
          example: R`git reset --merge ORIG_HEAD
git revert -m 1 HEAD
git show -s --format='%h parents: %p' HEAD
git log --oneline --grep='^Revert "Merge' -1
git revert HEAD
git merge feature/gift`,
          lines: [
            R`مترفعش: رجّع الفرع لقبل الـ merge، وسيب تعديلاتك اللي مش محفوظة.`,
            R`اترفع: commit جديد بيشيل كل اللي الـ merge دخّله. [[1]] يعني «خلّي ناحية الأب الأول»، وهي main.`,
            R`مين الأب الأول ومين التاني؟ بالترتيب المكتوب.`,
            R`بعد أسبوع: لاقي commit الرجوع.`,
            R`رجّع الرجوع نفسه الأول (هنا هو آخر commit). الكود القديم بيرجع.`,
            R`ودلوقتي هات التصليحات الجديدة اللي اتعملت على الفرع.`,
          ],
          try: R`ادمج [[feature/gift]] في main، وارجع فيه بـ [[git revert -m 1 HEAD]]. [[ls src]] فيها [[gift.js]]؟ دلوقتي اكتب [[git merge feature/gift]]. قال إيه؟ وهات الملف بأمر واحد.`,
          sol: R`~~~bash
git merge --no-edit feature/gift
git revert --no-edit -m 1 HEAD      # gift.js اتشال
git merge feature/gift              # Already up to date.
git revert --no-edit HEAD           # Reapply "Merge branch 'feature/gift'"
ls src                              # gift.js رجع
~~~

git معاه حق في [[Already up to date]]: الـ commits بتاعة الفرع **موجودة** في تاريخ main. الرجوع شال محتواهم، مش وجودهم.`,
          teach: R`## ١. لسه عندك: [[ORIG_HEAD]]

كل merge (و rebase و reset) بيحفظ المكان اللي كنت فيه قبله باسم [[ORIG_HEAD]]:

~~~text git merge --no-edit feature/gift ثم git reset --hard ORIG_HEAD
HEAD is now at d3c0c88 refactor: rename applyCoupon to withCoupon
~~~

الـ [[--hard]] بيمسح أي تعديل مش محفوظ. الأحسن:

| الأمر | تعديلاتك اللي مش محفوظة |
|---|---|
| [[git reset --merge ORIG_HEAD]] | بتفضل. ولو في ملف الـ merge لمسه، بيرفض بدل ما يمسحها |
| [[git reset --hard ORIG_HEAD]] | **بتتمسح** كلها |
| [[git merge --abort]] | بتفضل. بس ده لـ merge واقف لسه، مش لواحد خلص |

~~~text كان فيه تعديل في src/search.js: git reset --merge ORIG_HEAD; git status -s
 M src/search.js
~~~

---

## ٢. [[HEAD~1]] مش دايمًا هو «قبل الـ merge»

لو الـ merge كان fast-forward، مفيش merge commit. الفرع عدّى كذا commit مرة واحدة:

~~~text git merge topic
Updating d3c0c88..6d51a3c
Fast-forward
 a.txt | 1 +
 b.txt | 1 +
 2 files changed, 2 insertions(+)
~~~

~~~text git reset --hard HEAD~1; git log --oneline -2
HEAD is now at 1e96157 feat: a
1e96157 feat: a
d3c0c88 refactor: rename applyCoupon to withCoupon
~~~

رجعت commit واحد، ونص الفرع لسه جوه. [[ORIG_HEAD]] كان هيرجّعك للمكان الصح. ولو عملت حاجات بعدها وبقى بيشاور على مكان تاني، استخدم الـ reflog:

~~~text git reset --hard main@{2}
HEAD is now at d3c0c88 refactor: rename applyCoupon to withCoupon
~~~

[[git reflog main]] بيوريك الأرقام. (في PowerShell لازم علامات تنصيص: [['main@{2}']].)

---

## ٣. اترفع: [[git revert -m]]

~~~text git log --oneline --graph -3
*   c2e5427 Merge branch 'feature/gift'
|\  
| * 5d117a1 feat: add gift cards
* | d3c0c88 refactor: rename applyCoupon to withCoupon
~~~

الـ merge ليه أبّين، فـ git محتاج يعرف: «ارجع لحالة مين فيهم؟». من غيرها:

~~~text git revert HEAD
error: commit c2e54276900feac9d04ddbb275e62e612164372d is a merge but no -m option was given.
fatal: revert failed
~~~

~~~text git show -s --format='%h parents: %p' HEAD
c2e5427 parents: d3c0c88 5d117a1
~~~

| | معناها |
|---|---|
| [[git revert -m 1]] | خلّي اللي كان على الأب الأول ([[d3c0c88]]: main)، وشيل اللي جه من التاني. **دي اللي محتاجها في ٩٩٪** |
| [[git revert -m 2]] | العكس: سيب شغل الفرع وشيل شغل main كله من ساعة التفرّع |

~~~text git revert --no-edit -m 1 HEAD
[main aa37a2b] Revert "Merge branch 'feature/gift'"
 Date: Sun Dec 20 02:55:18 2026 +0200
 1 file changed, 3 deletions(-)
 delete mode 100644 src/gift.js
~~~

وبـ [[-m 2]] على نفس الـ merge:

~~~text git revert --no-edit -m 2 HEAD ثم git show --stat
 package.json  | 1 -
 src/coupon.js | 2 +-
 src/price.js  | 2 +-
 3 files changed, 2 insertions(+), 3 deletions(-)
~~~

مسح [[package.json]] ورجّع التقريب القديم. نفس الأمر ورقم واحد مختلف، ومفيش خطأ. عشان كده بعد أي [[revert -m]] شغّل [[git show --stat]]: لازم تشوف ملفات الميزة هي اللي اتشالت.

بعدها [[git push]] عادي، من غير [[--force]]، ومحدش في الفريق محتاج يعمل حاجة.

---

## ٤. الفخ: الفرع مش راضي يندمج تاني

~~~text git merge feature/gift   (بعد الـ revert)
Already up to date.
~~~

main دلوقتي فيها: commit الميزة، والـ merge، و commit بيشيلها. git شايف إن الفرع كله جوه، وده صح. إن حد مسح المحتوى بعدها ده commit زي أي commit.

**والأخطر** لو زوّدت تصليح على الفرع: الجديد بس هو اللي بييجي. زوّدنا صفحة بتستخدم [[gift.js]]:

~~~text git merge --no-edit feature/gift
Merge made by the 'ort' strategy.
 src/gift-page.js | 2 ++
 1 file changed, 2 insertions(+)
 create mode 100644 src/gift-page.js
~~~

merge نضيف! بس [[gift.js]] نفسه مش موجود:

~~~text node src/gift-page.js
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../src/gift.js' imported from .../src/gift-page.js
~~~

ولو التصليح كان في [[gift.js]] نفسه، هتاخد conflict من النوع اللي من غير علامات: [[src/gift.js deleted in HEAD and modified in feature/gift]].

---

## ٥. الحل: ارجع في الرجوع، وبعدين ادمج

~~~text git log --oneline --grep='^Revert "Merge' -1
eb66d76 Revert "Merge branch 'feature/gift'"
~~~

~~~bash
git revert --no-edit eb66d76        # الكود القديم رجع
git merge --no-edit feature/gift    # والتصليح الجديد دخل فوقه
node src/gift-page.js               # left: 100
~~~

~~~text التاريخ في الآخر
*   bf88372 Merge branch 'feature/gift'
|\  
| * 8cc2408 fix: gift limit
* | 9d1ae08 Reapply "Merge branch 'feature/gift'"
* | aa37a2b Revert "Merge branch 'feature/gift'"
* | c2e5427 Merge branch 'feature/gift'
|\| 
| * 5d117a1 feat: add gift cards
* | d3c0c88 refactor: rename applyCoupon to withCoupon
~~~

git بيسمّيها [[Reapply]] لوحده. والترتيب مهم: الـ revert **الأول**.

| الطريقة | إمتى | التمن |
|---|---|---|
| revert للـ revert، وبعدين merge | العادي. الفرع اتصلّح بـ commits جديدة | سطرين زيادة في التاريخ |
| إعادة بناء الفرع: [[git rebase --no-ff BASE]] | عايز الفرع كله يتراجع من جديد في PR نضيف | الـ commits هاشاتها بتتغيّر، ومحتاج [[push --force-with-lease]] على **الفرع** |
| فرع جديد و [[cherry-pick]] | هتاخد جزء من الميزة بس | الفرع القديم يتقفل |

الإعادة بالـ rebase: [[BASE]] هو الـ commit اللي الفرع طلع منه، و [[--no-ff]] بتجبره يعمل نسخ جديدة حتى لو مفيش داعي، فـ git ميعتبرهمش مدموجين:

~~~text git rebase --no-ff e233c3b على الفرع، ثم git merge feature/gift من main
Merge made by the 'ort' strategy.
 src/gift.js | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 src/gift.js
coupon.js
gift.js
price.js
search.js
~~~

---

## ٦. زر Revert على GitHub

زر Revert في PR مدموج بيفتح PR جديد فيه نفس فكرة [[revert -m 1]]. يعني نفس الفخ: لو عملت PR تاني من نفس الفرع هييجي ناقص. اعمل Revert للـ PR بتاع الـ revert الأول. ولو الـ PR كان **squash**، مفيش أب تاني أصلًا: [[git revert HASH]] عادي من غير [[-m]]، ومفيش المشكلة دي.

---

## ٧. نفس الفكرة من ناحية تانية

تغيير موجود في الفرعين، وإنت رجّعته عندك. الـ merge **هيرجّعه**:

~~~text main: cherry-pick للشحن وبعدها revert، ثم git merge hot
Merge made by the 'ort' strategy.
 src/ship.js | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 src/ship.js
~~~

الـ merge بيبص على الأصل وآخر الناحيتين بس. عندك: الملف مش موجود في الأصل ولا دلوقتي، يعني «متغيّرش». عندهم: اتضاف. فبيضيفه. لو شلت حاجة عن قصد، اعملها revert على الفرع التاني كمان.

## الخلاصة

- مترفعش: [[git reset --merge ORIG_HEAD]].
- اترفع: [[git revert -m 1 HASH]]، وبص على [[git show --stat]].
- هتدمجه تاني: revert للـ revert الأول.
- اكتب ده في رسالة الـ revert، عشان اللي هيدمج بعد شهر غالبًا مش إنت.`,
          deep: {
            why: R`الرجوع في merge هو أول حاجة بتتعمل وقت عطل، والناس متوترة. الغلط هنا بيبقى [[push --force]] على main، أو [[-m 2]]، أو أسوأ: رجوع صح، وبعد أسبوعين نص ميزة على الإنتاج ومحدش فاهم ليه.`,
            how: R`[[git reset]] بيحرّك اسم الفرع لـ commit قديم، فالـ merge بيخرج من التاريخ (ولسه في الـ reflog). [[git revert -m 1 M]] بيحسب الفرق من [[M]] لأبوه الأول، ويطبّقه كـ commit جديد، فالتاريخ بيزيد ومبينقصش. و [[git merge]] بيبدأ من merge base: أقرب commit مشترك. بعد أول merge، الـ merge base بقى آخر commit في الفرع، فأي حاجة قبله «معروفة»، حتى لو محتواها اتمسح بعدها. revert للـ revert بيرجّع المحتوى كـ commit جديد من عندنا، وده git بيشوفه.`,
            when: R`[[reset --merge]] أول ما تكتشف إنك دمجت الفرع الغلط. و [[revert -m 1]] وقت عطل على main: رجّع الأول، ودوّر على السبب براحتك. و [[rebase --no-ff]] لما الفرع محتاج مراجعة كاملة من جديد.`,
            mistakes: R`[[git reset --hard HEAD~1]] بعد fast-forward. و [[--hard]] وفيه شغل مش محفوظ. و [[-m 2]] بالغلط. وتعيد دمج الفرع من غير ما ترجّع الرجوع، وتشوف [[Merge made]] فتفتكره كامل. وتعمل reset لـ merge اترفع وبعدين [[git pull]]: هيرجعلك زي ما كان.`,
          },
          ref: [
            { t: "Pro Git: Advanced Merging (Undoing Merges)", url: "https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging#_undoing_merges" },
            { t: "git docs: How to revert a faulty merge", url: "https://github.com/git/git/blob/master/Documentation/howto/revert-a-faulty-merge.adoc" },
            { t: "git docs: git-revert -m", url: "https://git-scm.com/docs/git-revert#Documentation/git-revert.txt--mparent-number" },
            { t: "GitHub docs: Reverting a pull request", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/reverting-a-pull-request" },
          ],
          pre: ["git/git revert", "git/git reset", { to: "git/A..B و A...B و merge-base", why: R`الـ merge base هو سبب Already up to date` }],
          practice: [
            { lvl: 'سريع', t: R`اختار الأمر: (١) دمجت الفرع الغلط من دقيقة، ومفيش push، وعندك تعديل مش محفوظ. (٢) merge واقف بـ conflict ومش عايزه. (٣) merge اترفع والموقع وقع. (٤) squash merge اترفع. (٥) الـ merge كان fast-forward بخمس commits ومترفعش.`, done: R`خمس أوامر، وولا واحد فيهم force push.`, sol: R`1. [[git reset --merge ORIG_HEAD]]
2. [[git merge --abort]]
3. [[git revert -m 1 HASH]] وبعدها [[git push]].
4. [[git revert HASH]] من غير [[-m]]: الـ commit ليه أب واحد.
5. [[git reset --merge ORIG_HEAD]]. مش [[HEAD~1]]: دي هترجّع واحد من الخمسة.` },
            { lvl: 'تطبيق', t: R`زميلك كتب [[git revert -m 2 HEAD]] على merge بتاع [[feature/gift]] وعمل push، والموقع بقى من غير [[package.json]]. إيه اللي حصل؟ وصلّحها من غير force.`, done: R`main فيها كل شغلها، ومن غير gift.`, sol: R`[[-m 2]] قالت «خلّي حالة الأب التاني»: الفرع. فشال كل اللي main عملته من ساعة التفرّع (ملف [[package.json]]، وتغيير الاسم، والتقريب)، وساب الميزة اللي كان عايز يشيلها.

~~~bash
git merge --no-edit feature/gift && git revert --no-edit -m 2 HEAD    # الموقف
git revert --no-edit HEAD                 # الغي الرجوع الغلط: شغل main رجع
git revert --no-edit -m 1 HEAD~2          # الرجوع الصح في الـ merge نفسه
ls src package.json                       # من غير gift.js، و package.json موجود
~~~

[[HEAD~2]]: الـ merge بقى ورا commitين. والفحص اللي كان يمنعها: [[git show --stat]] بعد الـ revert وقبل الـ push. لو شايف ملفات مالهاش علاقة بالميزة، الرقم غلط.` },
            { lvl: 'تطبيق', t: R`القصة كاملة: ادمج [[feature/gift]] وارجع فيه بـ [[-m 1]]. على الفرع زوّد [[src/gift-page.js]] بيستورد [[useGift]]. ادمج تاني على طول. إيه اللي وقع؟ ارجع وادمج بالترتيب الصح.`, done: R`[[node src/gift-page.js]] بيطبع [[left: 100]].`, sol: R`~~~bash
git merge --no-edit feature/gift && git revert --no-edit -m 1 HEAD
git switch feature/gift
printf "import { useGift } from './gift.js'\nconsole.log('left:', useGift(300, { value: 200 }))\n" > src/gift-page.js
git add . && git commit -m "feat: gift page"
git switch main
git merge --no-edit feature/gift      # Merge made ... gift-page.js بس
node src/gift-page.js                 # ERR_MODULE_NOT_FOUND: gift.js
git reset --merge ORIG_HEAD           # ارجع، لسه مترفعش
git revert --no-edit HEAD             # HEAD هو commit الـ Revert
git merge --no-edit feature/gift
node src/gift-page.js                 # left: 100
~~~

المشكلة إن الدمج الأول **نجح**. مفيش حاجة في ناتج git تقولك إنه ناقص. العلامة الوحيدة: الملخص فيه ملف واحد والفرع فيه اتنين. بعد أي إعادة دمج اسأل [[git diff --stat main feature/gift -- src/gift.js src/gift-page.js]]: لازم يطلع فاضي. أو شغّل الاختبارات.` },
            { lvl: 'تطبيق', t: R`بدل revert للـ revert: ابني الفرع من جديد عشان يتراجع كله في PR نضيف. هات نقطة التفرّع بأمر، واعمل [[rebase --no-ff]]، وادمج. الهاش بتاع commit الميزة اتغيّر ولا لأ؟ وليه ده المطلوب؟`, done: R`الـ merge جاب [[gift.js]]، وهاش الـ commit غير [[5d117a1]].`, sol: R`نقطة التفرّع **قبل** الـ merge الأول. [[git merge-base main feature/gift]] دلوقتي هترجّع آخر الفرع نفسه (لأنه مدموج)، فهاتها من الأب الأول للـ merge:

~~~bash
m=$(git log --merges --format=%h -1 --grep="feature/gift")
base=$(git merge-base $m^1 $m^2)
git switch feature/gift
git rebase --no-ff $base
git log --oneline -2
git switch main && git merge --no-edit feature/gift
~~~

~~~text git rebase --no-ff ثم git log --oneline -2   (آخر سطرين)
f93e877 feat: add gift cards
e233c3b docs: explain coupons
~~~

الهاش اتغيّر ([[5d117a1]] بقى حاجة تانية) وده المطلوب: git بيعرف «مدموج» بالهاش، فالنسخة الجديدة بالنسباله شغل جديد.

لو الفرع مرفوع: [[git push --force-with-lease]] على الفرع بس. وقول لأي حد شغال عليه.` },
            { lvl: 'تحدي', t: R`main اترفع عليها: merge لـ [[feature/gift]]، وبعده commitين تانيين، والموقع وقع بسبب gift. اكتب الخطة كاملة كأوامر: من «أنهي merge؟» لحد «الميزة رجعت بعد أسبوع»، ومعاها فحص بعد كل خطوة، ونص رسالة الـ revert.`, done: R`الـ commitين التانيين لسه موجودين بعد الرجوع، والرسالة بتقول للي بعدك يعمل إيه.`, sol: R`~~~bash
# ١. أنهي merge؟
git fetch && git switch main && git pull --ff-only
git log --merges --first-parent --oneline -5
m=<hash>
git diff --stat $m^1 $m                  # ده اللي هيتشال: ملفات gift بس؟

# ٢. ارجع
git revert -m 1 $m                       # واكتب الرسالة اللي تحت
git show --stat                          # ملفات gift اتشالت، وبس
npm test && git push

# ٣. التصليح على الفرع (مش على main)
git switch feature/gift                  # commits التصليح والاختبار اللي كان ناقص

# ٤. بعد أسبوع
git switch main && git pull --ff-only
git revert --no-edit <hash of the revert>
git merge --no-ff --no-commit feature/gift
npm test && git merge --continue
git diff --stat $m^2 HEAD -- src/gift.js  # التصليح بس هو الفرق
~~~

~~~text رسالة الـ revert
Revert "Merge branch 'feature/gift'"

صفحة الدفع بترجّع 500 لأي طلب من غير كارت هدية.

This reverts commit <m>, reversing changes made to <m^1>.
قبل ما تدمج feature/gift تاني: git revert <الـ commit ده> الأول،
وإلا الدمج هييجي ناقص.
~~~

- **ليه revert مش reset؟** اترفع، وفوقه commitين لناس تانية.
- **الرجوع قبل التحقيق:** الموقع واقع. [[revert]] دقيقة، والتحقيق ساعة.
- الخطوات اللي فيها git هنا كلها اتجرّبت في الدرس والمشروع [[undo-merge.sh]] بيعمل ١ و ٢ لوحده. [[npm test]] مكانها اختبار مشروعك.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > a; echo m > mine; git add .; git commit -qm base
git switch -q -c feat; echo g > gift; git add .; git commit -qm gift; git switch -q main; echo 2 > a; git commit -qam main2
git merge -q --no-edit feat; echo edit >> mine; git reset -q --merge ORIG_HEAD; git status -s; git log -1 --format=%s; git restore mine
git merge -q --no-edit feat; git revert HEAD > /dev/null 2>&1; echo "no -m: $?"
git revert --no-edit -m 1 HEAD > /dev/null; ls | tr '\n' ' '; echo
git merge feat
git switch -q feat; echo p > page; git add .; git commit -qm page; git switch -q main
git merge -q --no-edit feat; ls | tr '\n' ' '; echo; git reset -q --hard ORIG_HEAD
git revert --no-edit HEAD > /dev/null; git merge -q --no-edit feat; ls | tr '\n' ' '; echo
git switch -q -c x main; git switch -q -c y; git commit -q --allow-empty -m 1; git commit -q --allow-empty -m 2; git switch -q x
git merge -q y; git reset -q --hard HEAD~1; git rev-list --count main..x`, expect: [R` M mine`, R`main2`, R`no -m: 128`, R`a mine `, R`Already up to date.`, R`a mine page `, R`a gift mine page `, R`1`] },
          ],
        },

        {
          cmd: "git merge-file و merge drivers",
          title: "علّم git يدمج ملفات معينة بطريقتك: CHANGELOG و package.json وملف الإعدادات",
          learn: R`تدمج تلات ملفات بأمر واحد حتى من غير ريبو، وتخلّي CHANGELOG ميعملش conflict، وتكتب أداة صغيرة git بيناديها لنوع ملفات معيّن، وتعرف الفخ اللي بيخلي [[merge=ours]] مبيحميش ملفك.`,
          out: R`فرعين زوّدوا سطر في CHANGELOG واندمجوا من غير conflict، وملف [[VERSION]] خد الأعلى لوحده.`,
          desc: R`فيه ملفات بتخبط كل أسبوع وحلّها واحد في كل مرة: CHANGELOG خد السطرين، ورقم النسخة خد الأعلى. ده شغل ميتعملش بالإيد.

[[git merge-file]] هو الجزء الصغير اللي بيدمج ملف واحد: أصل وناحيتين. و**merge driver** معناه إنك تقول لـ git: الملفات دي متستخدمش فيها طريقتك، شغّل الأمر ده. سطر في [[.gitattributes]] بيقول **أنهي ملفات**، وسطر في الـ config بيقول **أنهي أمر**.`,
          example: R`git merge-file -p mine.js base.js theirs.js
echo 'CHANGELOG.md merge=union' >> .gitattributes
echo 'VERSION merge=vmax' >> .gitattributes
git config merge.vmax.name "highest version wins"
git config merge.vmax.driver 'sh tools/version-max.sh %O %A %B'
git check-attr merge CHANGELOG.md VERSION`,
          lines: [
            R`ادمج تغييرات [[theirs]] و [[mine]] عن [[base]] واطبع الناتج. من غير [[-p]] بيكتب فوق أول ملف.`,
            R`في الملف ده، لو الناحيتين زوّدوا سطور خد الاتنين من غير ما تقف. جاهزة جوه git.`,
            R`وملف النسخة ليه driver بتاعنا اسمه [[vmax]].`,
            R`اسم مفهوم للـ driver، للقراية بس.`,
            R`الأمر نفسه. [[%O]] الأصل، و [[%A]] بتاعتك، و [[%B]] بتاعتهم: ملفات مؤقتة git بيجهّزها.`,
            R`اتأكد: أنهي driver هيشتغل على كل ملف؟`,
          ],
          try: R`في ريبو تجربة: CHANGELOG فيه سطر، وفرعين كل واحد زوّد سطر في نفس المكان. ادمج مرة عادي، ومرة بعد [[merge=union]]. السطرين ترتيبهم إيه؟ وجرّب نفس الخيار على ملف كود وشوف ليه فكرة وحشة.`,
          sol: R`الأولى CONFLICT، والتانية [[Merge made by the 'ort' strategy.]] والسطرين جوه: بتاعك الأول وبعدين بتاعهم.

على كود، [[union]] بيحط السطرين ورا بعض حتى لو كانوا **بدائل**: اتنين [[return]]، أو مفتاح مكرر في JSON. مفيش conflict، والملف بايظ. [[union]] للقوايم اللي كل سطر فيها مستقل بنفسه، وبس.`,
          teach: R`## ١. [[git merge-file]]: الدمج من غير ريبو

بياخد تلات ملفات بالترتيب: **بتاعتك، الأصل، بتاعتهم**. الأصل في النص.

~~~text git merge-file -p mine.js base.js theirs.js   (رقم الخروج 1)
const TAX = 0.14

export function total(items, member) {
    let sum = 0
    for (const i of items) sum += i.price * i.qty
<<<<<<< ../mine.js
    return Math.round(sum * (1 + TAX) * 4) / 4
=======
    const off = member ? 0.05 : 0
    return Math.round(sum * (1 - off) * (1 + TAX) * 100) / 100
>>>>>>> ../theirs.js
}
~~~

| الأمر | بيعمل |
|---|---|
| [[git merge-file -p]] | يطبع الناتج. من غيرها **بيكتب فوق أول ملف** |
| [[git merge-file -L main -L base -L feature]] | أسامي تظهر في العلامات بدل أسامي الملفات، بنفس الترتيب |
| [[git merge-file --ours]] | في الحتة الواقفة خد بتاعتك، والباقي يندمج عادي |
| [[git merge-file --theirs]] | في الحتة الواقفة خد بتاعتهم |
| [[git merge-file --union]] | خد الاتنين ورا بعض |
| [[git merge-file --zdiff3]] | العلامات ومعاها الأصل |
| [[git merge-file --object-id]] | بدل ملفات، ياخد هاشات أو [[:1:file]] أو [[main:file]]. من Git 2.43 |

رقم الخروج هو **عدد** الحتت الواقفة: صفر نضيف، و ٢ يعني حتتين. ولو ملف مش موجود بيرجّع ٢٥٥.

| إمتى تحتاجه | مثال |
|---|---|
| ملف برة git | إعدادات سيرفر: نسختك المعدّلة، والأصلية، والجديدة اللي نزلت مع التحديث |
| حتة واحدة في conflict | تاخد ناحيتك في الواقف بس (درس «git show :1:») |
| جوه driver أو mergetool | ترجع للدمج العادي لما أداتك متعرفش |

---

## ٢. [[merge=union]]: لـ CHANGELOG

كل فرع بيزوّد سطر في أول القايمة، فكل merge بيقف:

~~~text git merge feature/a
Auto-merging CHANGELOG.md
CONFLICT (content): Merge conflict in CHANGELOG.md
Automatic merge failed; fix conflicts and then commit the result.
~~~

~~~bash
echo 'CHANGELOG.md merge=union' > .gitattributes
git add .gitattributes && git commit -m "chore: union changelog"
~~~

~~~text git merge --no-edit feature/a ثم cat CHANGELOG.md
Auto-merging CHANGELOG.md
Merge made by the 'ort' strategy.
 CHANGELOG.md | 1 +
 1 file changed, 1 insertion(+)
# Changelog

- wallet
- gift cards
- search
~~~

القيم الجاهزة اللي مش محتاجة config:

| في [[.gitattributes]] | بيعمل |
|---|---|
| [[*.md merge=union]] | سطور الناحيتين، من غير علامات. الوثائق بتحذّر: الترتيب مش مضمون، فراجع الناتج |
| [[*.lock merge=binary]] أو [[*.lock -merge]] | يقف دايمًا، ويسيب نسختك من غير ما يكتب علامات جواها |
| [[*.js merge=text]] | الطريقة العادية، لو قاعدة أعم غيّرتها |

[[-merge]] مفيدة لملف متولّد ضخم: بدل ٣٠٠ علامة جواه، ملف سليم و [[UU]] واحدة، وإنت بتعيد توليده.

---

## ٣. driver بتاعك

ملف [[VERSION]] فيه رقم بس، والأعلى يكسب دايمًا:

~~~bash tools/version-max.sh
#!/bin/sh
# version-max.sh %O %A %B: ملف فيه رقم نسخة بس. الأعلى يكسب
top=$(cat "$2" "$3" | sort -t. -k1,1n -k2,2n -k3,3n | tail -1)
echo "$top" > "$2"
~~~

~~~bash
echo 'VERSION merge=vmax' >> .gitattributes               # بيتعمله commit
git config merge.vmax.name "highest version wins"         # على جهازك
git config merge.vmax.driver 'sh tools/version-max.sh %O %A %B'
~~~

~~~text عندك 1.9.5 وعندهم 1.10.0: git merge va; cat VERSION
Auto-merging VERSION
Merge made by the 'ort' strategy.
 VERSION | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
1.10.0
~~~

(ترتيب أبجدي كان هيقول 1.9.5 أعلى. عشان كده [[sort -n]] على كل جزء.)

| في الأمر | git بيحط مكانه |
|---|---|
| [[%O]] | ملف مؤقت بالأصل |
| [[%A]] | ملف مؤقت بنسختك. **والناتج لازم يتكتب فيه** |
| [[%B]] | ملف مؤقت بنسختهم |
| [[%P]] | اسم الملف الحقيقي في المشروع، للرسايل |
| [[%L]] | طول علامات الـ conflict (٧ في العادي) |

الاتفاق: اكتب الناتج في [[%A]] واخرج بصفر. أي رقم تاني = conflict، والملف يفضل واقف.

| الإعداد | معناه |
|---|---|
| [[merge.vmax.name]] | وصف للبني آدمين |
| [[merge.vmax.driver]] | الأمر اللي بيتشغّل |
| [[merge.vmax.recursive]] | أنهي driver يُستخدم لما git يدمج **الأصول نفسها** (لما يبقى للفرعين كذا أصل مشترك). حط [[binary]] لو الـ driver بتاعك بيسأل المستخدم. نادرًا هتحتاجها |

---

## ٤. [[merge=ours]]: خلّي ملف الإعدادات بتاعي

فرع [[staging]] ليه [[app.conf]] بعنوان سيرفر مختلف، وكل merge من main بيخبط. كتاب Pro Git بيقترح:

~~~bash
echo 'app.conf merge=ours' >> .gitattributes
git config merge.ours.driver true
~~~

الأمر [[true]] مبيعملش حاجة ويخرج بصفر، يعني «[[%A]] زي ما هو تمام».

~~~text git merge --no-edit main; cat app.conf
Auto-merging app.conf
Merge made by the 'ort' strategy.
API=https://staging.example.com
~~~

فيه فخين:

**الأول: نسيت سطر الـ config.** [[ours]] مش driver جاهز (اللي جاهز: text و binary و union). من غير تعريفه git بيرجع للطريقة العادية **ومن غير أي كلمة**:

~~~text git merge --no-edit main   (.gitattributes بس)
Auto-merging app.conf
CONFLICT (content): Merge conflict in app.conf
Automatic merge failed; fix conflicts and then commit the result.
~~~

وده هيحصل عند كل زميل جديد، لأن الـ config مبيتنقلش مع الـ clone.

**التاني، وهو الأخطر:** الـ driver بيتنادى لما **الناحيتين** غيّروا الملف. لو إنت ملمستوش من آخر merge وهمّ غيّروه، git بياخد بتاعهم من غير ما يسأل حد:

~~~text git merge --no-edit main; cat app.conf   (الفرع ده معدّلش app.conf)
Merge made by the 'ort' strategy.
 app.conf | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
API=https://api.example.com
TIMEOUT=9
~~~

يعني [[merge=ours]] **مش قفل**. لملف لازم يختلف بين البيئات: متخليهوش ملف واحد في الفرعين. اعمل [[app.staging.conf]] و [[app.prod.conf]]، أو متغيرات بيئة.

---

## ٥. الـ driver وقع؟

أداة مش متسطّبة أو فيها خطأ:

~~~text git merge feature/menu   (الأمر في الـ config مش موجود)
nosuchtool .merge_file_x6x3VS: line 1: nosuchtool: command not found
Auto-merging src/nav.js
CONFLICT (content): Merge conflict in src/nav.js
Automatic merge failed; fix conflicts and then commit the result.
~~~

بيبان **conflict عادي**. بس الملف مفيهوش علامات: فيه نسختك زي ما هي. لو شفت [[UU]] ومفيش [[<<<<<<<]] جواه، وهو مش صورة: [[git check-attr merge FILE]] وشوف فيه driver ولا لأ. (عشان كده [[json-merge]] في المشروع الكبير بيرجع لـ [[git merge-file]] لو وقع.)

ومكان التشغيل: الأمر بيشتغل من أول فولدر في المشروع، فالمسار [[tools/...]] شغال من أي مكان. ومنصات الاستضافة مبتشغّلش drivers بتاعتك في زر الدمج.

## الخلاصة

- قوايم كل سطر فيها لوحده: [[merge=union]].
- ملف متولّد: [[-merge]] وابنيه تاني.
- قاعدة ثابتة: driver من سطرين، والـ config عند كل واحد.
- [[merge=ours]] مبيحميش ملف إنت ملمستوش.`,
          deep: {
            why: R`الـ conflict اللي حلّه واحد كل مرة هو أخطر نوع: بتحله وإنت سرحان، ومرة من عشرين بتمسح سطر حد. لما القاعدة تتكتب مرة واحدة، الآلة بتطبّقها بنفس الدقة كل مرة، وانت بتركّز في اللي محتاج تفكير.`,
            how: R`لما [[ort]] يلاقي ملف اتغيّر في الناحيتين، بيسأل [[.gitattributes]]: الملف ده ليه [[merge]] إيه؟ لو مفيش، بيشغّل الدمج العادي، وهو نفس الكود اللي ورا [[git merge-file]]. لو ليه اسم، بيدوّر على [[merge.<name>.driver]] في الـ config، ويكتب النسخ التلاتة في ملفات مؤقتة، ويشغّل الأمر، ويقرا [[%A]] ورقم الخروج. ولو الملف اتغيّر في ناحية واحدة بس، مفيش دمج على مستوى الملف من الأساس، فمفيش سؤال ومفيش driver. ونفس الـ drivers بتشتغل في [[rebase]] و [[cherry-pick]] و [[revert]].`,
            when: R`[[union]] لـ CHANGELOG وقوايم الترجمة سطر بسطر. driver لـ [[package.json]] وأرقام النسخ والملفات اللي ليها أداة دمج جاهزة. و [[git merge-file]] في سكربتات التحديث: عندك إعدادات معدّلة وجالك الأصل الجديد.`,
            mistakes: R`[[merge=union]] على JSON أو كود. وتكتب [[merge=ours]] وتنسى [[merge.ours.driver]]. وتفتكرها بتقفل الملف. وتنسى [[-p]] فملفك يتكتب فوقه. وتلخبط ترتيب [[merge-file]] فتحط الأصل الأول: الناتج هيبقى معكوس ومن غير خطأ.`,
          },
          ref: [
            { t: "git docs: git-merge-file", url: "https://git-scm.com/docs/git-merge-file" },
            { t: "git docs: gitattributes (Performing a three-way merge)", url: "https://git-scm.com/docs/gitattributes#_performing_a_three_way_merge" },
            { t: "Pro Git: Git Attributes (Merge Strategies)", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Attributes#_merge_strategies" },
          ],
          pre: [{ to: "git/git merge -X و -s", why: R`[[-X ours]] و [[-s ours]] حاجة، و [[merge=ours]] حاجة تالتة` }, { to: "git/git show :1: و zdiff3 و log --merge", why: R`الأصل والناحيتين` }],
          practice: [
            { lvl: 'سريع', t: R`سطر في [[.gitattributes]] لكل حالة، وقول محتاج config ولا لأ: (١) [[CHANGELOG.md]]. (٢) [[dist/app.min.js]] متولّد ومش عايز علامات جواه. (٣) [[VERSION]] بالـ driver بتاعك [[vmax]]. (٤) كل ملفات [[locales/*.txt]]، سطر لكل كلمة. وإزاي تتأكد إن السطر اتقرا؟`, done: R`أربع سطور، وواحد بس منهم محتاج config.`, sol: R`~~~text .gitattributes
CHANGELOG.md     merge=union
dist/app.min.js  -merge
VERSION          merge=vmax
locales/*.txt    merge=union
~~~

[[vmax]] بس اللي محتاج [[merge.vmax.driver]].

~~~bash
git check-attr merge CHANGELOG.md VERSION dist/app.min.js
~~~

لو طلع [[unspecified]]، النمط مش ماسك الملف. وأول ما الناس تبطّل ترفع [[dist/]] أصلًا، السطر التاني ملوش لازمة.` },
            { lvl: 'تطبيق', t: R`برة أي ريبو: عندك [[nginx.conf]] معدّل منك، و [[nginx.conf.default]] القديم اللي نزل مع البرنامج، و [[nginx.conf.new]] بتاع التحديث. إنت غيّرت الـ port، والتحديث زوّد سطر [[gzip]]. اعمل ملف فيه الاتنين، من غير ما تكتب فوق ملفك.`, done: R`الناتج فيه الـ port بتاعك وسطر [[gzip]]، ورقم الخروج صفر، وملفك الأصلي متغيّرش.`, sol: R`~~~bash
printf 'worker 4;\nlisten 80;\nroot /www;\nindex index.html;\nlog on;\n' > nginx.conf.default
sed 's/listen 80/listen 8080/' nginx.conf.default > nginx.conf
printf 'worker 4;\nlisten 80;\nroot /www;\nindex index.html;\nlog on;\ngzip on;\n' > nginx.conf.new
git merge-file -p nginx.conf nginx.conf.default nginx.conf.new > merged.conf; echo $?
cat merged.conf
~~~

~~~text الناتج
0
worker 4;
listen 8080;
root /www;
index index.html;
log on;
gzip on;
~~~

الترتيب: **بتاعتك، الأصل، الجديدة**. لو الرقم مش صفر، ده عدد الحتت اللي محتاجة إيدك، وهتلاقيها بعلاماتها في [[merged.conf]].

دي نفس فكرة اللي بيعمله مدير الحزم لما يسألك «keep or replace your config؟»، بس من غير ما تخسر أي ناحية.` },
            { lvl: 'تطبيق', t: R`زميلك عمل [[merge=ours]] لـ [[app.conf]] على [[staging]]، وشغال عنده. إنت عملت clone ودمجت main، وجالك conflict. وبعد ما صلّحته، في merge تاني عنوان سيرفر الإنتاج دخل [[staging]] من غير أي conflict. اشرح المرتين، واقترح تصميم مبيقعش في أي واحدة.`, done: R`سببين مختلفين، وحل مالوش علاقة بالـ drivers.`, sol: R`**المرة الأولى:** [[.gitattributes]] وصلك مع الـ clone، بس [[merge.ours.driver]] في الـ config بتاعه هو. git ملقاش الاسم، فدمج بالطريقة العادية من غير ما يقول. الحل: [[git config merge.ours.driver true]] عند كل واحد.

**المرة التانية:** الملف اتغيّر في main بس من آخر merge. ناحية واحدة = مفيش دمج ومفيش driver = خد الجديد.

**التصميم:** ملفين بدل ملف بمحتوى مختلف:

~~~text
config/app.prod.conf
config/app.staging.conf
~~~

والبرنامج يختار بمتغير بيئة ([[APP_ENV=staging]]). الملفين موجودين في كل الفروع وبنفس المحتوى، فمفيش حاجة تخبط.

لو لازم تمشي بالموجود دلوقتي: [[git merge --no-ff --no-commit main]]، وبعدها [[git checkout HEAD -- app.conf]]، وبعدها [[git merge --continue]]. دي بتحميه في الحالتين.` },
            { lvl: 'تطبيق', t: R`شخّص: [[git status]] بيقول [[UU src/nav.js]]، والملف مفيهوش ولا علامة، و [[git diff --check]] ساكت. إيه الاحتمالات؟ وإزاي تعرف أنهي واحد، وتطلّع العلامات عشان تحل؟`, done: R`أمر [[check-attr]]، وبعده أمر بيكتب ملف بعلامات.`, sol: R`الاحتمالات: الملف عليه [[-merge]] أو [[merge=binary]]، أو driver وقع.

~~~bash
git check-attr merge src/nav.js
git config --get-regexp '^merge\..*\.driver'
~~~

- [[merge: unset]] أو [[binary]]: مقصودة. خد ناحية أو ولّد الملف.
- اسم driver: شغّل الأمر بتاعه بإيدك وشوف الخطأ. [[command not found]]؟ سطّب الأداة.

ولو عايز العلامات حالًا من غير ما تصلّح الـ driver:

~~~bash
git merge-file -p --object-id :2:src/nav.js :1:src/nav.js :3:src/nav.js > src/nav.js
~~~

(Git 2.43 أو أحدث.) الغلط الخطير: تشوف الملف سليم فتعمل [[git add]]. ده **نسختك إنت** بس، وشغلهم هيترمي.` },
            { lvl: 'تحدي', t: R`driver اسمه [[sorted]] لملف [[words.txt]] (كلمة في كل سطر، مترتبة ومن غير تكرار): الناتج كل الكلمات اللي في الناحيتين، ناقص أي كلمة **ناحية مسحتها**. [[union]] مش كفاية: بيرجّع الممسوح لو جنبه إضافة، ومبيرتّبش.`, done: R`الأصل a b c، وإنت مسحت b وزوّدت d، وهمّ زوّدوا aa: الناتج a aa c d.`, sol: R`~~~bash tools/sorted-merge.sh
#!/bin/sh
# sorted-merge.sh %O %A %B: قايمة كلمات مترتبة. اللي اتضاف يدخل، واللي اتمسح في أي ناحية يتشال
LC_ALL=C; export LC_ALL
t=$(mktemp -d) || exit 2
trap 'rm -rf "$t"' EXIT
sort -u "$1" > "$t/o"; sort -u "$2" > "$t/a"; sort -u "$3" > "$t/b"
comm -12 "$t/a" "$t/b" > "$t/both"
sort -u "$t/a" "$t/b" > "$t/any"
comm -13 "$t/o" "$t/any" > "$t/new"          # مكنش في الأصل: اتضاف
sort -u "$t/both" "$t/new" > "$2"
~~~

~~~bash
echo 'words.txt merge=sorted' >> .gitattributes
git config merge.sorted.name "sorted word list"
git config merge.sorted.driver 'sh tools/sorted-merge.sh %O %A %B'
~~~

~~~text git merge --no-edit feat; cat words.txt
Auto-merging words.txt
Merge made by the 'ort' strategy.
 words.txt | 1 +
 1 file changed, 1 insertion(+)
a
aa
c
d
~~~

القاعدة لكل كلمة لوحدها، ونفس قاعدة git:
- في الناحيتين: تفضل.
- في ناحية واحدة **ومكنتش في الأصل**: اتضافت، تدخل.
- في ناحية واحدة **وكانت في الأصل**: التانية مسحتها، تتشال.

[[comm]] بيقارن ملفين مترتبين: [[-12]] المشترك، و [[-13]] اللي في التاني بس. ومن غير conflict خالص، لأن كلمة يا موجودة يا لأ.

**[[LC_ALL=C]]:** عشان الترتيب يبقى واحد على كل الأجهزة. من غيرها لينكس وماك ممكن يرتّبوا الحروف الكبيرة والصغيرة بشكل مختلف، فكل merge يقلب الملف.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'a\n1\nb\n' > base; printf 'a\n2\nb\n' > mine; printf 'a\n3\nb\n' > theirs
git merge-file -p mine base theirs > out; echo "count=$?"; git merge-file -p --union mine base theirs | tr '\n' ' '; echo
git merge-file -p -L A -L B -L C mine base theirs | grep -E '^(<<<|>>>)'; rm base mine theirs out
printf '%s\n' '#!/bin/sh' 'cat "$2" "$3" | sort -t. -k1,1n -k2,2n -k3,3n | tail -1 > "$2.n" && cat "$2.n" > "$2" && rm "$2.n"' > vmax.sh
printf '# log\n- one\n' > LOG; echo 1.9.0 > VERSION; echo prod > conf
printf 'LOG merge=union\nVERSION merge=vmax\nconf merge=ours\n' > .gitattributes; git add .; git commit -qm base
git config merge.vmax.driver 'sh vmax.sh %O %A %B'; git config merge.ours.driver true
git switch -q -c feat; printf '# log\n- two\n- one\n' > LOG; echo 1.10.0 > VERSION; echo prod2 > conf; git commit -qam feat
git switch -q main; git branch lazy; printf '# log\n- three\n- one\n' > LOG; echo 1.9.5 > VERSION; echo staging > conf; git commit -qam main2
git merge -q --no-edit feat > /dev/null; echo "merge=$?"; tr '\n' ' ' < LOG; echo; cat VERSION; cat conf
git switch -q lazy; git commit -q --allow-empty -m other; git merge -q --no-edit feat; echo "one side: $(cat conf)"
git check-attr merge LOG`, expect: [R`count=1`, R`a 2 3 b `, R`<<<<<<< A`, R`>>>>>>> C`, R`merge=0`, R`- three - two - one`, R`1.10.0`, R`staging`, R`one side: prod2`, R`LOG: merge: union`] },
          ],
        },

        {
          cmd: "git read-tree --prefix و merge -X subtree",
          title: "مشروع جوه مشروع بتاريخه: subtree merging و [[git subtree]]",
          learn: R`تدخّل مكتبة كاملة كفولدر جوه مشروعك من غير submodule، وتحدّثها بـ merge عادي حتى لو عدّلت فيها، وترجّع تعديلك لأصحابها، وتجمع مشروعين في ريبو واحد من غير ما تاريخ أي واحد يضيع.`,
          out: R`[[lib/money/]] جوه [[shop]] ملفات عادية، اللي يعمل clone مش محتاج أي خطوة زيادة، والتحديث الجاي بيدخل بـ [[git merge]].`,
          desc: R`مكتبة في ريبو تاني، وعايزها **جوه** مشروعك، ومحتاج تاخد تحديثاتها بعدين. الـ submodule بيحط مؤشر بس، وكل واحد لازم يعمل [[git submodule update]]. الـ subtree بيحط **الملفات نفسها** في فولدر، وتاريخ المكتبة بيبقى فرع في تاريخك.

هتعملها الأول بأوامر git الأساسية ([[read-tree --prefix]] و [[merge -X subtree]]) عشان تفهم، وبعدين بالأمر الجاهز [[git subtree]].`,
          example: R`git remote add money ../money && git fetch --no-tags money
git merge -s ours --no-commit --allow-unrelated-histories money/main
git read-tree --prefix=lib/money/ -u money/main
git commit -m "Add money 1.0 as lib/money"
git fetch money && git merge -X subtree=lib/money money/main
git subtree pull --prefix=lib/money ../money main --squash`,
          lines: [
            R`المكتبة remote زي أي remote. [[--no-tags]] عشان [[v1.0]] بتاعتها متخبطش في بتاعتك.`,
            R`جهّز merge commit يربط التاريخين، ومن غير ما ياخد ملفاتهم في الـ root.`,
            R`حط ملفاتهم في [[lib/money/]]، في الـ index وعلى الديسك.`,
            R`سجّل: commit بأبّين، main بتاعتك و main بتاعتهم.`,
            R`نزل تحديث؟ ادمجه، وقول لـ git إن ملفاتهم عندك تحت الفولدر ده.`,
            R`نفس التحديث بالأمر الجاهز، ومضغوط في commit واحد.`,
          ],
          try: R`اعمل ريبو [[money]] بالسكربت اللي تحت، ودخّله في [[lib/money]] بالأربع أوامر. بعدين زوّد سطر في [[money.js]] في الريبو الأصلي، وهاته. ملفات [[README.md]] بتاعتك اتلمست؟`,
          sol: R`~~~bash
sh ../money.sh
git remote add money ../money && git fetch --no-tags money
git merge -s ours --no-commit --allow-unrelated-histories money/main
git read-tree --prefix=lib/money/ -u money/main
git commit -m 'Add money 1.0 as lib/money'
(cd ../money && echo "export const usd = n => '\$' + n" >> money.js && git commit -qam "money 1.1: usd")
git fetch money && git merge --no-edit -X subtree=lib/money money/main
git show --stat
~~~

لأ: التغيير الوحيد في [[lib/money/money.js]]. ملف [[README.md]] بتاع المكتبة راح [[lib/money/README.md]].`,
          teach: R`## المعمل: مكتبة صغيرة في ريبو تاني

~~~bash money.sh   (جنب make.sh، وشغّله من جوه shop)
#!/bin/sh
# شغّله جوه shop: بيعمل ريبو تاني جنبه اسمه money (مكتبة صغيرة)
set -e
cd .. && git init -q -b main money && cd money
git config core.autocrlf false
git config user.name Mona; git config user.email mona@example.com
at() { export GIT_AUTHOR_DATE="$1T10:00:00+0200" GIT_COMMITTER_DATE="$1T10:00:00+0200"; }
at 2026-11-10
echo "# money" > README.md
echo "export const egp = n => n + ' EGP'" > money.js
git add . && git commit -q -m "money 1.0"
git log --oneline
~~~

~~~text sh ../money.sh
17b1a45 money 1.0
~~~

## ١. ليه مش merge عادي؟

~~~text git merge money/main
fatal: refusing to merge unrelated histories
~~~

الريبوهين مفيش بينهم أي commit مشترك. ولو قلتله «عادي» بـ [[--allow-unrelated-histories]]:

~~~text git status -s
AA README.md
A  money.js
~~~

ملفات المكتبة نزلت في الـ **root**، والـ README بيخبط في بتاعك. محتاجين ننقلهم فولدر وهما داخلين.

---

## ٢. [[git read-tree --prefix]]: حط شجرة جوه فولدر

~~~text git merge -s ours --no-commit --allow-unrelated-histories money/main
Automatic merge went well; stopped before committing as requested
~~~

~~~text git read-tree --prefix=lib/money/ -u money/main ثم git status -s
A  lib/money/README.md
A  lib/money/money.js
~~~

~~~text git commit ثم git log --oneline --graph -3
[main 6cce7ac] Add money 1.0 as lib/money
*   6cce7ac Add money 1.0 as lib/money
|\  
| * 17b1a45 money 1.0
* d3c0c88 refactor: rename applyCoupon to withCoupon
~~~

خطوتين: [[-s ours]] عمل الأبّين ومخدش ملفات (درس «git merge -X و -s»)، و [[read-tree]] جاب الملفات في مكانها.

[[git read-tree]] بيقرا شجرة ملفات ويحطها في الـ index:

| الأمر | بيعمل |
|---|---|
| [[git read-tree --prefix=lib/money/ TREE]] | يزوّد الشجرة تحت الفولدر ده ويسيب الباقي. بيرفض لو الفولدر موجود |
| [[git read-tree -u]] | ومع الـ index، اكتب الملفات على الديسك. من غيرها الملفات تبان ممسوحة |
| [[git read-tree -m TREE]] | بدّل الـ index كله بالشجرة، مع الحفاظ على معلومات الملفات اللي متغيّرتش |
| [[git read-tree --reset TREE]] | زي [[-m]]، بس بيرمي أي حاجة واقفة أو متعدّلة. مع [[-u]] يبقى زي [[git reset --hard]]: **بيمسح شغلك** |

تاني مرة على نفس الفولدر:

~~~text git read-tree --prefix=lib/money/ -u money/main
error: Entry 'lib/money/README.md' overlaps with 'lib/money/README.md'.  Cannot bind.
~~~

ده للإضافة أول مرة بس. التحديث بـ merge.

---

## ٣. التحديث: [[git merge -X subtree=lib/money]]

المكتبة نزّلت ١٫١:

~~~text git fetch money && git merge --no-edit -X subtree=lib/money money/main
Merge made by the 'ort' strategy.
 lib/money/money.js | 1 +
 1 file changed, 1 insertion(+)
~~~

merge عادي بكل اللي تعرفه عنه: لو إنت عدّلت المكتبة جوه مشروعك وهمّ عدّلوا نفس السطر، هتاخد conflict عادي وتحلّه:

~~~text cat lib/money/money.js   (إنت عرّبت العملة، وهمّ زوّدوا usd)
<<<<<<< HEAD
export const egp = n => n + ' ج.م'
=======
export const egp = n => n + ' EGP'
export const usd = n => '$' + n
>>>>>>> money/main
~~~

| الأمر | الفرق |
|---|---|
| [[git merge -X subtree=lib/money]] | إنت بتقول الفولدر فين. **دي اللي تستخدمها** |
| [[git merge -s subtree]] | git بيخمّن الفولدر من شبه الملفات. ممكن يخمّن غلط |
| زوّد [[--squash]] | تحديث المكتبة commit واحد من غير تاريخها |

عايز تعرف إنت مختلف عنهم في إيه؟ [[git diff]] عادي مش هينفع لأن المسارات مختلفة. قارن **الفولدر** بالشجرة:

~~~text git diff-tree -p money/main HEAD:lib/money
diff --git a/money.js b/money.js
index 965b771..2c300eb 100644
--- a/money.js
+++ b/money.js
@@ -1,2 +1 @@
 export const egp = n => n + ' EGP'
-export const usd = n => '$' + n
~~~

[[git diff-tree --patch]] (أو [[-p]]) بيقارن شجرتين مباشرة، و [[HEAD:lib/money]] هي الشجرة اللي جوه الفولدر بس.

---

## ٤. فخ الـ squash من أول مرة

لو دخّلت المكتبة من غير merge (نسخ ولزق، أو [[read-tree]] و commit عادي)، مفيش أصل مشترك:

~~~text git merge --squash -X subtree=lib/money money/main
fatal: refusing to merge unrelated histories
~~~

ومع [[--allow-unrelated-histories]] كل ملف متغيّر هيبقى [[CONFLICT (add/add)]]، في **كل** تحديث. يا تربط التاريخ من الأول زي القسم التاني، يا تستخدم الأمر الجاي اللي بيفتكر لوحده.

---

## ٥. [[git subtree]]: نفس الفكرة جاهزة

~~~text git subtree add --prefix=lib/money ../money main --squash
git fetch ../money main
From ../money
 * branch            main       -> FETCH_HEAD
Added dir 'lib/money'
~~~

~~~text git subtree pull --prefix=lib/money ../money main --squash -m 'money 1.1' ثم git log --oneline --graph -4
*   d0ac52b money 1.1
|\  
| * b73b30b Squashed 'lib/money/' changes from 17b1a45..735a723
* | 307be65 Merge commit '2c676d9e2ecd0b8f23c8358923f72eeb5c341420' as 'lib/money'
~~~

بيكتب في رسالة الـ commit وصل لفين، وده اللي بيخلي [[--squash]] يشتغل كل مرة:

~~~text git log -1 --format=%b HEAD^2
735a723 money 1.1: usd

git-subtree-dir: lib/money
git-subtree-split: 735a723fbd2131baf28ac5e4f35939696a00bdf9
~~~

متعدّلش الرسالة دي ومتعملش squash أو rebase للـ commits دي.

| الأمر | بيعمل |
|---|---|
| [[git subtree add]] | يدخّل المكتبة أول مرة |
| [[git subtree pull]] | يجيب التحديثات |
| [[git subtree split -b NAME]] | يطلّع فرع فيه **تاريخ الفولدر ده بس**، كأنه ريبو لوحده |
| [[git subtree push]] | split و push في أمر واحد: يبعت تصليحك لأصحاب المكتبة |

عدّلت في [[lib/money]] وعايز ترجّع التعديل ليهم:

~~~text git subtree split --prefix=lib/money -b money-fixes ثم git log --oneline money-fixes; git ls-tree --name-only money-fixes
1b2c4d0 fix: arabic currency
735a723 money 1.1: usd
17b1a45 money 1.0
README.md
money.js
~~~

المسارات رجعت من غير [[lib/money]]، والتاريخ متصل بتاريخهم. ابعته PR.

[[git subtree]] سكربت بييجي مع git في ويندوز و Ubuntu (جرّبته في الاتنين). لو مش عندك هيقول [[git: 'subtree' is not a git command]].

---

## ٦. subtree ولا submodule ولا npm؟

| | subtree | submodule | مدير حزم |
|---|---|---|---|
| اللي بيعمل clone | مفيش حاجة زيادة | [[git clone --recurse-submodules]] | [[npm install]] |
| الملفات فين | جوه الريبو بتاعك | مؤشر لـ commit في ريبو تاني | بره الريبو |
| تعدّل فيها من عندك | سهل، commit عادي | commit في الريبو التاني وبعدين تحديث المؤشر | لأ |
| حجم الريبو | بيكبر | صغير | صغير |
| مناسب لـ | كود بتعدّله كتير ومالوش حزمة | مشروع كبير مستقل بنسخة ثابتة | أي حاجة منشورة |

لو المكتبة منشورة كحزمة، الحزمة أول اختيار دايمًا.

## الخلاصة

- أول مرة: [[merge -s ours --no-commit]]، وبعدين [[read-tree --prefix -u]]، وبعدين commit. أو [[git subtree add]].
- تحديث: [[merge -X subtree=DIR]] أو [[git subtree pull]].
- مختلف في إيه: [[git diff-tree -p REMOTE HEAD:DIR]].
- ترجّع لهم: [[git subtree split]].`,
          deep: {
            why: R`نسخ فولدر مكتبة ولزقه بيشتغل يوم واحد. بعد شهرين فيه تحديث أمني، وإنت عدّلت في الملفات، ومش عارف عدّلت إيه ولا نسختك كانت إيه. الـ subtree بيخلي السؤالين دول ليهم إجابة عند git، من غير ما تحمّل فريقك خطوات زيادة.`,
            how: R`الشجرة عند git بنية متداخلة: فولدر [[lib/money]] هو نفسه object من نوع tree، شكله زي شجرة ريبو المكتبة بالظبط. [[read-tree --prefix]] بيستغل ده ويعلّق شجرة جوه شجرة. وفي الدمج، [[-X subtree=lib/money]] بيزوّد الفولدر ده على أسامي ملفاتهم (وملفات الأصل المشترك) قبل المقارنة، وبعدها three-way merge عادي. الأصل المشترك موجود لأن أول merge خلّى آخر commit عندهم أب في تاريخك. و [[git subtree --squash]] مفيهوش تاريخهم، فبيكتب الهاش في الرسالة ويقراه المرة الجاية.`,
            when: R`مكتبة داخلية بين مشروعين وبتعدّل فيها من الناحيتين. وقالب مشروع (boilerplate) بتاخد تحديثاته. ونقل كذا ريبو لـ monorepo من غير ما [[git blame]] يضيع. وتطليع فولدر من مشروع كبير لريبو لوحده.`,
            mistakes: R`merge من غير prefix فملفات المكتبة تتفرش في الـ root. وتنسى [[-u]] فالملفات تبان [[deleted]]. وتعمل rebase لفرع فيه subtree: الربط بيضيع. وتخلط تعديل في المكتبة وتعديل في مشروعك في commit واحد: الـ split هياخد نص الـ commit برسالة مالهاش معنى عندهم.`,
          },
          ref: [
            { t: "Pro Git: Subtree Merging", url: "https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging#_subtree_merge" },
            { t: "git docs: git-read-tree", url: "https://git-scm.com/docs/git-read-tree" },
            { t: "git docs: git-subtree", url: "https://github.com/git/git/blob/master/contrib/subtree/git-subtree.adoc" },
            { t: "GitHub docs: About Git subtree merges", url: "https://docs.github.com/en/get-started/using-git/about-git-subtree-merges" },
          ],
          pre: [{ to: "git/git merge -X و -s", why: R`[[-s ours]] هي نص الطريقة` }, { to: "git/submodule و lfs", why: R`البديل اللي بنقارن بيه` }],
          practice: [
            { lvl: 'سريع', t: R`subtree ولا submodule ولا حزمة؟ (١) مكتبة تواريخ مشهورة على npm. (٢) كود تصميم مشترك بين مشروعين عندك، وبتصلّح فيه من الناحيتين كل أسبوع. (٣) محرك لعبة حجمه ٢ جيجا، وبتثبّت نسخة معيّنة. (٤) قالب مشروع عايز تاخد تحديثاته كل كام شهر. (٥) فريق مبتدئ بينسى أي خطوة بعد الـ clone.`, done: R`خمس إجابات، وكل واحدة بسبب من الجدول.`, sol: R`1. **حزمة.** منشورة ومش هتعدّل فيها.
2. **subtree.** التعديل commit عادي، و [[git subtree push]] بيرجّعه. (لو المشاريع كتير: انشرها حزمة داخلية.)
3. **submodule.** ٢ جيجا جوه تاريخك مش هتخرج منه تاني، والمؤشر لنسخة ثابتة هو المطلوب بالظبط.
4. **subtree** بـ [[--squash]]: تاريخ القالب مش مهم، وتعديلاتك فوقه بتندمج.
5. **subtree** أو حزمة. الـ submodule هيديهم فولدر فاضي وأسئلة كل يوم.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك عمل [[git merge --allow-unrelated-histories money/main]] وحل conflict الـ README، ولسه معملش push. دلوقتي [[money.js]] في الـ root و README خليط. ارجع، واعملها في [[lib/money]]، وأثبت إن فولدر المكتبة **نسخة طبق الأصل** من اللي عندهم.`, done: R`هاش الفولدر عندك هو هاش الشجرة عندهم.`, sol: R`~~~bash
git remote add money ../money; git fetch --no-tags money   # لو مش معمولين
git reset --merge ORIG_HEAD                  # أو git merge --abort لو لسه واقف
git merge -s ours --no-commit --allow-unrelated-histories money/main
git read-tree --prefix=lib/money/ -u money/main
git commit -m 'Add money 1.0 as lib/money'
git rev-parse HEAD:lib/money 'money/main^{tree}'
~~~

آخر أمر بيطبع **نفس الهاش مرتين**. git بيسمّي الشجرة بمحتواها، فهاش واحد يعني كل ملف وكل حرف زي بعض، ومن غير أي مقارنة ملفات.

[[ORIG_HEAD]] آمن هنا لأنه مترفعش ومفيش حاجة اتعملت بعد الـ merge.` },
            { lvl: 'تطبيق', t: R`التحديث مع تعديل محلي: في [[lib/money/money.js]] غيّر [[EGP]] لـ «ج.م» واعمل commit. المكتبة نزّلت ١٫١ وزوّدت [[usd]] تحت نفس السطر. هات التحديث، وحل بحيث الاتنين يفضلوا، وبعدين اعرض إنت مختلف عنهم في إيه.`, done: R`[[diff-tree]] بيوري سطر [[egp]] بس، و [[usd]] موجود.`, sol: R`~~~bash
git fetch money
git merge --no-edit -X subtree=lib/money money/main       # CONFLICT في lib/money/money.js
printf "export const egp = n => n + ' ج.م'\nexport const usd = n => '\$' + n\n" > lib/money/money.js
git add lib/money/money.js && git merge --continue
git diff-tree -p money/main HEAD:lib/money
~~~

ليه وقف مع إن التغييرين في سطرين مختلفين؟ لأنهم **لازقين في بعض**: إنت غيّرت آخر سطر وهمّ زوّدوا تحته، و git بيعتبر السطور المتجاورة حتة واحدة.

الـ diff في الآخر هو «ديونك»: كل سطر فيه ممكن يخبط في التحديث الجاي. لو التعديل ينفع للكل، ابعته لهم وقلّل القايمة.` },
            { lvl: 'تطبيق', t: R`طلّع الفولدر لوحده: الكود اللي في [[lib/money]] بقى محتاج ريبو مستقل بتاريخه. من غير ما تغيّر حاجة في [[shop]]، اعمل فرع فيه تاريخ الفولدر بس، وابعته لريبو جديد فاضي.`, done: R`الريبو الجديد فيه [[money.js]] في الـ root، و [[git log]] فيه commits الفولدر بس.`, sol: R`~~~bash
git subtree split --prefix=lib/money -b money-only
git init -q --bare -b main ../money-new.git
git push ../money-new.git money-only:main
git -C ../money-new.git log --oneline main
git branch -D money-only
~~~

- split بيعدّي على كل commit في تاريخك، وبياخد اللي لمس الفولدر، ويكتبه من جديد من غير [[lib/money/]]. [[shop]] نفسه متغيّرش فيه حاجة.
- [[money-only:main]]: ابعت الفرع ده باسم [[main]] هناك.
- الـ commits اللي كانت خليط هتطلع وفيها نص التغيير بس، والرسالة زي ما هي. راجع [[git log]] قبل ما تنشره.
- لو الفولدر كان ليه اسم تاني زمان، split مش هيمشي ورا الاسم القديم. ساعتها محتاج أداة زي [[git filter-repo]].` },
            { lvl: 'تحدي', t: R`monorepo: ادمج ريبو [[money]] جوه [[shop]] بكل تاريخه، بحيث [[git log --follow lib/money/money.js]] و [[git blame]] يوصلوا لأول commit في المكتبة. فكّر: هل طريقة [[read-tree]] بتدّي كده؟ ولو لأ، إيه الخطوة اللي تتعمل **في ريبو المكتبة** الأول؟`, done: R`[[log --follow]] بيوري commit النقل وبعده [[money 1.0]]، و [[blame]] بيقول [[money 1.0]].`, sol: R`بعد [[read-tree]] التاريخ موجود، و [[git blame]] بيوصله. بس الملف اتنقل **جوه merge commit**، وده [[git log --follow]] مبيمشيش وراه في كل النسخ: جرّبته على Git 2.43 طلع فاضي، وعلى 2.56 جاب [[money 1.0]]. لو عملت النقل كـ commit عادي في ريبو المكتبة الأول، هيمشي في أي نسخة وأي أداة:

~~~bash
cd ../money
git switch -c to-monorepo                # فرع، ومتلمسش main بتاعتهم
mkdir -p lib/money && git mv README.md money.js lib/money/
git commit -m "chore: move under lib/money"
cd ../shop
git remote add money ../money && git fetch --no-tags money
git merge --no-edit --allow-unrelated-histories money/to-monorepo
~~~

~~~text git log --oneline --follow -- lib/money/money.js
a0f9505 chore: move under lib/money
17b1a45 money 1.0
~~~

~~~text git blame -s lib/money/money.js
^17b1a45 money.js 1) export const egp = n => n + ' EGP'
~~~

مفيش conflict لأن كل ملفاتهم بقت تحت [[lib/money]] قبل ما تدخل.

**لنقل حقيقي فيه ١٠ ريبوهات:**
- الـ tags: هات كل واحد باسمه، [[git fetch money 'refs/tags/*:refs/tags/money/*']]، عشان [[v1.0]] متخبطش.
- اقفل الريبو القديم للكتابة (archive) **بعد** ما تتأكد من عدد الـ commits: [[git rev-list --count money/to-monorepo]].
- الـ PRs المفتوحة مبتتنقلش: اقفلها أو ادمجها قبل اليوم ده.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`id() { git config user.name ali; git config user.email ali@example.com; git config core.autocrlf false; }
git init -q -b main lib; (cd lib; id; echo lib > README; echo 1 > m.js; git add .; git commit -qm "lib 1")
git init -q -b main app; cd app; id; echo app > README; git add .; git commit -qm app
git remote add lib ../lib; git fetch -q --no-tags lib
git merge lib/main > /dev/null 2>&1; echo "unrelated=$?"
git merge -q -s ours --no-commit --allow-unrelated-histories lib/main > /dev/null; git read-tree --prefix=lib/m/ -u lib/main; git commit -qm add
[ "$(git rev-parse HEAD:lib/m)" = "$(git rev-parse 'lib/main^{tree}')" ] && echo same-tree
git read-tree --prefix=lib/m/ -u lib/main > /dev/null 2>&1; echo "twice=$?"
(cd ../lib; echo 2 >> m.js; git commit -qam "lib 2"); git fetch -q lib
git merge -q --no-edit -X subtree=lib/m lib/main; tr '\n' ' ' < lib/m/m.js; echo; git ls-files | tr '\n' ' '; echo; cat README
echo mine >> lib/m/m.js; git commit -qam mine; git diff-tree -p lib/main HEAD:lib/m | grep '^+mine'
echo junk > README; git add README; git read-tree --reset -u HEAD; cat README`, expect: [R`unrelated=128`, R`same-tree`, R`twice=128`, R`1 2 `, R`README lib/m/README lib/m/m.js`, R`app`, R`+mine`] },
          ],
        },
        {
          cmd: "دمج تصليح ثغرة في فرع ميزة، والاختبار القديم معتمد على الثغرة",
          title: "فرع ميزة مترفع، وفرع تاني صلّح ثغرة في نفس الدالة: merge --no-ff --no-commit بدل rebase (من غير force push)، والـ conflict يتحل بالتصليح كله وسطر واحد من الميزة مش «الاتنين»، وبعدين اختبار الميزة يقع لأنه كان مكتوب على السلوك الغلط: صلّح الاختبار مش الكود",
          learn: R`تختار [[git merge --no-ff --no-commit origin/fix/…]] لما فرعك مترفع (الـ rebase بيعيد كتابة كوميتاتك والـ push بيترفض [[non-fast-forward]] من غير [[--force]]). تقرا conflict فيه منطق أمان وتحله بمنطق مش بالسطور: التصليح كله، وترجّع من الميزة السطر اللي هي محتاجاه بس، في المكان اللي مبيتوصلّوش غير بعد التحقق. وتشغّل الاختبارين على الكود المدموج **قبل** الـ commit، وتعرف إن اختبار بيقع بعد تصليح أمان ممكن يكون هو الغلطان (كان بيستنى إن الدفعة المزوّرة تكمّل)، فتكتبه على السلوك الصح: دفعة موقّعة تظهر في المراجعة، ومزوّرة [[401]] والطلب [[pending]].`,
          out: R`[[CONFLICT (content): Merge conflict in webhook.js]] و [[UU webhook.js]]، وبعد الحل [[test-fix: ok]] و [[AssertionError … 'pending' !== 'paid']] من [[test-wallet.js]] القديم. بعد ما الاختبار اتكتب صح: [[test-fix: ok]] و [[test-wallet: ok]]، و [[## feat/wallet...origin/feat/wallet [ahead 2]]] والـ push عادي [[b3706e3..6facc33]]. والـ rebase: [[! [rejected] try-rebase -> feat/wallet (non-fast-forward)]].`,
          desc: R`ريبو [[shop-api]]: فرع [[feat/wallet]] (شحن رصيد، اتراجع في الـ admin) مترفع ومفتوح عليه PR. في نفس الوقت فرع [[fix/webhook-signature]] صلّح ثغرة: الـ webhook بتاع بوابة الدفع كان بيقبل أي توقيع ويكتب تحذير بس. عايز التصليح في فرع الميزة قبل ما تكمّل.
1. **merge مش rebase:** الفرع مترفع، والـ rebase هيحتاج [[push --force]]. [[git merge --no-ff --no-commit origin/fix/webhook-signature]].
2. **الـ conflict:** نسخة الميزة فيها [[let signatureVerified = false]] جوه الكود القديم اللي بيعدّي التوقيع الغلط، ونسخة التصليح بترفض بـ [[401]]. الحل: التصليح كله، وسطر واحد من الميزة ([[signatureVerified = true]] بعد التحقق). مش «خد الاتنين».
3. **قبل الـ commit:** الاختبارين على الكود المدموج. اختبار الميزة وقع: كان مكتوب إن «دفعة مزوّرة تكمّل وتظهر في المراجعة»، يعني كان بيختبر الثغرة.
4. **الحل:** الاختبار يتكتب على السلوك الصح، والكود يفضل زي ما هو.
5. **التأكيد:** الاختبارين يعدّوا على نفس الكود المدموج، والـ push من غير force.`,
          example: R`git merge --no-ff --no-commit origin/fix/webhook-signature
git status --short
git diff
node test-fix.js && node test-wallet.js
git commit --no-edit
git status -sb
git push origin feat/wallet`,
          lines: [
            R`ادمج التصليح وقف قبل الـ commit. [[--no-ff]]: كوميت دمج حتى لو كان ينفع fast-forward، فالتاريخ يقول «هنا دخل التصليح». [[--no-commit]]: تراجع وتشغّل الاختبارات قبل ما تقفل.`,
            R`[[UU]] = conflict في الملف ده، [[A]] = ملف جديد من الفرع التاني دخل لوحده.`,
            R`أثناء الدمج [[git diff]] بيعرض الـ conflict بعمودين علامات (combined diff): العمود الأول من فرعك، التاني من اللي داخل.`,
            R`الاختبارين على الكود المدموج. [[&&]]: التاني ميشتغلش لو الأول وقع.`,
            R`اقفل الدمج برسالته الافتراضية ([[Merge remote-tracking branch …]]).`,
            R`[[ahead 2]]: فرعك قدام الـ remote بكوميتين (التصليح والدمج)، ومش «diverged»، فالـ push عادي.`,
            R`push عادي: [[b3706e3..6facc33]]، من غير [[--force]] ومن غير ما حد عنده نسخة من الفرع يتأثر.`,
          ],
          try: R`ابني المعمل (القسم ١) وادمج، وحل الـ conflict مرة بـ «خد الاتنين» ومرة بالحل الصح. شغّل [[test-fix.js]] بعد كل مرة: الاتنين بيعدّوا؟ وإيه اللي بيفرق؟`,
          pre: ["git/git merge --no-commit و -m و --squash", "git/git show :1: و zdiff3 و log --merge", "git/ORIG_HEAD و revert -m"],
          teach: R`## ١. المعمل

~~~js webhook.js (main: الثغرة)
// webhook.js: the payment gateway calls this when a payment changes
const crypto = require('crypto');
const SECRET = 'lab-secret';
function sign(body) { return crypto.createHmac('sha256', SECRET).update(body).digest('hex'); }
function handle(db, body, sig) {
  const ok = sig === sign(body);
  if (!ok) console.log('warn: bad signature (accepted for now)');
  const { orderId, status } = JSON.parse(body);
  const order = db.orders[orderId];
  if (!order) return { code: 404 };
  order.status = status;
  return { code: 200 };
}
module.exports = { handle, sign };
~~~

- [[fix/webhook-signature]] غيّر سطر واحد: [[if (!ok) return { code: 401, error: 'bad signature' };]]، وضاف [[test-fix.js]] (مزوّر = [[401]] والطلب [[pending]]).
- [[feat/wallet]] ضاف [[let signatureVerified = false]] و [[else signatureVerified = true]] جنب نفس السطر، و [[db.review.push({ orderId, signatureVerified })]] لكل دفعة [[paid]]، واختبار:

~~~js test-wallet.js (على فرع الميزة)
// test-wallet.js: every paid top-up shows up in the admin review list
const assert = require('assert'), { handle, sign } = require('./webhook');
const db = { orders: { 9: { status: 'pending' } }, review: [] };
const body = JSON.stringify({ orderId: 9, status: 'paid' });
// step 1: a completed payment appears in review
handle(db, body, 'forged');
assert.strictEqual(db.orders[9].status, 'paid');
assert.strictEqual(db.review.length, 1);
assert.strictEqual(db.review[0].signatureVerified, false);
console.log('test-wallet: ok');
~~~

بُص على [[handle(db, body, 'forged')]]: الاختبار بيعمل «دفعة مكتملة» بتوقيع مزوّر، ومستني إنها تتقبل. على فرع الميزة عدّى ([[warn: bad signature (accepted for now)]] ثم [[test-wallet: ok]]) لأن الثغرة موجودة.

~~~text
$ git log --oneline --graph --all
* b3706e3 feat: wallet top-ups go to admin review
| * 65bf793 fix: refuse callbacks with a bad signature (401)
|/
* fd70af8 webhook: first version
~~~

## ٢. ليه merge مش rebase هنا

الـ rebase بيعيد كتابة [[b3706e3]] فوق التصليح بـ hash جديد. جرّبناه في فرع تجربة:

~~~text
$ git switch -c try-rebase b3706e3 && git rebase origin/fix/webhook-signature
Could not apply b3706e3... # feat: wallet top-ups go to admin review
   (same conflict, resolved the same way, git rebase --continue)
$ git log --oneline -3
a32f96a feat: wallet top-ups go to admin review
65bf793 fix: refuse callbacks with a bad signature (401)
fd70af8 webhook: first version
$ git push origin try-rebase:feat/wallet
 ! [rejected]        try-rebase -> feat/wallet (non-fast-forward)
hint: Updates were rejected because a pushed branch tip is behind its remote
~~~

[[b3706e3]] بقى [[a32f96a]]، والـ remote عنده القديم، فالـ push محتاج [[--force-with-lease]]. ده بيبوّظ أي حد سحب الفرع (زميل، أو review شغال على الـ PR). الـ merge بيزوّد كوميت فوق القديم ومبيغيّرش حاجة اترفعت.

## ٣. الدمج والـ conflict

~~~text
$ git merge --no-ff --no-commit origin/fix/webhook-signature; echo "exit=$?"
Auto-merging webhook.js
CONFLICT (content): Merge conflict in webhook.js
Automatic merge failed; fix conflicts and then commit the result.
exit=1
$ git status --short
A  test-fix.js
UU webhook.js
$ git diff
@@@ -3,10 -3,8 +3,14 @@@ const crypto = require('crypto')
  function handle(db, body, sig) {
 +  let signatureVerified = false;
    const ok = sig === sign(body);
++<<<<<<< HEAD
 +  if (!ok) console.log('warn: bad signature (accepted for now)');
 +  else signatureVerified = true;
++=======
+   if (!ok) return { code: 401, error: 'bad signature' };
++>>>>>>> origin/fix/webhook-signature
    const { orderId, status } = JSON.parse(body);
~~~

- [[let signatureVerified = false]] دخل لوحده (بره الـ conflict) لأن التصليح ملمسش السطر ده.
- جوه الـ conflict: نسختين لنفس القرار: «التوقيع غلط، أعمل إيه؟». الميزة: «اكتب تحذير وكمّل، وعلّم إن مش متأكد». التصليح: «ارفض».

## ٤. الحل بالمنطق، مش بالسطور

اسأل: إيه اللي كل فرع **محتاجه** من الحتة دي؟
- التصليح محتاج: التوقيع الغلط ميعدّيش. ده كله لازم يفضل.
- الميزة محتاجة: [[signatureVerified]] تبقى [[true]] لما التوقيع سليم، عشان المراجعة تعرضها.

~~~js webhook.js (بعد الحل)
function handle(db, body, sig) {
  let signatureVerified = false;
  const ok = sig === sign(body);
  if (!ok) return { code: 401, error: 'bad signature' };
  signatureVerified = true;   // only reached after a good signature
  const { orderId, status } = JSON.parse(body);
  const order = db.orders[orderId];
  if (!order) return { code: 404 };
  order.status = status;
  if (status === 'paid') db.review.push({ orderId, signatureVerified });   // wallet top-ups go to admin review
  return { code: 200 };
}
~~~

| الحل | النتيجة |
|---|---|
| «خد الاتنين» (التحذير والـ else والـ return) | بيشتغل، بس فيه سطر بيقول [[accepted for now]] وهو مش بيقبل، و [[else]] ملهاش لازمة. أول واحد يقرا الكود هيتلخبط |
| [[git checkout --theirs webhook.js]] | الملف كله من التصليح: سطر [[db.review.push]] بتاع الميزة بيروح |
| [[git checkout --ours webhook.js]] | الثغرة بترجع. أخطر حاجة ممكن تحصل في الدمج ده |
| التصليح كله + سطر واحد من الميزة | ده |

([[signatureVerified]] بقت دايمًا [[true]] لما توصل للمراجعة. ممكن تتشال بعدين، بس الدمج مش وقت تنضيف: أقل تغيير يخلّي الاتنين صح.)

## ٥. قبل الـ commit: الاختبارين على الكود المدموج

~~~text
$ grep -c '<<<<<<<\|>>>>>>>' webhook.js
0
$ node test-fix.js
test-fix: ok
$ node test-wallet.js; echo "exit=$?"
node:assert:152
  throw new AssertionError(obj);
AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

'pending' !== 'paid'

    at Object.<anonymous> (…\shop-api\test-wallet.js:7:8)
exit=1
~~~

اختبار الميزة وقع على السطر ٧: [[assert.strictEqual(db.orders[9].status, 'paid')]] بعد [[handle(db, body, 'forged')]]. الاختبار كان مستني إن الدفعة المزوّرة **تكمّل**. ده مش باج في الدمج: الاختبار كان بيختبر الثغرة من غير ما حد ياخد باله، والتصليح كشفه.

أول رد فعل غلط: «أرجّع الكود يقبل عشان الاختبار يعدّي». اسأل: الاختبار ده **المفروض** يقول إيه؟ «كل شحن رصيد اتدفع فعلًا يظهر في المراجعة»، و «المزوّر ميغيّرش حاجة».

~~~js test-wallet.js (مكتوب على السلوك الصح)
// test-wallet.js: a paid top-up shows up in the admin review list; a forged one changes nothing
const assert = require('assert'), { handle, sign } = require('./webhook');
const body = JSON.stringify({ orderId: 9, status: 'paid' });
// step 1: a real (signed) payment appears in review
let db = { orders: { 9: { status: 'pending' } }, review: [] };
assert.strictEqual(handle(db, body, sign(body)).code, 200);
assert.strictEqual(db.orders[9].status, 'paid');
assert.deepStrictEqual(db.review, [{ orderId: 9, signatureVerified: true }]);
// step 2: a forged callback is refused, the order stays pending, nothing reaches review
db = { orders: { 9: { status: 'pending' } }, review: [] };
assert.strictEqual(handle(db, body, 'forged').code, 401);
assert.strictEqual(db.orders[9].status, 'pending');
assert.strictEqual(db.review.length, 0);
console.log('test-wallet: ok');
~~~

- الخطوة ١ بتعمل الدفعة المكتملة **بتوقيع سليم** ([[sign(body)]]). في الحالة الأصلية (داتابيز حقيقية) الخطوة دي عملت الدفعة المكتملة بـ SQL مباشر بدل callback مزوّر.
- الخطوة ٢ بتختبر التزوير صراحة: [[401]]، والطلب [[pending]]، والمراجعة فاضية.
- [[db]] جديد لكل خطوة، فالخطوتين مبيأثروش في بعض.

~~~text
$ node test-fix.js && node test-wallet.js
test-fix: ok
test-wallet: ok
$ git add webhook.js test-wallet.js && git commit --no-edit
$ git log --oneline --graph --all
*   6facc33 Merge remote-tracking branch 'origin/fix/webhook-signature' into feat/wallet
|\
| * 65bf793 fix: refuse callbacks with a bad signature (401)
* | b3706e3 feat: wallet top-ups go to admin review
|/
* fd70af8 webhook: first version
$ git status -sb
## feat/wallet...origin/feat/wallet [ahead 2]
$ git push origin feat/wallet
   b3706e3..6facc33  feat/wallet -> feat/wallet
~~~

وللتأكيد إن الاختبار القديم هو اللي كان غلط مش الدمج: [[git show b3706e3:test-wallet.js > old-test.js && node old-test.js]] (الاختبار زي ما كان على فرع الميزة) على الكود المدموج → نفس الـ [[AssertionError]].

## ٦. حاجتين من الحالة الأصلية

- **اختبار وقع من غير ما يشتغل:** [[jest]] بالتوازي وقّع suite كاملة من غير ما ولا test فيها يتشغّل، ولوحدها (و بـ [[--runInBand]]) عدّت ١٥ من ١٥. السبب ما اتأكدش (غالبًا الذاكرة، Docker كان شغال). القاعدة: [[FAIL]] من غير ولا test اتشغّل تتعاد لوحدها قبل ما تحكم على الكود. (ده متعادش في المعمل.)
- **الترتيب جوه الدالة:** في الكود الحقيقي، تسجيل الرصيد للمراجعة كان قبل رفض [[404]] و [[409]] عشان الطلبات **الموقّعة** اللي اترفضت توصل للأدمن. القاعدة نفسها: كل سطر من الميزة ليه مكان منطقي بالنسبة للتحقق: قبله ولا بعده.
- **ملف الوثائق:** شيل السطور اللي بتقول «الثغرة لسه مفتوحة» في نفس الدمج.
- **الـ push بعد الموافقة:** الدمج اتعمل commit محلي، واترفع بعد ما صاحب المشروع وافق.`,
          deep: {
            why: R`دمج تصليح أمان في فرع شغال هو المكان اللي الثغرة بترجع منه من غير ما حد يحس: [[--ours]] في conflict، أو «أرجّع السلوك القديم عشان الاختبار يعدّي». والاختبار اللي اتكتب وقت الثغرة ممكن يكون بيثبّتها.`,
            how: R`(١) فرعك مترفع؟ merge. محلي بس؟ rebase مقبول. (٢) [[--no-ff --no-commit]]. (٣) لكل conflict: إيه اللي كل فرع محتاجه؟ التصليح كله + أقل حاجة من الميزة. (٤) [[grep]] على العلامات = ٠. (٥) **كل** الاختبارات على الكود المدموج قبل الـ commit. (٦) اختبار وقع: هل كان بيختبر السلوك الغلط؟ لو أيوه صلّح الاختبار. (٧) commit و push عادي.`,
            when: R`أي تصليح أمان أو باج بيدخل فرع ميزة لسه شغال، خصوصًا لو الاتنين لمسوا نفس الدالة، أو اختبار وقع بعد تصليح وانت متأكد إن التصليح صح.`,
            mistakes: R`- rebase لفرع مترفع وبعدين [[--force]].
- «خد الاتنين» في منطق أمان.
- [[--theirs]] أو [[--ours]] على الملف كله.
- تعمل commit للدمج قبل ما تشغّل الاختبارات.
- ترجّع الكود يقبل عشان الاختبار القديم يعدّي.
- اختبار بيستخدم توقيع مزوّر عشان «يعمل دفعة مكتملة» بسرعة.
- تحكم على الكود من suite وقعت من غير ما ولا test يشتغل.`,
          },
          sol: R`اتجرّب على ويندوز 11 في Git Bash (git 2.56.1، Node 24)، بريبو و remote معمل (bare) معزولين ([[HOME]] و [[GIT_CONFIG_GLOBAL]] و [[GIT_CONFIG_NOSYSTEM=1]]). جزء [[jest]] والـ ١٥/١٥ وترتيب الـ 404/409 من الحالة الأصلية ومتعادوش.`,
          ref: [
            { t: "git merge (--no-ff, --no-commit)", url: "https://git-scm.com/docs/git-merge" },
            { t: "git rebase: recovering from upstream rebase", url: "https://git-scm.com/docs/git-rebase#_recovering_from_upstream_rebase" },
            { t: "git push --force-with-lease", url: "https://git-scm.com/docs/git-push#Documentation/git-push.txt---force-with-leaseltrefnamegt" },
            { t: "git checkout --ours / --theirs", url: "https://git-scm.com/docs/git-checkout#Documentation/git-checkout.txt---ours" },
            { t: "Node.js assert", url: "https://nodejs.org/api/assert.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اختار:** في كل حالة merge ولا rebase؟ (أ) فرعك محلي ومحدش شافه. (ب) فرعك مترفع وعليه PR وزميل عمل review. (ج) فرعك مترفع وانت لوحدك عليه، والريبو بيمنع force push على أي فرع.`, done: R`قلت (أ) أيهم (rebase بيدّي تاريخ خطي)، (ب) merge، (ج) merge لأن الـ push بعد rebase هيترفض [[non-fast-forward]] ومفيش force.`, sol: R`إجابة نموذجية:

~~~text
(a) local only            -> rebase is fine (nobody has the old commits)
(b) pushed + PR + review  -> merge (rebase rewrites commits others already have)
(c) pushed, force blocked -> merge (after a rebase the push is refused)
~~~

~~~text اللي حصل في المعمل بعد rebase
 ! [rejected]        try-rebase -> feat/wallet (non-fast-forward)
~~~

- الـ rebase بيغيّر الـ hash لكل كوميت اتنقل ([[b3706e3]] بقى [[a32f96a]]).
- الغلطة الشائعة: [[--force]] بدل [[--force-with-lease]]؛ لو لازم، الأخير على الأقل بيرفض لو حد رفع حاجة جديدة.` },
            { lvl: 'تطبيق', t: R`**صلّح الحل البايظ:** زميل حل الـ conflict كده، والاختبارين عدّوا. إيه المشكلة؟
~~~js
  const ok = sig === sign(body);
  if (!ok) console.log('warn: bad signature (accepted for now)');
  else signatureVerified = true;
  if (!ok) return { code: 401, error: 'bad signature' };
~~~`, done: R`قلت: سلوكيًا بيرفض، بس الرسالة بتكذب ([[accepted for now]] ومفيش قبول)، والـ [[else]] مكرر للمعنى، وأول تعديل جاي ممكن يشيل السطر الغلط. وكتبت الحل بالسطرين.`, sol: R`~~~js الحل
  const ok = sig === sign(body);
  if (!ok) return { code: 401, error: 'bad signature' };
  signatureVerified = true;   // only reached after a good signature
~~~

~~~text الاتنين على test-fix.js
test-fix: ok
~~~

(النسخة البايظة بتطبع [[warn: bad signature (accepted for now)]] قبل [[test-fix: ok]].)

- «خد الاتنين» بيخلّي الكود صح بالصدفة: الـ return جه بعد الـ log.
- اللوج اللي بيقول «accepted» والطلب اترفض هيضلّل أي حد بيحقق في مشكلة دفع بعدين.
- الحل الصح سطرين، وكل سطر معناه واضح.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** زوّد على [[test-wallet.js]] خطوة ٣: callback موقّع لطلب مش موجود ([[orderId: 99]]) يرجّع [[404]] ومحدش يتضاف للمراجعة.`, done: R`[[test-wallet: ok]] بالخطوة الجديدة، ولو شلت [[if (!order) return { code: 404 };]] الخطوة بتقع.`, sol: R`~~~js
// step 3: a signed callback for an unknown order is 404 and reaches nobody
db = { orders: {}, review: [] };
const ghost = JSON.stringify({ orderId: 99, status: 'paid' });
assert.strictEqual(handle(db, ghost, sign(ghost)).code, 404);
assert.strictEqual(db.review.length, 0);
~~~

~~~text
$ node test-wallet.js
test-wallet: ok
$ sed -i "s/  if (!order) return { code: 404 };//" webhook.js && node test-wallet.js 2>&1 | grep -m1 TypeError; git checkout webhook.js
TypeError: Cannot set properties of undefined (setting 'status')
~~~

- التوقيع سليم هنا، فالاختبار بيعدّي التحقق ويوصل لفحص الطلب.
- الاختبار ده بيقفل سؤال الترتيب: لو حد نقل [[db.review.push]] قبل فحص الطلب، الخطوة هتقع.` },
            { lvl: 'تحدي', t: R`**قيس:** اعمل الدمج بـ [[git checkout --theirs webhook.js]] بدل الحل اليدوي، وشغّل الاختبارين (بالنسخة الجديدة من [[test-wallet.js]]). مين يقع وليه؟ ورجّع.`, done: R`[[test-fix: ok]] و [[test-wallet.js]] وقع على [[deepStrictEqual]] لأن [[db.review]] فاضي (سطر الميزة راح)، ورجّعت بـ [[git merge --abort]] و [[git checkout test-wallet.js]].`, sol: R`~~~bash
git switch -c try-theirs b3706e3                  # the feature branch before the merge
git merge --no-ff --no-commit origin/fix/webhook-signature
git checkout --theirs webhook.js
cp ../good-test.js test-wallet.js                # the corrected test from section 5
node test-fix.js; node test-wallet.js
git merge --abort
git checkout test-wallet.js                      # merge --abort keeps changes that were not part of the merge
git switch feat/wallet && git branch -D try-theirs
~~~

~~~text الناتج
Updated 1 path from the index
test-fix: ok
AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:
+ actual - expected

+ []
- [
-   {
-     orderId: 9,
-     signatureVerified: true
-   }
- ]
~~~

- [[--theirs]] = الملف كله من الفرع اللي داخل. سطر [[db.review.push]] اتعمل في فرع الميزة بس، فراح.
- اختبار التصليح عدّى، فلو كنت بتشغّل اختبار واحد كنت هتفتكر إن الدمج تمام.
- [[git merge --abort]] بيرجّع الملفات اللي الدمج لمسها. [[test-wallet.js]] اللي نسخته بإيدك فضل [[M]] بعده، فلازم [[git checkout test-wallet.js]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export HOME=$PWD GIT_CONFIG_GLOBAL=$PWD/.gc GIT_CONFIG_NOSYSTEM=1
git config --global user.name lab; git config --global user.email lab@example.test; git config --global init.defaultBranch main
git init -q r && cd r && printf 'a\nif (!ok) warn();\nb\n' > w.js && git add . && git commit -qm base
git switch -qc fix && printf 'a\nif (!ok) return 401;\nb\n' > w.js && git commit -qam fix
git switch -q main && git switch -qc feat && printf 'a\nlet v = false;\nif (!ok) warn();\nelse v = true;\nb\n' > w.js && git commit -qam feat
git merge --no-ff --no-commit fix >/dev/null 2>&1; echo "merge=$?"
git status --short
printf 'a\nlet v = false;\nif (!ok) return 401;\nv = true;\nb\n' > w.js && git add w.js && git commit -q --no-edit
git log --oneline | head -1 | cut -d' ' -f2-
grep -c 'return 401' w.js`, expect: [R`merge=1`, R`UU w.js`, R`Merge branch 'fix' into feat`, R`1`] },
          ],
        },
        {
          cmd: "تعارض JSON كبير: ادمج بالمفتاح",
          title: "سجل JSON فيه مئات المفاتيح وفرعين زوّدوا فيه: ours أو theirs بيرمي شغل حد، فادمجه بالمفتاح، واحكم في اللي الاتنين غيّروه بس، واثبت إن مفيش حاجة ضاعت",
          learn: R`تطلّع النسخ التلاتة من git في ملفات، وتدمجهم بسكربت بيقارن كل مفتاح بالأصل، فيفضل لك المفاتيح اللي الاتنين غيّروها بس. وبعدها تثبت بسكربت تاني إن شغل الفرعين موجود، وتخلّي git يعمل ده لوحده بـ merge driver.`,
          out: R`من ٩٦٥ مفتاح: ٤٢ من عندنا، و ٢٧ من عندهم، و **واحد** محتاج قرار. وبعد القرار [[lost.mjs]] بيقول [[nothing lost, 964 keys]].`,
          desc: R`مطعم عنده ملف [[reviews.json]]: كل طبق ومين راجعه. نور وكريم كل واحد راجع أطباق في فرعه، والدمج وقف: [[CONFLICT (content): Merge conflict in reviews.json]].
الحل السريع [[git checkout --ours]] أو [[--theirs]] بيقفل التعارض ويرمي شغل واحد فيهم من غير ولا رسالة. وتحل العلامات بإيدك في مئات السطور = فاصلة ناقصة والملف كله ميتقريش.
git بيدمج **سطور**، والملف ده **مفاتيح**. فـ:
1. طلّع التلات نسخ: الأصل [[:1:]]، وعندنا [[:2:]]، وعندهم [[:3:]].
2. لكل مفتاح: اتغيّر عند واحد بس؟ خده منه. اتغيّر عند الاتنين؟ اطبعه.
3. احكم في اللي اتطبع بنفسك.
4. اثبت إن مفيش تغيير ضاع، وبعدين [[git add]].`,
          example: R`git merge karim
for n in 1 2 3; do git show ":$__{n}:reviews.json" > "../s$n.json"; done
node merge-json.mjs ../s1.json ../s2.json ../s3.json reviews.json
node merge-json.mjs ../s1.json ../s2.json ../s3.json reviews.json dish-0300=theirs
node lost.mjs ../s1.json ../s2.json ../s3.json reviews.json
git add reviews.json
git commit -m "Merge karim: reviews merged by key, dish-0300 from karim"`,
          lines: [
            R`الدمج بيقف بتعارض في الملف.`,
            R`git محتفظ بالتلات نسخ وقت التعارض. بنكتبهم في ملفات **برّه** الريبو: ١ الأصل، و ٢ عندنا، و ٣ عندهم.`,
            R`الدمج بالمفتاح. لو فيه مفتاح الاتنين غيّروه بيطبعه ويخرج بـ 1 من غير ما يكتب حاجة.`,
            R`نفس الأمر ومعاه القرار: المفتاح ده خده من عندهم.`,
            R`الإثبات: كل تغيير عمله طرف لوحده لازم يبقى في النتيجة.`,
            R`بيقول لـ git «التعارض اتحل».`,
            R`الـ merge commit، والرسالة فيها القرار اللي اتاخد بإيد.`,
          ],
          try: R`بعد ما الدمج يقف، شغّل [[git checkout --ours reviews.json]] وبعده [[node lost.mjs ../s1.json ../s2.json ../s3.json reviews.json]]. كام تغيير ضاع؟ وهل git كان هيقولك؟`,
          pre: ["git/git show :1: و zdiff3 و log --merge", { to: "git/git merge-file و merge drivers", why: R`للجزء الأخير بس` }],
          teach: R`## المعمل

~~~js seed.mjs
// seed.mjs base|ours|theirs|one : ملف مراجعات مخترع، وتعديلات كل فرع
import { readFileSync, writeFileSync } from 'node:fs';
const file = 'reviews.json', who = process.argv[2];
const id = n => 'dish-' + String(n).padStart(4, '0');
const r = who === 'base' ? {} : JSON.parse(readFileSync(file, 'utf8'));
if (who === 'base') for (let n = 1; n <= 900; n++) r[id(n)] = { ok: n % 7 !== 0, by: 'nour' };
if (who === 'ours') {
  for (let n = 901; n <= 940; n++) r[id(n)] = { ok: true, by: 'nour' };
  r[id(7)] = { ok: true, by: 'nour' }; r[id(14)] = { ok: true, by: 'nour' };
  r[id(300)] = { ok: true, by: 'nour', note: 'less salt' };
}
if (who === 'theirs') {
  for (let n = 941; n <= 965; n++) r[id(n)] = { ok: true, by: 'karim' };
  r[id(21)] = { ok: true, by: 'karim' };
  r[id(300)] = { ok: true, by: 'karim', note: 'more lemon' };
  delete r[id(500)];
}
if (who === 'one') r[id(966)] = { ok: true, by: 'karim' };
const sorted = Object.fromEntries(Object.entries(r).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync(file, JSON.stringify(sorted, null, 2) + '\n');
console.log(who, Object.keys(sorted).length);
~~~

~~~bash
git init -q menu && cd menu          # وحط السكربتات التلاتة هنا
echo '*.mjs' > .git/info/exclude     # السكربتات متدخلش الـ commits
node seed.mjs base   && git add . && git commit -qm "reviews"
git switch -qc karim             && node seed.mjs theirs && git commit -qam "karim reviews"
git switch -qc small-change main && node seed.mjs one    && git commit -qam "one new dish"
git switch -q main               && node seed.mjs ours   && git commit -qam "nour reviews"
git tag before                       # نرجعله لما نعوز نعيد التجربة
git merge karim
~~~

~~~text
base 900
theirs 924
one 901
ours 940
Auto-merging reviews.json
CONFLICT (content): Merge conflict in reviews.json
Automatic merge failed; fix conflicts and then commit the result.
~~~

نور (على [[main]]) زوّدت ٤٠ طبق وعدّلت ٣. كريم زوّد ٢٥، وعدّل ٢، ومسح طبق. و [[small-change]] فرع زوّد طبق واحد بس، هنحتاجه في آخر الدرس.

السكربتات في الريبو والنسخ التلاتة برّه، فهتلاقي [[../s1.json]] في الأوامر. و [[$__{n}]] بقوسين مقصودة: في zsh (الـ shell بتاع ماك) [[$n:r]] معناها حاجة تانية خالص (شيل الامتداد)، والأمر بيدوّر على ملف اسمه [[1eviews.json]].

---

## ١. ليه git وقف أصلًا؟

محدش لمس أطباق التاني تقريبًا. بس الاتنين زوّدوا **في آخر الملف**، يعني في نفس المكان بالنسبة للسطور. حتى [[small-change]] اللي زوّد طبق واحد بس ([[dish-0966]]) بيعمل نفس التعارض. git مش عارف إن دي مفاتيح مستقلة.

والملف وهو فيه العلامات مش JSON:

~~~text
SyntaxError: Expected double-quoted property name in JSON at position 16520 (line 1200 column 1)
~~~

---

## ٢. القاعدة

| الأصل | عندنا | عندهم | النتيجة |
|---|---|---|---|
| س | س | ص | ص: هما بس اللي غيّروا |
| س | ص | س | ص: احنا بس |
| س | ص | ص | ص: اتفقنا |
| س | ص | ع | **قرار بني آدم** |
| مش موجود | ص | مش موجود | ص: إضافة |
| س | س | مش موجود | مش موجود: مسحوه |

من غير عمود الأصل مش هتعرف «كريم مسح الطبق ٥٠٠» من «نور زوّدته». عشان كده دمج ملفين بس ([[Object.assign(ours, theirs)]]) بيرجّع الممسوح، وبيكتب القديم فوق الجديد.

~~~js merge-json.mjs
// merge-json.mjs <base> <ours> <theirs> <out> [key=ours|theirs ...] : يدمج بالمفتاح مش بالسطر
import { readFileSync, writeFileSync } from 'node:fs';
const [basePath, oursPath, theirsPath, out, ...picks] = process.argv.slice(2);
const read = p => {
  const v = JSON.parse(readFileSync(p, 'utf8'));
  if (v === null || typeof v !== 'object' || Array.isArray(v)) throw new Error(p + ' is not a JSON object');
  return v;
};
const base = read(basePath), ours = read(oursPath), theirs = read(theirsPath);
const pick = new Map(picks.map(p => { const i = p.lastIndexOf('='); return [p.slice(0, i), p.slice(i + 1)]; }));
const has = (o, k) => Object.hasOwn(o, k);
const text = (o, k) => (has(o, k) ? JSON.stringify(o[k]) : '(absent)');

const merged = Object.create(null), count = { same: 0, ours: 0, theirs: 0, picked: 0 }, open = [];
for (const k of [...new Set([base, ours, theirs].flatMap(Object.keys))].sort()) {
  const b = text(base, k), o = text(ours, k), t = text(theirs, k);
  let from;
  if (o === t) { from = ours; count.same++; }              // زي بعض (أو الاتنين مسحوه)
  else if (o === b) { from = theirs; count.theirs++; }     // اتغيّر عندهم بس
  else if (t === b) { from = ours; count.ours++; }         // اتغيّر عندنا بس
  else if (pick.has(k)) { from = { ours, theirs }[pick.get(k)]; count.picked++; }
  if (!from) { open.push(k + '\n  base   ' + b + '\n  ours   ' + o + '\n  theirs ' + t); continue; }
  if (has(from, k)) merged[k] = from[k];
}
console.log(count, 'keys:', Object.keys(merged).length);
if (open.length) { console.log('DECIDE ' + open.length + ':\n' + open.join('\n')); process.exit(1); }
writeFileSync(out, JSON.stringify(merged, null, 2) + '\n');
~~~

- [[text(o, k)]]: القيمة كنص عشان المقارنة، و [[(absent)]] للي مش موجود. فالمسح والإضافة بيتعاملوا زي أي تغيير.
- [[Object.hasOwn]] مش [[k in o]]: مفتاح اسمه [[constructor]] موجود «بالوراثة» في كل object.
- [[pick]]: القرارات جاية من سطر الأمر ([[dish-0300=theirs]])، فالقرار مكتوب ويتكرر، مش تعديل بالإيد في ملف كبير.
- لو فيه مفتاح من غير قرار: **مبيكتبش الملف خالص**. نص نتيجة أسوأ من مفيش.
- [[JSON.stringify(…, null, 2) + '\n']] نفس شكل الأداة اللي بتكتب الملف (مسافتين، ومفاتيح مترتبة، وسطر في الآخر). لو كتبته بشكل تاني الـ diff هيبقى الملف كله.

~~~text
{ same: 895, ours: 42, theirs: 27, picked: 0 } keys: 963
DECIDE 1:
dish-0300
  base   {"ok":true,"by":"nour"}
  ours   {"ok":true,"by":"nour","note":"less salt"}
  theirs {"ok":true,"by":"karim","note":"more lemon"}
~~~

٦٩ تغيير اتحلوا لوحدهم، وواحد بس محتاج حد يسأل: الملاحظة بتاعة مين؟

~~~text node merge-json.mjs … dish-0300=theirs
{ same: 895, ours: 42, theirs: 27, picked: 1 } keys: 964
~~~

---

## ٣. متصدّقش السكربت: اثبت

احسبها بإيدك الأول: ٩٠٠ + ٤٠ + ٢٥ − ١ ممسوح = **٩٦٤**. مظبوط. بس العدد لوحده مبيمسكش قيمة غلط، فسكربت تاني بيسأل سؤال مختلف: «كل تغيير عمله طرف لوحده، موجود؟»

~~~js lost.mjs
// lost.mjs <base> <ours> <theirs> <result> : شغل مين ضاع في النتيجة؟
import { readFileSync } from 'node:fs';
const [base, ours, theirs, result] = process.argv.slice(2).map(p => JSON.parse(readFileSync(p, 'utf8')));
const text = (o, k) => (Object.hasOwn(o, k) ? JSON.stringify(o[k]) : '(absent)');
let lost = 0;
for (const [name, side, other] of [['ours', ours, theirs], ['theirs', theirs, ours]]) {
  for (const k of new Set([...Object.keys(base), ...Object.keys(side)])) {
    const changedHere = text(side, k) !== text(base, k), changedThere = text(other, k) !== text(base, k);
    if (changedHere && !changedThere && text(result, k) !== text(side, k)) { lost++; if (lost <= 3) console.log('lost from ' + name + ': ' + k); }
  }
}
for (const k of new Set([...Object.keys(base), ...Object.keys(result)])) {
  const b = text(base, k);
  if (text(ours, k) === b && text(theirs, k) === b && text(result, k) !== b) { lost++; console.log('nobody changed it, but the result did: ' + k); }
}
console.log(lost ? lost + ' change(s) lost' : 'nothing lost, ' + Object.keys(result).length + ' keys');
process.exit(lost ? 1 : 0);
~~~

~~~text
النتيجة = الملف المدموج     nothing lost, 964 keys
النتيجة = ours بس            lost from theirs: dish-0021 … 27 change(s) lost
النتيجة = theirs بس          lost from ours: dish-0007 …   42 change(s) lost
~~~

السطرين الأخرانيين هما التمن الحقيقي لـ [[--ours]] و [[--theirs]]. و git كان هيعتبر الاتنين «اتحل».

اللفة التانية في السكربت بتمسك العكس: مفتاح محدش لمسه والنتيجة غيّرته أو ضيّعته. جرّبتها بمسح [[dish-0100]] من النتيجة بإيدي:

~~~text
nobody changed it, but the result did: dish-0100
1 change(s) lost
~~~

---

## ٤. خليه لوحده: merge driver

لو الملف ده بيتعارض كل أسبوع. نجرّب من قبل الدمج، على فرع لوحده:

~~~bash
git switch -qc with-driver before
mkdir -p tools && cp merge-json.mjs tools/bykey.mjs
echo 'reviews.json merge=bykey' > .gitattributes
git add -f .gitattributes tools/bykey.mjs && git commit -qm "merge reviews by key"
git config merge.bykey.name "JSON by key"
git config merge.bykey.driver "node tools/bykey.mjs %O %A %B %A"
git tag driver-on
git merge small-change -m "merge small-change"
git merge karim
~~~

[[%O]] الأصل، و [[%A]] عندنا (وفيه بتتكتب النتيجة)، و [[%B]] عندهم. [[small-change]] اتدمج لوحده (941 مفتاح). وفرع كريم طبع [[DECIDE 1]] ووقف بـ [[UU reviews.json]] كالعادة. اقفل التجربة بـ [[git merge --abort]].

**فخين:**
- [[.gitattributes]] بيتنقل مع الريبو، و [[git config]] **لأ**. زميل معندوش الإعداد git بيدمجله بالسطور عادي، من غير ما يقول. حط سطر الإعداد في سكربت التجهيز.
- لما الـ driver يقف، الملف مفيهوش علامات [[<<<<<<<]]: فيه نسختك زي ما هي. لو عملت [[git add]] على طول تبقى عملت [[--ours]] بالظبط.

---

## ٥. حدود

- **في rebase الأسامي بتتقلب:** [[:2:]] هي الفرع اللي بتبني عليه و [[:3:]] شغلك. السكربت سليم، بس [[=ours]] معناها هتتغيّر (درس «ours و theirs في rebase»).
- **مفتاح مكرر في نفس الملف:** [[JSON.parse]] بياخد الأخير من غير ما يشتكي.
- المقارنة على **أول مستوى**: لو الاتنين غيّروا حقلين مختلفين جوه نفس الطبق بيتطبع للقرار، ومبيتدمجش لوحده. ده مقصود.
- مفاتيح كلها أرقام ([["12"]]) JavaScript بيرتبها الأول مهما عملت. لو أداتك بترتب غير كده الـ diff هيكبر.
- **ملف متولّد** (بيكتبه سكربت من مصدر تاني) مش محتاج ده كله: خد أي نسخة وولّده من جديد (درس «تعارض في ملفات متولّدة بس»).`,
          deep: {
            why: R`الملفات اللي بتزيد من كذا حد (ترجمات، مراجعات، إعدادات، أسعار) هي أكتر ملفات بتتعارض وأقل ملفات حد بيراجع دمجها. و [[--ours]] شكله «حل» وهو مسح: مبيظهرش غير بعد أسابيع لما حد يسأل «مش أنا كنت خلّصت ده؟».`,
            how: R`الدمج التلاتي بيقارن كل طرف **بالأصل** مش بالطرف التاني، فبيعرف مين غيّر. git بيعمله على السطور، واحنا عملناه على المفاتيح لأن المفتاح هو الوحدة المستقلة في الملف. واللي الاتنين غيّروه مفيش سكربت يعرف إجابته، فبيطلع للبني آدم لوحده من غير زحمة.`,
            when: R`ملف JSON شكله object فيه مفاتيح مستقلة، وأكتر من فرع بيزوّد فيه. لـ [[package-lock.json]] استخدم [[npm install]] بعد أي نسخة، مش السكربت ده.`,
            mistakes: R`- [[git checkout --ours]] «عشان نخلص».
- تدمج نسختين من غير الأصل، فالممسوح يرجع.
- تحل العلامات بإيدك وتعمل commit من غير [[JSON.parse]].
- تكتب الملف بمسافات غير بتاعة الأداة، فالـ diff يبقى كله.
- تكتفي بعدد المفاتيح.`,
          },
          sol: R`[[27 change(s) lost]]: ٢٥ طبق زوّدهم كريم، وتعديل [[dish-0021]]، ومسح [[dish-0500]]. git مكانش هيقول حاجة: [[git add]] وبعده commit وخلاص.

اتجرّب على git 2.56 و Node 24 من Git Bash على ويندوز 11، في ريبو معمل بإعدادات git منفصلة. الأسامي والأرقام مخترعة.`,
          ref: [
            { t: "git-show, gitrevisions: :<n>:<path>", url: "https://git-scm.com/docs/gitrevisions" },
            { t: "gitattributes: defining a custom merge driver", url: "https://git-scm.com/docs/gitattributes" },
            { t: "git-ls-files: --unmerged", url: "https://git-scm.com/docs/git-ls-files" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** الأصل [[{"a":1,"b":1,"c":1,"d":1}]]، وعندنا [[{"a":2,"b":1,"d":5}]]، وعندهم [[{"a":2,"b":3,"c":9,"d":1,"e":4}]]. لكل مفتاح قول النتيجة، ومين محتاج قرار، قبل ما تشغّل.`, done: R`خمس إجابات، و [[c]] هو الوحيد اللي محتاج قرار.`, sol: R`~~~bash
echo '{"a":1,"b":1,"c":1,"d":1}' > b.json
echo '{"a":2,"b":1,"d":5}' > o.json
echo '{"a":2,"b":3,"c":9,"d":1,"e":4}' > t.json
node merge-json.mjs b.json o.json t.json out.json
node merge-json.mjs b.json o.json t.json out.json c=ours; cat out.json
~~~

~~~text الناتج
{ same: 1, ours: 1, theirs: 2, picked: 0 } keys: 4
DECIDE 1:
c
  base   1
  ours   (absent)
  theirs 9
{ same: 1, ours: 1, theirs: 2, picked: 1 } keys: 4
{
  "a": 2,
  "b": 3,
  "d": 5,
  "e": 4
}
~~~

- [[a]] الاتنين كتبوا نفس القيمة: مفيش خلاف. [[b]] هما بس، و [[d]] احنا بس، و [[e]] إضافة منهم.
- [[c]]: احنا **مسحناه** وهما **عدّلوه**. دي أكتر حالة بتتنسي، واللي بيدمج من غير الأصل بيشوفها «إضافة منهم».
- [[c=ours]] معناها «خد قرارنا»، وقرارنا كان المسح، فالمفتاح مش في النتيجة.` },
            { lvl: 'تطبيق', t: R`**حقّق في اللي حصل:** زميلك حل التعارض من أسبوع بـ [[--ours]] وعمل commit. عندك الـ merge commit بس. طلّع النسخ التلاتة من التاريخ من غير ما الدمج يبقى مفتوح، وقول إيه اللي ضاع.`, done: R`أمرين أو تلاتة بيطلّعوا النسخ من الـ merge commit، و [[lost.mjs]] بيعدّ اللي ضاع.`, sol: R`~~~bash
M=$(git log --merges -1 --format=%H)
git show "$(git merge-base "$M^1" "$M^2")":reviews.json > ../s1.json
git show "$M^1":reviews.json > ../s2.json
git show "$M^2":reviews.json > ../s3.json
git show "$M":reviews.json   > ../result.json
node lost.mjs ../s1.json ../s2.json ../s3.json ../result.json
~~~

~~~text الناتج
lost from theirs: dish-0021
lost from theirs: dish-0500
lost from theirs: dish-0941
27 change(s) lost
~~~

- [[M^1]] الفرع اللي كنت واقف عليه وقت الدمج، و [[M^2]] الفرع اللي اتدمج، و [[merge-base]] الأصل المشترك. نفس الأرقام ١ و ٢ و ٣.
- مفيش حاجة ضاعت من git نفسه: كل النسخ لسه في التاريخ، فتقدر تشغّل [[merge-json.mjs]] دلوقتي وتعمل commit بالتصليح.
- الغلطة الشائعة: [[git revert]] للـ merge. بيشيل شغل كريم **كله**، ومش هيرجع بدمج تاني عادي.` },
            { lvl: 'تطبيق', t: R`**صلّح البايظ:** [[const merged = { ...ours, ...theirs }]]. شغّلها على نسخ المعمل، ووري بـ [[lost.mjs]] إيه اللي ضاع بالظبط، وفسّر كل نوع.`, done: R`عدد وأسامي، وتفسير لـ [[dish-0007]].`, sol: R`~~~bash
node -e 'const f=require("fs"),r=n=>JSON.parse(f.readFileSync(n));f.writeFileSync("../spread.json",JSON.stringify({...r("../s2.json"),...r("../s3.json")}))'
node lost.mjs ../s1.json ../s2.json ../s3.json ../spread.json
~~~

~~~text الناتج
lost from ours: dish-0007
lost from ours: dish-0014
lost from theirs: dish-0500
3 change(s) lost
~~~

- [[dish-0007]] و [[dish-0014]]: نور عدّلتهم، ونسخة كريم فيها القيمة **القديمة** زي الأصل، والـ spread كتبها فوق تعديلها.
- [[dish-0500]]: كريم مسحه، بس لسه عند نور، فرجع.
- الإضافات سليمة، وده اللي بيخدع: العدد [[965]] شكله «كله موجود». زيادة واحد عن الصح مش هتلفت نظر حد.` },
            { lvl: 'تحدي', t: R`**driver محدش مركّبه:** اعمل الـ driver (القسم ٤)، وبعدين امسح [[merge.bykey.driver]] بس وسيب [[merge.bykey.name]]، وجرّب تدمج [[small-change]]. وبعدين امسح الاتنين وجرّب. أنهي حالة أخطر؟ واكتب سطر فحص يمنعها.`, done: R`شفت رسالتين مختلفتين، وعندك أمر بيخرج بكود غير صفر لو الإعداد ناقص.`, sol: R`~~~bash
git reset -q --hard driver-on                  # الفرع with-driver قبل أي دمج
git config --unset merge.bykey.driver
git merge small-change
git reset -q --hard driver-on
git config --remove-section merge.bykey
git merge small-change
~~~

~~~text الناتج
$ git merge small-change     (الاسم بس موجود)
fatal: custom merge driver bykey lacks command line.
$ git merge small-change     (مفيش ولا إعداد)
Auto-merging reviews.json
CONFLICT (content): Merge conflict in reviews.json
Automatic merge failed; fix conflicts and then commit the result.
~~~

- الاسم موجود من غير أمر: git بيقف بـ [[fatal]]. مزعج، بس واضح.
- الاتنين مش موجودين (وده حال أي clone جديد): git بيتجاهل السطر اللي في [[.gitattributes]] **من غير ولا كلمة**، ويدمج بالسطور. دي الأخطر، لأنك فاكر إنك محمي.

~~~bash
git config --get merge.bykey.driver > /dev/null || { echo "run: git config merge.bykey.driver 'node tools/bykey.mjs %O %A %B %A'" >&2; exit 1; }
~~~

حطه في سكربت تجهيز المشروع أو في أول الـ CI. git مبيشغّلش أوامر جاية من الريبو لوحده، وده مقصود: لو كان بيعمل كده أي clone كان هيشغّل كود غريب على جهازك.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > merge-json.mjs <<'EOF'
// merge-json.mjs <base> <ours> <theirs> <out> [key=ours|theirs ...] : يدمج بالمفتاح مش بالسطر
import { readFileSync, writeFileSync } from 'node:fs';
const [basePath, oursPath, theirsPath, out, ...picks] = process.argv.slice(2);
const read = p => {
  const v = JSON.parse(readFileSync(p, 'utf8'));
  if (v === null || typeof v !== 'object' || Array.isArray(v)) throw new Error(p + ' is not a JSON object');
  return v;
};
const base = read(basePath), ours = read(oursPath), theirs = read(theirsPath);
const pick = new Map(picks.map(p => { const i = p.lastIndexOf('='); return [p.slice(0, i), p.slice(i + 1)]; }));
const has = (o, k) => Object.hasOwn(o, k);
const text = (o, k) => (has(o, k) ? JSON.stringify(o[k]) : '(absent)');

const merged = Object.create(null), count = { same: 0, ours: 0, theirs: 0, picked: 0 }, open = [];
for (const k of [...new Set([base, ours, theirs].flatMap(Object.keys))].sort()) {
  const b = text(base, k), o = text(ours, k), t = text(theirs, k);
  let from;
  if (o === t) { from = ours; count.same++; }              // زي بعض (أو الاتنين مسحوه)
  else if (o === b) { from = theirs; count.theirs++; }     // اتغيّر عندهم بس
  else if (t === b) { from = ours; count.ours++; }         // اتغيّر عندنا بس
  else if (pick.has(k)) { from = { ours, theirs }[pick.get(k)]; count.picked++; }
  if (!from) { open.push(k + '\n  base   ' + b + '\n  ours   ' + o + '\n  theirs ' + t); continue; }
  if (has(from, k)) merged[k] = from[k];
}
console.log(count, 'keys:', Object.keys(merged).length);
if (open.length) { console.log('DECIDE ' + open.length + ':\n' + open.join('\n')); process.exit(1); }
writeFileSync(out, JSON.stringify(merged, null, 2) + '\n');
EOF
export HOME="$PWD" GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL="$PWD/cfg"
git config --global user.name lab; git config --global user.email lab@lab.example
git init -q r && cd r
put() { node -e 'require("fs").writeFileSync("r.json", JSON.stringify(JSON.parse(process.argv[1]), null, 2) + "\n")' "$1"; }
put '{"a":1,"b":1,"c":1}'; git add .; git commit -qm base; main=$(git branch --show-current)
git switch -qc other; put '{"a":1,"c":7,"y":2}'; git commit -qam theirs
git switch -q "$main"; put '{"a":5,"b":1,"c":8,"x":1}'; git commit -qam ours
git merge other > /dev/null; echo "merge exit=$?"
for n in 1 2 3; do git show :$n:r.json > ../s$n.json; done
node ../merge-json.mjs ../s1.json ../s2.json ../s3.json r.json; echo "undecided exit=$?"
node ../merge-json.mjs ../s1.json ../s2.json ../s3.json r.json c=theirs; echo "decided exit=$?"
node -p 'JSON.stringify(JSON.parse(require("fs").readFileSync("r.json")))'`, expect: [R`merge exit=1`, R`DECIDE 1:`, R`undecided exit=1`, R`decided exit=0`, R`{"a":5,"c":7,"x":1,"y":2}`] },
          ],
        },
        {
          cmd: "توقف شغل كبير في النص من غير ما تضيّع حاجة",
          title: "كذا worktree وكل واحد في حالة ولازم تقف دلوقتي: وقّف اللي بيكتب، اعرف إيه اللي مش موجود غير على جهازك، افحص الملف المقطوع، واكتب نقطة وقوف تتفهم بعد أسبوع",
          learn: R`تعرف بسكربت واحد إيه اللي هيضيع لو الجهاز وقف دلوقتي (ملفات، commits من غير push، commit من غير فرع، stash)، وتحفظ النص اللي ناقص برسالة صادقة، وتنقل اللي برّه الريبو وتتأكد إن النسخة شغّالة.`,
          out: R`[[where.sh]] كان بيقول [[NOT SAFE YET]] على خمس حاجات مختلفة، وبعد الحفظ بيقول [[SAFE: everything is on the remote]].`,
          desc: R`شغّال على متجر في تلات worktrees مرة واحدة: سلة، وبحث، وتجربة خصم. ولازم تقف: الجهاز هيتقفل، أو هتغيّره، أو الشغل نفسه اتأجّل.
«هاعمل stash وأمشي» بتسيب كل ده على جهاز واحد، ومن غير كلمة عن إيه الناقص. الترتيب:
1. **وقّف اللي بيكتب** في الملفات الأول.
2. اعرف حالة كل worktree مرة واحدة.
3. افحص الملفات اللي في النص: كاملة ولا مقطوعة؟
4. commit بالأسامي، ورسالته تقول إيه الناقص، و push.
5. اللي برّه الريبو: انسخه وشغّل النسخة.
6. نقطة وقوف، وتجربتها من clone جديد.`,
          example: R`bash where.sh
bash whole.sh ../shop-cart
git -C ../shop-cart add count.js add.js
git -C ../shop-cart commit -F ../cart-message.txt
git -C ../shop-try switch -c try-discount
git stash branch saudi-prices
git push -u origin cart search try-discount saudi-prices`,
          lines: [
            R`الجرد: كل worktree، وكام ملف مش متحفظ، وكام commit مش على أي remote، والـ stash.`,
            R`كل ملف متعدّل أو جديد: بيتقري كامل ولا اتقطع في النص؟`,
            R`الملفات بأساميها، مش [[git add .]]، عشان ميدخلش ملف مؤقت.`,
            R`commit بالرسالة اللي كتبتها في ملف: خلص إيه، وناقص إيه، والخطوة الجاية.`,
            R`commit كان من غير فرع. الأمر ده بيعمله اسم، والشغل زي ما هو.`,
            R`بيرجّع آخر stash على فرع جديد من نفس المكان اللي اتعمل فيه، ويشيله من القايمة. بعده [[git commit -a]].`,
            R`كل الفروع على الـ remote. من هنا الشغل مبقاش مربوط بجهازك.`,
          ],
          try: R`في مشروع عندك شغّل [[git worktree list]] و [[git stash list]] و [[git log --branches --not --remotes --oneline]]. فيه حاجة مش موجودة غير على جهازك؟`,
          pre: ["git/git worktree", "git/git stash", { to: "git/commit لملفاتك بس", why: R`عشان الـ add بالأسامي` }],
          teach: R`## المعمل: خمس حالات في مشروع واحد

~~~bash lab.sh
#!/usr/bin/env bash
# lab.sh : متجر مخترع، و remote محلي، وتلات worktrees كل واحد في حالة
set -e
git init -q --bare origin.git
git init -q shop && cd shop
printf '.env\nnode_modules/\n' > .gitignore
echo 'export const total = items => items.reduce((s, i) => s + i.price, 0);' > total.js
echo '{ "currency": "EGP" }' > config.json
git add . && git commit -qm "shop: start"
git remote add origin ../origin.git && git push -q -u origin main
git worktree add -q -b cart ../shop-cart
git worktree add -q -b search ../shop-search
git worktree add -q --detach ../shop-try
# cart: ملف سليم، وملف اتقطع وهو بيتكتب، و .env متجاهل
echo 'export const count = items => items.length;' > ../shop-cart/count.js
printf 'export function addItem(cart, item) {\n  const old = cart.find(i => i.id === item.id);\n  if (old) { old.qty +' > ../shop-cart/add.js
echo 'API_URL=http://127.0.0.1:9' > ../shop-cart/.env
# search: commit متعملوش push
echo 'export const find = (list, q) => list.filter(x => x.name.includes(q));' > ../shop-search/find.js
git -C ../shop-search add . && git -C ../shop-search commit -qm "search: find by name"
# try: commit من غير فرع خالص
echo 'export const discount = p => p * 0.9;' > ../shop-try/discount.js
git -C ../shop-try add . && git -C ../shop-try commit -qm "try: discount"
# main: حاجة في الـ stash من زمان
echo '{ "currency": "SAR" }' > config.json && git stash push -q -m "saudi prices"
~~~

شغّله في فولدر فاضي، وبعدين [[cd shop]]. وحط [[where.sh]] و [[whole.sh]] جنب الفولدر وشغّلهم بـ [[bash ../where.sh]].

السكربت محتاج إن الفرع الأساسي اسمه [[main]]. لو git عندك لسه بيبدأ بـ [[master]]: [[git config --global init.defaultBranch main]].

---

## ١. وقّف اللي بيكتب، قبل ما تبص

سيرفر التطوير، والـ watcher، والسكربت اللي بيولّد ملفات، والأداة اللي بتعدّل كود. طول ما هما شغّالين الجرد بيبقى قديم بعد ثانية، وممكن تعمل commit لملف نصّه مكتوب.

وقّف **اللي انت شغّلته** بس، ومن نفس الترمنال بـ [[Ctrl+C]] عشان يلحق يقفل الملف. ومتوقفش كل [[node]] على الجهاز: فيهم حاجات مش بتاعتك.

---

## ٢. الجرد: إيه اللي مش موجود غير هنا؟

[[git status]] بيجاوب سؤال أصغر: «فيه إيه متغيّر في الفولدر ده؟». السؤال الصح: «لو الجهاز ده اختفى، إيه اللي هيروح معاه؟»، وليه أربع إجابات.

~~~bash where.sh
#!/usr/bin/env bash
# where.sh : لو الجهاز ده وقف دلوقتي، إيه اللي مش موجود غير هنا؟
set -euo pipefail
when=""
git fetch -q --all || { echo "fetch failed: counts below are against old remote refs"; when=" as of the last fetch"; }
risk=0
while IFS= read -r dir; do
  [ -d "$dir" ] || { echo "$(basename "$dir"): folder is gone (git worktree prune)"; continue; }
  branch=$(git -C "$dir" symbolic-ref --short -q HEAD || echo "NO BRANCH")
  files=$(git -C "$dir" status --porcelain -uall | wc -l)
  local_only=$(git -C "$dir" rev-list --count HEAD --not --remotes)
  ignored=$(git -C "$dir" status --porcelain --ignored | grep '^!!' | cut -c4- | grep -v node_modules | paste -sd' ' || true)
  printf '%-12s %-10s files:%d  commits not pushed:%d%s\n' "$(basename "$dir")" "$branch" "$files" "$local_only" "$__{ignored:+  ignored: $ignored}"
  [ "$files" -eq 0 ] && [ "$local_only" -eq 0 ] || risk=1
done < <(git worktree list --porcelain | sed -n 's/^worktree //p')
stashes=$(git stash list | wc -l)
[ "$stashes" -eq 0 ] || { echo "stash entries: $stashes"; risk=1; }
[ "$risk" -eq 0 ] && echo "SAFE: everything is on the remote$when" || echo "NOT SAFE YET"
exit "$risk"
~~~

- [[git worktree list --porcelain]] بيطلّع سطر [[worktree <path>]] لكل نسخة. الشكل ده معمول للسكربتات، والمسارات اللي فيها مسافات سليمة فيه.
- [[git -C "$dir"]] = «شغّل الأمر كأنك واقف هناك»، من غير [[cd]].
- [[symbolic-ref -q HEAD]] بيفشل لو مفيش فرع. دي حالة detached.
- [[rev-list --count HEAD --not --remotes]]: commits أقدر أوصلها من هنا ومش موجودة على **أي** فرع في أي remote.
- [[git fetch]] في الأول: من غيره المقارنة بآخر صورة عندك عن الـ remote. ولو النت مقطوع بيكمّل، بس كلمة [[SAFE]] بييجي جنبها [[as of the last fetch]].
- [[--ignored]] بيطبع الملفات اللي [[.gitignore]] مخبّيها، زي [[.env]]. مش بتترفع، فلازم تعرف إنها موجودة وتحفظها في مكان أسرارك.

~~~text bash ../where.sh
shop         main       files:0  commits not pushed:0
shop-cart    cart       files:2  commits not pushed:0  ignored: .env
shop-search  search     files:0  commits not pushed:1
shop-try     NO BRANCH  files:0  commits not pushed:1
stash entries: 1
NOT SAFE YET
~~~

بص على [[shop-search]] و [[shop-try]]: [[files:0]]، يعني [[git status]] فيهم **نضيف تمامًا**، وفيهم شغل مش موجود في أي حتة تانية.

**السكربت ليه حدود:** بيسأل عن الفرع المفتوح في كل worktree بس، فـ commit على فرع مش مفتوح دلوقتي بيعدّي منه. السطرين اللي بيقفلوا الثغرة دي في التمرين الرابع، ضيفهم قبل ما تعتمد عليه.

---

## ٣. الملف اللي في النص: ناقص ولا مقطوع؟

ناقص = الكود سليم والفكرة لسه. مقطوع = الكتابة وقفت في نص سطر. الاتنين يتحفظوا، بس الرسالة لازم تقول أنهي فيهم، عشان اللي هيكمّل ميفتكرش إن الكود ده كان شغّال.

~~~bash whole.sh
#!/usr/bin/env bash
# whole.sh <worktree> : الملفات المتعدّلة والجديدة، كل واحد كامل ولا اتقطع؟
cd "$1" || exit 2
bad=0 n=0
while IFS= read -r -d '' f; do
  [ -f "$f" ] || continue
  n=$((n + 1))
  case $f in
    *.js|*.mjs) out=$(node --check "$f" 2>&1) || { bad=1; echo "CUT  $f: $(grep -m1 Error <<< "$out")"; continue; };;
    *.json)     out=$(node -e 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"))' "$f" 2>&1) || { bad=1; echo "CUT  $f: $(grep -m1 Error <<< "$out")"; continue; };;
    *)          echo "?    $f (no check for this type, open it)"; continue;;
  esac
  echo "ok   $f"
done < <(git ls-files -z --modified --others --exclude-standard)
echo "$n file(s) looked at"; exit $bad
~~~

~~~text bash ../whole.sh ../shop-cart
CUT  add.js: SyntaxError: Unexpected end of input
ok   count.js
2 file(s) looked at
~~~

- [[node --check]] بيقرا الملف من غير ما يشغّله.
- [[Unexpected end of input]] = الملف خلص قبل ما القوس يتقفل. دي بصمة القطع.
- **[[ok]] معناها «بيتقري»، مش «صح».** ملف اتقطع بالظبط بين دالتين هيطلع [[ok]]. بعد الفحص ده شغّل اختبارات المشروع لو فيه.
- نوع ملف السكربت ميعرفوش بيطبع [[?]] وتفتحه بنفسك، بدل ما يعدّيه كأنه سليم.

---

## ٤. commit صادق، و push

~~~text cart-message.txt
WIP cart: count works; add.js is cut at line 3

Done: count.js.
Not done: addItem (qty line is half written, file does not parse), no tests.
Next: finish old.qty += item.qty, then the push for a new item.
~~~

[[WIP]] = work in progress. السطر الأول بيقول الحالة، و [[Next:]] أول حاجة تعملها لما ترجع. مش «هكمّل السلة»، لكن أنهي سطر.

باقي الحالات:

~~~bash
git -C ../shop-try switch -c try-discount     # الـ commit بقى له اسم
git stash branch saudi-prices                 # الـ stash بقى فرع
git commit -am "WIP config: saudi prices, from the stash"
git switch main
git push -u origin cart search try-discount saudi-prices
bash ../where.sh
~~~

~~~text
shop         main       files:0  commits not pushed:0
shop-cart    cart       files:0  commits not pushed:0  ignored: .env
shop-search  search     files:0  commits not pushed:0
shop-try     try-discount files:0  commits not pushed:0
SAFE: everything is on the remote
~~~

**فيه حد بيراجع كل push؟** فرع WIP هيشغّل الـ CI ويطلع أحمر، وده متوقع. ومتدمجوش كده: لما تكمّل، [[git commit --amend]] أو [[git rebase -i]] بيخفوا الـ WIP.

### ليه مش [[git stash]]؟

- الـ stash **واحد لكل الـ worktrees**. جرّبت [[git -C ../shop-search stash list]] فطلعلي الـ stash اللي اتعمل في [[shop]].
- [[git push]] مبيرفعوش، فلسه على جهاز واحد.
- مكان الشرح سطر واحد.

الـ stash لدقايق جوه نفس الفولدر. لوقفة، commit.

---

## ٥. الشغل اللي برّه الريبو

سكربت تحليل في فولدر مؤقت، ونتايج جمّعتها في ساعتين. الفولدر المؤقت بيتمسح لوحده. انسخه لمكان ثابت، وبعدين **شغّل النسخة والأصل مش موجود**:

~~~text
الأصل في مكانه:        node keep/report/report.mjs   →   2 products
بعد ما غيّرت اسم الأصل:  نفس الأمر                     →   Error: ENOENT: no such file or directory, open '…\tmp-work\prices.json'
~~~

النسخة كانت بتقرا البيانات من الفولدر **القديم** بمسار كامل مكتوب جواها. كانت هتبان سليمة لحد يوم ما المؤقت يتمسح. (التصليح في التدريب التالت.)

---

## ٦. نقطة الوقوف

~~~bash note.sh
#!/usr/bin/env bash
# note.sh : نقطة الوقوف، سطر لكل فرع: آخر commit، وناقصه إيه
set -euo pipefail
echo "# Stopping point $(date +%F)"
git for-each-ref --sort=-committerdate --format='%(refname:short)' refs/heads | while IFS= read -r b; do
  echo; echo "## $b  ($(git log -1 --format=%h "$b"), $(git rev-list --count "main..$b") ahead of main)"
  git log -1 --format=%s "$b"
  next=$(git log -1 --format=%b "$b" | sed -n 's/^Next: */Next: /p')
  echo "$__{next:-Next: NOT WRITTEN}"
done
~~~

بيقرا سطر [[Next:]] من رسالة كل فرع. بعد commit السلة، وقبل باقي الفروع:

~~~text
# Stopping point 2026-12-24

## cart  (ad54b89, 1 ahead of main)
WIP cart: count works; add.js is cut at line 3
Next: finish old.qty += item.qty, then the push for a new item.

## search  (ffa18dc, 1 ahead of main)
search: find by name
Next: NOT WRITTEN
~~~

(وبعدهم [[main]] بنفس الشكل.) [[NOT WRITTEN]] بيفكّرك باللي لسه محتاج منك جملة.

**التأكيد الأخير:** clone جديد في فولدر تاني، و [[git switch cart]]. لو لقيت الملفين والرسالة، يبقى تقدر تكمّل من أي جهاز.`,
          deep: {
            why: R`الشغل مبيضيعش وانت شغّال، بيضيع في الوقفة: stash محدش فاكره، commit من غير فرع، وفولدر مؤقت اتمسح. وأغلى حاجة بتضيع هي اللي كان في دماغك: إيه الناقص، وليه الملف ده شكله غريب.`,
            how: R`كل worktree ليه فولدر و HEAD وindex لوحده، بس الـ commits والفروع والـ stash كلهم في [[.git]] واحد. فـ [[git status]] في كل فولدر بيشوف الملفات بس، ومبيشوفش هل الـ commits وصلت الـ remote. عشان كده الجرد بيسأل السؤالين.`,
            when: R`قبل ما تفرمت أو تبدّل جهاز، وقبل إجازة، ولما شغل كبير يتأجّل، وقبل ما تمسح worktrees قديمة.`,
            mistakes: R`- تجرد والـ watcher لسه بيكتب.
- [[git status]] نضيف = «كله محفوظ».
- [[git add .]] وانت مستعجل.
- رسالة [[WIP]] من غير ولا كلمة.
- تنسخ الفولدر المؤقت ومتشغّلش النسخة.`,
          },
          sol: R`[[git worktree list]] بيقولك فيه كام نسخة، و [[git stash list]] اللي نسيته، والتالت بيطبع كل commit على فروعك مش موجود على أي remote. لو طلع فاضي مش معناه إن مفيش: commit على detached HEAD مش تحت أي فرع، و [[where.sh]] بيمسكه لأنه بيسأل عن [[HEAD]] بتاع كل worktree.

اتجرّب على git 2.56 و Node 24 من Git Bash على ويندوز 11، والـ remote فولدر [[--bare]] محلي. المشروع مخترع.`,
          ref: [
            { t: "git-worktree: list --porcelain, remove", url: "https://git-scm.com/docs/git-worktree" },
            { t: "git-rev-list: --not, --remotes", url: "https://git-scm.com/docs/git-rev-list" },
            { t: "git-stash: branch", url: "https://git-scm.com/docs/git-stash" },
            { t: "Node.js CLI: --check", url: "https://nodejs.org/api/cli.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** في المعمل قبل الحفظ، هتشغّل [[git worktree remove]] على [[shop-cart]] و [[shop-search]] و [[shop-try]]. git هيمنعك من أنهي؟ وأنهي واحد هيضيع منه شغل؟`, done: R`إجابة للتلاتة قبل ما تشغّل، وأمر بيرجّع اللي ضاع.`, sol: R`~~~text الناتج
$ git worktree remove ../shop-cart
fatal: '../shop-cart' contains modified or untracked files, use --force to delete it
$ git worktree remove ../shop-search
$ git worktree remove ../shop-try
$ git branch
+ cart
* main
  search
~~~

- [[shop-cart]] اترفض: فيه ملفات مش متحفظة.
- [[shop-search]] اتمسح، والـ commit سليم على فرع [[search]].
- [[shop-try]] اتمسح **من غير ولا تحذير**، والـ commit بتاعه مش على فرع. git بيحمي الملفات، مش الـ commits.

ترجّعه، قبل ما git ينضّف الـ commits اللي محدش بيشاور عليها:

~~~bash
git fsck --lost-found | awk '/commit/ {print $3}' | while read c; do git log -1 --format='%H %s' "$c"; done
git branch try-discount 7470c2c
~~~

~~~text
7470c2ce5f63ed0cce9353d95d8486f57132304e try: discount
~~~

الـ hash عندك مختلف: خد اللي طلعلك.` },
            { lvl: 'تطبيق', t: R`**الـ stash المشترك:** اعمل [[git stash push -m "search half"]] من [[shop-search]] بعد ما تعدّل [[find.js]]، وبعدين [[git stash pop]] من [[shop]]. وقّف نفسك قبل ما تصلّح: إيه اللي حصل، وهل الشغل ضاع؟`, done: R`فسّرت رسالة التعارض، ورجّعت [[shop]] نضيف، ورجّعت التعديل في مكانه الصح.`, sol: R`~~~text الناتج
stash@{0}: On search: search half
stash@{1}: On main: saudi prices

CONFLICT (modify/delete): find.js deleted in Updated upstream and modified in Stashed changes.  Version Stashed changes of find.js left in tree.
The stash entry is kept in case you need it again.
DU find.js
~~~

[[pop]] خد آخر واحد في القايمة المشتركة، وهو بتاع البحث. و [[find.js]] مش موجود على [[main]]، فتعارض. الشغل مضاعش: الـ pop اللي بيتعارض **مبيمسحش** الـ stash.

~~~bash
git rm -f find.js                              # main يرجع نضيف
git -C ../shop-search stash pop 'stash@{0}'    # في مكانه
~~~

لو الملف كان موجود على الفرعين كان هيتطبّق في المكان الغلط **من غير تعارض** ويتمسح من القايمة. دي الحالة اللي بتخوّف.` },
            { lvl: 'تطبيق', t: R`**نسخة بتكدب:** اعمل فولدر [[tmp-work]] فيه [[prices.json]] ([[{"tea":25,"rice":40}]]) و [[report.mjs]] بيقراه بمسار كامل ويطبع عدد المنتجات. انسخه لـ [[keep/report]]، واثبت إن النسخة مش مستقلة، وصلّحها.`, done: R`النسخة بتشتغل و [[tmp-work]] مش موجود.`, sol: R`~~~bash
mkdir -p tmp-work keep && cd tmp-work
echo '{"tea":25,"rice":40}' > prices.json
cat > report.mjs <<E
import { readFileSync } from "node:fs";
const prices = JSON.parse(readFileSync("$(pwd -W 2>/dev/null || pwd)/prices.json", "utf8"));
console.log(Object.keys(prices).length, "products");
E
cd .. && cp -r tmp-work keep/report
node keep/report/report.mjs                 # 2 products  (بيكدب)
mv tmp-work tmp-work.off
node keep/report/report.mjs                 # ENOENT … tmp-work\prices.json
~~~

[[pwd -W]] بيدّي مسار ويندوز في Git Bash، وعلى لينكس وماك بيفشل فبناخد [[pwd]]. التصليح: المسار بالنسبة **للسكربت نفسه**:

~~~js keep/report/report.mjs
import { readFileSync } from "node:fs";
const prices = JSON.parse(readFileSync(new URL("prices.json", import.meta.url), "utf8"));
console.log(Object.keys(prices).length, "products");
~~~

~~~text
2 products
~~~

[[import.meta.url]] عنوان الملف اللي شغّال. و [[mv]] بدل [[rm]] في التجربة: لو النسخة طلعت ناقصة الأصل لسه عندك.` },
            { lvl: 'تحدي', t: R`**اهجم على [[where.sh]]:** إيه الشغل اللي ممكن يضيع والسكربت هيقول عليه [[SAFE]]؟ هات حالتين على الأقل، واثبت واحدة منهم في المعمل.`, done: R`حالة شغّالة طلع فيها [[SAFE]] وفيه شغل محلي بس.`, sol: R`الأوضح: commit على فرع **مش مفتوح في أي worktree**. السكربت بيسأل عن [[HEAD]] بتاع كل نسخة بس. بعد ما وصلت لـ [[SAFE]]:

~~~bash
git switch -qc idea && echo 1 > idea.txt && git add idea.txt && git commit -qm "idea" && git switch -q main
bash ../where.sh | tail -1
git log --branches --not --remotes --oneline
~~~

~~~text
SAFE: everything is on the remote
8767c9c idea
~~~

فزوّد السؤال ده في السكربت قبل السطر الأخير:

~~~bash
left=$(git log --branches --not --remotes --oneline)
[ -z "$left" ] || { echo "on branches, not pushed:"; echo "$left"; risk=1; }
~~~

حالات تانية:
- **الملفات المتجاهلة** ([[.env]]): بيطبعها ومبيحسبهاش خطر، عن قصد، لأنها مش هتترفع أصلًا.
- **tags محلية:** [[git push --tags]].
- **فرع اتمسح من الـ remote وصورته لسه عندك** ([[origin/old]]): الشغل بيبان مرفوع وهو مش هناك. [[git fetch --prune]] بيشيل الصور القديمة.
- **commits عملتلها [[reset]]:** في الـ reflog بس، ومش بيطلعوا في أي سؤال من دول.
- **اللي برّه الريبو كله:** مفيش أمر git يعرفه. ده دورك في خطوة ٥.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export HOME="$PWD" GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL="$PWD/cfg"
git config --global user.name lab; git config --global user.email lab@lab.example; git config --global init.defaultBranch main
cat > whole.sh <<'EOF'
#!/usr/bin/env bash
# whole.sh <worktree> : الملفات المتعدّلة والجديدة، كل واحد كامل ولا اتقطع؟
cd "$1" || exit 2
bad=0 n=0
while IFS= read -r -d '' f; do
  [ -f "$f" ] || continue
  n=$((n + 1))
  case $f in
    *.js|*.mjs) out=$(node --check "$f" 2>&1) || { bad=1; echo "CUT  $f: $(grep -m1 Error <<< "$out")"; continue; };;
    *.json)     out=$(node -e 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8"))' "$f" 2>&1) || { bad=1; echo "CUT  $f: $(grep -m1 Error <<< "$out")"; continue; };;
    *)          echo "?    $f (no check for this type, open it)"; continue;;
  esac
  echo "ok   $f"
done < <(git ls-files -z --modified --others --exclude-standard)
echo "$n file(s) looked at"; exit $bad
EOF
git init -q --bare origin.git; git init -q shop; cd shop
echo 1 > a.txt; git add .; git commit -qm start; git remote add origin ../origin.git; git push -q -u origin main
git worktree add -q --detach ../try; echo 2 > ../try/b.txt; git -C ../try add .; git -C ../try commit -qm lost
echo "dirty=$(git -C ../try status --porcelain | wc -l | tr -d ' ') local=$(git -C ../try rev-list --count HEAD --not --remotes)"
printf 'export function f() {\n  return 1 +' > cut.mjs; echo '{"a":1}' > ok.json
bash ../whole.sh .; echo "whole exit=$?"
git worktree remove ../try; echo "remove exit=$?"
git fsck --lost-found 2>/dev/null | grep -c commit`, expect: [R`dirty=0 local=1`, R`CUT  cut.mjs: SyntaxError`, R`ok   ok.json`, R`whole exit=1`, R`remove exit=0`] },
          ],
        },
      ],
    },
]);
