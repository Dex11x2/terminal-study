// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "الإعدادات والـ attributes والتوقيع والـ credentials",
      l: 3,
      time: R`حوالي ١١ ساعة (١٠ دروس على ريبو المعمل، و ٦ مشاريع بحلولها)`,
      n: R`تعرف أي إعداد جاي منين وتتحكم فيه، وتخلي git يفهم ملفاتك (diff وتحويل وتصدير)، وتوقّع شغلك وتتأكد من شغل غيرك، وتعرف التوكن بتاعك متخزن فين ومين بيقراه`,
      goal: [
        R`تلاقي مصدر أي إعداد في ثانية، وتكتب أوامر [[git config]] تشتغل على 2.43 و 2.56.`,
        R`تصلّح ريبو كل ملفاته بقت [[M]] بعد تغيير [[core.autocrlf]]، وتعرف الإعدادات اللي بتفرق بين الأنظمة.`,
        R`تجاوب «ليه الملف ده مش ظاهر؟» و «ليه الملف ده ظاهر؟» بالسطر اللي عملها.`,
        R`تعمل diff يتقرا لـ JSON مضغوط وصورة و docx، و filter بينضّف الملف قبل ما يدخل الريبو.`,
        R`تطلّع ZIP من tag فيه رقم نسخته، ومن غير اختبارات، وبنفس الـ checksum على أي جهاز.`,
        R`توقّع commits و tags بـ GPG أو بمفتاح SSH، وتقرا نتيجة التحقق صح.`,
        R`تكتب credential helper بإيدك، وتشخّص [[Authentication failed]] من اللوج مش بالتخمين.`,
      ],
      use: {
        work: R`أغلب «git عندي بيعمل حاجة غير عندك» سببها إعداد. و commits باسم حد تاني، وتوكن مكتوب في [[.git/config]]، و ZIP راح للعميل وفيه [[.env]]: كلها بتتمنع بسطر أو اتنين من الوحدة دي، بس لازم تعرف السطر بيتحط فين وبيوصل لمين.`,
        cs: R`فكرة واحدة بتتكرر: git نفسه عارف ملفات وهاشات بس، وأي حاجة زيادة بيناديها من برّه كبرنامج. الـ pager، والـ textconv، والـ filter، و gpg، والـ credential helper: كلهم برامج بياخدوا نص من stdin ويردوا على stdout. لما تفهم واحد، فهمتهم كلهم.`,
        prog: R`هتكتب دكتور بيكشف على إعدادات أي ريبو، و drivers بتعمل diff للصور والـ docx، وسكربت إصدار بيراجع نفسه، و credential helper بـ Node ومعاه ١٣ اختبار، و hook على السيرفر بيرفض أي commit مش موقّع.`,
      },
      lab: R`mkdir -p ~/lab/gitconf && cd ~/lab/gitconf
# make.sh: نفس سكربت وحدة «اقرا التاريخ» (أول درس فيها). احفظه هنا
# env.sh: في أول درس هنا. بيعزل المعمل عن إعداداتك ومفاتيحك الحقيقية
. ./env.sh && sh make.sh && cd shop
# في كل ترمنال جديد: cd ~/lab/gitconf && . ./env.sh قبل أي تجربة
# خلصت؟ اقفل الترمنال ده، وكل حاجة ترجع لإعداداتك`,
      pre: [
        { to: "git/git config", why: R`[[user.name]] و [[--global]] وأول ملف إعدادات` },
        { to: "git/.gitattributes", why: R`[[text=auto eol=lf]] و [[git ls-files --eol]]` },
        { to: "git/includeIf", why: R`إيميل الشغل في فولدر الشغل لوحده` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[git-doctor.sh]]: كشف على أي ريبو قبل أول commit`, what: R`لسه عامل clone لريبو شغل. السكربت بيقولك هتعمل commit باسم وإيميل إيه والقيمة جاية من أنهي ملف، وهتوقّع ولا لأ، وهتدخل على السيرفر بإيه، وفيه توكن مكشوف ولا لأ. من دروس «git config --show-scope و --file و include.path» و «git credential و credential.helper».`, done: R`بيرجّع ٠ لو كله تمام، وبيقول المشكلة وحلها لو فيه، وبيمسك التوكن المكتوب جوه عنوان [[origin]] من غير ما يطبعه.`, sol: R`## شكله

ريبو شغل فيه أربع مشاكل:

~~~text bash git-doctor.sh   (رقم الخروج 1)
✓ user.name = Ahmed   [global file:C:/Users/ali/lab/gitconf/home/gitconfig]
✓ user.email = ahmed@work.example   [local file:.git/config]
✗ آخر commit باسمك هنا كان بإيميل ahmed@example.com
   الحل: git config user.email ahmed@example.com   (لو ده ريبو شغل)
✗ التوقيع شغال (openpgp) ومفيش user.signingKey
   الحل: git config --global user.signingKey ...
✗ فيه توكن مكتوب جوه عنوان origin
   الحل: git remote set-url origin بالعنوان من غيره، والغي التوكن
✗ مفيش قاعدة text في .gitattributes، فالنتيجة حسب كل جهاز (autocrlf هنا: مش متظبط)
   الحل: echo '* text=auto eol=lf' >> .gitattributes
محتاج تتصلّح: 4
~~~

وبعد ما اتصلّحت:

~~~text bash git-doctor.sh   (رقم الخروج 0)
✓ user.name = Ahmed   [global file:C:/Users/ali/lab/gitconf/home/gitconfig]
✓ user.email = ahmed@example.com   [local file:.git/config]
✓ من غير توقيع
✓ credential helper: manager
✓ نهايات السطور من .gitattributes
تمام
~~~

## الكود

~~~bash git-doctor.sh
#!/usr/bin/env bash
# git-doctor.sh: قبل أول commit في أي ريبو: مين أنا هنا، والإعداد ده جاي منين، وهوقّع وأدخل بإيه
bad=0
ok()   { printf '✓ %s\n' "$1"; }
warn() { printf '✗ %s\n   الحل: %s\n' "$1" "$2"; bad=$((bad + 1)); }
from() { git config --show-scope --show-origin --get "$1" | cut -f1,2 | tr '\t' ' '; }
git rev-parse --git-dir >/dev/null 2>&1 || { echo "مش جوه ريبو" >&2; exit 2; }

for key in user.name user.email; do
  value=$(git config --get "$key")
  if [ -n "$value" ]; then ok "$key = $value   [$(from $key)]"
  else warn "$key مش متظبط" "git config --global $key ..."; fi
done

email=$(git config --get user.email)
last=$(git log -1 --format=%ae --author="$(git config --get user.name)" 2>/dev/null)
[ -n "$last" ] && [ "$last" != "$email" ] && warn "آخر commit باسمك هنا كان بإيميل $last" "git config user.email $last   (لو ده ريبو شغل)"

if [ "$(git config --type=bool --get commit.gpgSign)" = true ]; then
  format=$(git config --get gpg.format || echo openpgp) key=$(git config --get user.signingKey)
  if [ -z "$key" ]; then warn "التوقيع شغال ($format) ومفيش user.signingKey" "git config --global user.signingKey ..."
  elif [ "$format" = ssh ] && [ "$__{key#key::}" = "$key" ] && [ ! -f "$key" ]; then warn "ملف المفتاح مش موجود: $key" "صحّح المسار"
  else ok "كل commit هيتوقّع ($format)"; fi
else ok "من غير توقيع"; fi

url=$(git remote get-url origin 2>/dev/null)
case $url in
  *://*:*@*) warn "فيه توكن مكتوب جوه عنوان origin" "git remote set-url origin بالعنوان من غيره، والغي التوكن" ;;
  http*)     helper=$(git config --get-urlmatch credential.helper "$url" | tail -1)
             case $helper in
               "")     warn "مفيش credential helper لـ $url" "git config --global credential.helper manager (أو osxkeychain أو libsecret)" ;;
               store*) warn "الـ helper هو store: التوكن متخزن نص مكشوف" "استخدم مخزن النظام" ;;
               *)      ok "credential helper: $helper" ;;
             esac ;;
  "")        ok "مفيش remote اسمه origin" ;;
  *)         ok "origin مش HTTP، فمفيش helper: $url" ;;
esac

crlf=$(git config --get core.autocrlf || echo "مش متظبط")
if [ -n "$(git check-attr text -- x.txt | grep -v unspecified)" ]; then ok "نهايات السطور من .gitattributes"
else warn "مفيش قاعدة text في .gitattributes، فالنتيجة حسب كل جهاز (autocrlf هنا: $crlf)" "echo '* text=auto eol=lf' >> .gitattributes"; fi

[ "$bad" -eq 0 ] && echo "تمام" || echo "محتاج تتصلّح: $bad"
[ "$bad" -eq 0 ]
~~~

## الشرح

- **[[from]]:** [[--show-scope --show-origin]] بيطلّعوا تلات أعمدة بينهم tab: المستوى، والملف، والقيمة. [[cut -f1,2]] بياخد الأولين. السطر ده لوحده بيجاوب على «الإيميل ده جاي منين؟».
- **آخر إيميل:** بيقارن إيميلك دلوقتي بآخر commit باسمك في نفس الريبو. لو مختلفين، غالبًا إنت في ريبو شغل بإيميلك الشخصي. ده **تنبيه** مش حكم: ممكن تكون غيّرت إيميلك فعلًا.
- **[[--type=bool]]:** [[commit.gpgSign]] ممكن يكون متكتوب [[yes]] أو [[on]] أو [[1]]. git بيحوّلهم كلهم لـ [[true]]، فالمقارنة تنفع.
- **[[$__{key#key::}]]:** [[user.signingKey]] مع SSH ممكن يكون مسار ملف، أو المفتاح نفسه بعد [[key::]]. السكربت بيفحص الملف في الحالة الأولى بس.
- **[[--get-urlmatch]]:** بيجيب القيمة اللي تنطبق على العنوان ده بالذات، حتى لو متكتبة تحت [[credential.https://...]].
- **التوكن مبيتطبعش:** الرسالة بتقول إنه موجود وبس. سكربت الكشف نفسه ميبقاش هو اللي يسرّب السر في لوج الـ CI.

**الغلط الشائع:** تقرا [[~/.gitconfig]] بـ [[grep]]. مش هتشوف [[include]] ولا إعداد النظام ولا [[includeIf]]. اسأل git دايمًا، هو اللي بيجمّعهم.` },
        { lvl: 'صغير', t: R`[[attrs-check.sh]]: تلات أمراض بيستخبوا في الريبو`, what: R`ملفات متخزنة CRLF جوه الريبو، وملفات في الـ [[.gitignore]] بس متتبّعة من زمان، وأنواع ملفات مفيش ليها قاعدة في [[.gitattributes]]. السكربت بيطلّع التلاتة ومعاهم الأمر اللي بيصلّح. من دروس «core.autocrlf و fileMode و ignoreCase و longPaths» و «git check-ignore -v و ls-files --others».`, done: R`بيلاقي التلاتة في ريبو فيه ملف عربي ومسافة في الاسم، وبيرجّع ٠ بعد التصليح.`, sol: R`## شكله

~~~text bash attrs-check.sh   (رقم الخروج 1)
✗ متخزّن في الريبو بـ CRLF (الحل: git add --renormalize .)
   mixed  mix.md
   crlf  win.txt
✗ متتبّع مع إنه في الـ ignore (الحل: git rm --cached)
   .env
✗ من غير قاعدة text في .gitattributes (العدد والنوع)
   3  *.md
   3  *.js
   1  .env
   1  *.txt
   1  *.png
~~~

التصليح:

~~~bash
printf '* text=auto eol=lf\n*.png binary\n' > .gitattributes
git rm --cached .env
git add --renormalize . && git add .
bash attrs-check.sh                  # ✓ نضيف
~~~

~~~text git status -s
D  .env
A  .gitattributes
A  .gitignore
M  mix.md
M  win.txt
~~~

## الكود

~~~bash attrs-check.sh
#!/usr/bin/env bash
# attrs-check.sh: تلات أمراض في أي ريبو: CRLF متخزّن جوه، وملف متتبّع وهو في الـ ignore، وامتداد من غير قاعدة
export LC_ALL=C
bad=0
title() { [ -n "$2" ] && { printf '✗ %s\n' "$1"; printf '%s\n' "$2" | sed 's/^/   /'; bad=1; }; }

eol=$(git -c core.quotePath=false ls-files --eol | awk -F'\t' '$1 ~ /^i\/(crlf|mixed)/ && $1 !~ /attr\/-text/ { split($1, a, " "); print substr(a[1], 3) "  " $2 }')
title "متخزّن في الريبو بـ CRLF (الحل: git add --renormalize .)" "$eol"

ignored=$(git -c core.quotePath=false ls-files --cached --ignored --exclude-standard)
title "متتبّع مع إنه في الـ ignore (الحل: git rm --cached)" "$ignored"

norule=$(git -c core.quotePath=false ls-files | git -c core.quotePath=false check-attr --stdin text | sed -n 's/: text: unspecified$//p' |
  awk -F/ '{ n = $NF; if (n ~ /.\./) sub(/.*\./, "*.", n); count[n]++ } END { for (n in count) print count[n] "  " n }' | sort -rn)
title "من غير قاعدة text في .gitattributes (العدد والنوع)" "$norule"

[ "$bad" -eq 0 ] && echo "✓ نضيف"
exit "$bad"
~~~

## الشرح

- **[[git ls-files --eol]]:** أول عمود [[i/]] هو اللي جوه الريبو، ومالوش علاقة بالملف اللي على جهازك. [[i/crlf]] و [[i/mixed]] هما المشكلة. و [[attr/-text]] مستثنى: حد قال بنفسه «متلمسش السطور هنا».
- **[[--cached --ignored --exclude-standard]]:** المتتبّع **و** المتخبي مع بعض. دي الحالة اللي الناس بتقول فيها «ضفته في الـ ignore ولسه ظاهر».
- **[[check-attr --stdin text]]:** اسأل عن كل الملفات مرة واحدة. [[unspecified]] معناها مفيش ولا قاعدة لمسته، فنهايات سطوره على مزاج جهاز كل واحد.
- **[[core.quotePath=false]] قبل كل أمر:** من غيرها الاسم العربي بيطلع [[\330\252...]] وبين علامتين تنصيص، فالامتداد بيبقى [[*.md"]] بعلامة زيادة.
- **[[.env]] في قايمة الأنواع:** الاسم اللي بيبدأ بنقطة مالوش امتداد. شرط [[/.\./]] (حرف قبل النقطة) بيخليه يتعدّ باسمه.

**الغلط الشائع:** تعمل [[git rm .env]] من غير [[--cached]]: الملف بيتمسح من جهازك كمان. ولو الملف فيه سر، شيله من التتبّع مش كفاية: غيّر السر نفسه.` },
        { lvl: 'متوسط', t: R`diff بيتقرا للصور والـ JSON والـ docx`, what: R`[[git diff]] بيقول على اللوجو [[Binary files differ]]، وعلى ملف الترجمة المضغوط سطر واحد طوله كيلومتر. سكربت Node واحد بيحوّل كل نوع لنص، وسكربت تاني بيعرّفه على جهاز أي زميل. من درس «diff.<driver>.textconv و xfuncname و wordRegex».`, done: R`الـ diff بيوري مقاس الصورة قبل وبعد، والمفتاح اللي اتغيّر في JSON حتى لو ترتيب المفاتيح اتلخبط، والملف البايظ مبيوقّعش [[git diff]].`, sol: R`## شكله

نفس التعديل قبل الـ drivers:

~~~text git diff
diff --git a/data.json b/data.json
index 6abe9a3..5f70835 100644
--- a/data.json
+++ b/data.json
@@ -1 +1 @@
-{"shop":"Nour","tax":0.14,"items":[1,2]}
\ No newline at end of file
+{"tax":0.15,"shop":"Nour","items":[1,2,3]}
\ No newline at end of file
diff --git a/doc.docx b/doc.docx
index 27a8586..3a79804 100644
Binary files a/doc.docx and b/doc.docx differ
diff --git a/logo.png b/logo.png
index 92f3beb..b14277d 100644
Binary files a/logo.png and b/logo.png differ
~~~

وبعد [[bash tools/setup-diff.sh]]:

~~~text git diff -U0
diff --git a/data.json b/data.json
index 6abe9a3..5f70835 100644
--- a/data.json
+++ b/data.json
@@ -4 +4,2 @@
-    2
+    2,
+    3
@@ -7 +8 @@
-  "tax": 0.14
+  "tax": 0.15
diff --git a/doc.docx b/doc.docx
index 27a8586..3a79804 100644
--- a/doc.docx
+++ b/doc.docx
@@ -1 +1 @@
-document.xml  5 bytes  crc f7d18982
+document.xml  11 bytes  crc 8bd69e52
diff --git a/logo.png b/logo.png
index 92f3beb..b14277d 100644
--- a/logo.png
+++ b/logo.png
@@ -2,3 +2,3 @@ type: PNG
-size: 64x64
-bytes: 84
-sha256: 7373d93c0cc4bf54
+size: 128x128
+bytes: 95
+sha256: 99ff0b3aac9b9f3f
~~~

ترتيب المفاتيح اتغيّر في [[data.json]] ومظهرش، لأنه مش تغيير حقيقي. اللي ظهر: رقم زاد في القايمة، والضريبة.

## الملفات

~~~text
shop/
  .gitattributes          القواعد: بتيجي مع الريبو لكل الناس
  tools/textconv.mjs      بيحوّل ملف لنص
  tools/setup-diff.sh     بيعرّف الـ drivers: كل واحد يشغّله مرة
~~~

~~~text .gitattributes
*.json diff=json
*.png diff=image
*.docx diff=zip
*.css diff=css
~~~

~~~js tools/textconv.mjs
// textconv.mjs <json|image|zip> <file>: يحوّل الملف لنص يتقرا، و git يعمل الـ diff على النص ده
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const [kind, file] = process.argv.slice(2)
const data = readFileSync(file)

const sortKeys = v => Array.isArray(v) ? v.map(sortKeys)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortKeys(v[k])])) : v

const show = {
  json: () => JSON.stringify(sortKeys(JSON.parse(data.toString('utf8').replace(/^\uFEFF/, ''))), null, 2),
  image() {
    let type = 'غير معروف', size = ''
    if (data.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) [type, size] = ['PNG', $__bt$__{data.readUInt32BE(16)}x$__{data.readUInt32BE(20)}$__bt]
    else if (data.subarray(0, 4).toString() === 'GIF8') [type, size] = ['GIF', $__bt$__{data.readUInt16LE(6)}x$__{data.readUInt16LE(8)}$__bt]
    return $__bttype: $__{type}\nsize: $__{size}\nbytes: $__{data.length}\nsha256: $__{createHash('sha256').update(data).digest('hex').slice(0, 16)}$__bt
  },
  zip() {                                            // docx و xlsx و jar كلهم zip
    const end = data.lastIndexOf(Buffer.from('PK\x05\x06', 'latin1'))
    if (end < 0) throw new Error('not a zip')
    const rows = []
    for (let i = 0, p = data.readUInt32LE(end + 16); i < data.readUInt16LE(end + 10); i++) {
      const name = data.readUInt16LE(p + 28), extra = data.readUInt16LE(p + 30), note = data.readUInt16LE(p + 32)
      rows.push($__bt$__{data.subarray(p + 46, p + 46 + name)}  $__{data.readUInt32LE(p + 24)} bytes  crc $__{data.readUInt32LE(p + 16).toString(16).padStart(8, '0')}$__bt)
      p += 46 + name + extra + note
    }
    return rows.sort().join('\n')
  },
}

try { console.log(show[kind]()) }
catch (e) { console.log($__bt(textconv $__{kind}: $__{e.message})$__bt); process.stdout.write(data) }       // بايظ؟ اعرضه زي ما هو، ومتوقفش git diff
~~~

~~~bash tools/setup-diff.sh
#!/usr/bin/env bash
# setup-diff.sh [--remove]: يعرّف الـ drivers على جهازك. القواعد في .gitattributes بتيجي مع الريبو، والأوامر لأ
set -e
cd "$(git rev-parse --show-toplevel)"
for kind in json image zip; do
  git config --remove-section "diff.$kind" 2>/dev/null || true
  [ "$__{1:-}" = --remove ] && continue
  git config "diff.$kind.textconv" "node tools/textconv.mjs $kind"
done
[ "$__{1:-}" = --remove ] && { echo "اتشالوا"; exit 0; }
git config diff.image.cachetextconv true

missing=0                                             # كل driver متكتب في .gitattributes لازم يبقى معرّف
for driver in $(sed -n 's/.*[[:space:]]diff=\([a-z]*\).*/\1/p' .gitattributes | sort -u); do
  if git config --get-regexp "^diff\.$driver\." >/dev/null; then echo "✓ $driver"; else echo "? $driver: مش متعرّف هنا (عادي لو من المدمجين زي css و python)"; fi
done
~~~

~~~text bash tools/setup-diff.sh
? css: مش متعرّف هنا (عادي لو من المدمجين زي css و python)
✓ image
✓ json
✓ zip
~~~

## الشرح

- **ليه سكربت setup؟** [[.gitattributes]] بيقول «JSON ليه driver اسمه json». بس **الأمر** اللي الـ driver بيشغّله في الـ config، والـ config مبيتنقلش مع الـ clone. ده مقصود: لو الريبو يقدر يحدد أمر يشتغل على جهازك، أي clone هيبقى خطر.
- **PNG:** العرض والطول أرقام ٤ بايت عند البايت ١٦ و ٢٠ في أي PNG. مش محتاج مكتبة.
- **docx هو zip:** في آخر أي zip فهرس بأسامي الملفات وأحجامها و CRC لكل واحد. مقارنة الفهرس بتقول أنهي جزء اتغيّر من غير ما تفك حاجة.
- **[[catch]] بيطبع الملف زي ما هو:** لو السكربت رجّع خطأ، git بيقف بـ [[unable to read files to diff]] والـ diff كله بيقع. شوف JSON نصه مكتوب:

~~~text git diff -U0 data.json   (ملف بايظ)
diff --git a/data.json b/data.json
index 6abe9a3..b3bf120 100644
--- a/data.json
+++ b/data.json
@@ -1,8 +1,2 @@
-{
-  "items": [
-    1,
-    2
-  ],
-  "shop": "Nour",
-  "tax": 0.14
-}
+(textconv json: Expected property name or '}' in JSON at position 1 (line 1 column 2))
+{oops
\ No newline at end of file
~~~

- **[[cachetextconv]] للصور بس:** git بيخزّن الناتج في [[refs/notes/textconv/image]] وميحسبوش تاني. فايدتها لما التحويل بطيء. ولو غيّرت السكربت، الكاش القديم بيتشال لوحده لو **نص الأمر** اتغيّر، مش لو محتوى السكربت اتغيّر. امسحه بإيدك: [[git update-ref -d refs/notes/textconv/image]].
- **تشيله:** [[bash tools/setup-diff.sh --remove]].

**الغلط الشائع:** تبعت ناتج [[git diff]] ده كـ patch. ده diff للنص المتحوّل مش للملف، فمش هيتطبّق. للـ patch: [[git diff --no-textconv --binary]].` },
        { lvl: 'متوسط', t: R`[[release-zip.sh]]: ZIP للعميل بيراجع نفسه`, what: R`بدل ما تضغط الفولدر بإيدك (ومعاه [[.env]] والـ wip)، السكربت بيعمل ZIP من الـ **tag**، وبيضيف الملفات المبنية، ويكتب رقم النسخة جواه، ويتأكد إن مفيش حاجة ممنوعة، ويطلّع checksum. من درس «git archive و export-ignore و export-subst».`, done: R`نفس الـ checksum لو شغّلته مرتين، أو بـ [[core.autocrlf true]]، أو على ويندوز وعلى Ubuntu. وبيرفض tag جواه [[.env]].`, sol: R`## شكله

~~~text bash release-zip.sh v1.1.0 dist/app.js
.env.example
README.md
VERSION
src/coupon.js
src/price.js
src/search.js
dist/app.js
b930ceabcb6b18d3aa807b1a5d516caa7d16e0ce227dbdcb7495eabef2db1b48  shop-1.1.0.zip
~~~

[[README.md]] عندي كان فيه سطر مش محفوظ، وفولدر [[tests]] موجود في الريبو. ولا واحد منهم دخل. و tag تاني حد نسي فيه [[.env]]:

~~~text bash release-zip.sh v1.2.0   (رقم الخروج 1)
✗ جوه الأرشيف:
.env
~~~

## الكود

~~~text .gitattributes
* text=auto eol=lf
tests/ export-ignore
.gitignore export-ignore
.gitattributes export-ignore
VERSION export-subst
~~~

~~~text VERSION
version: $Format:%(describe)$
commit: $Format:%h$
date: $Format:%cs$
~~~

~~~bash release-zip.sh
#!/usr/bin/env bash
# release-zip.sh <tag> [ملف مبني...]: ZIP من الـ tag نفسه مش من فولدرك، ومعاه checksum، وبيتفتح ويتراجع قبل ما تبعته
set -euo pipefail
tag=$__{1:?usage: bash release-zip.sh <tag> [built files]}; shift
cd "$(git rev-parse --show-toplevel)"
[ "$(git cat-file -t "refs/tags/$tag" 2>/dev/null)" = tag ] || { echo "$tag مش annotated tag (git tag -a أو -s)" >&2; exit 1; }
name=$(basename "$PWD")-$__{tag#v}; out=$(pwd)/release; mkdir -p "$out"
zip=$out/$name.zip tar=$out/$name.tar

pack() { # المبني بيدخل dist/، والباقي من الـ tag. و autocrlf مقفول و TZ=UTC عشان الـ checksum يطلع واحد على كل الأجهزة
  local extra=() f
  for f in "$__{@:2}"; do extra+=("--add-file=$f"); done
  TZ=UTC git -c core.autocrlf=false -c core.eol=lf archive --format="$1" --prefix="$name/dist/" $__{extra[@]+"$__{extra[@]}"} --prefix="$name/" "refs/tags/$tag"
}
pack zip "$@" > "$zip"; pack tar "$@" > "$tar"

# المراجعة ١: مفيش حاجة ممنوعة   ٢: مفيش placeholder متبدلش   ٣: رقم الـ commit جوه الأرشيف هو بتاع الـ tag
list=$(tar -tf "$tar" | sed "s#^$name/##")
leaks=$(printf '%s\n' "$list" | grep -E '(^|/)(\.env|\.git|node_modules)(/|$)|\.pem$|^tests/' || true)
[ -z "$leaks" ] || { echo "✗ جوه الأرشيف:"; echo "$leaks"; rm "$zip" "$tar"; exit 1; } >&2
raw=$(tar -xOf "$tar" | grep -ac '\$Format:%' || true)
[ "$raw" = 0 ] || { echo "✗ فيه \$Format متبدلش (ناقص export-subst في .gitattributes)" >&2; rm "$zip" "$tar"; exit 1; }
[ "$(git get-tar-commit-id < "$tar")" = "$(git rev-parse "$tag^{commit}")" ] || { echo "✗ مش نفس الـ commit" >&2; exit 1; }
rm "$tar"

cd "$out"
if command -v sha256sum >/dev/null; then sha256sum "$name.zip"; else shasum -a 256 "$name.zip"; fi | sed 's/ \*/  /' > "$name.zip.sha256"
printf '%s\n' "$list" | grep -v '/$' | grep . ; cat "$name.zip.sha256"
~~~

~~~text VERSION جوه الـ ZIP
version: v1.1.0
commit: 4e586f1
date: 2026-12-20
~~~

## الشرح

- **[[refs/tags/$tag]] مش [[$tag]]:** لو فيه فرع بنفس الاسم، الاسم القصير ملتبس. المسار الكامل لأ.
- **لازم annotated tag:** [[%(describe)]] بيدوّر على الـ annotated بس. مع tag خفيف هتلاقي جوه الملف رقم النسخة **القديمة**.
- **[[--prefix]] مرتين:** كل [[--add-file]] بياخد آخر [[--prefix]] قبله. فالمبني دخل [[dist/]]، وبعدها رجّعنا الـ prefix للباقي.
- **تلات حاجات بتغيّر الـ checksum من جهاز لجهاز:** [[core.autocrlf]] بيحوّل النص لـ CRLF جوه الأرشيف، و [[core.eol]] زيه، والمنطقة الزمنية: صيغة ZIP بتخزّن الوقت **المحلي**. أول نسخة من السكربت طلّعت checksum على ويندوز غير Ubuntu، والسبب كان [[TZ]]. بعد [[TZ=UTC]] الاتنين طلّعوا [[b930ceab...]].
- **المراجعة على tar:** نفس المحتوى، و tar بيتقرا بأداة موجودة في كل حتة، و [[git get-tar-commit-id]] بيقرا منه رقم الـ commit. (Git Bash مفيهوش [[unzip]].)
- **[[grep -ac ... || true]]:** أول نسخة كانت [[tar | grep -q]]. مع [[pipefail]]، [[grep -q]] بيقفل أول ما يلاقي، و tar بيموت بـ SIGPIPE، فالشرط بيطلع «مش موجود» وهو موجود. العدّ بيقرا لحد الآخر.

**الغلط الشائع:** تراجع الفولدر اللي على جهازك قبل ما تضغط. راجع **الأرشيف** نفسه: هو اللي هيتبعت.` },
        { lvl: 'كبير', t: R`[[git-credential-lab]]: مخزن توكنات بـ Node واختباراته`, what: R`حسابين على نفس السيرفر (شغل وشخصي)، وكل ريبو محتاج توكن مختلف. helper كامل: [[get]] و [[store]] و [[erase]]، بيختار المسار الأدق، وبيفهم تاريخ انتهاء التوكن، وبيرفض HTTP إلا على جهازك، وبيكتب الملف مرة واحدة. ده تمرين «A Custom Credential Cache» في كتاب Pro Git بس على مقاس الشغل. من درس «git credential و credential.helper».`, done: R`git بيدخل على الريبوهين من غير ما يسألك، و ١٣ اختبار بيعدّوا على ويندوز و Ubuntu، و [[reject]] بتوكن قديم مبيمسحش الجديد.`, ext: R`خزّن الباسورد مشفّر بمفتاح من مخزن النظام بدل نص مكشوف. أو ادعم [[capability[]=authtype]] (من Git 2.46) عشان ترجّع Bearer token بدل يوزر وباسورد.`, sol: R`## شكله

سيرفر المعمل ([[git-server.mjs]] من الدرس) عليه ريبوهين بحسابين. أول مرة بيسأل، وبعدها لأ:

~~~text git ls-remote على الريبوهين، ومن غير أي سؤال
1
1
GET /me/blog.git/info/refs length=0 user=- -> 401
GET /me/blog.git/info/refs length=0 user=ahmed -> 200
POST /me/blog.git/git-upload-pack length=147 user=ahmed -> 200
~~~

~~~text cat creds.json
[
  {
    "protocol": "http",
    "host": "localhost:8123",
    "path": "work/api.git",
    "username": "ahmed-work",
    "password": "tok-work-1"
  },
  {
    "protocol": "http",
    "host": "localhost:8123",
    "path": "me/blog.git",
    "username": "ahmed",
    "password": "tok-me-1"
  }
]
~~~

## الملفات

~~~text
gitconf/
  git-credential-lab.mjs         الـ helper
  git-credential-lab.test.mjs    ١٣ اختبار
~~~

~~~js git-credential-lab.mjs
#!/usr/bin/env node
// git-credential-lab: credential helper للتعلّم. بيخزّن في ملف واحد، وبيفهم المسار وتاريخ الانتهاء
import { readFileSync, writeFileSync, renameSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { homedir } from 'node:os'
import { pathToFileURL } from 'node:url'

const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/

/** نص البروتوكول (key=value في كل سطر) ← object. القيمة ممكن يكون فيها = */
export function parse(text) {
  const cred = {}
  for (const line of text.split(/\r?\n/)) {
    if (line === '') break                               // سطر فاضي = خلص
    const at = line.indexOf('=')
    if (at < 1) throw new Error('bad line')
    const key = line.slice(0, at)
    if (!key.endsWith('[]')) cred[key] = line.slice(at + 1)
  }
  return cred
}

export function format(cred) {
  return ['username', 'password', 'password_expiry_utc'].filter(k => cred[k] !== undefined).map(k => {
    if (/[\n\0]/.test(String(cred[k]))) throw new Error($__btnewline in $__{k}$__bt)      // سطر زيادة = مفتاح مزيّف
    return $__bt$__{k}=$__{cred[k]}\n$__bt
  }).join('')
}

export const allowed = c => c.protocol === 'https' || (c.protocol === 'http' && LOCAL.test(c.host ?? ''))

/** org/ بيطابق org/api.git، ومبيطابقش organic/api.git */
const covers = (saved = '', asked = '') => saved === '' || asked === saved || asked.startsWith(saved.replace(/\/?$/, '/'))
const same = (e, c) => e.protocol === c.protocol && e.host === c.host && (c.username === undefined || e.username === c.username)

export function find(entries, c, now = Date.now() / 1000) {
  return entries
    .filter(e => same(e, c) && covers(e.path, c.path) && !(e.password_expiry_utc && Number(e.password_expiry_utc) <= now))
    .sort((a, b) => (b.path ?? '').length - (a.path ?? '').length)[0]           // الأدق بيكسب
}

export function store(entries, c) {
  if (!c.username || !c.password || !c.host) return entries
  const { protocol, host, path, username, password, password_expiry_utc } = c
  const rest = entries.filter(e => !(same(e, c) && (e.path ?? '') === (path ?? '')))
  return [...rest, { protocol, host, path, username, password, password_expiry_utc }]
}

/** امسح اللي اترفض بس: لو الباسورد المحفوظ غير اللي فشل، يبقى اتجدد في النص ومينفعش يتمسح */
export function erase(entries, c) {
  return entries.filter(e => !(same(e, c) && covers(e.path, c.path) && (c.password === undefined || e.password === c.password)))
}

function load(file) {
  try { return JSON.parse(readFileSync(file, 'utf8')) } catch (e) { if (e.code === 'ENOENT') return []; throw e }
}

function save(file, entries) {
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 })
  const tmp = $__bt$__{file}.$__{process.pid}$__bt
  writeFileSync(tmp, JSON.stringify(entries, null, 2) + '\n', { mode: 0o600 })
  renameSync(tmp, file)                                  // يا القديم كله يا الجديد كله
}

export function run(op, input, file) {
  if (!['get', 'store', 'erase'].includes(op)) return '' // عملية جديدة مش فاهمها: اسكت
  const cred = parse(input)
  if (!allowed(cred)) return ''
  const entries = load(file)
  if (op === 'get') { const hit = find(entries, cred); return hit ? format(hit) : '' }
  const next = op === 'store' ? store(entries, cred) : erase(entries, cred)
  if (JSON.stringify(next) !== JSON.stringify(entries)) save(file, next)
  return ''
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const at = process.argv.indexOf('--file')
  const file = at > 0 ? process.argv[at + 1] : join(homedir(), '.git-credential-lab.json')
  try { process.stdout.write(run(process.argv.at(-1), readFileSync(0, 'utf8'), file)) }
  catch (e) { console.error('git-credential-lab: ' + e.message); process.exit(1) }          // من غير ما نطبع المدخلات
}
~~~

~~~js git-credential-lab.test.mjs
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { parse, format, find, store, erase, allowed, run } from './git-credential-lab.mjs'

const base = { protocol: 'https', host: 'git.example.com' }
const saved = (path, username, password, more) => ({ ...base, path, username, password, ...more })
const file = () => join(mkdtempSync(join(tmpdir(), 'cred-')), 'deep', 'store.json')
const text = o => Object.entries(o).map(([k, v]) => $__bt$__{k}=$__{v}\n$__bt).join('') + '\n'

test('parse: القيمة فيها = والسطر الفاضي بيقفل', () => {
  assert.deepEqual(parse('password=a=b==\nhost=x\n\nusername=late\n'), { password: 'a=b==', host: 'x' })
})
test('parse: بيتجاهل المصفوفات زي wwwauth[] وبيقبل CRLF', () => {
  assert.deepEqual(parse('wwwauth[]=Basic\r\nhost=x\r\n\r\n'), { host: 'x' })
})
test('format: بيرفض سطر جديد جوه قيمة', () => {
  assert.throws(() => format({ username: 'a\nhost=evil', password: 'p' }), /newline in username/)
})
test('find: المسار الأدق بيكسب', () => {
  const all = [saved('', 'any', '1'), saved('acme', 'work', '2'), saved('acme/api.git', 'bot', '3')]
  assert.equal(find(all, { ...base, path: 'acme/api.git' }).username, 'bot')
  assert.equal(find(all, { ...base, path: 'acme/web.git' }).username, 'work')
  assert.equal(find(all, { ...base, path: 'me/blog.git' }).username, 'any')
})
test('find: acme مش بيطابق acme-evil', () => {
  assert.equal(find([saved('acme', 'work', '2')], { ...base, path: 'acme-evil/x.git' }), undefined)
})
test('find: اليوزر المطلوب بيتحترم', () => {
  const all = [saved('', 'ali', '1'), saved('', 'mona', '2')]
  assert.equal(find(all, { ...base, username: 'mona' }).password, '2')
})
test('find: المنتهي مبيرجعش', () => {
  const all = [saved('', 'ali', '1', { password_expiry_utc: '1000' })]
  assert.equal(find(all, base, 2000), undefined)
  assert.equal(find(all, base, 500).password, '1')
})
test('store: نفس اليوزر بيتحدّث مش بيتكرر', () => {
  const two = store(store([], saved('', 'ali', 'old')), saved('', 'ali', 'new'))
  assert.deepEqual(two.map(e => e.password), ['new'])
})
test('erase: توكن اتجدد في النص مبيتمسحش', () => {
  const all = [saved('', 'ali', 'new')]
  assert.equal(erase(all, { ...base, username: 'ali', password: 'old' }).length, 1)
  assert.equal(erase(all, { ...base, username: 'ali', password: 'new' }).length, 0)
})
test('http ممنوع إلا على جهازك', () => {
  assert.equal(allowed({ protocol: 'http', host: 'git.example.com' }), false)
  assert.equal(allowed({ protocol: 'http', host: 'localhost.evil.example' }), false)
  assert.equal(allowed({ protocol: 'http', host: 'localhost:8123' }), true)
})
test('run: store وبعدين get من ملف، والملف ليك لوحدك', () => {
  const f = file()
  run('store', text(saved('', 'ali', 'tok-1')), f)
  assert.equal(run('get', text(base), f), 'username=ali\npassword=tok-1\n')
  assert.deepEqual(readdirSync(join(f, '..')), ['store.json'])
  if (process.platform !== 'win32') assert.equal(statSync(f).mode & 0o777, 0o600)
})
test('run: عملية غريبة أو http: ولا ملف بيتعمل', () => {
  const f = file()
  assert.equal(run('capability', '', f), '')
  run('store', text({ ...saved('', 'ali', 'p'), protocol: 'http' }), f)
  assert.equal(existsSync(f), false)
})
test('run: ملف بايظ بيقف، ومبيتمسحش', async () => {
  const f = file(); run('store', text(saved('', 'ali', 'p')), f)
  const { writeFileSync } = await import('node:fs'); writeFileSync(f, '{oops')
  assert.throws(() => run('store', text(saved('', 'mona', 'p')), f))
  assert.equal(readFileSync(f, 'utf8'), '{oops')
})
~~~

## شغّله

~~~bash
node --test git-credential-lab.test.mjs
git config --global credential.helper "!node '$lab/git-credential-lab.mjs' --file '$lab/home/creds.json'"
git config --global credential.useHttpPath true      # من غيرها git مبيبعتش المسار خالص
~~~

~~~text node --test (آخره)
ℹ tests 13
ℹ pass 13
ℹ fail 0
~~~

جرّب المسح. توكن قديم فشل، بس المخزون أحدث منه، فمينفعش يتمسح:

~~~text git credential reject بـ tok-old، وبعدها grep -c password
2
~~~

## الشرح

- **البروتوكول:** git بيشغّل الـ helper ويديله كلمة في الآخر ([[get]] أو [[store]] أو [[erase]])، وعلى stdin سطور [[key=value]]. [[indexOf('=')]] مش [[split('=')]]، لأن الباسورد نفسه ممكن يكون فيه [[=]].
- **العملية الغريبة بتتسكت:** الدليل الرسمي بيطلب كده، عشان لما git يضيف عملية جديدة الـ helper القديم ميوقعش.
- **[[covers]]:** [[acme]] بيغطي [[acme/api.git]]، ومبيغطيش [[acme-evil/x.git]]. لو كتبتها [[startsWith('acme')]] بس، توكن الشغل هيتبعت لريبو حد تاني.
- **سطر جديد جوه القيمة مرفوض:** يوزر فيه [[\n]] يقدر يزوّد سطر [[host=...]] من عنده. git نفسه اتصلّح فيه ثغرات من النوع ده.
- **[[erase]] بيقارن الباسورد:** جهازين أو برنامجين شغالين مع بعض، واحد جدّد التوكن والتاني فشل بالقديم. من غير المقارنة، الفاشل بيمسح الجديد.
- **الكتابة:** ملف مؤقت وبعده [[renameSync]]. لو الكهربا قطعت في النص، عندك القديم كامل. وملف بايظ بيوقّف الـ helper بدل ما يتكتب فوقه فاضي.
- **الصلاحية [[0600]]:** على Ubuntu بقت [[-rw-------]]. على ويندوز [[ls]] بيعرض [[-rw-r--r--]] لأن الصلاحيات هناك بنظام تاني (ACL)، والاختبار بيتخطاها هناك.

## ليه التصميم ده، ومش ليه؟

التوكن هنا **نص مكشوف**، زي [[git credential-store]]. ده helper للتعلّم ولسيرفر داخلي. على جهازك الحقيقي استخدم مخزن النظام: [[manager]] على ويندوز، و [[osxkeychain]] على الماك، و [[libsecret]] على لينكس. اللي بتكسبه هنا إنك بقيت عارف هما بيعملوا إيه بالظبط.

**الغلط الشائع:** تطبع أي حاجة على stdout للتجربة. git بيقرا stdout كإجابة. رسايلك كلها على stderr، ومن غير الباسورد.` },
        { lvl: 'فكرة', t: R`سيرفر بيرفض أي commit مش موقّع`, what: R`«لازم الكل يوقّع» كلام، لحد ما السيرفر يرفض. [[update]] hook على ريبو bare بيراجع كل commit جديد: موقّع؟ بمفتاح من قايمة الفريق؟ وصاحب المفتاح هو صاحب الـ commit؟ ونفس السكربت بيشتغل في الـ CI. من درس «gpg.format ssh و allowed_signers».`, done: R`بيقبل فرع كله موقّع، ويرفض commit من غير توقيع، وواحد بمفتاح غريب، وواحد بيوقّع باسم غيره، وواحد بيضيف مفتاحه للقايمة في نفس الـ push.`, ext: R`ضيف استثناء لـ merge commits اللي GitHub بيعملها من الزرار: دي موقّعة بمفتاح GitHub نفسه بـ GPG، فهتطلع عندك [[E]] لحد ما تستورد مفتاحه.`, sol: R`## شكله

فرع فيه أربع commits، وواحد بس فيهم سليم:

~~~text git push origin feature/x
remote: ✗ a95f10a feat: b: من غير توقيع        
remote: ✗ 1f298dd feat: c: موقّع بمفتاح مش في القايمة        
remote: ✗ e9b2e15 feat: d: موقّع بمفتاح ahmed@example.com والكاتب sara@example.com        
remote: مرفوض: 3 من 4        
remote: error: hook declined to update refs/heads/feature/x        
 ! [remote rejected] feature/x -> feature/x (hook declined)
error: failed to push some refs to '../shop.git'
~~~

Eve ضافت مفتاحها للقايمة ووقّعت بيه، في نفس الـ push:

~~~text git push origin feature/evil
remote: ✗ 16de77f chore: add eve: موقّع بمفتاح مش في القايمة        
remote: مرفوض: 1 من 1        
remote: error: hook declined to update refs/heads/feature/evil        
 ! [remote rejected] feature/evil -> feature/evil (hook declined)
error: failed to push some refs to '../shop.git'
~~~

## الملفات

[[.github/allowed_signers]] على [[main]]، سطر لكل مفتاح:

~~~text .github/allowed_signers
ahmed@example.com namespaces="git" ssh-ed25519 AAAA...
sara@example.com namespaces="git" ssh-ed25519 AAAA...
~~~

~~~bash verify-range.sh
#!/usr/bin/env bash
# verify-range.sh <old> <new> [الفرع الموثوق=main]: كل commit جديد لازم يبقى موقّع بمفتاح من allowed_signers
# القايمة بتتقرا من الفرع الموثوق، مش من الـ commits اللي بنراجعها: وإلا أي حد يضيف مفتاحه في نفس الـ push ويعدّي
set -u
old=$1 new=$2 trusted=$__{3:-main}
signers=$(mktemp); trap 'rm -f "$signers"' EXIT
git show "$trusted:.github/allowed_signers" > "$signers" 2>/dev/null || { echo "✗ مفيش .github/allowed_signers على $trusted" >&2; exit 2; }
case $old in *[!0]*) range="$old..$new" ;; *) range="$new --not --branches" ;; esac     # كله أصفار = فرع جديد

bad=0 n=0
while read -r hash; do
  [ -n "$hash" ] || continue
  n=$((n + 1))
  IFS='|' read -r state signer author < <(git -c gpg.ssh.allowedSignersFile="$signers" log -1 --format='%G?|%GS|%ae' "$hash")
  case $state in
    G) [ "$signer" = "$author" ] && continue; why="موقّع بمفتاح $signer والكاتب $author" ;;
    U) why="موقّع بمفتاح مش في القايمة" ;;
    N) why="من غير توقيع" ;;
    B) why="التوقيع مش مطابق للمحتوى" ;;
    *) why="توقيع مش مقبول ($state)" ;;
  esac
  bad=$((bad + 1)); printf '✗ %s %s: %s\n' "$(git log -1 --format=%h "$hash")" "$(git log -1 --format=%s "$hash")" "$why"
