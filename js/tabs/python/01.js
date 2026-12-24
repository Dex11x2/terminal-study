// كل درس هنا في مكان واحد:
//   cmd      اسم الأمر (ولازم يبقى فريد جوه التاب، لأن التقدم محفوظ بيه)
//   title    العنوان القصير، ودا اللي بيظهر كسؤال في «اختبرني»
//   desc     الشرح. الفقرات مفصولة بسطر فاضي، و [[كلام]] بيتعرض كـ code
//   example  المثال. كل سطر أمر، والسطور اللي بتبدأ بـ # تعليق
//   try      التجربة اللي تعملها بإيدك
//   flag     اختياري: "danger" أو "script" (من غير prompt) أو "keys" أو "term" أو "console"
//   mac      اختياري (bash بس): ["both"|"diff"|"linux", ملاحظة الماك]
//   deep     اختياري: why / how / when / mistakes
//   teach    اختياري: «الشرح خطوة بخطوة»: markdown صغير (## و ### و ~~~lang عنوان ... ~~~ و جداول | و - و 1. و > و ---). القواعد في README
//   lines    اختياري: شرح لكل سطر في المثال بالترتيب، من غير السطور الفاضية والتعليقات
//   sol      اختياري: حل التجربة والناتج المتوقع (بيظهر مقفول تحت «جرّب»)
//   solCode  اختياري: كود الحل، بيتعرض كـ مثال تحت الـ sol
//   check    اختياري: تمرين بيتصحح لوحده في الصفحة
//            JS:  { lang: "js", starter, tests: R`test("..", () => expect(x).toBe(y))`, solution }
//            SQL: { lang: "sql", setup: R`CREATE TABLE ...; INSERT ...`, starter, expect: [[...صفوف]] أو expectSql: R`استعلام مرجعي`, solution, ordered }
//            solution حل مرجعي مش بيظهر، و npm run check بيتأكد إنه بيعدّي الاختبارات. المتاح في tests: test و expect(x).toBe/toEqual/toThrow/toBeTruthy/toBeFalsy
// ولو محتاج تكتب ${ جوه R`...` اكتبها $__{ والصفحة بترجّعها.

