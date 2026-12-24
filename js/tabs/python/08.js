// تكملة تاب python: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/python/01.js (شرح حقول الدرس في أوله)
MORE("python", [
    {
      t: "سكربتات أتمتة كاملة",
      l: 2,
      n: "سكربتات حقيقية من أولها لآخرها: ترتيب Downloads، وتغيير أسماء بالجملة، وملفات مكررة، وتنضيف القديم، وتقرير CSV، ومراقبة مواقع، و backup، وتصغير صور، وإيميل",
      projects: [
        { lvl: 'صغير', t: R`منظّف سطح المكتب`, what: R`نسخة من [[organize_downloads.py]] لسطح المكتب: الملفات اللي عمرها أكتر من ٧ أيام بس تروح [[Desktop/Archive/YYYY-MM]]، والاختصارات ([[.lnk]] و [[.desktop]]) متتلمسش.`, done: R`[[--dry-run]] بيطبع الخطة، و [[--apply]] بينفّذ، والتشغيل التاني مبيحرّكش حاجة، والاختصارات مكانها.` },
        { lvl: 'صغير', t: R`تقرير المساحة الأسبوعي`, what: R`سكربت بيطبع أكبر ٢٠ ملف وأكبر ١٠ فولدرات في فولدر، والمساحة الفاضية على الديسك ([[shutil.disk_usage]])، ويحفظ التقرير CSV بالتاريخ عشان تقارن الأسابيع.`, done: R`التقرير بيتعمل في أقل من دقيقة على فولدر اليوزر، والفولدرات اللي ممنوع تدخلها بتتعد كتحذير، وتقريرين ورا بعض بيتقارنوا بسكربت صغير بيطلّع اللي كبر.` },
        { lvl: 'متوسط', t: R`أرشيف الفواتير`, what: R`فولدر بيوصله PDFs فواتير بأسماء عشوائية، والسكربت بيطلّع التاريخ ورقم الفاتورة من الاسم أو من أول صفحة (لو مكتبة [[pypdf]] متسطّبة)، ويسمّيها [[YYYY-MM-DD_INV-123.pdf]] وينقلها لفولدر السنة، ويطلّع CSV بكل الفواتير.`, done: R`١٠ فواتير تجريبية اتسمّت واتنقلت صح، والفاتورة اللي معرفش يقراها راحت [[_review]] مع سطر في اللوج، والتشغيل التاني مبيعملش حاجة.` },
        { lvl: 'متوسط', t: R`مراقب مواقع بإيميل`, what: R`ادمج [[uptime_check.py]] و [[notify.py]]: الفحص كل ٥ دقايق (cron أو Task Scheduler)، والإيميل بيتبعت بس لما الحالة تتغيّر، وفيه السبب ومدة الوقعة لما الموقع يرجع.`, done: R`وقعة لموقع محلي (اقفله دقيقتين) بتبعت إيميل واحد عند الوقوع وواحد عند الرجوع فيه المدة، ومفيش إيميلات مكررة، وكل ده متجرّب على aiosmtpd.` },
        { lvl: 'كبير', t: R`[[housekeeper]]: صيانة جهازك بأمر واحد`, what: R`أداة بأوامر فرعية بتجمع سكربتات الوحدة: [[organize]] و [[dupes]] و [[clean]] و [[backup]] و [[report]]، والإعدادات كلها في [[housekeeper.yaml]] (الفولدرات، الأيام، عدد الـ backups، الإيميل). كل أمر بـ [[--dry-run]] افتراضي و [[--apply]]، ولوج موحّد بـ rotation، وإيميل ملخص في الآخر لو اتطلب، و exit code مختلف لكل نوع فشل، واختبارات لكل أمر على شجرة ملفات مؤقتة.`, done: R`[[housekeeper all --apply]] بيعدّي على الخمسة ويطبع ملخص (اتنقل كام، اتمسح كام، اتوفّر كام MB، اتعمل backup فين)، والتشغيل التاني ورا بعضه مبيغيّرش حاجة، وأي أمر بيفشل مبيوقّفش الباقي بس بيخلّي الـ exit code مش صفر، والاختبارات خضرا على ويندوز ولينكس.`, ext: R`اعمله pipx package (وحدة «سكربتات محترمة»)، وجدوله أسبوعيًا، وزوّد [[--undo]] لآخر [[organize]].` },
        { lvl: 'فكرة', t: R`أتمتة لحد تاني`, what: R`اسأل حد قريب منك (محل، مكتب، زميل) بيعمل إيه بإيده على الكمبيوتر كل يوم، واختار حاجة واحدة واعمل لها سكربت كامل بالمعايير دي.`, done: R`السكربت شغال عنده هو (مش عندك بس)، وفيه طريقة تشغيل يفهمها من غير ترمنال (اختصار أو [[.bat]])، ورجعلك برأيه بعد أسبوع.`, ext: R`حوّله لحاجة ممكن تتباع: إعدادات من ملف، ورسايل خطأ مفهومة، ودليل تسطيب.` },
      ],
      items: [
        {
          cmd: "organize_downloads.py",
          title: "رتّب فولدر Downloads حسب نوع الملف",
          desc: R`أول سكربت أتمتة بيكتبه أغلب الناس: فولدر Downloads فيه مئات الملفات، والسكربت بينقل كل ملف لفولدر حسب نوعه: Images و Documents و Archives و Videos و Installers و Other.

التفاصيل اللي بتفرق بين سكربت لعبة وسكربت تستخدمه بجد: الافتراضي عرض بس ([[--apply]] للنقل)، وملف بنفس الاسم موجود في الفولدر الهدف ميتمسحش (بيبقى [[logo (1).png]])، والملفات اللي لسه بتتحمّل ([[.part]] و [[.crdownload]]) والملفات المخفية بتتساب.`,
          example: R`#!/usr/bin/env python3
"""Sort a folder into subfolders by file type. Dry run unless --apply."""
import argparse
import shutil
from pathlib import Path
GROUPS = {
    "Images": {".jpg", ".jpeg", ".png", ".gif", ".webp", ".heic"},
    "Documents": {".pdf", ".docx", ".xlsx", ".pptx", ".txt", ".csv"},
    "Archives": {".zip", ".rar", ".7z", ".gz", ".tar"},
    "Videos": {".mp4", ".mkv", ".mov"},
    "Installers": {".exe", ".msi", ".deb", ".dmg", ".appimage"},
}
SKIP = {".part", ".crdownload", ".tmp"}
def group_of(p: Path) -> str:
    ext = p.suffix.lower()
    return next((name for name, exts in GROUPS.items() if ext in exts), "Other")
def free_name(target: Path) -> Path:
    candidate, n = target, 1
    while candidate.exists():
        candidate = target.with_name(f"{target.stem} ({n}){target.suffix}")
        n += 1
    return candidate
def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("folder", nargs="?", default="~/Downloads")
    ap.add_argument("--apply", action="store_true", help="really move the files")
    args = ap.parse_args()
    folder = Path(args.folder).expanduser()
    count = 0
    for p in sorted(folder.iterdir()):
        if not p.is_file() or p.name.startswith(".") or p.name.lower() in ("desktop.ini", "thumbs.db") or p.suffix.lower() in SKIP:
            continue
        target = free_name(folder / group_of(p) / p.name)
        print(f"{'move' if args.apply else 'would move'}: {p.name} -> {target.relative_to(folder)}")
        if args.apply:
            target.parent.mkdir(exist_ok=True)
            shutil.move(p, target)
        count += 1
    print(f"{count} files" + ("" if args.apply else " (dry run, add --apply to move them)"))
if __name__ == "__main__":
    main()`,
          try: R`متجربش على Downloads الحقيقي الأول. اعمل فولدر تجربة: [[mkdir -p dl/Images && cd dl && touch cv.pdf "Photo 1.JPG" logo.png setup.exe movie.mkv data.tar.gz notes.TXT song.mp3 big.iso.part .hidden Images/logo.png && cd ..]]. شغّل [[python3 organize_downloads.py dl]]، وبعدين بـ [[--apply]]، وبعدين من غير [[--apply]] تاني. وبعدين ضيف [[.mp3]] لمجموعة جديدة [[Music]]. على ويندوز PowerShell: [[mkdir dl/Images]]، وبعدين جوه dl [[New-Item cv.pdf, "Photo 1.JPG", logo.png, ...]] بنفس الأسماء مفصولة بفواصل.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على فولدر التجربة اللي في الـ «جرّب»، من غير [[--apply]]: كام ملف هيتنقل؟ و [[big.iso.part]] و [[.hidden]] و [[Images/logo.png]] هيحصلهم إيه؟ اكتب توقعك وبعدين شغّله.`, done: R`كتبت العدد قبل التشغيل وطابق، وعرفت من الكود ليه كل واحد من التلاتة اتعامل بالشكل ده (ملف لسه بيتحمّل، ملف مخفي، اسم موجود في المكان اللي رايحله)، ومفيش ولا ملف اتحرك فعلًا.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** شغّل السكربت بـ [[--apply]] مرتين ورا بعض بعد ما تحط [[logo.png]] جديد في [[dl]] وفيه [[Images/logo.png]] قديم. اتأكد إن مفيش ملف اتكتب فوق التاني، ولو حصل صلّحه.`, done: R`الملف الجديد اتحفظ باسم زي [[logo (1).png]] والقديم زي ما هو (اتأكدت بالمحتوى مش بالاسم)، والتشغيل التالت مبيحرّكش حاجة.` },
            { lvl: 'تطبيق', t: R`**ابني:** خلّي المجموعات تيجي من [[groups.json]] جنب السكربت بدل ما تبقى في الكود، وضيف [[Music]] لـ [[.mp3]] و [[.m4a]] من الملف بس.`, done: R`تعديل الملف من غير ما تلمس الكود بيغيّر الترتيب، و JSON بايظ بيطلّع رسالة فيها رقم السطر ويخرج بـ ٢، وامتداد في مجموعتين بيطلّع تحذير.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** بـ [[tmp_path]] اعمل ١٠ ملفات بامتدادات مختلفة (منهم [[.JPG]] كابيتال وواحد من غير امتداد)، وشغّل دالة الترتيب، وقارن الشجرة اللي طلعت بـ set متوقع.`, done: R`الاختبار أخضر، والملف من غير امتداد راح [[Other]]، و [[.JPG]] راح [[Images]]، واختبار تاني بيشغّل الدالة مرتين ويتأكد إن التانية مبتعملش حاجة.` },
            { lvl: 'تحدي', t: R`**ابني:** [[--undo]]: السكربت بيكتب كل نقل في [[moves.jsonl]] (سطر JSON لكل ملف: من وإلى والوقت)، و [[--undo]] بيرجّع آخر تشغيل بالظبط.`, done: R`بعد [[--apply]] وبعدها [[--undo]] الفولدر رجع زي الأول (قارنت [[sorted(rglob)]] قبل وبعد)، والفولدرات اللي اتعملت وفضلت فاضية اتشالت، و [[--undo]] مرتين مبيوقّعش.` },
          ],
          deep: {
            why: "Downloads بيتملي من غير ما تحس، وتدوّر على PDF وسط ٤٠٠ ملف. السكربت ده بيترتب في ثانية، ولو اتجدول (المستوى ٣) يفضل مترتب لوحده.",
            how: R`[[GROUPS]] dict من اسم الفولدر لـ set امتدادات. البحث في set سريع، وإضافة نوع جديد سطر واحد.

[[next((... for ...), "Other")]]: أول مجموعة الامتداد فيها، أو [["Other"]] لو مفيش.

[[free_name]]: طول ما الاسم موجود جرّب [[(1)]] و [[(2)]]، دايمًا من الاسم الأصلي (عشان ميبقاش [[logo (1) (2).png]]).

[[nargs="?"]] الـ positional اختياري وليه default. و [[description=__doc__]] الـ help بياخد الـ docstring.

[[sorted(folder.iterdir())]] بيعمل list الأول، فإنشاء فولدرات جديدة جوه نفس الفولدر وانت بتلف مش بيلخبط اللفة. و [[p.is_file()]] بيسيب الفولدرات (ومنها اللي السكربت عملها).

[[shutil.move]] مش [[rename]]: لو الفولدر الهدف على disk تاني، rename بيفشل و move بينسخ ويمسح. وفي الـ dry run الأسماء محسوبة على الموجود فعلًا، فملفين بنفس الاسم في الفولدر الأصلي مش هيوضحوا هناك (مش ممكن أصلًا في نفس الفولدر).`,
            when: "Downloads و Desktop وفولدر الـ screenshots، وأي فولدر بيستقبل ملفات من برّه.",
            mistakes: R`تشغيله بالـ apply على طول على Downloads الحقيقي. ونقل ملف لسه بيتحمّل فالتحميل يفشل. وتنسى الملفات المخفية: على الماك ولينكس اسمها بيبدأ بنقطة ([[.DS_Store]])، فـ [[startswith(".")]] كفاية. بس على ويندوز «مخفي» ده خاصية في الملف مش نقطة في الاسم، و Downloads فيه [[desktop.ini]] مخفي (اتأكدت على ويندوز 11)، ومن غير سطر الفحص بتاعه كان السكربت هينقله لـ Other ويبوّظ شكل الفولدر في Explorer. والمقارنة بـ [[p.suffix]] من غير [[lower()]].`
          },
          teach: R`## السكربت بيعمل إيه؟

بيلف على الملفات اللي في فولدر واحد، ويعرف نوع كل ملف من امتداده ([[.pdf]] و [[.jpg]] ...)، ويقرر هيروح أنهي فولدر فرعي. ومن غير [[--apply]] بيطبع الخطة بس، ومبيحركش حاجة. هنقراه من فوق لتحت، حتة حتة.

---

## ١. أول سطرين

~~~python
#!/usr/bin/env python3
"""Sort a folder into subfolders by file type. Dry run unless --apply."""
~~~

- السطر الأول اسمه **shebang**: على لينكس والماك بيقول للنظام «شغّل الملف ده بـ [[python3]]»، فتقدر تكتب [[./organize_downloads.py]] بعد [[chmod +x]]. ويندوز بيتجاهله.
- السطر التاني **docstring**: نص بين ٣ علامات تنصيص في أول الملف. Python بيحطه في متغير جاهز اسمه [[__doc__]]، وهنستخدمه تحت كوصف في الـ help.

## ٢. الـ imports

~~~python
import argparse
import shutil
from pathlib import Path
~~~

| الموديول | بنستخدمه في إيه |
|---|---|
| [[argparse]] | يقرا الـ arguments زي [[dl]] و [[--apply]] ويعمل [[--help]] لوحده |
| [[shutil]] | عمليات الملفات الكبيرة، ومنها [[shutil.move]] (النقل) |
| [[Path]] من [[pathlib]] | المسار كـ object: اسمه وامتداده وفولدره من غير ما تقطّع نصوص |

---

## ٣. جدول الأنواع: [[GROUPS]] و [[SKIP]]

~~~python
GROUPS = {
    "Images": {".jpg", ".jpeg", ".png", ".gif", ".webp", ".heic"},
    ...
}
SKIP = {".part", ".crdownload", ".tmp"}
~~~

- [[GROUPS]] **dict**: مفتاح ← قيمة. المفتاح اسم الفولدر ([["Images"]])، والقيمة **set** امتدادات.
- الـ set هي الأقواس المعقوفة من غير [[:]]. مجموعة من غير تكرار، والسؤال [[".png" in {...}]] فيها سريع جدًا.
- الاسم بحروف كابيتال كله ([[GROUPS]]) عُرف في Python معناه «ثابت، محدش يغيّره».
- [[SKIP]] امتدادات ملفات لسه بتتحمّل: [[.part]] (فايرفوكس) و [[.crdownload]] (كروم)، و [[.tmp]] الملفات المؤقتة.

---

## ٤. الدالة [[group_of]]: الملف ده نوعه إيه؟

~~~python
def group_of(p: Path) -> str:
    ext = p.suffix.lower()
    return next((name for name, exts in GROUPS.items() if ext in exts), "Other")
~~~

### [[p: Path]] و [[-> str]]

دي **type hints**: ملاحظة بتقول إن [[p]] من نوع [[Path]] والدالة بترجّع نص. Python مش بيفرضها، بس المحرر بيستفيد منها وبتوضّح الكود.

### [[p.suffix.lower()]]

[[suffix]] الامتداد بالنقطة، وبيبقى **آخر** امتداد بس. جربتها في [[python:3.13-slim]] على Docker:

~~~python
Path("Photo 1.JPG").suffix        # '.JPG'
Path("data.tar.gz").suffix        # '.gz'
Path("data.tar.gz").suffixes      # ['.tar', '.gz']
~~~

و [[.lower()]] بتخلي [[.JPG]] تبقى [[.jpg]]، وإلا مش هتلاقيها في الـ set (الـ set فيها حروف صغيرة بس). وعشان [[data.tar.gz]] امتداده [[.gz]]، بيروح Archives لأن [[.gz]] في المجموعة.

### [[next((...), "Other")]]: نفكها من جوه لبرة

1. [[GROUPS.items()]] بترجّع الأزواج: [[("Images", {...})]] ثم [[("Documents", {...})]] ... 
2. [[for name, exts in ...]] بتفك كل زوج لمتغيرين: [[name]] و [[exts]].
3. [[if ext in exts]] بتسيب بس المجموعة اللي فيها الامتداد.
4. [[name for ...]] جوه أقواس عادية اسمها **generator expression**: «طلّع الأسماء دي واحد واحد لما حد يطلبها».
5. [[next(generator, "Other")]] بتطلب **أول** واحد بس. ولو الـ generator خلص من غير ولا اسم، بترجّع الـ default [["Other"]] بدل ما ترمي error.

~~~text الناتج (جدول صغير فيه Images و Docs)
.pdf  ->  Docs
.mp3  ->  Other
~~~

---

## ٥. الدالة [[free_name]]: متكتبش فوق ملف موجود

~~~python
def free_name(target: Path) -> Path:
    candidate, n = target, 1
    while candidate.exists():
        candidate = target.with_name(f"{target.stem} ({n}){target.suffix}")
        n += 1
    return candidate
~~~

- [[candidate, n = target, 1]] تعيين لمتغيرين في سطر: [[candidate]] يبدأ بالاسم المطلوب و [[n]] بـ 1.
- [[while candidate.exists():]] طول ما فيه ملف بالاسم ده، جرّب اسم تاني.
- [[target.stem]] الاسم من غير الامتداد ([[logo]])، و [[target.suffix]] الامتداد ([[.png]]).
- [[with_name(...)]] نفس الفولدر، اسم جديد. فـ [[Images/logo.png]] بيبقى:

~~~text الناتج
Images/logo (1).png
~~~

- لاحظ إن الاسم الجديد بيتبني من [[target]] الأصلي مش من [[candidate]]، فالتجربة التانية [[logo (2).png]] مش [[logo (1) (2).png]].

---

## ٦. [[main]]: الـ arguments

~~~python
ap = argparse.ArgumentParser(description=__doc__)
ap.add_argument("folder", nargs="?", default="~/Downloads")
ap.add_argument("--apply", action="store_true", help="really move the files")
args = ap.parse_args()
~~~

| الحتة | معناها |
|---|---|
| [[ArgumentParser(description=__doc__)]] | الـ parser، ووصفه هو الـ docstring بتاع أول الملف |
| [["folder"]] | من غير [[--]] يبقى **positional**: بيتكتب لوحده ([[dl]]) |
| [[nargs="?"]] | الـ positional ده اختياري: صفر أو قيمة واحدة |
| [[default="~/Downloads"]] | لو متكتبش، خد ده |
| [["--apply"]] بـ [[action="store_true"]] | **flag**: لو اتكتب قيمته [[True]]، ولو لأ [[False]] |
| [[parse_args()]] | يقرا [[sys.argv]] ويرجّع object: [[args.folder]] و [[args.apply]] |

وده الـ help اللي argparse عمله لوحده:

~~~text python3 organize_downloads.py --help
usage: organize_downloads.py [-h] [--apply] [folder]

Sort a folder into subfolders by file type. Dry run unless --apply.

positional arguments:
  folder

options:
  -h, --help  show this help message and exit
  --apply     really move the files
~~~

### [[Path(args.folder).expanduser()]]

[[~]] معناها الـ home، بس دي حاجة الـ shell بيفهمها، و Python لأ. لما القيمة تيجي من الـ default مفيش shell فكها، فـ [[expanduser()]] بتفكها هي: في الـ container طلعت [[/root/Downloads]]، وعلى ويندوز [[C:\Users\ali\Downloads]].

---

## ٧. اللفة على الملفات

~~~python
for p in sorted(folder.iterdir()):
    if not p.is_file() or p.name.startswith(".") or p.name.lower() in ("desktop.ini", "thumbs.db") or p.suffix.lower() in SKIP:
        continue
~~~

- [[folder.iterdir()]] كل حاجة جوه الفولدر (ملفات وفولدرات)، مستوى واحد بس من غير ما يدخل جوه.
- [[sorted(...)]] بترتبهم وبتعمل منهم list كاملة **قبل** ما اللفة تبدأ. ده مهم لأننا هنعمل فولدرات جديدة جوه نفس الفولدر واحنا بنلف.
- شرط [[continue]] («سيبه وروح للي بعده») فيه ٤ حالات مربوطة بـ [[or]]، أي واحدة تكفي:

| الشرط | بيسيب إيه |
|---|---|
| [[not p.is_file()]] | الفولدرات، ومنها Images اللي موجود |
| [[p.name.startswith(".")]] | الملفات المخفية على لينكس والماك ([[.hidden]]) |
| [[p.name.lower() in ("desktop.ini", "thumbs.db")]] | ملفات ويندوز المخفية |
| [[p.suffix.lower() in SKIP]] | التحميلات اللي لسه مخلصتش ([[big.iso.part]]) |

### المكان الجديد والطباعة

~~~python
target = free_name(folder / group_of(p) / p.name)
print(f"{'move' if args.apply else 'would move'}: {p.name} -> {target.relative_to(folder)}")
~~~

- [[/]] بين Paths معناها «جوه»: [[dl / "Images" / "logo.png"]] = [[dl/Images/logo.png]]، وعلى ويندوز بتطلع بـ [[\]] لوحدها.
- [[f"..."]] **f-string**: أي حاجة بين [[{}]] بتتحسب وتتحط في النص.
- [['move' if args.apply else 'would move']] **conditional expression**: قيمة لو الشرط صح وقيمة لو غلط، في سطر واحد.
- [[target.relative_to(folder)]] المسار من غير أول الفولدر: [[Images/logo (1).png]] بدل المسار كله.

### النقل

~~~python
if args.apply:
    target.parent.mkdir(exist_ok=True)
    shutil.move(p, target)
count += 1
~~~

- [[target.parent]] الفولدر اللي الملف هيتحط فيه، و [[mkdir(exist_ok=True)]] يعمله، ومن غير error لو موجود.
- [[shutil.move]] بيعمل rename لو نفس الديسك، ولو ديسك تاني بينسخ ويمسح.
- [[count += 1]] بره الـ [[if]]: بيعد في الحالتين.

### آخر سطرين

~~~python
print(f"{count} files" + ("" if args.apply else " (dry run, add --apply to move them)"))
if __name__ == "__main__":
    main()
~~~

[[__name__]] بيبقى [["__main__"]] لما الملف يتشغّل مباشرة، وبيبقى اسم الموديول لو حد عمله import. كده الـ import مش بيحرك ملفات.

---

## ٨. التشغيل

جهزت فولدر التجربة اللي في «جرّب» في [[python:3.13-slim]] على Docker:

~~~bash
python3 organize_downloads.py dl
~~~

~~~text الناتج
would move: Photo 1.JPG -> Images/Photo 1.JPG
would move: cv.pdf -> Documents/cv.pdf
would move: data.tar.gz -> Archives/data.tar.gz
would move: logo.png -> Images/logo (1).png
would move: movie.mkv -> Videos/movie.mkv
would move: notes.TXT -> Documents/notes.TXT
would move: setup.exe -> Installers/setup.exe
would move: song.mp3 -> Other/song.mp3
8 files (dry run, add --apply to move them)
~~~

- [[logo (1).png]] لأن [[Images/logo.png]] كان موجود قبل كده.
- [[big.iso.part]] و [[.hidden]] مش في القايمة خالص.
- [[song.mp3]] راح Other لأن [[.mp3]] مش في أي مجموعة.

بعد [[--apply]] نفس السطور بـ [[move:]] و [[8 files]]، و [[ls -R dl]] بقى:

~~~text ls -R dl (مختصر)
dl:            Archives  Documents  Images  Installers  Other  Videos  big.iso.part
dl/Images:     Photo 1.JPG  logo (1).png  logo.png
dl/Documents:  cv.pdf  notes.TXT
~~~

والتشغيل التالت طبع [[0 files (dry run, add --apply to move them)]]: كل الملفات بقت جوه فولدرات، و [[is_file()]] بيسيب الفولدرات.

### على ويندوز

جربته في PowerShell بـ Python 3.14 في venv، ونفس الفولدر ومعاه [[desktop.ini]]:

| الفرق | لينكس | ويندوز |
|---|---|---|
| فاصل المسار | [[Images/logo (1).png]] | [[Images\logo (1).png]] |
| أول سطر | [[Photo 1.JPG]] (الكابيتال قبل الصغير) | [[cv.pdf]] (الترتيب مش حساس للحروف) |
| [[desktop.ini]] | — | اتساب |
| العدد | [[8 files]] | [[8 files]] |

---

## الخلاصة

| السطر | ليه موجود |
|---|---|
| [[p.suffix.lower()]] | [[.JPG]] و [[.jpg]] نفس النوع |
| [[next(..., "Other")]] | أول مجموعة تناسب، أو Other |
| [[free_name]] | ملف موجود ميتكتبش فوقه |
| [[sorted(folder.iterdir())]] | list ثابتة قبل ما الفولدرات الجديدة تتعمل |
| شرط [[continue]] | فولدرات ومخفي وتحميلات ناقصة |
| [[--apply]] | من غيره عرض بس |

والقاعدة اللي هتتكرر في كل سكربتات القسم ده: **أي سكربت بيحرّك أو يمسح ملفات، يبدأ بعرض الخطة، والتنفيذ بـ flag صريح.**`,
          lines: [
            R`الـ docstring: سطر بيوصف السكربت بيعمل إيه، وإن الافتراضي عرض بس (dry run) لحد ما تكتب [[--apply]]. مش تعليق وبس: تحت في [[main]] بيتبعت لـ argparse كـ [[description]]، فبيظهر لما حد يكتب [[--help]].`,
            R`[[argparse]] من المكتبة الأساسية بيقرا الـ arguments اللي بتتكتب بعد اسم السكربت. هنا بيقرا اسم الفولدر و [[--apply]]، وبيعمل [[--help]] ورسالة error للـ option الغلط لوحده.`,
            R`[[shutil]] فيه عمليات الملفات «الكبيرة» (نسخ ونقل ومسح فولدرات). السكربت بيستخدم منه [[shutil.move]] بس، عشان ينقل كل ملف لفولدر المجموعة بتاعته.`,
            R`[[Path]] بيخلي المسار object: [[p.suffix]] الامتداد، و [[p.name]] الاسم، و [[folder / "Images"]] بيركّب مسار صح على أي نظام. من غيره هتقطّع نصوص بإيدك وتتلخبط بين فاصل لينكس وفاصل ويندوز.`,
            R`[[GROUPS]] dict: المفتاح اسم الفولدر اللي هيتعمل، والقيمة set امتدادات بتروح له. الاسم بحروف كبيرة عُرف في Python معناه «ثابت، متعدّلوش وانت شغال»، وإضافة نوع جديد = سطر جديد هنا من غير ما تلمس باقي الكود.`,
            R`الصور: أي ملف امتداده واحد من دول يروح [[Images]] ([[.heic]] صيغة صور الآيفون). الامتدادات مكتوبة بحروف صغيرة لأن السكربت بيصغّر امتداد الملف قبل ما يدوّر، فـ [[.JPG]] هتلاقي [[.jpg]].`,
            R`المستندات: PDF وملفات Office ([[.docx]] Word و [[.xlsx]] Excel و [[.pptx]] PowerPoint) والنص والـ CSV، كلهم يروحوا [[Documents]].`,
            R`الملفات المضغوطة تروح [[Archives]]. لاحظ إن [[data.tar.gz]] امتداده عند [[Path]] هو [[.gz]] بس (اللي بعد آخر نقطة)، وعشان كده [[.gz]] لوحدها موجودة هنا.`,
            R`الفيديوهات تروح [[Videos]]. [[.mp3]] مش هنا ولا في أي مجموعة، فهيروح [[Other]] (والـ try بيطلب منك تعمله مجموعة [[Music]]).`,
            R`برامج التسطيب تروح [[Installers]]: [[.exe]] و [[.msi]] لويندوز، و [[.deb]] و [[.appimage]] للينكس، و [[.dmg]] للماك.`,
            R`قفلة الـ dict بتاع [[GROUPS]].`,
            R`امتدادات منلمسهاش خالص: [[.part]] (Firefox) و [[.crdownload]] (Chrome) معناهم إن التحميل لسه شغال، ولو نقلت الملف في النص المتصفح هيفشل يكمّله. و [[.tmp]] ملفات مؤقتة بتاعة برامج تانية.`,
            R`دالة بتاخد ملف وترجّع اسم مجموعته كنص ([["Images"]] مثلًا). فصلناها لوحدها عشان تبقى سهلة تتقري وتتختبر من غير ما تنقل حاجة.`,
            R`[[p.suffix]] الامتداد بالنقطة ([[.JPG]])، و [[.lower()]] بتصغّره عشان [[Photo 1.JPG]] تتعامل زي [[.jpg]]. من غيرها الصور اللي امتدادها كابيتال (كتير من الكاميرات بتعمل كده) هتروح Other.`,
            R`بيلف على [[GROUPS]] ويرجّع أول اسم مجموعة الامتداد موجود في الـ set بتاعها. [[next]] بتاخد أول نتيجة من الـ generator، و [[Other]] اللي بعد الفاصلة هي القيمة لو مفيش ولا مجموعة نفعت؛ من غيرها [[next]] كانت هترمي [[StopIteration]].`,
            R`دالة بتاخد المسار اللي المفروض الملف يتنقل له وترجّع مسار مش مستخدم. ليه؟ لو [[Images/logo.png]] موجود ونقلت [[logo.png]] عليه، [[shutil.move]] بيكتب فوق القديم ويضيع من غير أي تحذير.`,
            R`بنبدأ بالاسم الأصلي نفسه، و [[n]] العداد اللي هيتحط بين قوسين لو الاسم طلع مستخدم. الاتنين اتعرّفوا في سطر واحد بالـ tuple unpacking.`,
            R`طول ما فيه ملف بالاسم ده في الفولدر الهدف، جرّب اسم تاني. لو الاسم الأصلي فاضي، اللفة متتنفذش خالص ويرجع زي ما هو.`,
            R`[[with_name]] بتغيّر اسم الملف وتسيب الفولدر زي ما هو. [[stem]] الاسم من غير امتداد و [[suffix]] الامتداد، فـ [[logo.png]] تبقى [[logo (1).png]] وبعدها [[logo (2).png]]، نفس شكل ويندوز والمتصفحات. بنبني من [[target]] الأصلي كل مرة مش من [[candidate]]، عشان ميطلعش [[logo (1) (2).png]].`,
            R`زوّد العداد عشان اللفة الجاية تجرّب الرقم اللي بعده. من غيره الـ while هتجرّب نفس الاسم للأبد (infinite loop).`,
            R`أول اسم طلع مش موجود هو اللي بيرجع، والسكربت هينقل الملف عليه.`,
            R`[[main]] فيها الشغل كله: قراية الـ arguments واللفة على الملفات. حطيناها في دالة بدل ما تبقى على مستوى الملف، عشان لو ملف تاني (اختبار مثلًا) عمل [[import]] للسكربت ميحصلش نقل.`,
            R`بيعمل الـ parser. [[description=__doc__]] بيدّيله الـ docstring اللي فوق، فـ [[--help]] بيطبعه تحت سطر الـ usage، وكده الوصف مكتوب في مكان واحد بس.`,
            R`[[folder]] من غير [[--]] يبقى positional (بيتكتب لوحده: [[organize_downloads.py dl]]). [[nargs="?"]] بتخليه اختياري، ولو متكتبش ياخد [["~/Downloads"]]. لاحظ إن [[~]] لسه نص هنا، مش مسار الـ home.`,
            R`[[action="store_true"]] يعني flag من غير قيمة: لو كتبت [[--apply]] يبقى [[True]]، ولو لأ [[False]]. ده اللي بيخلي الافتراضي آمن (عرض بس)، والنقل الحقيقي لازم تطلبه بنفسك. و [[help]] النص اللي بيظهر جنبه في [[--help]].`,
            R`بيقرا [[sys.argv]] ويرجّع object فيه [[args.folder]] و [[args.apply]]. لو كتبت option مش معروف أو [[--help]]، argparse بيطبع ويخرج هنا قبل ما أي ملف يتلمس.`,
            R`بيحوّل النص لـ [[Path]]، و [[expanduser()]] بتبدّل [[~]] اللي في أوله بفولدر الـ home الحقيقي. من غيرها Python هيدوّر على فولدر اسمه حرفيًا [[~]] ومش هيلاقيه.`,
            R`عداد للملفات اللي اتنقلت (أو كانت هتتنقل في الـ dry run)، عشان سطر الملخص في الآخر.`,
            R`[[iterdir()]] بيجيب كل حاجة في الفولدر (ملفات وفولدرات) من غير ما يدخل جوه الفولدرات. [[sorted]] بيرتّبهم عشان الناتج يبقى ثابت، وكمان بيحوّلهم list كاملة **قبل** اللفة، فالفولدرات اللي هنعملها جوه اللفة مش هتلخبطها.`,
            R`الشرط ده بيسيب أربع حاجات: الفولدرات ([[not p.is_file()]]، ومنها [[Images]] نفسه)، والملفات المخفية اللي اسمها بيبدأ بنقطة على لينكس والماك، و [[desktop.ini]] و [[thumbs.db]] اللي ويندوز بيعملهم لوحده، والتحميلات الناقصة اللي امتدادها في [[SKIP]]. [[or]] بتقف عند أول شرط يتحقق.`,
            R`[[continue]] بتنط للملف اللي بعده من غير ما تنفّذ باقي اللفة، فالحاجات اللي فوق متتنقلش ومتتعدّش.`,
            R`بيبني المسار الجديد: الفولدر + اسم المجموعة + اسم الملف ([[dl/Images/logo.png]])، و [[free_name]] بتغيّره لـ [[logo (1).png]] لو الاسم ده موجود هناك.`,
            R`بيطبع سطر لكل ملف: [[would move]] في الـ dry run و [[move]] مع [[--apply]]، وبعده الاسم والمكان الجديد. [[relative_to(folder)]] بتشيل أول المسار، فيطبع [[Images/logo (1).png]] بدل المسار الكامل الطويل. الطباعة قبل النقل، فلو النقل وقع تعرف كان في أنهي ملف.`,
            R`الجزء اللي بيغيّر حاجة على الديسك محمي بالـ if ده: من غير [[--apply]] السكربت بيعرض بس.`,
            R`بيعمل فولدر المجموعة ([[dl/Images]]) لو مش موجود. [[exist_ok=True]] عشان لو موجود ميرميش [[FileExistsError]]. مش محتاجين [[parents=True]] لأن الفولدر الأب هو الفولدر اللي بنرتّبه نفسه، وهو موجود.`,
            R`بينقل الملف لمكانه الجديد. [[shutil.move]] أحسن من [[Path.rename]] هنا لأنه لو المكان على ديسك أو partition تاني بيعمل نسخ ومسح بدل ما يفشل.`,
            R`عدّ الملف ده. السطر برة الـ [[if]]، فبيعد في الـ dry run كمان، عشان الملخص يقولك كام ملف **هيتنقل**.`,
            R`سطر الملخص: عدد الملفات، ولو dry run بيضيف تذكير إن لازم [[--apply]] عشان النقل يحصل فعلًا. الـ [[if ... else]] جوه القوسين بيختار النص الإضافي حسب الحالة.`,
            R`[[__name__]] بيبقى [["__main__"]] بس لما تشغّل الملف مباشرة ([[python3 organize_downloads.py]]). لو ملف تاني عمل [[import]] للسكربت، الشرط ده بيبقى False ومحدش بينقل حاجة.`,
            R`بينادي [[main]]، وهي اللي بتعمل كل الشغل اللي فوق.`,
          ],
          sol: R`الـ dry run طبع:

[[would move: Photo 1.JPG -> Images/Photo 1.JPG]]
[[would move: cv.pdf -> Documents/cv.pdf]]
[[would move: data.tar.gz -> Archives/data.tar.gz]]
[[would move: logo.png -> Images/logo (1).png]]: فيه [[Images/logo.png]] قديم.
[[would move: movie.mkv -> Videos/movie.mkv]]
[[would move: notes.TXT -> Documents/notes.TXT]]
[[would move: setup.exe -> Installers/setup.exe]]
[[would move: song.mp3 -> Other/song.mp3]]
[[8 files (dry run, add --apply to move them)]]

ومحدش اتحرك. بعد [[--apply]] نفس السطور بـ [[move:]] و [[8 files]]، و [[big.iso.part]] و [[.hidden]] فضلوا مكانهم، و [[Images]] فيه [[logo.png]] و [[logo (1).png]] و [[Photo 1.JPG]]. والتشغيل التالت: [[0 files (dry run, add --apply to move them)]].

وعلى ويندوز نفس الـ 8، بس بترتيب تاني: [[cv.pdf]] الأول و [[Photo 1.JPG]] بعد [[notes.TXT]]، لأن ترتيب المسارات على ويندوز مش حساس لحالة الحروف (على لينكس الحروف الكابيتال قبل الصغيرة). والمسارات بـ [[\]]: [[Images\logo (1).png]]. وحطيت [[desktop.ini]] في فولدر التجربة: اتساب.

[[Music]]: سطر [["Music": {".mp3", ".m4a", ".wav", ".flac"},]] في GROUPS، و song.mp3 بقت [[Music/song.mp3]].`
        },
        {
          cmd: "batch_rename.py",
          title: "غيّر أسماء ملفات كتير مرة واحدة، بـ --dry-run",
          desc: R`صور رحلة بأسماء [[IMG_20260915_143210.JPG]] و [[WhatsApp Image 2026-09-16 at 10.15.jpeg]] عايزها [[2026-09-15_trip_001.jpg]]. السكربت بيطلّع التاريخ من الاسم بـ regex، ويرقّم، ويوحّد الامتداد.

والجزء المهم مش تغيير الاسم، ده الأمان: [[--dry-run]] يعرض الخطة بس، وقبل ما يغيّر أي حاجة بيتأكد إن مفيش اسمين هيبقوا واحد، ومفيش ملف موجود هيتكتب فوقه. يا كله يتغير يا ولا حاجة.`,
          example: R`#!/usr/bin/env python3
"""Rename files to DATE_PREFIX_NNN.ext, e.g. IMG_20260915_1432.JPG -> 2026-09-15_trip_001.jpg"""
import argparse
import re
import sys
from pathlib import Path
DATE = re.compile(r"(20\d{2})-?(\d{2})-?(\d{2})")
def new_name(p: Path, prefix: str, i: int) -> str:
    m = DATE.search(p.stem)
    date = f"{m[1]}-{m[2]}-{m[3]}_" if m else ""
    return f"{date}{prefix}_{i:03d}{p.suffix.lower()}"
def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("folder", type=Path)
    ap.add_argument("--prefix", default="photo")
    ap.add_argument("--glob", default="*", help='which files, e.g. "*.jpg" (default: all)')
    ap.add_argument("--dry-run", action="store_true", help="only print the plan")
    args = ap.parse_args(argv)
    files = sorted(p for p in args.folder.glob(args.glob) if p.is_file() and not p.name.startswith("."))
    plan = [(p, p.with_name(new_name(p, args.prefix, i))) for i, p in enumerate(files, 1)]
    plan = [(old, new) for old, new in plan if old != new]
    targets = [new for _, new in plan]
    sources = {old for old, _ in plan}
    if len(set(targets)) != len(targets):
        print("error: two files would get the same name", file=sys.stderr)
        return 1
    clash = [t for t in targets if t.exists() and t not in sources]
    if clash:
        print(f"error: {clash[0].name} already exists, nothing renamed", file=sys.stderr)
        return 1
    for old, new in plan:
        print(f"{old.name:<28} -> {new.name}")
    if args.dry_run:
        print(f"dry run: {len(plan)} files would be renamed")
        return 0
    temps = [(old.rename(old.with_name(f".renaming-{i}{old.suffix}")), new) for i, (old, new) in enumerate(plan)]
    for tmp, new in temps:
        tmp.rename(new)
    print(f"renamed {len(plan)} files")
    return 0
if __name__ == "__main__":
    sys.exit(main())`,
          try: R`[[mkdir trip && touch trip/IMG_20260915_143210.JPG trip/IMG_20260915_150001.jpg "trip/WhatsApp Image 2026-09-16 at 10.15.jpeg" trip/notes.txt]]. شغّل [[python3 batch_rename.py trip --prefix trip --glob "*.[jJ]*" --dry-run]]، وبعدين من غير --dry-run، وبعدين تاني. وبعدين حالة صعبة: [[mkdir sw && echo A > sw/a.jpg && echo B > sw/photo_001.jpg]] و [[python3 batch_rename.py sw]] واقرا محتوى الملفين بعدها. على ويندوز سطور التجهيز دي شغّلها في Git Bash، أو في PowerShell بـ [[New-Item]] و [[Set-Content]]. جربت السكربت على ويندوز وطلع نفس الخطة ونفس النتيجة في الحالة الصعبة.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** حالة [[sw]] اللي في الـ «جرّب» ([[a.jpg]] فيه A و [[photo_001.jpg]] فيه B). لو السكربت بيغيّر الأسماء واحد واحد على طول، هيحصل إيه للمحتوى؟ وبعدين شغّله واقرا الملفين.`, done: R`فهمت إن rename مباشر ممكن يكتب فوق ملف لسه ماتغيّرش اسمه، وإن السكربت بيمنع ده (بأسماء مؤقتة أو فحص قبل التنفيذ)، والمحتوى A و B لسه موجودين بعد التشغيل.` },
            { lvl: 'تطبيق', t: R`**قارن:** [[Path.rename]] و [[Path.replace]] و [[os.rename]] لما الاسم الجديد موجود، على ويندوز وعلى لينكس.`, done: R`على ويندوز [[rename]] وقع بـ [[FileExistsError]] و [[replace]] كتب فوق، وعلى لينكس الاتنين كتبوا فوق في صمت. فكتبت فحص [[exists()]] قبل أي rename بدل ما أعتمد على النظام.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** زوّد شكل اسم تالت: [[Screenshot_2026-09-17-08-30-12.png]] و [[PXL_20260918_101500123.jpg]]، والاسم اللي مفيهوش تاريخ ياخد تاريخ آخر تعديل.`, done: R`الأشكال الأربعة بتتحوّل لـ [[YYYY-MM-DD_prefix_NNN.ext]] في [[--dry-run]]، والترقيم متسلسل حسب التاريخ والوقت، وملف من غير تاريخ في الاسم مكتوب جنبه [[(mtime)]].` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اختبارات لدالة [[plan(names)]] اللي بترجّع لستة [[(old, new)]] من غير ما تلمس الديسك: تاريخين في نفس اليوم، وامتداد [[.JPEG]]، واسم جديد بيخبط في اسم قديم، ونفس الدالة مرتين.`, done: R`٥ اختبارات خضرا من غير أي ملف حقيقي، والخطة التانية على أسامي اتغيّرت خلاص بترجّع [[[]]] (مفيش حاجة تتغيّر).` },
          ],
          deep: {
            why: R`تغيير أسماء بالجملة من أخطر الحاجات: اسمين بقوا واحد = ملف اتمسح من غير ولا رسالة، لأن [[rename]] على لينكس وماك بيكتب فوق الموجود. وبعد ما تغيّر ٣٠٠ اسم مفيش undo.`,
            how: R`[[DATE]] بيلقط [[20260915]] و [[2026-09-15]] (الشرطة [[-?]] اختيارية). [[m[1] ]] أول group، و [[{i:03d}]] الرقم بـ 3 خانات ([[001]]) عشان الترتيب بالاسم يفضل صح بعد 9 و 99.

الخطة بتتحسب كلها الأول، والملفات اللي اسمها مش هيتغير بتتشال ([[old != new]])، فالتشغيل التاني مش بيعمل حاجة.

فحصين قبل أي تغيير: الأسماء الجديدة مفيهاش تكرار، ومفيش اسم جديد بيخص ملف موجود بره الخطة. لو أي فحص فشل يخرج بـ 1 من غير ما يلمس حاجة.

مرحلتين: كل ملف الأول بياخد اسم مؤقت ([[.renaming-0.jpg]])، وبعدين كله ياخد اسمه النهائي. ليه؟ لو [[a.jpg]] رايح لـ [[photo_001.jpg]] و [[photo_001.jpg]] رايح لـ [[photo_002.jpg]]، التغيير المباشر بالترتيب هيكتب a فوق photo_001 قبل ما photo_001 يتنقل، والـ B يضيع. و [[Path.rename]] بيرجّع الـ Path الجديد، فالـ list فيها الأسماء المؤقتة.

[[main(argv)]] عشان تختبره (المستوى ٣). و [[--glob "*.[jJ]*"]] كل امتداد بيبدأ بـ j أو J.`,
            when: "صور، وفواتير ممسوحة scan، وحلقات مسلسل، وأي مجموعة ملفات محتاجة أسماء موحدة.",
            mistakes: R`rename جوه الـ loop من غير ما تحسب الخطة كلها. و [[{i}]] من غير أصفار فـ [[photo_10]] ييجي قبل [[photo_2]]. ومن غير [[--dry-run]] على أول تجربة. و glob من غير فلتر فالسكربت يغيّر اسم نفسه لو هو في نفس الفولدر.`
          },
          teach: R`## السكربت بيعمل إيه؟

بياخد ملفات فولدر، ويحسب لكل واحد اسم جديد بالشكل [[DATE_PREFIX_NNN.ext]]. بس قبل ما يغيّر أي حاجة بيحسب **الخطة كلها** ويفحصها، ولو فيها مشكلة بيرفض من غير ما يلمس ولا ملف. هنمشي على الكود بالترتيب.

---

## ١. الـ regex بتاع التاريخ

~~~python
DATE = re.compile(r"(20\d{2})-?(\d{2})-?(\d{2})")
~~~

- [[re]] موديول الـ **regular expressions**: pattern بيدوّر على شكل نص.
- [[r"..."]] **raw string**: الـ [[\]] جواه بيفضل زي ما هو، فـ [[\d]] توصل للـ regex سليمة.
- [[re.compile]] بيجهّز الـ pattern مرة واحدة، وبعدين تستخدمه كتير.

نفك الـ pattern:

| الحتة | معناها |
|---|---|
| [[(20\d{2})]] | [[20]] وبعدها رقمين: السنة. الأقواس **group** رقم 1 |
| [[\d]] | أي رقم من 0 لـ 9، و [[{2}]] مرتين بالظبط |
| [[-?]] | شرطة اختيارية: [[?]] معناها «مرة أو ولا مرة» |
| [[(\d{2})]] | الشهر (group 2)، وبعده اليوم (group 3) |

جربته في [[python:3.13-slim]] على Docker:

~~~text الناتج
'IMG_20260915_143210'                -> ('20260915', '2026', '09', '15')
'WhatsApp Image 2026-09-16 at 10.15' -> ('2026-09-16', '2026', '09', '16')
'notes'                              -> None
~~~

الأول [[m[0] ]] (الحتة كلها اللي اتلقطت)، وبعدين الـ groups. ولو مفيش تاريخ، [[search]] بترجّع [[None]].

---

## ٢. [[new_name]]: الاسم الجديد لملف واحد

~~~python
def new_name(p: Path, prefix: str, i: int) -> str:
    m = DATE.search(p.stem)
    date = f"{m[1]}-{m[2]}-{m[3]}_" if m else ""
    return f"{date}{prefix}_{i:03d}{p.suffix.lower()}"
~~~

- [[p.stem]] الاسم من غير امتداد، فالـ regex ميلقطش حاجة من الامتداد.
- [[search]] بتدوّر في أي حتة من النص (مش من أوله بس زي [[match]]).
- [[m[1] ]] و [[m[2] ]] و [[m[3] ]] السنة والشهر واليوم، ونحطهم بشرط بينهم. و [[if m else ""]]: لو مفيش تاريخ يبقى من غير بادئة تاريخ.
- [[{i:03d}]] رقم صحيح ([[d]]) بعرض 3 خانات، والناقص أصفار ([[0]]): [[7]] بتبقى [[007]] و [[12]] بتبقى [[012]].
- [[p.suffix.lower()]] الامتداد بحروف صغيرة، فـ [[.JPG]] تبقى [[.jpg]].

ليه الأصفار؟ لأن الترتيب بالاسم حرف حرف: من غيرها [[photo_10]] ييجي قبل [[photo_2]].

---

## ٣. الـ arguments

~~~python
def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("folder", type=Path)
    ap.add_argument("--prefix", default="photo")
    ap.add_argument("--glob", default="*", help='which files, e.g. "*.jpg" (default: all)')
    ap.add_argument("--dry-run", action="store_true", help="only print the plan")
    args = ap.parse_args(argv)
~~~

- [[argv: list[str] | None = None]]: الدالة بتاخد list arguments اختيارية. لو [[None]]، [[parse_args]] بيقرا من سطر الأوامر. ولو اختبار بعتلها [[["trip", "--dry-run"] ]] بيقرا منها. كده تقدر تختبرها من غير terminal.
- [[type=Path]] argparse بيحوّل النص لـ [[Path]] لوحده.
- [["--dry-run"]] فيها شرطة، و argparse بيحوّلها لـ [[args.dry_run]] (بـ underscore) لأن الشرطة مينفعش تبقى في اسم متغير.
- الدالة بترجّع [[int]]: الـ exit code (0 نجح، 1 فشل).

---

## ٤. الخطة

~~~python
files = sorted(p for p in args.folder.glob(args.glob) if p.is_file() and not p.name.startswith("."))
plan = [(p, p.with_name(new_name(p, args.prefix, i))) for i, p in enumerate(files, 1)]
plan = [(old, new) for old, new in plan if old != new]
targets = [new for _, new in plan]
sources = {old for old, _ in plan}
~~~

### [[files]]

[[glob(args.glob)]] الملفات اللي اسمها ماشي على الـ pattern ([[*]] = أي حاجة). وبعدين الملفات بس، من غير المخفي، و [[sorted]] بترتبهم عشان الأرقام تمشي بترتيب ثابت.

### [[plan]]: list of tuples

- [[enumerate(files, 1)]] بيدي كل ملف رقم يبدأ من 1: [[(1, 'x'), (2, 'y')]].
- كل عنصر في الخطة **tuple** من اتنين: [[(القديم، الجديد)]].
- [[with_name]] نفس الفولدر، الاسم الجديد.

### السطر التاني

بيشيل أي ملف اسمه الجديد هو هو اسمه القديم. فلو شغّلت السكربت تاني على فولدر اتظبط، الخطة بتبقى فاضية ومحدش بيتلمس.

### [[targets]] و [[sources]]

- [[for _, new in plan]]: الـ [[_]] اسم متغير عادي، والعُرف إنه «مش محتاجه».
- [[targets]] list الأسماء الجديدة، و [[sources]] **set** (أقواس معقوفة) الأسماء القديمة، عشان [[t not in sources]] تحت تبقى سريعة.

---

## ٥. فحصين قبل أي تغيير

~~~python
if len(set(targets)) != len(targets):
    print("error: two files would get the same name", file=sys.stderr)
    return 1
clash = [t for t in targets if t.exists() and t not in sources]
if clash:
    print(f"error: {clash[0].name} already exists, nothing renamed", file=sys.stderr)
    return 1
~~~

### الفحص الأول: اسمين جداد زي بعض؟

[[set(targets)]] بيشيل التكرار. لو طوله أقل من الـ list، يبقى فيه اسم متكرر. مع الشكل ده عمليًا مش هيحصل لأن كل ملف رقمه مختلف، بس لو غيّرت [[new_name]] في يوم (شيلت الرقم مثلًا) هو اللي هيمسكك. و [[file=sys.stderr]] الرسالة تروح لقناة الأخطاء مش للناتج العادي.

### الفحص التاني: هنكتب فوق ملف موجود؟

اسم جديد **موجود فعلًا** و**مش** من الملفات اللي هتتنقل = ملف هيضيع. جربت ملف [[trip_001.png]] موجود و [[--glob "b.png"]]:

~~~text الناتج (exit 1)
error: trip_001.png already exists, nothing renamed
~~~

ليه [[t not in sources]]؟ لأن في حالة [[a.jpg -> photo_001.jpg]] و [[photo_001.jpg -> photo_002.jpg]]، الـ [[photo_001.jpg]] موجود بس هو نفسه هيتنقل، فده مش تعارض.

---

## ٦. العرض والـ dry run

~~~python
for old, new in plan:
    print(f"{old.name:<28} -> {new.name}")
if args.dry_run:
    print(f"dry run: {len(plan)} files would be renamed")
    return 0
~~~

[[{old.name:<28}]]: [[<]] محاذاة شمال، و [[28]] العرض، والباقي مسافات، فالأسهم تبقى تحت بعض. والاسم الأطول من 28 بيتطبع كامل ويزق السهم (زي سطر WhatsApp تحت).

---

## ٧. التغيير على مرحلتين

~~~python
temps = [(old.rename(old.with_name(f".renaming-{i}{old.suffix}")), new) for i, (old, new) in enumerate(plan)]
for tmp, new in temps:
    tmp.rename(new)
~~~

نفك السطر الطويل من جوه لبرة:

1. [[enumerate(plan)]] بيدي كل خطوة رقم من 0، و [[(old, new)]] بيفك الـ tuple.
2. [[old.with_name(f".renaming-{i}{old.suffix}")]] اسم مؤقت مخفي: [[.renaming-0.jpg]].
3. [[old.rename(...)]] بيغيّر الاسم **فعلًا**، وبيرجّع الـ Path الجديد.
4. الـ tuple [[(المؤقت، النهائي)]] بيتحط في [[temps]].

وبعدين اللفة التانية بتنقل كل مؤقت لاسمه النهائي.

### ليه مش [[old.rename(new)]] على طول؟

لأن [[rename]] على لينكس بيكتب فوق الموجود من غير ما يسأل، وعلى ويندوز بيرمي error. جربتهم الاتنين:

~~~text لينكس (Docker)
Path('a').rename('b')   ->  b  (و b بقى فيه A، والـ B ضاع)
~~~

~~~text ويندوز (Python 3.14)
FileExistsError [WinError 183] Cannot create a file when that file already exists: 'a' -> 'b'
~~~

ففي حالة [[a.jpg -> photo_001.jpg]] و [[photo_001.jpg -> photo_002.jpg]]، التغيير المباشر بالترتيب على لينكس كان هيكتب A فوق B. بالمرحلتين: الاتنين بيبقوا مؤقتين الأول، فمفيش حد بيدوس على حد.

---

## ٨. آخر الملف

~~~python
if __name__ == "__main__":
    sys.exit(main())
~~~

[[main()]] بترجّع رقم، و [[sys.exit]] بيخلّيه exit code للبرنامج، فـ [[echo $?]] يقول 0 أو 1.

---

## ٩. التشغيل

في [[python:3.13-slim]] على Docker بفولدر «جرّب»:

~~~bash
python3 batch_rename.py trip --prefix trip --glob "*.[jJ]*" --dry-run
~~~

~~~text الناتج
IMG_20260915_143210.JPG      -> 2026-09-15_trip_001.jpg
IMG_20260915_150001.jpg      -> 2026-09-15_trip_002.jpg
WhatsApp Image 2026-09-16 at 10.15.jpeg -> 2026-09-16_trip_003.jpeg
dry run: 3 files would be renamed
~~~

- [[--glob "*.[jJ]*"]]: [[[jJ] ]] حرف واحد [[j]] أو [[J]]، فاتاخدت الصور و [[notes.txt]] لأ.
- [[ls trip]] بعده: نفس الأسماء القديمة.

من غير [[--dry-run]] نفس الخطة و [[renamed 3 files]]، والتشغيل التالت [[renamed 0 files]]. والحالة الصعبة [[sw]]:

~~~text الناتج
a.jpg                        -> photo_001.jpg
photo_001.jpg                -> photo_002.jpg
renamed 2 files
~~~

و [[photo_001.jpg]] فيه [[A]] و [[photo_002.jpg]] فيه [[B]]. على ويندوز (PowerShell، Python 3.14) نفس الخطط ونفس المحتوى بالظبط.

---

## الخلاصة

| الخطوة | الكود | الهدف |
|---|---|---|
| ١ | [[DATE.search(p.stem)]] | التاريخ من الاسم |
| ٢ | [[{i:03d}]] | ترقيم بيترتب صح |
| ٣ | [[plan]] | الخطة كلها قبل أي تغيير |
| ٤ | [[old != new]] | التشغيل التاني ميعملش حاجة |
| ٥ | الفحصين | تكرار أو كتابة فوق ملف = رفض |
| ٦ | [[--dry-run]] | عرض بس |
| ٧ | المرحلتين | تبديل الأسماء من غير ما ملف يضيع |`,
          lines: [
            R`الـ docstring بيوصف السكربت ومعاه مثال للتحويل ([[IMG_20260915_1432.JPG]] تبقى [[2026-09-15_trip_001.jpg]]). بيتبعت لـ argparse كـ [[description]] تحت، فبيظهر في [[--help]] وتعرف تتوقع إيه قبل ما تشغّل.`,
            R`[[argparse]] بيقرا الفولدر و [[--prefix]] و [[--glob]] و [[--dry-run]]، وبيعمل [[--help]] ورسائل الـ error لوحده.`,
            R`[[re]] موديول الـ regular expressions: بنستخدم منه [[re.compile]] عشان نعمل pattern بيلاقي التاريخ جوه اسم الملف، سواء مكتوب بشرط أو من غير.`,
            R`[[sys]] لحاجتين: [[sys.stderr]] عشان رسايل الـ error تطلع على stderr مش مع الناتج العادي، و [[sys.exit]] في الآخر عشان الـ exit code يوصل للشِل.`,
            R`[[Path]] للمسارات: [[glob]] عشان نجيب الملفات، و [[stem]] و [[suffix]] عشان نفصّص الاسم، و [[with_name]] و [[rename]] عشان نغيّره.`,
            R`pattern بيلاقي تاريخ: [[20]] ورقمين للسنة، وبعدين الشهر واليوم رقمين رقمين، والشرطة بينهم اختيارية ([[-?]])، فبيلاقي [[20260915]] و [[2026-09-15]]. الأقواس بتعمل 3 groups (السنة والشهر واليوم) هنطلّعهم تحت. و [[re.compile]] برة الدالة عشان الـ pattern يتجهّز مرة واحدة ويتستخدم لكل الملفات.`,
            R`دالة بتحسب الاسم الجديد لملف واحد من غير ما تلمس الديسك: بتاخد الملف والبادئة ورقمه في الترتيب، وترجّع الاسم كنص. ولأنها مبتغيّرش حاجة، سهل تختبرها لوحدها.`,
            R`[[search]] بيدوّر على الـ pattern في أي حتة من الاسم (مش لازم في أوله زي [[match]]). [[p.stem]] الاسم من غير امتداد. لو ملقاش تاريخ بيرجّع [[None]].`,
            R`لو لقى تاريخ، [[m]] بيدّيك الـ groups بالرقم: group 1 السنة و 2 الشهر و 3 اليوم، فبيركّبهم [[2026-09-15_]] بشرط دايمًا مهما كان شكلهم في الاسم الأصلي. ولو ملقاش ([[m]] بـ [[None]]) التاريخ يبقى نص فاضي والاسم يبدأ بالبادئة على طول.`,
            R`الاسم النهائي: التاريخ (لو فيه)، والبادئة، و [[i:03d]] الرقم بـ 3 خانات بأصفار على الشمال ([[001]] مش [[1]]) عشان الملفات تترتب صح في أي برنامج ([[010]] بعد [[009]] مش بعد [[001]])، والامتداد بحروف صغيرة ([[.JPG]] تبقى [[.jpg]]).`,
            R`[[main]] بتاخد [[argv]] اختياري: لو [[None]] (الطبيعي) argparse بيقرا [[sys.argv]]؛ ولو اختبار بعتلها list فيها arguments بتشتغل عليها من غير terminal. وبترجّع [[int]] هو الـ exit code (0 نجح، 1 رفض).`,
            R`بيعمل الـ parser، و [[description=__doc__]] بيخلي [[--help]] يطبع الـ docstring اللي فوق (بالمثال بتاع التحويل) تحت سطر الـ usage.`,
            R`الفولدر positional وإجباري (مفيش [[nargs]] ولا default)، فلو نسيته argparse يطبع error ويخرج بـ 2. [[type=Path]] بيحوّل النص لـ [[Path]] على طول، فـ [[args.folder.glob]] تشتغل من غير ما تكتب [[Path(...)]] بنفسك.`,
            R`الكلمة اللي هتبقى في كل اسم ([[trip]] في [[2026-09-15_trip_001.jpg]]). لو متكتبتش تبقى [[photo]].`,
            R`أنهي ملفات تتغيّر أسماؤها، بـ pattern زي [[*.jpg]]، والافتراضي [[*]] = كل الملفات. خلي بالك: على لينكس [[*.jpg]] مش هتلاقي [[IMG.JPG]] (الـ glob حساس للحروف)، وعلى ويندوز هتلاقيها. و [[help]] بيظهر جنبه في [[--help]].`,
            R`flag: لو اتكتب، السكربت يطبع الخطة ويخرج من غير ما يغيّر ولا اسم. argparse بيحوّل الشرطة لـ underscore، فبتقراه [[args.dry_run]].`,
            R`بيقرا الـ arguments: من [[argv]] لو اتبعتت (في الاختبار)، أو من [[sys.argv]] لو [[None]]. لو فيه غلط، argparse يخرج هنا بـ 2.`,
            R`بيجيب الملفات اللي ماشية على [[--glob]] في الفولدر ده بس (مش الفولدرات اللي جواه)، ويسيب الفولدرات ([[is_file]]) والمخفي ([[startswith(".")]]). [[sorted]] مهم: الترتيب ده هو اللي بيحدد مين [[001]] ومين [[002]]، فلازم يبقى ثابت كل مرة.`,
            R`الخطة كلها قبل أي تغيير: list من أزواج (المسار القديم، المسار الجديد). [[enumerate(files, 1)]] بيدّي كل ملف رقمه من 1 مش من 0، و [[with_name]] بيحط الاسم الجديد في نفس الفولدر.`,
            R`بيشيل الملفات اللي اسمها الجديد هو نفس القديم، فلو شغّلت السكربت مرتين التانية متعملش حاجة. خلي بالك: على ويندوز مقارنة [[Path]] مش حساسة للحروف ([[A.JPG]] بتساوي [[a.jpg]])، فملف الفرق الوحيد فيه كابيتال وسمول هيتساب.`,
            R`الأسماء الجديدة لوحدها في list. محتاجينها list (مش set) عشان نقارن طولها بطول الـ set بتاعها في السطر الجاي ونعرف لو فيه تكرار.`,
            R`الأسماء القديمة في set، عشان السؤال «الاسم ده واحد من الملفات اللي هتتغير؟» يبقى سريع. ملف اسمه الجديد موجود بس هو نفسه هيتغيّر اسمه مش مشكلة.`,
            R`فحص أمان: الـ set بيشيل التكرار، فلو طوله أقل من طول الـ list يبقى فيه ملفين هياخدوا نفس الاسم الجديد (مثلًا لو عدّلت [[new_name]] بعدين وشلت الترقيم). لو كمّلنا، التاني كان هيتكتب فوق الأول ويضيع.`,
            R`رسالة واضحة على [[sys.stderr]]، عشان متتخلطش بالناتج العادي لو حد عامل redirect لـ stdout لملف.`,
            R`يرجّع 1 قبل ما أي ملف يتلمس: يا كله يتغيّر يا ولا حاجة، مفيش نص شغل.`,
            R`اسم جديد موجود فعلًا على الديسك ومش واحد من الملفات اللي هنغيّرها؟ ده ملف تاني كان هيتكتب فوقه. [[t not in sources]] بتستثني الحالة اللي الاسم ده بتاع ملف هو نفسه هيتنقل لاسم تاني.`,
            R`لو الـ list مش فاضية (الـ list الفاضية في Python بتبقى False) يبقى فيه تعارض واحد على الأقل.`,
            R`بيقول اسم أول ملف متعارض، ويأكد إن [[nothing renamed]]: ولا ملف اتغيّر، فتقدر تحل المشكلة وتشغّل تاني بأمان.`,
            R`يخرج بـ 1 من غير ما يغيّر حاجة، فأي سكربت أو cron بيناديه يعرف إنه فشل.`,
            R`بيلف على الخطة عشان يعرضها كلها، سواء dry run أو تنفيذ حقيقي، فتشوف بالظبط إيه اللي هيحصل.`,
            R`سطر لكل ملف: القديم ثم [[->]] ثم الجديد. [[:<28]] بتخلي الاسم القديم ياخد 28 خانة ومحاذي على الشمال، فالأسهم تيجي تحت بعض في عمود واحد.`,
            R`لو [[--dry-run]] اتكتب نقف هنا: الخطة اتعرضت وكل الفحوص عدّت، بس مفيش ولا اسم اتغيّر.`,
            R`بيقول كام ملف كان هيتغيّر اسمه، عشان تعرف حجم التغيير قبل ما تشغّل من غير [[--dry-run]].`,
            R`يخرج بـ 0: الـ dry run نجح ومفيش مشاكل.`,
            R`المرحلة الأولى: كل ملف ياخد اسم مؤقت فريد ([[.renaming-0.jpg]] و [[.renaming-1.jpg]]...). ليه؟ لو [[a.jpg]] هياخد اسم [[b.jpg]] و [[b.jpg]] نفسه لسه ماتغيّرش، هيتكتب فوقه؛ بالأسماء المؤقتة كل الأسماء النهائية بتفضى الأول. [[rename]] بترجّع المسار الجديد، فبنحفظه جنب الاسم النهائي.`,
            R`المرحلة التانية: دلوقتي مفيش ولا ملف من بتوعنا بأي اسم نهائي، فكل [[rename]] هنا مستحيل يكتب فوق ملف من الملفات اللي بنغيّرها.`,
            R`بيغيّر الاسم المؤقت للنهائي. لو السكربت وقع بين المرحلتين هتلاقي ملفات بأسماء [[.renaming-N]]: الملفات مضاعتش، بس محتاجة تتسمى بإيدك (وعلى لينكس النقطة في الأول بتخليها مخفية في [[ls]] العادي).`,
            R`الملخص بعد ما كله خلص: عدد الملفات اللي اتغيّرت أسماؤها فعلًا.`,
            R`نجح: يرجّع 0، و [[sys.exit]] تحت بيوصّله للشِل.`,
            R`الجزء ده يشتغل بس لما تشغّل الملف مباشرة، مش لما اختبار يعمل [[import]] للسكربت وينادي [[main]] بنفسه.`,
            R`بينادي [[main]] ويبعت الرقم اللي رجعته (0 أو 1) لـ [[sys.exit]]، فالشِل يشوفه في [[$?]] (أو [[$LASTEXITCODE]] في PowerShell). من غير [[sys.exit]] الـ [[return 1]] كان هيضيع والسكربت يخرج بـ 0 دايمًا.`,
          ],
          sol: R`الـ dry run:

[[IMG_20260915_143210.JPG      -> 2026-09-15_trip_001.jpg]]
[[IMG_20260915_150001.jpg      -> 2026-09-15_trip_002.jpg]]
[[WhatsApp Image 2026-09-16 at 10.15.jpeg -> 2026-09-16_trip_003.jpeg]]
[[dry run: 3 files would be renamed]]

و [[ls]] بعده نفس الأسماء القديمة. من غير --dry-run نفس الخطة و [[renamed 3 files]]. والتشغيل التالت [[renamed 0 files]] لأن الأسماء بقت صح.

الحالة الصعبة: [[a.jpg -> photo_001.jpg]] و [[photo_001.jpg -> photo_002.jpg]]، وبعدها [[photo_001.jpg]] فيه [[A]] و [[photo_002.jpg]] فيه [[B]]. ولا ملف ضاع. من غير المرحلتين، a كان هيتكتب فوق photo_001 الأول والـ B يروح.

وجربت تعارض حقيقي: ملف [[trip_001.png]] موجود و [[--glob "b.png"]]: [[error: trip_001.png already exists, nothing renamed]] و exit 1.`
        },
        {
          cmd: "find_duplicates.py",
          title: "دوّر على الملفات المكررة بالمحتوى",
          desc: R`نفس الصورة محفوظة 3 مرات بأسماء مختلفة في فولدرات مختلفة. الاسم مش دليل، والحجم مش كفاية. المحتوى هو اللي بيحدد، والطريقة السريعة: hash زي [[sha256]]. ملفين ليهم نفس الـ hash يبقوا نفس المحتوى.

والسكربت بيوفّر وقت: بيجمّع الملفات بالحجم الأول (مجرد [[stat]]، سريع)، ويحسب hash بس للملفات اللي حجمها متكرر. ملف حجمه فريد مستحيل يبقى ليه نسخة.`,
          example: R`#!/usr/bin/env python3
"""List duplicate files under a folder (same content, any name)."""
import hashlib
import sys
from collections import defaultdict
from pathlib import Path
Group = list[Path]
def sha256(path: Path, chunk: int = 1024 * 1024) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while block := f.read(chunk):
            h.update(block)
    return h.hexdigest()
def find_duplicates(root: Path) -> list[Group]:
    by_size = defaultdict(list)
    for p in root.rglob("*"):
        if p.is_file() and not p.is_symlink():
            by_size[p.stat().st_size].append(p)
    by_hash = defaultdict(list)
    for size, paths in by_size.items():
        if size == 0 or len(paths) < 2:
            continue
        for p in paths:
            by_hash[sha256(p)].append(p)
    return [sorted(group) for group in by_hash.values() if len(group) > 1]
def main(root: Path) -> int:
    groups = find_duplicates(root)
    wasted = 0
    for group in sorted(groups):
        size = group[0].stat().st_size
        wasted += size * (len(group) - 1)
        print(f"{size:,} bytes x{len(group)}")
        for p in group:
            print("   ", p.relative_to(root))
    print(f"{len(groups)} groups, {wasted:,} bytes could be freed")
    return 0
if __name__ == "__main__":
    sys.exit(main(Path(sys.argv[1] if len(sys.argv) > 1 else ".")))`,
          try: R`جهّز: [[mkdir -p pics/2025 pics/backup && head -c 2000000 /dev/urandom > pics/2025/beach.jpg && cp pics/2025/beach.jpg "pics/backup/beach (copy).jpg" && cp pics/2025/beach.jpg pics/IMG_0001.jpg && head -c 2000000 /dev/urandom > pics/2025/other.jpg && echo hello > pics/a.txt && echo hello > pics/backup/a-old.txt && echo world > pics/b.txt && touch pics/empty1 pics/empty2]]. شغّل السكربت على [[pics]]. ليه [[b.txt]] ماظهرش مع إن حجمه زي [[a.txt]]؟ وليه [[empty1]] و [[empty2]] ماظهروش؟ أوامر التجهيز دي bash: على ويندوز شغّلها في Git Bash (فيه head و cp و touch و /dev/urandom)، والسكربت نفسه من أي ترمنال.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اشرحها:** في الـ «جرّب» [[b.txt]] حجمه زي [[a.txt]] وماظهرش مكرر، و [[empty1]] و [[empty2]] ماظهروش. اكتب في ٣ سطور ليه.`, done: R`كتبت إن الحجم بيفلتر بس والـ hash هو اللي بيحكم (hello و world نفس الحجم ومحتوى مختلف)، وإن الملفات الفاضية متستبعدة عمدًا لأن كل الفاضيين «متطابقين» ومالهمش لازمة في التقرير.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** على ملف ٥٠٠ ميجا، قيس الـ hash بـ [[read()]] مرة واحدة، وبـ chunks ١ ميجا، وبـ [[hashlib.file_digest(f, "sha256")]] (من 3.11). وبص على الذاكرة في Task Manager أو [[top]].`, done: R`الـ ٣ طلّعوا نفس الـ hash، و [[read()]] الذاكرة طلعت لحجم الملف تقريبًا، والاتنين التانيين ثابتين. كتبت الأوقات التلاتة.` },
            { lvl: 'تطبيق', t: R`**ابني:** خطوة وسط بين الحجم والـ hash الكامل: hash أول ٤ كيلو بس، والملفات اللي أولها متطابق بس هي اللي تتعمل hash كامل.`, done: R`على فولدر صور كبير عدد الملفات اللي اتقرت كاملة قلّ (اطبع الرقم قبل وبعد)، والنتيجة النهائية زي النسخة القديمة بالظبط.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[--delete-keep oldest]]: من كل مجموعة سيب أقدم ملف وانقل الباقي لفولدر [[_dupes]] (مش مسح)، و [[--dry-run]] الأول.`, done: R`بعد التنفيذ [[find_duplicates.py]] على الفولدر نفسه بيقول «مفيش مكرر»، وكل ملف في [[_dupes]] ليه نسخة أصلية، والمساحة اللي اتوفرت مطبوعة.` },
            { lvl: 'تحدي', t: R`**بيانات حقيقية:** شغّله على فولدر حقيقي عندك (صور أو تحميلات) بـ [[--json]]، واطلع منه: أكبر ٥ مجموعات بالمساحة الضايعة، وأكتر فولدر فيه مكررات.`, done: R`كتبت الأرقام الحقيقية (عدد المجموعات والمساحة الضايعة)، والسكربت كمّل على ملف مقفول أو ممنوع تقراه بتحذير، ومفيش حاجة اتمسحت.` },
          ],
          deep: {
            why: "الصور والفيديوهات المتكررة بتاكل جيجات: backup فوق backup، وتحميل نفس الملف مرتين، ونسخ من الموبايل كذا مرة. والسكربت بيوريك فين وقد إيه قبل ما تمسح بإيدك.",
            how: R`[[hashlib.sha256()]] بياخد bytes على دفعات بـ [[update]] ويطلّع بصمة 64 حرف. أي اختلاف ولو byte واحد بيغيّر البصمة كلها. القراية بـ 1MB في المرة ([[while block := f.read(chunk)]]) عشان فيديو 4GB ميتحمّلش في الذاكرة. ومن Python 3.11 فيه [[hashlib.file_digest(f, "sha256")]] بيعمل نفس اللفة.

[[defaultdict(list)]] بيعمل list فاضية لأي مفتاح جديد، فـ [[append]] على طول.

المرحلتين: [[by_size]] من [[stat()]] بس من غير ما يقرا الملفات. وبعدين hash للمجموعات اللي فيها أكتر من ملف. على آلاف الصور ده الفرق بين ثواني ودقايق.

[[is_symlink()]]: اللينك مش نسخة، ولو اتحسب هيطلع «مكرر» مع الأصل وتمسح الأصل. والملفات الفاضية كلها نفس الـ hash ومالهاش لازمة.

[[Group = list[Path] ]] اسم مختصر للنوع. و [[wasted]] الحجم اللي هيتوفّر لو سبت نسخة واحدة من كل مجموعة.`,
            when: "قبل ما تشتري هارد جديد، أو تنضّف backups قديمة، أو تجمّع صور من كذا جهاز.",
            mistakes: R`مقارنة بالاسم أو بالحجم بس. وتحمّل الملف كله [[read_bytes()]] عشان تعمله hash. و [[md5]] لو الملفات ممكن حد يكون عاملها مخصوص (تصادمات md5 معروفة). والأهم: تزوّد مسح أوتوماتيك. اطبع بس، ولو هتمسح اعمله بـ dry run زي باقي السكربتات.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيلف على كل الملفات تحت فولدر (بأي عمق)، ويطلّع المجموعات اللي **محتواها** واحد حتى لو أسماؤها مختلفة. ومبيمسحش حاجة: بيطبع بس. الفكرة كلها في مرحلتين: الحجم الأول (رخيص)، وبعدين الـ hash (غالي) للي يستاهل بس.

---

## ١. الـ imports واسم النوع

~~~python
import hashlib
import sys
from collections import defaultdict
from pathlib import Path
Group = list[Path]
~~~

| الاسم | بيعمل إيه |
|---|---|
| [[hashlib]] | دوال الـ hash: [[sha256]] و [[md5]] وغيرهم |
| [[sys]] | [[sys.argv]] (الـ arguments) و [[sys.exit]] |
| [[defaultdict]] | dict بيعمل قيمة افتراضية لأي مفتاح جديد |
| [[Path]] | المسارات |

[[Group = list[Path] ]] مش متغير بيانات، ده **اسم مستعار لنوع**: «Group يعني list من Paths». بيخلي [[-> list[Group] ]] تحت أوضح من [[list[list[Path] ] ]].

---

## ٢. يعني إيه hash؟

**hash** دالة بتاخد أي كمية bytes وتطلّع «بصمة» بطول ثابت. [[sha256]] بصمتها 256 bit، بتتكتب 64 حرف hex. نفس المحتوى = نفس البصمة دايمًا، وأي تغيير ولو حرف واحد بيغيّرها كلها. جربت في [[python:3.13-slim]]:

~~~text الناتج
sha256(b"hello\n") = 5891b5b522d5df086d0ff0b110fbd9d21bb4fc7163af34d08286a2e846f6be03
sha256(b"world\n") = e258d248fda94c63753607f7c4494ee0fcbe92f1a76bfdac795c9d84101eb317
sha256(b"")        = e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
~~~

نفس الطول (6 bytes) وبصمة مختلفة خالص. والسطر التالت بصمة الملف **الفاضي**، وهي واحدة لكل الملفات الفاضية، وعشان كده السكربت بيسيبهم.

---

## ٣. الدالة [[sha256]]: بصمة ملف من غير ما تحمّله كله

~~~python
def sha256(path: Path, chunk: int = 1024 * 1024) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while block := f.read(chunk):
            h.update(block)
    return h.hexdigest()
~~~

- [[chunk: int = 1024 * 1024]] parameter ليه قيمة افتراضية: 1MB (1024 × 1024 byte).
- [[hashlib.sha256()]] object فاضي بتغذّيه bytes على دفعات.
- [[path.open("rb")]]: [[r]] قراية و [[b]] binary، يعني bytes زي ما هي من غير ما Python يحاول يفهمها كنص. و [[with]] بتقفل الملف لوحدها لما تخلص.
- [[while block := f.read(chunk):]] الـ [[:=]] اسمه **walrus operator**: بيحط القيمة في [[block]] وبيرجّعها في نفس الوقت للـ [[while]]. [[f.read]] بترجّع 1MB في كل مرة، ولما الملف يخلص بترجّع [[b""]] الفاضي، وده بيتحسب False فاللفة بتقف.
- [[h.update(block)]] يزوّد الحتة على الحساب.
- [[hexdigest()]] البصمة كنص hex (حروف 0-9 و a-f).

ليه مش [[path.read_bytes()]]؟ لأن فيديو 4GB كان هيتحمّل كله في الـ RAM. بالطريقة دي أقصى حاجة في الذاكرة 1MB.

---

## ٤. الدالة [[find_duplicates]]: المرحلتين

### المرحلة ١: جمّع بالحجم

~~~python
by_size = defaultdict(list)
for p in root.rglob("*"):
    if p.is_file() and not p.is_symlink():
        by_size[p.stat().st_size].append(p)
~~~

- [[defaultdict(list)]]: أول ما تطلب مفتاح مش موجود بيعمله list فاضية، فـ [[append]] تشتغل على طول من غير [[if key not in d]]. مثال:

~~~text الناتج
d[6].append("a.txt"); d[6].append("b.txt")   ->   {6: ['a.txt', 'b.txt']}
~~~

- [[root.rglob("*")]]: الـ [[r]] من recursive، يعني كل حاجة تحت الفولدر بكل المستويات.
- [[is_symlink()]]: الـ symlink مش نسخة، ده سهم بيشاور على الأصل. لو اتحسب، هيطلع «مكرر» مع الأصل.
- [[p.stat().st_size]] الحجم بالـ byte، من غير ما يقرا المحتوى. ده سريع جدًا.

### المرحلة ٢: hash للي حجمه متكرر بس

~~~python
by_hash = defaultdict(list)
for size, paths in by_size.items():
    if size == 0 or len(paths) < 2:
        continue
    for p in paths:
        by_hash[sha256(p)].append(p)
~~~

- [[len(paths) < 2]]: حجم مفيش غير ملف واحد بيه = مستحيل يبقى ليه نسخة، فمش هنقراه أصلًا.
- [[size == 0]]: الملفات الفاضية كلها «متطابقة» ومش فارقة.
- الباقي بيتجمّع بالبصمة.

### النتيجة

~~~python
return [sorted(group) for group in by_hash.values() if len(group) > 1]
~~~

المجموعات اللي فيها أكتر من ملف بس، وكل مجموعة مترتبة.

---

## ٥. [[main]]: الطباعة والحساب

~~~python
for group in sorted(groups):
    size = group[0].stat().st_size
    wasted += size * (len(group) - 1)
    print(f"{size:,} bytes x{len(group)}")
    for p in group:
        print("   ", p.relative_to(root))
print(f"{len(groups)} groups, {wasted:,} bytes could be freed")
~~~

- [[wasted]]: لو سبت نسخة واحدة من كل مجموعة، التانيين هيوفّروا [[الحجم × (العدد - 1)]].
- [[{size:,}]]: الـ [[,]] بتحط فاصل آلاف: [[4000006]] بتبقى [[4,000,006]].
- [[print("   ", ...)]]: [[print]] بتحط مسافة بين الحاجات اللي بتاخدها، فالسطر بيبدأ بمسافات (indent).

وآخر سطر في الملف:

~~~python
sys.exit(main(Path(sys.argv[1] if len(sys.argv) > 1 else ".")))
~~~

[[sys.argv[0] ]] اسم السكربت، و [[sys.argv[1] ]] أول argument. لو مفيش، الفولدر الحالي [["."]].

---

## ٦. التشغيل

جهزت فولدر «جرّب» وشغّلته في [[python:3.13-slim]] على Docker:

~~~bash
python3 find_duplicates.py pics
~~~

~~~text الناتج
2,000,000 bytes x3
    2025/beach.jpg
    IMG_0001.jpg
    backup/beach (copy).jpg
6 bytes x2
    a.txt
    backup/a-old.txt
2 groups, 4,000,006 bytes could be freed
~~~

نقرا الناتج:

| الملف | حصله إيه |
|---|---|
| [[beach.jpg]] ونسختين | نفس الحجم ونفس البصمة: مجموعة x3 |
| [[other.jpg]] | نفس حجم beach (2,000,000) بس بصمة تانية: مش ظاهر |
| [[a.txt]] و [[a-old.txt]] | [[hello]] الاتنين: مجموعة x2 |
| [[b.txt]] | [[world]]، نفس الحجم 6، بصمة تانية: مش ظاهر |
| [[empty1]] و [[empty2]] | [[size == 0]]: اتسابوا |

و [[4,000,006]] = نسختين زيادة من beach (2 × 2,000,000) + نسخة زيادة من a.txt (6).

على ويندوز (أوامر التجهيز في Git Bash، والسكربت بـ Python 3.14) نفس المجموعتين ونفس الأرقام، والمسارات بـ [[\]]، والترتيب جوه أول مجموعة [[2025\beach.jpg]] ثم [[backup\beach (copy).jpg]] ثم [[IMG_0001.jpg]]: مقارنة المسارات على ويندوز مش حساسة لحالة الحروف.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[st_size]] الأول | رخيص، وبيستبعد أغلب الملفات من غير قراية |
| [[sha256]] بعده | المحتوى نفسه هو الحكم |
| القراية بـ 1MB | الملفات الضخمة متملاش الـ RAM |
| [[is_symlink()]] و [[size == 0]] | مش نسخ بجد |
| طباعة بس | المسح قرارك انت |`,
          lines: [
            R`الـ docstring بيوصف السكربت: بيلاقي الملفات المكررة بالمحتوى، حتى لو أساميها مختلفة. السكربت مبيستخدمش argparse، فمفيش [[--help]] بيطبعه؛ هو توثيق لمين بيفتح الملف ويقرا الكود.`,
            R`[[hashlib]] بيحسب «بصمة» (hash) لمحتوى الملف. بنستخدم منه [[hashlib.sha256]]: ملفين بنفس البصمة يبقوا عمليًا نفس المحتوى بالظبط، وده أسرع بكتير من إنك تقارن كل ملف بكل ملف byte بـ byte.`,
            R`[[sys]] عشان [[sys.argv]] (الفولدر اللي بيتكتب بعد اسم السكربت) و [[sys.exit]] اللي بيوصّل الـ exit code للشِل.`,
            R`[[defaultdict]] من [[collections]]: dict لو طلبت منه مفتاح مش موجود بيعمله بقيمة افتراضية. بـ [[defaultdict(list)]] تقدر تكتب [[.append]] على طول من غير ما تتأكد الأول إن المفتاح ليه list.`,
            R`[[Path]] عشان [[rglob]] (كل الملفات في كل الفولدرات اللي جوه) و [[stat()]] (الحجم) و [[open]] و [[relative_to]] (المسار القصير في الطباعة).`,
            R`type alias: [[Group]] بقى اسم لنوع «list فيها Path». مبيغيّرش تشغيل الكود، بس بيخلي نوع الرجوع تحت يتقري «list من المجموعات» بدل أقواس جوه أقواس.`,
            R`دالة بترجّع بصمة SHA-256 لملف كنص hex. [[chunk]] حجم الحتة اللي بنقراها كل مرة، وافتراضيه [[1024 * 1024]] = 1MB.`,
            R`بيعمل object فاضي للـ hash. هنفضل نديله bytes حتة حتة لحد آخر الملف، والبصمة في الآخر بتطلع نفس ما لو قريت الملف كله مرة واحدة.`,
            R`بيفتح الملف [["rb"]]: قراية binary. لازم binary لأن [[h.update]] عايز bytes، ولو فتحته text هياخد str ويرمي [[TypeError]]، والصور والفيديو أصلًا مش نص. و [[with]] بيقفل الملف لوحده.`,
            R`[[:=]] (walrus) بيقرا حتة ويحطها في [[block]] ويختبرها في نفس السطر. في آخر الملف [[read]] بترجّع [[b""]] وده False فاللفة تقف. القراية بالحتة بتخلي ملف 10GB ياخد 1MB من الـ RAM بس بدل 10GB.`,
            R`بيضيف الحتة دي على الـ hash. كذا [[update]] على حتت ورا بعض بيدّوا نفس نتيجة [[update]] واحدة على الملف كله.`,
            R`البصمة النهائية كنص hex طوله 64 حرف. نص عشان يبقى مفتاح في dict بسهولة.`,
            R`الدالة الأساسية: بتاخد الفولدر وترجّع list من المجموعات، كل مجموعة ملفات بنفس المحتوى. مبتطبعش ومبتمسحش، بترجّع بيانات بس، و [[main]] هي اللي بتطبع.`,
            R`dict من الحجم (بالـ bytes) للملفات اللي ليها الحجم ده. الحجم بييجي من بيانات الملف من غير ما نقراه، فده الفلتر الرخيص الأول.`,
            R`[[rglob("*")]] بيلف على كل حاجة تحت الفولدر بأي عمق (ملفات وفولدرات وفولدرات جوه فولدرات)، فالشرط اللي بعده لازم يفلتر.`,
            R`ملف عادي بس: [[is_file]] بيسيب الفولدرات، و [[not is_symlink]] بيسيب الـ symlinks. ليه؟ [[is_file]] بيرجّع True للينك اللي بيشاور على ملف، فمن غير الشرط التاني اللينك والملف الأصلي هيطلعوا «نسخ» وهم ملف واحد.`,
            R`[[p.stat().st_size]] الحجم بالـ bytes، والملف بيتضاف لـ list الحجم ده. [[defaultdict]] بيعمل الـ list أول مرة الحجم ده يظهر.`,
            R`dict تاني من البصمة للملفات. هيتملي بس بالملفات اللي عدّت فلتر الحجم.`,
            R`بيلف على كل حجم ومعاه list الملفات اللي ليها الحجم ده بالظبط. [[.items()]] بيدّيك المفتاح والقيمة مع بعض.`,
            R`حجم ظهر مرة واحدة بس معناه إن الملف ده مستحيل يبقى ليه نسخة (النسخة لازم نفس الحجم). والملفات الفاضية (0 bytes) كلها «متطابقة» تقنيًا بس مش نسخ بجد، فبنسيبها.`,
            R`نسيب الحجم ده خالص من غير ما نقرا ولا ملف منه. هنا التوفير الكبير: أغلب الملفات بتتساب هنا من غير قراية.`,
            R`الملفات اللي فاضلة: كل واحد ليه ملف تاني على الأقل بنفس الحجم، فلازم نقرا محتواه عشان نتأكد.`,
            R`بيحسب بصمة الملف ويحطه في مجموعة البصمة دي. ملفين بنفس الحجم ومحتوى مختلف ([[other.jpg]] في المثال) هيقعوا في مجموعتين مختلفتين.`,
            R`بيرجّع المجموعات اللي فيها أكتر من ملف بس (ملف لوحده في بصمته مش مكرر)، وكل مجموعة مترتبة بالمسار عشان الناتج يبقى ثابت.`,
            R`[[main]] بتاخد الفولدر وترجّع الـ exit code. بتنادي [[find_duplicates]] وتطبع النتيجة بشكل يتقري.`,
            R`بيجيب المجموعات. ده الجزء البطيء لأنه بيقرا محتوى الملفات المشكوك فيها.`,
            R`عداد للمساحة اللي هتتوفر لو سبت نسخة واحدة من كل مجموعة ومسحت الباقي.`,
            R`بيلف على المجموعات مترتبة (بأول مسار في كل مجموعة)، فالتقرير بيطلع بنفس الترتيب كل مرة.`,
            R`حجم أول ملف في المجموعة. كلهم نفس الحجم، فواحد كفاية.`,
            R`كل النسخ إلا واحدة هي المساحة المهدورة: ملف 2MB متكرر 3 مرات يبقى 4MB ممكن تتوفر، مش 6.`,
            R`عنوان المجموعة: الحجم و [[x3]] مثلًا لعدد النسخ. [[:,]] بتحط فواصل الآلاف ([[2,000,000]]) عشان الرقم يتقري.`,
            R`لكل نسخة في المجموعة دي، عشان نطبع مسارها تحت العنوان.`,
            R`مسار النسخة بالنسبة للفولدر اللي بدأت منه ([[photos/beach.jpg]] بدل المسار الكامل)، ومتزحلق بمسافات تحت العنوان. [[print]] بيحط مسافة بين الـ arguments، فالإزاحة 3 مسافات + 1.`,
            R`الملخص: عدد المجموعات والمساحة اللي ممكن تتوفر. السكربت بيطبع بس ومبيمسحش: أنهي نسخة تفضل قرارك انت.`,
            R`يرجّع 0: التشغيل نجح، سواء لقى مكرر أو لأ.`,
            R`يشتغل بس لما تشغّل الملف مباشرة، فتقدر تعمل [[import]] لـ [[find_duplicates]] من سكربت تاني من غير ما الطباعة تحصل.`,
            R`لو كتبت فولدر بعد اسم السكربت ياخده، ولو لأ ياخد [["."]] (الفولدر اللي انت فيه). وبعدين [[main]]، والرقم اللي رجع بيروح لـ [[sys.exit]].`,
          ],
          sol: R`الناتج:

[[2,000,000 bytes x3]]
[[    2025/beach.jpg]] و [[    IMG_0001.jpg]] و [[    backup/beach (copy).jpg]]
[[6 bytes x2]]
[[    a.txt]] و [[    backup/a-old.txt]]
[[2 groups, 4,000,006 bytes could be freed]]

[[b.txt]] فيه [[world]] و a.txt فيه [[hello]]، الاتنين 6 bytes، فدخلوا مرحلة الـ hash مع بعض وطلعوا مختلفين. ده بالظبط سبب إن الحجم لوحده مش كفاية. و [[other.jpg]] نفس حجم beach.jpg بالظبط بس محتوى تاني، فبرضه ماظهرش. والملفات الفاضية اتشالت بـ [[size == 0]].

الوقت على الفولدر ده 0.04 ثانية. ولو [[b.txt]] كان حجمه مختلف ماكانش اتعمله hash أصلًا.

وعلى ويندوز (التجهيز في Git Bash) نفس المجموعتين ونفس الأرقام، بس الترتيب جوه أول مجموعة [[2025\beach.jpg]] ثم [[backup\beach (copy).jpg]] ثم [[IMG_0001.jpg]]: الترتيب هناك مش حساس لحالة الحروف، فـ backup قبل IMG.`
        },
        {
          cmd: "clean_old_files.py",
          title: "امسح الملفات الأقدم من N يوم",
          desc: R`logs قديمة، وملفات temp، و backups عدّى عليها شهور: سكربت ياخد الفولدر وعدد الأيام وpattern، ويمسح الملفات اللي آخر تعديل ليها أقدم من كده.

وده سكربت بيمسح، فكل قواعد الأمان: dry run افتراضي و [[--apply]] للمسح، و [[--days]] إجباري (مفيش رقم افتراضي ممكن يبقى غلط)، ورفض الـ home و [[/]]، وملفات بس (مش فولدرات ولا symlinks)، وكل ملف اتمسح يتسجل في الـ log.`,
          example: R`#!/usr/bin/env python3
"""Delete files older than N days. Dry run unless --apply."""
import argparse
import logging
import time
from pathlib import Path
log = logging.getLogger("clean")
def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("folder", type=Path)
    ap.add_argument("--days", type=int, required=True)
    ap.add_argument("--pattern", default="*", help='glob, e.g. "*.log" (default: all files)')
    ap.add_argument("--apply", action="store_true", help="really delete")
    args = ap.parse_args(argv)
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    folder = args.folder.expanduser().resolve()
    if not folder.is_dir() or folder in (Path("/").resolve(), Path.home().resolve()):
        log.error("refusing to clean %s", folder)
        return 2
    cutoff = time.time() - args.days * 86400
    count = freed = 0
    for p in sorted(folder.rglob(args.pattern)):
        if not p.is_file() or p.is_symlink():
            continue
        st = p.stat()
        if st.st_mtime >= cutoff:
            continue
        if args.apply:
            p.unlink()
        log.info("%s %s (%d bytes)", "deleted" if args.apply else "would delete", p.relative_to(folder), st.st_size)
        count += 1
        freed += st.st_size
    log.info("%d files, %.1f KB %s", count, freed / 1024, "freed" if args.apply else "(dry run, add --apply)")
    return 0
if __name__ == "__main__":
    raise SystemExit(main())`,
          try: R`جهّز ملفات بأعمار مختلفة: [[mkdir -p logs/old && head -c 4096 /dev/urandom > logs/app-2026-08-01.log && touch -d "61 days ago" logs/app-2026-08-01.log && head -c 2048 /dev/urandom > logs/old/worker.log && touch -d "40 days ago" logs/old/worker.log && echo x > logs/app.log && touch -d "40 days ago" logs/keep.txt]]. شغّل [[python3 clean_old_files.py logs --days 30 --pattern "*.log"]]، وبعدين بـ [[--apply]]. وجرّب على [[~]]، ومن غير [[--days]]. على ويندوز شغّل أوامر التجهيز في Git Bash ([[touch -d]] هناك شغال)، وجربتها كده ونفس النتيجة، والمسار بيتطبع [[old\worker.log]] و [[refusing to clean C:\Users\...]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** على [[logs]] اللي في الـ «جرّب» بـ [[--days 30 --pattern "*.log"]]: أنهي ملفات هتطلع؟ وليه [[keep.txt]] لأ رغم إنه عمره ٤٠ يوم؟`, done: R`طلع [[app-2026-08-01.log]] و [[old/worker.log]] بس، و [[keep.txt]] ماطلعش عشان الـ pattern [[*.log]]، و [[app.log]] جديد. والمساحة اللي هتتوفر مكتوبة.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** اعمل ملفات في [[tmp_path]] وغيّر عمرها بـ [[os.utime(path, (t, t))]] (من غير [[touch -d]]) بحيث يشتغل على ويندوز ولينكس، واختبر حد الـ ٣٠ يوم بالظبط (٢٩ و ٣٠ و ٣١).`, done: R`الاختبار أخضر على الاتنين، وقررت وكتبت في الاختبار إن ٣٠ بالظبط بتتمسح ولا لأ، والكود ماشي على قرارك.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** شغّل السكربت على [[~]] أو على [[/]] بـ [[--apply]] (من غير ما تأكد). لو السكربت قبل، ضيف حماية.`, done: R`السكربت بيرفض فولدر اليوزر نفسه وجذر الديسك وأي فولدر فيه [[.git]] برسالة واضحة، إلا لو [[--i-know]]، والفحص بعد [[resolve()]].` },
            { lvl: 'تحدي', t: R`**ابني:** [[--keep-min 5]]: حتى لو كل الملفات قديمة، سيب أحدث ٥ دايمًا (عشان فولدر backups ميفضاش لو السكربت اللي بيعمل الـ backup وقف من شهرين).`, done: R`على فولدر فيه ٢٠ ملف كلهم أقدم من ٣٠ يوم، فضل أحدث ٥، و [[--dry-run]] بيقول جنب كل ملف اتساب ليه.` },
          ],
          deep: {
            why: R`فولدر logs على السيرفر بيكبر لحد ما الـ disk يتملي والتطبيق يقف ([[No space left on device]]). سكربت متجدول كل ليلة بيمنع ده. وأي غلطة فيه بتمسح حاجات مهمة، فالحماية مش رفاهية.`,
            how: R`[[required=True]] على option: argparse يرفض من غيره. ومفيش default للأيام قصد: الرقم ده لازم حد يفكر فيه.

[[resolve()]] قبل المقارنة عشان [[logs/../..]] أو لينك ميعدّيش. والمقارنة بـ [[Path("/").resolve()]] و [[Path.home().resolve()]] رفض صريح للأماكن اللي مستحيل تبقى قصدك.

[[cutoff = time.time() - days * 86400]]: [[st_mtime]] و [[time.time()]] الاتنين ثواني من 1970، فالمقارنة رقم برقم من غير datetime.

[[--pattern]] بيروح لـ [[rglob]]، فـ [[*.log]] بيدوّر في الفولدرات اللي تحت كمان. و [[is_symlink()]]: لينك جوه logs بيشاور على ملف بره، [[unlink]] بيمسح اللينك بس، بس الأحسن متلمسوش أصلًا.

[[log.info]] لكل ملف: لما حد يسأل «فين الملف الفلاني؟» الـ log فيه الإجابة. و [[raise SystemExit(main())]] هي هي [[sys.exit(main())]] من غير import.`,
            when: R`logs و temp و backups و screenshots و cache. وفي cron بـ [[--apply]] بعد ما الـ dry run اتجرب وطلع اللي متوقعه.`,
            mistakes: R`الـ default بـ apply. ومن غير فحص للفولدر، ومسار جاي من متغير ممكن يبقى فاضي. ومسح فولدرات بـ rmtree بدل ملفات. و [[st_ctime]] بدل [[st_mtime]]. وتجربة pattern جديد بالـ apply على طول.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيدوّر تحت فولدر على الملفات اللي آخر تعديل ليها أقدم من [[--days]] يوم، وبيعرضها، ولو كتبت [[--apply]] بيمسحها. ولأنه بيمسح، نص الكود حماية: رفض أماكن خطيرة، وأيام إجبارية، و log لكل ملف.

---

## ١. الـ imports والـ logger

~~~python
import argparse
import logging
import time
from pathlib import Path
log = logging.getLogger("clean")
~~~

- [[logging]] بديل [[print]] للسكربتات اللي بتشتغل لوحدها: كل سطر معاه الوقت والمستوى ([[INFO]] و [[ERROR]]).
- [[getLogger("clean")]] logger باسم، بنكتب بيه تحت بـ [[log.info]] و [[log.error]].
- [[time]] عشان [[time.time()]]: الوقت دلوقتي.

---

## ٢. الـ arguments

~~~python
ap.add_argument("folder", type=Path)
ap.add_argument("--days", type=int, required=True)
ap.add_argument("--pattern", default="*", help='glob, e.g. "*.log" (default: all files)')
ap.add_argument("--apply", action="store_true", help="really delete")
args = ap.parse_args(argv)
~~~

| الـ argument | معناه |
|---|---|
| [[folder]] بـ [[type=Path]] | الفولدر، و argparse بيحوّله [[Path]] |
| [[--days]] بـ [[type=int]] | عدد الأيام كرقم صحيح (لو كتبت [[abc]] argparse يرفض) |
| [[required=True]] | option إجباري: من غيره argparse يوقف |
| [[--pattern]] | glob للأسماء، الافتراضي [[*]] = كله |
| [[--apply]] | flag، من غيره عرض بس |

جربته من غير [[--days]]:

~~~text الناتج (exit 2)
usage: clean_old_files.py [-h] --days DAYS [--pattern PATTERN] [--apply]
                          folder
clean_old_files.py: error: the following arguments are required: --days
~~~

ليه مفيش default للأيام؟ لأن أي رقم افتراضي ممكن يبقى غلط لفولدر معيّن، فلازم اللي بيشغّل يفكر فيه ويكتبه.

### الـ logging

~~~python
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
~~~

- [[level=logging.INFO]]: اطبع من INFO وطالع (INFO و WARNING و ERROR)، ومن غيرها INFO مش بيظهر.
- [[format]]: شكل السطر. [[%(asctime)s]] الوقت، و [[%(levelname)s]] المستوى، و [[%(message)s]] الرسالة.

---

## ٣. الحماية

~~~python
folder = args.folder.expanduser().resolve()
if not folder.is_dir() or folder in (Path("/").resolve(), Path.home().resolve()):
    log.error("refusing to clean %s", folder)
    return 2
~~~

- [[expanduser()]] تفك [[~]]، و [[resolve()]] تحوّل المسار لمسار كامل حقيقي: بتشيل [[..]] وبتمشي ورا الـ symlinks. فـ [[logs/../..]] بيطلع اسمه الحقيقي قبل المقارنة.
- [[Path("/").resolve()]] أول النظام، و [[Path.home()]] فولدر اليوزر.
- [[folder in (..., ...)]]: هل الفولدر واحد من الاتنين دول؟
- [[log.error("refusing to clean %s", folder)]]: الـ [[%s]] بيتبدل بـ [[folder]]. ده أسلوب logging: القيمة بتتبعت لوحدها ومش بتتدمج إلا لو السطر هيتطبع فعلًا.
- [[return 2]]: الـ 2 عُرف معناه «استخدام غلط» (argparse نفسه بيخرج بـ 2).

جربت [[~]]:

~~~text لينكس (Docker، اليوزر root)
ERROR refusing to clean /root
~~~

~~~text ويندوز
ERROR refusing to clean C:\Users\ali
~~~

والاتنين exit 2.

---

## ٤. الحد الزمني

~~~python
cutoff = time.time() - args.days * 86400
~~~

- [[time.time()]] الوقت دلوقتي بالثواني من أول 1970 (اسمه **Unix time**). في التجربة كان حوالي [[1791308570]].
- [[86400]] ثواني اليوم: 24 × 60 × 60. فـ 30 يوم = [[2592000]] ثانية.
- [[cutoff]] = اللحظة اللي من 30 يوم. أي ملف آخر تعديل ليه قبلها يبقى قديم.

---

## ٥. اللفة

~~~python
count = freed = 0
for p in sorted(folder.rglob(args.pattern)):
    if not p.is_file() or p.is_symlink():
        continue
    st = p.stat()
    if st.st_mtime >= cutoff:
        continue
~~~

- [[count = freed = 0]] متغيرين بنفس القيمة.
- [[rglob(args.pattern)]] بيدوّر بكل المستويات، فـ [[*.log]] لقى [[old/worker.log]] كمان.
- [[is_file()]] و [[is_symlink()]]: ملفات عادية بس، مش فولدرات ولا لينكات.
- [[st = p.stat()]] بيانات الملف مرة واحدة: [[st_mtime]] (**m**odification **time**، آخر تعديل بالثواني من 1970) و [[st_size]] الحجم.
- [[st_mtime >= cutoff]]: الملف اتعدّل بعد الحد، يعني جديد، سيبه.

### المسح والتسجيل

~~~python
if args.apply:
    p.unlink()
log.info("%s %s (%d bytes)", "deleted" if args.apply else "would delete", p.relative_to(folder), st.st_size)
count += 1
freed += st.st_size
~~~

- [[p.unlink()]] بيمسح الملف (اسمها من نظام يونكس: «فك الاسم عن البيانات»).
- [[%d]] رقم صحيح، و [[%s]] نص.
- [[st.st_size]] من الـ [[stat]] اللي اتعمل **قبل** المسح، لأن بعد [[unlink]] الملف مش موجود تسأله.

### الملخص

~~~python
log.info("%d files, %.1f KB %s", count, freed / 1024, "freed" if args.apply else "(dry run, add --apply)")
~~~

[[%.1f]] رقم عشري برقم واحد بعد العلامة، و [[freed / 1024]] من byte لـ KB.

وآخر الملف [[raise SystemExit(main())]]: نفس [[sys.exit(main())]] بالظبط، من غير ما تعمل import لـ [[sys]].

---

## ٦. التشغيل

جهزت فولدر «جرّب» في [[python:3.13-slim]] على Docker ([[touch -d "61 days ago"]] بيغيّر وقت التعديل للماضي):

| الملف | العمر | [[*.log]]؟ |
|---|---|---|
| [[app-2026-08-01.log]] | 61 يوم | آه |
| [[old/worker.log]] | 40 يوم | آه |
| [[app.log]] | جديد | آه |
| [[keep.txt]] | 40 يوم | لأ |

~~~bash
python3 clean_old_files.py logs --days 30 --pattern "*.log"
~~~

~~~text الناتج
2026-10-06 17:42:50,285 INFO would delete app-2026-08-01.log (4096 bytes)
2026-10-06 17:42:50,285 INFO would delete old/worker.log (2048 bytes)
2026-10-06 17:42:50,285 INFO 2 files, 6.0 KB (dry run, add --apply)
~~~

[[6.0 KB]] = (4096 + 2048) / 1024. وبـ [[--apply]] نفس السطور بـ [[deleted]] و [[6.0 KB freed]]، و [[ls -R logs]] بعدها: [[app.log]] و [[keep.txt]] وفولدر [[old]] فاضي (السكربت بيمسح ملفات بس، مش فولدرات).

على ويندوز (التجهيز في Git Bash، والسكربت بـ Python 3.14) نفس الملفين ونفس الأرقام، والمسار [[old\worker.log]].

---

## الخلاصة

| الحماية | الكود |
|---|---|
| عرض قبل المسح | [[--apply]] |
| مفيش رقم أيام افتراضي | [[required=True]] |
| مش الـ home ولا [[/]] | [[resolve()]] + المقارنة |
| ملفات عادية بس | [[is_file()]] و [[not is_symlink()]] |
| أثر لكل ملف | [[log.info]] |

والفكرة نفسها: [[st_mtime]] أقل من [[time.time() - days * 86400]] = قديم.`,
          lines: [
            R`الـ docstring: بيمسح الملفات الأقدم من N يوم، والافتراضي dry run لحد [[--apply]]. بيتبعت لـ argparse كـ [[description]]، فبيظهر في [[--help]]، ودي أهم حاجة لازم اللي بيشغّله يعرفها قبل ما يمسح.`,
            R`[[argparse]] بيقرا الفولدر و [[--days]] و [[--pattern]] و [[--apply]]، وبيرفض لوحده لو [[--days]] ناقص أو مش رقم.`,
            R`[[logging]] بدل [[print]]: كل سطر بييجي بالوقت ومستوى الرسالة (INFO و ERROR)، ودي اللي محتاجها لما السكربت يشتغل من cron بالليل وتقرا الأثر الصبح.`,
            R`[[time]] عشان [[time.time()]]: الوقت دلوقتي بالثواني من سنة 1970، بنفس الوحدة اللي [[st_mtime]] بتاع الملف متسجّل بيها، فنقدر نطرح ونقارن على طول.`,
            R`[[Path]] عشان [[rglob]] (الملفات في كل الفولدرات اللي جوه) و [[stat]] (العمر والحجم) و [[unlink]] (المسح) و [[resolve]] (المسار الحقيقي الكامل).`,
            R`logger باسم [["clean"]]. الاسم بيفرّق رسايل السكربت ده عن رسايل أي مكتبة تانية لو حبيت تظبط كل واحد لوحده، و [[log]] ده اللي هنكتب بيه تحت.`,
            R`[[main]] بتاخد [[argv]] اختياري: [[None]] يعني اقرا من [[sys.argv]]، و list يعني اختبار بيبعت arguments بإيده. وبترجّع رقم الـ exit code.`,
            R`بيعمل الـ parser، و [[description=__doc__]] بيخلي [[--help]] يطبع الـ docstring اللي فوق.`,
            R`الفولدر اللي هيتنضّف، positional وإجباري، و [[type=Path]] بيحوّله [[Path]] على طول.`,
            R`[[type=int]] بيحوّل [["30"]] لرقم ويرفض [[abc]]. و [[required=True]] مع option قصد: مفيش عدد أيام «افتراضي» آمن للمسح، فلازم تكتبه بنفسك وانت واخد بالك. من غيره argparse يقف بـ exit 2.`,
            R`glob بيحدد أنهي ملفات تتشاف، زي [[*.log]]، والافتراضي [[*]] = كل الملفات. ولأننا بنستخدمه مع [[rglob]] تحت، الـ pattern بيتطبق في كل الفولدرات اللي جوه كمان.`,
            R`flag: من غيره السكربت بيقول «هيمسح إيه» بس. المسح الحقيقي محتاج تكتب [[--apply]] بنفسك، فغلطة في المسار أو الأيام تبان في الـ dry run قبل ما ملف يضيع.`,
            R`بيقرا الـ arguments ويرجّع [[args]]. لو [[--days]] ناقص أو مش رقم، argparse يطبع error ويخرج هنا قبل أي حاجة.`,
            R`بيظبط الـ logging: [[level=logging.INFO]] عشان رسايل INFO تظهر (الافتراضي WARNING وفوق بس)، و [[format]] بيحط الوقت ([[asctime]]) والمستوى قبل كل رسالة. الرسايل بتطلع على stderr افتراضيًا.`,
            R`[[expanduser]] بتفك [[~]]، و [[resolve()]] بتحوّل المسار لمسار كامل حقيقي (بتحل [[..]] والـ symlinks). من غيرها [[.]] أو [[../..]] ممكن يبقوا هم الـ home ومش هنعرف نقارن في السطر الجاي.`,
            R`فحص أمان قبل أي مسح: لو المسار مش فولدر موجود، أو هو جذر الديسك ([[Path("/").resolve()]]، اللي على ويندوز بيطلع جذر الدرايف زي C:)، أو فولدر الـ home نفسه، يرفض. [[--days 30]] على الـ home كانت هتمسح شغل شهور.`,
            R`بيسجّل السبب بمستوى ERROR ومعاه المسار، عشان تعرف رفض ليه. [[%s]] بتتملي بـ [[folder]]: logging بيعمل الـ formatting بنفسه، فبنبعت القيمة كـ argument مش f-string.`,
            R`يخرج بـ 2، نفس الرقم اللي argparse بيستخدمه لما الاستخدام نفسه غلط، فاللي بيناديه يفرّق بينه وبين فشل تاني.`,
            R`الحد الفاصل بالثواني: دلوقتي ناقص N يوم ([[86400]] ثانية في اليوم). أي ملف آخر تعديل ليه قبل الرقم ده يبقى «قديم».`,
            R`عدادين بيبدأوا بصفر في سطر واحد: [[count]] عدد الملفات و [[freed]] مجموع أحجامها بالـ bytes، للملخص في الآخر.`,
            R`[[rglob(args.pattern)]] بيجيب كل اللي ماشي على الـ pattern في الفولدر وكل اللي جواه ([[old/worker.log]] كمان). [[sorted]] بيثبّت الترتيب، وبيخلّص البحث كله قبل ما نبدأ نمسح.`,
            R`نسيب الفولدرات (اسمها ممكن يمشي على [[*]])، والـ symlinks: [[stat]] بيقرا عمر الملف اللي اللينك بيشاور عليه، بس [[unlink]] بيمسح اللينك نفسه، فالحسبة هتبقى على حاجة والمسح على حاجة تانية.`,
            R`نسيب الحاجة دي وننط للي بعدها من غير ما نمسح أو نعد.`,
            R`بيقرا بيانات الملف مرة واحدة (التاريخ والحجم)، ونستخدمهم من [[st]] تحت بدل ما نسأل الديسك كذا مرة.`,
            R`[[st_mtime]] آخر مرة الملف اتعدّل. لو بعد الحد أو عنده بالظبط، الملف جديد.`,
            R`الملف جديد فيتساب: لا بيتمسح ولا بيتحسب في الملخص.`,
            R`المسح الحقيقي جوه الـ if ده بس: من غير [[--apply]] السطر اللي جواه مبيتنفذش، وباقي اللفة (السجل والعد) بيشتغل عادي عشان الـ dry run يوريك الصورة كاملة.`,
            R`[[unlink()]] بتمسح الملف نهائي، مش بتوديه الـ Recycle Bin أو الـ Trash، فمفيش رجوع.`,
            R`سطر لكل ملف: [[deleted]] أو [[would delete]]، ومساره بالنسبة للفولدر، وحجمه. ده الأثر اللي هتراجعه لو حد سأل «الملف الفلاني راح فين».`,
            R`زوّد العداد. في الـ dry run الرقم ده معناه «هيتمسح كام ملف»، ومع [[--apply]] «اتمسح كام».`,
            R`زوّد حجم الملف على المجموع، عشان الملخص يقول المساحة اللي اتوفرت أو هتتوفر.`,
            R`الملخص: العدد، والمساحة بالـ KB ([[freed / 1024]] و [[%.1f]] رقم واحد بعد العلامة)، وبعدها [[freed]] أو تذكير إن ده dry run ومحتاج [[--apply]].`,
            R`نجح: يرجّع 0، سواء مسح حاجة أو ملقاش ملفات قديمة.`,
            R`يشتغل بس لما تشغّل الملف مباشرة؛ الاختبار بيعمل [[import]] وينادي [[main]] بـ list arguments بنفسه.`,
            R`نفس [[sys.exit(main())]] بالظبط، بس من غير ما نحتاج [[import sys]] (السكربت ده مستوردهوش). الرقم اللي [[main]] رجعته (0 أو 2) بيبقى الـ exit code.`,
          ],
          sol: R`الـ dry run:

[[2026-10-01 16:16:08,424 INFO would delete app-2026-08-01.log (4096 bytes)]]
[[2026-10-01 16:16:08,424 INFO would delete old/worker.log (2048 bytes)]]
[[2026-10-01 16:16:08,424 INFO 2 files, 6.0 KB (dry run, add --apply)]]

و [[ls -R logs]] بعده الأربعة موجودين. بـ [[--apply]] نفس السطرين بـ [[deleted]] و [[6.0 KB freed]]، وفضل [[app.log]] (جديد) و [[keep.txt]] (قديم بس مش [[.log]]).

[[~]]: [[ERROR refusing to clean /home/...]] (الـ home بتاعك) و exit 2.
من غير [[--days]]: [[error: the following arguments are required: --days]] و exit 2.`
        },
        {
          cmd: "json_to_csv.py",
          title: "تقرير CSV واحد من فولدر ملفات JSON",
          desc: R`نظام بيطلّع كل طلب في ملف JSON، والمحاسب عايز شيت Excel فيه كل الطلبات. السكربت بيقرا كل ملف، ويطلّع الحقول اللي محتاجها (حتى لو جوه objects متداخلة)، ويحسب الإجمالي، ويكتب CSV واحد بـ [[utf-8-sig]] عشان Excel.

والملف البايظ أو الناقص ميوقّعش التقرير كله: بيتسجّل على stderr ويتساب، وباقي الملفات تكمل.`,
          example: R`#!/usr/bin/env python3
"""Turn a folder of order JSON files into one CSV report (opens fine in Excel)."""
import csv
import json
import sys
from pathlib import Path
FIELDS = ["id", "customer", "city", "items", "total", "file"]
def load(path: Path) -> dict | None:
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError) as e:
        print(f"skip {path.name}: {e}", file=sys.stderr)
        return None
    customer = data.get("customer") or {}
    items = data.get("items") or []
    return {
        "id": data.get("id"),
        "customer": customer.get("name", ""),
        "city": customer.get("city", ""),
        "items": len(items),
        "total": round(sum(i["price"] * i.get("qty", 1) for i in items), 2),
        "file": path.name,
    }
def main(src: Path, out: Path) -> int:
    rows = [row for p in sorted(src.glob("*.json")) if (row := load(p))]
    rows.sort(key=lambda r: r["total"], reverse=True)
    with out.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(rows)
    print(f"{len(rows)} orders -> {out}, grand total {sum(r['total'] for r in rows):,.2f}")
    return 0
if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("usage: json_to_csv.py FOLDER [OUT.csv]")
    sys.exit(main(Path(sys.argv[1]), Path(sys.argv[2] if len(sys.argv) > 2 else "report.csv")))`,
          try: R`اعمل فولدر [[orders]] بالأوامر اللي في الحل (3 طلبات سليمة، واحد منهم من غير city و items فاضية، وملف رابع مقطوع). شغّل [[python3 json_to_csv.py orders]] و [[cat report.csv]]. وبعدين زوّد عمود [[top_sku]] فيه الـ sku الأغلى في الطلب.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا:** شغّله على [[orders]] بتاع الحل. الملف المقطوع والطلب اللي مفيهوش city حصلهم إيه؟ وفين الرسايل دي، stdout ولا stderr؟`, done: R`المقطوع اتطبع كتحذير على stderr بالاسم والسبب ومادخلش التقرير، والطلب من غير city دخل وخانته فاضية، و [[> out.txt]] مسك التقرير بس.` },
            { lvl: 'تطبيق', t: R`**ابني:** زوّد عمود [[top_sku]] (أغلى item في الطلب) وعمود [[items_count]]، والطلب اللي [[items]] بتاعه فاضية ياخد [[-]] و [[0]].`, done: R`العمودين في التقرير ومطابقين لحساب بإيدك على ٣ طلبات، والطلب الفاضي مبيوقّعش [[max()]].` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** ولّد ١٠٠٠ ملف طلب عشوائي بـ [[random]] و seed ثابت (عملا وأسعار ومدن)، وشغّل السكربت، وبعدين افتح الـ CSV في Excel أو LibreOffice.`, done: R`١٠٠٠ صف والإجمالي في آخر سطر مطابق لـ [[sum]] في Python، والعربي سليم، والوقت الكلي مكتوب.` },
            { lvl: 'تحدي', t: R`**refactor:** افصل السكربت لـ ٣ دوال: [[load_orders(folder)]] و [[to_rows(orders)]] و [[write_csv(rows, out)]]، واكتب اختبار لكل واحدة لوحدها.`, done: R`ناتج السكربت قبل وبعد متطابق بالبايت، و [[to_rows]] بتتختبر من غير أي ملفات، والتلات اختبارات خضرا.` },
          ],
          deep: {
            why: "export من نظام، أو responses API متخزنة، أو ملفات إعدادات لكل جهاز: بيانات JSON متفرقة، والناس عايزاها في جدول. ده من أكتر السكربتات اللي هتكتبها في أي شغل.",
            how: R`[[load]] بترجّع dict جاهز للـ CSV أو [[None]] لو الملف بايظ. فصل القراية عن الكتابة بيخلي كل جزء سهل يتختبر.

[[data.get("customer") or {}]]: لو المفتاح مش موجود أو قيمته [[null]] في الـ JSON، خد dict فاضي، فـ [[.get("name", "")]] بعدها ميقعش. نفس الفكرة لـ items.

[[sum(i["price"] * i.get("qty", 1) for i in items)]]: qty اختيارية وافتراضيها 1. و [[round(..., 2)]] عشان [[0.1 + 0.2]] (ولو فلوس بجد: [[Decimal]]).

[[[row for p in ... if (row := load(p))] ]]: الـ walrus [[:=]] بيحسب load مرة واحدة ويستخدم النتيجة في الشرط وفي الـ list. ولو load رجّعت None الصف بيتشال.

[[utf-8-sig]] عشان Excel (درس «csv و utf-8-sig»). و [[{...:,.2f}]] بفواصل آلاف ورقمين عشريين.`,
            when: "أي تجميع لبيانات من ملفات كتير في جدول واحد.",
            mistakes: R`[[data["customer"]["city"] ]] مباشرة فأول طلب ناقص يوقّع الكل. وملف بايظ يوقف التقرير بدل ما يتساب ويتسجل. و [[utf-8]] بدل [[utf-8-sig]]. والأرقام تفضل floats بكسور طويلة زي [[275.99999999999997]].`
          },
          teach: R`## السكربت بيعمل إيه؟

بيقرا كل ملف [[.json]] في فولدر (كل ملف = طلب واحد)، ويطلّع منه صف واحد فيه الحقول المهمة، ويكتب كل الصفوف في ملف CSV واحد يتفتح في Excel. الملف البايظ بيتساب برسالة، ومش بيوقّع الباقي.

---

## الأول: شكل البيانات اللي داخلة

أوامر «الحل» بتعمل ٤ ملفات. ده واحد منهم:

~~~json
{"id": 1001,
 "customer": {"name": "سارة", "city": "القاهرة"},
 "items": [{"sku": "A1", "price": 120.5, "qty": 2}, {"sku": "B7", "price": 35}]}
~~~

- **object** بين [[{}]] في JSON بيبقى **dict** في Python، و **array** بين قوسين مربعين بيبقى **list**.
- [[customer]] object جوه object (متداخل)، و [[items]] list من objects.
- المنتج التاني من غير [[qty]]، والطلب 1003 من غير [[city]] و [[items]] فاضية، والملف 1004 مقطوع في النص.

---

## ١. الـ imports والأعمدة

~~~python
import csv
import json
import sys
from pathlib import Path
FIELDS = ["id", "customer", "city", "items", "total", "file"]
~~~

[[csv]] للكتابة، و [[json]] للقراية. و [[FIELDS]] أسماء الأعمدة **بالترتيب** اللي هتظهر بيه في الشيت.

---

## ٢. الدالة [[load]]: ملف واحد لصف واحد

~~~python
def load(path: Path) -> dict | None:
~~~

[[dict | None]] معناها «بترجّع dict، أو None». الـ [[|]] هنا «أو» في الأنواع.

### القراية جوه try

~~~python
try:
    data = json.loads(path.read_text(encoding="utf-8"))
except (json.JSONDecodeError, UnicodeDecodeError) as e:
    print(f"skip {path.name}: {e}", file=sys.stderr)
    return None
~~~

نفكها من جوه لبرة:

1. [[path.read_text(encoding="utf-8")]] الملف كنص، وبنحدد الـ encoding صريح (على ويندوز الافتراضي ممكن يبقى حاجة تانية).
2. [[json.loads(...)]]: الـ [[s]] من string، يعني «حوّل النص ده لـ Python». ([[json.load]] من غير s بتاخد ملف مفتوح.)
3. لو النص مش JSON سليم: [[JSONDecodeError]]. ولو الملف مش UTF-8: [[UnicodeDecodeError]]. الاتنين جوه tuple عشان [[except]] واحد يمسكهم.
4. [[as e]] الـ error نفسه، ولما يتطبع بيبقى رسالته.
5. [[file=sys.stderr]] الرسالة على قناة الأخطاء، فـ [[> out.txt]] مش هيبلعها.

### الحقول المتداخلة من غير ما يقع

~~~python
customer = data.get("customer") or {}
items = data.get("items") or []
~~~

- [[data["customer"] ]] بالأقواس المربعة بيرمي [[KeyError]] لو المفتاح مش موجود. [[data.get("customer")]] بيرجّع [[None]] بدل كده.
- [[or {}]]: لو الناتج None (أو الـ JSON فيه [[null]])، خد dict فاضي. فـ [[customer.get("city", "")]] بعدها دايمًا شغالة، وترجّع [[""]] لو مفيش.

~~~text الناتج (جربته في python:3.13-slim)
{"customer": None}.get("customer") or {}   ->   {}
{}.get("name", "")                          ->   ''
~~~

### الصف

~~~python
return {
    "id": data.get("id"),
    "customer": customer.get("name", ""),
    "city": customer.get("city", ""),
    "items": len(items),
    "total": round(sum(i["price"] * i.get("qty", 1) for i in items), 2),
    "file": path.name,
}
~~~

سطر [[total]] من جوه لبرة:

| الحتة | بتعمل إيه |
|---|---|
| [[i.get("qty", 1)]] | الكمية، ولو مش موجودة 1 |
| [[i["price"] * ...]] | سعر المنتج في كميته |
| [[... for i in items]] | لكل منتج (generator) |
| [[sum(...)]] | اجمعهم. على list فاضية بيرجّع 0 |
| [[round(..., 2)]] | رقمين بعد العلامة |

ليه [[round]]؟ الأرقام العشرية في الكمبيوتر مش مظبوطة 100%: [[0.1 + 0.2]] بيطلع [[0.30000000000000004]]، و [[round(..., 2)]] بيرجّعها [[0.3]]. للفلوس بجد استخدم [[Decimal]].

للطلب 1001: [[120.5 × 2 + 35 × 1 = 276.0]].

---

## ٣. [[main]]: الصفوف والكتابة

~~~python
rows = [row for p in sorted(src.glob("*.json")) if (row := load(p))]
~~~

- [[sorted(src.glob("*.json"))]] ملفات الـ JSON بالترتيب.
- [[(row := load(p))]]: الـ walrus بيحسب [[load]] **مرة واحدة**، ويحط النتيجة في [[row]]، ويرجّعها للـ [[if]]. لو [[None]] الشرط بيفشل والصف بيتساب.
- [[row for ...]] الصف نفسه بيدخل الـ list.

~~~python
rows.sort(key=lambda r: r["total"], reverse=True)
~~~

- [[lambda r: r["total"] ]] دالة صغيرة من غير اسم: «من الصف، هات الـ total». [[sort]] بيرتب بالقيمة دي.
- [[reverse=True]] من الأكبر للأصغر.

### الكتابة

~~~python
with out.open("w", newline="", encoding="utf-8-sig") as f:
    writer = csv.DictWriter(f, fieldnames=FIELDS)
    writer.writeheader()
    writer.writerows(rows)
~~~

| الحتة | ليه |
|---|---|
| [["w"]] | كتابة (بيمسح القديم) |
| [[newline=""]] | موديول csv بيكتب نهايات السطور بنفسه. من غيرها على ويندوز بيطلع سطر فاضي بين كل صفين |
| [[utf-8-sig]] | UTF-8 وفي أوله 3 bytes اسمهم **BOM**. Excel بيشوفهم فيعرف إن الملف UTF-8 والعربي يظهر صح |
| [[DictWriter]] | بياخد dicts ويحط كل قيمة في عمودها حسب [[fieldnames]] |
| [[writeheader()]] | بيكتب أول سطر في الملف: أسماء الأعمدة من [[fieldnames]] بالترتيب، فالشيت يبدأ بعناوين مش ببيانات |
| [[writerows(rows)]] | بيكتب كل الـ dicts اللي في [[rows]]، سطر لكل طلب، وبيحط التنصيص لوحده حوالين أي قيمة فيها فاصلة |

### الملخص

~~~python
print(f"{len(rows)} orders -> {out}, grand total {sum(r['total'] for r in rows):,.2f}")
~~~

[[:,.2f]]: فاصل آلاف ([[,]]) ورقمين عشريين ([[.2f]]): [[1275.99]] بيبقى [[1,275.99]].

### آخر الملف

~~~python
if len(sys.argv) < 2:
    sys.exit("usage: json_to_csv.py FOLDER [OUT.csv]")
sys.exit(main(Path(sys.argv[1]), Path(sys.argv[2] if len(sys.argv) > 2 else "report.csv")))
~~~

[[sys.exit("نص")]] بيطبع النص على stderr ويخرج بـ 1. والملف التاني اختياري، وافتراضيه [[report.csv]].

---

## ٤. التشغيل

في [[python:3.13-slim]] على Docker، بعد أوامر «الحل»:

~~~bash
python3 json_to_csv.py orders
cat report.csv
~~~

~~~text الناتج
skip 1004.json: Expecting value: line 2 column 1 (char 26)
3 orders -> report.csv, grand total 1,275.99
id,customer,city,items,total,file
1002,Omar,Alex,1,999.99,1002.json
1001,سارة,القاهرة,2,276.0,1001.json
1003,Mona,,0,0,1003.json
~~~

- [[1004.json]] اتساب برسالة، والباقي كمل. [[char 26]] لأن الملف كله [[{"id": 1004, "customer": ]] (25 حرف) وبعده سطر جديد، فالملف 26 حرف، والـ JSON خلص عند الحرف رقم 26 (العد من صفر) قبل ما قيمة [[customer]] تيجي.
- [[1003]]: [[city]] فاضية ([[,,]])، و [[items]] صفر، و [[total]] صفر: من غير أي crash.
- الترتيب بالـ total من الأكبر.
- و [[od -c report.csv]] بيوري أول 3 bytes [[357 273 277]] (يعني [[EF BB BF]]): ده الـ BOM.

ومن غير فولدر: [[usage: json_to_csv.py FOLDER [OUT.csv] ]] و exit 1.

### على ويندوز

| عملت الملفات بـ | النتيجة |
|---|---|
| PowerShell 7 ([[pwsh]]) | نفس الناتج بالظبط |
| Windows PowerShell 5.1 | [[skip 1001.json: 'utf-8' codec can't decode byte 0xff in position 0]] لكل الملفات، و [[0 orders]] |

ليه؟ الـ [[>]] في 5.1 بيكتب UTF-16، وأول byte فيه [[0xff]]، فـ [[read_text(encoding="utf-8")]] بيرفضه، والسكربت بيسيب الملف زي ما اتصمم بالظبط بدل ما يقع.

---

## الخلاصة

| المشكلة | الحل في الكود |
|---|---|
| ملف بايظ | [[try/except]] في [[load]] ← skip |
| حقل ناقص أو [[null]] | [[.get(...) or {}]] بيبدّل الناقص أو [[null]] بـ dict فاضي، و [[.get(key, default)]] بيدّي قيمة افتراضية بدل [[KeyError]] |
| كسور طويلة | [[round(..., 2)]] |
| العربي في Excel | [[utf-8-sig]] |
| سطور فاضية على ويندوز | [[newline=""]] |`,
          lines: [
            R`الـ docstring بيوصف السكربت: فولدر ملفات JSON يبقى CSV واحد بيتفتح صح في Excel. السكربت مبيستخدمش argparse، فـ [[--help]] مش هيطبعه؛ وتحت لو نسيت الفولدر بيطبع سطر usage مكتوب بإيده.`,
            R`[[csv]] بيكتب الـ CSV صح: بيحط علامات تنصيص حوالين القيمة اللي فيها فاصلة أو سطر جديد بدل ما العمود يتكسر. بنستخدم منه [[csv.DictWriter]].`,
            R`[[json]] بنستخدم منه [[json.loads]] اللي بتحوّل نص JSON لـ dict و list، و [[json.JSONDecodeError]] اللي بيترمي لما الملف بايظ.`,
            R`[[sys]] عشان [[sys.argv]] (الفولدر واسم ملف الناتج)، و [[sys.stderr]] لرسايل الـ skip، و [[sys.exit]].`,
            R`[[Path]] عشان [[glob("*.json")]] و [[read_text]] و [[open]] للكتابة و [[name]] (اسم الملف في التقرير).`,
            R`أسماء الأعمدة بالترتيب اللي هتظهر بيه في Excel. [[DictWriter]] بيستخدمها للعناوين ولترتيب القيم، فلو عايز تغيّر ترتيب الأعمدة بتغيّره هنا بس.`,
            R`دالة بتقرا ملف واحد وترجّع صف واحد (dict)، أو [[None]] لو الملف بايظ. [[dict | None]] بيقول ده في الـ type hint، فاللي بيناديها عارف إنه لازم يتعامل مع [[None]].`,
            R`بنحاول نقرا ونفسّر الملف، ولو وقع هنتصرّف في [[except]] بدل ما الـ error يوقّع التقرير كله.`,
            R`[[read_text(encoding="utf-8")]] بيقرا الملف كنص، و [[json.loads]] بيحوّله dict. الـ encoding مكتوب صريح عشان على ويندوز الافتراضي ممكن ميبقاش UTF-8 والعربي يبوظ.`,
            R`نوعين errors بس: [[JSONDecodeError]] (الملف مش JSON سليم، زي فاصلة زيادة أو ملف مقطوع) و [[UnicodeDecodeError]] (الملف مش UTF-8، زي ملفات Windows PowerShell 5.1). أي error تاني هيوقف السكربت عشان يبان.`,
            R`بيطبع اسم الملف والسبب على [[stderr]]، فتعرف أنهي ملف اتساب وليه وتصلّحه، من غير ما الرسالة تتخلط بسطر الملخص.`,
            R`يرجّع [[None]]: «مفيش صف من الملف ده»، و [[main]] هتسيبه وتكمّل باقي الملفات.`,
            R`[[data.get("customer")]] بيرجّع [[None]] لو المفتاح مش موجود بدل ما يرمي [[KeyError]]، و [[or {}]] بيبدّل [[None]] (أو [[null]] في الـ JSON) بـ dict فاضي، فـ [[customer.get(...)]] تحت متقعش.`,
            R`نفس الفكرة للمنتجات: لو مش موجودة أو [[null]] تبقى list فاضية، فـ [[len]] يدّي 0 و [[sum]] يدّي 0 بدل ما يقعوا.`,
            R`بيرجّع dict هو الصف، والمفاتيح بنفس أسماء [[FIELDS]] بالظبط: [[DictWriter]] بيرمي [[ValueError]] لو لقى مفتاح مش في [[fieldnames]].`,
            R`رقم الطلب. [[.get]] بيرجّع [[None]] لو مش موجود، و [[csv]] بيكتب [[None]] كخانة فاضية.`,
            R`اسم العميل من جوه الـ object المتداخل [[customer]]، والافتراضي [[""]] لو الاسم ناقص.`,
            R`المدينة من نفس [[customer]]، وبرضه نص فاضي لو ناقصة، فالعمود يفضل موجود في كل الصفوف.`,
            R`عدد المنتجات في الطلب، مش المنتجات نفسها: خانة CSV واحدة مينفعش يبقى فيها list.`,
            R`الإجمالي: لكل منتج السعر في الكمية ([[qty]] افتراضيها 1 لو مش مكتوبة)، والكل بيتجمع. [[round(..., 2)]] عشان [[0.1 + 0.2]] بيطلع [[0.30000000000000004]]. خلي بالك: منتج من غير [[price]] هيرمي [[KeyError]] ومش متمسك، فالسكربت كله هيقف.`,
            R`اسم ملف الـ JSON نفسه، عشان لو رقم في التقرير غريب ترجع للملف الأصلي على طول.`,
            R`قفلة الـ dict بتاع الصف.`,
            R`[[main]] بتاخد فولدر الـ JSON ومسار الـ CSV، وترجّع الـ exit code.`,
            R`بيلف على ملفات [[*.json]] مترتبة، ولكل واحد بينادي [[load]] مرة واحدة ويحط النتيجة في [[row]] بالـ walrus [[:=]]. الـ [[if]] بيسيب الـ [[None]]، فالـ list فيها الصفوف السليمة بس.`,
            R`بيرتّب الصفوف بالإجمالي من الأكبر للأصغر ([[reverse=True]])، فأكبر الطلبات تبقى فوق في الشيت. [[key]] بيقول رتّب بإيه: هنا بخانة [[total]] في كل صف.`,
            R`بيفتح الـ CSV للكتابة ([["w"]] بيمسح القديم). [[newline=""]] عشان [[csv]] هو اللي يكتب نهايات السطور (من غيرها على ويندوز بيطلع سطر فاضي بين كل صفين)، و [[utf-8-sig]] بيحط BOM في أول الملف فـ Excel يعرف إنه UTF-8 والعربي يظهر صح.`,
            R`[[DictWriter]] بياخد dicts ويحط كل قيمة في عمودها حسب [[fieldnames]]، فترتيب المفاتيح جوه الـ dict مش مهم.`,
            R`بيكتب أول سطر: أسماء الأعمدة من [[FIELDS]]. من غيره الشيت هيبدأ بالبيانات على طول ومحدش هيعرف كل عمود إيه.`,
            R`بيكتب كل الصفوف مرة واحدة، سطر CSV لكل dict، وبيحط التنصيص لوحده حوالين أي قيمة فيها فاصلة.`,
            R`ملخص على الشاشة: عدد الطلبات ومكان الملف والمجموع الكلي. [[:,.2f]] بتحط فواصل الآلاف ورقمين بعد العلامة ([[12,345.50]]).`,
            R`نجح، حتى لو فيه ملفات اتسابت؛ الملفات دي ظهرت على stderr.`,
            R`الجزء ده بيشتغل بس لما تشغّل الملف مباشرة، مش لما سكربت تاني يعمل [[import]] عشان يستخدم [[load]].`,
            R`[[sys.argv]] أوله اسم السكربت نفسه، فطوله أقل من 2 معناه إنك مكتبتش الفولدر.`,
            R`[[sys.exit]] بنص (مش رقم) بيطبع النص على stderr ويخرج بـ 1، فده سطر usage وخروج بفشل في نفس الوقت.`,
            R`بيشغّل [[main]] بالفولدر (أول argument)، والـ CSV من تاني argument لو موجود وإلا [[report.csv]] في الفولدر اللي انت فيه، ويبعت الرقم لـ [[sys.exit]].`,
          ],
          sol: R`الناتج:

[[skip 1004.json: Expecting value: line 2 column 1 (char 26)]] (على stderr)
[[3 orders -> report.csv, grand total 1,275.99]]

و report.csv:

[[id,customer,city,items,total,file]]
[[1002,Omar,Alex,1,999.99,1002.json]]
[[1001,سارة,القاهرة,2,276.0,1001.json]]
[[1003,Mona,,0,0,1003.json]]

الطلب 1003 من غير city و items فاضية طلع صف عادي بدل ما يوقّع السكربت. و [[1001]] = [[120.5 × 2 + 35]].

أوامر الحل شغالة زي ما هي في PowerShell 7 كمان (جربتها وطلع نفس الناتج). بس في Windows PowerShell 5.1 الـ [[>]] بيكتب الملفات UTF-16، فالسكربت هيقول [[skip 1001.json: 'utf-8' codec can't decode byte 0xff in position 0: invalid start byte]] لكل ملف: اعملها من PowerShell 7 أو Git Bash.

[[top_sku]]: ضيفه لـ FIELDS، وفي الـ dict: [["top_sku": max(items, key=lambda i: i["price"])["sku"] if items else ""]]. للطلب 1001 بيطلع [[A1]].`,
          solCode: R`mkdir orders
echo '{"id": 1001, "customer": {"name": "سارة", "city": "القاهرة"}, "items": [{"sku": "A1", "price": 120.5, "qty": 2}, {"sku": "B7", "price": 35}]}' > orders/1001.json
echo '{"id": 1002, "customer": {"name": "Omar", "city": "Alex"}, "items": [{"sku": "C3", "price": 999.99}]}' > orders/1002.json
echo '{"id": 1003, "customer": {"name": "Mona"}, "items": []}' > orders/1003.json
echo '{"id": 1004, "customer": ' > orders/1004.json`
        },
        {
          cmd: "uptime_check.py",
          title: "تشيّك إن مواقعك شغالة",
          desc: R`لستة روابط في [[urls.txt]]، والسكربت بيطلب كل واحد ويطبع [[UP]] والوقت أو [[DOWN]] والسبب، ويخرج بـ 1 لو أي واحد واقع، فـ cron أو CI يعرفوا.

مكتوب بـ [[urllib]] من المكتبة الأساسية بس، فيشتغل على أي سيرفر فيه Python من غير venv ولا pip. ونسخة بتشيّك على ١٠٠ رابط مع بعض في ثانية في درس «concurrent.futures» في المستوى ٣.`,
          example: R`#!/usr/bin/env python3
"""Check a list of URLs; exit 1 if any is down. Standard library only."""
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
def check(url: str, timeout: float = 5) -> tuple[bool, str]:
    req = urllib.request.Request(url, headers={"User-Agent": "uptime-check/1.0"})
    start = time.perf_counter()
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            ms = (time.perf_counter() - start) * 1000
            return True, f"{r.status} in {ms:.0f} ms"
    except urllib.error.HTTPError as e:
        return False, f"HTTP {e.code}"
    except (urllib.error.URLError, TimeoutError) as e:
        return False, f"error: {getattr(e, 'reason', e)}"
def main(path: Path) -> int:
    lines = path.read_text(encoding="utf-8").splitlines()
    urls = [u.strip() for u in lines if u.strip() and not u.startswith("#")]
    down = 0
    for url in urls:
        ok, info = check(url)
        down += not ok
        print(f"{'UP  ' if ok else 'DOWN'}  {url:<40} {info}")
    print(f"{len(urls) - down}/{len(urls)} up")
    return 1 if down else 0
if __name__ == "__main__":
    sys.exit(main(Path(sys.argv[1] if len(sys.argv) > 1 else "urls.txt")))`,
          try: R`اعمل [[urls.txt]] فيه [[https://example.com]] و [[https://www.python.org/]] و [[https://pypi.org/nope-404]] وسطر [[http://127.0.0.1:1/]] (بورت مقفول) و [[http://no-such-host.invalid/]]، وسطر بيبدأ بـ [[#]]. شغّله و [[echo $?]] (في PowerShell [[$LASTEXITCODE]]). ولو عندك سيرفر محلي بيتأخر، جرّب رابط بيرد بعد 7 ثواني.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا:** شغّل السكربت على [[urls.txt]] بتاع الـ «جرّب» واكتب السبب اللي ظهر جنب كل DOWN: الـ 404، والبورت المقفول، والـ host اللي مش موجود.`, done: R`كل واحد ليه سبب مختلف (status ولا اتصال مرفوض ولا DNS)، والسطر اللي بيبدأ بـ [[#]] اتجاهل، والـ exit code ١ لأن فيه DOWN.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** اعمل سيرفر محلي بـ [[http.server]] فيه [[/ok]] و [[/slow]] (بيستنى ٧ ثواني) و [[/err]] (بيرجّع ٥٠٠)، وحطهم في [[urls.txt]].`, done: R`[[/ok]] UP بوقت صغير، و [[/slow]] DOWN بـ timeout بعد الحد اللي في السكربت مش بعد ٧ ثواني، و [[/err]] DOWN بـ ٥٠٠، والسيرفر بيقفل في الآخر.` },
            { lvl: 'تطبيق', t: R`**ابني:** شغّل الفحوصات بالتوازي بـ [[ThreadPoolExecutor(max_workers=10)]] (درس «concurrent.futures»)، والناتج بنفس ترتيب الملف.`, done: R`١٠ روابط منهم ٣ بطيئين خلصوا في وقت أبطأ واحد تقريبًا مش مجموعهم، والترتيب زي الملف.` },
            { lvl: 'تحدي', t: R`**ابني:** الحالة في [[state.json]]، والسكربت بيطبع بس اللي **اتغيّر** من آخر مرة (كان UP بقى DOWN أو العكس)، عشان cron ميبعتلكش نفس الإنذار كل ٥ دقايق.`, done: R`أول تشغيل بيطبع الكل، والتاني من غير تغيير مبيطبعش حاجة ويخرج بـ ٠، ولما موقع يقع بيطبعه هو بس ويخرج بـ ١، ولما يرجع بيطبع «رجع».` },
          ],
          deep: {
            why: "تعرف إن موقعك واقع من سكربت قبل ما تعرف من عميل زعلان. ومش محتاج خدمة مدفوعة لمشروع صغير: سكربت ٣٠ سطر و cron كل ٥ دقايق.",
            how: R`[[Request(url, headers=...)]]: User-Agent باسم السكربت. مواقع كتير بترفض [[Python-urllib]] الافتراضي بـ 403، وفي logs السيرفر هتعرف الطلبات دي جاية منين.

[[time.perf_counter()]] ساعة لقياس المدة (مش للتاريخ)، أدق من [[time.time()]] ومبتتأثرش لو ساعة الجهاز اتظبطت.

الأخطاء بالترتيب: [[HTTPError]] الأول لأنه ابن [[URLError]] (لو URLError الأول هيمسك الاتنين). HTTPError = السيرفر رد بس بـ 4xx أو 5xx. URLError = مفيش رد: DNS أو connection refused أو timeout في الاتصال. و [[TimeoutError]] لو الاتصال نجح والرد اتأخر. و [[getattr(e, 'reason', e)]] السبب لو موجود.

[[down += not ok]]: [[True]] بـ 1 و [[False]] بـ 0. و [[return 1 if down else 0]] هو اللي يخلي cron يبعتلك إيميل أو CI يبقى أحمر.

[[urls.txt]] مش جوه الكود: تضيف موقع من غير ما تلمس السكربت، والسطور الفاضية والتعليقات بتتساب.`,
            when: "مواقعك و APIs بتاعتك، وأي خدمة بتعتمد عليها. مع cron (المستوى ٣) و notify.py لو عايز إيميل.",
            mistakes: R`من غير timeout: موقع معلّق يعلّق السكربت والتشغيلات اللي بعده. و except واحد [[Exception]] فمش عارف ليه وقع. و exit 0 حتى لو مواقع واقعة. وتشيّك كل دقيقة على موقع حد تاني فيعتبرك هجوم.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيقرا لستة روابط من ملف، ويطلب كل رابط، ويطبع [[UP]] ومدة الرد أو [[DOWN]] والسبب. وفي الآخر بيخرج بـ 1 لو أي رابط واقع. كله من المكتبة الأساسية ([[urllib]])، من غير [[pip install]].

---

## ١. الـ imports

~~~python
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
~~~

| الموديول | بنستخدم منه |
|---|---|
| [[time]] | [[time.perf_counter()]] لقياس المدة |
| [[urllib.request]] | [[Request]] و [[urlopen]]: يعمل الطلب |
| [[urllib.error]] | أنواع الأخطاء: [[HTTPError]] و [[URLError]] |

---

## ٢. الدالة [[check]]: رابط واحد

~~~python
def check(url: str, timeout: float = 5) -> tuple[bool, str]:
~~~

بترجّع **tuple** من حاجتين: [[True]] أو [[False]] (شغال ولا لأ)، ونص فيه التفاصيل. [[timeout]] افتراضيه 5 ثواني.

### الطلب

~~~python
req = urllib.request.Request(url, headers={"User-Agent": "uptime-check/1.0"})
start = time.perf_counter()
~~~

- [[Request]] بيجهّز الطلب من غير ما يبعته، وبيسمحلك تحط **headers**.
- [[User-Agent]] header بيقول للسيرفر مين اللي بيطلب. الافتراضي بتاع urllib شكله كده (جربته في [[python:3.13-slim]]):

~~~text الناتج
[('User-agent', 'Python-urllib/3.13')]
~~~

مواقع كتير بترفض ده بـ 403، فبنحط اسم السكربت.

- [[time.perf_counter()]] ساعة دقيقة لقياس المدد بس (الرقم نفسه ملوش معنى كتاريخ). بناخد قيمتها قبل وبعد ونطرح.

### الطلب نفسه

~~~python
try:
    with urllib.request.urlopen(req, timeout=timeout) as r:
        ms = (time.perf_counter() - start) * 1000
        return True, f"{r.status} in {ms:.0f} ms"
~~~

- [[urlopen(req, timeout=timeout)]] بيبعت الطلب. ولو السيرفر مردّش في 5 ثواني بيرمي error بدل ما يستنى للأبد.
- [[with ... as r]]: [[r]] الرد، وبيتقفل لوحده في الآخر.
- [[(... - start) * 1000]] المدة بالثواني × 1000 = ملي ثانية. و [[:.0f]] من غير كسور.
- [[r.status]] كود الرد: [[200]] = OK.
- [[return True, f"..."]]: فاصلة بين قيمتين = tuple.

### الأخطاء، والترتيب مهم

~~~python
except urllib.error.HTTPError as e:
    return False, f"HTTP {e.code}"
except (urllib.error.URLError, TimeoutError) as e:
    return False, f"error: {getattr(e, 'reason', e)}"
~~~

| الخطأ | حصل إيه | مثال |
|---|---|---|
| [[HTTPError]] | السيرفر **رد**، بس بكود 4xx أو 5xx | 404 صفحة مش موجودة، 500 السيرفر وقع |
| [[URLError]] | **مفيش رد**: DNS أو connection refused | دومين مش موجود، بورت مقفول |
| [[TimeoutError]] | الاتصال اتعمل والرد اتأخر عن الـ timeout | سيرفر بيرد بعد 7 ثواني |

[[HTTPError]] **ابن** [[URLError]] (subclass):

~~~text الناتج
issubclass(HTTPError, URLError)  ->  True
~~~

فلو [[URLError]] اتكتب الأول، كان هيمسك الـ 404 كمان، ومكناش هنعرف الكود. Python بيجرّب الـ [[except]] بالترتيب وياخد أول واحد يناسب.

[[getattr(e, 'reason', e)]]: هات [[e.reason]] لو موجودة (URLError عنده سبب زي [[Connection refused]])، ولو مش موجودة (TimeoutError) خد الـ error نفسه.

---

## ٣. [[main]]

~~~python
lines = path.read_text(encoding="utf-8").splitlines()
urls = [u.strip() for u in lines if u.strip() and not u.startswith("#")]
~~~

- [[splitlines()]] النص لـ list سطور.
- [[u.strip()]] بيشيل المسافات من الأول والآخر. ولو السطر فاضي بيبقى [[""]]، وده False فبيتساب.
- [[not u.startswith("#")]] بيسيب التعليقات.

~~~python
down = 0
for url in urls:
    ok, info = check(url)
    down += not ok
    print(f"{'UP  ' if ok else 'DOWN'}  {url:<40} {info}")
print(f"{len(urls) - down}/{len(urls)} up")
return 1 if down else 0
~~~

- [[ok, info = check(url)]] بيفك الـ tuple لمتغيرين.
- [[down += not ok]]: في Python [[True]] بيتحسب 1 و [[False]] 0. فلو الرابط واقع ([[ok]] False)، [[not ok]] True، والعداد يزيد 1.
- [['UP  ']] فيها مسافتين زيادة عشان تبقى بطول [['DOWN']] والأعمدة تبقى تحت بعض. و [[{url:<40}]] عرض 40 محاذي شمال.
- [[return 1 if down else 0]]: أي رابط واقع = exit 1. ده اللي cron و CI بيبصوا عليه.

---

## ٤. التشغيل

جربته في [[python:3.13-slim]] على Docker بـ [[urls.txt]] اللي في «جرّب»، ومعاه سيرفر Python صغير على [[127.0.0.1:18732]]: [[/boom]] بيرد 500، و [[/slow]] بيستنى 7 ثواني:

~~~text الناتج
UP    https://example.com                      200 in 240 ms
UP    https://www.python.org/                  200 in 413 ms
DOWN  https://pypi.org/nope-404                HTTP 404
DOWN  http://127.0.0.1:18732/boom              HTTP 500
DOWN  http://127.0.0.1:18732/slow?s=7          error: timed out
DOWN  http://127.0.0.1:1/                      error: [Errno 111] Connection refused
DOWN  http://no-such-host.invalid/             error: [Errno -2] Name or service not known
2/7 up
~~~

و [[echo $?]] طبع [[1]]. نقرا كل سطر DOWN:

| السطر | النوع | المعنى |
|---|---|---|
| [[HTTP 404]] | HTTPError | السيرفر شغال، الصفحة مش موجودة |
| [[HTTP 500]] | HTTPError | السيرفر شغال، التطبيق وقع |
| [[timed out]] | TimeoutError | اتصل، والرد اتأخر أكتر من 5 ثواني |
| [[Connection refused]] | URLError | مفيش حد سامع على البورت ده |
| [[Name or service not known]] | URLError | الدومين مش موجود في الـ DNS |

السطر الفاضي والسطر اللي بيبدأ بـ [[#]] مش ظاهرين. والأرقام ([[240 ms]]) بتتغير كل مرة.

### على ويندوز

جربته بـ Python 3.14 ونفس السيرفر: نفس الـ UP والـ 404 والـ 500 والـ timeout، و [[$LASTEXITCODE]] بـ 1. الفرق في رسايل الشبكة بس، لأنها جاية من نظام التشغيل:

| الحالة | لينكس | ويندوز |
|---|---|---|
| بورت مقفول | [[[Errno 111] Connection refused]] | [[[WinError 10061] No connection could be made because the target machine actively refused it]] |
| دومين مش موجود | [[[Errno -2] Name or service not known]] | [[[Errno 11001] getaddrinfo failed]] |

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[User-Agent]] | مواقع بترفض Python-urllib |
| [[timeout=5]] | موقع معلّق ميعلّقش السكربت |
| [[HTTPError]] قبل [[URLError]] | عشان تعرف الكود |
| [[down += not ok]] | عد الواقع |
| exit 1 | cron و CI يعرفوا |`,
          lines: [
            R`الـ docstring: بيشيّك على list روابط ويخرج بـ 1 لو أي واحد واقع، ومن المكتبة الأساسية بس (مفيش [[pip install]]). مفيش argparse هنا فمفيش [[--help]]؛ هو توثيق لمين يفتح الملف.`,
            R`[[sys]] عشان [[sys.argv]] (اسم ملف الروابط) و [[sys.exit]] اللي بيوصّل 0 أو 1 لـ cron أو CI.`,
            R`[[time]] عشان [[time.perf_counter()]]: ساعة دقيقة مخصوصة لقياس المدة، أحسن من [[time.time()]] لأنها متتأثرش لو ساعة الجهاز اتظبطت في النص.`,
            R`[[urllib.error]] فيه أنواع الأخطاء اللي بنمسكها: [[HTTPError]] (السيرفر رد بكود فشل) و [[URLError]] (مفيش رد خالص).`,
            R`[[urllib.request]] بيعمل طلب HTTP من غير مكتبات برّانية: [[Request]] لتجهيز الطلب و [[urlopen]] لإرساله.`,
            R`[[Path]] عشان [[read_text]] على ملف الروابط، و [[main]] بتاخد [[Path]] مش نص.`,
            R`دالة بتشيّك على رابط واحد، وبترجّع tuple: [[True]] أو [[False]] ومعاه نص بالتفاصيل (الكود والمدة أو السبب). [[timeout]] افتراضيه 5 ثواني.`,
            R`بيجهّز الطلب ومعاه header [[User-Agent]] باسم السكربت. فيه مواقع بترفض الـ User-Agent الافتراضي بتاع Python ([[Python-urllib]])، فتطلع «واقعة» وهي شغالة.`,
            R`بيسجّل اللحظة قبل الطلب بالظبط، عشان بعد الرد نطرح ونعرف الموقع خد قد إيه يرد.`,
            R`الطلب ممكن يفشل بكذا طريقة، فبنحطه في [[try]] ونحوّل كل فشل لنتيجة [[False]] بدل ما السكربت يقع عند أول موقع واقع.`,
            R`بيبعت الطلب ويستنى الرد [[timeout]] ثانية بالكتير؛ من غير timeout موقع معلّق ممكن يعلّق السكربت كله. [[with]] بيقفل الاتصال بعد ما نخلص. ولو الموقع عمل redirect، [[urlopen]] بيتبعه لوحده.`,
            R`المدة من قبل الطلب لحد ما الرد وصل، ومضروبة في 1000 عشان تبقى ملي ثانية بدل ثواني.`,
            R`الموقع رد بنجاح: [[True]] ونص فيه كود الحالة ([[r.status]]، غالبًا 200) والمدة من غير كسور ([[:.0f]]).`,
            R`السيرفر رد بس بكود 4xx أو 5xx. لازم ييجي **قبل** [[URLError]] لأن [[HTTPError]] نوع فرعي منه، ولو اتعكسوا [[URLError]] هيمسكه ومش هنعرف الكود.`,
            R`واقع، والتفاصيل كود الرد ([[HTTP 404]] أو [[HTTP 500]]) من [[e.code]]، فتعرف إن السيرفر شغال بس الصفحة أو التطبيق فيه مشكلة.`,
            R`مفيش رد خالص: [[URLError]] للدومين اللي مش موجود أو البورت المقفول، و [[TimeoutError]] لو الاتصال اتعمل والرد اتأخر عن الـ timeout.`,
            R`واقع، والسبب. [[URLError]] بيحط السبب في [[e.reason]]، بس [[TimeoutError]] مالوش [[reason]]، فـ [[getattr(e, 'reason', e)]] بتاخد [[reason]] لو موجود وإلا الـ error نفسه.`,
            R`[[main]] بتاخد مسار ملف الروابط، وترجّع 0 لو كله شغال و 1 لو فيه واقع.`,
            R`بيقرا ملف الروابط كله، و [[splitlines()]] بيقسمه list سطر سطر من غير علامة السطر الجديد في آخر كل سطر.`,
            R`بياخد كل سطر من غير مسافات حواليه ([[strip()]])، ويسيب السطور الفاضية والتعليقات اللي بتبدأ بـ [[#]]. خلي بالك: [[startswith("#")]] بيتشيّك على السطر قبل الـ strip، فتعليق قبله مسافة هيتعامل كرابط.`,
            R`عداد للمواقع الواقعة، هيحدد الـ exit code في الآخر.`,
            R`بيلف على الروابط واحد واحد بالترتيب اللي في الملف.`,
            R`بيشيّك على الرابط ويفك الـ tuple اللي رجعت لمتغيرين: [[ok]] (True أو False) و [[info]] (التفاصيل).`,
            R`[[not ok]] بتبقى True لو الموقع واقع، و True في الحساب = 1 و False = 0، فالسطر ده بيزوّد العداد للواقع بس من غير if.`,
            R`سطر لكل رابط: [[UP]] أو [[DOWN]] (الاتنين بياخدوا 4 خانات عشان الأعمدة تتظبط)، والرابط في 40 خانة ([[:<40]])، والتفاصيل.`,
            R`الملخص: كام موقع شغال من كام ([[3/5 up]] مثلًا).`,
            R`الـ exit code: 1 لو أي موقع واقع، و 0 لو كله شغال. ده اللي بيخلي cron أو CI يبعت تنبيه من غير ما حد يقرا الناتج.`,
            R`يشتغل بس لما تشغّل الملف مباشرة؛ لو سكربت تاني عمل [[import]] عشان يستخدم [[check]] لوحدها، مفيش حاجة بتتشيّك.`,
            R`ملف الروابط من أول argument، ولو مكتبتش حاجة [[urls.txt]] في الفولدر اللي انت فيه. والرقم اللي [[main]] رجعته بيروح لـ [[sys.exit]].`,
          ],
          sol: R`جربته على لينكس بالروابط اللي في «جرّب»، ومعاهم سيرفر محلي فيه رابط بيرد 500 ورابط بيتأخر 7 ثواني:

[[UP    https://example.com                      200 in 244 ms]]
[[UP    https://www.python.org/                  200 in 297 ms]]
[[DOWN  https://pypi.org/nope-404                HTTP 404]]
[[DOWN  http://127.0.0.1:18732/boom              HTTP 500]]
[[DOWN  http://127.0.0.1:18732/slow?s=7          error: timed out]]
[[DOWN  http://127.0.0.1:1/                      error: [Errno 111] Connection refused]]
[[DOWN  http://no-such-host.invalid/             error: [Errno -2] Name or service not known]]

وآخر سطر [[2/7 up]] و [[echo $?]] بـ 1. وعلى ويندوز الرسايل نفسها مختلفة: [[error: [WinError 10061] No connection could be made because the target machine actively refused it]] للبورت المقفول، و [[error: [Errno 11001] getaddrinfo failed]] للدومين اللي مش موجود. كل نوع فشل ليه رسالة مختلفة، ودي اللي بتقولك تبدأ تدوّر فين: DNS ولا السيرفر واقف ولا التطبيق بيرمي errors.`
        },
        {
          cmd: "backup_zip.py",
          title: "backup لفولدر في zip بالتاريخ، ويفضل آخر N بس",
          desc: R`[[shutil.make_archive]] بيعمل zip (أو tar.gz) لفولدر كامل في سطر. السكربت بيسمّي الملف بالتاريخ والوقت ([[project_2026-10-01_161650.zip]])، وبعدين يمسح القديم ويسيب آخر [[--keep]] نسخ، عشان الـ backups متاكلش الـ disk.

وبيرفض لو فولدر الـ backup جوه الفولدر اللي بيتعمله backup: الـ zip كان هيبقى جوه نفسه.`,
          example: R`#!/usr/bin/env python3
"""Zip a folder to DEST/NAME_YYYY-MM-DD_HHMMSS.zip and keep only the newest N."""
import argparse
import shutil
import sys
from datetime import datetime
from pathlib import Path
def backup(src: Path, dest: Path) -> Path:
    dest.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y-%m-%d_%H%M%S")
    base = dest / f"{src.name}_{stamp}"
    return Path(shutil.make_archive(str(base), "zip", root_dir=src.parent, base_dir=src.name))
def prune(dest: Path, name: str, keep: int) -> list[Path]:
    old = sorted(dest.glob(f"{name}_*.zip"))[:-keep]
    for p in old:
        p.unlink()
    return old
def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("src", type=Path)
    ap.add_argument("dest", type=Path)
    ap.add_argument("--keep", type=int, default=7, help="how many backups to keep (default: %(default)s)")
    args = ap.parse_args()
    src = args.src.expanduser().resolve()
    dest = args.dest.expanduser().resolve()
    if not src.is_dir():
        sys.exit(f"error: {src} is not a folder")
    if dest.is_relative_to(src):
        sys.exit("error: dest must not be inside src (the zip would include itself)")
    archive = backup(src, dest)
    print(f"created {archive.name} ({archive.stat().st_size / 1024:.1f} KB)")
    for p in prune(dest, src.name, args.keep):
        print(f"removed old backup {p.name}")
    return 0
if __name__ == "__main__":
    sys.exit(main())`,
          try: R`[[mkdir -p project/src && echo 'print("hi")' > project/src/app.py && head -c 50000 /dev/urandom > project/data.bin]]. شغّل [[python3 backup_zip.py project backups --keep 2]] تلات مرات بينهم ثانية، وبعدين [[ls backups]] و [[python3 -m zipfile -l]] على آخر واحد. وجرّب [[python3 backup_zip.py project project/backups]]. على ويندوز سطر التجهيز ده bash، شغّله في Git Bash (جربته كده وطلع نفس الناتج).`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** [[shutil.get_archive_formats()]] في Python 3.14 وفي [[python:3.12-slim]].`, done: R`الاتنين فيهم [[zip]] و [[tar]] و [[gztar]] و [[bztar]] و [[xztar]]، و 3.14 زوّد [[zstdtar]] (ضغط zstd جديد في المكتبة القياسية). فلو السكربت هيشتغل على نسخ مختلفة، استخدم [[zip]] أو [[gztar]].` },
            { lvl: 'تطبيق', t: R`**اقرا:** جرّب [[python3 backup_zip.py project project/backups]] (الـ backup جوه الفولدر نفسه). إيه اللي حصل، وإيه اللي كان ممكن يحصل لو السكربت مكانش بيفحص؟`, done: R`السكربت رفض برسالة، وفهمت إن من غير الفحص كل backup كان هيبقى جواه الـ backups اللي قبله، والحجم يكبر كل مرة.` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** نفس الفولدر بـ [[zip]] و [[gztar]] و [[xztar]] (و [[zstdtar]] على 3.14). اكتب الحجم والوقت لكل واحد.`, done: R`جدول ٤ صفوف بالأرقام الحقيقية، وعرفت إن [[xztar]] غالبًا الأصغر والأبطأ، وإن ملفات متضغطة أصلًا (zip و jpg) مبتصغرش تقريبًا.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** بعد كل backup السكربت يفتح الـ zip بـ [[zipfile]] ويعمل [[testzip()]] ويقارن عدد الملفات بالفولدر، ولو فيه مشكلة يمسح الـ zip البايظ ويخرج بـ ١.`, done: R`backup سليم بيطبع «اتأكدت: N ملف»، ولو بوّظت byte في نص الـ zip بإيدك بعد ما اتعمل (في اختبار) الفحص بيمسكه.` },
          ],
          deep: {
            why: R`أول مرة الـ disk يبوظ أو حد يمسح فولدر غلط، الـ backup هو الفرق بين «رجّعته في دقيقة» و «ضاع». و backup باسم ثابت بيدوس على اللي قبله، و backups من غير تنضيف بتملا الـ disk في شهر.`,
            how: R`[[make_archive(base, "zip", root_dir, base_dir)]]: [[base]] اسم الملف من غير [[.zip]] (بيضيفه لوحده ويرجّع المسار كامل). [[root_dir]] الفولدر اللي الأرشيف بيبدأ منه، و [[base_dir]] اللي جواه هيتحط. كده الـ zip جواه [[project/...]] مش المسارات الكاملة من [[/home]]. والأنواع: [["zip"]] و [["gztar"]] و [["bztar"]] و [["xztar"]].

[[prune]]: الأسماء فيها التاريخ بـ ISO، فـ [[sorted]] بالاسم = بالتاريخ. و [[[:-keep] ]] كل حاجة إلا آخر keep. لو عندك أقل من keep، [[[:-keep] ]] بترجع فاضية فمحدش بيتمسح.

[[is_relative_to]] (Python 3.9+) بيقول لو المسار جوه مسار تاني، بعد ما الاتنين اتعملهم [[resolve()]].

[[make_archive]] مبيستبعدش حاجات. لو عايز تسيب [[node_modules]] و [[.venv]] و [[.git]]: [[zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED)]] ولف بـ [[Path.walk()]] واعمل [[zf.write(file, file.relative_to(root))]] للي عايزه بس.

والـ backup على نفس الـ disk بيحميك من غلطة إيد بس، مش من disk بايظ. انقله لمكان تاني: [[rsync]] أو [[rclone]] أو هارد خارجي.`,
            when: "قبل أي تعديل كبير، وكل ليلة بـ cron لفولدرات مهمة (المشاريع، المستندات، dumps قاعدة البيانات).",
            mistakes: R`الـ dest جوه الـ src. والاسم من غير ثواني فتشغيلتين في نفس الدقيقة يدوسوا على بعض. ومن غير prune. و backup عمره ما اتجرب يترجع: مرة كل فترة افتح واحد بـ [[python -m zipfile -e backup.zip /tmp/restore]] واتأكد إن الملفات سليمة.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيعمل ملف zip لفولدر كامل، اسمه فيه التاريخ والوقت، في فولدر backups. وبعدين بيمسح الـ zips القديمة ويسيب آخر [[--keep]] بس. دالتين صغيرين: [[backup]] و [[prune]]، و [[main]] بيربطهم ويتأكد من المسارات.

---

## ١. الدالة [[backup]]

~~~python
def backup(src: Path, dest: Path) -> Path:
    dest.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y-%m-%d_%H%M%S")
    base = dest / f"{src.name}_{stamp}"
    return Path(shutil.make_archive(str(base), "zip", root_dir=src.parent, base_dir=src.name))
~~~

### [[mkdir(parents=True, exist_ok=True)]]

اعمل فولدر الـ backups. [[parents=True]] يعمل الفولدرات اللي فوقه لو ناقصة (زي [[mkdir -p]])، و [[exist_ok=True]] من غير error لو موجود.

### [[strftime]]: الوقت كنص

[[datetime.now()]] الوقت دلوقتي، و [[strftime]] (من **str**ing **f**ormat **time**) بتحوّله نص بالشكل اللي تقوله:

| الكود | معناه | مثال |
|---|---|---|
| [[%Y]] | السنة 4 أرقام | [[2026]] |
| [[%m]] | الشهر رقمين | [[10]] |
| [[%d]] | اليوم رقمين | [[06]] |
| [[%H]] | الساعة 24 ساعة | [[17]] |
| [[%M]] | الدقيقة | [[05]] |
| [[%S]] | الثانية | [[09]] |

فـ [[datetime(2026, 10, 6, 17, 5, 9)]] بقت [[2026-10-06_170509]] (جربتها في [[python:3.13-slim]]). الترتيب ده (سنة ثم شهر ثم يوم) اسمه ISO، وميزته إن الترتيب **بالاسم** = الترتيب **بالوقت**. والثواني موجودة عشان تشغيلتين في نفس الدقيقة ميدوسوش على بعض.

### [[make_archive]] من جوه لبرة

1. [[base = dest / f"{src.name}_{stamp}"]]: [[backups/project_2026-10-06_170509]] من غير [[.zip]]، لأن [[make_archive]] بيضيفه.
2. [[str(base)]]: الدالة دي قديمة وبتاخد نص.
3. [["zip"]] النوع. فيه كمان [["gztar"]] (tar.gz) و [["bztar"]] و [["xztar"]].
4. [[root_dir=src.parent]] و [[base_dir=src.name]]: «ادخل الفولدر اللي فوق project، واضغط project من هناك». كده المسارات جوه الـ zip تبدأ بـ [[project/...]] مش بالمسار الكامل.
5. [[make_archive]] بترجّع مسار الملف اللي عملته كنص، و [[Path(...)]] بيرجّعه Path.

---

## ٢. الدالة [[prune]]

~~~python
def prune(dest: Path, name: str, keep: int) -> list[Path]:
    old = sorted(dest.glob(f"{name}_*.zip"))[:-keep]
    for p in old:
        p.unlink()
    return old
~~~

- [[dest.glob(f"{name}_*.zip")]] الـ backups بتاعة الفولدر ده بس (لو فولدر الـ backups فيه backups لمشاريع تانية، مش هيلمسها).
- [[sorted]] بالاسم = بالتاريخ، الأقدم الأول.
- [[[:-keep] ]] **slice**: «من الأول لحد قبل آخر keep». يعني كل حاجة **إلا** آخر keep:

~~~text الناتج
[1, 2, 3, 4][:-2]   ->   [1, 2]
[1][:-2]            ->   []
~~~

السطر التاني مهم: لو عندك أقل من keep، الـ slice بترجّع فاضية، فمحدش بيتمسح.

- [[p.unlink()]] يمسح، والدالة بترجّع اللي اتمسح عشان [[main]] يطبعه.

> خلي بالك من [[--keep 0]]: [[[:-0] ]] هي [[[:0] ]]، يعني list فاضية، فمش هيمسح حاجة خالص (مش هيمسح كله).

---

## ٣. [[main]]

### الـ arguments

~~~python
ap.add_argument("src", type=Path)
ap.add_argument("dest", type=Path)
ap.add_argument("--keep", type=int, default=7, help="how many backups to keep (default: %(default)s)")
~~~

[[%(default)s]] جوه الـ help بتتبدل بالقيمة الافتراضية لوحدها. ده الـ help الحقيقي:

~~~text python3 backup_zip.py --help
usage: backup_zip.py [-h] [--keep KEEP] src dest

Zip a folder to DEST/NAME_YYYY-MM-DD_HHMMSS.zip and keep only the newest N.

positional arguments:
  src
  dest

options:
  -h, --help   show this help message and exit
  --keep KEEP  how many backups to keep (default: 7)
~~~

### الفحوصات

~~~python
src = args.src.expanduser().resolve()
dest = args.dest.expanduser().resolve()
if not src.is_dir():
    sys.exit(f"error: {src} is not a folder")
if dest.is_relative_to(src):
    sys.exit("error: dest must not be inside src (the zip would include itself)")
~~~

- [[resolve()]] على الاتنين: مسارات كاملة، عشان المقارنة تبقى صح حتى لو كتبت [[./project/../project]].
- [[sys.exit("نص")]] يطبع الرسالة على stderr ويخرج بـ 1.
- [[is_relative_to]] (من Python 3.9): هل المسار ده جوه المسار ده؟

~~~text الناتج
Path('/w/project/backups').is_relative_to('/w/project')   ->   True
Path('/w/backups').is_relative_to('/w/project')           ->   False
~~~

لو الـ backups جوه الفولدر، كل backup جديد كان هيضغط الـ backups اللي قبله جواه، والحجم يتضاعف كل مرة.

### التنفيذ

~~~python
archive = backup(src, dest)
print(f"created {archive.name} ({archive.stat().st_size / 1024:.1f} KB)")
for p in prune(dest, src.name, args.keep):
    print(f"removed old backup {p.name}")
~~~

الحجم بالـ byte ÷ 1024 = KB، و [[:.1f]] رقم عشري واحد.

---

## ٤. التشغيل

في [[python:3.13-slim]] على Docker، تلات مرات بينهم ثانية:

~~~bash
python3 backup_zip.py project backups --keep 2
~~~

~~~text الناتج (التلات مرات)
created project_2026-10-06_174448.zip (49.3 KB)
created project_2026-10-06_174449.zip (49.3 KB)
created project_2026-10-06_174450.zip (49.3 KB)
removed old backup project_2026-10-06_174448.zip
~~~

أول مرتين محدش اتمسح (2 مش أكتر من keep). التالتة بقوا 3، فالأقدم اتمسح. وده اللي جوه آخر واحد:

~~~bash
python3 -m zipfile -l backups/project_2026-10-06_174450.zip
~~~

~~~text الناتج
File Name                                             Modified             Size
project/                                       2026-10-06 17:44:48            0
project/src/                                   2026-10-06 17:44:48            0
project/data.bin                               2026-10-06 17:44:48        50000
project/src/app.py                             2026-10-06 17:44:48           12
~~~

- [[python3 -m zipfile -l]]: موديول zipfile نفسه بيشتغل كأمر، و [[-l]] (list) يعرض المحتوى.
- كله تحت [[project/]]: ده شغل [[root_dir]] و [[base_dir]].
- 49.3 KB والـ [[data.bin]] 50000 byte: البيانات random فالضغط مافرقش تقريبًا. على كود حقيقي بيصغر كتير.

والغلط:

~~~text الناتج
$ python3 backup_zip.py project project/backups
error: dest must not be inside src (the zip would include itself)      (exit 1)
$ python3 backup_zip.py nope backups
error: /w/nope is not a folder                                          (exit 1)
~~~

على ويندوز (التجهيز في Git Bash، والسكربت بـ Python 3.14) نفس الناتج بالظبط، والمسارات جوه الـ zip برضه بـ [[/]] لأن ده شكل zip الرسمي.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| [[%Y-%m-%d_%H%M%S]] | اسم فريد، وبيترتب بالوقت |
| [[root_dir]] + [[base_dir]] | المسارات جوه الـ zip قصيرة |
| [[[:-keep] ]] | كله إلا آخر keep |
| [[is_relative_to]] | الـ zip ميبقاش جوه نفسه |
| [[sys.exit("...")]] | رسالة و exit 1 |`,
          lines: [
            R`الـ docstring بيوصف السكربت: يعمل zip للفولدر في [[DEST]] باسم فيه التاريخ والوقت، ويسيب أحدث N نسخة بس. بيتبعت لـ argparse كـ [[description]]، فبيظهر في [[--help]].`,
            R`[[argparse]] بيقرا الفولدر الأصلي وفولدر الـ backups و [[--keep]]، وبيعمل [[--help]] لوحده.`,
            R`[[shutil]] عشان [[shutil.make_archive]]: بيعمل zip لفولدر كامل بكل اللي جواه في سطر واحد، من غير ما تلف على الملفات بنفسك.`,
            R`[[sys]] عشان [[sys.exit]]: بنص بيطبع الـ error ويخرج بـ 1، وبرقم بيوصّل الـ exit code.`,
            R`[[datetime]] عشان [[datetime.now()]] و [[strftime]]: الوقت دلوقتي متكتب كنص يتحط في اسم الـ zip.`,
            R`[[Path]] للمسارات: [[mkdir]] و [[glob]] و [[unlink]] و [[resolve]] و [[is_relative_to]].`,
            R`دالة بتعمل zip واحد وترجّع مساره. بتاخد الفولدر اللي هيتعمله backup وفولدر الـ backups.`,
            R`بيعمل فولدر الـ backups لو مش موجود: [[parents=True]] يعمل أي فولدر ناقص في السكة، و [[exist_ok=True]] ميعترضش لو موجود. من غيره أول تشغيل على فولدر جديد كان هيقع.`,
            R`الوقت دلوقتي كنص زي [[2026-10-06_170509]]: السنة الأول، فالأسماء بتترتب أبجديًا بنفس ترتيب الوقت. مفيش [[:]] لأن ويندوز مبيسمحش بيها في أسماء الملفات، والثواني موجودة عشان تشغيلين في نفس الدقيقة ميكتبوش على بعض.`,
            R`مسار الـ zip من غير الامتداد ([[backups/project_2026-10-06_170509]]): [[make_archive]] هو اللي بيضيف [[.zip]] لوحده، ولو كتبته هنا هيبقى [[.zip.zip]].`,
            R`بيعمل الـ zip. [[root_dir=src.parent]] معناه «ابدأ من الفولدر اللي فوق»، و [[base_dir=src.name]] معناه «حط الفولدر ده بس»، فجوه الـ zip المسارات تبدأ بـ [[project/]] مش بالمسار الكامل من أول الديسك. بيرجّع المسار كنص، و [[Path(...)]] بيحوّله.`,
            R`دالة بتمسح الـ backups القديمة وتسيب آخر [[keep]] نسخة، وبترجّع list باللي اتمسح عشان يتطبع.`,
            R`[[glob]] بيجيب الـ zips اللي اسمها بيبدأ باسم الفولدر وبعده [[_]]، و [[sorted]] بيرتّبهم بالاسم وده نفس ترتيب الوقت. الـ slice في الآخر بياخد كله إلا آخر [[keep]] (الأحدث). خلي بالك: [[--keep 0]] بيبقى slice لحد [[-0]] يعني صفر، فمبيمسحش حاجة خالص بدل ما يمسح الكل.`,
            R`بيلف على النسخ القديمة بس؛ لو عدد الـ backups أقل من [[keep]] الـ list فاضية واللفة متتنفذش.`,
            R`بيمسح الـ zip القديم نهائي، مش للـ Recycle Bin. ده اللي بيمنع فولدر الـ backups إنه يكبر لحد ما الديسك يتملي.`,
            R`يرجّع list النسخ اللي اتمسحت، عشان [[main]] تطبع أساميها.`,
            R`[[main]] بتقرا الـ arguments، وتتأكد إنهم سليمين، وتنادي [[backup]] و [[prune]]، وترجّع الـ exit code.`,
            R`بيعمل الـ parser، و [[description=__doc__]] بيخلي [[--help]] يطبع الـ docstring اللي فوق.`,
            R`الفولدر اللي هيتعمله backup، positional وإجباري، و [[type=Path]] بيحوّله [[Path]].`,
            R`فولدر الـ backups، positional تاني وإجباري. الترتيب مهم: أول واحد [[src]] وتاني واحد [[dest]].`,
            R`كام نسخة تفضل، رقم صحيح وافتراضيه 7. [[%(default)s]] جوه الـ [[help]] argparse بيبدّلها بالقيمة، فـ [[--help]] يطبع [[(default: 7)]]، ولو غيّرت الـ default الرسالة تتغيّر لوحدها.`,
            R`بيقرا الـ arguments من [[sys.argv]]؛ لو [[src]] أو [[dest]] ناقص argparse يطبع error ويخرج بـ 2.`,
            R`مسار كامل حقيقي للفولدر الأصلي: [[expanduser]] تفك [[~]] و [[resolve]] تحل [[.]] و [[..]]. محتاجينه كامل عشان [[src.name]] يبقى الاسم الحقيقي (مع [[.]] الاسم بيبقى فاضي) وعشان مقارنة [[is_relative_to]] تحت تبقى صح.`,
            R`نفس الكلام لفولدر الـ backups، عشان المقارنة مع [[src]] تبقى بين مسارين كاملين.`,
            R`الفولدر الأصلي مش موجود أو هو ملف مش فولدر؟ يقف قبل ما يعمل أي حاجة.`,
            R`بيطبع الرسالة على stderr ويخرج بـ 1 ([[sys.exit]] بنص = رسالة + exit 1).`,
            R`[[dest]] جوه [[src]]؟ ([[project/backups]] مثلًا). [[is_relative_to]] بترجّع True لو [[dest]] هو [[src]] نفسه أو جواه بأي عمق.`,
            R`يرفض: الـ zip كان هيتكتب جوه الفولدر اللي بيتضغط، فكل backup جديد هيضم القديم ويكبر كل مرة.`,
            R`بيعمل الـ backup فعلًا ويحفظ مسار الـ zip الجديد.`,
            R`اسم الـ zip وحجمه بالـ KB ([[st_size / 1024]] برقم بعد العلامة)، عشان تتأكد إن الحجم معقول ومش zip فاضي.`,
            R`بينادي [[prune]] **بعد** ما الـ backup الجديد اتعمل، فلو الـ zip فشل ورمى error محدش بيمسح النسخ القديمة.`,
            R`سطر لكل نسخة قديمة اتمسحت، عشان يبقى فيه أثر في الـ log لو بتشغّله من cron.`,
            R`نجح: الـ backup اتعمل والقديم اتنضّف.`,
            R`يشتغل بس لما تشغّل الملف مباشرة، مش لو حد عمل [[import]] عشان يستخدم [[backup]] لوحدها.`,
            R`بينادي [[main]] ويبعت الرقم لـ [[sys.exit]]، فـ cron أو الشِل يعرف نجح ولا لأ.`,
          ],
          sol: R`التلات مرات:

[[created project_2026-10-01_161650.zip (49.3 KB)]]
[[created project_2026-10-01_161651.zip (49.3 KB)]]
[[created project_2026-10-01_161652.zip (49.3 KB)]]
[[removed old backup project_2026-10-01_161650.zip]]

و [[ls backups]] فيه آخر اتنين بس. و [[python3 -m zipfile -l]] طلّع [[project/]] و [[project/src/]] و [[project/data.bin  50000]] و [[project/src/app.py  12]]: كله تحت [[project/]] مش مسارات كاملة. (البيانات random فالضغط مافرقش، على كود حقيقي الحجم بيقل كتير.)

و [[project/backups]]: [[error: dest must not be inside src (the zip would include itself)]] و exit 1.`
        },
        {
          cmd: "resize_images.py",
          title: "صغّر صور كتير مرة واحدة بـ Pillow",
          desc: R`صور الموبايل 4000×3000 وحجمها 5 ميجا، والموقع أو الإيميل محتاجها 1600 وحجمها مئات الكيلوبايتس. [[Pillow]] ([[pip install Pillow]]) هي مكتبة الصور في Python: تفتح وتلف وتصغّر وتحفظ.

السكربت بيصغّر كل صورة بحيث أطول ضلع ميعديش [[--max]] من غير ما يبوّظ النسبة، ويلف الصورة حسب EXIF (صور الموبايل الطولية)، ويحفظ JPEG في فولدر تاني. والأصل مبيتلمسش. ولو Pillow مش متسطبة بيقولك تسطبها بدل traceback.`,
          example: R`#!/usr/bin/env python3
"""Resize images so the longest side is at most --max px, saved as JPEG in OUT."""
import argparse
import sys
from pathlib import Path
try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is missing: python -m pip install Pillow")
EXTS = {".jpg", ".jpeg", ".png", ".webp"}
def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("src", type=Path)
    ap.add_argument("out", type=Path)
    ap.add_argument("--max", type=int, default=1600, help="longest side in px (default: %(default)s)")
    ap.add_argument("--quality", type=int, default=85)
    args = ap.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    for p in sorted(args.src.iterdir()):
        if p.suffix.lower() not in EXTS:
            continue
        target = args.out / (p.stem + ".jpg")
        with Image.open(p) as im:
            im = ImageOps.exif_transpose(im)
            before = im.size
            im.thumbnail((args.max, args.max))
            if im.mode in ("RGBA", "LA", "P"):
                im = im.convert("RGBA")
                bg = Image.new("RGB", im.size, "white")
                bg.paste(im, mask=im.getchannel("A"))
                im = bg
            im.convert("RGB").save(target, "JPEG", quality=args.quality, optimize=True)
        print(f"{p.name}: {before[0]}x{before[1]} -> {im.size[0]}x{im.size[1]}, "
              f"{p.stat().st_size // 1024} KB -> {target.stat().st_size // 1024} KB")
    return 0
if __name__ == "__main__":
    sys.exit(main())`,
          try: R`حط في فولدر [[photos]] كام صورة من موبايلك (منهم واحدة طولية) و PNG شفاف (لوجو)، وملف txt. [[pip install Pillow]] في venv وشغّل [[python resize_images.py photos small --max 1600]]. افتح الصورة الطولية والـ PNG في [[small]]. وبعدين جرّب [[python3 -S resize_images.py photos small]] (بيشغّل Python من غير المكتبات المتسطبة).`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** صورة PNG شفافة ([[RGBA]]) وانت بتحفظها JPEG. اقرا الخطأ (Pillow 12.0.0).`, done: R`[[OSError: cannot write mode RGBA as JPEG]]، وصلّحته بـ [[im.convert("RGB")]] (أو تلصقها على خلفية بيضا بـ [[Image.new]] و [[paste]] عشان الشفاف ميبقاش أسود)، أو تسيب الـ PNG يتحفظ PNG.` },
            { lvl: 'تطبيق', t: R`**اقرا:** صورة طولية من الموبايل بعد التصغير ظهرت نايمة. شغّل السكربت عليها من غير [[ImageOps.exif_transpose]] وبيه.`, done: R`من غيره الصورة نايمة (الموبايل بيحفظ اتجاهها في EXIF مش في البكسلات)، وبيه طلعت سليمة، وعرفت ليه السطر ده لازم قبل [[thumbnail]].` },
            { lvl: 'تطبيق', t: R`**قارن وقيس:** صورة واحدة بـ [[quality=95]] و [[85]] و [[70]] و WEBP بـ [[80]]. اكتب الحجم لكل واحدة وافتحهم جنب بعض.`, done: R`جدول بالأحجام الحقيقية، وكتبت أقل quality مش باين فيها فرق بعينك، وإن WEBP كان أصغر من JPEG بنفس الشكل تقريبًا.` },
            { lvl: 'تحدي', t: R`**ابني:** [[--watermark "نص"]] بيكتب نص في الركن بـ [[ImageDraw]] وخط عربي (ملف [[.ttf]] بتحدده)، وبيتخطى الصور اللي اتصغّرت قبل كده (بيقارن mtime الأصل بالناتج).`, done: R`العلامة ظاهرة في كل الصور بنفس المكان والحجم النسبي، والتشغيل التاني بيقول «اتخطيت N»، ولو عدّلت صورة واحدة بتتعمل هي بس.` },
          ],
          deep: {
            why: R`رفع ٢٠٠ صورة لموقع أو إرسالهم بإيميل بحجمهم الأصلي: بطيء وممكن يترفض. وبرنامج صور بيصغّرهم واحدة واحدة. السكربت ثواني.`,
            how: R`[[try: from PIL import ...]] و [[except ImportError]]: الـ dependency اختيارية، فالرسالة بتقول الحل بدل [[ModuleNotFoundError]]. (اسم المكتبة Pillow بس الـ import [[PIL]].)

[[ImageOps.exif_transpose]]: الموبايل بيحفظ الصورة الطولية بالعرض ومعاها علامة EXIF «لفّها». المتصفح بيقرا العلامة، بس لما تصغّر وتحفظ من غيرها الصورة بتطلع نايمة. السطر ده بيلفها فعلًا ويشيل العلامة.

[[thumbnail((max, max))]] بيصغّر في نفس الـ object ويحافظ على النسبة، ومبيكبّرش صورة أصغر من الحد (اللوجو 800×400 فضل زي ما هو).

JPEG مفيهوش شفافية. [[convert("RGB")]] لوحده بيرمي الشفافية وساعات الأماكن الشفافة تطلع سودا. فبنلصق الصورة على خلفية بيضا باستخدام قناة الشفافية [[getchannel("A")]] كـ mask.

[[quality=85, optimize=True]] توازن كويس بين الحجم والجودة. والسطر الطويل مقسوم على سطرين: f-strings جنب بعض جوه الأقواس بيتلزقوا لوحدهم.`,
            when: "صور لموقع أو متجر، ومرفقات إيميل، وأرشيف صور بمساحة أقل. ولو محتاج حاجات أكتر (watermark، قص، WebP) كلها في Pillow.",
            mistakes: R`تحفظ فوق الأصل (لو فيه bug ضاعت الصور). وتنسى exif_transpose فالصور الطولية تنام. و [[im.resize((1600, 1200))]] بمقاس ثابت فالصور الطولية تتمط. و PNG شفاف لـ JPEG من غير خلفية.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيلف على الصور اللي في فولدر، ويصغّر كل واحدة بحيث أطول ضلع ميعديش [[--max]] بكسل، ويحفظها JPEG في فولدر تاني. الأصل مبيتلمسش. وبيحل ٣ مشاكل بتقابل أي حد: الصور الطولية اللي بتنام، والـ PNG الشفاف اللي بيسوّد، و Pillow مش متسطبة.

---

## ١. Pillow: الـ import اللي ممكن يفشل

~~~python
try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is missing: python -m pip install Pillow")
~~~

- **Pillow** مكتبة الصور في Python، ومش جزء من المكتبة الأساسية: لازم [[pip install Pillow]] (في venv). اسمها في pip [[Pillow]]، بس الـ import [[PIL]] (اسم المكتبة القديمة اللي Pillow كمّلتها).
- [[Image]] للفتح والحفظ والتعديل، و [[ImageOps]] عمليات جاهزة زي اللف.
- لو مش متسطبة، [[import]] بيرمي [[ModuleNotFoundError]]، وده نوع من [[ImportError]] (ابنه)، فالـ except بيمسكه. بدل traceback طويل، السكربت بيطبع الحل ويخرج بـ 1.

جربتها بـ [[python3 -S]]: الـ [[-S]] بتشغّل Python من غير ما يحمّل المكتبات المتسطبة (site-packages)، فكأن Pillow مش موجودة:

~~~text الناتج (exit 1)
Pillow is missing: python -m pip install Pillow
~~~

---

## ٢. الـ arguments

~~~python
EXTS = {".jpg", ".jpeg", ".png", ".webp"}
ap.add_argument("src", type=Path)
ap.add_argument("out", type=Path)
ap.add_argument("--max", type=int, default=1600, help="longest side in px (default: %(default)s)")
ap.add_argument("--quality", type=int, default=85)
~~~

| الـ argument | معناه |
|---|---|
| [[src]] | فولدر الصور الأصلية |
| [[out]] | فولدر الناتج (لازم يبقى غير الأصل) |
| [[--max]] | أطول ضلع بالبكسل، افتراضيه 1600 |
| [[--quality]] | جودة JPEG من 1 لـ 95 تقريبًا، 85 توازن كويس |

و [[args.out.mkdir(parents=True, exist_ok=True)]] يعمل فولدر الناتج.

---

## ٣. اللفة

~~~python
for p in sorted(args.src.iterdir()):
    if p.suffix.lower() not in EXTS:
        continue
    target = args.out / (p.stem + ".jpg")
~~~

- امتداد مش صورة ([[notes.txt]]) بيتساب.
- [[p.stem + ".jpg"]]: نفس الاسم بامتداد [[.jpg]]، فـ [[logo.png]] بيبقى [[logo.jpg]] و [[IMG_0002.JPG]] بيبقى [[IMG_0002.jpg]].

### فتح الصورة

~~~python
with Image.open(p) as im:
    im = ImageOps.exif_transpose(im)
    before = im.size
~~~

**EXIF** معلومات بتتحفظ جوه ملف الصورة: الكاميرا، والتاريخ، و**الاتجاه** (Orientation). الموبايل لما تصوّر طولي ساعات بيحفظ البكسلات بالعرض ويكتب في EXIF «لف 90 درجة» (القيمة 6). المتصفح وبرامج الصور بيقروا العلامة ويلفّوا. بس لو صغّرت وحفظت من غير ما تلف، الصورة الجديدة بتطلع نايمة.

[[ImageOps.exif_transpose(im)]] بيلف البكسلات فعلًا حسب العلامة. عملت صورة تجربة متخزنة 3000×4000 ومعاها Orientation = 6 (في [[python:3.13-slim]] بـ Pillow 12.3.0):

~~~text الناتج
im.size                         ->  (3000, 4000)
im.getexif().get(0x0112)        ->  6
exif_transpose(im).size         ->  (4000, 3000)
~~~

([[0x0112]] رقم خانة Orientation في EXIF.) و [[im.size]] tuple [[(العرض، الطول)]]، وبنحفظه قبل التصغير عشان نطبعه.

### التصغير

~~~python
im.thumbnail((args.max, args.max))
~~~

[[thumbnail]] بيصغّر الصورة **في مكانها** (مش بيرجّع صورة جديدة) بحيث تدخل جوه مربع [[max × max]]، ومن غير ما يغيّر النسبة:

~~~text الناتج
4000x3000  ->  thumbnail((1600, 1600))  ->  1600x1200
~~~

4000 بقت 1600 (÷ 2.5)، و 3000 ÷ 2.5 = 1200. ولو الصورة أصغر من الحد أصلًا، [[thumbnail]] مبيكبّرهاش.

### الشفافية

~~~python
if im.mode in ("RGBA", "LA", "P"):
    im = im.convert("RGBA")
    bg = Image.new("RGB", im.size, "white")
    bg.paste(im, mask=im.getchannel("A"))
    im = bg
~~~

**mode** هو نوع البكسلات:

| الـ mode | معناه |
|---|---|
| [[RGB]] | أحمر وأخضر وأزرق، من غير شفافية |
| [[RGBA]] | نفس الكلام + [[A]] (Alpha): الشفافية |
| [[LA]] | رمادي + شفافية |
| [[P]] | Palette: ألوان محدودة من جدول، وممكن فيها لون شفاف |

JPEG مفيهوش شفافية. لو حوّلت لـ RGB على طول، الأماكن الشفافة بتطلع بلون البكسل المتخزن تحتها، وفي اللوجو بتاعي كان أسود:

~~~text الناتج
logo.png mode RGBA, convert("RGB").getpixel((0, 0))  ->  (0, 0, 0)
~~~

فالحل:

1. [[convert("RGBA")]] يوحّد الـ 3 أنواع لنوع واحد فيه قناة A.
2. [[Image.new("RGB", im.size, "white")]] صورة بيضا بنفس المقاس.
3. [[bg.paste(im, mask=im.getchannel("A"))]] يلصق الصورة على الأبيض، والـ **mask** (قناة الشفافية) بيقول كل بكسل يتلصق قد إيه: المعتم يتلصق كامل، والشفاف ميتلصقش فيفضل أبيض.
4. [[im = bg]] نكمل بالنسخة البيضا.

### الحفظ

~~~python
im.convert("RGB").save(target, "JPEG", quality=args.quality, optimize=True)
~~~

- [[convert("RGB")]] للاحتياط (صورة [[L]] رمادي أو [[CMYK]] مثلًا).
- [["JPEG"]] الصيغة، و [[quality]] الجودة، و [[optimize=True]] بيعمل pass زيادة يصغّر الملف من غير ما يقلل الجودة.

### الطباعة

~~~python
print(f"{p.name}: {before[0]}x{before[1]} -> {im.size[0]}x{im.size[1]}, "
      f"{p.stat().st_size // 1024} KB -> {target.stat().st_size // 1024} KB")
~~~

- [[before[0] ]] العرض و [[before[1] ]] الطول.
- [[//]] قسمة صحيحة: من غير كسور.
- السطر متقسم على سطرين: f-string ورا f-string جوه أقواس [[print]] بيتلزقوا لوحدهم في نص واحد.

---

## ٤. التشغيل

عملت صور تجربة بـ Pillow (بكسلات random، فالضغط أوحش من صور حقيقية): [[IMG_0001.jpg]] عادية 4000×3000، و [[IMG_0002.JPG]] متخزنة طولية بـ Orientation 6، و [[logo.png]] شفاف 800×400 في نصه مستطيل أحمر، و [[notes.txt]]:

~~~bash
python resize_images.py photos small --max 1600
~~~

~~~text الناتج (python:3.13-slim، Pillow 12.3.0)
IMG_0001.jpg: 4000x3000 -> 1600x1200, 13752 KB -> 763 KB
IMG_0002.JPG: 4000x3000 -> 1600x1200, 13755 KB -> 763 KB
logo.png: 800x400 -> 800x400, 1 KB -> 3 KB
~~~

| السطر | نقراه إزاي |
|---|---|
| [[IMG_0002.JPG: 4000x3000]] | المقاس **بعد** [[exif_transpose]]، فاتلفت فعلًا |
| [[logo.png: 800x400 -> 800x400]] | أصغر من 1600، فمكبرش |
| [[1 KB -> 3 KB]] | PNG لونين بيضغط أحسن من JPEG، فالـ JPEG أكبر هنا |
| [[notes.txt]] | مش موجود: اتساب |

وفي [[small/logo.jpg]] بكسل الركن (كان شفاف) [[(255, 255, 255)]] أبيض، والنص [[(200, 30, 30)]] الأحمر.

على ويندوز (Python 3.14 في venv و Pillow) نفس السطور، والأحجام بتفرق كيلو واحد ([[13751 KB]]) لأن البكسلات random. و [[py -S]] طبع نفس رسالة Pillow is missing.

---

## الخلاصة

| المشكلة | الكود |
|---|---|
| Pillow مش متسطبة | [[try/except ImportError]] |
| الصورة الطولية بتنام | [[ImageOps.exif_transpose]] |
| المقاس من غير مط | [[thumbnail((max, max))]] |
| الشفاف بيسوّد | خلفية بيضا + [[paste(..., mask=A)]] |
| الأصل في أمان | فولدر ناتج تاني |`,
          lines: [
            R`الـ docstring: بيصغّر الصور لحد ما أطول ضلع يبقى [[--max]] بكسل، ويحفظها JPEG في فولدر تاني. بيتبعت لـ argparse كـ [[description]]، فبيظهر في [[--help]].`,
            R`[[argparse]] بيقرا فولدر الصور وفولدر الناتج و [[--max]] و [[--quality]]، وبيحوّل الأرقام لـ [[int]] لوحده.`,
            R`[[sys]] عشان [[sys.exit]]: مرة برسالة لو Pillow مش متسطبة، ومرة بالـ exit code في الآخر.`,
            R`[[Path]] عشان [[iterdir]] على الصور و [[suffix]] و [[stem]] و [[mkdir]] لفولدر الناتج و [[stat]] للحجم.`,
            R`الـ import الجاي ممكن يفشل لأن Pillow مكتبة برّه المكتبة الأساسية، فبنحطه في [[try]] عشان نطلّع رسالة مفهومة بدل traceback.`,
            R`Pillow بتتسطّب باسم [[Pillow]] بس بتتستورد باسم [[PIL]]. [[Image]] لفتح الصور وعمل صورة جديدة والحفظ، و [[ImageOps]] عشان [[exif_transpose]] اللي بيلف الصورة.`,
            R`لو Pillow مش متسطبة (أو مش في الـ venv الشغّال)، Python بيرمي [[ImportError]] هنا. [[ModuleNotFoundError]] نوع فرعي منه، فبيتمسك برضه.`,
            R`بيطبع الأمر اللي يحل المشكلة بالظبط على stderr ويخرج بـ 1، بدل traceback طويل آخره [[No module named 'PIL']].`,
            R`الامتدادات اللي هنتعامل معاها بس، بحروف صغيرة. أي ملف تاني في الفولدر ([[notes.txt]] مثلًا) هيتساب من غير error.`,
            R`[[main]] فيها كل الشغل: الـ arguments واللفة على الصور، وبترجّع الـ exit code.`,
            R`بيعمل الـ parser، و [[description=__doc__]] بيخلي [[--help]] يطبع الـ docstring اللي فوق.`,
            R`فولدر الصور الأصلية، positional وإجباري، و [[type=Path]] بيحوّله [[Path]]. الصور الأصلية مبتتغيّرش خالص.`,
            R`فولدر الناتج، positional تاني. لازم يبقى غير [[src]]: لو نفسه، الصور اللي امتدادها [[.jpg]] هتتكتب فوق الأصل.`,
            R`أطول ضلع بالبكسل، افتراضيه 1600 (كفاية لشاشة أو إيميل). [[%(default)s]] بيظهر في [[--help]] كـ [[(default: 1600)]].`,
            R`جودة الـ JPEG، افتراضيها 85 (توازن كويس بين الحجم والشكل). مالهاش [[help]]، فـ [[--help]] بيعرض اسمها بس من غير شرح.`,
            R`بيقرا الـ arguments. لو كتبت [[--max abc]]، [[type=int]] بيخلي argparse يرفض ويخرج بـ 2.`,
            R`بيعمل فولدر الناتج (وأي فولدر ناقص فوقه)، ومبيعترضش لو موجود من تشغيل قبل كده.`,
            R`بيلف على الحاجات اللي في فولدر الصور مباشرة (مش الفولدرات اللي جواه)، مترتبة بالاسم عشان الناتج يبقى ثابت.`,
            R`الامتداد بحروف صغيرة ([[.JPG]] تبقى [[.jpg]]) ونشوف هو في [[EXTS]] ولا لأ. الفولدرات اللي جوه غالبًا مالهاش امتداد، فبتتساب هنا برضه.`,
            R`مش صورة من الأنواع اللي نعرفها: ننط للملف اللي بعده من غير ما نفتحه.`,
            R`مسار الناتج: اسم الصورة من غير امتداد ([[stem]]) + [[.jpg]] في فولدر الناتج، لأن كله هيتحفظ JPEG. خلي بالك: [[logo.png]] و [[logo.jpg]] الاتنين هيبقوا [[logo.jpg]]، والتاني هيكتب فوق الأول.`,
            R`بيفتح الصورة، و [[with]] بيقفل الملف بعد ما نخلص. [[Image.open]] بيقرا المقاس والنوع الأول، والبكسلات بتتحمّل لما نحتاجها.`,
            R`الموبايل بيحفظ الصورة الطولية بالعرض ويكتب في الـ EXIF «لفّها». [[exif_transpose]] بيلف البكسلات فعلًا ويرجّع صورة جديدة، فمن غيره الصورة الطولية هتطلع نايمة بعد الحفظ.`,
            R`المقاس قبل التصغير كـ (عرض، طول)، عشان نطبعه جنب المقاس الجديد. اتاخد بعد [[exif_transpose]]، فالصورة الطولية طولها هيطلع أكبر من عرضها.`,
            R`بيصغّر الصورة **في مكانها** لحد ما تدخل في مربع [[max]] في [[max]]، مع الحفاظ على النسبة (مفيش مط). ومبيكبّرش: صورة أصغر من 1600 بتفضل زي ما هي.`,
            R`[[im.mode]] بيقول نوع البكسلات. [[RGBA]] و [[LA]] فيهم شفافية، و [[P]] (ألوان من جدول) ممكن يبقى فيها لون شفاف. JPEG مبيعرفش الشفافية، فلازم نتصرّف.`,
            R`بيحوّل الأنواع التلاتة لـ [[RGBA]]، عشان يبقى فيه channel [[A]] (الشفافية) دايمًا ناخده كـ mask بعد سطرين.`,
            R`صورة جديدة بيضا بنفس المقاس ومن غير شفافية ([[RGB]]): دي الخلفية اللي هنحط الصورة عليها.`,
            R`بيلزق الصورة على الخلفية البيضا، و [[mask]] بالـ channel [[A]] معناه: البكسل الشفاف ميتلزقش فيفضل أبيض، والنص شفاف يتمزج. من غير ده الشفاف كان ممكن يطلع أسود.`,
            R`من هنا نكمّل بالصورة اللي على الخلفية البيضا بدل الأصلية.`,
            R`[[convert("RGB")]] بيضمن إن الصورة RGB قبل الحفظ مهما كان نوعها الأصلي (حفظ [[RGBA]] كـ JPEG مثلًا بيرمي error). [[quality]] جاية من [[--quality]]، و [[optimize=True]] بيعمل pass زيادة يصغّر الملف شوية من غير ما يقلل الجودة.`,
            R`سطر لكل صورة: الاسم والمقاس قبل وبعد. الـ f-string ده مكمّل في السطر اللي بعده: جوه أقواس [[print]]، نصين ورا بعض بيتلزقوا نص واحد لوحدهم.`,
            R`باقي السطر: الحجم بالـ KB قبل وبعد ([[// 1024]] قسمة صحيحة من غير كسور)، فتشوف وفّرت قد إيه.`,
            R`نجح: كل الصور اتعملت، و [[sys.exit]] تحت بيوصّل الـ 0 للشِل.`,
            R`يشتغل بس لما تشغّل الملف مباشرة، مش لو اتعمله [[import]] من سكربت تاني.`,
            R`بينادي [[main]] ويبعت الرقم اللي رجعته لـ [[sys.exit]] كـ exit code.`,
          ],
          sol: R`جربتها على صور تجربة كبيرة (noise مولّد بـ Pillow، فالضغط أوحش من صور حقيقية):

[[IMG_0001.jpg: 4000x3000 -> 1600x1200, 10914 KB -> 728 KB]]
[[IMG_0002.JPG: 4000x3000 -> 1600x1200, 9564 KB -> 589 KB]]
[[logo.png: 800x400 -> 800x400, 1 KB -> 4 KB]]

[[IMG_0002.JPG]] متخزنة 3000×4000 ومعاها EXIF orientation = 6، فبعد [[exif_transpose]] بقت 4000×3000 بالشكل اللي الموبايل كان بيعرضه. واللوجو ماتكبّرش، وفي [[small/logo.jpg]] بكسل الركن (اللي كان شفاف) طلع [[(255, 255, 255)]] أبيض، والجزء الأحمر [[(200, 30, 30)]]. و [[notes.txt]] اتساب.

[[python3 -S]]: [[Pillow is missing: python -m pip install Pillow]] و exit 1.`
        },
        {
          cmd: "notify.py",
          title: "السكربت يبعتلك إيميل لما يخلص أو يفشل",
          desc: R`سكربت متجدول بالليل محتاج يقولك النتيجة. [[smtplib]] و [[email.message.EmailMessage]] في المكتبة الأساسية بيبعتوا إيميل بعنوان ونص عربي ومرفقات.

الإعدادات (السيرفر والبورت والإيميل والباسورد) من متغيرات البيئة، مش من الكود. ومع Gmail أو Outlook الباسورد مش باسورد حسابك: «App Password» بتعمله من إعدادات الأمان بعد تفعيل التحقق بخطوتين، ومخصوص للسكربت ده، وتقدر تلغيه لوحده.`,
          example: R`#!/usr/bin/env python3
"""Send a short email: notify.py SUBJECT BODY [ATTACHMENT]. Settings come from the environment."""
import mimetypes
import os
import smtplib
import ssl
import sys
from email.message import EmailMessage
from pathlib import Path
def send_mail(subject: str, body: str, attachment: Path | None = None) -> None:
    host = os.environ.get("SMTP_HOST", "smtp.gmail.com")
    port = int(os.environ.get("SMTP_PORT", "587"))
    user = os.environ["SMTP_USER"]
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = user
    msg["To"] = os.environ.get("MAIL_TO", user)
    msg.set_content(body)
    if attachment:
        ctype = mimetypes.guess_type(attachment.name)[0] or "application/octet-stream"
        maintype, subtype = ctype.split("/", 1)
        msg.add_attachment(attachment.read_bytes(), maintype=maintype, subtype=subtype, filename=attachment.name)
    with smtplib.SMTP(host, port, timeout=20) as smtp:
        if os.environ.get("SMTP_TLS", "1") == "1":
            smtp.starttls(context=ssl.create_default_context())
            smtp.login(user, os.environ["SMTP_PASSWORD"])
        smtp.send_message(msg)
if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    try:
        send_mail(sys.argv[1], sys.argv[2], Path(sys.argv[3]) if len(sys.argv) > 3 else None)
    except KeyError as e:
        sys.exit(f"error: environment variable {e} is not set")
    except (smtplib.SMTPException, OSError) as e:
        sys.exit(f"error: could not send: {e}")
    print("sent")`,
          try: R`جرّب من غير ما تبعت إيميل حقيقي: [[pip install aiosmtpd]] وفي ترمنال تاني [[python -m aiosmtpd -n -l localhost:8025]] (سيرفر بيطبع أي إيميل يوصله). وبعدين [[SMTP_HOST=localhost SMTP_PORT=8025 SMTP_TLS=0 SMTP_USER=bot@example.com MAIL_TO=you@example.com python3 notify.py "Backup ok: 3 files" "النسخة الاحتياطية خلصت" report.csv]]. وجرّب من غير [[SMTP_USER]]، وبـ [[SMTP_TLS=1]] على نفس السيرفر.

في PowerShell المتغيرات بتتكتب قبلها: [[$env:SMTP_HOST="localhost"; $env:SMTP_PORT="8025"; $env:SMTP_TLS="0"; $env:SMTP_USER="bot@example.com"; $env:MAIL_TO="you@example.com"]] وبعدين [[python notify.py "Backup ok: 3 files" "النسخة الاحتياطية خلصت" report.csv]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** مع [[python -m aiosmtpd -n -l localhost:8025]] (aiosmtpd 1.4.6)، شغّل السكربت بـ [[SMTP_TLS=1]]. هيطبع إيه؟`, done: R`[[SMTPNotSupportedError: STARTTLS extension not supported by server.]]، لأن السيرفر التجريبي مفيهوش TLS. وفهمت إن نفس الرسالة على سيرفر حقيقي معناها إعداد غلط، ومينفعش السكربت يكمّل من غير تشفير.` },
            { lvl: 'تطبيق', t: R`**اقرا:** ابعت إيميل بعنوان عربي ومرفق [[report.csv]]، وبص على اللي aiosmtpd طبعه.`, done: R`العنوان ظاهر متشفّر بشكل [[=?utf-8?...?=]] والمرفق ليه جزء لوحده فيه [[Content-Disposition: attachment; filename="report.csv"]]، يعني [[EmailMessage]] عمل الترميز لوحده.` },
            { lvl: 'تطبيق', t: R`**ابني:** [[run_and_notify.py -- COMMAND...]] بيشغّل أي أمر بـ [[subprocess.run]]، وبعد ما يخلص يبعت إيميل فيه الـ exit code والمدة وآخر ٢٠ سطر من الناتج.`, done: R`[[run_and_notify.py -- python -c "import sys; sys.exit(3)"]] بيبعت إيميل عنوانه فيه «FAILED (3)»، وأمر ناجح عنوانه «OK»، والسكربت نفسه بيخرج بنفس الـ exit code بتاع الأمر.` },
            { lvl: 'تحدي', t: R`**اكتب اختبار:** اختبر دالة بناء الرسالة من غير شبكة (العنوان والمستلم والمرفق)، واختبر دالة الإرسال بـ [[patch("smtplib.SMTP")]] واتأكد إنها نادت [[starttls]] و [[login]] و [[send_message]] بالترتيب.`, done: R`الاختبارين خضر من غير سيرفر، والترتيب اتأكد بـ [[mock_calls]]، ولو [[SMTP_PASSWORD]] مش موجود الدالة بترمي خطأ واضح قبل ما تفتح اتصال.` },
          ],
          deep: {
            why: R`cron بيشغّل الـ backup الساعة 2 بالليل وبيفشل، ومحدش بيعرف لحد ما تحتاج الـ backup. إيميل «فشل» (أو تقرير كل يوم) بيقفل الدايرة.`,
            how: R`[[EmailMessage]]: الـ headers زي dict ([[msg["Subject"] ]])، و [[set_content]] النص (العربي بيتعمله encoding لوحده). و [[add_attachment]] محتاج النوع: [[mimetypes.guess_type("report.csv")]] بيرجّع [[text/csv]].

البورت 587 مع [[starttls()]]: الاتصال يبدأ عادي وبعدين يتشفّر قبل الـ login. و [[ssl.create_default_context()]] بيتأكد من شهادة السيرفر. (فيه كمان بورت 465 بـ [[smtplib.SMTP_SSL]] مشفّر من الأول.) و [[SMTP_TLS=0]] للتجربة المحلية بس، عمره ما يتحط مع سيرفر حقيقي.

[[os.environ["SMTP_USER"] ]] بـ [[[]]] مش get: لو ناقص يرمي [[KeyError]]، والـ except اللي تحت بيحوّله رسالة مفهومة.

[[timeout=20]] عشان سيرفر مش بيرد ميعلّقش السكربت. و [[OSError]] بيمسك connection refused و DNS.

بدائل أبسط من الإيميل: Telegram bot أو Slack أو Discord webhook أو ntfy.sh: كلهم [[requests.post(url, json=...)]] واحد. الإيميل لسه الأنسب لتقارير فيها مرفقات.`,
            when: "آخر أي سكربت متجدول: لو فشل دايمًا، ولو نجح حسب الحاجة. ومتبعتش إيميل كل 5 دقايق.",
            mistakes: R`باسورد حسابك الحقيقي جوه السكربت (أو حتى في .env بدل App Password). و [[SMTP_TLS=0]] على النت. وإيميل في loop لكل ملف فـ Gmail يقفل الحساب كـ spam. والسكربت يفشل لأن الإيميل فشل، والشغل نفسه كان نجح: خلّي الإيميل في try لوحده.`
          },
          teach: R`## السكربت بيعمل إيه؟

بيبعت إيميل فيه عنوان ونص ومرفق اختياري: [[notify.py SUBJECT BODY [ATTACHMENT] ]]. وكل إعدادات السيرفر من متغيرات البيئة، فالباسورد عمره ما بيبقى جوه الكود. وأي فشل بيطلع سطر واحد مفهوم و exit 1.

---

## ١. الـ imports

| الموديول | بيعمل إيه |
|---|---|
| [[mimetypes]] | يخمّن نوع الملف من امتداده ([[report.csv]] ← [[text/csv]]) |
| [[os]] | [[os.environ]]: متغيرات البيئة |
| [[smtplib]] | **SMTP** (Simple Mail Transfer Protocol): البروتوكول اللي الإيميلات بتتبعت بيه |
| [[ssl]] | التشفير والتأكد من شهادة السيرفر |
| [[EmailMessage]] | الإيميل نفسه: headers ونص ومرفقات |

---

## ٢. الإعدادات من البيئة

~~~python
host = os.environ.get("SMTP_HOST", "smtp.gmail.com")
port = int(os.environ.get("SMTP_PORT", "587"))
user = os.environ["SMTP_USER"]
~~~

[[os.environ]] شبه dict فيه متغيرات البيئة كلها، والقيم دايمًا **نصوص**:

| الطريقة | لو المتغير مش موجود |
|---|---|
| [[os.environ.get("SMTP_HOST", "smtp.gmail.com")]] | ياخد الـ default |
| [[os.environ["SMTP_USER"] ]] | يرمي [[KeyError]] فالسكربت يقف، وده المطلوب لقيمة مالهاش default معقول |

- [[int(...)]] لأن البورت جاي نص [["587"]] ولازم يبقى رقم.
- [[SMTP_USER]] بالأقواس المربعة قصد: مفيش قيمة افتراضية معقولة لإيميلك، فلو ناقص يبقى غلط ولازم يقف.

---

## ٣. بناء الرسالة

~~~python
msg = EmailMessage()
msg["Subject"] = subject
msg["From"] = user
msg["To"] = os.environ.get("MAIL_TO", user)
msg.set_content(body)
~~~

- الـ headers بتتكتب زي مفاتيح dict.
- [[MAIL_TO]] لو مش موجود، الإيميل بيروح لنفسك.
- [[set_content(body)]] النص. والعربي بيتعمله encoding لوحده ([[charset="utf-8"]] زي ما هنشوف في الناتج).

### المرفق

~~~python
if attachment:
    ctype = mimetypes.guess_type(attachment.name)[0] or "application/octet-stream"
    maintype, subtype = ctype.split("/", 1)
    msg.add_attachment(attachment.read_bytes(), maintype=maintype, subtype=subtype, filename=attachment.name)
~~~

نفكه من جوه لبرة (جربت السطور دي في [[python:3.13-slim]]):

1. [[mimetypes.guess_type("report.csv")]] بترجّع tuple [[('text/csv', None)]]: النوع، والـ encoding (زي gzip). و [[[0] ]] بتاخد النوع بس.
2. امتداد مش معروف بيرجّع [[(None, None)]]، فـ [[or "application/octet-stream"]] = «binary عام».
3. [[split("/", 1)]] بتقسم مرة واحدة على أول [[/]]: [[['text', 'csv'] ]]، وبتتفك لـ [[maintype]] و [[subtype]].
4. [[read_bytes()]] الملف كله كـ bytes، و [[add_attachment]] بيضيفه باسمه، والإيميل بيتحوّل لـ [[multipart/mixed]] (نص + مرفقات).

---

## ٤. الإرسال

~~~python
with smtplib.SMTP(host, port, timeout=20) as smtp:
    if os.environ.get("SMTP_TLS", "1") == "1":
        smtp.starttls(context=ssl.create_default_context())
        smtp.login(user, os.environ["SMTP_PASSWORD"])
    smtp.send_message(msg)
~~~

| السطر | بيعمل إيه |
|---|---|
| [[smtplib.SMTP(host, port, timeout=20)]] | يفتح اتصال بالسيرفر، ولو مردّش في 20 ثانية يرمي error |
| [[with ... as smtp]] | بيقفل الاتصال (QUIT) لوحده في الآخر |
| [[SMTP_TLS]] | افتراضيه [["1"]]: شفّر. [["0"]] للتجربة المحلية بس |
| [[starttls(...)]] | الاتصال بدأ عادي، والأمر ده بيحوّله مشفّر قبل ما الباسورد يتبعت |
| [[ssl.create_default_context()]] | بيتأكد إن شهادة السيرفر سليمة واسمها صح |
| [[login(user, ...SMTP_PASSWORD)]] | الدخول، بالـ App Password |
| [[send_message(msg)]] | يبعت الرسالة، وبياخد المُرسِل والمستلم من [[From]] و [[To]] اللي في الرسالة نفسها |

البورت [[587]] ده بورت «ابعت عادي وبعدين STARTTLS». فيه كمان [[465]] بيبقى مشفّر من أول لحظة، ومعاه [[smtplib.SMTP_SSL]] بدل [[SMTP]].

---

## ٥. آخر الملف: الأخطاء

~~~python
if len(sys.argv) < 3:
    sys.exit(__doc__)
try:
    send_mail(sys.argv[1], sys.argv[2], Path(sys.argv[3]) if len(sys.argv) > 3 else None)
except KeyError as e:
    sys.exit(f"error: environment variable {e} is not set")
except (smtplib.SMTPException, OSError) as e:
    sys.exit(f"error: could not send: {e}")
print("sent")
~~~

- [[sys.argv]]: [[[0] ]] اسم السكربت، و [[[1] ]] العنوان، و [[[2] ]] النص، و [[[3] ]] المرفق لو موجود. أقل من 3 = الـ docstring كـ usage.
- [[KeyError]] بييجي من [[os.environ["..."] ]]، و [[{e}]] بيطبع اسم المفتاح بعلامات التنصيص.
- [[SMTPException]] أب كل أخطاء smtplib (الباسورد غلط، السيرفر رفض...). و [[OSError]] أخطاء الشبكة: connection refused و DNS و timeout.

---

## ٦. التشغيل من غير إيميل حقيقي

[[aiosmtpd]] سيرفر SMTP صغير بيطبع أي إيميل يوصله بدل ما يبعته. جربت في [[python:3.13-slim]] على Docker، وسطّبته في venv جوه الـ container:

~~~bash
python -m aiosmtpd -n -l localhost:8025 &
SMTP_HOST=localhost SMTP_PORT=8025 SMTP_TLS=0 SMTP_USER=bot@example.com MAIL_TO=you@example.com \
  python3 notify.py "Backup ok: 3 files" "النسخة الاحتياطية خلصت" report.csv
~~~

- [[-n]]: من غير ما يحاول يغيّر اليوزر (setuid)، و [[-l localhost:8025]]: يسمع فين.
- [[VAR=value command]] في bash بيحط المتغيرات للأمر ده بس.

السكربت طبع [[sent]]، والسيرفر طبع (مختصر):

~~~text الناتج
Subject: Backup ok: 3 files
From: bot@example.com
To: you@example.com
Content-Type: multipart/mixed; boundary="===============4172144105231859663=="

Content-Type: text/plain; charset="utf-8"
Content-Transfer-Encoding: 8bit

النسخة الاحتياطية خلصت

Content-Type: text/csv
Content-Transfer-Encoding: base64
Content-Disposition: attachment; filename="report.csv"

aWQsdG90YWwKMSw1Cg==
~~~

- [[multipart/mixed]] ومعاها [[boundary]]: نص عشوائي بيفصل الأجزاء.
- المرفق بقى **base64**: طريقة بتكتب أي bytes بحروف عادية عشان تعدّي في الإيميل. [[aWQsdG90YWwKMSw1Cg==]] هو [[id,total]] و [[1,5]].

### حالات الفشل

| جربت | الناتج (exit 1 في الكل) |
|---|---|
| من غير [[SMTP_USER]] | [[error: environment variable 'SMTP_USER' is not set]]: الـ [[KeyError]] اتمسك وطلع اسم المتغير الناقص |
| [[SMTP_TLS=1]] على aiosmtpd | [[error: could not send: STARTTLS extension not supported by server.]]: السيرفر المحلي مبيدعمش التشفير، فجرّبه بـ [[SMTP_TLS=0]] |
| بورت مقفول | [[error: could not send: [Errno 111] Connection refused]] |
| عنوان بس | الـ docstring |

على ويندوز (PowerShell، Python 3.14 في venv، والمتغيرات بـ [[$env:SMTP_HOST="localhost"]] ...) الإرسال اشتغل والإيميل وصل بنفس الشكل والعربي سليم، والبورت المقفول طلع [[error: could not send: [WinError 10061] No connection could be made because the target machine actively refused it]].

> مع Gmail أو Outlook الحقيقي: [[SMTP_TLS]] سيبه 1، و [[SMTP_PASSWORD]] يبقى App Password. الجزء ده من الـ docs بتاعتهم، مجربتهوش هنا عشان مفيش حساب.

---

## الخلاصة

| الحتة | ليه |
|---|---|
| الإعدادات من [[os.environ]] | الباسورد مش في الكود |
| [[EmailMessage]] + [[add_attachment]] | نص عربي ومرفق صح |
| [[starttls]] قبل [[login]] | الباسورد ميتبعتش مكشوف |
| [[timeout=20]] | سيرفر ميت ميعلّقش السكربت |
| [[except]] بأنواع | كل فشل سطر مفهوم و exit 1 |`,
          lines: [
            R`الـ docstring بيقول طريقة التشغيل (عنوان ونص ومرفق اختياري) وإن الإعدادات من متغيرات البيئة. مفيش argparse، بس تحت لو الـ arguments ناقصة [[sys.exit(__doc__)]] بيطبعه، فهو رسالة الـ usage نفسها.`,
            R`[[mimetypes]] بيخمّن نوع الملف من امتداده (زي [[text/plain]] لـ [[.txt]])، عشان الإيميل يقول للبرنامج اللي هيفتحه ده نوعه إيه. على ويندوز التخمين ممكن ييجي من الـ registry، فـ [[.csv]] مثلًا ممكن يطلع [[application/vnd.ms-excel]] بدل [[text/csv]].`,
            R`[[os]] عشان [[os.environ]]: متغيرات البيئة اللي فيها السيرفر والإيميل والباسورد، فمفيش باسورد مكتوب في الكود ولا بيتعمله commit في git.`,
            R`[[smtplib]] بيتكلم SMTP، البروتوكول اللي الإيميل بيتبعت بيه. بنستخدم منه [[smtplib.SMTP]] (الاتصال) و [[smtplib.SMTPException]] (أخطاء السيرفر).`,
            R`[[ssl]] عشان [[ssl.create_default_context()]]: إعدادات تشفير بتتأكد من شهادة السيرفر واسمه، فمحدش في النص يقدر يتنكّر إنه السيرفر ويلقط الباسورد.`,
            R`[[sys]] عشان [[sys.argv]] (العنوان والنص والمرفق) و [[sys.exit]] (رسايل الـ error والـ exit code).`,
            R`[[EmailMessage]] من [[email.message]] بيبني الإيميل نفسه: الـ headers زي Subject و From، والنص، والمرفقات، وبيتعامل مع العربي والـ encoding لوحده.`,
            R`[[Path]] للمرفق: [[name]] اسمه اللي هيظهر في الإيميل، و [[read_bytes()]] محتواه.`,
            R`دالة بتبعت إيميل واحد: عنوان ونص ومرفق اختياري ([[None]] افتراضيًا). منفصلة عن الجزء اللي تحت، فأي سكربت تاني يقدر يعمل [[import]] وينادي [[send_mail]] لما يخلص.`,
            R`عنوان سيرفر SMTP من المتغير [[SMTP_HOST]]، ولو مش موجود ياخد [[smtp.gmail.com]].`,
            R`البورت من [[SMTP_PORT]] أو [[587]]. متغيرات البيئة دايمًا نصوص، فـ [[int()]] بيحوّله رقم لأن [[smtplib]] عايز رقم.`,
            R`الإيميل بتاعك، بالأقواس المربعة قصد: مفيش قيمة افتراضية معقولة، فلو [[SMTP_USER]] مش موجود بيرمي [[KeyError]]، والجزء اللي تحت بيحوّله رسالة واضحة.`,
            R`رسالة فاضية هنملاها حاجة حاجة. الـ headers بتتكتب فيها زي مفاتيح dict.`,
            R`عنوان الإيميل من أول argument. لو فيه عربي، [[EmailMessage]] بيعمله encode لوحده عشان يعدّي في الـ header.`,
            R`المُرسِل هو نفس إيميل الدخول، عشان الإيميل يبان جاي من الحساب اللي فعلًا بعته.`,
            R`المستلم من [[MAIL_TO]]، ولو مش موجود يبعت لنفسك ([[user]])، وده الطبيعي لإيميل تنبيه من سكربت.`,
            R`نص الإيميل من تاني argument. [[set_content]] بيختار الـ encoding لوحده (UTF-8 للعربي)، فالعربي بيوصل سليم.`,
            R`المرفق اختياري: لو [[None]] السطور التلاتة اللي جوه متتنفذش، والإيميل يتبعت نص بس.`,
            R`[[guess_type]] بيرجّع tuple أولها النوع زي [[text/csv]]. لو الامتداد مش معروف بيرجّع [[None]]، فـ [[or]] بتحط [[application/octet-stream]]: «bytes عامة» اللي أي برنامج إيميل بيعرضها كملف للتحميل.`,
            R`[[add_attachment]] عايز النوع متقسم جزئين: [[text/csv]] تبقى [[text]] و [[csv]]. الـ [[1]] معناه اقسم عند أول [[/]] بس.`,
            R`بيضيف محتوى الملف كـ bytes باسمه الأصلي. الإيميل بيتحوّل لـ [[multipart/mixed]] (نص + مرفق)، والمرفق بيتكتب base64. لو الملف مش موجود [[read_bytes]] بيرمي [[FileNotFoundError]]، وده نوع من [[OSError]] فبيتمسك تحت كـ [[could not send]].`,
            R`بيفتح اتصال بالسيرفر والبورت، ولو مردّش في 20 ثانية يرمي error بدل ما السكربت يعلّق. [[with]] بيبعت [[QUIT]] ويقفل الاتصال في الآخر حتى لو حصل error.`,
            R`التشفير والدخول بيحصلوا بس لو [[SMTP_TLS]] بـ [["1"]] (الافتراضي). [["0"]] للتجربة على سيرفر محلي زي aiosmtpd، اللي مبيدعمش TLS ولا محتاج دخول.`,
            R`الاتصال على 587 بيبدأ عادي، و [[starttls]] بيحوّله مشفّر قبل ما الباسورد يتبعت. الـ [[context]] مهم: من غيره [[starttls]] بيشفّر بس من غير ما يتأكد من شهادة السيرفر.`,
            R`الدخول بالإيميل و [[SMTP_PASSWORD]] (App Password مش باسورد حسابك). السطر جوه الـ if قصد: الباسورد ميتبعتش أبدًا على اتصال مش مشفّر، ولو [[SMTP_TLS=0]] مفيش دخول خالص.`,
            R`بيبعت الرسالة، وبياخد المُرسِل والمستلم من headers الـ [[From]] و [[To]] نفسها. لو السيرفر رفض بيرمي [[SMTPException]].`,
            R`الجزء ده يشتغل بس لما تشغّل [[notify.py]] مباشرة؛ لو سكربت تاني عمل [[import]] عشان [[send_mail]]، مفيش إيميل هيتبعت لوحده.`,
            R`[[sys.argv]] أوله اسم السكربت، فطوله أقل من 3 يعني العنوان أو النص ناقص.`,
            R`بيطبع الـ docstring (طريقة الاستخدام) على stderr ويخرج بـ 1، فمفيش إيميل بيتبعت ناقص.`,
            R`كل أنواع الفشل المتوقعة هتتمسك تحت، وكل واحد برسالة سطر واحد بدل traceback.`,
            R`بيبعت بالعنوان والنص، والمرفق [[Path]] لو فيه argument تالت، وإلا [[None]].`,
            R`[[KeyError]] هنا معناه إن [[os.environ]] بالأقواس ملقاش متغير ([[SMTP_USER]] أو [[SMTP_PASSWORD]]).`,
            R`بيقول اسم المتغير الناقص بالظبط (الـ [[e]] بيتطبع [['SMTP_USER']] بعلامات التنصيص) ويخرج بـ 1.`,
            R`[[SMTPException]] لأي رفض من السيرفر (باسورد غلط، STARTTLS مش مدعوم)، و [[OSError]] لمشاكل الشبكة (بورت مقفول، DNS، timeout) ولملف المرفق لو مش موجود.`,
            R`بيطبع السبب ويخرج بـ 1، فسكربت الـ backup أو cron يعرف إن التنبيه نفسه موصلش.`,
            R`لو وصل هنا يبقى السيرفر قبل الرسالة: يطبع [[sent]] ويخرج بـ 0. «قبلها» مش معناها إنها وصلت الـ inbox؛ ممكن تروح spam.`,
          ],
          sol: R`السكربت طبع [[sent]]، وسيرفر aiosmtpd طبع الإيميل:

[[Subject: Backup ok: 3 files]]
[[From: bot@example.com]]
[[To: you@example.com]]
[[Content-Type: multipart/mixed; ...]]
وجواه جزء [[Content-Type: text/plain; charset="utf-8"]] فيه [[النسخة الاحتياطية خلصت]]، وجزء [[Content-Type: text/csv]] و [[Content-Disposition: attachment; filename="report.csv"]].

من غير [[SMTP_USER]]: [[error: environment variable 'SMTP_USER' is not set]] و exit 1.
بـ TLS على السيرفر المحلي: [[error: could not send: STARTTLS extension not supported by server.]]
وبورت مقفول: [[error: could not send: [Errno 111] Connection refused]]، وعلى ويندوز [[error: could not send: [WinError 10061] No connection could be made because the target machine actively refused it]]. (جربت الأربع حالات على لينكس، والإرسال والبورت المقفول على ويندوز كمان.)

كل فشل رسالة سطر واحد و exit 1، فالسكربت اللي بينادي notify.py يقدر يعرف.`
        },
        {
          cmd: "telegram_bot.py",
          title: "بوت Telegram بالـ Bot API الرسمي، وتجرّبه على سيرفر مزيّف من غير token",
          learn: R`تكتب بوت Telegram بالمكتبة القياسية بس: يرد على أوامر، ويفتكر آخر رسالة اتعالجت، ويتعامل مع الأخطاء. وتختبره كله على سيرفر Bot API مزيّف انت كاتبه، قبل ما تلمس token حقيقي.`,
          out: R`سكربت بيبعتلك على الموبايل ويستقبل منك أوامر ([[/time]] و [[/echo]])، ومعاه سيرفر تجربة بيخليك تطوّر وتختبر من غير نت ولا حساب.`,
          use: {
            work: R`إشعار على الموبايل لما backup يخلص أو موقع يقع، وأوامر صغيرة تبعتها من أي مكان ([[/status]] و [[/disk]]). أسرع من الإيميل وأسهل من أي dashboard.`,
            prog: R`Bot API مجرد HTTPS و JSON: نفس اللي اتعلمته في درس «requests و urllib مع timeout». واللي بتتعلمه هنا (long polling، و offset، وملف حالة، وسيرفر مزيّف للاختبار) بينفع مع أي API.`,
            cs: R`long polling: العميل بيسأل والسيرفر بيمسك الطلب مفتوح لحد ما يجيله جديد أو الوقت يخلص، فالرد بيوصل في أجزاء من الثانية من غير ما تسأل كل ثانية.`,
          },
          desc: R`Telegram بيدّي أي بوت **Bot API**: عنوان HTTPS لكل عملية، [[https://api.telegram.org/bot<TOKEN>/<METHOD>]]، والرد دايمًا JSON فيه [[ok]] و [[result]]. البوت عبارة عن سكربت بيسأل كل شوية «فيه رسايل جديدة؟» بـ [[getUpdates]]، ويرد بـ [[sendMessage]]. مفيش مكتبة لازمة: [[urllib]] و [[json]] كفاية.

الـ token بتاخده من [[@BotFather]] جوه Telegram، وهو زي باسورد البوت: أي حد معاه يقدر يبعت باسم البوت ويقرا رسايله. فبيتقري من متغير بيئة ([[BOT_TOKEN]])، وعمره ما يتكتب في الكود.

والدرس **مش محتاج token حقيقي**: هنكتب سيرفر صغير بـ [[http.server]] بيقلّد الـ Bot API (نفس الـ URLs ونفس شكل الـ JSON)، والبوت بيكلّمه بدل Telegram لما [[TELEGRAM_API]] يشاور عليه. كل الناتج اللي تحت اتشغّل فعلًا على السيرفر ده بـ Python 3.14 على ويندوز و [[python:3.12-slim]] في Docker. أما الكلام عن Telegram الحقيقي (BotFather، والـ chat id، والـ 409، والـ webhooks، والحدود) فمن وثائق Bot API الرسمية ([[core.telegram.org/bots/api]]) ومتجرّبش هنا.`,
          example: R`#!/usr/bin/env python3
"""Echo bot on the Telegram Bot API: BOT_TOKEN=... python bot.py [--once]"""
import json
import logging
import os
import sys
import urllib.error
import urllib.request
from datetime import datetime
from pathlib import Path
from typing import Any
API = os.environ.get("TELEGRAM_API", "https://api.telegram.org")
STATE = Path(__file__).with_name("bot_state.json")
log = logging.getLogger("bot")
def call(token: str, method: str, **params: Any) -> Any:
    req = urllib.request.Request(f"{API}/bot{token}/{method}", data=json.dumps(params).encode(),
                                 headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=params.get("timeout", 0) + 10) as r:
            body = json.load(r)
    except urllib.error.HTTPError as e:
        body = json.load(e)
    if not body.get("ok"):
        raise RuntimeError(f"{method}: {body.get('error_code')} {body.get('description')}")
    return body["result"]
def answer(text: str) -> str:
    if text == "/start":
        return "أهلًا! ابعت /time أو /echo وأي كلام."
    if text == "/time":
        return datetime.now().strftime("%Y-%m-%d %H:%M")
    if text.startswith("/echo "):
        return text.removeprefix("/echo ")
    return "مش فاهم. جرّب /start"
def main(argv: list[str]) -> int:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    token, once = os.environ.get("BOT_TOKEN"), "--once" in argv
    if not token:
        print("error: BOT_TOKEN is not set", file=sys.stderr)
        return 2
    offset = json.loads(STATE.read_text())["offset"] if STATE.exists() else 0
    try:
        log.info("running as @%s", call(token, "getMe")["username"])
        while True:
            for u in call(token, "getUpdates", offset=offset, timeout=0 if once else 25):
                offset = u["update_id"] + 1
                msg = u.get("message") or {}
                if "text" in msg:
                    reply = answer(msg["text"])
                    call(token, "sendMessage", chat_id=msg["chat"]["id"], text=reply)
                    log.info("chat %s: %r -> %r", msg["chat"]["id"], msg["text"], reply)
                STATE.write_text(json.dumps({"offset": offset}))
            if once:
                return 0
    except (RuntimeError, OSError) as e:
        print(f"error: {e}", file=sys.stderr)
        return 1
    except KeyboardInterrupt:
        return 0
if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))`,
          lines: [
            R`الـ docstring بيقول البوت ده بيعمل إيه وبيتشغّل إزاي: [[BOT_TOKEN]] في البيئة، و [[--once]] اختياري (يعالج اللي موجود ويخرج، للاختبار و cron).`,
            R`[[json]] عشان نحوّل الطلب لـ JSON ونقرا رد الـ API، لأن Bot API بيتكلم JSON بس.`,
            R`[[logging]] عشان كل رسالة اتعالجت تتسجّل بوقتها على stderr، والبوت ده هيفضل شغال ساعات فـ print مش كفاية (درس «logging بدل print»).`,
            R`[[os]] عشان [[os.environ]]: الـ token وعنوان الـ API جايين من البيئة مش من الكود.`,
            R`[[sys]] عشان [[sys.argv]] و [[sys.exit]] و [[sys.stderr]].`,
            R`[[urllib.error]] فيه [[HTTPError]]: الـ exception اللي [[urlopen]] بيرميه لما الرد ٤xx أو ٥xx.`,
            R`[[urllib.request]] بيبعت طلبات HTTP من المكتبة القياسية، فالبوت مش محتاج [[pip install]] خالص ويشتغل على أي سيرفر عليه Python.`,
            R`[[datetime]] عشان أمر [[/time]] يرد بالوقت.`,
            R`[[Path]] عشان ملف الحالة يتحط جنب السكربت (درس «Path(__file__).parent»).`,
            R`[[Any]] من [[typing]]: نوع رد الـ API بيختلف حسب الـ method (dict مرة و list مرة)، فبنقول لـ mypy «أي حاجة» بدل نوع غلط (درس «mypy»).`,
            R`[[API]] عنوان الـ Bot API. الـ default هو Telegram الحقيقي، ولو [[TELEGRAM_API]] موجود (زي [[http://127.0.0.1:8081]]) البوت بيكلّم السيرفر المزيّف. ده السطر اللي خلّى الدرس كله يتجرّب من غير token.`,
            R`[[STATE]] ملف [[bot_state.json]] جنب السكربت، فيه آخر [[offset]]. من غيره البوت لو اتقفل واتفتح هيرد على نفس الرسايل تاني.`,
            R`[[log]] logger باسم [[bot]]، والإعداد بتاعه في [[main]].`,
            R`[[call]] دالة واحدة لكل الـ methods: [[call(token, "sendMessage", chat_id=42, text="hi")]]. [[**params]] بيجمع أي باراميترات بالاسم في dict، وهي نفسها اللي بتتبعت JSON.`,
            R`بنبني الطلب: الـ URL [[API/bot<TOKEN>/<method>]] بالظبط زي الوثائق، و [[data=]] الـ JSON كـ bytes (وجود [[data]] بيخلّي الطلب POST لوحده).`,
            R`[[Content-Type: application/json]] بيقول للسيرفر الـ body ده JSON. Bot API بيقبل كمان form و query string، بس JSON أسهل مع العربي والقيم المتداخلة.`,
            R`[[try]] لأن [[urlopen]] بيرمي exception لو الرد مش ٢xx، وإحنا عايزين نقرا الـ JSON حتى في الحالة دي.`,
            R`[[timeout]] = الـ [[timeout]] بتاع long polling + ١٠ ثواني. لـ [[getUpdates]] بـ ٢٥ يبقى ٣٥ ثانية، عشان السيرفر هيمسك الطلب ٢٥ ثانية قصد ومينفعش نقطعه قبلها. ولباقي الـ methods ١٠ ثواني.`,
            R`[[json.load(r)]] بيقرا الرد ويحوّله dict، وشكله دايمًا [[{"ok": true, "result": ...}]].`,
            R`لو الرد ٤xx أو ٥xx: الـ [[HTTPError]] نفسه بيتقري زي الرد، والـ Bot API بيبعت فيه JSON برضه بـ [[ok: false]] و [[error_code]] و [[description]].`,
            R`نقرا الـ JSON بتاع الخطأ بدل ما نرمي الـ exception الخام، عشان الرسالة تبقى [[401 Unauthorized]] مش [[HTTP Error 401]] من غير تفاصيل.`,
            R`[[ok]] هو المرجع مش الـ status code: الوثائق بتقول الرد فيه [[ok]] دايمًا، ولو [[false]] فيه [[description]].`,
            R`نرمي [[RuntimeError]] باسم الـ method والكود والوصف، مثلًا [[getMe: 401 Unauthorized]]، و [[main]] هي اللي تقرر تعمل إيه.`,
            R`نرجّع [[result]] بس: لـ [[getMe]] dict البوت، ولـ [[getUpdates]] list التحديثات، ولـ [[sendMessage]] الرسالة اللي اتبعتت.`,
            R`[[answer]] منطق البوت كله: نص داخل ونص خارج، ومفيهاش شبكة ولا ملفات، فبتتختبر بـ pytest في ثانية (درس «المنطق منفصل عن الواجهة»).`,
            R`[[/start]] أول أمر Telegram بيبعته لما حد يفتح البوت ويدوس Start.`,
            R`الرد على [[/start]]: بيعرّف المستخدم بالأوامر.`,
            R`[[/time]] أمر من غير باراميترات.`,
            R`الرد بالوقت بتاع **السيرفر** اللي البوت شغال عليه (مش وقت المستخدم)، بـ [[strftime]] (درس «datetime وأسماء الملفات»).`,
            R`[[/echo ]] بمسافة بعدها: أمر بياخد كلام. [[startswith]] بيمسك [[/echo أي حاجة]].`,
            R`[[removeprefix]] (من 3.9) بيشيل [[/echo ]] من الأول بس، فبيرجّع الكلام زي ما هو.`,
            R`أي حاجة تانية: رد ثابت بدل ما البوت يسكت، عشان المستخدم يعرف إنه شغال.`,
            R`[[main(argv) -> int]] بنفس الهيكل بتاع كل السكربتات (درس «if __name__ == "__main__":»): بترجّع الـ exit code.`,
            R`[[basicConfig]] بالوقت والمستوى، والناتج على stderr، فـ [[> out.txt]] مبياخدش اللوج.`,
            R`الـ token من البيئة، و [[once]] [[True]] لو [[--once]] في الـ arguments.`,
            R`من غير token مفيش فايدة نكمّل.`,
            R`الرسالة على stderr ([[error: BOT_TOKEN is not set]]).`,
            R`exit ٢: غلطة في طريقة التشغيل، زي argparse.`,
            R`[[offset]] من ملف الحالة لو موجود، وإلا ٠ (يعني «هات كل اللي مستني»).`,
            R`[[try]] واحد كبير حوالين الشغل كله، عشان أي خطأ شبكة أو API يطلع سطر واحد مفهوم مش traceback.`,
            R`[[getMe]] أول نداء: بيتأكد إن الـ token صح والسيرفر بيرد قبل ما نبدأ الـ loop، وبيرجّع اسم البوت فنكتبه في اللوج.`,
            R`[[while True]] البوت بيفضل شغال لحد Ctrl+C أو خطأ.`,
            R`[[getUpdates]] بـ [[offset]] (هات اللي رقمه أكبر من أو يساوي ده) و [[timeout]]: ٢٥ ثانية long polling في التشغيل العادي، و ٠ (رد على طول) مع [[--once]].`,
            R`[[offset]] = رقم التحديث + ١. الوثائق بتقول إن أي طلب [[getUpdates]] بـ offset أكبر من رقم تحديث بيعتبره اتعالج ومبيرجّعهوش تاني. ده اللي بيمنع الرد مرتين.`,
            R`[[message]] ممكن متبقاش موجودة (تحديثات تانية زي تعديل رسالة أو ضغطة زرار)، فـ [[or {}]] بيخلّي اللي بعده ميقعش.`,
            R`الرسايل اللي فيها نص بس (مش صورة ولا sticker).`,
            R`[[answer(msg["text"])]] بتاخد نص الرسالة وترجّع نص الرد، والنتيجة بتتحفظ في [[reply]] عشان نبعتها ونكتبها في اللوج. كل منطق البوت جوه [[answer]]، فالسطر ده هو الحتة الوحيدة اللي بتتغيّر لو زوّدت أوامر.`,
            R`[[sendMessage]] بـ [[chat_id]] اللي الرسالة جت منه و [[text]] الرد. ده الـ method اللي هتستخدمه لأي إشعار من أي سكربت.`,
            R`سطر لوج لكل رسالة: المحادثة والنص والرد. [[%r]] بيطبع النص بعلامات التنصيص، فالمسافات في الآخر بتبان.`,
            R`نحفظ الـ offset بعد **كل** تحديث مش في الآخر بس، فلو البوت وقع في النص مش هيعيد اللي خلص.`,
            R`مع [[--once]] نخرج بعد أول دفعة.`,
            R`[[return 0]] بيخرج من [[main]] بـ exit code ٠ (نجاح) بعد أول دفعة، فـ cron أو الاختبار يعرفوا إن البوت عالج اللي كان مستني من غير مشاكل.`,
            R`[[RuntimeError]] من [[call]] (الـ API رد بـ [[ok: false]])، و [[OSError]] بيمسك مشاكل الشبكة ([[URLError]] نوع منه): السيرفر مش شغال، أو DNS، أو timeout.`,
            R`الرسالة على stderr، مثلًا [[error: getMe: 401 Unauthorized]].`,
            R`exit ١: البوت وقف بسبب خطأ، فـ systemd أو Docker يعيد تشغيله ويبان في اللوج.`,
            R`Ctrl+C وقت الـ long polling بيرمي [[KeyboardInterrupt]].`,
            R`نخرج بـ ٠ من غير traceback، لأن ده قفل مقصود.`,
            R`السكربت بيشتغل لما تشغّله مباشرة بس، والاختبارات تقدر تعمل import لـ [[answer]] و [[call]] من غير ما البوت يبدأ.`,
            R`الـ exit code بتاع [[main]] هو exit code البرنامج.`,
          ],
          try: R`احفظ السيرفر المزيّف اللي في الشرح باسم [[fake_telegram.py]] والبوت باسم [[bot.py]] في نفس الفولدر. في ترمنال شغّل [[python fake_telegram.py 8081]]. في ترمنال تاني ابعت رسالة كأنك مستخدم: [[curl -s -X POST http://127.0.0.1:8081/_inject -H "Content-Type: application/json" -d "{\"text\": \"/time\"}"]] (في PowerShell: [[Invoke-RestMethod -Method Post http://127.0.0.1:8081/_inject -ContentType 'application/json' -Body '{"text": "/start"}']]). وبعدين شغّل البوت: [[BOT_TOKEN=123456:TEST-TOKEN TELEGRAM_API=http://127.0.0.1:8081 python bot.py --once]] (في PowerShell حط [[$env:BOT_TOKEN='123456:TEST-TOKEN']] و [[$env:TELEGRAM_API='http://127.0.0.1:8081']] الأول)، واقرا الرد في [[http://127.0.0.1:8081/_sent]]. شغّل البوت تاني وشوف إنه مردّش على نفس الرسالة. وجرّب token غلط، ومن غير token، والسيرفر مقفول.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** ابعت للسيرفر المزيّف ٣ رسايل ([[/start]] و [[/echo صباح الفل]] و [[ازيك]]) وشغّل [[bot.py --once]] مرتين ورا بعض. كام رد هيتبعت في كل مرة؟ وإيه اللي في [[bot_state.json]]؟`, done: R`أول مرة ٣ ردود ([[صباح الفل]] واحد منهم)، وتاني مرة ولا رد (اللوج مفيهوش ولا سطر [[chat]])، و [[bot_state.json]] فيه [[{"offset": 4}]]: آخر [[update_id]] كان ٣.` },
            { lvl: 'سريع', t: R`**صلّح الكود البايظ:** شغّل البوت بـ [[BOT_TOKEN=bad]]، وبعدين من غير [[BOT_TOKEN]] خالص، وبعدين والسيرفر مقفول. اكتب الرسالة والـ exit code لكل واحدة.`, done: R`[[error: getMe: 401 Unauthorized]] و ١، و [[error: BOT_TOKEN is not set]] و ٢، و [[error: <urlopen error [WinError 10061] No connection could be made because the target machine actively refused it>]] على ويندوز ([[[Errno 111] Connection refused]] على لينكس) و ١. ومفيش ولا traceback.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** [[test_answer.py]] بـ [[parametrize]] على [[answer]]: [[/start]]، و [[/echo]] بكلام عربي، و [[/echo]] من غير كلام، وأمر مش معروف، و [[/time]] (اتأكد إن شكله [[YYYY-MM-DD HH:MM]] بـ [[re.fullmatch]]).`, done: R`٥ حالات خضرا في أقل من ثانية من غير سيرفر، وحالة [[/echo]] لوحدها (من غير مسافة) طلعت «مش فاهم»، فقررت تخليها كده ولا تصلّحها وكتبت القرار في الاختبار.` },
            { lvl: 'تطبيق', t: R`**ابني:** أمر [[/disk]] بيرد بالمساحة الفاضية بـ [[shutil.disk_usage]] بالـ GB بكسر واحد، وأمر [[/help]] بيطلّع كل الأوامر من dict واحد ([[{"/time": دالة, ...}]]) بدل سلسلة [[if]].`, done: R`[[/disk]] بيرجّع رقم قريب من اللي File Explorer أو [[df -h]] بيقوله، و [[/help]] بيطلّع لستة الأوامر متولّدة من الـ dict، فزيادة أمر جديد بقت سطر واحد.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** شغّل البوت من غير [[--once]] (long polling)، وبعد ثانية ابعت [[/echo سريع]] للسيرفر المزيّف، وقيس الرد وصل بعد قد إيه.`, done: R`الرد وصل في أقل من عُشر ثانية (عندنا ٠.٠٨ على ويندوز و ٠.٠٦ في Docker) رغم إن البوت مبيسألش كل ثانية: الطلب كان مستني عند السيرفر ورجع أول ما الرسالة وصلت. و Ctrl+C قفل البوت بـ exit ٠.` },
            { lvl: 'تحدي', t: R`**ابني:** [[notify_telegram.py "النص"]] لأي سكربت من وحدة الأتمتة: بيبعت رسالة لـ [[CHAT_ID]] من البيئة بـ [[sendMessage]]، ولو النص فاضي أو أطول من ٤٠٩٦ حرف يقسمه أو يرفضه قبل ما يبعت، و retry بـ backoff لـ ٥xx و ٤٢٩ (درس «retry و backoff»).`, done: R`[[backup_zip.py ... && notify_telegram.py "backup ok"]] بيبعت للسيرفر المزيّف، والنص الفاضي مبيوصلش للسيرفر (لأن المزيّف بيرد ٤٠٠ [[Bad Request: message text is empty]] زي الوثائق)، وفيه اختبار للتقسيم.` },
          ],
          deep: {
            why: R`سكربتاتك المتجدولة (backup، مراقبة، تقرير) محتاجة تقولك النتيجة على الموبايل، وأحيانًا انت محتاج تسألها من برا ([[/status]]). البوت أبسط طريقة: مفيش سيرفر تفتحه للنت، ولا تطبيق تنزّله، ولا اشتراك. والفايدة التانية: البوت أول API حقيقي بالـ long polling و offset، والسيرفر المزيّف أول مرة تختبر فيها كود شبكة من غير شبكة.`,
            how: R`**Bot API** (من الوثائق): كل method عنوانها [[https://api.telegram.org/bot<token>/<method>]]، وبتقبل GET أو POST، والباراميترات query string أو form أو JSON. الرد JSON فيه [[ok]]، ولو [[true]] فيه [[result]]، ولو [[false]] فيه [[description]] و [[error_code]].

**طريقتين تستلم بيهم الرسايل** (من الوثائق): [[getUpdates]] (البوت هو اللي بيسأل، اللي في الدرس)، أو webhook بـ [[setWebhook]] (Telegram بيبعت لسيرفرك HTTPS). مينفعش الاتنين مع بعض: طول ما فيه webhook، [[getUpdates]] مبيشتغلش. والـ polling مش محتاج دومين ولا شهادة، فهو الأنسب لسكربت على جهازك أو VPS.

**الـ offset**: كل تحديث ليه [[update_id]] بيزيد. طلب بـ [[offset = آخر update_id + 1]] بيأكّد إن اللي قبله اتعالج. والوثائق بتقول Telegram بيحتفظ بالتحديثات اللي ماتأكدتش ٢٤ ساعة بس.

**long polling**: [[timeout=25]] بيخلّي Telegram يمسك الطلب لحد ما رسالة توصل أو الـ ٢٥ ثانية تخلص. فالبوت بيعمل حوالي طلبين في الدقيقة وهو فاضي، والرد بيوصل فورًا. والـ [[urlopen]] timeout لازم يبقى أكبر من الـ ٢٥.

**السيرفر المزيّف** بيعمل نفس الحاجات دي بالظبط: نفس شكل الـ URL والـ JSON، و [[getUpdates]] بيستنى بـ [[threading.Condition]] لحد ما [[/_inject]] يحط رسالة، و [[sendMessage]] بيحفظ الرد في لستة تقراها من [[/_sent]]. فالكود اللي اتختبر عليه هو نفسه اللي هيشتغل على Telegram، والفرق متغير بيئة واحد.`,
            when: R`إشعارات من سكربتات (أنسب من الإيميل لأي حاجة مستعجلة)، وأوامر صغيرة لسيرفرك أو جهازك، وبوت لمجموعة صغيرة. ولو البوت كبر (أزرار، ومحادثات بخطوات، وآلاف المستخدمين) استخدم مكتبة زي [[python-telegram-bot]] أو [[aiogram]] أو webhook ورا nginx. والإيميل لسه أحسن للتقارير الطويلة والمرفقات (درس «notify.py»).`,
            mistakes: R`الـ token في الكود أو في git (أي حد شافه يقدر يتحكم في البوت: الحل [[/revoke]] من BotFather حسب الوثائق، وبعدين token جديد في [[.env]]). ونسيان الـ offset فالبوت يرد على كل الرسايل القديمة مع كل تشغيل. وتشغيل نسختين من البوت بنفس الـ token (الوثائق بتقول التانية بتاخد [[409 Conflict]]). و [[urlopen]] timeout أصغر من timeout بتاع الـ long polling فكل طلب يقع. والرد على كل رسالة في group من غير ما تفلتر (البوت بيبقى مزعج ويوصل لحدود الإرسال). وإنك تختبر على Telegram الحقيقي على طول بدل السيرفر المزيّف: كل تجربة رسايل حقيقية وبطء ومفيش اختبار تلقائي.`
          },
          teach: R`## الصورة الكبيرة

~~~text
 انت (Telegram على الموبايل)
      │ ١. رسالة "/time"
      ▼
 Telegram  ◀──── ٢. getUpdates (long polling) ────  bot.py على جهازك أو VPS
           ────▶ ٣. sendMessage("2026-11-03 18:58")
~~~

البوت **مش سيرفر**: هو سكربت بيسأل Telegram «فيه جديد؟» وبيرد. فمش محتاج دومين ولا بورت مفتوح. وعشان نجرّب من غير token ولا نت، هنحط مكان Telegram سيرفر صغير بيتكلم نفس اللغة:

~~~text
 curl أو Invoke-RestMethod ── /_inject ──▶ fake_telegram.py ◀── getUpdates/sendMessage ── bot.py
                              /_sent ◀────  (127.0.0.1:8081)
~~~

اللي اتجرّب: Python 3.14.3 على ويندوز ١١، و [[python:3.12-slim]] في Docker. ومفيش ولا مكتبة متسطّبة: المكتبة القياسية بس.

---

## ١. Bot API في سطرين (من الوثائق)

| الحاجة | الشكل |
|---|---|
| عنوان أي method | [[https://api.telegram.org/bot<TOKEN>/<METHOD>]] |
| الرد الناجح | [[{"ok": true, "result": ...}]] |
| الرد الفاشل | [[{"ok": false, "error_code": 401, "description": "Unauthorized"}]] |

والـ methods اللي هنستخدمها:

| method | بتعمل إيه | أهم باراميترات |
|---|---|---|
| [[getMe]] | بترجّع بيانات البوت. أول نداء للتأكد إن الـ token صح | مفيش |
| [[getUpdates]] | بترجّع الرسايل الجديدة (تحديثات) | [[offset]] و [[timeout]] |
| [[sendMessage]] | بتبعت رسالة | [[chat_id]] و [[text]] |

شكل التحديث اللي [[getUpdates]] بترجّعه (ده اللي السيرفر المزيّف رجّعه فعلًا لما بعتنا [[/time]]):

~~~json
{"ok": true, "result": [{"update_id": 1, "message": {"message_id": 1, "date": 1793725139,
  "chat": {"id": 42, "type": "private"}, "from": {"id": 42, "first_name": "Sara"}, "text": "/time"}}]}
~~~

| الحقل | معناه |
|---|---|
| [[update_id]] | رقم التحديث، بيزيد. منه بنحسب الـ offset |
| [[message.chat.id]] | المحادثة اللي هنرد عليها ([[chat_id]] في [[sendMessage]]) |
| [[message.text]] | النص. مش موجود لو الرسالة صورة أو sticker |
| [[message.date]] | وقت الرسالة كـ Unix timestamp (ثواني من ١٩٧٠) |

---

## ٢. السيرفر المزيّف: [[fake_telegram.py]]

ده كود الاختبار، مش جزء من البوت. بيقلّد ٣ methods، وفيه عنوانين زيادة للتجربة: [[/_inject]] (كأن مستخدم بعت رسالة) و [[/_sent]] (إيه اللي البوت بعته).

~~~python
#!/usr/bin/env python3
"""A tiny fake of the Telegram Bot API for local tests: python fake_telegram.py [PORT]."""
import json
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, urlparse

TOKEN = "123456:TEST-TOKEN"
updates: list[dict] = []
sent: list[dict] = []
lock = threading.Condition()
next_id = 1

def make_update(text: str, chat_id: int = 42) -> dict:
    global next_id
    u = {"update_id": next_id, "message": {"message_id": next_id, "date": int(time.time()),
         "chat": {"id": chat_id, "type": "private"}, "from": {"id": chat_id, "first_name": "Sara"}, "text": text}}
    next_id += 1
    return u

class Handler(BaseHTTPRequestHandler):
    def reply(self, code: int, body: dict) -> None:
        data = json.dumps(body, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def params(self) -> dict:
        url = urlparse(self.path)
        p = dict(parse_qsl(url.query))
        n = int(self.headers.get("Content-Length") or 0)
        if n:
            raw = self.rfile.read(n).decode()
            if self.headers.get("Content-Type", "").startswith("application/json"):
                p.update(json.loads(raw))
            else:
                p.update(parse_qsl(raw))
        return p

    def do_GET(self) -> None:
        self.route()

    def do_POST(self) -> None:
        self.route()

    def route(self) -> None:
        path, p = urlparse(self.path).path, self.params()
        if path == "/_inject":
            with lock:
                updates.append(make_update(p["text"], int(p.get("chat_id", 42))))
                lock.notify_all()
            return self.reply(200, {"ok": True})
        if path == "/_sent":
            return self.reply(200, {"ok": True, "result": sent})
        parts = path.strip("/").split("/")
        if len(parts) != 2 or parts[0] != "bot" + TOKEN:
            return self.reply(401, {"ok": False, "error_code": 401, "description": "Unauthorized"})
        method = parts[1]
        if method == "getMe":
            return self.reply(200, {"ok": True, "result": {"id": 123456, "is_bot": True, "first_name": "Lab Bot", "username": "lab_test_bot"}})
        if method == "getUpdates":
            offset, wait = int(p.get("offset", 0)), float(p.get("timeout", 0))
            with lock:
                updates[:] = [u for u in updates if u["update_id"] >= offset]
                if not updates and wait:
                    lock.wait(timeout=wait)
                return self.reply(200, {"ok": True, "result": list(updates)})
        if method == "sendMessage":
            if not str(p.get("text", "")).strip():
                return self.reply(400, {"ok": False, "error_code": 400, "description": "Bad Request: message text is empty"})
            msg = {"message_id": len(sent) + 1000, "chat": {"id": int(p["chat_id"])}, "text": p["text"]}
            sent.append(msg)
            return self.reply(200, {"ok": True, "result": msg})
        return self.reply(404, {"ok": False, "error_code": 404, "description": "Not Found"})

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("fake: " + fmt % args + "\n")

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8081
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    print(f"fake Telegram API on http://127.0.0.1:{port}  token={TOKEN}", flush=True)
    server.serve_forever()
~~~

| الجزء | بيعمل إيه |
|---|---|
| [[TOKEN]] | الـ token الوحيد المقبول. أي حاجة تانية بترجع [[401 Unauthorized]] زي Telegram |
| [[updates]] و [[sent]] | الرسايل المستنية، والردود اللي البوت بعتها. في الذاكرة بس، فتقفل السيرفر تبدأ من الأول |
| [[threading.Condition()]] | قفل ومعاه «استنى لحد ما حد ينبّهك». ده اللي بيعمل الـ long polling |
| [[make_update]] | بيبني تحديث بنفس شكل Telegram ورقم بيزيد |
| [[reply]] | بيبعت JSON بالـ status و [[Content-Length]] |
| [[params]] | بيجمع الباراميترات من الـ URL ومن الـ body (JSON أو form)، زي ما Bot API بيقبل الاتنين |
| [[route]] | بيقسم المسار: [[/bot<TOKEN>/<method>]]، ويفحص الـ token، ويختار الـ method |
| [[getUpdates]] | بيشيل اللي رقمه أقل من [[offset]] (اتأكد)، ولو مفيش جديد و [[timeout]] أكبر من صفر بيستنى بـ [[lock.wait]] لحد ما [[/_inject]] ينبّهه بـ [[notify_all]] |
| [[sendMessage]] | النص الفاضي بيرجع [[400]] بنفس رسالة Telegram، وإلا بيحفظ الرد في [[sent]] |
| [[ThreadingHTTPServer]] | thread لكل طلب: لازم، عشان [[getUpdates]] بيستنى، وفي نفس الوقت [[/_inject]] لازم يتخدم |

> **غلطة حصلت وانا ببنيه:** النسخة الأولى كانت بتطبع سطر «fake Telegram API on ...» **قبل** ما تعمل [[ThreadingHTTPServer(...)]]. سكربت الاختبار كان بيستنى السطر ده ويبدأ يبعت، فعلى لينكس وقع بـ [[URLError: <urlopen error [Errno 111] Connection refused>]] لأن البورت لسه ماتفتحش. الحل: اعمل الـ server (اللي بيعمل bind) الأول، وبعدين اطبع إنك جاهز.

---

## ٣. البوت جزء جزء

### [[call]]: دالة واحدة لكل الـ methods

~~~python
def call(token: str, method: str, **params: Any) -> Any:
    req = urllib.request.Request(f"{API}/bot{token}/{method}", data=json.dumps(params).encode(),
                                 headers={"Content-Type": "application/json"})
~~~

[[call(token, "sendMessage", chat_id=42, text="hi")]] بتبقى POST على [[.../bot<TOKEN>/sendMessage]] و body [[{"chat_id": 42, "text": "hi"}]]. نفس الدالة بتنفع لأي method في الوثائق من غير ما تكتب كود جديد.

~~~python
    try:
        with urllib.request.urlopen(req, timeout=params.get("timeout", 0) + 10) as r:
            body = json.load(r)
    except urllib.error.HTTPError as e:
        body = json.load(e)
~~~

[[urlopen]] بيرمي [[HTTPError]] لأي ٤xx أو ٥xx، بس الـ exception ده نفسه بيتقري زي الرد، والـ API حاطط فيه JSON بالسبب. فبنقراه بدل ما نضيّع السبب:

~~~python
    if not body.get("ok"):
        raise RuntimeError(f"{method}: {body.get('error_code')} {body.get('description')}")
    return body["result"]
~~~

### [[answer]]: المنطق من غير شبكة

نص داخل ونص خارج. مفيش [[call]] جواها، فاختبارها سطر pytest (التمرين التالت).

### الـ loop

~~~python
for u in call(token, "getUpdates", offset=offset, timeout=0 if once else 25):
    offset = u["update_id"] + 1
    ...
    STATE.write_text(json.dumps({"offset": offset}))
~~~

| السطر | ليه |
|---|---|
| [[offset=offset]] | «اللي قبل كده اتعالج، متبعتهوش تاني» |
| [[timeout=25]] | long polling: الطلب بيستنى عند السيرفر لحد رسالة جديدة أو ٢٥ ثانية |
| [[offset = update_id + 1]] | الطلب الجاي بيأكّد اللي خلص |
| [[STATE.write_text]] بعد كل تحديث | لو البوت وقع في النص، اللي خلص ميتعادش |

---

## ٤. التشغيل

### على ويندوز (PowerShell)، ترمنالين

~~~powershell
# ترمنال ١:
python fake_telegram.py 8081
# ترمنال ٢:
Invoke-RestMethod -Method Post http://127.0.0.1:8081/_inject -ContentType 'application/json' -Body '{"text": "/start"}' | ConvertTo-Json -Compress
Invoke-RestMethod http://127.0.0.1:8081/bot123456:TEST-TOKEN/getMe | ConvertTo-Json -Compress
$env:BOT_TOKEN='123456:TEST-TOKEN'; $env:TELEGRAM_API='http://127.0.0.1:8081'
python bot.py --once
(Invoke-RestMethod http://127.0.0.1:8081/_sent).result | ConvertTo-Json -Compress
~~~

الناتج (الوقت حسب جهازك):

~~~text
{"ok":true}
{"ok":true,"result":{"id":123456,"is_bot":true,"first_name":"Lab Bot","username":"lab_test_bot"}}
2026-11-03 18:58:57,826 INFO running as @lab_test_bot
2026-11-03 18:58:57,844 INFO chat 42: '/start' -> 'أهلًا! ابعت /time أو /echo وأي كلام.'
{"message_id":1000,"chat":{"id":42},"text":"أهلًا! ابعت /time أو /echo وأي كلام."}
~~~

### bash (Git Bash أو لينكس أو ماك)

~~~bash
python3 fake_telegram.py 8081 &
SRV=$!
sleep 1
curl -s -X POST http://127.0.0.1:8081/_inject -H 'Content-Type: application/json' -d '{"text": "/time"}'
curl -s http://127.0.0.1:8081/bot123456:TEST-TOKEN/getUpdates
BOT_TOKEN=123456:TEST-TOKEN TELEGRAM_API=http://127.0.0.1:8081 python3 bot.py --once
curl -s http://127.0.0.1:8081/_sent
kill $SRV
~~~

~~~text
fake Telegram API on http://127.0.0.1:8081  token=123456:TEST-TOKEN
{"ok": true}
{"ok": true, "result": [{"update_id": 1, "message": {"message_id": 1, ..., "text": "/time"}}]}
2026-11-03 18:58:59,658 INFO running as @lab_test_bot
2026-11-03 18:58:59,681 INFO chat 42: '/time' -> '2026-11-03 18:58'
{"ok": true, "result": [{"message_id": 1000, "chat": {"id": 42}, "text": "2026-11-03 18:58"}]}
~~~

لاحظ إن [[getUpdates]] اللي بعتناه بإيدنا من غير offset رجّع الرسالة، ومع كده البوت لقاها: الطلب ده مأكّدش حاجة لأنه مبعتش [[offset]].

### تشغيل تاني

نفس الأمر تاني: [[running as @lab_test_bot]] وبس، ومفيش ولا سطر [[chat]]، لأن [[bot_state.json]] فيه [[{"offset": 2}]] (أو [[4]] بعد ٣ رسايل).

---

## ٥. الأخطاء، كل واحد برسالته (اتشغّلت فعلًا)

| الحالة | الناتج | exit |
|---|---|---|
| [[BOT_TOKEN]] مش موجود | [[error: BOT_TOKEN is not set]] | ٢ |
| token غلط | [[error: getMe: 401 Unauthorized]] | ١ |
| السيرفر مقفول (ويندوز) | [[error: <urlopen error [WinError 10061] No connection could be made because the target machine actively refused it>]] | ١ |
| السيرفر مقفول (لينكس) | [[error: <urlopen error [Errno 111] Connection refused>]] | ١ |
| [[sendMessage]] بنص فاضي (من [[curl]]) | [[400]] و [[{"ok": false, "error_code": 400, "description": "Bad Request: message text is empty"}]] | |

ولما البوت شغال long polling وبعتنا رسالة بعد ثانية، الرد وصل بعد ٠.٠٨ ثانية على ويندوز و ٠.٠٦ في Docker.

---

## ٦. على Telegram الحقيقي (من الوثائق، متجرّبش هنا)

1. في Telegram افتح [[@BotFather]] وابعت [[/newbot]]، واختار اسم واسم مستخدم آخره [[bot]]. هيرد بالـ token (شكله [[رقم:حروف]]).
2. احفظه في [[.env]] أو متغير بيئة، وحط [[.env]] في [[.gitignore]] (درس «os.environ و .env»).
3. افتح البوت من الموبايل ودوس Start، وشغّل [[python bot.py]] من غير [[TELEGRAM_API]]. هيرد على [[/start]].
4. عشان تبعتلك إشعار من سكربت تاني، محتاج [[chat_id]] بتاعك: هو [[message.chat.id]] اللي في اللوج ([[chat 42]] في التجربة).
5. لو الـ token اتسرّب: [[/revoke]] من BotFather بيلغيه ويطلّع واحد جديد.

| حاجة من الوثائق | معناها ليك |
|---|---|
| نسختين بنفس الـ token بيعملوا [[getUpdates]] | التانية بترجع [[409 Conflict]]. شغّل نسخة واحدة بس |
| فيه webhook متسجّل | [[getUpdates]] مبيشتغلش لحد [[deleteWebhook]] |
| التحديثات بتتشال بعد ٢٤ ساعة | البوت لو فضل مقفول يوم، الرسايل القديمة بتضيع |
| النص أقصاه ٤٠٩٦ حرف | الأطول قسّمه (التمرين الأخير) |
| حدود الإرسال | الـ FAQ بتنصح بأقل من رسالة في الثانية للمحادثة الواحدة، وحوالي ٣٠ في الثانية إجمالًا، وغير كده [[429]] و [[retry_after]] |

---

## ٧. يفضل شغال على السيرفر

- على لينكس: خدمة systemd بـ [[Restart=on-failure]] و [[EnvironmentFile=/etc/mybot.env]] (تاب VPS)، أو container بـ [[restart: unless-stopped]] (درس «Dockerfile»). الـ exit ١ اللي البوت بيطلعه عند الخطأ هو اللي بيخلّي الاتنين يعيدوا تشغيله.
- على ويندوز: Task Scheduler عند الـ logon (درس «cron و Task Scheduler»).
- لو عايزه يكمّل بعد خطأ شبكة بدل ما يخرج: retry بـ backoff حوالين [[getUpdates]] (درس «retry و backoff»).
- لإشعارات بس من سكربت (من غير ما تستقبل أوامر): [[call(token, "sendMessage", chat_id=..., text=...)]] سطر واحد، ومن bash نفس الفكرة بـ [[curl]] في درس «تنبيه Telegram» في تاب VPS.`,
          sol: R`ناتج الدرس على السيرفر المزيّف بعد ٣ رسايل ([[/start]] و [[/echo صباح الفل]] و [[ازيك]]):
[[INFO running as @lab_test_bot]]
[[INFO chat 42: '/start' -> 'أهلًا! ابعت /time أو /echo وأي كلام.']]
[[INFO chat 42: '/echo صباح الفل' -> 'صباح الفل']]
[[INFO chat 42: 'ازيك' -> 'مش فاهم. جرّب /start']]

والتشغيل التاني: [[running as @lab_test_bot]] بس، و [[bot_state.json]] فيه [[{"offset": 4}]].

token غلط: [[error: getMe: 401 Unauthorized]] و exit ١. ومن غير token: [[error: BOT_TOKEN is not set]] و exit ٢.

السكربت ده بيشغّل السيرفر المزيّف ويبعت الـ ٣ رسايل ويشغّل البوت مرتين ويطبع الردود (اتشغّل على ويندوز و Docker):`,
          solCode: R`import json, os, subprocess, sys, urllib.request
srv = subprocess.Popen([sys.executable, "fake_telegram.py", "8081"], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True)
print(srv.stdout.readline().strip())
def post(path, **p):
    req = urllib.request.Request("http://127.0.0.1:8081" + path, data=json.dumps(p).encode(), headers={"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(req))
for t in ["/start", "/echo صباح الفل", "ازيك"]:
    post("/_inject", text=t)
env = {**os.environ, "BOT_TOKEN": "123456:TEST-TOKEN", "TELEGRAM_API": "http://127.0.0.1:8081"}
for run in (1, 2):
    r = subprocess.run([sys.executable, "bot.py", "--once"], env=env, capture_output=True, text=True)
    print("run", run, "exit", r.returncode, "replies", r.stderr.count("chat 42"))
print(json.dumps(post("/_sent")["result"], ensure_ascii=False))
srv.terminate()`,
          ci: [
            { os: ['windows', 'ubuntu', 'macos'], sh: 'python', run: R`import sys; sys.stdout.reconfigure(encoding="utf-8")  # كونسول ويندوز ممكن يبقى cp1252 فالعربي يقع
import json, threading, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
TOKEN = "123456:TEST-TOKEN"
inbox = [{"update_id": 1, "message": {"chat": {"id": 42}, "text": "/echo صباح الفل"}},
         {"update_id": 2, "message": {"chat": {"id": 42}, "text": "ازيك"}}]
sent = []
class H(BaseHTTPRequestHandler):
    def do_POST(self):
        p = json.loads(self.rfile.read(int(self.headers["Content-Length"])) or b"{}")
        bot, _, method = self.path.strip("/").partition("/")
        if bot != "bot" + TOKEN:
            code, body = 401, {"ok": False, "error_code": 401, "description": "Unauthorized"}
        elif method == "getUpdates":
            code, body = 200, {"ok": True, "result": [u for u in inbox if u["update_id"] >= p.get("offset", 0)]}
        else:
            sent.append(p["text"]); code, body = 200, {"ok": True, "result": {"message_id": 1}}
        data = json.dumps(body).encode()
        self.send_response(code); self.send_header("Content-Length", str(len(data))); self.end_headers(); self.wfile.write(data)
    def log_message(self, *a): pass
srv = ThreadingHTTPServer(("127.0.0.1", 0), H)
threading.Thread(target=srv.serve_forever, daemon=True).start()
API = f"http://127.0.0.1:{srv.server_address[1]}"
def call(token, method, **params):
    req = urllib.request.Request(f"{API}/bot{token}/{method}", data=json.dumps(params).encode(), headers={"Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=10) as r:
            body = json.load(r)
    except urllib.error.HTTPError as e:
        body = json.load(e)
    if not body.get("ok"):
        raise RuntimeError(f"{method}: {body.get('error_code')} {body.get('description')}")
    return body["result"]
def answer(text):
    return text.removeprefix("/echo ") if text.startswith("/echo ") else "مش فاهم. جرّب /start"
offset = 0
for u in call(TOKEN, "getUpdates", offset=offset):
    offset = u["update_id"] + 1
    call(TOKEN, "sendMessage", chat_id=u["message"]["chat"]["id"], text=answer(u["message"]["text"]))
print("sent:", " | ".join(sent))
print("again:", len(call(TOKEN, "getUpdates", offset=offset)))
try:
    call("bad", "getMe")
except RuntimeError as e:
    print("error:", e)`, expect: [R`sent: صباح الفل | مش فاهم. جرّب /start`, R`again: 0`, R`error: getMe: 401 Unauthorized`] },
          ],
        },
{
          cmd: "الكلمات الجديدة في نص: مرشحين مش إجابة",
          title: "حالة: spaCy طلّعت ٤٢ كلمة «جديدة»، والقايمة الصح مش هي",
          pre: ["python/re في السكربتات", { to: "python/Dockerfile", why: R`هنشغّل spaCy في image من غير ما ننزّل حاجة على جهازك` }],
          learn: "تقارن كلمات نص بقايمة كلمات معروفة، بأصل الكلمة مش بشكلها، وتجهّز نص طالع من PDF قبل أي تحليل، وتشوف اللي الأداة رمته، مش بس اللي طلّعته، وتبني خطوة مراجعة بشرية متتمسحش مع إعادة التشغيل",
          out: "من ٦٩ لـ ٤٢ مرشح، وبعد القراية ٤٠ كلمة: خمسة منهم الأداة كانت مخبياهم.",
          desc: R`عندك تطبيق بيعلّم إنجليزي، ومعاك قايمة كلمات الطالب عارفها. قبل ما تديله نص جديد، عايز تعرف: فيه كام كلمة جديدة عليه؟

قطّع النص، واطرح القايمة، وخلاص؟ هتطلع كلمات زي [[mers]] و [[ing]]، و [[watches]] اللي هو عارفها. مكتبة NLP زي **spaCy** بتحل جزء كبير، وبتجيب غلطات من نوع جديد. الفكرة اللي هتفضل معاك: ناتجها **مرشحين** لحد يقراهم، مش إجابة.`,
          example: R`docker build -t vocab - < Dockerfile
docker run --rm -v "$PWD:/lab" -w /lab vocab python step2.py
docker run --rm -v "$PWD:/lab" -w /lab vocab python count.py`,
          lines: [
            "image فيها Python و spaCy والموديل الإنجليزي الصغير. مرة واحدة.",
            "بيكتب المرشحين في review.tsv، وقدام كل واحد علامة استفهام.",
            "بيعدّ بعد ما تقرا وتحط علاماتك. ولو سايب واحدة، بيرفض يسمّيها نتيجة."
          ],
          try: R`خد فقرة من موقع إنجليزي بتقراه، وحطها مكان [[notice.txt]]. قبل ما تشغّل، علّم بإيدك على الكلمات اللي متعرفهاش. وقارن.`,
          teach: R`## ١. المعمل

إعلان حمّام سباحة (مخترع)، منسوخ من PDF، فالكلمات متقطّعة في آخر السطور:

~~~text notice.txt
Riverside Pool: rules for the summer

Nadia Fahmy and her team open the pool at 7:30 every morning. Swim-
mers pay at the front desk and get a wristband. Please keep your wrist-
band on until you leave.

Children under eight must swim with an adult. Our lifeguards are watch-
ing the water all day, but they cannot look after your child for you.
If a lifeguard blows the whistle, stop and listen.

Lockers are near the changing rooms. Each locker needs a one-
pound coin. You get the coin back when you return the key. We are not
responsible for lost phones, watches or money.

Before you get into the water, take a warm shower. Do not run on the
wet floor. Glass bottles are not allowed near the pool. Food and drinks
stay in the cafe, which closes thirty minutes before the pool.

On Tuesday the deep end is closed for repairs. The shallow end stays
open, and Omar Lotfy teaches a free lesson for beginners at 11:00.
Beginners should bring goggles and a towel. If it thunders, everybody
leaves the pool at once and waits inside.

Sorry, no pets. Guide dogs are welcome.
~~~

والكلمات اللي الطالب عارفها:

~~~text known.txt
a about after again all also always and animal any are arm ask at away baby back bag ball be because bed before begin behind big bird black blue book both box boy bring brother bus but buy by call can car cat chair child children city class clean clock close clothes coat cold colour come cook cup cut day do dog door down draw drink drive ear early eat egg end every eye face family far fast father feel find fire first fish floor flower fly food foot for friend from front game garden get girl give glass go good green hair half hand happy hard have he head hear help her here high him his home horse hot hour house how i if in into it its job jump keep kitchen know last late leave left leg letter light like listen little live long look lose make man many me meet milk minute money month more morning mother much must my name near need never new next night no nose not now of off old on one only open or other our out over paper park pay people phone picture place play please pool rain read red ride right river road room run sad say school sea see she shoe shop short show sing sister sit sleep slow small so some soon sorry speak stand start stop story street sun swim table take talk teacher tell than thank that the their them then there they thing think this time to today together too town tree two under until up us use very wait walk wall want warm wash watch water way we wear week well wet what when where which white who why will window with without woman word work write year yellow yes you young your
~~~

المحاولة الأولى من غير مكتبات:

~~~python step1.py
# step 1: cut the text at every space and sign, and compare
import re
known = set(open("known.txt", encoding="utf-8").read().split())
words = set(re.findall(r"[a-z]+", open("notice.txt", encoding="utf-8").read().lower()))
new = sorted(words - known)
print(len(new), "new:", " ".join(new))
~~~

~~~text
69 new: adult allowed an band beginners blows bottles cafe cannot changing closed closes coin deep desk dogs drinks each eight everybody fahmy free goggles guide ing inside is key leaves lesson lifeguard lifeguards locker lockers lost lotfy mers minutes nadia needs omar once pets phones pound repairs responsible return riverside rooms rules shallow should shower stay stays summer teaches team thirty thunders towel tuesday waits watches welcome whistle wrist wristband
~~~

٣ أنواع غلط:

- **نفس الكلمة بشكل تاني:** [[dogs]] و [[closes]] و [[is]]. الطالب عارف [[dog]] و [[close]] و [[be]].
- **حتت كلمات:** [[mers]] و [[ing]]، من [[Swim-mers]] و [[watch-ing]].
- **أسامي ناس:** [[fahmy]] و [[omar]].

---

## ٢. spaCy

~~~dockerfile Dockerfile
FROM python:3.12-slim
RUN pip install --no-cache-dir --default-timeout=200 spacy && python -m spacy download en_core_web_sm
~~~

~~~python step2.py
# step 2: join broken words, let spaCy find the base form, and show what was thrown away
import re
import spacy

known = set(open("known.txt", encoding="utf-8").read().split())
text = open("notice.txt", encoding="utf-8").read()

joined = []
def join(m):
    joined.append(f"{m[1]}-{m[2]} -> {m[1]}{m[2]}")
    return m[1] + m[2]
text = re.sub(r"(\w+)-\n\s*([a-z]+)", join, text)
paragraphs = [" ".join(p.split()) for p in text.split("\n\n")]      # a line end inside a paragraph is only a space

nlp = spacy.load("en_core_web_sm")
new, dropped = {}, {}
for doc in nlp.pipe(paragraphs):
    for word in doc:
        base = word.lemma_.lower()
        if not word.is_alpha or base in known or word.lower_ in known:
            continue
        if word.pos_ in ("PROPN", "NUM"):                           # names and numbers
            dropped.setdefault(word.pos_, []).append(word.text)
        else:
            new.setdefault(base, (word.text, word.sent.text))

print("joined: ", ", ".join(joined))
for reason, words in dropped.items():
    print("dropped", reason + ":", " ".join(words))
print(len(new), "candidates")
with open("review.tsv", "w", encoding="utf-8") as out:
    for base, (seen, sentence) in sorted(new.items()):
        print(f"?\t{base}\t{seen}\t{sentence}", file=out)
~~~

- [[nlp.pipe(paragraphs)]] بيقرا كل فقرة ويدّي كل كلمة خصايص، بالاعتماد على الجملة حواليها.
- [[word.lemma_]]: أصل الكلمة. [[closes]] بتبقى [[close]]، و [[children]] بتبقى [[child]].
- [[word.pos_]]: نوعها. [[PROPN]] اسم علم، و [[NUM]] رقم.
- [[word.sent.text]]: الجملة. من غيرها مش هتعرف تحكم على كلمة لوحدها.
- [[re.sub]] الأول بيلزق الكلمة المقسومة، **وبيطبع كل لزقة**.

~~~text (spaCy 3.8.21، والموديل en_core_web_sm 3.8.0)
joined:  Swim-mers -> Swimmers, wrist-band -> wristband, watch-ing -> watching, one-pound -> onepound
dropped PROPN: Riverside Nadia Fahmy Tuesday Omar Lotfy
dropped NUM: eight thirty
42 candidates
~~~

**الترتيب مهم.** جرّبت أشيل سطر اللزق وأشغّل نفس السكربت: رجعت [[mer]] و [[ing]] و [[band]]، و [[swimmer]] اختفت خالص. الموديل مبيعرفش إن الكلمة كانت مقسومة.

---

## ٣. اقرا قبل ما تصدّق

~~~text حتة من review.tsv
?	goggle	goggles	Beginners should bring goggles and a towel.
?	lost	lost	We are not responsible for lost phones, watches or money.
?	onepound	onepound	Each locker needs a onepound coin.
?	swimmer	Swimmers	Swimmers pay at the front desk and get a wristband.
~~~

غيّر علامة الاستفهام بإيدك: [[n]] جديدة فعلًا، و [[k]] الطالب عارفها أو هيخمّنها، و [[w]] غلطة أداة. دي مراجعتي:

| الكلمة | حكمي | ليه |
|---|---|---|
| [[onepound]] | w | الكلمة كانت [[one-pound]] بشرطة حقيقية وقعت في آخر السطر، واللزق أكلها. الجديدة هي [[pound]] |
| [[goggle]] | w | نظارة العوم اسمها [[goggles]] جمع دايمًا. الأصل اللي الأداة طلّعته كلمة تانية |
| [[lost]] | k | الأداة شايفاها صفة لوحدها. الطالب عارف [[lose]] |
| [[swimmer]] و [[beginner]] و [[teach]] | k | عارف [[swim]] و [[begin]] و [[teacher]] |
| [[an]] | k | الغلطة في القايمة: فيها [[a]] ومفيهاش [[an]] |

**ومتنساش سطر [[dropped]].** ده أخطر سطر، لأن محدش بيسأل عن حاجة مظهرتش. [[eight]] و [[thirty]] اترموا لأنهم «أرقام»، و [[Tuesday]] لأنها «اسم علم». والطالب مش عارف ولا واحدة فيهم. ضيفهم بإيدك في آخر الملف، ومعاهم [[pound]] و [[goggles]].

~~~python count.py
from collections import Counter
rows = [line.rstrip("\n").split("\t") for line in open("review.tsv", encoding="utf-8")]
marks = Counter(row[0] for row in rows)
print(dict(marks))
if marks["?"]:
    print(marks["?"], "words nobody has read yet: this is not a result")
else:
    print(marks["n"], "new words:", " ".join(sorted(row[1] for row in rows if row[0] == "n")))
~~~

~~~text
{'n': 40, 'k': 5, 'w': 2}
40 new words: adult allow blow bottle cafe change coin deep desk each eight everybody free goggles guide inside key lesson lifeguard locker once pet pound repair responsible return rule shallow should shower stay summer team thirty thunder towel tuesday welcome whistle wristband
~~~

الحسبة: من ٤٢ مرشح، ٣٥ صح و ٧ غلط. وفوقهم ٥ الأداة كانت مخبياهم. فلو كنت كتبت «النص فيه ٤٢ كلمة جديدة»، الرقم كان قريب، **والقايمة غلط في ١٢ مكان**.

---

## ٤. اللي ولا أداة ولا طرح هيمسكه

[[look after]] في السطر [[they cannot look after your child]]. الطالب عارف [[look]] وعارف [[after]]، فمظهرتش خالص. بس معناهم مع بعض «ياخد باله من»، ودي جديدة. ونفس الكلام في [[at once]].

عشان كده «كل كلمات النص معروفة» مش معناها «النص مفهوم».

---

## خلاصة

1. جهّز النص قبل التحليل، واطبع كل تعديل عملته فيه.
2. قارن بأصل الكلمة.
3. اطبع اللي اترمى وليه.
4. الناتج مرشحين. الرقم بيتكتب بعد ما حد يقرا.`,
          deep: {
            why: "الأداة بتطلّع قايمة مرتبة وشكلها نهائي، وده بيغري إنك تنسخها. واللي بيقرا الرقم بعدك مش هيعرف إنه «مرشحين».",
            how: R`الموديل اتدرّب على نصوص، وبيتوقع النوع والأصل من شكل الكلمة واللي حواليها. فهو غلطان في نسبة صغيرة دايمًا، والنسبة بتكبر مع نص شكله غريب (عناوين، وجداول، وكلمات مقسومة). الموديل الصغير [[sm]] حوالي ١٣ ميجا. فيه [[md]] و [[lg]] أكبر، ونفس المراجعة لازمة.`,
            when: R`أي شغل فيه «طلّعلي الـ ... من النص»: كلمات مفتاحية، أو أسامي شركات من عقود، أو تصنيف شكاوى. ونفس الفكرة مع LLM: خليه يطلّع مرشحين ومعاهم الجملة اللي جابهم منها.`,
            mistakes: R`تعدّ المرشحين وتقول «النتيجة». ترمي نوع كامل ([[PROPN]]) من غير ما تبص عليه. تلزق كل شرطة في آخر سطر. تعرض الكلمة من غير جملتها. وتعيد تشغيل السكربت فيمسح علاماتك (تمرين ٢).`
          },
          sol: R`المتوقع: الأداة هتطلّع أكتر من اللي علّمته (كلمات تعرفها بس مش في [[known.txt]])، وهتسيب تعبيرات من كلمتين علّمت عليها. لو طلّعت كلمات كتير انت عارفها، المشكلة في القايمة: ٣٠٠ كلمة قليلة أوي على قارئ حقيقي.`,
          ref: [
            { t: "spaCy: Linguistic features", url: "https://github.com/explosion/spaCy/blob/master/website/docs/usage/linguistic-features.mdx" },
            { t: "spaCy models: releases and sizes", url: "https://github.com/explosion/spacy-models" },
            { t: "Python: re.sub", url: "https://docs.python.org/3/library/re.html#re.sub" }
          ],
          ci: [
            { os: ["ubuntu", "windows", "macos"], sh: "bash", run: R`cat > known.txt <<'T'
the pool open at desk swim keep on
T
cat > notice.txt <<'T'
Swim-
mers keep the wristband on at the desk.
T
cat > step1.py <<'PY'
# step 1: cut the text at every space and sign, and compare
import re
known = set(open("known.txt", encoding="utf-8").read().split())
words = set(re.findall(r"[a-z]+", open("notice.txt", encoding="utf-8").read().lower()))
new = sorted(words - known)
print(len(new), "new:", " ".join(new))
PY
cat > merge.py <<'PY'
# merge.py: write the new candidates, and keep the marks a person already gave
from pathlib import Path

def read(path):
    if not Path(path).exists():
        return {}
    rows = (line.split("\t") for line in Path(path).read_text(encoding="utf-8").splitlines())
    return {row[1]: row for row in rows}

def merge(fresh, path):
    old = read(path)
    rows = {base: [old[base][0] if base in old else "?", base, *rest] for base, rest in fresh.items()}
    for base, row in old.items():
        if base not in rows and row[0] != "?":
            rows[base] = row                                      # a person wrote this line: never throw it away
    text = "".join("\t".join(rows[base]) + "\n" for base in sorted(rows))
    Path(path).write_text(text, encoding="utf-8")
    return sum(row[0] == "?" for row in rows.values())

if __name__ == "__main__":
    Path("demo.tsv").write_text("n\tcoin\tcoin\ta coin\nw\tgoggle\tgoggles\tbring goggles\nn\tpound\tpound\tadded by hand\n?\tdesk\tdesk\tfront desk\n", encoding="utf-8")
    left = merge({"coin": ["coins", "two coins"], "goggle": ["goggles", "bring goggles"], "towel": ["towel", "a towel"]}, "demo.tsv")
    print(Path("demo.tsv").read_text(encoding="utf-8"), end="")
    print(left, "to read")
PY
cat > compound.py <<'PY'
known = {"haus", "tür", "hand", "schuh", "arbeit", "zimmer", "sommer", "fest", "wasser", "flasche", "tom", "aten", "schwimmen", "bad"}
def split(word):
    w = word.lower()
    for i in range(3, len(w) - 2):
        head, tail = w[:i], w[i:]
        if tail in known and (head in known or head.removesuffix("s") in known or head.removesuffix("n") in known or head + "en" in known):
            return head, tail
for word in ["Haustür", "Sommerfest", "Arbeitszimmer", "Wasserflasche", "Schwimmbad", "Handschuh", "Tomaten", "Bademeister"]:
    print(f"{word:14}", split(word) or "-")
PY
PY=python3; python3 -c 1 2>/dev/null || PY=python
$PY step1.py; $PY merge.py; $PY compound.py`, expect: ["2 new: mers wristband", "1 to read", "Handschuh"] }
          ],
          practice: [
            { lvl: 'سريع', t: R`**احكم:** قدامك ٥ سطور من نص تاني. قول لكل كلمة: جديدة فعلًا، ولا غلطة أداة، ولا الطالب هيخمّنها؟ (هو عارف [[play]] و [[sun]] و [[flower]] و [[be]].)

~~~text
player     players     The players wait near the door.
glass      glasses     She cannot read without her glasses.
be         being       A human being needs sleep.
sunflower  sunflowers  Two sunflowers in the garden.
data       data        The data is old.
~~~`, done: "٥ أحكام، وعرفت أنهي اتنين الأصل فيهم بيخبّي كلمة جديدة.", sol: R`- [[player]]: **هيخمّنها** من [[play]].
- [[glass]] من [[glasses]]: هنا معناها **نضارة**، مش كوباية. الأصل صح نحويًا وضيّع المعنى. اكتبها [[glasses]].
- [[be]] من [[being]]: في [[human being]] معناها «كائن بشري». لو [[be]] في القايمة المعروفة، الكلمة دي **مش هتظهرلك أصلًا**.
- [[sunflower]]: عارف الحتتين. غالبًا هيخمّنها، بس قرار بني آدم.
- [[data]]: **جديدة**.

التانية والتالتة نفس الدرس: الأصل بيجمّع أشكال الكلمة، وساعات بيجمّع معاني مختلفة. عشان كده الجملة لازم تبقى قدامك.` },
            { lvl: 'تطبيق', t: R`**متضيّعش شغل بني آدم:** قعدت نص ساعة تعلّم في [[review.tsv]]، وبعدين صلّحت غلطة إملائية في النص وشغّلت [[step2.py]] تاني. كل العلامات بقت [[?]]. اكتب [[merge(fresh, path)]]: المرشح القديم يحتفظ بعلامته، والجديد ياخد [[?]]، والسطر اللي ضفته بإيدك ميتمسحش حتى لو الأداة مطلّعتهوش.`, done: "الـ demo بيطلّع ٤ سطور: ٣ بعلاماتهم القديمة وواحد جديد.", sol: R`~~~python merge.py
# merge.py: write the new candidates, and keep the marks a person already gave
from pathlib import Path

def read(path):
    if not Path(path).exists():
        return {}
    rows = (line.split("\t") for line in Path(path).read_text(encoding="utf-8").splitlines())
    return {row[1]: row for row in rows}

def merge(fresh, path):
    old = read(path)
    rows = {base: [old[base][0] if base in old else "?", base, *rest] for base, rest in fresh.items()}
    for base, row in old.items():
        if base not in rows and row[0] != "?":
            rows[base] = row                                      # a person wrote this line: never throw it away
    text = "".join("\t".join(rows[base]) + "\n" for base in sorted(rows))
    Path(path).write_text(text, encoding="utf-8")
    return sum(row[0] == "?" for row in rows.values())

if __name__ == "__main__":
    Path("demo.tsv").write_text("n\tcoin\tcoin\ta coin\nw\tgoggle\tgoggles\tbring goggles\nn\tpound\tpound\tadded by hand\n?\tdesk\tdesk\tfront desk\n", encoding="utf-8")
    left = merge({"coin": ["coins", "two coins"], "goggle": ["goggles", "bring goggles"], "towel": ["towel", "a towel"]}, "demo.tsv")
    print(Path("demo.tsv").read_text(encoding="utf-8"), end="")
    print(left, "to read")
~~~

~~~text
n	coin	coins	two coins
w	goggle	goggles	bring goggles
n	pound	pound	added by hand
?	towel	towel	a towel
1 to read
~~~

- [[coin]] خد الجملة الجديدة واحتفظ بـ [[n]].
- [[pound]] الأداة مطلّعتهوش، بس عليه علامة بني آدم، فقعد.
- [[desk]] كان [[?]] ومبقاش في النص، فمشي. محدش خسر حاجة.

في [[step2.py]]: بدل [[with open("review.tsv", "w")]] اكتب [[merge({base: list(v) for base, v in new.items()}, "review.tsv")]].

القاعدة أكبر من الدرس ده: ملف فيه شغل آلة **و** شغل بني آدم، الآلة متكتبش فوقه من غير دمج. أو افصلهم في ملفين.` },
            { lvl: 'تحدي', t: R`**كلمات متركّبة:** الألماني بيلزق الكلمات: [[Haustür]] = [[Haus]] (بيت) + [[Tür]] (باب). اكتب [[split]] بيقسم الكلمة لو الحتتين معروفين، وخد بالك إن فيه حرف زيادة ساعات في النص ([[Arbeit]] + s + [[Zimmer]]). جرّبه على ٨ كلمات، ولاقي غلطة عمرها ما هتتصلح بالكود.`, done: "٦ من ٨ اتقسموا صح، وعندك مثالين تشرح بيهم ليه الناتج مرشحين.", sol: R`~~~python compound.py
known = {"haus", "tür", "hand", "schuh", "arbeit", "zimmer", "sommer", "fest", "wasser", "flasche", "tom", "aten", "schwimmen", "bad"}
def split(word):
    w = word.lower()
    for i in range(3, len(w) - 2):
        head, tail = w[:i], w[i:]
        if tail in known and (head in known or head.removesuffix("s") in known or head.removesuffix("n") in known or head + "en" in known):
            return head, tail
for word in ["Haustür", "Sommerfest", "Arbeitszimmer", "Wasserflasche", "Schwimmbad", "Handschuh", "Tomaten", "Bademeister"]:
    print(f"{word:14}", split(word) or "-")
~~~

~~~text
Haustür        ('haus', 'tür')
Sommerfest     ('sommer', 'fest')
Arbeitszimmer  ('arbeits', 'zimmer')
Wasserflasche  ('wasser', 'flasche')
Schwimmbad     ('schwimm', 'bad')
Handschuh      ('hand', 'schuh')
Tomaten        ('tom', 'aten')
Bademeister    -
~~~

- [[head.removesuffix("s")]] بيمسك حرف الوصل في [[Arbeitszimmer]]، و [[head + "en"]] بيمسك الفعل المقصوص في [[Schwimmbad]].
- **[[Handschuh]]** اتقسمت صح: إيد + جزمة. ومعناها **جوانتي**. الطالب عارف الحتتين، ومش هيخمّنها غالبًا.
- **[[Tomaten]]** (طماطم) اتقسمت غلط: [[Tom]] و [[aten]] موجودين في قايمتي (اسم، وكلمة حطيتها قصدًا عشان أوري الفخ). كل ما القايمة تكبر، الصدف دي بتزيد.
- [[Bademeister]] متقسمتش لأن [[meister]] مش في القايمة. ده مظبوط: كلمة جديدة.

فالتقسيم بيرتّب المراجعة (ابدأ باللي متقسمش)، ومبيلغيهاش.` }
          ]
        },
        {
          cmd: "خطوط سودا في صورة مقصوصة الخلفية",
          title: "التيشيرت المخطط طلع فيه شرايط سودا على الموقع الغامق: اعرف إنها شفافة مش سودا، وليه «شفافية ٢٥٥» بتطلّع رمادي، ورجّع الخطوط بـ Pillow و numpy",
          learn: R`تشخّص صورة مقصوصة ([[PNG]] أو [[WebP]] شفافة) بلون فاقع وخريطة حروف بدل التخمين. وتعرف إن البكسل الشفاف ليه لون مستخبي ساعات بيضيع مع الحفظ. وتملا فتحة من جيرانها في الاتجاه الصح، وتقيس كل حل على صورة حقيقتها معروفة.`,
          out: R`نص التيشيرت شفاف: ٤٢٠٠ بكسل ناقصين. «شفافية ٢٥٥» طلعت بعيدة ١٤٩ درجة عن اللون الحقيقي، ومتوسط الجيران ١٤١، والنسخ من نفس العمود ٧.`,
          desc: R`صاحب متجر ركّب صور منتجات مقصوصة الخلفية، على موقع خلفيته كحلي غامق. كله تمام إلا تيشيرت أزرق بخطوط بيضا: الخطوط بيضا من فوق، و**سودا** من النص لتحت.

~~~view 230 نفس الصورة على خلفية غامقة، والحلول اللي هنجرّبها
<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><style>body{margin:0;padding:16px;background:#141418;color:#eee;font:14px system-ui;display:flex;flex-wrap:wrap;gap:16px;justify-content:center}figure{margin:0;text-align:center}img{display:block;width:120px;height:150px;margin:0 auto 8px;image-rendering:pixelated}</style>
<figure><img alt="على الموقع" src="data:image/webp;base64,UklGRmoAAABXRUJQVlA4TF4AAAAvO4ASEB8gECB0q/VhREBCOOCZ/+WNgITwf4pj8mL+A9A17cAokiRF8x4pJ2nUHUP3MThkhldE/ydAHrALGAfjAEBXwqLIGJ0XNuIS7ItriUw5Mso9YAOFq6iXuD8I"><figcaption>على الموقع</figcaption></figure>
<figure><img alt="شفافية ٢٥٥ وخلاص" src="data:image/webp;base64,UklGRm4AAABXRUJQVlA4TGEAAAAvO4ASEB8gECB0q/VhREBCOOCZ/+WNgITwf4pj8mL+A9A17cA2kiQnZ38oH9JF92jYRViX3NtoDVZE/ydAHnAAlKY0AG4lLCqUxXlhIy7BvriWyJSXUe4BW9mMiCFi+EEAAA=="><figcaption>شفافية ٢٥٥ وخلاص</figcaption></figure>
<figure><img alt="متوسط الجيران" src="data:image/webp;base64,UklGRqIAAABXRUJQVlA4TJUAAAAvO4ASEDdgJgAZYgvtc7LVUNC2DdPHrvxR7GBQ07YBE/5Uiq1nzzH/AcDjzyMmX6o0AVeRZLvKfe+BBCTgABwcC7MO7vr38HKOHxH9n4B0DoMFIYcccsjNLa5PS52yIUQDNWE0SoYWhN1iQjR3EQ0MY0HIU9AQ9RBr5pGYUJ5GSkn93qmzR9Ky/cRX/MVnGIFAIJ4gAAA="><figcaption>متوسط الجيران</figcaption></figure>
<figure><img alt="من نفس العمود" src="data:image/webp;base64,UklGRnoAAABXRUJQVlA4TG4AAAAvO4ASED9AIGlj34d/gvMaZAIWk03/LF4XhBoYh/5/KUWw+Q+g2f0MiEsUcYFRJEmR+oeDkYCEkYAEJLSF8h8Be5+/iP5PgP5hhgaDwUzvJU/lTyU3kLRB0eLD+FS5R/sDEvrZ6mcW0E4SVxVPCg=="><figcaption>من نفس العمود</figcaption></figure>
~~~

أول تفسير بييجي: «الصورة اتحفظت غلط، نطلب من المصمم يعدّل لونها». بس فيه تفسير تاني، وعلاجه مختلف خالص: مفيش أسود أصلًا. فيه **فتحة**، وإحنا شايفين الموقع من وراها.`,
          example: R`python make.py
python -c "from PIL import Image; Image.open('cut.png').save('shirt.webp', quality=80)"
python look.py shirt.webp
python compare.py
python fix.py shirt.webp shirt-v2.webp
python cutcheck.py shirt.webp shirt-v2.webp`,
          lines: [
            R`بيرسم التيشيرت المخترع: [[photo.png]] (الصورة قبل القص، الحقيقة) و [[cut.png]] (بعد أداة القص).`,
            R`بيحفظها [[WebP]] بجودة ٨٠، زي ما أي موقع بيعمل. ده الملف اللي عند العميل.`,
            R`التشخيص: صورة على لون فاقع، وخريطة للشفافية بالحروف.`,
            R`بيقيس تلات حلول على الحقيقة. ده في المعمل بس، لأن هناك عندنا الأصل.`,
            R`الحل اللي كسب، واسم **ملف جديد** للناتج.`,
            R`فحص سريع لكل الصور: مين فيها حتت مقصوصة شكلها غريب؟`,
          ],
          try: R`هات أي صورة مقصوصة عندك وشغّل عليها [[look.py]]. فيه نقط جوه المنتج؟ جرّبها على خلفية غامقة وفاتحة قبل ما ترفعها.`,
          pre: ["python/resize_images.py", { to: "files/.webp و .avif و .gif و .ico", why: R`يعني إيه [[WebP]] وجودة وشفافية` }],
          teach: R`## ٠. المعمل

~~~bash
python -m venv lab                                 # بيئة لوحدها للمكتبتين
lab/Scripts/python -m pip install pillow numpy     # ويندوز. على لينكس وماك: lab/bin/python
~~~

وبعد كده كل [[python]] في الدرس هو [[lab/Scripts/python]] (أو [[lab/bin/python]]).

[[Pillow]] بيفتح الصور ويحفظها، و [[numpy]] بيخلّي الصورة جدول أرقام: الصفوف، والأعمدة، ولكل بكسل ٤ أرقام: أحمر، أخضر، أزرق، و **alpha** (الشفافية: ٢٥٥ = ظاهر كله، صفر = شفاف خالص).

~~~python make.py
"""make.py : تيشيرت مخترع بخطوط بيضا، وأداة قص خلفية «غلطت» فيه. بيعمل photo.png و cut.png"""
import numpy as np
from PIL import Image

H, W = 300, 240
photo = np.full((H, W, 3), 236, np.uint8)            # خلفية استوديو فاتحة
shirt = np.zeros((H, W), bool)
shirt[60:, 50:190] = True                            # الجسم، وواصل لآخر الصورة من تحت
shirt[60:130, 25:215] = True                         # الكمام
light = np.linspace(0.92, 1.0, H)[:, None]           # الإضاءة بتزيد لتحت
stripes = np.zeros((H, W), bool)
for x in range(74, 170, 24):
    stripes[60:, x:x + 7] = True                     # خطوط بيضا رأسية
stripes &= shirt

shade = np.where(stripes, 238, 0)[..., None] + np.where(shirt & ~stripes, 1, 0)[..., None] * np.array([38, 92, 150])
photo[shirt] = (shade * light[..., None])[shirt].astype(np.uint8)
Image.fromarray(photo).save("photo.png")

alpha = np.where(shirt, 255, 0).astype(np.uint8)
hole = stripes.copy()
hole[:150] = False                                   # الأداة شالت الخطوط من النص لتحت بس
alpha[hole] = 0
alpha[270:, :] = np.where(shirt[270:, :], np.where(hole[270:, :], 0, 255), 0)
Image.fromarray(np.dstack([photo, alpha])).save("cut.png")
print("photo.png", (W, H), "| cut.png transparent inside the shirt:", int(hole.sum()), "pixels")
~~~

المهم فيه: [[stripes]] مكان الخطوط البيضا، و [[hole]] الجزء منها اللي الأداة شالته: من الصف ١٥٠ لتحت. و [[alpha[hole] = 0]] بتخلّيه شفاف. **لاحظ:** الألوان في [[photo]] متلمستش، الشفافية بس. هنحتاج النقطة دي بعد شوية.

---

## ١. اسأل: أسود ولا فاضي؟

~~~python look.py
"""look.py : فين الشفاف؟ python look.py shirt.webp"""
import sys
import numpy as np
from PIL import Image

img = Image.open(sys.argv[1]).convert("RGBA")
back = Image.new("RGBA", img.size, (255, 0, 255, 255))
back.alpha_composite(img)
back.save("magenta.png")

alpha = np.array(img)[..., 3]
print(img.size, "transparent pixels:", int((alpha == 0).sum()), "half:", int(((alpha > 0) & (alpha < 255)).sum()))
for y in range(10, img.height, 40):
    print(f"{y:3} " + "".join("#" if v > 127 else "." for v in alpha[y, ::4]))
~~~

- **[[alpha_composite]]** بيرسم الصورة فوق خلفية فوشيا. ليه فوشيا؟ لأن مفيش منتج بيبقى باللون ده، فأي حتة فوشيا جوه المنتج = شفافة أكيد. على خلفية سودا أو بيضا ممكن تتلخبط.
- الخريطة: صف كل ٤٠، وعمود كل ٤ ([[::4]]). [[#]] ظاهر و [[.]] شفاف.

~~~text python look.py shirt.webp
(240, 300) transparent pixels: 39100 half: 0
 10 ............................................................
 50 ............................................................
 90 .......###############################################......
130 .............###################################............
170 .............######..####..####..####..#########............
210 .............######..####..####..####..#########............
250 .............######..####..####..####..#########............
290 .............######..####..####..####..#########............
~~~

عند ١٣٠ التيشيرت سليم. عند ١٧٠ فيه ٤ فتحات رأسية، مكان الخطوط البيضا بالظبط. مفيش أسود. أداة القص شافت أبيض جنب خلفية فاتحة، وقالت «ده كمان خلفية».

ليه مبانتش بدري؟ على صفحة بيضا الفتحة لونها أبيض، زي الخط. الغلطة كانت موجودة من الأول، والخلفية الغامقة كشفتها.

---

## ٢. الحل السهل اللي مبيشتغلش: «خلّي الشفافية ٢٥٥»

منطقي: الأداة صفّرت الشفافية بس، يبقى الأبيض لسه تحت. رجّع ٢٥٥ ويظهر. جرّبته، والخطوط طلعت **رمادي غامق** (التانية في الصورة فوق). فين الأبيض؟

~~~python save.py
"""save.py : نفس البكسل الشفاف بعد كل طريقة حفظ"""
import os
import numpy as np
from PIL import Image

img = Image.open("cut.png")
print("cut.png              ", np.array(img)[250, 76].tolist())
for name, options in (("a.png", {}), ("b.webp", {"quality": 80}), ("c.webp", {"lossless": True}), ("d.webp", {"lossless": True, "exact": True})):
    img.save(name, **options)
    print(f"{name:7} {str(options):38}", np.array(Image.open(name).convert("RGBA"))[250, 76].tolist())
    os.remove(name)
~~~

~~~text python save.py
cut.png               [234, 234, 234, 0]
a.png   {}                                     [234, 234, 234, 0]
b.webp  {'quality': 80}                        [79, 81, 80, 0]
c.webp  {'lossless': True}                     [0, 0, 0, 0]
d.webp  {'lossless': True, 'exact': True}      [234, 234, 234, 0]
~~~

نفس البكسل الشفاف، ولونه المستخبي:

- [[PNG]] سايبه أبيض مكسور (٢٣٤).
- [[WebP]] العادي غيّره لرمادي (٨٠)، والـ [[lossless]] لأسود (٠). محدش بيشوف لون بكسل شفاف، فالبرنامج بيحط اللي يصغّر الملف. وده ينطبق على **[[lossless]]** كمان، رغم اسمه.
- [[exact=True]] بيقوله: سيب الألوان المستخبية زي ما هي.

يبقى لو معاك [[PNG]] الأصلي بعد القص: [[alpha = 255]] ممكن يكفي. معاك [[WebP]] بس: اللون راح، ولازم يتجاب من حتة تانية.

> **قبل ما تكمّل: عندك الصورة قبل القص؟** اسأل عليها الأول. خد منها الألوان وخلاص، وده دايمًا أحسن من أي تخمين (التمرين التاني). اللي جاي لما الأصل ضايع.

---

## ٣. نملا الفتحة من جيرانها. بس أنهي جيران؟

~~~python fix.py
"""fix.py : بيرجّع الخطوط اللي اتقصّت. python fix.py shirt.webp shirt-v2.webp"""
import sys
import numpy as np
from PIL import Image

LEFT, TOP, RIGHT, BOTTOM = 70, 140, 175, 300          # منطقة الغلط، بالعين من magenta.png

source, target = sys.argv[1:3]
pixels = np.array(Image.open(source).convert("RGBA")).astype(float)
rgb, alpha = pixels[..., :3], pixels[..., 3]
hole = np.zeros(alpha.shape, bool)
hole[TOP:BOTTOM, LEFT:RIGHT] = alpha[TOP:BOTTOM, LEFT:RIGHT] < 128


def opaque_only():
    """الحل السهل: شفافية 255 وخلاص"""
    return rgb.copy()


def average():
    """متوسط الجيران المعروفين، من الحواف لجوه، لحد ما الفتحة تتملي"""
    out, known = rgb.copy(), alpha > 127
    while hole[~known].any():
        total, count = np.zeros_like(out), np.zeros(alpha.shape)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            near = np.roll(known, (dy, dx), (0, 1))
            total += np.roll(out, (dy, dx), (0, 1)) * near[..., None]
            count += near
        ready = hole & ~known & (count > 0)
        out[ready] = total[ready] / count[ready][:, None]
        known |= ready
    return out


def column():
    """الخط رأسي: كل بكسل ياخد لون آخر بكسل سليم فوقه، مظبوط على إضاءة الصف بتاعه"""
    out = rgb.copy()
    body = (alpha > 127) & (rgb.mean(-1) < 160)                     # القماش الغامق، من غير الخطوط
    light = np.array([rgb[y][body[y]].mean() if body[y].any() else np.nan for y in range(len(rgb))])
    for x in np.flatnonzero(hole.any(0)):
        for y in np.flatnonzero(hole[:, x]):
            above = np.flatnonzero(~hole[:y, x] & (alpha[:y, x] > 127))
            if above.size:
                from_row = above[-1]
                ratio = light[y] / light[from_row]
                out[y, x] = rgb[from_row, x] * (1 if np.isnan(ratio) else ratio)      # صف كله فاضي ملوش إضاءة
    return out.clip(0, 255)


if __name__ == "__main__":
    print("hole:", int(hole.sum()), "pixels, first missing row", int(np.flatnonzero(hole.any(1))[0]))
    fixed = column()
    done = alpha.copy()
    done[hole] = 255
    Image.fromarray(np.dstack([fixed, done]).round().astype(np.uint8)).save(target, quality=90, exact=True)
    print("saved", target)
~~~

**[[hole]]**: البكسلات الشفافة **جوه مستطيل حددته بعيني** من [[magenta.png]]. من غير المستطيل كنا هنملا الخلفية كلها. (ليه مش أوتوماتيك؟ الجزء ٤.)

**[[average]]**: الطريقة المشهورة. كل بكسل فاضي جنبه بكسل معروف بياخد متوسط جيرانه، ونعيد من الحافة لجوه. [[np.roll]] بيزحلق الصورة بكسل في اتجاه، فنقدر نشوف جار كل البكسلات مرة واحدة.

**[[column]]**: كل بكسل ناقص بياخد لون **آخر بكسل سليم فوقه في نفس العمود**. والإضاءة بتزيد لتحت، فبنضرب في نسبة: إضاءة القماش في الصف ده ÷ إضاءته في الصف اللي خدنا منه. [[body]] هو القماش الأزرق بس (أغمق من ١٦٠)، عشان الخط الأبيض ميدخلش في حساب الإضاءة.

في المعمل عندنا الحقيقة، فمش محتاجين نقول «شكلها حلو»:

~~~python compare.py
"""compare.py : المعمل بس. الصورة الأصلية عندنا، فنقدر نقيس كل طريقة بعدت قد إيه عن الحقيقة"""
import sys
sys.argv = ["fix.py", "shirt.webp", "none.webp"]
import numpy as np
from PIL import Image
from fix import average, column, hole, opaque_only, alpha

truth = np.array(Image.open("photo.png")).astype(float)
for way in (opaque_only, average, column):
    out = way()
    far = np.abs(out - truth).mean(-1)[hole]
    print(f"{way.__name__:12} average distance {far.mean():5.1f}  worst {far.max():5.1f}   pixel(78, 220) = {out[220, 78].round().astype(int).tolist()}")
    full = np.where(hole, 255, alpha)
    Image.fromarray(np.dstack([out, full]).round().astype(np.uint8)).save(f"way-{way.__name__}.png")
print("truth" + " " * 53 + f"pixel(78, 220) = {truth[220, 78].astype(int).tolist()}")
~~~

~~~text python compare.py
opaque_only  average distance 149.4  worst 157.7   pixel(78, 220) = [80, 80, 84]
average      average distance 141.3  worst 148.0   pixel(78, 220) = [36, 90, 147]
column       average distance   7.0  worst  19.4   pixel(78, 220) = [231, 237, 233]
truth                                                     pixel(78, 220) = [232, 232, 232]
~~~

[[average distance]] = الفرق في الدرجات (من ٢٥٥) بين اللي طلع والحقيقة:

| الطريقة | البعد | اللي حصل |
|---|---|---|
| شفافية ٢٥٥ | ١٤٩ | رمادي بدل أبيض |
| متوسط الجيران | ١٤١ | الخطوط **اختفت**: بقت زرقا |
| نفس العمود | ٧ | رجعت |

متوسط الجيران غلط بثقة. الخط عرضه ٧ بكسل وطوله ١٥٠: أقرب جيران للي في النص هما القماش الأزرق من الجنبين، فالأزرق وصل في ٤ خطوات. الصورة شكلها نضيف، ولو معندكش الحقيقة ممكن متاخدش بالك إن التيشيرت بقى **منتج تاني**. اللي فرّق مش معادلة أذكى، ده سؤال: الرسمة ماشية في أنهي اتجاه؟ رأسي، يبقى ناخد من فوق.

---

## ٤. ليه المستطيل بالإيد؟

فكرة أذكى: الخلفية واصلة لحواف الصورة، والفتحة اللي جوه المنتج مقفولة من كل ناحية. امشي في الشفاف من الحواف، واللي متوصلتلوش = فتحة.

~~~python holes.py
"""holes.py : يدوّر على «ثقوب مقفولة» لوحده. python holes.py shirt.webp [كام صف يتشال من تحت]"""
import sys
from collections import deque
import numpy as np
from PIL import Image

alpha = np.array(Image.open(sys.argv[1]).convert("RGBA"))[..., 3]
if len(sys.argv) > 2:
    alpha[-int(sys.argv[2]):] = 255                   # كأن فيه أرضية تحت التيشيرت
empty = alpha < 128
high, wide = empty.shape

outside = np.zeros_like(empty)
line = deque((y, x) for y in range(high) for x in range(wide) if empty[y, x] and (y in (0, high - 1) or x in (0, wide - 1)))
for y, x in line:
    outside[y, x] = True
while line:
    y, x = line.popleft()
    for b, a in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
        if 0 <= b < high and 0 <= a < wide and empty[b, a] and not outside[b, a]:
            outside[b, a] = True
            line.append((b, a))
print("transparent:", int(empty.sum()), " reached from the edge:", int(outside.sum()), " closed holes:", int((empty & ~outside).sum()))
~~~

~~~text
python holes.py shirt.webp       transparent: 39100  reached from the edge: 39100  closed holes: 0
python holes.py shirt.webp 5     transparent: 38460  reached from the edge: 34400  closed holes: 4060
~~~

صفر. التيشيرت مقصوص عند آخر الصورة من تحت، فالفتحات **مفتوحة** على الحافة، والمشي دخلها من هناك. لما سدّينا آخر ٥ صفوف لقاهم. يعني الفكرة تنفع لمنتج كامل جوه الصورة، ومتنفعش للي ملمس الحافة. صورة واحدة؟ مستطيل بإيدك أسرع وأضمن. ٥٠٠ صورة؟ غيّر أداة القص نفسها.

---

## ٥. الحفظ والنشر

- **[[exact=True]]** في الحفظ، عشان اللي ييجي بعدك ميخسرش الألوان زينا.
- **اسم جديد** ([[shirt-v2.webp]]) وتعديل الرابط في الصفحة. لو كتبت على نفس الاسم، المتصفح والـ CDN ممكن يفضلوا يقدّموا القديمة، وتقعد تصلّح حاجة متصلّحة.
- **شوفها على تلات خلفيات** قبل الرفع: أبيض، وغامق، وفاقع.

ولباقي الصور:

~~~python cutcheck.py
"""cutcheck.py : صور مقصوصة فيها شك. python cutcheck.py *.webp"""
import sys
import numpy as np
from PIL import Image

bad = 0
for name in sys.argv[1:]:
    solid = np.array(Image.open(name).convert("RGBA"))[..., 3] > 127
    rows = 0
    for row in solid:
        edges = np.flatnonzero(np.diff(np.concatenate(([0], row.astype(int), [0]))))
        rows += len(edges) > 4                        # كل حتة متصلة ليها حدّين، فأكتر من حتتين = أكتر من ٤
    share = rows / len(solid)
    bad += share > 0.05
    print(f"{'LOOK' if share > 0.05 else 'ok':4} {name}: {share:.0%} of rows are cut into 3 or more pieces")
sys.exit(bool(bad))
~~~

~~~text python cutcheck.py shirt.webp shirt-v2.webp
LOOK shirt.webp: 50% of rows are cut into 3 or more pieces
ok   shirt-v2.webp: 0% of rows are cut into 3 or more pieces
~~~

الفكرة: الصف الطبيعي حتة أو اتنين. [[np.diff]] بيلاقي كل مرة اتنقلنا فيها من شفاف لظاهر أو العكس، وكل حتة ليها حدّين. ده **شك مش حكم**: كرسي برجول، أو تيشيرت كمامه بعيد عن جسمه، هيتقال عليه [[LOOK]] وهو سليم. وفتحة واحدة في النص مش هيمسكها. بيقولك تبص على مين الأول.`,
          deep: {
            why: R`كل متجر بيقص خلفيات بأداة آلية، وكلها بتغلط في نفس الحتة: لون المنتج قريب من لون الخلفية. أبيض على أبيض، وزجاج، وشعر. والغلطة مستخبية لحد ما لون الموقع يتغيّر.`,
            how: R`الصورة الشفافة طبقتين: ألوان، وشفافية. العرض بيخلط: [[اللون × alpha + الخلفية × (1 - alpha)]]. مع [[alpha = 0]] لون الصورة بيتضرب في صفر، فمفيش فرق كان إيه، وده اللي بيخلّي [[WebP]] يغيّره براحته.`,
            when: R`خطوط أو نقط بلون **الخلفية** جوه المنتج. أكيدة لو غيّرت لون الخلفية ولون الخطوط اتغيّر معاها: دي التجربة الأولى، ومن أدوات المتصفح في ٥ ثواني.`,
            mistakes: R`- تصلّح اللون في برنامج رسم من غير ما تتأكد إنه لون.
- تفتكر [[lossless]] يعني كل حاجة محفوظة.
- تملا الفتحة وتحكم بعينك على خلفية بيضا.
- تحفظ فوق الملف الوحيد اللي عندك.
- تملا منتج بخطوط أو كتابة بمتوسط الجيران وتبيعه للناس بشكل مش شكله.`,
          },
          sol: R`اتجرّب على ويندوز 11، Python 3.14.3، مرتين: Pillow 12.1.1 و numpy 2.4.2، وبعدها Pillow 13.0.0 و numpy 2.5.5. نفس الأرقام. درجات لون البكسل الشفاف في [[WebP]] (٧٩ و ٠) بتعتمد على نسخة مكتبة الحفظ، فممكن تطلع أرقام تانية عندك. الثابت إنها **مش** الأصل من غير [[exact]].`,
          ref: [
            { t: "Pillow: WebP saving (lossless, quality, exact)", url: "https://pillow.readthedocs.io/en/stable/handbook/image-file-formats.html" },
            { t: "Pillow: Image.alpha_composite", url: "https://pillow.readthedocs.io/en/stable/reference/Image.html" },
            { t: "cwebp: -exact", url: "https://developers.google.com/speed/webp/docs/cwebp" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** تلات صور على موقع خلفيته خضرا، وفي كل واحدة بقعة غريبة. الأولى بقعتها خضرا، ولما غيّرت الخلفية لأحمر بقت حمرا. التانية سودا وفضلت سودا. التالتة رمادي على الأخضر، ومع الأحمر بقت رمادي مايل للأحمر. إيه حالة [[alpha]] في كل بقعة؟`, done: R`رقم أو مدى لكل واحدة، وتجربة تأكده.`, sol: R`- **الأولى: صفر.** فتحة كاملة، شايفين الخلفية زي ما هي.
- **التانية: ٢٥٥.** لون حقيقي في الصورة. ده شغل برنامج رسم أو تصوير، مش قص.
- **التالتة: في النص** (زي ١٢٠). اللون متخلط بالخلفية.

التأكيد من [[look.py]]: السطر الأول بيقول [[transparent]] (صفر بالظبط) و [[half]] (اللي في النص). في صورتنا [[transparent pixels: 39100 half: 0]]، يعني مفيش حافة ناعمة خالص.

الغلطة الشائعة: تملا بشرط [[alpha == 0]] بس، فتسيب حلقة نص شفافة حوالين الفتحة. عشان كده [[fix.py]] شرطه [[< 128]].` },
            { lvl: 'تطبيق', t: R`**ابني:** العميل لقى الصورة قبل القص ([[photo.png]]). اكتب [[original.py]]: الشفافية من المقصوصة، والألوان الناقصة من الأصل. وارفض لو المقاس مختلف.`, done: R`البكسل [[(78, 220)]] طلع [[232, 232, 232]]، نفس الحقيقة بالظبط.`, sol: R`~~~python original.py
"""original.py : الأصل موجود؟ خد منه الألوان، والشفافية من المقصوصة"""
import numpy as np
from PIL import Image

cut = np.array(Image.open("shirt.webp").convert("RGBA"))
photo = np.array(Image.open("photo.png").convert("RGB"))
assert photo.shape[:2] == cut.shape[:2], "الصورتين مش نفس المقاس"

hole = np.zeros(cut.shape[:2], bool)
hole[140:300, 70:175] = cut[140:300, 70:175, 3] < 128
cut[hole, :3] = photo[hole]
cut[hole, 3] = 255
Image.fromarray(cut).save("shirt-v2.webp", quality=90, exact=True)
print("pixels from the original:", int(hole.sum()), "| (78, 220) =", cut[220, 78].tolist())
~~~

~~~text الناتج
pixels from the original: 4200 | (78, 220) = [232, 232, 232, 255]
~~~

- مفيش تخمين: البعد عن الحقيقة صفر، بدل ٧ في أحسن حل من غير الأصل.
- [[cut[hole, :3] = photo[hole]]]: [[hole]] جدول صح وغلط بمقاس الصورة، فبيختار نفس الأماكن من الاتنين.
- الـ [[assert]] مهم: لو المصمم صغّر المقصوصة، الألوان هتتاخد من مكان غلط **من غير error** لو المقاس أكبر. متساوي في المقاس بس متحرّك كام بكسل؟ ده الـ [[assert]] مش هيمسكه، فبص بعينك في الآخر.` },
            { lvl: 'تطبيق', t: R`**اعمل أداة المراجعة:** [[three-backs.py]] بتطلّع صورة واحدة فيها المنتج على أبيض، وغامق ([[#141418]])، وفوشيا، جنب بعض.`, done: R`[[backs.png]] مقاسها [[(720, 300)]]، والفتحة في [[shirt.webp]] مش باينة على الأبيض وباينة في الاتنين التانيين.`, sol: R`~~~python three-backs.py
"""three-backs.py : الصورة على أبيض وأسود وفاقع، جنب بعض. python three-backs.py shirt-v2.webp"""
import sys
from PIL import Image

img = Image.open(sys.argv[1]).convert("RGBA")
sheet = Image.new("RGB", (img.width * 3, img.height))
for i, colour in enumerate(("white", "#141418", "magenta")):
    cell = Image.new("RGBA", img.size, colour)
    cell.alpha_composite(img)
    sheet.paste(cell.convert("RGB"), (i * img.width, 0))
sheet.save("backs.png")
print("backs.png", sheet.size)
~~~

~~~text python three-backs.py shirt.webp
backs.png (720, 300)
~~~

- [[Image.new("RGBA", size, colour)]] بياخد اسم لون أو كود زي CSS.
- لازم [[cell.convert("RGB")]] قبل [[paste]]، لأن الورقة نفسها من غير شفافية.
- الأبيض موجود **عشان** يخبّي: لو الصورة سليمة على الأبيض ومكسورة على الغامق، عرفت ليه محدش اشتكى قبل كده.` },
            { lvl: 'تحدي', t: R`**اكسر الحل:** [[column()]] بيفترض إن الخط رأسي، وإن فوق الفتحة فيه بكسل سليم. اعمل في [[make.py]] نسخة خطوطها **أفقية** (الأداة شالت خطوط كاملة بالعرض)، وشغّل [[compare.py]] عليها. إيه اللي هيحصل للتلات طرق؟ وتعمل إيه؟`, done: R`أرقام الحالة الجديدة، وجملة بتقول إمتى مفيش حل من الصورة لوحدها.`, sol: R`~~~python make-across.py
"""make-across.py : نفس التيشيرت بخطوط بالعرض، وتلاتة منهم اتشالوا كاملين"""
import numpy as np
from PIL import Image

H, W = 300, 240
photo = np.full((H, W, 3), 236, np.uint8)
photo[60:, 50:190] = (38, 92, 150)
alpha = np.zeros((H, W), np.uint8)
alpha[60:, 50:190] = 255
for y in range(90, 290, 40):
    photo[y:y + 7, 50:190] = 238
    if y >= 170:
        alpha[y:y + 7, 50:190] = 0
Image.fromarray(photo).save("photo.png")
Image.fromarray(np.dstack([photo, alpha])).save("shirt.webp", quality=80)
~~~

~~~bash
mkdir across && cp fix.py compare.py make-across.py across/ && cd across
python make-across.py && python compare.py
~~~

~~~text الناتج
opaque_only  average distance 153.1  worst 156.3   pixel(78, 220) = [38, 93, 149]
average      average distance 145.8  worst 148.0   pixel(78, 220) = [38, 93, 149]
column       average distance 147.2  worst 148.0   pixel(78, 220) = [38, 93, 149]
truth                                                     pixel(78, 220) = [38, 92, 150]
~~~

كله فشل، و [[column]] كمان: فوق الفتحة قماش أزرق، فنسخ أزرق. (وأول نسخة كتبتها طلّعت [[nan]]: صف كله فاضي مفيهوش قماش نقيس إضاءته، والقسمة على حاجة مش موجودة. السطر بتاع [[np.isnan]] في [[fix.py]] من هنا.) ولو قلبناها وخدنا من الجنب؟ الخط راح **بالعرض كله**، فمفيش منه ولا بكسل سليم في نفس الصف. المعلومة مش موجودة في الصورة.

فوق فيه خطين سليمين. ممكن تنسخهم مكان الناقصين، بس ده بقى **رسم** مش ترجيع: انت اللي بتقرر الخط كان فين ولونه إيه. الصح هنا الأصل أو صورة جديدة. وده مكسب القياس: من غير [[photo.png]] كنت هتشوف تيشيرت أزرق نضيف وتقول «اتصلّحت».` },
          ],
          ci: [
            { os: [R`ubuntu`], sh: R`bash`, timeout: 300, run: R`python3 -m venv v && v/bin/pip install -q pillow numpy
cat > t.py <<'X'
import numpy as np
from PIL import Image
pixels = np.zeros((40, 40, 4), np.uint8); pixels[..., :3] = 234; pixels[:20, :, 3] = 255
img = Image.fromarray(pixels)
for name, options in (("a.png", {}), ("b.webp", {"lossless": True}), ("c.webp", {"lossless": True, "exact": True})):
    img.save(name, **options)
    print(name, "kept" if np.array(Image.open(name).convert("RGBA"))[30, 30, 0] == 234 else "colour lost")
back = Image.new("RGBA", img.size, (255, 0, 255, 255)); back.alpha_composite(img)
print("hole shows", back.getpixel((30, 30))[:3], "solid shows", back.getpixel((30, 5))[:3])
X
v/bin/python t.py`, expect: [R`a.png kept`, R`b.webp colour lost`, R`c.webp kept`, R`hole shows (255, 0, 255) solid shows (234, 234, 234)`] },
          ],
        },
      ]
    }
]);
