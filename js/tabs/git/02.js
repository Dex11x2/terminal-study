// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "Branches والـ remote",
      l: 2,
      n: R`الشغل على أكتر من خط في نفس الوقت، ومع أكتر من شخص: branch لكل حاجة، ودمج، وحل تعارض، ورفع وسحب من GitHub، و Pull Request من أوله لآخره`,
      time: R`حوالي ١٠ ساعات (٧ دروس، و ٣٦ تمرين، و ٦ مشاريع بحلولها)`,
      goal: [
        R`تعمل branch لكل ميزة، وتنقل بينهم من غير ما تضيّع تعديل، وترجّع branch اتمسحت بالغلط.`,
        R`تراجع إيه اللي هيدخل قبل الدمج، وتعرف الدمج هيطلع fast-forward ولا merge commit.`,
        R`تحل أي conflict وانت فاهم كل ناحية كانت عايزة إيه، وتتأكد إن مفيش علامات فضلت.`,
        R`تقرا رسالة [[push]] المرفوض وتعرف الخطوة الجاية، من غير [[--force]].`,
        R`تفتح Pull Request، وتصلّح بعد المراجعة، وتدمج، وتنضّف.`,
      ],
      use: {
        work: R`ده يومك في أي شركة: branch، و commits، و push، و PR، ومراجعة، ودمج. وغالبًا هيتطلب منك من أول أسبوع.`,
        cs: R`نسختين اتغيّروا كل واحدة لوحدها، ومطلوب نسخة واحدة: المقارنة بتبقى مع **آخر نقطة مشتركة**، مش مع بعض. دي فكرة الـ three-way merge، وهتقابلها تاني في أي نظام بيزامن بيانات بين جهازين.`,
        prog: R`هتكتب سكربت بيبدأ branch نضيفة، وسكربت بيقولك محتاج push ولا pull ولا الاتنين، وسكربت بيكتب مسودة الـ PR من شغلك، ومحاكاة لأسبوع فريق من ٣ بمصحّح بيفحص النتيجة.`,
      },
      lab: R`mkdir -p ~/lab/git2 && cd ~/lab/git2
# كل ده بيتجرّب على جهازك من غير GitHub: repo من نوع bare بيلعب دور السيرفر
bash two-devs.sh practice      # السكربت في أول مشروع تحت: سيرفر، وفولدر لأحمد، وفولدر لسارة
cd practice/ahmed
# درس ssh محتاج حساب GitHub. و gh محتاج repo تجربة على حسابك
# نواتج gh في التمارين طلعت من gh الحقيقي قدام سيرفر محلي بيقلّد GitHub، فأرقام الـ PRs واللينكات عندك هتختلف`,
      pre: [
        { to: "git/git add / commit", why: R`كل تمرين هنا بيبدأ بـ commit` },
        { to: "git/git log", why: R`[[git log --oneline --graph]] هو اللي بيوريك الـ branches` },
        { to: "git/git diff", why: R`مراجعة الشغل قبل الدمج` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[two-devs.sh]]: فريق من اتنين على جهازك`, what: R`عشان تتدرب على push المرفوض والـ conflict محتاج شخص تاني وسيرفر. سكربت بيعملك فولدر فيه سيرفر، ونسخة لأحمد، ونسخة لسارة، وكل واحد بـ commits باسمه. كل تمارين المستوى ده تنفع جواه. من دروس «git remote / push / pull» و «الـ conflicts».`, done: R`عملت نفس التعديل من الناحيتين، والـ push التاني اترفض، وحلّيته، والاتنين شايفين نفس التاريخ.`, ext: R`خليه ياخد أسامي الفريق: [[two-devs.sh practice ahmed sara mona]].`, sol: R`## الشكل النهائي

~~~text bash two-devs.sh practice
ready:
  server.git   plays GitHub
  ahmed/       his copy
  sara/        her copy
try: change the same line in both, commit, and push from both
~~~

## الكود

~~~bash two-devs.sh
#!/usr/bin/env bash
# two-devs.sh FOLDER: a place to practise team work on one machine: a server and two people
[ -n "$1" ] && [ ! -e "$1" ] || { echo "usage: two-devs.sh NEW_FOLDER"; exit 1; }
mkdir -p "$1" && cd "$1" || exit 1

git init -q --bare -b main server.git
for person in ahmed sara; do
  git clone -q server.git $person 2> /dev/null
  git -C $person config user.name $person
  git -C $person config user.email $person@example.com
done

cd ahmed || exit 1
printf '# Shop\n\nOpen from 9 to 5.\n' > README.md
git add . && git commit -qm "first version" && git push -q -u origin main
git -C ../sara pull -q origin main

cat <<'END'
ready:
  server.git   plays GitHub
  ahmed/       his copy
  sara/        her copy
try: change the same line in both, commit, and push from both
END
~~~

## الشرح

- **[[git init --bare]]:** repo من غير ملفات شغل، التاريخ بس. ده نوع الـ repo اللي بيقعد على السيرفر. لو السيرفر repo عادي وحد «واقف» على main فيه، الـ push على main هيترفض.
- **[[git -C $person]]:** نفّذ الأمر كأنك جوه الفولدر ده. أحسن من [[cd]] رايح جاي.
- **[[config user.name]] من غير [[--global]]:** الاسم للفولدر ده بس. إعداداتك الحقيقية متتلمسش، والـ log بيفرّق بين الاتنين.
- **[[2> /dev/null]]:** [[git clone]] بيحذّر إن الـ repo فاضي، وده متوقع هنا.
- **[[[ ! -e "$1" ] ]]:** لو الفولدر موجود، وقّف. تشغيله مرتين:

~~~text bash two-devs.sh practice (تاني)
usage: two-devs.sh NEW_FOLDER
~~~

## جرّبه: تعديل من الناحيتين

أحمد غيّر ميعاد الفتح ورفع. وسارة غيّرت ميعاد القفل في نفس السطر، ورفعت بعده:

~~~text في فولدر sara: git push
To /home/ahmed/lab/practice/server.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/ahmed/lab/practice/server.git'
~~~

~~~text git pull
From /home/ahmed/lab/practice/server
   284399c..68940e4  main       -> origin/main
Auto-merging README.md
CONFLICT (content): Merge conflict in README.md
Automatic merge failed; fix conflicts and then commit the result.
~~~

الصح فكرة الاتنين: من ١٠ لـ ٨.

~~~text printf '# Shop\n\nOpen from 10 to 8.\n' > README.md; git commit -am 'Merge: open 10 to 8'; git push; git log --oneline --graph
*   6e12740 Merge: open 10 to 8
|\
| * 68940e4 Open at 10
* | 4513535 Close at 8
|/
* 284399c first version
~~~

**الغلط الشائع:** لما الـ push يترفض، [[git push --force]]. ده كان هيمسح commit أحمد من السيرفر.` },
        { lvl: 'صغير', t: R`[[new-branch.sh]]: بداية نضيفة لأي شغل`, what: R`تكتب هتعمل إيه بالكلام، والسكربت يعمل branch باسم مظبوط من **آخر main على السيرفر**. ويرفض لو عندك شغل متحفظش، أو الـ branch موجودة. بيحل أشهر غلطتين: branch من main قديمة، وشغل على main نفسها. من دروس «git switch / branch» و «git remote / push / pull».`, done: R`[["Fix the cart total!"]] بقت [[fix/fix-the-cart-total]]، وبدأت من commit زميلك اللي لسه مسحبتوش.`, ext: R`لو معاك رقم تذكرة، خليه أول الاسم: [[fix/128-cart-total]].`, sol: R`## الشكل النهائي

سارة رفعت commit، وانت لسه معملتش pull:

~~~text bash new-branch.sh 'Fix the cart total!' fix
on fix/fix-the-cart-total, starting from: bf6b10f Sara was here
~~~

~~~text التلات رفضات
$ bash new-branch.sh 'Fix the cart total!' fix
fix/fix-the-cart-total is already here: git switch fix/fix-the-cart-total
$ bash new-branch.sh 'Search page'
save your work first (commit or stash):
 M README.md
$ bash new-branch.sh 'بحث'
usage: new-branch.sh "what I will do" [fix|feature|docs]   (English words)
~~~

## الكود

~~~bash new-branch.sh
#!/usr/bin/env bash
# new-branch.sh "what I will do" [fix|feature|docs]: a fresh branch from the newest main, with a clean name
words=$1 kind=$__{2:-feature}
name=$(echo "$words" | tr 'A-Z' 'a-z' | sed -e 's/[^a-z0-9]\{1,\}/-/g' -e 's/^-//' -e 's/-$//' | cut -c1-40)
[ -n "$name" ] || { echo "usage: new-branch.sh \"what I will do\" [fix|feature|docs]   (English words)"; exit 1; }
branch=$kind/$__{name%-}

[ -z "$(git status -s)" ] || { echo "save your work first (commit or stash):"; git status -s; exit 1; }
git show-ref --verify -q "refs/heads/$branch" && { echo "$branch is already here: git switch $branch"; exit 1; }
git fetch -q origin || { echo "cannot reach the server"; exit 1; }
git switch -q -c "$branch" --no-track origin/main && echo "on $branch, starting from: $(git log -1 --format='%h %s')"
~~~

## الشرح

- **سطر [[name=]]:** [[tr]] بتخلي الحروف صغيرة، وأول [[sed]] بتبدّل أي حاجة غير حرف أو رقم بشرطة واحدة، والاتنين اللي بعدها بيشيلوا الشرطة من الأول والآخر، و [[cut]] بتقص عند ٤٠ حرف.
- **كلام عربي:** مفيهوش حرف من a لـ z، فالاسم بيطلع فاضي والسكربت بيوقف. Git نفسه بيقبل أسامي عربي، بس بتتعب في اللينكات والترمنال.
- **[[$__{2:-feature}]]:** الكلمة التانية، ولو مش موجودة [[feature]].
- **[[git show-ref --verify -q]]:** بيسأل «الـ branch دي موجودة؟» ويرجع exit code من غير كلام.
- **[[origin/main]] بعد [[fetch]]:** مش لازم تروح main وتعمل pull الأول. بنبدأ من صورة السيرفر على طول.
- **[[--no-track]]:** من غيرها الـ branch الجديدة هتتربط بـ [[origin/main]]، و [[git pull]] جواها هيجيب main وانت مش واخد بالك.

**الغلط الشائع:** تعمل branch من branch تانية لسه متدمجتش. الـ PR بتاعك هيطلع فيه شغل الاتنين.` },
        { lvl: 'متوسط', t: R`[[sync.sh]]: أعمل push ولا pull؟`, what: R`أمر واحد بيسأل السيرفر ويقول الحالة بالكلام، ويعمل الآمن بس: لو ناقصك بس يسحب، ولو زيادة عندك بس يرفع، ولو الاتنين اتحركوا **يقف** ويقولك تبص على إيه. من دروس «git remote / push / pull» و «git merge».`, done: R`جرّبته في الخمس حالات جوه [[two-devs.sh]]، وكل حالة ليها رسالة، واللي محتاجة تدخّلك بترجع exit code غير صفر.`, ext: R`خليه يلف على كل الـ repos في فولدر ويطبع سطر لكل واحد.`, sol: R`## الشكل النهائي

~~~text مفيش جديد
main: 0 to push, 0 to pull, 0 files not committed
already the same
~~~

~~~text سارة رفعت، وانت معملتش حاجة
main: 0 to push, 1 to pull, 0 files not committed
pulled 1
~~~

~~~text انت عندك commit، وملف لسه متحفظش
main: 1 to push, 0 to pull, 1 files not committed
pushed 1
~~~

~~~text الاتنين اتحركوا
main: 1 to push, 1 to pull, 0 files not committed
both sides moved. Look first: git log --oneline --graph HEAD origin/main
then: git pull   (a merge), and git push
~~~

~~~text branch لسه مترفعتش
feature/x is not on the server yet: git push -u origin feature/x
~~~

## الكود

~~~bash sync.sh
#!/usr/bin/env bash
# sync.sh: one command for "am I up to date?". It only does the safe thing, and says what it did
branch=$(git branch --show-current)
[ -n "$branch" ] || { echo "you are not on a branch: git switch main"; exit 1; }
git fetch -q || { echo "cannot reach the server"; exit 1; }
server=$(git rev-parse --abbrev-ref '@{upstream}' 2> /dev/null) || { echo "$branch is not on the server yet: git push -u origin $branch"; exit 2; }

ahead=$(git rev-list --count "$server..HEAD") behind=$(git rev-list --count "HEAD..$server")
unsaved=$(git status -s | wc -l)
echo "$branch: $((ahead)) to push, $((behind)) to pull, $((unsaved)) files not committed"

if [ "$ahead" -gt 0 ] && [ "$behind" -gt 0 ]; then
  echo "both sides moved. Look first: git log --oneline --graph HEAD $server"
  echo "then: git pull   (a merge), and git push"
  exit 3
elif [ "$behind" -gt 0 ]; then git pull -q --ff-only && echo "pulled $((behind))"
elif [ "$ahead" -gt 0 ]; then git push -q && echo "pushed $((ahead))"
else echo "already the same"; fi
~~~

## الشرح

- **[[git fetch]] الأول:** من غيره الأرقام بتتحسب على آخر مرة كلمت السيرفر، وممكن تبقى من أسبوع.
- **[[@{upstream}]]:** الـ branch اللي على السيرفر المربوطة بالـ branch دي. لو مفيش، يبقى لسه مترفعتش.
- **[[git rev-list --count A..B]]:** عدد الـ commits اللي في B ومش في A. بنسأل مرتين، كل مرة من ناحية.
- **[[--ff-only]]:** «اسحب بس لو مفيش دمج حقيقي». احنا متأكدين إن مفيش، بس ده حزام أمان لو حاجة اتغيّرت في الثانية دي.
- **[[$((unsaved))]]:** [[wc -l]] على الماك بيحط مسافات قبل الرقم، والحساب بيشيلها.
- **exit 3 لما الاتنين يتحركوا:** أي سكربت تاني يقدر يعرف إن الموضوع محتاج بني آدم.

ليه بيقف في الحالة دي مع إن [[git pull]] كان ممكن ينجح؟ لأن ده قرار: ممكن يطلع conflict، وممكن زميلك يكون غيّر حاجة شغلك مبني عليها. بصّة على الـ graph قبلها بتاخد ٥ ثواني.` },
        { lvl: 'متوسط', t: R`[[pr-body.sh]]: مسودة الـ PR من شغلك`, what: R`أصعب حاجة في الـ PR إنك تكتب وصفه. سكربت بيجمع اللي على الـ branch فعلًا: الـ commits، والملفات، وطريقة الاختبار، وتحذيرات زي [[console.log]] منسية. وانت بتكمّل بدل ما تبدأ من صفحة بيضا. من دروس «gh pr» و «git diff».`, done: R`[[gh pr create --body-file]] أخد المسودة، و [[console.log]] اللي في الكود ظهر في قايمة المراجعة.`, ext: R`لو اسم الـ branch فيه رقم issue، زوّد سطر [[Closes #12]].`, sol: R`## الشكل النهائي

branch فيها commitين: كوبون، واختباره.

~~~text bash pr-body.sh
## What
- Add the SAVE10 coupon
- Test the coupon

## Files
    coupon.js           | 1 +
    test/coupon.test.js | 1 +

## How to test
- $__btnode --test$__bt

## Check before merge
- [ ] console.log or TODO left in the new lines
- [ ] I read the diff once myself
~~~

ولو مفيش حاجة تترفع:

~~~text على main
nothing on main that is not in origin/main
~~~

## الكود

~~~bash pr-body.sh
#!/usr/bin/env bash
# pr-body.sh [BASE]: a first draft of the pull request text, from what is really on this branch
base=$__{1:-origin/main} branch=$(git branch --show-current)
count=$(git rev-list --count "$base..HEAD") || exit 1
[ "$count" -gt 0 ] || { echo "nothing on $branch that is not in $base" >&2; exit 1; }
[ -z "$(git status -s)" ] || echo "note: files not committed are not part of the PR" >&2

echo "## What"
git log --reverse --format='- %s' "$base..HEAD"
echo
echo "## Files"
git diff --stat "$base...HEAD" | sed '$d; s/^/   /'
echo
echo "## How to test"
if git diff --name-only "$base...HEAD" | grep -q test; then echo "- \$__btnode --test\$__bt"; else echo "- TODO: no test file changed, so write the steps here"; fi
echo
echo "## Check before merge"
git diff "$base...HEAD" | grep -qE '^\+.*(console\.log|TODO|debugger)' && echo "- [ ] console.log or TODO left in the new lines"
git diff --name-only "$base...HEAD" | grep -qE '(^|/)package\.json$' && echo "- [ ] packages changed: run npm install"
echo "- [ ] I read the diff once myself"
~~~

## وبعدين

~~~text على branch تانية: bash pr-body.sh > ../body.md، وكمّل الناقص، وبعدين:
$ gh pr create --title 'Opening hours in the README' --body-file ../body.md
https://github.com/ahmed/shop/pull/5
~~~

المسودة اتكتبت **برا** الـ repo ([[../body.md]])، عشان متدخلش في [[git add .]] بالغلط.

## الشرح

- **[[log "$base..HEAD"]] نقطتين، و [[diff "$base...HEAD"]] تلاتة:** الأول commits الـ branch، والتاني تعديلاتها هي بس من غير اللي حصل في main.
- **[[>&2]]:** رسايل التحذير بتطلع على الشاشة، ومبتدخلش الملف لما تكتب [[> ../body.md]].
- **[[sed '$d; s/^/   /']]:** امسح آخر سطر (المجموع)، وزوّد مسافات قدام الباقي. أي سطر قدامه ٤ مسافات Markdown بيعرضه زي ما هو.
- **[[^\+.*console\.log]]:** السطور **الجديدة** بس. [[console.log]] قديمة مش ذنب الـ PR ده.
- **«How to test»:** لو فيه ملف اختبار اتغيّر، بيكتب الأمر. لو مفيش، بيكتب TODO، وده مقصود: السكربت مبيخمّنش خطوات.

**الغلط الشائع:** تبعت المسودة زي ما هي. «What» بيقول عملت إيه، واللي بيراجع محتاج كمان **ليه**. دي الجملة اللي لازم تكتبها انت.` },
        { lvl: 'كبير', t: R`أسبوع في فريق: كافيه نور`, what: R`أحمد ومنى وسارة بيشتغلوا على منيو كافيه. اعمل الأسبوع كله بالأوامر على جهازك: ٣ branches في نفس الوقت، وتصليح عاجل في نص شغل (stash)، و conflict بين سعر ومشروب جديد بيتحل على الـ branch مش على main، ودمج بالترتيب، وتنضيف. وبعدين اكتب [[check-team.sh]] بيبص على السيرفر بس ويقول الأسبوع عدّى صح ولا لأ. من كل دروس المستوى.`, done: R`[[check-team.sh]] طبع ٨ [[ok]] على شغلك، وبيطلّع [[NO]] على سيرفر فيه علامات conflict و branch منسية.`, ext: R`اعملها بإيدك من غير السكربت: افتح ٣ ترمنالات، واحد لكل شخص، وامشي بالخطوات. وبعدين شغّل المصحّح.`, sol: R`## الشكل النهائي

~~~text bash team.sh week
95a9c5e Add lemonade to the menu
Auto-merging menu.txt
CONFLICT (content): Merge conflict in menu.txt
Automatic merge failed; fix conflicts and then commit the result.
~~~

أول سطر هو مراجعة أحمد لـ branch منى قبل الدمج. والـ conflict متوقع: سارة قابلته وحلّته.

~~~text bash check-team.sh week/cafe.git
ok    three people have commits
ok    three merges on main
ok    lemonade is on the menu
ok    coffee is 40, and written once
ok    the new phone number
ok    opening hours are complete
ok    no conflict marks in any file
ok    finished branches are gone
all good
~~~

~~~text اللي على السيرفر: menu.txt وبعده README.md
Tea 20
Coffee 40
Lemonade 30
# Nour Cafe

Phone: 0100 111 1111

A small cafe in Maadi.

Open from 9 to 11 at night.
~~~

~~~text مين عمل إيه، من الأقدم
d4e01b4 ahmed: Start the cafe menu
ea12790 sara: Raise the coffee price to 40
95a9c5e mona: Add lemonade to the menu
94cea34 ahmed: Fix the phone number
b19bb14 sara: Merge main: keep lemonade and the new price
f1c09e6 ahmed: Merge feature/cold-drinks
68e2f27 ahmed: Add the opening hours
4c2b411 ahmed: Merge feature/new-prices
d853ad8 ahmed: Merge feature/hours
~~~

## الكود

~~~bash team.sh
#!/usr/bin/env bash
# team.sh FOLDER: one week of a small team, as commands. Ahmed, Mona and Sara work on the cafe's menu
set -e
mkdir "$1"; cd "$1"; git init -q --bare -b main cafe.git
for p in ahmed mona sara; do
  git clone -q cafe.git $p 2> /dev/null; git -C $p config user.name $p; git -C $p config user.email $p@example.com
done
at() { cd "../$1"; }                             # sit at somebody's desk
cd ahmed

# 1. Ahmed starts the project
printf '# Nour Cafe\n\nPhone: 0100 000 0000\n\nA small cafe in Maadi.\n' > README.md
printf 'Tea 20\nCoffee 35\n' > menu.txt
echo .env > .gitignore
git add . && git commit -qm "Start the cafe menu" && git push -q -u origin main

# 2. Mona and Sara start from the same point, each on a branch
at mona; git pull -q origin main; git switch -q -c feature/cold-drinks
sed -i.bak 's/^Coffee 35$/Coffee 35\nLemonade 30/' menu.txt; rm menu.txt.bak
git commit -qam "Add lemonade to the menu"; git push -q -u origin feature/cold-drinks
at sara; git pull -q origin main; git switch -q -c feature/new-prices
sed -i.bak 's/^Coffee 35$/Coffee 40/' menu.txt; rm menu.txt.bak
git commit -qam "Raise the coffee price to 40"; git push -q -u origin feature/new-prices

# 3. Ahmed is in the middle of something when the phone number turns out to be wrong
at ahmed; git switch -q -c feature/hours; printf '\nOpen from 9 to' >> README.md
git stash push -q -m "half of the opening hours"
git switch -q main; sed -i.bak 's/0100 000 0000/0100 111 1111/' README.md; rm README.md.bak
git commit -qam "Fix the phone number" && git push -q
git switch -q feature/hours; git merge -q main; git stash pop > /dev/null
printf ' 11 at night.\n' >> README.md; git commit -qam "Add the opening hours"; git push -q -u origin feature/hours

# 4. Ahmed merges Mona's branch after looking at it
git switch -q main; git fetch -q
git log --oneline main..origin/feature/cold-drinks
git merge -q --no-ff -m "Merge feature/cold-drinks" origin/feature/cold-drinks && git push -q

# 5. Sara's branch conflicts now. She fixes it on her branch, not on main
at sara; git fetch -q
git merge origin/main || true
printf 'Tea 20\nCoffee 40\nLemonade 30\n' > menu.txt
git add menu.txt && git commit -qm "Merge main: keep lemonade and the new price" && git push -q

# 6. the last two merges, then clean up
at ahmed; git fetch -q
git merge -q --no-ff -m "Merge feature/new-prices" origin/feature/new-prices
git merge -q --no-ff -m "Merge feature/hours" feature/hours && git push -q
for b in cold-drinks new-prices hours; do git push -q origin --delete feature/$b; done
git branch -q -d feature/hours
~~~

~~~bash check-team.sh
#!/usr/bin/env bash
# check-team.sh cafe.git: did the week go well? Looks only at the server
g() { git --git-dir="$repo" "$@"; }
repo=$1 bad=0
check() { if [ "$2" = "$3" ] || { [ "$2" = "at least" ] && [ "$4" -ge "$3" ]; }; then echo "ok    $1"; else echo "NO    $1"; bad=$((bad + 1)); fi; }
file() { g show "main:$1" 2> /dev/null; }

check "three people have commits"             "at least" 3 "$(g log main --format=%an | sort -u | wc -l)"
check "three merges on main"                  "at least" 3 "$(g log main --merges --oneline | wc -l)"
check "lemonade is on the menu"               "$(file menu.txt | grep -c '^Lemonade 30$')" 1
check "coffee is 40, and written once"        "$(file menu.txt | grep '^Coffee')" "Coffee 40"
check "the new phone number"                  "$(file README.md | grep -c '0100 111 1111')" 1
check "opening hours are complete"            "$(file README.md | grep -c '^Open from 9 to 11 at night\.$')" 1
check "no conflict marks in any file"         "$(g grep -lE '^(<<<<<<<|>>>>>>>)' main | wc -l | tr -d ' ')" 0
check "finished branches are gone"            "$(g branch --format='%(refname:short)' | tr '\n' ' ')" "main "
[ "$bad" -eq 0 ] && echo "all good" || echo "$bad to fix"
[ "$bad" -eq 0 ]
~~~

## الشرح: ليه كل خطوة؟

- **خطوة ٢:** منى وسارة بدأوا من نفس الـ commit. منى زوّدت سطر تحت [[Coffee]]، وسارة غيّرت سطر [[Coffee]] نفسه. مكانين لازقين في بعض، فهيبقى فيه conflict لما التاني يدخل.
- **خطوة ٣:** أحمد عنده نص جملة. [[stash]]، ويصلّح الرقم على main، ويرجع. وقبل الـ [[pop]] بيعمل [[git merge main]] عشان الـ branch بتاعته يبقى فيها التصليح.
- **السطر [[A small cafe in Maadi.]] مش زينة.** أول نسخة من السكربت مكانش فيها، وسطر المواعيد كان تحت رقم التليفون على طول، فالـ [[stash pop]] طلّع conflict: تعديلين لازقين في بعض. سطر ثابت بينهم كان كفاية.
- **خطوة ٥ أهم خطوة:** الـ conflict اتحل على branch سارة. بتعمل [[merge origin/main]] **جوه** الـ branch، وتحل، وترفع. main متشوفش نص حل أبدًا، والدمج الأخير بيعدي نضيف.
- **[[|| true]] بعد [[merge]]:** [[set -e]] بتوقف السكربت عند أول أمر يفشل، والـ merge هنا متوقع يفشل.
- **[[--no-ff]]:** كل ميزة ليها merge commit باسمها، فالمصحّح يقدر يعدّهم.
- **[[sed -i.bak]] ومسح الـ [[.bak]]:** الشكل ده بيشتغل على لينكس والماك الاتنين.

## المصحّح

بيقرا من السيرفر بـ [[git show main:menu.txt]] من غير clone، لأن السيرفر هو النسخة اللي الكل شايفها. [[check]] بتاخد الاسم وحاجتين وبتقارنهم، أو [[at least]] ورقمين: الحد الأدنى، واللي لقيناه.

مصحّح بيقول [[ok]] دايمًا ملوش لازمة، فجرّبه على سيرفر متبوّظ بقصد: شخص واحد، وعلامات conflict في المنيو، و branch منسية:

~~~text bash check-team.sh bad/cafe.git
NO    three people have commits
NO    three merges on main
NO    lemonade is on the menu
NO    coffee is 40, and written once
ok    the new phone number
NO    opening hours are complete
NO    no conflict marks in any file
NO    finished branches are gone
7 to fix
~~~` },
        { lvl: 'فكرة', t: R`قايمة مشتركة بينك وبين صحابك`, what: R`كتب، أو أفلام، أو أماكن أكل: repo بتزوّدوا فيه كلكم بـ Pull Requests. انت اللي تقرر شكل الملفات وقواعد الدخول. فكّر في سؤال واحد قبل ما تبدأ: إيه اللي هيحصل لما اتنين يزوّدوا في نفس اليوم؟`, done: R`اتنين زوّدوا في نفس الوقت من غير conflict، وحد دخّل حاجة بـ PR وحد تاني وافق عليه.`, ext: R`صفحة HTML بتتعمل من الملفات وتتنشر على GitHub Pages.`, sol: R`## القرار الأول: ملف واحد ولا ملف لكل حاجة؟

أسهل شكل: [[list.md]] وكل واحد يزوّد سطر في الآخر. سارة زوّدت كتاب وأحمد زوّد كتاب:

~~~text git pull
From /home/ahmed/lab/books/server
   485c1b9..f16b597  main       -> origin/main
Auto-merging list.md
CONFLICT (content): Merge conflict in list.md
Automatic merge failed; fix conflicts and then commit the result.
~~~

أي اتنين يزوّدوا في نفس الوقت هيطلع conflict، لأن «آخر الملف» مكان واحد. بدّلناها بملف لكل كتاب:

~~~text نفس الموقف بالظبط، بملف لكل كتاب
From /home/ahmed/lab/books/server
   86611e1..7e3878f  main       -> origin/main
Merge made by the 'ort' strategy.
 books/refactoring.md | 4 ++++
 1 file changed, 4 insertions(+)
 create mode 100644 books/refactoring.md
~~~

مفيش تعارض، لأن كل واحد بيزوّد ملف جديد باسم مختلف.

## نسخة نموذجية

~~~text books/refactoring.md
title: Refactoring
by: Sara
stars: 5
why: small safe steps
~~~

الشكل الثابت ([[title:]] و [[stars:]]) بيخلي الترمنال يعرف يسأل:

~~~text كل الأسامي، وبعدين اللي واخد ٥ نجوم، وبعدين مين زوّد كام
$ grep -h '^title' books/* | sort
title: Clean Code
title: Refactoring
title: The Pragmatic Programmer
$ grep -l 'stars: 5' books/*
books/pragmatic-programmer.md
books/refactoring.md
$ git shortlog -sn HEAD -- books
     3	ahmed
     1	sara
~~~

~~~markdown README.md
# Books we liked

Want to add one?

1. git switch -c add/book-name
2. One file in books/, with the English name: clean-code.md
3. Four lines: title, by, stars (1 to 5), why
4. gh pr create --fill, and any other person approves it

The book is already here and you disagree?
Add a line "also: your name, your opinion". Do not change a friend's line.
~~~

## ليه التصميم ده؟

- **PR حتى لو الموضوع بسيط:** ده تدريب على شغل الفريق من غير ضغط. وزوّد صحابك من Settings › Collaborators.
- **كتاب لكل PR:** لو واحد عليه كلام، الباقي يدخل.
- **القاعدة الأخيرة:** الـ conflict بيحصل لما اتنين يعدّلوا نفس السطر، والقاعدة بتقلّل ده من الأصل.` },
      ],
      items: [
        {
          cmd: "git switch / branch",
          title: "اشتغل على فرع منفصل",
          desc: R`الـ branch خط شغل موازي: بتعمل فيه commits من غير ما تلمس main، ولما الشغل يخلص ويشتغل بتدمجه. كده main بيفضل دايمًا شغال، وكل ميزة أو إصلاح في branch باسمها، زي [[feature/login]] (الـ [[/]] جزء من الاسم، للتنظيم بس).

[[git branch]] لوحدها بتعرض الـ branches اللي عندك، والنجمة [[*]] جنب اللي انت عليها. [[git switch -c feature/login]] بتعمل branch جديدة من مكانك الحالي وتنقلك لها ([[-c]] يعني create)، و [[git switch main]] بترجّعك، وملفاتك بتتغير لنسخة الـ branch دي. [[-a]] بتعرض كمان الـ branches اللي على GitHub (بتبدأ بـ [[remotes/origin/]]). و [[branch -d]] بتمسح branch اتدمجت خلاص، وبترفض لو لسه متدمجتش.

قبل ما تعمل switch اعمل commit أو stash للتعديلات، وإلا هتمشي معاك أو Git هيرفض. وهتلاقي في شروحات قديمة [[git checkout]] بنفس المعنى.`,
          example: R`git branch
git switch -c feature/login
git switch main
git branch -a
git branch -d feature/login`,
          try: "اعمل branch، اعمل فيها commit، ارجع main ولاحظ إن التعديل مش موجود.",
          deep: {
            why: "عايز تشتغل على ميزة جديدة من غير ما تبوّظ النسخة الشغالة. الـ branch نسخة موازية من المشروع، تجرّب فيها براحتك، ولما تخلص تدمجها.",
            how: R`الـ branch في Git أبسط بكتير مما تتخيل: هو مجرد «اسم» بيشاور على commit معين. زي ورقة ملزوقة على صفحة في كتاب. مفيش نسخ ملفات ولا حاجة، عشان كده عمل branch بياخد جزء من الثانية.

وفيه مؤشر خاص اسمه [[HEAD]]، وده بيقول انت واقف فين دلوقتي. لما تعمل commit جديد، الـ branch اللي انت عليها بتتحرك لقدام وتشاور على الـ commit الجديد، والـ branches التانية بتفضل مكانها.

[[git switch branch]] بيحرّك [[HEAD]] للـ branch دي، ويغيّر ملفاتك على الجهاز عشان تبقى زي آخر commit فيها. و [[switch -c]] بيعمل branch جديدة من مكانك الحالي ويروح لها.

هتلاقي في شروحات قديمة [[git checkout]] بيعمل نفس الحاجة، بس [[switch]] أحدث وأوضح.`,
            when: "كل ميزة أو إصلاح في branch لوحدها: [[feature/login]] أو [[fix/cart-total]]. و main تفضل دايمًا شغالة وجاهزة تترفع.",
            mistakes: "تنقل branch وعندك تعديلات مش محفوظة: Git ممكن يرفض، أو ياخد التعديلات معاك للـ branch التانية وتتلخبط. اعمل commit أو stash الأول. ومسح branch معملتهاش merge: [[-d]] هيرفض ويحميك، إنما [[-D]] الكابيتال هيمسح غصب."
          },
          teach: R`## الأول: الـ branch مجرد اسم بيشاور على commit

الـ branch مش نسخة من الملفات. هي ورقة صغيرة جوه [[.git/refs/heads/]] مكتوب فيها hash آخر commit فيها. ومعاها [[HEAD]]: مؤشر بيقول انت واقف على أنهي branch. لما تعمل commit، الـ branch اللي عليها [[HEAD]] بتتحرك للـ commit الجديد، والباقي بيفضل مكانه. الناتج تحت من repo تجربة على ويندوز (Git 2.56)، ونفس الأوامر في أي ترمنال وعلى لينكس.

---

## ١. [[git branch]]

~~~text الناتج في repo فيه commit واحد
* main
~~~

قايمة الـ branches، و [[*]] جنب اللي انت عليها.

---

## ٢. [[git switch -c feature/login]]

| الحتة | معناها |
|---|---|
| [[switch]] | انقل لـ branch |
| [[-c]] | create: اعملها الأول، من المكان اللي انت فيه دلوقتي |
| [[feature/login]] | الاسم. الـ [[/]] جزء من الاسم للتنظيم بس |

~~~text الناتج
Switched to a new branch 'feature/login'
~~~

وبعدين commit عليها:

~~~text echo login > login.js && git add login.js && git commit -m "add login"
[feature/login 29e0271] add login
 1 file changed, 1 insertion(+)
 create mode 100644 login.js
~~~

لاحظ أول الناتج بقى [[feature/login]] مش [[main]].

---

## ٣. [[git switch main]]

~~~text الناتج
Switched to branch 'main'
~~~

~~~text ls
index.js
~~~

~~~text git branch
  feature/login
* main
~~~

[[login.js]] اختفى من الفولدر! مااتمسحش: Git غيّر ملفاتك لشكل آخر commit في main، و main عمرها ما شافت [[login.js]]. ارجع لـ feature/login هتلاقيه.

### لو عندك تعديلات مش محفوظة

جرّبت الحالتين:

~~~text تعديل في ملف مش مختلف بين الـ branchين
Switched to branch 'feature/login'
M	index.js
~~~

التعديل **مشي معاك** للـ branch التانية ([[M]] = modified)، لأنه مش متسجل في أي branch لسه.

~~~text تعديل في ملف مختلف بين الـ branchين
error: Your local changes to the following files would be overwritten by checkout:
	login.js
Please commit your changes or stash them before you switch branches.
Aborting
~~~

هنا Git رفض عشان ميضيّعش شغلك. الحل commit أو [[git stash]].

---

## ٤. [[git branch -a]]

[[-a]] (all): كمان الـ branches اللي على الـ remote. جرّبته بـ remote محلي اسمه origin (بدل GitHub):

~~~text الناتج
  feature/login
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/feature/login
  remotes/origin/main
~~~

اللي بيبدأ بـ [[remotes/origin/]] نسخة Git فاكرها من آخر مرة كلّم الـ remote، مش branch تشتغل عليها مباشرة. و [[origin/HEAD -> origin/main]] يعني الـ branch الأساسية هناك main.

---

## ٥. [[git branch -d feature/login]]

[[-d]] (delete) بيمسح الاسم بس، والـ commits بتفضل لو branch تانية فيها. قبل الدمج:

~~~text الناتج
error: the branch 'feature/login' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D feature/login'
~~~

Git رافض لأن [[add login]] مش موجود في أي branch تانية، فلو مسحتها هيتوه. بعد [[git merge feature/login]] على main:

~~~text الناتج
Deleted branch feature/login (was 29e0271).
~~~

و [[-D]] الكابيتال بيمسح غصب من غير ما يسأل، فاستخدمه بس لو متأكد إنك مش عايز الشغل ده.

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git branch]] | يعرض، و [[*]] انت فين |
| [[git switch -c NAME]] | يعمل branch من مكانك ويروح لها |
| [[git switch NAME]] | يروح لـ branch موجودة ويغيّر الملفات لشكلها |
| [[git branch -a]] | ومعاهم اللي على الـ remote |
| [[git branch -d NAME]] | يمسح branch اتدمجت (و [[-D]] غصب) |

في الشروحات القديمة: [[git checkout -b NAME]] = [[git switch -c NAME]].`,
          lines: [
            "اعرض الـ branches، واللي عليها [[*]] انت فيها.",
            "اعمل branch جديدة ([[-c]] create) وروح لها.",
            R`ارجع لـ main. ملفاتك بتتبدّل لشكل main، واللي عملته على الـ branch مستنيك هناك.`,
            "اعرض كل الـ branches حتى اللي على GitHub ([[-a]] all).",
            "امسح branch خلصت ([[-d]] delete)."
          ],
          sol: R`[[git switch -c feature/login]] بيطبع [[Switched to a new branch 'feature/login']]. بعد الـ commit والرجوع بـ [[git switch main]]، [[ls]] مش هيوري الملف الجديد، و [[git branch]] بيوري الاتنين والنجمة جنب [[* main]].

الملف مااتمسحش: هو موجود في commit على الـ branch التاني بس. ارجع لها وهتلاقيه.

الغلط الشائع: تعدّل من غير commit وتعمل switch، فالتعديل يمشي معاك لـ main لأنه لسه مش متسجل في أي branch. أو Git يرفض بـ [[Your local changes ... would be overwritten]]: اعمل commit أو stash الأول.`,
          solCode: R`git switch -c feature/login
echo login > login.js && git add login.js && git commit -m "add login"
git switch main
ls
git branch`,
          ref: [
            { t: "Pro Git: Branches in a Nutshell", url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell" },
            { t: "git-scm: git-switch", url: "https://git-scm.com/docs/git-switch" },
            { t: "git-scm: git-branch", url: "https://git-scm.com/docs/git-branch" },
          ],
          pre: ["git/git add / commit", "git/git log"],
          practice: [
            { lvl: 'سريع', t: R`repo فيه [[a.txt]] و commit واحد على main. قبل ما تجرّب، اكتب: بعد السطرين دول، [[ls]] هيطبع إيه في كل مرة؟

~~~bash
git switch -c feature/login; echo form > login.html; git add .; git commit -m 'Add the login form'; ls
git switch main; ls
~~~`, done: R`توقّعك زي الناتج، وتعرف تقول [[login.html]] راح فين.`, sol: R`~~~text السطر الأول
Switched to a new branch 'feature/login'
a.txt
login.html
~~~

~~~text السطر التاني
Switched to branch 'main'
a.txt
~~~

[[login.html]] متمسحش. هو محفوظ في commit، والـ commit ده feature/login بس اللي بتشاور عليه. [[switch]] بيخلي الفولدر شبه آخر commit في الـ branch اللي رايحله، و main عمرها ما شافت الملف.

~~~text git branch -v
  feature/login d2bd7df Add the login form
* main          4685bf7 first
~~~

**الغلط الشائع:** تلاقي الملف «اختفى» فتكتبه من الأول. اسأل [[git branch]] الأول: انت واقف فين؟` },
            { lvl: 'تطبيق', t: R`كتبت اسم branch غلط: [[fature/serch]]. صلّح الاسم من غير ما تعمل branch جديدة، وامسح branch قديمة ملهاش لازمة اسمها [[old/idea]]. وبعدها جرّب تروح للاسم الغلط واقرا الرسالة.`, done: R`[[git branch]] فيه [[feature/search]] و [[main]] بس.`, sol: R`~~~text git branch -m fature/serch feature/search; git branch -d old/idea; git branch
Deleted branch old/idea (was ab0620b).
  feature/search
* main
~~~

[[-m]] يعني move: القديم وبعده الجديد. لو واقف على الـ branch نفسها اكتب الجديد بس: [[git branch -m feature/search]]. الـ commits زي ما هي، لأن اللي اتغيّر اسم الورقة اللي بتشاور عليهم.

[[(was ab0620b)]] آخر commit كانت بتشاور عليه. احتفظ بالرقم ده لو مسحت بالغلط (آخر تمرين هنا).

~~~text git switch feature/serch
fatal: invalid reference: feature/serch
~~~

[[invalid reference]] معناها غالبًا حاجة من اتنين: غلطة في الاسم، أو branch لسه منزلتش من السيرفر ([[git fetch]]).

لو الـ branch كانت اترفعت بالاسم الغلط، الاسم القديم هيفضل على GitHub لحد ما تمسحه من هناك.` },
            { lvl: 'تطبيق', t: R`سارة قالتلك «بصّ على branch اسمها [[fix/phone]]». كتبت [[git switch fix/phone]] وطلع خطأ. هاتها على جهازك، واثبت إنها مربوطة باللي على السيرفر.

محتاج سيرفر وشخصين؟ سكربت [[two-devs.sh]] في مشاريع الوحدة بيعملهم في ثانية.`, done: R`[[git branch -vv]] فيه [[[origin/fix/phone] ]] جنب [[fix/phone]].`, sol: R`~~~text git switch fix/phone
fatal: invalid reference: fix/phone
~~~

جهازك لسه ميعرفش إن سارة رفعت حاجة. Git مبيكلمش السيرفر غير لما تطلب:

~~~text git fetch; git branch -a
From /home/ahmed/lab/t/server
 * [new branch]      fix/phone  -> origin/fix/phone
* main
  remotes/origin/fix/phone
  remotes/origin/main
~~~

[[remotes/origin/fix/phone]] صورة عندك من اللي على السيرفر. دلوقتي نفس الأمر اللي فشل بينجح:

~~~text git switch fix/phone
Switched to a new branch 'fix/phone'
branch 'fix/phone' set up to track 'origin/fix/phone'.
~~~

~~~text git branch -vv
* fix/phone 21ffb2e [origin/fix/phone] Fix the phone
  main      683d118 [origin/main] first version
~~~

مكتبتش [[-c]]: لما الاسم مش موجود عندك وموجود على remote واحد، [[switch]] بيعمله ويربطه لوحده.

**الغلط الشائع:** [[git switch -c fix/phone]]. ده بيعمل branch جديدة **من مكانك انت** بنفس الاسم، وشغل سارة مش فيها.` },
            { lvl: 'تطبيق', t: R`اشتغلت ساعة وعملت commitين، وبعدين اكتشفت إنك على main مش على branch. لسه معملتش push. انقل الـ commitين لـ [[feature/search]] ورجّع main زي السيرفر، من غير ما تكتب الشغل تاني.

~~~text git status -sb
## main...origin/main [ahead 2]
~~~`, done: R`main على نفس commit السيرفر، و [[git log --oneline main..feature/search]] فيه الاتنين.`, sol: R`~~~text git switch -c feature/search; git branch -f main origin/main; git branch -v
Switched to a new branch 'feature/search'
branch 'main' set up to track 'origin/main'.
* feature/search a0158d8 Search: show results
  main           ab0620b first
~~~

~~~text git log --oneline main..feature/search
a0158d8 Search: show results
2a0d916 Start the search page
~~~

ليه اشتغلت؟ الـ branch اسم بيشاور على commit:

1. [[switch -c]] حطت اسم جديد على نفس المكان. دلوقتي الـ commitين ليهم اسمين.
2. [[branch -f main origin/main]] شالت ورقة main وحطتها على commit السيرفر. [[-f]] يعني force: انقل اسم موجود.

**الترتيب مهم:** لو نقلت main الأول، الـ commitين هيبقوا من غير اسم. وينفع بس عشان لسه **مرفعتش**. لو كانوا على السيرفر، زمايلك عندهم نسخة، وساعتها الحل [[git revert]].` },
            { lvl: 'تطبيق', t: R`عايز تروح [[feature/a]] و Git رفض:

~~~text git switch feature/a
error: Your local changes to the following files would be overwritten by checkout:
	index.html
Please commit your changes or stash them before you switch branches.
Aborting
~~~

اشرح ليه رفض، وروح وارجع من غير ما تخسر التعديل. وبعدين: عندك كمان ملف جديد اسمه [[new.txt]]، ليه ده مش في الرسالة؟`, done: R`رجعت main والتعديل في [[index.html]] لسه موجود.`, sol: R`[[index.html]] في feature/a غير اللي في main، وانت عدّلته من غير commit. لو Git نقلك، هيكتب نسخة feature/a فوق تعديلك ومفيش نسخة منه في أي حتة. فوقف قبل ما يلمس حاجة ([[Aborting]]).

عندك حلين: commit لو الشغل له معنى، أو stash لو نص شغل:

~~~text git stash; git switch feature/a; git switch main; git stash pop
Saved working directory and index state WIP on main: 230415a first
Switched to branch 'feature/a'
Switched to branch 'main'
~~~

بعد [[pop]] التعديل رجع في [[index.html]].

[[new.txt]] مش في الرسالة لأن مفيش ملف بالاسم ده في feature/a، فمفيش حاجة هتتكتب فوقه. بيمشي معاك:

~~~text git switch feature/a; git status -s
Switched to branch 'feature/a'
?? new.txt
~~~

**الغلط الشائع:** [[git switch -f]] عشان الرسالة تسكت. دي بترمي التعديل فعلًا.` },
            { lvl: 'تحدي', t: R`[[git branch -d idea]] رفضت. اعرف إيه اللي هيضيع لو مسحتها غصب، وامسحها، وبعدين غيّر رأيك ورجّعها من غير ما تكون كاتب أي رقم قبل المسح.`, done: R`[[git log --oneline main..idea]] قبل المسح وبعد الترجيع نفس السطرين.`, sol: R`~~~text git branch -d idea
error: the branch 'idea' is not fully merged.
If you are sure you want to delete it, run 'git branch -D idea'
~~~

[[not fully merged]] = فيها commits مش موجودة في الـ branch اللي انت عليها. مين هم؟

~~~text git log --oneline main..idea
9c5e3ff Layout: mobile
3d37d41 A different layout
~~~

[[main..idea]] = «اللي في idea ومش في main». ده السؤال اللي يتسأل قبل أي [[-D]]. لو السطرين مش فارقين:

~~~text git branch -D idea
Deleted branch idea (was 9c5e3ff).
~~~

Git بيكتب الـ hash في رسالة المسح نفسها. وده كل اللي محتاجه:

~~~text git branch idea 9c5e3ff; git log --oneline main..idea
9c5e3ff Layout: mobile
3d37d41 A different layout
~~~

المسح شال الاسم بس، والـ commits بتفضل جوه [[.git]] فترة (أسابيع في الإعدادات العادية). لو قفلت الترمنال والرقم راح، [[git reflog]] بيعرض كل الأماكن اللي وقفت عليها.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com; git config --global init.defaultBranch main
git init -q --bare o.git; git clone -q o.git shop 2>/dev/null; cd shop; echo 1 > a; git add .; git commit -qm first; git push -q -u origin main; echo 2 >> a; git commit -qam 'Start the search page'; git status -sb
git switch -q -c feature/search; git branch -f main origin/main >/dev/null; git log --format=%s main..feature/search; git switch -q main; cat a
echo mine > a; git switch feature/search 2>&1 | grep -c overwritten; git checkout -q a; git branch -d feature/search 2>&1 | grep -c 'not fully merged'`, expect: [R`## main...origin/main [ahead 1]
Start the search page
1
1
1`] },
          ],
        },
        {
          cmd: "git merge",
          title: "ادمج الـ branch",
          desc: R`الـ merge بياخد الـ commits اللي في branch ويدخّلها في branch تانية. القاعدة: تقف على الـ branch اللي هتستقبل (غالبًا main) بـ [[git switch main]]، وبعدين [[git merge feature/login]] يعني «هات اللي في feature/login هنا».

لو main متحركتش من ساعة ما عملت الـ branch، Git بيحرّك main لقدام بس، ودي اسمها fast-forward ومش بتعمل commit جديد. لو main اتغيرت هي كمان، Git بيعمل merge commit بيجمع الاتنين. ولو الاتنين عدّلوا نفس السطر بشكل مختلف، بيوقف بـ conflict (الدرس الجاي). و [[git log --oneline --graph]] بيرسم التاريخ بخطوط، فتشوف الدمج حصل إزاي.

بعد الدمج الـ branch القديمة ملهاش لازمة: [[git branch -d feature/login]]. وفي الفرق اللي بتشتغل على GitHub، الدمج غالبًا بيحصل من Pull Request مش من الترمنال، بس اللي بيحصل جوه هو هو.`,
          example: R`git switch main
git merge feature/login
git log --oneline --graph`,
          try: "ادمج الـ branch اللي عملتها في main.",
          deep: {
            why: "خلّصت الميزة في الـ branch بتاعتها، ودلوقتي عايزها في main.",
            how: R`بتقف على الـ branch اللي هتستقبل التعديلات (غالبًا main)، وبتقول [[git merge feature/login]].

وفيه حالتين:

لو main متغيرتش من ساعة ما عملت الـ branch، Git مش محتاج يعمل حاجة غير إنه يحرّك main لقدام تشاور على آخر commit في الـ feature. دي اسمها fast-forward، ومش بتعمل commit جديد.

لو main اتغيرت هي كمان (حد عمل فيها commits)، Git بيعمل commit جديد اسمه merge commit، ليه «أبّين»: آخر commit في main، وآخر commit في الـ feature، وبيجمع التعديلات من الاتنين.

ولو التعديلات في أماكن مختلفة من الملفات، Git بيجمعهم لوحده. لو الاتنين عدّلوا نفس السطور، Git مش هيعرف يختار، وده الـ conflict (الأمر اللي بعده).`,
            when: "كل ما تخلّص ميزة. وعلى GitHub غالبًا بتعمل ده من Pull Request بدل الترمنال، بس الفكرة هي هي.",
            mistakes: "إنك تعمل merge وانت واقف على الـ branch الغلط، فتدمج main جوه الـ feature بدل العكس. اتأكد بـ [[git status]] انت فين قبل الـ merge."
          },
          teach: R`## الأول: merge بيجيب شغل branch جوه branch تانية

القاعدة: تقف على الـ branch اللي **هتستقبل**، وتكتب اسم اللي **هتجيب منها**. والنتيجة واحدة من اتنين حسب main اتحركت ولا لأ. الناتج تحت من repo تجربة على ويندوز (Git 2.56)، ونفسه في أي ترمنال وعلى لينكس.

---

## ١. [[git switch main]]

تقف على main، لأنها اللي هتستقبل. لو نسيت الخطوة دي، هتدمج في المكان الغلط (تحت).

## ٢. [[git merge feature/login]]

«هات الـ commits اللي في feature/login ومش في main».

### الحالة الأولى: main متحركتش (fast-forward)

عملت feature/login من main، وعملت فيها commit، و main فضلت زي ما هي:

~~~text الناتج
Updating c7934ee..1cd77e1
Fast-forward
 login.js | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 login.js
~~~

| السطر | معناه |
|---|---|
| [[Updating c7934ee..1cd77e1]] | main كانت على [[c7934ee]] وهتبقى على [[1cd77e1]] |
| [[Fast-forward]] | مفيش دمج حقيقي: main اتنقلت لقدام بس |
| الباقي | الملفات اللي اتغيرت |

مفيش commit جديد اتعمل. main بقت بتشاور على نفس آخر commit في الـ feature.

### الحالة التانية: الاتنين اتحركوا (merge commit)

عملت feature/cart وفيها [[add cart]]، وفي نفس الوقت main خدت [[add readme]]:

~~~text git merge feature/cart --no-edit
Merge made by the 'ort' strategy.
 cart.js | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 cart.js
~~~

[[ort]] اسم الطريقة اللي Git بيدمج بيها (الافتراضية في Git الحديث)، مش حاجة تختارها. وهنا Git عمل commit جديد اسمه merge commit. و [[--no-edit]] معناها «خد رسالة الدمج الجاهزة». من غيره Git بيفتح المحرر برسالة [[Merge branch 'feature/cart']]: احفظ واقفل.

---

## ٣. [[git log --oneline --graph]]

~~~text بعد الحالة الأولى
* 1cd77e1 add login
* c7934ee init
~~~

خط مستقيم، كأن الشغل اتعمل على main من الأول.

~~~text بعد الحالة التانية
*   4873318 Merge branch 'feature/cart'
|\  
| * 175145c add cart
* | 9ebfe23 add readme
|/  
* 1cd77e1 add login
* c7934ee init
~~~

من تحت لفوق: الخط اتفرّع بعد [[1cd77e1]] ([[|/]])، وكل فرع فيه commit، وبعدين اتقابلوا في [[4873318]] ([[|\]]). الـ merge commit ليه أبّين بدل واحد:

~~~text git log -1 --format='%H%n%P'
48733181f9017d0f4385d8b6311166b18e6e5269
9ebfe236ccc71fbc0747398f41393e8978deaa95 175145c3ad147b174eb8fca0dc2e9eac8a14dff0
~~~

[[%H]] الـ hash، و [[%n]] سطر جديد، و [[%P]] الأبهات (parents): آخر commit في main وآخر commit في feature/cart.

---

## ٤. الغلطة المشهورة: الـ branch الغلط

لو انت واقف على feature/cart وكتبت [[git merge feature/cart]]:

~~~text الناتج
Already up to date.
~~~

دمجت الـ branch في نفسها. ولو كتبت [[git merge main]] وانت عليها، Git هيدخل main **جوه** الـ feature (العكس). عشان كده [[git status]] أو [[git branch]] قبل أي merge.

---

## الخلاصة

| | fast-forward | merge commit |
|---|---|---|
| إمتى | main متحركتش من ساعة التفرّع | الاتنين فيهم commits جديدة |
| commit جديد؟ | لأ | آه، بأبّين |
| الـ graph | خط مستقيم | فرعين بيتقابلوا |

وبعد الدمج: [[git branch -d feature/login]]، لأنها خلاص جوه main.`,
          lines: [
            "روح لـ main الأول، ده المكان اللي هتدمج فيه.",
            "هات تعديلات feature/login وادمجها هنا.",
            "اعرض التاريخ مرسوم وشوف الدمج."
          ],
          sol: R`لو main متحركش من ساعة ما عملت الـ branch، هيطبع [[Updating b5f32ec..6de874a]] و [[Fast-forward]] وأسماء الملفات. ده معناه إن Git نقل main لقدام بس من غير commit دمج، و [[git log --oneline --graph]] هيبان خط مستقيم.

لو main كان عليه commits جديدة، هيعمل commit دمج ويطبع [[Merge made by the 'ort' strategy.]]، والـ graph هيبان فيه فرعين بيتقابلوا.

الغلط الشائع: تعمل [[git merge feature/login]] وانت واقف على الـ feature نفسها، فيقول [[Already up to date.]]. لازم تقف على الفرع اللي عايز تدمج فيه (main) الأول.`,
          ref: [
            { t: "Pro Git: Basic Branching and Merging", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging" },
            { t: "git-scm: git-merge", url: "https://git-scm.com/docs/git-merge" },
            { t: "git-scm: gitrevisions (two dots and three dots)", url: "https://git-scm.com/docs/gitrevisions" },
          ],
          pre: ["git/git switch / branch"],
          practice: [
            { lvl: 'سريع', t: R`قول لكل حالة: fast-forward ولا merge commit؟

1. عملت [[f1]] من main، commit واحد فيها، و main متحركتش.
2. عملت [[f2]] من main، commit فيها، وبعدها commit على main.
3. زي رقم ١ بالظبط، بس الأمر [[git merge --no-ff f3]].`, done: R`تلات إجابات صح، وتعرف تشاور عليهم في [[git log --oneline --graph]].`, sol: R`~~~text ١. git merge f1
Updating ab0620b..a91c3fb
Fast-forward
 f1 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 f1
~~~

~~~text ٢. git merge f2 --no-edit
Merge made by the 'ort' strategy.
 f2 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 f2
~~~

~~~text ٣. git merge --no-ff --no-edit f3
Merge made by the 'ort' strategy.
 f3 | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 f3
~~~

~~~text git log --oneline --graph
*   cfb76f0 Merge branch 'f3'
|\
| * 32d4cb3 Add f3
|/
*   037f0a8 Merge branch 'f2'
|\
| * 8180a7f Add f2
* | 733430a Change a
|/
* a91c3fb Add f1
* ab0620b first
~~~

اقرا الرسمة من تحت لفوق: [[Add f1]] على نفس الخط، مفيش أثر إنها كانت branch (fast-forward). [[f2]] فيها خطين حقيقيين. و [[f3]] فيها لفّة صغيرة مع إن main متحركتش: دي [[--no-ff]].

إمتى [[--no-ff]]؟ لما تحب كل ميزة تبان كمجموعة واحدة في التاريخ، وتقدر تلغيها كلها بإلغاء الـ merge commit. زرار Merge العادي على GitHub بيعمل كده.` },
            { lvl: 'تطبيق', t: R`قبل ما تدمج [[feature/cart]] في main، راجعها من غير ما تروح لها: إيه الـ commits اللي هتدخل؟ وإيه الملفات اللي **هي** غيّرتها؟ main اتحركت كمان من بعدها، فخلي بالك من النقط.`, done: R`عندك قايمتين، ومفيهمش تعديل main نفسها.`, sol: R`~~~text git log --oneline main..feature/cart
a692fab Cart: remove an item
07bf559 Add the cart
~~~

~~~text git diff --stat main...feature/cart
 cart.js | 2 ++
 1 file changed, 2 insertions(+)
~~~

التلات نقط في [[diff]] = «اللي feature/cart غيّرته من ساعة ما خرجت من main». جرّب من غيرهم:

~~~text git diff --stat main feature/cart
 app.js  | 1 -
 cart.js | 2 ++
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~

[[app.js]] ظهر بسطر [[-]]، كأن feature/cart مسحت منه حاجة. هي ملمستوش: main هي اللي زوّدت سطر بعدها. المقارنة المباشرة بتخلط شغل الاتنين.

| عايز | اكتب |
|---|---|
| الـ commits اللي هتدخل | [[git log main..feature/cart]] (نقطتين) |
| تعديلات الـ branch بس | [[git diff main...feature/cart]] (تلاتة) |

صفحة Files changed في أي PR بتعرض التلات نقط.` },
            { lvl: 'تطبيق', t: R`كنت واقف على [[feature/x]] وكتبت [[git merge main]]، وقلت خلاص دمجت. زميلك بيقول main مفيهاش شغلك. إيه اللي حصل؟ اثبته بأمر، وكمّله صح.`, done: R`[[ls]] على main فيه ملف [[x]].`, sol: R`~~~text git merge main --no-edit (وانت على feature/x)
Merge made by the 'ort' strategy.
 a | 1 +
 1 file changed, 1 insertion(+)
~~~

دمجت في الاتجاه العكسي: شغل main دخل عندك، ومش شغلك اللي دخل main. [[merge]] دايمًا بيغيّر الـ branch **اللي انت واقف عليها**.

~~~text git branch --merged main; ls; git switch -q main; ls
  main
a
x
a
~~~

[[--merged main]] بيعرض الـ branches اللي كل شغلها جوه main. feature/x مش فيهم، وملف [[x]] موجود هناك ومش موجود في main (آخر سطر [[a]] بس).

~~~text git merge feature/x (وانت على main)
Updating ba6037c..3f146cd
Fast-forward
 x | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 x
~~~

الدمج الأول مكانش غلطة تتصلّح. تحديث الـ branch من main قبل ما ترجع عادة كويسة: أي مشكلة بتظهر على الـ branch مش على main. عشان كده الدمج التاني طلع Fast-forward.` },
            { lvl: 'تطبيق', t: R`دمجت [[feature/y]] (فيها ٣ commits) ولسه مرفعتش، واكتشفت إنها مش الـ branch الصح. ارجع بـ main لقبل الدمج، وقول ليه مينفعش تعمل كده بعد push.`, done: R`[[git log --oneline]] مفيهوش الـ merge، والـ branch لسه موجودة بشغلها.`, sol: R`~~~text git status -s; git log --oneline
0a3d1ce y: step 3
1195c28 y: step 2
ac04e9a y: step 1
ab0620b first
~~~

[[status]] فاضي، وده شرط: الأمر الجاي بيرمي أي تعديل متحفظش. والدمج هو آخر حاجة حصلت (fast-forward دخّل ٣ commits).

~~~text git reset --hard ORIG_HEAD; git log --oneline; git log --oneline main..feature/y
HEAD is now at ab0620b first
ab0620b first
0a3d1ce y: step 3
1195c28 y: step 2
ac04e9a y: step 1
~~~

قبل أي merge، Git بيكتب مكان الـ branch في اسم خاص: [[ORIG_HEAD]]. فالأمر معناه «رجّع main للمكان اللي كانت فيه قبل الدمج». الـ branch التانية متلمستش، لأن الدمج مغيّرش فيها حاجة.

هنا [[HEAD~1]] كان هيرجع commit واحد بس من التلاتة، عشان كده [[ORIG_HEAD]] أضمن.

**بعد push لأ:** زمايلك سحبوا الدمج، و main عندك هتبقى ناقصة عنهم، والـ push هيترفض. هناك الحل commit جديد بيلغي الدمج ([[git revert -m 1]])، وليه درس في «الدمج المتقدم».` },
            { lvl: 'تحدي', t: R`عندك ٣ branches جاهزة و [[test.sh]] بيقول المشروع سليم ولا لأ (المشروع ده: [[total.txt]] مينفعش يعدي ٣ سطور). اكتب [[merge-all.sh]] يدمجهم واحدة واحدة ويشغّل الاختبار بعد كل دمج، ويقف عند أول واحدة تكسر ويقول اسمها.`, done: R`وقف عند [[feature/two]]، و [[feature/three]] متدمجتش.`, sol: R`~~~bash merge-all.sh
#!/usr/bin/env bash
# merge-all.sh BRANCH...: merge one by one, test after each, and stop at the one that breaks
for b in "$@"; do
  git merge -q --no-ff -m "Merge $b" "$b" || { echo "conflict in $b: solve it, or git merge --abort"; exit 1; }
  if sh test.sh; then echo "ok      $b"
  else echo "BROKEN  $b (it is the last merge: git show --stat)"; exit 1; fi
done
~~~

~~~text bash merge-all.sh feature/one feature/two feature/three
ok      feature/one
BROKEN  feature/two (it is the last merge: git show --stat)
~~~

~~~text git log --oneline --graph --first-parent
* f98ef1a Merge feature/two
* c44e529 Merge feature/one
* 269597a first
~~~

- **[[for b in "$@"]]:** لف على كل اسم اتكتب بعد السكربت.
- **[[--no-ff -m]]:** كل ميزة تبقى merge commit باسمها، فتعرف تشيل واحدة لوحدها.
- **[[if sh test.sh]]:** الاختبار بيرجع صفر لو سليم. أي رقم تاني يبقى مكسور.

ليه مش ندمجهم كلهم ونختبر مرة؟ لأنك هتعرف إن فيه حاجة مكسورة ومش هتعرف مين. feature/two مفيهاش conflict، و Git قال إن الدمج تمام: الدمج النضيف مش دليل إن المشروع شغال.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com; git config --global init.defaultBranch main
git init -q shop; cd shop; echo a > app.js; git add .; git commit -qm first; git switch -q -c feature/cart; echo c > cart.js; git add .; git commit -qm 'Add the cart'; git switch -q main; echo b >> app.js; git commit -qam 'Fix the title'
git log --format=%s main..feature/cart; git diff --name-only main...feature/cart; echo --; git diff --name-only main feature/cart
git merge -q --no-edit feature/cart; git log -1 --format='%s %p' | wc -w; git branch --merged main | wc -l | tr -d ' '; git reset -q --hard ORIG_HEAD; git log -1 --format=%s`, expect: [R`Add the cart
cart.js
--
app.js
cart.js`, R`Fix the title`] },
          ],
        },
        {
          cmd: "الـ conflicts",
          title: "لما اتنين يعدّلوا نفس السطر",
          desc: "Git بيوقف ويحط الجزئين في الملف بين علامات [[<<<<<<<]] و [[=======]] و [[>>>>>>>]]. بتفتح الملف، تسيب الصح، تمسح العلامات، وبعدين add و commit. و [[merge --abort]] بيرجعك لقبل الـ merge لو اتلخبطت.",
          example: R`git merge feature/header
git status
code index.html
git add index.html
git commit
# أو قبل الـ commit، لو اتلخبطت، الغي الدمج كله:
git merge --abort`,
          try: "اعمل conflict بإيدك: عدّل نفس السطر في branchين مختلفين وادمجهم.",
          deep: {
            why: "لما اتنين (أو انت في branchين) يعدّلوا نفس السطر بطريقتين مختلفتين، Git مش هيقدر يعرف أنهي الصح. فبيوقف ويسيبلك القرار.",
            how: R`Git مبيبوّظش حاجة ولا بيضيّع شغل. بيوقف الـ merge في النص، ويحط الجزئين الاتنين جوه الملف، بين علامات:

[[<<<<<<< HEAD]] وبعدها نسختك (الـ branch اللي انت عليها). وبعدين [[=======]] كفاصل. وبعدها النسخة التانية، وفي الآخر [[>>>>>>> feature/header]].

دورك: تفتح الملف، وتقرر: تسيب نسختك، ولا التانية، ولا تجمع الاتنين بطريقة جديدة. وتمسح العلامات التلاتة كلها. VS Code بيسهّل ده جدًا، وبيحط زراير فوق كل conflict: Accept Current، أو Accept Incoming، أو Accept Both.

بعد ما تخلص كل الملفات، [[git add]] عشان تقول لـ Git «صلّحته»، وبعدين [[git commit]] يكمّل الـ merge.

ولو اتلخبطت ومش عارف تعمل إيه، [[git merge --abort]] بيرجّعك لقبل الـ merge بالظبط، كأن مفيش حاجة حصلت.`,
            when: "بيحصل كتير لما تشتغل مع فريق، أو لما branch تطوّل من غير ما تتدمج. وعشان تقلله: اعمل merge بدري وكتير، ومتسيبش branch أسابيع.",
            mistakes: R`إنك تنسى تمسح علامات [[<<<<<<<]] وتعمل commit، فالكود يبوظ. دوّر عليهم قبل الـ commit: [[grep -rn "<<<<<<<" .]]. والذعر: الـ conflict عادي جدًا، و [[--abort]] دايمًا موجود.`
          },
          teach: R`## الأول: conflict يعني Git مش عارف يختار

لو الـ branchين عدّلوا **نفس السطر** بشكلين مختلفين، Git مبيخمّنش. بيوقف الدمج في النص، ويكتب النسختين جوه الملف، ويستناك. محدش خسر حاجة. هنعمل conflict بإيدينا بالـ solCode، والناتج كله من ويندوز (Git 2.56)، ونفسه على لينكس.

---

## ١. نجهّز الـ conflict

~~~bash
echo '<h1>Shop</h1>' > index.html && git add . && git commit -m idx
git switch -c feature/header
echo '<h1>Shop Red</h1>' > index.html && git commit -am red
git switch main
echo '<h1>Shop Green</h1>' > index.html && git commit -am green
~~~

- العلامات [[' ']] حوالين الـ HTML عشان [[<]] و [[>]] ليهم معنى في الترمنال (توجيه)، وجوه علامات التنصيص بيبقوا كلام عادي.
- [[commit -am]]: [[-a]] اعمل add لكل ملف Git متابعه، و [[-m]] الرسالة. ينفع هنا لأن [[index.html]] متابع.

دلوقتي السطر الأول في main [[Shop Green]] وفي feature/header [[Shop Red]].

---

## ٢. [[git merge feature/header]]

~~~text الناتج
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
~~~

[[CONFLICT (content)]] يعني التعارض في محتوى الملف. والأمر رجع exit code [[1]].

## ٣. [[git status]]

~~~text الناتج
On branch main
You have unmerged paths.
  (fix conflicts and run "git commit")
  (use "git merge --abort" to abort the merge)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   index.html
~~~

[[Unmerged paths]] الملفات اللي فيها تعارض، و [[both modified]] يعني الـ branchين الاتنين عدّلوه. ولاحظ إن Git بيقولك الخطوتين: صلّح وبعدين commit، أو [[--abort]].

---

## ٤. [[code index.html]]: جوه الملف

[[code]] بيفتح الملف في VS Code. وده اللي هتلاقيه (بـ [[cat index.html]]):

~~~text index.html
<<<<<<< HEAD
<h1>Shop Green</h1>
=======
<h1>Shop Red</h1>
>>>>>>> feature/header
~~~

| العلامة | معناها |
|---|---|
| [[<<<<<<< HEAD]] | من هنا نسختك: الـ branch اللي انت واقف عليها (main) |
| [[=======]] | الفاصل |
| [[>>>>>>> feature/header]] | لحد هنا النسخة اللي جاية من الـ branch التانية |

مهمتك: تكتب الشكل النهائي اللي عايزه، وتمسح التلات علامات. ممكن تختار واحدة، أو تجمع، زي:

~~~text index.html بعد التصليح
<h1>Shop Red Green</h1>
~~~

في VS Code هتلاقي فوق التعارض زراير Accept Current Change (بتاعتك) و Accept Incoming Change (الجاية) و Accept Both Changes.

### اتأكد إنك مسحت كل العلامات

[[git diff --check]] بيدوّر على علامات منسية. جرّبته وأنا سايب [[=======]] بالغلط:

~~~text الناتج
index.html:2: leftover conflict marker
~~~

ورجع exit code [[2]]. ولما الملف نضيف مبيطبعش حاجة.

---

## ٥. [[git add index.html]] و [[git commit]]

[[add]] هنا معناها «صلّحت الملف ده». وبعدين [[git commit]] من غير رسالة بيفتح المحرر برسالة جاهزة؛ في الـ solCode استخدمنا [[--no-edit]] عشان ياخدها على طول:

~~~text git commit --no-edit
[main 923cac2] Merge branch 'feature/header'
~~~

~~~text git log --oneline --graph
*   923cac2 Merge branch 'feature/header'
|\  
| * c3c2eb1 red
* | 8030f3b green
|/  
* 5b5c3d0 idx
~~~

---

## ٦. [[git merge --abort]]: ارجع كأن مفيش حاجة حصلت

لو اتلخبطت، قبل الـ commit:

~~~text git merge --abort ثم cat index.html
<h1>Shop Green</h1>
~~~

الملف رجع نسخة main، و [[git status -s]] فاضي. وتقدر تعيد المحاولة وقت ما تحب.

---

## الخلاصة

1. [[git merge X]] يقول CONFLICT.
2. [[git status]]: مين الملفات.
3. افتح كل ملف، اكتب الصح، وامسح [[<<<<<<<]] و [[=======]] و [[>>>>>>>]].
4. [[git diff --check]]: مفيش علامة منسية.
5. [[git add FILE]] لكل ملف، وبعدين [[git commit]].

أو في أي لحظة قبل الـ commit: [[git merge --abort]].`,
          lines: [
            "جرب تدمج، و Git يوقف لو فيه تعارض.",
            "اعرف أنهي ملفات فيها تعارض.",
            "افتح الملف في VS Code وصلّحه.",
            "قول لـ Git إنك صلّحته.",
            R`كمّل الدمج: الـ commit ده هو الـ merge commit، ورسالته بتيجي جاهزة.`,
            "أو الغي الدمج كله وارجع زي ما كنت."
          ],
          sol: R`الـ merge بيطبع [[CONFLICT (content): Merge conflict in index.html]] و [[Automatic merge failed]]. و [[git status]] بيوري [[both modified: index.html]] تحت [[Unmerged paths]]. والملف فيه:

[[<<<<<<< HEAD]] وتحتها سطر main، و [[=======]]، وتحتها سطر الـ branch، و [[>>>>>>> feature/header]].

الحل: اكتب السطر اللي عايزه وامسح التلات علامات، وبعدين [[git add index.html]] و [[git commit --no-edit]]، والـ graph هيوري الفرعين اتقابلوا في [[Merge branch 'feature/header']]. الغلط الشائع: تنسى علامة زي [[=======]] جوه الملف وتعمل commit، فالموقع يبوظ. [[git diff --check]] قبل الـ add بيمسك العلامات المنسية.`,
          solCode: R`echo '<h1>Shop</h1>' > index.html && git add . && git commit -m idx
git switch -c feature/header
echo '<h1>Shop Red</h1>' > index.html && git commit -am red
git switch main
echo '<h1>Shop Green</h1>' > index.html && git commit -am green
git merge feature/header
cat index.html
echo '<h1>Shop Red Green</h1>' > index.html
git add index.html && git commit --no-edit
git log --oneline --graph`,
          ref: [
            { t: "Pro Git: Basic Merge Conflicts", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging#_basic_merge_conflicts" },
            { t: "git-scm: git-merge (how conflicts are presented)", url: "https://git-scm.com/docs/git-merge#_how_conflicts_are_presented" },
            { t: "GitHub Docs: Resolving a merge conflict using the command line", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/resolving-a-merge-conflict-using-the-command-line" },
          ],
          pre: ["git/git merge"],
          practice: [
            { lvl: 'سريع', t: R`اقرا الملف ده وجاوب: انت واقف على أنهي branch؟ أنهي سطر بتاعك؟ وأنهي سطر جاي؟ وبعدين اكتب النسخة اللي فيها فكرة الاتنين.

~~~text git merge feature/b; cat index.html
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
<h1>Nour Shop</h1>
=======
<h1>Online Shop</h1>
>>>>>>> feature/b
~~~`, done: R`الملف سطر واحد من غير أي علامات، والدمج خلص بـ commit.`, sol: R`| الجزء | معناه |
|---|---|
| من [[<<<<<<< HEAD]] لحد [[=======]] | نسخة الـ branch اللي انت واقف عليها (main): [[Nour Shop]] |
| من [[=======]] لحد [[>>>>>>> feature/b]] | النسخة اللي جاية: [[Online Shop]] |

واحد ضاف اسم المحل، والتاني ضاف كلمة Online. الصح مش نسخة من الاتنين، الصح [[Nour Online Shop]]:

~~~text printf '<h1>Nour Online Shop</h1>\n' > index.html; git add .; git commit -m '...'; git log --oneline --graph
*   b0b743d Merge feature/b: both words in the title
|\
| * d68ee03 Online title
* | 7a5dca1 Add the shop name
|/
* cb15524 first
~~~

عشان تعرف كل واحد كان **عايز** إيه مش بس كتب إيه، اسأل عن الـ commit: [[git log --oneline main..feature/b -- index.html]].` },
            { lvl: 'تطبيق', t: R`انت زوّدت Water في آخر [[menu.txt]] وزميلك زوّد Juice في نفس المكان. الاتنين مطلوبين. حل الـ conflict واثبت إن مفيش علامات فضلت.

~~~text cat menu.txt
Tea
Coffee
<<<<<<< HEAD
Water
=======
Juice
>>>>>>> feature/b
~~~`, done: R`المنيو فيها ٤ سطور، و [[git status]] نضيف.`, sol: R`هنا بالذات الحل «خد الاتنين»، يعني تمسح سطور العلامات التلاتة بس. في VS Code ده زرار [[Accept Both Changes]]. ومن الترمنال:

~~~text
$ sed -i '/^<<<<<<<\|^=======\|^>>>>>>>/d' menu.txt; cat menu.txt; git add menu.txt; git commit -m 'Merge: juice and water'; git status
Tea
Coffee
Water
Juice
On branch main
nothing to commit, working tree clean
~~~

([[sed -i]] كده على Git Bash ولينكس. على الماك: [[sed -i '']].)

Git اعتبرها conflict مع إنكم مغيّرتوش نفس الكلام: الاتنين كتبوا في **نفس المكان**، وهو ميعرفش مين قبل مين.

**الغلط الشائع:** تستخدم «خد الاتنين» في الكود من غير تفكير. سطرين [[const total = ...]] ورا بعض مش حل، ده error جديد.` },
            { lvl: 'تطبيق', t: R`conflict من غير علامات:

~~~text git merge feature/b
CONFLICT (modify/delete): help.js deleted in HEAD and modified in feature/b.  Version feature/b of help.js left in tree.
Automatic merge failed; fix conflicts and then commit the result.
~~~

افهم مين عمل إيه في [[help.js]] وليه، وقرّر، وكمّل الدمج.`, done: R`[[git status -s]] فاضي، وتعرف تقول القرار مبني على إيه.`, sol: R`[[modify/delete]]: ناحية مسحت الملف والناحية التانية عدّلته. مفيش سطور يتكتب حواليها علامات.

~~~text git status -s
DU help.js
~~~

[[D]] = عندك (main) ممسوح، و [[U]] = عندهم متعدّل. قبل ما تقرّر شوف الرسالتين:

~~~text cat help.js; git log --oneline -1 feature/b -- help.js; git log --oneline -1 main -- help.js
old
new
4a45fa5 Improve help
169ffe2 Remove help
~~~

| القرار | الأمر |
|---|---|
| يفضل ممسوح | [[git rm help.js]] |
| يفضل موجود بتعديله | [[git add help.js]] |

هنا الصفحة اتشالت بقرار، والتعديل كان على حاجة مبقتش موجودة:

~~~text git rm help.js; git commit -m 'Merge: help stays removed'; ls
app.js
~~~

لو الملف اتمسح لأن محتواه **اتنقل** لملف تاني، لازم تنقل التعديل هناك بإيدك، وإلا ضاع في سكات.` },
            { lvl: 'تطبيق', t: R`٣ ملفات فيها conflict. في [[a.css]] نسختك صح كلها، وفي [[b.css]] نسختهم صح كلها، و [[c.css]] محتاج إيدك. خلّصهم من غير ما تفتح الأولاني ولا التاني.`, done: R`[[git diff --name-only --diff-filter=U]] بقى فاضي بعد [[git add]].`, sol: R`~~~text git diff --name-only --diff-filter=U
a.css
b.css
c.css
~~~

[[U]] = unmerged. دي قايمة الشغل اللي باقي، وبتنقص كل ما تعمل [[git add]].

~~~text
$ git checkout --ours a.css; git checkout --theirs b.css; echo both > c.css; head a.css b.css c.css; git status -s
Updated 1 path from the index
Updated 1 path from the index
==> a.css <==
ours

==> b.css <==
theirs

==> c.css <==
both
UU a.css
UU b.css
UU c.css
~~~

[[--ours]] الـ branch اللي انت واقف عليها، و [[--theirs]] اللي جاية. لسه [[UU]] لأن Git مستني تقوله خلصت:

~~~text git add a.css b.css c.css; git commit -m 'Merge feature/b'; git status -sb
## main
~~~

**خد بالك من حاجتين:** [[--ours]] بياخد **الملف كله** من ناحيتك، حتى التعديلات التانية في الملف اللي مكانش فيها تعارض. وفي [[git rebase]] معنى الكلمتين بيتعكس.` },
            { lvl: 'تحدي', t: R`زميلك حل conflict وعمل commit، والموقع وقع. [[git status]] نضيف. لاقي السبب بأمر واحد في المشروع كله، وصلّحه، واكتب فحص ينفع يتشغّل قبل أي push.`, done: R`الفحص بيرجع exit code يفرّق بين «فيه علامات» و «نضيف».`, sol: R`~~~text git status -s; git grep -nE '^(<<<<<<<|=======|>>>>>>>)'
shop.js:1:<<<<<<< HEAD
shop.js:3:=======
shop.js:5:>>>>>>> feature/b
~~~

العلامات دخلت الـ commit. [[git add]] معناها «أنا صلّحته»، و Git بيصدّقك ومبيفتّش. [[git grep]] بيدوّر في الملفات المتابعة بس، فمش هيدخل [[node_modules]].

~~~text git show --stat --oneline HEAD
f71df95 Merge feature/b

 shop.js | 4 ++++
 1 file changed, 4 insertions(+)
~~~

صلّح السطر بـ commit جديد، وشغّل الفحص:

~~~text
$ printf 'price 12\n' > shop.js; git commit -am 'Remove conflict marks, price is 12'
$ git grep -cE '^(<<<<<<<|>>>>>>>)'; echo "code $?"
code 1
~~~

[[grep]] بيرجع 1 لما ميلاقيش حاجة، وهنا ده الخبر الحلو. فالفحص قبل الـ push:

~~~bash
if git grep -nE '^(<<<<<<<|>>>>>>>)'; then echo "conflict marks left"; else git push; fi
~~~

شيلت [[=======]] من الفحص لأنها بتيجي عادي في ملفات Markdown (خط تحت عنوان)، وهيبقى فيه إنذار كداب.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com; git config --global init.defaultBranch main; git config --global core.autocrlf false
git init -q shop; cd shop; for f in a.css b.css help.js; do echo 0 > $f; done; git add .; git commit -qm first; git switch -q -c feature/b; echo theirs > a.css; echo theirs > b.css; echo new >> help.js; git commit -qam b; git switch -q main; echo ours > a.css; echo ours > b.css; git rm -q help.js; git commit -qam m
git merge feature/b | grep -c CONFLICT; git status -s; git checkout -q --ours a.css; git checkout -q --theirs b.css; cat a.css b.css; git grep -cE '^(<<<<<<<|>>>>>>>)'; git rm -q help.js; git add .; git diff --name-only --diff-filter=U; git commit -qm merged; git status -sb`, expect: [R`3
UU a.css
UU b.css
DU help.js
ours
theirs
## main`] },
          ],
        },
        {
          cmd: "git remote / push / pull",
          title: "اربط بـ GitHub",
          desc: R`الـ remote عنوان لنسخة تانية من المشروع، غالبًا على GitHub، وليه اسم قصير. [[origin]] الاسم المتعارف عليه. كل اللي فات كان على جهازك بس، ومن هنا شغلك بيبقى ليه نسخة برا وبيوصل لزمايلك.

[[push]] بيرفع الـ commits (مش التعديلات اللي لسه متحفظتش). [[push -u]] أول مرة بتربط الـ branch بالـ remote، وبعد كده [[git push]] بس. [[fetch]] بينزّل الجديد من غير ما يدمجه فتبص عليه الأول، و [[pull]] بينزّل ويدمج في خطوة واحدة. لو زميلك رفع قبلك، الـ push بتاعك هيترفض لحد ما تعمل pull.`,
          example: R`git remote add origin git@github.com:USER/REPO.git
git remote -v
git push -u origin main
git fetch origin
git pull`,
          try: "اعمل repo فاضي على GitHub وارفعله الـ repo بتاع lab.",
          deep: {
            why: "الـ repo على جهازك بس. عشان تحفظه في مكان آمن، أو تشتغل مع فريق، أو تنزّله على السيرفر، محتاج نسخة على GitHub، وتزامن بينهم.",
            how: R`الـ remote اسم مختصر لعنوان repo تاني على النت، والاسم المتعارف عليه [[origin]].

[[git push]] بيرفع الـ commits الجديدة اللي عندك ومش على GitHub. و [[-u origin main]] أول مرة بيربط main عندك بـ main على GitHub، فبعد كده [[git push]] بس بتكفي.

[[git fetch]] بينزّل الـ commits الجديدة من GitHub، بس مش بيلمس ملفاتك ولا بيدمج. بيحطها جنب شغلك تبص عليها. و [[git pull]] بيعمل fetch وبعده merge على طول.

وحاجة مهمة: Git مش هيسمحلك تعمل push لو GitHub عليه commits انت معندكش (حد تاني رفع قبلك). هيقولك «rejected». الحل: [[git pull]] الأول تجيب اللي فاتك، وبعدين push.`,
            when: "push في آخر كل جلسة شغل على الأقل، عشان شغلك يبقى محفوظ بره جهازك. pull أول ما تبدأ تشتغل، خصوصًا مع فريق. وعلى السيرفر: pull عشان تجيب آخر نسخة من الموقع.",
            mistakes: "إنك تحل الـ «rejected» بـ [[git push --force]]. ده بيمسح شغل الناس التانية من GitHub. اعمل pull. ونسيان إن push بيرفع الـ commits بس، مش التعديلات اللي لسه معملتلهاش commit."
          },
          teach: R`## الأول: الـ remote = repo تاني بتزامن معاه

الـ remote عنوان repo تاني (غالبًا على GitHub) ليه اسم مختصر، والمتعارف عليه [[origin]]. عشان أجرّب كل الحالات من غير حساب GitHub، عملت repo «bare» على الجهاز يلعب دور GitHub: [[git init --bare server.git]]. الـ bare repo يعني repo من غير ملفات شغل، فيه التاريخ بس، وده بالظبط اللي GitHub شايله. وعملت clone تاني منه اسمه [[other]] يلعب دور زميلك. كل الناتج من ويندوز (Git 2.56) إلا اللي مكتوب عليه لينكس، والأوامر نفسها مع GitHub، الفرق إن الرابط هيبقى [[git@github.com:USER/REPO.git]].

---

## ١. [[git remote add origin URL]]

| الحتة | معناها |
|---|---|
| [[remote add]] | سجّل remote جديد |
| [[origin]] | الاسم اللي هتناديه بيه |
| [[URL]] | العنوان. في التجربة [[../server.git]] |

مبيطبعش حاجة، ومبيتصلش بأي حاجة لسه: بيكتب الاسم والعنوان في [[.git/config]] بس.

## ٢. [[git remote -v]]

[[-v]] (verbose) يوري العناوين:

~~~text الناتج
origin	../server.git (fetch)
origin	../server.git (push)
~~~

سطرين لأن ممكن (نادرًا) يبقى عنوان الجلب غير عنوان الرفع.

---

## ٣. [[git push -u origin main]]

| الحتة | معناها |
|---|---|
| [[push]] | ارفع الـ commits اللي عندي ومش هناك |
| [[origin]] | لفين |
| [[main]] | أنهي branch |
| [[-u]] | [[--set-upstream]]: افتكر إن main عندي مربوطة بـ main هناك |

~~~text الناتج
To ../server.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
~~~

[[main -> main]] يعني main عندي بقت main هناك. والسطر الأخير هو أثر [[-u]]: من هنا ورايح [[git push]] و [[git pull]] من غير أي حاجة بعدهم بيعرفوا يروحوا فين. و [[git status]] بقى يقول:

~~~text الناتج
On branch main
Your branch is up to date with 'origin/main'.
~~~

---

## ٤. [[git fetch origin]]

الزميل ([[other]]) رفع commit. [[fetch]] بيجيبه، بس **ميلمسش ملفاتك**:

~~~text الناتج
From ../server
   e482975..68f337e  main       -> origin/main
~~~

[[origin/main]] (نسخة Git من main اللي هناك) اتحركت من [[e482975]] لـ [[68f337e]]. و main بتاعتك لسه مكانها:

~~~text git status
On branch main
Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.
  (use "git pull" to update your local branch)
~~~

[[behind by 1 commit]] يعني ناقصك commit واحد، و [[can be fast-forwarded]] يعني مفيش تعارض، هتتحرك لقدام بس.

## ٥. [[git pull]]

[[pull]] = [[fetch]] وبعده دمج:

~~~text الناتج
Updating e482975..68f337e
Fast-forward
 b.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
~~~

ولو مفيش جديد: [[Already up to date.]]

---

## ٦. لما الـ push يترفض

الزميل رفع commit، وانت عملت commit عندك من غير pull:

~~~text git push
To ../server.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '../server.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
~~~

[[(fetch first)]] يعني هات اللي فاتك الأول. Git رافض لأن الـ push كان هيمسح commit الزميل. الحل [[git pull]]، وهنا الاتنين اتفرّعوا فبيعمل merge commit:

~~~text git pull --no-edit
From ../server
   68f337e..ec00f00  main       -> origin/main
Merge made by the 'ort' strategy.
 c.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 c.txt
~~~

~~~text git push
To ../server.git
   ec00f00..52f1bae  main -> main
~~~

(من غير [[--no-edit]] Git بيفتح المحرر لرسالة الدمج.) ده شغال لأن [[pull.rebase false]] متظبط (Git for Windows بيحطه لوحده). على أوبونتو من غير الإعداد ده، نفس الموقف بيوقف:

~~~text الناتج على لينكس
hint: You have divergent branches and need to specify how to reconcile them.
...
fatal: Need to specify how to reconcile divergent branches.
~~~

الحل في درس git config: [[git config --global pull.rebase false]].

---

## ٧. أغلاط الـ remote

~~~text git remote add origin تاني
error: remote origin already exists.
~~~

لو عايز تغيّر العنوان: [[git remote set-url origin URL_الجديد]].

---

## الخلاصة

| الأمر | بيعمل إيه | بيلمس ملفاتك؟ |
|---|---|---|
| [[git remote add origin URL]] | يسجّل العنوان | لأ |
| [[git push -u origin main]] | أول رفع، ويربط | لأ |
| [[git push]] | يرفع الجديد | لأ |
| [[git fetch]] | يجيب ويحدّث [[origin/main]] بس | لأ |
| [[git pull]] | fetch ودمج | آه |

[[rejected]] = اعمل [[git pull]] الأول، مش [[--force]].`,
          lines: [
            "اربط المشروع بـ repo على GitHub وسمّيه origin.",
            "اعرض الـ remotes المربوطة ([[-v]] verbose).",
            "ارفع main أول مرة، و [[-u]] يفتكر الربط عشان بعد كده تكتب [[git push]] بس.",
            "نزّل التعديلات الجديدة من غير ما تدمجها.",
            "نزّل وادمج على طول."
          ],
          sol: R`[[git remote -v]] بيطبع سطرين: [[origin git@github.com:USER/REPO.git (fetch)]] و [[(push)]]. وأول [[git push -u origin main]] بيطبع [[* [new branch] main -> main]] و [[branch 'main' set up to track 'origin/main']]. بعدها صفحة الـ repo على GitHub بتوري ملفاتك.

و [[git status]] بعد كده بيقول [[Your branch is up to date with 'origin/main']]، و [[git pull]] بيقول [[Already up to date.]].

الأغلاط الشائعة: [[Permission denied (publickey)]] يعني الـ ssh key مش متضاف (الدرس الجاي). و [[rejected ... (fetch first)]] يعني عملت الـ repo على GitHub ومعاه README، فاعمل [[git pull]] الأول وبعدين push. و [[error: remote origin already exists]] صلّحه بـ [[git remote set-url origin]].`,
          ref: [
            { t: "Pro Git: Working with Remotes", url: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes" },
            { t: "git-scm: git-push", url: "https://git-scm.com/docs/git-push" },
            { t: "git-scm: git-pull", url: "https://git-scm.com/docs/git-pull" },
            { t: "GitHub Docs: Dealing with non-fast-forward errors", url: "https://docs.github.com/en/get-started/using-git/dealing-with-non-fast-forward-errors" },
          ],
          pre: ["git/git switch / branch", "git/git merge"],
          practice: [
            { lvl: 'سريع', t: R`[[git status -sb]] أول سطر فيه بيقول حالتك مع السيرفر. قول لكل سطر: تكتب إيه بعده؟

~~~text
## main...origin/main
## main...origin/main [ahead 2]
## main...origin/main [behind 1]
## main...origin/main [ahead 1, behind 3]
## feature/x
~~~`, done: R`خمس إجابات، وعرفت ليه ممكن السطر يكون قديم.`, sol: R`| السطر | معناه | الأمر |
|---|---|---|
| من غير أقواس | زي السيرفر | ولا حاجة |
| [[ahead 2]] | عندك ٢ commits مش هناك | [[git push]] |
| [[behind 1]] | هناك commit مش عندك | [[git pull]] |
| [[ahead 1, behind 3]] | الاتنين اتحركوا | [[git pull]] (دمج)، وبعده [[git push]] |
| مفيش [[...origin]] | مش مربوطة، غالبًا لسه مترفعتش | [[git push -u origin feature/x]] |

**ليه ممكن يكون قديم؟** الأرقام بتتحسب على آخر مرة كلمت السيرفر، مش دلوقتي. [[git status]] مبيدخلش النت. اكتب [[git fetch]] الأول لو الإجابة مهمة.` },
            { lvl: 'تطبيق', t: R`سارة رفعت commit وانت عندك commit تاني. كتبت [[git push]]:

~~~text git push
To /home/ahmed/lab/t/server.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '/home/ahmed/lab/t/server.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
~~~

كمّل لحد ما شغل الاتنين يبقى على السيرفر.`, done: R`[[git log --oneline --graph]] فيه الـ commitين و merge commit، والـ push نجح.`, sol: R`[[fetch first]] = فيه حاجة على السيرفر انت مشوفتهاش. لو السيرفر قبل، commit سارة هيختفي.

~~~text git pull --no-edit
From /home/ahmed/lab/t/server
   bc7397c..17a9488  main       -> origin/main
Merge made by the 'ort' strategy.
 README.md | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

~~~text git push; git log --oneline --graph
To /home/ahmed/lab/t/server.git
   17a9488..5b659b6  main -> main
*   5b659b6 Merge branch 'main' of /home/ahmed/lab/t/server
|\
| * 17a9488 Open at 10
* | 73e2642 Add app.js
|/
* bc7397c first version
~~~

السطر [[17a9488..5b659b6]] بيقول main على السيرفر كانت فين وبقت فين.

لو أول [[git pull]] طلّع [[Need to specify how to reconcile divergent branches]]، Git بيسألك عايز دمج ولا rebase. للبداية: [[git config --global pull.rebase false]] (دمج)، مرة واحدة على الجهاز.

**الغلط الشائع:** [[git push --force]]. بيشتغل، وبيشيل شغل سارة من السيرفر، ومفيش رسالة بتحذّرك من كده.` },
            { lvl: 'تطبيق', t: R`أربع رسايل، اعمل كل واحدة بإيدك في فولدر تجربة وقول الحل:

1. [[No configured push destination]]
2. [[src refspec main does not match any]]
3. [[has no upstream branch]]
4. [[remote origin already exists]]`, done: R`طلّعت الأربعة، وبعد الأخيرة الـ push نجح.`, sol: R`**١. repo من غير remote:**

~~~text git push
fatal: No configured push destination.
Either specify the URL from the command-line or configure a remote repository using

    git remote add <name> <url>

and then push using the remote name

    git push <name>
~~~

الحل: [[git remote add origin URL]].

**٢. مفيش commits:**

~~~text git push -u origin main
error: src refspec main does not match any
error: failed to push some refs to '../o.git'
~~~

الـ branch مبتتولدش غير مع أول commit، فمفيش حاجة اسمها main تترفع. ونفس الرسالة بتطلع لو الـ branch عندك اسمها [[master]]. اسأل [[git branch]] و [[git log]]، واعمل أول commit.

**٣. أول push من غير [[-u]]:**

~~~text git push
fatal: The current branch main has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin main

To have this happen automatically for branches without a tracking
upstream, see 'push.autoSetupRemote' in 'git help config'.
~~~

الأمر الصح مكتوب في الرسالة. انسخه.

**٤. الاسم متاخد:**

~~~text git remote add origin ../o2.git
error: remote origin already exists.
~~~

بتحصل لما تمشي ورا تعليمات GitHub في repo عملته بـ [[clone]]. شوف مربوط بإيه بـ [[git remote -v]]. لو العنوان غلط: [[git remote set-url origin URL]].

~~~text وبعدها git push -u origin main
To ../o.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
~~~` },
            { lvl: 'تطبيق', t: R`الـ repo اتنقل لعنوان جديد. غيّر الـ remote وارفع، واثبت إن آخر commit وصل **من غير** ما تفتح المتصفح ولا تعمل clone.`, done: R`الـ hash من [[git ls-remote]] هو نفسه [[git rev-parse HEAD]].`, sol: R`~~~text git remote set-url origin ../new.git; git remote -v; git push -u origin main
origin	../new.git (fetch)
origin	../new.git (push)
To ../new.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
~~~

~~~text git ls-remote origin; git rev-parse HEAD
ab0620b27a757e65335fb84f2f7264405321c7a2	HEAD
ab0620b27a757e65335fb84f2f7264405321c7a2	refs/heads/main
ab0620b27a757e65335fb84f2f7264405321c7a2
~~~

[[ls-remote]] بيسأل السيرفر نفسه دلوقتي ومبينزّلش حاجة. التلات أرقام زي بعض = وصل. وينفع كمان كاختبار للعنوان قبل أي push: لو العنوان أو الصلاحية غلط هتعرف هنا.

على GitHub، لو غيّرت **اسم** الـ repo، العنوان القديم بيتحوّل للجديد لوحده. بس ظبّط الـ remote برضه، لأن التحويل بيقف لو اتعمل repo جديد بالاسم القديم (مكتوبة في وثائق GitHub).` },
            { lvl: 'تطبيق', t: R`عندك branch [[feature/menu]] فيها commitين لسه مترفعوش. قبل الرفع اعرض اللي هيترفع، وجرّب الـ push من غير ما يحصل، وبعدين ارفع، وبعدين امسح الـ branch من السيرفر بس.`, done: R`[[git branch -a]] فيه feature/menu عندك، ومفيهوش [[remotes/origin/feature/menu]].`, sol: R`~~~text git log --oneline origin/main..HEAD
a77cc14 Menu: prices
19cc435 Add the menu
~~~

~~~text git push -n -u origin feature/menu
To /home/ahmed/lab/t/server.git
 * [new branch]      feature/menu -> feature/menu
Would set upstream of 'feature/menu' to 'feature/menu' of 'origin'
~~~

[[-n]] = [[--dry-run]]. لاحظ [[Would set upstream]]: كل حاجة «كانت هتحصل».

~~~text git push -u origin feature/menu
To /home/ahmed/lab/t/server.git
 * [new branch]      feature/menu -> feature/menu
branch 'feature/menu' set up to track 'origin/feature/menu'.
~~~

~~~text git push origin --delete feature/menu; git branch -a
To /home/ahmed/lab/t/server.git
 - [deleted]         feature/menu
* feature/menu
  main
  remotes/origin/main
~~~

الـ branch عندك لسه موجودة بشغلها. المسح من السيرفر ومن جهازك أمرين منفصلين. زرار [[Delete branch]] على GitHub بيعمل الأول بس.` },
            { lvl: 'تحدي', t: R`اعمل نسخة تانية من المشروع على فلاشة، وحدّثها بعد كل يوم شغل، واثبت إنها تنفع: ارجع بالمشروع منها كأن جهازك ضاع.`, done: R`clone من الفلاشة فيه آخر commit.`, sol: R`الفلاشة تنفع remote عادي. اعمل عليها repo من نوع bare (هنا [[../usb]] بيلعب دورها):

~~~text git init --bare ../usb/shop.git; git remote add usb ../usb/shop.git; git push usb --all
To ../usb/shop.git
 * [new branch]      main -> main
~~~

~~~text git remote -v
origin	/home/ahmed/lab/t/server.git (fetch)
origin	/home/ahmed/lab/t/server.git (push)
usb	../usb/shop.git (fetch)
usb	../usb/shop.git (push)
~~~

remote تاني باسم تاني، و [[origin]] زي ما هو. [[git push]] لوحدها لسه بترفع على origin. على ويندوز المسار هيبقى زي [[E:/shop.git]].

آخر اليوم، وإثبات إنها وصلت:

~~~text git push usb --all; git ls-remote usb main; git rev-parse main
f89f39f939a796b14ccf7584931be901bd72f510	refs/heads/main
f89f39f939a796b14ccf7584931be901bd72f510
~~~

والاختبار الحقيقي لأي نسخة احتياطية إنك ترجع منها:

~~~text cd ..; git clone usb/shop.git from-usb; git -C from-usb log --oneline
f89f39f More work
ed1d38d first version
~~~

[[--all]] = كل الـ branches. الـ tags محتاجة [[git push usb --tags]]، واللي معملتلوش commit مش هيروح. وملفات [[.gitignore]] زي [[.env]] مش في النسخة دي، فاحفظها في مدير باسوردات.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com; git config --global init.defaultBranch main; git config --global pull.rebase false
git init -q --bare o.git; for p in ahmed sara; do git clone -q o.git $p 2>/dev/null; done
cd ahmed; git push -u origin main 2>&1 | head -1; echo 1 > a; git add .; git commit -qm first; git push -q -u origin main; cd ../sara; git pull -q origin main; echo 1 > s; git add .; git commit -qm sara; git push -q -u origin main
cd ../ahmed; echo 2 > b; git add .; git commit -qm ahmed; git push 2>&1 | grep -c 'fetch first'; git fetch -q; git status -sb; git pull -q --no-edit; git push -q; git status -sb; [ "$(git ls-remote origin main | cut -f1)" = "$(git rev-parse HEAD)" ] && echo same`, expect: [R`error: src refspec main does not match any
1
## main...origin/main [ahead 1, behind 1]
## main...origin/main
same`] },
          ],
        },
        {
          cmd: "ssh key لـ GitHub",
          title: "من غير باسورد كل مرة",
          desc: "بتضيف المفتاح العام في GitHub من Settings ثم SSH and GPG keys. و [[ssh -T]] بيختبر الاتصال. على السيرفر اعمل مفتاح مختلف، أو استخدم deploy key خاص بالـ repo ده بس.",
          example: R`ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub
ssh -T git@github.com`,
          try: "ضيف المفتاح لحسابك، ولازم ssh -T يرد عليك باسم الحساب.",
          deep: {
            why: "عشان GitHub يعرف إنك انت من غير ما تكتب باسورد أو توكن كل مرة تعمل push.",
            how: R`نفس فكرة مفاتيح SSH للسيرفر بالظبط (شرحناها في bash المستوى ٢): مفتاح خاص على جهازك، ومفتاح عام بتديه لـ GitHub.

بتعمل الزوج بـ [[ssh-keygen]]، وبتنسخ المفتاح العام (الملف اللي آخره [[.pub]]) وتحطه في GitHub من Settings ثم SSH and GPG keys. من ساعتها، أي عملية بعنوان [[git@github.com:]] بتستخدم المفتاح.

و [[ssh -T git@github.com]] بيختبر: لو كله تمام، GitHub هيرد برسالة فيها اسم حسابك.

وعلى السيرفر، بدل ما تحط مفتاحك الشخصي اللي بيفتح كل حاجاتك، الأحسن تعمل «deploy key»: مفتاح مخصوص للسيرفر ده، ومسموح له بـ repo واحد بس. لو السيرفر اتخترق، المهاجم مش هيوصل لباقي مشاريعك.`,
            when: "مرة واحدة على كل جهاز بتشتغل عليه. وعلى كل سيرفر محتاج يعمل pull من repo خاص.",
            mistakes: "نسخ المفتاح الخاص بدل العام وحطه في GitHub. المفتاح العام دايمًا اللي آخره [[.pub]]. واستخدام عنوان [[https://]] وتستغرب إنه لسه بيسأل على باسورد، لأن المفتاح بيشتغل مع عنوان [[git@github.com:]] بس."
          },
          teach: R`## الأول: مفتاحين، واحد معاك وواحد مع GitHub

SSH بيستخدم زوج مفاتيح: **خاص** بيفضل على جهازك ومحدش يشوفه، و**عام** بتديه لأي حد عايز يتأكد إنك انت. GitHub بيبعتلك تحدّي، وجهازك بيرد عليه بالمفتاح الخاص، و GitHub بيتأكد من الرد بالعام. الباسورد مبيتبعتش خالص.

> عملت مفتاح تجربة في فولدر مؤقت (مش في [[~/.ssh]]) على ويندوز عشان أوريك الناتج الحقيقي. على جهازك اعمله في المكان الافتراضي.

---

## ١. [[ssh-keygen -t ed25519 -C "you@example.com"]]

| الحتة | معناها |
|---|---|
| [[ssh-keygen]] | برنامج عمل المفاتيح (key generator) |
| [[-t ed25519]] | type: نوع المفتاح. ed25519 الحديث، أقصر وأأمن من rsa القديم |
| [[-C "..."]] | comment: كلام بيتكتب في آخر المفتاح العام عشان تعرفه، غالبًا إيميلك |

الأمر بيسألك سؤالين:

1. **فين أحفظه؟** اضغط Enter للمكان الافتراضي: [[~/.ssh/id_ed25519]] (على ويندوز [[C:\Users\ali\.ssh\id_ed25519]]).
2. **passphrase؟** باسورد بيحمي المفتاح الخاص لو جهازك اتسرق. ممكن تسيبه فاضي بـ Enter، بس الأحسن تحطه.

والناتج (المفتاح اتعمل بـ [[-f]] لمكان التجربة و [[-N ""]] من غير passphrase عشان ميسألش):

~~~text الناتج
Generating public/private ed25519 key pair.
Your identification has been saved in .\id_ed25519
Your public key has been saved in .\id_ed25519.pub
The key fingerprint is:
SHA256:fNfcaI8S4tx0YVjZ/0v6fZRAM9xU9G+e2nOKZcB1igE you@example.com
The key's randomart image is:
+--[ED25519 256]--+
|          E . +=+|
...
+----[SHA256]-----+
~~~

| الجزء | معناه |
|---|---|
| [[identification ... id_ed25519]] | المفتاح **الخاص**. ده ميطلعش من جهازك أبدًا |
| [[public key ... id_ed25519.pub]] | المفتاح **العام**، [[.pub]] = public |
| [[fingerprint]] | بصمة قصيرة للمفتاح، GitHub بيعرضها جنب كل مفتاح عندك عشان تقارن |
| randomart | نفس البصمة كرسمة، ملهاش استخدام عملي |

---

## ٢. [[cat ~/.ssh/id_ed25519.pub]]

[[cat]] يطبع الملف. شغال في bash، وفي PowerShell كمان لأنه اسم تاني لـ [[Get-Content]]:

~~~text الناتج
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIHmJ3CiJ0AtH5VTbbPeD4EeHfE5xndbuF+uzHkY9mcHM you@example.com
~~~

سطر واحد، ٣ حتت: النوع، والمفتاح نفسه، والتعليق. انسخ السطر كله وحطه في GitHub: Settings ثم SSH and GPG keys ثم New SSH key.

> لو الملف اللي هتفتحه مش آخره [[.pub]] وأوله [[-----BEGIN OPENSSH PRIVATE KEY-----]]، ده الخاص. اقفله ومتلزقهوش في أي حتة.

---

## ٣. [[ssh -T git@github.com]]

| الحتة | معناها |
|---|---|
| [[-T]] | متطلبش terminal، GitHub مش هيدّيك shell أصلًا |
| [[git]] | اليوزر. كل الناس بتدخل بيوزر اسمه git، و GitHub بيعرفك من المفتاح |
| [[github.com]] | السيرفر |

أول مرة بيسألك [[Are you sure you want to continue connecting (yes/no)?]] عشان لسه مشفش السيرفر ده. اكتب [[yes]]، وبيتحفظ في [[~/.ssh/known_hosts]].

جرّبته بمفتاح التجربة اللي **مش** متضاف لأي حساب:

~~~text الناتج
Warning: Permanently added 'github.com' (ED25519) to the list of known hosts.
git@github.com: Permission denied (publickey).
~~~

والـ exit code [[255]]. ده نفس اللي هتشوفه لو نسيت تضيف المفتاح، أو حطيت مفتاح غلط. ولما المفتاح يبقى متضاف، الرد حسب docs بتوع GitHub:

~~~text الناتج لما ينجح (من docs بتوع GitHub)
Hi USER! You've successfully authenticated, but GitHub does not provide shell access.
~~~

ساعتها الـ exit code [[1]] لأن مفيش shell، وده طبيعي.

---

## ٤. بعدها استخدم عنوان SSH

المفتاح بيشتغل مع العناوين اللي شكلها [[git@github.com:USER/REPO.git]] بس. لو الـ repo عندك متربط بـ [[https://]]:

~~~bash
git remote set-url origin git@github.com:USER/REPO.git
~~~

---

## الخلاصة

| الملف | بيروح فين |
|---|---|
| [[id_ed25519]] | يفضل على جهازك بس |
| [[id_ed25519.pub]] | GitHub (أو سيرفر) |
| [[known_hosts]] | السيرفرات اللي وثقت فيها |

[[Permission denied (publickey)]] = المفتاح مش متضاف، أو العنوان https، أو مفتاح غلط.`,
          lines: [
            "اعمل مفتاح جديد، و [[-C]] تعليق (إيميلك) عشان تعرفه.",
            "اطبع المفتاح العام، انسخه وحطه في GitHub.",
            "اختبر: GitHub المفروض يرد باسم حسابك."
          ],
          sol: R`بعد ما تحط محتوى [[id_ed25519.pub]] في GitHub › Settings › SSH and GPG keys، الأمر [[ssh -T git@github.com]] المفروض يرد:

[[Hi USER! You've successfully authenticated, but GitHub does not provide shell access.]] بـ USER اسم حسابك. ولو أول مرة هيسألك [[Are you sure you want to continue connecting]]، اكتب yes.

متقلقش من إن الـ exit code بيطلع 1، ده طبيعي لأن GitHub مش بيدّيك shell. الغلط الشائع: [[Permission denied (publickey)]] يعني حطيت المفتاح الخاص بدل الـ [[.pub]]، أو المفتاح مش متحمّل (جرّب [[ssh -vT git@github.com]] وشوف أنهي ملف بيجرّبه). ولو رد باسم حساب تاني يبقى المفتاح ده متضاف لحساب غير اللي قاصده.`,
          ref: [
            { t: "GitHub Docs: Generating a new SSH key", url: "https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent" },
            { t: "GitHub Docs: Error: Permission denied (publickey)", url: "https://docs.github.com/en/authentication/troubleshooting-ssh/error-permission-denied-publickey" },
            { t: "GitHub Docs: GitHub's SSH key fingerprints", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints" },
            { t: "OpenBSD: ssh-keygen(1)", url: "https://man.openbsd.org/ssh-keygen" },
          ],
          pre: ["git/git remote / push / pull"],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تلمس مفتاحك الحقيقي: اعمل مفتاح تجربة في فولدر [[~/lab]] (مش في [[~/.ssh]])، وقول أنهي ملف ينفع يتبعت لـ GitHub وأنهي لأ، وإزاي تعرف من أول سطر.`, done: R`عندك ملفين، والبصمة ([[SHA256:...]]) واحدة ليهم.`, sol: R`~~~text ملف المفتاح وملف الـ pub
$ ssh-keygen -q -t ed25519 -C ahmed@example.com -f id_lab -N ''
$ head -1 id_lab; cut -c1-40 id_lab.pub
-----BEGIN OPENSSH PRIVATE KEY-----
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIL4D
~~~

| الملف | أوله | تعمل بيه إيه |
|---|---|---|
| [[id_lab.pub]] | [[ssh-ed25519 AAAA...]] | ده اللي بيتحط في GitHub، ومفيش مشكلة حد يشوفه |
| [[id_lab]] | [[BEGIN OPENSSH PRIVATE KEY]] | مبيخرجش من الجهاز. مش في شات، ومش في repo، ومش لأي حد |

[[-f]] بيحدد المكان. من غيره بيعرض عليك المكان الأساسي، ولو فيه مفتاح هناك ووافقت تكتب فوقه، القديم بيضيع. و [[-N '']] من غير باسورد، وده لمفتاح تجربة بس.

~~~text ssh-keygen -lf id_lab; ssh-keygen -lf id_lab.pub
256 SHA256:gwFGYLLuFlJmAavoceXNnc4Uic46PMXY/ID96cRN2lc ahmed@example.com (ED25519)
256 SHA256:gwFGYLLuFlJmAavoceXNnc4Uic46PMXY/ID96cRN2lc ahmed@example.com (ED25519)
~~~

البصمة اسم قصير للمفتاح، وهي اللي بتظهر جنبه في صفحة SSH keys على GitHub. كده تعرف أنهي مفتاح على أنهي جهاز.` },
            { lvl: 'تطبيق', t: R`أول اتصال بـ GitHub بيسألك:

~~~text ssh -T git@github.com
The authenticity of host 'github.com (4.234.31.128)' can't be established.
ED25519 key fingerprint is SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU.
This key is not known by any other names.
Are you sure you want to continue connecting (yes/no/[fingerprint])?
~~~

السؤال بيتأكد من إيه؟ وتتأكد إزاي قبل ما تكتب yes؟`, done: R`قارنت البصمة بصفحة GitHub الرسمية، مش كتبت yes وخلاص.`, sol: R`السؤال مش «GitHub يعرفك؟»، ده «اللي بيرد عليك ده GitHub فعلًا؟». لو حد واقف في النص على شبكة قهوة، بصمته هتبقى مختلفة.

افتح صفحة «GitHub's SSH key fingerprints» (في المراجع تحت)، وقارن سطر Ed25519. زي بعض؟ اكتب [[yes]]. وفيه أسهل: الصق البصمة من الصفحة **بدل** كلمة yes، و ssh يقارنها هو. ده معنى [[[fingerprint] ]] في السؤال. (رقم الـ IP بيختلف، عادي.)

بعد أول مرة المفتاح بيتحفظ، وتقدر تشوف بصمته:

~~~text ssh-keygen -lf ~/.ssh/known_hosts
256 SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU |1|V0NshdkpRjdyAZ+gRYJ1RLNtMfw=|vhoZR9ilPLkxo51l/GAnN08CWcU= (ED25519)
~~~

(الجزء اللي فيه [[|1|]] اسم السيرفر مكتوب بصورة مش مقروءة.)

ومن بعدها مش هيسألك تاني. لو في يوم طلع [[REMOTE HOST IDENTIFICATION HAS CHANGED]]، متمسحش الملف على طول: راجع الصفحة الرسمية الأول.` },
            { lvl: 'تطبيق', t: R`مشروع مربوط بـ https وبيطلب باسورد. حوّله لـ ssh، وقول العنوانين مختلفين في إيه.

~~~text git remote -v
origin	https://github.com/USER/shop.git (fetch)
origin	https://github.com/USER/shop.git (push)
~~~`, done: R`السطرين بيبدأوا بـ [[git@github.com:]]، و [[git fetch]] مبيسألش على باسورد الحساب.`, sol: R`~~~text git remote set-url origin git@github.com:USER/shop.git; git remote -v
origin	git@github.com:USER/shop.git (fetch)
origin	git@github.com:USER/shop.git (push)
~~~

| | https | ssh |
|---|---|---|
| الشكل | [[https://github.com/USER/shop.git]] | [[git@github.com:USER/shop.git]] |
| بعد اسم السيرفر | [[/]] | [[:]] |
| بتثبت انت مين بـ | توكن أو [[gh auth login]] | المفتاح |

[[git]] في أول العنوان مش اسمك: كل الناس بتدخل بالمستخدم ده، و GitHub بيعرفك من المفتاح نفسه.

**الغلط الشائع:** تعمل مفتاح ssh وتفضل على عنوان https وتستغرب إنه لسه بيسأل. المفتاح بيتستخدم مع عناوين ssh بس.` },
            { lvl: 'تحدي', t: R`[[ssh -T git@github.com]] رد بـ [[Permission denied (publickey)]]. اكتب ترتيب الفحص من أرخص سؤال لأغلاه، وقول كل إجابة معناها إيه.`, done: R`تقدر تقول من ناتج [[ssh -v]]: المفتاح متبعتش أصلًا، ولا اتبعت واترفض.`, sol: R`الرسالة معناها «وصلت، ومفيش مفتاح اتقبل». يعني النت سليم.

**١. بتدخل بمستخدم مين؟** لازم [[git]]:

~~~text ssh -G github.com | grep -E '^(user|hostname|port) '
user root
hostname github.com
port 22
~~~

~~~text ssh -G git@github.com | grep -E '^(user|hostname|port) '
user git
hostname github.com
port 22
~~~

[[-G]] بيطبع الإعدادات اللي هتتستخدم من غير ما يتصل. [[ssh -T github.com]] من غير [[git@]] بيدخل باسم المستخدم بتاع جهازك (هنا [[root]]).

**٢. المفتاح بيتبعت؟** في الحالة دي اتبعت واترفض (مفتاح تجربة مش متضاف في أي حساب):

~~~text ssh -v -i id_lab -o IdentitiesOnly=yes -T git@github.com 2>&1 | grep -E 'Offering|Authentications that|denied'
debug1: Authentications that can continue: publickey
debug1: Offering public key: id_lab ED25519 SHA256:gwFGYLLuFlJmAavoceXNnc4Uic46PMXY/ID96cRN2lc explicit
debug1: Authentications that can continue: publickey
git@github.com: Permission denied (publickey).
~~~

| اللي شفته | المشكلة |
|---|---|
| مفيش [[Offering]] | ssh ملقاش المفتاح: اسمه مش من الأسامي المعروفة، أو مش في [[~/.ssh]] |
| [[Offering]] وبعده رفض | المفتاح مش على حسابك: ضيف الـ [[.pub]] |

**٣. أنهي مفتاح؟** خد البصمة من سطر [[Offering]] وقارنها بصفحة SSH keys على GitHub. ممكن تكون ضفت مفتاح جهاز تاني.

**٤. صلاحيات الملف (لينكس وماك):**

~~~text chmod 644 id_lab; ssh-keygen -y -f id_lab
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
@         WARNING: UNPROTECTED PRIVATE KEY FILE!          @
@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
Permissions 0644 for 'id_lab' are too open.
It is required that your private key files are NOT accessible by others.
This private key will be ignored.
Load key "id_lab": bad permissions
~~~

ssh بيرفض مفتاح خاص غيرك يقدر يقراه. الحل [[chmod 600 id_lab]].

**الغلط الشائع:** تعمل مفتاح جديد من أول مرة. بقى عندك اتنين ولسه مش عارف السبب.` },
            { lvl: 'تطبيق', t: R`مفتاحك معمول من غير باسورد، واللابتوب بيخرج معاك كل يوم. على مفتاح تجربة: إزاي **تعرف** إنه من غير باسورد؟ وزوّد واحد من غير ما تعمل مفتاح جديد. هل لازم تغيّر حاجة على GitHub بعدها؟`, done: R`[[ssh-keygen -y -P ""]] كان بيطبع المفتاح، وبقى يرد بـ [[incorrect passphrase]]، والبصمة زي ما هي.`, sol: R`[[ssh-keygen -y]] بيفتح المفتاح الخاص ويطبع العام منه، و [[-P ""]] يعني «جرّب من غير باسورد». لو نجح يبقى أي حد نسخ الملف يقدر يستخدمه:

~~~text
$ ssh-keygen -y -P "" -f id_lab > /dev/null && echo "open: no passphrase"
open: no passphrase
~~~

زوّد الباسورد بـ [[-p]]. بيطلب الجديد مرتين، واللي بتكتبه مبيظهرش على الشاشة:

~~~text ssh-keygen -p -f id_lab
Key has comment 'ahmed@example.com'
Enter new passphrase (empty for no passphrase): 
Enter same passphrase again: 
Your identification has been saved with the new passphrase.
~~~

(لو المفتاح عليه باسورد أصلًا، أول سؤال بيبقى [[Enter old passphrase:]]. غياب السؤال ده لوحده دليل إنه كان مكشوف.)

واتأكد:

~~~text ssh-keygen -y -P "" -f id_lab
Load key "id_lab": incorrect passphrase supplied to decrypt private key
~~~

**على GitHub مفيش حاجة تتغيّر.** الباسورد بيقفل الملف اللي على جهازك بس، والمفتاح جواه هو هو. قارن البصمة قبل وبعد (ده مفتاح تجربة جديد، فبصمته غير بتاعة التمرين الأول):

~~~text ssh-keygen -lf id_lab     (قبل وبعد: نفس السطر)
256 SHA256:EmYFszPuanC3A2tsbUI4sTIWIzYUfJPp7hLCip3b09w ahmed@example.com (ED25519)
~~~

وعشان متكتبوش مع كل [[push]]، فيه برنامج اسمه [[ssh-agent]] بيفتكر المفتاح المفتوح لحد ما تقفل الجلسة:

~~~text eval "$(ssh-agent -s)"; ssh-add id_lab; ssh-add -l
Identity added: id_lab (ahmed@example.com)
256 SHA256:EmYFszPuanC3A2tsbUI4sTIWIzYUfJPp7hLCip3b09w ahmed@example.com (ED25519)
~~~

**الغلط الشائع:** تكتب الباسورد جوه الأمر ([[-N "..."]]) على مفتاحك الحقيقي، فيفضل في [[history]] بتاع الترمنال. سيبه يسألك. ولو المفتاح كان مكشوف واللابتوب ضاع فعلًا، الباسورد مش هينفع بأثر رجعي: امسح المفتاح من صفحة SSH keys على GitHub من جهاز تاني، على طول.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`ssh-keygen -q -t ed25519 -C ahmed@example.com -f ./id_lab -N ''; head -1 id_lab; cut -d' ' -f1 id_lab.pub
[ "$(ssh-keygen -lf id_lab | cut -d' ' -f2)" = "$(ssh-keygen -lf id_lab.pub | cut -d' ' -f2)" ] && echo same; ssh -F /dev/null -G git@github.com 2>/dev/null | grep -E '^user '`, expect: [R`-----BEGIN OPENSSH PRIVATE KEY-----
ssh-ed25519
same
user git`] },
          ],
        },
        {
          cmd: "gh pr",
          title: "Pull Request من الترمنال",
          desc: "[[gh]] أداة GitHub الرسمية (winget install GitHub.cli أو sudo apt install gh أو brew install gh). بدل ما تروح للموقع: [[pr create --fill]] يعمل PR بعنوان ووصف من الـ commits، و [[pr checkout]] ينزّل PR حد تاني تجرّبه عندك، و [[pr merge --squash]] يدمجه commit واحد ويمسح الـ branch.",
          example: R`gh auth login
git switch -c feature/login
git push -u origin feature/login
gh pr create --fill
gh pr list
gh pr checkout 42
gh pr merge 42 --squash --delete-branch
git switch main
git pull`,
          try: "اعمل branch وPR لنفسك على repo التجربة، وادمجه من الترمنال.",
          deep: {
            why: "في أي فريق، الكود مش بيدخل main مباشرة. بيدخل بـ Pull Request: حد يراجعه، والـ CI يشغّل التستات، وبعدين يتدمج.",
            how: R`الـ PR طلب «ادمجوا الـ branch دي في main». الشغل في Git عادي (branch وcommits وpush)، والـ PR نفسه حاجة على GitHub.

[[gh]] بيكلّم GitHub من الترمنال، فتعمل الدورة كلها من غير ما تسيبه. و [[pr checkout]] مفيد جدًا في المراجعة: بينزّل branch الـ PR حتى لو من fork، فتشغّله وتجرّبه بجد مش تقرا الـ diff بس.

و [[--squash]] بيحط كل commits الـ PR في commit واحد على main، فالتاريخ يفضل نضيف.`,
            when: "كل ميزة أو إصلاح في مشروع عليه أكتر من شخص، أو عليه CI.",
            mistakes: "تنسى [[git pull]] على main بعد الدمج، فالـ branch الجاية تبدأ من نسخة قديمة. وPR ضخم فيه أسبوع شغل، ومحدش يقدر يراجعه."
          },
          teach: R`## الأول: نصّ الأوامر Git ونصّها gh

المثال دورة PR كاملة. السطور اللي بتبدأ بـ [[git]] شغل عادي على جهازك (branch وpush)، والسطور اللي بتبدأ بـ [[gh]] بتكلّم موقع GitHub نفسه: تعمل PR، وتعرضه، وتدمجه. [[gh]] اختصار GitHub، وهو برنامج منفصل عن Git لازم تسطّبه.

> سطور [[git]] اتشغّلت فعلًا على ويندوز (Git 2.56) مع repo «bare» على الجهاز بدل GitHub. سطور [[gh]] محتاجة حساب GitHub حقيقي، فاللي اتشغّل منها هو [[gh --version]] ورسالة «مش مسجّل»، والباقي من docs بتوع [[gh]] (وتقدر تشوفها بنفسك بـ [[gh pr create --help]]).

~~~text gh --version
gh version 2.97.0 (2026-07-31)
~~~

---

## ١. [[gh auth login]]

بيربط [[gh]] بحسابك مرة واحدة على الجهاز. بيسألك كام سؤال بالأسهم (GitHub.com ولا سيرفر شركة، HTTPS ولا SSH)، وبعدين بيفتح المتصفح تسجّل دخول. التوكن بيتحفظ في خزنة الباسوردات بتاعة النظام. من غيره، أي أمر [[gh]] بيقف كده:

~~~text gh pr list من غير تسجيل دخول
To get started with GitHub CLI, please run:  gh auth login
Alternatively, populate the GH_TOKEN environment variable with a GitHub API authentication token.
~~~

والـ exit code [[4]]، وده رقم [[gh]] المخصوص لـ «محتاج تسجيل دخول».

---

## ٢. [[git switch -c feature/login]] و [[git push -u origin feature/login]]

الـ PR طلب بين **branchين على GitHub**: «ادمجوا feature/login في main». فلازم الـ branch تبقى مرفوعة الأول:

~~~text git push -u origin feature/login
To .../pr-server.git
 * [new branch]      feature/login -> feature/login
branch 'feature/login' set up to track 'origin/feature/login'.
~~~

[[[new branch]]] يعني الـ branch اتعملت هناك لأول مرة، و [[-u]] ربطها، فبعد كده أي commit جديد تكفيه [[git push]] والـ PR بيتحدّث لوحده.

---

## ٣. [[gh pr create --fill]]

| الحتة | معناها |
|---|---|
| [[pr create]] | اعمل Pull Request من الـ branch اللي انت عليها |
| [[--fill]] | خد العنوان والوصف من الـ commits بدل ما تسألني |

الـ branch الهدف (base) بتبقى الـ default branch بتاعة الـ repo، غالبًا main، ولو عايز غيرها [[-B develop]]. ولو commit واحد: عنوانه بيبقى عنوان الـ PR. ولو أكتر: اسم الـ branch عنوان، والرسايل كلها في الوصف. وفي الآخر بيطبع رابط الـ PR، زي [[https://github.com/USER/REPO/pull/1]]. وفيه [[--web]] لو عايز تكمّل في المتصفح، و [[--draft]] لـ PR لسه مش جاهز للمراجعة.

## ٤. [[gh pr list]]

الـ PRs المفتوحة في الـ repo: الرقم والعنوان واسم الـ branch. الرقم ده ([[42]] في المثال) هو اللي بتستخدمه في باقي الأوامر.

## ٥. [[gh pr checkout 42]]

بينزّل branch الـ PR رقم 42 على جهازك ويعمل لها switch، حتى لو صاحبها رافعها على fork بتاعه. كده تشغّل الكود وتجرّبه بجد قبل ما توافق، مش تقرا الـ diff بس.

---

## ٦. [[gh pr merge 42 --squash --delete-branch]]

| الحتة | معناها |
|---|---|
| [[pr merge 42]] | ادمج PR رقم 42 على GitHub |
| [[--squash]] | كل commits الـ PR تتلم في commit واحد على main |
| [[--delete-branch]] | امسح الـ branch من GitHub ومن جهازك بعد الدمج |

والبدايل: [[--merge]] (merge commit عادي، والـ commits كلها تفضل)، و [[--rebase]] (الـ commits تتحط واحدة واحدة فوق main).

### الـ squash بيعمل إيه بالظبط؟

عملته محليًا بـ [[git merge --squash]] عشان تشوف الشكل. الـ branch فيها commitين:

~~~text git log --oneline --graph --all بعد الـ squash
* 194908b Add login page (#1)
| * d4ccee4 validate login form
| * 97f6c39 add login page
|/  
* 72d17c8 init
~~~

main خدت commit **واحد جديد** فيه شغل الاتنين، والـ commits الأصلية فضلت في الـ branch لوحدها. عشان كده [[git branch -d]] بعدها بيرفض:

~~~text git branch -d feature/login
error: the branch 'feature/login' is not fully merged
~~~

لأن Git مش لاقي الـ commits دي نفسها في main (اللي في main commit تاني بمحتوى نفس الشغل). وده سبب [[--delete-branch]]: [[gh]] عارف إن الـ PR اندمج فبيمسحها هو.

---

## ٧. [[git switch main]] و [[git pull]]

الدمج حصل على GitHub، فـ main على جهازك لسه قديمة. [[git pull]] بيجيب الـ commit الجديد ([[Add login page (#1)]])، وأي branch جاية تعملها من main تبدأ من آخر نسخة.

---

## الخلاصة

| الخطوة | الأمر | فين بيحصل |
|---|---|---|
| مرة واحدة | [[gh auth login]] | جهازك + GitHub |
| branch | [[git switch -c NAME]] | جهازك |
| رفع | [[git push -u origin NAME]] | GitHub |
| PR | [[gh pr create --fill]] | GitHub |
| مراجعة | [[gh pr list]] و [[gh pr checkout N]] | الاتنين |
| دمج | [[gh pr merge N --squash --delete-branch]] | GitHub |
| تحديث | [[git switch main]] و [[git pull]] | جهازك |`,
          lines: [
            "سجّل دخول gh بحسابك مرة واحدة.",
            R`اعمل branch للميزة، عشان main تفضل زي اللي على السيرفر لحد الدمج.`,
            "ارفعها لـ GitHub واربطها ([[-u]]).",
            "اعمل Pull Request، والعنوان والوصف من الـ commits ([[--fill]]).",
            "اعرض الـ PRs المفتوحة.",
            "نزّل PR رقم 42 على جهازك تجرّبه.",
            "ادمجه كـ commit واحد ([[--squash]]) وامسح الـ branch.",
            R`ارجع لـ main، لأن الـ branch خلصت شغلها واتمسحت من GitHub.`,
            R`هات الدمج الجديد. من غيرها الـ branch الجاية هتبدأ من main قديمة.`
          ],
          sol: R`[[gh pr create --fill]] بياخد العنوان والوصف من الـ commits ويطبع رابط زي [[https://github.com/USER/REPO/pull/1]]. و [[gh pr list]] بيوريه بالرقم والعنوان واسم الـ branch.

[[gh pr merge 1 --squash --delete-branch]] بيطبع حاجة زي [[✓ Squashed and merged pull request USER/REPO#1]] و [[✓ Deleted branch feature/login]]. وبعد [[git switch main]] و [[git pull]] بتلاقي commit واحد جديد على main فيه كل شغل الـ PR.

الغلط الشائع: [[gh pr create]] يقول [[you must first push the current branch]]: نسيت [[git push -u]]. أو [[gh]] يقول إنك مش مسجّل: [[gh auth login]] الأول. ولو الـ merge اترفض بسبب checks أو branch protection، الرسالة بتقولك إيه الناقص.`,
          ref: [
            { t: "gh manual: gh pr create", url: "https://cli.github.com/manual/gh_pr_create" },
            { t: "gh manual: gh pr merge", url: "https://cli.github.com/manual/gh_pr_merge" },
            { t: "GitHub Docs: About pull requests", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests" },
            { t: "GitHub Docs: About pull request merges", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/incorporating-changes-from-a-pull-request/about-pull-request-merges" },
          ],
          pre: ["git/git remote / push / pull", "git/git merge"],
          practice: [
            { lvl: 'سريع', t: R`رتّب الخطوات دي، وقول كل واحدة بتتنفّذ فين: على جهازك ولا على GitHub؟

[[gh pr create --fill]]، [[git switch main && git pull]]، [[git commit]]، [[git switch -c fix/coupon]]، [[gh pr merge --squash --delete-branch]]، [[git push -u origin fix/coupon]]، المراجعة.`, done: R`الترتيب صح، وتعرف تقول ليه [[push]] قبل [[create]].`, sol: R`| | الخطوة | فين |
|---|---|---|
| ١ | [[git switch -c fix/coupon]] | جهازك |
| ٢ | [[git commit]] | جهازك |
| ٣ | [[git push -u origin fix/coupon]] | من جهازك لـ GitHub |
| ٤ | [[gh pr create --fill]] | GitHub |
| ٥ | المراجعة | GitHub |
| ٦ | [[gh pr merge --squash --delete-branch]] | GitHub، وبينضّف جهازك كمان |
| ٧ | [[git switch main && git pull]] | جهازك |

الـ PR طلب بيقول «ادمجوا الـ branch دي في main»، والـ branch لازم تبقى على GitHub عشان يتشاور عليها.

رقم ٧ لازم لو الدمج حصل من المتصفح. لو دمجت بـ [[gh pr merge --delete-branch]] وانت على الـ branch، [[gh]] بيرجّعك main ويسحبها لوحده (هتشوفه في التمرين الجاي).` },
            { lvl: 'تطبيق', t: R`فتحت PR رقم 4، وسارة طلبت اختبار. اقرا تعليقها من الترمنال، ونفّذ، وادمج. من غير ما تفتح PR جديد.`, done: R`نفس الـ PR فيه commitين، وسارة وافقت، و main فيها commit واحد جديد.`, sol: R`~~~text gh pr view --comments
Apply the SAVE10 coupon to the total ahmed/shop#4
Open • ahmed (Ahmed) wants to merge 1 commit into main from fix/coupon • less than a minute ago
+4 -1 • ✓ Checks passing
Reviewers: sara (Changes requested)


  No description provided


sara requested changes (Member) • 0m • Newest comment

  Please add a test: SAVE10 on 20 should give 18.


View this pull request on GitHub: https://github.com/ahmed/shop/pull/4
~~~

كتبت الاختبار، وبعدين commit و push عاديين على **نفس الـ branch**:

~~~text git commit -am 'Test: SAVE10 takes 10% off'; git push
To https://github.com/ahmed/shop.git
   9d23c24..72aac49  fix/coupon -> fix/coupon
~~~

~~~text gh pr comment --body 'Added the test you asked for.'
https://github.com/ahmed/shop/pull/4#issuecomment-1025
~~~

الـ PR مربوط بالـ branch مش بـ commit، فأي push بيدخل فيه لوحده:

~~~text gh pr view --json commits,number --jq '.number, (.commits[].messageHeadline)'
4
Apply the SAVE10 coupon to the total
Test: SAVE10 takes 10% off
~~~

سارة وافقت ([[reviewDecision]] كانت [[CHANGES_REQUESTED]] وبقت [[APPROVED]]):

~~~text gh pr view --json reviewDecision --jq .reviewDecision
APPROVED
~~~

~~~text gh pr merge --squash --delete-branch
✓ Squashed and merged pull request ahmed/shop#4 (Apply the SAVE10 coupon to the total)
From https://github.com/ahmed/shop
 * branch            main       -> FETCH_HEAD
   8ad11be..e8f25ae  main       -> origin/main
Updating 8ad11be..e8f25ae
Fast-forward
 src/cart.js       | 5 ++++-
 test/cart.test.js | 1 +
 2 files changed, 5 insertions(+), 1 deletion(-)
✓ Deleted local branch fix/coupon and switched to branch main
✓ Deleted remote branch fix/coupon
~~~

~~~text git log --oneline -3
e8f25ae Apply the SAVE10 coupon to the total (#4)
8ad11be feat: free shipping over 500
1df3456 test: cart total, and CI
~~~

الـ commitين بقوا واحد، وعنوانه عنوان الـ PR ورقمه.

**الغلط الشائع:** تقفل الـ PR وتفتح واحد نضيف. كلام المراجعة كله بيفضل في القديم.` },
            { lvl: 'تطبيق', t: R`تلات رسايل من [[gh pr create]]. قول سبب كل واحدة وحلها:

1. [[you must first push the current branch to a remote]]
2. [[No commits between main and feature/empty]]
3. [[a pull request for branch ... already exists]]`, done: R`تعرف الحل لكل واحدة من غير بحث.`, sol: R`**١. الـ branch على جهازك بس:**

~~~text gh pr create --fill
aborted: you must first push the current branch to a remote, or use the --head flag
~~~

[[git push -u origin fix/coupon]] الأول. (في الترمنال العادي [[gh]] بيعرض يرفعها هو، والرسالة دي بتطلع لما مفيش حد يرد، زي جوه سكربت.)

**٢. مرفوعة، ومفيهاش حاجة زيادة عن main:**

~~~text gh pr create --title x --body y
pull request create failed: GraphQL: No commits between main and feature/empty (createPullRequest)
~~~

يا إما نسيت الـ commit، يا إما الشغل راح على branch تانية. [[git log --oneline origin/main..HEAD]] فاضي بيأكدلك.

**٣. الـ PR مفتوح خلاص:**

~~~text gh pr create --fill
a pull request for branch "fix/coupon" into branch "main" already exists:
https://github.com/ahmed/shop/pull/4
~~~

مش محتاج تعمل حاجة غير [[git push]]، والـ commits هتدخل فيه. واللينك قدامك.` },
            { lvl: 'تطبيق', t: R`الـ PR اتدمج بـ squash من المتصفح. بتنضّف جهازك و Git رفض:

~~~text git switch main; git pull --prune; git branch -d feature/login
error: the branch 'feature/login' is not fully merged.
If you are sure you want to delete it, run 'git branch -D feature/login'
~~~

الشغل اتدمج فعلًا، ليه بيقول لأ؟ واثبت إن المسح آمن قبل ما تستخدم [[-D]].`, done: R`[[git diff main feature/login]] فاضي، وبعدها مسحت.`, sol: R`~~~text git log --oneline main; git log --oneline main..feature/login; git diff main feature/login
7a076f0 Add login (#7)
c7919c4 first version
38949a8 fix typo
5ec4705 Add login
~~~

أول سطرين main، والسطرين اللي بعدهم commits الـ branch اللي مش في main، والـ diff مطبعش حاجة.

الـ squash عمل commit **جديد** فيه نفس التعديل ([[Add login (#7)]]). [[git branch -d]] بيسأل «الـ commits دي موجودة هنا؟»، والإجابة لأ، مع إن المحتوى موجود. الـ diff الفاضي هو الإثبات:

~~~text git branch -D feature/login
Deleted branch feature/login (was 38949a8).
~~~

لو main اتحركت بعد الدمج، الـ diff مش هيبقى فاضي. ساعتها اتأكد من الـ PR نفسه: [[gh pr view feature/login --json state]] لازم يقول [[MERGED]].

[[--prune]] بتشيل صور الـ branches اللي اتمسحت من السيرفر ([[remotes/origin/feature/login]]).` },
            { lvl: 'تحدي', t: R`افتح PR وصفه مكتوب كويس (عملت إيه، وليه، ويتجرّب إزاي) من ملف، من غير ما تفتح المتصفح ولا تكتب الوصف جوه علامات تنصيص في الترمنال. وبعدين ادمجه بـ merge commit مش squash، وقول الفرق في التاريخ.`, done: R`[[gh pr view]] بيعرض الوصف، و [[git log --graph]] فيه خطين.`, sol: R`~~~text body.md (برا الـ repo)
## What
- Add opening hours to the README

## Files
    README.md | 2 ++

## How to test
- TODO: no test file changed, so write the steps here

## Check before merge
- [ ] I read the diff once myself
~~~

دي مسودة من [[pr-body.sh]] (في المشاريع). بدّل الـ TODO بجملة حقيقية، وزوّد «ليه»: الزباين بيتصلوا يسألوا على المواعيد.

~~~text gh pr create --title 'Opening hours in the README' --body-file ../body.md
https://github.com/ahmed/shop/pull/5
~~~

[[--body-file]] أحسن من [[--body]] لأي حاجة أطول من سطر: علامة [[$]] والـ backticks جوه علامات التنصيص المزدوجة الـ shell بينفّذهم.

~~~text gh pr merge 5 --merge --delete-branch; git log --oneline --graph -4
✓ Merged pull request ahmed/shop#5 (Opening hours in the README)
From https://github.com/ahmed/shop
 * branch            main       -> FETCH_HEAD
   e8f25ae..fa1a111  main       -> origin/main
Updating e8f25ae..fa1a111
Fast-forward
 README.md | 2 ++
 1 file changed, 2 insertions(+)
✓ Deleted local branch feature/hours and switched to branch main
✓ Deleted remote branch feature/hours
*   fa1a111 Merge pull request #5 from ahmed/feature/hours
|\
| * ca31ed1 Add opening hours to the README
|/
* e8f25ae Apply the SAVE10 coupon to the total (#4)
* 8ad11be feat: free shipping over 500
~~~

| | [[--merge]] | [[--squash]] |
|---|---|---|
| main بياخد | كل commits الـ branch، و merge commit | commit واحد |
| [[git branch -d]] بعدها | بيشتغل | بيرفض (التمرين اللي فات) |
| مناسب لـ | commits كل واحد ليه معنى | «fix typo» و «try again» |

الـ commit اللي آخره [[(#4)]] كان squash، فملوش خط جانبي. الشركة غالبًا مختارة طريقة واحدة، فاسأل.` },
          ],
        },
        {
          cmd: "git stash",
          title: "شيل التعديلات على جنب",
          desc: R`[[git stash]] بياخد التعديلات اللي لسه متعملهاش commit ويشيلها على جنب في «رف»، ويرجّع ملفاتك نضيفة زي آخر commit. ده مفيد لما تكون في نص حاجة ومحتاج تنقل branch بسرعة تصلّح حاجة عاجلة، ومش عايز تعمل commit لكود نص نص.

[[push -m "..."]] بيشيل التعديلات باسم تفتكرها بيه. [[list]] بتعرض اللي على الرف، والأحدث اسمه [[stash@{0}]]. [[pop]] بيرجّع آخر حاجة اتشالت على ملفاتك ويمسحها من الرف، و [[apply]] بيرجّعها ويسيبها على الرف، لو عايز تطبّقها في أكتر من branch.

خد بالك: الملفات الجديدة اللي Git مش متابعها (untracked) مش بتتشال من غير [[-u]]. والـ stash محلي على جهازك بس، مش بيترفع مع push.`,
          example: R`git stash push -m "half-done header"
git stash list
git switch main
git stash pop`,
          try: "عدّل ملف، اعمل stash، اتأكد إن التعديل اختفى، وبعدين pop.",
          deep: {
            why: "انت في نص حاجة مش خلصانة، وفجأة لازم تصلّح حاجة عاجلة في branch تانية. مش عايز تعمل commit لكود نص نص، ومش عايز تضيّعه.",
            how: R`[[git stash]] بياخد كل التعديلات اللي لسه متعملهاش commit، ويشيلها في «رف» جنب، ويرجّع ملفاتك نضيفة زي آخر commit. فتقدر تنقل branch وانت مطمّن.

الرف ده عبارة عن «stack»: آخر حاجة بتحطها فوق. [[git stash list]] بيعرض اللي على الرف.

[[git stash pop]] بياخد آخر حاجة اتشالت ويرجّعها على ملفاتك، ويشيلها من الرف. و [[git stash apply]] نفس الحاجة بس بيسيبها على الرف كمان، لو عايز تطبّقها على كذا branch.

و [[-m]] بيدّيها اسم، مفيد لو عندك أكتر من حاجة متشالة.`,
            when: "حاجة عاجلة وسط شغلك. عملت تعديلات على branch غلط: stash، وبعدين switch للصح، وبعدين pop.",
            mistakes: "إنك تنسى إن عندك حاجات متشالة، وتتراكم. شوف [[git stash list]] كل فترة. والملفات الجديدة خالص (untracked) الـ stash العادي مش بياخدها، محتاج [[-u]]."
          },
          teach: R`## الأول: رف جنب الـ repo

[[git stash]] بياخد التعديلات اللي لسه متعملهاش commit، ويشيلها على «رف» جوه [[.git]]، ويرجّع ملفاتك زي آخر commit. وبعدين ترجّعها وقت ما تحب، على نفس الـ branch أو غيرها. الناتج تحت من repo تجربة على ويندوز (Git 2.56): على branch اسمها [[feature/header]]، عدّلت [[header.html]] وعملت ملف جديد [[menu.js]]:

~~~text git status -s
 M header.html
?? menu.js
~~~

---

## ١. [[git stash push -m "half-done header"]]

| الحتة | معناها |
|---|---|
| [[stash push]] | شيل التعديلات على الرف ([[git stash]] لوحدها نفس الحاجة) |
| [[-m "..."]] | message: اسم تفتكرها بيه |

~~~text الناتج
Saved working directory and index state On feature/header: half-done header
~~~

[[working directory and index]] يعني شال التعديلات اللي في ملفاتك واللي في منطقة التحضير (الـ index) الاتنين. و [[On feature/header]] الـ branch اللي اتشالت منها.

~~~text git status -s بعدها
?? menu.js
~~~

[[header.html]] رجع نضيف، بس [[menu.js]] **لسه موجود**: الـ stash العادي مبياخدش الملفات الجديدة اللي Git مش متابعها (untracked). لو عايزها معاه: [[git stash push -u]] ([[-u]] = [[--include-untracked]])، وبعدها [[git status -s]] بيطلع فاضي خالص.

ومن غير [[-m]]، الاسم بيبقى آلي: [[WIP on feature/header: ec96f40 init]]. [[WIP]] اختصار work in progress، وبعدها آخر commit كان موجود. بعد كام stash كده مش هتعرف مين فيهم إيه، عشان كده [[-m]].

---

## ٢. [[git stash list]]

~~~text الناتج
stash@{0}: On feature/header: half-done header
~~~

[[stash@{0}]] اسم الحاجة دي على الرف. الرف stack: آخر حاجة اتحطت رقمها [[0]]، واللي قبلها [[stash@{1}]]، وهكذا. وكل ما تشيل حاجة جديدة الأرقام القديمة بتزيد واحد.

---

## ٣. [[git switch main]]

~~~text الناتج
Switched to branch 'main'
~~~

الـ switch عدّى من غير مشاكل لأن ملفاتك نضيفة. ده الهدف من الـ stash: تتنقل وانت مطمّن.

---

## ٤. [[git stash pop]]

[[pop]] بياخد [[stash@{0}]]، يطبّقه على ملفاتك **في المكان اللي انت فيه دلوقتي**، ويمسحه من الرف:

~~~text الناتج (آخره)
	modified:   header.html
...
Dropped refs/stash@{0} (ad9c1e478b75f1355e29e2182764759ab8016942)
~~~

لاحظ: إحنا عملنا pop وإحنا على **main**، فالتعديل نزل على main مش على feature/header. وده استخدام مقصود ساعات: بدأت تعدّل وانت على branch غلط؟ [[stash]]، ثم [[switch]] للصح، ثم [[pop]]. لو عايزه يرجع مكانه، اعمل switch لـ feature/header الأول وبعدين pop.

[[Dropped]] يعني اتشال من الرف، والرقم الطويل hash الـ stash (هو commit مخفي جوه Git).

### [[pop]] ولا [[apply]]؟

| | [[git stash pop]] | [[git stash apply]] |
|---|---|---|
| بيطبّق التعديل | آه | آه |
| بيمسحه من الرف | آه (لو نجح) | لأ، تمسحه بـ [[git stash drop]] |

### لو الـ pop عمل conflict

جرّبت: شلت تعديل على سطر، وبعدين عملت commit غيّر نفس المكان، وعملت pop:

~~~text الناتج
Auto-merging header.html
CONFLICT (content): Merge conflict in header.html
...
The stash entry is kept in case you need it again.
~~~

نفس علامات الـ conflict اللي في درس «الـ conflicts»، و Git **ساب** الـ stash على الرف عشان متخسرش حاجة. صلّح الملف، وبعدين [[git stash drop]] بإيدك.

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[git stash push -m "NAME"]] | شيل التعديلات (المتابعة بس) باسم |
| [[git stash push -u]] | ومعاها الملفات الجديدة |
| [[git stash list]] | اعرض الرف، [[stash@{0}]] الأحدث |
| [[git stash pop]] | طبّق الأحدث هنا وامسحه |
| [[git stash apply]] | طبّق وسيبه |
| [[git stash drop]] | امسح الأحدث من غير ما تطبّقه |

الـ stash محلي على جهازك بس، مش بيترفع مع [[push]]. فمتسيبش شغل مهم عليه أيام.`,
          lines: [
            "شيل التعديلات على جنب برسالة تفتكرها بيها.",
            "اعرض كل اللي متشال.",
            "روح branch تانية وانت مطمّن.",
            "رجّع آخر حاجة شيلتها ([[pop]])."
          ],
          sol: R`[[git stash push -m "half-done header"]] بيطبع [[Saved working directory and index state On main: half-done header]]. و [[git stash list]] بيوري [[stash@{0}: On main: half-done header]]، و [[git status]] بيبقى نضيف كأنك معدّلتش حاجة.

[[git stash pop]] بيرجّع التعديل ([[git status]] يوريه modified تاني) ويطبع [[Dropped refs/stash@{0}]]، يعني اتشال من القايمة.

الغلط الشائع: ملف جديد (untracked) مش بيتعمله stash من غير [[-u]]، فتلاقيه لسه موجود. ولو pop عمل conflict، الـ stash مش بيتمسح؛ صلّح وبعدين [[git stash drop]].`,
          ref: [
            { t: "Pro Git: Stashing and Cleaning", url: "https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning" },
            { t: "git-scm: git-stash", url: "https://git-scm.com/docs/git-stash" },
          ],
          pre: ["git/git switch / branch", "git/الـ conflicts"],
          practice: [
            { lvl: 'سريع', t: R`عدّلت [[old.txt]] وعملت ملف جديد [[new.txt]]، وكتبت [[git stash]]. توقّع: [[git status -s]] هيطبع إيه؟ وبعدين خليه ياخد الاتنين.`, done: R`[[git status -s]] فاضي تمامًا بعد الأمر التاني.`, sol: R`~~~text git stash; git status -s
Saved working directory and index state WIP on main: 540d802 first
?? new.txt
~~~

[[new.txt]] فضل. الـ stash بياخد الملفات اللي Git **متابعها** بس. لو رحت branch تانية دلوقتي، الملف هيمشي معاك.

~~~text git stash pop ثم git stash -u; git status -s; git stash list
Saved working directory and index state WIP on main: 540d802 first
stash@{0}: WIP on main: 540d802 first
~~~

[[-u]] = [[--include-untracked]]. والملفات اللي في [[.gitignore]] بتفضل مكانها برضه، وده المطلوب: محدش عايز [[node_modules]] في الـ stash.` },
            { lvl: 'تطبيق', t: R`انت على [[feature/search]] وكاتب نص سطر، وجالك «رقم التليفون في الموقع غلط، دلوقتي». سيب شغلك، وصلّح الرقم على main، وارجع كمّل من نفس السطر.`, done: R`main فيها commit التصليح، وآخر سطر في [[app.js]] لسه [[half a sear]].`, sol: R`~~~text git stash push -m 'search: half of the filter'
Saved working directory and index state On feature/search: search: half of the filter
~~~

~~~text git switch main، عدّل الملف، git commit -am 'Fix the phone number'
9d74d3a Fix the phone number
~~~

~~~text git switch feature/search; git stash pop; cat app.js
On branch feature/search
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   app.js

no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (4d5ef73f86be9eb0506c2cd76f90369923a05831)
a
half a sear
~~~

اكتب رسالة دايمًا. من غيرها الاسم بيبقى [[WIP on feature/search: 540d802 first]]، وبعد أسبوع مش هتعرف ده إيه.

لو المقاطعة هتطول لبكرة، commit عادي على الـ branch أحسن من stash: ليه مكان واضح، وبيترفع مع الـ push. الـ stash على جهازك بس.` },
            { lvl: 'تطبيق', t: R`بدأت تشتغل على main بالغلط، ولسه معملتش commit: ملف متعدّل وملف جديد.

~~~text git status -sb
## main
 M a
?? b
~~~

انقل الشغل كله لـ [[feature/cart]].`, done: R`[[git status -sb]] أول سطر فيه [[feature/cart]]، والملفين لسه موجودين.`, sol: R`~~~text
$ git stash push -u -m 'wrong branch'; git switch -c feature/cart; git stash pop; git status -sb
## feature/cart
 M a
?? b
~~~

وللأمانة، لو الـ branch **جديدة** مش محتاج stash أصلًا: [[git switch -c feature/cart]] لوحدها بتاخد التعديلات معاها، لأن الـ branch بتبدأ من نفس الـ commit فمفيش ملف هيتغيّر. الـ stash لازم لما الـ branch موجودة من قبل وملفاتها مختلفة.

لو كنت عملت commit خلاص، دي حالة تانية: حلها في تمارين «git switch / branch».` },
            { lvl: 'تطبيق', t: R`[[git stash pop]] طلّع conflict. كمّله لحد ما التعديل بتاعك (blue) هو اللي في الملف، وقايمة الـ stash فاضية.

~~~text git stash pop
Auto-merging a.css
CONFLICT (content): Merge conflict in a.css
On branch main
Unmerged paths:
  (use "git restore --staged <file>..." to unstage)
  (use "git add <file>..." to mark resolution)
	both modified:   a.css

no changes added to commit (use "git add" and/or "git commit -a")
The stash entry is kept in case you need it again.
~~~`, done: R`[[git stash list]] فاضي، و [[git status -s]] فيه [[a.css]] جاهز للـ commit.`, sol: R`~~~text cat a.css; git stash list
<<<<<<< Updated upstream
color: green
=======
color: blue
>>>>>>> Stashed changes
stash@{0}: On main: try blue
~~~

[[Updated upstream]] اللي في الـ branch دلوقتي، و [[Stashed changes]] اللي كنت شايله.

الـ stash **لسه في القايمة**. [[pop]] = [[apply]] وبعدها [[drop]]، ولما فيه conflict بيقف قبل الـ [[drop]] عشان لو الحل باظ تلاقي الأصل. فانت اللي بتمسحه بعد ما تحل:

~~~text echo 'color: blue' > a.css; git add a.css; git stash drop; git status -s
Dropped refs/stash@{0} (4e59d078e03792e453ef0dfe201338a2d206579a)
M  a.css
~~~

**الغلط الشائع:** تنسى الـ [[drop]]، وبعد شهر تعمل [[pop]] وترجع تعديلات قديمة فوق شغلك.` },
            { lvl: 'تحدي', t: R`عندك ٣ stashes. رجّع [[faster search]] بس بعد ما تتأكد إنه هو. وبعدين امسح [[bigger title]]، وارجع في كلامك وهاته بعد المسح.

~~~text git stash list
stash@{0}: On main: bigger title
stash@{1}: On main: faster search
stash@{2}: On main: red buttons
~~~`, done: R`[[b.js]] و [[a.css]] الاتنين متعدّلين، و [[red buttons]] لسه في القايمة.`, sol: R`~~~text git stash show -p 'stash@{1}'
diff --git a/b.js b/b.js
index d00491f..f8cb322 100644
--- a/b.js
+++ b/b.js
@@ -1 +1,2 @@
 1
+fast
~~~

[[-p]] بيعرض التعديل نفسه قبل ما يتلمس أي ملف. اكتب [['stash@{1}']] بين علامتين: في PowerShell الأقواس [[{ }]] ليها معنى تاني.

~~~text git stash pop 'stash@{1}'; git stash list
Dropped stash@{1} (d2d9fdc6e8ee69cbcb41338df77780bbbc146ce0)
stash@{0}: On main: bigger title
stash@{1}: On main: red buttons
~~~

الأرقام اتحركت: [[red buttons]] كان 2 وبقى 1. لو عايز تمسح كذا واحد، ابدأ من الرقم الكبير.

~~~text git stash drop 'stash@{0}'
Dropped stash@{0} (5e28aa8abe1090e166d3f98fa863a0f68ab67dd7)
~~~

الرسالة فيها hash. الـ stash من جوه commit عادي، فطول ما معاك الرقم ينفع ترجّعه:

~~~text git stash apply 5e28aa8; git diff a.css | tail -1
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   a.css
	modified:   b.js

no changes added to commit (use "git add" and/or "git commit -a")
+big
~~~

لو الترمنال اتقفل والرقم راح: [[git fsck --no-reflogs --unreachable]] بيعرض الـ commits اللي ملهاش اسم، والـ stash بتاعك واحد منهم (رسالته بتبدأ بـ [[On main:]]). ده شغال لحد ما Git ينضّف القديم، فمتعتمدش عليه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com; git config --global init.defaultBranch main
git init -q shop; cd shop; echo 1 > old.txt; git add .; git commit -qm first; echo 2 >> old.txt; echo n > new.txt; git stash -q; git status -s; git stash pop -q; git stash push -q -u -m both; git status -s; git stash list
echo 3 >> old.txt; git commit -qam third; git stash pop >/dev/null 2>&1; echo "pop $?"; git stash list | wc -l | tr -d ' '; git checkout -q --theirs old.txt; git add old.txt; git stash drop -q; git stash list | wc -l | tr -d ' '`, expect: [R`?? new.txt
stash@{0}: On main: both
pop 1
1
0`] },
          ],
        }
      ]
    }
]);
