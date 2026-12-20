// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "توصل للأمر بنفسك في git",
      l: 2,
      time: R`حوالي ساعة`,
      goal: [
        R`تلاقي أمر git اللي بيعمل حاجة معينة من غير ما تفتح جوجل.`,
        R`تقرا سطر الاستخدام من الترمنال نفسه.`,
        R`تجرّب أي أمر خطير في git **من غير ما ينفّذ**.`,
        R`تقرا رسالة git وتعرف إنها بتقترح عليك الأمر اللي محتاجه.`,
      ],
      use: {
        prog: R`git نفسه مثال كويس على CLI كبير: ١٨٠ أمر مقسومين لطبقتين، وكل أمر فيه توثيق جواه. الدورة اللي هتتعلمها هنا هي نفسها مع [[docker]] و [[kubectl]] و [[npm]].`,
        net: R`على سيرفر من غير متصفح، [[git <أمر> -h]] هو المرجع الوحيد اللي معاك.`,
        cs: R`تقسيم git لـ porcelain و plumbing هو فصل بين **واجهة للبني آدم** و**واجهة للبرامج**. وده قرار تصميم بتلاقيه في كل نظام ناضج.`,
        work: R`أغلب أوامر git اللي بتخاف منها ليها وضع معاينة. تعرفه مرة، وتبطّل تخاف.`,
      },
      lab: R`mkdir -p ~/lab/gitlab && cd ~/lab/gitlab && git init -b main`,
      pre: ["git/git status", "git/git add / commit", { to: "git/git clean", why: R`أغلب أمثلة المعاينة عليه` }],
      projects: [
        { lvl: 'صغير', t: R`ورقة الأوامر بتاعتك`, what: R`خد العشر أوامر اللي بتستخدمهم فعلًا، واعمل [[usage-book.sh]] بيطلّع ملف markdown فيه لكل أمر: وصفه في سطر، وكل أشكال استخدامه من [[-h]]، ورقم نسختك فوق. وزوّد بإيدك تحت كل أمر المثال اللي بتكتبه. من درسين «git help -a» و «git <أمر> -h».`, done: R`[[usage-book.sh switch stash tag > git.md]] بيطلّع الملف، واسم أمر غلط بيتقال على stderr ومبيوقفش الباقي، والسكربت شغال على git قديم كمان.`, ext: R`شغّله بعد كل تحديث لـ git و [[git diff]] الملف: كده تعرف إيه الجديد في الأوامر اللي انت بتستخدمها.`, sol: R`## الكود

~~~bash usage-book.sh
#!/usr/bin/env bash
# usage-book.sh CMD...: one markdown page with the usage lines of each git command
set -euo pipefail
echo "# My git commands ($(git version | awk '{ print $3 }'))"
for c in "$@"; do
  text=$(git "$c" -h 2>&1 || true)                        # older versions exit with 129
  case $text in usage:*) ;; *) echo "skip: $c" >&2; continue ;; esac
  printf '\n## git %s\n\n' "$c"
  git help -a | awk -v c="$c" '$1 == c { $1 = ""; print substr($0, 2); exit }'
  printf '\n$__bt$__bt$__bttext\n'
  awk 'NF == 0 { exit } { print }' <<<"$text"             # the forms, up to the first empty line
  printf '$__bt$__bt$__bt\n'
done
~~~

## شغّله

~~~bash
bash usage-book.sh switch stash nosuch tag > git.md
~~~

~~~text على الشاشة
skip: nosuch
~~~

~~~text أول git.md
# My git commands (2.56.1.windows.2)

## git switch

Switch branches

$__bt$__bt$__bttext
usage: git switch [<options>] [<branch>]
$__bt$__bt$__bt

## git stash

Stash the changes in a dirty working directory away
...
~~~

## الشرح

- **[[git "$c" -h 2>&1 || true]]:** النسخ الأقدم بترجّع ١٢٩ مع [[-h]]، و [[set -e]] كان هيوقف السكربت عند أول أمر.
- **[[case $text in usage:*)]]:** ده الفحص الحقيقي إن الأمر موجود: ناتجه بيبدأ بـ [[usage:]]. أمر مش موجود بيبدأ بـ [[git: 'nosuch' is not…]].
- **[[awk 'NF == 0 { exit }']]:** بيطبع لحد أول سطر فاضي، وده آخر أشكال الأمر وقبل قايمة الخيارات.
- **[[skip]] على stderr:** فمتدخلش في الملف مع [[>]].

## الشكل النهائي

الملف ده تحطه في ريبو الـ dotfiles بتاعك. الجزء المولّد بيتجدّد، والأمثلة اللي كتبتها بإيدك حطها في ملف تاني جنبه عشان إعادة التشغيل متمسحهاش.` },
        { lvl: 'صغير', t: R`معاينة على بُعد حرف`, what: R`تلات aliases: [[cleanp]] و [[pushp]] و [[mergep]]، كل واحد هو النسخة الآمنة من أمر بتخاف منه. التالت لازم ياخد اسم الفرع ويقول «هيحصل conflict ولا لأ» من غير ما يلمس ملفاتك. من درس «المعاينة في git».`, done: R`التلاتة شغالين من أي ريبو، و [[git mergep <فرع>]] بيقول [[clean]] أو أسامي الملفات، و [[git status]] قبل وبعد واحد.`, ext: R`زوّد [[undo]]: بيوريك [[git reflog]] آخر ٥ خطوات، من غير ما يرجّع حاجة.`, sol: R`## الأوامر

~~~bash
git config --global alias.cleanp 'clean -nd'
git config --global alias.pushp 'push --dry-run'
git config --global alias.mergep '!f() { git merge-tree --write-tree --name-only --no-messages HEAD "$1" >/tmp/mergep.txt && echo clean || { echo "conflict in:"; tail -n +2 /tmp/mergep.txt; }; }; f'
~~~

~~~text
$ git mergep good
clean
$ git mergep bad
conflict in:
app.js
~~~

## الشرح

- **أول اتنين:** اللي بعد [[git cleanp]] بيتزاد في الآخر، فـ [[git cleanp -x]] شغالة وبتبقى [[clean -nd -x]].
- **[[!]] في الأول:** معناها «ده أمر shell مش أمر git». محتاجينها لأن عندنا أمرين وشرط.
- **[[f() { … }; f]]:** الحيلة المشهورة عشان [[$1]] يشتغل. git بيزوّد الـ arguments في آخر السطر، فبتروح للدالة.
- **[[merge-tree --write-tree]]:** بيعمل الدمج في الذاكرة. ٠ نضيف، و ١ فيه conflict، وأول سطر هاش، فـ [[tail -n +2]] بيسيبه. محتاج git 2.38.
- **مينفعش تسمّي alias [[clean]]:** أوامر git الأصلية ليها الأولوية، والـ alias هيتجاهَل.

## شوفهم

~~~bash
git config --global --get-regexp '^alias\.'
git config --global --unset alias.mergep      # لو عايز تشيل واحد
~~~` },
        { lvl: 'متوسط', t: R`جرّب الخطير بأمان`, what: R`سكربت [[scary.sh]] بيعمل ريبو مؤقت، وينفّذ فيه الأوامر اللي بتخاف منها بجد، ويثبت بعد كل واحد: إيه اللي راح للأبد، وإيه اللي رجع وإزاي. [[clean -fd]]، و [[reset --hard]] (مع commit، ومع تعديل معمولوش add، ومع تعديل اتعمله add)، و [[branch -D]]. وفي الآخر يمسح الريبو المؤقت.`, done: R`بيطبع خمس أقسام، وفيهم حاجتين بس راحوا للأبد، والباقي رجع، ومفيش حاجة اتغيّرت بره الفولدر المؤقت.`, ext: R`زوّد [[rebase]] وارجع منه بـ [[ORIG_HEAD]]، و [[stash drop]] وارجع منه بـ [[git fsck]].`, sol: R`## الكود

~~~bash scary.sh
#!/usr/bin/env bash
# scary.sh: try the scary commands in a throwaway repo: preview, run, and what can be brought back
set -euo pipefail
lab=$(mktemp -d); trap 'rm -rf -- "$lab"' EXIT
cd "$lab"; git init -q -b main .; git config user.name Ali; git config user.email ali@example.com; git config core.autocrlf false
echo one > app.txt; echo '*.log' > .gitignore; git add .; git commit -qm "one"
echo two > app.txt; git commit -qam "two"; keep=$(git rev-parse HEAD)
step() { printf '\n== %s\n' "$1"; }

step "git clean -fd: new files"
echo idea > notes.txt; echo x > a.log
git clean -nd; git clean -fdq
[ -e notes.txt ] && echo "notes.txt: here" || echo "notes.txt: gone, git never had it"
[ -e a.log ] && echo "a.log: here (ignored)"

step "git reset --hard HEAD~1: a commit"
git reset -q --hard HEAD~1; echo "app.txt: $(cat app.txt)"
git reset -q --hard "$keep"; echo "after git reset --hard <the old hash>: $(cat app.txt)"

step "git reset --hard: an edit you never added"
echo three > app.txt; git reset -q --hard
echo "app.txt: $(cat app.txt), and 'three' is gone"

step "git reset --hard: an edit you did add"
echo four > app.txt; git add app.txt; git reset -q --hard
for h in $(git fsck --lost-found --no-progress | awk '/dangling blob/ { print $3 }'); do echo "found in .git: $(git cat-file -p "$h")"; done

step "git branch -D: a branch that was never merged"
git switch -qc idea; git commit -q --allow-empty -m "idea"; git switch -q main
git branch -D idea
git branch idea "$(git reflog --format='%h %gs' | awk '/commit: idea/ { print $1; exit }')"; git log -1 --format='back: %s' idea
~~~

## الناتج

~~~text
== git clean -fd: new files
Would remove notes.txt
notes.txt: gone, git never had it
a.log: here (ignored)

== git reset --hard HEAD~1: a commit
app.txt: one
after git reset --hard <the old hash>: two

== git reset --hard: an edit you never added
app.txt: two, and 'three' is gone

== git reset --hard: an edit you did add
found in .git: four

== git branch -D: a branch that was never merged
Deleted branch idea (was 7f7c336).
back: idea
~~~

## اللي اتعلمته

| اللي حصل | رجع؟ | ليه |
|---|---|---|
| ملف جديد و [[clean -fd]] | **لأ** | git عمره ما شافه |
| commit و [[reset --hard]] | أيوه | الـ commit لسه موجود، والفرع بس اتحرّك |
| تعديل من غير add و [[reset --hard]] | **لأ** | git عمره ما شافه |
| تعديل بعد add و [[reset --hard]] | أيوه، من [[git fsck]] | [[git add]] بيخزّن المحتوى في [[.git]] |
| فرع و [[branch -D]] | أيوه، من الـ reflog | الفرع مجرد اسم |

**القاعدة كلها في سطر:** اللي git شافه بيرجع، واللي مشافهوش لأ. فـ [[git add]] (حتى من غير commit) هي أرخص نسخة احتياطية قبل أي أمر خطير.

## الشرح

- **[[mktemp -d]] و [[trap … EXIT]]:** فولدر جديد كل مرة، وبيتمسح حتى لو السكربت وقع في النص.
- **[[git config user.name]] من غير [[--global]]:** جوه الريبو المؤقت بس، فإعداداتك متتلمسش.
- **[[git fsck --lost-found]]:** بيدوّر على حاجات في [[.git]] مفيش حاجة بتشاور عليها. اللي رجع محتوى من غير اسم ملف، فانت اللي بتعرفه.` },
        { lvl: 'متوسط', t: R`[[git find]]: جوجل جوه git`, what: R`أمر git بتاعك: [[git find worktree]] بيدوّر في تلات أماكن مرة واحدة: الأوامر، والأدلة، ومفاتيح الإعدادات ([[git help -c]] فيها أكتر من ألف). وأكتر من كلمة معناها «السطر اللي فيه كلهم». من درس «git help -a».`, done: R`[[git find rebase auto]] بيطلّع تلات إعدادات، و [[git find zzz]] بيقول مفيش ورقم خروجه ١، والأمر ظاهر في [[git help -a]].`, ext: R`زوّد [[-v]]: لكل إعداد، اطبع الفقرة بتاعته من صفحة [[git-config]].`, sol: R`## الكود

~~~bash git-find
#!/usr/bin/env bash
# git find WORD...: search the commands, the guides and the config keys of this git
set -euo pipefail
[ $# -gt 0 ] || { echo "usage: git find WORD..." >&2; exit 2; }
found=0
show() { # show TITLE TEXT: print the lines that have every word
  local title=$1 text=$2 w; shift 2
  for w in "$@"; do text=$(grep -iF -- "$w" <<<"$text" || true); done
  [ -n "$text" ] || return 0
  printf '%s\n%s\n\n' "$title" "$text"; found=1
}
show "commands:" "$(git help -a | grep -E '^   [a-z]')" "$@"
show "guides:" "$(git help -g | grep -E '^   [a-z]')" "$@"
show "config:" "$(git help -c | grep -E '^[a-z].*\.' | sed 's/^/   /')" "$@"
[ "$found" = 1 ] || { echo "nothing for: $*" >&2; exit 1; }
~~~

حطه في فولدر في الـ PATH باسم [[git-find]] من غير امتداد، و [[chmod +x]].

## الناتج

~~~text git find worktree
commands:
   worktree                Manage multiple working trees

config:
   advice.worktreeAddOrphan
   color.branch.worktree
   core.worktree
   gc.worktreePruneExpire
   maintenance.worktree-prune.auto
   worktree.guessRemote
   worktree.useRelativePaths
~~~

~~~text git find rebase auto
config:
   branch.autoSetupRebase
   rebase.autoSquash
   rebase.autoStash
~~~

## الشرح

- **فلترة ورا فلترة:** كل كلمة [[grep]] على ناتج اللي قبلها، فبيفضل السطر اللي فيه الكل، بأي ترتيب.
- **[[grep -iF]]:** من غير regex، فالنقطة في [[pull.rebase]] نقطة.
- **[[|| true]] بعد [[grep]]:** لو مفيش نتيجة [[grep]] بيرجّع ١، و [[set -e]] كان هيوقف السكربت قبل ما يدوّر في المكان التاني.
- **[[git help -c]]:** كل مفاتيح الإعدادات اللي نسختك بتعرفها. مكان كنز: أغلب الناس بتعرف ١٥ من أكتر من ألف.
- **رقم خروج ١ لو مفيش**، زي [[grep]] بالظبط، و ٢ لو كتبته من غير كلام.` },
        { lvl: 'كبير', t: R`[[git preview]]: شوف قبل ما تندم`, what: R`أمر واحد بيعاين الأوامر الخطيرة، ومنهم اللي git نفسه مالوش معاينة ليهم: [[clean]] و [[push]] و [[merge]] و [[reset --hard]] و [[rebase]] و [[restore]]. (١) ممنوع يغيّر ملف أو فرع أو الـ remote. (٢) [[merge]] يقول نضيف ولا conflict وفي أنهي ملفات. (٣) [[reset --hard]] يفصل بين اللي هيرجع بالـ reflog واللي هيروح للأبد. (٤) [[rebase]] يقول هيقف عند أنهي commit. (٥) [[push --force]] يقول الـ remote هيخسر إيه.`, done: R`بتاخد بصمة للريبو (الملفات وكل الـ refs) قبل وبعد كل معاينة، والبصمتين واحد. و rebase فيه conflict بيطبع الـ commit والملف ورقم خروجه ١.`, ext: R`زوّد [[stash pop]] بنفس فكرة [[merge-tree]]، و [[-q]] اللي مبيطبعش حاجة ويرجّع رقم الخروج بس عشان الـ hooks.`, sol: R`## شكله وهو شغّال

~~~text
$ git preview merge bad
commits:
  9461595 bad: a
CONFLICT in:
  app.js

$ git preview reset --hard HEAD~1
commits that leave the branch (git reflog keeps them):
  b8cb164 two
LOST for good, never committed:
   M app.js
untracked files stay: 1

$ git preview rebase main
stops at: 9461595 bad: a
CONFLICT in:
  app.js

$ git preview push --force
+	refs/heads/main:refs/heads/main	cd60a41...674a176 (forced update)
the remote would LOSE commits you have never seen (git fetch, then look)
~~~

## الكود

~~~bash git-preview
#!/usr/bin/env bash
# git preview COMMAND [ARGS]: what would this command do? it never changes your files, your branch or the remote
set -euo pipefail
die() { echo "preview: $1" >&2; exit 2; }
files() { git status --porcelain --untracked-files=no; }
list() { sed 's/^/  /'; }

p_clean() { git clean -n "$@"; }                           # -n wins even if you pass -f

p_push() {
  local out rc=0 sum from to
  out=$(git push --dry-run --porcelain "$@" 2>&1) || rc=$?
  printf '%s\n' "$out"
  while IFS=$'\t' read -r _ _ sum; do
    sum=$__{sum%% *}; from=$__{sum%%.*}; to=$__{sum##*.}
    case $sum in
      *...*) if git cat-file -e "$from^{commit}" 2>/dev/null; then echo "the remote would LOSE:"; git log --oneline "$to..$from" | list
             else echo "the remote would LOSE commits you have never seen (git fetch, then look)"; fi ;;
      *..*) echo "commits:"; git log --oneline "$from..$to" | list ;;
    esac
  done < <(grep -E '^[ +]'$'\t' <<<"$out" || true)
  return "$rc"
}

p_merge() {
  local ref=$__{1:?usage: git preview merge BRANCH} out rc=0
  git rev-parse --verify --quiet "$ref^{commit}" >/dev/null || die "no such commit: $ref"
  if git merge-base --is-ancestor "$ref" HEAD; then echo "already up to date"; return; fi
  git merge-base --is-ancestor HEAD "$ref" && echo "fast-forward: no merge commit"
  echo "commits:"; git log --oneline "HEAD..$ref" | list
  out=$(git merge-tree --write-tree --name-only --no-messages HEAD "$ref") || rc=$?
  case $rc in
    0) echo "files:"; git diff --stat HEAD "$out" | list ;;
    1) echo "CONFLICT in:"; tail -n +2 <<<"$out" | list; return 1 ;;
    *) die "merge-tree failed ($rc)" ;;
  esac
}

p_reset() {
  local hard=0 ref=HEAD a
  for a in "$@"; do case $a in --hard) hard=1 ;; -*) die "only reset --hard [COMMIT]" ;; *) ref=$a ;; esac; done
  [ "$hard" = 1 ] || die "only reset --hard needs a preview"
  git rev-parse --verify --quiet "$ref^{commit}" >/dev/null || die "no such commit: $ref"
  local gone; gone=$(git log --oneline "$ref..HEAD")
  [ -z "$gone" ] || { echo "commits that leave the branch (git reflog keeps them):"; list <<<"$gone"; }
  gone=$(files)
  [ -z "$gone" ] || { echo "LOST for good, never committed:"; list <<<"$gone"; }
  echo "untracked files stay: $(git ls-files --others --exclude-standard | wc -l | tr -d ' ')"
}

p_rebase() {
  local base=$__{1:?usage: git preview rebase BASE} tmp rc=0
  git rev-parse --verify --quiet "$base^{commit}" >/dev/null || die "no such commit: $base"
  tmp=$(mktemp -d); git worktree add -q --detach "$tmp/w" HEAD       # the real rebase, in another folder
  git -C "$tmp/w" rebase -q "$base" >/dev/null 2>&1 || rc=$?
  if [ "$rc" = 0 ]; then
    echo "clean. the branch would be:"; git -C "$tmp/w" log --oneline "$base..HEAD" | list
  else
    echo "stops at: $(git -C "$tmp/w" log -1 --format='%h %s' REBASE_HEAD)"
    echo "CONFLICT in:"; git -C "$tmp/w" diff --name-only --diff-filter=U | list
  fi
  git worktree remove --force "$tmp/w"; rmdir "$tmp"
  return "$rc"
}

p_restore() { echo "LOST for good:"; git diff --stat -- "$@" | list; }

cmd=$__{1:-}; [ $# -eq 0 ] || shift
case $cmd in
  clean | push | merge | reset | rebase | restore) "p_$cmd" "$@" ;;
  "") die "usage: git preview clean|push|merge|reset|rebase|restore [ARGS]" ;;
  *) die "no preview for '$cmd'" ;;
esac
~~~

## كل أمر بيتعاين إزاي

| الأمر | الطريقة |
|---|---|
| [[clean]] | [[git clean -n]]. حتى لو كتبت [[-f]]، الـ [[-n]] بتكسب |
| [[push]] | [[--dry-run --porcelain]]، وبعدها [[git log]] على النطاق اللي هيترفع |
| [[merge]] | [[git merge-tree --write-tree]]: دمج حقيقي، بس النتيجة tree في [[.git]] مش ملفات عندك |
| [[reset --hard]] | حساب: [[ref..HEAD]] اللي هيخرج من الفرع، و [[git status]] اللي مالوش نسخة |
| [[rebase]] | **rebase بجد**، في worktree مؤقت بـ [[--detach]]، وبعدين يتمسح |
| [[restore]] | [[git diff --stat]]: الفرق ده هو اللي هيروح |

## أهم قرارين

- **الـ rebase مالوش محاكاة.** مفيش أمر بيقول «هيقف فين». فبدل ما نخمّن، بنعمله بجد في فولدر تاني. [[--detach]] معناها إن الفرع الأصلي مش هيتحرّك.
- **[[...]] بتلات نقط في ناتج الـ push** معناها forced. لو الـ commit القديم عندك، بنعرض اللي هيتمسح بالاسم. لو مش عندك، دي **أخطر حالة**: هتمسح شغل عمرك ما شفته، فالرسالة بتقول كده.

## اختبار «مبيغيّرش حاجة»

~~~bash
state() {
  { git status --porcelain --ignored; git rev-parse HEAD; git for-each-ref; git worktree list
    find . -path ./.git -prune -o -type f -print0 | sort -z | xargs -0 cksum; } | cksum
}
before=$(state); git preview rebase main; [ "$before" = "$(state)" ] && echo SAME
~~~

اتجرّب على الأوامر الستة، على ويندوز وUbuntu، وطلع [[SAME]] في كلهم.

## الباگ اللي وقعنا فيه

أول نسخة مع [[push --force]] كانت بتقع: [[fatal: ambiguous argument]]. السبب إن الـ commit اللي على الـ remote مش موجود عندنا أصلًا، فـ [[git log]] معرفش يقراه. الحل [[git cat-file -e]]: اسأل «عندي الـ commit ده؟» قبل ما تستخدمه.` },
        { lvl: 'فكرة', t: R`[[git next]]: أنا فين، وأعمل إيه؟`, what: R`أمر بيبص على حالة الريبو ويقولك **الخطوة الجاية بس**: في نص merge؟ فيه ملفات متعدّلة؟ قدام ولا ورا؟ مالكش upstream؟ واقف على commit مش على فرع؟ [[git status]] بيقول كل حاجة، وده بيقول حاجة واحدة.`, done: R`عشر حالات على الأقل، كل واحدة ليها سطر فيه الحالة والأمر، وبيقرا [[--porcelain=v2]] مش النص العادي.`, ext: R`حطه في الـ prompt، أو ترجم الرسايل للمصري.`, sol: R`## نسخة كاملة كبداية

~~~bash git-next
#!/usr/bin/env bash
# git next: where am I, and which command comes next?
set -euo pipefail
g() { git rev-parse --git-path "$1"; }
top=$(git rev-parse --show-toplevel); cd "$top"
say() { printf '%-34s %s\n' "$1" "$2"; }
bad=$(git diff --name-only --diff-filter=U | wc -l | tr -d ' ')
if [ -d "$(g rebase-merge)" ] || [ -d "$(g rebase-apply)" ]; then op=rebase
elif [ -f "$(g MERGE_HEAD)" ]; then op=merge
elif [ -f "$(g CHERRY_PICK_HEAD)" ]; then op=cherry-pick
elif [ -f "$(g REVERT_HEAD)" ]; then op=revert
else op=; fi
if [ -n "$op" ]; then
  if [ "$bad" -gt 0 ]; then say "$op: $bad file(s) in conflict" "fix them, then: git add <file>"
  else say "$op: no conflicts left" "git $op --continue"; fi
  say "or go back" "git $op --abort"; exit
fi
[ ! -f "$(g BISECT_LOG)" ] || { say "bisecting" "git bisect good | bad, or: git bisect reset"; exit; }
branch=; ahead=0 behind=0 up= staged=0 changed=0 new=0
while IFS= read -r l; do
  case $l in
    '# branch.head '*) branch=$__{l#\# branch.head } ;;
    '# branch.upstream '*) up=$__{l#\# branch.upstream } ;;
    '# branch.ab '*) read -r _ _ ahead behind <<<"$l"; ahead=$__{ahead#+} behind=$__{behind#-} ;;
    [12]' '*) [ "$__{l:2:1}" = . ] || staged=$((staged + 1)); [ "$__{l:3:1}" = . ] || changed=$((changed + 1)) ;;
    '? '*) new=$((new + 1)) ;;
  esac
done < <(git status --porcelain=v2 --branch)
[ "$branch" != '(detached)' ] || say "not on a branch" "git switch -c <name>   (keep your commits)"
[ "$changed" = 0 ] || say "$changed changed, not staged" "git diff, then: git add -p"
[ "$new" = 0 ] || say "$new new file(s)" "git add <file>, or add it to .gitignore"
[ "$staged" = 0 ] || say "$staged staged" "git diff --cached, then: git commit"
[ "$staged$changed$new" = 000 ] || exit 0
if [ "$branch" = '(detached)' ]; then exit 0
elif [ -z "$up" ]; then say "$branch has no upstream" "git push -u origin $branch"
elif [ "$ahead" -gt 0 ] && [ "$behind" -gt 0 ]; then say "ahead $ahead, behind $behind" "git pull --rebase"
elif [ "$behind" -gt 0 ]; then say "behind $behind" "git pull --ff-only"
elif [ "$ahead" -gt 0 ]; then say "ahead $ahead" "git push"
else say "clean, same as $up" "git switch -c <new-work>"; fi
~~~

## بيقول إيه

~~~text
feat has no upstream               git push -u origin feat
1 changed, not staged              git diff, then: git add -p
2 staged                           git diff --cached, then: git commit
ahead 1                            git push
behind 1                           git pull --ff-only
ahead 1, behind 1                  git pull --rebase
merge: 1 file(s) in conflict       fix them, then: git add <file>
merge: no conflicts left           git merge --continue
not on a branch                    git switch -c <name>   (keep your commits)
bisecting                          git bisect good | bad, or: git bisect reset
clean, same as origin/main         git switch -c <new-work>
~~~

## الشرح

- **العمليات الناقصة الأول:** لو انت في نص merge أو rebase، دي أهم حاجة. git بيسجّلها في ملفات جوه [[.git]]: [[MERGE_HEAD]] و [[rebase-merge/]] و [[BISECT_LOG]].
- **[[git rev-parse --git-path]]:** مكان الملفات دي بيفرق جوه worktree، فبنسأل git بدل ما نكتب [[.git/MERGE_HEAD]].
- **[[--porcelain=v2 --branch]]:** بيطبع [[# branch.ab +1 -2]]، يعني قدام ١ وورا ٢، بشكل ثابت.

## اللي تقرره انت

[[git pull --rebase]] ولا merge؟ [[git add -p]] ولا [[git add .]]؟ دي عادات فريقك. الفكرة إن الأداة تقول **قراركم**، مش قرار حد تاني.` },
      ],
      n: R`git فيه ١٨٠ أمر. والسؤال مش «احفظهم إزاي» — السؤال «ألاقي اللي محتاجه إزاي، وأجرّبه إزاي من غير ما أكسر حاجة»`,
      items: [
        {
          cmd: "git help -a و -g",
          title: "القايمة الكاملة، والأدلة اللي محدش بيعرفها",
          learn: R`تطلّع كل أوامر git مقسومة بالطبقات، وتلاقي أدلة مفاهيم مكتوبة جوه git نفسه.`,
          out: R`تعرف الأمر موجود ولا لأ قبل ما تدوّر عليه بره.`,
          use: {
            prog: R`التقسيم لـ porcelain و plumbing بيقولك أنهي أمر آمن تحطه في سكربت: اللي ناتجه للبني آدم ممكن يتغيّر، واللي للبرامج مستقر.`,
            cs: R`طبقتين فوق نفس البيانات: واحدة مريحة وواحدة دقيقة. ودي نفس فكرة الـ high-level و low-level API.`,
          },
          desc: R`أول سؤال في أي أداة كبيرة: **فيها إيه أصلًا؟**

[[git help -a]] بتطلّع **كل** الأوامر مع سطر وصف لكل واحد. وعلى النسخة اللي جرّبت عليها طلعوا **١٨٠ أمر**. ومش قايمة واحدة — دي مقسومة لمجموعات، وأهم تقسيم فيها اتنين:

**Main Porcelain Commands** — الأوامر اللي انت بتستخدمها: [[add]] و [[commit]] و [[branch]] و [[merge]]. اسمها «بورسلين» يعني الطبقة اللي بتلمسها، المصمَّمة للبني آدم. وناتجها ممكن يتغيّر بين النسخ عشان يبقى أوضح.

**Low-level Commands (plumbing)** — السباكة اللي تحت: [[rev-parse]] و [[cat-file]] و [[rev-list]] و [[for-each-ref]]. دي مصمَّمة **للبرامج**، وناتجها مستقر ومش بيتغيّر.

والتقسيم ده مش معلومة ثقافية — ده بيقولك أنهي أمر آمن تحطه في سكربت. [[git status]] ناتجه للبني آدم؛ [[git status --porcelain]] ناتجه للسكربتات. وهنستخدم ده في المشروع الجاي.

وفيه حاجة تانية قليل اللي يعرفها: [[git help -g]] بتطلّع **أدلة مفاهيم** مكتوبة جوه git — مش أوامر، شرح. فيها [[everyday]] (أقل مجموعة أوامر تحتاجها يوميًا) و [[glossary]] و [[workflows]] و [[datamodel]] (إزاي git بيخزّن الحاجات).`,
          example: R`# كل الأوامر، وعددهم
git help -a
git help -a | grep -cE '^   [a-z]'

# الأدلة (مفاهيم، مش أوامر)
git help -g

# دوّر على أمر فيه كلمة
git help -a | grep -i tag`,
          lines: [
            R`القايمة الكاملة، مقسومة لمجموعات.`,
            R`عدّهم: كل سطر أمر بيبدأ بتلات مسافات وحرف صغير.`,
            R`أدلة المفاهيم. دي مش أوامر — دي شرح مكتوب جوه git.`,
            R`أسرع طريقة تلاقي أمر وانت فاكر كلمة منه.`,
          ],
          try: R`شغّل [[git help -a]] وشوف المجموعات. وبعدين [[git help -g]] واقرا أسماء الأدلة. وبعدين [[git help -a | grep -i branch]] وشوف كام أمر فيه الكلمة دي.`,
          mac: ["both", R`[[git help -a]] و [[-g]] شغالين زي ما هم على الماك ولينكس. الفرق الوحيد إن [[git help <أمر>]] على الماك ولينكس بتفتح الـ man page في الترمنال، وعلى ويندوز بتفتح المتصفح (الدرس الجاي).`],
          deep: {
            why: R`الأداة اللي فيها ١٨٠ أمر مستحيل تتحفظ. اللي بيفرق إنك تعرف تدوّر جواها. والتقسيم لطبقتين بيوفّر عليك فئة كاملة من الباگات في السكربتات.`,
            how: R`[[git help -a]] بتقرا قايمة الأوامر من git نفسه، مش من ملف توثيق. فهي بتعكس **النسخة اللي عندك** بالظبط، وبتشمل أي أمر خارجي اسمه [[git-xxx]] موجود في الـ PATH.

المجموعات اللي هتلاقيها: [[Main Porcelain Commands]]، و [[Ancillary Commands]] (مساعدة: [[config]] و [[gc]])، و [[Interacting with Others]] ([[send-email]])، و [[Low-level Commands]] مقسومة لأربع مجموعات فرعية.

الفرق العملي بين الطبقتين:

| | porcelain | plumbing |
|---|---|---|
| مصمَّم لـ | البني آدم | البرامج |
| الناتج | ممكن يتغيّر | مستقر |
| أمثلة | [[status]] و [[log]] | [[rev-parse]] و [[cat-file]] |

وفيه لخبطة في الاسم: [[git status --porcelain]] معناها «ناتج **للسكربتات**» — بالعكس تمامًا. السبب إن الخيار معناه «اعرض الناتج بالشكل المستقر بتاع الطبقة التحتانية».

[[git help -g]] بتطلّع الأدلة. وتقراها بـ [[git help <اسم الدليل>]]، زي [[git help everyday]]. ودي مكتوبة من فريق git نفسه، ومحدّثة مع النسخة.

ولو عايز تشوف أمر خارجي اتسطّب: أي ملف تنفيذي اسمه [[git-foo]] في الـ PATH بيبقى [[git foo]]، وبيظهر في آخر القايمة تحت [[External commands]]. عشان كده [[git-lfs]] بيظهر هناك، و [[gh]] لأ: ده برنامج لوحده واسمه مش بيبدأ بـ [[git-]].`,
            when: R`أول ما تواجه مهمة في git مش عارف اسم أمرها. وقبل ما تكتب أي سكربت بيقرا ناتج git.`,
            mistakes: R`تقرا ناتج [[git status]] العادي في سكربت فيتكسر مع تحديث. أو تفتكر إن [[--porcelain]] معناها «للبني آدم». أو تدوّر على أمر في النت وهو مش موجود في نسختك أصلًا.`
          },
          teach: R`## السؤال الأول: git فيه إيه؟

~~~bash git 2.56
git help -a | grep -cE '^   [a-z]'
~~~

~~~text الناتج (اتشغّل فعلًا)
180
~~~

مية وتمانين سطر. منهم ١٩ صفحة توثيق لملفات وبروتوكولات (آخر مجموعتين)، والباقي أوامر. مش هتحفظهم.

النسخة بتفرق: نفس الأمر على Ubuntu 24.04 (نسخة 2.43) طلّع ١٦٥. عشان كده أول سؤال في أي مشكلة: [[git version]].

### نسختك كام؟

~~~bash
git version
git version --build-options
~~~

~~~text اتشغّل فعلًا على الجهازين
git version 2.56.1.windows.2
git version 2.43.0
~~~

[[git version]] هي نفسها [[git --version]]. ومع [[--build-options]] بتزوّد تفاصيل البناء (نوع المعالج، ونسخة [[curl]] و [[zlib]]): دي اللي بيطلبوها منك لما تبلّغ عن bug. ولو شرح على النت بيستخدم خيار مش موجود عندك، قارن نسختك بالنسخة اللي الخيار ظهر فيها قبل ما تدوّر على غلطة.

---

## ١. القايمة مقسومة، والتقسيم مهم

~~~text من git help -a (اتشغّل فعلًا)
See 'git help <command>' to read about a specific subcommand

Main Porcelain Commands
   add                     Add file contents to the index
   am                      Apply a series of patches from a mailbox
   archive                 Create an archive of files from a named tree
   bisect                  Use binary search to find the commit that introduced a bug
   branch                  List, create, or delete branches
   checkout                Switch branches or restore working tree files
   cherry-pick             Apply the changes introduced by some existing commits
   clean                   Remove untracked files from the working tree
~~~

| المجموعة | إيه هي |
|---|---|
| **Main Porcelain** | اللي بتستخدمه: [[add]] و [[commit]] و [[branch]] |
| Ancillary | مساعدة: [[config]] و [[gc]] |
| Interacting with Others | [[send-email]] و [[request-pull]] |
| **Low-level (plumbing)** | السباكة: [[rev-parse]] و [[cat-file]] |

---

## ٢. porcelain و plumbing: مش ثقافة، ده قرار عملي

~~~text التشبيه
porcelain  =  البورسلين اللي بتلمسه (الحوض)
plumbing   =  المواسير اللي تحته
~~~

| | porcelain | plumbing |
|---|---|---|
| مصمَّم لـ | البني آدم | **البرامج** |
| الناتج | ممكن يتغيّر بين النسخ | **مستقر** |
| في سكربت؟ | **لأ** | أيوه |

يعني [[git status]] في سكربت = وقت القنبلة. والصح [[git status --porcelain]].

> **ولاحظ اللخبطة:** [[--porcelain]] معناها «اعرض الناتج بشكل **السكربتات**» — بالعكس من الاسم. السبب إنها بتقول «اعرضه بالشكل المستقر بتاع الطبقة التحتانية».

---

## ٣. الأدلة اللي محدش بيعرفها

~~~bash
git help -g
~~~

~~~text الناتج (اتشغّل فعلًا)
The Git concept guides are:
   core-tutorial    A Git core tutorial for developers
   credentials      Providing usernames and passwords to Git
   datamodel        Git's core data model
   everyday         A useful minimum set of commands for Everyday Git
   faq              Frequently asked questions about using Git
   glossary         A Git Glossary
   submodules       Mounting one repository inside another
   tutorial         A tutorial introduction to Git
   workflows        An overview of recommended workflows with Git
~~~

دي **مش أوامر** — دي شرح مكتوب جوه git، من الفريق نفسه، ومحدّث مع نسختك.

| الدليل | ليه تقراه |
|---|---|
| [[everyday]] | أقل مجموعة أوامر تحتاجها فعلًا |
| [[datamodel]] | git بيخزّن إيه جواه |
| [[workflows]] | طرق شغل الفرق |
| [[glossary]] | المصطلحات: ref و HEAD و index |

وتقراه بـ [[git help everyday]].

---

## ٤. الدورة: من مهمة لأمر

~~~text
«عايز أشيل الملفات اللي مش في git»
      ↓
git help -a | grep -i clean
      ↓
clean   Remove untracked files from the working tree
      ↓
git clean -h          (الدرس الجاي)
      ↓
git clean -n          (المعاينة — الدرس اللي بعده)
~~~

---

## ٥. والأوامر الخارجية

أي ملف تنفيذي اسمه [[git-foo]] في الـ PATH بيبقى [[git foo]].

وعشان كده [[git lfs]] بيشتغل بعد ما تسطّب [[git-lfs]]، وبيظهر في [[git help -a]] كمان.

---

## الخلاصة

- [[git help -a]] بتطلّع كل الأوامر من **نسختك انت**.
- porcelain للبني آدم، plumbing للبرامج.
- [[--porcelain]] كخيار معناها **العكس**: ناتج للسكربتات.
- [[git help -g]] فيها أدلة مفاهيم، و [[everyday]] أحسن بداية.
- [[git help -a | grep]] أسرع من جوجل.`,
          sol: R`عدد الأوامر في نسخة 2.56، وأسماء الأدلة. الأرقام دي من جهازي — شوف نسختك انت.`,
          solCode: R`git help -a | grep -cE '^   [a-z]'
git help -g

# الناتج (اتشغّل فعلًا، git 2.56.0.windows.3):
# 180
#
# The Git concept guides are:
#    core-tutorial    A Git core tutorial for developers
#    datamodel        Git's core data model
#    everyday         A useful minimum set of commands for Everyday Git
#    glossary         A Git Glossary
#    workflows        An overview of recommended workflows with Git`,
          ref: [
            { t: "git docs: git help", url: "https://git-scm.com/docs/git-help" },
            { t: "git docs: git (قايمة الأوامر)", url: "https://git-scm.com/docs/git" },
            { t: "Pro Git: Plumbing and Porcelain", url: "https://git-scm.com/book/en/v2/Git-Internals-Plumbing-and-Porcelain" },
          ],
          pre: ["git/git status"],
          practice: [
            { lvl: 'سريع', t: R`من غير جوجل ومن غير ما تفتح المتصفح: لاقي اسم أمر git اللي (١) بيعمل ZIP أو tar من الملفات، (٢) بيتأكد إن الريبو نفسه سليم ومش تالف، (٣) بيلخّص الـ commits حسب كل شخص. سطر [[grep]] واحد لكل سؤال.`, done: R`عندك تلات أسامي، وكل واحد جبته من [[git help -a | grep]] مش من ذاكرتك.`, sol: R`## التلات أوامر

~~~bash
git help -a | grep -i archive
git help -a | grep -i validity
git help -a | grep -i summarize
~~~

~~~text السطر المهم من كل واحد
   archive                 Create an archive of files from a named tree
   fsck                    Verifies the connectivity and validity of the objects in the database
   shortlog                Summarize 'git log' output
~~~

## اتعلمت إيه

- **الوصف بالإنجليزي، وبكلمات git:** «سليم» عندهم [[validity]] أو [[connectivity]]. لو أول كلمة مجابتش، جرّب مرادف. و [[grep -iE 'verif|valid|check']] بتجرّب كذا كلمة مرة واحدة.
- **[[archive]] بيطلّع ١٠ سطور:** منهم [[bundle]] و [[pack-objects]]. بص على المجموعة: الأمر اللي انت عايزه غالبًا في [[Main Porcelain]]، في أول القايمة.
- **[[-i]]:** الوصف بيبدأ بحرف كبير.` },
            { lvl: 'سريع', t: R`قبل ما تشغّل، اكتب لكل واحد porcelain ولا plumbing: [[status]] و [[rev-parse]] و [[log]] و [[ls-files]] و [[branch]] و [[for-each-ref]]. وبعدين خلّي git يحكم: اكتب أمر بيطبع المجموعة بتاعت كل واحد.`, done: R`عندك ٦ سطور شكلها [[status: Main Porcelain Commands]]، وعرفت كام واحدة توقّعتها غلط.`, sol: R`## الأمر

~~~bash
for c in status rev-parse log ls-files branch for-each-ref; do
  git help -a | awk -v c="$c" '/^[A-Z]/ { group = $0 } $1 == c { print c ": " group; exit }'
done
~~~

~~~text
status: Main Porcelain Commands
rev-parse: Low-level Commands / Interrogators
log: Main Porcelain Commands
ls-files: Low-level Commands / Interrogators
branch: Main Porcelain Commands
for-each-ref: Low-level Commands / Interrogators
~~~

## الشرح

- **[[/^[A-Z]/]]:** سطر بيبدأ بحرف كبير هو عنوان مجموعة، فبنحفظه. وسطور الأوامر بتبدأ بتلات مسافات.
- **[[$1 == c]]:** أول كلمة في السطر هي الأمر بالظبط. [[grep status]] كان هيجيب أي سطر الكلمة دي في وصفه.

## تستخدمها في إيه

كل porcelain هنا ليه بديل ثابت للسكربت: [[branch]] بديله [[for-each-ref refs/heads]]، و [[status]] بديله [[status --porcelain]]، و [[log]] بديله [[rev-list]] أو [[log --format]].` },
            { lvl: 'تطبيق', t: R`القايمة فيها ١٨٠ سطر: كام منهم في كل مجموعة؟ اطبعهم مرتّبين من الكبير للصغير بأمر واحد. وبعدين قول: كام سطر منهم مش أمر أصلًا؟`, done: R`عندك جدول بعدد كل مجموعة، ورقم السطور اللي هي توثيق مش أوامر.`, sol: R`## الأمر

~~~bash
git help -a | awk '/^[A-Z]/ { g = $0 } /^   [a-z]/ { n[g]++ } END { for (k in n) print n[k], k }' | sort -rn
~~~

~~~text git 2.56 على ويندوز
47 Main Porcelain Commands
25 Low-level Commands / Interrogators
20 Low-level Commands / Manipulators
19 Low-level Commands / Internal Helpers
17 Ancillary Commands / Interrogators
12 Ancillary Commands / Manipulators
11 Developer-facing file formats, protocols and other interfaces
10 Interacting with Others
8 User-facing repository, command and file interfaces
6 External commands
5 Low-level Commands / Syncing Repositories
~~~

**مش أوامر: ١٩** (11 + 8). دي صفحات زي [[gitignore]] و [[githooks]] و [[protocol-v2]]: شكل ملفات وبروتوكولات.

## الشرح

- **[[n[g]++]]:** عدّاد لكل مجموعة. [[awk]] بيعمل المصفوفة لوحده أول ما تستخدمها.
- **[[END]]:** بعد آخر سطر، اطبع كل العدّادات. الترتيب جوه [[awk]] عشوائي، فـ [[sort -rn]] بعدها.

الأهم من الرقم: **٤٧ بس** هم اللي انت ممكن تحتاجهم بإيدك. وعلى نسخة أقدم (2.43) كانوا ٤٤.` },
            { lvl: 'تطبيق', t: R`اعمل أمر git بتاعك: [[git hello]] بيطبع اسم الريبو اللي انت فيه. وخلّيه يظهر في [[git help -a]]. وبعدين جرّب تعمل [[git-status]] بنفس الطريقة: هل هيشتغل بدل [[git status]]؟`, done: R`[[git hello]] شغال من أي ريبو، واسمه في [[External commands]]، وعرفت ليه [[git status]] متغيّرش.`, sol: R`## الخطوات

~~~bash
mkdir -p ~/bin
cat > ~/bin/git-hello <<'EOF'
#!/bin/sh
echo "hello from $(git rev-parse --show-toplevel 2>/dev/null || echo no repo)"
EOF
chmod +x ~/bin/git-hello
export PATH="$HOME/bin:$PATH"        # في ~/.bashrc عشان تفضل
~~~

~~~text
$ git hello
hello from /home/ali/lab/r1
$ git help -a | tail -2
   hello
   lfs
~~~

## ليه اشتغل

لما تكتب [[git foo]]، git بيدوّر عليه في أوامره. ملقاهوش؟ بيدوّر على ملف تنفيذي اسمه [[git-foo]] في الـ PATH. على ويندوز، Git Bash بيشغّله من غير امتداد لأن أول سطر فيه [[#!/bin/sh]]، وبيشتغل من PowerShell كمان لأن git نفسه هو اللي بيشغّله.

## و [[git-status]]؟

مش هيشتغل: أوامر git الأصلية **ليها الأولوية دايمًا**. جرّبناها، و [[git status]] فضل هو هو. ونفس القاعدة على الـ alias: [[alias.status]] بيتجاهَل. ده مقصود: سكربتات العالم كله معتمدة إن [[git status]] معناها حاجة واحدة.

**خد بالك:** [[git hello --help]] هيدوّر على صفحة توثيق ومش هيلاقيها. خلّي أمرك يرد على [[-h]] بنفسه.` },
            { lvl: 'تحدي', t: R`ابني [[need-git.sh <أقل نسخة> [أمر…]]]: أول سطر في أي سكربت بيعتمد على git. بيقف لو النسخة أقدم من المطلوب، أو لو أمر من اللي بعدها مش موجود. وخد بالك: [[2.9]] أقدم من [[2.43]].`, done: R`[[need-git.sh 2.38 merge-tree]] بيقول OK، و [[need-git.sh 9.0]] بيقف بـ ١، و [[2.9]] بيعدّي على نسخة [[2.43]]، وأمر مش موجود بيتقال اسمه.`, sol: R`## الكود

~~~bash need-git.sh
#!/usr/bin/env bash
# need-git.sh MIN [command...]: is this git new enough, and does it have these commands?
set -euo pipefail
min=$__{1:?usage: need-git.sh MIN [command...]}; shift
have=$(git version | awk '{ print $3 }')
[ "$(printf '%s\n' "$min" "$have" | sort -V | head -1)" = "$min" ] || { echo "git $have is older than $min" >&2; exit 1; }
for c in "$@"; do
  git --list-cmds=main,others | grep -Fxq -- "$c" || { echo "git $have has no '$c'" >&2; exit 1; }
done
echo "OK git $have"
~~~

## الناتج

~~~text على git 2.43
$ need-git.sh 2.38 merge-tree switch
OK git 2.43.0
$ need-git.sh 9.0
git 2.43.0 is older than 9.0
$ need-git.sh 2.0 nosuch
git 2.43.0 has no 'nosuch'
$ need-git.sh 2.9
OK git 2.43.0
$ need-git.sh 2.100
git 2.43.0 is older than 2.100
~~~

## الشرح

- **[[git version | awk '{ print $3 }']]:** الناتج [[git version 2.56.1.windows.2]]، والكلمة التالتة هي الرقم. [[sort -V]] بيتعامل مع [[.windows.2]] عادي.
- **[[sort -V]]:** بيقارن كل رقم لوحده، فـ [[2.9]] قبل [[2.43]]. المقارنة كنص بتقول العكس: جرّبنا [[[ 2.9 \> 2.43 ]]] وطلعت صح. ودي غلطة بتظهر بس لما النسخة تعدّي ٩.
- **أقل نسخة هي الأولى بعد الترتيب؟** يبقى اللي عندك زيها أو أحدث.
- **[[--list-cmds=main,others]]:** قايمة الأسامي من غير وصف، معمولة للسكربتات. و [[others]] بتضيف الأوامر الخارجية زي [[lfs]].
- **[[grep -Fxq]]:** السطر كله بالظبط. من غير [[-x]]، [[merge]] كان هيعدّي بسبب [[merge-tree]].

استخدمها كده: [[need-git.sh 2.38 merge-tree || exit 1]]. رسالة واحدة واضحة أحسن من [[unknown option]] في نص السكربت.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q r && cd r
mkdir ../p; printf '#!/bin/sh\necho mine\n' > ../p/git-hello; cp ../p/git-hello ../p/git-status; chmod +x ../p/git-hello ../p/git-status
export PATH="$(cd ../p && pwd):$PATH"
git hello; git status | grep -c mine
git help -a | awk '/^[A-Z]/ { g = $0 } $1 == "rev-parse" { print g; exit }'
git --list-cmds=main | grep -Fx worktree
git version | grep -o '^git version [0-9]'`, expect: [R`mine`, R`0`, R`Low-level Commands / Interrogators`, R`worktree`, R`git version 2`] },
          ],
        },

        {
          cmd: "git <أمر> -h",
          title: "سطر الاستخدام في الترمنال، مش في المتصفح",
          learn: R`تقرا سطر استخدام أي أمر git من غير ما تخرج من الترمنال.`,
          out: R`تعرف الخيارات المتاحة في ثانية، مش في بحث.`,
          use: {
            prog: R`قراية التوقيع قبل الاستخدام عادة بتوفّر محاولات غلط. وفي git التوقيع فيه كل الأشكال اللي الأمر بياخدها.`,
            net: R`على سيرفر مفيهوش متصفح ولا man، الـ [[-h]] هي كل اللي معاك.`,
          },
          desc: R`لكل أمر في git طريقتين تقرا عنه:

[[git <أمر> -h]] — **سطر الاستخدام القصير**، بيتطبع في الترمنال على طول. فيه كل الأشكال اللي الأمر بياخدها وكل خيار بسطر.

[[git help <أمر>]] — **الدليل الكامل**، فيه الشرح والأمثلة والتفاصيل.

والفرق العملي بينهم على ويندوز كبير: [[git help <أمر>]] على لينكس والماك بتفتح الـ man page في الترمنال. وعلى ويندوز مفيش [[man]]، فبتفتح في **المتصفح** صفحة HTML متسطّبة على جهازك مع git، يعني شغالة من غير نت.

يعني لو انت على ويندوز وعايز تفضل في الترمنال: [[-h]] هي اللي تستخدمها.

وسطر الاستخدام نفسه بيتقري زي أي سطر استخدام (نفس قواعد الدرس بتاع SYNOPSIS):

[[[ ]]] اختياري.
[[< >]] حاجة انت بتحطها.
[[|]] يا ده يا ده.
[[...]] بيتكرر.
والسطور اللي بتبدأ بـ [[or:]] أشكال تانية للأمر.`,
          example: R`# سطر الاستخدام القصير، في الترمنال
git tag -h

# وكود الخروج بتاعه
git tag -h >/dev/null 2>&1; echo "code=$?"

# الدليل الكامل (على ويندوز: بيفتح صفحة محلية في المتصفح)
git help tag

# ودي تشتغل على أي أمر
git clean -h
git log -h`,
          lines: [
            R`بيطبع سطر الاستخدام في الترمنال وبيخرج.`,
            R`كود الخروج: [[0]] على git الجديد، و [[129]] على الأقدم (2.43 مثلًا). فمتبنيش عليه.`,
            R`الدليل الكامل. على لينكس والماك صفحة man، وعلى ويندوز صفحة HTML من على جهازك في المتصفح.`,
            R`نفس الحاجة لأي أمر.`,
            R`و [[git log -h]] مختصر جدًا: خيارات [[log]] كتير ومكانها في [[git help log]]، فالـ [[-h]] مش كفاية معاه.`,
          ],
          try: R`شغّل [[git tag -h]] واقرا الأشكال التلاتة. وبعدين [[git clean -h]] ودوّر على [[-n]] و [[-d]]. وبعدين جرّب [[git help tag]] وشوف بيحصل إيه على جهازك.`,
          mac: ["diff", R`على الماك ولينكس، [[git help tag]] بتفتح الـ man page في الترمنال (وبتخرج منها بـ [[q]]). على ويندوز بتفتح المتصفح لأن مفيش [[man]]. أما [[git tag -h]] فبتطبع في الترمنال في الأنظمة التلاتة.`],
          deep: {
            why: R`الخروج من الترمنال للمتصفح بيقطع الشغل. و [[-h]] بتدّي ٨٠٪ من اللي محتاجه في نص ثانية.`,
            how: R`[[git <أمر> -h]] بيطبع سطر الاستخدام **من الأمر نفسه**، لأن كل أمر في git معرّف خياراته في كوده. فالناتج دايمًا مطابق لنسختك.

وكود الخروج بيفرق حسب النسخة: [[0]] على 2.56، و [[129]] على 2.43 (اتجرّبوا)، و [[1]] لو الأمر مش موجود أصلًا. فلو عايز تفحص في سكربت إن الأمر موجود، متعتمدش على الكود ده؛ استخدم [[git --list-cmds=main,others | grep -Fx foo]].

[[git help <أمر>]] بيدوّر على التوثيق بالترتيب ده: [[man]] الأول، وبعدين [[info]]، وبعدين HTML. وتقدر تجبره: [[git help --web tag]] أو [[--man]] أو [[--info]].

وتقدر تثبّت الاختيار: [[git config --global help.format html]] أو [[man]] أو [[web]].

وعلى Git for Windows مفيش [[man]]، بس الصفحات نفسها متسطّبة HTML. مكانها بيطبعه [[git --html-path]]، وفيه أكتر من ٢٠٠ صفحة. يعني [[git help tag]] بتفتح ملف من على جهازك، ومن غير نت.

وحاجة لطيفة: [[git help --all]] هي نفسها [[git help -a]]، و [[git <أمر> --help]] هي نفسها [[git help <أمر>]] — بس [[-h]] (بشرطة واحدة وحرف واحد) **مختلفة تمامًا** عن [[--help]]. دي الوحيدة اللي بتطبع في الترمنال.`,
            when: R`كل مرة تستخدم خيار مش فاكره. و [[-h]] أسرع من أي بحث.`,
            mistakes: R`تكتب [[--help]] وتستنى ناتج في الترمنال — دي بتفتح الدليل. أو تكتب في سكربت [[git foo -h && ...]] وهي بترجّع ١٢٩ على النسخ الأقدم. أو تدوّر في النت على خيار وانت نسختك مفيهاش.`
          },
          teach: R`## شرطة واحدة مقابل شرطتين

| | بيعمل إيه | فين |
|---|---|---|
| [[git tag -h]] | سطر الاستخدام القصير | **الترمنال** |
| [[git tag --help]] | الدليل الكامل | man أو **المتصفح** |
| [[git help tag]] | نفس [[--help]] | نفس الحاجة |

على ويندوز، التانية والتالتة بيفتحوا المتصفح. فلو عايز تفضل في الترمنال، **[[-h]]**.

---

## ١. الناتج الحقيقي

~~~bash git 2.56 · ويندوز 11
git tag -h
~~~

~~~text اتشغّل فعلًا
usage: git tag [-a | -s | -u <key-id>] [-f] [-m <msg> | -F <file>] [-e]
               [(--trailer <token>[(=|:)<value>])...]
               <tagname> [<commit> | <object>]
   or: git tag -d <tagname>...
   or: git tag [-n[<num>]] -l [--contains <commit>] [--no-contains <commit>]
               [--points-at <object>] [--column[=<options>] | --no-column]
               [--create-reflog] [--sort=<key>] [--format=<format>]
               [--merged <commit>] [--no-merged <commit>] [<pattern>...]
   or: git tag -v [--format=<format>] <tagname>...

    -l, --list            list tag names
    -n[<n>]               print <n> lines of each tag message
~~~

---

## ٢. اقراه إزاي

| الرمز | معناه |
|---|---|
| [[[ ]]] | اختياري |
| [[< >]] | حاجة انت بتحطها |
| [[|]] | يا ده يا ده |
| [[...]] | بيتكرر |
| [[or:]] | **شكل تاني للأمر** |

بص على الناتج فوق: [[git tag]] له **أربع صور** مختلفة — واحدة بتعمل tag، وواحدة بتمسح ([[-d]])، وواحدة بتعرض ([[-l]])، وواحدة بتتحقق ([[-v]]).

ودي معلومة أهم من أي خيار: الأمر الواحد في git ممكن يكون كذا أمر في الحقيقة.

---

## ٣. كود الخروج بيفرق حسب النسخة

~~~bash
git tag -h >/dev/null 2>&1; echo "code=$?"
~~~

~~~text اتشغّل فعلًا
code=0        على git 2.56
code=129      على git 2.43 (Ubuntu 24.04)
~~~

الناتج نفسه واحد، بس النسخ الأقدم كانت بتعتبر [[-h]] «استخدام غلط» وترجّع ١٢٩. فسكربت فيه [[git foo -h && echo موجود]] هيشتغل على جهازك ويقع على السيرفر. لفحص وجود أمر: [[git --list-cmds=main,others | grep -Fx foo]].

---

## ٤. ليه المتصفح على ويندوز؟

[[git help <أمر>]] بتدوّر على التوثيق بالترتيب: [[man]]، وبعدين [[info]]، وبعدين HTML.

وعلى Git for Windows:

~~~bash اتفحص فعلًا على ويندوز 11
command -v man                                  # مفيش ناتج: man مش موجود
git --html-path                                 # C:/Program Files/Git/ucrt64/share/doc/git-doc
ls "$(git --html-path)" | grep -c '^git-.*html'   # 201
~~~

فمفيش غير HTML، ومن هنا المتصفح. والصفحات **على جهازك**، فشغالة من غير نت، وتقدر تدوّر فيها من الترمنال:

~~~bash أنهي صفحة بتتكلم عن force-if-includes؟
grep -il "force-if-includes" "$(git --html-path)"/*.html
~~~

~~~text اتشغّل فعلًا (الأسامي بس)
git-config.html
git-push.html
~~~

ولو عايز تثبّت الاختيار:

~~~bash
git config --global help.format html
~~~

---

## ٥. وفي الممارسة

~~~bash الدورة الكاملة
git help -a | grep -i clean      # لقيت الأمر
git clean -h                      # قريت الاستخدام
git clean -nd                     # جرّبته من غير ما ينفّذ
git clean -fd                     # ونفّذت
~~~

التلات خطوات الأولانيين مجانًا، والرابعة بس هي اللي بتغيّر حاجة.

---

## الخلاصة

- [[-h]] في الترمنال، [[--help]] في المتصفح (على ويندوز).
- [[or:]] في الناتج معناها **شكل تاني للأمر**.
- كود خروج [[-h]] بيفرق بين النسخ (٠ أو ١٢٩): متبنيش عليه سكربت.
- [[help.format]] بتثبّت الاختيار.`,
          sol: R`سطر الاستخدام بتاع [[git tag]] بأشكاله الأربعة، وكود الخروج.`,
          solCode: R`git tag -h
git tag -h >/dev/null 2>&1; echo "code=$?"

# الناتج (اتشغّل فعلًا، git 2.56.0.windows.3):
# usage: git tag [-a | -s | -u <key-id>] [-f] [-m <msg> | -F <file>] [-e]
#                [(--trailer <token>[(=|:)<value>])...]
#                <tagname> [<commit> | <object>]
#    or: git tag -d <tagname>...
#    or: git tag [-n[<num>]] -l [--contains <commit>] ...
#    or: git tag -v [--format=<format>] <tagname>...
#
#     -l, --list            list tag names
#     -n[<n>]               print <n> lines of each tag message
#
# code=0`,
          ref: [
            { t: "git docs: git help", url: "https://git-scm.com/docs/git-help" },
            { t: "git docs: gitcli (شكل الأوامر والخيارات)", url: "https://git-scm.com/docs/gitcli" },
            { t: "Pro Git: Getting Help", url: "https://git-scm.com/book/en/v2/Getting-Started-Getting-Help" },
          ],
          pre: ["git/git help -a و -g"],
          practice: [
            { lvl: 'سريع', t: R`شغّل [[git stash -h]] واقرا الجزء اللي فوق بس. كام شكل للأمر؟ وإيه اللي معناه «مش لازم تكتبه» في [[git stash [push] [-p | --patch]]]؟ وإيه الفرق بين [[[-u | --include-untracked]]] و [[<commit>]]؟`, done: R`عدّيت الأشكال، وعرفت ليه [[git stash]] لوحدها شغالة.`, sol: R`## الناتج

~~~text git 2.56، أول الأشكال
usage: git stash list [<log-options>]
   or: git stash show [-u | --include-untracked | --only-untracked] [<diff-options>] [<stash>]
   or: git stash drop [-q | --quiet] [<stash>]
   or: git stash pop [--index] [-q | --quiet] [<stash>]
   ...
   or: git stash [push] [-p | --patch] [-S | --staged] ...
~~~

**١٣ شكل** على 2.56، و ١١ على 2.43: الجديدين [[export]] و [[import]].

## القراية

- **[[[push]]]:** الكلمة نفسها اختيارية. عشان كده [[git stash]] لوحدها هي [[git stash push]].
- **[[[-u | --include-untracked]]]:** اختياري، واسمين لنفس الحاجة، اكتب واحد منهم.
- **[[<commit>]] من غير قوسين مربعين:** إجباري، وانت اللي بتحط قيمته.

العدّ السريع: [[git stash -h 2>&1 | grep -cE '^(usage|   or):']].` },
            { lvl: 'سريع', t: R`من [[-h]] بس، لاقي الخيار اللي: (١) يعمل فرع جديد وينقلك عليه بـ [[switch]]، (٢) يمسح الملفات المتجاهَلة **بس** بـ [[clean]]، (٣) يغيّر اسم فرع، (٤) يشيل الملفات الجديدة كمان مع [[stash push]].`, done: R`أربع خيارات، وكل واحد بالسطر اللي بيثبته من ناتج [[-h]].`, sol: R`## الإجابات

~~~text
$ git switch -h | grep -A1 -- '-c,'
    -c, --[no-]create <branch>
                          create and switch to a new branch
$ git clean -h | grep -- ' -X'
    -X                    remove only ignored files
$ git branch -h | grep -- '-m,'
    -m, --[no-]move       move/rename a branch and its reflog
$ git stash push -h | grep -A1 -- '-u,'
    -u, --[no-]include-untracked
                          include untracked files in stash
~~~

## الشرح

- **[[--]] بعد [[grep]]:** النمط بيبدأ بشرطة، ومن غير [[--]] هيفتكره خيار بتاعه.
- **[[-A1]]:** لما اسم الخيار طويل، git بينزّل الشرح على السطر اللي بعده.
- **[[--[no-]create]]:** معناها إن [[--no-create]] كمان موجود. بيفيد لما الإعدادات تكون مشغّلة الخيار، وعايز تقفله مرة واحدة.
- **[[-x]] و [[-X]]:** سطرين تحت بعض ومعناهم مختلف: [[-x]] بيمسح المتجاهَل **كمان**، و [[-X]] المتجاهَل **بس**. ده بالظبط النوع اللي مينفعش تخمّنه.` },
            { lvl: 'تطبيق', t: R`سكربت بيفحص إن أمر موجود كده: [[git switch -h >/dev/null 2>&1 && echo yes || echo no]]. شغال على جهازك، وعلى سيرفر Ubuntu 24.04 بيقول [[no]] والأمر موجود! لاقي السبب وصلّحه.`, done: R`عندك رقم الخروج على نسختين مختلفتين، ونسخة من الفحص بتشتغل على الاتنين وبتقول [[no]] بجد لما الأمر مش موجود.`, sol: R`## السبب

~~~text
                        git 2.56    git 2.43
git tag -h ; echo $?       0          129
git nosuch -h ; echo $?    1            1
~~~

النسخ الأقدم بترجّع **١٢٩** مع [[-h]]. مش «الأمر مش موجود»، دي «استخدام غلط». و [[&&]] بتعامل أي رقم غير الصفر زي بعضه.

## الصح

~~~bash
has() { git --list-cmds=main,others | grep -Fxq -- "$1"; }
has switch && echo yes || echo no
has nosuch && echo yes || echo no
~~~

~~~text على النسختين
yes
no
~~~

جرّب النسخة القديمة من غير ما تسطّبها: [[docker run --rm -it ubuntu:24.04]]، وجواها [[apt update && apt install -y git]].

**الدرس:** أي حاجة بتعتمد فيها على رقم خروج، شوفها موثّقة ولا مجرد صدفة على نسختك. هنا التوثيق مكانش بيوعد بحاجة.` },
            { lvl: 'تطبيق', t: R`النت قاطع وعايز تعرف بالتفصيل [[--force-if-includes]] بيعمل إيه. لاقي صفحات التوثيق اللي على جهازك، ودوّر جواها من الترمنال، وقول أنهي صفحات بتتكلم عنه. (لينكس والماك: من [[man]].)`, done: R`عندك مسار فولدر التوثيق، وأسامي الصفحات، والفقرة نفسها قدامك في الترمنال أو المتصفح.`, sol: R`## على ويندوز (Git Bash)

~~~bash
d=$(git --html-path); echo "$d"
grep -il "force-if-includes" "$d"/*.html | xargs -n1 -d '\n' basename
git help push                      # بتفتح صفحة push من على الجهاز
~~~

~~~text
C:/Program Files/Git/ucrt64/share/doc/git-doc
git-config.html
git-push.html
~~~

## على لينكس والماك

~~~bash
man git-push                       # اكتب /force-if-includes ودوس Enter، و n للي بعدها
man -K force-if-includes           # يدوّر في كل الصفحات (بطيء)
~~~

(في container من [[ubuntu:24.04]] صفحات [[man]] متشالة عشان الحجم، فدي جرّبها على جهاز حقيقي.)

## الشرح

- **[[git --html-path]] و [[git --man-path]]:** بيطبعوا مكان التوثيق. بس المسار ممكن يتطبع والفولدر مش موجود: على Ubuntu الـ HTML في باكدج لوحده اسمه [[git-doc]].
- **[[xargs -d '\n']]:** المسار فيه مسافة ([[Program Files]])، ومن غيرها [[basename]] هياخد نصين.
- **[[-l]]:** اسم الملف بس. شيلها وهتشوف السطور، بس وسط كود HTML.` },
            { lvl: 'تحدي', t: R`إيه اللي جديد في نسختك؟ احفظ ناتج [[-h]] لكام أمر من نسختين git مختلفتين (جهازك، و [[ubuntu:24.04]] في Docker)، وقارنهم. طلّع لكل أمر الخيارات اللي ظهرت بس.`, done: R`عندك قايمة خيارات جديدة بالاسم، وجرّبت واحد منهم بجد.`, sol: R`## السكربت

~~~bash opts.sh
#!/usr/bin/env bash
# opts.sh CMD...: every long option of each command, one per line
for c in "$@"; do
  git "$c" -h 2>&1 | grep -oE -- '--(\[no-\])?[a-z][a-z-]+' | sed 's/\[no-\]//' | sort -u | sed "s/^/$c /"
done
~~~

~~~bash
cmds="branch tag stash switch clean push"
bash opts.sh $cmds > here.txt
docker run --rm -v "$PWD:/w" -w /w ubuntu:24.04 sh -c "
  apt-get update -qq && apt-get install -y -qq git >/dev/null 2>&1; bash opts.sh $cmds" > old.txt
diff old.txt here.txt | grep '^>'
~~~

~~~text 2.43 مقابل 2.56، سطور branch
> branch --delete-merged
> branch --dry-run
> branch --forked
~~~

## الشرح

- **[[grep -o]]:** بيطبع الحتة المطابقة بس، فالشرح اللي جنب الخيار بيروح.
- **شيل [[[no-]]]:** عشان [[--[no-]list]] و [[--list]] يتحسبوا واحد.
- **[[diff | grep '^>']]:** اللي موجود في الجديد بس. [['^<']] هتوريك اللي اختفى.
- **في Git Bash** زوّد [[MSYS_NO_PATHCONV=1]] قدام [[docker]]، وإلا [[/w]] هتتحوّل لمسار ويندوز.

[[git branch --delete-merged]] مثال على ليه ده مفيد: ناس كتير عندها سكربت طويل بيمسح الفروع المدموجة، والأمر بقى جوه git. جرّبه بـ [[--dry-run]] الأول.

**متشغّلش [[-h]] على كل أوامر git في لوب:** [[git citool]] و [[git gui]] بيفتحوا شباك ويوقّفوا اللوب. جرّبناها ووقفت. خليك على [[git --list-cmds=builtins]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q r && cd r
git tag -h 2>&1 | head -1 | cut -c1-14
git clean -h 2>&1 | grep -- ' -X ' | tr -s ' '
git nosuch -h > /dev/null 2>&1; echo "missing: $?"
git tag -h > /dev/null 2>&1; rc=$?; case $rc in 0 | 129) echo "help: 0 or 129" ;; *) echo "help: $rc" ;; esac
git --list-cmds=main,others | grep -Fx switch`, expect: [R`usage: git tag`, R` -X remove only ignored files`, R`missing: 1`, R`help: 0 or 129`, R`switch`] },
          ],
        },

        {
          cmd: "المعاينة في git: -n و --dry-run",
          title: "شوف هيعمل إيه قبل ما يعمله",
          learn: R`تشغّل أوامر git الخطيرة في وضع المعاينة، وتعرف أنهي أمر ليه وضع كده.`,
          out: R`تبطّل تخاف من [[clean]] و [[rm]] و [[push]].`,
          use: {
            prog: R`الـ dry run موجود في كل أداة بتغيّر حاجات: [[terraform plan]] و [[rsync --dry-run]] و [[npm --dry-run]]. نفس الفكرة، نفس العادة.`,
            net: R`[[git push --dry-run]] بتقولك هتدفع إيه قبل ما تدفع. وعلى فرع مشترك، دي الفرق بين دفعة عادية ومشكلة.`,
            work: R`الأمر اللي جرّبته في وضع المعاينة مرة بتبطّل تخاف منه. والأوامر اللي بتخاف منها هي اللي بتضطرك تعمل الحاجة بإيدك.`,
          },
          desc: R`أغلب أوامر git اللي بتخاف منها ليها وضع معاينة. والمشكلة إن الاسم مش موحّد:

[[-n]] أو [[--dry-run]] في [[clean]] و [[rm]] و [[add]] و [[push]] و [[mv]].
[[--dry-run]] بالاسم الطويل بس في [[fetch]] و [[commit]]: عندهم [[-n]] معناها حاجة تانية خالص (في [[commit]] بتنط الـ hooks **وبتعمل الـ commit**).
[[--no-commit]] في [[merge]] — بيعمل الدمج بس بيقف قبل الـ commit.
[[--stat]] أو [[--name-only]] في [[apply]] — بيوريك هيغيّر إيه.
[[--check]] في [[apply]] — بيفحص إن الباتش هيتطبّق من غير ما يطبّقه.

والفرق في المعنى بسيط بس مهم: [[-n]] في [[clean]] و [[rm]] بتقولك **إيه هيحصل**. و [[--no-commit]] في [[merge]] **بتعمل الشغل** بس بتسيبك تراجع قبل ما تثبّته — وده أقوى، لأنك بتشوف النتيجة نفسها مش وصفها.

والأوامر اللي **مالهاش** وضع معاينة هي اللي محتاجة انتباه أكتر: [[reset --hard]] و [[checkout -- .]] و [[rebase]]. ودول بيتجرّبوا بطريقة تانية: اعمل فرع مؤقت الأول، أو اعتمد على [[git reflog]] في الرجوع.

وفيه قاعدة بسيطة: لو الأمر هيمسح حاجة **مش في git**، معاينته إجبارية. لأن اللي في git بيترجّع، واللي مش فيه بيروح للأبد.`,
          example: R`# clean: الملفات اللي مش في git
git clean -nd

# rm: شيل ملف من git
git rm -n f5.txt

# add: إيه اللي هيتضاف
git add -n .

# merge: اعمل الدمج بس متعملش commit
git merge --no-commit --no-ff feature
git merge --abort

# push: هيدفع إيه
git push --dry-run origin main`,
          lines: [
            R`[[-n]] معاينة و [[-d]] تشمل الفولدرات. **ابدأ بيها دايمًا** قبل [[-fd]].`,
            R`بيقولك هيشيل إيه، ومبيلمسش حاجة. من غير [[-n]]، [[git rm]] بيشيل الملف من git **ومن على القرص**.`,
            R`بيوريك إيه اللي هيتضاف، مفيد قبل [[git add .]] في ريبو مش فاهمه.`,
            R`بيدمج فعلًا بس بيقف قبل الـ commit، فتقدر تشوف النتيجة بعينك.`,
            R`وبترجّع كل حاجة زي ما كانت.`,
            R`بيقولك هيدفع أنهي refs لفين، من غير ما يدفع.`,
          ],
          try: R`اعمل ملف مش في git وفولدر، وشغّل [[git clean -nd]] وشوف الرسالة، وبعدين اتأكد إن الملفات لسه موجودة. وبعدين جرّب [[git merge --no-commit]] على فرع و [[git merge --abort]].`,
          mac: ["both", R`كل أوضاع المعاينة دي شغالة زي ما هي على الماك ولينكس.`],
          deep: {
            why: R`اللي في git بيترجّع من [[reflog]]. واللي مش في git — الملفات الجديدة اللي لسه مضفتهاش — بيروح للأبد مع [[clean -fd]]. ودي أكتر خسارة بتحصل فعلًا.`,
            how: R`[[git clean -n]] بترجّع نفس القايمة اللي [[-f]] هتمسحها بالظبط، لأنها بتستخدم نفس المنطق. و [[-d]] بتضيف الفولدرات، و [[-x]] بتضيف اللي في [[.gitignore]] كمان — و [[-nx]] ضرورية قبل [[-fx]] لأن دي بتمسح [[node_modules]] و [[.env]].

[[git rm -n]] بتوريك اللي هيتشال من الـ index. و [[git rm --cached -n]] بتوريك اللي هيتشال من git **من غير** ما يتمسح من القرص.

[[git merge --no-commit --no-ff]]: الـ [[--no-ff]] مهمة معاها، لأن من غيرها لو الدمج fast-forward مفيش commit أصلًا فالـ [[--no-commit]] مالهاش معنى. وبعدها [[git merge --abort]] بترجّع كل حاجة، أو [[git commit]] بتثبّت.

[[git push --dry-run]] بتعمل كل حاجة ماعدا الكتابة على الـ remote: بتتصل، وبتحسب اللي ناقص، وبتطبع. وعشان كده بتكشف مشاكل الصلاحيات والـ non-fast-forward قبل ما تحصل.

والأوامر اللي مالهاش معاينة:

| الأمر | بتجرّبه إزاي |
|---|---|
| [[reset --hard]] | [[git branch backup]] الأول |
| [[rebase]] | [[git rebase]] على فرع مؤقت |
| [[checkout -- .]] | [[git diff]] الأول، وشوف هتخسر إيه |

و [[git reflog]] هي شبكة الأمان الأخيرة لأي حاجة كانت في commit: بتفضل موجودة ٩٠ يوم افتراضيًا.`,
            when: R`كل مرة تستخدم أمر بيمسح أو بيدفع. وخصوصًا في ريبو مش انت عاملـه.`,
            mistakes: R`تعمل [[clean -fd]] على طول وتخسر ملفات جديدة. أو تنسى [[-x]] في المعاينة وتستخدمها في التنفيذ. أو تعمل [[merge --no-commit]] من غير [[--no-ff]] فميقفش. أو تفتكر إن [[reset --hard]] ليها [[--dry-run]].`
          },
          teach: R`## القاعدة في سطر

**لو الأمر هيمسح حاجة مش في git، معاينته إجبارية.** اللي في git بيترجّع من [[reflog]]؛ اللي مش فيه بيروح للأبد.

---

## ١. [[git clean -nd]]

~~~bash git 2.56
git clean -nd
~~~

~~~text الناتج (اتشغّل فعلًا)
Would remove b.log
Would remove junk/
~~~

والملفات؟

~~~text اتشغّل فعلًا
b.log
junk/:
a.log
~~~

**لسه موجودة.** [[-n]] بترجّع نفس القايمة اللي [[-f]] هتمسحها بالظبط.

| الخيار | بيضيف |
|---|---|
| [[-d]] | الفولدرات اللي مش متتبّعة بكل اللي جواها. من غيرها بيمسح الملفات بس |
| [[-x]] | **اللي في [[.gitignore]] كمان**: يعني [[node_modules]] و [[.env]] و [[dist]] |

و [[-nx]] ضرورية قبل [[-fx]]، لأن دي بتمسح [[node_modules]] و [[.env]].

---

## ٢. [[git rm -n]] و [[git add -n]]

~~~text اتشغّل فعلًا
$ git rm -n f5.txt
rm 'f5.txt'
f5 لسه موجود؟ أيوه

$ git add -n .
add 'b.log'
add 'junk/a.log'
~~~

[[git add -n]] مفيدة قبل [[git add .]] في ريبو مش فاهمه: بتوريك إيه اللي داخل.

---

## ٣. [[merge --no-commit]]: أقوى من المعاينة

~~~bash
git merge --no-commit --no-ff feature
~~~

~~~text الناتج (اتشغّل فعلًا)
Automatic merge went well; stopped before committing as requested
~~~

دي **عملت الدمج فعلًا** بس وقفت قبل الـ commit. يعني تقدر تفتح الملفات وتشوف النتيجة بعينك، مش وصفها.

وبعدها اختيارين:

~~~bash
git commit          # ثبّتها
git merge --abort   # رجّع كل حاجة
~~~

~~~text بعد abort (اتشغّل فعلًا)
(git status --porcelain فاضي — الشجرة رجعت زي ما كانت)
~~~

> [[--no-ff]] مهمة معاها: من غيرها، لو الدمج fast-forward مفيش commit أصلًا، فـ [[--no-commit]] مالهاش معنى.

---

## ٤. الأسماء مش موحّدة

| الأمر | وضع المعاينة |
|---|---|
| [[clean]] و [[rm]] و [[add]] و [[mv]] و [[push]] | [[-n]] أو [[--dry-run]]، والاتنين نفس الحاجة |
| [[fetch]] و [[commit]] | [[--dry-run]] مكتوبة كاملة بس، لأن [[-n]] عندهم ليها معنى تاني |
| [[merge]] | [[--no-commit --no-ff]]: بيدمج في ملفاتك ويقف قبل الـ commit، و [[git merge --abort]] بيرجّعك |
| [[apply]] | [[--check]] بيقول الـ patch هيركب ولا لأ، و [[--stat]] بيعرض الملفات وعدد السطور |

> **[[-n]] مش دايمًا معاينة.** [[git commit -n]] معناها [[--no-verify]]: بيعمل الـ commit وينط الـ hooks. و [[git fetch -n]] معناها [[--no-tags]]. و [[git cherry-pick -n]] بيغيّر ملفاتك وميعملش commit. اكتب [[--dry-run]] كاملة، فلو الأمر مبيعرفهاش هيرفض بدل ما ينفّذ.

ولما تشك: [[git <أمر> -h | grep -i dry]].

---

## ٥. واللي مالهاش معاينة

| الأمر | بتجرّبه إزاي |
|---|---|
| [[reset --hard]] | اعمل [[git branch backup]] الأول، فالـ commits يفضل ليها اسم ترجع له |
| [[rebase]] | جرّبه على فرع مؤقت: [[git switch -c try-rebase]]، ولو عجبك كرّره على فرعك |
| [[checkout -- .]] | شوف [[git diff]] الأول: كل سطر فيه هيضيع، ومالوش رجوع من git |

و [[git reflog]] هي شبكة الأمان لأي حاجة كانت في commit — بتفضل ٩٠ يوم.

---

## ٦. خليها على بُعد حرف

~~~bash
git config --global alias.cleanp "clean -nd"
git config --global alias.pushp  "push --dry-run"
~~~

دلوقتي [[git cleanp]] قبل [[git clean -fd]] مش محتاجة مجهود.

---

## الخلاصة

- [[-n]] بتوصف، و [[--no-commit]] **بتعمل وتوقف** — والتانية أقوى.
- [[clean -nd]] قبل [[clean -fd]]، دايمًا.
- [[-x]] بتشمل [[.gitignore]] — خد بالك.
- [[push --dry-run]] بتكشف مشاكل الصلاحيات بدري.
- اللي مالهوش معاينة: اعمل فرع نسخة الأول.`,
          sol: R`[[clean -nd]] والملفات بعدها، و [[merge --no-commit]] والرجوع — كلهم بناتجهم الحقيقي.`,
          solCode: R`git clean -nd
# Would remove b.log
# Would remove junk/
# والملفات لسه موجودة بعدها

git rm -n f5.txt
# rm 'f5.txt'      <-- والملف لسه موجود

git merge --no-commit --no-ff feature
# Automatic merge went well; stopped before committing as requested
git merge --abort
# والشجرة رجعت زي ما كانت

# (اتشغّل فعلًا على git 2.56.0.windows.3)`,
          ref: [
            { t: "git docs: git clean", url: "https://git-scm.com/docs/git-clean" },
            { t: "git docs: git push", url: "https://git-scm.com/docs/git-push" },
            { t: "git docs: git merge", url: "https://git-scm.com/docs/git-merge" },
            { t: "git docs: git merge-tree", url: "https://git-scm.com/docs/git-merge-tree" },
          ],
          pre: ["git/git <أمر> -h", "git/git clean", "git/git merge"],
          practice: [
            { lvl: 'سريع', t: R`[[-n]] مش معناها «معاينة» في كل الأوامر. خمّن معناها في: [[clean]] و [[push]] و [[commit]] و [[fetch]] و [[merge]] و [[cherry-pick]]. وبعدين اتأكد من [[git <أمر> -h | grep -E '^ +-n']].`, done: R`جدول ٦ صفوف، وعرفت أنهي واحد فيهم بيعمل الحاجة بجد وانت فاكره معاينة.`, sol: R`## الجدول (من [[-h]]، وجرّبناهم)

| الأمر | [[-n]] معناها | غيّر حاجة؟ |
|---|---|---|
| [[clean]] | معاينة | لأ |
| [[push]] | معاينة | لأ |
| [[commit]] | [[--no-verify]]: من غير hooks | **أيوه، عمل commit** |
| [[fetch]] | [[--no-tags]]: من غير tags | أيوه، بيجيب |
| [[merge]] | متطبعش الإحصائية في الآخر | **أيوه، دمج** |
| [[cherry-pick]] | [[--no-commit]] | أيوه، في ملفاتك، من غير commit |

~~~text
$ git commit -n -am 'oops'
[main f21f8e3] oops
 1 file changed, 1 insertion(+), 3 deletions(-)
~~~

[[git commit -n]] أخطرهم: لا بس عمل الـ commit، ده كمان **نطّ** الفحوصات اللي كانت هتوقفك.

## القاعدة

اكتب [[--dry-run]] كاملة. لو الأمر مبيعرفهاش هيقف: [[error: unknown option]]. إنما [[-n]] هتتنفّذ بأي معنى ليها عنده.` },
            { lvl: 'سريع', t: R`ريبو فيه: [[notes.txt]] جديد، وفولدر [[junk/]] جديد، و [[.env]] نسيت تحطه في [[.gitignore]]، و [[a.log]] و [[node_modules/]] متجاهَلين. قبل ما تشغّل، اكتب كل واحدة هتمسح إيه: [[clean -n]] و [[clean -nd]] و [[clean -ndx]] و [[clean -ndX]].`, done: R`توقعك مكتوب، وقارنته بالناتج، وعرفت [[.env]] بيروح مع أنهي.`, sol: R`## الناتج

~~~text
$ git clean -n
Would remove .env
Would remove notes.txt

$ git clean -nd
Would remove .env
Would remove junk/
Would remove notes.txt

$ git clean -ndx
Would remove .env
Would remove a.log
Would remove junk/
Would remove node_modules/
Would remove notes.txt

$ git clean -ndX
Would remove a.log
Would remove node_modules/
~~~

## القراية

- **[[.env]] راح مع أول واحدة.** لأنه مش في [[.gitignore]]، فبالنسبة لـ git ملف جديد زي [[notes.txt]]. ومش في أي commit، فمفيش رجوع.
- **[[-x]] = الجديد + المتجاهَل.** و **[[-X]] = المتجاهَل بس**، ودي المفيدة لإعادة build نضيفة.
- **[[git clean]] من غير [[-n]] ولا [[-f]]** بيرفض: [[clean.requireForce]]. ده حزام الأمان الوحيد، فمتقفلوش.
- **[[git clean -n -fdx]]:** لو كتبت الاتنين، [[-n]] هي اللي بتكسب ومفيش حاجة بتتمسح.` },
            { lvl: 'تطبيق', t: R`زميل شغّل [[git merge --no-commit feat]] عشان «يبص الأول»، ولقى الدمج اتعمل وخلاص، و [[git merge --abort]] قاله [[There is no merge to abort]]. كرّر الموقف، وفسّره، ورجّع الفرع مكانه، وهات طريقتين للمعاينة الصح.`, done: R`الفرع رجع لآخر commit قبل الدمج، وعندك طريقة بتلمس الملفات وبتتلغي، وطريقة مبتلمسش حاجة.`, sol: R`## الموقف

~~~text
$ git merge --no-commit feat
Updating 9eceb70..c840c62
Fast-forward
 f.js | 1 +
$ git merge --abort
fatal: There is no merge to abort (MERGE_HEAD missing).
~~~

## السبب

[[main]] مكانش فيه commits جديدة من ساعة ما [[feat]] اتفرّع. فالدمج مجرد «حرّك الفرع لقدام» (fast-forward): **مفيش merge commit يتعمل**، فـ [[--no-commit]] ملهاش حاجة توقفها.

## الرجوع

~~~bash
git reset --hard ORIG_HEAD
~~~

[[ORIG_HEAD]] هو مكان الفرع قبل آخر أمر حرّكه. (اتأكد إن [[git status]] نضيف الأول، لأن [[--hard]] بيمسح تعديلاتك.)

## المعاينة الصح

~~~bash
git merge --no-commit --no-ff feat        # ١. بيدمج في ملفاتك ويقف، وتلغيه بـ git merge --abort
git merge-tree --write-tree --name-only HEAD feat     # ٢. مبيلمسش أي ملف (git 2.38+)
~~~

~~~text الطريقة الأولى
Automatic merge went well; stopped before committing as requested
~~~

التانية بتطبع هاش النتيجة لو الدمج نضيف، ورقم خروجها ٠. ولو فيه conflict بترجّع ١ وتطبع أسامي الملفات. فتقدر تسأل «هيحصل conflict؟» وانت في نص شغل مفتوح.` },
            { lvl: 'تطبيق', t: R`[[git push --dry-run]] قال تمام، وبعدها [[git push]] بجد اترفض. اعمل معمل (bare repo و clone) وجرّب تلات حالات: زميل رفع قبلك، وفرع مالوش upstream، و hook على السيرفر ([[hooks/pre-receive]] فيه [[exit 1]]). أنهي فيهم الـ dry-run بيمسكها؟`, done: R`جدول ٣ صفوف برقم خروج الـ dry-run في كل حالة، وجملة عن اللي مش بيشوفه.`, sol: R`## الناتج

| الحالة | [[--dry-run]] | مسكها؟ |
|---|---|---|
| زميل رفع قبلك | [[! [rejected] main -> main (fetch first)]]، و rc=1 | أيوه |
| مفيش upstream | [[fatal: The current branch new-branch has no upstream branch.]]، و rc=128 | أيوه |
| hook على السيرفر بيرفض | كل حاجة تمام، و rc=0 | **لأ** |

~~~text الحالة التالتة
$ git push --dry-run; echo dry=$?
   e299e55..f99ce74  main -> main
dry=0
$ git push; echo real=$?
remote: no pushes today
 ! [remote rejected] main -> main (pre-receive hook declined)
real=1
~~~

## ليه

الـ dry-run بيتصل بالسيرفر، ويسأله الفروع عنده واقفة فين، ويقارن **على جهازك**. ومبيبعتش حاجة، فالسيرفر مبيشغّلش فحوصاته. وعلى GitHub نفس الفكرة: حماية الفروع وفحص الأسرار بيشتغلوا لما الـ push يوصل بجد.

**يعني:** الـ dry-run إجابة على «الـ refs هتتحرك إزاي؟»، مش على «السيرفر هيوافق؟».

## وخد بالك من دي

~~~text
$ git push --dry-run --force
 + e299e55...8fcb1b9 main -> main (forced update)
~~~

رقم الخروج ٠، وعلامة [[+]] و **تلات نقط** معناهم إن commit زميلك هيتمسح من الفرع. «نجح» في المعاينة مش معناها «آمن».` },
            { lvl: 'تحدي', t: R`خلّي git يقولك بنفسه: ابني [[who-dry.sh]] بيعدّي على كل أوامر git المبنية جواه، ويطبع اللي عنده [[--dry-run]]، وقدام كل واحد: [[-n]] عنده نفس المعنى، ولا معنى تاني، ولا مش موجودة.`, done: R`عندك قايمة من نسختك، وفيها [[commit]] و [[fetch]] و [[pull]] مكتوب قدامهم [[NO]] ومعنى [[-n]] عندهم.`, sol: R`## الكود

~~~bash who-dry.sh
#!/usr/bin/env bash
# who-dry.sh: which git commands have --dry-run, and does -n mean the same thing there?
git --list-cmds=builtins | while read -r c; do
  case $c in *--*) continue ;; esac
  help=$(git "$c" -h 2>&1 </dev/null) || true
  grep -q -- 'dry-run' <<<"$help" || continue
  if grep -qE '^ +-n, --(\[no-\])?dry-run' <<<"$help"; then n=yes
  elif grep -qE '^ +-n[ ,]' <<<"$help"; then n="NO: $(grep -E '^ +-n[ ,]' <<<"$help" | tr -s ' ' | sed 's/^ -n,\{0,1\} //')"
  else n="there is no -n"; fi
  printf '%-14s %s\n' "$c" "$n"
done
~~~

## الناتج

~~~text git 2.56
add            yes
branch         there is no -n
clean          yes
commit         NO: --no-verify bypass pre-commit and commit-msg hooks
fetch          NO: do not fetch all tags (--no-tags)
history        there is no -n
mv             yes
prune          yes
prune-packed   yes
pull           NO: do not show a diffstat at the end of the merge
push           yes
read-tree      yes
reflog         there is no -n
refs           there is no -n
remote         there is no -n
repack         NO: do not run git-update-server-info
rm             yes
send-pack      yes
stage          yes
~~~

على 2.43 القايمة أقصر: مفيهاش [[branch]] و [[history]] و [[refs]] و [[repack]].

## الشرح

- **[[--list-cmds=builtins]] مش [[main]]:** أول نسخة لفّت على كل الأوامر، ووقفت عند [[git citool]]: ده برنامج بشباك، و [[-h]] فتحته بدل ما تطبع. الـ builtins كلهم بيردّوا في الترمنال.
- **[[</dev/null]]:** لو أمر حب يقرا من الكيبورد، ياخد «مفيش» بدل ما ياكل باقي القايمة من اللوب.
- **[[|| true]] بعد [[-h]]:** رقم الخروج ١٢٩ على النسخ الأقدم، ومش مهم هنا.
- **[[reflog]] و [[remote]]:** الـ [[--dry-run]] بتاعهم على أمر فرعي: [[git reflog expire --dry-run]] و [[git remote prune --dry-run]].

لاحظ اللي **مش** في القايمة: [[reset]] و [[checkout]] و [[restore]] و [[rebase]] و [[merge]]. ودول بالظبط مشروع [[git-preview]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo a > app; echo '*.log' > .gitignore; git add .; git commit -qm first
echo n > notes.txt; echo l > a.log; mkdir junk; echo j > junk/j
git clean -n -fdx | LC_ALL=C sort; ls notes.txt
git clean -ndX
echo b >> app; git commit -q -n -am oops; echo "commit -n made: $(git log -1 --format=%s)"
rm -rf junk notes.txt; git switch -q -c feat; echo f > f; git add .; git commit -qm f; git switch -q main
git merge --no-commit feat > /dev/null; git merge --abort 2>&1 | grep -o 'no merge to abort'
git reset -q --hard ORIG_HEAD; git log -1 --format=%s
git merge --no-commit --no-ff feat | grep -o 'stopped before committing'; git merge --abort; git status --short | wc -l | tr -d ' '`, expect: [R`Would remove a.log`, R`Would remove junk/`, R`notes.txt`, R`commit -n made: oops`, R`no merge to abort`, R`oops`, R`stopped before committing`, R`0`] },
          ],
        },

        {
          cmd: "git بيقترح عليك الأمر",
          title: "اقرا الرسالة بدل ما تنسخها في جوجل",
          learn: R`تقرا رسائل git اللي فيها الحل مكتوب، و [[git status]] كبوصلة.`,
          out: R`تحل أغلب مشاكل git من الرسالة نفسها.`,
          use: {
            prog: R`رسالة الخطأ جزء من واجهة البرنامج. و git من أحسن الأمثلة: بيقولك المشكلة **والأمر اللي يحلها**.`,
            work: R`نسخ الرسالة في جوجل بياخد دقيقة. وقرايتها بتاخد عشر ثواني، والإجابة فيها.`,
            cs: R`الـ affordance: النظام الكويس بيوريك اللي تقدر تعمله في اللحظة دي، مش بيسيبك تخمّن.`,
          },
          desc: R`git من أكتر الأدوات اللي بتكتب رسائل مفيدة. المشكلة إن الناس بتنسخها في جوجل بدل ما تقراها.

وأهم أمر فيها مش رسالة خطأ أصلًا — ده [[git status]]. هو مش بيقولك الحالة بس، ده بيقولك **الأوامر المتاحة من اللحظة دي**:

«use "git restore --staged <file>..." to unstage»
«use "git restore <file>..." to discard changes in working directory»
«use "git push" to publish your local commits»

يعني [[git status]] بوصلة: بيقولك انت فين، وتقدر تروح فين، وبأي أمر.

ونفس الحاجة في رسائل الأخطاء:

لما تعمل [[git push]] على فرع جديد: «use git push --set-upstream origin <branch>» — الأمر كامل، انسخه ونفّذه.
لما يحصل conflict: «fix conflicts and run git commit» أو «use git merge --abort».
لما تعمل [[git pull]] والفروع متباعدة: بيقترح عليك [[--rebase]] أو [[--no-rebase]] وبيقولك إزاي تثبّت الاختيار.
ولما تكتب أمر غلط: «The most similar command is...».

والقاعدة: **اقرا آخر تلات سطور الأول**. git بيحط الاقتراح في الآخر عادة.`,
          example: R`# البوصلة
git status

# والنسخة اللي للسكربتات
git status --porcelain

# المختصرة
git status --short

# ولو كتبت أمر غلط
git stats`,
          lines: [
            R`الحالة + **الأوامر المتاحة دلوقتي**. اقرا السطور اللي فيها [[use "git ..."]].`,
            R`نفس المعلومة بشكل ثابت للسكربتات. فاضي = الشجرة نضيفة.`,
            R`شكل مختصر للبني آدم: حرفين وبعدين اسم الملف.`,
            R`git بيقترح الأمر الأقرب.`,
          ],
          try: R`عدّل ملف من غير ما تعمل [[add]]، وشغّل [[git status]] واقرا السطور اللي بتبدأ بـ [[(use ...)]]. وبعدين اعمل [[add]] وشغّل تاني وشوف الاقتراحات اتغيّرت.`,
          mac: ["both", R`الرسائل والاقتراحات واحدة في الأنظمة التلاتة.`],
          deep: {
            why: R`الوقت اللي بيضيع في جوجل أطول من الوقت اللي بتاخده قراية الرسالة. وفي نص الحالات، الرسالة فيها الأمر جاهز للنسخ.`,
            how: R`[[git status]] بيعرض تلات حاجات: الفرع وعلاقته بالـ remote، والملفات في الـ index، والملفات في شجرة العمل. وجنب كل قسم بيحط الأمر اللي بيتعامل معاه.

والرسائل دي اتغيّرت مع الوقت لتبقى أوضح: زمان كان بيقول [[git reset HEAD <file>]]، ودلوقتي بيقول [[git restore --staged <file>]]. وده بالظبط السبب اللي يخلي قراية ناتج [[git status]] في سكربت فكرة وحشة — الناتج ده **مصمَّم ليتغيّر**.

[[git status --porcelain]] بترجّع سطرين حرف لكل ملف: الأول حالة الـ index والتاني حالة شجرة العمل. [[??]] يعني مش متتبّع، و [[M ]] يعني معدّل ومضاف، و [[ M]] يعني معدّل ومش مضاف.

وفيه [[--porcelain=v2]] بتدّي تفاصيل أكتر بشكل ثابت كمان.

والاقتراح بتاع الأمر الغلط بيتحكم فيه [[help.autocorrect]]. لو حطيتها رقم (زي [[10]] يعني ثانية)، git **هينفّذ** الأمر الأقرب لوحده بعد المهلة دي. ومع [[prompt]] بيسألك. القيمة الافتراضية [[0]]: بيقترح بس.

وفيه مجموعة إعدادات [[advice.*]] بتتحكم في الرسائل الإرشادية (٥٠ إعداد في 2.56، وتشوفهم بـ [[git help -c | grep advice]]). ولو قفلتها (ناس بتعمل كده عشان الناتج يبقى أقصر)، بتخسر الاقتراحات دي.`,
            when: R`كل مرة git يقول حاجة. خصوصًا لو انت مستعجل.`,
            mistakes: R`تنسخ الرسالة في جوجل من غير ما تقراها للآخر. أو تقرا ناتج [[git status]] في سكربت. أو تقفل [[advice.*]] وتخسر الاقتراحات. أو تحط [[help.autocorrect]] برقم وتلاقي git بينفّذ أوامر مش قصدك.`
          },
          teach: R`## [[git status]] مش بيقول الحالة — ده بيقول اللي تقدر تعمله

~~~text نموذج من الناتج
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        modified:   app.js

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   README.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        notes.txt
~~~

**كل قسم جنبه الأمر بتاعه.** ده مش ناتج — ده قايمة خيارات.

---

## ١. اقرا آخر تلات سطور الأول

git بيحط الاقتراح في الآخر عادة:

| الموقف | اللي git بيقوله |
|---|---|
| push لفرع جديد | [[use git push --set-upstream origin <branch>]] |
| conflict | [[fix conflicts and run git commit]] |
| pull والفروع متباعدة | بيقترح [[--rebase]] أو [[--no-rebase]] ويقولك تثبّتها إزاي |
| أمر غلط | [[The most similar command is...]] |
| detached HEAD | [[use git switch -c <new-branch-name>]] |

في نص الحالات، الأمر **جاهز للنسخ**.

---

## ٢. تلات صور لنفس المعلومة

~~~bash
git status              # للبني آدم، طويل وفيه اقتراحات
git status --short      # للبني آدم، مختصر
git status --porcelain  # للسكربتات، ثابت
~~~

~~~text --short و --porcelain شكلهم واحد
?? dirty.txt
 M README.md
M  app.js
~~~

حرفين لكل ملف: **الأول** حالة الـ index، و**التاني** حالة شجرة العمل.

| الرمز | معناه |
|---|---|
| [[??]] | ملف جديد git لسه مش متتبّعه، ومش هيدخل في الـ commit |
| [[M ]] | معدّل **ومضاف**: التعديل هيدخل في الـ commit الجاي |
| [[ M]] | معدّل **ومش مضاف**: لسه محتاج [[git add]] |
| [[A ]] | ملف جديد اتعمل له [[git add]] وهيدخل لأول مرة |

> الفرق بين [[--short]] و [[--porcelain]] إن التانية **مضمونة متتغيّرش** بين النسخ. شكلهم واحد دلوقتي، بس واحدة بس منهم تعهّد.

---

## ٣. ليه متقراش [[git status]] في سكربت

رسائل [[git status]] **مصمَّمة تتغيّر** عشان تبقى أوضح:

~~~text زمان
(use "git reset HEAD <file>..." to unstage)
~~~

~~~text دلوقتي
(use "git restore --staged <file>..." to unstage)
~~~

السكربت اللي كان بيدوّر على [[git reset HEAD]] اتكسر. والسكربت اللي كان بيستخدم [[--porcelain]] لأ.

---

## ٤. الاقتراح لما تغلط في الاسم

~~~bash
git stats
~~~

~~~text
git: 'stats' is not a git command. See 'git --help'.

The most similar command is
        status
~~~

~~~bash وتقدر تخليه ينفّذها لوحده
git config --global help.autocorrect 10     # بعد ثانية
git config --global help.autocorrect prompt # يسألك
~~~

> [[prompt]] محتاج ترمنال حقيقي: في سكربت أو CI بيتصرّف كأن مفيش اقتراح. و [[10]] يعني **عشرة أعشار الثانية**. والافتراضي [[0]]: بيقترح بس ومش بينفّذ. خلّيها [[prompt]] لو عايز راحة من غير مفاجآت.

---

## ٥. ومتقفلش النصايح

فيه إعدادات [[advice.*]] بتتحكم في الرسائل الإرشادية. ناس بتقفلها عشان الناتج يبقى أقصر — وبتخسر بيها الاقتراحات اللي بتحل المشاكل.

---

## الخلاصة

- [[git status]] قايمة خيارات، مش تقرير حالة.
- اقرا **آخر تلات سطور** الأول.
- [[--porcelain]] للسكربتات، [[--short]] لعينك.
- ناتج [[git status]] العادي مصمَّم يتغيّر — متبنيش عليه.
- [[help.autocorrect prompt]] مفيدة؛ الرقم خطر.`,
          sol: R`الصور التلاتة لناتج [[git status]]، وإزاي تقرا الحرفين.`,
          solCode: R`git status --short
# ?? dirty.txt      مش متتبّع
#  M README.md      معدّل ومش مضاف
# M  app.js         معدّل ومضاف

# والحرفين: الأول حالة الـ index، والتاني حالة شجرة العمل.
# و --porcelain شكلها زي --short بالظبط، بس هي الوحيدة
# المضمونة إنها متتغيّرش بين نسخ git — فهي اللي تستخدمها في سكربت.`,
          ref: [
            { t: "git docs: git status", url: "https://git-scm.com/docs/git-status" },
            { t: "git docs: git config (help.autoCorrect و advice)", url: "https://git-scm.com/docs/git-config" },
          ],
          pre: ["git/git status", "git/git remote / push / pull"],
          practice: [
            { lvl: 'سريع', t: R`اقرا من غير ما تشغّل: [[ M README.md]] و [[MM app.js]] و [[ D gone.js]] و [[R  old.js -> new.js]] و [[?? "my notes.txt"]]. لكل سطر: إيه اللي حصل، وإيه اللي هيدخل الـ commit الجاي لو كتبت [[git commit]] دلوقتي؟`, done: R`خمس إجابات، وبعدين عملت الحالات دي في ريبو تجريبي و [[git status --short]] طابق.`, sol: R`## الإجابة

| السطر | حصل إيه | هيدخل الـ commit؟ |
|---|---|---|
| [[ M README.md]] | متعدّل على القرص، ومعملتلوش add | لأ |
| [[MM app.js]] | عملت add، وبعدها عدّلت تاني | النسخة الأولى بس |
| [[ D gone.js]] | اتمسح من القرص، ومتسجّلش | لأ |
| [[R  old.js -> new.js]] | [[git mv]]: اسمه اتغيّر ومتسجّل | أيوه |
| [[?? "my notes.txt"]] | ملف جديد | لأ |

## القاعدة

**العمود الأول = اللي هيدخل الـ commit. العمود التاني = اللي لسه على القرص بس.** مسافة معناها «مفيش حاجة هنا».

[[MM]] أكتر واحدة بتوقّع ناس: الـ commit هينجح، وتعديلك الأخير مش فيه. [[git diff --cached]] بيوريك اللي هيدخل فعلًا.

وعلامات التنصيص حوالين الاسم عشان فيه مسافة. والاسم العربي بيطلع أرقام زي [["\331\205…"]]: [[git config --global core.quotePath false]] بيرجّعه مقروء.` },
            { lvl: 'سريع', t: R`كتبت [[git stats]]. جرّب كل قيمة لـ [[help.autocorrect]] من غير ما تغيّر إعداداتك ([[git -c help.autocorrect=… stats]]): [[10]] و [[prompt]] و [[never]] و [[immediate]]. أنهي واحدة تنفع على جهازك، وأنهي متنفعش في سكربت؟`, done: R`أربع نتايج، واختيارك مكتوب بسببه.`, sol: R`## الناتج

| القيمة | اللي حصل |
|---|---|
| من غير حاجة | بيقترح [[status]]، وميشغّلوش |
| [[10]] | [[Continuing in 1.0 seconds, assuming that you meant 'status'.]] وبعدها اتنفّذ |
| [[immediate]] | اتنفّذ على طول، من غير مهلة |
| [[prompt]] | بيسأل [[Run 'status' instead [y/N]?]] |
| [[never]] | مبيقترحش أصلًا: سطر [[is not a git command]] بس |

## الاختيار

- **على جهازك: [[prompt]].** بتكسب إنك متكتبش الأمر تاني، وانت اللي بتوافق.
- **[[immediate]] والأرقام: لأ.** git بيخمّن. و [[git rebse main]] هتبقى [[rebase]] فعلًا، بس في يوم هيختار أمر بيغيّر حاجة وانت كنت تقصد غيره.
- **في سكربت أو CI:** الأمر الغلط لازم يقف. الافتراضي بيقف، و [[prompt]] من غير ترمنال بيقف كمان (جرّبناها: رقم الخروج ١).

**فرق نسخ:** [[show]] كقيمة مكتوبة شغالة على 2.56، وعلى 2.43 بتقف بـ [[bad numeric config value]]. و [[1]] كانت عُشر ثانية وبقت «على طول».` },
            { lvl: 'تطبيق', t: R`اعمل الأربع مواقف دي في معمل، وحل كل واحد من الرسالة بس، من غير بحث: (١) push لفرع جديد، (٢) merge فيه conflict، (٣) [[git pull]] والفرعين متباعدين، (٤) [[git branch -d]] لفرع متدمجش. لكل واحد: انسخ السطر اللي فيه الحل.`, done: R`أربع سطور من رسايل git نفسها، والأربع مواقف اتحلّوا.`, sol: R`## المعمل

~~~bash
git init -q --bare o.git; git clone -q o.git shop; cd shop
echo a > app.js; git add .; git commit -qm one; git push -q -u origin main
git switch -qc feat; echo F > app.js; git commit -qam f
~~~

## السطر اللي فيه الحل

| الموقف | من الرسالة |
|---|---|
| [[git push]] | [[git push --set-upstream origin feat]] |
| conflict ثم [[git status]] | [[(fix conflicts and run "git commit")]] و [[(use "git merge --abort" to abort the merge)]] |
| [[git pull]] | [[git config pull.rebase true   # rebase]]، أو مرة واحدة [[--rebase]] |
| [[git branch -d feat]] | [[If you are sure you want to delete it, run 'git branch -D feat']] |

## اللي تاخد بالك منه

- **رسالة الـ conflict نفسها قصيرة:** [[Automatic merge failed; fix conflicts and then commit the result.]] الأوامر في [[git status]] اللي بعدها. فكل ما تتوه: [[git status]].
- **الرسالة بتقول «ممكن»، مش «المفروض».** [[git branch -D]] هيمسح commits محدش تاني عنده. «If you are sure» هي الجزء المهم.
- **[[git pull]] بيدّيك تلات اختيارات:** merge أو rebase أو ff-only. دي سياسة فريق، فاسأل مرة وثبّتها بـ [[git config]].` },
            { lvl: 'تطبيق', t: R`صلّح السكربت ده: [[git status --short | awk '{print $2}' | xargs rm]] المفروض يمسح الملفات الجديدة بس. جرّبه (من غير [[rm]]) على ريبو فيه: ملف متعدّل، وملف اتغيّر اسمه، و [[my notes.txt]]، وملف اسمه عربي. وبعدين اكتب [[changes.sh]] بيعدّ ويعرض كل نوع صح.`, done: R`عرفت كام ملف غلط كان هيتمسح، ونسختك بتطبع الاسم العربي واللي فيه مسافة سليمين، والملف اللي اتغيّر اسمه سطر واحد.`, sol: R`## القديم كان هيمسح إيه

~~~text git status --short | awk '{print $2}'
README.md
app.js
gone.js
old.js
"my
"\331\205\331\204\331\201.txt"
~~~

[[README.md]] و [[app.js]]: **شغلك المتعدّل**. والملفين الجداد نفسهم أساميهم طلعت غلط، فمش هيتمسحوا. السكربت بيعمل عكس المطلوب بالظبط.

(للمسح أصلًا: [[git clean]]، ومعاينته قبله.)

## الصح

~~~bash changes.sh
#!/usr/bin/env bash
# changes.sh: count and list what changed, safe for any file name
set -euo pipefail
new=0 staged=0 edited=0
while IFS= read -r -d '' line; do
  x=$__{line:0:1} y=$__{line:1:1} file=$__{line:3} old=
  case $x$y in *R* | *C*) IFS= read -r -d '' old ;; esac      # renames send the old name as a second record
  if [ "$x$y" = '??' ]; then new=$((new + 1)); echo "new:     $file"; continue; fi
  if [ "$x" != ' ' ]; then staged=$((staged + 1)); echo "staged:  $__{old:+$old -> }$file"; fi
  if [ "$y" != ' ' ]; then edited=$((edited + 1)); echo "edited:  $file"; fi
done < <(git status --porcelain -z)
echo "new=$new staged=$staged edited=$edited"
~~~

~~~text
edited:  README.md
staged:  app.js
edited:  app.js
edited:  gone.js
staged:  old.js -> new.js
new:     my notes.txt
new:     ملف.txt
new=2 staged=2 edited=3
~~~

## الشرح

- **[[--porcelain -z]]:** كل سجل بينتهي بحرف صفر، ومفيش تنصيص ولا أرقام بدل العربي. الصفر هو الحرف الوحيد اللي مستحيل يكون في اسم ملف.
- **[[$__{line:0:1}]] و [[$__{line:1:1}]]:** الحرفين. و [[$__{line:3}]] الاسم كله من بعد المسافة، بكل اللي فيه.
- **الملف اللي اتغيّر اسمه بيبعت سجلين:** الاسم الجديد، وبعده القديم في سجل لوحده. لو نسيت تقرا التاني، هيتحسب ملف تاني ويلخبط كل اللي بعده.
- **[[MM]] بيطلع مرتين:** مرة staged ومرة edited. ودي الحقيقة: فيه نسختين مختلفتين.` },
            { lvl: 'تحدي', t: R`ابني [[hint.sh git <أمر>…]]: بيشغّل الأمر، ولو فشل و git كتب أمر **واحد** كامل كحل، يعرضه ويسأل [[y/N]]. ومينفعش يشغّل حاجة فيها [[<placeholder>]] أو [[;]] أو تنصيص.`, done: R`[[hint.sh git push]] على فرع جديد بيعرض [[git push --set-upstream origin …]] وبعد [[y]] الفرع بيترفع، ومع [[n]] رقم الخروج زي الأصلي، وأمر مفيش له اقتراح مبيسألش.`, sol: R`## الكود

~~~bash hint.sh
#!/usr/bin/env bash
# hint.sh git ARGS...: run the command; if it fails and git suggests one command, offer to run it
set -uo pipefail
[ "$__{1:-}" = git ] || { echo "usage: hint.sh git ARGS..." >&2; exit 2; }
out=$(LC_ALL=C "$@" 2>&1); rc=$?
printf '%s\n' "$out"
[ "$rc" -ne 0 ] || exit 0
# a line that is only a command: "    git push --set-upstream origin x"
next=$(grep -E '^[[:space:]]+git [a-z]' <<<"$out" | sed 's/^[[:space:]]*//' | sort -u)
[ "$(grep -c . <<<"$next")" = 1 ] || exit "$rc"           # none, or more than one: you choose
case $next in *[!A-Za-z0-9\ ./_=@:-]*) exit "$rc" ;; esac   # <placeholders>, quotes, ; or |
read -r -a cmd <<<"$next"
read -r -p "run: $next ? [y/N] " a || a=n
[ "$a" = y ] || exit "$rc"
"$__{cmd[@]}"
~~~

## الناتج

~~~text
$ hint.sh git push
fatal: The current branch new-branch has no upstream branch.
To push the current branch and set the remote as upstream, use

    git push --set-upstream origin new-branch
...
run: git push --set-upstream origin new-branch ? [y/N] y
 * [new branch]      new-branch -> new-branch
branch 'new-branch' set up to track 'origin/new-branch'.

$ hint.sh git switch nope; echo rc=$?
fatal: invalid reference: nope
rc=128
~~~

## الشرح

- **[[LC_ALL=C]]:** الرسايل بالإنجليزي مهما كانت لغة الجهاز. قراية رسالة بني آدم في سكربت دايمًا هشّة، فأقل حاجة ثبّت لغتها.
- **سطر فيه أمر بس:** النمط بيطلب مسافات في أول السطر وبعدها [[git]] على طول، فبيمسك السطر اللي git كاتبه لوحده للنسخ، مش [[(use "git add…")]].
- **واحد بالظبط:** [[git pull]] بيقترح تلاتة، وده قرار بتاعك.
- **القايمة المسموحة:** [[*[!A-Za-z0-9\ ./_=@:-]*]] معناها «لو فيه أي حرف غير دول، سيبه». المنع بالقايمة السودا بينسى حاجة دايمًا.
- **من غير [[eval]]:** [[read -r -a cmd]] بيقسم على المسافات وبس، و [["$__{cmd[@]}"]] بيشغّله كـ arguments. فمفيش حاجة في اسم الفرع هتتنفّذ كأمر.
- **والأمر الأصلي فشل؟** رقم خروجه هو اللي بيرجع، فالسكربت ينفع جوه سكربت تاني.

**حدوده:** الناتج بيتجمّع وبعدين يتطبع، فمش مناسب لأمر بيفتح محرر أو بيسأل باسوورد.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare -b main o.git; git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false; git remote add origin ../o.git
export LC_ALL=C
echo a > app; echo b > old; git add .; git commit -qm one
git push 2>&1 | grep -o 'git push --set-upstream origin main'
git stats 2>&1 | tail -1 | tr -d '\t '
git -c help.autocorrect=immediate stats 2> /dev/null | head -1
echo 1 >> app; git add app; echo 2 >> app; git mv old new; echo n > 'my notes'
git status --porcelain -z | tr '\0' '|'; echo
git -c advice.statusHints=false status | grep -c '(use' || true`, expect: [R`git push --set-upstream origin main`, R`status`, R`On branch main`, R`MM app|R  new|old|?? my notes|`, R`0`] },
          ],
        }
      ]
    }
]);
