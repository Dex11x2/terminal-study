// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "الـ commit بالحتة، والشغل اللي بيتنقل كملف",
      l: 2,
      time: R`حوالي ٨ ساعات (٨ دروس على نفس ريبو المعمل، و ٦ مشاريع بحلولها)`,
      n: R`تختار اللي يدخل الـ commit بالسطر مش بالملف، وترجّع حتة من غير ما تضيّع الباقي، وتركن شغلك وتختبر المتجهّز لوحده، وتنقل التعديلات والـ commits كملفات لجهاز مبيوصلش للريبو`,
      goal: [
        R`تشيل ملف من git من غير ما تمسحه من الديسك، وتغيّر اسم ملف من غير ما تاريخه ينقطع.`,
        R`تقرا أي diff في ثواني: الكلمة اللي اتغيّرت بس، ومن غير دوشة المسافات والنقل.`,
        R`تطلّع commitين نضاف من ملف واحد فيه إصلاح وميزة وسطور طباعة مؤقتة.`,
        R`ترمي حتة من تعديلك وتسيب الباقي، وتعرف أنهي أمر فيهم مالوش رجعة.`,
        R`تشغّل الاختبارات على اللي داخل الـ commit بس، وترجّع stash اتمسح بالغلط.`,
        R`تبعت تعديل كملف ويتطبّق صح، وتعرف سبب الرفض من رسالته.`,
        R`تنقل commits باسم أصحابها بـ [[git am]]، وتحدّث سيرفر مالوش نت بـ [[git bundle]].`,
      ],
      use: {
        work: R`الـ commit النضيف بيتراجع في دقيقة، وبيترجّع فيه لوحده لو طلع غلط. واللي بيعمل [[git add .]] دايمًا بيرفع معاه ملف مؤقت كل أسبوع. والنص التاني من الوحدة بتحتاجه يوم ما السيرفر ميوصلش لـ GitHub، أو زميل مالوش صلاحية.`,
        cs: R`الـ index مش «قايمة ملفات»، ده نسخة تالتة كاملة من المشروع، بين آخر commit والديسك. كل أوامر الوحدة بتنقل حتت بين التلاتة. والـ patch هو فرق بين نسختين مكتوب كنص، والـ bundle هو الـ objects نفسها في ملف.`,
        prog: R`هتكتب hook بيمنع سطور الطباعة، ونسخة احتياطية لشغلك قبل أي أمر خطير، وأداة بتنقل تحديثات لسيرفر معزول، وأداة Python بتحفظ تعديلاتك على مكتبة خارجية ومعاها اختباراتها.`,
      },
      lab: R`mkdir -p ~/lab/gitpatch && cd ~/lab/gitpatch
# make.sh: نفس سكربت الوحدة اللي فاتت (أول درس في «اقرا التاريخ»). احفظه هنا
# mix.sh: في درس «git diff --word-diff». احفظه هنا هو كمان
sh make.sh && cd shop
# على الماك: أي sed -i في الوحدة اكتبها sed -i ''  ، و sha256sum لو مش عندك: shasum -a 256`,
      pre: [
        { to: "git/commit لملفاتك بس", why: R`الفرق بين الـ index والديسك، اللي كل الوحدة مبنية عليه` },
        { to: "git/git stash", why: R`أساس الـ stash، وهنا بنكمّل عليه` },
        { to: "git/HEAD~2 و @{u} و commit:file", why: R`منه ريبو المعمل [[shop]]` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[no-debug.sh]]: hook بيمنع سطور الطباعة المؤقتة`, what: R`سكربت بيبص على السطور **الداخلة في الـ commit بس**، ويقف لو فيها [[console.log(]] أو [[debugger]] أو علامتك [[[temp]]]، ويقولك الملف ورقم السطر. وتركّبه [[pre-commit]] فيشتغل لوحده. من درسين «git add -p» و «git restore -p».`, done: R`بيمسك السطر برقمه الصح ويمنع الـ commit، وبيعدّي لو السطر على الديسك بس ومش متجهّز، وبيشتغل على ملف اسمه عربي وفيه مسافة.`, sol: R`## شكله

بعد [[sh ../mix.sh]] و [[git add -A]]:

~~~text sh no-debug.sh   (رقم الخروج 1)
src/price.js:7:     console.log('[temp] sum', sum)
↑ سطور مؤقتة داخلة الـ commit. شيلها من الـ index: git restore --staged -p
~~~

## الكود

~~~bash no-debug.sh
#!/bin/sh
# no-debug.sh: بيقف لو فيه سطر مؤقت داخل الـ commit الجاي
# رقم الخروج: 0 نضيف، 1 فيه سطور مؤقتة، 2 الفحص نفسه وقع
git rev-parse --git-dir > /dev/null || exit 2
diff=$(git -c core.quotePath=false diff --cached -U0 --no-color --no-ext-diff --src-prefix=a/ --dst-prefix=b/) || exit 2

printf '%s\n' "$diff" | awk '
  /^diff --git /      { inhunk = 0; next }
  /^@@ /              { inhunk = 1; split($3, p, ","); line = substr(p[1], 2) + 0; next }
  !inhunk && /^\+\+\+ / { file = substr($0, 7); sub(/\t$/, "", file); next }
  inhunk && /^\+/     {
    text = substr($0, 2)
    if (index(text, "[temp]") || index(text, "console.log(") || text ~ /^[ \t]*debugger/) {
      print file ":" line ": " text; bad = 1
    }
    line++
  }
  END { exit bad }'
found=$?
[ "$found" -eq 0 ] && exit 0
echo "↑ سطور مؤقتة داخلة الـ commit. شيلها من الـ index: git restore --staged -p" >&2
exit 1
~~~

## ركّبه

~~~bash
cp no-debug.sh .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
git commit -m "feat: shipping"           # بيتمنع، وبيطبع نفس السطرين
git restore --staged -p src/price.js     # e: سيب سطر console.log بعلامته، والباقي حوّل علامته لمسافة
git commit -m "feat: shipping"
~~~

~~~text git commit -q -m 'feat: shipping'; git status -s; git log --oneline -1
 M src/price.js
e7f58b6 feat: shipping
~~~

الـ commit اتعمل، وسطر الطباعة لسه على الديسك معاك.

## الشرح

- **[[git diff --cached]]:** اللي داخل الـ commit. لو كان السكربت بيعمل [[grep]] على الملفات نفسها، كان هيمنعك بسبب سطر مش داخل أصلًا، وكنت هتبطّل تستخدمه.
- **السطور [[+]] بس:** سطر طباعة قديم في الملف، أو سطر **اتمسح**، ميوقفوش.
- **رقم السطر:** من رأس الحتة [[@@ -5,3 +6,9 @@]]. [[split($3, p, ",")]] بياخد [[+6]]، وكل سطر [[+]] بيزوّد واحد. و [[-U0]] بيشيل سطور السياق فالعدّ بسيط.
- **[[inhunk]]:** سطر [[+++ b/file]] أوله [[+]] برضه. من غير العلامة دي كان هيتحسب كود.
- **رقم الخروج ٢:** لو الفحص نفسه وقع، ده مش «نضيف». hook بيرجّع صفر لما يقع أسوأ من مفيش hook.
- **[[core.quotePath=false]]:** من غيرها الاسم العربي بيطلع [[\331\205]].

## حالتين حقيقيتين ورا المشروع

1. **«النضافة» قبل الـ commit بـ [[cp]]:** حد بياخد نسخة من الملف النضيف قبل التجربة ويرجّعها بعدها. شغالة، بس لو صلّحت حاجة وسط التجربة بتضيع مع الرجوع. [[restore -p]] بيشيل السطر ويسيب الإصلاح.
2. **الفحص موجود والكود اترفع برضه:** الأمر كان [[check | grep warning; git commit ...; git push]]. الـ [[;]] بتكمّل مهما حصل، والـ [[grep]] بيرجّع نجاح لما **يلاقي** تحذير. الفحص لازم يبقى هو اللي بيقف: [[check && git commit]]، أو hook زي ده، ومعاه نفس الفحص في الـ CI.

**تتخطاه إمتى؟** [[git commit --no-verify]]، لما السطر مقصود (ملف CLI بيطبع فعلًا). ولو بتكتبها كل يوم، زوّد استثناء للملف في السكربت أحسن. والـ hook مبيتنقلش مع الـ clone: كل واحد في الفريق بيركّبه عنده.` },
        { lvl: 'صغير', t: R`[[backup-work.sh]] و [[restore-work.sh]]: نسخة قبل أي أمر خطير`, what: R`سكربت بيحفظ كل اللي متعملوش commit (المتجهّز، والمتعدّل، والملفات الجديدة) في فولدر برة الريبو، والتاني بيرجّعه زي ما كان بالظبط، حتى التقسيمة بين المتجهّز وغيره. تشغّله قبل [[git reset --hard]] أو [[git clean]]. من درسين «git diff > x.patch» و «git stash».`, done: R`بعد [[git reset --hard]] و [[git clean -fd]]، الاسترجاع بيطلّع نفس [[git status -s]] ونفس الـ diffين حرف بحرف، ومعاهم ملف اسمه فيه مسافة وملف binary.`, sol: R`## شكله

~~~text sh backup-work.sh ../work-1
M  src/coupon.js
 M src/price.js
?? logo.bin
?? new/
?? "notes file.txt"
اتحفظ في: ../work-1
~~~

~~~text ls ../work-1
base.txt
staged.patch
status.txt
unstaged.patch
untracked.tar
untracked.txt
~~~

دلوقتي [[git reset --hard]] و [[git clean -fd]]: كله راح. وبعدين:

~~~text sh restore-work.sh ../work-1
M  src/coupon.js
 M src/price.js
?? logo.bin
?? new/
?? "notes file.txt"
~~~

## الكود

~~~bash backup-work.sh
#!/bin/sh
# backup-work.sh [فولدر]: نسخة من كل اللي متعملوش commit، برة الريبو
set -e
cd "$(git rev-parse --show-toplevel)"
out=$__{1:-../work-$(basename "$PWD")-$(date +%Y%m%d-%H%M%S)}
[ -e "$out" ] && { echo "$out موجود قبل كده" >&2; exit 1; }
mkdir -p "$out"

git rev-parse HEAD           > "$out/base.txt"
git diff --cached --binary   > "$out/staged.patch"
git diff --binary            > "$out/unstaged.patch"
git ls-files -o --exclude-standard > "$out/untracked.txt"
if [ -s "$out/untracked.txt" ]; then
  git ls-files -o --exclude-standard -z | tar --null -T - -cf "$out/untracked.tar"
fi
git status -s                > "$out/status.txt"

if [ ! -s "$out/status.txt" ]; then rm -r "$out"; echo "مفيش حاجة تتحفظ"; exit 0; fi
cat "$out/status.txt"
echo "اتحفظ في: $out"
~~~

~~~bash restore-work.sh
#!/bin/sh
# restore-work.sh <فولدر>: بيرجّع نسخة backup-work.sh على شجرة نضيفة
set -e
[ -f "$1/base.txt" ] || { echo "الاستخدام: sh restore-work.sh <فولدر النسخة>" >&2; exit 2; }
from=$(cd "$1" && pwd)
cd "$(git rev-parse --show-toplevel)"
[ -z "$(git status --porcelain)" ] || { echo "الشجرة مش نضيفة: خلّص اللي فيها الأول" >&2; exit 1; }
[ "$(git rev-parse HEAD)" = "$(cat "$from/base.txt")" ] ||
  echo "تنبيه: النسخة معمولة على $(cut -c1-7 "$from/base.txt") وانت على $(git rev-parse --short HEAD)" >&2

[ ! -s "$from/staged.patch" ]   || git apply --index "$from/staged.patch"
[ ! -s "$from/unstaged.patch" ] || git apply "$from/unstaged.patch"
[ ! -f "$from/untracked.tar" ]  || tar -xf "$from/untracked.tar"
git status -s
~~~

## الشرح

- **ملفين patch مش واحد:** [[diff --cached]] هو HEAD مقابل الـ index، و [[diff]] هو الـ index مقابل الديسك. عشان كده الترتيب في الرجوع مهم: المتجهّز الأول بـ [[--index]]، وبعده الباقي فوقيه.
- **[[--binary]]:** من غيرها الصورة المتعدّلة بتطلع سطر [[Binary files differ]] ومبترجعش.
- **الجديد في [[tar]]:** [[git diff]] مبيشوفوش أصلًا. و [[-z]] مع [[--null]] بيفصلوا الأسامي بحرف مستحيل يبقى في اسم، فالمسافات والعربي آمنين.
- **[[base.txt]]:** الـ patch بيركب على الـ commit اللي اتعمل عليه. لو انت على غيره السكربت بينبّهك وبيجرّب، مش بيسكت.
- **بيرفض يرجّع على شجرة مش نضيفة:** عشان ميخلطش شغلين.

## ليه مش [[git stash -u]] وخلاص؟

الـ stash كويس، والسكربت ده لما:

| | stash | الفولدر |
|---|---|---|
| ملفاتك تفضل مكانها وانت بتاخد النسخة | لأ، بتتشال | أيوه |
| تعيش لو [[.git]] نفسها اتمسحت أو الـ clone اتعاد | لأ | أيوه |
| تتنقل لجهاز تاني | صعب | انسخ الفولدر |

## إمتى تشغّله

قبل كل أمر من دول: [[reset --hard]]، و [[clean -fd]]، و [[checkout -- .]]، و [[restore .]]. دول بيمسحوا شغل **عمره ما كان في git**، فمفيش [[reflog]] هيرجّعه.

وعادة معاه: اكتب [[cd FOLDER && git status]] الأول لوحده، وبص إنت فين، وبعدين الأمر الخطير. لو الـ [[cd]] فشل وكتبت [[;]] بدل [[&&]]، الـ [[reset]] بيتنفذ على ريبو تاني.

~~~text لو الشجرة مش نضيفة (رقم الخروج 1)
الشجرة مش نضيفة: خلّص اللي فيها الأول
~~~` },
        { lvl: 'متوسط', t: R`[[staged-test.sh]]: اختبر اللي داخل الـ commit بس`, what: R`سكربت بياخد أمر الاختبار ويشغّله على نسخة من الـ index في فولدر مؤقت، من غير stash ومن غير ما يلمس ملفاتك. بيمسك أشهر غلطة: «شغال عندي» لأن الملف الجديد على الديسك ومحدش عمله [[add]].`, done: R`في حالة [[rates.js]] الاختبار ناجح على الديسك وواقع في السكربت، وبعد [[git add]] بينجح، و [[git status]] قبل وبعد زي بعض، ومفيش فولدر مؤقت فاضل.`, sol: R`## الحالة

نقلت أكواد الخصم لملف جديد [[rates.js]]، وعملت [[add]] لكل حاجة إلا هو:

~~~js src/rates.js
export const RATES = { SAVE10: 0.10, SAVE20: 0.20 }
~~~

~~~js src/coupon.js
import { RATES } from './rates.js'

export function applyCoupon(sum, code) {
  return sum * (1 - (RATES[code] || 0))
}
~~~

~~~js src/coupon.test.js
import test from 'node:test'
import assert from 'node:assert'
import { applyCoupon } from './coupon.js'

test('SAVE20', () => assert.equal(applyCoupon(100, 'SAVE20'), 80))
~~~

~~~bash
echo '{ "type": "module" }' > package.json
git add src/coupon.js src/coupon.test.js package.json
git status -s
~~~

~~~text git status -s
A  package.json
M  src/coupon.js
A  src/coupon.test.js
?? src/rates.js
~~~

~~~text node --test
ℹ tests 1
ℹ pass 1
ℹ fail 0
~~~

ناجح! والـ commit ده هيقع عند أي حد تاني. السكربت بيقولها:

~~~text sh staged-test.sh node src/coupon.js
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '...\src\rates.js' imported from ...\src\coupon.js
✗ اللي في الـ index واقع (رقم 1)
~~~

~~~text git add src/rates.js && sh staged-test.sh node --test
ℹ tests 1
ℹ pass 1
ℹ fail 0
✓ اللي في الـ index ناجح لوحده
~~~

## الكود

~~~bash staged-test.sh
#!/bin/sh
# staged-test.sh <أمر...>: بيشغّل الاختبارات على اللي في الـ index بس
# شجرة الشغل مبتتلمسش: الـ index بيتنسخ في فولدر مؤقت
[ $# -gt 0 ] || { echo "الاستخدام: sh staged-test.sh <أمر الاختبار>" >&2; exit 2; }
root=$(git rev-parse --show-toplevel) || exit 2
cd "$root" || exit 2
# جوه .git: مش بيظهر في status، و Node بيطلع لفوق ويلاقي node_modules بتاعتك
tmp=$(mktemp -d "$(git rev-parse --absolute-git-dir)/staged.XXXXXX") || exit 2
trap 'rm -rf "$tmp"' EXIT
trap 'exit 130' INT TERM

git checkout-index --all --prefix="$tmp/" || exit 2
unset GIT_DIR GIT_INDEX_FILE GIT_WORK_TREE

cd "$tmp" && "$@"
code=$?
[ $code -eq 0 ] && echo "✓ اللي في الـ index ناجح لوحده" || echo "✗ اللي في الـ index واقع (رقم $code)" >&2
cd "$root"
exit $code
~~~

## الشرح

- **[[git checkout-index --all --prefix]]:** بيكتب كل ملفات الـ index في فولدر تاني. [[/]] في آخر الـ prefix مهمة: من غيرها الأسامي بتلزق في اسم الفولدر.
- **الفولدر جوه [[.git]]:** غلطة حصلت وأنا ببنيه. أول نسخة كانت في [[/tmp]]، و [[import]] لأي مكتبة كان بيقع، لأن Node بيدوّر على [[node_modules]] في الفولدر وكل اللي فوقه، و [[NODE_PATH]] مبيشتغلش مع [[import]]. جوه [[.git]] بيطلع لفوق ويلاقي بتاعتك، ومبيظهرش في [[git status]].
- **[[unset GIT_DIR ...]]:** لما git بيشغّل hook بيحط المتغيرات دي، فأي أمر git جوه الاختبارات كان هيشتغل على الريبو الأصلي.
- **[[trap]]:** بيمسح الفولدر لو نجح، أو وقع، أو ضغطت [[Ctrl+C]].
- **[[code=$?]] على طول بعد الأمر:** أي سطر بينهم، حتى [[echo]]، بيغيّر [[$?]].

## كـ hook

~~~bash .git/hooks/pre-commit
#!/bin/sh
exec sh staged-test.sh npm test
~~~

لو الاختبارات أطول من كام ثانية خليها [[pre-push]]، وإلا الناس هتتعود على [[--no-verify]].

## السكربت ولا [[stash --keep-index]]؟

| | [[stash --keep-index]] | السكربت |
|---|---|---|
| ملفاتك | بتتشال وترجع | متلمستش |
| لو قفلت الترمنال في النص | شغلك على الرف، ولازم تفتكره | مفيش حاجة |
| الـ editor | بيشوف الملفات بتتغيّر | مبيحسش |
| مشروع فيه ملفات كتير | أسرع | بينسخ كل مرة |

**حدوده:** ملفات متجاهَلة الاختبار محتاجها ([[.env.test]]) مش هتبقى هناك. زوّد سطر [[cp]] ليها.` },
        { lvl: 'متوسط', t: R`[[pack.sh]] و [[unpack.sh]]: حدّث سيرفر مالوش نت`, what: R`سكربتين: واحد عندك بيعمل bundle بالجديد من آخر حاجة السيرفر **أكد** إنه استلمها، ومعاه checksum. والتاني على السيرفر بيتأكد من الملف، ويرفض لو فيه تعديل هناك، ويحدّث، ويقولك ترجع إزاي. من درس «git bundle».`, done: R`أول مرة بيبعت التاريخ كله، وبعد [[--ack]] بيبعت الجديد بس (أقل من كيلو)، والملف المقطوع بيتمسك قبل ما يلمس حاجة، والتشغيل مرتين آمن.`, sol: R`## الدورة كاملة

~~~text عندك: sh pack.sh
أول مرة: التاريخ كله
جاهز: ../deploy-1803a03.bundle (4221 بايت)
~~~

~~~bash
scp ../deploy-1803a03.bundle* server:/srv/in/          # أو فلاشة
# على السيرفر، أول مرة بس:
git clone /srv/in/deploy-1803a03.bundle /srv/app
~~~

~~~text عندك: سجّل إنه وصل
$ sh pack.sh --ack 1803a03
اتسجّل: السيرفر عند 1803a03 fix: round total to 2 decimals
~~~

بعد commitين جداد:

~~~text sh pack.sh
915f040 docs: how to test
6279198 feat: SAVE20
جاهز: ../deploy-915f040.bundle (860 بايت)
~~~

~~~text على السيرفر: sh unpack.sh ../srv/deploy-915f040.bundle
915f040 docs: how to test
6279198 feat: SAVE20
قول للجهاز التاني:  sh pack.sh --ack 915f040
للرجوع:             git reset --hard 1803a03
~~~

## الكود

~~~bash pack.sh
#!/bin/sh
# pack.sh            يعمل bundle بالجديد من آخر حاجة وصلت السيرفر
# pack.sh --ack SHA  السيرفر أكد إنه وصل للـ commit ده
set -e
cd "$(git rev-parse --show-toplevel)"
mark=refs/sent/server branch=main

if [ "$1" = --ack ]; then
  git merge-base --is-ancestor "$2" "$branch" || { echo "$2 مش في $branch" >&2; exit 1; }
  git update-ref "$mark" "$(git rev-parse --verify "$2^{commit}")"
  echo "اتسجّل: السيرفر عند $(git log -1 --format='%h %s' "$mark")"
  exit 0
fi

base=$(git rev-parse -q --verify "$mark" || true)
new=$(git rev-parse "$branch")
[ "$base" != "$new" ] || { echo "مفيش جديد: السيرفر عند $(git rev-parse --short "$new")"; exit 0; }
file=deploy-$(git rev-parse --short "$new").bundle
cd ..
if [ -n "$base" ]; then
  git -C "$OLDPWD" log --oneline "$base..$branch"
  git -C "$OLDPWD" bundle create -q "$PWD/$file" "$base..$branch"
else
  echo "أول مرة: التاريخ كله"
  git -C "$OLDPWD" bundle create -q "$PWD/$file" HEAD "$branch"
fi
sha256sum "$file" > "$file.sha256"
echo "جاهز: ../$file ($(wc -c < "$file" | tr -d ' ') بايت)"
~~~

~~~bash unpack.sh
#!/bin/sh
# unpack.sh <ملف.bundle>: على السيرفر، من جوه فولدر المشروع
set -e
[ -f "$1" ] && [ -f "$1.sha256" ] || { echo "محتاج الـ bundle وملف .sha256 جنبه" >&2; exit 2; }
bundle=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
( cd "$(dirname "$bundle")" && sha256sum -c --quiet "$(basename "$bundle").sha256" ) ||
  { echo "الملف اتكسر في النقل: انقله تاني" >&2; exit 1; }

dirty=$(git status --porcelain --untracked-files=no)
[ -z "$dirty" ] || { echo "فيه تعديل على السيرفر نفسه:" >&2; echo "$dirty" >&2; exit 1; }
why=$(git bundle verify "$bundle" 2>&1) || { echo "$why" >&2; exit 1; }

old=$(git rev-parse HEAD)
git pull -q --ff-only "$bundle" main
new=$(git rev-parse HEAD)
[ "$old" != "$new" ] || { echo "مفيش جديد"; exit 0; }
git log --oneline "$old..$new"
echo "قول للجهاز التاني:  sh pack.sh --ack $(git rev-parse --short HEAD)"
echo "للرجوع:             git reset --hard $(git rev-parse --short "$old")"
~~~

## الشرح

- **[[refs/sent/server]]:** ref خاص بيك، لا هو branch ولا tag، فمش بيظهر في [[git branch]] ومبيترفعش. [[git update-ref]] بيكتبه.
- **ليه [[--ack]] منفصل؟** لو السكربت سجّل «اتبعت» أول ما عمل الملف، والفلاشة ضاعت، المرة الجاية هيبعت تكملة لحاجة السيرفر معندوش. اللي بيتسجّل هو **التأكيد**، مش النية. وده نفس مبدأ أي نظام رسايل.
- **[[merge-base --is-ancestor]]:** بيرفض تأكيد بهاش مش في main أصلًا.
- **[[sha256sum -c]] قبل أي حاجة:** [[git bundle verify]] بيقول تمام على ملف مقطوع (اتجرّب في الدرس).
- **على الماك:** لو [[sha256sum]] مش موجود، [[shasum -a 256]] بيطلّع نفس شكل الملف، و [[shasum -a 256 -c]] بيفحصه.
- **بيتأكد من الشجرة قبل الـ pull:** تعديل حد عمله على السيرفر بإيده بيتعرضلك بالاسم، بدل ما تكتشفه من خطأ في النص. ليه بيتجاهل [[untracked]]؟ عشان اللوجات والملفات المرفوعة هناك طبيعية.
- **سطر الرجوع:** بيتطبع **قبل** ما تحتاجه، بالهاش الصح.

## الحالات التانية

~~~text تعديل على السيرفر (رقم الخروج 1)
فيه تعديل على السيرفر نفسه:
 M README.md
~~~

~~~text ملف اتقطع في النقل (رقم الخروج 1)
deploy-915f040.bundle: FAILED
sha256sum: WARNING: 1 computed checksum did NOT match
الملف اتكسر في النقل: انقله تاني
~~~

~~~text نفس الملف مرتين
مفيش جديد
~~~

**مهم:** ده بينقل الكود بس. خطوات البناء وإعادة التشغيل بعدها زي أي deploy. ولو السيرفر بيوصل لـ GitHub، deploy key أبسط من ده كله.` },
        { lvl: 'كبير', t: R`[[patchbox.py]]: تعديلاتك على مكتبة خارجية، وتعيش بعد التحديث`, what: R`مكتبة منسوخة جوه مشروعك ([[vendor/lib]]) وعدّلت فيها سطرين، وكل تحديث بيمسحهم. الأداة بتحفظ كل تعديل كـ patch مترقّم، وبعد ما تحط النسخة الجديدة بترجّعهم، ولو واحد مركبش بتقول ليه ومبتكتبش حاجة. نفس فكرة [[patch-package]]، بس فاهم كل سطر فيها. بـ Python من غير مكتبات، ومعاها اختبارات.`, done: R`[[status]] و [[save]] و [[apply]] شغالين، والتشغيل مرتين مبيغيّرش حاجة، والفشل مبيسيبش نص تعديل، وبتفرّق بين «الكود اتغيّر» و «التعديل بقى جوه المكتبة»، والـ ٩ اختبارات بيعدّوا.`, ext: R`زوّد [[--loose]] بيجرّب [[git apply -C1]] لما الأول يفشل، وبيطبع تحذير إن المكان محتاج مراجعة. وزوّد خطوة في الـ CI تشغّل [[python patchbox.py status]]: لو حد حدّث المكتبة ونسي الـ patches، البناء يقع.`, sol: R`## جرّبها

~~~bash
mkdir money-app && cd money-app && git init -q
mkdir -p vendor/lib
cat > vendor/lib/money.js <<'J'
// tiny-money 1.0.0
const cur = 'EGP'

export function money(n) {
  return n + ' ' + cur
}

export function pct(n) {
  return n * 100 + '%'
}
J
git add . && git commit -qm "vendor: tiny-money 1.0.0"
~~~

عدّل سطر في [[money.js]] ([[n.toFixed(2)]])، واحفظه:

~~~text python patchbox.py save 'two decimals'
اتحفظ 0001-two-decimals.patch. اعمل commit للـ patch والمكتبة مع بعض.
~~~

اعمل commit، وعدّل التاني ([[Math.round(n * 100)]])، و [[save 'round pct']]، و commit.

~~~text python patchbox.py status
✓ 0001-two-decimals.patch
✓ 0002-round-pct.patch
2 من 2 متطبّق
~~~

نزلت 1.1.0 وحطيت ملفاتها مكان القديمة:

~~~text python patchbox.py status   (رقم الخروج 1)
· 0001-two-decimals.patch
· 0002-round-pct.patch
0 من 2 متطبّق
~~~

~~~text python patchbox.py apply
✓ 0001-two-decimals.patch
✓ 0002-round-pct.patch
~~~

## الملفات وترتيب البناء

~~~text
money-app/
  patchbox.py
  test_patchbox.py
  patches/            0001-two-decimals.patch ...
  vendor/lib/         المكتبة (فيها تعديلاتك)
~~~

1. [[git()]]: مكان واحد بيشغّل git ويمسك الخطأ.
2. [[Sandbox]]: نسخة مؤقتة من المكتبة.
3. [[applied_count()]]: كام patch متطبّق.
4. الأوامر التلاتة فوقيهم.

## الكود

~~~python patchbox.py
#!/usr/bin/env python3
"""patchbox: تعديلاتك على مكتبة خارجية، محفوظة كسلسلة patches.

  python patchbox.py status            كل patch متطبّق ولا لأ
  python patchbox.py save <name>       احفظ تعديلك الحالي كـ patch جديد
  python patchbox.py apply             طبّق الناقص (بعد تحديث المكتبة مثلًا)

الخيارات: --dir vendor/lib   --patches patches
رقم الخروج: 0 تمام، 1 فيه patch مش راكب، 2 استخدام غلط
"""
import argparse, os, re, shutil, subprocess, sys, tempfile
from pathlib import Path


class PatchError(Exception):
    pass


def git(*args, cwd, check=True):
    # autocrlf=false: الـ patch يتقارن بالبايتات اللي على الديسك زي ما هي
    run = subprocess.run(["git", "-c", "core.autocrlf=false", *args], cwd=cwd,
                         capture_output=True, text=True, encoding="utf-8", errors="replace")
    if check and run.returncode:
        raise PatchError(run.stderr.strip())
    return run


class Sandbox:
    """نسخة من المكتبة برة أي ريبو: نجرّب فيها، والأصل مبيتلمسش غير لما كله ينجح."""

    def __init__(self, source):
        self.tmp = Path(tempfile.mkdtemp(prefix="patchbox-"))
        self.dir = self.tmp / "lib"
        shutil.copytree(source, self.dir)

    def __enter__(self):
        return self

    def __exit__(self, *_):
        shutil.rmtree(self.tmp, ignore_errors=True)

    def apply(self, patch, reverse=False):
        extra = ["-R"] if reverse else []
        return git("apply", *extra, str(patch), cwd=self.dir, check=False)

    def copy_back(self, target):
        mine = {p.relative_to(self.dir) for p in self.dir.rglob("*") if p.is_file()}
        theirs = {p.relative_to(target) for p in Path(target).rglob("*") if p.is_file()}
        for gone in theirs - mine:
            (target / gone).unlink()
        for name in mine:
            new = (self.dir / name).read_bytes()
            if name not in theirs or (target / name).read_bytes() != new:
                (target / name).parent.mkdir(parents=True, exist_ok=True)
                (target / name).write_bytes(new)


def series(folder):
    return sorted(p.resolve() for p in Path(folder).glob("[0-9]*.patch"))


def applied_count(lib, patches):
    """كام patch من الأول متطبّق؟ بنجرّب نشيلهم من الآخر للأول في نسخة مؤقتة."""
    for count in range(len(patches), 0, -1):
        with Sandbox(lib) as box:
            if all(box.apply(p, reverse=True).returncode == 0 for p in reversed(patches[:count])):
                return count
    return 0


def why(run):
    """أول سبب مفهوم من رسالة git apply."""
    found = re.search(r"patch failed: (.+)", run.stderr)
    return found.group(1) if found else run.stderr.strip().splitlines()[0]


def cmd_status(lib, folder):
    patches = series(folder)
    if not patches:
        print("مفيش patches")
        return 0
    count = applied_count(lib, patches)
    for i, patch in enumerate(patches):
        print(("✓ " if i < count else "· ") + patch.name)
    print(f"{count} من {len(patches)} متطبّق")
    return 0 if count == len(patches) else 1


def cmd_save(lib, folder, name):
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    if not slug:
        raise PatchError("الاسم لازم فيه حروف إنجليزي أو أرقام")
    # -N: الملفات الجديدة كمان تظهر في الـ diff
    git("add", "-N", ".", cwd=lib)
    diff = git("diff", "--relative", "--binary", "--no-color", "--no-ext-diff",
               "--src-prefix=a/", "--dst-prefix=b/", "HEAD", "--", ".", cwd=lib).stdout
    if not diff:
        raise PatchError(f"مفيش تعديل في {lib} بعد آخر commit")
    Path(folder).mkdir(parents=True, exist_ok=True)
    last = max((int(p.name.split("-")[0]) for p in series(folder)), default=0)
    target = Path(folder) / f"{last + 1:04d}-{slug}.patch"
    target.write_bytes(diff.encode("utf-8"))
    print(f"اتحفظ {target.name}. اعمل commit للـ patch والمكتبة مع بعض.")
    return 0


def cmd_apply(lib, folder):
    patches = series(folder)
    count = applied_count(lib, patches)
    if count == len(patches):
        print("كله متطبّق، مفيش حاجة تتعمل")
        return 0
    with Sandbox(lib) as box:
        for patch in patches[count:]:
            run = box.apply(patch)
            if run.returncode == 0:
                print(f"✓ {patch.name}")
                continue
            print(f"✗ {patch.name}: {why(run)}")
            if box.apply(patch, reverse=True).returncode == 0:
                print("  التعديل ده بقى جوه النسخة الجديدة نفسها: امسح الـ patch.")
            else:
                print("  الكود حواليه اتغيّر: عدّل المكتبة بإيدك واحفظه من جديد.")
            print("المكتبة زي ما هي، مفيش حاجة اتكتبت.")
            return 1
        box.copy_back(lib)
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(description="تعديلاتك على مكتبة خارجية كسلسلة patches")
    ap.add_argument("--dir", default="vendor/lib")
    ap.add_argument("--patches", default="patches")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("status")
    sub.add_parser("apply")
    sub.add_parser("save").add_argument("name")
    args = ap.parse_args(argv)

    lib = Path(args.dir)
    if not lib.is_dir():
        print(f"مفيش فولدر {lib}", file=sys.stderr)
        return 2
    # git apply جوه ريبو بيتجاهل المسارات اللي برة الفولدر: نوقف البحث عن .git
    os.environ["GIT_CEILING_DIRECTORIES"] = str(Path(tempfile.gettempdir()).resolve())
    try:
        if args.cmd == "save":
            return cmd_save(lib, args.patches, args.name)
        return {"status": cmd_status, "apply": cmd_apply}[args.cmd](lib, args.patches)
    except PatchError as err:
        print(err, file=sys.stderr)
        return 2


if __name__ == "__main__":
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")
    sys.exit(main())
~~~

~~~python test_patchbox.py
import contextlib, io, os, subprocess, tempfile, unittest
from pathlib import Path
import patchbox

V1 = "export const cur = 'EGP'\n\nexport function money(n) {\n  return n + ' ' + cur\n}\n\nexport function pct(n) {\n  return n * 100 + '%'\n}\n"


class PatchboxTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.back = os.getcwd()
        os.chdir(self.tmp.name)
        self.git("init", "-q", "-b", "main")
        for key, value in {"user.name": "t", "user.email": "t@example.com", "core.autocrlf": "false"}.items():
            self.git("config", key, value)
        self.file = Path("vendor/lib/money.js")
        self.file.parent.mkdir(parents=True)
        self.write(V1)
        self.commit()

    def tearDown(self):
        os.chdir(self.back)
        self.tmp.cleanup()

    def git(self, *args):
        subprocess.run(["git", *args], check=True, capture_output=True)

    def commit(self):
        self.git("add", "-A")
        self.git("commit", "-qm", "x")

    def write(self, text):
        self.file.write_bytes(text.encode())

    def read(self):
        return self.file.read_bytes().decode()

    def run_box(self, *args):
        out = io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            code = patchbox.main(list(args))
        return code, out.getvalue()

    def two_patches(self):
        self.write(self.read().replace("n + ' '", "n.toFixed(2) + ' '"))
        self.assertEqual(self.run_box("save", "Two decimals")[0], 0)
        self.commit()
        self.write(self.read().replace("n * 100 + '%'", "Math.round(n * 100) + '%'"))
        self.assertEqual(self.run_box("save", "round pct")[0], 0)
        self.commit()

    def test_names_are_numbered(self):
        self.two_patches()
        self.assertEqual([p.name for p in patchbox.series("patches")], ["0001-two-decimals.patch", "0002-round-pct.patch"])

    def test_status_all_applied(self):
        self.two_patches()
        code, out = self.run_box("status")
        self.assertEqual(code, 0)
        self.assertIn("2 من 2", out)

    def test_apply_on_clean_library(self):
        self.two_patches()
        patched = self.read()
        self.write(V1)
        self.assertEqual(self.run_box("status")[0], 1)
        self.assertEqual(self.run_box("apply")[0], 0)
        self.assertEqual(self.read(), patched)

    def test_apply_twice_changes_nothing(self):
        self.two_patches()
        patched = self.read()
        code, out = self.run_box("apply")
        self.assertEqual((code, self.read()), (0, patched))
        self.assertIn("مفيش حاجة", out)

    def test_conflict_writes_nothing(self):
        self.two_patches()
        new = V1.replace("n * 100 + '%'", "(n * 100).toFixed(1) + ' %'")
        self.write(new)
        code, out = self.run_box("apply")
        self.assertEqual((code, self.read()), (1, new))
        self.assertIn("0002-round-pct.patch: money.js:", out)

    def test_fix_already_upstream(self):
        self.two_patches()
        self.write(V1.replace("n * 100 + '%'", "Math.round(n * 100) + '%'"))
        code, out = self.run_box("apply")
        self.assertEqual(code, 1)
        self.assertIn("امسح الـ patch", out)

    def test_new_file_is_saved(self):
        Path("vendor/lib/ملف جديد.js").write_text("export {}\n", encoding="utf-8", newline="\n")
        self.assertEqual(self.run_box("save", "new file")[0], 0)
        Path("vendor/lib/ملف جديد.js").unlink()
        self.assertEqual(self.run_box("apply")[0], 0)
        self.assertTrue(Path("vendor/lib/ملف جديد.js").exists())

    def test_nothing_to_save(self):
        code, out = self.run_box("save", "empty")
        self.assertEqual(code, 2)
        self.assertIn("مفيش تعديل", out)

    def test_missing_folder(self):
        self.assertEqual(self.run_box("--dir", "nope", "status")[0], 2)


if __name__ == "__main__":
    unittest.main()
~~~

~~~text python test_patchbox.py
.........
----------------------------------------------------------------------
Ran 9 tests

OK
~~~

على لينكس والماك اكتب [[python3]].

## الشرح

- **إزاي يعرف إن patch متطبّق؟** يجرّب **يشيله**: لو [[git apply -R]] نجح، يبقى موجود. مفيش ملف حالة يتنسى أو يكدب.
- **[[Sandbox]]:** كل التجارب في نسخة مؤقتة، والأصل بيتكتب مرة واحدة لما الكل ينجح. [[git apply]] نفسه ذرّي للـ patch الواحد، بس مش لسلسلة من خمسة.
- **[[GIT_CEILING_DIRECTORIES]]:** بتقول لـ git متدوّرش على ريبو فوق الفولدر ده. من غيرها لو الفولدر المؤقت جوه ريبو، [[git apply]] بيتخطى الملفات في سكوت ويرجّع صفر (الفخ اللي في درس الـ patch).
- **[[git add -N]]:** عشان الملف الجديد يبان في الـ diff.
- **[[--src-prefix]] و [[--dst-prefix]] و [[--no-ext-diff]] و [[--no-color]]:** إعدادات أي حد على جهازه بتغيّر شكل الـ diff. الأداة لازم تطلّع نفس الملف عند الكل.
- **[[core.autocrlf=false]] و [[write_bytes]]:** على ويندوز، من غيرهم الـ patch والملف ممكن يبقى فيهم نهايات سطور مختلفة ومفيش حاجة تركب.

## لما ميركبش

~~~text نسخة 2.0.0 غيّرت نفس المكان (رقم الخروج 1)
✗ 0001-two-decimals.patch: money.js:2
  الكود حواليه اتغيّر: عدّل المكتبة بإيدك واحفظه من جديد.
المكتبة زي ما هي، مفيش حاجة اتكتبت.
~~~

~~~text المؤلف صلّح نفس المشكلة عنده
✓ 0001-two-decimals.patch
✗ 0002-round-pct.patch: money.js:6
  التعديل ده بقى جوه النسخة الجديدة نفسها: امسح الـ patch.
المكتبة زي ما هي، مفيش حاجة اتكتبت.
~~~

الفرق بينهم هو كل الفايدة: الأولى محتاجة شغل منك، والتانية معناها إن تعديلك مبقاش ليه لازمة. وفي الحالة التانية حتى الأول مكتبش، لأن الكل أو لا شيء.

## ليه مش مجرد commit؟

لو عدّلت جوه [[vendor]] وعملت commit، الفرق ضاع وسط ملفات المكتبة. بعد سنة محدش هيعرف إيه بتاعك. مع [[patches/]]، التعديلات قدامك في ملفات بأسامي، وتقدر تبعت نفس الملف للمؤلف كاقتراح.

**الأحسن من كل ده:** التعديل يدخل المكتبة الأصلية. الأداة دي للوقت اللي لحد ما يحصل.` },
        { lvl: 'فكرة', t: R`[[wip.sh]]: كمّل شغلك من جهاز تاني من غير commit مؤقت`, what: R`بدأت في الشغل وهتكمّل في البيت، والكود لسه مش commit. السكربت بيبعت الـ stash لـ GitHub تحت ref خاص باسمك، وتجيبه من الجهاز التاني بنفس التقسيمة. فكرة تزوّدها زي ما تحب: دي نسخة كاملة شغالة منها.`, done: R`[[push]] من جهاز و [[pull]] من التاني رجّعوا نفس [[git status -s]]، ومفيش branch جديد ظهر على GitHub، والرفع لو وقع الشغل بيرجع مكانه.`, sol: R`## شكله

~~~text الجهاز الأول: git status -s
M  src/coupon.js
 M src/price.js
?? todo.txt
~~~

~~~text sh wip.sh push
اتبعت. على الجهاز التاني: sh wip.sh pull
~~~

~~~text الجهاز التاني: sh wip.sh pull
M  src/coupon.js
 M src/price.js
?? todo.txt
راجعه، وبعدين: sh wip.sh drop
~~~

لما تتأكد: [[sh wip.sh drop]].

## الكود

~~~bash wip.sh
#!/bin/sh
# wip.sh push   ابعت الشغل اللي متعملوش commit لـ origin (وشيله من هنا)
# wip.sh pull   هاته على الجهاز ده
# wip.sh drop   امسحه من origin
set -e
name=$(git config user.email | sed 's/@.*//; s/[^A-Za-z0-9._-]/-/g')
[ -n "$name" ] || { echo "اظبط user.email الأول" >&2; exit 2; }
ref=refs/wip/$name

case $1 in
push)
  if git ls-remote --exit-code origin "$ref" >/dev/null; then
    echo "فيه شغل لسه على origin: sh wip.sh pull (أو drop) الأول" >&2; exit 1
  fi
  before=$(git rev-parse -q --verify refs/stash || true)
  git stash push -q -u -m "wip from $(uname -n)"
  [ "$(git rev-parse -q --verify refs/stash || true)" != "$before" ] || { echo "مفيش حاجة تتبعت"; exit 0; }
  git push -q origin "stash@{0}:$ref" || { git stash pop -q --index; echo "الرفع وقع، وشغلك رجع مكانه" >&2; exit 1; }
  git stash drop -q
  echo "اتبعت. على الجهاز التاني: sh wip.sh pull" ;;
pull)
  [ -z "$(git status --porcelain)" ] || { echo "الشجرة هنا مش نضيفة" >&2; exit 1; }
  git fetch -q origin "$ref" || { echo "مفيش شغل متبعت" >&2; exit 1; }
  git stash apply -q --index FETCH_HEAD
  git status -s
  echo "راجعه، وبعدين: sh wip.sh drop" ;;
drop)
  git push -q origin ":$ref"; echo "اتمسح من origin" ;;
