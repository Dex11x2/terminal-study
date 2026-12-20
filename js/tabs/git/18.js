// تكملة تاب git: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/git/01.js (شرح حقول الدرس في أوله)
MORE("git", [
    {
      t: "GitHub نفسه: الريبو والناس والأمان والمجتمع",
      l: 2,
      time: R`حوالي ١٢ ساعة (١١ درس، و ٥٥ تمرين، و ٦ مشاريع بحلولها)`,
      n: R`git على جهازك خلصنا منه. هنا GitHub كموقع: حساب محمي، وريبو أي حد يفهمه ويساهم فيه، و issues ولوحة شغل، وصلاحيات لفريق، و Copilot و Codespaces، وسيرفر بيسمع من GitHub ويرد عليه، وموقع Pages على دومين بتاعك. وبيغطي أهداف شهادة GitHub Foundations (GH-900)`,
      goal: [
        R`تشرح ليه git موزّع، وتختار طريقة شغل لفريق من ٢ أو ٢٠، وتطلّع رقم build و ملاحظات إصدار من التاريخ.`,
        R`تقفل حسابك بـ passkey و 2FA، وتعمل token بأقل صلاحية، وتلاقي أي token متساب في الملفات.`,
        R`تجهّز ريبو كامل: README و CONTRIBUTING و CODEOWNERS وقوالب، وتتأكد منه بسكربت.`,
        R`تكتب وصف PR بجداول وتنبيهات و checklist، وتنظّم الشغل بـ labels و milestones و Projects.`,
        R`تقول صلاحية أي واحد على أي ريبو جاية منين، وتقرا الـ audit log بعد حادثة.`,
        R`تختار بين github.dev و Codespace وجهازك، وتراجع كود كتبه agent.`,
        R`تستقبل webhook موقّع، وترجّع النتيجة على الـ commit والـ PR من الـ REST API.`,
        R`تنشر موقع على دومين بتاعك من غير ما تضيّع داتا المستخدمين.`,
      ],
      use: {
        work: R`«ادي صاحبنا الجديد صلاحية»، و «الـ PR واقف ليه؟»، و «اربط الدومين»، و «مين غيّر الريبو ده لعام؟»: أسئلة أول شهر في أي فريق. واللي بيجاوب عليها من غير ما يدوس عشوائي بيبقى هو صاحب الريبو فعلًا.`,
        cs: R`تحت الواجهة دي أفكار عامة: صلاحيات بتتجمع والأعلى بيكسب، و HMAC بيثبت مين بعت، وطابور بيفصل الاستلام عن الشغل، و origin في المتصفح بيفصل المواقع عن بعض، وذاكرة مؤقتة في الـ DNS بتتأخر عن الحقيقة.`,
        prog: R`هتكتب فاحص ريبو، وتقرير نبض، ومحرك CODEOWNERS زي بتاع GitHub، وفاحص سجلات دومين، وسيرفر deploy بيسمع من GitHub ويكتب النتيجة على الـ commit، ومراجعة شهرية لصلاحيات شركة. والمتوسطين والكبير باختبارات.`,
      },
      lab: R`mkdir -p ~/lab/github && cd ~/lab/github
node -v     # محتاج 22 أو أحدث
# مفيش حاجة في الوحدة دي لازم تتعمل على حسابك الحقيقي.
# اللي محتاج GitHub بنشغّله على fake-github.mjs (المشروع الكبير)، والقراية من API العام من غير دخول`,
      pre: [
        { to: "git/git remote / push / pull", why: R`push و pull والـ remote` },
        { to: "git/branch protection و CODEOWNERS", why: R`القواعد على main` },
        { to: "git/git و GitHub Actions", why: R`الـ workflow وأول check` },
      ],
      projects: [
        { lvl: 'صغير', t: R`[[repo-health.sh]]: الريبو جاهز لحد غيرك؟`, what: R`سكربت بيدوّر على ملفات الريبو الأساسية في كل الأماكن اللي GitHub بيدوّر فيها، ويتأكد إن الـ README فيه أمر يتنسخ ومفيهوش رابط مكسور. من درسين «README و CONTRIBUTING» و «issues و labels».`, done: R`على ريبو كامل كله ✓ و «تمام»، وعلى ريبو فاضي «ناقص 8» وكود خروج 1.`, sol: R`## شكله

~~~text bash repo-health.sh   (ريبو كامل)
✓ README: README.md
✓ LICENSE: MIT License
✓ CONTRIBUTING: CONTRIBUTING.md
✓ SECURITY: SECURITY.md
✓ CODEOWNERS: .github/CODEOWNERS
✓ issue form: 1 قالب
✓ PR template: .github/pull_request_template.md
تمام
~~~

~~~text ريبو فيه README بس
✓ README: README.md
  ! README.md: مفيش أمر واحد يتنسخ
✗ LICENSE: مش موجود (LICENSE)
✗ CONTRIBUTING: مش موجود (.github/CONTRIBUTING.md)
✗ SECURITY: مش موجود (.github/SECURITY.md)
✗ CODEOWNERS: مش موجود (.github/CODEOWNERS)
✗ issue form: مش موجود (.github/ISSUE_TEMPLATE/*.yml)
✗ PR template: مش موجود (.github/pull_request_template.md)
  ! README.md: رابط مكسور docs/guide.md
ناقص 8
~~~

## الكود

~~~bash repo-health.sh
#!/usr/bin/env bash
# repo-health.sh [folder]: ملفات المجتمع موجودة في مكانها، ومش مجرد ملف فاضي؟
cd "$__{1:-.}" || exit 2
miss=0
place() { # place <الاسم> <المسارات المقبولة بالترتيب>
  local name=$1 f; shift
  for f in "$@"; do git ls-files --error-unmatch "$f" >/dev/null 2>&1 && { found=$f; return 0; }; done
  echo "✗ $name: مش موجود ($1)"; miss=$((miss + 1)); return 1
}
need() { # need <النص (regex)> <الوصف>: جوه آخر ملف اتلاقى
  grep -qiE "$1" "$found" && return
  echo "  ! $found: $2"; miss=$((miss + 1))
}
place README .github/README.md README.md docs/README.md && { echo "✓ README: $found"; need '$__bt$__bt$__bt' 'مفيش أمر واحد يتنسخ'; need '^#{1,3} ' 'من غير عناوين'; }
place LICENSE LICENSE LICENSE.md LICENSE.txt && { echo "✓ LICENSE: $(head -1 "$found")"; need 'copyright|apache|gnu' 'شكله مش نص رخصة'; }
place CONTRIBUTING .github/CONTRIBUTING.md CONTRIBUTING.md docs/CONTRIBUTING.md && { echo "✓ CONTRIBUTING: $found"; need 'test' 'مش بيقول يشغّل الاختبارات إزاي'; }
place SECURITY .github/SECURITY.md SECURITY.md docs/SECURITY.md && { echo "✓ SECURITY: $found"; need '@|report a vulnerability' 'مفيش طريقة تواصل'; }
place CODEOWNERS .github/CODEOWNERS CODEOWNERS docs/CODEOWNERS && echo "✓ CODEOWNERS: $found"
place "issue form" '.github/ISSUE_TEMPLATE/*.yml' '.github/ISSUE_TEMPLATE/*.md' && echo "✓ issue form: $(git ls-files '.github/ISSUE_TEMPLATE/*' | grep -vc config) قالب"
place "PR template" .github/pull_request_template.md pull_request_template.md docs/pull_request_template.md .github/PULL_REQUEST_TEMPLATE.md && echo "✓ PR template: $found"
# روابط نسبية مكسورة في أي ملف markdown
while IFS=: read -r file link; do
  target=$__{link%%#*}; [ -z "$target" ] && continue
  case $target in http*|mailto:*) continue ;; /*) path=.$target ;; *) path=$(dirname "$file")/$target ;; esac
  [ -e "$path" ] || { echo "  ! $file: رابط مكسور $target"; miss=$((miss + 1)); }
done < <(git ls-files '*.md' | while IFS= read -r m; do grep -oE '\]\([^) ]+\)' "$m" | sed -E "s#^\]\((.*)\)#$m:\1#"; done)
[ "$miss" -eq 0 ] && echo "تمام" || echo "ناقص $miss"
[ "$miss" -eq 0 ]
~~~

## الشرح

- **بيقرا [[git ls-files]] مش الفولدر:** ملف موجود عندك ومش معمول له commit، GitHub مش شايفه. ده أول سبب لـ «أنا حاطط LICENSE!».
- **كذا مكان لكل ملف:** GitHub بيقبل [[CONTRIBUTING.md]] في الجذر أو [[.github/]] أو [[docs/]]، فـ [[place]] بتجرّبهم بالترتيب وتقف عند أول واحد.
- **الروابط النسبية بس** هي اللي بتتفحص. الروابط اللي بره محتاجة نت، ومكانها CI أسبوعي مش كل مرة.
- **كود خروج 1** لو فيه ناقص، فتقدر تحطه في workflow ويوقّف الـ PR.

## الغلط الشائع

تحط الفحص وتقفل الـ PRs عليه من أول يوم في ريبو قديم. شغّله شهر بيقول ومبيمنعش، وبعدين امنع.` },
        { lvl: 'صغير', t: R`[[pulse.sh]]: نبض أي ريبو من غير نت`, what: R`زي تاب Insights، بس على أي ريبو عندك حتى لو مش على GitHub: كام commit، ومين، وأكتر ملفات بتتغيّر، والسؤال اللي Insights مبيجاوبوش: أنهي فولدر شخص واحد بس هو اللي فاهمه. من درس «fork ولا template».`, done: R`على ريبو المعمل قال إن [[api/]] مع Mona لوحدها، وعلى فترة فاضية قال آخر حركة إمتى من غير error.`, sol: R`## شكله

~~~text bash pulse.sh 2026-12-01   ثم   2026-12-15
من 2026-12-01: 5 commit، و 0 دمج

مين:
     3	Mona
     1	Ahmed
     1	Sara

أكتر ملفات اتغيّرت:
      3 web/cart.css
      3 api/pay.mjs

فولدرات شخص واحد بس هو اللي فاهمها:
  api/  Mona (3 تعديل)

مفيش commits من 2026-12-15. آخر حركة: 2026-12-12
~~~

## الكود

~~~bash pulse.sh
#!/usr/bin/env bash
# pulse.sh [since]   نبض الريبو من التاريخ المحلي، زي Insights بس من غير نت وعلى أي ريبو
set -euo pipefail
since=$__{1:-30.days}
git rev-parse --git-dir >/dev/null
range=(--since="$since" --no-merges)

total=$(git rev-list --count "$__{range[@]}" HEAD)
if [ "$total" -eq 0 ]; then echo "مفيش commits من $since. آخر حركة: $(git log -1 --format=%cs)"; exit 0; fi

echo "من $since: $total commit، و $(git rev-list --count --since="$since" --merges HEAD) دمج"
echo
echo "مين:"
git shortlog -sn "$__{range[@]}" HEAD | head -5

echo
echo "أكتر ملفات اتغيّرت:"
git log "$__{range[@]}" --name-only --format= | sort | uniq -c | sort -rn | head -5

echo
echo "فولدرات شخص واحد بس هو اللي فاهمها:"
git log "$__{range[@]}" --format='@%an' --name-only |
  awk '/^@/ { who = substr($0, 2); next }
       /\// { split($0, p, "/"); n[p[1]]++; if (!seen[p[1], who]++) { people[p[1]]++; last[p[1]] = who } }
       END { for (d in n) if (people[d] == 1 && n[d] > 1) { print "  " d "/  " last[d] " (" n[d] " تعديل)"; any = 1 }
             if (!any) print "  مفيش" }' | sort
~~~

## جرّبه

~~~bash
cd أي-ريبو-عندك
bash ~/lab/github/pulse.sh 90.days
~~~

## الشرح

- **[[--since]]** بتفهم [[30.days]] و [[2026-12-01]] و [["last monday"]]. وبتبص على تاريخ الـ **committer**، فبعد rebase كبير كل حاجة هتبان جديدة.
- **[[--no-merges]]:** الدمج مش شغل حد، وبيزوّد أرقام اللي بيدوس الزرار.
- **الـ awk الأخير:** سطر [[@الاسم]] بيفتح commit، والملفات اللي بعده بتاعته. بنعد لكل فولدر كام شخص مختلف. واحد بس ومعاه أكتر من تعديل؟ ده خطر لو أخد إجازة.
- **الفترة الفاضية** بتتفحص الأول، وإلا الأقسام كلها بتطبع عناوين من غير كلام.

## الغلط الشائع

تستخدم عدد الـ commits لتقييم الناس. واحد بيعمل commit كل سطر، وواحد بيعمل squash لأسبوع شغل. الأرقام دي بتسأل أسئلة («مين يقدر يراجع مع Mona؟»)، مش بتحكم على حد.` },
        { lvl: 'متوسط', t: R`[[who-reviews]]: الـ PR ده مستني مين؟`, what: R`محرك CODEOWNERS زي بتاع GitHub: من الملف وقايمة الملفات اللي اتغيّرت يقولك مين هيتطلب، وإيه اللي من غير صاحب، وأنهي سطر GitHub هيتخطّاه في سكوت. من درسين «README و CONTRIBUTING» و «roles و teams»، وفيه ١٣ اختبار.`, done: R`الـ ١٣ اختبار خضر، وصاحب الـ PR مبيطلعش مراجع لنفسه، والنمط المش مدعوم بيطلع عليه تحذير.`, sol: R`## شكله

~~~text git diff --name-only main...HEAD | node who-reviews.mjs .github/CODEOWNERS @mona-dev
@acme-co/docs
   README.md
@acme-co/backend
   src/api/notes.js
@acme-co/core
   src/ui/list.js
من غير صاحب (أي حد بصلاحية write):
   src/api/health.js
~~~

~~~text CODEOWNERS فيه نمط GitHub مش بيدعمه
! سطر 1: !src/x.js مش مدعوم، GitHub هيتخطّاه
@b
   a.js
~~~

## الكود

~~~js owners.mjs
// owners.mjs: مين يراجع الـ PR ده؟ بقواعد CODEOWNERS
export function toRegExp(pattern) {
  let p = pattern
  const anchored = p.startsWith('/') || p.slice(0, -1).includes('/')
  if (p.startsWith('/')) p = p.slice(1)
  const folder = p.endsWith('/')
  if (folder) p = p.slice(0, -1)
  const body = p.split(/(\*\*\/|\/\*\*|\*|\?)/).map(x =>
    x === '**/' ? '(?:.*/)?' : x === '/**' ? '/.*' : x === '*' ? '[^/]*' : x === '?' ? '[^/]'
      : x.replace(/[.+^$(){}|[\]\\]/g, '\\$&')).join('')
  const tail = folder ? '/.*' : /\/\*$/.test(p) ? '' : '(?:/.*)?'     // docs/* مبتنزلش في فولدر جوه
  return new RegExp('^' + (anchored ? '' : '(?:.*/)?') + body + tail + '$')
}

export function parse(text) {
  const rules = []
  text.split(/\r?\n/).forEach((raw, i) => {
    const [pattern, ...rest] = raw.replace(/(^|\s)#.*$/, '').trim().split(/\s+/)
    if (!pattern) return
    const bad = pattern.startsWith('!') || pattern.startsWith('\\') || pattern.includes('[')
    rules.push({ line: i + 1, pattern, owners: rest, bad, re: bad ? null : toRegExp(pattern) })
  })
  return rules
}

export function ownerOf(rules, file) {
  return rules.findLast(r => !r.bad && r.re.test(file)) ?? null       // آخر سطر ينطبق بيكسب
}

export function reviewers(rules, files, author) {
  const ask = new Map(), free = []
  for (const file of files) {
    const rule = ownerOf(rules, file)
    if (!rule?.owners.length) { free.push(file); continue }
    const key = rule.owners.join(' ')
    if (!ask.has(key)) ask.set(key, { owners: rule.owners.filter(o => o !== author), files: [] })
    ask.get(key).files.push(file)
  }
  return { ask: [...ask.values()], free }
}
~~~

~~~js who-reviews.mjs
// git diff --name-only main...HEAD | node who-reviews.mjs .github/CODEOWNERS [@صاحب-الـ-PR]
import { readFileSync } from 'node:fs'
import { parse, reviewers } from './owners.mjs'

const [file, author] = process.argv.slice(2)
const rules = parse(readFileSync(file, 'utf8'))
const files = readFileSync(0, 'utf8').split(/\r?\n/).filter(Boolean)

for (const r of rules.filter(r => r.bad)) console.log($__bt! سطر $__{r.line}: $__{r.pattern} مش مدعوم، GitHub هيتخطّاه$__bt)
const { ask, free } = reviewers(rules, files, author)
for (const { owners, files } of ask) {
  console.log($__bt$__{owners.length ? owners.join(' أو ') : '(صاحب الـ PR بس: محتاج مراجع تاني)'}$__bt)
  for (const f of files) console.log($__bt   $__{f}$__bt)
}
if (free.length) console.log($__btمن غير صاحب (أي حد بصلاحية write):\n   $__{free.join('\n   ')}$__bt)
process.exitCode = rules.some(r => r.bad) ? 1 : 0
~~~

~~~js owners.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { parse, ownerOf, reviewers } from './owners.mjs'

const owner = (text, file) => ownerOf(parse(text), file)?.owners.join(' ') ?? null
const cases = [
  ['*.js @js', 'src/a/b.js', '@js', 'امتداد في أي فولدر'],
  ['/build/logs/ @ops', 'build/logs/x/y.log', '@ops', 'فولدر من أول الريبو'],
  ['/build/logs/ @ops', 'app/build/logs/y.log', null, 'الشرطة الأولى بتثبّته في أول الريبو'],
  ['docs/* @docs', 'docs/start.md', '@docs', 'ملف جوه docs علطول'],
  ['docs/* @docs', 'docs/app/fix.md', null, 'ومش اللي أعمق'],
  ['apps/ @apps', 'x/apps/y/z.txt', '@apps', 'فولدر في أي مكان'],
  ['**/logs @ops', 'deeply/nested/logs/a.txt', '@ops', 'logs في أي عمق'],
  ['/apps/ @a\n/apps/github', 'apps/github/x.js', '', 'سطر من غير صاحب بيشيل الملكية'],
  ['* @core\n*.js @js', 'a.js', '@js', 'آخر سطر بيكسب'],
  ['*.js @js\n* @core', 'a.js', '@core', 'العام لو في الآخر بياكل الباقي'],
  ['*.JS @js', 'a.js', null, 'حالة الحروف بتفرق'],
]
for (const [text, file, want, why] of cases) test(why, () => assert.equal(owner(text, file), want))

test('اللي مش مدعوم بيتعلّم عليه', () => {
  assert.deepEqual(parse('!x.js @a\n[ab].js @b\n\\#x @c\nok.js @d # تعليق').map(r => r.bad), [true, true, true, false])
})
test('صاحب الـ PR مبيراجعش لنفسه', () => {
  const { ask, free } = reviewers(parse('* @core\n/api/ @back @mona\n/api/h.js'), ['api/a.js', 'x.txt', 'api/h.js'], '@mona')
  assert.deepEqual(ask.map(a => a.owners), [['@back'], ['@core']])
  assert.deepEqual(free, ['api/h.js'])
})
~~~

~~~text node --test owners.test.mjs
✔ امتداد في أي فولدر (2.9785ms)
✔ فولدر من أول الريبو (0.5713ms)
✔ الشرطة الأولى بتثبّته في أول الريبو (0.3215ms)
✔ ملف جوه docs علطول (0.3313ms)
✔ ومش اللي أعمق (0.2535ms)
✔ فولدر في أي مكان (0.233ms)
✔ logs في أي عمق (0.4577ms)
✔ سطر من غير صاحب بيشيل الملكية (0.3159ms)
✔ آخر سطر بيكسب (0.398ms)
✔ العام لو في الآخر بياكل الباقي (0.4491ms)
✔ حالة الحروف بتفرق (0.2931ms)
✔ اللي مش مدعوم بيتعلّم عليه (1.7196ms)
✔ صاحب الـ PR مبيراجعش لنفسه (0.8654ms)
ℹ tests 13
ℹ suites 0
~~~

## الشرح

- **آخر سطر بيطابق بيكسب**، مش الأكثر تحديدًا ولا الأول. عشان كده السطر العام [[*]] لازم يبقى فوق. فيه اختبار باسمه.
- **سطر من غير صاحب** مش غلطة: بيشيل الملكية عن فولدر جوه فولدر مملوك.
- **الأنماط شبه [[.gitignore]] ومش هي:** مفيش [[!]]، ولا [[\#]]، ولا أقواس [[[a-z]]]. GitHub بيتخطّى السطر ومبيقولش، والأداة بتقول.
- **القراية من stdin** ([[readFileSync(0)]]) بتخلّي الأداة تشتغل مع أي مصدر: [[git diff]]، أو API، أو ملف.
- **منفصلين:** [[owners.mjs]] منطق من غير ملفات ولا طباعة، فاختباره نصوص جوه نصوص.

## الغلط الشائع

تكتب CODEOWNERS وتنسى إن الفريق لازم معاه **write** على الريبو. الملف سليم، والأداة دي هتقول سليم، و GitHub مش هيطلب حد. راجعه مع [[access.mjs]] من درس الصلاحيات.` },
        { lvl: 'متوسط', t: R`[[dns-check.mjs]]: سجلات الدومين صح ولا لأ، ومن أكتر من مكان`, what: R`أداة بتسأل كذا resolver عن كل السجلات اللي Pages محتاجها، وتقول المشكلة والحركة اللي تتعمل في اللوحة. من درس «GitHub Pages و custom domain»، وفيها ٨ اختبارات من غير نت.`, done: R`على السجلات السليمة «تمام» وكود 0، وعلى البايظة خمس ملاحظات وكود 1، و resolver واقع مبيتحسبش «مفيش سجلات».`, sol: R`## شكله

~~~text واحد سليم، وواحد لسه ماسك القديم

127.0.0.1:5301  تمام

127.0.0.1:5302  
  x  A زيادة: 203.0.113.10
     الحل: امسحه. غالبًا صفحة «الدومين محجوز» بتاعة الشركة، ونص الزوار بيروحوله
  x  A ناقص: 185.199.108.153 185.199.109.153 185.199.110.153 185.199.111.153
     الحل: ضيفه جنب الموجود (Add additional)
  x  مفيش CNAME لـ www
     الحل: www ← acme-notes.github.io
  x  الدومين مش متوثّق (مفيش TXT)
     الحل: Settings ← Pages ← Add a domain، والاسم _github-pages-challenge-acme-notes
exit=1
~~~

~~~text سجلات بايظة

127.0.0.1:5303  
  x  A زيادة: 203.0.113.10
     الحل: امسحه. غالبًا صفحة «الدومين محجوز» بتاعة الشركة، ونص الزوار بيروحوله
  x  A ناقص: 185.199.111.153
     الحل: ضيفه جنب الموجود (Add additional)
  x  www رايح لـ acme-notes.github.io.notes-lab.example
     الحل: لوحة الشركة زوّدت الدومين في الآخر. اكتبها acme-notes.github.io. بنقطة في النهاية
  x  الدومين مش متوثّق (مفيش TXT)
     الحل: Settings ← Pages ← Add a domain، والاسم _github-pages-challenge-acme-notes
  x  فيه wildcard: أي اسم بيرد (203.0.113.10)
     الحل: امسح سجل *. ده باب لحد ياخد subdomain باسمك
exit=1
~~~

(الدومين مخترع. اتجرّب على سيرفرات DNS صغيرة على الجهاز بـ [[dnsmasq]]، و [[--at]] بتقول اسأل مين. من غيرها بيسأل [[1.1.1.1]] و [[8.8.8.8]].)

## الكود

~~~js dns-check.mjs
// node dns-check.mjs <domain> <github-user> [--at ip[:port],ip[:port]]
// بيفحص سجلات دومين مربوط بـ GitHub Pages من أكتر من resolver. كود الخروج 1 لو فيه مشكلة
import { Resolver } from 'node:dns/promises'

export const V4 = ['185.199.108.153', '185.199.109.153', '185.199.110.153', '185.199.111.153']
export const V6 = ['2606:50c0:8000::153', '2606:50c0:8001::153', '2606:50c0:8002::153', '2606:50c0:8003::153']

const EMPTY = new Set(['ENODATA', 'ENOTFOUND'])
const ask = async (r, name, type) => {
  try { return (await r.resolve(name, type)).flat() } catch (e) { if (EMPTY.has(e.code)) return []; throw e }
}

export async function check(domain, user, resolver) {
  const bad = [], say = (what, fix) => bad.push($__bt$__{what}\n     الحل: $__{fix}$__bt)
  const pages = $__bt$__{user}.github.io$__bt
  const [a, aaaa, www, txt, wild] = await Promise.all([
    ask(resolver, domain, 'A'), ask(resolver, domain, 'AAAA'), ask(resolver, $__btwww.$__{domain}$__bt, 'CNAME'),
    ask(resolver, $__bt_github-pages-challenge-$__{user}.$__{domain}$__bt, 'TXT'), ask(resolver, $__btno-such-name-9x.$__{domain}$__bt, 'A'),
  ])

  const extra = a.filter(ip => !V4.includes(ip)), missing = V4.filter(ip => !a.includes(ip))
  if (extra.length) say($__btA زيادة: $__{extra.join(' ')}$__bt, 'امسحه. غالبًا صفحة «الدومين محجوز» بتاعة الشركة، ونص الزوار بيروحوله')
  if (!a.length) say('مفيش A خالص', $__btضيف الأربعة: $__{V4.join(' ')}$__bt)
  else if (missing.length) say($__btA ناقص: $__{missing.join(' ')}$__bt, 'ضيفه جنب الموجود (Add additional)')

  const odd = aaaa.filter(ip => !V6.includes(ip))
  if (odd.length) say($__btAAAA غريب: $__{odd.join(' ')}$__bt, 'امسحه، وإلا اللي عنده IPv6 هيروح لمكان تاني')

  const target = www[0]?.toLowerCase().replace(/\.$/, '')
  if (!target) say('مفيش CNAME لـ www', $__btwww ← $__{pages}$__bt)
  else if (target !== pages.toLowerCase()) say($__btwww رايح لـ $__{target}$__bt, target.endsWith($__bt.$__{domain}$__bt)
    ? $__btلوحة الشركة زوّدت الدومين في الآخر. اكتبها $__{pages}. بنقطة في النهاية$__bt
    : $__btالمفروض $__{pages}، من غير اسم الريبو ومن غير https$__bt)

  if (!txt.length) say('الدومين مش متوثّق (مفيش TXT)', $__btSettings ← Pages ← Add a domain، والاسم _github-pages-challenge-$__{user}$__bt)
  if (wild.length) say($__btفيه wildcard: أي اسم بيرد ($__{wild[0]})$__bt, 'امسح سجل *. ده باب لحد ياخد subdomain باسمك')
  if (domain.length >= 64) say('الاسم ٦٤ حرف أو أكتر', 'الشهادة مش هتطلع. اختار أقصر')
  return bad
}

if (process.argv[1]?.endsWith('dns-check.mjs')) {
  const [domain, user] = process.argv.slice(2)
  const at = process.argv.indexOf('--at')
  const servers = at > 0 ? process.argv[at + 1].split(',') : ['1.1.1.1', '8.8.8.8']
  if (!domain || !user) { console.error('node dns-check.mjs <domain> <github-user> [--at ip,ip]'); process.exit(2) }
  let failed = false
  for (const server of servers) {
    const r = new Resolver({ timeout: 3000, tries: 2 })
    r.setServers([server])
    const bad = await check(domain, user, r).catch(e => [$__bt$__{server} مردّش: $__{e.code ?? e.message}$__bt])
    console.log($__bt\n$__{server}  $__{bad.length ? '' : 'تمام'}$__bt)
    for (const b of bad) console.log('  x  ' + b)
    failed ||= bad.length > 0
  }
  process.exitCode = failed ? 1 : 0
}
~~~

~~~js dns-check.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { check, V4, V6 } from './dns-check.mjs'

const D = 'notes-lab.example', U = 'acme-notes'
const good = { [$__btA $__{D}$__bt]: V4, [$__btCNAME www.$__{D}$__bt]: [$__bt$__{U}.github.io$__bt], [$__btTXT _github-pages-challenge-$__{U}.$__{D}$__bt]: [['c0de']] }
// resolver مزيّف: كتالوج من السجلات. مفيش سجل = نفس الـ error اللي Node بيرميه
const fake = zone => ({
  async resolve(name, type) {
    const hit = zone[$__bt$__{type} $__{name}$__bt] ?? (name.startsWith('no-such') && type === 'A' ? zone.wild : undefined)
    if (hit) return hit
    throw Object.assign(new Error('x'), { code: 'ENOTFOUND' })
  },
})
const run = zone => check(D, U, fake({ ...good, ...zone }))

test('كله صح: مفيش ملاحظات', async () => assert.deepEqual(await run({}), []))
test('AAAA الصح مقبول، والغريب لأ', async () => {
  assert.deepEqual(await run({ [$__btAAAA $__{D}$__bt]: V6 }), [])
  assert.match((await run({ [$__btAAAA $__{D}$__bt]: ['2001:db8::1'] }))[0], /AAAA غريب/)
})
test('صفحة الدومين المركون لسه موجودة', async () => {
  const bad = await run({ [$__btA $__{D}$__bt]: [...V4, '203.0.113.10'] })
  assert.equal(bad.length, 1)
  assert.match(bad[0], /203\.0\.113\.10/)
})
test('IP واحد ناقص', async () => assert.match((await run({ [$__btA $__{D}$__bt]: V4.slice(1) }))[0], /ناقص: 185\.199\.108\.153/))
test('www فيه اسم الريبو', async () => assert.match((await run({ [$__btCNAME www.$__{D}$__bt]: ['acme-notes.github.io.notes-lab.example'] }))[0], /www رايح/))
test('نقطة في آخر الـ CNAME وحروف كبيرة: عادي', async () => assert.deepEqual(await run({ [$__btCNAME www.$__{D}$__bt]: ['Acme-Notes.github.io.'] }), []))
test('wildcard بيتمسك', async () => assert.match((await run({ wild: ['203.0.113.10'] }))[0], /wildcard/))
test('الـ resolver واقع: error بيطلع، مش «مفيش سجلات»', async () => {
  const down = { resolve: async () => { throw Object.assign(new Error('x'), { code: 'ETIMEOUT' }) } }
  await assert.rejects(check(D, U, down), { code: 'ETIMEOUT' })
})
~~~

## جرّبه

~~~bash
node --test
node dns-check.mjs دومينك.com اسمك-على-GitHub
~~~

## الشرح

- **الـ resolver بيدخل من بره:** [[check]] مش بتعرف هو Cloudflare ولا واحد مزيّف في الاختبار. عشان كده الاختبارات بتخلص في ملي ثواني ومن غير نت.
- **[[EMPTY]]:** «مفيش سجل» إجابة عادية، و «السيرفر مردّش» مشكلة تانية خالص. خلطهم بيخلّي الأداة تقولك «ضيف السجل» وهو موجود. فيه اختبار ليها لوحدها.
- **[[no-such-name-9x]]:** بنسأل عن اسم مستحيل يكون موجود. رد؟ يبقى فيه wildcard.
- **كل ملاحظة معاها الحل** بكلام اللوحة، لأن اللي بيشغّلها في الغالب فاتح اللوحة قدامه.

## الغلط الشائع

تصلّح وتعيد الفحص بعد ١٠ ثواني وتلاقيها زي ما هي، فتغيّر تاني. بص على الـ TTL واستناه، وإلا هتعدّل حاجة كانت صح.` },
        { lvl: 'كبير', t: R`سيرفر deploy: push على main ينزّل، والنتيجة على الـ commit`, what: R`سيرفر بيستقبل webhook من GitHub، يتأكد من التوقيع، يرد في أجزاء من الثانية، وينزّل النسخة من طابور واحد، ويكتب pending وبعدها success أو failure على الـ commit، وتعليق على الـ PR. ومعاه GitHub صغير على جهازك بنفس مسارات الـ API، فالمشروع كله بيتجرّب من غير حساب. من درسين «webhooks و REST API» و «git worktree».`, done: R`الـ ٩ اختبارات خضر. push سليم نزل، و push اختباره بايظ ساب النسخة القديمة شغالة وعلّم failure، والمزوّر رجع 401، والمكرر مشتغلش.`, ext: R`خلّي [[seen]] والطابور في ملف أو SQLite عشان يعيشوا بعد restart. وزوّد [[target_url]] بيفتح صفحة فيها اللوج. وزوّد «ارجع للنسخة اللي فاتت» بأمر واحد: [[current]] مجرد رابط. وشغّله بـ systemd ورا Nginx (تاب VPS). وخلّي [[deploy/lab]] required check على main.`, sol: R`## شكله

~~~text push سليم، ثم حالة الـ commit والنسخة الشغالة
202 queued
{"state":"success","total_count":1,"statuses":[{"sha":"349ad2cbe5a74b6e8212d7e42905a01fa523da55","state":"success","context":"deploy/lab","description":"نزل في 0.4s","target_url":null}]}

releases/349ad2cbe5a7
~~~

~~~text push كسر اختبار: اتعلّم عليه، والنسخة الشغالة زي ما هي
202 queued
{"state":"failure","total_count":1,"statuses":[{"sha":"ed78d8fb7884f7990b0ea6a9d8fae9b52ca54a59","state":"failure","context":"deploy/lab","description":"not ok 1 - السعر","target_url":null}]}

releases/349ad2cbe5a7
~~~

~~~text لوج السيرفر
مستني على 4020
+ 349ad2c نزل
x ed78d8f وقع: not ok 1 - السعر
~~~

## الملفات، وترتيب البنا

| # | الملف | بيعمل إيه |
|---|---|---|
| 1 | [[verify.mjs]] | التوقيع. ٣ سطور واختبار بمثال التوثيق |
| 2 | [[fake-github.mjs]] | GitHub صغير: issues، وتعليقات، وحالات، و PRs الـ commit |
| 3 | [[github.mjs]] | عميل الـ API: صفحات، وأخطاء، ووقت الانتظار |
| 4 | [[deployer.mjs]] | الطابور والقرارات. مفيهوش HTTP |
| 5 | [[server.mjs]] | الباب بس |
| 6 | [[deploy.sh]] | git: جهّز، اختبر، بدّل |
| 7 | [[send.mjs]] | بيمثّل GitHub وهو بيبعت |
| 8 | [[deploy.test.mjs]] | ٩ اختبارات على كله مع بعض |

ابدأ بـ 1 واختباره. بعده 2 و 3 وجرّبهم بـ curl. وبعدين 4 باختباراته، و 5 آخر حاجة لأنه سهل.

## الكود

~~~js verify.mjs
// التوقيع: GitHub بيحسب HMAC-SHA256 على الـ body زي ما اتبعت بالبايت، ويحطه في X-Hub-Signature-256
import { createHmac, timingSafeEqual } from 'node:crypto'

export const sign = (secret, body) => 'sha256=' + createHmac('sha256', secret).update(body).digest('hex')

export function verify(secret, body, header) {
  const mine = Buffer.from(sign(secret, body))
  const theirs = Buffer.from(header ?? '')
  return mine.length === theirs.length && timingSafeEqual(mine, theirs)
}
~~~

~~~js fake-github.mjs
// GitHub صغير على جهازك: نفس المسارات وأكواد الرد، من غير ما تلمس ريبو حقيقي
// node fake-github.mjs 4010
import http from 'node:http'

const STATES = ['error', 'failure', 'pending', 'success']

export function fakeGitHub({ token = 'lab-token', issues = 25, pulls = {} } = {}) {
  const db = { comments: [], statuses: [], pulls }
  const list = Array.from({ length: issues }, (_, i) => ({ number: issues - i, title: $__btبلاغ $__{issues - i}$__bt, state: 'open' }))

  const server = http.createServer(async (req, res) => {
    const send = (code, body, headers = {}) => {
      res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', ...headers })
      res.end(JSON.stringify(body))
    }
    let raw = ''
    for await (const chunk of req) raw += chunk
    const url = new URL(req.url, $__bthttp://$__{req.headers.host}$__bt)
    const [, , owner, repo, kind, id, sub] = url.pathname.split('/')
    const route = $__bt$__{req.method} $__{kind}/$__{sub ?? ''}$__bt

    if (req.method !== 'GET' && req.headers.authorization !== $__btBearer $__{token}$__bt)
      return send(401, { message: 'Requires authentication', status: '401' })

    if (route === 'GET issues/') {
      const per = Math.min(100, Number(url.searchParams.get('per_page') ?? 30))
      const page = Number(url.searchParams.get('page') ?? 1), last = Math.ceil(list.length / per)
      const to = (n, rel) => $__bt<$__{url.origin}$__{url.pathname}?per_page=$__{per}&page=$__{n}>; rel="$__{rel}"$__bt
      const link = page < last ? [to(page + 1, 'next'), to(last, 'last')].join(', ') : to(1, 'first')
      return send(200, list.slice((page - 1) * per, page * per), { link })
    }
    if (route === 'POST issues/comments') {
      const { body } = JSON.parse(raw || '{}')
      if (!body) return send(422, { message: 'Validation Failed', errors: [{ field: 'body', code: 'missing_field' }] })
      const comment = { id: db.comments.length + 1, issue: Number(id), body, html_url: $__bthttps://github.com/$__{owner}/$__{repo}/issues/$__{id}#issuecomment-$__{db.comments.length + 1}$__bt }
      db.comments.push(comment)
      return send(201, comment)
    }
    if (route === 'POST statuses/') {
      const { state, context = 'default', description = '', target_url = null } = JSON.parse(raw || '{}')
      if (!STATES.includes(state)) return send(422, { message: 'Validation Failed', errors: [{ field: 'state', code: 'invalid' }] })
      db.statuses.push({ sha: id, state, context, description, target_url })
      return send(201, db.statuses.at(-1))
    }
    if (route === 'GET commits/status') {
      const latest = new Map(db.statuses.filter(s => s.sha === id).map(s => [s.context, s]))
      const states = [...latest.values()].map(s => s.state)
      const state = states.some(s => s === 'error' || s === 'failure') ? 'failure'
        : !states.length || states.includes('pending') ? 'pending' : 'success'
      return send(200, { state, total_count: states.length, statuses: [...latest.values()] })
    }
    if (route === 'GET commits/pulls') return send(200, (db.pulls[id] ?? []).map(number => ({ number })))
    send(404, { message: 'Not Found', status: '404' })
  })
  return { server, db }
}

if (process.argv[1]?.endsWith('fake-github.mjs')) {
  const port = Number(process.argv[2] ?? 4010)
  fakeGitHub().server.listen(port, '127.0.0.1', () => console.log($__btGitHub الصغير على http://127.0.0.1:$__{port}$__bt))
}
~~~

~~~js github.mjs
// عميل صغير للـ REST API. نفس الكود على GitHub الحقيقي وعلى الصغير، اللي بيتغيّر هو api بس
export function github({ api = 'https://api.github.com', token, fetch = globalThis.fetch }) {
  const headers = {
    accept: 'application/vnd.github+json',
    'x-github-api-version': '2026-03-10',
    'user-agent': 'lab-deploy',
    ...(token && { authorization: $__btBearer $__{token}$__bt }),
  }
  async function call(method, path, body) {
    const res = await fetch(path.startsWith('http') ? path : api + path, { method, headers, body: body && JSON.stringify(body) })
    if (res.ok) return res
    const wait = res.headers.get('retry-after')
      ?? (res.headers.get('x-ratelimit-remaining') === '0' ? Math.ceil(res.headers.get('x-ratelimit-reset') - Date.now() / 1000) : null)
    const err = new Error($__bt$__{method} $__{path} → $__{res.status} $__{(await res.json().catch(() => ({}))).message ?? ''}$__bt)
    throw Object.assign(err, { status: res.status, wait: wait && Number(wait) })
  }
  return {
    get: async path => (await call('GET', path)).json(),
    post: async (path, body) => (await call('POST', path, body)).json(),
    async *pages(path) {
      for (let next = path; next;) {
        const res = await call('GET', next)
        yield* await res.json()
        next = res.headers.get('link')?.match(/<([^>]+)>; rel="next"/)?.[1]
      }
    },
  }
}
~~~

~~~js deployer.mjs
// الشغل نفسه: طابور واحد، كل push على main بيبقى deploy، ونتيجته بترجع على الـ commit والـ PR
export function deployer({ gh, run, branch = 'main', context = 'deploy/lab', log = console.log }) {
  const queue = [], seen = new Set()
  let working = null

  async function one({ repo, sha, number }) {
    const status = (state, description) => gh.post($__bt/repos/$__{repo}/statuses/$__{sha}$__bt, { state, description, context })
    const short = sha.slice(0, 7)
    if (queue.some(job => job.repo === repo)) {
      await status('error', 'اتخطّى: فيه push أحدث')
      return log($__bt- $__{short} اتخطّى، فيه أحدث منه$__bt)
    }
    await status('pending', 'شغال')
    const started = Date.now()
    const { ok, tail } = await run({ repo, sha }).catch(e => ({ ok: false, tail: e.message }))
    const took = $__bt$__{((Date.now() - started) / 1000).toFixed(1)}s$__bt
    await status(ok ? 'success' : 'failure', ok ? $__btنزل في $__{took}$__bt : tail.slice(0, 140))
    for (const pr of await gh.get($__bt/repos/$__{repo}/commits/$__{sha}/pulls$__bt))
      await gh.post($__bt/repos/$__{repo}/issues/$__{pr.number}/comments$__bt, {
        body: ok ? $__bt✅ $__{short} نزل في $__{took}$__bt : $__bt❌ $__{short} منزلش. الموقع على النسخة القديمة.\n\n~~~\n$__{tail}\n~~~$__bt,
      })
    log($__bt$__{ok ? '+' : 'x'} $__{short} $__{ok ? 'نزل' : 'وقع: ' + tail}$__bt)
  }

  async function drain() {
    while (queue.length) await one(queue.shift()).catch(e => log($__bt!! $__{e.message}$__bt))
    working = null
  }

  return {
    accept({ id, event, payload }) {
      if (seen.has(id)) return 'duplicate'
      seen.add(id)
      if (event === 'ping') return 'pong'
      if (event !== 'push' || payload.ref !== $__btrefs/heads/$__{branch}$__bt || payload.deleted) return 'ignored'
      queue.push({ repo: payload.repository.full_name, sha: payload.after })
      working ??= Promise.resolve().then(drain)
      return 'queued'
    },
    idle: () => working ?? Promise.resolve(),
  }
}
~~~

~~~js server.mjs
// الباب: يقرا الـ body خام، يتأكد من التوقيع، يرد بسرعة، ويسيب الشغل للطابور
import http from 'node:http'
import { execFile } from 'node:child_process'
import { verify } from './verify.mjs'
import { github } from './github.mjs'
import { deployer } from './deployer.mjs'

const LIMIT = 25 * 1024 * 1024

export function app({ secret, accept }) {
  return http.createServer(async (req, res) => {
    const end = (code, text) => { res.writeHead(code, { 'content-type': 'text/plain; charset=utf-8' }); res.end(text + '\n') }
    if (req.method === 'GET' && req.url === '/healthz') return end(200, 'ok')
    if (req.method !== 'POST' || req.url !== '/webhook') return end(404, 'not found')

    const chunks = []
    let size = 0
    for await (const chunk of req) {
      size += chunk.length
      if (size > LIMIT) return end(413, 'too large')
      chunks.push(chunk)
    }
    const body = Buffer.concat(chunks)
    if (!verify(secret, body, req.headers['x-hub-signature-256'])) return end(401, 'bad signature')

    let payload
    try { payload = JSON.parse(body) } catch { return end(400, 'bad json') }
    end(202, accept({ id: req.headers['x-github-delivery'], event: req.headers['x-github-event'], payload }))
  })
}

export const shell = script => ({ sha }) => new Promise(done => {
  execFile('bash', [script, sha], { timeout: 10 * 60_000 }, (err, stdout, stderr) =>
    done({ ok: !err, tail: (stderr || stdout).trim().split('\n').slice(-5).join('\n') }))
})

if (process.argv[1]?.endsWith('server.mjs')) {
  const { WEBHOOK_SECRET: secret, GITHUB_TOKEN: token, GITHUB_API: api, PORT = 4020 } = process.env
  if (!secret || !token) { console.error('محتاج WEBHOOK_SECRET و GITHUB_TOKEN في البيئة'); process.exit(1) }
  const jobs = deployer({ gh: github({ api, token }), run: shell('./deploy.sh') })
  app({ secret, accept: jobs.accept }).listen(PORT, '127.0.0.1', () => console.log($__btمستني على $__{PORT}$__bt))
}
~~~

~~~bash deploy.sh
#!/usr/bin/env bash
# deploy.sh <sha>   يجهّز النسخة في فولدر لوحدها، يختبرها، وبعدين يبدّل
set -euo pipefail
sha=$1 root=$__{APP_ROOT:-$PWD/app}

git -C "$root/repo" fetch -q origin
git -C "$root/repo" merge-base --is-ancestor "$sha" origin/main || { echo "$sha مش في main" >&2; exit 1; }

new="$root/releases/$__{sha:0:12}"
[ -d "$new" ] || git -C "$root/repo" worktree add -q --detach "$new" "$sha"
(cd "$new" && node --test >/tmp/deploy-test.log 2>&1) || { grep -m1 '^not ok' /tmp/deploy-test.log >&2; exit 1; }
ln -sfn "$new" "$root/current"
~~~

~~~js send.mjs
// بيمثّل GitHub وهو بيبعت: node send.mjs <url> <secret> <event> <delivery-id> <payload.json>
import { readFileSync } from 'node:fs'
import { sign } from './verify.mjs'

const [url, secret, event, id, file] = process.argv.slice(2)
const body = readFileSync(file)
const res = await fetch(url, {
  method: 'POST', body,
  headers: {
    'content-type': 'application/json',
    'user-agent': 'GitHub-Hookshot/lab',
    'x-github-event': event,
    'x-github-delivery': id,
    'x-hub-signature-256': sign(secret, body),
  },
})
console.log(res.status, (await res.text()).trim())
~~~

~~~js deploy.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { sign, verify } from './verify.mjs'
import { fakeGitHub } from './fake-github.mjs'
import { github } from './github.mjs'
import { deployer } from './deployer.mjs'
import { app } from './server.mjs'

const SECRET = 'lab-secret', A = 'a'.repeat(40), B = 'b'.repeat(40), C = 'c'.repeat(40)
const up = async server => (server.listen(0, '127.0.0.1'), await once(server, 'listening'), $__bthttp://127.0.0.1:$__{server.address().port}$__bt)

async function lab(t, run = async () => ({ ok: true, tail: '' })) {
  const { server: fake, db } = fakeGitHub({ pulls: { [A]: [42], [C]: [42] } })
  const gh = github({ api: await up(fake), token: 'lab-token' })
  const jobs = deployer({ gh, run, log: () => {} })
  const door = app({ secret: SECRET, accept: jobs.accept })
  const url = await up(door) + '/webhook'
  t.after(() => { fake.close(); door.close() })
  const push = (sha, { id = sha, ref = 'refs/heads/main', sig, event = 'push' } = {}) => {
    const body = JSON.stringify({ ref, after: sha, repository: { full_name: 'acme-co/shop-web' } })
    return fetch(url, { method: 'POST', body, headers: { 'x-github-event': event, 'x-github-delivery': id, 'x-hub-signature-256': sig ?? sign(SECRET, body) } })
      .then(async r => $__bt$__{r.status} $__{(await r.text()).trim()}$__bt)
  }
  return { db, gh, jobs, push, url }
}

test('التوقيع بيطابق المثال الرسمي في docs', () => {
  const header = 'sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17'
  assert.equal(verify("It's a Secret to Everybody", 'Hello, World!', header), true)
  assert.equal(verify("It's a Secret to Everybody", 'Hello, World?', header), false)
  assert.equal(verify('x', 'y', undefined), false)
})

test('push على main: pending وبعدها success وتعليق على الـ PR', async t => {
  const { db, jobs, push, gh } = await lab(t)
  assert.equal(await push(A), '202 queued')
  await jobs.idle()
  assert.deepEqual(db.statuses.map(s => s.state), ['pending', 'success'])
  assert.equal((await gh.get($__bt/repos/acme-co/shop-web/commits/$__{A}/status$__bt)).state, 'success')
  assert.match(db.comments[0].body, /^✅ aaaaaaa/)
  assert.equal(db.comments[0].issue, 42)
})

test('توقيع غلط أو ناقص: 401 ومفيش أي شغل', async t => {
  const { db, jobs, push, url } = await lab(t)
  assert.equal(await push(A, { sig: 'sha256=' + '0'.repeat(64) }), '401 bad signature')
  assert.equal((await fetch(url, { method: 'POST', body: '{}' })).status, 401)
  await jobs.idle()
  assert.equal(db.statuses.length, 0)
})

test('نفس الـ delivery مرتين: deploy واحد', async t => {
  let runs = 0
  const { jobs, push } = await lab(t, async () => (runs++, { ok: true, tail: '' }))
  assert.equal(await push(A, { id: 'd1' }), '202 queued')
  assert.equal(await push(A, { id: 'd1' }), '202 duplicate')
  await jobs.idle()
  assert.equal(runs, 1)
})

test('branch تاني و ping و event مش مهم: متجاهلين', async t => {
  const { push } = await lab(t)
  assert.equal(await push(A, { ref: 'refs/heads/try' }), '202 ignored')
  assert.equal(await push(A, { id: 'p', event: 'ping' }), '202 pong')
  assert.equal(await push(A, { id: 's', event: 'star' }), '202 ignored')
})

test('الـ deploy وقع: failure والسبب في التعليق، والسيرفر لسه شغال', async t => {
  let first = true
  const { db, jobs, push } = await lab(t, async () => {
    if (first) { first = false; throw new Error('npm ci: missing lock file') }
    return { ok: true, tail: '' }
  })
  await push(A); await jobs.idle()
  assert.equal(db.statuses.at(-1).state, 'failure')
  assert.match(db.comments[0].body, /missing lock file/)
  await push(B); await jobs.idle()
  assert.equal(db.statuses.at(-1).state, 'success')
})

test('تلاتة push ورا بعض: اللي في النص بيتخطّى، ومفيش اتنين في نفس الوقت', async t => {
  let now = 0, most = 0
  const shas = []
  const { jobs, push, db } = await lab(t, async ({ sha }) => {
    most = Math.max(most, ++now); shas.push(sha)
    await new Promise(r => setTimeout(r, 60))
    now--
    return { ok: true, tail: '' }
  })
  await push(A); await push(B); await push(C)
  await jobs.idle()
  assert.equal(most, 1)
  assert.deepEqual(shas, [A, C])
  assert.equal(db.statuses.find(s => s.sha === B).state, 'error')
})

test('الرد بيرجع قبل ما الـ deploy يخلص', async t => {
  const { jobs, push } = await lab(t, () => new Promise(r => setTimeout(() => r({ ok: true, tail: '' }), 300)))
  const start = Date.now()
  await push(A)
  assert.ok(Date.now() - start < 250)
  await jobs.idle()
})

test('العميل بيجيب كل الصفحات، وبيقول استنى قد إيه', async t => {
  const { server } = fakeGitHub({ issues: 25 })
  t.after(() => server.close())
  const gh = github({ api: await up(server) })
  assert.equal((await Array.fromAsync(gh.pages('/repos/acme-co/shop-web/issues?per_page=10'))).length, 25)
  const limited = github({ fetch: async () => new Response('{"message":"API rate limit exceeded"}', { status: 403, headers: { 'retry-after': '60' } }) })
  await assert.rejects(limited.get('/x'), e => e.status === 403 && e.wait === 60)
})
~~~

## جرّبه

[[deploy.sh]] محتاج bash و [[ln -s]]، فالتجربة الكاملة على Linux أو Mac أو WSL. الاختبارات ([[node --test]]) شغالة على ويندوز كمان.

~~~bash المعمل: ريبو، وسيرفر عنده نسخة منه
git init -q --bare origin.git -b main && git clone -q origin.git work
cat > work/price.test.mjs <<'EOF'
import test from 'node:test'
import assert from 'node:assert/strict'
test('السعر', () => assert.equal(2 * 30, 60))
EOF
git -C work add . && git -C work commit -qm first && git -C work push -q origin main
mkdir -p app/releases && git clone -q origin.git app/repo
~~~

~~~bash ترمنال 1 ثم ترمنال 2
node fake-github.mjs 4010
WEBHOOK_SECRET=lab-secret GITHUB_TOKEN=lab-token GITHUB_API=http://127.0.0.1:4010 node server.mjs
~~~

~~~bash ترمنال 3
sha=$(git -C work rev-parse HEAD)
printf '{"ref":"refs/heads/main","after":"%s","repository":{"full_name":"acme-co/shop-web"}}' "$sha" > push.json
node send.mjs http://127.0.0.1:4020/webhook lab-secret push d1 push.json
curl -s http://127.0.0.1:4010/repos/acme-co/shop-web/commits/$sha/status
readlink app/current
~~~

## الشرح

**الباب ([[server.mjs]])**

- بيجمع الـ body كـ bytes ويوقّع عليه **قبل** الـ parse. وبيقفل عند 25 ميجا، وده أكبر حجم GitHub بيبعته.
- بيرد [[202]] من اللي [[accept]] رجّعته، و [[accept]] مبتستناش حاجة. فيه اختبار بيشغّل deploy بـ ٣٠٠ ملي ثانية ويتأكد إن الرد سبقه.
- بيسمع على [[127.0.0.1]] بس. بره الجهاز يبقى ورا Nginx و HTTPS.

**الطابور ([[deployer.mjs]])**

- **واحد في المرة.** اتنين deploy مع بعض على نفس الفولدر معناه نسخة نصها كده ونصها كده.
- **اللي في النص بيتخطّى:** ٣ push ورا بعض؟ الأول شغال، والتاني اتكتب عليه «فيه أحدث»، والتالت بينزل. الشرط في أول [[one]]: لسه فيه حاجة بعدي من نفس الريبو؟
- **[[seen]]** بيمنع التكرار بالـ delivery id.
- **error في الـ deploy مبيوقّعش السيرفر:** [[run(...).catch]] بيقلبها failure على الـ commit، و [[one(...).catch]] بتمسك لو GitHub نفسه مردّش.

**التبديل ([[deploy.sh]])**

- كل نسخة في فولدر لوحدها بـ [[git worktree]]، والاختبار بيشتغل هناك.
- **[[ln -sfn]] آخر سطر:** الموقع بيقرا من [[current]]. لو أي حاجة قبلها وقعت، [[set -e]] بيوقف و [[current]] لسه على القديم. ده اللي خلّى الـ push البايظ ميأثرش.
- **[[merge-base --is-ancestor]]:** الـ SHA جاي من بره. بنتأكد إنه جوه main فعلًا، حتى لو التوقيع صح.
- [[execFile]] مش [[exec]]: الـ SHA بيروح argument، مش جزء من سطر shell حد يقدر يكمّل عليه.

**GitHub الصغير**

نفس المسارات والأكواد ([[401]]، و [[422]]، و [[201]])، وحساب الحالة المجمّعة زي التوثيق. وعشان العميل بياخد [[api]] من بره، نفس الكود بيشتغل على الحقيقي من غير تغيير سطر.

## الغلط الشائع

- **تكتب الـ error كله في تعليق على ريبو عام.** ممكن يكون فيه مسار أو كلمة سر داتابيز. هنا آخر ٥ سطور بس، وعلى ريبو عام خليها جملة ولينك للوج عندك.
- **restart والطابور فاضي.** [[seen]] والطابور في الذاكرة: لو السيرفر وقع في نص deploy، الـ commit بيفضل [[pending]] للأبد. أول خطوة في التوسيع.
- **token بكل الصلاحيات.** محتاج Commit statuses و Pull requests على الريبو ده بس. والـ deploy نفسه بيعمل fetch بـ deploy key قراية بس.` },
        { lvl: 'فكرة', t: R`[[org-review.mjs]]: مراجعة شهرية لصلاحيات الشركة`, what: R`كل شهر بتنزّل لقطة من الناس والفرق والصلاحيات في ملف. الأداة بتقول إيه الغلط في الوضع، وإيه اللي اتغيّر من الشهر اللي فات. من درس «roles و teams و rulesets».`, done: R`طلّعت owner الوحيد و admin المباشر فوق، والتغييرات تحت، وكود خروج 1 لو فيه حاجة خطيرة.`, sol: R`## شكله

~~~text node org-review.mjs org.json org-last.json
!!  owner واحد بس (ahmed-dev). لو حسابه ضاع، الـ organization ضاعت معاه
!!  omar-dev عنده admin على shop-web مباشرة، مش من فريق
!   lina-ext من بره وعنده write على shop-web: لسه محتاجها؟
!   فريق backend فيه 1 بس، وهو صاحب صلاحية كتابة
!   فريق leads فيه 1 بس، وهو صاحب صلاحية كتابة
~   mona-dev shop-api: كانت triage وبقت write
~   omar-dev shop-web: كانت read وبقت admin
~   karim-dev shop-api: كانت maintain وبقت none
~   lina-ext shop-web: كانت none وبقت write

9 ملاحظة
~~~

## الكود

محتاج [[access.mjs]] و [[org.json]] من درس الصلاحيات جنبه.

~~~js org-review.mjs
// node org-review.mjs org.json [last.json]: مراجعة شهرية لصلاحيات الـ organization
import { readFileSync } from 'node:fs'
import { effective, RANK } from './access.mjs'

const [now, last] = process.argv.slice(2).map(f => JSON.parse(readFileSync(f, 'utf8')))
const people = o => [...o.members, ...Object.keys(o.outside)]
const table = o => new Map(people(o).flatMap(u => Object.keys(o.repos).map(r => [$__bt$__{u} $__{r}$__bt, effective(o, u, r)[0]])))
const high = role => RANK.indexOf(role) >= RANK.indexOf('write')
const out = [], ORDER = ['!!', '!', '~']
const say = (level, text) => out.push([level, text])

if (now.owners.length < 2) say('!!', $__btowner واحد بس ($__{now.owners}). لو حسابه ضاع، الـ organization ضاعت معاه$__bt)
if (high(now.base)) say('!!', $__btbase permission = $__{now.base}: كل عضو جديد بيكتب في كل الريبوهات$__bt)
for (const [user, repos] of Object.entries(now.direct)) for (const [repo, role] of Object.entries(repos))
  say(role === 'admin' ? '!!' : '!', $__bt$__{user} عنده $__{role} على $__{repo} مباشرة، مش من فريق$__bt)
for (const [user, repos] of Object.entries(now.outside)) for (const [repo, role] of Object.entries(repos))
  if (high(role)) say('!', $__bt$__{user} من بره وعنده $__{role} على $__{repo}: لسه محتاجها؟$__bt)
for (const [name, team] of Object.entries(now.teams)) if (team.members.length < 2 && Object.values(team.repos).some(high))
  say('!', $__btفريق $__{name} فيه $__{team.members.length} بس، وهو صاحب صلاحية كتابة$__bt)

if (last) {
  const a = table(last), b = table(now)
  for (const key of new Set([...a.keys(), ...b.keys()])) {
    const was = a.get(key) ?? 'none', is = b.get(key) ?? 'none'
    if (was !== is && (high(was) || high(is))) say('~', $__bt$__{key}: كانت $__{was} وبقت $__{is}$__bt)
  }
}
for (const [level, text] of out.sort((x, y) => ORDER.indexOf(x[0]) - ORDER.indexOf(y[0]))) console.log(level.padEnd(3), text)
console.log(out.length ? $__bt\n$__{out.length} ملاحظة$__bt : 'مفيش ملاحظات')
process.exitCode = out.some(([l]) => l === '!!') ? 1 : 0
~~~

~~~json org-last.json
{
  "base": "read",
  "owners": [
    "ahmed-dev"
  ],
  "members": [
    "ahmed-dev",
    "sara-dev",
    "mona-dev",
    "omar-dev",
    "karim-dev"
  ],
  "outside": {},
  "teams": {
    "engineering": {
      "members": [
        "sara-dev"
      ],
      "repos": {
        "shop-web": "triage",
        "shop-api": "read"
      }
    },
    "backend": {
      "parent": "engineering",
      "members": [
        "mona-dev"
      ],
      "repos": {
        "shop-api": "triage"
      }
    },
    "leads": {
      "members": [
        "sara-dev",
        "karim-dev"
      ],
      "repos": {
        "shop-api": "maintain"
      }
    }
  },
  "direct": {},
  "repos": {
    "shop-web": "private",
    "shop-api": "private",
    "design-kit": "public"
  }
}
~~~

## الشرح

- **لقطتين ومقارنة** أحسن من لقطة: «omar بقى admin» خبر، و «omar معاه admin» سطر وسط خمسين.
- **بيقارن الصلاحية النهائية** مش المصدر، فلو شلت واحد من فريق وحطيته مباشرة بنفس الدور، مش هيزعجك.
- **التغيير بيتقال لو فيه write أو أعلى** في أي ناحية. واحد من read لـ triage مش خبر.
- **كود الخروج** بيخليه يتشغّل من cron ويبعت رسالة لما يكون فيه [[!!]] بس.

## كمّله إنت

اكتب [[snapshot.mjs]] بيطلّع [[org.json]] من الـ REST API: [[/orgs/ORG/members]]، و [[/orgs/ORG/teams]] وأعضاءهم وريبوهاتهم، و [[/repos/OWNER/REPO/collaborators?affiliation=direct]]. استخدم [[pages]] من [[github.mjs]]، و token قراية بس على الـ organization. وجرّبه على ريبو تجربة بتاعك الأول.

## الغلط الشائع

المراجعة بتطلّع نفس الـ ٩ ملاحظات كل شهر لحد ما محدش يقراها. اللي اتفقتوا عليه (زي مستقل معاه write لحد مارس) اكتبه في ملف استثناءات **بتاريخ انتهاء**، والأداة تسكت عليه لحد التاريخ.` },
      ],
      items: [
        {
          cmd: "local و centralized و distributed",
          title: "ليه git اتعمل كده: تلات أجيال من حفظ النسخ، وتجربهم بإيدك",
          learn: R`تشوف بنفسك الفرق بين حفظ النسخ على جهاز واحد، وعلى سيرفر واحد، وعند كل واحد في الفريق. وتعرف ليه أغلب أوامر git شغالة من غير نت، وليه صعب تضيّع حاجة اتعملها commit.`,
          out: R`وقّفت سيرفر SVN فـ [[svn commit]] و [[svn log]] وقعوا، ونفس الشغل على git عدّى والنت مقطوع.`,
          desc: R`قبل git الناس كانت بتحفظ النسخ بطرق تانية، وكل طريقة اتعملت عشان مشكلة في اللي قبلها. في الدرس ده هتشغّل التلاتة على جهازك: RCS (على جهازك بس)، و SVN (سيرفر واحد للكل)، و git (كل واحد عنده كل حاجة).

مش درس تاريخ. لما تشوف SVN بيقع عشان السيرفر وقع، هتفهم ليه [[git commit]] مبيكلّمش حد، وليه [[push]] خطوة لوحدها.`,
          example: R`git log --oneline
git diff HEAD~1
git commit -m "work on the train"
git push origin main
git count-objects
git cat-file -p HEAD
git --version`,
          lines: [
            R`اقرا التاريخ كله من فولدر [[.git]] على جهازك. مفيش اتصال بحد.`,
            R`قارن بنسخة قديمة. النسخة القديمة عندك، فبرضه من غير نت.`,
            R`سجّل نسخة جديدة محليًا. على SVN الخطوة دي لوحدها محتاجة سيرفر.`,
            R`دي بس اللي بتكلّم السيرفر: ابعت له اللي عندك ومش عنده.`,
            R`عدد الحاجات المتخزنة. بيزيد مع كل commit، ومبينقصش لما ترجع لورا.`,
            R`اطبع الـ commit من جوه: شجرة ملفات، وكاتب، ووقت، ورسالة.`,
            R`اتأكد إن git متسطّب، وأنهي نسخة.`,
          ],
          try: R`في أي ريبو عندك اقفل الواي فاي، وجرّب: [[git log]] و [[git diff]] و [[git commit]] و [[git switch]] و [[git push]]. أنهي واحد بس اللي هيقع؟ وبيقول إيه؟`,
          sol: R`[[git push]] بس. والرسالة شبه دي:

~~~text git push origin main   (رقم الخروج 128)
fatal: unable to access 'https://git.invalid/acme/shop.git/': Could not resolve host: git.invalid
~~~

[[Could not resolve host]] معناها إن جهازك معرفش يوصل لعنوان السيرفر، مش إن فيه مشكلة في الريبو. شغلك متسجل عندك، وأول ما النت يرجع نفس الأمر هيعدّي.

[[fetch]] و [[pull]] و [[clone]] زيها. أي أمر تاني بيقرا ويكتب في فولدر [[.git]] اللي على جهازك.`,
          teach: R`## إيه هو الـ version control؟

برنامج بيسجّل نسخ الملفات مع الوقت، ومع كل نسخة: مين، وإمتى، وليه. فايدته تلات حاجات:

- **ترجع:** الكود كان شغال امبارح؟ هات نسخة امبارح.
- **تعرف:** السطر ده مين كتبه وعشان أنهي مشكلة؟
- **تشتغلوا مع بعض:** اتنين بيعدّلوا نفس المشروع، والبرنامج بيدمج شغلهم.

من غيره بتلاقي فولدر فيه [[final.zip]] و [[final2.zip]] و [[final-really.zip]]، ومحدش فاكر الفرق. التلات أجيال اللي جايين هم تلات إجابات لسؤال واحد: **النسخ دي تتحط فين؟**

المعمل كله في container، عشان منسطّبش حاجة على جهازك:

~~~bash
docker run --rm -it ubuntu:24.04 bash
apt-get update -qq && apt-get install -y -qq git rcs subversion strace
~~~

---

## ١. Local: النسخ على جهازك بس

أقدم فكرة. برنامج زي RCS بيعمل ملف جنب ملفك، وبيكتب فيه كل النسخ:

~~~bash
mkdir notes && cd notes && mkdir RCS
echo 'total = 100' > price.txt
ci -u -t-"prices" -m"first" price.txt      # سجّل نسخة (check in)
co -l price.txt                            # افتح الملف للتعديل
echo 'total = 120' > price.txt
ci -u -m"new tax" price.txt
~~~

~~~text ناتج آخر أمر
RCS/price.txt,v  <--  price.txt
new revision: 1.2; previous revision: 1.1
done
~~~

[[-u]] بيسيب لك الملف بعد ما يسجّله، و [[-m]] رسالة النسخة. وترجع لنسخة قديمة برقمها:

~~~text co -p1.1 price.txt
RCS/price.txt,v  -->  standard output
revision 1.1
total = 100
~~~

~~~text ls RCS
price.txt,v
~~~

كل التاريخ في ملف واحد اسمه [[price.txt,v]]. شغال، بس فيه مشكلتين:

- **لوحدك:** زميلك مالوش أي طريقة ياخد نسخك أو يدّيك نسخه.
- **نسخة واحدة:** الهارد اتحرق، كل التاريخ راح.

وكمان كل ملف له تاريخ لوحده. مفيش حاجة اسمها «المشروع كله كان عامل إزاي يوم الحد».

---

## ٢. Centralized: سيرفر واحد، والكل بيكلّمه

الحل الطبيعي لـ «عايزين نشتغل مع بعض»: حط التاريخ على سيرفر. ده SVN (Subversion)، ولسه موجود في شركات كتير. كل واحد عنده **آخر نسخة بس** من الملفات، والتاريخ كله هناك:

~~~bash
svnadmin create srv                                     # ريبو السيرفر
printf '[general]\nanon-access = write\n' > srv/conf/svnserve.conf
svnserve -d -r "$PWD" --pid-file p                      # شغّل السيرفر
svn checkout svn://localhost/srv work && cd work
echo 'total = 100' > price.txt && svn add price.txt
svn commit -m "first price" --username sara
~~~

~~~text svn commit
Adding         price.txt
Transmitting file data .done
Committing transaction...
Committed revision 1.
~~~

[[Committed revision 1]]: رقم واحد للمشروع كله، والسيرفر هو اللي بيوزّعه. أسهل من الهاش، وده ميزة حقيقية. دلوقتي السيرفر يقع:

~~~bash
echo 'total = 120' > price.txt
kill $(cat ../p)
~~~

~~~text svn commit -m "new tax"   (رقم الخروج 1)
svn: E170013: Commit failed (details follow):
svn: E170013: Unable to connect to a repository at URL 'svn://localhost/srv'
svn: E000111: Can't connect to host 'localhost': Connection refused
~~~

مش عارف تسجّل شغلك. طيب على الأقل أشوف التاريخ؟

~~~text svn log   (رقم الخروج 1)
svn: E170013: Unable to connect to a repository at URL 'svn://localhost/srv'
svn: E000111: Can't connect to host 'localhost': Connection refused
~~~

ولا ده. [[svn diff]] لوحده شغال، لأن SVN سايب عندك نسخة نضيفة واحدة يقارن بيها. يعني السيرفر هنا **نقطة فشل واحدة**: يقع ساعة، الفريق كله مبيعملش commit ساعة. والهارد بتاعه يتحرق من غير backup، التاريخ كله راح، والباقي آخر نسخة عند كل واحد.

---

## ٣. Distributed: كل واحد عنده كل حاجة

git و Mercurial الجيل التالت. [[git clone]] مبيجيبش آخر نسخة، بيجيب **الريبو كله**: كل commit وكل branch. نفس التجربة، والسيرفر عنوانه مش موجود أصلًا:

~~~bash
git remote add origin https://git.invalid/acme/shop.git
~~~

~~~text git log --oneline
1c21170 new tax
535e4cb first price
~~~

~~~text git commit --allow-empty -m "work on the train"
9a62ed2 work on the train
~~~

التاريخ والـ commit شغالين. ([[--allow-empty]]: commit من غير تعديل، للتجربة بس.) اللي وقع هو [[push]]، لأنه الوحيد اللي شغلته يكلّم السيرفر.

| | Local (RCS) | Centralized (SVN) | Distributed (git) |
|---|---|---|---|
| التاريخ موجود فين | على جهازك وبس | على السيرفر وبس | عند كل واحد عمل clone |
| تسجّل نسخة من غير نت | ينفع، مفيش سيرفر أصلًا | لأ، لازم السيرفر يرد | ينفع، وترفع بعدين |
| شغل جماعي | مفيش | كله ماشي من نقطة واحدة | أي اتنين يقدروا يتبادلوا |
| السيرفر اتحرق | ضاع كل التاريخ | ضاع لو مفيش backup | أي clone يرجّعه |
| رقم النسخة | رقم لكل ملف لوحده | رقم واحد بيزيد: 1، 2، 3 | هاش طويل، مفيش ترتيب في الاسم |

السطر الأخير تمن اللامركزية: مفيش حد واحد يوزّع أرقام، فكل commit اسمه بيتحسب من محتواه. عشان كده درس «centralized workflow ورقم البناء» بعد ده فيه إزاي تعمل رقم مفهوم.

> **SVN مش «غلط»:** فيه فرق شغالة عليه لحد النهارده، خصوصًا مع ملفات ضخمة مبتندمجش زي ملفات الألعاب والتصميم، لأنه بيعرف يقفل ملف لواحد بس، ومش لازم تنزّل التاريخ كله. بس لو بتبدأ مشروع كود، git هو الاختيار.

---

## ٤. تلات كلمات هتقابلهم في كل حتة

| الكلمة | معناها في سطر |
|---|---|
| **repository** | فولدر المشروع ومعاه فولدر [[.git]] اللي فيه كل النسخ |
| **commit** | صورة لكل الملفات في لحظة، ومعاها الكاتب والوقت والرسالة وأبوها |
| **branch** | اسم بيشاور على commit، وبيتحرك لوحده مع كل commit جديد |

مش كلام مجرد. الـ commit حاجة تقدر تطبعها:

~~~text git cat-file -p HEAD
tree 08585692ce06452da6f82ae66b90d98b55536fca
author Ahmed <ahmed@example.com> 1796112000 +0200
committer Ahmed <ahmed@example.com> 1796112000 +0200

feat: price page
~~~

[[tree]] شجرة الملفات وقتها، والرقم الطويل في سطر [[author]] وقت بالثواني. والـ branch أبسط مما تتخيل، ملف صغير فيه هاش:

~~~text cat .git/refs/heads/feature/cart .git/HEAD
72b4de7f7d7e6c7c50a203cadbe81aa87fa1cd51
ref: refs/heads/feature/cart
~~~

[[HEAD]] بتقول «إنت واقف على أنهي branch». عشان كده عمل branch جديد في لحظة مهما كان المشروع كبير: مفيش ملفات بتتنسخ. (من جوه بالتفصيل في درس «جوه .git/: objects و refs و HEAD».)

---

## ٥. تقريبًا كل الأوامر محلية

نقدر نعد الاتصالات. [[strace]] بيتفرّج على البرنامج، و [[connect]] هي طلب فتح اتصال:

~~~text strace -f -e trace=connect git log 2>&1 | grep -c connect
0
~~~

~~~text strace -f -e trace=connect git fetch 2>&1 | grep -c connect
3
~~~

[[git log]] صفر. مش «اتصال سريع»، مفيش اتصال. عشان كده git سريع، وعشان كده كمان **[[git status]] ممكن يقولك up to date وزميلك رافع عشر commits**: هو بيقارن بآخر [[fetch]] عندك، ومسألش حد.

---

## ٦. git بيزوّد، ومبيمسحش

في ريبو فيه commit اتنين:

~~~text git count-objects
6 objects, 24 kilobytes
~~~

ستة: لكل commit ملف وشجرة والـ commit نفسه. دلوقتي امسح آخر commit:

~~~text git reset --hard HEAD~1
HEAD is now at 9a8a0a4 one
~~~

~~~text git count-objects
6 objects, 24 kilobytes
~~~

لسه ستة. الملف اختفى من الفولدر، لكن جوه git موجود:

~~~text git show ORIG_HEAD:b.txt
b
~~~

حتى [[git commit --amend]]، اللي اسمها «عدّل»، بتعمل commit **جديد** وبتسيب القديم، والعدد بقى سبعة:

~~~text git commit --amend -m "one, renamed" && git count-objects
7 objects, 28 kilobytes
~~~

~~~text git reflog
6e8c88d HEAD@{0}: commit (amend): one, renamed
9a8a0a4 HEAD@{1}: reset: moving to HEAD~1
0242aa6 HEAD@{2}: commit: two
9a8a0a4 HEAD@{3}: commit (initial): one
~~~

كل خطوة ليها هاش ترجع له. القديم بيتشال بعد أسابيع في التنضيف التلقائي، لو مفيش حاجة بتشاور عليه.

> **القاعدة اللي تعيش بيها:** أي حاجة اتعملها commit صعب جدًا تضيع. وأي حاجة **متعملهاش** commit ولا add، git عمره ما شافها، و [[reset --hard]] بيمسحها من غير رجعة.

---

## ٧. قبل ما تبدأ: الترمنال، والتسطيب

git اتعمل للترمنال. البرامج اللي بزراير (GitHub Desktop، و VS Code) بتشغّل جزء من أوامره من وراك. اللي يعرف الأوامر يفهم أي برنامج فيهم، والعكس مش صحيح. وكل رسالة خطأ هتدوّر عليها في جوجل هتلاقي حلها أمر.

| نظامك | سطّبه بـ |
|---|---|
| Ubuntu و Debian | [[sudo apt install git]] |
| Fedora | [[sudo dnf install git]] |
| Mac | [[git --version]]، ولو مش موجود هيعرض يسطّب Xcode Command Line Tools. أو [[brew install git]] |
| ويندوز | برنامج التسطيب من [[git-scm.com/install/windows]]، أو [[winget install --id Git.Git -e --source winget]] |

سطر Ubuntu اتجرّب هنا، والباقي من التوثيق الرسمي.

~~~text git --version   (على Ubuntu 24.04)
git version 2.43.0
~~~

~~~text على ويندوز
git version 2.56.1.windows.2
~~~

الرقمين بعيد عن بعض وده طبيعي: Ubuntu بتثبّت نسخة وتفضل عليها سنين. لو شرح فيه خيار مش موجود عندك، بص على الرقم الأول. (عايز الأحدث على Ubuntu: [[sudo add-apt-repository ppa:git-core/ppa]]، من صفحة git الرسمية.)

على ويندوز التسطيب بييجي معاه **Git Bash**: ترمنال فيه أوامر لينكس زي [[ls]] و [[grep]]. و git نفسه شغال من PowerShell و CMD برضه. بعد التسطيب اقفل الترمنال وافتحه، عشان يقرا الـ PATH الجديد.

## الخلاصة

- Local: النسخ عندك لوحدك. Centralized: على سيرفر واحد. Distributed: عند كل واحد.
- في git، اللي بيكلّم السيرفر [[clone]] و [[fetch]] و [[pull]] و [[push]] بس.
- commit = صورة للمشروع. branch = اسم بيشاور على commit. repository = المشروع وتاريخه.
- اعمل commit بدري وكتير: اللي اتسجّل بيرجع، واللي متسجّلش مبيرجعش.`,
          deep: {
            why: R`لو فاهم إن التاريخ عندك إنت، أسئلة كتير بتتحل لوحدها. ليه [[commit]] و [[push]] خطوتين؟ لأن واحدة محلية والتانية شبكة. ليه [[git status]] بيقول up to date وفيه شغل جديد؟ لأنه مسألش. و GitHub وقع ساعة، إيه اللي يقف؟ الرفع والـ PRs، مش شغلك.`,
            how: R`في SVN العميل بيبعت كل commit للسيرفر، والسيرفر يحطه بعد اللي قبله ويدّيله الرقم الجاي. في git مفيش سيرفر يرقّم، فكل حاجة اسمها هاش محتواها: نفس المحتوى نفس الاسم عند أي حد، ولو حرف اتغيّر الاسم يتغيّر. فالدمج بين نسختين مجرد «مين عنده أسامي مش عند التاني؟»، وده اللي [[fetch]] و [[push]] بيعملوه.`,
            when: R`المعلومة بتفرق وقت القرار: شركة على SVN وبتسأل تنقل ولا لأ، أو مشروع فيه ملفات 3D بالجيجات ومحتاج قفل ملفات، أو سيرفر git وقع وعايزين يرجّعوه من جهاز أي حد. وبتفرق في أول سؤال في أي interview عن git.`,
            mistakes: R`تفتكر git و GitHub حاجة واحدة، فتستنى النت عشان تعمل commit. وتفتكر الـ clone بتاعك backup كامل للمشروع: فيه الكود والتاريخ، ومفيهوش الـ issues ولا الـ PRs، دول على GitHub بس. وتعتمد على إن git «مبيضيّعش حاجة» في ملفات عمرها ما اتعملها [[add]].`,
          },
          ref: [
            { t: "Pro Git: About Version Control", url: "https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control" },
            { t: "Pro Git: What is Git?", url: "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F" },
            { t: "Pro Git: Installing Git", url: "https://git-scm.com/book/en/v2/Getting-Started-Installing-Git" },
            { t: "GH-900 study guide", url: "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900" },
          ],
          pre: [{ to: "git/مقدمة Git و GitHub", why: R`أول clone، والفرق بين Git و GitHub` }],
          practice: [
            { lvl: 'سريع', t: R`كل جملة دي بتوصف أنهي جيل: Local ولا Centralized ولا Distributed؟ (١) «السيرفر وقع من ساعتين ومش عارف أعمل commit.» (٢) «GitHub وقع، رفعت الريبو من جهازي على سيرفر تاني.» (٣) «عندي فولدر فيه كل نسخ ملف الإعدادات، وزميلي عايز ياخدهم.» (٤) «آخر نسخة رقمها 4182.»`, done: R`أربع إجابات، ومع كل واحدة سبب في نص سطر.`, sol: R`1. **Centralized.** تسجيل النسخة نفسه محتاج السيرفر.
2. **Distributed.** الـ clone فيه كل التاريخ، فأي جهاز يقدر يبقى السيرفر الجديد.
3. **Local.** النسخ على جهاز واحد ومفيش طريقة مشاركة.
4. **Centralized.** رقم واحد بيزيد محتاج حد واحد يوزّعه. في git مفيش، وبدله هاش.

الغلط الشائع في التانية: «يعني GitHub مركزي». هو **مكان بنتقابل فيه** باختيارنا. لو اختفى، الكود عند كل واحد، واللي يضيع الـ issues والـ PRs.` },
            { lvl: 'تطبيق', t: R`السيرفر ضاع. اعمل ريبو bare اسمه [[hub.git]]، وارفع عليه commit اتنين من clone اسمه [[ahmed]]، وخد منه clone تاني اسمه [[sara]]. دلوقتي امسح [[hub.git]] خالص، ورجّعه من عند sara بس.`, done: R`[[git -C hub.git log --oneline]] بيطبع الـ commits الاتنين بعد ما اتمسح واتعمل من جديد.`, sol: R`~~~bash
git init -q --bare hub.git
git clone -q hub.git ahmed && cd ahmed
echo one > a.txt && git add . && git commit -qm one
echo two > a.txt && git commit -qam two
git push -q origin main && cd ..
git clone -q hub.git sara

rm -rf hub.git                             # السيرفر راح
git clone -q --bare sara hub.git           # رجع من عند sara
git -C hub.git log --oneline
cd ahmed && git fetch && git status -sb
~~~

~~~text الناتج
9a0e17b two
1bb4908 one
~~~

~~~text git status -sb   (من عند ahmed)
## main...origin/main
~~~

الهاشات هي هي، لأنها محسوبة من المحتوى مش متوزّعة من السيرفر. فـ ahmed كمّل كأن مفيش حاجة حصلت.

**اللي ميرجعش كده:** أي حاجة كانت على السيرفر وعمرها ما وصلت عند sara، زي branch محدش عمله fetch.` },
            { lvl: 'تطبيق', t: R`توقّع الأول وبعدين جرّب: في ريبو جديد اعمل commit فيه ملف [[a.txt]]، وبعدين انسخ الملف باسم [[b.txt]] واعمل commit تاني. [[git count-objects]] هيقول كام بعد كل commit؟ وليه التاني مزوّدش ٣؟`, done: R`الرقمين طلعوا 3 و 5، وعرفت أنهي واحد مانقصش.`, sol: R`~~~bash
git init -q c && cd c
echo hello > a.txt && git add . && git commit -qm one && git count-objects
cp a.txt b.txt && git add . && git commit -qm two && git count-objects
git ls-tree HEAD
~~~

~~~text الناتج
3 objects, 12 kilobytes
5 objects, 20 kilobytes
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	a.txt
100644 blob ce013625030ba8dba906f756967f9e9ca394464a	b.txt
~~~

الأول: محتوى الملف، وشجرة، و commit. التاني: شجرة جديدة و commit جديد **بس**. [[b.txt]] محتواه نفس محتوى [[a.txt]]، فهاشه نفس الهاش، و git مخزّنوش تاني. شوف السطرين في [[ls-tree]]: نفس الهاش باسمين.

فـ git مبيخزّنش «ملفات»، بيخزّن محتوى، والأسامي في الشجرة.` },
            { lvl: 'تطبيق', t: R`زميلك عمل [[git reset --hard HEAD~3]] بالغلط، وبعدها [[rm]] لملف عمره ما اتعمله add. رجّع كل اللي ينفع يرجع، وقوله إيه اللي مش راجع وليه.`, done: R`التلات commits رجعوا بأمر واحد، وعرفت تقول ليه الملف التاني لأ.`, sol: R`~~~bash
git reflog -5                      # السطر التاني: قبل الـ reset
git reset --hard 'HEAD@{1}'
git log --oneline
~~~

~~~text الناتج
8499c73 HEAD@{0}: reset: moving to HEAD~3
aa503ed HEAD@{1}: commit: step 4
215bd0d HEAD@{2}: commit: step 3
a8d9432 HEAD@{3}: commit: step 2
8499c73 HEAD@{4}: commit (initial): step 1

HEAD is now at aa503ed step 4

aa503ed step 4
215bd0d step 3
a8d9432 step 2
8499c73 step 1
~~~

[[HEAD@{1}]] يعني «HEAD كانت فين قبل آخر حركة». والتنصيص عشان PowerShell بيفهم [[@{ }]] لوحده.

الملف اللي اتعمله [[rm]] **مش راجع من git**: مفيش object ليه أصلًا. دوّر في سلة المهملات (لو اتمسح من الماوس، مش من [[rm]])، أو في Local History بتاعة VS Code، أو [[Ctrl+Z]] لو الملف لسه مفتوح في المحرر.` },
            { lvl: 'تحدي', t: R`سكربت [[offline-report.sh]]: لكل ريبو جوه فولدر الشغل، يقول كام commit عندك بس ولسه مترفعش، وهل فيه تعديلات مش متسجلة. يعني: لو اللابتوب اتسرق دلوقتي، إيه اللي هيضيع؟`, done: R`بيطبع سطر لكل ريبو، وبيرجّع ١ لو فيه حاجة موجودة على جهازك بس. وشغال من غير نت.`, sol: R`~~~bash offline-report.sh
#!/usr/bin/env bash
# offline-report.sh [folder]: إيه اللي موجود على الجهاز ده بس؟ (من غير نت)
root=$__{1:-.} bad=0
while IFS= read -r -d '' g; do
  repo=$(dirname "$g")
  local_only=$(git -C "$repo" rev-list --count --branches --not --remotes)
  dirty=$(git -C "$repo" status --porcelain | wc -l | tr -d ' ')
  stash=$(git -C "$repo" stash list | wc -l | tr -d ' ')
  mark=ok; [ "$local_only$dirty$stash" = 000 ] || { mark='!!'; bad=1; }
  printf '%s %-10s commits هنا بس: %s | تعديلات: %s | stash: %s\n' \
    "$mark" "$(basename "$repo")" "$local_only" "$dirty" "$stash"
done < <(find "$root" -maxdepth 3 -name .git -print0 | sort -z)
exit $bad
~~~

~~~text bash offline-report.sh ~/work   (رقم الخروج 1)
!! api        commits هنا بس: 1 | تعديلات: 1 | stash: 0
!! notes      commits هنا بس: 1 | تعديلات: 0 | stash: 0
ok shop       commits هنا بس: 0 | تعديلات: 0 | stash: 0
~~~

- **[[--branches --not --remotes]]:** كل commit على أي branch محلي، ومش موجود في أي نسخة عندك من السيرفر. بيمسك branch نسيت ترفعه، مش main بس.
- **ليه من غير نت؟** بيقارن بآخر [[fetch]] متسجّل. لو زميلك رفع من عندك حاجة مش هيعرف، بس هنا السؤال عن **شغلك إنت**، فالإجابة صح.
- **[[-maxdepth 3]]:** عشان ميدخلش جوه [[node_modules]].
- ريبو من غير remote خالص كل الـ commits بتاعته «هنا بس»، وده المطلوب.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com && git config core.autocrlf false
echo hello > a.txt; git add .; git commit -qm one; git count-objects | cut -d' ' -f1
cp a.txt b.txt; git add .; git commit -qm two; echo "after $(git count-objects | cut -d' ' -f1)"
git remote add origin https://git.invalid/acme/shop.git
git push origin main > /dev/null 2>&1; echo "push=$?"; git commit -q --allow-empty -m "offline" && git log -1 --format=%s
git reset -q --hard HEAD~2; echo "kept $(git count-objects | cut -d' ' -f1)"; git show 'HEAD@{1}:b.txt'`, expect: [R`3`, R`after 5`, R`push=128`, R`offline`, R`kept 6`, R`hello`] },
          ],
        },

        {
          cmd: "centralized workflow و رقم البناء",
          title: "فريقك يشتغل إزاي على ريبو واحد، ومن آخر commit لإصدار عليه رقم",
          learn: R`تعرف أشكال الشغل الجماعي الأربعة وتختار لفريقك، وتفهم ليه الـ push بيترفض لما حد يسبقك، وتطلّع رقم بناء من التاريخ نفسه، وتجهّز إصدار: ملف مضغوط، و checksum، وملاحظات إصدار مرتّبة لوحدها.`,
          out: R`[[v1.2.0-2-g7a68ca1]] ظاهر في البرنامج، ومن الرقم ده لوحده عرفت المشكلة اتبلّغ عنها في أنهي commit بالظبط.`,
          desc: R`سؤالين بيتكرروا في أي فريق: «نشتغل على الريبو إزاي من غير ما نخبط في بعض؟» و «اللي عند العميل ده أنهي نسخة؟».

الأول إجابته واحد من أربع أشكال شغل، وهتجرّب أبسطهم بإيدك. والتاني git بيجاوبه لوحده لو بتعمل tags: [[git describe]] بيحوّل أي commit لرقم مفهوم، ومنه بتبني الإصدار كله.

صفحة الـ release وزرار الملاحظات من التوثيق الرسمي، مش متجرّبين على حساب حقيقي.`,
          example: R`git pull --rebase && git push
git describe --tags --match "v[0-9]*" --dirty
git describe --tags --always
git shortlog --no-merges v1.2.0..HEAD
git archive --format=zip --prefix=shop-1.3.0/ -o shop-1.3.0.zip v1.3.0
sha256sum shop-1.3.0.zip > SHA256SUMS`,
          lines: [
            R`هات شغل زميلك، وحط commits بتاعتك فوقه، وارفع. الحركة الأساسية في أي فريق بيرفع على نفس الـ branch.`,
            R`رقم البناء: آخر tag شبه [[v1.2.0]]، وكام commit بعده، وهاش الـ commit. و [[--dirty]] بيزوّد كلمة لو فيه تعديلات مش متسجلة.`,
            R`لو مفيش أي tag: اطبع الهاش المختصر بدل ما يقع. مهم في الـ CI.`,
            R`مين عمل إيه من آخر إصدار، متجمّع بالأسامي.`,
            R`ملف مضغوط فيه كود الـ tag ده من غير [[.git]]، وجواه كله تحت فولدر واحد باسم النسخة.`,
            R`بصمة الملف. اللي ينزّله يتأكد إنه وصل زي ما هو.`,
          ],
          try: R`في أي ريبو عندك اعمل [[git tag -a v0.1.0 -m "first"]]، وبعدها commit واحد. [[git describe --tags]] بيطبع إيه؟ اقرا كل حتة فيه.`,
          sol: R`حاجة شكل [[v0.1.0-1-g3f2a91c]]:

| الحتة | معناها |
|---|---|
| [[v0.1.0]] | أقرب tag ورا الـ commit ده |
| [[1]] | كام commit بعده |
| [[g3f2a91c]] | حرف [[g]] (من git)، وبعده أول الهاش |

ومتنساش: لو عايز ترجع للـ commit، الهاش من غير الـ [[g]]. مع إن [[git show v0.1.0-1-g3f2a91c]] شغال كده برضه، git بيفهم الشكل ده.`,
          teach: R`## ١. أبسط شكل: ريبو واحد والكل بيرفع عليه

اسمه **centralized workflow**. نفس طريقة SVN، بس بـ git: سيرفر واحد، و branch واحد، وكل واحد بيعمل commit عنده ويرفع. نعمله بـ ريبو bare يمثّل السيرفر:

~~~bash
git init --bare hub.git
git clone hub.git ahmed      # وفيها commit اترفع
git clone hub.git sara
~~~

الاتنين بدأوا من نفس النقطة. أحمد خلّص الأول ورفع:

~~~text من عند ahmed: git push origin main && git log --oneline -1
9118e5b feat: home page
~~~

وسارة عملت commit هي كمان، وبترفع:

~~~text من عند sara: git push origin main   (رقم الخروج 1)
To ~/lab/hub.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '~/lab/hub.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
~~~

اقرا السطر التاني: [[fetch first]]. السيرفر عليه commit سارة مشافتوش، فلو قبل الـ push هيمسح شغل أحمد. git **رفض** ومسابش حد يكسب بالسرعة. الحل: هات اللي هناك، حط شغلك فوقه، وارفع:

~~~text git pull --rebase && git push && git log
d4b9286 Sara: feat: cart page
9118e5b Ahmed: feat: home page
4d26ee9 Ahmed: feat: price
~~~

> **الفخ:** الرسالة مزعجة، فأول حاجة بتيجي في البال [[--force]]. ده بالظبط اللي git وقّفك عشانه: هتمسح commit أحمد من السيرفر.

الشكل ده كويس لاتنين تلاتة بيثقوا في بعض. مشكلته إن مفيش مراجعة: أي حاجة اترفعت بقت على main.

---

## ٢. الأشكال الأربعة، وتختار إيه

| الشكل | بيمشي إزاي | يناسب |
|---|---|---|
| **Centralized** | الكل بيرفع على نفس الـ branch مباشرة | واحد أو اتنين، أو مشروع صغير |
| **Feature branches** | branch لكل شغلانة، و PR يتراجع ويندمج في نفس الريبو | أغلب الشركات، ومشروعك مع فريقك |
| **Integration manager** | كل واحد عنده fork، والمسؤول بياخد منه | open source، وأي ناس ملهاش صلاحية كتابة |
| **Dictator and lieutenants** | كل جزء له مسؤول يجمّع، وواحد في الآخر بياخد منهم | مشاريع ضخمة زي Linux kernel |

التاني والتالت هم اللي هتقابلهم: التاني في درس «gh pr»، والتالت في درس «fork و upstream». الرابع تعرف إنه موجود وبس.

وملاحظة مهمة: الأربعة شغالين بنفس الأوامر. git مبيفرضش شكل، ده **اتفاق بين ناس**، والحماية (درس «branch protection و CODEOWNERS») هي اللي بتخلّيه إجباري.

### وجوه نفس الريبو: الـ branches تعيش قد إيه؟

| النمط | الفكرة | تختاره لما |
|---|---|---|
| **Trunk-based** | branch بيعيش يوم أو اتنين، ويندمج في main علطول | عندك اختبارات كويسة وبتنشر كل يوم |
| **GitHub Flow** | branch و PR ومراجعة، و main جاهزة للنشر دايمًا | ويب وخدمات، وده الاختيار العادي |
| **Release branches** | [[release/1.x]] بيفضل عايش وبياخد تصليحات بس | نسخ قديمة عند عملاء ولازم تتصلّح |
| **Git flow** | [[develop]] و [[main]] و [[release]] و [[hotfix]] | إصدارات متباعدة بتاريخ محدد |

ومقارنة بالتجربة في درس «trunk-based ولا git flow».

---

## ٣. رقم البناء: [[git describe]]

عميل بعت: «الكوبون مش شغال». أول سؤال: أنهي نسخة؟ لو الإجابة «اللي نزّلتها من يومين» ضاع يوم. الحل إن البرنامج نفسه يعرف رقمه، والرقم ييجي من git مش من حد بيكتبه.

عملنا tag لـ 1.2.0، ووقفنا عليه:

~~~text git tag -a v1.2.0 -m "Release 1.2.0" && git describe --tags
v1.2.0
~~~

commit اتنين بعده:

~~~text git describe --tags
v1.2.0-2-g7a68ca1
~~~

الاسم ده فيه كل حاجة: بعد 1.2.0 بـ 2 commit، والهاش [[7a68ca1]]. فريد لكل commit، وبيترتّب لعينك.

### الفخ: أي tag بيتحسب

حد عمل tag اسمه [[nightly]] لحاجة تانية خالص:

~~~text git describe --tags
nightly
~~~

رقم النسخة راح. قول له ياخد أنهي tags بس:

~~~text git describe --tags --match "v[0-9]*"
v1.2.0-2-g7a68ca1
~~~

ولو بنيت وفي ملفات متعدّلة مش متسجلة، لازم يبان إن البناء ده مالوش commit يمثّله:

~~~text git describe --tags --match "v[0-9]*" --dirty
v1.2.0-2-g7a68ca1-dirty
~~~

| الخيار | بيعمل |
|---|---|
| [[git describe]] لوحدها | الـ annotated tags بس (اللي اتعملت بـ [[-a]] أو [[-s]]) |
| [[git describe --tags]] | كل الـ tags، حتى الخفيفة |
| [[git describe --match "v[0-9]*"]] | اللي اسمها ماشي مع الشكل ده وبس |
| [[git describe --always]] | لو مفيش tag، اطبع الهاش بدل الخطأ |
| [[git describe --dirty]] | زوّد [[-dirty]] لو فيه تعديلات مش متسجلة |

### بيقع في الـ CI

أشهر مشكلة: شغال عندك، وفي GitHub Actions بيقع. السبب إن الـ checkout هناك بيجيب آخر commit بس من غير tags:

~~~text git clone --depth 1 ... ثم git describe --tags ثم git describe --tags --always
fatal: No names found, cannot describe anything.
d4b9286
~~~

الحل في الـ workflow: [[actions/checkout]] ومعاها [[fetch-depth: 0]]، عشان يجيب التاريخ والـ tags كلها.

---

## ٤. تجهّز إصدار

main خلصت، والاختبارات عدّت. الخطوات بالترتيب:

**أ. إيه اللي اتغيّر؟**

~~~text git shortlog --no-merges v1.2.0..HEAD
Ahmed (3):
      fix: empty cart
      feat: coupon field
      chore: bump dev tools
~~~

فيه [[feat]]، يبقى الرقم الجاي 1.3.0 مش 1.2.1 (القاعدة في درس «Conventional Commits»).

**ب. tag، وملف مضغوط منه:**

~~~text git tag -a v1.3.0 -m "Release 1.3.0" ثم git archive ثم unzip -l
---------  ---------- -----   ----
        0  2026-12-06 08:00   shop-1.3.0/
        9  2026-12-06 08:00   shop-1.3.0/cart.txt
        3  2026-12-06 08:00   shop-1.3.0/home.txt
       12  2026-12-06 08:00   shop-1.3.0/price.txt
---------                     -------
       24                     4 files
~~~

مفيش [[.git]] جوه. و [[--prefix]] مهم: من غيره اللي يفك الملف هيلاقي الملفات اتفرشت في الفولدر اللي واقف فيه. (لاحظ [[/]] في الآخر، من غيرها بيبقى جزء من اسم كل ملف.)

**ج. بصمة للملف:**

~~~text sha256sum shop-1.3.0.zip > SHA256SUMS && sha256sum -c SHA256SUMS
shop-1.3.0.zip: OK
~~~

**د. ارفع الـ tag:** [[git push origin v1.3.0]]. الـ push العادي مبيرفعش tags.

**هـ. Release على GitHub:** صفحة الريبو ← Releases ← Draft a new release ← اختار الـ tag ← ارفع الملفين. الـ Release مش هو الـ tag: الـ tag في git، والـ release صفحة على GitHub فوقه فيها كلام وملفات للتنزيل.

---

## ٥. ملاحظات الإصدار لوحدها: [[.github/release.yml]]

في صفحة الـ release فيه زرار **Generate release notes** بيجمّع كل الـ PRs اللي دخلت من آخر إصدار. من غير إعداد بيطلعوا قايمة واحدة طويلة. بالملف ده بيتقسموا حسب الـ labels:

~~~yaml .github/release.yml
changelog:
  exclude:
    labels: [skip-notes]
    authors: ["dependabot[bot]"]
  categories:
    - title: Breaking changes
      labels: [breaking]
    - title: New features
      labels: [enhancement]
    - title: Fixes
      labels: [bug]
    - title: Other changes
      labels: ["*"]
~~~

| المفتاح | معناه |
|---|---|
| [[changelog.exclude]] | PRs متظهرش خالص، بالـ label أو بصاحبها |
| [[changelog.categories]] | الأقسام بالترتيب. كل قسم له [[title]] و [[labels]]، والاتنين إجباري |
| القسم [[*]] | أي PR مدخلش في اللي فوق. من غيره بيختفي من الملاحظات في سكوت |

قلّدنا المنطق ده في ملف Node صغير (كوده في التمرين الأخير) على ستة PRs، وده الناتج:

~~~text node notes.mjs prs.json release.json v1.2.0 v1.3.0
## What's changed
### Breaking changes
* Rename the total() option by @mona-dev in #45
### New features
* Coupon field in the cart by @sara-dev in #41
### Fixes
* Empty cart no longer crashes by @ahmed-dev in #43
### Other changes
* Faster image loading by @mona-dev in #47

**Full changelog**: v1.2.0...v1.3.0
~~~

بص على #45: عليه [[bug]] و [[breaking]] مع بعض، وظهر مرة واحدة في **أول** قسم يناسبه. عشان كده الأخطر يتكتب فوق.

## الخلاصة

- الـ push اترفض بـ [[fetch first]]: [[git pull --rebase]] وارفع. مش [[--force]].
- الفريق العادي: branch لكل شغلانة و PR. الـ fork لما مفيش صلاحية كتابة.
- [[git describe --tags --match "v[0-9]*" --dirty]] هو رقم البناء. وفي الـ CI لازم [[fetch-depth: 0]].
- إصدار = tag، وملف من [[git archive --prefix]]، و checksum، وملاحظات.`,
          deep: {
            why: R`رقم نسخة حد بيكتبه بإيده بيغلط: تنسى تغيّره، أو اتنين يبنوا 1.2.0 من commits مختلفة. لما الرقم ييجي من التاريخ، مستحيل بنائين مختلفين ياخدوا نفس الاسم، وأي بلاغ من عميل فيه هاش يوصّلك للكود بالظبط.`,
            how: R`[[git describe]] بيمشي من الـ commit لورا لحد ما يلاقي tags، ويختار اللي بينه وبينك أقل commits، ويعد المسافة. لو واقف على tag بالظبط بيطبع اسمه بس. ورفض الـ push بييجي من قاعدة واحدة على السيرفر: الـ branch يتحرك لقدام بس (fast-forward). commit أحمد مش من أبهات commit سارة، فالحركة دي هتشيله.`,
            when: R`Centralized في ريبو ملاحظات أو سكربتات بينك وبين واحد. Feature branches أول ما يبقى فيه مراجعة. ورقم البناء في أي حاجة بتتسلّم لحد: صفحة [[/version]] في الـ API، أو تحت في الـ footer، أو [[--version]] في أداة ترمنال.`,
            mistakes: R`[[git push --force]] على main بعد الرفض. وتكتب [[git describe]] من غير [[--tags]] وانت بتعمل tags خفيفة، فيقولك مفيش أسامي. وتنسى القسم [[*]] في [[release.yml]] فـ PRs من غير label بتختفي. وتنسى الشرطة في آخر [[--prefix]].`,
          },
          ref: [
            { t: "Pro Git: Distributed Workflows", url: "https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows" },
            { t: "Pro Git: Maintaining a Project", url: "https://git-scm.com/book/en/v2/Distributed-Git-Maintaining-a-Project" },
            { t: "git docs: git-describe", url: "https://git-scm.com/docs/git-describe" },
            { t: "GitHub: Automatically generated release notes", url: "https://docs.github.com/en/repositories/releasing-projects-on-github/automatically-generated-release-notes" },
          ],
          pre: ["git/trunk-based ولا git flow", { to: "git/git tag -l و -d و --sort و describe", why: R`أنواع الـ tags، وترتيبها` }, "git/git shortlog و .mailmap"],
          practice: [
            { lvl: 'سريع', t: R`اختار شكل الشغل لكل حالة: (١) ٦ في شركة على تطبيق ويب. (٢) مكتبة مفتوحة وأي حد ممكن يبعت تعديل. (٣) انت وصاحبك على ريبو سكربتات. (٤) برنامج عند ٣٠ عميل على نسخة 2.x، وانتو شغالين على 3.0.`, done: R`أربع إجابات، وكل واحدة بسبب.`, sol: R`1. **Feature branches و PR.** فيه ناس كفاية للمراجعة، وكلهم ليهم صلاحية كتابة.
2. **Integration manager (fork و PR).** مش هتدي صلاحية كتابة لناس متعرفهمش.
3. **Centralized.** PR بين اتنين في ريبو سكربتات وقت ضايع. [[pull --rebase]] كفاية.
4. **Feature branches ومعاها release branch** اسمه [[release/2.x]]. التصليح يدخل main، وبعدين [[cherry-pick]] على [[release/2.x]].

الغلط الشائع: تختار git flow في الأولى لأنه «الرسمي». هو معمول لإصدارات متباعدة زي الرابعة، مش لتطبيق بيتنشر كل يوم.` },
            { lvl: 'تطبيق', t: R`اعمل السباق بنفسك: [[hub.git]] و clone لأحمد و clone لسارة. الاتنين يعدّلوا **نفس السطر** في [[price.txt]]، وأحمد يرفع الأول. كمّل من عند سارة لحد ما الاتنين يبقوا فوق بعض على السيرفر.`, done: R`[[git log --oneline]] على السيرفر فيه commit أحمد تحت وسارة فوق، ومن غير merge commit.`, sol: R`~~~bash
# من عند sara، بعد ما ahmed رفع
git push origin main              # rejected (fetch first)
git pull --rebase                 # CONFLICT في price.txt
# افتح price.txt واختار السطر الصح، وبعدين:
git add price.txt
git rebase --continue
git push origin main
~~~

~~~text git pull --rebase   (رقم الخروج 1)
From ~/lab/hub
   4d26ee9..314d116  main       -> origin/main
Auto-merging price.txt
CONFLICT (content): Merge conflict in price.txt
error: could not apply da6e675... feat: discount
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
hint: You can instead skip this commit: run "git rebase --skip".
hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
Could not apply da6e675... feat: discount
~~~

~~~text بعد الحل: git log --format="%h %an: %s"
8b34002 Sara: feat: discount
314d116 Ahmed: feat: add tax
4d26ee9 Ahmed: feat: price
~~~

[[fetch first]] حل نص المشكلة بس: إنك متمسحش شغله. النص التاني إن السطر نفسه محتاج قرار من بني آدم. لو السطر ده بيتخبط فيه كل أسبوع، الكلام مع زميلك أوفر من أي أمر.` },
            { lvl: 'تطبيق', t: R`خلّي أي مشروع يعرف رقمه: سكربت [[version.sh]] يكتب [[version.json]] في فولدر البناء، فيه الرقم والهاش والـ branch والوقت. جرّبه على tag، وبعد commit، وفي ريبو من غير tags.`, done: R`تلات تشغيلات بتلات أشكال رقم، ومفيش ولا واحدة وقعت.`, sol: R`~~~sh version.sh
#!/bin/sh
# version.sh [folder]: يطبع رقم البناء، ولو اديته فولدر يكتبه في version.json جواه
set -e
v=$(git describe --tags --match 'v[0-9]*' --dirty --always)
sha=$(git rev-parse HEAD)
json=$(printf '{ "version": "%s", "commit": "%s", "branch": "%s", "builtAt": "%s" }' \
  "$v" "$sha" "$(git branch --show-current)" "$(date -u +%Y-%m-%dT%H:%M:%SZ)")
if [ -n "$1" ]; then mkdir -p "$1"; printf '%s\n' "$json" > "$1/version.json"; fi
printf '%s\n' "$v"
~~~

~~~text sh version.sh dist && cat dist/version.json
v1.2.0-2-g7a68ca1
{ "version": "v1.2.0-2-g7a68ca1", "commit": "7a68ca106f3468ac2644813f0926f90c10467afa", "branch": "main", "builtAt": "2026-12-20T09:30:00Z" }
~~~

~~~text على tag، وبعدين في ريبو من غير tags
v2.0.0
952f610
~~~

- **[[--always]]:** من غيرها الريبو اللي مالوش tags يوقّف البناء كله عشان رقم.
- **[[set -e]]:** لو [[git describe]] وقع بجد (مش ريبو أصلًا)، السكربت يقف بدل ما يكتب رقم فاضي.
- في الصفحة: [[fetch('/version.json')]] واعرضه في الـ footer. وفي الـ API: endpoint اسمه [[/version]].
- حط [[dist/]] في [[.gitignore]]: الملف ده بيتولّد، لو دخل الريبو هيغيّر نفسه كل بناء.` },
            { lvl: 'سريع', t: R`شخّص: على جهازك [[git describe --tags]] بيطبع [[v2.1.0-4-g9c0d1e2]]، وفي GitHub Actions بيطبع [[fatal: No names found, cannot describe anything.]]. نفس الـ commit. ليه؟ وإيه السطر اللي يتغيّر؟ وليه [[--always]] لوحدها مش حل؟`, done: R`عرفت السبب، وكتبت التعديل في الـ workflow.`, sol: R`[[actions/checkout]] بيعمل clone بعمق ١ ومن غير tags، فمفيش أسامي يوصف بيها.

~~~yaml .github/workflows/build.yml (الجزء المهم)
- uses: actions/checkout@v7
  with:
    fetch-depth: 0        # كل التاريخ والـ tags
- run: sh version.sh dist
~~~

[[--always]] بتخلّي الأمر ينجح، بس بهاش بدل رقم: البناء أخضر والنسخة مش مفهومة. **خلّيها شبكة أمان، مش تصليح.** جرّبها في المعمل: [[git clone --depth 1]] من ريبو محلي لازم عنوانه يبدأ بـ [[file://]]، وإلا git بيتجاهل العمق.` },
            { lvl: 'تحدي', t: R`اكتب [[notes.mjs]]: بياخد قايمة PRs بصيغة JSON، وإعداد بنفس شكل [[release.yml]]، ويطبع ملاحظات إصدار markdown. لازم يحترم: الاستبعاد بالـ label وبالكاتب، وإن الـ PR يظهر في أول قسم يناسبه بس، وقسم [[*]].`, done: R`ستة PRs بيطلعوا أربعة في أربع أقسام، و [[dependabot]] و [[skip-notes]] مش ظاهرين.`, sol: R`~~~js notes.mjs
// node notes.mjs <prs.json> <release.json> <from-tag> <to-tag>
import { readFileSync } from 'node:fs'

const [prsFile, confFile, from, to] = process.argv.slice(2)
const prs = JSON.parse(readFileSync(prsFile, 'utf8'))
const { exclude = {}, categories } = JSON.parse(readFileSync(confFile, 'utf8')).changelog

const hit = (pr, labels = []) => labels.includes('*') || pr.labels.some(l => labels.includes(l))
const dropped = (pr, ex = {}) => hit(pr, ex.labels) || (ex.authors ?? []).includes(pr.author)

const groups = new Map(categories.map(c => [c.title, []]))
for (const pr of prs) {
  if (dropped(pr, exclude)) continue
  const cat = categories.find(c => hit(pr, c.labels) && !dropped(pr, c.exclude))
  if (cat) groups.get(cat.title).push(pr)
}

console.log("## What's changed")
for (const [title, list] of groups) {
  if (!list.length) continue
  console.log($__bt### $__{title}$__bt)
  for (const pr of list) console.log($__bt* $__{pr.title} by @$__{pr.author} in #$__{pr.number}$__bt)
}
console.log($__bt\n**Full changelog**: $__{from}...$__{to}$__bt)
~~~

~~~json prs.json
[
  { "number": 41, "title": "Coupon field in the cart", "author": "sara-dev", "labels": ["enhancement"] },
  { "number": 43, "title": "Empty cart no longer crashes", "author": "ahmed-dev", "labels": ["bug"] },
  { "number": 44, "title": "Bump eslint from 9.1 to 9.2", "author": "dependabot[bot]", "labels": ["dependencies"] },
  { "number": 45, "title": "Rename the total() option", "author": "mona-dev", "labels": ["bug", "breaking"] },
  { "number": 46, "title": "Fix typo in CI comment", "author": "sara-dev", "labels": ["skip-notes"] },
  { "number": 47, "title": "Faster image loading", "author": "mona-dev", "labels": [] }
]
~~~

~~~json release.json
{
  "changelog": {
    "exclude": { "labels": ["skip-notes"], "authors": ["dependabot[bot]"] },
    "categories": [
      { "title": "Breaking changes", "labels": ["breaking"] },
      { "title": "New features", "labels": ["enhancement"] },
      { "title": "Fixes", "labels": ["bug"] },
      { "title": "Other changes", "labels": ["*"] }
    ]
  }
}
~~~

~~~text node notes.mjs prs.json release.json v1.2.0 v1.3.0
## What's changed
### Breaking changes
* Rename the total() option by @mona-dev in #45
### New features
* Coupon field in the cart by @sara-dev in #41
### Fixes
* Empty cart no longer crashes by @ahmed-dev in #43
### Other changes
* Faster image loading by @mona-dev in #47

**Full changelog**: v1.2.0...v1.3.0
~~~

- **[[categories.find]] مش [[filter]]:** أول قسم بس. لو [[filter]]، الـ PR رقم 45 كان هيتكتب مرتين.
- **الأقسام متجهّزة في [[Map]] الأول:** عشان الترتيب ييجي من الإعداد، مش من أنهي PR وصل قبل التاني.
- **القسم الفاضي مبيتطبعش:** عنوان تحته ولا حاجة بيبان كأنه غلطة.
- على GitHub الملف YAML، وهنا JSON عشان Node مفيهوش قارئ YAML من غير مكتبة. وأسامي المفاتيح هي هي.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`git init -q --bare hub.git; git -C hub.git symbolic-ref HEAD refs/heads/main
for n in ahmed sara; do git init -q -b main $n; git -C $n config user.name $n; git -C $n config user.email $n@example.com; git -C $n remote add origin ../hub.git; done
cd ahmed; echo 1 > a; git add .; git commit -qm "feat: a"; git push -q origin main
cd ../sara; git pull -q origin main; echo 2 > b; git add .; git commit -qm "feat: b"
cd ../ahmed; echo 3 > c; git add .; git commit -qm "feat: c"; git push -q origin main
cd ../sara; git push origin main 2>&1 | grep -o "fetch first"
git pull -q --rebase origin main; git push -q origin main && git log -1 --format=%s
git tag -a v1.0.0 -m r; git describe; git commit -q --allow-empty -m x; git tag nightly
git describe --tags; git describe --tags --match 'v[0-9]*' | cut -d- -f1,2; echo z >> a; git describe --match 'v[0-9]*' --dirty | grep -o dirty
git clone -q --depth 1 --no-tags "file://$(cd ../hub.git && pwd -W 2>/dev/null || (cd ../hub.git && pwd))" ../sh; cd ../sh; git describe > /dev/null 2>&1; echo "no tags=$?"`, expect: [R`fetch first`, R`feat: b`, R`v1.0.0`, R`nightly`, R`v1.0.0-1`, R`dirty`, R`no tags=128`] },
          ],
        },

        {
          cmd: "2FA و passkeys و tokens",
          title: "حسابك على GitHub: أنواع الحسابات، والخطط، وإزاي محدش يدخله غيرك",
          learn: R`تعرف الفرق بين حساب شخصي و organization و enterprise، وتظبط بروفايلك وإيميلاتك، وتقفل حسابك بـ 2FA و passkey وانت فاهم كل واحد بيحميك من إيه، وتختار بين SSH و token، وتعمل token بأقل صلاحية.`,
          out: R`كتبت [[totp.mjs]] بيطلّع نفس أرقام تطبيق الـ authenticator، وشفت الموقع المزيّف بياخد «الجهاز مالوش مفتاح للموقع ده».`,
          desc: R`حسابك على GitHub مش مجرد ملفات: أي حد يدخله يقدر يرفع كود باسمك، ويوصل لأسرار الـ Actions، ولو عندك مكتبة ناس بتستخدمها يوصل لأجهزتهم. الدرس ده عن تلات حاجات: أنواع الحسابات والخطط، وإزاي تدخل إنت (كلمة سر، و 2FA، و passkey)، وإزاي برامجك تدخل (SSH و tokens).

2FA على GitHub **إجباري** من مارس 2023 لأي حد بيرفع كود. فالسؤال مش «أفعّلها؟»، السؤال «أفعّلها إزاي من غير ما أقفل على نفسي؟».

خطوات الموقع نفسه من التوثيق الرسمي، مش متجرّبة على حساب حقيقي. اللي بيتشغّل هنا: كود الـ 2FA، والـ passkey، وفاحص الـ tokens.`,
          example: R`node totp.mjs "JBSW Y3DP EHPK 3PXP"
ssh -T git@github.com
curl -s https://api.github.com/users/octocat
curl -s -H "Authorization: Bearer $GITHUB_TOKEN" https://api.github.com/user
sh find-tokens.sh`,
          lines: [
            R`يحسب رقم الـ 2FA الحالي من السر اللي جوه الـ QR code. نفس اللي تطبيق الموبايل بيعمله (الملف في الشرح).`,
            R`جرّب دخول SSH. لو المفتاح متضاف بيرد باسم حسابك.`,
            R`معلومات عامة عن أي حساب، من غير تسجيل دخول.`,
            R`نفس الـ API بس باسمك: الـ token من متغيّر بيئة، مش مكتوب في الأمر.`,
            R`دوّر على tokens نسيتها في تاريخ الريبو كله، مش في آخر نسخة بس.`,
          ],
          try: R`افتح [[github.com/settings/security]]. جاوب: (١) كام طريقة 2FA عندك؟ (٢) فين الـ recovery codes بتاعتك دلوقتي بالظبط؟ (٣) لو الموبايل ضاع النهارده، هتدخل إزاي؟`,
          sol: R`الوضع الكويس:

1. **اتنين على الأقل**: تطبيق TOTP، ومعاه passkey أو مفتاح أمان أو GitHub Mobile.
2. في مدير كلمات السر، أو مطبوعة في درج. مش صورة على نفس الموبايل اللي فيه التطبيق.
3. بالطريقة التانية، أو بـ recovery code. كل كود بيشتغل مرة واحدة.

لو إجابة التالتة «مش عارف»، اعملها دلوقتي: GitHub مكتوب عندهم بالنص إن الدعم **مش هيقدر يرجّع** حساب عليه 2FA ضاعت كل طرقه.`,
          teach: R`## ١. تلات أنواع حسابات

| النوع | بيدخل بيه مين | فايدته |
|---|---|---|
| **Personal** (شخصي) | إنت، بكلمة سر أو passkey | كل حاجة بتعملها على GitHub باسم الحساب ده |
| **Organization** | **محدش**. الناس بتدخل بحساباتها وهي أعضاء فيها | ريبوهات شركة أو فريق، بصلاحيات لكل واحد |
| **Enterprise** | محدش برضه | يجمّع كذا organization بسياسة وفاتورة واحدة |

الغلطة المشهورة: شركة تعمل حساب شخصي باسمها، والكل يدخل بنفس كلمة السر. كده متعرفش مين عمل إيه، ولو واحد مشي لازم تغيّر كلمة السر للكل. الصح organization، وكل واحد بحسابه.

والفرق ظاهر في الـ API كمان. الحقل اسمه [[type]]:

~~~text curl -s https://api.github.com/users/octocat  و  /users/github   (حقل type)
"type": "User"
"type": "Organization"
~~~

حالتين خاصتين: **machine user** حساب شخصي معمول لبرنامج مش لبني آدم (bot بيرفع مثلًا)، و **managed user** حساب الشركة هي اللي عملاه وبتتحكم فيه (هنشرحه في درس «roles و teams و rulesets»).

---

## ٢. الخطط: إيه اللي بيفرق فعلًا

| | Free | Pro (شخصي) | Team (شركة) | Enterprise Cloud |
|---|---|---|---|---|
| ريبوهات عامة وخاصة | من غير حد | من غير حد | من غير حد | من غير حد |
| حماية الـ branch في ريبو **خاص** | مش موجودة | موجودة | موجودة | موجودة |
| CODEOWNERS في ريبو **خاص** | مش موجودة | موجودة | موجودة | موجودة |
| Pages من ريبو **خاص** | مش موجودة | موجودة | موجودة | موجودة |
| Codespaces في الشهر | 120 ساعة core و 15 GB | 180 ساعة core و 20 GB | مفيش حصة مجانية | مفيش حصة مجانية |
| دخول موحّد، وريبو internal | مش موجود | مش موجود | مش موجود | موجود |

القاعدة: أي ميزة حماية في ريبو **عام** مجانية. الفلوس بتبدأ لما الريبو خاص ومحتاج قواعد، أو لما الشركة عايزة تتحكم في الحسابات. الأرقام من صفحة الخطط الرسمية في ديسمبر 2026، وبتتغيّر: راجع الرابط تحت قبل ما تقرر.

---

## ٣. بروفايلك: الصورة، والإيميلات

- **الصورة (avatar):** أول ما تعمل حساب بتاخد شكل متولّد من رقمك. غيّرها من Settings ← Public profile: ملف PNG أو JPG أو GIF أقل من 1 MB، والأحسن حوالي 500×500. لو عندك صورة على Gravatar بنفس الإيميل، بتظهر لوحدها.
- **Verify للإيميل:** من غيره مش هتقدر تعمل ريبو ولا issue ولا PR ولا token. أول حاجة تتعمل.
- **كذا إيميل:** ضيف إيميل الشغل والشخصي في نفس الحساب، عشان الـ commits بالاتنين تتربط بيك. وده أحسن من حسابين.
- **إخفاء الإيميل:** من Settings ← Emails فعّل **Keep my email addresses private**. GitHub بيدّيك عنوان بالشكل ده، حطه في [[git config user.email]]:

~~~text شكل عنوان noreply
12345678+your-username@users.noreply.github.com
~~~

من غيره إيميلك الحقيقي مكتوب جوه كل commit، وأي حد عمل clone يقدر يقراه (درس «إيميل الـ commit غلط والنشر اتقفل»).

---

## ٤. 2FA: ليه كلمة السر لوحدها مش كفاية

كلمة السر بتتسرق بطرق كتير: موقع تاني اتخرق وإنت مستخدم نفس الكلمة، أو صفحة دخول مزيّفة. 2FA معناها إن اللي معاه الكلمة لسه محتاج **حاجة في إيدك**.

| الطريقة | إزاي | رأي GitHub |
|---|---|---|
| **TOTP** | تطبيق بيطلّع ٦ أرقام كل ٣٠ ثانية | الأساسية اللي تبدأ بيها |
| **Security key** | مفتاح USB أو NFC | إضافة قوية بعد الأساسية |
| **GitHub Mobile** | بتوافق من إشعار على الموبايل | إضافة مريحة |
| **SMS** | رقم في رسالة | الأضعف، ومش مضمون في كل بلد |

### التطبيق بيجيب الأرقام منين؟

مفيش نت في الموضوع، جرّبه في وضع الطيران. الـ QR code فيه **سر** نصي، والتطبيق بيخلط السر مع الوقت. السيرفر عنده نفس السر ونفس الوقت، فبيوصل لنفس الرقم:

~~~js totp.mjs
// totp.mjs: نفس حساب تطبيق الـ authenticator (RFC 6238)
import { createHmac } from 'node:crypto'

const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
export function fromBase32(text) {
  let bits = ''
  for (const c of text.replace(/[\s=]/g, '').toUpperCase()) bits += ABC.indexOf(c).toString(2).padStart(5, '0')
  return Buffer.from((bits.match(/.{8}/g) ?? []).map(b => parseInt(b, 2)))
}

export function totp(key, seconds, digits = 6) {
  const counter = Buffer.alloc(8)
  counter.writeBigUInt64BE(BigInt(Math.floor(seconds / 30)))   // رقم الشباك: كل 30 ثانية واحد
  const mac = createHmac('sha1', key).update(counter).digest()
  const start = mac[19] & 15                                    // آخر 4 bits بتقول نبدأ منين
  return String((mac.readUInt32BE(start) & 0x7fffffff) % 10 ** digits).padStart(digits, '0')
}

if (process.argv[2]) {
  const now = Date.now() / 1000
  console.log(totp(fromBase32(process.argv[2]), now), $__bt(فاضل $__{30 - Math.floor(now % 30)} ثانية)$__bt)
}
~~~

~~~text node totp.mjs "JBSW Y3DP EHPK 3PXP"
885146 (فاضل 7 ثانية)
~~~

تلات خطوات: رقم الشباك (عدد الـ ٣٠ ثانية من 1970)، وتوقيع HMAC بالسر على الرقم ده، وياخد ٦ خانات من النتيجة. والمعيار (RFC 6238) فيه أرقام جاهزة تتأكد بيها:

~~~text node --test totp.test.mjs
✔ أرقام الـ RFC (2.1802ms)
✔ base32 (0.6438ms)
✔ نفس الرقم طول الشباك، وبيتغيّر بعده (0.3603ms)
~~~

منها بتفهم مشكلتين حقيقيتين: **الرقم بيترفض دايمًا** لو ساعة الموبايل متأخرة (خلّي الوقت تلقائي)، و **صورة الـ QR code هي السر نفسه**، فاللي ياخدها عنده أرقامك للأبد.

### الـ recovery codes

وإنت بتفعّل 2FA بتنزّل ملف فيه أكواد، كل واحد بيدخّلك مرة واحدة من غير الموبايل. حطه في مدير كلمات السر. وبعد التفعيل فيه فترة ٢٨ يوم GitHub بيطلب منك تستخدم الـ 2FA مرة فيها، عشان يتأكد إنها شغالة معاك.

ولو جالك إن حسابك **لازم** يفعّلها: معاك ٤٥ يوم، وبعدهم أسبوع سماح، وبعدها الموقع بيتقفل لحد ما تفعّل. الـ tokens القديمة بتفضل شغالة، عشان الأتمتة متقعش.

---

## ٥. passkey: تدخل من غير كلمة سر أصلًا

الـ TOTP فيه ثغرة: صفحة مزيّفة ممكن تطلب منك الكلمة **والستة أرقام**، وتدخل بيهم في نفس الثانية. الـ passkey بيقفلها، لأن مفيش حاجة تتكتب:

- جهازك بيعمل مفتاحين: **سري** عندك، و **عام** عند GitHub.
- وقت الدخول GitHub بيبعت كلام عشوائي، وجهازك بيوقّعه بعد بصمتك أو PIN.
- المفتاح مربوط **بعنوان الموقع**. على عنوان تاني جهازك أصلًا معندوش مفتاح.

الفكرة في ٣٠ سطر (كود كامل في التمرين التالت):

~~~text node passkey-demo.mjs
github.com           ✓ sara دخلت
githuh.com (تقليد)   ✗ الجهاز مالوش مفتاح للموقع ده
إعادة إرسال رد قديم  ✗ رد قديم متسجّل
~~~

بص على السطر التاني: العنوان [[githuh.com]] ينفع يضحك على عينك، ومينفعش يضحك على المتصفح.

الـ passkey على GitHub بتعدّي كلمة السر والـ 2FA **مع بعض** في خطوة. وفيه نوعين: متزامن (في حساب Google أو Apple أو مدير كلمات السر، وبيظهر على كل أجهزتك)، ومربوط بجهاز واحد (زي مفتاح USB). لو مربوط بجهاز، ضيف واحد تاني احتياطي.

**الترتيب اللي يتعمل:** TOTP ← نزّل الـ recovery codes ← passkey على اللابتوب والموبايل. ومتشيلش الـ TOTP بعد الـ passkey.

---

## ٦. برامجك تدخل إزاي: SSH ولا HTTPS

[[git push]] مبيقبلش كلمة سر الحساب من سنين. عندك طريقين:

| | SSH | HTTPS |
|---|---|---|
| العنوان | [[git@github.com:acme/shop.git]] | [[https://github.com/acme/shop.git]] |
| بتدخل بـ | مفتاح على جهازك | token، أو برنامج بيدخّلك من المتصفح |
| كويس لـ | جهازك اليومي، والسيرفرات | شبكة شركة قافلة SSH، وأول مرة على ويندوز |
| يقدر على | git بس | git، ونفس الـ token للـ API |
| التجديد | مفيش تاريخ انتهاء | على حسب الـ token |

على ويندوز **Git Credential Manager** متسطّب مع git: أول push بـ HTTPS بيفتح المتصفح، تدخل عادي، ومبيسألش تاني. ونفس الفكرة [[gh auth login]]. يعني في الاستخدام اليومي **مش محتاج تعمل token بإيدك خالص**. مفتاح SSH في درس «ssh key لـ GitHub».

---

## ٧. tokens: لما برنامج يحتاج يدخل لوحده

سكربت بيجيب الـ issues، أو أداة خارجية. دي محتاجة **personal access token (PAT)**، وفيه نوعين:

| | Fine-grained | Classic |
|---|---|---|
| بيشوف | ريبوهات إنت بتختارها، لصاحب واحد | **كل** ريبو إنت توصله |
| الصلاحيات | لكل حاجة لوحدها: Issues قراءة، Contents كتابة | scopes واسعة زي [[repo]] |
| الشركة | ممكن تطلب موافقة قبل ما يشتغل | ممكن تمنعه خالص |
| تستخدمه | **دايمًا، لو ينفع** | لما الأول ميقدرش |

الـ fine-grained لسه ميقدرش على شوية حاجات: ريبو عام إنت مش عضو فيه، أو ريبو إنت فيه مجرد collaborator، أو Packages. ساعتها بس classic.

البداية بتعرّفك على النوع، وده مفيد لما تلاقي واحد في لوج:

| بيبدأ بـ | نوعه |
|---|---|
| [[github_pat_]] | fine-grained personal access token |
| [[ghp_]] | classic personal access token |
| [[gho_]] | token من تطبيق دخلت بيه بحسابك (OAuth) |
| [[ghu_]] و [[ghs_]] و [[ghr_]] | tokens بتاعة GitHub Apps |

> لو كاتب كود بيفحص الشكل: متفترضش إن الطول ٤٠ حرف. [[ghs_]] من 2026 بقى ييجي بشكل أطول بكتير وفيه نقط.

**القواعد:**

- حط تاريخ انتهاء. token من غير تاريخ ومتسابش ملف قديم هو أخطر حاجة في الموضوع.
- في GitHub Actions متعملش PAT: فيه [[GITHUB_TOKEN]] جاهز بيتولّد لكل تشغيل وبيموت بعده.
- متكتبوش في الأمر نفسه ولا في كود. من متغيّر بيئة أو secret.
- متستخدموش سنة؟ GitHub بيلغيه. واترفع في ريبو **عام** أو gist عام؟ بيتلغي تلقائي.

token غلط أو ملغي رده واحد:

~~~text curl -H "Authorization: Bearer ghp_..." https://api.github.com/user   (401)
{
  "message": "Bad credentials",
  "documentation_url": "https://docs.github.com/rest",
  "status": "401"
}
~~~

ولو الـ token سليم بس **ملوش صلاحية** على ريبو خاص، الرد [[404 Not Found]] مش «ممنوع». GitHub مبيقولكش إن الريبو موجود من الأساس. فلو متأكد من الاسم وبتاخد 404، راجع صلاحيات الـ token.

## الخلاصة

- organization للشركة، وكل واحد بحسابه الشخصي. محدش يشارك كلمة سر.
- TOTP + recovery codes محفوظة بره الموبايل + passkey.
- الـ passkey بيحميك من الصفحات المزيّفة. الـ TOTP لأ.
- يومك: SSH أو Credential Manager. سكربت: fine-grained token بتاريخ انتهاء وأقل صلاحية.`,
          deep: {
            why: R`أغلب اختراقات المشاريع مش ثغرة في git، حساب مطوّر اتاخد. ومن حساب واحد عنده صلاحية نشر، الضرر بيوصل لكل اللي منزّلين المكتبة. عشان كده GitHub خلّاها إجباري على اللي بيكتبوا كود بالذات، مش على اللي بيقروا.`,
            how: R`الفرق بين التلاتة في سؤال واحد: **السيرفر عنده إيه؟** في كلمة السر عنده بصمتها، وإنت بتبعتها له كل مرة، فأي حد في النص ياخدها. في الـ TOTP عنده نفس السر بتاعك، وإنت بتبعت رقم عمره دقيقة. في الـ passkey عنده مفتاح عام مالوش أي فايدة للي يسرقه، وإنت بتبعت توقيع على كلام عشوائي مكتوب فيه عنوان الموقع. كل خطوة بتقلّل اللي ممكن يتسرق.`,
            when: R`راجع الصفحة دي لما تغيّر موبايلك (قبل ما تمسح القديم)، ولما حد يسيب الفريق، ولما أداة تطلب token. وSettings ← Sessions بتوريك الأجهزة اللي داخلة دلوقتي، و Settings ← Applications التطبيقات اللي سمحت لها في يوم ونسيتها.`,
            mistakes: R`الـ recovery codes في screenshot على نفس الموبايل. و passkey واحد مربوط بجهاز واحد من غير بديل. و classic token بكل الصلاحيات «عشان يشتغل». وتفتكر إن مسح الـ token من آخر commit كفاية: هو لسه في التاريخ، ولازم تلغيه من GitHub الأول.`,
          },
          ref: [
            { t: "GitHub: Types of accounts", url: "https://docs.github.com/en/get-started/learning-about-github/types-of-github-accounts" },
            { t: "GitHub's plans", url: "https://docs.github.com/en/get-started/learning-about-github/githubs-plans" },
            { t: "GitHub: About two-factor authentication", url: "https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/about-two-factor-authentication" },
            { t: "GitHub: About passkeys", url: "https://docs.github.com/en/authentication/authenticating-with-a-passkey/about-passkeys" },
            { t: "GitHub: Managing your personal access tokens", url: "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens" },
            { t: "Pro Git: Account Setup and Configuration", url: "https://git-scm.com/book/en/v2/GitHub-Account-Setup-and-Configuration" },
          ],
          pre: ["git/ssh key لـ GitHub", { to: "git/فحص أسرار قبل الـ commit", why: R`لو token دخل commit` }],
          practice: [
            { lvl: 'سريع', t: R`اختار طريقة الدخول لكل حالة، وبأقل صلاحية: (١) لابتوبك اليومي. (٢) سكربت على جهازك بيقرا issues ريبو واحد. (٣) workflow في GitHub Actions بيرفع تاج على نفس الريبو. (٤) سيرفر بيعمل pull لريبو واحد خاص.`, done: R`أربع إجابات، ومفيش فيهم classic token.`, sol: R`1. SSH، أو HTTPS مع Git Credential Manager.
2. fine-grained token: الريبو ده بس، و Issues ← Read-only، وبتاريخ انتهاء.
3. [[GITHUB_TOKEN]] الجاهز، ومعاه في الـ workflow [[permissions: contents: write]].
4. **Deploy key**: مفتاح SSH متسجّل على الريبو نفسه مش على حسابك، وقراءة بس.

الغلط الشائع في الرابعة: مفتاح SSH بتاع حسابك على السيرفر. لو السيرفر اتخرق، اللي دخل بقى معاه كل ريبوهاتك مش واحد بس.` },
            { lvl: 'تطبيق', t: R`اكتب اختبار لـ [[totp.mjs]] بأرقام RFC 6238: السر [[12345678901234567890]] (نص عادي مش base32)، وعند الثانية 59 الرقم بـ ٨ خانات هو [[94287082]]. وزوّد اختبار إن الرقم ثابت طول الـ ٣٠ ثانية وبيتغيّر بعدها.`, done: R`تلات اختبارات خضرا، واحد منهم بأرقام من المعيار مش من كودك.`, sol: R`~~~js totp.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { totp, fromBase32 } from './totp.mjs'

const key = Buffer.from('12345678901234567890')      // مفتاح الاختبار اللي في RFC 6238
test('أرقام الـ RFC', () => {
  assert.equal(totp(key, 59, 8), '94287082')
  assert.equal(totp(key, 1111111109, 8), '07081804')
  assert.equal(totp(key, 2000000000, 8), '69279037')
})
test('base32', () => assert.equal(String(fromBase32('GEZD GNBV GY3T QOJQ GEZD GNBV GY3T QOJQ')), String(key)))
test('نفس الرقم طول الشباك، وبيتغيّر بعده', () => {
  assert.equal(totp(key, 60), totp(key, 89))
  assert.notEqual(totp(key, 89), totp(key, 90))
})
~~~

~~~text node --test totp.test.mjs
✔ أرقام الـ RFC (2.1802ms)
✔ base32 (0.6438ms)
✔ نفس الرقم طول الشباك، وبيتغيّر بعده (0.3603ms)
ℹ tests 3
ℹ suites 0
ℹ pass 3
ℹ fail 0
~~~

أهم سطر الأول. لو كتبت الاختبار بمقارنة كودك بكودك هينجح حتى لو الخوارزمية غلط. الأرقام الجاهزة في المعيار (test vectors) هي اللي بتثبت إنك زي باقي العالم، وهتلاقيها في أي معيار تشفير.` },
            { lvl: 'تطبيق', t: R`اكتب [[passkey-demo.mjs]]: جهاز بيخزّن مفتاح لكل موقع، وسيرفر عنده المفتاح العام بس. وريني تلات محاولات: الموقع الصح، وموقع اسمه قريب، ورد قديم اتبعت تاني.`, done: R`واحدة بتعدّي، واتنين بيترفضوا لسببين مختلفين.`, sol: R`~~~js passkey-demo.mjs
// passkey-demo.mjs: فكرة الـ passkey من غير مكتبات (الحقيقي WebAuthn جوه المتصفح)
import { generateKeyPairSync, sign, verify, randomBytes } from 'node:crypto'

const vault = new Map()                       // جهازك: موقع ← مفتاح سري، مبيخرجش من هنا
const github = { publicKeys: new Map() }      // السيرفر: المفتاح العام بس

// التسجيل مرة واحدة
const { publicKey, privateKey } = generateKeyPairSync('ed25519')
vault.set('github.com', privateKey)
github.publicKeys.set('sara', publicKey)

// الدخول: المتصفح هو اللي بيكتب الـ origin، مش المستخدم
function login(site, challenge) {
  const key = vault.get(site)
  if (!key) return null
  const data = Buffer.from(JSON.stringify({ origin: site, challenge }))
  return { data, signature: sign(null, data, key) }
}
function check(answer, challenge) {
  if (!answer) return '✗ الجهاز مالوش مفتاح للموقع ده'
  const said = JSON.parse(answer.data)
  if (said.origin !== 'github.com') return '✗ الرد لموقع تاني'
  if (said.challenge !== challenge) return '✗ رد قديم متسجّل'
  return verify(null, answer.data, github.publicKeys.get('sara'), answer.signature) ? '✓ sara دخلت' : '✗ توقيع غلط'
}

const one = randomBytes(16).toString('hex'), two = randomBytes(16).toString('hex')
const good = login('github.com', one)
console.log('github.com          ', check(good, one))
console.log('githuh.com (تقليد)  ', check(login('githuh.com', one), one))
console.log('إعادة إرسال رد قديم ', check(good, two))
~~~

~~~text node passkey-demo.mjs
github.com           ✓ sara دخلت
githuh.com (تقليد)   ✗ الجهاز مالوش مفتاح للموقع ده
إعادة إرسال رد قديم  ✗ رد قديم متسجّل
~~~

- **[[vault.get(site)]]:** المفتاح بييجي بعنوان الموقع. الصفحة المزيّفة مبتوصلش أصلًا لمرحلة التوقيع.
- **[[challenge]]:** كلام عشوائي جديد كل مرة. من غيره، اللي سجّل رد قديم يبعته تاني ويدخل.
- الحقيقي اسمه WebAuthn، والمتصفح هو اللي بيكتب الـ [[origin]]، لا إنت ولا الصفحة. وفي مشروعك استخدم مكتبة، الكود ده للفهم بس.` },
            { lvl: 'تطبيق', t: R`زميلك رفع token من شهرين في [[.env]]، وبعدها عمل commit مسح الملف وقال «خلاص اتحلت». اكتب [[find-tokens.sh]] يثبت إنه لسه موجود، من غير ما يطبع الـ token نفسه. وبعدين رتّب خطوات الحل.`, done: R`السكربت طبع الـ commit واسم الملف، وأول خطوة في حلّك مش تنضيف التاريخ.`, sol: R`~~~sh find-tokens.sh
#!/bin/sh
# find-tokens.sh: يدوّر على GitHub tokens في التاريخ كله، ويطبع الملف والـ commit من غير ما يطبع الـ token
pat='gh[pousr]_[A-Za-z0-9_.-]{20,}|github_pat_[A-Za-z0-9_]{20,}'
hits=$(for c in $(git rev-list --all); do git grep -I -l -E "$pat" "$c" --; done | sort -u)
[ -z "$hits" ] && { echo "✓ مفيش tokens"; exit 0; }
printf '%s\n' "$hits" | while IFS=: read -r c file; do
  printf '✗ %s  %s  (%s)\n' "$(git rev-parse --short "$c")" "$file" \
    "$(git show "$c:$file" | grep -oE '(gh[pousr]|github_pat)_' | sort -u | tr '\n' ' ')"
done
exit 1
~~~

~~~text sh find-tokens.sh   (رقم الخروج 1)
✗ b352e90  .env  (ghp_ )
~~~

الترتيب:

1. **إلغي الـ token من GitHub حالًا** (Settings ← Developer settings). ده لوحده بيقفل الخطر.
2. راجع اللي اتعمل بيه: Settings ← Security log.
3. اعمل واحد جديد أضيق، وحطه في secret مش في ملف.
4. بعد كل ده، لو لازم، نضّف التاريخ.

الناس بتبدأ بالرابعة لأنها شكلها «الحل»، وتقعد فيها ساعتين والـ token شغال. وبعد ما اتنشر، افترض إنه اتاخد: حد ممكن يكون عمل clone.

السكربت بيطبع البداية بس ([[ghp_]])، عشان ناتج الفحص نفسه ميبقاش تسريب جديد في اللوج.` },
            { lvl: 'تحدي', t: R`«خطة الموبايل الضايع»: اكتب صفحة واحدة لنفسك. لو الموبايل ضاع الساعة دي: هتدخل GitHub بإيه؟ وتلغي إيه؟ وبأي ترتيب؟ وبعدين **جرّبها فعلًا**: اخرج من حسابك في متصفح تاني وادخل من غير الموبايل.`, done: R`دخلت حسابك من غير ما تلمس الموبايل، والخطوات مكتوبة في مكان مش على الموبايل.`, sol: R`نموذج:

**أدخل بـ:** passkey على اللابتوب. لو اللابتوب مش معايا: كلمة السر من مدير كلمات السر، وواحد من الـ recovery codes اللي فيه.

**بعد الدخول، بالترتيب:**
1. Settings ← Sessions: اقفل جلسة الموبايل و GitHub Mobile.
2. Settings ← Password and authentication: امسح passkey الموبايل.
3. اعمل TOTP جديد على الموبايل الجديد. الـ QR القديم مات لوحده.
4. نزّل recovery codes جديدة، لأني استخدمت واحد.

**الغلطات اللي التجربة بتكشفها:** مدير كلمات السر نفسه محتاج الموبايل عشان يفتح (حلقة مقفولة)، أو الـ recovery codes من مرة قديمة اتغيّرت بعدها. الاتنين مبيبانوش غير لما تجرّب، وأحسن تعرفهم النهارده.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > totp.mjs <<'JS'
import { createHmac, generateKeyPairSync, sign, verify } from 'node:crypto'
const key = Buffer.from('12345678901234567890')
const c = Buffer.alloc(8); c.writeBigUInt64BE(BigInt(Math.floor(59 / 30)))
const mac = createHmac('sha1', key).update(c).digest(), s = mac[19] & 15
console.log(String((mac.readUInt32BE(s) & 0x7fffffff) % 1e8).padStart(8, '0'))
const { publicKey, privateKey } = generateKeyPairSync('ed25519')
const sig = sign(null, Buffer.from('github.com|abc'), privateKey)
console.log('same', verify(null, Buffer.from('github.com|abc'), publicKey, sig))
console.log('other', verify(null, Buffer.from('githuh.com|abc'), publicKey, sig))
JS
node totp.mjs
git init -q -b main r && cd r && git config user.name ali && git config user.email ali@example.com
printf 'TOKEN=ghp_%s\n' "$(printf 'x%.0s' 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22)" > .env
git add .; git commit -qm add; git rm -q .env; git commit -qm remove
for c in $(git rev-list --all); do git grep -I -l -E 'gh[pousr]_[A-Za-z0-9_.-]{20,}' "$c" --; done | cut -d: -f2`, expect: [R`94287082`, R`same true`, R`other false`, R`.env`] },
          ],
        },

        {
          cmd: "README و CONTRIBUTING و .github",
          title: "ريبو أي حد يفهمه من غير ما يسألك: README، والرخصة، والقوالب",
          learn: R`تعمل الملفات اللي GitHub بيدوّر عليها بالاسم ويعرضها لوحده، وتحطها في المكان الصح، وتكتب issue form بيجيب لك البلاغ كامل من أول مرة، وتفحص كل ده بسكربت قبل ما ترفعه.`,
          out: R`[[repo-health.sh]] طلع «تمام» على الريبو، وعلى ريبو فاضي طلع ٨ حاجات ناقصة منهم رابط مكسور في الـ README.`,
          desc: R`GitHub بيدوّر في الريبو على ملفات بأسامي معينة، ولما يلاقيها بيعمل بيها حاجة: الـ README بيتعرض في الصفحة الرئيسية، و CONTRIBUTING بيظهر رابطه لأي حد بيفتح PR، و CODEOWNERS بيطلب المراجعة لوحده.

هنبني الطقم كله لتطبيق اسمه [[notes-app]]، وكل ملف هنعرف: بيظهر فين، وبيتكتب فيه إيه، وبيتنسي منه إيه.

الملفات اتكتبت واتفحصت بجد، وشكلها على الموقع وخطوات الإعدادات من التوثيق الرسمي.`,
          example: R`git ls-files .github
bash repo-health.sh
python check-forms.py .github/ISSUE_TEMPLATE
git diff --name-only main...HEAD | node who-reviews.mjs .github/CODEOWNERS
git archive HEAD | tar -x -C ../new-app`,
          lines: [
            R`إيه اللي متسجّل جوه فولدر [[.github]]؟ ده الفولدر اللي GitHub بيقرا منه الإعدادات.`,
            R`فحص: الملفات موجودة في مكانها، وفيها اللي المفروض يبقى فيها، والروابط مش مكسورة (السكربت مشروع صغير في الوحدة).`,
            R`افحص قوالب الـ issues قبل ما ترفعها. الغلطة فيها مبتبانش غير على الموقع.`,
            R`الـ PR ده مين هيتطلب منه مراجعة؟ (مشروع متوسط في الوحدة)`,
            R`انسخ ملفات مشروع من غير تاريخه لمشروع جديد. نفس فكرة الـ template repository.`,
          ],
          try: R`افتح أي ريبو عندك على GitHub، وروح Insights ← Community Standards. كام علامة خضرا؟ واعمل أول ملف ناقص.`,
          sol: R`غالبًا الـ README بس أخضر. أول حاجة تكمّلها **LICENSE**: من غيرها الكود قانونيًا ملكك لوحدك، ومحدش يقدر يستخدمه حتى لو الريبو عام.

الصفحة دي للريبوهات العامة. والأسرع منها من الترمنال: [[bash repo-health.sh]] من مشاريع الوحدة، وبيشتغل على الخاص كمان.`,
          teach: R`## الخريطة: الملف، ومكانه، وبيعمل إيه

| الملف | المكان | GitHub بيعمل بيه إيه |
|---|---|---|
| [[README.md]] | [[.github]] أو الأول أو [[docs]] | يعرضه في صفحة الريبو |
| [[LICENSE]] | أول الريبو | يتعرّف على نوع الرخصة ويكتبه جنب الريبو |
| [[CONTRIBUTING.md]] | أي واحد من التلاتة | رابط لأي حد بيفتح issue أو PR |
| [[SECURITY.md]] | أي واحد من التلاتة | يعرضه في تاب Security and quality |
| [[CODEOWNERS]] | [[.github]] أو الأول أو [[docs]] | يطلب مراجعة من أصحاب الملفات |
| [[.github/ISSUE_TEMPLATE/]] | هنا بس | الفورم اللي بتظهر لما حد يعمل issue |
| [[.github/pull_request_template.md]] | أو الأول أو [[docs]] | نص جاهز في وصف أي PR |
| [[.github/FUNDING.yml]] | هنا بس | زرار Sponsor |
| [[.github/workflows/]] | هنا بس | ملفات GitHub Actions |

لو نفس الملف في مكانين، الترتيب [[.github]]، وبعدين أول الريبو، وبعدين [[docs]]، وبياخد أول واحد. وده سبب مشكلة محيّرة: بتعدّل الـ README ومفيش حاجة بتتغيّر على الموقع، لأن فيه واحد تاني جوه [[.github]].

---

## ١. README: أول ٣٠ ثانية

اللي فاتح الريبو عايز يعرف: ده إيه؟ وينفعني؟ وأشغّله إزاي؟

~~~markdown README.md
# notes-app

تطبيق ملاحظات صغير: بتكتب، ويتحفظ في المتصفح، ويشتغل من غير نت.

![قايمة ملاحظات فيها تلات ملاحظات، وزرار إضافة فوق](docs/screen.png)

## جرّبه

محتاج Node 22 أو أحدث.

$__bt$__bt$__btbash
git clone https://github.com/acme-co/notes-app.git
cd notes-app
npm ci
npm start        # http://localhost:3000
$__bt$__bt$__bt

## الإعدادات

| المتغيّر | القيمة العادية | بيعمل إيه |
| --- | --- | --- |
| $__btPORT$__bt | $__bt3000$__bt | البورت اللي السيرفر بيسمع عليه |
| $__btMAX_NOTES$__bt | $__bt500$__bt | أقصى عدد ملاحظات للمستخدم الواحد |

## عايز تساعد؟

اقرا [دليل المساهمة](CONTRIBUTING.md). لقيت ثغرة؟ [سياسة الأمان](SECURITY.md)، مش issue.

## الرخصة

[MIT](LICENSE)
~~~

ليه بالترتيب ده:

- **سطر واحد بيقول بيعمل إيه**، مش «مشروع تخرّج» ولا اسم التكنولوجيا.
- **صورة** لو له شكل. والنص اللي بين القوسين المربعين وصف لمن مش شايفها، فاكتب اللي فيها مش «screenshot».
- **أوامر تتنسخ وتشتغل**. جرّبها في فولدر جديد على الأقل مرة: الـ README بيكدب أول ما المشروع يتغيّر.
- **الإعدادات في جدول**، وده أكتر حاجة الناس بترجع لها.
- **روابط نسبية**: [[CONTRIBUTING.md]] مش العنوان الكامل. بتشتغل على أي branch، وجوه أي fork، وفي المحرر.

حاجتين بيعملهم GitHub لوحده: فهرس بالعناوين (زرار Outline فوق الملف)، ورابط لكل عنوان. وأي حاجة بعد 500 KiB في الملف مبتتعرضش.

> **README لبروفايلك:** ريبو عام اسمه **نفس اسم حسابك** بالظبط وفيه README، بيظهر فوق صفحتك الشخصية.

---

## ٢. LICENSE: من غيرها محدش يقدر يستخدم الكود

الكود من غير رخصة مش «مفتوح». القانون العادي بيقول كل الحقوق ليك: ينفع الناس **تتفرج وتعمل fork** على GitHub، ومينفعش يستخدموه في شغلهم.

| الرخصة | بتسمح بـ | الشرط |
|---|---|---|
| MIT | أي حاجة، حتى منتج مقفول بفلوس | يسيبوا اسمك ونص الرخصة |
| Apache-2.0 | زي MIT، ومعاها حماية براءات اختراع | يسيبوا الإشعارات، ويقولوا غيّروا إيه |
| GPL-3.0 | أي استخدام وتعديل | اللي يوزّع نسخة معدّلة يفتح كودها |
| من غير رخصة | الفرجة بس | مفيش إذن |

مش عارف؟ MIT لمكتبة عايزها تنتشر. وده مش استشارة قانونية: لو كود شركة، اسأل. الموقع الرسمي للاختيار [[choosealicense.com]]. وحط النص **كامل وزي ما هو** في ملف [[LICENSE]]، عشان GitHub يتعرّف عليه.

---

## ٣. CONTRIBUTING و SECURITY

[[CONTRIBUTING.md]] بيوفّر الرد على نفس السؤال كل أسبوع:

~~~markdown CONTRIBUTING.md
# إزاي تساهم

## قبل ما تكتب كود

- غلطة إملائية أو سطر واحد: ابعت PR علطول.
- ميزة جديدة: افتح issue الأول. مش عايزين تتعب في حاجة مش هتدخل.

## تشغّل المشروع

$__bt$__bt$__btbash
npm ci
npm test         # لازم كله أخضر قبل ما تبدأ
npm start
$__bt$__bt$__bt

## الـ PR

1. branch من $__btmain$__bt باسم زي $__btfix/empty-title$__bt.
2. اختبار لكل باج بتصلّحه: يفشل من غير تعديلك، وينجح بيه.
3. رسالة الـ commit بشكل $__btfix: ...$__bt أو $__btfeat: ...$__bt.
4. اكتب $__btCloses #رقم$__bt في وصف الـ PR.

المراجعة في خلال ٣ أيام شغل. لو عدّوا، اكتب تعليق فكّرنا.
~~~

أهم سطر فيه «ميزة جديدة: افتح issue الأول». من غيره حد هيشتغل أسبوع في PR وترفضه، ويزعل ويكون عنده حق.

و [[SECURITY.md]] لسبب واحد: لو حد لقى ثغرة، متعملش issue يقراها كل الناس قبل ما تتصلّح:

~~~markdown SECURITY.md
# سياسة الأمان

## النسخ المدعومة

| النسخة | بتاخد تصليحات أمان |
| --- | --- |
| 2.x | نعم |
| 1.x | لحد 2027-06-30 |
| أقدم | لا |

## تبلّغ عن ثغرة

متفتحش issue: أي حد هيقراه قبل ما نصلّح.

استخدم **Report a vulnerability** في صفحة Security and quality بتاعة الريبو، أو ابعت على security@notes-app.example.

اكتب: النسخة، والخطوات، والضرر الممكن. هنرد في خلال يومين شغل، ونقولك ميعاد التصليح في خلال أسبوع.
~~~

**Report a vulnerability** زرار بيفتح محادثة خاصة معاك. لازم تشغّله من إعدادات الأمان: **Private vulnerability reporting**. لو كتبته هنا وهو مقفول، اللي لقى الثغرة هيلاقي زرار مش موجود.

---

## ٤. issue form: البلاغ يوصلك كامل

«التطبيق مش شغال» مش بلاغ. الفورم بتخلّي الخطوات والنسخة خانات إجباري. كل فورم ملف YAML:

~~~yaml .github/ISSUE_TEMPLATE/bug.yml
name: باج
description: حاجة بتتصرف غلط
title: "[باج]: "
labels: ["bug", "triage"]
body:
  - type: markdown
    attributes:
      value: شكرًا إنك بتبلّغ. دور الأول لو حد بلّغ قبلك.
  - type: textarea
    id: steps
    attributes:
      label: الخطوات
      description: من أول ما تفتح التطبيق لحد الغلطة
      placeholder: |
        1. افتح ...
        2. دوس على ...
    validations:
      required: true
  - type: input
    id: version
    attributes:
      label: النسخة
      placeholder: v2.1.0
    validations:
      required: true
  - type: dropdown
    id: browser
    attributes:
      label: المتصفح
      multiple: true
      options: [Chrome, Firefox, Safari, Edge]
  - type: textarea
    id: logs
    attributes:
      label: الناتج أو اللوج
      render: shell
  - type: checkboxes
    id: sure
    attributes:
      label: قبل ما تبعت
      options:
        - label: دورت في الـ issues ومفيش زيها
          required: true
~~~

| نوع العنصر | بيطلع إيه |
|---|---|
| [[markdown]] | كلام للقارئ بس، مبيتحطش في الـ issue |
| [[input]] | سطر واحد |
| [[textarea]] | خانة كبيرة. ومع [[render: shell]] بيتحط في كود لوحده |
| [[dropdown]] | اختيار من قايمة، أو أكتر بـ [[multiple]] |
| [[checkboxes]] | علامات صح، وكل واحدة ممكن تبقى إجباري |
| [[upload]] | رفع ملف |

[[required: true]] بيتنفّذ في الريبوهات **العامة** بس. والـ labels لازم تكون موجودة في الريبو، لو مش موجودة بتتنسي في سكوت.

وملف جنبها بيتحكم في شاشة الاختيار، ويبعت الأسئلة لمكانها:

~~~yaml .github/ISSUE_TEMPLATE/config.yml
blank_issues_enabled: false
contact_links:
  - name: عندي سؤال
    url: https://github.com/acme-co/notes-app/discussions
    about: الأسئلة مكانها Discussions، مش issue
  - name: لقيت ثغرة أمان
    url: https://github.com/acme-co/notes-app/security/policy
    about: متكتبهاش هنا، كل الناس بتقرا
~~~

### افحصها قبل ما ترفع

المشكلة إن الفورم لو فيها غلطة مبتظهرش على الموقع، ومفيش رسالة في الترمنال. كتبت فورمتين بغلطات شائعة وفحصتهم (السكربت في التمرين التالت):

~~~text python3 check-forms.py bad   (رقم الخروج 1)
✗ bad/bad.yml
    ناقص description
    عنصر 2: id متكرر: steps
    عنصر 2: اختيار اتقرا true/false. حطه بين علامتين تنصيص
    عنصر 3: نوع مش معروف: text
✗ bad/feature.yml
    YAML بايظ في سطر 2: mapping values are not allowed here
~~~

غلطتين من YAML نفسه وبتتكرر: [[Yes]] و [[No]] في قايمة الاختيارات بتتقرا true و false مش كلام، فحطها بين علامتين تنصيص. و [[description]] جواها نقطتين فوق بعض ([[:]]) بتكسر السطر، ونفس الحل.

> **Issue forms** مكتوب عليها في التوثيق public preview، يعني الشكل ممكن يتغيّر. والبديل الأقدم ملف [[.md]] عادي في نفس الفولدر: نص بيتحط في الخانة، من غير أي إجبار.

---

## ٥. قالب الـ PR

~~~markdown .github/pull_request_template.md
## إيه اللي اتغيّر وليه

Closes #

## إزاي تتأكد

1.

## قبل المراجعة

- [ ] فيه اختبار بيفشل من غير التعديل ده
- [ ] $__btnpm test$__bt أخضر عندي
- [ ] لو الشكل اتغيّر: صورة قبل وبعد
~~~

خلّيه قصير. قالب فيه ٢٠ خانة الناس بتمسحه كله. وللـ PRs مفيش forms، نص بس. لو محتاج كذا قالب: فولدر [[.github/PULL_REQUEST_TEMPLATE/]]، وبتختار بـ [[?template=release.md]] في آخر عنوان الـ PR.

---

## ٦. CODEOWNERS: الترتيب هو كل حاجة

القواعد الأساسية في درس «branch protection و CODEOWNERS». هنا الحالة اللي بتلخبط:

~~~text .github/CODEOWNERS
# آخر سطر ينطبق هو اللي بيكسب
*                   @acme-co/core
*.md                @acme-co/docs
/src/api/           @acme-co/backend @mona-dev
/src/api/health.js
/.github/           @acme-co/core
~~~

PR غيّر أربع ملفات، وصاحبته mona:

~~~text git diff --name-only main...HEAD | node who-reviews.mjs .github/CODEOWNERS @mona-dev
@acme-co/docs
   README.md
@acme-co/backend
   src/api/notes.js
@acme-co/core
   src/ui/list.js
من غير صاحب (أي حد بصلاحية write):
   src/api/health.js
~~~

- كل ملف بياخد **آخر سطر ينطبق عليه بس**. [[README.md]] راح لـ docs مش لـ core، مع إن [[*]] بتنطبق عليه.
- [[/src/api/health.js]] من غير صاحب بعده: ده بيشيل الملكية عمدًا.
- اسمين في نفس السطر = أي واحد فيهم يكفي. سطرين لنفس المسار = التاني بس.

---

## ٧. ملفات الريبو من الموقع نفسه

مش لازم clone عشان تصلّح حرف. من صفحة الريبو:

- **Add file ← Create new file:** اكتب [[docs/guide.md]] في خانة الاسم والفولدر بيتعمل لوحده.
- **القلم فوق أي ملف:** تعديل، وبعدها بيسألك: commit على نفس الـ branch ولا branch جديد و PR. اختار التانية على main.
- **Upload files:** لحد 25 MiB للملف.
- **زرار [[y]] وإنت فاتح ملف:** العنوان بيتحوّل لهاش الـ commit. ابعت ده في الـ issues: رابط على [[main]] السطر فيه بيتحرك بكرة.

| حجم الملف | اللي بيحصل |
|---|---|
| أكبر من 50 MiB | تحذير، والـ push بيعدّي |
| أكبر من 100 MiB | الـ push بيترفض |
| الريبو كله | المنصوح أقل من 1 GB |

الملف الكبير بيفضل في التاريخ للأبد حتى لو مسحته بعدها. البديل: Git LFS، أو ترفعه في صفحة الـ Release.

ولو معندكش صلاحية كتابة ودوست على القلم، GitHub بيعمل لك fork لوحده ويجهّز PR.

---

## ٨. ابدأ مشروع من قالب

عندك ريبو فيه الطقم ده وإعدادات الـ lint. من Settings علّم على **Template repository**، ويظهر فيه زرار **Use this template**. اللي يدوس عليه بياخد ريبو جديد **بنفس الملفات ومن غير تاريخ**.

وللشركة: ريبو عام اسمه [[.github]] فيه الملفات دي، بيتاخد منه **لأي ريبو معندوش** نسخته. ملف واحد تغيّره وكل الريبوهات اتحدّثت. الاستثناء LICENSE: لازم جوه كل ريبو، عشان تنزل مع الكود.

### عادات بتخلّي الريبو عايش

- الـ branch يتمسح بعد الدمج (Settings ← Automatically delete head branches).
- فريقك يشتغل بـ branches في نفس الريبو. الـ fork للي بره.
- شغّل Dependabot alerts و secret scanning و push protection.
- مشروع وقف؟ اعمله **Archive**: بيبقى للقراية بس، والناس تعرف.

## الخلاصة

- README يجاوب: ده إيه، وأشغّله إزاي. ومن غير LICENSE محدش يقدر يستخدمه.
- [[.github]] بيكسب على أول الريبو، وبعدهم [[docs]].
- فورم للـ issues بخانات إجباري، و [[config.yml]] يبعت الأسئلة لـ Discussions.
- CODEOWNERS: آخر سطر بيكسب، فالعام فوق.`,
          deep: {
            why: R`كل سؤال مكتوب إجابته في الريبو سؤال مش هيتسأل لك. والملفات دي بالذات GitHub بيوديها للشخص في اللحظة اللي محتاجها فيها: CONTRIBUTING وهو بيفتح PR، والفورم وهو بيبلّغ. نفس الكلام في صفحة wiki محدش بيفتحها مالوش أثر.`,
            how: R`GitHub بيقرا الملفات دي من الـ branch الأساسي، بالاسم والمكان بس. مفيش إعداد بتشغّله. عشان كده تعديل قالب على branch مبيظهرش أثره غير بعد الدمج، وغلطة في اسم الفولدر ([[ISSUE_TEMPLATES]] بدل [[ISSUE_TEMPLATE]]) معناها ولا حاجة تحصل ومن غير خطأ. و CODEOWNERS مختلف شوية: بيتقرا من الـ branch اللي الـ PR **داخل عليه**، عشان محدش يغيّر الأصحاب في نفس الـ PR.`,
            when: R`README و LICENSE من أول يوم في أي ريبو عام. CONTRIBUTING لما تالت شخص يسألك نفس السؤال. الفورم لما توصلك بلاغات ناقصة. CODEOWNERS لما الفريق يبقى أكتر من جزء. وريبو [[.github]] للشركة من تالت ريبو.`,
            mistakes: R`README فيه أوامر محدش جرّبها من سنة. وقالب PR طويل بيتمسح. و [[*]] في آخر CODEOWNERS فبتاكل كل اللي فوقها. و SECURITY بيقول «افتح issue». وملف [[.env.example]] فيه قيم حقيقية.`,
          },
          ref: [
            { t: "GitHub: About READMEs", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes" },
            { t: "GitHub: Licensing a repository", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository" },
            { t: "GitHub: Creating a default community health file", url: "https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/creating-a-default-community-health-file" },
            { t: "GitHub: Syntax for issue forms", url: "https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms" },
            { t: "GitHub: About code owners", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners" },
            { t: "GitHub: About large files on GitHub", url: "https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github" },
            { t: "Pro Git: Maintaining a Project (README و CONTRIBUTING)", url: "https://git-scm.com/book/en/v2/GitHub-Maintaining-a-Project" },
          ],
          pre: [{ to: "git/branch protection و CODEOWNERS", why: R`قواعد CODEOWNERS الأساسية، وإزاي بتتفرض` }, "git/أول ريبو على GitHub من فولدر"],
          practice: [
            { lvl: 'سريع', t: R`من غير ما تجرّب: (١) عدّلت [[README.md]] في أول الريبو والصفحة مبتتغيّرش. ليه؟ (٢) الفورم على الـ branch بتاعك ومش ظاهرة. (٣) الريبو عام ومن غير LICENSE، شركة عايزة تستخدمه. (٤) CODEOWNERS فيه سطرين لنفس المسار بأسامي مختلفة. (٥) ملف 120 MiB.`, done: R`خمس إجابات في خمس سطور.`, sol: R`1. فيه README تاني في [[.github/]]، وهو اللي بيكسب.
2. القوالب بتتقرا من الـ branch الأساسي. هتظهر بعد الدمج.
3. مينفعش. عام يعني مرئي، مش مسموح. محتاجين منك رخصة.
4. آخر سطر بس. الاتنين لازم في نفس السطر.
5. الـ push بيترفض. LFS، أو ملف في الـ Release.` },
            { lvl: 'تطبيق', t: R`الـ README ده وصلك: «# project / مشروع React رهيب / الخطوات: نزّل الكود وشغّله / شوف https://github.com/acme-co/app/blob/main/docs/setup.md». صلّحه لتطبيق ملاحظات، وقول إيه الغلط في كل سطر.`, done: R`[[repo-health.sh]] (مشروع الوحدة) مبيطلّعش أي علامة [[!]] على الملف.`, sol: R`| السطر | الغلط | بدله |
|---|---|---|
| [[# project]] | اسم مبيقولش حاجة | اسم التطبيق |
| مشروع React رهيب | التكنولوجيا ورأيك، مش بيعمل إيه | «بتكتب ملاحظات وتتحفظ من غير نت» |
| نزّل الكود وشغّله | مفيش أمر يتنسخ | بلوك فيه [[npm ci]] و [[npm start]] والعنوان اللي هيفتح |
| الرابط الكامل | بيفتح main دايمًا، وعند أي fork بيوديه عندك | [[docs/setup.md]] |

النسخة الكاملة في أول الدرس. جرّب أوامرك فعلًا:

~~~bash
git clone . ../fresh && cd ../fresh     # زي ما أي حد هياخده
npm ci && npm start
~~~

هتلاقي اللي ناقص علطول: ملف [[.env]] عندك ومش في الريبو، أو نسخة Node معينة.` },
            { lvl: 'تطبيق', t: R`اكتب [[check-forms.py]] يفحص كل فورم في فولدر: YAML سليم، و [[name]] و [[description]] و [[body]] موجودين، والأنواع من المعروفة، ومفيش [[id]] أو [[label]] متكرر، واختيارات [[Yes]] و [[No]] من غير تنصيص.`, done: R`بيعدّي [[bug.yml]] بتاعة الدرس، وبيمسك خمس غلطات في فورمتين بايظين.`, sol: R`~~~python check-forms.py
# check-forms.py: يفحص issue forms قبل ما ترفعها. محتاج: pip install pyyaml
import sys, glob, yaml

TYPES = {"markdown", "textarea", "input", "dropdown", "checkboxes", "upload"}

def check(path):
    try:
        with open(path, encoding="utf-8") as f: form = yaml.safe_load(f)
    except yaml.YAMLError as e:
        mark = getattr(e, "problem_mark", None)
        yield f"YAML بايظ{f' في سطر {mark.line + 1}' if mark else ''}: {getattr(e, 'problem', e)}"; return
    for key in ("name", "description", "body"):
        if not form.get(key): yield f"ناقص {key}"
    ids, labels, fields = set(), set(), 0
    for i, item in enumerate(form.get("body") or [], 1):
        kind, attrs = item.get("type"), item.get("attributes") or {}
        if kind not in TYPES: yield f"عنصر {i}: نوع مش معروف: {kind}"; continue
        if kind == "markdown":
            if not attrs.get("value"): yield f"عنصر {i}: markdown من غير value"
            continue
        fields += 1
        label = attrs.get("label")
        if not label: yield f"عنصر {i}: ناقص label"
        if label in labels: yield f"عنصر {i}: label متكرر: {label}"
        if item.get("id") in ids: yield f"عنصر {i}: id متكرر: {item['id']}"
        labels.add(label); ids.add(item.get("id")) if item.get("id") else None
        if kind in ("dropdown", "checkboxes") and not attrs.get("options"): yield f"عنصر {i}: ناقص options"
        if kind == "dropdown" and any(isinstance(o, bool) for o in attrs.get("options") or []):
            yield f"عنصر {i}: اختيار اتقرا true/false. حطه بين علامتين تنصيص"
    if not fields: yield "مفيش ولا خانة بيكتب فيها المستخدم"

bad = 0
for path in sorted(p for p in glob.glob(sys.argv[1] + "/*.y*ml") if not p.endswith(("config.yml", "config.yaml"))):
    problems = list(check(path)); bad += len(problems)
    print(f"{'✗' if problems else '✓'} {path}")
    for p in problems: print("   ", p)
sys.exit(1 if bad else 0)
~~~

~~~text python3 check-forms.py .github/ISSUE_TEMPLATE
✓ .github/ISSUE_TEMPLATE/bug.yml
~~~

الفورمتين البايظين:

~~~yaml bad/bad.yml
name: باج
body:
  - type: textarea
    id: steps
    attributes:
      label: الخطوات
  - type: dropdown
    id: steps
    attributes:
      label: بيحصل كل مرة؟
      options: [Yes, No]
  - type: text
    attributes:
      label: النسخة
~~~

~~~yaml bad/feature.yml
name: ميزة
description: اقتراح: حاجة جديدة
body: []
~~~

~~~text python3 check-forms.py bad   (رقم الخروج 1)
✗ bad/bad.yml
    ناقص description
    عنصر 2: id متكرر: steps
    عنصر 2: اختيار اتقرا true/false. حطه بين علامتين تنصيص
    عنصر 3: نوع مش معروف: text
✗ bad/feature.yml
    YAML بايظ في سطر 2: mapping values are not allowed here
~~~

- **[[safe_load]]** مش [[load]]: التانية ممكن تشغّل كود من الملف.
- **[[isinstance(o, bool)]]:** قارئ YAML بيحوّل Yes لـ True قبل ما توصلك، فالفحص الوحيد هو النوع.
- [[check]] بترجّع المشاكل كلها ([[yield]]) مش أول واحدة، عشان تصلّحهم في مرة.
- على Ubuntu: [[apt install python3-yaml]]. شغّله في الـ CI على أي PR بيلمس الفولدر.` },
            { lvl: 'تطبيق', t: R`توقّع المراجعين: CODEOWNERS بتاع الدرس، و PR غيّر [[docs/api.md]] و [[src/api/auth.js]] و [[.github/workflows/ci.yml]] و [[.github/CODEOWNERS]]. مين هيتطلب منه؟ وبعدين: حد ضاف في **آخر** الملف سطر [[* @acme-co/leads]]. إيه اللي اتغيّر؟`, done: R`كتبت الإجابة قبل ما تشغّل، وطلعت زيها.`, sol: R`الأول:

| الملف | آخر سطر ينطبق | المراجع |
|---|---|---|
| [[docs/api.md]] | [[*.md]] | [[@acme-co/docs]] |
| [[src/api/auth.js]] | [[/src/api/]] | [[@acme-co/backend]] أو [[@mona-dev]] |
| ملفين [[.github]] | [[/.github/]] | [[@acme-co/core]] |

بعد السطر الجديد: **كله** [[@acme-co/leads]]. [[*]] بتنطبق على كل حاجة وهي الأخيرة، فكل اللي فوقها بقى زينة. ومفيش أي خطأ هيظهر، الملف سليم.

الحماية: السطر [[/.github/ @acme-co/core]] نفسه بيخلّي أي تعديل في CODEOWNERS يعدّي على core. والتعديل ده لو شافه حد كان هيسأل.` },
            { lvl: 'تحدي', t: R`سكربت [[new-repo.sh <template> <name> "<description>"]]: ياخد فولدر قالب فيه [[__NAME__]] و [[__DESC__]] في الملفات، ويعمل مشروع جديد بالاسم والوصف، وريبو جديد بـ commit واحد ومن غير تاريخ القالب.`, done: R`المشروع الجديد فيه commit واحد، ومفيش ولا [[__NAME__]] فاضلة، وتشغيله تاني على نفس الاسم بيرفض.`, sol: R`~~~bash new-repo.sh
#!/usr/bin/env bash
# new-repo.sh <template> <name> "<description>"
set -euo pipefail
[ $# -eq 3 ] || { echo 'usage: bash new-repo.sh <template> <name> "<description>"' >&2; exit 2; }
tpl=$1 name=$2 desc=$3
[[ $name =~ ^[a-z0-9][a-z0-9-]*$ ]] || { echo "الاسم حروف صغيرة وأرقام وشرطة بس: $name" >&2; exit 2; }
[ -e "$name" ] && { echo "$name موجود أصلًا" >&2; exit 1; }
mkdir "$name"
git -C "$tpl" archive HEAD | tar -x -C "$name"        # المتسجّل بس: لا .git ولا node_modules
cd "$name"
grep -rlE '__(NAME|DESC)__' . | while IFS= read -r f; do
  NAME=$name DESC=$desc perl -pi -e 's/__NAME__/$ENV{NAME}/g; s/__DESC__/$ENV{DESC}/g' "$f"
done
git init -q -b main && git add -A && git commit -q -m "chore: start from template"
left=$(grep -rcE '__[A-Z]+__' . --exclude-dir=.git | grep -v ':0$' || true)
[ -z "$left" ] || { echo "لسه فيه أماكن فاضية: $left" >&2; exit 1; }
echo "✓ $name: $(git ls-files | wc -l | tr -d ' ') ملف"
~~~

~~~text bash new-repo.sh kit-template todo-app "قايمة مهام & تذكير"
✓ todo-app: 3 ملف
# todo-app

قايمة مهام & تذكير
{ "name": "todo-app", "version": "0.1.0" }
1
~~~

~~~text تشغيل تاني، واسم غلط
todo-app موجود أصلًا
الاسم حروف صغيرة وأرقام وشرطة بس: Todo App
~~~

- **[[git archive HEAD | tar -x]]:** بياخد المتسجّل بس. [[cp -r]] كان هينقل [[.git]] بتاع القالب و [[node_modules]].
- **القيم في متغيّرات بيئة لـ perl** مش جوه نص الأمر: الوصف فيه [[&]] و ممكن يبقى فيه [[/]]، ومع [[sed]] كانوا هيكسروا الأمر.
- **فحص الاسم الأول:** بيمنع [[../x]] ومسافات، والاسم غالبًا هيبقى اسم package ودومين.
- ده اللي زرار Use this template بيعمله، وفوقه ملء الفراغات.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > o.mjs <<'JS'
const toRe = p => { const anch = p.startsWith('/') || p.slice(0, -1).includes('/'); if (p[0] === '/') p = p.slice(1)
  const dir = p.endsWith('/'); if (dir) p = p.slice(0, -1)
  const b = p.split(/(\*)/).map(x => x === '*' ? '[^/]*' : x.replace(/[.]/g, '\\.')).join('')
  return new RegExp('^' + (anch ? '' : '(?:.*/)?') + b + (dir ? '/.*' : /\/\*$/.test(p) ? '' : '(?:/.*)?') + '$') }
const rules = [['*', '@core'], ['*.md', '@docs'], ['/src/api/', '@back'], ['/src/api/health.js', '(none)']]
for (const f of ['a.js', 'x/README.md', 'src/api/a.js', 'src/api/health.js', 'lib/src/api/a.js'])
  console.log(f, rules.findLast(([p]) => toRe(p).test(f))[1])
JS
node o.mjs
mkdir t && cd t && git init -q -b main && git config user.name ali && git config user.email ali@example.com
mkdir .github; echo "# __NAME__" > README.md; echo x > .github/CODEOWNERS; echo junk > local.txt; git add README.md .github; git commit -qm t
mkdir ../n; git archive HEAD | tar -x -C ../n; LC_ALL=C ls -A ../n | tr '\n' ' '`, expect: [R`a.js @core`, R`x/README.md @docs`, R`src/api/a.js @back`, R`src/api/health.js (none)`, R`lib/src/api/a.js @core`, R`.github README.md`] },
          ],
        },

        {
          cmd: "GitHub Flavored Markdown",
          title: "اكتب issue و PR يتقروا: جداول، و checklists، وتنبيهات، ومنشن",
          learn: R`تكتب Markdown بتاع GitHub كله من غير ما تدوّر، وتعرف أنهي حاجة شغالة في التعليق ومش شغالة في ملف، وتربط PR بـ issue وبناس و commits، وتشوف النتيجة من الترمنال قبل ما تنشرها.`,
          out: R`نفس النص اتعرض بشكلين: في التعليق السطر الجديد بقى [[<br>]]، وفي الملف اتلزق في اللي قبله. وعرفت ليه.`,
          desc: R`كل اللي بتكتبه على GitHub بيتقرا بـ Markdown: الـ issue، والـ PR، والتعليق، والـ README، والـ wiki. النسخة بتاعتهم اسمها GitHub Flavored Markdown (GFM)، وفيها فوق العادي: جداول، و checklists، وتنبيهات ملوّنة، ومنشن، وروابط تلقائية.

الدرس مش قايمة رموز. هنكتب وصف PR حقيقي، ونعرضه بنفس محرك GitHub، ونشوف الفخاخ اللي بتبوّظ الشكل.

الـ render هنا بجد: مرة بـ [[cmark-gfm]] على الجهاز، ومرة بالـ API العام بتاع GitHub. أما الرسومات والإشعارات وأزرار المحرر فمن التوثيق الرسمي.`,
          example: R`cmark-gfm -e table -e tasklist -e strikethrough -e autolink pr.md
curl -s -X POST https://api.github.com/markdown -d @body.json
node toc.mjs README.md`,
          lines: [
            R`حوّل الملف لـ HTML على جهازك بالمحرك اللي GitHub عملته. الإضافات ([[-e]]) مقفولة لوحدها، وكل واحدة بتتشغّل بالاسم.`,
            R`اعرض النص زي الموقع بالظبط: بالتنبيهات والمنشن وروابط الـ issues. شغال من غير تسجيل دخول.`,
            R`اطبع فهرس للملف بروابط زي اللي GitHub بيعملها (الكود في التحدي).`,
          ],
          try: R`افتح أي issue، ومتبعتش. اكتب سطرين تحت بعض من غير سطر فاضي بينهم، ودوس **Preview**. وبعدين حط نفس السطرين في [[README.md]] وشوف Preview هناك. الفرق إيه؟`,
          sol: R`في الـ issue كل سطر لوحده. في الملف الاتنين بقوا سطر واحد. من الترمنال نفس الفرق بالظبط:

~~~text mode: gfm (تعليق)
<p dir="auto">سطر أول<br>
سطر تاني</p>
~~~

~~~text mode: markdown (ملف)
<p>سطر أول
سطر تاني</p>
~~~

الـ HTML بيعتبر السطر الجديد مسافة. عشان تكسر السطر في ملف: سطر فاضي (فقرة جديدة)، أو [[\\]] في آخر السطر، أو مسافتين في آخره (مبيبانوش، فالشرطة أوضح).`,
          teach: R`## ١. وصف PR حقيقي

ده ملف [[pr.md]]، وفيه ٨٠٪ من اللي هتستخدمه طول عمرك:

~~~markdown pr.md
## إيه اللي اتغيّر

الكوبون بقى يتحسب **قبل** الضريبة، زي ما ~~المالية~~ العميل طلب. Closes #12

| السلة | قبل | بعد |
| :--- | ---: | ---: |
| 100 + SAVE10 | 114.00 | 102.60 |
| فاضية | $__btNaN$__bt | 0.00 |

- [x] اختبار بيفشل من غير التعديل
- [ ] مراجعة @sara-dev

> [!WARNING]
> لازم تشغّل $__btnpm run migrate$__bt قبل النشر.
~~~

والشكل على الموقع:

~~~view
<style>body{font:15px/1.7 system-ui;margin:14px;direction:rtl;color:#1f2328}h2{border-bottom:1px solid #d1d9e0;padding-bottom:6px;font-size:21px}table{border-collapse:collapse;margin:12px 0}td,th{border:1px solid #d1d9e0;padding:6px 13px}tr:nth-child(2n){background:#f6f8fa}code{background:#eff1f3;border-radius:6px;padding:2px 6px}ul{list-style:none;padding-inline-start:8px}a{color:#0969da;text-decoration:none}.w{border-inline-start:4px solid #9a6700;padding:4px 14px;margin:14px 0}.w b{color:#9a6700}</style>
<h2>إيه اللي اتغيّر</h2><p>الكوبون بقى يتحسب <strong>قبل</strong> الضريبة، زي ما <del>المالية</del> العميل طلب. Closes <a href="#">#12</a></p>
<table><tr><th>السلة</th><th>قبل</th><th>بعد</th></tr><tr><td>100 + SAVE10</td><td>114.00</td><td>102.60</td></tr><tr><td>فاضية</td><td><code>NaN</code></td><td>0.00</td></tr></table>
<ul><li><input type="checkbox" checked disabled> اختبار بيفشل من غير التعديل</li><li><input type="checkbox" disabled> مراجعة <a href="#">@sara-dev</a></li></ul>
<div class="w"><b>⚠ Warning</b><br>لازم تشغّل <code>npm run migrate</code> قبل النشر.</div>
~~~

| عايز | اكتب |
|---|---|
| عنوان | من [[#]] لحد [[######]] وبعدها مسافة |
| تقيل، ومايل، ومشطوب | [[**x**]] و [[*x*]] و [[~~x~~]] |
| كود في السطر | [[$__btx$__bt]] |
| رابط وصورة | [[[نص](url)]] و [[![وصف](url)]] |
| اقتباس | [[> كلام]]. وفي التعليقات: علّم على الكلام ودوس [[r]] |
| قايمة | [[-]] أو [[1.]]، والمتداخلة بمسافات تحت أول حرف |
| تظهر الرمز نفسه | شرطة مايلة قبله: [[\\*]] |

---

## ٢. المحرك: ليه الجدول مبيظهرش أوقات؟

الجداول مش في Markdown الأصلي، دي إضافة من GFM. نفس الملف من غير الإضافات:

~~~text cmark-gfm pr.md | head -12
<h2>إيه اللي اتغيّر</h2>
<p>الكوبون بقى يتحسب <strong>قبل</strong> الضريبة، زي ما ~~المالية~~ العميل طلب. Closes #12</p>
<p>| السلة | قبل | بعد |
| :--- | ---: | ---: |
| 100 + SAVE10 | 114.00 | 102.60 |
| فاضية | <code>NaN</code> | 0.00 |</p>
<ul>
<li>[x] اختبار بيفشل من غير التعديل</li>
<li>[ ] مراجعة @sara-dev</li>
</ul>
<blockquote>
<p>[!WARNING]
~~~

الجدول بقى كلام ورا بعض، و [[~~]] ظهرت زي ما هي. ده بالظبط اللي هتشوفه في أي برنامج بيعرض Markdown عادي، فمتستغربش لو الـ README شكله سليم على GitHub وبايظ في مكان تاني. وبالإضافات:

~~~text cmark-gfm -e table -e tasklist -e strikethrough -e autolink pr.md   (جزء)
<table>
<thead>
<tr>
<th align="left">السلة</th>
<th align="right">قبل</th>
<th align="right">بعد</th>
</tr>
</thead>
<tbody>
<tr>
<td align="left">100 + SAVE10</td>
<td align="right">114.00</td>
<td align="right">102.60</td>
</tr>
<tr>
<td align="left">فاضية</td>
~~~

الأداة دي على Ubuntu: [[apt install cmark-gfm]]. ولسه مش زي الموقع بالظبط: آخر جزء طلع اقتباس عادي مكتوب فيه [[[!WARNING]]]، لأن التنبيهات والمنشن بتتعمل على الموقع **بعد** المحرك. عشان تشوف الشكل النهائي اسأل GitHub نفسه:

~~~bash
node -e 'console.log(JSON.stringify({ mode: "gfm", context: "octocat/Hello-World",
  text: require("fs").readFileSync("pr.md", "utf8") }))' > body.json
curl -s -X POST https://api.github.com/markdown -d @body.json
~~~

~~~text سطر التنبيه وسطر المنشن من الرد (مختصرين)
<div class="markdown-alert markdown-alert-warning" dir="auto"> ... Warning
<a class="user-mention notranslate" href="https://github.com/sara-dev">@sara-dev</a>
~~~

[[context]] هو الريبو اللي [[#12]] هيتحسب عليه. و [[dir="auto"]] خبر حلو لينا: كل فقرة بتاخد اتجاهها من **أول حرف** فيها. فقرة عربي هتبقى يمين، ولو بدأتها بكلمة إنجليزي هتتقلب شمال. ابدأ الفقرة بكلمة عربي.

---

## ٣. التنبيهات الخمسة

~~~markdown
> [!NOTE]
> معلومة لازم تتعرف حتى لو بتقرا بسرعة.

> [!TIP]
> طريقة أسهل.

> [!IMPORTANT]
> من غيرها مش هتوصل للنتيجة.

> [!WARNING]
> انتبه دلوقتي، قبل ما تكمّل.

> [!CAUTION]
> ممكن تخسر حاجة: بيانات، أو نسخة شغالة.
~~~

كل واحد بلون وأيقونة. واحد أو اتنين في الصفحة بالكتير. لو كل فقرة عليها تنبيه، العين بتتعلّم تعدّيهم كلهم. ومينفعش تحط واحد جوه قايمة أو جوه تنبيه تاني.

---

## ٤. منشن، ومراجع، وكلمات بتعمل حاجة

| تكتب | بيحصل |
|---|---|
| [[@sara-dev]] | بيوصلها إشعار، لو عندها صلاحية تقرا الريبو |
| [[@acme-co/backend]] | إشعار للفريق كله، وللفرق اللي تحته |
| [[#12]] | رابط للـ issue أو الـ PR، وبيتكتب في الناحية التانية إنك ذكرتها |
| [[acme-co/api#12]] | نفس الكلام في ريبو تاني |
| هاش commit كامل | بيتقصّر لأول ٧ حروف وبيبقى رابط |
| [[Closes #12]] | يقفل الـ issue لوحده أول ما الـ PR يندمج |
| [[Duplicate of #8]] | يعلّمها مكررة |

كلمات القفل تسعة: [[close]] و [[closes]] و [[closed]]، و [[fix]] و [[fixes]] و [[fixed]]، و [[resolve]] و [[resolves]] و [[resolved]]. وبتشتغل لما الـ PR داخل على الـ branch **الأساسي** بس.

**فخين في المراجع:**

- [[#12]] بيبقى رابط في التعليقات والـ PRs. في ملف جوه الريبو زي الـ README **مبيتحوّلش**، لازم رابط كامل.
- ذكر issue مشهورة في مشروع تاني بيكتب عندهم إنك ذكرتهم. لو مش عايز: استخدم [[redirect.github.com]] مكان [[github.com]] في الرابط.

---

## ٥. checklist، ولوج طويل، ورسمة

**Checklist:** [[- [ ] ]] فاضية و [[- [x] ]] متعلّمة. في الـ issue بتتدوس بالماوس من غير ما تعدّل النص، وبيظهر جنب العنوان كام من كام.

**لوج طويل** مينفعش يترمي في نص الكلام. اقفله:

~~~markdown
<details>
<summary>اللوج كامل (٢٤٠ سطر)</summary>

$__bt$__bt$__btshell
npm error code E404
$__bt$__bt$__bt

</details>
~~~

السطر الفاضي بعد [[</summary>]] ضروري. من غيره اللي جوه بيتعرض HTML خام، ومش هيتلوّن.

**اسم اللغة بعد التلات علامات** بيلوّن الكود. و [[diff]] منهم: السطر اللي أوله [[-]] أحمر، و [[+]] أخضر. مفيد جدًا في المراجعة.

**رسمة بالكلام** مع [[mermaid]]، وبتتعدّل زي أي نص:

~~~markdown
$__bt$__bt$__btmermaid
graph LR
  Cart[السلة] --> Coupon{كوبون؟}
  Coupon -- أه --> Discount[خصم] --> Tax[ضريبة]
  Coupon -- لأ --> Tax
$__bt$__bt$__bt
~~~

ينفع في الـ issues والـ PRs والملفات والـ wiki.

---

## ٦. بيقبل HTML؟ أيوه، بس متفلتر

~~~markdown
https://example.com <script>alert(1)</script> [x](javascript:alert(1))
~~~

~~~text رد GitHub
<a href="https://example.com" rel="nofollow">https://example.com</a> &lt;script&gt;alert(1)&lt;/script&gt; x
~~~

[[script]] بقى كلام، والرابط اللي فيه [[javascript:]] اتشال وفضل اسمه. و [[style]] و [[class]] بيتشالوا كمان. فينفع [[<details>]] و [[<kbd>]] و [[<img width="400">]]، ومينفعش تعمل تصميم.

وتعليق متخفي: [[<!-- كلام للي بيعدّل بس -->]]. مش بيظهر في الصفحة، بس أي حد بيدوس تعديل أو بيقرا المصدر بيشوفه، فمتحطش فيه سر.

---

## ٧. روابط جوه نفس الصفحة

كل عنوان له عنوان رابط متولّد من كلامه: حروف صغيرة، والمسافات [[-]]، وباقي العلامات بتتشال، ولو اتكرر بيتزوّد [[-1]]. والعربي بيفضل عربي:

~~~text node toc.mjs toc.md
- [جرّبه على جهازك](#جرّبه-على-جهازك)
- [What's new?](#whats-new)
  - [v2.0 (breaking)](#v20-breaking)
- [الإعدادات](#الإعدادات)
  - [PORT](#port)
  - [PORT](#port-1)
~~~

غيّرت كلام العنوان؟ أي رابط قديم عليه اتكسر، ومحدش هيقولك.

## الخلاصة

- سطر جديد في التعليق = سطر جديد. في الملف = مسافة.
- [[Closes #12]] في وصف الـ PR، على الـ branch الأساسي.
- اللوج الطويل في [[details]]، وسطر فاضي بعد [[summary]].
- تنبيه واحد أو اتنين بالكتير، وابدأ الفقرة العربي بكلمة عربي.`,
          deep: {
            why: R`المراجع بيقرا وصف الـ PR قبل الكود. وصف فيه جدول قبل وبعد، وخطوات تتجرّب، بيتراجع النهارده. ووصف فاضي بيستنى. ونفس الكلام في الـ issue: اللي بيصلّح مش هو اللي شاف المشكلة، فكل اللي عنده هو النص اللي كتبته.`,
            how: R`المعالجة على مرحلتين. [[cmark-gfm]] بيحوّل النص لـ HTML حسب مواصفة GFM المكتوبة. بعدها GitHub بيشغّل فلاتر: ينضّف الـ HTML الخطر، ويلوّن الكود، ويحوّل [[@]] و [[#]] لروابط حسب الريبو، ويعمل التنبيهات. المرحلة التانية محتاجة تعرف إنت فين، وعشان كده [[#12]] مالوش معنى في ملف بيتعرض في أي fork.`,
            when: R`جدول للمقارنة بأرقام. checklist للي فاضل في شغلانة مش خلصانة. [[details]] لأي ناتج أطول من شاشة. mermaid لما الشرح فيه «وبعدين لو» أكتر من مرتين. والصورة للشكل بس: لوج في صورة محدش يقدر يدوّر فيه ولا ينسخه.`,
            mistakes: R`لزق لوج من غير [[$__bt$__bt$__bt]]: العلامات اللي فيه بتتقرا تنسيق. جدول من غير سطر فاضي قبله فبيتلزق في الفقرة. [[fix #12]] في تعليق عادي بدل وصف الـ PR أو رسالة الـ commit. ومنشن لفريق كامل في سؤال لواحد.`,
          },
          ref: [
            { t: "GitHub: Basic writing and formatting syntax", url: "https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax" },
            { t: "GitHub: Organizing information with tables", url: "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-tables" },
            { t: "GitHub: Autolinked references and URLs", url: "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/autolinked-references-and-urls" },
            { t: "GitHub: Creating diagrams", url: "https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams" },
            { t: "GFM spec", url: "https://github.github.com/gfm/" },
            { t: "Pro Git: Contributing to a Project", url: "https://git-scm.com/book/en/v2/GitHub-Contributing-to-a-Project" },
          ],
          pre: ["git/gh pr", "git/Closes #12"],
          practice: [
            { lvl: 'سريع', t: R`الـ issue دي اتكتبت في سطر: «الموقع بيقع لما بدوس شراء ده الخطأ TypeError: total is not a function في cart.js وجربت على كروم وفايرفوكس وكان شغال امبارح». اكتبها من جديد بعنوان، وخطوات، والمتوقع، واللي حصل.`, done: R`حد ميعرفش المشروع يقدر يكرر المشكلة من غير ما يسألك.`, sol: R`~~~markdown
**العنوان:** زرار الشراء بيرمي TypeError (من إصدار امبارح)

### الخطوات
1. ضيف أي منتج للسلة
2. دوس **شراء**

### المتوقع
صفحة الدفع تفتح.

### اللي حصل
مفيش حاجة بتحصل، وفي الـ console:

$__bt$__bt$__bttext
TypeError: total is not a function
    at cart.js
$__bt$__bt$__bt

### البيئة
- Chrome و Firefox، الاتنين
- كان شغال امبارح
~~~

«كان شغال امبارح» أهم سطر فيهم: بيقول للي هيصلّح يبدأ من commits امبارح. والخطأ في كود، عشان حد تاني يقدر يدوّر على نفس النص ويلاقي الـ issue بدل ما يعمل واحدة جديدة.` },
            { lvl: 'سريع', t: R`كل واحدة فيها غلطة، إيه هي؟ (١) كتب [[Closes #12]] والـ PR داخل على [[develop]] والـ issue متقفلتش. (٢) [[#34]] في الـ README ظهر كلام عادي. (٣) عمل منشن لزميله والزميل موصلوش حاجة. (٤) جدول ظاهر شرط وكلام. (٥) [[<details>]] والكود جواه من غير ألوان.`, done: R`خمس أسباب، وكل واحد بتصليحه.`, sol: R`1. كلمات القفل بتشتغل مع الـ branch الأساسي بس. يا تقفلها بإيدك، يا هتتقفل لما develop تندمج في main والكلمة في وصف الـ PR ده أو في commit جواه.
2. المراجع مبتتحوّلش في ملفات الريبو. رابط كامل: [[[#34](https://github.com/acme-co/app/issues/34)]].
3. معندوش صلاحية قراءة على الريبو الخاص، أو الاسم غلط. GitHub مبيقولكش.
4. مفيش سطر فاضي قبل الجدول، أو ناقص سطر [[|---|---|]].
5. مفيش سطر فاضي بعد [[</summary>]].` },
            { lvl: 'تطبيق', t: R`اعرض الملف قبل ما تنشره: سكربت [[preview.sh file.md]] يبعت الملف لـ GitHub ويعمل صفحة HTML تفتح في المتصفح. جرّبه على ملف فيه تنبيه وجدول وسطرين ورا بعض، مرة [[gfm]] ومرة [[markdown]].`, done: R`فتحت صفحتين، وشفت فرق السطر الجديد بينهم.`, sol: R`~~~bash preview.sh
#!/usr/bin/env bash
# preview.sh file.md [gfm|markdown] [owner/repo]: يعرض الملف زي GitHub
set -euo pipefail
file=$1 mode=$__{2:-markdown} ctx=$__{3:-}
out=$__{file%.md}.html
body=$(node -e 'const [f, mode, context] = process.argv.slice(1)
  console.log(JSON.stringify({ text: require("fs").readFileSync(f, "utf8"), mode, context }))' "$file" "$mode" "$ctx")
{ echo '<!doctype html><meta charset="utf-8"><link rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/github-markdown-css@5/github-markdown.css">
  <body class="markdown-body" style="max-width:820px;margin:32px auto">'
  printf '%s' "$body" | curl -sS --fail -X POST https://api.github.com/markdown -d @-
} > "$out"
echo "$out"
~~~

~~~text bash preview.sh br.md markdown و bash preview.sh br.md gfm   (سطر الناتج من كل ملف)
<p>سطر أول
سطر تاني</p>
<p dir="auto">سطر أول<br>
سطر تاني</p>
~~~

- **العادي [[markdown]]:** لأنه زي عرض الملفات. و [[gfm]] زي التعليقات.
- **[[JSON.stringify]]:** النص فيه تنصيص وسطور. لو ركّبت الـ JSON بإيدك في bash هيتكسر من أول علامة.
- **[[--fail]]:** لو رجع خطأ، السكربت يقف بدل ما يحفظ رسالة الخطأ كأنها صفحتك.
- من غير تسجيل دخول معاك ٦٠ طلب في الساعة. ومتبعتش ملف فيه حاجة سرية: ده طلب خارج من جهازك.` },
            { lvl: 'تطبيق', t: R`ارسم بـ mermaid طريق الـ PR في فريقك: من issue لحد النشر، وفيه نقطة قرار واحدة على الأقل. وجنبها جدول: كل خطوة ومين المسؤول.`, done: R`الرسمة اتعرضت في Preview من غير خطأ، وفيها [[{ }]].`, sol: R`~~~markdown
$__bt$__bt$__btmermaid
graph TD
  I[issue عليها label] --> B[branch من main]
  B --> P[PR فيه Closes #رقم]
  P --> C{الاختبارات والمراجعة}
  C -- تعديلات --> B
  C -- موافقة --> M[دمج في main]
  M --> D[نشر تلقائي]
$__bt$__bt$__bt

| الخطوة | المسؤول |
| --- | --- |
| label للـ issue | اللي عليه الدور في الفرز |
| المراجعة | أصحاب الملفات في CODEOWNERS |
| النشر | GitHub Actions، من غير تدخل |
~~~

[[TD]] من فوق لتحت، و [[LR]] من الشمال لليمين. و [[{ }]] معيّن للقرار، و [[[ ]]] مستطيل. لو الرسمة مطلعتش، غالبًا فيه قوس أو علامة تنصيص جوه الكلام: حط الكلام كله بين [["..."]].

والجدول مع الرسمة مش تكرار: الرسمة بتقول **الترتيب**، والجدول بيقول **مين**.` },
            { lvl: 'تحدي', t: R`اكتب [[toc.mjs]]: ياخد ملف Markdown ويطبع فهرس للعناوين من المستوى التاني والتالت بنفس روابط GitHub. لازم يتعامل مع: عنوان متكرر، وعربي، وسطر [[# تعليق]] جوه بلوك كود.`, done: R`الاختبارات اللي فيها أمثلة توثيق GitHub نفسه بتعدّي.`, sol: R`~~~js toc.mjs
// node toc.mjs README.md: فهرس بروابط زي اللي GitHub بيعملها
import { readFileSync } from 'node:fs'

export function slug(title, seen = new Map()) {
  const base = title.trim().replace(/[A-Z]/g, c => c.toLowerCase())
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')           // رابط: كلامه بس
    .replace(/(^|[^\p{L}\p{N}])([_*]{1,3})(?=\S)(.+?)\2(?![\p{L}\p{N}])/gu, '$1$3')   // _مايل_ و **تقيل**
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')       // سيب الحروف (أي لغة) والأرقام و _ و -
    .replace(/ /g, '-')
  const n = seen.get(base) ?? 0
  seen.set(base, n + 1)
  return n ? $__bt$__{base}-$__{n}$__bt : base
}

export function headings(md) {
  let fence = null
  const out = []
  for (const line of md.split(/\r?\n/)) {
    const mark = line.match(/^ {0,3}($__bt{3,}|~{3,})/)?.[1]
    if (mark) { fence = fence ? (mark[0] === fence[0] && mark.length >= fence.length ? null : fence) : mark; continue }
    const h = !fence && line.match(/^(#{1,6}) +(.+?)(?: +#+)? *$/)
    if (h) out.push({ level: h[1].length, title: h[2].replace(/$__bt/g, '') })
  }
  return out
}

export function toc(md, { from = 2, to = 3 } = {}) {
  const seen = new Map()
  return headings(md).map(h => ({ ...h, id: slug(h.title, seen) }))
    .filter(h => h.level >= from && h.level <= to)
    .map(h => $__bt$__{'  '.repeat(h.level - from)}- [$__{h.title}](#$__{h.id})$__bt).join('\n')
}

if (process.argv[2]) console.log(toc(readFileSync(process.argv[2], 'utf8')))
~~~

~~~js toc.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { slug, headings } from './toc.mjs'

test('الأمثلة اللي في توثيق GitHub', () => {
  const seen = new Map()
  assert.equal(slug('Sample Section', seen), 'sample-section')
  assert.equal(slug("This'll be a _Helpful_ Section About the Greek Letter Θ!", seen), 'thisll-be-a-helpful-section-about-the-greek-letter-Θ')
  assert.equal(slug('This heading is not unique in the file', seen), 'this-heading-is-not-unique-in-the-file')
  assert.equal(slug('This heading is not unique in the file', seen), 'this-heading-is-not-unique-in-the-file-1')
})
test('شرطة سفلية جوه كلمة بتفضل', () => assert.equal(slug('MAX_NOTES و PORT'), 'max_notes-و-port'))
test('تعليق جوه كود مش عنوان', () => {
  assert.deepEqual(headings('# a\n~~~sh\n# b\n~~~\n## c').map(h => h.title), ['a', 'c'])
})
~~~

~~~text node --test toc.test.mjs
✔ الأمثلة اللي في توثيق GitHub (16.7217ms)
✔ شرطة سفلية جوه كلمة بتفضل (0.4855ms)
✔ تعليق جوه كود مش عنوان (2.0446ms)
~~~

- **[[\p{L}]]:** أي حرف في أي لغة. لو كتبت [[a-z0-9]] كل العناوين العربي هتطلع روابط فاضية.
- **العدّاد قبل الفلترة:** [[seen]] بيمشي على **كل** العناوين حتى اللي مش هتتطبع. لو فلترت الأول، رقم المكرر هيطلع غلط.
- **[[headings]] بتتابع بلوكات الكود:** من غيرها [[# ده تعليق مش عنوان]] كان هيبقى في الفهرس.
- أول اختبار من صفحة GitHub نفسها، وكشف حاجة: حرف Θ الكبير بيفضل كبير، يعني تصغير الحروف للإنجليزي بس.

GitHub بيعمل الفهرس ده لوحده من زرار Outline. بتحتاج بتاعك لما الملف يتعرض في مكان تاني.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > t.mjs <<'JS'
const seen = new Map()
const slug = t => { const b = t.trim().replace(/[A-Z]/g, c => c.toLowerCase()).replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-')
  const n = seen.get(b) ?? 0; seen.set(b, n + 1); return n ? b + '-' + n : b }
for (const t of ['Sample Section', "What's new?", 'PORT', 'PORT', 'v2.0 (breaking)']) console.log(slug(t))
const words = /\b(?:close[sd]?|fix(?:e[sd])?|resolve[sd]?)\s+#(\d+)/gi
console.log([...'Closes #12, fixes #7 and see #9. Fixed #3'.matchAll(words)].map(m => m[1]).join(' '))
JS
node t.mjs`, expect: [R`sample-section`, R`whats-new`, R`port-1`, R`v20-breaking`, R`12 7 3`] },
          ],
        },

        {
          cmd: "issues و labels و Projects",
          title: "تنظّم شغل الفريق كله على GitHub: من البلاغ لحد ما يخلص",
          learn: R`تفرّق بين issue و PR و discussion، وتلاقي أي حاجة بفلتر واحد، وتظبط labels و milestones ولوحة Projects بتتحرك لوحدها، وتخلّي الإشعارات توصلك لما تحتاجك بس.`,
          out: R`[[label:"help wanted" no:assignee]] نزّل ١١٠٢ issue مفتوحة في مشروع حقيقي لواحدة بس، محدش ماسكها ومستنية مساعدة.`,
          desc: R`الكود نص الشغل. النص التاني: مين شغال على إيه؟ وإيه اللي جاي؟ وإيه اللي واقف؟ GitHub فيه كل الأدوات لده جنب الكود نفسه: issues للشغل، و labels و milestones للترتيب، و Projects للصورة الكبيرة، و discussions للكلام، وإشعارات بتربطهم.

الأدوات سهلة. اللي بيضيّع الوقت إنها تتساب من غير اتفاق: ٢٠٠ issue مفتوحة من غير label، وكل الناس بيوصلها كل حاجة فبتعمل mute للكل.

خطوات الموقع نفسه من التوثيق الرسمي، مش متجرّبة على حساب حقيقي. اللي بيتشغّل هنا: الفلتر على بيانات حقيقية عامة، والرسم من ملف issues.`,
          example: R`is:issue is:open label:bug no:assignee
is:pr is:open review-requested:@me
is:open label:bug,enhancement updated:<2026-12-15
node query.mjs issues.json "is:open no:label no:milestone"
node burnup.mjs issues.json v1.4 2026-12-01 2026-12-12`,
          lines: [
            R`فلتر في خانة البحث: باجات مفتوحة ومحدش ماسكها. المسافة معناها «و».`,
            R`الـ PRs اللي مستنية مراجعتك إنت. [[@me]] بيتبدّل باسمك.`,
            R`باج **أو** ميزة (الفاصلة معناها «أو»)، وآخر حركة عليها قبل تاريخ معيّن.`,
            R`نفس الفكرة على نسخة محلية في ملف JSON: اللي لسه محدش فرزها (الكود في التمارين).`,
            R`رسمة بالحروف: خلص كام وفاضل كام، يوم بيوم.`,
          ],
          try: R`افتح صفحة Issues في أي مشروع مشهور، واكتب [[is:issue is:open label:"good first issue" no:assignee sort:updated-desc]]. فيه واحدة تقدر تعملها؟`,
          sol: R`أسامي الـ labels بتختلف من مشروع للتاني. لو الفلتر طلع فاضي، افتح صفحة Labels في المشروع وشوف الاسم بالظبط: ممكن [[help wanted]] أو [[beginner]].

قبل ما تبدأ في واحدة: اقرا التعليقات (يمكن حد قال إنه شغال عليها)، وافتح [[/contribute]] في آخر عنوان الريبو: GitHub بيجمّع فيها اللي عليها [[good first issue]].`,
          teach: R`## ١. issue ولا PR ولا discussion؟

| | Issue | Pull request | Discussion |
|---|---|---|---|
| السؤال اللي بتجاوبه | إيه اللي لازم يتعمل؟ | التعديل ده ندخّله؟ | إيه رأيكم؟ وإزاي؟ |
| بتخلص لما | الشغل يتعمل أو نقرر لأ | يندمج أو يترفض | مش لازم تخلص، أو إجابة تتعلّم عليها |
| بتتوزع على حد | Assignees | Assignees و Reviewers | مالهاش صاحب |
| موجودة لوحدها | في أي ريبو | في أي ريبو | لازم تتشغّل من الإعدادات |

مثال: «ينفع ندعم الدفع بالمحفظة؟» تبدأ **discussion**. اتفقتوا؟ تبقى **issue** فيها المطلوب بالظبط. واحد خلّصها؟ **PR** مكتوب فيه [[Closes #40]]. وفيه زرار يحوّل issue لـ discussion، لو طلعت سؤال مش شغل.

### اربط الـ PR بالـ issue

بطريقتين: كلمة [[Closes #40]] في الوصف، أو من العمود اليمين ← Development. الفرق إن اللي بالكلمة مبيتفكش غير لو مسحت الكلمة. الحد ١٠ issues للـ PR الواحد.

> **الفخ:** لو الكلمة في رسالة **commit** مش في وصف الـ PR، الـ issue هتتقفل برضه بعد الدمج، بس الـ PR **مش هيظهر** مربوط بيها. اكتبها في الوصف.

### شغلانة كبيرة

**Sub-issues:** issue جوه issue، لحد ١٠٠ تحت الواحدة و ٨ مستويات، وبتوري نسبة اللي خلص. وفيه **dependencies**: الشغلانة دي واقفة على دي.

---

## ٢. Labels: قليلة ومتفق عليها

أي ريبو جديد فيه عشرة جاهزين، منهم [[bug]] و [[enhancement]] و [[documentation]] و [[question]] و [[good first issue]] و [[help wanted]] و [[duplicate]] و [[wontfix]]. ابدأ بيهم وزوّد محورين بس:

| المحور | أمثلة | ليه |
|---|---|---|
| النوع | [[bug]] و [[enhancement]] | ملاحظات الإصدار بتتقسم بيه |
| الأولوية | [[priority: high]] و [[priority: low]] | نبدأ بإيه بكرة الصبح |
| الحالة | [[triage]] و [[needs info]] | مستنية مين |

أكتر من ١٥ label محدش بيفتكرهم. والاسم اللي فيه نقطتين ومسافة لازم يتحط بين علامتين تنصيص في الفلتر.

**مين يقدر؟** تحط label: صلاحية [[triage]]. تعمل label جديد: [[write]].

---

## ٣. Milestone: الشغل ده لإصدار إيه؟

مجموعة issues و PRs ليها تاريخ ونسبة. «v1.4 يوم ١٥». الـ label بيقول **نوع** الشغل، والـ milestone بيقول **إمتى**، وكل issue ليها milestone واحدة بس.

وبالك من النسبة. دي إصدارة v1.4 عندنا يوم بيوم (الكود في التحدي):

~~~text node burnup.mjs issues.json v1.4 2026-12-01 2026-12-12
2026-12-01  ░░  0 خلص، 2 مفتوح
2026-12-02  ░░░  0 خلص، 3 مفتوح
2026-12-03  ░░░  0 خلص، 3 مفتوح
2026-12-04  █░░  1 خلص، 2 مفتوح
2026-12-05  █░░░  1 خلص، 3 مفتوح
2026-12-06  █░░░  1 خلص، 3 مفتوح
2026-12-07  █░░░  1 خلص، 3 مفتوح
2026-12-08  █░░░░  1 خلص، 4 مفتوح
2026-12-09  █░░░  1 خلص، 3 مفتوح
2026-12-10  ██░░  2 خلص، 2 مفتوح
2026-12-11  ██░░  2 خلص، 2 مفتوح
2026-12-12  ██░░░  2 خلص، 3 مفتوح
نسبة الـ milestone على GitHub: 50%
اللي اتعمل فعلًا: 33%
~~~

صفحة الـ milestone هتقول ٥٠٪، لأنها بتعد أي issue **اتقفلت**. واحدة منهم [[Dark theme]] اتقفلت «مش هنعملها». ولما تقفل issue اختار السبب: **completed**، أو **not planned**، أو **duplicate**. الفرق ده هو اللي بيخلّي الأرقام بعدين ليها معنى.

---

## ٤. الفلتر: أهم خانة في الصفحة

جرّبناها على ريبو [[cli/cli]] العام يوم ٢٠ ديسمبر 2026 بالـ API من غير تسجيل دخول:

| الفلتر | النتيجة | بيسأل عن |
|---|---|---|
| [[is:issue is:open]] | 1102 | كل اللي لسه مفتوح في الريبو |
| [[is:issue is:open label:bug,core]] | 488 | اللي عليها واحد من الاتنين |
| [[is:pr is:open review:required]] | 64 | اللي مستنية حد يراجعها |
| [[is:issue is:open label:"help wanted"]] | 2 | اللي الفريق عايز فيها مساعدة |
| [[is:issue is:open label:"help wanted" no:assignee]] | 1 | نفسها، ومحدش ماسكها |

| اللي تكتبه | معناه |
|---|---|
| [[label:bug label:core]] | الاتنين **مع بعض** على نفس الـ issue |
| [[label:bug,core]] | واحد من الاتنين على الأقل |
| [[-label:wontfix]] | اللي **مش** عليها |
| [[no:assignee]] و [[no:label]] و [[no:milestone]] | الخانة دي فاضية |
| [[assignee:@me]] و [[author:@me]] و [[mentions:@me]] | ليا، أو أنا كاتبها، أو فيها اسمي |
| [[updated:<2026-12-01]] | محدش لمسها من ساعتها |
| [[sort:updated-desc]] | الأحدث حركة فوق |

وفي صفحة الـ issues تقدر تركّب [[AND]] و [[OR]] وأقواس لحد ٥ مستويات:

~~~text
is:open (label:bug OR label:regression) AND no:assignee
~~~

والعنوان اللي فوق في المتصفح بيتغيّر مع الفلتر، فاحفظه bookmark أو ابعته لحد. الفلتر الكويس = صفحة شغل.

---

## ٥. Assignees و saved replies

**Assignee** معناها «ده اللي هيخلّصها»، مش «ده يعرف عنها». لحد ١٠، بس الأحسن واحد: شغلانة عليها تلاتة، كل واحد فاكر إن التاني ماسكها.

**Saved replies:** رد بتكتبه كل يومين؟ احفظه من Settings ← Saved replies، لحد ١٠٠ رد، ويظهر في أي ريبو:

~~~markdown ناقص معلومات
شكرًا على البلاغ. محتاجين حاجتين عشان نكررها:

1. نسخة التطبيق (تحت خالص في الصفحة)
2. الخطوات من أول ما تفتح

هنقفلها بعد أسبوعين لو مفيش رد، وتقدر تفتحها تاني في أي وقت.
~~~

---

## ٦. Projects: اللوحة

الـ issues عايشة في ريبو واحد. **Project** بيجمع من كذا ريبو، وبيضيف خانات مش موجودة في الـ issue: تاريخ، ورقم للحجم، واختيار من قايمة، و **iteration** (أسبوعين شغل مثلًا). لحد ٥٠ خانة.

نفس البيانات بتلات أشكال، وكل شكل اسمه **view** وبتحفظه:

| الشكل | شكله | تفتحه عشان |
|---|---|---|
| **Table** | جدول زي Excel | ترتّب وتعدّل حاجات كتير مرة واحدة |
| **Board** | أعمدة تسحب بينهم (kanban) | الشغل اليومي: إيه واقف وإيه ماشي |
| **Roadmap** | خط زمن بالتواريخ | تورّي المدير أو العميل الشهر الجاي |

### تتحرك لوحدها

لوحة بتتحدّث بالإيد بتموت في أسبوعين. من القايمة ← Workflows:

| الحدث | بيعمل | مفتوح لوحده؟ |
|---|---|---|
| issue أو PR اتقفل | Status = Done | أيوه، من أول ما تعمل الـ project |
| PR اندمج | Status = Done | أيوه، زيه |
| حاجة جديدة اتضافت | Status = Todo | لأ، شغّله |
| issue جديدة ماشية مع فلتر | تتضاف للوحة لوحدها (auto-add) | لأ، شغّله |
| حاجة خلصانة من مدة | تتأرشف (auto-archive) | لأ، شغّله |

### Insights: الرسوم

كل project فيه تاب Insights. **Current chart** للحالي: كام على كل واحد؟ و **Historical** على محور الزمن: **Burn up** بيوري اللي خلص واللي فاضل مع بعض. لو خط «خلص» طالع وخط «الكل» طالع زيه، مش إنتو بطيئين، الشغل هو اللي بيزيد. والمؤرشف مبيتحسبش.

> متستخدمش الرسم ده في تقييم الناس. أول ما الرقم يبقى درجة، الـ issues هتتقسّم أصغر والرقم هيطلع حلو.

---

## ٧. الإشعارات: توصلك لما تحتاجك

بيوصلك إشعار لوحده لو: حد عمل لك منشن أو assign، أو طلب مراجعتك، أو كتبت في الموضوع أو غيّرت حالته، أو عامل **Watch** للريبو. والـ Watch بيتفتح تلقائي على أي ريبو **إنت عملته**.

| الاختيار في Watch | بيوصلك |
|---|---|
| Participating and @mentions | اللي ليك دخل فيه بس. ده العادي لأغلب الريبوهات |
| All Activity | كل حاجة. لريبو إنت مسؤول عنه |
| Custom | أنواع تختارها: Releases بس مثلًا، لمكتبة بتستخدمها |
| Ignore | ولا حاجة، حتى لو منشن |

وفي [[github.com/notifications]] كل إشعار مكتوب جنبه **السبب**. اعمل فلتر ثابت لكل واحد من دول:

~~~text
reason:review-requested          حد مستنيك إنت
reason:mention                   سؤال ليك بالاسم
reason:ci-activity               بناء وقع
~~~

خلّصت الإشعار؟ **Done** (حرف [[e]]). محتاجه بعدين؟ **Save**: غير المحفوظ بيتمسح بعد ٣ شهور. ومش عايز الموضوع تاني؟ **Unsubscribe**، ولو حد عمل لك منشن بعدها هيرجع.

ولو بتستخدم الإيميل، كل رسالة فيها حقول ثابتة تعمل عليها فلتر: [[List-Id]] فيه اسم الريبو، و [[Cc]] فيه السبب زي [[review_requested@noreply.github.com]]. والرد على الإيميل بيتكتب تعليق.

**الموبايل:** GitHub Mobile كويس لده بالذات: تخلّص الإشعارات، وتراجع PR صغير، وترد. وفيه Working Hours عشان ميرنّش بالليل.

## الخلاصة

- سؤال = discussion. شغل = issue. تعديل = PR فيه [[Closes #رقم]].
- label للنوع والأولوية، milestone للميعاد، assignee واحد.
- المسافة «و»، والفاصلة في label «أو»، والناقص «مش».
- Projects من غير workflows شغالة بيموت.
- Watch على Participating، وفلتر [[reason:review-requested]] كل صبح.`,
          deep: {
            why: R`الفريق مبيقفش عشان الكود صعب، بيقف عشان محدش عارف إيه الجاي، أو اتنين عملوا نفس الحاجة. الأدوات دي كلها بتجاوب سؤال واحد: «الشغلانة دي عند مين وإمتى؟» من غير ما حد يسأل حد.`,
            how: R`الـ issue والـ PR نفس النوع من جوه وبياخدوا أرقام من نفس العدّاد، عشان كده [[#12]] ممكن تبقى أي واحدة، والـ labels والـ milestones شغالة على الاتنين. الـ project مش بينسخهم، بيشاور عليهم ويحط خاناته فوق، فأي تغيير في الـ issue بيظهر في كل لوحة فيها. والإشعار بييجي من جدول اشتراكات: كل حركة بتعملها في موضوع بتشترك فيه، وأي تحديث بيتوزع على المشتركين.`,
            when: R`واحد لوحده: issues و label وخلاص. فريق صغير: milestone لكل إصدار. كذا ريبو أو كذا فريق: Project. و discussions أول ما يبقى عندك ناس بره الفريق بتسأل. ومتنقلش كل حاجة لـ Project في أول يوم: هتقضي الأسبوع في الخانات.`,
            mistakes: R`issue عنوانها «مش شغال». و ٤٠ label. و milestone من غير تاريخ. وتقفل كل حاجة completed حتى اللي اترفضت. و Watch: All Activity على ١٢ ريبو، وبعد أسبوع تبطّل تبص على الإشعارات كلها، ومنها مراجعة حد مستنيها من يومين.`,
          },
          ref: [
            { t: "GitHub: About issues", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues" },
            { t: "GitHub: Filtering and searching issues and pull requests", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/filtering-and-searching-issues-and-pull-requests" },
            { t: "GitHub: Linking a pull request to an issue", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue" },
            { t: "GitHub: About Projects", url: "https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects" },
            { t: "GitHub: About Discussions", url: "https://docs.github.com/en/discussions/collaborating-with-your-community-using-discussions/about-discussions" },
            { t: "GitHub: About notifications", url: "https://docs.github.com/en/subscriptions-and-notifications/concepts/about-notifications" },
          ],
          pre: ["git/Closes #12", { to: "git/README و CONTRIBUTING و .github", why: R`قوالب الـ issues والـ PR` }],
          practice: [
            { lvl: 'سريع', t: R`اكتب الفلتر: (١) باجات مفتوحة عليها [[priority: high]] ومحدش ماسكها. (٢) PRs مفتوحة مستنياك. (٣) issues مفتوحة محدش لمسها من أول نوفمبر ومش عليها [[keep]]. (٤) اللي اتقفلت «مش هنعملها» في v1.4. (٥) اللي أنا كاتبها ولسه مفتوحة.`, done: R`خمس فلاتر، وجرّبت واحد منهم على الأقل في ريبو حقيقي.`, sol: R`~~~text
is:issue is:open label:bug label:"priority: high" no:assignee
is:pr is:open review-requested:@me
is:issue is:open updated:<2026-11-01 -label:keep
is:issue is:closed reason:"not planned" milestone:v1.4
is:issue is:open author:@me
~~~

الغلط الشائع في الأول: [[label:bug,"priority: high"]]. الفاصلة «أو»، فهيجيب كل الباجات. عشان «و» اكتب [[label:]] مرتين.` },
            { lvl: 'سريع', t: R`صنّف: issue، ولا discussion، ولا PR، ولا ولا واحدة؟ (١) «إزاي أشغّله على ويندوز؟» (٢) «المجموع غلط لو الكمية صفر». (٣) «إيه رأيكم ننقل لـ TypeScript؟» (٤) «صلّحت حرف في الـ README». (٥) «لقيت طريقة أدخل حساب أي حد».`, done: R`الخامسة بالذات إجابتها مش issue.`, sol: R`1. Discussion في قسم Q&A. والإجابة تتعلّم عليها فاللي بعده يلاقيها.
2. Issue، بالفورم بتاعة الباج.
3. Discussion. ولو اتفقتوا: issue كبيرة تحتها sub-issues.
4. PR علطول، من غير issue.
5. **ولا واحدة.** بلاغ خاص من [[SECURITY.md]]. أي issue بيقراها كل الناس قبل ما تتصلّح.` },
            { lvl: 'تطبيق', t: R`اكتب [[query.mjs]]: يفهم فلتر زي اللي على GitHub ويطبّقه على ملف JSON. لازم يدعم [[is:]] و [[label:]] (بالفاصلة والتنصيص) و [[no:]] و [[-]] للنفي و [[updated:<]].`, done: R`خمس فلاتر بيطلّعوا الأرقام اللي إنت حسبتها بعينك من الملف.`, sol: R`~~~json issues.json
[
  { "number": 31, "title": "Coupon counted twice", "state": "closed", "reason": "completed", "labels": ["bug", "priority: high"], "milestone": "v1.4", "assignees": ["sara-dev"], "created": "2026-12-01", "closed": "2026-12-04", "updated": "2026-12-04" },
  { "number": 32, "title": "Export orders to CSV", "state": "open", "labels": ["enhancement"], "milestone": "v1.4", "assignees": ["ahmed-dev"], "created": "2026-12-01", "updated": "2026-12-18" },
  { "number": 34, "title": "Dark theme", "state": "closed", "reason": "not planned", "labels": ["enhancement"], "milestone": "v1.4", "assignees": [], "created": "2026-12-02", "closed": "2026-12-09", "updated": "2026-12-09" },
  { "number": 35, "title": "Cart empty after login", "state": "open", "labels": ["bug", "priority: high"], "milestone": "v1.4", "assignees": [], "created": "2026-12-05", "updated": "2026-12-06" },
  { "number": 37, "title": "Typo on the pay page", "state": "closed", "reason": "completed", "labels": ["bug", "good first issue"], "milestone": "v1.4", "assignees": ["mona-dev"], "created": "2026-12-08", "closed": "2026-12-10", "updated": "2026-12-10" },
  { "number": 38, "title": "It does not work", "state": "open", "labels": [], "milestone": null, "assignees": [], "created": "2026-12-10", "updated": "2026-12-10" },
  { "number": 40, "title": "Pay with wallet", "state": "open", "labels": ["enhancement"], "milestone": "v1.4", "assignees": ["sara-dev"], "created": "2026-12-12", "updated": "2026-12-19" }
]
~~~

~~~js query.mjs
// node query.mjs issues.json 'is:open label:bug no:assignee': نفس فكرة خانة الفلتر على GitHub
import { readFileSync } from 'node:fs'

export function parse(text) {
  return [...text.matchAll(/(-?)(\w+):(?:"([^"]*)"|(\S+))/g)]
    .map(([, not, key, quoted, plain]) => ({ not: !!not, key, value: quoted ?? plain }))
}
const day = (d, value) => {
  const [, op, want] = value.match(/^(>=|<=|>|<)?(.+)$/)
  return op === '>=' ? d >= want : op === '<=' ? d <= want : op === '>' ? d > want : op === '<' ? d < want : d === want
}
const tests = {
  is: (i, v) => v === 'issue' || i.state === v,
  label: (i, v) => v.split(',').some(one => i.labels.includes(one.replace(/"/g, ''))),
  assignee: (i, v) => i.assignees.includes(v),
  milestone: (i, v) => i.milestone === v,
  reason: (i, v) => i.reason === v,
  no: (i, v) => v === 'milestone' ? !i.milestone : v === 'label' ? !i.labels.length : !i.assignees.length,
  updated: (i, v) => day(i.updated, v),
}
export function search(issues, text) {
  const terms = parse(text)
  for (const t of terms) if (!tests[t.key]) throw new Error($__btفلتر مش معروف: $__{t.key}$__bt)
  return issues.filter(i => terms.every(t => tests[t.key](i, t.value) !== t.not))
}

if (process.argv[3]) {
  const found = search(JSON.parse(readFileSync(process.argv[2], 'utf8')), process.argv[3])
  for (const i of found) console.log($__bt#$__{i.number}  $__{i.title}$__bt)
  console.log($__bt$__{found.length} نتيجة$__bt)
}
~~~

~~~text node query.mjs issues.json "is:open label:bug no:assignee"
#35  Cart empty after login
1 نتيجة
~~~

~~~text node query.mjs issues.json "is:closed -reason:completed"
#34  Dark theme
1 نتيجة
~~~

- **[[every]]:** المسافة «و»، فكل الشروط لازم تنجح.
- **النفي في سطر واحد:** [[نتيجة !== t.not]]. لو [[not]] مفعّلة النتيجة بتتقلب.
- **فلتر مش معروف بيرمي خطأ:** لو سكت، [[asignee:sara]] (غلطة إملائية) كانت هتطلع كل حاجة وإنت فاكرها نتيجة.
- **التواريخ بتتقارن كنص:** شغالة لأن [[2026-12-01]] ترتيبه النصي هو ترتيبه الزمني.` },
            { lvl: 'تطبيق', t: R`الصندوق فيه ١٤٠ إشعار. اعمل خطة من ٤ خطوات توصله لتحت ١٠ النهارده، ومتتكررش: إيه اللي هتقفله، وإيه اللي هتغيّره في الإعدادات، وأنهي فلاتر هتحفظ. وبعدين نفّذها على حسابك.`, done: R`الصندوق تحت ١٠، وغيّرت Watch على ريبو واحد على الأقل.`, sol: R`1. **اللي حد مستنيني فيه:** [[reason:review-requested]] وبعدها [[reason:mention]]. رد أو راجع.
2. **الباقي مرة واحدة:** علّم الكل ← Done. لو فيه حاجة مهمة حد هيعمل منشن تاني.
3. **المصدر:** [[github.com/watching]]. أي ريبو مش بتشتغل فيه: Participating. أي مكتبة بتستخدمها: Custom ← Releases. ده اللي بيمنع التكرار.
4. **فلاتر محفوظة:** مراجعات، ومنشن، و [[reason:ci-activity]].

اللي بيعمل ١ و ٢ بس بيرجع لـ ١٤٠ بعد أسبوعين. الخطوة التالتة هي الحل، والباقي تنضيف.` },
            { lvl: 'تحدي', t: R`اكتب [[burnup.mjs]]: من نفس ملف الـ issues، لـ milestone معيّنة، اطبع كل يوم: خلص كام، وفاضل كام. وفي الآخر نسبتين: اللي GitHub بيعرضها، واللي اتعمل فعلًا.`, done: R`النسبتين مختلفتين (50 و 33)، وعرفت تقول ليه.`, sol: R`~~~js burnup.mjs
// node burnup.mjs issues.json v1.4 2026-12-01 2026-12-12: مفتوح، وخلص، واتلغى، يوم بيوم
import { readFileSync } from 'node:fs'
const [file, milestone, from, to] = process.argv.slice(2)
const issues = JSON.parse(readFileSync(file, 'utf8')).filter(i => i.milestone === milestone)

for (let d = new Date(from); d <= new Date(to); d.setUTCDate(d.getUTCDate() + 1)) {
  const day = d.toISOString().slice(0, 10)
  const there = issues.filter(i => i.created <= day)
  const closed = there.filter(i => i.closed && i.closed <= day)
  const done = closed.filter(i => i.reason === 'completed').length
  const open = there.length - closed.length
  console.log($__bt$__{day}  $__{'█'.repeat(done)}$__{'░'.repeat(open)}  $__{done} خلص، $__{open} مفتوح$__bt)
}
const closed = issues.filter(i => i.state === 'closed')
console.log($__btنسبة الـ milestone على GitHub: $__{Math.round(100 * closed.length / issues.length)}%$__bt)
console.log($__btاللي اتعمل فعلًا: $__{Math.round(100 * closed.filter(i => i.reason === 'completed').length / issues.length)}%$__bt)
~~~

~~~text node burnup.mjs issues.json v1.4 2026-12-01 2026-12-12
2026-12-01  ░░  0 خلص، 2 مفتوح
2026-12-02  ░░░  0 خلص، 3 مفتوح
2026-12-03  ░░░  0 خلص، 3 مفتوح
2026-12-04  █░░  1 خلص، 2 مفتوح
2026-12-05  █░░░  1 خلص، 3 مفتوح
2026-12-06  █░░░  1 خلص، 3 مفتوح
2026-12-07  █░░░  1 خلص، 3 مفتوح
2026-12-08  █░░░░  1 خلص، 4 مفتوح
2026-12-09  █░░░  1 خلص، 3 مفتوح
2026-12-10  ██░░  2 خلص، 2 مفتوح
2026-12-11  ██░░  2 خلص، 2 مفتوح
2026-12-12  ██░░░  2 خلص، 3 مفتوح
نسبة الـ milestone على GitHub: 50%
اللي اتعمل فعلًا: 33%
~~~

- **[[created <= day]]:** الـ issue اللي اتعملت يوم ١٢ مينفعش تتحسب يوم ١. من غيرها الرسم هيبان كأن الشغل كله كان معروف من الأول.
- **يوم ٩:** المفتوح قل من غير ما «خلص» يزيد. دي [[Dark theme]] اتلغت.
- **[[setUTCDate]]** مش [[setDate]]: مع التوقيت المحلي، يوم تغيير الساعة ممكن يتكرر أو يتنط.
- لو عايز البيانات الحقيقية: الـ REST API بيرجّع نفس الخانات (درس «webhooks و REST API»).` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > q.mjs <<'JS'
const data = [{ n: 31, s: 'closed', r: 'completed', l: ['bug', 'priority: high'], a: ['sara'] }, { n: 34, s: 'closed', r: 'not planned', l: ['enhancement'], a: [] },
  { n: 35, s: 'open', l: ['bug', 'priority: high'], a: [] }, { n: 38, s: 'open', l: [], a: [] }]
const T = { is: (i, v) => i.s === v, label: (i, v) => v.split(',').some(x => i.l.includes(x)), no: (i, v) => v === 'label' ? !i.l.length : !i.a.length, reason: (i, v) => i.r === v }
const run = q => data.filter(i => [...q.matchAll(/(-?)(\w+):(?:"([^"]*)"|(\S+))/g)].every(([, not, k, a, b]) => T[k](i, a ?? b) !== !!not)).map(i => i.n).join(',')
for (const q of ['is:open label:bug no:assignee', 'is:open label:"priority: high"', 'label:bug,enhancement', 'is:closed -reason:completed', 'is:open no:label']) console.log(q, '=>', run(q))
JS
node q.mjs`, expect: [R`is:open label:bug no:assignee => 35`, R`label:bug,enhancement => 31,34,35`, R`is:closed -reason:completed => 34`, R`is:open no:label => 38`] },
          ],
        },

        {
          cmd: "roles و teams و rulesets",
          title: "مين يقدر على إيه: الأدوار، والفرق، وقواعد الحماية، وسجل كل حركة",
          learn: R`تدي كل واحد أقل صلاحية تكفي شغله، وتعرف الصلاحية اللي عند حد جاية منين، وتفهم كذا ruleset على نفس الـ branch بيتجمعوا إزاي، وتقرا الـ audit log بعد ما حاجة تحصل.`,
          out: R`[[access.mjs]] قال إن صلاحية omar-dev admin جاية [[direct]] مش من فريق، وإنها السبب في إن الحماية اتخطّت.`,
          desc: R`أول ما الريبو يبقى فيه حد غيرك، بييجي السؤال: يقدر يعمل إيه؟ في حساب شخصي الإجابة اختيار واحد. في organization فيه أدوار، وفرق، وصلاحية عامة للكل، وقواعد على الـ branches، وكلهم بيشتغلوا مع بعض.

هنبني شركة صغيرة في ملف JSON، ونحسب صلاحية كل واحد فيها زي GitHub، ونشوف فين الثغرة.

خطوات الموقع نفسه من التوثيق الرسمي، مش متجرّبة على حساب حقيقي. اللي بيتشغّل هنا: حساب الصلاحيات والقواعد وقراية السجل.`,
          example: R`node access.mjs org.json
node access.mjs org.json omar-dev
node rulesets.mjs rules.json main release/1.4/hotfix
node audit.mjs audit.json
node org-review.mjs org.json org-last.json`,
          lines: [
            R`كل الناس على كل الريبوهات: الدور النهائي، وجاي منين.`,
            R`واحد بس. ده السؤال اللي بتسأله يوم ما حد يمشي أو يغيّر فريقه.`,
            R`القواعد اللي هتنطبق فعلًا على كل branch، بعد ما كل الـ rulesets تتجمع.`,
            R`من ملف السجل: الأحداث الحساسة بس، ومين عمل كام منهم ورا بعض.`,
            R`مراجعة شهرية: ملاحظات على الوضع، وإيه اللي اتغيّر من آخر مرة (مشروع الفكرة في الوحدة).`,
          ],
          try: R`في [[org.json]] (في الشرح) sara-dev في فريقين: engineering (عنده [[read]] على shop-api) و leads (عنده [[maintain]] عليه). والصلاحية العامة [[read]]. هتاخد إيه؟ احسبها الأول وبعدين شغّل.`,
          sol: R`[[maintain]]. الأعلى بيكسب، مش الأخير ولا المتوسط.

~~~text node access.mjs org.json   (سطر sara)
sara-dev   shop-api    maintain  team leads
~~~

وده معناه إنك مش بتقدر **تقلّل** صلاحية حد بإنك تضيفه لفريق أضعف. لازم تشيل المصدر الأعلى.`,
          teach: R`## ١. ريبو على حساب شخصي: اختيارين بس

| | يقدر على |
|---|---|
| **Owner** (إنت) | كل حاجة: الإعدادات، والمسح، والخاص والعام، ودعوة ناس |
| **Collaborator** | يرفع، ويدمج، ويدير الـ issues والـ labels والـ releases |

الدعوة من Settings ← Collaborators ← Add people، وبيوصله إيميل لازم يوافق عليه. ومفيش «قراءة بس» هنا: أي collaborator بيكتب. عايز درجات أدق؟ انقل الريبو لـ organization (مجانية).

وفي نفس الصفحة: نقل الريبو لحد تاني (Transfer)، وتغيير اسمه (والروابط القديمة بتتحوّل لوحدها)، وتغيير الـ branch الأساسي.

---

## ٢. Organization: ستة أدوار على الريبو

| الدور | لمين | يزوّد على اللي قبله |
|---|---|---|
| **Read** | اللي بيتفرج ويناقش | يفتح issues ويعلّق ويعمل fork |
| **Triage** | اللي بيفرز البلاغات | labels، و assign، وقفل وفتح |
| **Moderate** | اللي بيدير النقاش | يعدّل كلام غيره في الـ issues، ويقفل النقاش |
| **Write** | المطوّرين | push، ودمج PR، و releases، و secrets الـ Actions |
| **Maintain** | مدير المشروع | إعدادات الريبو العادية، من غير الخطيرة |
| **Admin** | واحد أو اتنين | الصلاحيات، والأمان، والمسح |

**Moderate** جديد، فهتلاقي شروحات كتير (ومنهج الشهادة) بتقول خمسة. وفيه سطر في الجدول الرسمي بيفاجئ ناس: اللي معاه read يقدر **يكتب review**، بس الموافقة بتاعته **مبتتحسبش** في الـ required approvals. لازم write.

### وأدوار على الـ organization نفسها

- **Owner:** كل حاجة في كل ريبو. خليهم **اتنين على الأقل** وقليلين.
- **Member:** الافتراضي.
- **Billing manager** للفواتير بس، و **Security manager** يشوف تنبيهات الأمان في كل الريبوهات، و **Moderator** يحظر ويخفي تعليقات.
- **Outside collaborator:** حد من بره (مستقل مثلًا)، عنده ريبو أو اتنين ومش عضو. مبياخدش الصلاحية العامة.

---

## ٣. الصلاحية بتيجي منين؟

أربع مصادر، وكلهم شغالين مع بعض:

1. **Base permission:** اللي كل عضو بياخده على كل ريبو.
2. **Team:** الفريق عنده دور على ريبو. والفريق اللي جوه فريق **بيورث** اللي فوقه.
3. **Direct:** الشخص متضاف للريبو بالاسم.
4. **Owner:** admin على كله.

والنتيجة **الأعلى**. دي شركة صغيرة:

~~~json org.json
{
  "base": "read",
  "owners": ["ahmed-dev"],
  "members": ["ahmed-dev", "sara-dev", "mona-dev", "omar-dev"],
  "outside": { "lina-ext": { "shop-web": "write" } },
  "teams": {
    "engineering": { "members": ["sara-dev"], "repos": { "shop-web": "triage", "shop-api": "read" } },
    "backend": { "parent": "engineering", "members": ["mona-dev"], "repos": { "shop-api": "write" } },
    "leads": { "members": ["sara-dev"], "repos": { "shop-api": "maintain" } }
  },
  "direct": { "omar-dev": { "shop-web": "admin" } },
  "repos": { "shop-web": "private", "shop-api": "private", "design-kit": "public" }
}
~~~

~~~text node access.mjs org.json
ahmed-dev  shop-web    admin     owner
ahmed-dev  shop-api    admin     owner
ahmed-dev  design-kit  admin     owner
sara-dev   shop-web    triage    team engineering
sara-dev   shop-api    maintain  team leads
sara-dev   design-kit  read      base
mona-dev   shop-web    triage    team backend ← engineering
mona-dev   shop-api    write     team backend
mona-dev   design-kit  read      base
omar-dev   shop-web    admin     direct
omar-dev   shop-api    read      base
omar-dev   design-kit  read      base
lina-ext   shop-web    write     outside
lina-ext   shop-api    none      -
lina-ext   design-kit  read      public
~~~

اقرا تلات سطور:

- **mona على shop-web:** مش في فريق engineering، بس backend **جوه** engineering فورثت [[triage]].
- **omar على shop-web:** [[admin]] ومصدرها [[direct]]. حد ضافه بالاسم في يوم مستعجل. مش هيظهر في أي فريق، ومحدش هيفتكره لما يمشي.
- **lina على design-kit:** [[read]] لأن الريبو عام، مش لأننا اديناها حاجة.

> **القاعدة:** الصلاحية للفريق، والناس جوه الفريق. حد مشي؟ شيله من مكان واحد. ولو base permission = [[write]]، كل اللي فوق مالوش معنى.

الفرق كمان للمنشن والمراجعة: [[@acme-co/backend]] بيوصل للفريق واللي تحته. والفريق ممكن يبقى **secret** فميظهرش غير لأعضائه.

---

## ٤. خاص، وعام، و internal

| النوع | مين يشوفه |
|---|---|
| **Public** | أي حد على الإنترنت |
| **Private** | إنت واللي اديتهم بس |
| **Internal** | كل أعضاء الـ enterprise (مش موجود بره Enterprise) |

تغيير النوع زرار صغير وعواقبه كبيرة:

- **خاص ← عام:** كل التاريخ بقى مرئي، مش آخر نسخة بس. ولوجات الـ Actions القديمة كمان. والـ push rulesets بتقف. افحص الأسرار الأول (درس «فحص أسرار قبل الـ commit»).
- **عام ← خاص:** النجوم والمتابعين **بيتمسحوا**. والـ forks العامة بتفضل عامة ومنفصلة، يعني اللي اتنشر اتنشر. وموقع Pages بيقف على الخطة المجانية.

---

## ٥. Rulesets: كذا قاعدة على نفس الـ branch

القواعد نفسها (PR، ومراجعة، وفحوصات، ومنع force push) في درس «branch protection و CODEOWNERS». الجديد هنا إنهم **بيتجمعوا**. أربع rulesets:

~~~json rules.json
[
  { "name": "main", "enforcement": "active", "include": ["main"], "rules": { "pull_request": { "approvals": 1, "codeOwners": true }, "force_push": "block", "deletion": "block" } },
  { "name": "releases", "enforcement": "active", "include": ["release/**/*"], "rules": { "pull_request": { "approvals": 2, "codeOwners": false }, "linear_history": true } },
  { "name": "everything", "enforcement": "active", "include": ["**/*"], "exclude": ["sandbox/**/*"], "rules": { "signed_commits": true, "pull_request": { "approvals": 1, "codeOwners": true } } },
  { "name": "old try", "enforcement": "disabled", "include": ["**/*"], "rules": { "creation": "block" } }
]
~~~

~~~text node rulesets.mjs rules.json main release/1.4/hotfix sandbox/try
main  ← main + everything
   pull_request: {"approvals":1,"codeOwners":true}
   force_push: "block"
   deletion: "block"
   signed_commits: true
release/1.4/hotfix  ← releases + everything
   pull_request: {"approvals":2,"codeOwners":true}
   linear_history: true
   signed_commits: true
sandbox/try  ← ولا حاجة
~~~

بص على [[release/1.4/hotfix]]: واحدة عايزة موافقتين، والتانية موافقة واحدة ومعاها CODEOWNERS. طلع **٢ ومعاها CODEOWNERS**. مفيش أولوية بينهم، كله بينطبق، ولو نفس القاعدة اتكررت الأشد بيكسب.

| | Branch protection (القديم) | Ruleset |
|---|---|---|
| كام واحد على نفس الـ branch | واحد بس | كذا واحد وبيتجمعوا |
| تقفله مؤقتًا | لازم تمسحه | [[Disabled]] وهو مكانه |
| مين يشوفه | الأدمن | أي حد بيقرا الريبو |
| على مستوى الشركة | لأ | أيوه، في خطط Team و Enterprise |
| يمنع ملفات بالحجم أو الامتداد | لأ | أيوه، اسمه push ruleset |

الاتنين شغالين جنب بعض. في مشروع جديد اختار rulesets.

**فخ النجمة:** الأنماط هنا [[fnmatch]]، والنجمة **مبتعدّيش** الشرطة. [[release/*]] بتحمي [[release/1.4]] ومش بتحمي [[release/1.4/hotfix]]. للاتنين: [[release/**/*]].

**فخ الـ bypass:** كل ruleset فيه قايمة ناس بتتخطاه. لو فيها «Repository admin»، يبقى omar بتاعنا فوق القواعد. حط bot أو فريق صغير.

---

## ٦. Audit log: مين عمل كده؟

صحيت لقيت الريبو بقى عام. Organization ← Settings ← Logs ← Audit log، للـ owners بس، وفيه آخر ١٨٠ يوم (وبيعرض ٣ شهور لو متكتبش تاريخ). كل حدث اسمه [[نوع.حركة]]:

~~~text في خانة البحث
action:repo.access repo:acme-co/shop-web
actor:omar-dev created:>=2026-12-01
operation:remove -actor:deploy-bot
~~~

مفيهوش بحث بكلام عادي. ومن **Export** بينزل JSON أو CSV، فتقدر تسأله أي سؤال:

~~~text node audit.mjs audit.json
2026-12-12 09:15  omar-dev  تخطّى حماية الـ branch  acme-co/shop-web
2026-12-12 09:20  omar-dev  عدّل قواعد الحماية  acme-co/shop-web
2026-12-12 09:25  omar-dev  غيّر الريبو بين عام وخاص  acme-co/shop-web
2026-12-13 09:00  omar-dev  دخّل حد من بره (lina-ext)  acme-co/shop-web

! omar-dev: 3 أحداث حساسة في أقل من ساعة

4 من 7
~~~

القصة كاملة في أربع سطور: omar تخطّى الحماية، وعدّل القواعد، وغيّر الريبو، وكله في عشر دقايق. ممكن يكون شغل مقصود، وممكن حسابه اتسرق. في الحالتين أول حركة: **كلّمه بره GitHub**، ولو مش هو، شيل صلاحيته واقفل جلساته.

---

## ٧. Enterprise Managed Users (EMU)

الشركات الكبيرة عندها مشكلة: الموظف داخل بحسابه الشخصي، ولما يمشي الحساب معاه. في EMU **الشركة هي اللي بتعمل الحساب** من نظام الموظفين بتاعها (زي Entra ID أو Okta):

| | حساب شخصي عضو في الشركة | Managed user |
|---|---|---|
| مين عمله | الموظف | الشركة تلقائي، أول ما يتوظف |
| بيدخل بـ | كلمة سر أو passkey | دخول الشركة بس |
| الاسم والإيميل | هو بيغيّرهم | جايين من الشركة ومبيتغيّروش |
| open source بره | عادي | **ممنوع**: مفيش محتوى عام ولا مساهمة بره |
| يوم ما يمشي | لازم حد يشيله | بيتقفل لوحده |

عشان كده اللي عنده حساب EMU غالبًا عنده حساب شخصي تاني. والشهادة بتسأل في ده: EMU = **الشركة بتتحكم في الحساب نفسه**، مش في عضويته بس.

ومن نفس المكان (الـ enterprise أو الـ organization) بتتحدد سياسات Copilot: أنهي ميزات ومين ياخد مقعد. تفاصيلها في الدرس الجاي.

## الخلاصة

- الصلاحية = الأعلى من: العامة، والفريق (واللي فوقه)، والمباشر، و owner.
- اديها للفرق مش للناس. و base = read. و owners اتنين.
- rulesets بيتجمعوا والأشد بيكسب. والنجمة مبتعدّيش [[/]].
- عام ← خاص بيمسح النجوم. وخاص ← عام بينشر التاريخ كله.`,
          deep: {
            why: R`حساب واحد متسرّب ضرره قد صلاحيته. لو كل الفريق admin «عشان نخلص»، أضعف كلمة سر فيهم بتقدر تمسح كل حاجة. و«أقل صلاحية» مش عدم ثقة في الناس، هي بتصغّر اللي ممكن يحصل لما حد يغلط أو حسابه يتاخد.`,
            how: R`GitHub مبيخزّنش «صلاحية sara». بيخزّن المصادر، وبيحسب الأعلى في كل طلب. عشان كده شيل واحد من فريق بيبان فورًا، وعشان كده برضه مفيش حاجة اسمها «امنع الشخص ده»: مفيش دور سالب. والـ rulesets نفس الفكرة بالعكس: الصلاحيات بتاخد الأوسع، والقواعد بتاخد الأشد.`,
            when: R`راجع الأدوار كل شهر أو كل ما حد يمشي. و CODEOWNERS محتاج إن الفريق يكون عنده write فعلي، وإلا GitHub بيتجاهله في سكوت. والـ audit log يتفتح **قبل** المشكلة مرة، عشان تعرف شكل اليوم العادي.`,
            mistakes: R`owner واحد ومسافر. و«حطيته admin يومين» من سنة. و [[release/*]] فاكرينها بتحمي كل اللي تحتها. و required approvals = ١ والمراجع الوحيد معاه read، فالـ PR واقف ومحدش فاهم ليه. وتحويل ريبو لخاص «شوية» ورجوعه، والنجوم راحت.`,
          },
          ref: [
            { t: "GitHub: Repository roles for an organization", url: "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization" },
            { t: "GitHub: About organization teams", url: "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams" },
            { t: "GitHub: About rulesets", url: "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets" },
            { t: "GitHub: Setting repository visibility", url: "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility" },
            { t: "GitHub: Reviewing the audit log", url: "https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization" },
            { t: "GitHub: Enterprise Managed Users", url: "https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/enterprise-managed-users" },
            { t: "Pro Git: Managing an organization", url: "https://git-scm.com/book/en/v2/GitHub-Managing-an-organization" },
          ],
          pre: ["git/branch protection و CODEOWNERS", { to: "git/2FA و passkeys و tokens", why: R`أنواع الحسابات والخطط` }],
          practice: [
            { lvl: 'سريع', t: R`أقل دور يكفي: (١) بيحط labels ويقفل المكرر. (٢) بيكتب كود ويدمج. (٣) مستقل لتلات أسابيع على ريبو واحد. (٤) محاسب بيدفع الفاتورة. (٥) فريق الأمان عايز يشوف تنبيهات كل الريبوهات. (٦) بيغيّر وصف الريبو والـ topics ومش محتاج يمسحه.`, done: R`ست إجابات، ومفيش admin ولا مرة.`, sol: R`1. Triage.
2. Write.
3. Outside collaborator بـ write على الريبو ده، وميعاد في الـ calendar تشيله فيه.
4. Billing manager.
5. Security manager للفريق.
6. Maintain.

الغلط الشائع في التالتة: تضيفه عضو. العضو بياخد الـ base permission على **كل** الريبوهات، فهيشوف مشاريع ملهوش دعوة بيها.` },
            { lvl: 'تطبيق', t: R`اكتب [[access.mjs]]: من ملف الـ organization، احسب الدور النهائي لكل شخص على كل ريبو، ومصدره. لازم يدعم الفريق اللي جوه فريق، والمباشر، واللي من بره، والعام.`, done: R`mona على shop-web طلعت [[triage]] ومصدرها [[backend ← engineering]].`, sol: R`~~~js access.mjs
// node access.mjs org.json [user]: كل واحد يقدر على إيه، والصلاحية دي جاية منين
import { readFileSync } from 'node:fs'
export const RANK = ['none', 'read', 'triage', 'moderate', 'write', 'maintain', 'admin']

const chain = (org, team) => team ? [team, ...chain(org, org.teams[team].parent)] : []

export function sources(org, user, repo) {
  if (org.owners.includes(user)) return [['admin', 'owner']]
  const out = []
  if (org.members.includes(user)) {
    out.push([org.base, 'base'])
    for (const [name, team] of Object.entries(org.teams)) {
      if (!team.members.includes(user)) continue
      for (const up of chain(org, name)) {                      // الفريق بيورث صلاحية اللي فوقه
        const role = org.teams[up].repos[repo]
        if (role) out.push([role, up === name ? $__btteam $__{name}$__bt : $__btteam $__{name} ← $__{up}$__bt])
      }
    }
  }
  for (const [role, from] of [[org.direct[user]?.[repo], 'direct'], [org.outside[user]?.[repo], 'outside']])
    if (role) out.push([role, from])
  if (org.repos[repo] === 'public') out.push(['read', 'public'])
  return out
}

export function effective(org, user, repo) {
  return sources(org, user, repo).reduce((best, s) => RANK.indexOf(s[0]) > RANK.indexOf(best[0]) ? s : best, ['none', '-'])
}

if (process.argv[1].endsWith('access.mjs')) {
  const org = JSON.parse(readFileSync(process.argv[2], 'utf8'))
  const people = process.argv[3] ? [process.argv[3]] : [...org.members, ...Object.keys(org.outside)]
  for (const user of people) for (const repo of Object.keys(org.repos)) {
    const [role, from] = effective(org, user, repo)
    console.log($__bt$__{user.padEnd(10)} $__{repo.padEnd(11)} $__{role.padEnd(9)} $__{from}$__bt)
  }
}
~~~

~~~text node access.mjs org.json
ahmed-dev  shop-web    admin     owner
ahmed-dev  shop-api    admin     owner
ahmed-dev  design-kit  admin     owner
sara-dev   shop-web    triage    team engineering
sara-dev   shop-api    maintain  team leads
sara-dev   design-kit  read      base
mona-dev   shop-web    triage    team backend ← engineering
mona-dev   shop-api    write     team backend
mona-dev   design-kit  read      base
omar-dev   shop-web    admin     direct
omar-dev   shop-api    read      base
omar-dev   design-kit  read      base
lina-ext   shop-web    write     outside
lina-ext   shop-api    none      -
lina-ext   design-kit  read      public
~~~

- **[[chain]]** بتنادي نفسها: الفريق، وأبوه، وأبو أبوه. شجرة الفرق ممكن تبقى أعمق من مستويين.
- **[[sources]] منفصلة عن [[effective]]:** الأولى بترجّع كل المصادر. يوم ما تشيل حد، الأعلى هيختفي والتاني هيظهر، فلازم تشوفهم كلهم.
- **اللي من بره مبياخدش base:** شوف lina على shop-api، طلعت [[none]].
- [[RANK]] مصفوفة بالترتيب، والمقارنة برقم المكان. لو قارنت النص، [[write]] أكبر من [[admin]] أبجديًا.` },
            { lvl: 'تطبيق', t: R`اكتب [[rulesets.mjs]]: من ملف rulesets واسم branch، اطبع أنهي منهم بينطبق والقواعد بعد التجميع. وخلّي اختبارك يثبت إن [[release/*]] مش بتمسك [[release/1.4/hotfix]].`, done: R`[[release/1.4/hotfix]] طلع عليه موافقتين و CODEOWNERS، و [[sandbox/try]] مفيش عليه حاجة.`, sol: R`~~~js rulesets.mjs
// node rulesets.mjs rules.json <branch>...: أنهي قواعد هتنطبق فعلًا، بعد دمج كل الـ rulesets
import { readFileSync } from 'node:fs'

// fnmatch بتاع GitHub: النجمة مبتعدّيش الشرطة، و **/ بتعدّي أي عدد
export const match = (pattern, name) => new RegExp('^' + pattern.split(/(\*\*\/|\*|\?)/).map(x =>
  x === '**/' ? '(?:[^/]+/)*' : x === '*' ? '[^/]*' : x === '?' ? '[^/]' : x.replace(/[.+^$(){}|\\]/g, '\\$&')).join('') + '$').test(name)

const strict = (a, b) => typeof a === 'object' && a
  ? Object.fromEntries(Object.keys({ ...a, ...b }).map(k => [k, strict(a[k], b?.[k])]))
  : typeof a === 'number' ? Math.max(a, b ?? a) : a || b          // الأشد بيكسب

export function rulesFor(sets, branch) {
  const on = sets.filter(s => s.enforcement === 'active' &&
    s.include.some(p => match(p, branch)) && !(s.exclude ?? []).some(p => match(p, branch)))
  const rules = {}
  for (const s of on) for (const [k, v] of Object.entries(s.rules)) rules[k] = k in rules ? strict(rules[k], v) : v
  return { from: on.map(s => s.name), rules }
}

if (process.argv[2]) {
  const sets = JSON.parse(readFileSync(process.argv[2], 'utf8'))
  for (const b of process.argv.slice(3)) {
    const { from, rules } = rulesFor(sets, b)
    console.log($__bt$__{b}  ← $__{from.join(' + ') || 'ولا حاجة'}$__bt)
    for (const [k, v] of Object.entries(rules)) console.log($__bt   $__{k}: $__{JSON.stringify(v)}$__bt)
  }
}
~~~

~~~bash
node -e "import('./rulesets.mjs').then(({ match }) => {
  console.log(match('release/*', 'release/1.4'), match('release/*', 'release/1.4/hotfix'))
  console.log(match('release/**/*', 'release/1.4/hotfix'), match('release/**/*', 'release/1.4')) })"
~~~

~~~text الناتج
true false
true true
~~~

- **[[strict]]:** الرقم بياخد الأكبر، و true بتكسب، والـ object بيدخل جواه خانة خانة. عشان كده طلع ٢ من واحدة و [[codeOwners]] من التانية.
- **[[enforcement]]:** الـ ruleset المقفول موجود في الملف ومبيتحسبش. دي ميزة عن branch protection: تطفيه من غير ما تنساه.` },
            { lvl: 'تطبيق', t: R`عندك ملف Export من الـ audit log (في الشرح شكله). اكتب [[audit.mjs]] يطلّع الأحداث الحساسة بس بالترتيب، ويصرخ لو نفس الشخص عمل ٣ منهم في ساعة. وبعدها اكتب رسالة من ٣ سطور لصاحب الحساب.`, done: R`طلع ٤ من ٧، وتنبيه على omar-dev، والرسالة مفيهاش اتهام.`, sol: R`~~~json audit.json
[
  { "created_at": 1796634000000, "action": "repo.create", "actor": "sara-dev", "repo": "acme-co/shop-api" },
  { "created_at": 1796720400000, "action": "team.add_member", "actor": "ahmed-dev", "user": "mona-dev", "data": { "team": "acme-co/backend" } },
  { "created_at": 1797066900000, "action": "protected_branch.policy_override", "actor": "omar-dev", "repo": "acme-co/shop-web" },
  { "created_at": 1797067200000, "action": "repository_ruleset.update", "actor": "omar-dev", "repo": "acme-co/shop-web" },
  { "created_at": 1797067500000, "action": "repo.access", "actor": "omar-dev", "repo": "acme-co/shop-web" },
  { "created_at": 1797152400000, "action": "org.add_outside_collaborator", "actor": "omar-dev", "user": "lina-ext", "repo": "acme-co/shop-web" },
  { "created_at": 1797238800000, "action": "repo.create", "actor": "mona-dev", "repo": "acme-co/design-kit" }
]
~~~

~~~js audit.mjs
// node audit.mjs audit.json: الأحداث اللي تستاهل حد يبص عليها، من ملف Export بتاع الـ audit log
import { readFileSync } from 'node:fs'

const WATCH = {
  'protected_branch.policy_override': 'تخطّى حماية الـ branch',
  'repository_ruleset.update': 'عدّل قواعد الحماية',
  'repository_ruleset.destroy': 'مسح قواعد الحماية',
  'repo.access': 'غيّر الريبو بين عام وخاص',
  'repo.destroy': 'مسح ريبو',
  'org.add_outside_collaborator': 'دخّل حد من بره',
  'org.update_member': 'غيّر دور عضو',
}
const events = JSON.parse(readFileSync(process.argv[2], 'utf8')).sort((a, b) => a.created_at - b.created_at)
const hits = events.filter(e => WATCH[e.action])
for (const e of hits) {
  const when = new Date(e.created_at).toISOString().slice(0, 16).replace('T', ' ')
  console.log($__bt$__{when}  $__{e.actor.padEnd(9)} $__{WATCH[e.action]}$__{e.user ? $__bt ($__{e.user})$__bt : ''}  $__{e.repo ?? ''}$__bt)
}
const HOUR = 3600e3
for (const actor of new Set(hits.map(e => e.actor))) {
  const mine = hits.filter(e => e.actor === actor)
  const burst = mine.filter(e => Math.abs(e.created_at - mine[0].created_at) <= HOUR)
  if (burst.length >= 3) console.log($__bt\n! $__{actor}: $__{burst.length} أحداث حساسة في أقل من ساعة$__bt)
}
console.log($__bt\n$__{hits.length} من $__{events.length}$__bt)
~~~

~~~text node audit.mjs audit.json
2026-12-12 09:15  omar-dev  تخطّى حماية الـ branch  acme-co/shop-web
2026-12-12 09:20  omar-dev  عدّل قواعد الحماية  acme-co/shop-web
2026-12-12 09:25  omar-dev  غيّر الريبو بين عام وخاص  acme-co/shop-web
2026-12-13 09:00  omar-dev  دخّل حد من بره (lina-ext)  acme-co/shop-web

! omar-dev: 3 أحداث حساسة في أقل من ساعة

4 من 7
~~~

الرسالة، على الموبايل مش على GitHub:

> أهلا عمر. الساعة ١١:١٥ يوم السبت من حسابك اتخطّت حماية main في shop-web، والريبو اتغيّر نوعه. إنت اللي عملتها؟ لو لأ، متدخلش من نفس الجهاز، وأنا هقفل الجلسات دلوقتي.

[[created_at]] بالملي ثانية من 1970 وبتوقيت UTC، فالسكربت طبع 09:15 وهي ١١:١٥ عندنا. غلطة ساعتين في تحقيق زي ده بتوديك لشخص تاني.` },
            { lvl: 'تحدي', t: R`«يوم ما حد يمشي»: اكتب [[offboard.mjs]] بياخد اسم، ويطبع كل حاجة لازم تتشال بالترتيب، ويقول لو الريبو هيفضل من غير حد عنده admin أو الفريق هيفضى.`, done: R`على mona-dev بيقول إن backend هيفضى، وعلى omar-dev بيقول إن صلاحيته مباشرة.`, sol: R`~~~js offboard.mjs
// node offboard.mjs org.json <user>
import { readFileSync } from 'node:fs'
import { sources } from './access.mjs'

const [file, user] = process.argv.slice(2)
const org = JSON.parse(readFileSync(file, 'utf8'))
const known = org.members.includes(user) || user in org.outside
if (!known) { console.error($__bt$__{user} مش في الـ organization$__bt); process.exit(2) }

const steps = []
for (const [name, t] of Object.entries(org.teams)) if (t.members.includes(user))
  steps.push($__btفريق $__{name}$__{t.members.length === 1 ? '  ! هيفضى، وأي CODEOWNERS عليه هيقف' : ''}$__bt)
for (const repo of Object.keys(org.repos)) for (const [role, from] of sources(org, user, repo))
  if (from === 'direct' || from === 'outside') steps.push($__btصلاحية $__{role} على $__{repo} ($__{from})$__bt)
if (org.owners.includes(user)) steps.unshift('دور owner' + (org.owners.length === 1 ? '  ! مفيش owner تاني. وقّف وعيّن واحد الأول' : ''))
steps.push(org.members.includes(user) ? 'العضوية نفسها' : 'وجوده كـ outside collaborator')

console.log($__bt$__{user}:$__bt)
steps.forEach((s, i) => console.log($__bt  $__{i + 1}. $__{s}$__bt))
console.log('  وبإيدك: deploy keys والـ secrets اللي كان يعرفها، والـ PRs المفتوحة، وأي bot باسمه')
~~~

~~~text node offboard.mjs org.json omar-dev   و   mona-dev   و   ahmed-dev
omar-dev:
  1. صلاحية admin على shop-web (direct)
  2. العضوية نفسها
  وبإيدك: deploy keys والـ secrets اللي كان يعرفها، والـ PRs المفتوحة، وأي bot باسمه
mona-dev:
  1. فريق backend  ! هيفضى، وأي CODEOWNERS عليه هيقف
  2. العضوية نفسها
  وبإيدك: deploy keys والـ secrets اللي كان يعرفها، والـ PRs المفتوحة، وأي bot باسمه
ahmed-dev:
  1. دور owner  ! مفيش owner تاني. وقّف وعيّن واحد الأول
  2. العضوية نفسها
  وبإيدك: deploy keys والـ secrets اللي كان يعرفها، والـ PRs المفتوحة، وأي bot باسمه
~~~

- شيل العضوية من الأول بيشيل كل ده مرة واحدة، فليه القايمة؟ عشان **اللي هيتكسر**: فريق فاضي معناه إن PRs في shop-api مش هتلاقي مراجع.
- **أول حاجة دور owner**، لأنه الوحيد اللي ممكن يقفل الشركة كلها.
- السطر الأخير بره GitHub ومفيش API بيقوله. الـ secret اللي حد قراه لازم يتغيّر، مش يتشال من الشخص.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > a.mjs <<'JS'
const RANK = ['none', 'read', 'triage', 'moderate', 'write', 'maintain', 'admin']
const teams = { engineering: { repos: { web: 'triage' } }, backend: { parent: 'engineering', repos: { api: 'write' } } }
const up = t => t ? [t, ...up(teams[t].parent)] : []
const best = (team, repo, base) => up(team).map(t => teams[t].repos[repo] ?? 'none').concat(base).sort((a, b) => RANK.indexOf(b) - RANK.indexOf(a))[0]
console.log('web', best('backend', 'web', 'read')); console.log('api', best('backend', 'api', 'read'))
const match = (p, n) => new RegExp('^' + p.split(/(\*\*\/|\*)/).map(x => x === '**/' ? '(?:[^/]+/)*' : x === '*' ? '[^/]*' : x.replace(/\./g, '\\.')).join('') + '$').test(n)
console.log('star', match('release/*', 'release/1.4'), match('release/*', 'release/1.4/hotfix'), match('release/**/*', 'release/1.4/hotfix'))
console.log('layer', JSON.stringify([{ a: 1, c: true }, { a: 2, c: false }].reduce((x, y) => ({ a: Math.max(x.a, y.a), c: x.c || y.c }))))
JS
node a.mjs`, expect: [R`web triage`, R`api write`, R`star true false true`, R`layer {"a":2,"c":true}`] },
          ],
        },

        {
          cmd: "Copilot و Codespaces و github.dev",
          title: "مساعد بيكتب معاك، وجهاز تطوير في المتصفح: إمتى تستخدم أنهي",
          learn: R`تفرّق بين اقتراح Copilot والـ agent mode والـ cloud agent، وتختار الخطة، وتكتبله تعليمات المشروع، وتراجع اللي كتبه. وتفتح المشروع في github.dev أو Codespace وتعرف الفرق والتكلفة.`,
          out: R`container جوه فيه نسخة Node تانية غير اللي على جهازك، بنيته من ملف واحد. وكود من agent اختباراته خضرا وفيه غلطتين لقيتهم.`,
          desc: R`تلات أدوات بتسألك الشهادة عنهم وبتقابلهم في أي شركة: **Copilot** بيساعدك في الكود، و **Codespaces** جهاز تطوير كامل على السحابة، و **github.dev** محرر خفيف في المتصفح.

الواجهة والأسعار هنا من التوثيق الرسمي وبتتغيّر كتير. اللي هنجرّبه بجد: الـ dev container على جهازك، وتعليمات Copilot، ومراجعة كود كتبه agent.`,
          example: R`node which-instructions.mjs repo api/orders.test.mjs web/cart.css
npx @devcontainers/cli up --workspace-folder notes-lab
npx @devcontainers/cli exec --workspace-folder notes-lab node -v
npx @devcontainers/cli up --workspace-folder notes-lab --remove-existing-container
node codespace-cost.mjs usage.json`,
          lines: [
            R`أنهي ملفات تعليمات Copilot هياخدها مع كل ملف.`,
            R`بيبني نفس البيئة اللي Codespaces بيبنيها، بس على Docker عندك.`,
            R`أمر جوه الـ container. النسخة غير اللي على جهازك.`,
            R`rebuild: بيرمي الـ container ويعمل واحد جديد من الملف.`,
            R`تحسب الشهر: ساعات × cores، والتخزين حتى لو واقف.`,
          ],
          try: R`افتح أي ريبو عام على GitHub وإنت داخل بحسابك، واضغط على النقطة [[.]] في الكيبورد. إيه اللي اتفتح؟ وجرّب تفتح Terminal فيه.`,
          sol: R`VS Code في المتصفح، والعنوان بقى [[github.dev]]. وكل الملفات قدامك في ثواني من غير clone.

الترمنال مش شغال: مفيش جهاز ورا الصفحة دي أصلًا، المحرر كله جوه المتصفح. فتقدر تعدّل وتعمل commit، ومتقدرش تشغّل حاجة. عايز تشغّل؟ Codespace.`,
          teach: R`## ١. Copilot: أربع درجات من «اقترح» لـ «اعمل»

| الدرجة | بتعمل إيه | مين بيسوق |
|---|---|---|
| **Inline suggestions** | بيكمّل السطر أو الدالة وإنت بتكتب، و Tab تقبل | إنت، سطر سطر |
| **Chat** | تسأله عن الكود، يشرح أو يقترح | إنت، سؤال سؤال |
| **Agent mode** في الـ IDE | تديله مهمة: بيختار الملفات، ويعدّل، ويشغّل أوامر، ولو وقعت يصلّح ويعيد | هو، وإنت بتوافق على الأوامر |
| **Cloud agent** على GitHub | تسند له issue، بيشتغل على جهاز بعيد ويفتحلك PR | هو، وإنت بتراجع الـ PR |

والتوثيق بيقسمهم: **assistive** (بيرد عليك)، و **agentic** (بيمشي خطوات)، و **customizations** (بتظبطه على مشروعك)، و **external** (agents وموديلات من شركات تانية جنبه).

**Multi-model:** مش موديل واحد. بتختار من قايمة فيها OpenAI و Anthropic و Google وغيرهم، أو Auto. سريع ورخيص للحاجات الصغيرة، وأقوى وأغلى للمهام الطويلة. القايمة بتتغيّر كل شوية، فافتح صفحة الموديلات في المراجع.

> الـ agent بيشتغل بصلاحياتك. اقرا الأمر قبل ما توافق عليه، خصوصًا اللي بيمسح أو بيعمل push أو بينزّل من النت.

---

## ٢. الخطط: أفراد، و Business، و Enterprise

الشهادة بتقول «Individuals, Business, Enterprise». على الموقع، Individuals بقت كذا خطة:

| لمين | الخطة | السعر الرسمي (ديسمبر 2026) |
|---|---|---|
| فرد | Free، و Student | مجاني، باستخدام محدود |
| فرد | Pro، و Pro+، و Max | 10 و 39 و 100 دولار في الشهر |
| شركة | **Business** | 19 دولار لكل شخص |
| شركة على Enterprise Cloud | **Enterprise** | 39 دولار لكل شخص |

الفرق المهم مش السعر، **مين بيتحكم**:

- **فرد:** إنت بتدفع، وإنت بتختار الميزات.
- **Business:** الشركة بتدفع وبتوزّع المقاعد وبتحط **سياسات**، وبتستبعد ملفات، وعندها audit log.
- **Enterprise:** كل اللي في Business، ورصيد أكبر، وأولوية في الموديلات الجديدة، ومعمول لـ GitHub Enterprise Cloud.

### سياسات الشركة كلها

من إعدادات الـ organization (أو AI controls في الـ enterprise): أنهي ميزات مفتوحة، وأنهي موديلات، وهل الـ cloud agent يشتغل على ريبوهاتنا. الـ enterprise بيقرر الأول، أو يسيبها للـ organizations. واحد عضو في اتنين جوه نفس الـ enterprise وسياساتهم مختلفة؟ الأوسع في الغالب هي اللي بتمشي، مع استثناءات. وده عكس اللي ناس كتير متوقعاه.

**Content exclusion:** ملفات Copilot ميقراهاش. والتوثيق نفسه بيقول إنها **مش حد أمان**: agent ممكن يوصل للملف بطريق غير مباشر. السر مكانه مش في الريبو أصلًا.

---

## ٣. تعلّمه مشروعك

من غير تعليمات، بيخمّن: مكتبة مش عندك، وأسلوب مش أسلوبك. تلات أماكن:

~~~text
.github/copilot-instructions.md               للريبو كله
.github/instructions/ui.instructions.md       لملفات معينة، وفيه applyTo
AGENTS.md                                     للـ agents. والأقرب للملف بيكسب
~~~

~~~text .github/copilot-instructions.md
# shop

- Node 24، ومن غير مكتبات جديدة إلا لما تسأل.
- شغّل $__btnpm test$__bt قبل ما تقول خلصت.
- الرسايل اللي بتظهر للعميل بالعربي، والـ commits بالإنجليزي.
~~~

~~~text .github/instructions/ui.instructions.md
---
applyTo: "**/*.css,**/*.html"
---

استخدم logical properties (زي margin-inline) عشان الصفحة RTL.
~~~

~~~text node which-instructions.mjs repo api/orders.test.mjs web/cart.css README.md
!! .github/instructions/db.instructions.md: من غير applyTo

api/orders.test.mjs
  + .github/copilot-instructions.md
  + .github/instructions/tests.instructions.md  (**/*.test.mjs)
  + api/AGENTS.md  (الأقرب، للـ agents)

web/cart.css
  + .github/copilot-instructions.md
  + .github/instructions/ui.instructions.md  (**/*.css, **/*.html)
  + AGENTS.md  (الأقرب، للـ agents)

README.md
  + .github/copilot-instructions.md
  + AGENTS.md  (الأقرب، للـ agents)
~~~

اكتب فيها اللي **مينفعش يتعرف من الكود**: أمر الاختبار، والممنوع، والقرارات. مش «اكتب كود نضيف». وهي نصايح بيتبعها غالبًا، مش قواعد بتتنفذ: اللي لازم يحصل مكانه CI و ruleset.

---

## ٤. github.dev: محرر من غير جهاز

اضغط [[.]] على أي ريبو أو PR، أو غيّر [[github.com]] في العنوان لـ [[github.dev]]. بيفتح في ثواني، ومجاني، ولازم تكون داخل بحسابك.

**حلو لـ:** غلطة إملائية في خمس ملفات، ومراجعة PR وإنت شايف المشروع كله، وتعديل من جهاز مش بتاعك.
**مينفعش لـ:** أي حاجة بتتشغّل. مفيش ترمنال، ومفيش debug، والـ extensions اللي بتشتغل في المتصفح بس.

وخد بالك: الشغل متخزّن في المتصفح لحد ما تعمل commit. مسحت بيانات المتصفح قبلها؟ راح.

---

## ٥. Codespaces: الجهاز نفسه على السحابة

Code ← Codespaces ← Create. بيحجزلك جهاز (من 2 cores لحد 32)، ويعمل عليه container، ويعمل clone، ويفتحلك VS Code في المتصفح أو على جهازك.

| | github.dev | Codespace |
|---|---|---|
| يفتح في | ثواني | دقيقة أو أكتر، وأسرع بـ prebuild |
| ترمنال وتشغيل | لأ | أيوه |
| التكلفة | مجاني | رصيد شهري مجاني للأفراد، وبعده فلوس |
| الـ extensions | جزء منها | معظمها |

والـ container بيتوصف بملف [[devcontainer.json]]. تفاصيل الملف في تاب VS Code، هنا هنشغّله بجد بنفس الأداة المفتوحة اللي تحته:

~~~json .devcontainer/devcontainer.json
{
  "name": "notes-lab",
  "image": "node:24-slim",
  "remoteUser": "node",
  "forwardPorts": [8080],
  "postCreateCommand": "npm ci && npm test",
  "customizations": { "vscode": { "extensions": ["dbaeumer.vscode-eslint"] } }
}
~~~

~~~text جهازي، ثم devcontainer up و exec
## host
v24.22.1
## exec
node
/workspaces/notes-lab
v24.24.0
PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"
~~~

نفس المشروع، وجهازي عليه Node غير اللي جوه. وكل الفريق (و Codespaces) هياخدوا اللي جوه.

> في الملف حط اللي **المشروع محتاجه**: نسخة، و linter، وبورت. ذوقك إنت (theme، واختصارات) مكانه Settings Sync و dotfiles.

عايز أكتر من بيئة؟ [[.devcontainer/api/devcontainer.json]] و [[.devcontainer/web/devcontainer.json]]، وبتختار وقت الإنشاء. ومفيش وراثة بينهم.

---

## ٦. إيه اللي بيفضل، وإيه اللي بيروح

كتبنا ملفين: واحد في المشروع وواحد في [[/home/node]]، وعملنا rebuild:

~~~text قبل، ثم بعد
## write
/home/node/lost.txt
kept.txt
## after
kept.txt
ls: cannot access '/home/node/lost.txt': No such file or directory
~~~

[[/workspaces]] بس هو اللي بيعيش. سطّبت أداة بإيدك بـ [[apt install]]؟ هتروح مع أول rebuild، فمكانها الملف.

وباقي العمر، من التوثيق:

- ٣٠ دقيقة من غير حركة ← بيقف. و ١٢ ساعة بالكتير حتى لو شغال عليه.
- **قفلت التاب؟ لسه شغال** وبيتحسب لحد الـ ٣٠ دقيقة. اقفله من Stop.
- واقف = بتدفع تخزين بس. و ٣٠ يوم واقف ← بيتمسح، والـ commits اللي متعملهاش push معاه.

---

## ٧. التكلفة: cores في ساعات

المجاني للحساب الشخصي: **120 core-hours** و 15 GB في الشهر (و 180 و 20 لـ Pro). جهاز 2 cores = ٦٠ ساعة. و 8 cores = **١٥ ساعة بس**.

~~~text node codespace-cost.mjs usage.json
shop-web   2 core × 30h =  60   8.0 GB-month
shop-api   8 core × 12h =  96   5.0 GB-month
old-demo   4 core ×  0h =   0   12.0 GB-month   ! واقف وبيتحسب تخزين

المعالج 156 من 120 core-hours   التخزين 25.0 من 15 GB-month   الزيادة $3.94
~~~

[[old-demo]] محدش فتحه طول الشهر، وهو نص التخزين تقريبًا. ومن غير طريقة دفع مسجّلة، الاستخدام بيقف مش بيتحسب عليك.

## الخلاصة

- اقتراح ← chat ← agent mode ← cloud agent. كل درجة بيسوق أكتر، وإنت بتراجع أكتر.
- Business و Enterprise = الشركة بتتحكم. والفرد بيتحكم في نفسه.
- github.dev للتعديل، و Codespace للتشغيل.
- [[/workspaces]] بس بيعيش بعد rebuild. وقفل التاب مش وقف.`,
          deep: {
            why: R`أول يوم في مشروع جديد بيضيع في التسطيب. ملف واحد بيخليه دقايق، ونفس النسخ عند الكل. و Copilot بيقلّل وقت الكتابة، بس وقت **المراجعة** بيزيد، واللي بيوفّر فعلًا هو اللي عنده اختبارات كويسة تمسك الغلط.`,
            how: R`الـ codespace = جهاز افتراضي عليه Docker، وجواه container من [[devcontainer.json]]، والمشروع متركّب عليه في [[/workspaces]]. الـ rebuild بيرمي الـ container ويعمل غيره، والمشروع بره الـ container فمبيتأثرش. و Copilot بيبعت للموديل جزء من الكود اللي حواليك مع التعليمات، فجودة الرد من جودة اللي اتبعت.`,
            when: R`Codespace: مشروع تقيل على جهازك، أو تجربة PR حد من غير ما تبوّظ بيئتك، أو ورشة لـ ٣٠ واحد. الجهاز بتاعك: شغل يومي طويل ونت ضعيف. والـ agent: مهمة واضحة لها اختبار. مش «حسّن المشروع».`,
            mistakes: R`تدمج PR من agent عشان الـ CI أخضر (التحدي تحت). وتحط سر في [[devcontainer.json]]. وتختار 16 cores لموقع صغير. وتسيب codespace من غير push وتسافر شهر. وتفتكر إن content exclusion بيحمي الأسرار.`,
          },
          ref: [
            { t: "GitHub: About GitHub Copilot", url: "https://docs.github.com/en/copilot/get-started/about-github-copilot" },
            { t: "GitHub: Plans for GitHub Copilot", url: "https://docs.github.com/en/copilot/get-started/plans" },
            { t: "GitHub: Copilot policies for enterprises and organizations", url: "https://docs.github.com/en/copilot/concepts/enterprise/policies" },
            { t: "GitHub: Supported AI models in Copilot", url: "https://docs.github.com/en/copilot/reference/ai-models/supported-models" },
            { t: "GitHub: Introduction to dev containers", url: "https://docs.github.com/en/codespaces/setting-up-your-project-for-codespaces/adding-a-dev-container-configuration/introduction-to-dev-containers" },
            { t: "GitHub: The codespace lifecycle", url: "https://docs.github.com/en/codespaces/about-codespaces/understanding-the-codespace-lifecycle" },
            { t: "GitHub: The github.dev editor", url: "https://docs.github.com/en/codespaces/the-githubdev-web-based-editor" },
          ],
          pre: [{ to: "vscode/devcontainer.json", why: R`الملف نفسه مفتاح مفتاح` }, "git/git و GitHub Actions"],
          practice: [
            { lvl: 'سريع', t: R`github.dev ولا Codespace ولا جهازك؟ (١) غلطة إملائية في الـ README من موبايل صاحبك. (٢) تجرّب PR بيغيّر نسخة الداتابيز. (٣) شغل ٨ ساعات كل يوم ونت بيقطع. (٤) تراجع PR فيه ١٢ ملف وعايز تدوّر فين الدالة مستخدمة. (٥) ورشة لـ ٣٠ طالب على أجهزة ويندوز مختلفة.`, done: R`خمس إجابات بسبب.`, sol: R`1. github.dev. تعديل من غير تشغيل.
2. Codespace. بيئة نضيفة وتترمي بعدها، وبيئتك متلمستش.
3. جهازك. Codespaces محتاج نت طول الوقت. وممكن تستخدم **نفس** [[devcontainer.json]] على Docker عندك.
4. github.dev: [[.]] على صفحة الـ PR، والبحث في المشروع كله.
5. Codespaces، وبـ prebuild عشان ٣٠ واحد ميستنوش التسطيب. وخد بالك إن كل طالب بيصرف من رصيده.` },
            { lvl: 'سريع', t: R`شركة فيها ١٢ مطوّر بتقول: عايزين نختار مين ياخد Copilot، ونمنع الـ cloud agent على ريبو الدفع، ومحدش يحط فيزته. أنهي خطة؟ وكام في الشهر؟ وهل content exclusion كفاية لملف [[.env]]؟`, done: R`الخطة والرقم، وسبب إن الاستبعاد مش كفاية.`, sol: R`**Business:** 12 × 19 = **228 دولار** في الشهر كمقاعد، واللي يزيد عن الرصيد بيتحسب لوحده. وتقدر تقفله على ريبو معين من إعداداته أو من السياسات.

Enterprise (12 × 39 = 468) لما تكونوا على GitHub Enterprise Cloud، أو محتاجين رصيد أكبر.

والـ [[.env]]: لأ. التوثيق بيقول إن الاستبعاد مش حد أمان، و agent بيشغّل أوامر ممكن يوصل له. الحل إنه ميكونش في الريبو أصلًا: [[.gitignore]]، ومفاتيح تجربة على أجهزة التطوير، والحقيقية في السيرفر.` },
            { lvl: 'تطبيق', t: R`اكتب تعليمات Copilot لمشروع فيه [[api/]] و [[web/]]: عامة، وواحدة للاختبارات بس، وواحدة للـ CSS والـ HTML، و [[AGENTS.md]] جوه [[api]]. وبعدها اكتب [[which-instructions.mjs]] يطبع اللي هيتطبّق على كل ملف، ويمسك اللي ناسي [[applyTo]].`, done: R`[[api/orders.test.mjs]] عليه تلات ملفات، و [[db.instructions.md]] طلع عليه تحذير.`, sol: R`~~~js which-instructions.mjs
// node which-instructions.mjs <repo> <file>...   أنهي ملفات تعليمات Copilot هياخدها مع كل ملف
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, matchesGlob } from 'node:path/posix'

const [repo, ...files] = process.argv.slice(2)
const has = p => existsSync(join(repo, p))
const dir = '.github/instructions'
const scoped = !has(dir) ? [] : readdirSync(join(repo, dir), { recursive: true })
  .filter(f => f.endsWith('.instructions.md'))
  .map(f => {
    const name = $__bt$__{dir}/$__{f.replaceAll('\\', '/')}$__bt
    const line = readFileSync(join(repo, name), 'utf8').split(/\r?\n/).find(l => l.startsWith('applyTo:'))
    const globs = line?.slice(8).replaceAll('"', '').split(',').map(g => g.trim())
    return { name, globs }
  })

for (const s of scoped) if (!s.globs) console.log($__bt!! $__{s.name}: من غير applyTo$__bt)
for (const file of files) {
  const hits = []
  if (has('.github/copilot-instructions.md')) hits.push('.github/copilot-instructions.md')
  for (const s of scoped) if (s.globs?.some(g => matchesGlob(file, g))) hits.push($__bt$__{s.name}  ($__{s.globs.join(', ')})$__bt)
  for (let d = dirname(file); ; d = dirname(d)) {
    const agents = join(d, 'AGENTS.md')
    if (has(agents)) { hits.push($__bt$__{agents}  (الأقرب، للـ agents)$__bt); break }
    if (d === '.') break
  }
  console.log($__bt\n$__{file}\n$__{hits.map(h => '  + ' + h).join('\n') || '  مفيش'}$__bt)
}
~~~

~~~text التشغيل
!! .github/instructions/db.instructions.md: من غير applyTo

api/orders.test.mjs
  + .github/copilot-instructions.md
  + .github/instructions/tests.instructions.md  (**/*.test.mjs)
  + api/AGENTS.md  (الأقرب، للـ agents)

web/cart.css
  + .github/copilot-instructions.md
  + .github/instructions/ui.instructions.md  (**/*.css, **/*.html)
  + AGENTS.md  (الأقرب، للـ agents)

README.md
  + .github/copilot-instructions.md
  + AGENTS.md  (الأقرب، للـ agents)
~~~

- **العام والخاص بيتجمعوا** لو الاتنين ينطبقوا، و [[AGENTS.md]] **الأقرب بس** هو اللي بيتاخد. عشان كده [[api/AGENTS.md]] لغى اللي بره، فكرّر فيه المهم.
- **[[matchesGlob]]** من Node نفسه (من 22 وطالع). [[**]] بتعدّي الفولدرات.
- **[[posix]]** في الـ import: عشان [[/]] يفضل [[/]] على ويندوز كمان، وإلا الأنماط مش هتمسك حاجة.` },
            { lvl: 'تطبيق', t: R`اعمل [[notes-lab]] فيه تست واحد، و [[devcontainer.json]] بـ [[node:24-slim]]، وشغّله بـ [[@devcontainers/cli]] على Docker عندك. اثبت إن النسخة جوه غير بره، وإن rebuild بيمسح اللي بره المشروع. وفي الآخر امسح الـ container بتاعك بس.`, done: R`[[kept.txt]] موجود بعد الـ rebuild، و [[lost.txt]] لأ.`, sol: R`~~~bash
npx @devcontainers/cli up --workspace-folder notes-lab
npx @devcontainers/cli exec --workspace-folder notes-lab sh -c 'whoami; pwd; node -v'
npx @devcontainers/cli exec --workspace-folder notes-lab sh -c 'echo inside > kept.txt; echo outside > /home/node/lost.txt'
npx @devcontainers/cli up --workspace-folder notes-lab --remove-existing-container
npx @devcontainers/cli exec --workspace-folder notes-lab sh -c 'ls kept.txt; ls /home/node/lost.txt'
docker ps -a --filter label=devcontainer.local_folder
~~~

~~~text الناتج (مختصر)
## host
v24.22.1
## exec
node
/workspaces/notes-lab
v24.24.0
PRETTY_NAME="Debian GNU/Linux 12 (bookworm)"
## test
> notes-lab@1.0.0 test
> node --test
✔ بيعد الكلمات (1.79349ms)
ℹ tests 1
ℹ pass 1
ℹ fail 0
## write
/home/node/lost.txt
kept.txt
## after
kept.txt
ls: cannot access '/home/node/lost.txt': No such file or directory
~~~

- [[kept.txt]] بان كمان على جهازي: الفولدر متركّب جوه الـ container، مش منسوخ.
- الـ rebuild خد ٧ ثواني لأن الـ image موجودة. أول مرة خدت دقايق في التنزيل.
- **في Git Bash** لو مسار زي [[/workspaces]] اتقلب لـ [[C:/Program Files/Git/…]]، حط قدام الأمر [[MSYS_NO_PATHCONV=1]].
- آخر سطر بيطلّع الـ containers اللي الأداة عملتها، امسح بالـ ID: [[docker rm -f <id>]].` },
            { lvl: 'تحدي', t: R`الـ issue: «كوبون ٢٠٪، والخصم ميزيدش عن ١٠٠ جنيه». الـ agent فتح PR والـ CI أخضر:

~~~js cart.mjs
export function total(items, percent) {
  try {
    return items.reduce((sum, i) => {
      const price = i.price * i.qty
      return sum + price - Math.min(100, price * percent / 100)
    }, 0)
  } catch {
    return 0
  }
}
~~~

~~~js cart.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { total } from './cart.mjs'
test('٢٠٪ على ٢٠٠', () => assert.equal(total([{ price: 200, qty: 1 }], 20), 160))
test('الخصم واقف عند ١٠٠', () => assert.equal(total([{ price: 1000, qty: 1 }], 20), 900))
~~~

~~~text
✔ ٢٠٪ على ٢٠٠ (1.1908ms)
✔ الخصم واقف عند ١٠٠ (0.2201ms)
ℹ pass 2
ℹ fail 0
~~~

لاقي غلطتين، واكتب لكل واحدة تست بيقع، وبعدين صلّح.`, done: R`تستين حمر على كود الـ agent، وأربعة خضر بعد الإصلاح.`, sol: R`1. **الحد على كل صنف مش على الطلب.** صنفين بألف: الخصم ٢٠٠ بدل ١٠٠. الاختبارات كلها فيها صنف واحد، فمبانش.
2. **[[catch { return 0 }]]:** داتا ناقصة = الطلب ببلاش. الـ error اتخبّى، والعميل دفع صفر.

~~~js mine.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { total } from './cart.mjs'
const book = { price: 1000, qty: 1 }
test('الـ ١٠٠ على الطلب كله، مش على كل صنف', () => assert.equal(total([book, book], 20), 1900))
test('داتا ناقصة بتقع، مش بتبقى ببلاش', () => assert.throws(() => total(undefined, 20)))
~~~

~~~text على كود الـ agent
  1800 !== 1900
  AssertionError [ERR_ASSERTION]: Missing expected exception.
ℹ fail 2
ℹ pass 0
✖ الـ ١٠٠ على الطلب كله، مش على كل صنف (2.0932ms)
✖ داتا ناقصة بتقع، مش بتبقى ببلاش (0.6309ms)
~~~

~~~js cart.mjs بعد الإصلاح
export function total(items, percent) {
  const sum = items.reduce((s, i) => s + i.price * i.qty, 0)
  return sum - Math.min(100, sum * percent / 100)
}
~~~

~~~text الأربعة
✔ ٢٠٪ على ٢٠٠ (1.2091ms)
✔ الخصم واقف عند ١٠٠ (0.3047ms)
✔ الـ ١٠٠ على الطلب كله، مش على كل صنف (1.2847ms)
✔ داتا ناقصة بتقع، مش بتبقى ببلاش (0.4635ms)
ℹ pass 4
ℹ fail 0
~~~

إزاي تراجع كود agent في خمس دقايق:

1. اقرا **الـ issue** الأول، وقول بنفسك «ده المفروض يعمل إيه»، وبعدين اقرا الكود.
2. ابدأ بالاختبارات. بتغطي الكلام اللي في الـ issue، ولا بس اللي الكود بيعمله؟ اتمسح أو اتغيّر تست قديم؟
3. دوّر على [[catch]] فاضية، ومكتبة جديدة، وملفات ملهاش علاقة.
4. جرّب حالة واحدة هو مفكرش فيها: اتنين، صفر، فاضي.

الاختبار اللي كتبه نفس اللي كتب الكود بيثبت إن الكود **بيعمل اللي بيعمله**، مش إنه صح. وده ينطبق على البني آدم برضه.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > c.mjs <<'JS'
const agent = (items, p) => { try { return items.reduce((s, i) => s + i - Math.min(100, i * p / 100), 0) } catch { return 0 } }
const fixed = (items, p) => { const s = items.reduce((a, i) => a + i, 0); return s - Math.min(100, s * p / 100) }
console.log('one', agent([1000], 20), fixed([1000], 20), 'two', agent([1000, 1000], 20), fixed([1000, 1000], 20))
console.log('missing', agent(undefined, 20))
const use = [[2, 30], [8, 12]].reduce((a, [c, h]) => a + c * h, 0)
console.log('core-hours', use, 'over', Math.max(0, use - 120))
JS
node c.mjs`, expect: [R`one 900 900 two 1800 1900`, R`missing 0`, R`core-hours 156 over 36`] },
          ],
        },

        {
          cmd: "webhooks و REST API",
          title: "GitHub يكلّم سيرفرك، وسيرفرك يرد عليه: webhook موقّع، وتعليق، وعلامة على الـ commit",
          learn: R`تستقبل webhook وتتأكد إنه من GitHub فعلًا، وترد في وقته وتشتغل بعدين، وتستخدم الـ REST API صح: صفحات، وحدود، و token، وتعليق على issue، وحالة على commit.`,
          out: R`سيرفر صغير قبل الـ push الموقّع، ورفض المزوّر بـ 401، وتجاهل المكرر، وكتب النتيجة على الـ commit.`,
          desc: R`فيه اتجاهين. **webhook:** GitHub بيكلّمك أول ما حاجة تحصل. و **REST API:** إنت بتسأله أو بتطلب منه. أغلب الأدوات اللي بتشوفها على الـ PRs بتعمل الاتنين: بتستنى حدث، تشتغل، وترجع تكتب النتيجة.

مش هنلمس ريبو حقيقي. هنشغّل GitHub صغير على جهازك بنفس المسارات ونفس أكواد الرد. وخطوات إضافة webhook من الموقع من التوثيق الرسمي.`,
          example: R`printf 'Hello, World!' | openssl dgst -sha256 -hmac "It's a Secret to Everybody"
curl -s -i https://api.github.com/repos/octocat/Hello-World
node fake-github.mjs 4010
node send.mjs http://127.0.0.1:4020/webhook lab-secret push d1 push.json
curl -s -H 'Authorization: Bearer lab-token' -d '{"body":"وصل"}' http://127.0.0.1:4010/repos/acme-co/shop-web/issues/7/comments`,
          lines: [
            R`التوقيع بنفس مثال التوثيق الرسمي. لو طلع عندك نفس الرقم، فهمت التوقيع.`,
            R`API الحقيقي من غير دخول: 60 طلب في الساعة لكل IP.`,
            R`GitHub الصغير على جهازك (الكود في مشروع الوحدة الكبير).`,
            R`بنمثّل GitHub: بيوقّع الـ body ويبعته لسيرفرنا باسم حدث ورقم توصيلة.`,
            R`تعليق على issue رقم 7. على الحقيقي نفس المسار بعد [[api.github.com]].`,
          ],
          try: R`شغّل سطر [[openssl]] مرتين: مرة بـ [[Hello, World!]]، ومرة بـ [[Hello, World?]]. كام حرف اتغيّر في الناتج؟`,
          sol: R`كله تقريبًا. تغيير بايت واحد بيغيّر التوقيع كله، فمحدش يقدر يعدّل الـ payload في الطريق ويظبط التوقيع من غير الـ secret.

~~~text المثال الرسمي
SHA2-256(stdin)= 757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17
~~~

خد بالك من [[printf]] مش [[echo]]: [[echo]] بيزوّد سطر جديد في الآخر، وده بايت كمان، فالتوقيع هيطلع غلط.`,
          teach: R`## ١. تسأل كل شوية، ولا يقولك؟

عندك ٢٠ ريبو وعايز تعرف أول ما حد يعمل push. لو بتسأل كل دقيقة:

~~~text
كل دقيقة على ٢٠ ريبو = 1200 طلب في الساعة
~~~

والرد في الغالب «مفيش جديد». الـ webhook بيقلبها: بتسجّل URL مرة، و GitHub بيبعت POST وقت الحدث بس.

| عايز | استخدم |
|---|---|
| حاجة تشتغل **جوه** GitHub (تست، build) | Actions. مفيش سيرفر أصلًا |
| سيرفرك إنت يعرف أول ما حاجة تحصل | webhook |
| معلومة مرة، أو تقرير كل أسبوع | REST API |

(وفي كتب قديمة هتلاقي **GitHub Services**: دي اتلغت، و webhooks مكانها.)

الـ webhook غير الـ hooks اللي في [[.git/hooks]]: دي سكربتات على جهاز فيه الريبو، والـ webhook طلب HTTP من GitHub لسيرفرك.

---

## ٢. تسجّل webhook

Settings ← Webhooks ← Add webhook (لازم admin). خمس خانات، من التوثيق الرسمي:

| الخانة | تكتب إيه |
|---|---|
| **Payload URL** | عنوان HTTPS على سيرفرك. ومتحطش فيه أي سر |
| **Content type** | [[application/json]]، مش الافتراضي التاني |
| **Secret** | نص عشوائي طويل: [[openssl rand -hex 32]] |
| **Events** | اللي محتاجه بس، زي push |
| **Active** | مفعّل |

أول ما تحفظ، بيبعت حدث [[ping]] تجربة. وتحت في نفس الصفحة **Recent Deliveries**: كل توصيلة، وردّك عليها، وزرار Redeliver. دي أول حتة تبص فيها لما حاجة متوصلش.

سيرفرك لسه على جهازك؟ التوثيق بيستخدم [[smee.io]]: عنوان عام بيحوّل الطلبات لـ [[localhost]]. للتجربة بس، وأي حد معاه العنوان بيشوف الـ payloads.

---

## ٣. اللي بيوصلك

~~~text الطلب
POST /webhook
X-GitHub-Event: push
X-GitHub-Delivery: 72d3162e-cc78-11e3-81ab-4c9367dc0958
X-Hub-Signature-256: sha256=757107ea0eb2509fc211221cce984b8a…
Content-Type: application/json

{"ref":"refs/heads/main","after":"349ad2c…","repository":{"full_name":"acme-co/shop-web"}}
~~~

- **Event** نوع الحدث. وجوه الـ payload كتير منهم فيه [[action]] (opened، closed…). افحص الاتنين، لأن GitHub بيزوّد أنواع جديدة.
- **Delivery** رقم التوصيلة. لو دوست Redeliver، **بيفضل نفس الرقم**، فتعرف إنها مكررة.
- **Signature** هي الدليل إن الطلب من GitHub.

---

## ٤. التوقيع: من غيره أي حد يعمل deploy

العنوان ده على الإنترنت. أي حد يعرفه يقدر يبعت «فيه push جديد». GitHub بيحسب **HMAC-SHA256** من الـ secret والـ body، ويحطه في الـ header. إنت بتحسب نفس الحسبة وتقارن:

~~~js verify.mjs
// التوقيع: GitHub بيحسب HMAC-SHA256 على الـ body زي ما اتبعت بالبايت، ويحطه في X-Hub-Signature-256
import { createHmac, timingSafeEqual } from 'node:crypto'

export const sign = (secret, body) => 'sha256=' + createHmac('sha256', secret).update(body).digest('hex')

export function verify(secret, body, header) {
  const mine = Buffer.from(sign(secret, body))
  const theirs = Buffer.from(header ?? '')
  return mine.length === theirs.length && timingSafeEqual(mine, theirs)
}
~~~

~~~text تلات محاولات: من غير توقيع، و secret غلط، والصح
bad signature
401
401 bad signature
202 queued
~~~

تلات حاجات لو واحدة ناقصة يبقى التوقيع زينة:

1. **على الـ body الخام**، زي ما وصل بالبايت، قبل [[JSON.parse]].
2. **[[timingSafeEqual]] مش [[===]].** المقارنة العادية بتقف عند أول حرف مختلف، والوقت ده بيتقاس. و [[timingSafeEqual]] بترمي error لو الطولين مختلفين، فبنقارن الطول الأول.
3. **بترفض لو الـ header مش موجود.** أشهر ثغرة: «لو فيه توقيع، افحصه».

---

## ٥. رد في ١٠ ثواني، واشتغل بعدين

GitHub بيستنى **١٠ ثواني**. بعدها بيقفل ويكتبها فاشلة. و deploy بياخد دقيقتين. فالترتيب:

~~~text
اقرا ← اتأكد من التوقيع ← مكررة؟ ← حطها في الطابور ← رد 202 ← اشتغل
~~~

[[202]] معناها «استلمت ولسه مخلصتش». ونفس التوصيلة تاني، وبعدها push على branch مش مهم:

~~~text
202 duplicate
202 ignored
~~~

وفشل التوصيلة **مبيتعادش لوحده**. سيرفرك كان واقع ساعة؟ التوصيلات دي مستنياك في Recent Deliveries تعمل Redeliver.

---

## ٦. REST API: الشكل العام

~~~bash
curl -s -i https://api.github.com/repos/octocat/Hello-World
~~~

~~~text أهم سطور في الرد
HTTP/1.1 200 OK
ETag: W/"541b7abf6caeb957f93014602a6079186018fb03c732d0ceaf1fb370f368a372"
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 33
X-RateLimit-Used: 27
~~~

[[60]] في الساعة من غير دخول، **للـ IP كله** مش ليك لوحدك. بعدها (حصلت معانا بجد وإحنا بنكتب الدرس):

~~~text
HTTP/1.1 403 rate limit exceeded
~~~

| بتدخل بـ | في الساعة |
|---|---|
| من غير حاجة | 60 |
| token بتاعك | 5,000 |
| [[GITHUB_TOKEN]] جوه Actions | 1,000 لكل ريبو |

وفيه حدود تانية ضد الزحمة: ١٠٠ طلب في نفس اللحظة، و ٨٠ إضافة محتوى في الدقيقة (تعليقات، issues…). لما تتخطى، بييجي [[403]] أو [[429]]: لو فيه [[Retry-After]] استنى قده، ولو الباقي صفر استنى لـ [[X-RateLimit-Reset]]. متكررش في لوب.

أكواد تانية هتقابلها:

- [[401]] الـ token غلط أو منتهي ([[Bad credentials]]).
- [[404]] مش موجود، **أو موجود ومالكش صلاحية**. GitHub مش بيقولك إن فيه ريبو خاص بالاسم ده.
- [[304]] متغيّرش حاجة من آخر مرة: بعتّ الـ [[ETag]] القديم في [[If-None-Match]]. ومع token، دي مبتتحسبش من الحد.

> كل طلب حط فيه [[User-Agent]] و [[Accept: application/vnd.github+json]] و [[X-GitHub-Api-Version]] بتاريخ، عشان رد الـ API ميتغيّرش عليك فجأة.

---

## ٧. الصفحات: الرد مش كله

[[issues]] بيرجّع ٣٠ بس في المرة (و ١٠٠ بالكتير مع [[per_page]]). والباقي عنوانه في header اسمه [[Link]]:

~~~text
link: <http://127.0.0.1:4010/repos/acme-co/shop-web/issues?per_page=10&page=2>; rel="next", <http://127.0.0.1:4010/repos/acme-co/shop-web/issues?per_page=10&page=3>; rel="last"
~~~

امشي ورا [[rel="next"]] لحد ما يختفي. متبنيش الرقم بإيدك، لأن بعض المسارات بتمشي بـ cursor مش برقم. ومسار [[issues]] بيرجّع الـ **PRs كمان**: اللي فيه [[pull_request]] هو PR.

---

## ٨. تكتب: تعليق، وحالة على commit

الكتابة لازم token. Fine-grained على الريبو ده بس، بصلاحية Issues للتعليق، و Commit statuses للحالة. الـ PR في الـ API هو issue، فالتعليق العادي عليه بنفس المسار:

~~~text من غير token، ثم بيه، ثم body فاضي
{"message":"Requires authentication","status":"401"}
401
{"id":1,"issue":7,"body":"وصل، بصيت عليه","html_url":"https://github.com/acme-co/shop-web/issues/7#issuecomment-1"}
201
{"message":"Validation Failed","errors":[{"field":"body","code":"missing_field"}]}
422
~~~

و **commit status** هي العلامة ✓ أو ✗ جنب الـ commit وفي آخر الـ PR. أربع قيم: [[pending]] و [[success]] و [[failure]] و [[error]]. وفيها [[context]]: اسم الفحص. نفس الـ context بيتكتب فوق القديم، و context جديد بيبقى سطر تاني. والحالة المجمّعة بعد deploy نجح وبعد واحد وقع:

~~~text
{"state":"success","total_count":1,"statuses":[{"sha":"349ad2cbe5a74b6e8212d7e42905a01fa523da55","state":"success","context":"deploy/lab","description":"نزل في 0.4s","target_url":null}]}

{"state":"failure","total_count":1,"statuses":[{"sha":"ed78d8fb7884f7990b0ea6a9d8fae9b52ca54a59","state":"failure","context":"deploy/lab","description":"not ok 1 - السعر","target_url":null}]}
~~~

ومن هنا بتبقى **required status check**: الـ ruleset بيقول «محدش يدمج إلا لو [[deploy/lab]] أخضر». يعني أداتك الصغيرة بقت بوابة على main.

(الشكل الأحدث اسمه **Checks**، وهو اللي Actions بتستخدمه، وبيعرض لوج وسطور على الكود. بيحتاج GitHub App. للي عايز ✓ أو ✗ وجملة، الـ status كفاية.)

## الخلاصة

- Actions لجوه GitHub، و webhook لسيرفرك، و REST للسؤال مرة.
- وقّع على الـ body الخام، و [[timingSafeEqual]]، وارفض لو مفيش توقيع.
- 202 بسرعة، وبعدين اشتغل. ورقم التوصيلة ضد التكرار.
- امشي ورا [[Link]]، واحترم [[Retry-After]]. و 404 ممكن تكون صلاحية.`,
          deep: {
            why: R`من غير webhook بتضيّع وقت في السؤال، أو بتعرف متأخر. ومن غير توقيع بتفتح باب على سيرفرك لأي حد يعرف العنوان. والرد على الـ commit بيخلّي النتيجة قدام صاحب الـ PR، مش في لوج على سيرفر محدش بيفتحه.`,
            how: R`HMAC هاش بيدخل فيه سر. اللي معاه الـ body بس ميقدرش يحسبه، واللي معاه السر يقدر. السر نفسه مبيتبعتش خالص، اللي بيتبعت ناتج الحسبة. والـ status مخزّن على الـ SHA مش على الـ PR: push جديد على الـ PR معناه SHA جديد من غير أي علامات، فلازم تتفحص من الأول.`,
            when: R`قبل ما تكتب سيرفر، اسأل: ينفع workflow من عشر سطور؟ السيرفر له تحديثات وسقوط ومراقبة. اكتبه لما يكون محتاج شبكتك الداخلية، أو بيسمع من ريبوهات كتير، أو عنده حالة بتعيش بين المرات.`,
            mistakes: R`[[JSON.stringify(req.body)]] بدل الـ body الخام (التحدي تحت). والرد بعد ما الشغل يخلص. و secret في الـ URL، فيظهر في كل لوج. و token بصلاحية على كل الريبوهات عشان تعليق واحد. وقراية أول صفحة بس، والتقرير ناقص ومحدش واخد باله.`,
          },
          ref: [
            { t: "GitHub: About webhooks", url: "https://docs.github.com/en/webhooks/about-webhooks" },
            { t: "GitHub: Validating webhook deliveries", url: "https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries" },
            { t: "GitHub: Best practices for using webhooks", url: "https://docs.github.com/en/webhooks/using-webhooks/best-practices-for-using-webhooks" },
            { t: "GitHub: Rate limits for the REST API", url: "https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api" },
            { t: "GitHub: REST API endpoints for commit statuses", url: "https://docs.github.com/en/rest/commits/statuses" },
            { t: "GitHub: Create an issue comment", url: "https://docs.github.com/en/rest/issues/comments#create-an-issue-comment" },
            { t: "Pro Git: Scripting GitHub", url: "https://git-scm.com/book/en/v2/GitHub-Scripting-GitHub" },
          ],
          pre: [{ to: "git/2FA و passkeys و tokens", why: R`الـ token وصلاحياته` }, { to: "git/roles و teams و rulesets", why: R`مين يقدر يضيف webhook، والـ required checks` }],
          practice: [
            { lvl: 'سريع', t: R`webhook ولا Actions ولا REST API؟ (١) تشغّل الاختبارات على كل PR. (٢) بوت في سيرفر الشركة بيفتح تذكرة لما حد يكتب label [[urgent]]. (٣) تقرير أول كل شهر بعدد الـ issues. (٤) تنزّل الموقع على سيرفر مش مفتوح للإنترنت غير من جوه. (٥) تسجّل كل حركة على ٥٠ ريبو في الشركة.`, done: R`خمس إجابات بسبب.`, sol: R`1. Actions. مفيش سيرفر، والنتيجة على الـ PR لوحدها.
2. webhook على حدث [[issues]] والـ action [[labeled]].
3. REST API من cron، أو workflow بـ [[schedule]].
4. مش webhook: GitHub مش هيوصل لسيرفر مقفول. إما self-hosted runner جوه الشبكة (هو اللي بيكلّم GitHub)، أو السيرفر يسأل كل دقيقة بـ [[git fetch]].
5. **webhook على الـ organization** كلها، مش ٥٠ واحد.

الرابعة هي اللي بتفرق: الـ webhook اتصال **داخل** لك، والـ runner اتصال **طالع** منك.` },
            { lvl: 'تطبيق', t: R`اكتب [[status.sh]]: بياخد SHA واسم فحص وأمر، يحط [[pending]]، يشغّل الأمر، ويحط [[success]] أو [[failure]]، ويخرج بنفس كود الأمر. والـ token ميظهرش في [[ps]].`, done: R`على GitHub الصغير: [[true]] طلع success، و [[exit 3]] طلع failure وكود الخروج 3.`, sol: R`~~~bash status.sh
#!/usr/bin/env bash
# REPO=owner/repo GITHUB_TOKEN=… ./status.sh <sha> <context> <command...>
set -uo pipefail
: "$__{REPO:?owner/repo}" "$__{GITHUB_TOKEN:?}"
api=$__{GITHUB_API:-https://api.github.com} sha=$1 context=$2
shift 2

post() {
  curl -sS --fail-with-body -o /dev/null --config - -X POST "$api/repos/$REPO/statuses/$sha" \
    -H 'Accept: application/vnd.github+json' -H 'X-GitHub-Api-Version: 2026-03-10' \
    -d "$(printf '{"state":"%s","context":"%s","description":"%s"}' "$1" "$context" "$2")" \
    <<<"header = \"Authorization: Bearer $GITHUB_TOKEN\""
}

post pending 'شغال' || exit 1
"$@"; code=$?
if [ $code -eq 0 ]; then post success 'نجح'; else post failure "خرج بكود $code"; fi
exit $code
~~~

~~~text التشغيل
exit=0
3 failed
exit=3

{"state":"failure","total_count":2,"statuses":[{"sha":"1111111111111111111111111111111111111111","state":"success","context":"lint","description":"نجح","target_url":null},{"sha":"1111111111111111111111111111111111111111","state":"failure","context":"tests","description":"خرج بكود 3","target_url":null}]}
~~~

- **[[--config -]]:** curl بيقرا الـ header من stdin. لو كتبته بـ [[-H]]، الـ token بيبان لأي حد على السيرفر يكتب [[ps aux]].
- **[[code=$?]] على طول بعد الأمر.** أي سطر بينهم بيغيّره.
- **[[exit $code]]:** من غيرها السكربت بيرجّع نجاح curl، والـ CI يفتكر إن الاختبار نجح.
- شغّل [[tests]] تاني وخليه ينجح، والحالة المجمّعة بقت [[success]]: نفس الـ context بيتكتب فوق القديم.` },
            { lvl: 'تطبيق', t: R`اكتب [[count-issues.mjs]] يعد الـ issues والـ PRs المفتوحة في ريبو، ويمشي ورا كل الصفحات. شغّله على GitHub الصغير بـ [[per_page=10]] وعنده ٢٥.`, done: R`طلع 25 مش 10.`, sol: R`~~~js count-issues.mjs
// node count-issues.mjs owner/repo   (GITHUB_API و GITHUB_TOKEN اختياريين)
import { github } from './github.mjs'
const gh = github({ api: process.env.GITHUB_API, token: process.env.GITHUB_TOKEN })
let issues = 0, pulls = 0
for await (const item of gh.pages($__bt/repos/$__{process.argv[2]}/issues?state=open&per_page=10$__bt)) item.pull_request ? pulls++ : issues++
console.log({ issues, pulls })
~~~

~~~text التشغيل
{ issues: 25, pulls: 0 }
~~~

والعميل نفسه، [[github.mjs]]، في مشروع الوحدة الكبير. الجزء المهم منه:

~~~js
async *pages(path) {
  for (let next = path; next;) {
    const res = await call('GET', next)
    yield* await res.json()
    next = res.headers.get('link')?.match(/<([^>]+)>; rel="next"/)?.[1]
  }
}
~~~

[[async *]] بترجّع عنصر عنصر، فاللي بيستخدمها بيكتب [[for await]] ومش عارف إن فيه صفحات أصلًا. ولو وقف في النص بـ [[break]]، الصفحات الباقية مش هتتطلب.

على الحقيقي غيّر [[GITHUB_API]] وبس. وفي الشغل خلّي [[per_page=100]]: عُشر عدد الطلبات.` },
            { lvl: 'تطبيق', t: R`سيرفرك كان واقع ساعتين. اكتب الخطوات بالترتيب: إزاي تعرف إيه اللي فات، وإزاي تعوّضه، وليه مينفعش تعتمد على إن GitHub هيعيد لوحده. وجرّب نفس التوصيلة مرتين على سيرفرك.`, done: R`التانية رجعت [[duplicate]] والـ deploy اشتغل مرة واحدة.`, sol: R`1. Settings ← Webhooks ← الـ webhook ← **Recent Deliveries**: الفاشلة عليها علامة حمرا.
2. افتح واحدة، وشوف Response: timeout ولا 502 ولا 401؟ كل واحدة مشكلة مختلفة.
3. صلّح السيرفر الأول، وبعدين Redeliver. وللـ deploy، آخر push بس هو اللي يهم.
4. GitHub مبيعيدش الفاشل لوحده (من التوثيق الرسمي)، فلازم حد ياخد باله: مراقبة على [[/healthz]] من بره.

~~~text نفس الرقم d1 مرتين
202 queued
202 duplicate
~~~

الرقم بيفضل هو هو في الـ redelivery، وده اللي بيخلّي الحركة آمنة. وهو برضه حماية من حد سجّل طلب قديم موقّع صح وبعته تاني.` },
            { lvl: 'تحدي', t: R`السيرفر ده بيقبل معظم التوصيلات وبيرفض شوية بـ [[401 bad signature]] والـ secret صح. صاحبه بيقول «GitHub بيهرّج». لاقي الغلطة، واعمل payload يثبتها.

~~~js broken.mjs
// فيه غلطة واحدة. بيقبل معظم الـ deliveries، وبيرفض شوية من غير سبب واضح
import http from 'node:http'
import { verify } from './verify.mjs'

http.createServer(async (req, res) => {
  let raw = ''
  for await (const chunk of req) raw += chunk
  const payload = JSON.parse(raw)
  const ok = verify(process.env.WEBHOOK_SECRET, JSON.stringify(payload), req.headers['x-hub-signature-256'])
  res.writeHead(ok ? 202 : 401).end(ok ? 'queued\n' : 'bad signature\n')
}).listen(4030, '127.0.0.1')
~~~`, done: R`payload بيعدّي و payload بيقع، والفرق بينهم بايتات مش معنى. وبعد الإصلاح الاتنين بيعدّوا.`, sol: R`بيوقّع على [[JSON.stringify(payload)]] مش على اللي وصل. القراية والكتابة تاني بترجّع **نفس المعنى**، مش بالضرورة **نفس البايتات**:

~~~text c1.json ثم c2.json
202 queued
401 bad signature
~~~

~~~text اللي وصل، واللي اتوقّع عليه
{"ref":"refs/heads/main","msg":"fix caf\u00e9"}
{"ref":"refs/heads/main","msg":"fix café"}
~~~

[[\u00e9]] و [[é]] نفس الحرف، وبايتات مختلفة، فتوقيع مختلف. وعشان كده بيحصل «شوية»: بس لما اسم أو رسالة commit فيها حرف متكتوب بالشكل ده، أو أي مسافة أو ترتيب أرقام مختلف.

الإصلاح سطر واحد، والـ parse بعد الفحص:

~~~js
const ok = verify(process.env.WEBHOOK_SECRET, raw, req.headers['x-hub-signature-256'])
const payload = ok && JSON.parse(raw)
~~~

في Express نفس المشكلة: [[express.json()]] بياكل الـ body الخام قبل ما توصله. استخدم [[express.raw({ type: 'application/json' })]] على المسار ده بس. والدرس الأكبر: «بيشتغل غالبًا» في التوقيع معناها إنك بتوقّع على الحاجة الغلط.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`cat > v.mjs <<'JS'
import { createHmac, timingSafeEqual } from 'node:crypto'
const sign = (s, b) => 'sha256=' + createHmac('sha256', s).update(b).digest('hex')
const verify = (s, b, h) => { const a = Buffer.from(sign(s, b)), c = Buffer.from(h ?? ''); return a.length === c.length && timingSafeEqual(a, c) }
console.log(sign("It's a Secret to Everybody", 'Hello, World!'))
console.log('missing', verify('x', 'y'), 'forged', verify('x', 'y', sign('z', 'y')), 'good', verify('x', 'y', sign('x', 'y')))
const raw = '{"msg":"caf\\u00e9"}'
console.log('restringify', verify('x', JSON.stringify(JSON.parse(raw)), sign('x', raw)), 'raw', verify('x', raw, sign('x', raw)))
const link = '<http://x/issues?page=2>; rel="next", <http://x/issues?page=3>; rel="last"'
console.log(link.match(/<([^>]+)>; rel="next"/)[1])
JS
node v.mjs`, expect: [R`sha256=757107ea0eb2509fc211221cce984b8a37570b6d7586c22c46f4379c8b043e17`, R`missing false forged false good true`, R`restringify false raw true`, R`http://x/issues?page=2`] },
          ],
        },

        {
          cmd: "GitHub Pages و custom domain",
          title: "تنشر وتشارك: gist، و wiki، وموقع Pages على دومين اشتريته",
          learn: R`تختار المكان الصح لكل حاجة عايز تشاركها، وتنشر موقع static مجاني، وتربطه بدومين من غير ما حد ياخده منك، وتقرا سجلات الـ DNS وتلاقي الغلطة، ومتضيّعش داتا المستخدمين وإنت بتنقل.`,
          out: R`[[dns-check.mjs]] مسك خمس غلطات في سجلات الدومين. ونفس الصفحة على عنوان جديد فتحت فاضية، والداتا لسه على القديم.`,
          desc: R`كل أداة مشاركة في GitHub وراها ريبو git. الفرق في الشكل ومين بيكتب ومين بيشوف.

والجزء الكبير هنا: عندك موقع على Pages واشتريت دومين. الخطوات دقايق، بس كل خطوة فيها فخ، وواحد منهم بيبان للمستخدم إنه «كل شغلي اتمسح». الدومين اللي هنشتغل عليه مخترع، وعملناله سيرفر DNS صغير على الجهاز، فالمخرجات بجد. أما صفحات الإعدادات في GitHub ولوحة شركة الدومينات فمن التوثيق الرسمي، مش متجرّبة هنا.`,
          example: R`git clone https://gist.github.com/6cad326836d38bd3a7ae.git hello-gist
dig +noall +answer octocat.github.io A
nslookup -type=A octocat.github.io 1.1.1.1
curl -s -o /dev/null -w "%{http_code}" https://rdap.verisign.com/com/v1/domain/example.com
node pages-lint.mjs site
node dns-check.mjs notes-lab.example acme-notes`,
          lines: [
            R`gist عام من حساب التجارب بتاع GitHub. بيتعمله clone زي أي ريبو.`,
            R`عناوين Pages الأربعة، من موقع حقيقي شغال.`,
            R`نفس السؤال من ويندوز، وبتسأل resolver معيّن.`,
            R`الاسم محجوز ولا فاضي، من الـ registry نفسه: 200 محجوز، و 404 فاضي.`,
            R`روابط هتقع لما الموقع يبقى تحت [[/notes/]] بدل الجذر.`,
            R`السجلات كلها مرة واحدة، من كذا resolver (مشروع الوحدة المتوسط التاني).`,
          ],
          try: R`اسأل عن عناوين [[octocat.github.io]] مرتين ورا بعض. إيه الرقم اللي بيقل؟ وإيه اللي ترتيبه بيتغيّر؟`,
          sol: R`~~~text
octocat.github.io.	3477	IN	A	185.199.108.153
octocat.github.io.	3477	IN	A	185.199.111.153
octocat.github.io.	3477	IN	A	185.199.110.153
octocat.github.io.	3477	IN	A	185.199.109.153
~~~

الرقم اللي بعد الاسم هو الـ **TTL** بالثواني: الـ resolver محتفظ بالإجابة لحد ما يوصل صفر، وبعدها يسأل تاني. فلو غيّرت السجل دلوقتي، ناس هتشوف القديم لحد ما رقمها يخلص. وترتيب الـ IPs بيلف عشان الزوار يتوزعوا.`,
          teach: R`## ١. عايز تشارك إيه؟

| عندك | حطه في | ليه |
|---|---|---|
| دالة أو لوج تبعته لحد | **Gist** | ملف أو اتنين، بلينك، من غير ريبو |
| إزاي تشغّل المشروع | **README** | أول حاجة بتتقري، ومع الكود في نفس الـ commit |
| شرح طويل متشعب والكل بيعدّل فيه | **Wiki** | صفحات من المتصفح |
| docs للناس بره، أو موقع المشروع | **Pages** | موقع بجد، وبيطلع في البحث |

---

## ٢. Gist: ريبو صغير بلينك

[[gist.github.com]]، اسم ملف ومحتوى. وهو ريبو كامل، ليه تاريخ وينفع يتعمله fork:

~~~text
hello_world.rb
de5b9b5 
~~~

**Public** بيطلع في البحث والناس بتلاقيه. و **Secret** مبيطلعش، **بس مش خاص**: أي حد معاه اللينك بيفتحه من غير حساب. تقدر تحوّل secret لـ public، والعكس لأ. سر أو داتا عميل؟ ولا واحد فيهم.

## ٣. Wiki: ريبو تاني جنب الريبو

كل ريبو له wiki في ريبو منفصل اسمه [[<repo>.wiki.git]]:

~~~text git ls-remote https://github.com/gollum/gollum.wiki.git HEAD
de23af7a053135079d0a93b5c64ef60f6b46e416	HEAD
~~~

منفصل معناها: **مفيش PR ولا مراجعة**، والشرح مش بيتغيّر مع الكود في نفس الـ commit. واللي معاه write بيكتب، وممكن تفتحه للكل. وجوجل مبيفهرسهوش غير لو الريبو فوق ٥٠٠ نجمة والتعديل العام مقفول. عشان كده ناس كتير بتحط [[docs/]] في الريبو وتنشرها بـ Pages.

---

## ٤. Pages: موقع static مجاني

HTML و CSS و JS بس، من غير سيرفر ولا داتابيز. نوعين:

| | user أو organization site | project site |
|---|---|---|
| الريبو | اسمه لازم [[acme-notes.github.io]] | أي اسم |
| العنوان | [[acme-notes.github.io]] | [[acme-notes.github.io/notes]] |
| كام واحد | واحد للحساب | واحد لكل ريبو |

Settings ← Pages ← Source: **من branch** (الجذر أو [[/docs]])، أو **GitHub Actions** لو عندك build.

قبل ما تنشر، من التوثيق:

- الموقع **عام حتى لو الريبو خاص** (لو خطتك بتسمح أصلًا).
- حدود: 1 GB للموقع، و 100 GB تنزيل في الشهر، و ١٠ builds في الساعة من branch.
- ممنوع متجر أو SaaS، ومينفعش فيه كلام سر أو فيزا.
- commit عمله workflow بالـ [[GITHUB_TOKEN]] **مبيشغّلش** build.

### الفخ الأول: شغال عندي وواقع هناك

الـ project site عايش تحت [[/notes/]]. و [[/style.css]] معناها جذر **الدومين**. نفس الفولدر، مرة في الجذر ومرة تحت [[/notes/]]:

~~~text
200  localhost:5411/
200  localhost:5411/style.css
200  localhost:5412/notes/
404  localhost:5412/style.css
200  localhost:5412/notes/style.css
~~~

الحل روابط نسبية ([[style.css]])، أو إعداد [[base]] في الأداة بتاعتك (زي Vite). وخد بالك: أول ما تركّب دومين، الموقع بيرجع في الجذر. الروابط النسبية شغالة في الحالتين.

---

## ٥. الدومين: الترتيب أهم من الخطوات

**(أ) اتأكد إنه فاضي** من الـ registry مش من مواقع البيع:

~~~text example.com ثم اسم عشوائي
200
404
~~~

لكل نهاية سيرفر: [[.com]] من [[rdap.verisign.com/com/v1/domain/]]، و [[.dev]] و [[.app]] من [[pubapi.registry.google/rdap/domain/]].

**(ب) أثبت ملكيته الأول.** من إعدادات **حسابك** (مش الريبو) ← Pages ← Add a domain. بيديك TXT تحطه عند الشركة. من غيره، لو في يوم مسحت الريبو والسجلات لسه موجودة، أي حد يقدر ينشر موقعه على دومينك. سيب السجل ده على طول.

**(ج) ضيفه في الريبو** Settings ← Pages ← Custom domain، **قبل** ما تلمس الـ DNS. لنفس السبب. ولو بتنشر من branch، GitHub بيعمل commit فيه ملف [[CNAME]]: اعمل [[git pull]].

**(د) السجلات** عند الشركة اللي اشتريت منها:

| النوع | الاسم | القيمة |
|---|---|---|
| [[A]] ×4 | [[@]] | [[185.199.108.153]] و 109 و 110 و 111 |
| [[CNAME]] | [[www]] | [[acme-notes.github.io]] |
| [[TXT]] | [[_github-pages-challenge-acme-notes]] | الكود اللي اداهولك |

**(هـ) استنى**، وبعدين فعّل **Enforce HTTPS**. الشهادة بتطلع لوحدها بعد ما السجلات تبقى صح، وممكن تاخد لحد ٢٤ ساعة.

ومن الترمنال بـ [[gh]] (من التوثيق الرسمي، مجربناهمش على حساب حقيقي هنا):

~~~bash
gh api -X PUT 'repos/{owner}/{repo}/pages' -f cname=notes-lab.example
gh api 'repos/{owner}/{repo}/pages' --jq '.https_certificate.state'
gh api -X PUT 'repos/{owner}/{repo}/pages' -F https_enforced=true
~~~

[[-F]] في الأخير مش [[-f]]: [[-f]] بتبعت النص [["true"]]، و [[-F]] بتبعت true.

---

## ٦. فخاخ لوحة الشركة

1. **صفحة «الدومين محجوز».** الشركة حاطة A لوحدها. لازم تتمسح، وإلا جزء من الزوار بيروحولها والشهادة مبتطلعش.
2. **الاسم بيتكتب من غير الدومين.** اللوحة بتزوّده. كتبت الاسم كامل؟ بقى الدومين مرتين.
3. **المثال الرمادي مش قيمة.** لو سبت الخانة بتقول [[Required]].
4. **«فيه A بنفس الاسم».** طبيعي، عايزين أربعة. اختار Add additional مش Replace.
5. **[[*]] (wildcard) لأ.** بيفتح كل الأسماء تحتك، والتوثيق بيحذّر منه حتى لو الدومين متوثّق.

---

## ٧. تتأكد، ومن أكتر من مكان

~~~text dig notes-lab.example A +noall +answer   ثم   www ... CNAME
notes-lab.example.	300	IN	A	185.199.108.153
notes-lab.example.	300	IN	A	185.199.110.153
notes-lab.example.	300	IN	A	185.199.109.153
notes-lab.example.	300	IN	A	185.199.111.153

www.notes-lab.example.	300	IN	CNAME	acme-notes.github.io.
~~~

على ويندوز [[dig]] مش موجود. نفس السؤال، على موقع حقيقي شغال:

~~~text nslookup -type=A octocat.github.io 1.1.1.1
Non-authoritative answer:
Server:  one.one.one.one
Address:  1.1.1.1

Name:    octocat.github.io
Addresses:  185.199.108.153
          185.199.109.153
          185.199.110.153
          185.199.111.153
~~~

~~~text Resolve-DnsName octocat.github.io -Type A -Server 1.1.1.1
Name                                           Type   TTL   Section    IPAddress
----                                           ----   ---   -------    ---------
octocat.github.io                              A      3600  Answer     185.199.109.153
octocat.github.io                              A      3600  Answer     185.199.110.153
octocat.github.io                              A      3600  Answer     185.199.108.153
octocat.github.io                              A      3600  Answer     185.199.111.153
~~~

واسأل [[8.8.8.8]] كمان، لأن كل resolver عنده نسخته:

~~~text resolver لسه ماسك القديم
notes-lab.example.	300	IN	A	203.0.113.10
~~~

عندك أنت بس القديم؟ يبقى انتظار مش غلطة. قصّر الـ TTL لـ [[300]] **قبل** التغيير بيوم، مش بعده.

---

## ٨. الفخ الكبير: «شغلي كله اتمسح»

الموقع بيحفظ تقدّم المستخدم في [[localStorage]]. وده مربوط بالـ **origin**: البروتوكول والاسم والبورت. غيّرت الدومين؟ origin جديد، ومخزن فاضي. نفس الصفحة على عنوانين:

~~~text القديم ثم الجديد ثم 127.0.0.1 بدل localhost
http://localhost:5413  progress = 42
http://localhost:5414  progress = null
http://127.0.0.1:5413  progress = null
~~~

متمسحتش، هي على العنوان القديم. والأصعب إن GitHub أول ما تركّب الدومين بيحوّل القديم (301) للجديد، فكود الموقع مبقاش بيتفتح هناك. بس **أي صفحة** على نفس الـ origin بتوصل لنفس المخزن، حتى صفحة 404:

~~~text القديم بقى بيرد 404
404
http://localhost:5413  progress = 42
~~~

فالإنقاذ الفردي: افتح أي عنوان على الهوست القديم مبيتحوّلش، و F12، وانسخ القيمة، والصقها في الجديد. والحل الصح **قبل** ما تركّب الدومين في التحدي تحت.

ونفس القاعدة على [[http://]] و [[https://]]: اتنين origin. فعّل Enforce HTTPS قبل ما تقول للناس على العنوان. ولو عندك دخول بـ Google أو أي خدمة، العناوين المسموحة عندهم لازم يتضافلها الدومين الجديد.

## الخلاصة

- gist للقطعة، و README للبداية، و wiki للكتابة المفتوحة، و Pages للموقع.
- توثيق ← الريبو ← DNS ← HTTPS. بالترتيب ده.
- أربعة A، و www ← [[user.github.io]]، ومفيش حاجة زيادة ولا [[*]].
- دومين جديد = مخزن متصفح فاضي. انقل الداتا قبل التحويل.`,
          deep: {
            why: R`الدومين هو اللي بيفضل معاك لو سبت GitHub بكرة: الموقع يتنقل، واللينك عند الناس زي ما هو. وسجلات DNS سايبة من غير صاحب من أشهر طرق سرقة subdomain، لأن العنوان بتاعك واللي عليه بتاع حد تاني.`,
            how: R`سيرفرات Pages الأربعة عليها كل مواقع Pages في العالم، وبتعرف إنت عايز أنهي من header اسمه [[Host]] في الطلب. عشان كده الـ DNS لوحده مش كفاية، ولازم الدومين يتسجّل في ريبو، وعشان كده برضه أول واحد يسجّله بياخده لو مش متوثّق. والشهادة من Let's Encrypt بتطلع بعد ما يتأكدوا إن الدومين رايح لهم فعلًا.`,
            when: R`Pages لـ docs، وبورتفوليو، وموقع static، و build من Actions. محتاج سيرفر، أو headers بتاعتك، أو موقع خاص؟ مكان تاني. و wiki لفريق مش كله بيعرف git.`,
            mistakes: R`تحط اسم الريبو في الـ CNAME ([[acme-notes.github.io/notes]]): الـ DNS بيعرف أسماء، مش مسارات. وتمسح الموقع وتسيب السجلات. وتفتكر secret gist خاص. وتستعجل وتعمل Remove و Add كل دقيقتين فتبدأ الشهادة من الأول كل مرة.`,
          },
          ref: [
            { t: "GitHub: What is GitHub Pages?", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" },
            { t: "GitHub: Managing a custom domain", url: "https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site" },
            { t: "GitHub: Verifying your custom domain", url: "https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages" },
            { t: "GitHub: Securing Pages with HTTPS", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https" },
            { t: "GitHub: GitHub Pages limits", url: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits" },
            { t: "GitHub: Creating gists", url: "https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists" },
            { t: "GitHub: About wikis", url: "https://docs.github.com/en/communities/documenting-your-project-with-wikis/about-wikis" },
            { t: "GitHub: REST API endpoints for Pages", url: "https://docs.github.com/en/rest/pages/pages" },
          ],
          pre: [{ to: "start/IP و الدومين و DNS", why: R`الدومين والـ DNS من الأول` }, { to: "js/Web Storage: localStorage و sessionStorage", why: R`لو هتعمل التحدي` }],
          practice: [
            { lvl: 'سريع', t: R`gist ولا README ولا wiki ولا Pages ولا ولا واحد؟ (١) لوج ٢٠٠ سطر تبعته لحد يساعدك. (٢) docs لمكتبة عايزها تطلع في جوجل. (٣) أمر التشغيل. (٤) ملف [[.env]] لزميلك. (٥) محاضر اجتماعات فريق نصه مش مبرمجين. (٦) متجر بيبيع.`, done: R`ست إجابات، واتنين منهم «ولا واحد».`, sol: R`1. gist. وامسح منه أي token أو IP الأول، حتى لو secret.
2. Pages. الـ wiki غالبًا مش هيتفهرس.
3. README.
4. ولا واحد. مدير كلمات سر، أو [[.env.example]] من غير قيم.
5. wiki، بتتعدّل من المتصفح.
6. ولا واحد: ممنوع في شروط Pages.` },
            { lvl: 'تطبيق', t: R`اعمل صفحة فيها [[href="/style.css"]] وصورة بـ [[http://]]. شغّلها مرة في الجذر ومرة تحت [[/notes/]]. وبعدين اكتب [[pages-lint.mjs]] يمسك النوعين في كل ملفات HTML و CSS.`, done: R`السكربت مسك الاتنين برقم السطر، وبعد الإصلاح قال «تمام» والـ CSS رجع 200 تحت [[/notes/]].`, sol: R`~~~js serve.mjs
// node serve.mjs <folder> <port> [prefix]   زي GitHub Pages: project site بيعيش تحت /اسم-الريبو/
import http from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'

const [folder, port, prefix = '/'] = process.argv.slice(2)
const TYPE = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.mjs': 'text/javascript', '.js': 'text/javascript' }

http.createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  const send = (code, body, type = TYPE['.html']) => { res.writeHead(code, { 'content-type': type }); res.end(body) }
  const file = path.startsWith(prefix) ? path.slice(prefix.length) || 'index.html' : null
  if (file === null || normalize(file).startsWith('..')) return send(404, '<h1>404</h1>')
  try { send(200, await readFile(join(folder, file)), TYPE[extname(file)]) }
  catch { send(404, await readFile(join(folder, '404.html')).catch(() => '<h1>404</h1>')) }
}).listen(Number(port), '127.0.0.1', () => console.log($__bthttp://localhost:$__{port}$__{prefix}$__bt))
~~~

~~~js pages-lint.mjs
// node pages-lint.mjs <folder>   روابط هتقع على project site، وروابط http على صفحة https
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

let bad = 0
for (const f of readdirSync(process.argv[2], { recursive: true }).filter(f => /\.(html|css)$/.test(f))) {
  readFileSync(join(process.argv[2], f), 'utf8').split('\n').forEach((line, i) => {
    for (const [, url] of line.matchAll(/(?:(?:src|href)=["']|url\(["']?)([^"')]+)/g)) {
      const why = /^\/(?!\/)/.test(url) ? 'من جذر الدومين، هيقع تحت /repo/'
        : /^http:\/\//.test(url) && !/<a\b/.test(line) ? 'http جوه صفحة https'
        : null
      if (why) { bad++; console.log($__bt$__{f}:$__{i + 1}  $__{url}  ← $__{why}$__bt) }
    }
  })
}
console.log(bad ? $__bt\n$__{bad} رابط محتاج تصليح$__bt : 'تمام')
process.exitCode = bad ? 1 : 0
~~~

~~~text التشغيل
index.html:3  /style.css  ← من جذر الدومين، هيقع تحت /repo/
index.html:4  http://cdn.notes-lab.example/logo.png  ← http جوه صفحة https

2 رابط محتاج تصليح
exit=1
200  localhost:5411/
200  localhost:5411/style.css
200  localhost:5412/notes/
404  localhost:5412/style.css
200  localhost:5412/notes/style.css
~~~

- السطر المهم في النتيجة: [[5411/style.css]] بـ 200 و [[5412/style.css]] بـ 404. نفس الملف. عشان كده «شغال عندي».
- [[/^\/(?!\/)/]]: شرطة واحدة بس. [[//cdn…]] حاجة تانية (نفس البروتوكول).
- لينك [[<a>]] على موقع [[http]] مش مشكلة، هو مش بيتحمّل جوه الصفحة، فاستثنيناه.
- في Git Bash، [[/notes/]] كـ argument بيتقلب لـ [[C:/Program Files/Git/notes/]]. حط قدام الأمر [[MSYS_NO_PATHCONV=1]].` },
            { lvl: 'تطبيق', t: R`واحد بيقولك «عملت كل حاجة والموقع بيفتح ساعة آه وساعة لأ». دي سجلاته. لاقي أربع مشاكل، ولكل واحدة الحركة في اللوحة:

~~~text A، ثم www، ثم TXT (الاسم الصح --- والاسم مكرر)، ثم اسم عشوائي
notes-lab.example.	300	IN	A	185.199.108.153
notes-lab.example.	300	IN	A	185.199.110.153
notes-lab.example.	300	IN	A	185.199.109.153
notes-lab.example.	300	IN	A	203.0.113.10
acme-notes.github.io.notes-lab.example.
---
"4f1c9a7e22"
203.0.113.10
~~~`, done: R`أربع مشاكل بأربع حركات، وشرحت ليه «ساعة آه وساعة لأ».`, sol: R`1. **A غلط:** [[203.0.113.10]] بتاع صفحة الشركة لسه موجود، و [[185.199.111.153]] ناقص. امسح الأول وضيف التاني. وده سبب «ساعة آه وساعة لأ»: المتصفح بياخد واحد من الأربعة، وواحد منهم غلط.
2. **www:** رايح لـ [[acme-notes.github.io.notes-lab.example]]. اللوحة زوّدت الدومين لأن القيمة من غير نقطة في الآخر. اكتبها [[acme-notes.github.io.]] بالنقطة (وفي لوحات تانية من غيرها بتشتغل، فاتأكد بـ [[dig]]).
3. **TXT:** موجود بس تحت اسم فيه الدومين مرتين. الاسم في اللوحة لازم يبقى [[_github-pages-challenge-acme-notes]] بس.
4. **wildcard:** أي اسم بيرد. امسح سجل [[*]].

~~~text node dns-check.mjs notes-lab.example acme-notes

127.0.0.1:5303  
  x  A زيادة: 203.0.113.10
     الحل: امسحه. غالبًا صفحة «الدومين محجوز» بتاعة الشركة، ونص الزوار بيروحوله
  x  A ناقص: 185.199.111.153
     الحل: ضيفه جنب الموجود (Add additional)
  x  www رايح لـ acme-notes.github.io.notes-lab.example
     الحل: لوحة الشركة زوّدت الدومين في الآخر. اكتبها acme-notes.github.io. بنقطة في النهاية
  x  الدومين مش متوثّق (مفيش TXT)
     الحل: Settings ← Pages ← Add a domain، والاسم _github-pages-challenge-acme-notes
  x  فيه wildcard: أي اسم بيرد (203.0.113.10)
     الحل: امسح سجل *. ده باب لحد ياخد subdomain باسمك
exit=1
~~~` },
            { lvl: 'تطبيق', t: R`اشتغل على الورق: عندك [[acme-notes.github.io/notes]] من branch، واشتريت [[notes-lab.example]]. اكتب الخطوات كلها مرقّمة بالترتيب، وجنب كل واحدة «لو عملتها قبل اللي فوقها إيه يحصل»، وإزاي تتأكد إنها تمت.`, done: R`أول خطوة قصّر TTL أو وثّق الدومين، وآخر خطوة HTTPS وبعدها تعلن. ومفيش خطوة من غير أمر تأكيد.`, sol: R`| # | الخطوة | لو سبقت | تتأكد بـ |
|---|---|---|---|
| 1 | TXT التوثيق | حد تاني ياخد الدومين | [[dig _github-pages-challenge-acme-notes.notes-lab.example TXT +short]] |
| 2 | Verify من حسابك | — | علامة Verified جنبه |
| 3 | لو الموقع بيحفظ في المتصفح: ريبو تاني للجديد، والقديم صفحة تحويل (التحدي) | 301 بيقفل القديم والداتا جواه | افتح القديم وشوف الداتا وصلت |
| 4 | الدومين في إعدادات الريبو اللي هينشر | السجلات مفتوحة من غير صاحب | [[git pull]] وهتلاقي ملف [[CNAME]] |
| 5 | امسح صفحة الشركة، وحط ٤ سجلات A | نص الزوار غلط | [[dig notes-lab.example A +short]] |
| 6 | [[www]] | — | [[dig www.notes-lab.example CNAME +short]] |
| 7 | استنى الشهادة و Enforce HTTPS | الناس تحفظ داتا على [[http]] وتضيع | [[curl -sI http://notes-lab.example]] يرجّع 301 لـ https |
| 8 | العناوين المسموحة في خدمات الدخول | الدخول بيقع | جرّب تدخل بحساب |
| 9 | اعلن | — | القديم بيوديك للجديد: 301 لو نفس الريبو، وصفحة التحويل لو ريبو تاني |

لو الخطوة ٧ واقفة أكتر من يوم: دوّر على سجل زيادة، وبعدين Remove و Save تاني **مرة واحدة**.` },
            { lvl: 'تحدي', t: R`موقعك بيحفظ التقدّم في [[localStorage]] وهتنقله لدومين جديد. اعمل نقل من غير ما المستخدم يعمل حاجة: القديم يبعت الداتا للجديد، والجديد يستلمها مرة واحدة، وميمسحش شغل أحدث عليه، وميقبلش من أي موقع.`, done: R`القديم فيه 42 والجديد فاضي، وبعد النقل الجديد فيه 42. ولو الجديد فيه شغل، مبيتلمسش.`, sol: R`**الأول: لازم الاتنين يبقوا شغالين مع بعض.** لو ركّبت الدومين على نفس الريبو، GitHub هيحوّل القديم بـ 301 من عنده وكود القديم مش هيشتغل خالص. فانشر الجديد من **ريبو تاني** ([[notes-web]]) وركّب الدومين عليه هو، وسيب الريبو القديم من غير دومين، وصفحته بقت صفحة تحويل بس. وده كمان أحسن من أسبوع: القديم يقدر يفضل كده على طول.

القديم بيبعت الداتا في الـ hash: الجزء اللي بعد [[#]] **مبيروحش للسيرفر** ولا بيتكتب في لوجاته.

~~~js move.mjs
export const KEYS = ['progress', 'streak']          // اللي هيتنقل بس، وبالاسم

export function pack(store) {                        // على القديم
  const data = Object.fromEntries(KEYS.map(k => [k, store.getItem(k)]).filter(([, v]) => v !== null))
  return '#move=' + encodeURIComponent(JSON.stringify(data))
}

export function unpack(hash, store) {                // على الجديد
  if (!hash.startsWith('#move=')) return 'مفيش'
  if (KEYS.some(k => store.getItem(k) !== null)) return 'فيه شغل هنا، سيبته'
  let data
  try { data = JSON.parse(decodeURIComponent(hash.slice(6))) } catch { return 'تالف' }
  let n = 0
  for (const k of KEYS) if (typeof data?.[k] === 'string' && data[k].length < 100_000) { store.setItem(k, data[k]); n++ }
  return $__bt$__{n} اتنقل$__bt
}
~~~

~~~js في الصفحة
// صفحة القديم كلها: acme-notes.github.io/notes/
import { pack } from './move.mjs'
location.replace('https://notes-lab.example/' + pack(localStorage))

// أول حاجة في الجديد، قبل ما التطبيق يقرا المخزن
import { unpack } from './move.mjs'
unpack(location.hash, localStorage)
history.replaceState(null, '', location.pathname)    // شيل الداتا من العنوان ومن الـ history
~~~

~~~js move.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { pack, unpack } from './move.mjs'

const store = (o = {}) => { const m = new Map(Object.entries(o)); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v), m } }

test('بينقل المعروف بس', () => {
  const to = store()
  assert.equal(unpack(pack(store({ progress: '42', token: 'x' })), to), '1 اتنقل')
  assert.deepEqual([...to.m], [['progress', '42']])
})
test('الشغل الأحدث مبيتلمسش', () => {
  const to = store({ progress: '50' })
  assert.match(unpack(pack(store({ progress: '42' })), to), /سيبته/)
  assert.equal(to.getItem('progress'), '50')
})
test('hash تالف أو غريب: مفيش حاجة بتتكتب', () => {
  for (const h of ['', '#top', '#move=%', '#move=null', '#move=%7B%22progress%22%3A%7B%7D%7D']) {
    const to = store()
    unpack(h, to)
    assert.equal(to.m.size, 0)
  }
})
~~~

~~~text node --test
✔ بينقل المعروف بس (5.9467ms)
✔ الشغل الأحدث مبيتلمسش (0.8373ms)
✔ hash تالف أو غريب: مفيش حاجة بتتكتب (0.5277ms)
ℹ pass 3
ℹ fail 0
~~~

وفي متصفح بجد، القديم على بورت 5413 والجديد على 5414 (بورتين = اتنين origin):

~~~text شغل على القديم، ثم الجديد قبل النقل، ثم فتح القديم، ثم فتحه تاني
http://localhost:5413  progress = 42
http://localhost:5414/  progress = null  (مفيش)
http://localhost:5414/  progress = 42  (1 اتنقل)
http://localhost:5414/  progress = 42  (فيه شغل هنا، سيبته)
~~~

- **قايمة بالأسماء** مش كل المخزن: لو القديم فيه token دخول، مينفعش يمشي في عنوان.
- **أي حد يقدر يعمل لينك** [[#move=…]] ويبعته لمستخدم جديد، ومفيش header يقول جاي منين. عشان كده بنكتب لما المخزن فاضي بس، ونتأكد من النوع والحجم، والقيم دي متتحطش بـ [[innerHTML]] أبدًا.
- اللي بيكتب الدومين الجديد على طول من غير ما يعدّي على القديم؟ هيلاقيه فاضي. حط في الجديد زرار «كنت بتستخدم الموقع القديم؟» بيفتح القديم، وهو هيرجّعه بالداتا.
- ولو ركّبت الدومين خلاص على نفس الريبو، مفيش غير خطوات الـ console. درس لأول يوم في المشروع الجاي: الدومين الأول، وبعدين المستخدمين.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`mkdir site; printf '<link rel="stylesheet" href="/style.css">\n<img src="http://cdn.notes-lab.example/a.png">\n<a href="http://old.example/">x</a>\n' > site/index.html
cat > lint.mjs <<'JS'
import { readFileSync } from 'node:fs'
let bad = 0
readFileSync('site/index.html', 'utf8').split('\n').forEach((line, i) => {
  for (const [, url] of line.matchAll(/(?:src|href)=["']([^"']+)/g)) {
    if (/^\/(?!\/)/.test(url) || (/^http:/.test(url) && !/<a\b/.test(line))) { bad++; console.log(i + 1, url) }
  }
})
console.log('bad', bad)
console.log(new URL('/style.css', 'https://acme-notes.github.io/notes/').href, new URL('style.css', 'https://acme-notes.github.io/notes/').href)
console.log(new URL('http://notes-lab.example').origin === new URL('https://notes-lab.example').origin)
JS
node lint.mjs`, expect: [R`1 /style.css`, R`2 http://cdn.notes-lab.example/a.png`, R`bad 2`, R`https://acme-notes.github.io/style.css https://acme-notes.github.io/notes/style.css`, R`false`] },
          ],
        },

        {
          cmd: "fork ولا template، و InnerSource",
          title: "مجتمع GitHub: تلاقي مشروع وتحكم عليه، وتساهم، وتخلّي مشروعك يتلاقي",
          learn: R`تختار بين fork و template و clone، وتقرا Insights قبل ما تعتمد على مشروع، وتعرف Marketplace و Sponsors، وتطبّق طريقة الـ open source جوه شركة (InnerSource)، وإمتى GitHub Desktop والموبايل يكفوا.`,
          out: R`ريبو من template رفض ياخد تحديث بـ [[unrelated histories]]، وحليتها بـ cherry-pick. و [[why.mjs]] قالك المكتبة دي جاية مع مين.`,
          desc: R`لحد هنا اشتغلنا على الريبو بتاعك. هنا بره: مشاريع غيرك تستخدمها أو تساهم فيها، وناس تلاقي مشروعك وتساهم فيه.

الأزرار نفسها (Star، و Follow، و Sponsor) من التوثيق الرسمي. اللي بنجرّبه: الفرق الحقيقي بين fork و template في git، والـ dependency graph من ملف الـ lock.`,
          example: R`git -C mine pull --no-rebase ../shop-kit.git main
git -C mine fetch -q ../shop-kit.git main && git -C mine cherry-pick FETCH_HEAD
node why.mjs package-lock.json tiny-log
bash pulse.sh 30.days
curl -s https://api.github.com/repos/cli/cli/community/profile`,
          lines: [
            R`ريبو اتعمل من template بيحاول ياخد التحديثات: git بيرفض.`,
            R`الحل: هات الـ commit اللي محتاجه بس.`,
            R`المكتبة دي مباشرة ولا جاية مع غيرها، ومن أنهي طريق.`,
            R`نبض الريبو: مين شغال، وفين، وأنهي فولدر واحد بس فاهمه (مشروع الوحدة الصغير التاني).`,
            R`نتيجة الـ community profile لمشروع عام: أنهي ملفات موجودة وكام في المية.`,
          ],
          try: R`افتح ريبو مشروع بتستخدمه، وزوّد [[/contribute]] في آخر العنوان. وبعدين افتح تاب Insights. إيه اللي لقيته؟`,
          sol: R`[[/contribute]] بيعرض الـ issues اللي عليها [[good first issue]]: أسهل باب تبدأ منه. لو فاضية، المشروع إما مش محتاج ناس أو مش بيلزّق الـ label ده، فدوّر على [[help wanted]].

و Insights هتلاقي فيها Pulse و Contributors و Dependency graph، ومش هتلاقي **Traffic**: دي للي معاهم push بس.`,
          teach: R`## ١. fork، ولا template، ولا clone؟

| عايز | استخدم | التاريخ |
|---|---|---|
| تشغّله أو تقراه | **clone** | كامل على جهازك |
| تغيّر فيه وترجّع التغيير لصاحبه، أو تمشي وراه | **fork** | كامل، وبيفضل مربوط بالأصل |
| تبدأ مشروع جديد بنفس الشكل | **template** | commit واحد جديد |

زرار **Use this template** بيظهر لو صاحب الريبو علّم على Settings ← Template repository. بياخد الفولدرات والملفات من الـ branch الأساسي (وممكن تطلب كله)، ومبياخدش ملفات Git LFS.

الفرق بيبان في التاريخ:

~~~text fork ثم template
d195b20 second
9e22d0e start
---
f5d0403 Initial commit
~~~

وبيوجع يوم ما الأصل يتصلّح فيه حاجة وعايزها:

~~~text
8209d43 fix ci
d195b20 second
9e22d0e start

From ../shop-kit
 * branch            main       -> FETCH_HEAD
fatal: refusing to merge unrelated histories
~~~

الـ fork عادي. والـ template مفيش بينه وبين الأصل **ولا commit مشترك**، فمفيش حاجة يقارن بيها. فيه [[--allow-unrelated-histories]]، بس هيعمل conflict على كل ملف إنت غيّرته. هات اللي محتاجه بس:

~~~text
[main 99668d4] fix ci
 Date: Tue Dec 1 10:00:00 2026 +0200
 1 file changed, 1 insertion(+)
 create mode 100644 fix.txt
99668d4 fix ci
f5d0403 Initial commit
~~~

> **القاعدة:** هترجع تاخد أو تدي؟ fork. هتاخد مرة وتمشي؟ template.

---

## ٢. مشروعك يتلاقي إزاي

- **Topics:** كلمات جنب الوصف ([[cli]] و [[arabic]]). حروف صغيرة وأرقام وشرطة، ٥٠ حرف للواحدة، وعشرين بالكتير.
- **اسم ووصف** يقولوا بيعمل إيه. [[invoice-pdf]] مش [[project2]].
- **README** بيجاوب في أول شاشة: ده إيه، وشكله، وأشغّله إزاي.
- **LICENSE:** من غيره، قانونًا محدش له يستخدمه.
- **[[good first issue]]** على ٣ حاجات صغيرة فعلًا.

والبحث من الناحية التانية، بأرقام وقت كتابة الدرس:

~~~text api.github.com/search
topic:git language:javascript stars:>1000       22 ريبو
repo:cli/cli is:issue is:open                   1102
repo:cli/cli is:issue is:open label:"help wanted" no:assignee   1
~~~

السطر الأخير مهم: ١١٠٢ issue مفتوحة، و **واحدة** بس بتقول «تعالى». مش كل issue مفتوح معناه إنهم عايزين PR.

---

## ٣. تتابع: Star و Watch و Follow

| الزرار | بيعمل إيه |
|---|---|
| **Star** | علامة مرجعية ليك، وشكر لصاحبه. مبتجيبش إشعارات |
| **Watch** | إشعارات من الريبو. و Custom ← Releases بس هو الاختيار الهادي |
| **Follow** شخص | نشاطه العام في الصفحة الرئيسية عندك |
| **Follow** لـ organization | مناقشاتها وريبوهاتها الجديدة (لسه public preview) |
| **Fork** | نسخة عندك |

عدد النجوم بيقول «ناس عرفت عنه»، مش «شغال وبيتصان».

---

## ٤. Insights: قبل ما تعتمد على مشروع

تاب **Insights** في أي ريبو عام:

- **Pulse:** آخر أسبوع أو شهر: PRs اتدمجت، و issues اتقفلت. فاضي من ٨ شهور؟ علامة.
- **Contributors:** شخص واحد عامل ٩٥٪؟ يوم ما يزهق، المشروع وقف.
- **Dependency graph:** إيه اللي المشروع معتمد عليه، و **Dependents** مين معتمد عليه.
- **Community Standards:** أنهي ملفات موجودة (README، و LICENSE، و CONTRIBUTING…).
- **Traffic:** الزوار والـ clones لآخر **١٤ يوم بس**، وللي معاهم push. عايز أطول؟ سجّلها كل أسبوع من الـ API.

وفي ريبوهات الـ organization فيه **Repository insights**: لوحة عن الـ PRs وسرعة المراجعة. وعلى حساب مجاني، معظم الرسومات للريبوهات العامة بس.

### الـ dependency graph بيتبني من ملف الـ lock

كل مكتبة ضفتها بتجيب معاها مكتبات. الثغرة غالبًا في اللي إنت متعرفش إنها موجودة:

~~~text node why.mjs package-lock.json   ثم   ... tiny-log
مباشر 2، وجاي معاهم 3
cart-kit@1.2.0 ← tiny-log@1.4.0
pay-kit@2.1.0 ← http-lite@3.0.4 ← tiny-log@2.0.1
~~~

[[tiny-log]] عندك بنسختين من طريقين. Dependabot بيعمل نفس الحسبة، ويقارنها بقاعدة الثغرات، ويبعتلك تنبيه أو PR.

### Feature preview

صورتك ← Feature preview: ميزات جديدة تفتحها لحسابك. وفيه تلات مراحل: **private preview** (لناس معينة)، و **public preview** (للكل ومن غير ضمان دعم)، و **GA** (جاهزة للشغل). متبنيش شغل عميل على preview.

---

## ٥. Open source: مين بيكسب إيه

- **إنت:** بتقرا كود ناس شاطرة، وبتتراجع منهم، وعندك شغل يتشاف.
- **المشروع:** عيون أكتر على الأخطاء، وناس من بيئات مختلفة.
- **الشركات:** بتبني على حاجة موجودة، وبتصلّح فيها بدل ما تستنى.

و GitHub بيدي المشاريع العامة حاجات ببلاش: Actions، و Pages، وفحص الأسرار، و Dependabot، و Discussions.

**GitHub Sponsors:** تدفع لصاحب مشروع كل شهر أو مرة. من حساب شخصي مفيش أي عمولة، ومن organization لحد ٦٪. وملف [[.github/FUNDING.yml]] بيطلّع زرار Sponsor على الريبو. ولازم تكون في بلد مدعومة عشان تستقبل.

**GitHub Marketplace:** متجر فيه نوعين: **Actions** تحطها في workflow، و **Apps** بتشتغل على الريبوهات (فحص كود، إدارة مهام). أي حد ينشر مجاني، والبيع للـ organizations المتأكد منها بس. قبل ما تركّب App اقرا الصلاحيات: «يقرا كل الكود في كل الريبوهات» جملة كبيرة. وثبّت الـ Actions بـ SHA (درس Actions).

---

## ٦. InnerSource: نفس الطريقة جوه الشركة

فريق الدفع عنده مكتبة، وفريق المتجر محتاج فيها تعديل. الطريقة القديمة: تذكرة وتستنى شهرين. **InnerSource** يعني المشروع مفتوح لكل الشركة: فريق المتجر يفتح PR بنفسه، وفريق الدفع يراجع. صاحب المشروع لسه صاحبه.

التوثيق بيقول بيكسّبك تلات حاجات: **رؤية** (تشوف حل غيرك بدل ما تعيد اختراعه)، و **احتكاك أقل** (PR بدل تذكرة)، و **توحيد** الطريقة بين الفرق.

| محتاج | إزاي |
|---|---|
| الكل يشوفه | internal repo في Enterprise. وعلى خطة أقل: private وفريق «الكل» معاه read |
| يتلاقي | اسم واضح، ووصف، و topics ثابتة |
| اللي بره الفريق يعرف يساهم | README و CONTRIBUTING فيه «بنراجع في خلال يومين» |
| مين بيوافق | CODEOWNERS |
| تصليح يوصل للكل | Dependabot. وفي Enterprise فيه innersource advisories لثغرة داخلية |

وقيسها صح: كام PR جه من **بره** الفريق، وخد كام يوم. مش عدد الـ commits: اللي بيتقاس بعدد، الناس بتزوّد العدد.

---

## ٧. Desktop والموبايل

**GitHub Desktop:** برنامج مجاني ومفتوح المصدر. clone و commit و branch و push بأزرار، وشكل الـ diff مريح، والـ conflict بيوديك للمحرر.
**يكفي لـ:** مصمم أو كاتب محتوى، أو حد بيبدأ. **ميكفيش لـ:** bisect، و reflog، و worktree، وأي سكربت. وتقدر تستخدم الاتنين على نفس الفولدر، هو نفس الريبو.

**GitHub Mobile:** إشعارات، وفرز issues، ومراجعة PR ودمجه، وتعديل ملف في PR، وهو نفسه طريقة 2FA. **حلو لـ** «زميلك واقف على موافقة وإنت بره». ومتدمجش من الموبايل حاجة محتاجة تتجرّب.

## الخلاصة

- هترجع للأصل؟ fork. بداية جديدة؟ template.
- النجوم شهرة، و Pulse حياة. وبص مين عامل كام في Contributors.
- أغلب مكتباتك إنت مختارتهاش، فاعرف جاية مع مين.
- InnerSource = PR من بره الفريق بيتراجع بسرعة. من غير مراجعة سريعة، هو مجرد ريبو مكشوف.`,
          deep: {
            why: R`مشروعك الجاي ٩٠٪ منه كود ناس تانية. اللي بيعرف يحكم على مشروع في خمس دقايق بيوفّر على نفسه مكتبة ماتت في نص الشغل. واللي مشروعه بيتلاقي وبيتفهم بييجيله حد يصلّح فيه ببلاش.`,
            how: R`الـ fork على سيرفرات GitHub بيشارك الأصل نفس مخزن الـ objects، عشان كده بيتعمل في ثواني مهما كان الحجم، وعشان كده برضه commit في fork ممكن يتفتح بالـ SHA من عند الأصل حتى بعد مسح الـ fork. يعني سر اتعمله push في fork لازم يتغيّر، المسح مش كفاية. والـ template بيعمل commit أول جديد من الملفات، فمفيش أي رابط.`,
            when: R`template لأي حاجة بتعملها أكتر من مرتين: خدمة جديدة، أو تقرير عميل. و fork لو عندك تعديل على مكتبة مستني يتقبل، وحط ميعاد ترجع فيه للأصل: fork عايش سنتين بقى مشروعك إنت.`,
            mistakes: R`تعمل fork لمشروع جديد بتاعك، فتلاقي مكتوب عليه «forked from»، ومحتاج Settings ← Leave fork network عشان تفصله. وتختار مكتبة بالنجوم بس. وتفتح PR كبير من غير issue. و InnerSource من غير وقت مخصص للمراجعة، فأول PR من بره بيفضل شهر ومحدش بيفتح تاني.`,
          },
          ref: [
            { t: "GitHub: Creating a template repository", url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository" },
            { t: "GitHub: Forks", url: "https://docs.github.com/en/pull-requests/reference/forks" },
            { t: "GitHub: About repository graphs", url: "https://docs.github.com/en/repositories/viewing-activity-and-data-for-your-repository/about-repository-graphs" },
            { t: "GitHub: About the dependency graph", url: "https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-graph" },
            { t: "GitHub: About GitHub Sponsors", url: "https://docs.github.com/en/sponsors/getting-started-with-github-sponsors/about-github-sponsors" },
            { t: "GitHub: About GitHub Marketplace for apps", url: "https://docs.github.com/en/apps/github-marketplace/github-marketplace-overview/about-github-marketplace-for-apps" },
            { t: "GitHub: Finding ways to contribute to open source", url: "https://docs.github.com/en/get-started/exploring-projects-on-github/finding-ways-to-contribute-to-open-source-on-github" },
            { t: "Microsoft Learn: Manage an InnerSource program", url: "https://learn.microsoft.com/en-us/training/modules/manage-innersource-program-github/2-manage-innersource-program" },
            { t: "GitHub: GitHub Mobile", url: "https://docs.github.com/en/get-started/using-github/github-mobile" },
          ],
          pre: [{ to: "git/README و CONTRIBUTING و .github", why: R`ملفات الريبو اللي بنقيسها هنا` }, { to: "git/roles و teams و rulesets", why: R`internal والفرق` }],
          practice: [
            { lvl: 'سريع', t: R`fork ولا template ولا clone ولا branch؟ (١) تصلّح غلطة في مكتبة مش بتاعتك. (٢) كل عميل جديد بيبدأ بنفس هيكل المشروع. (٣) تعديل في ريبو إنت عندك عليه write. (٤) تجرّب مشروع وتمسحه. (٥) مكتبة شركتك بتستخدمها بس محتاجة سطر صاحبها مش عايز يقبله.`, done: R`خمس إجابات بسبب.`, sol: R`1. fork، و branch جواه، و PR.
2. template.
3. branch في نفس الريبو. الـ fork هنا لفة من غير فايدة.
4. clone.
5. fork، وده أغلى اختيار: كل إصدار جديد هتدمجه بإيدك. جرّب الأول [[patch-package]] أو إعداد في المكتبة نفسها.` },
            { lvl: 'سريع', t: R`مكتبتين بيعملوا نفس الحاجة. **أ:** ١٢ ألف نجمة، آخر release من ٢٢ شهر، ٣٤٠ issue مفتوحة، شخص واحد عامل ٩٦٪. **ب:** ٩٠٠ نجمة، release كل شهر، أربع ناس بيدمجوا، وعليها ٦٠٠ مشروع معتمد. تختار أنهي لمشروع عميل؟ وإيه اللي تفحصه كمان قبل ما تقرر؟`, done: R`اختيار بسبب، وتلات حاجات تتفحص.`, sol: R`**ب.** عايشة، ومش واقفة على شخص. النجوم بتتجمع من سنين ومبتنقصش.

وقبل القرار:

1. **LICENSE** ينفع لشغل مدفوع؟
2. بتجيب معاها كام مكتبة؟ [[node why.mjs package-lock.json]] قبل وبعد.
3. افتح آخر ٥ issues اتقفلوا: الرد محترم وسريع؟
4. فيه تنبيهات أمان مفتوحة؟

و «أ» مش وحشة لو صغيرة وخلصت فعلًا: دالة بتنسّق رقم مش محتاجة release كل شهر.` },
            { lvl: 'تطبيق', t: R`اعمل ريبو [[shop-kit]] فيه اتنين commits. اعمل منه fork (بـ [[git clone --bare]]) ونسخة template ([[git archive]] في ريبو جديد). صلّح حاجة في الأصل، وهاتها في الاتنين.`, done: R`الـ fork خدها بـ pull، والتاني رفض بـ [[refusing to merge unrelated histories]] وبعدين خدها بـ cherry-pick.`, sol: R`~~~bash
git clone -q --bare shop-kit.git fork.git && git clone -q fork.git myfork
git init -q -b main mine
git -C kit archive HEAD | tar -x -C mine
git -C mine add . && git -C mine commit -qm 'Initial commit'
# بعد ما الأصل اتصلّح:
git -C myfork pull -q ../shop-kit.git main
git -C mine pull --no-rebase ../shop-kit.git main
git -C mine fetch -q ../shop-kit.git main && git -C mine cherry-pick FETCH_HEAD
~~~

~~~text الناتج
d195b20 second
9e22d0e start
---
f5d0403 Initial commit
8209d43 fix ci
d195b20 second
9e22d0e start
From ../shop-kit
 * branch            main       -> FETCH_HEAD
fatal: refusing to merge unrelated histories
[main 99668d4] fix ci
 Date: Tue Dec 1 10:00:00 2026 +0200
 1 file changed, 1 insertion(+)
 create mode 100644 fix.txt
99668d4 fix ci
f5d0403 Initial commit
~~~

[[FETCH_HEAD]] آخر حاجة اتجابت، فالأمر بياخد آخر commit بس. عايز أكتر؟ اكتب الـ SHAs. وعلى فريق عنده ١٥ خدمة من نفس الـ template، cherry-pick في كل واحدة مش حل: طلّع المشترك في مكتبة أو reusable workflow، والـ template يفضل للبداية بس.` },
            { lvl: 'تطبيق', t: R`اكتب [[why.mjs]]: من [[package-lock.json]]، من غير اسم يقول كام مباشر وكام جاي معاهم، وباسم يطبع كل الطرق اللي وصلته. خد بالك إن نفس المكتبة ممكن تكون بنسختين.`, done: R`[[tiny-log]] طلع من طريقين، 1.4.0 و 2.0.1.`, sol: R`~~~js why.mjs
// node why.mjs package-lock.json [name]   زي الـ dependency graph: مباشر ولا جاي مع حد، ومن أنهي طريق
import { readFileSync } from 'node:fs'

const [file, name] = process.argv.slice(2)
const { packages } = JSON.parse(readFileSync(file, 'utf8'))
const root = packages['']
const direct = Object.keys({ ...root.dependencies, ...root.devDependencies })

// Node بيدوّر على المكتبة جوه node_modules الأقرب، وبعدين يطلع لفوق
const find = (from, dep) => {
  for (let at = from; ; at = at.includes('/node_modules/') ? at.slice(0, at.lastIndexOf('/node_modules/')) : '') {
    const key = $__bt$__{at ? at + '/' : ''}node_modules/$__{dep}$__bt
    if (packages[key]) return key
    if (!at) return null
  }
}
const paths = []
const walk = (key, trail) => {
  const own = key.slice(key.lastIndexOf('node_modules/') + 13)
  if (trail.some(t => t.startsWith(own + '@'))) return
  const here = [...trail, $__bt$__{own}@$__{packages[key].version}$__bt]
  if (own === name) paths.push(here)
  for (const dep of Object.keys(packages[key].dependencies ?? {})) { const next = find(key, dep); if (next) walk(next, here) }
}

const all = Object.keys(packages).length - 1
if (!name) console.log($__btمباشر $__{direct.length}، وجاي معاهم $__{all - direct.length}$__bt)
else {
  for (const d of direct) walk(find('', d), [])
  console.log(paths.length ? paths.map(p => p.join(' ← ')).join('\n') : $__bt$__{name} مش موجودة$__bt)
}
~~~

~~~text التشغيل
مباشر 2، وجاي معاهم 3
cart-kit@1.2.0 ← tiny-log@1.4.0
pay-kit@2.1.0 ← http-lite@3.0.4 ← tiny-log@2.0.1
left-lab مش موجودة
~~~

- **[[find]]** بتقلّد Node: بتدوّر جوه [[node_modules]] بتاعة المكتبة نفسها، وبعدين تطلع لفوق. عشان كده [[http-lite]] شافت 2.0.1 والباقي شاف 1.4.0.
- **[[trail.some]]** بتوقف اللفة لو مكتبتين معتمدين على بعض.
- فايدتها يوم التنبيه: «ثغرة في [[tiny-log]] 2.0.1». إنت مش عندك سطر تغيّره، فالحل تحديث [[pay-kit]]، لأنه الباب اللي دخلت منه.
- الأمر الجاهز [[npm ls tiny-log]] أو [[npm explain]]. كتبناه عشان تعرف الشاشة بتاعة GitHub بتتحسب إزاي.` },
            { lvl: 'تحدي', t: R`شركتك فيها مكتبة [[pay-kit]] عند فريق واحد، وتلات فرق بيبعتولهم تذاكر. حوّلها InnerSource: اكتب الملفات اللي ناقصة، ومين له إيه، وأول ٣ issues، والرقم اللي هتقيسه بعد شهرين. وافحص الريبو بـ [[repo-health.sh]] (مشروع الوحدة الصغير).`, done: R`الفحص كله أخضر، و CONTRIBUTING فيه وقت رد مكتوب، والرقم مش عدد commits.`, sol: R`**الصلاحيات:** فريق «كل المطوّرين» معاه read (أو internal repo)، وفريق الدفع write و CODEOWNERS. اللي بره بيشتغل من fork أو يتفتحله branch. ومتديش للكل write «عشان يساهموا»: المساهمة PR، مش push.

~~~md CONTRIBUTING.md
# تساهم في pay-kit من فريق تاني

1. افتح issue الأول لو التغيير أكتر من ٣٠ سطر. سطرين: محتاج إيه، وليه.
2. $__btnpm ci && npm test$__bt لازم يبقوا خضر. كل إصلاح معاه تست.
3. افتح PR. **بنرد في خلال يومين شغل.** مردّيناش؟ اعمل منشن لـ @acme-co/payments.
4. لو قلنا لأ هنقول ليه، وهنقترح مكان تاني للتغيير.

اللي منقبلوش: أي تعديل بيسجّل رقم كارت، أو بيغيّر شكل الفاتورة من غير موافقة الحسابات.
~~~

~~~text CODEOWNERS
*            @acme-co/payments
/docs/       @acme-co/payments @acme-co/support
~~~

**أول ٣ issues** عليهم [[good first issue]]، ومن تذاكر حقيقية قديمة: رسالة خطأ مش مفهومة، ومثال ناقص في README، وتست لحالة بتتكرر.

~~~text bash repo-health.sh
✓ README: README.md
✓ LICENSE: MIT License
✓ CONTRIBUTING: CONTRIBUTING.md
✓ SECURITY: SECURITY.md
✓ CODEOWNERS: .github/CODEOWNERS
✓ issue form: 1 قالب
✓ PR template: .github/pull_request_template.md
تمام
~~~

**بعد شهرين:** كام PR من بره الفريق اتدمج، ومتوسط الأيام لأول رد، والتذاكر قلّت ولا لأ. لو المدة لأول رد بتزيد، المشكلة في وقت فريق الدفع مش في حماس الناس: خصصوا حد كل أسبوع للمراجعة.

> كتبت «بنرد في يومين»؟ دي أهم جملة في الملف، وأسرع حاجة تموّت الفكرة لو متنفذتش. لو مش ضامنها اكتب خمسة.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`export GIT_AUTHOR_NAME=Lab GIT_AUTHOR_EMAIL=lab@example.com GIT_COMMITTER_NAME=Lab GIT_COMMITTER_EMAIL=lab@example.com
git init -q -b main kit; echo a > kit/a.txt; git -C kit add .; git -C kit commit -qm start
git clone -q kit fork; mkdir mine; cp kit/a.txt mine/; git init -q -b main mine; git -C mine add .; git -C mine commit -qm init
echo fix > kit/fix.txt; git -C kit add .; git -C kit commit -qm fix
git -C fork pull -q origin main && ls fork
git -C mine pull --no-rebase ../kit main 2>&1 | grep fatal
git -C mine cherry-pick FETCH_HEAD > /dev/null && git -C mine log --format=%s`, expect: [R`fix.txt`, R`fatal: refusing to merge unrelated histories`, R`init`] },
          ],
        },

      ],
    },
]);
