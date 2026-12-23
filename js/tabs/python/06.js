// تكملة تاب python: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/python/01.js (شرح حقول الدرس في أوله)
MORE("python", [
    {
      t: "الـ debugging في Python",
      l: 2,
      n: "breakpoint() و أوامر pdb، و post-mortem بعد الـ exception، و debugpy في VS Code و Docker",
      projects: [
        { lvl: 'صغير', t: R`صيد ٥ باجات`, what: R`اكتب (أو خلّي زميل يكتب) سكربت فيه ٥ باجات مزروعة: off-by-one، ومتغير اتكتب فوقه، وقسمة صحيحة بدل عادية، و default mutable، ومقارنة string برقم. لاقيهم بـ pdb بس من غير ولا print.`, done: R`عندك ملف ملاحظات فيه كل باج والأمر اللي مسكته بيه ([[p]] أو [[b]] بشرط أو [[display]])، والسكربت بيطلّع الناتج الصح، وفيه اختبار لكل باج.` },
        { lvl: 'صغير', t: R`تقرير الوقعة`, what: R`[[sys.excepthook]] بتاعك: أي exception محدش مسكه بيتكتب في [[crash-YYYYmmdd-HHMMSS.txt]] (الـ traceback ونسخة Python و [[sys.argv]])، والمستخدم يشوف سطر واحد مفهوم.`, done: R`سكربت بيقع بيطبع «حصل خطأ، التفاصيل في crash-...txt» والملف فيه الـ traceback كامل، والـ exit code ١، والسكربت السليم مبيعملش ملفات.` },
        { lvl: 'متوسط', t: R`[[--debug]] بيفتح pdb`, what: R`سكربت فيه [[main()]] ملفوفة بـ [[try/except]]: من غير [[--debug]] بيطبع رسالة ودية ويكتب لوج، ومع [[--debug]] بيفتح [[pdb.post_mortem()]] في مكان الوقعة.`, done: R`نفس الوقعة: عادي بتطلّع سطر واحد و exit code ١، و [[--debug]] بيوقف في السطر اللي رمى الـ exception و [[p]] بيطبع المتغيرات المحلية هناك.` },
        { lvl: 'متوسط', t: R`[[launch.json]] لمشروعك`, what: R`لمشروع من مشاريعك: config للسكربت بالـ args، و pytest على الملف المفتوح، و pytest على الاختبار اللي تحت الماوس ([[-k]])، و FastAPI بـ uvicorn، و attach على بورت ٥٦٧٨.`, done: R`الخمسة شغالين من Run and Debug، وكل واحد بيقف عند breakpoint، والملف متكومت في [[.vscode/]] وزميلك بيستخدمه من غير ما يغيّر حاجة.` },
        { lvl: 'كبير', t: R`سكربت استيراد بيستحمل البيانات البايظة`, what: R`[[import_orders.py]] بيقرا CSV طلبات ويحطها في sqlite3: كل صف بايظ بيتسجّل في [[rejects.csv]] برقم السطر والسبب بدل ما يوقّع الكل، والأخطاء اللي مش متوقعة بتكتب crash bundle (traceback والصف اللي كان بيتعالج ونسخ المكتبات)، و [[--debug]] بيفتح post-mortem، و [[logging]] لملف، والتشغيل التاني بيتخطى الطلبات اللي اتسجّلت قبل كده (مفتاح فريد)، واختبارات لكل نوع غلط.`, done: R`ملف ١٠٠٠ صف فيه ٣٠ صف بايظ: ٩٧٠ في القاعدة و ٣٠ في [[rejects.csv]] بأسبابهم، والتشغيل التاني بيقول «0 جديد»، وغلطة متعمّدة في الكود بتعمل crash bundle مفهوم، والاختبارات خضرا.`, ext: R`شغّله في Docker و attach بـ debugpy من VS Code، وزوّد [[--resume-from LINE]].` },
        { lvl: 'فكرة', t: R`دفتر الباجات`, what: R`لمدة أسبوعين، كل باج تقابله اكتبه: العَرَض، وأول حاجة شكّيت فيها، والأمر اللي وصّلك للسبب، والسبب، والتصليح، والاختبار اللي يمنعه يرجع.`, done: R`عندك ١٠ حالات على الأقل، ولقيت نمط في أكتر نوع باجات بتعمله، وكتبت قاعدة واحدة هتمشي عليها بسببه.`, ext: R`حوّل أحسن ٣ حالات لتمارين «صلّح الكود البايظ» لزميل.` },
      ],
      items: [
        {
          cmd: "breakpoint()",
          title: "توقّف البرنامج وتبص جواه",
          desc: R`[[breakpoint()]] في أي سطر بيوقّف البرنامج هناك ويفتح [[pdb]] في الترمنال: تطبع أي متغير، وتمشي سطر سطر، وتدخل جوه الدوال. أسرع من print في كل حتة لأنك بتسأل البرنامج وهو واقف بدل ما تخمّن تطبع إيه وتعيد التشغيل.

الأوامر الأساسية: [[p x]] اطبع، و [[n]] السطر اللي بعده، و [[s]] ادخل جوه الدالة، و [[c]] كمّل، و [[ll]] اعرض الدالة، و [[q]] اخرج.`,
          example: R`def average(nums):
    total = 0
    for i in range(1, len(nums)):
        total += nums[i]
    breakpoint()
    return total / len(nums)
print(average([10, 20, 30]))`,
          try: R`احفظ الكود في [[average.py]] وشغّله بـ [[python average.py]]. المفروض المتوسط 20. لما يقف عند [[(Pdb)]] اكتب [[p total, len(nums)]] و [[ll]]، ولاقي الغلطة. وبعدين شيل الـ breakpoint وحط واحد جوه الـ for، واستخدم [[n]] و [[p i, nums[i] ]] كذا مرة و [[c]].`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** في مثال الدرس، لما يقف عند [[(Pdb)]] واكتب [[p total, len(nums)]] وبعدها [[c]]. هيطبع إيه في الاتنين؟`, done: R`[[p]] طبع [[(50, 3)]] و [[c]] كمّل وطبع [[16.666666666666668]]. الـ ٥٠ بدل ٦٠ بتقولك إن أول رقم ماتجمعش، يعني [[range(1, ...)]] هو الباج.` },
            { lvl: 'سريع', t: R`**محاكاة:** من غير ما تكتب في pdb بإيدك، ابعتله الأوامر بـ pipe: [[printf 'p total, len(nums)\nc\n' | python average.py]] (في PowerShell: [["p total, len(nums)", "c" | python average.py]]).`, done: R`ظهر نفس الناتج من غير ما تكتب حاجة، وفهمت إن pdb بيقرا أوامره من الـ stdin، وده اللي بيخلّي سكربت جواه [[breakpoint()]] منسي يعلّق في cron أو CI مستني أوامر.` },
            { lvl: 'تطبيق', t: R`**قارن:** شغّل [[average.py]] بـ [[PYTHONBREAKPOINT=0]] (في PowerShell [[$env:PYTHONBREAKPOINT=0]] وبعدين امسحه).`, done: R`السكربت ماوقفش وطبع [[16.666666666666668]] على طول، فـ [[PYTHONBREAKPOINT=0]] بيعطّل كل [[breakpoint()]] من غير ما تلمس الكود. ومع كده شيل الـ breakpoint قبل الـ commit.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** صلّح [[average]] بـ [[sum(nums) / len(nums)]]، وبعدين نادي [[average([])]]. إيه اللي حصل، وقرّر الدالة تعمل إيه في الحالة دي.`, done: R`[[[10, 20, 30]]] بقت [[20.0]]، و [[[]]] وقعت بـ [[ZeroDivisionError: division by zero]]، فقرّرت ترمي [[ValueError("empty list")]] برسالة واضحة (أو ترجّع [[None]])، وكتبت اختبار للحالتين.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** في [[(Pdb)]] اكتب [[help]] وبعدين [[help b]] و [[help until]] و [[help display]]. إزاي تحط breakpoint في سطر ٤ بشرط [[i == 2]] من جوه pdb؟`, done: R`[[b 4, i == 2]] وبعدين [[c]] فوقف لما [[i]] بقت ٢ بس، و [[display total]] خلّى قيمة [[total]] تتطبع لوحدها كل ما تتغيّر، و [[until]] بيخلّص الـ loop مرة واحدة.` },
            { lvl: 'تحدي', t: R`**مسألة:** لستة ١٠٠٠ رقم فيها رقم سالب واحد في مكان عشوائي، والـ loop بيحسب جذر كل رقم بـ [[math.sqrt]]. وقّف البرنامج عند السالب بس، مرة بـ [[if x < 0: breakpoint()]] ومرة بـ breakpoint بشرط من جوه pdb.`, done: R`الطريقتين وقفوا مرة واحدة والـ [[p i, x]] طبع مكانه وقيمته، ومن غير شرط كنت هتدوس [[c]] مئات المرات. وشلت السطر الشرطي من الكود في الآخر.` },
          ],
          deep: {
            why: "print debugging بيتحول لعشرين print، تشيلهم وتنسى واحد في الكود اللي نزل. والـ debugger بيوريك كل حاجة في اللحظة دي: كل المتغيرات، ومين نادى مين، وتقدر تجرّب تعبير على القيم الحقيقية قبل ما تعدّل الكود.",
            how: R`[[breakpoint()]] (من Python 3.7) بتنادي [[pdb.set_trace()]] بشكل افتراضي. من Python 3.13 البرنامج بيقف عند سطر الـ [[breakpoint()]] نفسه، وبيطبع [[> file.py(5)average()]] و [[-> breakpoint()]] (السهم هو السطر الحالي). في النسخ الأقدم كان بيقف على السطر اللي بعدها ([[-> return ...]]).

الأوامر:

[[p expr]] و [[pp expr]] (منسّق للـ dict الكبيرة). وأي تعبير Python بتكتبه مباشرة بيتنفذ، بس لو اسم المتغير زي أمر (زي [[n]] أو [[c]]) اكتب [[p n]] أو [[!n]].

[[n]] (next) نفّذ السطر وروح اللي بعده من غير ما تدخل الدوال. [[s]] (step) ادخل جوه الدالة اللي في السطر. [[r]] (return) كمّل لحد ما الدالة الحالية ترجع. [[c]] (continue) كمّل لحد breakpoint تاني أو النهاية. [[unt N]] كمّل لحد سطر N (مفيد تخرج من loop).

[[l]] و [[ll]] اعرض الكود (ll الدالة كلها). [[w]] (where) الـ stack: مين نادى مين. [[u]] و [[d]] اطلع وانزل في الـ stack تبص على متغيرات الدالة اللي نادت.

[[b file.py:20]] breakpoint جديد من غير ما تعدّل الكود، و [[b 20, x > 100]] مشروط. [[display expr]] يطبع التعبير كل ما يتغير. [[interact]] يفتح REPL كامل بالمتغيرات. [[q]] يخرج (والبرنامج بيقف).

[[PYTHONBREAKPOINT=0]] بيعطّل كل الـ breakpoint() من غير ما تمسحهم، و [[PYTHONBREAKPOINT=ipdb.set_trace]] يستخدم debugger تاني.

مع pytest: [[breakpoint()]] جوه اختبار شغالة عادي (pytest بيقفل الـ capture لوحده). ومع uvicorn: بتقف في الترمنال اللي شغّال فيه السيرفر والـ request مستني.`,
            when: "لما النتيجة غلط ومش عارف ليه، وعدد القيم اللي محتاج تشوفها أكتر من print أو اتنين. أو عايز تفهم كود مش بتاعك بتتبعه سطر سطر.",
            mistakes: R`تنسى [[breakpoint()]] في الكود وتعمل commit: السيرفر أو الـ CI يقف مستني input للأبد. (ruff بيمسكها بقاعدة T100.) و breakpoint جوه container شغال في الخلفية: مفيش ترمنال تكتب فيه، استخدم debugpy. ومتغير اسمه [[c]] أو [[n]] وتكتب اسمه فـ pdb ينفّذ الأمر بدل ما يطبعه.`
          },
          teach: R`## الفكرة: البرنامج يقف عند سطر، وانت تسأله وهو واقف

[[breakpoint()]] دالة جاهزة في Python (من 3.7)، مش محتاجة import. أول ما البرنامج يوصلها بيقف ويفتح **pdb** (Python DeBugger) في نفس الترمنال، ويستناك تكتب أوامر. تطبع متغيرات، تمشي سطر سطر، وبعدين تقوله كمّل.

المثال دالة متوسط فيها غلطة عن قصد، و [[breakpoint()]] قبل الـ return. جربناه على ويندوز (Python 3.14) وعلى لينكس ([[python:3.13-slim]] و [[python:3.12-slim]] عشان نشوف الفرق بين النسخ). وعشان نوري الناتج كتبنا أوامر pdb في ملف وبعتناها بـ pipe، وانت هتكتبها بإيدك.

---

## ١. الكود سطر سطر

| السطر | بيعمل إيه |
|---|---|
| [[def average(nums):]] | دالة بتاخد لستة أرقام |
| [[total = 0]] | المجموع يبدأ صفر |
| [[for i in range(1, len(nums)):]] | [[len(nums)]] = 3، و [[range(1, 3)]] بيطلّع 1 ثم 2. **الغلطة هنا** |
| [[total += nums[i] ]] | زوّد العنصر رقم i على المجموع |
| [[breakpoint()]] | وقّف البرنامج هنا وافتح pdb قبل الـ return |
| [[return total / len(nums)]] | المجموع على العدد |
| [[print(average([10, 20, 30]))]] | نادي الدالة واطبع الناتج، والمفروض يطلع 20 |

[[range(start, stop)]] بيبدأ من start ويقف **قبل** stop. والـ index في Python بيبدأ من 0، فـ [[range(1, ...)]] بيفوّت أول عنصر.

---

## ٢. البرنامج وقف

~~~bash
python average.py
~~~

~~~text الناتج (لينكس، Python 3.13)
> /src/dbg/average.py(5)average()
-> breakpoint()
(Pdb)
~~~

| الحتة | معناها |
|---|---|
| [[>]] | إنت فين دلوقتي |
| [[/src/dbg/average.py]] | مسار الملف اللي البرنامج واقف فيه |
| [[(5)]] | رقم السطر اللي واقف عنده جوه الملف |
| [[average()]] | جوه أنهي دالة |
| [[-> breakpoint()]] | السطر اللي **لسه هيتنفذ** |
| [[(Pdb)]] | الـ prompt: pdb مستني أمر |

وعلى ويندوز نفس الشكل بالمسار الكامل بحروف صغيرة ([[c:\users\ali\...\average.py(5)average()]]).

### الفرق بين النسخ

في Python 3.12 نفس الكود وقف على السطر **اللي بعدها**:

~~~text الناتج (Python 3.12)
> /src/dbg/average.py(6)average()
-> return total / len(nums)
~~~

من 3.13 بيقف على سطر الـ [[breakpoint()]] نفسه. مش فارقة في الشغل، بس متتلخبطش لو شفت الاتنين.

---

## ٣. [[p total, len(nums)]]

[[p]] اختصار print: اطبع قيمة أي تعبير Python. والفاصلة بتعمل tuple، فبيطبع الاتنين مع بعض:

~~~text الناتج
(Pdb) (50, 3)
~~~

المجموع 50 مش 60. يعني القسمة سليمة، والغلط في الجمع. ده اللي print واحد كان هيوصلك له، بس هنا من غير ما تعدّل الكود وتشغّل تاني.

---

## ٤. [[ll]]

اختصار longlist: اعرض الدالة اللي انت فيها كلها، والسهم عند مكانك:

~~~text الناتج
(Pdb)   1  	def average(nums):
  2  	    total = 0
  3  	    for i in range(1, len(nums)):
  4  	        total += nums[i]
  5  ->	    breakpoint()
  6  	    return total / len(nums)
~~~

([[l]] لوحدها بتعرض ١١ سطر حوالين مكانك بس.)

---

## ٥. [[c]]

continue: كمّل التشغيل لحد breakpoint تاني أو النهاية:

~~~text الناتج
(Pdb) 16.666666666666668
~~~

يعني [[50 / 3]].

---

## ٦. «جرّب»: الـ breakpoint جوه الـ loop

حطينا [[breakpoint()]] قبل [[total += nums[i] ]] وبعتنا: [[p i, nums[i] ]] ثم [[n]] ثم [[p total]] ثم [[c]] ثم [[p i, nums[i] ]] ثم [[c]]:

~~~text الناتج (لينكس)
> /src/dbg/loop.py(4)average()
-> breakpoint()
(Pdb) (1, 20)
(Pdb) > /src/dbg/loop.py(5)average()
-> total += nums[i]
(Pdb) 0
(Pdb) > /src/dbg/loop.py(4)average()
-> breakpoint()
(Pdb) (2, 30)
(Pdb) 16.666666666666668
~~~

- أول وقفة: [[i]] = 1 و [[nums[1] ]] = 20. يعني أول لفة بدأت من 20، والـ 10 اتفوّتت. هنا لقينا الغلطة.
- [[n]] (next): نفّذ السطر ده وروح اللي بعده. السهم نزل لسطر 5.
- [[p total]]: لسه 0، لأن سطر 5 **لسه** متنفذش.
- [[c]]: كمّل، فوقف عند نفس الـ breakpoint في اللفة التانية ([[i]] = 2).
- [[c]] تاني: مفيش لفات تانية، فخلص.

---

## ٧. لو المتغير اسمه زي أمر

متغير اسمه [[n]] = 5. جربنا نكتب [[n]] لوحدها في pdb على ويندوز: نفّذ **next** ونزل للسطر اللي بعده بدل ما يطبع. و [[p n]] و [[!n]] طبعوا [[5]]. [[!]] قبل أي حاجة معناها «ده كود Python، مش أمر pdb».

---

## الأوامر

| الأمر | الاسم | بيعمل إيه |
|---|---|---|
| [[p expr]] | print | اطبع قيمة |
| [[n]] | next | السطر اللي بعده (من غير ما تدخل الدوال) |
| [[s]] | step | ادخل جوه الدالة اللي في السطر |
| [[c]] | continue | كمّل لحد breakpoint تاني |
| [[ll]] | longlist | اعرض الدالة كلها |
| [[w]] | where | مين نادى مين (الـ stack) |
| [[q]] | quit | اخرج (والبرنامج بيقف) |

## الخلاصة

- [[breakpoint()]] في السطر اللي عايز تبص عنده، وشغّل عادي.
- [[p]] تسأل، [[n]] و [[s]] تمشي، [[c]] تكمّل.
- من 3.13 بيقف على سطر الـ [[breakpoint()]] نفسه، وقبلها على اللي بعده.
- [[PYTHONBREAKPOINT=0]] بيعطّلهم كلهم من غير ما تمسحهم (جربناها: البرنامج طبع النتيجة على طول). ومتنساش تمسحهم قبل الـ commit.`,
          lines: [
            R`دالة بتاخد لستة أرقام وترجّع المتوسط بتاعها. فيها غلطة عن قصد، والـ debugger هو اللي هيوريك هي فين من غير ما تخمّن.`,
            R`المجموع بيبدأ من صفر، وكل لفة هتزوّد عليه عنصر. ده من أول المتغيرات اللي هتبص عليها في pdb بـ [[p total]].`,
            R`بيلف على أرقام الـ index من 1 لحد [[len(nums)]] من غيره. **الغلطة هنا**: الـ index في Python بيبدأ من 0، فـ [[range(1, ...)]] بيفوّت أول عنصر. الصح [[range(len(nums))]]، أو أحسن [[for n in nums]] مباشرة.`,
            R`بيزوّد العنصر رقم [[i]] على المجموع. ومع الغلطة اللي فوق هيجمع 20 و 30 بس، فالمجموع يطلع 50 بدل 60.`,
            R`هنا البرنامج بيقف ويفتح [[pdb]] في الترمنال ويستناك تكتب أوامر: [[p total, len(nums)]] تطبع القيم، و [[ll]] تعرض الدالة، و [[c]] تكمّل. مش محتاجة import، ومتنساهاش في الكود قبل الـ commit، وإلا السيرفر أو الـ CI يقف مستني input.`,
            R`المجموع على عدد العناصر. لما تكتب [[c]] في pdb السطر ده بيتنفّذ: [[50 / 3]] يطلع حوالي 16.67 بدل 20، ودي النتيجة الغلط اللي بتدوّر على سببها.`,
            R`بينادي الدالة على لستة فيها 10 و 20 و 30 ويطبع الناتج. المتوسط الصح 20، فلما يطلع غير كده تعرف إن فيه غلطة، والـ breakpoint اللي جوه بيوقّفك قبل الـ return تشوف ليه.`,
          ],
          sol: R`البرنامج بيطبع [[16.666666666666668]] مش 20. عند [[(Pdb)]]، [[p total, len(nums)]] بيطبع [[(50, 3)]]: المجموع 50 مش 60، فالقسمة سليمة والجمع هو الغلط. [[ll]] بيعرض الدالة وسهم [[->]] عند سطر الـ [[breakpoint()]] (في Python 3.13 وأحدث؛ الأقدم كان بيوقف السهم عند الـ return).

وبالـ breakpoint جوه الـ for: أول وقفة [[p i, nums[i] ]] بيطبع [[(1, 20)]]، يعني أول عنصر (10) اتفوّت خالص. الغلطة [[range(1, len(nums))]]، وصحها [[range(len(nums))]]، والأحسن من غير index أصلًا: [[sum(nums)]].

لو كتبت [[n]] عشان تطبع متغير اسمه n، pdb بينفّذ next. اكتب [[p n]].`,
          solCode: R`def average(nums):
    if not nums:
        raise ValueError("empty list")
    return sum(nums) / len(nums)

print(average([10, 20, 30]))  # 20.0`
        },
        {
          cmd: "python -m pdb",
          title: "تفتح الـ debugger مكان الـ exception بعد ما يقع",
          desc: R`post-mortem: البرنامج وقع بـ exception، وعايز تبص على المتغيرات في اللحظة اللي وقع فيها بالظبط من غير ما تعرف تحط breakpoint فين. [[python -m pdb -c continue]] بيشغّل السكربت، ولو وقع بيفتح pdb في السطر اللي رمى الـ exception.

ومع pytest: [[--pdb]] بيفتح pdb عند أول اختبار يفشل، و [[--trace]] بيوقف في أول كل اختبار.`,
          example: R`python -m pdb -c continue seed.py data.csv
pytest -x --pdb
pytest --trace tests/test_pricing.py::test_negative_price_rejected
python -i seed.py data.csv
PYTHONBREAKPOINT=0 python seed.py data.csv`,
          try: R`اعمل [[data.csv]] فيه [[pen,5]] و [[book,12]] و [[cup,ten]]، و [[seed.py]] بيقرا الملف بـ [[csv.reader]] ويحوّل العمود التاني بـ [[int()]]. شغّله عادي وشوف الـ traceback، وبعدين بـ [[python -m pdb -c continue]]، واكتب [[p row]] و [[w]]. وصلّح الـ seed يقول رقم السطر البايظ بدل ما يقع.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[seed.py]] اللي في الـ «جرّب» على [[data.csv]] فيه [[cup,ten]]. آخر سطر في الـ traceback هيبقى إيه؟ وهيطبع كام سطر سليم قبلها؟`, done: R`طبع [[pen 5]] و [[book 12]] وبعدين [[ValueError: invalid literal for int() with base 10: 'ten']]. يعني الشغل اللي قبل الغلطة اتعمل، والباقي لأ.` },
            { lvl: 'تطبيق', t: R`**محاكاة:** [[printf 'p row\nq\n' | python -m pdb -c continue seed.py data.csv]]. إيه اللي هيظهر بعد الـ traceback؟`, done: R`[[Uncaught exception. Entering post mortem debugging]] وبعدها السطر اللي وقع ([[-> print(row[0], int(row[1]))]]) و [[p row]] طبع [[['cup', 'ten']]]. يعني شفت الصف البايظ نفسه من غير ما تزوّد ولا print.` },
            { lvl: 'تطبيق', t: R`**بيانات حقيقية:** صلّح [[seed.py]] بحيث يكمّل على الصفوف السليمة، ويطبع على stderr [[line 3: price 'ten' is not a number]] لكل صف غلط (بـ [[enumerate(..., start=1)]])، ويخرج بـ ١ لو فيه أي غلط.`, done: R`على ملف ١٠ صفوف فيه ٣ غلط: ٧ اتطبعوا، و ٣ رسايل بأرقام السطور الصح على stderr، والـ exit code ١، والسطر الفاضي في آخر الملف مبيعتبرش غلط.` },
            { lvl: 'تطبيق', t: R`**اكتب اختبار:** اختبار فيه [[x = compute()]] و [[assert x == 10]] وبيفشل. شغّل [[pytest -x --pdb]] واكتب [[p x]] و [[pp locals()]].`, done: R`pytest فتح pdb مكان الـ assert اللي فشل، و [[p x]] طبع القيمة الحقيقية، و [[pp locals()]] طبع كل المتغيرات منظمة، و [[q]] قفل pytest.` },
            { lvl: 'تحدي', t: R`**قارن:** [[python -m pdb -h]] في Python 3.14 وفي [[python:3.12-slim]]. إيه الجديد؟`, done: R`3.14 فيه [[-p pid]]: تتصل بـ debugger على بروسيس Python **شغال فعلًا** بالـ PID بتاعه، و 3.12 مفيهوش. وكتبت إمتى ده يفيدك (سكربت معلّق ومش عايز تقفله).` },
          ],
          deep: {
            why: "الـ traceback بيقولك السطر، بس مش بيقولك القيم: أنهي صف من ١٠ آلاف صف في الـ CSV كان بايظ؟ post-mortem بيوقّفك في اللحظة دي بالظبط، بكل المتغيرات زي ما هي.",
            how: R`[[python -m pdb script.py args]] بيوقف قبل أول سطر. و [[-c continue]] بيدّيله أمر [[c]] أول ما يفتح، فالبرنامج يمشي عادي، ولو حصل exception مش متمسك بيطبعه ويقولك [[Entering post mortem debugging]] ويفتح pdb عند السطر اللي رماه. من هناك [[p]] و [[w]] و [[u]] و [[d]] زي الدرس اللي فات. ([[c]] أو [[s]] بعدها بيعيد تشغيل البرنامج من الأول، و [[q]] يخرج.)

[[python -i script.py]]: بعد ما السكربت يخلص أو يقع، بيفتح Python REPL بكل المتغيرات العالمية. ولو وقع، اكتب [[import pdb; pdb.pm()]] يفتح post-mortem على آخر exception.

[[pytest --pdb]] بيفتح pdb عند أي فشل (assert أو exception) جوه الاختبار نفسه، و [[-x]] معاه عشان يقف عند أول واحد بدل ما يفتح pdb لكل فشل. [[--trace]] بيوقف في أول كل اختبار مختار، كأنك حاطط breakpoint() في أوله.

[[PYTHONBREAKPOINT=0]] بيعطّل الـ breakpoint() اللي في الكود للتشغيل ده، مفيد لو نسيت واحد وعايز تشغّل بسرعة.

وفي كود: [[pdb.post_mortem(exc.__traceback__)]] جوه except بيفتح pdb على exception مسكته. ومن Python 3.14 فيه [[python -m pdb -p PID]] يتصل ببرنامج شغال فعلًا (لسه جديد، اتأكد من نسختك).`,
            when: "سكربت أو job وقع وعايز تعرف ليه في دقيقة. واختبار بيفشل ورسالة الـ assert مش كفاية.",
            mistakes: R`[[--pdb]] في CI أو مع [[-n auto]] (pytest-xdist): مفيش ترمنال تفاعلي، فبيعلّق أو يتجاهل. و [[c]] بعد post-mortem وتستغرب إن البرنامج بدأ من الأول. وتصلّح بإنك تحط try/except بيبلع الخطأ ويكمّل بهدوء: الأحسن تقول الصف البايظ فين وتقرر (تتخطاه وتسجّله، أو توقف).`
          },
          teach: R`## الفكرة: البرنامج وقع؟ ادخل جواه في لحظة الوقوع

في الدرس اللي فات كنت عارف تحط [[breakpoint()]] فين. هنا مش عارف: البرنامج بيقع بـ exception، وعايز تشوف المتغيرات في السطر اللي وقع فيه بالظبط. ده اسمه **post-mortem** (يعني «بعد الوفاة»: بتفحص البرنامج بعد ما وقع). المثال ٥ أوامر، كل واحد طريقة.

جربناهم على سكربت من «جرّب» على ويندوز (Python 3.14) وعلى لينكس ([[python:3.13-slim]]):

~~~python seed.py
import csv, sys
def parse(row):
    return {"name": row[0], "price": int(row[1])}
with open(sys.argv[1], newline="", encoding="utf-8") as f:
    rows = [parse(r) for r in csv.reader(f)]
print(len(rows), "rows")
~~~

و [[data.csv]] فيه ٣ سطور: [[pen,5]] و [[book,12]] و [[cup,ten]]. [[csv.reader]] بيدّي كل سطر لستة نصوص، و [[int("ten")]] هيقع.

التشغيل العادي:

~~~text الناتج (ويندوز، مختصر)
  File "...\seed.py", line 5, in <module>
    rows = [parse(r) for r in csv.reader(f)]
  File "...\seed.py", line 3, in parse
    return {"name": row[0], "price": int(row[1])}
ValueError: invalid literal for int() with base 10: 'ten'
~~~

بيقولك السطر، بس مش بيقولك **أنهي صف**. مع ٣ صفوف سهلة، مع ١٠ آلاف لأ.

---

## ١. [[python -m pdb -c continue seed.py data.csv]]

من برة لجوه:

| الحتة | معناها |
|---|---|
| [[python -m pdb]] | شغّل موديول [[pdb]] كبرنامج (زي [[-m pytest]]) |
| [[-c continue]] | أول أمر يتنفذ أول ما pdb يفتح: [[continue]] |
| [[seed.py data.csv]] | السكربت والـ arguments بتاعته، زي ما كنت هتشغّله |

من غير [[-c continue]] pdb بيقف قبل أول سطر ويستناك. معاه البرنامج يمشي عادي، ولو حصل exception محدش مسكه:

~~~text الناتج (لينكس)
Uncaught exception. Entering post mortem debugging
Running 'cont' or 'step' will restart the program
> /w/seed.py(3)parse()
-> return {"name": row[0], "price": int(row[1])}
(Pdb)
~~~

pdb فتح **جوه [[parse]]** عند السطر اللي رمى. ودلوقتي:

~~~text p row
(Pdb) ['cup', 'ten']
~~~

لقينا الصف البايظ. و [[w]] (where) بيطبع الـ stack، يعني سلسلة مين نادى مين، من الأقدم للأحدث:

~~~text w (لينكس، مختصر)
  /usr/local/lib/python3.13/pdb.py(2524)main()
  /usr/local/lib/python3.13/bdb.py(680)run()
  <string>(1)<module>()
  /w/seed.py(5)<module>()
-> rows = [parse(r) for r in csv.reader(f)]
> /w/seed.py(3)parse()
-> return {"name": row[0], "price": int(row[1])}
~~~

أول سطور دي pdb نفسه وهو بيشغّل السكربت، تجاهلها. بعدها [[seed.py]] سطر 5 (الـ list comprehension) نادى [[parse]] سطر 3. و [[>]] عند الـ frame اللي انت فيه. [[u]] (up) بيطلعك للـ frame اللي نادى، تشوف متغيراته.

> «Running 'cont' or 'step' will restart the program»: لو كتبت [[c]] هنا البرنامج **يبدأ من الأول**. [[q]] بيخرج.

وعلى ويندوز نفس الناتج بالظبط، بمسارات ويندوز.

---

## ٢. [[pytest -x --pdb]]

[[--pdb]]: أي اختبار يقع، افتح pdb جواه في لحظة الوقوع. و [[-x]] عشان يقف عند أول واحد بدل ما يفتح pdb لكل فشل. جربناه على اختبارات درس parametrize (والحالة [[lowercase-coupon]] لسه واقعة):

~~~text الناتج (لينكس)
>>>>>>>>>>>>>>>>>> PDB post_mortem (IO-capturing turned off) >>>>>>>>>>>>>>>>>>>
> /w/pr/tests/test_pricing.py(13)test_final_price()
-> assert final_price(price, coupon) == expected
(Pdb) 'save10'
(Pdb) 200
~~~

كتبنا [[p coupon]] ثم [[p final_price(price, coupon)]]: تقدر تنادي الدالة نفسها بالقيم دي وتجرّب. و «IO-capturing turned off» يعني pytest بطّل يمسك الـ print عشان تشوف شغلك. وبعد [[q]]:

~~~text الناتج
!!!!!!!!!!!!!!!!!!! _pytest.outcomes.Exit: Quitting debugger !!!!!!!!!!!!!!!!!!!
========================= 1 failed, 3 passed in 0.22s ==========================
~~~

---

## ٣. [[pytest --trace tests/test_pricing.py::test_negative_price_rejected]]

[[--trace]] بيوقف في **أول** كل اختبار مختار، قبل ما يقع أو يعدّي. كأنك حاطط [[breakpoint()]] في أوله:

~~~text الناتج (لينكس)
>>>>>>>>>>>>>>>>>>>> PDB runcall (IO-capturing turned off) >>>>>>>>>>>>>>>>>>>>>
> /w/pr/tests/test_pricing.py(16)test_negative_price_rejected()
-> with pytest.raises(ValueError, match="negative"):
(Pdb) -1
~~~

[[p price]] طبع [[-1]]: أول صف في الجدول. ولما كتبنا [[c]] الاختبار ده عدّى ([[.]]) ووقف تاني في أول الصف التاني ([[-100]])، لأن كل صف اختبار لوحده.

---

## ٤. [[python -i seed.py data.csv]]

[[-i]] (interactive): بعد ما السكربت يخلص **أو يقع**، افتح Python REPL ([[>>>]]) بدل ما تخرج. كل المتغيرات العالمية موجودة. وجواه:

~~~python
import pdb; pdb.pm()
~~~

[[pdb.pm()]] (post-mortem) بيفتح pdb على آخر exception حصل. جربناه على ويندوز:

~~~text الناتج (ويندوز)
ValueError: invalid literal for int() with base 10: 'ten'
>>> > c:\users\ali\...\pm\seed.py(3)parse()
-> return {"name": row[0], "price": int(row[1])}
(Pdb)
~~~

ولاحظ: [[print("rows" in dir())]] في الـ REPL طبع [[False]]. المتغير [[rows]] عمره ما اتعمل، لأن الـ comprehension وقع قبل ما يخلص ويتحط فيه.

---

## ٥. [[PYTHONBREAKPOINT=0 python seed.py data.csv]]

[[VAR=value command]] في bash بيحط متغير بيئة للأمر ده بس. و [[PYTHONBREAKPOINT=0]] بيخلي كل [[breakpoint()]] في الكود متعملش حاجة. جربناه على [[average.py]] بتاع الدرس اللي فات: طبع [[16.666666666666668]] على طول من غير ما يقف. وفي PowerShell: [[$env:PYTHONBREAKPOINT = "0"]] قبل الأمر (وبيفضل للجلسة دي لحد ما تقفلها).

---

## ٦. الـ solCode

- [[enumerate(csv.reader(f), start=1)]]: بيدّي كل صف ومعاه رقمه، من 1 مش 0، عشان يطابق رقم السطر في الملف.
- [[try:]] ... [[except (ValueError, IndexError) as e:]]: امسك النوعين ([[IndexError]] لو الصف ناقص عمود).
- [[raise ValueError(f"line {line}: bad row {row!r}") from e]]: ارمي خطأ جديد برسالة مفيدة. [[!r]] بيطبع القيمة بشكل [[repr]] (بعلامات التنصيص). و [[from e]] بيربطه بالخطأ الأصلي، فالـ traceback يوري الاتنين.

~~~text الناتج (لينكس)
ValueError: line 3: bad row ['cup', 'ten']
~~~

ومع ملف سليم طبع [[2 rows]].

---

## الخلاصة

| الأمر | امتى |
|---|---|
| [[python -m pdb -c continue script.py]] | سكربت بيقع وعايز تبص جواه |
| [[pytest -x --pdb]] | اختبار بيقع والرسالة مش كفاية |
| [[pytest --trace path::test]] | عايز تمشي في اختبار من أوله |
| [[python -i script.py]] ثم [[pdb.pm()]] | وقع خلاص، وعايز REPL والـ debugger |
| [[PYTHONBREAKPOINT=0]] | شغّل من غير ما يقف عند أي breakpoint() |

- في post-mortem: [[p]] و [[w]] و [[u]] و [[d]]، و [[q]] للخروج. [[c]] بيعيد التشغيل من الأول.
- بعد ما تلاقي السبب: خلّي رسالة الخطأ نفسها تقول الصف والسطر.`,
          lines: [
            R`[[python -m pdb]] بيشغّل السكربت تحت الـ debugger، و [[-c continue]] بيقوله يكمّل على طول بدل ما يقف قبل أول سطر. البرنامج يمشي عادي، ولو وقع بـ exception محدش مسكه، pdb بيفتح في السطر اللي رماه بالظبط، فتكتب [[p row]] تشوف الصف البايظ. خلي بالك: [[c]] بعدها بيعيد البرنامج من الأول، و [[q]] بيخرج.`,
            R`[[--pdb]] بيفتح pdb جوه أي اختبار يفشل في لحظة الفشل، فتطبع القيم أو تنادي الدالة نفسها وتجرّب. و [[-x]] بيوقف التشغيل عند أول فشل، عشان pdb ميفتحش لكل اختبار واقع ورا بعض. ومتستخدموش في CI: مفيش حد يكتب أوامر.`,
            R`[[--trace]] بيوقف في **أول** الاختبار ده قبل ما يقع أو يعدّي، كأنك حاطط [[breakpoint()]] في أوله، وبعدين تمشي بـ [[n]]. والمسار بعد [[::]] بيختار اختبار واحد بس، ولو الاختبار parametrize هيقف في أول كل صف لوحده.`,
            R`[[-i]] (interactive): بعد ما السكربت يخلص أو يقع، Python بيفتح REPL بدل ما يخرج، وكل المتغيرات العالمية موجودة. ولو وقع، اكتب [[import pdb; pdb.pm()]] يفتح الـ debugger على آخر exception، فيبقى معاك الـ REPL والـ debugger الاتنين.`,
            R`[[PYTHONBREAKPOINT=0]] متغير بيئة بيخلي كل [[breakpoint()]] في الكود متعملش حاجة للتشغيل ده بس، فالبرنامج يكمّل من غير ما يقف. الصيغة [[VAR=value command]] دي بتاعة bash؛ في PowerShell اكتب [[$env:PYTHONBREAKPOINT = "0"]] الأول وبعدين الأمر.`,
          ],
          sol: R`التشغيل العادي بيقع بـ [[ValueError: invalid literal for int() with base 10: 'ten']] وسطر [[int(row[1])]]، من غير ما يقولك أنهي صف.

بـ pdb: بيطبع نفس الـ traceback وبعده [[Uncaught exception. Entering post mortem debugging]] و [[> seed.py(3)parse()]]. [[p row]] بيطبع [[['cup', 'ten'] ]]، و [[w]] بيوريك الـ stack: الـ module (سطر الـ list comprehension) نادى parse. (من Python 3.12 الـ comprehension مبقاش ليه frame لوحده في الـ stack.)

التصليح: [[enumerate(..., start=1)]] عشان رقم السطر، وتمسك [[ValueError]] وترمي رسالة واضحة فيها السطر والقيمة (أو تسجّل الصف وتكمّل لو ده المطلوب). من غير ما تبلع الخطأ بصمت.`,
          solCode: R`import csv
import sys

def parse(row: list[str], line: int) -> dict:
    try:
        return {"name": row[0], "price": int(row[1])}
    except (ValueError, IndexError) as e:
        raise ValueError(f"line {line}: bad row {row!r}") from e

with open(sys.argv[1], newline="", encoding="utf-8") as f:
    rows = [parse(r, n) for n, r in enumerate(csv.reader(f), start=1)]
print(len(rows), "rows")
# ValueError: line 3: bad row ['cup', 'ten']`
        },
        {
          cmd: "debugpy و launch.json",
          title: "breakpoints في VS Code لـ FastAPI والاختبارات و Docker",
          desc: R`[[debugpy]] هو الـ debugger اللي VS Code بيستخدمه لـ Python (من خلال إضافة Python Debugger). بتحط نقطة حمرا جنب السطر (F9)، وتشغّل من Run and Debug (F5)، والبرنامج يقف هناك وتشوف Variables و Call Stack و Watch.

[[.vscode/launch.json]] بيحدد إزاي يشغّل: uvicorn كـ module، أو pytest على الملف المفتوح، أو يتصل (attach) بـ debugpy شغال جوه container.`,
          example: R`{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "FastAPI",
      "type": "debugpy",
      "request": "launch",
      "module": "uvicorn",
      "args": ["app.main:app", "--reload", "--port", "8000"],
      "justMyCode": true
    },
    {
      "name": "pytest: this file",
      "type": "debugpy",
      "request": "launch",
      "module": "pytest",
      "args": ["$__{file}", "-x", "-q"]
    },
    {
      "name": "Attach to Docker",
      "type": "debugpy",
      "request": "attach",
      "connect": { "host": "localhost", "port": 5678 },
      "pathMappings": [{ "localRoot": "$__{workspaceFolder}", "remoteRoot": "/app" }]
    }
  ]
}`,
          try: R`حط الملف في [[.vscode/launch.json]]، واختار الـ interpreter بتاع الـ venv (Ctrl+Shift+P ثم Python: Select Interpreter). حط breakpoint في [[create_item]] وشغّل «FastAPI» بـ F5، وابعت POST من [[/docs]]. الـ request هيفضل مستني: بص على [[item]] في Variables واضغط F10 كذا مرة. وبعدين شغّل «pytest: this file» وانت فاتح ملف اختبار فيه breakpoint.`,
          flag: "script",
          practice: [
            { lvl: 'سريع', t: R`**دوّر بنفسك:** سطّب [[debugpy==1.8.11]] في venv وشغّل [[python -m debugpy --help]]. إيه الفرق بين [[--listen]] و [[--connect]]، و [[--wait-for-client]] بتعمل إيه؟`, done: R`[[--listen]] البرنامج بيستنى VS Code يتصل بيه (attach)، و [[--connect]] البرنامج هو اللي بيتصل بـ VS Code مستني، و [[--wait-for-client]] بيخلّي البرنامج ميبدأش لحد ما الـ debugger يتصل، عشان متفوّتش breakpoint في أول سطور.` },
            { lvl: 'سريع', t: R`**اقرا:** على Python 3.14 [[python -m debugpy --help]] طبع قبل الـ usage تحذير فيه [[frozen modules]]. اقراه واعرف معناه.`, done: R`التحذير بيقول إن Python بيحمّل موديولات المكتبة القياسية frozen فممكن الـ breakpoints جواها متشتغلش، والحل [[-Xfrozen_modules=off]]، أو [[PYDEVD_DISABLE_FILE_VALIDATION=1]] تخفي الرسالة. وكتبت إن ده مش مشكلة لكودك انت.` },
            { lvl: 'تطبيق', t: R`**ابني:** config اسمه «script with args» في [[launch.json]] بيشغّل [[$__{file}]] بـ [[args]] فيها [[data.csv]] و [[--dry-run]]، و [[env]] فيه [[APP_DEBUG=1]]، و [[cwd]] بفولدر المشروع.`, done: R`F5 على [[seed.py]] بيشغّله بالـ arguments دي، و [[sys.argv]] و [[os.environ["APP_DEBUG"]]] ظاهرين في Variables، وبيقف عند الـ breakpoint.` },
            { lvl: 'تطبيق', t: R`**صلّح الكود البايظ:** حطيت breakpoint جوه كود مكتبة في [[site-packages]] ومش بيقف عنده. ليه؟`, done: R`لأن [[justMyCode: true]] بيتجاهل أي كود مش بتاعك، وغيّرته لـ [[false]] في config منفصل للـ debugging العميق، والـ breakpoint بقى يشتغل.` },
            { lvl: 'تحدي', t: R`**اشرحها:** في الـ compose شغّلت [[python -m debugpy --listen 0.0.0.0:5678 ...]] و [[ports: "5678:5678"]]. اكتب ٣ سطور لزميل: ليه [[0.0.0.0]] جوه الكونتينر، و [[pathMappings]] بتعمل إيه، وليه البورت ده ممنوع يتفتح على سيرفر.`, done: R`كتبت إن [[0.0.0.0]] عشان VS Code من بره الكونتينر يوصل، و [[pathMappings]] بيربط [[/app]] جوه بالفولدر عندك عشان الـ breakpoints تتطابق، وإن أي حد يوصل لبورت debugpy يقدر يشغّل كود على السيرفر، فيتربط على [[127.0.0.1:5678:5678]] بس وعلى جهازك بس.` },
          ],
          deep: {
            why: "pdb في الترمنال كويس، بس لما تبقى الدوال كتير والـ objects كبيرة، إنك تشوف كل المتغيرات مفتوحة قدامك وتدوس على أي frame في الـ stack أسرع بكتير. والأهم: التطبيق جوه Docker مفيهوش ترمنال تكتب فيه لـ pdb، و debugpy بيخليك تتصل بيه من VS Code.",
            how: R`[[type: "debugpy"]] هو النوع الحالي (الإعدادات القديمة كانت [["python"]] وبقى deprecated). [[request: "launch"]] يعني VS Code هو اللي يشغّل البرنامج، و [[module]] زي [[python -m uvicorn]]. و [[args]] بيتبعتوا بعده. وبيستخدم الـ interpreter اللي اخترته، فلازم يبقى بتاع الـ venv.

[[--reload]] بيشغّل السيرفر في subprocess، و debugpy بيتصل بالـ subprocesses لوحده، فالـ breakpoints شغالة حتى بعد reload. الإعداد اسمه [[subProcess]]، وافتراضيه في كود debugpy نفسه true (صفحة VS Code مكتوب فيها false، بس الكود هو اللي بيتنفّذ). لو حصل ومبقتش بتقف بعد reload، حط [["subProcess": true]] صريحة.

[[justMyCode: true]] (الافتراضي) بيخلي F11 مبيدخلش جوه كود FastAPI و Starlette، وبيوقف بس على breakpoints في كودك. خليه false لو عايز تفهم المكتبة من جوه.

[[$__{file}]] الملف المفتوح دلوقتي، و [[$__{workspaceFolder}]] فولدر المشروع. وتقدر تضيف [["env": {"APP_DEBUG": "1"}]] أو [["envFile": "$__{workspaceFolder}/.env"]]. (وتبويب Testing في VS Code فيه زرار Debug Test جنب كل اختبار من غير launch.json أصلًا.)

Docker: التطبيق جوه container بيشتغل بـ [[python -m debugpy --listen 0.0.0.0:5678 -m uvicorn app.main:app --host 0.0.0.0 --port 8080]]، والبورت [[127.0.0.1:5678:5678]] في compose. [[--wait-for-client]] يخليه ميبدأش لحد ما تتصل (لو محتاج توقف على كود الـ startup). و [[request: "attach"]] بيتصل بيه. [[pathMappings]] بيقول إن [[/app]] جوه الـ container هو فولدر المشروع عندك، وإلا الـ breakpoints مش هتقف لأن المسارات مختلفة.`,
            when: "bug في FastAPI بيعدّي على كذا dependency ودالة. وأي تطبيق جوه Docker أو على سيرفر تاني (عن طريق SSH tunnel). وأول مرة تقرا كود مشروع وعايز تمشي ورا request من أوله لآخره.",
            mistakes: R`[[--listen 0.0.0.0:5678]] والبورت منشور على [[0.0.0.0]] في compose أو على سيرفر: أي حد يوصل للبورت ده يقدر ينفّذ كود على التطبيق. خليه [[127.0.0.1:5678:5678]] وللسيرفر استخدم SSH tunnel، ومتسيبوش في إعدادات الإنتاج أبدًا. و pathMappings غلط أو ناقص: VS Code يقول متصل والـ breakpoints رمادي ومبتقفش. والـ interpreter مش بتاع الـ venv فيطلع [[No module named uvicorn]].`
          },
          teach: R`## الفكرة: ملف بيقول لـ VS Code «شغّل البرنامج ده كده، ووقّف عند النقط الحمرا»

[[launch.json]] ملف JSON جوه فولدر [[.vscode]] في المشروع. كل عنصر في [[configurations]] طريقة تشغيل بتظهر في قايمة Run and Debug، تختارها وتدوس F5. و [[debugpy]] هو الـ debugger اللي VS Code بيستخدمه لـ Python (بييجي مع إضافة Python Debugger).

اللي جربناه هنا: الملف JSON سليم (قريناه بـ [[JSON.parse]] وطلعت الـ ٣ configurations)، وأمر debugpy اللي بيشغّل uvicorn على ويندوز ولينكس. الشاشات والـ F5 و F10 من توثيق VS Code، ماتجربتش هنا لأن مفيش VS Code في البيئة دي.

---

## ١. الهيكل

### [[{]] و [["version": "0.2.0"]]

نسخة صيغة الملف. ثابتة كده، VS Code بيحطها لوحده لو عملت الملف من Run and Debug.

### [["configurations": [ ... ] ]]

لستة (القوسين المربعين)، كل عنصر فيها object بين [[{ }]] = طريقة تشغيل.

---

## ٢. الأولى: «FastAPI»

| الخانة | القيمة | معناها |
|---|---|---|
| [["name"]] | [["FastAPI"]] | الاسم اللي هتختاره من القايمة |
| [["type"]] | [["debugpy"]] | استخدم debugger بتاع Python (القديم كان [["python"]]) |
| [["request"]] | [["launch"]] | VS Code هو اللي يشغّل البرنامج |
| [["module"]] | [["uvicorn"]] | زي [[python -m uvicorn]] |
| [["args"]] | [[["app.main:app", "--reload", "--port", "8000"] ]] | اللي بيتكتب بعده |
| [["justMyCode"]] | [[true]] | وقّف في كودك بس، مش جوه FastAPI و Starlette |

يعني لما تدوس F5 كأنك كتبت:

~~~bash
python -m uvicorn app.main:app --reload --port 8000
~~~

بس تحت عين الـ debugger. كل argument عنصر لوحده في [[args]]: [["--port", "8000"]] مش [["--port 8000"]].

و [[python]] هنا هو الـ interpreter اللي اخترته في VS Code (Ctrl+Shift+P ثم Python: Select Interpreter)، فلازم يبقى بتاع الـ venv، وإلا [[No module named uvicorn]].

---

## ٣. التانية: «pytest: this file»

نفس الفكرة بـ [["module": "pytest"]]، و [["args": ["$__{file}", "-x", "-q"] ]].

[[$__{file}]] متغير بتاع VS Code: مسار الملف المفتوح قدامك دلوقتي. فلو فاتح [[tests/test_items.py]] ودست F5، كأنك كتبت [[python -m pytest tests/test_items.py -x -q]]. و [[-x]] و [[-q]] من درس pytest.

---

## ٤. التالتة: «Attach to Docker»

### [["request": "attach"]]

بدل ما VS Code يشغّل البرنامج، **يتصل** ببرنامج شغال فعلًا فيه debugpy مستني.

### [["connect": { "host": "localhost", "port": 5678 }]]

يتصل فين: البورت 5678 على جهازك، واللي Docker بيوصّله للـ container.

### [["pathMappings": [{ "localRoot": "$__{workspaceFolder}", "remoteRoot": "/app" }]]]

[[$__{workspaceFolder}]] فولدر المشروع اللي فاتحه في VS Code. والسطر بيقول: الملف اللي عندي في [[C:\Users\ali\proj\app\main.py]] هو نفسه [[/app/app/main.py]] جوه الـ container. من غيره، VS Code يحط النقطة على مسار ويندوز، و debugpy جوه الـ container ميعرفش المسار ده، فمبيقفش.

---

## ٥. الطرف التاني: debugpy جوه الـ container

الـ attach محتاج حد سامع. ده الأمر اللي في الحل:

~~~bash
python -m debugpy --listen 0.0.0.0:5678 -m uvicorn app.main:app --host 0.0.0.0 --port 8080
~~~

| الحتة | معناها |
|---|---|
| [[python -m debugpy]] | شغّل debugpy كبرنامج، وهو اللي هيشغّل التطبيق جواه |
| [[--listen 0.0.0.0:5678]] | استنى VS Code يتصل على البورت ده. [[0.0.0.0]] = من أي عنوان (لازم جوه container عشان Docker يوصل له) |
| [[-m uvicorn ...]] | وبعدها شغّل البرنامج ده جوه الـ debugger |

جربناه على لينكس ([[python:3.13-slim]]، debugpy 1.8.22): السيرفر رد [[{"ok":true}]] على 8080، والبورتين 5678 و 8080 مفتوحين. واللوج:

~~~text الناتج
0.00s - Debugger warning: It seems that frozen modules are being used, which may
0.00s - make the debugger miss breakpoints. Please pass -Xfrozen_modules=off
0.00s - to python to disable frozen modules.
0.00s - Note: Debugging will proceed. Set PYDEVD_DISABLE_FILE_VALIDATION=1 to disable this validation.
INFO:     Started server process [373]
INFO:     Uvicorn running on http://0.0.0.0:8080 (Press CTRL+C to quit)
~~~

التحذير عن «frozen modules»: Python بيحمّل شوية موديولات أساسية متجهزة مسبقًا لسرعة البداية، والـ debugger بيقولك ممكن ميقفش جوهم. بيخص كود Python نفسه مش كودك، فعادي.

وعلى ويندوز جربناه بـ [[--listen 127.0.0.1:5688]] (جهازك بس، مفيش container): نفس التحذير، والسيرفر رد، و [[Get-NetTCPConnection]] ورّى البورتين سامعين على [[127.0.0.1]].

### [[--wait-for-client]]

جربنا نضيفه: السيرفر **ما بدأش**، و [[curl]] رجع [[rc=7]] (يعني مقدرش يتصل خالص)، لحد ما debugger يتصل. مفيد لو عايز توقف على كود الـ startup.

---

## ٦. الـ compose في الحل

| السطر | ليه |
|---|---|
| [[command: ["python", "-m", "debugpy", ...]]] | بيبدّل أمر التشغيل بتاع الصورة بأمر debugpy |
| [[ports: - "127.0.0.1:5678:5678"]] | بورت الـ debugger منشور على جهازك بس |
| [[volumes: - ./:/app]] | الكود اللي عندك هو اللي جوه الـ container، فالـ pathMappings تطابق |

و [[127.0.0.1]] في الـ ports مهم جدًا: debugpy بيسمح لأي حد متصل إنه ينفّذ كود. لو اتنشر على [[0.0.0.0]] أي حد على الشبكة يقدر.

---

## الخلاصة

| الخانة | معناها |
|---|---|
| [["type": "debugpy"]] | debugger بتاع Python |
| [["request": "launch"]] | VS Code يشغّل البرنامج |
| [["request": "attach"]] | VS Code يتصل ببرنامج شغال |
| [["module"]] + [["args"]] | زي ما تكتب [[python -m module args...]] في الترمنال بالظبط |
| [["justMyCode": true]] | وقّف في كودك بس |
| [[$__{file}]] و [[$__{workspaceFolder}]] | الملف المفتوح، وفولدر المشروع |
| [["pathMappings"]] | مسار عندك = مسار جوه الـ container |

- الـ interpreter في VS Code لازم يبقى بتاع الـ venv.
- debugpy على بورت منشور على [[127.0.0.1]] بس، وللتطوير بس.`,
          lines: [
            R`بداية الملف: كله object واحد بين قوسين معوجين. VS Code بيقراه من [[.vscode/launch.json]] جوه فولدر المشروع.`,
            R`نسخة صيغة الملف نفسه، مش نسخة Python ولا مشروعك. قيمتها ثابتة [["0.2.0"]]، و VS Code بيحطها لوحده لو عملت الملف من Run and Debug.`,
            R`لستة طرق التشغيل. كل object جواها بيظهر اختيار في قايمة Run and Debug، تختاره وتدوس F5. هنا فيه تلاتة: السيرفر، والاختبارات، والاتصال بـ Docker.`,
            R`أول طريقة تشغيل: السيرفر.`,
            R`الاسم اللي هيظهر في قايمة Run and Debug عشان تختار منها. اكتبه واضح، لأن مع الوقت القايمة بتكبر.`,
            R`نوع الـ debugger: [["debugpy"]] هو بتاع Python، وبييجي مع إضافة Python Debugger في VS Code. الإعدادات القديمة كانت بتكتب [["python"]] وده بقى deprecated.`,
            R`[["launch"]] يعني VS Code هو اللي بيشغّل البرنامج من الأول تحت الـ debugger، بعكس [["attach"]] اللي بيتصل ببرنامج شغال أصلًا (هتشوفها في التالتة).`,
            R`شغّل [[uvicorn]] كـ module، يعني زي [[python -m uvicorn]] بالظبط. و [[python]] هنا هو الـ interpreter اللي اخترته في VS Code، فلازم يبقى بتاع الـ venv وإلا يطلع [[No module named uvicorn]].`,
            R`الـ arguments اللي بتتكتب بعد [[uvicorn]]: مكان التطبيق [[app.main:app]]، و [[--reload]] يعيد التشغيل لما تحفظ، والبورت. كل كلمة عنصر لوحده: [["--port", "8000"]] مش [["--port 8000"]]، وإلا uvicorn هيستلمها argument واحد غلط.`,
            R`وقّف بس على الـ breakpoints في كودك، ومتدخلش جوه كود FastAPI و Starlette لما تدوس F11. ده الافتراضي أصلًا وكتابته توضيح؛ خليه [[false]] لو عايز تفهم المكتبة من جوه.`,
            R`نهاية أول طريقة تشغيل، والفاصلة لأن بعدها عنصر تاني في اللستة.`,
            R`تاني طريقة تشغيل: الاختبارات.`,
            R`اسم بيوضح إنها بتشغّل pytest على الملف المفتوح قدامك بس، مش كل الاختبارات.`,
            R`نفس الـ debugger بتاع Python: أي برنامج Python بيتشغّل بيه، سواء سيرفر أو اختبارات.`,
            R`VS Code هو اللي يشغّل pytest من الأول، فالـ breakpoints في الاختبار أو في الكود اللي بيناديه هتقف.`,
            R`زي [[python -m pytest]]. تشغيله كـ module من الـ interpreter بتاع الـ venv بيضمن إن pytest والمكتبات جايين من نفس البيئة.`,
            R`[[$__{file}]] متغير بتاع VS Code: مسار الملف المفتوح دلوقتي، فـ F5 وانت فاتح ملف اختبار بيشغّله هو بس. و [[-x]] يوقف عند أول فشل، و [[-q]] يقلّل الكلام في الناتج.`,
            R`نهاية التانية.`,
            R`تالت طريقة تشغيل: الاتصال بتطبيق جوه Docker.`,
            R`اسمها في القايمة. دي مختلفة عن اللي قبلها: مش بتشغّل حاجة، بتتصل بحاجة شغالة.`,
            R`نفس debugpy. والطرف التاني جوه الـ container لازم يكون شغال بـ debugpy برضه عشان يفهموا بعض.`,
            R`[["attach"]] يعني اتصل ببرنامج شغال بالفعل بدل ما تشغّله. التطبيق جوه الـ container متشغّل بـ [[python -m debugpy --listen 0.0.0.0:5678 ...]] ومستني حد يتصل.`,
            R`يتصل فين: البورت 5678 على جهازك، و Docker بيوصّله للـ container. انشره في compose على [[127.0.0.1:5678:5678]] بس، لأن أي حد يوصل لبورت debugpy يقدر ينفّذ كود على التطبيق.`,
            R`بيقول إن فولدر المشروع عندك ([[$__{workspaceFolder}]]) هو نفسه [[/app]] جوه الـ container. من غيره VS Code يبعت مسارات جهازك اللي الـ container ميعرفهاش، فيقول متصل والـ breakpoints تفضل رمادي ومبتقفش.`,
            R`نهاية التالتة، ومن غير فاصلة لأنها آخر عنصر في اللستة.`,
            R`نهاية لستة [[configurations]].`,
            R`نهاية الـ object الأساسي، يعني نهاية الملف.`,
          ],
          sol: R`الجزء بتاع VS Code (الشاشات والـ F5 و F10) من توثيق VS Code، ماجربتهوش هنا. اللي جربته: [[python -m debugpy --listen 0.0.0.0:5678 -m uvicorn app.main:app --host 0.0.0.0 --port 8080]] شغّل التطبيق عادي ورد على [[/health]]، وطبع تحذير [[Debugger warning: It seems that frozen modules are being used]].

المتوقع: لما تبعت POST من [[/docs]]، VS Code بيقف على السطر وبيعلّمه أصفر، وصفحة الـ docs تفضل «Loading» لحد ما تكمّل (F5). في Variables هتلاقي [[item]] من نوع [[Item]] بالقيم اللي بعتها، و [[store]]. و F10 بيمشي سطر سطر، و Call Stack بيوريك كود Starlette و FastAPI اللي نادى الدالة (باهت لأن justMyCode).

مع «pytest: this file» الـ breakpoint جوه الاختبار أو جوه الكود اللي الاختبار بيناديه بيقف بنفس الشكل.

لو الـ breakpoint رمادي ومبيقفش: الـ interpreter مش بتاع الـ venv، أو الملف اللي حاطط فيه النقطة مش هو اللي بيتنفذ. ولـ Docker الغلطة المعتادة pathMappings. وتحذير [[frozen modules]] اللي ممكن يطلع في الترمنال مش مشكلة في الغالب.

الحل تحت: الـ compose اللي بيشغّل التطبيق بـ debugpy للتطوير بس، ويتصل بيه «Attach to Docker».`,
          solCode: R`# compose.debug.yaml (للتطوير بس)
# docker compose -f compose.yaml -f compose.debug.yaml up
services:
  app:
# debugpy لازم يبقى متسطّب في الصورة (requirements-dev.txt مثلًا)
    command: ["python", "-m", "debugpy", "--listen", "0.0.0.0:5678",
              "-m", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8080", "--reload"]
    ports:
      - "127.0.0.1:5678:5678"
    volumes:
      - ./:/app`
        },
        {
          cmd: "مسار ويندوز في string عادي",
          title: "مسار ويندوز جوه string عادي في Python: \\r و \\n و \\t بيبقوا حروف تحكم من غير أي error، والملف اللي اتكتب فيه «recovery» بقى «ecovery» على سطرين. الدليل الوحيد SyntaxWarning بيظهر مرة واحدة، وتلاقي الـ CR الوحيد في ملف CRLF",
          learn: R`تعرف إن [["D:\work\sketchapp\recovery\new_notes.txt"]] في Python بيبقى فيه [[\r]] (carriage return) و [[\n]] (سطر جديد) بجد، من غير error، وإن التحذير الوحيد ([[SyntaxWarning: "\w" is an invalid escape sequence]]) جاي من حرف **تاني** وبيظهر مرة واحدة بس (بعدها الـ [[.pyc]] بيتحفظ). تلاقي الضرر في الملف بـ [[cat -A]]، وتعرف ليه [[tr -cd '\r' | wc -c]] مبينفعش في ملف CRLF، وتدوّر على CR **مش وراه** LF (بـ [[grep -U]] في Git Bash، وبايثون على البايتات، و PowerShell). والحل: [[r"…"]] أو [[/]] أو [[pathlib]]، و [[-W error]] في الـ CI.`,
          out: R`[['D:\\work\\sketchapp\recovery\new_notes.txt' 38]] بدل ٤٠ حرف، و [[cat -A]]: [[Backups go to D:\work\sketchapp^Mecovery^M$]] وبعده [[ew_notes.txt^M$]]. [[tr]] بيعدّ [[5]] لملف فيه [[4]] سطور، و [[grep -c $'\r.']] في Git Bash = [[0]] ومع [[-U]] = [[1]]. و [[python3 -W error -m py_compile notes.py]] = [[exit=1]].`,
          desc: R`سكربت Python فيه مسار ويندوز مكتوب عادي: [[backup = "D:\work\sketchapp\recovery\new_notes.txt"]]، وبيكتبه في README. السكربت اشتغل، ومفيش error، وبعدين لقيت في الـ README على GitHub [[sketchappecovery]]، وكلمة اتقسمت على سطرين.
1. **العَرَض:** نص في الملف ناقص حروف ومكسور على سطرين، والسكربت مطلعش أي error.
2. **التضييق:** [[cat -A README.md]] بيبيّن الحروف المخفية: [[^M]] في نص السطر (CR) مكان الـ [[r]]. و [[repr(backup)]] في Python بيبيّن [[\r]] و [[\n]] جوه الـ string، وطوله ٣٨ مش ٤٠.
3. **السبب:** في string عادي، [[\r]] و [[\n]] و [[\t]] escapes صح، فبايثون بيحوّلهم لحروف تحكم **من غير ما يقول**. التحذير الوحيد كان عن [[\w]] (escape مش معروف، فبيتساب زي ما هو)، وظهر مرة واحدة.
4. **الحل:** [[r"D:\work\…"]] (raw string)، أو [["D:/work/…"]] (ويندوز فاهم [[/]])، أو [[pathlib]]. ولو بتعدّل بايتات: [[rb"…"]].
5. **التأكيد:** [[repr()]] فيه [[\\]] بس، وأداة الـ CR الوحيد بتطلّع لستة فاضية، و [[python3 -W error -m py_compile]] بيعدّي.`,
          example: R`python3 notes.py
cat -A README.md
tr -cd '\r' < README.md | wc -c
grep -n -U $'\r.' README.md
python3 find_cr.py README.md
python3 -W error -m py_compile notes.py`,
          lines: [
            R`السكربت اللي فيه المسار الغلط: بيطبع [[repr]] والطول، وبيكتب الـ README بنهايات سطور ويندوز (CRLF).`,
            R`[[cat -A]] بيبيّن كل حرف مخفي: [[^M]] = CR (byte 13)، و [[$]] = آخر السطر (LF). [[^M$]] في آخر كل سطر = CRLF طبيعي. [[^M]] **في النص** = المشكلة.`,
            R`الطريقة الغلط للعدّ: [[tr -cd '\r']] بيشيل كل حاجة غير CR، و [[wc -c]] بيعدّهم. في ملف CRLF كل سطر فيه CR، فالرقم = عدد السطور + اللي زيادة. مش هتفرّق.`,
            R`CR وراه أي حرف (مش آخر السطر): [[$'\r.']] = CR وبعده حرف. [[-n]] رقم السطر. [[-U]] ضروري في Git Bash: من غيره grep بتاع ويندوز بيشيل الـ CR قبل ما يدوّر، فبيرجع ولا حاجة.`,
            R`نفس الفكرة بـ Python على البايتات: [[rb"\r(?!\n)"]] = CR مش وراه LF، ويطبع الملف والسطر والبايت وحواليه.`,
            R`[[-W error]] بيحوّل أي warning لـ error. [[-m py_compile]] بيعمل compile للملف من غير ما يشغّله، فالـ [[SyntaxWarning]] بقى [[SyntaxError]] وكود خروج [[1]]. ده اللي يتحط في الـ CI.`,
          ],
          try: R`اكتب [[print(repr("D:\data\temp"))]] و [[print(len("D:\data\temp"))]]، وتوقّع قبل ما تشغّل. وبعدين اعمل [[settings.py]] فيه مسار زي ده واعمله import مرتين ورا بعض: التحذير ظهر كام مرة؟`,
          pre: [{ to: "python/python3 - <<'PY'", why: R`أول مرة شفنا [[\U]] و [[\t]] في مسار (التمرين الأخير هناك)` }, { to: "python/breakpoint()", why: R`[[repr()]] وانت بتفحص قيمة` }, { to: "files/LF و CRLF", why: R`[[^M]] و CRLF وإزاي تشوفهم` }],
          teach: R`## ١. المعمل: سكربت بيكتب مسار في README

~~~python notes.py
backup = "D:\work\sketchapp\recovery\new_notes.txt"
print(repr(backup), len(backup))
with open("README.md", "w", newline="\r\n") as f:
    f.write("# Sketch App\n")
    f.write(f"Backups go to {backup}\n")
    f.write("Run it from the project folder.\n")
~~~

(الملف بيتكتب CRLF بـ [[newline="\r\n"]]، زي ملف اتعمل أو اتعمله checkout على ويندوز.)

~~~text python3 notes.py   (Python 3.14)
/w/notes.py:1: SyntaxWarning: "\w" is an invalid escape sequence. Such sequences will not work in the future. Did you mean "\\w"? A raw string is also an option.
  backup = "D:\work\sketchapp\recovery\new_notes.txt"
'D:\\work\\sketchapp\recovery\new_notes.txt' 38
~~~

اقرا الـ [[repr]] حرف حرف:

| المكتوب | اللي بايثون عمله | ليه |
|---|---|---|
| [[\w]] و [[\s]] | [[\\w]] و [[\\s]]: backslash وحرف | مش escape معروف، فبيتساب زي ما هو، **و [[\w]] بس طلّع تحذير** (أول واحد في السطر) |
| [[\r]] | حرف CR واحد (byte 13) | escape معروف: carriage return |
| [[\n]] | حرف LF واحد (byte 10) | escape معروف: سطر جديد |

٤٠ حرف بقوا ٣٨: [[\r]] و [[\n]] كل واحد بقى حرف واحد. ومفيش ولا كلمة عن [[\r]] و [[\n]]: التحذير كان عن [[\w]]، ولو المسار كان [["D:\recovery\new"]] من غير أي حرف تاني، **مكانش فيه تحذير خالص**.

والمسار ده لو بدأ بـ [[C:\Users]] كان هيقع على طول، لأن [[\U]] escape لحرف Unicode وبعده لازم ٨ أرقام hex:

~~~text python3 users.py   (p = "C:\Users\dev\sketchapp")
  File "/w/users.py", line 1
    p = "C:\Users\dev\sketchapp"
        ^^^^^^^^^^^^^^^^^^^^^^^^
SyntaxError: (unicode error) 'unicodeescape' codec can't decode bytes in position 2-3: truncated \UXXXXXXXX escape
~~~

ده الحظ الحلو: بيقع. الحظ الوحش هو [[\r]] و [[\n]] و [[\t]] و [[\b]] و [[\f]] و [[\a]] و [[\v]] و [[\0]]: بيعدّوا ساكتين.

## ٢. التحذير بيظهر مرة واحدة بس

~~~python settings.py
BACKUP = "D:\work\sketchapp\recovery"
~~~

~~~text
$ python3 -c "import settings; print(repr(settings.BACKUP))"     # run 1
/w/settings.py:1: SyntaxWarning: "\w" is an invalid escape sequence. ...
'D:\\work\\sketchapp\recovery'
$ python3 -c "import settings; print(repr(settings.BACKUP))"     # run 2
'D:\\work\\sketchapp\recovery'
$ ls __pycache__
settings.cpython-314.pyc
~~~

التحذير بيطلع وقت الـ compile. أول import بيحفظ الناتج في [[__pycache__/*.pyc]]، والمرات الجاية بايثون بيقرا الـ [[.pyc]] ومبيعملش compile، فالتحذير مبيظهرش تاني. لو فاتك أول مرة (وسط ناتج كتير، أو في CI)، خلاص.

## ٣. الضرر في الملف: [[cat -A]]

~~~text cat -A README.md
# Sketch App^M$
Backups go to D:\work\sketchapp^Mecovery^M$
ew_notes.txt^M$
Run it from the project folder.^M$
~~~

- [[^M$]] آخر كل سطر = CRLF، طبيعي.
- [[sketchapp^Mecovery]]: الـ [[\r]] بقى CR **في نص السطر**. المحررات والمتصفح بيرجعوا لأول السطر عنده أو بيخفوه، فبتشوف [[sketchappecovery]].
- [[ew_notes.txt]] في سطر لوحده: الـ [[\n]] بقى سطر جديد بجد (والكتابة بـ [[newline="\r\n"]] خلّته CRLF كمان).

## ٤. تلاقي CR الوحيد في ملف كله CR

~~~text
$ tr -cd '\r' < README.md | wc -c
5
$ wc -l < README.md
4
~~~

٥ CR في ٤ سطور: ٤ نهايات سطور + ١ غلط. في ملف ١٠٠٠ سطر مش هتعرف هو فين. اللي محتاجه: CR **مش وراه** LF.

~~~text Ubuntu 24.04 (docker)
$ grep -c "$(printf '\r')." README.md
1
~~~

~~~text Git Bash على ويندوز
$ grep -c $'\r.' README.md
0
$ grep -c -U $'\r.' README.md
1
$ grep -n -U $'\r.' README.md | cat -A
2:Backups go to D:\work\sketchapp^Mecovery^M$
~~~

**فخ:** grep في Git Bash بيتعامل مع الـ CR بطريقة ويندوز (بيشيلها قبل ما يقارن)، فبيقول [[0]] وانت فاكر الملف سليم. [[-U]] ([[--binary]]، و [[grep --help]] بيقول «do not strip CR characters») بيخليه يشوف البايتات زي ما هي.

وبايثون على البايتات، نفس النتيجة على أي نظام:

~~~python find_cr.py
import re, sys
for name in sys.argv[1:]:
    data = open(name, "rb").read()
    for m in re.finditer(rb"\r(?!\n)", data):
        line = data.count(b"\n", 0, m.start()) + 1
        print(f"{name}:{line}: lone CR at byte {m.start()}: {data[max(0, m.start()-12):m.start()+12]!r}")
~~~

~~~text python3 find_cr.py README.md CLEAN.md
README.md:2: lone CR at byte 45: b'rk\\sketchapp\recovery\r\new'
~~~

- [[open(name, "rb")]]: بايتات، فمفيش أي تحويل لنهايات السطور.
- [[rb"\r(?!\n)"]]: الـ pattern نفسه [[rb]] (raw bytes): الـ [[\r]] هنا بيوصل لـ [[re]] كـ backslash و r، و [[re]] هو اللي بيفهمه CR. و [[(?!\n)]] = «مش وراه LF».
- [[CLEAN.md]] (CRLF سليم) مطلعش منه حاجة.

ومن PowerShell من غير Python:

~~~text pwsh
PS> $b = [IO.File]::ReadAllBytes("README.md"); for ($i = 0; $i -lt $b.Length; $i++) { if ($b[$i] -eq 13 -and ($i + 1 -ge $b.Length -or $b[$i + 1] -ne 10)) { "lone CR at byte $i" } }
lone CR at byte 45
~~~

## ٥. الحل

~~~python notes_fixed.py
from pathlib import PureWindowsPath
a = r"D:\work\sketchapp\recovery\new_notes.txt"
b = "D:/work/sketchapp/recovery/new_notes.txt"
c = PureWindowsPath("D:/", "work", "sketchapp", "recovery", "new_notes.txt")
print(repr(a), len(a)); print(repr(b)); print(c)
~~~

~~~text python3 notes_fixed.py
'D:\\work\\sketchapp\\recovery\\new_notes.txt' 40
'D:/work/sketchapp/recovery/new_notes.txt'
D:\work\sketchapp\recovery\new_notes.txt
~~~

- [[r"…"]]: كل [[\]] بيفضل [[\]]. ٤٠ حرف. (raw string مينفعش يخلص بـ [[\]] واحد: [[r"D:\work\"]] غلطة.)
- [[/]]: ويندوز و Python على ويندوز فاهمين [[/]] في المسارات. أبسط حل.
- [[PureWindowsPath]] (أو [[Path]] على ويندوز): بتبني المسار من أجزاء ومحدش بيكتب [[\]] أصلًا. و [[Pure]] عشان نجرّبها على لينكس.
- ولو بتدوّر وتبدّل جوه بايتات ملف: [[rb"…"]]، نفس الفخ بالظبط في [[b"…"]].

## ٦. المنع: التحذير يبقى error

~~~text
$ python3 -W error -m py_compile notes.py; echo "exit=$?"
  File "notes.py", line 1
    backup = "D:\work\sketchapp\recovery\new_notes.txt"
                ^^
SyntaxError: "\w" is an invalid escape sequence. Did you mean "\\w"? A raw string is also an option.
exit=1
$ python3 -W error -m py_compile notes_fixed.py; echo "exit=$?"
exit=0
~~~

خطوة في الـ CI بتعمل ده على كل ملفات المشروع بتمسك أي escape غريب. بس متمسكش [[\r]] و [[\n]] لوحدهم (مش غلط في نظر بايثون)، عشان كده أداة صغيرة بتدوّر على مسار ويندوز في string مش raw (التمرين الرابع).

## ٧. اللي اترفض

| البديل | ليه لأ |
|---|---|
| [[\\]] في كل حتة ([["D:\\work\\…"]]) | بيشتغل، بس أي [[\]] واحد هتنساه يرجّع نفس المشكلة. [[r""]] أو [[/]] أأمن |
| تعدّ الـ CR بـ [[tr -cd]] و [[wc -c]] | في ملف CRLF الرقم مالوش معنى |
| [[grep $'\r']] في Git Bash من غير [[-U]] | بيقول [[0]] والملف بايظ |
| تصلّح الـ README بالإيد | الحروف ([[r]] و [[n]]) ضاعت. صلّح السكربت وشغّله تاني |`,
          deep: {
            why: R`الـ string العادي في Python بيترجم escapes: backslash وبعده حرف معروف بيبقى حرف واحد تاني. ومسارات ويندوز مليانة backslash، وأسامي فولدرات كتير بتبدأ بـ [[r]] و [[n]] و [[t]] و [[b]] و [[f]] (recovery و new و temp و backup و files). اللي مش معروف ([[\w]] و [[\d]]) بقى بيطلّع [[SyntaxWarning]] من 3.12 (قبلها [[DeprecationWarning]] مخفي)، واللي معروف مبيطلّعش حاجة لأنه مش غلط في نظر اللغة.`,
            how: R`(١) [[repr()]] للقيمة: لو شفت [[\r]] أو [[\n]] أو [[\t]] من غير [[\\]] قبلها، دي حروف تحكم. (٢) [[len()]]: أقل من المتوقع. (٣) في الملف: [[cat -A]]، و CR مش وراه LF بـ [[grep -U $'\r.']] أو [[rb"\r(?!\n)"]]. (٤) صلّح الـ string ([[r""]] أو [[/]] أو [[pathlib]]) وشغّل السكربت تاني عشان يكتب الملف صح. (٥) [[-W error]] في الـ CI.`,
            when: R`أي مسار ويندوز مكتوب في كود Python (إعدادات، سكربت نسخ احتياطي، أداة بتكتب README أو log)، أو regex فيه [[\d]] و [[\w]] في string عادي، أو ملف نصه فيه كلمة ناقصة أول حرف أو مقسومة على سطرين.`,
            mistakes: R`- «مفيش error» = صح.
- تدوّر على التحذير تاني بعد أول تشغيل (مش هيظهر، الـ [[.pyc]] اتحفظ).
- تعدّ الـ CR في ملف CRLF.
- [[grep]] في Git Bash من غير [[-U]] على CR.
- [[r"D:\work\"]] (raw بينتهي بـ backslash).
- تصلّح الملف الناتج وتسيب السكربت.`,
          },
          sol: R`اتجرّب بـ Python 3.14.11 في container (Alpine)، و [[grep]] على CR في [[ubuntu:24.04]] (GNU) و [[alpine:3.20]] (busybox)، و [[cat -A]] و [[grep]] و [[tr]] في نفس الـ container وفي Git Bash على ويندوز 11 (grep 3.12)، و PowerShell 7.7.1 للبايتات. نص [[SyntaxWarning]] بيختلف شوية في نسخ أقدم من 3.14 (من الوثائق: 3.12 أول نسخة بقى فيها [[SyntaxWarning]]).`,
          ref: [
            { t: "Python: string and bytes literals (escape sequences, raw strings)", url: "https://docs.python.org/3/reference/lexical_analysis.html#string-and-bytes-literals" },
            { t: "Python 3.12: invalid escapes now SyntaxWarning", url: "https://docs.python.org/3/whatsnew/3.12.html#other-language-changes" },
            { t: "pathlib: PureWindowsPath", url: "https://docs.python.org/3/library/pathlib.html#pathlib.PureWindowsPath" },
            { t: "Python -W option", url: "https://docs.python.org/3/using/cmdline.html#cmdoption-W" },
          ],
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** [[a = "D:\work\new"]] و [[b = "D:\data\temp"]]. اكتب قبل ما تشغّل: [[repr]] كل واحد وطوله، وكام تحذير هيطلع وعن أنهي حرف.`, done: R`توقعت [['D:\\work\new' 10]] و [['D:\\data\temp' 11]] وتحذيرين: [[\w]] و [[\d]].`, sol: R`~~~python guess.py
a = "D:\work\new"
b = "D:\data\temp"
print(repr(a), len(a))
print(repr(b), len(b))
~~~

~~~text الناتج
/w/guess.py:1: SyntaxWarning: "\w" is an invalid escape sequence. ...
  a = "D:\work\new"
/w/guess.py:2: SyntaxWarning: "\d" is an invalid escape sequence. ...
  b = "D:\data\temp"
'D:\\work\new' 10
'D:\\data\temp' 11
~~~

- [[\w]] و [[\d]] مش escapes، فبيفضلوا backslash وحرف (و [[repr]] بيكتب الـ backslash [[\\]]) وبيطلّعوا تحذير.
- [[\n]] و [[\t]] escapes صح: حرف واحد لكل واحد، **ومن غير تحذير**. [["D:\work\new"]] ١١ حرف مكتوبين بقوا ١٠.
- الغلطة الشائعة: تفتكر التحذير عن المشكلة. هو عن حرف تاني، والمشكلة ساكتة.` },
            { lvl: 'تطبيق', t: R`**دوّر بنفسك:** على Git Bash، [[grep -c $'\r.' README.md]] قال [[0]] والملف فيه CR في نص سطر. لاقي من [[grep --help]] الخيار اللي يحل ده، وجرّبه، وقول ليه بيحصل.`, done: R`لقيت [[-U, --binary]]، و [[grep -c -U $'\r.' README.md]] بقى [[1]].`, sol: R`~~~bash
grep --help | grep -i -- "-U"
grep -c $'\r.' README.md
grep -c -U $'\r.' README.md
grep -n -U $'\r.' README.md | cat -A
~~~

~~~text الناتج (Git Bash، grep 3.12)
0
1
2:Backups go to D:\work\sketchapp^Mecovery^M$
~~~

~~~text grep --help | grep -i -- "-U"
  -U, --binary              do not strip CR characters at EOL (MSDOS/Windows)
~~~

- grep المبني لويندوز بيشيل الـ CR قبل المقارنة، فالـ pattern اللي فيه CR مالقاش حاجة. [[-U]] بيقوله يسيب البايتات زي ما هي.
- على Ubuntu (GNU grep) [[-U]] ملوش تأثير: [[1]] بيه ومن غيره. بس grep بتاع busybox (Alpine) مبيعرفهوش: [[grep: unrecognized option: U]]. فـ [[-U]] للـ Git Bash، وفي سكربت لازم يشتغل في كل حتة استخدم [[find_cr.py]] أو PowerShell على البايتات.
- الغلطة الشائعة: [[0]] = «الملف سليم».` },
            { lvl: 'تطبيق', t: R`**ابني:** خطوة CI بتفشل لو أي ملف [[.py]] فيه escape غريب، بأمر واحد على المشروع كله، وجرّبها على [[notes.py]] (تفشل) و [[notes_fixed.py]] (تعدّي).`, done: R`[[notes.py]]: [[SyntaxError: "\w" is an invalid escape sequence]] و [[exit=1]]، و [[notes_fixed.py]]: [[exit=0]].`, sol: R`~~~bash
python3 -W error -m py_compile notes.py; echo "exit=$?"
python3 -W error -m py_compile notes_fixed.py; echo "exit=$?"
# for the whole project:
python3 -W error -m compileall -q -f .
~~~

~~~text الناتج
  File "notes.py", line 1
    backup = "D:\work\sketchapp\recovery\new_notes.txt"
                ^^
SyntaxError: "\w" is an invalid escape sequence. Did you mean "\\w"? A raw string is also an option.
exit=1
exit=0
~~~

- [[-W error]]: أي warning بيبقى exception، فالتحذير اللي كان بيعدّي بقى بيوقف.
- [[py_compile]] بيعمل compile بس، مبيشغّلش السكربت، فآمن في الـ CI.
- [[compileall -f]]: كل الملفات، و [[-f]] بيعيد الـ compile حتى لو فيه [[.pyc]] (وإلا التحذير مش هيظهر، زي القسم ٢).
- حدود الطريقة: [["D:\recovery\new"]] لوحده مفيهوش escape غريب، فمش هيتمسك. التمرين الجاي بيقفل الفتحة دي.` },
            { lvl: 'تحدي', t: R`**ابني:** [[winpaths.py FILE…]] بتقرا الكود بـ [[tokenize]] (مش regex على النص كله)، وتطلّع كل string **مش raw** فيه شكل مسار ويندوز ([[X:\]]) وفيه escape حقيقي ([[\r]] و [[\n]] و [[\t]]…)، بالملف والسطر، وتخرج بـ [[1]] لو لقت.`, done: R`على [[notes.py]] و [[guess.py]] بتطلّع ٣ سطور و [[exit=1]]، وعلى [[notes_fixed.py]] مفيش حاجة و [[exit=0]].`, sol: R`~~~python winpaths.py
"""winpaths.py FILE...: flag Windows paths in normal (non-raw) strings that contain real escapes."""
import io, re, sys, tokenize
ESC = re.compile(r"\\[abfnrtv0-7xNuU]")   # escapes Python turns into something else
DRIVE = re.compile(r"[A-Za-z]:\\")
bad = 0
for name in sys.argv[1:]:
    with open(name, "rb") as f:
        for tok in tokenize.tokenize(f.readline):
            if tok.type != tokenize.STRING:
                continue
            prefix = re.match(r"[A-Za-z]*", tok.string).group().lower()
            if "r" in prefix:
                continue
            if DRIVE.search(tok.string) and ESC.search(tok.string):
                bad += 1
                print(f"{name}:{tok.start[0]}: {tok.string}  <- use r\"...\" or /")
sys.exit(1 if bad else 0)
~~~

~~~text الناتج
$ python3 winpaths.py notes.py guess.py notes_fixed.py find_cr.py; echo "exit=$?"
notes.py:1: "D:\work\sketchapp\recovery\new_notes.txt"  <- use r"..." or /
guess.py:1: "D:\work\new"  <- use r"..." or /
guess.py:2: "D:\data\temp"  <- use r"..." or /
exit=1
$ python3 winpaths.py notes_fixed.py; echo "exit=$?"
exit=0
~~~

- [[tokenize]] بيدّيك كل string في الكود **زي ما هو مكتوب** (بالـ backslash)، فبتشوف [[\r]] كحرفين قبل ما بايثون يحوّلها. regex على الملف كله كان هيمسك تعليقات ونصوص مش strings.
- البادئة ([[r]] و [[b]] و [[rb]] و [[f]]): لو فيها [[r]] نتخطاه، الـ raw آمن.
- [[ESC]] الحروف اللي بايثون بيحوّلها فعلًا. [[\w]] مش منهم (ده شغل [[-W error]]).
- [[find_cr.py]] مطلعش: [[rb"\r(?!\n)"]] raw.
- [[tokenize]] مبيعملش compile للملفات اللي بيفحصها، فمفيش [[SyntaxWarning]] بيطلع منها وسط الناتج.
- حدّ معروف: f-strings في 3.12+ بتتقسّم لـ tokens تانية ([[FSTRING_START]])، فمش بتتفحص هنا. وسّعها لو مشروعك بيكتب مسارات في f-strings.` },
          ],
        },
      ]
    }
]);