*) sed -n '2,4p' "$0" >&2; exit 2 ;;
esac
~~~

## الشرح

- **الـ stash commit عادي:** فينفع يتعمله [[push]] لو اديته اسم: [[stash@{0}:refs/wip/ahmed]]. ومبيظهرش كـ branch لأنه مش تحت [[refs/heads]].
- **[[git stash apply --index FETCH_HEAD]]:** [[apply]] بيقبل أي commit شكله stash، حتى لو مش على الرف.
- **مقارنة [[refs/stash]] قبل وبعد:** [[git stash push]] بيرجّع صفر حتى لو مفيش حاجة تتحفظ. من غير المقارنة كان السكربت هيبعت stash **قديم** مالوش علاقة.
- **لو الرفع وقع:** [[stash pop --index]] بيرجّع كل حاجة مكانها. السكربت اللي بينقل شغل لازم يبقى آمن في النص.
- **[[pull]] مبيمسحش:** بتمسح بإيدك بعد ما تشوف الملفات رجعت.

## حدودها

- أي حد معاه قراية على الريبو يقدر يجيب الـ ref لو عارف اسمه. متحطش أسرار.
- من Git 2.51 فيه [[git stash export]] و [[import]] بيعملوا ده رسمي. السكربت بيشتغل على أي إصدار.

## أفكار تزوّدها

أكتر من شغل في نفس الوقت ([[wip.sh push login]])، وأمر [[list]] بـ [[git ls-remote origin 'refs/wip/*']]، وتنبيه لو اللي على origin أقدم من أسبوع.` },
      ],
      items: [
        {
          cmd: "git mv و git rm --cached و commit -a",
          title: "امسح وانقل وبطّل متابعة: git rm و git mv و add -u و commit -a",
          learn: R`تشيل ملف من git ويفضل على جهازك، وتنقل ملف من غير ما تاريخه يضيع، وتعرف إمتى [[commit -a]] بيوفّر خطوة وإمتى بيوقّعك.`,
          out: R`[[git rm --cached .env]] بيشيل الملف من الـ commits الجاية و [[ls -a]] لسه موريه، و [[git mv]] بيطلع في الـ status سطر واحد أوله [[R]].`,
          desc: R`أي ملف ليه تلات نسخ: اللي على الديسك، واللي في الـ index (اللي هيدخل الـ commit)، واللي في آخر commit. [[git rm]] بيمسح من الديسك والـ index مع بعض، و [[git rm --cached]] من الـ index بس، و [[git mv]] بينقل في الاتنين.

وأشهر سبب تحتاجهم: ملف دخل الريبو بالغلط ([[.env]] أو [[node_modules]])، وزوّدته في [[.gitignore]] ولسه git متابعه. الـ [[.gitignore]] بيمنع الجديد بس، مبيشيلش اللي دخل.`,
          example: R`git rm src/search.js
git rm --cached .env
git rm -r --cached logs
git mv src/price.js src/total.js
git add -u
git commit -a -m "fix: coupon comment"`,
          lines: [
            R`امسح الملف من الديسك ومن الـ index مع بعض. الـ commit الجاي هيسجّل المسح.`,
            R`[[--cached]]: من الـ index بس. الملف بيفضل على جهازك، و git بيبطّل يتابعه.`,
            R`[[-r]]: فولدر كامل. من غيرها git بيرفض.`,
            R`انقل أو غيّر الاسم، وسجّله في الـ index في خطوة واحدة.`,
            R`[[-u]] ([[--update]]): جهّز كل تعديل ومسح في ملفات git **متابعها**، وسيب الجديد.`,
            R`[[-a]]: نفس [[add -u]] على الريبو كله، وبعدها commit، في أمر واحد.`,
          ],
          try: R`على ريبو المعمل: اعمل ملف [[.env]] وسجّله في commit، وبعدين خلّي git يبطّل يتابعه من غير ما يتمسح من جهازك، وميرجعش تاني مع [[git add .]].`,
          sol: R`~~~bash
echo "DB_PASS=123" > .env && git add .env && git commit -m "add env"   # الغلطة
echo .env >> .gitignore
git rm --cached .env
git add .gitignore && git commit -m "chore: stop tracking .env"
ls -a          # .env لسه موجود
git status -s  # فاضي
~~~

الخطوتين لازم مع بعض: [[.gitignore]] لوحده مبيشيلش ملف متابَع، و [[rm --cached]] لوحده بيخلي الملف يرجع مع أول [[git add .]]. ولو فيه باسورد حقيقي: غيّره، لأن النسخة القديمة لسه في التاريخ (القسم ٢).`,
          teach: R`## ١. [[git rm]]: امسح وسجّل

~~~text git rm src/search.js
rm 'src/search.js'
~~~

~~~text git status -s
D  src/search.js
~~~

حرف [[D]] في العمود الأول: المسح جاهز يدخل الـ commit. ولو غيّرت رأيك قبل الـ commit: [[git restore --staged --worktree src/search.js]] بيرجّعه في الاتنين.

طب لو مسحته بإيدك من الـ editor؟ عادي، بس المسح لسه مش في الـ index:

~~~text بعد rm src/coupon.js العادي
 D src/coupon.js
~~~

الـ [[D]] بقت في العمود التاني. [[git add -u]] أو [[git add src/coupon.js]] بيسجّلها. يعني [[git rm]] = [[rm]] + [[git add]].

### git بيحميك

لو الملف فيه تعديل متحفظش في commit:

~~~text git rm src/search.js
error: the following file has local modifications:
    src/search.js
(use --cached to keep the file, or -f to force removal)
~~~

| الخيار | بيعمل إيه |
|---|---|
| [[git rm --cached]] | يشيل من الـ index بس، والملف يفضل على الديسك |
| [[git rm --force]] أو [[-f]] | يمسح حتى لو فيه تعديل متحفظش. التعديل ده بيضيع |
| [[git rm -r]] | يدخل جوه الفولدرات |
| [[git rm -n]] | معاينة: يقول هيمسح إيه من غير ما يمسح |
| [[git rm --ignore-unmatch]] | يخرج بصفر حتى لو الملف مش موجود، للسكربتات |
| [[git rm --quiet]] أو [[-q]] | من غير ما يطبع سطر لكل ملف |

~~~text git rm logs   (فولدر من غير -r)
fatal: not removing 'logs' recursively without -r
~~~

ومع نجمة، حط quotes: [[git rm 'logs/*.log']]. كده git هو اللي بيفسّر النجمة، على الملفات المتابَعة، مش الـ shell.

---

## ٢. [[git rm --cached]]: بطّل تتابعه، ومتمسحوش

الملف [[.env]] دخل commit من زمان، ودلوقتي زوّدته في [[.gitignore]]:

~~~text git status -s بعد ما عدّلت .env
 M .env
?? .gitignore
~~~

لسه متابَع! [[.gitignore]] بيتطبّق على الملفات اللي git **مش** متابعها بس.

~~~text git rm --cached .env
rm '.env'
~~~

~~~text git status -s
D  .env
?? .gitignore
~~~

[[D]] يعني الـ commit الجاي هيقول «اتمسح»، بس [[ls -a]] لسه موريه عندك. وبعد الـ commit، [[git check-ignore -v]] بيقولك مين بيتجاهله:

~~~text git check-ignore -v .env
.gitignore:1:.env	.env
~~~

والعكس موجود: ملف واحد متجاهَل وعايزه يدخل (مثلًا لوج بيوضّح مشكلة). [[git add debug.log]] بيرفض وبيقول [[The following paths are ignored]]، و [[git add --force debug.log]] بيدخّله. ومن بعدها git بيتابعه زي أي ملف. لو هتحتاج كذا ملف كده، زوّد استثناء في [[.gitignore]] أحسن ([[!keep.log]]).

> **خد بالك من حاجتين:** (١) عند زمايلك [[git pull]] هيمسح الملف من أجهزتهم فعلًا، لأن الـ commit بيقول مسح. بلّغهم ياخدوا نسخة. (٢) القيمة القديمة لسه في التاريخ: [[git show HEAD~1:.env]] بيطبعها. لو سر حقيقي، أول خطوة إنك **تغيّره** عند الخدمة، مش إنك تمسحه.

---

## ٣. [[git mv]]: النقل وتغيير الاسم

~~~text git mv src/price.js src/total.js ثم git status -s
R  src/price.js -> src/total.js
~~~

سطر واحد أوله [[R]] (renamed). والحقيقة إن git **مبيسجّلش** نقل أصلًا: بيسجّل «ملف اتمسح وملف اتضاف»، ولما بيعرض بيلاحظ إن المحتوى زي بعضه فيقول rename. فلو نقلت بـ [[mv]] العادي:

~~~text mv src/price.js src/total.js ثم git status -s
 D src/price.js
?? src/total.js
~~~

وبعد [[git add -A]] بيبقى [[R]] زي بالظبط. [[git mv]] راحة، مش شرط.

### الفخ: نقل وتعديل كبير في نفس الـ commit

نقلنا الملف وزوّدنا ٩ سطور على ملف أصله ٧:

~~~text git status -s
D  src/price.js
A  src/total.js
~~~

الشبه نزل عن النص، فبقى «مسح» و «إضافة». و [[git log --follow]] و [[git blame]] ممكن يقفوا هنا. القاعدة: **النقل في commit لوحده، والتعديل في اللي بعده.**

### أخطاء [[git mv]]

~~~text لفولدر مش موجود
fatal: destination directory does not exist, source=src/price.js, destination=libx/price.js
~~~

~~~text لملف موجود
fatal: destination exists, source=src/price.js, destination=src/coupon.js
~~~

الأول اعمله [[mkdir]]. والتاني فكّر قبل [[-f]]: هيكتب فوق الملف.

### ويندوز والماك: تغيير حرف كابيتال

غيّرنا [[README.md]] لـ [[readme.md]] من File Explorer، و [[ls]] بيقول [[readme.md]]:

~~~text git status -s
(فاضي: git مش شايف حاجة)
~~~

نظام الملفات مبيفرّقش بين الحرفين، و [[core.ignorecase]] قيمتها [[true]]. فالاسم القديم هيفضل في الريبو، والموقع على سيرفر Linux يقع بـ «file not found». الحل إنك تقولها لـ git صراحة:

~~~text git mv README.md Readme.md ثم git status -s
R  README.md -> Readme.md
~~~

---

## ٤. تخطّي الـ staging: [[git add -u]] و [[git commit -a]]

عندنا تعديل في [[src/coupon.js]]، و [[src/search.js]] اتمسح، وملف جديد [[new.txt]]:

~~~text git add -u ثم git status -s
M  src/coupon.js
D  src/search.js
?? new.txt
~~~

| الأمر | التعديلات | المسح | الملفات الجديدة |
|---|---|---|---|
| [[git add -u]] أو [[git add --update]] | أيوه | أيوه | لأ |
| [[git add .]] | أيوه | أيوه | أيوه، تحت مكانك |
| [[git add -A]] | أيوه | أيوه | أيوه، في الريبو كله |
| [[git commit -a]] | أيوه | أيوه | لأ |

~~~text git commit -a -m 'fix: coupon comment'
[main 050d25a] fix: coupon comment
 2 files changed, 1 insertion(+), 4 deletions(-)
 delete mode 100644 src/search.js
~~~

[[new.txt]] لسه [[??]]. وده أشهر فخ في [[-a]]: الـ commit عدّى، والملف الجديد اللي الكود بيعمله import مش فيه، فعند غيرك بيقع.

> [[-a]] مناسب لما تكون بصّيت على [[git diff]] وكل اللي فيه حاجة واحدة. لو فيه حاجتين، الدرس الجاي والي بعده.

### خيارات [[git commit]] اللي هتقابلها

| الخيار | بيعمل إيه |
|---|---|
| [[git commit --include]] أو [[-i]] | الـ staged **ومعاه** الملفات دي: [[git commit -i src/price.js]] |
| [[git commit --edit]] أو [[-e]] | يفتح الـ editor على الرسالة حتى لو كتبت [[-m]] |
| [[git commit -v]] | يوريك الـ diff تحت الرسالة وانت بتكتبها، ومبيدخلش فيها |
| [[git commit --allow-empty]] | commit من غير أي تغيير، بيتستخدم لتشغيل الـ CI |
| [[git commit --reset-author]] | مع [[--amend]]: صاحب الـ commit يبقى هويتك الحالية |
| [[git commit -s]] | يزوّد سطر [[Signed-off-by]] في آخر الرسالة، وفيه مشاريع بتشترطه |
| [[git commit --quiet]] أو [[-q]] | من غير ملخص بعد الحفظ |

الأول عكس [[--only]] اللي في درس «commit لملفاتك بس»، اللي بيسيب الـ staged بره.

### [[commit.verbose]] و [[commit.template]]

لو بتكتب [[-v]] كل مرة: [[git config --global commit.verbose true]]. ولو فريقك عنده شكل ثابت للرسالة، حطه في ملف و [[git config commit.template ../msg.txt]]. بعدهم [[git commit]] بيفتح كده:

~~~text الـ editor
# السبب: 
# Closes #

# Please enter the commit message for your changes. Lines starting
# with '#' will be ignored, and an empty message aborts the commit.
#
# On branch main
# Your branch is ahead of 'origin/main' by 2 commits.
#   (use "git push" to publish your local commits)
#
# Changes to be committed:
#	modified:   src/coupon.js
#
# ------------------------ >8 ------------------------
# Do not modify or remove the line above.
# Everything below it will be ignored.
diff --git a/src/coupon.js b/src/coupon.js
index 02f600c..30e2d82 100644
--- a/src/coupon.js
+++ b/src/coupon.js
@@ -4,3 +4,4 @@ export function applyCoupon(sum, code) {
   return sum * (1 - (CODES[code] || 0))
 }
 // c
+// d
Aborting commit due to empty commit message.
~~~

كل اللي تحت خط [[>8]] مش بيدخل الرسالة. قراية الـ diff وانت بتكتب بتمسك الـ [[console.log]] المنسي.

---

## الخلاصة

