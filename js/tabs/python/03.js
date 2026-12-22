// تكملة تاب python: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/python/01.js (شرح حقول الدرس في أوله)
MORE("python", [
    {
      t: "الملفات والفولدرات من سكربت",
      l: 1,
      n: "المسارات نسبةً لإيه، والبحث بـ glob و rglob، و open بـ utf-8 عشان العربي، و shutil للنسخ والنقل والمسح من غير كوارث",
      projects: [
        { lvl: 'صغير', t: R`يوميات في سطر`, what: R`كمّل سكربت [[note.py]] بتاع الدرس: [[note.py list]] يطبع ملاحظات النهارده، و [[note.py week]] يجمع آخر ٧ أيام في ملف واحد، والقالب جنب السكربت والملاحظات في [[~/notes]].`, done: R`شغال من أي فولدر، والعربي سليم في الملفات وفي الترمنال، و [[week]] بيتخطى الأيام اللي مفيهاش ملف من غير ما يقع.` },
        { lvl: 'صغير', t: R`عدّاد المشروع`, what: R`[[loc.py PROJECT]] بيعد سطور الكود لكل امتداد ([[.py]] و [[.js]] و [[.md]]...) من غير [[.git]] و [[node_modules]] و [[.venv]]، ويطبع جدول متترتب. من دروس glob و open.`, done: R`الأرقام مطابقة لـ [[wc -l]] على نفس الملفات، والفولدرات المستبعدة مبيدخلهاش أصلًا (اتأكد بـ print مؤقت)، وملف مش UTF-8 بيتطبع كتحذير ومبيوقّعش السكربت.` },
        { lvl: 'متوسط', t: R`مرآة فولدر`, what: R`[[mirror.py SRC DST]] بينسخ بـ [[copy2]] الملفات الجديدة أو اللي اتغيّرت بس (بالحجم والـ mtime)، و [[--delete]] بيمسح من DST اللي اتمسح من SRC، و [[--dry-run]] بيطبع اللي هيحصل من غير ما يعمله.`, done: R`أول تشغيل بينسخ كله، والتاني بيطبع «مفيش تغيير» ومبينسخش حاجة، وبعد ما تعدّل ملف واحد بينسخه هو بس، و [[--delete]] عمره ما بيمسح بره DST (فيه [[safe_rmtree]] بتاع الدرس).` },
        { lvl: 'متوسط', t: R`محوّل الترميز`, what: R`[[to_utf8.py FOLDER]] بيلف على ملفات [[.txt]] و [[.csv]]، ويجرّب يقرا كل واحد بـ [[utf-8-sig]] وبعدين [[cp1256]]، ويحوّل اللي مش UTF-8 لـ UTF-8 من غير BOM، ويعمل نسخة [[.bak]] قبل ما يكتب.`, done: R`ملف [[cp1256]] بيبقى UTF-8 والعربي سليم، وملف UTF-8 أصلًا مبيتلمسش، وملف فيه BOM بيتشال منه، وتشغيله مرتين ورا بعض التانية مبتغيّرش حاجة.` },
        { lvl: 'كبير', t: R`منظّف فولدر المشاريع`, what: R`أداة بتلف على فولدر فيه مشاريع كتير، وتطلّع جدول بالحاجات اللي ممكن تتمسح وتوفّر مساحة: [[node_modules]] و [[.venv]] و [[__pycache__]] و [[dist]] و [[build]]، بحجم كل واحد وآخر مرة المشروع اتعدّل. [[--older-than DAYS]] و [[--delete]] (بعد سؤال تأكيد، أو [[--yes]])، والمسح بـ [[safe_rmtree]] بس جوه الفولدر الأصلي، ولوج لكل حاجة اتمسحت في ملف، واختبارات بـ [[tmp_path]].`, done: R`من غير [[--delete]] مبيمسحش أي حاجة، ومع [[--delete]] بيمسح اللي في الجدول بس، والمساحة اللي اتوفرت مطابقة لمجموع الجدول، وملف read-only على ويندوز مبيوقّفش الأداة، واتشغّلت مرتين: التانية بتقول «مفيش حاجة».`, ext: R`بدل المسح النهائي انقل لفولدر [[.trash]] بالتاريخ وزوّد أمر [[restore]]، واعرض المساحة بـ [[shutil.disk_usage]] قبل وبعد.` },
        { lvl: 'فكرة', t: R`ترتيب حاجتك انت`, what: R`فكّر في فولدر عندك مكركب (صور الموبايل، ملفات الشغل، تحميلات) واكتب أداة بتحط كل ملف في مكانه بقاعدة انت اللي تحددها (السنة والشهر، العميل، النوع)، والقاعدة في ملف JSON مش في الكود.`, done: R`بتشتغل بـ [[--dry-run]] الأول، والتشغيل التاني مبيحرّكش حاجة، ومفيش ملف بيتمسح ولا بيتكتب فوق ملف بنفس الاسم.`, ext: R`لما توصل لدرس «organize_downloads.py» قارن أداتك بيه، وزوّد [[--undo]] من لوج الحركات.` },
      ],
      items: [
        {
          cmd: "Path(__file__).parent",
          title: "المسارات في سكربت: نسبةً لإيه؟",
          desc: R`[[Path("template.md")]] مسار نسبي، يعني نسبةً للفولدر اللي انت واقف فيه ساعة التشغيل، مش الفولدر اللي فيه السكربت. فالسكربت يشتغل لما تشغّله من فولدره ويقع من أي مكان تاني.

الحل: الملفات اللي جنب السكربت توصلها بـ [[Path(__file__).resolve().parent]]، والملفات بتاعة المستخدم بـ [[Path.home()]]، وأي مسار جاي من المستخدم فيه [[~]] تعمله [[expanduser()]].

API بتاع pathlib كله في درس «pathlib» في تاب «Python و FastAPI». هنا السؤال: الملف ده فين؟`,
          example: R`#!/usr/bin/env python3
import sys
from datetime import datetime
from pathlib import Path
HERE = Path(__file__).resolve().parent
NOTES = Path.home() / "notes"
template = HERE / "template.md"
NOTES.mkdir(parents=True, exist_ok=True)
today = NOTES / f"{datetime.now():%Y-%m-%d}.md"
if not today.exists():
    header = template.read_text(encoding="utf-8") if template.exists() else "# Notes\n"
    today.write_text(header, encoding="utf-8")
text = " ".join(sys.argv[1:]) or "(empty)"
with today.open("a", encoding="utf-8") as f:
    f.write(f"- {datetime.now():%H:%M} {text}\n")
print(f"{today} ({len(today.read_text(encoding='utf-8').splitlines())} lines)")`,
          try: R`حط السكربت في فولدر [[scripts]] وجنبه [[template.md]] فيه [[# يوميات]] وسطر فاضي. شغّله مرة من جوه الفولدر بـ [[python3 note.py خلصت درس pathlib]]، ومرة من [[/tmp]] بالمسار الكامل (على ويندوز من أي فولدر تاني، زي [[cd $env:TEMP]]). وبعدين اعمل سكربت فيه [[print(Path("template.md").exists(), Path.cwd())]] وشغّله من [[/tmp]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** سكربت فيه [[print(Path("template.md").exists(), Path.cwd())]] وجنبه [[template.md]]. شغّله من فولدره، وبعدين من فولدر تاني بالمسار الكامل.`, done: R`من فولدره طبع [[True]] ومن الفولدر التاني [[False]] ومعاها الفولدر التاني. وفهمت إن المسار النسبي بيتحسب من [[Path.cwd()]] مش من مكان السكربت.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** اطبع [[repr(Path(""))]] و [[Path("~").exists()]] و [[Path("a/b/../c.txt")]] و [[print(__file__)]] من سكربت شغّلته بـ [[python note.py]].`, done: R`[[Path("")]] طلع [[WindowsPath('.')]] (أو [[PosixPath('.')]])، يعني الفولدر الحالي، و [[Path("~").exists()]] طلع [[False]] لأن [[~]] مش بتتفك غير بـ [[expanduser()]]، و [[..]] فضلت زي ما هي لحد [[resolve()]]. و [[__file__]] طلع مسار كامل (من Python 3.9)، فـ [[resolve()]] هنا بتفيد مع الـ symlinks.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** سكربت بيعمل [[open("data/users.csv")]] واشتغل عندك، واتحط في cron فوقع بـ [[FileNotFoundError]]. صلّحه من غير ما تغيّر مكان الملف.`, done: R`فهمت إن cron بيشغّل من فولدر اليوزر (مش فولدر السكربت)، وغيّرتها لـ [[HERE = Path(__file__).resolve().parent]] و [[HERE / "data" / "users.csv"]]، والسكربت بقى شغال من [[cd /]] زي من فولدره.` },
            { lvl: 'تطبيق', t: R`**ابني:** دالة [[find_config()]] بتدوّر على [[config.json]] بالترتيب: متغير البيئة [[APP_CONFIG]]، وبعده جنب السكربت، وبعده [[Path.home() / ".config" / "myapp" / "config.json"]]، وبترجّع أول واحد موجود أو [[None]].`, done: R`السكربت بيطبع المسار اللي استخدمه، ولما تحط [[APP_CONFIG]] بيكسب على الباقي، ولما تمسح الملفين بيطبع «مفيش config» ويخرج بـ ٢، و [[~]] جوه [[APP_CONFIG]] بتتفك بـ [[expanduser()]].` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** اطبع [[Path.home()]] و [[os.environ.get("APPDATA")]] و [[os.environ.get("XDG_CONFIG_HOME")]] على ويندوز وفي [[python:3.12-slim]]. فين المفروض تحفظ إعدادات أداتك على كل نظام؟`, done: R`على ويندوز [[APPDATA]] موجود (فولدر [[AppData\Roaming]]) و [[XDG_CONFIG_HOME]] [[None]]، وعلى لينكس [[APPDATA]] [[None]] و [[XDG_CONFIG_HOME]] غالبًا [[None]] برضه فالـ default [[~/.config]]. وكتبت دالة بترجّع المكان الصح لكل نظام.` },
            { lvl: 'تحدي', t: R`**مسألة:** [[safe_join(base, user_path)]] بترجّع المسار جوه [[base]] أو ترمي [[ValueError]] لو طالع بره، باستخدام [[resolve()]] و [[is_relative_to()]]. جرّبها على [["a/b.txt"]] و [["../x"]] و [["a/../../x"]] و [["/etc/passwd"]].`, done: R`الأولى رجّعت مسار جوه [[base]]، والتلاتة التانيين رموا [[ValueError]] (والمسار المطلق بيكسب على [[base]] في [[/]]، فده أخطرهم)، واختبرتهم بـ pytest و [[parametrize]].` },
          ],
          deep: {
            why: R`أول ما السكربت يتشغّل من cron أو Task Scheduler أو من فولدر تاني، كل المسارات النسبية بتشاور على مكان غلط: cron بيبدأ في الـ home، و Task Scheduler ممكن يبدأ في [[C:\Windows\System32]]. والنتيجة [[FileNotFoundError]] أو، أسوأ، ملفات بتتكتب في مكان محدش بيبص فيه.`,
            how: R`[[__file__]] مسار السكربت زي ما اتكتب في الأمر (ممكن يبقى نسبي). [[resolve()]] بيخليه كامل وبيفك الـ symlinks، فلو عامل لينك للسكربت في [[~/.local/bin]]، [[parent]] هيشاور على الفولدر الحقيقي اللي فيه الـ template.

[[Path.home()]] الـ home على أي نظام ([[/home/sara]] أو [[C:\Users\sara]]). و [[/]] بيبني المسار: [[Path.home() / "notes"]].

[[mkdir(parents=True, exist_ok=True)]] زي [[mkdir -p]]: يعمل الفولدرات اللي فوقه، ومايعترضش لو موجود.

[[f"{datetime.now():%Y-%m-%d}.md"]]: الـ f-string بيقبل شكل التاريخ بعد [[:]]، فاسم الملف بيبقى [[2026-10-01.md]].

الفتح بـ [["a"]] (append) بيضيف في آخر الملف من غير ما يمسح اللي فيه.`,
            when: "أي سكربت بيقرا ملف جنبه (إعدادات، template، بيانات)، أو بيكتب في مكان ثابت، أو هيتجدول.",
            mistakes: R`[[Path("~/notes")]] من غير [[expanduser()]]: Python مش بيفك [[~]]، فـ [[mkdir]] بيعمل فولدر اسمه حرفيًا [[~]] جوه الفولدر الحالي. جربتها فعلًا واتعمل [[./~/notes]]. وخطر تمسحه بـ [[rm -rf ~]] فتمسح الـ home كله، امسحه بـ [[rm -r ./~]]. وتاني غلطة: [[os.chdir]] في نص السكربت عشان «تصلّح» المسارات، فكل مسار نسبي بعدها بيتغير معناه.`
          },
          teach: R`## السكربت ده بيعمل إيه؟

دفتر يوميات صغير: كل مرة تشغّله بكلام، بيضيف سطر بالوقت في ملف اسمه تاريخ النهارده جوه [[~/notes]]. أول مرة في اليوم بيبدأ الملف من [[template.md]] اللي **جنب السكربت**. فيه ٣ أنواع مسارات: جنب السكربت، وفي الـ home، ونسبي. اتشغّل على لينكس ([[docker run --rm python:3.13]] بيوزر اسمه sara) وعلى ويندوز في PowerShell 7 (والـ home اتحوّل لفولدر تجربة عشان ميتعملش حاجة في الـ home الحقيقي).

---

## ١. المسارات التلاتة

~~~python note.py
HERE = Path(__file__).resolve().parent
NOTES = Path.home() / "notes"
template = HERE / "template.md"
~~~

### [[HERE = Path(__file__).resolve().parent]]

من جوه لبرة:

| الحتة | معناها |
|---|---|
| [[__file__]] | متغير جاهز فيه مسار ملف السكربت نفسه |
| [[Path(...)]] | حوّله Path عشان نستخدم دواله |
| [[.resolve()]] | خليه مسار كامل حقيقي: يفك [[..]] والـ symlinks |
| [[.parent]] | الفولدر اللي فوقه، يعني الفولدر اللي فيه السكربت |

الأسماء الكبيرة ([[HERE]] و [[NOTES]]) عرف في Python لثوابت مش هتتغير.

حطيت في [[where.py]] جنب السكربت ٤ سطور: [[Path("template.md").exists()]] و [[Path.cwd()]]، وبعدين [[__file__]] و [[resolve()]] و [[parent]]، وشغّلته من [[/tmp]]:

~~~text الناتج: cd /tmp && python3 ~/scripts/where.py
False /tmp
/home/sara/scripts/where.py
/home/sara/scripts/where.py
/home/sara/scripts
~~~

- [[Path.cwd()]] (**c**urrent **w**orking **d**irectory) طلع [[/tmp]]: الفولدر اللي **انت** واقف فيه. و [[Path("template.md")]] النسبي دوّر هناك فطلع [[False]].
- [[__file__]] طلع المسار الكامل للسكربت، فـ [[parent]] هو [[/home/sara/scripts]] مهما كنت واقف فين.

وليه [[resolve()]] لو [[__file__]] كامل أصلًا؟ عشان الـ symlink. عملت لينك [[~/.local/bin/where]] بيشاور على السكربت وشغّلته (المرة دي كـ root، فالـ home هو [[/root]]):

~~~text الناتج
False /tmp
/root/.local/bin/where
/root/scripts/where.py
/root/scripts
~~~

[[__file__]] كان مسار اللينك، و [[resolve()]] وصل للملف الحقيقي، فـ [[parent]] جاب الفولدر اللي فيه الـ template فعلًا.

### [[NOTES = Path.home() / "notes"]]

[[Path.home()]] فولدر اليوزر على أي نظام ([[/home/sara]] أو [[C:\Users\ali]]). و [[/]] بين Path ونص مش قسمة، ده «ركّب المسار»: [[/home/sara/notes]]. وعلى ويندوز بيستخدم [[\]] لوحده.

---

## ٢. الفولدر والملف

~~~python note.py
NOTES.mkdir(parents=True, exist_ok=True)
today = NOTES / f"{datetime.now():%Y-%m-%d}.md"
~~~

- [[mkdir]] يعمل الفولدر. [[parents=True]] يعمل اللي فوقه لو ناقص، و [[exist_ok=True]] مايعترضش لو موجود. زي [[mkdir -p]].
- [[datetime.now()]] الوقت دلوقتي. وبعد [[:]] في الـ f-string شكل التاريخ: [[%Y-%m-%d]] = [[2026-10-06]]. فالملف [[notes/2026-10-06.md]].

---

## ٣. أول مرة في اليوم

~~~python note.py
if not today.exists():
    header = template.read_text(encoding="utf-8") if template.exists() else "# Notes\n"
    today.write_text(header, encoding="utf-8")
~~~

لو ملف النهارده مش موجود: اقرا الـ template لو موجود، غير كده عنوان افتراضي، واكتبه في الملف الجديد. [[write_text]] بيعمل الملف ويكتب فيه مرة واحدة.

---

## ٤. ضيف السطر

~~~python note.py
text = " ".join(sys.argv[1:]) or "(empty)"
with today.open("a", encoding="utf-8") as f:
    f.write(f"- {datetime.now():%H:%M} {text}\n")
print(f"{today} ({len(today.read_text(encoding='utf-8').splitlines())} lines)")
~~~

- [[" ".join(sys.argv[1:])]]: الكلمات اللي بعد اسم السكربت متوصّلة بمسافة، فتكتب من غير quotes. ولو مفيش كلام: [["(empty)"]].
- [[open("a")]]: **a**ppend، اكتب في الآخر من غير ما تمسح. و [[\n]] سطر جديد لازم بإيدك.
- [[%H:%M]] الساعة والدقيقة.
- السطر الأخير: [[splitlines()]] بيقسّم النص لسطور، و [[len]] عددهم.

---

## ٥. التشغيل من ٣ أماكن

~~~text الناتج
cd ~/scripts && python3 note.py خلصت درس pathlib  →  /home/sara/notes/2026-10-06.md (3 lines)
cd /tmp && python3 ~/scripts/note.py from /tmp     →  /home/sara/notes/2026-10-06.md (4 lines)
python3 ~/scripts/note.py                          →  /home/sara/notes/2026-10-06.md (5 lines)
~~~

~~~text ~/notes/2026-10-06.md
# يوميات

- 17:58 خلصت درس pathlib
- 17:58 from /tmp
- 17:58 (empty)
~~~

نفس الملف في التلاتة، والـ template اتقرا صح حتى من [[/tmp]]. (3 lines في الأول: العنوان، والسطر الفاضي، وأول ملاحظة.) وعلى ويندوز من [[$env:TEMP]] نفس الكلام: [[...\home\notes\2026-10-06.md (4 lines)]]، والعربي سليم.

---

## ٦. [[~]] و [[expanduser()]]

~~~text الناتج: print(Path.home(), Path("~/notes"), Path("~/notes").expanduser())
/home/sara ~/notes /home/sara/notes
~~~

Python مش بيفك [[~]] لوحده، دي شغلة الشيل. فلو المسار جاي من config أو من input، اعمله [[expanduser()]].

---

## الخلاصة

| عايز | استخدم |
|---|---|
| ملف جنب السكربت | [[Path(__file__).resolve().parent / "name"]] |
| ملف في فولدر اليوزر | [[Path.home() / "name"]] |
| مسار من المستخدم فيه [[~]] | [[Path(x).expanduser()]] |
| الفولدر اللي واقف فيه دلوقتي | [[Path.cwd()]]، ومش مضمون في cron |

- المسار النسبي نسبةً لـ [[cwd]]، مش لمكان السكربت.`,
          lines: [
            R`[[sys]] عشان [[sys.argv]]: الكلام اللي اتكتب بعد اسم السكربت هو اللي هيتكتب في النوتة.`,
            R`[[datetime]] عشان الوقت دلوقتي: التاريخ في اسم ملف اليوم، والساعة قدام كل سطر.`,
            R`[[Path]] عشان المسارات: [[/]] بتلزق أجزاء المسار بالفاصل الصح على أي نظام، و [[.exists()]] و [[.read_text()]] و [[.open()]] على الملفات.`,
            R`[[__file__]] مسار السكربت نفسه، و [[.resolve()]] بيحوّله لمسار كامل، و [[.parent]] الفولدر اللي هو فيه. كده الملفات اللي جنب السكربت تتلاقي مهما شغّلته منين؛ لو كتبت [[Path("template.md")]] لوحده هيدوّر في الفولدر اللي انت واقف فيه مش جنب السكربت.`,
            R`[[Path.home()]] فولدر اليوزر ([[/home/sara]] أو [[C:\Users\Sara]])، وجواه [[notes]]. بيشتغل على أي نظام من غير ما تكتب المسار بإيدك، وبيفضل نفس المكان مهما شغّلت السكربت منين.`,
            R`مسار ملف الـ template اللي جنب السكربت. ده مسار بس: لسه محدش قرا الملف ولا اتأكد إنه موجود.`,
            R`بيعمل فولدر [[notes]] لو مش موجود. [[parents=True]] بيعمل أي فولدر ناقص في السكة، و [[exist_ok=True]] بيمنع [[FileExistsError]] لو الفولدر موجود من قبل، فالسطر آمن تشغّله كل مرة.`,
            R`اسم ملف النهارده من التاريخ: [[:%Y-%m-%d]] جوه الـ f-string بيطبع التاريخ بالشكل ده، زي [[notes/2026-10-01.md]]. الشكل ده بيترتب أبجديًا بنفس الترتيب الزمني.`,
            R`لو ملف النهارده لسه متعملش يبقى دي أول نوتة النهارده، فلازم نعمله بالعنوان الأول. المرات اللي بعد كده بنضيف بس.`,
            R`لو الـ template موجود جنب السكربت اقرا محتواه، وإلا استخدم عنوان بسيط [[# Notes]]. كده السكربت ميقعش لو حد مسح الـ template.`,
            R`[[write_text]] بيعمل الملف ويكتب فيه العنوان. و [[encoding="utf-8"]] عشان العربي يتكتب صح على ويندوز كمان.`,
            R`كل الـ arguments بعد اسم السكربت متلزقة بمسافة، فـ [[note.py buy milk]] تبقى [["buy milk"]] من غير علامات تنصيص. ولو مفيش كلام، [[or]] بتحط [["(empty)"]] لأن النص الفاضي بيتحسب False.`,
            R`[["a"]] (append) بيفتح الملف ويكتب في آخره من غير ما يمسح القديم. لو استخدمت [["w"]] بالغلط، كل نوتة هتمسح اللي قبلها.`,
            R`بيكتب سطر markdown: شرطة، والساعة والدقيقة ([[%H:%M]])، والكلام، و [[\n]] في الآخر لأن [[write]] مبيحطش سطر جديد لوحده.`,
            R`بيطبع مسار الملف وعدد سطوره عشان تتأكد إن الكتابة حصلت، و [[splitlines()]] بيقسم النص لسطور. علامات التنصيص المفردة جوه الـ f-string عشان متقفلش المزدوجة اللي برّه.`
          ],
          sol: R`شغّلته بـ HOME مؤقت. المرة الأولى من جوه الفولدر: [[.../notes/2026-10-01.md (3 lines)]]، والتانية من [[/tmp]] بالمسار الكامل: [[(4 lines)]]، والاتنين في نفس الملف:

[[# يوميات]]
(سطر فاضي)
[[- 16:13 خلصت درس pathlib]]
[[- 16:13 from /tmp]]

يعني الـ template اتقرا صح حتى من [[/tmp]] لأن [[HERE]] مبني من [[__file__]].

والسكربت التاني من [[/tmp]] طبع [[False /tmp]]: [[Path("template.md")]] دوّر في [[/tmp]] مش جنب السكربت. وده نفس اللي هيحصل في cron.

وجربته على ويندوز كمان، من جوه الفولدر ومن [[$env:TEMP]]: نفس النتيجة، والملف اتعمل في [[C:\Users\...\notes\2026-10-02.md]] بالعربي سليم.`
        },
        {
          cmd: "glob و rglob",
          title: "لف على ملفات فولدر واختار اللي محتاجه",
          desc: R`تلات طرق تلف بيهم على فولدر:

[[folder.iterdir()]] كل اللي جوه الفولدر مباشرة (ملفات وفولدرات).
[[folder.glob("*.md")]] اللي اسمه ماشي على pattern في الفولدر ده بس.
[[folder.rglob("*.md")]] نفس الـ pattern في الفولدر وكل اللي تحته.

ومن أي Path تاخد [[name]] و [[stem]] و [[suffix]] و [[parent]]، ومن [[stat()]] الحجم ووقت التعديل. ده أساس أي سكربت بيرتّب أو ينضّف أو يعد.`,
          example: R`import sys
from collections import Counter
from pathlib import Path
root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").expanduser()
files = [p for p in root.rglob("*") if p.is_file() and ".git" not in p.parts]
by_ext = Counter(p.suffix.lower() or "(none)" for p in files)
for ext, n in by_ext.most_common(4):
    print(f"{ext:<8}{n:>4}")
biggest = sorted(files, key=lambda p: p.stat().st_size, reverse=True)[:3]
for p in biggest:
    print(f"{p.stat().st_size:>9,}  {p.relative_to(root)}")
print(sorted(p.name for p in root.glob("*.md")))
print(sorted(p.name for p in root.rglob("*.md")))
print(sorted(p.name for p in root.iterdir()))
p = root / "img" / "x.PNG"
print(p.name, p.stem, p.suffix, p.parent.name, p.suffix.lower() == ".png")`,
          try: R`اعمل مشروع تجربة: [[mkdir -p proj/src proj/docs proj/img proj/.git]] و [[touch proj/src/a.py proj/src/b.py proj/src/c.py proj/docs/README.md proj/NOTES.md proj/img/x.PNG proj/img/y.png proj/img/z.jpg proj/Makefile]] وشغّل السكربت عليه. وبعدين اكتب سكربت يطبع الملفات اللي اتعدلت في آخر 24 ساعة بس، من غير ما يدخل [[.git]] و [[node_modules]] و [[.venv]] أصلًا.

على ويندوز PowerShell: [[mkdir proj/src, proj/docs, proj/img, proj/.git]]، و [[New-Item]] بنفس أسماء الملفات مفصولة بفواصل بدل touch، وبدل [[touch -d "3 days ago" f]]: [[(Get-Item f).LastWriteTime = (Get-Date).AddDays(-3)]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في مشروع التجربة اللي في الدرس، توقّع ناتج [[sorted(p.name for p in root.glob("*.md"))]] و [[rglob("*.md")]] و [[glob("**/*.md")]] قبل ما تشغّل.`, done: R`[[['NOTES.md']]] وبعدين [[['NOTES.md', 'README.md']]] مرتين، يعني [[**/]] في [[glob]] هي نفسها [[rglob]].` },
            { lvl: 'سريع', t: R`**قارن:** في فولدر فيه [[x.PNG]] و [[y.png]]، شغّل [[glob("img/*.png")]] على ويندوز وفي [[python:3.12-slim]].`, done: R`ويندوز رجّع الاتنين ولينكس رجّع [[y.png]] بس، لأن الـ default بيمشي مع النظام. وبـ [[case_sensitive=False]] (من 3.12) لينكس رجّع الاتنين، فده اللي تكتبه لما الامتدادات جاية من كاميرا أو ويندوز.` },
            { lvl: 'تطبيق', t: R`**اقرا وتوقّع:** فولدر فيه [[.git]] و [[.hidden]] وملفات عادية. هل [[root.glob("*")]] هيجيب الحاجات اللي بتبدأ بنقطة زي [[ls]]؟`, done: R`آه، جاب [[.git]] و [[.hidden]] مع الباقي، عكس [[ls]] و [[*]] في bash اللي بيخبّوهم. فلازم تستبعدهم بنفسك لو مش عايزهم.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[[p for p in root.rglob("*") if "node_modules" not in p.parts]]] بطيء جدًا على مشروع JavaScript، لأنه بيلف على كل ملف جوه [[node_modules]] وبعدين يرميه. خلّيه ميدخلش الفولدرات دي أصلًا.`, done: R`استخدمت [[Path.walk()]] (من 3.12) أو [[os.walk]] وشلت الأسامي من [[dirnames]] قبل ما يدخلها ([[dirnames[:] = [d for d in dirnames if d not in SKIP]]])، والناتج هو هو والوقت قل.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** اعمل فولدر فيه [[node_modules]] جواه ٢٠٠٠٠ ملف فاضي (بـ loop)، وقيس الطريقتين اللي في التمرين اللي فات بـ [[time.perf_counter()]].`, done: R`كتبت الرقمين ونسبتهم، والـ walk اللي بيقص كان أسرع بفرق كبير، والناتج (عدد الملفات بره [[node_modules]]) متطابق في الاتنين.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** على فولدر [[Downloads]] أو أي فولدر كبير عندك، اطبع أكبر ١٠ ملفات أكبر من ١٠ MB، وكل واحد بحجمه (MB بكسر واحد) وتاريخ آخر تعديل بالشكل [[2026-09-20]]، من غير ما تدخل فولدرات مخفية.`, done: R`الجدول متترتب من الأكبر، والأحجام مطابقة لاللي في File Explorer تقريبًا (هو بيقسم على ١٠٢٤ برضه)، وملف ممنوع تقراه (PermissionError) بيتطبع كتحذير على stderr والسكربت بيكمّل.` },
          ],
          deep: {
            why: "«انقل كل الصور»، «امسح الـ logs القديمة»، «اعد ملفات كل نوع»، «هات أكبر ١٠ ملفات»: كلها بتبدأ بلفة على فولدر واختيار ملفات.",
            how: R`الـ patterns: [[*]] أي حروف، و [[?]] حرف واحد، و [[[0-9] ]] حرف من مجموعة. و [[rglob("*.md")]] هو نفسه [[glob("**/*.md")]].

الترتيب اللي بيطلعوا بيه مش مضمون، فاعمل [[sorted]] لو هتطبع أو تنقل. والتلاتة generators: لو هتنقل أو تمسح جوه نفس الفولدر وانت بتلف، حوّلهم list الأول.

pathlib مش زي الشيل: [[glob("*")]] بيجيب الملفات المخفية كمان ([[.git]] و [[.venv]])، عشان كده [[".git" not in p.parts]]. و [[p.parts]] هي أجزاء المسار كـ tuple.

[[suffix]] آخر امتداد بس: [[a.tar.gz]] امتداده [[.gz]]، و [[suffixes]] بيدّيك [[['.tar', '.gz'] ]]، و [[.bashrc]] امتداده فاضي. و [[Counter]] بيعد (درس «collections» في تاب «Python و FastAPI»).

لفولدرات ضخمة زي node_modules: [[rglob]] بيدخل جوه كل حاجة وبعدين انت بتفلتر، وده بطيء. [[root.walk()]] (من Python 3.12، وقبلها [[os.walk]]) بيدّيك الفولدرات في كل مستوى، ولو شلت منها اسم مش هيدخله أصلًا: [[dirnames[:] = [d for d in dirnames if d not in SKIP] ]].`,
            when: "أي سكربت بيشتغل على مجموعة ملفات.",
            mistakes: R`[[p.suffix == ".jpg"]] فـ [[photo.JPG]] تتنسي: دايمًا [[lower()]]. و [[rglob]] على فولدر فيه node_modules أو .venv فياخد دقايق. و [[iterdir()]] وانت بتنقل ملفات لفولدرات جوه نفس الفولدر من غير [[sorted]] أو list. وعلى لينكس الـ glob حساس لحالة الحروف وعلى ويندوز لأ، فنفس السكربت بيجيب نتايج مختلفة.`
          },
          teach: R`## السكربت ده بيعمل إيه؟

بيعمل «جرد» لفولدر مشروع: كام ملف من كل امتداد، وأكبر ٣ ملفات، وبعدين يقارن التلات طرق اللي بتلف بيهم على فولدر ([[glob]] و [[rglob]] و [[iterdir]])، وفي الآخر يفك اسم ملف لأجزائه. اتشغّل على مشروع التجربة اللي في «جرّب» (ومعاه ملف جوه [[.git]]، وحجم في 3 ملفات بـ [[head -c]]) على لينكس ([[docker run --rm python:3.13]]) وعلى ويندوز في PowerShell 7.

~~~text شكل المشروع
proj/
  .git/config
  Makefile
  NOTES.md
  docs/README.md
  img/x.PNG   (50,000 byte)
  img/y.png
  img/z.jpg   (120,000 byte)
  src/a.py    (3,000 byte)
  src/b.py
  src/c.py
~~~

---

## ١. الفولدر وكل ملفاته

~~~python scan.py
root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").expanduser()
files = [p for p in root.rglob("*") if p.is_file() and ".git" not in p.parts]
~~~

- [[.expanduser()]]: لو المسار فيه [[~]] فكّها (Python مش بيفكها لوحده).
- [[root.rglob("*")]]: كل حاجة في الفولدر **وكل اللي تحته** بأي عمق. **r** = recursive.
- [[p.is_file()]]: ملفات بس، من غير الفولدرات.
- [[p.parts]]: أجزاء المسار كـ tuple: [[Path("proj/img/x.PNG").parts]] = [[('proj', 'img', 'x.PNG')]]. فـ [[".git" not in p.parts]] يعني «مش جوه فولدر اسمه .git». لازم، لأن [[rglob("*")]] بيجيب الملفات المخفية كمان (عكس الشيل).

---

## ٢. العد بـ [[Counter]]

~~~python scan.py
by_ext = Counter(p.suffix.lower() or "(none)" for p in files)
for ext, n in by_ext.most_common(4):
    print(f"{ext:<8}{n:>4}")
~~~

- [[p.suffix]]: الامتداد بالنقطة ([[.PNG]]). و [[.lower()]] عشان [[.PNG]] و [[.png]] يتعدّوا واحد.
- [[or "(none)"]]: ملف زي [[Makefile]] امتداده نص فاضي، فنسمّيه [[(none)]].
- [[Counter(...)]] من [[collections]]: بيعد كل قيمة اتكررت كام مرة.
- [[.most_common(4)]]: أكتر ٤، كل واحد [[(القيمة، العدد)]].

~~~text الناتج
.py        3
.md        2
.png       2
(none)     1
~~~

---

## ٣. أكبر ٣

~~~python scan.py
biggest = sorted(files, key=lambda p: p.stat().st_size, reverse=True)[:3]
for p in biggest:
    print(f"{p.stat().st_size:>9,}  {p.relative_to(root)}")
~~~

- رتّب بالحجم من الأكبر، وخد أول ٣.
- [[:>9,]]: يمين بعرض 9 وفواصل آلاف.
- [[p.relative_to(root)]]: المسار من غير [[proj/]] في أوله.

~~~text الناتج (لينكس)
  120,000  img/z.jpg
   50,000  img/x.PNG
    3,000  src/a.py
~~~

وعلى ويندوز نفس الأرقام بس [[img\z.jpg]].

---

## ٤. التلات طرق جنب بعض

~~~python scan.py
print(sorted(p.name for p in root.glob("*.md")))
print(sorted(p.name for p in root.rglob("*.md")))
print(sorted(p.name for p in root.iterdir()))
~~~

~~~text الناتج
['NOTES.md']
['NOTES.md', 'README.md']
['.git', 'Makefile', 'NOTES.md', 'docs', 'img', 'src']
~~~

| الطريقة | بتدوّر فين | بتجيب إيه |
|---|---|---|
| [[glob("*.md")]] | الفولدر ده بس | اللي ماشي على الـ pattern |
| [[rglob("*.md")]] | الفولدر وكل اللي تحته | اللي ماشي على الـ pattern |
| [[iterdir()]] | الفولدر ده بس | كل حاجة، ملفات وفولدرات، و [[.git]] كمان |

الـ pattern: [[*]] أي عدد حروف، و [[?]] حرف واحد. و [[rglob("*.md")]] هو نفسه [[glob("**/*.md")]] ([[**]] = أي عدد فولدرات)، وجربتها وطلّعت نفس اللستة.

و [[sorted]] ليه؟ لأن الترتيب اللي بيطلعوا بيه حسب النظام ومش مضمون.

### حالة الحروف

[[rglob("*.MD")]] بحروف كبيرة: على لينكس رجّع [[[] ]] (فاضية)، وعلى ويندوز رجّع [[['NOTES.md', 'README.md'] ]]. لينكس بيفرّق بين الكبير والصغير وويندوز لأ.

---

## ٥. أجزاء الاسم

~~~python scan.py
p = root / "img" / "x.PNG"
print(p.name, p.stem, p.suffix, p.parent.name, p.suffix.lower() == ".png")
~~~

~~~text الناتج
x.PNG x .PNG img True
~~~

| الخاصية | القيمة | معناها |
|---|---|---|
| [[name]] | [[x.PNG]] | الاسم كامل |
| [[stem]] | [[x]] | من غير الامتداد |
| [[suffix]] | [[.PNG]] | الامتداد زي ما هو |
| [[parent.name]] | [[img]] | اسم الفولدر اللي فوقه |

و [[suffix]] آخر امتداد بس: [[a.tar.gz]] امتداده [[.gz]]، و [[suffixes]] رجّع [[['.tar', '.gz'] ]]، و [[.bashrc]] امتداده [['']] (النقطة في الأول مش امتداد).

---

## ٦. الحل: آخر 24 ساعة من غير الفولدرات التقيلة

~~~python solCode
SKIP = {".git", "node_modules", ".venv", "__pycache__"}
cutoff = time.time() - 24 * 3600
recent = []
for dirpath, dirnames, filenames in root.walk():
    dirnames[:] = [d for d in dirnames if d not in SKIP]
    for name in filenames:
        p = dirpath / name
        if p.stat().st_mtime >= cutoff:
            recent.append(p)
~~~

- [[{...}]] بأسماء بس = **set**: لستة من غير تكرار، والسؤال [[in]] فيها سريع.
- [[time.time()]]: الوقت دلوقتي بالثواني، و [[24 * 3600]] عدد ثواني اليوم. فـ [[cutoff]] = «من 24 ساعة».
- [[root.walk()]] (من Python 3.12): بيلف فولدر فولدر، ولكل واحد بيدّيك ٣ حاجات: [[dirpath]] مساره، و [[dirnames]] أسماء الفولدرات اللي جواه، و [[filenames]] أسماء الملفات.
- [[dirnames[:] = [...] ]]: ده سر الحل. [[[:] ]] معناها «غيّر محتوى اللستة نفسها» مش «اعمل لستة جديدة»، و [[walk]] بيدخل بعد كده **بس** في الفولدرات اللي فضلت فيها. فـ node_modules مش بيتلف عليه أصلًا، مش بيتلف وبعدين يتفلتر.
- [[st_mtime >= cutoff]]: اتعدّل بعد الحد ده.

ضفت [[node_modules]] و [[.venv]] فيهم ملفات جديدة، وخليت 4 ملفات قديمة بـ [[touch -d "3 days ago"]]:

~~~text الناتج (لينكس)
img/x.PNG
img/z.jpg
NOTES.md
img/y.png
src/a.py
5 files changed in the last 24h
~~~

ولا ملف من node_modules ولا .venv. وعلى ويندوز بـ [[(Get-Item f).LastWriteTime = (Get-Date).AddDays(-3)]] على ملف واحد بس، طلع 8 ملفات من 9، والقديم مش منهم.

---

## الخلاصة

- [[iterdir]] كل اللي جوه مباشرة، و [[glob]] بـ pattern هنا، و [[rglob]] بـ pattern في كل اللي تحته.
- كلهم بيجيبوا المخفي: استبعد [[.git]] بإيدك.
- [[suffix.lower()]] دايمًا، والحروف الكبيرة بتفرق على لينكس بس.
- فولدرات ضخمة؟ [[walk()]] وشيل اللي مش عايزه من [[dirnames]].`,
          lines: [
            R`[[sys]] عشان [[sys.argv]]: الفولدر اللي هنعمل له الإحصائية.`,
            R`[[Counter]] نوع dict مخصوص للعد: تديله عناصر فيعد كل واحد اتكرر كام مرة، ومعاه [[most_common()]] اللي بترتّب من الأكتر. بدل ما تعمل dict وتزوّد فيه بإيدك.`,
            R`[[Path]] عشان [[rglob]] و [[glob]] (البحث بنمط) و [[stat()]] (الحجم) وأجزاء المسار ([[name]] و [[suffix]]).`,
            R`الفولدر من أول argument أو الحالي. [[expanduser()]] بيحوّل [[~]] لفولدر اليوزر؛ مهم لو المسار جه بين علامات تنصيص ([["~/notes"]])، لأن الشيل ساعتها مش بيفكّها وبتوصل للسكربت [[~]] حرفيًا.`,
            R`[[rglob("*")]] بيلف على كل حاجة تحت الفولدر بأي عمق، ملفات وفولدرات. [[is_file()]] بيسيب الملفات بس، و [[p.parts]] أجزاء المسار، فلو [[.git]] واحد منهم يبقى الملف جوه فولدر git ونسيبه، لأن فيه ملفات داخلية كتير هتبوّظ الإحصائية.`,
            R`[[suffix]] الامتداد بالنقطة زي [[.PNG]]، و [[.lower()]] بيخلي [[.PNG]] و [[.png]] امتداد واحد. الملف اللي مالوش امتداد [[suffix]] بتاعه نص فاضي، فـ [[or]] بتحط [["(none)"]]. والـ [[Counter]] بيعد كل امتداد اتكرر كام مرة.`,
            R`[[most_common(4)]] بترجّع أكتر 4 امتدادات كـ list من (الامتداد، العدد) مترتبة من الأكتر، والـ [[for]] بتفك كل واحدة لـ [[ext]] و [[n]].`,
            R`الامتداد شمال في 8 خانات والعدد يمين في 4، فيطلعوا أعمدة تحت بعض.`,
            R`بيرتّب كل الملفات بالحجم ([[st_size]] بالبايت) من الأكبر، والـ slice اللي في الآخر بياخد أول 3 بس، يعني أكبر 3 ملفات.`,
            R`بيلف على أكبر 3 ملفات عشان يطبع كل واحد في سطر.`,
            R`[[:>9,]] الحجم يمين في 9 خانات بفاصلة كل 3 أرقام. و [[relative_to(root)]] بيشيل أول المسار، فيطبع حاجة زي [[img/x.png]] بدل المسار الكامل الطويل.`,
            R`[[glob("*.md")]] بيدوّر في الفولدر ده بس، مش في الفولدرات اللي جواه. و [[sorted]] عشان الترتيب اللي بيرجع من النظام مش مضمون.`,
            R`[[rglob("*.md")]] نفس النمط بس في الفولدر وكل اللي تحته بأي عمق، وهو هو [[glob("**/*.md")]].`,
            R`[[iterdir()]] كل اللي جوه الفولدر مباشرة، ملفات وفولدرات، من غير نمط ومن غير ما ينزل جوه. مفيد لما تحتاج تلف على كل حاجة وتقرر بنفسك.`,
            R`[[/]] بين Path ونصوص بيبني مسار جديد ([[img/x.PNG]]) بالفاصل الصح لكل نظام. ده بيبني المسار بس، مش بيعمل ملف ولا بيتأكد إنه موجود.`,
            R`[[name]] الاسم كامل [[x.PNG]]، و [[stem]] من غير امتداد [[x]]، و [[suffix]] الامتداد [[.PNG]]، و [[parent.name]] اسم الفولدر اللي فوقه [[img]]. والمقارنة الأخيرة بـ [[lower()]] بتطلع [[True]]؛ من غيرها [[.PNG]] مش هيساوي [[.png]].`
          ],
          sol: R`على المشروع ده (وحطيت حجم في a.py و x.PNG و z.jpg):

[[.py        3]] و [[.md        2]] و [[.png       2]] و [[(none)     1]] (الـ Makefile)
[[  120,000  img/z.jpg]] و [[   50,000  img/x.PNG]] و [[    3,000  src/a.py]]
[[['NOTES.md'] ]] من glob، و [[['NOTES.md', 'README.md'] ]] من rglob
[[['.git', 'Makefile', 'NOTES.md', 'docs', 'img', 'src'] ]] من iterdir، لاحظ [[.git]] ظاهر.
[[x.PNG x .PNG img True]]

وحل التمرين تحت بـ [[Path.walk()]]. على نفس المشروع ومعاه [[node_modules]] و [[.venv]] (فيهم ملفات جديدة) وملفات اتعدلت من 3 أيام بـ [[touch -d "3 days ago"]]، طبع الخمسة دول: [[img/x.PNG]] و [[img/z.jpg]] و [[NOTES.md]] و [[img/y.png]] و [[src/a.py]] (مترتبين بوقت التعديل، والملفات اتعملت في نفس الثانية تقريبًا، فالترتيب عندك ممكن يختلف) وبعدين [[5 files changed in the last 24h]]، ومادخلش node_modules ولا .venv خالص. لو عندك Python أقدم من 3.12: [[os.walk(root)]] بنفس الشكل بس [[dirpath]] بيبقى string.

وعلى ويندوز نفس الأرقام، بس المسارات بـ [[\]] ([[img\z.jpg]])، و [[rglob("*.MD")]] لقى [[NOTES.md]] و [[README.md]] لأن ويندوز مش حساس لحالة الحروف، وعلى لينكس نفس السطر رجّع لستة فاضية.`,
          solCode: R`import sys
import time
from pathlib import Path
SKIP = {".git", "node_modules", ".venv", "__pycache__"}
root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").expanduser()
cutoff = time.time() - 24 * 3600
recent = []
for dirpath, dirnames, filenames in root.walk():
    dirnames[:] = [d for d in dirnames if d not in SKIP]
    for name in filenames:
        p = dirpath / name
        if p.stat().st_mtime >= cutoff:
            recent.append(p)
for p in sorted(recent, key=lambda p: p.stat().st_mtime, reverse=True):
    print(p.relative_to(root))
print(f"{len(recent)} files changed in the last 24h")`
        },
        {
          cmd: "open() و encoding=\"utf-8\"",
          title: "اقرا واكتب ملفات نصية والعربي ميبوظش",
          desc: R`[[with open(path, "w", encoding="utf-8") as f:]] بيفتح الملف، و [[with]] بيقفله لوحده حتى لو حصل error. الـ mode: [["r"]] قراية (الافتراضي)، و [["w"]] كتابة بتمسح القديم، و [["a"]] إضافة في الآخر، و [["x"]] كتابة بس لو الملف مش موجود، و [["rb"]] و [["wb"]] للملفات الـ binary.

وأهم حاجة في الدرس: [[encoding="utf-8"]] دايمًا. من غيرها Python بيستخدم encoding الجهاز، وده utf-8 على لينكس وماك، بس على ويندوز بيبقى الـ code page بتاع الجهاز: [[cp1256]] على ويندوز عربي، و [[cp1252]] على ويندوز إنجليزي (وده مبيعرفش يكتب عربي أصلًا). فنفس السكربت يكتب عربي سليم عندك ويطلّع رموز غريبة أو يقع عند زميلك.`,
          example: R`from pathlib import Path
p = Path("ar.txt")
with open(p, "w", encoding="utf-8") as f:
    f.write("السلام عليكم\n")
    f.write("سطر تاني\n")
with open(p, "a", encoding="utf-8") as f:
    print("سطر بـ print", file=f)
with open(p, encoding="utf-8") as f:
    for n, line in enumerate(f, 1):
        print(n, line.rstrip("\n"))
print(p.read_bytes()[:8])
print(p.read_text(encoding="cp1256")[:12])
with open("once.txt", "x", encoding="utf-8") as f:
    f.write("created once\n")`,
          try: R`شغّله مرتين وشوف الفرق. وبعدين جرّب اللي بيحصل لما الناتج يتكتب بـ encoding مش UTF-8 (ده اللي بيحصل على ويندوز لما تعمل redirect لملف): [[PYTHONIOENCODING=cp1252 python3 -c 'print("سلام")']]. في PowerShell: [[$env:PYTHONIOENCODING="cp1252"; python -c "print('سلام')"]] وبعدها [[Remove-Item Env:PYTHONIOENCODING]]. وفي الآخر اعمل ملف فيه BOM زي اللي Notepad و Excel بيعملوه: [[python -c "open('bom.txt','wb').write(b'\xef\xbb\xbfname\n')"]] (نفس السطر شغال في bash و PowerShell) واقراه بـ [[encoding="utf-8"]] وبـ [[encoding="utf-8-sig"]] واطبع [[repr]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** المثال آخره [[open("once.txt", "x", ...)]]. شغّله مرتين. إيه اللي هيحصل في التانية؟`, done: R`التانية وقعت بـ [[FileExistsError: [Errno 17] File exists: 'once.txt']] (نفس الرسالة على ويندوز ولينكس)، وفهمت إن [["x"]] حماية من إنك تكتب فوق ملف موجود.` },
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** كام حرف في [["سلام"]]، وكام byte لما تتكتب UTF-8؟ اطبع [[len("سلام")]] و [[len("سلام".encode("utf-8"))]].`, done: R`٤ حروف و ٨ bytes ([[b'\xd8\xb3\xd9\x84\xd8\xa7\xd9\x85']])، يعني كل حرف عربي ٢ byte. وفهمت ليه حجم الملف مش هو عدد الحروف.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[PYTHONIOENCODING=cp1252 python -c 'print("سلام")']] (في PowerShell [[$env:PYTHONIOENCODING="cp1252"]]). اقرا آخر سطر في الخطأ وصلّحه بطريقتين.`, done: R`[[UnicodeEncodeError: 'charmap' codec can't encode characters in position 0-3: character maps to <undefined>]]، وصلّحته مرة بـ [[PYTHONIOENCODING=utf-8]] ومرة بـ [[python -X utf8]]، وشلت المتغير بعدها.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** ملف من Excel أو Notepad أوله BOM: [[open('bom.txt','wb').write(b'\xef\xbb\xbfname\n')]]. اقرا أول سطر بـ [[utf-8]] وقارنه بـ [["name"]]، وبعدين بـ [[utf-8-sig]].`, done: R`بـ [[utf-8]] السطر طلع [['\ufeffname']] والمقارنة [[False]] (الباج اللي بيخلّي أول عمود في CSV ميتلاقيش)، وبـ [[utf-8-sig]] طلع [['name\n']] والمقارنة صح.` },
            { lvl: 'تطبيق', t: R`**قارن:** اكتب [["a\nb\n"]] لملف مرة عادي ومرة بـ [[newline="\n"]]، واطبع حجم الملفين بـ [[stat().st_size]] على ويندوز ولينكس.`, done: R`ويندوز: ٦ و ٤ (الـ text mode حوّل كل [[\n]] لـ [[\r\n]])، ولينكس: ٤ و ٤. فلو بتكتب سكربت bash أو ملف هيروح لينكس من ويندوز، استخدم [[newline="\n"]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[tail.py N FILE]] بيطبع آخر N سطر من غير ما يحمّل الملف كله في الذاكرة، بـ [[collections.deque(f, maxlen=N)]]، ومعاه [[--encoding]] اختياري.`, done: R`على ملف ١٠٠٠٠٠ سطر بيطبع آخر ٥ سطور زي [[tail -n 5]] بالظبط، والذاكرة مبتكبرش مع حجم الملف، وملف عربي بـ [[cp1256]] بيتقري صح مع [[--encoding cp1256]].` },
          ],
          deep: {
            why: R`أشهر مشكلة في سكربتات بتتعامل مع عربي: ملف بيتفتح فيطلع [[ط§ظ„ط³ظ„ط§ظ…]] بدل «السلام»، أو السكربت يقع بـ [[UnicodeDecodeError]] أو [[UnicodeEncodeError]] على جهاز ويندوز. والسبب دايمًا ملف اتكتب بـ encoding واتقرا بـ encoding تاني.`,
            how: R`الملف على الديسك bytes. الـ encoding هو اللي بيحوّل الحروف لـ bytes وبالعكس، و utf-8 بيكتب الحرف العربي في 2 bytes ([[b'\xd8\xa7\xd9\x84...']] في المثال).

لو قريت bytes الـ utf-8 بـ [[cp1256]] (encoding ويندوز العربي القديم) مفيش error، بس كل حرف بيتقري حرفين غلط: [[ط§ظ„ط³ظ„ط§ظ…]]. لو شفت الشكل ده في أي مكان، اعرف إن utf-8 اتقرا كـ cp1256.

الافتراضي من غير encoding هو [[locale.getpreferredencoding()]]. والحلول على ويندوز: اكتب encoding في كل open، أو شغّل بـ [[python -X utf8]]، أو اعمل متغير البيئة [[PYTHONUTF8=1]]. و PEP 686 بيخلي UTF-8 mode هو الافتراضي من Python 3.15 (اتأكدت على 3.15 RC: [[sys.flags.utf8_mode]] بقى 1 لوحده، وعلى 3.13 كان 0)، بس النسخة اللي على أجهزة الناس غالبًا أقدم، فاكتبها.

ولو ويندوز عندك مفعّل فيه «Beta: Use Unicode UTF-8 for worldwide language support» من إعدادات اللغة، الافتراضي بيبقى UTF-8 من غير حاجة. جهازي كده: [[python -X utf8=0 -c "import locale; print(locale.getencoding())"]] طبع [[cp65001]] (يعني UTF-8). متعتمدش على ده برضه: جهاز زميلك غالبًا مش كده.

[[utf-8-sig]]: Notepad القديم و Excel بيحطوا 3 bytes في أول الملف (BOM). [[utf-8]] بيقراهم حرف [[\ufeff]] فأول كلمة في الملف تبقى [['\ufeffname']] مش [['name']]، و [[utf-8-sig]] بيشيلهم.

[[errors="replace"]] بيحط [[�]] مكان أي byte مش مفهوم بدل ما يقع، مفيد لـ logs ملخبطة.

وضع النص بيحوّل [[\r\n]] لـ [[\n]] وانت بتقرا، وعلى ويندوز بيكتب [[\n]] كـ [[\r\n]]. والملفات الكبيرة: لف على [[f]] سطر سطر زي المثال بدل [[read()]].`,
            when: "كل open وكل read_text و write_text. مفيش استثناء.",
            mistakes: R`[["w"]] على ملف موجود بيمسح محتواه من غير ما يسأل، فلو قصدك تضيف استخدم [["a"]]، ولو مش عايز تدوس على حاجة استخدم [["x"]]. و [[f.write]] مش بيحط سطر جديد لوحده. وتقرا ملف 2GB بـ [[read_text()]] فالذاكرة تخلص. ومتنساش إن [[print]] ليه encoding هو كمان: على ويندوز الكونسول نفسه UTF-8، بس لما تعمل [[python script.py > out.txt]] الناتج بيتكتب بالـ code page بتاع الجهاز، فسكربت بيطبع عربي ممكن يقع بـ UnicodeEncodeError (زي اللي في «جرّب»). الحل [[PYTHONUTF8=1]] أو [[python -X utf8]].`
          },
          teach: R`## السكربت ده بيعمل إيه؟

بيكتب ملف فيه عربي، ويضيف عليه، ويقراه سطر سطر، وبعدين يوريك الملف «من جوه» (bytes)، ويوريك شكل الغلطة المشهورة لما ملف UTF-8 يتقري بـ encoding غلط، وفي الآخر يجرّب mode بيرفض يكتب فوق ملف موجود. اتشغّل مرتين على لينكس ([[docker run --rm python:3.13]]) وعلى ويندوز في PowerShell 7 (Python 3.14)، والناتج واحد.

---

## ١. اكتب: [["w"]]

~~~python op.py
from pathlib import Path
p = Path("ar.txt")
with open(p, "w", encoding="utf-8") as f:
    f.write("السلام عليكم\n")
    f.write("سطر تاني\n")
~~~

| الحتة | معناها |
|---|---|
| [[open(p, "w", ...)]] | افتح الملف. التاني هو الـ **mode**: [["w"]] = write. لو الملف مش موجود يتعمل، ولو موجود **يتمسح محتواه** |
| [[encoding="utf-8"]] | حوّل الحروف لـ bytes بطريقة UTF-8 |
| [[with ... as f:]] | سمّي الملف المفتوح [[f]]، واقفله أول ما البلوك يخلص حتى لو حصل error |
| [[f.write(...)]] | اكتب النص زي ما هو. مش بيزوّد سطر جديد، عشان كده [[\n]] بإيدك |

---

## ٢. ضيف: [["a"]]

~~~python op.py
with open(p, "a", encoding="utf-8") as f:
    print("سطر بـ print", file=f)
~~~

[["a"]] = append: اكتب في **الآخر** من غير ما تمسح. و [[print(..., file=f)]] بيكتب في الملف بدل الشاشة، وبيزوّد [[\n]] لوحده.

---

## ٣. اقرا سطر سطر

~~~python op.py
with open(p, encoding="utf-8") as f:
    for n, line in enumerate(f, 1):
        print(n, line.rstrip("\n"))
~~~

- من غير mode = [["r"]] (قراية).
- [[for line in f]]: الملف المفتوح بيتلف عليه سطر سطر، من غير ما يتحمّل كله في الذاكرة.
- [[enumerate(f, 1)]]: بيدّي كل عنصر ومعاه رقم، يبدأ من 1. جربت [[list(enumerate(["a","b"], 1))]] وطلع [[[(1, 'a'), (2, 'b')] ]].
- [[line.rstrip("\n")]]: كل سطر جاي ومعاه [[\n]] في آخره، و [[rstrip]] (**r**ight strip) بيشيله من اليمين، عشان print متطبعش سطر فاضي زيادة.

~~~text الناتج
1 السلام عليكم
2 سطر تاني
3 سطر بـ print
~~~

---

## ٤. الملف من جوه: bytes

~~~python op.py
print(p.read_bytes()[:8])
~~~

[[read_bytes()]] بيقرا الملف من غير أي encoding، و [[[:8] ]] أول 8 bytes:

~~~text الناتج
b'\xd8\xa7\xd9\x84\xd8\xb3\xd9\x84'
~~~

[[b'...']] يعني bytes، و [[\xd8]] byte واحد مكتوب بالـ hex. الـ 8 دول هم أول ٤ حروف بس ([[السل]]): UTF-8 بيكتب كل حرف عربي في **2 bytes**. [[ا]] = [[\xd8\xa7]]، و [[ل]] = [[\xd9\x84]]. عشان كده [[len("السلام".encode())]] طلع 12 مش 6.

والملف كله على لينكس 58 byte، وعلى ويندوز 61. الفرق 3 = عدد السطور: في وضع النص ويندوز بيكتب كل [[\n]] كـ [[\r\n]] (شفت الـ bytes [[13 10]] في آخر أول سطر)، ولما تقرا بيرجّعها [[\n]].

---

## ٥. نفس الـ bytes بـ encoding غلط

~~~python op.py
print(p.read_text(encoding="cp1256")[:12])
~~~

[[cp1256]] الـ encoding القديم بتاع ويندوز العربي. هو بيعتبر كل byte حرف لوحده، فكل حرف عربي (2 bytes) بيطلع حرفين غلط:

~~~text الناتج
ط§ظ„ط³ظ„ط§ظ…
~~~

مفيش error، وده الخطير. لو شفت الشكل ده ([[ط§ظ„]]...) في أي مكان، اعرف على طول: **ملف UTF-8 اتقرا كـ cp1256**.

---

## ٦. [["x"]]: اعمل بس لو مش موجود

~~~python op.py
with open("once.txt", "x", encoding="utf-8") as f:
    f.write("created once\n")
~~~

أول تشغيل عمل الملف. التاني وقع:

~~~text الناتج (آخر سطر)
FileExistsError: [Errno 17] File exists: 'once.txt'
~~~

ولاحظ إن [[ar.txt]] فضل ٣ سطور مش ٦ (طلع [[3 ar.txt]] من [[wc -l]])، لأن [["w"]] مسحه في أول كل تشغيل.

| الـ mode | الملف مش موجود | الملف موجود |
|---|---|---|
| [["r"]] | [[FileNotFoundError]] | يقرا |
| [["w"]] | يعمله | **يمسحه** ويكتب |
| [["a"]] | يعمله | يكتب في الآخر |
| [["x"]] | يعمله | [[FileExistsError]] |
| [["rb"]] / [["wb"]] | زي r و w بس bytes من غير encoding | |

---

## ٧. اللي في «جرّب»

### الطباعة بـ encoding مش UTF-8

[[PYTHONIOENCODING]] متغير بيئة بيحدد encoding الـ print. بـ [[cp1252]] (ويندوز الإنجليزي، ومفيهوش حروف عربي أصلًا):

~~~text الناتج (لينكس و PowerShell 7)
UnicodeEncodeError: 'charmap' codec can't encode characters in position 0-3: character maps to <undefined>
~~~

[[position 0-3]] هي الأربع حروف بتوع «سلام».

### الـ BOM

~~~text الناتج
encoding="utf-8"      →  '\ufeffname\n'
encoding="utf-8-sig"  →  'name\n'
~~~

الـ 3 bytes [[\xef\xbb\xbf]] (اسمهم BOM) Notepad القديم و Excel بيحطوهم في أول الملف. [[utf-8]] بيقراهم حرف خفي [[\ufeff]] لازق في أول كلمة، و [[utf-8-sig]] بيشيلهم.

### الـ encoding الافتراضي على الجهاز ده

[[python -c "import locale; print(locale.getencoding())"]] على ويندوز ده طلع [[cp65001]] (يعني UTF-8) لأن إعداد «Beta: Use Unicode UTF-8» مفعّل. على أغلب أجهزة ويندوز التانية هيطلع [[cp1256]] أو [[cp1252]]. عشان كده اكتب [[encoding="utf-8"]] دايمًا ومتعتمدش على الجهاز.

---

## الخلاصة

- الملف bytes، والـ encoding هو اللي بيحوّل. اكتب [[encoding="utf-8"]] في **كل** open و read_text و write_text.
- [[ط§ظ„]] = UTF-8 اتقرا بـ cp1256. و [[\ufeff]] في أول كلمة = BOM، استخدم [[utf-8-sig]].
- [["w"]] بيمسح، و [["a"]] بيضيف، و [["x"]] بيحمي.`,
          lines: [
            R`[[Path]] عشان نعمل مسار الملف مرة واحدة ونستخدمه مع [[open()]] و [[read_bytes()]] و [[read_text()]]. و [[open()]] بتقبل Path أو نص عادي.`,
            R`مسار ملف [[ar.txt]] في الفولدر الحالي. ده لسه مسار بس، والملف بيتعمل في السطر اللي بعده.`,
            R`[["w"]] بيفتح للكتابة: بيعمل الملف لو مش موجود، ولو موجود **بيمسح محتواه** الأول. و [[encoding="utf-8"]] عشان العربي يتكتب UTF-8 على أي نظام، و [[with]] بيقفل الملف لوحده لما البلوك يخلص.`,
            R`[[write]] بيكتب النص زي ما هو ومبيحطش سطر جديد لوحده زي [[print]]، فلازم [[\n]] بإيدك في الآخر.`,
            R`سطر تاني بنفس الطريقة. من غير [[\n]] في السطر اللي فوقه، السطرين كانوا هيلزقوا في سطر واحد.`,
            R`[["a"]] (append) بيفتح ويكتب في آخر الملف من غير ما يمسح اللي فيه. ده اللي تستخدمه للوجات وأي ملف بتزوّد عليه.`,
            R`[[print]] بـ [[file=f]] بتكتب في الملف بدل الشاشة، وبتحط [[\n]] لوحدها في الآخر. مريحة لو عايز تكتب كذا قيمة بمسافات بينهم.`,
            R`من غير mode يبقى [["r"]] (قراية)، والملف لازم يكون موجود وإلا [[FileNotFoundError]]. و [[encoding="utf-8"]] لازمة هنا كمان: لازم تقرا بنفس الـ encoding اللي كتبت بيه.`,
            R`اللف على الـ file object بيدّيك سطر سطر من غير ما يحمّل الملف كله. و [[enumerate(f, 1)]] بيدّي مع كل سطر رقمه، ويبدأ العد من 1 بدل 0.`,
            R`كل سطر بيوصل ومعاه [[\n]] في آخره، و [[print]] بتحط [[\n]] كمان، فمن غير [[rstrip]] هيطلع سطر فاضي بين كل سطرين.`,
            R`[[read_bytes()]] بيقرا الملف bytes زي ما هو على الديسك من غير أي encoding. أول 8 bytes بتطلع [[\xd8\xa7\xd9\x84...]]: كل حرف عربي بايتين في UTF-8، فالـ 8 bytes دول 4 حروف بس.`,
            R`بيقرا نفس الـ bytes كأنها cp1256 (الـ encoding القديم بتاع ويندوز العربي)، فيطلع كلام ملخبط زي [[ط§ظ„ط³]] بدل «السلام». ده اللي بيحصل لما ملف UTF-8 يتقري بـ encoding غلط، ومن غير أي error ينبّهك.`,
            R`[["x"]] (exclusive) بيعمل الملف بس لو مش موجود، ولو موجود بيرمي [[FileExistsError]] بدل ما يمسحه زي [["w"]]. مفيد لملف مينفعش يتكتب فوقه بالغلط.`,
            R`بيكتب في الملف الجديد. لو شغّلت المثال تاني، السطر اللي فوقه هيقع بـ [[FileExistsError]] ومش هيوصل هنا.`
          ],
          sol: R`أول مرة (نفس الناتج بالظبط على أوبونتو وعلى ويندوز بـ Python 3.14):

[[1 السلام عليكم]] و [[2 سطر تاني]] و [[3 سطر بـ print]]
[[b'\xd8\xa7\xd9\x84\xd8\xb3\xd9\x84']]
[[ط§ظ„ط³ظ„ط§ظ…]]

تاني مرة بيطبع نفس الكلام وبعدين يقع: [[FileExistsError: [Errno 17] File exists: 'once.txt']]. ده بالظبط فايدة [["x"]]. (و ar.txt رجع 3 سطور مش 6، لأن [["w"]] مسحه في الأول.)

[[PYTHONIOENCODING=cp1252]]: [[UnicodeEncodeError: 'charmap' codec can't encode characters in position 0-3: character maps to <undefined>]]. وده نفس اللي بيحصل لو كتبت عربي بـ [[write_text(..., encoding="cp1252")]].

والـ BOM: [[utf-8]] رجّع [['\ufeffname\n']] و [[utf-8-sig]] رجّع [['name\n']]. لو قريت CSV جاي من Excel بـ utf-8 بس، أول عمود هيبقى اسمه [['\ufeffname']] و [[row["name"] ]] هيطلع KeyError.`
        },
        {
          cmd: "shutil copy و move و rmtree",
          title: "انسخ وانقل وامسح فولدرات من غير كوارث",
          desc: R`[[shutil]] للعمليات اللي pathlib مبيعملهاش: [[copy2]] ينسخ ملف ومعاه وقت التعديل، و [[copytree]] ينسخ فولدر كامل (و [[ignore_patterns]] يستبعد حاجات)، و [[move]] ينقل ملف أو فولدر، و [[rmtree]] يمسح فولدر بكل اللي جواه.

[[rmtree]] مفيهوش سلة محذوفات ولا سؤال. فأي سكربت بيمسح لازم يتأكد إن المسار جوه المكان المسموح، قبل ما يمسح.`,
          example: R`import shutil
import sys
from pathlib import Path
src = Path("project")
shutil.copy2(src / "app.py", src / "app.py.bak")
shutil.copytree(src, "backup/project", dirs_exist_ok=True, ignore=shutil.ignore_patterns(".venv", "__pycache__", "*.bak"))
shutil.move(src / "app.py.bak", "backup/app.py.bak")
print(sorted(str(p) for p in Path("backup").rglob("*")))
def safe_rmtree(target: Path, base: Path) -> None:
    target, base = target.resolve(), base.resolve()
    if target == base or base not in target.parents:
        sys.exit(f"refusing to delete {target}: not inside {base}")
    shutil.rmtree(target)
    print("deleted", target.relative_to(base.parent))
safe_rmtree(Path("backup/project"), Path("backup"))
print(f"{shutil.disk_usage('.').free / 2**30:.1f} GB free")
safe_rmtree(Path("backup/../.."), Path("backup"))`,
          try: R`جهّز: [[mkdir -p project/__pycache__ project/.venv/lib && echo 'print(1)' > project/app.py]] (في PowerShell: [[mkdir project/__pycache__, project/.venv/lib]] وبعدين [['print(1)' | Set-Content project/app.py]]). شغّل السكربت. وبعدين اكتب [[echo NEW > project/app.py]] وشغّله تاني وبص على [[backup/app.py.bak]]. وجرّب في Python: [[Path("")]] بيطلع إيه، و [[Path("").resolve()]].`,
          flag: "script danger",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** آخر سطر في المثال [[safe_rmtree(Path("backup/../.."), Path("backup"))]]. هيمسح حاجة؟ هيطبع إيه والـ exit code كام؟`, done: R`مسحش حاجة: طبع [[refusing to delete ...: not inside ...]] على stderr وخرج بـ ١ (من [[sys.exit("...")]])، لأن [[resolve()]] فكّت [[..]] وطلع المسار بره [[backup]].` },
            { lvl: 'سريع', t: R`**اشرحها:** [[shutil.rmtree(Path(sys.argv[1] if len(sys.argv) > 1 else ""))]]. إيه اللي هيتمسح لو حد شغّل السكربت من غير argument؟ اكتب ٣ سطور لزميلك.`, done: R`كتبت إن [[Path("")]] هو [[.]] يعني الفولدر الحالي كله، فالسكربت هيمسح الفولدر اللي انت واقف فيه، وإن الحل إن المسار يبقى مطلوب، ويتعمله [[resolve()]] ويتفحص إنه جوه مكان مسموح قبل المسح.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** [[shutil.copytree("project", "backup/project")]] اشتغل أول مرة، وتاني مرة وقع. اقرا الخطأ على ويندوز وعلى لينكس وصلّحه.`, done: R`ويندوز: [[FileExistsError: [WinError 183] Cannot create a file when that file already exists: 'backup/project']]، ولينكس: [[FileExistsError: [Errno 17] File exists: 'backup/project']]. وصلّحته بـ [[dirs_exist_ok=True]]، والتشغيل التالت عدّى.` },
            { lvl: 'تطبيق', t: R`**قارن:** انسخ نفس الملف بـ [[shutil.copy]] وبـ [[shutil.copy2]] بعد ما يعدّي ثانية، وقارن [[st_mtime]] بتاع كل نسخة بالأصل.`, done: R`[[copy]] طلّع [[False]] (وقت النسخ) و [[copy2]] طلّع [[True]] (نفس وقت الأصل). فالباك أب بـ [[copy2]] عشان أي أداة بتقارن بالوقت متفتكرش كل حاجة اتغيّرت.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[archive.py FOLDER]] بيعمل zip باسم فيه التاريخ بـ [[shutil.make_archive]] من غير [[.venv]] و [[__pycache__]]، وبعدين يفكه في فولدر مؤقت بـ [[shutil.unpack_archive]] ويتأكد إن عدد الملفات هو هو.`, done: R`[[python -m zipfile -l]] على الملف مفيهوش [[.venv]]، والسكربت بيطبع «اتأكدت: N ملف» والعدد مطابق، ولو شغّلته مرتين في نفس اليوم مبيدوسش على الأول (بيزوّد رقم).` },
            { lvl: 'تحدي', t: R`**صلّح الكود البايظ:** على ويندوز اعمل فولدر فيه ملف read-only ([[os.chmod(f, stat.S_IREAD)]]) وامسحه بـ [[shutil.rmtree]]. وبعدين جرّب نفس الحاجة في [[python:3.12-slim]].`, done: R`ويندوز وقع بـ [[PermissionError: [WinError 5] Access is denied]] ولينكس مسحه عادي (المسح هناك بصلاحية الفولدر مش الملف). وصلّحتها بـ [[onexc=]] (من 3.12) بدالة بتعمل [[os.chmod(path, stat.S_IWRITE)]] وتعيد المحاولة، والفولدر اتمسح.` },
          ],
          deep: {
            why: "سكربت backup أو تنضيف فيه rmtree على متغير غلط ممكن يمسح مشروعك أو الـ home كله في ثانية، ومفيش undo. الحماية لازم تبقى في الكود نفسه، مش في إنك «هتاخد بالك».",
            how: R`[[copy2]] زي [[cp -p]]: المحتوى ووقت التعديل والصلاحيات. و [[copy]] المحتوى والصلاحيات بس. لو الهدف فولدر، الملف بيتنسخ جواه.

[[copytree(src, dst)]] بيرفض لو dst موجود، إلا مع [[dirs_exist_ok=True]] (بيكتب فوق الملفات اللي بنفس الاسم). و [[ignore_patterns]] بأسماء أو patterns.

[[move]]: لو نفس الـ disk بيعمل rename سريع، ولو disk تاني بينسخ ويمسح. ولو الهدف ملف موجود بيكتب فوقه من غير ما يسأل، وده اللي هتشوفه في التمرين.

[[safe_rmtree]]: [[resolve()]] الأول عشان [[..]] والـ symlinks يتفكوا ونقارن المسار الحقيقي. وبعدين [[base in target.parents]] يعني الهدف جوه base فعلًا، و [[target == base]] يمنع مسح base نفسه. [[backup/../..]] شكلها جوه backup بس هي فعلًا فوقه بفولدرين.

[[rmtree]] على ويندوز بيقع على ملفات read-only (زي اللي جوه [[.git/objects]]) بـ [[PermissionError]]، والحل [[onexc]] (Python 3.12+) تشيل read-only وتجرّب تاني. ولو عايز سلة محذوفات بجد: مكتبة [[send2trash]].

[[disk_usage]] بيرجّع total و used و free بالبايت، مفيد تتأكد إن فيه مساحة قبل backup كبير.`,
            when: "backup وتنضيف ونقل مشاريع. وأي rmtree، من غير استثناء، يبقى وراه فحص زي safe_rmtree ووضع dry-run.",
            mistakes: R`[[shutil.rmtree(Path(folder))]] و [[folder]] طلع فاضي: [[Path("")]] هو [[.]]، يعني الفولدر الحالي كله. ومسار جاي من config أو argument من غير فحص. و [[move]] فوق ملف موجود. و [[copytree]] لفولدر جوه نفسه (backup جوه project) فيلف لحد ما المساحة تخلص.`
          },
          teach: R`## السكربت ده بيعمل إيه؟

بيعمل backup صغير لفولدر [[project]]: ينسخ ملف، وينسخ الفولدر كله من غير الحاجات اللي ملهاش لازمة، وينقل ملف، وبعدين يمسح فولدر **بعد ما يتأكد إنه في المكان المسموح**، وفي الآخر يحاول يمسح مسار بره المسموح فيرفض. اتشغّل في فولدر [[lab]] جواه [[project/app.py]] و [[project/__pycache__]] و [[project/.venv/lib]]، على لينكس ([[docker run --rm python:3.13]]) وعلى ويندوز في PowerShell 7.

---

## ١. [[shutil.copy2]]: انسخ ملف

~~~python sh.py
src = Path("project")
shutil.copy2(src / "app.py", src / "app.py.bak")
~~~

[[shutil]] من **shell utilities**: العمليات اللي بتعملها في الشيل بـ cp و mv و rm. و [[copy2]] بينسخ المحتوى **ووقت التعديل** والصلاحيات. خليت [[app.py]] تاريخه [[2026-09-01 12:00]]، والنسخة طلعت بنفس التاريخ. ([[shutil.copy]] من غير 2 كان هيدّيها وقت النسخ.)

---

## ٢. [[shutil.copytree]]: انسخ فولدر كامل

~~~python sh.py
shutil.copytree(src, "backup/project", dirs_exist_ok=True, ignore=shutil.ignore_patterns(".venv", "__pycache__", "*.bak"))
~~~

| الحتة | معناها |
|---|---|
| [[copytree(src, "backup/project")]] | انسخ الفولدر بكل اللي جواه، واعمل [[backup/]] لو مش موجود |
| [[dirs_exist_ok=True]] | لو الهدف موجود كمّل واكتب فوق الملفات اللي بنفس الاسم. من غيره بيقع بـ [[FileExistsError]] تاني مرة |
| [[ignore=shutil.ignore_patterns(...)]] | متنسخش أي حاجة اسمها ماشي على الـ patterns دي |
| [[".venv"]] و [["__pycache__"]] | فولدرات بتتعمل من تاني، ملهاش لازمة في backup |
| [["*.bak"]] | أي ملف آخره [[.bak]]، فالنسخة اللي لسه عاملينها متتنسخش مرتين |

---

## ٣. [[shutil.move]]: انقل

~~~python sh.py
shutil.move(src / "app.py.bak", "backup/app.py.bak")
print(sorted(str(p) for p in Path("backup").rglob("*")))
~~~

[[move]] زي [[mv]]: لو نفس الديسك بيغيّر الاسم بس (سريع)، ولو ديسك تاني بينسخ ويمسح الأصل. والسطر التاني بيطبع كل اللي في backup:

~~~text الناتج (لينكس)
['backup/app.py.bak', 'backup/project', 'backup/project/app.py']
~~~

مفيش [[.venv]] ولا [[__pycache__]] ولا [[.bak]] جوه [[backup/project]]. وعلى ويندوز نفس اللستة بـ [[\\]] ([[backup\\project]]): ده شكل طباعة الـ list، والمسار فيه [[\]] واحدة.

### فخ: move بيكتب فوق من غير ما يسأل

غيّرت [[app.py]] لـ [[NEW]] وشغّلت السكربت تاني، و [[cat backup/app.py.bak]] طلع:

~~~text الناتج
NEW
~~~

النسخة القديمة راحت من غير ولا كلمة.

---

## ٤. [[safe_rmtree]]: المسح بحماية

~~~python sh.py
def safe_rmtree(target: Path, base: Path) -> None:
    target, base = target.resolve(), base.resolve()
    if target == base or base not in target.parents:
        sys.exit(f"refusing to delete {target}: not inside {base}")
    shutil.rmtree(target)
    print("deleted", target.relative_to(base.parent))
~~~

[[shutil.rmtree]] (**r**e**m**ove **tree**) بيمسح فولدر بكل اللي جواه، من غير سلة محذوفات ومن غير سؤال. عشان كده الدالة دي بتفحص الأول:

### الخطوة ١: [[resolve()]]

حوّل الاتنين لمسار كامل حقيقي، فـ [[..]] والـ symlinks يتفكّوا. من غيرها [[backup/../..]] شكلها بتبدأ بـ [[backup]].

~~~text الناتج: Path("backup/../..").resolve() و Path("backup").resolve()
/home/sara  /home/sara/lab/backup
~~~

### الخطوة ٢: [[target.parents]]

[[parents]] كل الفولدرات اللي فوق المسار، لحد الجذر:

~~~text الناتج: Path("/home/sara/lab/backup/project").parents
['/home/sara/lab/backup', '/home/sara/lab', '/home/sara', '/home', '/']
~~~

فـ [[base in target.parents]] يعني «base واحد من الفولدرات اللي فوق الهدف»، يعني الهدف **جوه** base. لـ [[backup/project]] ده True. ولـ [[/home/sara]] طلع False.

### الخطوة ٣: [[target == base]]

يمنع مسح base نفسه (base مش من الـ parents بتاعته، بس نكتبها صريحة).

لو أي شرط اتكسر: [[sys.exit]] برسالة و exit 1 قبل ما [[rmtree]] يتنادى.

### التشغيل

~~~text الناتج (لينكس)
deleted backup/project
929.9 GB free
refusing to delete /home/sara: not inside /home/sara/lab/backup
~~~

و exit 1. [[relative_to(base.parent)]] بيطبع المسار من عند [[lab]]، عشان السطر يبقى قصير.

---

## ٥. [[shutil.disk_usage]]

~~~python sh.py
print(f"{shutil.disk_usage('.').free / 2**30:.1f} GB free")
~~~

[[disk_usage]] بيرجّع 3 أرقام بالـ byte:

~~~text الناتج: print(shutil.disk_usage("."))
usage(total=1081101176832, used=27657986048, free=998450835456)
~~~

[[2**30]] يعني 2 أُس 30 = [[1073741824]] = 1 GB، فالقسمة بتحوّل لجيجا. (الرقم في لينكس هنا كبير لأنه ديسك الماكينة الافتراضية بتاعة Docker، وعلى ويندوز طلع الفاضي في درايف C.)

---

## ٦. ليه الحماية دي مش رفاهية: [[Path("")]]

~~~text الناتج
Path("")                        →  PosixPath('.')    (وعلى ويندوز WindowsPath('.'))
Path("").resolve() == Path.cwd() →  True
~~~

لو متغير جه فاضي من config أو argument، [[shutil.rmtree(Path(""))]] هيمسح **الفولدر اللي انت فيه**. الفحص بعد [[resolve()]] بيمسك ده.

---

## الخلاصة

| الدالة | زي | ملاحظة |
|---|---|---|
| [[copy2]] | [[cp -p]] | بوقت التعديل |
| [[copytree]] | [[cp -r]] | [[dirs_exist_ok]] و [[ignore_patterns]] |
| [[move]] | [[mv]] | بيكتب فوق من غير سؤال |
| [[rmtree]] | [[rm -rf]] | مفيش undo |
| [[disk_usage]] | [[df]] | بالـ byte |

- أي [[rmtree]] يسبقه [[resolve()]] وفحص إن الهدف جوه base.`,
          lines: [
            R`[[shutil]] فيها عمليات الملفات الكبيرة: نسخ ملف أو فولدر كامل، ونقل، ومسح فولدر بكل اللي فيه، ومعرفة المساحة الفاضية على الديسك.`,
            R`[[sys]] عشان [[sys.exit]]: نطلع برسالة وكود خطأ لو حد طلب مسح مسار بره المسموح.`,
            R`[[Path]] عشان نبني المسارات بـ [[/]]، ونستخدم [[resolve()]] و [[parents]] في دالة المسح الآمنة.`,
            R`Path للفولدر اللي هنشتغل عليه، اسمه [[project]] في الفولدر الحالي، ومتعرّف مرة واحدة عشان باقي السطور تبني عليه.`,
            R`[[copy2]] بينسخ الملف ومعاه الـ metadata زي وقت آخر تعديل. [[copy]] العادية بتخلي وقت النسخة «دلوقتي»، فأدوات الـ backup والـ sync هتفتكر إن الملف اتغيّر.`,
            R`[[copytree]] بينسخ الفولدر بكل اللي فيه. [[dirs_exist_ok=True]] بيسمح يكتب في فولدر موجود بدل [[FileExistsError]]، و [[ignore_patterns]] بيتخطى أي ملف أو فولدر اسمه مطابق: [[.venv]] تقيل وبيتعمل تاني، و [[__pycache__]] بيتولّد لوحده، و [[*.bak]] نسخ احتياطية.`,
            R`[[shutil.move]] بينقل الملف لمكان جديد (هنا جوه [[backup]] اللي السطر اللي فوق عمله). على نفس الديسك بيبقى rename سريع، وبين ديسكين بينسخ ويمسح الأصلي.`,
            R`[[rglob("*")]] كل اللي جوه [[backup]] بأي عمق، و [[str]] بيحوّل كل Path لنص، و [[sorted]] بيرتّبهم. كده تتأكد بعينك إن [[.venv]] و [[__pycache__]] متنسخوش.`,
            R`دالة بتمسح فولدر بس لو هو جوه فولدر مسموح ([[base]]). [[rmtree]] مفيهوش سلة مهملات ولا تأكيد، فالحماية دي اللي بتمنع مسار غلط من إنه يمسح حاجة مهمة.`,
            R`[[resolve()]] بيحوّل الاتنين لمسار كامل حقيقي: بيفك [[..]] وبيمشي ورا الـ symlinks. من غيره [[backup/../..]] نصّه بيبدأ بـ [[backup]] وممكن يعدّي من الشرط وهو فعلًا فوق.`,
            R`[[target.parents]] كل الفولدرات اللي فوق الهدف، فلو [[base]] مش واحد منهم يبقى الهدف بره المسموح. و [[target == base]] بيمنع مسح [[base]] نفسه كله.`,
            R`يخرج بكود 1 ورسالة على stderr فيها المسارين، من غير ما يمسح حاجة.`,
            R`[[rmtree]] بيمسح الفولدر وكل اللي جواه نهائيًا، من غير سلة مهملات. السطر ده بيتنفّذ بس بعد ما الشرط اتأكد إن المسار جوه [[base]].`,
            R`بيطبع اللي اتمسح بمسار قصير نسبةً للفولدر اللي فوق [[base]] (زي [[backup/project]]) بدل المسار الكامل الطويل.`,
            R`نداء مسموح: [[backup/project]] جوه [[backup]]، فبيتمسح.`,
            R`[[disk_usage]] بترجّع المساحة الكلية والمستخدمة والفاضية بالبايت للديسك اللي فيه المسار ده. [[2**30]] عدد البايتات في الـ GB، و [[:.1f]] رقم واحد بعد العلامة. مفيد تتأكد إن فيه مكان قبل نسخة كبيرة.`,
            R`نداء مرفوض: [[backup/../..]] بعد [[resolve]] بيبقى الفولدر اللي فوق الفولدر الحالي، وده بره [[backup]]، فالدالة بتخرج بالرسالة ومبتمسحش حاجة. وعشان [[sys.exit]] بيوقف السكربت، السطر ده آخر حاجة.`
          ],
          sol: R`أول تشغيل، وانا واقف في [[/home/sara/lab]] (الفولدر اللي فيه [[project]]):

[[['backup/app.py.bak', 'backup/project', 'backup/project/app.py'] ]]: من غير .venv ولا __pycache__.
[[deleted backup/project]]
[[69.3 GB free]] (الرقم على حسب جهازك)
[[refusing to delete /home/sara: not inside /home/sara/lab/backup]] و exit 1. [[backup/../..]] طلعت الفولدر اللي فوق lab نفسه، والفحص مسكها.

وعلى ويندوز نفس النتيجة بـ [[\]]: [[['backup\\app.py.bak', 'backup\\project', ...] ]] و [[deleted backup\project]] و [[refusing to delete C:\Users\sara: not inside C:\Users\sara\lab\backup]].

بعد [[echo NEW > project/app.py]] والتشغيل التاني: [[cat backup/app.py.bak]] طلع [[NEW]]. الـ move كتب فوق النسخة القديمة من غير ولا كلمة. لو النسخ القديمة مهمة، حط تاريخ في الاسم (درس «datetime وأسماء الملفات» في المستوى ٢) أو افحص [[exists()]] الأول.

و [[Path("")]] طلع [[PosixPath('.')]] (وعلى ويندوز [[WindowsPath('.')]])، و [[Path("").resolve() == Path.cwd()]] طلع [[True]]. يعني [[rmtree(Path(""))]] بيمسح الفولدر اللي انت فيه. عشان كده الفحص بيتعمل على المسار بعد resolve.`
        },
        {
          cmd: "PPM: صورة من غير مكتبة",
          title: "أبسط صيغة صورة: برنامجك يطلّع صورة تشوفها بعينك في ٥ سطور من غير أي مكتبة",
          learn: R`تكتب صورة PPM ([[P6]]) بإيدك: سطر الهيدر والأبعاد و [[255]] وبعدهم البكسلات bytes خام، بـ [[open(..., "wb")]] و [[bytearray]]. وتحوّلها PNG بـ [[ffmpeg]] وتتأكد من مقاسها بـ [[ffprobe]]. وتعرف ٤ فخاخ: سطر زيادة بعد الهيدر بيلخبط الألوان ومع ذلك [[ffmpeg]] بيخرج 0، وبيانات ناقصة، وأبعاد مقلوبة، وقيمة فوق 255.`,
          out: R`[[header: 13 pixels: 6144 file: 6157]]، و [[grad.png]] متدرّج ألوان، و [[64,32,rgb24]] من [[ffprobe]].`,
          desc: R`برنامجك بيحسب حاجة شكلها مهم: خريطة، أو رسمة، أو نتيجة فلتر على صورة. والطريقة الوحيدة تتأكد إنها صح إنك **تشوفها**. بس مش عايز تسطّب مكتبة صور عشان اختبار مؤقت.

PPM أبسط صيغة صورة موجودة: سطر نص فيه [[P6]] والعرض والطول و [[255]]، وبعده لكل بكسل ٣ bytes (أحمر، أخضر، أزرق) ورا بعض. تكتبها في أي لغة في سطور قليلة، وبعدين [[ffmpeg]] يحوّلها PNG تفتحها في أي حتة. مفيد في اختبار بيطلّع صورة تبص عليها، أو تقارنها بصورة متخزّنة.`,
          pre: ["python/open() و encoding=\"utf-8\""],
          example: R`w, h = 64, 32
px = bytearray()
for y in range(h):
    for x in range(w):
        px += bytes((x * 4, y * 8, 128))
header = b"P6\n%d %d\n255\n" % (w, h)
with open("grad.ppm", "wb") as f:
    f.write(header + px)
print("header:", len(header), "pixels:", len(px), "file:", len(header) + len(px))`,
          lines: [
            R`مقاس الصورة: 64 بكسل عرض و 32 طول.`,
            R`[[bytearray()]]: سلسلة bytes فاضية **تقدر تزوّد عليها** (عكس [[bytes]] اللي ثابتة). هنا هتتملي بالبكسلات.`,
            R`لفّة على الصفوف من فوق لتحت. الترتيب ده هو اللي PPM مستنيه: الصف الأول كله، وبعده التاني.`,
            R`وجوه كل صف، البكسلات من الشمال لليمين.`,
            R`بكسل = ٣ أرقام من 0 لـ 255: أحمر بيزيد مع [[x]] (لحد 252)، وأخضر بيزيد مع [[y]] (لحد 248)، وأزرق ثابت 128. [[bytes((...))]] بتحوّلهم لـ ٣ bytes.`,
            R`الهيدر: [[P6]] (يعني ألوان، و binary) ثم العرض والطول ثم [[255]] (أكبر قيمة للون)، وكل واحد بعده سطر جديد. [[b"..." % (w, h)]] تنسيق جوه bytes مباشرة.`,
            R`[[wb]] = اكتب **binary**. لازم: بايثون في وضع النص بيرفض bytes أصلًا، وعلى ويندوز كان هيحوّل أي byte قيمته 10 لـ 13 و 10.`,
            R`الهيدر والبكسلات في كتابة واحدة.`,
            R`للتأكد: الهيدر 13 byte، والبكسلات 64 × 32 × 3 = 6144، والملف 6157. [[ls -l grad.ppm]] لازم يطلّع نفس الرقم.`,
          ],
          try: R`شغّل السكربت، وبعدين [[ffmpeg -v error -y -i grad.ppm grad.png]] وافتح [[grad.png]]: فوق على الشمال أزرق غامق، ويمين وردي، وتحت أخضر. وبعدين غيّر الأزرق الثابت لـ [[(x + y) * 2]] وشوف الفرق.`,
          teach: R`## الفكرة

صيغ الصور المعروفة (PNG و JPG) مضغوطة، فعشان تكتبها محتاج مكتبة. PPM مش مضغوطة خالص: هيدر نص قصير، وبعده البكسلات زي ما هي. فأي برنامج يقدر يطلّعها، وأي أداة صور ([[ffmpeg]]، و GIMP، وأغلب برامج الصور على لينكس) تقدر تقراها.

---

## ١. شكل الملف من جوه

~~~text od -c (أول 15 byte من grad.ppm)
0000000   P   6  \n   6   4       3   2  \n   2   5   5  \n  \0  \0
~~~

| الجزء | القيمة | معناه |
|---|---|---|
| [[P6]] | الـ magic number | صورة ألوان، والبكسلات binary ([[P3]] نفس الكلام بس البكسلات أرقام مكتوبة نص) |
| [[64 32]] | العرض ثم الطول | بالترتيب ده، ومسافة بينهم |
| [[255]] | أكبر قيمة | كل لون byte واحد (0 لـ 255) |
| مسافة **واحدة** بعد [[255]] | هنا [[\n]] | بعدها على طول أول byte بكسلات |
| [[\0 \0 ...]] | البكسلات | أول بكسل (0، 0، 128): أحمر 0 وأخضر 0 |

وحجم الملف بالظبط = طول الهيدر + العرض × الطول × 3. أي فرق = حاجة غلط.

---

## ٢. حوّلها وشوفها

~~~bash
ffmpeg -v error -y -i grad.ppm grad.png
ffprobe -v error -show_entries stream=width,height,pix_fmt -of csv=p=0 grad.png
~~~

~~~text الناتج
64,32,rgb24
~~~

- [[-v error]]: متطبعش غير الأخطاء (من غيره ffmpeg بيطبع صفحة معلومات).
- [[-y]]: اكتب فوق [[grad.png]] لو موجود من غير ما تسأل (من غيره بيقف يستنى [[y/N]]).
- [[ffprobe ... -of csv=p=0]]: العرض والطول ونوع البكسل في سطر واحد من غير أسماء. [[rgb24]] = ٣ bytes للبكسل، زي ما كتبنا.

وعلى ويندوز لو [[ffmpeg]] مش في الـ PATH: [[winget install Gyan.FFmpeg]] بيحطه (من وثائق winget؛ الجهاز اللي اتجرّب عليه الدرس كان عليه ffmpeg 9.0.2 من نفس الباكدج. ومش لازم للدرس لو عندك أي أداة صور بتفتح PPM).

لما تفتح [[grad.png]] (كبّرها، هي 64 × 32 بس): فوق على الشمال أزرق غامق (0، 0، 128)، وفوق على اليمين وردي (252، 0، 128)، وتحت على الشمال أخضر (0، 248، 128)، وتحت على اليمين أصفر فاتح.

---

## ٣. الفخاخ (اتجرّبت كلها)

~~~python traps.py
w, h = 64, 32
px = bytearray()
for y in range(h):
    for x in range(w):
        px += bytes((x * 4, y * 8, 128))
open("extra-nl.ppm", "wb").write(b"P6\n%d %d\n255\n\n" % (w, h) + px)
open("short.ppm", "wb").write(b"P6\n%d %d\n255\n" % (w, h) + px[:-w * 3])
open("swapped.ppm", "wb").write(b"P6\n%d %d\n255\n" % (h, w) + px)
try:
    with open("text.ppm", "w") as f:
        f.write(b"P6\n")
except TypeError as e:
    print("text mode:", e)
try:
    bytes((65 * 4, 0, 0))
except ValueError as e:
    print("x=65:", e)
~~~

~~~text الناتج (بايثون، وبعدين لفّة ffmpeg و ffprobe على كل ملف؛ بداية سطور ffmpeg مختصرة)
text mode: write() argument must be str, not bytes
x=65: bytes must be in range(0, 256)
== extra-nl
[dec:ppm @ ...] Error submitting packet to decoder: Invalid data found when processing input
exit=0
64,32
== short
[dec:ppm @ ...] Error submitting packet to decoder: Invalid data found when processing input
[dec:ppm @ ...] Decode error rate 1 exceeds maximum 0.666667
exit=69
short.png: No such file or directory
== swapped
exit=0
32,64
~~~

| الفخ | اللي حصل | ليه |
|---|---|---|
| سطر فاضي زيادة بعد [[255]] | رسالة خطأ **بس** [[exit=0]] والـ PNG اتعمل، وألوانه غلط (اللي كان وردي فوق يمين بقى أخضر مصفر، والأخضر تحت شمال بقى بنفسجي) | المسموح مسافة واحدة بعد [[255]]؛ الـ [[\n]] التاني اتقرا كأحمر أول بكسل، فكل لون اتزحلق خانة: الأحمر في مكان الأخضر، والأخضر في مكان الأزرق |
| بيانات ناقصة (صف ناقص) | [[exit=69]] ومفيش PNG | الحجم أقل من العرض × الطول × 3 |
| العرض والطول مقلوبين | [[exit=0]] وصورة 32 × 64 فيها خطوط مايلة | نفس عدد البكسلات، فمفيش خطأ؛ بس كل صف بقى نص صف |
| [[open(..., "w")]] | [[TypeError]] | وضع النص بياخد [[str]] بس |
| لون فوق 255 (لو [[w = 65]]) | [[ValueError: bytes must be in range(0, 256)]] | [[64 * 4 = 256]]: لازم تحسب القيم عشان متعديش 255 |

أخطر واحد الأول: [[ffmpeg]] كتب **خطأ** وخرج بـ **0** وطلّع صورة. لو سكربت بيعتمد على [[$?]] بس، هيكمّل بصورة ألوانها غلط. عشان كده الاختبار بيبص على الحجم ([[ls -l]] أو [[len]]) وعلى الصورة نفسها، مش على كود الخروج بس.

---

## ٤. اقرا بكسل من PPM في اختبار

الميزة التانية: سهل تقرا PPM تاني من غير مكتبة، فتعمل اختبار بيتأكد من بكسل معيّن:

~~~python check_ppm.py
data = open("grad.ppm", "rb").read()
magic, w, h, maxv = data.split(maxsplit=4)[:4]
start = len(b" ".join([magic, w, h, maxv])) + 1
w, h = int(w), int(h)
assert magic == b"P6" and int(maxv) == 255
assert len(data) == start + w * h * 3, "size mismatch"
def pixel(x, y):
    i = start + (y * w + x) * 3
    return tuple(data[i:i + 3])
print(pixel(0, 0), pixel(63, 0), pixel(0, 31))
~~~

~~~text الناتج
(0, 0, 128) (252, 0, 128) (0, 248, 128)
~~~

- [[split(maxsplit=4)]]: أول ٤ كلمات (الهيدر) والباقي حتة واحدة. البكسلات ممكن يبقى فيها bytes شكل المسافات، فـ [[maxsplit]] بيمنع إنها تتقسم.
- [[start]]: الهيدر بالمسافات اللي بينه، و [[+ 1]] للمسافة الأخيرة بعد [[255]]. (ده بيفترض مسافة واحدة بين كل جزء، وده اللي احنا كاتبينه.)
- مكان البكسل: [[(y * w + x) * 3]]، لأن الصفوف ورا بعض.

---

## الخلاصة

- PPM: [[b"P6\n%d %d\n255\n" % (w, h)]] + البكسلات (٣ bytes لكل واحد، صف ورا صف) + [[open(..., "wb")]].
- حجم الملف = الهيدر + w × h × 3. اتأكد منه دايمًا.
- [[ffmpeg -v error -y -i x.ppm x.png]] للعرض، و [[ffprobe]] للمقاس.
- كود خروج 0 مش دليل إن الصورة صح: سطر زيادة في الهيدر بيعدّي.`,
          deep: {
            why: R`لما ناتج برنامجك صورة (رسمة، أو خريطة حرارة، أو نتيجة معالجة)، الأرقام لوحدها مش بتقولك إن الشكل صح؛ عينك بتلاقي في ثانية حاجات زي «الشكل اختفى» أو «الألوان مقلوبة» محدش كان هيكتب لها اختبار. و PPM بيخليك تطلّع الصورة دي من أي لغة (حتى C أو Rust أو shader بيطلّع bytes) من غير ما تضيف مكتبة لمشروعك عشان اختبار.`,
            how: R`PPM (Portable PixMap) جزء من عيلة Netpbm: [[P1]]/[[P4]] أبيض وأسود، و [[P2]]/[[P5]] رمادي، و [[P3]]/[[P6]] ألوان. الأرقام الصغيرة نص (تقدر تكتبها بإيدك)، والكبيرة binary. الهيدر كلمات مفصولة بأي whitespace (ومسموح تعليقات [[#]] فيه)، وبعد [[maxval]] whitespace **واحد بس** وبعده البيانات. لو [[maxval]] أكبر من 255 كل لون بياخد byte اتنين (big-endian).`,
            when: R`اختبار مؤقت لبرنامج بيرسم، أو debug لخوارزمية صور (تطلّع الصورة بعد كل خطوة)، أو برنامج صغير مش عايز يعتمد على مكتبة، أو مقارنة ناتج برنامجك بصورة متخزّنة byte ب byte (PPM مفيهوش ضغط ولا metadata، فنفس البكسلات = نفس الملف).`,
            mistakes: R`[[open(..., "w")]] بدل [[wb]]. وسطر فاضي زيادة بعد [[255]] (أو [[print]] بيزوّد [[\n]]). والعرض والطول مقلوبين. وقيمة لون فوق 255. وتصدّق إن [[ffmpeg]] خرج 0 فالصورة سليمة. وتفتح PPM في عارض الصور بتاع ويندوز (مبيقراهاش)، فتحوّلها PNG الأول.`,
          },
          sol: R`ويندوز 11 (بايثون 3.14، Git Bash): السكربت طبع [[header: 13 pixels: 6144 file: 6157]]، و [[ls -l]] قال 6157، و [[od -c]] طلّع [[P 6 \n 6 4 3 2 \n 2 5 5 \n \0 \0]]. [[ffmpeg 9.0.2]] حوّلها، و [[ffprobe]] طبع [[64,32,rgb24]]، والصورة متدرّجة صح. الفخاخ: [[extra-nl]] خرج 0 بألوان متزحلقة، و [[short]] خرج 69، و [[swapped]] طلّع 32 × 64 بخطوط، و [[TypeError]] و [[ValueError]] بالنصوص اللي فوق. و [[check_ppm.py]] طبع [[(0, 0, 128) (252, 0, 128) (0, 248, 128)]].`,
          practice: [
            { lvl: 'سريع', t: R`احسب من غير ما تشغّل: صورة PPM [[P6]] مقاسها 100 × 50 و [[255]]: الهيدر كام byte، والملف كام byte؟ وأول byte من البكسل اللي في (x=2، y=1) في مكان رقم كام في الملف (العد من 0)؟`, done: R`الهيدر 14، والملف 15014، والبكسل عند 14 + (1 × 100 + 2) × 3 = 320.`, sol: R`- الهيدر: [[P6\n]] (3) + [[100 50\n]] (7) + [[255\n]] (4) = **14**.
- البكسلات: 100 × 50 × 3 = 15000، فالملف **15014**.
- البكسل (2، 1): قبله صف كامل (100 بكسل) و 2 بكسل في صفه، يعني 102 بكسل × 3 = 306، + الهيدر 14 = **320**.

~~~python
w, h = 100, 50
header = b"P6\n%d %d\n255\n" % (w, h)
print(len(header), len(header) + w * h * 3, len(header) + (1 * w + 2) * 3)
~~~

~~~text الناتج
14 15014 320
~~~

الغلطة الشائعة: تنسى إن الهيدر بيتغيّر طوله مع الأرقام ([[64 32]] 5 حروف و [[100 50]] 6)، فتحط رقم ثابت. احسبه من [[len(header)]].` },
            { lvl: 'تطبيق', t: R`ارسم بـ PPM: صورة 120 × 80 خلفيتها بيضا، وفيها مستطيل أحمر من (20، 10) لـ (59، 39)، ودايرة زرقا مركزها (90، 50) ونص قطرها 20. حوّلها PNG وتأكد بـ [[ffprobe]]، واطبع لون ٣ بكسلات: (0، 0) و (30، 20) و (90، 50).`, done: R`[[120,80,rgb24]]، والبكسلات [[(255, 255, 255) (255, 0, 0) (0, 0, 255)]]، والصورة فيها مستطيل أحمر ودايرة زرقا.`, sol: R`~~~python shapes.py
w, h = 120, 80
px = bytearray()
for y in range(h):
    for x in range(w):
        if 20 <= x < 60 and 10 <= y < 40:
            c = (255, 0, 0)
        elif (x - 90) ** 2 + (y - 50) ** 2 <= 20 ** 2:
            c = (0, 0, 255)
        else:
            c = (255, 255, 255)
        px += bytes(c)
header = b"P6\n%d %d\n255\n" % (w, h)
open("shapes.ppm", "wb").write(header + px)
def pixel(x, y):
    i = (y * w + x) * 3
    return tuple(px[i:i + 3])
print(pixel(0, 0), pixel(30, 20), pixel(90, 50))
~~~

~~~bash
python shapes.py
ffmpeg -v error -y -i shapes.ppm shapes.png
ffprobe -v error -show_entries stream=width,height,pix_fmt -of csv=p=0 shapes.png
~~~

~~~text الناتج
(255, 255, 255) (255, 0, 0) (0, 0, 255)
120,80,rgb24
~~~

**ليه كده:** كل بكسل بيسأل «أنا جوه أنهي شكل؟». المستطيل شرطه حدود x و y (و [[< 60]] عشان آخر عمود 59). والدايرة: المسافة من المركز تربيع أقل من أو تساوي نص القطر تربيع (من غير جذر). والترتيب في الـ [[if]] بيحدد مين فوق مين لو اتداخلوا. و [[pixel()]] بيقرا من [[px]] نفسه (من غير الهيدر)، فمكانه [[(y * w + x) * 3]] بس.

الغلطة الشائعة: [[x <= 60]] بدل [[x < 60]]: المستطيل يزيد عمود، وده بالظبط النوع اللي العين بتلاقيه في الصورة المكبّرة والأرقام مبتقولوش.` },
            { lvl: 'تحدي', t: R`اكتب [[ppm_check.py FILE]]: يقرا أي PPM [[P6]] ويطبع [[OK w x h]] لو سليم، أو سبب واضح لو لأ: الـ magic غلط، أو [[maxval]] مش 255، أو الحجم مش مظبوط (ويقول ناقص ولا زيادة وكام byte). جرّبه على [[grad.ppm]] و [[extra-nl.ppm]] و [[short.ppm]] و [[swapped.ppm]] من الشرح. وقول: ليه [[swapped.ppm]] بيعدّي، وإزاي تمسكه.`, done: R`[[grad]] و [[swapped]]: [[OK]]، و [[extra-nl]]: [[1 extra byte(s)]]، و [[short]]: [[192 byte(s) missing]]، وعارف إن [[swapped]] محتاج تقارن المقاس بالمتوقع.`, sol: R`~~~python ppm_check.py
import sys
data = open(sys.argv[1], "rb").read()
parts = data.split(maxsplit=4)
if parts[0] != b"P6":
    sys.exit(f"bad magic: {parts[0]!r}")
w, h, maxv = (int(p) for p in parts[1:4])
if maxv != 255:
    sys.exit(f"maxval {maxv}, expected 255")
start = len(b" ".join(parts[:4])) + 1
diff = len(data) - (start + w * h * 3)
if diff > 0:
    sys.exit(f"{diff} extra byte(s) after {w}x{h} pixels")
if diff < 0:
    sys.exit(f"{-diff} byte(s) missing for {w}x{h}")
print(f"OK {w} x {h}")
~~~

~~~bash
for f in grad extra-nl short swapped; do python ppm_check.py $f.ppm; echo "  exit=$?"; done
~~~

~~~text الناتج
OK 64 x 32
  exit=0
1 extra byte(s) after 64x32 pixels
  exit=1
192 byte(s) missing for 64x32
  exit=1
OK 32 x 64
  exit=0
~~~

**ليه كده:** الحجم هو أقوى فحص في PPM لأنه مفيهوش ضغط: [[short]] ناقص صف = 64 × 3 = 192 byte بالظبط. و [[extra-nl]] زيادة byte واحد (الـ [[\n]] التاني). و [[sys.exit("نص")]] بيطبع النص على stderr وبيخرج بـ 1، فالسكربت ينفع في CI. و [[swapped]] بيعدّي لأن 32 × 64 = 64 × 32 بكسل: الملف **سليم كصيغة**، والغلط في المعنى. عشان تمسكه لازم الاختبار يعرف المقاس المتوقع ويقارنه ([[python ppm_check.py x.ppm 64 32]] مثلًا)، أو تبص على الصورة.

الغلطة الشائعة: تفحص [[ffmpeg]] بكود الخروج بدل فحص زي ده: [[extra-nl]] عدّى من [[ffmpeg]] بـ 0.` },
          ],
          ref: [
            { t: "Netpbm: PPM format specification", url: "https://netpbm.sourceforge.net/doc/ppm.html" },
            { t: "Python docs: bytes and bytearray", url: "https://docs.python.org/3/library/stdtypes.html#binary-sequence-types-bytes-bytearray-memoryview" },
            { t: "Python docs: open() (binary mode)", url: "https://docs.python.org/3/library/functions.html#open" },
            { t: "FFmpeg documentation: ffmpeg", url: "https://ffmpeg.org/ffmpeg.html" },
            { t: "FFmpeg documentation: ffprobe", url: "https://ffmpeg.org/ffprobe.html" },
          ],
          ci: [
            { os: ['windows', 'ubuntu', 'macos'], sh: 'python', run: R`w, h = 64, 32
px = bytearray()
for y in range(h):
    for x in range(w):
        px += bytes((x * 4, y * 8, 128))
header = b"P6\n%d %d\n255\n" % (w, h)
with open("grad.ppm", "wb") as f:
    f.write(header + px)
print("header:", len(header), "pixels:", len(px), "file:", len(header) + len(px))
data = open("grad.ppm", "rb").read()
i = len(header) + (31 * w + 0) * 3
print(len(data), tuple(data[i:i + 3]))`, expect: [R`header: 13 pixels: 6144 file: 6157`, R`6157 (0, 248, 128)`] },
          ],
        }
      ]
    }
]);