TAB("python", {
  label: "Python",
  prompt: "(venv) $ ",
  lab: R`mkdir -p ~/lab/py && cd ~/lab/py
python3 -m venv .venv
source .venv/bin/activate`,
  labText: "كل مشروع Python ليه venv خاص بيه. على ويندوز التفعيل بـ .venv\\Scripts\\Activate.ps1 بدل source.",
  levels: {"1":["البداية","تشغيل Python، و venv و pip، وأول سكربت: تشغيله، والـ arguments والـ exit codes، والملفات والفولدرات بـ pathlib و shutil"],"2":["المتوسط","pytest بالتفصيل، والـ debugging، و FastAPI بـ uvicorn، وأدوات السكربتات (argparse و JSON و CSV و YAML و logging و subprocess و HTTP و re)، وسكربتات أتمتة كاملة"],"3":["المتقدم","Python جوه Docker وعلى السيرفر، وسكربتات محترمة: تتسطّب كأمر، وتتجدول، وتستحمل الأخطاء، وتشتغل بالتوازي، وتتختبر"]},
  categories: [
    {
      t: "البيئة والمكتبات",
      l: 1,
      n: "كل مشروع في venv خاص بيه، والمكتبات بنسخ ثابتة",
      projects: [
        { lvl: 'صغير', t: R`مشروع جديد في أمر واحد`, what: R`سكربت [[newproj.ps1]] أو [[newproj.sh]] بياخد اسم، ويعمل الفولدر، و venv جواه، و [[.gitignore]] فيه [[.venv/]]، و [[requirements.txt]] فاضي، و [[main.py]] بيطبع Hello. من درس الـ venv.`, done: R`[[newproj demo]] بيعمل الفولدر جاهز، و [[demo\.venv\Scripts\python main.py]] بيطبع Hello، ولو الفولدر موجود بيرفض برسالة ومبيدوسش عليه.`, sol: R`**هتشوف إيه:** تكتب اسم المشروع، وبعد ثواني فولدر جاهز فيه venv و [[.gitignore]] و [[main.py]] شغال.

~~~bash newproj.sh
#!/usr/bin/env bash
# newproj.sh NAME: مشروع Python جديد جاهز للشغل
set -euo pipefail

name="$__{1:-}"
if [[ ! "$name" =~ ^[A-Za-z][A-Za-z0-9_-]*$ ]]; then
  echo "usage: newproj.sh NAME   (حروف إنجليزي وأرقام و - و _)" >&2
  exit 2
fi
if [ -e "$name" ]; then
  echo "موجود أصلًا: $name. مش هكتب فوقه" >&2
  exit 1
fi

mkdir "$name"
python3 -m venv "$name/.venv"
echo ".venv/" > "$name/.gitignore"
: > "$name/requirements.txt"
cat > "$name/main.py" <<'PY'
def main():
    print("Hello")

if __name__ == "__main__":
    main()
PY
echo "جاهز. جرّب: $name/.venv/bin/python $name/main.py"
~~~

~~~text الناتج على أوبونتو 24.04
$ bash newproj.sh demo
جاهز. جرّب: demo/.venv/bin/python demo/main.py
$ demo/.venv/bin/python demo/main.py
Hello
$ ls -A demo
.gitignore
.venv
main.py
requirements.txt
$ bash newproj.sh demo; echo "exit: $?"
موجود أصلًا: demo. مش هكتب فوقه
exit: 1
$ bash newproj.sh "../x"; echo "exit: $?"
usage: newproj.sh NAME   (حروف إنجليزي وأرقام و - و _)
exit: 2
~~~

نفس السكربت على ويندوز:

~~~powershell newproj.ps1
param([Parameter(Mandatory)][string]$Name)
$ErrorActionPreference = 'Stop'

if ($Name -notmatch '^[A-Za-z][A-Za-z0-9_-]*$') {
    [Console]::Error.WriteLine('اسم غلط: حروف إنجليزي وأرقام و - و _')
    exit 2
}
if (Test-Path $Name) {
    [Console]::Error.WriteLine("موجود أصلًا: $Name. مش هكتب فوقه")
    exit 1
}

New-Item -ItemType Directory $Name | Out-Null
py -m venv "$Name\.venv"
Set-Content "$Name\.gitignore" '.venv/'
New-Item "$Name\requirements.txt" | Out-Null
Set-Content "$Name\main.py" @'
def main():
    print("Hello")

if __name__ == "__main__":
    main()
'@
"جاهز. جرّب: $Name\.venv\Scripts\python $Name\main.py"
~~~

~~~text الناتج على ويندوز
PS> .\newproj.ps1 demo
جاهز. جرّب: demo\.venv\Scripts\python demo\main.py
PS> demo\.venv\Scripts\python demo\main.py
Hello
PS> .\newproj.ps1 demo; "exit: $LASTEXITCODE"
موجود أصلًا: demo. مش هكتب فوقه
exit: 1
~~~

**الشرح حتة حتة:**

- **الفحص قبل أي [[mkdir]].** الاسم بيتقارن بـ regex: أول حرف إنجليزي، وبعده حروف وأرقام و [[-]] و [[_]]. فـ [[../x]] و [[-rf]] واسم فيه مسافة كلهم مرفوضين من غير ما تفكر في كل واحد.
- [[-e]] بتسأل عن **أي حاجة** بالاسم ده، فولدر أو ملف. و [[mkdir]] من غير [[-p]] عن قصد: لو الفولدر ظهر بين الفحص والأمر، يقع بدل ما يكمّل فوقه.
- [[<<'PY']] بعلامات تنصيص: الشيل ميلمسش اللي جوه (لو فيه [[$]]). وفي PowerShell النظير [[@' ... '@]]، والقفلة لازم في أول السطر.
- [[: > file]]: الـ [[:]] أمر مبيعملش حاجة، والتحويل بيعمل ملف فاضي.
- السكربت مبيفعّلش الـ venv: مينفعش أصلًا (بيشتغل في shell لوحده)، فبيقولك الأمر الجاهز.

**غلطات بتحصل هنا:** تكتب [[mkdir -p "$name"]] و [[python3 -m venv]] من غير فحص، وتشغّله بالغلط باسم مشروع شغال: [[main.py]] بتاعك اتبدّل بـ Hello.` },
        { lvl: 'صغير', t: R`أنا شغال على أنهي Python؟`, what: R`[[whichpy.py]] بيطبع [[sys.executable]] و [[sys.version]] وجوه venv ولا لأ ([[sys.prefix != sys.base_prefix]]) وعدد المكتبات المتسطّبة من [[importlib.metadata.distributions()]].`, done: R`بره الـ venv بيقول «مش جوه venv» وجواه بيقول اسم الفولدر، وعدد المكتبات بيزيد واحد بعد أي [[pip install]] لمكتبة ملهاش dependencies.`, sol: R`**هتشوف إيه:** أمر واحد يقولك أنهي Python شغال، ونسخته، وانت جوه venv ولا لأ، وعنده كام مكتبة.

~~~python whichpy.py
"""whichpy.py: أنا شغال على أنهي Python؟"""
import sys
from importlib.metadata import distributions
from pathlib import Path

in_venv = sys.prefix != sys.base_prefix
names = {(d.metadata["Name"] or "").lower() for d in distributions()} - {""}

print("python:  ", sys.executable)
print("version: ", sys.version.split()[0])
print("venv:    ", Path(sys.prefix).name if in_venv else "مش جوه venv")
print("base:    ", sys.base_prefix)
print("packages:", len(names))
~~~

~~~text الناتج على أوبونتو 24.04
$ python3 whichpy.py
python:   /usr/bin/python3
version:  3.12.3
venv:     مش جوه venv
base:     /usr
packages: 11
$ python3 -m venv .venv
$ .venv/bin/python whichpy.py
python:   /home/sara/lab/.venv/bin/python
version:  3.12.3
venv:     .venv
base:     /usr
packages: 1
$ .venv/bin/pip install -q idna
$ .venv/bin/python whichpy.py | tail -1
packages: 2
~~~

بعد تسطيب [[idna]] (مالهاش dependencies) العدد زاد واحد بالظبط.

**الشرح حتة حتة:**

- [[sys.executable]] مسار البرنامج اللي بينفّذ السطر ده دلوقتي. لما [[pip]] يقول متسطّبة و [[import]] يقول لأ، قارن السطر ده بـ [[pip --version]].
- [[sys.version]] نص طويل فيه تاريخ البناء والمترجم، و [[.split()[0]]] أول كلمة منه: الرقم.
- [[sys.prefix != sys.base_prefix]] هو السؤال الرسمي «أنا في venv؟»، وشغال حتى من غير تفعيل زي ما التجربة بتوري.
- [[distributions()]] بتلف على كل باكدج متسطّب في [[sys.path]]. جمعناهم في مجموعة (set) لأن نفس الاسم ممكن يظهر مرتين لو موجود في مكانين.
- الواحدة اللي في الـ venv الجديد هي [[pip]] نفسه.

**غلطات بتحصل هنا:**

- تعد بـ [[len(list(...))]] على Python بتاع النظام، فتلاقي رقم أكبر من [[pip list]] بسبب المكرر.
- تسمّي السكربت باسم موديول هو بيستخدمه، زي [[importlib.py]] أو [[pathlib.py]]: ملفك هيخبّي بتاع Python والـ import يقع.` },
        { lvl: 'متوسط', t: R`فاحص requirements`, what: R`[[check_reqs.py]] بيقارن كل سطر [[==]] في [[requirements.txt]] باللي متسطّب، وبيطبع جدول: الاسم والمطلوب والمتسطّب والحالة، ويخرج بـ ١ لو فيه مشكلة عشان ينفع في CI. من درسين pip و freeze.`, done: R`على venv سليم ٠، وبعد [[pip uninstall]] لمكتبة أو تسطيب نسخة تانية بيطلّع السطر الغلط بالظبط ويخرج بـ ١، والسطور الفاضية والتعليقات و [[-r]] متتجاهلة.`, sol: R`**هتشوف إيه:** جدول بكل مكتبة مطلوبة والمتسطّب منها وحالتها، والأمر بيخرج بـ ١ لو فيه أي فرق، فـ CI يقف لوحده.

~~~python check_reqs.py
"""check_reqs.py [FILE]: المطلوب في requirements قصاد المتسطّب"""
import re
import sys
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path

PIN = re.compile(r"^([A-Za-z0-9][A-Za-z0-9._-]*)(?:\[[^\]]*\])?\s*==\s*([^\s;#]+)")

def read_pins(text):
    for raw in text.splitlines():
        match = PIN.match(raw.strip())
        if match:
            yield match.group(1), match.group(2)

def status(name, wanted):
    try:
        found = version(name)
    except PackageNotFoundError:
        return "-", "MISSING"
    return found, "ok" if found == wanted else "DIFFERENT"

def main(argv: list[str]) -> int:
    path = Path(argv[0] if argv else "requirements.txt")
    try:
        pins = list(read_pins(path.read_text(encoding="utf-8-sig")))
    except OSError as e:
        print(f"{path}: {e.strerror}", file=sys.stderr)
        return 2
    if not pins:
        print(f"{path}: مفيش ولا سطر name==version", file=sys.stderr)
        return 2

    bad = 0
    print(f"{'PACKAGE':<22}{'WANTED':<12}{'INSTALLED':<12}STATUS")
    for name, wanted in pins:
        found, state = status(name, wanted)
        bad += state != "ok"
        print(f"{name:<22}{wanted:<12}{found:<12}{state}")
    return 1 if bad else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
~~~

~~~text requirements.txt
# مكتبات التشغيل
-r base.txt

Requests[socks]==2.32.3   # بحرف كبير و extra
idna==3.10; python_version >= "3.9"
charset_normalizer==3.4.4
~~~

~~~text الناتج على أوبونتو 24.04
$ .venv/bin/python check_reqs.py; echo "exit: $?"
PACKAGE               WANTED      INSTALLED   STATUS
Requests              2.32.3      2.32.3      ok
idna                  3.10        3.10        ok
charset_normalizer    3.4.4       3.4.4       ok
exit: 0
$ .venv/bin/pip uninstall -y -q requests
$ .venv/bin/pip install -q idna==3.6
$ .venv/bin/python check_reqs.py; echo "exit: $?"
PACKAGE               WANTED      INSTALLED   STATUS
Requests              2.32.3      -           MISSING
idna                  3.10        3.6         DIFFERENT
charset_normalizer    3.4.4       3.4.4       ok
exit: 1
~~~

**الشرح حتة حتة:**

- الـ regex في [[PIN]] بيمسك ٤ حاجات من سطر حقيقي: الاسم، وبعده extras بين [[[ ]]] لو فيه، وبعده [[==]]، وبعده النسخة لحد أول مسافة أو [[;]] أو [[#]]. أي سطر مش بالشكل ده (فاضي، تعليق، [[-r]]) مبيطابقش وبيتعدّى لوحده.
- [[version("Requests")]] و [[version("charset_normalizer")]] لاقوا المكتبتين رغم الحرف الكبير والـ underscore: [[importlib.metadata]] بيوحّد الأسامي زي pip.
- [[bad += state != "ok"]]: المقارنة بتطلّع [[True]] أو [[False]]، و Python بيجمعهم ١ و ٠.
- [[utf-8-sig]] عشان ملف اتعمل بـ [[>]] في Windows PowerShell القديم ممكن يبدأ بـ BOM.
- «مفيش ولا سطر» كودها ٢ مش ٠: ملف فاضي بالغلط لو طلع «سليم» هو أسوأ نتيجة ممكنة لفاحص.

في CI: [[python check_reqs.py]] سطر لوحده بعد التسطيب، والـ exit code بيعمل الباقي.

**غلطات بتحصل هنا:** تعمل [[line.split("==")]] على سطر فيه [[; python_version == "3.9"]]، فيطلع تلات حتت وتقارن النسخة بكلام غلط. وحاجة تانية الأداة دي **مبتعملهاش**: مبتفتحش الملفات اللي ورا [[-r]]. شغّلها على كل ملف لوحده.` },
        { lvl: 'متوسط', t: R`تقرير التحديثات`, what: R`[[outdated.py]] بيشغّل [[pip list --outdated --format=json]] بـ [[subprocess.run]] ويطلّع جدول Markdown: الاسم والنسخة الحالية والجديدة، والتحديثات الكبيرة (الرقم الأول اتغيّر) فوق.`, done: R`الجدول بيتطبع متترتب، والتحديث من [[1.x]] لـ [[2.x]] مكتوب جنبه «كبير»، ولو مفيش نت بيطبع رسالة واضحة ويخرج بـ ١ بدل traceback.`, sol: R`**هتشوف إيه:** جدول Markdown بالمكتبات اللي ليها نسخ أحدث، والتحديثات الكبيرة فوق ومعلّمة.

~~~python outdated.py
"""outdated.py: تقرير التحديثات كجدول Markdown"""
import json
import subprocess
import sys

def major(version):
    return version.split(".")[0]

def to_markdown(rows):
    big = [r for r in rows if major(r["version"]) != major(r["latest_version"])]
    small = [r for r in rows if r not in big]
    lines = ["| المكتبة | الحالية | الجديدة | |", "|---|---|---|---|"]
    for group, label in ((big, "كبير"), (small, "")):
        for r in sorted(group, key=lambda r: r["name"].lower()):
            lines.append(f"| {r['name']} | {r['version']} | {r['latest_version']} | {label} |")
    return "\n".join(lines)

def main() -> int:
    r = subprocess.run(
        [sys.executable, "-m", "pip", "list", "--outdated", "--format=json",
         "--retries", "1", "--timeout", "60", "--disable-pip-version-check"],
        capture_output=True, text=True, encoding="utf-8",
    )
    if r.returncode != 0 or "connection" in r.stderr.lower():
        print("مقدرتش أوصل لـ PyPI. اتأكد من النت (أو الـ proxy) وجرّب تاني", file=sys.stderr)
        print(r.stderr.strip()[:300], file=sys.stderr)
        return 1
    rows = json.loads(r.stdout)
    print(to_markdown(rows) if rows else "كل المكتبات على آخر نسخة")
    return 0

if __name__ == "__main__":
    sys.exit(main())
~~~

~~~text الناتج على أوبونتو 24.04
$ .venv/bin/pip freeze
idna==3.6
urllib3==1.26.20
$ .venv/bin/python outdated.py; echo "exit: $?"
| المكتبة | الحالية | الجديدة | |
|---|---|---|---|
| pip | 24.0 | 26.3.1 | كبير |
| urllib3 | 1.26.20 | 2.8.1 | كبير |
| idna | 3.6 | 3.22 |  |
exit: 0
~~~

ومن غير نت (قلّدته بـ proxy مش موجود):

~~~text الناتج
$ HTTPS_PROXY=http://127.0.0.1:9 .venv/bin/python outdated.py 2>&1 | head -1
مقدرتش أوصل لـ PyPI. اتأكد من النت (أو الـ proxy) وجرّب تاني
$ HTTPS_PROXY=http://127.0.0.1:9 .venv/bin/python outdated.py 2>/dev/null; echo "exit: $?"
exit: 1
$ HTTPS_PROXY=http://127.0.0.1:9 .venv/bin/pip list --outdated --format=json --retries 1 2>/dev/null; echo "exit: $?"
[]
exit: 0
~~~

**الشرح حتة حتة:**

- [[--format=json]] هو السبب إن الموضوع سهل: بنقرا [[name]] و [[version]] و [[latest_version]] بدل ما نقطّع جدول مكتوب للعين. أي أداة فيها خيار JSON استخدمه.
- [[sys.executable, "-m", "pip"]]: نفس الـ Python اللي بيشغّل السكربت. لو كتبت [["pip"]] بس ممكن تسأل عن بيئة تانية.
- [[major]] الرقم الأول. في الترقيم المتفق عليه (SemVer) تغييره معناه إن فيه حاجة اتكسرت، فده اللي محتاج تقرا ملاحظاته قبل ما ترقّي.
- **فخ عدم وجود نت** في آخر أمر فوق: pip نفسه رجّع لستة فاضية [[[]]] وكود **٠**، والتحذيرات راحت stderr. سكربت بيبص على الكود بس كان هيقول «كله على آخر نسخة» وهو أصلًا مسألش. عشان كده بنبص على stderr كمان.

**غلطات بتحصل هنا:** تنسى [[text=True]] فيجيلك bytes. وتقارن النسخ كنصوص عشان تعرف «الأكبر»: [["2.10" < "2.9"]] كنص. إحنا مش محتاجين مقارنة، pip قال الأحدث، بنسأل بس هل الرقم الأول هو هو.` },
        { lvl: 'كبير', t: R`env-doctor: طبيب البيئة`, what: R`أداة سطر أوامر بـ [[argparse]] وأوامر فرعية: [[check]] (venv متفعّل، ونسخة Python مش أقدم من اللي في [[.python-version]]، وكل requirements متسطّبة بنسختها)، و [[report --json]]، و [[fix]] بيعمل الـ venv لو مش موجود ويسطّب الناقص. فيها [[logging]] لملف، و exit code لكل نوع مشكلة، واختبارات pytest بـ [[tmp_path]] لملفات requirements غريبة (سطر فاضي، تعليق، [[-r]]، اسم بحروف كبيرة).`, done: R`[[env-doctor check]] على مشروع سليم بيخرج بـ ٠، وعلى مشروع ناقصه مكتبة بيخرج بـ ٢ ويقول اسمها، و [[fix]] بيصلّحها ولو اتشغّل تاني مبيعملش حاجة، و [[pytest]] أخضر، و [[--json]] بيتقري بـ [[json.loads]].`, ext: R`زوّد فحص إن مفيش مكتبات متسطّبة بره venv في Python بتاع الجهاز، واعمله GitHub Action بيشغّل [[check]] على كل PR.`, sol: R`**هتشوف إيه:** أمر يفحص بيئة المشروع كلها ويقولك اللي ناقص بالاسم، وأمر تاني يصلّحه، وكل نوع مشكلة ليه exit code.

~~~text الملفات
env-doctor/
├── env_doctor.py         الأداة
└── test_env_doctor.py    الاختبارات
المشروع اللي بيتفحص:
├── .python-version       أقدم نسخة مقبولة، مثلًا 3.12
├── requirements.txt
└── .venv/
~~~

**ترتيب البناء:** (١) قراية requirements الغريبة باختباراتها، لأنها أكتر حتة بتغلط. (٢) [[probe]]: سؤال الـ venv عن نسخته ومكتباته. (٣) [[diagnose]]: مقارنة بيانات ببيانات. (٤) الأوامر الفرعية والـ exit codes. (٥) [[fix]] واللوج.

~~~python env_doctor.py
"""طبيب البيئة: check و report و fix لبيئة مشروع Python"""
import argparse
import json
import logging
import os
import re
import subprocess
import sys
from pathlib import Path

OK, USAGE, PACKAGES, PYTHON, VENV, FAILED = 0, 1, 2, 3, 4, 5
PIN = re.compile(r"^([A-Za-z0-9][A-Za-z0-9._-]*)(?:\[[^\]]*\])?\s*==\s*([^\s;#]+)")
PROBE = """
import json, sys
from importlib.metadata import distributions
print(json.dumps({"version": list(sys.version_info[:3]),
                  "packages": {d.metadata["Name"]: d.version for d in distributions()}}))
"""
log = logging.getLogger("env-doctor")

def normalize(name):
    return re.sub(r"[-_.]+", "-", name).lower()

def read_requirements(path, seen=None):
    """{اسم: نسخة} من الملف وكل اللي بيشاور عليه بـ -r"""
    seen = seen if seen is not None else set()
    path = path.resolve()
    if path in seen:
        return {}
    seen.add(path)
    pins = {}
    for raw in path.read_text(encoding="utf-8-sig").splitlines():
        line = raw.strip()
        include = re.match(r"^(?:-r|--requirement)[ =]\s*(\S+)", line)
        if include:
            pins.update(read_requirements(path.parent / include.group(1), seen))
        elif match := PIN.match(line):
            pins[normalize(match.group(1))] = match.group(2)
    return pins

def venv_python(project):
    return project / ".venv" / ("Scripts/python.exe" if os.name == "nt" else "bin/python")

def probe(project):
    """نسخة الـ venv ومكتباته، أو None لو مش موجود أو بايظ"""
    python = venv_python(project)
    if not python.exists():
        return None
    r = subprocess.run([python, "-c", PROBE], capture_output=True, text=True, encoding="utf-8")
    return json.loads(r.stdout) if r.returncode == 0 else None

def diagnose(project, facts):
    """لستة مشاكل: كل واحدة {code, what, detail}"""
    if facts is None:
        return [{"code": VENV, "what": ".venv", "detail": "مش موجود أو بايظ"}]
    problems = []
    wanted_file = project / ".python-version"
    if wanted_file.exists():
        wanted = wanted_file.read_text(encoding="utf-8").strip()
        if facts["version"] < [int(n) for n in re.findall(r"\d+", wanted)]:
            found = ".".join(map(str, facts["version"]))
            problems.append({"code": PYTHON, "what": "python", "detail": f"{found} أقدم من {wanted}"})
    installed = {normalize(n): v for n, v in facts["packages"].items()}
    req = project / "requirements.txt"
    for name, version in (read_requirements(req) if req.exists() else {}).items():
        found = installed.get(name)
        if found != version:
            detail = f"متسطّب {found} والمطلوب {version}" if found else f"ناقصة ({version})"
            problems.append({"code": PACKAGES, "what": name, "detail": detail})
    return problems

def cmd_check(project):
    problems = diagnose(project, probe(project))
    for p in problems:
        print(f"FAIL  {p['what']}: {p['detail']}")
        log.warning("%s: %s", p["what"], p["detail"])
    if not problems:
        print("OK    البيئة سليمة")
    if Path(os.environ.get("VIRTUAL_ENV", "-")).resolve() != (project / ".venv").resolve():
        print("ملاحظة: الـ venv مش متفعّل في الترمنال ده", file=sys.stderr)
    return max((p["code"] for p in problems), default=OK)

def cmd_report(project):
    facts = probe(project)
    problems = diagnose(project, facts)
    print(json.dumps({"ok": not problems, "facts": facts, "problems": problems},
                     ensure_ascii=False, indent=2))
    return max((p["code"] for p in problems), default=OK)

def cmd_fix(project):
    problems = diagnose(project, probe(project))
    if not problems:
        print("مفيش حاجة تتصلّح")
        return OK
    codes = {p["code"] for p in problems}
    steps = []
    if VENV in codes:
        steps.append([sys.executable, "-m", "venv", str(project / ".venv")])
    if codes & {VENV, PACKAGES} and (project / "requirements.txt").exists():
        steps.append([str(venv_python(project)), "-m", "pip", "install", "--quiet",
                      "-r", str(project / "requirements.txt")])
    for step in steps:
        log.info("run: %s", " ".join(step))
        if subprocess.run(step).returncode != 0:
            log.error("failed: %s", " ".join(step))
            print("خطوة فشلت، شوف الكلام اللي فوق", file=sys.stderr)
            return FAILED
    return cmd_check(project)

class Parser(argparse.ArgumentParser):
    def error(self, message):
        self.print_usage(sys.stderr)
        self.exit(USAGE, f"{message}\n")

def main(argv=None) -> int:
    parser = Parser(prog="env-doctor", description="فحص بيئة مشروع Python")
    parser.add_argument("--project", type=Path, default=Path("."))
    parser.add_argument("--log", type=Path, default=Path("env-doctor.log"))
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("check", help="افحص واطبع المشاكل")
    report = sub.add_parser("report", help="كل البيانات")
    report.add_argument("--json", action="store_true", required=True)
    sub.add_parser("fix", help="اعمل الـ venv وسطّب الناقص")
    args = parser.parse_args(argv)
    if not args.project.is_dir():
        parser.error(f"مش فولدر: {args.project}")

    handler = logging.FileHandler(args.log, encoding="utf-8")
    handler.setFormatter(logging.Formatter("%(asctime)s %(levelname)s %(message)s"))
    log.handlers = [handler]
    log.setLevel(logging.INFO)
    try:
        return {"check": cmd_check, "report": cmd_report, "fix": cmd_fix}[args.command](args.project)
    except OSError as e:
        log.error("%s", e)
        print(e, file=sys.stderr)
        return FAILED
    finally:
        handler.close()

if __name__ == "__main__":
    sys.exit(main())
~~~

~~~python test_env_doctor.py
import json

import pytest

import env_doctor as doc

@pytest.fixture
def project(tmp_path):
    (tmp_path / "requirements.txt").write_text(
        "# تعليق\n\n-r base.txt\nRequests[socks]==2.32.3  # آخر سطر\n", encoding="utf-8")
    (tmp_path / "base.txt").write_text(
        "-r requirements.txt\ncharset_normalizer==3.4.4; python_version > '3'\nrich>=13\n", encoding="utf-8")
    (tmp_path / ".python-version").write_text("3.12\n", encoding="utf-8")
    return tmp_path

GOOD = {"version": [3, 12, 3], "packages": {"requests": "2.32.3", "charset-normalizer": "3.4.4"}}

def run(project, *args):
    return doc.main(["--project", str(project), "--log", str(project / "d.log"), *args])

def test_reads_strange_files_and_circular_includes(project):
    assert doc.read_requirements(project / "requirements.txt") == {
        "requests": "2.32.3", "charset-normalizer": "3.4.4"}

def test_healthy(project):
    assert doc.diagnose(project, GOOD) == []

@pytest.mark.parametrize("facts, code", [
    (None, doc.VENV),
    ({**GOOD, "version": [3, 9, 18]}, doc.PYTHON),
    ({**GOOD, "packages": {"requests": "2.32.3"}}, doc.PACKAGES),
])
def test_each_problem_has_its_code(project, monkeypatch, facts, code):
    monkeypatch.setattr(doc, "probe", lambda _: facts)
    assert run(project, "check") == code

def test_report_is_json(project, monkeypatch, capsys):
    monkeypatch.setattr(doc, "probe", lambda _: GOOD)
    assert run(project, "report", "--json") == 0
    assert json.loads(capsys.readouterr().out)["ok"] is True

def test_fix_makes_a_real_venv_once(project, capsys):
    (project / "requirements.txt").write_text("", encoding="utf-8")
    assert run(project, "fix") == 0
    capsys.readouterr()
    assert run(project, "fix") == 0
    assert "مفيش حاجة" in capsys.readouterr().out

def test_wrong_command_is_usage(project):
    with pytest.raises(SystemExit) as e:
        run(project, "nope")
    assert e.value.code == doc.USAGE
~~~

~~~text الناتج على أوبونتو 24.04
$ cat shop/requirements.txt
idna==3.10
six==1.16.0
$ python3 env_doctor.py --project shop check; echo "exit: $?"
FAIL  .venv: مش موجود أو بايظ
ملاحظة: الـ venv مش متفعّل في الترمنال ده
exit: 4
$ python3 env_doctor.py --project shop fix; echo "exit: $?"
OK    البيئة سليمة
ملاحظة: الـ venv مش متفعّل في الترمنال ده
exit: 0
$ python3 env_doctor.py --project shop fix; echo "exit: $?"
مفيش حاجة تتصلّح
exit: 0
$ shop/.venv/bin/pip uninstall -y -q six
$ python3 env_doctor.py --project shop check; echo "exit: $?"
FAIL  six: ناقصة (1.16.0)
ملاحظة: الـ venv مش متفعّل في الترمنال ده
exit: 2
$ python3 env_doctor.py --project shop report --json | python3 -c 'import json, sys; print(json.loads(sys.stdin.read())["problems"])'
[{'code': 2, 'what': 'six', 'detail': 'ناقصة (1.16.0)'}]
$ echo 3.13 > shop/.python-version
$ python3 env_doctor.py --project shop check 2>/dev/null; echo "exit: $?"
FAIL  python: 3.12.3 أقدم من 3.13
FAIL  six: ناقصة (1.16.0)
exit: 3
$ python3 env_doctor.py --project shop chek; echo "exit: $?"
usage: env-doctor [-h] [--project PROJECT] [--log LOG] {check,report,fix} ...
argument command: invalid choice: 'chek' (choose from 'check', 'report', 'fix')
exit: 1
$ cut -d' ' -f3- env-doctor.log
WARNING .venv: مش موجود أو بايظ
INFO run: /usr/bin/python3 -m venv shop/.venv
INFO run: shop/.venv/bin/python -m pip install --quiet -r shop/requirements.txt
WARNING six: ناقصة (1.16.0)
WARNING python: 3.12.3 أقدم من 3.13
WARNING six: ناقصة (1.16.0)
$ pytest -q
........                                                                 [100%]
8 passed in 3.05s
~~~

| exit code | معناه |
|---|---|
| 0 | سليم |
| 1 | استخدام غلط |
| 2 | مكتبة ناقصة أو نسختها غلط |
| 3 | Python أقدم من المطلوب |
| 4 | الـ venv مش موجود أو بايظ |
| 5 | خطوة تصليح فشلت |

لو فيه كذا نوع، بيخرج بأكبر رقم، لأنه الأقرب للأساس: من غير venv مالوش معنى تتكلم عن المكتبات.

**الشرح حتة حتة:**

- **بتفحص [[.venv]] بتاع المشروع مش الـ Python اللي بيشغّلها.** [[probe]] بتشغّل سطرين جوه الـ Python بتاع الـ venv وتاخد الرد JSON. كده الأداة شغالة من بره، ومن cron، ومن مشروع لمشروع.
- عشان كده «مش متفعّل» **ملاحظة** مش فشل: CI و cron عمرهم ما بيفعّلوا، والبيئة سليمة.
- [[diagnose]] بتاخد بيانات وترجّع بيانات: مفيهاش تشغيل برامج ولا طباعة. فالاختبارات بتديها حقايق مزوّرة وتجرّب Python 3.9 من غير ما يكون عندك.
- [[seen]] في [[read_requirements]]: ملفين كل واحد فيه [[-r]] للتاني كانوا هيلفوا للأبد.
- مقارنة النسخ كلستة أرقام: [[[3, 9, 18] < [3, 12]]] صح، وكنصوص [["3.9" < "3.12"]] غلط.
- [[fix]] في الآخر بترجع تنادي [[check]]: مبتقولش «صلّحت» إلا لو الفحص نجح فعلًا. وهي عمرها ما بتغيّر نسخة Python، فلو المشكلة ٣ بتقولها وتقف.
- [[Parser.error]] متغيّرة لأن argparse بيخرج بـ ٢ للاستخدام الغلط، و ٢ عندنا محجوزة.

عشان تكتب [[env-doctor check]] من غير [[python3]] قدامها: درس «[project.scripts] و pipx».

**غلطات بتحصل هنا:** تعمل [[import]] للمكتبة عشان تعرف متسطّبة ولا لأ. اسم الـ import مش دايمًا اسم الباكدج ([[Pillow]] بتتكتب [[import PIL]])، والـ import نفسه بيشغّل كود. و [[importlib.metadata]] بيقرا البيانات بس.` },
        { lvl: 'فكرة', t: R`قفل البيئة بالـ hash`, what: R`ابني أداة بتطلّع ملف قفل فيه كل مكتبة بنسختها والـ hash بتاعها (بـ [[pip download]] و [[pip hash]])، وبتسطّب منه بـ [[pip install --require-hashes]]، عشان ملف متلعب فيه ميتسطّبش حتى لو اسمه ونسخته صح.`, done: R`التسطيب من الملف بيعدّي، ولو غيّرت حرف في hash بيقع pip ويرفض التسطيب، وفيه README بيشرح ليه.`, ext: R`قارن أداتك بـ [[pip-compile --generate-hashes]] و [[uv lock]] واكتب الفرق في جدول.`, sol: R`**النسخة اللي اخترتها:** أداة صغيرة [[lock.py]] بأمرين: [[make]] بيعمل ملف القفل، و [[install]] بيسطّب منه بس لو كل ملف مطابق للـ hash. اخترت الاعتماد على [[pip download]] عشان pip هو اللي يحسب المكتبات الناقصة، وأنا أحسب البصمة بس.

**هتشوف إيه:** ملف [[requirements.lock]] فيه كل مكتبة بنسختها وبصمة sha256، ولو غيّرت حرف واحد في بصمة، التسطيب يترفض.

~~~python lock.py
"""lock.py make [IN] [OUT] | install [LOCK]"""
import hashlib
import subprocess
import sys
import tempfile
from pathlib import Path

def pip(*args):
    return subprocess.run([sys.executable, "-m", "pip", *args, "--quiet"]).returncode

def lock_line(wheel):
    """idna-3.10-py3-none-any.whl -> idna==3.10 --hash=sha256:..."""
    name, version = wheel.name.split("-")[:2]
    digest = hashlib.sha256(wheel.read_bytes()).hexdigest()
    return f"{name.replace('_', '-').lower()}=={version} \\\n    --hash=sha256:{digest}"

def make(source, out):
    with tempfile.TemporaryDirectory() as tmp:
        code = pip("download", "--only-binary", ":all:", "-d", tmp, "-r", str(source))
        if code:
            return code
        wheels = sorted(Path(tmp).glob("*.whl"))
        lines = [f"# معمول بـ lock.py من {source.name} على {sys.platform}، Python {sys.version_info[0]}.{sys.version_info[1]}"]
        lines += [lock_line(w) for w in wheels]
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{out}: {len(wheels)} مكتبة")
    return 0

def main(argv: list[str]) -> int:
    if argv[:1] == ["make"] and len(argv) <= 3:
        source, out = (argv[1:] + ["requirements.txt", "requirements.lock"][len(argv) - 1:])[:2]
        return make(Path(source), Path(out))
    if argv[:1] == ["install"] and len(argv) <= 2:
        return pip("install", "--require-hashes", "-r", argv[1] if len(argv) == 2 else "requirements.lock")
    print(f"usage: {__doc__}", file=sys.stderr)
    return 2

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
~~~

~~~text requirements.txt
requests==2.32.3
~~~

~~~text README.md
# القفل بالـ hash

$__btrequirements.txt$__bt بيقول عايز إيه، و $__btrequirements.lock$__bt بيقول **الملفات دي بالظبط**.

- تعمله: $__bt.venv/bin/python lock.py make$__bt
- تسطّب منه: $__bt.venv/bin/python lock.py install$__bt

ليه: الاسم والنسخة بيقولوا الملف اسمه إيه، مش جواه إيه. لو حد بدّل الملف على
السيرفر أو في الطريق، الاسم والنسخة هيفضلوا صح والـ hash هيختلف، و pip هيرفض.
~~~

~~~text الناتج على أوبونتو 24.04
$ .venv/bin/python lock.py make
requirements.lock: 5 مكتبة
$ head -5 requirements.lock
# معمول بـ lock.py من requirements.txt على linux، Python 3.12
certifi==2026.11.20 \
    --hash=sha256:7422df25243767b9877031a2248cb14d09ddac9beee846f4cef3d5c9191d488f
charset-normalizer==3.5.3 \
    --hash=sha256:e5e4785d8a0adeadfbdf75f4efc357911842674651cbafd7e97f69b11ec3cbc6
$ .venv/bin/python lock.py install; echo "exit: $?"
exit: 0
$ .venv/bin/pip freeze
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
requests==2.32.3
urllib3==2.8.1
~~~

الهجوم: غيّرت أول حرفين في بصمة واحدة، في venv جديد:

~~~text الناتج
$ python3 -m venv fresh
$ sed '0,/sha256:../s//sha256:00/' requirements.lock > tampered.lock
$ fresh/bin/python lock.py install tampered.lock; echo "exit: $?"
ERROR: THESE PACKAGES DO NOT MATCH THE HASHES FROM THE REQUIREMENTS FILE. If you have updated the package versions, please update the hashes. Otherwise, examine the package contents carefully; someone may have tampered with them.
    certifi==2026.11.20 from https://files.pythonhosted.org/packages/6d/39/5eec3296860b94ac20bb8ed807725b88f6adfab3f343df592afd975f5f86/certifi-2026.11.20-py3-none-any.whl (from -r tampered.lock (line 2)):
        Expected sha256 0022df25243767b9877031a2248cb14d09ddac9beee846f4cef3d5c9191d488f
             Got        7422df25243767b9877031a2248cb14d09ddac9beee846f4cef3d5c9191d488f

exit: 1
$ fresh/bin/pip freeze | wc -l
0
~~~

ولا مكتبة اتسطّبت، حتى السليمين.

والبصمة اللي حسبناها بـ [[hashlib]] هي نفس بتاعة [[pip hash]]:

~~~text الناتج
$ .venv/bin/pip download -q --no-deps -d wheels certifi
$ .venv/bin/pip hash wheels/*.whl
wheels/certifi-2026.11.20-py3-none-any.whl:
--hash=sha256:7422df25243767b9877031a2248cb14d09ddac9beee846f4cef3d5c9191d488f
$ grep -A 1 certifi requirements.lock
certifi==2026.11.20 \
    --hash=sha256:7422df25243767b9877031a2248cb14d09ddac9beee846f4cef3d5c9191d488f
~~~

**ليه التصميم ده:**

- **الـ hash** بصمة لمحتوى الملف: بايت واحد يتغيّر والبصمة كلها تتغيّر. PyPI عمره ما بيقبل ملف جديد بنفس الاسم والنسخة، والحماية هنا من مرآة تانية، أو proxy، أو حساب اتسرق وغيّر حاجة في الطريق.
- [[--require-hashes]] بيخلي pip يرفض أي حاجة من غير بصمة، **حتى المكتبات اللي جاية ورا مكتبة**. فلو الملف ناقص واحدة، التسطيب يقف بدل ما يجيبها من غير فحص.
- [[--only-binary :all:]]: ملفات wheel بس. الـ sdist بيشغّل كود وقت البناء، واسمه مش دايمًا بيتقسم بنفس السهولة.
- كتبت النظام ونسخة Python في أول سطر، لأن ده أهم حد للأداة: [[charset-normalizer]] ليها ملف مختلف لكل نظام، فالقفل المعمول على لينكس **مش هيشتغل** على ويندوز.

| | [[lock.py]] | [[pip-compile --generate-hashes]] | [[uv lock]] |
|---|---|---|---|
| البصمات | واحدة، للملف بتاع جهازك | كذا بصمة لكل نسخة | في [[uv.lock]] نفسه |
| أكتر من نظام | لأ | بيتعمل على كل بيئة لوحدها | آه، ملف واحد لكل الأنظمة |

العمودين الأخيرين من وثائق pip-tools و uv، مش من تشغيل هنا. في شغل حقيقي استخدم واحد منهم، ودي عشان تفهم هما بيعملوا إيه.

**غلطات بتحصل هنا:**

- تعمل ملف القفل من نفس المكان اللي ممكن يكون متلعب فيه، وبعدين تطمن. البصمة بتثبت إن الملف **متغيّرش من ساعتها**، مش إنه كان سليم.
- تعدّل [[requirements.txt]] وتنسى تعيد [[make]]. خلّي CI يعيده ويقارن بـ [[git diff --exit-code]].` },
      ],
      items: [
        {
          cmd: "python3 -m venv .venv",
          title: "بيئة معزولة لكل مشروع",
          desc: R`الـ venv فولدر جوه المشروع فيه Python ومكتبات خاصة بالمشروع ده بس. فمشروع محتاج FastAPI نسخة قديمة ومشروع تاني محتاج الجديدة، كل واحد في حاله.

[[activate]] بيخلي [[python]] و [[pip]] في الترمنال ده يشاوروا على الـ venv، وبيظهر [[(.venv)]] في أول السطر. و [[deactivate]] يرجّعك.`,
          example: R`# Linux و Mac:
python3 -m venv .venv
source .venv/bin/activate
which python
deactivate
# Windows (PowerShell):
py -m venv .venv
.venv\Scripts\Activate.ps1
(Get-Command python).Source
deactivate
# Windows (CMD):
py -m venv .venv
.venv\Scripts\activate.bat
where python
deactivate`,
          try: "اعمل venv في فولدر تجربة، وفعّله، وشوف [[which python]] بيشاور على جوه .venv. على ويندوز: [[(Get-Command python).Source]] في PowerShell، أو [[where python]] في CMD.",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** شغّل [[python -c "import sys; print(sys.prefix == sys.base_prefix)"]] مرة والـ venv متفعّل ومرة بعد [[deactivate]]. توقّع الناتجين قبل ما تشغّل.`, done: R`جوه الـ venv طبع [[False]] وبره طبع [[True]]، وتقدر تقول ليه: [[sys.prefix]] بيشاور على [[.venv]] و [[sys.base_prefix]] على Python الأصلي. السطر ده هو الطريقة اللي سكربت بيعرف بيها هو جوه venv ولا لأ.`, sol: R`**التوقّع:** جوه الـ venv [[False]]، وبعد [[deactivate]] [[True]].

~~~text الناتج على أوبونتو 24.04 (Python 3.12)
$ python3 -m venv .venv
$ source .venv/bin/activate
$ python3 -c "import sys; print(sys.prefix == sys.base_prefix)"
False
$ python3 -c "import sys; print(sys.prefix); print(sys.base_prefix)"
/home/sara/lab/.venv
/usr
$ deactivate
$ python3 -c "import sys; print(sys.prefix == sys.base_prefix)"
True
~~~

**ليه:**

- [[sys.prefix]] هو الفولدر اللي Python شغال منه دلوقتي، وبيدوّر فيه على المكتبات. جوه الـ venv بيشاور على [[.venv]].
- [[sys.base_prefix]] هو Python الأصلي اللي الـ venv اتعمل منه، ومبيتغيرش بالتفعيل ([[/usr]] هنا).
- فالسؤال [[==]] معناه «هل أنا شغال من المكان الأصلي؟»: جوه الـ venv لأ ([[False]])، وبره آه ([[True]]).

كتبت [[python3]] في الحالتين لأن على أوبونتو مفيش [[python]] بعد الـ [[deactivate]]. على ويندوز بعد [[deactivate]] اكتب [[py]].

**الغلطة الشائعة:** تعكس المعنى وتفتكر [[True]] يعني «أنا جوه venv». لو محتاج السؤال ده في سكربت، اكتبه بالشكل اللي بيتقرا صح: [[in_venv = sys.prefix != sys.base_prefix]]. وغلطة تانية إنك تعتمد على متغير البيئة [[VIRTUAL_ENV]]: ده بيتحط بالتفعيل بس، فلو شغّلت [[.venv/bin/python]] من غير تفعيل مش هتلاقيه رغم إنك جوه الـ venv فعلًا.` },
            { lvl: 'سريع', t: R`**اقرا:** افتح [[.venv/pyvenv.cfg]] بأي محرر. فيه كام سطر، وكل سطر معناه إيه؟`, done: R`لقيت [[home]] (فولدر Python الأصلي) و [[include-system-site-packages = false]] و [[version = 3.14.3]] (أو نسختك) و [[executable]] و [[command]] (الأمر اللي عمل الـ venv بالظبط). وفهمت إن الـ venv مربوط بالـ Python اللي في [[home]]، فلو مسحته الـ venv يبوظ.`, sol: R`~~~text الناتج على أوبونتو 24.04
$ python3 -m venv .venv
$ cat .venv/pyvenv.cfg
home = /usr/bin
include-system-site-packages = false
version = 3.12.3
executable = /usr/bin/python3.12
command = /usr/bin/python3 -m venv /home/sara/lab/.venv
~~~

~~~text نفس الملف على ويندوز (Python 3.14)
PS> py -m venv .venv
PS> Get-Content .venv\pyvenv.cfg
home = C:\Users\ali\AppData\Local\Python\pythoncore-3.14-64
include-system-site-packages = false
version = 3.14.3
executable = C:\Users\ali\AppData\Local\Python\pythoncore-3.14-64\python.exe
command = C:\Users\ali\AppData\Local\Python\pythoncore-3.14-64\python.exe -m venv C:\Users\ali\lab\.venv
~~~

خمس سطور، كل سطر [[اسم = قيمة]]:

| السطر | معناه |
|---|---|
| [[home]] | الفولدر اللي فيه Python الأصلي. الـ venv مش نسخة كاملة، ده بيستلف المكتبة القياسية من هنا |
| [[include-system-site-packages]] | [[false]] يعني الـ venv مش شايف المكتبات المتسطّبة بره. بتبقى [[true]] لو عملته بـ [[--system-site-packages]] |
| [[version]] | نسخة Python وقت ما الـ venv اتعمل |
| [[executable]] | ملف Python الأصلي نفسه بمساره |
| [[command]] | الأمر اللي عمل الـ venv بالظبط، فتعرف اتعمل إزاي بعد سنة |

**الفايدة العملية:** لو شلت النسخة اللي في [[home]] أو رقّيتها لمكان تاني، الـ venv مش هيلاقي المكتبة القياسية ويقع. الحل مش إصلاح الملف بإيدك: امسح [[.venv]] واعمله تاني من [[requirements.txt]].

**الغلطة الشائعة:** تنقل المشروع لفولدر تاني وتفتكر إن الـ venv هيكمّل. [[command]] والسكربتات اللي في [[bin]] جواها المسار القديم كامل، فالتفعيل و [[pip]] هيشاوروا على مكان مبقاش موجود.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** زميلك كتب [[pip install requests]] وبعدها [[.venv\Scripts\Activate.ps1]] وبعدها [[python -c "import requests"]]، وطلعله [[ModuleNotFoundError: No module named 'requests']]. اشرح حصل إيه وصلّحه من غير ما تمسح الـ venv.`, done: R`عرفت إن [[pip]] اشتغل قبل التفعيل فسطّب في Python بتاع الجهاز، وصلّحتها بـ [[python -m pip install requests]] بعد التفعيل، و [[python -m pip show requests]] بقى بيقول [[Location:]] جوه [[.venv]].`, sol: R`أعدت المشكلة بنفس الترتيب على لينكس (التفعيل بـ [[source]] بدل [[Activate.ps1]]، وباقي الكلام واحد):

~~~text المشكلة
$ python3 -m venv .venv
$ python3 -m pip install -q --break-system-packages requests && echo "pip: installed"
pip: installed
$ source .venv/bin/activate
$ python -c "import requests"
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ModuleNotFoundError: No module named 'requests'
~~~

**حصل إيه:** سطر [[pip install]] اتنفّذ **قبل** التفعيل، فـ pip سطّب في Python بتاع الجهاز. بعد التفعيل [[python]] بقى بتاع الـ venv، والـ venv مش شايف مكتبات الجهاز ([[include-system-site-packages = false]]). يعني المكتبة متسطّبة فعلًا، بس في بيت تاني.

أوبونتو كان هيرفض السطر ده من الأول (درس «externally-managed-environment»)، فاحتجت [[--break-system-packages]] في الـ container عشان أعيد اللي حصل عند زميلك. على ويندوز مفيش الحماية دي، فبيعدّي ساكت.

الحل من غير ما تمسح حاجة:

~~~text الحل (والـ venv متفعّل)
$ source .venv/bin/activate
$ python -m pip install -q requests
$ python -m pip show requests | grep -E "Name|Location"
Name: requests
Location: /home/sara/lab/.venv/lib/python3.12/site-packages
$ python -c "import requests; print(requests.__file__)"
/home/sara/lab/.venv/lib/python3.12/site-packages/requests/__init__.py
~~~

- [[python -m pip]] معناها «pip بتاع الـ python ده بالظبط». لو [[python]] بتاع الـ venv، التسطيب في الـ venv، ومفيش مجال للخطأ.
- [[Location:]] هو الدليل: لازم المسار يبقى جوه [[.venv]].

**الغلطة الشائعة:** تشوف [[ModuleNotFoundError]] فتعيد [[pip install]] وتلاقيه بيقول [[Requirement already satisfied]] فتتلخبط. الرسالتين مع بعض معناهم حاجة واحدة: [[pip]] و [[python]] من بيتين مختلفين. اتأكد بـ [[python -m pip --version]]، بيطبع مساره.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[python -m venv --help]] بس، اعمل venv اسمه [[v2]] من غير pip وبـ prompt اسمه [[lab]]. وبعدين جرّب [[v2\Scripts\python -m pip --version]] (أو [[v2/bin/python]]).`, done: R`استخدمت [[--without-pip]] و [[--prompt lab]]، والتفعيل بيطلّع [[(lab)]] في أول السطر، و [[pip]] رد بـ [[No module named pip]]، و [[pyvenv.cfg]] فيه سطر [[prompt = 'lab']].`, sol: R`الـ help بيقول الخيارين:

~~~text الجزء المهم من الـ help
$ python3 -m venv --help | grep -A 3 -E "^  --without-pip|^  --prompt"
  --without-pip         Skips installing or upgrading pip in the virtual
                        environment (pip is bootstrapped by default)
  --prompt PROMPT       Provides an alternative prompt prefix for this
                        environment.
  --upgrade-deps        Upgrade core dependencies (pip) to the latest version
                        in PyPI
~~~

~~~text الناتج على أوبونتو 24.04
$ python3 -m venv --without-pip --prompt lab v2
$ v2/bin/python -m pip --version
/home/sara/lab/v2/bin/python: No module named pip
$ cat v2/pyvenv.cfg
home = /usr/bin
include-system-site-packages = false
version = 3.12.3
prompt = 'lab'
executable = /usr/bin/python3.12
command = /usr/bin/python3 -m venv --without-pip --prompt="lab" /home/sara/lab/v2
$ source v2/bin/activate
$ echo "$PS1"
(lab)
~~~

- [[--without-pip]]: متسطّبش pip جوه الـ venv. بيخلي إنشاء الـ venv أسرع بكتير، ومفيد لو أداة تانية (زي [[uv]]) هي اللي هتسطّب.
- [[--prompt lab]]: الاسم اللي بيظهر بين الأقواس بعد التفعيل بدل اسم الفولدر. بيتحفظ في [[pyvenv.cfg]] كسطر [[prompt = 'lab']]، و [[$PS1]] (المتغير اللي bash بيرسم منه أول السطر) بقى أوله [[(lab)]].
- [[v2]] في الآخر اسم الفولدر، زي [[.venv]] بالظبط.

مفيد لو كل مشاريعك فيها فولدر اسمه [[.venv]]: من غير [[--prompt]] كل الترمنالات مكتوب فيها [[(.venv)]] ومتعرفش انت في أنهي مشروع. و [[--prompt .]] بتاخد اسم فولدر المشروع لوحدها.

**الغلطة الشائعة:** تشوف [[No module named pip]] فتفتكر الـ venv بايظ. لو احتجت pip بعدين: [[v2/bin/python -m ensurepip]] بيحطه من النسخة اللي جاية مع Python.` },
            { lvl: 'تطبيق', t: R`**قارن:** اعمل venv بـ Python 3.14 (أو 3.13) وواحد بـ 3.12 (في [[docker run --rm python:3.12-slim]] لو مش عندك)، وشوف جوه كل واحد فيه ملف [[.gitignore]] ولا لأ.`, done: R`في 3.14 لقيت [[.venv/.gitignore]] فيه [[*]] (فـ git مش هيشوف الـ venv حتى لو نسيت تكتبه)، وفي 3.12 مفيش الملف ده، وعرفت إن [[--without-scm-ignore-files]] في 3.13+ بتلغيه. والدرس: اكتب [[.venv/]] في [[.gitignore]] بتاع المشروع برضه، عشان أي حد بنسخة أقدم.`, sol: R`الـ 3.12 من أوبونتو 24.04، والـ 3.14 على ويندوز:

~~~text Python 3.12
$ python3 --version
Python 3.12.3
$ python3 -m venv .venv
$ ls -A .venv
bin
include
lib
lib64
pyvenv.cfg
~~~

~~~text Python 3.14
PS> py --version
Python 3.14.3
PS> py -m venv .venv
PS> Get-ChildItem .venv -Force -Name
Include
Lib
Scripts
.gitignore
pyvenv.cfg
PS> Get-Content .venv\.gitignore
# Created by venv; see https://docs.python.org/3/library/venv.html
*
PS> py -m venv --without-scm-ignore-files noignore
PS> Test-Path noignore\.gitignore
False
~~~

- في 3.14 فيه ملف [[.gitignore]] **جوه** الـ venv نفسه، والسطر [[*]] معناه «تجاهل كل حاجة في الفولدر ده». فـ git مش هيشوف الـ venv حتى لو نسيت.
- في 3.12 الملف مش موجود، فأول [[git add .]] هيضيف آلاف الملفات.
- [[--without-scm-ignore-files]] (من 3.13) بتلغي الملف. SCM = Source Control Management، يعني git وإخواته.

والـ [[.gitignore]] بتاع المشروع يفضل فيه السطر ده برضه:

~~~text .gitignore
.venv/
~~~

**الغلطة الشائعة:** تعتمد على الملف اللي 3.13+ بيعمله وتنسى سطر المشروع. زميلك اللي عنده 3.12 هيعمل [[git add .]] والـ venv بتاعه هيترفع. إعداد المشروع لازم يمشي مع أقدم نسخة حد بيستخدمها.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[setup.ps1]] (أو [[setup.sh]]) بيعمل الـ venv **لو مش موجود بس**، ويسطّب [[requirements.txt]] بـ [[.venv\Scripts\python -m pip]] من غير تفعيل، ويطبع نسخة Python اللي جوه.`, done: R`أول مرة عمل الـ venv وسطّب، وتاني مرة طبع «الـ venv موجود» وماعملش واحد جديد، ولو مسحت [[.venv]] بيرجع يعمله. ومفيش ولا سطر [[activate]] في السكربت.`, sol: R`~~~text requirements.txt
idna==3.10
~~~

~~~bash setup.sh
#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

if [ -x .venv/bin/python ]; then
  echo "الـ venv موجود"
else
  echo "بعمل venv جديد"
  python3 -m venv .venv
fi

.venv/bin/python -m pip install --quiet -r requirements.txt
.venv/bin/python --version
~~~

~~~text الناتج على أوبونتو 24.04
$ bash setup.sh
بعمل venv جديد
Python 3.12.3
$ bash setup.sh
الـ venv موجود
Python 3.12.3
$ rm -rf .venv
$ bash setup.sh
بعمل venv جديد
Python 3.12.3
$ .venv/bin/python -m pip freeze
idna==3.10
~~~

نفس السكربت لويندوز:

~~~powershell setup.ps1
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

if (Test-Path .venv\Scripts\python.exe) {
    'الـ venv موجود'
} else {
    'بعمل venv جديد'
    py -m venv .venv
}

.venv\Scripts\python -m pip install --quiet -r requirements.txt
.venv\Scripts\python --version
~~~

~~~text الناتج على ويندوز
PS> .\setup.ps1
بعمل venv جديد
Python 3.14.3
PS> .\setup.ps1
الـ venv موجود
Python 3.14.3
~~~

**ليه كده:**

- الشرط على **ملف python جوه الـ venv** مش على الفولدر بس. لو المرة اللي فاتت وقفت في النص، الفولدر موجود والـ venv ناقص، والشرط ده بيكشفها.
- [[.venv/bin/python -m pip]] بالمسار: السكربت مش محتاج [[activate]] خالص. التفعيل للكتابة بإيدك في الترمنال، والسكربت بيقول المسار صريح.
- [[cd "$(dirname "$0")"]] و [[$PSScriptRoot]]: السكربت يشتغل من أي مكان تناديه منه، مش من فولدر المشروع بس.
- [[set -euo pipefail]] و [[$ErrorActionPreference = 'Stop']]: لو خطوة وقعت، وقّف بدل ما تكمّل على بيئة ناقصة.
- [[pip install -r]] بيتنفّذ كل مرة عن قصد: لو حد زوّد مكتبة في الملف، تشغيل السكربت تاني بيسطّبها، ولو مفيش جديد بيخلص في ثواني.

**الغلطة الشائعة:** تكتب [[source .venv/bin/activate]] جوه السكربت وتستنى الترمنال بتاعك يتفعّل بعده. السكربت بيشتغل في shell لوحده، والتفعيل بيموت معاه.` },
          ],
          deep: {
            why: "من غير venv كل المكتبات بتتسطّب في Python بتاع النظام: المشاريع بتدوس على بعض، وعلى أوبونتو الجديد pip أصلًا بيرفض.",
            how: R`[[python3 -m venv .venv]] بيعمل فولدر [[.venv]] فيه لينك لـ Python، و pip، وفولدر site-packages فاضي للمكتبات.

[[activate]] مش سحر: بيحط [[.venv/bin]] (أو [[.venv\Scripts]] على ويندوز) في أول الـ PATH، فأول python يلاقيه الشيل هو اللي جوه الـ venv. عشان كده التفعيل للترمنال ده بس، وأي ترمنال جديد محتاج تفعيل تاني.

مش لازم تفعّل أصلًا: [[.venv/bin/python app.py]] بيشتغل بمكتبات الـ venv على طول. ودي الطريقة الصح في cron و systemd.

على ويندوز [[py]] هو الـ launcher اللي بييجي مع Python من python.org، ولو مش موجود عندك اكتب [[python -m venv .venv]]. ولو PowerShell رفض يشغّل Activate.ps1 بسبب execution policy: [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] مرة واحدة.

ومتكتبش [[where python]] في PowerShell: [[where]] هناك اختصار لـ [[Where-Object]]، فمش بيطبع حاجة ولا بيطلع error. استخدم [[(Get-Command python).Source]] أو [[where.exe python]].

على أوبونتو لو طلع [[ensurepip is not available]]: [[sudo apt install python3-venv]].

و [[.venv/]] يتحط في .gitignore: كل واحد يعمل الـ venv بتاعه ويسطّب من requirements.txt.`,
            when: "أول حاجة في أي مشروع Python، قبل أي pip install.",
            mistakes: "commit لفولدر .venv. وتنقل فولدر المشروع لمكان تاني فالـ venv يبوظ (جواه مسارات ثابتة): امسحه واعمله تاني. وتنسى التفعيل فـ pip يسطّب في مكان تاني وتلاقي [[ModuleNotFoundError]]."
          },
          teach: R`## المثال بيعمل إيه؟

٤ خطوات بتتكرر على كل نظام: **اعمل** الـ venv، و**فعّله**، و**اتأكد** إن [[python]] بقى بتاع الـ venv، و**ارجع** زي ما كنت. الفرق بين الأنظمة في شكل الأوامر بس. اتشغّل على لينكس في [[docker run --rm ubuntu:24.04]] (Python 3.12.3)، وعلى ويندوز 11 في PowerShell 7 و Windows PowerShell 5.1 و CMD (Python 3.14.3).

---

## ١. لينكس وماك

### [[python3 -m venv .venv]]: اعمل البيئة

نفك الأمر حتة حتة:

| الحتة | معناها |
|---|---|
| [[python3]] | Python بتاع الجهاز. على أوبونتو اسمه [[python3]]، و [[python]] لوحده مش موجود |
| [[-m]] | من **module**: شغّل موديول باسمه (درس «python -m») |
| [[venv]] | الموديول اللي بيعمل الـ virtual environment، جاي مع Python |
| [[.venv]] | اسم الفولدر اللي هيتعمل. النقطة في أوله بتخليه مخفي على لينكس وماك، والاسم ده هو العرف |

الأمر مبيطبعش حاجة لو نجح. نبص جوه الفولدر اللي اتعمل:

~~~bash
ls .venv
ls .venv/bin
~~~

~~~text الناتج (أوبونتو 24.04)
bin  include  lib  lib64  pyvenv.cfg
Activate.ps1  activate  activate.csh  activate.fish  pip  pip3  pip3.12  python  python3  python3.12
~~~

- [[bin]]: البرامج. فيه [[python]] (لينك لـ Python بتاع النظام) و [[pip]] خاص بالـ venv، وسكربتات التفعيل لكل shell ([[activate]] لـ bash و zsh، و [[.fish]] و [[.csh]] لشيلات تانية).
- [[lib]]: فيه [[site-packages]]، الفولدر اللي المكتبات هتتسطّب فيه. لسه فاضي تقريبًا.
- [[pyvenv.cfg]]: ملف صغير بيقول الـ venv ده جاي منين:

~~~text pyvenv.cfg
home = /usr/bin
include-system-site-packages = false
version = 3.12.3
executable = /usr/bin/python3.12
~~~

[[include-system-site-packages = false]] هو قلب الفكرة: الـ venv **مش شايف** مكتبات النظام، شايف اللي اتسطّب جواه بس.

> لو الأمر طلّع [[ensurepip is not available]] على أوبونتو، ناقصك باكدج: [[sudo apt install python3-venv]].

### [[source .venv/bin/activate]]: فعّل

[[activate]] ملف فيه أوامر shell. و [[source]] معناها «نفّذ الأوامر دي **جوه الشيل اللي انت فيه**»، مش في shell جديد. ده مهم: لو شغّلته بـ [[bash .venv/bin/activate]] التغيير هيحصل في shell فرعي ويختفي أول ما يقفل. (و [[. .venv/bin/activate]] بنقطة لوحدها هي نفس [[source]].)

التفعيل بيعمل حاجتين بس. بنقارن الـ PATH (لستة الفولدرات اللي الشيل بيدوّر فيها على الأوامر) قبل وبعد:

~~~text قبل
/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
~~~

~~~text بعد
/root/lab/.venv/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
~~~

1. حط [[.venv/bin]] في **أول** الـ PATH، فأول [[python]] أو [[pip]] الشيل يلاقيه هو اللي جوه الـ venv.
2. غيّر الـ prompt فبقى يبدأ بـ [[(.venv)]] عشان تفتكر.

### [[which python]]: اتأكد

[[which]] بيدوّر في الـ PATH بالترتيب ويطبع أول برنامج بالاسم ده:

~~~text الناتج بعد التفعيل
/root/lab/.venv/bin/python
~~~

ولو عايز تتأكد من جوه Python نفسه:

~~~bash
python -c "import sys; print(sys.prefix); print(sys.base_prefix)"
~~~

~~~text الناتج
/root/lab/.venv
/usr
~~~

[[sys.prefix]] المكان اللي Python شغال منه دلوقتي، و [[sys.base_prefix]] الـ Python الأصلي اللي الـ venv اتعمل منه. لو الاتنين مختلفين يبقى انت جوه venv.

### [[deactivate]]: ارجع

[[deactivate]] دالة الشيل اتعملت وقت التفعيل: بترجّع الـ PATH والـ prompt زي ما كانوا. بعدها [[which python]] على أوبونتو مطبعش حاجة وخرج بـ 1، لأن مفيش [[python]] بره الـ venv أصلًا.

---

## ٢. ويندوز: PowerShell

~~~powershell
py -m venv .venv
.venv\Scripts\Activate.ps1
(Get-Command python).Source
deactivate
~~~

- [[py]]: الـ launcher بتاع ويندوز اللي بيتسطّب مع Python من python.org، وبيختار أحدث نسخة. لو مش موجود اكتب [[python -m venv .venv]].
- على ويندوز الفولدر اسمه [[Scripts]] مش [[bin]]، والمكتبات في [[Lib\site-packages]]:

~~~text الناتج: Get-ChildItem .venv\Scripts -Name
activate
activate.bat
activate.fish
Activate.ps1
deactivate.bat
pip.exe
pip3.14.exe
pip3.exe
python.exe
pythonw.exe
~~~

- [[.venv\Scripts\Activate.ps1]]: سكربت التفعيل بتاع PowerShell. مفيش [[source]] هنا، PowerShell بيشغّل الـ [[.ps1]] في نفس الجلسة لوحده.
- [[(Get-Command python).Source]]: [[Get-Command]] بيدوّر على الأمر زي [[which]]، والأقواس معناها «نفّذ الأول»، والنقطة [[.Source]] تاخد خانة المسار من النتيجة.

~~~text قبل التفعيل (Python install manager)
C:\Users\ali\AppData\Local\Microsoft\WindowsApps\python.exe
~~~

~~~text بعد التفعيل
C:\Users\ali\...\lab\.venv\Scripts\python.exe
~~~

وبعد [[deactivate]] رجع لـ [[WindowsApps\python.exe]]. والـ prompt بقى يبدأ بـ [[(.venv) PS C:\...>]] زي لينكس.

> لو طلع [[running scripts is disabled on this system]]: دي الـ execution policy. على الجهاز ده [[Get-ExecutionPolicy -List]] كان فيه [[CurrentUser    RemoteSigned]]، فالتفعيل اشتغل في PowerShell 7 و 5.1. لو عندك مقفولة: [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] مرة واحدة.

ومتكتبش [[where python]] في PowerShell: [[where]] هناك اختصار لـ [[Where-Object]]، فجربتها ومطبعتش ولا سطر ولا error.

---

## ٣. ويندوز: CMD

~~~cmd
.venv\Scripts\activate.bat
where python
~~~

[[activate.bat]] نسخة CMD من سكربت التفعيل. و [[where]] في CMD برنامج حقيقي ([[where.exe]]) بيطبع **كل** الـ python اللي في الـ PATH بالترتيب، والأول هو اللي هيشتغل:

~~~text الناتج بعد التفعيل
C:\Users\ali\...\lab\.venv\Scripts\python.exe
C:\Users\ali\AppData\Local\Microsoft\WindowsApps\python.exe
C:\Users\ali\AppData\Local\Python\bin\python.exe
~~~

وبعد [[deactivate]] السطر الأول اختفى وفضل التانيين.

---

## ٤. المقارنة

| الخطوة | لينكس وماك | PowerShell | CMD |
|---|---|---|---|
| اعمل | [[python3 -m venv .venv]] | [[py -m venv .venv]] | [[py -m venv .venv]] |
| فعّل | [[source .venv/bin/activate]] | [[.venv\Scripts\Activate.ps1]] | [[.venv\Scripts\activate.bat]] |
| مين python؟ | [[which python]] | [[(Get-Command python).Source]] | [[where python]] |
| ارجع | [[deactivate]] | [[deactivate]] | [[deactivate]] |
| فولدر البرامج | [[.venv/bin]] | [[.venv\Scripts]] | [[.venv\Scripts]] |

> من Python 3.13 الـ venv بيعمل جواه ملف [[.gitignore]] فيه [[*]] لوحده (شفته على 3.14)، يعني git مش هيشوف الفولدر حتى لو نسيت تضيفه. على 3.12 مفيش الملف ده، فضيف [[.venv/]] للـ [[.gitignore]] بتاع المشروع.

---

## الخلاصة

- الـ venv فولدر عادي فيه Python ومكتبات خاصة بالمشروع، و [[pyvenv.cfg]] بيقول إنه مش شايف مكتبات النظام.
- التفعيل = [[.venv/bin]] (أو [[Scripts]]) في أول الـ PATH، للترمنال ده بس. ترمنال جديد = تفعيل جديد.
- مش لازم تفعّل: [[.venv/bin/python app.py]] أو [[.venv\Scripts\python.exe app.py]] بيستخدم مكتبات الـ venv على طول.
- اتأكد دايمًا بـ [[which python]] أو [[(Get-Command python).Source]] قبل ما تسطّب.`,
          lines: [
            R`[[-m venv]] بيشغّل موديول venv اللي جاي مع Python، وبيعمل فولدر اسمه [[.venv]] فيه نسخة Python صغيرة وفولدر مكتبات فاضي خاص بالمشروع ده بس. الاسم [[.venv]] هو المتعارف عليه، و VS Code بيلاقيه لوحده. على أوبونتو لو طلع error عن [[ensurepip]] يبقى محتاج [[sudo apt install python3-venv]] الأول.`,
            R`[[source]] بيشغّل سكربت التفعيل جوه الترمنال ده نفسه، فبيحط [[.venv/bin]] في أول الـ PATH ويضيف [[(.venv)]] قبل الـ prompt (ده على لينكس وماك). لو كتبت [[./activate]] أو [[bash activate]] بدل [[source]]، التفعيل بيحصل في shell فرعي ويخلص معاه، والترمنال بتاعك ميتغيرش.`,
            R`[[which]] بيقولك أنهي [[python]] هيشتغل لو كتبته دلوقتي. لازم يطلع مسار جوه [[.venv/bin]]؛ لو طلع حاجة بره (أو مطلعش حاجة خالص على أوبونتو) يبقى التفعيل محصلش، وأي [[pip install]] هيروح في مكان غلط.`,
            R`[[deactivate]] دالة عملها سكربت التفعيل، بترجّع الـ PATH والـ prompt زي ما كانوا، فترجع للـ Python بتاع النظام. الـ venv نفسه مبيتمسحش وتقدر تفعّله تاني في أي وقت، وقفل الترمنال بيعمل نفس الحاجة.`,
            R`نفس السطر الأول على ويندوز. [[py]] هو الـ Python launcher اللي بيتسطّب مع Python من python.org وبيختار أحدث نسخة متسطّبة. استخدمه بدل [[python3]]، لأن [[python3]] على ويندوز ممكن يبقى اختصار بيفتح Microsoft Store بدل ما يشغّل Python.`,
            R`التفعيل في PowerShell: على ويندوز الفولدر اسمه [[Scripts]] مش [[bin]]، والسكربت ملف [[.ps1]] بيتشغّل في نفس الترمنال من غير [[source]]. أول مرة ممكن يطلع [[running scripts is disabled on this system]]، والحل [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] مرة واحدة لليوزر بتاعك.`,
            R`بديل [[which]] في PowerShell: [[Get-Command]] بيلاقي الأمر اللي هيتنفّذ، و [[.Source]] بيطلّع مساره الكامل، ولازم يكون جوه [[.venv\Scripts]]. متستخدمش [[where python]] هنا: [[where]] في PowerShell اختصار لـ Where-Object ومش هيطبع حاجة.`,
            R`نفس [[deactivate]]: بترجّع الـ PATH والـ prompt في PowerShell زي ما كانوا، والـ venv بيفضل موجود على الديسك.`,
            R`في CMD الأمر هو هو، لأن [[py]] برنامج عادي مش حاجة خاصة بـ PowerShell. ولو الـ venv اتعمل قبل كده مش محتاج تعيده: نفس فولدر [[.venv]] فيه ملفات تفعيل لـ PowerShell و CMD الاتنين.`,
            R`التفعيل في CMD بملف [[activate.bat]]. في CMD أي ملف [[.bat]] بيشتغل في نفس النافذة، فالتغيير في الـ PATH بيفضل من غير ما تحتاج [[source]].`,
            R`[[where]] في CMD بيطبع كل [[python.exe]] لاقاه في الـ PATH بالترتيب، والأول هو اللي هيشتغل لما تكتب [[python]]. بعد التفعيل المفروض أول سطر يبقى [[.venv\Scripts\python.exe]].`,
            R`[[deactivate]] في CMD برضه، وده ملف [[deactivate.bat]] جوه نفس فولدر [[Scripts]]: بيرجّع الـ PATH والـ prompt القديم.`
          ],
          sol: R`جربتها على أوبونتو 24.04: بعد [[source .venv/bin/activate]] الـ prompt بقى يبدأ بـ [[(.venv)]]، و [[which python]] طبع [[/home/sara/lab/.venv/bin/python]]. وبعد [[deactivate]] الـ [[(.venv)]] اختفى، و [[which python]] مطبعش حاجة خالص، لأن على أوبونتو مفيش [[python]] بره الـ venv (اسمه [[python3]] بس).

وعلى ويندوز 11 بـ Python 3.14: [[(Get-Command python).Source]] طبع [[...\lab\.venv\Scripts\python.exe]]، و [[where python]] في CMD طبع 3 سطور أولهم [[...\.venv\Scripts\python.exe]]. و [[where python]] في PowerShell مطبعش أي حاجة (ده Where-Object).

لو [[which python]] لسه بيشاور بره .venv بعد التفعيل، يبقى انت شغّلت [[bash activate]] أو [[./activate]] بدل [[source]] (دي بتفعّل في shell فرعي وتقفل). وعلى PowerShell لو طلع [[running scripts is disabled on this system]] شغّل [[Set-ExecutionPolicy -Scope CurrentUser RemoteSigned]] مرة واحدة.`
        },
        {
          cmd: "pip install -r requirements.txt",
          title: "سطّب مكتبات المشروع",
          desc: "[[requirements.txt]] لستة المكتبات اللي المشروع محتاجها، مكتبة في كل سطر. [[pip install -r]] بيسطّبهم كلهم مرة واحدة جوه الـ venv. و [[pip list]] و [[pip show]] بيوروك اللي متسطّب. وأي مكتبة جديدة تسطّبها لازم تتكتب في الملف، وإلا المشروع هيقع عند أي حد تاني بيعمل clone.",
          example: R`python -m pip install --upgrade pip
pip install -r requirements.txt
pip install httpx
pip list
pip show fastapi
pip uninstall -y httpx`,
          try: "اعمل requirements.txt فيه [[requests==2.32.3]]، وسطّبه في venv جديد، وشوف [[pip show requests]] بيقول إيه.",
          practice: [
            { lvl: 'سريع', t: R`**افتكر:** اكتب من دماغك الفرق بين [[pip install requests]] و [[pip install -r requirements.txt]] و [[pip install -U requests]] و [[pip uninstall -y requests]]، وبعدين اتأكد من [[pip help install]].`, done: R`كتبت إن الأول مكتبة واحدة، والتاني كل اللي في الملف، والتالت بيرقّي لآخر نسخة، والرابع بيشيلها من غير ما يسأل. وكلهم بيأثروا على الـ venv المتفعّل بس.`, sol: R`| الأمر | بيعمل إيه |
|---|---|
| [[pip install requests]] | مكتبة واحدة (واللي بتعتمد عليه) بأحدث نسخة. لو متسطّبة أصلًا، مبيعملش حاجة |
| [[pip install -r requirements.txt]] | كل السطور اللي في الملف، بالنسخ المكتوبة فيه. [[-r]] من **requirement** |
| [[pip install -U requests]] | نفس الأول، بس لو متسطّبة قديمة بيرقّيها لآخر نسخة. [[-U]] من **upgrade** |
| [[pip uninstall -y requests]] | بيشيلها، و [[-y]] (yes) بتخليه ميسألش «متأكد؟» |

والدليل من الـ help، ومن تجربة الفرق بين الأول والتالت على نسخة قديمة:

~~~text الناتج
$ source .venv/bin/activate
$ pip help install | grep -A 2 -E "^  -r, |^  -U, "
  -r, --requirement <file>    Install from the given requirements file. This
                              option can be used multiple times.
  -c, --constraint <file>     Constrain versions using the given constraints
--
  -U, --upgrade               Upgrade all specified packages to the newest
                              available version. The handling of dependencies
                              depends on the upgrade-strategy used.
$ pip install -q idna==3.6
$ pip install idna
Requirement already satisfied: idna in ./.venv/lib/python3.12/site-packages (3.6)
$ pip install -q -U idna
$ pip freeze
idna==3.22
$ pip uninstall -y -q idna
$ pip freeze
~~~

آخر [[pip freeze]] مطبعش حاجة: الـ venv رجع فاضي.

**اللي بيجمعهم:** الأربعة بيأثروا على الـ venv المتفعّل بس. نفس الأمر في ترمنال تاني من غير تفعيل بيلعب في مكان تاني خالص.

**الغلطة الشائعة:** تفتكر [[pip install requests]] بيرقّي. زي ما الناتج بيقول، طلع [[Requirement already satisfied]] وفضلت النسخة القديمة، والترقية محتاجة [[-U]]. وحاجة تانية: [[pip uninstall requests]] بيشيل requests لوحدها ومبيشيلش [[urllib3]] و [[idna]] اللي جم معاها.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** [[requirements.txt]] فيه سطر [[reqeusts==2.32.3]]. شغّل [[pip install -r requirements.txt]] واقرا الخطأ.`, done: R`ظهر [[ERROR: Could not find a version that satisfies the requirement reqeusts==2.32.3 (from versions: none)]] وبعده [[No matching distribution found]] والـ exit code ١. وفهمت إن [[(from versions: none)]] معناها «الاسم ده مالوش ولا نسخة على PyPI»، يعني غلطة في الاسم مش في النسخة، وصلّحته لـ [[requests]].`, sol: R`~~~text requirements.txt
reqeusts==2.32.3
~~~

~~~text الناتج
$ .venv/bin/pip install -r requirements.txt
ERROR: Could not find a version that satisfies the requirement reqeusts==2.32.3 (from versions: none)
ERROR: No matching distribution found for reqeusts==2.32.3
$ echo "exit: $?"
exit: 1
~~~

**اقرا الخطأ من جوه القوس:** [[(from versions: none)]] يعني pip سأل PyPI عن الاسم ده ولقى **صفر نسخ**. فالمشكلة في الاسم نفسه: [[reqeusts]] بدل [[requests]].

قارنها بغلطة في النسخة مع اسم صح:

~~~text نسخة مش موجودة من مكتبة موجودة
$ .venv/bin/pip install "requests==99.0" 2>&1 | cut -c1-150
ERROR: Ignored the following yanked versions: 2.32.0, 2.32.1
ERROR: Could not find a version that satisfies the requirement requests==99.0 (from versions: 0.2.0, 0.2.1, 0.2.2, 0.2.3, 0.2.4, 0.3.0, 0.3.1, 0.3.2,
ERROR: No matching distribution found for requests==99.0
~~~

هنا القوس مليان نسخ حقيقية، يعني الاسم صح والرقم هو الغلط.

الملف بعد التصليح:

~~~text requirements.txt
requests==2.32.3
~~~

~~~text بعد التصليح
$ .venv/bin/pip install -q -r requirements.txt
$ echo "exit: $?"
exit: 0
$ .venv/bin/pip freeze | grep requests
requests==2.32.3
~~~

**الغلطة الشائعة:** تفتكر إن السبب النت أو نسخة pip وتبدأ تغيّر فيهم. اقرا القوس الأول. وخد بالك من الناحية الأمنية: فيه ناس بترفع على PyPI مكتبات ضارة بأسامي قريبة من المشهورة (اسمها typosquatting)، فغلطة إملائية ممكن المرة الجاية **تلاقي** مكتبة وتسطّبها. انسخ الاسم من صفحة المكتبة الرسمية.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[pip install --help]] لاقي الخيار اللي بيقولك هيتسطّب إيه من غير ما يسطّب. جرّبه على ملف فيه [[httpx==0.28.1]].`, done: R`استخدمت [[--dry-run]]، وآخر سطر كان [[Would install ...]] وفيه [[httpx-0.28.1]] ومعاها المكتبات اللي بتعتمد عليها (عندنا [[anyio]] و [[h11]] و [[httpcore]] و [[typing_extensions]])، و [[pip list]] بعدها مفيهوش httpx.`, sol: R`~~~text requirements.txt
httpx==0.28.1
~~~

~~~text الناتج
$ .venv/bin/pip install --help | grep -A 3 "^  --dry-run"
  --dry-run                   Don't actually install anything, just print what
                              would be. Can be used in combination with
                              --ignore-installed to 'resolve' the
                              requirements.
$ .venv/bin/pip install --dry-run -r requirements.txt | tail -1
Would install anyio-4.16.0 certifi-2026.11.20 h11-0.16.0 httpcore-1.0.9 httpx-0.28.1 idna-3.22 typing_extensions-4.16.0
$ .venv/bin/pip list
Package Version
------- -------
pip     24.0
~~~

- [[--dry-run]] بيعمل كل الشغل اللي قبل التسطيب: بيسأل PyPI، ويقرا بيانات كل مكتبة، ويحسب المكتبات اللي محتاجاها، ويقف.
- سطر [[Would install]] فيه [[httpx]] واللي بتعتمد عليهم. انت كتبت سطر واحد، والحقيقة كذا مكتبة، وده اللي [[pip freeze]] هيوريهولك بعدين.
- [[pip list]] بعدها فيه pip بس: فعلًا مسطّبش.

**إمتى تستخدمه:** قبل ترقية في مشروع شغال ([[pip install --dry-run -U ...]])، عشان تشوف هل الترقية هتجر معاها نسخ جديدة من مكتبات تانية.

**الغلطة الشائعة:** تفتكر إن [[--dry-run]] مبيلمسش النت. هو لازم يسأل PyPI عن كل مكتبة عشان يعرف هيسطّب إيه، فمش هيشتغل من غير إنترنت.` },
            { lvl: 'تطبيق', t: R`**ابني:** قسّم مكتبات مشروع لملفين: [[requirements.txt]] للتشغيل (requests)، و [[requirements-dev.txt]] أول سطر فيه [[-r requirements.txt]] وبعده [[pytest]]. سطّب الـ dev بس في venv جديد.`, done: R`أمر واحد [[pip install -r requirements-dev.txt]] سطّب requests و pytest مع بعض، والسيرفر بيسطّب [[requirements.txt]] بس فمفيش pytest عليه.`, sol: R`~~~text requirements.txt
requests==2.32.3
~~~

~~~text requirements-dev.txt
-r requirements.txt
pytest==8.3.4
~~~

~~~text على جهازك (الـ dev)
$ .venv/bin/pip install -q -r requirements-dev.txt
$ .venv/bin/pip freeze
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
iniconfig==2.3.1
packaging==26.4
pluggy==1.7.0
pytest==8.3.4
requests==2.32.3
urllib3==2.8.1
~~~

~~~text على السيرفر (التشغيل بس)
$ server/bin/pip install -q -r requirements.txt
$ server/bin/pip freeze
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
requests==2.32.3
urllib3==2.8.1
~~~

**ليه كده:**

- سطر [[-r requirements.txt]] جوه ملف معناه «ضم الملف ده هنا». فمكتبات التشغيل مكتوبة **مرة واحدة**، ومستحيل نسخة الـ dev تختلف عن نسخة السيرفر.
- [[pytest]] ومعاه [[iniconfig]] و [[packaging]] و [[pluggy]] ظهروا عند المطور بس. السيرفر عليه requests ومكتباتها، فالتسطيب أسرع والمساحة أقل وفيه كود أقل ممكن يطلع فيه ثغرة.
- المسار بعد [[-r]] بيتحسب من مكان الملف اللي هو مكتوب فيه، مش من الفولدر اللي انت واقف فيه.

**الغلطة الشائعة:** تنسخ مكتبات التشغيل بإيدك جوه [[requirements-dev.txt]]. بعد شهر حد يرقّي نسخة في ملف وينسى التاني، والاختبارات تعدّي عندك على نسخة غير اللي على السيرفر.` },
            { lvl: 'تحدي', t: R`**مسألة:** اكتب [[check_reqs.py]] بيقرا [[requirements.txt]] ويقارن كل سطر [[name==version]] باللي متسطّب فعلًا بـ [[importlib.metadata.version(name)]]. يطبع الناقص والمختلف، ويتجاهل السطور الفاضية والتعليقات و [[-r]].`, done: R`في venv سليم بيطبع «كله مظبوط» ويخرج بـ ٠. لو شلت مكتبة بـ [[pip uninstall -y]] بيطبع «ناقص: ...» (من [[PackageNotFoundError]])، ولو سطّبت نسخة تانية بيطبع «مختلف: ... متسطّب X والمطلوب Y»، والاتنين بيخرجوا بـ ١.`, sol: R`~~~python check_reqs.py
import sys
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path

def read_pins(path):
    """بيرجّع (الاسم، النسخة) لكل سطر name==version."""
    for raw in Path(path).read_text(encoding="utf-8").splitlines():
        line = raw.split("#")[0].strip()
        if not line or line.startswith("-") or "==" not in line:
            continue
        name, wanted = line.split("==", 1)
        yield name.strip(), wanted.strip()

def find_problems(path):
    problems = []
    for name, wanted in read_pins(path):
        try:
            found = version(name)
        except PackageNotFoundError:
            problems.append(f"ناقص: {name}=={wanted}")
            continue
        if found != wanted:
            problems.append(f"مختلف: {name} متسطّب {found} والمطلوب {wanted}")
    return problems

if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else "requirements.txt"
    problems = find_problems(path)
    print("\n".join(problems) or "كله مظبوط")
    sys.exit(1 if problems else 0)
~~~

~~~text requirements.txt
# مكتبات التشغيل
requests==2.32.3

idna==3.10        # النسخة دي متجرّبة
-r extra.txt
~~~

~~~text الناتج
$ .venv/bin/python check_reqs.py; echo "exit: $?"
كله مظبوط
exit: 0
$ .venv/bin/pip uninstall -y -q requests
$ .venv/bin/pip install -q idna==3.6
$ .venv/bin/python check_reqs.py; echo "exit: $?"
ناقص: requests==2.32.3
مختلف: idna متسطّب 3.6 والمطلوب 3.10
exit: 1
~~~

**ليه كده:**

- [[importlib.metadata.version("requests")]] بيقرا بيانات المكتبة المتسطّبة من [[site-packages]] في نفس الـ Python اللي بيشغّل السكربت. من غير نت ومن غير ما نشغّل pip.
- لو المكتبة مش موجودة بيرمي [[PackageNotFoundError]]، فمسكناه وكتبنا «ناقص» وكمّلنا على اللي بعدها بـ [[continue]]. من غير المسك، أول مكتبة ناقصة كانت هتوقّف الفحص كله.
- [[raw.split("#")[0].strip()]]: شيل أي تعليق، حتى اللي في آخر السطر، وبعده المسافات. وبعدها [[startswith("-")]] بيعدّي [[-r]] و [[--index-url]] وأي خيار.
- [[split("==", 1)]]: الـ [[1]] معناها «اقسم مرة واحدة بس»، فالناتج حتتين مهما كان في السطر.
- [[sys.exit(1)]] لما فيه مشكلة: كده CI يقف لوحده. الرسالة للبني آدم، والـ exit code للآلة.

**الغلطة الشائعة:** تشغّله بـ [[python3 check_reqs.py]] بتاع الجهاز بدل [[.venv/bin/python]]، فيقول إن كل المكتبات ناقصة وهي متسطّبة. السكربت بيفحص الـ Python اللي بيشغّله، مش الـ venv اللي في الفولدر. وغلطة تانية: تقارن النسخ كنص لو عايز «أحدث من»، لأن [["2.9" > "2.10"]] كنصوص. للمساواة النص كفاية، وللترتيب استخدم [[packaging.version.Version]].` },
          ],
          deep: {
            why: "حد عمل clone للمشروع (أو السيرفر) محتاج نفس المكتبات بالظبط. بدل ما يخمّن، أمر واحد من ملف.",
            how: R`[[python -m pip]] أضمن من [[pip]] لوحده: بيستخدم pip بتاع الـ python ده بالظبط، مش pip تاني في الـ PATH بيسطّب في Python غيره.

[[pip install -r requirements.txt]] بيقرا الملف سطر سطر: [[fastapi==0.115.5]] نسخة بالظبط، و [[uvicorn[standard]==0.32.1]] الأقواس دي «extras» يعني المكتبة ومعاها إضافات اختيارية. السطور اللي بتبدأ بـ # تعليقات.

[[pip show]] بيطبع النسخة والمكان والمكتبات اللي معتمد عليها. [[pip uninstall]] بيشيل المكتبة بس، مش اللي هي سحبتها معاها.

مصدر تاني للمكتبات: torch العادي بنسخة GPU حجمها جيجات. في مشروع حقيقي على سيرفر من غير كارت شاشة الحل كان [[pip install -r requirements-local.txt --extra-index-url https://download.pytorch.org/whl/cpu]]: بيدوّر في مصدر PyTorch كمان جنب PyPI ويجيب نسخة CPU الأصغر بكتير.`,
            when: "بعد clone، وبعد ما حد يضيف مكتبة، وفي الـ Dockerfile.",
            mistakes: "[[pip install]] لمكتبة جديدة وتنسى تضيفها لـ requirements.txt: شغالة عندك وبتقع على السيرفر بـ ModuleNotFoundError. و [[pip]] بيشاور على Python غير اللي بتشغّل بيه (خصوصًا من غير venv)."
          },
          teach: R`## المثال بيعمل إيه؟

[[pip]] هو اللي بينزّل المكتبات من PyPI (الـ Python Package Index، المخزن الرسمي للمكتبات) ويسطّبها. المثال ٦ أوامر: حدّث pip، سطّب كل المشروع، سطّب مكتبة لوحدها، شوف المتسطّب، شوف تفاصيل مكتبة، وشيل مكتبة. كل ده **جوه venv متفعّل** (الدرس اللي فات). الناتج من venv في [[docker run --rm python:3.13]]، ونفس الأوامر اتجربت على ويندوز بـ Python 3.14.

الملف اللي هنشتغل عليه:

~~~text requirements.txt
# web
fastapi==0.115.5
requests==2.32.3
~~~

سطر بيبدأ بـ [[#]] تعليق، وكل سطر تاني مكتبة. و [[==]] يعني «النسخة دي بالظبط».

---

## ١. [[python -m pip install --upgrade pip]]

| الحتة | معناها |
|---|---|
| [[python -m pip]] | شغّل pip **بتاع الـ python ده**، مش أي [[pip]] تاني في الـ PATH |
| [[install]] | الأمر الفرعي اللي بيسطّب مكتبة (أو يحدّثها مع [[--upgrade]]) |
| [[--upgrade]] | لو متسطّب، هات أحدث نسخة |
| [[pip]] | المكتبة اللي هتتحدّث: pip نفسه |

ليه [[python -m pip]] مش [[pip]]؟ عشان تتأكد إن الاتنين واحد. اتأكد بنفسك:

~~~bash
python -m pip --version
~~~

~~~text الناتج
pip 26.2.1 from /lab/.venv/lib/python3.13/site-packages/pip (python 3.13)
~~~

المسار جوه [[.venv]]، فده pip بتاع الـ venv. وعلى ويندوز طلع [[...\.venv\Lib\site-packages\pip (python 3.14)]].

---

## ٢. [[pip install -r requirements.txt]]

[[-r]] من **requirement file**: «اقرا أسماء المكتبات من الملف ده». pip بيقرا كل سطر، وبيجيب كمان المكتبات اللي كل واحدة **معتمدة عليها** (dependencies). آخر سطر في الناتج:

~~~text الناتج
Successfully installed annotated-types-0.8.0 anyio-4.15.1 certifi-2026.7.22 charset-normalizer-3.5.2 fastapi-0.115.5 idna-3.20 pydantic-2.13.5 pydantic-core-2.46.5 requests-2.32.3 starlette-0.41.3 typing-extensions-4.16.0 typing-inspection-0.4.4 urllib3-2.8.0
~~~

انت كتبت مكتبتين، و pip سطّب ١٣. الباقي سحبهم fastapi (محتاجة starlette و pydantic) و requests (محتاجة certifi و idna و urllib3...).

---

## ٣. [[pip install httpx]]

نفس الفكرة لمكتبة واحدة بالاسم. من غير [[==]] بياخد أحدث نسخة، وجاب معاها ٢:

~~~text الناتج
Successfully installed h11-0.16.0 httpcore-1.0.9 httpx-0.28.1
~~~

> الأمر ده **مش** بيكتب حاجة في requirements.txt. لو المشروع محتاجها، ضيف السطر بإيدك (أو [[pip freeze]]، الدرس الجاي).

---

## ٤. [[pip list]]

كل المكتبات المتسطّبة في الـ venv ونسخها، مترتبة بالاسم:

~~~text الناتج (أول سطور)
Package            Version
------------------ ---------
annotated-types    0.8.0
anyio              4.15.1
certifi            2026.7.22
...
httpx              0.28.1
~~~

---

## ٥. [[pip show fastapi]]

تفاصيل مكتبة واحدة:

~~~text الناتج (أهم السطور)
Name: fastapi
Version: 0.115.5
Location: /lab/.venv/lib/python3.13/site-packages
Requires: pydantic, starlette, typing-extensions
Required-by:
~~~

| السطر | بيقولك إيه |
|---|---|
| [[Version]] | النسخة المتسطّبة دلوقتي في الـ venv ده، قارنها باللي في requirements.txt |
| [[Location]] | **اتسطّبت فين**. لازم يبقى جوه [[.venv]]، ولو بره يبقى نسيت تفعّل |
| [[Requires]] | المكتبات اللي هي محتاجاها |
| [[Required-by]] | مين محتاجها. فاضي يعني محدش، فتقدر تشيلها من غير ما تكسر حاجة |

---

## ٦. [[pip uninstall -y httpx]]

[[uninstall]] يشيل، و [[-y]] (من yes) يعني متسألنيش [[Proceed (Y/n)?]]:

~~~text الناتج
Found existing installation: httpx 0.28.1
Uninstalling httpx-0.28.1:
  Successfully uninstalled httpx-0.28.1
~~~

وبعدها [[pip list]] لسه فيه [[httpcore 1.0.9]] و [[h11]]: الـ uninstall بيشيل المكتبة اللي سمّيتها **بس**، مش اللي جات معاها. لو عايز venv نضيف، امسح [[.venv]] واعمله تاني من requirements.txt.

---

## الأوامر كلها

| الأمر | بيعمل إيه |
|---|---|
| [[python -m pip install --upgrade pip]] | حدّث pip نفسه لأحدث نسخة، بـ [[python -m]] عشان يبقى pip بتاع الـ venv |
| [[pip install -r requirements.txt]] | سطّب كل مكتبات المشروع ومعاها الـ dependencies |
| [[pip install NAME]] | سطّب مكتبة (مش بتتكتب في الملف) |
| [[pip list]] | كل المكتبات المتسطّبة في الـ venv ونسخها، ومعاها الـ dependencies |
| [[pip show NAME]] | النسخة والمكان واللي معتمدة عليه |
| [[pip uninstall -y NAME]] | شيلها هي بس |

## الخلاصة

- requirements.txt هو «اللستة» اللي أي حد (أو سيرفر) يسطّب منها نفس المكتبات.
- [[Location]] في [[pip show]] أسرع طريقة تتأكد إنك جوه الـ venv.
- [[python -m pip]] أضمن من [[pip]] لما يكون عندك أكتر من Python.`,
          lines: [
            R`بيحدّث pip نفسه جوه الـ venv. [[python -m pip]] أضمن من [[pip]] لوحده لأنه بيشغّل pip بتاع الـ python ده بالظبط، وعلى ويندوز [[pip install --upgrade pip]] من غير [[python -m]] بيرفض لأن pip مينفعش يكتب فوق نفسه وهو شغال. ولو pip قديم بيطبع [[A new release of pip is available]] في آخر كل تسطيب.`,
            R`بيقرا [[requirements.txt]] سطر سطر ويسطّب كل مكتبة بالنسخة المكتوبة ([[==]] يعني النسخة دي بالظبط)، ومعاها المكتبات اللي هي محتاجاها. ده أول أمر بعد clone للمشروع، وهو نفسه اللي في الـ Dockerfile. لو نسيت [[-r]]، pip هيدوّر على مكتبة اسمها requirements.txt ويقع بـ error.`,
            R`بيسطّب مكتبة واحدة بالاسم (هنا [[httpx]]، مكتبة لطلبات HTTP) بأحدث نسخة. لو المشروع هيعتمد عليها ضيفها لـ [[requirements.txt]] بنسختها، وإلا هتشتغل عندك وتقع عند أي حد تاني بـ [[ModuleNotFoundError]].`,
            R`[[pip list]] بيطبع كل مكتبة متسطّبة في الـ venv ده ونسختها، بما فيهم المكتبات اللي اتسحبت كـ dependencies وانت مطلبتهاش بالاسم. مفيد تتأكد إن التسطيب حصل في الـ venv الصح.`,
            R`[[pip show]] بيطبع تفاصيل مكتبة واحدة: النسخة، ومكانها على الديسك ([[Location]])، والمكتبات اللي هي محتاجاها ([[Requires]]) واللي محتاجينها ([[Required-by]]). الـ Location بيقولك هل هي جوه الـ venv ولا في Python بتاع الجهاز.`,
            R`[[pip uninstall]] بيشيل المكتبة، و [[-y]] بيرد «yes» على سؤال التأكيد عشان ميقفش مستنيك. بيشيل المكتبة دي بس، مش الـ dependencies اللي اتسطّبت معاها (زي [[httpcore]] اللي جت مع httpx)، فدول بيفضلوا متسطّبين.`
          ],
          sol: R`جربتها في venv جديد: [[pip install -r requirements.txt]] سطّب requests ومعاها ٤ مكتبات بتعتمد عليها. و [[pip show requests]] طلّع (أهم السطور):

[[Name: requests]] و [[Version: 2.32.3]] و [[Location: /home/sara/lab/.venv/lib/python3.12/site-packages]] (ده على أوبونتو 24.04، وعلى ويندوز بيبقى [[...\.venv\Lib\site-packages]]) و [[Requires: certifi, charset-normalizer, idna, urllib3]] و [[Required-by:]] فاضية.

الـ Location هو اللي يأكدلك إنها اتسطبت جوه الـ venv مش على النظام. و Requires بتقولك ليه [[pip list]] طلّع مكتبات انت ماكتبتهاش. لو الـ Location طلع بره .venv (زي [[/usr/lib/python3/dist-packages]] أو [[~/.local]]) يبقى نسيت تفعّل الـ venv.`
        },
        {
          cmd: "pip freeze",
          title: "ثبّت النسخ اللي اتجربت",
          desc: "[[pip freeze]] بيطبع كل المكتبات المتسطّبة بنسخها بالظبط ([[name==1.2.3]]). النسخ الثابتة في requirements.txt بتضمن إن السيرفر يسطّب نفس اللي اتجرّب عندك، مش نسخة نزلت امبارح وكسرت حاجة.",
          example: R`pip freeze
pip freeze > requirements-new.txt
pip list --outdated
# Linux و Mac:
diff requirements.txt requirements-new.txt
# Windows (PowerShell):
Compare-Object (Get-Content requirements.txt) (Get-Content requirements-new.txt)`,
          try: "في venv فيه مكتبة واحدة زي fastapi، شغّل [[pip freeze]] وشوف كام مكتبة طلعت (هي والمكتبات اللي بتعتمد عليها).",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في venv جديد سطّب [[requests==2.32.3]] بس. [[pip freeze]] هيطبع كام سطر؟ وهل [[pip]] نفسه هيبقى فيهم؟`, done: R`طلعوا ٥ سطور: requests ومعاها certifi و charset-normalizer و idna و urllib3، ومفيش pip. ولقيت إن [[pip freeze --all]] بيزوّد سطر [[pip==...]]، وإن [[pip list --format=freeze]] برضه فيه pip (٦ سطور).`, sol: R`**التوقّع:** ٥ سطور، ومن غير pip.

~~~text الناتج (venv جديد فيه requests==2.32.3 بس)
$ source .venv/bin/activate
$ pip freeze
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
requests==2.32.3
urllib3==2.8.1
$ pip freeze | wc -l
5
$ pip freeze --all
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
pip==24.0
requests==2.32.3
urllib3==2.8.1
$ pip list --format=freeze
certifi==2026.11.20
charset-normalizer==3.5.3
idna==3.22
pip==24.0
requests==2.32.3
urllib3==2.8.1
~~~

- كتبت مكتبة واحدة وطلعوا ٥: [[requests]] محتاجة [[certifi]] و [[charset-normalizer]] و [[idna]] و [[urllib3]]، و pip سطّبهم معاها. نسخ الأربعة دول بتبقى أحدث حاجة وقت التسطيب، فأرقامك ممكن تختلف.
- [[pip freeze]] بيخبّي [[pip]] نفسه عن قصد: هو أداة التسطيب مش مكتبة المشروع محتاجها. و [[--all]] بيظهره.
- [[pip list --format=freeze]] نفس الشكل، بس مبيخبّيش حاجة.

**الغلطة الشائعة:** تعمل الملف من [[pip list --format=freeze]] لأن الشكل واحد. سطر [[pip==...]] هيدخل، وأول واحد يسطّب من الملف هيلاقي pip بيغيّر نسخة نفسه وهو شغال.` },
            { lvl: 'سريع', t: R`**قارن:** شغّل [[pip list]] و [[pip freeze]] و [[pip list --outdated]] في نفس الـ venv. كل واحد بينفع لإيه؟`, done: R`كتبت إن [[pip list]] جدول للقراية، و [[pip freeze]] بصيغة [[name==version]] اللي تتحط في ملف، و [[--outdated]] بيطلّع اللي ليه نسخة أحدث بس (ومحتاج نت).`, sol: R`~~~text الناتج على نفس الـ venv
$ source .venv/bin/activate
$ pip list
Package Version
------- -------
idna    3.6
pip     24.0
six     1.16.0
$ pip freeze
idna==3.6
six==1.16.0
$ pip list --outdated
Package Version Latest Type
------- ------- ------ -----
idna    3.6     3.22   wheel
pip     24.0    26.3.1 wheel
six     1.16.0  1.17.0 wheel
~~~

| الأمر | لمين | محتاج نت؟ |
|---|---|---|
| [[pip list]] | لعينك: جدول بكل اللي متسطّب، و pip معاهم | لأ |
| [[pip freeze]] | للملف: [[name==version]]، بيتقري تاني بـ [[pip install -r]] | لأ |
| [[pip list --outdated]] | للصيانة: اللي ليه نسخة أحدث بس، والرقمين جنب بعض | آه، بيسأل PyPI عن كل مكتبة |

عمود [[Type]] بيقول النسخة الجديدة متاحة كـ [[wheel]] (جاهزة) ولا [[sdist]] (كود محتاج يتبني).

**الغلطة الشائعة:** تشوف [[--outdated]] وترقّي كله مرة واحدة. مكتبة رقمها الأول اتغيّر ([[1.x]] لـ [[2.x]]) ممكن تكون كسرت حاجة. رقّي واحدة واحدة وشغّل الاختبارات بين كل واحدة.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حد شغّل [[pip freeze > requirements.txt]] من غير ما يفعّل الـ venv، والملف طلع فيه عشرات المكتبات اللي مالهاش علاقة بالمشروع. صلّح الملف واعرف إزاي تمنعها تاني.`, done: R`فعّلت الـ venv وأعدت الأمر، أو استخدمت [[.venv\Scripts\python -m pip freeze]] من غير تفعيل، والملف بقى فيه مكتبات المشروع بس. وفهمت إن [[python -m pip]] بيبيّن أنهي Python بالظبط.`, sol: R`عندنا مكتبات على مستوى الجهاز، ومشروع في venv:

~~~text المشكلة: من غير تفعيل
$ pip3 freeze > requirements.txt
$ cat requirements.txt
PyYAML==6.0.1
setuptools==68.1.2
wheel==0.42.0
~~~

المشروع محتاج [[idna]] بس، والملف فيه مكتبات النظام، و [[idna]] نفسها **مش موجودة**: [[pip3]] ده بتاع الجهاز، ومش شايف الـ venv خالص.

~~~text التصليح
$ .venv/bin/python -m pip freeze > requirements.txt
$ cat requirements.txt
idna==3.10
~~~

على ويندوز: [[.venv\Scripts\python -m pip freeze > requirements.txt]].

**إزاي تمنعها تاني:**

- اكتب دايمًا [[python -m pip]] بدل [[pip]]. الـ pip بيبقى بتاع الـ python اللي قدامه، ومفيش تخمين.
- أو خلّي pip نفسه يرفض يشتغل بره venv:

~~~text الناتج
$ export PIP_REQUIRE_VIRTUALENV=true
$ pip3 install idna
ERROR: Could not find an activated virtualenv (required).
$ .venv/bin/pip freeze
idna==3.10
~~~

المتغير ده في الـ [[.bashrc]] أو إعدادات ويندوز بيوقف أي [[pip install]] بالغلط على الجهاز كله. جوه أي venv كله شغال عادي.

**الغلطة الشائعة:** تصلّح الملف بإيدك: تمسح السطور اللي «شكلها غريب». هتسيب نسخ المكتبات من الجهاز مش من المشروع. ارجع للمصدر الصح وأعد الأمر.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** عندك [[old.txt]] فيه [[requests==2.31.0]] و [[idna==3.6]] و [[six==1.16.0]]، و [[new.txt]] فيه [[requests==2.32.3]] و [[idna==3.6]] و [[urllib3==2.2.1]]. اكتب [[diff_freeze.py]] بيطبع اللي اتضاف واللي اتشال واللي نسخته اتغيّرت.`, done: R`الناتج ٣ سطور: [[+ urllib3 2.2.1]] و [[- six 1.16.0]] و [[~ requests 2.31.0 -> 2.32.3]]، و idna مش ظاهرة لأنها ماتغيّرتش. واستخدمت dict من [[line.split("==")]] لكل ملف.`, sol: R`~~~text old.txt
requests==2.31.0
idna==3.6
six==1.16.0
~~~

~~~text new.txt
requests==2.32.3
idna==3.6
urllib3==2.2.1
~~~

~~~python diff_freeze.py
import sys
from pathlib import Path

def read(path):
    packages = {}
    for line in Path(path).read_text(encoding="utf-8").splitlines():
        if "==" in line and not line.startswith("#"):
            name, version = line.split("==", 1)
            packages[name.strip().lower()] = version.strip()
    return packages

old, new = read(sys.argv[1]), read(sys.argv[2])
for name in sorted(new.keys() - old.keys()):
    print(f"+ {name} {new[name]}")
for name in sorted(old.keys() - new.keys()):
    print(f"- {name} {old[name]}")
for name in sorted(old.keys() & new.keys()):
    if old[name] != new[name]:
        print(f"~ {name} {old[name]} -> {new[name]}")
~~~

~~~text الناتج: python3 diff_freeze.py old.txt new.txt
+ urllib3 2.2.1
- six 1.16.0
~ requests 2.31.0 -> 2.32.3
~~~

**ليه كده:**

- كل ملف بقى [[dict]]: الاسم مفتاح والنسخة قيمة. فالسؤال «المكتبة دي موجودة في التاني؟» بقى سطر.
- مفاتيح الـ dict بتتعامل زي المجموعات في الرياضة: [[new.keys() - old.keys()]] اللي في الجديد ومش في القديم، و [[&]] اللي في الاتنين.
- [[sorted]] عشان الناتج ثابت: المجموعات مالهاش ترتيب.
- [[lower()]] لأن [[Requests]] و [[requests]] نفس المكتبة عند pip.
- [[idna]] موجودة في الاتنين بنفس النسخة، فمظهرتش. التقرير عن اللي اتغيّر بس.

بتستخدمه قبل وبعد ترقية: [[pip freeze > old.txt]]، ورقّي، و [[pip freeze > new.txt]]، وشوف مكتبات إيه اتحركت مع اللي طلبتها.

**الغلطة الشائعة:** تقارن السطور بـ [[diff]] العادي. هيقولك سطر اتشال وسطر اتضاف لـ requests، وانت اللي تربط بينهم بعينك. الـ dict هو اللي خلّى «اتغيّرت» حالة لوحدها.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اثبت إن [[requirements.txt]] بيبني نفس البيئة: اعمل venv جديد في فولدر مؤقت، سطّب منه، وقارن [[pip freeze]] بتاعه بالملف.`, done: R`[[diff]] (أو [[Compare-Object]]) مطلّعش ولا سطر. ولما جرّبت ملف فيه [[requests]] من غير نسخة، فهمت إن أي حد بيسطّب في يوم تاني ممكن ياخد نسخة تانية، وده سبب [[==]].`, sol: R`~~~text requirements.txt
certifi==2026.2.25
charset-normalizer==3.4.4
idna==3.10
requests==2.32.3
urllib3==2.2.1
~~~

~~~bash check_repro.sh
#!/usr/bin/env bash
# بيثبت إن requirements.txt بيبني نفس البيئة بالظبط
set -euo pipefail
req="$(realpath "$__{1:-requirements.txt}")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

python3 -m venv "$tmp/venv"
"$tmp/venv/bin/python" -m pip install --quiet -r "$req"
"$tmp/venv/bin/python" -m pip freeze > "$tmp/frozen.txt"

if diff <(sort "$req") <(sort "$tmp/frozen.txt"); then
  echo "البيئة بتتبني زي الملف بالظبط"
else
  echo "الملف مش كامل" >&2
  exit 1
fi
~~~

~~~text loose.txt
requests
~~~

~~~text الناتج على أوبونتو 24.04
$ bash check_repro.sh; echo "exit: $?"
البيئة بتتبني زي الملف بالظبط
exit: 0
$ bash check_repro.sh loose.txt; echo "exit: $?"
1c1,5
< requests
---
> certifi==2026.11.20
> charset-normalizer==3.5.3
> idna==3.22
> requests==2.34.2
> urllib3==2.8.1
الملف مش كامل
exit: 1
~~~

في التانية [[<]] السطر اللي في الملف، و [[>]] اللي اتسطّب فعلًا: ٥ مكتبات بنسخ محدش كتبها. النهارده طلعت النسخ دي، وبعد شهر نفس الملف هيبني حاجة تانية.

**ليه كده:**

- [[mktemp -d]] فولدر مؤقت باسم فريد، و [[trap ... EXIT]] بيمسحه مهما حصل، حتى لو pip وقع في النص.
- الـ venv الجديد أهم خطوة: لو جرّبت في الـ venv بتاعك، المكتبة الناقصة من الملف متسطّبة أصلًا عندك فالاختبار ينجح كدب.
- [[diff <(...) <(...)]]: كل [[<( )]] بيخلي ناتج أمر شكله ملف. و [[sort]] في الناحيتين لأن الترتيب مش مهم، المحتوى هو المهم.

على PowerShell المقارنة: [[Compare-Object (Get-Content requirements.txt) (.venv\Scripts\python -m pip freeze)]]، ومبتطبعش حاجة لو متطابقين.

**الغلطة الشائعة:** تنجح على جهازك وتفتكرها خلصت لكل الأنظمة. مكتبات بتجيب حاجات زيادة على ويندوز بس (زي [[colorama]])، فملف معمول بـ [[pip freeze]] على ويندوز ممكن يختلف عن لينكس. شغّل الاختبار على النظام اللي هتنشر عليه.` },
          ],
          deep: {
            why: "requirements فيها [[fastapi]] من غير نسخة: النهارده تسطّب نسخة، وبعد شهر على السيرفر تسطّب أحدث فيها تغيير كاسر. الـ build نفسه بقى مختلف من غير ما تغيّر سطر.",
            how: R`[[pip freeze]] بيطبع كل اللي في الـ venv بـ [[==]]، ومعاها المكتبات اللي اتسحبت كـ dependencies (starlette و pydantic مع fastapi مثلًا).

[[>]] بيحط الناتج في ملف. هنا في ملف جديد عشان تقارنه بالقديم بـ [[diff]] قبل ما تستبدل، بدل ما تدوس على requirements.txt من غير ما تشوف إيه اتغير.

طريقتين للتثبيت: تكتب المكتبات الأساسية بإيدك بـ [[==]] (زي ما مشروع حقيقي كان عامل: [[fastapi==0.115.5]] و [[uvicorn[standard]==0.32.1]] و [[asyncpg==0.30.0]]). أو تستخدم pip-tools: ملف [[requirements.in]] فيه الأساسي، و [[pip-compile]] يطلّع requirements.txt بكل حاجة مثبّتة.

[[pip list --outdated]] بيوريك اللي ليه نسخ أحدث. التحديث قرار: تزوّد النسخة، تشغّل الاختبارات، و commit.`,
            when: "أي مشروع هيشتغل على سيرفر أو عند حد تاني.",
            mistakes: R`[[pip freeze]] من غير venv فيطلع مئات مكتبات النظام. و freeze فيه مكتبات جرّبتها ومش محتاجها (ipython مثلًا) فالـ image تتقل. و freeze على ويندوز فيه مكتبة ويندوز بس (زي pywin32) فالتسطيب يفشل على لينكس: شيلها أو اكتب [[; sys_platform == "win32"]] جنبها. وفي Windows PowerShell 5.1 الـ [[>]] بيكتب الملف UTF-16: pip بيقراه عادي (جربتها)، بس git بيعتبره ملف binary والـ diff بتاعه مش بيتقري، فاعمله من PowerShell 7 أو CMD.`
          },
          teach: R`## المثال بيعمل إيه؟

بيصوّر حالة الـ venv بالظبط (كل مكتبة ونسختها)، ويحفظها في ملف جديد، ويشوف مين ليه نسخة أحدث، وفي الآخر يقارن الملف الجديد بالقديم قبل ما تقرر تستبدل. الناتج من venv فيه requirements.txt بسطرين ([[fastapi==0.115.5]] و [[requests==2.32.3]])، اتجرب في [[docker run --rm python:3.13]] وعلى ويندوز بـ Python 3.14 في PowerShell 7.

---

## ١. [[pip freeze]]

«freeze» يعني «جمّد»: اطبع كل اللي متسطّب بالشكل [[name==version]]، نفس شكل requirements.txt بالظبط:

~~~text الناتج
annotated-types==0.8.0
anyio==4.15.1
certifi==2026.7.22
charset-normalizer==3.5.2
fastapi==0.115.5
idna==3.20
pydantic==2.13.5
pydantic_core==2.46.5
requests==2.32.3
starlette==0.41.3
typing-inspection==0.4.4
typing_extensions==4.16.0
urllib3==2.8.0
~~~

١٣ سطر من مكتبتين: كل الشجرة، بما فيها المكتبات اللي اتسحبت كـ dependencies. ولاحظ إن [[pip]] نفسه مش في اللستة، freeze بيسيبه.

---

## ٢. [[pip freeze > requirements-new.txt]]

[[>]] ده مش من pip، ده من الشيل: «بدل ما تطبع على الشاشة، اكتب في الملف ده» (ولو موجود امسحه واكتب من الأول). الأمر مبيطبعش حاجة، والملف فيه نفس الـ ١٣ سطر.

ليه ملف **جديد** مش requirements.txt على طول؟ عشان تشوف الفرق الأول. لو كتبت فوق القديم مش هتعرف إيه اللي اتغيّر.

---

## ٣. [[pip list --outdated]]

[[--outdated]] يعني «المكتبات اللي ليها نسخة أحدث على PyPI بس»:

~~~text الناتج (ويندوز، أكتوبر 2026)
Package       Version Latest  Type
------------- ------- ------- -----
fastapi       0.115.5 0.142.2 wheel
pydantic_core 2.46.5  2.49.0  wheel
requests      2.32.3  2.34.2  wheel
starlette     0.41.3  1.7.0   wheel
~~~

| العمود | معناه |
|---|---|
| [[Version]] | اللي عندك |
| [[Latest]] | أحدث نسخة على PyPI (الأرقام دي هتختلف يوم ما تجرّب) |
| [[Type]] | [[wheel]] يعني ملف جاهز للتسطيب من غير compile |

لاحظ [[starlette 0.41.3]] و [[1.7.0]]: رقم أول اتغير، وده غالبًا تغيير كاسر. عشان كده التحديث قرار: تغيّر النسخة، تشغّل الاختبارات، وبعدين commit.

---

## ٤. المقارنة

### لينكس وماك: [[diff]]

[[diff]] بيقارن ملفين سطر سطر:

~~~text الناتج: diff requirements.txt requirements-new.txt
0a1,4
> annotated-types==0.8.0
> anyio==4.15.1
> certifi==2026.7.22
> charset-normalizer==3.5.2
1a6,8
> idna==3.20
> pydantic==2.13.5
> pydantic_core==2.46.5
2a10,13
> starlette==0.41.3
...
~~~

إزاي تقراه: [[>]] قدام السطر يعني «موجود في الملف التاني (الجديد) بس»، و [[<]] يعني «في الأول بس». و [[0a1,4]] معناها «بعد سطر 0 في الأول، **a**dd السطور من 1 لـ 4 من التاني». و [[diff]] بيخرج بـ 1 لما الملفين مختلفين و 0 لما يبقوا زي بعض.

### PowerShell: [[Compare-Object]]

~~~powershell
Compare-Object (Get-Content requirements.txt) (Get-Content requirements-new.txt)
~~~

- [[Get-Content]] بيقرا الملف ويرجّعه لستة سطور، والأقواس «نفّذ الأول».
- [[Compare-Object]] بيقارن اللستتين ويطبع السطور المختلفة بس:

~~~text الناتج (أول سطور)
InputObject            SideIndicator
-----------            -------------
annotated-types==0.8.0 =>
anyio==4.15.1          =>
certifi==2026.7.22     =>
~~~

[[=>]] يعني «في التاني (الجديد) بس»، و [[<=]] «في الأول بس».

ليه مش [[diff]] في PowerShell؟ لأن [[diff]] هناك اختصار لـ [[Compare-Object]] نفسه، ولو اديته اسمين ملفات بيقارن **الاسمين** كنصوص:

~~~text الناتج: diff requirements.txt requirements-new.txt في PowerShell
InputObject          SideIndicator
-----------          -------------
requirements-new.txt =>
requirements.txt     <=
~~~

وفي CMD البديل [[fc requirements.txt requirements-new.txt]] (من **file compare**).

---

## الأوامر كلها

| الأمر | بيعمل إيه |
|---|---|
| [[pip freeze]] | كل المكتبات بنسخها بالظبط |
| [[> file]] | الشيل يحط الناتج في ملف |
| [[pip list --outdated]] | اللي ليه نسخة أحدث |
| [[diff]] / [[Compare-Object]] / [[fc]] | الفرق بين القديم والجديد |

## الخلاصة

- [[pip freeze]] بيثبّت **كل** الشجرة، مش اللي كتبته بس، فالسيرفر بيسطّب نفس اللي اتجرّب عندك.
- شغّله **جوه** venv المشروع، وإلا هتلاقي مكتبات ملهاش علاقة.
- اكتب في ملف جديد وقارن، وبعدين استبدل.`,
          lines: [
            R`[[pip freeze]] بيطبع كل مكتبة متسطّبة في الـ venv بصيغة [[name==version]]، ودي نفس صيغة requirements.txt بالظبط. بيطلّع كمان الـ dependencies اللي اتسطّبت لوحدها، فالناتج غالبًا أطول من الملف اللي انت كتبته بإيدك.`,
            R`الـ [[>]] بتاع الشيل بيحوّل الناتج لملف بدل الشاشة. الاسم جديد عن قصد: [[>]] بيمسح الملف لو موجود، فلو كتبت على [[requirements.txt]] على طول هتخسر أي تعليقات أو ترتيب كان فيه قبل ما تقارن.`,
            R`[[--outdated]] بيسأل PyPI ويطبع المكتبات اللي ليها نسخة أحدث من المتسطّبة، والنسخة الحالية والأحدث جنب بعض. محتاج إنترنت، ومش بيحدّث حاجة لوحده: انت اللي تقرر تحدّث إيه وتختبره.`,
            R`[[diff]] بيوريك السطور اللي اتغيّرت بين الملفين: [[<]] قدام سطر موجود في القديم بس، و [[>]] قدام سطر في الجديد بس. كده تشوف مين اتضاف أو اتغيّرت نسخته قبل ما تستبدل الملف القديم وتعمل commit.`,
            R`نفس المقارنة في PowerShell. [[diff]] هناك اختصار لـ Compare-Object، ولو اديته اسمين ملفات بيقارن الاسمين نفسهم مش اللي جواهم، عشان كده Get-Content. وفي CMD: [[fc requirements.txt requirements-new.txt]].`
          ],
          sol: R`في venv نضيف سطّبت فيه [[fastapi]] بس، [[pip freeze]] طلّع ١١ سطر، كلهم بالشكل [[name==version]]: [[fastapi==...]] و [[starlette]] و [[pydantic]] و [[pydantic_core]] و [[anyio]] و [[idna]] و [[typing_extensions]] وغيرهم. الرقم بالظبط بيتغير مع نسخة fastapi، المهم إنه أكتر بكتير من واحد.

ده الفرق بين freeze و requirements اللي كتبتها بإيدك: freeze بيثبّت كل شجرة المكتبات بنسخها الحالية، فلما حد تاني يسطّب ياخد نفس الحاجات بالظبط. ولو لقيت فيه عشرات المكتبات اللي مالهاش علاقة (jupyter وغيره)، يبقى انت شغّلته على Python النظام أو venv قديم مش على venv المشروع.

وعلى ويندوز جربت [[diff req.txt req-new.txt]] في PowerShell: طبع [[req-new.txt =>]] و [[req.txt <=]]، يعني قارن الأسماء بس. بـ [[Compare-Object (Get-Content ...) (Get-Content ...)]] طلّع السطور المختلفة فعلًا.`
        },
        {
          cmd: "externally-managed-environment",
          title: "pip رافض يسطّب على أوبونتو",
          desc: R`على أوبونتو 24.04 (ودبيان 12) [[pip install]] بره venv بيقولك [[error: externally-managed-environment]]. ده مش عطل: Python بتاع النظام بيعتمد عليه apt، و pip ممنوع يلعب فيه.

الحل: مكتبات المشروع في venv. وأدوات الترمنال اللي عايزها في كل حتة (httpie و yt-dlp و ruff) بـ [[pipx]].

على ويندوز مش هتقابل الرسالة دي: Python بتاع python.org مفيهوش الملف اللي بيعمل الحماية دي (اتأكدت على Python 3.14)، فـ pip بره venv بيسطّب على Python بتاع الجهاز كله من غير ما يعترض. ده مش معناه إنه صح: برضه venv لكل مشروع.`,
          example: R`# Linux (and WSL):
pip install requests
# error: externally-managed-environment
sudo apt install python3-venv pipx
python3 -m venv .venv && . .venv/bin/activate && pip install requests
pipx install httpie
pipx ensurepath
pipx list`,
          try: "على سيرفر التجربة (أوبونتو 24.04) جرّب [[pip install requests]] وشوف الرسالة، وبعدين سطّب [[httpie]] بـ pipx وجرّب [[http example.com]].",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** الحماية دي ملف اسمه [[EXTERNALLY-MANAGED]] جنب مكتبة Python القياسية. اطبع مكانها بـ [[python -c "import sysconfig; print(sysconfig.get_path('stdlib'))"]] ودوّر عليه.`, done: R`على ويندوز (Python 3.14 من python.org) وفي [[python:3.12-slim]] الملف مش موجود، فـ pip بيسطّب بره venv عادي. وعلى أوبونتو 24.04 بعد [[apt install python3]] بتلاقيه في [[/usr/lib/python3.12/EXTERNALLY-MANAGED]]، وده اللي بيطلّع الرسالة.`, sol: R`~~~text أوبونتو 24.04
$ python3 -c "import sysconfig; print(sysconfig.get_path('stdlib'))"
/usr/lib/python3.12
$ ls /usr/lib/python3.12/EXTERNALLY-MANAGED
/usr/lib/python3.12/EXTERNALLY-MANAGED
$ head -5 /usr/lib/python3.12/EXTERNALLY-MANAGED
[externally-managed]
Error=To install Python packages system-wide, try apt install
 python3-xyz, where xyz is the package you are trying to
 install.
~~~

~~~text صورة python:3-alpine الرسمية
$ python3 -c "import sysconfig; print(sysconfig.get_path('stdlib'))"
/usr/local/lib/python3.15
$ ls /usr/local/lib/python3.15/EXTERNALLY-MANAGED
ls: /usr/local/lib/python3.15/EXTERNALLY-MANAGED: No such file or directory
~~~

~~~text ويندوز (Python 3.14)
PS> py -c "import sysconfig, pathlib; p = pathlib.Path(sysconfig.get_path('stdlib'), 'EXTERNALLY-MANAGED'); print(p.name, p.exists())"
EXTERNALLY-MANAGED False
~~~

- **stdlib** (standard library) الفولدر اللي فيه [[json]] و [[pathlib]] وباقي اللي جاي مع Python.
- الحماية كلها ملف نص. pip قبل ما يسطّب بره venv بيبص هنا: لقى الملف؟ يطبع اللي مكتوب فيه تحت [[Error=]] ويرفض. ملقاهوش؟ يسطّب.
- أوبونتو و Debian و Homebrew بيحطوه لأن Python عندهم بيديره مدير باكدجات تاني. وفي ويندوز وصور Docker الرسمية Python ده بتاعك لوحدك، فمفيش ملف.

الاسم والفكرة من مواصفة اسمها PEP 668.

**الغلطة الشائعة:** تمسح الملف عشان الرسالة تختفي: [[sudo rm .../EXTERNALLY-MANAGED]]. ده نفس [[--break-system-packages]] بس على طول وعلى كل المستخدمين، وأول تحديث لـ [[python3]] من apt هيرجّعه أصلًا.` },
            { lvl: 'سريع', t: R`**اشرحها:** زميلك عايز يحل الرسالة بـ [[pip install --break-system-packages requests]]. اكتبله ٣ سطور ليه ده غلط وإيه البديل.`, done: R`كتبت إن apt بيعتمد على Python بتاع النظام فممكن مكتبة تكسر أداة نظام، وإن التحديث الجاي من apt ممكن يدوس على اللي سطّبه، وإن البديل venv للمشروع و [[pipx]] للأدوات.`, sol: R`**لزميلك:**

> 1. الـ Python ده بتاع النظام: أدوات في أوبونتو نفسه مكتوبة بيه وبتستخدم مكتباته. لو pip بدّل نسخة مكتبة منهم، الأداة دي ممكن تقع، ومش هيبان إن السبب تسطيبك.
> 2. pip و apt مبيعرفوش عن بعض. نسخة pip بتتقري قبل نسخة apt، وتحديث الجهاز الجاي ممكن يغيّر واحدة ويسيب التانية، وبعدها محدش عارف أنهي نسخة شغالة.
> 3. البديل دقيقة واحدة: للمشروع [[python3 -m venv .venv]] وبعدها [[.venv/bin/pip install requests]]، وللأداة اللي بتشغّلها كأمر [[pipx install اسمها]].

والدليل إن فيه حاجة ممكن تتكسر: مين على الجهاز بيعتمد على مكتبات Python بتاعة النظام؟

~~~text أوبونتو 24.04
$ python3 -m pip install idna 2>&1 | head -4
error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
$ python3 -m pip install --user idna 2>&1 | head -1
error: externally-managed-environment
$ python3 -c "import sys; print([p for p in sys.path if 'packages' in p])"
['/usr/local/lib/python3.12/dist-packages', '/usr/lib/python3/dist-packages']
$ dpkg -S /usr/lib/python3/dist-packages/pkg_resources/__init__.py
python3-pkg-resources: /usr/lib/python3/dist-packages/pkg_resources/__init__.py
$ python3 -m venv .venv && .venv/bin/pip install -q idna && .venv/bin/pip freeze
idna==3.22
~~~

- الترتيب في [[sys.path]] هو المشكلة: [[/usr/local/lib/...]] (مكان pip) **قبل** [[/usr/lib/python3/dist-packages]] (مكان apt). فأي مكتبة تسطّبها بـ pip هتكسب على نسخة النظام عند **كل** برنامج بيستخدم الـ Python ده، مش عندك بس.
- [[dpkg -S]] بيقول الملف ده صاحبه مين: باكدج من apt. أدوات النظام اتجرّبت مع النسخة دي بالذات.

**إمتى [[--break-system-packages]] مقبولة؟** جوه container بيترمي ومفيهوش غير تطبيقك. وحتى هناك الـ venv أنضف (التمرين اللي بعده).

**الغلطة الشائعة:** تفتكر إن [[pip install --user]] بتحلها. زي ما الناتج بيقول، بترفض بنفس الرسالة، لأن مكتبات اليوزر كمان بتدخل قدام مكتبات النظام.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** Dockerfile بيبدأ بـ [[FROM ubuntu:24.04]] وفيه [[RUN apt-get install -y python3-pip]] وبعده [[RUN pip install -r requirements.txt]]، والـ build بيقع. صلّحه من غير [[--break-system-packages]].`, done: R`زوّدت [[python3-venv]] و [[RUN python3 -m venv /opt/venv]] و [[ENV PATH=/opt/venv/bin:$PATH]] قبل سطر pip، والـ build عدّى، و [[docker run ... which python]] بيطبع [[/opt/venv/bin/python]].`, sol: R`الـ Dockerfile البايظ:

~~~dockerfile Dockerfile
FROM ubuntu:24.04
RUN apt-get update && apt-get install -y --no-install-recommends python3-pip
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
~~~

~~~text requirements.txt
idna==3.10
~~~

~~~text docker build -t demo . (آخر الناتج)
#9 [5/5] RUN pip install -r requirements.txt
#9 error: externally-managed-environment
#9
#9 × This environment is externally managed
#9 ╰─> To install Python packages system-wide, try apt install
#9     python3-xyz, where xyz is the package you are trying to
#9     install.
#9
...
ERROR: failed to build: failed to solve: process "/bin/sh -c pip install -r requirements.txt" did not complete successfully: exit code: 1
~~~

(كملت [[apt-get update]] و [[--no-install-recommends]] على سطر التمرين، والوقعة هي هي.)

بعد التصليح:

~~~dockerfile Dockerfile
FROM ubuntu:24.04
RUN apt-get update \
 && apt-get install -y --no-install-recommends python3 python3-venv \
 && rm -rf /var/lib/apt/lists/*

RUN python3 -m venv /opt/venv
ENV PATH=/opt/venv/bin:$PATH

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
~~~

بنيت الصورة بـ [[docker build -t demo .]] وعدّت، وبعدين سألتها:

~~~text الناتج
$ docker run --rm demo which python
/opt/venv/bin/python
$ docker run --rm demo pip freeze
idna==3.10
~~~

**ليه كده:**

- [[python3-venv]] لازم باسمها: على أوبونتو [[python3 -m venv]] من غيرها بيقول [[ensurepip is not available]]. ومعاها مش محتاج [[python3-pip]] خالص، الـ venv فيه pip بتاعه.
- [[ENV PATH=/opt/venv/bin:$PATH]] هو **التفعيل**. كل سطر [[RUN]] بيبدأ shell جديد، فـ [[RUN source .../activate]] بتموت مع آخر سطرها، و [[ENV]] بتفضل لكل السطور اللي بعدها وللـ container نفسه.
- [[/opt/venv]] بره [[/app]]: لو عملت mount لفولدر المشروع على [[/app]] وانت بتطوّر، الـ venv مش هيختفي.
- [[--no-install-recommends]] ومسح لستة apt و [[--no-cache-dir]]: بتصغّر الصورة.

**الغلطة الشائعة:** [[RUN . /opt/venv/bin/activate]] في سطر و [[RUN pip install]] في اللي بعده. الأول ينجح من غير أي أثر، والتاني يقع بنفس الرسالة. والحل الأقصر من ده كله: ابدأ بـ [[FROM python:3.14-slim]]، فيها Python مفيهوش الحماية دي أصلًا. خد أوبونتو لما تكون محتاجه فعلًا.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت [[bootstrap.sh]] لسيرفر أوبونتو جديد: بيسطّب [[python3-venv]] و [[pipx]] لو مش موجودين، ويعمل venv للمشروع، ويسطّب [[requirements.txt]] جواه، ويسطّب أداة واحدة بـ pipx.`, done: R`اتشغّل مرتين ورا بعض في [[docker run --rm -it ubuntu:24.04]] من غير أخطاء (التانية مبتعيدش التسطيب)، ومفيش ولا [[pip install]] بره الـ venv، و [[pipx list]] بيطلّع الأداة.`, sol: R`~~~text requirements.txt
idna==3.10
~~~

~~~bash bootstrap.sh
#!/usr/bin/env bash
# تجهيز سيرفر أوبونتو جديد لمشروع Python. آمن يتشغّل أكتر من مرة
set -euo pipefail

APP_DIR="$(cd "$(dirname "$0")" && pwd)"
TOOL=pycowsay

need=()
for pkg in python3-venv pipx; do
  dpkg-query -W -f='$__{Status}' "$pkg" 2>/dev/null | grep -q "install ok installed" || need+=("$pkg")
done
if [ "$__{#need[@]}" -gt 0 ]; then
  echo "بسطّب: $__{need[*]}"
  sudo=(); [ "$(id -u)" -eq 0 ] || sudo=(sudo)
  "$__{sudo[@]}" apt-get update -qq
  "$__{sudo[@]}" apt-get install -y -qq --no-install-recommends "$__{need[@]}" > /dev/null
else
  echo "باكدجات النظام موجودة"
fi

if [ ! -x "$APP_DIR/.venv/bin/python" ]; then
  echo "بعمل venv"
  python3 -m venv "$APP_DIR/.venv"
fi
"$APP_DIR/.venv/bin/python" -m pip install --quiet -r "$APP_DIR/requirements.txt"

if pipx list --short 2>/dev/null | grep -q "^$TOOL "; then
  echo "$TOOL موجودة"
else
  pipx install "$TOOL"
fi
echo "خلص"
~~~

~~~text الناتج في docker run --rm -it ubuntu:24.04
$ bash bootstrap.sh
بسطّب: python3-venv pipx
debconf: delaying package configuration, since apt-utils is not installed
بعمل venv
creating virtual environment...
creating shared libraries...
upgrading shared libraries...
installing pycowsay...
⚠️  Note: '/root/.local/bin' is not on your PATH environment variable. These
    apps will not be globally accessible until your PATH is updated. Run $__btpipx
    ensurepath$__bt to automatically add it, or manually modify your PATH in your
    shell's config file (i.e. ~/.bashrc).
done! ✨ 🌟 ✨
  installed package pycowsay 0.0.0.2, installed using Python 3.12.3
  These apps are now globally available
    - pycowsay
  These manual pages are now globally available
    - man6/pycowsay.6
خلص
$ bash bootstrap.sh
باكدجات النظام موجودة
pycowsay موجودة
خلص
$ pipx list --short
pycowsay 0.0.0.2
~~~

مفيش ولا [[pip install]] على مستوى الجهاز، والتشغيلة التانية ماعادتش أي تسطيب. والتنبيه بتاع الـ PATH حله [[pipx ensurepath]] وترمنال جديد.

**ليه كده:**

- **«آمن يتشغّل مرتين»** (اسمها idempotent): كل خطوة بتسأل الأول «معمولة؟». فلو النت فصل في النص، شغّله تاني وهيكمّل من مكان ما وقف.
- [[dpkg-query -W -f='$__{Status}']] بتسأل عن حالة الباكدج بالظبط. باكدج اتشال وساب إعداداته [[dpkg -l]] لسه بيعرضه، والحالة الكاملة مبتتخدعش.
- [[need=()]] لستة bash: بنجمع الناقص وننادي apt مرة واحدة، ولو مفيش ناقص مش بنعمل [[apt-get update]] أصلًا.
- [[sudo]] بيتحط بس لو انت مش root، فالسكربت شغال على السيرفر وجوه container مفيهوش [[sudo]].
- مفيش [[pip install]] بره الـ venv: مكتبات المشروع في [[.venv]]، والأداة في venv خاص بيها عند pipx.

**الغلطة الشائعة:** [[pip install -r requirements.txt]] في السكربت من غير مسار، وانت مجرّبه والـ venv متفعّل عندك. على السيرفر الجديد مفيش تفعيل، فهيقع بالرسالة بتاعة الدرس. وغلطة تانية: تنسى [[DEBIAN_FRONTEND=noninteractive]] مع باكدجات بتسأل أسئلة، فالسكربت يقف يستنى.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** على أوبونتو بعد [[sudo apt install pipx]]، شغّل [[pipx environment]] و [[pipx list]] بعد ما تسطّب أداة. الأداة اتحطت فين، والأمر نفسه فين؟`, done: R`لقيت إن كل أداة ليها venv لوحدها تحت [[PIPX_HOME]] (غالبًا [[~/.local/share/pipx/venvs]])، وإن الأمر نفسه لينك في [[PIPX_BIN_DIR]] ([[~/.local/bin]])، فلو [[pipx ensurepath]] ماتعملش الأمر مش هيتلاقي. وكتبت الفرق بينها وبين [[pip install --user]] (كله في مكان واحد ويدوس على بعض).`, sol: R`~~~text الناتج على أوبونتو 24.04 (بعد تسطيب pipx من apt)
$ pipx install pycowsay 2>&1 | head -4
creating virtual environment...
creating shared libraries...
upgrading shared libraries...
installing pycowsay...
$ pipx environment | grep -E "^PIPX_(HOME|BIN_DIR)=/"
PIPX_HOME=/home/sara/.local/share/pipx
PIPX_BIN_DIR=/home/sara/.local/bin
$ pipx list
venvs are in /home/sara/.local/share/pipx/venvs
apps are exposed on your $PATH at /home/sara/.local/bin
manual pages are exposed at /home/sara/.local/share/man
   package pycowsay 0.0.0.2, installed using Python 3.12.3
    - pycowsay
    - man6/pycowsay.6
$ readlink ~/.local/bin/pycowsay
/home/sara/.local/share/pipx/venvs/pycowsay/bin/pycowsay
$ command -v pycowsay || echo "الشيل مش لاقيها"
الشيل مش لاقيها
$ export PATH="$HOME/.local/bin:$PATH"
$ command -v pycowsay
/home/sara/.local/bin/pycowsay
$ pipx install requests 2>&1 | tail -4
No apps associated with package requests. Try again with '--include-deps' to
include apps of dependent packages, which are listed above. If you are
attempting to install a library, pipx should not be used. Consider using pip
or a similar tool instead.
~~~

- كل أداة ليها **venv لوحدها** تحت [[venvs]]: مكتباتها مبتلمسش مكتبات أداة تانية ولا النظام.
- الأمر نفسه في [[~/.local/bin]] **لينك** لملف جوه الـ venv ده. فلما تكتب اسم الأداة، الشيل بيلاقي اللينك، واللينك بيشغّلها بالـ Python بتاع الـ venv بتاعها.
- لو [[~/.local/bin]] مش في الـ PATH الأداة متسطّبة والشيل مش لاقيها (متتخدعش بجملة [[exposed on your $PATH]]، pipx بيكتبها في الحالتين). [[pipx ensurepath]] بيضيف السطر في [[.bashrc]]، ومحتاج ترمنال جديد بعدها.

| | [[pipx install]] | [[pip install --user]] |
|---|---|---|
| المكتبات فين | فولدر لكل أداة | فولدر واحد للكل: [[~/.local/lib/python3.12/site-packages]] |
| أداتين محتاجين نسختين مختلفين من مكتبة | كل واحدة ونسختها | آخر واحدة بتكسب والتانية ممكن تقع |
| الشيل النضيف | [[pipx uninstall]] بتمسح الفولدر كله | بتسيب المكتبات اللي جت معاها |
| على أوبونتو 24.04 | شغال | مرفوض بنفس رسالة الدرس |

**الغلطة الشائعة:** تسطّب **مكتبة** بـ pipx: [[pipx install requests]]. بيرفض زي آخر ناتج فوق، لأن pipx للأدوات اللي بتتكتب في الترمنال. المكتبة اللي هتعملها [[import]] مكانها venv المشروع.` },
          ],
          deep: {
            why: "أول مرة على سيرفر جديد: [[pip install]] ويطلع error طويل. واللي بيقرا أول نتيجة في جوجل بيعمل [[--break-system-packages]] ويكسر حاجات في النظام بعد شهر.",
            how: R`ده PEP 668: التوزيعة بتحط ملف اسمه [[EXTERNALLY-MANAGED]] جنب Python بتاع النظام، و pip لما يشوفه بيرفض يسطّب بره venv. السبب إن أدوات في النظام مكتوبة بـ Python ومعتمدة على نسخ معيّنة جاية من apt، و pip لو غيّرها ممكن يكسرها.

التلات حلول الصح:

مكتبات لمشروع: venv، ودي الحالة الأغلب.

أداة ترمنال: [[pipx install httpie]] بيعمل venv مخصوص للأداة دي بس، وبيحط الأمر في [[~/.local/bin]]. [[pipx ensurepath]] بيضيف الفولدر ده للـ PATH (افتح ترمنال جديد بعدها). و [[pipx upgrade-all]] يحدّث الكل.

مكتبة لسكربت نظام: من apt، زي [[sudo apt install python3-requests]].

وفي Docker: صورة [[python:3.12-slim]] مش متأثرة لأن Python فيها مش من apt. بس لو بتبني على [[ubuntu:24.04]] وتسطّب Python من apt، هتقابل نفس الرسالة جوه الـ Dockerfile.`,
            when: "على أي أوبونتو 24.04 أو دبيان 12 أو أحدث، أول ما pip يرفض بره venv: مكتبة لمشروع يبقى venv، وأداة ترمنال يبقى pipx، ومكتبة لسكربت نظام يبقى apt. مش هتحتاج ده على ويندوز ولا جوه صورة [[python:3.12-slim]] في Docker، لأن Python هناك مش من apt.",
            mistakes: "[[sudo pip install]]: بيكتب فوق مكتبات apt ويكسر أدوات النظام. و [[--break-system-packages]] على سيرفر إنتاج، الاسم نفسه بيقولك هيعمل إيه."
          },
          teach: R`## المثال بيعمل إيه؟

بيوريك الرسالة، وبعدين الحلّين الصح: venv لمكتبات مشروع، و pipx لأداة ترمنال. كله اتشغّل على أوبونتو 24.04 نضيف في [[docker run --rm ubuntu:24.04]] (Python 3.12.3 من apt)، فالناتج اللي تحت هو اللي هتشوفه على أي سيرفر أوبونتو جديد.

---

## ١. [[pip install requests]] بره venv

~~~text الناتج (مختصر)
error: externally-managed-environment

× This environment is externally managed
╰─> To install Python packages system-wide, try apt install
    python3-xyz, where xyz is the package you are trying to
    install.

    If you wish to install a non-Debian-packaged Python package,
    create a virtual environment using python3 -m venv path/to/venv.
    ...
    If you wish to install a non-Debian packaged Python application,
    it may be easiest to use pipx install xyz, which will manage a
    virtual environment for you. Make sure you have pipx installed.
...
hint: See PEP 668 for the detailed specification.
~~~

والـ exit code كان 1. الرسالة نفسها فيها الحلول التلاتة بالترتيب: apt، أو venv، أو pipx.

### مين اللي رفض؟

[[externally managed]] يعني «Python ده حد تاني مسؤول عنه»، والحد ده هو apt. التوزيعة حاطة ملف اسمه [[EXTERNALLY-MANAGED]] جنب مكتبات Python بتاع النظام:

~~~bash
head -3 /usr/lib/python3.12/EXTERNALLY-MANAGED
~~~

~~~text الناتج
[externally-managed]
Error=To install Python packages system-wide, try apt install
 python3-xyz, where xyz is the package you are trying to
~~~

pip قبل ما يسطّب بيدوّر على الملف ده، ولو لقاه بيطبع اللي مكتوب بعد [[Error=]] ويقف. ده اللي اسمه PEP 668 (PEP = **Python Enhancement Proposal**، يعني اقتراح رسمي اتقبل وبقى قاعدة).

> جربت أدوّر على نفس الملف في Python بتاع ويندوز (3.14) وفي صورة [[python:3.13]] الرسمية: مش موجود في الاتنين، عشان كده pip هناك مبيعترضش.

---

## ٢. [[sudo apt install python3-venv pipx]]

- [[sudo]]: نفّذ كـ root، لأن تسطيب حاجة للنظام كله محتاج صلاحيات.
- [[apt install]]: مدير الباكدجات بتاع أوبونتو.
- [[python3-venv]]: موديول [[venv]] نفسه (أوبونتو بيفصله عن Python). من غيره [[python3 -m venv]] بيقول [[ensurepip is not available]].
- [[pipx]]: الأداة اللي هنستخدمها في الحل التالت.

---

## ٣. venv في سطر واحد

~~~bash
python3 -m venv .venv && . .venv/bin/activate && pip install requests
~~~

٣ أوامر مربوطين بـ [[&&]]، يعني «كمّل للي بعده **بس لو** اللي قبله نجح». و [[.]] لوحدها هي [[source]]. جوه الـ venv مفيش ملف [[EXTERNALLY-MANAGED]]، فـ pip سطّب عادي، و [[import requests]] اشتغل وطبع [[2.34.2]].

---

## ٤. pipx لأداة ترمنال

### [[pipx install httpie]]

pipx بيعمل venv **لوحده للأداة دي بس**، ويسطّبها فيه، ويحط أوامرها في [[~/.local/bin]]:

~~~text الناتج
  installed package httpie 3.2.4, installed using Python 3.12.3
  These apps are now globally available
    - http
    - httpie
    - https
⚠️  Note: '/root/.local/bin' is not on your PATH environment variable. These
    apps will not be globally accessible until your PATH is updated. Run $__btpipx
    ensurepath$__bt to automatically add it, ...
done! ✨ 🌟 ✨
~~~

الباكدج اسمها [[httpie]] بس الأوامر اللي جواها [[http]] و [[https]]. والتحذير بيقولك إن الفولدر لسه مش في الـ PATH.

### [[pipx ensurepath]]

~~~text الناتج
Success! Added /root/.local/bin to the PATH environment variable.
...
You will need to open a new terminal or re-login for the PATH changes to take
effect.
~~~

بيضيف سطر في آخر [[~/.bashrc]]:

~~~text آخر ~/.bashrc
# Created by $__btpipx$__bt on 2026-10-06 17:45:02
export PATH="$PATH:/root/.local/bin"
~~~

يعني «الـ PATH القديم وبعده [[~/.local/bin]]». و [[.bashrc]] بيتقري لما تفتح ترمنال جديد، عشان كده لازم تفتح واحد.

### [[pipx list]]

~~~text الناتج
venvs are in /root/.local/share/pipx/venvs
apps are exposed on your $PATH at /root/.local/bin
manual pages are exposed at /root/.local/share/man
   package httpie 3.2.4, installed using Python 3.12.3
    - http
    - httpie
    - https
~~~

كل أداة ليها فولدر في [[~/.local/share/pipx/venvs]]، فمكتبات httpie مش هتلمس مكتبات أداة تانية ولا مكتبات النظام.

---

## مين يروح فين

| عايز إيه | الحل | ليه |
|---|---|---|
| مكتبات لمشروعك | venv | كل مشروع ونسخه |
| أداة تكتبها في الترمنال من أي حتة | [[pipx install]] | venv لوحدها وأمر في الـ PATH |
| مكتبة لسكربت نظام | [[sudo apt install python3-xyz]] | apt هو المسؤول عن Python ده |
| [[--break-system-packages]] | لأ | بيكسر أدوات النظام اللي معتمدة على نسخ apt |

## الخلاصة

- الرسالة دي **حماية** مش عطل، والملف [[EXTERNALLY-MANAGED]] هو اللي بيشغّلها.
- مكتبة لمشروع = venv. أداة = pipx. ومتعملش [[sudo pip install]].
- بعد [[pipx ensurepath]] افتح ترمنال جديد.`,
          lines: [
            R`بره أي venv على أوبونتو 24.04 (أو دبيان 12)، pip بيرفض ويطبع [[error: externally-managed-environment]]. ده مقصود: Python بتاع النظام apt هو اللي بيديره، و pip لو غيّر مكتباته ممكن يكسر أدوات في النظام معتمدة عليها.`,
            R`بيسطّب من apt حاجتين: [[python3-venv]] (من غيره [[python3 -m venv]] بيقع وبيقولك ensurepip مش موجود) و [[pipx]]. و [[sudo]] لازم لأن apt بيسطّب على مستوى الجهاز كله.`,
            R`الحل لمكتبات المشروع في سطر واحد: اعمل venv، وفعّله بـ [[.]] (هي نفسها [[source]] بس بتشتغل في أي shell)، وسطّب جواه. و [[&&]] معناها «كمّل بس لو اللي قبله نجح»، فلو عمل الـ venv فشل مش هيحاول يسطّب بره.`,
            R`للأدوات اللي بتشغّلها كأوامر في الترمنال (هنا [[httpie]] اللي بيدّيك أمر [[http]]): [[pipx]] بيعمل venv مخصوص للأداة دي لوحدها ويحط أمرها في [[~/.local/bin]]. كده مكتباتها مبتتلخبطش مع النظام ولا مع مشاريعك.`,
            R`بيضيف [[~/.local/bin]] للـ PATH في ملف إعدادات الشيل (زي [[~/.bashrc]])، عشان تكتب [[http]] من أي مكان. التغيير بيظهر في ترمنال جديد، فلو لسه [[command not found]] افتح واحد جديد.`,
            R`[[pipx list]] بيطبع كل أداة متسطّبة بـ pipx ونسختها والأوامر اللي جت معاها. مفيد تعرف الأداة اتسطّبت باسم أمر إيه، لأن اسم الأمر ساعات مختلف عن اسم المكتبة (httpie أمرها [[http]]).`
          ],
          sol: R`على أوبونتو 24.04 [[pip install requests]] بيرفض ويطلّع:

[[error: externally-managed-environment]]
[[× This environment is externally managed]]
[[╰─> To install Python packages system-wide, try apt install python3-xyz ...]]

وكمل بيقترح venv أو pipx. ده مش bug: أوبونتو بيحمي Python بتاع النظام من إنك تكسر أدوات زي apt. (جربتها على python3.12 بتاع أوبونتو 24.04 وطلعت نفس الرسالة بالظبط. ولو pip نفسه مش متسطب، سطّبه الأول بـ [[sudo apt install python3-pip]].)

بعد [[pipx install httpie]] و [[pipx ensurepath]] (وافتح ترمنال جديد)، [[pipx list]] طبع [[package httpie 3.2.4, installed using Python 3.12.3]] والأوامر [[http]] و [[httpie]] و [[https]]. و [[http example.com]] طبع [[HTTP/1.1 200 OK]] والـ headers ملونة وبعدها الـ HTML. لو طلع [[http: command not found]] يبقى الـ PATH لسه ما اتحدّثش. والغلط اللي متعملوش: [[--break-system-packages]] أو [[sudo pip install]].`
        }
      ]
    },
    {
      t: "Python كأداة",
      l: 1,
      n: "سيرفر static في ثانية، وموديولات جاهزة بتشتغل كأوامر",
      projects: [
        { lvl: 'صغير', t: R`شارك فولدر على شبكة البيت`, what: R`سكربت بياخد فولدر، ويطبع عنوان الجهاز على الشبكة (من [[socket]])، ويشغّل [[http.server]] على الفولدر ده بس، عشان تفتحه من الموبايل.`, done: R`الموبايل على نفس الواي فاي بيفتح اللستة وبينزّل ملف، و [[Ctrl+C]] بيقفل السيرفر من غير traceback، والفولدر اللي فوق مش ظاهر.`, sol: R`**هتشوف إيه:** أمر واحد بفولدر، يطبعلك العنوان اللي تكتبه في الموبايل، والموبايل يفتح اللستة وينزّل الملفات.

~~~python share.py
"""share.py FOLDER [PORT]: شارك فولدر على نفس الواي فاي"""
import socket
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

def lan_ip():
    """عنوان الجهاز على الشبكة. مفيش بيانات بتتبعت فعلًا."""
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        try:
            s.connect(("192.0.2.1", 80))
            return s.getsockname()[0]
        except OSError:
            return "127.0.0.1"

def main(argv: list[str]) -> int:
    if len(argv) not in (1, 2) or not Path(argv[0]).is_dir():
        print("usage: share.py FOLDER [PORT]", file=sys.stderr)
        return 2
    folder = Path(argv[0]).resolve()
    port = int(argv[1]) if len(argv) == 2 else 8000
    hidden = [p.name for p in folder.iterdir() if p.name.startswith(".")]
    if hidden:
        print(f"خد بالك، دول كمان هيبانوا: {', '.join(sorted(hidden))}")
    try:
        server = ThreadingHTTPServer(("0.0.0.0", port), partial(SimpleHTTPRequestHandler, directory=folder))
    except OSError as e:
        print(f"البورت {port}: {e.strerror}", file=sys.stderr)
        return 1
    print(f"بشارك {folder}")
    print(f"افتح من الموبايل: http://{lan_ip()}:{port}   (Ctrl+C للقفل)")
    with server:
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nاتقفل")
    return 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
~~~

الترمنال الأول شغّلت فيه [[python3 share.py share]]. ومن ترمنال تاني ([[curl]] هنا مكان الموبايل، وبيعمل نفس طلباته):

~~~text ترمنال تاني (أوبونتو 24.04)
$ ip="$(hostname -i)"
$ curl -s "http://$ip:8000/" | grep "<li>"
<li><a href=".env">.env</a></li>
<li><a href="photos/">photos/</a></li>
$ curl -s "http://$ip:8000/photos/a.txt"
صورة
$ curl -s -o /dev/null -w '%{http_code}\n' --path-as-is "http://$ip:8000/../secret.txt"
404
~~~

~~~text الترمنال الأول، لحد ما دوست Ctrl+C
خد بالك، دول كمان هيبانوا: .env
بشارك /home/sara/lab/share
افتح من الموبايل: http://192.168.1.20:8000   (Ctrl+C للقفل)
192.168.1.20 - - [24/Dec/2026 18:04:19] "GET / HTTP/1.1" 200 -
192.168.1.20 - - [24/Dec/2026 18:04:19] "GET /photos/a.txt HTTP/1.1" 200 -
192.168.1.20 - - [24/Dec/2026 18:04:19] code 404, message File not found
192.168.1.20 - - [24/Dec/2026 18:04:19] "GET /../secret.txt HTTP/1.1" 404 -

اتقفل
~~~

(بدّلت عنوان الـ container بعنوان بيت عادي. كل طلب ليه سطر، فتعرف مين فتح إيه.)

**الشرح حتة حتة:**

- [[lan_ip]]: الجهاز ليه كذا عنوان، والمطلوب اللي الشبكة شايفاه. بنسأل النظام «لو هبعت لبره، هتستخدم أنهي عنوان؟». مع UDP ([[SOCK_DGRAM]]) الـ [[connect]] مبيبعتش حاجة، بيختار الطريق بس. و [[192.0.2.1]] عنوان محجوز للأمثلة.
- [["0.0.0.0"]] يعني اسمع على كل الكروت، وده المطلوب هنا بالذات. وعكسه [[127.0.0.1]] للجهاز نفسه بس.
- [[partial(SimpleHTTPRequestHandler, directory=folder)]]: السيرفر بيعمل handler جديد لكل طلب وبيحتاج class يناديه، و [[partial]] بتثبّت الفولدر من غير ما تكتب class.
- [[/../secret.txt]] رجع [[404]]: الـ handler بيشيل [[..]] قبل ما يفتح الملف، فاللي فوق الفولدر مش متشاف.
- [[KeyboardInterrupt]] متمسوك، فـ Ctrl+C بيقفل بكلمة مش بـ traceback.

**غلطات بتحصل هنا:**

- الموبايل مش بيفتح والجهاز فاتح: على ويندوز الـ firewall بيسأل أول مرة، ولازم توافق على Private networks. وراوترات كتير فيها «guest network» بتعزل الأجهزة عن بعض.
- تشارك الـ home أو فولدر مشروع. أي حد على الشبكة يقدر يقرا كله من غير باسورد، فاعمل فولدر للمشاركة وحط فيه اللي عايزه.` },
        { lvl: 'صغير', t: R`[[pretty]]: JSON مقروء من أي حتة`, what: R`دالة في الـ profile بتاعك (PowerShell أو bash) اسمها [[pretty]] بتاخد ملف أو [[stdin]] وتعدّيه على [[python -m json.tool --sort-keys --no-ensure-ascii]].`, done: R`[[pretty data.json]] و [[curl ... | pretty]] الاتنين بيطبعوا JSON متنسّق والعربي ظاهر، وملف JSON بايظ بيطبع رسالة الخطأ برقم السطر.`, sol: R`**هتشوف إيه:** تكتب [[pretty data.json]] أو تحط [[| pretty]] بعد أي أمر، فيطلع JSON مترتب والعربي مقروء.

في [[~/.bashrc]]:

~~~bash pretty.sh
pretty() {
  python3 -m json.tool --sort-keys --no-ensure-ascii "$__{1:--}"
}
~~~

~~~text الناتج على أوبونتو 24.04
$ source pretty.sh
$ cat data.json; echo
{"name":"\u0633\u0627\u0631\u0629","tags":["a","b"],"age":29}
$ pretty data.json
{
    "age": 29,
    "name": "سارة",
    "tags": [
        "a",
        "b"
    ]
}
$ cat data.json | pretty
{
    "age": 29,
    "name": "سارة",
    "tags": [
        "a",
        "b"
    ]
}
$ pretty bad.json; echo "exit: $?"
Expecting value: line 2 column 8 (char 21)
exit: 1
~~~

في الـ profile بتاع PowerShell (افتحه بـ [[code $PROFILE]]):

~~~powershell pretty.ps1
function pretty {
    param([string]$Path)
    if ($Path) { py -X utf8 -m json.tool --sort-keys --no-ensure-ascii $Path }
    else { $input | py -X utf8 -m json.tool --sort-keys --no-ensure-ascii }
}
~~~

~~~text الناتج في PowerShell 7
PS> . .\pretty.ps1
PS> pretty data.json
{
    "age": 29,
    "name": "سارة",
    "tags": [
        "a",
        "b"
    ]
}
PS> Get-Content data.json | pretty
{
    "age": 29,
    "name": "سارة",
    "tags": [
        "a",
        "b"
    ]
}
~~~

**الشرح حتة حتة:**

- [[json.tool]] موديول جاي مع Python، فالدالة شغالة على أي سيرفر من غير ما تسطّب [[jq]].
- [["$__{1:--}"]]: أول argument، ولو مش موجود [[-]]. و [[json.tool]] بيفهم [[-]] على إنها stdin. دالة واحدة للحالتين.
- [[--no-ensure-ascii]] هي اللي رجّعت [[\u0633\u0627...]] لـ «سارة». من غيرها أي حرف مش إنجليزي بيتكتب رموز.
- [[--sort-keys]] بترتب المفاتيح أبجدي، فملفين من نفس الـ API يتقارنوا بـ [[diff]] من غير فروق وهمية.
- في PowerShell [[$input]] اللي جاي من الـ pipe. و [[-X utf8]] عشان العربي ميتبهدلش مع Python أقدم من 3.15.

الملف البايظ: الرسالة فيها السطر والعمود، والـ exit code مش صفر، فتنفع كفحص في سكربت.

**غلطات بتحصل هنا:** تعمل [[pretty data.json > data.json]]. الشيل بيفضّي الملف **قبل** ما Python يقراه، فتخسر الملف. اكتب لاسم تاني وبعدين انقله، أو [[python3 -m json.tool data.json data.json]] اللي بيقرا الأول ويكتب بعدين.` },
        { lvl: 'متوسط', t: R`سيرفر dev لتطبيق SPA`, what: R`[[spa_server.py]] مبني على [[SimpleHTTPRequestHandler]]: أي مسار مش ملف موجود يرجّع [[index.html]] (عشان روابط React/Vue)، و [[Cache-Control: no-store]] على كل حاجة، و [[--port]] و [[--dir]] بـ argparse.`, done: R`[[/about]] و [[/users/5]] بيرجّعوا [[index.html]] بـ ٢٠٠، و [[/app.js]] بيرجّع الملف نفسه، و [[/missing.png]] (امتداد ملف) بيرجّع ٤٠٤ مش index.`, sol: R`**هتشوف إيه:** سيرفر تطوير بيفهم روابط React و Vue: [[/about]] و [[/users/5]] بيفتحوا التطبيق، والملف الناقص لسه 404.

~~~python spa_server.py
"""سيرفر تطوير لتطبيقات SPA"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

class SPAHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.path.split("?")[0].split("#")[0]
        on_disk = Path(self.translate_path(path))
        if not on_disk.exists() and not Path(path).suffix:
            self.path = "/index.html"
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=5173)
    parser.add_argument("--dir", type=Path, default=Path("dist"))
    args = parser.parse_args()
    if not (args.dir / "index.html").is_file():
        parser.error(f"مفيش index.html في {args.dir}")

    with ThreadingHTTPServer(("127.0.0.1", args.port), partial(SPAHandler, directory=args.dir)) as server:
        print(f"http://127.0.0.1:{args.port}")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            print("\nاتقفل")

if __name__ == "__main__":
    main()
~~~

~~~html dist/index.html
<!doctype html>
<div id="app"></div>
<script src="/app.js"></script>
~~~

~~~js dist/app.js
document.getElementById("app").textContent = "الصفحة: " + location.pathname;
~~~

~~~text الناتج على أوبونتو 24.04
$ python3 spa_server.py > server.log 2>&1 &
$ sleep 1
$ for p in / /about "/users/5?tab=orders" /app.js /missing.png; do
  curl -s -o /dev/null -w "$p  %{http_code}  %{content_type}\n" "http://127.0.0.1:5173$p"
done
/  200  text/html
/about  200  text/html
/users/5?tab=orders  200  text/html
/app.js  200  text/javascript
/missing.png  404  text/html;charset=utf-8
$ curl -s http://127.0.0.1:5173/about | head -2
<!doctype html>
<div id="app"></div>
$ curl -sI http://127.0.0.1:5173/users/5 | grep -E "HTTP|Cache"
HTTP/1.0 200 OK
Server: SimpleHTTP/0.6 Python/3.12.3
Cache-Control: no-store
$ kill %1
$ python3 spa_server.py --dir nope; echo "exit: $?"
usage: spa_server.py [-h] [--port PORT] [--dir DIR]
spa_server.py: error: مفيش index.html في nope
exit: 2
~~~

**المشكلة اللي بيحلها:** في SPA فيه ملف HTML واحد، والمسارات زي [[/about]] شغل JavaScript جوه المتصفح. طول ما بتضغط على لينكات مفيش مشكلة. أول ما تعمل refresh على [[/about]] المتصفح يطلبه من السيرفر، ومفيش ملف بالاسم ده، فـ 404.

**الشرح حتة حتة:**

- [[send_head]] هي اللي بتفتح الملف وتبعت الهيدرز، وبتتنادى مع GET ومع HEAD. عدّلناها هي بدل [[do_GET]] فالاتنين اتظبطوا (آخر [[curl -I]] بيبعت HEAD).
- [[translate_path]] من السيرفر نفسه: بتحوّل المسار لمكان على الديسك وبتشيل [[..]].
- الشرط: **مش موجود، ومالوش امتداد**. [[/missing.png]] ليه امتداد يبقى المفروض ملف، والصح 404. لو رجّعت HTML مكان صورة أو ملف JS هتشوف خطأ محيّر زي [[Unexpected token '<']].
- [[no-store]] عشان كل refresh يجيب آخر نسخة.
- [[parser.error]] بيطبع الـ usage ويخرج بـ ٢: أحسن من سيرفر شغال وكل حاجة فيه 404.

**غلطات بتحصل هنا:** تنسى الـ query: [[/users/5?tab=a.b]] فيها نقطة، ولو فحصت [[self.path]] كله هتفتكرها امتداد. ومسار فيه نقطة فعلًا زي [[/users/sara.ali]] هيرجع 404 هنا، وده عيب معروف في القاعدة البسيطة دي. وللـ production الشغلانة دي سطر في nginx: [[try_files $uri /index.html]].` },
        { lvl: 'متوسط', t: R`[[python -m notes]]`, what: R`حزمة [[notes]] فيها [[__main__.py]]: [[python -m notes add "..."]] و [[python -m notes list]] و [[python -m notes done 3]]، والملاحظات في ملف JSON في فولدر اليوزر. من درس [[python -m]].`, done: R`الأوامر التلاتة شغالة من أي فولدر طالما الحزمة في المسار، والملف بيتعمل أول مرة لوحده، ورقم مش موجود بيطبع خطأ ويخرج بـ ١.`, sol: R`**هتشوف إيه:** أداة ملاحظات بتلات أوامر، بتتشغّل بـ [[python -m notes]]، والبيانات في ملف JSON في الـ home.

~~~text الملفات
notes/
├── __init__.py     فاضي: بيقول إن الفولدر حزمة
├── __main__.py     اللي python -m بيشغّله: argv والطباعة
└── store.py        القراية والكتابة والمنطق
~~~

~~~python notes/__init__.py
~~~

~~~python notes/store.py
import json
import os
from pathlib import Path

def path():
    return Path(os.environ.get("NOTES_FILE") or Path.home() / ".notes.json")

def load():
    try:
        return json.loads(path().read_text(encoding="utf-8"))
    except FileNotFoundError:
        return []

def save(notes):
    target = path()
    tmp = target.with_suffix(".tmp")
    tmp.write_text(json.dumps(notes, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, target)

def add(text):
    notes = load()
    note = {"id": max((n["id"] for n in notes), default=0) + 1, "text": text, "done": False}
    save(notes + [note])
    return note

def done(note_id):
    notes = load()
    for note in notes:
        if note["id"] == note_id:
            note["done"] = True
            save(notes)
            return note
    raise KeyError(note_id)
~~~

~~~python notes/__main__.py
import json
import sys

from notes import store

USAGE = """usage: python -m notes add TEXT
       python -m notes list
       python -m notes done ID"""

def main(argv: list[str]) -> int:
    try:
        match argv:
            case ["add", *words] if words:
                print("اتضافت", store.add(" ".join(words))["id"])
            case ["list"]:
                for n in store.load():
                    print(f"{n['id']:>3} [{'x' if n['done'] else ' '}] {n['text']}")
            case ["done", number] if number.isdecimal():
                print("خلصت:", store.done(int(number))["text"])
            case _:
                print(USAGE, file=sys.stderr)
                return 2
    except KeyError as e:
        print(f"مفيش ملاحظة رقم {e}", file=sys.stderr)
        return 1
    except json.JSONDecodeError as e:
        print(f"{store.path()} بايظ: {e}. مش هكتب فوقه", file=sys.stderr)
        return 1
    return 0

sys.exit(main(sys.argv[1:]))
~~~

~~~text الناتج على أوبونتو 24.04
$ python3 -m notes add اشتري قهوة
اتضافت 1
$ python3 -m notes add راجع العقد
اتضافت 2
$ python3 -m notes done 1
خلصت: اشتري قهوة
$ python3 -m notes list
  1 [x] اشتري قهوة
  2 [ ] راجع العقد
$ python3 -m notes done 9; echo "exit: $?"
مفيش ملاحظة رقم 9
exit: 1
$ python3 -m notes; echo "exit: $?"
usage: python -m notes add TEXT
       python -m notes list
       python -m notes done ID
exit: 2
$ cat ~/.notes.json; echo
[
  {
    "id": 1,
    "text": "اشتري قهوة",
    "done": true
  },
  {
    "id": 2,
    "text": "راجع العقد",
    "done": false
  }
]
$ cd /tmp && python3 -m notes list
/usr/bin/python3: No module named notes
$ cd /tmp && PYTHONPATH=/home/sara/lab python3 -m notes list
  1 [x] اشتري قهوة
  2 [ ] راجع العقد
~~~

آخر سطرين: من فولدر تاني Python مش لاقي الحزمة، إلا لو مكانها في [[PYTHONPATH]] أو متسطّبة بـ pip (درس «[project.scripts] و pipx»).

**الشرح حتة حتة:**

- [[-m notes]] بيدوّر على حزمة اسمها [[notes]] ويشغّل [[__main__.py]] اللي جواها.
- [[from notes import store]] بالاسم الكامل، وشغالة لأن [[-m]] بيحط الفولدر الحالي في أماكن البحث.
- [[match argv]] (من 3.10): بيقارن شكل اللستة. [[["add", *words] if words]] = أول كلمة [[add]] وبعدها كلمة على الأقل. و [[case _]] أي حاجة تانية.
- [[os.replace(tmp, target)]]: بنكتب ملف جديد كامل وبعدين نبدّله بالقديم في خطوة واحدة. لو الجهاز فصل وانت بتكتب، القديم لسه سليم.
- الرقم [[max(id) + 1]] مش [[len + 1]]: لو زوّدت بعدين أمر مسح، [[len]] هيدّي رقم مستخدم قبل كده.
- ملف JSON بايظ: بنقف ومنكتبش. من غير الـ [[except]] ده كان ممكن حد يصلّحها بـ [[return []]] فأول [[add]] تمسح كل الملاحظات.

**غلطات بتحصل هنا:** تحط الكود كله في [[__init__.py]]. بيتنفّذ مع أي [[import notes]]، حتى من الاختبارات. وتسمّي الحزمة باسم موديول موجود زي [[calendar]].` },
        { lvl: 'كبير', t: R`سيرفر رفع ملفات صغير للشبكة الداخلية`, what: R`سيرفر بـ [[http.server]] (من غير مكتبات) فيه صفحة رفع وصفحة لستة: [[POST /upload]] بيحفظ في فولدر محدد بحد أقصى للحجم، واسم الملف بيتنضّف (مفيش [[..]] ولا [[/]])، ولو الاسم موجود بيزوّد رقم. وفيه [[logging]] لكل رفع (IP والاسم والحجم)، و argparse للبورت والفولدر والحد، واختبارات بتشغّل السيرفر في thread وترفع بـ [[urllib]].`, done: R`رفع ملف عادي بيظهر في اللستة، وملف أكبر من الحد بيرجع ٤١٣، واسم [[../../x.txt]] بيتحفظ جوه الفولدر بس، والاختبارات خضرا، والسيرفر بيتقفل نضيف بـ [[Ctrl+C]] ولو اتشغّل تاني بيكمّل على نفس الفولدر.`, ext: R`زوّد توكن في هيدر عشان مش أي حد على الشبكة يرفع، وجرّب HTTPS بـ [[--tls-cert]] في Python 3.14 بشهادة self-signed.`, sol: R`**هتشوف إيه:** صفحة فيها زرار رفع ولستة بالملفات، بتفتحها من أي جهاز على الشبكة الداخلية، والملفات بتنزل في فولدر واحد محدد.

~~~text الملفات
uploads/
├── upload_server.py        السيرفر
├── test_upload_server.py   الاختبارات: بتشغّله وترفع فعلًا
├── files/                  بيتعمل لوحده
└── uploads.log             سطر لكل رفع
~~~

**ترتيب البناء:** (١) [[clean_name]] و [[free_path]] باختباراتهم: أخطر حتة. (٢) GET للصفحة واللستة. (٣) POST بالحد الأقصى. (٤) اللوج و argparse. (٥) الاختبارات اللي بتشغّل السيرفر في thread.

الرفع هنا [[POST /upload?name=...]] والملف نفسه هو جسم الطلب، والصفحة بتبعته بـ [[fetch]]. ده أبسط كتير من فورم [[multipart/form-data]]: الموديول اللي كان بيفكه في المكتبة القياسية ([[cgi]]) اتشال من Python 3.13.

~~~python upload_server.py
"""سيرفر رفع ملفات صغير للشبكة الداخلية"""
import argparse
import html
import logging
import re
import shutil
import sys
import tempfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, quote, unquote, urlsplit

log = logging.getLogger("uploads")
CHUNK = 64 * 1024

PAGE = """<!doctype html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>رفع ملفات</title>
<h1>رفع ملفات</h1>
<input type="file" id="file"> <button id="send">ارفع</button>
<p id="msg"></p>
<ul>{items}</ul>
<script>
document.getElementById("send").onclick = async () => {{
  const file = document.getElementById("file").files[0];
  if (!file) return;
  const r = await fetch("/upload?name=" + encodeURIComponent(file.name), {{ method: "POST", body: file }});
  document.getElementById("msg").textContent = await r.text();
  if (r.ok) setTimeout(() => location.reload(), 800);
}};
</script>
</html>"""

def clean_name(raw):
    """اسم ملف بس: من غير فولدرات ولا رموز ولا نقطة في الأول."""
    name = raw.replace("\\", "/").split("/")[-1]
    name = re.sub(r"[^\w.() -]", "_", name).strip(". ")
    stem, dot, ext = name.rpartition(".")
    name = f"{stem[:100]}.{ext[:10]}" if dot else name[:100]
    if re.fullmatch(r"(?i)(con|prn|aux|nul|com\d|lpt\d)(\..*)?", name):
        name = "_" + name
    return name or "file"

def store(tmp, folder, name):
    """بينقل الملف المؤقت لاسمه، ولو الاسم متاخد بيزوّد رقم."""
    path, n = folder / name, 1
    while True:
        try:
            with path.open("xb"):
                pass
            break
        except FileExistsError:
            n += 1
            path = folder / f"{Path(name).stem} ({n}){Path(name).suffix}"
    shutil.move(tmp, path)
    return path

class Handler(BaseHTTPRequestHandler):
    timeout = 30

    def reply(self, status, body, content_type="text/plain; charset=utf-8"):
        data = body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Connection", "close")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        url = urlsplit(self.path)
        folder = self.server.folder
        if url.path == "/":
            items = "".join(
                f'<li><a href="/files/{quote(p.name)}">{html.escape(p.name)}</a> {p.stat().st_size:,}</li>'
                for p in sorted(folder.iterdir()) if p.is_file()
            )
            return self.reply(200, PAGE.format(items=items), "text/html; charset=utf-8")
        name = unquote(url.path.removeprefix("/files/"))
        path = folder / clean_name(name)
        if not url.path.startswith("/files/") or clean_name(name) != name or not path.is_file():
            return self.reply(404, "مش موجود")
        self.send_response(200)
        self.send_header("Content-Type", "application/octet-stream")
        self.send_header("Content-Length", str(path.stat().st_size))
        self.send_header("Content-Disposition", f"attachment; filename*=UTF-8''{quote(path.name)}")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        with path.open("rb") as f:
            shutil.copyfileobj(f, self.wfile)

    def do_POST(self):
        self.close_connection = True
        url = urlsplit(self.path)
        if url.path != "/upload":
            return self.reply(404, "مش موجود")
        length = self.headers.get("Content-Length", "")
        if not length.isdecimal():
            return self.reply(411, "محتاج Content-Length")
        size = int(length)
        if size > self.server.max_bytes:
            return self.reply(413, f"أكبر من الحد ({self.server.max_bytes:,} bytes)")
        name = clean_name(parse_qs(url.query).get("name", [""])[0])

        with tempfile.NamedTemporaryFile(dir=self.server.tmp, delete=False) as tmp:
            left = size
            while left and (chunk := self.rfile.read(min(CHUNK, left))):
                tmp.write(chunk)
                left -= len(chunk)
        if left:
            Path(tmp.name).unlink()
            return self.reply(400, "الرفع اتقطع في النص")
        path = store(tmp.name, self.server.folder, name)
        log.info("%s %s %d", self.client_address[0], path.name, size)
        self.reply(201, f"اتحفظ: {path.name}")

    def log_message(self, *args):
        pass

class UploadServer(ThreadingHTTPServer):
    def handle_error(self, request, client_address):
        log.warning("%s: %s", client_address[0], sys.exc_info()[1])

def make_server(folder, port=8000, max_mb=100.0, host="0.0.0.0"):
    folder = Path(folder)
    folder.mkdir(parents=True, exist_ok=True)
    server = UploadServer((host, port), Handler)
    server.folder = folder.resolve()
    server.max_bytes = int(max_mb * 1024 * 1024)
    server.tmp = Path(tempfile.mkdtemp(prefix=".upload-", dir=folder))
    return server

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--dir", default="files")
    parser.add_argument("--max-mb", type=float, default=100)
    args = parser.parse_args()
    logging.basicConfig(filename="uploads.log", level=logging.INFO, encoding="utf-8",
                        format="%(asctime)s %(message)s")
    try:
        server = make_server(args.dir, args.port, args.max_mb)
    except OSError as e:
        sys.exit(f"مقدرتش أبدأ على البورت {args.port}: {e.strerror}")
    print(f"http://0.0.0.0:{args.port}  ->  {server.folder}   (Ctrl+C للقفل)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nاتقفل")
    finally:
        server.server_close()
        shutil.rmtree(server.tmp, ignore_errors=True)

if __name__ == "__main__":
    main()
~~~

~~~python test_upload_server.py
import socket
import threading
import urllib.error
import urllib.parse
import urllib.request

import pytest

from upload_server import clean_name, make_server

@pytest.fixture
def server(tmp_path):
    s = make_server(tmp_path / "files", port=0, max_mb=0.001, host="127.0.0.1")
    s.url = f"http://127.0.0.1:{s.server_address[1]}"
    threading.Thread(target=s.serve_forever, daemon=True).start()
    yield s
    s.shutdown()
    s.server_close()

def upload(server, name, data):
    url = f"{server.url}/upload?name={urllib.parse.quote(name)}"
    with urllib.request.urlopen(urllib.request.Request(url, data=data, method="POST")) as r:
        return r.status, r.read().decode("utf-8")

def saved(server):
    return sorted(p.name for p in server.folder.iterdir() if p.is_file())

def test_upload_shows_in_list_and_downloads(server):
    assert upload(server, "تقرير.txt", b"hello")[0] == 201
    page = urllib.request.urlopen(server.url + "/").read().decode("utf-8")
    assert "تقرير.txt" in page
    link = server.url + "/files/" + urllib.parse.quote("تقرير.txt")
    assert urllib.request.urlopen(link).read() == b"hello"

def test_same_name_gets_a_number(server):
    for content in (b"1", b"2", b"3"):
        upload(server, "a.txt", content)
    assert saved(server) == ["a (2).txt", "a (3).txt", "a.txt"]
    assert (server.folder / "a.txt").read_bytes() == b"1"

def test_too_big_is_413_and_nothing_saved(server):
    with pytest.raises(urllib.error.HTTPError) as e:
        upload(server, "big.bin", b"x" * 2000)
    assert e.value.code == 413
    assert saved(server) == []

@pytest.mark.parametrize("raw, clean", [
    ("../../x.txt", "x.txt"), ("..\\..\\x.txt", "x.txt"), ("/etc/passwd", "passwd"),
    ("..", "file"), ("", "file"), (".bashrc", "bashrc"), ("a\x00b.txt", "a_b.txt"),
    ("<img src=x>.png", "_img src_x_.png"), ("NUL.txt", "_NUL.txt"),
])
def test_clean_name(raw, clean):
    assert clean_name(raw) == clean

def test_dotdot_stays_inside(server, tmp_path):
    upload(server, "../../x.txt", b"x")
    assert saved(server) == ["x.txt"]
    assert not (tmp_path / "x.txt").exists()

def test_download_cannot_leave_the_folder(server, tmp_path):
    (tmp_path / "secret.txt").write_text("سر", encoding="utf-8")
    for path in ("/files/../secret.txt", "/files/%2e%2e%2fsecret.txt", "/secret.txt"):
        with pytest.raises(urllib.error.HTTPError) as e:
            urllib.request.urlopen(server.url + path)
        assert e.value.code == 404

def test_cut_upload_is_not_saved(server):
    with socket.create_connection(server.server_address) as s:
        s.sendall(b"POST /upload?name=half.txt HTTP/1.1\r\nHost: x\r\nContent-Length: 10\r\n\r\nabc")
        s.shutdown(socket.SHUT_WR)
        assert b" 400 " in s.recv(100)
    assert saved(server) == []
~~~

السيرفر شغال في ترمنال بـ [[python3 upload_server.py --max-mb 1]]، ومن ترمنال تاني:

~~~text الناتج على أوبونتو 24.04
$ echo hello > note.txt
$ curl -s --data-binary @note.txt "http://127.0.0.1:8000/upload?name=note.txt"; echo
اتحفظ: note.txt
$ curl -s --data-binary @note.txt "http://127.0.0.1:8000/upload?name=../../note.txt"; echo
اتحفظ: note (2).txt
$ head -c 2000000 /dev/zero > big.bin
$ curl -s -w ' %{http_code}\n' --data-binary @big.bin "http://127.0.0.1:8000/upload?name=big.bin"
أكبر من الحد (1,048,576 bytes) 413
$ curl -s http://127.0.0.1:8000/ | grep -o '<li>.*</li>'
<li><a href="/files/note%20%282%29.txt">note (2).txt</a> 6</li><li><a href="/files/note.txt">note.txt</a> 6</li>
~~~

~~~text وبعد Ctrl+C في ترمنال السيرفر
$ cat server.out
http://0.0.0.0:8000  ->  /home/sara/lab/files   (Ctrl+C للقفل)

اتقفل
$ ls -A files
note (2).txt
note.txt
$ cut -d' ' -f3- uploads.log
127.0.0.1 note.txt 6
127.0.0.1 note (2).txt 6
$ pytest -q
...............                                                          [100%]
15 passed in 3.12s
~~~

~~~text شغّلت السيرفر تاني: كمّل على نفس الفولدر
$ curl -s http://127.0.0.1:8000/ | grep -o '<li>.*</li>'
<li><a href="/files/note%20%282%29.txt">note (2).txt</a> 6</li><li><a href="/files/note.txt">note.txt</a> 6</li>
$ curl -s --data-binary @note.txt "http://127.0.0.1:8000/upload?name=note.txt"; echo
اتحفظ: note (3).txt
$ ls files
note (2).txt
note (3).txt
note.txt
~~~

~~~text والاختبارات على ويندوز
PS> py -m pytest -q -p no:cacheprovider
...............                                                          [100%]
15 passed in 3.30s
~~~

**الشرح حتة حتة:**

- **الاسم جاي من بره، فهو مش موثوق.** [[clean_name]] بتاخد آخر جزء بعد أي [[/]] أو [[\]]، وتبدّل أي رمز غريب، وتشيل النقط من الأول. الأسامي المحجوزة على ويندوز زي [[NUL.txt]] بيتحط قدامها [[_]].
- **الحد بيتفحص قبل القراية:** [[Content-Length]] بيقول الحجم، فبنرفض بـ [[413]] من غير ما نستقبل جيجا. ولو حد كذب وقال رقم صغير، إحنا بنقرا العدد اللي قاله بس.
- بنقرا على قطع ٦٤ كيلو في ملف **مؤقت**، ولما يكمل بننقله لاسمه. رفع اتقطع في النص مبيظهرش في اللستة أبدًا.
- [[store]] بتحجز الاسم بـ [["xb"]]: اعمل الملف وارفض لو موجود. لو اتنين رفعوا نفس الاسم في نفس اللحظة، النظام هو اللي بيقرر مين خد الاسم، ومحدش بيكتب فوق التاني.
- التنزيل بـ [[octet-stream]] و [[attachment]]: لو حد رفع [[.html]] فيه JavaScript، المتصفح بينزّله ومبيشغّلوش على عنوان السيرفر.
- [[html.escape]] على الاسم في الصفحة، و [[quote]] في الرابط: اتنين مختلفين لمكانين مختلفين.
- [[handle_error]]: لو الموبايل قفل في نص الرفع، السيرفر العادي بيطبع traceback طويل على الشاشة. هنا سطر واحد في اللوج، والسيرفر مكمّل.
- [[port=0]] في الاختبار: النظام يختار بورت فاضي، فالاختبارات متتخانقش مع حاجة شغالة.

**حدوده، عشان تعرف إمتى متستخدموش:** مفيش باسورد، فأي حد على الشبكة يرفع وينزّل. ومفيش حد لإجمالي المساحة. ومفيش HTTPS. ينفع لشبكة بيت أو معمل ساعة شغل، مش لحاجة على الإنترنت.

**غلطات بتحصل هنا:** تعمل [[self.rfile.read()]] من غير رقم: الاتصال لسه مفتوح، فالسيرفر يستنى للأبد. ولازم تقرا بعدد [[Content-Length]] بالظبط.` },
        { lvl: 'فكرة', t: R`عدّة [[-m]] بتاعتك`, what: R`دوّر في المكتبة القياسية على الموديولات اللي بتشتغل بـ [[-m]]، واختار ٥ هتستخدمهم فعلًا، واعمل لكل واحد اختصار أو سكربت صغير بيلفّه بالخيارات اللي بتحبها.`, done: R`عندك ملف cheatsheet بالخمسة بمثال لكل واحد اتشغّل على جهازك، والاختصارات شغالة من أي ترمنال.`, ext: R`قارن نفس الموديولات بين Python 3.12 و 3.14 (زي [[random]] و [[http.server]]) واكتب اللي اتغيّر.`, sol: R`**النسخة اللي اخترتها:** خمسة بتستخدمهم فعلًا وانت بتطوّر، ومعاهم سكربت واحد [[pm.sh]] بيجمع الاختصارات بدل خمس ملفات.

**هتشوف إيه:** [[pm]] لوحدها بتطبع الـ cheatsheet، و [[pm json file]] و [[pm zip folder]] وإخواتهم بينفّذوا.

~~~bash pm.sh
# pm: اختصارات لموديولات Python. حط السطر ده في ~/.bashrc:  source ~/pm.sh
pm() {
  local cmd="$__{1:-help}"
  [ "$#" -gt 0 ] && shift
  case "$cmd" in
    json)  python3 -m json.tool --no-ensure-ascii "$__{1:--}" ;;
    serve) python3 -m http.server --bind 127.0.0.1 --directory "$__{1:-.}" "$__{2:-8000}" ;;
    zip)   python3 -m zipfile -c "$(basename "$(realpath "$1")").zip" "$1" && echo "$(basename "$(realpath "$1")").zip" ;;
    time)  python3 -m timeit "$@" ;;
    cal)   python3 -m calendar $(date +"%Y %m") ;;
    help)
      cat <<'TXT'
pm json [FILE]          JSON مقروء، من ملف أو من pipe
pm serve [DIR] [PORT]   سيرفر على جهازك بس
pm zip FOLDER           يضغط فولدر
pm time 'CODE'          يقيس سرعة سطر
pm cal                  تقويم الشهر
TXT
      ;;
    *) echo "مش معروف: $cmd. جرّب pm help" >&2; return 2 ;;
  esac
}
~~~

~~~text الناتج على أوبونتو 24.04
$ source pm.sh
$ pm
pm json [FILE]          JSON مقروء، من ملف أو من pipe
pm serve [DIR] [PORT]   سيرفر على جهازك بس
pm zip FOLDER           يضغط فولدر
pm time 'CODE'          يقيس سرعة سطر
pm cal                  تقويم الشهر
$ echo '{"مدينة":"طنطا"}' | pm json
{
    "مدينة": "طنطا"
}
$ mkdir -p site && echo hi > site/a.txt
$ pm zip site && python3 -m zipfile -l site.zip
site.zip
File Name                                             Modified             Size
site/                                          2026-12-24 18:03:04            0
site/a.txt                                     2026-12-24 18:03:04            3
$ pm time 'sorted(range(100))'
500000 loops, best of 5: 696 nsec per loop
$ pm cal
   December 2026
Mo Tu We Th Fr Sa Su
    1  2  3  4  5  6
 7  8  9 10 11 12 13
14 15 16 17 18 19 20
21 22 23 24 25 26 27
28 29 30 31
$ pm nope; echo "exit: $?"
مش معروف: nope. جرّب pm help
exit: 2
~~~

**ليه الخمسة دول:**

| الموديول | كنت بعملها إزاي قبلها |
|---|---|
| [[json.tool]] | بلزق الرد في موقع أونلاين، ومعاه بيانات عملاء |
| [[http.server]] | بفتح الملف [[file://]] و [[fetch]] تقع بـ CORS |
| [[zipfile]] | السيرفر مفيهوش [[zip]] ومش عايز أسطّب حاجة |
| [[timeit]] | بحط [[time.time()]] حوالين السطر وبقيس مرة واحدة |
| [[calendar]] | بفتح الموبايل |

**ليه التصميم ده:**

- دالة في الشيل مش سكربت، عشان الاسم القصير وعشان مفيش ملفات تتوزّع. و [[case]] بيخلي زيادة السادس سطرين.
- [[serve]] متثبّت على [[127.0.0.1]]: الافتراضي بتاع Python إنه يشارك على الشبكة كلها، والاختصار فرصة تصلّح افتراضي مش عاجبك.
- الـ help جوه نفس الملف، فمستحيل يبقى فيه أمر مش مكتوب في ورقة تانية.

**بين النسخ:** شغّلت [[random]] على 3.12 و 3.14 (تمرين في درس «python -m») والسلوك اختلف خالص: اختبار سرعة في القديمة، وأداة اختيار في الجديدة. و [[http.server]] خد [[--tls-cert]] في 3.14. عشان كده الخمسة اللي هنا كلهم موجودين بنفس الخيارات من 3.9 وانت طالع.

**غلطات بتحصل هنا:** تكتب [[shift]] من غير الشرط اللي قبلها. لما تنادي [[pm]] من غير arguments، [[shift]] بترجّع خطأ، ومع [[set -e]] الشيل كله يقفل.` },
      ],
      items: [
        {
          cmd: "python -m http.server",
          title: "سيرفر static في ثانية",
          desc: "[[python -m http.server]] بيقدّم ملفات الفولدر الحالي على [[http://localhost:8000]]. مفيد تجرّب موقع static، وضروري لـ PWA: الـ service worker والـ manifest مش بيشتغلوا لو فتحت index.html بدبل كليك (file://).",
          example: R`python -m http.server 8000
python -m http.server 8000 --bind 127.0.0.1
python -m http.server 8000 --directory dist
# تجربة PWA: افتح http://localhost:8000 و DevTools > Application
npx playwright screenshot --viewport-size "390,844" --full-page http://localhost:8000 shot-mobile.png`,
          try: "اعمل index.html بسيط، وشغّل السيرفر، وافتحه من المتصفح. وبعدين افتح نفس الملف بدبل كليك وقارن في Console.",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** من [[python -m http.server --help]] اعرف الخيار اللي بيحدد الفولدر، واللي بيحدد العنوان، والـ default لكل واحد. وقارن الـ help في Python 3.14 و 3.12.`, done: R`[[-d]] أو [[--directory]] (الـ default الفولدر الحالي) و [[-b]] أو [[--bind]] (الـ default كل الكروت)، والبورت الـ default [[8000]]. وفي 3.14 لقيت خيارات زيادة [[--tls-cert]] و [[--tls-key]] و [[--tls-password-file]] (HTTPS) مش موجودة في 3.12.`, sol: R`~~~text الناتج (Python 3.14 على ويندوز)
PS> py -m http.server --help
usage: python.exe -m http.server [-h] [--cgi] [-b ADDRESS] [-d DIRECTORY]
                                 [-p VERSION] [--tls-cert PATH]
                                 [--tls-key PATH] [--tls-password-file PATH]
                                 [port]

positional arguments:
  port                  bind to this port (default: 8000)

options:
  -h, --help            show this help message and exit
  --cgi                 run as CGI server
  -b, --bind ADDRESS    bind to this address (default: all interfaces)
  -d, --directory DIRECTORY
                        serve this directory (default: current directory)
  -p, --protocol VERSION
                        conform to this HTTP version (default: HTTP/1.0)
  --tls-cert PATH       path to the TLS certificate chain file
  --tls-key PATH        path to the TLS key file
  --tls-password-file PATH
                        path to the password file for the TLS key
~~~

~~~text و Python 3.12 على أوبونتو 24.04
$ python3 -m http.server --help
usage: server.py [-h] [--cgi] [-b ADDRESS] [-d DIRECTORY] [-p VERSION] [port]

positional arguments:
  port                  bind to this port (default: 8000)

options:
  -h, --help            show this help message and exit
  --cgi                 run as CGI server
  -b ADDRESS, --bind ADDRESS
                        bind to this address (default: all interfaces)
  -d DIRECTORY, --directory DIRECTORY
                        serve this directory (default: current directory)
  -p VERSION, --protocol VERSION
                        conform to this HTTP version (default: HTTP/1.0)
~~~

| الخيار | معناه | الافتراضي |
|---|---|---|
| [[port]] (آخر كلمة، من غير شرطات) | البورت | [[8000]] |
| [[-d]] أو [[--directory]] | الفولدر اللي هيتشارك | الفولدر الحالي |
| [[-b]] أو [[--bind]] | العنوان اللي بيسمع عليه | كل كروت الشبكة |
| [[-p]] أو [[--protocol]] | نسخة HTTP في الردود | [[HTTP/1.0]] |
| [[--tls-cert]] و [[--tls-key]] و [[--tls-password-file]] | HTTPS بشهادة منك | مش مفعّل، ومش موجودين قبل 3.14 |

«كل كروت الشبكة» معناها أي جهاز على نفس الواي فاي يقدر يفتحه. لو السيرفر ليك انت بس: [[python -m http.server --bind 127.0.0.1]].

**الغلطة الشائعة:** تكتب [[python -m http.server --port 9000]]. مفيش خيار بالاسم ده، البورت كلمة لوحدها: [[python -m http.server 9000]]. الـ help بيوضّحها: اللي بين قوسين [[[port]]] من غير شرطات اسمه positional argument.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** والسيرفر شغال، افتح [[http://127.0.0.1:8000/nope.html]] (ملف مش موجود). المتصفح هيوريك إيه، والترمنال بتاع السيرفر هيطبع كام سطر؟`, done: R`المتصفح: صفحة [[Error response]] بـ [[404]] و [[File not found]]. والترمنال طبع سطرين: [[code 404, message File not found]] وبعده [["GET /nope.html HTTP/1.1" 404 -]]. والطلبات الناجحة سطر واحد بـ [[200]].`, sol: R`**التوقّع:** المتصفح يعرض صفحة خطأ 404، والترمنال سطرين.

~~~text الناتج على أوبونتو 24.04
$ mkdir -p site && echo '<h1>أهلًا</h1>' > site/index.html
$ python3 -m http.server --bind 127.0.0.1 --directory site > server.log 2>&1 &
$ sleep 1
$ curl -s http://127.0.0.1:8000/ > /dev/null
$ curl -s http://127.0.0.1:8000/nope.html
<!DOCTYPE HTML>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <title>Error response</title>
    </head>
    <body>
        <h1>Error response</h1>
        <p>Error code: 404</p>
        <p>Message: File not found.</p>
        <p>Error code explanation: 404 - Nothing matches the given URI.</p>
    </body>
</html>
$ cat server.log | grep GET -B 1
Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...
127.0.0.1 - - [24/Dec/2026 17:56:45] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [24/Dec/2026 17:56:45] code 404, message File not found
127.0.0.1 - - [24/Dec/2026 17:56:45] "GET /nope.html HTTP/1.1" 404 -
$ kill %1
~~~

- الطلب الناجح ([[/]]) سطر واحد: مين طلب، وإمتى، والطلب نفسه، والرد [[200]].
- الطلب الفاشل سطرين: الأول [[code 404, message File not found]] من الدالة اللي بترد بالخطأ، والتاني السطر العادي بتاع أي طلب ومعاه [[404]].
- [[127.0.0.1 - -]]: أول واحدة عنوان اللي طلب، والشرطتين مكان اسم المستخدم (السيرفر ده مبيعملش تسجيل دخول). ده شكل لوج قديم مشهور اسمه Common Log Format.
- الـ [[-]] الأخيرة حجم الرد، والسيرفر البسيط ده مبيكتبوش.

**الغلطة الشائعة:** تلاقي [[/favicon.ico]] بـ 404 في اللوج وتفتكر صفحتك فيها مشكلة. ده المتصفح نفسه بيطلب أيقونة التاب من غير ما تقوله، ومش خطأ.` },
            { lvl: 'تطبيق', t: R`**اقرا:** اعمل فولدر فيه [[sub/a.txt]] بس من غير [[index.html]]، وافتح [[http://127.0.0.1:8000/sub/]]. إيه اللي ظهر؟ وبعدين حط [[index.html]] جوه [[sub]] وافتحه تاني.`, done: R`الأول ظهرت صفحة عنوانها [[Directory listing for /sub/]] فيها لينك [[a.txt]]، وبعد [[index.html]] ظهرت الصفحة بدل اللستة. وفهمت إن ده معناه أي ملف في الفولدر بيبان لأي حد يوصل للبورت، فـ [[--bind 127.0.0.1]] مهم.`, sol: R`~~~text الناتج على أوبونتو 24.04
$ mkdir -p sub && echo hi > sub/a.txt
$ python3 -m http.server --bind 127.0.0.1 > /dev/null 2>&1 &
$ sleep 1
$ curl -s http://127.0.0.1:8000/sub/
<!DOCTYPE HTML>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Directory listing for /sub/</title>
</head>
<body>
<h1>Directory listing for /sub/</h1>
<hr>
<ul>
<li><a href="a.txt">a.txt</a></li>
</ul>
<hr>
</body>
</html>
$ echo '<h1>صفحتي</h1>' > sub/index.html
$ curl -s http://127.0.0.1:8000/sub/
<h1>صفحتي</h1>
$ curl -s http://127.0.0.1:8000/sub/a.txt
hi
$ kill %1
~~~

- مفيش [[index.html]]؟ السيرفر بيولّد صفحة فيها لينك لكل حاجة في الفولدر.
- فيه [[index.html]]؟ بيرجّعه هو. ده عُرف عند كل سيرفرات الويب تقريبًا.
- آخر أمر مهم: الصفحة خبّت اللستة، بس [[a.txt]] **لسه متاح** لأي حد يعرف اسمه. إخفاء اللستة مش حماية.

ومن هنا القاعدة: السيرفر ده بيشارك **كل** اللي في الفولدر، بما فيه [[.env]] و [[.git]]. شغّله على فولدر فيه اللي عايز تشاركه بس ([[--directory]])، وعلى جهازك بس ([[--bind 127.0.0.1]]).

**الغلطة الشائعة:** تنسى الـ [[/]] في الآخر وتستغرب إن الروابط اتكسرت. [[/sub]] بيرجّع تحويل لـ [[/sub/]]، والمتصفح بيمشي وراه لوحده، و [[curl]] محتاج [[-L]].` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** سكربت [[smoke.py]] بيشغّل [[python -m http.server]] بـ [[subprocess.Popen]] على بورت فاضي، ويستنى ثانية، ويطلب [[/]] بـ [[urllib.request.urlopen]] ويطبع الـ status والـ Content-Type، ويقفل السيرفر بـ [[p.terminate()]].`, done: R`طبع [[200 text/html]] لصفحة [[index.html]]، وطلب لملف مش موجود رمى [[urllib.error.HTTPError]] بـ [[404 File not found]]، والسيرفر اتقفل في الآخر (السكربت خلص لوحده ومفيش بروسيس فاضل).`, sol: R`~~~python smoke.py
import subprocess
import sys
import time
import urllib.error
import urllib.request
from socket import create_server

def free_port():
    with create_server(("127.0.0.1", 0)) as s:
        return s.getsockname()[1]

port = free_port()
server = subprocess.Popen(
    [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1"],
    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
try:
    time.sleep(1)
    with urllib.request.urlopen(f"http://127.0.0.1:{port}/", timeout=5) as r:
        print(r.status, r.headers.get_content_type())
    try:
        urllib.request.urlopen(f"http://127.0.0.1:{port}/nope.html", timeout=5)
    except urllib.error.HTTPError as e:
        print(e.code, e.reason)
finally:
    server.terminate()
    server.wait(timeout=5)
print("server closed:", server.poll() is not None)
~~~

~~~html index.html
<h1>أهلًا</h1>
~~~

~~~text الناتج على أوبونتو 24.04
$ python3 smoke.py; echo "exit: $?"
200 text/html
404 File not found
server closed: True
exit: 0
$ pgrep -af http.server || echo "مفيش بروسيس فاضل"
مفيش بروسيس فاضل
~~~

**ليه كده:**

- البورت [[0]] معناه «يا نظام اختارلي بورت فاضي». بناخد رقمه، ونقفل، ونديه للسيرفر. كده الاختبار ميقعش لو 8000 مشغول.
- [[Popen]] بتشغّل البرنامج وتكمّل على طول. [[subprocess.run]] كانت هتستنى السيرفر يخلص، وهو مبيخلصش.
- [[try/finally]]: لو أي سطر وقع في النص، السيرفر بيتقفل برضه. من غيرها كل تجربة فاشلة تسيب سيرفر شغال في الخلفية.
- [[terminate()]] بتطلب منه يقفل، و [[wait()]] بتستنى إنه قفل فعلًا.
- [[urlopen]] بترمي [[HTTPError]] لأي رد 4xx أو 5xx، والرقم فيه في [[e.code]].

**الغلطة الشائعة:** [[time.sleep(1)]] تخمين: على جهاز بطيء ممكن مكفّيش. الأحسن تجرّب كل عُشر ثانية لحد ما يرد أو يعدّي ٥ ثواني:

~~~python wait_ready.py
import time
import urllib.request
from urllib.error import URLError

def wait_ready(url, seconds=5):
    deadline = time.monotonic() + seconds
    while True:
        try:
            return urllib.request.urlopen(url, timeout=1).status
        except URLError:
            if time.monotonic() > deadline:
                raise
            time.sleep(0.1)
~~~

~~~text الناتج
$ python3 -m http.server 8123 --bind 127.0.0.1 > /dev/null 2>&1 &
$ python3 -c "from wait_ready import wait_ready; print(wait_ready('http://127.0.0.1:8123/'))"
200
$ kill %1
~~~

من غير [[sleep]] خالص: أول محاولة ممكن تلاقي الباب مقفول ([[URLError]])، فبيستنى عُشر ثانية ويعيد.` },
            { lvl: 'تحدي', t: R`**ابني:** [[dev_server.py]] بيورث من [[http.server.SimpleHTTPRequestHandler]] ويزوّد [[Cache-Control: no-store]] على كل رد (في [[end_headers]])، ويرجّع JSON [[{"ok": true}]] على [[/health]].`, done: R`[[curl -i http://127.0.0.1:8000/]] بيطلّع [[Cache-Control: no-store]] في الهيدرز، و [[curl http://127.0.0.1:8000/health]] بيرجّع [[{"ok": true}]] بـ [[Content-Type: application/json]]، وباقي الملفات بتتقدّم عادي.`, sol: R`~~~python dev_server.py
import json
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

class DevHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?")[0] == "/health":
            body = json.dumps({"ok": True}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    print(f"http://127.0.0.1:{port}")
    try:
        ThreadingHTTPServer(("127.0.0.1", port), DevHandler).serve_forever()
    except KeyboardInterrupt:
        print("\nاتقفل")
~~~

~~~html index.html
<h1>أهلًا</h1>
~~~

~~~text الناتج على أوبونتو 24.04
$ python3 dev_server.py > server.log 2>&1 &
$ sleep 1
$ curl -si http://127.0.0.1:8000/
HTTP/1.0 200 OK
Server: SimpleHTTP/0.6 Python/3.12.3
Date: Thu, 24 Dec 2026 17:56:56 GMT
Content-type: text/html
Content-Length: 20
Last-Modified: Thu, 24 Dec 2026 17:56:54 GMT
Cache-Control: no-store

<h1>أهلًا</h1>
$ curl -si http://127.0.0.1:8000/health; echo
HTTP/1.0 200 OK
Server: SimpleHTTP/0.6 Python/3.12.3
Date: Thu, 24 Dec 2026 17:56:56 GMT
Content-Type: application/json
Content-Length: 12
Cache-Control: no-store

{"ok": true}
$ curl -si http://127.0.0.1:8000/nope | grep -E "HTTP|Cache"
HTTP/1.0 404 File not found
Server: SimpleHTTP/0.6 Python/3.12.3
Cache-Control: no-store
$ kill %1
~~~

**ليه كده:**

- [[class DevHandler(SimpleHTTPRequestHandler)]]: خد كل سلوك السيرفر العادي، وغيّر حتتين بس. ده الورث (inheritance).
- [[do_GET]] بتتنادى مع كل طلب GET. لو المسار [[/health]] بنرد إحنا، وغير كده [[super().do_GET()]] يعني «اعمل اللي كنت هتعمله».
- [[end_headers]] بتتنادى في آخر **أي** رد: ملف، أو لستة، أو 404، أو الـ JSON بتاعنا. فمكان واحد كفاية للهيدر، والدليل إنه موجود في التلاتة.
- [[no-store]] بتقول للمتصفح متحتفظش بنسخة. وانت بتطوّر بتعدّل وتعمل refresh وتشوف الجديد دايمًا.
- الترتيب إجباري: [[send_response]] ثم الهيدرز ثم [[end_headers]] ثم الجسم. و [[wfile]] بتاخد bytes، عشان كده [[.encode()]].
- [[Content-Length]] بيقول للي بيستلم الرد طوله كام.

**الغلطة الشائعة:** تنسى [[super().end_headers()]]، فالسطر الفاضي اللي بيفصل الهيدرز عن الجسم ميتبعتش، والمتصفح يستنى أو يطلع رد بايظ. والسيرفر ده للتطوير بس: الوثائق نفسها بتقول إنه مش مناسب للـ production.` },
          ],
          deep: {
            why: "موقع ملف واحد أو build جاهز محتاج يتفتح من سيرفر مش من file://، لأن المتصفح بيمنع حاجات كتير من file://: الـ fetch، و ES modules، والـ service worker.",
            how: R`[[http.server]] موديول جاهز في Python: بيقدّم الملفات زي ما هي، مع index.html تلقائي، وبيطبع كل طلب في الترمنال. Ctrl+C يقفله.

[[--bind 127.0.0.1]]: الافتراضي بيسمع على كل الواجهات، يعني أي حد على نفس الـ Wi-Fi يقدر يقرا الملفات. و [[--directory]] يقدّم فولدر من غير ما تدخله.

PWA: المتصفح بيسمح بالـ service worker على https أو على localhost بس. فالسيرفر ده على localhost كفاية للتجربة: DevTools ثم Application تشوف الـ Manifest والـ Service Workers وزرار التثبيت.

[[playwright screenshot]] من ترمنال تاني بياخد صورة للصفحة بمقاس موبايل أو ديسكتوب ([[--viewport-size "1440,900"]])، فتقارن المقاسات من غير ما تكبّر وتصغّر المتصفح بإيدك. أول مرة بيطلب منك تنزّل المتصفح نفسه: [[npx playwright install chromium]].

ده للتجربة بس. مش سيرفر إنتاج: بطيء ومفيهوش أي حماية.`,
            when: "تجربة موقع static أو build أو PWA بسرعة. أو تنقل ملف لجهاز على نفس الشبكة.",
            mistakes: R`في مشروع حقيقي الـ sw.js كان cache-first لكل حاجة، فأي تعديل في index.html مكانش بيظهر للزوار لحد ما اسم الكاش اتغير ([[const CACHE = 'myapp-v2']]). وعلى جهازك: DevTools ثم Application ثم Service Workers ثم Unregister. وكان الـ manifest بيشاور على [[icon-192.png]] و [[icon-512.png]] مش موجودين، فالـ Console مليان 404 وزرار التثبيت مش بيظهر. وتشغيله في فولدر الـ home على شبكة عامة من غير [[--bind]] بيكشف ملفاتك.`
          },
          teach: R`## المثال بيعمل إيه؟

بيشغّل web server صغير جاي مع Python، بيدّي أي متصفح الملفات اللي في فولدر زي ما هي. التلات سطور الأولى نفس الأمر بخيارات مختلفة، والأخير أداة تانية (Playwright) بتاخد صورة للصفحة. السيرفر اتجرب على لينكس ([[docker run --rm python:3.13]]) وعلى ويندوز 11 (Python 3.14)، والطلبات اتبعتت بـ [[curl]] و [[Invoke-WebRequest]].

---

## ١. [[python -m http.server 8000]]

| الحتة | معناها |
|---|---|
| [[python -m]] | شغّل موديول باسمه (الدرس الجاي) |
| [[http.server]] | موديول [[server]] جوه باكدج [[http]]، في المكتبة الأساسية، مش محتاج pip |
| [[8000]] | البورت. ولو مكتبتوش بياخد 8000 برضه |

أول ما يشتغل بيطبع:

~~~text الناتج
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
~~~

[[0.0.0.0]] مش عنوان تفتحه، معناه «بسمع على **كل** كروت الشبكة»: الجهاز نفسه، والـ Wi-Fi، وأي واجهة تانية. انت تفتح [[http://localhost:8000]].

والسيرفر بيفضل شغال وماسك الترمنال لحد ما تدوس Ctrl+C. ومع كل طلب بيطبع سطر:

~~~text الناتج بعد طلبين
127.0.0.1 - - [06/Oct/2026 17:48:14] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [06/Oct/2026 17:48:14] code 404, message File not found
127.0.0.1 - - [06/Oct/2026 17:48:14] "GET /nope HTTP/1.1" 404 -
~~~

| الحتة | معناها |
|---|---|
| [[127.0.0.1]] | مين طلب (هنا الجهاز نفسه) |
| [[GET /]] | طلب الصفحة الرئيسية، فالسيرفر رجّع [[index.html]] لوحده |
| [[200]] | تمام. و [[404]] يعني الملف مش موجود |

وده شكل الرد نفسه من [[curl -i]] ([[-i]] يطبع الـ headers):

~~~text الناتج
HTTP/1.0 200 OK
Server: SimpleHTTP/0.6 Python/3.13.16
Content-type: text/html
Content-Length: 14
~~~

[[Content-type]] اتحدد من امتداد الملف ([[.html]] بقت [[text/html]])، وده اللي بيخلي المتصفح يعرضها صفحة مش نص.

---

## ٢. [[--bind 127.0.0.1]]

[[--bind]] (أو [[-b]]) يعني «اسمع على العنوان ده بس». و [[127.0.0.1]] هو الجهاز نفسه (localhost)، فمحدش على الشبكة يقدر يوصل:

~~~text الناتج
Serving HTTP on 127.0.0.1 port 8001 (http://127.0.0.1:8001/) ...
~~~

من غيره، أي حد على نفس الـ Wi-Fi يقدر يفتح [[http://IP-بتاعك:8000]] ويقرا كل ملفات الفولدر.

---

## ٣. [[--directory dist]]

[[--directory]] (أو [[-d]]) يعني «قدّم الفولدر ده» بدل الفولدر اللي انت واقف فيه. عملت [[dist/index.html]] فيه [[<h1>dist</h1>]] وطلبت [[/]]:

~~~text الناتج
<h1>dist</h1>
~~~

ودي كل الخيارات من [[python -m http.server --help]]:

~~~text الناتج (مختصر)
usage: server.py [-h] [--cgi] [-b ADDRESS] [-d DIRECTORY] [-p VERSION] [port]
  port                  bind to this port (default: 8000)
  -b, --bind ADDRESS    bind to this address (default: all interfaces)
  -d, --directory DIRECTORY
                        serve this directory (default: current directory)
~~~

### البورت مشغول

شغّلت سيرفر تاني على 8000 والأول لسه شغال، على لينكس:

~~~text الناتج
OSError: [Errno 98] Address already in use
~~~

اقفل القديم أو غيّر الرقم ([[8001]]).

---

## ٤. سطر التعليق: تجربة PWA

[[# تجربة PWA ...]] تعليق، مش أمر. بيفكّرك إن الـ service worker محتاج **http://localhost** أو https، ومش بيشتغل من [[file://]] (الدبل كليك).

---

## ٥. [[npx playwright screenshot ...]]

ده من ترمنال **تاني** والسيرفر شغال:

| الحتة | معناها |
|---|---|
| [[npx]] | شغّل أداة npm من غير ما تسطّبها globally (محتاج Node) |
| [[playwright screenshot]] | افتح الصفحة في متصفح من غير شاشة وصوّرها |
| [[--viewport-size "390,844"]] | عرض × طول الشاشة بالـ pixel، ده مقاس موبايل |
| [[--full-page]] | صوّر الصفحة بطولها كلها مش اللي ظاهر بس |
| [[http://localhost:8000]] | عنوان الصفحة اللي هتتصوّر، وهو السيرفر اللي شغّلناه فوق |
| [[shot-mobile.png]] | اسم ملف الصورة اللي هيتحفظ في الفولدر الحالي |

السطر ده متشغّلش في المراجعة دي لأن Playwright مش متسطّب هنا (أول مرة بينزّل متصفح بحجم كبير بـ [[npx playwright install chromium]])، والناتج اللي في الحل تحت من تجربة سابقة.

---

## الخلاصة

| الأمر | بيعمل إيه |
|---|---|
| [[python -m http.server 8000]] | قدّم الفولدر الحالي على كل الواجهات |
| [[--bind 127.0.0.1]] | يسمع على جهازك بس، فمحدش على الشبكة يقدر يفتح ملفاتك |
| [[--directory dist]] | قدّم فولدر تاني |
| Ctrl+C | اقفله |

- للتجربة على جهازك بس، مش للإنتاج.
- افتح [[localhost]] مش [[0.0.0.0]].
- اتعوّد على [[--bind 127.0.0.1]].`,
          lines: [
            R`بيشغّل سيرفر ويب صغير جاي مع Python، بيقدّم الملفات اللي في الفولدر الحالي على [[http://localhost:8000]]، ولو مفيش [[index.html]] بيعرض لستة بالملفات. مفيد تجرّب موقع static أو تنقل ملف لجهاز تاني بسرعة، بس مش للإنتاج. و [[Ctrl+C]] بيقفله.`,
            R`[[--bind 127.0.0.1]] بيخلي السيرفر يسمع على جهازك بس. من غيرها بيسمع على كل الـ interfaces، يعني أي حد على نفس الشبكة يقدر يفتح ملفات الفولدر ده لو عرف الـ IP بتاعك.`,
            R`[[--directory dist]] بيقدّم فولدر [[dist]] كأنه الجذر من غير ما تعمل [[cd]]. مفيد بعد build: الموقع اللي اتبنى بيتفتح زي ما هيتنشر بالظبط، وانت لسه في فولدر المشروع.`,
            R`[[npx playwright screenshot]] بيفتح الصفحة في متصفح من غير شاشة ويحفظها صورة [[shot-mobile.png]]. [[--viewport-size "390,844"]] عرض وطول شاشة موبايل، و [[--full-page]] الصفحة بطولها مش الجزء اللي باين بس. السيرفر من السطور اللي فوق لازم يكون شغال في ترمنال تاني.`
          ],
          sol: R`السيرفر بيطبع [[Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...]]، ومع [[--bind 127.0.0.1]] [[Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...]]، ومع كل طلب سطر زي [[127.0.0.1 - - [02/Oct/2026 17:42:23] "GET / HTTP/1.1" 200 -]]. (جربتها على لينكس وويندوز بـ [[--bind 127.0.0.1]].)

لو الـ index.html عادي خالص (HTML و CSS بس) مش هتلاقي فرق في Console بين الاتنين. الفرق بيظهر أول ما تستخدم [[<script type="module">]] أو fetch. جربت صفحة بتعمل [[import]] من [[./m.js]]: بالدبل كليك Console طلّع [[Access to script at 'file:///.../m.js' from origin 'null' has been blocked by CORS policy]]، ومن [[http://localhost:8000]] اشتغلت عادي.

على لينكس لو البورت مشغول بيطلع [[OSError: [Errno 98] Address already in use]]، غيّر البورت. على ويندوز مفيش الـ error ده: شغّلت سيرفرين على نفس البورت والتاني قال [[Serving HTTP]] عادي، فلو الصفحة مش بتتحدّث اتأكد إن مفيش سيرفر قديم شغال في ترمنال تاني. و [[0.0.0.0]] اللي بيطبعه معناها «كل الواجهات» مش عنوان تفتحه، افتح [[localhost]].

و [[npx playwright screenshot ...]] جربته على السيرفر ده: طبع [[Navigating to ...]] و [[Capturing screenshot into shot-mobile.png]]. ولو طلع [[Executable doesn't exist]] يبقى لسه منزّلتش المتصفح ([[npx playwright install chromium]]).`
        },
        {
          cmd: "python -m",
          title: "شغّل موديول كأمر",
          desc: "[[python -m name]] بيشغّل موديول باسمه مش بمسار ملف. Python فيه موديولات جاهزة بتشتغل كأوامر (json.tool و http.server و venv و pip). وكود مشروعك نفسه: [[python -m app.seed]] بيشغّل [[app/seed.py]] كجزء من الباكدج، فالـ imports بتشتغل صح.",
          example: R`curl -sS https://api.github.com/users/octocat | python3 -m json.tool
python3 -m json.tool --no-ensure-ascii data.json
python -m app.seed
python -m pip --version
python -c "import sys; print(sys.version)"`,
          try: "اعمل فولدر app فيه [[__init__.py]] فاضي و seed.py بيعمل [[from app import config]]. شغّله بـ [[python app/seed.py]] (هيفشل) وبعدين بـ [[python -m app.seed]] (هيشتغل).",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اعمل [[app/__init__.py]] فاضي و [[app/seed.py]] أوله [[from app import config]]. شغّله بـ [[python app/seed.py]] وبعدين بـ [[python -m app.seed]] من فولدر المشروع.`, done: R`الأولى وقعت بـ [[ModuleNotFoundError: No module named 'app']] والـ exit code ١، والتانية اشتغلت. وعرفت السبب في التمرين اللي بعده.`, sol: R`~~~python app/config.py
NAME = "shop"
~~~

~~~python app/seed.py
from app import config
print("seeding", config.NAME)
~~~

~~~text الناتج على أوبونتو 24.04
$ touch app/__init__.py
$ python3 app/seed.py; echo "exit: $?"
Traceback (most recent call last):
  File "/home/sara/lab/app/seed.py", line 1, in <module>
    from app import config
ModuleNotFoundError: No module named 'app'
exit: 1
$ python3 -m app.seed; echo "exit: $?"
seeding shop
exit: 0
~~~

نفس الملف، وطريقتين تشغيل:

- [[python3 app/seed.py]]: «شغّل **الملف** ده». Python بيحط فولدر الملف ([[app]]) في أول أماكن البحث، وبعدين يدوّر على [[app]] **جوه** [[app]]. مش موجود.
- [[python3 -m app.seed]]: «شغّل **الموديول** ده». Python بيحط الفولدر اللي انت واقف فيه، وفيه [[app]] فعلًا.

لاحظ شكل الاسم: مع [[-m]] نقط مش [[/]]، ومن غير [[.py]].

**الغلطة الشائعة:** تصلّحها بـ [[import config]] بدل [[from app import config]]. هتشتغل بالطريقة الأولى، وتقع لما الاختبارات أو FastAPI يعملوا import للملف كـ [[app.seed]]. خلّي الـ import زي ما هو وغيّر طريقة التشغيل. وغلطة تانية: تشغّل [[python3 -m app.seed]] وانت واقف جوه [[app]]، لازم من الفولدر اللي فوقه.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** اطبع [[repr(sys.path[0])]] بتلات طرق: من سكربت [[app/where.py]]، ومن [[python -m app.where]]، ومن [[python -c]]. واكتب في ٣ سطور ليه [[python app/seed.py]] وقعت.`, done: R`السكربت طبع مسار فولدر [[app]] نفسه، و [[-m]] طبع فولدر المشروع (الحالي)، و [[-c]] طبع [['']] (يعني الفولدر الحالي). فـ Python بيدوّر على [[app]] جوه [[app]] لما تشغّل الملف بمساره، وده سبب الخطأ.`, sol: R`~~~python app/where.py
import sys
print(repr(sys.path[0]))
~~~

~~~text الناتج على أوبونتو 24.04
$ touch app/__init__.py
$ python3 app/where.py
'/home/sara/lab/app'
$ python3 -m app.where
'/home/sara/lab'
$ python3 -c "import sys; print(repr(sys.path[0]))"
''
~~~

[[sys.path]] لستة الفولدرات اللي Python بيدوّر فيها على أي [[import]]، بالترتيب. وأول واحد فيها بيتحدد حسب **إزاي** شغّلت:

| الطريقة | أول مكان |
|---|---|
| [[python3 app/where.py]] | فولدر السكربت: [[.../lab/app]] |
| [[python3 -m app.where]] | الفولدر الحالي: [[.../lab]] |
| [[python3 -c "..."]] | [['']] يعني الفولدر الحالي برضه |

**الشرح في ٣ سطور:**

> لما بتشغّل [[python app/seed.py]]، أول مكان Python بيبص فيه هو فولدر [[app]] نفسه مش فولدر المشروع.
> سطر [[from app import config]] محتاج فولدر اسمه [[app]] **جوه** واحد من الأماكن دي، ومفيش [[app/app]].
> [[python -m app.seed]] بيبدأ من فولدر المشروع اللي فيه [[app]]، فبيلاقيها.

**الغلطة الشائعة:** تزوّد [[sys.path.append("..")]] في أول كل ملف. ده مسار نسبي من مكان ما انت واقف، فبيشتغل مرة وميشتغلش مرة، وبيخبّي المشكلة. [[-m]]، أو إن المشروع يبقى حزمة متسطّبة، هما الحل النضيف.` },
            { lvl: 'تطبيق', t: R`**قارن:** شغّل [[python -m random -c شاي قهوة عصير]] في Python 3.14، وبعدين [[python -m random]] في [[python:3.12-slim]].`, done: R`3.14 طبع اختيار واحد عشوائي ([[-c]] و [[-i N]] و [[-f N]] جديدة من 3.13)، و 3.12 طبع بدلها اختبار سرعة طويل ([[10000 times random()]]...). يعني نفس [[-m]] بيعمل حاجة مختلفة حسب النسخة، فاقرا [[--help]] قبل ما تعتمد عليه في سكربت.`, sol: R`~~~text Python 3.14 على ويندوز
PS> py -m random -c شاي قهوة عصير
عصير
PS> py -m random -i 6
3
PS> py -m random --help
usage: python.exe -m random [-h] [-c CHOICE [CHOICE ...] | -i N | -f N]
                            [input ...]

positional arguments:
  input                 if no options given, output depends on the input
                            string or multiple: same as --choice
                            integer: same as --integer
                            float: same as --float

options:
  -h, --help            show this help message and exit
  -c, --choice CHOICE [CHOICE ...]
                        print a random choice
  -i, --integer N       print a random integer between 1 and N inclusive
  -f, --float N         print a random floating-point number between 0 and N inclusive
~~~

~~~text Python 3.12 على أوبونتو 24.04
$ python3 -m random > out.txt; echo "exit: $?"
exit: 0
$ head -4 out.txt
0.001 sec, 10000 times random()
avg 0.496174, stddev 0.288833, min 2.58849e-05, max 0.999905

0.006 sec, 10000 times normalvariate(0.0, 1.0)
~~~

- في 3.14 موديول [[random]] بقى أداة سطر أوامر: [[-c]] يختار واحد من الكلمات، و [[-i N]] رقم صحيح من ١ لـ N، و [[-f N]] رقم بكسر. الميزة دي جت مع 3.13، والناتج عشوائي فاللي هيطلعلك مختلف.
- في 3.12 نفس الأمر بيشغّل اختبار سرعة قديم كان مكتوب آخر الملف تحت [[if __name__ == "__main__":]]، وبيتجاهل اللي انت كاتبه.

**الدرس:** [[-m]] مش وعد إن فيه أداة. هو بيشغّل الملف وخلاص، واللي جوه الملف بيتغيّر مع النسخ. جرّب [[python -m اسم --help]] على نفس النسخة اللي السكربت هيشتغل عليها.

**الغلطة الشائعة:** تعتمد عليها في سكربت وتفتكر الـ exit code هيكشف المشكلة. على 3.12 الأمر خرج بـ ٠ وطبع كلام تاني خالص. لو محتاجها تشتغل في كل مكان: [[python -c "import random; print(random.choice(['شاي','قهوة','عصير']))"]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** لاقي ٣ موديولات في المكتبة القياسية بتشتغل بـ [[-m]] غير اللي في الدرس، وشغّل كل واحد بمثال: جرّب [[calendar]] و [[uuid]] و [[zipfile]] و [[base64]] و [[timeit]].`, done: R`مثلًا [[python -m calendar 2026 11]] طبع شهر نوفمبر وأوله يوم الحد ١، و [[python -m uuid]] طبع UUID جديد، و [[python -m zipfile -l x.zip]] طبع محتوى ملف zip. وكتبت كل واحد بينفع لإيه.`, sol: R`~~~text الناتج على أوبونتو 24.04 (Python 3.12)
$ python3 -m calendar 2026 11
   November 2026
Mo Tu We Th Fr Sa Su
                   1
 2  3  4  5  6  7  8
 9 10 11 12 13 14 15
16 17 18 19 20 21 22
23 24 25 26 27 28 29
30
$ python3 -m uuid
d89fca05-910c-46fa-a3dc-cb85b57f1a48
$ echo hello > a.txt && python3 -m zipfile -c x.zip a.txt && python3 -m zipfile -l x.zip
File Name                                             Modified             Size
a.txt                                          2026-12-24 17:54:34            6
$ echo -n 'سلام' | python3 -m base64 -e
2LPZhNin2YU=
$ echo '2LPZhNin2YU=' | python3 -m base64 -d; echo
سلام
$ python3 -m timeit "'-'.join(['a', 'b', 'c'])"
5000000 loops, best of 5: 73.8 nsec per loop
~~~

| الأمر | بينفع لإيه |
|---|---|
| [[python -m calendar 2026 11]] | تقويم شهر من غير ما تسيب الترمنال. من غير الشهر بيطبع السنة كلها |
| [[python -m uuid]] | معرّف فريد جديد، لصف في داتابيز أو اسم ملف. كل مرة مختلف |
| [[python -m zipfile -c]] و [[-l]] و [[-e]] | اعمل واعرض وفك zip على جهاز مفيهوش [[zip]] |
| [[python -m base64 -e]] و [[-d]] | حوّل لـ base64 وارجع. ده **تمثيل** مش تشفير: أي حد يفكه |
| [[python -m timeit]] | قيس سرعة سطر، وبيختار عدد التكرارات لوحده |

إزاي تلاقي غيرهم؟ أي موديول في المكتبة القياسية آخره [[if __name__ == "__main__":]] أو ليه [[__main__.py]] بيشتغل بـ [[-m]]. ووثائق Python فيها صفحة اسمها Modules command-line interface بتجمعهم.

**الغلطة الشائعة:** تستنى التقويم يبدأ بالسبت أو الحد. الأسبوع بيبدأ بالاتنين افتراضيًا ([[Mo]] في الأول)، ومن 3.13 فيه [[--first-weekday]].` },
            { lvl: 'تطبيق', t: R`**ابني:** حزمة [[mytool]] فيها [[__init__.py]] و [[__main__.py]] بيطبع [[sys.argv[1:]]]. شغّلها بـ [[python -m mytool a b]].`, done: R`طبع [[['a', 'b']]]، وفهمت إن [[__main__.py]] هو الملف اللي [[-m]] بيشغّله لما تديله اسم فولدر حزمة، وده نفس اللي [[python -m pip]] بيعمله.`, sol: R`~~~python mytool/__init__.py
~~~

~~~python mytool/__main__.py
import sys

print(sys.argv[1:])
~~~

~~~text الناتج على أوبونتو 24.04
$ python3 -m mytool a b
['a', 'b']
$ python3 mytool a b
['a', 'b']
$ rm mytool/__main__.py
$ python3 -m mytool a b
/usr/bin/python3: No module named mytool.__main__; 'mytool' is a package and cannot be directly executed
~~~

- [[__main__.py]] اسم محجوز: لما تدّي [[-m]] اسم **حزمة** (فولدر)، Python بيدوّر جواها على الملف ده ويشغّله. من غيره بيقول الجملة اللي في الآخر.
- [[__init__.py]] بيقول إن الفولدر ده حزمة. فاضي هنا، وبيتنفّذ الأول قبل [[__main__.py]].
- السطر التاني معلومة زيادة: [[python3 mytool]] من غير [[-m]] شغال كمان، بس أول [[sys.path]] بيبقى جوه [[mytool]]، فأي [[from mytool import ...]] هيقع. استخدم [[-m]].
- [[python -m pip]] بالظبط كده: في [[site-packages/pip]] فيه ملف [[__main__.py]].

**الغلطة الشائعة:** تسمّي الحزمة باسم موديول موجود، زي [[test]] أو [[calendar]]. وانت في فولدر المشروع هتشغّل بتاعتك، ومن أي فولدر تاني بتاعة Python، ومفيش رسالة بتقولك.` },
            { lvl: 'تحدي', t: R`**قارن وقيس:** بـ [[python -m timeit]] قيس [[s = ""; for i in range(1000): s += str(i)]] قصاد [["".join(str(i) for i in range(1000))]] قصاد [["".join(map(str, range(1000)))]].`, done: R`كتبت التلات أرقام اللي [[timeit]] طبعها ([[usec per loop]]) وترتيبهم، وعرفت إن [[timeit]] بيطبع أحسن نتيجة من كذا تكرار مش متوسط، فشغّلته مرتين واتأكدت إن الترتيب ثابت.`, sol: R`~~~bash bench.sh
python3 --version
for round in 1 2; do
  python3 -m timeit -s 'n = range(1000)' 's = ""' 'for i in n: s += str(i)'
  python3 -m timeit '"".join(str(i) for i in range(1000))'
  python3 -m timeit '"".join(map(str, range(1000)))'
done
~~~

~~~text أوبونتو 24.04
$ bash bench.sh
Python 3.15.3
5000 loops, best of 5: 89.7 usec per loop
5000 loops, best of 5: 79.1 usec per loop
5000 loops, best of 5: 62.7 usec per loop
2000 loops, best of 5: 104 usec per loop
5000 loops, best of 5: 81.9 usec per loop
5000 loops, best of 5: 66.5 usec per loop
~~~

~~~bash bench.sh
python3 --version
for round in 1 2; do
  python3 -m timeit -s 'n = range(1000)' 's = ""' 'for i in n: s += str(i)'
  python3 -m timeit '"".join(str(i) for i in range(1000))'
  python3 -m timeit '"".join(map(str, range(1000)))'
done
~~~

~~~text ونفس الملف في python:3-alpine
$ bash bench.sh
Python 3.15.3
5000 loops, best of 5: 89.7 usec per loop
5000 loops, best of 5: 79.1 usec per loop
5000 loops, best of 5: 62.7 usec per loop
2000 loops, best of 5: 104 usec per loop
5000 loops, best of 5: 81.9 usec per loop
5000 loops, best of 5: 66.5 usec per loop
~~~

كل جولة ٣ سطور بالترتيب: [[+=]]، وبعده [[join]] بـ generator، وبعده [[join]] بـ [[map]].

- [[usec per loop]]: ميكروثانية لكل تشغيلة كاملة (بناء النص من ١٠٠٠ رقم).
- [[best of 5]]: [[timeit]] كرر القياس ٥ مرات وطبع **أحسن** واحدة مش المتوسط. الأبطأ غالبًا سببه إن الجهاز كان مشغول بحاجة تانية، فالأحسن أقرب للسرعة الحقيقية.
- كل argument سطر كود لوحده، و [[-s]] كود تجهيز بيتنفّذ من غير ما يتقاس.

**المفاجأة:** الترتيب ثابت جوه كل نسخة، و**مختلف بين النسختين**: على 3.12 [[map]] كانت الأبطأ، وعلى 3.15 هي الأسرع. يعني جملة «map أسرع من generator» من مقال قديم ممكن تكون صح هناك وغلط عندك. قيس على النسخة اللي هتشتغل عليها.

وفي الحالتين الفرق أجزاء من مليون من الثانية، فاكتب الأوضح، والقياس للمكان اللي فعلًا بطيء. و [[join]] أأمن من [[+=]] لنص كبير: سرعة [[+=]] هنا جاية من تحسين خاص في CPython لما مفيش متغير تاني ماسك نفس النص، ومن غيره كل إضافة بتنسخ النص كله من الأول.

**الغلطة الشائعة:** تقيس كل واحدة مرة وتاخد قرار على فرق ٥٪. شغّلها مرتين أو تلاتة، ولو الترتيب اتغيّر يبقى مفيش فرق حقيقي. وغلطة تانية: تقفل على نتيجة وانت مشغّل build أو فيديو في الخلفية.` },
          ],
          deep: {
            why: "[[python app/seed.py]] بيطلع [[ModuleNotFoundError: No module named 'app']] مع إن الفولدر قدامك. و JSON من API مكتوب في سطر واحد طويل مش مقروء ومفيش jq.",
            how: R`[[-m]] بيدوّر على الموديول في sys.path زي import بالظبط، وبيشغّله كبرنامج.

[[json.tool]] بينسّق JSON جاي من pipe أو ملف بمسافات. [[--no-ensure-ascii]] بيعرض العربي حروف بدل [[\u0627]]. ولو الـ JSON بايظ بيقولك السطر والعمود.

كود المشروع: لما تشغّل [[python app/seed.py]]، Python بيحط فولدر [[app/]] نفسه في sys.path، فـ [[from app.db import ...]] مش بيلاقي باكدج اسمها app. أما [[python -m app.seed]] من جذر المشروع بيحط الجذر في sys.path، فـ app باكدج عادية والـ imports النسبية ([[from .db import]]) بتشتغل.

وجوه Docker نفس الفكرة: [[docker compose exec -T app python -m app.seed ...]].

نمط مفيد من مشروع حقيقي: كل أداة تشغيل (seed، تنضيف، تقارير) الافتراضي بتاعها بيطبع بس اللي هيعمله، والتنفيذ الفعلي محتاج فلاج صريح زي [[--apply]] أو [[--post]]. غلطة في الأمر تبقى عرض مش كارثة. و argparse بيعمل الفلاجات دي و [[--help]] لوحده.

[[-c]] بيشغّل سطر Python من الترمنال على طول.`,
            when: "أي سكربت جوه باكدج. وتنسيق JSON سريع من غير jq.",
            mistakes: "ملف في مشروعك اسمه [[json.py]] أو [[http.py]] أو [[email.py]]: بيغطي على موديول Python الأصلي وتطلع errors ملهاش معنى. و [[python -m app/seed.py]] بمسار: -m بياخد اسم بنقط ومن غير .py."
          },
          teach: R`## المثال بيعمل إيه؟

[[python file.py]] بيشغّل **ملف** بمساره. و [[python -m name]] بيشغّل **موديول** باسمه، و Python هو اللي يدوّر عليه بنفس طريقة [[import]]. المثال فيه ٥ استخدامات: موديول جاهز بينسّق JSON (مرتين)، وكود مشروعك، و pip، وسطر Python من غير ملف خالص. اتجرب على لينكس ([[docker run --rm python:3.13]]) وعلى ويندوز في PowerShell 7 (Python 3.14).

---

## ١. [[curl -sS https://api.github.com/users/octocat | python3 -m json.tool]]

نفكّه من الشمال لليمين، بنفس ترتيب ما البيانات بتمشي:

### [[curl -sS URL]]

[[curl]] بيجيب الصفحة ويطبعها. [[-s]] (silent) من غير شريط التقدم، و [[-S]] (show error) بس لو حصل error اطبعه. والرابط ده API بيرجّع بيانات يوزر GitHub تجريبي اسمه octocat بصيغة JSON.

### [[|]]

الـ pipe: ناتج الأمر اللي على الشمال يدخل كـ input للأمر اللي على اليمين بدل ما يتطبع.

### [[python3 -m json.tool]]

[[json.tool]] موديول في المكتبة الأساسية: بيقرا JSON، يتأكد إنه سليم، ويطبعه منسّق بمسافات (٤ افتراضيًا):

~~~text الناتج (أول سطور)
{
    "login": "octocat",
    "id": 583231,
    "node_id": "MDQ6VXNlcjU4MzIzMQ==",
    "avatar_url": "https://avatars.githubusercontent.com/u/583231?v=4",
~~~

الـ API ده بالذات بيرجّع JSON منسّق أصلًا بمسافتين، فالفرق هنا إن json.tool خلاها ٤. الفرق الحقيقي بيبان مع JSON مكتوب في سطر واحد:

~~~powershell
'{"a":1,"b":[1,2]}' | python -m json.tool
~~~

~~~text الناتج (PowerShell 7)
{
    "a": 1,
    "b": [
        1,
        2
    ]
}
~~~

> في Windows PowerShell 5.1 [[curl]] مش curl: [[Get-Command curl]] هناك قال [[Alias]] لـ [[Invoke-WebRequest]]، وده خياراته مختلفة خالص. اكتب [[curl.exe]].

---

## ٢. [[python3 -m json.tool --no-ensure-ascii data.json]]

هنا json.tool بياخد اسم ملف بدل الـ pipe. والملف فيه عربي:

~~~text data.json
{"name": "علي", "tags": ["a", 1]}
~~~

من غير الخيار، أي حرف مش ASCII (الحروف الإنجليزية والأرقام والرموز الأساسية بس) بيتكتب كود:

~~~text الناتج: python3 -m json.tool data.json
{
    "name": "علي",
~~~

[[ع]] يعني «الحرف رقم 0639 في Unicode» وده حرف «ع». و [[--no-ensure-ascii]] بيقول «متحوّلش لـ ASCII»:

~~~text الناتج
{
    "name": "علي",
~~~

ولو الـ JSON بايظ (هنا [[{"a": 1,}]] بفاصلة زيادة) بيقولك فين وبيخرج بـ 1:

~~~text الناتج
Illegal trailing comma before end of object: line 1 column 8 (char 7)
~~~

---

## ٣. [[python -m app.seed]]: كود مشروعك

ده أهم سطر في الدرس. عندنا:

~~~text شكل الفولدر
app/
  __init__.py     فاضي: بيقول إن app باكدج
  config.py       NAME = "demo"
  seed.py         from app import config
~~~

### بالمسار: بيفشل

~~~text الناتج: python app/seed.py
Traceback (most recent call last):
  File "/tmp/app/seed.py", line 1, in <module>
    from app import config
ModuleNotFoundError: No module named 'app'
~~~

### بالاسم: بيشتغل

~~~text الناتج: python -m app.seed
seed ok: demo
~~~

### ليه؟ [[sys.path[0] ]]

[[sys.path]] لستة الفولدرات اللي [[import]] بيدوّر فيها، وأول عنصر فيها بيتحدد من **طريقة التشغيل**. حطيت في [[app/where.py]] سطر [[print(sys.path[0])]] وشغّلته بالطريقتين من [[/tmp]]:

~~~text الناتج
python app/where.py    →  /tmp/app
python -m app.where    →  /tmp
~~~

- بالمسار: Python بيحط **فولدر الملف** ([[/tmp/app]])، ومفيش جواه حاجة اسمها [[app]].
- بـ [[-m]]: بيحط **الفولدر اللي انت واقف فيه** ([[/tmp]])، وجواه [[app/]]، فـ [[from app import config]] لقاها.

والاسم بنقط: [[app.seed]] يعني «موديول [[seed]] جوه باكدج [[app]]»، من غير [[.py]] ومن غير [[/]]. ونفس الحاجة طلعت بالظبط على ويندوز.

---

## ٤. [[python -m pip --version]]

~~~text الناتج (لينكس)
pip 26.2.1 from /usr/local/lib/python3.13/site-packages/pip (python 3.13)
~~~

ده pip **بتاع الـ python ده بالظبط**، والسطر بيقولك هو فين وتبع أنهي Python.

---

## ٥. [[python -c "import sys; print(sys.version)"]]

[[-c]] من **command**: شغّل الكود اللي بين الـ quotes كأنه ملف. و [[;]] بتفصل جملتين في سطر واحد.

~~~text الناتج
3.13.16 (main, Oct  6 2026, 04:38:44) [GCC 14.2.0]
~~~

وعلى ويندوز: [[3.14.3 (tags/v3.14.3:323c59a, Feb  3 2026, 16:04:56) [MSC v.1944 64 bit (AMD64)] ]]. النسخة، وإمتى اتعملت، والـ compiler اللي اتبنت بيه (GCC على لينكس و MSC بتاع مايكروسوفت على ويندوز).

---

## الخلاصة

| الشكل | بيشغّل إيه | [[sys.path[0] ]] |
|---|---|---|
| [[python app/seed.py]] | ملف بمساره | فولدر الملف |
| [[python -m app.seed]] | موديول بالاسم | الفولدر الحالي |
| [[python -c "..."]] | كود من الترمنال | فاضي (يعني الفولدر الحالي) |

- كود جوه باكدج بيعمل import لحاجات من نفس المشروع؟ شغّله بـ [[-m]] من جذر المشروع.
- [[json.tool]] بديل jq السريع، و [[--no-ensure-ascii]] للعربي.`,
          lines: [
            R`[[curl -sS]] بيجيب الـ JSON من غير شريط التقدم ([[-s]]) بس بيطبع الأخطاء لو حصلت ([[-S]])، والـ [[|]] بيبعته لـ [[json.tool]] اللي بيطبعه منسّق بمسافات، ولو الـ JSON بايظ بيقولك فين. (في Windows PowerShell 5.1 اكتب [[curl.exe]]، لأن [[curl]] هناك اختصار لأمر تاني.)`,
            R`نفس الأداة على ملف بدل pipe. [[--no-ensure-ascii]] بيخلي العربي يتطبع حروف زي ما هو؛ من غيرها json.tool بيحوّل أي حرف مش ASCII لـ escape زي [[س]] ومش هتعرف تقراه.`,
            R`[[-m app.seed]] بيشغّل [[app/seed.py]] كموديول جوه الباكدج [[app]]، فـ [[from app.db import ...]] والـ imports النسبية بتشتغل. لو كتبت [[python app/seed.py]] بدلها، Python بيحط فولدر [[app]] نفسه في المسار مش جذر المشروع، فـ [[from app...]] تقع بـ ModuleNotFoundError. شغّله من الفولدر اللي فيه [[app/]].`,
            R`بيطبع نسخة pip ومكانها والـ Python اللي تبعه. [[python -m pip]] دايمًا pip بتاع الـ python ده، فلو المسار طالع جوه [[.venv]] تبقى متأكد إن أي تسطيب هيروح للـ venv.`,
            R`[[-c]] بيشغّل الكود اللي بين علامات التنصيص كبرنامج كامل، و [[;]] بتفصل بين جملتين في نفس السطر. هنا بيطبع نسخة Python بالتفصيل. مفيد لتجربة سريعة من غير ما تعمل ملف.`
          ],
          sol: R`جربتها بالظبط على أوبونتو وعلى ويندوز (PowerShell): [[python app/seed.py]] فشل بـ [[ModuleNotFoundError: No module named 'app']]، و [[python -m app.seed]] من نفس الفولدر (اللي فيه [[app/]]) اشتغل وطبع [[seed ok: demo]].

السبب: لما تشغّل ملف بمساره، Python بيحط فولدر الملف نفسه ([[app/]]) في [[sys.path]]، فمش شايف حاجة اسمها [[app]] جواه. مع [[-m]] بيحط الفولدر الحالي، فـ [[app]] بقى package يتعمله import.

لو [[-m]] كمان فشل بنفس الغلطة، يبقى انت واقف جوه [[app/]] نفسه مش في الفولدر اللي فوقه، أو ناسي [[__init__.py]] أحيانًا، أو كتبت [[app/seed]] أو [[app.seed.py]] بدل [[app.seed]].`,
          solCode: R`# Linux و Mac:
mkdir -p app && touch app/__init__.py
echo 'NAME = "demo"' > app/config.py
printf 'from app import config\nprint("seed ok:", config.NAME)\n' > app/seed.py
python app/seed.py     # ModuleNotFoundError: No module named 'app'
python -m app.seed     # seed ok: demo
# Windows (PowerShell):
mkdir app
New-Item app\__init__.py
'NAME = "demo"' | Set-Content app\config.py
"from app import config$__btnprint('seed ok:', config.NAME)" | Set-Content app\seed.py
python app\seed.py     # ModuleNotFoundError: No module named 'app'
python -m app.seed     # seed ok: demo`
        },
        {
          cmd: "Python was not found وهو متسطب",
          title: "على ويندوز: Python متسطب و py شغال، بس python بيقول «Python was not found»: اختصار WindowsApps سابق الحقيقي في الـ PATH. تعرفه بـ which -a و Get-Command -All و where، وتحله من غير ما تكسر حاجة",
          learn: R`تفهم إن «Python was not found» ممكن تطلع وPython متسطب، لأن ويندوز حاطط [[python.exe]] وهمي (App execution alias) في [[WindowsApps]]، والفولدر ده جاي في الـ PATH قبل Python الحقيقي. تشوف كل النسخ بالترتيب في Git Bash و PowerShell و CMD، وتعرف ليه نفس الخطأ كوده [[9009]] في CMD و PowerShell و [[49]] في Git Bash، وتحلها بـ [[py]] أو بالمسار الكامل أو بترتيب الـ PATH للجلسة، أو تقفل الاختصار.`,
          out: R`[[which -a python]] بيطبع سطرين: [[…/Microsoft/WindowsApps/python]] الأول، وبعده [[…/Python/bin/python]]. و [[python --version]]: [[Python was not found; run without arguments to install from the Microsoft Store…]] و [[exit=49]]، و [[py --version]]: [[Python 3.14.3]].`,
          desc: R`سطّبت Python، و [[py]] شغال، بس سكربت (أو أداة) بتنادي [[python]] بيقع:
1. **العَرَض:** [[Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.]]
2. **التضييق:** [[which -a python]] (Git Bash) أو [[Get-Command python -All]] (PowerShell) أو [[where python]] (CMD): نسختين، والأولى في [[WindowsApps]].
3. **السبب:** الأولى «اختصار» من ويندوز بيوديك للـ Store، مش Python. وأي shell بياخد أول واحد يلاقيه في الـ PATH.
4. **الحل:** [[py]] بدل [[python]]، أو المسار الكامل من [[py -c "import sys; print(sys.executable)"]]، أو تقدّم فولدر Python في الـ PATH للجلسة، أو تقفل الاختصار من الإعدادات.
5. **التأكيد:** [[python --version]] = [[Python 3.14.3]]، و [[(Get-Command python).Source]] = المسار الحقيقي.`,
          example: R`which -a python
python --version; echo "exit=$?"
py --version
py -c "import sys; print(sys.executable)"
Get-Command python -All | Format-Table CommandType, Source
where python`,
          lines: [
            R`Git Bash: كل [[python]] في الـ PATH بالترتيب ([[-a]] = all). الأول هو اللي بيشتغل.`,
            R`بيشغّل الأول (الاختصار): الرسالة، والكود [[49]] في Git Bash.`,
            R`[[py]] (Python launcher) مبيدوّرش في الـ PATH على [[python]]؛ بيقرا النسخ المتسطّبة من مكانها، فبيشتغل.`,
            R`بيطبع مسار [[python.exe]] الحقيقي اللي [[py]] شغّله. ده المسار اللي هتحطه في السكربت أو الـ PATH.`,
            R`PowerShell: نفس سؤال [[which -a]]. [[CommandType Application]] = برنامج على الديسك.`,
            R`CMD: [[where]] بيدوّر في الفولدر الحالي وبعدين في الـ PATH، ويطبع كل اللي لقاه.`,
          ],
          try: R`افتح Git Bash واكتب [[which -a python python3 py]]. كام نسخة من كل واحد؟ وأنهي واحدة في [[WindowsApps]]؟ لو عندك Python متسطب، جرّب [[python --version]] وبعدين [[py --version]].`,
          teach: R`## ١. العَرَض في التلات shells

~~~bash
python --version; echo "exit=$?"
py --version
~~~

~~~text Git Bash
Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.
exit=49
Python 3.14.3
~~~

~~~text PowerShell 7 و 5.1: python --version; "exit=$LASTEXITCODE"
Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.
exit=9009
~~~

~~~text CMD (ملف .bat فيه python --version و echo errorlevel=%errorlevel%)
Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.
errorlevel=9009
~~~

**ليه [[49]] في Git Bash و [[9009]] في الباقي؟** البرنامج رجّع [[9009]] (الكود اللي ويندوز بيستخدمه لـ «الأمر مش موجود»). bash بياخد آخر ٨ bits بس من الكود (رقم من 0 لـ 255): [[9009 - 35×256 = 49]]. نفس الخطأ، رقم مختلف حسب الـ shell. لو سكربت bash بيستنى [[127]] («command not found» عند bash) مش هيمسكها، لأن bash **لقى** برنامج وشغّله.

## ٢. التضييق: كل النسخ بالترتيب

~~~bash
which -a python
type -a python
~~~

~~~text Git Bash
/c/Users/student/AppData/Local/Microsoft/WindowsApps/python
/c/Users/student/AppData/Local/Python/bin/python
python is /c/Users/student/AppData/Local/Microsoft/WindowsApps/python
python is /c/Users/student/AppData/Local/Python/bin/python
~~~

~~~powershell
Get-Command python -All | Format-Table CommandType, Source -AutoSize
~~~

~~~text
CommandType Source
----------- ------
Application C:\Users\student\AppData\Local\Microsoft\WindowsApps\python.exe
Application C:\Users\student\AppData\Local\Python\bin\python.exe
~~~

~~~text CMD: where python
C:\Users\student\AppData\Local\Microsoft\WindowsApps\python.exe
C:\Users\student\AppData\Local\Python\bin\python.exe
~~~

التلاتة بيقولوا نفس الحاجة: Python الحقيقي موجود، بس **تاني**. (في PowerShell [[where]] من غير [[.exe]] هي [[Where-Object]]، فاكتب [[where.exe]].)

## ٣. السبب: الاختصار ده إيه؟

~~~powershell
$i = Get-Item "$env:LOCALAPPDATA\Microsoft\WindowsApps\python.exe"; "{0} bytes" -f $i.Length
~~~

~~~text
0 bytes
~~~

ملف حجمه صفر: ده «App execution alias»، نوع خاص من الروابط بيعمله ويندوز للتطبيقات اللي من الـ Store. ويندوز ١٠ و ١١ بيحطوا [[python.exe]] و [[python3.exe]] هناك عشان اللي يكتب [[python]] من غير ما يكون مسطّبه يتوجّه للـ Store. وفولدر [[WindowsApps]] في الـ PATH بتاع المستخدم، وغالبًا قبل فولدر Python، فبيكسب. ([[ls -la]] في Git Bash بيوريه كـ link لبرنامج اسمه [[AppInstallerPythonRedirector.exe]].)

## ٤. الحل: من الأبسط للأوسع

**(أ) [[py]]:** على ويندوز ده الأمر الموصى بيه أصلًا. وفي سكربت: [[py script.py]] و [[py -m pip …]].

**(ب) المسار الكامل:**

~~~bash
py -c "import sys; print(sys.executable)"
~~~

~~~text
C:\Users\student\AppData\Local\Python\pythoncore-3.14-64\python.exe
~~~

لاحظ إنه مش نفس [[Python\bin\python.exe]] اللي في الـ PATH: الأخير shim صغير من «Python install manager» بيشغّل النسخة الافتراضية. الاتنين شغالين.

**(ج) قدّم Python في الـ PATH للجلسة دي بس:**

~~~powershell
$real = Split-Path (py -c "import sys; print(sys.executable)")
$env:Path = "$real;$env:Path"
python --version; "exit=$LASTEXITCODE"
(Get-Command python).Source
~~~

~~~text
Python 3.14.3
exit=0
C:\Users\student\AppData\Local\Python\pythoncore-3.14-64\python.exe
~~~

[[$env:Path = …]] بيغيّر الـ PATH للـ PowerShell ده وأي برنامج بيشغّله، وبيرجع زي ما كان لما تقفله. مفيش حاجة اتغيرت في إعدادات الجهاز. (في Git Bash: [[export PATH="/c/…/pythoncore-3.14-64:$PATH"]].)

**(د) دايمًا:** Settings ← Apps ← Advanced app settings ← App execution aliases، واقفل [[python.exe]] و [[python3.exe]] (الخطوات من رسالة الخطأ نفسها ومن وثائق ويندوز؛ ده تغيير في إعدادات الجهاز فمعملتهوش في المعمل). أو رتّب الـ PATH بتاع المستخدم بحيث فولدر Python قبل [[WindowsApps]]. بعدها افتح ترمنال **جديد**: الترمنال المفتوح معاه نسخة قديمة من الـ PATH.

## ٥. البديل المرفوض

| البديل | ليه لأ |
|---|---|
| تسطّب Python تاني من الـ Store عشان الرسالة تسكت | بقى عندك نسختين، وكل واحدة ليها pip ومكتبات لوحدها. أول [[pip install]] هيروح لواحدة والسكربت هيشتغل بالتانية. |
| تمسح [[python.exe]] من [[WindowsApps]] | ملف بيديره ويندوز، وممكن يرجع مع أي تحديث. الإعداد بيعمل ده صح. |
| تغيّر السكربت يدوّر على Python في مكان ثابت | المسار بيختلف من جهاز لجهاز. [[py]] أو [[sys.executable]] أحسن. |

## ٦. على لينكس وماك

مفيش اختصار زي ده. لو [[python]] مش موجود: [[bash: python: command not found]] والكود [[127]]، وعلى أوبونتو اسم الأمر [[python3]] (والحزمة [[python-is-python3]] بتعمل [[python]] لو محتاجه).`,
          deep: {
            why: R`الـ shell مبيعرفش يعني إيه «Python الحقيقي»: بياخد أول ملف اسمه [[python]] في فولدرات الـ PATH بالترتيب. ويندوز حط ملف بالاسم ده في فولدر بيتحط بدري في الـ PATH، عشان يساعد اللي مش مسطّب. فاللي سطّب بقى بيقع في نفس الفخ، والرسالة بتقول «not found» وهي في الحقيقة «found the wrong one».`,
            how: R`أول ما أمر يشتغل غلط على ويندوز: [[which -a NAME]] في Git Bash أو [[Get-Command NAME -All]] في PowerShell أو [[where NAME]] في CMD، واقرا **أول** سطر. لو في [[WindowsApps]] وحجمه صفر يبقى alias. بعدها اختار: [[py]] في السكربت (أبسط)، أو [[$env:Path]] للجلسة لو أداة تانية بتنادي [[python]] ومش في إيدك، أو إعدادات App execution aliases لو عايزها تتحل على طول. والكود نفسه دليل: [[9009]] أو [[49]] = ويندوز ملقاش، و [[127]] = bash ملقاش.`,
            when: R`أي جهاز ويندوز جديد، وبعد ما تسطّب Python من python.org، وأي أداة (npm package، أو Makefile، أو VS Code task، أو pre-commit hook) بتنادي [[python]] أو [[python3]] بالاسم، و CI على ويندوز.`,
            mistakes: R`- تفتكر إن Python مش متسطب وتسطّبه تاني.
- تختبر [[py]] وتفتكر [[python]] شغال.
- تعدّل الـ PATH وتجرّب في نفس الترمنال القديم.
- سكربت bash بيستنى [[127]] عشان يعرف إن الأمر مش موجود، والاختصار بيرجّع [[49]].`,
          },
          sol: R`اتجرّب على ويندوز 11 فيه Python 3.14.3 من «Python install manager» واختصار [[WindowsApps]] مفعّل: Git Bash و [[pwsh -NoProfile]] و [[powershell -NoProfile]] و CMD (ملف [[.bat]]). اسم المستخدم في المسارات اتغيّر لـ [[student]]. قفل الاختصار من الإعدادات من الرسالة نفسها ووثائق ويندوز (مش معمول في المعمل لأنه بيغيّر إعدادات الجهاز). سطر لينكس من الدرس اللي في تاب bash عن [[command not found]].`,
          ref: [
            { t: "Using Python on Windows (py launcher, Store aliases)", url: "https://docs.python.org/3/using/windows.html" },
            { t: "Get-Command (-All)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-command" },
            { t: "where (Windows commands)", url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/where" },
            { t: "about_Environment_Variables ($env:Path)", url: "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables" },
          ],
          pre: [{ to: "cmd/where", why: R`أمر where وترتيب الـ PATH اللي الدرس ده بيستخدمه` }],
          practice: [
            { lvl: 'سريع', t: R`على جهازك: شغّل [[which -a python python3 py]] في Git Bash، وقول لكل واحد: أنهي نسخة هي اللي بتشتغل؟ وهل هي alias؟`, done: R`عرفت لكل اسم أول سطر وهل هو في [[WindowsApps]].`, sol: R`~~~bash
which -a python python3 py
~~~

~~~text Git Bash (جهاز المعمل)
/c/Users/student/AppData/Local/Microsoft/WindowsApps/python
/c/Users/student/AppData/Local/Python/bin/python
/c/Users/student/AppData/Local/Microsoft/WindowsApps/python3
/c/Users/student/AppData/Local/Python/bin/python3
/c/Users/student/AppData/Local/Microsoft/WindowsApps/py
~~~

- [[python]]: الأول alias ([[WindowsApps]])، فهو اللي بيشتغل وبيقع.
- [[python3]]: نفس الحكاية: alias الأول وبعده نسخة حقيقية في [[Python\bin]] («Python install manager» بيعمل [[python3.exe]] كمان). [[python3 --version]] طلّع الرسالة و [[49]].
- [[py]]: في [[WindowsApps]] برضه، بس ده مش alias للـ Store: ده [[py.exe]] بتاع «Python install manager» نفسه (اللي اتسطب من الـ Store). عشان كده بيشتغل. الطريقة تعرف: [[py --version]] بيطبع رقم.
- الدرس: مش كل حاجة في [[WindowsApps]] وهمية. اللي بيفرّق إنها بتشتغل ولا بتطبع رسالة الـ Store.` },
            { lvl: 'تطبيق', t: R`اكتب سكربت bash صغير [[pyfind.sh]] بيلاقي Python شغال فعلًا: بيجرّب [[python3]] ثم [[python]] ثم [[py]]، وبيعتبر الأمر شغال بس لو [[--version]] رجّع [[0]] وطبع [[Python 3]]، وبيطبع اسم الأمر اللي اختاره.`, done: R`على جهاز فيه الاختصار طبع [[using: py (Python 3.14.3)]]، وعدّى [[python3]] و [[python]] رغم إنهم موجودين في الـ PATH.`, sol: R`~~~bash pyfind.sh
for c in python3 python py; do
  v=$("$c" --version 2>&1) || continue
  case "$v" in "Python 3"*) echo "using: $c ($v)"; exit 0;; esac
done
echo "no working Python 3 found"; exit 1
~~~

~~~text bash pyfind.sh
using: py (Python 3.14.3)
~~~

- [[command -v python]] كان هيقول «موجود» للاختصار. السؤال الصح: «اشتغل وطبع نسخة؟».
- [[|| continue]]: الكود مش صفر (الاختصار بيرجّع [[49]]) = جرّب اللي بعده.
- [[case … "Python 3"*]]: حتى لو رجّع صفر، لازم يكون Python 3 (على أجهزة قديمة [[python]] ممكن يبقى Python 2).
- [[2>&1]]: نسخ قديمة من Python كانت بتطبع [[--version]] على stderr.` },
            { lvl: 'تطبيق', t: R`في PowerShell: خلّي [[python]] يشتغل في الجلسة دي بس من غير ما تغيّر إعدادات الجهاز، وأثبت إن ترمنال جديد لسه فيه المشكلة.`, done: R`في الجلسة: [[Python 3.14.3]] و [[exit=0]]. في ترمنال جديد من بره (مش من الجلسة دي): الرسالة و [[9009]].`, sol: R`~~~powershell
$real = Split-Path (py -c "import sys; print(sys.executable)")
$env:Path = "$real;$env:Path"
python --version; "exit=$LASTEXITCODE"
pwsh -NoProfile -Command 'python --version; "exit=$LASTEXITCODE"'
~~~

~~~text
Python 3.14.3
exit=0
Python 3.14.3
exit=0
~~~

- مفاجأة: الـ [[pwsh]] الجديد اشتغل! لأنه اتفتح **من** الجلسة دي فورث الـ PATH المعدّل منها (البرامج اللي بتشغّلها بتاخد نسخة من البيئة بتاعتك).
- عشان تتأكد إن الجهاز نفسه متغيّرش، شغّل نفس السطر من Git Bash اللي كان مفتوح قبلها (أو ترمنال من قايمة ابدأ):

~~~text Git Bash: pwsh -NoProfile -Command 'python --version; "exit=$LASTEXITCODE"'
Python was not found; run without arguments to install from the Microsoft Store, or disable this shortcut from Settings > Apps > Advanced app settings > App execution aliases.
exit=9009
~~~
- ده بالظبط ليه الحل (ج) آمن: بيأثر على الجلسة واللي بتشغّله منها بس.` },
          ],
        },
      ]
    }
  ]
});