- يتمسح خالص: [[git rm]]. يفضل عندي و git ينساه: [[git rm --cached]] ومعاه [[.gitignore]].
- النقل في commit لوحده.
- تغيير حرف كابيتال على ويندوز: [[git mv]] بس.
- [[-a]] و [[-u]] مبياخدوش الملفات الجديدة.`,
          deep: {
            why: R`الـ commit بيتعمل من الـ index مش من الديسك. فأي حاجة عملتها على الديسك بس (مسح، أو نقل، أو سطر في [[.gitignore]]) git لسه مشافهاش. الأوامر دي هي اللي بتحدّث الـ index.`,
            how: R`الـ index ملف واحد ([[.git/index]]) فيه قايمة: كل مسار، وهاش محتواه. [[git rm --cached]] بيشيل سطر من القايمة ومبيلمسش الديسك. و [[git mv]] بيشيل سطر ويزوّد سطر بنفس الهاش، وعشان كده git بيعرف إنه rename: نفس المحتوى، مسار تاني. ولما المحتوى يتغيّر كمان، بيحسب نسبة شبه، ولو أقل من ٥٠٪ بيعتبرهم ملفين مالهمش علاقة ببعض.`,
            when: R`[[rm --cached]] أول ما تلاقي ملف build أو أسرار داخل الريبو. و [[git mv]] في أي إعادة ترتيب. و [[add -u]] بعد ما مسحت أو عدّلت ملفات كتير ومش عايز اللي لسه بتجرّبه يدخل. و [[-a]] في المشاريع الصغيرة والتعديل الواحد.`,
            mistakes: R`تزوّد [[.gitignore]] وتستنى الملف يختفي. وتكتب [[git rm .env]] من غير [[--cached]] فيتمسح من جهازك. وتنسى إن السر لسه في التاريخ. وتستخدم [[git commit -a]] وفيه ملف جديد، فالكود عندك شغال وعند غيرك ناقص.`,
          },
          ref: [
            { t: "git docs: git-rm", url: "https://git-scm.com/docs/git-rm" },
            { t: "git docs: git-mv", url: "https://git-scm.com/docs/git-mv" },
            { t: "git docs: git-commit", url: "https://git-scm.com/docs/git-commit" },
            { t: "Pro Git: Recording Changes to the Repository", url: "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository" },
          ],
          pre: ["git/git add / commit", "git/.gitignore", { to: "git/git restore", why: R`عشان ترجّع ملف اتمسح بالغلط` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) شيل [[config.local.js]] من git وسيبه على الديسك. (٢) امسح فولدر [[old]] كله من git ومن الديسك. (٣) شوف [[old]] هيمسح إيه قبل ما يمسح. (٤) جهّز كل التعديلات والمسح من غير الملفات الجديدة.`, done: R`كتبت الأربعة من غير ما تبص، وعارف ليه الأول بيحتاج سطر في [[.gitignore]] كمان.`, sol: R`~~~bash
git rm --cached config.local.js     # ١
git rm -r old                       # ٢
git rm -rn old                      # ٣: -n معاينة
git add -u                          # ٤
~~~

الأول من غير [[.gitignore]] بيخلي الملف [[??]]، فأول [[git add .]] يرجّعه.

الغلط الشائع في الرابع: [[git add .]]. ده بياخد الجديد كمان.` },
            { lvl: 'تطبيق', t: R`صلّح: مشروع فيه [[node_modules]] و [[logs]] متسجّلين من أول commit. زميلك زوّدهم في [[.gitignore]] ولسه كل [[git status]] مليان ملفات منهم. اعمل المشكلة على المعمل وحلّها من غير ما تمسح أي ملف من الديسك.`, done: R`[[git status -s]] بعد تعديل ملف جوه [[node_modules]] فاضي، و [[ls node_modules]] لسه فيه الملفات.`, sol: R`~~~bash
mkdir -p node_modules/a logs; echo 1 > node_modules/a/i.js; echo l > logs/app.log
git add . && git commit -qm "oops"                  # المشكلة
printf 'node_modules/\nlogs/\n' > .gitignore
echo 2 >> node_modules/a/i.js
git status -s                                       # لسه باين
git rm -rq --cached node_modules logs               # الحل
git add .gitignore && git commit -qm "chore: stop tracking ignored files"
~~~

~~~text git status -s قبل الحل
 M node_modules/a/i.js
?? .gitignore
~~~

بعد الحل الـ status فاضي والملفات مكانها.

فيه ناس بتعمل [[git rm -r --cached .]] وبعدين [[git add .]]: بيشتغل، بس لو عندك تعديلات متجهّزة بالحتة (الدرس الجاي) بتتلغبط. شيل اللي محتاج تشيله بس.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: هتنقل [[src/price.js]] لـ [[src/total.js]] وتزوّد عليه ٩ سطور في **نفس** الـ commit. [[git status -s]] هيقول [[R]] ولا [[D]] و [[A]]؟ جرّب، وبعدين اعملها بطريقة تحافظ على الـ rename.`, done: R`شفت الشكلين، وبعد الطريقة الصح [[git log --oneline -2 --stat]] فيه commit للنقل بس فيه [[{price.js => total.js}]] وصفر سطور.`, sol: R`في نفس الـ commit: [[D]] و [[A]]. الأصل ٧ سطور، فلما تزوّد ٩ الشبه بينزل عن ٥٠٪.

~~~bash
git mv src/price.js src/total.js
git commit -m "refactor: rename price.js to total.js"
# دلوقتي عدّل زي ما انت عايز
git commit -am "feat: vat helpers"
git log --oneline --follow -- src/total.js
~~~

~~~text git log --oneline --follow -- src/total.js
41f7778 feat: vat helpers
1c3bef6 refactor: rename price.js to total.js
1803a03 fix: round total to 2 decimals
a340f3b refactor: rename cart.js to price.js
b83169d style: indent with 4 spaces
f4a9317 fix: tax rate is 14%
0aae5d8 feat: add tax to total
6f54708 init shop
~~~

التاريخ متوصل من أول [[init shop]]، وعدّى على اسمين قبل كده. في التجربة دي [[--follow]] عرف يوصل حتى في الـ commit المدمج، لأنه بيقارن بملف واحد بس. بس [[git status]] و [[git diff]] و مراجع الـ PR هيشوفوا ملف اتمسح وملف جديد، ومش هيعرفوا إيه اللي اتغيّر فعلًا.` },
            { lvl: 'تطبيق', t: R`حالة: الموقع شغال على ويندوز، وعلى السيرفر (Linux) بيقول [[Cannot find module './Cart.js']]. الملف اسمه عندك [[Cart.js]] وفي الريبو [[cart.js]]. اعمل المشكلة بـ [[README.md]] واتأكد من السبب بأمر، وحلّها.`, done: R`[[git ls-files]] بيطبع الاسم الجديد بالحرف الكابيتال الصح.`, sol: R`~~~bash
mv README.md readme.md        # زي ما File Explorer بيعمل
ls *.md                       # readme.md
git ls-files '*.md'           # README.md   ← الاسم اللي هينزل على السيرفر
git status -s                 # فاضي
~~~

السؤال اللي بيكشفها: [[ls]] بيقول اسم الديسك، و [[git ls-files]] بيقول اسم الريبو. لو مختلفين في حرف، دي هي.

~~~bash
mv readme.md README.md        # رجّعه الأول
git mv README.md Readme.md
git ls-files '*.md'           # Readme.md
git commit -m "fix: file name case"
~~~

**بدايل مرفوضة:** [[git config core.ignorecase false]] على ويندوز بيخلي git يشوف ملفين والديسك فيه واحد، وبتدخل في لخبطة أكبر. سيبها زي ما git ظبطها.

عشان متتكررش: اتفقوا على حروف سمول بس في أسامي الملفات، والـ CI يبني على Linux قبل النشر.` },
            { lvl: 'تحدي', t: R`سكربت [[untrack.sh]]: يلاقي **كل** الملفات اللي git متابعها مع إنها داخلة في [[.gitignore]]، يعرضهم بس، ومع [[--yes]] يشيلهم من git ويسيبهم على الديسك.`, done: R`من غير [[--yes]] بيعرض ويخرج بـ ١ ومبيغيّرش حاجة، ومعاها بيشيل، وتشغيله تاني بيقول مفيش ويخرج بصفر.`, sol: R`~~~bash untrack.sh
#!/bin/sh
# untrack.sh [--yes]: ملفات git متابعها مع إنها في .gitignore
cd "$(git rev-parse --show-toplevel)" || exit 2
list=$(git -c core.quotePath=false ls-files -c -i --exclude-standard) || exit 2
[ -n "$list" ] || { echo "مفيش ملف متابَع ومتجاهَل"; exit 0; }
printf '%s\n' "$list"
[ "$1" = --yes ] || { echo "للتنفيذ: sh untrack.sh --yes" >&2; exit 1; }
git ls-files -z -c -i --exclude-standard | xargs -0 git rm -q --cached --
echo "اتشالوا من git ولسه على الديسك. فاضل: git commit"
~~~

~~~text sh untrack.sh
logs/app.log
node_modules/a/i.js
للتنفيذ: sh untrack.sh --yes
~~~

~~~text sh untrack.sh --yes
logs/app.log
node_modules/a/i.js
اتشالوا من git ولسه على الديسك. فاضل: git commit
~~~

- [[ls-files -c -i --exclude-standard]]: المتابَع ([[-c]]) اللي بيطابق قواعد التجاهل ([[-i]]). ده اللي بيجاوب السؤال على طول من غير ما تقرا [[.gitignore]] بنفسك.
- [[-z]] مع [[xargs -0]]: أسامي فيها مسافات أو عربي متتكسرش. و [[core.quotePath=false]] للعرض بس.
- **بيعرض الأول:** سكربت بيشيل حاجات لازم يوريك قبل ما يعمل.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo a > a.js; echo k=1 > .env; git add .; git commit -qm one
echo .env > .gitignore; echo k=2 > .env
echo "ignored: $(git status -s .env)"
git rm -q --cached .env; git add .gitignore; git commit -qm two
echo "after: [$(git status -s)] disk: $(cat .env)"
git mv a.js b.js; git status -s; git commit -qm three
echo x >> b.js; echo n > new.js; git commit -qam four
echo "left: $(git status -s)"
git rm nope 2>/dev/null; echo "rm exit=$?"; git rm -q --ignore-unmatch nope; echo "ignore exit=$?"`, expect: [R`ignored:  M .env`, R`after: [] disk: k=2`, R`R  a.js -> b.js`, R`left: ?? new.js`, R`rm exit=128`, R`ignore exit=0`] },
          ],
        },
        {
          cmd: "git diff --word-diff و -w و --color-moved",
          title: "اقرا الـ diff صح: كلمة بكلمة، ومن غير المسافات، والسطور اللي اتنقلت بس",
          learn: R`تشوف التغيير الحقيقي جوه diff كبير: الكلمة اللي اتغيّرت في سطر طويل، والكود من غير فرق المسافات، والسطور اللي اتنقلت من غير ما تتعدّل.`,
          out: R`[[git diff --word-diff]] بيطبع [[[-0.10-]{+0.10, SAVE20: 0.20+}]] جوه السطر، و [[git show -w]] على commit فيه ٦ سطور متغيّرة بيطلع فاضي.`,
          desc: R`قبل ما تختار إيه يدخل الـ commit، لازم تقرا الـ diff صح. الـ diff العادي بيقارن سطر بسطر: حرف واحد اتغيّر يبان كأن السطر كله اتشال واتكتب من جديد.

[[--word-diff]] بيوريك الكلمة، و [[-w]] بيتجاهل المسافات، و [[--color-moved]] بيلوّن اللي اتنقل بلون تاني، و [[-U]] بيتحكم في عدد السطور حوالين التغيير. وكلهم بيشتغلوا مع [[git show]] و [[git log -p]] كمان.`,
          example: R`git diff --word-diff src/coupon.js
git show -w b83169d
git diff -w --ignore-blank-lines
git diff --color-moved
git diff -U0 src/price.js
git diff --check
git show --name-status HEAD~2`,
          lines: [
            R`الكلمة اللي اتشالت جوه [[[-...-]]]، واللي اتضافت جوه [[{+...+}]]، والسطر مكتوب مرة واحدة.`,
            R`الـ commit ده غيّر المسافات بس؟ [[-w]] بيشيلها من المقارنة، فلو الناتج فاضي يبقى مفيش كود اتغيّر.`,
            R`من غير مسافات ولا سطور فاضية زيادة.`,
            R`السطور اللي اتنقلت زي ما هي بلون، واللي اتكتبت أو اتمسحت فعلًا بالأخضر والأحمر.`,
            R`صفر سطور سياق: التغيير بس. مفيد لسكربت، مش للقراية.`,
            R`بيدوّر على مسافات في آخر السطور وعلامات conflict منسية، ويخرج بـ ٢ لو لقى.`,
            R`أسامي الملفات ونوع التغيير في commit معيّن.`,
          ],
          try: R`اعمل [[mix.sh]] اللي تحت وشغّله، وبعدين جاوب بأمر واحد لكل سؤال: إيه اللي اتغيّر جوه سطر [[CODES]]؟ وكام سطر اتضاف في [[src/price.js]]؟`,
          sol: R`~~~bash
git diff --word-diff -U0 src/coupon.js   # [-0.10-]{+0.10, SAVE20: 0.20+}
git diff --numstat src/price.js          # 7   0   src/price.js
~~~

ولو عايز الفرق أدق (الكود الجديد بس من غير [[0.10]]): [[git diff --word-diff-regex=. src/coupon.js]].`,
          teach: R`## المعمل: شغل متلخبط

باقي دروس الوحدة كلها على نفس الموقف: إصلاح، وميزة، وسطر طباعة مؤقت، كلهم في نفس الملف من غير commit. ابدأ بريبو [[shop]] (السكربت [[make.sh]] في درس «سمّي أي commit»)، وجنبه احفظ ده:

~~~bash mix.sh
#!/bin/sh
# شغّله جوه shop: بيخلط إصلاح وميزة وسطر طباعة مؤقت في نفس الملف
cat > src/price.js <<'JS'
const TAX = 0.14
const SHIPPING = 50

export function total(items) {
    let sum = 0
    for (const i of items) sum += i.price * i.qty
    console.log('[temp] sum', sum)
    if (sum < 0) return 0
    return Math.round(sum * (1 + TAX) * 100) / 100
}

export function withShipping(sum) {
    return sum + SHIPPING
}
JS
cat > src/coupon.js <<'JS'
const CODES = { SAVE10: 0.10, SAVE20: 0.20 }

export function applyCoupon(sum, code) {
  return sum * (1 - (CODES[code] || 0))
}
JS
git status -s
~~~

~~~bash
cd shop && sh ../mix.sh
~~~

~~~text git diff --stat
 src/coupon.js | 2 +-
 src/price.js  | 7 +++++++
 2 files changed, 8 insertions(+), 1 deletion(-)
~~~

وعشان ترجع للبداية في أي وقت: [[git reset -q --hard && sh ../mix.sh]] (المعمل بس، ده بيمسح شغلك).

---

## ١. [[--word-diff]]: الكلمة مش السطر

العادي:

~~~text git diff src/coupon.js
@@ -1,4 +1,4 @@
-const CODES = { SAVE10: 0.10 }
+const CODES = { SAVE10: 0.10, SAVE20: 0.20 }
~~~

لازم عينك تقارن سطرين. مع [[--word-diff]]:

~~~text git diff --word-diff src/coupon.js
const CODES = { SAVE10: [-0.10-]{+0.10, SAVE20: 0.20+} }
~~~

سطر واحد: اللي اتشال بين [[[-]] و [[-]]]، واللي اتضاف بين [[{+]] و [[+}]]. وفي النصوص العربي الطويلة الفرق بيبقى ضخم. غيّرنا كلمتين في فقرة:

~~~text git diff -U0 --word-diff ship.md
الشحن مجاني لأي طلب فوق [-٥٠٠-]{+٧٠٠+} جنيه جوه القاهرة والجيزة، وبيوصل في [-يومين-]{+تلات أيام+} شغل.
~~~

| الشكل | إمتى |
|---|---|
| [[--word-diff]] أو [[--word-diff=plain]] | العادي، ينفع تنسخه في رسالة |
| [[--word-diff=color]] أو [[--color-words]] | بالألوان بس من غير أقواس، أنضف في الترمنال |
| [[--word-diff=porcelain]] | سطر لكل حتة، لسكربت بيقرا الناتج |
| [[--word-diff-regex=.]] | كل حرف لوحده: أدق فرق ممكن |

git بيقسّم الكلام بالمسافات، فـ [[0.10,]] بالفاصلة كلمة غير [[0.10]]. بالـ regex بيطلع الفرق الحقيقي:

~~~text git diff --word-diff-regex=. --word-diff src/coupon.js
const CODES = { SAVE10: 0.10{+, SAVE20: 0.20+} }
~~~

---

## ٢. المسافات: [[-b]] و [[-w]]

في تاريخ المعمل commit اسمه [[style: indent with 4 spaces]]:

~~~text git show --stat --format='%h %s' HEAD~3
b83169d style: indent with 4 spaces

 src/cart.js | 6 +++---
 1 file changed, 3 insertions(+), 3 deletions(-)
~~~

~~~text git show -w --format='%h %s' HEAD~3
b83169d style: indent with 4 spaces
(مفيش diff خالص)
~~~

يعني المراجعة خلصت: مفيش كود اتغيّر.

| الخيار | بيتجاهل |
|---|---|
| [[-b]] أو [[--ignore-space-change]] | **عدد** المسافات: واحدة زي أربعة. بس مسافة ظهرت من لا حاجة بتتحسب |
| [[-w]] أو [[--ignore-all-space]] | أي مسافة في أي مكان |
| [[--ignore-blank-lines]] | سطور فاضية اتضافت أو اتشالت |
| [[--ignore-cr-at-eol]] | فرق [[CRLF]] و [[LF]] في آخر السطر |

الفرق بين الأولين: غيّرنا المسافات في أول السطور، وخلّينا [[i.price * i.qty]] تبقى [[i.price*i.qty]]:

~~~text git diff -b
-    for (const i of items) sum += i.price * i.qty
+	for (const i of items) sum += i.price*i.qty
~~~

[[-b]] لسه موريه (المسافة اختفت خالص)، و [[-w]] لأ.

> **متستخدمش [[-w]] في مراجعة Python أو YAML من غير ما تفكّر:** المسافة هناك جزء من المعنى. سطر دخل جوه [[if]] مش هيبان.

فخ صغير: [[git diff -w --quiet]] بيحترم [[-w]]، فينفع في شرط [[if]] يسأل «فيه تغيير حقيقي؟».

---

## ٣. [[--color-moved]]: نقل ولا كتابة؟

نقلت function من ملف لملف. الـ diff بيقول ٤ سطور اتمسحوا و ٤ اتضافوا، والمراجع لازم يتأكد إنهم نفس الـ ٤. مع [[git diff --color-moved]] git بيتأكد بداله:

| اللون | المعنى |
|---|---|
| أحمر وأخضر | اتمسح واتكتب فعلًا، اقراه |
| بنفسجي (magenta) | اتشال من هنا **واتلاقى زي ما هو** في مكان تاني |
| لبني (cyan) | اتحط هنا وهو جاي من مكان تاني |

لو سطر واحد في النص اتغيّر وهو بيتنقل، هيفضل أحمر وأخضر وسط اللون، وده بالظبط السطر اللي محتاج تبص عليه. ومع تغيير في الـ indentation: [[--color-moved-ws=ignore-all-space]].

خليه دايمًا: [[git config --global diff.colorMoved zebra]]. (القيمة [[zebra]] بتبدّل لونين عشان تفرّق بين قطعتين لازقين في بعض.) بيشتغل لما الناتج ملوّن بس، يعني مش بيأثر على ملف [[.patch]].

---

## ٤. [[-U]]: السياق حوالين التغيير

العادي ٣ سطور قبل و ٣ بعد. [[--unified=1]] أو [[-U1]] سطر واحد:

~~~text git diff --unified=1 src/price.js
@@ -1,2 +1,3 @@
 const TAX = 0.14
+const SHIPPING = 50
 
@@ -5,3 +6,9 @@ export function total(items) {
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
+    if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
+
+export function withShipping(sum) {
+    return sum + SHIPPING
+}
~~~

لاحظ: بـ ٣ سطور كانت حتة (hunk) واحدة، وبـ سطر واحد بقوا اتنين. عدد الحتت بيعتمد على السياق، وده هيفرق في [[add -p]] الدرس الجاي.

السطر [[@@ -5,3 +6,9 @@]]: في القديم بيبدأ من سطر ٥ وفيه ٣ سطور، وفي الجديد من سطر ٦ وفيه ٩. والكلام بعده اسم الـ function.

وعشان تشوف الـ function كلها: [[git diff -W]].

---

## ٥. ملخصات وفحوص

| الأمر | بيطبع |
|---|---|
| [[git diff --numstat]] | مضاف وممسوح لكل ملف بأرقام، لسكربت |
| [[git diff --name-status]] | حرف التغيير واسم الملف |
| [[git diff --check]] | مسافات في آخر السطر، وعلامات conflict منسية |
| [[git diff --quiet]] | ولا حاجة: رقم الخروج بس (١ لو فيه فرق) |
| [[git diff --no-index]] | يقارن ملفين عاديين، حتى برة أي ريبو |
| [[git show --no-patch]] أو [[-s]] | بيانات الـ commit من غير diff |
| [[git show --name-status]] | الملفات اللي الـ commit لمسها ونوع كل تغيير |
| [[git show --oneline]] | سطر واحد للـ commit، وتحته الـ diff |
| [[git show --stat]] | الملفات وعدد السطور، من غير المحتوى |
| [[git show --pretty]] | شكل سطر الـ commit، زي [[--format]] بالظبط |

~~~text git diff --check
src/price.js:8: trailing whitespace.
+const a = 1   
~~~

~~~text git show --name-status --format=%h HEAD~2
a340f3b

R100	src/cart.js	src/price.js
~~~

[[R100]]: rename والمحتوى متطابق ١٠٠٪.

---

## ٦. فخ ترتيب الأوامر

~~~text git diff v1.0.0 HEAD -- src/cart.js src/price.js --stat
diff --git a/src/cart.js b/src/cart.js
deleted file mode 100644
index 6bf1576..0000000
--- a/src/cart.js
+++ /dev/null
... (الـ diff كامل، مش الملخص)
~~~

كل اللي بعد [[--]] **أسامي ملفات**. فـ [[--stat]] هنا اتحسبت ملف اسمه [[--stat]] مش موجود، ومن غير أي رسالة. الخيارات دايمًا قبل [[--]].

والملفات الـ binary (صور و PDF): git بيقول [[Binary files a/logo.bin and b/logo.bin differ]] وبس.

## الخلاصة

- سطر طويل أو كلام: [[--word-diff]].
- formatter مرّ على الملف: [[-w]]. وفي Python و YAML لأ.
- نقل كود: [[--color-moved]].
- قبل الـ commit: [[git diff --check]].`,
          deep: {
            why: R`المراجعة الغلط سببها غالبًا إن التغيير الحقيقي مستخبي: ٣ سطور مهمين وسط ٤٠٠ سطر مسافات. الخيارات دي بتشيل الزحمة، فبتقرا اللي يستاهل، وبتعرف تقسّم شغلك لـ commits مفهومة.`,
            how: R`git مبيخزّنش diff أصلًا: بيخزّن الملف كامل في كل commit، وبيحسب الفرق وقت ما تطلبه. عشان كده نفس الـ commit ينفع تشوفه بأشكال كتير. بيلاقي أطول سطور مشتركة بين النسختين، واللي مش مشترك يبقى [[-]] و [[+]]. و [[-w]] بيشيل المسافات من السطور **قبل المقارنة**، و [[--word-diff]] بيعيد المقارنة جوه السطور المختلفة بس، و [[--color-moved]] بياخد السطور الممسوحة ويدوّر عليها وسط المضافة.`,
            when: R`[[--word-diff]] في التوثيق والترجمة وملفات JSON الطويلة. و [[-w]] أول ما تشوف diff أكبر من المتوقع. و [[--color-moved]] في أي PR اسمه refactor. و [[--check]] في الـ CI أو قبل الـ commit.`,
            mistakes: R`تحط خيار بعد [[--]] فيتحسب ملف. وتقول «مفيش تغيير» عشان [[-w]] فاضي، والملف Python. وتبعت ناتج [[--word-diff]] لحد كـ patch: ده للعين بس، [[git apply]] مبيفهموش. وتستخدم [[-U0]] في ملف patch، ودي مشكلتها في درس [[git apply]].`,
          },
          ref: [
            { t: "git docs: git-diff", url: "https://git-scm.com/docs/git-diff" },
            { t: "git docs: git-show", url: "https://git-scm.com/docs/git-show" },
            { t: "git docs: diff.colorMoved", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-diffcolorMoved" },
          ],
          pre: ["git/git diff", { to: "git/HEAD~2 و @{u} و commit:file", why: R`فيه [[make.sh]] اللي بيعمل ريبو المعمل` }],
          practice: [
            { lvl: 'سريع', t: R`أنهي خيار؟ (١) مترجم غيّر كلمة في فقرة من ٥ سطور. (٢) PR كل تغييره Prettier. (٣) نقلت ٨٠ سطر لملف جديد. (٤) الـ CI لازم يقف لو فيه علامات conflict منسية. (٥) عايز تعرف الملفات اللي commit معيّن لمسها بس.`, done: R`خمس إجابات، وعارف رقم الخروج في الرابع.`, sol: R`1. [[git diff --word-diff]] (أو [[--color-words]]).
2. [[git diff -w]]. لو فاضي، اتأكد إن اللغة مش Python ووافق.
3. [[git diff --color-moved]].
4. [[git diff --check origin/main HEAD]]: بيخرج بـ ٢ لو لقى، فالـ CI بيقف لوحده.
5. [[git show --name-status COMMIT]].

الغلط الشائع في التاني: تستخدم [[--ignore-blank-lines]] لوحدها. دي للسطور الفاضية بس، والمسافات جوه السطور هتفضل.` },
            { lvl: 'تطبيق', t: R`بيانات حقيقية: في تاريخ المعمل، طلّع بأمر واحد **كل** الـ commits اللي غيّرت مسافات بس.`, done: R`طلع commit واحد: [[b83169d style: indent with 4 spaces]].`, sol: R`~~~bash
git rev-list --no-merges HEAD | while read c; do
  [ -n "$(git show --format= --name-only $c)" ] &&   # فيه ملفات اتغيّرت
  [ -z "$(git show -w --format= $c)" ] &&            # بس من غير المسافات: ولا حاجة
  git log -1 --format='%h %s' $c
done
~~~

~~~text الناتج
b83169d style: indent with 4 spaces
~~~

- **ليه الشرط الأول؟** commit اتعمل بـ [[--allow-empty]] أو فيه تغيير صلاحيات بس هيبقى diff بتاعه فاضي كمان، وده مش «مسافات».
- **استخدامها:** القايمة دي تتحط في [[.git-blame-ignore-revs]] عشان [[blame]] يتخطاهم (درس «قصة سطر»).` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك كتب [[git diff v1.0.0 HEAD -- src --stat]] وطلعله ٦٠ سطر diff بدل الملخص، وقال «[[--stat]] بايظة». إيه السبب؟ واكتبها صح.`, done: R`الأمر الصح طبع ملخص فيه [[files changed]] في الآخر.`, sol: R`كل اللي بعد [[--]] مسارات. فـ git دوّر على ملف اسمه [[--stat]]، ملقاهوش، ومقالش حاجة.

~~~bash
git diff --stat v1.0.0 HEAD -- src
~~~

الترتيب الثابت لأي أمر git: **أمر، خيارات، commits، [[--]]، ملفات**. اكتبه كده دايمًا ومش هتقابل الفخ ده.` },
            { lvl: 'تطبيق', t: R`قارن: غيّر في [[src/price.js]] الـ indentation لـ tabs، وخلّي [[i.price * i.qty]] من غير مسافات، وزوّد سطرين فاضيين في الآخر. شوف [[--stat]] لوحدها، ومع [[-b]]، ومع [[-w]]، ومع [[-w --ignore-blank-lines]]. إيه اللي بيفضل في كل مرة؟`, done: R`العدد نزل لحد صفر في الأخيرة، وعارف ليه [[-b]] ساب سطر.`, sol: R`~~~bash
sed -i 's/^    /\t/; s/price \* i/price*i/' src/price.js; printf '\n\n' >> src/price.js
git diff --stat
git diff -b
git diff -w --stat
git diff -w --ignore-blank-lines     # فاضي
~~~

| الخيار | اللي فضل |
|---|---|
| من غير حاجة | ٥ سطور مضافة و ٣ ممسوحين |
| [[-b]] | سطر الـ [[for]]، والسطرين الفاضيين |
| [[-w]] | السطرين الفاضيين بس |
| [[-w --ignore-blank-lines]] | ولا حاجة: كل الفرق كان شكل |

[[-b]] بيعتبر «مسافة» زي «٤ مسافات» أو tab. بس في [[i.price*i.qty]] المسافة **راحت خالص**، وده تغيير عنده.

على الماك: [[sed -i '']] بدل [[sed -i]].` },
            { lvl: 'تحدي', t: R`سكربت [[review.sh <من> <إلى>]]: لكل ملف في الـ diff يقول «اقراه» أو «مسافات بس» أو «اتنقل بس»، وفي الآخر المسافات الزيادة. ويخرج برقم غير صفر لو [[--check]] لقى حاجة.`, done: R`على [[b83169d~1 b83169d]] بيقول مسافات بس، وعلى [[a340f3b~1 a340f3b]] بيقول اتنقل بس.`, sol: R`~~~bash review.sh
#!/bin/sh
# review.sh <من> <إلى>: إيه اللي يستاهل يتقري في الـ diff ده؟
[ $# -eq 2 ] || { echo "الاستخدام: sh review.sh <من> <إلى>" >&2; exit 2; }
git rev-parse -q --verify "$1^{commit}" >/dev/null && git rev-parse -q --verify "$2^{commit}" >/dev/null ||
  { echo "اسم commit غلط" >&2; exit 2; }
git -c core.quotePath=false diff --name-status -M "$1" "$2" | while IFS="$(printf '\t')" read -r st old new; do
  file=$__{new:-$old}
  if [ "$st" = R100 ]; then note="اتنقل بس: متقراهوش"
  elif git diff -w --ignore-blank-lines --quiet "$1" "$2" -- "$old" "$file"; then note="مسافات بس: متقراهوش"
  else note="اقراه"; fi
  printf '%-5s %-18s %s\n' "$st" "$file" "$note"
done
echo "--- مسافات زيادة ---"
git diff --check "$1" "$2" && echo "مفيش"
~~~

~~~text sh review.sh a340f3b~1 a340f3b
R100  src/price.js       اتنقل بس: متقراهوش
--- مسافات زيادة ---
مفيش
~~~

~~~text sh review.sh b83169d~1 b83169d
M     src/cart.js        مسافات بس: متقراهوش
--- مسافات زيادة ---
مفيش
~~~

~~~text على آخر commitين، والأخير فيه مسافة في آخر سطر (رقم الخروج 2)
M     src/price.js       اقراه
M     src/search.js      اقراه
--- مسافات زيادة ---
src/search.js:5: trailing whitespace.
+const z = 1  
~~~

- [[--name-status]] بيفصل بـ tab، فـ [[IFS]] بـ tab بيخلي الأسامي اللي فيها مسافات سليمة. في الـ rename فيه اسمين، فـ [[new]] بيبقى مليان.
- [[-w --quiet]]: رقم الخروج بيجاوب «فيه فرق حقيقي؟» من غير ما نقرا الناتج.
- آخر أمر هو [[git diff --check]]، فرقم خروجه هو رقم خروج السكربت.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'const c = { A: 0.10 }\nif (x) {\n  go(a * b)\n}\n' > a.js; git add .; git commit -qm one
printf 'const c = { A: 0.10 }\nif (x) {\n    go(a*b)\n}\n' > a.js
echo "w: [$(git diff -w)]"
echo "b: $(git diff -b --numstat | tr '\t' ' ')"
git diff -w --quiet; echo "quiet=$?"
git checkout -q a.js; printf 'const c = { A: 0.10, B: 0.20 }\nif (x) {\n  go(a * b)\n}\n' > a.js
git diff -U0 --word-diff | tail -n 1
git diff -U0 --word-diff=plain --word-diff-regex=. | tail -n 1
printf 'x = 1  \n' >> a.js; git diff --check > /dev/null; echo "check=$?"
git diff HEAD -- a.js --stat | head -n 1 | cut -c1-10`, expect: [R`w: []`, R`b: 1 1 a.js`, R`quiet=0`, R`const c = { A: [-0.10-]{+0.10, B: 0.20+} }`, R`const c = { A: 0.10{+, B: 0.20+} }`, R`check=2`, R`diff --git`] },
          ],
        },
        {
          cmd: "git add -p: s و e و add -i",
          title: "اختار سطور من الملف بـ git add -p: التقسيم s والتعديل e والبحث",
          learn: R`تطلّع من ملف واحد متلخبط commit للإصلاح و commit للميزة، وتسيب سطر الطباعة المؤقت بره الاتنين.`,
          out: R`commitين نضاف في [[git log]]، و [[git diff]] مفيهوش غير سطر [[console.log]] واحد.`,
          desc: R`في درس «git add / commit» استخدمت [[y]] و [[n]] على حتت بعيدة عن بعض. في الشغل الحقيقي الحتت بتبقى لازقة: إصلاح وميزة وسطر [[console.log]] في نفس الـ function، و git بيعرضهم حتة واحدة.

هنا الحرفين اللي بيحلوها: [[s]] (split) بيقسّم الحتة لو فيه سطر ثابت بين التغييرات، و [[e]] (edit) بيفتحلك الحتة في الـ editor تشيل منها سطر بالظبط. وكل ده في الـ index بس: **الملف على الديسك مبيتلمسش**.`,
          example: R`git add -p
git add -p src/price.js
git diff --cached
git commit -m "fix: negative sum gives zero"
git add -N src/ship.js
git commit -p -m "feat: shipping"
git add -i`,
          lines: [
            R`حتة حتة في كل الملفات المتعدّلة، ولكل واحدة سؤال.`,
            R`نفس الحاجة في ملف واحد. ابدأ بيها لو الشغل كتير.`,
            R`الخطوة اللي متتنسيش: شوف اللي **هيدخل** الـ commit بالظبط قبل ما تعمله.`,
            R`من غير [[-a]]. لو كتبت [[-am]] كل اللي اخترته بيضيع والملف كله بيدخل.`,
            R`[[-N]] ([[--intent-to-add]]): «الملف ده جديد وناوي أضيفه». من غيرها [[add -p]] مبيشوفش الملفات الجديدة.`,
            R`الاختيار والـ commit في أمر واحد.`,
            R`[[--interactive]]: قايمة فيها كل ده (status و update و revert و patch). أبطأ، بس مفيدة لو الملفات كتير.`,
          ],
          try: R`على المعمل بعد [[mix.sh]]: طلّع commit فيه سطر [[if (sum < 0) return 0]] **لوحده**. سطر الـ [[console.log]] اللي فوقيه لازق فيه، فهتحتاج [[s]] وبعدين [[e]].`,
          sol: R`~~~text الإجابات بالترتيب
git add -p src/price.js
  (1/1) s      قسّم
  (1/3) n      سطر SHIPPING: مش دلوقتي
  (2/3) e      امسح سطر console.log كله، احفظ واقفل
  (3/3) n      withShipping: مش دلوقتي
~~~

~~~text git diff --cached
diff --git a/src/price.js b/src/price.js
index 8ba04ac..92d190d 100644
--- a/src/price.js
+++ b/src/price.js
@@ -3,5 +3,6 @@ const TAX = 0.14
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
+    if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
~~~

سطر واحد بس بعلامة [[+]]. لو ظهر [[console.log]]، اعمل [[git restore --staged src/price.js]] وابدأ تاني: مفيش حاجة ضاعت من الملف.`,
          teach: R`## ١. الحتة الواحدة اللي فيها تلات حاجات

~~~text git add -p src/price.js
diff --git a/src/price.js b/src/price.js
index 8ba04ac..e4d3204 100644
--- a/src/price.js
+++ b/src/price.js
@@ -1,7 +1,14 @@
 const TAX = 0.14
+const SHIPPING = 50
 
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
+    if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
+
+export function withShipping(sum) {
+    return sum + SHIPPING
+}
(1/1) Stage this hunk [y,n,q,a,d,s,e,p,P,?]? s
~~~

لو جاوبت [[y]] هيدخل كله. [[s]] بيقسّم عند كل سطر **ثابت** بين تغييرين:

~~~text بعد s
Split into 3 hunks.
@@ -1,5 +1,6 @@
 const TAX = 0.14
+const SHIPPING = 50
 
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
(1/3) Stage this hunk [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? n
@@ -2,6 +3,8 @@
 
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
+    if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
(2/3) Stage this hunk [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? y
@@ -6,2 +9,6 @@
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
+
+export function withShipping(sum) {
+    return sum + SHIPPING
+}
(3/3) Stage this hunk [y,n,q,a,d,K,J,g,/,e,p,P,?]? n
~~~

بقوا ٣، وكل واحدة بسؤالها. جاوبنا [[n]] و [[y]] و [[n]]، فالحالة:

~~~text git status -s
 M src/coupon.js
MM src/price.js
~~~

[[MM]]: نسخة في الـ index فيها حتة، ونسخة على الديسك فيها الباقي. ده طبيعي ومقصود.

> السؤال [[(2/3)]] معناه الحتة التانية من تلاتة في **الملف ده**. ولو عندك Git قديم مش هتلاقي [[p]] و [[P]] في الحروف (مش موجودين في 2.43 اللي على Ubuntu 24.04). الباقي زي بعضه.

---

## ٢. [[e]]: لما السطرين لازقين

الحتة التانية لسه فيها سطرين، و [[s]] مش هتنفع:

~~~text
(2/3) Stage this hunk [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? s
Sorry, cannot split this hunk
~~~

مفيش سطر ثابت بينهم. [[e]] بيفتح الـ editor على الحتة نفسها:

~~~text اللي بيتفتح في الـ editor
# Manual hunk edit mode -- see bottom for a quick guide.
@@ -2,6 +3,8 @@
 
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
+    if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
# ---
# To remove '-' lines, make them ' ' lines (context).
# To remove '+' lines, delete them.
# Lines starting with # will be removed.
# If the patch applies cleanly, the edited hunk will immediately be marked for staging.
# If it does not apply cleanly, you will be given an opportunity to
# edit again.  If all lines of the hunk are removed, then the edit is
# aborted and the hunk is left unchanged.
~~~

المكتوب تحت هو القانون كله:

| عايز | اعمل في الـ editor |
|---|---|
| سطر [[+]] ميدخلش | **امسح السطر كله** |
| سطر [[-]] ميتمسحش من الـ commit | بدّل الـ [[-]] بمسافة |
| سطر من غير علامة (سياق) | متلمسوش نهائي |
| ترجع في كلامك | امسح كل السطور، والحتة بتفضل زي ما هي |

مسحنا سطر [[console.log]]، وحفظنا وقفلنا. النتيجة في الـ index سطر واحد، والملف على الديسك **لسه فيه الاتنين**:

~~~text git diff -U1 src/price.js   (اللي لسه مش متجهّز)
@@ -1,2 +1,3 @@
 const TAX = 0.14
+const SHIPPING = 50
 
@@ -5,2 +6,3 @@ export function total(items) {
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
     if (sum < 0) return 0
@@ -8 +10,5 @@ export function total(items) {
 }
+
+export function withShipping(sum) {
+    return sum + SHIPPING
+}
~~~

### لو التعديل اتكتب غلط

لمست سطر سياق بالغلط:

~~~text
error: patch failed: src/price.js:1
error: src/price.js: patch does not apply
error: 'git apply --cached' failed
Your edited hunk does not apply. Edit again (saying "no" discards!) [y/n]?
~~~

اكتب [[y]] وهيفتحلك تاني. و [[n]] بترمي **التعديل اللي في الـ editor** بس، مش شغلك في الملف.

الـ editor هو [[core.editor]]. لو بيفتح Vim ومش عارف تطلع: [[git config --global core.editor "code --wait"]]. من غير [[--wait]]، git بيكمل قبل ما تعدّل.

---

## ٣. commitين من ملف واحد، من الأول للآخر

~~~text git commit -m 'fix: negative sum gives zero'
[main 04e973f] fix: negative sum gives zero
 1 file changed, 1 insertion(+)
~~~

وبعدين الميزة: [[y]] على [[coupon.js]]، وفي [[price.js]]: [[s]] ثم [[y]] ثم [[n]] (الـ console) ثم [[y]]:

~~~text git commit -m 'feat: shipping and SAVE20'
[main 6351327] feat: shipping and SAVE20
 2 files changed, 6 insertions(+), 1 deletion(-)
~~~

~~~text git diff   (اللي فاضل)
diff --git a/src/price.js b/src/price.js
index 3a7e894..e4d3204 100644
--- a/src/price.js
+++ b/src/price.js
@@ -4,6 +4,7 @@ const SHIPPING = 50
 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
     if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
~~~

سطر الطباعة لسه عندك بتستخدمه، ومدخلش أي commit.

---

## ٤. كل الحروف

| الحرف | بيعمل إيه |
|---|---|
| [[y]] و [[n]] | [[y]] دخّل الحتة دي، و [[n]] سيبها بره |
| [[a]] و [[d]] | أيوه لدي ولكل الباقي في الملف، ولأ لدي ولكل الباقي فيه |
| [[q]] | اخرج. اللي قلت عليه [[y]] قبل كده **بيفضل** متجهّز |
| [[s]] | قسّم الحتة عند السطور الثابتة اللي في نصها |
| [[e]] | افتح الحتة في الـ editor وعدّلها سطر بسطر |
| [[j]] و [[k]] | اللي بعدها أو قبلها **اللي لسه مقررتش فيها** |
| [[J]] و [[K]] | اللي بعدها أو قبلها، أيًا كانت |
| [[g]] | قايمة بكل الحتت، تختار رقم |
| [[/]] | دوّر بـ regex وروح للحتة اللي فيها |
| [[p]] و [[P]] | اعرض الحتة تاني، وبالـ pager لو طويلة |
| [[?]] | اطبع معنى كل حرف من دول |

[[g]] و [[/]] بيفرقوا لما الملف فيه ٣٠ حتة:

~~~text g
(1/3) Stage this hunk [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? g
  1:  -1,0 +2,1          +const SHIPPING = 50
  2:  -5,0 +7,2          +    console.log('[temp] sum', sum)
  3:  -7,0 +11,4         +
go to which hunk? 3
~~~

### خيارات بتساعد

- [[git add -p -U0]]: من غير سياق، فالحتت بتيجي متقسمة لوحدها من غير [[s]]. (في الإصدارات الجديدة بس. على 2.43 بيطلع [[unknown switch]]، وهناك [[s]] بتقوم بنفس الشغل.)
- [[git config --global interactive.singleKey true]]: الحرف بيشتغل من غير Enter.

---

## ٥. الملفات الجديدة

~~~text git add -p src/ship.js   (ملف جديد)
No changes.
~~~

[[-p]] بيقارن بالـ index، والملف مش فيه. قوله إنه ناوي يدخل:

~~~text git add -N src/ship.js ثم git status -s
 A src/ship.js
~~~

دلوقتي [[add -p]] بيعرضه ([[Stage addition]])، وينفع [[e]] تدخّل نصه بس.

وملفات الـ binary مفيهاش حتت: [[Only binary files changed.]].

---

## ٦. [[git commit -p]] و [[git add -i]]

[[git commit -p -m "..."]] بيسأل نفس الأسئلة، وبعد آخر إجابة بيعمل commit على طول. سريعة، بس مفيش فرصة تبص على [[git diff --cached]]. لو قلت [[n]] على الكل: [[no changes added to commit]] ومفيش commit.

و [[git add --interactive]] أو [[-i]] قايمة:

~~~text git add -i
           staged     unstaged path
  1:    unchanged        +1/-1 src/coupon.js
  2:    unchanged        +7/-0 src/price.js

*** Commands ***
  1: [s]tatus	  2: [u]pdate	  3: [r]evert	  4: [a]dd untracked
  5: [p]atch	  6: [d]iff	  7: [q]uit	  8: [h]elp
What now> s
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[s]] status | لكل ملف: كام سطر متجهّز وكام لسه |
| [[u]] update | جهّز ملفات كاملة: اكتب الرقم، وEnter على الفاضي يخلّص |
| [[r]] revert | رجّع ملفات من الـ index |
| [[a]] add untracked | ضيف ملفات جديدة |
| [[p]] patch | اختار ملف وادخل على [[-p]] بتاعه |
| [[d]] diff | الـ diff بين الـ index وآخر commit |

ينفع تكتب [[1-3]] أو [[1,4]] أو [[*]]. أغلب الناس بتستخدم [[-p]] على طول.

---

## ٧. اللي اخترته شغال لوحده؟

انت اختبرت الملف **وهو كامل**، بس هتعمل commit لحتة منه. ممكن تكون سبت سطر الباقي محتاجه. الحل في درس الـ stash ([[--keep-index]])، وفي مشروع [[staged-test.sh]].

## الخلاصة

- حتت بعيدة: [[y]] و [[n]]. قريبة: [[s]]. لازقة: [[e]] وامسح السطر.
- ملف جديد: [[add -N]] الأول.
- [[git diff --cached]] قبل كل commit.
- بعد [[add -p]] متكتبش [[commit -a]] أبدًا.`,
          deep: {
            why: R`وانت بتشتغل مبتفكرش في commits: بتصلّح حاجة شفتها وانت بتكتب ميزة. بس اللي بيراجع، واللي هيعمل [[revert]] بعد شهر، محتاج كل حاجة لوحدها. [[add -p]] بيخليك تشتغل براحتك وترتّب بعدين.`,
            how: R`git بيعمل [[diff]] بين الـ index والملف، ويعرضه حتة حتة. اللي تختاره بيتجمع في patch صغير، وبيتطبّق على **الـ index** بس (زي [[git apply --cached]] اللي جاي بعدين، وعشان كده اسمه ظهر في رسالة الخطأ). فالـ index بيبقى فيه نسخة تالتة من الملف: لا اللي في آخر commit، ولا اللي على الديسك. و [[e]] بيخليك تعدّل الـ patch ده بإيدك، و git بيعيد حساب أرقام السطور بنفسه.`,
            when: R`كل مرة [[git diff]] فيه أكتر من فكرة. وكل مرة فيه سطر مؤقت في النص. وفيه ناس بتستخدمه على طول بدل [[git add .]]، لأنه بيجبرك تقرا كل سطر قبل ما يدخل.`,
            mistakes: R`تخلّص الاختيار وتكتب [[git commit -am]]، فكل حاجة بتدخل. وتعدّل سطر سياق في [[e]]. وتنسى الملف الجديد عشان [[-p]] مقالش عليه حاجة. وتفترض إن الـ commit شغال عشان الملف الكامل شغال. ولو قلت [[y]] بالغلط: [[git restore --staged -p]] (الدرس الجاي) مش بداية من الأول.`,
          },
          ref: [
            { t: "git docs: git-add (Interactive mode, Editing patches)", url: "https://git-scm.com/docs/git-add" },
            { t: "Pro Git: Interactive Staging", url: "https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging" },
          ],
          pre: ["git/git add / commit", { to: "git/git diff --word-diff و -w و --color-moved", why: R`فيه [[mix.sh]]، وإزاي تقرا الـ hunk` }],
          practice: [
            { lvl: 'سريع', t: R`من غير تشغيل: ملف [[src/price.js]] فيه ٣ حتت. جاوبت [[y]] على الأولى و [[q]] على التانية. [[git status -s]] هيقول إيه؟ والتالتة راحت فين؟ وإيه الفرق لو كنت كتبت [[d]] بدل [[q]] وفيه ملف تاني بعده؟`, done: R`إجابتك فيها [[MM]]، وفيها إن مفيش سطر ضاع.`, sol: R`- [[MM src/price.js]]: الحتة الأولى اتجهزت، والباقي لسه على الديسك.
- التالتة (والتانية) مكانهم في الملف، مش متجهّزين بس. [[q]] بيخرج من غير ما يرجّع اللي فات.
- [[d]] بيقفل **الملف ده** بس ويكمّل على الملف اللي بعده. [[q]] بيقفل كله.

الغلط الشائع: الخوف إن [[n]] أو [[q]] بيمسحوا شغل. الأسئلة في [[git add -p]] عن الـ index، والديسك مبيتلمسش. (في [[restore -p]] الدرس الجاي الكلام ده **مش صحيح**.)` },
            { lvl: 'تطبيق', t: R`من [[mix.sh]] اعمل commitين بالظبط: [[fix: negative sum gives zero]] وفيه سطر واحد، و [[feat: shipping and SAVE20]] وفيه الباقي، وسيب [[console.log]] بره.`, done: R`[[git log --oneline -2]] فيه الاتنين، و [[git diff --numstat]] بيطبع [[1   0   src/price.js]].`, sol: R`~~~bash
git reset -q --hard && sh ../mix.sh      # المعمل من الأول
git add -p src/price.js                  # s  n  e(امسح سطر console.log)  n
git diff --cached                        # سطر + واحد
git commit -m "fix: negative sum gives zero"
git add -p                               # y (coupon)  s  y  n(console.log)  y
git commit -m "feat: shipping and SAVE20"
git diff --numstat
~~~

~~~text git status -s في الآخر
 M src/price.js
~~~

لاحظ إن في الجولة التانية [[s]] فصلت الـ [[console.log]] لوحده من غير [[e]]: سطر الـ [[if]] بقى **ثابت** لأنه دخل commit. أوقات ترتيب الـ commits بيوفر عليك التعديل اليدوي.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك بعد [[e]] بيطلعله [[Your edited hunk does not apply]]. ده اللي كان في الـ editor عنده بعد ما عدّل. إيه الغلطة، ويعمل إيه؟

~~~text
@@ -2,6 +3,8 @@

 export function total(items) {
     let sum = 0
+    if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }
~~~`, done: R`سمّيت السطر الناقص، وعارف يكتب [[y]] ولا [[n]].`, sol: R`مسح سطرين بدل واحد: [[console.log]] (صح، ده كان [[+]]) وسطر الـ [[for]] (غلط، ده **سياق** كان بادئ بمسافة). git بيدوّر على السياق ده في الملف عشان يعرف المكان، فلما نقص مبقاش مطابق.

يكتب [[y]]، ويرجّع السطر بمسافة في أوله:

~~~text
     for (const i of items) sum += i.price * i.qty
~~~

القاعدة: اللي بتلمسه هو السطور اللي أولها [[+]] أو [[-]] بس. و [[n]] كانت هترجّعه للسؤال من غير خسارة.` },
            { lvl: 'تطبيق', t: R`دوّر بنفسك: من شاشة [[?]] بس، من غير الجدول اللي فوق: إيه الفرق بين [[J]] و [[j]]؟ وإزاي توصل لحتة فيها كلمة [[withShipping]] في ملف فيه حتت كتير من غير ما تجاوب على اللي قبلها؟ جرّبها على [[price.js]].`, done: R`وقفت على الحتة التالتة على طول، وجهّزتها لوحدها.`, sol: R`~~~text
git add -p src/price.js
(1/1) ... ? s
(1/3) ... ? /
search for regex? withShip
(3/3) ... ? y
(1/3) ... ? q
~~~

~~~text git diff --cached --stat
 src/price.js | 4 ++++
 1 file changed, 4 insertions(+)
~~~

[[j]] بيروح للي **لسه مقررتش فيها**، و [[J]] للي بعدها حتى لو جاوبت عليها. و [[/]] و [[g]] بيظهروا بس لو فيه أكتر من حتة، فعشان كده [[s]] الأول. لاحظ إن بعد [[y]] على الأخيرة رجع للأولى: هو بيرجع لأي حتة لسه معلّقة.` },
            { lvl: 'تحدي', t: R`عندك ملف جديد [[src/ship.js]] فيه قايمة [[CITIES]] و function اسمها [[canShip]]. دخّل القايمة بس في commit، والـ function في اللي بعده.`, done: R`أول commit فيه سطر واحد من الملف، و [[git status -s]] بينهم كان [[AM]].`, sol: R`~~~js src/ship.js
export const CITIES = ['Cairo', 'Giza']

export function canShip(city) {
  return CITIES.includes(city)
}
~~~

~~~bash
git add -N src/ship.js          # من غيرها: No changes.
git add -p src/ship.js          # e: امسح آخر ٤ سطور (+ الفاضي، والـ function كلها)
git status -s                   # AM src/ship.js
git commit -m "feat: shipping cities"
git commit -am "feat: canShip"  # -a هنا عن قصد: فاضل حاجة واحدة
~~~

~~~text git diff --cached
diff --git a/src/ship.js b/src/ship.js
new file mode 100644
index 0000000..19f7daa
--- /dev/null
+++ b/src/ship.js
@@ -0,0 +1 @@
+export const CITIES = ['Cairo', 'Giza']
~~~

[[s]] مبتنفعش في ملف جديد: كله [[+]] ومفيش سطر ثابت يقسّم عنده. [[e]] هي الوحيدة.

[[AM]]: [[A]] الملف مضاف في الـ index، و [[M]] على الديسك فيه زيادة عنه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git --version
git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'a\nb\nc\nd\n' > f.txt; git add .; git commit -qm one
printf 'TOP\na\nb\nlog\nfix\nc\nd\nEND\n' > f.txt
printf 's\nn\ny\nn\n' | git add -p > /dev/null 2>&1
echo "split: $(git diff --cached -U0 | grep '^+[a-zA-Z]' | tr '\n' ' ')"
git reset -q
cat > ../ed.sh <<'E'
grep -v '^+log' "$1" > "$1.x" && cat "$1.x" > "$1" && rm "$1.x"
E
printf 's\nn\ne\nn\n' | GIT_EDITOR="sh ../ed.sh" git add -p > /dev/null 2>&1
echo "edit: $(git diff --cached -U0 | grep '^+[a-zA-Z]' | tr '\n' ' ')"
echo "disk: $(grep -c . f.txt)"
echo new > n.txt; git add -p n.txt < /dev/null 2>&1 | tail -n 1
git add -N n.txt; git status -s n.txt`, expect: [R`split: +log +fix`, R`edit: +fix`, R`disk: 8`, R`No changes.`, R` A n.txt`] },
          ],
        },
        {
          cmd: "git restore -p و reset -p",
          title: "ارجع في حتة بس: git restore -p و restore --staged -p و reset -p و checkout -p",
          learn: R`تشيل سطر مؤقت من الملف من غير ما تلمس شغلك اللي حواليه، وتخرّج حتة من الـ commit قبل ما يتعمل، وتجيب function واحدة من branch تاني.`,
          out: R`سطر [[console.log]] اختفى من [[src/price.js]] والإصلاح والميزة لسه مكانهم.`,
          desc: R`نفس الشاشة ونفس الحروف بتاعة [[add -p]]، بس الاتجاه عكس. والمهم تقرا السؤال كل مرة، لأن [[y]] معناها بيتغيّر:

[[Unstage this hunk]] بيخرّج من الـ index والملف سليم. و [[Discard this hunk from worktree]] **بيمسح من الملف نفسه**، وده مفيهوش رجوع لو السطور عمرها ما دخلت git.`,
          example: R`git restore -p src/price.js
git restore --staged -p
git restore -p --staged --worktree src/coupon.js
git restore -p --source=cbf35ab src/search.js
git checkout -p feature/gift -- src/gift.js
git diff --cached -U0 | grep -n '^+.*\[temp\]'`,
          lines: [
            R`ارمي حتت من **الملف** وخليه زي اللي في الـ index. ده اللي بيمسح شغل.`,
            R`خرّج حتت من الـ index، والملف زي ما هو. عكس [[add -p]] بالظبط.`,
            R`من الاتنين مع بعض: كأن الحتة دي متكتبتش.`,
            R`هات حتت من نسخة الملف في commit قديم.`,
            R`هات حتت من branch تاني. [[checkout]] الأمر القديم، ولسه منتشر.`,
            R`آخر فحص قبل الـ commit: فيه سطر مؤقت في السطور **المضافة**؟`,
          ],
          try: R`على المعمل بعد [[mix.sh]]: اعمل [[git add -A]] (الغلطة المعتادة)، وبعدين خرّج سطر الـ [[console.log]] بس من الـ index من غير ما تبدأ من الأول.`,
          sol: R`~~~text
git add -A
git restore --staged -p src/price.js
  (1/1) Unstage this hunk [...]? e
~~~

في الـ editor: سيب سطر الـ [[console.log]] بـ [[+]]، وكل سطر [[+]] تاني بدّل الـ [[+]] بمسافة. احفظ واقفل.

~~~bash
git diff -U0              # سطر console.log بس: على الديسك ومش في الـ index
git commit -m "feat: shipping"
~~~

لاحظ إن قاعدة الـ editor اتقلبت عن [[add -p]]. القسم ٢ بيشرحها.`,
          teach: R`## ١. اقرا السؤال

| الأمر | السؤال | [[y]] بتعمل إيه |
|---|---|---|
| [[git add -p]] | Stage this hunk | تدخل الـ index |
| [[git restore --staged -p]] | Unstage this hunk | تخرج من الـ index، والملف زي ما هو |
| [[git reset -p]] أو [[git reset --patch]] | Unstage this hunk | نفس اللي فوق، الاسم القديم |
| [[git restore --patch]] أو [[-p]] | Discard this hunk from worktree | **تتمسح من الملف** |
| [[git checkout --patch]] أو [[-p]] | Discard this hunk from worktree | نفس اللي فوق، الاسم القديم |
| [[git restore -p --staged --worktree]] | Discard this hunk from index and worktree | تتمسح من الاتنين |
| [[git checkout -p BRANCH]] | Apply this hunk to index and worktree | تيجي من هناك لعندك |
| [[git stash -p]] | Stash this hunk | تتشال على الرف |

التلاتة اللي فيهم [[Discard]] هما الخطر. الباقي كله بيترجع.

---

## ٢. [[git restore -p]]: شيل السطر المؤقت

خلّصت شغل، وعايز سطر الطباعة يمشي من الملف. أسهل وقت: **بعد** ما الباقي دخل commit، لأن السطر بيبقى حتة لوحده:

~~~text git restore -p src/price.js
(1/2) Discard this hunk from worktree [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? y
(2/2) Discard this hunk from worktree [y,n,q,a,d,K,J,g,/,e,p,P,?]? n
~~~

~~~text git diff -U0   (بعدها)
diff --git a/src/price.js b/src/price.js
index 3a7e894..0a58691 100644
--- a/src/price.js
+++ b/src/price.js
@@ -13,0 +14 @@ export function withShipping(sum) {
+// keep me
~~~

السطر المؤقت راح، والسطر التاني اللي كنت كاتبه فضل.

### ولو لسه معملتش commit

السطر لازق في الإصلاح، فمحتاج [[e]]. بس **القاعدة مقلوبة**، واللي مكتوب في الـ editor بيقولها:

~~~text آخر شاشة الـ editor في restore -p
# To remove '+' lines, make them ' ' lines (context).
# To remove '-' lines, delete them.
# Lines starting with # will be removed.
# If the patch applies cleanly, the edited hunk will immediately be marked for discarding.
~~~

| | [[add -p]] | [[restore -p]] |
|---|---|---|
| سطر [[+]] عايزه **يفضل** في الملف | (سيبه يدخل) | بدّل [[+]] بمسافة |
| سطر [[+]] عايزه يتشال | امسحه فميدخلش | سيبه [[+]] |

الفكرة: اللي بيفضل معلّم هو اللي الأمر هيشتغل عليه. في [[restore]] الشغل هو المسح، فاللي تسيبه [[+]] هيتمسح من الملف.

سبنا [[console.log]] بس بـ [[+]]، وبدّلنا الباقي كله بمسافات:

~~~text git diff -U0 src/price.js   (بعدها)
diff --git a/src/price.js b/src/price.js
index 8ba04ac..3a7e894 100644
--- a/src/price.js
+++ b/src/price.js
@@ -1,0 +2 @@ const TAX = 0.14
+const SHIPPING = 50
@@ -5,0 +7 @@ export function total(items) {
+    if (sum < 0) return 0
@@ -7,0 +10,4 @@ export function total(items) {
+
+export function withShipping(sum) {
+    return sum + SHIPPING
+}
~~~

> **فخ اتجرّب:** في [[restore -p]] استخدم [[e]] على الحتة **كاملة** من غير [[s]] قبلها. لما قسّمنا الأول وبعدين عدّلنا في النص، git رفض بـ [[Your edited hunk does not apply]] مع إن التعديل سليم، لأن سطور الحتت التانية لسه موجودة في الملف حواليها. (اتجرّب على 2.56 و 2.43، نفس الرفض.)

---

## ٣. [[git restore --staged -p]]: خرّج من الـ commit

عملت [[git add -A]] وفيه حاجة مش المفروض تدخل. جاوبنا [[n]] على [[coupon.js]]، وفي [[price.js]]: [[s]] ثم [[n]] ثم [[y]] ثم [[n]]:

~~~text git status -s
M  src/coupon.js
MM src/price.js
~~~

~~~text git diff -U1   (رجع «مش متجهّز»)
@@ -6,2 +6,4 @@ export function total(items) {
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
+    if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
~~~

الحتة على الديسك، ومش هتدخل الـ commit.

ومن غير [[-p]]، دول بيفضّوا الـ index كله، والديسك زي ما هو:

| الأمر | بيعمل إيه |
|---|---|
| [[git restore --staged .]] | يخرّج كل اللي في الفولدر ده من الـ index |
| [[git reset --mixed]] | نفس الحاجة للريبو كله. [[--mixed]] هي العادي، فـ [[git reset]] لوحدها زيها |
| [[git reset --quiet]] أو [[-q]] | زيها من غير ما يطبع [[Unstaged changes after reset]] وقايمة الملفات |

---

## ٤. [[--source]]: هات حتة من نسخة تانية

عايز البحث القديم من غير [[toLowerCase]]، من commit [[cbf35ab]]:

~~~text git restore -p --source=cbf35ab src/search.js
diff --git b/src/search.js a/src/search.js
index 8009fb2..89bd696 100644
--- b/src/search.js
+++ a/src/search.js
@@ -1,4 +1,3 @@
 export function search(items, text) {
-  const t = text.toLowerCase()
-  return items.filter(i => i.name.toLowerCase().includes(t))
+  return items.filter(i => i.name.includes(text))
 }
(1/1) Apply this hunk to worktree [y,n,q,a,d,e,p,P,?]? y
~~~

هنا [[y]] بتكتب في الملف نسخة الـ commit. والسؤال نفسه اتغيّر لـ [[Apply this hunk]] بدل [[Discard]]: [[-]] اللي عندك وهيروح، و [[+]] اللي جاي من الـ commit القديم.

### فخ: الملف مكانش موجود في الـ commit ده

~~~text git restore -p --source=f4a9317 src/search.js
(1/1) Apply deletion to worktree [y,n,q,a,d,p,P,?]? y
~~~

[[Apply deletion]]! في [[f4a9317]] الملف مكانش اتعمل لسه، فـ «رجّعه زي ما كان» معناها **امسحه**. لو جاوبت [[y]] بسرعة الملف بيروح.

---

## ٥. [[git checkout -p BRANCH]]: من فرع تاني

عايز [[src/gift.js]] بس من [[feature/gift]] من غير merge:

~~~text git checkout -p feature/gift -- src/gift.js
(1/1) Apply addition to index and worktree [y,n,q,a,d,e,p,P,?]? y
~~~

~~~text git status -s
A  src/gift.js
~~~

نزل في الملف **وفي الـ index** مع بعض. ولو كتبته من غير اسم ملف هيعرض عليك كل الفروق، ومنها حاجات عندك أحدث من هناك. حدّد الملف دايمًا.

---

## ٦. سطور مؤقتة متوصلش الـ commit

الطريقة اللي بتريّح: **علامة مميزة**. بدل [[console.log(sum)]] اكتب [[console.log('[temp] sum', sum)]]. ساعتها فحص واحد بيكفي:

~~~text git diff --cached -U0 | grep -n '^+.*\[temp\]'
15:+    console.log('[temp] sum', sum)
~~~

- [[--cached]]: اللي داخل الـ commit، مش اللي على الديسك.
- [[^+]]: السطور المضافة. من غيرها سطر **اتمسح** فيه العلامة كان هيوقفك.
- العلامة لازم تبقى مميزة: لو دوّرت على [[temp]] بس، هيمسك [[temperature]] و [[temp_dir]] السليمة.

### فخ: الفحص طبع ومحدش وقف

~~~bash
git diff --cached | grep '\[temp\]'; git commit -m "feat: x" && git push
~~~

الـ [[grep]] طبع السطر، والـ commit والـ push اتعملوا برضه: [[;]] مبتبصش على نتيجة اللي قبلها. والفحص لازم **يفشل** عشان يوقف:

~~~bash
! git diff --cached -U0 | grep '^+.*\[temp\]' && git commit -m "feat: x"
~~~

[[!]] بتقلب: لقى = فشل، فـ [[&&]] بتقف. ونفس الفكرة مع أي أداة: [[npm run lint && git push]]، مش [[npm run lint; git push]]. والحل اللي مبيتنسيش هو hook: مشروع [[no-debug.sh]] في الوحدة دي.

---

## ٧. مسحت بالغلط؟

| الحالة | ترجع؟ |
|---|---|
| عمره ما دخل git (لا [[add]] ولا stash) | لأ من git. جرّب Local History في VS Code (القايمة Timeline) أو [[Ctrl+Z]] والملف مفتوح |
| دخل الـ index مرة بـ [[add]] | غالبًا أيوه، من [[git fsck --lost-found]] |
| كان في commit | أيوه، من [[git reflog]] |

التانية: [[git add]] بيخزّن محتوى الملف جوه [[.git]] من ساعتها، حتى لو معملتش commit:

~~~bash
git fsck --lost-found               # dangling blob 7a2c468...
git show 7a2c468 | head -1          # هو ده؟
git show 7a2c468 > src/coupon.js    # رجّعه
~~~

[[blob]] يعني محتوى ملف من غير اسمه، فبتتعرف عليه من اللي جواه. وده سبب كافي إنك تعمل [[git add]] كل شوية على شغل مهم.

## الخلاصة

- [[Unstage]] آمنة، و [[Discard]] بتمسح.
- [[e]] في [[restore -p]]: اللي يفضل بمسافة، واللي يتمسح [[+]]، ومن غير [[s]] قبلها.
- [[Apply deletion]] معناها الملف هيتمسح.
- الفحص اللي مبيفشلش مش فحص.`,
          deep: {
            why: R`[[git restore FILE]] بيرمي الملف كله، و [[git reset]] بيفضّي الـ index كله. غالبًا المشكلة سطر أو اتنين. من غير [[-p]] بتضطر ترجّع كله وتكتب اللي ضاع تاني.`,
            how: R`كل الأوامر دي بتعمل diff بين نسختين وتطبّق الحتت اللي اخترتها **بالعكس** على واحدة منهم. [[restore -p]] بيقارن الـ index بالملف وبيطبّق على الملف. و [[restore --staged -p]] بيقارن [[HEAD]] بالـ index وبيطبّق على الـ index. ولما تدي [[--source]]، النسخة الأولى بتبقى الـ commit اللي اديته. عشان كده قاعدة [[e]] مقلوبة: الـ patch بيتطبّق معكوس، فسطر [[+]] معناه «شيله».`,
            when: R`[[restore --staged -p]] بعد [[git add -A]] متسرّع. و [[restore -p]] بعد ما تخلّص debugging. و [[--source]] لما تصليح كسر حاجة وعايز حتة من القديم. و [[checkout -p BRANCH]] لما تحتاج function واحدة من فرع لسه متدمجش.`,
            mistakes: R`تجاوب [[y]] على [[Discard]] بعادة إيدك من [[add -p]]. وتمسح السطر في [[e]] بدل ما تبدّله بمسافة. وتجيب من commit الملف مكانش فيه. وتفصل الفحص عن الـ commit بـ [[;]]. ولو مش متأكد: [[git stash push -- FILE]] الأول، وبعدين امسح براحتك.`,
          },
          ref: [
            { t: "git docs: git-restore", url: "https://git-scm.com/docs/git-restore" },
            { t: "git docs: git-reset", url: "https://git-scm.com/docs/git-reset" },
            { t: "git docs: git-checkout", url: "https://git-scm.com/docs/git-checkout" },
            { t: "Pro Git: Interactive Staging", url: "https://git-scm.com/book/en/v2/Git-Tools-Interactive-Staging" },
          ],
          pre: ["git/git restore", { to: "git/git add -p: s و e و add -i", why: R`نفس الحروف، ولازم تبقى عارف [[s]] و [[e]]` }],
          practice: [
            { lvl: 'سريع', t: R`لكل موقف الأمر: (١) عملت [[add]] لحتة مش عايزها في الـ commit ده. (٢) حتة كتبتها وطلعت فكرة وحشة، ارميها خالص. (٣) عايز دالة من [[feature/gift]]. (٤) عايز تفضّي الـ index كله وتسيب الملفات. وأنهي فيهم ممكن يضيّع شغل؟`, done: R`الأربعة، وحددت التاني.`, sol: R`1. [[git restore --staged -p]]
2. [[git restore -p]]. هو ده اللي بيضيّع، ولو الحتة في الـ index كمان زوّد [[--staged --worktree]].
3. [[git checkout -p feature/gift -- src/gift.js]]
4. [[git restore --staged .]] أو [[git reset --quiet]]

الغلط الشائع: [[git checkout -p]] من غير اسم branch بيعمل حاجة تانية خالص (بيرمي من الملف). وجود اسم بيقلب المعنى من «ارمي» لـ «هات».` },
            { lvl: 'تطبيق', t: R`من [[mix.sh]] على طول، من غير أي commit: امسح سطر [[console.log]] من الملف نفسه بـ [[git restore -p]] بس، وكل الباقي يفضل على الديسك.`, done: R`[[git diff --numstat src/price.js]] بيطبع [[6   0]] بدل [[7   0]].`, sol: R`~~~text
git restore -p src/price.js
(1/1) Discard this hunk from worktree [y,n,q,a,d,s,e,p,P,?]? e
~~~

في الـ editor بدّل الـ [[+]] بمسافة في كل السطور **ما عدا** سطر [[console.log]]:

~~~text
@@ -1,7 +1,14 @@
 const TAX = 0.14
 const SHIPPING = 50

 export function total(items) {
     let sum = 0
     for (const i of items) sum += i.price * i.qty
+    console.log('[temp] sum', sum)
     if (sum < 0) return 0
     return Math.round(sum * (1 + TAX) * 100) / 100
 }

 export function withShipping(sum) {
     return sum + SHIPPING
 }
~~~

من غير [[s]] الأول (الفخ في القسم ٢). ولو سبت كل الـ [[+]] زي ما هي، كل شغلك هيتمسح.

أسهل في الحقيقة تفتح الملف وتمسح السطر. [[restore -p]] بيكسب لما السطور المؤقتة في ٦ ملفات: بيعدّي بيك عليها واحدة واحدة.` },
            { lvl: 'تطبيق', t: R`صلّح: السطر ده في سكربت النشر: [[npm run lint; git push]]. النشر طلع والـ lint كان فيه ٣ أخطاء. اشرح ليه في سطر، وصلّحه، وبعدين اعمل نفس الحاجة لفحص [[grep]] على [[[temp]]].`, done: R`جرّبت الاتنين: مع وجود المشكلة الأمر التاني **مشتغلش**.`, sol: R`[[;]] معناها «وبعدها»، مش «لو نجح». [[&&]] بتشغّل اللي بعدها لو رقم خروج اللي قبلها صفر بس.

~~~bash
npm run lint && git push
~~~

و [[grep]] بالعكس: رقم خروجه صفر لما **يلاقي**، يعني لما فيه مشكلة:

~~~bash
! git diff --cached -U0 | grep '^+.*\[temp\]' && git commit -m "feat: x"
~~~

~~~text التجربة من غير مشروع
$ false; echo "اتنفذ"          ← اتنفذ
$ false && echo "اتنفذ"        ← (ولا حاجة)
$ ! echo '[temp]' | grep temp && echo "commit"
[temp]                          ← والـ commit متعملش
~~~

في PowerShell 7: [[npm run lint && git push]] شغالة. وفي 5.1 مفيش [[&&]]: [[npm run lint; if ($LASTEXITCODE -eq 0) { git push }]].` },
            { lvl: 'تطبيق', t: R`حالة: عملت [[git add src/coupon.js]] وبعدين بالغلط [[git restore --staged --worktree src/coupon.js]]. التعديل (كود [[SAVE20]]) راح من الملف ومن الـ index ومفيش commit. رجّعه.`, done: R`[[grep SAVE20 src/coupon.js]] بيلاقيه.`, sol: R`~~~bash
# اعمل المشكلة
git reset -q --hard && sh ../mix.sh && git add src/coupon.js
git restore --staged --worktree src/coupon.js
grep SAVE20 src/coupon.js        # ولا حاجة
# الحل
git fsck --lost-found 2>/dev/null | grep blob
git show 7a2c468                 # جرّب كل blob لحد ما تلاقيه
git show 7a2c468 > src/coupon.js
git status -s
~~~

لو الـ blobs كتير، دوّر جواهم مرة واحدة:

~~~bash
git fsck --lost-found 2>/dev/null | awk '$2 == "blob" {print $3}' |
  while read b; do git show $b | grep -q SAVE20 && echo $b; done
~~~

ليه اشتغلت؟ [[git add]] كتب المحتوى في [[.git/objects]]. الـ [[restore]] شال **الإشارة** ليه بس. وبيفضل حوالي أسبوعين قبل ما [[git gc]] ينضّفه. ولو مكنتش عملت [[add]]، مكانش هيبقى فيه حاجة ترجع.` },
            { lvl: 'تحدي', t: R`اقرا وتوقّع، وبعدين جرّب: [[git restore -p --source=f4a9317 src/search.js]] وجاوب [[y]]. الملف هيبقى إيه؟ وليه؟ وبعدين هات نسخته **الأولى** (من غير [[toLowerCase]]) بطريقتين: بـ [[-p]] ومن غيرها.`, done: R`عارف ليه اتمسح، ورجّعته، و [[git diff]] في الآخر بيوري سطر الـ [[filter]] القديم.`, sol: R`هيتمسح. [[f4a9317]] (إصلاح الضريبة) على main قبل ما البحث يتدمج، فالملف مش موجود فيه، و «زي ما كان هناك» = مش موجود. والشاشة قالتها: [[Apply deletion to worktree]].

~~~bash
git restore src/search.js                            # رجّعه
git log --oneline --follow -- src/search.js          # أول نسخة: cbf35ab
git restore -p --source=cbf35ab src/search.js        # y
git diff
~~~

~~~text git diff
diff --git a/src/search.js b/src/search.js
index 8009fb2..89bd696 100644
--- a/src/search.js
+++ b/src/search.js
@@ -1,4 +1,3 @@
 export function search(items, text) {
-  const t = text.toLowerCase()
-  return items.filter(i => i.name.toLowerCase().includes(t))
+  return items.filter(i => i.name.includes(text))
 }
~~~

والطريقة التانية من غير [[-p]]: [[git restore --source=cbf35ab src/search.js]]. هنا نفس النتيجة لأننا عايزين الملف كله. [[-p]] بتفرق لما تعوز حتة من القديم وتسيب حتة.

قبل ما تستخدم [[--source]]: [[git ls-tree --name-only COMMIT src/]] يقولك الملف كان موجود ولا لأ.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'a\nb\nc\nd\ne\nf\ng\nh\ni\nj\n' > f.txt; git add .; git commit -qm one
printf 'TOP\na\nb\nc\nd\ne\nf\ng\nh\ni\nj\nEND\n' > f.txt; git add .
printf 'y\nn\n' | git restore --staged -p > /dev/null 2>&1
echo "staged: $(git diff --cached -U0 | grep '^+[A-Z]') disk: $(grep -c . f.txt)"
git add .; printf 'y\nn\n' | git restore -p --staged --worktree > /dev/null 2>&1
echo "both: $(git diff HEAD -U0 | grep '^+[A-Z]')"
git reset -q --hard; echo precious > p.txt; git add p.txt; git restore --staged p.txt; rm p.txt
b=$(git fsck --lost-found 2>/dev/null | awk '$2 == "blob" {print $3}'); for x in $b; do git show $x | grep precious; done
echo 'x [temp]' >> f.txt; git add .
if ! git diff --cached -U0 | grep -q '^+.*\[temp\]'; then echo committed; else echo blocked; fi`, expect: [R`staged: +END disk: 12`, R`both: +END`, R`precious`, R`blocked`] },
          ],
        },
        {
          cmd: "git stash --keep-index و --staged و branch",
          title: "الـ stash بعمق: --keep-index و --staged و -p و --index و branch، وترجّع stash اتمسح",
          learn: R`تختبر اللي داخل الـ commit لوحده، وتشيل حتة من شغلك بس على الرف، وتطلع من conflict في [[pop]]، وترجّع stash مسحته بالغلط.`,
          out: R`بعد [[git stash drop]] بالغلط، [[git stash list]] بيرجّع [[stash@{0}: half search]] وشغلك فيه.`,
          desc: R`درس «git stash» شرح الأساس: [[push]] و [[list]] و [[pop]]. هنا اللي بيخليه أداة يومية: تختار **إيه** يتشال وإيه يفضل.

أهم فكرة: الـ stash نفسه commit عادي مخفي. فلو مسحته ينفع يترجع، وينفع يتبعت لجهاز تاني، وينفع تفتحه في branch لوحده.`,
          example: R`git stash push --keep-index -u -m "rest"
git stash push --staged -m "coupon only"
git stash push -p -m "debug"
git stash push -m "price" -- src/price.js
git stash show -p -u stash@{0}
git stash pop --index
git stash branch wip/shipping stash@{0}`,
          lines: [
            R`شيل الكل، بس **سيب** اللي في الـ index مكانه. كده الشجرة = اللي هيدخل الـ commit، فتختبره.`,
            R`العكس: شيل اللي في الـ index بس، وسيب الباقي تشتغل فيه.`,
            R`اختار حتة حتة، بنفس شاشة [[add -p]].`,
            R`ملفات معيّنة. الأسامي بعد [[--]].`,
            R`شوف اللي جواه قبل ما ترجّعه. [[-u]] عشان الملفات الجديدة تظهر كمان.`,
            R`رجّعه، واللي كان متجهّز يرجع متجهّز. من غيرها كله بيرجع «مش متجهّز».`,
            R`افتح branch من المكان اللي الـ stash اتعمل عنده، وطبّقه هناك وامسحه. مفيش conflict.`,
          ],
          try: R`على المعمل بعد [[mix.sh]]: جهّز [[src/coupon.js]] بس، وخلّي الشجرة فيها اللي هيدخل الـ commit وبس، واتأكد، واعمل الـ commit، ورجّع الباقي.`,
          sol: R`~~~bash
git add src/coupon.js
git stash push -q --keep-index -u -m "rest"
git status -s                     # M  src/coupon.js   بس
grep -c SHIPPING src/price.js     # 0: الباقي مش موجود دلوقتي
git commit -m "feat: SAVE20"
git stash pop -q
git status -s                     #  M src/price.js
~~~

الخطوة التالتة هي المكان اللي بتشغّل فيه الاختبارات في مشروع حقيقي.`,
          teach: R`## ١. إيه يتشال وإيه يفضل

الحالة: [[coupon.js]] متجهّز، و [[price.js]] متعدّل، و [[todo.txt]] جديد، و [[debug.log]] متجاهَل:

~~~text git status -s --ignored
M  src/coupon.js
 M src/price.js
?? todo.txt
!! debug.log
~~~

| الأمر | بيشيل |
|---|---|
| [[git stash push]] | المتجهّز والمتعدّل. الجديد بيفضل |
| [[git stash push -u]] | المتجهّز والمتعدّل، والجديد كمان |
| [[git stash push --all]] أو [[-a]] | والمتجاهَل كمان ([[node_modules]] و [[.env]]!) |
| [[git stash push --keep-index]] أو [[-k]] | كله، **بس المتجهّز بيفضل مكانه كمان** |
| [[git stash push --staged]] أو [[-S]] | المتجهّز بس، والباقي مكانه |
| [[git stash push --patch]] أو [[-p]] | الحتت اللي تجاوب عليها بـ [[y]] |
| [[git stash push -- FILE]] | الملفات اللي كتبت أساميها بس |
| [[git stash push --quiet]] أو [[-q]] | نفس الشغل من غير رسالة، للسكربتات |

[[--all]] خطر صغير: بيشيل [[.env]] و [[node_modules]] من مكانهم، فالمشروع بيقف لحد ما ترجّعه.

---

## ٢. [[--keep-index]]: اختبر اللي داخل الـ commit

بعد [[add -p]] السؤال: الحتة دي شغالة **لوحدها**؟

~~~text git stash push --keep-index ثم git status -s
M  src/coupon.js
?? todo.txt
~~~

(زوّد [[-u]] لو فيه ملفات جديدة زي [[todo.txt]]: ممكن يكون ملف جديد هو اللي مخلي الكود شغال.)

الدورة كلها:

~~~bash
git add -p
git stash push -q --keep-index -u -m rest
npm test                                   # على الجزء ده بس
git commit -m "feat: SAVE20"               # لو نجح
git stash pop -q
~~~

### الفخ: الـ stash فيه المتجهّز كمان

~~~text git stash show   (بعد --keep-index)
 src/coupon.js | 2 +-
 src/price.js  | 7 +++++++
 2 files changed, 8 insertions(+), 1 deletion(-)
~~~

[[coupon.js]] جوه الـ stash **وكمان** على الديسك. لو عملت commit زي ما هو، الـ [[pop]] بيعدّي عادي. بس لو عدّلته قبل الـ commit (أو formatter عدّله):

~~~text git stash pop
Auto-merging src/coupon.js
CONFLICT (content): Merge conflict in src/coupon.js
~~~

الحل في القسم ٥. ولو عايز اختبار من غير ما تلمس شجرتك خالص: مشروع [[staged-test.sh]].

---

## ٣. [[--staged]] و [[-p]]: شيل حتة بس

[[--staged]]: جهّز اللي عايز تركنه، وشيله:

~~~text git stash push --staged -m 'coupon only' ثم git status -s
 M src/price.js
?? todo.txt
~~~

[[coupon.js]] راح على الرف، و [[price.js]] زي ما هو.

**فخ:** لو نفس الملف فيه متجهّز **وفيه** تعديل فوقيه لازق فيه ([[MM]]):

~~~text
Saved working directory and index state WIP on main: 1803a03 fix: round total to 2 decimals
error: patch failed: src/price.js:7
error: src/price.js: patch does not apply
Cannot remove worktree changes
~~~

بص على الترتيب: [[Saved]] وبعدها خطأ. يعني الـ stash **اتعمل**، والملفات متغيرتش. متعيدش الأمر، وإلا هيبقى عندك اتنين. إما [[git stash drop]] وجرّب [[-p]]، أو جهّز الملف كله.

[[-p]] نفس الشاشة بسؤال [[Stash this hunk]]، و [[y]] = شيلها على الرف:

~~~text git stash push -p -m debug src/price.js   (s ثم n ثم y ثم n)
Saved working directory and index state On main: debug
~~~

---

## ٤. [[pop]] بيرجّع إيه بالظبط

| الأمر | المتجهّز بيرجع | الـ stash بعدها |
|---|---|---|
| [[git stash pop]] | متعدّل بس، مش متجهّز | اتمسح |
| [[git stash pop --index]] | متجهّز زي ما كان | اتمسح |
| [[git stash apply --index]] | متجهّز زي ما كان | موجود |

~~~text git status -s بعد git stash pop --index
M  src/coupon.js
 M src/price.js
?? todo.txt
~~~

لو تعبت في [[add -p]] وعملت stash، [[--index]] هي اللي بتحافظ على التقسيمة.

### شوف جواه الأول

[[git stash show]] ملخص، و [[git stash show -p]] الـ diff. والاتنين **مبيقولوش** على الملفات الجديدة:

~~~text git stash show -u
 src/coupon.js | 2 +-
 src/price.js  | 7 +++++++
 todo.txt      | 1 +
 3 files changed, 9 insertions(+), 1 deletion(-)
~~~

من غير [[-u]] كان هيطبع ملفين بس، وتفتكر إن [[todo.txt]] ضاع.

---

## ٥. لما [[pop]] يقف

### حالة ١: عندك تعديل على نفس الملف

~~~text git stash pop
error: Your local changes to the following files would be overwritten by merge:
	src/price.js
Please commit your changes or stash them before you merge.
Aborting
~~~

مفيش حاجة حصلت. اعمل commit أو stash للي عندك الأول.

### حالة ٢: ملف جديد بنفس الاسم موجود

~~~text
new.txt already exists, no checkout
error: could not restore untracked files from stash
~~~

غيّر اسم الملف اللي عندك، وجرّب تاني.

### حالة ٣: conflict

الـ stash **بيفضل** على الرف ([[The stash entry is kept]]). فأحسن مخرج: ارجع زي ما كنت، وافتحه في branch:

~~~bash
git restore --staged --worktree .      # بيرمي ناتج الـ pop اللي وقع (كان شغلك التاني في commit؟)
git stash branch wip/shipping
~~~

~~~text git stash branch wip/shipping stash@{0}
Switched to a new branch 'wip/shipping'
~~~

[[git stash branch]] بيرجع للـ commit اللي الـ stash اتعمل عليه بالظبط، فبيتطبّق من غير conflict، وبيمسحه من الرف. وبعدها تعمل commit، وتدمج بطريقة عادية.

> أول أمر بيمسح أي تعديل متعملوش commit. لو كان عندك شغل تاني قبل الـ [[pop]]، حفّظه الأول.

---

## ٦. مسحت stash بالغلط

~~~text git stash drop
Dropped refs/stash@{0} (b627ab1c49617cd5e5d6f84a9d2f98bce7bbf4a5)
~~~

الهاش اللي بين القوسين هو كل اللي محتاجه:

~~~bash
git stash apply b627ab1       # رجّع الشغل على طول
git stash store -m "half search" b627ab1    # أو رجّعه على الرف
~~~

الشاشة اتقفلت والهاش راح؟

~~~bash
git fsck --unreachable --no-reflogs | grep commit | cut -d' ' -f3 |
  xargs git log --no-walk --format='%h %s'
~~~

~~~text الناتج
a114dd1 index on main: 1803a03 fix: round total to 2 decimals
b627ab1 On main: half search
~~~

السطر اللي فيه رسالتك هو المطلوب، واللي أوله [[index on]] ده جزء منه. وده سبب كمان إنك تكتب [[-m]] دايمًا.

وده بيشتغل لأن الـ stash commit حقيقي:

~~~text git log --oneline --graph b627ab1
*   b627ab1 On main: half search
|\
| * a114dd1 index on main: 1803a03 fix: round total to 2 decimals
|/
* 1803a03 fix: round total to 2 decimals
~~~

اتنين: واحد للملفات، وواحد للـ index. ومع [[-u]] بيبقى فيه تالت للملفات الجديدة.

| الأمر | بيعمل إيه |
|---|---|
| [[git stash drop]] | يمسح واحد بس (الأخير لو مكتبتش رقمه) |
| [[git stash clear]] | يمسح **الرف كله** من غير ما يسأل ولا يطبع هاشات |
| [[git stash save]] | الشكل القديم لـ [[push -m]]. هتشوفه في شروحات قديمة، استخدم [[push]] |

قبل [[clear]] بص على [[git stash list]]. ولو عملتها، [[fsck]] اللي فوق لسه ينفع.

---

## ٧. من جهاز لجهاز: [[git stash export]]

من Git 2.51:

~~~bash
git stash export --to-ref refs/stashes/ahmed
git push origin refs/stashes/ahmed
# على الجهاز التاني
git fetch origin refs/stashes/ahmed:refs/stashes/ahmed
git stash import refs/stashes/ahmed
~~~

~~~text git stash list على الجهاز التاني
stash@{0}: On main: work in progress
~~~

[[--to-ref]] بيكتب كل الـ stashes في ref عادي يتبعت بـ push. على 2.43 بيطلع [[unknown option]]، وفيه طريقة بتشتغل على كل الإصدارات في مشروع [[wip.sh]].

> اللي بتبعته بيبقى على السيرفر، وأي حد عنده صلاحية على الريبو يقدر يجيبه. بص على [[git stash show -p -u]] الأول، خصوصًا لو استخدمت [[--all]].

## الخلاصة

- قبل commit جزئي: [[push -k -u]]، اختبر، commit، [[pop]].
- رجّع بـ [[--index]] لو كنت مقسّم.
- [[pop]] عمل conflict: [[stash branch]].
- اتمسح: الهاش أو [[fsck]].
- الـ stash لساعات، مش لأيام. أكتر من كده: branch و commit.`,
          deep: {
            why: R`الشغل الحقيقي متلخبط: نص إصلاح ونص ميزة وفجأة حاجة عاجلة. الـ stash العادي كله أو ولا حاجة. الخيارات دي بتخليك تفصل بالظبط، وتتأكد إن اللي هتبعته شغال لوحده مش بالصدفة.`,
            how: R`[[push]] بيعمل commit من الملفات وcommit من الـ index، وبيخلي [[refs/stash]] يشاور عليه، وبعدين بيرجّع الشجرة زي [[HEAD]]. الرف اللي بتشوفه هو الـ reflog بتاع [[refs/stash]]، وعشان كده الشكل [[stash@{1}]]. [[drop]] بيمسح سطر من الـ reflog، والـ commit نفسه بيفضل في [[.git/objects]] لحد ما الـ gc ينضّفه. و [[pop]] = [[apply]] (وهو merge عادي، فممكن يعمل conflict) وبعدها [[drop]] لو نجح.`,
            when: R`[[-k]] قبل كل commit جزئي. و [[-S]] لما تكتشف إن اللي جهّزته مش وقته. و [[-p]] لأكواد الـ debugging اللي هتحتاجها تاني. و [[branch]] لما الـ stash يبقى قديم والكود اتغيّر حواليه.`,
            mistakes: R`تنسى [[-u]] فالملف الجديد يفضل ويخلي الاختبار ينجح بالصدفة. وتستخدم [[--all]] فـ [[.env]] يختفي. وتعيد [[--staged]] بعد ما قال خطأ. وتعمل [[clear]] قبل ما تبص. وتسيب شغل أسبوع على الرف من غير رسالة.`,
          },
          ref: [
            { t: "git docs: git-stash", url: "https://git-scm.com/docs/git-stash" },
            { t: "Pro Git: Stashing and Cleaning", url: "https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning" },
          ],
          pre: ["git/git stash", { to: "git/git add -p: s و e و add -i", why: R`[[--keep-index]] بييجي بعد اختيار الحتت` }],
          practice: [
            { lvl: 'سريع', t: R`أنهي خيار؟ (١) الملف الجديد كمان يتشال. (٢) اللي جهّزته بس يتشال. (٣) اللي جهّزته **يفضل** والباقي يتشال. (٤) التقسيمة بين متجهّز ومش متجهّز ترجع زي ما كانت. (٥) تشوف الـ diff اللي جوه [[stash@{1}]].`, done: R`الخمسة، ومش متلخبط بين التاني والتالت.`, sol: R`1. [[git stash push -u]]
2. [[git stash push --staged]]
3. [[git stash push --keep-index]]
4. [[git stash pop --index]]
5. [[git stash show -p stash@{1}]]، و [[-u]] لو فيه ملفات جديدة.

الغلط الشائع: [[--index]] و [[--keep-index]] شبه بعض في الاسم. الأولى مع **الرجوع**، والتانية مع **الشيل**.

في PowerShell اكتب [['stash@{0}']] بين quotes، لأن [[@{}]] ليها معنى هناك.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: عندك ملفين متعدّلين وملف جديد [[todo.txt]]، وعملت [[git stash push -u]]. [[git stash show]] هيقول كام ملف؟ لو زميلك قال «[[todo.txt]] ضاع»، تثبتله إزاي إنه موجود من غير ما ترجّع الـ stash؟`, done: R`طبعت اسم الملف من جوه الـ stash والشجرة لسه نضيفة.`, sol: R`بيقول ٢ بس:

~~~text git stash show
 src/coupon.js | 2 +-
 src/price.js  | 7 +++++++
 2 files changed, 8 insertions(+), 1 deletion(-)
~~~

~~~bash
git stash show -u                            # ٣ ملفات
git show 'stash@{0}^3:todo.txt'              # محتواه نفسه
~~~

~~~text git ls-tree -r --name-only 'stash@{0}^3'
todo.txt
~~~

الملفات الجديدة متخزنة في الـ parent **التالت** للـ commit بتاع الـ stash ([[^3]]، من درس «سمّي أي commit»). [[show]] بيقارن الأول بالملفات المتابَعة بس، فمش شايفه.` },
            { lvl: 'تطبيق', t: R`حالة: كتبت [[git stash drop]] بدل [[git stash pop]]، وبعدها [[clear]] في الترمنال فالهاش راح من الشاشة. اعمل الموقف على المعمل ورجّع الشغل.`, done: R`السطر اللي كتبته رجع في [[src/search.js]]، وعارف فين في ناتج [[fsck]] السطر المطلوب.`, sol: R`~~~bash
echo "// half" >> src/search.js
git stash push -m "half search"
git stash drop
# الحل
git fsck --unreachable --no-reflogs | grep commit | cut -d' ' -f3 |
  xargs git log --no-walk --format='%h %s'
git stash apply b627ab1          # الهاش بتاعك مختلف
git diff
~~~

- خُد السطر اللي فيه [[On main: half search]]. اللي أوله [[index on main]] ده نسخة الـ index.
- [[--no-walk]]: اطبع الـ commits دي بس من غير اللي قبلها.
- [[apply]] مع هاش شغال، [[pop]] لأ: [[pop]] محتاج مكان على الرف يمسحه.

**لو متعدّدين ومن غير رسالة:** شوف كل واحد بـ [[git show --stat HASH]]. اعملها في أقرب وقت: الـ gc بينضّف اللي ملوش اسم بعد مدة (أسبوعين في العادي).` },
            { lvl: 'تطبيق', t: R`اعمل الـ conflict بتاع [[--keep-index]] عن قصد: جهّز [[coupon.js]]، وشيل الباقي بـ [[-k]]، وعدّل [[0.20]] لـ [[0.2]] واعمل commit، وبعدين [[pop]]. واطلع منه بحيث [[coupon.js]] تبقى نسخة الـ commit و [[price.js]] ترجع كاملة.`, done: R`[[git status -s]] فيه [[price.js]] بس، و [[git stash list]] فاضية.`, sol: R`~~~bash
git add src/coupon.js
git stash push -q --keep-index -m rest
sed -i 's/SAVE20: 0.20/SAVE20: 0.2/' src/coupon.js
git commit -qam "feat: SAVE20"
git stash pop                                   # CONFLICT
git restore --source=HEAD --staged --worktree src/coupon.js   # نسختي أنا
git restore --staged src/price.js               # رجّعه «مش متجهّز»
git diff --stat
git stash drop                                  # هو ساب الـ stash
~~~

(على الماك: [[sed -i '']] بدل [[sed -i]].)

- الـ stash فيه نسخة [[coupon.js]] القديمة ([[0.20]])، والـ commit فيه [[0.2]]: نفس السطر بشكلين.
- [[price.js]] اتطبّق سليم، فمش محتاج غير إنه يخرج من الـ index.
- [[drop]] بإيدك في الآخر، **بعد** ما تتأكد من الـ diff.

ده اللي بيحصل مع أي pre-commit hook بيعمل format. أدوات زي [[lint-staged]] بتعمل stash جواها وبتتعامل مع الحالة دي.` },
            { lvl: 'تحدي', t: R`عندك stash عمره شهر، والكود على main اتغيّر كتير. عايز تكمّل الشغل ده في branch لوحده، والـ stash يتمسح، ومن غير أي conflict. وبعدين هات عليه الجديد من main. اكتب الخطوات واعملها على المعمل.`, done: R`[[git log --oneline --graph]] بيوري الـ branch طالع من الـ commit القديم، وفيه شغلك في commit.`, sol: R`~~~bash
sh ../mix.sh && git stash push -q -m "shipping"
sed -i 's/i\.price \* i\.qty/i.price * (i.qty || 1)/' src/price.js   # main اتغيّر في نفس المكان
git commit -qam "fix: default qty"

git stash branch wip/shipping        # رجع للـ commit القديم وطبّق ومسح
git status -s                        # شغلك كامل، مفيش conflict
git commit -qam "feat: shipping (wip)"
git merge main                       # دلوقتي الـ conflict (لو فيه) بيتحل مرة واحدة وبأدواته
~~~

ليه أحسن من [[pop]] على main؟ لأن الشغل بقى **محفوظ في commit** قبل ما تبدأ تحل أي conflict. لو لخبطت: [[git merge --abort]] وارجع. مع [[pop]] الحل بيتلخبط مع شغلك ومفيش نقطة ترجعلها.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo a > a.js; echo b > b.js; git add .; git commit -qm one
echo a2 > a.js; echo b2 > b.js; echo n > new.txt; git add a.js
git stash push -q --keep-index -u -m rest
echo "kept: $(git status -s | tr '\n' ' ')b=$(cat b.js)"
git commit -qm two; git stash pop -q; echo "back: $(git status -s | tr '\n' ' ')"
git add b.js; git stash push -q --staged -m onlyb; echo "staged: $(git status -s)"
echo "show: $(git stash show --name-only)"
git stash pop -q --index; echo "index: $(git status -s b.js)"
git stash push -q -m lost; git stash drop -q
h=$(git fsck --unreachable --no-reflogs 2>/dev/null | grep commit | cut -d' ' -f3 | xargs git log --no-walk --format='%H %s' | grep 'On main: lost' | cut -d' ' -f1)
git stash apply -q "$h"; echo "recovered: $(cat b.js)"`, expect: [R`kept: M  a.js b=b`, R`back:  M b.js ?? new.txt`, R`staged: ?? new.txt`, R`show: b.js`, R`index: M  b.js`, R`recovered: b2`] },
          ],
        },
        {
          cmd: "git diff > x.patch و git apply",
          title: "التعديل كملف: git diff في patch، و git apply يطبّقه",
          learn: R`تبعت تعديل من غير push، وتجرّبه قبل ما يلمس حاجة، وتطبّق جزء منه، وتعكسه، وتفهم ليه ملف من PowerShell القديم بيترفض.`,
          out: R`[[git apply --check ship.patch]] مبيطبعش حاجة، وبعد [[git apply]] الـ [[git diff]] زي الأصلي بالظبط.`,
          desc: R`ناتج [[git diff]] مش للقراية بس: ده وصفة كاملة يقدر أي حد يطبّقها. احفظه في ملف [[.patch]]، ابعته في أي مكان، و [[git apply]] يعمله عنده.

بتحتاجه لما زميل معندوش صلاحية على الريبو، أو سيرفر من غير GitHub، أو تعديل لسه مش commit وعايز تجرّبه على جهاز تاني. ولو الشغل commits كاملة، الدرس الجاي ([[format-patch]]) أحسن لأنه بيشيل الرسالة واسم صاحبها.`,
          example: R`git diff --output=../ship.patch
git apply --stat ../ship.patch
git apply --check ../ship.patch
git apply ../ship.patch
git apply -R ../ship.patch
git apply --cached ../ship.patch
git apply --exclude='src/price.js' ../ship.patch
git apply --3way ../ship.patch`,
          lines: [
            R`اكتب الـ diff في ملف. [[--output]] بتخلي git هو اللي يكتب، فشغالة زي بعض في كل shell (القسم ٣).`,
            R`فيه إيه؟ ملخص من غير ما يطبّق.`,
            R`هيركب ولا لأ؟ ساكت = أيوه، ورقم الخروج صفر.`,
            R`طبّق على الملفات. **كله أو ولا حاجة**: لو حتة واحدة مركبتش مفيش ملف بيتغيّر.`,
            R`[[--reverse]]: اعكسه، كأنه متعملش.`,
            R`على الـ index بس، والملفات على الديسك زي ما هي.`,
            R`كل الـ patch ما عدا الملفات دي.`,
            R`لو الكود اتغيّر حوالين المكان: حاول merge، وسيب علامات conflict بدل ما ترفض.`,
          ],
          try: R`على المعمل بعد [[mix.sh]]: احفظ الشغل كـ patch برة الريبو، وامسحه من الشجرة بـ [[git restore .]]، ورجّعه من الملف، واتأكد إن مفيش فرق.`,
          sol: R`~~~bash
git diff --output=../ship.patch
git restore .                     # الشجرة نضيفة
git apply --check ../ship.patch && git apply ../ship.patch
git diff --output=../again.patch
cmp ../ship.patch ../again.patch && echo same
~~~

[[cmp]] ساكت معناها متطابقين بايت ببايت. لاحظ إن الـ patch برة الريبو: لو جواه، هيبقى ملف [[??]] وممكن يدخل commit بالغلط.`,
          teach: R`## ١. إيه اللي جوه الملف

~~~text cat ../ship.patch   (أول ملف)
diff --git a/src/coupon.js b/src/coupon.js
index 2c4faf0..7a2c468 100644
--- a/src/coupon.js
+++ b/src/coupon.js
@@ -1,4 +1,4 @@
-const CODES = { SAVE10: 0.10 }
+const CODES = { SAVE10: 0.10, SAVE20: 0.20 }
 
 export function applyCoupon(sum, code) {
~~~

| السطر | معناه |
|---|---|
| [[--- a/...]] و [[+++ b/...]] | الملف قبل وبعد. [[a/]] و [[b/]] بادئتين git بيشيلهم وهو بيطبّق |
| [[@@ -1,4 +1,4 @@]] | من سطر ١ وبطول ٤ سطور، في القديم والجديد |
| سطر أوله مسافة | سياق: لازم يلاقيه **زي ما هو** عشان يعرف المكان |
| [[-]] و [[+]] | سطر اتشال، وسطر اتضاف. اللي أوله مسافة ثابت |

git بيدوّر على السياق لو السطور اتزحزحت فوق أو تحت، بس السياق نفسه لازم يطابق.

### اللي مش جوه الـ patch

- **الملفات الجديدة** اللي معملتلهاش [[add]]: [[git diff]] مش شايفها. [[git add -N .]] الأول.
- **المتجهّز:** [[git diff]] بيطلّع اللي مش متجهّز بس. الكل: [[git diff HEAD]].
- **الصور والـ binary:** من غير [[--binary]] الناتج بيقع:

~~~text git apply على patch فيه صورة من غير --binary
error: cannot apply binary patch to 'logo.bin' without full index line
error: logo.bin: patch does not apply
~~~

الأمر اللي بيجمع كله: [[git add -N . && git diff HEAD --binary --output=../work.patch]].

---

## ٢. الترتيب الآمن

~~~text git apply --stat ../ship.patch
 src/coupon.js |    2 +-
 src/price.js  |    7 +++++++
 2 files changed, 8 insertions(+), 1 deletion(-)
~~~

[[--check]] وبعدين طبّق. وبعد التطبيق الملفات [[ M]]: **مفيش commit بيتعمل**، ومفيش اسم ولا رسالة. مجرد تعديل على الديسك.

طبّقته مرتين؟

~~~text
error: patch failed: src/coupon.js:1
error: src/coupon.js: patch does not apply
error: patch failed: src/price.js:1
error: src/price.js: patch does not apply
~~~

الرسالة دي («patch does not apply») ليها سببين مشهورين: متطبّق أصلًا، أو الكود اتغيّر. التفرقة بأمر: [[git apply -R --check]]. لو **سكت**، يبقى متطبّق فعلًا.

| الخيار | بيعمل إيه |
|---|---|
| [[git apply --check]] | تجربة من غير تنفيذ |
| [[git apply --reverse]] أو [[-R]] | يعكس الـ patch: يشيل اللي كان اتضاف |
| [[git apply --cached]] | الـ index بس |
| [[git apply --index]] | الـ index والملفات مع بعض، بشرط يكونوا زي بعض |
| [[git apply --exclude]] | كل حاجة ما عدا مسار، وينفع نجمة |
| [[git apply --include]] | المسار ده بس |
| [[git apply --directory]] | طبّق جوه فولدر تاني: [[--directory=vendor/shop]] |
| [[git apply -p0]] | متشيلش أول جزء من المسار. للملفات اللي مفيهاش [[a/]] و [[b/]] |
| [[git apply -v]] | اكتب اسم كل ملف وحصله إيه |

---

## ٣. حالة: «No valid patches in input»

العَرَض: زميلك بعتلك [[ship.patch]] من ويندوز، والملف بيفتح عادي في أي editor، بس:

~~~text git apply ship.patch
error: No valid patches in input (allow with "--allow-empty")
~~~

**التضييق:**

1. الملف فاضي؟ لأ، بيفتح وفيه الـ diff.
2. شكله [[diff --git]] من أول سطر؟ أيوه.
3. يبقى المشكلة في البايتات مش في الكلام. [[file]] بيقول النوع:

~~~text file ship.patch
... Unicode text, UTF-16, little-endian text, with CRLF line terminators
~~~

**السبب:** عمله من **Windows PowerShell 5.1** بـ [[git diff > ship.patch]]. علامة [[>]] هناك بتاخد النص وتكتبه UTF-16، فكل حرف بقى اتنين بايت، و git بيدوّر على [[diff --git]] بالبايتات العادية. جرّبنا كل الطرق على نفس الجهاز:

| الأمر | الناتج بيركب؟ |
|---|---|
| 5.1: [[git diff > x.patch]] | لأ: الملف بيتكتب UTF-16 |
| 5.1 و 7: [[git diff \| Out-File x.patch -Encoding ascii]] | لأ: بقى [[CRLF]]، و «patch does not apply» |
| PowerShell 7: [[git diff > x.patch]] | أيوه، بيكتب البايتات زي ما هي |
| cmd و Git Bash: [[git diff > x.patch]] | أيوه، من غير أي تحويل |
| **أي حاجة: [[git diff --output=x.patch]]** | **أيوه، git نفسه بيكتب الملف** |

**الحل عند اللي بيبعت:** [[--output]] دايمًا. git بيكتب الملف بنفسه والـ shell ملهوش دعوة.

**الحل عند اللي استلم** (من Git Bash أو Linux):

~~~bash
iconv -f UTF-16 -t UTF-8 ship.patch | tr -d '\r' | git apply -v
~~~

**متستخدمش** نسخ ولصق من الـ editor أو من رسالة: المسافات اللي في أول السطور وفي آخرها بتضيع، وهي جزء من الـ patch.

---

## ٤. الملف مش راكب

السطر اللي في السياق اتغيّر على main:

~~~text git apply ../ship.patch
error: patch failed: src/price.js:1
error: src/price.js: patch does not apply
~~~

[[git status]] بعدها فاضي: حتى [[coupon.js]] اللي كان هيركب متلمسش. عندك ٣ طرق:

**(أ) [[--3way]]** (الأحسن لو الريبو نفسه):

~~~text git apply --3way ../ship.patch
Applied patch to 'src/coupon.js' cleanly.
Applied patch to 'src/price.js' with conflicts.
U src/price.js
~~~

بيستخدم هاشات سطر [[index 8ba04ac..e4d3204]] عشان يلاقي الأصل ويعمل merge حقيقي. [[U]] يعني conflict: حلّه زي أي conflict. ومحتاج الأصل يكون موجود عندك في [[.git]].

**(ب) [[--reject]]** (لما مفيش أصل): يطبّق اللي يقدر عليه، ويكتب الباقي في [[price.js.rej]] تعمله بإيدك:

~~~text git status -s
 M src/coupon.js
?? src/price.js.rej
~~~

**(ج)** اطلب patch جديد معمول على آخر main.

مش حل: [[-C1]] بيقلل السياق المطلوب لسطر واحد. ممكن يركب في مكان غلط من غير ما يقول.

---

## ٥. الـ patch المعدّل بإيدك

مسحت سطر الـ [[console.log]] من الملف بالـ editor:

~~~text git apply ../clean.patch
error: corrupt patch at ../clean.patch:29
~~~

[[@@ -1,7 +1,14 @@]] بتقول ١٤ سطر، وبقوا ١٣. [[--recount]] بيخليه يعدّهم بنفسه:

~~~text git apply --recount ../clean.patch
 src/coupon.js | 2 +-
 src/price.js  | 6 ++++++
 2 files changed, 7 insertions(+), 1 deletion(-)
~~~

والـ patch المعمول بـ [[-U0]] مفيهوش سياق، فبيترفض. [[git apply --unidiff-zero]] بيقبله، بس من غير سياق مفيش تأكد من المكان: رقم السطر بس. متبعتش [[-U0]] لحد.

### مسافات و CRLF

~~~text patch بيضيف سطر آخره مسافات
../ws.patch:9: trailing whitespace.
const a = 1   
warning: 1 line adds whitespace errors.
~~~

ده تحذير واتطبّق. [[--whitespace=fix]] بيشيلها وهو بيطبّق، و [[--whitespace=error]] بيرفض (للـ CI)، و [[--whitespace=nowarn]] ساكت.

ولو الـ patch نفسه [[CRLF]]، بيقول «does not apply» على كل ملف. [[--ignore-whitespace]] بيعدّيه، **بس** السطور المضافة بتدخل بـ [[CRLF]] وسط ملف [[LF]]. الأنضف تنضّف الـ patch: [[sed -i 's/\r$//' x.patch]].

---

## ٦. فخ: «اشتغل» ومعملش حاجة

من جوه فولدر [[docs]]:

~~~text git apply ../../ship.patch; echo $?; git status -s
0
~~~

صفر، ومفيش أي تغيير. من جوه فولدر فرعي، git **بيتخطى** أي ملف برة الفولدر ده من غير ما يقول. [[-v]] بيكشفها:

~~~text
Skipped patch 'src/coupon.js'.
Skipped patch 'src/price.js'.
~~~

طبّق من أول الريبو دايمًا. ونفس الفخ لو شغّلته في فولدر عادي جوه ريبو تاني.

---

## ٧. استخدامات يومية من غير ملف

~~~bash
git show 1803a03 -- src/price.js | git apply -R            # شيل اللي commit عمله في ملف واحد
git diff main feature/gift -- src/gift.js | git apply --index   # هات ملف من فرع
git diff | ssh server 'cd /srv/app && git apply --check && echo ok'   # هيركب هناك؟
~~~

ومن غير git على الجهاز التاني: [[patch -p1 < ship.patch]] أمر Unix قديم بيفهم نفس الملف. جرّبه بـ [[--dry-run]] الأول.

(سطر الـ [[ssh]] مكتوب على مثال، وجزء [[git apply]] من الـ stdin متجرّب محليًا.)

## الخلاصة

- اعمله بـ [[--output]]، وزوّد [[HEAD]] و [[--binary]] و [[add -N]] لو محتاج.
- [[--stat]] ثم [[--check]] ثم طبّق، ومن أول الريبو.
- مش راكب: [[-R --check]] (متطبّق؟) وبعدين [[--3way]].`,
          deep: {
            why: R`مش كل جهاز يقدر يعمل [[pull]] من عندك: عميل، أو سيرفر مقفول، أو مشروع مالكش صلاحية عليه. الـ patch ملف نص بيعدّي من أي مكان، ويتقري قبل ما يتطبّق، ويتعكس.`,
            how: R`[[apply]] بيقرا كل hunk، ويدوّر في الملف على السطور القديمة (السياق و [[-]]) قريب من رقم السطر المكتوب، ويبدّلها بالجديدة. بيجهّز كل الملفات في الذاكرة الأول، ولو واحد فشل مبيكتبش أي حاجة، وعشان كده «كله أو ولا حاجة». [[--3way]] طريقة تانية خالص: بيجيب الملف الأصلي من [[.git/objects]] بالهاش اللي في سطر [[index]]، ويطبّق عليه (فأكيد هيركب)، وبعدين يعمل merge للنتيجة مع ملفك.`,
            when: R`تجربة تعديل على جهاز تاني من غير commit. وتعديلات على مكتبة خارجية تفضل بعد التحديث (مشروع [[patchbox.py]]). ونسخة احتياطية قبل أمر خطير (مشروع [[backup-work.sh]]). وعكس جزء من commit. لو الشغل commits: [[format-patch]].`,
            mistakes: R`[[>]] من PowerShell 5.1. وتنسى الملفات الجديدة والـ [[--binary]]. وتطبّق من فولدر فرعي وتفتكر إنه اشتغل. وتنسخ الـ patch من رسالة. وتحفظه جوه الريبو فيدخل commit. وتقفز لـ [[-C1]] أو [[--reject]] قبل ما تجرّب [[--3way]].`,
          },
          ref: [
            { t: "git docs: git-apply", url: "https://git-scm.com/docs/git-apply" },
            { t: "git docs: git-diff (--output, --binary)", url: "https://git-scm.com/docs/git-diff" },
            { t: "Microsoft: about_Character_Encoding", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_character_encoding" },
            { t: "Pro Git: Maintaining a Project", url: "https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project" },
          ],
          pre: ["git/git diff", { to: "git/git diff --word-diff و -w و --color-moved", why: R`قراية الـ hunk ورقم السطور` }, { to: "git/الـ conflicts", why: R`[[--3way]] ممكن يسيبلك واحد` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) patch لكل شغلك، المتجهّز وغيره، ومعاه الصور. (٢) هيركب؟ من غير ما يتطبّق. (٣) طبّق [[src/coupon.js]] بس منه. (٤) الـ patch ده متطبّق أصلًا؟`, done: R`الأربعة، والرابع فيه [[-R]].`, sol: R`~~~bash
git diff HEAD --binary --output=../work.patch       # ١ (و git add -N . لو فيه جديد)
git apply --check ../work.patch                      # ٢
git apply --include='src/coupon.js' ../work.patch    # ٣
git apply -R --check ../work.patch && echo applied   # ٤
~~~

الرابع: لو عكسه بيركب، يبقى هو موجود. دي الطريقة اللي أي سكربت بيعرف بيها يتخطى اللي اتعمل.` },
            { lvl: 'تطبيق', t: R`حالة: اعمل patch بـ Windows PowerShell 5.1 ([[powershell]]) بـ [[git diff > ..\ship.patch]]، وشوف الخطأ، وحدد السبب بأمر مش بالتخمين، ورجّعه ملف سليم **من غير** ما تعمل الـ diff تاني. لو مش على ويندوز: [[sed 's/$/\r/' ship.patch | iconv -f UTF-8 -t UTF-16 > bad.patch]] بيعمل نفس الملف.`, done: R`[[file]] قال UTF-16، و [[git apply -v]] طبع [[Applied patch ... cleanly]] مرتين.`, sol: R`~~~bash
git apply ../ps51.patch                 # error: No valid patches in input
file ../ps51.patch                      # UTF-16 ... CRLF
iconv -f UTF-16 -t UTF-8 ../ps51.patch | tr -d '\r' | git apply -v
~~~

~~~text الناتج
Checking patch src/coupon.js...
Checking patch src/price.js...
Applied patch src/coupon.js cleanly.
Applied patch src/price.js cleanly.
 M src/coupon.js
 M src/price.js
~~~

- [[iconv]] لوحده مش كفاية: 5.1 بيكتب [[CRLF]] كمان، و [[tr -d '\r']] بيشيله.
- من غير [[file]]: [[head -c 4 x.patch | od -An -tx1]] بيطبع [[ff fe 64 00]]. [[ff fe]] علامة UTF-16، و [[64 00]] حرف [[d]] ببايتين.
- عشان متتكررش: [[--output]] في التوثيق اللي بتبعته للفريق.` },
            { lvl: 'تطبيق', t: R`main فيه [[(i.qty || 1)]] والـ patch معمول على القديم. طبّقه بحيث النتيجة فيها الاتنين: القيمة الافتراضية، وكل اللي في الـ patch.`, done: R`[[git diff HEAD]] فيه SHIPPING، وسطر الـ [[for]] فيه [[|| 1]]، ومفيش علامات conflict.`, sol: R`~~~bash
git apply ../ship.patch                  # مش راكب
git apply -R --check ../ship.patch       # ومش متطبّق كمان، يبقى الكود اتغيّر
git apply --3way ../ship.patch           # U src/price.js
~~~

~~~text git diff
@@@ -2,6 -3,12 +3,16 @@@ const SHIPPING = 5
  
  export function total(items) {
      let sum = 0
++<<<<<<< ours
 +    for (const i of items) sum += i.price * (i.qty || 1)
++=======
+     for (const i of items) sum += i.price * i.qty
+     console.log('[temp] sum', sum)
+     if (sum < 0) return 0
++>>>>>>> theirs
      return Math.round(sum * (1 + TAX) * 100) / 100
  }
+ 
+ export function withShipping(sum) {
+     return sum + SHIPPING
+ }
~~~

خد سطر [[for]] من [[ours]]، والسطرين اللي بعده من [[theirs]]، وامسح العلامات:

~~~js
    for (const i of items) sum += i.price * (i.qty || 1)
    console.log('[temp] sum', sum)
    if (sum < 0) return 0
~~~

~~~bash
git diff --check && git add src/price.js && git diff HEAD --stat
~~~

[[ours]] هنا اللي عندك، و [[theirs]] اللي في الـ patch.` },
            { lvl: 'تطبيق', t: R`صلّح: زميلك شغّل [[git apply ../../ship.patch]] من جوه [[docs]]، ورقم الخروج صفر، وقال «طبّقته ومفيش حاجة اتغيّرت». وضّحله بأمر واحد إيه اللي حصل، واديله عادة تمنع ده.`, done: R`شافت [[Skipped patch]] بعينك، ولما شغّلته من أول الريبو اتطبّق.`, sol: R`~~~text git apply -v ../../ship.patch
Skipped patch 'src/coupon.js'.
Skipped patch 'src/price.js'.
~~~

من فولدر فرعي git بيطبّق اللي جوه الفولدر بس، والباقي بيتخطاه في سكوت. صفر معناها «مفيش خطأ»، مش «اتعمل حاجة».

العادة:

~~~bash
cd "$(git rev-parse --show-toplevel)" && git apply -v ship.patch && git status -s
~~~

[[-v]] و [[status]] بعدها. وده درس أعمّ: رقم الخروج بيقول إن الأمر موقعش، والتأكد الحقيقي إنك تبص على **النتيجة**.` },
            { lvl: 'تحدي', t: R`سكربت [[undo-file.sh <commit> <ملف>]]: يشيل اللي الـ commit عمله في ملف **واحد** بس، ويسيب باقي الـ commit. ويرفض برسالة مفهومة لو الـ commit ملمسش الملف، أو لو الكود اتغيّر بعده.`, done: R`على [[1803a03 src/price.js]] رجّع سطر واحد، وعلى commit ملمسش الملف خرج بـ ١.`, sol: R`~~~bash undo-file.sh
#!/bin/sh
# undo-file.sh <commit> <ملف>: بيشيل اللي الـ commit عمله في ملف واحد بس
[ $# -eq 2 ] || { echo "الاستخدام: sh undo-file.sh <commit> <ملف>" >&2; exit 2; }
patch=$(mktemp); trap 'rm -f "$patch"' EXIT
git show --format= --binary "$1" -- "$2" > "$patch" || exit 2
[ -s "$patch" ] || { echo "$1 ملمسش $2" >&2; exit 1; }
git apply -R --check "$patch" || { echo "فيه commits بعده غيّرت نفس المكان: استخدم git revert -n $1" >&2; exit 1; }
git apply -R "$patch" && git diff --stat -- "$2"
~~~

~~~text sh undo-file.sh 1803a03 src/price.js
 src/price.js | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
~~~

~~~text sh undo-file.sh f4a9317 src/price.js
f4a9317 ملمسش src/price.js
~~~

التاني صح: الملف وقتها كان اسمه [[src/cart.js]].

- **ليه ملف مؤقت بدل pipe؟** عشان نفحصه مرتين: فاضي؟ ([[-s]])، وبيركب؟ ([[--check]]). في الـ pipe بتكتشف بعد ما يفوت الأوان.
- [[--format=]]: من غير رسالة الـ commit. [[apply]] بيتجاهلها أصلًا، بس كده فحص «فاضي» بيبقى صح.
- الفرق عن [[git revert]]: ده بيعكس الـ commit كله ويعمل commit. هنا ملف واحد، ومن غير commit، وانت اللي تقرر.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
mkdir docs; printf 'a\nb\nc\nd\n' > f.txt; echo x > g.txt; git add .; git commit -qm one
printf 'a\nb\nNEW\nc\nd\n' > f.txt; echo y > g.txt; git diff --output=../p.patch; git restore .
git apply --check ../p.patch; echo "check=$?"
git apply --include=f.txt ../p.patch; echo "only: $(git status -s)"; git restore .
git apply ../p.patch; git apply ../p.patch 2> /dev/null; echo "twice=$?"
git apply -R --check ../p.patch; echo "already=$?"; git apply -R ../p.patch; echo "clean: [$(git status -s)]"
(cd docs && git apply ../../p.patch; echo "sub=$? [$(git status -s)]")
sed 's/$/\r/' ../p.patch > ../crlf.patch; git apply ../crlf.patch 2> /dev/null; echo "crlf=$?"
sed '/^+NEW/d' ../p.patch > ../e.patch; git apply ../e.patch 2> /dev/null; echo "corrupt=$?"
printf 'a\nB\nc\nd\n' > f.txt; git commit -qam two; git apply --3way ../p.patch > /dev/null 2>&1; echo "3way: $(git status -s f.txt)"`, expect: [R`check=0`, R`only:  M f.txt`, R`twice=1`, R`already=0`, R`clean: []`, R`sub=0 []`, R`crlf=1`, R`3way: UU f.txt`] },
            { os: [R`windows`], sh: R`powershell`, run: R`git init -q -b main r; cd r; git config user.name ali; git config user.email ali@example.com; git config core.autocrlf false
Set-Content f.txt a; git add .; git commit -qm one; Set-Content f.txt b
git diff > ..\bad.patch; git diff --output=..\good.patch; git restore .
cmd /c "git apply --check ..\bad.patch 2>&1"
git apply --check ..\good.patch; "good=$LASTEXITCODE"`, expect: [R`No valid patches in input`, R`good=0`] },
          ],
        },
        {
          cmd: "git format-patch و git am",
          title: "الـ commits كملفات: git format-patch يطلّعها، و git am يدخّلها باسم صاحبها",
          learn: R`تبعت commits كاملة كملفات، وتستلم من غيرك وصاحب الشغل يفضل اسمه عليه، وتتصرف لما واحد من السلسلة يقف.`,
          out: R`[[git am]] بيطبع [[Applying: feat: add gift cards]]، والـ commit الجديد [[Author: Sara]] مع إنك انت اللي دخّلته.`,
          desc: R`[[git diff > x.patch]] بيشيل السطور بس. [[git format-patch]] بيعمل ملف لكل commit فيه السطور **والرسالة واسم صاحبها وتاريخها**، و [[git am]] بيحوّل الملف لـ commit تاني.

مشاريع كبيرة زي Linux و Git نفسه ماشية كده من زمان: الشغل بيتبعت بالإيميل. (am = apply mailbox.) وعندك هينفع مع أي حد معندوش صلاحية على الريبو، أو لما تنقل commits بين ريبوهين مالهمش علاقة ببعض.`,
          example: R`git format-patch -1 feature/gift -o ../out
git format-patch -o ../series main..feature/gift
git format-patch --stdout main..feature/gift > ../all.mbox
git am ../out/0001-feat-add-gift-cards.patch
git am -3 --signoff ../series/*.patch
git am --continue
git am --abort`,
          lines: [
            R`آخر commit في [[feature/gift]] كملف واحد، في فولدر برة الريبو ([[-o]]).`,
            R`ملف لكل commit موجود في [[feature/gift]] ومش في main، مترقّمين بالترتيب.`,
            R`كلهم في ملف واحد. خد بالك من [[>]] في PowerShell 5.1 (الدرس اللي فات).`,
            R`اعمل commit من الملف: نفس الرسالة، ونفس صاحب الشغل.`,
            R`السلسلة كلها، ولو الكود اتغيّر حاول merge ([[-3]])، وزوّد توقيعك في آخر كل رسالة.`,
            R`حلّيت المشكلة وعملت [[git add]]؟ كمّل الباقي.`,
            R`ارجع زي ما كنت قبل [[am]] بالظبط.`,
          ],
          try: R`على المعمل: انقل commit الهدايا من [[feature/gift]] لـ branch جديد طالع من main، بالملفات بس من غير [[merge]] ولا [[cherry-pick]]. مين الـ author ومين الـ committer؟`,
          sol: R`~~~bash
git format-patch -1 feature/gift -o ../out
git switch -c try main
git am ../out/0001-feat-add-gift-cards.patch
git log -1 --format='%an -> %cn'
~~~

[[Sara -> Ahmed]]: هي كتبت، وانت دخّلت. [[%an]] من جوه الملف، و [[%cn]] هويتك. والهاش مختلف عن الأصلي لأن الـ committer والوقت جزء من حسابه.`,
          teach: R`## ١. إيه اللي جوه الملف

~~~text git format-patch -1 feature/gift -o ../out
../out/0001-feat-add-gift-cards.patch
~~~

~~~text cat ../out/0001-feat-add-gift-cards.patch
From 5d117a1a2d0bf5d3a2aded105a640bf929961544 Mon Sep 17 00:00:00 2001
From: Sara <sara@example.com>
Date: Sun, 22 Nov 2026 10:00:00 +0200
Subject: [PATCH] feat: add gift cards

---
 src/gift.js | 3 +++
 1 file changed, 3 insertions(+)
 create mode 100644 src/gift.js

diff --git a/src/gift.js b/src/gift.js
new file mode 100644
index 0000000..6a04f88
--- /dev/null
+++ b/src/gift.js
@@ -0,0 +1,3 @@
+export function useGift(sum, gift) {
+  return Math.max(0, sum - gift.value)
+}
-- 
2.56.1.windows.2
~~~

| الحتة | معناها |
|---|---|
| [[From 5d117a1...]] | هاش الأصل. التاريخ [[2001]] ثابت في كل الملفات، مالوش معنى |
| [[From: Sara]] و [[Date:]] | صاحب الشغل ووقته |
| [[Subject: [PATCH] ...]] | أول سطر في الرسالة. [[am]] بيشيل [[[PATCH]]] |
| بين [[---]] و [[diff]] | ملخص، **مبيدخلش** الـ commit. تقدر تكتب فيه ملاحظة للي هيستلم |
| [[-- ]] والرقم في الآخر | نسخة git اللي عملته. هتختلف عندك |

يعني الملف رسالة إيميل كاملة. وعشان كده بيتقري بالعين قبل ما يتطبّق.

### أنهي commits؟

| الأمر | بيطلّع |
|---|---|
| [[git format-patch -1]] | آخر commit في الفرع الحالي |
| [[git format-patch -3]] | آخر تلاتة، كل واحد في ملف |
| [[git format-patch origin/main]] | كل اللي عندي ومش هناك |
| [[git format-patch main..feature]] | اللي في feature بس |

فخ: [[git format-patch HEAD~3]] يعني «كل اللي **بعد** [[HEAD~3]]»، مش الـ commit ده. commit واحد بعينه: [[-1 HASH]].

و commits الـ merge بتتساب. لو الفرع فيه merge من main، الـ patches بتاعته ممكن متركبش بالترتيب: اعمل [[rebase]] الأول.

### خيارات

| الخيار | بيعمل إيه |
|---|---|
| [[git format-patch --stdout]] | يطبع بدل ما يعمل ملفات |
| [[git format-patch --keep-subject]] أو [[-k]] | من غير [[[PATCH]]] في العنوان |
| [[git format-patch -M]] أو [[--find-renames]] | النقل يبان rename مش مسح وإضافة (شغال لوحده في الإصدارات الجديدة) |
| [[git format-patch --cover-letter]] | ملف [[0000]] زيادة تشرح فيه السلسلة كلها |
| [[git format-patch -v2]] | نسخة تانية بعد المراجعة: [[v2-0001-...]] |

---

## ٢. [[git am]]

~~~text git am ../out/0001-feat-add-gift-cards.patch
Applying: feat: add gift cards
~~~

~~~text git log -1 --format=fuller
Author:     Sara <sara@example.com>
AuthorDate: Sun Nov 22 10:00:00 2026 +0200
Commit:     Ahmed <ahmed@example.com>
CommitDate: Sun Dec 20 00:15:40 2026 +0200

    feat: add gift cards
~~~

| | [[git apply]] | [[git am]] |
|---|---|---|
| بيعمل commit | لأ | أيوه، واحد لكل ملف |
| الرسالة واسم صاحبها | بيتجاهلهم | بيحافظ عليهم |
| بيقبل | أي diff | ملف من [[format-patch]] بس |
| لو وقع | مفيش حاجة حصلت | **بيقف في النص** ومستنيك |

أول سطر في الفرق الأخير مهم. وملف [[git diff]] عادي مع [[am]]:

~~~text
Patch format detection failed.
~~~

ساعتها: [[git apply]] واعمل الـ commit بنفسك بـ [[git commit --author="Sara <sara@example.com>"]].

### خيارات

| الخيار | بيعمل إيه |
|---|---|
| [[git am -3]] أو [[--3way]] | لو مركبش، merge بدل الرفض. خليه عادتك |
| [[git am --signoff]] أو [[-s]] | يزوّد [[Signed-off-by]] باسمك: «أنا راجعت ودخّلت» |
| [[git am --interactive]] أو [[-i]] | يوريك رسالة كل واحد ويسألك |
| [[git am --keep]] أو [[-k]] | يسيب العنوان زي ما هو، بالأقواس اللي فيه |

[[--keep]] بتفرق لو عنوانك نفسه أوله أقواس: [[[PATCH] [gift] feat: ...]]. من غيرها [[am]] بيشيل **كل** الأقواس اللي في الأول:

~~~text بـ git am العادي ثم بـ git am --keep
feat: add gift cards
[PATCH] [gift] feat: add gift cards
~~~

~~~text git am -i
Commit Body is:
--------------------------
feat: add gift cards
--------------------------
Apply? [y]es/[n]o/[e]dit/[v]iew patch/[a]ccept all: y
Applying: feat: add gift cards
~~~

---

## ٣. السلسلة وقفت في النص

تلات patches، والتاني بيغيّر سطر اتغيّر على main:

~~~text git am ../series/*.patch
Applying: feat: SAVE20
Applying: fix: tax is 15%
error: patch failed: src/price.js:1
error: src/price.js: patch does not apply
Patch failed at 0002 fix: tax is 15%
~~~

الحالة دلوقتي: الأول **بقى commit**، والتاني واقف، والتالت لسه. [[git status]] بيقولها:

~~~text git status
On branch try
You are in the middle of an am session.
  (fix conflicts and then run "git am --continue")
  (use "git am --skip" to skip this patch)
  (use "git am --abort" to restore the original branch)
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[git am --abort]] | ارجع لقبل السلسلة كلها، حتى الأول بيتشال |
| [[git am --skip]] | سيب ده وكمّل الباقي |
| [[git am --continue]] | حلّيته، اعمله commit وكمّل |
| [[git am --show-current-patch=diff]] | وريني اللي واقف |

من غير [[-3]] مفيش علامات conflict في الملفات: الـ patch مركبش وخلاص. أسهل طريق: [[--abort]] وابدأ بـ [[-3]]:

~~~text git am -3 ../series/*.patch
Applying: feat: SAVE20
Applying: fix: tax is 15%
Using index info to reconstruct a base tree...
M	src/price.js
Falling back to patching base and 3-way merge...
Auto-merging src/price.js
CONFLICT (content): Merge conflict in src/price.js
error: Failed to merge in the changes.
Patch failed at 0002 fix: tax is 15%
~~~

دلوقتي فيه conflict عادي تعرف تحله:

~~~text git diff
@@@ -1,4 -1,4 +1,8 @@@
++<<<<<<< HEAD
 +const TAX = 0.14 // VAT
++=======
+ const TAX = 0.15
++>>>>>>> fix: tax is 15%
  
~~~

عدّل السطر لـ [[const TAX = 0.15 // VAT]]، وبعدين:

~~~bash
git add src/price.js
git am --continue
~~~

~~~text git am --continue
Applying: fix: tax is 15%
Applying: docs: how to test
~~~

كمّل التالت لوحده. **متعملش [[git commit]] بنفسك:** [[--continue]] هو اللي بيحط الرسالة واسم صاحبها. ولو نسيت [[git add]]:

~~~text
You still have unmerged paths in your index.
You should 'git add' each file with resolved conflicts to mark them as such.
~~~

### رسايل تانية هتقابلها

| الرسالة | السبب والحل |
|---|---|
| [[Dirty index: cannot apply patches]] | عندك حاجة متجهّزة. commit أو stash الأول |
| [[previous rebase directory .git/rebase-apply still exists]] | فيه [[am]] قديم واقف. [[--continue]] أو [[--abort]] |
| [[Patch format detection failed]] | الملف مش من [[format-patch]]، أو اتكسر في النسخ |
| [[Resolve operation not in progress, we are not resuming]] | مفيش [[am]] شغال أصلًا، مفيش حاجة تلغيها |

---

## ٤. من غير ملفات خالص

~~~text git format-patch --stdout main..feature/gift | git am
Applying: feat: add gift cards
~~~

وده بيشتغل بين ريبوهين مختلفين على نفس الجهاز، وده استخدام عملي: نقلت مكتبة لريبو لوحدها وعايز آخر ٣ commits بأصحابهم:

~~~bash
git -C ../old-repo format-patch --stdout -3 -- src/lib | git am -3
~~~

جوه نفس الريبو [[git cherry-pick]] أسهل.

### وصل ولا لسه؟

بعد ما يدخل، الهاش بيتغيّر، فـ [[git log main..feature]] لسه بيعدّه. [[git cherry]] بيقارن **المحتوى**:

~~~text git cherry -v try feature/gift
- 5d117a1a2d0bf5d3a2aded105a640bf929961544 feat: add gift cards
~~~

~~~text git cherry -v main feature/gift
+ 5d117a1a2d0bf5d3a2aded105a640bf929961544 feat: add gift cards
~~~

[[-]] يعني نفس التعديل موجود هناك. و [[+]] يعني لسه.

---

## ٥. الفخاخ

- **النسخ من رسالة:** برامج الإيميل والشات بتلفّ السطور وتغيّر المسافات. ابعته **مرفق**، أو كـ zip.
- **إيميلك جوه الملف:** كل patch فيه اسم وإيميل صاحبه. قبل ما تنشره في مكان عام بص على [[From:]].
- **الفولدر جوه الريبو:** من غير [[-o]] الملفات بتتعمل في مكانك، و [[git add .]] بياخدها.
- **[[../series/*.patch]] في PowerShell و cmd:** بيطلع [[could not open '..\series\*.patch']]، لأن النجمة هناك بتوصل لـ git زي ما هي. استخدم Git Bash، أو [[git am (Get-ChildItem ..\series\*.patch)]] في PowerShell.

## الخلاصة

- commits رايحة لحد: [[format-patch -o]]. سطور بس: [[diff --output]].
- استلام: [[am -3]]، ولو وقف: حل، [[add]]، [[--continue]].
- [[--abort]] بيرجّعك للأول دايمًا.`,
          deep: {
            why: R`[[push]] محتاج سيرفر مشترك وصلاحية. ملفات [[format-patch]] مش محتاجة غير طريقة توصّل ملف، والشغل بيفضل منسوب لصاحبه: لو بعتله ZIP وانت عملت commit، التاريخ هيقول إنك انت اللي كتبت.`,
            how: R`كل commit فيه author (كتب) و committer (سجّل). [[format-patch]] بيحط الـ author في [[From:]] و [[Date:]] بتوع الإيميل، و [[am]] بيقراهم ويعمل commit جديد بيهم، والـ committer انت. وبيخزّن مكانه في السلسلة جوه [[.git/rebase-apply]]، وعشان كده [[--continue]] يعرف يكمل منين حتى لو قفلت الترمنال. [[git rebase]] نفسه كان بيشتغل بنفس الطريقة دي جواه.`,
            when: R`حد مالوش صلاحية على الريبو. ونقل commits بين ريبوهين. ومشاريع مفتوحة بتشتغل بالقوايم البريدية. ومراجعة شغل على جهاز مقطوع عن النت. في الشغل العادي على GitHub: Pull Request.`,
            mistakes: R`تعمل [[git commit]] وسط [[am]] فالرسالة والاسم يبوظوا. وتستخدم [[format-patch HEAD~1]] وانت عايز [[-1]]. وتدي [[am]] ملف [[git diff]]. وتسيب [[am]] واقف وتروح تشتغل، وبعد يومين كل أمر يقول [[rebase-apply still exists]].`,
          },
          ref: [
            { t: "git docs: git-format-patch", url: "https://git-scm.com/docs/git-format-patch" },
            { t: "git docs: git-am", url: "https://git-scm.com/docs/git-am" },
            { t: "Pro Git: Maintaining a Project (Applying Patches)", url: "https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project" },
            { t: "Pro Git: Contributing to a Project", url: "https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project" },
          ],
          pre: [{ to: "git/git diff > x.patch و git apply", why: R`أساس شكل الـ patch، وإزاي مركبش` }, "git/الـ conflicts", { to: "git/A..B و A...B و merge-base", why: R`[[main..feature]]` }],
          practice: [
            { lvl: 'سريع', t: R`[[format-patch]] ولا [[diff]]، و [[am]] ولا [[apply]]؟ (١) تعديل لسه مجرّبه ومش commit. (٢) ٤ commits لمشروع مفتوح بالإيميل. (٣) استلمت ملف أوله [[From 5d117a1]]. (٤) استلمت ملف أوله [[diff --git]]. (٥) استلمت ملف [[format-patch]] وعايز تجرّبه من غير commit.`, done: R`الخمسة، وعارف إن الخامس ممكن.`, sol: R`1. [[git diff --output=...]]
2. [[git format-patch -o ../series origin/main]]
3. [[git am -3]]
4. [[git apply]]، وبعدها commit بنفسك.
5. [[git apply]]: بيتجاهل كل اللي قبل [[diff --git]]، فالملف شغال معاه عادي.

الأول ينفع كمان commit مؤقت وبعدين [[format-patch]]، لو عايز تشرح في رسالة.` },
            { lvl: 'تطبيق', t: R`اثبت بالأرقام إن [[apply]] بيضيّع صاحب الشغل و [[am]] لأ: دخّل نفس الملف [[0001-feat-add-gift-cards.patch]] مرتين في branchين، مرة بكل طريقة، وقارن [[git shortlog -sn]] للـ commit الجديد.`, done: R`branch فيه Ahmed، والتاني فيه Sara، والمحتوى متطابق ([[git diff branch1 branch2]] فاضي).`, sol: R`~~~bash
git format-patch -q -1 feature/gift -o ../out
git switch -qc with-am main    && git am -q ../out/*.patch
git switch -qc with-apply main && git apply --index ../out/*.patch && git commit -qm "feat: add gift cards"
git log -1 --format='%an' with-am          # Sara
git log -1 --format='%an' with-apply       # Ahmed
git diff with-am with-apply                # فاضي
~~~

نفس الكود بالظبط، بس التاريخ والـ [[blame]] هيقولوا حاجة مختلفة للأبد.

لو اضطريت لـ [[apply]]: [[git commit --author="Sara <sara@example.com>"]].` },
            { lvl: 'تطبيق', t: R`حالة: اعمل branch فيه ٣ commits: [[SAVE20]]، والضريبة ١٥٪، وسطر في الـ README. وعلى main علّق على سطر الضريبة. ابعت السلسلة كملفات ودخّلها على main، وحل اللي يقف، بحيث السطر يبقى [[const TAX = 0.15 // VAT]].`, done: R`[[git log --oneline -4]] فيه التلاتة فوق commit بتاع main، و [[git status]] نضيف ومفيهوش [[am session]].`, sol: R`~~~bash
git switch -qc feat2 main
sed -i 's/SAVE10: 0.10 }/SAVE10: 0.10, SAVE20: 0.20 }/' src/coupon.js && git commit -qam "feat: SAVE20"
sed -i 's/TAX = 0.14/TAX = 0.15/' src/price.js && git commit -qam "fix: tax is 15%"
echo "Run: npm test" >> README.md && git commit -qam "docs: how to test"
git format-patch -q -o ../series main

git switch -q main
sed -i 's|TAX = 0.14|TAX = 0.14 // VAT|' src/price.js && git commit -qam "docs: comment tax"
git am -3 ../series/*.patch        # بيقف عند 0002
# في الـ editor: سيب سطر واحد  const TAX = 0.15 // VAT
git add src/price.js
git am --continue
~~~

~~~text git log --oneline -4
e6a525e docs: how to test
18bf25c fix: tax is 15%
c2f3d89 feat: SAVE20
e283839 docs: comment tax
~~~

(على الماك: [[sed -i '']] بدل [[sed -i]].)

لو طلعت من الـ editor وسبت علامة [[<<<<<<<]] بالغلط، [[am]] مش هيوقفك. [[git diff --check]] قبل [[--continue]] بيمسكها.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: في نفس السلسلة لما وقفت عند التاني، كتبت [[git am --skip]]. كام commit هيدخل؟ والضريبة هتبقى كام؟ وإيه الخطر لو التالت كان معتمد على التاني؟`, done: R`إجابتك قبل التشغيل طابقت [[git log --oneline -3]].`, sol: R`اتنين: الأول والتالت. والضريبة زي ما هي [[0.14]].

~~~text git log --oneline -3
56750e0 docs: how to test
8069e83 feat: SAVE20
e283839 docs: comment tax
~~~

الخطر: لو التالت بيستخدم حاجة التاني عملها، يا إما يقف هو كمان، يا إما **يركب والكود يبقى مكسور** (مثلًا بينادي function اتعملت في التاني). [[am]] بيشوف سطور، مش معنى.

[[--skip]] صح لما الـ patch ده موجود عندك أصلًا بشكل تاني. غير كده: [[--abort]] وكلم صاحبها.` },
            { lvl: 'تحدي', t: R`سكربت [[send.sh <base> <branch> <فولدر>]]: يعمل السلسلة، و**يتأكد قبل ما تبعتها** إنها راكبة على base، وإن الناتج هو نفس ناتج الـ merge. من غير ما يلمس الشجرة اللي انت شغال فيها.`, done: R`على [[main feature/gift]] بيقول راكبة، وعلى branch متعارض بيخرج بـ ١، و [[git worktree list]] بعدها فيه سطر واحد.`, sol: R`~~~bash send.sh
#!/bin/sh
# send.sh <base> <branch> <فولدر>: سلسلة patches، ومتجرّبة على base قبل ما تتبعت
[ $# -eq 3 ] || { echo "الاستخدام: sh send.sh <base> <branch> <فولدر>" >&2; exit 2; }
[ -e "$3" ] && { echo "$3 موجود قبل كده" >&2; exit 2; }
git format-patch -q -o "$3" "$1..$2" || exit 2
out=$(cd "$3" && pwd); try=$(mktemp -d)
trap 'git worktree remove --force "$try/wt" 2>/dev/null; rm -rf "$try"' EXIT

git worktree add -q --detach "$try/wt" "$1" || exit 2
git -C "$try/wt" am -q "$out"/*.patch || { echo "✗ السلسلة مش راكبة على $1" >&2; exit 1; }
# نفس الملفات بالظبط اللي كانت هتطلع لو عملنا merge؟
want=$(git merge-tree --write-tree "$1" "$2") && got=$(git -C "$try/wt" rev-parse 'HEAD^{tree}')
[ "$want" = "$got" ] || { echo "✗ راكبة بس الناتج مختلف عن الـ merge" >&2; exit 1; }
echo "✓ راكبة على $1:"; ls "$out"
~~~

~~~text sh send.sh main feature/gift ../gift-series
✓ راكبة على main:
0001-feat-add-gift-cards.patch
~~~

~~~text على branch متعارض (رقم الخروج 1)
error: patch failed: src/price.js:1
error: src/price.js: patch does not apply
...
✗ السلسلة مش راكبة على main
~~~

- **[[git worktree]] مؤقت:** نسخة تانية من الشجرة في فولدر مؤقت. التجربة بتحصل هناك، وشغلك مش بيتلمس، و [[trap]] بيشيلها حتى لو السكربت وقع.
- **[[git merge-tree --write-tree]]:** بيحسب ناتج الـ merge من غير ما يعمله (من Git 2.38). لو الشجرتين نفس الهاش، يبقى الملفات متطابقة.
- **ليه نقارن مع الـ merge مش مع الـ branch؟** base ممكن يكون سبق الـ branch بـ commits، فالشجرتين طبيعي يختلفوا.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
printf 'tax=14\n' > a.txt; git add .; git commit -qm one
git switch -qc feat; echo g > g.txt; git add .; git commit -qm "feat: gift" --author="Sara <sara@example.com>"
printf 'tax=15\n' > a.txt; git commit -qam "fix: tax"; echo r > r.txt; git add .; git commit -qm "docs: r"
git format-patch -q -o ../s main; ls ../s
git switch -q main; printf 'tax=14 vat\n' > a.txt; git commit -qam "docs: vat"
git am -3 ../s/*.patch > /dev/null 2>&1; echo "am=$? at $(git log -1 --format='%s by %an/%cn')"
printf 'tax=15 vat\n' > a.txt; git add a.txt; git am --continue > /dev/null 2>&1; echo "continue=$?"
git log -3 --format='%s'; cat a.txt
git reset -q --hard HEAD~3; git am -3 ../s/*.patch > /dev/null 2>&1; git am --abort; echo "abort: $(git log -1 --format=%s)"
git diff HEAD~1 --output=../d.patch; git am ../d.patch 2> /dev/null; echo "plain diff=$?"`, expect: [R`0001-feat-gift.patch`, R`am=128 at feat: gift by Sara/ali`, R`continue=0`, R`docs: r`, R`tax=15 vat`, R`abort: docs: vat`, R`plain diff=128`] },
          ],
        },
        {
          cmd: "git bundle",
          title: "الريبو في ملف واحد: git bundle لسيرفر أو جهاز من غير نت",
          learn: R`تنقل commits حقيقية (بنفس الهاشات) على فلاشة أو بـ scp، وتحدّث سيرفر مبيوصلش لـ GitHub، وتاخد نسخة احتياطية من الريبو كله وتتأكد إنها سليمة.`,
          out: R`على الجهاز التاني [[git pull --ff-only ../fix.bundle main]] بيطبع [[Fast-forward]]، والهاشات هي هي.`,
          desc: R`الـ bundle ملف فيه commits بكل اللي جواها، و git بيعامله كأنه remote: ينفع [[clone]] منه و [[fetch]] و [[pull]]. يعني [[git push]] و [[git pull]] بس الملف هو السكة.

الفرق عن الـ patch: الـ patch وصفة لتعديل، والـ commit اللي بيطلع منه هاشه جديد. الـ bundle بينقل **نفس الـ commits**، فلما الجهاز يرجع يوصل لـ GitHub كله بيبقى متطابق، ومفيش [[conflict]] ولا commits متكررة.`,
          example: R`git bundle create ../shop.bundle HEAD main --tags
git clone shop.bundle server
git bundle create ../fix.bundle 1803a03..main
git bundle verify ../fix.bundle
git bundle list-heads ../fix.bundle
git pull --ff-only ../fix.bundle main
git bundle create ../all.bundle --all`,
          lines: [
            R`main كله بتاريخه والـ tags. [[HEAD]] عشان اللي يعمل clone يلاقي branch يقف عليه.`,
            R`clone عادي، بس المصدر ملف.`,
            R`الجديد بس: اللي بعد [[1803a03]]. الملف صغير، بشرط التاني عنده [[1803a03]].`,
            R`على الجهاز اللي هيستقبل: عندي اللي الملف ده محتاجه؟`,
            R`أسامي الـ branches اللي جوه الملف، عشان تعرف تطلب إيه.`,
            R`هات وادمج، وارفض لو عندي commits مش عندك ([[--ff-only]]).`,
            R`كل الـ branches والـ tags: نسخة احتياطية.`,
          ],
          try: R`على المعمل: اعمل bundle لـ main، واعمل منه clone اسمه [[server]]. وبعدين اعمل commitين في [[shop]]، وانقلهم لـ [[server]] بـ bundle فيه الاتنين بس. قارن الهاشات وحجم الملفين.`,
          sol: R`~~~bash
git bundle create ../shop.bundle HEAD main
git clone ../shop.bundle ../server
echo "Run: npm test" >> README.md && git commit -qam "docs: how to test"
echo "Port: 3000" >> README.md && git commit -qam "docs: port"
base=$(git -C ../server rev-parse HEAD)          # السيرفر عند إيه؟
git bundle create ../fix.bundle $base..main
git -C ../server pull --ff-only ../fix.bundle main
git log -1 --format=%h; git -C ../server log -1 --format=%h    # زي بعض
ls -l ../*.bundle
~~~

الأول حوالي ٤ كيلو، والتاني أقل من كيلو. والأساس هو آخر commit عند **السيرفر**، مش آخر حاجة عملتلها [[push]] انت.`,
          teach: R`## حالة: السيرفر مش عارف يوصل لـ GitHub

العَرَض، على سيرفر جوه شبكة مقفولة أو مفيهوش حساب:

~~~text git pull
fatal: could not read Username for 'http://127.0.0.1:8999': No such device or address
~~~

(المعمل: سيرفر محلي بيرد 401، زي ما GitHub بيعمل مع ريبو خاص. عندك هيبقى مكانه [[https://github.com]].)

الرسالة مضللة شوية: المشكلة مش في الجهاز ولا العنوان. الـ remote طلب اسم وباسورد، ومفيش ترمنال git يسأل فيه (سكربت أو ssh بأمر واحد). التفرقة: لو الريبو عام كان اشتغل، ولو العنوان غلط كانت الرسالة [[Could not resolve host]].

**البدايل، وليه اخترنا الـ bundle:**

| الحل | مناسب إمتى |
|---|---|
| deploy key (مفتاح SSH للقراية بس) | السيرفر بيوصل لـ GitHub. ده الحل الدايم |
| token في الـ remote URL | لأ: بيتخزن مكشوف في [[.git/config]] |
| [[scp]] للملفات المتعدّلة | لأ: الشجرة تبقى [[M]]، والـ [[pull]] الجاي يقف، ومحدش يعرف أنهي نسخة شغالة |
| **bundle** | السيرفر معزول، أو محتاج تحديث دلوقتي لحد ما المفتاح يتعمل |

---

## ١. أول مرة: الريبو كله

~~~text git bundle create ../shop.bundle HEAD main --tags ثم git clone
Cloning into 'server'...
~~~

~~~text git -C server log --oneline -1 --decorate
1803a03 (HEAD -> main, origin/main, origin/HEAD) fix: round total to 2 decimals
~~~

### فخ: من غير [[HEAD]]

لو كتبت [[git bundle create ../shop.bundle main]] بس، والجهاز التاني الـ branch الافتراضي عنده [[master]]:

~~~text git clone shop.bundle server
Cloning into 'server'...
warning: remote HEAD refers to nonexistent ref, unable to checkout
~~~

الفولدر فاضي، مع إن الـ commits وصلت. الملف مقالش «ابدأ من أنهي branch». الحل: زوّد [[HEAD]] وانت بتعمله، أو [[git clone -b main shop.bundle server]] عند اللي استلم.

---

## ٢. بعد كده: الجديد بس

السيرفر عند [[1803a03]]، وعندك commitين زيادة:

~~~bash
git bundle create ../fix.bundle 1803a03..main
~~~

~~~text git bundle verify ../fix.bundle
../fix.bundle is okay
The bundle contains this ref:
c1345bddddf3e2be519992eb8925ffa585d70362 refs/heads/main
The bundle requires this ref:
1803a037896007ce161d8a9f2dfe8a6af55c8b58 
The bundle uses this hash algorithm: sha1
~~~

[[requires this ref]]: الملف ده **تكملة**، ومن غير [[1803a03]] عندك ملوش معنى. انقله ([[scp]] أو فلاشة)، وعلى السيرفر:

~~~text git pull --ff-only ../fix.bundle main
From ../fix.bundle
 * branch            main       -> FETCH_HEAD
Updating 1803a03..c1345bd
Fast-forward
 README.md     | 1 +
 src/coupon.js | 2 +-
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~

~~~text git log --oneline -3
c1345bd docs: how to test
d138f14 feat: SAVE20
1803a03 fix: round total to 2 decimals
~~~

نفس الهاشات اللي على جهازك بالظبط (مش زي المكتوب هنا: الـ commitين دول إنت عملتهم بوقتك. commits [[make.sh]] بس هي اللي هاشاتها ثابتة). فيوم ما السيرفر يوصل لـ GitHub، [[git pull]] هيقول [[Already up to date]].

### السيرفر عند أنهي commit؟

اسأله قبل ما تعمل الملف: [[ssh server 'git -C /srv/app rev-parse --short HEAD']]. لو مش متأكد، خد أساس **أقدم**: commits زيادة مش مشكلة، الناقصة هي المشكلة:

~~~text git bundle verify على ريبو مش عنده الأساس
error: Repository lacks these prerequisite commits:
error: 1803a037896007ce161d8a9f2dfe8a6af55c8b58 
~~~

---

## ٣. الأوامر والأخطاء

| الأمر | بيعمل إيه |
|---|---|
| [[git bundle create]] | يعمل الملف من commits و branches |
| [[git bundle verify]] | الملف سليم الشكل؟ وعندي اللي هو محتاجه؟ |
| [[git bundle list-heads]] | أسامي الـ branches والـ tags اللي جواه |

| الرسالة | معناها |
|---|---|
| [[Refusing to create empty bundle]] | مفيش جديد في النطاق، **أو** كتبت هاش بدل اسم branch |
| [[Repository lacks these prerequisite commits]] | اللي بيستلم ناقصه الأساس |
| [[does not look like a v2 or v3 bundle file]] | الملف مش bundle (أو اتنقل كنص) |
| [[Not possible to fast-forward]] | السيرفر عليه commits مش عندك |

التانية في السطر الأول فخ حقيقي: [[git bundle create x.bundle 1803a03..c1345bd]] بيترفض مع إن فيه commits، لأن الملف لازم يبقى فيه **اسم** يتطلب بيه. اكتب [[1803a03..main]].

### فخ: [[verify]] مبيكشفش ملف مقطوع

قطعنا الملف في النص (زي نقل اتقطع):

~~~text git bundle verify ../cut.bundle ثم git pull
../cut.bundle is okay
...
fatal: early EOF
error: index-pack died
~~~

[[verify]] قال تمام! هو بيقرا أول الملف (الأسامي والأساس) بس. والـ [[pull]] وقع ومغيّرش حاجة، فمفيش ضرر، بس متعتمدش على [[verify]] للنقل. استخدم checksum:

~~~bash
sha256sum fix.bundle > fix.bundle.sha256      # قبل النقل
sha256sum -c fix.bundle.sha256                # بعده
~~~

على الماك لو مش موجود: [[shasum -a 256]] بنفس الشكل.

---

## ٤. السيرفر عليه شغل بتاعه

سيرفر تاني لسه عند [[1803a03]]، ونفس الملف [[fix.bundle]]:

~~~text git pull --ff-only
hint: Diverging branches can't be fast-forwarded, you need to either:
...
fatal: Not possible to fast-forward, aborting.
~~~

حد عمل hotfix على السيرفر نفسه. متعملش [[merge]] هناك. هات الـ hotfix عندك بـ bundle في الاتجاه التاني:

~~~bash
# على السيرفر
git bundle create ../back.bundle 1803a03..main
# عندك
git fetch ../back.bundle main:refs/remotes/server/main
~~~

~~~text git log --oneline --graph --all -6
* a259b6d hotfix on server
| * c1345bd docs: how to test
| * d138f14 feat: SAVE20
|/  
* 1803a03 fix: round total to 2 decimals
| * 5d117a1 feat: add gift cards
|/  
* e233c3b docs: explain coupons
~~~

[[main:refs/remotes/server/main]] معناها: خد main اللي جوه الملف، واحفظه عندي باسم [[server/main]]. دلوقتي قدامك الاتنين: ادمج، واختبر، وابعت bundle جديد.

ولو المشكلة تعديل متعملوش commit على السيرفر ([[Your local changes ... would be overwritten]])، شوف الأول هو موجود عندك فوق ولا لأ: [[git fetch ../fix.bundle main:refs/remotes/laptop/main]] وبعدها [[git diff laptop/main -- README.md]]. لو فاضي، التعديل وصل خلاص: [[git stash]]، وبعدين [[pull]]، وبعدين [[git stash drop]].

---

## ٥. نسخة احتياطية

~~~text git bundle verify ../all.bundle   (بعد create --all)
../all.bundle is okay
The bundle contains these 5 refs:
5d117a1a2d0bf5d3a2aded105a640bf929961544 refs/heads/feature/gift
1803a037896007ce161d8a9f2dfe8a6af55c8b58 refs/heads/main
e233c3b4686b49c12f31d0490059dce46a408a44 refs/remotes/origin/main
4e73edf412b471dac852ea9e850a3b6a350da9f9 refs/tags/v1.0.0
1803a037896007ce161d8a9f2dfe8a6af55c8b58 HEAD
The bundle records a complete history.
The bundle uses this hash algorithm: sha1
~~~

[[The bundle records a complete history]]: مش محتاج أي حاجة تانية. ملف واحد فيه الريبو كله، أسهل من نسخ [[.git]] وهو شغال.

**اللي مش جواه:** التعديلات اللي متعملهاش commit، والإعدادات ([[.git/config]])، والـ hooks، والملفات المتجاهَلة، وملفات LFS (بيبقى فيه المؤشر بس). والـ issues والـ PRs دي على GitHub مش في git.

ونسخة متجرّبتش مش نسخة: اعمل منها clone و [[git fsck]]. التمرين الأخير بيعملها سكربت.

## الخلاصة

- أول مرة: [[HEAD main --tags]]. بعدها: [[BASE..main]].
- الأساس = اللي عند اللي هيستلم.
- [[sha256sum]] للنقل، و [[--ff-only]] للدمج.
- اسم branch مش هاش.`,
          deep: {
            why: R`ساعات مفيش شبكة بين الريبوهين: سيرفر معزول، أو مصنع، أو مكان نته واقع. نسخ الملفات بيضيّع التاريخ، والـ patches بتغيّر الهاشات فالريبوهين بيتفرقوا. الـ bundle بينقل نفس اللي [[git push]] كان هينقله.`,
            how: R`لما بتعمل [[push]]، git بيجمع الـ objects الناقصة عند الطرف التاني في ملف مضغوط اسمه packfile ويبعته. الـ bundle هو نفس الـ packfile، وقبله كام سطر نص: أسامي الـ refs وهاشاتها، وسطور أولها [[-]] فيها الـ commits المطلوبة مسبقًا. تقدر تشوفها بـ [[head -4 fix.bundle]]. وعشان كده [[fetch]] من ملف زي [[fetch]] من سيرفر: نفس البيانات من سكة تانية. وكل object اسمه هاش محتواه، فأي تلف بيبان وقت الـ [[fetch]].`,
            when: R`تحديث سيرفر معزول. ونقل مشروع كبير لزميل نته ضعيف (فلاشة وبعدها [[fetch]] للجديد بس). ونسخة احتياطية أسبوعية. وتسليم الريبو كامل لعميل. لو الطرفين بيوصلوا لنفس السيرفر: [[push]] و [[pull]].`,
            mistakes: R`تنسى [[HEAD]] فالـ clone يطلع فاضي. وتختار الأساس من عندك مش من عند السيرفر. وتكتب هاش بدل [[main]]. وتعتمد على [[verify]] إن النقل سليم. وتعمل merge على السيرفر. وتفتكر إن النسخة الاحتياطية فيها [[.env]] والـ hooks.`,
          },
          ref: [
            { t: "git docs: git-bundle", url: "https://git-scm.com/docs/git-bundle" },
            { t: "Pro Git: Bundling", url: "https://git-scm.com/book/en/v2/Git-Tools-Bundling" },
            { t: "git docs: gitformat-bundle", url: "https://git-scm.com/docs/gitformat-bundle" },
          ],
          pre: ["git/git remote / push / pull", { to: "git/A..B و A...B و merge-base", why: R`النطاق [[BASE..main]]` }, { to: "git/ورا ولا قدام الـ remote؟", why: R`معنى [[--ff-only]]` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) الريبو كله في ملف. (٢) clone من ملف معمول من غير [[HEAD]]. (٣) الجديد بعد [[v1.0.0]] بس. (٤) إيه الـ branches اللي جوه الملف؟ (٥) الملف ده ينفع على الريبو ده؟`, done: R`الخمسة، والتاني فيه [[-b]].`, sol: R`~~~bash
git bundle create ../all.bundle --all
git clone -b main shop.bundle server
git bundle create ../new.bundle v1.0.0..main
git bundle list-heads ../new.bundle
git bundle verify ../new.bundle          # من جوه الريبو اللي هيستلم
~~~

الخامس لازم يتشغّل **عند المستلم**. عندك انت هيقول تمام دايمًا.` },
            { lvl: 'تطبيق', t: R`اقرا وتوقّع: [[git bundle create ../x.bundle 1803a03..HEAD]] بعد commitين، و [[git bundle create ../x.bundle 1803a03..$(git rev-parse HEAD)]]. أنهي هيشتغل؟ وليه الرسالة مضللة؟ جرّبهم، وشوف [[list-heads]] للي اشتغل.`, done: R`عارف ليه واحد بس اشتغل مع إن الاتنين نفس الـ commits.`, sol: R`~~~text الأول
$ git bundle list-heads ../x.bundle
... HEAD
~~~

~~~text التاني
fatal: Refusing to create empty bundle.
~~~

مش فاضي: فيه commitين. بس الملف لازم يبقى فيه **اسم** (ref) عشان اللي بيستلم يطلبه: [[git pull x.bundle NAME]]. [[HEAD]] اسم، و [[main]] اسم، والهاش لأ. فبقى «مفيش أسامي» = فاضي.

الأحسن [[main]] مش [[HEAD]]: لو كنت واقف على branch تاني، [[HEAD]] هيبعته هو.

لو محتاج commit قديم بعينه: [[git branch send HASH]] وبعدين [[1803a03..send]].` },
            { lvl: 'تطبيق', t: R`حالة: السيرفر قال [[Repository lacks these prerequisite commits]] وكتب هاش. من غير ما توصل لـ GitHub من هناك، حلّها: اعرف السيرفر عند إيه، واعمل ملف يركب. اعملها على المعمل بريبو متأخر ٣ commits.`, done: R`[[git pull --ff-only]] نجح، وعارف ليه bundle من غير أساس كان هيشتغل برضه.`, sol: R`~~~bash
git branch old main~3                               # سيرفر متأخر ٣ commits
git bundle create ../old.bundle old
git clone -q -b old ../old.bundle ../late && git -C ../late branch -m main
git bundle create ../fix.bundle main~1..main
git -C ../late bundle verify ../fix.bundle          # lacks these prerequisite commits
~~~

السؤال الصح: **هو عند إيه؟**

~~~bash
base=$(git -C ../late rev-parse HEAD)               # على سيرفر حقيقي: ssh server 'git -C /srv/app rev-parse HEAD'
git cat-file -t $base                               # عندي؟ commit = أيوه
git bundle create ../fix.bundle $base..main
git -C ../late pull --ff-only ../fix.bundle main
~~~

لو [[cat-file]] قال إنه مش عندك: يا حد عمل commit على السيرفر نفسه (القسم ٤)، يا التاريخ اتعاد كتابته. ساعتها هات اللي عنده الأول.

[[git bundle create ../full.bundle main]] من غير أساس كان هيشتغل على أي سيرفر، بس بحجم الريبو كله. في ريبو ٥٠٠ ميجا على نت ضعيف ده فرق كبير.` },
            { lvl: 'تطبيق', t: R`قارن: انقل نفس الـ commit من [[feature/gift]] لـ clone من main بطريقتين: [[format-patch | am]]، و bundle. قارن الهاش في الحالتين بالأصلي، واشرح أنهي تستخدم لسيرفر هيرجع يعمل [[pull]] من GitHub بعد كده.`, done: R`عندك هاشين: واحد [[5d117a1]] زي الأصلي، وواحد مختلف.`, sol: R`~~~bash
git bundle create ../main.bundle HEAD main
git clone -q ../main.bundle ../c1; git clone -q ../main.bundle ../c2
git format-patch --stdout main..feature/gift | git -C ../c1 -c user.name=Ali -c user.email=ali@example.com am -q
git bundle create ../gift.bundle main..feature/gift
git -C ../c2 fetch -q ../gift.bundle feature/gift && git -C ../c2 log -1 --format=%h FETCH_HEAD
git -C ../c1 log -1 --format=%h
git log -1 --format=%h feature/gift
~~~

[[c2]] والأصلي: [[5d117a1]]. و [[c1]] هاش جديد، لأن الـ committer والوقت اتغيّروا.

للسيرفر: **bundle**. مع الـ patches، أول [[git pull]] من GitHub هيلاقي نفس التعديل بهاشين مختلفين: تاريخ متفرق و [[--ff-only]] بيرفض.

للـ patch ميزة: بيتقري بالعين، وبيركب على ريبو تاريخه مختلف.` },
            { lvl: 'تحدي', t: R`سكربت [[backup-all.sh <فولدر>]]: نسخة من كل الـ branches والـ tags في ملف باسم الريبو والتاريخ، **ومتجرّبة**: يعمل منها clone ويفحصه ويقارن الـ refs، ولو أي خطوة وقعت ميسيبش ملف ناقص باسم سليم.`, done: R`طبع عدد الـ refs، وفي الفولدر ملف واحد من غير [[.part]]، وتشغيله على فولدر مش موجود بيخرج بـ ٢.`, sol: R`~~~bash backup-all.sh
#!/bin/sh
# backup-all.sh <فولدر النسخ>: كل الـ branches والـ tags في ملف واحد، ومتجرّب
[ -d "$1" ] || { echo "الاستخدام: sh backup-all.sh <فولدر موجود>" >&2; exit 2; }
name=$(basename "$(git rev-parse --show-toplevel)")-$(date +%F).bundle
dest=$(cd "$1" && pwd)/$name; try=$(mktemp -d)
trap 'rm -rf "$try" "$dest.part"' EXIT

git bundle create -q "$dest.part" --all || exit 1
# التجربة الحقيقية: clone كامل وفحص، مش verify بس
git clone -q --mirror "$dest.part" "$try/r.git" && git -C "$try/r.git" fsck --full --no-progress 2>/dev/null || { echo "✗ النسخة مش سليمة" >&2; exit 1; }
[ "$(git for-each-ref refs/heads refs/tags | sort)" = "$(git -C "$try/r.git" for-each-ref refs/heads refs/tags | sort)" ] || { echo "✗ ناقصها refs" >&2; exit 1; }
mv "$dest.part" "$dest"
echo "✓ $name ($(git for-each-ref refs/heads refs/tags | wc -l | tr -d ' ') refs)"
~~~

~~~text sh backup-all.sh ../bk
✓ shop-2026-12-20.bundle (3 refs)
~~~

- **[[.part]] وبعدين [[mv]]:** الاسم النهائي مبيظهرش غير لملف نجح في كل الفحوص. لو الكهربا قطعت في النص، مش هتلاقي ملف نص نص شكله سليم.
- **clone و [[fsck --full]]:** شفت إن [[verify]] بيعدّي ملف مقطوع. ده بيقرا كل object.
- **مقارنة الـ refs:** النسخة سليمة بس ناقصها branch؟ دي اللي بتمسكها.

**تشغيله كل أسبوع:** cron على Linux: [[0 3 * * 5 cd /srv/shop && sh backup-all.sh /mnt/backup]]. وخلي الفولدر على ديسك تاني: نسخة على نفس الديسك بتضيع معاه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
for i in 1 2 3; do echo $i > f.txt; git add .; git commit -qm "c$i"; done
git bundle create -q ../full.bundle HEAD main; git clone -q -c core.autocrlf=false ../full.bundle ../srv
base=$(git rev-parse HEAD); echo 4 > f.txt; git commit -qam c4
git bundle create -q ../new.bundle $base..main
git -C ../srv pull -q --ff-only ../new.bundle main
[ "$(git rev-parse HEAD)" = "$(git -C ../srv rev-parse HEAD)" ] && echo same-hash
git bundle create ../h.bundle $base..$(git rev-parse HEAD) 2> /dev/null; echo "hash=$?"
git init -q ../empty; git -C ../empty bundle verify ../new.bundle > /dev/null 2>&1; echo "missing=$?"
git init -q ../e2; head -c 250 ../full.bundle > ../cut.bundle
git -C ../e2 bundle verify ../cut.bundle > /dev/null 2>&1; echo "verify cut=$?"
git -C ../e2 fetch -q ../cut.bundle main > /dev/null 2>&1 && echo fetched || echo "fetch failed"
git bundle list-heads ../new.bundle | cut -d' ' -f2`, expect: [R`same-hash`, R`hash=128`, R`missing=1`, R`verify cut=0`, R`fetch failed`, R`refs/heads/main`] },
          ],
        },
        {
          cmd: "انقل commit لـ worktree فيه شغل مش متحفظ",
          title: "عايز تعديل من فرع ui يوصل worktree تاني فيه تعديلات مش متعملها commit في نفس الملف، و cherry-pick رافض: patch لفرق الـ commit بس، و git apply --check",
          learn: R`تنقل تعديل commit واحد لفولدر شغل تاني من غير ما تلمس الشغل اللي مش متحفظ فيه: [[git diff A B > x.patch]] (فرق الـ commit مش الفرع كله)، و [[git apply --check]] قبل التطبيق، وتعرف ليه [[cherry-pick]] رافض، وإيه اللي بيحصل لما السطور اللي حوالين التعديل تتغيّر ([[patch does not apply]])، وليه [[--3way]] رفض ([[does not match index]]) وإزاي يشتغل. وكمان تعرف إنت في أنهي worktree من سكربت من غير ما تقارن [[pwd]] بـ [[git rev-parse --show-toplevel]] كنص.`,
          out: R`في الـ worktree التاني [[git diff --stat]] فيه تعديل الـ commit فوق التعديلات القديمة، و [[git status --short]] فيه [[?? badge.js]] (الملف الجديد)، و [[node --check]] نجح، ولما الفرعين اتدمجوا بعدين [[git merge]] عدّى من غير conflict.`,
          desc: R`ريبو فيه فولدرين شغل ([[git worktree]]): [[shop]] على فرع [[ui]]، و [[shop-feature]] على فرع [[feature]] وفيه تعديلات **مش متعملها commit** في [[cart.js]] (حد شغال فيها، أو إنت سايبها في النص). عايز تعديل commit واحد من [[ui]] يوصل [[shop-feature]] دلوقتي.
[[git cherry-pick ui]] رفض: [[Your local changes to the following files would be overwritten by merge: cart.js]].
الحل: اعمل التعديل ملف:
1. [[git diff ui~1 ui > ../ui.patch]]: فرق الـ commit ده بس (مش [[git diff main ui]] اللي فيه كل الفرع).
2. في الـ worktree التاني: [[git apply --check ../ui.patch]]، والسكوت = هيتطبّق نضيف.
3. [[git apply ../ui.patch]]، وبعدين [[git status --short]] و [[git diff --stat]] و [[node --check]].
ولو [[--check]] قال [[patch does not apply]] لأن السطور اللي **حوالين** التعديل اتغيّرت: [[--3way]] بعد ما تعمل [[git add]] للملف ده (عشان الـ index يطابق الملف).`,
          example: R`git -C ../shop-feature cherry-pick ui
git diff ui~1 ui --stat
git diff ui~1 ui > ../ui.patch
cd ../shop-feature && git apply --check ../ui.patch && git apply ../ui.patch
git status --short && git diff --stat
git rev-parse --show-prefix`,
          lines: [
            R`[[-C dir]] = شغّل git كأنك في الفولدر ده. التجربة الأولى: [[cherry-pick]] بيرفض لأن [[cart.js]] فيه تعديلات مش متحفظة، والـ commit بيغيّر نفس الملف.`,
            R`[[ui~1]] = الـ commit اللي قبل آخر commit في [[ui]]. يعني الفرق بين [[ui~1]] و [[ui]] = اللي آخر commit عمله بس. [[--stat]] يوريك الملفات قبل ما تعمل الملف.`,
            R`نفس الفرق في ملف. حطيته بره الفولدرين ([[../]]) عشان ميبانش كملف جديد في أي واحد فيهم.`,
            R`[[--check]] = جرّب من غير ما تغيّر حاجة. لو سكت والكود [[0]]، [[&&]] بيكمّل ويطبّق فعلًا. التطبيق بيغيّر الملفات بس: مفيش commit، ومفيش حاجة في الـ index.`,
            R`[[status --short]] بيوري الملفات الجديدة ([[??]])، و [[diff --stat]] مبيوريهاش لأنها لسه مش متتبعة. لازم الاتنين.`,
            R`المسار من أول الريبو للفولدر اللي إنت فيه. فاضي = إنت في أول الـ worktree. أضمن من مقارنة [[pwd]] بـ [[--show-toplevel]] (تحت).`,
          ],
          try: R`ابني ريبو فيه [[cart.js]] (١٥ سطر) و [[ui.css]]. فرع [[ui]] بـ commit بيغيّر [[return sum;]] ويضيف [[badge.js]]. اعمل [[git worktree add -b feature ../shop-feature main]] وعدّل فيه سطر تاني في [[cart.js]] من غير commit. جرّب [[cherry-pick]]، وبعدين الـ patch. وبعدين ارجع وعدّل سطر **جنب** [[return sum;]] وجرّب تاني: [[--check]]، و [[--3way]]، و [[git add]] وبعده [[--3way]].`,
          teach: R`## الموقف

~~~text git worktree list (المسار متقصّر)
.../shop          [ui]
.../shop-feature  [feature]
~~~

- [[shop]] على فرع [[ui]]، وفيه commit [[ui: round total, add badge]]: غيّر سطر في [[cart.js]] وضاف [[badge.js]].
- [[shop-feature]] على فرع [[feature]]، وفيه تعديلات مش متحفظة:

~~~text git -C ../shop-feature status --short
 M cart.js
 M ui.css
~~~

> المعمل في Git Bash، والريبو عامل [[core.autocrlf false]] عشان ميطبعش [[LF will be replaced by CRLF]] مع كل أمر. التحذير ده مش خطأ: معناه إن git هيحوّل نهايات السطور حسب إعداد الجهاز.

---

## ١. ليه [[cherry-pick]] رفض؟

~~~text git -C ../shop-feature cherry-pick ui
error: Your local changes to the following files would be overwritten by merge:
	cart.js
Please commit your changes or stash them before you merge.
Aborting
fatal: cherry-pick failed
~~~

الكود [[128]]. [[cherry-pick]] بيعمل commit، والـ commit لازم يبدأ من ملفات نضيفة. وفي ملف عليه تعديلات مش متحفظة والـ commit بيغيّره. git مش هيخلط الاتنين ويعمل commit فيه حاجة إنت ما اخترتهاش.

الاقتراح بتاعه ([[commit]] أو [[stash]]) مش مناسب هنا:

| البديل | ليه لأ هنا |
|---|---|
| [[git stash]] وبعدين [[cherry-pick]] وبعدين [[stash pop]] | فيه حد شغّال في الفولدر ده دلوقتي. [[stash]] بيسحب الملفات من تحت إيده، ولو حفظ حاجة في النص هتتلخبط |
| [[commit]] للشغل اللي في النص | شغل مش خلصان يدخل التاريخ، وممكن مش بتاعك أصلًا |
| تنسخ [[cart.js]] من [[shop]] | هيمسح التعديلات اللي في [[shop-feature]] على نفس الملف |

---

## ٢. التعديل كملف: فرق الـ commit بس

~~~text git diff ui~1 ui --stat
 badge.js | 1 +
 cart.js  | 2 +-
 2 files changed, 2 insertions(+), 1 deletion(-)
~~~

~~~bash
git diff ui~1 ui > ../ui.patch
~~~

**ليه [[ui~1 ui]] مش [[main ui]]؟** لو [[ui]] فيه commits تانية قبل الـ commit ده، [[main ui]] هيجيبهم كلهم. إنت عايز commit واحد. ولو عايز ملفات معيّنة بس: [[git diff ui~1 ui -- cart.js > ../ui.patch]].

---

## ٣. جرّب، وبعدين طبّق

~~~bash
cd ../shop-feature
git apply --check ../ui.patch; echo "check exit=$?"
git apply ../ui.patch
git status --short
git diff --stat
node --check cart.js && node --check badge.js && echo "syntax ok"
~~~

~~~text
check exit=0
 M cart.js
 M ui.css
?? badge.js
 cart.js | 4 ++--
 ui.css  | 1 +
 2 files changed, 3 insertions(+), 2 deletions(-)
syntax ok
~~~

- [[--check]] سكت والكود [[0]]: كل التعديلات لقت مكانها.
- [[cart.js]] بقى فيه **التعديلين**: بتاع الـ worktree ([[isEmpty]]) وبتاع الـ commit ([[Math.round]]). [[git diff cart.js]] بيوريهم الاتنين في hunks منفصلة.
- [[badge.js]] اتعمل، بس [[??]] (مش متتبع). [[git diff --stat]] **مبيعدّهوش**. لو اعتمدت على [[--stat]] بس هتفتكر إن الملف الجديد ما وصلش.
- [[node --check]] = اقرا الملف واتأكد إن الـ syntax سليم من غير ما تشغّله.

---

## ٤. لما السطور اللي حوالين التعديل تتغيّر

الـ patch مش بيحفظ «السطر رقم ٦». بيحفظ التعديل ومعاه ٣ سطور قبله و ٣ بعده (السياق)، وبيدوّر عليهم. رجّعت الـ worktree، وعدّلت فيه سطر **جنب** [[return sum;]]:

~~~text sed -n 3,7p cart.js (في shop-feature)
export function total(items) {
  let sum = 0; // piasters later
  for (const i of items) sum += i.price;
  return sum;
}
~~~

~~~text git apply --check ../ui.patch; echo "check exit=$?"
error: patch failed: cart.js:3
error: cart.js: patch does not apply
check exit=1
~~~

السطر [[let sum = 0;]] جزء من سياق التعديل، واتغيّر، فـ git مش متأكد إن ده نفس المكان.

### [[--3way]] رفض الأول

~~~text git apply --3way ../ui.patch
Falling back to direct application...
error: cart.js: does not match index
~~~

[[--3way]] بيدمج زي [[merge]]: بيجيب النسخة الأصلية من الريبو (رقمها مكتوب في سطر [[index ...]] في الـ patch) ويدمج. بس عشان يعمل كده محتاج الملف على الديسك **يطابق الـ index**. وهنا التعديل اللي في النص مش في الـ index.

### الحل: [[git add]] للملف ده، وبعدين [[--3way]]

~~~bash
git add cart.js
git apply --3way ../ui.patch
git status --short
~~~

~~~text
Falling back to direct application...
Applied patch to 'cart.js' cleanly.
A  badge.js
M  cart.js
 M ui.css
~~~

~~~text sed -n 3,7p cart.js
export function total(items) {
  let sum = 0; // piasters later
  for (const i of items) sum += i.price;
  return Math.round(sum * 100) / 100;
}
~~~

التعديلين مع بعض. لاحظ إن [[--3way]] حط النتيجة في الـ index ([[A]] و [[M]] في العمود الأول). لو عايز الـ worktree يرجع زي ما كان (التعديلات على الديسك بس):

~~~text git restore --staged cart.js badge.js && git status --short
 M cart.js
 M ui.css
?? badge.js
~~~

[[git add]] هنا مش commit: الشغل لسه مش في التاريخ، و [[restore --staged]] بيرجّعه زي ما كان. بس لو حد تاني شغّال في الفولدر، قوله إن الـ index اتلمس.

> **مش حل:** [[git apply -C1]] (قلّل السياق لسطر). في المعمل ركب ([[Context reduced to (2/2)]])، بس ممكن يركب في مكان غلط من غير ما يقول. مشروح في درس «git diff > x.patch و git apply».

---

## ٥. لما الفرعين يتجمعوا

بعدين [[feature]] اتعمله commit (وفيه تعديل الـ patch)، و [[git merge ui]]:

~~~text
Auto-merging cart.js
Merge made by the 'ort' strategy.
~~~

من غير conflict: نفس السطر اتغيّر بنفس الشكل في الفرعين، و [[badge.js]] نفس المحتوى، فـ git شايفهم تغيير واحد. لو كنت عدّلت السطر تاني بعد الـ patch، كان هيبقى conflict عادي.

---

## جنب الموضوع: إنت في أنهي worktree؟

لما تكتب سكربت بيلف على الـ worktrees، أول فكرة: قارن [[pwd]] بـ [[git rev-parse --show-toplevel]]. في Git Bash (المسار متقصّر):

~~~text
toplevel: C:/Users/me/projects/lab-shop
pwd:      /c/Users/me/projects/lab-shop
DIFFERENT
~~~

نفس الفولدر، ومقارنة النص فشلت. git بيطبع مسار ويندوز ([[C:/]])، و bash بيطبع مسار Git Bash ([[/c/]]).

الحلول، وجرّبتها:

| الطريقة | النتيجة |
|---|---|
| [[git rev-parse --show-prefix]] | فاضي في أول الريبو، و [[src/]] لو إنت في [[src]]. **مفيش مقارنة مسارات خالص**، فده الأضمن |
| [[pwd -W]] (Git Bash بس) | بيطبع [[C:/Users/me/projects/lab-shop]]، زي git بالظبط |
| [[cygpath -u "$top"]] | في ريبو على [[D:]]: [[/d/work/shop]] = [[pwd]]. بس في فولدر جوه [[%TEMP%]] طلّع [[/tmp/...]] لأن Git Bash راكب [[/tmp]] على فولدر الـ Temp ([[mount]] بيقول [[C:/Users/me/AppData/Local/Temp on /tmp]])، فالمقارنة فشلت برضه |

وعشان تعرف الـ worktree ده تبع أنهي ريبو: [[git rev-parse --git-common-dir]] بيطبع [[.../shop/.git]] (المخزن المشترك)، و [[--git-dir]] بيطبع [[.../shop/.git/worktrees/shop-feature]] (الخاص بالفولدر ده).`,
          deep: {
            why: R`الـ worktrees بتخليك تشتغل على فرعين في نفس الوقت، بس ده معناه إن ممكن يبقى في شغل مش متحفظ في فولدر وإنت محتاج تحط فيه تعديل من فولدر تاني. [[cherry-pick]] و [[merge]] بيرفضوا (وده صح)، و [[stash]] بيلمس شغل حد تاني. الـ patch بينقل التعديل بس، وبيسيب كل اللي حواليه زي ما هو.`,
            how: R`[[git diff A B]] بيطلّع hunks: كل واحد فيه رقم السطر وسياق ٣ سطور والسطور اللي اتشالت واتضافت، وفي أول كل ملف [[index <قبل>..<بعد>]] بأرقام الـ blobs. [[git apply]] بيدوّر على السياق في الملف (ممكن يلاقيه في سطر تاني لو الملف اتحرّك)، ولو مالقاهوش بيرفض. [[--3way]] بيجيب الـ blob بتاع [[<قبل>]] من المخزن (لازم يكون موجود، وفي الـ worktrees المخزن مشترك فموجود) ويعمل merge تلاتي، بس بيشترط إن الملف يطابق الـ index عشان ميخسرش حاجة. والـ worktrees كلها بتشارك [[.git]] واحد ([[--git-common-dir]])، وكل واحد ليه HEAD و index لوحده ([[--git-dir]]).`,
            when: R`لما تحتاج تصليح من فرع في فرع تاني فيه شغل مش متحفظ، أو تبعت تعديل لحد ([[x.patch]])، أو تجرّب تعديل في فولدر من غير ما تعمل commit، أو تكتب سكربت بيلف على الـ worktrees ولازم يعرف هو فين.`,
            mistakes: R`تعمل [[git diff main ui]] فتنقل الفرع كله. وتطبّق من غير [[--check]]. وتتأكد بـ [[git diff --stat]] بس فتفتكر إن الملف الجديد ما وصلش. وتستخدم [[-C1]] عشان تعدّي الرفض. وتعمل [[stash]] في فولدر حد تاني شغّال فيه. وتنسى إن [[--3way]] بيحط النتيجة في الـ index. وتقارن [[pwd]] بـ [[--show-toplevel]] كنص في Git Bash. وتحط الـ patch جوه الريبو فيدخل في commit.`,
          },
          sol: R`المعمل في Git Bash (git 2.56.1) بريبو [[shop]] وworktree [[shop-feature]]: [[cherry-pick]] = [[Your local changes ... would be overwritten]] و [[exit=128]]. [[git diff ui~1 ui --stat]] = [[badge.js]] و [[cart.js]]. [[apply --check]] سكت بكود 0، والتطبيق: [[ M cart.js]] و [[?? badge.js]]، و [[--stat]] من غير [[badge.js]]، و [[node --check]] نجح. بعد تعديل سطر السياق: [[patch failed: cart.js:3]]، و [[--3way]] = [[does not match index]]، وبعد [[git add cart.js]] = [[Applied patch to 'cart.js' cleanly.]]، و [[restore --staged]] رجّع الـ index. [[-C1]] على نسخة تانية: [[Context reduced to (2/2)]]. [[git merge ui]] بعدين: [[Merge made by the 'ort' strategy.]] من غير conflict. [[--show-toplevel]] [[C:/...]] و [[pwd]] [[/c/...]]، و [[pwd -W]] طابق، و [[cygpath -u]] طابق على [[D:]] وطلّع [[/tmp/...]] جوه Temp، و [[--show-prefix]] فاضي و [[src/]]. المسارات اتقصّرت والأسماء مخترعة.`,
          ref: [
            { t: "Git docs: git-apply (--check, --3way)", url: "https://git-scm.com/docs/git-apply" },
            { t: "Git docs: git-diff", url: "https://git-scm.com/docs/git-diff" },
            { t: "Git docs: git-worktree", url: "https://git-scm.com/docs/git-worktree" },
            { t: "Git docs: git-rev-parse (--show-prefix, --show-toplevel, --git-common-dir)", url: "https://git-scm.com/docs/git-rev-parse" },
            { t: "Cygwin: cygpath", url: "https://cygwin.com/cygwin-ug-net/cygpath.html" },
          ],
          pre: ["git/git worktree", "git/git diff > x.patch و git apply"],
          practice: [
            { lvl: 'سريع', t: R`فرع [[ui]] فيه ٣ commits فوق [[main]]، وعايز آخر واحد بس. أنهي أمر صح: (أ) [[git diff main ui]] (ب) [[git diff ui~1 ui]] (ج) [[git show ui]] (د) [[git diff ui ui~1]]؟ وإيه الفرق بين (ب) و (د)؟`, done: R`(ب) صح و (ج) قريب منه، و (أ) بيجيب التلاتة، و (د) معكوس.`, sol: R`- (أ) **لأ**: الفرق بين [[main]] و [[ui]] = التلات commits.
- (ب) **أيوه**: فرق آخر commit بس. ده اللي اتعمل في الدرس.
- (ج) **تقريبًا**: [[git show ui]] بيطبع رسالة الـ commit والكاتب **وبعدين** نفس الفرق. [[git apply]] بيتجاهل الكلام اللي قبل [[diff --git]] فبيشتغل. بس لو عايز الرسالة تتنقل كمان: [[git format-patch -1 ui]] و [[git am]] (بيعمل commit، يعني مش مناسب لفولدر فيه شغل مش متحفظ).
- (د) **معكوس**: من [[ui]] لـ [[ui~1]]، يعني بيشيل التعديل بدل ما يضيفه. لو طبقته على ملف فيه التعديل هيرجّعه. وهو نفسه [[git apply -R]] على (ب).

في المعمل (ب) طلّع [[badge.js | 1 +]] و [[cart.js | 2 +-]]، و [[git show ui > ../show.patch]] ثم [[git apply --check ../show.patch]] سكت بكود [[0]] (يعني فعلًا بيتجاهل سطور الرسالة).` },
            { lvl: 'تطبيق', t: R`ابني المعمل وطبّق الـ patch في [[shop-feature]]. اثبت بأمرين إن الملف الجديد وصل، وبأمر إن الملفات سليمة، وبأمر إن مفيش حاجة اتحطت في الـ index.`, done: R`[[status --short]] فيه [[?? badge.js]]، و [[node --check]] نجح، و [[git diff --cached --stat]] فاضي.`, sol: R`~~~bash
git diff ui~1 ui > ../ui.patch
cd ../shop-feature
git apply --check ../ui.patch && git apply ../ui.patch
git status --short
ls badge.js
node --check cart.js && node --check badge.js && echo "syntax ok"
git diff --cached --stat; echo "cached lines: $(git diff --cached --stat | wc -l)"
~~~

~~~text اللي طلع في المعمل
 M cart.js
 M ui.css
?? badge.js
badge.js
syntax ok
cached lines: 0
~~~

- [[?? badge.js]] = الملف موجود ومش متتبع. [[ls]] بيأكد إنه على الديسك.
- [[git diff --cached]] = الفرق بين الـ index والـ HEAD. [[git apply]] من غير [[--index]] أو [[--3way]] مبيلمسش الـ index، فالناتج فاضي ([[cached lines: 0]]).
- لو عايز التطبيق يحط في الـ index كمان: [[git apply --index]] (بيشترط إن الملفات تطابق الـ index، زي [[--3way]]).` },
            { lvl: 'تطبيق', t: R`اكتب [[where.sh]] بيطبع: أول الـ worktree بشكل bash ([[/c/...]] على Git Bash)، والمسار جواه ([[--show-prefix]])، واسم الفرع، ومخزن الـ git المشترك، ويقول [[at top]] لو إنت في أول الـ worktree. من غير أي مقارنة بين [[pwd]] و [[--show-toplevel]].`, done: R`من أول الـ worktree بيطبع [[at top]]، ومن [[src/]] بيطبع [[inside: src/]]، والسكربت شغّال على Git Bash ولينكس.`, sol: R`~~~bash where.sh
#!/usr/bin/env bash
# where.sh: إنت فين في الريبو، من غير مقارنة مسارات
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "not in a git work tree"; exit 1; }
cdup=$(git rev-parse --show-cdup); prefix=$(git rev-parse --show-prefix)
top=$(cd "./$cdup" && pwd)
echo "top:    $top"
echo "branch: $(git branch --show-current)"
echo "store:  $(git rev-parse --git-common-dir)"
if [ -z "$prefix" ]; then echo "at top"; else echo "inside: $prefix"; fi
~~~

- [[--show-cdup]] = كام [[../]] لحد أول الـ worktree (فاضي لو إنت فيه، و [[../]] من [[src]]). [[cd "./$cdup" && pwd]] جوه [[$(...)]] بيدّيك المسار **بشكل bash** من غير ما تحوّل حاجة، ومن غير ما يغيّر مكانك.
- [[--show-prefix]]: فاضي = أول الـ worktree.
- [[--is-inside-work-tree]]: لو برّه أي ريبو يطلع برسالة واضحة.

~~~text من أول shop-feature، وبعدين من src، وبعدين من / (المسارات متقصّرة)
top:    /tmp/.../wt2/shop-feature
branch: feature
store:  C:/Users/me/projects/wt2/shop/.git
at top
inside: src/
not in a git work tree
~~~

- [[top]] طلع بشكل bash. هنا [[/tmp/...]] لأن المعمل كان جوه فولدر الـ Temp (اللي Git Bash راكبه على [[/tmp]])، وفي فولدر عادي هيطلع [[/c/...]] أو [[/d/...]].
- [[store]] طالع من git، فشكله ويندوز ([[C:/]]). لو هتقارنه بحاجة، حوّله الأول أو قارن بحاجة طالعة من git برضه.
- من [[/]] طلع [[not in a git work tree]] بكود [[1]].` },
            { lvl: 'تحدي', t: R`في المعمل: عدّل في [[shop-feature]] سطر جنب التعديل (زي [[let sum = 0;]])، وخلي [[--check]] يفشل. وصّل التعديل من غير [[-C1]]، ومن غير ما الشغل اللي مش متحفظ يدخل commit، وفي الآخر الـ index يرجع زي ما كان. ولو [[--3way]] طلع conflict، هتعرف إزاي؟`, done: R`[[cart.js]] فيه الاتنين، و [[status --short]] [[ M cart.js]] و [[?? badge.js]] (مش [[M ]] ولا [[A ]])، وعارف شكل الـ conflict.`, sol: R`~~~bash
git apply --check ../ui.patch          # patch failed: cart.js:3
git add cart.js                        # الـ index يطابق الملف (مش commit)
git apply --3way ../ui.patch
git restore --staged cart.js badge.js  # رجّع الـ index
git status --short
~~~

ده بالظبط القسم ٤ في الدرس، والنواتج: [[patch failed: cart.js:3]]، وبعدين [[Applied patch to 'cart.js' cleanly.]]، وبعد [[restore --staged]]: [[ M cart.js]] و [[ M ui.css]] و [[?? badge.js]].

**لو في conflict:** [[--3way]] بيحط علامات [[<<<<<<<]] و [[=======]] و [[>>>>>>>]] جوه الملف زي [[merge]]، وبيطبع إن الملف فيه conflicts، و [[git status]] بيقول [[UU]] (من وثائق [[git apply]]: «When a conflict happens, leave conflict markers»). صلّح بإيدك، وبعدين [[git add]] و [[git restore --staged]] لو عايز الـ index يرجع. ومتعملش commit غير لما الشغل اللي كان في النص يخلص.

**ليه مش [[-C1]]؟** في المعمل كان هيركب ([[Context reduced to (2/2)]])، بس السياق هو الضمان الوحيد إن التعديل في المكان الصح. [[--3way]] بيستخدم النسخة الأصلية فعلًا، فلو مش متأكد بيقول conflict بدل ما يخمّن.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.email me@example.test && git config user.name me && git config core.autocrlf false
printf 'a\nb\nc\nd\ne\nf\ng\nh\ni\n' > f.txt && git add f.txt && git commit -qm base
git switch -qc ui && sed 's/^b$/B/' f.txt > t && mv t f.txt && git commit -qam ui
git switch -q main && git worktree add -q -b feature ../w main
cd ../w && sed 's/^h$/H/' f.txt > t && mv t f.txt
git diff ui~1 ui > ../ui.patch
git apply --check ../ui.patch && git apply ../ui.patch && echo applied
tr -d '\n' < f.txt; echo
echo "prefix=[$(git rev-parse --show-prefix)]"`, expect: [R`applied`, R`aBcdefgHi`, R`prefix=[]`] },
          ],
        },
      ],
    },
]);
