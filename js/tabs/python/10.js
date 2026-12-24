// تكملة تاب python: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/python/01.js (شرح حقول الدرس في أوله)
MORE("python", [
    {
      t: "سكربتات محترمة",
      l: 3,
      n: "السكربت يتسطّب كأمر، أو يشيل الـ dependencies بتاعته جواه، ويتجدول، ويستحمل الأخطاء، ويشتغل بالتوازي، ويتختبر، وتعرف امتى Python أصلًا",
      projects: [
        { lvl: 'صغير', t: R`أمر من سكربت قديم`, what: R`خد أي سكربت كتبته في التاب وحوّله لحزمة بـ [[pyproject.toml]] و [[[project.scripts]]] و [[--version]]، وسطّبه بـ [[pipx install .]].`, done: R`الأمر شغال من أي فولدر من غير venv متفعّل، و [[--version]] من الـ metadata، وفيه اختبار بيشغّل الأمر بعد التسطيب.` },
        { lvl: 'صغير', t: R`سكربت ملف واحد بيتشارك`, what: R`سكربت PEP 723 (مكتبة أو اتنين بنسخ ثابتة) تبعته لزميل في ملف واحد ويشغّله بـ [[uv run]] من غير أي تعليمات تانية.`, done: R`زميل على جهاز تاني شغّله من أول مرة، والـ README سطر واحد.` },
        { lvl: 'متوسط', t: R`مهمة مجدولة متينة`, what: R`سكربت (backup أو تقرير) متجدول على جهازك (cron أو Task Scheduler) فيه: قفل ضد التداخل، و retry للشبكة، ولوج بـ rotation، وإيميل لما يفشل بس.`, done: R`اشتغل أسبوع لوحده واللوج فيه سطر لكل تشغيل، وفشل متعمّد (فصلت النت) بعت إيميل واحد، وتشغيل يدوي وقت المجدول اتمنع بالقفل.` },
        { lvl: 'متوسط', t: R`فاحص روابط بالتوازي`, what: R`[[linkcheck URL]] بيجيب صفحة، ويطلّع كل اللينكات فيها، ويفحصهم بالتوازي ([[ThreadPoolExecutor]]) بـ retry للأخطاء المؤقتة بس، ويطبع المكسور.`, done: R`على صفحة محلية فيها ٣٠ لينك (منهم ٤٠٤ وواحد بطيء) خلص في ثواني، والمكسور بالسبب، والـ exit code ١ لو فيه مكسور.` },
        { lvl: 'كبير', t: R`[[syncbot]]: مزامنة بيانات من API لملفات`, what: R`أداة بتتسطّب بـ pipx: بتسحب بيانات من API (سيرفر محلي تكتبه بـ [[http.server]] للتجربة) صفحة صفحة، وتحفظها JSONL، وبتفتكر آخر حاجة اتسحبت في ملف حالة فالتشغيل الجاي يكمّل من مكانه. فيها retry و backoff و jitter، وتوازي محدود، وقفل ضد التداخل، ولوج بـ rotation، و [[--dry-run]]، واختبارات بالسيرفر المزيّف (أخطاء ٥٠٣ و ٤٢٩ و timeout)، وتعليمات جدولة لويندوز ولينكس.`, done: R`أول تشغيل بيسحب كله، والتاني بيسحب الجديد بس، وقطع السيرفر في النص وتشغيل تاني بيكمّل من غير تكرار ولا نقص (عدد السطور = عدد العناصر في السيرفر)، والاختبارات خضرا في أقل من ٥ ثواني.`, ext: R`زوّد تصدير CSV، وإشعار Telegram لما يخلص (درس «telegram_bot.py»)، وشغّله في Docker.` },
        { lvl: 'فكرة', t: R`عدّتك اليومية كحزمة`, what: R`اجمع أحسن ٣–٥ سكربتات عملتهم في التاب في حزمة واحدة بأمر رئيسي وأوامر فرعية، بمعايير الوحدة دي كلها.`, done: R`[[pipx install git+https://...]] من الـ repo بتاعك بيسطّبها على أي جهاز، وفيه CI بيشغّل الاختبارات على ويندوز ولينكس.`, ext: R`انشرها على TestPyPI وبعدين PyPI بتاع حقيقي لو حد غيرك هيستخدمها.` },
      ],
      items: [
        {
          cmd: "[project.scripts] و pipx",
          title: "حوّل سكربتاتك لأوامر بتتسطّب",
          desc: R`لما يبقى عندك كذا سكربت ليهم dependencies، نسخهم في [[~/.local/bin]] مش كفاية: كل واحد محتاج venv. الحل تعملهم package صغيرة بـ [[pyproject.toml]]، وقسم [[[project.scripts] ]] بيقول «الأمر [[tidy]] = الدالة [[main]] في الموديول ده».

وبعدين [[pipx install .]] (أو [[uv tool install .]]) بيعمل venv مخصوص للأدوات دي، ويسطّب الـ dependencies جواه، ويحط الأوامر في [[~/.local/bin]]. تكتب [[tidy]] من أي مكان، ومن غير ما تفعّل حاجة.`,
          example: R`[project]
name = "tidy-tools"
version = "0.1.0"
description = "My file automation scripts"
requires-python = ">=3.10"
dependencies = []

[project.scripts]
tidy = "tidy_tools.organize:main"
dupes = "tidy_tools.dupes:main"

[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"`,
          try: R`اعمل الشكل ده: [[tidy-tools/pyproject.toml]] (المثال) و [[tidy-tools/src/tidy_tools/__init__.py]] فاضي، وانسخ [[organize_downloads.py]] لـ [[src/tidy_tools/organize.py]]، واعمل [[dupes.py]] فيه [[main()]] بسيطة. سطّبه بـ [[pip install -e ./tidy-tools]] في venv وجرّب [[tidy --help]]. وبعدين [[pipx install ./tidy-tools]] وشوف [[pipx list]]. وبعدين ضيف أمر [[hi]] مكتوب بـ click.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** في [[pyproject.toml]] كتبت [[tidy = "tidy.cli:mian"]] (غلطة في [[main]])، و [[pip install -e .]] عدّى عادي. شغّل [[tidy]].`, done: R`التسطيب عدّى وعمل [[tidy.exe]] (أو [[tidy]] على لينكس)، بس التشغيل وقع بـ [[ImportError: cannot import name 'mian' from 'tidy.cli']]. يعني الغلطة دي مبتبانش غير وقت التشغيل، فاختبار بسيط بيشغّل الأمر بعد التسطيب بيمسكها.` },
            { lvl: 'تطبيق', t: R`**اقرا:** بعد [[pip install -e .]] افتح فولدر [[.venv\Scripts]] (أو [[.venv/bin]]) ولاقي ملف الأمر. على لينكس اقراه بـ [[cat]].`, done: R`على لينكس الملف سكربت صغير أوله shebang بيشاور على Python بتاع الـ venv وبيعمل import للدالة ويناديها، وعلى ويندوز [[tidy.exe]] launcher بيعمل نفس الحاجة. فهمت ليه الأمر بيشتغل من غير تفعيل لو كتبت مساره.` },
            { lvl: 'تطبيق', t: R`**قارن:** سطّب نفس الحزمة مرة بـ [[pip install -e .]] ومرة بـ [[pip install .]]، وعدّل سطر في الكود من غير ما تسطّب تاني.`, done: R`مع [[-e]] التعديل ظهر على طول، ومن غيرها لأ لحد ما تسطّب تاني (الكود اتنسخ لـ site-packages). وكتبت إن [[-e]] للتطوير و [[pipx install .]] للاستخدام اليومي.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من وثائق packaging.python.org لاقي إزاي تحط نسخة الحزمة في مكان واحد وتقراها من الكود ([[importlib.metadata.version("tidy-demo")]])، وزوّد [[tidy --version]].`, done: R`[[tidy --version]] بيطبع [[0.1.0]] من [[pyproject.toml]]، ولما غيّرت الرقم وسطّبت تاني اتغيّر من غير ما تلمس الكود.` },
            { lvl: 'تحدي', t: R`**ابني:** حزمة فيها أمرين ([[tidy]] و [[tidy-report]]) ومكتبة واحدة مشتركة، و [[[project.optional-dependencies]]] فيه [[dev = ["pytest"]]]، و [[pipx install .]] (أو [[uv tool install .]]).`, done: R`الأمرين شغالين من أي فولدر من غير venv متفعّل، و [[pip install -e ".[dev]"]] بيسطّب pytest، و [[pipx uninstall]] بيشيلهم من غير ما يسيب حاجة.` },
          ],
          deep: {
            why: R`سكربت في فولدر بتشغّله بـ [[~/scripts/.venv/bin/python ~/scripts/organize.py]] محدش بيفتكره. أمر اسمه [[tidy]] موجود في كل ترمنال، وبيتسطّب على جهاز جديد بأمر واحد من git، وكل dependencies بتاعته معزولة.`,
            how: R`[[[project] ]]: الاسم والنسخة والـ dependencies ([[dependencies = ["click>=8"] ]] مثلًا). و [[requires-python]] بيمنع التسطيب على Python أقدم.

[[[project.scripts] ]]: كل سطر [[اسم_الأمر = "الموديول:الدالة"]]. وقت التسطيب بيتعمل ملف صغير في [[bin]] (أو [[.exe]] على ويندوز) بيعمل import للدالة وينادي [[sys.exit(main())]]. يعني main اللي بترجّع رقم بقت exit code لوحدها، و [[if __name__ == "__main__"]] مش ضرورية هنا (سيبها عشان التشغيل المباشر).

[[[build-system] ]]: مين بيبني الـ package. setuptools بيلاقي [[src/tidy_tools]] لوحده. (و [[uv init --package]] بيعمل كل ده بـ build backend بتاعه.)

[[pip install -e .]] (editable): التعديل في الكود بيظهر على طول من غير تسطيب تاني. مناسب وانت بتطوّر. [[pipx install .]] نسخة ثابتة في venv لوحدها: بعد أي تعديل [[pipx install --force .]] أو [[pipx install --editable .]] من الأول.

الدالة ممكن تبقى مكتوبة بـ argparse أو click أو typer. click: [[@click.command()]] و [[@click.argument("name")]] و [[@click.option("--shout", is_flag=True)]] فوق دالة، والسطر [[hi = "tidy_tools.hello:cli"]]. و typer: [[app = typer.Typer()]] والسطر يشاور على [[app]] (درس «argparse و typer» في تاب «Python و FastAPI»). الاتنين بيعملوا الـ help والتحقق من الأنواع، و click هو اللي typer مبني عليه.`,
            when: "أدواتك الشخصية اللي بتستخدمها كل يوم، وأدوات للفريق (يسطّبوها من git: [[pipx install git+https://github.com/you/tidy-tools]]).",
            mistakes: R`[[sudo pip install .]] على النظام (درس «externally-managed-environment»). واسم الأمر زي أمر موجود ([[test]] أو [[find]]) فيغطّي عليه. وتعدّل الكود وتنسى إن pipx عنده نسخة قديمة. وملفات الكود بره [[src/tidy_tools]] فمتدخلش في الـ package وتطلع [[ModuleNotFoundError]] بعد التسطيب بس.`
          },
          teach: R`## الفكرة في سطرين

المثال ملف [[pyproject.toml]]، وده مش كود بيتشغّل، ده **وصف** للـ package: اسمها إيه، ومحتاجة إيه، وفيها أنهي أوامر. وأي أداة تسطيب ([[pip]] أو [[pipx]] أو [[uv]]) بتقراه وتعمل الباقي. الملف مكتوب بلغة اسمها **TOML** (اختصار Tom's Obvious Minimal Language): أقسام اسمها بين قوسين مربعين زي [[[project] ]]، وتحت كل قسم سطور [[مفتاح = قيمة]].

---

## ١. شكل الفولدر اللي الملف ده بيوصفه

~~~text شكل المشروع
tidy-tools/
├── pyproject.toml          المثال
└── src/
    └── tidy_tools/         اسم الـ package في Python (بـ _ مش -)
        ├── __init__.py     فاضي: بيقول «الفولدر ده package»
        ├── organize.py     فيه def main()
        └── dupes.py        فيه def main()
~~~

ليه [[src/]]؟ ده اسمه **src layout**: الكود جوه فولدر فرعي، فمتقدرش تعمل [[import tidy_tools]] بالغلط من الفولدر الحالي من غير تسطيب. يعني لو اشتغل عندك، هيشتغل عند غيرك. و [[setuptools]] بيدوّر في [[src/]] لوحده.

---

## ٢. قسم [[[project] ]]: بيانات الـ package

~~~toml
[project]
name = "tidy-tools"
version = "0.1.0"
description = "My file automation scripts"
requires-python = ">=3.10"
dependencies = []
~~~

| السطر | معناه |
|---|---|
| [[name]] | الاسم اللي بيظهر في [[pip list]] و [[pipx list]]. ممكن فيه [[-]]، مش لازم يبقى زي اسم الفولدر |
| [[version]] | النسخة، والعادة شكل [[major.minor.patch]] |
| [[description]] | سطر وصف، بيظهر في [[pip show]] تحت [[Summary]] |
| [[requires-python]] | [[>=3.10]] يعني «3.10 أو أحدث». pip بيرفض التسطيب على Python أقدم بدل ما الكود يقع بعدين |
| [[dependencies]] | list المكتبات اللي محتاجها، بنفس شكل [[pip install]]: [[["click>=8"] ]]. هنا فاضية [[[] ]] لأن السكربتين بالمكتبة الأساسية بس |

جربت [[pip show tidy-tools]] بعد التسطيب في [[python:3.13-slim]]:

~~~text الناتج
Name: tidy-tools
Version: 0.1.0
Summary: My file automation scripts
~~~

---

## ٣. قسم [[[project.scripts] ]]: ده قلب الدرس

~~~toml
[project.scripts]
tidy = "tidy_tools.organize:main"
dupes = "tidy_tools.dupes:main"
~~~

النقطة في [[project.scripts]] معناها «قسم [[scripts]] جوه [[project]]». وكل سطر بيتقري كده:

~~~text تفكيك السطر
tidy   =   "tidy_tools.organize   :   main"
اسم الأمر   الموديول (فولدر.ملف)   :   الدالة اللي هتتنادى
~~~

- الشمال: اسم الأمر اللي هتكتبه في الترمنال.
- [[tidy_tools.organize]]: الملف [[src/tidy_tools/organize.py]]، بنفس كتابة [[import]] (نقطة بدل [[/]] ومن غير [[.py]]).
- [[:main]]: النقطتين بتفصل الموديول عن اسم الدالة جواه.

### التسطيب بيعمل إيه بالسطر ده؟

بيعمل ملف صغير اسمه [[tidy]] في فولدر [[bin]] بتاع الـ venv (وعلى ويندوز [[tidy.exe]] في [[Scripts]]). ده الملف اللي اتعمل فعلًا لما سطّبت في [[python:3.13-slim]] (عرضته بـ [[cat /venv/bin/tidy]]):

~~~python
#!/venv/bin/python
import sys
from tidy_tools.organize import main
if __name__ == '__main__':
    sys.argv[0] = sys.argv[0].removesuffix('.exe')
    sys.exit(main())
~~~

- السطر الأول (الـ shebang) بيشاور على Python بتاع الـ venv بالمسار الكامل. عشان كده الأمر شغال من غير [[activate]]: هو أصلًا عارف يروح لأنهي Python.
- [[from tidy_tools.organize import main]]: نفس الكلام اللي كتبته في السطر.
- [[sys.exit(main())]]: اللي [[main]] بترجّعه بيبقى الـ exit code. ترجّع [[0]] = نجح، [[2]] = استخدام غلط. ولو رجّعت [[None]] (زي [[organize.py]] اللي [[main]] فيه [[-> None]]) الـ exit code بيبقى [[0]].

### جرّبته

~~~bash
python -m venv /venv
/venv/bin/pip install -q -e ./tidy-tools
ls /venv/bin | grep -E "tidy|dupes"
/venv/bin/tidy --help
~~~

~~~text الناتج (python:3.13-slim)
dupes
tidy
usage: tidy [-h] [--apply] [folder]

Sort a folder into subfolders by file type. Dry run unless --apply.

positional arguments:
  folder

options:
  -h, --help  show this help message and exit
  --apply     really move the files
~~~

[[-q]] = quiet (اطبع أقل)، و [[-e]] = editable: الـ venv بيشاور على الكود في مكانه بدل ما ينسخه، فأي تعديل في [[organize.py]] بيبان على طول. اتأكدت: [[tidy_tools.organize.__file__]] طلع [[/w/tidy-tools/src/tidy_tools/organize.py]]، يعني الملف الأصلي نفسه.

---

## ٤. قسم [[[build-system] ]]: مين بيبني

~~~toml
[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"
~~~

pip نفسه مش بيعرف يحوّل الفولدر لـ package. بيقرا القسم ده وبيسلّم الشغلانة لأداة تانية اسمها **build backend**:

- [[requires]]: الأدوات اللي لازم تتسطّب (في بيئة مؤقتة) عشان البنا يتم. هنا [[setuptools]] نسخة 68 أو أحدث.
- [[build-backend]]: اسم الموديول اللي pip هينادي عليه. [[setuptools.build_meta]] هو الواجهة الرسمية بتاعة setuptools.

---

## ٥. [[pipx install]]: نفس الكلام من غير venv بإيدك

~~~bash
pipx install ./tidy-tools
pipx list
~~~

~~~text الناتج (python:3.13-slim، pipx متسطّب جوه الـ container)
installing tidy-tools from spec '/w/tidy-tools'...
⚠️  Note: '/root/.local/bin' is not on your PATH environment variable. ...
done! ✨ 🌟 ✨
  installed package tidy-tools 0.1.0, installed using Python 3.13.16
  These apps are now available
    - dupes
    - tidy
~~~

pipx عمل venv مخصوص للـ package دي لوحدها (في [[~/.local/share/pipx/venvs]])، وحط [[tidy]] و [[dupes]] في [[~/.local/bin]]. والتحذير معناه إن الفولدر ده مش في الـ PATH جوه الـ container، فـ [[pipx ensurepath]] بيضيفه. على جهازك العادي غالبًا مش هيظهر.

---

## ٦. الـ solCode: أمر [[hi]] بـ click

~~~python
import click

@click.command()
@click.argument("name")
@click.option("--shout", is_flag=True, help="uppercase")
def cli(name: str, shout: bool) -> None:
    """Say hello."""
    msg = f"hello {name}"
    click.echo(msg.upper() if shout else msg)
~~~

- [[@]] قبل اسم = **decorator**: دالة بتلف الدالة اللي تحتها وتزوّد عليها. التلاتة هنا بيتقروا من تحت لفوق، بس النتيجة: [[cli]] بقت أمر ترمنال.
- [[@click.command()]]: حوّل [[cli]] لأمر. ومن غير الـ decorator ده [[cli]] دالة عادية محتاجة arguments.
- [[@click.argument("name")]]: argument إجباري بالترتيب، وبيتبعت للدالة في [[name]].
- [[@click.option("--shout", is_flag=True, ...)]]: option اختياري. [[is_flag=True]] يعني مالوش قيمة: موجود = [[True]]، مش موجود = [[False]]. و [[help]] النص اللي بيظهر في [[--help]].
- [["""Say hello."""]]: الـ docstring بقى وصف الأمر في [[--help]].
- [[click.echo]] زي [[print]] بس بيتعامل أحسن مع الـ encoding والـ pipes.
- [[msg.upper() if shout else msg]]: لو [[shout]] حروف كبيرة، غير كده زي ما هي.

وفي [[pyproject.toml]] زوّدت سطرين: [[dependencies = ["click>=8"] ]] و [[hi = "tidy_tools.hello:cli"]] (هنا الدالة اسمها [[cli]] مش [[main]]). ونتيجة التشغيل في [[python:3.13-slim]]:

~~~text الناتج
$ hi Sara --shout
HELLO SARA
$ hi Sara
hello Sara
$ hi
Usage: hi [OPTIONS] NAME
Try 'hi --help' for help.

Error: Missing argument 'NAME'.
$ echo $?
2
$ hi --help
Usage: hi [OPTIONS] NAME

  Say hello.

Options:
  --shout  uppercase
  --help   Show this message and exit.
~~~

و [[pip list]] بعدها فيه [[click 8.5.0]]: اتسطّب لوحده لأنه مكتوب في [[dependencies]].

---

## ٧. على ويندوز

جربته في venv بـ Python 3.14: [[pip install -e]] عمل [[tidy.exe]] و [[dupes.exe]] و [[hi.exe]] في [[venv\Scripts]]، و [[hi.exe Sara --shout]] طبع [[HELLO SARA]]. الفرق الوحيد: سطر الـ usage في [[tidy --help]] بقى فيه المسار الكامل:

~~~text الناتج (Windows، Python 3.14)
usage: python.exe C:\Users\ali\...\venvw\Scripts\tidy
       [-h] [--apply] [folder]
~~~

ده سلوك جديد في argparse بتاع 3.14 (بيكتب إزاي البرنامج اتشغّل). الحل لو عايز الاسم ثابت: [[argparse.ArgumentParser(prog="tidy")]].

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[[project] ]] | الاسم والنسخة والمكتبات وأقل Python |
| [[[project.scripts] ]] | [[الأمر = "موديول:دالة"]]، والتسطيب بيعمل ملف في [[bin]] أو [[Scripts]] |
| [[[build-system] ]] | مين بيبني الـ package (هنا setuptools) |
| [[pip install -e .]] | جوه venv، والتعديلات بتبان على طول، مناسب وانت بتطوّر |
| [[pipx install .]] | venv لوحده للأداة، والأوامر في [[~/.local/bin]]، نسخة ثابتة لحد ما تسطّب تاني |`,
          lines: [
            R`بداية جدول [[[project] ]] في TOML: كل اللي تحته لحد العنوان الجاي هو بيانات الحزمة (metadata) اللي pip و pipx بيقروها، زي الاسم والنسخة والمكتبات.`,
            R`اسم التوزيعة (distribution): ده اللي بيظهر في [[pip list]] و [[pipx list]] وبتكتبه في [[pip uninstall tidy-tools]]. ومش لازم يبقى زي اسم الموديول اللي بتعمله import: هنا الاسم فيه شرطة والفولدر [[tidy_tools]] فيه underscore، والـ import بيمشي على اسم الفولدر.`,
            R`نسخة الحزمة، وهي إجبارية في [[[project] ]]: لو شلتها البناء بيقف بخطأ إن [[project.version]] مش موجودة (جربتها). بتظهر في [[pip list]]، وبتزوّدها لما تطلّع تعديل عشان تعرف أنهي نسخة متسطّبة على أنهي جهاز.`,
            R`جملة قصيرة بتتسجل في بيانات الحزمة كـ Summary وبتظهر في [[pip show tidy-tools]]. مالهاش دعوة بـ [[tidy --help]]: ده بيجي من الـ description اللي في argparse جوه الكود.`,
            R`أقل نسخة Python الحزمة دي تشتغل عليها. لو حد حاول يسطّبها على Python أقدم، pip و uv بيرفضوا التسطيب من الأول برسالة واضحة (جربت رقم أكبر من اللي عندي ووقف)، بدل ما تتسطّب وتقع بعدين على syntax جديد مش موجود في النسخة القديمة.`,
            R`المكتبات اللي الكود بيعملها import من بره المكتبة القياسية، كل واحدة نص زي [["requests>=2.31"]]. هنا فاضية لأن السكربتات دي مستخدمة المكتبة القياسية بس. pipx بيسطّب اللي هنا جوه الـ venv بتاع الأداة؛ ولو نسيت مكتبة، التسطيب هيعدّي والأمر هيقع وقت التشغيل بـ ModuleNotFoundError.`,
            R`الجدول اللي بيحوّل دوال لأوامر: كل سطر تحته معناه «اعمل أمر بالاسم ده في فولدر [[bin]] (أو [[Scripts]] على ويندوز) بينادي الدالة دي». من غيره الحزمة بتتسطّب كمكتبة تعملها import بس، ومفيش أمر في الترمنال.`,
            R`الأمر [[tidy]] بينادي [[main]] في [[tidy_tools/organize.py]]. الشكل [[موديول:دالة]]: قبل النقطتين مسار الموديول بالنقط، وبعدها اسم الدالة. الملف اللي بيتولّد بيعمل [[sys.exit(main())]]، فالرقم اللي main بترجّعه بيبقى الـ exit code. ولو اسم الدالة غلط، التسطيب بيعدّي عادي والأمر بيقع أول ما تشغّله بـ ImportError (جربتها).`,
            R`أمر تاني من نفس الحزمة بيشاور على [[main]] في [[dupes.py]]. تقدر تحط أوامر قد ما تحب هنا، وكلهم بيتسطّبوا مع بعض في نفس الـ venv وبيشاركوا نفس الـ dependencies.`,
            R`بداية جدول [[[build-system] ]]: بيقول لـ pip «الحزمة دي بتتبني بالأداة دي». pip بيقراه الأول، يجهّز الأداة في بيئة بناء مؤقتة، ويطلب منها تعمل الـ wheel اللي هيتسطّب.`,
            R`الحزم اللي محتاجينها وقت البناء بس، مش وقت التشغيل. pip بيسطّب [[setuptools]] نسخة 68 أو أحدث في بيئة البناء المؤقتة، فمش محتاج تسطّبه انت. والحد الأدنى بيضمن نسخة بتفهم جدول [[[project] ]] (setuptools بقى يفهمه من نسخة 61).`,
            R`اسم الموديول جوه setuptools اللي pip بينادي عليه عشان يبني ([[setuptools.build_meta]] هو الـ backend الرسمي بتاعه). لو الاسم غلط، البناء بيفشل وهو بيعمل import للـ backend. ولو جدول [[[build-system] ]] كله مش موجود، pip بيفترض setuptools لوحده.`,
          ],
          sol: R`جربته على أوبونتو 24.04. بعد [[pip install -e ./tidy-tools]] في venv، فولدر [[venv/bin]] بقى فيه [[tidy]] و [[dupes]]، و [[tidy --help]] طبع [[usage: tidy [-h] [--apply] [folder]]]، و [[dupes /tmp]] طبع [[scanning /tmp]] و exit 0. والملف [[venv/bin/tidy]] نفسه 8 سطور، أهمهم [[from tidy_tools.organize import main]] و [[sys.exit(main())]].

[[pipx install ./tidy-tools]]:

[[installed package tidy-tools 0.1.0, installed using Python 3.12.3]]
[[These apps are now globally available]] و [[- dupes]] و [[- tidy]]

و [[uv tool install ./tidy-tools]] طلّع [[Installed 2 executables: dupes, tidy]]. ولما [[~/.local/bin]] مكانش في الـ PATH حذّرني: [[warning: ... is not on your PATH ... or uv tool update-shell]]، و [[uv tool update-shell]] بيحلها.

وعلى ويندوز [[pip install -e]] عمل [[tidy.exe]] و [[dupes.exe]] في [[venv\Scripts]] وشغالين. بس مع Python 3.14 سطر الـ usage بقى [[usage: python.exe C:\...\venv\Scripts\tidy [-h] [--apply] [folder]]]: argparse في 3.14 بقى يكتب إزاي البرنامج اتشغّل. الأمر شغال عادي، ولو عايز الاسم ثابت اكتب [[argparse.ArgumentParser(prog="tidy", ...)]].

والأمر [[hi]] بـ click (الكود تحت): [[hi Sara --shout]] طبع [[HELLO SARA]]، و [[hi]] من غير اسم: [[Error: Missing argument 'NAME'.]] و exit 2. و click اتسطّب لوحده لأنه في dependencies.`,
          solCode: R`# src/tidy_tools/hello.py
import click

@click.command()
@click.argument("name")
@click.option("--shout", is_flag=True, help="uppercase")
def cli(name: str, shout: bool) -> None:
    """Say hello."""
    msg = f"hello {name}"
    click.echo(msg.upper() if shout else msg)

# وفي pyproject.toml:
#   dependencies = ["click>=8"]
#   [project.scripts]
#   hi = "tidy_tools.hello:cli"`
        },
        {
          cmd: "# /// script",
          title: "سكربت ملف واحد شايل الـ dependencies بتاعته",
          desc: R`سكربت محتاج [[requests]] و [[rich]]: لازم venv و pip install قبل ما يشتغل، والمكتبات مكتوبة في مكان تاني. PEP 723 بيحطهم جوه السكربت نفسه في تعليق بشكل معيّن: [[# /// script]] و [[# dependencies = [...] ]] و [[# ///]].

[[uv run script.py]] بيقرا التعليق ده، ويعمل بيئة مؤقتة فيها المكتبات (ويحفظها في cache للمرة الجاية)، ويشغّل. ملف واحد تبعته لحد، يشغّله بأمر واحد. و [[pipx run script.py]] بيفهم نفس الشكل.`,
          example: R`#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "requests<3",
#   "rich",
# ]
# ///
import sys
import requests
from rich.console import Console
from rich.table import Table
packages = sys.argv[1:] or ["requests", "fastapi", "pytest"]
table = Table(title="Latest on PyPI")
table.add_column("package")
table.add_column("version", justify="right")
for name in packages:
    r = requests.get(f"https://pypi.org/pypi/{name}/json", timeout=10)
    table.add_row(name, r.json()["info"]["version"] if r.ok else f"HTTP {r.status_code}")
Console().print(table)`,
          try: R`سطّب uv ([[pipx install uv]] أو من موقعه). شغّل [[uv run pypi_versions.py]] مرتين بـ [[time]]. وبعدين [[chmod +x pypi_versions.py]] و [[./pypi_versions.py typer no-such-pkg-xyz-123]]. وجرّب [[uv init --script new_tool.py]] و [[uv add --script new_tool.py httpx]] وبص على أول الملف.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سكربت أوله [[# /// script]] وفيه [[# dependencies = ["six==1.16.0"]]] و [[# requires-python = ">=3.12"]]. شغّله بـ [[uv run s723.py]] وبعدين بـ [[python s723.py]] في venv فاضي.`, done: R`[[uv run]] عمل بيئة مؤقتة وسطّب six وطبع [[six 1.16.0]] ونسخة Python اللي اختارها (uv 0.10.7 اختار 3.12.12 عندي لأنها مطابقة للشرط)، و [[python]] العادي وقع بـ [[ModuleNotFoundError]] لأن الـ metadata ده تعليق بالنسبة له.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** من [[uv add --help]] لاقي إزاي تزوّد مكتبة لسكربت PEP 723 من الترمنال ([[--script]])، وجرّب [[uv add --script s723.py requests==2.32.3]].`, done: R`القسم في أول السكربت اتحدّث لوحده وبقى فيه [[requests==2.32.3]]، ومحتاجتش تكتبه بإيدك، و [[uv run]] بعدها شغال.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** كتبت القسم بـ [[# ///script]] (من غير مسافة) أو نسيت [[# ///]] اللي بيقفل. شغّل [[uv run]].`, done: R`القسم اتجاهل أو طلع خطأ والمكتبة متسطّبتش، فعرفت إن الشكل لازم يبقى بالظبط زي الـ PEP: [[# /// script]] وسطور كلها بتبدأ بـ [[#]] و [[# ///]] لوحدها.` },
            { lvl: 'تحدي', t: R`**ابني:** سكربت ملف واحد [[weather.py]] بـ PEP 723 (httpx بنسخة ثابتة) و argparse، وبيشتغل على أي جهاز عليه uv من غير أي تجهيز، ومعاه shebang [[#!/usr/bin/env -S uv run --script]] على لينكس.`, done: R`على لينكس [[./weather.py Cairo]] بيشتغل بعد [[chmod +x]]، وعلى ويندوز [[uv run weather.py Cairo]]، وتشغيله تاني أسرع بكتير (البيئة متكيّشة).` },
          ],
          deep: {
            why: R`السكربت الصغير اللي محتاج مكتبة واحدة كان بيعمل واحدة من اتنين: يا تسطّب المكتبة على النظام (ممنوع على أوبونتو الجديد، درس «externally-managed-environment»)، يا venv لكل سكربت. PEP 723 بيخلي السكربت مكتفي بنفسه.`,
            how: R`البلوك لازم يبدأ بـ [[# /// script]] بالظبط وينتهي بـ [[# ///]]، وكل سطر بينهم بيبدأ بـ [[#]]. اللي جواه TOML: [[requires-python]] و [[dependencies]] بنفس شكل pyproject.toml. ولأنهم تعليقات، Python العادي بيتجاهلهم.

[[uv run]] أول مرة بيحمّل المكتبات وبيحفظها في cache، والمرات اللي بعدها مش بتحمّل حاجة (الوقت الباقي هو طلبات السكربت نفسه). ولو [[requires-python]] أحدث من الموجود عندك، uv ممكن يحمّل Python نفسه.

[[#!/usr/bin/env -S uv run --script]]: [[-S]] بيخلي env يقسم الكلام لأكتر من argument (من غيرها env بيدوّر على برنامج اسمه [["uv run --script"]] كله). بعد chmod، [[./pypi_versions.py]] بيشتغل كأي أمر.

[[uv add --script file.py httpx]] بيضيف المكتبة للبلوك (ويعمله لو مش موجود)، و [[uv init --script]] بيعمل ملف جديد بالبلوك فاضي. و [[uv lock --script]] بيثبّت النسخ بالظبط في ملف lock جنبه لو عايزه يشتغل بنفس النسخ بعد سنة.

[[r.ok]] بدل [[raise_for_status]] هنا لأن package مش موجودة نتيجة عادية في الجدول مش error.`,
            when: "سكربت ملف واحد محتاج مكتبة أو اتنين، بتشاركه مع حد أو بتشغّله على أكتر من جهاز. لو بقى كذا ملف، اعمله package (الدرس اللي فات).",
            mistakes: R`البلوك مش في أول الملف أو فيه سطر من غير [[#]] فيتجاهل من غير error، والسكربت يقع بـ [[ModuleNotFoundError]]. و [[python3 script.py]] على أمل إنه يسطّب: Python مبيقراش البلوك. والـ shebang من غير [[-S]].`
          },
          teach: R`## السكربت بيعمل إيه؟

بياخد أسماء packages من الترمنال (أو ٣ افتراضيين)، ويسأل PyPI (المخزن اللي [[pip]] بيحمّل منه) عن آخر نسخة لكل واحدة، ويطبعهم في جدول. وبيحتاج مكتبتين مش في Python الأساسي: [[requests]] للطلبات و [[rich]] للجدول. والجديد في الدرس إن المكتبتين مكتوبين **جوه السكربت نفسه**.

---

## ١. الـ shebang

~~~python
#!/usr/bin/env -S uv run --script
~~~

أول سطر بيبدأ بـ [[#!]] (اسمه shebang) بيقول للينكس والماك «شغّل الملف ده بالبرنامج ده» لما تكتب [[./pypi_versions.py]]. ونفكّه:

| الحتة | معناها |
|---|---|
| [[/usr/bin/env]] | برنامج بيدوّر على الأمر اللي بعده في الـ PATH (بدل ما تكتب مسار uv الكامل) |
| [[-S]] | split: قسّم الكلام اللي بعدي على المسافات لأكتر من argument |
| [[uv run --script]] | البرنامج اللي هيشغّل الملف، و [[--script]] معناها «اعتبره سكربت PEP 723» |

من غير [[-S]]، الكيرنل بيبعت كل اللي بعد [[env]] كـ argument **واحد**، فـ env يدوّر على برنامج اسمه حرفيًا [["uv run --script"]] بالمسافات، ومش هيلاقيه. وعلى ويندوز السطر ده مجرد تعليق، وبتشغّل بـ [[uv run pypi_versions.py]].

---

## ٢. بلوك PEP 723

~~~python
# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "requests<3",
#   "rich",
# ]
# ///
~~~

PEP (اختصار Python Enhancement Proposal) وثيقة رسمية بتضيف حاجة لـ Python، و 723 رقمها. القواعد:

- يبدأ بـ [[# /// script]] بالظبط، وينتهي بـ [[# ///]].
- كل سطر بينهم بيبدأ بـ [[#]]، فـ Python العادي شايفهم تعليقات ومبيعملش بيهم حاجة.
- اللي بعد [[#]] هو TOML، بنفس شكل [[pyproject.toml]] (الدرس اللي فات).
- [[requires-python = ">=3.11"]]: أقل نسخة. لو اللي عندك أقدم، uv ممكن يحمّل نسخة مناسبة.
- [[dependencies]]: [["requests<3"]] يعني أي نسخة أقل من 3 (عشان تغيير كبير في نسخة 3 ميكسرش السكربت)، و [["rich"]] أي نسخة.

---

## ٣. الكود نفسه

~~~python
import sys
import requests
from rich.console import Console
from rich.table import Table
packages = sys.argv[1:] or ["requests", "fastapi", "pytest"]
~~~

- [[sys.argv]] list الكلام اللي اتكتب في الترمنال، وأوله اسم السكربت. [[sys.argv[1:] ]] كل اللي بعد الاسم.
- [[or]]: لو الـ list فاضية (مكتبتش أسماء) فهي false، فبياخد اللي بعد [[or]]. يعني «الأسماء، أو اللستة دي».
- [[Console]] الحتة اللي بتطبع بألوان في rich، و [[Table]] الجدول.

~~~python
table = Table(title="Latest on PyPI")
table.add_column("package")
table.add_column("version", justify="right")
~~~

جدول بعنوان، وعمودين. [[justify="right"]] بيخلي الأرقام محاذية يمين عشان النقط تيجي تحت بعض.

~~~python
for name in packages:
    r = requests.get(f"https://pypi.org/pypi/{name}/json", timeout=10)
    table.add_row(name, r.json()["info"]["version"] if r.ok else f"HTTP {r.status_code}")
Console().print(table)
~~~

- [[f"...{name}..."]]: f-string، [[{name}]] بيتبدّل بقيمة المتغير. فالرابط بيبقى [[https://pypi.org/pypi/requests/json]]: PyPI بيرجّع بيانات أي package كـ JSON على الشكل ده.
- [[timeout=10]]: لو مفيش رد في 10 ثواني ارمي error بدل ما تستنى للأبد.
- [[r.ok]]: [[True]] لو الكود أقل من 400. ولو الـ package مش موجودة PyPI بيرد 404، و [[r.ok]] بـ [[False]]، فبنكتب [[HTTP 404]] في الجدول بدل ما السكربت يقع.
- [[r.json()["info"]["version"] ]]: حوّل الرد لـ dict، وخد منه [[info]]، ومنها [[version]].
- [[A if شرط else B]]: لو الشرط صح A، غير كده B، في سطر واحد.
- [[Console().print(table)]]: اطبع الجدول.

---

## ٤. تشغيله بـ uv

جربته في [[python:3.13-slim]] (uv 0.12.23 متسطّب بـ pip جوه الـ container):

~~~bash
time uv run pypi_versions.py
~~~

~~~text الناتج (أول مرة)
Downloading pygments (1.2MiB)
 Downloaded pygments
Installed 9 packages in 27ms
    Latest on PyPI
┏━━━━━━━━━━┳━━━━━━━━━┓
┃ package  ┃ version ┃
┡━━━━━━━━━━╇━━━━━━━━━┩
│ requests │  2.34.2 │
│ fastapi  │ 0.142.2 │
│ pytest   │   9.1.1 │
└──────────┴─────────┘

real	0m4.057s
~~~

ليه ٩ مش ٢؟ [[requests]] و [[rich]] نفسهم محتاجين مكتبات تانية (زي [[urllib3]] و [[idna]] و [[pygments]] اللي بيلوّن)، و uv سطّبهم كلهم. و [[time]] قبل أي أمر بيطبع مدته: [[real]] الوقت الحقيقي اللي عدّى.

المرة التانية: نفس الجدول من غير ولا سطر تحميل، و [[real 0m1.077s]]. البيئة اتحفظت في الـ cache بتاع uv، واللي فاضل هو التلات طلبات لـ PyPI.

---

## ٥. كأمر لوحده

~~~bash
chmod +x pypi_versions.py
./pypi_versions.py typer no-such-pkg-xyz-123
~~~

[[chmod +x]] بيدّي الملف صلاحية التشغيل (x = execute)، و [[./]] يعني «الملف اللي في الفولدر ده». الـ shebang اشتغل:

~~~text الناتج
          Latest on PyPI
┏━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━┓
┃ package             ┃  version ┃
┡━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━┩
│ typer               │   0.27.3 │
│ no-such-pkg-xyz-123 │ HTTP 404 │
└─────────────────────┴──────────┘
~~~

---

## ٦. uv بيكتب البلوك بداله

~~~bash
uv init --script new_tool.py
uv add --script new_tool.py httpx
head -8 new_tool.py
~~~

~~~text الناتج
# /// script
# requires-python = ">=3.13"
# dependencies = [
#     "httpx>=0.28.1",
# ]
# ///
~~~

[[uv init --script]] عمل ملف جديد بالبلوك (و [[requires-python]] = نسخة Python اللي عندك)، و [[uv add --script]] زوّد [[httpx]] بأقل نسخة هي آخر نسخة وقتها.

---

## ٧. والدليل إن Python العادي مبيقراش البلوك

~~~bash
python3 pypi_versions.py
~~~

~~~text الناتج (نفس الـ container النضيف)
    import requests
ModuleNotFoundError: No module named 'requests'
~~~

البلوك مجرد تعليقات. اللي بيفهمه أدوات زي [[uv run]] و [[pipx run]].

### على ويندوز

جربته في PowerShell بـ uv متسطّب في venv: أول مرة [[Installed 9 packages]] وطلع نفس الجدول (بإطار رفيع بدل التقيل)، في 8.8 ثانية، والتانية 1.5 ثانية. والـ shebang و [[chmod]] مالهمش لازمة هناك.

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[#!/usr/bin/env -S uv run --script]] | على لينكس وماك: [[./script.py]] يتشغّل بـ uv |
| [[# /// script]] ... [[# ///]] | المكتبات ونسخة Python جوه السكربت، كتعليقات |
| [[uv run script.py]] | يقرا البلوك، يعمل بيئة (ويحفظها cache)، يشغّل |
| [[uv add --script f.py pkg]] | يضيف مكتبة للبلوك من غير ما تكتبه بإيدك |
| [[python3 script.py]] | بيتجاهل البلوك، فالمكتبات لازم تبقى متسطبة |`,
          lines: [
            R`[[sys]] من المكتبة القياسية، ومستخدمين منه [[sys.argv]] بس: أسماء الـ packages اللي كتبتها بعد اسم السكربت في الترمنال.`,
            R`مكتبة HTTP من بره المكتبة القياسية، ومكتوبة في بلوك [[dependencies]] فوق ([["requests<3"]] يعني أي نسخة قبل 3، عشان نسخة كبيرة جديدة متكسرش السكربت). [[uv run]] بيسطّبها في البيئة المؤقتة قبل ما السطر ده يتنفّذ؛ ولو شغّلت بـ [[python3]] عادي ومش متسطّبة هتقع هنا بـ ModuleNotFoundError.`,
            R`[[Console]] من مكتبة [[rich]]: هي اللي بتطبع في الترمنال بألوان وتنسيق، وبتعرف ترسم الجدول بخطوط. و rich برضه مكتوبة في البلوك فوق، فـ uv بيجيبها.`,
            R`[[Table]] من rich: كائن جدول بتضيفله أعمدة وصفوف، و rich بيحسب عرض كل عمود ويرسم الحدود لوحده بدل ما تظبط المسافات بإيدك.`,
            R`الأسماء من الترمنال: [[argv[1:] ]] كل اللي بعد اسم السكربت. ولو مكتبتش حاجة، اللستة دي فاضية، واللستة الفاضية بتتحسب False، فـ [[or]] بترجّع اللستة الافتراضية. كده [[./pypi_versions.py typer]] بيسأل عن typer بس، ومن غير arguments بيسأل عن التلاتة.`,
            R`جدول جديد فاضي، و [[title]] بيتطبع فوقه في النص. لسه مفيهوش أعمدة ولا صفوف.`,
            R`أول عمود اسمه [[package]]، والاسم ده بيبقى عنوان العمود في أول صف. الأعمدة بتتعرّف قبل الصفوف، وكل صف بعد كده بياخد قيمة لكل عمود بنفس الترتيب.`,
            R`عمود النسخة، و [[justify="right"]] بيخلي النص لازق في يمين العمود، فالأرقام بتيجي تحت بعض ومقروءة. الافتراضي شمال.`,
            R`بنلف على كل اسم في اللستة: طلب واحد لكل package، وبعده صف في الجدول.`,
            R`بنسأل PyPI عن بيانات الـ package كـ JSON على الرابط ده (فيه اسمها). و [[timeout=10]] مهمة: requests من غيرها ممكن تستنى للأبد لو السيرفر مردّش، والسكربت يفضل معلّق.`,
            R`بنضيف صف: الاسم، وبعده تعبير شرطي. [[r.ok]] بتبقى True لو الـ status أقل من 400، فساعتها بنقرا النسخة من الـ JSON ([[info]] وجواها [[version]]). ولو الـ package مش موجودة PyPI بيرد 404، فبنكتب [[HTTP 404]] بدل ما نحاول نقرا [[info]] من رد مفيهوش ونقع.`,
            R`بنعمل [[Console]] ونطبع الجدول كله مرة واحدة بعد ما الصفوف خلصت، فـ rich يحسب عرض الأعمدة من كل القيم. لو استخدمت [[print]] العادية هتطبع [[<rich.table.Table object at ...>]] مش الجدول (جربتها).`,
          ],
          sol: R`جربته بـ uv 0.12 على لينكس بعد [[uv cache clean]]. أول [[uv run]] كتب [[Downloading pygments (1.2MiB)]] و [[Installed 9 packages in 33ms]] وبعدين الجدول:

[[│ requests │  2.34.2 │]]
[[│ fastapi  │ 0.142.2 │]]
[[│ pytest   │   9.1.1 │]]

في 4.6 ثانية. التانية 1.6 ثانية، ومحمّلتش حاجة؛ الباقي هو التلات طلبات لـ PyPI. (النسخ هتبقى أحدث عندك.)

[[./pypi_versions.py typer no-such-pkg-xyz-123]] اشتغل من الـ shebang وطلع [[typer 0.27.2]] و [[no-such-pkg-xyz-123  HTTP 404]].

[[uv init --script new_tool.py]] عمل ملف أوله [[# /// script]] و [[# requires-python = ">=3.13"]] (نسخة Python اللي عندي، عندك هتبقى نسختك) و [[# dependencies = []]] ودالة main. وبعد [[uv add --script new_tool.py httpx]] بقى [[#     "httpx>=0.28.1",]] جوه dependencies.

و [[pipx run pypi_versions.py requests]] على أوبونتو 24.04 (pipx 1.4.3) فهم البلوك وطبع الجدول. أما [[python3 pypi_versions.py]] على نفس الجهاز النضيف فوقع بـ [[ModuleNotFoundError: No module named 'requests']]: Python العادي مبيقراش البلوك.

على ويندوز الـ shebang و chmod مالهمش لازمة: [[uv run pypi_versions.py]] بس.`
        },
        {
          cmd: "cron و Task Scheduler",
          title: "شغّل السكربت لوحده كل يوم",
          desc: R`على لينكس (والسيرفرات) [[cron]]: سطر في [[crontab -e]] فيه الميعاد (دقيقة، ساعة، يوم في الشهر، شهر، يوم في الأسبوع) والأمر. على ويندوز Task Scheduler، ومن الترمنال [[schtasks]]. على ماك cron شغال، والطريقة الرسمية launchd.

وأهم حاجة: البيئة اللي cron بيشغّل فيها فقيرة جدًا. مفيش venv متفعّل، والـ PATH قصير، ومفيش [[~/.bashrc]]، والفولدر الحالي هو الـ home. فكل حاجة بمسار كامل، والناتج والأخطاء يتكتبوا في ملف.`,
          example: R`# Linux (and WSL):
crontab -e
# كل يوم الساعة 2 بالليل:
0 2 * * * cd /home/sara/scripts && .venv/bin/python backup_zip.py /home/sara/projects /home/sara/backups >> logs/backup.log 2>&1
# كل 5 دقايق، ومتبدأش نسخة تانية لو اللي قبلها لسه شغالة:
*/5 * * * * /usr/bin/flock -n /tmp/uptime.lock /usr/bin/python3 /home/sara/scripts/uptime_check.py /home/sara/scripts/urls.txt >> /home/sara/scripts/logs/uptime.log 2>&1
crontab -l
journalctl -u cron -n 20
# Windows (PowerShell):
schtasks /Create /TN "Backup" /SC DAILY /ST 02:00 /TR "C:\Users\sara\scripts\.venv\Scripts\python.exe C:\Users\sara\scripts\backup_zip.py C:\Users\sara\Documents D:\backups"
schtasks /Query /TN "Backup" /V /FO LIST
schtasks /Run /TN "Backup"`,
          try: R`حاكي بيئة cron من غير ما تستنى: من الـ home شغّل [[env -i HOME=$HOME PATH=/usr/bin:/bin /bin/sh -c "python3 uptime_check.py urls.txt"]] وشوف الرسالة. وبعدين نفس الأمر بـ [[cd /full/path && ...]]. وجرّب الـ lock: [[flock -n /tmp/u.lock sleep 30 &]] وبعدها على طول [[flock -n /tmp/u.lock echo second; echo $?]]. ولو عايز cron بجد: سطر [[* * * * * date >> /tmp/cron-test.txt]] واستنى دقيقتين. ده كله لينكس (و WSL)؛ على ويندوز جرّب أوامر schtasks اللي في المثال على سكربت تجربة، وامسح الـ task بعدها بـ [[schtasks /Delete /TN "Backup" /F]].`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** إمتى بيشتغل كل سطر: [[*/15 * * * *]] و [[0 3 * * 1]] و [[30 8 1 * *]] و [[0 9-17 * * 1-5]]؟`, done: R`كل ربع ساعة، و ٣ الفجر كل اتنين، و ٨:٣٠ أول كل شهر، وكل ساعة من ٩ لـ ٥ أيام الاتنين للجمعة. واتأكدت بـ [[man 5 crontab]] إن الحد صفر والاتنين واحد.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** السكربت شغال من الترمنال وفي cron مبيعملش حاجة. اكتب سطر cron بيحل التلات أسباب المشهورة: [[PATH]] قصير، والفولدر الحالي، والناتج اللي محدش بيشوفه.`, done: R`السطر فيه المسار الكامل لـ Python الـ venv والسكربت، وبيعتمد على [[Path(__file__).parent]] مش الفولدر الحالي، و [[>> ~/logs/job.log 2>&1]] في آخره، وبعد أول تشغيل اللوج فيه الناتج والأخطاء.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** في [[man 5 crontab]] دوّر على معنى [[%]] في سطر الأمر. ليه [[date +%F]] جوه crontab بيبوظ؟`, done: R`[[%]] في سطر cron بتتحوّل لسطر جديد والباقي بيروح stdin، فلازم تكتبها [[\%]]، أو تحط الأمر كله في سكربت وتنادي السكربت. واخترت السكربت.` },
            { lvl: 'تطبيق', t: R`**ابني:** على ويندوز اعمل مهمة بـ [[schtasks /Create /SC DAILY /ST 09:00 /TN "lab\py-report" /TR "..."]] بتشغّل سكربت بـ Python الـ venv، وبعدين [[schtasks /Query /TN "lab\py-report" /V /FO LIST]] و [[schtasks /Run]] و [[schtasks /Delete]].`, done: R`المهمة اتعملت وظهرت في Task Scheduler، و [[/Run]] شغّلها وكتبت اللوج، و [[Last Result]] بقى [[0]]، وبعدين مسحتها بـ [[/Delete /F]].` },
            { lvl: 'تحدي', t: R`**ابني:** قفل عشان التشغيل مايتداخلش: السكربت بيعمل [[job.lock]] بـ [[open(path, "x")]] في الأول ويمسحه في [[finally]]، ولو موجود ومن أكتر من ساعة يعتبره قديم.`, done: R`تشغيلتين في نفس الوقت: التانية بتطبع «شغال بالفعل» وتخرج بـ ٠، ولو قتلت الأولى بالعافية القفل القديم بيتشال بعد ساعة، والتشغيل العادي بيمسح القفل حتى لو حصل exception.` },
          ],
          deep: {
            why: R`سكربت الـ backup والتنضيف ومراقبة المواقع فايدتهم إنهم يشتغلوا من غير ما تفتكر. وأغلب مشاكل «السكربت شغال لما أشغّله وبيفشل في cron» سببها واحد: البيئة مختلفة.`,
            how: R`الميعاد: [[0 2 * * *]] الدقيقة 0 الساعة 2 كل يوم. [[*/5 * * * *]] كل 5 دقايق. [[0 9 * * 1-5]] 9 الصبح من الاتنين للجمعة. [[0 3 1 * *]] أول كل شهر. الموقع crontab.guru بيشرح أي سطر.

[[cd /home/sara/scripts && ...]]: كده المسارات النسبية جوه الأمر وجوه السكربت شغالة. و [[.venv/bin/python]] مباشرة بدل activate (cron مش بيقرا activate). والـ [[python3]] و [[flock]] بمسارهم الكامل.

[[>> log 2>&1]]: الـ stdout والـ stderr الاتنين في ملف. من غيرها الناتج بيتبعت إيميل محلي محدش بيقراه، أو بيضيع.

[[flock -n file]]: لو نسخة قديمة لسه شغالة وماسكة الـ lock، الجديدة بتخرج على طول بـ 1 بدل ما تشتغل جنبها (uptime كل 5 دقايق وموقع معلّق = نسخ بتتراكم).

متغيرات البيئة: cron مبيقراش [[~/.bashrc]]، فالأسرار في [[.env]] جنب السكربت (درس «os.environ و .env») أو سطر [[API_TOKEN=...]] فوق في الـ crontab.

[[journalctl -u cron]] بيوريك cron شغّل إيه وإمتى (على بعض التوزيعات اسم الخدمة [[crond]]، أو [[grep CRON /var/log/syslog]]).

ويندوز: [[/SC DAILY /ST 02:00]] كل يوم 2 بالليل، و [[/TR]] الأمر بمسارات كاملة. الـ task بيبدأ في [[C:\Windows\System32]] لو ماحددتش «Start in» من الواجهة، عشان كده المسارات كاملة أو [[Path(__file__)]] جوه السكربت. و [[pythonw.exe]] بدل [[python.exe]] لو مش عايز شباك أسود يظهر، بس ساعتها مفيش console فلازم logging لملف. ولو الجهاز مقفول ساعة الميعاد، من الواجهة فعّل «Run task as soon as possible after a scheduled start is missed».

وليه مش [[while True: ... time.sleep(3600)]]؟ لو السكربت وقع أو الجهاز عمل restart محدش بيشغّله تاني، والذاكرة محجوزة طول الوقت. الـ scheduler بيشغّل نسخة نضيفة كل مرة. ولو محتاج حاجة شغالة على طول فعلًا، خليها service بـ systemd (تاب «VPS»). وعلى السيرفرات الحديثة systemd timers بديل لـ cron فيه logs أحسن.`,
            when: "أي سكربت المفروض يشتغل في ميعاد: backup بالليل، تنضيف كل أسبوع، مراقبة كل 5 دقايق، تقرير أول الشهر.",
            mistakes: R`[[%]] في crontab معناها سطر جديد، فـ [[date +%Y]] لازم تبقى [[date +\%Y]]. ومسارات نسبية أو [[python]] من غير مسار. ومن غير [[>> log 2>&1]] فمتعرفش ليه فشل. وسكربت فيه [[input()]] فيقع بـ EOFError. وتعدّل crontab بإيدك في [[/var/spool/cron]] بدل [[crontab -e]].`
          },
          teach: R`## الفكرة

**cron** برنامج شغال في الخلفية على لينكس طول الوقت، كل دقيقة بيبص في جداول المستخدمين ويشغّل اللي ميعاده جه. والجدول ده اسمه **crontab** (cron table)، وكل سطر فيه = ميعاد + أمر. وعلى ويندوز نفس الشغلانة بيعملها Task Scheduler، وأمره من الترمنال [[schtasks]].

---

## ١. [[crontab -e]]

[[-e]] = edit: بيفتح الـ crontab بتاعك في editor (أول مرة بيسألك تختار nano أو vim). ولما تحفظ وتقفل، [[crontab]] بيفحص الملف ويسلّمه لـ cron. ومتعدّلش الملف بإيدك في [[/var/spool/cron]]: كده مفيش فحص.

---

## ٢. سطر الـ backup: الميعاد

~~~text
0 2 * * * cd /home/sara/scripts && .venv/bin/python backup_zip.py ... >> logs/backup.log 2>&1
~~~

أول ٥ خانات هما الميعاد، بالترتيب ده:

~~~text الخانات الخمسة
0     2     *          *      *
دقيقة  ساعة  يوم الشهر  الشهر  يوم الأسبوع
0-59  0-23  1-31       1-12   0-7 (0 و 7 = الأحد)
~~~

[[*]] يعني «أي قيمة». فـ [[0 2 * * *]] = الدقيقة 0 من الساعة 2، أي يوم، أي شهر = **كل يوم 2:00 بالليل**. وأمثلة تانية:

| السطر | معناه |
|---|---|
| [[*/5 * * * *]] | [[*/5]] = كل 5: الدقيقة 0 و 5 و 10... يعني كل 5 دقايق |
| [[0 9 * * 1-5]] | 9 الصبح، من الاتنين (1) للجمعة (5) |
| [[0 3 1 * *]] | 3 الفجر يوم 1 في كل شهر |

---

## ٣. سطر الـ backup: الأمر

نفكّه بالترتيب اللي الـ shell بينفّذه بيه:

### [[cd /home/sara/scripts &&]]

cron بيشغّل الأمر من الـ home بتاعك. [[cd]] بينقلك لفولدر السكربت الأول، فأي مسار نسبي بعد كده ([[.venv/...]] و [[backup_zip.py]] و [[logs/...]]) بيتحسب من هناك. و [[&&]] يعني «لو اللي قبلي نجح بس»: لو الفولدر مش موجود، مفيش حاجة تتشغّل في مكان غلط.

### [[.venv/bin/python backup_zip.py ...]]

Python بتاع الـ venv **مباشرة**. مفيش [[source .venv/bin/activate]] لأن activate بس بيغيّر الـ PATH عشان [[python]] يشاور على ده، فنكتب المسار وخلاص. وبعده السكربت والـ arguments بتوعه (الفولدر اللي هيتعمله backup، ومكان الـ zip).

### [[>> logs/backup.log 2>&1]]

| الحتة | معناها |
|---|---|
| [[>>]] | ضيف الـ stdout (الناتج العادي) في آخر الملف (مش [[>]] اللي بيمسح القديم) |
| [[2>]] | الـ stderr، وده رقمه 2 (الأخطاء والـ traceback) |
| [[&1]] | «لنفس المكان اللي 1 (الـ stdout) رايح له» |

فالاتنين بيتكتبوا في الـ log. ومن غيرها الأخطاء بتضيع ومتعرفش السكربت فشل ليه.

---

## ٤. السطر التاني: [[flock]]

~~~text
*/5 * * * * /usr/bin/flock -n /tmp/uptime.lock /usr/bin/python3 /home/sara/scripts/uptime_check.py /home/sara/scripts/urls.txt >> /home/sara/scripts/logs/uptime.log 2>&1
~~~

- كل حاجة بمسار كامل، حتى [[python3]] و [[flock]]. ([[command -v flock python3]] على أوبونتو طلع [[/usr/bin/flock]] و [[/usr/bin/python3]].)
- [[flock -n /tmp/uptime.lock COMMAND]]: flock بيمسك «قفل» على الملف ده ويشغّل الأمر، وبيسيب القفل لما الأمر يخلص. ولو حد تاني ماسك القفل، [[-n]] (non-blocking) بيخليه يخرج على طول بـ 1 بدل ما يستنى.

ليه؟ لو موقع معلّق والسكربت أخد 7 دقايق، cron هيشغّل نسخة تانية بعد 5 دقايق والأولى لسه شغالة، والنسخ تتراكم. جربت القفل في [[ubuntu:24.04]]:

~~~bash
flock -n /tmp/u.lock sleep 30 &
flock -n /tmp/u.lock echo second; echo "exit $?"
~~~

~~~text الناتج
exit 1
~~~

الأولى مسكت القفل ونايمة 30 ثانية ([[&]] شغّلها في الخلفية)، فالتانية خرجت بـ 1 ومطبعتش [[second]] خالص. و [[$?]] = الـ exit code بتاع آخر أمر.

---

## ٥. ليه المسارات الكاملة؟ جرّب بيئة cron بنفسك

cron بيشغّل بـ PATH قصير ومن غير [[~/.bashrc]]. تقدر تحاكي ده بـ [[env -i]] (i = ignore environment: ابدأ من غير ولا متغير) وتدّيه بس اللي cron بيدّيه:

~~~bash
cd /tmp
env -i HOME=/home/sara PATH=/usr/bin:/bin /bin/sh -c "python3 uptime_check.py urls.txt"
echo "exit $?"
~~~

~~~text الناتج (ubuntu:24.04)
python3: can't open file '/tmp/uptime_check.py': [Errno 2] No such file or directory
exit 2
~~~

المسار النسبي اتحسب من الفولدر الحالي، مش من فولدر السكربت. ونفس الأمر بـ [[cd]] الأول:

~~~bash
env -i HOME=/home/sara PATH=/usr/bin:/bin /bin/sh -c "cd /home/sara/scripts && /usr/bin/python3 uptime_check.py urls.txt >> logs/uptime.log 2>&1"
cat /home/sara/scripts/logs/uptime.log
~~~

~~~text الناتج
UP    http://127.0.0.1:8001/health             200 in 19 ms
1/1 up
~~~

و [[env -i PATH=/usr/bin:/bin sh -c 'echo $PATH']] طبع [[/usr/bin:/bin]] بس. فأي أمر في [[~/.local/bin]] (زي uv أو pipx) cron مش هيلاقيه إلا بمساره الكامل.

---

## ٦. cron بجد، ومشكلة [[%]]

في نفس الـ container سطّبت cron وحطيت السطور دي بـ [[crontab -u sara]]، واستنيت دقيقة:

~~~text crontab
* * * * * date >> /tmp/cron-test.txt
* * * * * date +%Y >> /tmp/c1.txt
* * * * * date +\%Y >> /tmp/c2.txt
~~~

~~~text الناتج بعد 70 ثانية
$ ls /tmp/*.txt
/tmp/c2.txt
/tmp/cron-test.txt
$ cat /tmp/cron-test.txt /tmp/c2.txt
Tue Oct  6 17:45:02 UTC 2026
2026
~~~

[[c1.txt]] متعملش أصلًا: في crontab علامة [[%]] معناها «سطر جديد»، فالأمر اتقطع عند [[date +]]. لازم تكتبها [[\%]].

---

## ٧. [[crontab -l]] و [[journalctl]]

- [[crontab -l]] (l = list): اعرض الـ crontab بتاعك من غير ما تفتحه. جربته وطبع نفس السطور اللي حطيتها.
- [[journalctl -u cron -n 20]]: [[journalctl]] بيقرا logs الـ systemd، و [[-u cron]] (u = unit) logs خدمة cron بس، و [[-n 20]] آخر 20 سطر. هتلاقي سطر [[CMD (...)]] لكل مرة cron شغّل حاجة. ده متجرّبش هنا لأن الـ container مفيهوش systemd؛ شكل السطر في الـ sol من سيرفر أوبونتو.

---

## ٨. ويندوز: [[schtasks]]

~~~powershell
schtasks /Create /TN "Backup" /SC DAILY /ST 02:00 /TR "C:\Users\sara\scripts\.venv\Scripts\python.exe C:\Users\sara\scripts\backup_zip.py C:\Users\sara\Documents D:\backups"
~~~

| الحتة | معناها |
|---|---|
| [[/Create]] | اعمل task جديدة |
| [[/TN "Backup"]] | Task Name: اسمها |
| [[/SC DAILY]] | Schedule: كل يوم. وفيه كمان [[MINUTE]] و [[HOURLY]] و [[WEEKLY]] و [[MONTHLY]] و [[ONCE]] و [[ONSTART]] و [[ONLOGON]] (من [[schtasks /Create /?]]) |
| [[/ST 02:00]] | Start Time: الساعة كام |
| [[/TR "..."]] | Task Run: الأمر نفسه، بـ Python الـ venv والسكربت بمسارات كاملة |

والمسارات الكاملة هنا مهمة أكتر: الـ task بتبدأ في [[C:\Windows\System32]].

~~~powershell
schtasks /Query /TN "Backup" /V /FO LIST
~~~

[[/Query]] اعرض، و [[/V]] verbose (كل التفاصيل)، و [[/FO LIST]] (Format) كل خانة في سطر. الـ task دي مش هتتعمل على الجهاز هنا (ممنوع نسيب حاجة متجدولة)، فجربت الأمر على task موجودة في ويندوز أصلًا، وده جزء من الناتج:

~~~text الناتج (Windows 11، على \Microsoft\Windows\Defrag\ScheduledDefrag)
Next Run Time:                        N/A
Last Run Time:                        10/3/2026 8:13:30 PM
Last Result:                          0
Task To Run:                          %windir%\system32\defrag.exe -c -h -o -$
~~~

| الخانة | معناها |
|---|---|
| [[Next Run Time]] | الميعاد الجاي |
| [[Last Run Time]] | آخر مرة اشتغلت |
| [[Last Result]] | الـ exit code بتاع آخر تشغيل: [[0]] نجح. و [[267011]] يعني لسه ما اشتغلتش خالص |
| [[Task To Run]] | الأمر اللي في [[/TR]] |

و [[schtasks /Run /TN "Backup"]] بيشغّلها دلوقتي من غير ما تستنى الميعاد، عشان تتأكد إنها شغالة. ولو الاسم مش موجود، [[/Query]] بيطبع [[ERROR: The system cannot find the file specified.]] و exit 1 (جربتها باسم مش موجود). ونتيجة الـ Create والـ Run الحقيقية في الـ sol.

---

## الخلاصة

| | لينكس (cron) | ويندوز (schtasks) |
|---|---|---|
| اعمل / عدّل | [[crontab -e]] | [[schtasks /Create ...]] |
| اعرض | [[crontab -l]] | [[schtasks /Query /TN ... /V /FO LIST]] |
| شغّل دلوقتي | انسخ الأمر وشغّله من [[env -i]] | [[schtasks /Run /TN ...]] |
| حصل إيه | [[journalctl -u cron]] + log السكربت | [[Last Result]] + log السكربت |
| امسح | امسح السطر في [[crontab -e]] | [[schtasks /Delete /TN ... /F]] |

وفي الاتنين: مسارات كاملة، Python الـ venv مباشرة، والناتج والأخطاء في ملف log.`,
          lines: [
            R`بيفتح الـ crontab بتاع اليوزر الحالي في editor (أول مرة على أوبونتو بيسألك تختار editor زي nano). كل سطر فيه ميعاد وأمر، ولما تحفظ وتقفل، cron بيقرا النسخة الجديدة على طول. ومتعدّلش ملفات cron بإيدك في [[/var/spool/cron]]: [[crontab -e]] بيرفض يحفظ ملف صيغته غلط.`,
            R`الخمس خانات [[0 2 * * *]] = الدقيقة 0، الساعة 2، أي يوم، أي شهر، أي يوم في الأسبوع: يعني 2 بالليل كل يوم. [[cd ... &&]] بيدخل فولدر السكربت الأول (cron بيبدأ في الـ home) والأمر مش بيكمّل لو الـ cd فشل. [[.venv/bin/python]] بيشغّل Python بتاع الـ venv مباشرة من غير activate. و [[>> logs/backup.log 2>&1]] بيضيف الـ stdout والـ stderr الاتنين لآخر الـ log بدل ما يضيعوا، وفولدر [[logs]] لازم يكون موجود وإلا الـ shell بيفشل قبل ما السكربت يبدأ.`,
            R`[[*/5]] في خانة الدقيقة = كل 5 دقايق. [[flock -n /tmp/uptime.lock]] بيمسك ملف lock قبل ما يشغّل الأمر، و [[-n]] معناها «لو حد تاني ماسكه متستناش، اخرج على طول». فلو الفحص اللي فات لسه معلّق على موقع بطيء، النسخة الجديدة مش بتبدأ جنبه والنسخ مش بتتراكم. وكل البرامج والملفات بمسار كامل لأن الـ PATH في cron قصير.`,
            R`بيطبع الـ crontab الحالي من غير ما يفتح editor، عشان تتأكد إن السطر اتحفظ زي ما كتبته. وخد بالك: [[crontab -r]] (حرف r جنب e في الكيبورد) بيمسح الـ crontab كله من غير ما يسأل.`,
            R`بيعرض آخر 20 سطر من logs خدمة cron: كل مرة بيشغّل أمر بيكتب سطر فيه الوقت واليوزر والأمر. ده بيقولك هل cron نادى السكربت أصلًا؛ أما ناتج السكربت نفسه فهو في ملف الـ log اللي وجّهتله. ولو التوزيعة بتسمّي الخدمة [[crond]] (زي Fedora) غيّر الاسم.`,
            R`بيعمل task في Task Scheduler اسمها [[Backup]] ([[/TN]] = task name)، و [[/SC DAILY /ST 02:00]] كل يوم الساعة 2 بالليل، و [[/TR]] الأمر اللي هيتشغّل بين علامتين تنصيص: python.exe بتاع الـ venv ومسار السكربت والـ arguments، كلهم مسارات كاملة لأن الـ task مش بيبدأ في فولدر السكربت.`,
            R`بيعرض كل تفاصيل الـ task ([[/V]] = verbose) كقايمة، خاصية في كل سطر ([[/FO LIST]])، بدل جدول عريض متقطّع. أهم سطرين: [[Next Run Time]] عشان تتأكد من الميعاد، و [[Last Result]]: صفر يعني آخر تشغيل خلص بنجاح، وأي رقم تاني يا الـ exit code بتاع السكربت يا كود خطأ من ويندوز.`,
            R`بيشغّل الـ task دلوقتي حالًا من غير ما تستنى الميعاد، بنفس الإعدادات اللي هيشتغل بيها بالليل. كده تكتشف مسار غلط النهارده مش الصبح، وبعدها [[/Query]] تاني تشوف [[Last Result]].`,
          ],
          sol: R`[[env -i ... python3 uptime_check.py urls.txt]] (شغّلته من [[/tmp]]): [[python3: can't open file '/tmp/uptime_check.py': [Errno 2] No such file or directory]] و exit 2. ده بالظبط اللي cron هيعمله: الفولدر الحالي مش فولدر السكربت.

بالـ [[cd /full/path && /usr/bin/python3 uptime_check.py urls.txt >> logs/uptime.log 2>&1]]: exit 0 والـ log فيه [[UP    http://127.0.0.1:18732/health ... 200 in 36 ms]] و [[1/1 up]].

و [[env -i PATH=/usr/bin:/bin sh -c 'echo $PATH']] طبع [[/usr/bin:/bin]] بس: أي حاجة في [[~/.local/bin]] أو [[/usr/local/bin]] (زي uv) مش هتتلاقي.

الـ lock: التاني خرج على طول، ومطبعش [[second]]، و [[$?]] بـ 1.

وجربت cron بجد في container أوبونتو 24.04: سطر [[* * * * * date >> /tmp/cron-test.txt]] كتب التاريخ بعد أقل من دقيقة. وسطر فيه [[date +%Y >> /tmp/c1.txt]] مكتبش أي ملف خالص (الـ [[%]] قطع السطر)، و [[date +\%Y >> /tmp/c2.txt]] كتب [[2026]].

[[journalctl -u cron -n 20]] على سيرفر أوبونتو بيطلّع سطور زي [[CRON[489168]: (sara) CMD (/usr/bin/python3 /home/sara/scripts/uptime_check.py ...)]]: يعني cron شغّل الأمر فعلًا، وأي مشكلة بعد كده هتلاقيها في الـ log بتاع السكربت نفسه. (ده ماتجربش هنا: الـ container مفيهوش systemd.)

و schtasks جربته على ويندوز 11 من غير Admin، بـ task اسمها تجربة ومسحتها بعدها بـ [[schtasks /Delete /TN "..." /F]]. [[/Create]] طبع [[SUCCESS: The scheduled task "..." has successfully been created.]]. [[/Query /V /FO LIST]] طبع [[Next Run Time]] بكرة الساعة 2:00، و [[Last Result: 267011]] (يعني لسه مااشتغلتش). [[/Run]] شغّلها، والـ zip اتعمل في فولدر الـ backups، و [[Last Result]] بقى [[0]].`
        },
        {
          cmd: "retry و backoff",
          title: "سكربت يستحمل النت الوحش والأخطاء المؤقتة",
          desc: R`سكربت بيكلم الشبكة هيقابل أخطاء مؤقتة: السيرفر رجّع 503 لأنه مشغول، أو الاتصال قطع ثانية. محاولة كمان بعد شوية غالبًا بتنجح. بس مش كل خطأ يستاهل محاولة تانية: 404 أو 401 هيفضلوا زي ما هما.

الشكل الصح: retry للأخطاء المؤقتة بس (5xx و 429 ومشاكل الاتصال)، والانتظار بيتضاعف كل مرة (backoff) ومعاه شوية عشوائية (jitter)، وعدد محاولات محدود. ولو كله فشل، رسالة واضحة و exit code غير صفر.`,
          example: R`#!/usr/bin/env python3
"""Download a URL with retries on temporary errors: fetch_retry.py URL"""
import logging
import random
import sys
import time
import urllib.error
import urllib.request
log = logging.getLogger("fetch")
def is_transient(e: Exception) -> bool:
    if isinstance(e, urllib.error.HTTPError):
        return e.code >= 500 or e.code == 429
    return isinstance(e, (urllib.error.URLError, TimeoutError, ConnectionError))
def retry(fn, attempts: int = 4, base: float = 0.5):
    for i in range(1, attempts + 1):
        try:
            return fn()
        except Exception as e:
            if not is_transient(e) or i == attempts:
                raise
            delay = base * 2 ** (i - 1) + random.uniform(0, base)
            log.warning("attempt %d/%d failed (%s), retrying in %.1fs", i, attempts, e, delay)
            time.sleep(delay)
def fetch(url: str) -> bytes:
    with urllib.request.urlopen(url, timeout=5) as r:
        return r.read()
def main() -> int:
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    if len(sys.argv) != 2:
        log.error("usage: fetch_retry.py URL")
        return 2
    try:
        data = retry(lambda: fetch(sys.argv[1]))
    except KeyboardInterrupt:
        log.warning("interrupted")
        return 130
    except Exception as e:
        log.error("giving up: %s", e)
        return 1
    print(f"got {len(data)} bytes")
    return 0
if __name__ == "__main__":
    sys.exit(main())`,
          try: R`محتاج سيرفر بيفشل ساعات. اعمل [[flaky.py]] بـ [[http.server]] بيرجّع 503 لأول طلبين و 200 للتالت، و 404 على [[/missing]] و 500 دايمًا على [[/boom]] (الكود في الحل). شغّل [[python3 fetch_retry.py http://localhost:8001/flaky]]، وبعدين على [[/missing]] و [[/boom]]، وبعد كل واحدة [[echo $?]] (في PowerShell [[$LASTEXITCODE]]). على ويندوز اكتب [[127.0.0.1]] بدل [[localhost]]: السيرفر سامع على 127.0.0.1 بس، وويندوز بيجرب [[::1]] الأول، فكل طلب لـ localhost كان بياخد ثانيتين زيادة (قستها: 2.3 ثانية بدل 0.3).`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**مسألة:** [[delay(attempt) = min(30, 1 * 2 ** attempt)]]. اكتب الأرقام للمحاولات من ٠ لـ ٥، ومجموع الانتظار لو كلهم فشلوا.`, done: R`[[1 2 4 8 16 30]] والمجموع [[61]] ثانية. وعرفت إن الحد الأقصى ([[cap]]) هو اللي بيمنع المحاولة العاشرة تستنى ربع ساعة.` },
            { lvl: 'تطبيق', t: R`**اشرحها:** ليه بنزوّد jitter ([[random.uniform(0, d)]])؟ تخيّل ١٠٠٠ عميل وقعوا في نفس الثانية. اكتب ٣ سطور.`, done: R`كتبت إن من غير jitter الألف هيرجعوا مع بعض بعد ١ و ٢ و ٤ ثواني بالظبط ويوقّعوا السيرفر تاني، وإن الـ jitter بيوزّعهم على الفترة، وجرّبتها بطباعة ١٠ أرقام بـ seed ثابت.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** دالة مزيّفة بتفشل أول ٣ مرات بـ [[ConnectionError]] وبعدين تنجح. شغّل الـ retry عليها وزيّف [[time.sleep]] بلستة بتسجّل الانتظار.`, done: R`نجحت في المحاولة الرابعة، ولستة الانتظار [[[1, 2, 4]]] (من غير jitter)، والاختبار خلص في أقل من ثانية.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** الـ retry ميعيدش على ٤٠٤ أو ٤٠١، ويعيد على ٥٠٣ و ٤٢٩ و timeout. ولو ٤٢٩ فيها [[Retry-After: 5]] يستنى ٥ بالظبط.`, done: R`٦ حالات بـ parametrize خضرا، وعدد النداءات لـ ٤٠٤ = ١ ولـ ٥٠٣ = عدد المحاولات، وانتظار الـ ٤٢٩ = ٥.` },
            { lvl: 'تحدي', t: R`**قارن:** نفس الـ retry بإيدك وبمكتبة [[tenacity]] (نسخة ثابتة). قارن عدد السطور ووضوح الشروط.`, done: R`الاتنين بيعدّوا نفس الاختبارات، وكتبت إمتى تكتبه بإيدك (سكربت ملف واحد) وإمتى المكتبة (شروط كتير ولوج لكل محاولة).` },
          ],
          deep: {
            why: "سكربت بيقع كل ما الـ API يتأخر ثانية بيصحّيك بالليل على الفاضي. وسكربت بيعيد للأبد على 404 بيضيّع وقت ويضايق السيرفر. والتوازن بينهم بيتكتب مرة واحدة ويتستخدم في كل سكربت.",
            how: R`[[is_transient]]: [[HTTPError]] لازم يتفحص الأول لأنه ابن [[URLError]]. 5xx = مشكلة عند السيرفر ممكن تروح. 429 = «بطّل» وغالبًا بعدها ينفع. أي 4xx تاني = طلبك غلط ومش هيصلح نفسه.

[[retry(fn)]] بتاخد دالة من غير arguments وتناديها. عشان كده [[lambda: fetch(url)]]: الـ lambda بتأجّل النداء لجوه retry.

[[raise]] من غير حاجة جوه except بيرمي نفس الخطأ بالـ traceback بتاعه. فالخطأ الدايم بيطلع على طول، وآخر محاولة بتطلع زي ما هي.

[[base * 2 ** (i - 1)]]: 0.5 ثم 1 ثم 2 ثانية. ولو ١٠٠ سكربت فشلوا في نفس اللحظة، كلهم هيرجعوا في نفس اللحظة ويوقّعوا السيرفر تاني. [[random.uniform(0, base)]] بيفرّقهم.

[[except KeyboardInterrupt]] لوحده: Ctrl+C مش [[Exception]] (هو [[BaseException]])، فـ retry مش بيمسكه ومش بيعيد، والسكربت بيخرج بـ 130 على طول.

[[except Exception]] على مستوى main بس: آخر خط. بيكتب السبب ويرجّع 1 بدل traceback. جوه الكود امسك الأخطاء اللي تعرف تعمل فيها حاجة بس.

مكتبات جاهزة: [[tenacity]] (decorator [[@retry]] بإعدادات كتير)، و [[urllib3.Retry]] مع requests. بس الـ ٢٠ سطر دول بيوضحوا اللي جوه أي واحدة فيهم. وفي تاب «Python و FastAPI» درس «decorators» فيه retry كـ decorator.`,
            when: "أي سكربت بيكلم شبكة أو API أو قاعدة بيانات بعيدة، وخصوصًا المتجدول.",
            mistakes: R`retry على كل exception (حتى bugs في كودك وأخطاء 401). ومن غير حد للمحاولات. وانتظار ثابت من غير jitter. و [[except:]] فاضي بيمسك Ctrl+C فالسكربت ميرضاش يقف. و retry على طلب POST بيعمل حاجة (دفع، إرسال) فتتعمل مرتين: ده محتاج idempotency key مش retry.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيحمّل رابط واحد. لو الطلب فشل بخطأ **مؤقت** بيستنى شوية ويحاول تاني (لحد ٤ محاولات)، والانتظار بيكبر كل مرة. ولو الخطأ **دايم** (زي 404) بيقف على طول. وفي الآخر بيرجّع exit code يقول حصل إيه. هنفكّه دالة دالة.

---

## ١. الـ imports والـ logger

~~~python
import logging
import random
import sys
import time
import urllib.error
import urllib.request
log = logging.getLogger("fetch")
~~~

| الموديول | ليه |
|---|---|
| [[logging]] | رسايل بمستوى ([[WARNING]] و [[ERROR]]) بدل [[print]] |
| [[random]] | رقم عشوائي للـ jitter (تحت) |
| [[time]] | [[time.sleep]] للانتظار |
| [[urllib.request]] و [[urllib.error]] | الطلب نفسه وأنواع أخطاءه، من المكتبة الأساسية |

[[logging.getLogger("fetch")]] بيعمل logger باسم. كل الرسايل هتطلع منه.

---

## ٢. [[is_transient]]: الخطأ ده مؤقت؟

~~~python
def is_transient(e: Exception) -> bool:
    if isinstance(e, urllib.error.HTTPError):
        return e.code >= 500 or e.code == 429
    return isinstance(e, (urllib.error.URLError, TimeoutError, ConnectionError))
~~~

- [[isinstance(e, X)]]: هل [[e]] من نوع [[X]] (أو ابن ليه)؟ ولو حطيت tuple [[(A, B, C)]] يبقى «أي واحد فيهم».
- [[HTTPError]]: السيرفر رد بكود غلط. [[e.code]] الرقم:

| الكود | معناه | نعيد؟ |
|---|---|---|
| 500 لـ 599 | مشكلة عند السيرفر (وقع، مشغول، بيعمل restart) | أيوه |
| 429 | Too Many Requests: «بطّل شوية» | أيوه |
| 404، 401، 403... | طلبك نفسه غلط | لأ، هيفضل غلط |

- لو مش HTTPError: [[URLError]] (مفيش رد خالص: بورت مقفول أو DNS)، و [[TimeoutError]] و [[ConnectionError]] (الاتصال قطع) كلهم مؤقتين.

### ليه HTTPError يتفحص الأول؟

لأنه **ابن** [[URLError]]. جربت [[HTTPError.__mro__]] (ترتيب الآباء) في Python 3.13:

~~~text الناتج
(<class 'urllib.error.HTTPError'>, <class 'urllib.error.URLError'>, <class 'OSError'>, <class 'Exception'>, ...)
~~~

فلو بدأنا بـ [[isinstance(e, URLError)]] كان الـ 404 هيطلع True ويتعاد.

---

## ٣. [[retry]]: قلب السكربت

~~~python
def retry(fn, attempts: int = 4, base: float = 0.5):
    for i in range(1, attempts + 1):
        try:
            return fn()
        except Exception as e:
            if not is_transient(e) or i == attempts:
                raise
            delay = base * 2 ** (i - 1) + random.uniform(0, base)
            log.warning("attempt %d/%d failed (%s), retrying in %.1fs", i, attempts, e, delay)
            time.sleep(delay)
~~~

### [[fn]]: دالة مش نتيجة

[[retry]] بتاخد **دالة** وتناديها بنفسها كل محاولة: [[fn()]]. لو بعتنالها نتيجة الطلب، الطلب يكون اتعمل مرة واحدة خلاص ومفيش حاجة تتعاد.

### [[for i in range(1, attempts + 1)]]

[[range(1, 5)]] بيدّي 1 و 2 و 3 و 4 (الرقم التاني مش داخل). فـ [[i]] رقم المحاولة.

### [[return fn()]]

لو نجحت، [[return]] بيخرج من الدالة كلها (والـ loop معاها) بالنتيجة.

### [[if not is_transient(e) or i == attempts: raise]]

[[raise]] لوحدها جوه [[except]] = ارمي **نفس** الخطأ تاني زي ما هو. فبنستسلم في حالتين: الخطأ دايم، أو دي آخر محاولة.

### الانتظار: [[base * 2 ** (i - 1) + random.uniform(0, base)]]

[[**]] أُس. فالجزء الأول:

~~~text الناتج
[0.5, 1.0, 2.0]
~~~

(جربت [[[0.5*2**(i-1) for i in range(1,4)] ]] في Python.)

الانتظار بيتضاعف، وده اسمه **exponential backoff**: لو السيرفر تعبان، كل مرة بندّيله وقت أطول.

و [[random.uniform(0, base)]] رقم عشوائي بين 0 و 0.5، وده اسمه **jitter**. ليه؟ لو ١٠٠ نسخة من السكربت فشلوا في نفس اللحظة، من غيره هيرجعوا كلهم في نفس اللحظة تاني. العشوائية بتفرّقهم.

### [[log.warning("... %d/%d ... %.1fs", i, attempts, e, delay)]]

logging بياخد القالب والقيم لوحدهم: [[%d]] رقم صحيح، و [[%s]] نص (هنا الخطأ)، و [[%.1fs]] رقم برقم عشري واحد وبعده حرف [[s]] (ثانية).

---

## ٤. [[fetch]]: الطلب

~~~python
def fetch(url: str) -> bytes:
    with urllib.request.urlopen(url, timeout=5) as r:
        return r.read()
~~~

[[urlopen]] بيبعت GET، و [[timeout=5]] بيرمي [[TimeoutError]] لو مفيش رد في 5 ثواني (وده مؤقت فيتعاد). [[r.read()]] الرد كـ [[bytes]]. ولو الكود 4xx أو 5xx، [[urlopen]] نفسه بيرمي [[HTTPError]].

---

## ٥. [[main]]

~~~python
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
if len(sys.argv) != 2:
    log.error("usage: fetch_retry.py URL")
    return 2
~~~

[[basicConfig]] بيجهّز الطباعة: من [[INFO]] وطالع، وكل سطر = المستوى + الرسالة. و [[sys.argv]] لازم يبقى فيه حاجتين: اسم السكربت والـ URL. غير كده [[2]] (الرقم المتعارف عليه لـ «استخدام غلط»).

~~~python
try:
    data = retry(lambda: fetch(sys.argv[1]))
~~~

[[lambda: fetch(...)]] دالة صغيرة من غير اسم ومن غير arguments، بتنادي [[fetch]] **لما حد يناديها**. ده اللي [[retry]] محتاجه: حاجة تناديها كذا مرة.

~~~python
except KeyboardInterrupt:
    log.warning("interrupted")
    return 130
except Exception as e:
    log.error("giving up: %s", e)
    return 1
print(f"got {len(data)} bytes")
return 0
~~~

- [[KeyboardInterrupt]] (Ctrl+C) مش ابن [[Exception]]. [[KeyboardInterrupt.__mro__]] طلع [[(KeyboardInterrupt, BaseException, object)]]. فـ [[except Exception]] جوه [[retry]] مش بيمسكه، ومش بيعيد، والسكربت بيقف على طول بـ 130 (128 + رقم إشارة SIGINT وهو 2، العرف في لينكس).
- [[except Exception]]: أي فشل نهائي، سطر واحد بالسبب بدل traceback، و exit 1.
- نجح: عدد الـ bytes، و exit 0.

و [[sys.exit(main())]] في الآخر بيحوّل الرقم اللي [[main]] رجّعته لـ exit code.

---

## ٦. الـ solCode: سيرفر بيفشل بمزاجه

~~~python
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
hits = {}
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        hits[self.path] = hits.get(self.path, 0) + 1
~~~

- [[http.server]] سيرفر HTTP في المكتبة الأساسية. [[BaseHTTPRequestHandler]] كلاس بنورث منه ([[class Handler(...)]])، و [[do_GET]] بتتنادى مع كل طلب GET.
- [[hits]] dict بيعدّ كل مسار اتطلب كام مرة. [[hits.get(path, 0)]] = القيمة، أو 0 لو أول مرة.

~~~python
if self.path == "/flaky":
    code = 200 if hits[self.path] % 3 == 0 else 503
else:
    code = {"/missing": 404, "/boom": 500}.get(self.path, 200)
~~~

- [[%]] باقي القسمة: الطلب التالت والسادس... باقيهم 0 فـ 200، والباقي 503. يعني [[/flaky]] بيفشل مرتين وينجح التالتة.
- dict فيه الأكواد، و [[.get(path, 200)]] أي مسار تاني 200.

~~~python
body = f"{self.path} {code}\n".encode()
self.send_response(code)
self.send_header("Content-Length", str(len(body)))
self.end_headers()
self.wfile.write(body)
~~~

[[.encode()]] النص لـ bytes. وبعدين الرد بالترتيب: سطر الحالة، والـ header (حجم الرد)، ونهاية الـ headers، والـ body. [[/flaky 200\n]] = 11 byte، وده [[got 11 bytes]] اللي هتشوفه.

~~~python
ThreadingHTTPServer(("127.0.0.1", 8001), Handler).serve_forever()
~~~

اسمع على [[127.0.0.1]] بورت 8001، ورد على كل طلب بـ [[Handler]]، ومتقفش. و [[Threading]] يعني كل طلب في thread لوحده.

---

## ٧. التشغيل

جربته في [[python:3.13-slim]] والسيرفر شغال في الخلفية:

~~~text /flaky: فشل مرتين ونجح
WARNING attempt 1/4 failed (HTTP Error 503: Service Unavailable), retrying in 0.5s
WARNING attempt 2/4 failed (HTTP Error 503: Service Unavailable), retrying in 1.3s
got 11 bytes
exit 0
~~~

0.5 = 0.5 + jitter صغير، و 1.3 = 1 + 0.3 jitter.

~~~text /missing: 404 دايم
ERROR giving up: HTTP Error 404: Not Found
exit 1
~~~

~~~text /boom: 500 كل مرة
WARNING attempt 1/4 failed (HTTP Error 500: Internal Server Error), retrying in 0.7s
WARNING attempt 2/4 failed (HTTP Error 500: Internal Server Error), retrying in 1.5s
WARNING attempt 3/4 failed (HTTP Error 500: Internal Server Error), retrying in 2.3s
ERROR giving up: HTTP Error 500: Internal Server Error
exit 1
~~~

٣ تحذيرات مش ٤: المحاولة الرابعة هي الأخيرة، فبتعمل [[raise]] على طول من غير انتظار. وعلى بورت مقفول ([[http://127.0.0.1:1/]]) نفس الشكل بـ [[<urlopen error [Errno 111] Connection refused>]]: ده [[URLError]] فمؤقت.

ومن غير URL: [[ERROR usage: fetch_retry.py URL]] و exit 2. ولما بعتّ Ctrl+C بعد ثانية ([[timeout --preserve-status -s INT 1 ...]] بيبعت نفس الإشارة):

~~~text الناتج
WARNING attempt 1/4 failed (<urlopen error [Errno 111] Connection refused>), retrying in 0.6s
WARNING interrupted
exit 130
~~~

وعلى ويندوز (Python 3.14، PowerShell، بـ [[127.0.0.1]]) نفس النتايج ونفس الـ exit codes بالظبط في [[$LASTEXITCODE]]، والأرقام بس اختلفت بسبب الـ jitter.

---

## الخلاصة

| الحالة | السكربت بيعمل إيه | exit |
|---|---|---|
| نجح (حتى بعد محاولات) | [[got N bytes]] | 0 |
| 404 / 401 / 403 | يقف من أول مرة | 1 |
| 5xx / 429 / مفيش اتصال | يعيد بانتظار 0.5 ثم 1 ثم 2 + jitter، وبعد 4 يستسلم | 1 |
| Ctrl+C | يقف على طول | 130 |
| من غير URL | usage | 2 |`,
          lines: [
            R`الـ docstring بتاع الملف: أول نص في الموديول بيتحفظ في [[__doc__]]. بيقول السكربت بيعمل إيه وبيتشغّل إزاي، فاللي يفتح الملف أو يعمل [[help()]] عليه يفهم من أول سطر.`,
            R`[[logging]] من المكتبة القياسية بدل [[print]] للرسايل: كل رسالة ليها مستوى (WARNING و ERROR) وبتروح لـ stderr، فالـ stdout بيفضل للنتيجة بس. مستخدمين منه [[getLogger]] و [[basicConfig]] و [[log.warning]] و [[log.error]].`,
            R`[[random]] عشان [[random.uniform]] بس: رقم عشوائي بنزوده على الانتظار (jitter). من غيره، لو 100 سكربت فشلوا في نفس اللحظة هيرجعوا يجربوا كلهم في نفس اللحظة تاني ويضغطوا السيرفر تاني.`,
            R`[[sys]] عشان [[sys.argv]] (الـ URL اللي اتكتب في الترمنال) و [[sys.exit]] في الآخر، اللي بيحوّل الرقم اللي [[main]] رجّعته لـ exit code.`,
            R`[[time]] عشان [[time.sleep]]: بيوقف السكربت عدد ثواني (ممكن كسور زي 1.3) بين كل محاولة والتانية.`,
            R`أنواع الأخطاء اللي urllib بترميها: [[HTTPError]] لما السيرفر يرد بكود خطأ زي 404 أو 503، و [[URLError]] لما الطلب موصلش أصلًا (اسم غلط، اتصال اترفض). محتاجينهم عشان نفرّق المؤقت من الدايم.`,
            R`فيه [[urlopen]] اللي بتعمل الطلب نفسه. من المكتبة القياسية، فالسكربت بيشتغل من غير [[pip install]] على أي جهاز فيه Python.`,
            R`logger باسم [["fetch"]] للسكربت ده: الاسم بيبان في الرسايل لو حطيته في الـ format، وبيخليك تتحكم في رسايل السكربت ده لوحدها. ومتعرّف فوق بره أي دالة عشان كل الدوال تستخدمه.`,
            R`دالة بتجاوب سؤال واحد: «الخطأ ده ممكن يروح لو جربنا تاني؟». بترجّع True أو False، و retry بتسألها قبل كل محاولة جديدة. فصلها في دالة بيخلي القاعدة في مكان واحد تعدّله وتختبره.`,
            R`لو الخطأ [[HTTPError]] يبقى السيرفر رد فعلًا بكود خطأ. والفحص ده لازم ييجي **قبل** فحص [[URLError]] اللي تحت، لأن [[HTTPError]] نوع فرعي من [[URLError]]: لو اتعكس الترتيب، 404 هيتحسب مشكلة اتصال ويتعاد عليه.`,
            R`5xx (500 و 502 و 503...) = مشكلة عند السيرفر غالبًا بتروح، و 429 = «طلبات كتير، استنى شوية». دول بس يستاهلوا محاولة تانية. أي 4xx تاني زي 404 أو 401 معناه إن طلبك نفسه غلط، والإعادة مش هتغيّر حاجة.`,
            R`أي خطأ مش HTTP: [[URLError]] (الاتصال اترفض أو الاسم ملقيناهوش) أو [[TimeoutError]] (السيرفر مردّش في المهلة) أو [[ConnectionError]] (الاتصال قطع في النص). [[isinstance]] بتقبل tuple من الأنواع وبترجّع True لو الخطأ أي واحد منهم. وأي حاجة تانية زي ValueError ده bug في الكود، والإعادة مش هتصلّحه.`,
            R`[[retry]] بتاخد [[fn]]: دالة من غير arguments هتناديها كل محاولة، و [[attempts]] أقصى عدد محاولات (4)، و [[base]] أول انتظار بالثواني (نص ثانية). الـ defaults بتخلي النداء العادي [[retry(fn)]] من غير تفاصيل.`,
            R`[[range(1, attempts + 1)]] بيدّي 1 و 2 و 3 و 4: رقم المحاولة بيبدأ من 1 عشان الحساب والرسالة ([[attempt 1/4]]) يبقوا مفهومين. واللفة محدودة، فمستحيل السكربت يعيد للأبد.`,
            R`بنجرب المحاولة دي، وأي exception يحصل جوه بيروح للـ [[except]] اللي تحت بدل ما يوقع السكربت.`,
            R`بننادي الدالة، ولو نجحت بنرجّع نتيجتها على طول. الـ [[return]] بتخرج من اللفة والدالة مع بعض، فمفيش محاولات زيادة بعد النجاح.`,
            R`المحاولة فشلت، والخطأ في [[e]]. [[Exception]] بتمسك أي خطأ عادي بس مش Ctrl+C، لأن [[KeyboardInterrupt]] مش من نوع [[Exception]]. فلو ضغطت Ctrl+C وسط المحاولات، retry مش هتبلعه وهيوصل لـ [[main]].`,
            R`نوقف ونسيب الخطأ يطلع في حالتين: الخطأ دايم (زي 404) فالإعادة مضيعة وقت، أو دي كانت آخر محاولة. غير كده بنكمّل للانتظار ونجرب تاني.`,
            R`[[raise]] لوحدها جوه [[except]] بترمي نفس الخطأ الأصلي بالـ traceback بتاعه، فـ [[main]] بتشوف السبب الحقيقي (مثلًا [[HTTP Error 404]]) مش خطأ جديد بيخبّيه.`,
            R`الانتظار بيتضاعف (exponential backoff): [[2 ** (i - 1)]] بتدّي 1 و 2 و 4، وفي [[base]] يبقى 0.5 ثم 1 ثم 2 ثانية، فالسيرفر المشغول بياخد وقت أكتر كل مرة. و [[random.uniform(0, base)]] بيزوّد رقم عشوائي بين 0 و 0.5 (jitter) عشان السكربتات اللي فشلت مع بعض متجربش تاني في نفس اللحظة.`,
            R`رسالة تحذير فيها رقم المحاولة والسبب ومدة الانتظار، فلو السكربت بطيء تعرف ليه. الـ [[%d]] و [[%s]] و [[%.1f]] بتتملي من الـ arguments اللي بعدها بالترتيب ([[%.1f]] رقم بخانة عشرية واحدة)، و logging بيعمل التنسيق ده بنفسه بس لو الرسالة هتتطبع فعلًا.`,
            R`السكربت بيستنى المدة اللي حسبناها، وبعدها اللفة بتبدأ المحاولة الجاية. ولاحظ إن بعد آخر محاولة مفيش انتظار، لأن السطر اللي فوق رمى الخطأ قبل ما نوصل هنا.`,
            R`الطلب نفسه في دالة صغيرة لوحدها: بتاخد URL وبترجّع المحتوى كـ [[bytes]]. فصلها عن retry بيخلي retry تنفع لأي حاجة تانية (قاعدة بيانات، ملف على الشبكة) مش HTTP بس.`,
            R`[[urlopen]] بتعمل الطلب، و [[timeout=5]] معناها «لو مفيش رد خلال 5 ثواني ارمي خطأ» بدل ما السكربت يفضل معلّق للأبد على سيرفر مش بيرد. والـ [[with]] بتقفل الاتصال لما نخلص حتى لو حصل خطأ. ولو السيرفر رد بـ 4xx أو 5xx، [[urlopen]] بترمي [[HTTPError]] لوحدها.`,
            R`[[read()]] بتقرا الـ body كله كـ [[bytes]] وبنرجّعه. ولأنها جوه الـ with، الاتصال لسه مفتوح وهي بتقرا.`,
            R`[[main]] فيها كل شغل الترمنال: تقرا الـ argument، تنادي retry، تطبع، وترجّع رقم هو الـ exit code. [[-> int]] بتقول إنها بترجّع رقم بدل ما تعمل [[sys.exit]] جوه، فسهل تختبرها.`,
            R`بيجهّز الـ logging مرة واحدة: [[level=logging.INFO]] يعني رسايل INFO وأعلى تتطبع، و [[format]] بيخلي كل سطر زي [[WARNING attempt 1/4 ...]]: اسم المستوى وبعده الرسالة، والرسايل بتروح لـ stderr. من غير السطر ده، رسايل INFO مبتظهرش، والتحذيرات بتطلع من غير اسم المستوى.`,
            R`[[sys.argv]] فيها اسم السكربت + الـ arguments، فلازم تبقى بالظبط 2: اسم السكربت والـ URL. لو أقل (نسيت الـ URL) أو أكتر، نوقف قبل ما نعمل أي طلب.`,
            R`رسالة usage بتقول الشكل الصح للتشغيل. بتروح لـ stderr عن طريق logging، فمش بتختلط بالنتيجة لو حد بيوجّه الـ stdout لملف.`,
            R`exit code 2 هو العرف لـ «انت شغّلتني غلط» (argparse بيستخدمه برضه)، فاللي بينادي السكربت يفرّقه عن 1 اللي معناه «اتشغّلت صح بس فشلت».`,
            R`الطلب ممكن يفشل بعد كل المحاولات، فبنحطه جوه [[try]] عشان نحوّل الفشل لرسالة واحدة واضحة و exit code، بدل traceback طويل.`,
            R`[[lambda: fetch(sys.argv[1])]] دالة من غير arguments، لما تتنادى بتعمل [[fetch]] بالـ URL. لازم lambda لأن [[retry]] محتاجة حاجة تناديها كل محاولة: لو كتبت [[retry(fetch(url))]] الطلب هيتعمل مرة واحدة قبل ما retry تبدأ أصلًا، ولو فشل مفيش إعادة.`,
            R`لو المستخدم ضغط Ctrl+C وسط الطلب أو الانتظار، Python بترمي [[KeyboardInterrupt]]. بنمسكه لوحده عشان نطلع بهدوء من غير traceback.`,
            R`سطر واحد بيقول إن التشغيل اتوقف بإيد المستخدم، مش إن الطلب فشل، فاللي بيقرا الـ log ميفتكرش إن السيرفر واقع.`,
            R`130 هو الـ exit code المتعارف عليه للإيقاف بـ Ctrl+C على لينكس (128 + رقم إشارة SIGINT وهو 2)، والـ shell نفسه بيرجّعه في الحالة دي. كده أي سكربت بينادينا يعرف إن ده إلغاء مش فشل.`,
            R`أي خطأ وصل لهنا هو الفشل النهائي: يا خطأ دايم زي 404، يا خطأ مؤقت فضل بعد 4 محاولات. الـ retry رمته بـ [[raise]] فوصل لـ [[main]].`,
            R`السبب في سطر واحد زي [[giving up: HTTP Error 404: Not Found]] بدل traceback طويل. الـ [[%s]] بيحط نص الخطأ مكانه.`,
            R`exit code 1 = «الشغل فشل». ده اللي cron أو CI أو سكربت تاني بيشوفه ويعرف إن التحميل مكملش، بدل ما يكمّل على بيانات مش موجودة.`,
            R`النتيجة بتتطبع بـ [[print]] على stdout (مش logging)، فتقدر تفصلها عن رسايل التحذير. [[len(data)]] عدد الـ bytes اللي اتحمّلت.`,
            R`صفر = نجاح. ده آخر سطر يوصله التشغيل الناجح، والرقم ده بيروح لـ [[sys.exit]] تحت.`,
            R`[[__name__]] بتبقى [["__main__"]] لما تشغّل الملف مباشرة بس. لو حد عمله import (اختبار مثلًا) عشان يستخدم [[retry]]، الشرط ده بيبقى False ومفيش طلب بيتعمل لوحده.`,
            R`بننادي [[main]] وبنسلّم الرقم اللي رجّعته لـ [[sys.exit]]، فيبقى هو الـ exit code اللي الـ shell بيشوفه في [[$?]] (أو [[$LASTEXITCODE]] في PowerShell). من غير [[sys.exit]] السكربت هيخرج بصفر دايمًا حتى لو فشل.`,
          ],
          sol: R`[[/flaky]]:

[[WARNING attempt 1/4 failed (HTTP Error 503: Service Unavailable), retrying in 0.6s]]
[[WARNING attempt 2/4 failed (HTTP Error 503: Service Unavailable), retrying in 1.1s]]
[[got 11 bytes]] و exit 0.

[[/missing]]: [[ERROR giving up: HTTP Error 404: Not Found]] على طول من غير ولا محاولة، و exit 1.

[[/boom]]: 3 تحذيرات (0.7 ثم 1.2 ثم 2.1 ثانية تقريبًا، الأرقام بتختلف بسبب الـ jitter) وبعدين [[ERROR giving up: HTTP Error 500: Internal Server Error]] و exit 1.

ومن غير URL: [[ERROR usage: fetch_retry.py URL]] و exit 2.`,
          solCode: R`# flaky.py: python3 flaky.py  (localhost:8001)
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
hits = {}
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        hits[self.path] = hits.get(self.path, 0) + 1
        if self.path == "/flaky":
            code = 200 if hits[self.path] % 3 == 0 else 503
        else:
            code = {"/missing": 404, "/boom": 500}.get(self.path, 200)
        body = f"{self.path} {code}\n".encode()
        self.send_response(code)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
ThreadingHTTPServer(("127.0.0.1", 8001), Handler).serve_forever()`
        },
        {
          cmd: "concurrent.futures",
          title: "١٠٠ رابط في ثواني بدل دقايق",
          desc: R`uptime_check.py بيشيّك على الروابط واحد ورا التاني. لو كل رابط بياخد ثانية، ١٠٠ رابط = دقيقة ونص، والسكربت طول الوقت ده مستني الشبكة مش بيشتغل.

[[ThreadPoolExecutor]] بيشغّل نفس الدالة على كذا حاجة في نفس الوقت في threads. للشغل اللي معظمه انتظار (طلبات HTTP، تحميل، قراية ملفات من شبكة) ده بيقسم الوقت على عدد الـ workers تقريبًا، من غير ما تغيّر الدالة نفسها ولا تكتب async.`,
          example: R`import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
def check(url: str) -> tuple[str, str]:
    try:
        with urllib.request.urlopen(url, timeout=5) as r:
            return url, str(r.status)
    except Exception as e:
        return url, f"error: {type(e).__name__}"
lines = Path(sys.argv[1]).read_text(encoding="utf-8").splitlines()
urls = [u.strip() for u in lines if u.strip()]
start = time.perf_counter()
with ThreadPoolExecutor(max_workers=10) as pool:
    futures = [pool.submit(check, u) for u in urls]
    for fut in as_completed(futures):
        url, status = fut.result()
        print(f"{status:<18}{url}")
print(f"threads: {len(urls)} urls in {time.perf_counter() - start:.2f}s")
start = time.perf_counter()
results = [check(u) for u in urls]
print(f"one by one: {time.perf_counter() - start:.2f}s")
with ThreadPoolExecutor(max_workers=10) as pool:
    print([status for _, status in pool.map(check, urls)][:4])`,
          try: R`محتاج روابط بطيئة: سيرفر محلي فيه [[/slow]] بيستنى ثانية قبل ما يرد (عدّل [[flaky.py]] من الدرس اللي فات: [[import time]] في أوله، و [[time.sleep(1)]] لو [[self.path.startswith("/slow")]]). اعمل urls.txt فيه 10 روابط [[http://127.0.0.1:8001/slow?n=1]] لـ [[/slow?n=10]] ورابط 404 ([[/missing]]) ورابط على بورت مقفول ([[http://127.0.0.1:1/]]). شغّل وقارن الوقتين. وبعدين غيّر [[max_workers]] لـ 2 وشوف.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** على ويندوز سكربت فيه [[with ProcessPoolExecutor(2) as ex: print(list(ex.map(sq, range(5))))]] على مستوى الملف من غير [[if __name__ == "__main__":]].`, done: R`على ويندوز وقع بـ [[RuntimeError]] فيه [[An attempt has been made to start a new process before the current process has finished its bootstrapping phase.]]، وعلى [[python:3.12-slim]] اشتغل وطبع [[[0, 1, 4, 9, 16]]] لأن الـ start method هناك [[fork]] وعلى ويندوز [[spawn]]. حطيت الكود تحت الـ guard فبقى شغال على الاتنين.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** دالة CPU (مجموع مربعات لـ ٥ مليون) ٤ مرات: عادي، و [[ThreadPoolExecutor]]، و [[ProcessPoolExecutor]]. ودالة بتستنى ([[time.sleep(1)]]) ٤ مرات بنفس الطرق.`, done: R`جدول ٦ أرقام: الـ CPU اتسرّع مع الـ processes بس، والـ sleep اتسرّع مع الاتنين (٤ ثواني بقت ١ تقريبًا). وكتبت القاعدة: threads للانتظار و processes للحساب.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** [[ex.map(f, items)]] و [[as_completed([ex.submit(f, i) for i in items])]] على مهام وقتها مختلف. الترتيب في كل واحد؟ ولو مهمة رمت exception؟`, done: R`[[map]] بيرجّع بترتيب الإدخال، و [[as_completed]] بترتيب اللي خلص الأول. والـ exception في [[map]] بتطلع لما الـ loop يوصل للعنصر ده، ومش هتاخد نتايج اللي بعده في نفس الـ loop، وفي [[future.result()]] بتطلع للمهمة دي بس، فمسكتها لكل مهمة لوحدها.` },
            { lvl: 'تحدي', t: R`**ابني:** [[download_all.py urls.txt --workers 8]] بيحمّل بالتوازي مع progress ([[3/20 done]])، وكل فشل بيتسجّل ومبيوقّفش الباقي، و [[Ctrl+C]] بيلغي اللي لسه مابدأش ([[ex.shutdown(cancel_futures=True)]]).`, done: R`٢٠ رابط محلي (سيرفر بـ sleep عشوائي) خلصوا في وقت قريب من [[المجموع / 8]]، والفاشلين في ملخص آخر، و [[Ctrl+C]] بيوقف في ثواني من غير traceback طويل.` },
          ],
          deep: {
            why: "مراقبة ٢٠٠ موقع، أو تحميل ٥٠٠ صورة، أو تشيّك على ١٠٠٠ رابط في sitemap: نفس الكود بالـ threads بيخلص في جزء من الوقت.",
            how: R`[[pool.submit(check, u)]] بيبعت الشغلانة لـ worker ويرجّع [[Future]] على طول (وعد بنتيجة). و [[as_completed(futures)]] بيدّيك كل future أول ما يخلص، فالنتايج بتظهر بترتيب الخلصان مش ترتيب الـ list. [[fut.result()]] بيرجّع اللي الدالة رجّعته، أو يرمي الـ exception اللي حصل جواها.

[[pool.map(check, urls)]] أبسط: النتايج بنفس ترتيب الـ urls. بس لو واحد بطيء، اللي بعده يستنوه في العرض.

[[with ThreadPoolExecutor(...)]]: آخر الـ with بيستنى كل الشغل يخلص ويقفل الـ threads.

[[check]] بترجّع النتيجة حتى لو فشلت (بدل ما ترمي)، فرابط واقع مش بيضيّع باقي النتايج.

ليه threads بتنفع رغم الـ GIL؟ الـ GIL بيمنع اتنين يشغّلوا كود Python في نفس اللحظة، بس وهو مستني الشبكة بيسيب الـ GIL. فالانتظار بيتعمل بالتوازي. لحسابات تقيلة على الـ CPU (ضغط صور كتير مثلًا) [[ProcessPoolExecutor]] بنفس الشكل. التفاصيل في درس «ThreadPoolExecutor و ProcessPoolExecutor» و «الـ GIL» في تاب «Python و FastAPI».

[[max_workers]]: كتير مش أحسن. 10 لـ 20 لطلبات HTTP عادة كفاية، وأكتر من كده ممكن السيرفر التاني يعتبره هجوم أو يرد بـ 429.`,
            when: "شغل كتير مستقل عن بعض ومعظمه انتظار I/O: طلبات، تحميل، ping، استعلامات بعيدة.",
            mistakes: R`threads بتكتب في نفس الملف أو نفس الـ list من غير ترتيب (رجّع النتيجة من الدالة والـ main thread هو اللي يكتب، زي المثال). و [[max_workers=500]] على موقع واحد. و exception جوه الـ thread بيختفي لو منادتش [[fut.result()]]. واستخدامه لحسابات CPU ومتوقع سرعة.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيقرا روابط من ملف، ويشيّك عليها **مرتين**: مرة بـ 10 threads في نفس الوقت، ومرة واحد ورا التاني، ويطبع وقت كل طريقة عشان تشوف الفرق بعينك. وفي الآخر نفس الشغل بـ [[pool.map]] عشان تشوف الفرق في الترتيب.

---

## ١. الـ imports

~~~python
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
~~~

[[concurrent.futures]] موديول في المكتبة الأساسية لتشغيل شغل بالتوازي. منه حاجتين: [[ThreadPoolExecutor]] (مجموعة threads جاهزة تاخد شغل) و [[as_completed]] (هاتلي النتايج أول ما تخلص). و **thread** يعني خط تنفيذ جوه نفس البرنامج: كذا thread بيشتغلوا مع بعض ويشوفوا نفس المتغيرات.

---

## ٢. [[check]]: رابط واحد

~~~python
def check(url: str) -> tuple[str, str]:
    try:
        with urllib.request.urlopen(url, timeout=5) as r:
            return url, str(r.status)
    except Exception as e:
        return url, f"error: {type(e).__name__}"
~~~

- [[-> tuple[str, str] ]]: بترجّع حاجتين نص: الرابط والحالة.
- [[urlopen(url, timeout=5)]] يطلب الرابط ويستنى 5 ثواني بالكتير. و [[r.status]] الكود ([[200]])، و [[str(...)]] حوّله نص.
- أي فشل: [[type(e).__name__]] اسم نوع الخطأ بس ([[HTTPError]] أو [[URLError]]) بدل الرسالة الطويلة.

النقطة المهمة: الدالة **مبترميش** خطأ أبدًا، دايمًا بترجّع نتيجة. فرابط واقع مش بيوقف الباقي.

---

## ٣. قراية الروابط وبداية العد

~~~python
lines = Path(sys.argv[1]).read_text(encoding="utf-8").splitlines()
urls = [u.strip() for u in lines if u.strip()]
start = time.perf_counter()
~~~

- [[sys.argv[1] ]] اسم الملف من الترمنال. [[read_text]] يقراه كله، و [[splitlines()]] يقسّمه سطور.
- [[[u.strip() for u in lines if u.strip()] ]]: list comprehension: لكل سطر شيل المسافات، وسيب السطر الفاضي ([[""]] بيتحسب false).
- [[time.perf_counter()]] ساعة دقيقة لقياس المدد. ناخدها قبل وبعد ونطرح.

---

## ٤. الـ threads

~~~python
with ThreadPoolExecutor(max_workers=10) as pool:
    futures = [pool.submit(check, u) for u in urls]
    for fut in as_completed(futures):
        url, status = fut.result()
        print(f"{status:<18}{url}")
~~~

### [[ThreadPoolExecutor(max_workers=10)]]

اعمل 10 threads (workers) مستنيين شغل. و [[with]]: لما البلوك يخلص، استنى كل الشغل يخلص واقفل الـ threads.

### [[pool.submit(check, u)]]

«ادّي [[check(u)]] لأي worker فاضي». لاحظ إننا بنبعت الدالة والـ argument منفصلين، مش [[check(u)]]: لو كتبناها كده كانت هتتنفّذ هنا على طول في الـ thread الأساسي.

[[submit]] مبيستناش. بيرجّع على طول حاجة اسمها **Future**: «وصل» إن فيه نتيجة جاية. فالسطر ده بيبعت الـ 12 رابط في لحظة، و [[futures]] list فيها 12 Future.

### [[as_completed(futures)]]

بيدّيك الـ futures **بترتيب الخلصان**: أول واحد خلص، بعده اللي بعده... مش بترتيب الـ list.

### [[fut.result()]]

اللي [[check]] رجّعته. ولو [[check]] كانت رمت exception، [[result()]] كان هيرميه هنا. و [[url, status = ...]] بيفك الـ tuple.

### [[f"{status:<18}{url}"]]

[[:<18]] = اكتب [[status]] في 18 حرف محاذي شمال، فالروابط تيجي تحت بعض في عمود.

~~~python
print(f"threads: {len(urls)} urls in {time.perf_counter() - start:.2f}s")
~~~

[[:.2f]] رقمين بعد العلامة العشرية.

---

## ٥. نفس الشغل من غير threads

~~~python
start = time.perf_counter()
results = [check(u) for u in urls]
print(f"one by one: {time.perf_counter() - start:.2f}s")
~~~

list comprehension عادية: [[check]] على كل رابط، واحد يخلص وبعدين اللي بعده.

---

## ٦. [[pool.map]]: أبسط، والترتيب ثابت

~~~python
with ThreadPoolExecutor(max_workers=10) as pool:
    print([status for _, status in pool.map(check, urls)][:4])
~~~

- [[pool.map(check, urls)]] زي [[map]] العادية بس بالتوازي: [[check]] على كل رابط، والنتايج **بنفس ترتيب** [[urls]].
- [[for _, status in ...]]: كل نتيجة tuple، و [[_]] اسم متعارف عليه لـ «حاجة مش محتاجها» (الرابط هنا).
- [[[:4] ]]: أول 4 بس.

---

## ٧. التشغيل

السيرفر: [[flaky.py]] من الدرس اللي فات، وزودت عليه [[import time]] و [[if self.path.startswith("/slow"): time.sleep(1)]]. و [[urls.txt]]: 10 روابط [[/slow?n=1]] لـ [[/slow?n=10]]، و [[/missing]] (404)، و [[http://127.0.0.1:1/]] (بورت مقفول). جربته في [[python:3.13-slim]]:

~~~text الناتج
200               http://127.0.0.1:8001/slow?n=3
200               http://127.0.0.1:8001/slow?n=6
200               http://127.0.0.1:8001/slow?n=4
200               http://127.0.0.1:8001/slow?n=1
200               http://127.0.0.1:8001/slow?n=9
200               http://127.0.0.1:8001/slow?n=2
200               http://127.0.0.1:8001/slow?n=5
200               http://127.0.0.1:8001/slow?n=7
200               http://127.0.0.1:8001/slow?n=8
error: HTTPError  http://127.0.0.1:8001/missing
error: URLError   http://127.0.0.1:1/
200               http://127.0.0.1:8001/slow?n=10
threads: 12 urls in 1.02s
one by one: 10.01s
['200', '200', '200', '200']
~~~

### نقرا الأرقام

- **الترتيب ملخبط**: الـ 10 روابط البطيئة خلصوا كلهم تقريبًا في نفس الثانية، وأي واحد سبق بكسور من الثانية بيطلع الأول. شغّله تاني والترتيب يتغير.
- **ليه الـ 404 والبورت المقفول طلعوا متأخر وهم أسرع حاجة؟** الـ 12 رابط و 10 workers بس. أول 10 اتبعتوا (البطيئين)، و [[/missing]] و [[127.0.0.1:1]] استنوا في الطابور لحد ما worker فضي بعد ثانية.
- **1.02 مقابل 10.01 ثانية**: 10 روابط كل واحد ثانية. واحد ورا التاني = 10 ثواني. 10 مع بعض = ثانية واحدة (والـ 404 والمقفول بياخدوا ملي ثواني).
- **map**: [[n=1]] لـ [[n=4]] بالترتيب، كلهم 200.

وبـ [[max_workers=2]]: [[threads: 12 urls in 5.02s]]. 10 روابط بطيئة ÷ 2 في المرة = 5 دفعات × ثانية.

### ليه threads بتنفع هنا؟

Python فيه **GIL** (Global Interpreter Lock): thread واحد بس بيشغّل كود Python في اللحظة الواحدة. بس الـ thread وهو مستني رد الشبكة بيسيب الـ GIL، فالـ 10 بيستنوا مع بعض. ولو الشغل حسابات على الـ CPU، الـ threads مش هتسرّع؛ استخدم [[ProcessPoolExecutor]] بنفس الشكل.

### على ويندوز

جربته بـ Python 3.14 في PowerShell: [[threads: 12 urls in 3.15s]] و [[one by one: 12.12s]]. الزيادة كلها من [[127.0.0.1:1]]: ويندوز بيستنى حوالي ثانيتين قبل ما يقول إن البورت مقفول ([[WinError 10061]])، ولينكس بيرد في لحظة. وده كمان سبب إن الرابط ده طلع آخر واحد خالص.

---

## الخلاصة

| | [[submit]] + [[as_completed]] | [[pool.map]] |
|---|---|---|
| ترتيب النتايج | بترتيب الخلصان | بنفس ترتيب المدخلات |
| بتشوف النتيجة إمتى | أول ما كل واحد يخلص | بالترتيب، فواحد بطيء بيأخّر اللي بعده في العرض |
| الأخطاء | [[fut.result()]] بيرميها | بتترمي وانت بتلف على النتايج |

والوقت تقريبًا = (عدد الروابط ÷ [[max_workers]]) × مدة الرابط، طالما الشغل انتظار شبكة مش حسابات.`,
          lines: [
            R`[[sys]] عشان [[sys.argv[1] ]]: اسم ملف الروابط اللي اتكتب في الترمنال بعد اسم السكربت.`,
            R`[[time]] عشان [[time.perf_counter()]]: ساعة دقيقة مخصوصة لقياس المدد (مش الوقت الحالي). هنقيس بيها الطريقتين ونقارن.`,
            R`فيه [[urlopen]] اللي بتعمل طلب HTTP، من المكتبة القياسية من غير تسطيب.`,
            R`[[ThreadPoolExecutor]] هو الـ pool: عدد ثابت من الـ threads بيشتغلوا في نفس الوقت وبياخدوا الشغل واحدة واحدة. و [[as_completed]] بتديك كل شغلانة أول ما تخلص، بترتيب الخلصان مش بترتيب ما بعتها.`,
            R`[[Path]] من [[pathlib]] عشان نقرا ملف الروابط بسطر واحد بـ [[read_text]].`,
            R`الدالة اللي هتتعمل لكل رابط: بتاخد URL وبترجّع tuple فيه الرابط والحالة كنص. بترجّع الرابط معاها لأن مع [[as_completed]] النتايج بترجع بترتيب مختلف، فلازم تعرف كل نتيجة بتاعة مين.`,
            R`بنحاول الطلب، وأي خطأ هيتمسك تحت ويتحوّل لنتيجة عادية.`,
            R`الطلب بمهلة 5 ثواني: من غيرها رابط واحد معلّق كان هيمسك thread للأبد والسكربت مش هيخلص. والـ [[with]] بتقفل الاتصال بعد ما نقرا الحالة.`,
            R`[[r.status]] رقم الرد (200 مثلًا)، و [[str()]] بتحوّله لنص عشان كل النتايج تبقى نفس النوع، سواء نجاح أو خطأ.`,
            R`أي فشل: 404 ([[HTTPError]])، أو بورت مقفول أو اسم غلط ([[URLError]])، أو timeout. بنمسك [[Exception]] كله هنا قصد، لأن هدفنا تقرير عن كل رابط مش وقف عند أول مشكلة.`,
            R`بنرجّع الفشل كنتيجة عادية زي [[error: HTTPError]]: [[type(e).__name__]] اسم نوع الخطأ. لو كنا رمينا الخطأ، [[fut.result()]] تحت كانت هترميه تاني وتوقف اللفة، وباقي الروابط مش هتتطبع.`,
            R`بنقرا ملف الروابط كله ([[encoding="utf-8"]] عشان ويندوز ميقراش بترميز تاني)، و [[splitlines()]] بتقسمه لـ list سطر سطر من غير علامة السطر الجديد في الآخر.`,
            R`بننضّف: [[u.strip()]] بتشيل المسافات من أول وآخر كل سطر، و [[if u.strip()]] بتشيل السطور الفاضية، عشان سطر فاضي في آخر الملف ميتحسبش رابط ويطلع error.`,
            R`بنسجّل الوقت قبل ما نبدأ، والفرق بعدين هو المدة بالثواني.`,
            R`بنعمل pool فيه 10 threads بالكتير: لحد 10 روابط بيتشيّكوا في نفس اللحظة، والباقي يستنى أول thread يفضى. والـ [[with]] في آخرها بتستنى كل الشغل يخلص وبتقفل الـ threads، فمفيش thread بيفضل شغال بعد البلوك.`,
            R`[[pool.submit(check, u)]] بتبعت [[check(u)]] لأول thread فاضي وبترجّع على طول [[Future]]: إيصال بالنتيجة اللي لسه جاية. فالسطر ده بيخلص في لحظة حتى لو الطلبات بتاخد ثواني، ومعانا list فيها future لكل رابط.`,
            R`[[as_completed(futures)]] بتديك الـ futures واحد واحد أول ما كل واحد يخلص. فالرابط السريع بيتطبع على طول من غير ما يستنى البطيء اللي قبله في الملف.`,
            R`[[fut.result()]] بترجّع اللي [[check]] رجّعته، وبنفك الـ tuple لمتغيرين. لو [[check]] كانت رمت exception، السطر ده هو اللي كان هيرميه، وعشان كده خليناها ترجّع الخطأ كنتيجة.`,
            R`[[:<18]] بتخلي الحالة لازقة شمال في مساحة 18 حرف، فالروابط بتيجي تحت بعض في عمود واحد سواء الحالة [[200]] أو [[error: URLError]].`,
            R`عدد الروابط والمدة الكلية بالـ threads: [[time.perf_counter() - start]] الثواني اللي عدّت، و [[:.2f]] بخانتين عشريتين. مع روابط كل واحد بياخد ثانية، الرقم ده بيطلع قريب من ثانية واحدة.`,
            R`بنصفّر العداد تاني عشان نقيس نفس الشغل من غير threads ونقارن.`,
            R`نفس [[check]] على نفس الروابط بس واحد ورا التاني: كل طلب لازم يخلص قبل اللي بعده يبدأ، فالمدة = مجموع مدد كل الروابط.`,
            R`المدة بالطريقة العادية. مع 10 روابط بطيئة بتطلع حوالي 10 ثواني قصاد حوالي ثانية بالـ threads، والفرق ده كله وقت انتظار للشبكة اتعمل بالتوازي.`,
            R`pool جديد عشان نجرب [[pool.map]]: نفس فكرة [[map]] العادية بس كل نداء في thread. الفرق عن [[as_completed]] إن النتايج بترجع بنفس ترتيب الـ urls في الملف.`,
            R`[[pool.map(check, urls)]] بترجّع النتايج بالترتيب، والـ list comprehension بتاخد الحالة بس من كل tuple ([[_]] اسم متغير للرابط اللي مش محتاجينه)، و [[[:4] ]] أول 4. لو أول رابط بطيء، الباقيين بيستنوه في العرض حتى لو خلصوا قبله.`,
          ],
          sol: R`جربته على لينكس: 10 روابط كل واحد بياخد ثانية، ورابط 404، ورابط على بورت مقفول.

النتايج طلعت بترتيب الخلصان: [[error: URLError]] و [[error: HTTPError]] طلعوا في النص مش في الآخر، و [[n=4]] طلع قبل [[n=1]]. والترتيب بيتغير من تشغيل للتاني.

[[threads: 12 urls in 1.04s]]
[[one by one: 10.02s]]
[[['200', '200', '200', '200'] ]] من map بنفس ترتيب الملف.

بـ [[max_workers=2]] الوقت بقى 5.03 ثانية: 10 روابط على 2 في نفس الوقت. يعني الوقت تقريبًا (عدد الروابط البطيئة ÷ workers) × مدة الواحد.

وعلى ويندوز: [[threads: 12 urls in 3.17s]] و [[one by one: 12.03s]]. الفرق كله من البورت المقفول: ويندوز بيستنى حوالي ثانيتين قبل ما يقول [[WinError 10061]] (لينكس بيرد في لحظة)، فالرابط ده لوحده بقى أبطأ من أي رابط slow.`
        },
        {
          cmd: "ruff check و ruff format",
          title: "ruff: linter و formatter في أداة واحدة، وأسرع من black بكتير",
          learn: R`تشغّل [[ruff check]] تلاقي import مش مستخدم و except فاضي و default بيتغيّر، وتصلّح اللي ينفع بـ [[--fix]]، وتنسّق الكود كله بـ [[ruff format]]، وتختار القواعد في [[pyproject.toml]]، وتحطها في CI.`,
          out: R`كود متنسّق بنفس الشكل عند كل الفريق من غير نقاش، وغلطات زي [[except:]] و [[def f(x=[])]] بتتمسك قبل الـ review، والفحص بياخد أقل من ثانية.`,
          use: {
            work: R`أي فريق Python النهارده عنده linter و formatter في CI. ruff بيعمل شغل flake8 و isort و pyupgrade و black مع بعض، فملف إعدادات واحد بدل ٤ أدوات.`,
            prog: R`الـ formatter بيشيل كل نقاش «المسافات فين» من الـ review، والـ linter بيمسك نوع باجات معروف (زي الـ default اللي بيتغيّر) من غير ما تشغّل الكود.`,
          },
          desc: R`**ruff** أداة واحدة فيها حاجتين:

[[ruff check]]: **linter**، بيقرا الكود ويدوّر على مشاكل معروفة، كل واحدة ليها كود: [[F401]] import مش مستخدم، و [[E722]] [[except:]] من غير نوع، و [[B006]] قيمة افتراضية بتتغيّر ([[def f(x=[])]])، و [[SIM115]] [[open()]] من غير [[with]]. وفيه حاجات بيصلّحها لوحده بـ [[--fix]].

[[ruff format]]: **formatter**، بيعيد كتابة الكود بشكل ثابت (المسافات، وعلامات التنصيص، والسطور الطويلة) زي black بالظبط تقريبًا. مبيغيّرش المعنى، بيغيّر الشكل.

والاتنين مكتوبين بـ Rust فسريعين جدًا: على نسخة من المكتبة القياسية (١٥٣ ملف، ١٢٩,١٠٧ سطر) [[ruff format --check]] خد ٠.٢٩ ثانية و [[black --check]] خد ١٧.٦٥ ثانية على نفس الجهاز. كل اللي تحت اتشغّل فعلًا بـ [[ruff==0.17.3]] و [[black==26.10.1]] على Python 3.14 (ويندوز) و Python 3.12 ([[python:3.12-slim]]).

mypy (درس «mypy») بيفحص **الأنواع**، و ruff بيفحص **الأنماط**. مكمّلين لبعض، والاتنين في CI.`,
          example: R`python -m pip install "ruff==0.17.3"
ruff check .
ruff check --output-format concise --statistics .
ruff check --fix .
ruff format --diff .
ruff format .
ruff format --check .
ruff rule B006`,
          lines: [
            R`بيسطّب ruff في الـ venv بنسخة ثابتة، لأن كل نسخة ممكن تزوّد قواعد أو تغيّر الافتراضي، ومش عايز CI يفشل فجأة يوم ما نسخة جديدة تنزل.`,
            R`بيفحص كل ملفات Python في الفولدر واللي تحته. لكل مشكلة بيطبع الكود والوصف، والسطر نفسه بسهم تحت الحتة الغلط، و [[help:]] بيقول التصليح، وفي الآخر [[Found 7 errors.]] والـ exit code ١.`,
            R`نفس الفحص بس سطر لكل مشكلة ([[messy.py:1:8: F401 [*] $__btos$__bt imported but unused]]) و [[--statistics]] بيعد كل كود. ده الشكل اللي تبدأ بيه على مشروع قديم عشان تعرف أكتر حاجة متكررة.`,
            R`بيصلّح لوحده اللي عليه [[[*]]] (زي ترتيب الـ imports وشيل اللي مش مستخدم)، ويطبع [[Found 7 errors (3 fixed, 4 remaining).]]. اللي ممكن يغيّر المعنى مبيعملهوش إلا بـ [[--unsafe-fixes]].`,
            R`بيوريك التنسيق اللي هيعمله كـ diff ([[-]] القديم و [[+]] الجديد) من غير ما يلمس الملفات. ابدأ بيه عشان تشوف قبل ما توافق.`,
            R`بينسّق كل الملفات فعلًا ويطبع [[1 file reformatted]]. اعمله commit لوحده عشان الـ diff بتاع التنسيق ميتلخبطش مع تعديلات حقيقية.`,
            R`للـ CI: مبيغيّرش حاجة، بس بيطبع [[1 file would be reformatted]] ويخرج بـ ١ لو فيه ملف مش متنسّق، فـ PR مش متنسّق بيقع.`,
            R`بيطبع شرح القاعدة كامل: [[# mutable-argument-default (B006)]]، وجاية من أنهي أداة ([[flake8-bugbear]])، وبتعمل إيه، وليه وحشة، ومثال قبل وبعد. أي كود مش فاهمه اسأل عنه بالأمر ده.`,
          ],
          try: R`اعمل [[messy.py]] اللي في الشرح، وشغّل [[ruff check messy.py]] واقرا كل مشكلة. بعدين [[ruff check --fix messy.py]] وشوف فاضل كام، وصلّح الباقي بإيدك. وبعدين [[ruff format --diff messy.py]] و [[ruff format messy.py]]. وفي الآخر جرّب [[ruff check --select E,F messy.py]] وقارن القواعد اللي ظهرت.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على [[messy.py]] اللي في الشرح، توقّع [[ruff check]] هيلاقي كام مشكلة وأنهي أكواد، قبل ما تشغّل. وبعدين [[ruff check --statistics messy.py]].`, done: R`٧ مشاكل: [[F401]] مرتين و [[I001]] و [[B006]] و [[SIM115]] و [[F841]] و [[E722]]، و [[--statistics]] طبعهم متجمّعين ([[2	F401	[*] unused-import]] فوق). و ٣ بس عليهم [[[*]]].` },
            { lvl: 'سريع', t: R`**قارن:** نفس الملف بـ [[ruff check]] (القواعد الافتراضية في 0.17.3) وبـ [[ruff check --select E,F]].`, done: R`الافتراضي طلّع [[I001]] و [[B006]] و [[SIM115]] ومطلّعش [[E701]] (سطرين في سطر بـ [[:]]) ولا [[E721]] ([[type(x) == list]])، و [[--select E,F]] طلّع العكس (٨ مشاكل منهم [[E401]] و [[E701]] مرتين و [[E721]]). فاكتب القواعد اللي عايزها صريحة في [[pyproject.toml]] بدل ما تعتمد على الافتراضي.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[ruff check --fix]] صلّح ٣ وساب ٤. صلّح الأربعة بإيدك: [[B006]] و [[SIM115]] و [[F841]] و [[E722]]، من غير [[noqa]].`, done: R`[[cache=None]] وجواها [[if cache is None: cache = {}]]، و [[with open(path, encoding="utf-8") as f:]]، وشلت [[unused]]، و [[except (OSError, json.JSONDecodeError):]] بدل [[except:]]. و [[ruff check]] بقى [[All checks passed!]] والسكربت لسه بيطبع نفس الناتج.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** ملف فيه [[from typing import List, Optional]] و [[def f(x: Optional[int]) -> List[int]:]]. شغّل [[ruff check --select UP,I]] وبعدين [[--fix]].`, done: R`طلّع [[UP035]] و [[UP045]] ([[Use $__btX | None$__bt]]) و [[UP006]] و [[I001]]، وبعد [[--fix]] السطر بقى [[def f(x: int | None) -> list[int]:]] والـ import اتشال خالص لأنه بقى مش مستخدم. يعني ruff حدّث الكود لصيغة 3.10+ لوحده.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** انسخ ملفات [[.py]] اللي في فولدر المكتبة القياسية ([[sysconfig.get_path("stdlib")]]) لفولدر تجربة، وقيس [[ruff format --check --no-cache]] و [[black --check]] و [[ruff check --no-cache]] بـ [[time.perf_counter()]] حوالين [[subprocess.run]].`, done: R`عندي ١٥٣ ملف: [[ruff format --check]] ٠.٢٩ ثانية، و [[black --check]] ١٧.٦٥، و [[ruff check]] ٠.١٤. و ruff قال [[152 files would be reformatted]] و black قال [[151 files would be reformatted]]، يعني الاتنين متفقين تقريبًا ومش ١٠٠٪. كتبت أرقامك انت.` },
            { lvl: 'تحدي', t: R`**ابني:** [[pyproject.toml]] فيه [[[tool.ruff]]] ([[line-length = 100]] و [[target-version = "py312"]]) و [[[tool.ruff.lint]]] بـ [[select = ["E", "F", "I", "B", "UP", "SIM"]]] و [[per-file-ignores]] للاختبارات، وخطوتين في CI: [[ruff check .]] و [[ruff format --check .]]، وسطر واحد في الكود عليه [[# noqa: F841]] بسبب مكتوب.`, done: R`PR فيه [[import os]] مش مستخدم بيقع في خطوة [[ruff check]]، و PR مش متنسّق بيقع في [[format --check]]، والسطر اللي عليه [[noqa]] مبيظهرش في الناتج، و [[ruff check --statistics .]] على المشروع صفر.` },
          ],
          deep: {
            why: R`فيه نوع غلطات بيتكرر في كل كود Python: import نسيته، ومتغير اتعمل ومستخدمش، و [[except:]] بيبلع Ctrl+C و [[sys.exit]] (درس «sys.exit و exit codes»)، و [[def f(x=[])]] اللي بتفتكر بين النداءات. الـ review البشري بيفوّتهم، و ruff بيمسكهم في أقل من ثانية. والـ formatter بيخلّي كل الكود شكل واحد، فالـ diff بيبقى التعديل الحقيقي بس ومحدش يتخانق على المسافات.`,
            how: R`**الـ linter:** ruff بيحوّل الملف لشجرة (AST) ويعدّي عليها بقواعد. كل قاعدة ليها كود: الحرف أو الحروف بتقول جاية من أنهي أداة قديمة كان ruff بيقلّدها ([[F]] من Pyflakes، و [[E]] و [[W]] من pycodestyle، و [[I]] من isort، و [[B]] من flake8-bugbear، و [[UP]] من pyupgrade، و [[SIM]] من flake8-simplify)، والرقم القاعدة نفسها. [[ruff rule CODE]] بيشرح أي واحدة.

**الـ fixes:** [[[*]]] جنب القاعدة يعني فيه تصليح آمن ([[--fix]] بيعمله). و «unsafe fix» (زي [[B006]] و [[F841]] في الناتج) ممكن يغيّر السلوك، فمبيتعملش إلا بـ [[--unsafe-fixes]] وتراجعه بنفسك.

**الـ formatter:** بيقرا الكود ويكتبه من الأول بقواعد ثابتة: ٨٨ حرف للسطر (أو [[line-length]] بتاعك)، وعلامات تنصيص دبل، وسطرين فاضيين بين الدوال، وسطر لكل statement. هدفه يطلّع نفس شكل black، والفرق بينهم حالات قليلة (في التجربة ملف واحد من ١٥٣).

**الإعدادات:** [[[tool.ruff]]] في [[pyproject.toml]] (أو [[ruff.toml]]). [[select]] بيحدد القواعد بدل الافتراضي، و [[extend-select]] بيزوّد عليه، و [[ignore]] بيشيل، و [[per-file-ignores]] لملفات معيّنة، و [[# noqa: CODE]] لسطر واحد.

**الكاش:** ruff بيحفظ نتيجة كل ملف في [[.ruff_cache]]، فالتشغيل التاني بيفحص اللي اتغيّر بس. ضيف [[.ruff_cache/]] لـ [[.gitignore]]. و [[--no-cache]] للقياس بس.`,
            when: R`في أي مشروع من أول يوم: [[ruff format]] و [[ruff check --fix]] قبل كل commit (من المحرر أو pre-commit)، و [[ruff check .]] و [[ruff format --check .]] في CI. ولو المشروع بيستخدم black و flake8 و isort فعلًا، ruff بيقوم مقامهم بإعدادات قريبة، بس اعمل commit التنسيق لوحده الأول. وفي VS Code إضافة Ruff بتشغّله وانت بتكتب.`,
            mistakes: R`تعتمد على القواعد الافتراضية (بتتغيّر بين النسخ، شوف التمرين التاني) بدل [[select]] صريحة. و [[--unsafe-fixes]] على المشروع كله من غير ما تراجع. و [[# noqa]] من غير كود فتسكت أي قاعدة على السطر. وتخلط commit التنسيق (آلاف السطور) مع تعديل حقيقي فالـ review يبقى مستحيل. وتشغّل [[ruff format]] و black مع بعض فكل واحد يرجّع شغل التاني في الحالات اللي بيختلفوا فيها. ومتثبتش نسخة ruff فـ CI يقع يوم ما نسخة جديدة تزوّد قاعدة.`
          },
          teach: R`## أداة واحدة، شغلتين

| الأمر | بيعمل إيه | بيغيّر الملفات؟ |
|---|---|---|
| [[ruff check]] | linter: بيدوّر على مشاكل بأكواد | لأ، إلا مع [[--fix]] |
| [[ruff format]] | formatter: بيعيد كتابة الشكل | آه، إلا مع [[--check]] أو [[--diff]] |

كل اللي تحت اتشغّل فعلًا بـ [[ruff 0.17.3]] و [[black, 26.10.1 (compiled: yes)]] على Python 3.14.3 (ويندوز ١١) و [[python:3.12-slim]].

---

## ١. ملف التجربة

[[messy.py]] فيه ٩ حاجات وحشة عمدًا:

~~~python
import os, sys
import json
from pathlib import Path
def load(path, cache={}):
    if path in cache: return cache[path]
    data = json.load(open(path))
    unused = 1
    cache[path] = data
    return data
def main():
    try:
        print(load(sys.argv[1]))
    except:
        print( 'error' )
    if type(sys.argv) == list: pass
~~~

---

## ٢. [[ruff check]]

~~~text
$ ruff check --output-format concise messy.py
messy.py:1:1: I001 [*] Import block is un-sorted or un-formatted
messy.py:1:8: F401 [*] $__btos$__bt imported but unused
messy.py:3:21: F401 [*] $__btpathlib.Path$__bt imported but unused
messy.py:4:22: B006 Do not use mutable data structures for argument defaults
messy.py:6:22: SIM115 Use a context manager for opening files
messy.py:7:5: F841 Local variable $__btunused$__bt is assigned to but never used
messy.py:13:5: E722 Do not use bare $__btexcept$__bt
Found 7 errors.
[*] 3 fixable with $__bt--fix$__bt (2 unsafe fixes available with $__bt--fix --unsafe-fixes$__bt).
~~~

والـ exit code ١. ومن غير [[--output-format concise]] كل مشكلة بتطلع بالسطور اللي حواليها وسهم وتصليح مقترح، كده:

~~~text
B006 Do not use mutable data structures for argument defaults
 --> messy.py:4:22
  |
2 | import json
3 | from pathlib import Path
4 | def load(path, cache={}):
  |                      ^^
5 |     if path in cache: return cache[path]
6 |     data = json.load(open(path))
  |
help: Replace with $__btNone$__bt; initialize within function
...
note: This is an unsafe fix and may change runtime behavior
~~~

| الكود | المشكلة | ليه مهمة |
|---|---|---|
| [[I001]] | ترتيب الـ imports | شكل بس، بس بيقلل الـ conflicts في git |
| [[F401]] | import مش مستخدم | بيبطّأ التشغيل وبيوهم اللي بيقرا إن الموديول مستخدم |
| [[B006]] | [[cache={}]] افتراضي | الـ dict بيتعمل **مرة واحدة** وقت تعريف الدالة، وبيفضل يكبر بين النداءات |
| [[SIM115]] | [[open()]] من غير [[with]] | الملف مبيتقفلش في وقت معروف |
| [[F841]] | متغير مستخدمش | غالبًا نسيت تستخدمه، يعني باج |
| [[E722]] | [[except:]] فاضي | بيبلع [[KeyboardInterrupt]] و [[SystemExit]] (درس «sys.exit و exit codes») |

لاحظ إن [[E701]] (اتنين statement في سطر بـ [[:]]) و [[E721]] ([[type(x) == list]]) **مظهروش**: مش في القواعد الافتراضية للنسخة دي. مع [[--select E,F]]:

~~~text
$ ruff check --select E,F --output-format concise messy.py
messy.py:1:1: E401 [*] Multiple imports on one line
messy.py:1:8: F401 [*] $__btos$__bt imported but unused
messy.py:3:21: F401 [*] $__btpathlib.Path$__bt imported but unused
messy.py:5:21: E701 Multiple statements on one line (colon)
messy.py:7:5: F841 Local variable $__btunused$__bt is assigned to but never used
messy.py:13:5: E722 Do not use bare $__btexcept$__bt
messy.py:15:8: E721 Use $__btis$__bt and $__btis not$__bt for type comparisons, or $__btisinstance()$__bt for isinstance checks
messy.py:15:30: E701 Multiple statements on one line (colon)
Found 8 errors.
~~~

الدرس: الافتراضي بيتغيّر بين النسخ، فاكتب [[select]] صريحة (القسم ٥).

> **فرق ظهر في Docker:** نفس الملف في [[python:3.12-slim]] على فولدر متوصّل من ويندوز ([[-v]]) طلّع مشكلة تامنة: [[EXE002 The file is executable but no shebang is present]]، لأن الملفات اللي جاية من ويندوز بتبان هناك عليها صلاحية تنفيذ. على لينكس عادي بتختفي بـ [[chmod -x messy.py]]، والباقي نفس الناتج بالحرف.

### [[--statistics]]

~~~text
$ ruff check --statistics messy.py
2	F401  	[*] unused-import
1	E722  	[ ] bare-except
1	B006  	[ ] mutable-argument-default
1	SIM115	[ ] open-file-with-context-handler
1	I001  	[*] unsorted-imports
1	F841  	[ ] unused-variable
~~~

على مشروع قديم فيه مئات المشاكل، ده بيقولك تبدأ بإيه.

---

## ٣. [[--fix]]

~~~text
$ ruff check --fix --output-format concise messy.py
messy.py:5:22: B006 Do not use mutable data structures for argument defaults
messy.py:7:22: SIM115 Use a context manager for opening files
messy.py:8:5: F841 Local variable $__btunused$__bt is assigned to but never used
messy.py:14:5: E722 Do not use bare $__btexcept$__bt
Found 7 errors (3 fixed, 4 remaining).
2 unsafe fixes available with $__bt--fix --unsafe-fixes$__bt.
~~~

صلّح التلاتة اللي عليهم [[[*]]]: رتّب الـ imports وشال [[os]] و [[Path]]. والباقي يا محتاج تفكير ([[E722]]: تمسك أنهي exception؟) يا التصليح ممكن يغيّر السلوك ([[B006]] و [[F841]]: unsafe).

---

## ٤. [[ruff format]]

~~~text
$ ruff format --diff messy.py
--- messy.py
+++ messy.py
@@ -3,14 +3,18 @@
 def load(path, cache={}):
-    if path in cache: return cache[path]
+    if path in cache:
+        return cache[path]
     data = json.load(open(path))
...
+
+
 def main():
     try:
         print(load(sys.argv[1]))
     except:
-        print( 'error' )
-    if type(sys.argv) == list: pass
+        print("error")
+    if type(sys.argv) == list:
+        pass

1 file would be reformatted
~~~

| التغيير | القاعدة |
|---|---|
| [[if ...: return ...]] بقى سطرين | statement واحد في السطر |
| سطرين فاضيين قبل [[def main]] | بين الدوال اللي على مستوى الملف |
| [[print( 'error' )]] بقى [[print("error")]] | علامات تنصيص دبل، ومفيش مسافات جوه الأقواس |

وبعدين [[ruff format messy.py]] طبع [[1 file reformatted]]. و [[ruff format --check]] على ملف مش متنسّق بيطبع [[1 file would be reformatted]] ويخرج بـ ١: ده اللي في CI.

> **الـ formatter مبيصلّحش المعنى:** بعد التنسيق [[cache={}]] و [[except:]] لسه موجودين. ده شغل [[check]].

---

## ٥. الإعدادات

~~~toml
[tool.ruff]
line-length = 100
target-version = "py312"

[tool.ruff.lint]
select = ["E", "F", "I", "B", "UP", "SIM"]
ignore = ["E701"]

[tool.ruff.lint.per-file-ignores]
"tests/*" = ["B011"]
~~~

| الإعداد | معناه |
|---|---|
| [[line-length]] | أقصى طول سطر للـ formatter ولقاعدة [[E501]] |
| [[target-version]] | أقل Python هتشتغل عليه، فـ [[UP]] ميقترحش صيغة أحدث منه |
| [[select]] | القواعد اللي هتشتغل بالظبط، بدل الافتراضي |
| [[ignore]] | قواعد مش عايزها (هنا [[E701]] مثال) |
| [[per-file-ignores]] | قاعدة مقفولة في ملفات معيّنة بس |

ولسطر واحد: [[unused = 1  # noqa: F841]]. مع الإعدادات دي والـ noqa، [[ruff check .]] طلّع ٨ مشاكل منهم [[E401]] و [[E721]] (لأن [[E]] كلها اختارناها) ومنهمش [[F841]] ولا [[E701]].

### [[UP]]: تحديث الكود القديم

~~~python
from typing import List, Optional
def f(x: Optional[int]) -> List[int]:
    return [x or 0]
~~~

~~~text
old.py:1:1: UP035 $__bttyping.List$__bt is deprecated, use $__btlist$__bt instead
old.py:1:1: I001 [*] Import block is un-sorted or un-formatted
old.py:2:10: UP045 [*] Use $__btX | None$__bt for type annotations
old.py:2:28: UP006 [*] Use $__btlist$__bt instead of $__btList$__bt for type annotation
Found 4 errors.
~~~

وبعد [[--fix]] الملف بقى [[def f(x: int | None) -> list[int]:]] والـ import اتشال. ده نفس الصيغة اللي في درس «type hints» في تاب «Python و FastAPI».

---

## ٦. السرعة (اتقاست فعلًا)

نسخت ملفات [[.py]] اللي في فولدر المكتبة القياسية لـ Python 3.14 (١٥٣ ملف، ١٢٩,١٠٧ سطر) وقستهم بـ [[time.perf_counter()]] حوالين [[subprocess.run]]:

| الأمر | الوقت | الناتج |
|---|---|---|
| [[ruff format --check --no-cache big]] | ٠.٢٩ ثانية | [[152 files would be reformatted, 1 file already formatted]] |
| [[black --check -q big]] | ١٧.٦٥ ثانية | [[151 files would be reformatted, 2 files would be left unchanged.]] |
| [[ruff check --no-cache big]] | ٠.١٤ ثانية | |

يعني ruff هنا أسرع حوالي ٦٠ مرة، والاتنين متفقين على كل الملفات تقريبًا (فرق ملف واحد). الأرقام على جهازك هتختلف، والنسبة هي المهمة.

---

## ٧. في الشغل اليومي

~~~bash
ruff check --fix . && ruff format .
~~~

قبل كل commit (أو خليها تتعمل لوحدها من VS Code أو pre-commit). وفي CI:

~~~yaml
- run: ruff check .
- run: ruff format --check .
- run: mypy .
- run: pytest -q
~~~

وضيف [[.ruff_cache/]] لـ [[.gitignore]].`,
          sol: R`على [[messy.py]]: [[ruff check]] بيطلّع ٧ مشاكل ([[I001]] و [[F401]] مرتين و [[B006]] و [[SIM115]] و [[F841]] و [[E722]])، و [[--fix]] بيصلّح ٣ ويسيب ٤. و [[ruff format --diff]] بيقسم السطور اللي فيها [[:]] ويحط سطرين قبل [[def main]] ويحوّل [[print( 'error' )]] لـ [[print("error")]].

النسخة النظيفة (اتشغّل عليها [[ruff check]] و [[ruff format --check]] وعدّت):`,
          solCode: R`import json
import sys


def load(path, cache=None):
    if cache is None:
        cache = {}
    if path in cache:
        return cache[path]
    with open(path, encoding="utf-8") as f:
        data = json.load(f)
    cache[path] = data
    return data


def main():
    try:
        print(load(sys.argv[1]))
    except (OSError, json.JSONDecodeError):
        print("error")
    if isinstance(sys.argv, list):
        pass`,
        },
        {
          cmd: "mypy",
          title: "type hints و mypy: يمسك الغلطة قبل ما السكربت يشتغل",
          learn: R`تزوّد type hints لسكربت موجود خطوة خطوة، وتشغّل mypy عليه، وتقرا كل خطأ بالكود بتاعه، وتظبطه في [[pyproject.toml]] وفي CI، وتعرف تعمل إيه مع مكتبة مالهاش أنواع.`,
          out: R`أربع باجات في سكربت بتتمسك من غير ما تشغّله ولا مرة، وأي PR بيبعت [[str]] مكان [[Path]] أو بينسى [[None]] بيقف في CI.`,
          use: {
            work: R`في أي مشروع فيه أكتر من شخص، mypy في CI بيمسك نوع الغلطات اللي بتعدّي من الـ review: دالة بقت ترجّع [[None]] أحيانًا، أو حد بعت رقم مكان نص.`,
            prog: R`الأنواع توثيق بيتفحص: [[def load(path: Path) -> list[dict[str, str]]]] بيقولك الدالة بتاخد إيه وترجّع إيه، و mypy بيتأكد إن ده لسه صح بعد كل تعديل.`,
          },
          desc: R`الـ type hints ([[path: Path]] و [[-> int]]) Python **مش بيفحصها وهو بيشغّل**: السكربت بيقع بعدين في سطر تاني خالص. **mypy** أداة بتقرا الكود من غير ما تشغّله وبتقولك فين النوع غلط، بالسطر وكود الخطأ ([[[arg-type]]] و [[[return-value]]]...)، وبتخرج بـ ١ لو لقت غلط، فتتحط في CI.

الصيغة نفسها (و [[list[int]]] و [[X | None]] و [[Literal]] و generics) في درس «type hints» في تاب «Python و FastAPI». الدرس ده عن الأداة: إزاي تشغّلها على سكربت حقيقي، وتقرا أخطاءها، و [[--strict]]، والإعدادات، والمكتبات اللي مالهاش أنواع.

كل اللي تحت اتشغّل فعلًا بـ [[mypy==2.4.1]] على Python 3.14 (ويندوز) و Python 3.12 ([[python:3.12-slim]])، ومعاه [[types-requests==2.33.0.20261030]] و [[types-PyYAML==6.0.12.20261103]].`,
          example: R`python -m pip install "mypy==2.4.1"
mypy report.py
mypy --strict fixed.py
mypy .
python -m pip install "types-requests==2.33.0.20261030" "types-PyYAML==6.0.12.20261103"
python -c "from typing import reveal_type; reveal_type({'a': '1'})"`,
          lines: [
            R`بيسطّب mypy في الـ venv بنسخة ثابتة (زي أي أداة تطوير، مش في Python بتاع الجهاز). [[python -m pip]] عشان تتأكد إنه رايح للـ Python ده بالظبط (درس «python -m pip والأدوات المدفونة»).`,
            R`بيفحص ملف واحد من غير ما يشغّله: بيطبع كل غلطة بشكل [[الملف:السطر: error: الوصف [الكود] ]]، وفي الآخر [[Found 4 errors in 1 file]] والـ exit code ١ (أو [[Success: no issues found]] و ٠).`,
            R`[[--strict]] بيشغّل كل الفحوصات الإضافية: أي دالة من غير أنواع غلطة، وأي [[Any]] راجع من دالة ليها نوع غلطة. ده المستوى اللي بتوصله في الآخر، مش أول يوم.`,
            R`[[.]] يعني كل ملفات [[.py]] في الفولدر واللي تحته، وبياخد الإعدادات من [[[tool.mypy]]] في [[pyproject.toml]] لو موجود. ده السطر اللي بيتحط في CI.`,
            R`مكتبات زي [[requests]] و [[PyYAML]] مش جايبة أنواعها معاها، والأنواع في حزم منفصلة اسمها [[types-...]]. من غيرها mypy بيقول [[Library stubs not installed for "requests"]]. وبنثبّت نسختها زي أي مكتبة.`,
            R`[[reveal_type]] بتقولك النوع اللي mypy شايفه لأي قيمة. جوه ملف mypy بيطبعه [[note: Revealed type is ...]]، ولو السكربت اتشغّل عادي لازم تعملها import من [[typing]] (من 3.11)، وبتطبع [[Runtime type is 'dict']] على stderr وترجّع القيمة زي ما هي.`,
          ],
          try: R`اعمل [[sales.csv]] فيه [[city,amount]] وسطرين، واكتب [[report.py]] اللي في الشرح. شغّل [[python report.py sales.csv]] واقرا الـ traceback، وبعدين [[mypy report.py]] وقارن: mypy لقى كام غلطة، والـ traceback وراك كام؟ صلّح الأربعة لحد [[Success]]، وبعدين جرّب [[--strict]] وصلّح اللي يطلع.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** شغّل [[report.py]] اللي في الشرح بـ Python الأول، وبعدين [[mypy report.py]]. كام غلطة هتشوف في كل واحد؟`, done: R`Python وقع عند أول غلطة بس: [[AttributeError: 'str' object has no attribute 'open']] (والتلاتة التانيين ماوصلهمش)، و mypy طلّع الأربعة مرة واحدة ([[arg-type]] و [[operator]] و [[index]] و [[return-value]]) و [[Found 4 errors in 1 file]] و exit ١.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** حطيت [[reveal_type(city)]] في [[main]] عشان تشوف النوع، و mypy عدّى، بس السكربت وقع لما شغّلته. ليه، وإيه الحل؟`, done: R`Python وقع بـ [[NameError: name 'reveal_type' is not defined]]: mypy بيعرفها لوحده بس Python لأ. الحل تشيلها بعد ما تعرف النوع، أو [[from typing import reveal_type]] (من 3.11) فتطبع [[Runtime type is 'dict']] وتكمّل.` },
            { lvl: 'تطبيق', t: R`**اقرا:** حط [[reveal_type(city)]] قبل [[if city is None: return 1]] وبعدها، وشغّل mypy.`, done: R`قبل الـ if: [[Revealed type is "dict[str, str] | None"]]، وبعدها [[Revealed type is "dict[str, str]"]]. ده اسمه narrowing: mypy فهم إن [[None]] اتشال، فـ [[city["amount"]]] بقى مسموح من غير ولا cast.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** شغّل [[mypy --strict]] على سكربت من سكربتات وحدة الأتمتة (زي [[json_to_csv.py]] أو [[find_duplicates.py]]). اعمل جدول بأكواد الأخطاء وعدد كل واحد.`, done: R`عندك جدول (غالبًا [[no-untyped-def]] فوق)، وصلّحت لحد ما بقى [[Success]]، وكتبت عدد الأسطر اللي اتغيّرت، وعرفت ولا واحد من الأخطاء كان باج حقيقي ولا لأ.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[import requests]] و [[import yaml]] في ملف، و mypy قال [[Library stubs not installed for "requests"  [import-untyped]]]. صلّحه بطريقتين.`, done: R`مرة سطّبت [[types-requests]] و [[types-PyYAML]] بنسخ ثابتة فبقى [[Success]]، وبعدها mypy مسك [[timeout="5"]] (نص بدل رقم) و [[r.status_code + "!"]] في ملف تاني. ومرة بـ [[[[tool.mypy.overrides]]]] و [[ignore_missing_imports = true]] لـ [[yaml]] بس، وكتبت إن التانية بتطفي الفحص على المكتبة دي.` },
            { lvl: 'تحدي', t: R`**ابني:** [[pyproject.toml]] فيه [[[tool.mypy]]] بـ [[strict = true]] و [[python_version = "3.12"]]، وخطوة في GitHub Actions بتشغّل [[mypy .]] بعد [[ruff check .]] و قبل [[pytest]]، وسكربت قديم فيه [[# type: ignore[no-untyped-def]]] مؤقت بالكود (مش [[# type: ignore]] لوحدها).`, done: R`PR فيه [[return "ok"]] في دالة [[-> int]] بيقع في خطوة mypy بـ [[[return-value]]]، والسليم أخضر، و [[git grep "type: ignore$"]] مبيلاقيش ولا ignore من غير كود.` },
          ],
          deep: {
            why: R`أغلب الباجات في السكربتات مش منطق معقّد: قيمة ممكن تبقى [[None]] ومحدش فحصها، أو نص اتبعت مكان [[Path]]، أو دالة اتغيّرت ترجّع حاجة تانية والأماكن اللي بتناديها متعرفش. دي بتظهر وقت التشغيل، غالبًا في cron الساعة ٣ الفجر. mypy بيمسكها كلها قبل ما السكربت يشتغل ولا مرة، وفي ملف كامل مرة واحدة.`,
            how: R`mypy بيقرا الكود (من غير ما ينفّذه) وبيحسب نوع كل تعبير: [[load(argv[0])]] يعني [[argv]] نوعه [[list[str]]] فـ [[argv[0]]] [[str]]، والدالة عايزة [[Path]]، فـ [[[arg-type]]].

**الدوال من غير أنواع:** الـ default إن mypy **مبيفحصش جوه** الدالة اللي مالهاش أي annotation، وبيعتبر باراميتراتها [[Any]]. عشان كده تقدر تبدأ على مشروع قديم من غير ألف غلطة، وتزوّد الأنواع دالة دالة. و [[--strict]] بيقفل الباب ده ([[no-untyped-def]]).

**الـ narrowing:** بعد [[if x is None: return]] أو [[isinstance(x, str)]]، mypy بيعرف النوع اتضيّق.

**المكتبات:** لو المكتبة فيها ملف [[py.typed]] أنواعها جوها. لو لأ، الأنواع في [[types-<اسم>]] (من مشروع typeshed)، أو مفيش خالص فتعمل [[ignore_missing_imports]] ليها هي بس.

**أكواد الأخطاء** (اللي بين [[[ ]]]) هي اللي بتكتبها في [[# type: ignore[code]]] عشان تسكت غلطة واحدة بعينها، والكود موجود في توثيق mypy بشرحه.

**البدائل:** pyright (هو اللي ورا Pylance في VS Code، فبيعلّم على نفس الغلطات وانت بتكتب) و Pyrefly و ty من Astral. بيشتغلوا بنفس الأنواع، والفروق في التفاصيل والسرعة.`,
            when: R`أي سكربت هيتجدول أو هيعيش أكتر من أسبوع، وأي مشروع فيه أكتر من ملف أو أكتر من شخص. ابدأ بـ [[mypy .]] من غير strict على الكود الجديد، وبعدين [[strict = true]] لما الأخطاء تقل. وسكربت تجربة هترميه النهارده مش محتاج.`,
            mistakes: R`تفتكر إن الأنواع بتحمي وقت التشغيل (لأ، إلا في Pydantic و FastAPI). وتسيب [[reveal_type]] في الكود فيقع. و [[# type: ignore]] من غير كود فتسكت أي غلطة جديدة في نفس السطر. و [[ignore_missing_imports = true]] على المشروع كله بدل المكتبة دي بس. وتسطّب mypy في Python بتاع الجهاز بدل الـ venv فيشوف مكتبات غير اللي المشروع شايفها. وتكتب [[Any]] في كل حتة عشان mypy يسكت.`
          },
          teach: R`## الفكرة: الغلطة تبان قبل التشغيل

Python بيشغّل السطر ويكتشف الغلطة لما يوصله. mypy بيقرا الملف كله ويقولك على كل الغلطات اللي في الأنواع مرة واحدة، من غير ما ينفّذ ولا سطر. كل اللي تحت اتشغّل فعلًا: [[mypy 2.4.1 (compiled: yes)]] على Python 3.14.3 (ويندوز ١١) وعلى [[python:3.12-slim]].

---

## ١. التسطيب

~~~bash
python -m pip install "mypy==2.4.1"
mypy --version
~~~

~~~text
mypy 2.4.1 (compiled: yes)
~~~

جوه الـ venv بتاع المشروع، عشان mypy يشوف نفس المكتبات اللي السكربت شايفها.

---

## ٢. سكربت فيه ٤ باجات

[[report.py]] بيقرا [[sales.csv]] ويطبع الإجمالي وصف القاهرة:

~~~python
import csv
import sys
from pathlib import Path


def load(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def total(rows: list[dict[str, str]], column: str) -> float:
    return sum(float(r[column]) for r in rows)


def find_city(rows, name: str) -> dict[str, str] | None:
    for r in rows:
        if r["city"] == name:
            return r
    return None


def main(argv: list[str]) -> int:
    rows = load(argv[0])
    print(total(rows, "amount") + " EGP")
    city = find_city(rows, "Cairo")
    print(city["amount"])
    return "ok"


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
~~~

### Python بيقول إيه

~~~text
$ python report.py sales.csv
Traceback (most recent call last):
  File "...report.py", line 31, in <module>
    sys.exit(main(sys.argv[1:]))
  File "...report.py", line 23, in main
    rows = load(argv[0])
  File "...report.py", line 7, in load
    with path.open(newline="", encoding="utf-8-sig") as f:
         ^^^^^^^^^
AttributeError: 'str' object has no attribute 'open'
~~~

غلطة واحدة، وفي سطر ٧ مع إن السبب في سطر ٢٣. ولو صلّحتها هتقع في اللي بعدها، وهكذا ٤ مرات.

### mypy بيقول إيه

~~~text
$ mypy report.py
report.py:23: error: Argument 1 to "load" has incompatible type "str"; expected "Path"  [arg-type]
report.py:24: error: Unsupported operand types for + ("float" and "str")  [operator]
report.py:26: error: Value of type "dict[str, str] | None" is not indexable  [index]
report.py:27: error: Incompatible return value type (got "str", expected "int")  [return-value]
Found 4 errors in 1 file (checked 1 source file)
~~~

والـ exit code ١. نفس الناتج بالحرف على 3.12.

| السطر | الكود | معناه | التصليح |
|---|---|---|---|
| 23 | [[arg-type]] | بعتنا [[str]] لدالة عايزة [[Path]] | [[load(Path(argv[0]))]] |
| 24 | [[operator]] | رقم + نص | [[f"{total(rows, 'amount')} EGP"]] |
| 26 | [[index]] | [[find_city]] ممكن ترجّع [[None]] و [[None["amount"]]] بيقع | افحص [[None]] الأول |
| 27 | [[return-value]] | الدالة قالت [[-> int]] ورجّعت نص | [[return 0]] |

لاحظ إن mypy **مقالش حاجة** عن [[find_city(rows, ...)]] اللي [[rows]] فيها من غير نوع: الباراميتر من غير annotation بيتعامل [[Any]]، والغلطات جواه مبتتفحصش. ده قصد، عشان تقدر تبدأ على كود قديم.

---

## ٣. الـ narrowing و [[reveal_type]]

بعد التصليح، في [[main]]:

~~~python
    city = find_city(rows, "Cairo")
    reveal_type(city)
    if city is None:
        print("no Cairo rows", file=sys.stderr)
        return 1
    reveal_type(city)
    print(city["amount"])
    return 0
~~~

~~~text
$ mypy fixed.py
fixed.py:26: note: Revealed type is "dict[str, str] | None"
fixed.py:30: note: Revealed type is "dict[str, str]"
Success: no issues found in 1 source file
~~~

بعد [[if city is None: return 1]]، mypy عارف إن [[None]] مش ممكن، فـ [[city["amount"]]] بقى سليم.

> **فخ:** [[reveal_type]] اسم mypy بيعرفه لوحده، بس Python لأ. السكربت ده لما اتشغّل وقع بـ [[NameError: name 'reveal_type' is not defined]]. يا تشيلها بعد ما تعرف النوع، يا [[from typing import reveal_type]] (من 3.11):

~~~text
$ python -c "from typing import reveal_type; reveal_type({'a': '1'})"
Runtime type is 'dict'
~~~

---

## ٤. [[--strict]]

~~~text
$ mypy --strict fixed.py
fixed.py:15: error: Function is missing a type annotation for one or more parameters  [no-untyped-def]
fixed.py:18: error: Returning Any from function declared to return "dict[str, str] | None"  [no-any-return]
Found 2 errors in 1 file (checked 1 source file)
~~~

الاتنين بسبب [[rows]] اللي من غير نوع: الأولى بتقول «اكتب نوعه»، والتانية بتقول إن [[r]] جاي من [[rows]] فهو [[Any]]، يعني الدالة بترجّع حاجة mypy ميعرفش نوعها. سطر واحد بيصلّح الاتنين:

~~~python
def find_city(rows: list[dict[str, str]], name: str) -> dict[str, str] | None:
~~~

~~~text
$ mypy --strict fixed.py
Success: no issues found in 1 source file
~~~

---

## ٥. الإعدادات في [[pyproject.toml]]

~~~toml
[tool.mypy]
strict = true
python_version = "3.12"

[[tool.mypy.overrides]]
module = ["yaml"]
ignore_missing_imports = true
~~~

| الإعداد | ليه |
|---|---|
| [[strict = true]] | زي [[--strict]] من غير ما حد يفتكر يكتبه |
| [[python_version = "3.12"]] | يفحص كأن الكود هيشتغل على 3.12 (السيرفر)، حتى لو انت على 3.14. فلو استخدمت حاجة جديدة في 3.13 بيعلّم عليها |
| [[overrides]] | إعداد لموديول معيّن بس. هنا: سكت عن [[yaml]] لوحده بدل المشروع كله |

و [[mypy .]] بياخدهم لوحده. وفي التجربة دي، [[mypy .]] على فولدر فيه السكربت قبل تصليح [[rows]] طلّع نفس غلطتين الـ strict، ومحتاجتش أكتب [[--strict]].

---

## ٦. مكتبات مالهاش أنواع

~~~python
import requests
import yaml
~~~

~~~text
$ mypy net.py
net.py:1: error: Library stubs not installed for "requests"  [import-untyped]
net.py:1: note: Hint: "python3 -m pip install types-requests"
net.py:1: note: (or run "mypy --install-types" to install all missing stub packages)
net.py:2: error: Library stubs not installed for "yaml"  [import-untyped]
net.py:2: note: Hint: "python3 -m pip install types-PyYAML"
Found 2 errors in 1 file (checked 1 source file)
~~~

| الحل | إمتى |
|---|---|
| [[pip install "types-requests==2.33.0.20261030" "types-PyYAML==6.0.12.20261103"]] | الأحسن: mypy يفحص استخدامك للمكتبة فعلًا. ثبّت النسخ في [[requirements-dev.txt]] |
| [[ignore_missing_imports = true]] في [[overrides]] للمكتبة دي | مكتبة ملهاش types خالص |
| [[import requests  # type: ignore[import-untyped]]] | سطر واحد مؤقت |

وبعد ما سطّبت الـ stubs، mypy بقى يشوف جوه requests. الملف ده:

~~~python
import requests
r = requests.get("http://x", timeout="5")
print(r.status_code + "!")
~~~

~~~text
net2.py:2: error: Argument "timeout" to "get" has incompatible type "str"; expected "float | tuple[float | None, float | None] | None"  [arg-type]
net2.py:3: error: Unsupported operand types for + ("int" and "str")  [operator]
Found 2 errors in 1 file (checked 1 source file)
~~~

---

## ٧. الـ exit codes، و CI

| الحالة | الناتج | exit |
|---|---|---|
| مفيش غلطات | [[Success: no issues found in 1 source file]] | ٠ |
| فيه غلطات | [[Found 4 errors in 1 file ...]] | ١ |
| ملف مش موجود | [[nope.py: error: Cannot read file: No such file or directory]] | ٢ |

فخطوة CI بسيطة:

~~~yaml
- run: python -m pip install -r requirements-dev.txt
- run: ruff check .
- run: mypy .
- run: pytest -q
~~~

الترتيب: ruff الأسرع (أجزاء من الثانية، درس «ruff check و ruff format»)، وبعده mypy، وبعده الاختبارات. أي واحد بيفشل بيوقف الباقي.

---

## ٨. على مشروع قديم: خطوة خطوة

1. [[mypy .]] من غير strict: صلّح الغلطات الحقيقية بس.
2. زوّد أنواع للدوال اللي بتتنادى من أماكن كتير الأول (الحدود بين الملفات).
3. [[strict = true]] في [[overrides]] لملف أو اتنين جداد، وبعدين المشروع كله.
4. أي [[# type: ignore]] يبقى بالكود ([[# type: ignore[no-untyped-def]]]) وجنبه سبب، عشان تلاقيه وتشيله بعدين.

والأنواع مبتغيّرش أي حاجة وقت التشغيل: السكربت بعد كل الشغل ده بيطبع [[230.5 EGP]] و [[150.5]] زي ما كان المفروض من الأول.`,
          sol: R`[[python report.py sales.csv]] بيقع بـ [[AttributeError: 'str' object has no attribute 'open']] بس. و [[mypy report.py]] بيطلّع ٤ غلطات ([[arg-type]] في 23 و [[operator]] في 24 و [[index]] في 26 و [[return-value]] في 27) و exit ١.

بعد التصليح ([[load(Path(argv[0]))]] و f-string و فحص [[None]] و [[return 0]]): [[Success: no issues found in 1 source file]]، والسكربت بيطبع [[230.5 EGP]] و [[150.5]] على [[sales.csv]] فيه [[Cairo,150.5]] و [[Alex,80]].

[[--strict]] بعدها بيطلّع غلطتين ([[no-untyped-def]] و [[no-any-return]])، وإنك تكتب نوع [[rows]] في [[find_city]] زي [[load]] بالظبط بيصلّح الاتنين.`,
          solCode: R`def main(argv: list[str]) -> int:
    rows = load(Path(argv[0]))
    print(f"{total(rows, 'amount')} EGP")
    city = find_city(rows, "Cairo")
    if city is None:
        print("no Cairo rows", file=sys.stderr)
        return 1
    print(city["amount"])
    return 0`,
          ci: [
            { os: ['windows', 'ubuntu', 'macos'], sh: 'python', run: R`from pathlib import Path
from typing import reveal_type, get_type_hints
def load(path: Path) -> list[str]:
    return [type(path).__name__]
print("no runtime check:", load("sales.csv"))
print("hints:", get_type_hints(load))
x = reveal_type({"a": "1"})
print("returned:", x)`, expect: [R`no runtime check: ['str']`, R`'path': <class 'pathlib.Path'>`, R`Runtime type is 'dict'`, R`returned: {'a': '1'}`] },
          ],
        },
        {
          cmd: "pytest لسكربت",
          title: "اختبر السكربت بملفات مؤقتة",
          desc: R`سكربت بيمسح ملفات لازم يتختبر قبل ما يتجدول. [[pytest]] مع [[tmp_path]]: كل اختبار بياخد فولدر مؤقت فاضي، تعمل فيه ملفات بأعمار مختلفة، وتنادي [[main([...])]] بالـ arguments كـ list، وتتأكد مين اتمسح ومين فضل والـ exit code كام.

ده سبب إن السكربتات في الدروس اللي فاتت مكتوبة بـ [[main(argv=None)]] بترجّع رقم: الاختبار بينادي نفس الدالة اللي الترمنال بيناديها. أساسيات pytest في دروس «pytest» و «tmp_path» و «monkeypatch» في نفس التاب ده.`,
          example: R`# tests/test_clean_old_files.py
import logging
import os
import time
from pathlib import Path
import pytest
from clean_old_files import main
def make(path: Path, days_old: float) -> Path:
    path.write_text("x", encoding="utf-8")
    t = time.time() - days_old * 86400
    os.utime(path, (t, t))
    return path
def test_dry_run_deletes_nothing(tmp_path, caplog):
    caplog.set_level(logging.INFO)
    old = make(tmp_path / "old.log", 40)
    assert main([str(tmp_path), "--days", "30"]) == 0
    assert old.exists()
    assert "would delete old.log" in caplog.text
def test_apply_deletes_only_old(tmp_path):
    (tmp_path / "sub").mkdir()
    old = make(tmp_path / "sub" / "old.log", 40)
    new = make(tmp_path / "new.log", 1)
    assert main([str(tmp_path), "--days", "30", "--apply"]) == 0
    assert not old.exists()
    assert new.exists()
def test_refuses_home(tmp_path, monkeypatch):
    monkeypatch.setattr(Path, "home", lambda: tmp_path)
    make(tmp_path / "old.log", 40)
    assert main([str(tmp_path), "--days", "1", "--apply"]) == 2
    assert (tmp_path / "old.log").exists()
def test_days_must_be_a_number(capsys):
    with pytest.raises(SystemExit) as exc:
        main(["/tmp", "--days", "abc"])
    assert exc.value.code == 2
    assert "invalid int value: 'abc'" in capsys.readouterr().err`,
          try: R`حط [[clean_old_files.py]] (درس «clean_old_files.py») في فولدر، وجنبه [[tests/test_clean_old_files.py]]. شغّل [[python -m pytest -q]]. وبعدين جرّب [[pytest -q]] لوحده. وبعدين امسح سطر [[caplog.set_level(logging.INFO)]] وشغّل تاني واقرا الفشل.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اكتب اختبار:** لسكربت المسح نادي [[main(["--days", "30", str(tmp_path)])]] من غير [[--apply]]، واتأكد إن مفيش ولا ملف اتمسح وإن الـ exit code ٠.`, done: R`الاختبار أخضر، ولو حد غيّر الـ default للسكربت يمسح من غير [[--apply]] الاختبار ده هيفشل، وده الهدف منه.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** بـ [[capsys]] اتأكد إن السكربت بيطبع اسم كل ملف هيتمسح على stdout، والتحذيرات على stderr.`, done: R`[[out, err = capsys.readouterr()]] و [[assert "old.log" in out]] و [[assert "skipped" in err]] خضرا، ولما بدّلت print بين الاتنين الاختبار فشل.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** اختبار end-to-end بيشغّل السكربت كبرنامج بـ [[subprocess.run([sys.executable, SCRIPT, ...], capture_output=True, text=True)]] ويتأكد من الـ exit code والناتج.`, done: R`الاختبار بيعدّي، وبيمسك حاجات اختبار [[main()]] مبيمسكهاش: [[if __name__]] ناقص، و import بيفشل، و [[sys.exit]] بقيمة غلط.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** السكربت بيستخدم [[datetime.now()]] عشان يحسب العمر. اختبره بوقت ثابت من غير ما تستنى أيام: يا بـ [[monkeypatch]] على دالة [[now()]] في الموديول، يا السكربت ياخد [[--now]] للاختبار بس.`, done: R`الاختبارات بتعدّي في أي يوم وأي ساعة، وحالة الحد (عمر الملف ٣٠ يوم بالظبط) ليها اختبار.` },
          ],
          deep: {
            why: R`سكربت المسح لو فيه bug في الشرط ([[>]] بدل [[<]]) هيمسح الملفات الجديدة بدل القديمة. اختبار ٥ سطور بيمسك ده على فولدر مؤقت، مش على السيرفر.`,
            how: R`[[from clean_old_files import main]]: ده السبب الحقيقي لـ [[if __name__ == "__main__"]]. الـ import مش بيشغّل حاجة.

[[tmp_path]] فولدر جديد لكل اختبار، و pytest بيمسحه بعدين (درس «tmp_path»). و [[os.utime(path, (t, t))]] بيغيّر وقت الوصول والتعديل، فتعمل ملف «عمره 40 يوم» في ثانية.

[[caplog]] بيمسك رسايل الـ logging. ليه [[set_level]]؟ السكربت بيعمل [[basicConfig(level=INFO)]]، بس pytest بيكون حاط handler على الـ root logger قبلها، و basicConfig مبيعملش حاجة لو فيه handlers. فالمستوى بيفضل WARNING والـ INFO مبيوصلش. [[caplog.set_level(logging.INFO)]] بيحل ده.

[[monkeypatch.setattr(Path, "home", lambda: tmp_path)]]: بدّلنا [[Path.home]] نفسها للاختبار ده، فالـ tmp_path بقى «الـ home» والسكربت لازم يرفض (درس «monkeypatch»). ليه مش [[monkeypatch.setenv("HOME", ...)]]؟ [[Path.home()]] بيقرا HOME على لينكس وماك بس، وعلى ويندوز بيقرا USERPROFILE. جربت نسخة HOME على ويندوز: الاختبار وقع بـ [[assert 0 == 2]] والسكربت مسح الملف اللي في tmp_path فعلًا. تبديل الدالة نفسها شغال على الاتنين.

[[pytest.raises(SystemExit)]]: argparse بيعمل [[sys.exit(2)]] على أي غلط، ده بيرمي SystemExit و [[exc.value.code]] هو الرقم. و [[capsys]] بيمسك stdout و stderr.

[[python -m pytest]] بيحط الفولدر الحالي في sys.path، فـ [[import clean_old_files]] بيلاقيه. [[pytest]] لوحده بيحط فولدر tests بس، فيطلع ModuleNotFoundError. الحل الدايم [[pythonpath = .]] في pytest.ini (درس «pytest.ini»).`,
            when: "أي سكربت بيمسح أو ينقل أو يغيّر أسماء، قبل ما يتجدول أو يتسلّم لحد. وكل ما تصلّح bug ضيف اختبار بيمسكه.",
            mistakes: R`اختبار على فولدرات حقيقية ([[~/Downloads]]). ومسارات ثابتة زي [[/tmp/test]] فاختبارين يدوسوا على بعض. وسكربت كله على مستوى الملف فمينفعش يتعمله import. و [[sys.exit]] جوه الدوال الصغيرة بدل return فكل اختبار محتاج pytest.raises.`
          },
          teach: R`## الملف ده بيعمل إيه؟

ملف اختبارات لسكربت [[clean_old_files.py]] (درس «clean_old_files.py»: بيمسح الملفات الأقدم من N يوم). فيه 4 اختبارات، كل واحد دالة اسمها بيبدأ بـ [[test_]]، و pytest بيلاقيهم وينادي كل واحدة لوحدها. والفكرة: نعمل ملفات **مزيفة بأعمار مزيفة** في فولدر مؤقت، وننادي [[main]] بنفسنا، ونتأكد من النتيجة.

---

## ١. الـ imports

~~~python
import logging
import os
import time
from pathlib import Path
import pytest
from clean_old_files import main
~~~

- [[os]] عشان [[os.utime]] (تحت)، و [[time]] عشان الوقت الحالي، و [[logging]] عشان مستوى الرسايل.
- [[import pytest]]: محتاجينه بس عشان [[pytest.raises]]. الاختبارات نفسها مش محتاجة import عشان تشتغل.
- [[from clean_old_files import main]]: نفس الدالة اللي الترمنال بيناديها. والـ import مش بيشغّل السكربت لأن آخره [[if __name__ == "__main__":]]: الشرط ده False وقت الـ import.

---

## ٢. الدالة المساعدة [[make]]

~~~python
def make(path: Path, days_old: float) -> Path:
    path.write_text("x", encoding="utf-8")
    t = time.time() - days_old * 86400
    os.utime(path, (t, t))
    return path
~~~

- [[write_text("x")]]: اعمل الملف وفيه حرف واحد.
- [[time.time()]] الوقت دلوقتي بالثواني من 1/1/1970 (رقم زي [[1791308859.31]]). و [[86400]] = 24 × 60 × 60 = ثواني اليوم. فـ 40 يوم = [[3456000]] ثانية، والطرح بيدّي «الوقت من 40 يوم».
- [[os.utime(path, (t, t))]]: غيّر وقتين الملف: الأول آخر قراية (atime)، والتاني آخر تعديل (mtime). والسكربت بيبص على الـ mtime، فالملف بقى «عمره 40 يوم» في لحظة.

---

## ٣. الاختبار الأول: الـ dry run مبيمسحش

~~~python
def test_dry_run_deletes_nothing(tmp_path, caplog):
    caplog.set_level(logging.INFO)
    old = make(tmp_path / "old.log", 40)
    assert main([str(tmp_path), "--days", "30"]) == 0
    assert old.exists()
    assert "would delete old.log" in caplog.text
~~~

### الـ arguments بتوع الدالة = fixtures

pytest بيبص على أسماء الـ parameters ويبعت حاجات جاهزة اسمها **fixtures**:

| الاسم | pytest بيبعت إيه |
|---|---|
| [[tmp_path]] | [[Path]] لفولدر جديد فاضي، مخصوص للاختبار ده |
| [[caplog]] | بيمسك رسايل الـ logging، و [[caplog.text]] كلها كنص |
| [[monkeypatch]] | يبدّل حاجة مؤقتًا وبيرجّعها بعد الاختبار |
| [[capsys]] | بيمسك اللي اتطبع على stdout و stderr |

### السطور

- [[caplog.set_level(logging.INFO)]]: خلّي رسايل INFO توصل. السكربت بيعمل [[basicConfig(level=INFO)]]، بس pytest حاطط handler قبله، و [[basicConfig]] مبيعملش حاجة لو فيه handler. فالمستوى بيفضل WARNING، ورسالة [[would delete]] (وهي INFO) مش هتتمسك.
- [[tmp_path / "old.log"]]: [[/]] مع Path بيركّب مسار.
- [[main([str(tmp_path), "--days", "30"])]]: بنبعت الـ arguments كـ list نصوص، بالظبط زي ما argparse كان هياخدها من الترمنال. و [[str()]] لأنها لازم تبقى نصوص.
- [[assert X]]: لو X مش True الاختبار يفشل، و pytest يوريك القيم. فالاختبار ده بيتأكد من 3 حاجات: رجّع 0، والملف لسه موجود، والـ log قال إنه **كان** هيمسحه.

---

## ٤. التاني: [[--apply]] بيمسح القديم بس

~~~python
def test_apply_deletes_only_old(tmp_path):
    (tmp_path / "sub").mkdir()
    old = make(tmp_path / "sub" / "old.log", 40)
    new = make(tmp_path / "new.log", 1)
    assert main([str(tmp_path), "--days", "30", "--apply"]) == 0
    assert not old.exists()
    assert new.exists()
~~~

ملف قديم جوه فولدر فرعي (عشان نتأكد إن [[rglob]] بيدخل جوه)، وملف عمره يوم بره. بعد [[--apply]]: القديم اتمسح ([[not old.exists()]])، والجديد فضل. ده بالظبط الاختبار اللي هيمسك لو حد كتب [[>]] بدل [[<]] في الشرط.

---

## ٥. التالت: بيرفض يمسح في الـ home

~~~python
def test_refuses_home(tmp_path, monkeypatch):
    monkeypatch.setattr(Path, "home", lambda: tmp_path)
    make(tmp_path / "old.log", 40)
    assert main([str(tmp_path), "--days", "1", "--apply"]) == 2
    assert (tmp_path / "old.log").exists()
~~~

إزاي نختبر «بيرفض الـ home» من غير ما نلمس الـ home الحقيقي؟ نكدب عليه:

- [[monkeypatch.setattr(Path, "home", ...)]]: بدّل [[Path.home]] بدالة تانية لحد ما الاختبار يخلص.
- [[lambda: tmp_path]]: دالة من غير arguments بترجّع [[tmp_path]]. فـ [[Path.home()]] جوه السكربت بقت ترجّع الفولدر المؤقت.

فلما ندّي السكربت [[tmp_path]]، هو شايفه الـ home ولازم يرجّع [[2]] ومايمسحش حاجة. ليه مش [[monkeypatch.setenv("HOME", ...)]]؟ لأن [[Path.home()]] على ويندوز بيقرا [[USERPROFILE]] مش [[HOME]]، فالاختبار هيعدّي على لينكس ويفشل على ويندوز (الـ sol فيه التجربة). تبديل الدالة نفسها شغال على الاتنين.

---

## ٦. الرابع: [[--days]] لازم يبقى رقم

~~~python
def test_days_must_be_a_number(capsys):
    with pytest.raises(SystemExit) as exc:
        main(["/tmp", "--days", "abc"])
    assert exc.value.code == 2
    assert "invalid int value: 'abc'" in capsys.readouterr().err
~~~

- argparse لما يلاقي غلط بيطبع رسالة على stderr ويعمل [[sys.exit(2)]]، وده بيرمي exception اسمه [[SystemExit]]. من غير حاجة تمسكه، pytest نفسه كان هيقف.
- [[with pytest.raises(SystemExit) as exc:]]: «الكود اللي جوه **لازم** يرمي SystemExit». لو مرماش، الاختبار يفشل. و [[exc.value]] الـ exception نفسه، و [[.code]] رقم الخروج.
- [[capsys.readouterr().err]]: كل اللي اتطبع على stderr. والرسالة شكلها كده (جربت نفس الـ argparse في Python 3.14):

~~~text الناتج
usage: -c [-h] [--days DAYS]
-c: error: argument --days: invalid int value: 'abc'
~~~

و [[/tmp]] هنا مش مهم إنه موجود: argparse بيقع قبل ما السكربت يبص على الفولدر.

---

## ٧. التشغيل

~~~text شكل الفولدر
clean_old_files.py
tests/
    test_clean_old_files.py
~~~

جربته في [[python:3.13-slim]] بعد [[pip install pytest]] جوه الـ container:

~~~bash
python -m pytest -v
~~~

~~~text الناتج
tests/test_clean_old_files.py::test_dry_run_deletes_nothing PASSED       [ 25%]
tests/test_clean_old_files.py::test_apply_deletes_only_old PASSED        [ 50%]
tests/test_clean_old_files.py::test_refuses_home PASSED                  [ 75%]
tests/test_clean_old_files.py::test_days_must_be_a_number PASSED         [100%]
~~~

و [[-q]] (quiet) بدل [[-v]] (verbose) بيطبع نقطة لكل اختبار عدّى: [[....]] و [[4 passed in 0.03s]]. وعلى ويندوز في venv بـ Python 3.14: نفس [[4 passed]].

### [[python -m pytest]] مش [[pytest]]

~~~text الناتج بـ pytest -q لوحده
E   ModuleNotFoundError: No module named 'clean_old_files'
!!!!!!!!!!!!!!!!!!!! Interrupted: 1 error during collection !!!!!!!!!!!!!!!!!!!!
~~~

[[python -m]] بيشغّل pytest كموديول، وده بيضيف الفولدر الحالي لأماكن الـ import، فـ [[clean_old_files]] بيتلاقي. و [[pytest]] لوحده بيضيف فولدر [[tests]] بس.

### من غير [[caplog.set_level]]

~~~text الناتج
>       assert "would delete old.log" in caplog.text
E       AssertionError: assert 'would delete old.log' in ''
1 failed, 3 passed in 0.05s
~~~

[[>]] السطر اللي فشل، و [[E]] السبب: [[caplog.text]] فاضي [['']]. ده اللي شرحناه في الخطوة ٣.

---

## الخلاصة

| الأداة | بتعمل إيه في الاختبارات دي |
|---|---|
| [[tmp_path]] | فولدر مؤقت لكل اختبار، فمفيش ملف حقيقي بيتلمس |
| [[os.utime]] | يخلي ملف جديد «قديم» |
| [[main([...])]] | ننادي السكربت من غير ترمنال |
| [[caplog]] + [[set_level]] | نقرا رسايل الـ logging |
| [[monkeypatch.setattr]] | نخلي [[Path.home()]] ترجّع اللي احنا عايزينه |
| [[pytest.raises(SystemExit)]] + [[capsys]] | نختبر إن argparse رفض ورسالته صح |`,
          lines: [
            R`[[logging]] هنا عشان الثابت [[logging.INFO]] بس، اللي بنديه لـ [[caplog.set_level]] عشان رسايل INFO بتاعة السكربت تتمسك في الاختبار.`,
            R`[[os]] عشان [[os.utime]]: بتغيّر وقت آخر تعديل للملف، فنعمل ملف «قديم» من غير ما نستنى أيام.`,
            R`[[time]] عشان [[time.time()]]: الوقت دلوقتي بالثواني من 1970، ونطرح منه عمر الملف اللي عايزينه.`,
            R`[[Path]] للـ type hint في [[make]]، وعشان نبدّل [[Path.home]] في اختبار الـ home. والـ [[tmp_path]] اللي pytest بيديهولك هو كمان [[Path]]، فـ [[tmp_path / "old.log"]] شغالة.`,
            R`[[pytest]] نفسه محتاجينه هنا عشان [[pytest.raises]] بس. الـ fixtures زي [[tmp_path]] و [[caplog]] مش محتاجة import: pytest بيديهالك من اسم الـ parameter.`,
            R`بنستورد [[main]] من السكربت نفسه، نفس الدالة اللي الترمنال بينادي عليها. الـ import مبيشغّلش حاجة بفضل [[if __name__ == "__main__"]] في السكربت. وفولدر السكربت لازم يبقى في [[sys.path]]: [[python -m pytest]] من فولدره بيعمل كده، و [[pytest]] لوحده وقع عندي في الـ collection.`,
            R`دالة مساعدة (مش اختبار، لأن اسمها مش بيبدأ بـ [[test_]]): بتعمل ملف وتخليه كأنه اتعدّل من [[days_old]] يوم. بنستخدمها في كذا اختبار بدل ما نكرر نفس التلات سطور.`,
            R`بتعمل الملف وتكتب فيه حرف واحد. المحتوى مش مهم، المهم إنه ملف حقيقي على الديسك عشان السكربت يلاقيه.`,
            R`الوقت من [[days_old]] يوم بالثواني: اليوم = 86400 ثانية (24 × 60 × 60). ده نفس الحساب اللي السكربت بيعمله للـ cutoff، فالاختبار بيتكلم بنفس اللغة.`,
            R`[[os.utime(path, (t, t))]] بتغيّر وقت آخر وصول وآخر تعديل للملف للرقم ده. السكربت بيقارن بـ [[st_mtime]]، فالملف بقى في نظره عمره [[days_old]] يوم.`,
            R`بنرجّع المسار عشان الاختبار يكتب [[old = make(...)]] ويتأكد بعدين الملف لسه موجود ولا اتمسح.`,
            R`أول اختبار: من غير [[--apply]] مفيش حاجة تتمسح. [[tmp_path]] فولدر مؤقت فاضي جديد للاختبار ده بس، و [[caplog]] بيمسك رسايل الـ logging، والاتنين pytest بيجهّزهم من اسم الـ parameter.`,
            R`بيخلي رسايل INFO وأعلى تتمسك. السكربت بيكتب [[would delete]] بمستوى INFO، والمستوى الافتراضي WARNING، و [[basicConfig]] جوه السكربت مبيغيّرهوش تحت pytest. من غير السطر ده [[caplog.text]] بتبقى فاضية والـ assert الأخير بيفشل (جربتها).`,
            R`ملف عمره 40 يوم في الفولدر المؤقت، يعني أقدم من الـ 30 يوم اللي هنديها للسكربت، فالمفروض يتعرض للمسح.`,
            R`بننادي [[main]] بـ list arguments زي اللي كانت هتيجي من الترمنال بالظبط ([[str(tmp_path)]] لأن argv دايمًا نصوص)، من غير [[--apply]]. والـ assert بيتأكد إنها رجّعت 0، يعني خلصت من غير مشاكل.`,
            R`ده قلب الاختبار: الملف القديم لسه موجود. لو حد غيّر السكربت وخلى المسح هو الافتراضي، الاختبار ده هو اللي هيمسكه.`,
            R`والـ log قال إنه **كان هيمسح** الملف ده بالاسم. كده بنتأكد إن الـ dry run لقى الملف فعلًا، مش إنه ماعملش حاجة خالص لأن فيه bug في البحث.`,
            R`تاني اختبار: [[--apply]] بيمسح القديم ويسيب الجديد. ده اللي بيمسك غلطة زي [[>]] بدل [[<]] في المقارنة.`,
            R`فولدر فرعي جوه الفولدر المؤقت، عشان نتأكد إن السكربت بيدوّر في الفولدرات اللي تحت كمان ([[rglob]]) مش الفولدر الأول بس.`,
            R`ملف عمره 40 يوم جوه الفولدر الفرعي: أقدم من 30 يوم، فلازم يتمسح.`,
            R`ملف عمره يوم واحد في الفولدر الرئيسي: أحدث من 30 يوم، فلازم يفضل.`,
            R`نفس النداء بس معاه [[--apply]] عشان المسح يحصل بجد، وبرضه لازم يرجّع 0. المسح بيحصل جوه [[tmp_path]] بس، فمفيش أي خطر على ملفاتك.`,
            R`القديم اللي في الفولدر الفرعي اتمسح فعلًا. لو البحث اتغيّر لـ [[glob]] بدل [[rglob]] بالغلط، السطر ده يفشل.`,
            R`والجديد لسه موجود. السطرين دول مع بعض بيثبتوا إن الشرط بيفرّق صح بين القديم والجديد، مش بيمسح كل حاجة ولا مش بيمسح حاجة.`,
            R`تالت اختبار: السكربت لازم يرفض يشتغل على الـ home حتى مع [[--apply]]. و [[monkeypatch]] fixture بتغيّر حاجات للاختبار ده بس، وبترجّعها زي ما كانت بعده.`,
            R`بنبدّل [[Path.home]] بدالة بترجّع [[tmp_path]]، فالسكربت يفتكر إن الفولدر المؤقت هو الـ home. بنبدّل الدالة نفسها مش متغير [[HOME]]، لأن على ويندوز [[Path.home()]] بيقرا [[USERPROFILE]] مش [[HOME]].`,
            R`ملف قديم في «الـ home» المزيف. لو الحماية بايظة، ده اللي هيتمسح، فبنستخدمه كدليل.`,
            R`بنطلب مسح ملفات أقدم من يوم بـ [[--apply]] على الـ home. السكربت لازم يرفض ويرجّع 2 (كود «المدخل مرفوض») قبل ما يلمس أي ملف.`,
            R`والملف القديم لسه موجود، يعني الرفض حصل قبل المسح فعلًا، مش بعده.`,
            R`رابع اختبار: [[--days abc]] لازم يترفض. و [[capsys]] fixture بتمسك اللي اتكتب على stdout و stderr أثناء الاختبار.`,
            R`argparse لما يلاقي قيمة غلط بيطبع الخطأ وبيعمل [[sys.exit(2)]]، وده بيرمي [[SystemExit]]. [[pytest.raises]] بتمسكه وتحطه في [[exc]]، ولو مترماش الاختبار بيفشل. ومن غيرها الـ SystemExit كان هيوقع الاختبار نفسه.`,
            R`بننادي [[main]] بأيام مش رقم. [[/tmp]] مش مهم يكون موجود (حتى على ويندوز عدّى): argparse بيفشل في [[--days]] قبل ما السكربت يبص على الفولدر أصلًا.`,
            R`[[exc.value]] هو الـ SystemExit نفسه، و [[.code]] الرقم اللي اتعمل بيه exit. لازم يبقى 2، الكود اللي argparse بيستخدمه لأي غلط في الـ arguments.`,
            R`[[capsys.readouterr()]] بترجّع اللي اتطبع لحد دلوقتي، و [[.err]] جزء الـ stderr. argparse بيكتب فيه [[argument --days: invalid int value: 'abc']]، فبنتأكد إن المستخدم هيشوف سبب واضح مش exit code بس.`,
          ],
          sol: R`[[python -m pytest -q]]: [[....]] و [[4 passed in 0.05s]]. جربته على أوبونتو (Python 3.12) وفي Python 3.13 وعلى ويندوز (3.14)، والأربعة عدّوا على التلاتة.

[[pytest -q]] لوحده: [[ModuleNotFoundError: No module named 'clean_old_files']] و [[Interrupted: 1 error during collection]]. pytest حط فولدر tests في sys.path مش الفولدر اللي فوقه.

ومن غير [[caplog.set_level]]:

[[>       assert "would delete old.log" in caplog.text]]
[[E       AssertionError: assert 'would delete old.log' in '']]

الـ caplog فاضي خالص، مع إن السكربت لما بيتشغّل من الترمنال بيطبع السطر ده. ده الفرق بين بيئة الاختبار وبيئة التشغيل، والاختبار مسكه.`
        },
        {
          cmd: "bash ولا Python ولا PowerShell",
          title: "تكتب السكربت بإيه؟",
          desc: R`نفس المهمة ممكن تتكتب بالتلاتة. القاعدة العملية:

bash لما المهمة توصيل أوامر موجودة ببعض في سطور قليلة، على لينكس أو سيرفر: [[find]] و [[grep]] و [[rsync]] و [[docker]].

PowerShell لما الشغل على ويندوز نفسه: الـ registry والخدمات والمستخدمين و Office و Active Directory. وبيرجّع objects مش نص.

Python لما فيه منطق (شروط وحسابات وبيانات JSON أو CSV أو API)، أو لازم يشتغل على ويندوز ولينكس وماك من نفس الكود، أو السكربت هيكبر ويتختبر.`,
          example: R`python -c "import collections, pathlib; print(collections.Counter(p.suffix.lower() for p in pathlib.Path('.').rglob('*.*') if p.is_file() and '.git' not in p.parts).most_common(5))"
# Linux و Mac:
find . -type f -name '*.*' -not -path './.git/*' | sed 's/.*\.//' | sort | uniq -c | sort -rn | head -5
# Windows (PowerShell):
Get-ChildItem -Recurse -File | Group-Object Extension | Sort-Object Count -Descending | Select-Object -First 5 Count, Name`,
          try: R`شغّل التلاتة على نفس الفولدر (الـ proj بتاع درس «glob و rglob»، وفيه [[x.PNG]] و [[y.png]] و Makefile و .git). PowerShell على لينكس وماك اسمه [[pwsh]]. قارن النتايج: مين عدّ PNG و png مع بعض؟ ومين دخل .git؟ ومين عدّ Makefile؟`,
          practice: [
            { lvl: 'سريع', t: R`**قارن:** نفس المهمة (عد ملفات [[.log]] في فولدر وحجمها الكلي) في bash و PowerShell و Python. عدّ السطور في كل واحد.`, done: R`التلاتة طلّعوا نفس الرقمين، وكتبت عدد السطور لكل واحد وأنهي أسهل في القراية.` },
            { lvl: 'تطبيق', t: R`**أشكال:** نفس شكل الهرم (٥ سطور، نجوم في النص) في التلاتة: Python بـ f-string و [[:^]]، و PowerShell بـ [[PadLeft]]، و bash بـ [[printf]] و loop.`, done: R`التلاتة طلّعوا نفس الناتج بالحرف (قارنت بـ [[diff]] أو [[Compare-Object]] على الناتج)، وكتبت أنهي أسهل.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** عدّ السطور اللي فيها [[ERROR]] في لوج ٥٠٠ ألف سطر بـ [[grep -c]] و [[Select-String]] و loop في Python. قيس الوقت.`, done: R`كتبت التلات أرقام، و [[grep]] كان الأسرع غالبًا، و [[Select-String]] الأبطأ، و Python في النص، وفهمت إن لعملية واحدة على نص الأداة الجاهزة كفاية.` },
            { lvl: 'تحدي', t: R`**اشرحها:** اختار ٥ مهام من شغلك وقرّر لكل واحدة تكتبها بإيه، وجنب كل قرار سبب واحد من الدرس (الـ cross-platform، والبيانات المتداخلة، والسرعة، واللي متسطّب على السيرفر).`, done: R`جدول ٥ صفوف بأسباب حقيقية مش «عشان أحبه»، وواحدة على الأقل قررت فيها bash أو PowerShell مش Python.` },
          ],
          deep: {
            why: "كل لغة فيها حاجات سهلة جدًا وحاجات مؤلمة. سكربت bash فيه JSON و if متداخلة و arrays بيبقى صعب يتقري ويتصلّح. وسكربت Python بيعمل pipe بين ٤ أوامر نظام بيبقى أطول من اللازم.",
            how: R`bash: كل حاجة نص، والأوامر بتتوصّل بـ [[|]]. سريع تكتب فيه سطر، بس المسافات في أسماء الملفات والـ quoting و [[set -euo pipefail]] بيوقعوا ناس كتير، ومفيش data structures حقيقية. وعلى ويندوز محتاج WSL أو Git Bash.

PowerShell: الأوامر بترجّع objects ليها خصائص ([[Count]] و [[Name]] و [[Length]])، فمفيش parsing لنص. موجود على كل ويندوز، و [[pwsh]] بيشتغل على لينكس وماك. بس أغلب السيرفرات مفيهاش، والـ syntax غريب على اللي جاي من لغات تانية.

Python: نفس الكود على أي نظام، ومكتبات لكل حاجة (HTTP و Excel و صور و قواعد بيانات)، واختبارات بـ pytest. بس محتاج Python متسطّب، و venv لو فيه مكتبات، والسطر الواحد أطول.

الفروق اللي هتظهر في التمرين: الـ glob في Python و Get-ChildItem فيهم اختلافات في المخفي وحالة الحروف عن find. ده بالظبط نوع التفاصيل اللي بتفرق في سكربت تنضيف.

قاعدة سريعة: لو سكربت bash عدّى 30 سطر، أو فيه parsing لـ JSON، أو if جوه loop جوه if، اكتبه Python. ولو سكربت Python أغلبه [[subprocess.run]] ورا بعض، فكّر في bash.`,
            when: "قبل ما تبدأ أي سكربت جديد. ومع الفريق: اختار اللي الناس اللي هتصلّحه بعدك تعرفه.",
            mistakes: R`bash لـ JSON معقد (استخدم [[jq]] على الأقل، أو Python). وPython عشان تعمل [[ls | grep]]. و PowerShell على سيرفر لينكس عشان «متعود عليه» فكل اللي بعدك يحتاجوا يسطّبوه. وتنسى إن [[sed -i]] على ماك غير لينكس (درس bash).`
          },
          teach: R`## المثال بيعمل إيه؟

نفس المهمة بـ ٣ لغات: **عدّ الملفات حسب الامتداد** في الفولدر الحالي وكل اللي تحته، واطبع أكتر 5. هنفك كل سطر، وبعدين نقارن النتايج على نفس الفولدر، لأن الاختلافات الصغيرة بينهم هي الدرس.

الفولدر اللي جربت عليه (زي درس «glob و rglob»):

~~~text شكل proj
src/a.py  src/b.py  src/c.py
docs/README.md  NOTES.md
img/x.PNG  img/y.png  img/z.jpg
Makefile
.git/config
~~~

---

## ١. Python: سطر واحد بـ [[-c]]

~~~bash
python -c "import collections, pathlib; print(collections.Counter(p.suffix.lower() for p in pathlib.Path('.').rglob('*.*') if p.is_file() and '.git' not in p.parts).most_common(5))"
~~~

[[-c]] = command: شغّل الكود اللي بين علامتي التنصيص بدل ملف. و [[;]] بتفصل بين جملتين في سطر واحد. نفكّه من جوه لبرة:

### [[pathlib.Path('.').rglob('*.*')]]

[[Path('.')]] الفولدر الحالي. و [[rglob]] (r = recursive) بيدوّر فيه وفي كل اللي تحته. و [['*.*']] أي اسم فيه نقطة، يعني ليه امتداد. فـ [[Makefile]] مش هيطلع.

### [[if p.is_file() and '.git' not in p.parts]]

- [[is_file()]]: ملفات بس، مش فولدرات (فولدر اسمه [[v1.2]] كان هيطلع).
- [[p.parts]] المسار متقطّع لحتت: [[Path('.git/config').parts]] = [[('.git', 'config')]]. فلو أي حتة اسمها [[.git]] نسيب الملف.

### [[p.suffix.lower()]]

[[suffix]] الامتداد بالنقطة. جربت: [[Path('img/x.PNG').suffix]] = [[.PNG]]، و [[Path('Makefile').suffix]] = [['']]، و [[Path('a.tar.gz').suffix]] = [[.gz]] (آخر امتداد بس). و [[lower()]] حروف صغيرة، فـ [[.PNG]] و [[.png]] يتعدّوا مع بعض.

### [[collections.Counter(...)]]

[[Counter]] بياخد أي حاجة تتلف عليها ويعدّ كل قيمة اتكررت كام مرة. واللي جوه القوسين **generator expression**: زي list comprehension من غير القوسين المربعين، بيطلّع القيم واحدة واحدة من غير ما يعمل list.

### [[.most_common(5)]]

أكتر 5 كـ list من [[(القيمة، العدد)]]:

~~~text الناتج (python:3.13-slim، وعلى ويندوز Python 3.14 نفس الناتج)
[('.py', 3), ('.md', 2), ('.png', 2), ('.jpg', 1)]
~~~

٤ بس لأن مفيش غير ٤ امتدادات.

---

## ٢. bash: ٦ أوامر في pipe

~~~bash
find . -type f -name '*.*' -not -path './.git/*' | sed 's/.*\.//' | sort | uniq -c | sort -rn | head -5
~~~

[[|]] (pipe) بيوصّل ناتج الأمر اللي قبله كمدخل للي بعده. نمشي عليهم واحد واحد ونشوف الناتج بعد كل خطوة (في [[python:3.13-slim]]):

### [[find . -type f -name '*.*' -not -path './.git/*']]

| الحتة | معناها |
|---|---|
| [[.]] | ابدأ من الفولدر الحالي، وادخل كل اللي تحته |
| [[-type f]] | ملفات بس (f = file) |
| [[-name '*.*']] | اسمها فيه نقطة |
| [[-not -path './.git/*']] | ومسارها مش جوه [[.git]] |

~~~text الناتج
./NOTES.md
./img/y.png
./img/x.PNG
./img/z.jpg
./docs/README.md
./src/a.py
./src/c.py
./src/b.py
~~~

### [[sed 's/.*\.//']]

[[s/قديم/جديد/]] = استبدل. والقديم هنا regex: [[.*]] أي حاجة، و [[\.]] نقطة حقيقية (من غير [[\]] النقطة معناها «أي حرف»). و [[.*]] طمّاع، بياخد أطول حتة، فبيوصل لآخر نقطة. والجديد فاضي، فكل حاجة لحد آخر نقطة بتتشال ويفضل الامتداد:

~~~text الناتج
md
png
PNG
jpg
md
py
py
py
~~~

### [[sort | uniq -c]]

[[uniq]] بيدمج السطور المتكررة **اللي جنب بعض بس**، عشان كده [[sort]] قبله لازم. و [[-c]] (count) يكتب العدد قدام كل واحد:

~~~text الناتج
      1 PNG
      1 jpg
      2 md
      1 png
      3 py
~~~

### [[sort -rn | head -5]]

[[-n]] رتّب كأرقام (مش نص: من غيرها [[10]] تيجي قبل [[9]])، و [[-r]] من الكبير للصغير. و [[head -5]] أول 5 سطور:

~~~text الناتج
      3 py
      2 md
      1 png
      1 jpg
      1 PNG
~~~

[[PNG]] و [[png]] اتعدّوا لوحدهم: كل الأوامر دي حساسة لحالة الحروف.

---

## ٣. PowerShell: objects مش نص

~~~powershell
Get-ChildItem -Recurse -File | Group-Object Extension | Sort-Object Count -Descending | Select-Object -First 5 Count, Name
~~~

| الأمر | بيعمل إيه |
|---|---|
| [[Get-ChildItem -Recurse -File]] | كل الملفات هنا وتحت (زي [[find -type f]]). بيرجّع object لكل ملف، فيه خاصية [[Extension]] جاهزة |
| [[Group-Object Extension]] | جمّع الملفات اللي ليها نفس [[Extension]]. كل مجموعة ليها [[Count]] و [[Name]] |
| [[Sort-Object Count -Descending]] | رتّب بالعدد من الكبير للصغير |
| [[Select-Object -First 5 Count, Name]] | أول 5، والعمودين دول بس |

مفيش [[sed]] ولا قص نص: الامتداد خاصية في الـ object. جربته في PowerShell 7 على ويندوز، و [[.git]] معمول بـ [[git init]]:

~~~text الناتج
Count Name
----- ----
    3 .py
    2 .md
    2 .PNG
    1
    1 .jpg
~~~

- [[2 .PNG]]: [[Group-Object]] مش حساس لحالة الحروف، فجمع الاتنين، والاسم اتاخد من أول واحد قابله ([[x.PNG]]).
- السطر اللي اسمه فاضي ده [[Makefile]]: مالوش امتداد، فـ [[Extension]] فاضية، و PowerShell عدّه (مفيش شرط [[*.*]] هنا).
- [[.git]] مدخلش: [[Get-ChildItem]] من غير [[-Force]] بيسيب الحاجات المخفية، و [[git init]] بيعمل [[.git]] مخفي ([[(Get-Item -Force .git).Attributes]] طلع [[Hidden, Directory]]).

وفي Windows PowerShell 5.1 نفس الأرقام، بس الترتيب بين [[.PNG]] و [[.md]] (الاتنين 2) اتبدّل: [[Sort-Object]] مش بيضمن ترتيب المتساويين.

---

## ٤. المقارنة

| | Python | bash | PowerShell |
|---|---|---|---|
| [[PNG]] و [[png]] | مع بعض ([[lower()]]) | لوحدهم | مع بعض |
| [[Makefile]] | مش محسوب | مش محسوب | محسوب (اسم فاضي) |
| [[.git]] | متشال بشرط | متشال بـ [[-not -path]] | متشال لأنه مخفي (لو مخفي فعلًا) |
| بيشتغل فين | أي نظام عليه Python | لينكس وماك (وويندوز بـ WSL أو Git Bash) | ويندوز، و [[pwsh]] على لينكس وماك |

التلاتة «صح»، بس كل واحد ليه افتراضات. ولو [[.git]] اتعمل بـ [[mkdir]] على ويندوز مش هيبقى مخفي، و PowerShell هيدخله (التفاصيل في الـ sol).

---

## الخلاصة

- **bash**: لما الشغل توصيل أوامر جاهزة ببعض. كل حاجة نص، وكل خطوة بتقص وتلزق سطور.
- **PowerShell**: على ويندوز، والأوامر بترجّع objects ليها خصائص، فمفيش قص نص.
- **Python**: لما فيه منطق أو بيانات، أو لازم نفس الكود يشتغل على كل الأنظمة، أو السكربت هيكبر ويتختبر.`,
          lines: [
            R`Python بسطر واحد بـ [[-c]]: [[rglob('*.*')]] بيلف على كل الأسماء اللي فيها نقطة في الفولدر وكل اللي تحته، و [[is_file()]] بيشيل الفولدرات، و [['.git' not in p.parts]] بيشيل أي حاجة جوه [[.git]]. [[p.suffix.lower()]] الامتداد بحروف صغيرة فـ PNG و png يتعدّوا سوا، و [[Counter]] بيعد، و [[most_common(5)]] أكتر 5. ونفس السطر شغال على أي نظام فيه Python.`,
            R`bash: [[find . -type f -name '*.*']] الملفات بس اللي في اسمها نقطة، و [[-not -path './.git/*']] يشيل اللي جوه .git. [[sed 's/.*\.//']] يمسح كل حاجة لحد آخر نقطة فيفضل الامتداد. [[uniq -c]] بيعد السطور المتكررة اللي ورا بعض بس، عشان كده [[sort]] قبله ضروري، و [[sort -rn]] يرتّب بالرقم من الأكبر، و [[head -5]] أول 5. وحساس لحالة الحروف: PNG و png بيتعدّوا اتنين.`,
            R`PowerShell: [[Get-ChildItem -Recurse -File]] كل الملفات تحت الفولدر كـ objects (من غير المخفي، فـ .git اللي git عامله مش بيتعد)، و [[Group-Object Extension]] بيجمّعهم بخاصية الامتداد من غير ما تقص نص، ومش حساس لحالة الحروف. [[Sort-Object Count -Descending]] الأكبر الأول، و [[Select-Object -First 5 Count, Name]] أول 5 بعمودين بس.`,
          ],
          sol: R`على نفس الفولدر، وفيه ملف [[.git/config]]:

bash (لينكس): [[3 py]] و [[2 md]] و [[1 png]] و [[1 jpg]] و [[1 PNG]]: حساس لحالة الحروف، فـ PNG و png اتعدوا لوحدهم. والـ Makefile مالوش امتداد فماتعدّش.

PowerShell (ويندوز): [[3 .py]] و [[2 .md]] و [[2 .PNG]] و [[1]] (اسم فاضي = Makefile) و [[1 .jpg]]. [[Group-Object]] مش حساس لحالة الحروف فجمع PNG و png، وعدّ Makefile بامتداد فاضي. وساب [[.git]] لأن [[Get-ChildItem]] من غير [[-Force]] مبيدخلش الحاجات المخفية. بس خد بالك: على ويندوز «مخفي» خاصية في الفولدر مش نقطة في الاسم. [[.git]] اللي [[git init]] بيعمله مخفي (اتأكدت)، أما اللي عملته بـ [[mkdir]] في درس glob مش مخفي، و Get-ChildItem دخله وعدّ [[config]] كملف من غير امتداد، فالسطر الفاضي بقى [[2]]. على لينكس وماك ([[pwsh]]) أي اسم بيبدأ بنقطة مخفي.

Python: [[[('.py', 3), ('.md', 2), ('.png', 2), ('.jpg', 1)] ]]: الـ [[lower()]] جمع الاتنين، و [[rglob('*.*')]] ساب Makefile، و [[.git]] اتشال بالشرط.

التلاتة صح، بس كل واحد ليه افتراضات مختلفة. وده سبب إنك تختبر سكربت التنضيف على فولدر تجربة الأول، أيًا كانت اللغة.`
        },
        {
          cmd: "اتقفل غصب ولا بالراحة؟ ملف قفل",
          title: "البرنامج وهو بيفتح لازم يعرف: المرة اللي فاتت قفل عادي، ولا وقع وساب شغل، ولا فيه نسخة تانية شغّالة دلوقتي؟ ملف قفل ماسكه نظام التشغيل بيجاوب التلاتة",
          learn: R`تكتب موديول صغير بيمسك قفل على ملف في ويندوز ولينكس، وبيرجّع شغل التشغيلة اللي وقعت، ومبيلمسش شغل نسخة لسه عايشة. وتثبته بقتل البرنامج فعلًا، وبـ ٤٠ نسخة بتفتح وتقفل مع بعض.`,
          out: R`كاشير بيتقتل وفيه فاتورة مفتوحة، والتشغيلة الجاية بتقول [[CRASHED: saturday left: items=4]]. ومن غير «باب» واحد للأقفال نفس الكود طلّع ١٢ بلاغ كداب من ٤٠.`,
          desc: R`كاشير بيسجّل الفاتورة وهي مفتوحة. الجهاز وقف في النص. لما البرنامج يفتح تاني عنده تلات احتمالات، وكل واحد ليه تصرّف:
- قفل بالراحة: ابدأ نضيف.
- وقع: رجّع الفاتورة.
- نسخة تانية لسه شغّالة: **متلمسش حاجتها**.
علامة زي «ملف اسمه running» مبتفرّقش: لما البرنامج يتقتل محدش بيمسحها. الحل: البرنامج يمسك **قفل من نظام التشغيل** على ملف. النظام بيفك القفل لوحده لما البروسس يموت، مهما كانت طريقة موته.
فـ: ملف موجود + قفل محدش ماسكه = وقع. ملف موجود + قفل ممسوك = شغّال.`,
          example: R`from runlock import Run

run = Run("runs", "friday")
for old, work in run.start():
    print("CRASHED:", old, work)
run.save("items=3")
run.finish()`,
          lines: [
            R`الموديول اللي هنكتبه تحت.`,
            R`فولدر الأقفال، واسم التشغيلة دي.`,
            R`[[start]] بيمسك القفل، وبيرجّع قايمة باللي وقع قبل كده: الاسم وملف الشغل.`,
            R`انت اللي بتقرر: تعرضه على المستخدم أو ترجّعه لوحده.`,
            R`بيحفظ الشغل المفتوح. ممكن تتنادى كل تغيير.`,
            R`القفل العادي: بيشيل ملف الشغل والقفل. لو البرنامج مات قبلها هيفضلوا، وده المطلوب.`,
          ],
          try: R`شغّل [[python till.py friday 60]] وفي ترمنال تاني شغّل نفس الأمر. وبعدين اقطع الأول بـ [[Ctrl+C]]، وشغّل تاني.`,
          pre: ["python/retry و backoff", { to: "bash/exec 9> و flock", why: R`نفس الفكرة من الشِل على لينكس` }],
          teach: R`## ١. الموديول

~~~python runlock.py
"""runlock.py : كل تشغيلة ليها ملف قفل، والنظام هو اللي بيقول عايشة ولا ماتت"""
import os
import time
from contextlib import contextmanager
from pathlib import Path

if os.name == "nt":
    import msvcrt

    def grab(fd):
        msvcrt.locking(fd, msvcrt.LK_NBLCK, 1)
else:
    import fcntl

    def grab(fd):
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)


def try_lock(path):
    """رقم الملف وهو مقفول، أو None لو حد تاني ماسكه"""
    fd = os.open(path, os.O_RDWR | os.O_CREAT, 0o600)
    try:
        grab(fd)
        return fd
    except OSError:
        os.close(fd)
        return None


class Run:
    def __init__(self, folder, name):
        self.folder = Path(folder)
        self.folder.mkdir(exist_ok=True)
        self.name = name
        self.lock = self.folder / f"{name}.lock"
        self.draft = self.folder / f"{name}.draft"

    @contextmanager
    def gate(self):
        """باب واحد: نسخة واحدة بس تبص على الأقفال أو تغيّرها في نفس اللحظة"""
        for _ in range(100):
            fd = try_lock(self.folder / "gate")
            if fd is not None:
                break
            time.sleep(0.05)
        else:
            raise SystemExit("gate is stuck for 5 seconds")
        try:
            yield
        finally:
            os.close(fd)

    def start(self):
        """بيرجّع شغل التشغيلات اللي وقعت: [(الاسم, ملف الشغل أو None)]"""
        with self.gate():
            crashed = []
            for lock in sorted(self.folder.glob("*.lock")):
                fd = try_lock(lock)
                if fd is None:
                    print(f"{lock.name}: another copy is running, leave it")
                    continue
                os.close(fd)
                crashed.append((lock.stem, self.keep(lock.with_suffix(".draft"))))
                lock.unlink()
            self.fd = try_lock(self.lock)
            if self.fd is None:
                raise SystemExit(f"{self.name} is already running")
            return crashed

    def keep(self, draft):
        """الشغل المتساب بيتشال على جنب باسم جديد، ومبيتمسحش"""
        if not draft.exists():
            return None
        saved = draft.with_name(f"{draft.stem}-{time.time_ns()}.recovered")
        os.replace(draft, saved)
        return saved

    def save(self, text):
        """الكتابة في ملف جنبه، وبعدين استبدال في خطوة واحدة"""
        tmp = self.draft.with_suffix(".tmp")
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(text)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, self.draft)

    def finish(self):
        with self.gate():
            self.draft.unlink(missing_ok=True)
            os.close(self.fd)
            self.lock.unlink(missing_ok=True)
~~~

بالحتة:

- **[[grab]]** ليها نسختين، لأن كل نظام ليه نداء: [[msvcrt.locking]] في ويندوز، و [[fcntl.flock]] في لينكس وماك. [[NB]] في الاتنين = non-blocking: لو مشغول ارجع بخطأ فورًا ومتستناش.
- **[[try_lock]]** بيرجّع [[fd]]، رقم الملف المفتوح. القفل عايش طول ما الرقم ده مفتوح، فبنحفظه في [[self.fd]]. لو سبته متغيّر محلي وقفلته القفل راح.
- **[[start]]** بيلف على كل [[.lock]] ويحاول يمسكه. مقدرش؟ صاحبه عايش. قدر؟ صاحبه مات.
- **[[keep]]** بينقل الشغل المتساب لاسم جديد **ومبيمسحوش**. لو البرنامج وقع تاني قبل ما المستخدم يقرر، الملف لسه موجود، بس [[start]] مش هيبلّغ عنه مرة تانية. فاعرض كل [[runs/*.recovered]]، مش اللي [[start]] رجّعه دلوقتي بس، وامسح الملف لما المستخدم يستلمه.
- **[[save]]** بيكتب في [[.tmp]] وبعدين [[os.replace]]. السبب في الجزء ٣.
- **[[finish]]** آخر سطر في القفل العادي بس.

---

## ٢. جرّبه بالقتل، مش بالكلام

~~~python till.py
"""till.py : كاشير مخترع بيسجّل الفاتورة وهي مفتوحة. python till.py <الاسم> <كام ثانية>"""
import os
import sys
import time
from runlock import Run

name, seconds = sys.argv[1], int(sys.argv[2])
run = Run("runs", name)
for old, work in run.start():
    print(f"CRASHED: {old} left: {work.read_text(encoding='utf-8') if work else 'nothing saved'}")

print(f"{name} open, pid {os.getpid()}", flush=True)
for second in range(seconds):
    run.save(f"items={second + 1}")
    time.sleep(1)
run.finish()
print(f"{name} closed normally")
~~~

~~~bash demo.sh
#!/usr/bin/env bash
# demo.sh <python> : قفل عادي، وبعدين قتل، وبعدين نسختين مع بعض
py=$__{1:-python3}
rm -rf runs
echo "--- 1 normal"; "$py" till.py friday 1; ls runs
echo "--- 2 killed"
"$py" till.py saturday 60 > out.txt & sleep 3
pid=$(sed -n 's/.*pid //p' out.txt)
"$py" -c 'import os, signal, sys; os.kill(int(sys.argv[1]), getattr(signal, "SIGKILL", signal.SIGTERM))' "$pid"
wait; ls runs
echo "--- 3 next start"; "$py" till.py sunday 1; ls runs | sed 's/-[0-9]*/-<time>/'
echo "--- 4 two at once"; "$py" till.py monday 5 > out.txt & sleep 2
"$py" till.py tuesday 1; "$py" till.py monday 1; echo "exit=$?"; wait
~~~

[[SIGKILL]] في لينكس و [[os.kill]] في ويندوز بيقفلوا البروسس من غير ما ياخد فرصة ينضّف وراه. الرقم من [[out.txt]] بتاع النسخة اللي **احنا** شغّلناها، مش «كل python».

~~~text bash demo.sh
--- 1 normal
friday open, pid 34164
friday closed normally
gate
--- 2 killed
gate
saturday.draft
saturday.lock
--- 3 next start
CRASHED: saturday left: items=4
sunday open, pid 46600
sunday closed normally
gate
saturday-<time>.recovered
--- 4 two at once
monday.lock: another copy is running, leave it
tuesday open, pid 32912
tuesday closed normally
monday.lock: another copy is running, leave it
monday is already running
exit=1
~~~

- بعد القفل العادي فاضل [[gate]] بس.
- بعد القتل القفل والشغل موجودين. ومفيش كود اتنفّذ وقت الموت: النظام فك القفل لوحده.
- في الرابعة، [[tuesday]] شافت [[monday]] عايشة ومشيت، و [[monday]] تانية اترفضت.

---

## ٣. ليه [[os.replace]]؟

[[open(path, "w")]] بيفضّي الملف **الأول** وبعدين يكتب. لو مات بينهم، راح القديم والجديد. قستها: قتلت برنامج بيكتب ملف حوالي ٤ ميجا ٢٠ مرة:

| الطريقة | ويندوز 11 | لينكس (كونتينر) |
|---|---|---|
| [[open("w")]] على الملف نفسه | ١١ و ١٢ ملف باظوا من ٢٠ | ١٨ و ١٧ |
| [[.tmp]] وبعدين [[os.replace]] | صفر | صفر |

(السكربت [[torn.py]] في التدريب الأخير.) [[replace]] بيبدّل الاسم في خطوة واحدة: اللي بيقرا يا إما يلاقي القديم كامل يا إما الجديد كامل. و [[os.fsync]] بيقول للنظام «اكتبه على الديسك فعلًا» قبل التبديل، عشان قطع الكهربا؛ ده من التوثيق، لأن قتل البروسس لوحده مبيختبرهوش.

---

## ٤. ليه [[gate]]؟ الفخ اللي مبيظهرش وانت لوحدك

أول نسخة كتبتها كانت من غيره، وعدّت التجارب الأربعة. بس فيها لحظتين:

- نسخة عملت ملف القفل **ولسه مقفلتوش**: نسخة تانية بتبص في اللحظة دي بتشوف قفل محدش ماسكه = «وقع».
- نسخة بتقفل عادي، فكّت القفل **ولسه ممسحتش الملف**: نفس البلاغ الكداب.

~~~python race.py
"""race.py : ٤٠ نسخة بتفتح وتقفل مع بعض. أي CRASHED هنا كدب"""
import subprocess, sys
code = "from runlock import Run; import sys; r = Run('race', sys.argv[1]); print(len(r.start())); r.save('x'); r.finish()"
total = false = failed = 0
for _ in range(5):
    ps = [subprocess.Popen([sys.executable, "-c", code, f"till-{i}"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True) for i in range(8)]
    for p in ps:
        out, err = p.communicate()
        total += 1
        failed += p.returncode != 0
        if p.returncode: print(err.strip().splitlines()[-1])
        else: false += int(out.strip().splitlines()[-1])
print(f"{total} runs, {false} false crashes, {failed} failed")
~~~

كل النسخ هنا بتقفل بالراحة، فأي [[crash]] كدب:

| | ويندوز 11 | لينكس |
|---|---|---|
| من غير [[gate]] | ٦ و ٨ و ١٢ بلاغ كداب من ٤٠، و ٣ أو ٤ نسخ وقعت بـ [[PermissionError]] | ٢ و ١ و ٣ |
| بالـ [[gate]] | صفر | صفر |

[[gate]] ملف قفل واحد لازم تمسكه قبل ما **تبص** على الأقفال أو تغيّرها، وبتسيبه بعد أجزاء من الثانية. و [[gate]] نفسه **مبيتمسحش أبدًا**، عشان ميبقاش عنده نفس المشكلة. ولو نسخة ماتت وهي ماسكاه؟ النظام بيفكه.

---

## ٥. حدوده

- **فولدر على شبكة أو بيتزامن** (NFS، OneDrive، Dropbox): أقفال الملفات هناك مش مضمونة. حط [[runs]] على ديسك الجهاز.
- **[[multiprocessing]] بطريقة fork على لينكس:** الابن بيورث الملف المفتوح، فالقفل يفضل ممسوك بعد موت الأب. اعمل العمّال الأول وبعدين امسك القفل.
- **[[flock]] اتفاق:** برنامج تاني مبيسألش على القفل يقدر يكتب في الملف عادي في لينكس.
- **على ويندوز** البايت المقفول محدش غيرك يقراه، فمتكتبش معلومات في ملف القفل نفسه. الشغل في [[.draft]] لوحده.
- **وعلى ويندوز كمان** لو برنامج تاني فاتح [[.draft]] في لحظة الحفظ (أنتي فيروس، أو برنامج نسخ)، [[os.replace]] بيقع. جرّبتها: [[PermissionError: [WinError 5] Access is denied]]. النسخة القديمة بتفضل سليمة، فجرّب تاني بعد لحظة بدل ما البرنامج يقف.`,
          deep: {
            why: R`«استرجاع الشغل» اللي بتشوفه في المحررات والمتصفحات مبني على السؤال ده. لو جاوبته غلط ناحية، المستخدم بيخسر ساعة شغل. ولو غلط الناحية التانية، بترجّع شغل نسخة شغّالة وتبوّظ الاتنين.`,
            how: R`القفل مش معلومة مكتوبة في الملف؛ ده سطر في جدول جوه نظام التشغيل مربوط بالملف المفتوح. لما البروسس يموت لأي سبب النظام بيقفل كل ملفاته، فالقفل بيروح معاها. عشان كده مفيش كود لازم يشتغل وقت الموت.`,
            when: R`أي برنامج ليه شغل مفتوح لازم يعيش بعد الوقوع: محرر، كاشير، تحميل كبير، أو سكربت شغلانته بتاخد ساعات. ولو عايز «نسخة واحدة بس» من سكربت cron على لينكس، [[flock -n]] من الشِل كفاية.`,
            mistakes: R`- ملف [[running]] من غير قفل: مبيتمسحش لو البرنامج اتقتل.
- [[finish()]] جوه [[finally]] (التدريب الأول).
- تكتب رقم البروسس وتسأل عليه (التدريب التاني).
- تمسح الشغل المسترجع قبل ما المستخدم يشوفه.
- تكتب فوق الملف الأصلي على طول.`,
          },
          sol: R`طول ما الأول شغّال: [[friday is already running]]. بعد [[Ctrl+C]]: [[CRASHED: friday left: items=…]]، لأن [[Ctrl+C]] في بايثون بيرمي [[KeyboardInterrupt]] والبرنامج بيخرج قبل ما يوصل [[finish]].

اتجرّب على Python 3.14 في ويندوز 11، و Python 3.15 في [[python:3-alpine]]. رقم [[items]] بيختلف ثانية بين مرة ومرة.`,
          ref: [
            { t: "Python: msvcrt.locking", url: "https://docs.python.org/3/library/msvcrt.html" },
            { t: "Python: fcntl.flock", url: "https://docs.python.org/3/library/fcntl.html" },
            { t: "Python: os.replace, os.fsync", url: "https://docs.python.org/3/library/os.html" },
            { t: "flock(2)", url: "https://man7.org/linux/man-pages/man2/flock.2.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**صلّح البايظ:** زميلك حط [[run.finish()]] جوه [[finally]] «عشان ننضّف دايمًا». البرنامج وقع بـ [[ValueError]] في النص. التشغيلة الجاية هتلاقي إيه؟ اثبتها بتشغيلتين.`, done: R`التشغيلة التانية [[found: []]] مع [[finally]]، و [[items=7]] من غيره.`, sol: R`~~~python with-finally.py
from runlock import Run
run = Run("runs-a", "friday")
print("found:", [(name, work.read_text() if work else None) for name, work in run.start()])
try:
    run.save("items=7")
    raise ValueError("printer is offline")
finally:
    run.finish()
~~~

~~~text python with-finally.py مرتين
found: []
ValueError: printer is offline
found: []
ValueError: printer is offline
~~~

[[finally]] بيشتغل وقت الـ exception كمان، فمسح الفاتورة في أكتر لحظة محتاجينها. شيل [[try/finally]] وخلّي [[finish()]] آخر سطر:

~~~text
found: []
ValueError: printer is offline
found: [('friday', 'items=7')]
ValueError: printer is offline
~~~

[[finish]] معناها «خلصنا بالراحة»، مش «نضّف». التنضيف بعد الموت شغلة النظام.` },
            { lvl: 'تطبيق', t: R`**قارن بديل:** كتير بيكتبوا رقم البروسس في ملف ويسألوا «الرقم ده عايش؟». اكتب [[pidfile.py]] بيعمل كده، وهات حالة بيقول فيها [[running]] والبرنامج ميت.`, done: R`نفس السكربت قال [[crashed]] وبعدين [[running]] من غير ما البرنامج يرجع.`, sol: R`~~~python pidfile.py
"""pidfile.py : القفل برقم البروسس. python pidfile.py <ملف>"""
import os
import subprocess
import sys


def alive(pid):
    if os.name == "nt":
        out = subprocess.run(["tasklist", "/FI", f"PID eq {pid}", "/NH"], capture_output=True, text=True).stdout
        return str(pid) in out
    try:
        os.kill(pid, 0)          # 0 = اسأل بس، مبيبعتش حاجة
        return True
    except ProcessLookupError:
        return False
    except PermissionError:
        return True


pid = int(open(sys.argv[1]).read())
print("running" if alive(pid) else "crashed")
~~~

~~~bash
python -c 'import os; open("old.pid","w").write(str(os.getpid()))'    # برنامج كتب رقمه ومات
python pidfile.py old.pid
python -c 'import subprocess, sys; p = subprocess.Popen([sys.executable, "-c", "import time; time.sleep(8)"]); open("old.pid", "w").write(str(p.pid))'
python pidfile.py old.pid
~~~

~~~text الناتج
crashed
running
~~~

السطر التالت بيمثّل اللي بيحصل بعد إعادة تشغيل الجهاز: الأرقام بتتوزّع من الأول، وبرنامج **تاني خالص** ياخد نفس الرقم. (مثّلته بإني كتبت رقمه بإيدي، لأن الصدفة مش بتيجي بالطلب.) والنتيجة: الفاتورة مبترجعش أبدًا، والبرنامج يرفض يفتح. القفل مفيهوش رقم يتكرر.` },
            { lvl: 'تطبيق', t: R`**اثبت إن [[gate]] لازم:** اعمل نسخة من [[runlock.py]] في فولدر تاني من غيره بـ [[sed]]، وشغّل [[race.py]] تلات مرات على كل نسخة.`, done: R`أرقام الاتنين جنب بعض.`, sol: R`~~~bash
mkdir -p nogate && cp race.py nogate/
sed 's/        with self\.gate():/        if True:/' runlock.py > nogate/runlock.py
python race.py
cd nogate && for i in 1 2 3; do python race.py; done
~~~

~~~text الناتج على ويندوز (آخر سطر من كل تشغيلة)
40 runs, 0 false crashes, 0 failed
40 runs, 6 false crashes, 3 failed
40 runs, 8 false crashes, 4 failed
40 runs, 12 false crashes, 3 failed
~~~

- [[if True:]] بيحافظ على المسافات، فبنلغي الباب من غير ما نعيد كتابة الكود.
- الأرقام عندك هتختلف، وممكن تشغيلة تطلع صفر. **صفر مرة واحدة مش إثبات** في سباق؛ عشان كده تلات مرات وجنبهم النسخة السليمة بنفس الحمل.` },
            { lvl: 'تحدي', t: R`**قيس الكتابة المقطوعة:** سكربت بيشغّل برنامج بيكتب JSON كبير في لفّة، ويقتله في لحظات مختلفة ٢٠ مرة، ويعدّ كام ملف مبيتقريش. مرة بـ [[open("w")]] ومرة بـ [[os.replace]].`, done: R`سطرين بالأرقام، والتاني صفر.`, sol: R`~~~python torn.py
"""torn.py : بنقتل برنامج وهو بيكتب ٢٠ مرة، ونعدّ الملفات اللي مبقتش تتقري"""
import json
import subprocess
import sys
import time
from pathlib import Path

WRITER = """
import json, os, sys
data = json.dumps({str(i): "x" * 50 for i in range(60000)})
print("go", flush=True)
while True:
    if sys.argv[1] == "direct":
        open("cart.json", "w").write(data)
    else:
        with open("cart.tmp", "w") as f:
            f.write(data)
        os.replace("cart.tmp", "cart.json")
"""

for way in ("direct", "replace"):
    broken = 0
    for i in range(20):
        Path("cart.json").write_text("{}")
        p = subprocess.Popen([sys.executable, "-c", WRITER, way], stdout=subprocess.PIPE)
        p.stdout.readline()
        time.sleep(0.05 + i * 0.013)
        p.kill()
        p.wait()
        p.stdout.close()
        try:
            json.loads(Path("cart.json").read_text())
        except ValueError:
            broken += 1
    print(f"{way}: {broken} of 20 broken")
~~~

~~~text الناتج (ويندوز 11)
direct: 11 of 20 broken
replace: 0 of 20 broken
~~~

- بنستنى كلمة [[go]] من البرنامج قبل ما نعدّ الوقت، عشان منقتلوش وهو لسه بيفتح.
- [[0.05 + i * 0.013]]: كل مرة لحظة مختلفة، فمنقعش كل مرة في نفس الحتة من اللفّة.
- الملف الأول [[{}]] سليم: لو اتقتل قبل ما يكتب أي حاجة الملف بيتقري، وده صح.
- على لينكس النسبة طلعت أعلى (١٨ و ١٧). السرعة هي الفرق مش الأمان: [[replace]] صفر في الاتنين.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`bash`, run: R`py=$(command -v python3 || command -v python)
"$py" --version > /dev/null 2>&1 || py=$(command -v python)
cat > runlock.py <<'EOF'
"""runlock.py : كل تشغيلة ليها ملف قفل، والنظام هو اللي بيقول عايشة ولا ماتت"""
import os
import time
from contextlib import contextmanager
from pathlib import Path

if os.name == "nt":
    import msvcrt

    def grab(fd):
        msvcrt.locking(fd, msvcrt.LK_NBLCK, 1)
else:
    import fcntl

    def grab(fd):
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)


def try_lock(path):
    """رقم الملف وهو مقفول، أو None لو حد تاني ماسكه"""
    fd = os.open(path, os.O_RDWR | os.O_CREAT, 0o600)
    try:
        grab(fd)
        return fd
    except OSError:
        os.close(fd)
        return None


class Run:
    def __init__(self, folder, name):
        self.folder = Path(folder)
        self.folder.mkdir(exist_ok=True)
        self.name = name
        self.lock = self.folder / f"{name}.lock"
        self.draft = self.folder / f"{name}.draft"

    @contextmanager
    def gate(self):
        """باب واحد: نسخة واحدة بس تبص على الأقفال أو تغيّرها في نفس اللحظة"""
        for _ in range(100):
            fd = try_lock(self.folder / "gate")
            if fd is not None:
                break
            time.sleep(0.05)
        else:
            raise SystemExit("gate is stuck for 5 seconds")
        try:
            yield
        finally:
            os.close(fd)

    def start(self):
        """بيرجّع شغل التشغيلات اللي وقعت: [(الاسم, ملف الشغل أو None)]"""
        with self.gate():
            crashed = []
            for lock in sorted(self.folder.glob("*.lock")):
                fd = try_lock(lock)
                if fd is None:
                    print(f"{lock.name}: another copy is running, leave it")
                    continue
                os.close(fd)
                crashed.append((lock.stem, self.keep(lock.with_suffix(".draft"))))
                lock.unlink()
            self.fd = try_lock(self.lock)
            if self.fd is None:
                raise SystemExit(f"{self.name} is already running")
            return crashed

    def keep(self, draft):
        """الشغل المتساب بيتشال على جنب باسم جديد، ومبيتمسحش"""
        if not draft.exists():
            return None
        saved = draft.with_name(f"{draft.stem}-{time.time_ns()}.recovered")
        os.replace(draft, saved)
        return saved

    def save(self, text):
        """الكتابة في ملف جنبه، وبعدين استبدال في خطوة واحدة"""
        tmp = self.draft.with_suffix(".tmp")
        with open(tmp, "w", encoding="utf-8") as f:
            f.write(text)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, self.draft)

    def finish(self):
        with self.gate():
            self.draft.unlink(missing_ok=True)
            os.close(self.fd)
            self.lock.unlink(missing_ok=True)
EOF
cat > till.py <<'EOF'
"""till.py : كاشير مخترع بيسجّل الفاتورة وهي مفتوحة. python till.py <الاسم> <كام ثانية>"""
import os
import sys
import time
from runlock import Run

name, seconds = sys.argv[1], int(sys.argv[2])
run = Run("runs", name)
for old, work in run.start():
    print(f"CRASHED: {old} left: {work.read_text(encoding='utf-8') if work else 'nothing saved'}")

print(f"{name} open, pid {os.getpid()}", flush=True)
for second in range(seconds):
    run.save(f"items={second + 1}")
    time.sleep(1)
run.finish()
print(f"{name} closed normally")
EOF
cat > race.py <<'EOF'
"""race.py : ٤٠ نسخة بتفتح وتقفل مع بعض. أي CRASHED هنا كدب"""
import subprocess, sys
code = "from runlock import Run; import sys; r = Run('race', sys.argv[1]); print(len(r.start())); r.save('x'); r.finish()"
total = false = failed = 0
for _ in range(5):
    ps = [subprocess.Popen([sys.executable, "-c", code, f"till-{i}"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True) for i in range(8)]
    for p in ps:
        out, err = p.communicate()
        total += 1
        failed += p.returncode != 0
        if p.returncode: print(err.strip().splitlines()[-1])
        else: false += int(out.strip().splitlines()[-1])
print(f"{total} runs, {false} false crashes, {failed} failed")
EOF
cat > demo.sh <<'EOF'
#!/usr/bin/env bash
# demo.sh <python> : قفل عادي، وبعدين قتل، وبعدين نسختين مع بعض
py=$__{1:-python3}
rm -rf runs
echo "--- 1 normal"; "$py" till.py friday 1; ls runs
echo "--- 2 killed"
"$py" till.py saturday 60 > out.txt & sleep 3
pid=$(sed -n 's/.*pid //p' out.txt)
"$py" -c 'import os, signal, sys; os.kill(int(sys.argv[1]), getattr(signal, "SIGKILL", signal.SIGTERM))' "$pid"
wait; ls runs
echo "--- 3 next start"; "$py" till.py sunday 1; ls runs | sed 's/-[0-9]*/-<time>/'
echo "--- 4 two at once"; "$py" till.py monday 5 > out.txt & sleep 2
"$py" till.py tuesday 1; "$py" till.py monday 1; echo "exit=$?"; wait
EOF
bash demo.sh "$py"; "$py" race.py`, expect: [R`friday closed normally`, R`CRASHED: saturday left: items=`, R`monday.lock: another copy is running, leave it`, R`monday is already running`, R`40 runs, 0 false crashes, 0 failed`] },
          ],
        },
        {
          cmd: "البرنامج واقف ومستني نفسه: faulthandler",
          title: "بيشتغل مع ٣ فروع ويعلّق للأبد مع ٤، من غير error: تلات برامج كل واحد فيهم مستني نفسه (قفل، pool، أنبوبة)، وسطر واحد بيقولك واقف على أنهي سطر",
          learn: R`تخلّي برنامج معلّق يقولك واقف على أنهي سطر، من غير debugger ومن غير ما تعدّل فيه. وتتعرف على تلات أشكال لبرنامج مستني نفسه، وتحسب قبل ما تشغّل هيعلّق عند كام، وتصلّح السبب مش العَرَض.`,
          out: R`[[File "stock.py", line 10 in refill]] بعد ٣ ثواني بدل ساعة تخمين. ونفس السكربت بيعدّي على لينكس بـ ٣٠٠٠ سطر وبيعلّق على ويندوز بـ ٢١٦، والرقم محسوب.`,
          desc: R`تقرير الفروع شغال من شهر. فتحنا الفرع الرابع، والتقرير قعد. مفيش رسالة، والمعالج صفر، وكل اللي على الشاشة مؤشر بيرعش.

لما برنامج بيقف والمعالج فاضي، هو **مستني حاجة**. وأغرب حالة إن الحاجة دي مش هتيجي أبدًا، لأن اللي المفروض يجيبها هو البرنامج نفسه، وهو واقف مستني. اسمها **deadlock**، وهنا في أبسط صورة: من غير طرف تاني.`,
          example: R`python watch.py 3 stock.py baladi=10 fino=12
python watch.py 3 report.py 4
python watch.py 3 report.py 4 2>&1 | grep -o 'report.py", line.*' | sort | uniq -c
python watch.py 3 listing.py 5000
python pipe-size.py`,
          lines: [
            R`شغّل [[stock.py]] بمهلة ٣ ثواني: لو خلص عادي مش هتحس بحاجة، ولو لأ هيطبع واقف فين ويقفل بـ [[exit 1]].`,
            R`نفس الحاجة على التقرير بـ ٤ فروع. فيه خيوط كتير، فالناتج طويل.`,
            R`السطور بتاعة ملفنا احنا بس، ومعدودة. ([[2>&1]] لأن التقرير بيطلع على [[stderr]]. [[grep]] ده في Git Bash أو لينكس.)`,
            R`برنامج مستني برنامج تاني.`,
            R`الأنبوبة بين برنامجين بتشيل كام؟ الرقم مختلف بين ويندوز ولينكس.`,
          ],
          try: R`خد أي سكربت عندك بيكلّم شبكة أو بيستخدم خيوط، وشغّله بـ [[python watch.py 2 script.py]]. هتشوف كان بيعمل إيه عند الثانية التانية بالظبط، حتى لو مش معلّق.`,
          pre: ["python/concurrent.futures", { to: "diag/واقف من غير رسالة خطأ", why: R`بيلف ولا مستني؟ السؤال الأول قبل الدرس ده` }],
          teach: R`## ١. خلّيه يتكلم

~~~python watch.py
"""watch.py : شغّل سكربت، ولو عدّى المهلة اطبع كل خيط واقف فين واقفل. python watch.py <ثواني> <سكربت> [...]"""
import faulthandler
import runpy
import sys

faulthandler.dump_traceback_later(float(sys.argv[1]), exit=True)
sys.argv = sys.argv[2:]
runpy.run_path(sys.argv[0], run_name="__main__")
faulthandler.cancel_dump_traceback_later()
~~~

- **[[faulthandler]]** مكتبة جوه بايثون شغلتها تطبع كل خيط واقف على أنهي سطر.
- **[[dump_traceback_later(3, exit=True)]]**: «بعد ٣ ثواني اطبع واقفل». بتشتغل من بره الخيوط بتاعتنا، فمهما كانوا واقفين هتطبع.
- **[[runpy.run_path]]** بيشغّل ملف تاني كأنك كتبت [[python stock.py]]. و [[sys.argv = sys.argv[2:]]] بيشيل المهلة، عشان السكربت يشوف الـ arguments بتاعته بس.
- خلص قبل المهلة؟ السطر الأخير بيلغيها.

---

## ٢. الشكل الأول: قفل بيتقفل مرتين

~~~python stock.py
"""stock.py : مخزن فرن. البيع بيقفل المخزن وهو بيعدّل"""
import sys
import threading

door = threading.Lock()
stock = {"baladi": 40, "fino": 5}


def refill(item):
    with door:
        stock[item] += 50
        print("refilled", item, flush=True)


def sell(item, count):
    with door:
        if stock[item] < count:
            refill(item)
        stock[item] -= count
        print("sold", count, item, flush=True)


for order in sys.argv[1:]:
    name, count = order.split("=")
    sell(name, int(count))
print("day closed", stock)
~~~

[[Lock]] معناه: خيط واحد بس جوه. واللي يوصل والباب مقفول **يستنى** لحد ما يتفتح.

~~~text بيع عادي، وبعدين بيع محتاج تموين
$ python watch.py 3 stock.py baladi=10 fino=3
sold 10 baladi
sold 3 fino
day closed {'baladi': 30, 'fino': 2}

$ python watch.py 3 stock.py baladi=10 fino=12
sold 10 baladi
Timeout (0:00:03)!
Thread 0x00008c24 (most recent call first):
  File "stock.py", line 10 in refill
  File "stock.py", line 18 in sell
  File "stock.py", line 25 in <module>
~~~

(شلت ٤ سطور في الآخر بتوع [[runpy]] و [[watch.py]] نفسهم.) اقراها من تحت لفوق: السطر ٢٥ نادى [[sell]]، والسطر ١٨ جواها نادى [[refill]]، وهي واقفة عند ١٠: [[with door]].

مين ماسك [[door]]؟ [[sell]]. وهتسيبه إمتى؟ لما [[refill]] تخلص. و [[refill]] مستنية [[door]]. نفس الخيط ماسك الباب ومستنيه.

ليه عدّى شهر من غير مشكلة؟ لأن [[refill]] مبتتناداش غير لما الكمية تخلص. **الغلطة في طريق نادر.**

### التصليح

~~~python stock2.py
"""stock2.py : اللي بيقفل بره، واللي بيعدّل جوه من غير قفل"""
import sys
import threading

door = threading.Lock()
stock = {"baladi": 40, "fino": 5}


def _refill(item):                      # الشَرطة في الأول: متتنادىش غير وانت ماسك door
    stock[item] += 50
    print("refilled", item, flush=True)


def refill(item):
    with door:
        _refill(item)


def sell(item, count):
    with door:
        if stock[item] < count:
            _refill(item)
        stock[item] -= count
        print("sold", count, item, flush=True)


for order in sys.argv[1:]:
    name, count = order.split("=")
    sell(name, int(count))
print("day closed", stock)
~~~

القاعدة: القفل بيتاخد في **باب واحد من بره**، واللي جوه بيشتغل وهو عارف إنه مقفول. [[_refill]] من غير قفل، والشَرطة بتقول «للاستخدام الداخلي». واللي بره ينادي [[refill]].

~~~text python stock2.py baladi=10 fino=12
sold 10 baladi
refilled fino
sold 12 fino
day closed {'baladi': 30, 'fino': 43}
~~~

| البديل | رأيي |
|---|---|
| [[threading.RLock]]: نفس الخيط يدخل كذا مرة | بيشتغل بتغيير كلمة، ومقبول. بس بيخفي سؤال: [[refill]] بتشتغل والمخزن **نص متعدّل** في إيد [[sell]]، ده سليم؟ هنا آه، ومش دايمًا |
| تفك القفل قبل ما تنادي وتاخده تاني بعدها | لأ. بين الفك والأخد خيط تاني يبيع اللي انت لسه مموّنه |
| [[door.acquire(timeout=2)]] | بيرجّع [[False]] بدل ما يعلّق. كويس كإنذار، بس لازم تقرر تعمل إيه لو رجع [[False]] |

---

## ٣. الشكل التاني: مهمة مستنية زميلتها في نفس الطابور

~~~python report.py
"""report.py : تقرير لكل فرع، وكل فرع بيجمع أيامه. python report.py <كام فرع>"""
import sys
import time
from concurrent.futures import ThreadPoolExecutor

pool = ThreadPoolExecutor(max_workers=4)


def open_days(branch):
    time.sleep(0.1)                     # قراية من قاعدة البيانات
    return range(3)


def day_total(branch, day):
    time.sleep(0.1)                     # وقراية تانية
    return branch * 100 + day


def branch_total(branch):
    days = [pool.submit(day_total, branch, day) for day in open_days(branch)]
    return sum(d.result() for d in days)


count = int(sys.argv[1])
start = time.perf_counter()
totals = list(pool.map(branch_total, range(1, count + 1)))
print(count, "branches", totals, f"{time.perf_counter() - start:.1f}s", flush=True)
~~~

[[pool]] فيه ٤ عمّال. كل فرع مهمة: بتسأل الفرع فتح أنهي أيام، وبعدين بتبعت مهمة لكل يوم (٣) **لنفس الـ pool** وتستنى نتيجتها ([[d.result()]]).

~~~text
$ python report.py 1        1 branches [303] 0.2s
$ python report.py 2        2 branches [303, 603] 0.4s
$ python report.py 3        3 branches [303, 603, 903] 0.7s
$ python watch.py 3 report.py 4
Timeout (0:00:03)!
~~~

~~~text السطور بتاعتنا بس، معدودة
      4 report.py", line 21 in <genexpr>
      4 report.py", line 21 in branch_total
      1 report.py", line 26 in <module>
~~~

أربع عمّال، والأربعة على السطر ٢١: مستنيين نتيجة أيام. الأيام في الطابور مستنية عامل يفضى. ومفيش عامل هيفضى.

**والإنذار كان موجود قبل التعليق:** بص على الأوقات. ٣ فروع = خطوة أولى ٠٫١، وبعدها ٩ أيام على ٤ عمّال = ٠٫٣. يعني المفروض ٠٫٤ ثانية. خدت ٠٫٧، لأن ٣ عمّال واقفين يستنوا وواحد بس بيشتغل. البرنامج كان بيقرب من الحيطة وكل اللي بان «بقى أبطأ شوية».

### التصليح: محدش جوه الـ pool يستنى الـ pool

~~~python report2.py
"""report2.py : الشغل كله بيتبعت من بره الـ pool. python report2.py <كام فرع>"""
import sys
import time
from concurrent.futures import ThreadPoolExecutor


def open_days(branch):
    time.sleep(0.1)                     # قراية من قاعدة البيانات
    return range(3)


def day_total(branch, day):
    time.sleep(0.1)                     # وقراية تانية
    return branch * 100 + day


count = int(sys.argv[1])
branches = range(1, count + 1)
start = time.perf_counter()
with ThreadPoolExecutor(max_workers=4) as pool:
    calendars = pool.map(open_days, branches)
    jobs = [[pool.submit(day_total, branch, day) for day in days] for branch, days in zip(branches, calendars)]
    totals = [sum(job.result() for job in days) for days in jobs]
print(count, "branches", totals, f"{time.perf_counter() - start:.1f}s", flush=True)
~~~

الخطوتين بيتبعتوا من الخيط الأساسي، وهو اللي بيستنى. [[pool.map]] بترجّع أيام كل فرع بالترتيب، و [[zip]] بتلزق كل فرع بأيامه. ومفيش مهمة بتنادي [[result()]].

~~~text
$ python report2.py 3       3 branches [303, 603, 903] 0.4s
$ python report2.py 4       4 branches [303, 603, 903, 1203] 0.4s
$ python report2.py 40      40 branches [303, …, 12003] 4.0s
~~~

> **ومش كل مرة بيعلّق!** جرّبت نسخة من غير الخطوة الأولى ([[open_days]]): عند ٤ فروع علّقت أغلب المرات، ومرة خلصت عادي في ٠٫٩ ثانية، لأن أول فرع لحق يحط أيامه في الطابور قبل ما الفرع الرابع يوصل. لو التعليق عندك «ساعات»، ده ميعنيش إن السبب عشوائي. الحد هو هو، والتوقيت بيقرر النهارده وصلته ولا لأ.

**البديل المرفوض:** [[max_workers=20]]. هيحل الفرع الرابع، ويعلّق عند العشرين. الرقم اتنقل، والغلطة مكانها. (Pool تاني للأيام حل سليم، لأن اللي بيستنى في واحد واللي بيشتغل في التاني.)

---

## ٤. الشكل التالت: بتستنى برنامج، وهو مستنيك تقرا

~~~python listing.py
"""listing.py : بيشغّل برنامج تاني ويستناه يخلص، وبعدين يقرا اللي طبعه. python listing.py <كام سطر>"""
import subprocess
import sys

child = "import sys\nfor i in range(int(sys.argv[1])): print(f'order {i:06} paid')"
p = subprocess.Popen([sys.executable, "-c", child, sys.argv[1]], stdout=subprocess.PIPE, text=True)
p.wait()
print("lines:", len(p.stdout.read().splitlines()))
~~~

~~~text على ويندوز
$ python watch.py 3 listing.py 100
lines: 100
$ python watch.py 3 listing.py 5000
Timeout (0:00:03)!
  File "…\Lib\subprocess.py", line 1604 in _wait
  File "…\Lib\subprocess.py", line 1278 in wait
  File "listing.py", line 7 in <module>
~~~

(من غير سطور [[runpy]] برضه.) السطر ٧ هو [[p.wait()]]. اللي الابن بيطبعه بيروح في **أنبوبة** ([[PIPE]])، والأنبوبة ليها حجم. لما تتملي، [[print]] جوه الابن بيقف يستنى حد يقرا. واحنا هنقرا… بعد ما يخلص.

حجمها كام؟

~~~python pipe-size.py
"""pipe-size.py : الأنبوبة بتشيل كام بايت قبل ما اللي بيكتب يقف؟"""
import os
import threading

read_end, write_end = os.pipe()
wrote = 0


def fill():
    global wrote
    while True:
        os.write(write_end, b"x")
        wrote += 1


threading.Thread(target=fill, daemon=True).start()
last = -1
while last != wrote:                    # العدّاد وقف؟ يبقى الأنبوبة اتملت
    last = wrote
    threading.Event().wait(1)
line = len("order 000000 paid" + os.linesep)
print("the pipe holds", wrote, "bytes =", wrote // line, "lines")
~~~

بيكتب بايت بايت في أنبوبة محدش بيقرا منها، ولما العدّاد يقف ثانية كاملة تبقى اتملت.

| | حجم الأنبوبة | كام سطر من بتوعنا | آخر رقم بيعدّي | أول رقم بيعلّق |
|---|---|---|---|---|
| ويندوز 11 | ٤٠٩٦ بايت | ٢١٥ | ٢١٥ | ٢١٦ |
| لينكس (كونتينر) | ٦٥٥٣٦ بايت | ٣٦٤٠ | ٣٦٤٠ | ٣٦٤١ |

العمودين الأخيرين من تشغيل [[listing.py]] نفسه، وطلعوا زي الحساب بالظبط. (سطر ويندوز أطول ببايت، لأنه بينتهي بـ [[\r\n]].) يعني سكربت بـ ٣٠٠٠ سطر بيعدّي على السيرفر وبيعلّق على جهازك، والكود واحد.

### التصليح

~~~python listing2.py
"""listing2.py : اللي بيستنى هو نفسه اللي بيقرا. python listing2.py <كام سطر>"""
import subprocess
import sys

child = "import sys\nfor i in range(int(sys.argv[1])): print(f'order {i:06} paid')"
done = subprocess.run([sys.executable, "-c", child, sys.argv[1]], stdout=subprocess.PIPE, text=True, timeout=60, check=True)
print("lines:", len(done.stdout.splitlines()))
~~~

[[subprocess.run]] بيقرا **وهو** بيستنى. ومعاه [[timeout=60]] يقتل الابن لو طوّل، و [[check=True]] يرمي error لو خرج برقم غير صفر. لو محتاج [[Popen]] لسبب، [[p.communicate()]] بيعمل نفس القراية. وثائق بايثون كاتبة التحذير ده جنب [[wait()]] بالنص.

---

## ٥. ميحصلش تاني

- **مهلة على كل انتظار:** [[result(timeout=30)]]، و [[subprocess.run(timeout=60)]]، و [[join(timeout=5)]]. تعليق للأبد يبقى error فيه رقم سطر.
- **في الـ CI:** [[python watch.py 120 script.py]]. بدل job واقف لحد ما GitHub يقفله واللوج فاضي، بتاخد السطر.
- **اختبر عند الحد:** عدد مهام = عدد العمّال، وناتج أكبر من ٦٤ كيلو، ومخزن فاضي. التلات غلطات هنا عدّوا الاختبار لأن العيّنة كانت صغيرة.`,
          deep: {
            why: R`البرنامج اللي بيقع بيسيب traceback. اللي بيعلّق مبيسيبش حاجة، وإعادة التشغيل «بتصلّحه» لحد المرة الجاية، فبيعيش في الإنتاج شهور.`,
            how: R`أي انتظار ليه سؤالين: مستني **إيه**؟ و **مين** هيجيبه؟ ارسم سهم من كل واقف للي مستنيه. لو السهام عملت دايرة، محدش هيتحرك. هنا الدايرة طولها واحد أو اتنين. المعالج صفر لأن الخيط الواقف نظام التشغيل شايله من الدور خالص.`,
            when: R`وقف + معالج فاضي. لو المعالج شغال ١٠٠٪ يبقى بيلف، ودي حالة تانية (درس «واقف من غير رسالة خطأ» في تاب التشخيص). و [[faulthandler]] بينفع في الاتنين.`,
            mistakes: R`- تزوّد العمّال أو حجم الأنبوبة: بتنقل الحد وبس.
- تنادي [[result()]] جوه مهمة شغالة في نفس الـ pool.
- تجرّب بـ ١٠ سطور وتقول شغال.
- [[time.sleep]] «عشان ندّيله وقت»: مفيش وقت بيكفي للأبد.
- تقفل القفل بـ [[acquire()]] من غير [[with]]: أول exception بيسيبه مقفول.`,
          },
          sol: R`اتجرّب على Python 3.14.3 في ويندوز 11، و Python 3.15.3 في [[python:3-alpine]]. رقم الخيط ([[0x00008c24]]) وأرقام السطور جوه مكتبات بايثون بتتغير بين النسخ، وسطور ملفاتك ثابتة. على لينكس، بعد [[Timeout]] في الحالة التالتة هتشوف كمان [[BrokenPipeError]] من الابن: الأب اتقفل وهو لسه بيكتب.`,
          ref: [
            { t: "Python: faulthandler.dump_traceback_later", url: "https://docs.python.org/3/library/faulthandler.html" },
            { t: "Python: threading.Lock و RLock", url: "https://docs.python.org/3/library/threading.html" },
            { t: "Python: ThreadPoolExecutor (مثالين deadlock في الوثائق نفسها)", url: "https://docs.python.org/3/library/concurrent.futures.html" },
            { t: "Python: Popen.wait والتحذير من PIPE", url: "https://docs.python.org/3/library/subprocess.html" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**احسب قبل ما تشغّل:** زميلك غيّر [[report.py]] لـ [[max_workers=6]] وقال «اتحلت». هيعلّق عند كام فرع؟ و [[listing.py]] لو السطر بقى ١٠٠ حرف، آخر رقم بيعدّي على لينكس كام؟ جرّبهم.`, done: R`رقمين متوقعين، ورقمين من التشغيل، زي بعض.`, sol: R`- **٦ فروع.** بيعلّق أول ما عدد اللي بيستنوا يساوي عدد العمّال، فـ ٥ آخر رقم بيعدّي.
- **٦٥٥٣٦ ÷ ١٠١ = ٦٤٨ سطر** (١٠٠ حرف و [[\n]]).

~~~bash
sed 's/max_workers=4/max_workers=6/' report.py > six.py
sed "s/print(f'order {i:06} paid')/print('x' * 100)/" listing.py > wide.py
python watch.py 5 six.py 5; python watch.py 5 six.py 6      # على جهازك
python watch.py 5 wide.py 648; python watch.py 5 wide.py 649  # لينكس
~~~

~~~text الناتج (أول سطر من كل واحد)
5 branches [303, 603, 903, 1203, 1503] 0.9s
Timeout (0:00:05)!
lines: 648
Timeout (0:00:05)!
~~~

لما تعرف تحسب الحد، تبقى فهمت السبب. ولو توقعك طلع غلط، ده أهم من التصليح: معناه السبب حاجة تانية.` },
            { lvl: 'تطبيق', t: R`**اقرا التقرير ده** من برنامج معرفوش: [[Thread-1: File "shop.py", line 41 in save_order]] و [[Thread-2: File "shop.py", line 88 in monthly_report]]، والسطرين الاتنين [[with db_lock:]]. مين الغلطان؟ وإيه المعلومة اللي ناقصة؟`, done: R`إجابة بتفرّق بين اللي مستني واللي ماسك.`, sol: R`ولا واحد فيهم بالضرورة. الاتنين **مستنيين** القفل، والتقرير بيوريك الواقفين بس. السؤال: **مين ماسكه؟** وده مش مكتوب.

طرق تعرفه:

1. دوّر في التقرير على خيط **تالت** واقف جوه [[with db_lock]] على سطر تاني (بيكلّم الشبكة مثلًا). ده غالبًا الماسك.
2. مفيش تالت؟ يبقى واحد منهم ماسكه من فوق: بص على السطور **تحت** سطر ٤١ في نفس الخيط. لو فيه دالة أعلى جوه [[with db_lock]]، دي حالة [[stock.py]].
3. ولا ده؟ حد عمل [[acquire()]] ومعملش [[release()]]، وخيطه خلص أو وقع. دوّر على [[acquire(]] في الكود.

الغلطة الشائعة: تصلّح سطر ٤١ لأنه مكتوب في التقرير. ده الضحية.` },
            { lvl: 'تطبيق', t: R`**صلّح البايظ:** [[move.py]] بينقل كراتين بين مخزنين، كل واحد بقفله، في الاتجاهين مع بعض. شغّله بـ [[watch.py]]، وارسم مين ماسك إيه ومستني إيه، وصلّحه من غير قفل واحد كبير.`, done: R`الأصلي بيعلّق، والمتصلّح بيخلّص تلات مرات ورا بعض والمجموع ١٠٠٠.`, sol: R`~~~python move.py
"""move.py : نقل كراتين بين مخزنين، في الاتجاهين مع بعض. python move.py [ordered]"""
import sys
import threading

stock = {"port": 500, "town": 500}
doors = {name: threading.Lock() for name in stock}
ordered = "ordered" in sys.argv


def move(source, target, times):
    for _ in range(times):
        first, second = sorted((source, target)) if ordered else (source, target)
        with doors[first]:
            with doors[second]:
                stock[source] -= 1
                stock[target] += 1


trucks = [threading.Thread(target=move, args=pair) for pair in (("port", "town", 200000), ("town", "port", 200000))]
for t in trucks:
    t.start()
for t in trucks:
    t.join()
print("done", stock)
~~~

~~~text python watch.py 5 move.py
Timeout (0:00:05)!
Thread 0x00004528 [Thread-2 (move)] (most recent call first):
  File "move.py", line 14 in move
Thread 0x000087ec [Thread-1 (move)] (most recent call first):
  File "move.py", line 14 in move
~~~

الاتنين على السطر ١٤: القفل **التاني**. الأولى ماسكة [[port]] ومستنية [[town]]، والتانية ماسكة [[town]] ومستنية [[port]]. الدايرة هنا طولها اتنين.

~~~text python move.py ordered (تلات مرات)
done {'port': 500, 'town': 500}
done {'port': 500, 'town': 500}
done {'port': 500, 'town': 500}
~~~

[[sorted((source, target))]]: كله بياخد الأقفال **بنفس الترتيب** مهما كان الاتجاه، فاللي خد الأول هو بس اللي بيوصل للتاني، والدايرة مستحيلة. القاعدة دي هي هي في قواعد البيانات لما تقفل صفين.

علّق في تلات مرات من تلاتة عندي عشان فيه ٢٠٠ ألف نقلة. في برنامج حقيقي ممكن تحصل مرة في الأسبوع، فالإثبات هو الترتيب نفسه مش «شغّلته ومعلّقش».` },
            { lvl: 'تحدي', t: R`**أداة:** [[watch.py]] بيقفل البرنامج. اكتب [[peek.py]]: سكربت يطبع حالة خيوطه كل ٣ ثواني **ويكمّل**، ويكتبها في [[stuck.log]] مش على الشاشة، ولو خلص عادي الملف يفضل فاضي. جرّبه على [[report.py 2]] و [[report.py 4]].`, done: R`مع ٢ الملف صفر بايت. مع ٤ فيه نفس التقرير أكتر من مرة، والبرنامج لسه عايش لحد ما تقفله.`, sol: R`~~~python peek.py
"""peek.py : كل كام ثانية اكتب كل خيط بيعمل إيه في stuck.log، والبرنامج مكمّل. python peek.py <ثواني> <سكربت> [...]"""
import faulthandler
import runpy
import sys

log = open("stuck.log", "w")
faulthandler.dump_traceback_later(float(sys.argv[1]), repeat=True, file=log)
sys.argv = sys.argv[2:]
try:
    runpy.run_path(sys.argv[0], run_name="__main__")
finally:
    faulthandler.cancel_dump_traceback_later()
    log.close()
~~~

~~~bash
python peek.py 3 report.py 2; wc -c < stuck.log
timeout 10 python peek.py 3 report.py 4; echo "exit=$?"; grep -c 'Timeout' stuck.log; grep -c 'report.py", line 21 in branch_total' stuck.log
~~~

~~~text الناتج
2 branches [303, 603] 0.4s
0
exit=124
3
12
~~~

- [[exit=124]] من أمر [[timeout]]: هو اللي قفل البرنامج بعد ١٠ ثواني، مش [[peek.py]]. وقبلها اتكتبت ٣ تقارير، في كل واحد الأربع عمّال على السطر ٢١ (٣ × ٤ = ١٢).
- [[repeat=True]] بدل [[exit=True]]: كل ٣ ثواني.
- [[file=log]] لازم ملف حقيقي **مفتوح طول الوقت**. لو استخدمت [[with open]] وخرجت منها، الرقم بتاع الملف ممكن يتعاد استخدامه والتقرير يتكتب في ملف تاني.
- نفس السطر في كل مرة = واقف. سطور بتتغير = بطيء بس شغال. ده الفرق اللي مهلة واحدة متقدرش تقوله.` },
          ],
          ci: [
            { os: [R`ubuntu`, R`macos`, R`windows`], sh: R`python`, timeout: 90, run: R`import os, pathlib, subprocess, sys
def script(name, text):
    pathlib.Path(name).write_text(text, encoding="utf-8")
script("watch.py", "import faulthandler, runpy, sys\nfaulthandler.dump_traceback_later(float(sys.argv[1]), exit=True)\nsys.argv = sys.argv[2:]\nrunpy.run_path(sys.argv[0], run_name='__main__')\nfaulthandler.cancel_dump_traceback_later()\n")
script("stock.py", "import threading\ndoor = threading.Lock()\ndef refill():\n    with door: pass\ndef sell():\n    with door: refill()\nsell()\n")
script("report.py", "import sys\nfrom concurrent.futures import ThreadPoolExecutor\npool = ThreadPoolExecutor(4)\nimport time\ndef day(d):\n    time.sleep(0.2)\n    return d\ndef branch(b):\n    time.sleep(0.2)\n    return pool.submit(day, b).result()\nprint(sum(pool.map(branch, range(int(sys.argv[1])))), 'total')\n")
script("listing.py", "import subprocess, sys\np = subprocess.Popen([sys.executable, '-c', 'print(\"x\" * int(__import__(\"sys\").argv[1]))', sys.argv[1]], stdout=subprocess.PIPE)\np.wait()\nprint('read', len(p.stdout.read()) > 0)\n")
def watch(*args):
    r = subprocess.run([sys.executable, "watch.py", "6", *args], capture_output=True, text=True, timeout=30)
    print(args, "stuck" if "Timeout" in r.stderr else "finished", "exit", r.returncode)
    return r.stderr
print("line named:", 'line 4 in refill' in watch("stock.py"))
watch("report.py", "3")
watch("report.py", "4")
watch("listing.py", "100")
watch("listing.py", "300000")`, expect: [R`('stock.py',) stuck exit 1`, R`line named: True`, R`('report.py', '3') finished exit 0`, R`('report.py', '4') stuck exit 1`, R`('listing.py', '100') finished exit 0`, R`('listing.py', '300000') stuck exit 1`] },
          ],
        },
      ]
    }
]);