done < <(git rev-list --reverse $range)
[ "$bad" -eq 0 ] && { echo "✓ $n commits كلها موقّعة"; exit 0; }
echo "مرفوض: $bad من $n"; exit 1
~~~

~~~bash shop.git/hooks/update
#!/usr/bin/env bash
# hooks/update على السيرفر: git بيشغّله مرة لكل فرع بيترفع، ومعاه اسمه والقديم والجديد
ref=$1 old=$2 new=$3
case $ref in refs/heads/*) ;; *) exit 0 ;; esac
case $new in *[!0]*) ;; *) exit 0 ;; esac                                   # مسح فرع
git show-ref -q --verify refs/heads/main || exit 0                          # أول push بيأسس القايمة
exec bash "$(dirname "$0")/verify-range.sh" "$old" "$new" main
~~~

## ركّبه

~~~bash
cp verify-range.sh ../shop.git/hooks/
cp update-hook.sh ../shop.git/hooks/update && chmod +x ../shop.git/hooks/update
bash verify-range.sh main HEAD        # أو جرّبه عندك قبل الـ push
~~~

## الشرح

- **القايمة من [[main]]:** دي أهم سطر. لو قريتها من الـ commit اللي بيتراجع، أي حد يضيف نفسه ويعدّي. عشان تضيف زميل، حد موثوق يوقّع الـ commit اللي بيضيفه على main.
- **[[G]] لوحدها مش كفاية:** commit رقم ٣ توقيعه سليم بمفتاح Ahmed، والكاتب مكتوب Sara. الشرط [[$signer = $author]] هو اللي مسكه. من غيره، أي حد في القايمة يقدر يكتب باسم أي حد.
- **[[old]] كله أصفار:** معناها الفرع جديد ومفيش قديم يتقارن بيه. [[--not --branches]] = كل اللي مش موجود على أي فرع في السيرفر.
- **[[update]] ولا [[pre-receive]]؟** [[update]] بيشتغل لكل فرع لوحده، فممكن فرع يتقبل والتاني يترفض في نفس الـ push. [[pre-receive]] بيشتغل مرة واحدة للكل.
- **GitHub مبيشغّلش hooks بتاعتك:** البديل هناك [[Require signed commits]] في إعدادات حماية الفرع (من وثائق GitHub، مجرّبتهاش هنا)، أو السكربت ده في الـ CI: [[bash verify-range.sh origin/main HEAD origin/main]].

## اللي لسه ناقص لو هتستخدمه بجد

مفتاح اتسرق محتاج يتلغي: [[gpg.ssh.revocationFile]]. وموظف مشي محتاج [[valid-before]]، مع إن التاريخ ده بيتقارن بوقت الـ commit اللي صاحبه كاتبه بإيده (التمرين التالت في الدرس بيوريك إزاي يتخدع). على السيرفر الأضمن تشيل المفتاح من القايمة وتراجع الـ commits **الجديدة** بس، وده اللي الـ hook بيعمله.` },
      ],
      items: [

        {
          cmd: "git config --show-scope و --file و include.path",
          title: "الإعداد ده جاي منين؟ المستويات، والأوامر القديمة والجديدة، وملف إعدادات للفريق",
          learn: R`تعرف أي قيمة جاية من أنهي ملف وليه كسبت، وتقرا وتكتب وتشيل إعدادات بأوامر شغالة على أي نسخة git، وتقسم إعداداتك على ملفات، وتمنع git يخمّن إيميلك.`,
          out: R`أمر واحد بيطبع [[user.name]] متكتوب في أربع أماكن، ومين فيهم الشغال. وسكربت [[gconf.sh]] بيدّي نفس النتيجة على 2.43 و 2.56.`,
          desc: R`أغلب «git عندي بيعمل حاجة غير عندك» سببها إعداد متكتوب في مكان إنت ناسيه. git بيقرا كذا ملف ورا بعض، وآخر قيمة بتكسب. الدرس ده عن الأمر اللي بيقولك مين كسب ومنين.

وفيه فخ بيوقّع سكربتات كتير: من Git 2.46 ظهر شكل جديد ([[git config get]] و [[set]] و [[unset]])، و Ubuntu 24.04 عليها 2.43 ومتعرفوش. وهنا كمان ملف [[env.sh]] اللي بيعزل كل تجارب الوحدة عن إعداداتك الحقيقية.`,
          example: R`git config --show-scope --show-origin --get-all user.name
git config --get-regexp '^user\.'
git config --global --unset core.abbrev
git config --file team.gitconfig alias.st "status -sb"
git config --local include.path ../team.gitconfig
git -c user.name=Once commit -m "fix: one-time name"
git config --global user.useConfigOnly true`,
          lines: [
            R`كل القيم المكتوبة للإعداد ده، ومستوى كل واحدة وملفها. آخر سطر هو الشغال.`,
            R`كل الإعدادات اللي اسمها بيطابق النمط، بقيمها. من غير مستويات.`,
            R`شيل إعداد. ده الشكل القديم، وشغال على كل النسخ.`,
            R`اكتب في ملف إنت بتحدده، مش في ملفات git المعروفة.`,
            R`خلّي الريبو ده يقرا الملف ده كمان. المسار محسوب من فولدر [[.git]].`,
            R`قيمة للأمر ده بس، وبتكسب على كل الملفات.`,
            R`ممنوع git يخمّن إيميلي من اسم الجهاز: لو مش مكتوب، وقّف الـ commit.`,
          ],
          try: R`في المعمل: اكتب [[user.name]] بقيمة مختلفة في system و global و local، وشوف مين الشغال. بعدها شغّل [[git -c user.name=Once config user.name]]. وبعدين شيل اللي في local، وقول مين بقى الشغال من غير ما تجرب.`,
          sol: R`~~~bash
cd ~/lab/gitconf && . ./env.sh && sh make.sh && cd shop
git config --system user.name "Lab PC"
git config --global user.name Ahmed
git config user.name "Ahmed (shop)"
git config user.name                         # Ahmed (shop)
git -c user.name=Once config user.name       # Once
git config --unset user.name
git config user.name                         # Ahmed
~~~

[[--system]] هنا مكتبش في إعدادات جهازك، لأن [[env.sh]] موجّهه لملف في المعمل. من غيره هتاخد [[Permission denied]] على ويندوز من غير Administrator.`,
          teach: R`## المعمل: إعدادات ومفاتيح للتجربة بس

الوحدة دي كلها بتلعب في الإعدادات والمفاتيح والتوكنات. مينفعش نلعب في بتوعك. احفظ ده جنب [[make.sh]]:

~~~bash env.sh
# . ./env.sh   (النقطة في الأول مهمة): إعدادات ومفاتيح للتجربة بس، وبتاعتك الحقيقية متتلمسش
lab=$(pwd)
mkdir -p "$lab/home/gnupg" && chmod 700 "$lab/home/gnupg"
export GIT_CONFIG_SYSTEM="$lab/home/system.conf"     # بدل إعدادات الجهاز
export GIT_CONFIG_GLOBAL="$lab/home/gitconfig"       # بدل ~/.gitconfig
export GNUPGHOME="$lab/home/gnupg"                   # بدل ~/.gnupg
export MSYS2_ENV_CONV_EXCL=GNUPGHOME                 # ويندوز بس: متحوّلش المسار ده لشكل C:/
export GIT_TERMINAL_PROMPT=0                         # متسألنيش عن باسورد
unset GIT_ASKPASS SSH_ASKPASS                        # VS Code بيحطهم في الترمنال بتاعه
touch "$GIT_CONFIG_SYSTEM" "$GIT_CONFIG_GLOBAL"
git config --show-scope --list | grep -E '^(system|global)' || echo "المعمل نضيف: $lab"
~~~

~~~bash
cd ~/lab/gitconf
. ./env.sh                  # النقطة والمسافة في الأول: شغّله في الترمنال ده نفسه
sh make.sh && cd shop
~~~

| المتغيّر | بيعمل إيه |
|---|---|
| [[GIT_CONFIG_GLOBAL]] | كل [[git config --global]] هيتكتب ويتقرا من الملف ده بدل [[~/.gitconfig]] |
| [[GIT_CONFIG_SYSTEM]] | نفس الفكرة لـ [[--system]]، فإعدادات Git for Windows مش هتأثر على التجارب |
| [[GIT_CONFIG_NOSYSTEM=1]] | أبسط: تجاهل ملف system خالص. كفاية لو مش محتاج تجرّب [[--system]] نفسه |
| [[GNUPGHOME]] | فولدر مفاتيح GPG للمعمل بس، ومفاتيحك الحقيقية بعيد |
| [[GIT_TERMINAL_PROMPT=0]] | لو git محتاج باسورد يقف بخطأ بدل ما يستناك تكتب |

**اتأكد قبل ما تكمّل.** الأمر ده لازم يوري ملفات المعمل بس:

~~~text git config --global --list --show-origin
file:C:/Users/ali/lab/gitconf/home/gitconfig	user.name=Ahmed
file:C:/Users/ali/lab/gitconf/home/gitconfig	user.email=ahmed@example.com
~~~

> **لو نسيت [[. ./env.sh]]** أو فتحت ترمنال جديد، [[git config --global user.name Ahmed]] هيغيّر اسمك الحقيقي في [[~/.gitconfig]]، وكل commit بعدها هيطلع باسم Ahmed. ده حصلي وأنا بكتب الدرس. اتصلّح بإني جبت القيم القديمة من آخر commit عملته ([[git log -1 --format='%an %ae']]). عشان كده سطر «اتأكد» فوق مش رفاهية.

---

## ١. المستويات: آخر واحد بيكسب

~~~text git config --show-scope --show-origin --get-all user.name
system	file:C:/Users/ali/lab/gitconf/home/system.conf	Lab PC
global	file:C:/Users/ali/lab/gitconf/home/gitconfig	Ahmed
local	file:.git/config	Ahmed (shop)
~~~

| الأمر | المستوى | الملف | لمين |
|---|---|---|---|
| [[git config --system]] | system | [[C:/Program Files/Git/etc/gitconfig]] أو [[/etc/gitconfig]] | كل اللي على الجهاز |
| [[git config --global]] | global | [[~/.gitconfig]]، وكمان [[~/.config/git/config]] لو موجود | إنت، في كل مشاريعك |
| [[git config --local]] | local | [[.git/config]] | الريبو ده |
| [[git config --worktree]] | worktree | [[.git/worktrees/NAME/config.worktree]] | فولدر worktree واحد |
| [[git -c key=value]] | command | مفيش ملف | الأمر ده بس |

git بيقراهم بالترتيب ده من فوق لتحت، وآخر قيمة هي الشغالة. [[git config --get]] بيرجّع الأخيرة، و [[--get-all]] بيرجّعهم كلهم.

~~~text git -c user.name=Once config --show-scope --show-origin --get-all user.name
system	file:C:/Users/ali/lab/gitconf/home/system.conf	Lab PC
global	file:C:/Users/ali/lab/gitconf/home/gitconfig	Ahmed
local	file:.git/config	Ahmed (shop)
command	command line:	Once
~~~

وفيه طريقة سادسة بتقابلها في الـ CI والـ Docker، متغيّرات بيئة من غير أي ملف:

~~~text إعداد من البيئة، ومعاه -c
system	Lab PC
global	Ahmed
local	Ahmed (shop)
command	FromEnv
command	Once
~~~

الاتنين مستواهم [[command]]، و [[-c]] بعد المتغيّر فبيكسب.

### [[git config --worktree]]: إعداد لفولدر واحد

عندك worktree تاني للريبو وعايزه بإيميل مختلف. لازم تفتح الميزة الأول، وإلا [[--worktree]] بتكتب في [[.git/config]] المشترك:

~~~bash
git config extensions.worktreeConfig true
git -C ../wt config --worktree user.email wt@example.com
~~~

~~~text git -C ../wt config --show-scope --show-origin --get-all user.email
global	file:C:/Users/ali/lab/gitconf/home/gitconfig	ahmed@example.com
worktree	file:C:/Users/ali/lab/gitconf/shop/.git/worktrees/wt/config.worktree	wt@example.com
~~~

---

## ٢. القراءة: [[git config --get]] وعيلتها

| الأمر | بيرجّع إيه |
|---|---|
| [[git config --get user.name]] | القيمة الشغالة. زي [[git config user.name]] بالظبط، بس أوضح في السكربتات |
| [[git config --get-all KEY]] | كل القيم من كل الملفات |
| [[git config --get-regexp '^user\.']] | كل المفاتيح اللي اسمها بيطابق، وجنبها القيمة |
| [[git config --get-urlmatch http URL]] | اللي ينطبق على عنوان معين. في درس الـ credentials |
| [[git config --list]] | كل حاجة. زوّد [[--show-origin]] و [[--show-scope]] |
| [[git config --list --name-only]] | الأسامي من غير القيم. ابعتها لحد من غير ما تسرّب حاجة |
| [[git config --type=bool --get KEY]] | [[yes]] و [[on]] و [[1]] كلهم بيرجعوا [[true]] |
| [[git config --type=int --get KEY]] | [[10k]] بترجع [[10240]] |
| [[git config --type=path --get KEY]] | [[~/x]] بترجع مسار كامل |
| [[git config --default none --get KEY]] | قيمة بديلة لو مش موجود |

**أرقام الخروج مهمة في السكربتات:**

| الرقم | معناه |
|---|---|
| ٠ | تمام، ولقى القيمة |
| ١ | المفتاح مش موجود. مبيطبعش أي رسالة |
| ٥ | بتشيل أو بتعدّل مفتاح مش موجود، أو ليه كذا قيمة |
| ١٢٨ | ملف الإعدادات نفسه فيه غلط |

---

## ٣. الكتابة والشيل: [[git config --unset]]

~~~text git config --global --unset core.abbrev، مرتين
rc=0
rc=5
~~~

المرة التانية [[rc=5]] عشان مفيش حاجة تتشال. في سكربت عليه [[set -e]] ده بيوقّفه، مع إن النتيجة اللي عايزها حصلت.

### مفتاح ليه كذا قيمة

[[remote.origin.fetch]] ينفع يتكرر. هنا ليه قيمتين:

~~~text git config --unset remote.origin.fetch
warning: remote.origin.fetch has multiple values
rc=5
~~~

~~~text git config remote.origin.fetch x
warning: remote.origin.fetch has multiple values
error: cannot overwrite multiple values with a single value
       Use a regexp, --add or --replace-all to change remote.origin.fetch.
rc=5
~~~

| عايز | الأمر |
|---|---|
| تزوّد قيمة جنب الموجودين | [[git config --add KEY VALUE]] |
| تشيل واحدة بعينها | [[git config --unset KEY PATTERN]]، زي [[git config --unset remote.origin.fetch notes]] |
| تشيلهم كلهم | [[git config --unset-all KEY]] |
| تبدّلهم كلهم بواحدة | [[git config --replace-all KEY VALUE]] |
| تشيل قسم كامل | [[git config --remove-section alias]] |

---

## ٤. الشكل الجديد: [[git config list]] و [[get]] و [[set]] و [[unset]] و [[edit]]

من Git 2.46 بقى فيه أوامر بأسامي بدل الفلاجات:

| الجديد | القديم (شغال في الاتنين) | لاحظ |
|---|---|---|
| [[git config list]] | [[git config --list]] | بيقبل [[--show-origin]] زي القديم |
| [[git config get KEY]] | [[git config --get KEY]] | القيمة الشغالة بس، واحدة |
| [[git config get --all --show-names --regexp '^user']] | [[git config --get-regexp '^user']] | من غير [[--show-names]] بيطبع القيم من غير الأسامي |
| [[git config set KEY VALUE]] | [[git config KEY VALUE]] | القديم بيبان زي القراءة، وده سبب التغيير |
| [[git config unset KEY]] | [[git config --unset KEY]] | لكل القيم: [[--all]] بدل [[--unset-all]] |
| [[git config edit]] | [[git config --edit]] أو [[-e]] | بيفتح الملف في [[core.editor]] |

الجديد أوضح، ورسايل git الحديثة بتنصحك بيه. بس جرّبه على Ubuntu 24.04 (Git 2.43):

~~~text git config get user.name   (Git 2.43، رقم الخروج 2)
error: key does not contain a section: get
~~~

~~~text git config unset --global core.abbrev   (Git 2.43)
error: key does not contain a section: unset
~~~

الرسالة محيّرة: مبتقولش «النسخة قديمة». git 2.43 فاهم إن [[get]] هو **اسم المفتاح**، والمفتاح لازم فيه نقطة.

### الحالة: نفس السكربت شغال على ويندوز وبيقع على السيرفر

**الأعراض.** سكربت فيه [[git config unset blame.ignoreRevsFile]]. على ويندوز تمام. على Ubuntu كل [[git blame]] بعده بيقع بـ [[could not open object name list]].

**التضييق.** الغلط اللي باين في الآخر مالوش علاقة بالسبب. شغّل السكربت على الجهازين، واحفظ الناتج، وقارنهم بـ [[diff]]. وابدأ من **أول** فرق مش من آخر غلط. أول فرق كان [[error: key does not contain a section: unset]].

**السبب.** [[unset]] اتسكت عنها، فالإعداد فضل موجود وبيشاور على ملف اتمسح.

**الحل.** الشكل القديم في أي سكربت هيشتغل على جهاز مش بتاعك. **البديل اللي رفضته:** تحديث git على السيرفر. ممكن، بس السكربت هيفضل يقع عند أي حد تاني.

**المنع.** [[git --version]] أول سطر في لوج الـ CI، و [[set -e]] في السكربت عشان يقف عند أول غلط.

---

## ٥. شكل الملف نفسه، و [[git config --file]]

[[--file]] بيشتغل على أي ملف بنفس الصيغة. [[.gitmodules]] مثلًا ملف config عادي:

~~~text git config --file team.conf app.port 3000
3000
[app]
	port = 3000
~~~

لو بتكتب الملف بإيدك:

~~~ini
[user]
	name = Ahmed ; ده تعليق
	email = "a;b@example.com"
[core]
	pager
[alias]
	l = log \
  --oneline -1
~~~

| الحتة | القاعدة |
|---|---|
| [[;]] و [[#]] | بيبدأوا تعليق، حتى في نص السطر. القيمة اللي فيها واحدة منهم لازم تتحط بين علامتين تنصيص |
| [[pager]] من غير [[=]] | معناها [[true]] |
| [[\]] في آخر السطر | كمّل على اللي بعده |
| [[\]] في نص القيمة | لازم تتكتب مرتين. مسار ويندوز [[C:\dir]] بيوقّع الملف كله |

~~~text git config --file y.conf a.b   (القيمة فيها c:\dir)
fatal: bad config line 2 in file y.conf
~~~

اكتب مسارات ويندوز بـ [[/]]، أو خلّي [[git config]] يكتبها هو وهيهرّب الـ [[\]] لوحده. ولو الملف البايظ هو [[.git/config]]، **كل** أوامر git بتقف، والرسالة فيها رقم السطر:

~~~text git status
fatal: bad config line 21 in file .git/config
~~~

### غلطة مبتقولش عليها حاجة

~~~text git config --global user.nme Typo ثم git config --get-regexp '^user'
user.name Lab PC
user.name Ahmed
user.email ahmed@example.com
user.nme Typo
user.name Ahmed
~~~

[[user.nme]] اتكتبت من غير أي اعتراض. git ميعرفش كل الأسامي، لأن أي أداة ممكن تخزّن حاجتها هنا. للأسامي المعروفة: [[git help -c]] بيطبعهم كلهم (١٠٢٤ سطر في 2.56).

---

## ٦. [[include.path]]: إعدادات الفريق في ملف جوه الريبو

الـ aliases والإعدادات بتاعة الفريق في ملف [[team.gitconfig]]، وكل واحد يشغّل سطر واحد مرة:

~~~text git config --local include.path ../../team.gitconfig
file:.git/../../team.gitconfig	status -sb
## main...origin/main [ahead 1]
?? team.conf
~~~

- **المسار من مكان الملف اللي فيه الـ include**، يعني من [[.git/]]. ملف في جذر الريبو مساره [[../team.gitconfig]]. (عندي فوق الملف بره الريبو، فـ [[../../]].)
- **الريبو مبيقدرش يعمل كده لوحده.** مفيش ملف جوه الريبو بيتقرا كإعدادات من نفسه. لو ينفع، أي clone كان هيقدر يحط [[core.pager = rm ...]] عندك. عشان كده قبل ما تضيف include لملف من ريبو، اقراه: اللي بيعدّله بعد كده بيعدّل إعداداتك.

فخّين:

~~~text git config --local --get alias.st
rc=1
~~~

[[--local]] بيقرا الملف ده **بس** من غير اللي جواه include. زوّد [[--includes]]. والتاني: لو الملف مش موجود، git مبيقولش حاجة خالص، والـ alias بيختفي وبس. اتأكد بـ [[git config --show-origin]].

وعشان الشرط (فولدر الشغل بإيميل الشغل)، [[includeIf]] ليها درسها.

---

## ٧. [[user.useConfigOnly]]: متخمّنش إيميلي

جهاز جديد من غير إيميل. git بيحاول يخمّن من اسم اليوزر واسم الجهاز:

~~~text git commit --allow-empty -m x   (Ubuntu، آخر سطر)
fatal: unable to auto-detect email address (got 'root@9cd55624d713.(none)')
~~~

هنا وقف لأن اسم الجهاز من غير نقطة. على سيرفر اسمه [[web1.example.com]] كان **هيعدّي** ويسجّل [[root@web1.example.com]]. امنعه:

~~~text git config --global user.useConfigOnly true ثم git commit   (آخر سطر)
fatal: no email was given and auto-detection is disabled
~~~

وبتنفع جدًا لو عندك إيميلين: سيب [[user.email]] **مش متظبط** في global، وحطه في كل ريبو أو بـ [[includeIf]]. لو نسيت، git يقف بدل ما يسجّل الشخصي في ريبو الشغل.

## الخلاصة

- «ليه git بيعمل كده؟» أول أمر: [[git config --show-scope --show-origin --get-all KEY]].
- في السكربتات الشكل القديم، لحد ما كل السيرفرات تعدّي 2.46.
- قيمة لمرة واحدة: [[git -c]]، مش تكتبها وتنسى تشيلها.`,
          deep: {
            why: R`git بيشتغل لمبرمج عنده عشر مشاريع، ولسيرفر عليه عشر مستخدمين، وللـ CI. ملف واحد مينفعش. التقسيم ده بيخلي الأدمن يحط الأساس، وإنت تحط ذوقك، والمشروع يحط استثناءاته، من غير ما حد يلمس ملف التاني.`,
            how: R`في أول كل أمر، git بيقرا الملفات بالترتيب ويعمل منهم قايمة واحدة في الذاكرة. [[include.path]] بيتحط محتواه **في مكان السطر**، فاللي بعده يقدر يغلبه. الإعدادات اللي ليها قيمة واحدة بتاخد آخر ظهور، واللي بتتكرر (زي [[fetch]] و [[credential.helper]]) بتاخد القايمة كلها. الكتابة بتعمل [[.git/config.lock]] وتبدّل الملف مرة واحدة، فلو الأمر اتقتل في النص الملف القديم سليم.`,
            when: R`[[--show-origin]] لما سلوك git يستغربك. [[-c]] للـ CI والتجارب. [[--file]] لما تعمل أداة محتاجة إعدادات. [[include.path]] لفريق عنده aliases مشتركة. و [[useConfigOnly]] على أي سيرفر أو جهاز بهويتين.`,
            mistakes: R`تنسى [[--global]] فالإعداد يتكتب للريبو ده بس. وتكتب [[git config get]] في سكربت رايح لـ Ubuntu 24.04. وتفتكر إن [[.gitconfig]] جوه الريبو بيتقرا لوحده. وتعدّل الملف بإيدك وتحط مسار فيه [[\]]. وتلزق ناتج [[git config --list]] في issue وفيه عنوان جواه توكن.`,
          },
          ref: [
            { t: "git docs: git-config", url: "https://git-scm.com/docs/git-config" },
            { t: "Pro Git: Git Configuration", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Configuration" },
          ],
          pre: ["git/git config", { to: "git/includeIf", why: R`نفس الـ include بس بشرط` }, { to: "git/HEAD~2 و @{u} و commit:file", why: R`فيه [[make.sh]] اللي بيعمل ريبو المعمل` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) مين كل القيم المكتوبة لـ [[core.editor]]، وكل واحدة في أنهي ملف؟ (٢) شيل [[pull.rebase]] من إعداداتك العامة، بشكل شغال على 2.43. (٣) commit واحد باسم «Release Bot» من غير ما تغيّر أي ملف. (٤) كل الـ aliases عندك. (٥) أسامي كل إعداداتك من غير قيمها.`, done: R`خمس أوامر، ومفيش فيهم ولا واحد من الشكل الجديد.`, sol: R`~~~bash
git config --show-scope --show-origin --get-all core.editor
git config --global --unset pull.rebase
git -c user.name="Release Bot" commit -m "chore: release"
git config --get-regexp '^alias\.'
git config --list --name-only
~~~

في الرابع النقطة لازم [[\.]]: من غيرها هي «أي حرف»، وممكن تطابق قسم تاني اسمه بيبدأ بـ [[alias]].` },
            { lvl: 'تطبيق', t: R`توقّع الأول: [[user.name]] مكتوب [[Lab PC]] في system، و [[Ahmed]] في global، و [[Ahmed (shop)]] في local. إيه اللي هيطلع من: (أ) [[git config user.name]] (ب) [[git config --global user.name]] (ج) [[git -c user.name=Once config user.name]] (د) المتغيّرات [[GIT_CONFIG_COUNT=1]] بقيمة [[FromEnv]] (هـ) الاتنين الأخيرين مع بعض؟`, done: R`خمس إجابات قبل التشغيل، وعارف ليه (ب) مختلفة.`, sol: R`| | الناتج | ليه |
|---|---|---|
| أ | [[Ahmed (shop)]] | local آخر ملف بيتقري |
| ب | [[Ahmed]] | الفلاج هنا بيقول «اقرا الملف ده بس»، مش «ابدأ منه» |
| ج | [[Once]] | [[-c]] بيغلب كل الملفات |
| د | [[FromEnv]] | المتغيّر كمان بيغلب كل الملفات |
| هـ | [[Once]] | الاتنين مستواهم command، و [[-c]] بعد المتغيّر |

~~~text الحالة (هـ) بـ --show-scope --get-all
system	Lab PC
global	Ahmed
local	Ahmed (shop)
command	FromEnv
command	Once
~~~

(ب) سبب لخبطة كتير: حد يقول «أنا متأكد إن إيميلي صح، أهو [[git config --global user.email]]»، والـ local بيقول حاجة تانية.` },
            { lvl: 'تطبيق', t: R`صلّح: سكربت إعداد بيقول [[git config unset lab.x]] وبعدها [[git config set lab.y 1]]. شغال عندك، وعلى Ubuntu 24.04 بيطلع [[key does not contain a section: unset]]. اكتب [[gconf.sh get|set|unset]] بيدّي نفس الناتج ونفس رقم الخروج على الاتنين، و [[unset]] لحاجة مش موجودة ينجح.`, done: R`بيشتغل على النسختين، و [[unset]] مرتين ورا بعض بيرجّع ٠ في الاتنين.`, sol: R`~~~sh gconf.sh
#!/bin/sh
# gconf.sh get|set|unset <key> [value]: نفس النتيجة على أي نسخة git، وبنفس أرقام الخروج
case $1 in
  get)   git config --get "$2" ;;
  set)   git config "$2" "$3" ;;
  unset) git config --unset "$2"; rc=$?; [ "$rc" -eq 5 ] && rc=0; exit "$rc" ;;     # مش موجود أصلًا؟ ده المطلوب
  *)     echo "usage: sh gconf.sh get|set|unset <key> [value]" >&2; exit 2 ;;
esac
~~~

~~~text set ثم get ثم unset ثم unset ثم get، وبعد كل واحد من آخر تلاتة رقم الخروج
a b
0
0
1
~~~

الناتج طلع واحد على 2.56 و 2.43.

- **[[rc -eq 5]] بس بيتحوّل لصفر:** لو [[|| true]] كانت هتبلع أي غلط، زي ملف إعدادات بايظ (١٢٨).
- **البديل المرفوض:** تفحص [[git --version]] وتختار الشكل. ضعف الكود من غير فايدة، والقديم لسه مدعوم.` },
            { lvl: 'تطبيق', t: R`جهّز [[team.gitconfig]] في جذر [[shop]] فيه alias اسمه [[st]]، واعمله commit، وخلّي ريبوهك يقراه. بعدين اعمل clone جديد في [[../fresh]]: الـ alias شغال هناك؟ ليه؟ واكتب السطر اللي تحطه في README لزمايلك.`, done: R`[[git st]] شغال في [[shop]]، وفي [[fresh]] بيقول [[is not a git command]]، وعندك سبب مش مجرد ملاحظة.`, sol: R`~~~bash
git config --file team.gitconfig alias.st "status -sb"
git add team.gitconfig && git commit -m "chore: team git config"
git config --local include.path ../team.gitconfig
git st
git clone -q . ../fresh && git -C ../fresh st
~~~

~~~text git -C ../fresh st
git: 'st' is not a git command. See 'git --help'.
~~~

الملف وصل، بس سطر [[include.path]] في [[.git/config]] بتاعك، و [[.git/config]] **عمره ما بيتنقل** في clone ولا push. ده حماية: إعداد زي [[core.pager]] أو [[alias]] بـ [[!]] بيشغّل أوامر.

السطر للـ README: [[git config --local include.path ../team.gitconfig]]. وقول لهم يقروا الملف الأول.` },
            { lvl: 'تحدي', t: R`سكربت [[config-who.sh]]: كل إعداد متكتوب في **أكتر من مستوى**، وترتيب المستويات، والقيمة الشغالة. ده اللي بتشغّله لما git يتصرف غريب ومش عارف تبدأ منين.`, done: R`مع [[core.editor]] في system و global، و [[user.name]] في global و local، بيطلّع الاتنين بالترتيب الصح، وميطلّعش اللي متكتوب مرة واحدة.`, sol: R`~~~bash config-who.sh
#!/usr/bin/env bash
# config-who.sh: كل إعداد متكتوب في أكتر من مكان، ومين فيهم الشغال
git config --list --show-scope --name-only | awk -F'\t' '
  { n[$2]++; where[$2] = where[$2] (where[$2] ? " ثم " : "") $1 }
  END { for (k in n) if (n[k] > 1) print k "\t" where[k] }' | sort |
while IFS=$'\t' read -r key where; do
  printf '%s\n   متكتوب في: %s\n   الشغال: %s\n' "$key" "$where" "$(git config --get "$key")"
done
~~~

~~~text bash config-who.sh
core.editor
   متكتوب في: system ثم global
   الشغال: code --wait
init.defaultbranch
   متكتوب في: system ثم global
   الشغال: main
user.name
   متكتوب في: global ثم local
   الشغال: Ahmed (shop)
~~~

- **[[--name-only]] مع [[--show-scope]]:** عمودين بينهم tab، ومن غير القيم. القيمة ممكن يكون فيها أي حاجة، حتى سطر جديد.
- **[[awk]] بيجمّع والقيمة بنسألها من git بعدين:** بدل ما نقلّد قاعدة «الأخير بيكسب»، نسأل صاحبها.
- **الأسامي بقت حروف صغيرة** ([[init.defaultbranch]]): git بيوحّد القسم واسم المفتاح. الجزء اللي في النص بس (زي اسم الفرع في [[branch.Main.remote]]) هو اللي بيفرق فيه الكابيتال.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1; : > g.conf
git init -q r && cd r
git config --global user.name G; git config user.name L
git config --show-scope --get-all user.name | tr '\t\n' ': '; echo
git -c user.name=C config user.name
git config --global --unset lab.none; echo "unset=$?"
git config --get lab.none; echo "get=$?"
git config --file ../team.conf alias.st "status -sb"; git config include.path ../../team.conf; git config alias.st
git config --local --get alias.st; echo "local=$?"
git config --local --includes --get alias.st
printf '[a]\n\tb = 10k\n\tc = on\n' > x.conf; git config --file x.conf --type=int a.b; git config --file x.conf --type=bool a.c
git config --file x.conf lab 2>&1 | head -n 1
git config user.useConfigOnly true; git commit -q --allow-empty -m x 2>&1 | tail -n 1`, expect: [R`global:G local:L`, R`C`, R`unset=5`, R`get=1`, R`status -sb`, R`local=1`, R`10240`, R`true`, R`key does not contain a section: lab`, R`auto-detection is disabled`] },
          ],
        },

        {
          cmd: "color.ui و core.pager و core.whitespace و help.autoCorrect",
          title: "إعدادات بتريّحك كل يوم، وأنهي فيهم بيكسر السكربتات",
          learn: R`تظبط ألوان git والـ pager والـ diff على ذوقك، وتخلي git يمسك المسافات الزيادة بقواعد مختلفة لكل نوع ملف، وتعرف أنهي إعداد فيهم بيبوّظ سكربت شغال.`,
          out: R`[[git diff --check]] بيمسك tab في ملف Python ومبيعترضش على نفس الـ tab في Makefile، وملف إعدادات واحد بتنقله لأي جهاز.`,
          desc: R`الإعدادات هنا مبتغيّرش الريبو، بتغيّر اللي بتشوفه وإزاي: الألوان، وفين الكلام الطويل بيتعرض، والـ diff بيتحسب إزاي، و git بيعمل إيه لما تكتب أمر غلط.

الفخ إن بعضها بيغيّر **الناتج نفسه**. [[color.ui always]] بيحط أكواد ألوان جوه الـ patch فميتطبّقش، و [[core.quotePath]] بيخلي اسم ملف عربي يطلع أرقام في سكربتك. الدرس بيقول إيه يتظبط global، وإيه يتقال في الأمر نفسه.`,
          example: R`git config --global core.pager "less -FRX"
git config --global pager.branch false
git config --global diff.algorithm histogram
git config --global help.autoCorrect prompt
git config --global core.quotePath false
git diff --check
git --no-pager log --oneline -5`,
          lines: [
            R`الناتج الطويل يتعرض في [[less]]: يخرج لوحده لو صفحة واحدة، ويسيب الألوان، وميمسحش الشاشة.`,
            R`أمر [[git branch]] يطبع على طول من غير [[less]].`,
            R`طريقة حساب الـ diff. histogram غالبًا بتقسم الدوال أنضف.`,
            R`لو كتبت أمر غلط، اسألني «قصدك كذا؟» ونفّذ لو وافقت.`,
            R`اطبع أسامي الملفات العربي زي ما هي مش أرقام.`,
            R`اطبع السطور اللي فيها مسافات غلط، وارجع بـ ٢ لو فيه.`,
            R`من غير [[less]] للأمر ده بس.`,
          ],
          try: R`في [[shop]]: زوّد مسافة في آخر سطر في [[README.md]] وشغّل [[git diff --check]]. بعدها شغّل [[git -c color.ui=always diff > p.patch]] وجرّب [[git apply --check -R p.patch]]. ليه رفض؟`,
          sol: R`~~~bash
echo "note " >> README.md
git diff --check                          # README.md:3: trailing whitespace.
git -c color.ui=always diff > p.patch
git apply --check -R p.patch              # error: No valid patches in input
git diff > p.patch
git apply --check -R p.patch && echo ok   # ok
git restore README.md && rm p.patch
~~~

الـ patch الأول جواه أكواد الألوان ([[ESC[1m]])، فسطر [[diff --git]] مش هو أول حاجة في السطر، و [[git apply]] مش لاقي patch.`,
          teach: R`## ١. الألوان: [[color.ui]]

القيمة العادية [[auto]]: لوّن لو الناتج رايح لشاشة، ومتلوّنش لو رايح لملف أو pipe. عشان كده [[git diff | cat]] من غير ألوان.

| القيمة | المعنى |
|---|---|
| [[auto]] أو [[true]] | لوّن على الشاشة بس. سيبها كده |
| [[always]] | لوّن دايمًا، حتى جوه الملفات والـ pipes |
| [[false]] أو [[never]] | من غير ألوان خالص |

اللون نفسه أكواد جوه النص. [[cat -v]] بيوريها:

~~~text git -c color.ui=always status -s | cat -v
 ^[[31mM^[[m README.md
^[[31m??^[[m new.txt
~~~

### ليه [[always]] في الـ config بتكسر السكربتات

سكربت بيعدّ سطر الفرع الحالي:

~~~text git branch | grep -c '^\* main'
1
~~~

~~~text نفس الأمر مع color.ui=always
0
~~~

السطر بقى [[* ESC[32mmain]]، فمبقاش يطابق. والـ patch بيبوظ بنفس السبب:

~~~text git -c color.ui=always diff > p.patch; git apply --check -R p.patch
error: No valid patches in input (allow with "--allow-empty")
~~~

عايز ألوان في pipe مرة؟ [[--color=always]] في الأمر نفسه: [[git diff --color=always | less -R]].

### تلوّن كل نوع لوحده

| الإعداد | بيتحكم في |
|---|---|
| [[color.status]] | تلوين [[git status]] لوحده: [[auto]] أو [[always]] أو [[false]]. بيغلب [[color.ui]] |
| [[color.diff]] | تلوين [[git diff]] و [[log -p]] و [[show]] لوحدهم |
| [[color.branch]] | تلوين [[git branch]] لوحده |
| [[color.interactive]] | تلوين أسئلة [[git add -p]] و [[git clean -i]] |
| [[color.status.untracked]] | لون الملفات الجديدة. ومعاها [[added]] و [[changed]] و [[branch]] |
| [[color.diff.old]] | لون السطر المشال. ومعاها [[new]] و [[meta]] و [[frag]] و [[whitespace]] |

[[color.diff.old]] وأخواتها اسمهم في الوثائق [[color.diff.<slot>]]: الـ slot هو الحتة اللي بتلوّنها. القيمة لون ومعاه صفات:

~~~text git -c color.ui=always -c color.status.untracked='bold yellow' status -s | cat -v
 ^[[31mM^[[m README.md
^[[1;33m??^[[m new.txt
~~~

الألوان: [[black red green yellow blue magenta cyan white]]، ورقم من ٠ لـ ٢٥٥، أو [[#ff8800]]. والصفات: [[bold dim ul reverse italic strike]]. ولو مش بتفرّق بين الأحمر والأخضر: [[git config --global color.diff.old "blue"]] و [[color.diff.new "yellow"]].

لون غلط بيقف برسالة، واسم slot غلط بيعدّي في سكوت:

~~~text git -c color.diff.old=redd diff
error: invalid color value: redd
fatal: unable to parse 'color.diff.old' from command-line config
~~~

---

## ٢. الـ pager: [[core.pager]]

الناتج الطويل git بيبعته لبرنامج عرض. بيختار بالترتيب ده، وأول واحد موجود بيكسب: [[GIT_PAGER]]، وبعده [[core.pager]]، وبعده [[PAGER]]، وبعده [[less]]. اسأله:

~~~text (PAGER=more) git -c core.pager='less -S' var GIT_PAGER
less -S
~~~

لو متغيّر [[LESS]] مش متظبط، git بيشغّل less بـ [[FRX]]:

| الحرف | معناه |
|---|---|
| [[F]] | اخرج لوحدك لو الكلام كله في شاشة واحدة |
| [[R]] | سيب أكواد الألوان تتلوّن بدل ما تطبعها |
| [[X]] | متمسحش الشاشة لما تخرج |
| [[S]] (زوّدها إنت) | السطر الطويل ميتكسرش، وتتحرك يمين وشمال بالأسهم |

| عايز | اعمل |
|---|---|
| أمر واحد من غير pager | [[git --no-pager log -5]] |
| نوع أوامر دايمًا من غيره | [[git config --global pager.branch false]] |
| pager مختلف لأمر | [[git config --global pager.diff "less -S"]] |
| سكربت أو CI | مش محتاج حاجة: لو مفيش شاشة، git مبيستخدمش pager |

جرّبتها على Ubuntu بـ pager بيزوّد [[PG:]] قبل كل سطر عشان يبان:

~~~text git -c core.pager="sed s/^/PG:/" log --oneline -2   (في ترمنال)
PG:1803a03 (HEAD -> main) fix: round total to 2 decimals
PG:e233c3b (origin/main) docs: explain coupons
~~~

ومع [[-c pager.log=false]] الـ [[PG:]] اختفت.

---

## ٣. [[help.autoCorrect]]: لما تكتب الأمر غلط

| القيمة | بيعمل إيه في Git 2.56 |
|---|---|
| [[0]] أو [[show]] | يطبع أقرب أمر، ومينفّذش. ده العادي |
| [[prompt]] | يسألك، وينفّذ لو وافقت. أنسب واحدة |
| [[15]] | يستنى ثانية ونص (الرقم بعُشر الثانية) وينفّذ لوحده |
| [[1]] أو [[immediate]] | ينفّذ فورًا |
| [[never]] | مطبعش حتى الاقتراح |

~~~text git -c help.autoCorrect=15 stats -s
WARNING: You called a Git command named 'stats', which does not exist.
Continuing in 1.5 seconds, assuming that you meant 'status'.
 M README.md
?? new.txt
~~~

الرقم خطر: git بيخمّن وينفّذ، والتخمين ممكن يكون أمر بيمسح. و [[show]] كلمة جديدة: على Git 2.43 بتوقّع الأمر:

~~~text git -c help.autoCorrect=show stats -s   (Git 2.43)
fatal: bad numeric config value 'show' for 'help.autocorrect': invalid unit
~~~

لو بتنقل إعداداتك بين أجهزة، [[prompt]] و [[never]] والأرقام شغالين على الاتنين.

---

## ٤. [[clean.requireForce]]: حزام أمان سيبه مربوط

~~~text git clean
fatal: clean.requireForce is true and -f not given: refusing to clean
~~~

[[git clean]] بيمسح الملفات الجديدة اللي git مش متتبّعها، ومفيش رجوع منها. الإعداد ده بيجبرك تكتب [[-f]]. لما قفلته، [[git clean]] لوحدها مسحت على طول:

~~~text git -c clean.requireForce=false clean
Removing new.txt
~~~

متقفلهوش. الترتيب السليم: [[git clean -n]] تشوف هيمسح إيه، وبعدين [[git clean -f]].

---

## ٥. [[diff.algorithm]]: نفس التعديل، diff أوضح

ملف فيه دالة اتشالت، ودالة اتكتبت مكانها فوق. الـ diff العادي ([[myers]]) خلطهم:

~~~diff git -c diff.algorithm=myers diff m.js
@@ -1,16 +1,17 @@
-// نسخة ١
-export function show(items) {
-  for (const i of items) {
-    console.log(i.name)
+// نسخة ٢
+export function tax(n) {
+  if (n > 1) {
+    return n * tax(n - 1)
   }
+  return 1
 }
 
-export function price(n) {
-  if (n > 2) {
-    return price(n - 1) + price(n - 2)
+export function show(items) {
+  for (const i of items) {
+    console.log(i.name)
+    console.log(i.price)
   }
-  return 1
 }
 
 show([])
-price(10)
+tax(5)
~~~

و [[patience]] شاف إن [[show]] زي ما هي:

~~~diff git -c diff.algorithm=patience diff m.js
@@ -1,16 +1,17 @@
-// نسخة ١
+// نسخة ٢
+export function tax(n) {
+  if (n > 1) {
+    return n * tax(n - 1)
+  }
+  return 1
+}
+
 export function show(items) {
   for (const i of items) {
     console.log(i.name)
+    console.log(i.price)
   }
 }
 
-export function price(n) {
-  if (n > 2) {
-    return price(n - 1) + price(n - 2)
-  }
-  return 1
-}
-
 show([])
-price(10)
+tax(5)
~~~

| القيمة | فكرتها |
|---|---|
| [[myers]] (العادي) | أقل عدد سطور متغيّرة، وبسرعة |
| [[minimal]] | زيها بس بيدوّر أكتر على الأقل |
| [[patience]] | بيثبّت السطور اللي ظهرت مرة واحدة في النسختين ويبني حواليها |
| [[histogram]] | تطوير لـ patience، بيثبّت السطور النادرة. وهو اللي merge بيستخدمه جواه |

مفيش واحد بيكسب دايمًا. في نفس الملف ده histogram طلّع سطور أكتر:

~~~text git diff --numstat بكل واحد (زيادة، نقص)
myers: 10	9	m.js
minimal: 10	9	m.js
patience: 10	9	m.js
histogram: 12	11	m.js
~~~

لو diff طلع ملخبط، جرّب التاني قبل ما تتعب عينك: [[git diff --patience]].

---

## ٦. [[core.whitespace]]: إيه اللي يتعد مسافة غلط؟

ملف فيه كل الأنواع:

~~~text git diff --check   (رقم الخروج 2)
ws.txt:2: trailing whitespace.
+trail 
ws.txt:3: space before tab in indent.
+ 	tab after space
ws.txt:6: trailing whitespace.
+cr
ws.txt:7: new blank line at EOF.
~~~

| الاسم | بيمسك | شغال لوحده؟ |
|---|---|---|
| [[blank-at-eol]] | مسافة في آخر السطر | آه |
| [[blank-at-eof]] | سطور فاضية في آخر الملف | آه |
| [[trailing-space]] | الاتنين اللي فوق مع بعض | آه |
| [[space-before-tab]] | مسافة قبل tab في أول السطر | آه |
| [[tab-in-indent]] | أي tab في أول السطر. لـ Python و YAML | لأ |
| [[indent-with-non-tab]] | ٨ مسافات أو أكتر بدل tab. لـ Makefile و Go | لأ |
| [[cr-at-eol]] | اعتبر [[\r]] في آخر السطر جزء من نهايته، مش مسافة زيادة | لأ |
| [[tabwidth=4]] | الـ tab بكام مسافة في حساب اللي فوق | ٨ |

علامة ناقص بتقفل: [[core.whitespace=-blank-at-eof]]. واتنين مينفعوش مع بعض:

~~~text git -c core.whitespace=tab-in-indent,indent-with-non-tab diff --check
fatal: cannot enforce both tab-in-indent and indent-with-non-tab
~~~

### كل نوع ملف بقاعدته

الإعداد العام مش مناسب: Python مش عايز tab، و Makefile **لازم** tab، و Markdown فيه مسافتين في آخر السطر معناهم سطر جديد. فالقواعد في [[.gitattributes]]، وبتيجي مع الريبو لكل الناس:

~~~text .gitattributes
*.py whitespace=trailing-space,tab-in-indent
Makefile whitespace=trailing-space,-space-before-tab
*.md whitespace=-trailing-space
~~~

~~~text git diff --cached --check   (تلات ملفات جديدة، وواحد بس فيه مشكلة)
a.py:2: trailing whitespace, tab in indent.
+	return 1 
~~~

ولما تطبّق patch جاي من حد، [[apply.whitespace=fix]] بينضّف وهو بيطبّق، و [[error]] بيرفض:

~~~text git -c apply.whitespace=error apply ws.patch   (آخر سطر)
error: 3 lines add whitespace errors.
~~~

---

## ٧. [[core.quotePath]]: الأسامي العربي

~~~text git status -s
?? "my file.md"
?? "\330\252\331\202\330\261\331\212\330\261.md"
~~~

~~~text git -c core.quotePath=false status -s
?? "my file.md"
?? تقرير.md
~~~

الاسم اللي فيه مسافة لسه بين علامتين في [[status -s]]، لأن المسافة لوحدها بتلخبط اللي بيقرا. وده بيكسر أي سكربت بيمشي على الأسامي:

~~~text git ls-files -o | while read f
ok my file.md
مش موجود "330252331202330261331212330261.md"
~~~

[[core.quotePath false]] في إعداداتك مش حل للسكربت، لأنه هيشتغل عند غيرك. في السكربتات: [[-z]]، وبعدها حرف صفر بين كل اسم والتاني ومفيش أي تنصيص.

---

## ٨. [[format.signOff]]: سطر «أنا موافق»، مش توقيع

مشاريع زي Linux بتطلب سطر [[Signed-off-by]] في كل commit. معناه إنك بتقر إن ليك حق تبعت الكود ده. ده **كلام مكتوب**، أي حد يقدر يكتبه بأي اسم، ومالوش علاقة بالتوقيع المشفّر اللي في درس GPG.

~~~text git -c format.signOff=true format-patch -1 --stdout
Subject: [PATCH] feat: tax, price in show

Signed-off-by: Ahmed <ahmed@example.com>
---
~~~

الإعداد بيأثر على [[git format-patch]] **بس**. [[git commit]] محتاج [[-s]] كل مرة، أو hook.

---

## ٩. تسأل git عن نفسه: [[giteveryday]] و [[gitfaq]]

| الصفحة | فيها إيه |
|---|---|
| [[git help everyday]] | حوالي ٢٠ أمر مقسومين حسب شغلك: لوحدك، في فريق، بتراجع لغيرك، أدمن سيرفر |
| [[git help faq]] | أسئلة حقيقية بإجابات أصحاب git: «ليه الـ ignore مش شغال؟»، «أحفظ التوكن فين؟»، «أنهي استراتيجية merge؟» |
| [[git help -g]] | قايمة الأدلة كلها، زي [[credentials]] و [[attributes]] و [[revisions]] |
| [[git help -c]] | كل أسامي الإعدادات |

لو حاجة في الوحدة دي وقفت معاك، [[git help faq]] أول مكان: أقصر من الوثائق وبيجاوب على السؤال على طول. (على ويندوز بيفتح المتصفح من نسخة متسطبة عندك، فمش محتاج نت.)

## الخلاصة

- شكل ليك إنت (ألوان، pager، [[diff.algorithm]]): global براحتك، بس [[color.ui]] سيبها [[auto]].
- قاعدة للفريق (المسافات): [[.gitattributes]].
- سكربت: متعتمدش على إعدادات حد. قول اللي محتاجه في الأمر: [[-z]]، [[--no-color]]، [[-c core.quotePath=false]].`,
          deep: {
            why: R`بتقرا ناتج git مئات المرات في اليوم. diff بيوضّح الدالة اللي اتغيّرت، وقاعدة بتمسك المسافات قبل المراجعة، بيوفّروا كلام كتير في الـ PR. وفي نفس الوقت الإعدادات دي هي اللي بتخلي سكربت شغال عندك وبايظ عند زميلك.`,
            how: R`قبل ما يطبع، git بيسأل: الناتج رايح لشاشة؟ لو آه، بيشغّل الـ pager ويوصّل ناتجه بيه، ويفتح الألوان لو [[auto]]. و [[core.whitespace]] مش بيغيّر أي ملف: هو بس اللي بيقرر إيه اللي يتلوّن في الـ diff، وإيه اللي [[--check]] و [[apply]] يعترضوا عليه. الـ attribute اسمه [[whitespace]] بيغلب الإعداد لكل ملف ينطبق عليه.`,
            when: R`ظبّطها مرة على جهازك في ملف لوحده، وانقل الملف. [[diff --check]] في الـ pre-commit وفي الـ CI. وغيّر الـ algorithm في الأمر لما diff معين يطلع ملخبط، مش شرط global.`,
            mistakes: R`[[color.ui always]] عشان «الألوان مش بتظهر في less»: الحل [[less -R]]. و [[help.autoCorrect 1]] عشان السرعة. و [[-s]] في commit وتفتكر إنك وقّعته. و [[while read]] على ناتج [[git ls-files]] من غير [[-z]]. وتقفل [[clean.requireForce]].`,
          },
          ref: [
            { t: "git docs: git-config (color و core و diff و help)", url: "https://git-scm.com/docs/git-config" },
            { t: "Pro Git: Git Configuration", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Configuration" },
            { t: "git docs: giteveryday", url: "https://git-scm.com/docs/giteveryday" },
            { t: "git docs: gitfaq", url: "https://git-scm.com/docs/gitfaq" },
          ],
          pre: ["git/git config --show-scope و --file و include.path", { to: "git/git بيقترح عليك الأمر", why: R`أول مرة شفنا الاقتراح` }],
          practice: [
            { lvl: 'سريع', t: R`لكل واحدة، global ولا [[.gitattributes]] ولا في الأمر نفسه؟ (١) لون السطر المشال أزرق. (٢) ممنوع tab في ملفات YAML لكل الفريق. (٣) سكربت محتاج الأسامي العربي سليمة. (٤) [[git branch]] من غير less. (٥) diff واحد طالع ملخبط.`, done: R`خمس إجابات، ومع كل واحدة السطر نفسه.`, sol: R`| | فين | السطر |
|---|---|---|
| ١ | global | [[git config --global color.diff.old blue]] |
| ٢ | [[.gitattributes]] | [[*.yml whitespace=trailing-space,tab-in-indent]] |
| ٣ | في الأمر | [[git ls-files -z]] |
| ٤ | global | [[git config --global pager.branch false]] |
| ٥ | في الأمر | [[git diff --patience]] أو [[--histogram]] |

القاعدة: ذوقك global، واتفاق الفريق في الريبو، واحتياج السكربت في السكربت.` },
            { lvl: 'تطبيق', t: R`شخّص: سكربت النشر فيه [[if git branch | grep -q '^\* main$']]. شغال بقاله سنة، والنهارده بيقول «مش على main» وإنت على main. محدش لمس السكربت. لاقي السبب بأمر واحد، وصلّح **السكربت** مش الجهاز.`, done: R`شفت الحروف المخفية بعينك، والسكربت بقى شغال مهما كانت الإعدادات.`, sol: R`~~~text git branch | cat -v
  feature/gift^[[m
* ^[[32mmain^[[m
~~~

الحتت اللي فيها [[32m]] دي أكواد لون (٣٢ = أخضر). حد حط [[color.ui always]] (أو [[color.branch always]]) على السيرفر. مين وفين:

~~~bash
git config --show-origin --get-regexp '^color\.'
~~~

التصليح: متقراش ناتج معمول للعين. اسأل السؤال نفسه:

~~~bash
if [ "$(git symbolic-ref --short -q HEAD)" = main ]; then
~~~

**ليه مش [[git branch --no-color]]؟** هتشتغل، بس لسه بتقرا شكل ممكن يتغيّر (زي النجمة). [[symbolic-ref]] بيطبع اسم الفرع وبس، وفاضي لو detached.` },
            { lvl: 'تطبيق', t: R`اكتب قواعد مسافات لريبو فيه Python و Makefile و Markdown و CSV جاي من ويندوز (نهاياته CRLF ومش هتتغيّر). جرّب كل واحد بملف فيه المشكلة، وواحد سليم. واعرض القاعدة اللي ماشية على كل ملف بأمر.`, done: R`[[a.py]] بس هو اللي اتمسك، و [[git check-attr]] بيوري قاعدة لكل نوع.`, sol: R`~~~text .gitattributes
*.py whitespace=trailing-space,tab-in-indent
Makefile whitespace=trailing-space,-space-before-tab
*.md whitespace=-trailing-space
*.csv -text whitespace=cr-at-eol
~~~

~~~text git check-attr whitespace a.py Makefile b.md
a.py: whitespace: trailing-space,tab-in-indent
Makefile: whitespace: trailing-space,-space-before-tab
b.md: whitespace: -trailing-space
~~~

~~~text git diff --cached --check
a.py:2: trailing whitespace, tab in indent.
+	return 1 
~~~

- الـ tab في [[Makefile]] معداش عليه اعتراض، والمسافتين في [[b.md]] كمان.
- [[cr-at-eol]] للـ CSV: من غيرها كل سطر هيطلع [[trailing whitespace]] عشان الـ [[\r]].
- **تقفل كل حاجة لنوع:** [[*.patch -whitespace]]. ملفات الـ patch المسافة فيها جزء من المعنى.` },
            { lvl: 'تطبيق', t: R`قارن وقيس: خُد آخر commit كبير في أي مشروع عندك (قراءة بس)، واحسب سطور الـ diff بالأربع خوارزميات. مين أقل؟ وافتح الأقل والأكتر وقول أنهي أوضح. هل «الأقل» هو «الأوضح» دايمًا؟`, done: R`أربع أرقام، ومثال واحد على الأقل الرقم الأقل فيه مش هو الأوضح.`, sol: R`~~~bash
for a in myers minimal patience histogram; do
  echo "$a: $(git diff --diff-algorithm=$a --shortstat HEAD~1)"
done
git diff --diff-algorithm=patience HEAD~1
~~~

على [[m.js]] بتاع الدرس:

~~~text
myers: 10	9	m.js
minimal: 10	9	m.js
patience: 10	9	m.js
histogram: 12	11	m.js
~~~

[[myers]] و [[patience]] نفس العدد بالظبط (١٠ و ٩)، وواحد فيهم بيقول «دالة show اتحوّلت لدالة tax» والتاني بيقول «tax اتضافت، و price اتشالت، و show زاد فيها سطر». التاني هو اللي حصل.

العدد بيقيس شغل git مش وضوح القصة. اختار بعينك.` },
            { lvl: 'تحدي', t: R`سكربت [[comfort.sh]]: كل إعدادات الراحة في ملف لوحدها، و [[~/.gitconfig]] بيشاور عليه بسطر [[include.path]] واحد. يتشغّل عشر مرات من غير ما يتكرر السطر، و [[--remove]] يرجّع كل حاجة زي ما كانت.`, done: R`بعد مرتين تشغيل، [[git config --global --get-all include.path | wc -l]] بيطبع ١. وبعد [[--remove]] مفيش أي أثر.`, sol: R`~~~bash comfort.sh
#!/usr/bin/env bash
# comfort.sh [--remove]: إعدادات الراحة في ملف لوحدها، و ~/.gitconfig بيشاور عليه بسطر واحد
file="$__{COMFORT_FILE:-$HOME/.gitconfig-comfort}"
unlink_it() { git config --global --unset-all include.path "$(printf '%s' "$file" | sed 's/[].[^$*+?(){}|\\]/\\&/g')\$" || true; }
unlink_it                                                              # مرة واحدة حتى لو شغّلته عشرة
[ "$__{1:-}" = --remove ] && { rm -f "$file"; echo "اتشال"; exit 0; }
set -e
: > "$file"
while read -r key value; do [ -n "$key" ] && git config --file "$file" "$key" "$value"; done <<'CONF'
help.autoCorrect prompt
diff.algorithm histogram
diff.colorMoved zebra
core.quotePath false
commit.verbose true
pager.branch false
CONF
git config --global --add include.path "$file"
git config --file "$file" --list
~~~

~~~text bash comfort.sh
help.autocorrect=prompt
diff.algorithm=histogram
diff.colormoved=zebra
core.quotepath=false
commit.verbose=true
pager.branch=false
~~~

~~~text مرتين، وبعدين عدد سطور الـ include، ومصدر diff.algorithm
1
file:C:/Users/ali/lab/gitconf/home/comfort	histogram
~~~

~~~text bash comfort.sh --remove، وبعدها git config --global --list
اتشال
user.name=Ahmed
user.email=ahmed@example.com
~~~

- **ملف لوحده:** تنقله لجهاز تاني كملف، وتشيله من غير ما تلمس اسمك وإيميلك.
- **[[unlink_it]] في الأول دايمًا:** اشيل وبعدين ضيف، فالنتيجة واحدة مهما اتكرر.
- **[[sed]] الطويلة:** تاني قيمة في [[--unset-all]] هي **نمط**، والمسار فيه نقط وأقواس ممكن يبقى ليها معنى. السطر بيهرّبها. (على 2.43 و 2.56 فيه [[--fixed-value]] بتعمل نفس الغرض، من Git 2.30.)
- **جرّبه في المعمل** بعد [[. ./env.sh]] عشان ميكتبش في [[~/.gitconfig]] بتاعك قبل ما تتأكد منه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com
git init -q -b main r && cd r; git config core.autocrlf false
echo a > f.txt; git add .; git commit -qm one
echo "auto=$(git branch | grep -c '^\* main$') always=$(git -c color.ui=always branch | grep -c '^\* main$')"
printf 'a\ntrail \n' > f.txt; git diff --check; echo "check=$?"
git -c color.ui=always diff > ../p; git apply --check -R ../p 2>/dev/null || echo "patch broken"
echo '*.txt whitespace=-trailing-space' > .gitattributes; git diff --check; echo "attr=$?"
touch new; git clean 2>/dev/null; echo "clean=$?"
git -c help.autoCorrect=never stats 2>&1 | head -n 1
GIT_PAGER=cat git -c core.pager=less var GIT_PAGER
git -c format.signOff=true format-patch -1 --stdout | grep '^Signed'
echo x > 'تقرير.md'; git -c core.quotePath=false status -s | grep -c 'تقرير'; git status -s | grep -c 'تقرير'
git -c diff.algorithm=nope diff > /dev/null 2>&1; echo "algo=$?"`, expect: [R`auto=1 always=0`, R`f.txt:2: trailing whitespace.`, R`check=2`, R`patch broken`, R`attr=0`, R`clean=128`, R`git: 'stats' is not a git command`, R`cat`, R`Signed-off-by: ali <ali@example.com>`, R`algo=128`] },
          ],
        },

        {
          cmd: "core.autocrlf و fileMode و ignoreCase و longPaths",
          title: "الريبو واحد والأجهزة لأ: إعدادات بتفرق بين ويندوز ولينكس والماك",
          learn: R`تصلّح ريبو كل ملفاته بقت [[M]] من غير ما حد يعدّل، وتفهم ليه السكربت مش بيشتغل على السيرفر، وليه ملف اختفى بعد clone على ويندوز، وتمسك المشاكل دي قبل ما تدخل الريبو.`,
          out: R`[[portable-check.sh]] بيقول إن [[src/Price.js]] و [[src/price.js]] هيخبطوا على ويندوز، وإن [[deploy.sh]] من غير صلاحية تشغيل، قبل ما أي حد يعمل clone.`,
          desc: R`git بيحفظ محتوى واسم وصلاحية. وكل نظام بيفهم التلاتة بطريقته: ويندوز مالوش صلاحية تشغيل ومبيفرّقش بين [[A]] و [[a]]، ومساراته ليها حد، ونهايات سطوره مختلفة. فـ git بيفحص الجهاز وقت [[git init]] أو [[clone]] ويكتب اللي لقاه في [[.git/config]].

المشاكل بتظهر لما الإعدادات دي تتغيّر بعد كده، أو لما حد على نظام يعمل commit لحاجة النظام التاني مبيقبلهاش. هنا كل واحدة بأعراضها وحلها.`,
          example: R`git ls-files --eol
git clone -c core.autocrlf=false https://example.com/shop.git
git rm -rq --cached . && git reset -q --hard
git update-index --chmod=+x run.sh
git config --global core.longPaths true
git ls-tree -r --name-only HEAD | tr A-Z a-z | sort | uniq -d
git config core.fsmonitor true`,
          lines: [
            R`نهاية سطور كل ملف: جوه الريبو ([[i/]])، وعلى جهازك ([[w/]])، والقاعدة اللي ماشية عليه.`,
            R`اظبط الإعداد **قبل** ما الملفات تنزل، ويتكتب في [[.git/config]] بتاع الـ clone ده.`,
            R`نزّل كل الملفات من جديد بالإعداد الحالي. ⚠️ بيمسح أي تعديل مش محفوظ.`,
            R`سجّل صلاحية التشغيل في الريبو، حتى من ويندوز.`,
            R`خلّي git على ويندوز يعدّي حد الـ ٢٦٠ حرف في المسار.`,
            R`أسامي ملفات بتفرق في الكابيتال بس. المفروض ميطبعش حاجة.`,
            R`برنامج في الخلفية يراقب الملفات، فـ [[git status]] ميفحصش الفولدر كله. ويندوز والماك بس.`,
          ],
          try: R`اعمل clone لـ [[shop.git]] بـ [[-c core.autocrlf=true]]، وبعدها اقفل الإعداد بـ [[git config core.autocrlf false]]، وشوف [[git status -s]]. اتأكد إن مفيش تعديل حقيقي، ورجّع الريبو نضيف من غير clone جديد.`,
          sol: R`~~~bash
git clone -c core.autocrlf=true ../shop.git ../late && cd ../late
git config core.autocrlf false
git status -s                              # كله M
git diff --ignore-cr-at-eol --stat         # فاضي: مفيش تعديل حقيقي
git rm -rq --cached . && git reset -q --hard
git status -s                              # فاضي
git ls-files --eol README.md               # i/lf w/lf
~~~

السطر الثالث هو اللي بيسمحلك تعمل [[reset --hard]]: لو كان طبع ملفات، يبقى فيه شغل لازم يتحفظ الأول.`,
          teach: R`## ١. git بيفحص جهازك مرة واحدة

~~~text git init ثم git config --local --list   (ويندوز)
core.filemode=false
core.symlinks=false
core.ignorecase=true
~~~

~~~text نفس الأمر على Ubuntu
core.filemode=true
~~~

| الإعداد | السؤال اللي git جرّبه | متغيّروش بإيدك لأن |
|---|---|---|
| [[core.fileMode]] | [[chmod +x]] بيفرق هنا؟ | على ويندوز [[true]] مبتجيبش فايدة، وعلى لينكس [[false]] بتخبّي تغييرات |
| [[core.ignoreCase]] | [[A.txt]] و [[a.txt]] نفس الملف؟ | [[false]] على ويندوز بتخلي git يفتكر إن فيه ملفين والديسك فيه واحد |
| [[core.symlinks]] | أقدر أعمل symlink؟ | [[false]] بتنزّل الـ symlink كملف نصي فيه المسار |

الكتابة دي في [[.git/config]]، فلو **نقلت الفولدر** من ويندوز لـ WSL أو فلاشة، الإعدادات القديمة بتتنقل معاه وهي مش مناسبة. الحل clone جديد على النظام الجديد.

---

## ٢. الحالة: كل الملفات بقت [[M]] ومحدش عدّل

**الأعراض.** زميل على ويندوز عمل clone و [[core.autocrlf]] مفتوح (ده العادي في Git for Windows). قرا إن الأحسن يقفله:

~~~text git config core.autocrlf false; git status -s
 M README.md
 M src/coupon.js
 M src/price.js
 M src/search.js
~~~

والـ pull اترفض:

~~~text git pull --ff-only
error: Your local changes to the following files would be overwritten by merge:
	README.md
	src/price.js
Please commit your changes or stash them before you merge.
Aborting
~~~

**التضييق.** فيه تعديل حقيقي ولا نهايات سطور بس؟ أمرين:

~~~text git diff --stat
 README.md     |  4 ++--
 src/coupon.js | 10 +++++-----
 src/price.js  | 14 +++++++-------
 src/search.js |  8 ++++----
 4 files changed, 18 insertions(+), 18 deletions(-)
~~~

عدد السطور المشالة = عدد المضافة = طول الملف كله. شكل نهايات سطور. والتأكيد:

~~~text git diff --ignore-cr-at-eol --stat   (مطبعش حاجة)
~~~

**السبب.** خطوتين منفصلتين:

| الخطوة | حصل إيه |
|---|---|
| clone و autocrlf مفتوح | git نزّل كل ملف CRLF، مع إن الريبو فيه LF |
| قفل autocrlf | git بطّل يحوّل وهو بيقارن. فشايف على الديسك CRLF وفي الريبو LF: مختلفين |

الإعداد بيأثر على **التحويل اللي جاي**، ومبيرجعش يصلّح الملفات اللي نزلت.

**الحل.** بعد ما اتأكدت إن مفيش شغل حقيقي، نزّل كل الملفات من جديد:

~~~text git rm -rq --cached . && git reset -q --hard
i/lf    w/lf    attr/                 	README.md
~~~

[[git reset --hard]] لوحدها ممكن متلمسش ملف git فاكره متغيّرش. تفضية الـ index الأول بتجبره يكتبهم كلهم.

**بدايل رفضتها:**

| البديل | ليه لأ |
|---|---|
| [[git commit -am "fix line endings"]] | بيدخّل CRLF جوه الريبو، وكل زمايلك يشوفوا المشروع كله متغيّر |
| [[git stash]] وبعده [[pull]] | الملفات بترجع نضيفة والـ pull بيعدّي، بس سايب stash كله CRLF. أول [[stash pop]] يرجّع المشكلة |
| ترجّع [[autocrlf true]] | بيشتغل فعلًا وهو أسرع حل، لو مش فارق معاك الملفات عندك CRLF |

**المنع.** اظبط الإعداد وقت الـ clone نفسه، أو الأحسن ملف [[.gitattributes]] فيه [[* text=auto eol=lf]]، فمبقاش يفرق جهاز مين مفتوح فيه إيه:

~~~text git clone -c core.autocrlf=false ثم git ls-files --eol README.md
i/lf    w/lf    attr/                 	README.md
false
~~~

---

## ٣. [[core.eol]] و [[core.safecrlf]]: باقي العيلة

[[core.eol]]: لما git يطلّع ملف **متعلّم إنه نص** ([[text]] أو [[text=auto]])، يطلّعه بإيه؟ [[lf]] أو [[crlf]] أو [[native]] (حسب النظام). ولو [[core.autocrlf]] مفتوح، هو اللي بيكسب:

~~~text core.eol=lf ومعاها core.autocrlf=true
i/lf    w/crlf  attr/text=auto        	lf.txt
~~~

مين بيكسب، من الأقوى للأضعف: [[eol=]] في [[.gitattributes]]، وبعده [[core.autocrlf]]، وبعده [[core.eol]].

[[core.safecrlf]]: التحويل ده هيرجع زي ما كان؟ ملف فيه LF و autocrlf مفتوح: هيتخزّن LF، ولما ينزل تاني هيبقى CRLF. يعني اللي على جهازك هيتغيّر.

| القيمة | بتعمل إيه وقت [[git add]] |
|---|---|
| [[warn]] (العادي) | تحذير، وتكمّل |
| [[true]] | ترفض الملف كله لو التحويل مش هيرجع زي ما كان |
| [[false]] | تحوّل من غير أي كلام |

~~~text git -c core.autocrlf=true add n.txt   (العادي)
warning: in the working copy of 'n.txt', LF will be replaced by CRLF the next time Git touches it
~~~

~~~text ومعاها core.safecrlf=true
fatal: LF would be replaced by CRLF in n.txt
~~~

التحذير ده مش مشكلة في ملف نصي. [[true]] بتنفع لو خايف على ملفات بايناري git بيخمّنها نص.

---

## ٤. [[core.fileMode]]: السكربت مش بيشتغل على السيرفر

**الأعراض.** [[run.sh]] اتكتب على ويندوز. على السيرفر: [[Permission denied]]. عملت [[chmod +x]] على ويندوز وعملت commit، ومفيش حاجة اتغيّرت.

**السبب.** ويندوز مفيهوش صلاحية تشغيل، فـ [[core.fileMode=false]] وgit بيتجاهل [[chmod]]. الملف متسجّل [[100644]]:

~~~text git update-index --chmod=+x run.sh ثم git ls-files -s run.sh ثم git diff --cached
100755 4163036efa65bd4a469e752267498f01ea36a55c 0	run.sh
diff --git a/run.sh b/run.sh
old mode 100644
new mode 100755
~~~

[[100644]] ملف عادي، و [[100755]] ملف بيتشغّل. الأمر كتب في الـ index على طول من غير ما يسأل الديسك. ولو الملف لسه جديد: [[git add --chmod=+x run.sh]].

**العكس على لينكس:** سكربت نشر بيعمل [[chmod -R 775]] على الفولدر، فكل الملفات بتظهر [[M]] بـ [[old mode]] و [[new mode]]. لو متأكد إن الصلاحيات مش مهمة هناك: [[git config core.fileMode false]] على **السيرفر ده بس**.

---

## ٥. [[core.ignoreCase]]: ملفين باسم واحد

حد على لينكس عمل [[src/Cart.js]] وفيه [[src/cart.js]] من قبل. الريبو فيه الاتنين. clone على ويندوز:

~~~text git clone -b two-names ... ثم git status -s ثم ls src
warning: the following paths have collided (e.g. case-sensitive paths
on a case-insensitive filesystem) and only one from the same
colliding group is in the working tree:

  'src/Cart.js'
  'src/cart.js'
 M src/Cart.js
cart.js
coupon.js
price.js
search.js
~~~

ملف واحد على الديسك، و git شايف إن التاني اتعدّل. لو عملت [[git commit -am]] دلوقتي، هتكتب محتوى ملف فوق التاني **في الريبو**.

| عايز | اعمل |
|---|---|
| تلاقيهم قبل ما يوصلوا | [[git ls-tree -r --name-only HEAD \| tr A-Z a-z \| sort \| uniq -d]] في الـ CI |
| تصلّح من ويندوز | [[git rm --cached src/Cart.js]] وبعدين commit. [[--cached]] عشان متلمسش اللي على الديسك |
| تغيّر كابيتال اسم ملف | [[git mv]]، وليها درسها |

---

## ٦. [[core.longPaths]]: [[Filename too long]]

ويندوز حد المسار القديم فيه ٢٦٠ حرف، ومعاهم مسار الفولدر نفسه. ملف مساره ٢٧٩:

~~~text git clone -b long ...   (ويندوز)
fatal: cannot create directory at 'docs/very-long-folder-name-...': Filename too long
warning: Clone succeeded, but checkout failed.
You can inspect what was checked out with 'git status'
and retry with 'git restore --source=HEAD :/'
~~~

الـ clone نجح والملفات منزلتش. [[git status]] هيقول إن كل حاجة [[D]]: متعملش commit. الحل:

~~~bash
git config --global core.longPaths true
git restore --source=HEAD :/                 # كمّل من نفس الـ clone
~~~

git هيقدر يكتبهم، بس برامج تانية (حتى Explorer القديم) ممكن متعرفش تفتحهم. الأحسن مسارات أقصر، أو clone في [[C:/src]] بدل [[C:/Users/ali/Documents/...]]. الإعداد ده على ويندوز بس، ولينكس بيتجاهله.

---

## ٧. [[core.bigFileThreshold]]: امتى git يبطّل يقارن

الملف اللي أكبر من الحد ده (٥١٢ ميجا) git بيخزّنه كامل كل مرة، ومبيعملوش diff. قست ملف CSV حجمه ١ ميجا، وأربع commits كل واحد زوّد سطر:

| الحد | حجم الـ pack | [[git diff]] |
|---|---|---|
| العادي | ٣٣٤ كيلو | بيوري السطر |
| [[core.bigFileThreshold=500k]] | ١٣٠٦ كيلو | [[Binary files differ]] |

أربع أضعاف، لأنه خزّن الأربع نسخ كاملين. امتى تقلله؟ ريبو فيه ملفات كبيرة مضغوطة أصلًا (فيديو، zip): المقارنة مش هتوفّر حاجة وبتاكل رامات. امتى تزوّده؟ تقريبًا أبدًا. الأحسن للملفات دي [[-delta]] في [[.gitattributes]] أو LFS.

---

## ٨. [[core.fsmonitor]]: [[git status]] بطيء في ريبو ضخم

[[git status]] بيسأل الديسك عن كل ملف. مع ١٠٠ ألف ملف ده ثواني. [[core.fsmonitor true]] بيشغّل برنامج صغير في الخلفية يسمع من النظام مين اتغيّر، فـ git يسأله هو:

~~~text git config core.fsmonitor true; git status -s; git fsmonitor--daemon status
fsmonitor-daemon is watching 'C:/Users/ali/lab/gitconf/shop'
~~~

| | |
|---|---|
| على Ubuntu | [[fatal: fsmonitor--daemon not supported on this platform]] |
| توقّفه | [[git fsmonitor--daemon stop]] وبعدها [[git config --unset core.fsmonitor]] |
| مش عارف تمسح الفولدر على ويندوز؟ | البرنامج ده ممكن يكون ماسكه. وقّفه الأول |

في مشروع عادي (كام ألف ملف) مش هتحس بفرق، فمتفتحوش من باب الاحتياط.

---

## ٩. ملفات UTF-16: [[working-tree-encoding]] و [[core.checkRoundtripEncoding]]

سكربتات PowerShell القديمة وملفات [[.rc]] ساعات بتبقى UTF-16. git بيشوفها binary لأن فيها أصفار. السطر ده بيخزّنها UTF-8 جوه الريبو، وينزّلها UTF-16 على جهازك:

~~~text .gitattributes
*.ps1 text working-tree-encoding=UTF-16LE-BOM eol=crlf
~~~

الملف على الديسك ١٠ بايت ([[377 376 h \0 i \0 ...]])، وجوه الريبو [[hi]] وسطر جديد بس. فالـ diff بيشتغل.

فيه ترميزات مبترجعش زي ما كانت بعد التحويل. [[core.checkRoundtripEncoding]] قايمة بالترميزات اللي git يجرّب يحوّلها رايح جاي ويتأكد، والعادي فيها [[SHIFT-JIS]] بس. مش هتحتاج تلمسها غير لو شغال على ملفات يابانية قديمة.

## الخلاصة

| العرض | أول أمر | بيقولك إيه |
|---|---|---|
| كله [[M]] | [[git diff --ignore-cr-at-eol --stat]] | لو فاضي، الفرق نهايات سطور بس |
| [[old mode 100644]] | [[git config core.fileMode]] | git بيتابع الصلاحيات هنا ولا لأ |
| [[M]] بترجع بعد كل [[restore]] | [[git ls-files \| sort -f \| uniq -di]] | اسمين بيفرقوا في الكابيتال بس |
| [[Filename too long]] | [[git config core.longPaths true]] | ده الحل نفسه، وبعده كمّل الـ checkout |
| [[Permission denied]] على السيرفر | [[git ls-files -s run.sh]] | [[100644]] يعني اترفع من غير صلاحية تشغيل |`,
          deep: {
            why: R`الريبو الواحد بيتفتح على ويندوز المبرمج، ولينكس السيرفر، وماك المصمم. اللي بيوفّر وقتك إن المشكلة تتمسك في مكان واحد (قاعدة في الريبو أو فحص في الـ CI) بدل ما كل واحد يظبط جهازه ويكتشفها بطريقته.`,
            how: R`git عنده تلات نسخ من كل ملف: في الريبو، وفي الـ index، وعلى الديسك. التحويلات دي كلها بتحصل على الحدود بس: وقت [[add]] (من الديسك للـ index)، ووقت [[checkout]] (من الـ index للديسك). وعشان السرعة، الـ index بيحفظ حجم الملف ووقته، ولو متغيّروش مبيقراش المحتوى. فتغيير إعداد التحويل مش بيبان غير لما git يقرا الملف تاني، وده اللي بيخلي المشكلة تظهر «فجأة».`,
            when: R`أول يوم في مشروع على كذا نظام: [[.gitattributes]] وفحص الأسامي. [[longPaths]] على أي جهاز ويندوز عليه [[node_modules]] جوه الريبو. [[fsmonitor]] لما [[git status]] تعدّي الثانية. و [[update-index --chmod]] أول ما تضيف سكربت من ويندوز.`,
            mistakes: R`[[git commit -am]] وانت شايف المشروع كله [[M]]. و [[reset --hard]] قبل ما تتأكد إن مفيش شغل. وتغيّر [[core.ignoreCase]] بإيدك. و [[core.fileMode false]] في global، فمتشوفش إن سكربت فقد صلاحيته. وتحكم إن الإعداد «مش شغال» لأن الملفات اللي نزلت قبله متغيّرتش.`,
          },
          ref: [
            { t: "git docs: git-config (core.*)", url: "https://git-scm.com/docs/git-config" },
            { t: "git docs: gitattributes", url: "https://git-scm.com/docs/gitattributes" },
            { t: "Pro Git: Formatting and Whitespace", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Configuration" },
          ],
          pre: ["git/.gitattributes", { to: "git/M والـ diff فاضي", why: R`نفس العيلة من ناحية تانية` }, { to: "git/git mv و git rm --cached و commit -a", why: R`تغيير الكابيتال` }],
          practice: [
            { lvl: 'سريع', t: R`من الرسالة للإعداد: (١) [[LF will be replaced by CRLF the next time Git touches it]] (٢) [[the following paths have collided]] (٣) [[cannot create directory ... Filename too long]] (٤) [[old mode 100755 / new mode 100644]] على كل الملفات بعد نقل المشروع لفلاشة (٥) [[fsmonitor--daemon not supported on this platform]].`, done: R`لكل رسالة: الإعداد، وهل هي مشكلة أصلًا.`, sol: R`| | الإعداد | تعمل إيه |
|---|---|---|
| ١ | [[core.autocrlf]] و [[core.safecrlf]] | ولا حاجة. إخطار إن الملف عندك هيبقى CRLF |
| ٢ | [[core.ignoreCase]] | مشكلة **في الريبو**: ملفين باسم واحد. امسح واحد منهم |
| ٣ | [[core.longPaths]] | افتحه، وبعدها [[git restore --source=HEAD :/]] |
| ٤ | [[core.fileMode]] | الفلاشة (FAT) مبتحفظش صلاحيات. [[false]] للريبو اللي عليها بس |
| ٥ | [[core.fsmonitor]] | الميزة مش موجودة على لينكس. شيل الإعداد من هناك |

الفخ في الأولى: ناس بتقفل [[autocrlf]] عشان التحذير يختفي، فتدخل في الحالة اللي كل الملفات فيها [[M]].` },
            { lvl: 'تطبيق', t: R`شخّص ورتّب: زميلك بعتلك لوج فيه [[git status -s]] كله [[M]]، و [[git pull]] مرفوض، وبيقول «أنا ملمستش حاجة». اكتب الأسئلة بالترتيب اللي تسألها، وكل سؤال بالأمر اللي بيجاوب عليه، وإمتى تقوله «امسح براحتك».`, done: R`تلات أوامر على الأقل قبل أي أمر بيمسح.`, sol: R`1. **فيه تعديل حقيقي؟** [[git diff --ignore-cr-at-eol --stat]]. لو طبع أي ملف، الملف ده يتحفظ الأول (commit أو نسخة).
2. **نهايات سطور ولا صلاحيات؟** [[git diff | head]]. لو فيه [[old mode]] يبقى [[core.fileMode]].
3. **الملفات دلوقتي إيه؟** [[git ls-files --eol | head]]. لو [[i/lf w/crlf]] يبقى التحويل اتقفل بعد ما نزلوا.
4. **الإعداد جاي منين؟** [[git config --show-scope --show-origin --get-all core.autocrlf]].

لو الأول فاضي والتالت [[i/lf w/crlf]]، وقتها بس:

~~~bash
git rm -rq --cached . && git reset -q --hard
git pull --ff-only
~~~

لو التالت طلع [[i/crlf]]، المشكلة في الريبو نفسه ومش عند زميلك: محتاجين [[git add --renormalize .]] في commit لوحده.` },
            { lvl: 'تطبيق', t: R`على ويندوز: اعمل [[deploy.sh]] واعمله commit بصلاحية تشغيل من أول مرة. وبعدين اكتب أمر بيطلّع كل ملفات [[.sh]] في الريبو اللي **مالهاش** صلاحية، وأمر بيصلّحهم كلهم مرة واحدة حتى لو في الاسم مسافة.`, done: R`[[git ls-files -s '*.sh']] كله [[100755]].`, sol: R`~~~bash
printf '#!/usr/bin/env bash\necho deploy\n' > deploy.sh
git add --chmod=+x deploy.sh
git ls-files -s '*.sh' | grep ^100644                       # اللي ناقصهم
git ls-files -z '*.sh' | xargs -0 git update-index --chmod=+x
git ls-files -s '*.sh'
~~~

~~~text git ls-files -s run.sh
100755 4163036efa65bd4a469e752267498f01ea36a55c 0	run.sh
~~~

- **[[-z]] و [[xargs -0]]:** الأسامي اللي فيها مسافة أو عربي.
- **بعدها commit:** [[update-index]] كتب في الـ staging بس.
- **البديل المرفوض:** [[bash deploy.sh]] على السيرفر. بيشتغل، بس systemd و cron و hooks بيشغّلوا الملف نفسه.` },
            { lvl: 'تطبيق', t: R`قارن وقيس: ملف CSV حوالي ١ ميجا، وأربع commits كل واحد بيزوّد سطر. قيس حجم الـ pack بالحد العادي وبـ [[core.bigFileThreshold=500k]]. وبعدين قول: ملف [[.mp4]] حجمه ٣٠٠ ميجا بيتغيّر كل أسبوع، أنهي حل؟`, done: R`رقمين من [[git count-objects -v]]، ورأي في الـ mp4 بسبب.`, sol: R`~~~bash
node -e 'let s="";for(let i=0;i<60000;i++)s+=i+","+(i*7919%100003)+",shop\n";require("fs").writeFileSync("data.csv",s)'
git add data.csv && git commit -qm "data: v1"
for i in 2 3 4; do echo "line $i" >> data.csv; git commit -qam "data: v$i"; done
git repack -adfq && git count-objects -v | grep size-pack
git -c core.bigFileThreshold=500k repack -adfq && git count-objects -v | grep size-pack
git repack -adfq                                  # رجّعه
~~~

~~~text
size-pack: 334
size-pack: 1306
~~~

٣٣٤ كيلو قصاد ١٣٠٦: من غير مقارنة، كل نسخة اتخزنت كاملة.

**الـ mp4:** المقارنة مش هتنفع لأنه مضغوط، فالريبو هيزيد ٣٠٠ ميجا كل أسبوع مهما كان الحد. الحل إنه ميدخلش git: LFS أو تخزين برّه. الإعداد ده بيوفّر رامات ووقت، مش مساحة.` },
            { lvl: 'تحدي', t: R`سكربت [[portable-check.sh [ref]]] للـ CI: أسامي بتفرق في الكابيتال بس، ومسارات أطول من ١٨٠، وأسامي ويندوز مبيقبلهاش (زي [[aux.md]] أو اسم فيه [[:]])، وسكربتات من غير صلاحية تشغيل. ولازم يشتغل من غير ما يعمل checkout، لأن الفرع ده مش هينزل أصلًا على ويندوز.`, done: R`بيمسك الأربعة على فرع تجربة، ويرجّع ٠ على [[main]]، وبيشتغل على ويندوز.`, sol: R`~~~bash portable-check.sh
#!/usr/bin/env bash
# portable-check.sh [ref]: أسامي هتوقع عند حد على نظام غير نظامك. بيشتغل على الريبو نفسه مش على الديسك
ref=$__{1:-HEAD} max=$__{MAX_PATH_LEN:-180} bad=0
list() { git -c core.quotePath=false ls-tree -r --name-only "$ref"; }
report() { [ -n "$2" ] || return 0; printf '✗ %s\n' "$1"; printf '%s\n' "$2" | sed 's/^/   /'; bad=1; }

same=$(list | LC_ALL=C awk '{ k = tolower($0); if (k in seen) print seen[k] "  و  " $0; else seen[k] = $0 }')
report "اسمين بيفرقوا في الكابيتال بس (ويندوز والماك هيشوفوا واحد)" "$same"
long=$(list | LC_ALL=C awk -v m="$max" 'length($0) > m { print length($0) "  " substr($0, 1, 50) "..." }')
report "أطول من $max بايت (حد ويندوز ٢٦٠ ومعاه مسار الفولدر)" "$long"
names=$(list | LC_ALL=C awk -F/ '{ for (i = 1; i <= NF; i++) { b = tolower($i); sub(/\..*/, "", b)
  if (b ~ /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/ || $i ~ /[. ]$/ || $i ~ /[<>:"|?*\\]/) { print; break } } }')
report "اسم ويندوز مبيقبلوش" "$names"
scripts=$(git ls-tree -r "$ref" | awk '$1 == "100644" && /\.sh$/ { print $4 }')
report "سكربت من غير صلاحية تشغيل (git update-index --chmod=+x)" "$scripts"
[ "$bad" -eq 0 ] && echo "✓ الأسامي تنفع على كل الأنظمة"
exit "$bad"
~~~

~~~text bash portable-check.sh messy   (رقم الخروج 1)
✗ اسمين بيفرقوا في الكابيتال بس (ويندوز والماك هيشوفوا واحد)
   src/Price.js  و  src/price.js
✗ أطول من 180 بايت (حد ويندوز ٢٦٠ ومعاه مسار الفولدر)
   202  docs/long-folder-long-folder-long-folder-long-fold...
✗ اسم ويندوز مبيقبلوش
   docs/10:30.md
   docs/aux.md
✗ سكربت من غير صلاحية تشغيل (git update-index --chmod=+x)
   deploy.sh
~~~

- **[[git ls-tree]] مش [[find]]:** بيقرا الأسامي من الريبو. على ويندوز الفرع ده لما حاولت أعمله clone وقف بـ [[Clone succeeded, but checkout failed]].
- **[[LC_ALL=C awk]]:** [[length]] تبقى بالبايت، وده اللي بيفرق على لينكس (حد الاسم هناك ٢٥٥ بايت، والحرف العربي اتنين).
- **[[con]] و [[aux]] و [[nul]] و [[com1]]:** أسامي أجهزة من أيام DOS. ويندوز بيرفضها حتى لو بعدها امتداد.
- **١٨٠ مش ٢٦٠:** سايب مكان لمسار الفولدر عند كل واحد. غيّره بـ [[MAX_PATH_LEN]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com
git init -q -b main r && cd r; git config core.autocrlf false
printf 'a\nb\n' > a.txt; printf '#!/bin/sh\n' > run.sh; git add .; git commit -qm one
git clone -q -c core.autocrlf=true . ../late; cd ../late
git ls-files --eol a.txt | awk '{print $1, $2}'
git config core.autocrlf false; git status -s | grep -c '^ M'; git diff --ignore-cr-at-eol --stat | wc -l | tr -d ' '
git rm -rq --cached . && git reset -q --hard; git ls-files --eol a.txt | awk '{print $1, $2}'; git status -s | wc -l | tr -d ' '
git update-index --chmod=+x run.sh; git ls-files -s run.sh | cut -c1-6
printf 'x\ny\n' > n.txt; git -c core.autocrlf=true -c core.safecrlf=true add n.txt 2>&1; echo "safe=$?"
b=$(git hash-object -w a.txt); git update-index --add --cacheinfo "100644,$b,A.TXT"; git ls-files | tr A-Z a-z | sort | uniq -d`, expect: [R`i/lf w/crlf`, R`i/lf w/lf`, R`100755`, R`LF would be replaced by CRLF in n.txt`, R`safe=128`, R`a.txt`] },
          ],
        },

        {
          cmd: "git check-ignore -v و ls-files --others",
          title: "ليه الملف ده مش ظاهر؟ وليه ده ظاهر؟ السطر المسؤول بالاسم",
          learn: R`تعرف أنهي سطر في أنهي ملف خبّى أي ملف، وتصلّح استثناء [[!]] مش شغال، وتلاقي الملفات المتتبّعة وهي في الـ ignore، وتكتب فحص في الـ CI إن [[.env]] متخبي فعلًا.`,
          out: R`[[assert-ignored.sh]] بيقولك إن [[public.env]] ظاهر بسبب [[.gitignore:2:!public.env]]، وإن [[old.env]] متخبي بس لسه في التاريخ.`,
          desc: R`قواعد التجاهل بتيجي من تلات أماكن غير [[.gitignore]]، وبينهم ترتيب، وفيهم استثناءات بتشتغل وبتعطل حسب السطر اللي فوقها. بدل ما تخمّن، [[git check-ignore -v]] بيطبع الملف ورقم السطر والقاعدة.

والناحية التانية [[git ls-files]]: كل سؤال من نوع «هات الملفات اللي…». الجديدة، والمتخبية، والمتتبّعة رغم إنها في الـ ignore، وهل الملف ده بالذات متتبّع ولا لأ.`,
          example: R`git check-ignore -v app.log config/db.local
git check-ignore -q .env && echo hidden
git ls-files --others --exclude-standard
git ls-files --others --ignored --exclude-standard --directory
git ls-files --cached --ignored --exclude-standard
git ls-files --error-unmatch src/price.js
git config --global core.excludesFile ~/.gitignore_global`,
          lines: [
            R`لكل ملف متخبي: أنهي ملف قواعد، ورقم السطر، والقاعدة نفسها.`,
            R`من غير ناتج، رقم الخروج بس: ٠ متخبي، و ١ لأ. للسكربتات.`,
            R`الملفات الجديدة اللي [[git add .]] هياخدها.`,
            R`كل المتخبي على الديسك. [[--directory]] بيطبع الفولدر مرة بدل كل اللي جواه.`,
            R`متتبّع **ومع ذلك** في الـ ignore. المفروض فاضي.`,
            R`الملف ده متتبّع؟ لو لأ، خطأ ورقم خروج ١.`,
            R`ملف قواعد ليك إنت في كل مشاريعك. لملفات النظام والمحرر.`,
          ],
          try: R`اعمل [[.gitignore]] فيه [[logs/]] وبعده [[!logs/keep/]]، وملف [[logs/keep/b.txt]]. ظاهر في [[git status]]؟ اعرف السبب من [[check-ignore -v]]، وصلّحه بتغيير حرف واحد.`,
          sol: R`~~~bash
printf 'logs/\n!logs/keep/\n' > .gitignore
mkdir -p logs/keep && echo x > logs/keep/b.txt
git check-ignore -v logs/keep/b.txt       # .gitignore:1:logs/
printf 'logs/*\n!logs/keep/\n' > .gitignore
git check-ignore -v logs/keep/b.txt       # مفيش ناتج
git status -s --untracked-files=all
~~~

الحرف هو [[*]]. [[logs/]] معناها «متدخلش الفولدر ده أصلًا»، فـ git عمره ما هيشوف [[keep]] جواه. [[logs/*]] معناها «ادخل، وتجاهل كل اللي جواه»، فالاستثناء بيلحق يشتغل.`,
          teach: R`## ١. التلات أماكن، وأنهي واحدة تستخدم

| المكان | لمين | تحط فيه إيه |
|---|---|---|
| [[.gitignore]] في أي فولدر | كل الفريق، وبيدخل الريبو | ناتج البناء، [[node_modules/]]، [[.env]] |
| [[.git/info/exclude]] | إنت، في الريبو ده بس | تجربة ليك، زي [[scratch.md]] |
| [[core.excludesFile]] | إنت، في كل الريبوهات | ملفات جهازك: [[.DS_Store]] و [[Thumbs.db]] و [[*.swp]] و [[.idea/]] |

~~~bash
printf '.DS_Store\nThumbs.db\n*.swp\n' > ~/.gitignore_global
git config --global core.excludesFile ~/.gitignore_global
~~~

ولو معملتش الإعداد ده، git بيقرا [[~/.config/git/ignore]] لوحده لو موجود. حط فيه نفس السطور وخلاص، من غير أي إعداد.

ليه ملفات المحرر مش في [[.gitignore]] بتاع المشروع؟ لأن كل واحد في الفريق بمحرر، والملف هيبقى خمسين سطر مالهمش علاقة بالمشروع.

---

## ٢. [[git check-ignore --verbose]]: السطر المسؤول

~~~text git check-ignore -v app.log important.log config/db.local scratch.md .DS_Store logs/keep/b.txt
.gitignore:3:*.log	app.log
.gitignore:4:!important.log	important.log
config/.gitignore:1:*.local	config/db.local
.git/info/exclude:7:scratch.md	scratch.md
C:/Users/ali/lab/gitconf/home/ignore:1:.DS_Store	.DS_Store
.gitignore:5:logs/	logs/keep/b.txt
~~~

كل سطر: [[الملف:رقم السطر:القاعدة]]، وبعده tab، وبعده المسار اللي سألت عنه. اقرا تاني سطر كويس: [[important.log]] طلع بقاعدة بتبدأ بـ [[!]]، يعني **مش متخبي**.

| الخيار | بيعمل |
|---|---|
| [[git check-ignore -v]] أو [[--verbose]] | القاعدة اللي كسبت، ومعاها الملف ورقم السطر |
| [[git check-ignore -q]] أو [[--quiet]] | من غير ناتج، ملف واحد بس، والإجابة في رقم الخروج |
| [[git check-ignore -v -n]] أو [[--non-matching]] | يطبع كمان اللي مفيش قاعدة لمسته، وجنبه [[::]] |
| [[git check-ignore --no-index]] | اسأل عن القواعد بس، حتى لو الملف متتبّع |
| [[git check-ignore --stdin]] | الأسامي من stdin. زوّد [[-z]] للأسامي الغريبة |

### الفخ: [[-v]] و [[-q]] بيرجّعوا رقمين مختلفين

~~~text -v ثم -q على ملف عليه استثناء
.gitignore:2:!public.env	public.env
rc=0
rc=1
~~~

[[-v]] بيرجّع ٠ لأنه **لقى قاعدة**، حتى لو القاعدة بتقول «متخبّيهوش». [[-q]] بيرجّع ١ لأن الملف مش متخبي. في أي [[if]] استخدم [[-q]].

---

## ٣. مين بيكسب لما كذا قاعدة تطابق؟

1. اللي في فولدر أقرب للملف بيكسب على الأبعد: [[config/.gitignore]] قبل [[.gitignore]] الجذر.
2. [[.gitignore]] بيكسب على [[info/exclude]]، وده بيكسب على [[core.excludesFile]].
3. جوه نفس الملف، **آخر سطر** يطابق هو اللي بيكسب. فالاستثناء [[!]] لازم ييجي بعد القاعدة.

### شكل القاعدة بيغيّر بتطابق إيه

| القاعدة | بتخبّي | ومبتخبّيش |
|---|---|---|
| [[build/]] | [[build/x]] و [[pkg/build/x]]: أي فولدر بالاسم ده | ملف عادي اسمه [[build]] |
| [[/build/]] | [[build/x]] اللي جنب [[.gitignore]] بس | [[pkg/build/x]] |
| [[docs/*.tmp]] | [[docs/r.tmp]] | [[docs/a/b/r.tmp]]: النجمة مبتعديش [[/]] |
| [[docs/**/*.tmp]] | الاتنين، على أي عمق جوه [[docs]] | [[pkg/todo.tmp]] |
| [[fo?]] و [[[ab]ar]] | [[foo]]، و [[bar]] | حرف واحد بالظبط، أو واحد من القايمة |

[[/]] في الأول أو في النص بيربط القاعدة بمكان ملف [[.gitignore]]. من غيرها القاعدة شغالة في أي فولدر.

### الاستثناء اللي مبيشتغلش

~~~text .gitignore
logs/
!logs/keep/
~~~

~~~text git check-ignore -v logs/keep/b.txt
.gitignore:5:logs/	logs/keep/b.txt
~~~

الفولدر كله متخبي، فـ git مبيدخلوش، ومبيوصلش لـ [[keep]]. بعد ما بقت [[logs/*]]:

~~~text git check-ignore -v logs/a.txt logs/keep/b.txt
.gitignore:5:logs/*	logs/a.txt
~~~

[[a.txt]] لسه متخبي، و [[b.txt]] مبقاش عليه قاعدة.

**فخاخ صغيرة في الملف:** مسافة في آخر السطر git بيشيلها، ونهاية CRLF مبتضرّش، و [[#]] في الأول تعليق (لو الاسم بيبدأ بيها اكتب [[\#]]).

---

## ٤. «ضفته في الـ ignore ولسه ظاهر»

[[.env]] اتعمله commit من زمان، وبعدها اتضاف للـ ignore:

~~~text git check-ignore -v .env   (رقم الخروج 1، ومفيش ناتج)
~~~

غريبة: القاعدة مكتوبة قدامك. السبب إن [[check-ignore]] بيقول الحقيقة: الملف متتبّع، فالقواعد **مبتتطبّقش** عليه. اسأل عن القاعدة لوحدها:

~~~text git check-ignore -v --no-index .env
.gitignore:7:.env	.env
~~~

لو الأول فاضي والتاني بيطبع، يبقى الملف متتبّع. هات كل اللي كده في الريبو مرة واحدة، بـ [[git ls-files --cached --ignored --exclude-standard]]:

~~~text git ls-files --cached --ignored --exclude-standard
.env
~~~

والحل [[git rm --cached .env]]. ولو فيه سر، غيّر السر: هو في التاريخ خلاص.

---

## ٥. [[git ls-files --others]] وأخواتها

[[git ls-files]] لوحدها بتعرض المتتبّع. الخيارات بتغيّر السؤال:

| الأمر | السؤال |
|---|---|
| [[git ls-files --others]] أو [[-o]] | إيه اللي على الديسك ومش متتبّع؟ كله، حتى [[node_modules]] |
| [[git ls-files --others --exclude-standard]] | الجديد اللي مش متخبي. [[--exclude-standard]] = طبّق التلات أماكن |
| [[git ls-files --others --ignored --exclude-standard]] | إيه اللي متخبي دلوقتي فعلًا، ملف ملف |
| [[git ls-files --others --exclude='*.log']] | قاعدة من عندك للأمر ده بس |
| [[git ls-files --exclude-from=FILE]] | نفس الفكرة، القواعد من ملف |
| [[git ls-files --directory]] | الفولدر اللي كله كده يطلع سطر واحد |
| [[git ls-files --error-unmatch FILE]] | الملف ده متتبّع؟ لو لأ، رسالة خطأ ورقم خروج ١ |

~~~text git ls-files --others --exclude-standard
important.log
logs/keep/b.txt
notes.md
~~~

~~~text git ls-files --others --ignored --exclude-standard --directory
.DS_Store
app.log
config/db.local
dist/
logs/a.txt
node_modules/
scratch.md
~~~

[[--ignored]] لازم تقولها من فين ([[-o]] أو [[-c]]) وبأنهي قواعد:

~~~text git ls-files --ignored --exclude-standard
fatal: ls-files -i must be used with either -o or -c
~~~

### [[git ls-files --error-unmatch]]: سؤال بنعم أو لأ

~~~text git ls-files --error-unmatch notes.md
error: pathspec 'notes.md' did not match any file(s) known to git
Did you forget to 'git add'?
~~~

من غيرها، [[git ls-files notes.md]] بيطبع فاضي ويرجّع ٠، فسكربتك يفتكر إن كله تمام. وعلى ويندوز الاسم لازم يبقى بنفس الكابيتال اللي في الريبو: [[SRC/price.js]] رجّعت نفس الخطأ.

---

## ٦. ونفس القواعد في أوامر تانية

| الأمر | الفايدة |
|---|---|
| [[git status -s --ignored]] | المتخبي وقدامه [[!!]] |
| [[git clean -ndX]] | إيه اللي هيتمسح لو مسحت **المتخبي بس**. حلوة لبداية build نضيف |
| [[git clean -nd]] | العكس: الجديد مش المتخبي |
| [[git add -f FILE]] | ضيف ملف متخبي غصب |

⚠️ [[git clean -fdX]] بيمسح [[.env]] كمان، لأنه متخبي. شوف [[-n]] الأول.

~~~text git add app.log
The following paths are ignored by one of your .gitignore files:
app.log
hint: Use -f if you really want to add them.
~~~

ولو في نفس الأمر ملف عادي ([[git add dist/out.js notes.md]])، العادي بيتضاف والأمر برضه بيرجّع خطأ. في سكربت ده ممكن يخدعك في الاتجاهين.

## الخلاصة

- ملف مختفي؟ [[git check-ignore -v FILE]].
- ملف ظاهر رغم القاعدة؟ [[git ls-files --error-unmatch FILE]]. غالبًا متتبّع.
- استثناء جوه فولدر؟ [[dir/*]] مش [[dir/]].
- في [[if]]؟ [[-q]] مش [[-v]].`,
          deep: {
            why: R`أخطر ملفين في أي ريبو: اللي دخل ومكنش المفروض يدخل ([[.env]])، واللي مدخلش وكان المفروض يدخل (ملف اسمه طابق قاعدة عامة زي [[*.local]] أو [[build/]]). الاتنين مبيطلّعوش أي خطأ، والتاني بيبان أول ما حد تاني يعمل clone والمشروع يقع عنده.`,
            how: R`git بيمشي في الفولدرات من فوق لتحت، وفي كل فولدر بيقرا [[.gitignore]] بتاعه ويضيفه على اللي فوق. لو قاعدة طابقت فولدر كامل، بيتخطاه من غير ما يفتحه، وده اللي بيخلي [[node_modules/]] مبتبطّأش [[git status]]، وهو نفسه سبب إن الاستثناء جواه مبيشتغلش. وأي ملف موجود في الـ index مبيتسألش عليه القواعد من الأساس.`,
            when: R`[[check-ignore -v]] أول ما ملف يختفي. [[ls-files -ci]] مرة لكل ريبو قديم بتستلمه. [[--error-unmatch]] في أي سكربت بيعتمد إن ملف متتبّع. و [[info/exclude]] لتجاربك بدل ما تلمس [[.gitignore]] بتاع الفريق.`,
            mistakes: R`[[check-ignore -v]] جوه [[if]]. و [[logs/]] وبعدها [[!logs/keep/]]. و [[git rm]] من غير [[--cached]]. و [[git add -f]] عشان تسكّت الرسالة. و [[git clean -fdx]] على مشروع فيه [[.env]] مالهوش نسخة تانية.`,
          },
          ref: [
            { t: "git docs: git-check-ignore", url: "https://git-scm.com/docs/git-check-ignore" },
            { t: "git docs: git-ls-files", url: "https://git-scm.com/docs/git-ls-files" },
            { t: "git docs: gitignore", url: "https://git-scm.com/docs/gitignore" },
          ],
          pre: ["git/.gitignore", { to: "git/git mv و git rm --cached و commit -a", why: R`إزاي تبطّل تتبّع ملف` }],
          practice: [
            { lvl: 'سريع', t: R`اقرا الناتج ده وقول كل ملف متخبي ولا ظاهر، وتروح تعدّل فين: [[.gitignore:3:*.log  app.log]]، و [[.gitignore:4:!important.log  important.log]]، و [[.git/info/exclude:7:scratch.md  scratch.md]]، و [[::  notes.md]].`, done: R`تلات ملفات فيهم واحد بس ظاهر رغم إن عليه قاعدة، وواحد مفيش قاعدة لمسته.`, sol: R`| الملف | الحالة | تعدّل فين |
|---|---|---|
| [[app.log]] | متخبي | سطر ٣ في [[.gitignore]] بتاع المشروع |
| [[important.log]] | **ظاهر**: القاعدة استثناء | سطر ٤ |
| [[scratch.md]] | متخبي عندك بس. زمايلك هيشوفوه لو عندهم | ملفك الخاص جوه [[.git]] |
| [[notes.md]] | ظاهر ومفيش أي قاعدة. [[::]] بتطلع مع [[-n]] بس | مفيش |` },
            { lvl: 'تطبيق', t: R`صلّح: المشروع عايز يتجاهل [[uploads/]] كلها ما عدا [[uploads/.gitkeep]] و [[uploads/defaults/]] بكل اللي جواها. زميلك كتب [[uploads/]] وبعدها سطرين [[!]]، ومفيش حاجة ظهرت. اكتب القواعد الصح، واثبتها بأمر لكل ملف.`, done: R`[[uploads/a.png]] متخبي، و [[.gitkeep]] و [[defaults/logo.png]] ظاهرين.`, sol: R`~~~text .gitignore
uploads/*
!uploads/.gitkeep
!uploads/defaults/
~~~

~~~bash
mkdir -p uploads/defaults && touch uploads/.gitkeep uploads/a.png uploads/defaults/logo.png
for f in uploads/a.png uploads/.gitkeep uploads/defaults/logo.png; do
  git check-ignore -q "$f" && echo "متخبي $f" || echo "ظاهر  $f"
done
~~~

~~~text
متخبي uploads/a.png
ظاهر  uploads/.gitkeep
ظاهر  uploads/defaults/logo.png
~~~

[[uploads/*]] بتتجاهل كل **ابن** على حدة، و git لسه بيفتح الفولدر. فالاستثناء بيرجّع [[defaults/]] كفولدر، واللي جواه مفيش قاعدة لمسته.

**الغلط الشائع:** تزوّد [[uploads/**]]. دي بتطابق اللي جوه [[defaults]] كمان، فترجع تخبّيهم.` },
            { lvl: 'تطبيق', t: R`استلمت ريبو قديم. طلّع كل الملفات المتتبّعة اللي قواعد الـ ignore بتقول إنها المفروض متبقاش متتبّعة، وبطّل تتبّعهم **كلهم** في commit واحد من غير ما يتمسحوا من جهازك. وقول لزمايلك إيه اللي هيحصل عندهم لما يعملوا pull.`, done: R`الأمر الأول بقى فاضي، والملفات لسه على الديسك، وعندك التحذير للفريق.`, sol: R`~~~bash
git ls-files --cached --ignored --exclude-standard
git ls-files -z --cached --ignored --exclude-standard | xargs -0 git rm --cached -q --
git commit -m "chore: stop tracking ignored files"
git ls-files --cached --ignored --exclude-standard      # فاضي
ls -a .env                                              # لسه موجود
~~~

**التحذير:** الـ commit ده **مسح** من وجهة نظر الريبو. زميلك لما يعمل pull، [[.env]] هيتمسح من على جهازه هو. قولهم ياخدوا نسخة الأول:

~~~bash
cp .env ../.env.backup && git pull && cp ../.env.backup .env
~~~

ولو فيه أسرار، الأمر ده مش كفاية: القديم في التاريخ. غيّرها.` },
            { lvl: 'سريع', t: R`كل ملف مكانه فين: [[.gitignore]] ولا [[info/exclude]] ولا [[core.excludesFile]]؟ (١) [[.DS_Store]] (٢) [[dist/]] (٣) ملف ملاحظاتك [[todo-ali.md]] في الريبو ده (٤) [[.env]] (٥) [[.idea/]] وإنت الوحيد اللي بتستخدم JetBrains (٦) [[coverage/]].`, done: R`ست إجابات وقاعدة واحدة بتجمعهم.`, sol: R`| | المكان |
|---|---|
| ١، ٥ | [[core.excludesFile]]: بتاع جهازك إنت، وهيطلع في كل مشروع |
| ٢، ٤، ٦ | [[.gitignore]]: المشروع نفسه بيعمله، وكل اللي يشتغل عليه هيقابله |
| ٣ | [[.git/info/exclude]]: حاجة ليك في الريبو ده بس |

السؤال اللي بيحسمها: «مين تاني هيشوف الملف ده؟». كل الفريق، ولا أنا في كل حتة، ولا أنا هنا بس.

[[.env]] استثناء في الخطورة: حطه في [[.gitignore]] حتى لو عندك في الـ global، عشان الحماية توصل للكل.` },
            { lvl: 'تحدي', t: R`سكربت [[assert-ignored.sh <path>...]] للـ CI: كل مسار لازم يبقى متخبي، ومش متتبّع، ومدخلش في أي commit قبل كده. لكل واحد يقول ✓ ومعاه القاعدة، أو ✗ ومعاه السبب بالظبط. وخد بالك من فخ [[-v]] و [[-q]].`, done: R`ست ملفات: اتنين ✓، وأربعة ✗ كل واحد بسبب مختلف.`, sol: R`~~~bash assert-ignored.sh
#!/usr/bin/env bash
# assert-ignored.sh <path>...: كل مسار لازم يبقى متخبي، ومش متتبّع، ومدخلش في أي commit. للـ CI وقبل النشر
bad=0
for p in "$@"; do
  if git ls-files --error-unmatch -- "$p" >/dev/null 2>&1; then echo "✗ $p متتبّع دلوقتي: git rm --cached"; bad=1
  elif ! git check-ignore -q -- "$p"; then echo "✗ $p مش متخبي: $(git check-ignore -v -n -- "$p" | cut -f1)"; bad=1
  elif [ -n "$(git log --all --oneline -1 -- "$p")" ]; then echo "✗ $p متخبي، بس لسه في التاريخ: غيّر السر"; bad=1
  else echo "✓ $p  ($(git check-ignore -v -- "$p" | cut -f1))"; fi
done
exit "$bad"
~~~

~~~text bash assert-ignored.sh app.env keys/a.pem public.env cert.pem live.env old.env   (رقم الخروج 1)
✓ app.env  (.gitignore:1:*.env)
✓ keys/a.pem  (.gitignore:3:keys/)
✗ public.env مش متخبي: .gitignore:2:!public.env
✗ cert.pem مش متخبي: ::
✗ live.env متتبّع دلوقتي: git rm --cached
✗ old.env متخبي، بس لسه في التاريخ: غيّر السر
~~~

- **الترتيب مقصود:** «متتبّع» الأول. لو الملف متتبّع، [[check-ignore]] هيقول «مش متخبي»، وهتروح تعدّل القواعد وهي سليمة.
- **[[-q]] للقرار و [[-v]] للشرح:** [[public.env]] عليه استثناء، فـ [[-v]] لوحدها كانت هترجّع ٠ وتقول ✓.
- **[[git log --all -- PATH]]:** [[old.env]] متخبي ومش متتبّع، وكله شكله تمام، والسر لسه في commit قديم أي حد يقدر يقراه.
- **الملف مش لازم يكون موجود:** [[check-ignore]] بيشتغل على الاسم، فالفحص بيشتغل في الـ CI اللي مفيهوش [[.env]] أصلًا.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1 XDG_CONFIG_HOME="$PWD/xdg"; git config --global user.name ali; git config --global user.email ali@example.com
git init -q -b main r && cd r; git config core.autocrlf false
printf '*.log\n!keep.log\nlogs/\n!logs/keep/\n' > .gitignore; mkdir -p logs/keep; echo x > a.log; echo x > keep.log; echo x > logs/keep/b; echo x > new.txt
git check-ignore -v a.log | tr '\t' ' '; git check-ignore -v keep.log > /dev/null; echo "v=$?"; git check-ignore -q keep.log; echo "q=$?"
git check-ignore -q logs/keep/b; echo "dir=$?"; printf '*.log\n!keep.log\nlogs/*\n!logs/keep/\n' > .gitignore; git check-ignore -q logs/keep/b; echo "star=$?"
git ls-files --others --exclude-standard | tr '\n' ' '; echo
git add -f a.log; git ls-files --cached --ignored --exclude-standard; git check-ignore a.log; echo "tracked=$?"; git check-ignore --no-index a.log
git ls-files --error-unmatch new.txt > /dev/null 2>&1; echo "unmatch=$?"
git ls-files --ignored --exclude-standard 2>&1
echo '*.txt' > ../glob; git config --global core.excludesFile "$PWD/../glob"; git check-ignore new.txt`, expect: [R`.gitignore:1:*.log a.log`, R`v=0`, R`q=1`, R`dir=0`, R`star=1`, R`.gitignore keep.log logs/keep/b new.txt`, R`tracked=1`, R`unmatch=1`, R`must be used with either -o or -c`, R`new.txt`] },
          ],
        },

        {
          cmd: "diff.<driver>.textconv و xfuncname و wordRegex",
          title: "خلّي git diff يفهم نوع الملف: JSON مضغوط، وCSV، وصورة",
          learn: R`تربط كل نوع ملف بـ diff driver، وتخلي الـ diff يقول اسم الدالة أو القسم اللي اتغيّر، ويقارن نص مفهوم بدل binary، وتعرف ليه ده بيشتغل عندك ومش عند زميلك.`,
          out: R`[[git diff items.csv]] بيطبع [[~ 2: price 40 -> 45]] بدل سطرين محتاج تقارنهم بعينك.`,
          desc: R`[[git diff]] بيقارن سطور، ومش فارق معاه الملف ده إيه. JSON مضغوط سطر واحد؟ هيوريك السطر كله مرتين. لوجو؟ [[Binary files differ]]. الـ diff driver هو اسم بتربط بيه نوع ملف، وتقول له: العناوين شكلها إيه، والكلمة بتبدأ وتخلص فين، أو شغّل البرنامج ده وقارن ناتجه.

الربط في [[.gitattributes]] (بيتنقل مع الريبو)، والأوامر في الـ config (مبتتنقلش). التقسيم ده مقصود، وهو سبب أغلب «شغال عندي».`,
          example: R`echo '*.css diff=css' >> .gitattributes
git config diff.compose.xfuncname '^  ([a-z][a-z0-9_-]*):'
git config diff.csv.wordRegex '[^,]+'
git config diff.json.textconv 'node tools/json-pretty.mjs'
git diff --no-textconv data.min.json > fix.patch
git check-attr diff app.css data.min.json
GIT_EXTERNAL_DIFF='sh ext.sh' git diff`,
          lines: [
            R`اربط ملفات CSS بـ driver مدمج في git اسمه [[css]]. مش محتاج أي config.`,
            R`شكل سطر العنوان في driver من عندك: أي سطر يطابق يتكتب جنب [[@@]].`,
            R`إيه اللي يتعد «كلمة» في [[--word-diff]]: أي حاجة بين فاصلتين.`,
            R`قبل المقارنة، شغّل البرنامج ده على النسختين وقارن الناتج.`,
            R`الـ diff الحقيقي للملف. ده اللي ينفع يتطبّق كـ patch.`,
            R`أنهي driver ماشي على كل ملف؟`,
            R`برنامج تاني يعرض كل الـ diff، للأمر ده بس.`,
          ],
          try: R`ملف [[compose.yml]] فيه خدمتين [[api]] و [[db]] وكل واحدة فيها [[LOG: info]]. غيّر بتاعة [[db]] وشوف سطر [[@@]]: بيقول أنهي خدمة؟ خلّيه يقول [[db]].`,
          sol: R`~~~bash
git diff -U1 compose.yml              # @@ ... @@ services:
echo 'compose.yml diff=compose' >> .gitattributes
git config diff.compose.xfuncname '^  ([a-z][a-z0-9_-]*):'
git diff -U1 compose.yml              # @@ ... @@ db
~~~

مسافتين بالظبط في أول النمط: دي مستوى الخدمات. لو كتبتها [[^ +]] كانت هتطابق [[environment:]] كمان، وهي أقرب للتغيير فهتكسب.`,
          teach: R`## ١. سطر [[@@]] بيقول إنت فين

~~~text git diff -U1 app.css
diff --git a/app.css b/app.css
index 8fc01ec..0be7cdf 100644
--- a/app.css
+++ b/app.css
@@ -15,3 +15,3 @@
   margin: 0;
-  width: auto;
+  width: 100%;
 }
~~~

[[width]] دي بتاعة مين؟ مش باين. دلوقتي [[*.css diff=css]] في [[.gitattributes]]:

~~~text السطر بعد الـ driver
@@ -15,3 +15,3 @@ .btn {
~~~

git فيه drivers جاهزة لأنواع كتير، مش محتاجة غير سطر الـ attribute: [[bash]] و [[cpp]] و [[csharp]] و [[css]] و [[golang]] و [[html]] و [[java]] و [[kotlin]] و [[markdown]] و [[php]] و [[python]] و [[ruby]] و [[rust]] وغيرهم. القايمة في [[git help attributes]]. من غيرها git بيستخدم قاعدة عامة: آخر سطر بيبدأ بحرف من أول العمود. ودي شغالة كويس مع JavaScript، ومش شغالة مع CSS لأن [[.btn]] بيبدأ بنقطة.

## ٢. [[diff.<driver>.xfuncname]]: عنوان من عندك

ملف Compose، والتغيير في [[db]]:

~~~text git diff -U1 compose.yml
@@ -13,3 +13,3 @@ services:
       TZ: UTC
-      LOG: info
+      LOG: debug
     restart: always
~~~

[[services:]] صح بس مش مفيد. عرّف driver:

~~~bash
echo 'compose.yml diff=compose' >> .gitattributes
git config diff.compose.xfuncname '^  ([a-z][a-z0-9_-]*):'
~~~

~~~text git diff -U1 compose.yml
@@ -13,3 +13,3 @@ db
       TZ: UTC
-      LOG: info
+      LOG: debug
     restart: always
~~~

- النمط regex من النوع extended (زي [[grep -E]]). اللي بين القوسين هو اللي بيتطبع.
- نمط غلط بيوقّف الـ diff كله: [[fatal: Invalid regexp to look for hunk header]].

والعنوان ده مش للعرض بس. [[git diff -W]] بيوريك القسم كله حوالين التغيير، و [[git log -L :db:compose.yml]] بيوريك تاريخ القسم ده لوحده، و [[git grep -p]] بيكتب فوق كل نتيجة هي في أنهي قسم:

~~~text git grep -p 'limit = 5' routes.txt   (driver للـ routes)
routes.txt=[route /login]
routes.txt:limit = 5
~~~

---

## ٣. [[diff.<driver>.wordRegex]]: إيه هي الكلمة؟

[[git diff --word-diff]] بيقارن بالكلمة، والكلمة عنده أي حاجة بين مسافتين. في CSV مفيش مسافات:

~~~text git diff --word-diff items.csv
id,name,price
1,Pen,5
[-2,Book,40-]{+2,Book,45+}
3,Bag,200
~~~

مع [[diff.csv.wordRegex '[^,]+']] (أي حاجة مش فاصلة):

~~~text git diff --word-diff items.csv
id,name,price
1,Pen,5
2,Book,[-40-]{+45+}
3,Bag,200
~~~

وللأمر الواحد من غير driver: [[git diff --word-diff-regex='[^,]+']]، أو [[diff.wordRegex]] لكل الملفات. النمط [[.]] (أي حرف) بيقارن حرف حرف.

---

## ٤. [[diff.<driver>.textconv]]: حوّله لنص الأول

JSON مضغوط في سطر واحد. السعر اتغيّر من ٤٠ لـ ٤٥:

~~~text git diff data.min.json
-{"shop":"Nour","tax":0.14,"items":[{"id":1,"name":"Pen","price":5},{"id":2,"name":"Book","price":40}]}
\ No newline at end of file
+{"shop":"Nour","tax":0.14,"items":[{"id":1,"name":"Pen","price":5},{"id":2,"name":"Book","price":45}]}
\ No newline at end of file
~~~

سكربت صغير بيفرد الـ JSON:

~~~js json-pretty.mjs
import { readFileSync } from 'node:fs'
const text = readFileSync(process.argv[2], 'utf8')
try { console.log(JSON.stringify(JSON.parse(text), null, 2)) } catch { process.stdout.write(text) }
~~~

~~~bash
echo '*.min.json diff=json' >> .gitattributes
git config diff.json.textconv 'node ../json-pretty.mjs'
~~~

~~~diff git diff data.min.json
diff --git a/data.min.json b/data.min.json
index 58de551..15cd529 100644
--- a/data.min.json
+++ b/data.min.json
@@ -10,7 +10,7 @@
     {
       "id": 2,
       "name": "Book",
-      "price": 40
+      "price": 45
     }
   ]
 }
~~~

git بيكتب كل نسخة في ملف مؤقت، ويشغّل الأمر ومساره في الآخر، ويقارن اللي اتطبع. **الملف في الريبو متغيّرش.** ده للعرض بس.

### فين بيشتغل وفين لأ

| الأمر | بيستخدم textconv؟ |
|---|---|
| [[git diff]] و [[git show]] و [[git log -p]] و [[git blame]] | آه، لوحده من غير أي خيار |
| [[git grep]] و [[git cat-file]] و [[git show REV:FILE]] | لأ، إلا لو كتبت [[--textconv]] في الأمر نفسه |
| [[git diff --stat]] و [[git format-patch]] و [[git add -p]] | لأ. دي محتاجة الملف الحقيقي |

### الفخ: patch مبيتطبّقش

~~~text git diff data.min.json > x.patch; git apply --check -R x.patch
error: patch failed: data.min.json:10
error: data.min.json: patch does not apply
~~~

الـ patch بيتكلم عن السطر ١٠، والملف سطر واحد. لأي patch هتبعته: [[git diff --no-textconv --binary]]، أو [[git format-patch]] اللي مبيستخدمهوش أصلًا.

ولو السكربت نفسه وقع، الـ diff كله بيقف: [[fatal: unable to read files to diff]]. عشان كده فيه [[catch]] بيطبع الملف زي ما هو.

**بطيء؟** [[diff.<driver>.cachetextconv true]] بيخزّن الناتج في [[refs/notes/textconv/json]]، فـ [[git log -p]] تاني مرة يبقى أسرع.

---

## ٥. نص ولا binary؟ [[diff]] و [[-diff]] و [[diff.<driver>.binary]]

git بيقرر إن الملف binary لو لقى بايت صفر في أوله. تقدر تغلبه:

| في [[.gitattributes]] | المعنى |
|---|---|
| [[app.min.js -diff]] | اعتبره binary: [[Binary files differ]] بدل سطر طوله ٢٠٠ ألف حرف |
| [[odd.dat diff]] | ده نص، حتى لو فيه صفر |
| [[*.png binary]] | [[-diff]] و [[-merge]] و [[-text]] مع بعض |
| [[*.lock diff=lock]] ومعاها [[git config diff.lock.binary true]] | نفس [[-diff]]، بس قرار كل واحد على جهازه |

وعايز تشوفه مرة؟ [[git diff --text app.min.js]].

لاحظ إن [[-diff]] بيأثر على [[git diff --stat]] كمان ([[Bin 16 -> 16 bytes]])، وعلى مراجعة الـ PR في أي أداة بتستخدم git.

---

## ٦. [[diff.<driver>.command]] و [[diff.external]]: برنامج تاني يعرض

textconv بيدّي نص و git يقارن. هنا البرنامج بيستلم النسختين ويطبع اللي هو عايزه. git بيبعتله ٧ قيم:

~~~sh ext.sh
#!/bin/sh
# path old-file old-hex old-mode new-file new-hex new-mode
echo "== $1  ($__{3:-.} -> $__{6:-.})"
echo "old $(wc -c < "$2" | tr -d ' ') bytes, new $(wc -c < "$5" | tr -d ' ') bytes"
~~~

~~~text git config diff.size.command 'sh ../ext.sh'; git diff logo.bin
== logo.bin  (d35afd69bba823fb4f5a3009b84c34b54dc80fc2 -> 0000000000000000000000000000000000000000)
old 9 bytes, new 10 bytes
~~~

الهاش الجديد أصفار لأن النسخة دي على الديسك ولسه متخزنتش.

| الطريقة | على إيه |
|---|---|
| [[diff.<driver>.command]] | الملفات اللي ليها الـ driver ده بس |
| [[diff.external]] | كل الـ diffs. زي [[difft]] |
| [[GIT_EXTERNAL_DIFF]] | زيها، للأمر ده بس |
| [[git diff --no-ext-diff]] | اقفل كل ده. **اكتبها في أي سكربت بيقرا ناتج diff** |

[[git log -p]] و [[git show]] مبيستخدموش الأمر الخارجي غير لو قلت [[--ext-diff]]. ولو البرنامج رجّع رقم غير صفر، الـ diff بيقف: [[fatal: external diff died, stopping at logo.bin]]. أدوات زي [[diff]] نفسها بترجّع ١ لما تلاقي فرق، فلفّها في سكربت بيخلص بـ [[exit 0]].

---

## ٧. مين بيكسب، و [[core.attributesFile]]

من الأقوى للأضعف:

1. [[.git/info/attributes]]: ليك، في الريبو ده.
2. [[.gitattributes]] في نفس فولدر الملف، وبعده اللي فوقه.
3. [[core.attributesFile]]: ليك في كل المشاريع (أو [[~/.config/git/attributes]] من غير إعداد).

~~~bash
printf '*.md diff=markdown\n*.css diff=css\n*.py diff=python\n' > ~/.gitattributes_global
git config --global core.attributesFile ~/.gitattributes_global
~~~

### [[git check-attr]] و [[git check-attr --cached]]: أنهي قاعدة كسبت؟

~~~text git check-attr diff app.css routes.txt data.min.json app.min.js README.md
app.css: diff: css
routes.txt: diff: routes
data.min.json: diff: json
app.min.js: diff: unset
README.md: diff: unspecified
~~~

[[unset]] يعني حد كتب [[-diff]]. [[unspecified]] يعني محدش اتكلم عنه. و [[git check-attr --cached]] بيقرا [[.gitattributes]] من الـ index بدل الديسك، و [[--source=REV]] من أي commit.

وعكس [[.gitignore]]، الاستثناء بـ [[!]] مش موجود:

~~~text
warning: Negative patterns are ignored in git attributes
Use '\!' for literal leading exclamation.
~~~

بتلغي قاعدة بسطر بعدها: [[vendor.css !diff]] (الـ [[!]] على الـ attribute مش على الاسم).

---

## ٨. «شغال عندي»: إيه اللي بيتنقل

~~~text في clone جديد: check-attr، وبعده git config --get-regexp '^diff\.'، وبعده عدد سطور git diff
data.min.json: diff: json
9
~~~

القاعدة وصلت، والأمر لأ، والـ diff رجع عادي من غير أي تحذير. لو الريبو يقدر يحدد أمر يشتغل على جهازك، أي clone من حد غريب كان هيبقى تنفيذ كود. الحل سكربت setup في الريبو كل واحد يشغّله بإيده مرة، وده المشروع التالت في الوحدة.

## الخلاصة

| عايز | استخدم |
|---|---|
| اسم الدالة أو القسم جنب [[@@]] | driver مدمج، أو [[xfuncname]] |
| مقارنة بالخلية أو الرقم | [[wordRegex]] و [[--word-diff]] |
| ملف مش مقروء | [[textconv]]، والسكربت بتاعه في الريبو |
| عرض مختلف تمامًا | [[command]]، ومعاه [[--no-ext-diff]] في السكربتات |
| متورينيش الملف ده | [[-diff]] في [[.gitattributes]] |`,
          deep: {
            why: R`مراجعة الكود بتقف على إن الفرق يتقرا. ملف ترجمة مضغوط أو CSV فيه ألف سطر بيعدّي في الـ PR من غير ما حد يبصله، وده بالظبط المكان اللي الغلطة بتستخبى فيه. نص ساعة مرة واحدة بتخلي كل diff بعدها مفهوم.`,
            how: R`لكل ملف في الـ diff، git بيسأل الـ attributes عن [[diff]]. لو اسم، بيدوّر في الـ config على [[diff.NAME.*]]، وبعدين في المدمجين. لو فيه [[command]] بيسلّمه كل حاجة. لو فيه [[textconv]] بيشغّله على النسختين وياخد النص. وبعدها خوارزمية الـ diff العادية، وآخر خطوة [[xfuncname]]: بيمشي لفوق من أول سطر في الـ hunk لحد ما يلاقي سطر يطابق.`,
            when: R`الـ drivers المدمجة في أي مشروع، من أول يوم. [[textconv]] لملفات بتتراجع وهي مش نص (docx، و sqlite، وصور). [[-diff]] لكل اللي بيتولّد: [[*.min.js]] و lock files. و [[command]] نادر: لما شكل الـ diff نفسه مش مناسب، زي الجداول.`,
            mistakes: R`تبعت patch من diff عليه textconv. وتفتكر إن [[.gitattributes]] كفاية للفريق. و textconv بيطبع وقت أو مسار، فكل الملفات تبان متغيّرة. و [[diff.external]] في الـ global وعندك سكربتات بتقرا [[git diff]]. وتستخدم [[binary]] على SVG وهو نص.`,
          },
          ref: [
            { t: "git docs: gitattributes (Generating diff text)", url: "https://git-scm.com/docs/gitattributes#_generating_diff_text" },
            { t: "git docs: git-check-attr", url: "https://git-scm.com/docs/git-check-attr" },
            { t: "Pro Git: Git Attributes", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Attributes" },
          ],
          pre: ["git/.gitattributes", { to: "git/git diff --word-diff و -w و --color-moved", why: R`المقارنة بالكلمة قبل ما نغيّر معناها` }, { to: "git/git log -L و blame -w", why: R`[[-L :name:file]] بيستخدم نفس العناوين` }],
          practice: [
            { lvl: 'سريع', t: R`[[.gitattributes]] فيه بالترتيب: [[*.js diff=java]]، و [[*.min.js -diff]]، و [[vendor/** -diff]]، و [[vendor/keep.js diff]]. قول ناتج [[git check-attr diff]] على: [[a.js]] و [[a.min.js]] و [[vendor/x.js]] و [[vendor/keep.js]] و [[a.css]].`, done: R`خمس قيم، والأربع كلمات ([[java]] و [[set]] و [[unset]] و [[unspecified]]) ظهروا كلهم.`, sol: R`~~~text git check-attr diff a.js a.min.js vendor/x.js vendor/keep.js a.css
a.js: diff: java
a.min.js: diff: unset
vendor/x.js: diff: unset
vendor/keep.js: diff: set
a.css: diff: unspecified
~~~

آخر سطر يطابق هو اللي بيكسب. [[set]] معناها [[diff]] من غير اسم: «نص، بالقواعد العادية». و [[vendor/keep.js]] خد [[set]] مش [[java]]، لأن السطر الأخير بدّل القيمة كلها مش كمّل عليها.` },
            { lvl: 'تطبيق', t: R`ملف [[requests.http]] فيه طلبات، كل واحد بيبدأ بسطر زي [[### login]]، وتحته [[POST /login]] و headers. خلّي [[@@]] يقول اسم الطلب، وهات تاريخ طلب [[login]] لوحده بـ [[git log -L]].`, done: R`[[@@ ... @@ login]]، و [[git log -L :login:requests.http]] بيعرض الطلب ده بس.`, sol: R`~~~bash
echo '*.http diff=http' >> .gitattributes
git config diff.http.xfuncname '^### (.*)$'
git diff -U0 requests.http
git log --oneline -L :login:requests.http
~~~

- القوسين حوالين [[.*]] بس، فالـ [[###]] مش بيتطبع.
- [[-L :login:]] بياخد من العنوان لحد العنوان اللي بعده. من غير الـ driver، git دوّر بالقاعدة العامة، ومسك من سطر [[POST /login]] بس، فالـ log طلّع commit واحد وضاع منه اللي غيّر الـ header. مفيش أي خطأ يقولك.
- **الغلط الشائع:** النمط [[^### .*]] من غير قوسين. بيشتغل، بس بيطبع السطر كله.` },
            { lvl: 'تطبيق', t: R`شخّص: بعت لزميلك [[git diff > fix.patch]] لملف [[data.min.json]]، وهو بيقول [[patch does not apply]]. على جهازه وعلى جهازك نفس الـ commit. إيه السبب؟ وتبعتله إيه؟ واعمل alias ميوقعكش فيها تاني.`, done: R`[[git apply --check]] عدّى على الملف الجديد، والـ alias بيطلّع patch سليم حتى للصور.`, sol: R`افتح أول سطرين في الـ patch: [[@@ -10,7 +10,7 @@]]، والملف سطر واحد. الـ diff ده للنص اللي طلّعه [[textconv]].

~~~text git diff --no-textconv data.min.json > x.patch; git apply --check -R x.patch
(مفيش ناتج: عدّى)
~~~

~~~bash
git config --global alias.mkpatch "diff --no-textconv --no-ext-diff --no-color --binary"
git mkpatch > fix.patch
~~~

أربع حاجات ممكن تبوّظ patch، والـ alias قفلهم كلهم: textconv، وأمر خارجي، وألوان، وملف binary من غير محتواه.

ولو هتبعت commits كاملة، [[git format-patch]] بيعمل ده لوحده.` },
            { lvl: 'تطبيق', t: R`الفريق بيراجع PR فيه [[package-lock.json]] و [[dist/app.min.js]]، والـ diff ٩ آلاف سطر والتغيير الحقيقي ٤٠. اكتب القواعد، وقول الفرق بين [[-diff]] و [[linguist-generated]]، وإمتى تخبية lock file تبقى خطر.`, done: R`[[git diff --stat]] بيقول [[Bin]] على الملفين، وعندك سبب واحد تفتح فيه الـ lock file.`, sol: R`~~~text .gitattributes
*.min.js -diff linguist-generated
package-lock.json -diff linguist-generated
~~~

~~~text git diff --stat   (ملف min.js عليه -diff)
 app.min.js | Bin 16 -> 16 bytes
~~~

| | مين بيفهمها |
|---|---|
| [[-diff]] | git نفسه، على جهازك وفي أي أداة بتشغّله |
| [[linguist-generated]] | GitHub بس: بيطوي الملف في الـ PR (من وثائق GitHub) |

**إمتى خطر:** الـ lock file بيحدد كل باكدج هينزل ومنين. حد يقدر يغيّر فيه [[resolved]] لعنوان تاني ومحدش هيشوف. فلو الـ PR غيّر الـ lock **من غير** ما يغيّر [[package.json]]، افتحه: [[git diff --text package-lock.json]].` },
            { lvl: 'تحدي', t: R`اكتب [[csv-diff.mjs]] كـ [[diff.csv.command]]: أول عمود هو المفتاح. سطر اتغيّر يطبع الخلية اللي اتغيّرت بس، والجديد [[+]]، والمشال [[-]]. ولو ترتيب السطور اتغيّر بس، ميطبعش حاجة. وفي حالة ملف جديد أو ممسوح ميوقعش.`, done: R`السعر اتغيّر، وسطر اتضاف، وسطر اتشال، وسطرين اتبدّل ترتيبهم: تلات سطور ناتج بس.`, sol: R`~~~js csv-diff.mjs
// csv-diff.mjs: أمر diff.csv.command. git بيبعت: path old-file old-hex old-mode new-file new-hex new-mode
import { readFileSync } from 'node:fs'
const [path, oldFile, , , newFile] = process.argv.slice(2)
const read = f => {
  const [head, ...rows] = readFileSync(f, 'utf8').split(/\r?\n/).filter(Boolean).map(l => l.split(','))
  return { head: head ?? [], rows: new Map(rows.map(r => [r[0], r])) }      // أول عمود هو المفتاح
}
const a = read(oldFile), b = read(newFile)
console.log($__bt=== $__{path}$__bt)
for (const [id, row] of b.rows) {
  const old = a.rows.get(id)
  if (!old) console.log($__bt+ $__{id}: $__{row.slice(1).join(', ')}$__bt)
  else row.forEach((v, i) => { if (v !== old[i]) console.log($__bt~ $__{id}: $__{b.head[i]} $__{old[i]} -> $__{v}$__bt) })
}
for (const [id, row] of a.rows) if (!b.rows.has(id)) console.log($__bt- $__{id}: $__{row.slice(1).join(', ')}$__bt)
~~~

الـ diff العادي لنفس التعديل:

~~~text git diff -U0 items.csv
@@ -1,0 +2 @@ id,name,price
+2,Book,45
@@ -3,2 +4 @@ id,name,price
-2,Book,40
-3,Bag,200
+4,Cup,30
~~~

ومع الـ driver:

~~~text git diff items.csv
=== items.csv
~ 2: price 40 -> 45
+ 4: Cup, 30
- 3: Bag, 200
~~~

- **[[git config diff.csv.command 'node ../csv-diff.mjs']]** و [[*.csv diff=csv]].
- **الـ diff العادي** قال إن Book اتشال واتضاف، لأن السطر اتنقل فوق. ده مش اللي حصل في البيانات.
- **ملف جديد:** git بيبعت [[/dev/null]] (أو [[nul]] على ويندوز) مكان القديم، والقراءة منه فاضية، فـ [[head ?? []]] بتعدّي.
- **الحد:** [[split(',')]] مش هتفهم خلية فيها فاصلة بين علامتين. لبيانات حقيقية استخدم مكتبة CSV.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com
git init -q -b main r && cd r; git config core.autocrlf false
printf 'services:\n  api:\n    a: 1\n    b: 1\n  db:\n    a: 1\n    b: 1\n    c: 1\n    d: 1\n    log: x\n' > c.yml; printf 'k,v\n1,5\n' > i.csv; echo up > u.up; printf 'a\n' > m.min.js
printf 'c.yml diff=svc\n*.csv diff=csv\n*.up diff=up\n*.min.js -diff\n' > .gitattributes; git add .; git commit -qm one
sed 's/log: x/log: y/' c.yml > t; cat t > c.yml; rm t; printf 'k,v\n1,6\n' > i.csv; echo down > u.up; echo b > m.min.js
git config diff.svc.xfuncname '^  ([a-z]+):'; git diff -U0 c.yml | grep '^@@'
git config diff.csv.wordRegex '[^,]+'; git diff --word-diff i.csv | tail -n 1
printf '#!/bin/sh\ntr a-z A-Z < "$1"\n' > ../up.sh; git config diff.up.textconv 'sh ../up.sh'; git diff u.up | tail -n 2; git diff --no-textconv u.up | tail -n 1
git diff u.up > ../p; git apply --check -R ../p 2>/dev/null; echo "textconv patch=$?"
git diff m.min.js | tail -n 1
printf '#!/bin/sh\necho "ext $1"\n' > ../e.sh; GIT_EXTERNAL_DIFF='sh ../e.sh' git diff i.csv; GIT_EXTERNAL_DIFF='sh ../e.sh' git diff --no-ext-diff i.csv | tail -n 1
git clone -q . ../k; cd ../k; git check-attr diff u.up; git config --get diff.up.textconv; echo "config=$?"`, expect: [R`@@ db`, R`1,[-5-]{+6+}`, R`-UP`, R`+DOWN`, R`+down`, R`textconv patch=1`, R`Binary files a/m.min.js and b/m.min.js differ`, R`ext i.csv`, R`+1,6`, R`u.up: diff: up`, R`config=1`] },
          ],
        },

        {
          cmd: "filter.<driver>.clean و smudge و ident",
          title: "فلتر على باب الريبو: الملف يدخل نضيف ويطلع جاهز",
          learn: R`تكتب فلتر بينضّف الملف وقت [[git add]]، وفلتر بيجهّزه وقت الـ checkout، وتختبر إن الاتنين مبيخلّوش الملف يفضل [[M]]، وتعرف ليه ده مش مكان للأسرار.`,
          out: R`notebook بيتشغّل كل يوم وناتجه بيتغيّر، و [[git status]] نضيف لحد ما تغيّر الكود نفسه.`,
          desc: R`ملفات بتتغيّر لوحدها كل ما تشغّلها: ناتج Jupyter، وترتيب مفاتيح JSON، وتاريخ بيتكتب في الهيدر. كل commit فيه دوشة، وكل merge فيه conflict على حاجة محدش كتبها.

الفلتر برنامج git بيعدّي عليه الملف. [[clean]] وهو داخل الريبو، و [[smudge]] وهو طالع. اللي على جهازك والي في الريبو بيبقوا مختلفين، و git عارف إن ده عادي. ده اللي Git LFS مبني عليه. وهو كمان أسهل مكان تعمل فيه مشكلة لكل الفريق، فالدرس نصه تحذيرات.`,
          example: R`echo '*.ipynb filter=nbclean' >> .gitattributes
git config filter.nbclean.clean 'node ../nb-clean.mjs'
git config filter.nbclean.required true
git add --renormalize .
git cat-file --filters HEAD:src/api.js
git hash-object --no-filters src/api.js
git log --oneline --find-object=a5b899a`,
          lines: [
            R`اربط النوع ده بفلتر اسمه [[nbclean]]. ده بيتنقل مع الريبو.`,
            R`الأمر اللي بينضّف. بيقرا من stdin ويكتب على stdout. ده على جهازك بس.`,
            R`لو الفلتر وقع، ارفض الـ [[add]] بدل ما تدخّل الملف من غير تنضيف.`,
            R`عدّي كل الملفات المتتبّعة على الفلتر من جديد.`,
            R`الملف زي ما هينزل على الديسك، بعد الـ smudge.`,
            R`هاش الملف اللي على الديسك زي ما هو، من غير الـ clean.`,
            R`الـ commits اللي دخّلت أو شالت المحتوى ده بالظبط.`,
          ],
          try: R`اعمل فلتر [[clean]] لملف [[settings.json]] بيرتّب المفاتيح. غيّر الترتيب بإيدك من غير ما تغيّر أي قيمة، وشوف [[git status]] بعد [[git add]].`,
          sol: R`~~~js json-sort.mjs
let text = ''
for await (const chunk of process.stdin.setEncoding('utf8')) text += chunk
const sort = v => Array.isArray(v) ? v.map(sort) : v && typeof v === 'object'
  ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sort(v[k])])) : v
process.stdout.write(JSON.stringify(sort(JSON.parse(text)), null, 2) + '\n')
~~~

~~~bash
echo 'settings.json filter=jsonsort' >> .gitattributes
git config filter.jsonsort.clean 'node ../json-sort.mjs'
git add --renormalize . && git commit -m "chore: sorted settings"
echo '{"a":{"b":3,"y":2},"z":1}' > settings.json     # نفس القيم، ترتيب وشكل تاني
git add settings.json && git status -s               # فاضي
~~~

الملف على جهازك لسه سطر واحد، واللي في الريبو مترتّب ومفرود. مفيش فرق حقيقي، فمفيش commit.`,
          teach: R`## ١. [[filter.<driver>.clean]]: وهو داخل

notebook اتشغّل، فجواه رقم التشغيل والناتج:

~~~json sales.ipynb على الديسك (جزء)
   "cell_type": "code",
   "execution_count": 7,
   "metadata": {},
   "outputs": [
    {
     "output_type": "stream",
     "name": "stdout",
     "text": [
      "total: 120\n"
     ]
    }
   ],
   "source": [
~~~

كل تشغيل بيغيّر [[execution_count]] والناتج. فلتر بيفضّيهم:

~~~js nb-clean.mjs
// nb-clean.mjs: يشيل ناتج التشغيل من الـ notebook قبل ما يدخل الريبو
let text = ''
for await (const chunk of process.stdin.setEncoding('utf8')) text += chunk
const nb = JSON.parse(text)
for (const cell of nb.cells) if (cell.cell_type === 'code') { cell.outputs = []; cell.execution_count = null }
process.stdout.write(JSON.stringify(nb, null, 1) + '\n')
~~~

~~~bash
echo '*.ipynb filter=nbclean' > .gitattributes
git config filter.nbclean.clean 'node ../nb-clean.mjs'
git add .gitattributes sales.ipynb
~~~

~~~json git show :sales.ipynb   (اللي دخل الـ index، جزء)
   "cell_type": "code",
   "execution_count": null,
   "metadata": {},
   "outputs": [],
   "source": [
    "print(total)"
   ]
  }
 ],
~~~

الناتج اتشال من الريبو، ولسه موجود عندك على الديسك. شغّلته تاني فبقى [[total: 135]]:

~~~text git status -s; git diff --stat
(مفيش ناتج)
~~~

ولما غيّرت الكود نفسه، الـ diff بقى السطر ده بس:

~~~diff git diff -U0
-    "print(total)"
+    "print(total * 2)"
~~~

[[git status]] و [[git diff]] بيعدّوا الملف على الـ clean قبل ما يقارنوه.

---

## ٢. [[filter.<driver>.smudge]]: وهو طالع

العكس: الريبو فيه قيمة عامة، وجهازك محتاج قيمة محلية.

~~~sh host.sh
#!/bin/sh
# host.sh clean|smudge
case $1 in
  smudge) sed 's|__API__|http://localhost:3000|' ;;
  clean)  sed 's|http://localhost:3000|__API__|' ;;
esac
~~~

~~~bash
echo 'src/api.js filter=api' >> .gitattributes
git config filter.api.clean  'sh ../host.sh clean'
git config filter.api.smudge 'sh ../host.sh smudge'
~~~

~~~text cat src/api.js; git show HEAD:src/api.js
const API = "http://localhost:3000"
const API = "__API__"
~~~

| عايز تشوف | الأمر |
|---|---|
| اللي متخزّن | [[git cat-file -p HEAD:src/api.js]] |
| اللي هينزل على الديسك | [[git cat-file --filters HEAD:src/api.js]] |
| هاش الملف بعد الـ clean | [[git hash-object src/api.js]] |
| هاش الملف زي ما هو | [[git hash-object --no-filters src/api.js]] |

### الشرط: رايح جاي لازم يرجّع نفس الحاجة

غيّرت الـ smudge لبورت 4000 ونسيت الـ clean. الفلتر الجديد مبيأثرش على ملف موجود، لحد ما ينزل تاني:

~~~text rm src/api.js; git checkout -- src/api.js; cat src/api.js; git status -s
const API = "http://localhost:4000"
 M src/api.js
~~~

الملف [[M]] وإنت لسه منزّله حالًا، وهيفضل كده للأبد. الـ clean مش عارف يرجّع [[4000]] لـ [[__API__]]. القاعدتين:

- **[[clean]] مرتين = مرة.** لو الناتج بيتغيّر كل مرة (فيه وقت مثلًا)، الملف دايمًا متغيّر.
- **[[smudge]] وبعده [[clean]] = اللي في الريبو.**

وبصراحة: لو كل اللي محتاجه عنوان مختلف على جهازك، متغيّر بيئة أو ملف [[.env]] أبسط وأوضح من فلتر. الـ smudge بيستاهل لما الملف نفسه لازم يبقى شكله مختلف (زي LFS).

---

## ٣. الفلتر وقع. إيه اللي دخل الريبو؟

ملف مش JSON سليم:

~~~text git add bad.ipynb; git status -s bad.ipynb
error: external filter 'node ../nb-clean.mjs' failed 1
error: external filter 'node ../nb-clean.mjs' failed
A  bad.ipynb
~~~

شوف آخر سطر: الملف **اتضاف** من غير تنضيف. git اعتبر الفلتر تحسين، ولو وقع بيكمّل من غيره. مع [[filter.nbclean.required true]]:

~~~text نفس الأمر
error: external filter 'node ../nb-clean.mjs' failed
fatal: bad.ipynb: clean filter 'nbclean' failed
?? bad.ipynb
~~~

حطها مع أي فلتر بيشيل حاجة مش عايزها تدخل.

### والأخطر: زميلك معندوش الفلتر

[[.gitattributes]] وصله، و [[git config]] لأ:

~~~text في clone جديد: git add sales.ipynb وفيه ناتج "secret total: 999"، وبعدين git show :sales.ipynb | grep -c 999
1
~~~

دخل زي ما هو، من غير ولا كلمة. [[required]] مبتنفعش هنا، لأنها هي كمان config ومش عنده. فالحماية الحقيقية فحص في الـ CI: ارفض أي notebook في الريبو فيه [[outputs]] مش فاضية. والفلتر راحة ليك، مش ضمان.

---

## ٤. ليه ده مش مكان للأسرار

فكرة بتبان ذكية: clean بيبدّل الباسورد بنجوم.

~~~text git show HEAD:app.cfg; cat app.cfg
PASSWORD=***
PASSWORD=tok-lab-123
~~~

| اللي بيحصل | النتيجة |
|---|---|
| الملف نزل تاني (switch أو clone) | [[PASSWORD=***]] على الديسك. الباسورد ضاع من جهازك |
| زميل معندوش الفلتر | السر بيدخل الريبو |
| [[git -c filter.hide.clean= add app.cfg]] | السر بيدخل الريبو |

السر مكانه [[.env]] في الـ [[.gitignore]] من الأول، أو secrets manager. مش ملف متتبّع عليه فلتر.

---

## ٥. [[%f]]، والسرعة، و [[filter.<driver>.process]]

[[%f]] في الأمر بيتبدّل بمسار الملف. للرسايل والقرار بس: المحتوى بييجي من stdin دايمًا، لأن وقت الـ checkout الملف لسه مش على الديسك.

~~~text git config filter.log.clean 'sh ../say.sh clean %f'; git add ... 'my day.note'
clean: my day.note
~~~

الأمر بيتشغّل **مرة لكل ملف**. ٤٠ ملف notebook بفلتر Node خدوا حوالي ٥ ثواني على ويندوز وعلى Ubuntu، وأغلبها وقت فتح Node مش شغله.

عشان كده فيه [[filter.<driver>.process]]: برنامج واحد بيفضل شغال و git يكلّمه ببروتوكول ويبعتله كل الملفات. ده اللي Git LFS بيستخدمه. ⚠️ متكتبهوش بإيدك إلا لو فعلًا محتاجه: البروتوكول فيه مصافحة وأحجام بالبايت، وغلطة فيه بتوقّف الـ checkout كله. ولو متعرّف هو و [[clean]] مع بعض، [[process]] هو اللي بيشتغل. (الجزء ده من الوثائق، مكتبتش واحد هنا.)

---

## ٦. تضيف فلتر لريبو شغال

الملفات القديمة مش هتعدّي عليه لوحدها. نفس خطوة نهايات السطور:

~~~text git add --renormalize . ثم git status -s، وبعدها git show :settings.json
A  .gitattributes
M  settings.json
{
  "a": {
    "b": 3,
    "y": 2
  },
  "z": 1
}
~~~

اعملها في commit لوحده، وقول للفريق.

---

## ٧. [[ident]]: رقم النسخة جوه الملف

فلتر جاهز صغير. [[src/v.js ident]] في [[.gitattributes]]، والملف فيه [[$Id$]]:

~~~text rm src/v.js; git checkout -- src/v.js; head -1 src/v.js; git show HEAD:src/v.js | head -1
// $Id: a5b899a226d5ecd99cff5f01ba138f7adf3d38a5 $
// $Id$
~~~

الرقم ده هاش **محتوى الملف** (blob)، مش رقم الـ commit. وبيتكتب وقت ما الملف ينزل بس: لو عدّلت وعملت commit، السطر عندك لسه بالقديم لحد checkout تاني.

فايدته: ملف لوحده على سيرفر ومش عارف من أنهي نسخة. [[git log --find-object]] بيقولك. لو اللي عايزه رقم الإصدار، [[export-subst]] في درس [[git archive]] أنسب.

## الخلاصة

- [[clean]] للحاجات اللي بتتغيّر لوحدها. [[smudge]] نادر.
- اختبر: مرتين = مرة، ورايح جاي = نفسه.
- [[required true]] دايمًا، ومعاها فحص في الـ CI.
- أسرار؟ لأ.`,
          deep: {
            why: R`الدوشة في الـ diff ليها تمن: المراجع بيبطّل يقرا، والـ conflicts بتيجي على سطور محدش كتبها. لو فيه شكل «قياسي» للملف، الأحسن إن الآلة تفرضه عند الباب بدل ما تعتمد إن كل واحد يفتكر ينضّف.`,
            how: R`وقت [[add]]، git بيقرا الملف، ويعدّيه على [[clean]]، وبعده تحويل نهايات السطور و [[ident]]، ويحسب الهاش على الناتج. وقت [[checkout]] العكس بالترتيب: [[ident]]، ونهايات السطور، وبعدهم [[smudge]]. والمقارنة في [[git status]] بتعمل نفس مشوار الـ [[add]] لو وقت الملف أو حجمه اتغيّر، وعشان كده فلتر بطيء بيبطّأ [[status]] كمان.`,
            when: R`notebooks، وملفات إعدادات برامج بترتّب المفاتيح على مزاجها، وملفات مشروع IDE. ومعاها فحص في الـ CI. ولو الملف ينفع يبقى مش متتبّع أصلًا، ده أحسن من أي فلتر.`,
            mistakes: R`فلتر بيكتب تاريخ. و clean من غير [[required]]. وتعتمد عليه يشيل أسرار. و smudge بيحمّل حاجة من النت فالـ checkout يقف من غير نت. وأمر في الـ config بمسار على جهازك وتستغرب إنه مش شغال عند غيرك.`,
          },
          ref: [
            { t: "git docs: gitattributes (filter و ident)", url: "https://git-scm.com/docs/gitattributes#_filter" },
            { t: "Pro Git: Keyword Expansion", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Attributes" },
            { t: "git docs: git-config (filter.*)", url: "https://git-scm.com/docs/git-config" },
          ],
          pre: ["git/.gitattributes", "git/diff.<driver>.textconv و xfuncname و wordRegex", { to: "git/submodule و lfs", why: R`LFS فلتر من النوع ده` }],
          practice: [
            { lvl: 'سريع', t: R`جاوب: (١) أنهي فلتر بيشتغل في [[git add]]؟ (٢) وفي [[git switch]]؟ (٣) في [[git diff]] من غير [[--cached]]؟ (٤) عملت [[git config filter.x.smudge ...]] وملفاتك متغيّرتش، ليه؟ (٥) [[$Id$]] بيتبدّل برقم إيه؟`, done: R`خمس إجابات، والتالتة فيها اسم الفلتر الصح.`, sol: R`1. [[clean]].
2. [[smudge]]، على الملفات اللي بتفرق بين الفرعين بس.
3. [[clean]] على نسخة الديسك، عشان تتقارن باللي في الـ index.
4. الفلتر بيشتغل لما الملف ينزل. الموجودين مينزلوش تاني لوحدهم: [[rm FILE && git checkout -- FILE]].
5. هاش محتوى الملف (blob). مش الـ commit.` },
            { lvl: 'تطبيق', t: R`شخّص: الفريق عنده فلتر notebooks من شهر، والنهارده لقيت في [[main]] notebook فيه بيانات عملاء في الـ outputs. [[.gitattributes]] سليم. اثبت السبب بأمرين على جهاز اللي عمل الـ commit، وقول الحماية اللي كانت هتمنعه، ومينفعش تبقى على جهاز حد.`, done: R`الأمرين بيورّوا إن القاعدة موجودة والأمر لأ، وعندك فحص بيرجّع ١ لو فيه outputs.`, sol: R`~~~bash
git check-attr filter sales.ipynb          # sales.ipynb: filter: nbclean
git config filter.nbclean.clean            # فاضي، رقم الخروج 1
~~~

القاعدة اتنقلت مع الـ clone، والأمر لأ. و git مبيحذّرش من فلتر متكتوب ومش متعرّف.

الفحص في الـ CI:

~~~js check-notebooks.mjs
import { execFileSync } from 'node:child_process'
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1e9 })
const dirty = git('ls-files', '-z', '*.ipynb').split('\0').filter(Boolean)
  .filter(f => JSON.parse(git('show', ':' + f)).cells.some(c => c.outputs?.length))
dirty.forEach(f => console.log('✗ فيه ناتج تشغيل: ' + f))
process.exit(dirty.length ? 1 : 0)
~~~

بيقرا من الـ index ([[:FILE]])، يعني اللي هيترفع فعلًا. وبما إن فيه بيانات عملاء دخلت: شيلها في commit جديد **مش كفاية**، هي في التاريخ. ده حادث أمني بإجراءاته.` },
            { lvl: 'تطبيق', t: R`ملف على السيرفر اسمه [[v.js]] أول سطر فيه [[// $Id: a5b899a2... $]]، ومحدش عارف اترفع إمتى. اعرف من الريبو أنهي commit دخّل النسخة دي، وأنهي commit بدّلها.`, done: R`أمر واحد بيطلّع الـ commitين.`, sol: R`~~~bash
id=$(sed -n 's/.*$Id: \([0-9a-f]*\) \$.*/\1/p' deployed.js)
git log --oneline --find-object=$id
~~~

~~~text
025ce0f feat: v2
3de466a feat: v1
~~~

[[--find-object]] بيطلّع أي commit **غيّر عدد مرات ظهور** المحتوى ده: واحد دخّله (v1) وواحد بدّله (v2). فالسيرفر عليه نسخة v1، قبل [[025ce0f]].

ولو مفيش [[$Id$]] في الملف أصلًا، نفس الفكرة بتنفع لو نهايات سطوره متغيّرتش: [[git hash-object deployed.js]] وخد الهاش.` },
            { lvl: 'تطبيق', t: R`صلّح: فلتر [[stamp]] بيزوّد سطر فيه الوقت وقت الـ clean «عشان نعرف اتعمله add إمتى»، ومن ساعتها [[README.md]] دايمًا [[M]]. ليه؟ وإيه البديل اللي بيدّي المعلومة من غير فلتر؟`, done: R`عارف أنهي قاعدة من الاتنين اتكسرت، والبديل أمر واحد.`, sol: R`[[clean]] مرتين مش زي مرة: كل مقارنة بتطلّع وقت جديد، فالهاش عمره ما يطابق اللي في الـ index.

~~~text bash filter-test.sh stamp README.md
✗ clean بيغيّر كل مرة: الملف هيفضل M
✗ الرحلة بتغيّر الملف: كل checkout هيطلع M
~~~

البديل: المعلومة موجودة في git أصلًا.

~~~bash
git log -1 --format=%cI -- README.md
~~~

ولو لازم جوه الملف اللي بيتوزّع: [[export-subst]] بيكتبها وقت [[git archive]]، على نسخة التوزيع بس، فالريبو ميتأثرش.` },
            { lvl: 'تحدي', t: R`سكربت [[filter-test.sh <driver> <file>]] بيختبر القاعدتين على أي فلتر متعرّف، من غير ما يلمس الـ index ولا الملف. وجرّبه على تلات فلاتر: سليم، وواحد بيكتب وقت، وواحد [[smudge]] بتاعه مالوش عكس.`, done: R`السليم ✓✓ ورقم خروج ٠، والتاني ✗✗، والتالت ✓ ثم ✗.`, sol: R`~~~bash filter-test.sh
#!/usr/bin/env bash
# filter-test.sh <driver> <file>: الـ filter آمن لو تكراره مبيغيّرش حاجة، والرحلة رايح جاي بترجّع نفس اللي في الريبو
clean=$(git config "filter.$1.clean" || echo cat) smudge=$(git config "filter.$1.smudge" || echo cat)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
sh -c "$clean"  < "$2"         > "$tmp/once"  || { echo "✗ clean وقع"; exit 1; }
sh -c "$clean"  < "$tmp/once"  > "$tmp/twice"
sh -c "$smudge" < "$tmp/once"  > "$tmp/out"   || { echo "✗ smudge وقع"; exit 1; }
sh -c "$clean"  < "$tmp/out"   > "$tmp/trip"
bad=0
cmp -s "$tmp/once" "$tmp/twice" && echo "✓ clean مرتين = مرة" || { echo "✗ clean بيغيّر كل مرة: الملف هيفضل M"; bad=1; }
cmp -s "$tmp/once" "$tmp/trip"  && echo "✓ smudge وبعده clean = نفس اللي في الريبو" || { echo "✗ الرحلة بتغيّر الملف: كل checkout هيطلع M"; bad=1; }
exit $bad
~~~

~~~text bash filter-test.sh jsonsort settings.json
✓ clean مرتين = مرة
✓ smudge وبعده clean = نفس اللي في الريبو
~~~

~~~text bash filter-test.sh half README.md   (smudge بيكبّر كلمة، و clean هو cat)
✓ clean مرتين = مرة
✗ الرحلة بتغيّر الملف: كل checkout هيطلع M
~~~

- **[[|| echo cat]]:** فلتر من غير smudge عادي، ومعناه «عدّي زي ما هو».
- **[[cmp -s]] مش [[diff]]:** مقارنة بايت بايت، وسطر ناقص في الآخر يتعد فرق.
- **ملف واحد مش كفاية:** جرّبه على ملف فاضي، وملف عربي، وملف من غير سطر جديد في آخره. [[json-sort]] مثلًا بيقع على الفاضي، وعشان كده [[required]] مهمة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com
git init -q -b main r && cd r; git config core.autocrlf false
echo '*.cfg filter=up' > .gitattributes; git config filter.up.clean 'sed s/LOCAL/SHARED/'; git config filter.up.smudge 'sed s/SHARED/LOCAL/'
echo host=LOCAL > a.cfg; git add .; git commit -qm one; git show HEAD:a.cfg; cat a.cfg; git status -s | wc -l | tr -d ' '
rm a.cfg; git checkout -q -- a.cfg; echo "out: $(cat a.cfg)"; git cat-file --filters HEAD:a.cfg
git config filter.up.clean false; echo host=X > a.cfg; git add a.cfg 2>/dev/null; echo "soft=$? $(git show :a.cfg)"
git config filter.up.required true; echo host=Y > a.cfg; git add a.cfg 2>/dev/null; echo "hard=$? $(git show :a.cfg)"
git clone -q . ../k; cd ../k; echo host=LOCAL > a.cfg; git add a.cfg; echo "mate: $(git show :a.cfg)"
printf '// $Id$\n' > v.js; echo 'v.js ident' >> .gitattributes; git add .; git commit -qm two; rm v.js; git checkout -q -- v.js; [ "$(cat v.js)" = "// \$Id: $(git rev-parse HEAD:v.js) \$" ] && echo ident-ok`, expect: [R`host=SHARED`, R`out: host=LOCAL`, R`soft=0 host=X`, R`hard=128 host=X`, R`mate: host=LOCAL`, R`ident-ok`] },
          ],
        },

        {
          cmd: "git archive و export-ignore و export-subst",
          title: "ابعت نسخة نضيفة: ZIP من الـ commit مش من فولدرك",
          learn: R`تطلّع أرشيف فيه ملفات نسخة معينة بس، من غير [[.git]] ولا [[.env]] ولا اختبارات، ومكتوب جواه رقم الإصدار، وبنفس الـ checksum على أي جهاز.`,
          out: R`[[git archive --format=zip --prefix=shop-1.0.0/ -o shop.zip v1.0.0]] بيطلّع نفس الملف النهارده وبعد سنة.`,
          desc: R`العميل عايز نسخة، أو الاستضافة بتاخد ZIP. تضغط الفولدر بإيدك؟ هتلاقي جواه [[.git]] (تاريخ المشروع كله)، و [[.env]]، و [[node_modules]]، وتعديل لسه نص نص.

[[git archive]] بيطلّع ملفات من **commit**، مش من فولدرك. فاللي مش متتبّع مستحيل يدخل، والناتج بتاع [[v1.0.0]] هو هو مهما كان شكل جهازك دلوقتي. وبسطرين في [[.gitattributes]] بتشيل الاختبارات وتكتب رقم النسخة جواه.`,
          example: R`git archive --format=zip --prefix=shop-1.0.0/ --output=../shop-1.0.0.zip v1.0.0
git archive -o ../src.tar.gz HEAD src
echo 'tests/ export-ignore' >> .gitattributes
echo 'VERSION export-subst' >> .gitattributes
git archive --prefix=shop/dist/ --add-file=dist/app.js --prefix=shop/ -o ../b.tar HEAD
git archive HEAD | git get-tar-commit-id
git check-attr --cached export-ignore README.md`,
          lines: [
            R`ZIP من الـ tag، وكل الملفات جوه فولدر [[shop-1.0.0]].`,
            R`فولدر [[src]] بس. ومن الامتداد عرف إن الشكل tar.gz.`,
            R`متحطّش الاختبارات في أي أرشيف.`,
            R`بدّل [[$Format:...$]] جوه الملف ده بمعلومات الـ commit.`,
            R`زوّد ملف مبني مش متتبّع، جوه [[dist/]].`,
            R`الأرشيف ده من أنهي commit؟`,
            R`أنهي قاعدة على الملف، زي ما هي في الـ index.`,
          ],
          try: R`في ريبو فيه [[tests/]] و [[.env]] متخبّي و README، اعمل ZIP من HEAD من غير الاختبارات ولا ملفات الإعداد بتاعة git، وافتح القايمة وتأكد.`,
          sol: R`~~~bash
printf '%s\n' 'tests/ export-ignore' '.gitattributes export-ignore' '.gitignore export-ignore' >> .gitattributes
git add .gitattributes && git commit -m "chore: keep tests out of archives"
git archive --format=zip --prefix=shop/ -o ../shop.zip HEAD
git archive HEAD | tar -tf -
~~~

الـ commit قبل الـ archive مش اختياري: القواعد بتتقرا من الـ commit اللي بتأرشفه، مش من فولدرك. و [[.env]] مش محتاج قاعدة، هو أصلًا مش في أي commit.`,
          teach: R`## ١. أول ZIP: [[git archive --format]] و [[git archive --prefix]] و [[git archive --output]]

~~~bash
git archive --format=zip --prefix=shop-1.0.0/ --output=../shop-1.0.0.zip v1.0.0
~~~

~~~text اللي جواه
shop-1.0.0/
shop-1.0.0/README.md
shop-1.0.0/src/
shop-1.0.0/src/cart.js
shop-1.0.0/src/coupon.js
~~~

| الجزء | بيعمل إيه |
|---|---|
| [[git archive --format=zip]] | الشكل. الموجود: [[tar]] و [[tgz]] و [[tar.gz]] و [[zip]] ([[git archive --list]]) |
| [[git archive --output=FILE]] أو [[-o]] | اكتب في ملف. من غيرها بيطلع على الشاشة، فينفع pipe |
| [[git archive --prefix=shop-1.0.0/]] | حط كل حاجة جوه فولدر. **الـ [[/]] في الآخر لازمة**، من غيرها الاسم بيتلزق في أسامي الملفات |
| [[v1.0.0]] | أي commit أو tag أو فرع |
| [[src]] بعده | جزء من المشروع بس |

مع [[-o]] من غير [[--format]] الشكل بييجي من الامتداد. وامتداد غريب بيطلّع tar من غير ما يقول: [[-o a.rar]] بيعمل ملف tar اسمه rar.

**بتشوف المحتوى إزاي؟** على Ubuntu [[unzip -l]]. في Git Bash مفيش [[unzip]]، و [[tar]] بتاعه مبيفهمش ZIP، لكن [[tar.exe]] بتاع ويندوز بيفهمه. والأسهل على أي نظام إنك تراجع نسخة tar من نفس الـ commit: [[git archive HEAD | tar -tf -]].

⚠️ لو وقفت في فولدر فرعي، هياخد الفولدر ده بس:

~~~text cd src; git archive HEAD | tar -tf -
coupon.js
price.js
search.js
~~~

---

## ٢. اللي على جهازك ومعملتلوش commit

مش هيدخل. عدّلت README وزوّدت [[new.txt]] من غير commit:

~~~text آخر سطر في README جوه الأرشيف، وعدد مرات ظهور new.txt
Coupons: SAVE10 gives 10% off.
0
~~~

وده المطلوب في أغلب الوقت. لو فعلًا عايز تبعت شغل لسه مش commit:

| عايز | الأمر |
|---|---|
| اللي في الـ index | [[git archive $(git write-tree)]] |
| كل التعديلات على الملفات المتتبّعة | [[git archive $(git stash create)]] (مبيلمسش الـ stash بتاعك) |

---

## ٣. ملفات زيادة: [[git archive --add-file]]

البناء ([[dist/app.js]]) مش متتبّع، والعميل محتاجه:

~~~text git archive --prefix=shop/dist/ --add-file=dist/app.js --prefix=shop/ -o ../b.tar HEAD; tar -tf ../b.tar
shop/
shop/.gitignore
shop/README.md
shop/src/
shop/src/coupon.js
shop/src/price.js
shop/src/search.js
shop/dist/app.js
~~~

[[--add-file]] بياخد اسم الملف بس من غير فولدره، وبيحطه تحت آخر [[--prefix]] **قبله**. عشان كده فيه اتنين [[--prefix]]: الأول للملف، والأخير لباقي الريبو.

و [[git archive --add-virtual-file=shop/VERSION:1.0.0]] بيزوّد ملف من كلام كاتبه في الأمر، من غير ما يبقى موجود على الديسك.

---

## ٤. [[export-ignore]]: متبعتش ده

~~~text .gitattributes
tests/ export-ignore
.github/ export-ignore
.gitattributes export-ignore
.gitignore export-ignore
VERSION export-subst
~~~

تلات حاجات بيلخبطوا:

**لازم commit.** القاعدة بتتقرا من الـ commit اللي بتأرشفه. عايز تجرّب قبلها؟ [[--worktree-attributes]]:

~~~text كام مرة README ظاهر: من غيرها، وبعدين بيها (والقاعدة لسه مش commit)
1
0
~~~

**[[git check-attr]] بيقرا الديسك.** عشان تشوف اللي هيتنفّذ: [[git check-attr --cached]] للي في الـ index، و [[--source=HEAD]] للي في الـ commit:

~~~text git check-attr export-ignore README.md، ثم --cached، ثم --source=HEAD
README.md: export-ignore: set
README.md: export-ignore: unspecified
tests/: export-ignore: set
README.md: export-ignore: unspecified
~~~

**[[tests/]] على الفولدر مش على ملفاته.** [[git check-attr export-ignore tests/a.test.js]] هيقول [[unspecified]]، والملف مع ذلك مش هيدخل، لأن فولدره اتشال.

⚠️ [[export-ignore]] مش حماية. الملف لسه في الريبو لأي حد يعمله clone.

---

## ٥. [[export-subst]]: رقم النسخة جوه الأرشيف

ملف [[VERSION]] متتبّع:

~~~text VERSION في الريبو
commit: $Format:%H$
date: $Format:%cs$
ref: $Format:%D$
describe: $Format:%(describe)$
~~~

~~~text git archive v1.1.0 | tar -xOf - VERSION
commit: 97d63cdea94a42c7d3ae6c6a8442683f93d64707
date: 2026-12-20
ref: HEAD -> main, tag: v1.1.0
describe: v1.1.0
~~~

- نفس رموز [[git log --format]]. الملف عندك بيفضل زي ما هو: التبديل جوه الأرشيف بس.
- [[%(describe)]] محتاج annotated tag. للـ lightweight: [[%(describe:tags)]]. و git بيبدّل **واحدة بس** منه في الأرشيف كله، والباقي بيطلع [[%(describe)]] زي ما هو.
- محتاج **commit**: لو أديته tree ([[HEAD^{tree}]] أو [[git write-tree]]) النص بيفضل [[$Format:%H$]] زي ما هو.

والأرشيف نفسه شايل رقم الـ commit حتى من غير ده:

~~~text git archive v1.0.0 | git get-tar-commit-id
01e8f5785e95f6c95c6ba9ee646f3da444e424f7
~~~

في tar بس. في ZIP مكتوب في التعليق: [[unzip -z file.zip]].

---

## ٦. نفس الـ checksum على كل جهاز

بتنشر [[sha256]] جنب الملف عشان أي حد يتأكد. على جهازك نفس الأمر مرتين بيدّي نفس الرقم. بين جهازين فيه حاجتين بيغيّروه:

**نهايات السطور.** [[git archive]] بيعدّي الملفات على تحويل السطور كأنها نازلة على الديسك. ويندوز بـ [[core.autocrlf=true]] بيطلّع أرشيف فيه CRLF:

~~~text autocrlf=true، وبعده autocrlf=false
a1cb6f0092e366f9ae71a5b5bf2caae849dbca057dc5b87cf6fc83f9f7f0e21a  -
3d295a3382b66501086510f910e628e2bad30a132d85f7cef76536cf6ec2e8ba  -
~~~

وبعد [[* text=auto eol=lf]] في [[.gitattributes]] الرقمين بقوا واحد.

**التوقيت، في ZIP بس.** ZIP بيخزّن الساعة المحلية:

~~~text التوقيت، ثم أول الـ checksum بتاع zip، ثم بتاع tar
UTC 1eb9b8534a1c4ed1 ae4fbf7da232495e
EET-2 cea846f436f08e1d ae4fbf7da232495e
JST-9 aa9bfaa98605a9de ae4fbf7da232495e
~~~

الوصفة الثابتة، ونفس السطر طلّع نفس الرقم على Windows و Ubuntu:

~~~bash
TZ=UTC git -c core.autocrlf=false archive --format=zip --prefix=shop-1.0.0/ v1.0.0 > shop-1.0.0.zip
~~~

ولو بتأرشف tree مش commit، وقت الملفات هو «دلوقتي» فالرقم بيتغيّر كل ثانية. ثبّته بـ [[--mtime]].

⚠️ والضغط نفسه ممكن يختلف بين إصدارات git. مشاريع كتير وقعت لما GitHub غيّر طريقة الضغط في أرشيفات «Source code» فالـ checksums اتغيّرت (من مدونة GitHub، ٢٠٢٣). ارفع الملف بتاعك في الـ Release وانشر الـ checksum بتاعه هو.

---

## ٧. من ريبو بعيد، وأشكال تانية

[[git archive --remote=URL v1.0.0]] بيجيب الأرشيف من غير clone. شغّال على ريبو على الديسك أو SSH، لو السيرفر سامح. وبياخد أسامي فروع و tags بس، مش أرقام commits: [[no such ref: 4e73edf]]. وGitHub رافضه:

~~~text
fatal: git archive: expected ACK/NAK, got a flush packet
~~~

(git 2.43 بيقول [[operation not supported by protocol]] من غير ما يحاول.) هناك نزّل الأرشيف من اللينك: [[/archive/refs/tags/v1.0.0.tar.gz]].

وعايز شكل مش موجود؟ [[git config tar.tar.xz.command 'xz -c']] وبعدها [[-o app.tar.xz]] بتشتغل.

## الخلاصة

| المشكلة | الحل |
|---|---|
| الاختبارات بتوصل للعميل | [[export-ignore]] وبعده commit |
| مش عارف العميل معاه أنهي نسخة | [[export-subst]] و [[%(describe)]] |
| ملف مبني ناقص | [[--add-file]] قبلها [[--prefix]] |
| checksum مختلف | [[TZ=UTC]] و [[eol=lf]] |`,
          deep: {
            why: R`تسليم من فولدرك بيعتمد إن فولدرك نضيف، وعمره ما بيبقى نضيف. أرشيف من tag معناه إن أي مشكلة عند العميل تقدر ترجع لها بالظبط، وإن سر في [[.env]] مستحيل يخرج بالغلط من السكة دي.`,
            how: R`git بيقرا شجرة الـ commit، وكل ملف يشوف الـ attributes بتاعته من نفس الشجرة: [[export-ignore]] يتخطاه، و [[export-subst]] يبدّل جواه، وبعدين تحويل السطور و [[smudge]]، ويكتبه في tar أو zip بوقت الـ commit. وقت الـ commit مش وقت جهازك هو اللي بيخلي الناتج ثابت.`,
            when: R`ZIP لاستضافة مشتركة، وتسليم عميل، وإضافة WordPress، ونسخة كود للمراجعة. لو الاستضافة فيها git، [[git pull]] أحسن. ولو بتنشر باكدج npm، [[npm pack]] ليه قواعده ([[files]] في [[package.json]]) ومبيقراش [[export-ignore]].`,
            mistakes: R`تكتب [[export-ignore]] من غير commit. وتنسى الـ [[/]] في [[--prefix]]. وتشغّله من فولدر فرعي. وتحط [[vendor/]] في export-ignore والعميل محتاجه. وتقارن checksum ZIP بين جهازين من غير [[TZ=UTC]].`,
          },
          ref: [
            { t: "git docs: git-archive", url: "https://git-scm.com/docs/git-archive" },
            { t: "git docs: gitattributes (Creating an archive)", url: "https://git-scm.com/docs/gitattributes#_creating_an_archive" },
            { t: "Pro Git: Exporting Your Repository", url: "https://git-scm.com/book/en/v2/Customizing-Git-Git-Attributes" },
          ],
          pre: ["git/git tag -l و -d و --sort و describe", "git/.gitattributes", { to: "git/core.autocrlf و fileMode و ignoreCase و longPaths", why: R`ليه نفس الملف بايتاته بتختلف بين جهازين` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الأمر: (١) ZIP من [[v2.0.0]] جوه فولدر [[app/]]. (٢) tar.gz لفولدر [[docs]] بس من [[main]]. (٣) اطبع [[README.md]] زي ما هو جوه أرشيف HEAD من غير ما تعمل ملف. (٤) أرشيف جالك tar، من أنهي commit؟`, done: R`أربع أوامر، والأول فيه الـ [[/]] بتاعة الـ prefix.`, sol: R`~~~bash
git archive --format=zip --prefix=app/ -o ../app.zip v2.0.0
git archive -o ../docs.tar.gz main docs
git archive HEAD README.md | tar -xOf - README.md
git get-tar-commit-id < app.tar
~~~

الأخير بيقرا الهيدر بس، فبيشتغل من غير ما تبقى جوه ريبو. و tar.gz تفكّه الأول: [[gzip -dc app.tar.gz | git get-tar-commit-id]].` },
            { lvl: 'سريع', t: R`توقّع: عندك [[.env]] متخبّي، و [[wip.txt]] معموله [[git add]] بس، وتعديل في README من غير add. إيه من التلاتة بيدخل في: [[git archive HEAD]]، و [[git archive $(git write-tree)]]، و [[git archive $(git stash create)]]؟`, done: R`جدول ٣×٣، و [[.env]] مدخلش في ولا واحد.`, sol: R`| | [[HEAD]] | [[write-tree]] | [[stash create]] |
|---|---|---|---|
| [[.env]] | لأ | لأ | لأ |
| [[wip.txt]] (في الـ index) | لأ | آه | آه |
| تعديل README من غير add | لأ | لأ | آه |

~~~text wip.txt في HEAD، وبعده في write-tree
0
1
~~~

[[stash create]] بيعمل commit من الحالة الحالية ويطبع رقمه، من غير ما يغيّر ملفاتك ولا قايمة الـ stash. وملفات untracked مبتدخلش فيه.` },
            { lvl: 'تطبيق', t: R`شخّص: نفس الـ tag، إنت على ويندوز وزميلك على Linux، ونفس الأمر [[git archive --format=zip v1.0.0 | sha256sum]] بيطلّع رقمين. فيه سببين محتملين. اعرف أنهي فيهم بأمرين، وحلهم الاتنين.`, done: R`tar قسم لك المشكلة نصين، والسطر الأخير بيطلّع نفس الرقم على الجهازين.`, sol: R`**الأمر الأول: قارن tar بدل zip.** tar مبيتأثرش بالتوقيت. لو الرقمين بقوا واحد، السبب التوقيت بس.

**الأمر التاني:** [[git archive v1.0.0 README.md | tar -xOf - README.md | od -c | head -1]] على الجهازين. لو فيه [[\r \n]] عند واحد، السبب [[core.autocrlf]]:

~~~text autocrlf=true
0000000   #       s   h   o   p  \r  \n   C   o   u   p   o   n   s   :
~~~

الحل الدايم: [[* text=auto eol=lf]] في [[.gitattributes]]. لكن tag قديم مفيهوش السطر ده، فالأمر نفسه لازم يقفلها:

~~~bash
TZ=UTC git -c core.autocrlf=false -c core.eol=lf archive --format=zip v1.0.0 | sha256sum
~~~` },
            { lvl: 'تطبيق', t: R`اكتب [[version.sh]] بيطبع رقم النسخة في الحالتين: جوه الريبو (من [[git describe]]، ومعاها [[-dirty]] لو فيه تعديل)، وجوه ZIP متفكوك مفيهوش [[.git]].`, done: R`[[v1.1.0]] من الريبو ومن الأرشيف، و [[v1.1.0-dirty]] بعد تعديل.`, sol: R`~~~sh version.sh
#!/bin/sh
# version.sh: رقم النسخة سواء جوه ريبو، أو من ZIP مفيهوش .git
cd "$(dirname "$0")" || exit 1
v=$(cat VERSION)
case $v in
  *Format:*) git describe --tags --always --dirty 2>/dev/null || echo unknown ;;   # متبدلش: إحنا جوه الريبو
  *) echo "$v" ;;                                                                 # git archive بدّله
esac
~~~

[[VERSION]] فيه سطر واحد [[$Format:%(describe)$]]، وعليه [[export-subst]].

~~~text جوه الريبو، وبعد تعديل
v1.1.0
v1.1.0-dirty
~~~

~~~text من أرشيف متفكوك
v1.1.0
~~~

- **الفكرة:** لو النص لسه فيه [[Format:]] يبقى محدش أرشفه، فإحنا جوه الريبو.
- **[[cd "$(dirname "$0")"]]:** من غيرها، سكربت متفكوك جوه ريبو تاني كان هيقرا ملف غلط.
- **git مشروع git نفسه** بيعمل كده في [[GIT-VERSION-GEN]].` },
            { lvl: 'تحدي', t: R`استضافة مشتركة من غير git، والموقع ٢ جيجا والتحديث ٦ ملفات. اكتب [[changed-zip.sh <from> <to>]]: ZIP بالملفات اللي اتغيّرت بين النسختين بس، زي ما هي في [[to]]، وجواه [[DELETED.txt]] بقايمة اللي لازم يتمسح من السيرفر. لازم يستحمل ملف باسم عربي فيه مسافة، وملف اتنقل.`, done: R`الملف المنقول ظهر مرتين: الاسم الجديد في الـ ZIP والقديم في [[DELETED.txt]].`, sol: R`~~~bash changed-zip.sh
#!/usr/bin/env bash
# changed-zip.sh <from> <to>: ZIP بالملفات اللي اتغيّرت بس، ومعاه قايمة اللي المفروض يتمسح
set -euo pipefail
from=$1 to=$2 files=()
while IFS= read -r -d '' f; do files+=("$f"); done < <(git diff -z --name-only --no-renames --diff-filter=d "$from" "$to")
[ $__{#files[@]} -gt 0 ] || { echo "مفيش ملفات اتغيّرت" >&2; exit 1; }
gone=$(git -c core.quotePath=false diff --name-only --no-renames --diff-filter=D "$from" "$to")
git archive --format=zip --add-virtual-file="DELETED.txt:$gone" -o "update-$from-$to.zip" "$to" -- "$__{files[@]}"
printf '%s\n' "$__{files[@]}"; echo "يتمسح: $__{gone:-مفيش}"
~~~

~~~text bash changed-zip.sh v1.0.0 v1.1.0
.gitattributes
README.md
VERSION
src/price.js
src/search.js
version.sh
ملف جديد.md
يتمسح: src/cart.js
src/coupon.js
~~~

- **[[--no-renames]]:** [[cart.js]] بقى [[price.js]]. من غيرها git بيعتبره «اتنقل» ويدّيك الاسم الجديد بس، والقديم كان هيفضل على السيرفر.
- **[[--diff-filter=d]]** (حرف صغير) معناها «كله ما عدا الممسوح»، و [[D]] الممسوح بس.
- **[[-z]] و [[read -d '']]:** الأسامي مفصولة ببايت صفر، فالمسافات والعربي مبيكسروهاش.
- **الحد:** لو الملفات بعشرات الآلاف، طول سطر الأمر له حد. وقتها اطلع [[git archive]] كامل.
- وقبل ما تفك الـ ZIP على السيرفر، خد نسخة من الملفات اللي هتتبدل.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1; git config --global user.name ali; git config --global user.email ali@example.com
git init -q -b main shop && cd shop; mkdir src tests dist; echo a > src/a.js; echo t > tests/t.js; echo b > dist/app.js; echo dist/ > .gitignore; echo '$Format:%(describe)$' > VERSION
git add .; git commit -qm one; git tag -a v1.0.0 -m v1.0.0
git archive HEAD | tar -tf - | grep -c tests/t.js
printf 'tests/ export-ignore\n.git* export-ignore\nVERSION export-subst\n' > .gitattributes; git check-attr --cached export-ignore .gitignore; git add .; git check-attr --cached export-ignore .gitignore
git commit -qm two; git tag -a v1.1.0 -m v1.1.0; echo draft >> src/a.js
git archive --prefix=shop/dist/ --add-file=dist/app.js --prefix=shop/ --output=../s.tar v1.1.0; tar -tf ../s.tar | grep -v '/$' | LC_ALL=C sort | tr '\n' ' '; echo
tar -xOf ../s.tar shop/VERSION; tar -xOf ../s.tar shop/src/a.js; [ "$(git get-tar-commit-id < ../s.tar)" = "$(git rev-parse v1.1.0^{commit})" ] && echo id-ok
git archive --format=zip -o ../s.zip HEAD; head -c 2 ../s.zip; echo
a=$(git archive --format=tar HEAD | git hash-object --stdin); sleep 1; [ "$a" = "$(git archive --format=tar HEAD | git hash-object --stdin)" ] && echo stable
git archive --format=rar HEAD 2>&1 | tail -n 1`, expect: [R`1`, R`.gitignore: export-ignore: unspecified`, R`.gitignore: export-ignore: set`, R`shop/VERSION shop/dist/app.js shop/src/a.js`, R`v1.1.0`, R`id-ok`, R`PK`, R`stable`, R`fatal: Unknown archive format 'rar'`] },
          ],
        },

        {
          cmd: "git commit -S و git tag -s و verify-commit",
          title: "وقّع شغلك بـ GPG، واعرف التوقيع بيثبت إيه ومبيثبتش إيه",
          learn: R`تعمل مفتاح، وتوقّع commit و tag، وتقرا حالات التوقيع الثمانية، وتعرف ليه [[Good signature]] لوحدها مش كفاية.`,
          out: R`[[git verify-tag v1.1.0]] بتقول إن الإصدار من صاحب المفتاح، ومحدش لمسه بعدها.`,
          desc: R`[[user.name]] و [[user.email]] كلام بتكتبه بإيدك. أي حد يقدر يعمل commit باسمك، و git مش هيعترض. اتأكد بنفسك: [[git -c user.name=Sara commit]].

التوقيع بيربط الـ commit بمفتاح سري عند شخص واحد. لو حرف اتغيّر بعد التوقيع، التحقق بيفشل. الدرس ده بـ GPG: الطريقة الأقدم، واللي هتلاقيها في مشاريع زي git نفسه و Linux. الدرس اللي بعده بمفتاح SSH اللي عندك أصلًا، وده الأسهل لأغلب الناس. اقرا ده الأول، الأفكار هنا.`,
          example: R`gpg --quick-gen-key 'Ahmed <ahmed@example.com>' ed25519 sign 1y
git config --global user.signingKey 97AEF75E813D7A393C95DF66AA6E397CD7454045
git commit -S -m "feat: signed"
git tag -s v1.1.0 -m "v1.1.0"
git verify-commit HEAD
git verify-tag v1.1.0
git log --show-signature -1
git merge --verify-signatures feature/ok`,
          lines: [
            R`مفتاح جديد للتوقيع بس، بيخلص بعد سنة. هيطلب passphrase.`,
            R`أنهي مفتاح توقّع بيه: البصمة الكاملة.`,
            R`الـ S كابيتال. [[-s]] الصغيرة بتزوّد سطر [[Signed-off-by]]، ودي حاجة تانية خالص.`,
            R`tag موقّع. هو annotated كمان.`,
            R`اتأكد من توقيع commit. رقم الخروج ٠ لو سليم.`,
            R`اتأكد من توقيع tag.`,
            R`الـ log ومعاه نتيجة التحقق.`,
            R`ادمج بس لو آخر commit في الفرع موقّع توقيع سليم.`,
          ],
          try: R`في معمل لوحده (شوف «المعمل» تحت)، اعمل مفتاح ووقّع commit، وبعده commit عادي، وبعده [[git commit --amend]] على الموقّع. هات [[%G?]] للكل: أنهي فيهم لسه موقّع؟`,
          sol: R`~~~bash
git commit --allow-empty -S -m one && git log -1 --format='%G?'      # G
git commit --amend --allow-empty --no-edit && git log -1 --format='%G?'   # N
~~~

الـ amend عمل commit جديد، و git موقّعهوش لأنك مقلتش [[-S]]. التوقيع بيخص المحتوى بالظبط، فمينفعش يتنقل. عشان كده [[commit.gpgSign true]]: كل commit جديد، حتى من amend و rebase، يتوقّع.`,
          teach: R`## المعمل: مفاتيح للتجربة بس

الأوامر دي بتكتب في [[~/.gnupg]]. عشان متلخبطش مفاتيحك الحقيقية، اعمل كل حاجة في فولدر لوحده:

~~~bash
export GNUPGHOME="$PWD/gnupg" GIT_CONFIG_GLOBAL="$PWD/gitconfig"
mkdir -p -m 700 "$GNUPGHOME"
export MSYS2_ENV_CONV_EXCL=GNUPGHOME       # Git Bash على ويندوز بس: من غيرها المسار بيتحوّل لـ C:/ و gpg بيتلخبط
~~~

الاتنين export في الترمنال ده بس، ولما تقفله كل حاجة ترجع. GPG جاي مع Git for Windows، وموجود على Ubuntu (لو لأ: [[sudo apt install gnupg]]). على Mac: [[brew install gnupg]].

---

## ١. اعمل مفتاح: جزء سري وجزء عام

~~~bash
gpg --quick-gen-key 'Ahmed <ahmed@example.com>' ed25519 sign 1y
~~~

| الجزء | ليه |
|---|---|
| الاسم والإيميل | نفس إيميل [[user.email]] بالظبط |
| [[ed25519]] | نوع المفتاح: صغير وحديث |
| [[sign]] | للتوقيع بس |
| [[1y]] | تاريخ انتهاء. تقدر تمدّه بعدين، ولو ضاع منك بيموت لوحده |

~~~text gpg --list-secret-keys --keyid-format=long
sec   ed25519/AA6E397CD7454045 2026-12-20 [SC] [expires: 2027-12-20]
      97AEF75E813D7A393C95DF66AA6E397CD7454045
uid                 [ultimate] Ahmed <ahmed@example.com>
~~~

السطر الطويل هو **البصمة** (fingerprint). آخر ١٦ رمز منها هو الـ key ID. استخدم البصمة كاملة دايمًا.

الجزء السري بيوقّع ومبيخرجش من جهازك. والعام بتدّيه لأي حد عشان يتأكد: [[gpg --armor --export ahmed@example.com]].

ومع المفتاح اتعمل ملف revocation certificate في [[openpgp-revocs.d]]. انسخه في مكان آمن بره الجهاز: ده اللي بيلغي المفتاح لو اتسرق.

---

## ٢. [[git commit -S]] و [[git commit --gpg-sign]]

~~~text git commit --allow-empty -S -m 'feat: signed'، من غير مفتاح
error: gpg failed to sign the data:
gpg: skipped "Ahmed <ahmed@example.com>": No secret key
gpg: signing failed: No secret key

fatal: failed to write commit object
~~~

git من غير إعداد بيدوّر على مفتاح باسمك وإيميلك بالظبط. ملقاش، فمعملش commit أصلًا. حدده:

~~~bash
git config --global user.signingKey 97AEF75E813D7A393C95DF66AA6E397CD7454045
git commit -S -m "feat: signed"
~~~

التوقيع بقى جوه الـ commit نفسه:

~~~text git cat-file commit HEAD
tree 378a03c35dd75b4097e9c76750966fbd0099407f
parent 1803a037896007ce161d8a9f2dfe8a6af55c8b58
author Ahmed <ahmed@example.com> 1797731644 +0000
committer Ahmed <ahmed@example.com> 1797731644 +0000
gpgsig -----BEGIN PGP SIGNATURE-----
 
 iHUEABYKAB0WIQSXrvdegT16OTyV32aqbjl810VARQUCayc1PAAKCRCqbjl810VA
 RVkdAP9c+ACidlEe39o10UKmU/juOaebS3v/P/2mTBKD0neNVwD9GtGFAJ8KdqCr
 lScs9ffDytGMUn76Q7bH/HZzwjC2fwE=
 =TKSj
 -----END PGP SIGNATURE-----

feat: signed
~~~

اللي اتوقّع هو كل السطور التانية: الـ tree، والـ parent، والاسمين، والرسالة. ولأن الـ parent جواه رقم اللي قبله، توقيع commit واحد بيثبّت **كل التاريخ اللي تحته** ضد التغيير. لكن ده مش معناه إن صاحب المفتاح كتب أو راجع اللي تحته.

عايز كل commit يتوقّع؟ [[git config --global commit.gpgSign true]]. ومرة من غير: [[git commit --no-gpg-sign]].

---

## ٣. اتأكد: [[git verify-commit]] و [[git log --show-signature]]

~~~text git log --show-signature -1
commit ef556c3c58b2798d8ce4e7d4251289e6fe2e19de
gpg: Signature made Sun Dec 20 01:54:04 2026 UTC
gpg:                using EDDSA key 97AEF75E813D7A393C95DF66AA6E397CD7454045
gpg: Good signature from "Ahmed <ahmed@example.com>" [ultimate]
Author: Ahmed <ahmed@example.com>
Date:   Sun Dec 20 01:54:04 2026 +0000

    feat: signed
~~~

~~~text git verify-commit HEAD~1   (مش موقّع)
(مفيش أي رسالة، ورقم الخروج ١)
~~~

في سكربت اعتمد على رقم الخروج، ومتدوّرش على كلمة Good. وعشان تشوف كذا commit مرة واحدة، [[%G?]] حرف واحد لكل واحد:

| [[%G?]] | المعنى | [[git verify-commit]] |
|---|---|---|
| [[G]] | سليم، والمفتاح موثوق | 0 |
| [[U]] | سليم، بس محدش قال إن المفتاح ده بتاعه فعلًا | 0 |
| [[N]] | مفيش توقيع | 1 |
| [[B]] | **التوقيع بايظ: المحتوى اتغيّر** | 1 |
| [[E]] | مقدرش يتأكد، غالبًا المفتاح العام مش عندك | 1 |
| [[X]] | سليم، والتوقيع نفسه كان ليه تاريخ وانتهى (من الوثائق) | حسب gpg |
| [[Y]] | سليم، والمفتاح انتهى بعدها | 0 |
| [[R]] | سليم، والمفتاح اتلغى | 1 |

~~~text git log -3 --format='%h %G? %GS | %s'
ef556c3 G Ahmed <ahmed@example.com> | feat: signed
1803a03 N  | fix: round total to 2 decimals
e233c3b N  | docs: explain coupons
~~~

[[%GS]] اسم صاحب المفتاح، و [[%GF]] بصمته، و [[%GT]] درجة الثقة.

### شوفه وهو بيمسك تزوير

خدنا commit موقّع رسالته [[pay 100]]، وغيّرناها لـ [[pay 900]] وسبنا التوقيع:

~~~text git verify-commit BAD
gpg: Signature made Sun Dec 20 01:54:04 2026 UTC
gpg:                using EDDSA key 97AEF75E813D7A393C95DF66AA6E397CD7454045
gpg: BAD signature from "Ahmed <ahmed@example.com>" [ultimate]
~~~

---

## ٤. [[Good signature]]... من مين؟

على جهاز تاني مفيهوش المفتاح العام: [[Can't check signature: No public key]]، والحرف [[E]]. استورده بـ [[gpg --import ahmed.asc]]:

~~~text git verify-commit HEAD
gpg: Signature made Sun Dec 20 01:54:04 2026 UTC
gpg:                using EDDSA key 97AEF75E813D7A393C95DF66AA6E397CD7454045
gpg: Good signature from "Ahmed <ahmed@example.com>" [unknown]
gpg: WARNING: This key is not certified with a trusted signature!
gpg:          There is no indication that the signature belongs to the owner.
Primary key fingerprint: 97AE F75E 813D 7A39 3C95  DF66 AA6E 397C D745 4045
~~~

اقرا التحذير: الحساب سليم، بس **أي حد يقدر يعمل مفتاح مكتوب عليه Ahmed**. و git رجّع ٠ برضه. الثقة قرارك إنت:

1. كلّم صاحب المفتاح من سكة تانية (مكالمة، أو صفحته) وقارن البصمة كلها.
2. قول لـ gpg إنك واثق: [[gpg --lsign-key FINGERPRINT]] (من وثائق gpg).
3. وخلّي git يرفض غير الموثوق: [[git config gpg.minTrustLevel fully]]. مع [[U]] رقم الخروج بقى ١.

---

## ٥. [[git tag -s]] و [[git tag -v]]: أهم حاجة توقّعها

لو هتوقّع حاجة واحدة بس، وقّع الإصدارات. الناس بتنزّل tag، مش commit.

~~~text git tag -s v1.1.0 -m 'v1.1.0'; git tag --verify v1.1.0
gpg: Signature made Sun Dec 20 01:54:04 2026 UTC
gpg:                using EDDSA key 97AEF75E813D7A393C95DF66AA6E397CD7454045
gpg: Good signature from "Ahmed <ahmed@example.com>" [ultimate]
object ede280afb1088336ae3d5f0972f5d701b74743a2
type commit
tag v1.1.0
tagger Ahmed <ahmed@example.com> 1797731644 +0000

v1.1.0
~~~

| الأمر | الفرق |
|---|---|
| [[git tag --sign]] أو [[-s]] | اعمل tag موقّع |
| [[git tag --verify]] أو [[-v]] | اتأكد واطبع محتوى الـ tag |
| [[git verify-tag]] | اتأكد بس. أحسن للسكربتات، وفيه [[--raw]] |

tag من غير توقيع: [[error: no signature found]]. و lightweight: [[cannot verify a non-tag object of type commit]]، لأنه مجرد اسم ومفيهوش مكان لتوقيع.

[[tag.gpgSign true]] بيوقّع كل الـ tags. بس مع [[git tag light]] من غير رسالة بيطلع [[fatal: no tag message?]]، لأنه بقى عايز يعمل annotated.

⚠️ وفيه حيلة: tag موقّع سليم ممكن يتسجّل تحت اسم تاني. [[v9.9.9]] بيشاور على object مكتوب جواه [[tag v1.1.0]]، والتحقق بيقول Good. قارن السطر [[tag ...]] بالاسم اللي طلبته. التمرين الأخير بيعمل ده.

---

## ٦. [[git merge --verify-signatures]] و [[git merge --gpg-sign]]

~~~text git merge --verify-signatures feature/gift   (آخر commit مش موقّع)
fatal: Commit 5d117a1 does not have a GPG signature.
~~~

~~~text git merge --verify-signatures --no-edit -S feature/ok
Commit b769dea has a good GPG signature by Ahmed <ahmed@example.com>
Merge made by the 'ort' strategy.
~~~

- [[--verify-signatures]] بيبص على **آخر commit في الفرع بس**.
- [[git merge --gpg-sign]] (أو [[-S]]) بيوقّع الـ merge commit اللي إنت بتعمله.
- [[git pull --verify-signatures]] نفس الفكرة، و [[merge.verifySignatures true]] بيخليها الافتراضي.

---

## ٧. لازم الكل يوقّع؟

التوقيع بيفيد لما حد يتحقق منه. فريق نصه بيوقّع ومحدش بيفحص = شغل زيادة من غير أمان. قبل ما تفرضه، جاوب: مين بيفحص؟ وفين؟ ولو واحد ضيّع مفتاحه يوم إصدار، هتعملوا إيه؟

| المستوى | يناسب |
|---|---|
| وقّع الـ tags بس | أغلب المشاريع اللي ليها إصدارات |
| كل الـ commits، وفحص في CI أو hook على السيرفر | فريق فيه بيانات حساسة، أو مشروع مفتوح كبير |
| من غير توقيع، وحماية الفرع والـ PR | فريق صغير على GitHub. الحساب نفسه (وعليه 2FA) هو الإثبات |

⚠️ **merge و squash من زرار الموقع** بيتعمل على سيرفر GitHub، فبيتوقّع بمفتاح GitHub مش مفتاحك. و «Rebase and merge» بيطلّع commits مش موقّعة (من وثائق GitHub). حسّبها قبل ما تكتب فحص صارم.

---

## ٨. [[gpg failed to sign the data]]: الأسباب بالترتيب

| اللي فوقها | السبب والحل |
|---|---|
| [[No secret key]] | مفيش مفتاح بالإيميل ده، أو [[user.signingKey]] غلط |
| [[Unusable secret key]] | المفتاح انتهى أو اتلغى. مدّه: [[gpg --quick-set-expire FPR 1y]] (من وثائق gpg) |
| [[Inappropriate ioctl for device]] | مش لاقي شاشة يسألك فيها عن الـ passphrase. [[export GPG_TTY=$(tty)]] في [[~/.bashrc]] (من وثائق gpg) |
| [[cannot spawn ...]] | [[gpg.program]] بيشاور على مسار غلط |

على ويندوز ممكن يبقى عندك **اتنين gpg** (بتاع Git، و Gpg4win) وكل واحد له مفاتيحه. المفتاح ظاهر في برنامج و git بيقول [[No secret key]]؟ خلّي [[gpg.program]] يشاور على اللي فيه المفتاح.

ومتصلحهاش بـ [[commit.gpgSign false]] وتنسى. لو مستعجل: [[--no-gpg-sign]] للـ commit ده، وصلّحها بعده.

## الخلاصة

- التوقيع بيثبت: اللي معاه المفتاح وقّع المحتوى ده، ومتغيّرش.
- مبيثبتش: إن الكود سليم، ولا إن المفتاح بتاع الشخص ده فعلًا.
- ابدأ بالـ tags.`,
          deep: {
            why: R`السلسلة من جهازك لجهاز المستخدم فيها سيرفر، وحسابات، و CI. لو واحد منهم اتخترق، حد يقدر يزق كود باسمك أو ينقل tag. التوقيع هو الحلقة الوحيدة اللي مبتعتمدش على السيرفر: المستخدم يتأكد بنفسه.`,
            how: R`git بيجهّز نص الـ commit من غير توقيع، ويبعته لـ [[gpg --detach-sign]]، ويحط الناتج في سطر [[gpgsig]]. وقت التحقق بيشيل السطر ده ويرجّع النص الأصلي ويبعت الاتنين لـ gpg. في الـ tag التوقيع بيبقى في آخر الرسالة. وبما إن التوقيع جوه الـ object، رقم الـ commit بيتغيّر لو اتوقّع.`,
            when: R`إصدارات بينزّلها ناس متعرفهاش. وشركة عندها متطلب امتثال. ومشروع بيقبل مساهمين كتير. لمشروع شخصي، وقّع الـ tags واستخدم SSH.`,
            mistakes: R`تلخبط [[-s]] و [[-S]]. وتتطمن لـ [[Good signature]] من غير ما تبص على البصمة. ومفتاح من غير تاريخ انتهاء ولا نسخة من شهادة الإلغاء. وتفرض التوقيع على الفريق يوم الإصدار. وترفع المفتاح السري في الريبو عشان الـ CI يوقّع.`,
          },
          ref: [
            { t: "Pro Git: Signing Your Work", url: "https://git-scm.com/book/en/v2/Git-Tools-Signing-Your-Work" },
            { t: "git docs: git-verify-commit", url: "https://git-scm.com/docs/git-verify-commit" },
            { t: "git docs: git-verify-tag", url: "https://git-scm.com/docs/git-verify-tag" },
            { t: "git docs: git-config (gpg.*)", url: "https://git-scm.com/docs/git-config" },
          ],
          pre: ["git/git tag -l و -d و --sort و describe", { to: "git/جوه .git/: objects و refs و HEAD", why: R`عشان تشوف التوقيع جوه الـ commit` }, { to: "git/git config --show-scope و --file و include.path", why: R`مفتاح مختلف للشغل وللشخصي` }],
          practice: [
            { lvl: 'سريع', t: R`[[git log --format='%G? %h']] طلّع: [[G]] و [[N]] و [[U]] و [[E]] و [[B]]. لكل حرف قول هتعمل إيه قبل ما تنشر النسخة: تكمّل، ولا تسأل، ولا توقف كل حاجة؟`, done: R`خمس قرارات، وواحد بس فيهم «وقّف كل حاجة».`, sol: R`| الحرف | القرار |
|---|---|
| [[G]] | كمّل |
| [[N]] | حسب سياستك. لو الكل بيوقّع، اسأل صاحبه |
| [[U]] | التوقيع سليم والمفتاح مش موثوق. قارن البصمة مع صاحبه مرة، ووثّقه |
| [[E]] | هات المفتاح العام وأعد الفحص. متعتبرهاش لا سليم ولا بايظ |
| [[B]] | **وقّف.** المحتوى مش هو اللي اتوقّع. ده عمره ما بيحصل من استخدام عادي |` },
            { lvl: 'تطبيق', t: R`جرّب وسجّل [[%G?]] بعد كل خطوة على commit موقّع: (١) amend من غير [[-S]]. (٢) [[git rebase --force-rebase]] مع [[commit.gpgSign]] مقفول. (٣) نفس الـ rebase وهو مفتوح. وفسّر ليه زميل عمل rebase لفرعك فبقى التوقيع باسمه هو.`, done: R`N ثم N ثم G، وإجابة سطر عن مين اللي وقّع.`, sol: R`~~~text commit.gpgSign=true، بعد rebase
G wip
G feat: auto
N feat: signed
~~~

~~~text commit.gpgSign=false، بعد rebase
N wip
N feat: auto
N feat: signed
~~~

لاحظ إن [[wip]] كان مش موقّع وبقى موقّع بعد الـ rebase الأول.

كل rebase بيعمل commits جديدة، وبتتوقّع بمفتاح اللي **بيشغّل الأمر**. الـ author بيفضل إنت، والـ committer والتوقيع بقوا بتوعه. وده صح: هو اللي عمل الـ objects دي.` },
            { lvl: 'تطبيق', t: R`شخّص: من شهر كل حاجة شغالة، والنهارده [[error: gpg failed to sign the data]] وتحتها [[Unusable secret key]]. [[user.signingKey]] متغيّرش. اثبت السبب بأمر، وصلّحه من غير ما تعمل مفتاح جديد، وقول الـ commits القديمة حصلها إيه.`, done: R`شفت [[expired]] في قايمة المفاتيح، وعارف الحرف اللي بيظهر للقديم.`, sol: R`~~~bash
gpg --list-secret-keys          # [expired: 2026-11-20]
gpg --quick-set-expire 97AEF75E813D7A393C95DF66AA6E397CD7454045 1y
gpg --armor --export ahmed@example.com      # ابعت العام الجديد للي بيتحققوا، ولـ GitHub
~~~

(أمر المد من وثائق gpg، متجرّبش هنا.)

الـ commits القديمة حرفها بقى [[Y]]: التوقيع سليم والمفتاح انتهى بعدها. [[verify-commit]] بيرجّع ٠ ليها. بعد المد بترجع [[G]].

المد مش بيغيّر المفتاح، فالبصمة والتوقيعات القديمة زي ما هي. عشان كده قصّر المدة ومدّها كل سنة.

**ولو المفتاح اتسرق** مش انتهى: إلغاء، مش مد. وقتها كل القديم بيبقى [[R]] ورقم الخروج ١.` },
            { lvl: 'تطبيق', t: R`اعمل التزوير بإيدك: commit موقّع رسالته [[pay 100]]، غيّرها لـ [[pay 900]] جوه الـ object وسيب التوقيع. وبعدها اعمل تزوير تاني: commit جديد باسم Ahmed وإيميله من غير مفتاحه. أنهي فحص بيمسك كل واحد؟`, done: R`الأول [[B]] والتاني [[N]]، و [[--show-signature]] لوحدها مكانتش هتلفت نظرك للتاني.`, sol: R`~~~bash
git commit --allow-empty -S -m 'pay 100'
bad=$(git cat-file commit HEAD | sed 's/pay 100/pay 900/' | git hash-object -t commit -w --stdin)
git verify-commit "$bad"; git log -1 --format='%G? %s' "$bad"
~~~

~~~text
B pay 900
~~~

التزوير الأول صعب ومتمسك فورًا. التاني أسهل بكتير: [[git -c user.name=Ahmed -c user.email=ahmed@example.com commit --no-gpg-sign]]، وحرفه [[N]]، زي أي commit عادي مش موقّع.

الدرس: التوقيع بيحمي لو سياستك «كل حاجة لازم [[G]]». لو [[N]] مقبولة، المزوّر مش هيوقّع أصلًا.` },
            { lvl: 'تحدي', t: R`اكتب [[verify-release.sh <tag> <fingerprint>]] بيرجّع ٠ بس لو: التوقيع سليم، و**بالمفتاح ده بالذات**، والاسم جوه الـ tag هو الاسم اللي طلبته. اختبره بأربع حالات: سليم، ومفتاح تاني موثوق، و tag مش موقّع، و tag موقّع متسجّل باسم تاني.`, done: R`أول حالة ✓، والتلاتة ✗ كل واحدة بسببها.`, sol: R`~~~bash verify-release.sh
#!/usr/bin/env bash
# verify-release.sh <tag> <fingerprint>: التوقيع سليم، وبالمفتاح ده بالذات. «Good signature» لوحدها مبتقولش مفتاح مين
raw=$(git verify-tag --raw "$1" 2>&1) || { echo "✗ $1: التوقيع مش سليم أو مش موجود"; exit 1; }
signer=$(printf '%s\n' "$raw" | awk '$2 == "VALIDSIG" { print $NF }')
[ "$signer" = "$(printf '%s' "$2" | tr -d ' ')" ] || { echo "✗ $1 موقّع بمفتاح تاني: $signer"; exit 1; }
name=$(git cat-file tag "$1" | sed -n 's/^tag //p;/^$/q')
[ "$name" = "$__{1##*/}" ] || { echo "✗ الـ tag الموقّع اسمه $name مش $1"; exit 1; }
echo "✓ $1 موقّع بالمفتاح المتوقع، وبيشاور على $(git rev-parse --short "$1^{commit}")"
~~~

~~~text السليم
✓ v1.1.0 موقّع بالمفتاح المتوقع، وبيشاور على 1803a03
~~~

~~~text موقّع بمفتاح تاني، وبعده مش موقّع
✗ v1.2.0 موقّع بمفتاح تاني: EVE_KEY
✗ v1.0.0: التوقيع مش سليم أو مش موجود
~~~

~~~text v1.1.0 متسجّل باسم v9.9.9
gpg: Good signature from "Ahmed <ahmed@example.com>" [ultimate]
✗ الـ tag الموقّع اسمه v1.1.0 مش v9.9.9
~~~

- **[[--raw]]** بيطلّع سطور ثابتة للبرامج بدل الكلام اللي بيتغيّر مع اللغة والإصدار. [[VALIDSIG]] آخر خانة فيه هي بصمة المفتاح الأساسي.
- **الحالة الأخيرة** هي اللي بتتنسي: git نفسه قال [[Good signature]]. حد بيقدر بيها يقنعك إن نسخة قديمة فيها ثغرة هي «الأحدث».
- **اسم الـ tag** بيتقرا لحد أول سطر فاضي ([[/^$/q]])، عشان رسالة الـ tag متقدرش تزوّر سطر [[tag ...]].` },
          ],
          ci: [
            { os: [R`ubuntu`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1 MSYS2_ENV_CONV_EXCL=GNUPGHOME; export GNUPGHOME="$(mktemp -d /tmp/gXXXXXX)"; chmod 700 "$GNUPGHOME"; trap 'gpgconf --kill gpg-agent; rm -rf "$GNUPGHOME"' EXIT
git config --global user.name Ahmed; git config --global user.email ahmed@example.com
gpg --batch --quiet --passphrase '' --quick-gen-key 'Ahmed <ahmed@example.com>' ed25519 sign 1y 2>/dev/null
git init -q -b main r && cd r; git commit --allow-empty -qm plain; git commit --allow-empty -qS -m 'pay 100'; git log --format='%G? %s'
git verify-commit HEAD 2>/dev/null; echo "signed=$?"; git verify-commit HEAD~1 2>/dev/null; echo "plain=$?"
bad=$(git cat-file commit HEAD | sed 's/pay 100/pay 900/' | git hash-object -t commit -w --stdin); git log -1 --format='%G? %s' $bad; git verify-commit $bad 2>/dev/null; echo "tampered=$?"
git tag -s v1 -m v1; git tag light; git verify-tag v1 2>/dev/null; echo "tag=$?"; git verify-tag light 2>&1 | tail -n 1
git branch ok; git checkout -q -b side HEAD~1; git commit --allow-empty -qm nosig; git checkout -q ok; git merge --verify-signatures side 2>&1 | sed 's/Commit [0-9a-f]*/Commit X/'
git commit --amend --allow-empty --no-edit -q; git log -1 --format='%G? amended'`, expect: [R`G pay 100`, R`N plain`, R`signed=0`, R`plain=1`, R`B pay 900`, R`tampered=1`, R`tag=0`, R`light: cannot verify a non-tag object of type commit.`, R`fatal: Commit X does not have a GPG signature.`, R`N amended`] },
          ],
        },

        {
          cmd: "gpg.format ssh و allowed_signers",
          title: "وقّع بمفتاح SSH اللي عندك، وعرّف git مفتاح مين ده",
          learn: R`توقّع commits و tags بمفتاح SSH بتلات سطور config، وتعمل ملف [[allowed_signers]] للفريق، وتبدّل مفتاح أو تلغيه من غير ما توقيعات الماضي تقع.`,
          out: R`كل زميل يشغّل [[git verify-commit]] ويشوف [[Good "git" signature for ahmed@example.com]]، من غير GPG خالص.`,
          desc: R`عندك مفتاح SSH بترفع بيه على GitHub. من git 2.34 نفس المفتاح بيوقّع. مفيش keyring ولا ownertrust ولا agent تاني.

الفرق الوحيد المهم: SSH مبيعرفش مفتاح مين ده. إنت اللي بتقوله، في ملف نصي اسمه [[allowed_signers]]: كل سطر إيميل ومفتاح. وده أوضح من ثقة GPG، وينفع يتحط جوه الريبو ويتراجع في PR.`,
          example: R`git config --global gpg.format ssh
git config --global user.signingKey ~/.ssh/id_ed25519.pub
git config --global commit.gpgSign true
echo "$(git config user.email) namespaces=\"git\" $(cut -d' ' -f1,2 ~/.ssh/id_ed25519.pub)" >> ~/.ssh/allowed_signers
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
git log --show-signature -1
git verify-commit HEAD`,
          lines: [
            R`وقّع بـ [[ssh-keygen]] بدل [[gpg]].`,
            R`مسار الجزء **العام** ([[.pub]]). git بيلاقي السري جنبه.`,
            R`كل commit يتوقّع لوحده.`,
            R`سجّل إن المفتاح ده بتاع الإيميل ده، ولتوقيعات git بس.`,
            R`الملف اللي git بيرجعله وهو بيتحقق.`,
            R`آخر commit ومعاه نتيجة التحقق.`,
            R`نفس التحقق، بنتيجة واضحة لسكربت.`,
          ],
          try: R`في معمل، اعمل مفتاحين: [[ahmed]] و [[eve]]. سجّل الأول بس في [[allowed_signers]]. وقّع commit بكل واحد. إيه الفرق في [[%G?]] وفي رسالة [[verify-commit]]؟`,
          sol: R`~~~text commit بمفتاح مش متسجّل
Good "git" signature with ED25519 key SHA256:Q6iSL2zw...
No principal matched.
~~~

المتسجّل [[G]] ورقم خروج ٠، والتاني [[U]] ورقم خروج ١. لاحظ إن السطر الأول لسه بيقول [[Good]]: الحساب سليم، بس «مين» مش معروف. GPG في نفس الموقف بيرجّع ٠، فـ SSH هنا أشد.`,
          teach: R`## المعمل

زي درس GPG: config لوحده، ومفاتيح للتجربة في فولدر، من غير ما تلمس [[~/.ssh]]:

~~~bash
export GIT_CONFIG_GLOBAL="$PWD/gitconfig"
mkdir keys
for n in ahmed sara eve; do ssh-keygen -q -t ed25519 -N '' -C "$n@example.com" -f "keys/$n"; done
~~~

[[-N '']] يعني من غير passphrase. ده للمعمل بس.

---

## ١. التلات سطور: [[gpg.format]] و [[user.signingKey]] و [[commit.gpgSign]]

~~~bash
git config --global gpg.format ssh
git config --global user.signingKey ~/.ssh/id_ed25519.pub
git config --global commit.gpgSign true
git config --global tag.gpgSign true
~~~

الأسامي فيها [[gpg]] لأنها قديمة، لكن [[gpg.format ssh]] بيحوّل كل حاجة لـ [[ssh-keygen]]. و [[git commit -S]] و [[git tag -s]] و [[verify-tag]] وكل أوامر الدرس اللي فات هي هي.

| اللي ممكن يطلع | السبب |
|---|---|
| [[either user.signingkey or gpg.ssh.defaultKeyCommand needs to be configured]] | محددتش مفتاح. SSH مبيدوّرش بالإيميل زي GPG |
| [[Couldn't load public key ... No such file]] | المسار غلط |
| [[No private key found for public key]] | الـ [[.pub]] موجود والسري مش جنبه ولا في الـ agent |
| [[Couldn't get agent socket?]] | كتبت [[key::ssh-ed25519 ...]] بدل مسار، ودي محتاجة ssh-agent شغال |
| [[invalid value for 'gpg.format']] | القيم: [[openpgp]] و [[ssh]] و [[x509]] بس |

⚠️ [[user.signingKey]] لازم يبقى **مسار**، وللـ [[.pub]]. اللي بيلزق محتوى المفتاح السري نفسه في الإعداد بيلاقي git بيطبعه كله في رسالة الخطأ، يعني في الترمنال وفي لوج الـ CI. لو حصلت، المفتاح ده محروق: بدّله.

ومفتاح مخصوص للتوقيع غير بتاع الدخول؟ مش إجباري، وبيفيد: تلغي واحد من غير ما يوقف التاني.

---

## ٢. [[gpg.ssh.allowedSignersFile]]: مفتاح مين؟

وقّعت، وبتتحقق:

~~~text git log --show-signature -1
error: gpg.ssh.allowedSignersFile needs to be configured and exist for ssh signature verification
commit 7e479e9f04593142c893e45e0b13f7274713be56
No signature
Author: Ahmed <ahmed@example.com>
Date:   Sun Dec 20 01:56:02 2026 +0000

    feat: ssh
~~~

[[No signature]] هنا **مش معناها إنه مش موقّع**. اقرا السطر الأول: git مش عارف يتحقق من غير الملف. و [[%G?]] بيدّي [[N]]، نفس حرف اللي مش موقّع. أول ما تلاقي كل حاجة [[N]]، اسأل عن الملف الأول.

~~~text allowed_signers   (كل سطر: إيميل، خيارات، نوع المفتاح، المفتاح)
ahmed@example.com namespaces="git" ssh-ed25519 AAAAC3NzaC1l...
sara@example.com namespaces="git" ssh-ed25519 AAAAC3NzaC1l...
~~~

~~~text git verify-commit HEAD
Good "git" signature for ahmed@example.com with ED25519 key SHA256:kr0oaLNp1VqGqxVZ/fVquR4cI0062RUZMltAGyq+gjc
~~~

~~~text git log -1 --format='%G? | %GS | %GT'
G | ahmed@example.com | fully
~~~

| الخيار قبل المفتاح | بيعمل إيه |
|---|---|
| [[namespaces="git"]] | المفتاح مقبول لتوقيعات git بس، مش لتوقيع ملفات عادية |
| [[valid-after="20260101"]] | التوقيع مقبول لو تاريخه بعد اليوم ده |
| [[valid-before="20261201"]] | مقبول لو قبل اليوم ده. مفتاح اتبدّل |
| [[*@example.com]] مكان الإيميل | أي إيميل في الدومين ده. واسع، بلاش |

**حط الملف في الريبو.** [[allowed_signers]] جنب الـ README، و [[git config gpg.ssh.allowedSignersFile "$(git rev-parse --show-toplevel)/allowed_signers"]] عند كل واحد. زميل جديد = PR فيه سطر. بس خد بالك: اللي يقدر يعدّل الملف يقدر يضيف مفتاحه، فالفحص في الـ CI يقرا نسخة [[main]] مش نسخة الفرع.

---

## ٣. التوقيع مش الاسم

Ahmed بيعمل commit وكاتب إن الكاتب Sara، وموقّع بمفتاحه:

~~~text git log -1 --format='%G? author=%an signer=%GS'
G author=Sara signer=ahmed@example.com
~~~

[[G]] كبيرة والاسم مش اسمه. git مبيقارنش. لو سياستك «صاحب التوقيع = الـ committer»، قارن بنفسك:

~~~bash
git log --format='%h %G? %GS %ce' main..HEAD | awk '$2 != "G" || $3 != $4'
~~~

قارن بالـ **committer** ([[%ce]]) مش الـ author: اللي عمل cherry-pick لشغل حد تاني هو اللي وقّع، وده طبيعي.

---

## ٤. Everyone must sign: الفحص اللي بيخلي التوقيع ليه معنى

~~~text git log --format='%G? %h %an %s' -6
G 70b65cc Ahmed feat: ok
G cb8aa6f Sara feat: sara
G 93e71f7 Sara feat: as sara
U 8901a2c Ahmed feat: eve
G 7e479e9 Ahmed feat: ssh
N 1803a03 Ahmed fix: round total to 2 decimals
~~~

[[U]] وسطهم هي Eve. ده اللي لازم يقف.

| فين تفحص | القوة |
|---|---|
| على جهاز كل واحد | تذكير بس. أي حد يتخطاه بـ [[--no-gpg-sign]] |
| [[merge.verifySignatures true]] عند اللي بيدمج | آخر commit في الفرع بس |
| CI على الـ PR | بيبص على كل الـ commits، ولازم يبقى required |
| hook [[update]] على السيرفر | يرفض الـ push نفسه. المشروع في أول الوحدة بيعمله |
| GitHub: «Require signed commits» | على الفرع، من إعدادات الحماية (من الوثائق) |

وعلى GitHub نفس المفتاح بيتضاف **مرة تانية** من نوع Signing Key غير الـ Authentication Key، عشان تظهر علامة Verified. من غيرها هيظهر Unverified مع إن التوقيع سليم. (من وثائق GitHub، متجرّبش هنا.)

ومتفرضهاش على تاريخ قديم: الفحص من commit معين ([[BASE..HEAD]])، لأن توقيع القديم محتاج rebase لكل حاجة.

---

## ٥. مفتاح اتبدّل، ومفتاح اتسرق

دول مش نفس الحاجة.

**اتبدّل** (جهاز جديد): القديم لسه سليم لحد يوم التبديل. اكتب الاتنين:

~~~text allowed_signers
sara@example.com valid-before="20261201" ssh-ed25519 AAAA...old
sara@example.com valid-after="20261201" ssh-ed25519 AAAA...new
~~~

اللي وقّع بالقديم بعد التاريخ:

~~~text
allowed_signers:2: key has expired: verify time 2026-12-20T01:56:03 > valid-before 2026-01-01T00:00:00
No principal matched.
~~~

**اتسرق:** التاريخ مش هيحميك. [[verify time]] ده بييجي من تاريخ الـ commit، واللي كاتب الـ commit هو اللي بيكتب التاريخ. التمرين التالت بيوريها. المفتاح المسروق يتلغى خالص:

~~~bash
cat old.pub >> revoked_keys
git config gpg.ssh.revocationFile "$PWD/revoked_keys"
~~~

~~~text git verify-commit HEAD
Could not verify signature.
~~~

[[%G?]] بقى [[B]] لكل اللي اتوقّع بيه، القديم والجديد. راجع القديم وثبّته بـ tag موقّع بالمفتاح الجديد.

---

## ٦. توقيع أي ملف، مش commit بس

نفس المفتاح بيوقّع ZIP أو ملف checksum:

~~~bash
ssh-keygen -Y sign -f ~/.ssh/id_ed25519 -n file shop-1.0.0.zip.sha256
ssh-keygen -Y verify -f allowed_signers -I ahmed@example.com -n file -s shop-1.0.0.zip.sha256.sig < shop-1.0.0.zip.sha256
~~~

~~~text
Good "file" signature for ahmed@example.com with ED25519 key SHA256:kr0oaLNp...
~~~

[[-n file]] هو الـ namespace. توقيع معمول لـ [[file]] مينفعش يتاخد ويتحط على commit، لأن git بيطلب [[git]]. والعكس: سطر عليه [[namespaces="git"]] مش هيقبل توقيع ملف.

---

## GPG ولا SSH؟

| | SSH | GPG |
|---|---|---|
| الإعداد | تلات سطور، والمفتاح موجود | مفتاح جديد، و agent، و keyring |
| مين موثوق | سطر في ملف | ownertrust، لكل جهاز |
| انتهاء وإلغاء | [[allowed_signers]] عند كل واحد بيتحقق | جوه المفتاح نفسه |
| git أقدم من 2.34 | لأ | آه |
| نشر باكدجات Debian وغيرها | لأ | مطلوب |

لفريق داخلي: SSH. لمشروع بينزّله ناس متعرفكش وعايزين يتحققوا بمفتاح منشور: GPG لسه المعتاد.`,
          deep: {
            why: R`أكتر سبب بيخلي الفرق متوقّعش إن GPG تقيل. SSH شال الحجة دي: المفتاح موجود، والتحقق ملف نصي. فاضل القرار المهم: مين في الملف، ومين بيفحص.`,
            how: R`git بيبعت نص الـ commit لـ [[ssh-keygen -Y sign -n git]]، ويحط الناتج في [[gpgsig]] زي GPG بالظبط. في التحقق بيعمل خطوتين: [[-Y find-principals]] يدوّر في [[allowed_signers]] المفتاح ده بتاع مين (وقت الـ committer date)، وبعدها [[-Y verify]] بالاسم ده. لو الخطوة الأولى ملقتش حد: [[No principal matched]]. عشان كده ممكن تشوف [[Good]] في سطر، وتحته إن محدش اتعرف: الحساب اتعمل، والاسم لأ.`,
            when: R`أي حد بيرفع بـ SSH أصلًا. وخلّي الملف في الريبو من أول ما الفريق يبقى تلاتة. ومع GitHub Actions: التحقق بـ [[allowed_signers]] بيشتغل من غير ما تستورد أي مفتاح.`,
            mistakes: R`تفتكر [[N]] معناها مش موقّع والملف هو اللي ناقص. وتحط [[user.signingKey]] على السري. و [[valid-before]] على مفتاح مسروق. وتفحص بملف من نفس الفرع اللي بتراجعه. وتنسى إن [[G]] مبتقولش إن الـ author هو صاحب المفتاح.`,
          },
          ref: [
            { t: "git docs: git-config (gpg.ssh.*)", url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-gpgsshallowedSignersFile" },
            { t: "Pro Git: Everyone Must Sign", url: "https://git-scm.com/book/en/v2/Git-Tools-Signing-Your-Work" },
            { t: "OpenSSH: ssh-keygen (ALLOWED SIGNERS)", url: "https://man.openbsd.org/ssh-keygen#ALLOWED_SIGNERS" },
          ],
          pre: ["git/git commit -S و git tag -s و verify-commit", { to: "git/ssh key لـ GitHub", why: R`المفتاح اللي هنوقّع بيه` }],
          practice: [
            { lvl: 'تطبيق', t: R`من الصفر في معمل: مفتاح، وتوقيع تلقائي لكل commit و tag، وتحقق شغال. عايز [[git log -1 --format='%G? %GS']] تطلّع [[G]] وإيميلك، و [[git tag -v]] تقول [[Good]]. ومن غير ما أي أمر يكتب في [[~/.gitconfig]] أو [[~/.ssh]].`, done: R`[[git config --show-origin gpg.format]] بيشاور على ملف المعمل، والاتنين طلعوا سليم.`, sol: R`~~~bash
mkdir sign-lab && cd sign-lab
export GIT_CONFIG_GLOBAL="$PWD/gitconfig"
ssh-keygen -q -t ed25519 -N '' -C ahmed@example.com -f ahmed
git config --global user.name Ahmed
git config --global user.email ahmed@example.com
git config --global gpg.format ssh
git config --global user.signingKey "$PWD/ahmed.pub"
git config --global commit.gpgSign true
git config --global tag.gpgSign true
echo "ahmed@example.com namespaces=\"git\" $(cut -d' ' -f1,2 ahmed.pub)" > allowed_signers
git config --global gpg.ssh.allowedSignersFile "$PWD/allowed_signers"

git init -q r && cd r
git commit --allow-empty -m one && git log -1 --format='%G? %GS'
git tag -a v1 -m v1 && git tag -v v1
~~~

~~~text
G ahmed@example.com
Good "git" signature for ahmed@example.com with ED25519 key SHA256:...
~~~

[[$PWD]] بدل مسار نسبي: المسار النسبي بيتحسب من مكان ما بتشغّل الأمر، فيشتغل في فولدر ويقع في التاني.` },
            { lvl: 'سريع', t: R`توقّع [[%G?]] ورقم خروج [[verify-commit]]: (١) موقّع بمفتاح متسجّل. (٢) بمفتاح مش متسجّل. (٣) موقّع، و [[allowedSignersFile]] مش معمول. (٤) المفتاح في [[revocationFile]].`, done: R`أربع حروف، وواحدة بس رقم خروجها ٠.`, sol: R`| | [[%G?]] | الخروج |
|---|---|---|
| متسجّل | [[G]] | 0 |
| مش متسجّل | [[U]] | 1 |
| من غير الملف | [[N]] ورسالة [[needs to be configured]] | 1 |
| ملغي | [[B]] | 1 |

[[N]] و [[B]] هنا مضللين: الأولى التوقيع موجود، والتانية المحتوى متغيّرش. اقرا الرسالة مش الحرف بس.` },
            { lvl: 'تطبيق', t: R`بدّل مفتاح Sara يوم ١ ديسمبر: اللي اتوقّع بالقديم قبلها يفضل [[G]]، وبعدها [[U]]. وبعدين العب دور اللي سرق القديم: اعمل commit النهارده بالمفتاح القديم يطلع [[G]]. إزاي؟ وإيه الحماية؟`, done: R`تلات commits بحروف G و G و U، والرابع G وهو مزوّر التاريخ.`, sol: R`~~~text allowed_signers
sara@example.com valid-before="20261201" ssh-ed25519 AAAA...old
sara@example.com valid-after="20261201" ssh-ed25519 AAAA...new
~~~

~~~text git log -3 --format='%G? %s'
U feat: old key, late
G feat: after
G feat: before
~~~

وبعدها:

~~~bash
GIT_COMMITTER_DATE=2026-11-20T10:00:00Z git commit --allow-empty -S -m "feat: backdated"
~~~

~~~text git log -1 --format='%G? %cs %s'
G 2026-11-20 feat: backdated
~~~

التاريخ اللي بيتقارن بـ [[valid-before]] هو الـ committer date، وده كلام من اللي عمل الـ commit. فـ [[valid-before]] ينفع لمفتاح **اتبدّل** وهو لسه في إيد صاحبه.

لمفتاح **اتسرق**: [[revocationFile]]، أو شيل سطره. وفيه علامة تكشف اللي رجّع التاريخ: commit أقدم من أبوه ([[git log --format='%h %cs']]). والدليل الأقوى وقت الـ push في سجل السيرفر.` },
            { lvl: 'تطبيق', t: R`صلّح الفحص ده في الـ CI: [[git log --format='%G?' main..HEAD | grep -q N && exit 1]]. فيه تلات مشاكل على الأقل: حالات بتعدّي وهي مش المفروض، وحالة بتعدّي من غير ما يفحص أصلًا.`, done: R`[[U]] و [[B]] و [[E]] بيوقفوا، وتوقيع حد باسم حد تاني بيوقف، ومدى فاضي أو غلط بيوقف.`, sol: R`المشاكل: (١) بيمسك [[N]] بس، و Eve حرفها [[U]]. (٢) مبيقارنش التوقيع بالـ committer. (٣) لو [[main]] مش موجودة (checkout بـ depth 1) الأمر بيقع، و [[grep]] مبيلاقيش حاجة، فالفحص **ينجح**.

~~~bash
set -euo pipefail
git rev-parse -q --verify "origin/main^{commit}" >/dev/null || { echo "مفيش origin/main: استخدم fetch-depth: 0"; exit 1; }
git show origin/main:allowed_signers > /tmp/signers
bad=$(git -c gpg.ssh.allowedSignersFile=/tmp/signers log --format='%h %G? %GS %ce' origin/main..HEAD |
  awk '$2 != "G" || $3 != $4')
[ -z "$bad" ] || { echo "$bad"; exit 1; }
~~~

- **قايمة المسموح** ([[!= "G"]]) مش قايمة الممنوع: أي حرف جديد بيقف لوحده.
- **الملف من [[origin/main]]:** لو قريته من الفرع، اللي فتح الـ PR يضيف مفتاحه لنفسه.
- **[[pipefail]]:** من غيرها خطأ في [[git log]] بيضيع.

مشروع «مفيش commit يدخل main من غير توقيع» في أول الوحدة نسخة كاملة بالـ hook.` },
            { lvl: 'تحدي', t: R`عندك فولدر [[team/]] وفيه [[EMAIL.pub]] لكل واحد، وممكن يبقى فيه أكتر من مفتاح في الملف. اكتب [[build-signers.sh]] يبني منهم [[allowed_signers]] بـ [[namespaces="git"]]، وبعدها يقول كل إيميل في التاريخ وقّع كام من كام.`, done: R`Sara ليها سطرين في الملف، واللي لسه مبيوقّعش باين بـ 0.`, sol: R`~~~bash build-signers.sh
#!/usr/bin/env bash
# build-signers.sh <keys-dir>: ملف لكل واحد اسمه إيميله.pub، والناتج allowed_signers، وبعده مين لسه مبيوقّعش
set -eu
out=$(git rev-parse --show-toplevel)/allowed_signers
for f in "$1"/*.pub; do
  mail=$(basename "$f" .pub)
  while read -r type key _; do [ -n "$__{key:-}" ] && echo "$mail namespaces=\"git\" $type $key"; done < "$f"
done | sort > "$out"
echo "مفاتيح: $(grep -c . "$out")"
git -c gpg.ssh.allowedSignersFile="$out" log --format='%ae %G?' 2>/dev/null |
  awk '{ all[$1]++; if ($2 == "G") good[$1]++ } END { for (m in all) printf "%s  %d من %d موقّع\n", m, good[m], all[m] }' | sort
~~~

~~~text bash build-signers.sh ../team; cut -c1-64 allowed_signers
مفاتيح: 3
ahmed@example.com  0 من 5 موقّع
mona@example.com  0 من 2 موقّع
mona@home.example  0 من 1 موقّع
sara@example.com  4 من 7 موقّع
ahmed@example.com namespaces="git" ssh-ed25519 AAAAC3NzaC1lZDI1N
sara@example.com namespaces="git" ssh-ed25519 AAAAC3NzaC1lZDI1NT
sara@example.com namespaces="git" ssh-ed25519 AAAAC3NzaC1lZDI1NT
~~~

- **[[mona@home.example]]** سطر لوحده: نفس الشخص بإيميلين. يا تزوّد الإيميل للملف، يا [[.mailmap]]، بس التحقق نفسه مبيقراش mailmap.
- **الفحص بـ [[-n]] على [[key]]** بيعدّي السطور الفاضية في ملف الـ [[.pub]].
- **منين تجيب المفاتيح؟** GitHub بينشر مفاتيح التوقيع بتاعة أي حساب من الـ API (من الوثائق). قارنها مع صاحبها مرة قبل ما تعتمدها.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1 TZ=UTC; git config --global user.name Ahmed; git config --global user.email ahmed@example.com
for n in ahmed eve; do ssh-keygen -q -t ed25519 -N '' -C $n -f $n; done; L="$PWD"; k() { cut -d' ' -f1,2 "$L/$1.pub"; }
git config --global gpg.format ssh; git init -q -b main r && cd r
git commit --allow-empty -S -m x 2>&1 | grep -c 'needs to be configured'
git config --global user.signingKey "$L/ahmed.pub"; git config --global commit.gpgSign true
git commit --allow-empty -qm one; echo "nofile $(git log -1 --format='%G?' 2>/dev/null)"
echo "ahmed@example.com namespaces=\"git\" $(k ahmed)" > ../signers; git config --global gpg.ssh.allowedSignersFile "$L/signers"
git log -1 --format='%G? %GS'; git verify-commit HEAD >/dev/null 2>&1; echo "ahmed=$?"
git -c user.signingKey="$L/eve.pub" commit --allow-empty -qm two; git verify-commit HEAD >/dev/null 2>&1; echo "eve=$? $(git log -1 --format='%G?')"
git -c user.name=Sara -c user.email=sara@example.com commit --allow-empty -qm three; git log -1 --format='%G? %ae signed by %GS'
git tag -s v1 -m v1; git verify-tag v1 >/dev/null 2>&1; echo "tag=$?"
echo "ahmed@example.com valid-before=\"20260101\" $(k ahmed)" > ../signers
GIT_COMMITTER_DATE=2026-06-01T00:00:00Z git commit --allow-empty -qm late; git log -1 --format='%G? %s'
GIT_COMMITTER_DATE=2025-06-01T00:00:00Z git commit --allow-empty -qm backdated; git log -1 --format='%G? %s'`, expect: [R`nofile N`, R`G ahmed@example.com`, R`ahmed=0`, R`eve=1 U`, R`G sara@example.com signed by ahmed@example.com`, R`tag=0`, R`U late`, R`G backdated`] },
          ],
        },

        {
          cmd: "git credential و credential.helper",
          title: "التوكن رايح فين: credential helpers من جوه",
          learn: R`تعرف git بيجيب اليوزر والتوكن منين وبأي ترتيب، وتشغّل حسابين على نفس السيرفر، وتدّي التوكن لـ CI من غير ما يتكتب في ملف، وتكتب helper بإيدك، وتشخّص [[Authentication failed]] من مكانها.`,
          out: R`ريبو الشغل بيرفع بحساب الشغل، والشخصي بحسابك، ومفيش توكن واحد متكتوب في [[.git/config]].`,
          desc: R`مع HTTPS، السيرفر بيقول ٤٠١ و git محتاج يوزر وباسورد (والباسورد النهارده توكن). git نفسه مبيخزّنش حاجة. بينادي برنامج صغير اسمه credential helper، ويكلّمه بكلام بسيط: سطور [[key=value]].

أول ما تشوف الكلام ده بعينك، كل المشاكل المعتادة بتبان: ليه ريبو الشغل بيدخل بحسابك الشخصي، وليه التوكن الجديد لسه القديم بيرد مكانه، وليه الـ CI واقف. ولو بترفع بـ SSH، الدرس ده مش سكتك، بس الـ CI غالبًا سكته.`,
          example: R`git config --show-origin --get-all credential.helper
git config --get-urlmatch credential.helper https://git.example.com/acme/api.git
git config --global credential.https://git.example.com.username ahmed-work
git config --global credential.useHttpPath true
printf 'url=https://git.example.com\n\n' | git credential reject
GIT_TERMINAL_PROMPT=0 git ls-remote origin
GIT_TRACE_CURL=1 git ls-remote origin 2>&1 | grep -i 'HTTP/'`,
          lines: [
            R`مين الـ helpers عندك، وكل واحد متكتوب في أنهي ملف؟`,
            R`أنهي helper هيرد على العنوان ده بالذات؟`,
            R`على السيرفر ده، اليوزر هو ده. متسألنيش.`,
            R`خلي المسار جزء من السؤال، فكل ريبو يبقى ليه توكن لوحده.`,
            R`انسى التوكن المحفوظ للسيرفر ده. أنضف من التدوير في البرامج.`,
            R`جرّب الدخول من غير ما يقف يسألك. أحسن اختبار للـ CI.`,
            R`السيرفر رد بإيه فعلًا؟ والتوكن بيطلع متخبي.`,
          ],
          try: R`شغّل [[git-server.mjs]] (تحت)، وجرّب [[git ls-remote]] على [[/work/api.git]] بتلات طرق: من غير حاجة، وبـ [[GIT_ASKPASS]]، وبـ helper. شوف [[server.log]] بعد كل واحدة: كام طلب اتبعت؟ وبأنهي يوزر؟`,
          sol: R`~~~text server.log بعد دخول ناجح
GET /work/api.git/info/refs length=0 user=- -> 401
GET /work/api.git/info/refs length=0 user=ahmed-work -> 200
POST /work/api.git/git-upload-pack length=147 user=ahmed-work -> 200
~~~

git **دايمًا** بيجرّب الأول من غير يوزر. الـ ٤٠١ الأولى طبيعية في أي لوج ومش مشكلة. اللي يهمك الطلب التاني: لو مفيش تاني، يبقى git ملقاش حاجة يبعتها. لو التاني ٤٠١، بعت توكن غلط.`,
          teach: R`## المعمل: سيرفر بيطلب توكن

كل حاجة هنا على [[localhost]] وتوكنات وهمية:

~~~js git-server.mjs
// git-server.mjs: سيرفر git على جهازك بس، بيطلب يوزر وتوكن (وهميين). شغّله من فولدر المعمل: node git-server.mjs
import { createServer } from 'node:http'
import { spawn, execFileSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'
import { join } from 'node:path'

// مين مسموح له يدخل فين: أول جزء في المسار بيحدد الحساب
const USERS = { work: ['ahmed-work', 'tok-work-1'], me: ['ahmed', 'tok-me-1'] }
const backend = join(execFileSync('git', ['--exec-path'], { encoding: 'utf8' }).trim(), 'git-http-backend')
const log = line => appendFileSync('server.log', line + '\n')

createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost')
  if (url.pathname.startsWith('/slow/')) return log('slow: بيستقبل ومبيردش')      // للتجربة في آخر الدرس
  const [user, pass] = USERS[url.pathname.split('/')[1]] ?? []
  const sent = Buffer.from((req.headers.authorization ?? '').replace(/^Basic /, ''), 'base64').toString()
  const ok = user && sent === user + ':' + pass
  const size = req.headers['transfer-encoding'] ?? 'length=' + (req.headers['content-length'] ?? 0)
  log($__bt$__{req.method} $__{url.pathname} $__{size} user=$__{sent.split(':')[0] || '-'} -> $__{ok ? 200 : 401}$__bt)
  if (!ok) {
    req.resume()
    res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="lab"' })
    return res.end('login first\n')
  }
  const cgi = spawn(backend, { env: { ...process.env, GIT_PROJECT_ROOT: join(process.cwd(), 'srv'), GIT_HTTP_EXPORT_ALL: '1',
    GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'safe.directory', GIT_CONFIG_VALUE_0: '*',
    PATH_INFO: url.pathname, QUERY_STRING: url.search.slice(1), REQUEST_METHOD: req.method, REMOTE_USER: user,
    CONTENT_TYPE: req.headers['content-type'] ?? '', HTTP_CONTENT_ENCODING: req.headers['content-encoding'] ?? '',
    GIT_PROTOCOL: req.headers['git-protocol'] ?? '', ...(req.headers['content-length'] && { CONTENT_LENGTH: req.headers['content-length'] }) } })
  req.pipe(cgi.stdin)
  cgi.stdin.on('error', () => {})
  let head = Buffer.alloc(0), started = false
  cgi.stdout.on('data', chunk => {
    if (started) return res.write(chunk)
    head = Buffer.concat([head, chunk])
    const end = head.indexOf('\r\n\r\n')
    if (end < 0) return
    started = true
    const headers = Object.fromEntries(head.subarray(0, end).toString().split('\r\n').map(l => l.split(/: (.*)/s).slice(0, 2)))
    const status = parseInt(headers.Status ?? '200')
    delete headers.Status
    res.writeHead(status, headers)
    res.write(head.subarray(end + 4))
  })
  cgi.on('close', () => res.end())
}).listen(8123, '127.0.0.1', () => console.log('http://localhost:8123'))
~~~

~~~bash
export GIT_CONFIG_GLOBAL="$PWD/gitconfig" GIT_CONFIG_NOSYSTEM=1 GIT_TERMINAL_PROMPT=0
mkdir -p srv/work srv/me
git init -q --bare srv/work/api.git && git -C srv/work/api.git config http.receivepack true
git init -q --bare srv/me/blog.git
node git-server.mjs &
~~~

السطر الأول هو الأهم: من غيره، git هيسأل الـ helper الحقيقي بتاع جهازك.

⚠️ **[[git credential fill]] على جهازك بتطبع التوكن بتاعك على الشاشة.** متشغّلهاش وإنت بتشارك الشاشة ولا تلزق ناتجها لحد. كل اللي تحت في المعمل.

---

## ١. git بيدوّر فين، بالترتيب

| | منين |
|---|---|
| 1 | اليوزر والباسورد جوه اللينك نفسه (بلاش، شوف جزء ٥) |
| 2 | [[credential.username]] لليوزر بس |
| 3 | كل [[credential.helper]] بالترتيب: system، ثم global، ثم local. أول واحد يكمّل الاتنين بيوقف الدوران |
| 4 | برنامج [[GIT_ASKPASS]]، ثم [[core.askPass]]، ثم [[SSH_ASKPASS]] |
| 5 | يسألك في الترمنال، إلا لو [[GIT_TERMINAL_PROMPT=0]] |

لو محدش رد:

~~~text git ls-remote http://localhost:8123/work/api.git
fatal: could not read Username for 'http://localhost:8123': terminal prompts disabled
~~~

الرسالة دي معناها «ملقتش حاجة أبعتها». و [[Authentication failed]] معناها «بعت، واترفضت». الفرق ده نص التشخيص.

### [[GIT_ASKPASS]] و [[core.askPass]]

برنامج git بينادي عليه مرتين، وكل مرة يدّيله السؤال، وياخد اللي اتطبع:

~~~sh askpass.sh
#!/bin/sh
case $1 in
  Username*) echo ahmed-work ;;
  Password*) echo "$LAB_TOKEN" ;;
esac
~~~

~~~text السؤالين اللي وصلوا
askpass: Username for 'http://localhost:8123':
askpass: Password for 'http://ahmed-work@localhost:8123':
~~~

ومع [[credential.username]] بيسأل الباسورد بس. ده اللي VS Code بيعمله لما يطلّعلك الشباك.

---

## ٢. Under the Hood: البروتوكول

~~~text printf 'protocol=https\nhost=git.example.com\n\n' | git credential fill
protocol=https
host=git.example.com
username=ahmed-work
password=tok-lab-9
~~~

سطور، وسطر فاضي في الآخر. اللي كتبته ناقص، وgit رجّعه كامل. المسار اتشال من غير ما يقول: السؤال بيبقى عن السيرفر كله، إلا لو [[credential.useHttpPath true]].

| الأمر | المعنى | اللي بيوصل للـ helper |
|---|---|---|
| [[git credential fill]] | هات اليوزر والباسورد | [[get]] |
| [[git credential approve]] | دول اشتغلوا، خزّنهم | [[store]] |
| [[git credential reject]] | دول اترفضوا، انساهم | [[erase]] |

~~~text helper بيسجّل بس، ودخول ناجح (git 2.56)
--- get
capability[]=authtype
capability[]=state
protocol=http
host=localhost:8123
wwwauth[]=Basic realm="lab"
--- store
protocol=http
host=localhost:8123
username=ahmed-work
password=***
~~~

سأل ([[get]])، وملقاش رد فسأل askpass، ونجح فقال له خزّن ([[store]]). ومع توكن غلط، آخر خطوة بتبقى [[erase]]. يعني **git بيمسح التوكن من المخزن لوحده أول ما يترفض**. (سطور [[capability]] مش موجودة في 2.43، والـ helper بيتجاهل أي سطر ميعرفوش.)

---

## ٣. الـ helpers الموجودة

| الـ helper | بيخزّن فين | يناسب |
|---|---|---|
| [[manager]] | Windows Credential Manager، وبيفتح المتصفح للدخول | ويندوز، وجاي مع Git |
| [[osxkeychain]] | Keychain | Mac |
| [[libsecret]] | مخزن سطح المكتب | Linux بواجهة |
| [[cache --timeout=3600]] | في الذاكرة، وبينسى | سيرفر بتدخله شوية |
| [[store]] | **نص مكشوف** في [[~/.git-credentials]] | معمل، أو جهاز مؤقت |

(أول تلاتة من الوثائق، متجرّبوش هنا.) [[git credential-store]] و [[git credential-cache]] اتجرّبوا:

~~~text store: git credential approve، وبعدها الملف
http://ahmed-work:tok-work-1@localhost%3a8123
~~~

على Ubuntu الملف [[-rw-------]]: إنت بس. ولسه أي برنامج بيشتغل باسمك يقدر يقراه.

قيمة [[credential.helper]] بتتفهم بتلات طرق:

| مكتوبة | git بيشغّل |
|---|---|
| [[store --file x]] | [[git credential-store --file x get]] |
| [[/path/helper]] | المسار ده وبعده [[get]] |
| [[!sh ...]] | سطر شل، وبعده [[get]] |

---

## ٤. حسابين على نفس السيرفر

عندك [[work/api]] بحساب، و [[me/blog]] بحساب. مع [[store]] العادي:

~~~text بعد دخول ناجح على work، جرّبنا me
fatal: Authentication failed for 'http://localhost:8123/me/blog.git/'
~~~

~~~text اللي فاضل في المخزن بعدها
(فاضي)
~~~

اتنين في ضربة: بعت توكن الشغل للمشروع الشخصي، اترفض، فـ git **مسح توكن الشغل السليم**. المرة الجاية ريبو الشغل هو اللي هيقع. ده سبب «كان شغال من شوية».

**الحل ١: [[credential.useHttpPath true]].** كل ريبو سؤال لوحده:

~~~text المخزن
http://ahmed:tok-me-1@localhost%3a8123/me/blog.git
http://ahmed-work:tok-work-1@localhost%3a8123/work/api.git
~~~

### [[credential.<url>.*]] و [[credential.username]]

**الحل ٢: إعداد لكل عنوان.** [[credential.URL.*]] بيتطبّق على أي عنوان بيبدأ بيه:

~~~ini ~/.gitconfig
[credential "https://git.example.com/work"]
	username = ahmed-work
	useHttpPath = true
[credential "https://git.example.com/me"]
	username = ahmed
~~~

واتأكد مين هيرد: [[git config --get-urlmatch credential.helper URL]]. لسيرفر بيفرّق بالحساب بس (زي GitHub)، [[credential.https://github.com.username]] جوه ملف [[includeIf]] بتاع فولدر الشغل بيكفي.

### الترتيب، وتصفيره

helper الـ system بيرد قبل بتاعك. عشان تلغي اللي فات، اكتب قيمة فاضية الأول:

~~~ini
[credential]
	helper =
	helper = cache --timeout=3600
~~~

القيمة الفاضية بتصفّر القايمة. من غيرها انت بتزوّد مش بتبدّل.

---

## ٥. التوكن في اللينك

[[git clone https://ahmed:TOKEN@host/x.git]] بيشتغل، وبيسيب التوكن في [[.git/config]] للأبد، وفي تاريخ الشل، وفي أي حد يعمل [[git remote -v]].

~~~bash
git remote set-url origin https://git.example.com/x.git     # نضّف اللينك
git config --global transfer.credentialsInUrl die           # وميحصلش تاني
~~~

~~~text
fatal: URL 'http://a:<redacted>@localhost:8123/work/api.git' uses plaintext credentials
~~~

وبعد التنضيف **بدّل التوكن**. تنضيف المكان مش بيرجّع اللي اتشاف.

### في الـ CI: helper من سطر واحد

~~~bash
git config --global credential.https://git.example.com.helper \
  '!f() { test "$1" = get && echo username=ci && echo "password=$CI_TOKEN"; }; f'
~~~

علامات التنصيص المفردة هي كل الفكرة: اللي بيتكتب في الملف هو **كلمة** [[$CI_TOKEN]] مش قيمتها. القيمة بتتقرا وقت الاستخدام من البيئة. و [[test "$1" = get]] عشان ميردش على [[store]] و [[erase]].

---

## ٦. A Custom Credential Cache: اكتب واحد

ملف مشترك في سيرفر داخلي، كل سطر [[host user token]]:

~~~sh git-credential-envfile
#!/bin/sh
# git-credential-envfile <file> <op>: كل سطر في الملف: host username token   (بيرد على get بس)
file=$1 op=$2 host= protocol=
[ "$op" = get ] || exit 0
while IFS='=' read -r key value; do
  case $key in host) host=$value ;; protocol) protocol=$value ;; '') break ;; esac
done
[ "$protocol" = https ] || [ "$__{host%%:*}" = localhost ] || exit 0
[ -r "$file" ] || exit 0
while read -r h user token; do
  [ "$h" = "$host" ] && { printf 'username=%s\npassword=%s\n' "$user" "$token"; exit 0; }
done < "$file"
~~~

~~~text printf 'protocol=https\nhost=git.example.com\n\n' | git credential fill
protocol=https
host=git.example.com
username=ci
password=tok-ci-2
~~~

أربع قواعد لأي helper:

1. اقرا لحد السطر الفاضي، وتجاهل أي مفتاح متعرفهوش.
2. مش عندك رد؟ اسكت واخرج بـ ٠. git هيسأل اللي بعدك.
3. [[store]] و [[erase]] اللي مبتدعمهمش: اخرج بـ ٠.
4. **متردش على [[http]]** لسيرفر حقيقي. التوكن هيتبعت مكشوف.

وعايز توقف السؤال خالص؟ اطبع [[quit=1]]. المشروع الكبير في الوحدة نسخة كاملة بـ Node واختبارات.

---

## ٧. الشبكة: [[http.proxy]] و [[http.postBuffer]] و [[http.lowSpeedLimit]] و [[http.lowSpeedTime]]

مش كل فشل في HTTPS توكن. اقرا الكلمة بعد [[unable to access]]:

| الرسالة | السبب | الحل |
|---|---|---|
| [[Could not resolve host]] | DNS، أو مفيش نت | جرّب اللينك في المتصفح |
| [[Failed to connect to localhost:9 over proxy]] | [[http.proxy]] أو [[http_proxy]] غلط أو قديم | [[git config --show-origin --get-all http.proxy]] |
| [[Operation too slow. Less than 1000 bytes/sec]] | [[http.lowSpeedLimit]] و [[http.lowSpeedTime]] متحددين | الشبكة، أو المهلة قصيرة |
| [[The requested URL returned error: 403]] | التوكن اتعرف، ومالوش صلاحية | صلاحيات التوكن، مش الـ helper |

**[[http.proxy]]:** [[git config --global http.proxy http://proxy.example:3128]]. وسيرفر داخلي من غيره: [[http.https://git.example.com.proxy]] بقيمة فاضية، أو [[no_proxy=git.example.com]].

**[[http.lowSpeedLimit]] و [[http.lowSpeedTime]]:** من غيرهم، اتصال ميت ممكن يوقّف الـ CI لحد ما المهمة كلها تتقفل. «أقل من ١٠٠٠ بايت في الثانية لمدة ٣ ثواني»:

~~~text git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=3 ls-remote .../slow/x.git
fatal: unable to access 'http://localhost:8123/slow/x.git/': Operation too slow. Less than 1000 bytes/sec transferred the last 3 seconds
~~~

ومن البيئة، لسكربت واحد من غير ما تلمس الإعدادات:

| المتغيّر | بدل |
|---|---|
| [[GIT_HTTP_LOW_SPEED_LIMIT]] | [[http.lowSpeedLimit]]: أقل سرعة مقبولة بالبايت في الثانية |
| [[GIT_HTTP_LOW_SPEED_TIME]] | [[http.lowSpeedTime]]: تستنى كام ثانية تحت السرعة دي |

في الـ CI خلي المدة ٣٠ ثانية مش ٣.

**[[http.postBuffer]]:** أشهر نصيحة غلط. push أكبر من ١ ميجا بيتبعت حتت (chunked). تكبير القيمة بيبعته مرة واحدة بطوله:

~~~text server.log: push حجمه ٣ ميجا، العادي، وبعده postBuffer=10485760
POST /work/api.git/git-receive-pack chunked user=ahmed-work -> 200
POST /work/api.git/git-receive-pack length=3201788 user=ahmed-work -> 200
~~~

بيفيد لو فيه proxy قديم مبيفهمش chunked بس. مبيسرّعش حاجة، وبياكل ذاكرة بحجمه. لـ push بيقع، شوف حد الحجم على السيرفر الأول.

⚠️ و [[http.sslVerify false]] بيخلي التوكن يتبعت لأي حد يعترض الاتصال. شهادة داخلية؟ [[http.sslCAInfo /path/ca.pem]].

---

## ٨. [[Authentication failed]]: الترتيب

1. **[[git remote get-url origin]].** اللينك صح؟ فيه يوزر قديم جواه؟
2. **مين هيرد؟** [[git config --show-origin --get-all credential.helper]].
3. **امسح وجرّب:** [[printf 'url=URL\n\n' | git credential reject]]. توكن قديم محفوظ هو السبب الأول.
4. **السيرفر قال إيه؟** [[GIT_TRACE_CURL=1]]. الـ [[Authorization]] بيطلع [[<redacted>]]، بس راجع الناتج قبل ما تبعته لحد برضه.
5. **[[404]] على ريبو إنت متأكد منه:** على GitHub معناها التوكن مالوش حق عليه، مش إنه مش موجود.

## الخلاصة

- [[could not read Username]] = ملقاش. [[Authentication failed]] = بعت غلط.
- حسابين على نفس السيرفر = [[useHttpPath]] أو إعداد لكل URL.
- في الـ CI: متغيّر بيئة وقت الاستخدام، مش قيمة في ملف.
- التوكن مبيدخلش في لينك.`,
          deep: {
            why: R`التوكن بيفتح كل ريبوهات حسابك. أغلب التسريبات مش اختراق: توكن في لينك clone على سيرفر قديم، أو في لوج CI. والناس بتعمل كده لأن الطريقة السليمة شكلها معقد. هي سطرين config.`,
            how: R`git بيستلم ٤٠١ ومعاها [[WWW-Authenticate]]، فيجمّع protocol و host، ويشغّل كل helper كعملية لوحدها ويكتب لها على stdin ويقرا stdout. أول ما يكمّل يوزر وباسورد يعيد الطلب. ٢٠٠ بتبعت [[store]] لكل الـ helpers، و ٤٠١ بتبعت [[erase]] ليهم كلهم. المتصفح اللي بيفتح مع [[manager]] هو الـ helper نفسه بيجيب توكن OAuth.`,
            when: R`جهازك الشخصي: مخزن النظام وخلاص، أو SSH. CI: helper من البيئة، أو توكن المنصة المؤقت. سيرفر بيعمل pull بس: deploy key بـ SSH للقراءة. و helper بإيدك لما التوكنات جاية من مكان خاص زي Vault.`,
            mistakes: R`تلخبط [[could not read Username]] بباسورد غلط. وتستخدم [[store]] على سيرفر مشترك. و helper بيرد على [[http]]. وتكبّر [[postBuffer]] كحل لأي حاجة. وتكتب التوكن بعلامات تنصيص مزدوجة في [[git config]] فيتخزّن بقيمته.`,
          },
          ref: [
            { t: "git docs: gitcredentials", url: "https://git-scm.com/docs/gitcredentials" },
            { t: "Pro Git: Credential Storage", url: "https://git-scm.com/book/en/v2/Git-Tools-Credential-Storage" },
            { t: "git docs: git-credential", url: "https://git-scm.com/docs/git-credential" },
            { t: "git docs: gitfaq (Credentials)", url: "https://git-scm.com/docs/gitfaq#_credentials" },
          ],
          pre: ["git/git remote / push / pull", "git/git remote show و set-url و rename", { to: "git/git config --show-scope و --file و include.path", why: R`الـ helpers بتتجمع من كل الملفات` }],
          practice: [
            { lvl: 'سريع', t: R`helper سجّل الأوامر دي بالترتيب: [[get]]، وبعدها [[erase]]. والمرة اللي بعدها: [[get]]، وبعدها [[store]]. احكي اللي حصل في المرتين، وقول لو التوكن المحفوظ كان هيرد في التالتة.`, done: R`أربع خطوات، وكل واحدة قصادها رد السيرفر.`, sol: R`- **المرة الأولى:** git سأل، وجاله توكن (من المخزن أو منك)، والسيرفر رد ٤٠١، فقال انساه.
- **المرة التانية:** سأل، والمخزن فاضي فاتسألت إنت أو askpass، والسيرفر رد ٢٠٠، فقال خزّنه.
- **التالتة:** المخزن هيرد من غير ما حد يسألك.

~~~text توكن غلط (git 2.56)
--- erase
protocol=http
host=localhost:8123
username=ahmed-work
password=***
wwwauth[]=Basic realm="lab"
~~~` },
            { lvl: 'تطبيق', t: R`شخّص: كل ما تعمل push لمشروعك الشخصي، مشروع الشغل على نفس السيرفر بيطلب دخول من جديد، والعكس. [[credential.helper=store]]. اثبتها من [[server.log]] ومن ملف المخزن، وحلها.`, done: R`الاتنين شغالين ورا بعض مرتين من غير أي سؤال.`, sol: R`~~~text server.log (آخر سطرين)
GET /me/blog.git/info/refs length=0 user=- -> 401
GET /me/blog.git/info/refs length=0 user=ahmed-work -> 401
~~~

راح لـ [[/me/]] بيوزر الشغل. والمخزن بعدها فاضي: الرفض مسحه.

~~~bash
git config --global credential.useHttpPath true
for r in work/api.git me/blog.git; do git ls-remote --heads "http://localhost:8123/$r" | wc -l; done
~~~

أول مرة هيسألك لكل ريبو مرة واحدة، وبعدها:

~~~text المخزن
http://ahmed:tok-me-1@localhost%3a8123/me/blog.git
http://ahmed-work:tok-work-1@localhost%3a8123/work/api.git
~~~

لو عندك عشرين ريبو شغل، الأحسن تسيبها مقفولة وتحدد [[credential.URL.username]]: نفس اليوزر = نفس التوكن لكلهم.` },
            { lvl: 'تطبيق', t: R`job في الـ CI محتاج يسحب من [[https://git.example.com]] وعنده [[CI_TOKEN]] في البيئة. ظبّطه بحيث: التوكن ميظهرش في أي ملف ولا لوج ولا لينك، ولو التوكن ناقص الـ job يقع في ثواني برسالة مفهومة، ولو الشبكة واقفة ميستناش ساعة.`, done: R`[[grep]] على ملف الـ config بيلاقي الاسم مش القيمة، ومن غير التوكن بيقع قبل أي اتصال.`, sol: R`~~~bash
: "$__{CI_TOKEN:?CI_TOKEN مش متحدد في إعدادات الـ CI}"
export GIT_TERMINAL_PROMPT=0 GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=30
git config --global credential.https://git.example.com.helper \
  '!f() { test "$1" = get && echo username=ci && echo "password=$CI_TOKEN"; }; f'
git ls-remote --heads https://git.example.com/acme/api.git >/dev/null
~~~

- **[[$__{CI_TOKEN:?...}]]:** لو فاضي، السكربت يقف هنا. من غيرها الـ helper هيبعت باسورد فاضي، والرسالة [[Authentication failed]] هتبعتك تدوّر في مكان غلط.
- **على العنوان ده بس:** لو submodule بيشاور على سيرفر تاني، التوكن ميروحلوش.
- **[[ls-remote]]** فحص سريع قبل الشغل الطويل.
- ومتحطش [[set -x]] في السكربت ده.` },
            { lvl: 'تطبيق', t: R`تلات زملا كل واحد عنده مشكلة push، وكلهم سمعوا «كبّر [[http.postBuffer]]». الرسايل: (أ) [[Failed to connect to proxy.old port 3128]]. (ب) [[Operation too slow. Less than 1000 bytes/sec transferred the last 5 seconds]]. (ج) [[RPC failed; HTTP 413]]. لكل واحد: السبب، والأمر اللي يثبته، والحل.`, done: R`ولا واحد من التلاتة حله postBuffer.`, sol: R`**أ: proxy قديم.** [[git config --show-origin --get-all http.proxy; env | grep -i _proxy]]. شيله من المكان اللي ظهر فيه، أو استثني السيرفر:

~~~text proxy غلط، وبعده استثناء السيرفر
fatal: unable to access 'http://localhost:8123/work/api.git/': Failed to connect to localhost:9 over proxy localhost after 203 ms: Could not connect to server
1
~~~

**ب: مهلة قصيرة.** [[git config --show-origin --get-regexp lowspeed]]. ٥ ثواني قليلة: السيرفر ممكن يقعد يجهّز أكتر من كده من غير ما يبعت حاجة. خليها ٣٠ أو ٦٠.

**ج: السيرفر رافض الحجم.** ٤١٣ = Request Entity Too Large. في nginx اسمها [[client_max_body_size]]. الحل هناك، أو تدوّر على الملف الكبير اللي مكانش المفروض يترفع. [[postBuffer]] الكبير بيقلل احتمال النجاح هنا، لأنه بيبعت كله في طلب واحد بطوله.` },
            { lvl: 'تحدي', t: R`اكتب [[git-credential-envfile]] من دماغك من غير ما تبص على الشرح: ملف [[host user token]]، بيرد على [[get]] بس، ومبيردش على [[http]] إلا لو [[localhost]]. اختبره بـ [[git credential fill]] على ٣ حالات، وبعدها بالسيرفر، وبعدها بتوكن قديم.`, done: R`الحالات: بيرد على https، وساكت على http، وساكت على سيرفر ميعرفوش. والتوكن القديم بيقع بـ Authentication failed.`, sol: R`الكود كله في جزء ٦. الاختبار:

~~~bash
git config --global credential.helper "!sh '$PWD/git-credential-envfile' '$PWD/tokens'"
~~~

~~~text نفس السيرفر بـ http
fatal: could not read Username for 'http://git.example.com': terminal prompts disabled
~~~

~~~text سيرفر مش في الملف
fatal: could not read Username for 'https://other.example': terminal prompts disabled
~~~

~~~text السيرفر المحلي، وبعده بتوكن قديم في الملف
e233c3b4686b49c12f31d0490059dce46a408a44	refs/heads/main
fatal: Authentication failed for 'http://localhost:8123/work/api.git/'
~~~

- **التوكن القديم فضل في الملف:** الـ helper بيتجاهل [[erase]]. ده مقصود هنا، لأن الملف بيديره حد تاني. بس معناها إن كل محاولة هتقع لحد ما الملف يتحدّث.
- **[[while IFS='=' read -r key value]]:** لو التوكن نفسه فيه [[=]]، بيفضل سليم، لأن [[value]] بتاخد كل الباقي.
- **المسار بين علامتين مفردتين** جوه القيمة، عشان فولدر فيه مسافة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_CONFIG_GLOBAL="$PWD/g.conf" GIT_CONFIG_NOSYSTEM=1 GIT_TERMINAL_PROMPT=0; unset GIT_ASKPASS SSH_ASKPASS; git config --global credential.helper ''
ask() { printf "url=$1\n\n" | git "$__{@:2}" credential fill 2>&1 | grep -E '^(username|password|path|fatal)' | tr '\n' ' '; echo; }
ask https://git.example.com/a.git
git config --global credential.https://git.example.com.helper '!f() { test "$1" = get && echo username=ci && echo "password=$CI_TOKEN"; }; f'
CI_TOKEN=tok-lab-1 ask https://git.example.com/a.git; grep -c tok-lab g.conf
CI_TOKEN=tok-lab-1 ask https://other.example/a.git
git config --global --add credential.helper "store --file '$PWD/creds'"
printf 'url=https://x.example\nusername=a\npassword=tok-lab-2\n\n' | git credential approve; cat creds; ask https://x.example/any.git
printf 'url=https://x.example\nusername=a\npassword=tok-lab-2\n\n' | git credential reject; ask https://x.example/any.git
ask https://x.example/b.git -c credential.helper='!echo username=u; echo password=p; true' -c credential.useHttpPath=true
git -c credential.helper= -c credential.helper='!echo quit=1; true' credential fill <<< $'url=https://x.example\n' 2>&1 | grep -c 'told us to quit'`, expect: [R`fatal: could not read Username for 'https://git.example.com': terminal prompts disabled`, R`username=ci password=tok-lab-1`, R`0`, R`fatal: could not read Username for 'https://other.example': terminal prompts disabled`, R`https://a:tok-lab-2@x.example`, R`username=a password=tok-lab-2`, R`fatal: could not read Username for 'https://x.example': terminal prompts disabled`, R`path=b.git username=u password=p`, R`1`] },
          ],
        },
      ],
    },
]);
