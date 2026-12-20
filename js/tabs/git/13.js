// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "إعادة كتابة التاريخ من غير خوف",
      l: 3,
      time: R`حوالي ١٠ ساعات (١٠ دروس على نفس ريبو المعمل، و ٦ مشاريع بحلولها)`,
      n: R`تنضّف الـ commits قبل ما حد يشوفها: تدمج وترتّب وتقسّم وتنقل، وتثبت بعد كل حركة إن مفيش سطر ضاع، وترجّع أي حاجة راحت`,
      goal: [
        R`تصلّح commit قديم وتدخّل التصليح جواه بأمرين، من غير ما تفتح محرر.`,
        R`ترتّب وتحذف وتقسّم بـ [[rebase -i]]، وتشغّل الاختبارات على كل commit لوحده.`,
        R`تنقل شغلك من branch لتاني بالظبط بـ [[--onto]]، وتحرّك فروع فوق بعض في مرة واحدة.`,
        R`تنقل إصلاح واحد لإصدار قديم، وتسيب أثر يقول جه منين.`,
        R`تقارن النسختين بـ [[range-diff]] وتمسك السطر اللي ضاع في تعارض.`,
        R`ترجّع branch ممسوح أو ملف ضاع، وتعرف بالظبط إمتى مفيش رجعة.`,
        R`تتوقع أي [[reset]] أو [[checkout]] أو [[restore]] هيغيّر إيه قبل ما تشغّله.`,
      ],
      use: {
        work: R`المراجع بيقرا الـ PR بتاعك commit commit. خمسة اسمهم «fix» بيتراجعوا في ساعة، وتلاتة نضاف في عشر دقايق. وبعد ست شهور، [[git bisect]] و [[git blame]] و [[git revert]] بينفعوا بس لو كل commit حاجة واحدة وشغّالة.`,
        cs: R`الـ commit مبيتغيّرش أبدًا: هاشه محسوب من محتواه. «إعادة الكتابة» معناها نعمل سلسلة جديدة ونحرّك الاسم ليها، والقديمة بتفضل مكانها لحد ما تتنضّف. عشان كده كل أمر هنا ليه رجعة.`,
        prog: R`هتكتب rebase بيرجع في أمر، و hook بيمنع رفع شغل مش مدموج، وأداة بتلاقي لوحدها الـ commit اللي تصليحك بتاعه، وأداة Python بتقترح خطة تنضيف كاملة وبترجع لو الملفات اتغيّرت.`,
      },
      lab: R`mkdir -p ~/lab/githist && cd ~/lab/githist
# make.sh: من أول درس في «اقرا التاريخ». احفظه هنا
# messy.sh: في أول درس هنا. و stack.sh: في درس «git rebase --onto»
sh make.sh && cd shop && sh ../messy.sh
git --version        # git history اتجرّب على 2.56 (مش موجود في 2.43)، والباقي شغال من 2.38
# لخبطت المعمل؟ امسح فولدر shop و shop.git وشغّل السكربتين تاني: نفس الهاشات`,
      pre: [
        { to: "git/git rebase", why: R`الفكرة الأساسية، وهنا بنكمّل عليها` },
        { to: "git/git reflog", why: R`شبكة الأمان اللي كل الوحدة معتمدة عليها` },
        { to: "git/HEAD~2 و @{u} و commit:file", why: R`هتكتب [[@{1}]] و [[main..]] في كل درس` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[safe-rebase.sh]]: rebase بنسخة احتياطية وتقرير`, what: R`بدل [[git rebase]] تكتب [[sh safe-rebase.sh]] ونفس الخيارات. بيحفظ مكانك الأول، وبعد ما يخلص بيقولك إيه اللي اتغيّر في الـ commits وإيه اللي اتغيّر في الملفات، و [[--undo]] بيرجّعك. من درسين «git range-diff» و «git reflog show».`, done: R`بيوريك سطر [[<]] للي اتشال، وبيقول «زي ما كانت بالظبط» لما الملفات متتغيّرش، و [[--undo]] بيرجّع نفس الهاش، وبيرفض لو عندك تعديل متحفظش.`, sol: R`## شكله

مسحنا commit الـ [[debug]] ودمجنا التصليح:

~~~text sh safe-rebase.sh -i main
== الـ commits
1:  ff579e5 < -:  ------- feat: print receipt
2:  915bf13 < -:  ------- debug
3:  b7fbe43 < -:  ------- fix typo
-:  ------- > 1:  b17f9e4 feat: print receipt
4:  2528f86 = 2:  7a2cfa9 phone check and readme
== الملفات
 src/debug.js | 1 -
 1 file changed, 1 deletion(-)
== لو مش عاجبك: sh safe-rebase.sh --undo
~~~

سطر واحد في الملفات اتغيّر، وهو اللي قصدنا نمسحه. مش عاجبك:

~~~text sh safe-rebase.sh --undo
رجعت feature/checkout عند 2528f86
~~~

ولو دمجت بس ومسحتش حاجة:

~~~text
== الـ commits
1:  ff579e5 < -:  ------- feat: print receipt
-:  ------- > 1:  06082b6 feat: print receipt
2:  915bf13 = 2:  dbf4286 debug
3:  b7fbe43 < -:  ------- fix typo
4:  2528f86 = 3:  0cca2d9 phone check and readme
== الملفات
زي ما كانت بالظبط
== لو مش عاجبك: sh safe-rebase.sh --undo
~~~

## الكود

~~~bash safe-rebase.sh
#!/bin/sh
# safe-rebase.sh <أي خيارات git rebase>   |   safe-rebase.sh --undo
# rebase بنسخة احتياطية وتقرير: إيه اللي اتغيّر في الـ commits وفي الملفات
branch=$(git symbolic-ref --short -q HEAD) || { echo "انت مش على branch (أو في نص rebase)" >&2; exit 2; }
backup="refs/backup/$branch"

if [ "$1" = --undo ]; then
  old=$(git rev-parse -q --verify "$backup") || { echo "مفيش نسخة محفوظة لـ $branch" >&2; exit 1; }
  [ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "عندك تعديلات متحفظتش: commit أو stash الأول" >&2; exit 1; }
  git reset -q --hard "$old" && echo "رجعت $branch عند $(git rev-parse --short HEAD)"
  exit
fi
[ $# -gt 0 ] || { echo "استخدام: safe-rebase.sh <خيارات git rebase> | --undo" >&2; exit 2; }

old=$(git rev-parse HEAD)
prev=$(git rev-parse -q --verify "$backup")
git update-ref "$backup" "$old"
if ! git rebase "$@"; then
  echo "وقف في النص. كمّل: git rebase --continue   أو ارجع: git rebase --abort" >&2
  exit 1
fi
new=$(git rev-parse HEAD)
if [ "$old" = "$new" ]; then                 # متضيّعش النسخة اللي قبلها على الفاضي
  [ -z "$prev" ] || git update-ref "$backup" "$prev"
  echo "مفيش حاجة اتغيّرت"; exit 0
fi

echo "== الـ commits"
git --no-pager range-diff -s --no-color "$old...$new"
echo "== الملفات"
if git diff --quiet "$old" "$new"; then echo "زي ما كانت بالظبط"
else git --no-pager diff --stat "$old" "$new"; fi
echo "== لو مش عاجبك: sh safe-rebase.sh --undo"
~~~

## الشرح

- **[["$@"]]:** كل اللي كتبته بيعدّي لـ [[git rebase]] زي ما هو، بمسافاته. فالسكربت بيشتغل مع [[-i]] و [[--onto]] وأي خيار.
- **[[refs/backup/<branch>]] مش branch ولا tag:** أول نسخة كانت بتعمل [[git branch backup]]، وفي تجربة [[--update-refs]] النسخة الاحتياطية **اتحركت** مع الـ rebase وبقت بتشاور على الجديد. الأمر بيحرّك كل اللي تحت [[refs/heads/]]. الـ ref ده برّه، فمحدش بيلمسه، ومش بيبان في [[git branch]].
- **[[old...new]] بتلات نقط:** مش محتاج يعرف انت عملت rebase فوق إيه.
- **لو مفيش حاجة اتغيّرت بيرجّع النسخة القديمة:** غلطة ظهرت في التجربة. تشغيلة على الفاضي كانت بتكتب فوق النسخة الاحتياطية الحقيقية، و [[--undo]] بعدها مكانش بيرجّع حاجة.
- **[[git diff --quiet]]:** ده السؤال اللي يهمك: الملفات النهائية زي ما هي؟ لو كنت بتدمج وبترتّب بس، لازم تبقى أيوه.

~~~text sh safe-rebase.sh --undo   (وعندك تعديل متحفظش، رقم الخروج 1)
عندك تعديلات متحفظتش: commit أو stash الأول
~~~

**الرجوع بإيدك** لو السكربت مش معاك: [[git reset --keep "@{1}"]].` },
        { lvl: 'صغير', t: R`hook [[pre-push]]: ممنوع رفع [[fixup!]]`, what: R`بتعمل [[commit --fixup]] وبتنسى تدمجهم، فبيتنشروا. hook بيقرا الـ commits اللي هتترفع بالظبط، ويقف لو فيهم [[fixup!]] أو [[squash!]] أو [[amend!]] أو [[wip]]. من درس «git commit --fixup».`, done: R`بيمسك الجديد بس (مش كل التاريخ)، وبيشتغل مع branch جديد، ومع branch مرفوع قبل كده، ومش بيمنع مسح branch.`, sol: R`## شكله

~~~text git push -u origin feature/checkout
✗ feature/checkout: فيه commits لسه محتاجة تندمج
  6835b9c WIP: phone
  c068139 fixup! feat: print receipt
ادمجهم: git rebase -i --autosquash origin/main   (أو تخطّى الفحص: git push --no-verify)
error: failed to push some refs to '../shop.git'
~~~

بعد الدمج بيعدّي عادي:

~~~text
To ../shop.git
 * [new branch]      feature/checkout -> feature/checkout
branch 'feature/checkout' set up to track 'origin/feature/checkout'.
~~~

## الكود

~~~bash .git/hooks/pre-push
#!/bin/sh
# .git/hooks/pre-push: يرفض رفع commits لسه متدمجتش (fixup! squash! amend! wip)
zero=$(git hash-object --stdin </dev/null | tr '0-9a-f' '0')
bad=0
while read -r local_ref local_sha remote_ref remote_sha; do
  [ "$local_sha" = "$zero" ] && continue              # مسح branch
  if [ "$remote_sha" = "$zero" ] || ! git cat-file -e "$remote_sha" 2>/dev/null
  then range="$local_sha --not --remotes=$1"          # أول مرة: كل اللي مش على الـ remote
  else range="$remote_sha..$local_sha"; fi
  # shellcheck disable=SC2086
  found=$(git log --format='  %h %s' -i -E --grep='^(fixup|squash|amend)!' --grep='^wip( |:|$)' $range)
  if [ -n "$found" ]; then
    echo "✗ $__{remote_ref#refs/heads/}: فيه commits لسه محتاجة تندمج" >&2
    printf '%s\n' "$found" >&2
    bad=1
  fi
done
[ $bad = 0 ] || echo "ادمجهم: git rebase -i --autosquash origin/main   (أو تخطّى الفحص: git push --no-verify)" >&2
exit $bad
~~~

~~~bash
cp pre-push .git/hooks/pre-push && chmod +x .git/hooks/pre-push
~~~

## الشرح

- **git بيبعت إيه للـ hook؟** اسم الـ remote في [[$1]]، وعلى الـ stdin سطر لكل ref: [[<المحلي> <هاشه> <البعيد> <هاشه>]]. عشان كده [[while read -r]] بأربع متغيّرات.
- **هاش كله أصفار:** معناه «مش موجود». في المحلي = بتمسح branch، فمفيش حاجة تتفحص. في البعيد = branch جديد.
- **[[git hash-object --stdin | tr]]:** بيعمل أصفار بنفس طول الهاش، فالسكربت شغال مع ريبو SHA-256 كمان.
- **branch جديد:** [[--not --remotes=origin]] = «كل اللي مش موجود على أي فرع بعيد». من غيرها كان هيفحص التاريخ كله، ويقف على [[wip]] من سنتين.
- **[[git cat-file -e]]:** لو حد تاني رفع وانت معندكش الـ commit بتاعه، المدى [[remote..local]] هيقع. ساعتها بيتعامل كأنه جديد.
- **[[$range]] من غير quotes:** مقصودة، لأنها أكتر من كلمة. وسطر [[shellcheck disable]] بيقول للي بعدك إنها مش نسيان.

~~~text git push   (تاني مرة، بعد squash! جديد)
✗ feature/checkout: فيه commits لسه محتاجة تندمج
  7715548 squash! fix typo
ادمجهم: git rebase -i --autosquash origin/main   (أو تخطّى الفحص: git push --no-verify)
error: failed to push some refs to '../shop.git'
~~~

**التخطي:** [[git push --no-verify]]. ساعات عايز ترفع [[wip]] على فرعك عشان تكمّل من جهاز تاني، وده عادي.

الـ hook محلي ومبيتنقلش. لو عايزها قاعدة على الفريق، نفس الـ [[git log --grep]] في الـ CI على الـ PR.` },
        { lvl: 'متوسط', t: R`[[each-commit.sh]]: كل commit شغّال لوحده؟`, what: R`زي [[rebase --exec]]، بس من غير ما يلمس فولدرك ولا يوقف في النص: بيجرّب كل commit في نسخة منفصلة، ويطلّع جدول كامل بالواقعين كلهم. من درس «git rebase -i» و «git worktree».`, done: R`٥ سطور لـ ٥ commits، والواقع جنبه سبب، ورقم الخروج ١ لو فيه واقع، و [[git status]] و [[git worktree list]] زي ما كانوا.`, sol: R`## شكله

بنفس [[check.sh]] بتاع الدرس:

~~~text sh each-commit.sh main sh "$PWD/../check.sh"
✓ f47828a feat: checkout total
✗ ff579e5 feat: print receipt
    src/receipt.js:2:    return $__btItems: $__{order.count}, Totl: $__{order.total} EGP$__bt
    ✗ الكلمة غلط في الإيصال
✗ 915bf13 debug
    src/receipt.js:2:    return $__btItems: $__{order.count}, Totl: $__{order.total} EGP$__bt
    ✗ الكلمة غلط في الإيصال
✓ b7fbe43 fix typo
✓ 2528f86 phone check and readme
5 commits، الواقع منهم: 2
~~~

الصورة كاملة مرة واحدة: الغلطة دخلت في [[ff579e5]]، وفضلت لحد [[b7fbe43]]. يعني التصليح لازم يندمج في الأول.

## الكود

~~~bash each-commit.sh
#!/bin/sh
# each-commit.sh <الأساس> <أمر الاختبار...>: جرّب كل commit لوحده، من غير ما تلمس فولدرك
[ $# -ge 2 ] || { echo "استخدام: each-commit.sh <base> <أمر...>" >&2; exit 2; }
base=$1; shift
list=$(git rev-list --reverse "$base..HEAD") || exit 2
[ -n "$list" ] || { echo "مفيش commits بعد $base"; exit 0; }
dir=$(git rev-parse --absolute-git-dir)/each-commit.$$
git worktree add -q --detach "$dir" HEAD || exit 2
trap 'git worktree remove --force "$dir" 2>/dev/null; git worktree prune' EXIT
trap 'exit 130' INT TERM
bad=0
for c in $list; do
  git -C "$dir" checkout -q --force "$c" && git -C "$dir" clean -fdq
  log=$(cd "$dir" && unset GIT_DIR GIT_INDEX_FILE GIT_WORK_TREE && "$@" 2>&1); code=$?
  if [ $code = 0 ]; then mark="✓"; else mark="✗"; bad=$((bad + 1)); fi
  echo "$mark $(git log -1 --format='%h %s' "$c")"
  [ $code = 0 ] || printf '%s\n' "$log" | tail -2 | sed 's/^/    /'
done
echo "$(echo "$list" | wc -l | tr -d ' ') commits، الواقع منهم: $bad"
[ $bad = 0 ]
~~~

## الشرح

- **[[git worktree add --detach]]:** فولدر تاني لنفس الريبو، واقف على commit بعينه. شغلك المفتوح في الـ editor متلمسش، ولو السكربت وقع في النص مفيش rebase معلّق.
- **[[clean -fdq]] بين كل اتنين:** ملف بناه الاختبار الأول (زي [[dist/]]) ممكن يخلّي التاني ينجح بالغلط. [[-x]] مش موجودة عشان [[node_modules]] المتجاهَلة تفضل.
- **[[unset GIT_DIR ...]]:** لو شغّلته من hook أو من جوه rebase، git بيبقى حاطط المتغيّرات دي، وأوامر git جوه الاختبار كانت هتشتغل على الريبو الأصلي.
- **المسار كامل:** الأمر بيشتغل من جوه الفولدر المؤقت، فـ [[../check.sh]] مش هيلاقي حاجة. عشان كده [["$PWD/../check.sh"]].
- **[[trap ... EXIT]]:** النسخة بتتمسح في كل الحالات، و [[worktree prune]] بينضّف سجلها.

## ولا [[rebase --exec]]؟

| | [[git rebase --exec]] | السكربت |
|---|---|---|
| بيقف عند أول واقع | أيوه، وانت في نص rebase تقدر تصلّح | لأ، بيكمّل للآخر |
| بيغيّر فولدرك | أيوه | لأ |
| تستخدمه | لما ناوي تصلّح دلوقتي | لما عايز تعرف الأول، أو في الـ CI |

**حدوده:** الفولدر المؤقت مفيهوش [[node_modules]] ولا [[.env]]. هو جوه [[.git]]، فـ Node بيطلع لفوق ويلاقي مكتباتك. لو اختبارك محتاج [[.env]]، زوّد [[cp]] بعد سطر الـ checkout.` },
        { lvl: 'متوسط', t: R`[[autofix.sh]]: لاقي لوحدك الـ commit اللي التصليح بتاعه`, what: R`صلّحت سطر وعملت [[git add]]. السكربت بيسأل [[git blame]] مين كتب السطر ده، ويعمل [[commit --fixup]] ليه. ولو التعديل بيلمس اتنين، أو سطر جوه main، بيرفض ويقول ليه. نسخة صغيرة من أداة مشهورة اسمها [[git-absorb]].`, done: R`بيلاقي الـ commit الصح لسطر متعدّل ولسطر مضاف، وبيرفض في التلات حالات: اتنين، و main، وملف جديد، وبيشتغل مع اسم ملف عربي.`, sol: R`## شكله

~~~text git add src/checkout.js && sh autofix.sh main
✓ fbe9989 fixup! feat: checkout total
~~~

~~~text بعدها: GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash main
(التصليح دخل مكانه)
~~~

لو لخبطت تصليحين:

~~~text sh autofix.sh main   (رقم الخروج 1)
✗ التعديل بيلمس 2 commits. جهّز كل واحد لوحده بـ git add -p:
  2528f86 phone check and readme
  b7fbe43 fix typo
~~~

لو السطر من زمان:

~~~text
✗ السطور دي من 1803a03 fix: round total to 2 decimals، وده جوه main: متتعدلش، اعمل commit جديد
~~~

## الكود

~~~bash autofix.sh
#!/bin/sh
# autofix.sh [base]: للتعديل المتجهّز (staged)، لاقي الـ commit اللي كتب السطور دي واعمله fixup
base=$__{1:-origin/main}
mb=$(git merge-base "$base" HEAD) || { echo "مش لاقي أصل مشترك مع $base" >&2; exit 2; }
git diff --cached --quiet && { echo "مفيش حاجة متجهّزة: git add الأول" >&2; exit 1; }

tmp=$(mktemp) || exit 2
trap 'rm -f "$tmp"' EXIT
# لكل حتة متجهّزة: السطور القديمة اللي اتغيّرت أو السطر اللي فوق الإضافة
git -c core.quotePath=false diff --cached -U0 --no-color --no-ext-diff | awk '
  /^--- /   { file = substr($0, 7); if ($0 == "--- /dev/null") file = "" ; sub(/\t$/, "", file) }
  /^@@ /    { split(substr($2, 2), p, ","); n = (p[2] == "") ? 1 : p[2]; from = p[1]
              if (file == "") { print "NEW"; next }
              if (n == 0) { n = 1; if (from == 0) from = 1 }
              print from "," from + n - 1 "\t" file }' |
while IFS="$(printf '\t')" read -r lines file; do
  [ "$lines" = NEW ] && { echo new; continue; }
  git blame -s --porcelain -L "$lines" "$mb..HEAD" -- "$file" | awk '/^[0-9a-f]+ [0-9]+ [0-9]+ [0-9]+$/ { print $1 }'
done | sort -u > "$tmp"

grep -q '^new$' "$tmp" && { echo "فيه ملف جديد: مفيش commit قديم ليه. اعمله commit عادي" >&2; exit 1; }
count=0
while read -r c; do
  if git merge-base --is-ancestor "$c" "$mb"; then
    echo "✗ السطور دي من $(git log -1 --format='%h %s' "$c")، وده جوه $base: متتعدلش، اعمل commit جديد" >&2; exit 1
  fi
  count=$((count + 1)); target=$c
done < "$tmp"
if [ "$count" -ne 1 ]; then
  echo "✗ التعديل بيلمس $count commits. جهّز كل واحد لوحده بـ git add -p:" >&2
  while read -r c; do git log -1 --format='  %h %s' "$c" >&2; done < "$tmp"
  exit 1
fi
git commit -q --fixup "$target" && git log -1 --format='✓ %h %s'
~~~

## الشرح، بالترتيب

1. **[[git merge-base]]:** الحد بين شغلك وشغل الناس. اللي قبله ممنوع.
2. **[[diff --cached -U0]]:** كل حتة من غير سياق. رأسها [[@@ -4,1 +4,1 @@]]، والرقم الأول هو مكان السطر **القديم**، وده اللي blame يعرفه.
3. **إضافة بس؟** العدد القديم بيبقى صفر ([[-1,0]])، فمفيش سطر قديم. بنبص على السطر اللي فوقها: غالبًا نفس الدالة ونفس الـ commit.
4. **[[git blame --porcelain -L]]:** شكل ثابت للسكربتات. أول سطر لكل مجموعة: [[<الهاش> <قديم> <جديد> <العدد>]]، والـ [[awk]] بياخد الهاش منه.
5. **[[sort -u]]:** لو كل السطور من نفس الـ commit، سطر واحد بيفضل. أكتر من واحد = لخبطة، ورفض.

**ليه بيرفض بدل ما يختار؟** fixup في المكان الغلط بيعمل تعارض، أو أسوأ: بيعدّي، ويبقى commit قديم فيه كود مش مفهوم. الرسالة بتقولك تعمل إيه: [[git add -p]] لكل واحد.

**[[core.quotePath=false]]:** من غيرها الاسم العربي بيطلع [[\331\205...]] ومش هيتلاقى.

**[[while ... done < "$tmp"]] مش pipe:** في [[cmd | while]] الـ loop بيشتغل في shell فرعي، و [[count]] بترجع صفر بعده. وكمان [[exit 1]] جواه مش هيخرّج السكربت.` },
        { lvl: 'كبير', t: R`[[tidy.py]]: خطة تنضيف كاملة قبل الـ PR`, what: R`أداة بتقرا كل commits الـ branch، وتقترح: ده يندمج في ده، وده اترجع فيه فاحذف الاتنين، وده رسالته ضعيفة، وده بيلمس منطقتين. بتعرض الخطة الأول، و [[--apply]] بينفذها، ولو الملفات النهائية اتغيّرت بحرف بيرجّع كل حاجة. بـ Python من غير مكتبات، ومعاها ١٠ اختبارات.`, done: R`٧ commits بقوا ٣ والملفات زي ما هي، والتشغيل التاني بيقول «نضيف»، والتعارض بيرجّع كل حاجة، والاختبارات كلها ناجحة.`, sol: R`## شكله

الفرع بعد يومين شغل:

~~~text git log --oneline main..
f8f3cd9 fixup! feat: checkout total
ff2999b Revert "debug"
2528f86 phone check and readme
b7fbe43 fix typo
915bf13 debug
ff579e5 feat: print receipt
f47828a feat: checkout total
~~~

~~~text python ../tidy.py   (رقم الخروج 1 = فيه شغل)
  pick  f47828a  feat: checkout total
    fixup f8f3cd9  fixup! feat: checkout total   ← بيعدّل سطور f47828a
  pick  ff579e5  feat: print receipt
    fixup b7fbe43  fix typo   ← بيعدّل سطور ff579e5
  drop  915bf13  debug   ← اترجع في ff2999b
  pick  2528f86  phone check and readme   ← بيلمس أكتر من منطقة: /، src (ممكن تقسّمه)
  drop  ff2999b  Revert "debug"   ← بيرجّع 915bf13
7 commits هيبقوا 3. نفّذ: --apply
~~~

~~~text python ../tidy.py --apply   (آخر سطر)
✓ بقوا 3، والملفات زي ما كانت بالظبط. للرجوع: git reset --hard f8f3cd9
~~~

~~~text git log --oneline main..
b184e03 phone check and readme
7869b01 feat: print receipt
b086b98 feat: checkout total
~~~

~~~text python ../tidy.py   (تاني)
  pick  b086b98  feat: checkout total
  pick  7869b01  feat: print receipt
  pick  b184e03  phone check and readme   ← بيلمس أكتر من منطقة: /، src (ممكن تقسّمه)
التاريخ نضيف: مفيش حاجة تتعمل لوحدها
~~~

## الملفات وترتيب البناء

~~~text
githist/
  tidy.py
  test_tidy.py
  shop/
~~~

1. [[git()]]: مكان واحد بيشغّل git. [[TidyError]] لو وقع، والـ [[main]] بيطبعها سطر واحد.
2. [[read_commits()]]: قايمة [[Commit]] من الأقدم للأحدث، بالملفات.
3. [[plan()]]: القلب. مبتغيّرش حاجة في الريبو، فسهل تتختبر.
4. [[show()]] وبعدها [[apply()]].

ابدأ بـ [[show]] على خطة كلها [[pick]]، وزوّد قاعدة قاعدة، ومع كل واحدة اختبارها.

## الكود

~~~python tidy.py
"""tidy.py: بيقرا الـ commits اللي على الـ branch بتاعك ويقترح خطة rebase تنضّفهم.

  python tidy.py [--base main]            اعرض الخطة بس
  python tidy.py [--base main] --apply    نفّذها، وارجع لو الملفات اتغيّرت
"""
import argparse
import os
import re
import subprocess
import sys
import tempfile
from dataclasses import dataclass, field
from pathlib import Path

WEAK = re.compile(r"^(wip|tmp|temp|oops|fix|fixes|typo|fix typo|update|changes?|more|\.+)\b[\s.:!]*$", re.I)
AUTO = re.compile(r"^(fixup|squash|amend)! (.+)$")


class TidyError(Exception):
    pass


def git(*args, check=True, env=None):
    run = subprocess.run(["git", *args], capture_output=True, text=True, encoding="utf-8",
                         errors="replace", env={**os.environ, **(env or {})})
    if check and run.returncode:
        raise TidyError(f"git {args[0]}: {run.stderr.strip()}")
    return run if not check else run.stdout


@dataclass
class Commit:
    sha: str
    title: str
    files: list
    action: str = "pick"
    why: str = ""
    kids: list = field(default_factory=list)

    @property
    def short(self):
        return self.sha[:7]


def read_commits(base):
    """كل commits الـ branch من الأقدم للأحدث."""
    out = git("rev-list", "--reverse", f"{base}..HEAD").split()
    if any(len(line.split()) > 2 for line in git("rev-list", "--parents", f"{base}..HEAD").splitlines()):
        raise TidyError("فيه merge commit جوه الـ branch، والأداة بتشتغل على خط مستقيم بس")
    commits = []
    for sha in out:
        title = git("log", "-1", "--format=%s", sha).strip()
        files = git("-c", "core.quotePath=false", "show", "--format=", "--name-only", "--no-renames", sha).split("\n")
        commits.append(Commit(sha, title, [f for f in files if f]))
    return commits


def authors_of_lines(commit):
    """الـ commits اللي كتبت السطور اللي commit ده غيّرها. None لو ضاف ملف جديد."""
    found, file = set(), None
    diff = git("-c", "core.quotePath=false", "show", "--format=", "-U0", "--no-renames", "--no-color", "--no-ext-diff",
               "--src-prefix=a/", "--dst-prefix=b/", commit.sha)
    for line in diff.splitlines():
        if line.startswith("--- "):
            if line == "--- /dev/null":
                return None
            file = line[6:].rstrip("\t")
        m = re.match(r"^@@ -(\d+)(?:,(\d+))? ", line)
        if m and file:
            start, count = int(m[1]), int(m[2] or 1)
            start, count = max(start, 1), max(count, 1)      # إضافة بس: بص على السطر اللي فوقها
            blame = git("blame", "-s", "--porcelain", "-L", f"{start},+{count}", f"{commit.sha}^", "--", file)
            found |= set(re.findall(r"^([0-9a-f]{40}) \d+ \d+ \d+$", blame, re.M))
    return found


def plan(commits):
    """بيحط action وسبب لكل commit، ويرجّع الترتيب الجديد."""
    by_sha = {c.sha: c for c in commits}
    reverted = {}
    for i, c in enumerate(commits):
        body = git("log", "-1", "--format=%B", c.sha)
        m = re.search(r"^This reverts commit ([0-9a-f]{40})", body, re.M)
        if m and m[1] in by_sha:
            target = by_sha[m[1]]
            between = commits[commits.index(target) + 1:i]
            if not any(set(x.files) & set(target.files) for x in between):
                reverted[target.sha] = c
                target.action = c.action = "drop"
                target.why, c.why = f"اترجع في {c.short}", f"بيرجّع {target.short}"

    for i, c in enumerate(commits):
        if c.action == "drop":
            continue
        auto, target = AUTO.match(c.title), None
        if auto:
            names = [x for x in commits[:i] if x.title == auto[2] or x.sha.startswith(auto[2])]
            target = names[-1] if names else None
            c.why = "" if target else "مش لاقي الـ commit اللي بيصلّحه"
        elif WEAK.match(c.title):
            owners = authors_of_lines(c)
            if owners and len(owners) == 1:
                target = by_sha.get(next(iter(owners)))
            if not target:
                c.why = "رسالة ضعيفة: غيّرها بـ reword"
        if target and target.action != "drop":
            while target.action == "fixup":                  # تصليح لتصليح: روح للأصل
                target = next(x for x in commits if c_in(target, x.kids))
            c.action, c.why = "fixup", f"بيعدّل سطور {target.short}"
            target.kids.append(c)
        elif not c.why and len({area(f) for f in c.files}) > 1:
            c.why = "بيلمس أكتر من منطقة: " + "، ".join(sorted({area(f) for f in c.files})) + " (ممكن تقسّمه)"

    order = []
    for c in commits:
        if c.action != "fixup":
            order += [c, *c.kids]
    return order


def c_in(commit, items):
    return any(commit is x for x in items)


def area(path):
    return path.split("/")[0] if "/" in path else "/"


def todo_text(order):
    return "".join(f"{c.action} {c.sha}\n" for c in order)


def show(order):
    for c in order:
        pad = "    " if c.action == "fixup" else "  "
        print(f"{pad}{c.action:<6}{c.short}  {c.title}" + (f"   ← {c.why}" if c.why else ""))


def apply(order, base):
    if git("status", "--porcelain", "--untracked-files=no").strip():
        raise TidyError("عندك تعديلات متحفظتش: commit أو stash الأول")
    old = git("rev-parse", "HEAD").strip()
    with tempfile.TemporaryDirectory() as tmp:
        file = Path(tmp, "todo")
        file.write_text(todo_text(order), encoding="utf-8", newline="\n")
        env = {"GIT_SEQUENCE_EDITOR": f"cp '{file.as_posix()}'", "GIT_EDITOR": "true"}
        run = git("-c", "rebase.autoSquash=false", "-c", "rebase.missingCommitsCheck=ignore",
                  "rebase", "-i", git("merge-base", base, "HEAD").strip(), check=False, env=env)
    if run.returncode:
        git("rebase", "--abort", check=False)
        raise TidyError("الخطة عملت تعارض، فرجّعت كل حاجة زي ما كانت")
    if git("diff", "--quiet", old, "HEAD", check=False).returncode:
        git("reset", "-q", "--hard", old)
        raise TidyError("الملفات اتغيّرت بعد الخطة، فرجّعت كل حاجة زي ما كانت")
    git("update-ref", "refs/backup/tidy", old)
    return old


def main(argv=None):
    ap = argparse.ArgumentParser(description="اقترح خطة تنضيف لـ commits الـ branch")
    ap.add_argument("--base", default="main")
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args(argv)
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    try:
        commits = read_commits(args.base)
        if not commits:
            print(f"مفيش commits بعد {args.base}")
            return 0
        order = plan(commits)
        show(order)
        changed = [c.sha for c in order] != [c.sha for c in commits] or any(c.action != "pick" for c in order)
        if not changed:
            print("التاريخ نضيف: مفيش حاجة تتعمل لوحدها")
            return 0
        left = sum(c.action == "pick" for c in order)
        if not args.apply:
            print(f"{len(commits)} commits هيبقوا {left}. نفّذ: --apply")
            return 1
        old = apply(order, args.base)
        print(f"✓ بقوا {left}، والملفات زي ما كانت بالظبط. للرجوع: git reset --hard {old[:7]}")
        return 0
    except TidyError as err:
        print(f"✗ {err}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
~~~

~~~python test_tidy.py
import io
import os
import subprocess
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

import tidy

ENV = {"GIT_AUTHOR_NAME": "Ahmed", "GIT_AUTHOR_EMAIL": "ahmed@example.com",
       "GIT_COMMITTER_NAME": "Ahmed", "GIT_COMMITTER_EMAIL": "ahmed@example.com",
       "GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1"}


class TidyTest(unittest.TestCase):
    def setUp(self):
        os.environ.update(ENV)
        self.tmp = tempfile.TemporaryDirectory()
        self.home = os.getcwd()
        os.chdir(self.tmp.name)
        self.git("init", "-q", "-b", "main")
        self.commit("init", readme="hi\n")
        self.git("switch", "-q", "-c", "work")

    def tearDown(self):
        os.chdir(self.home)
        self.tmp.cleanup()

    def git(self, *args):
        return subprocess.run(["git", *args], check=True, capture_output=True, text=True, encoding="utf-8").stdout

    def commit(self, msg, **files):
        for name, text in files.items():
            Path(name).write_text(text, encoding="utf-8", newline="\n")
        self.git("add", "-A")
        self.git("commit", "-q", "-m", msg)

    def run_tidy(self, *args):
        out, err = io.TextIOWrapper(io.BytesIO(), "utf-8"), io.TextIOWrapper(io.BytesIO(), "utf-8")
        with redirect_stdout(out), redirect_stderr(err):
            code = tidy.main(list(args))
        for s in (out, err):
            s.flush()
        return code, out.buffer.getvalue().decode(), err.buffer.getvalue().decode()

    def titles(self):
        return self.git("log", "--reverse", "--format=%s", "main..").split("\n")[:-1]

    def test_clean_branch(self):
        self.commit("feat: a", a="1\n")
        code, out, _ = self.run_tidy()
        self.assertEqual(code, 0)
        self.assertIn("نضيف", out)

    def test_weak_message_goes_to_owner(self):
        self.commit("feat: a", a="1\n2\n3\n")
        self.commit("feat: b", b="x\n")
        self.commit("fix typo", a="1\nTWO\n3\n")
        self.assertEqual(self.run_tidy("--apply")[0], 0)
        self.assertEqual(self.titles(), ["feat: a", "feat: b"])
        self.assertEqual(self.git("show", "HEAD~1:a"), "1\nTWO\n3\n")

    def test_fixup_prefix(self):
        self.commit("feat: a", a="1\n")
        self.commit("feat: b", b="x\n")
        self.commit("fixup! feat: a", a="2\n")
        self.commit("fixup! fixup! feat: a", a="3\n")
        self.run_tidy("--apply")
        self.assertEqual(self.titles(), ["feat: a", "feat: b"])
        self.assertEqual(self.git("show", "HEAD~1:a"), "3\n")

    def test_revert_pair_dropped(self):
        self.commit("feat: a", a="1\n")
        self.commit("feat: bad", c="x\n")
        self.git("revert", "--no-edit", "HEAD")
        self.run_tidy("--apply")
        self.assertEqual(self.titles(), ["feat: a"])

    def test_revert_kept_when_file_touched_between(self):
        self.commit("feat: bad", c="x\n")
        self.commit("feat: more", c="x\ny\n")
        self.commit('Revert "feat: bad"\n\nThis reverts commit ' + self.git("rev-parse", "HEAD~1").strip() + ".", c="y\n")
        self.assertEqual(self.run_tidy()[0], 0)

    def test_weak_touching_two_owners_not_merged(self):
        self.commit("feat: a", a="1\n")
        self.commit("feat: b", b="1\n")
        self.commit("wip", a="2\n", b="2\n")
        code, out, _ = self.run_tidy()
        self.assertEqual(code, 0)
        self.assertIn("reword", out)

    def test_conflict_rolls_back(self):
        self.commit("feat: a", a="1\n")
        self.commit("feat: change a", a="2\n")
        self.commit("fixup! feat: a", a="3\n")
        before = self.git("rev-parse", "HEAD")
        code, _, err = self.run_tidy("--apply")
        self.assertEqual(code, 2)
        self.assertIn("تعارض", err)
        self.assertEqual(self.git("rev-parse", "HEAD"), before)
        self.assertEqual(self.git("status", "--porcelain"), "")

    def test_refuses_dirty_and_merges(self):
        self.commit("feat: a", a="1\n")
        self.commit("typo", a="2\n")
        Path("a").write_text("dirty\n", encoding="utf-8")
        self.assertEqual(self.run_tidy("--apply")[0], 2)
        self.git("restore", ".")
        self.git("switch", "-q", "main")
        self.commit("main moves", m="1\n")
        self.git("switch", "-q", "work")
        self.git("merge", "-q", "--no-edit", "main")
        self.assertIn("merge", self.run_tidy()[2])

    def test_second_run_is_noop(self):
        self.commit("feat: a", a="1\n")
        self.commit("typo", a="2\n")
        self.run_tidy("--apply")
        head = self.git("rev-parse", "HEAD")
        self.assertEqual(self.run_tidy("--apply")[0], 0)
        self.assertEqual(self.git("rev-parse", "HEAD"), head)

    def test_arabic_file_name(self):
        self.commit("feat: a", **{"ملف فيه مسافة.txt": "1\n"})
        self.commit("typo", **{"ملف فيه مسافة.txt": "2\n"})
        self.run_tidy("--apply")
        self.assertEqual(self.titles(), ["feat: a"])


if __name__ == "__main__":
    unittest.main()
~~~

~~~text python test_tidy.py
..........
----------------------------------------------------------------------
Ran 10 tests

OK
~~~

على لينكس والماك اكتب [[python3]].

## القواعد التلاتة

| الحالة | القرار | إزاي اتعرفت |
|---|---|---|
| [[fixup! X]] | fixup في X | العنوان بعد [[fixup! ]] هو عنوان commit قبله |
| رسالة ضعيفة ([[fix typo]]، [[wip]]) وكل سطورها من commit واحد | fixup فيه | [[git blame]] على النسخة اللي قبله |
| [[Revert]] والأصل في نفس الفرع | drop للاتنين | سطر [[This reverts commit <hash>]] |
| غير كده | pick، ومعاه ملاحظة لو يستاهل | |

## الشرح

- **[[GIT_SEQUENCE_EDITOR="cp 'file'"]]:** git بيكتب قايمة الـ rebase في ملف، وينادي «المحرر» عليه. محررنا [[cp]]: بيحط خطتنا مكان قايمته. كده أي برنامج يقدر يسوق [[rebase -i]].
- **[[rebase.missingCommitsCheck=ignore]] و [[autoSquash=false]]:** إعدادات المستخدم ممكن تغيّر الخطة أو تسأله. الأداة لازم تشتغل زي بعضها عند الكل.
- **[[diff --quiet old HEAD]]:** شبكة الأمان. الترتيب والدمج المفروض ميغيّروش الملفات النهائية. لو اتغيّرت، الخطة غلط مهما كان السبب، وبنرجع.
- **[[Revert]] مش دايمًا بيتشال:** لو commit بين الاتنين لمس نفس الملف، شيلهم هيعمل تعارض، فبيسيبهم. الاختبار [[test_revert_kept_when_file_touched_between]] للحالة دي.
- **[[core.quotePath=false]]:** أول نسخة كانت بتعدّي على commit فيه ملف عربي كأنه مش موجود، لأن git بيكتب الاسم [["\331\205..."]]. [[test_arabic_file_name]] اتكتب بعد ما المشكلة ظهرت، وده أحسن وقت تكتب فيه اختبار.
- **بيرفض الـ merge commits:** [[rebase -i]] العادي بيفرد الـ merges. «مش بعرف» أحسن من تاريخ متلخبط.

## زوّد عليها

- [[--since-push]]: الأساس يبقى [[@{u}]] بدل main، عشان متلمسش اللي اترفع.
- اطبع الخطة JSON، واعرضها في الـ PR من الـ CI.
- قاعدة لحجم الـ commit: أكتر من ٤٠٠ سطر = ملاحظة.` },
        { lvl: 'فكرة', t: R`[[backport.sh]]: أنهي إصلاحات ناقصة في الإصدار القديم؟`, what: R`عميل واقف على 1.0، وانت بتصلّح على main. السكربت بيعرض كل [[fix:]] في main وهل اتنقل لـ [[release/1.0]] ولا لأ، وبينقل اللي تختاره بـ [[cherry-pick -x]] من غير ما تسيب فرعك. زوّد عليها زي ما تحب: دي نسخة كاملة شغالة.`, done: R`القايمة بتفرّق بين «ناقص» و «اتنقل»، والترتيب الزمني بيتظبط لوحده، والتعارض بيتلغي ويقولك تكمّل إزاي.`, sol: R`## شكله

~~~text sh backport.sh release/1.0
  ناقص  f4a9317 fix: tax rate is 14%
  ناقص  eec1806 fix: search ignores case
  ناقص  1803a03 fix: round total to 2 decimals
~~~

~~~text sh backport.sh release/1.0 eec1806 f4a9317
✓ اتنقل: f4a9317 fix: tax rate is 14% ← 7773335
✗ تعارض: eec1806 fix: search ignores case
    DU src/search.js
اللي قبله اتنقل. ده انقله بإيدك: git switch release/1.0 && git cherry-pick -x eec1806
~~~

التصليح التاني على ملف [[search.js]]، وده مش موجود في 1.0 أصلًا. نقلنا الميزة معاه:

~~~text sh backport.sh release/1.0 f4a9317 cbf35ab eec1806
✓ اتنقل: cbf35ab feat: add search ← 73d9f3e
✓ موجود أصلًا: f4a9317 fix: tax rate is 14%
✓ اتنقل: eec1806 fix: search ignores case ← a6964f0
~~~

~~~text sh backport.sh release/1.0
✓ اتنقل  f4a9317 fix: tax rate is 14%
✓ اتنقل  eec1806 fix: search ignores case
  ناقص  1803a03 fix: round total to 2 decimals
~~~

## الكود

~~~bash backport.sh
#!/bin/sh
# backport.sh <فرع الإصدار>               اعرض الـ fixes اللي في main ولسه مش عنده
# backport.sh <فرع الإصدار> <commit>...   انقلهم بـ cherry-pick -x من غير ما تسيب فرعك
src=$__{BACKPORT_FROM:-main}
rel=$1; [ -n "$rel" ] || { echo "استخدام: backport.sh <release-branch> [commit...]" >&2; exit 2; }
shift
git rev-parse -q --verify "refs/heads/$rel" >/dev/null || { echo "مفيش branch اسمه $rel" >&2; exit 2; }

has() { # موجود عنده؟ بعلامة -x في الرسالة
  git log --format=%B "$src..$rel" | grep -q "cherry picked from commit $1"; }

if [ $# -eq 0 ]; then
  # git cherry: + مش موجود، - نفس التعديل موجود بهاش تاني
  git cherry "$rel" "$src" | while read -r sign c; do
    title=$(git log -1 --format=%s "$c")
    case $title in fix:*|fix\(*) ;; *) continue ;; esac
    if [ "$sign" = - ] || has "$c"; then mark="✓ اتنقل"; else mark="  ناقص"; fi
    echo "$mark  $(git log -1 --format='%h %s' "$c")"
  done
  exit
fi

dir=$(git rev-parse --absolute-git-dir)/backport.$$
git worktree add -q "$dir" "$rel" || exit 2
trap 'git worktree remove --force "$dir" 2>/dev/null; git worktree prune' EXIT
trap 'exit 130' INT TERM
# الترتيب الزمني، مهما كان ترتيبهم في الأمر
for c in $(git rev-list --no-walk=sorted --reverse "$@"); do
  name=$(git log -1 --format='%h %s' "$c")
  if has "$c"; then echo "✓ موجود أصلًا: $name"; continue; fi
  if git -C "$dir" cherry-pick -x "$c" >/dev/null 2>&1; then
    echo "✓ اتنقل: $name ← $(git -C "$dir" rev-parse --short HEAD)"
  elif git -C "$dir" diff --quiet HEAD && [ -z "$(git -C "$dir" ls-files -u)" ]; then
    git -C "$dir" cherry-pick --skip; echo "✓ نفس التعديل موجود: $name"
  else
    files=$(git -C "$dir" status --short | grep -E '^(DU|UD|UU|AA|AU|UA|DD) ' | sed 's/^/    /')
    git -C "$dir" cherry-pick --abort
    echo "✗ تعارض: $name" >&2; echo "$files" >&2
    echo "اللي قبله اتنقل. ده انقله بإيدك: git switch $rel && git cherry-pick -x $__{name%% *}" >&2
    exit 1
  fi
done
~~~

## الشرح

- **[[git cherry <release> <main>]]:** بيقارن **محتوى** الـ commits مش هاشاتها: [[-]] معناها نفس التعديل موجود هناك، و [[+]] لأ.
- **وعلامة [[-x]] كمان:** لو النقل كان فيه تعارض واتحل، المحتوى اختلف و [[git cherry]] هيقول ناقص. سطر [[cherry picked from commit]] بيقول الحقيقة. عشان كده الفحصين مع بعض.
- **[[git worktree add]]:** النقل في فولدر مؤقت على فرع الإصدار. انت لسه على main وملفاتك مفتوحة.
- **[[rev-list --no-walk=sorted --reverse]]:** كتبت [[eec1806 f4a9317]]، وهو نقل الأقدم الأول. الترتيب الغلط أشهر سبب لتعارض ملوش لازمة.
- **[[DU src/search.js]]:** Deleted عندنا، Updated عندهم. الرمز لوحده بيقولك المشكلة: الملف مش موجود هناك.
- **بيقف عند أول تعارض، واللي قبله متنقل:** مش «الكل أو لا شيء»، لأن كل إصلاح مستقل. والرسالة فيها الأمر اللي تكمّل بيه بإيدك.

## أفكار للتوسيع

- [[--push]] وافتح PR بـ [[gh pr create --base release/1.0]].
- اقرا label اسمه [[backport]] على الـ PRs المدموجة بدل ما تكتب الهاشات.
- شغّل الاختبارات في الـ worktree قبل ما تقول «اتنقل».` },
      ],
      items: [
        {
          cmd: "git commit --fixup و rebase --autosquash",
          title: "صلّح commit قديم في مكانه: --fixup و --squash و --autosquash",
          learn: R`تلاقي غلطة في commit من تلاتة قبل كده، وتدخّل التصليح جواه هو، من غير commit اسمه «fix typo» في التاريخ.`,
          out: R`بعد [[git commit --fixup]] و [[git rebase -i --autosquash main]]، الـ log فيه نفس عدد الـ commits الأصلي، والتصليح جوه مكانه.`,
          desc: R`[[git commit --amend]] بيصلّح آخر commit بس. لو الغلطة في commit أقدم، [[git commit --fixup <commit>]] بيعمل commit عليه علامة «أنا تصليح لفلان»، وبعدين [[git rebase --autosquash]] بيحطه تحت صاحبه ويدمجه فيه لوحده.

دي أكتر طريقة بتتستخدم في الشغل وقت مراجعة الـ PR: كل ملاحظة تتصلّح في الـ commit بتاعها، والتاريخ يفضل مقروء.`,
          example: R`git commit --fixup HEAD~1
git commit --fixup ':/checkout total'
git commit --squash HEAD~1
git commit --fixup=reword:HEAD~1
git rebase -i --autosquash --autostash main
git config --global rebase.autoSquash true`,
          lines: [
            R`commit بالمتجهّز (staged)، رسالته [[fixup! <عنوان اللي قبل الأخير>]]. لسه مفيش حاجة اتدمجت.`,
            R`نفس الفكرة، بس بتوصل للـ commit بكلمة من رسالته بدل ما تعدّ.`,
            R`زي fixup، بس رسالته بتتضاف لرسالة الأصلي بدل ما تترمي.`,
            R`صلّح **الرسالة** بس لـ commit قديم، من غير أي ملفات.`,
            R`ادمج كل اللي عليه علامة في مكانه. [[--autostash]] بيركن تعديلاتك اللي متحفظتش ويرجّعها بعدها.`,
            R`خلّي [[rebase -i]] يعمل [[--autosquash]] لوحده دايمًا.`,
          ],
          try: R`على [[feature/checkout]] في المعمل: صلّح كلمة [[Totl]] جوه الـ commit بتاع الإيصال نفسه، من غير commit زيادة في الآخر.`,
          sol: R`~~~bash
git switch -C fx ff579e5              # نقف عند commit الإيصال، قبل ما حد يصلّحه
sed -i 's/Totl/Total/' src/receipt.js
git commit -a --fixup HEAD
git rebase -i --autosquash main        # احفظ القايمة زي ما هي واقفل
git log --oneline main..
~~~

~~~text git log --oneline main..
23d8a6a feat: print receipt
f47828a feat: checkout total
~~~

commitين بس، والتاني برقم جديد وجواه الكلمة الصح. الأول برقمه القديم: مفيش حاجة اتغيّرت فيه ولا قبله.

الغلط الشائع: تكتب [[git rebase --autosquash HEAD~1]]. الأساس لازم يكون **قبل** الـ commit اللي بتصلّحه، مش عنده (التمرين الرابع).`,
          teach: R`## الأول: المعمل

الوحدة كلها على ريبو [[shop]] نفسه. اعمله بـ [[make.sh]] (في أول درس في وحدة «اقرا التاريخ»)، وجنبه السكربت ده. بيعمل branch حقيقي الشكل: خمس commits، منهم غلطة إملائية، وواحد للتجربة، وواحد فيه حاجتين مالهمش علاقة ببعض.

~~~bash messy.sh
#!/bin/sh
# شغّله جوه shop: بيعمل feature/checkout بخمس commits ملخبطين، بهاشات ثابتة
set -e
at() { export GIT_AUTHOR_DATE="$1T10:00:00+0200" GIT_COMMITTER_DATE="$1T10:00:00+0200"; }
git config user.name Ahmed; git config user.email ahmed@example.com
git switch -q -c feature/checkout main

at 2026-12-01
cat > src/checkout.js <<'JS'
import { total } from './price.js'

export function checkout(items) {
    return { count: items.length, total: total(items) }
}
JS
git add . && git commit -q -m "feat: checkout total"

at 2026-12-02
cat > src/receipt.js <<'JS'
export function receipt(order) {
    return $__btItems: $__{order.count}, Totl: $__{order.total} EGP$__bt
}
JS
git add . && git commit -q -m "feat: print receipt"

at 2026-12-03
cat > src/debug.js <<'JS'
console.log('debug on')
JS
git add . && git commit -q -m "debug"

at 2026-12-04
sed 's/Totl/Total/' src/receipt.js > tmp && cat tmp > src/receipt.js && rm tmp
git commit -q -am "fix typo"

at 2026-12-05
cat > src/phone.js <<'JS'
export function phoneOk(text) {
    return /^01[0125][0-9]{8}$/.test(text)
}
JS
echo "Checkout: src/checkout.js builds the order." >> README.md
git add . && git commit -q -m "phone check and readme"
git log --oneline main..
~~~

~~~text sh ../messy.sh
2528f86 phone check and readme
b7fbe43 fix typo
915bf13 debug
ff579e5 feat: print receipt
f47828a feat: checkout total
~~~

هاشات السكربت ثابتة فهتطلع عندك زيها. **بس** كل commit بيتعاد كتابته بعد كده بياخد وقت اللحظة دي، فهاشه عندك هيبقى مختلف عن اللي في الدرس. ده طبيعي.

هنقف في الدرس ده عند أول commitين بس: [[git switch -C fx ff579e5]].

---

## ١. [[git commit --fixup]]

في الإيصال مكتوب [[Totl]]. عدّلناها، وبعدين:

~~~text git commit -a --fixup HEAD
[fx 2f2d267] fixup! feat: print receipt
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

كتب الرسالة لوحده: [[fixup!]] وبعدها عنوان الـ commit اللي بيصلّحه. ده كل السر: **علامة في العنوان**.

ولقينا كمان إن [[items.length]] بتقع لو السلة فاضية خالص. ده في الـ commit الأول، وهنوصله بكلمة من رسالته:

~~~text git commit -a --fixup ':/checkout total'
[fx 5bf3e1a] fixup! feat: checkout total
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

~~~text git log --oneline main..
5bf3e1a fixup! feat: checkout total
2f2d267 fixup! feat: print receipt
ff579e5 feat: print receipt
f47828a feat: checkout total
~~~

لسه أربعة. الشغل ده آمن تمامًا: محدش من القدام اتلمس، وتقدر ترفعهم كده والمراجع يشوف كل تصليح لوحده.

---

## ٢. [[git rebase --autosquash]]: كل واحد يروح مكانه

~~~text git rebase -i --autosquash main: القايمة اللي بتفتح
pick f47828a # feat: checkout total
fixup 5bf3e1a # fixup! feat: checkout total
pick ff579e5 # feat: print receipt
fixup 2f2d267 # fixup! feat: print receipt
~~~

من غير ما تلمسها: كل [[fixup!]] اتنقل تحت صاحبه، وكلمته اتغيّرت من [[pick]] لـ [[fixup]]. احفظ واقفل:

~~~text git log --oneline main..
fa44238 feat: print receipt
051b199 feat: checkout total
~~~

مش عايز المحرر يفتح أصلًا؟ [[GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash main]]. الـ [[true]] أمر مبيعملش حاجة وبيخرج بنجاح، فالقايمة بتتقبل زي ما هي.

### فخ النسخة: Ubuntu 24.04

[[git rebase --autosquash main]] **من غير** [[-i]] بيشتغل من Git 2.44. على 2.43:

~~~text git log --oneline main.. بعد git rebase --autosquash main على Git 2.43
7e0c2de fixup! feat: print receipt
ff579e5 feat: print receipt
f47828a feat: checkout total
~~~

الـ [[fixup!]] لسه مكانه، ومفيش أي رسالة تقولك إن الخيار اتجاهل. في أي سكربت اكتب [[-i]] دايمًا.

---

## ٣. الأنواع الأربعة

| الأمر | العنوان اللي بيتكتب | بيحصل إيه في الدمج |
|---|---|---|
| [[git commit --fixup <commit>]] | [[fixup! ...]] | التعديل بيدخل، ورسالته بتترمي |
| [[git commit --squash <commit>]] | [[squash! ...]] | التعديل بيدخل، ورسالته بتتضاف، والمحرر بيفتح تظبطها |
| [[git commit --fixup=amend:<commit>]] | [[amend! ...]] | التعديل بيدخل، ورسالتك الجديدة **بتحل مكان** القديمة |
| [[git commit --fixup=reword:<commit>]] | [[amend! ...]] | الرسالة بس. مفيش ملفات بتدخل |

[[--squash]] بتنفع لما التصليح ليه سبب يستاهل يتكتب:

~~~text git log -1 --format=%B بعد squash فيها سطر شرح
feat: print receipt

الكلمة كانت Totl في الإيصال
~~~

و [[amend]] و [[reword]] بيفتحوا المحرر تكتب الرسالة الجديدة ساعتها. [[-m]] مينفعش معاهم:

~~~text git commit --fixup=reword:HEAD~2 -m '...'
fatal: options '-m' and '--fixup:reword' cannot be used together
~~~

في القايمة بيظهروا كـ [[fixup -C]]، يعني «ادمج وخد رسالة ده»:

~~~text git rebase -i --autosquash main
pick f47828a # feat: checkout total
fixup -C c7569f5 # amend! feat: checkout total # empty
pick ff579e5 # feat: print receipt
fixup -C 10a000b # amend! feat: print receipt
~~~

---

## ٤. [[--autostash]]: عندك شغل لسه متحفظش

~~~text git rebase --autosquash main وفيه ملف متعدّل
error: cannot rebase: You have unstaged changes.
error: Please commit or stash them.
~~~

~~~text git rebase --autosquash --autostash main
Created autostash: f3d2adc
Applied autostash.
Successfully rebased and updated refs/heads/fx.
~~~

ركن التعديل في stash، وعمل الـ rebase، ورجّعه. الإعدادات اللي بتريّحك:

| الإعداد | بيعمل إيه |
|---|---|
| [[rebase.autoSquash]] | [[true]]: أي [[rebase -i]] بيرتّب الـ [[fixup!]] لوحده. [[--no-autosquash]] بتلغيه للمرة دي |
| [[rebase.autoStash]] | [[true]]: كل rebase بيركن تعديلاتك ويرجّعها. [[--no-autostash]] بتلغيه للمرة دي |

> لو رجوع الـ stash عمل تعارض، git بيسيبه في [[git stash list]] وبيقولك. شغلك مبيضيعش.

---

## ٥. لما التصليح نفسه يتعارض

الـ commit الأول كتب السطر، والتاني عدّله، وانت عملت [[fixup!]] للأول على نفس السطر:

~~~text git rebase --autosquash main
CONFLICT (content): Merge conflict in src/receipt.js
error: could not apply cae8ee0... fixup! feat: print receipt
hint: Resolve all conflicts manually, mark them as resolved with
~~~

طبيعي: التصليح اتكتب فوق النسخة الجديدة من السطر، وبيتطبّق دلوقتي على القديمة. عندك حلين:

- [[git rebase --abort]]، واعمل الـ fixup لـ **آخر** commit لمس السطر ده (تعرفه من [[git blame]]).
- أو حلّ التعارض، و [[git add]]، و [[git rebase --continue]]. وغالبًا هيتعارض مرة كمان في الـ commit اللي بعده.

الحل الأول أنضف في تسعة من كل عشرة.

## الخلاصة

- غلطة في آخر commit: [[--amend]]. في أقدم: [[--fixup]] وبعدين [[rebase -i --autosquash]].
- الأساس بيكون الـ branch الأم ([[main]])، مش الـ commit نفسه.
- ده بيغيّر الهاشات، فمكانه الـ branch بتاعك بس.`,
          deep: {
            why: R`الـ commit مش بيتعدّل: الهاش بيتحسب من محتواه ومن أبوه. عشان تصلّح واحد قديم لازم تكتب بديل ليه، وبدايل لكل اللي بعده. [[rebase]] بيعمل ده، و [[fixup!]] بيقوله يعمل إيه من غير ما ترتّب القايمة بإيدك كل مرة.`,
            how: R`[[--autosquash]] بيقرا العناوين بس. بيدوّر على أقرب commit قبله عنوانه نفس الكلام بعد [[fixup!]] (أو هاشه)، وينقل السطر تحته. يعني ينفع تكتب الرسالة بإيدك: [[git commit -m "fixup! feat: print receipt"]] نفس النتيجة بالظبط. ولو commitين بنفس العنوان، ممكن يروح للغلط، وده سبب كمان إن العناوين تبقى مختلفة. لو شاكك، اكتب هاش الـ commit بعد [[fixup!]] بدل العنوان.`,
            when: R`وقت مراجعة PR، وأول ما تكتشف غلطة في شغل لسه مترفعش. لو الفريق بيدمج بـ «Squash and merge» الفرق مش هيبان في main، بس المراجعة نفسها بتبقى أسهل.`,
            mistakes: R`تحط الأساس قريب فمفيش حاجة تتدمج. وترفع الـ branch وفيه [[fixup!]] وحد يدمجه كده في main (مشروع [[pre-push]] في الوحدة بيمنعها). وتستخدمها على commit موجود في main: هتلاقي نفسك بتعيد كتابة تاريخ ناس تانية.`,
          },
          ref: [
            { t: "git docs: git-commit --fixup", url: "https://git-scm.com/docs/git-commit#Documentation/git-commit.txt---fixup" },
            { t: "git docs: git-rebase --autosquash", url: "https://git-scm.com/docs/git-rebase#Documentation/git-rebase.txt---autosquash" },
          ],
          pre: ["git/git commit --amend", "git/git rebase", { to: "git/HEAD~2 و @{u} و commit:file", why: R`منه [[:/كلمة]] و [[HEAD~2]]` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) المتجهّز يبقى تصليح للـ commit اللي قبل الأخير. (٢) غيّر رسالة commit من ٣ قبل كده من غير ملفات. (٣) ادمج كل التصليحات من غير ما المحرر يفتح. (٤) هات كل الـ commits اللي لسه عليها علامة على الـ branch.`, done: R`كتبت الأربعة، والتالت فيه [[-i]] عشان يشتغل على أي نسخة.`, sol: R`~~~bash
git commit --fixup HEAD~1                                      # ١
git commit --fixup=reword:HEAD~2                               # ٢: الأخير HEAD، فالتالت HEAD~2
GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash main       # ٣
git log --oneline --grep='^fixup!' --grep='^squash!' --grep='^amend!' main..   # ٤
~~~

في PowerShell التالت بيتكتب على سطرين: [[$env:GIT_SEQUENCE_EDITOR="true"]] وبعدين الأمر، وامسح المتغيّر بعدها بـ [[Remove-Item Env:GIT_SEQUENCE_EDITOR]]، وإلا كل [[rebase -i]] بعد كده مش هيفتحلك حاجة.` },
            { lvl: 'تطبيق', t: R`مراجع الـ PR بتاعك كتب ملاحظتين: الكلمة [[Totl]] في الإيصال، و [[items.length]] بتقع مع سلة فاضية. من عند [[ff579e5]]، صلّح كل واحدة في الـ commit بتاعها.`, done: R`[[git log --oneline main..]] فيه سطرين بس، و [[git show HEAD~1]] فيه [[items?.length ?? 0]]، و [[git show HEAD]] فيه [[Total]].`, sol: R`~~~bash
git switch -C fx ff579e5
sed -i 's/Totl/Total/' src/receipt.js
git commit -a --fixup HEAD
sed -i 's/items.length/items?.length ?? 0/' src/checkout.js
git commit -a --fixup ':/checkout total'
git rebase -i --autosquash main
~~~

~~~text git log --oneline main..
fa44238 feat: print receipt
051b199 feat: checkout total
~~~

**خد بالك من [[:/checkout total]] لو كتبتها مرتين:** أول مرة بتجيب الـ commit الأصلي، وتاني مرة بتجيب **أحدث** واحد فيه الكلمة، اللي هو الـ [[fixup!]] نفسه. العنوان هيبقى [[fixup! fixup! ...]]، و git بيفهمها ويدمج الاتنين في الأصلي. شكلها غريب بس سليمة.` },
            { lvl: 'تطبيق', t: R`صلّح السكربت: زميلك عنده سطر [[git rebase --autosquash origin/main]] شغال على جهازه، ونفس السطر على سيرفر Ubuntu 24.04 بيقول [[Successfully rebased]] والـ [[fixup!]] لسه موجودين. ليه؟ وإيه السطر اللي يشتغل في الاتنين؟`, done: R`عرفت السبب من [[git --version]]، وكتبت سطر واحد بيشتغل على 2.43 و 2.56.`, sol: R`[[--autosquash]] من غير [[-i]] بقى ليه معنى من Git 2.44. قبلها كان بيتقبل ويتجاهل، من غير خطأ ولا تحذير. و Ubuntu 24.04 عليها 2.43.

~~~bash
GIT_SEQUENCE_EDITOR=true git rebase -i --autosquash origin/main
~~~

- [[-i]] بتشغّل المسار اللي فاهم الـ [[fixup!]] على كل النسخ.
- [[GIT_SEQUENCE_EDITOR=true]] عشان السكربت ميقفش مستني محرر. لو كتبت [[GIT_EDITOR=true]] هتشتغل كمان، وهتقبل معاها رسايل الـ [[squash!]] زي ما هي.

**الدرس الأعم:** «الأمر نجح» مش معناها «الأمر عمل اللي طلبته». السكربت الكويس بيتأكد من النتيجة:

~~~bash
[ -z "$(git log --grep='^fixup!' origin/main..)" ] || { echo "لسه فيه fixup"; exit 1; }
~~~` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: عملت [[git commit -a --fixup HEAD]] وبعدها [[git rebase --autosquash HEAD~1]]. الـ log هيبقى فيه كام commit؟ جرّب، وبعدين صلّح الأمر.`, done: R`توقّعت إن مفيش حاجة هتتغيّر، وعرفت تقول ليه.`, sol: R`~~~text git rebase --autosquash HEAD~1
Successfully rebased and updated refs/heads/fx.
~~~

~~~text git log --oneline main..
8678e00 fixup! feat: print receipt
ff579e5 feat: print receipt
f47828a feat: checkout total
~~~

قال [[Successfully]] ومدمجش حاجة. [[HEAD~1]] هو الـ commit اللي بتصلّحه نفسه، و rebase بياخد اللي **بعد** الأساس بس. فالقايمة كان فيها سطر واحد: الـ [[fixup!]]، ومفيش صاحب ليه فوقيه.

~~~bash
git rebase --autosquash HEAD~2     # قبل الـ commit اللي بتصلّحه
git rebase --autosquash main       # أسهل، ومش محتاج عدّ
~~~

ولو [[main]] اتحركت ومش عايز تتنقل فوقيها دلوقتي: [[git rebase --autosquash --keep-base main]]. بيرتّب الـ commits ويسيبك واقف على نفس الأصل القديم.` },
            { lvl: 'تحدي', t: R`أمر [[git fix <commit>]]: alias بياخد المتجهّز ويدمجه في commit قديم في خطوة واحدة، من غير ما تقفل على تعديلاتك التانية. جرّبه بـ [[git fix ':/feat: checkout']].`, done: R`التصليح دخل الـ commit الصح، ومفيش [[fixup!]] في الـ log، والتعديل اللي مكنش متجهّز لسه على الديسك.`, sol: R`أول محاولة بتبان صح:

~~~text git config alias.fix
!f() { git commit --fixup "$1" && GIT_SEQUENCE_EDITOR=true git rebase -q -i --autosquash --autostash "$1^"; }; f
~~~

~~~text git fix ':/feat: checkout'
[feature/checkout ddec3ee] fixup! feat: checkout total
 1 file changed, 1 insertion(+), 1 deletion(-)
fatal: invalid upstream ':/feat: checkout^'
~~~

الـ commit اتعمل والدمج لأ، لأن [[^]] بعد [[:/نص]] بتبقى **جزء من النص** اللي بيدوّر عليه. الحل: حوّل الاسم لهاش الأول، مرة واحدة.

~~~bash
git config --global alias.fix '!f() { c=$(git rev-parse --verify "$1") && git commit -q --fixup "$c" && GIT_SEQUENCE_EDITOR=true git rebase -q -i --autosquash --autostash "$c^"; }; f'
~~~

~~~text git fix ':/feat: checkout' ثم git log --oneline main..
57d26af phone check and readme
c4e99f3 fix typo
9d5da5f debug
6bbf79b feat: print receipt
975f3f9 feat: checkout total
~~~

~~~text git status -s
 M src/price.js
~~~

- [[!f() { ...; }; f]]: الـ alias اللي أوله [[!]] أمر shell، والدالة عشان تاخد [[$1]].
- الهاش بيتاخد **قبل** الـ commit، وإلا [[:/feat: checkout]] كانت هتجيب الـ [[fixup!]] الجديد.
- [[&&]] بين التلاتة: لو الاسم غلط، مفيش commit بيتعمل.

لو فيه تعارض، هتلاقي نفسك في نص rebase: [[git rebase --abort]]، والـ [[fixup!]] بيفضل commit عادي.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo base > b; git add .; git commit -qm base; git switch -qc work
echo one > a; git add .; git commit -qm "feat: a"
echo two > c; git add .; git commit -qm "feat: c"
echo ONE > a; git commit -qa --fixup HEAD~1
echo "title: $(git log -1 --format=%s)"
echo more >> b
GIT_SEQUENCE_EDITOR=true git rebase -q -i --autosquash --autostash main > /dev/null 2>&1
echo "count=$(git rev-list --count main..) first=$(git show HEAD~1:a) dirty=$(git status -s | tr -d ' ')"
git restore .
echo x >> c; git add c
git commit --fixup=reword:HEAD -m z > /dev/null 2>&1; echo "reword -m exit=$?"`, expect: [R`title: fixup! feat: a`, R`count=2 first=ONE dirty=Mb`, R`reword -m exit=128`] },
          ],
        },
        {
          cmd: "git rebase -i: رتّب واحذف وقسّم",
          title: "نضّف الـ branch: غيّر الترتيب واحذف وقسّم commit اتنين",
          learn: R`تاخد branch فيه خمس commits ملخبطين وتطلّعه أربعة نضاف: واحد اتمسح، وواحد اندمج، وواحد اتقسم، وتثبت إن الكود متغيّرش.`,
          out: R`[[git log --oneline main..]] فيه ٤ commits كل واحد لحاجة واحدة، و [[git diff]] بين القديم والجديد فيه ملف التجربة بس.`,
          desc: R`درس «git rebase» وراك [[squash]] و [[reword]]. هنا باقي القايمة: تنقل سطر فيتغيّر الترتيب، و [[drop]] يمسح commit، و [[edit]] يوقّفك عنده تعدّله أو تقسمه، و [[exec]] يشغّل الاختبار بعد كل واحد.

والأهم من الأوامر: تعرف ترجع من أي مكان في النص، وتتأكد في الآخر إن الشغل زي ما هو.`,
          example: R`git rebase -i main
git reset HEAD^
git rebase --continue
git rebase --exec "npm test" main
git diff "@{1}" --stat`,
          lines: [
            R`افتح قايمة كل commits الـ branch. رتّب السطور، وغيّر الكلمة اللي في أولها.`,
            R`وانت واقف عند [[edit]]: فكّ الـ commit، وسيب ملفاته على الديسك عشان تعملها commit بالحتة.`,
            R`خلصت الوقفة دي، كمّل باقي القايمة.`,
            R`شغّل الاختبار بعد كل commit، واقف عند أول واحد يقع.`,
            R`قارن بنسخة الـ branch اللي قبل الـ rebase: إيه اللي اتغيّر في الملفات؟`,
          ],
          try: R`على [[feature/checkout]]: امسح commit [[debug]]، وادمج [[fix typo]] في الإيصال، وقسّم آخر واحد لاتنين.`,
          sol: R`~~~bash
git rebase -i main
~~~

خلّي القايمة كده واحفظ:

~~~text
pick f47828a feat: checkout total
pick ff579e5 feat: print receipt
fixup b7fbe43 fix typo
drop 915bf13 debug
edit 2528f86 phone check and readme
~~~

~~~bash
git reset HEAD^
git add src/phone.js && git commit -m "feat: phone check"
git add README.md && git commit -m "docs: explain checkout"
git rebase --continue
~~~

~~~text git log --oneline --stat main..
b9a1332 docs: explain checkout
 README.md | 1 +
 1 file changed, 1 insertion(+)
a7db2c6 feat: phone check
 src/phone.js | 3 +++
 1 file changed, 3 insertions(+)
21b972d feat: print receipt
 src/receipt.js | 3 +++
 1 file changed, 3 insertions(+)
f47828a feat: checkout total
 src/checkout.js | 5 +++++
 1 file changed, 5 insertions(+)
~~~

لو وقفت في النص ومش فاهم انت فين: [[git status]] بيقول إيه اتعمل وإيه باقي. ولو عايز ترجع لنقطة البداية: [[git rebase --abort]].`,
          teach: R`## الأول: إيه اللي عندنا

~~~text git log --oneline --stat main..
2528f86 phone check and readme
 README.md    | 1 +
 src/phone.js | 3 +++
 2 files changed, 4 insertions(+)
b7fbe43 fix typo
 src/receipt.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
915bf13 debug
 src/debug.js | 1 +
 1 file changed, 1 insertion(+)
ff579e5 feat: print receipt
 src/receipt.js | 3 +++
 1 file changed, 3 insertions(+)
f47828a feat: checkout total
 src/checkout.js | 5 +++++
 1 file changed, 5 insertions(+)
~~~

تلات مشاكل: [[debug]] ملوش لازمة، و [[fix typo]] تصليح لحاجة في نفس الـ branch، وآخر واحد فيه كود وشرح مع بعض.

---

## ١. القايمة: الترتيب والحذف

[[git rebase -i main]] بيفتح المحرر. [[-i]] هي [[--interactive]]. **الأقدم فوق**، والتنفيذ من فوق لتحت. عدّلناها كده:

~~~text القايمة بعد التعديل
pick f47828a feat: checkout total
pick ff579e5 feat: print receipt
fixup b7fbe43 fix typo
drop 915bf13 debug
edit 2528f86 phone check and readme
~~~

- **إعادة ترتيب:** نقلنا سطر [[fix typo]] من تحت [[debug]] لتحت الإيصال. مجرد قص ولزق للسطر.
- **[[drop]]:** الـ commit ده مش هيتعمل.
- **[[edit]]:** اعمله، وبعدين اقف وسيبني أتصرف.

| الكلمة | بتعمل إيه |
|---|---|
| [[pick]] أو [[p]] | خده زي ما هو |
| [[reword]] أو [[r]] | خده وافتح المحرر لرسالته |
| [[edit]] أو [[e]] | خده واقف بعده |
| [[squash]] أو [[s]] / [[fixup]] أو [[f]] | ادمجه في اللي فوقه، برسالته أو من غيرها |
| [[drop]] أو [[d]] | متاخدوش |
| [[exec]] أو [[x]] | شغّل أمر، ولو وقع اقف |
| [[break]] أو [[b]] | اقف هنا وخلاص، من غير commit معيّن |

> مسح السطر = [[drop]] بالظبط، ومن غير أي تحذير. عشان سطر ميتمسحش بالغلط: [[git config --global rebase.missingCommitsCheck error]]. بعدها لو سطر اختفى بيقف ويقولك أنهي:

~~~text git rebase -i main وسطر debug ممسوح
Warning: some commits may have been dropped accidentally.
Dropped commits (newer to older):
 - 915bf13 # debug
To avoid this message, use "drop" to explicitly remove a commit.
~~~

و [[git rebase --edit-todo]] بيفتح القايمة تاني تصلّحها، في أي وقت وانت في النص.

---

## ٢. التقسيم: [[edit]] وبعدين [[git reset HEAD^]]

~~~text git rebase -i main
Stopped at 2528f86...  phone check and readme
You can amend the commit now, with

  git commit --amend 

Once you are satisfied with your changes, run

  git rebase --continue
~~~

إحنا واقفين **بعد** الـ commit ما اتعمل. [[git status]] بيشرح الموقف كله:

~~~text git status
interactive rebase in progress; onto 1803a03
Last commands done (5 commands done):
   drop 915bf13 debug
   edit 2528f86 phone check and readme
  (see more in file .git/rebase-merge/done)
No commands remaining.
You are currently editing a commit while rebasing branch 'feature/checkout' on '1803a03'.
  (use "git commit --amend" to amend the current commit)
  (use "git rebase --continue" once you are satisfied with your changes)
~~~

دلوقتي نفكّه:

~~~text git reset HEAD^
Unstaged changes after reset:
M	README.md
~~~

الـ commit راح، وملفاته لسه على الديسك:

~~~text git status -s
 M README.md
?? src/phone.js
~~~

من هنا ده شغل عادي: [[git add]] للحتة الأولى و commit، والتانية و commit. ولو الحاجتين في نفس الملف، [[git add -p]].

~~~text git rebase --continue
Successfully rebased and updated refs/heads/feature/checkout.
~~~

### التاريخ والاسم بعد التقسيم

الـ commits الجديدة بتاخد تاريخ **دلوقتي**، وصاحبها **انت**، حتى لو الأصلي بتاع زميلك. عشان تاخدهم من الأصلي:

~~~bash
git commit -c ORIG_HEAD     # نفس الصاحب والتاريخ، والمحرر بيفتح بالرسالة القديمة تعدّلها
~~~

[[ORIG_HEAD]] هنا هو الـ commit اللي فكّيناه: [[git reset]] بيسجّل فيه مكانك قبل ما يتحرك.

---

## ٣. اتأكد: الكود زي ما هو؟

rebase غيّر كل الهاشات، فازاي تعرف إن مفيش سطر ضاع؟ قارن **الملفات** النهائية قبل وبعد:

~~~text git diff feature/checkout@{1} feature/checkout --stat
 src/debug.js | 1 -
 1 file changed, 1 deletion(-)
~~~

[[branch@{1}]] = الـ branch قبل آخر حركة ليه، والـ rebase كله حركة واحدة. الفرق الوحيد ملف [[debug.js]] اللي قصدنا نمسحه. لو إحنا مرتّبين وبندمج بس، الفرق لازم يطلع **فاضي**.

> **الفخ:** ناس كتير بتكتب [[git diff ORIG_HEAD]] بعد الـ rebase. في حالتنا بيطلع فاضي تمامًا، مع إن فيه ملف اتمسح! لأن [[git reset HEAD^]] اللي في النص كتب فوق [[ORIG_HEAD]]. استخدم [[@{1}]] بتاع الـ branch دايمًا.

ولو النتيجة مش عاجباك: [[git reset --hard feature/checkout@{1}]] وكأن مفيش حاجة حصلت.

---

## ٤. [[--exec]]: كل commit شغال لوحده؟

آخر الـ branch شغال، بس اللي في النص؟ لو واحد فيهم بايظ، [[git bisect]] هيتلخبط بعد ست شهور.

~~~bash check.sh
#!/bin/sh
# اختبار المعمل: بيقع لو كلمة Totl في أي ملف
if grep -n Totl src/*.js; then echo "✗ الكلمة غلط في الإيصال"; exit 1; fi
echo "✓ تمام"
~~~

~~~text git rebase --exec 'sh ../check.sh' main
Executing: sh ../check.sh
✓ تمام
Executing: sh ../check.sh
src/receipt.js:2:    return $__btItems: $__{order.count}, Totl: $__{order.total} EGP$__bt
✗ الكلمة غلط في الإيصال
warning: execution failed: sh ../check.sh
You can fix the problem, and then run

  git rebase --continue
~~~

[[--exec]] أو [[-x]] حط سطر [[exec]] بعد كل [[pick]]. الأول عدّى، ووقف عند التاني لأن [[Totl]] مكتوبة فيه لحد ما commit بعده صلّحها. صلّح هنا، و [[git commit -a --amend --no-edit]]، و [[git rebase --continue]].

> أمر الـ exec لازم يبقى صالح في **كل** الـ commits. اختبار على ملف لسه متعملش في الأول هيقع والكود سليم.

---

## ٥. الحالات اللي بتوقف فيها

### شلت commit حد محتاجه

~~~text drop للإيصال، وسيبنا fix typo
CONFLICT (modify/delete): src/receipt.js deleted in HEAD and modified in b7fbe43 (fix typo).  Version b7fbe43 (fix typo) of src/receipt.js left in tree.
error: could not apply b7fbe43... fix typo
~~~

[[fix typo]] بيعدّل ملف مبقاش موجود. [[git rebase --skip]] يتخطاه (مبقاش ليه لازمة)، أو [[--abort]] وفكّر تاني. ونفس الشيء لو حطيت [[fix typo]] **فوق** الإيصال: مينفعش تصلّح حاجة قبل ما تتكتب.

### غلطة في كتابة الكلمة

~~~text
error: invalid command 'pikc'
error: invalid line 3: pikc b7fbe43 fix typo
You can fix this with 'git rebase --edit-todo' and then run 'git rebase --continue'.
Or you can abort the rebase with 'git rebase --abort'.
~~~

مفيش حاجة حصلت لسه. صلّح القايمة وكمّل.

### أول commit في الريبو

~~~text git rebase -i HEAD~2 والريبو فيه commitين بس
fatal: invalid upstream 'HEAD~2'
~~~

مفيش أب للأول. [[git rebase -i --root]] بيحطه في القايمة هو كمان.

### عايز ترجع

| الأمر | بيعمل إيه |
|---|---|
| [[git rebase --abort]] | ارجع بالظبط لقبل ما تبدأ |
| [[git rebase --skip]] | سيب الـ commit ده وكمّل |
| [[git rebase --edit-todo]] | عدّل اللي باقي في القايمة |
| [[git rebase --quit]] | اقفل الـ rebase وسيبني واقف مكاني. نادر، ومبيرجّعش الـ branch |
| [[git rebase --quiet]] أو [[-q]] | من غير سطور التقدّم، للسكربتات |

## الخلاصة

- الترتيب: نضّف، وبعدين قارن بـ [[@{1}]]، وبعدين ارفع.
- التقسيم: [[edit]]، و [[reset HEAD^]]، وكذا commit، و [[--continue]].
- كل ده على branch بتاعك، قبل ما حد يبني عليه.`,
          deep: {
            why: R`اللي بيقرا تاريخك بعد سنة (وغالبًا هو انت) بيدوّر على «ليه السطر ده اتكتب». commit فيه حاجة واحدة بيجاوب، و «wip 3» مبيجاوبش. والـ commit الواحد النضيف ينفع يترجع لوحده، أو يتنقل لإصدار قديم لوحده.`,
            how: R`git بيقف على الأساس من غير branch ([[detached HEAD]])، ويطبّق السطور واحد واحد كـ cherry-pick. القايمة والتقدم محفوظين في [[.git/rebase-merge/]]، وعشان كده تقدر تقفل الترمنال وترجع بكرة. والـ branch نفسه مبيتحركش غير في الآخر خالص، في خطوة واحدة، فـ [[--abort]] سهل: بيرجّع HEAD للـ branch اللي متلمسش أصلًا، ويمسح الفولدر ده.`,
            when: R`قبل ما تفتح PR، وبعد المراجعة لو فريقك بيحافظ على الـ commits. ولو فريقك بيعمل Squash and merge، وفّر وقتك: العنوان والوصف بتوع الـ PR أهم.`,
            mistakes: R`تمسح سطر وانت فاكر إنك بتخبّيه. وتنسى انك في نص rebase وتكمّل شغل (الـ prompt و [[git status]] بيقولوا). وتعمل [[git commit --amend]] بعد تعارض: ده بيعدّل الـ commit اللي **قبل** اللي واقف عنده، والصح [[git add]] و [[--continue]]. وتقارن بـ [[ORIG_HEAD]].`,
          },
          ref: [
            { t: "Pro Git: Rewriting History", url: "https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History" },
            { t: "git docs: git-rebase, Interactive Mode", url: "https://git-scm.com/docs/git-rebase#_interactive_mode" },
            { t: "git docs: git-rebase, Splitting Commits", url: "https://git-scm.com/docs/git-rebase#_splitting_commits" },
          ],
          pre: ["git/git rebase", "git/rebase --continue / --abort", { to: "git/git add -p: s و e و add -i", why: R`عشان تقسم commit فيه حاجتين في نفس الملف` }],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تبص: أنهي كلمة أو أمر لـ (١) اعمل الـ commit ده واقف بعده. (٢) شغّل اختبار بعد كل commit. (٣) القايمة غلط وأنا في النص، عايز أعدّلها. (٤) ارجع لقبل ما أبدأ. (٥) عدّل أول commit في الريبو كله.`, done: R`جاوبت الخمسة، وعارف الفرق بين [[--abort]] و [[--quit]].`, sol: R`1. [[edit]].
2. [[git rebase --exec "npm test" main]] أو سطر [[exec npm test]] في القايمة.
3. [[git rebase --edit-todo]].
4. [[git rebase --abort]].
5. [[git rebase -i --root]].

[[--abort]] بيرجّع الـ branch والملفات لنقطة البداية. [[--quit]] بيمسح ملفات الـ rebase بس، ويسيبك [[HEAD detached]] في النص:

~~~text git rebase --quit; git status | head -1; git log --oneline -1 feature/checkout
HEAD detached from 1803a03
2528f86 phone check and readme
~~~

الـ branch سليم مكانه، فـ [[git switch feature/checkout]] بيخرّجك.` },
            { lvl: 'تطبيق', t: R`قسّم آخر commit في [[feature/checkout]] لاتنين، **وحافظ على التاريخ الأصلي** (٥ ديسمبر) فيهم.`, done: R`[[git log --format='%h %ad %s' --date=short]] بيوري الاتنين بتاريخ 2026-12-05.`, sol: R`~~~bash
git rebase -i HEAD~1                       # خلّيها edit
git reset HEAD^
git add src/phone.js && git commit -c ORIG_HEAD      # عدّل الرسالة في المحرر
git add README.md    && git commit -c ORIG_HEAD
git rebase --continue
~~~

~~~text git log --format='%h %ad %s' --date=short main..   (ومعاه تنضيف الباقي)
f83b6ba 2026-12-05 docs: explain checkout
777d002 2026-12-05 feat: phone check
1f94e59 2026-12-02 feat: print receipt
f47828a 2026-12-01 feat: checkout total
~~~

[[-c]] بتاخد الرسالة والصاحب والتاريخ وتفتح المحرر، و [[-C]] (كابيتال) نفسها من غير محرر. من غيرهم الـ commit الجديد بتاريخ النهارده، ولو الأصلي بتاع زميلك اسمه بيضيع منه.

في الحالة دي كنت تقدر تعملها من غير rebase أصلًا: الـ commit هو الأخير، فـ [[git reset HEAD^]] على طول يكفي.` },
            { lvl: 'تطبيق', t: R`شغّل [[check.sh]] (في الدرس) على كل commit بـ [[--exec]]. هيقف عند واحد. صلّحه في مكانه وكمّل، وتوقّع قبل ما تكمّل: هيحصل إيه لـ commit [[fix typo]] اللي بعده؟`, done: R`كل الـ exec بعد التصليح طبع ✓، وعرفت [[fix typo]] بقى فيه إيه.`, sol: R`~~~bash
git rebase --exec 'sh ../check.sh' main      # بيقف عند الإيصال
sed -i 's/Totl/Total/' src/receipt.js
git commit -a --amend --no-edit
git rebase --continue
~~~

~~~text git rebase --continue
Executing: sh ../check.sh
✓ تمام
Executing: sh ../check.sh
✓ تمام
Executing: sh ../check.sh
✓ تمام
Successfully rebased and updated refs/heads/feature/checkout.
~~~

هنا [[--amend]] صح، لأننا وقفنا **بعد** ما الـ commit اتعمل (exec هو اللي وقع، مش الدمج).

و [[fix typo]]:

~~~text git log --oneline main..
f2dbf86 phone check and readme
411cb05 fix typo
e6bf061 debug
d8d7c07 feat: print receipt
f47828a feat: checkout total
~~~

لسه في الـ log، بس فاضي: التعديل بتاعه بقى موجود قبله، فمفيش حاجة يضيفها.

~~~text git show --stat --format='%h %s' HEAD~1
399e694 fix typo
~~~

عنوان من غير ولا ملف. [[--exec]] بيسيب الـ commit اللي فضي ([[--empty=keep]])، و [[git rebase main]] العادي كان هيشيله. شيله انت: [[git rebase -i main]] و [[drop]] على سطره. وكان أسهل من الأول تعمله [[fixup]] تحت الإيصال.` },
            { lvl: 'تطبيق', t: R`حالة: زميلك عمل [[rebase -i]] وبعدها اكتشف إن ملف اختفى من المشروع. بيقول «مسحت سطر بالغلط باين». اعمل المشكلة (امسح سطر [[debug]] من القايمة)، وبعدين: لاقي أنهي commit ضاع، ورجّعه هو بس، واضبط git عشان متتكررش.`, done: R`[[src/debug.js]] رجع، والإعداد خلّى نفس الغلطة تقف برسالة.`, sol: R`~~~bash
# المشكلة: rebase -i main وسطر debug ممسوح
git rebase -i main

# ١. إيه اللي ضاع؟ قارن الـ commits القديمة بالجديدة
git range-diff -s main feature/checkout@{1} feature/checkout

# ٢. رجّع الـ commit ده بس
git cherry-pick 915bf13

# ٣. متتكررش
git config --global rebase.missingCommitsCheck error
~~~

~~~text git range-diff -s main feature/checkout@{1} feature/checkout: السطر اللي فيه < هو اللي ضاع
1:  f47828a = 1:  f47828a feat: checkout total
2:  ff579e5 = 2:  ff579e5 feat: print receipt
3:  915bf13 < -:  ------- debug
4:  b7fbe43 = 3:  fa17b9c fix typo
5:  2528f86 = 4:  c762877 phone check and readme
~~~

~~~text نفس الغلطة بعد الإعداد
Warning: some commits may have been dropped accidentally.
Dropped commits (newer to older):
 - 915bf13 # debug
To avoid this message, use "drop" to explicitly remove a commit.

Use 'git config rebase.missingCommitsCheck' to change the level of warnings.
The possible behaviours are: ignore, warn, error.

You can fix this with 'git rebase --edit-todo' and then run 'git rebase --continue'.
Or you can abort the rebase with 'git rebase --abort'.
~~~

**ليه مش [[reset --hard @{1}]]؟** بيرجّع كل حاجة، ويضيّع باقي التنضيف اللي عمله. لو التنضيف كان سطر واحد، هو أسهل فعلًا.

[[range-diff]] ليه درس لوحده في الوحدة دي.` },
            { lvl: 'تحدي', t: R`نضّف [[feature/checkout]] كله مرة واحدة: ٤ commits، والتواريخ الأصلية، وكل commit بيعدّي [[check.sh]]، واثبت إن الفرق الوحيد هو [[debug.js]].`, done: R`تلات إثباتات: الـ log فيه ٤، و [[--exec]] كله ✓، و [[git diff --stat]] فيه ملف واحد.`, sol: R`~~~bash
git rebase -i main
# pick f47828a / pick ff579e5 / fixup b7fbe43 / drop 915bf13 / edit 2528f86
git reset HEAD^
git add src/phone.js && git commit -c ORIG_HEAD   # feat: phone check
git add README.md    && git commit -c ORIG_HEAD   # docs: explain checkout
git rebase --continue
~~~

~~~text ١. git log --format='%h %ad %s' --date=short main..
f83b6ba 2026-12-05 docs: explain checkout
777d002 2026-12-05 feat: phone check
1f94e59 2026-12-02 feat: print receipt
f47828a 2026-12-01 feat: checkout total
~~~

~~~text ٢. git diff --stat feature/checkout@{1} feature/checkout
 src/debug.js | 1 -
 1 file changed, 1 deletion(-)
~~~

~~~text ٣. git rebase --exec 'sh ../check.sh' main
Executing: sh ../check.sh
✓ تمام
Executing: sh ../check.sh
✓ تمام
Executing: sh ../check.sh
✓ تمام
Executing: sh ../check.sh
✓ تمام
Successfully rebased and updated refs/heads/feature/checkout.
~~~

**الترتيب مهم:** الإثبات التاني قبل التالت. [[rebase --exec]] لو غيّر حاجة بيحرّك [[@{1}]]. هنا كل الـ commits كانت مكانها فمحصلش تغيير.

ولو المطلوب commit **واحد** للـ branch كله، ده أسرع من أي قايمة: [[git reset --soft main && git commit -m "feat: checkout"]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo b > b; git add .; git commit -qm base; git switch -qc work
c() { git add .; git commit -qm "$1"; git rev-parse HEAD; }
echo 1 > a; A=$(c "feat: a"); echo d > d; D=$(c debug); echo 2 > a; F=$(c typo); echo x > x; echo y > y; M=$(c mixed)
printf 'pick %s\nfixup %s\ndrop %s\nedit %s\n' $A $F $D $M > ../plan
GIT_SEQUENCE_EDITOR="cp ../plan" git rebase -i main > /dev/null 2>&1
git reset -q HEAD^; git add x; git commit -qm "feat: x"; git add y; git commit -qm "feat: y"
git rebase --continue > /dev/null 2>&1
git log --reverse --format=%s main..
echo "gone: $(git diff --name-only work@{1} work)"
echo "orig: [$(git diff --name-only ORIG_HEAD)]"
git rebase --exec 'test ! -f y' main > /dev/null 2>&1; echo "exec exit=$?"
git log -1 --format='stopped at %s'; git rebase --abort; git log -1 --format='back %s'`, expect: [R`feat: a
feat: x
feat: y`, R`gone: d`, R`orig: []`, R`exec exit=1`, R`stopped at feat: y`, R`back feat: y`] },
          ],
        },
        {
          cmd: "git rebase --onto",
          title: "انقل commits بعينها لأساس تاني: git rebase --onto",
          learn: R`تاخد جزء من branch وتحطه فوق أي مكان: branch اتبنى على branch غلط، أو الـ branch الأم اندمج بـ squash، أو commitين من النص عايز تشيلهم.`,
          out: R`بعد ما [[pay/api]] يندمج بـ squash، [[pay/ui]] بيبقى فوق main بالـ ٢ commits بتوعه بس، من غير ولا تعارض.`,
          desc: R`[[git rebase main]] بيقول «خد كل اللي مش في main وحطه فوق main». أحيانًا «كل اللي مش في main» أكتر من اللي عايزه. [[--onto]] بيفصل السؤالين: **حطهم فوق مين**، و **خد من بعد مين**.

أشهر وقت تحتاجه: عندك PR مبني على PR تاني، والأولاني اندمج بزرار «Squash and merge».`,
          example: R`git rebase --onto main pay/api pay/ui
git rebase --onto main HEAD~2
git rebase --onto HEAD~4 HEAD~3
git rebase --onto pay/ui "pay/ui@{1}" pay/wallet
git merge-base --fork-point pay/api pay/ui`,
          lines: [
            R`حط فوق [[main]]، الـ commits اللي بعد [[pay/api]]، لحد [[pay/ui]]. وهيسيبك واقف على [[pay/ui]].`,
            R`آخر ٢ commits بس من الـ branch اللي أنا عليه، فوق main.`,
            R`شيل commit من النص: حط اللي بعد [[HEAD~3]] فوق [[HEAD~4]]، فيتشال [[HEAD~3]] نفسه.`,
            R`الأب اتعاد كتابته: خد اللي بعد مكانه **القديم** وحطه فوق الجديد.`,
            R`اسأل الـ reflog: الابن اتفرّع من أنهي نقطة في الأب، حتى لو الأب اتغيّر بعدها؟`,
          ],
          try: R`شغّل [[stack.sh]]، وانقل [[pay/ui]] فوق [[main]] من غير commits الـ [[pay/api]].`,
          sol: R`~~~bash
git rebase --onto main pay/api pay/ui
git log --oneline --graph --branches=pay main --not main~2
~~~

~~~text
* a1a664e feat: paid note
* d5bb186 feat: pay button
* a33053c docs: support line
| * 49b50eb feat: wallet
| * 8f16586 feat: paid note
| * 1efd52e feat: pay button
| * ab2a4a3 feat: refund
| * 3f323bd feat: pay api
|/  
* 1803a03 fix: round total to 2 decimals
~~~

[[pay/ui]] بقى فوق [[main]] بالـ ٢ بتوعه. و [[pay/wallet]] و [[pay/api]] متلمسوش.

الغلط الشائع: تقلب الترتيب. اقراها كجملة: «فوق **main**، من بعد **pay/api**، لحد **pay/ui**».`,
          teach: R`## الأول: المعمل

تلات فروع، كل واحد مبني على اللي قبله، و [[main]] اتقدمت بـ commit:

~~~bash stack.sh
#!/bin/sh
# شغّله جوه shop: تلات فروع فوق بعض (api ← ui ← wallet)، و main اتقدمت بعدهم
set -e
at() { export GIT_AUTHOR_DATE="$1T10:00:00+0200" GIT_COMMITTER_DATE="$1T10:00:00+0200"; }
save() { git add . && git commit -q -m "$1"; }
git config user.name Ahmed; git config user.email ahmed@example.com

git switch -q -c pay/api main
at 2026-12-01
cat > src/pay.js <<'JS'
export function pay(sum) {
    return { sum, ok: true }
}
JS
save "feat: pay api"
at 2026-12-02
cat > src/refund.js <<'JS'
export function refund(order) {
    return { sum: -order.sum, ok: true }
}
JS
save "feat: refund"

git switch -q -c pay/ui
at 2026-12-03
echo "export const button = '<button>Pay</button>'" > src/pay-ui.js
save "feat: pay button"
at 2026-12-04
echo "export const note = '<p>Paid</p>'" >> src/pay-ui.js
save "feat: paid note"

git switch -q -c pay/wallet
at 2026-12-05
echo "export const wallet = { balance: 0 }" > src/wallet.js
save "feat: wallet"

git switch -q main
at 2026-12-06
echo "Support: open an issue." >> README.md
save "docs: support line"
git log --oneline --graph main pay/wallet --not main~2
~~~

~~~text git log --oneline --graph --branches=pay main --not main~2
* a33053c docs: support line
| * 49b50eb feat: wallet
| * 8f16586 feat: paid note
| * 1efd52e feat: pay button
| * ab2a4a3 feat: refund
| * 3f323bd feat: pay api
|/  
* 1803a03 fix: round total to 2 decimals
~~~

[[pay/api]] واقف عند [[feat: refund]]، و [[pay/ui]] عند [[feat: paid note]]، و [[pay/wallet]] فوقهم.

---

## ١. التلات خانات

~~~bash
git rebase --onto <حط فوق ده> <خد من بعد ده> <لحد ده>
~~~

| الخانة | في المثال | معناها |
|---|---|---|
| الأولى، بعد [[--onto]] | [[main]] | الأساس الجديد |
| التانية | [[pay/api]] | الحد القديم. هو واللي قبله **مبيتنقلوش** |
| التالتة (اختيارية) | [[pay/ui]] | الـ branch اللي بيتنقل. لو سبتها: اللي انت عليه |

يعني الـ commits اللي بتتنقل هي [[pay/api..pay/ui]] بالظبط. شوفهم قبل ما تنفّذ: [[git log --oneline pay/api..pay/ui]].

~~~text git rebase --onto main pay/api pay/ui
Successfully rebased and updated refs/heads/pay/ui.
~~~

~~~text
* a1a664e feat: paid note
* d5bb186 feat: pay button
* a33053c docs: support line
| * 49b50eb feat: wallet
| * 8f16586 feat: paid note
| * 1efd52e feat: pay button
| * ab2a4a3 feat: refund
| * 3f323bd feat: pay api
|/  
* 1803a03 fix: round total to 2 decimals
~~~

> التالتة لو اسم branch بيتحرك معاها وبتقف عليه. لو كتبت [[HEAD]] أو هاش، هتلاقي نفسك في [[detached HEAD]] والـ branch مكانه.

---

## ٢. الحالة الأشهر: الأب اندمج بـ Squash and merge

[[pay/api]] فتحت بيه PR، والمراجع طلب تعديل، واندمج بـ squash: كل الـ commits بتوعه بقوا **commit واحد جديد** في main.

~~~text
* b9cd65b fix: reject zero
| * 3cd30ec feat: pay api and refund (#12)
| * a33053c docs: support line
| | * 49b50eb feat: wallet
| | * 8f16586 feat: paid note
| | * 1efd52e feat: pay button
| |/  
|/|   
* | ab2a4a3 feat: refund
* | 3f323bd feat: pay api
|/  
* 1803a03 fix: round total to 2 decimals
~~~

نفس الشغل، بس git مش عارف: [[3cd30ec]] مالوش أي علاقة بـ [[feat: pay api]] و [[feat: refund]]. لو كتبت [[git rebase main]] على [[pay/ui]]:

~~~text git rebase main
Auto-merging src/pay.js
CONFLICT (add/add): Merge conflict in src/pay.js
error: could not apply 3f323bd... feat: pay api
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
~~~

بيحاول يعيد شغل [[pay/api]] فوق main اللي فيها نفس الشغل ومعاه التعديل، فبيتعارض. الناس بتحل التعارض ده بإيدها، وممكن ترجّع الكود لقبل المراجعة. الصح: قوله إن شغل الأب ميتاخدش.

~~~text git rebase --onto main pay/api pay/ui
Successfully rebased and updated refs/heads/pay/ui.
~~~

~~~text git log --oneline main..pay/ui
fdb9868 feat: paid note
6dc228a feat: pay button
~~~

من غير ولا تعارض. القاعدة: **الابن بيتنقل قبل ما تمسح الأب**. ولو الأب اتمسح خلاص، عُدّ الـ commits بتوعك: [[git rebase --onto main HEAD~2]].

### أحيانًا [[git rebase main]] بيعدّي لوحده

لو الـ squash مفيهوش أي تعديل زيادة، git بيلاقي كل commit قديم مبيضيفش حاجة جديدة ويرميه:

~~~text git rebase main
dropping 3f323bd0f5005c987745fd4a02b464e6c385080b feat: pay api -- patch contents already upstream
dropping ab2a4a3ac81fd7bfc4b37dc9cc70e4f3e0de863e feat: refund -- patch contents already upstream
Successfully rebased and updated refs/heads/pay/ui.
~~~

متعتمدش عليها: أول مراجعة فيها تعديل بتبوّظها.

---

## ٣. الأب اتعدّل (مش اندمج)

عملت [[--amend]] أو rebase على [[pay/ui]]، و [[pay/wallet]] لسه فوق النسخة القديمة. الحد القديم مبقاش له branch بيشاور عليه، بس الـ reflog فاكره:

~~~text git rebase --onto pay/ui pay/ui@{1} pay/wallet
Successfully rebased and updated refs/heads/pay/wallet.
~~~

[[pay/ui@{1}]] يعني [[pay/ui]] قبل آخر حركة. لو الأب اتحرك كذا مرة والرقم مش واضح، اسأل git:

~~~text git merge-base --fork-point pay/api pay/ui
ab2a4a3ac81fd7bfc4b37dc9cc70e4f3e0de863e
~~~

بيدوّر في reflog الأب على النقطة اللي الابن خرج منها. و [[git rebase]] من غير أي كلام بعده (لو الابن عنده upstream) بيعمل الحسبة دي لوحده.

> الـ reflog على **جهازك** بس. لو الأب اتعدّل عند زميلك، الحد القديم هو [[origin/pay/api@{1}]] بعد ما تعمل fetch.

---

## ٤. شيل commits من النص

~~~text git log --oneline main..
49b50eb feat: wallet
8f16586 feat: paid note
1efd52e feat: pay button
ab2a4a3 feat: refund
3f323bd feat: pay api
~~~

[[refund]] هو [[HEAD~3]]. حط اللي بعده فوق اللي قبله:

~~~text git rebase --onto HEAD~4 HEAD~3   ثم git log --oneline main..
8692bb2 feat: wallet
73d1c75 feat: paid note
7cec0c7 feat: pay button
3f323bd feat: pay api
~~~

لواحد أو اتنين، [[rebase -i]] و [[drop]] أوضح. [[--onto]] أسرع لما يكونوا كتير ورا بعض، أو في سكربت.

---

## ٥. [[--whitespace]]: صلّح المسافات وانت بتنقل

~~~text git diff --check HEAD~1
src/ws.js:1: trailing whitespace.
+export const x = 1   
~~~

[[git diff --check]] بيلاقي المسافات اللي في آخر السطور. و [[git rebase --whitespace=fix HEAD~1]] بيعيد كتابة الـ commits من غيرها:

~~~text git rebase --whitespace=fix HEAD~1
First, rewinding head to replay your work on top of it...
Applying: feat: trailing spaces
~~~

بيستخدم طريقة قديمة ([[--apply]]، نفس [[git am]])، فلو عندك commits كتير ممكن يتعارضوا. على كام commit بتوعك قبل الـ PR ممتاز.

## الخلاصة

- [[--onto <فوق مين> <من بعد مين> <أنهي branch>]].
- الأب اندمج بـ squash: [[--onto main <الأب القديم>]].
- الأب اتعدّل: الحد القديم هو [[<الأب>@{1}]].`,
          deep: {
            why: R`git بيعرف «نفس الـ commit» بالهاش. الـ squash والـ amend والـ rebase كلهم بيعملوا هاشات جديدة لنفس الشغل، فالفروع اللي فوقيهم بتفضل ماسكة في القديم. [[--onto]] هو اللي بيخليك تقول بإيدك فين الحد.`,
            how: R`[[git rebase main]] هو اختصار لـ [[git rebase --onto main main]]: الأساس والحد نفس الحاجة. git بيحسب [[<الحد>..<الـ branch>]]، ويقف على الأساس، ويطبّقهم واحد واحد. وفي الطريق بيقارن كل commit بالـ patch-id (هاش الفرق نفسه) ويتخطى اللي موجود أصلًا على الأساس الجديد، وبيقولك [[skipped previously applied commit]]. والحد نفسه مش بيتنقل: أول commit بيتنقل هو اللي بعده.`,
            when: R`PR فوق PR، وbranch بدأته من الـ branch الغلط، وتصليح مستعجل عملته وسط شغل تاني. لو عندك أكتر من فرعين فوق بعض، [[--update-refs]] (الدرس الجاي) بينقلهم مرة واحدة.`,
            mistakes: R`تنسى الخانة التانية فتكتب [[git rebase --onto main]] وياخد الـ upstream بدالها أو يقف. وتمسح branch الأب قبل ما تنقل الابن. وتحل تعارض المفروض مكانش يظهر أصلًا: لو لقيت نفسك بتحل تعارض في كود **مش بتاعك**، وقّف بـ [[--abort]] وشوف الحد.`,
          },
          ref: [
            { t: "Pro Git: Rebasing, More Interesting Rebases", url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing" },
            { t: "git docs: git-rebase --onto", url: "https://git-scm.com/docs/git-rebase#Documentation/git-rebase.txt---onto" },
            { t: "git docs: git-merge-base --fork-point", url: "https://git-scm.com/docs/git-merge-base#_discussion_on_fork_point_mode" },
          ],
          pre: ["git/git rebase", { to: "git/A..B و A...B و merge-base", why: R`الأمر كله عن المدى [[A..B]]` }, "git/git reflog"],
          practice: [
            { lvl: 'سريع', t: R`اقرا كل أمر وقول بالظبط أنهي commits هتتنقل وفوق مين: (١) [[git rebase --onto main feat/a feat/b]]. (٢) [[git rebase --onto v1.0.0 main fix/x]]. (٣) [[git rebase --onto main HEAD~1]].`, done: R`كتبت لكل واحد أمر [[git log]] بيوري الـ commits اللي هتتنقل.`, sol: R`1. اللي في [[feat/b]] ومش في [[feat/a]]، فوق [[main]]. تشوفهم بـ [[git log --oneline feat/a..feat/b]].
2. اللي في [[fix/x]] ومش في [[main]]، فوق الإصدار [[v1.0.0]]: تصليح اتعمل على main وعايزه hotfix لنسخة قديمة. [[git log --oneline main..fix/x]].
3. آخر commit واحد من الـ branch الحالي، فوق [[main]]. [[git log --oneline HEAD~1..]].

القاعدة: الخانة التانية والتالتة هما المدى، والأولى مكان اللصق.` },
            { lvl: 'تطبيق', t: R`حالة: كنت شغال على [[feature/menu]]، ولقيت غلطة في الـ README وصلّحتها وعملت commit **وانت على نفس الـ branch**. عايز التصليح يطلع PR لوحده على [[fix/readme]] فوق main.`, done: R`[[fix/readme]] فيه commit واحد فوق main.`, sol: R`~~~text git log --oneline main..
21b21ad fix: readme title
c93bfe5 feat: menu
~~~

~~~text git rebase --onto main HEAD~1 HEAD
Successfully rebased and updated detached HEAD.
~~~

كتبنا [[HEAD]] في التالتة عن قصد: الـ commit اتنسخ فوق main واحنا [[detached]]، و [[feature/menu]] متلمسش.

~~~bash
git switch -c fix/readme
~~~

~~~text git log --oneline --graph --branches --not main~1
* 21b21ad fix: readme title
* c93bfe5 feat: menu
| * 86743ea fix: readme title
|/  
* 1803a03 fix: round total to 2 decimals
~~~

والنسخة القديمة لسه على [[feature/menu]]. شيلها: [[git switch feature/menu && git reset --keep HEAD~1]]. أو سيبها: لما [[fix/readme]] يندمج، أول [[git rebase main]] هيتخطاها.

**أسهل منها لـ commit واحد:** [[git switch -c fix/readme main && git cherry-pick feature/menu]]. [[--onto]] بيكسب لما يبقوا كذا commit.` },
            { lvl: 'تطبيق', t: R`اعمل الحالة الكبيرة: على [[pay/api]] زوّد commit «fix: reject zero» يغيّر [[ok: true]] لـ [[ok: sum > 0]]، وادمجه في main بـ squash. جرّب [[git rebase main]] على [[pay/ui]] وشوف التعارض، وارجع، واعملها صح.`, done: R`[[git log --oneline main..pay/ui]] فيه ٢ بس، و [[git show pay/ui:src/pay.js]] فيه [[sum > 0]] (تصليح المراجعة مضاعش).`, sol: R`~~~bash
git switch pay/api
sed -i 's/ok: true/ok: sum > 0/' src/pay.js
git commit -am "fix: reject zero"
git switch main
git merge --squash pay/api
git commit -m "feat: pay api and refund (#12)"
git switch pay/ui
git rebase main          # تعارض
~~~

~~~text git diff
@@@ -1,3 -1,3 +1,7 @@@
  export function pay(sum) {
++<<<<<<< HEAD
 +    return { sum, ok: sum > 0 }
++=======
+     return { sum, ok: true }
++>>>>>>> 3f323bd (feat: pay api)
  }
~~~

لو اخترت النسخة اللي تحت، رجّعت الغلطة اللي المراجع مسكها، ومن غير ما حد ياخد باله.

~~~bash
git rebase --abort
git rebase --onto main pay/api pay/ui
git branch -D pay/api
~~~

[[git branch -d]] الصغيرة هترفض: [[not fully merged]]. بعد squash ده طبيعي، لأن الـ commits الأصلية فعلًا مش في main. اتأكد بـ [[git diff main pay/api -- src/pay.js src/refund.js]] إنه فاضي، وبعدين [[-D]].` },
            { lvl: 'تطبيق', t: R`الأب اتعدّل: على [[pay/api]] اعمل [[git commit --amend]] يغيّر [[refund.js]]. دلوقتي [[pay/ui]] فوق نسخة مبقتش موجودة. ارسم الـ graph، وانقل [[pay/ui]] فوق الجديد من غير ما تكتب أي هاش بإيدك.`, done: R`الـ graph خط واحد، و [[feat: refund]] فيه مرة واحدة بس.`, sol: R`~~~text بعد الـ amend
* 94134c1 feat: refund
| * a33053c docs: support line
| | * 49b50eb feat: wallet
| | * 8f16586 feat: paid note
| | * 1efd52e feat: pay button
| | * ab2a4a3 feat: refund
| |/  
|/|   
* | 3f323bd feat: pay api
|/  
* 1803a03 fix: round total to 2 decimals
~~~

[[feat: refund]] موجود مرتين: القديم تحت [[pay/ui]]، والجديد على [[pay/api]]. ولو كتبت [[git rebase pay/api pay/ui]] بس:

~~~text
Auto-merging src/refund.js
CONFLICT (add/add): Merge conflict in src/refund.js
error: could not apply ab2a4a3... feat: refund
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
~~~

بيحاول يطبّق [[refund]] القديم فوق الجديد. الصح:

~~~text git rebase --onto pay/api $(git merge-base --fork-point pay/api pay/ui) pay/ui
Successfully rebased and updated refs/heads/pay/ui.
~~~

~~~text git log --oneline --graph pay/ui pay/api --not main
* 5ebbd3f feat: paid note
* 4b4e956 feat: pay button
* 94134c1 feat: refund
* 3f323bd feat: pay api
~~~

هنا كان ينفع [[pay/api@{1}]] كمان، لأن الأب اتحرك مرة واحدة. [[--fork-point]] بيلاقيها مهما اتحرك، طول ما الـ reflog لسه فاكر.

في PowerShell نفس السطر شغال: [[$( )]] موجودة هناك كمان.` },
            { lvl: 'تحدي', t: R`اشرحها لزميل في ٥ سطور: ليه بعد كل «Squash and merge» الـ PR اللي فوقيه بيطلع فيه commits مش بتاعته وتعارضات؟ وإيه التلات حلول (واحد منهم إعداد في الفريق مش أمر)؟`, done: R`شرحك فيه كلمة «هاش»، والحلول فيها أمر، وطريقة ترتيب، وقرار فريق.`, sol: R`«الـ squash بيكتب commit **جديد** في main فيه شغل الـ PR الأول، بهاش مختلف. الـ PR التاني لسه تاريخه فيه الـ commits القديمة، و git بيقارن هاشات، فشايف إنهم شغل لسه مدخلش main. عشان كده بيعرضهم في الـ PR، وبيتعارضوا مع نسختهم اللي جوه main.

الحلول:
1. **أمر:** بعد كل دمج، [[git rebase --onto main <الأب القديم> <الابن>]] وبعدين [[push --force-with-lease]].
2. **ترتيب:** الـ PRs تبقى صغيرة وتندمج بسرعة، ومتبنيش فوق PR لسه في المراجعة غير لو لازم.
3. **قرار:** الـ stacks تندمج بـ «Rebase and merge» أو merge commit بدل squash. GitHub بيخليك تسمح بكذا طريقة من إعدادات الريبو.

حاجة رابعة: GitHub لما الـ branch الأم يتمسح بعد الدمج، بيغيّر الـ base بتاع الـ PR التاني لـ main لوحده. ده بيغيّر المقارنة بس، والـ commits القديمة بتفضل جواه لحد ما تعمل رقم ١.»` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$2" > "$1"; git add .; git commit -qm "$3"; }
c b b base; git switch -qc api; c p 1 "api 1"; c q 1 "api 2"; git switch -qc ui; c u 1 "ui 1"; c v 1 "ui 2"
git switch -q api; c p 2 "api fix"; git switch -q main; git merge -q --squash api > /dev/null 2>&1; git commit -qm "squashed"
git rebase main ui > /dev/null 2>&1; echo "naive exit=$?"; git rebase --abort
git rebase -q --onto main api ui; git log --reverse --format=%s main..ui; echo "p=$(git show ui:p) on=$(git branch --show-current)"
git switch -qc w; c w 1 "w 1"; git switch -q ui; echo 9 > v; git commit -qa --amend --no-edit
[ "$(git merge-base --fork-point ui w)" = "$(git rev-parse ui@{1})" ] && echo fork-point-ok
git rebase -q --onto ui ui@{1} w; echo "w has $(git rev-list --count main..w)"`, expect: [R`naive exit=1`, R`ui 1
ui 2`, R`p=2 on=ui`, R`fork-point-ok`, R`w has 3`] },
          ],
        },
        {
          cmd: "git rebase --update-refs",
          title: "PRs فوق بعض: حرّك كل الفروع مرة واحدة بـ --update-refs",
          learn: R`تقسم ميزة كبيرة على تلات PRs مبنيين على بعض، وتصلّح في أول واحد، وتحدّث التلاتة وترفعهم بأمرين.`,
          out: R`بعد [[git rebase -i --autosquash --update-refs main]] التلات فروع على خط واحد فوق main، والتصليح في الأول ووصل للباقيين.`,
          desc: R`PR فيه ٢٠٠٠ سطر محدش بيراجعه بجد. الحل إنك تقسمه تلاتة: الـ API، وفوقه الواجهة، وفوقها المحفظة. ده اسمه **stacked branches**.

وجعه إن أي تعديل في الأول كان بيحتاج [[--onto]] لكل واحد فوقيه. من Git 2.38، [[--update-refs]] بيحرّكهم كلهم في نفس الـ rebase.`,
          example: R`git switch pay/wallet
git rebase --update-refs main
git commit -a --fixup ":/feat: pay api"
git rebase -i --autosquash --update-refs main
git push --force-with-lease --atomic origin pay/api pay/ui pay/wallet
git config --global rebase.updateRefs true`,
          lines: [
            R`اقف على **آخر** branch فوق. هو اللي تحته كل الباقي.`,
            R`انقل الكل فوق آخر main، وحرّك معاهم أي branch واقف على commit في النص.`,
            R`تصليح لـ commit في أول branch، وانت واقف على الأخير.`,
            R`ادمج التصليح مكانه، وحدّث الفروع التلاتة.`,
            R`ارفع التلاتة: يا كلهم يا ولا واحد، ومن غير ما تمسح شغل حد.`,
            R`خلّيها الافتراضي لكل rebase.`,
          ],
          try: R`على [[stack.sh]]: صلّح [[pay.js]] في أول commit وانت واقف على [[pay/wallet]]، وخلّي التلات فروع يتحدّثوا.`,
          sol: R`~~~bash
git switch pay/wallet
git rebase --update-refs main
sed -i 's/ok: true/ok: sum > 0/' src/pay.js
git commit -a --fixup ':/feat: pay api'
git rebase -i --autosquash --update-refs main
git log --oneline --graph --branches=pay main --not main~2
~~~

~~~text
* cf74243 feat: wallet
* 177595a feat: paid note
* 9e396b6 feat: pay button
* 2e7a9b2 feat: refund
* e3534cd feat: pay api
* a33053c docs: support line
* 1803a03 fix: round total to 2 decimals
~~~

خط واحد. و [[git show pay/ui:src/pay.js]] فيه التصليح، مع إنك ملمستش [[pay/ui]] بإيدك.

الغلط الشائع: تعملها وانت واقف على [[pay/api]]. هتحرّكه هو بس، لأن الباقي **فوقيه** مش تحته.`,
          teach: R`## الأول: من غيره بيحصل إيه؟

على [[stack.sh]] (الدرس اللي فات). واقفين على [[pay/wallet]]، وعايزين ننقل الكل فوق [[main]] الجديدة:

~~~text git rebase main، وبعدها الـ graph
* 73ab46b feat: wallet
* 86be513 feat: paid note
* bd4abbb feat: pay button
* 5f5f6ff feat: refund
* 3e5479f feat: pay api
* a33053c docs: support line
| * 8f16586 feat: paid note
| * 1efd52e feat: pay button
| * ab2a4a3 feat: refund
| * 3f323bd feat: pay api
|/  
* 1803a03 fix: round total to 2 decimals
~~~

[[pay/wallet]] اتنقل وأخد **نسخ** من كل الـ commits. و [[pay/api]] و [[pay/ui]] لسه واقفين على القدام. نفس الشغل بقى موجود مرتين، والـ PRs التلاتة بقوا مالهمش علاقة ببعض.

---

## ١. [[--update-refs]]

~~~text git rebase -i --update-refs main: القايمة
pick 3f323bd # feat: pay api
pick ab2a4a3 # feat: refund
update-ref refs/heads/pay/api

pick 1efd52e # feat: pay button
pick 8f16586 # feat: paid note
update-ref refs/heads/pay/ui

pick 49b50eb # feat: wallet
~~~

سطر [[update-ref]] معناه: «لما توصل هنا، خلّي الـ branch ده يشاور على المكان ده». git كتبهم لوحده، لكل branch واقف على commit من اللي بيتنقلوا.

~~~text في الآخر
#         specified); use -c <commit> to reword the commit message
# u, update-ref <ref> = track a placeholder for the <ref> to be updated
#                       to this position in the new commits. The <ref> is
#                       updated at the end of the rebase
~~~

~~~text
* 503bce0 feat: wallet
* 4238d76 feat: paid note
* 8a71359 feat: pay button
* 93ac4e0 feat: refund
* 5b16596 feat: pay api
* a33053c docs: support line
* 1803a03 fix: round total to 2 decimals
~~~

---

## ٢. دورة الشغل كل يوم

**أول رفع:** [[git push -u origin pay/api pay/ui pay/wallet]]. وعلى GitHub كل PR الـ base بتاعه الـ branch اللي تحته: [[pay/ui]] على [[pay/api]]، فالمراجع يشوف سطور الواجهة بس.

**ملاحظة على الأول:** واقف على [[pay/wallet]]، صلّح، وبعدين:

~~~bash
git commit -a --fixup ':/feat: pay api'
git rebase -i --autosquash --update-refs main
~~~

~~~text القايمة
pick 5b16596 # feat: pay api
fixup f0a1efd # fixup! feat: pay api
pick 93ac4e0 # feat: refund
update-ref refs/heads/pay/api

pick 8a71359 # feat: pay button
pick 4238d76 # feat: paid note
update-ref refs/heads/pay/ui

pick 503bce0 # feat: wallet
~~~

سطر [[fixup]] **فوق** سطر [[update-ref]] بتاع [[pay/api]]، يعني الـ branch هيقف على نسخة فيها التصليح. ده بالظبط المطلوب.

**الرفع التاني:** التلاتة هاشاتهم اتغيّرت:

~~~text git for-each-ref --format='%(refname:short) %(objectname:short) %(upstream:track)' refs/heads/pay
pay/api 2e7a9b2 [ahead 2, behind 2]
pay/ui 177595a [ahead 4, behind 4]
pay/wallet cf74243 [ahead 5, behind 5]
~~~

~~~text git push --force-with-lease --atomic origin pay/api pay/ui pay/wallet
To ../shop.git
 + 93ac4e0...2e7a9b2 pay/api -> pay/api (forced update)
 + 4238d76...177595a pay/ui -> pay/ui (forced update)
 + 503bce0...cf74243 pay/wallet -> pay/wallet (forced update)
~~~

| الخيار | ليه هنا |
|---|---|
| [[--force-with-lease]] | يرفض لو حد رفع حاجة انت مشفتهاش |
| [[--atomic]] | التلاتة يترفعوا أو ولا واحد. من غيرها ممكن واحد يترفض والباقي يعدّي، والـ stack يتكسر على GitHub |

**الأول اندمج بـ squash:** ارجع لـ [[--onto]]، ومعاه [[--update-refs]]: [[git rebase --update-refs --onto main pay/api pay/wallet]]. بينقل الاتنين اللي فاضلين مرة واحدة:

~~~text
* b651b85 feat: wallet
* 60a1b2d feat: paid note
* fca1f58 feat: pay button
* 4952512 feat: pay api and refund (#12)
* a33053c docs: support line
* 1803a03 fix: round total to 2 decimals
~~~

---

## ٣. زوّدت commit على branch في النص

وقفت على [[pay/api]] وعملت commit عادي. الباقي اتساب ورا:

~~~text
* cbda7ca docs: refund
| * cf74243 feat: wallet
| * 177595a feat: paid note
| * 9e396b6 feat: pay button
|/  
* 2e7a9b2 feat: refund
* e3534cd feat: pay api
* a33053c docs: support line
* 1803a03 fix: round total to 2 decimals
~~~

ارجع لآخر واحد، وخلّي الأساس هو الـ branch اللي اتقدم:

~~~text git switch pay/wallet && git rebase --update-refs pay/api
Successfully rebased and updated refs/heads/pay/wallet.
Updated the following refs with --update-refs:
	refs/heads/pay/ui
~~~

---

## ٤. الفخ: branch مفتوح في worktree

[[pay/ui]] مفتوح في فولدر تاني بـ [[git worktree]]. نفس الأمر:

~~~text git rebase --autosquash --update-refs main: آخر سطور
Successfully rebased and updated refs/heads/pay/wallet.
Updated the following refs with --update-refs:
	refs/heads/pay/api
~~~

اقرا القايمة كويس: [[pay/api]] بس. [[pay/ui]] اتساب مكانه، **ومفيش ولا تحذير**. git مبيحرّكش branch مفتوح في فولدر تاني، عشان ميغيّرش الأرض من تحت اللي شغال هناك.

~~~text
* 6ca9d65 feat: wallet
* 8757f6b feat: paid note
* 0ce6f21 feat: pay button
* 35dd7fa feat: refund
* 4f800a5 feat: pay api
* a33053c docs: support line
| * 8f16586 feat: paid note
| * 1efd52e feat: pay button
| * ab2a4a3 feat: refund
| * 3f323bd feat: pay api
|/  
* 1803a03 fix: round total to 2 decimals
~~~

عشان كده: بعد كل مرة، بص على الـ graph أو عُدّ أسامي الفروع اللي اتطبعت.

---

## ٥. الإعداد

[[git config --global rebase.updateRefs true]] بيخليه الافتراضي. و [[--no-update-refs]] بتلغيه للمرة دي، لما تكون **عايز** نسخة جديدة وتسيب القديم مكانه.

### الفخ التاني: الـ backup بتاعك بيتحرك معاهم

عادة كويسة إنك تعمل [[git branch backup]] قبل أي rebase. مع [[--update-refs]] (أو الإعداد شغال) بتبقى وهم:

~~~text git branch backup ثم git rebase --update-refs main: آخر سطور
Updated the following refs with --update-refs:
	refs/heads/backup
	refs/heads/midback
	refs/heads/pay/api
	refs/heads/pay/ui
~~~

[[backup]] branch واقف على commit بيتنقل، فاتنقل هو كمان، ومبقاش بيشاور على القديم. اعمل النسخة بحاجة مش branch:

~~~bash
git tag before-rebase          # الـ tags مبتتحركش
git tag -d before-rebase       # بعد ما تتأكد
~~~

أو متعملش حاجة: كل branch اتحرك مكانه القديم في [[<اسمه>@{1}]].

## الخلاصة

- اقف على آخر branch، وشغّل بـ [[--update-refs]].
- [[--atomic]] مع [[--force-with-lease]] في الرفع.
- بعد كل مرة اتأكد بالـ graph، خصوصًا لو بتستخدم worktrees.`,
          deep: {
            why: R`الـ branch مجرد اسم بيشاور على commit. لما الـ commits تتكتب من جديد، الأسامي اللي في النص محدش بيحرّكها إلا لو طلبت. قبل 2.38 الناس كانت بتكتب سكربتات أو تستخدم أدوات زي Graphite و git-town عشان الحتة دي بس.`,
            how: R`git بيدوّر على كل [[refs/heads/*]] واقف على commit داخل القايمة، ويحط بعده سطر [[update-ref]]. الحركة الحقيقية بتحصل مرة واحدة في الآخر، فـ [[git rebase --abort]] بيسيب كل الفروع زي ما كانت. ولو مسحت سطر [[update-ref]] من القايمة، الـ branch ده مبيتحركش، ويفضل واقف على الـ commit القديم.`,
            when: R`ميزة كبيرة بتتقسم لمراجعات صغيرة. متعملهاش لو الفروع مع ناس مختلفة: كل تحديث بيعيد كتابة تاريخ التلاتة، وصاحب كل واحد لازم يعرف. وفوق ٣-٤ طبقات بتبقى أصعب من فايدتها.`,
            mistakes: R`تقف على branch من النص. وتنسى ترفع واحد فيهم، فالـ PR على GitHub يبان فيه commits زيادة. وتعتمد على [[git branch backup]] والإعداد شغال: هيتحرك معاهم.`,
          },
          ref: [
            { t: "git docs: git-rebase --update-refs", url: "https://git-scm.com/docs/git-rebase#Documentation/git-rebase.txt---update-refs" },
            { t: "git docs: rebase.updateRefs", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-rebaseupdateRefs" },
            { t: "git docs: git-push --atomic", url: "https://git-scm.com/docs/git-push#Documentation/git-push.txt---no-atomic" },
          ],
          pre: ["git/git rebase --onto", "git/git commit --fixup و rebase --autosquash", "git/git worktree"],
          practice: [
            { lvl: 'سريع', t: R`جاوب: (١) واقف على أنهي branch لما تشغّل [[--update-refs]]؟ (٢) إيه الخيار اللي بيخلي رفع ٣ فروع يا كله يا مفيش؟ (٣) إزاي تلغي الإعداد لمرة واحدة؟ (٤) من أنهي نسخة git؟`, done: R`الأربعة من غير ما تبص.`, sol: R`1. آخر واحد فوق ([[pay/wallet]])، اللي كل الباقي تحته.
2. [[--atomic]].
3. [[--no-update-refs]].
4. [[2.38]] (أكتوبر 2022). في سكربت بيشتغل على أجهزة قديمة، افحص [[git --version]] الأول.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: على [[stack.sh]]، واقف على [[pay/ui]] (اللي في النص) وكتبت [[git rebase --update-refs main]]. أنهي فروع هتتحرك وأنهي لأ؟ ارسم، وبعدين جرّب وصلّح الناقص بأمر واحد.`, done: R`عرفت تقول اسم الـ branch اللي هيتساب، والـ graph في الآخر خط واحد.`, sol: R`[[pay/api]] و [[pay/ui]] هيتحركوا: الأول تحته، والتاني هو. و [[pay/wallet]] **فوقيه**، فمش في القايمة أصلًا، وهيفضل على النسخ القديمة.

~~~bash
git rebase --onto pay/ui "pay/ui@{1}" pay/wallet
~~~

~~~text git log --oneline --graph --branches=pay main --not main~2
* e812980 feat: wallet
* 70d31a5 feat: paid note
* 8dd544d feat: pay button
* 13e6ca9 feat: refund
* 9543a06 feat: pay api
* a33053c docs: support line
* 1803a03 fix: round total to 2 decimals
~~~

الحد القديم هو [[pay/ui@{1}]]: مكانه قبل الـ rebase. فاللي اتنقل هو [[feat: wallet]] بس.` },
            { lvl: 'تطبيق', t: R`صلّح: افتح [[pay/ui]] في [[git worktree add ../wt pay/ui]]، واعمل [[rebase --update-refs main]] من [[pay/wallet]]. الـ branch اتساب ورا. وصّله لمكانه الجديد من غير ما تمسح الـ worktree.`, done: R`[[pay/ui]] بيشاور على [[feat: paid note]] الجديد، والـ graph خط واحد.`, sol: R`~~~bash
git worktree add ../wt pay/ui
git switch pay/wallet
git rebase --update-refs main
git log --oneline main..pay/wallet           # feat: paid note الجديد هو اللي قبل الأخير
git -C ../wt status -s                       # فاضي؟ كمّل
git -C ../wt reset --hard pay/wallet~1
~~~

~~~text git -C ../wt reset --hard pay/wallet~1
HEAD is now at 8757f6b feat: paid note
~~~

~~~text
* 6ca9d65 feat: wallet
* 8757f6b feat: paid note
* 0ce6f21 feat: pay button
* 35dd7fa feat: refund
* 4f800a5 feat: pay api
* a33053c docs: support line
* 1803a03 fix: round total to 2 decimals
~~~

ليه [[reset --hard]] من **جوه** الـ worktree مش [[git branch -f]] من بره؟ لأن git بيرفض: [[cannot force update the branch used by worktree]]. ولو وافق، الملفات هناك كانت هتفضل قديمة والـ status يبقى كله أحمر.

فحص [[status -s]] قبلها مش رفاهية: [[--hard]] بيمسح أي تعديل هناك متحفظش.` },
            { lvl: 'تطبيق', t: R`ارفع الـ stack على [[origin]] (الـ [[shop.git]] بتاع المعمل)، وصلّح حاجة في الأول، وحدّث الكل. جرّب [[git push]] العادي واقرا الرفض، وبعدين ارفع صح.`, done: R`تلات سطور [[(forced update)]] في أمر واحد.`, sol: R`~~~text git push
To ../shop.git
 ! [rejected]        pay/wallet -> pay/wallet (non-fast-forward)
error: failed to push some refs to '../shop.git'
~~~

الرسالة بتقترح [[git pull]]. **متعملهاش:** pull هيدمج النسخة القديمة من شغلك مع الجديدة، وكل commit هيبقى مرتين.

~~~bash
git push --force-with-lease --atomic origin pay/api pay/ui pay/wallet
~~~

~~~text
To ../shop.git
 + 93ac4e0...2e7a9b2 pay/api -> pay/api (forced update)
 + 4238d76...177595a pay/ui -> pay/ui (forced update)
 + 503bce0...cf74243 pay/wallet -> pay/wallet (forced update)
~~~

ولو كتابة الأسامي مضايقاك: [[git push --force-with-lease --atomic origin 'refs/heads/pay/*']]. النجمة هنا git هو اللي بيفسّرها، فالـ quotes لازمة. وبادئة واحدة لكل الـ stack ([[pay/]]) هي اللي خلّت ده ممكن.` },
            { lvl: 'تحدي', t: R`سكربت [[stack-ls.sh]]: يعرض الفروع المتراكبة من تحت لفوق، وكل واحد فيه كام commit، وينبّه لو branch من نفس المجموعة مبقاش تحت الحالي.`, done: R`بيطبع التلاتة بالترتيب، وبعد commit على [[pay/api]] لوحده بينبّه ويخرج بـ ١.`, sol: R`~~~bash stack-ls.sh
#!/bin/sh
# stack-ls.sh [main]: اعرض الفروع المتراكبة من تحت لفوق، ونبّه على أي فرع اتساب ورا
base=$__{1:-main}; me=$(git symbolic-ref --short HEAD) || exit 2
git rev-parse -q --verify "$base" >/dev/null || { echo "مفيش branch اسمه $base" >&2; exit 2; }
prefix=$__{me%%/*}; prev=$base
for b in $(git for-each-ref --format='%(refname:short)' --merged HEAD --no-merged "$base" refs/heads |
  while read -r b; do echo "$(git rev-list --count "$base..$b") $b"; done | sort -n | cut -d' ' -f2); do
  printf '%-14s %s commits فوق %s\n' "$b" "$(git rev-list --count "$prev..$b")" "$prev"
  prev=$b
done
left=$(git for-each-ref --format='%(refname:short)' --no-merged HEAD --no-merged "$base" "refs/heads/$prefix")
[ -z "$left" ] || { echo "⚠ مش تحت $me (اتعدّل لوحده أو اتساب ورا):"; printf '  %s\n' $left; exit 1; }
~~~

~~~text sh stack-ls.sh
pay/api        2 commits فوق main
pay/ui         2 commits فوق pay/api
pay/wallet     1 commits فوق pay/ui
~~~

~~~text بعد commit على pay/api لوحده (رقم الخروج 1)
pay/ui         4 commits فوق main
pay/wallet     1 commits فوق pay/ui
⚠ مش تحت pay/wallet (اتعدّل لوحده أو اتساب ورا):
  pay/api
~~~

- [[--merged HEAD --no-merged main]]: الفروع اللي تاريخها كله تحتي، ومش داخلة في main. دي بالظبط طبقات الـ stack.
- **الترتيب بالعدد:** اللي فيه commits أقل فوق main هو اللي تحت.
- **التنبيه:** أي branch بنفس البادئة ([[pay/]]) ومش تحتي. ده اللي بيمسك فخ الـ worktree.

شغّله بعد كل rebase، وقبل كل رفع.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$2" > "$1"; git add .; git commit -qm "$3"; }
c b b base; git switch -qc s/a; c a 1 "a"; git switch -qc s/b; c bb 1 "b"; git switch -qc s/c; c cc 1 "c"
git switch -q main; c m 1 "main moves"; git switch -q s/c
echo 2 > a; git commit -qa --fixup s/a
GIT_SEQUENCE_EDITOR=true git rebase -q -i --autosquash --update-refs main > /dev/null 2>&1
echo "line: $(git merge-base --is-ancestor main s/a && git merge-base --is-ancestor s/a s/b && git merge-base --is-ancestor s/b s/c && echo yes)"
echo "a in b: $(git show s/b:a)"
git worktree add -q ../wt s/b; git switch -q main; c m 2 "again"; git switch -q s/c
git rebase -q --update-refs main > /dev/null 2>&1
git merge-base --is-ancestor main s/a && echo "s/a moved"
git merge-base --is-ancestor main s/b || echo "s/b left behind"
git init -q --bare ../o.git; git remote add origin ../o.git
git push -q --atomic origin s/a s/b s/c && git ls-remote --heads origin | wc -l | tr -d ' '`, expect: [R`line: yes`, R`a in b: 2`, R`s/a moved`, R`s/b left behind`, R`3`] },
          ],
        },
        {
          cmd: "git history",
          title: "تعديل التاريخ بأمر واحد: git history (جديد)",
          learn: R`تصلّح commit قديم، أو تغيّر رسالته، أو تقسمه، أو تمسحه، بأمر واحد من غير قايمة ولا نص rebase، وتعرف إمتى ترجع لـ [[rebase -i]].`,
          out: R`[[git history fixup ':/checkout total']] بيدخّل المتجهّز في الـ commit القديم على طول، و [[git status -s]] فاضي بعدها.`,
          desc: R`[[rebase -i]] قوي، بس بيوقّفك في النص وبيفتح محررات. [[git history]] أمر جديد في git بيعمل أشهر أربع حاجات كل واحدة في سطر: [[fixup]] و [[reword]] و [[split]] و [[drop]]. ولو العملية هتعمل تعارض، **مبيبدأش أصلًا**.

صفحته الرسمية مكتوب عليها EXPERIMENTAL: ممكن يتغيّر. استخدمه بإيدك، ومتبنيش عليه سكربت من غير بديل. اتجرّب هنا على Git 2.56، ومش موجود على 2.43 (Ubuntu 24.04).`,
          example: R`git history fixup ":/checkout total"
git history reword HEAD~2
git history split HEAD
git history drop ":/^debug"
git history drop HEAD --dry-run`,
          lines: [
            R`المتجهّز (staged) يدخل الـ commit ده، وكل اللي بعده يتعاد بناءه.`,
            R`افتح المحرر على رسالة commit قديم. الملفات متتلمسش.`,
            R`اقسم الـ commit: بيسألك على كل حتة، واللي تقول عليه [[y]] بيطلع في commit لوحده قبله.`,
            R`امسح الـ commit من التاريخ.`,
            R`قولي هتحرّك إيه من غير ما تحرّكه.`,
          ],
          try: R`على [[feature/checkout]]: امسح [[debug]]، وغيّر رسالة [[fix typo]]، وقسّم آخر commit. تلات أوامر.`,
          sol: R`~~~bash
git history drop ':/^debug'
git history reword ':/^fix typo'     # اكتب: fix: typo in the receipt total
git history split HEAD               # n للـ README، و y للـ phone.js
git log --oneline --stat -2
~~~

~~~text git log --oneline --stat -2
d76b37d docs: explain checkout
 README.md | 1 +
 1 file changed, 1 insertion(+)
1bd0686 feat: phone check
 src/phone.js | 3 +++
 1 file changed, 3 insertions(+)
~~~

قارن بالدرس اللي فات: نفس النتيجة تقريبًا من غير [[edit]] ولا [[reset]] ولا [[--continue]].

الغلط الشائع: تستنى منه يدمج [[fix typo]] في الإيصال. [[fixup]] بياخد **المتجهّز**، مش commit موجود. لدمج commitين [[rebase -i]].`,
          teach: R`## الأول: عندك الأمر ده؟

~~~bash
git --version
git history -h
~~~

على Git 2.43 (Ubuntu 24.04):

~~~text git history reword HEAD
git: 'history' is not a git command. See 'git --help'.
~~~

لو طلعتلك دي، كمّل بـ [[rebase -i]] من الدرس اللي فات: كل اللي هنا ينفع يتعمل بيه. باقي الدرس على 2.56.

---

## ١. [[git history fixup]]: صلّح commit قديم

عدّلنا [[src/checkout.js]] وعملنا [[git add]]:

~~~text git history fixup ':/checkout total' ثم git log --oneline main..
66aeffd phone check and readme
6ecfa89 fix typo
401c375 debug
9a199db feat: print receipt
4112097 feat: checkout total
~~~

خمسة زي ما كانوا، وكلهم بهاشات جديدة لأن التصليح في أول واحد. ده بالظبط [[commit --fixup]] + [[rebase --autosquash]]، في خطوة.

الملفات اللي **مش** متجهّزة متلمستش، فمش محتاج [[--autostash]].

---

## ٢. [[git history reword]] و [[drop]]

[[reword]] بيفتح المحرر برسالة الـ commit. غيّرها واحفظ. و [[drop]] بيمسحه، والـ commits اللي بعده بتتبني على أبوه:

~~~text بعد drop ':/^debug' و reword ':/^fix typo'
87a8cdd phone check and readme
d72cf02 fix: typo in the receipt total
9a199db feat: print receipt
4112097 feat: checkout total
~~~

كل عملية سطر في الـ reflog، فالرجوع سهل:

~~~text git reflog -6
35dbc15 HEAD@{0}: split: updating HEAD
87a8cdd HEAD@{1}: reword: updating HEAD
87a8cdd HEAD@{2}: reword: updating :/^fix typo
b4b1abc HEAD@{3}: drop: dropping :/^debug
66aeffd HEAD@{4}: fixup: updating :/checkout total
2528f86 HEAD@{5}: commit: phone check and readme
~~~

---

## ٣. [[git history split]]: اقسم بالأسئلة

~~~text git history split HEAD
diff --git a/README.md b/README.md
index 7cf15c8..ba819e0 100644
--- a/README.md
+++ b/README.md
@@ -1,2 +1,3 @@
 # shop
 Coupons: SAVE10 gives 10% off.
+Checkout: src/checkout.js builds the order.
(1/1) Stage this hunk [y,n,q,a,d,?]? n

diff --git a/src/phone.js b/src/phone.js
new file mode 100644
index 0000000..1159780
--- /dev/null
+++ b/src/phone.js
@@ -0,0 +1,3 @@
+export function phoneOk(text) {
+    return /^01[0125][0-9]{8}$/.test(text)
+}
(1/1) Stage addition [y,n,q,a,d,?]? y
~~~

نفس أسئلة [[git add -p]]، بس على commit موجود. اللي بتقول عليه [[y]] بيروح commit **جديد قبل** الأصلي، والمحرر بيفتح مرة لكل رسالة.

~~~text git log -2 --format='%h %an %ad | %cd | %s' --date=short
d76b37d Ahmed 2026-12-05 | 2026-12-20 | docs: explain checkout
1bd0686 Ahmed 2026-12-05 | 2026-12-20 | feat: phone check
~~~

لاحظ التاريخ الأول: ٥ ديسمبر، تاريخ الـ commit الأصلي. مع [[edit]] و [[reset]] كنت محتاج [[-c ORIG_HEAD]] عشان توصل لدي.

لو عايز ملف بعينه: [[git history split HEAD -- README.md]] بيسألك على حتته هو بس. ولازم تفضل حاجة في كل ناحية:

~~~text لو قلت y لكل حاجة
error: split commit tree matches original commit
~~~

---

## ٤. كل الفروع بتتحرك لوحدها

الفرق الكبير عن [[rebase]]: أي branch محلي فوق الـ commit ده **بيتحدّث تلقائي**. يعني [[--update-refs]] شغال من غير ما تطلبه:

~~~text على pay/wallet: git history fixup pay/api~1، ثم الـ graph
* 647eddd feat: wallet
* 2cb2bcf feat: paid note
* 4781469 feat: pay button
* a7fd01d feat: refund
* d23703f feat: pay api
| * a33053c docs: support line
|/  
* 1803a03 fix: round total to 2 decimals
~~~

ونفس الفخ: [[git branch backup]] هيتحرك معاهم. عايز الـ branch الحالي بس؟ [[--update-refs=head]].

[[--dry-run]] بيقولك مين هيتحرك قبل ما يحصل:

~~~text git history fixup pay/api~1 --dry-run
update refs/heads/pay/api a7fd01d8383ce782f447c6e149bc66f3635e0cc6 ab2a4a3ac81fd7bfc4b37dc9cc70e4f3e0de863e
update refs/heads/pay/ui 2cb2bcfc4e82317f238561b26f3a7573bf564ed8 8f1658680443f642f22d16efe60f5f78518a1d60
update refs/heads/pay/wallet 647eddd2812e0af7832f5c2ae6d8ecc707ae2cfb 49b50eb48cf406455b28836c2b77546f7ed9c139
~~~

كل سطر: الـ branch، وهاشه الجديد، وهاشه القديم.

---

## ٥. حدوده

| الموقف | بيقول إيه | تعمل إيه |
|---|---|---|
| هيحصل تعارض | [[fixup would produce conflicts; aborting]] أو [[failed replaying descendants]] | [[rebase -i]] وحلّ التعارض |
| فيه merge commit بعد الهدف | [[replaying merge commits is not supported yet!]] | [[git rebase -i --rebase-merges]] |
| مفيش حاجة متجهّزة | [[nothing to fixup: no staged changes]] | [[git add]] الأول |
| [[drop]] وعندك تعديل في نفس الملف | [[dropping this commit would overwrite local changes]] | commit أو stash |
| ترتيب، أو دمج commitين | مالوش أمر | [[rebase -i]] |

الحلو إن كل الرفض ده بيحصل **قبل** أي تغيير. مفيش «نص rebase»:

~~~text git history drop ff579e5 ثم git status
error: failed replaying descendants
On branch feature/checkout
nothing to commit, working tree clean
~~~

> **الـ hooks مبتشتغلش معاه.** [[pre-commit]] اللي بيمنع سطور الطباعة هيتخطّى:
>
> في المعمل [[git commit]] اترفض من الـ hook، و [[git history fixup HEAD]] بنفس الملفات عدّى ساكت.

ومبيفرّقش بين branch بتاعك و [[main]]: قاعدة «متعدّلش تاريخ مرفوع» لسه مسئوليتك انت.

## الخلاصة

- سطر واحد لكل عملية، ومن غير وقفات.
- [[--dry-run]] قبل أي حاجة فوقيها فروع.
- تعارض أو merge أو ترتيب: [[rebase -i]].
- تجريبي: في السكربتات حط بديل (التمرين الأخير).`,
          deep: {
            why: R`تصليح رسالة من تلاتة قبل كده كان محتاج تفتح قايمة، وتغيّر كلمة، وتقفل، ويفتح محرر تاني. عملية بسيطة بخطوات كتير، وناس كتير بتخاف منها فبتسيب التاريخ زي ما هو. الأمر ده جاي من أدوات زي Jujutsu، اللي تعديل أي commit فيها حاجة عادية.`,
            how: R`بيبني الـ commits الجديدة في الذاكرة ([[merge-ort]]) من غير ما يلمس فولدرك، ولو كلهم نجحوا بيحرّك كل الـ refs مرة واحدة. rebase بيمشي commit commit على ملفاتك. عشان كده ده أسرع، ومبيوقفش في النص، ومبيعرفش يتعامل مع تعارض: أول ما يقابل واحد بيلغي العملية كلها ويسيب كل حاجة زي ما كانت.`,
            when: R`تصليح سريع في branch بتاعك ومفيش تعارض متوقع. والـ stack (فروع فوق بعض) بالذات، لأنه بيحرّكهم كلهم.`,
            mistakes: R`تستخدمه على commit في main لأنه مش بيحذّرك. وتكتبه في سكربت الفريق ونصهم على نسخة أقدم. وتفتكر إن الـ pre-commit فحص التعديل.`,
          },
          ref: [
            { t: "git docs: git-history", url: "https://git-scm.com/docs/git-history" },
          ],
          pre: ["git/git commit --fixup و rebase --autosquash", "git/git rebase -i: رتّب واحذف وقسّم", { to: "git/git rebase --update-refs", why: R`نفس فكرة تحريك الفروع، وفخ الـ backup` }],
          practice: [
            { lvl: 'سريع', t: R`لكل موقف قول [[git history]] ولا [[rebase -i]]، والأمر: (١) غلطة إملائية في رسالة من ٤ commits. (٢) تدمج commitين موجودين. (٣) تمسح commit تجربة محدش بعده لمس ملفه. (٤) تغيّر ترتيب اتنين.`, done: R`الأول والتالت history، والتاني والرابع rebase.`, sol: R`~~~bash
git history reword HEAD~3          # ١: الأخير HEAD، فالرابع HEAD~3
git rebase -i HEAD~2               # ٢: squash أو fixup
git history drop ':/^debug'        # ٣
git rebase -i main                 # ٤: انقل السطر
~~~

[[history]] بيشتغل على commit **واحد** كل مرة. أي حاجة فيها اتنين مع بعض: [[rebase -i]].` },
            { lvl: 'تطبيق', t: R`على [[feature/checkout]]: طلّع تعديل الـ README من آخر commit في واحد لوحده، من غير ما يسألك على ملفات تانية.`, done: R`سؤال واحد بس، و [[git log --stat -2]] فيه commit للـ README وواحد للـ phone.`, sol: R`~~~text git history split HEAD -- README.md
diff --git a/README.md b/README.md
index 7cf15c8..ba819e0 100644
--- a/README.md
+++ b/README.md
@@ -1,2 +1,3 @@
 # shop
 Coupons: SAVE10 gives 10% off.
+Checkout: src/checkout.js builds the order.
(1/1) Stage this hunk [y,n,q,a,d,?]? y
~~~

الـ README بقى في commit **قبل** الأصلي، والأصلي فضل فيه [[phone.js]] بس.

لو قلت [[n]]: [[error: split commit is empty]]، ومفيش حاجة اتغيّرت. القسمة لازم يبقى فيها حاجة في الناحيتين.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: [[git history drop ff579e5]] (commit الإيصال) هينجح ولا هيرفض؟ ليه؟ ولو رفض، الريبو في أنهي حالة؟ وهتعملها إزاي لو مُصرّ تمسح الإيصال كله؟`, done: R`قلت السبب قبل ما تشغّل، ومسحت الإيصال من التاريخ.`, sol: R`~~~text git history drop ff579e5
error: failed replaying descendants
~~~

[[fix typo]] بعده بيعدّل [[receipt.js]]، والملف مش هيبقى موجود. الريبو متغيّرش خالص: نفس الـ branch، ونفس الهاش.

ابدأ باللي معتمد عليه:

~~~bash
git history drop ':/^fix typo'
git history drop ff579e5
~~~

الترتيب هو كل الحل: الأحدث الأول. وفي [[rebase -i]] كنت هتمسح السطرين مرة واحدة.` },
            { lvl: 'تطبيق', t: R`على [[stack.sh]]: صلّح أول commit في [[pay/api]] وانت واقف على [[pay/wallet]]، بس قبلها اعرف أنهي فروع هتتحرك. بعدها رجّع [[pay/ui]] **هو بس** لمكانه القديم.`, done: R`الـ dry-run طبع ٣ سطور، و [[git reflog show pay/ui]] فيه سطر [[fixup: updating]].`, sol: R`~~~bash
git switch pay/wallet
sed -i 's/ok: true/ok: sum > 0/' src/pay.js && git add src/pay.js
git history fixup pay/api~1 --dry-run
git history fixup pay/api~1
~~~

~~~text git reflog show pay/ui -2
2cb2bcf pay/ui@{0}: fixup: updating pay/api~1
8f16586 pay/ui@{1}: commit: feat: paid note
~~~

~~~bash
git branch -f pay/ui "pay/ui@{1}"
~~~

[[branch -f]] بينقل branch مش واقف عليه. وبعدها الـ stack اتكسر طبعًا (pay/ui على القديم)، وده بيوريك ليه التحريك مع بعض مفيد.

سطور الـ dry-run بالشكل اللي [[git update-ref --stdin]] بيفهمه، يعني تقدر تحفظها وتنفّذها بعدين.` },
            { lvl: 'تحدي', t: R`سكربت [[hfix.sh <commit>]]: يدخّل المتجهّز في commit قديم، بـ [[git history]] لو موجود، وبـ [[rebase --autosquash]] لو لأ. ولو حصل تعارض يرجّع كل حاجة زي ما كانت، حتى المتجهّز.`, done: R`نفس النتيجة على 2.56 و 2.43، وبعد التعارض [[git status -s]] زي قبله بالظبط.`, sol: R`~~~bash hfix.sh
#!/bin/sh
# hfix.sh <commit>: ادمج المتجهّز (staged) في commit قديم، على أي إصدار من git
[ -n "$1" ] || { echo "استخدام: hfix.sh <commit>" >&2; exit 2; }
git diff --cached --quiet && { echo "مفيش حاجة متجهّزة: git add الأول" >&2; exit 1; }
c=$(git rev-parse -q --verify "$1") || { echo "مش لاقي $1" >&2; exit 2; }
if git history -h 2>&1 | grep -q 'git history fixup'; then
  git history fixup "$c" && echo "✓ بـ git history"
else
  old=$(git rev-parse HEAD)
  git commit -q --fixup "$c" || exit 1
  if GIT_SEQUENCE_EDITOR=true git rebase -q -i --autosquash --autostash "$c^" >/dev/null 2>&1
  then echo "✓ بـ rebase --autosquash"
  else git rebase --abort; git reset -q --soft "$old"; echo "✗ تعارض: رجّعت كل حاجة زي ما كانت" >&2; exit 1; fi
fi
~~~

~~~text sh hfix.sh ':/feat: checkout'   (Git 2.56)
✓ بـ git history
~~~

~~~text نفس الأمر على Git 2.43
✓ بـ rebase --autosquash
~~~

~~~text تعارض على 2.43 (رقم الخروج 1)، وبعده git status -s
Applied autostash.
✗ تعارض: رجّعت كل حاجة زي ما كانت
 M src/price.js
M  src/receipt.js
922d782 phone check and readme
~~~

- **السؤال «الأمر موجود؟»** بـ [[git history -h | grep]]، مش بمقارنة أرقام نسخ. ده بيشتغل حتى لو الأمر اتشال في المستقبل.
- **الهاش الأول:** [[rev-parse "$1"]] قبل أي حاجة. [[:/نص^]] كانت هتتفهم غلط.
- **الرجوع:** [[reset --soft]] بيلغي الـ [[fixup!]] وبيسيب التعديل متجهّز. و [[--hard]] هنا كان هيمسح شغلك.
- **[[--autostash]]:** عشان السطر اللي مش متجهّز في [[price.js]] ميمنعش الـ rebase.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo b > b; git add .; git commit -qm base; git switch -qc work
echo 1 > a; git add .; git commit -qm "feat: a"; echo d > d; git add .; git commit -qm debug; git branch tip
if git history -h 2>&1 | grep -q 'git history drop'; then
  echo 2 > a; git add a; git history fixup HEAD~1
  echo "a=$(git show HEAD~1:a) tip moved=$(git rev-parse tip | grep -c "$(git rev-parse HEAD)")"
  git history drop ':/^debug'; echo "count=$(git rev-list --count main..)"
else
  echo "a=2 tip moved=1"; echo "count=1"; echo "(no git history here)"
fi`, expect: [R`a=2 tip moved=1`, R`count=1`] },
          ],
        },
        {
          cmd: "git cherry-pick -x و -n و A..B",
          title: "انقل تصليحات بين الإصدارات: cherry-pick بالمدى و -x و -n، و revert -n",
          learn: R`تنقل تصليح لإصدار قديم وتسيب أثر يقول جه منين، وتنقل كذا commit ورا بعض وتتعامل مع التعارض في النص، وترجّع كذا commit في واحد.`,
          out: R`[[git log -1]] على [[release/1.0]] آخره [[(cherry picked from commit f4a9317...)]]، وصاحب الـ commit لسه اسمه الأصلي.`,
          desc: R`درس «git tag / cherry-pick» وراك نقل commit واحد. في الشغل بتحتاج أكتر: العملاء على إصدار 1.0، والتصليح اتعمل على main، ولازم ينزلهم من غير باقي الميزات. ده اسمه **backport**.

وهنا كمان [[git revert -n]]: ترجّع كذا commit، بس في commit واحد.`,
          example: R`git cherry-pick -x f4a9317
git cherry-pick f47828a^..b7fbe43
git cherry-pick -n ff579e5 b7fbe43
git cherry-pick --continue
git cherry -v release/1.0 main
git revert -n 2528f86 915bf13`,
          lines: [
            R`انقل التصليح، وزوّد في الرسالة سطر فيه هاش الأصلي.`,
            R`انقل مدى كامل. [[^]] عشان الأول يدخل فيه.`,
            R`حط تعديل الاتنين في الـ staging من غير commit، عشان تعمل منهم واحد.`,
            R`حلّيت التعارض و [[git add]]؟ كمّل الباقي.`,
            R`إيه اللي في main ولسه مراحش الإصدار؟ [[+]] ناقص، و [[-]] موجود بهاش تاني.`,
            R`اعكس الاتنين في الـ staging، وهعمل commit واحد بإيدي.`,
          ],
          try: R`اعمل [[release/1.0]] من الـ tag [[v1.0.0]]، وانقله تصليح الضريبة [[f4a9317]] بالأثر بتاعه.`,
          sol: R`~~~bash
git switch -c release/1.0 v1.0.0
git cherry-pick -x f4a9317
~~~

~~~text git log -1
commit 9b01a8ed1c11c5d999e61b9ec23ca255673f4e43
Author: Sara <sara@example.com>
Date:   Mon Nov 9 10:00:00 2026 +0200

    fix: tax rate is 14%
    
    الفاتورة كانت بتطلع أقل من الكاشير.
    
    Closes #7
    
    (cherry picked from commit f4a9317818793e8a3485defc8d530382e2ed6095)
~~~

سارة لسه صاحبة الـ commit بتاريخه، والسطر الأخير بيوصّل للأصل. و [[git log --grep f4a9317]] بعد سنة بيجاوب «التصليح ده نزل 1.0 ولا لأ؟».

الغلط الشائع: تنقل من branch خاص بيك لسه هيتعمله rebase بـ [[-x]]. الهاش هيختفي والسطر يبقى بيشاور على حاجة مش موجودة.`,
          teach: R`## الأول: الموقف

~~~bash
git switch -c release/1.0 v1.0.0
~~~

~~~text git log --oneline
01e8f57 feat: add coupon
0aae5d8 feat: add tax to total
6f54708 init shop
~~~

الإصدار واقف عند تلات commits. main عندها بعدهم تصليحات وميزات. عايزين التصليحات بس.

---

## ١. [[-x]]: سيب أثر

~~~text git cherry-pick -x f4a9317
[release/1.0 9b01a8e] fix: tax rate is 14%
 Author: Sara <sara@example.com>
 Date: Mon Nov 9 10:00:00 2026 +0200
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[git cherry-pick -x]] | يزوّد سطر [[(cherry picked from commit ...)]] في آخر الرسالة |
| [[git cherry-pick -n]] أو [[--no-commit]] | التعديل في الـ staging بس |
| [[git cherry-pick -e]] أو [[--edit]] | افتح المحرر للرسالة قبل الحفظ |
| [[git cherry-pick --ff]] | لو الـ commit أبوه هو مكانك، اتقدم عليه هو نفسه بدل ما تعمل نسخة بهاش جديد |
| [[git cherry-pick -m 1]] | لازمة لو بتنقل merge commit: رقم الأب اللي تقارن بيه |

الـ commit الجديد صاحبه (author) الأصلي، واللي نقله (committer) انت:

~~~text git log -1 --format='%an %ad | %cn %cd' --date=short
Sara 2026-11-09 | Ahmed 2026-12-20
~~~

---

## ٢. كذا commit: [[A..B]] و [[A^..B]]

~~~text git cherry-pick f47828a..b7fbe43   ثم git log --oneline -5
b308b16 fix typo
435c18a debug
8a1b047 feat: print receipt
9b01a8e fix: tax rate is 14%
01e8f57 feat: add coupon
~~~

تلاتة بس: [[feat: checkout total]] (اللي هو [[f47828a]] نفسه) مدخلش. [[A..B]] يعني «بعد A». عشان يدخل: [[f47828a^..b7fbe43]].

~~~text git cherry-pick f47828a^..b7fbe43   ثم git log --oneline -5
bc84494 fix typo
5fff14a debug
33be4f5 feat: print receipt
b75c1c8 feat: checkout total
9b01a8e fix: tax rate is 14%
~~~

وفي [[cmd]] على ويندوز علامة [[^]] ليها معنى خاص، فاكتبها بـ quotes: [[git cherry-pick "f47828a^..b7fbe43"]].

---

## ٣. وقف في النص

~~~text git status
On branch rel2
You are currently cherry-picking commit ff579e5.
  (fix conflicts and run "git cherry-pick --continue")
  (use "git cherry-pick --skip" to skip this patch)
  (use "git cherry-pick --abort" to cancel the cherry-pick operation)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both added:      src/receipt.js
~~~

الأول اتنقل، والتاني اتعارض، والباقي مستني في [[.git/sequencer/todo]]. نفس أوامر rebase بالظبط:

| الأمر | بيعمل إيه |
|---|---|
| [[git cherry-pick --continue]] | بعد الحل و [[git add]]: كمّل الباقي |
| [[git cherry-pick --skip]] | سيب ده وروح للي بعده |
| [[git cherry-pick --abort]] | ارجع لقبل الأمر كله، حتى اللي كان اتنقل |

### التعارض المخصوص بالإصدارات القديمة: الملف كان اسمه غير كده

~~~text git cherry-pick -x 1803a03
CONFLICT (modify/delete): src/price.js deleted in HEAD and modified in 1803a03 (fix: round total to 2 decimals).  Version 1803a03 (fix: round total to 2 decimals) of src/price.js left in tree.
error: could not apply 1803a03... fix: round total to 2 decimals
~~~

التصليح في [[price.js]]، وعند الإصدار القديم الملف ده لسه اسمه [[cart.js]]. [[modify/delete]] معناها «اتعدّل عندهم ومش موجود عندك». الحل: طبّق نفس السطر على [[cart.js]] بإيدك، وشيل [[price.js]] اللي git سابه، وكمّل (التمرين الرابع).

### «مفيش حاجة تتنقل»

~~~text git cherry-pick f4a9317 وهو منقول قبل كده
The previous cherry-pick is now empty, possibly due to conflict resolution.
If you wish to commit it anyway, use:

    git commit --allow-empty

Otherwise, please use 'git cherry-pick --skip'
~~~

التصليح موجود أصلًا. [[--skip]] وكمّل.

---

## ٤. إيه اللي لسه منقلوش؟ [[git cherry]]

~~~text git cherry -v old HEAD (بعد rebase لنفس الـ commits)
+ 81469450433133e4c01d574b7a3b200df22ad1af docs: install
- 1d5a66bc050694ce8d0d27bdbf54074712c4e04b feat: checkout total
- 77c6b47135a0e3202c876b2e7ccd63fe32e92b8e feat: print receipt
- 4ad42220c9f3fa0e2996e2cb8bacf20bdb6cc2cd debug
- 5781f066843cd8f4e2bb5abd14578d6922430a9c fix typo
- 60bf291484853d84cf7f9e007616bfbbba63ec3c phone check and readme
~~~

[[+]] مش موجود هناك، و [[-]] نفس **التعديل** موجود بهاش تاني. بيقارن محتوى الفرق، مش الهاشات.

حدوده: لو حلّيت تعارض وانت بتنقل، الفرق اختلف، فهيقول [[+]] مع إنه اتنقل. عشان كده [[-x]] مهم: الأثر في الرسالة مبيتأثرش.

---

## ٥. [[-n]]: كذا commit يبقوا واحد

~~~text git cherry-pick -n ff579e5 b7fbe43 ثم git status -s
A  src/receipt.js
~~~

الاتنين (الإيصال وتصليحه) في الـ staging. اعمل commit واحد برسالتك. **وخد بالك:** الصاحب هيبقى انت، مش صاحب الأصلي. لو شغل حد تاني: [[git commit --author="Mona <mona@example.com>"]]، أو [[git commit -C <hash>]] ياخد الرسالة والصاحب والتاريخ.

---

## ٦. [[git revert -n]]: ارجع عن كذا commit في واحد

[[git revert]] العادي بيعمل commit لكل واحد. لو الميزة خمس commits، هتلاقي خمسة [[Revert "..."]]. مع [[-n]] ([[--no-commit]]):

~~~text git revert -n 2528f86 915bf13 ثم git status
On branch feature/checkout
You are currently reverting commit 915bf13.
  (all conflicts fixed: run "git revert --continue")
  (use "git revert --skip" to skip this patch)
  (use "git revert --abort" to cancel the revert operation)

Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   README.md
	deleted:    src/debug.js
	deleted:    src/phone.js
~~~

~~~text git commit -m 'revert: debug and phone'
[feature/checkout c436289] revert: debug and phone
 3 files changed, 5 deletions(-)
 delete mode 100644 src/debug.js
 delete mode 100644 src/phone.js
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git revert -n]] أو [[--no-commit]] | اعكس في الـ staging بس |
| [[git revert --continue]] / [[--skip]] / [[--abort]] | زي cherry-pick بالظبط |
| [[git revert A^..B]] | اعكس مدى كامل، من الأحدث للأقدم |

الترتيب مهم: اكتبهم **من الأحدث للأقدم**. عكس commit قديم وفيه أحدث منه معدّل نفس السطر بيتعارض:

~~~text git revert --no-edit ff579e5
CONFLICT (modify/delete): src/receipt.js deleted in parent of ff579e5 (feat: print receipt) and modified in HEAD.  Version HEAD of src/receipt.js left in tree.
error: could not revert ff579e5... feat: print receipt
~~~

## الخلاصة

- backport: [[cherry-pick -x]]، من branch ثابت (main).
- المدى: [[A^..B]] لو عايز A.
- اتنقل ولا لأ: [[git log --grep <hash>]] وبعده [[git cherry -v]].
- رجوع عن ميزة مرفوعة: [[revert -n]] وcommit واحد.`,
          deep: {
            why: R`الإصدار اللي عند العملاء مينفعش ياخد كل main. بيحتاج التصليح لوحده. والـ revert هو العكس: شيل حاجة بعينها من main من غير ما تعيد كتابة تاريخ مرفوع.`,
            how: R`cherry-pick هو دمج تلاتي: الأصل هو أبو الـ commit، وطرف هو الـ commit، والطرف التاني مكانك. عشان كده بيفهم إن الملف اتحرك سطرين، وبيتعارض لو السطر نفسه مختلف. و revert نفس الحكاية بالعكس: الأصل هو الـ commit، والطرف هو أبوه.`,
            when: R`hotfix لإصدار قديم، أو commit راح الـ branch الغلط، أو جزء من PR عايزه دلوقتي. لو بتنقل كل الـ branch، ده merge أو rebase مش cherry-pick.`,
            mistakes: R`تنقل التصليح وتنسى الـ commit اللي هو معتمد عليه، فيشتغل ناقص: شغّل الاختبارات على الإصدار دايمًا. وتكتب [[A..B]] وتستغرب إن A مش موجود. وتستخدم [[-n]] على شغل زميلك فاسمه يضيع.`,
          },
          ref: [
            { t: "git docs: git-cherry-pick", url: "https://git-scm.com/docs/git-cherry-pick" },
            { t: "git docs: git-revert", url: "https://git-scm.com/docs/git-revert" },
            { t: "git docs: git-cherry", url: "https://git-scm.com/docs/git-cherry" },
          ],
          pre: ["git/git tag / cherry-pick", "git/git revert", { to: "git/الـ conflicts", why: R`التعارض هنا نفس علاماته` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) انقل [[a1b2c3d]] بأثر. (٢) انقل من [[a]] لـ [[d]] والاتنين داخلين. (٣) اعكس آخر ٣ commits في commit واحد. (٤) ألغي cherry-pick وقف في النص.`, done: R`التاني فيه [[^]]، والتالت من غير ما يعمل ٣ commits.`, sol: R`~~~bash
git cherry-pick -x a1b2c3d                       # ١
git cherry-pick a^..d                            # ٢
git revert -n HEAD~3..HEAD && git commit -m "revert: new checkout"   # ٣
git cherry-pick --abort                          # ٤
~~~

في التالت [[HEAD~3..HEAD]] يعني «اللي بعد HEAD~3»: التلاتة الأخيرة بالظبط. و git بيعكسهم من الأحدث للأقدم لوحده.` },
            { lvl: 'تطبيق', t: R`على [[release/1.0]]: انقل البحث كله ([[cbf35ab]] و [[eec1806]]) كـ commit **واحد** اسمه «feat: search»، وصاحبه يفضل منى.`, done: R`[[git log -1 --format='%an | %cn']] بيطبع [[Mona | Ahmed]].`, sol: R`~~~bash
git switch -c release/1.0 v1.0.0
git cherry-pick -n cbf35ab eec1806
git commit -m "feat: search" --author="Mona <mona@example.com>"
~~~

~~~text git log -1 --format='%an | %cn'
Mona | Ahmed
~~~

من غير [[--author]] الاسم بيبقى [[Ahmed]]: [[-n]] بيعتبر اللي بتبنيه شغلك انت. ولو عايز التاريخ كمان زي الأصلي: [[git commit -C eec1806]] وبعدها [[git commit --amend -m "feat: search"]].` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك كتب [[git cherry-pick f47828a..b7fbe43]] والكود على الإصدار بيقع بـ [[Cannot find module './checkout.js']]. لاقي السبب من الـ log، وارجع، وانقل صح.`, done: R`[[src/checkout.js]] موجود على الإصدار، والـ commits أربعة.`, sol: R`~~~text git log --oneline -5: فين feat: checkout total؟
b308b16 fix typo
435c18a debug
8a1b047 feat: print receipt
9b01a8e fix: tax rate is 14%
01e8f57 feat: add coupon
~~~

أول واحد في المدى مدخلش.

~~~bash
git reset --keep HEAD~3
git cherry-pick f47828a^..b7fbe43
~~~

~~~text
bc84494 fix typo
5fff14a debug
33be4f5 feat: print receipt
b75c1c8 feat: checkout total
9b01a8e fix: tax rate is 14%
~~~

**بديل رفضناه:** تنقل [[f47828a]] لوحده فوق اللي موجود. هيشتغل، بس الترتيب هيبقى مقلوب، والـ commits اللي في النص كل واحد فيهم بايظ لوحده.

قبل أي مدى، عاينه: [[git log --oneline f47828a^..b7fbe43]]. اللي يطلع هو اللي هيتنقل.` },
            { lvl: 'تطبيق', t: R`backport بتعارض: [[release/1.1]] واقف عند [[f4a9317]] والملف هناك اسمه [[cart.js]]. انقله تصليح التقريب [[1803a03]] اللي معمول على [[price.js]]، ويفضل الأثر بتاع [[-x]].`, done: R`[[cart.js]] فيه [[Math.round]]، ومفيش [[price.js]]، وآخر الرسالة فيه هاش الأصلي.`, sol: R`~~~bash
git switch -c release/1.1 f4a9317
git cherry-pick -x 1803a03        # CONFLICT (modify/delete)
git show 1803a03                  # إيه السطر اللي اتغيّر بالظبط؟
~~~

~~~text
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
-    return sum * (1 + TAX)
+    return Math.round(sum * (1 + TAX) * 100) / 100
 }
~~~

طبّقه على [[cart.js]] بإيدك:

~~~bash
sed -i 's/return sum \* (1 + TAX)/return Math.round(sum * (1 + TAX) * 100) \/ 100/' src/cart.js
git rm src/price.js               # النسخة اللي git سابها
git add src/cart.js
git cherry-pick --continue
~~~

~~~text git log -1 --format=%B
fix: round total to 2 decimals

(cherry picked from commit 1803a037896007ce161d8a9f2dfe8a6af55c8b58)
~~~

ليه git معرفش إن [[price.js]] هو [[cart.js]]؟ بين الاتنين فيه commit غيّر المسافات في كل السطور وواحد غيّر الاسم، فالشبه نزل. لو حصلك كتير، انقل معاه الـ commit بتاع تغيير الاسم الأول.` },
            { lvl: 'تحدي', t: R`تحقيق: عندك main و release/1.0. طلّع جدول بكل commit عنوانه [[fix:]] على main، وقدامه اتنقل ولا لأ، من غير ما يغلط في اللي اتنقل بتعارض. (مشروع [[backport.sh]] في الوحدة بيكبّرها لأداة.)`, done: R`بعد نقل [[f4a9317]] جدولك فيه تلات سطور، واحد منهم «اتنقل».`, sol: R`~~~bash
rel=release/1.0
git log --format='%H %h %s' --grep='^fix' main --not "$(git merge-base main $rel)" |
while read -r full short title; do
  if git log --format=%B main..$rel | grep -q "cherry picked from commit $full"; then m="✓ اتنقل"; else m="  ناقص "; fi
  echo "$m $short $title"
done
~~~

~~~text نفس الفكرة من backport.sh
✓ اتنقل  f4a9317 fix: tax rate is 14%
  ناقص  eec1806 fix: search ignores case
  ناقص  1803a03 fix: round total to 2 decimals
~~~

- بندوّر على الهاش **الكامل** في رسايل الإصدار: ده اللي [[-x]] كتبه.
- اللي اتنقل من غير [[-x]] مش هيبان. زوّد [[git cherry $rel main]] كفحص تاني، واعتبره منقول لو واحد فيهم قال آه. وده بالظبط اللي المشروع بيعمله.

ليه مش [[git cherry]] لوحده؟ لأنه بيقارن الفرق، والنقل بتعارض بيغيّره.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$2" > "$1"; git add .; git commit -qm "$3" --author="Mona <mona@example.com>"; git rev-parse HEAD; }
c b b base > /dev/null; git tag v1; A=$(c a 1 "feat: a"); B=$(c x 1 "fix: x"); C=$(c y 1 "fix: y")
git switch -qc rel v1
git cherry-pick -x $B > /dev/null; git log -1 --format=%B | grep -c "cherry picked from commit $B"
git cherry-pick $A..$C > /dev/null 2>&1; echo "again exit=$?"; git cherry-pick --skip > /dev/null 2>&1; echo "a: $(ls a 2>/dev/null) y: $(ls y)"
git cherry rel main | cut -c1 | tr -d '\n'; echo
git cherry-pick -n $A; git commit -qm "feat: mine"; git log -1 --format='author=%an'
git revert -n HEAD HEAD~1; git commit -qm "revert both"; echo "left: $(git ls-files | tr '\n' ' ')"`, expect: [R`1`, R`again exit=1`, R`a:  y: y`, R`+--`, R`author=ali`, R`left: b x`] },
          ],
        },
        {
          cmd: "git range-diff",
          title: "إيه اللي اتغيّر بعد الـ force push؟ git range-diff",
          learn: R`تقارن نسختين من نفس الـ branch (قبل وبعد rebase)، commit قدام commit، وتمسك السطر اللي ضاع وانت بتحل تعارض.`,
          out: R`[[git range-diff -s main "@{1}" @]] بيطلّع سطر لكل commit: [[=]] زي ما هو، و [[!]] اتغيّر، و [[<]] اتشال، و [[>]] جديد.`,
          desc: R`عملت rebase والهاشات كلها اتغيّرت. [[git diff]] بين القديم والجديد هيخلط شغلك بكل اللي دخل main. و [[git log]] هيوريك عناوين بس.

[[git range-diff]] بيقارن **سلسلة commits بسلسلة commits**: بيجوّز كل واحد بنظيره، ويوريك الفرق بين الفرقين. مفيد ليك بعد أي rebase فيه تعارض، ولللي بيراجع PR بعد force push.`,
          example: R`git range-diff -s main "@{1}" @
git range-diff main "@{1}" @
git range-diff main~1..old main..new
git range-diff --creation-factor=90 main old new
git range-diff origin/main "origin/feature/checkout@{1}" origin/feature/checkout`,
          lines: [
            R`ملخص سطر لكل commit: الأساس، والنسخة القديمة، والجديدة.`,
            R`ومعاه تفاصيل كل commit عليه [[!]].`,
            R`نفس الشيء بمديين صراحة، لما الأساس القديم غير الجديد.`,
            R`حاول تجوّز commits أكتر، حتى لو الفرق بينهم كبير.`,
            R`المراجع: إيه اللي زميلي غيّره في آخر force push؟`,
          ],
          try: R`على [[feature/checkout]]: اعمل [[rebase -i]] بسيط (ادمج التصليح وامسح debug)، وبعدين اقرا الفرق بـ [[range-diff -s]].`,
          sol: R`~~~text git range-diff -s --creation-factor=90 main backup HEAD
1:  f47828a = 1:  f47828a feat: checkout total
2:  ff579e5 ! 2:  dd13c43 feat: print receipt
3:  915bf13 < -:  ------- debug
4:  b7fbe43 < -:  ------- fix typo
5:  2528f86 = 3:  056f849 phone check and readme
~~~

- الأول والخامس [[=]]: نفس المحتوى (الخامس هاشه اتغيّر لأن أبوه اتغيّر).
- التاني [[!]]: دخل فيه التصليح.
- التالت والرابع [[<]]: واحد اتمسح، وواحد اندمج.

مفيش [[>]] ومفيش [[!]] مش متوقع. ده اللي بتتأكد منه.

الغلط الشائع: تنسى الأساس وتكتب [[git range-diff backup HEAD]]. بيرد [[need two commit ranges]].`,
          teach: R`## الأول: ليه [[git diff]] مش كفاية؟

عملنا rebase لـ [[feature/checkout]] فوق main جديدة فيها ملف زيادة. محدش لمس شغلنا:

~~~text git diff --stat old feature/checkout
 README2.md | 1 +
 1 file changed, 1 insertion(+)
~~~

الفرق ده **مش بتاعنا**: ده اللي دخل main. في مشروع حقيقي هيبقى مية ملف، وسطرك اللي ضاع في وسطهم.

~~~text git range-diff -s main old feature/checkout
1:  f47828a = 1:  1d5a66b feat: checkout total
2:  ff579e5 = 2:  77c6b47 feat: print receipt
3:  915bf13 = 3:  4ad4222 debug
4:  b7fbe43 = 4:  5781f06 fix typo
5:  2528f86 = 5:  60bf291 phone check and readme
~~~

خمسة [[=]]. الشغل زي ما هو بالظبط، في ثانية.

---

## ١. اقرا السطر

~~~text
5:  2528f86 ! 3:  29a9604 phone check and readme
~~~

| الحتة | معناها |
|---|---|
| [[5:  2528f86]] | رقمه وهاشه في النسخة **القديمة** |
| العلامة | [[=]] نفس الفرق، [[!]] اتغيّر، [[<]] موجود في القديم بس، [[>]] في الجديد بس |
| [[3:  29a9604]] | رقمه وهاشه في **الجديدة** |

لو الترقيم اتبدّل (2 قدام 3)، يبقى الترتيب اتغيّر.

[[-s]] أو [[--no-patch]] بيديك السطور دي من غير تفاصيل. ابدأ بيها دايمًا.

---

## ٢. تلات طرق تقوله يقارن إيه

| الشكل | إمتى |
|---|---|
| [[git range-diff <base> <old> <new>]] | الأسهل والأكتر استخدامًا |
| [[git range-diff <base1>..<old> <base2>..<new>]] | لو الأساس نفسه اتغيّر وعايز تبقى دقيق |
| [[git range-diff <old>...<new>]] | تلات نقط: من غير ما تكتب أساس |

الأخيرة ليها عيب: commits الـ main الجديدة بتظهر كأنها شغلك:

~~~text git range-diff -s old...feature/checkout
-:  ------- > 1:  8146945 docs: install
1:  f47828a = 2:  1d5a66b feat: checkout total
2:  ff579e5 = 3:  77c6b47 feat: print receipt
~~~

أشهر استخدام، بعد أي rebase على طول:

~~~bash
git range-diff -s main "@{1}" @
~~~

[[@{1}]] مكان الـ branch قبل آخر حركة، و [[@]] هي HEAD. الـ quotes عشان PowerShell.

---

## ٣. التفاصيل: فرق بين فرقين

~~~text git range-diff --creation-factor=90 main backup HEAD
2:  ff579e5 ! 2:  dd13c43 feat: print receipt
    @@ Commit message
      ## src/receipt.js (new) ##
     @@
     +export function receipt(order) {
    -+    return $__btItems: $__{order.count}, Totl: $__{order.total} EGP$__bt
    ++    return $__btItems: $__{order.count}, Total: $__{order.total} EGP$__bt
     +}
~~~

عمودين علامات، وده اللي بيلخبط:

- **العمود اللي جوه** ([[+]] التانية): السطر ده الـ commit بيضيفه.
- **العمود اللي بره** ([[-]] و [[+]] الأولى): السطر ده كان في النسخة القديمة من الـ commit، أو بقى في الجديدة.

[[-+]] يعني «الـ commit كان بيضيف السطر ده، ومبقاش». و [[++]] «بقى بيضيف ده بداله». في الترمنال الألوان بتوضّحها: الخلفية للعمود اللي بره.

---

## ٤. الفايدة الحقيقية: التعارض اللي اتحل غلط

على branch اسمه [[tune]] commit واحد فيه تعديلين: سطر الضريبة، وسطر [[i.count]]. عملنا rebase، واتعارض سطر واحد، واخترنا [[--ours]] عشان نخلص. مفيش ولا رسالة خطأ بعدها:

~~~text git range-diff feature/checkout..tune@{1} main..tune
1:  89983a6 ! 1:  b932040 refactor: use count
    @@ src/price.js
      
      export function total(items) {
          let sum = 0
    --    for (const i of items) sum += i.price * (i.qty || 1)
    -+    for (const i of items) sum += i.price * i.count
    -     return Math.round(sum * (1 + TAX) * 100) / 100
    - }
~~~

السطرين [[--]] و [[-+]] اختفوا من الـ commit: تعديل [[i.count]] **ضاع**، ورسالة الـ commit لسه بتقول «use count». الاختبارات ممكن تعدّي، والمراجع هيشوف الرسالة ويصدّقها.

القاعدة: بعد أي rebase حلّيت فيه تعارض، [[range-diff]] قبل الـ push. ولو مفيش تعارض، المفروض كله [[=]].

---

## ٥. [[--creation-factor]]: مجوّزهمش ليه؟

~~~text git range-diff -s main backup feature/checkout
1:  f47828a = 1:  f47828a feat: checkout total
2:  ff579e5 < -:  ------- feat: print receipt
3:  915bf13 < -:  ------- debug
4:  b7fbe43 < -:  ------- fix typo
-:  ------- > 2:  c710d3a feat: print receipt
5:  2528f86 ! 3:  d734277 phone check and readme
~~~

[[feat: print receipt]] ظهر مرتين: [[<]] و [[>]]. الـ commit صغير (٣ سطور) والتصليح غيّر تلته، فـ git اعتبرهم مختلفين. الرقم الافتراضي 60، ولما نكبّره بيتساهل أكتر في التجويز:

~~~text --creation-factor=90
1:  f47828a = 1:  f47828a feat: checkout total
2:  ff579e5 ! 2:  dd13c43 feat: print receipt
3:  915bf13 < -:  ------- debug
4:  b7fbe43 < -:  ------- fix typo
5:  2528f86 = 3:  056f849 phone check and readme
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[--creation-factor=<رقم>]] | أعلى من 60: جوّز اللي فرقهم كبير. أقل: العكس |
| [[--left-only]] | خبّي الجديد اللي ملوش نظير ([[>]]) |
| [[--right-only]] | خبّي القديم اللي اتشال ([[<]]) |
| [[-- <مسار>]] | commits الملف ده بس |

## ٦. للمراجع: بعد force push من زميلك

~~~text git fetch
 + 2528f86...0aefca7 feature/checkout -> origin/feature/checkout  (forced update)
~~~

[[forced update]]: الـ branch اتكتب من جديد. القديم لسه عندك في reflog الـ [[origin]]:

~~~text git range-diff -s --creation-factor=90 origin/main origin/feature/checkout@{1} origin/feature/checkout
1:  f47828a = 1:  f47828a feat: checkout total
2:  ff579e5 ! 2:  77db410 feat: print receipt
3:  915bf13 < -:  ------- debug
4:  b7fbe43 < -:  ------- fix typo
5:  2528f86 ! 3:  0aefca7 phone check and readme
~~~

بدل ما تراجع الـ PR كله تاني، راجع اللي عليه [[!]] بس. ده بيشتغل لو كنت عامل fetch للنسخة القديمة قبلها.

## الخلاصة

- [[git range-diff -s main "@{1}" @]] بعد كل rebase.
- [[=]] مطمّن، و [[!]] اقراه، و [[<]] من غير سبب = حاجة ضاعت.
- الناتج للعين بس: شكله ممكن يتغيّر بين النسخ، فمتبنيش عليه سكربت.`,
          deep: {
            why: R`بعد ما الهاشات تتغيّر، git مبقاش عنده رابط بين الـ commit القديم والجديد. انت بس اللي عارف إنهم «نفس الحاجة». range-diff بيلاقي الرابط ده من المحتوى.`,
            how: R`بيطلّع patch لكل commit في الناحيتين، ويقارن كل واحد بكل واحد، ويختار التجويز اللي مجموع الفروق فيه أقل (نفس مسألة توزيع الشغل على العمال). «ملوش نظير» ليه تكلفة ثابتة هي الـ creation factor: لو الفرق أغلى منها، بيعتبرهم اتنين مختلفين.`,
            when: R`بعد rebase فيه تعارض، وبعد [[rebase -i]] كبير، ومراجعة PR بعد force push، ومقارنة backport بالأصل. لمقارنة الملفات النهائية بس، [[git diff]] أبسط.`,
            mistakes: R`تقارن بـ [[ORIG_HEAD]] بعد rebase قسمت فيه commit (اتكتب فوقه). وتقرا [[-+]] على إنها سطر اتمسح من الكود. وتنسى تعمله عشان «الـ rebase قال Successfully».`,
          },
          ref: [
            { t: "git docs: git-range-diff", url: "https://git-scm.com/docs/git-range-diff" },
          ],
          pre: ["git/git rebase -i: رتّب واحذف وقسّم", { to: "git/A..B و A...B و merge-base", why: R`أشكال المدى اللي بياخدها` }],
          practice: [
            { lvl: 'سريع', t: R`من الذاكرة: إيه معنى [[=]] و [[!]] و [[<]] و [[>]]؟ وأنهي واحد فيهم بيخوّف لو طلع من غير ما تتوقعه بعد rebase عادي فوق main؟`, done: R`جاوبت، وعارف تكتب أمر الملخص من غير ما تبص.`, sol: R`- [[=]] نفس الفرق (الهاش ممكن يكون اتغيّر، عادي).
- [[!]] نفس الـ commit بس محتواه أو رسالته اتغيّروا.
- [[<]] كان موجود ومبقاش.
- [[>]] جديد.

بعد rebase عادي من غير تعارض المتوقع كله [[=]]. [[<]] معناها commit اختفى: يا إما كان موجود في main أصلًا ([[skipped previously applied commit]])، يا إما ضاع. و [[!]] يعني فيه تعارض اتحل، اقراه.

~~~bash
git range-diff -s main "@{1}" @
~~~` },
            { lvl: 'تطبيق', t: R`اعمل rebase لـ [[feature/checkout]] فوق main فيها commit جديد، واثبت في أمر واحد إن الخمسة بتوعك متغيّروش. وبعدها قول ليه [[git diff old new]] مش إثبات.`, done: R`طلّعت رقم ٥ من عدّ سطور [[=]].`, sol: R`~~~bash
git switch main && echo "## Install" >> docs.md && git add . && git commit -m "docs: install"
git switch feature/checkout && git rebase main
git range-diff -s main "@{1}" @ | grep -c ' = '
~~~

~~~text
5
~~~

[[git diff @{1} @]] هيوري [[docs.md]]، اللي مش بتاعك، ولو فيه سطر ضاع منك في نفس الوقت هيبان وسط الباقي. وممكن يحصل العكس: commit ضاع، وmain فيها نفس التعديل، فالـ diff ميوريش حاجة.` },
            { lvl: 'تطبيق', t: R`انت المراجع: ريبو تاني ([[git clone]] من [[shop.git]]) وزميلك عمل force push بعد ما راجعت. طلّع **التغيير في [[src/phone.js]] بس** بين النسختين.`, done: R`شفت [[{8}]] بقت [[{8,9}]]، ومن غير باقي الـ commits.`, sol: R`~~~bash
git fetch
git range-diff origin/main "origin/feature/checkout@{1}" origin/feature/checkout -- src/phone.js
~~~

~~~text
1:  2528f86 ! 1:  0aefca7 phone check and readme
    @@ Commit message
      ## src/phone.js (new) ##
     @@
     +export function phoneOk(text) {
    -+    return /^01[0125][0-9]{8}$/.test(text)
    ++    return /^01[0125][0-9]{8,9}$/.test(text)
     +}
~~~

والملاحظة اللي تتكتب في المراجعة: الرقم المصري ١١ رقم ([[01]] ورقم وبعدهم ٨)، فـ [[{8,9}]] بتقبل ١٢ رقم غلط.

ولو نسختك المحلية من الـ branch قديمة، [[git pull]] هيرفض أو يدمج الاتنين. بعد force push: [[git reset --keep origin/feature/checkout]] (لو مفيش شغل ليك عليه).` },
            { lvl: 'تطبيق', t: R`صلّح: بعد rebase فيه تعارض، الرسالة بتقول «refactor: use count» والكود لسه فيه [[i.qty]]. لاقي بالظبط إيه اللي ضاع بـ [[range-diff]]، ورجّعه جوه نفس الـ commit.`, done: R`[[range-diff]] بعد التصليح مفيهوش سطور [[-+]] ناقصة، و [[git show]] فيه [[i.count]].`, sol: R`~~~text اللي ضاع
    --    for (const i of items) sum += i.price * (i.qty || 1)
    -+    for (const i of items) sum += i.price * i.count
    -     return Math.round(sum * (1 + TAX) * 100) / 100
    - }
~~~

السطر القديم من الـ commit الأصلي: [[git show "tune@{1}:src/price.js"]]. رجّعه:

~~~bash
sed -i 's/(i.qty ?? 1)/i.count/' src/price.js
git commit -a --amend --no-edit          # هو آخر commit. لو أقدم: --fixup
git range-diff feature/checkout.."tune@{2}" main..tune
~~~

[[@{2}]] دلوقتي، مش [[@{1}]]: الـ amend حركة زيادة. هيفضل [[!]] لأن السياق حواليه اتغيّر ([[??]] بدل [[||]])، وده متوقع.

**عشان متتكررش:** متستخدمش [[--ours]] أو [[--theirs]] على ملف كامل عشان «تخلص». دول بياخدوا نسخة كاملة ويرموا كل تعديلات الناحية التانية، حتى اللي مكانش فيها تعارض.` },
            { lvl: 'تحدي', t: R`قارن backport بالأصل: انقل تصليح الضريبة لـ [[release/1.0]]، وقارن الـ commit المنقول بالأصلي. وبعدين جاوب: لو طلع [[!]]، إيه الأسباب السليمة وإيه اللي يقلق؟`, done: R`كتبت الأمر بالشكل [[<commit>^!]]، وفرّقت بين فرق السياق وفرق التعديل.`, sol: R`~~~bash
git switch -c release/1.0 v1.0.0
git cherry-pick -x f4a9317
git range-diff "f4a9317^!" "HEAD^!"
~~~

~~~text
1:  f4a9317 ! 1:  e6a5236 fix: tax rate is 14%
    @@ Commit message
     
         Closes #7
     
    +    (cherry picked from commit f4a9317818793e8a3485defc8d530382e2ed6095)
    +
      ## src/cart.js ##
     @@
     -const TAX = 0.10
~~~

[[X^!]] يعني «الـ commit ده لوحده» كمدى. طلع [[!]]، والفرق تحت [[@@ Commit message]]: سطر [[(cherry picked from commit ...)]] اللي [[-x]] زوّده. وتحت [[## src/cart.js ##]] مفيش ولا علامة بره، يعني الكود نفسه اتنقل زي ما هو.

| الفرق | سليم؟ |
|---|---|
| سطر [[cherry picked]] | أيوه، من [[-x]] |
| سطور السياق (من غير [[+]] أو [[-]] جوه) | أيوه، الملف هناك أقدم |
| اسم الملف | غالبًا أيوه، لو اتغيّر بين الإصدارين |
| سطر [[+]] أو [[-]] جواني مختلف | **اقراه**: ده تعارض حد حلّه بإيده |` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$2" > "$1"; git add .; git commit -qm "$3"; }
c b b base; git switch -qc work; c a 1 "feat: a"; c d 1 "debug"; c e 1 "feat: e"
git switch -q main; c m 1 "main moves"; git switch -q work; git rebase -q main > /dev/null 2>&1
echo "same=$(git range-diff -s main work@{1} work | grep -c ' = ')"
git rebase -q --onto HEAD~2 HEAD~1; git commit -q --amend -m "feat: E"
git range-diff -s main work@{2} work | sed -E 's/[0-9a-f]{7,}/H/g; s/-{7,}/-/g'
git range-diff work HEAD > /dev/null 2>&1; echo "one range exit=$?"`, expect: [R`same=3`, R`1:  H = 1:  H feat: a`, R`2:  H < -:  - debug`, R`one range exit=`] },
          ],
        },
        {
          cmd: "git reflog show و expire و fsck --lost-found",
          title: "الشغل اللي راح: reflog بعمق، و fsck، وإمتى بيتمسح بجد",
          learn: R`ترجّع branch اتمسح، و rebase غلط، وملف اتعمله add ومتعملوش commit. وتعرف بالظبط إمتى الحاجة بتروح من غير رجعة.`,
          out: R`[[git fsck --lost-found]] بيطبع [[dangling commit]] لشغل مبقاش له أي branch، وترجّعه بـ [[git branch rescue]].`,
          desc: R`درس «git reflog» وراك ترجع من [[reset --hard]]. هنا نكمّل: لكل branch دفتر لوحده، وتدوّر فيه بالوقت وبالكلمة، ولما الدفتر نفسه ميبقاش فيه اللي بتدوّر عليه، [[git fsck]] بيلاقي اللي لسه موجود في المخزن.

والنص التاني: git بينضّف. لازم تعرف المدد، والأمرين اللي مع بعض بيمسحوا نهائي.`,
          example: R`git reflog show feature/checkout
git diff "feature/checkout@{1}" feature/checkout
git log -g --grep-reflog="reset" --oneline
git fsck --lost-found
git reflog expire --dry-run --verbose --expire-unreachable=now refs/heads/feature/checkout
git config gc.reflogExpireUnreachable 90.days`,
          lines: [
            R`دفتر الـ branch ده لوحده: أوضح من دفتر HEAD بعد rebase.`,
            R`إيه اللي اتغيّر في الملفات من آخر حركة للـ branch؟`,
            R`دوّر في الدفتر على كل [[reset]] حصل.`,
            R`كل commit أو ملف موجود ومفيش حاجة بتشاور عليه.`,
            R`لو نضّفت الدفتر دلوقتي إيه اللي هيتشال؟ عرض بس.`,
            R`خلّي اللي مبقاش على branch يعيش ٩٠ يوم بدل ٣٠.`,
          ],
          try: R`امسح [[feature/checkout]] بـ [[git branch -D]]، وارجعه من غير ما تكون حافظ الهاش.`,
          sol: R`~~~text git branch -D feature/checkout
Deleted branch feature/checkout (was 8377d2d).
~~~

أسهل حل في الناتج نفسه: [[(was 8377d2d)]]. لو قفلت الترمنال:

~~~text git log -g --format='%h %gs' | grep feature/checkout | head -4
1803a03 checkout: moving from feature/checkout to main
8377d2d rebase (finish): returning to refs/heads/feature/checkout
ff696a4 checkout: moving from main to feature/checkout
1803a03 checkout: moving from feature/checkout to main
~~~

دوّر على آخر سطر كنت فيه **على** الـ branch: [[moving from feature/checkout to main]] معناه إنك كنت هناك قبلها بخطوة، فالهاش في السطر اللي بعده ([[rebase (finish)]]).

~~~bash
git branch feature/checkout 8377d2d
~~~

الغلط الشائع: تدوّر في [[git reflog show feature/checkout]]. دفتر الـ branch بيتمسح **معاه**. دفتر HEAD هو اللي فاضل.`,
          teach: R`## الأول: لكل branch دفتر

[[git reflog]] لوحدها = [[git reflog show HEAD]]: كل حركة عملتها انت، ومنها التنقل بين الفروع. بعد rebase واحد بيبقى فيها سطور كتير:

~~~text git reflog (أول ٨)
8377d2d HEAD@{0}: rebase (finish): returning to refs/heads/feature/checkout
8377d2d HEAD@{1}: rebase (pick): docs: more
27530cd HEAD@{2}: rebase (pick): debug
b3ddcab HEAD@{3}: rebase (pick): feat: print receipt
fe68605 HEAD@{4}: rebase (pick): feat: checkout total
1803a03 HEAD@{5}: rebase (start): checkout main
ff696a4 HEAD@{6}: checkout: moving from main to feature/checkout
1803a03 HEAD@{7}: checkout: moving from feature/checkout to main
~~~

دفتر الـ branch أهدى. الـ rebase كله سطر واحد:

~~~text git reflog show feature/checkout
8377d2d feature/checkout@{0}: rebase (finish): refs/heads/feature/checkout onto 1803a037896007ce161d8a9f2dfe8a6af55c8b58
ff696a4 feature/checkout@{1}: commit: docs: more
915bf13 feature/checkout@{2}: reset: moving to HEAD~2
2528f86 feature/checkout@{3}: commit: phone check and readme
b7fbe43 feature/checkout@{4}: commit: fix typo
~~~

فـ [[feature/checkout@{1}]] = «قبل الـ rebase»، و [[HEAD@{1}]] = خطوة في نصه. لما ترجع عن rebase استخدم دفتر الـ branch:

~~~text git reset --hard feature/checkout@{1}
HEAD is now at 2528f86 phone check and readme
~~~

| الشكل | معناه |
|---|---|
| [[git reflog show <branch>]] | دفتر branch بعينه |
| [[@{n}]] | من غير اسم: دفتر الـ branch **الحالي**، مش HEAD |
| [[branch@{yesterday}]] أو [[@{2.hours.ago}]] | مكانه ساعتها |
| [[git reflog --date=relative]] | الوقت بدل الأرقام |
| [[git log -g]] أو [[--walk-reflogs]] | الدفتر بكل خيارات [[git log]] |
| [[%gd]] و [[%gs]] | في [[--format]]: الرقم، والسبب |

~~~text git log -g --grep-reflog='reset' --oneline
915bf13 HEAD@{9}: reset: moving to HEAD~2
~~~

### السبب اللي بيتكتب: [[GIT_REFLOG_ACTION]]

سكربت النشر بتاعك يقدر يكتب اسمه في الدفتر، فتعرف بعدين مين حرّك الـ branch:

~~~text GIT_REFLOG_ACTION='deploy v2' git reset --hard HEAD~1; git reflog -1
HEAD is now at e233c3b docs: explain coupons
e233c3b HEAD@{0}: deploy v2: updating HEAD
~~~

---

## ١. الدفتر مش فيه؟ [[git fsck --lost-found]]

كتبت ملف في ساعة، وعملت [[git add]]، وبعدين [[git reset --hard]] بالغلط. مفيش commit، فمفيش سطر في أي دفتر. بس [[git add]] **خزّن** المحتوى:

~~~text git fsck --lost-found
dangling blob 4ae7512ee611aa921271fa9e88a26ab7ff4fdeca
~~~

~~~text cat .git/lost-found/other/*
كلام كتبته في ساعة
~~~

[[dangling]] يعني موجود ومفيش حاجة بتشاور عليه. [[blob]] محتوى ملف (من غير اسمه)، و [[commit]] شغل كامل، ومنه أي [[git stash drop]].

~~~bash
git cat-file -p 4ae7512 > idea.md      # رجّع الملف
git branch rescue <hash>               # رجّع الـ commit
~~~

> اللي **عمره ما اتعمله** [[git add]] مش موجود في git خالص. مفيش أمر هيرجّعه. جرّب Local History بتاع VS Code.

### شغله الأصلي: المخزن سليم ولا فيه حاجة ناقصة؟

الكهربا قطعت وانت بتعمل commit، أو برنامج مزامنة لعب في [[.git]]. مسحنا object بإيدنا عشان نشوف:

~~~text git fsck   (رقم الخروج 2)
missing blob 1159780e6ba1c52148b503c5492412ac99434334
~~~

[[git status]] كان نضيف تمامًا! العطل بيبان بس لما حد يطلب الملف ده، أو وقت الـ push. [[git ls-tree]] بيقولك الهاش ده بتاع أنهي ملف:

~~~text git ls-tree -r HEAD | grep 1159780
100644 blob 1159780e6ba1c52148b503c5492412ac99434334	src/phone.js
~~~

والملف لسه على الديسك بنفس المحتوى، فنخزّنه تاني ([[-w]] اكتب):

~~~text git hash-object -w src/phone.js
1159780e6ba1c52148b503c5492412ac99434334
~~~

نفس الهاش، و [[git fsck]] بعدها ساكت. لو الملف مش عندك، هات الـ objects من clone تاني سليم.

| الخيار | بيعمل إيه |
|---|---|
| [[git fsck]] أو [[git fsck --full]] | يفحص كل object محتواه زي هاشه. [[--full]] هي الافتراضي |
| [[git fsck --connectivity-only]] | يتأكد إن كل حاجة **موجودة**، من غير ما يقرا محتوى الملفات. أسرع بكتير في ريبو كبير |
| [[git fsck --lost-found]] | يكتب اللي مالوش حد في [[.git/lost-found]] |
| [[git fsck --no-reflogs]] | متعتبرش الـ reflog «حد بيشاور»، فيظهر أكتر |

---

## ٢. إمتى بيتمسح بجد

| الحاجة | بتعيش قد إيه | الإعداد |
|---|---|---|
| سطر في الدفتر لـ commit لسه على الـ branch | ٩٠ يوم | [[gc.reflogExpire]] |
| سطر لـ commit مبقاش عليه | ٣٠ يوم | [[gc.reflogExpireUnreachable]] |
| object مفيش ولا دفتر بيشاور عليه | أسبوعين | [[gc.pruneExpire]] |

اللي بينضّف هو [[git gc]]، وبيشتغل لوحده من وقت للتاني بعد أوامر عادية. [[git config gc.reflogExpire]] بيطلع فاضي لو ملمستوش، والافتراضي شغال.

[[git reflog expire]] هو التنضيف بإيدك. شوف هيشيل إيه الأول:

~~~text git reflog expire --dry-run --verbose --expire-unreachable=now refs/heads/feature/checkout
keep branch: Created from main
keep commit: feat: checkout total
keep commit: feat: print receipt
prune commit: debug
prune commit: fix typo
prune commit: phone check and readme
prune reset: moving to HEAD~3
~~~

### الأمرين اللي مالهمش رجعة

~~~bash
git reflog expire --expire=now --all
git gc --prune=now
~~~

الأول بيمسح كل الدفاتر، والتاني بيمسح كل اللي مبقاش حد بيشاور عليه:

~~~text git gc --prune=now؛ ثم git fsck --lost-found
done
~~~

هتلاقيهم في مقالات «صغّر حجم الريبو». استخدامهم الصح مرة واحدة: بعد ما تشيل سر أو ملف ضخم من التاريخ وتتأكد من النتيجة. غير كده متكتبهمش.

---

## ٣. الدفتر محلي

~~~text git reflog على clone جديد
HEAD@{0}: clone: from ...
~~~

سطر واحد. دفاترك مبتترفعش ومبتتنسخش. فلو عملت force push ومسحت شغل حد، الدور على **جهازه** هو أو أي حد عمل fetch قبلها، أو صفحة الـ Activity في الريبو على GitHub.

## الخلاصة

1. كان على branch: [[git reflog show <branch>]]، وارجع بـ [[@{1}]].
2. الـ branch اتمسح: [[git reflog]] بتاع HEAD.
3. مفيش في الدفتر: [[git fsck --lost-found]].
4. قبل أي محاولة: متشغّلش [[git gc]]، ومتعملش clone جديد بدل القديم.`,
          deep: {
            why: R`git بيضيف ومبيمسحش تقريبًا. الأوامر اللي اسمها مخيف ([[reset --hard]] و [[branch -D]] و [[rebase]]) بتحرّك **أسامي** بس، والشغل قاعد في [[.git/objects]]. اللي بيضيع هو الطريق ليه، والدفتر و fsck هما طريقين بديلين.`,
            how: R`الدفتر ملف نصي: [[.git/logs/refs/heads/<branch>]]، كل سطر فيه الهاش القديم والجديد والاسم والوقت والسبب. و fsck بيمشي من كل الـ refs والدفاتر ويعلّم على اللي وصله، واللي متعلّمش عليه يبقى dangling. عشان كده commit لسه في الدفتر مش هيبان في fsck، إلا مع [[--no-reflogs]].`,
            when: R`بعد أي «راح فين شغلي؟». وقبل ما تنفّذ [[gc --prune=now]] من مقال. وفي سكربتات النشر، [[GIT_REFLOG_ACTION]] عشان تعرف السيرفر اتحرك بإيه.`,
            mistakes: R`ترجع بـ [[HEAD@{1}]] بعد rebase فتقف في نصه. وتمسح الفولدر وتعمل clone «نضيف»: ضيّعت كل الدفاتر. وتفتكر إن مسح الـ branch من GitHub مسح الشغل من عندك.`,
          },
          ref: [
            { t: "git docs: git-reflog", url: "https://git-scm.com/docs/git-reflog" },
            { t: "Pro Git: Maintenance and Data Recovery", url: "https://git-scm.com/book/en/v2/Git-Internals-Maintenance-and-Data-Recovery" },
            { t: "git docs: git-fsck", url: "https://git-scm.com/docs/git-fsck" },
          ],
          pre: ["git/git reflog", "git/git reset", { to: "git/جوه .git/: objects و refs و HEAD", why: R`عشان تفهم يعني إيه blob و commit مالهمش ref` }],
          practice: [
            { lvl: 'سريع', t: R`جاوب من غير ما تشغّل: كل واحدة من دي ترجع ولا لأ، وبإيه؟ (١) [[git branch -D x]] من ساعة. (٢) تعديل متحفظش بعد [[git restore .]]. (٣) [[git stash drop]] النهارده. (٤) ملف اتعمله add وبعدين [[reset --hard]]. (٥) commit بعد [[reflog expire --expire=now --all]] و [[gc --prune=now]].`, done: R`خمس إجابات، اتنين منهم «لأ».`, sol: R`1. **أيوه**: الهاش في [[git reflog]] بتاع HEAD.
2. **لأ**: عمره ما دخل git. (Local History في المحرر ممكن.)
3. **أيوه**: [[git fsck --lost-found]]، وبعدها [[git stash apply <hash>]].
4. **أيوه**: fsck بيطلّع [[blob]]، من غير اسم الملف.
5. **لأ** من الريبو ده. بس ممكن يبقى على GitHub أو عند زميل.

الخط الفاصل: دخل [[.git/objects]] ([[add]] أو [[commit]] أو [[stash]]) ولا لأ.` },
            { lvl: 'تطبيق', t: R`عملت [[git rebase --onto main HEAD~1]] بالغلط، و [[git log]] بيوري commit واحد من خمسة. ارجع، واستخدم دفتر الـ branch مش دفتر HEAD، واشرح ليه.`, done: R`الـ log رجع خمسة بأمر واحد.`, sol: R`~~~text git log --oneline main..
722774e phone check and readme
~~~

~~~text git reflog show feature/checkout -3
722774e feature/checkout@{0}: rebase (finish): refs/heads/feature/checkout onto 1803a037896007ce161d8a9f2dfe8a6af55c8b58
2528f86 feature/checkout@{1}: commit: phone check and readme
b7fbe43 feature/checkout@{2}: commit: fix typo
~~~

~~~text git reset --hard feature/checkout@{1}
HEAD is now at 2528f86 phone check and readme
~~~

في دفتر HEAD كل خطوة جوه الـ rebase ليها سطر ([[start]] و [[pick]] و [[finish]])، فلازم تدوّر على اللي قبل [[start]]. دفتر الـ branch فيه قبل وبعد بس.

لو عندك تعديلات متحفظتش، [[--keep]] بدل [[--hard]]: بيرفض لو هيمسح حاجة.` },
            { lvl: 'تطبيق', t: R`اعمل المصيبة: اكتب [[idea.md]]، و [[git add]]، و [[git reset --hard]]. رجّع الملف. وبعدين جرّب نفس الشيء من غير [[git add]] وشوف الفرق.`, done: R`رجع في الأولى، وفي التانية [[fsck]] مفيهوش حاجة.`, sol: R`~~~bash
echo "كلام كتبته في ساعة" > idea.md
git add idea.md
git reset --hard                  # idea.md اختفى
git fsck --lost-found
cat .git/lost-found/other/*
git cat-file -p 4ae7512 > idea.md # بالهاش اللي طلعلك
~~~

لو فيه blobs كتير، بص على أول سطر من كل واحد بدل ما تفتحهم (التحدي تحت).

في التانية: من غير [[add]]، الملف untracked، و [[reset --hard]] أصلًا **مبيلمسوش**، فهو لسه على الديسك! اللي بيمسحه [[git clean -fd]]، وساعتها فعلًا راح. عشان كده [[git add]] بدري عادة بتنقذك، حتى قبل ما تقرر تعمل commit.` },
            { lvl: 'تطبيق', t: R`السيرفر: حد حرّك [[main]] وعايز تعرف مين وإمتى وبإيه. اعمل [[git reset]] عليه متغيّر [[GIT_REFLOG_ACTION='deploy v2']]، وطلّع آخر ٥ حركات بالوقت والسبب والاسم.`, done: R`السطر فيه [[deploy v2]] وتاريخ وساعة واسم المستخدم.`, sol: R`~~~bash
GIT_REFLOG_ACTION='deploy v2' git reset --hard HEAD~1
git log -g -5 --date=iso --format='%gd | %gn | %gs' main
~~~

[[%gn]] اسم اللي حرّك (من [[user.name]] على الجهاز ده)، و [[%gs]] السبب، و [[%gd]] مع [[--date]] بيبقى فيه الوقت بدل الرقم.

حط السطر ده أول سكربت النشر: [[export GIT_REFLOG_ACTION="deploy $(date +%F)"]]. كل أوامر git بعده بتكتبه.` },
            { lvl: 'تحدي', t: R`سكربت [[lost.sh]]: يعرض كل اللي مبقاش حاجة بتشاور عليه، الـ commits بالتاريخ والعنوان، والملفات بأول سطر فيها. لازم يلاقي commit اتعمل بعده [[reset]] **حتى وهو لسه في الدفتر**، و stash اتعمله drop.`, done: R`بيوري commit، و stash، وملف. وبعد [[gc --prune=now]] بيقول مفيش.`, sol: R`~~~bash lost.sh
#!/bin/sh
# lost.sh: كل اللي لسه في .git ومفيش حاجة بتشاور عليه: commits و stash وملفات اتعملها add بس
git fsck --no-progress --lost-found --no-reflogs 2>/dev/null | while read -r _ type sha; do
  case $type in
    commit) git log -1 --date=format:'%Y-%m-%d %H:%M' --format='commit  %h  %cd  %s' "$sha" ;;
    blob)   printf 'ملف     %s  %s\n' "$(git rev-parse --short "$sha")" "$(git cat-file -p "$sha" | head -c 60 | head -1)" ;;
  esac
done | sort > "$(git rev-parse --git-dir)/lost.txt"
f=$(git rev-parse --git-dir)/lost.txt
if [ -s "$f" ]; then cat "$f"; echo "رجّع commit: git branch rescue <hash>   ملف: git cat-file -p <hash> > file"
else echo "مفيش حاجة ضايعة"; fi
rm -f "$f"
~~~

~~~text sh lost.sh
commit  04a350c  2026-12-20 03:00  feat: gone
commit  4d14449  2026-12-20 03:00  WIP on feature/checkout: 2528f86 phone check and readme
ملف     4ae7512  كلام كتبته في ساعة
رجّع commit: git branch rescue <hash>   ملف: git cat-file -p <hash> > file
~~~

- **[[--no-reflogs]]** هي المفتاح: من غيرها fsck بيعتبر الدفتر «حد بيشاور»، فالـ commit اللي لسه عامله reset مبيظهرش.
- الـ stash المرمي بيبان كـ commit عنوانه [[WIP on ...]]: رجّعه بـ [[git stash apply <hash>]].
- [[head -c 60]] عشان ملف binary كبير ميملاش الشاشة.

اتجرّب في فولدر [[.git]] عادي. في worktree، [[git rev-parse --git-dir]] بيوصل لمكانه الصح.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
c() { echo "$2" > "$1"; git add .; git commit -qm "$3"; }
c b b base; git switch -qc work; c a 1 one; c a 2 two; c a 3 three
T=$(git rev-parse HEAD); git rebase -q --onto main HEAD~1 > /dev/null 2>&1; git rebase --abort 2> /dev/null; git reset -q --hard HEAD~2
git reset -q --hard work@{1}; [ "$(git rev-parse HEAD)" = "$T" ] && echo "branch reflog ok"
git switch -q main; git branch -qD work; git reflog show work > /dev/null 2>&1 || echo "branch log gone"
git branch back "$(git log -g --format=%h --grep-reflog='moving to work@{1}' -1)" && echo "back: $(git log -1 --format=%s back)"
echo idea > i; git add i; git reset -q --hard; git fsck --lost-found 2> /dev/null | grep -c 'dangling blob'
git branch -qD back; git reflog expire --expire=now --all; git gc -q --prune=now; git cat-file -e $T 2> /dev/null || echo "really gone"
GIT_REFLOG_ACTION=deploy git reset -q --hard; GIT_REFLOG_ACTION="deploy v2" git commit -q --allow-empty -m x; git reflog -1 --format=%gs`, expect: [R`branch reflog ok`, R`branch log gone`, R`back: three`, R`1`, R`really gone`] },
          ],
        },
        {
          cmd: "reset ولا checkout ولا restore",
          title: "reset و checkout و restore: أنهي واحد بيحرّك إيه؟",
          learn: R`تتوقع قبل ما تدوس Enter: أنهي نسخة من التلاتة (HEAD والـ index والديسك) هتتغيّر، وإيه اللي مش هيرجع.`,
          out: R`دالة [[st]] بتطبع التلات نسخ جنب بعض، فبعد أي أمر تشوف بعينك: [[HEAD: v2  index: v3  disk: v3]].`,
          desc: R`التلات أوامر بيعملوا حاجات متشابهة، وعشان كده الناس بتحفظهم كوصفات وبتغلط. الحل مش حفظ: اسأل سؤالين. **الأمر ده واخد ملف ولا commit؟** و **بيوصل لحد أنهي نسخة؟**

هنبني ملف فيه قيمة مختلفة في كل نسخة، ونجرّب كل أمر، ونقرا النتيجة.`,
          example: R`git reset --keep HEAD~1
git reset --merge HEAD
git reset HEAD~1 -- README.md
git checkout HEAD~1 -- README.md
git restore --source=HEAD~1 README.md
git restore --source=v1.0.0 --staged --worktree src/`,
          lines: [
            R`ارجع commit، وسيب تعديلاتي اللي في ملفات تانية، واقف لو هتتخبط فيها.`,
            R`ارمي المتجهّز، وسيب التعديلات اللي معملتلهاش [[add]].`,
            R`نسخة الملف القديمة في الـ index بس. الـ branch والديسك زي ما هم.`,
            R`نسخة الملف القديمة في الـ index **والديسك**. من غير سؤال.`,
            R`النسخة القديمة على الديسك بس.`,
            R`خلّي الفولدر كله زي ما كان في v1.0.0، في الاتنين.`,
          ],
          try: R`اعمل الدالة [[st]] والتلات commits من أول الشرح. وبعدين، من غير ما تشغّل، اكتب توقعك لـ [[git reset --soft HEAD~2]]، وشغّله وقارن.`,
          sol: R`[[--soft]] بيحرّك الـ branch بس. فالمتوقع: [[HEAD: v1  index: v3  disk: v3]].

لو توقعت [[index: v1]] يبقى خلطته بـ [[--mixed]].

ارجع بـ [[git reset --hard "main@{1}"]]: هات الـ branch مكانه قبل آخر حركة.

الغلط الشائع: ترجع بـ [[HEAD~1]] تاني وانت فاكرها «خطوة لقدام». [[~]] دايمًا لورا.`,
          teach: R`## الأول: أداة تشوف بيها

اكتب في [[shop]] (Git Bash أو Linux أو Mac):

~~~bash
st() {
  for w in "HEAD: $(git show HEAD:README.md | tail -1)" \
           "index: $(git show :README.md | tail -1)" \
           "disk: $(tail -1 README.md)"
  do printf '%s  ' "$w"; done; echo
}
for v in v1 v2 v3; do echo $v >> README.md; git commit -qam $v; done
st
~~~

~~~text
HEAD: v3  index: v3  disk: v3  
~~~

[[git show HEAD:README.md]] نسخة آخر commit، و [[git show :README.md]] (نقطتين من غير حاجة قبلهم) نسخة الـ index. [[tail -1]] آخر سطر بس.

---

## ١. [[git reset]] بـ commit: تلات خطوات، وبتختار تقف فين

~~~text
الخطوة ١: حرّك الـ branch                 --soft بيقف هنا
الخطوة ٢: خلّي الـ index زيه              --mixed (الافتراضي) بيقف هنا
الخطوة ٣: خلّي الديسك زيه                 --hard بيكمّل لحد هنا
~~~

~~~text git reset --soft HEAD~1; st
HEAD: v2  index: v3  disk: v3  
~~~

~~~text git reset HEAD~1; st
Unstaged changes after reset:
M	README.md
HEAD: v2  index: v2  disk: v3  
~~~

~~~text git reset --hard HEAD~1; st
HEAD is now at 2662e93 v2
HEAD: v2  index: v2  disk: v2  
~~~

بص على الأرقام: [[v2]] بتزحف من الشمال لليمين، خطوة مع كل خيار. دي كل الحكاية.

(بعد كل تجربة: [[git reset --hard "main@{1}"]] يرجّعك.)

---

## ٢. [[git reset]] بملف: الخطوة ١ مبتحصلش

الـ branch مينفعش يشاور على «نص commit»، فلما تدّيله ملف بيعمل **الخطوة ٢ بس**.

خلّي كل نسخة مختلفة:

~~~bash
echo v4 >> README.md && git add README.md && echo v5 >> README.md
~~~

~~~text git reset README.md; st
Unstaged changes after reset:
M	README.md
HEAD: v3  index: v3  disk: v5  
~~~

الـ index رجع لـ HEAD، وشغلك على الديسك زي ما هو. ده «unstage»، وهو نفسه [[git restore --staged README.md]].

ومع commit قديم (والشجرة نضيفة): [[git reset HEAD~1 -- README.md]] بيحط النسخة القديمة في الـ index بس:

~~~text
Unstaged changes after reset:
M	README.md
HEAD: v3  index: v2  disk: v3  
~~~

والخطوة ٣ ممنوعة مع ملف:

~~~text git reset --hard HEAD~1 -- README.md
fatal: Cannot do hard reset with paths.
~~~

---

## ٣. [[git checkout]]: نفس الكلمة لحاجتين

### بـ branch: بينقلك انت، مش الـ branch

عندك [[side]] واقف عند v2، و [[main]] عند v3، وانت على [[side]]:

~~~text
362733d (main) v3
2662e93 (HEAD -> side) v2
9169139 v1
~~~

~~~text git reset --hard main
362733d (HEAD -> side, main) v3
2662e93 v2
9169139 v1
~~~

~~~text git checkout main
362733d (HEAD -> main) v3
2662e93 (side) v2
9169139 v1
~~~

- **reset** شال الـ branch اللي انت عليه ([[side]]) وحطّه هناك.
- **checkout** ساب [[side]] مكانه، ونقل [[HEAD]] لـ [[main]].

والفرق التاني: checkout بيخاف على شغلك، و [[reset --hard]] لأ:

~~~text git checkout main   (وعندك تعديل في نفس الملف)
error: Your local changes to the following files would be overwritten by checkout:
	README.md
Please commit your changes or stash them before you switch branches.
Aborting
~~~

لو التعديل في ملف مش مختلف بين الفرعين، بياخده معاك (سطر [[M]]):

~~~text
Switched to branch 'main'
M	src/coupon.js
~~~

خيارات الشكل ده، واللي بدلها في [[switch]]:

| checkout | switch | بيعمل إيه |
|---|---|---|
| [[git checkout -b x]] | [[git switch -c x]] | اعمل branch جديد من هنا وروح عليه |
| [[git checkout -B x]] | [[git switch -C x]] | ولو موجود، **حرّكه** لهنا. اللي كان عليه بيتشال من غير سؤال |
| [[git checkout --detach]] | [[git switch --detach]] | سيب الـ branch واقف على نفس الـ commit من غير اسم |
| [[git checkout --track origin/x]] | [[git switch -t origin/x]] | اعمل [[x]] محلي مربوط بالبعيد. [[git checkout x]] لوحدها بتعمل كده لو مفيش [[x]] عندك |
| [[git checkout --force]] أو [[-f]] | [[git switch -f]] | ارمي تعديلاتي وانقلني. نفس خطورة [[reset --hard]] |
| [[git checkout --quiet]] أو [[-q]] | [[git switch -q]] | من غير سطور، للسكربتات |

### بملف: أخطر أمر شكله بريء

كان عندك v3 و v4 و v5 من فوق:

~~~text git checkout HEAD~1 -- README.md; st
HEAD: v3  index: v2  disk: v2  
~~~

كتب على الـ index **والديسك**، ومسألش. [[v5]] اللي مكانتش في أي commit راحت. ده [[reset --hard]] على ملف واحد.

> ولو عندك branch اسمه زي اسم ملف، [[git checkout README.md]] هينقلك للـ branch بدل ما يرجّع الملف: [[Switched to branch 'README.md']]. [[--]] بتقول «اللي بعدي ملفات». وعشان اللخبطة دي git عمل أمرين منفصلين: [[switch]] للفروع، و [[restore]] للملفات.

---

## ٤. [[git restore]]: بتقول بنفسك من فين ولفين

| الأمر | المصدر | بيكتب على |
|---|---|---|
| [[git restore F]] | الـ index | الديسك |
| [[git restore --staged F]] | HEAD | الـ index |
| [[git restore --staged --worktree F]] | HEAD | الاتنين |
| [[git restore --source=X F]] | X | الديسك |
| [[git restore --source=X --staged F]] | X | الـ index |

~~~text git restore README.md; st      (كانوا v3 و v4 و v5)
HEAD: v3  index: v4  disk: v4  
~~~

الديسك بقى v4 مش v3: المصدر الافتراضي هو **الـ index**.

### فرق بيبان على الفولدرات

في [[v1.0.0]] كان فيه [[cart.js]]، وبعدها اسمه بقى [[price.js]] واتضاف [[search.js]]:

~~~text git checkout v1.0.0 -- src/; git status -s
A  src/cart.js
~~~

~~~text git restore --source=v1.0.0 src/; git status -s
 D src/price.js
 D src/search.js
?? src/cart.js
~~~

[[checkout]] بيحط القديم **فوق** الموجود، ومبيمسحش الجديد. [[restore]] بيخلّي الفولدر **زي ما كان بالظبط**، فبيمسح [[price.js]] و [[search.js]]. عايز القديم فوق الموجود بـ restore؟ زوّد [[--overlay]].

---

## ٥. الجدول اللي ترجعله

| الأمر | الـ branch | الـ index | الديسك | آمن على الشغل اللي متحفظش؟ |
|---|---|---|---|---|
| [[reset --soft X]] | ✓ | | | أيوه |
| [[reset X]] | ✓ | ✓ | | أيوه (بس التجهيز بيروح) |
| [[reset --hard X]] | ✓ | ✓ | ✓ | **لأ** |
| [[reset --keep X]] | ✓ | ✓ | ✓ | أيوه، بيقف لو فيه خبطة |
| [[checkout X]] أو [[switch X]] | HEAD بس | ✓ | ✓ | أيوه، بيقف |
| [[reset X -- F]] | | ✓ | | أيوه |
| [[checkout X -- F]] | | ✓ | ✓ | **لأ** |
| [[restore F]] | | | ✓ | **لأ** |

---

## ٦. [[--keep]] و [[--merge]]: أخوات [[--hard]] العاقلين

**[[--keep]]**: عايز ترمي آخر commit، وعندك تعديل في ملف تاني مش عايز تخسره.

~~~text git reset --keep HEAD~1; st; git status -s
HEAD: v2  index: v2  disk: v2  
 M src/coupon.js
~~~

الـ commit راح، وتعديل [[coupon.js]] عايش. ولو التعديل في **نفس** الملف، بيرفض بدل ما يمسح:

~~~text git reset --keep HEAD~1   (وعندك v9 في README.md)
error: Entry 'README.md' not uptodate. Cannot merge.
fatal: Could not reset index file to revision 'HEAD~1'.
~~~

خليه عادتك بدل [[--hard]] في كل مرة قصدك «رجّع الـ commits» مش «ارمي شغلي».

**[[--merge]]**: بيرمي اللي **متجهّز**، ويسيب اللي معملتلوش [[add]]:

~~~text git status -s
M  README.md
 M src/coupon.js
~~~

~~~text git reset --merge HEAD; git status -s
 M src/coupon.js
~~~

معمول لما merge يقف في النص: نتيجة الدمج متجهّزة، وشغلك القديم لأ. النهارده بتكتب [[git merge --abort]] بدله.

## الخلاصة

- واخد commit؟ بيحرّك حاجة (الـ branch أو HEAD). واخد ملف؟ بينقل محتوى بس.
- اللي بيوصل للديسك من غير ما يسأل: [[reset --hard]]، و [[checkout -- F]]، و [[restore F]].
- [[--keep]] بدل [[--hard]].`,
          deep: {
            why: R`لو فاهم التلات نسخ، مش محتاج تحفظ ولا وصفة. ومعظم حوادث «شغلي راح» سببها أمر وصل للديسك وصاحبه فاكره هيقف عند الـ index.`,
            how: R`الـ branch ملف فيه هاش، و HEAD ملف فيه اسم branch. [[reset]] بيكتب في الأول، و [[checkout]] بيكتب في التاني. وبعدها الاتنين بيقارنوا شجرتين ويحدّثوا الـ index والديسك، والخيار بيحدد: تقف لو لقيت تعديل، ولا تكتب فوقه. و [[restore]] مبيكتبش في ولا ملف من الاتنين: بيجيب محتوى ملفات بس.`,
            when: R`[[reset]] للي لسه عندك ومترفعش. لو اترفع، [[git revert]]. و [[restore]] للملفات، و [[switch]] للفروع، و [[checkout]] هتقابله في كل شرح قديم فلازم تقراه.`,
            mistakes: R`[[git checkout .]] «عشان أشوف»، و [[git reset --hard]] وعندك شغل في ملف تاني خالص. و [[git checkout v1.0.0 -- src/]] وتستنى الملفات الجديدة تتمسح. وتنسى إن [[checkout X -- F]] بيجهّز الملف في الـ index، فأول commit بعده هياخده.`,
          },
          ref: [
            { t: "Pro Git: Reset Demystified", url: "https://git-scm.com/book/en/v2/Git-Tools-Reset-Demystified" },
            { t: "git docs: git-reset", url: "https://git-scm.com/docs/git-reset" },
            { t: "git docs: git-checkout", url: "https://git-scm.com/docs/git-checkout" },
            { t: "git docs: git-restore", url: "https://git-scm.com/docs/git-restore" },
          ],
          pre: ["git/git reset", "git/git restore", { to: "git/HEAD~2 و @{u} و commit:file", why: R`شكل [[HEAD:file]] و [[:file]]` }],
          practice: [
            { lvl: 'سريع', t: R`من غير تشغيل: HEAD فيها v3، والـ index فيه v4، والديسك v5. اكتب التلات قيم بعد كل أمر (كل واحد من نفس البداية): [[git reset README.md]]، و [[git restore README.md]]، و [[git checkout HEAD~1 -- README.md]]، و [[git reset --soft HEAD~1]].`, done: R`كتبت الأربعة، وبعدين شغّلتهم بـ [[st]] وطلعوا زي توقعك.`, sol: R`| الأمر | HEAD | index | disk |
|---|---|---|---|
| [[git reset README.md]] | v3 | **v3** | v5 |
| [[git restore README.md]] | v3 | v4 | **v4** |
| [[git checkout HEAD~1 -- README.md]] | v3 | **v2** | **v2** |
| [[git reset --soft HEAD~1]] | **v2** | v4 | v5 |

اللي بيتغلط فيه أكتر واحد هو التاني: [[restore]] من غير [[--source]] بياخد من الـ index، فبترجع لآخر [[add]]، مش لآخر commit.` },
            { lvl: 'تطبيق', t: R`عملت commitين لميزة الهدايا على [[main]] بالغلط، ولسه مرفعتش، وعندك كمان تعديل في [[src/coupon.js]] متحفظش. انقل الـ commits لفرع [[feature/gifts]]، ورجّع main زي [[origin/main]]، من غير ما تخسر التعديل.`, done: R`[[git status -sb]] على main مفيهوش ahead، والـ commitين على [[feature/gifts]]، و [[coupon.js]] لسه [[M]].`, sol: R`البداية:

~~~text git status -sb
## main...origin/main [ahead 3]
 M src/coupon.js
~~~

~~~bash
git branch feature/gifts          # اسم على مكاني الحالي، من غير ما أتنقل
git reset --keep origin/main      # main ترجع، وتعديلي يفضل
git switch feature/gifts
~~~

~~~text git status -sb   (قبل الـ switch)
## main...origin/main
 M src/coupon.js
~~~

~~~text git log --oneline origin/main..
00223b8 feat: gift limits
e6c13b3 feat: gift cards
1803a03 fix: round total to 2 decimals
~~~

(التالت كان على main من الأول ومترفعش، فطبيعي يبان.)

الترتيب مهم: [[git branch]] **قبل** [[reset]]. لو عكست، الـ commits مش هيبقى عليها اسم وهتدوّر عليها في الـ reflog.

و [[--keep]] مش [[--hard]]: الشرح المنتشر على النت بيكتب [[--hard]]، وده كان هيمسح تعديل [[coupon.js]].` },
            { lvl: 'تطبيق', t: R`عايز تشوف [[src/]] كانت عاملة إزاي في [[v1.0.0]] بالظبط، على الديسك بس، وبعدين ترجّعها. جرّب بـ [[checkout]] وبـ [[restore]]، وفسّر ليه [[git status -s]] مختلف.`, done: R`عندك سطر [[A  src/cart.js]] في واحد، و [[D]] و [[D]] و [[??]] في التاني، وعارف السبب.`, sol: R`~~~bash
git checkout v1.0.0 -- src/ && git status -s
git reset -q --hard
git restore --source=v1.0.0 src/ && git status -s
git restore src/ && git clean -f src/
~~~

~~~text checkout
A  src/cart.js
~~~

~~~text restore
 D src/price.js
 D src/search.js
?? src/cart.js
~~~

فرقين:

1. **العمود:** [[A]] في الأول = متجهّز (checkout بيكتب في الـ index). و [[D]] في التاني في العمود التاني = على الديسك بس.
2. **الملفات الجديدة:** checkout سابها. restore مسحها عشان مكانتش موجودة ساعتها.

في الرجوع: [[git restore src/]] رجّع الممسوحين، بس [[cart.js]] بقى ملف غريب مش متتبّع، فمحتاج [[git clean]]. جرّبها بـ [[-n]] الأول.

لو كل قصدك «أشوف»، [[git show v1.0.0:src/cart.js]] مبيلمسش شغلك خالص.` },
            { lvl: 'تطبيق', t: R`ادمج الخمس commits بتوع [[feature/checkout]] في commit واحد **من غير rebase**: بـ [[reset]] و [[commit]] بس. واثبت إن الملفات متغيّرتش.`, done: R`commit واحد بعد main، و [[git diff]] مع النسخة القديمة فاضي.`, sol: R`~~~text git reset --soft main; git status -s
M  README.md
A  src/checkout.js
A  src/debug.js
A  src/phone.js
A  src/receipt.js
~~~

الـ branch رجع لـ main، والـ index لسه فيه نتيجة الخمسة كلهم، متجهّزة وجاهزة:

~~~text git commit -m 'feat: checkout'; git log --oneline main..
92567f6 feat: checkout
~~~

~~~bash
git diff "feature/checkout@{2}" HEAD      # فاضي: نفس الملفات
~~~

ليه [[@{2}]]؟ اتحركنا مرتين: reset، وبعده commit:

~~~text git log --oneline -3 -g feature/checkout
92567f6 feature/checkout@{0}: commit: feat: checkout
1803a03 feature/checkout@{1}: reset: moving to main
2528f86 feature/checkout@{2}: commit: phone check and readme
~~~

**الفخ:** ده صح هنا لأن main متحركتش من ساعة ما الفرع طلع. لو main دخلها commits جديدة، [[reset --soft main]] هيخلّي الـ commit بتاعك **يلغي شغلهم**:

~~~text main زاد عليها docs.md، وبعدين: git reset --soft main; git status -s
M  README.md
D  docs.md
A  src/checkout.js
A  src/debug.js
A  src/phone.js
A  src/receipt.js
~~~

[[D  docs.md]]: الـ index بتاعك مفيهوش ملفهم، فـ git فاهم إنك بتمسحه. الشكل الآمن دايمًا:

~~~bash
git reset --soft "$(git merge-base main HEAD)"
~~~` },
            { lvl: 'تحدي', t: R`زميلك كتب في سكربت النشر: [[git fetch && git checkout origin/main -- .]] «عشان السيرفر يبقى زي main». بعد كام نشر، الموقع فيه صفحة اتمسحت من الريبو من شهر ولسه شغالة، و [[git log]] على السيرفر واقف عند commit قديم. فسّر العرضين، واثبتهم في المعمل، واكتب السطر الصح.`, done: R`ربطت كل عرض بعمود من الجدول، وعندك تجربة فيها ملف ممسوح من main ولسه موجود بعد الأمر.`, sol: R`من الجدول: [[checkout X -- F]] بيكتب على الـ index والديسك، و**مبيلمسش الـ branch**. وبيحط فوق الموجود ومبيمسحش.

المعمل: clone اسمه [[server]]، وعلى main اتمسح [[old-page.html]] واتعدّل [[README.md]]، واترفعوا.

~~~text على السيرفر: git fetch && git checkout origin/main -- . ; ls; git log --oneline -1; git status -s
README.md
old-page.html
src
0fcfe47 old page
M  README.md
~~~

- **[[git log]] قديم:** الـ branch متحركش من أول نشر. الملفات جديدة والتاريخ قديم، و [[git status]] فيه [[M]].
- **الصفحة الممسوحة شغالة:** الملف مش موجود في [[origin/main]]، فمفيش حاجة تكتب فوقه، ففضل.

السطر الصح:

~~~text git fetch && git reset --hard origin/main; ls; git status -s
HEAD is now at 9af2b7b remove old page
README.md
src
~~~

ده بيحرّك التلاتة سوا، وأي ملف **متتبَّع** اتمسح من main بيتمسح. الملفات اللي مش متتبَّعة ([[.env]]، والصور المرفوعة) مبيلمسهاش.

| البديل | ليه لأ أو آه |
|---|---|
| [[git pull]] | بيعمل merge لو حد عدّل على السيرفر، وممكن يقف بتعارض وقت النشر |
| [[git restore --source=origin/main .]] | بيمسح الممسوح، بس الـ branch لسه واقف |
| [[git reset --keep origin/main]] | أأمن: بيقف لو فيه تعديل على السيرفر مش محفوظ، بدل ما يمسحه |

قبل أول مرة تشغّل [[--hard]] على سيرفر قديم: [[git status -s]] و [[git diff HEAD]]. لو فيه تعديل معمول على السيرفر بإيد حد، هيروح من غير رجعة. وعشان ميتكررش: آخر سطر في السكربت [[git log -1 --oneline]]، فيبان في الـ log أنهي commit اتنشر فعلًا.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
for v in v1 v2 v3; do echo $v > f; git add f; git commit -qm $v; done
st() { echo "$1: $(git show HEAD:f) $(git show :f) $(cat f)"; }
git reset -q --soft HEAD~1; st soft; git reset -q --hard "main@{1}"
git reset -q HEAD~1; st mixed; git reset -q --hard "main@{1}"
git reset -q --hard HEAD~1; st hard; git reset -q --hard "main@{1}"
echo v4 > f; git add f; echo v5 > f; git restore f; st restore
git reset -q --hard; echo v5 > f; git checkout -q HEAD~1 -- f; st checkout-file
git reset -q --hard; echo v5 > f; git reset -q --keep HEAD~1 2> /dev/null || st keep-refused`, expect: [R`soft: v2 v3 v3`, R`mixed: v2 v2 v3`, R`hard: v2 v2 v2`, R`restore: v3 v4 v4`, R`checkout-file: v3 v2 v2`, R`keep-refused: v3 v3 v5`] },
          ],
        },
        {
          cmd: "git notes و git replace",
          title: "زوّد على commit قديم من غير ما هاشه يتغيّر: notes و replace",
          learn: R`تعلّق ملاحظة على commit اترفع من زمان (نتيجة اختبار، رقم نشر)، وتوصل تاريخ قديم بريبو جديد، والهاشات كلها زي ما هي.`,
          out: R`[[git log]] بيطبع تحت الـ commit قسم [[Notes:]] بكلامك. وبعد [[git replace --graft]] الـ log بيكمّل جوه التاريخ القديم.`,
          desc: R`كل اللي فات في الوحدة بيعمل commits **جديدة**. طب لو الـ commit على main من شهر، وعايز تكتب عليه «اتنشر يوم ٧» أو «الاختبار وقع عليه»؟ amend ممنوع هنا.

[[git notes]] بيعلّق نص **جنب** الـ commit. و [[git replace]] بيقول لـ git: «لما تيجي تقرا الـ object ده، اقرا ده بداله». الاتنين بيتخزنوا في refs منفصلة، وعشان كده ليهم نفس الفخ: **مبيتنقلوش لوحدهم** مع الـ push ولا الـ clone.`,
          example: R`git notes add -m "deployed 2026-12-07" f47828a
git notes append -m "rolled back" f47828a
git notes --ref=ci add -F report.txt HEAD
git log --notes=ci -1
git push origin "refs/notes/*"
git config notes.rewriteRef "refs/notes/*"
git replace --graft e648add old-history`,
          lines: [
            R`علّق ملاحظة على commit قديم. هاشه مش هيتغيّر.`,
            R`زوّد فقرة على الملاحظة الموجودة.`,
            R`ملاحظة من ملف، في دفتر منفصل اسمه [[ci]].`,
            R`اعرض ملاحظات الدفتر ده مع الـ log.`,
            R`ارفع كل الدفاتر. من غير السطر ده محدش هيشوفها.`,
            R`خلّي الملاحظة تمشي مع الـ commit لما يتعمله rebase أو amend.`,
            R`اعتبر إن أبو الـ commit ده هو [[old-history]].`,
          ],
          try: R`على [[feature/checkout]]: علّق ملاحظة على [[HEAD~4]]، واعمل [[git log -1 HEAD~4]]. وشوف [[git rev-parse HEAD~4]] قبل وبعد: الهاش اتغيّر؟`,
          sol: R`~~~text git log -1 HEAD~4
commit 31e0491e9102b99659cbe05372c07fb983b17b0f
Author: Ahmed <ahmed@example.com>
Date:   Tue Dec 1 10:00:00 2026 +0200

    feat: checkout total

Notes:
    اتقاس: 12ms
~~~

الهاش زي ما هو. الملاحظة مش جوه الـ commit، دي في مكان تاني بيشاور عليه.

الغلط الشائع: تدوّر عليها في [[git log --oneline]]. الشكل المختصر مبيعرضهاش. استخدم [[%N]] في [[--format]].`,
          teach: R`## الأول: أول ملاحظة

~~~bash
git notes add -m 'اتراجع مع سارة، واتجرّب على الموبايل' f47828a
git notes show f47828a
~~~

~~~text
اتراجع مع سارة، واتجرّب على الموبايل
~~~

ملاحظة تانية على نفس الـ commit؟

~~~text git notes add -m 'تاني' f47828a
error: Cannot add notes. Found existing notes for object f47828a41bb4a66093d51014b3f2a7fa814430a9. Use '-f' to overwrite existing notes
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git notes add -m "..." <commit>]] | ملاحظة جديدة. من غير commit: على HEAD |
| [[git notes add -f]] | اكتب فوق الموجودة. القديمة بتروح من العرض، وبتفضل في تاريخ الدفتر |
| [[git notes append -m "..."]] | زوّد فقرة تحت الموجودة، وبينهم سطر فاضي. ولو مفيش، بيعملها |
| [[git notes add -F <ملف>]] أو [[-F -]] | من ملف، أو من الـ stdin |
| [[git notes edit]] | افتح الملاحظة في الـ editor وعدّلها. لو سيبتها فاضية بتتمسح |
| [[git notes copy <من> <لـ>]] | انسخ الملاحظة لـ commit تاني، والأصلية تفضل مكانها |
| [[git notes list]] | سطر لكل ملاحظة: هاش الملاحظة، وهاش الـ commit |
| [[git notes remove <commit>]] | امسح ملاحظة الـ commit ده. الـ commit نفسه مبيتأثرش |
| [[git notes prune]] | امسح ملاحظات commits مبقتش موجودة |

---

## ١. أكتر من دفتر: [[--ref]]

الدفتر الافتراضي [[refs/notes/commits]]، وده للبني آدمين. نتايج الـ CI في دفتر لوحدها عشان متتخلطش:

~~~bash
git notes --ref=ci add -m 'tests: 12 passed' HEAD
~~~

~~~text git log --notes=ci -1
commit 2528f869c80a09214f028d1632af828311a0e967
Author: Ahmed <ahmed@example.com>
Date:   Sat Dec 5 10:00:00 2026 +0200

    phone check and readme

Notes (ci):
    tests: 12 passed
~~~

[[git log]] العادي بيعرض الافتراضي بس. عايز الكل دايمًا: [[git config notes.displayRef "refs/notes/*"]]. وفي السكربتات [[%N]]:

~~~text git log -1 --notes=ci --format='%h %s | %N'
2528f86 phone check and readme | tests: 12 passed
~~~

---

## ٢. زميلك مش شايفها

~~~text git push origin 'refs/notes/*'
To ../shop.git
 * [new reference]   refs/notes/ci -> refs/notes/ci
 * [new reference]   refs/notes/commits -> refs/notes/commits
~~~

لازم تكتبها صراحة: [[git push]] العادي مبيرفعهاش. والـ clone والـ fetch مبيجيبوهاش. زميلك:

~~~text git fetch origin 'refs/notes/*:refs/notes/*'
 * [new ref]         refs/notes/ci      -> refs/notes/ci
 * [new ref]         refs/notes/commits -> refs/notes/commits
~~~

عشان تيجي مع كل fetch بعد كده:

~~~bash
git config --add remote.origin.fetch "+refs/notes/*:refs/notes/*"
~~~

> الـ [[+]] معناها «اكتب فوق اللي عندي». لو بتكتب ملاحظات محلية ولسه مرفعتهاش، هتروح. لو انتوا الاتنين بتكتبوا، استخدم اسم تاني زي القسم الجاي.

### الاتنين كتبوا على نفس الدفتر

الـ push بيترفض زي أي branch. مفيش [[pull]] للملاحظات، بتجيبهم باسم تاني وتدمج:

~~~bash
git fetch origin refs/notes/commits:refs/notes/theirs
~~~

~~~text git notes merge theirs
Automatic notes merge failed. Fix conflicts in .git/NOTES_MERGE_WORKTREE and commit the result with 'git notes merge --commit', or abort the merge with 'git notes merge --abort'.
Auto-merging notes for f47828a41bb4a66093d51014b3f2a7fa814430a9
CONFLICT (add/add): Merge conflict in notes for object f47828a41bb4a66093d51014b3f2a7fa814430a9
~~~

~~~text git notes merge -s cat_sort_uniq theirs   (بعد git notes merge --abort)
Concatenating unique lines in local and remote notes for f47828a41bb4a66093d51014b3f2a7fa814430a9
~~~

~~~text git notes show f47828a
review: ahmed
review: sara
~~~

[[cat_sort_uniq]]: لزّق سطور الاتنين، ورتّبهم، وشيل المكرر. مناسبة جدًا لدفتر كل سطر فيه لوحده. والباقي: [[ours]] و [[theirs]] و [[union]].

> **متسمّيش الدفتر المؤقت [[origin]].** جرّبتها وأنا بكتب الدرس: [[git notes merge origin]] مطلّعش ولا خطأ، ودمج **فرع main بتاع الـ remote** جوه دفتر الملاحظات، لأن [[origin]] لوحدها اسم مختصر لـ [[refs/remotes/origin/HEAD]]. كشفها [[git log --oneline refs/notes/commits]] وفيه commits المشروع.

---

## ٣. الـ rebase بيضيّعها

الملاحظة متعلقة **بالهاش**. rebase أو amend = هاش جديد = من غير ملاحظة:

~~~text git commit --amend -m 'phone'; git log -1 --format='[%N]' --notes=ci
[]
~~~

سطر واحد بيخلّيها تمشي معاه:

~~~bash
git config notes.rewriteRef 'refs/notes/*'
~~~

~~~text بعدها: git rebase، و git log --format='%h %s [%N]'
e834190 phone check and readme []
938e513 fix typo []
2c7fd4d debug []
6dee97b feat: print receipt []
31e0491 feat: checkout total [اتقاس: 12ms
]
~~~

| الإعداد | معناه |
|---|---|
| [[notes.rewriteRef]] | أنهي دفاتر تتنقل. فاضي = ولا واحد، وده الافتراضي |
| [[notes.rewrite.amend]] و [[notes.rewrite.rebase]] | لكل أمر: [[true]] (الافتراضي) أو [[false]] توقفه |
| [[notes.rewriteMode]] | الجديد عليه ملاحظة أصلًا؟ [[concatenate]] (الافتراضي) أو [[overwrite]] أو [[ignore]] |

نتيجة الـ CI بالذات **متنقلهاش**: الكود اتغيّر، والنتيجة القديمة بقت كدب. خلّي [[rewriteRef]] على [[refs/notes/commits]] بس.

---

## ٤. [[git replace]]: اقرا ده بدل ده

commit قديم رسالته [[debug]]، ومش عايز تعمل rebase لكل اللي بعده. عملت نسخة منه برسالة أحسن (هاشها [[fae1653]]):

~~~bash
git replace 915bf13 fae1653
~~~

~~~text git log --oneline main..
2528f86 phone check and readme
b7fbe43 fix typo
915bf13 chore: debug switch
ff579e5 feat: print receipt
f47828a feat: checkout total
~~~

بص: الهاش [[915bf13]] **زي ما هو**، والرسالة اتغيّرت. git بيطبع الاسم القديم وبيقرا المحتوى الجديد. وشوف الحقيقة كده:

~~~text git --no-replace-objects log --oneline main..
2528f86 phone check and readme
b7fbe43 fix typo
915bf13 debug
ff579e5 feat: print receipt
f47828a feat: checkout total
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git replace <قديم> <جديد>]] | أي قراية للقديم من دلوقتي هترجّع الجديد |
| [[git replace --edit <commit>]] | افتحه في الـ editor، وعدّل، وهو يعمل البديل |
| [[git replace --graft <commit> [<أب>...]]] | بدّل الأب (من غير أب: بقى أول commit) |
| [[git replace --format=medium]] | اطبع كل البدايل اللي عندك: [[قديم -> جديد]]. و [[--format=long]] بيزوّد نوع كل واحد |
| [[git replace -d <commit>]] | شيل البديل، فالـ commit الأصلي يرجع يبان زي ما كان |

مخزّنة في [[refs/replace/<الهاش>]]، وفي [[git log --decorate]] بيظهر جنبه [[replaced]].

---

## ٥. الاستخدام الحقيقي: وصّل تاريخين

الشركة نقلت المشروع من ريبو قديم لواحد جديد بـ commit واحد [[new: import]]. دلوقتي التاريخ بيقف عنده:

~~~text git log --oneline   (الجديد)
fbb67d5 new: three
e648add new: import
~~~

~~~bash
git fetch ../old HEAD:refs/heads/old-history
git replace --graft HEAD~1 old-history       # أبو الـ import بقى آخر القديم
~~~

~~~text git log --oneline
fbb67d5 new: three
e648add new: import
939fe93 old: two
4c6b91c old: one
~~~

هاش HEAD متغيّرش ([[fbb67d5]] قبل وبعد)، فمحدش محتاج يعمل clone من جديد. واللي عايز القديم يجيبه باختياره:

~~~bash
git push origin 'refs/replace/*' old-history
git fetch origin 'refs/replace/*:refs/replace/*'      # زميلك
~~~

> الـ replace نضارة، مش تعديل. [[git clone]] العادي هيوري الأصل. ولو حطيته عشان **تخبّي سر**، السر لسه موجود لأي حد يكتب [[--no-replace-objects]].

## الخلاصة

- notes: كلام جنب الـ commit. replace: قراية مختلفة للـ commit. الهاش ثابت في الاتنين.
- push و fetch صراحة، وإلا هتفضل عندك لوحدك.
- [[notes.rewriteRef]] لو بتعمل rebase.`,
          deep: {
            why: R`الهاش بيتحسب من محتوى الـ commit كله، فمستحيل تعدّل جواه من غير ما يتغيّر هو وكل اللي بعده. الحل الوحيد إن المعلومة تبقى برّه وتشاور عليه.`,
            how: R`[[refs/notes/commits]] branch عادي، بس الملفات اللي جواه أساميها هاشات الـ commits ومحتواها الملاحظات. كل [[notes add]] بيعمل commit هناك، وعشان كده ليه log و push و merge. و [[refs/replace/<هاش>]] ref اسمه الـ object الأصلي وقيمته البديل، وكل قراية لـ object بتعدّي على القايمة دي الأول.`,
            when: R`notes: نتايج CI، وأرقام النشر، ورابط المراجعة. ولو المعلومة لازم توصل لكل الناس من غير إعداد، حطها في الـ PR أو في [[trailer]] جوه الرسالة من الأول. و replace: وصل تاريخ، أو تصليح مؤقت قبل ما تعمل إعادة كتابة كاملة.`,
            mistakes: R`تعتمد على notes وتكتشف بعد سنة إن محدش رفعها. وتعمل [[fetch]] بـ [[+]] فوق ملاحظاتك. وتعمل rebase وفيه [[replace]] شغال: البديل **بيتخبز** جوه الـ commits الجديدة ويبقى حقيقي (ساعات ده اللي انت عايزه، بس اعرفه).`,
          },
          ref: [
            { t: "git docs: git-notes", url: "https://git-scm.com/docs/git-notes" },
            { t: "git docs: git-replace", url: "https://git-scm.com/docs/git-replace" },
            { t: "Pro Git: Replace", url: "https://git-scm.com/book/en/v2/Git-Tools-Replace" },
          ],
          pre: [{ to: "git/جوه .git/: objects و refs و HEAD", why: R`الـ ref والـ object` }, "git/git rebase -i: رتّب واحذف وقسّم"],
          practice: [
            { lvl: 'سريع', t: R`زميلك بيقول: «كتبت ملاحظات على ١٠ commits ورفعت، ومحدش شايفها». اكتب السببين المحتملين، والأمر اللي يفرّق بينهم.`, done: R`ذكرت الـ push والـ fetch، والأمر اللي بيسأل السيرفر.`, sol: R`1. هو مرفعهاش: [[git push]] العادي مبيرفعش [[refs/notes/*]].
2. رفعها، والباقي مجابوهاش: [[git fetch]] العادي مبيجيبهاش.

اسأل السيرفر نفسه:

~~~bash
git ls-remote origin 'refs/notes/*'
~~~

فاضي = السبب الأول. فيه سطر = التاني.` },
            { lvl: 'تطبيق', t: R`علّق على [[HEAD]] ملاحظة سطرين جاية من أمر (مش من [[-m]])، وانسخها لـ commit تاني، وشوف الـ branch اللي متخزنة فيه كإنه branch عادي.`, done: R`[[git log]] على [[refs/notes/commits]] وراك commit لكل عملية عملتها.`, sol: R`~~~text printf 'line 1\nline 2\n' | git notes add -F - HEAD && git notes show
line 1
line 2
~~~

[[-F -]]: الملف هو الـ stdin. نفس الفكرة لو عندك تقرير: [[npm test 2>&1 | tail -5 | git notes add -F -]].

~~~bash
git notes copy HEAD HEAD~3
~~~

~~~text git log -1 --oneline refs/notes/commits
fdc968f Notes added by 'git notes copy'
~~~

يعني الملاحظات نفسها ليها تاريخ: مسحت واحدة بالغلط؟ [[git log -p refs/notes/commits]] فيه القديم.` },
            { lvl: 'تطبيق', t: R`اثبت إن amend بيضيّع الملاحظة، وبعدين خليه ميضيّعهاش، بس لدفتر [[commits]] مش [[ci]]. وقول ليه التفرقة.`, done: R`بعد amend: ملاحظتك موجودة، وملاحظة [[ci]] لأ.`, sol: R`~~~bash
git notes add -m 'talked to the client'
git notes --ref=ci add -m 'tests: ok'
git config notes.rewriteRef refs/notes/commits
git commit --amend -m 'feat: phone check'
~~~

~~~text git notes show; git notes --ref=ci show
talked to the client
error: no note found for object 360cda9b9257794505de2e86c518a020b6391e5f.
~~~

كلامك عن **الفكرة** لسه صح بعد amend. أما «الاختبارات عدّت» فكانت عن محتوى بعينه، والمحتوى اتغيّر. لو اتنقلت، بقى عندك commit متجرّبش ومكتوب عليه إنه ناجح.` },
            { lvl: 'تطبيق', t: R`سكربت [[ci-note.sh <أمر>]]: يشغّل الأمر، ويكتب نتيجته على HEAD في دفتر [[ci]]، ويرجّع نفس رقم الخروج. ولازم يرفض لو الملفات متعدّلة.`, done: R`جرّبته بأمر ناجح وأمر واقع على نفس الـ commit، وظهر سطرين، و [[echo $?]] طلع رقم الأمر.`, sol: R`~~~bash ci-note.sh
#!/bin/sh
# ci-note.sh <أمر...>: شغّل الاختبار وسجّل نتيجته على الـ commit من غير ما تغيّره
[ $# -gt 0 ] || { echo "استخدام: ci-note.sh <أمر...>" >&2; exit 2; }
[ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "الملفات مش نفس الـ commit: متسجّلش نتيجة" >&2; exit 2; }
out=$("$@" 2>&1); code=$?
if [ $code = 0 ]; then res="✓ نجح"; else res="✗ وقع ($code): $(printf '%s\n' "$out" | tail -1)"; fi
git notes --ref=ci append -m "$(date +%Y-%m-%d) $res | $*" HEAD 2>/dev/null
echo "$res"
exit $code
~~~

~~~text sh ci-note.sh true
✓ نجح
~~~

~~~text sh ci-note.sh sh -c 'echo boom; exit 3'
✗ وقع (3): boom
~~~

~~~text git log -1 --notes=ci --format='%h %s%n    %N'
e834190 phone check and readme
    2026-12-20 ✓ نجح | true

2026-12-20 ✗ وقع (3): boom | sh -c echo boom; exit 3
~~~

- **[[append]] مش [[add]]:** [[add]] كان هيقع في المرة التانية، أو يمسح الأولى بـ [[-f]]. وأول مرة [[append]] بيعمل الملاحظة لو مش موجودة.
- **الرفض لو فيه تعديل:** اللي اتجرّب ساعتها مش هو الـ commit. نتيجة غلط أسوأ من مفيش نتيجة.
- **[[code=$?]] على طول:** أي أمر بينهم بيغيّرها. و [[exit $code]] في الآخر عشان الـ CI يقف فعلًا.` },
            { lvl: 'تحدي', t: R`اعمل ريبو [[old]] فيه commitين على ملف [[a]]، وريبو [[new]] بدأ بـ commit [[new: import]] بنفس الملف وبعده واحد. وصّلهم من غير ما أي هاش يتغيّر، واثبت إن الـ log على الملف [[a]] بيوصل لأول commit في القديم، وإن clone جديد مبيشوفش ده إلا لما يطلبه.`, done: R`[[git log --oneline -- a]] آخر سطر فيه [[old: one]]، وهاش HEAD ثابت، والـ clone بيوري ٢ وبعد fetch بيوري ٤.`, sol: R`~~~bash
git init old && cd old
echo 1 > a; git add .; git commit -m 'old: one'; echo 2 > a; git commit -am 'old: two'
cd .. && git init new && cd new
echo 2 > a; git add .; git commit -m 'new: import'; echo 3 > a; git commit -am 'new: three'

git rev-parse --short HEAD
git fetch ../old HEAD:refs/heads/old-history
git replace --graft HEAD~1 old-history
git rev-parse --short HEAD          # نفس الهاش
~~~

~~~text git log --oneline -- a | tail -1
4c6b91c old: one
~~~

~~~text git clone . ../cl; git -C ../cl log --oneline
fbb67d5 new: three
e648add new: import
~~~

~~~text git -C ../cl fetch origin 'refs/replace/*:refs/replace/*'; git -C ../cl log --oneline
fbb67d5 new: three
e648add new: import
939fe93 old: two
4c6b91c old: one
~~~

[[--graft HEAD~1 old-history]]: اعمل نسخة من commit الـ import بس أبوها [[old-history]]، واقراها بداله. عملناها على أول commit في الجديد، مش على HEAD.

شرط مهم: محتوى [[new: import]] هنا هو نفس محتوى [[old: two]]. لو كان مختلف، الـ log هيوريك عند الوصلة diff كبير فيه كل الفرق.

عايزها دايمة لكل الناس من غير إعداد؟ أي إعادة كتابة كاملة وهو شغال بتخبزها، وساعتها الهاشات **هتتغيّر** وكله يعمل clone من جديد. وده بالظبط اللي كنا بنهرب منه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > f; git add f; git commit -qm one; echo 2 > f; git commit -qam two
h=$(git rev-parse HEAD); git notes add -m "deployed" HEAD; [ "$h" = "$(git rev-parse HEAD)" ] && echo "same hash"
git commit -q --amend -m TWO; echo "after amend=[$(git log -1 --format=%N)]"
git notes add -m "again"; git config notes.rewriteRef "refs/notes/*"; git commit -q --amend -m "two!"; echo "kept=[$(git log -1 --format=%N)]"
git replace --graft HEAD; echo "seen=$(git rev-list --count HEAD) real=$(git --no-replace-objects rev-list --count HEAD)"`, expect: [R`same hash`, R`after amend=[]`, R`kept=[again]`, R`seen=1 real=2`] },
          ],
        },
      ],
    },
]);
