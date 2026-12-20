// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "الفروع والـ remotes والـ tags: تتحكم في كل اسم في الريبو",
      l: 2,
      time: R`حوالي ٩ ساعات (٩ دروس على ريبو معمل فيه زميلة وفروع بحالات مختلفة، و ٦ مشاريع بحلولها)`,
      n: R`تعرف حال كل فرع من سطر واحد، وتغيّر اسمه عندك وعند الفريق، وتشتغل مع أكتر من remote، وتفهم الـ refspec اللي ورا كل fetch و push، وترفع غصب من غير ما تمسح شغل حد، وتنقل ريبو كامل، وتظبط الـ tags، وتفتح كذا فرع في نفس الوقت`,
      goal: [
        R`تقرا [[git branch -vv]] وتقول على كل فرع: يتمسح، ولا يترفع، ولا يتسحب.`,
        R`تغيّر اسم فرع (أو [[master]] لـ [[main]]) عندك وعلى السيرفر وعند زمايلك من غير ما حاجة تقع.`,
        R`تشتغل في detached HEAD وانت فاهم، وتنقذ commit اتعمل هناك.`,
        R`تشغّل كذا remote مع بعض: واحد تسحب منه، وواحد ترفع عليه، وواحد نسخة احتياطية.`,
        R`تقرا أي refspec ([[+refs/heads/*:refs/remotes/origin/*]]) وتكتب واحد بنفسك.`,
        R`ترفع غصب بأمان، وترجّع شغل زميلك لو اتمسح بـ force.`,
        R`تنقل ريبو كامل من سيرفر لسيرفر، وتتأكد إن مفيش حاجة ضاعت.`,
        R`تفتح فرعين من مشروع Node في فولدرين شغالين مع بعض، وتقفلهم من غير ما [[node_modules]] الأصلي يتأذي.`,
      ],
      use: {
        work: R`«امسح الفروع القديمة»، و «غيّرنا master لـ main»، و «انقل الريبو على حساب الشركة»، و «ارفع hotfix على النسخة القديمة»: دي طلبات بتيجي كل شهر في أي فريق، وكل واحدة فيها خطوة لو نسيتها حد بيقع.`,
        cs: R`الفرع والـ tag و [[origin/main]] كلهم نفس الحاجة: اسم بيشاور على commit، اسمه ref. والـ fetch والـ push عملية واحدة: انسخ أسامي من مكان لمكان حسب قاعدة مكتوبة (الـ refspec). لما تشوفها كده، عشرات الخيارات بتبقى حاجة واحدة.`,
        prog: R`هتكتب تقرير بحالة كل فرع، وأداة تغيير اسم آمنة، ونسخة احتياطية بتتأكد من نفسها، ومدير فولدرات لمشاريع Node، وأداة Python بتلاقي الفروع المدموجة squash وتمسحها وترجّعها، ومعاها ١٠ اختبارات.`,
      },
      lab: R`mkdir -p ~/lab/gitteam && cd ~/lab/gitteam
# make.sh: من درس «HEAD~2 و @{u} و commit:file» (وحدة «اقرا التاريخ»). احفظه هنا
# team.sh: في أول درس تحت. احفظه هنا هو كمان
sh make.sh && cd shop && sh ../team.sh
# عايز تبدأ من الأول؟ اعمل فولدر جديد جنبه وكرر السطرين`,
      pre: [
        { to: "git/git switch / branch", why: R`الفرع اسم بيشاور على commit` },
        { to: "git/git remote / push / pull", why: R`أساس origin و push و pull` },
        { to: "git/HEAD~2 و @{u} و commit:file", why: R`منه ريبو المعمل [[shop]] وصيغة [[@{u}]]` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[branches.sh]]: كل فرع في سطر، وإيه المطلوب منه`, what: R`سكربت بيعمل fetch ويطبع جدول: اسم الفرع، وآخر تاريخ فيه، وصاحبه، والمطلوب بالكلام: ارفع، أو اسحب، أو امسح، أو «مالوش نسخة على السيرفر». من درسين «git branch» و «git fetch».`, done: R`على ريبو المعمل بيطلّع الخمس حالات صح، وبيشتغل من غير نت ويقولك إن الحالة قديمة، ورقم الخروج ٢ لو الفرع الأساسي مش موجود.`, sol: R`## شكله

~~~text sh branches.sh
main               2026-11-30  Ahmed  الأساسي
fix/phone          2026-11-29  Ahmed  مدموج: git branch -d fix/phone
feature/invoice    2026-11-28  Ahmed  ahead 1
feature/cart-ui    2026-11-26  Mona   behind 1
feature/gift       2026-11-22  Sara   عندك بس، مالوش نسخة على السيرفر
~~~

## الكود

~~~bash branches.sh
#!/bin/sh
# sh branches.sh [الفرع الأساسي]: كل فرع عندك في سطر، وإيه المطلوب منه
base=$__{1:-main}
git rev-parse -q --verify "refs/heads/$base" > /dev/null || { echo "مفيش فرع اسمه $base" >&2; exit 2; }
git fetch -q --prune 2> /dev/null || echo "تنبيه: الـ remote مردّش، فالحالة من آخر fetch" >&2

git for-each-ref --sort=-committerdate refs/heads \
  --format='%(refname:short)|%(committerdate:short)|%(authorname)|%(upstream)|%(upstream:track,nobracket)' |
while IFS='|' read -r name when who up track; do
  if git merge-base --is-ancestor "refs/heads/$name" "refs/heads/$base"; then merged=yes; else merged=no; fi
  if [ "$name" = "$base" ]; then say="الأساسي"
  elif [ -z "$up" ] && [ $merged = no ]; then say="عندك بس، مالوش نسخة على السيرفر"
  elif [ $merged = yes ]; then say="مدموج: git branch -d $name"
  elif [ "$track" = gone ]; then say="اتمسح من السيرفر ومش مدموج: راجعه"
  elif [ -n "$track" ]; then say="$track"
  else say="زي السيرفر"; fi
  printf '%-18s %s  %-6s %s\n' "$name" "$when" "$who" "$say"
done
~~~

## الشرح

- **[[git for-each-ref]] مش [[git branch]]:** [[git branch]] معمول للعين، وشكله بيتغيّر حسب إعدادات كل واحد (الألوان، و [[branch.sort]]). [[for-each-ref]] بيطبع اللي طلبته بالظبط.
- **[[%(upstream:track,nobracket)]]:** بيرجّع [[ahead 1]] أو [[behind 1]] أو [[gone]] أو فاضي، من غير الأقواس.
- **الفاصل [[|]]:** لو استخدمت مسافة وخانة الـ upstream فاضية، الـ [[read]] كان هيزحلق اللي بعدها مكانها. مع [[IFS='|']] الخانة الفاضية بتفضل فاضية.
- **[[refs/heads/NAME]] بالاسم الكامل:** لو عندك tag بنفس اسم الفرع، الاسم القصير بيطلع معاه تحذير [[ambiguous]].
- **[[merge-base --is-ancestor]]:** آخر commit في الفرع موجود جوه الأساسي؟ رقم خروج صفر يعني أيوه.
- **الـ fetch بيفشل؟** مش بيقف: بيقول إن الحالة قديمة ويكمّل. تقرير قديم ومكتوب عليه إنه قديم أحسن من مفيش.

~~~text والنت مقطوع
تنبيه: الـ remote مردّش، فالحالة من آخر fetch
main               2026-11-30  Ahmed  الأساسي
fix/phone          2026-11-29  Ahmed  مدموج: git branch -d fix/phone
...
~~~

**حدوده:** فرع اندمج squash مش هيبان «مدموج»، لأن الـ commits بتاعته مش في main. دي شغلة المشروع الكبير.

**اربطه باسم قصير:** [[git config --global alias.st-all '!sh ~/bin/branches.sh']].` },
        { lvl: 'صغير', t: R`[[rename-branch.sh]]: غيّر اسم فرع عندك وعلى السيرفر`, what: R`سكربت بياخد الاسم القديم والجديد، ويعمل الخطوات كلها بالترتيب الآمن، ويرفض لو فيه شغل على السيرفر مش عندك، ويطبعلك السطر اللي تبعته للفريق. من درسين «git branch» و «git push».`, done: R`[[git ls-remote]] فيه الاسم الجديد بس، والفرع مربوط بيه، ولو زميلتك رفعت حاجة لسه مش عندك السكربت بيقف قبل ما يغيّر أي حاجة.`, sol: R`## شكله

~~~text sh rename-branch.sh feature/invoice feature/invoice-text
✓ feature/invoice بقى feature/invoice-text عندك وعلى origin
✓ feature/invoice اتمسح من origin
ابعت للفريق:
  git fetch --prune && git branch -m feature/invoice feature/invoice-text && git branch -u origin/feature/invoice-text feature/invoice-text
~~~

~~~text لو فيه شغل مش عندك (رقم الخروج 1)
✗ على origin/feature/cart-ui شغل مش عندك. اسحبه الأول: git switch feature/cart-ui && git pull
~~~

## الكود

~~~bash rename-branch.sh
#!/bin/sh
# sh rename-branch.sh OLD NEW: يغيّر اسم الفرع عندك وعلى origin، من غير ما يضيّع شغل حد
set -eu
[ $# -eq 2 ] || { echo "الاستخدام: sh rename-branch.sh OLD NEW" >&2; exit 2; }
old=$1 new=$2
stop() { echo "✗ $1" >&2; exit 1; }

git check-ref-format --branch "$new" > /dev/null 2>&1 || stop "الاسم «$new» مينفعش لفرع"
git rev-parse -q --verify "refs/heads/$old" > /dev/null || stop "مفيش عندك فرع اسمه $old"
git fetch -q --prune origin
[ -z "$(git ls-remote --heads origin "refs/heads/$new")" ] || stop "فيه $new على origin أصلًا"
if git rev-parse -q --verify "refs/remotes/origin/$old" > /dev/null; then
  git merge-base --is-ancestor "origin/$old" "$old" ||
    stop "على origin/$old شغل مش عندك. اسحبه الأول: git switch $old && git pull"
  on_server=$(git rev-parse "origin/$old")
else on_server=; fi

git branch -m "$old" "$new"
git push -q -u origin "$new"
echo "✓ $old بقى $new عندك وعلى origin"

[ -n "$on_server" ] || exit 0
if git push -q --force-with-lease="$old:$on_server" origin ":$old" 2> /dev/null
then echo "✓ $old اتمسح من origin"
else echo "! $old لسه على origin: هو الفرع الأساسي هناك، أو حد رفع عليه دلوقتي. غيّر الأساسي من إعدادات الريبو وبعدين: git push origin --delete $old"
fi
echo "ابعت للفريق:"
echo "  git fetch --prune && git branch -m $old $new && git branch -u origin/$new $new"
~~~

## الشرح

- **git مفيهوش «غيّر الاسم على السيرفر»:** هو رفع اسم جديد، ومسح القديم. فالترتيب مهم: الجديد الأول، وبعدين المسح. لو الرفع وقع، القديم لسه مكانه.
- **كل الفحوصات قبل أول تغيير:** الاسم سليم ([[check-ref-format]])، وموجود، والجديد مش محجوز، ومفيش شغل على السيرفر مش عندك. سكربت بيغيّر نص حاجة ويقف أسوأ من إنك تعملها بإيدك.
- **[[--force-with-lease="$old:$on_server"]] مع المسح:** بيمسح بس لو السيرفر لسه عند نفس الـ commit اللي فحصناه. لو زميلك رفع في الثانية اللي بين الفحص والمسح، المسح بيترفض.
- **[[: "$old"]] يعني refspec الشمال فيه فاضي:** «حط لا شيء في الاسم ده»، يعني امسحه.

## لما يكون هو الفرع الأساسي

~~~text sh rename-branch.sh main trunk
✓ main بقى trunk عندك وعلى origin
! main لسه على origin: هو الفرع الأساسي هناك، أو حد رفع عليه دلوقتي. غيّر الأساسي من إعدادات الريبو وبعدين: git push origin --delete main
ابعت للفريق:
  git fetch --prune && git branch -m main trunk && git branch -u origin/trunk trunk
~~~

السيرفر رفض مسح الفرع الأساسي، والسكربت قال كده بدل ما يسكت. على GitHub: Settings ثم Branches، أو زرار القلم جنب اسم الفرع، وده أسهل لأنه بينقل الـ PRs المفتوحة كمان.

**الغلط الشائع:** تكتفي بـ [[git branch -m]]. الاسم بيتغيّر عندك بس، وأول [[git push]] بيقولك إن الاسمين مختلفين.` },
        { lvl: 'متوسط', t: R`[[mirror-backup.sh]]: نسخة احتياطية من كل الريبوهات، بتتأكد من نفسها`, what: R`سكربت بياخد ملف فيه أسامي وروابط، ويعمل نسخة كاملة من كل ريبو أول مرة، ويحدّثها بعد كده، ويقارن كل اسم بالمصدر، ويحتفظ بلقطات لآخر ٧ أيام عشان لو حد مسح فرع عندهم ميتمسحش من نسختك. من درسين «git clone» و «git fetch».`, done: R`بعد ما فرع يتمسح من المصدر، النسخة لسه فيها لقطته وبترجّعه بأمر واحد، وريبو مش موجود بيطلع [[✗]] والباقي بيكمّل ورقم الخروج ١.`, sol: R`## شكله

~~~text repos.txt
# الاسم الرابط
shop git@github.com:example/shop.git
docs git@github.com:example/docs.git
~~~

~~~text sh mirror-backup.sh repos.txt backup
2026-12-20 03:00:00 ✓ shop: 3 refs زي المصدر
2026-12-20 03:00:00 ✓ docs: 1 refs زي المصدر
~~~

(في المعمل الروابط كانت مسارات على الجهاز، والوقت متثبّت.)

## الكود

~~~bash mirror-backup.sh
#!/bin/sh
# sh mirror-backup.sh repos.txt BACKUP_DIR: نسخة كاملة من كل ريبو، وبتتحدّث كل مرة
# repos.txt: في كل سطر «الاسم الرابط»، والسطر اللي أوله # متجاهل
set -u
[ $# -eq 2 ] || { echo "الاستخدام: sh mirror-backup.sh repos.txt BACKUP_DIR" >&2; exit 2; }
list=$1 dir=$2 keep=$__{KEEP_DAYS:-7} day=$(date +%Y-%m-%d) bad=0
[ -f "$list" ] || { echo "مفيش ملف $list" >&2; exit 2; }
mkdir -p "$dir"
log() { echo "$(date '+%F %T') $*" | tee -a "$dir/backup.log"; }

refs() { grep -E '[[:space:]]refs/(heads|tags)/' | grep -v '\^{}$' | sort -k2; }   # هاش واسم، من غير سطور ^{}

while read -r name url; do
  case $name in ''|\#*) continue;; esac
  repo=$dir/$name.git
  if [ ! -d "$repo" ]; then
    git init -q --bare "$repo"
    git -C "$repo" remote add origin "$url"
    git -C "$repo" config remote.origin.fetch '+refs/heads/*:refs/heads/*'
    git -C "$repo" config --add remote.origin.fetch '+refs/tags/*:refs/tags/*'
  fi
  # لقطة قبل التحديث: أول مرة في اليوم بس
  if [ -z "$(git -C "$repo" for-each-ref --count=1 "refs/keep/$day")" ]; then
    git -C "$repo" for-each-ref --format="create refs/keep/$day/%(refname:lstrip=1) %(objectname)" refs/heads refs/tags |
      git -C "$repo" update-ref --stdin
  fi
  if ! git -C "$repo" fetch -q --prune --no-tags origin < /dev/null 2> "$dir/err.txt"; then
    log "✗ $name: $(head -1 "$dir/err.txt")"; bad=$((bad + 1)); continue
  fi
  # نفس الفرع الأساسي: من غيره الـ clone من النسخة ممكن ينزل من غير ملفات
  head=$(git ls-remote --symref "$url" HEAD < /dev/null | sed -n 's/^ref: \([^[:space:]]*\).*/\1/p')
  [ -z "$head" ] || git -C "$repo" symbolic-ref HEAD "$head"
  git ls-remote "$url" < /dev/null | refs > "$dir/there.txt"
  git -C "$repo" for-each-ref --format='%(objectname)%09%(refname)' refs/heads refs/tags | refs > "$dir/here.txt"
  if cmp -s "$dir/there.txt" "$dir/here.txt"
  then log "✓ $name: $(wc -l < "$dir/here.txt" | tr -d ' ') refs زي المصدر"
  else log "✗ $name: النسخة مش زي المصدر"; bad=$((bad + 1)); fi
  # امسح اللقطات الأقدم من آخر KEEP_DAYS يوم فيهم لقطة
  git -C "$repo" for-each-ref --format='%(refname)' refs/keep | cut -d/ -f3 | sort -ru | tail -n +$((keep + 1)) |
  while read -r old; do
    git -C "$repo" for-each-ref --format='delete %(refname)' "refs/keep/$old" | git -C "$repo" update-ref --stdin
  done
done < "$list"
rm -f "$dir/err.txt" "$dir/there.txt" "$dir/here.txt"
[ $bad -eq 0 ] || { log "خلص وفيه $bad فشلوا"; exit 1; }
~~~

## الشرح

- **ليه مش [[git clone --mirror]]؟** بيعمل [[+refs/*:refs/*]]، ومع [[--prune]] بيمسح أي اسم مش في المصدر، حتى لقطاتك. هنا كتبنا refspecين: الفروع والـ tags بس، فـ [[refs/keep]] بتاعتنا بره اللعبة.
- **الخطر الحقيقي:** نسخة بتقلّد المصدر بالظبط بتقلّد الغلطة كمان. حد مسح فرع أو عمل force؟ النسخة هتعمل زيه بالليل. عشان كده فيه لقطة قبل كل تحديث. ودي مجرد أسامي بتشاور على commits موجودة، فمبتاخدش مساحة تقريبًا.
- **[[update-ref --stdin]]:** بياخد أوامر [[create]] و [[delete]] ويعملهم كلهم أو ولا واحد.
- **المقارنة:** [[ls-remote]] بيسأل المصدر، و [[for-each-ref]] بيقرا النسخة، و [[cmp]] بيقارن. «الأمر خلص من غير error» مش دليل إن النسخة سليمة. سطور [[^{}]] بتتشال لأنها الـ commit اللي جوه الـ tag، مش اسم.
- **[[symbolic-ref HEAD]]:** غلطة حصلت وأنا ببنيه. أول نسخة كانت بتنسخ كل الفروع، ولما جرّبت أعمل منها clone طلع فاضي بـ [[warning: remote HEAD refers to nonexistent ref]]، لأن الريبو الجديد افتكر إن الأساسي [[master]]. **نسخة مجرّبتش ترجّع منها مش نسخة.**
- **[[< /dev/null]]:** من غيرها git (مع ssh) ممكن ياكل باقي سطور [[repos.txt]] من الـ [[while read]]، فيشتغل على أول ريبو بس.

## بعد ما حد مسح فرع وعمل force على التاني

~~~text git -C backup/shop.git for-each-ref --format='%(objectname:short) %(refname)'
2483fba refs/heads/feature/cart-ui
282c598 refs/heads/main
6d5a300 refs/keep/2026-12-20/heads/feature/cart-ui
67aab9d refs/keep/2026-12-20/heads/feature/invoice
282c598 refs/keep/2026-12-20/heads/main
4e73edf refs/tags/v1.0.0
~~~

[[feature/invoice]] مش في [[refs/heads]]، بس موجود في اللقطة. وكمان [[cart-ui]] بنسخته القديمة [[6d5a300]]. ترجّعه للمصدر:

~~~bash
git -C backup/shop.git push git@github.com:example/shop.git \
  refs/keep/2026-12-20/heads/feature/invoice:refs/heads/feature/invoice
~~~

## لو ريبو واقع

~~~text رقم الخروج 1
2026-12-20 03:00:00 ✓ shop: 3 refs زي المصدر
2026-12-20 03:00:00 ✓ docs: 1 refs زي المصدر
2026-12-20 03:00:00 ✗ gone: fatal: '~/lab/gitteam/nope.git' does not appear to be a git repository
2026-12-20 03:00:00 خلص وفيه 1 فشلوا
~~~

**تشغيله كل يوم:** cron على لينكس، أو Task Scheduler على ويندوز. وراقب رقم الخروج. **ومش بيحفظ:** الـ issues والـ PRs والـ wiki وملفات LFS. دي مش جوه git.` },
        { lvl: 'متوسط', t: R`[[wt.sh]]: فولدر لكل فرع في مشروع Node`, what: R`سكربت بأمر واحد بيفتح فرع في فولدر جنب المشروع: بيوصّل [[node_modules]] من الأصل بدل تنزيل تاني، وينسخ [[.env]] بـ PORT مختلف، ويقفله من غير ما يقرب من [[node_modules]] الأصلي. من درس «git worktree».`, done: R`السيرفرين شغالين مع بعض على بورتين، وشغلك اللي متحفظش في الفولدر الأصلي متلمسش، وبعد [[rm]] الفولدر راح و [[node_modules]] الأصلي فيه نفس الملفات.`, sol: R`## شكله

وانت في نص شغل على main وفيه ملف متعدّل:

~~~text sh wt.sh new feature/menu
✓ feature/menu في ~/lab/gitteam/shop-feature-menu
  node_modules: وصلة للأصل
  PORT=3001
~~~

~~~text جوه الفولدر الجديد
$ node src/app.js; git status -s; git branch -vv --list feature/menu
tiny = 42 | PORT=3001
* feature/menu 4718127 chore: package
~~~

المكتبة شغالة من غير [[npm install]]، والبورت مختلف، والـ status نضيف.

~~~text sh wt.sh rm feature/menu   (وفيه ملف متحفظش: رقم الخروج 1)
?? new.txt
✗ فيه شغل متحفظش في ~/lab/gitteam/shop-feature-menu
~~~

~~~text بعد ما اتحفظ
✓ الفولدر اتشال، والفرع feature/menu لسه موجود
~~~

## الكود

~~~bash wt.sh
#!/bin/sh
# sh wt.sh new BRANCH [BASE] | ls | rm BRANCH: فولدر لكل فرع في مشروع Node
set -eu
main=$(git worktree list --porcelain | sed -n '1s/^worktree //p')      # الفولدر الأصلي، حتى لو شغّلته من فرعي
slug() { echo "$1" | tr '/' '-'; }
path() { echo "$main-$(slug "$1")"; }
stop() { echo "✗ $1" >&2; exit 1; }
win() { command -v cygpath > /dev/null 2>&1; }
link() { # link <الأصل> <المكان>
  if win; then MSYS_NO_PATHCONV=1 cmd /c mklink /J "$(cygpath -w "$2")" "$(cygpath -w "$1")" > /dev/null; else ln -s "$1" "$2"; fi; }
unlink_dir() { # بيشيل الوصلة نفسها، ومستحيل يدخل جواها: rmdir من غير /s، و rm من غير -r
  if win; then MSYS_NO_PATHCONV=1 cmd /c rmdir "$(cygpath -w "$1")"; else rm "$1"; fi; }

case $__{1:-} in
new)
  [ $# -ge 2 ] || stop "اكتب اسم الفرع"
  b=$2 base=$__{3:-origin/main} dir=$(path "$2")
  [ ! -e "$dir" ] || stop "$dir موجود قبل كده"
  git fetch -q --prune || echo "! الـ remote مردّش، هبدأ من آخر fetch" >&2
  if git rev-parse -q --verify "refs/heads/$b" > /dev/null; then git worktree add -q "$dir" "$b"
  elif git rev-parse -q --verify "refs/remotes/origin/$b" > /dev/null; then git worktree add -q --track -b "$b" "$dir" "origin/$b"
  else git worktree add -q --no-track -b "$b" "$dir" "$base"; fi

  ex=$(git rev-parse --git-common-dir)/info/exclude                    # مشترك بين كل الفولدرات
  grep -qx node_modules "$ex" 2> /dev/null || { mkdir -p "$(dirname "$ex")"; echo node_modules >> "$ex"; }
  if [ ! -d "$main/node_modules" ]; then mods="مفيش node_modules في الأصل: شغّل npm ci"
  elif cmp -s "$main/package-lock.json" "$dir/package-lock.json"; then link "$main/node_modules" "$dir/node_modules"; mods="node_modules: وصلة للأصل"
  else mods="package-lock.json مختلف: شغّل npm ci هناك"; fi

  if [ -f "$main/.env" ] && [ ! -e "$dir/.env" ]; then                 # نفس الأسرار، و PORT مختلف
    top=$(git worktree list --porcelain | sed -n 's/^worktree //p' | while read -r w; do
      if [ -f "$w/.env" ]; then sed -n 's/^PORT=//p' "$w/.env"; fi; done | sort -n | tail -1)
    awk -F= -v p="$(($__{top:-2999} + 1))" '$1 == "PORT" { print "PORT=" p; next } { print }' "$main/.env" > "$dir/.env"
  fi
  echo "✓ $b في $dir"; echo "  $mods"
  if [ -f "$dir/.env" ]; then grep '^PORT=' "$dir/.env" | sed 's/^/  /'; fi ;;
ls) git worktree list ;;
rm)
  [ $# -eq 2 ] || stop "اكتب اسم الفرع"
  dir=$(path "$2")
  [ -d "$dir" ] || stop "مفيش فولدر $dir"
  [ -z "$(git -C "$dir" status --porcelain)" ] || { git -C "$dir" status -s; stop "فيه شغل متحفظش في $dir"; }
  if [ -L "$dir/node_modules" ]; then unlink_dir "$dir/node_modules"; fi
  git worktree remove "$dir"
  echo "✓ الفولدر اتشال، والفرع $2 لسه موجود" ;;
*) echo "الاستخدام: sh wt.sh new BRANCH [BASE] | ls | rm BRANCH" >&2; exit 2 ;;
esac
~~~

## الشرح

- **[[git worktree list --porcelain | sed -n 1...]]:** أول سطر دايمًا الفولدر الأصلي، فالسكربت بيشتغل صح حتى لو شغّلته من فولدر فرعي.
- **[[--no-track]]:** من غيرها الفرع الجديد بيتربط بـ [[origin/main]]، وأول [[git push]] بيقف بـ error، أو بيرفع على main لو [[push.default]] بتاعتك [[upstream]].
- **الوصلة بس لو [[package-lock.json]] نفسه بالحرف:** نفس الـ lock يعني نفس المكتبات. لو مختلف، أي تنزيل هناك هيعدّل في مكتبات الأصل.
- **[[info/exclude]]:** في [[.gitignore]] مكتوب [[node_modules/]] بـ [[/]] في الآخر، يعني «فولدر بس». والـ symlink على لينكس والماك **مش** فولدر عند git، فبيطلع [[?? node_modules]] والـ worktree بيترفض يتشال. سطر من غير [[/]] في [[info/exclude]] بيحلها لكل الفولدرات، ومش بيدخل commit.
- **[[unlink_dir]]:** أهم سطرين. [[cmd /c rmdir]] **من غير [[/s]]**، و [[rm]] **من غير [[-r]]**. الاتنين بيشيلوا الوصلة ومستحيل يمسحوا اللي جواها: لو الفولدر طلع حقيقي، الأمر بيرفض.
- **الفحص قبل الشيل:** بنتأكد إن الـ status فاضي **قبل** ما نشيل الوصلة، عشان ميقفش في النص والفولدر من غير مكتبات.
- **الـ PORT:** أول نسخة كانت بتعدّ الفولدرات وتزوّد العدد، ولما قفلت فولدر وفتحت غيره الاتنين خدوا 3002. دلوقتي بياخد أكبر PORT موجود ويزوّد واحد.

**حدوده:** [[npm install مكتبة]] جوه الفولدر الفرعي بيكتب في الأصل، لأنها وصلة. لو الفرع هيغيّر المكتبات، شيل الوصلة وشغّل [[npm ci]] هناك. وفيه أدوات (Next.js مثلًا) ممكن تعترض على مكتبات بره الفولدر. و pnpm بيحل القصة من أصلها، لأنه بيشارك الملفات بين المشاريع لوحده.` },
        { lvl: 'كبير', t: R`[[gitsweep.py]]: نضّف الفروع حتى اللي اندمجت squash، وبزرار رجوع`, what: R`[[git branch --merged]] مبيشوفش الفروع اللي اندمجت بـ «Squash and merge»، وده الافتراضي في فرق كتير. الأداة بتلاقيها بمقارنة التعديل نفسه، وتعرض الأول، وتمسح بـ [[--yes]]، وتمسح من السيرفر بـ [[--remote]] بحماية lease، و [[--undo]] بيرجّع كل اللي اتمسح. Python من غير مكتبات.`, done: R`الفرع المدموج squash بيتمسح، والفرع اللي اتزوّد عليه commit بعد الدمج بيفضل، والفرع المفتوح في worktree مبيتلمسش، و [[--undo]] بيرجّع نفس الـ commit، والـ ١٠ اختبارات ناجحين على ويندوز ولينكس.`, ext: R`زوّد [[--older-than 30d]]، وناتج [[--json]] لسكربت تاني، وتشغيلها على كذا ريبو من ملف.`, sol: R`## شكله

[[feature/invoice]] اندمج بـ [[git merge --squash]]. git نفسه رافض يمسحه:

~~~text git branch -d feature/invoice
error: the branch 'feature/invoice' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D feature/invoice'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
~~~

~~~text python gitsweep.py
[ ] feature/cart-ui      2483fba  شغال
[ ] feature/gift         5d117a1  عندك بس
[x] feature/invoice      b0d893a  مدموج squash
[x] fix/phone            c7a2372  مدموج
[ ] main                 8e6d5e0  مفتوح في فولدر
2 هيتمسحوا. للتنفيذ زوّد --yes
~~~

~~~text python gitsweep.py --yes
[ ] feature/cart-ui      2483fba  شغال
[ ] feature/gift         5d117a1  عندك بس
[x] feature/invoice      b0d893a  مدموج squash
[x] fix/phone            c7a2372  مدموج
[ ] main                 8e6d5e0  مفتوح في فولدر
✓ اتمسح feature/invoice
✓ اتمسح fix/phone
للرجوع: python gitsweep.py --undo
~~~

~~~text python gitsweep.py --undo
✓ رجع feature/invoice عند b0d893a
✓ رجع fix/phone عند c7a2372
~~~

## الملفات وترتيب البناء

~~~text
tools/
  gitsweep.py
  test_gitsweep.py
~~~

1. [[git()]]: مكان واحد بيشغّل git، وبيفرّق بين «لأ» (رقم خروج ١ متوقع) و «وقع».
2. [[branches()]]: كل البيانات في أمر واحد.
3. [[is_ancestor()]] و [[is_squashed()]] و [[classify()]]: القرار. دي اللي الاختبارات بتضرب فيها.
4. [[sweep()]] و [[undo()]].

## الكود

~~~python gitsweep.py
#!/usr/bin/env python3
"""gitsweep: ينضّف الفروع اللي شغلها دخل الأساسي، حتى لو اندمجت squash.

  python gitsweep.py                  يعرض بس
  python gitsweep.py --yes            يمسح المحلي، ويكتب ملف رجوع
  python gitsweep.py --yes --remote   ومعاه نسخته على origin
  python gitsweep.py --undo           يرجّع آخر مسح محلي
"""
import argparse
import fnmatch
import subprocess
import sys
from pathlib import Path


class GitError(Exception):
    pass


def git(*args, ok=(0,)):
    p = subprocess.run(["git", *args], capture_output=True, text=True, encoding="utf-8")
    if p.returncode not in ok:
        raise GitError(p.stderr.strip() or f"git {args[0]} رجّع {p.returncode}")
    return p


def out(*args):
    return git(*args).stdout.strip()


def branches():
    fmt = "%(refname:lstrip=2)%09%(objectname)%09%(upstream)%09%(upstream:track,nobracket)%09%(worktreepath)"
    for line in git("for-each-ref", f"--format={fmt}", "refs/heads").stdout.splitlines():
        name, sha, upstream, track, tree = line.split("\t")
        yield {"name": name, "sha": sha, "upstream": upstream, "track": track, "tree": tree}


def is_ancestor(sha, base):
    return git("merge-base", "--is-ancestor", sha, base, ok=(0, 1)).returncode == 0


def is_squashed(sha, base):
    """نعمل commit وهمي فيه كل شغل الفرع مرة واحدة، ونسأل git cherry لو نفس التعديل موجود في الأساسي."""
    fork = git("merge-base", base, sha, ok=(0, 1)).stdout.strip()
    if not fork:
        return False
    if out("rev-parse", f"{sha}^{{tree}}") == out("rev-parse", f"{fork}^{{tree}}"):
        return False                       # مفيش تغيير صافي: سيبه لصاحبه يقرر
    one = out("-c", "user.name=gitsweep", "-c", "user.email=gitsweep@localhost",
              "commit-tree", f"{sha}^{{tree}}", "-p", fork, "-m", "gitsweep")
    return out("cherry", base, one).startswith("-")


def classify(b, base, protect):
    if b["tree"]:
        return "keep", "مفتوح في فولدر"
    if any(fnmatch.fnmatch(b["name"], p) for p in protect):
        return "keep", "محمي"
    if is_ancestor(b["sha"], base):
        return "done", "مدموج"
    if is_squashed(b["sha"], base):
        return "done", "مدموج squash"
    if b["track"] == "gone":
        return "look", "اتمسح من السيرفر ومش مدموج"
    if not b["upstream"]:
        return "keep", "عندك بس"
    return "keep", "شغال"


def undo_file():
    return Path(out("rev-parse", "--git-common-dir")) / "gitsweep-undo.txt"


def delete_remote(b):
    """بيمسح بس لو السيرفر لسه عند الـ commit اللي شفناه: lease بقيمة صريحة."""
    remote = out("config", f"branch.{b['name']}.remote")
    name = out("config", f"branch.{b['name']}.merge").removeprefix("refs/heads/")
    seen = out("rev-parse", b["upstream"])
    if seen != b["sha"]:
        return f"! {remote}/{name} عليه حاجة مش عندك، سبته"
    git("push", "-q", f"--force-with-lease={name}:{seen}", remote, f":refs/heads/{name}")
    return f"✓ اتمسح {remote}/{name}"


def sweep(args):
    base = args.base
    if git("rev-parse", "--verify", "--quiet", f"{base}^{{commit}}", ok=(0, 1, 128)).returncode:
        raise GitError(f"مفيش حاجة اسمها {base}. جرّب --base main")
    protect = ["main", "master", "develop", "release/*", *args.protect]
    found = [(b, *classify(b, base, protect)) for b in branches()]
    mark = {"done": "x", "look": "?", "keep": " "}
    for b, kind, why in found:
        print(f"[{mark[kind]}] {b['name']:<20} {b['sha'][:7]}  {why}")
    done = [b for b, kind, _ in found if kind == "done"]
    if not done:
        print("مفيش حاجة تتمسح")
        return 0
    if not args.yes:
        print(f"{len(done)} هيتمسحوا. للتنفيذ زوّد --yes")
        return 0
    undo = undo_file()
    undo.write_text("".join(f"{b['sha']} {b['name']}\n" for b in done), encoding="utf-8", newline="\n")
    failed = 0
    for b in done:
        try:
            if args.remote and b["upstream"].startswith("refs/remotes/") and b["track"] != "gone":
                print(delete_remote(b))
            git("branch", "-q", "-D", b["name"])
            print(f"✓ اتمسح {b['name']}")
        except GitError as e:
            failed = 1
            print(f"✗ {b['name']}: {e}", file=sys.stderr)
    print("للرجوع: python gitsweep.py --undo")
    return failed


def undo():
    f = undo_file()
    if not f.exists():
        raise GitError("مفيش مسح سابق أرجّعه")
    left = []
    for line in f.read_text(encoding="utf-8").splitlines():
        sha, name = line.split(" ", 1)
        if git("rev-parse", "-q", "--verify", f"refs/heads/{name}", ok=(0, 1)).returncode == 0:
            print(f"! {name} موجود، سبته")
            continue
        try:
            git("branch", name, sha)
            print(f"✓ رجع {name} عند {sha[:7]}")
        except GitError as e:
            left.append(line)
            print(f"✗ {name}: {e}", file=sys.stderr)
    if left:
        f.write_text("\n".join(left) + "\n", encoding="utf-8", newline="\n")
        return 1
    f.unlink()
    return 0


def main(argv=None):
    p = argparse.ArgumentParser(description="ينضّف الفروع اللي شغلها دخل الأساسي")
    p.add_argument("--base", default="origin/main", help="الفرع اللي بنقارن بيه")
    p.add_argument("--protect", action="append", default=[], metavar="PATTERN", help="متلمسش الفروع دي")
    p.add_argument("--yes", action="store_true", help="امسح فعلًا")
    p.add_argument("--remote", action="store_true", help="وامسح نسخته على الـ remote")
    p.add_argument("--undo", action="store_true", help="رجّع آخر مسح")
    args = p.parse_args(argv)
    try:
        return undo() if args.undo else sweep(args)
    except GitError as e:
        print(f"✗ {e}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    sys.exit(main())
~~~

~~~python test_gitsweep.py
import contextlib
import io
import os
import subprocess
import tempfile
import unittest
from pathlib import Path

import gitsweep


def sh(*args):
    subprocess.run(["git", *args], check=True, capture_output=True)


def commit(file, text, msg):
    with open(file, "a", encoding="utf-8", newline="\n") as f:
        f.write(text + "\n")
    sh("add", file)
    sh("commit", "-q", "-m", msg)


class SweepTest(unittest.TestCase):
    def setUp(self):
        self.home = os.getcwd()
        self.tmp = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        os.chdir(self.tmp.name)
        sh("init", "-q", "--bare", "-b", "main", "server.git")
        sh("init", "-q", "-b", "main", "app")
        os.chdir("app")
        for k, v in {"user.name": "Ahmed", "user.email": "a@example.com", "core.autocrlf": "false"}.items():
            sh("config", k, v)
        commit("a.txt", "1", "init")
        sh("remote", "add", "origin", "../server.git")
        sh("push", "-q", "-u", "origin", "main")

    def tearDown(self):
        os.chdir(self.home)
        self.tmp.cleanup()

    def branch(self, name, push=True):
        sh("switch", "-q", "-c", name, "main")
        commit(name.replace("/", "-") + ".txt", "one", f"{name} 1")
        commit(name.replace("/", "-") + ".txt", "two", f"{name} 2")
        if push:
            sh("push", "-q", "-u", "origin", name)
        sh("switch", "-q", "main")

    def land(self, name, how):
        if how == "merge":
            sh("merge", "-q", "--no-ff", "-m", f"merge {name}", name)
        else:
            sh("merge", "-q", "--squash", name)
            sh("commit", "-q", "-m", f"{name} (#1)")
        sh("push", "-q", "origin", "main")

    def run_sweep(self, *args):
        o, e = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(o), contextlib.redirect_stderr(e):
            code = gitsweep.main(list(args))
        return code, o.getvalue() + e.getvalue()

    def names(self, where="refs/heads"):
        return gitsweep.out("for-each-ref", "--format=%(refname:lstrip=2)", where).split()

    def test_default_changes_nothing(self):
        self.branch("feat/a"); self.land("feat/a", "merge")
        code, text = self.run_sweep()
        self.assertEqual(code, 0)
        self.assertIn("[x] feat/a", text)
        self.assertIn("feat/a", self.names())

    def test_merged_is_deleted(self):
        self.branch("feat/a"); self.land("feat/a", "merge")
        self.assertEqual(self.run_sweep("--yes")[0], 0)
        self.assertEqual(self.names(), ["main"])

    def test_squash_merged_is_found(self):
        self.branch("feat/a"); self.land("feat/a", "squash")
        commit("a.txt", "later", "more work on main"); sh("push", "-q")
        self.assertIn("مدموج squash", self.run_sweep("--yes")[1])
        self.assertEqual(self.names(), ["main"])

    def test_unmerged_gone_is_kept(self):
        self.branch("feat/a"); sh("push", "-q", "origin", "--delete", "feat/a")
        code, text = self.run_sweep("--yes")
        self.assertIn("[?] feat/a", text)
        self.assertIn("feat/a", self.names())

    def test_commit_after_squash_is_kept(self):
        self.branch("feat/a"); self.land("feat/a", "squash")
        sh("switch", "-q", "feat/a"); commit("feat-a.txt", "three", "late"); sh("switch", "-q", "main")
        self.run_sweep("--yes")
        self.assertIn("feat/a", self.names())

    def test_current_worktree_and_protected_are_kept(self):
        for n in ("feat/a", "feat/b", "keep/me"):
            self.branch(n); self.land(n, "merge")
        sh("switch", "-q", "feat/a")
        sh("worktree", "add", "-q", "../b", "feat/b")
        self.run_sweep("--yes", "--protect", "keep/*")
        self.assertEqual(self.names(), ["feat/a", "feat/b", "keep/me", "main"])

    def test_remote_is_deleted_only_with_flag(self):
        self.branch("feat/a"); self.land("feat/a", "merge")
        self.run_sweep("--yes")
        self.assertIn("origin/feat/a", self.names("refs/remotes"))
        self.run_sweep("--undo")
        sh("branch", "-u", "origin/feat/a", "feat/a")
        self.run_sweep("--yes", "--remote")
        self.assertEqual(gitsweep.out("ls-remote", "--heads", "origin", "feat/a"), "")

    def test_remote_with_new_work_is_kept(self):
        self.branch("feat/a"); self.land("feat/a", "merge")
        sh("clone", "-q", "-c", "user.name=Mona", "-c", "user.email=m@example.com", "-b", "feat/a", "../server.git", "../mona")
        os.chdir("../mona"); commit("m.txt", "m", "mona"); sh("push", "-q"); os.chdir("../app")
        code, text = self.run_sweep("--yes", "--remote")      # من غير fetch: الـ lease هو اللي بيمنع
        self.assertEqual(code, 1)
        self.assertIn("feat/a", self.names())
        self.assertNotEqual(gitsweep.out("ls-remote", "--heads", "origin", "feat/a"), "")

    def test_undo_restores_same_commit(self):
        self.branch("feat/a"); self.land("feat/a", "squash")
        before = gitsweep.out("rev-parse", "feat/a")
        self.run_sweep("--yes")
        code, text = self.run_sweep("--undo")
        self.assertEqual((code, gitsweep.out("rev-parse", "feat/a")), (0, before))
        self.assertEqual(self.run_sweep("--undo")[0], 2)

    def test_bad_base_is_an_error(self):
        code, text = self.run_sweep("--base", "origin/nope", "--yes")
        self.assertEqual(code, 2)


if __name__ == "__main__":
    unittest.main()
~~~

~~~text python test_gitsweep.py
..........
----------------------------------------------------------------------
Ran 10 tests

OK
~~~

على لينكس والماك اكتب [[python3]]. (الاختبارات كل واحد فيهم بيعمل ريبو وسيرفر حقيقيين: حوالي ثانيتين على لينكس، ونص دقيقة على ويندوز.)

## الشرح: إزاي بيكتشف الـ squash

الـ squash بيعمل commit **جديد** في main فيه كل تعديلات الفرع. الهاشات مختلفة، فمفيش صلة قرابة يتسأل عنها. بس **التعديل** نفسه واحد:

1. [[merge-base]]: النقطة اللي الفرع اتفرّع منها.
2. [[git commit-tree]]: نعمل commit وهمي فيه شكل الفرع النهائي فوق النقطة دي، كأننا عملنا squash بنفسنا. مش بيتحط في أي فرع، و git بينضّفه لوحده بعدين.
3. [[git cherry BASE COMMIT]]: بيقارن **التعديلات** مش الهاشات. [[-]] يعني نفس التعديل موجود في الأساسي، و [[+]] يعني لأ.

لو اتزوّد commit بعد الدمج، التعديل الكلي بقى مختلف، فبيطلع [[+]] والفرع بيفضل. وده اختبار [[test_commit_after_squash_is_kept]].

**متى بيغلط؟** لو حد عدّل في الكود وهو بيدمج (حل تعارض مثلًا)، التعديل مبقاش هو هو، فالأداة هتقول «شغال» ومش هتمسح. الغلطة في الاتجاه الآمن.

## قرارات تستاهل تتاخد منها

- **العرض هو الافتراضي:** أي أداة بتمسح لازم تحتاج كلمة زيادة عشان تمسح.
- **[[--undo]] رخيص:** مسح الفرع مسح اسم. بنكتب الاسم والهاش في ملف **قبل** المسح، والرجوع [[git branch NAME SHA]]. بيشتغل طول ما git منضّفش الـ commits (أسبوعين على الأقل في الإعداد الافتراضي).
- **السيرفر أخطر من عندك:** [[--force-with-lease=NAME:SHA]] مع المسح يعني «امسح لو لسه عند الـ commit ده». لو زميلتك رفعت من دقيقة، بيترفض، والاختبار [[test_remote_with_new_work_is_kept]] بيثبتها من غير ما نعمل fetch أصلًا.
- **[[%(worktreepath)]]:** بيقول الفرع مفتوح في أنهي فولدر، والحالي منهم.
- **ملف الرجوع في [[--git-common-dir]]:** نفس المكان لو شغّلتها من أي worktree.` },
        { lvl: 'فكرة', t: R`حارس [[pre-push]]: الداخلي ميروحش للـ remote العام`, what: R`عندك مشروع مفتوح على GitHub ونسخة داخلية على سيرفر الشركة، من نفس الفولدر. سهوة واحدة في [[git push github]] بتنشر أسعار أو أسرار. hook بيقرا الـ refspecs قبل الرفع ويمنع الفروع الداخلية وأي commit فيه ملف داخلي. من درسين «git remote» و «git push».`, done: R`الفرع الداخلي بيروح لـ [[origin]] عادي وبيتمنع على [[github]] حتى لو غيّرت اسمه في الرفع، و main بعد ما الفرع الداخلي اندمج فيه بيتمنع، وبعد التنضيف بيعدّي.`, ext: R`زوّد فحص على محتوى الملفات (كلمة زي [[api_key=]])، ونفس الفحص على السيرفر في [[pre-receive]].`, sol: R`## شكله

~~~text git push github internal/prices:prices
✗ الفرع internal/prices داخلي، ومش بيروح لـ github
✗ commits رايحة لـ github وفيها private/:
    1640161 internal: costs
error: failed to push some refs to '../public.git'
~~~

~~~text git push github main   (بعد ما الفرع الداخلي اندمج فيه)
✗ commits رايحة لـ github وفيها private/:
    1640161 internal: costs
error: failed to push some refs to '../public.git'
~~~

## الكود

~~~bash .git/hooks/pre-push
#!/bin/sh
# .git/hooks/pre-push: يمنع الفروع الداخلية والملفات الداخلية من إنها تروح للـ remote العام
# الإعداد: git config guard.remote github ؛ git config guard.branches 'internal/*' ؛ git config guard.paths 'private/'
remote=$1 zero=0000000000000000000000000000000000000000 bad=0
public=$(git config guard.remote) || exit 0
[ "$remote" = "$public" ] || exit 0
pattern=$(git config guard.branches || echo 'internal/*')
paths=$(git config guard.paths || echo 'private/')

while read -r src sha dst theirs; do
  [ "$sha" != "$zero" ] || continue                        # مسح فرع: مفيش حاجة بتتنشر
  for name in "$__{src#refs/heads/}" "$__{dst#refs/heads/}"; do
    case $name in $pattern) echo "✗ الفرع $name داخلي، ومش بيروح لـ $remote" >&2; bad=1; break;; esac
  done
  if [ "$theirs" = "$zero" ]; then range="$sha --not --remotes=$remote"; else range="$theirs..$sha"; fi
  found=$(git log --format='%h %s' $range -- "$paths") || exit 1
  if [ -n "$found" ]; then
    echo "✗ commits رايحة لـ $remote وفيها $paths:" >&2; echo "$found" | sed 's/^/    /' >&2; bad=1
  fi
done
exit $bad
~~~

~~~bash
chmod +x .git/hooks/pre-push
git config guard.remote github
git config guard.branches 'internal/*'
git config guard.paths 'private/'
~~~

## الشرح

- **الـ hook بياخد إيه؟** اسم الـ remote في [[$1]]، وسطر لكل ref بيترفع: الاسم عندي، وهاشه، والاسم هناك، وهاشه هناك. يعني الـ refspec بعد ما git فكّه.
- **هاش كله أصفار:** في الخانة التانية يعني مسح، وفي الرابعة يعني الاسم جديد هناك.
- **الاسمين بيتفحصوا:** [[internal/prices:prices]] بيخبّي الاسم الداخلي، فبنبص على المصدر والوجهة.
- **[[--not --remotes=github]]:** لو الفرع جديد هناك، افحص بس اللي [[github]] معندوش، مش التاريخ كله.

## ليه مسح الفولدر مش كفاية

عملنا commit بيمسح [[private/]] من main، وجرّبنا تاني:

~~~text لسه ممنوع
✗ commits رايحة لـ github وفيها private/:
    05288a5 chore: drop private
    1640161 internal: costs
error: failed to push some refs to '../public.git'
~~~

وده صح: الملف راح من آخر نسخة بس **موجود في التاريخ اللي هيترفع**، وأي حد يقدر يطلّعه بـ [[git show]]. لازم الـ commits نفسها متروحش.

**التصميم اللي اخترته:** إعدادات في [[git config]] بدل ما تتكتب جوه السكربت، فنفس الملف ينفع لأي ريبو. و [[exit 0]] لو مفيش إعداد، عشان ميوقفش مشروع ملوش علاقة. **وحدوده:** [[--no-verify]] بيتخطاه، وكل واحد بيركّبه عنده. لو السر حقيقي، الحماية الأساسية إن الملف ميكونش في نفس الريبو من الأول.` },
      ],
      items: [
        {
          cmd: "git branch -vv و --sort و -m",
          title: "كل فروعك في جدول: مين قدام ومين ورا ومين اتمسح، وتغيير الاسم من غير ما حاجة تقع",
          learn: R`تقرا [[git branch -vv]] وتقرر كل فرع مصيره إيه، وترتّب الفروع وتفلترها، وتغيّر اسم فرع وتربطه تاني، وتفرّق بين [[-d]] و [[-D]].`,
          out: R`[[git branch -vv]] بعد [[git fetch --prune]] بيقول [[ahead 1]] و [[behind 1]] و [[gone]] جنب الفروع، وفرع [[feature/invoice]] بقى [[feature/invoice-text]] عندك وعلى السيرفر.`,
          desc: R`الفرع المحلي عنده حاجتين: الـ commit اللي واقف عليه، و upstream، يعني الفرع اللي على السيرفر اللي بيتقارن بيه. [[git branch -vv]] بيوريهم مع بعض، وده أسرع كشف حالة في git.

وباقي [[git branch]] بيشتغل على نفس الاتنين: [[-m]] بيغيّر الاسم، و [[-u]] بيغيّر الـ upstream، و [[-f]] بينقل الفرع لـ commit تاني، و [[-d]] بيمسح الاسم.`,
          example: R`git fetch --prune
git branch -vv
git branch --sort=-committerdate
git branch -m feature/invoice feature/invoice-text
git branch -u origin/feature/cart-ui
git branch -d fix/phone`,
          lines: [
            R`هات حال السيرفر دلوقتي، و [[--prune]] يشيل أسامي الفروع اللي اتمسحت هناك.`,
            R`كل فرع محلي: آخر commit، والـ upstream بين قوسين، وقدام ولا ورا بكام.`,
            R`الأحدث شغلًا فوق. الـ [[-]] بتقلب الترتيب.`,
            R`غيّر الاسم: القديم وبعدين الجديد. لو كتبت اسم واحد بيغيّر اسم الفرع اللي انت عليه.`,
            R`[[-u]] ([[--set-upstream-to]]): اربط الفرع الحالي بالفرع ده اللي على السيرفر.`,
            R`امسح الفرع لو شغله محفوظ في مكان تاني. لو مش محفوظ بيرفض.`,
          ],
          try: R`على ريبو المعمل: اعرف أنهي فرع نسخته اتمسحت من السيرفر وامسحه، وغيّر اسم [[feature/invoice]] لـ [[feature/invoice-text]] عندك وعلى السيرفر.`,
          sol: R`~~~bash
git fetch --prune
git branch -vv                      # fix/phone قدامه gone
git branch -d fix/phone
git branch -m feature/invoice feature/invoice-text
git push -u origin feature/invoice-text      # الجديد الأول
git push origin --delete feature/invoice     # وبعدين امسح القديم
git branch -vv
~~~

من غير [[--prune]] مش هتشوف [[gone]]. ومن غير [[-u]] الفرع بيفضل مربوط بالاسم القديم و [[git push]] بيقف.`,
          teach: R`## المعمل: ريبو وزميلة

محتاجين ريبو فيه حالات حقيقية: فرع قدام، وفرع ورا، وفرع اندمج واتمسح من السيرفر، وفرع مالوش نسخة. احفظ [[make.sh]] من درس «HEAD~2 و @{u} و commit:file»، والسكربت ده جنبه:

~~~bash team.sh
#!/bin/sh
# شغّله جوه shop: بيزوّد زميلة (فولدر mona) وفروع بحالات مختلفة، بهاشات ثابتة
set -e
as() { # as <الاسم> <التاريخ>
  GIT_AUTHOR_NAME=$1 GIT_AUTHOR_EMAIL="$(echo "$1" | tr A-Z a-z)@example.com" GIT_AUTHOR_DATE="$2T10:00:00+0200"
  GIT_COMMITTER_NAME=$GIT_AUTHOR_NAME GIT_COMMITTER_EMAIL=$GIT_AUTHOR_EMAIL GIT_COMMITTER_DATE=$GIT_AUTHOR_DATE
  export GIT_AUTHOR_NAME GIT_AUTHOR_EMAIL GIT_AUTHOR_DATE GIT_COMMITTER_NAME GIT_COMMITTER_EMAIL GIT_COMMITTER_DATE
}
save() { echo "$2" >> "$1"; git add "$1"; git commit -q -m "$3"; }   # save <الملف> <السطر> <الرسالة>

git push -q origin main
as Mona 2026-11-26
git clone -q -c core.autocrlf=false ../shop.git ../mona
( cd ../mona; git config user.name Mona; git config user.email mona@example.com
  git switch -q -c feature/cart-ui
  save src/cart-ui.js "export const badge = n => '<b>' + n + '</b>'" "feat: cart badge"
  git push -q -u origin feature/cart-ui )
git fetch -q
git switch -q feature/cart-ui

as Ahmed 2026-11-27
git switch -q -c feature/invoice main
save src/invoice.js "export const invoice = sum => 'Total: ' + sum" "feat: invoice text"
git push -q -u origin feature/invoice
as Ahmed 2026-11-28
save src/invoice.js "export const vat = sum => sum * 0.14" "feat: vat line"

as Ahmed 2026-11-29
git switch -q -c fix/phone main
save src/phone.js "export const phoneOk = t => /^01[0125][0-9]{8}$/.test(t)" "fix: check phone"
git push -q -u origin fix/phone
as Ahmed 2026-11-30
git switch -q main
git merge -q --no-ff -m "Merge branch 'fix/phone'" fix/phone
git push -q origin main

as Mona 2026-12-01
( cd ../mona
  git push -q origin --delete fix/phone
  save src/cart-ui.js "export const empty = '<p>Cart is empty</p>'" "feat: empty cart"
  git push -q )
git branch -vv
~~~

~~~text mkdir -p ~/lab/gitteam && cd ~/lab/gitteam ثم sh make.sh && cd shop && sh ../team.sh
  feature/cart-ui 2483fba [origin/feature/cart-ui] feat: cart badge
  feature/gift    5d117a1 feat: add gift cards
  feature/invoice b0d893a [origin/feature/invoice: ahead 1] feat: vat line
  fix/phone       c7a2372 [origin/fix/phone] fix: check phone
* main            282c598 [origin/main] Merge branch 'fix/phone'
~~~

بقى عندك [[shop]] (انت أحمد)، و [[mona]] (فولدر زميلتك منى)، و [[shop.git]] (السيرفر). التواريخ ثابتة، فالهاشات هتطلع عندك زي اللي هنا.

على ويندوز شغّل السكربتات من Git Bash. وأوامر git نفسها زي بعضها في PowerShell.

---

## ١. اقرا [[git branch -vv]]

| الأمر | بيوري إيه |
|---|---|
| [[git branch]] أو [[git branch --list]] | الأسامي بس، والنجمة على الحالي |
| [[git branch -v]] أو [[git branch --verbose]] | الاسم والـ commit وقدام/ورا، من غير اسم الـ upstream |
| [[git branch -vv]] | زوّد اسم الـ upstream |
| [[git branch -r]] أو [[git branch --remotes]] | نسخ فروع السيرفر اللي عندك ([[origin/...]]) |
| [[git branch -a]] أو [[git branch --all]] | المحلي ونسخ السيرفر |
| [[git branch --show-current]] | اسم الفرع الحالي بس، للسكربتات. فاضي لو detached |

الناتج اللي فوق طلع قبل ما نسأل السيرفر. [[ahead]] و [[behind]] محسوبين من **آخر fetch**، مش من السيرفر نفسه:

~~~text git fetch
From ../shop
   2483fba..6d5a300  feature/cart-ui -> origin/feature/cart-ui
~~~

~~~text git branch -vv
  feature/cart-ui 2483fba [origin/feature/cart-ui: behind 1] feat: cart badge
  feature/gift    5d117a1 feat: add gift cards
  feature/invoice b0d893a [origin/feature/invoice: ahead 1] feat: vat line
  fix/phone       c7a2372 [origin/fix/phone] fix: check phone
* main            282c598 [origin/main] Merge branch 'fix/phone'
~~~

[[feature/cart-ui]] بقى [[behind 1]]: منى رفعت commit. بس [[fix/phone]] لسه شكله عادي، مع إنه اتمسح من السيرفر. [[fetch]] العادي بيزوّد ومبيشيلش:

~~~text git fetch --prune
From ../shop
 - [deleted]         (none)     -> origin/fix/phone
~~~

~~~text git branch -vv
  feature/cart-ui 2483fba [origin/feature/cart-ui: behind 1] feat: cart badge
  feature/gift    5d117a1 feat: add gift cards
  feature/invoice b0d893a [origin/feature/invoice: ahead 1] feat: vat line
  fix/phone       c7a2372 [origin/fix/phone: gone] fix: check phone
* main            282c598 [origin/main] Merge branch 'fix/phone'
~~~

دلوقتي الجدول كامل. كل سطر ليه قرار:

| اللي مكتوب | يعني | تعمل إيه |
|---|---|---|
| [[[origin/x]]] | زي السيرفر بالظبط | ولا حاجة |
| [[[origin/x: ahead 1]]] | عندك commit مترفعش | [[git push]] |
| [[[origin/x: behind 1]]] | السيرفر فيه جديد | [[git pull]] |
| [[[origin/x: ahead 2, behind 1]]] | اتفرّعوا: شغل عندك وشغل هناك | rebase أو merge، في درس [[git pull]] تحت |
| [[[origin/x: gone]]] | الفرع اتمسح من السيرفر، غالبًا اندمج | [[git branch -d x]] |
| من غير أقواس | مالوش upstream: عندك بس | [[git push -u]] لو يهمك |

> [[feature/gift]] من غير أقواس. لو اللابتوب ضاع النهارده، الفرع ده ضاع معاه.

---

## ٢. رتّب وفلتر

أبجدي ملوش معنى لما الفروع تبقى ٤٠. اللي يهمك آخر حاجة اشتغلت عليها:

~~~text git branch --sort=-committerdate
* main
  fix/phone
  feature/invoice
  feature/cart-ui
  feature/gift
~~~

[[git branch --sort]] بياخد أي حقل، و [[-]] قبله يعني من الكبير للصغير. وعشان متكتبهاش كل مرة:

| الإعداد | بيعمل إيه |
|---|---|
| [[branch.sort]] | ترتيب [[git branch]] الافتراضي: [[git config --global branch.sort -committerdate]] |

للفلترة بالاسم لازم [[--list]]:

~~~text git branch --list 'feature/*'
  feature/cart-ui
  feature/gift
  feature/invoice
~~~

~~~text git branch feature/*   (من غير --list)
fatal: 'feature/*' is not a valid branch name
hint: See 'git help check-ref-format'
hint: Disable this message with "git config set advice.refSyntax false"
~~~

من غير [[--list]] git فهم إنك عايز **تعمل** فرع اسمه كده. وحط quotes عشان الـ shell ميفسّرش النجمة.

| الفلتر | بيطلّع |
|---|---|
| [[git branch --merged]] | الفروع اللي كل شغلها موجود في الحالي |
| [[git branch --no-merged]] | اللي فيها شغل مش في الحالي |
| [[git branch --contains a1b2c3d]] | اللي فيها الـ commit ده |

> [[--merged]] مبيشوفش الفرع اللي اندمج «Squash and merge»، لأن الـ commits بتاعته اتكتبت من جديد في main. المشروع الكبير في الوحدة دي بيحلها.

### شكل على مزاجك: [[git branch --format]]

~~~text git branch --format='%(refname:short) | %(committerdate:short) | %(authorname) | %(upstream:track)'
main | 2026-11-30 | Ahmed | 
fix/phone | 2026-11-29 | Ahmed | [gone]
feature/invoice | 2026-11-28 | Ahmed | [ahead 1]
feature/cart-ui | 2026-11-26 | Mona | [behind 1]
feature/gift | 2026-11-22 | Sara | 
~~~

في السكربتات استخدم [[git for-each-ref]]: نفس الحقول، وشكله مبيتأثرش بإعدادات حد، وبيشتغل على أي نوع ref:

~~~text git for-each-ref --sort=-committerdate --count=3 --format='%(committerdate:short) %(refname:short)' refs/heads refs/remotes
2026-12-01 origin/feature/cart-ui
2026-11-30 main
2026-11-30 origin
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[git for-each-ref --sort]] | الترتيب بأي حقل |
| [[git for-each-ref --count]] | أول كام واحد بس |
| [[git for-each-ref --format]] | الحقول اللي تتطبع |

السطر [[origin]] لوحده هو [[origin/HEAD]]: الاسم المختصر للفرع الأساسي عند السيرفر. لو السكربت بيمشي على فروع السيرفر، استثنيه.

---

## ٣. غيّر الاسم

~~~text git branch -m feature/invoice feature/invoice-text ثم git branch -vv
* main                 282c598 [origin/main] Merge branch 'fix/phone'
  fix/phone            c7a2372 [origin/fix/phone: gone] fix: check phone
  feature/invoice-text b0d893a [origin/feature/invoice: ahead 1] feat: vat line
  feature/cart-ui      2483fba [origin/feature/cart-ui: behind 1] feat: cart badge
  feature/gift         5d117a1 feat: add gift cards
~~~

الاسم اتغيّر عندك، بس بص على القوسين: لسه [[origin/feature/invoice]]. [[git branch --move]] ([[-m]]) مبيلمسش السيرفر. فأول [[git push]]:

~~~text git push
fatal: The upstream branch of your current branch does not match
the name of your current branch.  To push to the upstream branch
on the remote, use

    git push origin HEAD:feature/invoice

To push to the branch of the same name on the remote, use

    git push origin HEAD
...
~~~

السيرفر مفيهوش «غيّر الاسم». بترفع الجديد، وتمسح القديم، بالترتيب ده:

~~~text git push -u origin feature/invoice-text
To ../shop.git
 * [new branch]      feature/invoice-text -> feature/invoice-text
branch 'feature/invoice-text' set up to track 'origin/feature/invoice-text'.
~~~

~~~text git push origin --delete feature/invoice
To ../shop.git
 - [deleted]         feature/invoice
~~~

ولو حد تاني شغال على الفرع، يعمل عنده: [[git fetch --prune]] و [[git branch -m OLD NEW]] و [[git branch -u origin/NEW]].

### أخطاء التسمية

~~~text git branch -m main   (وانت على فرع تاني)
fatal: a branch named 'main' already exists
~~~

~~~text git branch -m 'bad name'
fatal: 'bad name' is not a valid branch name
hint: See 'git help check-ref-format'
hint: Disable this message with "git config set advice.refSyntax false"
~~~

~~~text git branch -m feature   (وفيه فروع اسمها feature/...)
error: 'refs/heads/feature/cart-ui' exists; cannot create 'refs/heads/feature'
fatal: branch rename failed
~~~

الأخيرة غريبة: [[feature]] اسم سليم، بس git بيخزّن [[feature/cart-ui]] كأن [[feature]] فولدر. مينفعش الاسم يبقى ملف وفولدر مع بعض.

| الخيار | بيعمل إيه |
|---|---|
| [[git branch --move]] أو [[-m]] | يغيّر الاسم، ويرفض لو الجديد موجود |
| [[git branch -M]] | يغيّر الاسم حتى لو الجديد موجود، واللي كان بالاسم ده بيتمسح |

> **ويندوز والماك:** تغيير حرف كابيتال بس ([[fix/UI]] لـ [[fix/ui]]) بيقول [[already exists]]، لأن نظام الملفات شايفهم نفس الاسم. استخدم [[git branch -M fix/UI fix/ui]]. [[-M]] يعني غيّر حتى لو الاسم الجديد موجود، فمتستخدمهاش في غير الحالة دي: لو فيه فرع تاني بالاسم ده بيتمسح.

---

## ٤. الـ upstream: اربط وفك

~~~text git push على فرع مالوش upstream
fatal: The current branch feature/gift has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin feature/gift

To have this happen automatically for branches without a tracking
upstream, see 'push.autoSetupRemote' in 'git help config'.
~~~

الحل العادي [[git push -u origin HEAD]]. ولو الفرع موجود على السيرفر بالفعل، اربط من غير رفع:

~~~text git branch -u origin/feature/gift   (قبل ما يترفع)
fatal: the requested upstream branch 'origin/feature/gift' does not exist
hint:
hint: If you are planning on basing your work on an upstream
hint: branch that already exists at the remote, you may need to
hint: run "git fetch" to retrieve it.
...
~~~

~~~text بعد git push origin feature/gift
branch 'feature/gift' set up to track 'origin/feature/gift'.
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git branch --set-upstream-to]] أو [[-u]] | يربط الفرع الحالي، أو اللي تكتب اسمه في الآخر |
| [[git branch --unset-upstream]] | يفك ربط الفرع الحالي، والفرع نفسه زي ما هو |

والربط ده سطرين في [[.git/config]]، لا أكتر:

| الإعداد | معناه |
|---|---|
| [[branch.<name>.remote]] | أنهي remote بيتسحب منه |
| [[branch.<name>.merge]] | أنهي فرع هناك، باسمه الكامل [[refs/heads/...]] |

~~~text git config --get-regexp '^branch.feature/invoice'   (بعد -m وقبل الرفع)
branch.feature/invoice-text.remote origin
branch.feature/invoice-text.merge refs/heads/feature/invoice
~~~

أهو سبب الـ error اللي فوق: العنوان اتغيّر، والـ [[merge]] لسه القديم.

ممكن كمان تربط فرعك بـ [[origin/main]] عن قصد، عشان [[git status]] يقولك بعدت عن main قد إيه:

~~~text git branch --set-upstream-to=origin/main feature/gift ثم git status -sb
## feature/gift...origin/main [ahead 1, behind 3]
~~~

بس ساعتها [[git push]] من غير اسم هيقف، لأن الاسمين مختلفين.

---

## ٥. امسح من غير خوف

| الأمر | بيمسح إمتى |
|---|---|
| [[git branch -d]] أو [[git branch --delete]] | لو الشغل محفوظ في الـ upstream، أو في الحالي لو مالوش upstream |
| [[git branch -D]] | دايمًا. اختصار لـ [[--delete --force]] |
| [[git branch -dr origin/x]] | ينسى نسختك من فرع السيرفر. السيرفر نفسه متلمسش |

~~~text git branch -d feature/invoice-text
warning: deleting branch 'feature/invoice-text' that has been merged to
         'refs/remotes/origin/feature/invoice-text', but not yet merged to HEAD
Deleted branch feature/invoice-text (was b0d893a).
~~~

اتمسح مع تحذير: الشغل مش في main، بس موجود على السيرفر، فهو محفوظ. والفرعين مع بعض كل واحد بحكمه:

~~~text git branch -d fix/ui feature/search-v2
error: the branch 'feature/search-v2' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D feature/search-v2'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
Deleted branch fix/ui (was 282c598).
~~~

[[git branch -D feature/gift]] مسحت غلط؟ الرقم مكتوب في الناتج: [[Deleted branch feature/gift (was 5d117a1)]]. ترجّعه بـ [[git branch feature/gift 5d117a1]]. الفرع اسم، والـ commits لسه موجودة.

ومش هتقدر تمسح الفرع اللي انت عليه:

~~~text git branch -d main
error: cannot delete branch 'main' used by worktree at '~/lab/gitteam/shop'
~~~

### كل اللي اتمسح من السيرفر، مرة واحدة

~~~text git for-each-ref --format='%(refname:short) %(upstream:track)' refs/heads | awk '$2=="[gone]"{print $1}' | xargs -n 1 git branch -d
Deleted branch fix/phone (was c7a2372).
~~~

في PowerShell:

~~~powershell
git for-each-ref --format='%(refname:short) %(upstream:track)' refs/heads |
  Where-Object { $_ -match ' \[gone\]$' } | ForEach-Object { git branch -d ($_ -split ' ')[0] }
~~~

### [[git branch --delete-merged]]، ومش اللي انت فاكره

خيار جديد (شغال في git 2.56، وفي 2.43 بيقول [[unknown option]]). بياخد نمط لفروع upstream، وبيمسح الفروع المحلية المربوطة **بفرع تاني زي main** وشغلها نزل فيه:

~~~text git branch -vv --list 'feature/menu' ثم git branch --delete-merged 'origin/*' --dry-run
  feature/menu 3f15c7a [origin/main] feat: menu
Would delete branch feature/menu (was 3f15c7a).
~~~

على فروع المعمل العادية (كل واحد مربوط بنفس اسمه) وعلى [[gone]] مطلّعش حاجة خالص. فهو لطريقة شغل معيّنة، وسطر [[gone]] اللي فوق لسه هو الحل العام. وجرّبه بـ [[--dry-run]] الأول.

---

## ٦. انقل الفرع أو انسخه

| الأمر | بيعمل إيه |
|---|---|
| [[git branch -f]] أو [[git branch --force]] | يخلي الفرع يشاور على commit تاني من غير ما تروحله |
| [[git branch -c]] أو [[git branch --copy]] | نسخة من الفرع بإعداداته وتاريخه |

[[git branch -f feature/cart-ui origin/feature/cart-ui]] بيوصّل فرع مش واقف عليه لآخر السيرفر. ولو عليه commits مش مرفوعة بتروح من الفرع (بس لسه في الـ reflog). ومبيشتغلش على فرعك الحالي:

~~~text git branch -f feature/gift HEAD~1   (وانت عليه)
fatal: cannot force update the branch 'feature/gift' used by worktree at '~/lab/gitteam/shop'
~~~

للحالي استخدم [[git reset]].

---

## الخلاصة

- [[git fetch --prune]] وبعده [[git branch -vv]]: ده كشف الحالة.
- تغيير الاسم تلات خطوات: [[-m]]، وارفع الجديد بـ [[-u]]، وامسح القديم.
- [[-d]] هو العادي. لو رفض، اقرا السبب قبل ما تكتب [[-D]].
- أي فرع اتمسح يرجع برقمه.`,
          deep: {
            why: R`لو مش عارف حال فروعك، هتعمل واحدة من اتنين: تسيب ٤٠ فرع ومتعرفش أنهي فيه شغل مش محفوظ، أو تمسح بـ [[-D]] وتضيّع حاجة. الجدول ده بيخلي القرار في ثانية.`,
            how: R`الفرع ملف صغير (أو سطر في [[.git/packed-refs]]) فيه هاش. الـ upstream إعدادين في [[.git/config]]. وعند العرض git بيعد الـ commits اللي موجودة في ناحية ومش في التانية بين الفرع و [[refs/remotes/origin/x]]: ده الـ ahead والـ behind. و [[gone]] يعني الإعداد موجود بس الـ ref اللي بيشاور عليه مبقاش موجود عندك.`,
            when: R`أول اليوم، وبعد أي دمج، وقبل ما تمسح، وقبل ما تفرمت الجهاز (دوّر على أي فرع من غير أقواس أو [[ahead]]).`,
            mistakes: R`تفتكر [[behind 0]] معناها السيرفر مفيهوش جديد من غير ما تعمل fetch. وتستنى [[gone]] تظهر من غير [[--prune]]. وتغيّر الاسم بـ [[-m]] وتنسى السيرفر. وتكتب [[-D]] كعادة. وتعمل فلترة من غير [[--list]].`,
          },
          ref: [
            { t: "git docs: git-branch", url: "https://git-scm.com/docs/git-branch" },
            { t: "git docs: git-for-each-ref", url: "https://git-scm.com/docs/git-for-each-ref" },
            { t: "Pro Git: Branch Management", url: "https://git-scm.com/book/en/v2/Git-Branching-Branch-Management" },
          ],
          pre: ["git/git switch / branch", "git/git remote / push / pull", { to: "git/HEAD~2 و @{u} و commit:file", why: R`فيه [[make.sh]] بتاع المعمل` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) الفروع مرتبة بالأحدث. (٢) فروع السيرفر اللي عندك نسخة منها بس. (٣) اسم الفرع الحالي لوحده. (٤) الفروع اللي فيها شغل مش في الحالي. (٥) فك ربط الفرع الحالي بالسيرفر. (٦) رجّع فرع [[x]] اتمسح وكان عند [[5d117a1]].`, done: R`الستة من غير ما تبص، وعارف ليه [[git branch feature/*]] مش فلتر.`, sol: R`~~~bash
git branch --sort=-committerdate     # ١
git branch -r                        # ٢
git branch --show-current            # ٣
git branch --no-merged               # ٤
git branch --unset-upstream          # ٥
git branch x 5d117a1                 # ٦
~~~

[[git branch NAME]] معناها «اعمل فرع». الفلتر محتاج [[--list]] والنمط بين quotes.

الغلط الشائع في الأول: تنسى الـ [[-]]، فالأقدم يطلع فوق.` },
            { lvl: 'تطبيق', t: R`اقرا الجدول ده وقول لكل فرع: يتمسح، ولا يترفع، ولا يتسحب، ولا فيه خطر؟ وبعدين قول أنهي واحد [[git branch -d]] هيرفضه لو مسحته وانت على main.

~~~text git fetch --prune ثم git branch -vv
  feature/cart-ui 2483fba [origin/feature/cart-ui: behind 1] feat: cart badge
  feature/gift    5d117a1 feat: add gift cards
  feature/invoice b0d893a [origin/feature/invoice: ahead 1] feat: vat line
  fix/phone       c7a2372 [origin/fix/phone: gone] fix: check phone
* main            282c598 [origin/main] Merge branch 'fix/phone'
~~~`, done: R`حكمت على الخمسة، وجرّبت [[git branch -d]] على واحد واحد وطلع زي توقعك.`, sol: R`| الفرع | الحكم |
|---|---|
| [[fix/phone]] | اندمج واتمسح من السيرفر: [[git branch -d fix/phone]] |
| [[feature/invoice]] | عندك commit زيادة: [[git push]] |
| [[feature/cart-ui]] | منى رفعت commit جديد: [[git pull]] |
| [[feature/gift]] | **خطر**: مالوش نسخة غير هنا. [[git push -u origin feature/gift]] |
| [[main]] | زي السيرفر، مفيش حاجة تتعمل |

[[-d]] هيرفض [[feature/gift]] (مش في main ومالوش upstream) و [[feature/invoice]] (فيه commit مش على الـ upstream). وهيقبل [[feature/cart-ui]] مع تحذير: مش في main، بس كله على السيرفر. وهيقبل [[fix/phone]]: الـ upstream بتاعه راح، فبيقارن بالحالي، وهو مدموج في main.` },
            { lvl: 'تطبيق', t: R`حالة: مشروع قديم فرعه الأساسي [[master]]، والفريق قرر [[main]]. اعمل ريبو زي ده في فولدر جديد، ومعاه clone لزميلة، وغيّر الاسم عندك وعلى السيرفر وعندها. هتقابل رفض من السيرفر: اقراه وحلّه.`, done: R`[[git ls-remote --symref origin HEAD]] بيقول [[refs/heads/main]]، ومفيش [[master]] على السيرفر، و [[git status -sb]] عند الزميلة بيقول [[main...origin/main]].`, sol: R`~~~bash
git init -q --bare -b master ../old.git        # السيرفر القديم
git init -q -b master . && echo 1 > a && git add a && git commit -qm init
git remote add origin ../old.git && git push -qu origin master
git clone -q ../old.git ../old-mona

git branch -m master main
git push -u origin main
git push origin --delete master
~~~

~~~text آخر أمر بيترفض
remote: error: By default, deleting the current branch is denied, because the next        
remote: 'git clone' won't result in any file checked out, causing confusion.        
...
To ../old.git
 ! [remote rejected] master (deletion of the current branch prohibited)
error: failed to push some refs to '../old.git'
~~~

السيرفر عنده HEAD هو كمان: الفرع الأساسي اللي بينزل مع [[git clone]]. لازم يتغيّر الأول. على GitHub: Settings ثم General ثم Default branch. وعلى سيرفر بتاعك:

~~~bash
git -C ../old.git symbolic-ref HEAD refs/heads/main
git push origin --delete master
git remote set-head origin --auto      # حدّث origin/HEAD عندك
~~~

عند الزميلة [[git pull]] بيقف بكلام مش واضح:

~~~text git pull
From ~/lab/gitteam/old/../old
 * [new branch]      main       -> origin/main
Your configuration specifies to merge with the ref 'refs/heads/master'
from the remote, but no such ref was fetched.
~~~

الترجمة: «انا مربوط بـ [[master]]، ومبقاش موجود». الحل عندها:

~~~bash
git fetch --prune
git branch -m master main
git branch -u origin/main main
git remote set-head origin --auto
~~~

~~~text
branch 'main' set up to track 'origin/main'.
'origin/HEAD' has changed from 'master' and now points to 'main'
## main...origin/main
~~~

وبعدها دوّر في المشروع على الاسم القديم: ملفات الـ CI وسكربت النشر ([[git grep -n master]]). دي اللي بتقع بعد يومين من غير ما حد يربطها بالتغيير.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك غيّر اسم الفرع بـ [[git branch -m feature/invoice feature/bill]]، ودلوقتي [[git push]] بيقول [[The upstream branch of your current branch does not match]]. فيه حلّين حسب هو عايز إيه. اعمل المشكلة وجرّب الاتنين.`, done: R`في الأول الشغل راح لـ [[feature/invoice]] على السيرفر، وفي التاني بقى فيه [[feature/bill]] والفرع مربوط بيه.`, sol: R`**حل ١: غيّرت الاسم عندي بس، والسيرفر يفضل زي ما هو** (مثلًا فيه PR مفتوح عليه):

~~~text git push origin HEAD:feature/invoice
To ../shop.git
   67aab9d..b0d893a  HEAD -> feature/invoice
~~~

**حل ٢: الاسم الجديد على السيرفر كمان:**

~~~text git branch --unset-upstream; git push -u origin HEAD
To ../shop.git
 * [new branch]      HEAD -> feature/bill
branch 'feature/bill' set up to track 'origin/feature/bill'.
~~~

~~~text git branch -vv --list feature/bill ثم git ls-remote --heads origin 'feature/*' | cut -f2
* feature/bill b0d893a [origin/feature/bill] feat: vat line
refs/heads/feature/bill
refs/heads/feature/cart-ui
refs/heads/feature/invoice
~~~

[[--unset-upstream]] مش شرط: [[git push -u origin HEAD]] لوحدها بتغيّر الربط. كتبناها عشان الخطوتين يبانوا. والقديم لسه على السيرفر: [[git push origin --delete feature/invoice]] لما تتأكد إن مفيش PR عليه، لأن مسحه بيقفل الـ PR.

**رفضنا** نحط [[push.default upstream]] عشان الـ error يسكت: كده [[git push]] بيرفع على اسم مختلف في صمت، وده اللي الرسالة بتحميك منه.` },
            { lvl: 'تحدي', t: R`اكتب [[gone.sh]]: يعمل fetch بـ prune، ويمسح كل فرع نسخته اتمسحت من السيرفر، ويسيب أي فرع فيه شغل مش مدموج ويقول اسمه. جرّبه على فرع مدموج وفرع مش مدموج.`, done: R`أول مرة بيمسح [[fix/phone]]. ولو مسحت [[feature/invoice]] من السيرفر وهو مش مدموج، بيسيبه ويطبع السبب.`, sol: R`~~~bash gone.sh
#!/bin/sh
# يمسح الفروع المحلية اللي نسختها اتمسحت من السيرفر، ويسيب اللي فيه شغل مش مدموج
git fetch -q --prune || exit 1
git for-each-ref --format='%(refname:short) %(upstream:track)' refs/heads |
while read -r name track; do
  [ "$track" = "[gone]" ] || continue
  git branch -d "$name" 2> /dev/null || echo "سبت $name: فيه شغل مش مدموج، أو مفتوح في فولدر"
done
~~~

~~~text sh gone.sh
Deleted branch fix/phone (was c7a2372).
~~~

~~~text بعد git push origin --delete feature/invoice وهو مش مدموج
سبت feature/invoice: فيه شغل مش مدموج، أو مفتوح في فولدر
~~~

- **[[-d]] مش [[-D]]:** ده كل الأمان. السكربت مش بيقرر إن الشغل محفوظ، git هو اللي بيقرر.
- **[[|| exit 1]] بعد الـ fetch:** لو النت مقطوع، الحالة قديمة، فمنمسحش على أساسها.
- **مفيش احتياج تستثني [[main]]:** [[main]] عمره ما هيبقى gone، والفرع الحالي git بيرفض يمسحه.
- **فرع اندمج squash** هيتساب هنا مع إنه خلص. [[gitsweep.py]] في مشاريع الوحدة بيفهمه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare -b main s.git && git clone -q s.git r 2>/dev/null; cd r && git config user.name ali && git config user.email ali@example.com && git checkout -q -b main 2>/dev/null
echo 1 > a; git add a; git commit -qm one; git push -q -u origin main
git checkout -q -b fix/x; echo 2 > a; git commit -qam two; git push -q -u origin fix/x
git checkout -q main; git merge -q fix/x; git push -q; git push -q origin --delete fix/x; git fetch -q --prune
git branch -vv --list 'fix/*' | sed 's/ [0-9a-f]\{7,\} / SHA /'
git checkout -q -b old-name; git commit -q --allow-empty -m three; git push -q -u origin old-name
git branch -m new-name; git config branch.new-name.merge
git push > /dev/null 2>&1; echo "push=$?"
git branch -d fix/x > /dev/null; echo "d=$?"
git checkout -q main; git branch zz; git checkout -q zz; git commit -q --allow-empty -m z; git checkout -q main
git branch -d zz > /dev/null 2>&1; echo "zz=$?"
git branch --sort=refname --format='%(refname:short)' | tr '\n' ' '`, expect: [R`fix/x SHA [origin/fix/x: gone] two`, R`refs/heads/old-name`, R`push=128`, R`d=0`, R`zz=1`, R`main new-name zz`] },
          ],
        },
        {
          cmd: "git switch --detach و --track و -C",
          title: "اتنقّل من غير ما تضيّع حاجة: detached HEAD و --track و -C و --orphan، والفرق عن checkout",
          learn: R`تفتح نسخة قديمة أو فرع زميلك وانت عارف واقف فين، وتنقذ commit اتعمل على detached HEAD، وتعمل hotfix من tag، وتفهم ليه [[switch]] و [[restore]] اتفصلوا عن [[checkout]].`,
          out: R`[[git switch --detach v1.0.0]] بيوديك للنسخة القديمة، والـ commit اللي عملته هناك رجع في فرع [[hotfix/v1]] بعد ما git حذّرك إنه هيتساب.`,
          desc: R`HEAD عادةً بيشاور على **فرع**، والفرع بيشاور على commit. لما تعمل commit الفرع بيتحرك معاك. في detached HEAD، الـ HEAD بيشاور على commit على طول من غير فرع، فأي commit جديد مالوش اسم يمسكه.

[[git switch]] بيخليك تقول ده صراحة: فرع موجود، ولا فرع جديد ([[-c]])، ولا نسخة من السيرفر ([[--track]])، ولا وقفة من غير فرع ([[--detach]]). أما [[git checkout]] فبيخمّن، وساعات بيخمّن غلط.`,
          example: R`git switch feature/cart-ui
git switch -c fix/cart --no-track origin/feature/cart-ui
git switch --detach v1.0.0
git switch -c hotfix/1.0.1 v1.0.0
git switch -C try main
git switch --discard-changes main`,
          lines: [
            R`لو الفرع مش عندك وموجود على السيرفر، بيعمل نسخة محلية ويربطها لوحده.`,
            R`فرع جديد بادئ من شغل منى، ومش مربوط بفرعها.`,
            R`افتح الكود زي ما كان في [[v1.0.0]]، من غير فرع.`,
            R`فرع جديد بادئ من الـ tag. دي بداية أي hotfix.`,
            R`اعمل الفرع، ولو موجود رجّعه يبدأ من [[main]]. اللي كان عليه بيتساب.`,
            R`روح [[main]] وارمي كل تعديل متحفظش. مالهاش رجوع.`,
          ],
          try: R`على ريبو المعمل: افتح الكود عند [[v1.0.0]]، وشوف إيه الملفات اللي كانت موجودة، واعمل commit هناك، وارجع [[main]]، وبعدين هات الـ commit ده في فرع.`,
          sol: R`~~~bash
git switch --detach v1.0.0
ls src                              # cart.js و coupon.js بس
echo "// fix" >> src/coupon.js
git commit -am "fix: coupon in v1"
git switch main                     # اقرا التحذير: فيه رقم الـ commit
git branch hotfix/v1 'HEAD@{1}'     # أو الرقم اللي في التحذير
git log --oneline -2 hotfix/v1
~~~

[[HEAD@{1}]] يعني المكان اللي كنت فيه قبل آخر حركة. الـ quotes عشان PowerShell بيفهم القوس [[{]] بشكل تاني.`,
          teach: R`## ١. [[git switch]] العادي، وحكاية التخمين

~~~text git switch feature/invoice
Switched to branch 'feature/invoice'
Your branch is ahead of 'origin/feature/invoice' by 1 commit.
  (use "git push" to publish your local commits)
~~~

[[git switch -]] بيرجّعك للفرع اللي كنت عليه، زي [[cd -]].

ولو الفرع مش عندك بس على السيرفر (منى رفعته وانت عملت fetch):

~~~text git switch feature/cart-ui
Switched to a new branch 'feature/cart-ui'
branch 'feature/cart-ui' set up to track 'origin/feature/cart-ui'.
~~~

git لقى الاسم في remote واحد، فعمل نسخة محلية وربطها. ده اسمه guess. لو مش عايزه: [[--no-guess]]، ومفيد في السكربتات عشان غلطة في الاسم تقع بدل ما تعمل فرع.

### نفس الفرع في اتنين remotes

~~~text git switch feature/cart-ui   (وموجود عند origin وعند mona)
hint: Branch name 'feature/cart-ui' appears in multiple remotes:
hint:   origin
hint:   mona
hint: If you meant to check out a remote tracking branch on <remote>,
hint: you can do so by fully qualifying the name with the --track option:
hint:
hint:     git switch --track <remote>/feature/cart-ui
hint:
hint: If you'd like to always have checkouts of an ambiguous name prefer
hint: one remote, e.g. the 'origin' remote, consider setting
hint: checkout.defaultRemote=origin in your config.
fatal: 'feature/cart-ui' matched multiple (2) remote tracking branches
~~~

الرسالة فيها الحلّين: [[git switch --track origin/feature/cart-ui]] للمرة دي، أو [[git config checkout.defaultRemote origin]] على طول.

---

## ٢. فرع جديد: مربوط ولا لأ؟

| الأمر | الفرع الجديد مربوط بإيه |
|---|---|
| [[git switch -c x]] | بادئ من مكانك، ومش مربوط |
| [[git switch -c x origin/y]] | مربوط بـ [[origin/y]] لوحده |
| [[git switch --track origin/y]] | اسمه [[y]] ومربوط بـ [[origin/y]] |
| [[git switch --no-track -c x origin/y]] | بادئ من [[origin/y]] ومش مربوط |

~~~text git branch -vv بعد الأربعة
  cart-review     6d5a300 [origin/feature/cart-ui] feat: empty cart
  feature/cart-ui 6d5a300 [origin/feature/cart-ui] feat: empty cart
  feature/gift    5d117a1 feat: add gift cards
  feature/invoice b0d893a [origin/feature/invoice: ahead 1] feat: vat line
  fix/cart        6d5a300 [origin/feature/cart-ui] feat: empty cart
* fix/cart2       6d5a300 feat: empty cart
  fix/phone       c7a2372 [origin/fix/phone] fix: check phone
  main            282c598 [origin/main] Merge branch 'fix/phone'
~~~

[[fix/cart]] مربوط بفرع منى. ده غالبًا مش اللي عايزه: [[git pull]] هيجيب شغلها، و [[git push]] هيقف لأن الاسمين مختلفين. [[fix/cart2]] اتعمل بـ [[--no-track]]، وأول [[git push -u origin HEAD]] هيعمله فرعه.

> القاعدة: **هكمّل على فرع حد** يبقى [[--track]]. **هبدأ حاجة جديدة من عنده** يبقى [[--no-track]].

---

## ٣. detached HEAD: تتفرج من غير ما تلمس

~~~text git switch v1.0.0
fatal: a branch is expected, got tag 'v1.0.0'
hint: If you want to detach HEAD at the commit, try again with the --detach option.
~~~

~~~text git switch --detach v1.0.0 ثم git status
HEAD is now at 01e8f57 feat: add coupon
HEAD detached at v1.0.0
nothing to commit, working tree clean
~~~

دلوقتي الفولدر كله زي يوم الإصدار. شغّل المشروع، ابني، قارن، جرّب bug قديم. و [[git branch --show-current]] بيطبع سطر فاضي، وده اللي السكربتات بتفحصه.

### لو عملت commit هنا

~~~text git switch main بعد commit على detached HEAD
Warning: you are leaving 1 commit behind, not connected to
any of your branches:

  fc11e09 fix: coupon in v1

If you want to keep it by creating a new branch, this may be a good time
to do so with:

 git branch <new-branch-name> fc11e09

Switched to branch 'main'
Your branch is up to date with 'origin/main'.
~~~

git بيقولك الرقم والأمر. لو شفته، نفّذه. ولو قفلت الشاشة ومشفتهوش، الـ reflog بتاع HEAD شايل كل حركة:

~~~text git reflog -3
282c598 HEAD@{0}: checkout: moving from fc11e0939d1019242cb174eb2e84c17eab6ecc11 to main
fc11e09 HEAD@{1}: commit: fix: coupon in v1
01e8f57 HEAD@{2}: checkout: moving from fix/cart2 to v1.0.0
~~~

[[git branch hotfix/v1 fc11e09]] وخلاص. الـ commit بيفضل موجود ٣٠ يوم على الأقل في الإعداد الافتراضي وهو من غير اسم، وبعدها git ممكن ينضّفه.

### مين بيوقفك في detached من غير ما تقصد؟

- [[git checkout origin/x]] أو [[git checkout v1.0.0]]: [[checkout]] مبيسألش، وبيطبع الكلام الطويل ده:

~~~text git checkout v1.0.0
Note: switching to 'v1.0.0'.

You are in 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by switching back to a branch.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -c with the switch command. Example:

  git switch -c <new-branch-name>

Or undo this operation with:

  git switch -

Turn off this advice by setting config variable advice.detachedHead to false

HEAD is now at 01e8f57 feat: add coupon
~~~

- [[git rebase]] وهو واقف على تعارض، و [[git bisect]]، وفولدر submodule.
- الـ CI: بيعمل checkout لرقم commit، فـ [[git branch --show-current]] هناك فاضي. خُد اسم الفرع من متغيرات الـ CI.

---

## ٤. hotfix من نسخة قديمة

العميل على [[v1.0.0]] وفيه bug، و main فيه شغل لسه مش جاهز. مينفعش تصلّح على main وتنشره. ابدأ من الـ tag:

~~~text git switch -c hotfix/1.0.1 v1.0.0
Switched to a new branch 'hotfix/1.0.1'
~~~

صلّح، واعمل commit، و tag جديد [[v1.0.1]]، وارفع الاتنين. وبعدها **هات نفس الإصلاح في main** بـ [[git cherry-pick]]، وإلا الـ bug هيرجع في الإصدار الجاي. الحالة كاملة في تمرين التحدي تحت.

---

## ٥. [[-C]] و [[--discard-changes]]: الاتنين بيرموا

~~~text git switch -c hotfix/v1   (وهو موجود)
fatal: a branch named 'hotfix/v1' already exists
~~~

~~~text git switch -C hotfix/v1 main
Switched to and reset branch 'hotfix/v1'
~~~

[[git switch --force-create]] ([[-C]]) خلّى الفرع يبدأ من main من جديد. الإصلاح اللي كان عليه اتساب، وبيرجع من الـ reflog بتاع الفرع نفسه:

~~~text git reflog show hotfix/v1
282c598 hotfix/v1@{0}: branch: Reset to main
fc11e09 hotfix/v1@{1}: branch: Created from HEAD@{1}
~~~

أما التعديل اللي **متحفظش**، فده موضوع تاني:

~~~text git switch main وفيه تعديل في src/invoice.js
error: Your local changes to the following files would be overwritten by checkout:
	src/invoice.js
Please commit your changes or stash them before you switch branches.
Aborting
~~~

git بيرفض لما التعديل في ملف مختلف بين الفرعين. لو الملف زي بعضه في الاتنين، بيعدّي وياخد التعديل معاك ويوريك [[M]]:

~~~text git switch feature/invoice وفيه تعديل في src/price.js
Switched to branch 'feature/invoice'
M	src/price.js
Your branch is ahead of 'origin/feature/invoice' by 1 commit.
  (use "git push" to publish your local commits)
~~~

| الأمر | التعديل المتحفظش |
|---|---|
| [[git stash]] وبعدين [[git switch]] | محفوظ وبيرجع بـ [[git stash pop]] |
| [[git switch --merge]] أو [[-m]] | ييجي معاك ويندمج، وممكن يعمل تعارض |
| [[git switch --discard-changes]] | بيترمي. مفيش reflog لحاجة مدخلتش commit |
| [[git checkout --force]] أو [[-f]] | نفس اللي فوق بالاسم القديم |

---

## ٦. [[--orphan]]: فرع من غير تاريخ

لموقع التوثيق ([[gh-pages]]) أو ملفات build: فرع في نفس الريبو مالوش أي علاقة بالكود.

~~~text git switch --orphan gh-pages ثم git status
Switched to a new branch 'gh-pages'
On branch gh-pages

No commits yet

nothing to commit (create/copy files and use "git add" to track)
~~~

الفولدر بقى فاضي: [[switch --orphan]] بيشيل الملفات المتابَعة. (مش راحت، لسه في main.) أول commit هيبقى أصل جديد:

~~~text git commit -m 'docs site'
[gh-pages (root-commit) e960c12] docs site
 1 file changed, 1 insertion(+)
 create mode 100644 index.html
~~~

> **فرق مهم:** [[git checkout --orphan clean]] بيسيب كل الملفات متجهّزة للـ commit، وده بيستخدموه لما يعملوا ريبو جديد بنسخة واحدة من غير التاريخ القديم. الأمر القديم والجديد نفس الاسم وناتج مختلف.

~~~text git checkout --orphan clean; git status -s
Switched to a new branch 'clean'
A  README.md
A  src/coupon.js
A  src/phone.js
A  src/price.js
A  src/search.js
~~~

---

## ٧. [[git checkout]]: هتقابله في كل شرح قديم

| القديم | الجديد | بيعمل إيه |
|---|---|---|
| [[git checkout x]] | [[git switch x]] | روح لفرع موجود |
| [[git checkout -b x]] | [[git switch -c x]] | اعمل فرع جديد وروحله |
| [[git checkout -B x]] | [[git switch -C x]] | اعمله، ولو موجود ابدأه من جديد |
| [[git checkout --track origin/x]] أو [[-t]] | [[git switch --track origin/x]] | فرع محلي مربوط بفرع السيرفر |
| [[git checkout --detach]] | [[git switch --detach]] | اقف على commit من غير فرع |
| [[git checkout --quiet]] أو [[-q]] | [[git switch --quiet]] أو [[-q]] | من غير رسايل، الأخطاء بس |
| [[git checkout -- file]] | [[git restore file]] | ارمي تعديل الملف ده |

السطر الأخير سبب الفصل: أمر واحد بيعمل حاجتين مالهمش علاقة ببعض، واحدة منهم بترمي شغلك. وعندنا فرع اسمه [[README.md]] بالصدفة:

~~~text git checkout README.md   (عايز أرجّع الملف)
Switched to branch 'README.md'
M	README.md
~~~

عمل switch للفرع! و [[git checkout -- README.md]] هو اللي بيرجّع الملف: [[--]] معناها «اللي بعدي ملفات». مع [[switch]] و [[restore]] السؤال ده مش موجود أصلًا.

السكربتات القديمة سيبها. بس الجديد اكتبه بالاتنين الجداد، موجودين من git 2.23.

---

## الخلاصة

- [[switch]] لو مش فرع بيرفض، و [[checkout]] بيخمّن ويوقفك detached.
- عملت commit في detached؟ [[git branch NAME SHA]] قبل ما تنسى.
- hotfix: [[git switch -c hotfix/x v1.0.0]]، وبعدين cherry-pick لـ main.
- [[-C]] بيرجع من الـ reflog. [[--discard-changes]] مبيرجعش.`,
          deep: {
            why: R`نص الشغل اللي «ضاع من git» ضاع في انتقال: commit على detached HEAD محدش مسكه باسم، أو تعديل اترمى بـ [[checkout -f]]. لما تبقى عارف HEAD بيشاور على إيه، مفيش حاجة بتضيع.`,
            how: R`[[.git/HEAD]] ملف نص. على فرع مكتوب فيه [[ref: refs/heads/main]]، وفي detached مكتوب الهاش نفسه. [[git commit]] بيقرا الملف: لو ref، بينقل الـ ref. لو هاش، بيكتب الهاش الجديد مكانه ومفيش فرع بيتحرك. فلما تعمل [[git switch main]]، الملف بيتكتب فيه اسم main، والهاش اللي كان فيه مبقاش مكتوب في أي مكان غير الـ reflog. والـ reflog بيسجّل كل تغيير في HEAD، عشان كده الرجوع ممكن.`,
            when: R`[[--detach]] للفرجة والبناء من إصدار قديم والـ CI. و [[-c]] من tag للـ hotfix. و [[--track]] لما تكمّل شغل زميلك. و [[-C]] لفرع تجارب بتعيده كل شوية. و [[--orphan]] لـ gh-pages.`,
            mistakes: R`تشتغل ساعة على detached HEAD من غير ما تاخد بالك: بص على اسم الفرع في الـ prompt. وتعمل الـ hotfix من main فينزل معاه شغل مش جاهز. وتنسى تجيب الإصلاح لـ main. وتستخدم [[git checkout FILE]] من غير [[--]].`,
          },
          ref: [
            { t: "git docs: git-switch", url: "https://git-scm.com/docs/git-switch" },
            { t: "git docs: git-checkout", url: "https://git-scm.com/docs/git-checkout" },
            { t: "Pro Git: Remote Branches", url: "https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches" },
          ],
          pre: ["git/git switch / branch", { to: "git/git branch -vv و --sort و -m", why: R`منه المعمل وفكرة الـ upstream` }, { to: "git/git reflog", why: R`عشان ترجّع اللي اتساب` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) ارجع للفرع اللي كنت عليه. (٢) افتح الكود عند tag [[v1.0.0]] للفرجة. (٣) كمّل على فرع منى [[feature/cart-ui]] وانت عندك اتنين remotes. (٤) فرع جديد [[fix/cart]] بادئ من عندها ومش مربوط بيها. (٥) مقابل [[git checkout -b x]] الجديد.`, done: R`الخمسة من غير ما تبص.`, sol: R`~~~bash
git switch -                                              # ١
git switch --detach v1.0.0                                # ٢
git switch --track origin/feature/cart-ui                 # ٣
git switch -c fix/cart --no-track origin/feature/cart-ui  # ٤
git switch -c x                                           # ٥
~~~

الغلط الشائع في الرابع: تنسى [[--no-track]]، فـ [[git pull]] بعد كده يدمج شغلها في فرعك.` },
            { lvl: 'تطبيق', t: R`توقّع قبل ما تشغّل: إيه اللي هيحصل مع [[git switch origin/feature/cart-ui]]؟ ومع [[git checkout origin/feature/cart-ui]]؟ وأي واحد أخطر لو عملت بعده commit؟`, done: R`توقعت الاتنين، و [[git branch --show-current]] بعد التاني طلع فاضي.`, sol: R`~~~text git switch origin/feature/cart-ui
fatal: a branch is expected, got remote branch 'origin/feature/cart-ui'
hint: If you want to detach HEAD at the commit, try again with the --detach option.
~~~

~~~text git checkout origin/feature/cart-ui ثم git branch --show-current ثم git status
HEAD is now at 2483fba feat: cart badge
HEAD detached at origin/feature/cart-ui
~~~

التاني أخطر: وقّفك في detached. [[origin/feature/cart-ui]] مش فرع تشتغل عليه، ده علامة على آخر مكان شفته على السيرفر، و commit هناك مش هيحرّكها.

اللي كنت عايزه غالبًا: [[git switch feature/cart-ui]] من غير [[origin/]].` },
            { lvl: 'تطبيق', t: R`حالة: كنت بتجرّب bug على [[v1.0.0]]، وعملت commit بإصلاح، ورجعت [[main]]، وقفلت التيرمنال قبل ما تقرا التحذير. تاني يوم عايز الإصلاح. هاته من غير ما تكتبه تاني.`, done: R`فرع [[hotfix/v1]] عليه commit الإصلاح وتحته [[01e8f57]].`, sol: R`أول سؤال: كان على فرع؟ لأ، [[git log --all --grep=coupon]] مش هيطلّعه، لأن مفيش ref بيوصله. يبقى الـ reflog:

~~~text git reflog -3
282c598 HEAD@{0}: checkout: moving from fc11e0939d1019242cb174eb2e84c17eab6ecc11 to main
fc11e09 HEAD@{1}: commit: fix: coupon in v1
01e8f57 HEAD@{2}: checkout: moving from fix/cart2 to v1.0.0
~~~

السطر [[commit: fix: coupon in v1]] هو الرقم.

~~~bash
git branch hotfix/v1 fc11e09
git log --oneline -2 hotfix/v1
~~~

~~~text
fc11e09 fix: coupon in v1
01e8f57 feat: add coupon
~~~

- **لو السطور كتير:** [[git reflog --grep-reflog=commit]] بيطلّع حركات الـ commit بس.
- **لو الـ reflog مفيهوش:** [[git fsck --lost-found]] بيدوّر على أي commit من غير اسم.
- **يمنع التكرار:** حط اسم الفرع في الـ prompt، وعوّد إيدك إن أول commit بعد [[--detach]] يسبقه [[git switch -c]].` },
            { lvl: 'تطبيق', t: R`اعمل فرع [[gh-pages]] مالوش علاقة بتاريخ الكود، فيه [[index.html]] بس، وارجع [[main]] وتأكد إن ملفات المشروع كلها مكانها.`, done: R`[[git log --oneline gh-pages]] سطر واحد، و [[git merge-base main gh-pages]] مبيطبعش حاجة ورقم خروجه ١.`, sol: R`~~~bash
git switch --orphan gh-pages
echo '<h1>Shop docs</h1>' > index.html
git add index.html
git commit -m 'docs site'
git log --oneline
git switch main
ls
git merge-base main gh-pages; echo $?      # 1: مفيش أب مشترك
~~~

~~~text git log --oneline وانت على gh-pages
e960c12 docs site
~~~

قبل [[--orphan]] لازم الـ status يبقى نضيف. والملفات اللي git مش متابعها (زي [[node_modules]]) مش بتتشال، فهتلاقيها معاك في الفرع الجديد: متعملش [[git add .]] هناك، ضيف الملفات بالاسم.

ولو هتحدّث الموقع كل شوية، أحسن من التنقّل إنك تفتح الفرع في فولدر لوحده: درس «git worktree» تحت.` },
            { lvl: 'تحدي', t: R`hotfix كامل: العملاء على [[v1.0.0]] والخصم [[SAVE10]] المفروض يبقى [[0.15]]. main فيه ١٠ commits لسه مش للنشر. اعمل إصدار [[v1.0.1]] فيه الإصلاح ده بس، وارفعه، وهات نفس الإصلاح في [[main]].`, done: R`[[git log --oneline v1.0.0..v1.0.1]] فيه commit واحد، و [[v1.0.1]] على السيرفر، و main فيه الإصلاح.`, sol: R`~~~bash
git switch -c hotfix/1.0.1 v1.0.0
# عدّل src/coupon.js: SAVE10: 0.15
git commit -am "fix: SAVE10 is 15%"
git tag -a v1.0.1 -m "v1.0.1"
git push origin hotfix/1.0.1 v1.0.1
~~~

~~~text
To ../shop.git
 * [new branch]      hotfix/1.0.1 -> hotfix/1.0.1
 * [new tag]         v1.0.1 -> v1.0.1
~~~

~~~text git switch main ثم git cherry-pick hotfix/1.0.1
[main a85b318] fix: SAVE10 is 15%
 Date: Sun Dec 20 03:07:31 2026 +0200
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

~~~text git log --oneline --graph --decorate -3 ثم git describe hotfix/1.0.1
* a85b318 (HEAD -> main) fix: SAVE10 is 15%
*   282c598 (origin/main, origin/HEAD) Merge branch 'fix/phone'
|\  
| * c7a2372 (origin/fix/phone, fix/phone) fix: check phone
|/  
v1.0.1
~~~

- **ليه cherry-pick مش merge؟** الاتنين ينفعوا. [[git merge hotfix/1.0.1]] بيخلي main «يعرف» إن [[v1.0.1]] جواه، و [[git describe]] على main بيعدّ منه. cherry-pick أبسط لو الفرع القديم بعيد جدًا وفيه تعارضات كتير. شوف فريقك ماشي على إيه وامشي معاه.
- **ليه مش من main؟** الـ ١٠ commits كانوا هينزلوا للعميل مع الإصلاح.
- **الخطوة اللي بتتنسي** هي الأخيرة. من غيرها [[v1.1.0]] هينزل وفيه الـ bug تاني.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
echo 1 > a; git add a; git commit -qm one; git tag v1; echo 2 > a; git commit -qam two
git switch v1 > /dev/null 2>&1; echo "switch tag=$?"
git switch -q --detach v1; echo "branch: [$(git branch --show-current)] a=$(cat a)"
git commit -q --allow-empty -m lost; git switch -q main 2> /dev/null
git branch saved 'HEAD@{1}'; git log -1 --format=%s saved
git switch -q -C saved main; git log -1 --format=%s saved
git switch -q -c hot v1; git log -1 --format=%s
git switch -q --orphan pages; echo "files: [$(ls)]"
echo h > i.html; git add i.html; git commit -qm docs; git merge-base main pages; echo "base=$?"
git switch -q main; echo dirty > a; git switch -q --discard-changes main; cat a`, expect: [R`switch tag=128`, R`branch: [] a=1`, R`lost`, R`two`, R`one`, R`files: []`, R`base=1`] },
          ],
        },
        {
          cmd: "git remote show و set-url و rename",
          title: "أكتر من remote: اكشف حالته، وغيّر عنوانه، وارفع على اتنين مرة واحدة، واسأل السيرفر من غير تنزيل",
          learn: R`تضيف وتسمّي وتغيّر عنوان أي remote وتشيله وانت عارف إيه اللي بيتمسح معاه، وترفع على سيرفرين، وتسأل السيرفر بـ [[git ls-remote]] من غير clone.`,
          out: R`[[git push]] واحدة طلع تحتها [[To ../shop.git]] و [[To ../backup.git]]، و [[git ls-remote]] بيقول نفس الهاش في الاتنين.`,
          desc: R`الـ remote اسم مختصر لعنوان، ومعاه قاعدة بتقول الفروع تتحط فين. [[origin]] مش كلمة خاصة: ده الاسم اللي [[git clone]] بيختاره بس.

تقدر يبقى عندك أي عدد: [[origin]] بتاعك، و [[upstream]] الأصل، و [[backup]] نسخة احتياطية، و [[mona]] فولدر زميلتك. وكل الإعدادات دي جوه [[.git/config]] عندك: مفيش حد تاني بيشوفها، وتغييرها مبيلمسش السيرفر.`,
          example: R`git remote -v
git remote show origin
git remote add backup ../backup.git
git remote rename backup mirror
git remote set-url origin git@github.com:example/shop.git
git remote remove mirror
git ls-remote --heads origin`,
          lines: [
            R`الأسامي والعناوين: واحد للـ fetch وواحد للـ push.`,
            R`تقرير كامل: الفرع الأساسي هناك، وكل فرع حالته إيه، و [[git push]] هتعمل إيه. بيكلّم السيرفر.`,
            R`ضيف remote جديد. العنوان رابط أو مسار فولدر.`,
            R`غيّر الاسم، ومعاه نسخ الفروع: [[backup/main]] بقت [[mirror/main]].`,
            R`غيّر العنوان بس. الاسم ونسخ الفروع زي ما هي.`,
            R`شيل الـ remote من عندك، ومعاه نسخ فروعه وربط أي فرع بيه.`,
            R`اسأل السيرفر دلوقتي: إيه الفروع اللي عندك وعند أنهي commit؟ من غير ما تنزّل حاجة.`,
          ],
          try: R`على ريبو المعمل: اعمل سيرفر تاني [[../backup.git]]، وارفع عليه كل الفروع والـ tags، وتأكد إن [[main]] فيه هو نفسه اللي على [[origin]].`,
          sol: R`~~~bash
git init -q --bare -b main ../backup.git
git remote add backup ../backup.git
git push backup --all
git push backup --tags
git ls-remote backup main
git ls-remote origin main        # نفس الهاش
~~~

[[--all]] يعني كل الفروع المحلية، والـ tags ليها أمر لوحدها. و [[ls-remote]] بيسأل السيرفر نفسه، فده الإثبات، مش إن الـ push خلص من غير error.`,
          teach: R`## ١. [[git remote show]]: كشف كامل

~~~text git remote show origin
* remote origin
  Fetch URL: ../shop.git
  Push  URL: ../shop.git
  HEAD branch: main
  Remote branches:
    feature/cart-ui               tracked
    feature/invoice               tracked
    main                          tracked
    refs/remotes/origin/fix/phone stale (use 'git remote prune' to remove)
  Local branches configured for 'git pull':
    feature/cart-ui merges with remote feature/cart-ui
    feature/invoice merges with remote feature/invoice
    fix/phone       merges with remote fix/phone
    main            merges with remote main
  Local refs configured for 'git push':
    feature/cart-ui pushes to feature/cart-ui (local out of date)
    feature/invoice pushes to feature/invoice (fast-forwardable)
    main            pushes to main            (up to date)
~~~

اقراه من فوق لتحت:

- **[[HEAD branch]]:** الفرع الأساسي هناك.
- **[[tracked]]:** عندك نسخة منه، أو هتيجي مع أول fetch.
- **[[stale]]:** عندك نسخة من فرع اتمسح هناك. [[git remote prune origin]] بيشيلها.
- **[[merges with remote]]:** [[git pull]] على الفرع ده هيجيب منين.
- **آخر جزء:** [[git push]] هتعمل إيه. [[fast-forwardable]] يعني عندك جديد وهيعدّي، و [[local out of date]] يعني هيترفض.

> هل [[show]] بيغني عن fetch؟ لأ: بيسأل السيرفر وبيعرض، بس مبيحدّثش [[origin/*]] عندك. عشان كده ممكن يقول [[local out of date]] و [[git status]] لسه بيقول [[up to date]].

من غير نت: [[git remote show -n origin]] بيطبع اللي عندك بس، ومكتوب [[not queried]].

| الأمر | بيعمل إيه |
|---|---|
| [[git remote]] | أسامي الـ remotes بس، واحد في السطر |
| [[git remote --verbose]] أو [[-v]] | الاسم ومعاه عنوان الـ fetch وعنوان الـ push |
| [[git remote show]] | التقرير اللي فوق |
| [[git remote rename]] | يغيّر الاسم، وينقل نسخ الفروع وربط فروعك معاه |
| [[git remote remove]] | يشيل الـ remote ونسخ فروعه وربط أي فرع بيه. السيرفر متلمسش |
| [[git remote set-url]] | يغيّر العنوان بس |
| [[git remote get-url]] | العنوان الحقيقي اللي هيتستخدم، للسكربتات |
| [[git remote prune]] | يشيل نسخ الفروع اللي اتمسحت هناك. [[--dry-run]] للمعاينة |
| [[git remote update]] | fetch من كل الـ remotes. زي [[git fetch --all]] |
| [[git remote set-head]] | يحدّد [[origin/HEAD]]. [[--auto]] يسأل السيرفر |

~~~text git remote prune origin --dry-run
Pruning origin
URL: ../shop.git
 * [would prune] origin/fix/phone
~~~

---

## ٢. ضيف وسمّي وشيل

~~~text git remote add origin ../x.git
error: remote origin already exists.
~~~

الرسالة دي بتيجي لما تمشي ورا خطوات GitHub في ريبو عنده origin بالفعل. مش عايز تضيف، عايز **تغيّر العنوان**: [[git remote set-url]].

~~~text git remote rename backup mirror ثم git branch -r
  mirror/HEAD -> mirror/main
  mirror/feature/cart-ui
  mirror/feature/gift
  mirror/feature/invoice
  mirror/fix/phone
  mirror/main
  origin/HEAD -> origin/main
  origin/feature/cart-ui
  origin/feature/invoice
  origin/main
~~~

[[rename]] غيّر نسخ الفروع كمان، وربط الفروع المحلية. وبعد [[git remote remove mirror]] كل سطور [[mirror/...]] راحت، ومفيش حاجة على السيرفر التاني اتلمست.

### الشيل بيفك ربط فروعك

~~~text git remote remove origin: قبل وبعد
branch.feature/cart-ui.remote origin
branch.feature/cart-ui.merge refs/heads/feature/cart-ui
  feature/cart-ui 2483fba feat: cart badge
  backup/main
fatal: The current branch feature/cart-ui has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream backup feature/cart-ui
...
~~~

السطرين الأولانيين (ربط الفرع) اختفوا. فلو عايز تغيّر السيرفر، متعملش [[remove]] وبعدين [[add]]: استخدم [[set-url]]، وكل الربط بيفضل.

---

## ٣. [[set-url]]: نقل الاستضافة

~~~text git remote set-url origin ../newhost.git ثم git fetch ثم git remote -v
From ../newhost
   6d5a300..8869a65  feature/cart-ui -> origin/feature/cart-ui
origin	../newhost.git (fetch)
origin	../newhost.git (push)
~~~

الأمر نفسه مبيتأكدش إن العنوان صح. الغلطة بتبان مع أول اتصال:

~~~text git remote set-url mirror ../backup2.git ثم git fetch mirror
fatal: '../backup2.git' does not appear to be a git repository
fatal: Could not read from remote repository.

Please make sure you have the correct access rights
and the repository exists.
~~~

فبعد كل [[set-url]] اعمل [[git ls-remote origin]] أو [[git fetch]].

---

## ٤. ارفع على سيرفرين

تلات طرق، وكل واحدة ليها فخ:

**أ. عنوانين push لنفس الـ remote:**

~~~bash
git remote set-url --add --push origin ../shop.git      # الأصلي لازم يتكتب هو كمان
git remote set-url --add --push origin ../backup.git
~~~

~~~text git remote -v
origin	../shop.git (fetch)
origin	../shop.git (push)
origin	../backup.git (push)
~~~

~~~text git push
To ../shop.git
   282c598..3567659  main -> main
To ../backup.git
   282c598..3567659  main -> main
~~~

> **الفخ:** أول [[--add --push]] بيلغي العنوان الافتراضي للـ push. لو كتبت السطر التاني بس، [[git push]] هيروح لـ backup **ومش هيروح** لـ origin. عشان كده فيه سطرين، و [[git remote -v]] لازم تشوف فيه اتنين [[(push)]].

وترجع للطبيعي بـ [[git config --unset-all remote.origin.pushurl]].

**ب. مجموعة أسامي:** [[git config remotes.all 'origin backup']]، وبعدين:

~~~text git push all main
Pushing to origin
To ../shop.git
   3567659..c3c3e99  main -> main
Pushing to backup
To ../backup.git
   3567659..c3c3e99  main -> main
~~~

[[git fetch all]] و [[git remote update all]] شغالين من زمان. أما [[git push all]] فشغال في git 2.56، وفي 2.43 (Ubuntu 24.04) بيفشل لأنه بيفتكر [[all]] عنوان. متعتمدش عليه في سكربت هيشتغل على أجهزة مختلفة.

**ج. سطرين في سكربت:** [[git push origin main && git push backup main]]. أطول، بس بتشوف أنهي فيهم وقع.

وأي طريقة فيهم: لو واحد نجح والتاني وقع، السيرفرين مبقوش زي بعض. المقارنة بـ [[ls-remote]] هي الحكم.

---

## ٥. اسحب من مكان وارفع على مكان

شغال على fork: بتسحب من [[upstream]] وبترفع على نسختك. بدل ما تكتب الاسم كل مرة:

~~~text git config remote.pushDefault fork ثم git push
To ../fork.git
 * [new branch]      fix/readme -> fix/readme
~~~

| الإعداد | بيعمل إيه |
|---|---|
| [[remote.pushDefault]] | [[git push]] من غير اسم يروح فين، مهما كان الفرع مربوط بإيه |
| [[branch.<name>.pushRemote]] | نفس الفكرة لفرع واحد، وبيكسب اللي فوقه |
| [[remote.<name>.url]] | العنوان اللي بيتسحب منه ويترفع عليه |
| [[remotes.<group>]] | مجموعة أسامي تستخدمها بدل اسم remote واحد |
| [[remote.<name>.pushurl]] | عنوان الـ push لو مختلف |

---

## ٦. [[git ls-remote]]: اسأل من غير ما تنزّل

~~~text git ls-remote
From ../shop.git
c3c3e9922813a6dc805ebbcaaea0c97734ef4794	HEAD
6d5a300c3734b6486c7ac670b8985a52c5fc334d	refs/heads/feature/cart-ui
67aab9d1cc6b0233d6bdddce30a99d7af665def5	refs/heads/feature/invoice
c3c3e9922813a6dc805ebbcaaea0c97734ef4794	refs/heads/main
~~~

بيطبع الأسامي والهاشات اللي على السيرفر **دلوقتي**. مش محتاج تكون جوه ريبو حتى: [[git ls-remote https://github.com/git/git HEAD]].

| الأمر | بيعمل إيه |
|---|---|
| [[git ls-remote --branches]] | الفروع بس. الاسم القديم [[--heads]] شغال في كل الإصدارات، و [[--branches]] مش موجود في 2.43 |
| [[git ls-remote --tags]] | الـ tags بس |
| [[git ls-remote --exit-code]] | رقم خروج ٢ لو ملقاش حاجة: للسكربتات |
| [[git ls-remote --symref]] | يوري HEAD بيشاور على أنهي فرع |
| [[git ls-remote --sort]] | ترتيب، زي [[--sort=-version:refname]] مع الـ tags |

~~~text git ls-remote --symref origin HEAD
ref: refs/heads/main	HEAD
c3c3e9922813a6dc805ebbcaaea0c97734ef4794	HEAD
~~~

~~~text git ls-remote --tags origin
4e73edf412b471dac852ea9e850a3b6a350da9f9	refs/tags/v1.0.0
01e8f5785e95f6c95c6ba9ee646f3da444e424f7	refs/tags/v1.0.0^{}
~~~

الـ tag طلع سطرين: الأول الـ tag نفسه، و [[^{}]] الـ commit اللي جواه. لما تقارن بهاش commit خُد التاني.

**استخدامات حقيقية:**

- سكربت النشر: [[git ls-remote origin refs/heads/main | cut -f1]] بيقول آخر commit، وتقارنه باللي شغال على السيرفر من غير fetch.
- «الفرع ده موجود؟»: [[git ls-remote --exit-code origin refs/heads/x]].
- «الـ SSH key شغالة؟»: لو رد، شغالة.

> اكتب الاسم كامل ([[refs/heads/main]]) في السكربتات. [[ls-remote origin main]] بيطابق أي اسم آخره [[main]]، فـ [[feature/main]] هيطلع هو كمان.

---

## ٧. بدّل العناوين كلها بقاعدة واحدة

الشركة قافلة HTTPS ومشروعك فيه روابط [[https://github.com/]] في كل حتة (submodules و npm). بدل ما تغيّر كل ملف:

~~~text git config --global url."git@github.com:".insteadOf https://github.com/ ثم git remote get-url gh
git@github.com:example/shop.git
~~~

الإعداد لسه مكتوب فيه https، بس [[get-url]] بيوريك اللي هيتستخدم فعلًا. لو git رايح لعنوان غريب ومش فاهم ليه: [[git config --show-origin --get-regexp insteadof]].

---

## الخلاصة

- [[git remote show origin]] قبل ما تنضّف أو تنقل.
- غيّر العنوان بـ [[set-url]]، مش [[remove]] و [[add]].
- عنوانين push: اكتب الأصلي كمان.
- الإثبات بعد أي نقل: [[git ls-remote]] على الاتنين.`,
          deep: {
            why: R`أغلب المشاريع الجادة عندها أكتر من مكان: fork، ونسخة احتياطية، ونقل من استضافة لاستضافة. لو الـ remote عندك هو [[origin]] بس وخايف تلمسه، أي واحدة من دول هتبقى clone جديد وتوهان.`,
            how: R`كل remote قسم في [[.git/config]] فيه [[url]] و [[fetch]]. الـ [[fetch]] قاعدة (refspec) بتقول الفروع تتحط في [[refs/remotes/<name>/]]. [[rename]] بيغيّر القسم وينقل الـ refs دي. و [[remove]] بيمسح القسم والـ refs وأي سطر [[branch.<name>.remote]] بيشاور عليه. لكن [[set-url]] بيغيّر سطر [[url]] لوحده، وعشان كده كل حاجة تانية بتفضل. و [[ls-remote]] بيعمل أول خطوة من أي fetch: السيرفر يبعت قايمة الأسامي، وبعدها بيقفل.`,
            when: R`[[show]] لما تمسك مشروع قديم. و [[set-url]] بعد تغيير اسم الريبو أو الحساب، أو الانتقال من HTTPS لـ SSH. و [[ls-remote]] في سكربتات النشر والمراقبة.`,
            mistakes: R`تعمل [[remove origin]] عشان تغيّر رابط، فكل الفروع تفقد ربطها. وتضيف عنوان push واحد وتفتكر إن الأصلي لسه شغال. وتصدّق [[set-url]] من غير ما تجرّب. وتحط token جوه العنوان: بيبان في [[git remote -v]] وفي اللوجات.`,
          },
          ref: [
            { t: "git docs: git-remote", url: "https://git-scm.com/docs/git-remote" },
            { t: "git docs: git-ls-remote", url: "https://git-scm.com/docs/git-ls-remote" },
            { t: "Pro Git: Working with Remotes", url: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes" },
          ],
          pre: ["git/git remote / push / pull", { to: "git/fork و upstream", why: R`أول مرة تشوف اتنين remotes` }, { to: "git/git branch -vv و --sort و -m", why: R`فيه المعمل` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) العنوان اللي [[origin]] هيستخدمه فعلًا. (٢) غيّر [[origin]] من HTTPS لـ SSH. (٣) غيّر اسم [[backup]] لـ [[mirror]]. (٤) fetch من كل الـ remotes. (٥) اسأل السيرفر الفرع الأساسي اسمه إيه. (٦) معاينة الفروع الـ stale.`, done: R`الستة من غير ما تبص.`, sol: R`~~~bash
git remote get-url origin                                    # ١
git remote set-url origin git@github.com:example/shop.git    # ٢
git remote rename backup mirror                              # ٣
git fetch --all                                              # ٤
git ls-remote --symref origin HEAD                           # ٥
git remote prune origin --dry-run                            # ٦
~~~

[[git remote -v]] في الأول ينفع للعين. [[get-url]] أنضف للسكربت، وبيحسب [[insteadOf]] هو كمان.` },
            { lvl: 'تطبيق', t: R`حالة: الريبو اتنقل على حساب الشركة. GitHub لسه بيحوّل العنوان القديم، فكل حاجة شغالة. زميلك بيقول «سيبه». اعمل النقل على المعمل ([[shop.git]] لـ [[newhost.git]]) من غير ما فرع يفقد ربطه، وقول ليه «سيبه» غلط.`, done: R`[[git branch -vv]] بعد النقل زي قبله بالظبط، و [[git remote show origin]] فيه العنوان الجديد.`, sol: R`~~~bash
git branch -vv > ../before.txt
git remote set-url origin ../newhost.git
git ls-remote origin HEAD          # العنوان بيرد؟
git fetch --prune
git branch -vv | diff ../before.txt - && echo same
~~~

لو [[same]] مطلعتش والفرق [[behind]]، يبقى فيه شغل جديد على السيرفر. عادي.

**ليه متسيبوش؟** التحويل بيقف أول ما حد يعمل ريبو جديد بنفس الاسم القديم، وساعتها [[git push]] بتاعك بيروح لريبو **تاني خالص**. وكمان الـ deploy والـ CI اللي متسجل فيهم العنوان القديم.

**رفضنا** [[git remote remove origin]] وبعدها [[add]]: بيفك ربط كل الفروع، وهتربطهم واحد واحد.` },
            { lvl: 'تطبيق', t: R`خلّي [[git push]] واحدة ترفع على [[shop.git]] و [[backup.git]] مع بعض. وبعدين جرّب الغلطة: ضيف عنوان الـ backup بس، وشوف origin حصله إيه.`, done: R`بعد الطريقة الصح [[git ls-remote]] على الاتنين نفس الهاش، وبعد الغلطة [[git remote -v]] فيه [[(push)]] واحد لـ backup.`, sol: R`~~~bash
git remote set-url --add --push origin ../shop.git
git remote set-url --add --push origin ../backup.git
git push
~~~

~~~text git ls-remote ../backup.git main; git ls-remote ../shop.git main
35676591916d977ecc52e60020364cf24a850d93	refs/heads/main
35676591916d977ecc52e60020364cf24a850d93	refs/heads/main
~~~

الغلطة:

~~~bash
git config --unset-all remote.origin.pushurl
git remote set-url --add --push origin ../backup.git      # لوحده
git remote -v        # (fetch) shop.git و (push) backup.git بس
~~~

[[git push]] بعدها بيقول نجح، وهو نجح فعلًا، بس في المكان الغلط. [[origin]] واقف. وهتكتشفها لما زميلك يقولك «مفيش حاجة وصلت».

رجّعها: [[git config --unset-all remote.origin.pushurl]].` },
            { lvl: 'تطبيق', t: R`توقّع: هتعمل [[git remote remove origin]] وانت على [[feature/cart-ui]]. إيه اللي هيحصل لـ: الملفات، والـ commits، و [[origin/main]]، وربط الفرع، والسيرفر؟ جرّب، وبعدين رجّع كل حاجة زي ما كانت.`, done: R`توقعت الخمسة، وبعد الرجوع [[git branch -vv]] فيه [[[origin/feature/cart-ui]]] تاني.`, sol: R`| الحاجة | حصل إيه |
|---|---|
| الملفات والـ commits المحلية | زي ما هي |
| [[origin/main]] وإخواتها | اتمسحت من عندك |
| ربط كل الفروع | اتفك |
| السيرفر | متلمسش |

~~~text git push بعدها
fatal: The current branch feature/cart-ui has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream backup feature/cart-ui
~~~

(git بيقترح [[backup]] لأنه الـ remote الوحيد اللي فاضل. متنسخش الاقتراح من غير ما تقراه.)

الرجوع:

~~~bash
git remote add origin ../shop.git
git fetch origin
git branch -u origin/feature/cart-ui feature/cart-ui
git branch -u origin/main main
~~~

والباقي واحد واحد، أو بحلقة على الفروع اللي ليها نسخة هناك.` },
            { lvl: 'تحدي', t: R`اكتب [[remotes-check.sh]]: يجرّب كل remote **فعلًا** (بعنوان الـ fetch وكل عناوين الـ push)، ويطبع [[✓]] أو [[✗]] قدام كل واحد، ورقم خروجه ١ لو أي واحد وقع. ومينفعش يقف يستنى باسورد.`, done: R`مع remote عنوانه غلط بيطلع [[✗]] ورقم الخروج ١، وبعد ما تشيله بيرجع صفر.`, sol: R`~~~bash remotes-check.sh
#!/bin/sh
# يجرّب يوصل لكل remote فعلًا، بعنوان الـ fetch وكل عناوين الـ push
export GIT_TERMINAL_PROMPT=0
bad=0
for name in $(git remote); do
  for url in $( { git remote get-url "$name"; git remote get-url --push --all "$name"; } | sort -u); do
    if git ls-remote --exit-code "$url" HEAD > /dev/null 2>&1
    then echo "✓ $name  $url"; else echo "✗ $name  $url"; bad=1; fi
  done
done
exit $bad
~~~

~~~text sh remotes-check.sh   (رقم الخروج 1)
✓ backup  ../backup.git
✗ dead  ../nope.git
✓ origin  ../shop.git
~~~

- **[[GIT_TERMINAL_PROMPT=0]]:** من غيرها git ممكن يقف يطلب username في النص، والسكربت يعلق للأبد في الـ CI.
- **[[get-url --push --all]]:** لو فيه عنوانين push لازم يتفحصوا الاتنين. [[sort -u]] بيشيل المكرر.
- **[[ls-remote --exit-code ... HEAD]]:** بيتأكد إن فيه ريبو، ومش فاضي كمان. ريبو لسه فاضي هيطلع [[✗]]، ولو ده مش عاجبك شيل [[--exit-code]].
- **مع SSH** زوّد [[export GIT_SSH_COMMAND='ssh -o BatchMode=yes -o ConnectTimeout=10']] عشان ميسألش ولا يستنى كتير.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`for s in a b; do git init -q --bare -b main $s.git; done
git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
git commit -q --allow-empty -m one; git remote add origin ../a.git; git push -q -u origin main
git remote add origin ../x.git 2> /dev/null; echo "add=$?"
git remote set-url --add --push origin ../a.git; git remote set-url --add --push origin ../b.git
git commit -q --allow-empty -m two; git push -q
[ "$(git ls-remote ../a.git refs/heads/main)" = "$(git ls-remote ../b.git refs/heads/main)" ] && echo same
git remote rename origin gh; git config branch.main.remote
git remote get-url gh
git ls-remote --exit-code gh refs/heads/nope; echo "nope=$?"
git ls-remote --symref gh HEAD | head -n 1 | tr '\t' ' '
git remote remove gh; echo "left: [$(git branch -r)] [$(git config branch.main.remote)]"`, expect: [R`add=3`, R`same`, R`gh`, R`../a.git`, R`nope=2`, R`ref: refs/heads/main HEAD`, R`left: [] []`] },
          ],
        },
        {
          cmd: "git fetch و الـ refspec",
          title: "الـ refspec: القاعدة اللي ورا كل fetch و push، ومن جوه .git/refs",
          learn: R`تقرا [[+refs/heads/*:refs/remotes/origin/*]] كلمة كلمة، وتجيب بيها فرع واحد أو PR أو tags، وتصلّح clone مش شايف كل الفروع، وتفهم كل سطر بيطلع من [[git fetch]].`,
          out: R`[[git fetch origin pull/7/head:pr/7]] عملك فرع فيه كود الـ PR، و [[git fetch origin main:main]] حدّث main وانت واقف على فرع تاني.`,
          desc: R`كل اسم في git (فرع، tag، نسخة من فرع السيرفر) ملف صغير تحت [[.git/refs]] فيه هاش، واسمه ref. و [[git fetch]] بيعمل حاجة واحدة: ينسخ refs من السيرفر لعندك، ومعاها الـ commits اللي ناقصاك.

مين يتنسخ لفين؟ ده الـ **refspec**: [[src:dst]]. المصدر، ونقطتين، والوجهة. نفس الصيغة بتشتغل في الـ push بالعكس. لما تفهم السطر ده، نص خيارات git بتبقى حالات خاصة منه.`,
          example: R`git config --get-all remote.origin.fetch
git fetch origin feature/cart-ui
git fetch origin main:main
git fetch origin pull/7/head:pr/7
git fetch --prune --all
git config --global fetch.prune true`,
          lines: [
            R`اطبع القاعدة المحفوظة: [[git fetch]] من غير حاجة بيمشي عليها.`,
            R`هات فرع واحد. بيحدّث [[origin/feature/cart-ui]]، وبيحط آخر نتيجة في [[FETCH_HEAD]].`,
            R`حدّث فرع [[main]] المحلي نفسه وانت واقف على فرع تاني، لو fast-forward بس.`,
            R`هات كود الـ PR رقم ٧ وحطه في فرع جديد اسمه [[pr/7]].`,
            R`من كل الـ remotes، وشيل نسخ الفروع اللي اتمسحت.`,
            R`خلّي الـ prune يحصل لوحده مع كل fetch و pull.`,
          ],
          try: R`على ريبو المعمل: وانت واقف على [[feature/invoice]]، حدّث [[main]] المحلي من غير ما تروحله، وبعدين هات فرع منى في فرع محلي اسمه [[mona-ui]] بأمر واحد.`,
          sol: R`~~~bash
git switch feature/invoice
git fetch origin main:main
git fetch origin feature/cart-ui:mona-ui
git branch -vv
~~~

الأول بيقول [[main -> main]] لو فيه جديد، ومبيطبعش حاجة لو مفيش. والتاني [[[new branch]]]. و [[mona-ui]] مش مربوط بحاجة: الـ refspec بينسخ اسم، مش بيعمل upstream.`,
          teach: R`## ١. الأسامي دي ملفات

~~~text cat .git/refs/heads/main .git/refs/remotes/origin/main .git/refs/remotes/origin/HEAD
282c598db3ae0474cae1a66c6ba1489a593332bc
282c598db3ae0474cae1a66c6ba1489a593332bc
ref: refs/remotes/origin/main
~~~

| المكان | فيه إيه | الاسم المختصر |
|---|---|---|
| [[refs/heads/]] | فروعك المحلية، ملف لكل فرع | [[main]] |
| [[refs/remotes/origin/]] | آخر مكان شفته لكل فرع على السيرفر | [[origin/main]] |
| [[refs/tags/]] | الـ tags، ومبتتحركش لوحدها | [[v1.0.0]] |
| [[refs/remotes/origin/HEAD]] | مش هاش: سطر [[ref:]] بيشاور على الفرع الأساسي هناك | [[origin]] |

[[origin/main]] ملف **على جهازك**. مش بيتحرك لوحده لما حد يرفع: بيتحرك لما **انت** تعمل fetch أو push.

متقراش الملفات دي من سكربت: git ممكن يلمّها كلها في ملف واحد عشان السرعة:

~~~text git pack-refs --all; cat .git/packed-refs
# pack-refs with: peeled fully-peeled sorted 
2483fba8cac5e870b1bddc716c79825e83d2723a refs/heads/feature/cart-ui
5d117a1a2d0bf5d3a2aded105a640bf929961544 refs/heads/feature/gift
b0d893a13ee1aba51e351a3ba42689df421b1d77 refs/heads/feature/invoice
c7a237212a397ac0efb74c76d9de5809437fca5a refs/heads/fix/phone
282c598db3ae0474cae1a66c6ba1489a593332bc refs/heads/main
...
~~~

الأمر الصح: [[git rev-parse main]] للهاش، و [[git rev-parse --symbolic-full-name]] للاسم الكامل:

~~~text git rev-parse --symbolic-full-name @{u} origin/main main v1.0.0
refs/remotes/origin/main
refs/remotes/origin/main
refs/heads/main
refs/tags/v1.0.0
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git symbolic-ref]] | يقرا أو يغيّر ref بيشاور على ref تاني، زي HEAD |
| [[git for-each-ref]] | يلف على كل الأسامي ويطبع الحقول اللي تطلبها |

[[git symbolic-ref refs/remotes/origin/HEAD]] بيقول الفرع الأساسي على السيرفر: [[refs/remotes/origin/main]].

---

## ٢. اقرا الـ refspec

~~~text git config --get-all remote.origin.fetch
+refs/heads/*:refs/remotes/origin/*
~~~

| الحتة | معناها |
|---|---|
| [[+]] | اقبل التحديث حتى لو الفرع اتكتب من جديد (force) |
| [[refs/heads/*]] | المصدر: كل الفروع على السيرفر |
| [[:]] | الفاصل: اللي قبله ينزل في اللي بعده |
| [[refs/remotes/origin/*]] | الوجهة: عندك، تحت [[origin/]]. الـ [[*]] نفس الاسم |

السطر ده محفوظ في [[.git/config]]، و [[git clone]] هو اللي كتبه. وعشان الوجهة [[refs/remotes]] مش [[refs/heads]]، الـ fetch عمره ما بيلمس فروعك ولا ملفاتك. ده سبب إنه آمن دايمًا.

### ليه الـ [[+]]؟

منى عملت amend ورفعت force. مع الـ [[+]]:

~~~text git fetch
From ../shop
 + 51a1f91...c43c93f feature/cart-ui -> origin/feature/cart-ui  (forced update)
~~~

شرطة [[+]] و [[(forced update)]]. ومن غير [[+]] في القاعدة:

~~~text git fetch
From ../shop
 ! [rejected] feature/cart-ui -> origin/feature/cart-ui  (non-fast-forward)
~~~

نسختك كانت هتفضل قديمة. [[origin/*]] المفروض يقلّد السيرفر حتى لو رجع لورا.

### اقرا أول حرف في كل سطر

| الحرف | يعني |
|---|---|
| مسافة | اتحدّث عادي (fast-forward) |
| [[+]] | اتحدّث بالقوة: التاريخ هناك اتكتب من جديد |
| [[*]] | اسم جديد مكانش عندك |
| [[-]] | اتمسح (مع [[--prune]]) |
| [[t]] | tag موجود اتنقل لـ commit تاني |
| [[!]] | اترفض، والسبب بين قوسين |

---

## ٣. حاجة واحدة بس

~~~text git fetch origin feature/cart-ui
From ../shop
 * branch            feature/cart-ui -> FETCH_HEAD
   2483fba..6d5a300  feature/cart-ui -> origin/feature/cart-ui
~~~

سطرين: [[FETCH_HEAD]] ملف فيه آخر حاجة جبتها، و [[origin/feature/cart-ui]] اتحدّث. [[git log FETCH_HEAD]] و [[git merge FETCH_HEAD]] بيشتغلوا، ومفيد لما تجيب من عنوان مالوش اسم: [[git fetch ../mona fix/x]].

ولو كتبت الوجهة بنفسك:

~~~text git fetch origin feature/cart-ui:mona-ui
From ../shop
 * [new branch]      feature/cart-ui -> mona-ui
~~~

### حدّث main وانت في مكان تاني

~~~text git fetch origin main:main   (وانت على feature/invoice)
From ../shop
   e233c3b..282c598  main       -> main
~~~

بيوفّر [[git switch main && git pull && git switch -]]. وفيه حمايتين: من غير [[+]] بيقبل fast-forward بس، ومبيلمسش الفرع اللي مفتوح:

~~~text git fetch origin main:main   (وانت على main)
fatal: refusing to fetch into branch 'refs/heads/main' checked out at '~/lab/gitteam/shop'
~~~

---

## ٤. هات كود PR من غير fork

GitHub بيحط كل PR في ref مش فرع: [[refs/pull/7/head]]. مش في القاعدة الافتراضية، فلازم تطلبه:

~~~text git ls-remote origin 'refs/pull/*'
1803a037896007ce161d8a9f2dfe8a6af55c8b58	refs/pull/7/head
~~~

~~~text git fetch origin pull/7/head:pr/7
From ../shop
 * [new ref]         refs/pull/7/head -> pr/7
~~~

[[git switch pr/7]] وجرّبه. (على GitLab: [[merge-requests/7/head]].) وعايزهم كلهم دايمًا؟ زوّد قاعدة:

~~~bash
git config --add remote.origin.fetch '+refs/pull/*/head:refs/remotes/origin/pr/*'
~~~

~~~text git fetch ثم git branch -r
From ../shop
 * [new ref]         refs/pull/7/head -> origin/pr/7
  origin/HEAD -> origin/main
  origin/feature/cart-ui
  origin/feature/invoice
  origin/main
  origin/pr/7
~~~

في ريبو كبير ده آلاف الأسامي، فخليها للحاجة اللي محتاجها. والـ ref ده للقراية: متقدرش ترفع عليه.

---

## ٥. [[--prune]] والتنضيف

~~~text git fetch --prune --dry-run
From ../shop
 - [deleted]         (none)     -> origin/fix/phone
~~~

بيشيل من عندك أي اسم في **وجهة** القاعدة مالوش مصدر على السيرفر. فروعك المحلية مش في الوجهة، فمبتتلمسش.

| الإعداد | بيعمل إيه |
|---|---|
| [[fetch.prune]] | [[true]] يعني كل fetch و pull ينضّف لوحده: [[git config --global fetch.prune true]] |
| [[remote.<name>.fetch]] | قاعدة الـ fetch للـ remote ده. ممكن تتكرر كذا سطر |

---

## ٦. الـ tags بتيجي إزاي؟

مش في الـ refspec خالص. ليها قاعدة لوحدها: **tag على commit اللي بتجيبه أصلًا، بييجي معاه لوحده.**

| الأمر | بيجيب إيه من الـ tags |
|---|---|
| [[git fetch]] | اللي على commits جاية في الفروع |
| [[git fetch --tags]] | كلهم، حتى اللي مش على أي فرع |
| [[git fetch --no-tags]] | ولا واحد، حتى اللي على commits جاية |
| [[git fetch --prune --prune-tags]] | ويمسح عندك أي tag مش على السيرفر. محتاج [[--prune]] معاه |

لو حد نقل tag بعد ما نزل عندك، git بيرفض يبدّله في صمت:

~~~text git fetch --tags
From ../shop
 ! [rejected] v1.1.0     -> v1.1.0  (would clobber existing tag)
~~~

[[git fetch --tags --force]] بيقبله. بس اسأل الأول ليه اتنقل.

> **[[--prune-tags]] بيمسح tags بتاعتك انت:** أي tag لسه مترفعش «مش على السيرفر»، فبيتمسح.

~~~text git fetch --prune-tags   (و fetch.prune متظبط على true)
From ../shop
 - [deleted]         (none)     -> lonely
 - [deleted]         (none)     -> mine-only
 - [deleted]         (none)     -> v1.0.0
~~~

[[mine-only]] كان tag محلي. و [[v1.0.0]] كان لسه متعملوش push. جرّب دايمًا بـ [[--dry-run]].

---

## ٧. خيارات هتقابلها

| الخيار | بيعمل إيه |
|---|---|
| [[git fetch --all]] | من كل الـ remotes |
| [[git fetch --quiet]] أو [[-q]] | يسكت إلا لو فيه خطأ. للسكربتات |
| [[git fetch --dry-run]] | يقول هيحصل إيه من غير ما يحدّث |
| [[git fetch --depth 1]] | آخر commit بس، شوف «shallow clone» |
| [[git fetch --unshallow]] | كمّل تاريخ clone ناقص |
| [[git fetch --jobs 4]] أو [[-j]] | كذا remote مع بعض |

اسم غلط: [[fatal: couldn't find remote ref nope]]. يعني السيرفر رد، بس مفيش عنده الاسم ده. راجع [[git ls-remote --heads origin]].

---

## الخلاصة

- الـ refspec: [[+المصدر:الوجهة]]. في الـ fetch المصدر هناك، وفي الـ push المصدر عندك.
- [[origin/main]] ملف عندك بيتحدّث لما تكلّم السيرفر.
- [[git fetch origin main:main]] يحدّث main من مكانك.
- clone مش شايف فرع؟ أول حاجة تبص عليها [[git config --get-all remote.origin.fetch]].`,
          deep: {
            why: R`«ليه الفرع مش ظاهر عندي؟» و «ليه الـ CI مش شايف main؟» و «إزاي أجرّب PR؟» تلات أسئلة شكلهم مختلف وإجابتهم سطر واحد: الـ refspec.`,
            how: R`الـ fetch أربع خطوات: (١) السيرفر يبعت قايمة الأسامي والهاشات (دي [[ls-remote]]). (٢) git يطبّق الـ refspec ويعرف عايز إيه. (٣) يقول للسيرفر «عايز دول، وعندي دول»، والسيرفر يبعت الفرق في ملف مضغوط (pack). (٤) يحدّث الأسامي في الوجهة، ويكتب [[FETCH_HEAD]]. لو الوجهة اتغيّرت مش fast-forward، الـ [[+]] بيقرر يقبل ولا لأ.`,
            when: R`refspec بإيدك: لما تجرّب PR، أو تحدّث main من مكانك، أو تصلّح clone بـ [[--single-branch]]، أو تظبط CI محتاج فرع تاني للمقارنة.`,
            mistakes: R`تستنى [[origin/main]] يتحدّث من غير fetch. وتكتب [[git fetch origin main:main]] وانت على main. وتشغّل [[--prune-tags]] وعندك tags محلية. وتغيّر الـ refspec بـ [[git config]] العادي وهو ليه كذا قيمة، فيرفض: استخدم [[--add]] أو [[--replace-all]].`,
          },
          ref: [
            { t: "Pro Git: The Refspec", url: "https://git-scm.com/book/en/v2/Git-Internals-The-Refspec" },
            { t: "Pro Git: Git References", url: "https://git-scm.com/book/en/v2/Git-Internals-Git-References" },
            { t: "git docs: git-fetch", url: "https://git-scm.com/docs/git-fetch" },
          ],
          pre: [{ to: "git/git remote show و set-url و rename", why: R`الـ remote وإعداداته` }, { to: "git/جوه .git/: objects و refs و HEAD", why: R`الفرع ملف فيه هاش` }],
          practice: [
            { lvl: 'سريع', t: R`ترجم كل refspec لكلام: (١) [[main:main]] مع fetch. (٢) [[+refs/heads/*:refs/remotes/origin/*]]. (٣) [[refs/heads/feature/*:refs/remotes/origin/feature/*]]. (٤) [[pull/12/head:pr/12]]. (٥) [[+refs/*:refs/*]].`, done: R`الخمسة، وعارف أنهي واحد ممكن يكتب فوق فروعك.`, sol: R`1. حدّث فرعي [[main]] من [[main]] السيرفر، لو fast-forward بس.
2. كل فروع السيرفر، حطها تحت [[origin/]]، حتى لو اتكتبت من جديد. دي الافتراضي.
3. فروع [[feature/]] بس، ومن غير force.
4. كود الـ PR رقم ١٢ في فرع جديد [[pr/12]].
5. **كل** الأسامي فوق أسامي عندك، بالقوة. دي mirror، وده الخطر: في ريبو شغل عادي هتمسح فروعك المحلية. مكانها نسخة bare بس.` },
            { lvl: 'تطبيق', t: R`حالة: عملت clone على سيرفر الـ CI، و [[git switch feature/cart-ui]] بيقول [[invalid reference]]، والفرع موجود على GitHub. اعمل المشكلة بـ [[git clone --single-branch]]، واتأكد من السبب بأمر واحد، وصلّحها من غير clone جديد.`, done: R`[[git branch -r]] فيه كل الفروع، و [[git config --get-all remote.origin.fetch]] فيه نجمة.`, sol: R`~~~text git -C q6 switch feature/cart-ui
fatal: invalid reference: feature/cart-ui
~~~

اسأل مرتين: السيرفر عنده الفرع؟ [[git ls-remote --heads origin]] قال أيوه. طب القاعدة بتجيبه؟

~~~text git config remote.origin.fetch
+refs/heads/main:refs/remotes/origin/main
~~~

مفيش نجمة: [[main]] بس. [[--single-branch]] كتبها كده، و [[--depth 1]] بيعمل نفس الحاجة لوحده. الحل:

~~~text git config --replace-all remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*' ثم git fetch ثم git branch -r
From ~/lab/gitteam/shop
 * [new branch]      feature/cart-ui -> origin/feature/cart-ui
 * [new branch]      feature/invoice -> origin/feature/invoice
  origin/HEAD -> origin/main
  origin/feature/cart-ui
  origin/feature/invoice
  origin/main
~~~

لو محتاج فرع واحد بس: [[git remote set-branches --add origin feature/cart-ui]] وبعدها [[git fetch]].

الغلط الشائع: تكرر [[git fetch --all]]. دي «كل الـ **remotes**»، مش كل الفروع.` },
            { lvl: 'تطبيق', t: R`هات PR رقم ٧ وجرّبه في فرع، وبعدين شيل كل أثره. في المعمل مفيش GitHub، فاعمل الـ ref بنفسك على السيرفر: [[git push origin main~1:refs/pull/7/head]].`, done: R`[[git log --oneline -1 pr/7]] فيه الـ commit، وبعد التنضيف مفيش [[pr/7]] ولا قاعدة زيادة.`, sol: R`~~~bash
git push origin main~1:refs/pull/7/head     # في المعمل بس: GitHub بيعملها لوحده وبيمنعك تكتب فيها
git fetch origin pull/7/head:pr/7
git switch pr/7
# جرّب وشغّل
git switch -
git branch -D pr/7
~~~

[[-D]] لأن الشغل مش في main ومالوش upstream، و [[-d]] هيرفض. ومفيش خوف: النسخة على السيرفر.

صاحب الـ PR رفع تعديل؟ [[git fetch origin pull/7/head:pr/7]] تاني بيشتغل لو انت مش واقف عليه، ولو عمل force زوّد [[+]] في الأول: [[+pull/7/head:pr/7]].

لو عندك [[gh]]: [[gh pr checkout 7]] بيعمل ده كله، وبيربط الفرع كمان.` },
            { lvl: 'تطبيق', t: R`حالة: منى رفعت force على [[feature/cart-ui]]، و [[git status]] عندك بيقول [[ahead 2, behind 1]] وانت مكتبتش أي commit. إزاي تتأكد إن مفيش شغل ليك في الـ ٢ دول، وإزاي توصل لنسختها الجديدة من غير ما تعمل merge؟`, done: R`بعد الحل [[git status -sb]] مفيهوش ahead ولا behind، والتعديلات اللي متحفظتش عندك لسه موجودة.`, sol: R`الأول اتأكد إنه force فعلًا: [[git fetch]] بيطبعها:

~~~text git fetch
From ../shop
 + b5eb856...d54ce9c feature/cart-ui -> origin/feature/cart-ui  (forced update)
~~~

وبعدين قارن القديم والجديد commit بـ commit:

~~~text git range-diff -s @{u}...HEAD
1:  d54ce9c < -:  ------- feat: cart rewritten
-:  ------- > 1:  f30d7f7 chore: mona 3
-:  ------- > 2:  b5eb856 style: mona
~~~

[[<]] يعني commit في نسختها الجديدة بس، و [[>]] يعني في اللي عندك بس. لو نفس الـ commit اتعدّل شوية كان هيبقى سطر واحد بـ [[!]].

[[git log --format='%an %s' '@{u}..']] بيقولك أصحاب الـ commits اللي «زيادة» عندك. كلهم منى؟ يبقى دول نسختها القديمة، ومفيش حاجة تضيع:

~~~bash
git reset --keep @{u}
~~~

- **[[--keep]] مش [[--hard]]:** الاتنين بينقلوا الفرع، بس [[--keep]] بيحافظ على التعديلات اللي متحفظتش، ولو هتتعارض بيرفض بدل ما يمسحها.
- **لو فيهم commit بتاعك:** [[git rebase --onto @{u} OLD]]، أو الأسهل: [[git cherry-pick]] لشغلك بعد الـ reset.
- **رفضنا [[git pull]]:** هيدمج القديم والجديد، وكل commit من شغل منى هيبقى في الفرع مرتين.` },
            { lvl: 'تحدي', t: R`اكتب [[up.sh]]: يحدّث [[main]] من السيرفر من أي فرع انت عليه، من غير ما تسيبه ومن غير stash. لو انت على main نفسه يعمل pull بـ fast-forward بس. ولو main المحلي فيه commits زيادة لازم يقف برقم خروج غير الصفر.`, done: R`جرّبته في التلات حالات، وفي التالتة main المحلي زي ما هو ورقم الخروج ١.`, sol: R`~~~bash up.sh
#!/bin/sh
# sh up.sh [main]: يحدّث الفرع الأساسي من غير ما تسيب فرعك
b=$__{1:-main}
if [ "$(git branch --show-current)" = "$b" ]; then git pull --ff-only origin "$b"
else git fetch origin "$b:$b"; fi
~~~

~~~text من feature/invoice
From ../shop
   1803a03..282c598  main       -> main
~~~

~~~text ومن main
From ../shop
 * branch            main       -> FETCH_HEAD
Already up to date.
~~~

~~~text و main المحلي متفرّع
From ../shop
 ! [rejected] main       -> main  (non-fast-forward)
   282c598..20dda3d main       -> origin/main
~~~

السطر التاني في آخر ناتج: [[origin/main]] اتحدّث عادي (فيه [[+]] في قاعدته)، و [[main]] اترفض (refspec من غير [[+]]). ده بالظبط اللي عايزينه: الأداة عمرها ما ترمي commit.

حطها alias: [[git config --global alias.up '!git fetch origin main:main']] للحالة العادية.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare -b main s.git; git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
git commit -q --allow-empty -m one; git remote add origin ../s.git; git push -q -u origin main
git config remote.origin.fetch
git push -q origin main:refs/pull/7/head; git fetch -q origin pull/7/head:pr/7; git log -1 --format=%s pr/7
git fetch origin main:main > /dev/null 2>&1; echo "checked out=$?"
git checkout -q -b f; git commit -q --allow-empty -m two; git push -q origin f:main; git fetch -q origin main:main; git log -1 --format=%s main
git commit -q --amend --allow-empty -m three; git push -q -f origin f:main
git fetch origin main:main > /dev/null 2>&1; echo "no plus=$?"; git fetch -q origin +main:main; git log -1 --format=%s main
git tag mine; git fetch -q --prune-tags; echo "alone: [$(git tag)]"; git fetch -q --prune --prune-tags; echo "tags: [$(git tag)]"
git clone -q --single-branch ../s.git ../one 2> /dev/null; git -C ../one config remote.origin.fetch`, expect: [R`+refs/heads/*:refs/remotes/origin/*`, R`one`, R`checked out=128`, R`two`, R`no plus=1`, R`three`, R`alone: [mine]`, R`tags: []`, R`+refs/heads/main:refs/remotes/origin/main`] },
          ],
        },
        {
          cmd: "git push --delete و src:dst و push.default",
          title: "ارفع بالظبط اللي تقصده: src:dst و push.default و --atomic، والـ force من غير ضحايا",
          learn: R`ترفع فرع باسم تاني، وتمسح من السيرفر، وتعرف [[git push]] لوحدها هتعمل إيه قبل ما تدوس، وترفع force من غير ما تمسح commit زميلك، وترجّعه لو حصل.`,
          out: R`[[git push --force-with-lease]] رفضت لما منى رفعت commit، وبعد ما الـ commit راح في تجربة تانية رجّعناه من [[origin/feature/cart-ui@{1}]].`,
          desc: R`[[git push]] عكس الـ fetch: نفس الـ refspec [[src:dst]]، بس المصدر عندك والوجهة على السيرفر. لما تكتب [[git push origin main]]، git بيفهمها [[refs/heads/main:refs/heads/main]].

ولما تكتب [[git push]] بس، git محتاج يخمّن: أنهي فرع، ولفين. التخمين ده إعداد اسمه [[push.default]]، والقيمة الافتراضية ([[simple]]) بترفض لو فيه شك.`,
          example: R`git push -u origin HEAD
git push --dry-run
git push origin feature/invoice:review/invoice
git push origin --delete review/invoice
git push --atomic origin main v1.1.0
git push --force-with-lease --force-if-includes`,
          lines: [
            R`[[HEAD]]: الفرع الحالي، بنفس اسمه على السيرفر، واربطه. مش محتاج تكتب الاسم.`,
            R`اعرض هيترفع إيه من غير ما ترفع.`,
            R`ارفع فرعي باسم تاني هناك.`,
            R`امسح الفرع من السيرفر. فرعك المحلي مبيتلمسش.`,
            R`الاتنين يعدّوا مع بعض أو ولا واحد.`,
            R`ارفع غصب، بس لو السيرفر لسه عند آخر حاجة شفتها **ودخلت في شغلي**.`,
          ],
          try: R`على ريبو المعمل: ارفع [[feature/invoice]] على السيرفر باسم [[review/invoice]]، وتأكد إنه وصل، وبعدين امسحه من السيرفر من غير ما فرعك المحلي يتأثر.`,
          sol: R`~~~bash
git push origin feature/invoice:review/invoice
git ls-remote --heads origin
git push origin --delete review/invoice
git branch          # feature/invoice لسه موجود
~~~

الصيغة القديمة للمسح [[git push origin :review/invoice]]: المصدر فاضي، يعني «حط لا شيء في الاسم ده».`,
          teach: R`## ١. [[src:dst]] في الـ push

~~~text git push origin HEAD
To ../shop.git
 * [new branch]      HEAD -> feature/menu
~~~

| اللي بتكتبه | اللي git بيعمله |
|---|---|
| [[git push origin main]] | [[main]] عندي لـ [[main]] هناك |
| [[git push origin HEAD]] | الفرع الحالي لنفس اسمه |
| [[git push origin a:b]] | [[a]] عندي لـ [[b]] هناك |
| [[git push origin HEAD~1:main]] | كل حاجة إلا آخر commit |
| [[git push origin v1.0.0]] | الـ tag ده لوحده |
| [[git push origin +a]] | force للاسم ده بس |
| [[git push origin :b]] | امسح [[b]] من السيرفر |

~~~text git push origin feature/invoice:review/invoice
To ../shop.git
 * [new branch]      feature/invoice -> review/invoice
~~~

### لما المصدر مش فرع

~~~text git push origin 1803a03:release/old
error: The destination you provided is not a full refname (i.e.,
starting with "refs/"). We tried to guess what you meant by:

- Looking for a ref that matches 'release/old' on the remote side.
- Checking if the <src> being pushed ('1803a03')
  is a ref in "refs/{heads,tags}/". If so we add a corresponding
  refs/{heads,tags}/ prefix on the remote side.

Neither worked, so we gave up. You must fully qualify the ref.
hint: The <src> part of the refspec is a commit object.
hint: Did you mean to create a new branch by pushing to
hint: '1803a03:refs/heads/release/old'?
error: failed to push some refs to '../shop.git'
~~~

المصدر رقم commit، والاسم مش موجود هناك، فـ git مش عارف ده فرع ولا tag. الرسالة نفسها فيها الحل: [[1803a03:refs/heads/release/old]].

### خطأين بيتلخبطوا

| الرسالة | المعنى |
|---|---|
| [[error: src refspec nope does not match any]] | مفيش **عندك** فرع بالاسم ده. غلطة إملائية، أو لسه معملتش أول commit |
| [[unable to delete 'nope': remote ref does not exist]] | مفيش **على السيرفر** الاسم ده. غالبًا حد مسحه قبلك |

---

## ٢. امسح من السيرفر

~~~text git push origin --delete release/old release/1.1
To ../shop.git
 - [deleted]         release/1.1
 - [deleted]         release/old
~~~

[[git push --delete]] ([[-d]]) بياخد كذا اسم، والـ tags كمان. والمسح هنا مبيمسحش عند زمايلك: عندهم [[origin/x]] هيفضل لحد ما يعملوا [[git fetch --prune]].

الفرع الأساسي السيرفر بيرفضه:

~~~text git push origin --delete main
To ../shop.git
 ! [remote rejected] main (deletion of the current branch prohibited)
error: failed to push some refs to '../shop.git'
~~~

---

## ٣. [[git push]] لوحدها: [[push.default]]

جرّبنا الخمس قيم وانت على [[feature/invoice]]، والـ upstream بتاعه مربوط بـ [[origin/main]] بالغلط:

| القيمة | حصل إيه |
|---|---|
| [[simple]] (الافتراضي) | رفض: الاسمين مختلفين |
| [[upstream]] | حاول يرفع على [[main]]! |
| [[current]] | رفع على [[feature/invoice]]، بغض النظر عن الربط |
| [[nothing]] | رفض: لازم تكتب بنفسك |
| [[matching]] | كل فرع عندك ليه نفس الاسم هناك، مرة واحدة |

~~~text git push   (simple)
fatal: The upstream branch of your current branch does not match
the name of your current branch.  To push to the upstream branch
on the remote, use

    git push origin HEAD:main

To push to the branch of the same name on the remote, use

    git push origin HEAD
...
~~~

~~~text git -c push.default=upstream push --dry-run
To ../shop.git
 ! [rejected]        feature/invoice -> main (non-fast-forward)
error: failed to push some refs to '../shop.git'
...
~~~

main نجت هنا بس لأن عليها commits مش في الفرع ده. لو كنت لسه عامل rebase عليها، كان الفيتشر هيترفع على main وانت كاتب [[git push]] بس. خلّيك على [[simple]]. وقيمة [[matching]] كانت الافتراضي قبل git 2.0، وممكن تلاقيها في إعدادات جهاز قديم: [[git config --show-origin push.default]].

### وفّر [[-u]] كل مرة

~~~text git config --global push.autoSetupRemote true ثم git push على فرع جديد
Everything up-to-date
branch 'feature/menu' set up to track 'origin/feature/menu'.
~~~

(هنا الفرع كان مترفع من شوية، فربَط بس. مع فرع جديد بيرفع ويربط.)

| الإعداد | بيعمل إيه |
|---|---|
| [[push.autoSetupRemote]] | أول [[git push]] لأي فرع جديد يرفعه ويربطه لوحده |
| [[push.followTags]] | [[--follow-tags]] مع كل push |
| [[push.useForceIfIncludes]] | يزوّد [[--force-if-includes]] مع أي [[--force-with-lease]]، القسم ٥ |
| [[remote.<name>.push]] | refspec ثابت للـ push على remote معيّن |

الأخير مفيد لو السيرفر التاني ليه أسامي مختلفة. هنا [[usb]] remote تاني (فولدر bare على فلاشة)، وكل فروع [[feature/]] بتروح عليه تحت اسمك:

~~~text git config --add remote.usb.push '+refs/heads/feature/*:refs/heads/ahmed/*' ثم git push usb --dry-run
To ../usb/shop.git
 * [new branch]      feature/cart-ui -> ahmed/cart-ui
 * [new branch]      feature/gift -> ahmed/gift
 * [new branch]      feature/invoice -> ahmed/invoice
~~~

---

## ٤. الخيارات

| الخيار | بيعمل إيه |
|---|---|
| [[git push --dry-run]] أو [[-n]] | معاينة. بيكلّم السيرفر، بس مبيرفعش |
| [[git push --quiet]] أو [[-q]] | يسكت إلا لو فيه خطأ |
| [[git push --porcelain]] | ناتج ثابت للسكربتات |
| [[git push --all]] أو [[--branches]] | كل الفروع المحلية. [[--branches]] الاسم الجديد |
| [[git push --tags]] | كل الـ tags، حتى التجريبية |
| [[git push --follow-tags]] | اللي بترفعه ومعاه الـ annotated tags اللي عليه بس |
| [[git push --mirror]] | كل refs، وبيمسح هناك اللي مش عندك |
| [[git push --prune]] | يمسح هناك الفروع اللي مالهاش زي عندك |
| [[git push --no-recurse-submodules]] | ميبصّش على الـ submodules قبل الرفع |
| [[git push --push-option]] أو [[-o]] | رسالة للسيرفر، لو بيفهمها |
| [[git push --no-verify]] | يتخطى hook الـ [[pre-push]] |

**[[--follow-tags]]** أحسن من [[--tags]] في الإصدار: بياخد [[v1.1.0]] المتعلم بـ [[-a]]، وبيسيب [[wip-tag]] الخفيف. خلّيه دايم بـ [[git config --global push.followTags true]].

~~~text git push --follow-tags origin main
To ../shop.git
   282c598..ed5264b  main -> main
 * [new tag]         v1.0.0 -> v1.0.0
 * [new tag]         v1.1.0 -> v1.1.0
 * [new tag]         v1.2.0 -> v1.2.0
~~~

> **[[--mirror]] من فولدر شغلك غلط:** بص على المعاينة، بيرفع حتى نسخ [[origin/*]]، وبيمسح من السيرفر أي فرع مش عندك (يعني فروع زمايلك). مكانه نسخة اتعملت بـ [[git clone --mirror]]: درس «git clone» تحت.

~~~text git push --mirror --dry-run ../copy.git
To ../copy.git
 * [new reference]   origin/HEAD -> origin/HEAD
 * [new reference]   origin/feature/cart-ui -> origin/feature/cart-ui
 * [new reference]   origin/feature/invoice -> origin/feature/invoice
 * [new reference]   origin/feature/menu -> origin/feature/menu
 * [new reference]   origin/fix/phone -> origin/fix/phone
 * [new reference]   origin/main -> origin/main
 * [new tag]         v1.0.0 -> v1.0.0
~~~

**[[-o]]**: GitLab مثلًا بيفهم [[-o ci.skip]] و [[-o merge_request.create]]. ولو السيرفر مش مفعّلها:

~~~text git push -o ci.skip origin feature/cart-ui:refs/heads/x
fatal: the receiving end does not support push options
fatal: the remote end hung up unexpectedly
~~~

### حاجتين مع بعض: [[--atomic]]

من غيرها، [[git push origin main v1.1.0]] ممكن الـ tag يوصل و main يترفض. إصدار عليه tag والكود مش هناك:

~~~text git push origin main v1.1.0
To ../shop.git
 * [new tag]         v1.1.0 -> v1.1.0
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '../shop.git'
...
~~~

~~~text git push --atomic origin main v1.1.0
error: atomic push failed for ref refs/heads/main. status: 5
To ../shop.git
 ! [rejected]        main -> main (fetch first)
 ! [rejected]        v1.1.0 -> v1.1.0 (atomic push failed)
error: failed to push some refs to '../shop.git'
...
~~~

---

## ٥. الـ force، من غير ضحايا

عملت [[commit --amend]] على فرع مترفع. [[git push]] العادي اترفض، وده صح: السيرفر فيه commit انت شلته.

| الأمر | بيرفض إمتى |
|---|---|
| [[git push --force]] | عمره. بيمسح أي حاجة |
| [[git push --force-with-lease]] | لو السيرفر مش عند [[origin/x]] اللي عندك |
| [[git push --force-with-lease --force-if-includes]] | وكمان لو [[origin/x]] اتحدّث وانت مدخلتوش في شغلك |
| [[git push --force-with-lease=x:SHA]] | لو السيرفر مش عند الرقم ده بالظبط |

منى رفعت commit وانت مش واخد بالك:

~~~text git push --force-with-lease
To ../shop.git
 ! [rejected]        feature/cart-ui -> feature/cart-ui (stale info)
error: failed to push some refs to '../shop.git'
~~~

[[stale info]]: «السيرفر اتغيّر من آخر مرة بصّيت». اتحميت.

### الحماية اللي بتتفك لوحدها

دلوقتي هتعمل [[git fetch]] (أو VS Code هيعمله لوحده كل كام دقيقة)، وبعدها نفس الأمر:

~~~text git fetch ثم git push --force-with-lease
To ../shop.git
 + 8b9226a...a544498 feature/cart-ui -> feature/cart-ui (forced update)
~~~

**عدّت، ومسحت commit منى.** الـ lease بيقارن بـ [[origin/x]]، والـ fetch لسه محدّثه، فـ git فاكر إنك شفت الجديد. وانت مشفتوش.

[[--force-if-includes]] بتسأل سؤال أحسن: «آخر [[origin/x]] دخل في فرعك في أي وقت؟»

~~~text git push --force-with-lease --force-if-includes
To ../shop.git
 ! [rejected]        feature/cart-ui -> feature/cart-ui (remote ref updated since checkout)
error: failed to push some refs to '../shop.git'
hint: Updates were rejected because the tip of the remote-tracking branch has
hint: been updated since the last checkout. If you want to integrate the
hint: remote changes, use 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
~~~

فعّلها على طول: [[git config --global push.useForceIfIncludes true]]. بتشتغل مع [[--force-with-lease]] اللي من غير رقم بس.

### اتمسح خلاص؟ يرجع

نسخة منى كانت عدّت عليك في الـ fetch، فالـ reflog بتاع [[origin/x]] شايلها:

~~~text git reflog show origin/feature/cart-ui -3
a544498 refs/remotes/origin/feature/cart-ui@{0}: update by push
8b9226a refs/remotes/origin/feature/cart-ui@{1}: fetch -q: fast-forward
6d5a300 refs/remotes/origin/feature/cart-ui@{2}: pull -q: fast-forward
~~~

[[@{1}]] هو السيرفر قبل ما تدوس. [[git cherry-pick]] منه، أو [[git push origin 'origin/x@{1}:refs/heads/x' --force]] يرجّع كل حاجة. ولو مش عندك، هو عند منى: فرعها المحلي لسه زي ما هو.

---

## ٦. احمي السيرفر نفسه

لو السيرفر بتاعك (فولدر bare):

| الإعداد على السيرفر | بيمنع |
|---|---|
| [[receive.denyNonFastForwards]] | أي force على أي فرع، من أي حد |
| [[receive.denyDeletes]] | مسح الفروع والـ tags من السيرفر |

~~~text git push --force origin feature/cart-ui
remote: error: denying non-fast-forward refs/heads/feature/cart-ui (you should pull first)        
To ../shop.git
 ! [remote rejected] feature/cart-ui -> feature/cart-ui (non-fast-forward)
error: failed to push some refs to '../shop.git'
~~~

[[remote rejected]] يعني السيرفر اللي رفض، مش git بتاعك. على GitHub نفس الفكرة في branch protection والـ rulesets.

---

## الخلاصة

- مش متأكد [[git push]] هتعمل إيه؟ [[--dry-run]].
- إصدار: [[--atomic]] للـ main والـ tag.
- force: [[--force-with-lease]] ومعاها [[push.useForceIfIncludes true]]، وعلى فرعك بس.
- اتمسح شغل حد؟ [[git reflog show origin/x]].`,
          deep: {
            why: R`الـ push هو الأمر الوحيد تقريبًا اللي غلطته بتطلع بره جهازك. فهم الـ refspec والـ lease بيفرق بين «عملت force وعدّت» و «عملت force ومسحت يومين شغل لزميلتي».`,
            how: R`git بيبعت للسيرفر تلات حاجات لكل اسم: الهاش القديم اللي متوقعه، والجديد، والاسم، ومعاهم الـ commits الناقصة. السيرفر يبدّل الاسم بس لو القديم لسه زي ما اتقال. الـ lease بيخلي «القديم المتوقع» هو [[origin/x]]، والـ force العادي بيقول «أي حاجة عندك». وعشان كده لو [[origin/x]] اتحدّث من غير ما تبص، الـ lease بيبقى ملوش معنى.`,
            when: R`[[src:dst]] لفرع review مؤقت، أو لرفع نسخة أقدم. و [[--delete]] بعد الدمج. و [[--atomic]] في أي سكربت إصدار. والـ force بعد rebase أو amend على فرعك.`,
            mistakes: R`تعمل fetch قبل الـ force «عشان أبقى متحدّث» وتلغي الحماية. وتستخدم [[--tags]] فتنشر tags تجريبية. و [[--mirror]] من فولدر شغل. وتفتكر إن مسح الفرع من السيرفر بيمسحه عند الناس.`,
          },
          ref: [
            { t: "git docs: git-push", url: "https://git-scm.com/docs/git-push" },
            { t: "git docs: push.* settings", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-pushdefault" },
            { t: "Pro Git: The Refspec (Pushing, Deleting)", url: "https://git-scm.com/book/en/v2/Git-Internals-The-Refspec" },
          ],
          pre: [{ to: "git/git fetch و الـ refspec", why: R`نفس الصيغة بالعكس` }, "git/git remote / push / pull", { to: "git/git rebase", why: R`أكتر سبب للـ force` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) ارفع الفرع الحالي بنفس اسمه من غير ما تكتبه. (٢) امسح [[old]] من السيرفر. (٣) ارفع كل حاجة في main **ما عدا** آخر commit. (٤) اعمل على السيرفر فرع [[release/1.1]] من [[main]]. (٥) ارفع main والـ tag مع بعض أو ولا واحد. (٦) معاينة.`, done: R`الستة من غير ما تبص، وعارف ليه التالت بيحتاج [[HEAD~1:main]].`, sol: R`~~~bash
git push origin HEAD                           # ١
git push origin --delete old                   # ٢
git push origin HEAD~1:main                    # ٣
git push origin main:refs/heads/release/1.1    # ٤
git push --atomic origin main v1.1.0           # ٥
git push --dry-run                             # ٦
~~~

في التالت، المصدر commit مش اسم فرع، فلازم تقول الوجهة. وبيشتغل من غير [[refs/heads/]] لأن [[main]] موجود هناك أصلًا، فـ git عارف إنه فرع. في الرابع المصدر فرع، فـ [[main:release/1.1]] القصيرة كانت هتعدّي هي كمان، بس الطويلة مفيهاش تخمين.` },
            { lvl: 'تطبيق', t: R`توقّع: انت على [[feature/invoice]] والـ upstream بتاعه اتظبط بالغلط على [[origin/main]]. [[git push]] لوحدها هتعمل إيه مع كل قيمة لـ [[push.default]]؟ جرّبهم كلهم بـ [[git -c push.default=... push --dry-run]].`, done: R`توقعك طلع صح في الخمسة، وعارف أنهي اتنين خطر.`, sol: R`~~~bash
git branch -u origin/main feature/invoice
for v in simple upstream current nothing matching; do
  echo "== $v"; git -c push.default=$v push --dry-run
done
~~~

~~~text current
To ../shop.git
   67aab9d..b0d893a  feature/invoice -> feature/invoice
~~~

~~~text matching
To ../shop.git
   67aab9d..b0d893a  feature/invoice -> feature/invoice
 ! [rejected]        feature/cart-ui -> feature/cart-ui (fetch first)
error: failed to push some refs to '../shop.git'
...
~~~

~~~text nothing
fatal: You didn't specify any refspecs to push, and push.default is "nothing".
~~~

- **[[upstream]] خطر:** بيرفع شغل الفيتشر على [[main]].
- **[[matching]] خطر:** بيرفع فروع انت مش واقف عليها ويمكن مش جاهزة.

صلّح الربط: [[git branch -u origin/feature/invoice]].` },
            { lvl: 'تطبيق', t: R`صلّح: سكربت النشر بيعمل [[git push origin $SHA:deploy/live]] وبيقع بـ [[The destination you provided is not a full refname]]. إمبارح كان شغال. ليه؟ وإيه التعديل اللي يخليه شغال دايمًا؟`, done: R`السكربت بيعدّي سواء [[deploy/live]] موجود على السيرفر أو لأ.`, sol: R`كان شغال لأن [[deploy/live]] كان موجود، فـ git عرف إنه فرع. حد مسحه، ودلوقتي المصدر رقم والوجهة اسم جديد، فمفيش حاجة يخمّن منها.

~~~bash
git push origin "$SHA:refs/heads/deploy/live"
~~~

~~~text git push origin 1803a03:refs/heads/release/old
To ../shop.git
 * [new branch]      1803a03 -> release/old
~~~

القاعدة: في السكربتات اكتب الاسم الكامل دايمًا ([[refs/heads/]] أو [[refs/tags/]]). الاختصارات للإيد.

الغلط الشائع: تزوّد [[--force]]. المشكلة مش رفض، المشكلة إن الأمر ناقص معلومة.` },
            { lvl: 'تطبيق', t: R`حالة: عملت [[commit --amend]]، و [[git fetch]]، و [[git push --force-with-lease]]، وعدّت. بعدها منى بتقول «الـ commit بتاعي راح من السيرفر». رجّعه من عندك من غير ما تطلب منها حاجة، وشغلك انت يفضل.`, done: R`[[git log --oneline -3]] فيه الاتنين، واسم منى لسه على الـ commit بتاعها، و [[git push]] عدّت من غير force.`, sol: R`~~~text git reflog show origin/feature/cart-ui -3
3c4a273 refs/remotes/origin/feature/cart-ui@{0}: update by push
92af060 refs/remotes/origin/feature/cart-ui@{1}: fetch -q: fast-forward
6d5a300 refs/remotes/origin/feature/cart-ui@{2}: pull -q: fast-forward
~~~

[[@{0}]] هو الـ push بتاعك، و [[@{1}]] هو السيرفر قبله: commit منى.

~~~text git cherry-pick 'origin/feature/cart-ui@{1}'
[feature/cart-ui 5251951] feat: cart sum (mona)
 Author: Mona <mona@example.com>
 Date: Sun Dec 20 03:08:06 2026 +0200
 1 file changed, 1 insertion(+)
~~~

~~~text git log --oneline -3 ثم git push
5251951 feat: cart sum (mona)
3c4a273 feat: empty cart text
2483fba feat: cart badge
To ../shop.git
   3c4a273..5251951  feature/cart-ui -> feature/cart-ui
~~~

- **لو راح أكتر من commit:** [[git cherry-pick 6d5a300..'origin/feature/cart-ui@{1}']]. الرقم هو نسختك قبل الـ amend، والمدى يعني كل اللي اتحط **بعدها**. لو بدأت من [[HEAD]] هييجي معاهم الـ commit القديم بتاعك وتلاقي تعارض مع نفسك.
- **ليه cherry-pick مش reset؟** شغلك المعدّل لازم يفضل. لو عايز ترجّع السيرفر زي ما كان بالظبط: [[git push --force-with-lease origin 'origin/feature/cart-ui@{1}:refs/heads/feature/cart-ui']].
- **يمنع التكرار:** [[git config --global push.useForceIfIncludes true]]، وقبل أي force: [[git log --oneline HEAD..@{u}]] لازم يكون فيه شغلك القديم بس.` },
            { lvl: 'تحدي', t: R`اعمل إصدار [[v1.1.0]] بالطريقة الصح وزميلتك رافعة commit على main من دقيقة وانت متعرفش. الأول اعملها من غير [[--atomic]] وشوف السيرفر بقى عامل إزاي. وبعدين نضّف، واعملها صح.`, done: R`بعد المحاولة الأولى الـ tag على السيرفر و main لأ. وبعد الصح الاتنين وصلوا، و [[v1.1.0]] على آخر commit بعد الـ rebase.`, sol: R`~~~text git push origin main v1.1.0 ثم git ls-remote --tags origin
To ../shop.git
 * [new tag]         v1.1.0 -> v1.1.0
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '../shop.git'
...
b28e05f7e3d6b5e77648792546e89afbc35dce43	refs/tags/v1.1.0
991bcad63afefd4b43c6585de65fc0a525893c95	refs/tags/v1.1.0^{}
~~~

نص إصدار: أي CI بيشتغل على الـ tags هيبدأ يبني كود مش في main. نضّف واعملها بـ [[--atomic]]:

~~~bash
git push origin --delete v1.1.0
git push --atomic origin main v1.1.0      # بيترفض كله، والسيرفر نضيف
git pull --rebase
git tag -f -a v1.1.0 -m v1.1.0            # الـ commit اتغيّر بعد الـ rebase
git push --atomic origin main v1.1.0
~~~

~~~text
Updated tag 'v1.1.0' (was b28e05f)
To ../shop.git
   6270820..47892b1  main -> main
 * [new tag]         v1.1.0 -> v1.1.0
~~~

- **[[tag -f]] هنا مسموح** لأن الـ tag لسه محدش خده. بعد ما يتنشر، القاعدة بتتعكس: إصدار جديد، مش نقل القديم.
- **تنسى [[tag -f]]؟** الـ tag هيفضل على الـ commit القديم اللي مش في main، و [[--atomic]] هيعدّي عادي، لأن الاتنين صح عنده. فاعمل الـ tag **بعد** الـ pull من الأول.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare -b main s.git; git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
git commit -q --allow-empty -m one; git remote add origin ../s.git; git push -q -u origin HEAD
git push -q origin main:review/x; git ls-remote --heads origin | cut -f2 | tr '\n' ' '; echo
git push origin "$(git rev-parse HEAD):new" > /dev/null 2>&1; echo "short=$?"
git push -q origin "$(git rev-parse HEAD):refs/heads/new"; echo "full=$?"
git push -q origin --delete new review/x
git checkout -q -b f; git branch -q -u origin/main; git push > /dev/null 2>&1; echo "simple=$?"
git checkout -q main; git clone -q ../s.git ../m; (cd ../m; git config user.name mona; git config user.email m@example.com; git commit -q --allow-empty -m hers; git push -q)
git commit -q --allow-empty -m mine; git tag -a v2 -m v2
git push -q --atomic origin main v2 2> /dev/null; echo "atomic=$? tags=[$(git ls-remote --tags origin)]"
git push -q --force-with-lease 2> /dev/null; echo "lease=$?"; git fetch -q; git push -q --force-with-lease; echo "after fetch=$?"
git log -1 --format=%s 'origin/main@{1}'`, expect: [R`refs/heads/main refs/heads/review/x`, R`short=1`, R`full=0`, R`simple=128`, R`atomic=1 tags=[]`, R`lease=1`, R`after fetch=0`, R`hers`] },
          ],
        },
        {
          cmd: "git pull --ff-only و --autostash",
          title: "git pull من غير مفاجآت: --ff-only و --no-rebase و --autostash، ولما الفرعين يتفرّعوا",
          learn: R`تعرف إن [[git pull]] خطوتين وتختار التانية بنفسك، وتتصرف مع «divergent branches»، وتسحب وعندك شغل متحفظش، وترجّع merge حصل من غير ما تقصد.`,
          out: R`[[git pull --ff-only]] نزّل الجديد، ولما الفرعين اتفرّعوا وقف ومغيّرش حاجة، و [[git reset --keep ORIG_HEAD]] رجّع merge كان غلط.`,
          desc: R`[[git pull]] هو [[git fetch]] وبعده واحدة من تلاتة: fast-forward (الفرع يتقدّم بس)، أو merge (commit جديد بيجمع الاتنين)، أو rebase (شغلك يتكتب تاني فوق الجديد).

لو معندكش commits زيادة، التلاتة نفس النتيجة. الفرق بيبان لما يبقى عندك شغل **و** على السيرفر شغل. وهنا الاختيار ليك، مش لـ git.`,
          example: R`git pull --ff-only
git pull --rebase
git pull --no-rebase
git pull --ff-only --autostash
git config --global pull.ff only
git reset --keep ORIG_HEAD`,
          lines: [
            R`نزّل الجديد لو مفيش عندي شغل زيادة. لو فيه، قف ومتلمسش حاجة.`,
            R`شغلي يتحط فوق شغلهم: التاريخ خط واحد.`,
            R`merge: commit زيادة بيجمع الناحيتين. ([[--no-rebase]] يعني كده، حتى لو الإعداد rebase.)`,
            R`شيل التعديلات المتحفظتش على جنب، اسحب، ورجّعها.`,
            R`خلّي [[git pull]] العادي يبقى [[--ff-only]] على طول.`,
            R`ارجع لمكان الفرع قبل آخر pull أو merge، وسيب التعديلات المتحفظتش.`,
          ],
          try: R`على ريبو المعمل: خلّي [[feature/cart-ui]] يتفرّع (commit عندك و commit عند منى)، واسحب بـ [[--ff-only]] وشوف الرفض، وبعدين اسحب بـ rebase.`,
          sol: R`~~~bash
git switch feature/cart-ui && git pull --ff-only     # هات اللي فات
git commit --allow-empty -m "chore: ahmed"
git -C ../mona commit --allow-empty -m "chore: mona" && git -C ../mona push
git pull --ff-only        # fatal: Not possible to fast-forward
git status -sb            # ahead 1, behind 1: الـ fetch حصل، والدمج لأ
git pull --rebase
git log --oneline --graph -3
~~~

الرفض مش فشل: [[origin/feature/cart-ui]] اتحدّث، وفرعك زي ما هو، ومعاك وقت تقرر.`,
          teach: R`## ١. الحالة السهلة

~~~text git pull --ff-only
From ../shop
   2483fba..6d5a300  feature/cart-ui -> origin/feature/cart-ui
Updating 2483fba..6d5a300
Fast-forward
 src/cart-ui.js | 1 +
 1 file changed, 1 insertion(+)
~~~

[[Fast-forward]]: فرعك كان ورا بس، فاتقدّم. مفيش commit اتعمل. [[2483fba..6d5a300]] هو المدى اللي نزل: [[git log 2483fba..6d5a300]] بيوريه.

---

## ٢. الفرعين اتفرّعوا

عملت commit، ومنى عملت commit:

~~~text git pull --ff-only
From ../shop
   6d5a300..c86ce72  feature/cart-ui -> origin/feature/cart-ui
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

ومن غير أي خيار ولا إعداد، على git 2.43 (Ubuntu 24.04):

~~~text git pull
hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint:
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
...
fatal: Need to specify how to reconcile divergent branches.
~~~

على ويندوز ممكن متشوفش الرسالة دي خالص: مثبّت Git for Windows بيكتب [[pull.rebase=false]] في إعداد الجهاز، فبيعمل merge في صمت. اعرف بـ [[git config --show-origin --get-all pull.rebase]].

git نفسه مش عايز يختار بدالك. اختياراتك:

| الأمر | التاريخ بيبقى | امتى |
|---|---|---|
| [[git pull --rebase]] | خط واحد، وشغلك فوق | commits محلية لسه مترفعتش. ده الغالب |
| [[git pull --no-rebase]] | فيه commit دمج زيادة | الفرع متشارك واتفقتوا على merge |
| [[git pull --ff-only]] | زي ما هو: بيقف ومبيغيّرش فرعك | عايز أبص الأول، وفي السكربتات |
| [[git pull --ff]] | fast-forward لو ينفع، وإلا merge | بيلغي [[pull.ff only]] للمرة دي |

~~~text git pull --no-rebase --no-edit ثم git log --oneline --graph -4
Merge made by the 'ort' strategy.
*   3cad30b Merge branch 'feature/cart-ui' of ../shop into feature/cart-ui
|\  
| * c86ce72 chore: mona
* | 053b3dd chore: ahmed
|/  
* 6d5a300 feat: empty cart
~~~

سطر زي [[Merge branch 'feature/cart-ui' of ...]] مش معناه فيتشر اندمجت، معناه «حد عمل pull». عشرين واحد منهم في main بيخلي التاريخ ملوش قراية. عشان كده أغلب الفرق ماشية بـ rebase:

~~~text git pull --rebase ثم git log --oneline --graph -3
Successfully rebased and updated refs/heads/feature/cart-ui.
* 0281c7c chore: ahmed
* c86ce72 chore: mona
* 6d5a300 feat: empty cart
~~~

تفاصيل الـ rebase والتعارض فيه في درس «git pull --rebase».

---

## ٣. اختار مرة واحدة

| الإعداد | بيعمل إيه |
|---|---|
| [[pull.ff only]] | يقف لو اتفرّعوا. أأمن بداية |
| [[pull.rebase true]] | rebase على طول |
| [[rebase.autoStash true]] | autostash مع كل rebase |
| [[branch.<name>.rebase]] | استثناء لفرع واحد |

متحطش الأولانيين مع بعض: جرّبناهم سوا، و [[pull.ff only]] هي اللي كسبت ووقف [[git pull]] من غير rebase. والخيار في السطر بيكسب الإعداد: مع [[pull.ff only]]، [[git pull --rebase]] بيعمل rebase عادي.

اقتراحي: ابدأ بـ [[pull.ff only]]. هيوقفك مرة في الأسبوع، وساعتها تكتب [[--rebase]] بنفسك وانت فاهم.

---

## ٤. عندك تعديل متحفظش

~~~text git pull --ff-only
From ../shop
   f30d7f7..b5eb856  feature/cart-ui -> origin/feature/cart-ui
error: Your local changes to the following files would be overwritten by merge:
	src/cart-ui.js
Please commit your changes or stash them before you merge.
Aborting
Updating f30d7f7..b5eb856
~~~

git بيقف بس لو الملف اللي معدّله هو نفسه اللي جاي فيه جديد. غير كده بيعدّي والتعديل في مكانه. الحلول:

~~~text git pull --ff-only --autostash   (التعديل في ملف تاني)
From ../shop
   cf6b179..f30d7f7  feature/cart-ui -> origin/feature/cart-ui
Updating cf6b179..f30d7f7
Created autostash: d6d3357
Fast-forward
Applied autostash.
~~~

[[--autostash]] عمل stash، وسحب، ورجّعه. ولو نفس السطور اتعدّلت:

~~~text git pull --ff-only --autostash   (نفس الملف)
Fast-forward
 src/cart-ui.js | 1 +
 1 file changed, 1 insertion(+)
Your local changes are stashed, however applying them
resulted in conflicts.  You can either resolve the conflicts
and then discard the stash with "git stash drop", or, if you
do not want to resolve them now, run "git reset --hard" and
apply the local changes later by running "git stash pop".
~~~

الـ pull **نجح**، ورقم الخروج صفر. اللي اتعارض هو رجوع تعديلك. وفيه نسختين منه: علامات التعارض في الملف، و stash اسمه [[autostash]]. (الكلام اتغيّر شوية في 2.43: [[Applying autostash resulted in conflicts. Your changes are safe in the stash]].)

~~~text git status -s; git stash list
UU src/cart-ui.js
stash@{0}: autostash
~~~

حل الملف، وبعدين [[git restore --staged FILE]] عشان ترجع «متعدّل» عادي، و [[git stash drop]].

---

## ٥. أخطاء تانية

~~~text git pull على فرع مالوش upstream
There is no tracking information for the current branch.
Please specify which branch you want to merge with.
See git-pull(1) for details.

    git pull <remote> <branch>

If you wish to set tracking information for this branch you can do so with:

    git branch --set-upstream-to=origin/<branch> local-only
~~~

إما تربطه ([[git branch -u]])، أو تقول منين: [[git pull origin main]]. بس خد بالك: [[git pull origin main]] وانت على فرعك معناها «**ادمج main في فرعي**»، مش «حدّث main». ساعات ده اللي عايزه، وساعات لأ.

| الخيار | بيعمل إيه |
|---|---|
| [[git pull --quiet]] أو [[-q]] | يسكت إلا لو فيه خطأ |
| [[git pull --no-edit]] | ميفتحش الـ editor على رسالة الدمج |
| [[git pull --recurse-submodules]] | يحدّث الـ submodules مع السحب |
| [[git pull --prune]] أو [[-p]] | يشيل نسخ الفروع اللي اتمسحت، زي [[fetch --prune]] |
| [[git pull --depth]] | يتبعت للـ fetch، شوف «shallow clone» |

### السيرفر اتكتب من جديد

لو زميلك عمل force، [[git pull]] هيدمج القديم والجديد وكل commit هيبقى مرتين. [[git fetch]] الأول بيوريك [[(forced update)]]، والحل [[git reset --keep @{u}]] لو معندكش شغل. الحالة كاملة في تمارين درس «git fetch».

---

## ٦. رجّع pull معجبكش

[[git pull]] و [[git merge]] بيسجّلوا المكان القديم في [[ORIG_HEAD]]:

~~~text بعد merge مش مقصود: git reset --keep ORIG_HEAD; git status -sb
## feature/cart-ui...origin/feature/cart-ui [ahead 1, behind 1]
~~~

رجعنا لـ [[ahead 1, behind 1]]. ده **قبل** ما ترفع. لو الـ merge اترفع، سيبه: إنك تشيله محتاج force، وضرره أكبر من سطر زيادة في اللوج.

---

## الخلاصة

- pull = fetch + (ff أو merge أو rebase).
- [[git config --global pull.ff only]]، ولما يقف: [[git pull --rebase]].
- شغل متحفظش: [[--autostash]]، أو commit الأول.
- merge غلط ولسه مترفعش: [[git reset --keep ORIG_HEAD]].`,
          deep: {
            why: R`[[git pull]] أكتر أمر بيتكتب من غير تفكير، وهو الوحيد في اليوم العادي اللي ممكن يعمل commit انت مطلبتوش. ثواني تظبط الإعداد بتوفّر عليك تاريخ مليان merges ملهاش معنى.`,
            how: R`بعد الـ fetch، git بيجيب الـ merge-base بين فرعك و [[@{u}]]. لو الـ merge-base هو فرعك نفسه، يبقى انت ورا بس: fast-forward، ينقل الاسم وخلاص. لو هو [[@{u}]] يبقى مفيش جديد. لو لا ده ولا ده، يبقى اتفرّعوا ولازم merge أو rebase.`,
            when: R`[[--ff-only]] في سكربتات النشر **دايمًا**: لو السيرفر اتعدّل عليه بالإيد، يقف ويقولك بدل ما يعمل merge على الإنتاج. و [[--rebase]] في شغلك اليومي.`,
            mistakes: R`تعمل [[git pull origin main]] وانت فاكر إنك بتحدّث main. وتشوف [[Need to specify how to reconcile]] وتنسخ أول سطر من الـ hints. وتفتكر إن تعارض autostash معناه إن الـ pull فشل، فتعمل [[git merge --abort]] (مفيش merge أصلًا). وتنسى الـ stash اللي اسمه [[autostash]].`,
          },
          ref: [
            { t: "git docs: git-pull", url: "https://git-scm.com/docs/git-pull" },
            { t: "git docs: pull.* settings", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-pullff" },
            { t: "Pro Git: Remote Branches (Pulling)", url: "https://git-scm.com/book/en/v2/Git-Branching-Remote-Branches" },
          ],
          pre: ["git/git remote / push / pull", { to: "git/git pull --rebase", why: R`الـ rebase نفسه` }, { to: "git/git fetch و الـ refspec", why: R`النص الأول من pull` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) اسحب وقف لو اتفرّعنا. (٢) اسحب بـ merge من غير editor. (٣) اسحب وعندك تعديل متحفظش. (٤) خلّي الوقوف هو الافتراضي على كل مشاريعك. (٥) ارجع لقبل آخر merge.`, done: R`الخمسة من غير ما تبص.`, sol: R`~~~bash
git pull --ff-only                       # ١
git pull --no-rebase --no-edit           # ٢
git pull --autostash                     # ٣
git config --global pull.ff only         # ٤
git reset --keep ORIG_HEAD               # ٥
~~~

في الخامس [[--keep]] مش [[--hard]]: لو عندك تعديل متحفظش بيفضل.` },
            { lvl: 'تطبيق', t: R`توقّع قبل ما تشغّل، في كل حالة: [[git pull --ff-only]] هيعدّي ولا هيقف؟ (أ) عندك commit محلي والسيرفر مفيهوش جديد. (ب) السيرفر فيه جديد وعندك تعديل متحفظش في ملف تاني. (ج) نفس (ب) بس في نفس الملف. (د) commit عندك و commit هناك.`, done: R`جرّبت الأربعة على المعمل وطلعوا زي توقعك.`, sol: R`| الحالة | النتيجة |
|---|---|
| أ | [[Already up to date.]]: انت قدام بس |
| ب | يعدّي، وتعديلك في مكانه |
| ج | يقف: [[Your local changes ... would be overwritten by merge]] |
| د | يقف: [[Not possible to fast-forward, aborting.]] |

الفرق بين (ج) و (د) مهم في الحل. (ج) مشكلة **ملفات متحفظتش**: commit أو [[--autostash]]. (د) مشكلة **تاريخ**: [[--rebase]] أو merge. ناس كتير بتعمل stash في (د) ومبيفرقش حاجة.` },
            { lvl: 'تطبيق', t: R`حالة: كتبت [[git pull --no-rebase]] بالعادة وطلع commit دمج ملوش لازمة، ولسه مرفعتش. شيله من غير ما تضيّع الـ commit بتاعك، وخلّي التاريخ خط واحد.`, done: R`[[git log --oneline --graph -3]] خط واحد فيه شغل منى وفوقه شغلك.`, sol: R`~~~text بعد الغلطة
*   524d356 Merge branch 'feature/cart-ui' of ../shop into feature/cart-ui
|\  
| * d14bc28 chore: hers
* | aa82f06 chore: mine
|/  
* 6d5a300 feat: empty cart
~~~

~~~text git reset --keep ORIG_HEAD ثم git pull --rebase ثم git log --oneline --graph -3
## feature/cart-ui...origin/feature/cart-ui [ahead 1, behind 1]
Successfully rebased and updated refs/heads/feature/cart-ui.
* 0d2c197 chore: mine
* d14bc28 chore: hers
* 6d5a300 feat: empty cart
~~~

[[ORIG_HEAD]] بيتغيّر مع كل merge و reset و rebase، فاستخدمه على طول. لو عملت حاجة بعده: [[git reflog]] ودوّر على السطر اللي قبل [[pull]].

**بديل أقصر:** [[git rebase '@{u}']] وانت على الـ merge commit مباشرة. الـ rebase بيشيل commits الدمج لوحده وبيحط شغلك فوق.` },
            { lvl: 'تطبيق', t: R`حالة: [[git pull --autostash]] قال [[resulted in conflicts]]. اعمل المشكلة (تعديل متحفظش في [[src/cart-ui.js]] ومنى عدّلت نفس المكان)، وحلّها لحد ما يبقى عندك التعديلين والـ stash فاضي.`, done: R`الملف فيه سطر منى وسطرك، و [[git status -s]] بيقول [[ M]] عادي، و [[git stash list]] فاضي.`, sol: R`~~~text git diff
diff --cc src/cart-ui.js
index acadaa0,ce17fb3..0000000
--- a/src/cart-ui.js
+++ b/src/cart-ui.js
@@@ -1,2 -1,2 +1,6 @@@
  export const badge = n => '<b>' + n + '</b>'
++<<<<<<< Updated upstream
 +export const empty = '<p>Cart is empty</p>'
++=======
+ export const mine = 1
++>>>>>>> Stashed changes
~~~

[[Updated upstream]] اللي نزل، و [[Stashed changes]] بتاعك. هنا عايزين الاتنين: شيل سطور العلامات التلاتة وسيب الباقي.

~~~bash
git restore --staged src/cart-ui.js     # UU ترجع M: «اتحل»، من غير ما تتجهّز للـ commit
git stash drop
git diff --stat
~~~

~~~text
Dropped refs/stash@{0} (3411190d14082f4c1772dadf00b925ab8851bb31)
 src/cart-ui.js | 1 +
 1 file changed, 1 insertion(+)
~~~

- **متعملش [[git stash pop]]** بعد ما حلّيت: هيحاول يحط نفس التعديل تاني.
- **عايز تأجّل؟** [[git checkout --theirs]] بتلخبط هنا. الأسهل [[git reset --hard]]: يمسح علامات التعارض، وتعديلك أمان في الـ stash، وترجّعه بعدين بـ [[git stash pop]]. ده آمن بس لأنه متشال في stash، فاتأكد بـ [[git stash list]] قبلها.` },
            { lvl: 'تحدي', t: R`اكتب [[sync.sh]]: يبص على الفرع ويقول واحدة من خمسة: زي السيرفر، أو نزّل الجديد (fast-forward بس)، أو قدام ومحتاج push، أو مالوش upstream، أو اتفرّع ويعرض commits الناحيتين ويقف. وميعملش merge ولا rebase من نفسه أبدًا.`, done: R`الخمس حالات على ريبو المعمل بيطلعوا صح، ورقم الخروج ١ لما يتفرّع و ٢ لو مفيش upstream أو detached.`, sol: R`~~~bash sync.sh
#!/bin/sh
# يزامن فرعك مع الـ upstream لو ده آمن، ولو لأ يقولك الموقف ويقف
set -eu
b=$(git branch --show-current)
[ -n "$b" ] || { echo "انت مش على فرع (detached HEAD)" >&2; exit 2; }
git rev-parse -q --verify '@{u}' > /dev/null 2>&1 || { echo "$b مالوش upstream: git push -u origin $b" >&2; exit 2; }
git fetch -q
set -- $(git rev-list --left-right --count '@{u}...HEAD')
behind=$1 ahead=$2
if [ "$behind" -eq 0 ] && [ "$ahead" -eq 0 ]; then echo "✓ $b زي السيرفر"
elif [ "$ahead" -eq 0 ]; then git merge -q --ff-only '@{u}'; echo "✓ $b نزّل $behind"
elif [ "$behind" -eq 0 ]; then echo "$b قدام بـ $ahead: git push"
else
  echo "✗ $b اتفرّع: $behind هناك و $ahead عندك"
  git log --oneline --left-right '@{u}...HEAD'
  exit 1
fi
~~~

~~~text على main ثم feature/cart-ui ثم feature/invoice ثم feature/gift
✓ main زي السيرفر
✓ feature/cart-ui نزّل 1
feature/invoice قدام بـ 1: git push
feature/gift مالوش upstream: git push -u origin feature/gift
~~~

~~~text ولما يتفرّع
✗ feature/cart-ui اتفرّع: 1 هناك و 1 عندك
< d14bc28 chore: hers
> aa82f06 chore: mine
~~~

- **[[rev-list --left-right --count A...B]]:** رقمين: اللي في A بس، واللي في B بس. [[set --]] بيحطهم في [[$1]] و [[$2]].
- **[[merge --ff-only]] بعد الـ fetch** بدل [[git pull]]: مش محتاجين fetch تاني، ومش هيتأثر بأي إعداد [[pull.*]] عند اللي بيشغّله.
- **[[<]] و [[>]]:** من [[git log --left-right]]: هناك وعندك.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare -b main s.git; git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > a; echo 1 > b; git add .; git commit -qm one; git remote add origin ../s.git; git push -q -u origin main
git clone -q -c core.autocrlf=false ../s.git ../m; (cd ../m; git config user.name mona; git config user.email m@example.com; echo 2 > a; git commit -qam hers; git push -q)
echo x >> b; git pull -q --ff-only; echo "other file=$? $(git status -s)"
git checkout -q b
(cd ../m; echo 3 > a; git commit -qam hers2; git push -q); echo mine > b; git commit -qam mine
git pull -q --ff-only > /dev/null 2>&1; echo "diverged=$?"
git rev-list --left-right --count '@{u}...HEAD' | tr '\t' ' '
git pull -q --no-rebase --no-edit; git log -1 --format=%p | wc -w | tr -d ' '
git reset -q --keep ORIG_HEAD; git log -1 --format=%s
git pull -q --rebase; git log --format=%s | tr '\n' ' '`, expect: [R`other file=0  M b`, R`diverged=128`, R`1 1`, R`2`, R`mine`, R`mine hers2 hers one`] },
          ],
        },
        {
          cmd: "git clone --branch و --single-branch و --mirror",
          title: "clone على قد احتياجك: فرع واحد، أو نسخة مراية لنقل الريبو، أو سيرفر في فولدر",
          learn: R`تختار شكل الـ clone (كامل، فرع واحد، ضحل، bare، mirror) وانت عارف هتخسر إيه، وتنقل ريبو كامل من استضافة لاستضافة وتثبت إن مفيش حاجة ضاعت.`,
          out: R`الريبو اتنقل بـ [[git clone --mirror]] و [[git push --mirror]]، ومقارنة [[git ls-remote]] على الناحيتين طلعت [[same]].`,
          desc: R`[[git clone]] العادي بيعمل خمس حاجات: فولدر، و [[git init]]، و remote اسمه [[origin]]، و fetch لكل حاجة، و checkout للفرع الأساسي. كل خيار في الدرس ده بيغيّر واحدة منهم.

وفيه نوعين من الريبو. العادي فيه ملفات تشتغل عليها. والـ **bare** فيه محتوى [[.git]] بس من غير ملفات: ده شكل الريبو على أي سيرفر، لأن محدش بيشتغل هناك.`,
          example: R`git clone git@github.com:example/shop.git site
git clone --branch v1.0.0 --depth 1 https://github.com/example/shop.git
git clone --single-branch https://github.com/example/shop.git
git clone --mirror git@github.com:example/shop.git shop.git
git init --bare -b main /srv/git/shop.git`,
          lines: [
            R`نزّل في فولدر اسمه [[site]] بدل [[shop]].`,
            R`افتح عند الـ tag ده، ومن غير تاريخ: للبناء والنشر.`,
            R`الفرع الأساسي بس، بتاريخه كامل. باقي الفروع مش هتبان.`,
            R`نسخة مراية: كل الفروع والـ tags بنفس أساميها، من غير ملفات شغل. للنقل والنسخ الاحتياطي.`,
            R`سيرفر جديد فاضي في فولدر. يترفع عليه ويتسحب منه.`,
          ],
          try: R`على المعمل (من الفولدر اللي فيه [[shop.git]]): انقل الريبو لـ [[newhost.git]] بكل فروعه والـ tags، واثبت إن الاتنين زي بعض بأمر.`,
          sol: R`~~~bash
cd ~/lab/gitteam
git clone --mirror shop.git move.git
git init -q --bare -b main newhost.git
git -C move.git push --mirror ../newhost.git
git ls-remote shop.git > a.txt
git ls-remote newhost.git > b.txt
cmp a.txt b.txt && echo same
~~~

[[cmp]] بيقارن كل اسم وكل هاش. [[same]] معناها كل فرع و tag وصل لنفس الـ commit، ولأن الهاش بيلخص التاريخ كله، يبقى التاريخ كله وصل.`,
          teach: R`## ١. الخيارات العادية

~~~text git clone shop.git site ثم git -C site branch -a
Cloning into 'site'...
done.
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/feature/cart-ui
  remotes/origin/feature/invoice
  remotes/origin/main
~~~

فرع محلي واحد ([[main]])، وباقي الفروع نسخ [[origin/...]]. كلهم نزلوا، و [[git switch]] بيعمل المحلي لما تحتاجه.

| الخيار | بيعمل إيه |
|---|---|
| [[git clone --branch]] أو [[-b]] | افتح عند الفرع ده أو الـ tag ده. الباقي بينزل عادي |
| [[git clone --single-branch]] | هات فرع واحد بس |
| [[git clone --depth 1]] | آخر commit بس. بيشغّل [[--single-branch]] لوحده |
| [[git clone --origin]] أو [[-o]] | سمّي الـ remote اسم تاني غير [[origin]] |
| [[git clone --quiet]] أو [[-q]] | من غير عدّاد التقدّم |
| [[git clone --bare]] | من غير ملفات: شكل السيرفر |
| [[git clone --mirror]] | bare، ومعاه كل الـ refs، وبيتحدّث |
| [[git clone --no-checkout]] أو [[-n]] | نزّل التاريخ ومتفتحش الملفات |
| [[git clone -c KEY=VALUE]] | إعداد يتحط في الريبو الجديد **قبل** ما الملفات تتفتح |
| [[git clone --recurse-submodules]] | ومعاه الـ submodules |

[[-c]] مفيد على ويندوز: [[git clone -c core.autocrlf=input URL]]. لو حطيت الإعداد بعد الـ clone، الملفات بتكون اتكتبت بـ CRLF خلاص.

### [[--branch]] مع tag

~~~text git clone -q --branch v1.0.0 -c advice.detachedHead=false shop.git q4; git -C q4 status
warning: refs/tags/v1.0.0 4e73edf412b471dac852ea9e850a3b6a350da9f9 is not a commit!
Not currently on any branch.
nothing to commit, working tree clean
~~~

بيفتح detached، وده طبيعي: الـ tag مش فرع. (سطر [[is not a commit]] تحذير بس: الـ annotated tag كائن لوحده جواه commit.)

### أخطاء

~~~text git clone shop.git   (وفيه فولدر shop)
fatal: destination path 'shop' already exists and is not an empty directory.
~~~

~~~text git clone -q --branch nope shop.git q5
fatal: Remote branch nope not found in upstream origin
~~~

و [[You appear to have cloned an empty repository]] تحذير مش error: الريبو موجود ومفيهوش commits لسه. بس لو متأكد إن فيه شغل، راجع الرابط.

---

## ٢. أصغر clone: بتخسر إيه؟

عملنا ريبو فيه صور بتتغيّر (ملف ٤٠٠ كيلو في كل commit)، وفرع قديم [[old]]:

~~~text كامل (s1) و --single-branch (s2) و --depth 1 (s3)
s1: 9 commits, size-pack: 3.44 MiB
s2: 6 commits, size-pack: 2.29 MiB
s3: 1 commits, size-pack: 392.10 KiB
~~~

| | [[git log]] و [[git blame]] | باقي الفروع | استخدمه في |
|---|---|---|---|
| كامل | كله | أيوه | شغلك |
| [[--single-branch]] | كله، للفرع ده | لأ | فرع واحد من ريبو ضخم |
| [[--depth 1]] | آخر commit بس، والباقي مش موجود | لأ | CI وبناء |

[[--depth]] مع مسار على نفس الجهاز مبيشتغلش:

~~~text git clone -q --depth 1 shop.git q8
warning: --depth is ignored in local clones; use file:// instead.
~~~

استخدم [[file://]] لو بتجرّب. وتفاصيل الـ shallow و [[--filter]] و [[--sparse]] في درس «shallow clone و sparse-checkout».

لو محتاج ترجع من [[--single-branch]] لكامل:

~~~text git remote set-branches --add origin feature/cart-ui ثم git fetch ثم git switch feature/cart-ui
From ~/lab/gitteam/shop
 * [new branch]      feature/cart-ui -> origin/feature/cart-ui
Switched to a new branch 'feature/cart-ui'
branch 'feature/cart-ui' set up to track 'origin/feature/cart-ui'.
~~~

ده فرع واحد. لكل الفروع رجّع النجمة في الـ refspec، زي تمرين درس «git fetch».

---

## ٣. bare و mirror: شكلهم واحد، وفرق مهم

~~~text git clone --bare shop.git b1.git; ls b1.git
Cloning into bare repository 'b1.git'...
done.
HEAD
config
description
hooks
info
objects
packed-refs
refs
~~~

ده محتوى [[.git]] في وش الفولدر. مفيش ملفات شغل، فـ [[git status]] بيقول [[this operation must be run in a work tree]]. والاسم آخره [[.git]] بالعُرف.

دلوقتي القواعد اللي اتكتبت في كل واحد:

~~~text git -C b1.git config --get-regexp '^remote|core.bare'   (مع git branch قبله)
  feature/cart-ui
  feature/invoice
* main
core.bare true
remote.origin.url ~/lab/gitteam/shop.git
~~~

~~~text git -C m1.git config --get-regexp '^remote|core.bare'   (اتعمل بـ --mirror)
core.bare true
remote.origin.url ~/lab/gitteam/shop.git
remote.origin.tagopt --no-tags
remote.origin.fetch +refs/*:refs/*
remote.origin.mirror true
~~~

الـ bare **مفيهوش سطر fetch**. يعني [[git fetch]] فيه بيجيب [[HEAD]] في [[FETCH_HEAD]] ومبيحدّثش ولا فرع! والـ mirror فيه [[+refs/*:refs/*]]: كل حاجة فوق كل حاجة.

منى رفعت commit، وفرع [[feature/invoice]] اتمسح:

~~~text في الـ bare: git fetch; git log --oneline -1 feature/cart-ui
From ~/lab/gitteam/shop
 * branch            HEAD       -> FETCH_HEAD
6d5a300 feat: empty cart
~~~

~~~text في الـ mirror: git remote update --prune
From ~/lab/gitteam/shop
 - [deleted]         (none)          -> feature/invoice
   6d5a300..8869a65  feature/cart-ui -> feature/cart-ui
~~~

> ناس كتير عندها cron بيعمل [[git fetch]] كل ليلة في نسخة [[--bare]]، ومطمنة. النسخة دي واقفة من يوم ما اتعملت. افحص عندك: [[git -C backup.git config remote.origin.fetch]]. لو فاضي، الحل: [[git config remote.origin.fetch '+refs/*:refs/*']].

وفي المقابل الـ mirror بيقلّد المسح كمان: [[feature/invoice]] راح من النسخة في نفس الليلة. مشروع [[mirror-backup.sh]] في الوحدة بيحل الاتنين.

---

## ٤. انقل ريبو من استضافة لاستضافة

1. قول للفريق: محدش يرفع من دلوقتي.
2. [[git clone --mirror OLD move.git]].
3. اعمل الريبو الجديد **فاضي**: من غير README ولا license.
4. [[git -C move.git push --mirror NEW]].
5. قارن [[git ls-remote]] على الاتنين.
6. كل واحد: [[git remote set-url origin NEW]].
7. القديم خليه للقراية بس (Archive) كام أسبوع، ومتمسحوش.

~~~text git push --mirror ../newhost.git
To ../newhost.git
 * [new branch]      feature/cart-ui -> feature/cart-ui
 * [new branch]      main -> main
 * [new tag]         v1.0.0 -> v1.0.0
~~~

~~~text git ls-remote shop.git > a.txt; git ls-remote newhost.git > b.txt; cmp a.txt b.txt && echo same
same
~~~

**من GitHub:** [[push --mirror]] هيطلّع رفض على [[refs/pull/*]] لأنها محجوزة هناك. عادي: الفروع والـ tags بتوصل. ولو عايز من غير الرفض ده: من نفس النسخة [[git push NEW --all]] وبعدها [[git push NEW --tags]]. (السطر ده من التوثيق وسلوك GitHub المعروف، مش من المعمل.)

**اللي مش بيتنقل:** الـ issues والـ PRs والـ releases والـ secrets وملفات LFS. دول مش جوه git. GitHub عنده Import و Transfer ownership بينقلوا أكتر.

---

## ٥. سيرفر git في فولدر

مش لازم GitHub عشان يبقى عندك remote. فولدر على سيرفر عندك عليه SSH، أو هارد مشترك:

~~~text git init --bare -b main share/app.git
Initialized empty Git repository in ~/lab/gitteam/share/app.git/
~~~

[[-b main]] مهمة: من غيرها HEAD بيشاور على اللي في [[init.defaultBranch]] على الجهاز ده، ولو مختلف عن اللي هترفعه، اللي يعمل clone هيلاقي فولدر فاضي وتحذير [[remote HEAD refers to nonexistent ref]].

| الرابط | إمتى |
|---|---|
| [[user@server:/srv/git/app.git]] | سيرفر بـ SSH. الأحسن |
| [[//nas/git/app.git]] أو [[/mnt/usb/app.git]] | هارد مشترك أو USB |
| [[https://...]] | استضافة زي GitHub |

ليه bare؟ لأن الرفع على فولدر حد شغال فيه مرفوض: الفرع المفتوح هناك هيتغيّر من تحت إيده.

> متعملش remote في فولدر بيتزامن بـ OneDrive أو Dropbox: بيزامن نص الملفات وانت بترفع، والريبو بيتكسر.

---

## الخلاصة

- للشغل: clone عادي. للـ CI: [[--depth 1]]. للنقل والنسخ: [[--mirror]].
- [[--bare]] لوحده مبيتحدّثش.
- [[cmp]] على ناتج [[ls-remote]] هو إثبات النقل.
- فولدر bare بـ SSH سيرفر git كامل.`,
          deep: {
            why: R`الـ clone الغلط بيبان متأخر: CI بياخد دقيقتين عشان ينزّل تاريخ مش محتاجه، أو نسخة احتياطية طلعت واقفة من سنة يوم ما احتجتها.`,
            how: R`الفرق كله في سطر الـ refspec اللي بيتكتب في الإعداد. العادي [[+refs/heads/*:refs/remotes/origin/*]]. و [[--single-branch]] نفسه من غير نجمة. و [[--mirror]] [[+refs/*:refs/*]]. و [[--bare]] مفيش. وعلى نفس الجهاز git مبيستخدمش البروتوكول أصلًا: بينسخ الملفات أو يعملها hard link، وعشان كده سريع، وعشان كده [[--depth]] متجاهل.`,
            when: R`[[--mirror]] للنقل والنسخ الاحتياطي. و [[--branch TAG --depth 1]] في Dockerfile. و [[--bare]] لما تعمل سيرفر بنفسك من مشروع موجود.`,
            mistakes: R`تعمل [[push --mirror]] من فولدر شغلك. وتعمل الريبو الجديد بـ README فالرفع يترفض. وتنسى [[-b main]] مع [[init --bare]]. وتثق في نسخة محدش جرّب يعمل منها clone.`,
          },
          ref: [
            { t: "git docs: git-clone", url: "https://git-scm.com/docs/git-clone" },
            { t: "git docs: git-init", url: "https://git-scm.com/docs/git-init" },
            { t: "Pro Git: Getting Git on a Server", url: "https://git-scm.com/book/en/v2/Git-on-the-Server-Getting-Git-on-a-Server" },
          ],
          pre: [{ to: "git/git fetch و الـ refspec", why: R`الفرق بين الأنواع سطر refspec` }, { to: "git/shallow clone و sparse-checkout", why: R`[[--depth]] و [[--filter]] بالتفصيل` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) clone في فولدر [[site]]. (٢) النسخة [[v2.1.0]] من غير تاريخ. (٣) الـ remote اسمه [[github]] بدل [[origin]]. (٤) clone للنقل لاستضافة تانية. (٥) سيرفر فاضي جديد فرعه الأساسي [[main]].`, done: R`الخمسة من غير ما تبص.`, sol: R`~~~bash
git clone URL site                          # ١
git clone --branch v2.1.0 --depth 1 URL     # ٢
git clone --origin github URL               # ٣
git clone --mirror URL shop.git             # ٤
git init --bare -b main shop.git            # ٥
~~~

الخامس [[init]] مش [[clone]]: مفيش مصدر ننسخ منه.` },
            { lvl: 'تطبيق', t: R`حالة: النسخة الاحتياطية اتعملت من سنة بـ [[git clone --bare]]، و cron بيشغّل [[git fetch]] فيها كل ليلة، واللوج نضيف. اعمل الوضع ده على المعمل، واثبت إن النسخة قديمة، وصلّحها من غير clone جديد.`, done: R`بعد التصليح [[git log -1 feature/cart-ui]] في النسخة هو نفس اللي على السيرفر.`, sol: R`~~~bash
git clone -q --bare shop.git b1.git
# منى ترفع commit، وبعدين:
git -C b1.git fetch                                  # شكله تمام
git -C b1.git rev-parse feature/cart-ui
git ls-remote shop.git refs/heads/feature/cart-ui    # رقم تاني!
git -C b1.git config remote.origin.fetch             # فاضي: السبب
~~~

~~~text fetch بيقول إيه فعلًا
From ~/lab/gitteam/shop
 * branch            HEAD       -> FETCH_HEAD
6d5a300 feat: empty cart
~~~

السطر [[HEAD -> FETCH_HEAD]] هو الدليل: مفيش ولا اسم فرع اتحدّث. التصليح:

~~~bash
git -C b1.git config remote.origin.fetch '+refs/*:refs/*'
git -C b1.git fetch --prune
~~~

**يمنع التكرار:** السكربت ميقولش «تم» عشان الأمر خلص. يقارن [[ls-remote]] بالنسخة ويقول «تم» لو زي بعض.` },
            { lvl: 'تطبيق', t: R`قيس بنفسك: اعمل ريبو فيه ملف كبير بيتغيّر في ٦ commits وفرع [[old]] فيه ٣ كمان، واعمل منه clone كامل، و [[--single-branch]]، و [[--depth 1]]. قارن عدد الـ commits والحجم، وقول كل واحد إيه اللي مش هيقدر يعمله.`, done: R`جدول فيه تلات سطور بأرقامك، وفاهم ليه استخدمت [[file://]].`, sol: R`~~~bash
git init -q -b main big && cd big
for i in 1 2 3 4 5 6; do head -c 400000 /dev/urandom > logo.bin; git add .; git commit -qm "logo $i"; done
git switch -qc old
for i in 1 2 3; do head -c 400000 /dev/urandom > old.bin; git add .; git commit -qm "old $i"; done
git switch -q main && cd .. && git clone -q --bare big big.git
U="file://$PWD/big.git"
git clone -q "$U" s1; git clone -q --single-branch "$U" s2; git clone -q --depth 1 "$U" s3
~~~

~~~text
s1: 9 commits, size-pack: 3.44 MiB
s2: 6 commits, size-pack: 2.29 MiB
s3: 1 commits, size-pack: 392.10 KiB
~~~

- [[s2]] ميقدرش يروح [[old]]، و [[s3]] ميقدرش يعمل [[git log]] ولا [[blame]] ولا merge-base.
- [[file://]] بيجبر git يستخدم البروتوكول. بالمسار العادي بينسخ كل حاجة و [[--depth]] بيتجاهل.
- استخدمنا بيانات عشوائية لأن النص بيتضغط، والفرق مش هيبان.` },
            { lvl: 'تطبيق', t: R`اعمل سيرفر git في فولدر [[share/app.git]]، وارفع عليه من فولدر [[me]]، وخُد منه في فولدر [[her]]. وبعدين جرّب ترفع على فولدر [[her]] نفسه على طول، واقرا السبب.`, done: R`[[her]] فيه الـ commit، والرفع المباشر عليه اترفض، وعارف ليه.`, sol: R`~~~bash
mkdir share
git init --bare -b main share/app.git
git clone share/app.git me && cd me
echo 1 > a.txt && git add . && git commit -m init && git push
cd .. && git clone share/app.git her
git -C me commit --allow-empty -m two
git -C me push ../her main
~~~

الأخير بيترفض بـ [[refusing to update checked out branch: refs/heads/main]]. لو كان عدّى، الفرع في [[her]] كان هيتقدّم والملفات اللي مفتوحة قدامها تفضل القديمة، و [[git status]] عندها يوري إنها «مسحت» شغلك.

عشان كده السيرفر bare: مفيش ملفات مفتوحة، فمفيش حاجة تتلخبط.` },
            { lvl: 'تحدي', t: R`انقل [[shop.git]] لـ [[newhost.git]] كامل، وزميلتك شغالة على clone من القديم. المطلوب: كل الفروع والـ tags، وإثبات بأمر، و [[mona]] تكمّل شغلها من غير clone جديد، والقديم ميستقبلش push تاني.`, done: R`[[cmp]] قال same، و [[git -C mona push]] راح للجديد، و push على القديم بيترفض.`, sol: R`~~~bash
git clone -q --mirror shop.git move.git
git init -q --bare -b main newhost.git
git -C move.git push --mirror ../newhost.git
git ls-remote shop.git > a.txt; git ls-remote newhost.git > b.txt
cmp a.txt b.txt && echo same

# عند منى
git -C mona remote set-url origin ../newhost.git
git -C mona fetch --prune && git -C mona status -sb

# اقفل القديم: hook بيرفض أي حاجة
printf '%s\n' '#!/bin/sh' 'echo "الريبو اتنقل: استخدم newhost.git" >&2' 'exit 1' > shop.git/hooks/pre-receive
chmod +x shop.git/hooks/pre-receive
~~~

- **على GitHub** القفل زرار: Settings ثم Archive this repository.
- **لو [[cmp]] طلع فرق:** حد رفع بعد ما أخدت النسخة. [[git -C move.git remote update --prune]] وكرر الـ push. عشان كده اقفل القديم **قبل** النسخ في النقل الحقيقي.
- **ابحث عن العنوان القديم** في الـ CI وسكربتات النشر و [[.gitmodules]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main w && cd w && git config user.name ali && git config user.email ali@example.com
git commit -q --allow-empty -m one; git tag -a v1 -m v1; git commit -q --allow-empty -m two; git branch x; cd ..
git clone -q --bare w s.git; git clone -q --bare s.git bare.git; git clone -q --mirror s.git mir.git
echo "bare: [$(git -C bare.git config remote.origin.fetch)] mirror: [$(git -C mir.git config remote.origin.fetch)]"
git -C w commit -q --allow-empty -m three; git -C w push -q ../s.git main
git -C bare.git fetch -q; git -C mir.git fetch -q; echo "$(git -C bare.git log -1 --format=%s main) $(git -C mir.git log -1 --format=%s main)"
git init -q --bare -b main new.git; git -C mir.git push -q --mirror ../new.git
git ls-remote s.git > a.txt; git ls-remote new.git > b.txt; cmp a.txt b.txt && echo same
git clone -q -b v1 s.git t 2> /dev/null; git -C t log -1 --format=%s
git clone -q -o gh --single-branch s.git one; git -C one branch -r | grep -c '/x'; git -C one remote
git -C w commit -q --allow-empty -m four; git -C w push -q ../one main 2> /dev/null; echo "checked out=$?"`, expect: [R`bare: [] mirror: [+refs/*:refs/*]`, R`two three`, R`same`, R`one`, R`gh`, R`checked out=1`] },
          ],
        },
        {
          cmd: "git tag -l و -d و --sort و describe",
          title: "الـ tags والإصدارات: اعرض ورتّب صح، وامسح وصلّح، واطلع رقم النسخة بـ git describe",
          learn: R`تعلّم commit قديم، وترتّب [[v1.10]] بعد [[v1.2]]، وتتصرف لما tag غلط يترفع، وتخلي رقم النسخة يطلع من git لوحده في البناء.`,
          out: R`[[git tag -l 'v1.*' --sort=version:refname]] طلّع [[v1.10.0]] في الآخر، و [[git describe]] قال [[v1.0.0-10-g282c598]].`,
          desc: R`الـ tag اسم ثابت على commit. الفرع بيتحرك مع كل commit، والـ tag لأ. وفيه نوعين: **annotated** ([[-a]]) ليه صاحب وتاريخ ورسالة، و **lightweight** اسم بس.

[[git describe]] بيستخدمهم بالعكس: تديله commit، يقولك أقرب tag قبله وبعده بكام. كده رقم النسخة مش محتاج حد يكتبه بإيده.`,
          example: R`git tag -a v1.1.0 -m "search and tax" e233c3b
git tag -l 'v1.*' --sort=version:refname
git tag -n
git tag -d build-7
git push origin --delete v1.2.0
git describe --tags --always --dirty`,
          lines: [
            R`علّم commit قديم بعد ما نسيت يوم الإصدار. من غير الرقم بيعلّم آخر commit.`,
            R`اللي اسمه يبدأ بـ [[v1.]]، بترتيب الإصدارات مش الأبجدي.`,
            R`كل tag ومعاه أول سطر من رسالته.`,
            R`امسح الـ tag من عندك بس.`,
            R`امسحه من السيرفر. الاتنين منفصلين.`,
            R`رقم نسخة للـ commit الحالي: أقرب tag، وبعده بكام commit، و [[-dirty]] لو فيه تعديل متحفظش.`,
          ],
          try: R`على ريبو المعمل: علّم [[e233c3b]] بـ [[v1.1.0]] و [[282c598]] بـ [[v1.10.0]] و [[1803a03]] بـ [[v1.2.0]]، واطبعهم بترتيب الإصدارات، وقول أنهي tags فيها الـ commit [[f4a9317]].`,
          sol: R`~~~bash
git tag -a v1.1.0 -m 'search and tax' e233c3b
git tag -a v1.10.0 -m 'invoice' 282c598
git tag -a v1.2.0 -m 'round' 1803a03
git tag -l 'v1.*' --sort=version:refname
git tag --contains f4a9317
~~~

من غير [[--sort]] هيطلع [[v1.10.0]] قبل [[v1.2.0]]، لأن الأبجدي بيقارن حرف حرف: [[1]] قبل [[2]].`,
          teach: R`## ١. اعرض وفلتر

عملنا كذا tag على المعمل. [[git tag]] لوحدها:

~~~text git tag
build-7
v0.9.0
v1.0.0
v1.1.0
v1.10.0
v1.2.0
v2.0.0-rc.1
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git tag --list]] أو [[-l]] | اللي اسمه ماشي مع نمط: [[git tag -l 'v1.*']] |
| [[git tag -n]] | ومعاه أول سطر من الرسالة. [[-n3]] تلات سطور |
| [[git tag --sort]] | الترتيب بأي حقل. [[-]] في الأول تقلبه |
| [[git tag --contains a1b2c3d]] | الإصلاح ده نزل في أنهي إصدارات؟ |
| [[git tag --points-at HEAD]] | الـ commit ده عليه tag؟ |
| [[git tag --merged v1.1.0]] | الـ tags اللي موجودة في تاريخ ده |

### الترتيب الصح

~~~text git tag --list 'v1.*' --sort=version:refname
v1.0.0
v1.1.0
v1.2.0
v1.10.0
~~~

[[version:refname]] (أو [[v:refname]]) بيفهم الأرقام.

| الإعداد | بيعمل إيه |
|---|---|
| [[tag.sort]] | ترتيب [[git tag]] الافتراضي: [[git config --global tag.sort version:refname]] |
| [[versionsort.suffix]] | لاحقة زي [[-rc]] تيجي قبل النسخة النهائية |

الـ pre-release بيطلع بعد النسخة النهائية، وده غلط:

~~~text git tag -l 'v2*'
v2.0.0
v2.0.0-rc.1
~~~

~~~text git config versionsort.suffix -rc ثم git tag -l 'v2*'
v2.0.0-rc.1
v2.0.0
~~~

آخر إصدار نهائي، للسكربتات:

~~~text git tag --sort=-version:refname -l 'v[0-9]*' | grep -v -- '-' | head -1
v1.10.0
~~~

[[grep -v -- '-']] بيشيل أي اسم فيه شرطة ([[-rc.1]]). وفي PowerShell:

~~~powershell
git tag --sort=-version:refname -l 'v[0-9]*' | Where-Object { $_ -notmatch '-' } | Select-Object -First 1
~~~

---

## ٢. جواه إيه؟

~~~text git show --stat --oneline v1.0.0
tag v1.0.0

v1.0.0
01e8f57 feat: add coupon
 src/coupon.js | 5 +++++
 1 file changed, 5 insertions(+)
~~~

~~~text git cat-file -p v1.0.0
object 01e8f5785e95f6c95c6ba9ee646f3da444e424f7
type commit
tag v1.0.0
tagger Ahmed <ahmed@example.com> 1793865600 +0200

v1.0.0
~~~

الـ annotated tag كائن لوحده، فيه سطر [[object]] بيشاور على الـ commit. عشان كده ليه رقمين: [[git rev-parse v1.0.0]] رقم الـ tag، و [[git rev-parse 'v1.0.0^{commit}']] رقم الـ commit. لو سكربت بيقارن بـ [[HEAD]] لازم التاني.

الـ lightweight ملوش غير رقم الـ commit. استخدم [[-a]] لأي حاجة هتترفع: [[git describe]] و [[push --follow-tags]] بيتجاهلوا الخفيف.

### افتح الكود عند tag

للفرجة أو البناء: [[git switch --detach v1.0.0]]. ولو هتصلّح حاجة فيه لازم فرع، لأن الـ tag مبيتحركش مع الـ commit الجديد: [[git switch -c hotfix/1.0.1 v1.0.0]]. الاتنين بالتفصيل في درس «git switch --detach».

### نسيت تعلّم يوم الإصدار

دوّر على الـ commit بـ [[git log --oneline]]، واديله رقمه في آخر الأمر: [[git tag -a v0.9.0 -m 'first price' 0aae5d8]]. بس تاريخ الـ tag هيبقى النهارده. لو الترتيب بالتاريخ يهمك (صفحة الـ releases مثلًا)، ادّيله تاريخ قديم:

~~~bash
GIT_COMMITTER_DATE="2026-11-04 18:00" git tag -a v0.9.1 -m 'backdated' 0aae5d8
~~~

~~~text git for-each-ref --format='%(refname:short) %(creatordate:short) %(*committerdate:short)' refs/tags
v0.9.0 2026-12-20 2026-11-03
v0.9.1 2026-11-04 2026-11-03
v1.0.0 2026-11-05 2026-11-05
~~~

العمود التاني تاريخ الـ tag، والتالت تاريخ الـ commit اللي جواه. في PowerShell المتغير بيتكتب قبلها: [[$env:GIT_COMMITTER_DATE = '2026-11-04 18:00']]، وبعد الـ tag امسحه: [[Remove-Item Env:GIT_COMMITTER_DATE]]، وإلا كل commit جاي هياخد التاريخ ده.

---

## ٣. امسح وارفع

الـ tags مش بتترفع مع [[git push]] العادي. [[git push origin v1.1.0]] لواحد، أو [[--follow-tags]].

| الأمر | بيمسح منين |
|---|---|
| [[git tag --delete]] أو [[-d]] | من عندك انت بس |
| [[git push origin --delete v1.2.0]] | من السيرفر، واللي سحبه قبل كده بيفضل عنده |

~~~text git tag --delete build-7
Deleted tag 'build-7' (was 1803a03)
~~~

الرقم في الناتج، فلو غلطت: [[git tag build-7 1803a03]]. (لو كان annotated، الرقم ده رقم الـ tag نفسه، وبيرجع برسالته بنفس الأمر.)

متسمّيش فرع **و** tag بنفس الاسم. git ساعات بياخد ده وساعات ده:

~~~text git branch v1.0.0; git log --oneline -1 v1.0.0; git switch -q v1.0.0; git log --oneline -1
warning: refname 'v1.0.0' is ambiguous.
01e8f57 feat: add coupon
warning: refname 'v1.0.0' is ambiguous.
282c598 Merge branch 'fix/phone'
~~~

نفس الاسم، وجه [[01e8f57]] مرة (الـ tag) و [[282c598]] مرة (الفرع). سمّي الفرع [[release/1.0]]. ولو لقيت الحالة دي عندك، اكتب الاسم كامل في المسح: [[git push origin :refs/tags/v1.1.0]].

---

## ٤. علّمت الـ commit الغلط

~~~text git tag v1.1.0
fatal: tag 'v1.1.0' already exists
~~~

**لسه مرفعتوش؟** [[git tag --force]] ([[-f]]) بينقله، وخلاص:

~~~text git tag --force -a v1.1.0 -m 'moved' 1803a03
Updated tag 'v1.1.0' (was 7119bca)
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[git tag --force]] أو [[-f]] | ينقل tag موجود لـ commit تاني، عندك بس |

**رفعته؟** السيرفر بيرفض، وده لمصلحتك:

~~~text git push origin v1.1.0
To ../shop.git
 ! [rejected]        v1.1.0 -> v1.1.0 (already exists)
error: failed to push some refs to '../shop.git'
hint: Updates were rejected because the tag already exists in the remote.
~~~

لو عملت [[--force]] (أو مسحته ورفعته تاني)، **زمايلك مش هيعرفوا**. اللي عنده القديم هيفضل عنده:

~~~text عند منى: git fetch --tags، وبعدين نفس الـ tag عندها وعندك
From ~/lab/gitteam/shop/../shop
 ! [rejected] v1.1.0     -> v1.1.0  (would clobber existing tag)
1803a03
282c598
~~~

نفس الاسم وكودين مختلفين. ونفس الحكاية في كاش npm و Go و Docker والـ CI. عشان كده القاعدة: **tag اترفع مبيتنقلش. انزل برقم جديد.**

~~~text git tag -a v1.1.1 -m 'v1.1.1' ثم push، ثم fetch عند منى
To ../shop.git
 * [new tag]         v1.1.1 -> v1.1.1
From ~/lab/gitteam/shop/../shop
 * [new tag]         v1.1.1     -> v1.1.1
282c598
~~~

---

## ٥. [[git describe]]: رقم نسخة من غير ما تكتبه

~~~text git describe
v1.0.0-10-g282c598
~~~

اقراه من الشمال:

- [[v1.0.0]]: أقرب annotated tag قبل الـ commit ده.
- [[10]]: عدد الـ commits بعده.
- [[g282c598]]: [[g]] يعني git، وبعدها رقم الـ commit. تقدر تدّي الاسم كله لـ [[git show]] وهيفهمه.

وعلى الـ tag بالظبط بيطلع [[v1.0.0]] بس.

| الخيار | بيعمل إيه |
|---|---|
| [[git describe --tags]] | احسب الـ lightweight كمان |
| [[git describe --always]] | لو مفيش tag خالص، اطبع الرقم بدل ما تقع |
| [[git describe --dirty]] | زوّد [[-dirty]] لو فيه تعديل متحفظش |
| [[git describe --abbrev]] | طول الرقم. [[--abbrev=0]] يطبع اسم الـ tag بس |
| [[git describe --long]] | الشكل الطويل حتى على الـ tag نفسه: [[v1.0.0-0-g01e8f57]] |
| [[git describe --match 'v*']] | الـ tags دي بس، و [[--exclude]] عكسها |
| [[git describe --exact-match]] | يفشل لو الـ commit مش عليه tag: «ده إصدار؟» |
| [[git describe --all]] | أي ref، مش الـ tags بس: [[heads/main]] |

~~~text git describe --dirty   (بعد ما عدّلت ملف)
v1.0.0-10-g282c598-dirty
~~~

~~~text git describe --abbrev=0
v1.0.0
~~~

~~~text git describe --exact-match
fatal: no tag exactly matches '282c598db3ae0474cae1a66c6ba1489a593332bc'
~~~

### لما بيفشل

~~~text git describe 0aae5d8   (commit قبل أول tag)
fatal: No tags can describe '0aae5d8bf6b89325f18e2fe9f556d9c841a19415'.
Try --always, or create some tags.
~~~

~~~text في clone بـ --depth 1: git describe; git describe --always
fatal: No names found, cannot describe anything.
282c598
~~~

التانية أشهر سبب لإن رقم النسخة يطلع غلط على الـ CI بس: الـ clone ضحل ومفيهوش tags. في GitHub Actions: [[fetch-depth: 0]] مع [[actions/checkout]].

الصيغة اللي تحطها في أي build: [[git describe --tags --always --dirty]]. طول ما فيه commit واحد عمرها ما بتقع، وبتفضح أي نسخة اتبنت من كود متحفظش.

---

## الخلاصة

- [[tag.sort version:refname]] مرة واحدة على جهازك.
- [[-a]] للإصدارات. والمسح أمرين: عندك وعلى السيرفر.
- tag اترفع مبيتنقلش.
- [[git describe --tags --always --dirty]] هو رقم نسختك.`,
          deep: {
            why: R`«الإصلاح ده عند العميل ولا لأ؟» سؤال بييجي كل أسبوع. [[git tag --contains]] بيجاوبه في ثانية، ورقم نسخة من [[describe]] بيخلي كل لوج وكل screenshot من العميل يقول هو على أنهي commit بالظبط.`,
            how: R`الـ tag ملف في [[.git/refs/tags/]]. الخفيف فيه رقم commit. والـ annotated فيه رقم كائن من نوع tag، والكائن ده فيه رقم الـ commit والرسالة. و [[describe]] بيمشي من الـ commit لورا على كل الآباء لحد أول tag، وبيعدّ الـ commits اللي موجودة هنا ومش موجودة في الـ tag. عشان كده العدد [[10]] بيشمل commits الفروع اللي اندمجت.`,
            when: R`tag مع كل حاجة بتوصل للعميل. و [[describe]] في رقم النسخة اللي بيتعرض في الـ footer أو [[/health]].`,
            mistakes: R`تستخدم الترتيب الأبجدي في سكربت «هات آخر نسخة»، فيفضل واقف على [[v1.9.0]]. وتنقل tag مرفوع. وتعمل [[git push]] وتفتكر إن الـ tag راح. وتسمّي فرع باسم tag.`,
          },
          ref: [
            { t: "git docs: git-tag", url: "https://git-scm.com/docs/git-tag" },
            { t: "git docs: git-describe", url: "https://git-scm.com/docs/git-describe" },
            { t: "Pro Git: Tagging", url: "https://git-scm.com/book/en/v2/Git-Basics-Tagging" },
          ],
          pre: ["git/git tag / cherry-pick", { to: "git/git push --delete و src:dst و push.default", why: R`رفع ومسح الـ tags` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) كل الـ tags مع رسايلهم. (٢) علّم [[1803a03]] بـ [[v1.2.0]]. (٣) أنهي إصدارات فيها [[f4a9317]]؟ (٤) امسح [[v1.2.0]] من السيرفر. (٥) اسم آخر tag قبل الـ commit الحالي، الاسم بس. (٦) رقم نسخة عمره ما يفشل.`, done: R`الستة من غير ما تبص.`, sol: R`~~~bash
git tag -n                                  # ١
git tag -a v1.2.0 -m 'round' 1803a03        # ٢
git tag --contains f4a9317                  # ٣
git push origin --delete v1.2.0             # ٤
git describe --tags --abbrev=0              # ٥
git describe --tags --always --dirty        # ٦
~~~

الخامس بيقول أقرب tag **في تاريخ الـ commit ده**. مش «أعلى إصدار في الريبو»، ده [[git tag --sort=-version:refname | head -1]]. على فرع hotfix قديم الاتنين مختلفين.` },
            { lvl: 'تطبيق', t: R`اقرا وفسّر، من غير ما تشغّل: (أ) [[v1.0.0-10-g282c598-dirty]]. (ب) [[v2.3.1]]. (ج) [[282c598]]. (د) [[v1.0.0-0-g01e8f57]]. أنهي واحد ينفع يتنشر للعميل؟`, done: R`فسّرت الأربعة، وعملت (أ) و (ج) و (د) على المعمل.`, sol: R`- **(أ)** ١٠ commits بعد [[v1.0.0]]، عند [[282c598]]، **وفيه تعديل متحفظش**. أسوأ واحد للنشر: محدش هيعرف يرجّع الكود ده تاني.
- **(ب)** على الـ tag بالظبط، والكود نضيف. ده اللي يتنشر.
- **(ج)** مفيش tag وصله، وطلع من [[--always]]. إما ريبو من غير tags، أو clone ضحل.
- **(د)** على الـ tag، بس بـ [[--long]]. ينفع زي (ب)، والاسم طويل بس.

~~~bash
echo "// x" >> src/price.js && git describe --tags --always --dirty     # (أ)
git clone -q --depth 1 "file://$(cd .. && pwd)/shop.git" ../sh
git -C ../sh describe --always                                          # (ج)
git describe --long v1.0.0                                              # (د)
git restore src/price.js
~~~` },
            { lvl: 'تطبيق', t: R`توقّع ترتيب [[git tag]] العادي لـ: [[v1.2.0]] و [[v1.10.0]] و [[v2.0.0-rc.1]] و [[v2.0.0]] و [[v1.9.3]]. وبعدين خلّيه يطلع بالترتيب اللي نزلوا بيه فعلًا.`, done: R`[[v1.9.3]] قبل [[v1.10.0]]، و [[rc.1]] قبل [[v2.0.0]].`, sol: R`الأبجدي: [[v1.10.0]]، [[v1.2.0]]، [[v1.9.3]]، [[v2.0.0]]، [[v2.0.0-rc.1]]. غلط في مكانين.

~~~bash
git config tag.sort version:refname
git config versionsort.suffix -rc
git tag
# v1.2.0  v1.9.3  v1.10.0  v2.0.0-rc.1  v2.0.0
~~~

[[versionsort.suffix]] بيقول «اللي فيه اللاحقة دي ييجي قبل اللي من غيرها». لو عندك [[-alpha]] و [[-beta]] كمان، زوّدهم بـ [[git config --add versionsort.suffix]] بالترتيب اللي بينزلوا بيه.

الغلط الشائع: [[git tag | sort -V]]. بتظبط الأرقام بس بتسيب الـ rc بعد النهائي.` },
            { lvl: 'تطبيق', t: R`حالة: علّمت [[v1.1.0]] على الـ commit اللي قبل الصح، ورفعته، ومنى سحبته. صلّح الموقف بطريقتين (نقل الـ tag، وإصدار جديد) وشوف منى عندها إيه في كل مرة. وقرر.`, done: R`شفت بعينك إن [[v1.1.0]] عند منى غير اللي عندك بعد النقل، وإن [[v1.1.1]] وصلها صح بـ fetch عادي.`, sol: R`~~~text نقل: امسح وارفع تاني
Deleted tag 'v1.1.0' (was 0b54f71)
To ../shop.git
 - [deleted]         v1.1.0
To ../shop.git
 * [new tag]         v1.1.0 -> v1.1.0
~~~

السيرفر قبلها من غير أي [[--force]]، لأنك مسحت الأول. بس عند منى:

~~~text git fetch --tags
From ~/lab/gitteam/shop/../shop
 ! [rejected] v1.1.0     -> v1.1.0  (would clobber existing tag)
~~~

اترفض عندها، وفضلت على الكود القديم. لو هي اللي بتبني الإصدار، العميل هياخد الغلط وعليه اسم [[v1.1.0]].

**القرار: [[v1.1.1]].** رقم زيادة ببلاش، والنقل محتاج كل واحد في الفريق يعمل [[git fetch --tags --force]] وتتأكد إنه عملها.

**يمنع التكرار:** [[git show --stat --oneline v1.1.0]] قبل الرفع، وعلى GitHub ruleset يمنع تعديل ومسح الـ tags اللي اسمها [[v*]].` },
            { lvl: 'تحدي', t: R`اكتب [[version.mjs]]: سكربت Node بيطلّع [[version.json]] فيه النص، والرقم، وبعد الإصدار بكام، والـ commit، و [[release]] صح بس لو الكود هو الـ tag بالظبط ومفيهوش تعديل. ولازم يشتغل جوه Docker من غير git (بمتغير [[APP_VERSION]]).`, done: R`بيطلع صح في الأربع حالات: بعد الإصدار بشوية، وعلى الـ tag، ومع تعديل متحفظش، ومن غير ريبو خالص.`, sol: R`~~~js version.mjs
// node version.mjs: يكتب version.json من الـ tag، وبيشتغل من غير git كمان (Docker أو ZIP)
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

function git(...args) {
  try { return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() }
  catch { return '' }
}

const text = process.env.APP_VERSION || git('describe', '--tags', '--match', 'v[0-9]*', '--always', '--dirty') || 'unknown'
const m = text.match(/^v(\d+\.\d+\.\d+)(?:-(\d+)-g([0-9a-f]+))?(-dirty)?$/)
const info = {
  text,
  release: Boolean(m && !m[2] && !m[4]),          // الكود هو نفسه الـ tag بالظبط؟
  version: m ? m[1] : null,
  ahead: m ? Number(m[2] || 0) : null,
  commit: git('rev-parse', '--short', 'HEAD') || null,
}
writeFileSync('version.json', JSON.stringify(info, null, 2) + '\n')
console.log(JSON.stringify(info))
~~~

~~~text على main
{"text":"v1.0.0-10-g282c598","release":false,"version":"1.0.0","ahead":10,"commit":"282c598"}
~~~

~~~text على v1.0.0
{"text":"v1.0.0","release":true,"version":"1.0.0","ahead":0,"commit":"01e8f57"}
~~~

~~~text وفيه تعديل متحفظش
{"text":"v1.0.0-10-g282c598-dirty","release":false,"version":"1.0.0","ahead":10,"commit":"282c598"}
~~~

~~~text في فولدر من غير git، وبعدين بـ APP_VERSION=v1.1.0
{"text":"unknown","release":false,"version":null,"ahead":null,"commit":null}
{"text":"v1.1.0","release":true,"version":"1.1.0","ahead":0,"commit":null}
~~~

- **[[execFileSync]] مش [[exec]]:** الأوامر بتتبعت قايمة، من غير shell، فمفيش quotes تتلخبط بين ويندوز ولينكس.
- **[[--match 'v[0-9]*']]:** عشان tag زي [[deploy-live]] ميبقاش رقم نسخة.
- **في Docker:** [[docker build --build-arg APP_VERSION=$(git describe --tags --always) .]]، وجوه الـ Dockerfile [[ARG APP_VERSION]] و [[ENV APP_VERSION=$APP_VERSION]]. كده مش محتاج تنسخ [[.git]] في الصورة.
- **[[version.json]] في [[.gitignore]]**، عشان ملف بيتولّد مع كل build ميدخلش في الـ commits.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare -b main s.git; git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git remote add origin ../s.git
echo 1 > a; git add a; git commit -qm one; git tag -a v1.2.0 -m a; git commit -q --allow-empty -m two
git describe | sed 's/-g.*//'
git tag -a v1.10.0 -m b; git tag light; git tag -a v2.0.0-rc.1 -m c; git tag -a v2.0.0 -m d
git tag -l 'v1*' | tr '\n' ' '; echo; git tag -l 'v1*' --sort=version:refname | tr '\n' ' '; echo
git -c versionsort.suffix=-rc tag -l 'v2*' --sort=version:refname | tr '\n' ' '; echo
git describe --long v1.2.0 | sed 's/-g.*//'
git push -q origin v1.2.0; git tag -f -a v1.2.0 -m moved > /dev/null; git push -q origin v1.2.0 2> /dev/null; echo "moved=$?"
git push -q origin --delete v1.2.0; echo "remote tags: [$(git ls-remote --tags origin)]"
git tag -d v1.2.0 > /dev/null; git describe --exact-match HEAD~1 > /dev/null 2>&1; echo "exact=$?"
echo 2 > a; git describe --match v2.0.0 --dirty`, expect: [R`v1.2.0-1`, R`v1.10.0 v1.2.0`, R`v1.2.0 v1.10.0`, R`v2.0.0-rc.1 v2.0.0`, R`v1.2.0-0`, R`moved=1`, R`remote tags: []`, R`exact=128`, R`v2.0.0-dirty`] },
          ],
        },
        {
          cmd: "git worktree move و lock و node_modules",
          title: "فروع متوازية في مشروع Node: worktree كامل بـ node_modules و .env، وتشيله من غير خساير",
          learn: R`تفتح فرع تاني في فولدر جنب شغلك من غير stash ولا clone، وتشغّله بـ [[node_modules]] من الأصل، وتنقله وتقفله وتصلّحه، وتشيله من غير ما مكتبات المشروع الأصلي تتمسح.`,
          out: R`سيرفرين شغالين من فرعين في نفس الوقت، وبعد [[git worktree remove]] الفولدر راح و [[ls node_modules]] في الأصل لسه فيه المكتبات.`,
          desc: R`الـ worktree فولدر شغل زيادة لنفس الريبو: ملفات مستقلة وفرع مستقل، والتاريخ والفروع والـ stash مشتركين. الأساسيات ([[add]] و [[list]] و [[remove]]) في درس «git worktree».

الجديد هنا إن مشروع حقيقي فيه حاجات git **مش** متابعها: [[node_modules]] و [[.env]] وفولدر الـ build. دي مش بتيجي مع الـ worktree، والطريقة السريعة لحلها (وصلة للأصل) فيها فخ ممكن يمسح مكتبات المشروع الأساسي.`,
          example: R`git worktree add --no-track -b feature/menu ../shop-menu origin/main
git worktree add --detach ../shop-v1 v1.0.0
git worktree list
git worktree lock --reason "on USB" ../shop-v1
git worktree move ../shop-menu ../menu
git worktree remove ../menu
git worktree repair`,
          lines: [
            R`فولدر جديد جنب المشروع، عليه فرع جديد من آخر main على السيرفر، ومش مربوط بـ main.`,
            R`فولدر للفرجة على الإصدار القديم، من غير فرع.`,
            R`كل الفولدرات، وكل واحد على أنهي commit وأنهي فرع.`,
            R`ممنوع يتشال أو يتنضّف، واكتب السبب.`,
            R`انقل الفولدر وحدّث عنوانه عند git. متنقلوش بـ [[mv]].`,
            R`امسح الفولدر وشيله من القايمة. بيرفض لو فيه شغل متحفظش. الفرع بيفضل.`,
            R`صلّح العناوين لو حد نقل الفولدر الأصلي بإيده.`,
          ],
          try: R`على ريبو المعمل وفيه تعديل متحفظش: افتح [[feature/menu]] في فولدر جنبه، وتأكد إن التعديل متلمسش، وبعدين اقفل الفولدر من غير ما الفرع يضيع.`,
          sol: R`~~~bash
git status -s                       # M src/price.js
git worktree add --no-track -b feature/menu ../shop-menu origin/main
git status -s                       # لسه زي ما هو
git -C ../shop-menu status -sb      # ## feature/menu
git worktree remove ../shop-menu
git branch --list feature/menu      # موجود
~~~

[[--no-track]] عشان الفرع ميبقاش مربوط بـ [[origin/main]].`,
          teach: R`## ١. فولدر جنب شغلك

عندك تعديل متحفظش، وجالك طلب على فرع تاني:

~~~text git worktree add ../shop-menu -b feature/menu origin/main
Preparing worktree (new branch 'feature/menu')
branch 'feature/menu' set up to track 'origin/main'.
HEAD is now at 282c598 Merge branch 'fix/phone'
~~~

[[git status -s]] في الأصل لسه بيقول [[ M src/price.js]]. مفيش stash، ومفيش انتظار.

> **الفخ الأول: السطر التاني في الناتج.** الفرع اتربط بـ [[origin/main]]، فـ [[git push]] هيقف، و [[git pull]] هيجيب main. زوّد [[--no-track]]:

~~~text git worktree add --no-track ../shop-menu2 -b feature/menu2 origin/main; git branch -vv --list 'feature/menu*'
Preparing worktree (new branch 'feature/menu2')
HEAD is now at 282c598 Merge branch 'fix/phone'
+ feature/menu  282c598 (~/lab/gitteam/shop-menu) [origin/main] Merge branch 'fix/phone'
+ feature/menu2 282c598 (~/lab/gitteam/shop-menu2) Merge branch 'fix/phone'
~~~

علامة [[+]] في [[git branch]] يعني الفرع مفتوح في فولدر تاني.

| الخيار | بيعمل إيه |
|---|---|
| [[git worktree add --track]] | اربط الفرع الجديد بفرع السيرفر |
| [[git worktree add --no-track]] | متربطوش بالفرع اللي بدأ منه |
| [[git worktree add --detach]] أو [[-d]] | من غير فرع: للفرجة على tag أو commit |
| [[git worktree add --quiet]] أو [[-q]] | من غير كلام |
| [[git worktree add --force]] أو [[-f]] | حتى لو الفرع مفتوح في مكان تاني. ابعد عنها: فولدرين بيحرّكوا نفس الفرع |
| [[git worktree add --orphan]] | فرع من غير تاريخ: مناسب لـ gh-pages |

الفرع الواحد في فولدر واحد بس:

~~~text git worktree add ../shop-cart2 feature/cart-ui
Preparing worktree (checking out 'feature/cart-ui')
fatal: 'feature/cart-ui' is already used by worktree at '~/lab/gitteam/shop-cart'
~~~

---

## ٢. إيه المشترك وإيه لأ

~~~text cat ../shop-menu/.git; ls .git/worktrees
gitdir: ~/lab/gitteam/shop/.git/worktrees/shop-menu
shop-menu
shop-menu2
~~~

[[.git]] في الفولدر الجديد **ملف** فيه عنوان، مش فولدر.

| مشترك | لكل فولدر لوحده |
|---|---|
| الـ commits والفروع والـ tags | الملفات والـ index |
| الـ stash | الـ HEAD (الفرع المفتوح) |
| الإعدادات والـ hooks | rebase أو merge شغال |
| [[.git/info/exclude]] | أي ملف متجاهَل: [[node_modules]] و [[.env]] |

> **الفخ التاني: الـ stash مشترك.** [[git stash pop]] في الفولدر الجديد ممكن يطلّع شغل الأصل:

~~~text git stash push -q -m 'main work' في الأصل، ثم git -C ../shop-menu stash list
stash@{0}: On main: main work
~~~

سمّي كل stash بـ [[-m]]، وافتح [[git stash list]] قبل أي [[pop]].

---

## ٣. مشروع Node: المكتبات و [[.env]]

~~~text في الفولدر الجديد: node src/app.js
Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'tiny' imported from ~/lab/gitteam/shop-menu/src/app.js
~~~

[[node_modules]] متجاهَل في [[.gitignore]]، فـ git منقلوش. عندك تلات حلول:

| الحل | إمتى | تمنه |
|---|---|---|
| [[npm ci]] في الفولدر الجديد | الـ lock مختلف، أو مش مستعجل | وقت ومساحة |
| وصلة لـ [[node_modules]] الأصل | نفس [[package-lock.json]] بالحرف | لازم تتشال صح |
| [[pnpm]] | مشروع جديد، أو الفريق موافق يغيّر | تغيير أداة للفريق كله |

**الوصلة على ويندوز** (PowerShell، جوه الفولدر الجديد). الـ junction مش محتاج صلاحية admin:

~~~powershell
New-Item -ItemType Junction -Path node_modules -Target (Resolve-Path ../shop/node_modules)
(Get-Item node_modules).LinkType      # Junction
~~~

**لينكس والماك:**

~~~bash
ln -s ../shop/node_modules node_modules
~~~

وبعدها انسخ [[.env]] وغيّر فيه الـ PORT، وإلا السيرفر التاني هيقع بـ [[EADDRINUSE]]:

~~~text node src/app.js
tiny = 42 | PORT=3001
~~~

> **متشغّلش [[npm install]]** وانت على وصلة: هيكتب في [[node_modules]] بتاع الأصل. محتاج مكتبة جديدة؟ شيل الوصلة واعمل [[npm ci]].

### لينكس والماك: الوصلة بتبان في [[git status]]

~~~text git status -s   (و .gitignore فيه node_modules/)
?? node_modules
~~~

الشرطة في آخر [[node_modules/]] معناها «فولدر بس»، والـ symlink عند git مش فولدر. زوّد سطر **من غير شرطة** في ملف محلي مش بيترفع:

~~~bash
echo node_modules >> "$(git rev-parse --git-common-dir)/info/exclude"
~~~

على ويندوز الـ junction بيبان لـ git كأنه فولدر، فالسطر الأصلي كفاية.

---

## ٤. الفخ الكبير: شيل الوصلة الأول

[[node_modules]] اللي في الفولدر الجديد **مش نسخة**. دي باب بيفتح على الأصل. أي مسح متداخل ([[rm -rf]]، أو [[Remove-Item -Recurse]]، أو [[rmdir /s]]، أو Delete من برنامج ملفات) ممكن يدخل من الباب ويمسح اللي جوه، يعني مكتبات المشروع الأساسي. سلوك كل أداة مختلف من إصدار لإصدار، فمتجرّبش ومتعتمدش. (إحنا كمان مجرّبناش المسح المتداخل في المعمل، عن قصد. اللي مجرّب هو الطريقة الآمنة.)

الأوامر اللي بتشيل الباب نفسه، ومستحيل تدخل:

| النظام | الأمر | ليه آمن |
|---|---|---|
| ويندوز | [[cmd /c rmdir node_modules]] | من غير [[/s]] بيشيل الوصلة بس. ولو فولدر حقيقي مليان، بيرفض |
| لينكس والماك | [[rm node_modules]] | من غير [[-r]]. ولو فولدر حقيقي، بيرفض |

اكتبها من غير شرطة في الآخر: [[node_modules]] يعني الوصلة، و [[node_modules/]] يعني اللي وراها.

~~~text cmd //c rmdir node_modules; ls -A; ls ../shop/node_modules   (Git Bash)
.env
.git
.gitignore
README.md
package.json
src
tiny
~~~

آخر سطر [[tiny]]: المكتبة في الأصل لسه موجودة. دلوقتي الفولدر يتشال عادي:

~~~text git worktree remove ../shop-menu; ls node_modules
tiny
~~~

الترتيب دايمًا: **الوصلة، وبعدين [[git worktree remove]]، ومفيش مسح بالإيد.**

---

## ٥. القفل والنقل والتصليح

| الأمر الفرعي | بيعمل إيه |
|---|---|
| [[git worktree lock]] | يمنع المسح والتنضيف. [[--reason]] للسبب |
| [[git worktree unlock]] | يفك القفل، فينفع يتشال ويتنقل تاني |
| [[git worktree move]] | ينقل الفولدر ويحدّث العنوان |
| [[git worktree prune]] | ينسى الفولدرات اللي مبقتش موجودة. [[--dry-run]] للمعاينة |
| [[git worktree repair]] | يصلّح العناوين بعد نقل بالإيد |

**القفل** للفولدر اللي على هارد خارجي: لو الهارد مفصول، git هيفتكر الفولدر اتمسح وينضّفه.

~~~text git worktree remove ../shop-v1   (وهو مقفول)
fatal: cannot remove a locked working tree, lock reason: على هارد خارجي
use 'remove -f -f' to override or unlock first
~~~

**حد نقل الفولدر بـ [[mv]]** بدل [[git worktree move]]. القايمة بتقول [[prunable]]:

~~~text git worktree list
~/lab/gitteam/shop      fcbdf9b [main]
~/lab/gitteam/feature-x 2483fba [feature/x]
~/lab/gitteam/invoice   fcbdf9b [invoice]
~/lab/gitteam/menu-two  282c598 [feature/menu2] prunable
~/lab/gitteam/shop-cart 2483fba [feature/cart-ui]
~/lab/gitteam/shop-menu 282c598 [feature/menu]
~/lab/gitteam/shop-v1   01e8f57 (detached HEAD)
~~~

لو عملت [[prune]] دلوقتي git هينساه. صلّحه بالعنوان الجديد:

~~~text git worktree repair ../menu-three
repair: gitdir incorrect: ~/lab/gitteam/shop/.git/worktrees/shop-menu2/gitdir
~~~

**ولو نقلت أو غيّرت اسم الفولدر الأصلي نفسه**، كل الفولدرات الفرعية بتقع:

~~~text git -C ../shop-menu status -sb
fatal: gitfile does not point to a valid repository: ~/lab/gitteam/shop-menu/.git
~~~

[[git worktree repair]] من الأصل بعنوانه الجديد بيصلّحهم كلهم مرة واحدة.

### [[remove]] بيرفض

~~~text git worktree remove ../shop-menu
fatal: '../shop-menu' contains modified or untracked files, use --force to delete it
~~~

فيه شغل متحفظش **أو ملف جديد git مش متابعه**. بص الأول: [[git -C ../shop-menu status -s]]. لو مش مهم: [[git worktree remove --force]]. ومتستخدمش [[--force]] ولسه فيه وصلة [[node_modules]]: شيلها الأول برضه.

ومش هتقدر تمسح الفرع طول ما هو مفتوح:

~~~text git branch -d feature/menu
error: cannot delete branch 'feature/menu' used by worktree at '~/lab/gitteam/shop-menu'
~~~

الفولدر الأول، وبعدين الفرع.

---

## ٦. إعداد لفولدر واحد

الإعدادات مشتركة. لو عايز إيميل مختلف في فولدر واحد:

~~~bash
git config extensions.worktreeConfig true
git -C ../shop-cart config --worktree user.email work@example.com
~~~

---

## الخلاصة

- [[git worktree add --no-track -b NEW ../dir origin/main]].
- نفس الـ lock: وصلة. مختلف: [[npm ci]].
- [[.env]] انسخه وغيّر الـ PORT.
- الوصلة تتشال بـ [[cmd /c rmdir]] أو [[rm]] من غير أي خيار متداخل، **قبل** [[git worktree remove]].
- الـ stash مشترك: سمّيه.`,
          deep: {
            why: R`التبديل بين فرعين في مشروع Node غالي: stash، و switch، و [[npm ci]]، وإعادة تشغيل السيرفر، وكاش الـ build بيتلخبط. فولدرين يعني سيرفرين شغالين وتقارنهم جنب بعض، وأداة AI تشتغل في واحد وانت في التاني.`,
            how: R`كل worktree ليه فولدر صغير في [[.git/worktrees/NAME/]] فيه [[HEAD]] و [[index]] وملف [[gitdir]] فيه عنوانه. وملف [[.git]] عنده فيه العنوان العكسي. عنوانين بيشاوروا على بعض، فأي نقل بالإيد بيكسر واحد منهم، و [[repair]] بيكتبه من جديد. والـ junction (أو symlink) سطر في نظام الملفات بيقول «الفولدر ده هناك»، فالبرامج اللي بتمشي جوه الفولدرات بتوصل للأصل من غير ما تحس.`,
            when: R`مراجعة PR وانت في نص شغل، و hotfix، ومقارنة نسختين شغالين، و build طويل. مش مناسب لو كل فرع فيه مكتبات مختلفة تمامًا: ساعتها كل فولدر هيحتاج [[npm ci]]، وده عادي بس خد المساحة في حسابك.`,
            mistakes: R`تمسح الفولدر بـ [[rm -rf]] ولسه فيه وصلة. وتنسى [[--no-track]]. وتشغّل [[npm install]] على الوصلة. وتنسخ [[.env]] من غير ما تغيّر الـ PORT. وتعمل [[git stash pop]] في فولدر وتاخد شغل التاني.`,
          },
          ref: [
            { t: "git docs: git-worktree", url: "https://git-scm.com/docs/git-worktree" },
            { t: "Microsoft Learn: New-Item (Junction)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/new-item" },
            { t: "Microsoft Learn: rmdir", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/rmdir" },
            { t: "git docs: gitignore (trailing slash)", url: "https://git-scm.com/docs/gitignore" },
          ],
          pre: ["git/git worktree", { to: "git/git branch -vv و --sort و -m", why: R`الـ upstream والـ tracking` }, "git/.gitignore"],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) فولدر للفرجة على [[v1.0.0]]. (٢) فولدر لفرع جديد من آخر main مش مربوط. (٣) انقل [[../a]] لـ [[../b]]. (٤) امنع [[../usb]] من التنضيف. (٥) صلّح فولدر اتنقل بالإيد لـ [[../b]]. (٦) شيل وصلة [[node_modules]] على نظامك.`, done: R`الستة من غير ما تبص، خصوصًا السادس.`, sol: R`~~~bash
git worktree add --detach ../shop-v1 v1.0.0                     # ١
git worktree add --no-track -b feat/x ../shop-x origin/main     # ٢
git worktree move ../a ../b                                     # ٣
git worktree lock --reason "usb" ../usb                         # ٤
git worktree repair ../b                                        # ٥
rm node_modules                  # ٦ لينكس والماك
cmd /c rmdir node_modules        # ٦ ويندوز (من Git Bash: cmd //c)
~~~

الاتنين في السادس من غير [[-r]] ومن غير [[/s]]. لو الأمر رفض وقال إنه فولدر أو إنه مش فاضي، يبقى ده [[node_modules]] حقيقي ومفيش وصلة.` },
            { lvl: 'تطبيق', t: R`حالة: زميلك غيّر اسم فولدر worktree من File Explorer، ودلوقتي [[git worktree list]] بيقول [[prunable]] وهو خايف شغله يروح. اعمل المشكلة وصلّحها، وقول كان هيحصل إيه لو شغّل [[git worktree prune]].`, done: R`[[git worktree list]] فيه العنوان الجديد من غير [[prunable]]، والتعديلات في الفولدر مكانها.`, sol: R`~~~bash
git worktree add -q --no-track -b feature/menu2 ../menu-two origin/main
mv ../menu-two ../menu-three          # الغلطة
git worktree list                     # prunable
git worktree prune --dry-run --verbose
git worktree repair ../menu-three
git worktree list
~~~

~~~text git worktree prune --dry-run --verbose
Removing worktrees/shop-menu2: gitdir file points to non-existent location
~~~

~~~text git worktree repair ../menu-three
repair: gitdir incorrect: ~/lab/gitteam/shop/.git/worktrees/shop-menu2/gitdir
~~~

(git فاكر الفولدر باسمه الأول [[shop-menu2]]، وده مجرد اسم داخلي.)

لو كان عمل [[prune]]: الملفات كانت هتفضل على الديسك، والـ commits في الفرع زي ما هي، بس الفولدر يبقى مش ريبو، واللي كان متجهّز بـ [[git add]] يتنسي. [[repair]] دايمًا قبل [[prune]].` },
            { lvl: 'تطبيق', t: R`افتح فرع في مشروع Node جنب الأصل، ووصّل [[node_modules]]، وشغّل الاتنين مع بعض على بورتين، وبعدين شيل الفولدر بالترتيب الآمن. سجّل [[ls node_modules]] في الأصل قبل وبعد.`, done: R`القايمتين زي بعض، و [[git worktree list]] فيه الأصل بس، والفرع لسه موجود.`, sol: R`ويندوز (PowerShell):

~~~powershell
(Get-ChildItem node_modules).Count                       # قبل
git worktree add --no-track -b feature/menu ../shop-menu origin/main
Set-Location ../shop-menu
New-Item -ItemType Junction -Path node_modules -Target (Resolve-Path ../shop/node_modules)
(Get-Content ../shop/.env) -replace '^PORT=.*', 'PORT=3001' | Set-Content .env
node src/app.js
cmd /c rmdir node_modules                                # الوصلة الأول
Set-Location ../shop
git worktree remove ../shop-menu
(Get-ChildItem node_modules).Count                       # بعد: نفس الرقم
~~~

لينكس والماك:

~~~bash
ls node_modules | wc -l
git worktree add --no-track -b feature/menu ../shop-menu origin/main
cd ../shop-menu
ln -s ../shop/node_modules node_modules
sed 's/^PORT=.*/PORT=3001/' ../shop/.env > .env
node src/app.js
rm node_modules
cd ../shop && git worktree remove ../shop-menu
ls node_modules | wc -l
~~~

لو [[remove]] رفض على لينكس والوصلة لسه موجودة، ده من [[?? node_modules]]. مش محتاج [[--force]]: شيل الوصلة.

[[.env]] متجاهَل، فـ [[remove]] بيمسحه مع الفولدر من غير ما يسأل. لو كتبت فيه حاجة مهمة انسخها الأول.` },
            { lvl: 'تطبيق', t: R`حالة: انت في نص فيتشر، وطلبوا منك تراجع PR رقم ٧ **وتشغّله**. اعملها من غير stash ومن غير ما تلمس فولدرك، ونضّف كل حاجة بعدها.`, done: R`راجعت وشغّلت، و [[git status -s]] عندك زي ما كان بالظبط، ومفيش فرع ولا فولدر زيادة.`, sol: R`~~~bash
git fetch origin pull/7/head
git worktree add --detach ../review-7 FETCH_HEAD
cd ../review-7
npm ci                     # مكتبات حقيقية: الـ PR ممكن يكون غيّرها
npm test
cd ../shop && git worktree remove ../review-7
~~~

- **[[--detach]] مع [[FETCH_HEAD]]:** مش محتاج فرع أصلًا، فمفيش حاجة تتنضّف بعدين.
- **[[npm ci]] مش وصلة هنا، عن قصد:** لو الـ PR بيضيف مكتبة، الوصلة هتخليه يقع عندك وهو سليم.
- **PR من حد غريب؟** اقرا [[package.json]] الأول: سكربتات [[postinstall]] بتشتغل على جهازك. [[npm ci --ignore-scripts]] أأمن.
- [[node_modules]] متجاهَل فمش بيمنع [[remove]]. وبيتمسح مع الفولدر، وده هنا آمن لأنها مكتباته هو، مش وصلة.` },
            { lvl: 'تحدي', t: R`اكتب [[compare.sh]]: [[sh compare.sh v1.0.0 main ls src]] يشغّل نفس الأمر على النسختين من غير ما يلمس فولدرك، ويطبع الفرق بين الناتجين، وينضّف وراه حتى لو الأمر فشل.`, done: R`شغال على commitين مختلفين وعلى نفس الـ commit، و [[git worktree list]] بعده فيه فولدرك بس.`, sol: R`~~~bash compare.sh
#!/bin/sh
# sh compare.sh REF1 REF2 COMMAND...: نفس الأمر على نسختين، وفرق الناتج
set -eu
[ $# -ge 3 ] || { echo "الاستخدام: sh compare.sh REF1 REF2 COMMAND..." >&2; exit 2; }
one=$1 two=$2; shift 2
box=$(cd "$(git rev-parse --git-common-dir)" && pwd)/compare      # جوه .git: مش بيظهر في status
mkdir -p "$box"
drop() { for side in one two; do git worktree remove --force "$box/$side" 2> /dev/null || :; done; }
trap drop EXIT
drop                                                              # لو المرة اللي فاتت اتقطعت في النص
git worktree add -q --detach "$box/one" "$one"
git worktree add -q --detach "$box/two" "$two"
for side in one two; do
  (cd "$box/$side" && "$@") > "$box/$side.txt" 2>&1 || echo "رقم الخروج $?" >> "$box/$side.txt"
done
if diff "$box/one.txt" "$box/two.txt"; then echo "مفيش فرق بين $one و $two"; fi
~~~

~~~text sh compare.sh v1.0.0 main ls src
1d0
< cart.js
2a2,4
> phone.js
> price.js
> search.js
~~~

~~~text sh compare.sh before main grep TAX src/price.js   (before: tag قبل آخر تعديل)
1c1
< const TAX = 0.14
---
> const TAX = 0.15
~~~

- **[[trap drop EXIT]]:** بيشتغل في آخر السكربت، نجح أو فشل.
- **[[drop]] في الأول كمان:** لو المرة اللي فاتت اتقطعت في النص، الفولدرات القديمة كانت هتوقّف الجديد.
- **الفولدرات جوه [[.git/compare]]:** مش بتبان في [[git status]]، ومش محتاجة اسم مؤقت.
- **[[git worktree remove --force]] مش [[rm -rf]]:** git بيمسح الفولدر اللي **هو** عمله بس. سكربت فيه [[rm -rf "$x"]] والمتغير فاضي كارثة.
- **[[|| echo]] بعد الأمر:** من غيرها [[set -e]] هيوقف السكربت لو الأمر فشل في نسخة، وساعات ده اللي عايز تقارنه:

~~~text sh compare.sh v1.0.0 main cat src/price.js
1,2c1,7
< cat: src/price.js: No such file or directory
< رقم الخروج 1
---
> const TAX = 0.15
> 
> export function total(items) {
>     let sum = 0
>     for (const i of items) sum += i.price * i.qty
>     return Math.round(sum * (1 + TAX) * 100) / 100
> }
~~~` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`mkdir lab && cd lab && git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo 1 > a; printf 'node_modules/\n' > .gitignore; git add .; git commit -qm one; mkdir node_modules; echo lib > node_modules/lib.js
echo dirty >> a; git worktree add -q -b f ../f; echo "main: $(git status -s)"
echo "new: $(ls ../f | tr '\n' ' ')"
git worktree add -q ../g f 2> /dev/null; echo "twice=$?"
git stash push -q -m mine; git -C ../f stash list | sed 's/^[^ ]* //'
git worktree lock ../f; git worktree remove ../f 2> /dev/null; echo "locked=$?"; git worktree unlock ../f
mv ../f ../h; git worktree repair ../h > /dev/null 2>&1; echo "repaired: $(git -C ../h branch --show-current)"
case $(uname -s) in Linux|Darwin) ln -s ../r/node_modules ../h/node_modules; git -C ../h status -s; rm ../h/node_modules;; esac
git worktree remove ../h; echo "left: $(git worktree list | wc -l | tr -d ' ') lib: $(cat node_modules/lib.js) branch: $(git branch --list f | tr -d ' ')"`, expect: [R`main:  M a`, R`new: a`, R`twice=128`, R`On main: mine`, R`locked=128`, R`repaired: f`, R`left: 1 lib: lib branch: f`] },
          ],
        },
      ],
    },
]);
