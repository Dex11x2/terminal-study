// الوحدة ١٤ من دورة الإنجليزية A1: مراجعة القواعد، والبريطانية والأمريكية، و ٣ امتحانات كاملة. الشكل والقواعد: tools/lang/WRITING.md والوحدة ١ (01.js).
// الامتحانات: كل قسم تمرين بترتيب الورقة (الورقة في t والمفتاح في sol)، والدرجات والأعداد من أدلة الامتحانات (.cache/en/src).
MORE("ena1", [
    {
      t: "المراجعة والامتحانات (Exams)",
      l: 3,
      n: R`الوحدة الأخيرة. كل قواعد الدورة في صفحة واحدة، والفرق بين البريطانية والأمريكية، ثم ٣ امتحانات كاملة على نمط Pearson و LanguageCert و Trinity: الترتيب نفسه، وعدد الأسئلة نفسه، والدرجات نفسها. تمتحن نفسك، وتصحّح بنفسك، وتعرف إلى أي درس ترجع.`,
      goal: [R`أن تجد أي قاعدة ودرسها في ثوانٍ، وتصحّح أشهر ٢٠ خطأ`, R`أن تختار الزمن الصحيح من كلمة واحدة في الجملة`, R`أن تفهم الكلمة الأمريكية وتكتب بإملاء واحد`, R`أن تُنهي ورقة امتحان كاملة في وقتها`, R`أن تقيّم كتابتك وكلامك بالمعايير الرسمية`, R`أن تضع خطة دراسة من أخطائك أنت`],
      time: "نحو ١٢ ساعة: ساعة ونصف للقواعد، وساعة للبريطانية والأمريكية، وساعتان لكل من امتحاني Pearson و LanguageCert، وساعة لـ Trinity، والباقي للمهام",
      pre: ["ena1/Exam: introduce yourself", "ena1/Exam: my day", "ena1/Exam: find the differences", "ena1/Exam: work and study"],
      projects: [
        { lvl: 'صغير', t: R`دفتر الأخطاء`, what: R`افتح الامتحانات الثلاثة (أو ما حللته منها) واجمع ١٢ خطأ وقعت فيها فعلًا. كل خطأ سطر في جدول: الجملة الخطأ، والصحيحة، والسبب في كلمتين، والدرس، ونوع الخطأ: **لم أعرف**، أو **لم أنتبه**، أو **الوقت**. ثم عُدّ كل نوع.`,
          done: R`١٢ سطرًا، في كل سطر درس، وعدد كل نوع مكتوب في الأسفل`,
          sol: R`**٦ أسطر نموذجية:**

| الخطأ | الصحيح | السبب | الدرس | النوع |
|---|---|---|---|---|
| [[She work at night.]] | [[She works at night.]] | [[she + s]] | [[She starts work at nine]] | لم أنتبه |
| [[Where you live?]] | [[Where do you live?]] | تنقصها [[do]] | [[Do you work on Fridays?]] | لم أعرف |
| كتبت ١٣ بدل ٣٠ | [[thirty]] | النبر | [[I'm twenty-five years old]] | لم أنتبه |
| [[I can't to come.]] | [[I can't come.]] | بعد [[can]] | [[I can speak a little English]] | لم أعرف |
| تركت سؤالًا فارغًا | أي اختيار | لم يكفِ الوقت | [[Exam: on the road]] | الوقت |
| [[my aunt]] بدل [[her aunt]] | [[her aunt]] | الكلام عن شخص آخر | [[Exam: work and study]] | لم أنتبه |

**العدّ هنا:** لم أنتبه ٣، لم أعرف ٢، الوقت ١.

**ماذا يعني هذا:**

| إذا كان الأكثر | العلاج |
|---|---|
| لم أعرف | ارجع إلى الدرس كاملًا، وحلّ تمارينه مرة أخرى |
| لم أنتبه | لا تدرس أكثر، بل راجع أكثر: آخر ٥ دقائق في الورقة للـ [[s]] والأرقام |
| الوقت | حلّ قسمًا واحدًا كل يوم بمؤقّت |

**وقل الجملة الصحيحة بصوت عالٍ:**

~~~en
She works at night. || تعمل في الليل.
Where do you live? || أين تسكن؟
I can't come. || لا أستطيع أن آتي.
~~~

**الخطأ الشائع في المهمة نفسها:** أن تكتب «خطأ في القواعد» في خانة السبب. هذا ليس سببًا. [[she + s]] سبب، لأنك تستطيع أن تبحث عنه في أي جملة بعد ذلك.` },
        { lvl: 'صغير', t: R`٢٠ بطاقة بوجهين`, what: R`اصنع ٢٠ بطاقة من الورق: على الوجه الكلمة البريطانية، وعلى الظهر الأمريكية والمعنى. ١٢ كلمة، و ٥ للإملاء، و ٣ للتاريخ والوقت. ثم اطلب من شخص أن يختبرك، أو اختبر نفسك من الجهتين.`,
          done: R`٢٠ بطاقة، و ١٨ منها صحيحة مرتين متتاليتين`,
          sol: R`**توزيع نموذجي:**

| النوع | الوجه | الظهر |
|---|---|---|
| ١٢ كلمة | [[flat, film, holiday, lift, autumn, trousers, sweets, biscuit, queue, petrol, football, chemist]] | [[apartment, movie, vacation, elevator, fall, pants, candy, cookie, line, gas, soccer, pharmacy]] |
| ٥ للإملاء | [[colour, centre, travelling, grey, programme]] | [[color, center, traveling, gray, program]] |
| ٣ للوقت والتاريخ | [[4/7/2026, at the weekend, quarter past six]] | [[7/4/2026, on the weekend, quarter after six]] |

العدد: ١٢ + ٥ + ٣ = ٢٠.

**وعلى ظهر كل بطاقة جملة قصيرة:**

~~~en
Where's the lift, please? || أين المصعد من فضلك؟
My favourite colour is grey. || لوني المفضّل الرمادي.
See you at the weekend! || أراك في عطلة نهاية الأسبوع!
~~~

**لماذا من الجهتين:** من البريطانية إلى الأمريكية تفهم الفيلم. ومن الأمريكية إلى البريطانية تكتب صحيحًا في الامتحان. والثانية أصعب، وهي التي تُحسب لك.

**البطاقات التي أخطأت فيها ضعها فوق الكومة**، والتي عرفتها في الأسفل. هكذا يتكرر الصعب أكثر من تلقاء نفسه.` },
        { lvl: 'متوسط', t: R`خطة ٣٠ يومًا`, what: R`من ورقة درجاتك، ضع خطة ٣٠ يومًا للامتحان: كل يوم شيء واحد واضح (اسم درس أو قسم)، ومدته من ٢٠ إلى ٤٠ دقيقة (إلا يوم الامتحان الكامل). ويجب أن يكون فيها: يوم راحة كل أسبوع، وكلام بصوت عالٍ ٣ أيام في الأسبوع، وامتحان كامل مرتين، وآخر يومين خفيفان.`,
          done: R`٣٠ سطرًا، و ٤ أيام راحة، وامتحانان كاملان، ولا يوجد يوم فيه كلمة «ادرس» دون اسم درس`,
          sol: R`**خطة نموذجية** لشخص ضعيف في الاستماع والكتابة (كل يوم من ٢٠ إلى ٤٠ دقيقة، إلا اليومين ١ و ٢٢: الامتحان الكامل أطول):

| اليوم | المطلوب |
|---|---|
| ١ | [[Mock exam 1: Pearson]] الجزء المكتوب كله، بالساعة |
| ٢ | التصحيح، ودفتر الأخطاء |
| ٣ | [[What time is it?]] والأرقام بصوت عالٍ، وإملاء ٥ جمل |
| ٤ | كلام: صورة من بيتك، دقيقتان |
| ٥ | [[Exam: my day]] |
| ٦ | رسالة من ٣٠ كلمة، وقراءتها بصوت عالٍ |
| ٧ | راحة |
| ٨ | [[Do you work on Fridays?]] |
| ٩ | كلام: ١٠ أسئلة عنك |
| ١٠ | [[Exam: find the differences]] الجزء ١ |
| ١١ | [[Grammar at a glance]]: الأفعال فقط |
| ١٢ | كلام: تمثيل أدوار من [[Exam: at the café]] |
| ١٣ | وصف صورة في ٦٠ كلمة، وقراءته بصوت عالٍ |
| ١٤ | راحة |
| ١٥ | [[Exam: short messages and dictation]] |
| ١٦ | [[Exam: work and study]]: الرسالة فقط، وبصوت عالٍ |
| ١٧ | كلام: نصف دقيقة عن موضوع |
| ١٨ | [[Exam: on the road]] |
| ١٩ | كلام: صورتان والفروق بينهما |
| ٢٠ | [[Grammar at a glance]]: جدول الأخطاء العشرين |
| ٢١ | راحة |
| ٢٢ | الامتحان الثاني كاملًا بالساعة (المكتوب والكلام) |
| ٢٣ | التصحيح، وقارن باليوم ٢ |
| ٢٤ | أضعف قسم في اليوم ٢٢ |
| ٢٥ | كلام: القسم نفسه بصوت عالٍ |
| ٢٦ | رسالتان: ٣٠ كلمة و ٥٠ كلمة، وبصوت عالٍ |
| ٢٧ | [[British or American?]]: الإملاء فقط |
| ٢٨ | راحة |
| ٢٩ | دفتر الأخطاء: اقرأه فقط |
| ٣٠ | جهّز الأوراق والعنوان والمواعيد، ونَم مبكرًا |

**العدّ:** الراحة = ٧ و ١٤ و ٢١ و ٢٨ (٤ أيام). الامتحان الكامل = ١ و ٢٢ (مرتان). والكلام أو الصوت العالي ٣ أيام في كل أسبوع: ٣ و ٤ و ٦، ثم ٩ و ١٢ و ١٣، ثم ١٦ و ١٧ و ١٩، وأخيرًا ٢٢ و ٢٥ و ٢٦.

~~~en جمل تكتبها فوق الخطة
I study for thirty minutes every evening. || أدرس ثلاثين دقيقة كل مساء.
I don't have to study on Sundays. || لستُ مضطرًا إلى الدراسة أيام الأحد.
My exam is on the first of June. || امتحاني في الأول من يونيو.
~~~

**إذا فاتك يوم:** لا تضفه إلى اليوم التالي. اتركه وأكمل. الخطة التي تتراكم تُترك بعد أسبوع.

**لماذا آخر يومين خفيفان:** ما لم يدخل رأسك في ٢٨ يومًا لن يدخله ليلة الامتحان، لكن النوم يُحدث فرقًا في الاستماع.` },
        { lvl: 'متوسط', t: R`امتحان من صنعك`, what: R`اكتب امتحانًا صغيرًا لشخص يدرس معك: ٣ أقسام و ١٠ أسئلة: (١) ٤ نصوص قصيرة في كل منها كلمة ناقصة و ٣ اختيارات، (٢) بريد إلكتروني من ٤٠ كلمة وعليه ٤ أسئلة مفتوحة، (٣) سؤالان من نوع «اختر أفضل رد». ومعه مفتاح الإجابات، وأمام كل إجابة **لماذا الاختياران الآخران خطأ**.`,
          done: R`١٠ أسئلة، لكل سؤال إجابة صحيحة واحدة فقط، وحلّها شخص آخر`,
          sol: R`**امتحان نموذجي.**

**القسم ١ (٤ درجات):**

~~~read
Please ____ your hands before dinner. || من فضلك ____ يديك قبل العشاء.
? 1. Choose a word. || اختر كلمة.
- wash * || اغسل
- wear || البس
- write || اكتب

The museum is ____ on Mondays. Come on Tuesday! || المتحف ____ يوم الاثنين. تعال يوم الثلاثاء!
? 2. Choose a word. || اختر كلمة.
- open || مفتوح
- cheap || رخيص
- closed * || مغلق

Two tickets ____ the match, please. || تذكرتان ____ المباراة من فضلك.
? 3. Choose a word. || اختر كلمة.
- at || عند
- for * || لـ
- of || من

Sale! All shirts are ____ £10 today. || تخفيضات! كل القمصان ____ ١٠ جنيهات اليوم.
? 4. Choose a word. || اختر كلمة.
- only * || فقط
- never || أبدًا
- much || كثير
~~~

**القسم ٢ (٤ درجات):**

~~~en بريد إلكتروني (٤٠ كلمة)
f: Hi Max, || مرحبًا يا ماكس،
f: My new job is great! I work in a toy shop in Leeds. || عملي الجديد رائع! أعمل في محل ألعاب في ليدز.
f: I start at ten and finish at six, but I'm free on Wednesdays. || أبدأ في العاشرة وأنتهي في السادسة، لكني متفرّغة أيام الأربعاء.
f: Would you like to have lunch with me next Wednesday? || هل تحب أن تتغدّى معي الأربعاء القادم؟
f: Love, Kate || مع حبي، كيت
~~~

| السؤال | الإجابة |
|---|---|
| [[5. Where does Kate work?]] | [[in a toy shop]] |
| [[6. What time does she finish?]] | [[six o'clock]]. أما [[ten]] فهي البداية |
| [[7. Which day is she free?]] | [[Wednesday]] |
| [[8. What does she want to do with Max?]] | [[have lunch]] |

**القسم ٣ (درجتان):**

~~~hear
m: Thank you for your help. || شكرًا على مساعدتك.
? 9. Choose the best answer. || اختر أفضل رد.
- You're welcome. * || عفوًا.
- Yes, please. || نعم، من فضلك.
- I'm twenty. || عمري عشرون سنة.

f: How do you go to work? || كيف تذهب إلى العمل؟
? 10. Choose the best answer. || اختر أفضل رد.
- At eight. || في الثامنة.
- By train. * || بالقطار.
- In a bank. || في بنك.
~~~

**لماذا الاختياران الآخران خطأ:**

| السؤال | السبب |
|---|---|
| ١ | لا أحد يلبس يديه أو يكتبهما قبل الأكل |
| ٢ | [[Come on Tuesday]] تعني أن الاثنين لا يصلح. و [[open]] عكس المعنى |
| ٣ | تذكرة [[for]] شيء. هذا يُحفظ |
| ٤ | [[£10]] سعر، و [[only]] قبل الرقم معناها «فقط» |
| ٩ | [[Yes, please]] رد على عرض، و [[I'm twenty]] رد على سؤال عن العمر |
| ١٠ | [[At eight]] رد على [[When]]، و [[In a bank]] رد على [[Where]] |

**اختبار الجودة:** اقرأ كل اختيار خطأ واسأل: «هل يمكن أن يراه أحد صحيحًا؟» إذا كان الجواب نعم، فغيّره. في السؤال ٢ لو كتبت [[busy]] بدل [[cheap]] لصار عندك إجابتان ممكنتان، وفسد السؤال.

**ما الذي ستكسبه:** بعد أن تكتب ٤ أسئلة ستبدأ في رؤية الفخ في الامتحان الحقيقي قبل أن تقع فيه.` },
        { lvl: 'كبير', test: 1, t: R`مقابلة كاملة مسجّلة، وتصحيحها`, what: R`سجّل مقابلة واحدة من ١٠ إلى ١٢ دقيقة فيها أصعب جزء من كل امتحان: (١) دقيقتان من الأسئلة عنك (Trinity)، (٢) وصف صورة في دقيقتين (Pearson 11)، (٣) تمثيل أدوار تبدأه أنت (LanguageCert 2)، (٤) صورتان والفروق بينهما (LanguageCert 3)، (٥) نصف دقيقة عن موضوع بعد تحضير ٣٠ ثانية (LanguageCert 4)، (٦) سؤالان منك للممتحِن. ثم استمع إلى التسجيل مرتين: مرة تكتب فيها أخطاءك، ومرة تضع فيها الدرجات.`,
          done: R`تسجيل واحد دون توقف، وورقة فيها ٥ أخطاء وتصحيحها، ودرجة لكل معيار بسبب من التسجيل`,
          ext: R`أعدها بعد أسبوعين بالترتيب نفسه وبموضوعات أخرى، وضع الدرجتين جنبًا إلى جنب. أو أجرها مع شخص في مكالمة فيديو، وتبادلا الأدوار.`,
          sol: R`**ورقة الأسئلة.** أعطها لمن سيمتحنك، أو سجّلها بصوتك واترك فراغًا بعد كل سؤال:

~~~en Examiner=f أسئلة المقابلة
Examiner: Hello. What's your name, and how do you spell it? || مرحبًا. ما اسمك، وكيف تتهجّاه؟
Examiner: Tell me about your home. || حدّثني عن بيتك.
Examiner: What do you usually do on Fridays? || ماذا تفعل عادةً يوم الجمعة؟
Examiner: Now look at the picture. What can you see? || الآن انظر إلى الصورة. ماذا ترى؟
Examiner: What are the people doing? || ماذا يفعل الناس؟
Examiner: I work in a shop. You want to buy a present for your mother. You start. || أنا أعمل في محل. وأنت تريد أن تشتري هدية لوالدتك. ابدأ أنت.
Examiner: What's different in your picture? || ما المختلف في صورتك؟
Examiner: Now talk about your favourite place. You have thirty seconds to prepare. || الآن تحدّث عن مكانك المفضّل. لديك ثلاثون ثانية للتحضير.
Examiner: Do you have any questions for me? || هل لديك أسئلة لي؟
~~~

**جزء من مقابلة نموذجية: تمثيل الأدوار والموضوع والأسئلة**

~~~en Lina=f Examiner=m
Lina: Good morning. I'd like a present for my mother, please. || صباح الخير. أريد هدية لأمي من فضلك.
Examiner: Good morning. What does she like? || صباح النور. ماذا تحب؟
Lina: She likes flowers and the colour blue. How much is this blue cup? || تحب الزهور واللون الأزرق. بكم هذا الكوب الأزرق؟
Examiner: It's nine pounds. || بتسعة جنيهات.
Lina: That's fine. I'll take it. Here you are. || حسنًا. سآخذه. تفضّل.
Examiner: Thank you. Now, talk about your favourite place. || شكرًا. الآن تحدّثي عن مكانك المفضّل.
Lina: My favourite place is the beach in Alexandria. I go there every summer with my family. || مكاني المفضّل شاطئ الإسكندرية. أذهب إليه كل صيف مع عائلتي.
Lina: We swim in the morning, and then we eat fish in a little restaurant. || نسبح في الصباح، ثم نأكل السمك في مطعم صغير.
Lina: I love it because it's beautiful, and everybody is happy there. || أحبه لأنه جميل، والجميع سعداء هناك.
Examiner: Do you have any questions for me? || هل لديكِ أسئلة لي؟
Lina: Yes. Where are you from? And do you like your job? || نعم. من أين أنت؟ وهل تحب عملك؟
~~~

**ورقة الأخطاء (من التسجيل، لا من الذاكرة):**

| الدقيقة | قلتَ | الصحيح | النوع |
|---|---|---|---|
| ١:٢٠ | [[My home have three rooms.]] | [[My home has three rooms.]] | [[s]] |
| ٢:٤٥ | [[The boy eating.]] | [[The boy is eating.]] | تنقصها [[is]] |
| ٤:١٠ | [[I want present.]] | [[I'd like a present.]] | الأدب و [[a]] |
| ٦:٣٠ | [[In my picture has a tree.]] | [[There's a tree in my picture.]] | [[There is]] |
| ٩:٠٥ | [[Where you from?]] | [[Where are you from?]] | تنقصها [[are]] |

**ورقة الدرجات:** ٤ معايير من LanguageCert، كل معيار من ٠ إلى ٣، كما يقول الدليل (المجموع ١٢). ويجب أن يكون السبب من التسجيل:

| المعيار | الدرجة | السبب |
|---|---|---|
| تنفيذ المطلوب والترابط | ٣ | أجبت في الأجزاء الستة، وسألت سؤالين |
| القواعد | ٢ | ٥ أخطاء، ولم يُضِع أيٌّ منها المعنى |
| المفردات | ٢ | [[nice]] قيلت ٧ مرات |
| النطق والنبر والطلاقة | ٢ | سكتتان أطول من ٤ ثوانٍ في الصورتين |
| **المجموع** | **٩** | تقدير شخصي، ليس درجة رسمية |

**ماذا تفعل بالـ ٩:** لا تعدّها «نجاحًا». يقول الدليل إن النجاح ٢٥ من ٥٠ بعد التحويل، ولا يقول كيف يكون التحويل. استخدم الأسباب: هنا صارت الخطة واضحة، بدائل لـ [[nice]] ([[beautiful, great, lovely]])، وتمرين آخر على الصورتين.

**إذا ضايقك صوتك في التسجيل:** هذا طبيعي، والجميع هكذا. استمع إلى المحتوى لا إلى الصوت: هل سيفهمك شخص غريب؟` },
        { lvl: 'فكرة', t: R`رسالة إلى نفسك بعد سنة`, what: R`اكتب رسالة بالإنجليزية إلى نفسك، تفتحها بعد سنة: كيف كنت قبل الدورة (الماضي)، وماذا صرت تعرف الآن (المضارع و [[can]])، وماذا تنوي أن تفعل في السنة القادمة ([[going to]])، ونصيحة واحدة ([[should]] أو أمر). من ٦٠ إلى ٨٠ كلمة. واحفظها في التقويم بموعد.`,
          done: R`من ٦٠ إلى ٨٠ كلمة، والأزمنة الثلاثة موجودة، وتذكير في التقويم بعد سنة`,
          ext: R`سجّلها بصوتك أيضًا. بعد سنة ستسمع الفرق في النطق، وهذا أجمل من أي درجة.`,
          sol: R`**رسالة نموذجية:**

~~~en رسالة إلى نفسي (٦٩ كلمة)
m: Dear Hassan, || عزيزي حسن،
m: Last year, I didn't speak English. I was afraid, and I only knew "hello" and "thank you". || في السنة الماضية لم أكن أتكلم الإنجليزية. كنت خائفًا، ولم أكن أعرف إلا «مرحبًا» و «شكرًا».
m: Now I can talk about my family, buy a ticket and write an email. || الآن أستطيع أن أتحدّث عن عائلتي، وأشتري تذكرة، وأكتب بريدًا إلكترونيًا.
m: I make mistakes every day, but people understand me. || أخطئ كل يوم، لكن الناس يفهمونني.
m: Next year, I'm going to start the A2 course, and I'm going to visit London. || في السنة القادمة سأبدأ دورة A2، وسأزور لندن.
m: Don't stop! You should read something in English every day. || لا تتوقف! ينبغي أن تقرأ شيئًا بالإنجليزية كل يوم.
m: Love, Hassan || مع حبي، حسن
~~~

| الفقرة | الزمن | الدليل |
|---|---|---|
| قبل الدورة | الماضي | [[Last year, didn't, was, knew]] |
| الآن | المضارع و [[can]] | [[Now I can]] |
| السنة القادمة | [[going to]] | [[Next year]] |
| النصيحة | الأمر و [[should]] | [[Don't stop!]] |

**لماذا هذا آخر شيء في الدورة:** إذا استطعت أن تقول أين كنت، وأين صرت، وإلى أين تذهب، فمعك الأزمنة الثلاثة التي يدور حولها مستوى A1 كله.

**وبعد A1؟** الشكل نفسه في A2: جمل أطول، وماضٍ أكثر، ورأي مع سببه. وإلى أن تبدأه: ٥ دقائق من القراءة وجملة واحدة بصوت عالٍ كل يوم تحفظ ما تعلّمته.` },
      ],
      items: [
        {
          cmd: "Grammar at a glance", title: "كل القواعد في صفحة",
          pre: ["ena1/My name is Nour", "ena1/Do you work on Fridays?", "ena1/I'm cooking dinner", "ena1/I can speak a little English"],
          desc: R`كل قاعدة في الدورة في صفحة واحدة: جدول لكل مجموعة، وفي كل صف الصيغة ومثال وترجمته والدرس الذي شُرحت فيه. وفي النهاية أكثر ٢٠ خطأ نقع فيها وتصحيحها.

هذه الصفحة لا تشرح، بل تذكّرك. إذا نسيت صفًّا، فاسم درسه أمامك.`,
          teach: R`## الموقف: ليلة الامتحان

عند سلمى امتحان غدًا، ولديها ١٠٠ صفحة من الملاحظات. صديقها يقول لها ماذا تفعل:

~~~en Salma=f Ben=m
Salma: I have an exam tomorrow, and I can't remember the grammar! || عندي امتحان غدًا، ولا أتذكّر القواعد!
Ben: Don't worry. You don't have to read everything again. || لا تقلقي. لستِ مضطرة إلى أن تقرئي كل شيء مرة أخرى.
Ben: Make one page. Write one example for every rule. || اصنعي صفحة واحدة. اكتبي مثالًا واحدًا لكل قاعدة.
Salma: Only one example? || مثال واحد فقط؟
Ben: Yes. If you remember the example, you know the rule. || نعم. إذا تذكّرتِ المثال، فأنتِ تعرفين القاعدة.
~~~

كلام بن هو ما سنفعله هنا. **احفظ المثال لا القاعدة.** [[She works in a bank]] جملة واحدة فيها الـ [[s]] والـ [[a]] والـ [[in]] وترتيب الكلمات.

## كيف تستخدم هذه الصفحة

1. غطِّ عمود المثال بيدك، واقرأ الصيغة، وقل مثالًا من عندك.
2. عرفته؟ أكمل. لم تعرفه؟ ضع علامة أمام الصف.
3. في النهاية ارجع إلى دروس الصفوف التي عليها علامة **فقط**.

## مجموعة be

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[I am, he/she/it is, we/you/they are]] | [[I'm tired.]] | أنا متعب. | [[My name is Nour]] |
| النفي: [[am/is/are + not]] | [[She isn't at home.]] | ليست في البيت. | [[My name is Nour]] |
| السؤال: الفعل أولًا | [[Are you ready?]] | هل أنت مستعد؟ | [[My name is Nour]] |
| الماضي: [[was / were]] | [[I was at home yesterday.]] | كنت في البيت أمس. | [[I was at home yesterday]] |

العمر والجوع والتعب مع [[be]]، لا مع [[have]]: [[I'm twenty]]، و [[I'm hungry]].

~~~fill Complete the sentences. (أكمل الجمل)
My brothers (be) [are] at school now. || إخوتي في المدرسة الآن.
I (be) [was] at the cinema last night. || كنت في السينما ليلة أمس.
[Are] you hungry now? || هل أنت جائع الآن؟
She (be / not) [isn't/is not] at work today. || ليست في العمل اليوم.
~~~

## عندي: have got و have

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[have got / has got]] | [[He's got two sisters.]] | لديه أختان. | [[I've got two brothers]] |
| النفي | [[I haven't got a car.]] | ليست لديّ سيارة. | [[I've got two brothers]] |
| السؤال | [[Have you got a pen?]] | هل معك قلم؟ | [[I've got two brothers]] |
| [[have]] مثل أي فعل | [[Do you have a pen?]] | هل معك قلم؟ | [[I've got two brothers]] |

لا تخلط الصيغتين: [[Do you have got]] خطأ.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? He ___ got a new phone. || لديه هاتف جديد.
- has *
- have
- is
> مع [[he]] نقول [[has got]].
? ___ you have a pen? || هل معك قلم؟
- Do *
- Does
- Are
> [[have]] هنا فعل عادي، فالسؤال بـ [[Do]]. و [[Does]] مع [[he/she/it]] فقط، لا مع [[you]].
? I ___ got a car. || ليست لديّ سيارة.
- haven't *
- don't
- doesn't
> مع [[got]] النفي بـ [[haven't]].
~~~

## المضارع البسيط: كل يوم ودائمًا

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[I/you/we/they + work]] | [[They live in Giza.]] | يسكنون في الجيزة. | [[I get up at seven]] |
| [[he/she/it + works]] | [[She works in a bank.]] | تعمل في بنك. | [[She starts work at nine]] |
| [[don't / doesn't + work]] | [[He doesn't like fish.]] | لا يحب السمك. | [[Do you work on Fridays?]] |
| [[Do / Does + … + work?]] | [[Does she speak English?]] | هل تتكلم الإنجليزية؟ | [[Do you work on Fridays?]] |
| [[always, usually, often, sometimes, never]] قبل الفعل، وبعد [[am/is/are]] ([[I'm always late.]]) | [[I always have tea.]] | أشرب الشاي دائمًا. | [[I always have tea in the morning]] |

الـ [[s]] مرة واحدة فقط في الجملة: إما في الفعل ([[works]])، وإما في [[does]].

~~~fill Complete the sentences. (أكمل الجمل)
My father (work) [works] in a hospital. || أبي يعمل في مستشفى.
They (not / eat) [don't eat/do not eat] meat. || لا يأكلون اللحم.
(do) [Does] your sister speak French? || هل تتكلم أختك الفرنسية؟
We (usually / go) [usually go] to the park on Fridays. || نذهب عادةً إلى الحديقة أيام الجمعة.
~~~

## المضارع المستمر: الآن، وموعد متّفق عليه

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[am/is/are + -ing]] | [[I'm cooking dinner.]] | أطبخ العشاء. | [[I'm cooking dinner]] |
| النفي | [[He isn't sleeping.]] | ليس نائمًا. | [[I'm cooking dinner]] |
| السؤال | [[What are you doing?]] | ماذا تفعل؟ | [[I'm cooking dinner]] |
| موعد متّفق عليه | [[I'm meeting Adam at six.]] | سأقابل آدم في السادسة. | [[Let's go to the cinema]] |

[[like, want, know, need, understand]] لا تأخذ [[-ing]] في مستوانا: [[I want]] لا [[I'm wanting]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Look! The children ___ in the garden. || انظر! الأطفال يلعبون في الحديقة.
- are playing *
- play
- plays
> [[Look!]] تعني «الآن»، فنستخدم [[are + -ing]].
? I ___ a new phone. || أريد هاتفًا جديدًا.
- want *
- am wanting
- wanting
> [[want]] لا تأخذ [[-ing]].
? A: What are you doing? B: I ___ a letter. || أ: ماذا تفعل؟ ب: أكتب رسالة.
- 'm writing *
- write
- writing
> السؤال عن الآن، والجواب يحتاج إلى [[am]] و [[-ing]] معًا.
~~~

## الماضي البسيط: انتهى

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| فعل + [[ed]] | [[We watched a film.]] | شاهدنا فيلمًا. | [[We watched a film]] |
| شاذ: كلمة أخرى | [[We went to the seaside.]] | ذهبنا إلى البحر. | [[We went to the seaside]] |
| [[didn't]] + الفعل في أصله | [[I didn't go out.]] | لم أخرج. | [[Did you have a good weekend?]] |
| [[Did + … + go?]] | [[Did you have a good weekend?]] | هل قضيت عطلة نهاية أسبوع جميلة؟ | [[Did you have a good weekend?]] |
| الترتيب: [[first, then, after that]] | [[Then we missed the last bus.]] | ثم فاتنا آخر حافلة. | [[Then we missed the last bus]] |

**وصيغتان تكفي أن تفهمهما عندما تراهما:** [[I have bought this for you]] (اشتريت لك هذا)، و [[I was sleeping]] (كنت نائمًا). شُرحتا في [[She was born in 1904]]، وليس مطلوبًا منك أن تركّبهما في A1.

~~~fill Complete the sentences. (أكمل الجمل)
We (watch) [watched] TV last night. || شاهدنا التلفاز ليلة أمس.
She (go) [went] to Aswan in 2020. || ذهبت إلى أسوان في ٢٠٢٠.
I (not / see) [didn't see/did not see] Tom yesterday. || لم أرَ توم أمس.
[Did/Didn't] you go out yesterday? || هل خرجت أمس؟
~~~

## المستقبل: going to و will

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[am/is/are + going to + فعل]] | [[I'm going to travel next summer.]] | أنوي أن أسافر الصيف القادم. | [[I'm going to travel next summer]] |
| [[will + فعل]] | [[I'll help you.]] | سأساعدك. | [[I'll help you]] |
| النفي | [[I won't be late.]] | لن أتأخر. | [[I'll help you]] |

**خطة في ذهنك قبل الكلام؟** [[going to]]. **قرّرت الآن وأنت تتكلم؟** [[will]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I ___ help you with your bag. || سأساعدك في حقيبتك.
- 'll *
- 'm going
- will to
> بعد [[will]] الفعل في أصله دون [[to]]. و [[going]] تحتاج إلى [[to]].
? We ___ to visit Luxor next month. We've got the tickets. || سنزور الأقصر الشهر القادم. معنا التذاكر.
- 're going *
- will
- 'll going
> خطة من قبل، والتذاكر معنا: [[We're going to]].
? I ___ be late. I promise! || لن أتأخر. أعدك!
- won't *
- don't
- not
> نفي [[will]] هو [[won't]].
~~~

## if و when

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[If + مضارع، will]] | [[If it rains, we'll stay at home.]] | إذا أمطرت سنبقى في البيت. | [[If it rains, we'll stay at home]] |
| [[When + مضارع]] | [[When I get home, I'll call you.]] | عندما أصل إلى البيت سأتصل بك. | [[If it rains, we'll stay at home]] |

بعد [[if]] و [[when]] في جملة الشرط أو الوقت لا توجد [[will]]، حتى لو كان الكلام عن الغد. أما [[When]] في أول سؤال عن المستقبل فتأتي بعدها [[will]]: [[When will you come?]]

~~~fill Complete the sentences. (أكمل الجمل)
If you (be) [are] late, I'll wait for you. || إذا تأخرت سأنتظرك.
When she (arrive) [arrives], we'll start. || عندما تصل سنبدأ.
If I see Tom, I (tell) [will tell/'ll tell] him. || إذا رأيت توم فسأخبره.
~~~

## أفعال تأتي قبل الفعل

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[can]] يستطيع | [[I can swim.]] | أستطيع أن أسبح. | [[I can speak a little English]] |
| [[Can I…? / Could I…?]] طلب | [[Could I have the bill?]] | هل يمكنني أن آخذ الحساب؟ | [[Can I have a coffee, please?]] |
| [[must]] يجب | [[You must stop here.]] | يجب أن تتوقف هنا. | [[You mustn't park here]] |
| [[mustn't]] ممنوع | [[You mustn't smoke.]] | التدخين ممنوع. | [[You mustn't park here]] |
| [[have to / has to]] | [[He has to work today.]] | يجب أن يعمل اليوم. | [[You mustn't park here]] |
| [[don't have to]] ليس مضطرًا | [[You don't have to pay.]] | لستَ مضطرًا إلى أن تدفع. | [[You mustn't park here]] |
| [[should]] نصيحة | [[You should see a doctor.]] | ينبغي أن تذهب إلى الطبيب. | [[Take one tablet twice a day]] |
| [[would like + شيء]] | [[I'd like a tea.]] | أريد شايًا. | [[Can I have a coffee, please?]] |
| [[would like to + فعل]] | [[I'd like to book a room.]] | أريد أن أحجز غرفة. | [[Can I have a coffee, please?]] |
| [[like / love / hate + -ing]] | [[I love reading.]] | أحب القراءة. | [[What do you do in your free time?]] |
| [[to + فعل]] لكي | [[I'm here to see Anna.]] | أنا هنا لكي أرى آنا. | [[Is the flat still free?]] |
| [[Let's / Why not + فعل]] | [[Let's go out!]] | هيا نخرج! | [[Let's go to the cinema]] |
| الأمر | [[Open your book. Don't write.]] | افتح كتابك. لا تكتب. | [[Open your book, please]] |

بعد [[can, could, must, should, will]] يأتي الفعل في أصله: دون [[to]]، ودون [[s]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? No parking! You ___ park here. || ممنوع الوقوف! لا تقف هنا.
- mustn't *
- don't have to
- should
> اللافتة تمنع، والمنع [[mustn't]].
? I can ___ a little English. || أستطيع أن أتكلم قليلًا من الإنجليزية.
- speak *
- to speak
- speaks
> بعد [[can]] الفعل في أصله.
? I'd like ___ a room, please. || أريد أن أحجز غرفة من فضلك.
- to book *
- book
- booking
> [[would like]] + [[to]] + الفعل.
? It's Saturday. You ___ get up early. || اليوم السبت. لستَ مضطرًا إلى أن تستيقظ مبكرًا.
- don't have to *
- doesn't have to
- don't must
> مع [[you]] نقول [[don't]]، ولا توجد [[don't must]].
~~~

## يوجد ولا يوجد

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[There is]] + مفرد | [[There's a bank here.]] | يوجد بنك هنا. | [[There's some milk in the fridge]] |
| [[There are]] + جمع | [[There are two shops.]] | يوجد محلّان. | [[There's some milk in the fridge]] |
| السؤال | [[Is there a lift?]] | هل يوجد مصعد؟ | [[There's some milk in the fridge]] |

~~~order Put the words in order. (رتّب الكلمات)
How / many / banks / are / there / in / your / street? || كم بنكًا في شارعك؟
Is / there / a / lift / in / the / hotel? || هل يوجد مصعد في الفندق؟
There / isn't / any / milk / in / the / fridge. || لا يوجد حليب في الثلاجة.
~~~

## قبل الاسم: a و an و the و some و any

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[a]] قبل صوت ساكن | [[a book]] | كتاب | [[What's this? It's a pen]] |
| [[an]] قبل صوت متحرك | [[an umbrella]] | مظلة | [[What's this? It's a pen]] |
| [[the]] لشيء نعرفه | [[Close the door.]] | أغلق الباب. | [[What's this? It's a pen]] |
| دون أداة: كلام عام | [[I like music.]] | أحب الموسيقى. | [[I like chicken]] |
| [[this, that, these, those]] | [[These shoes are nice.]] | هذا الحذاء جميل. | [[What colour is it?]] |
| [[some]] في الجملة المثبتة | [[We need some milk.]] | نحتاج إلى بعض الحليب. | [[There's some milk in the fridge]] |
| [[any]] في النفي والسؤال | [[There isn't any milk.]] | لا يوجد حليب. | [[There's some milk in the fridge]] |
| [[much]] لما لا يُعدّ | [[How much rice?]] | كم من الأرز؟ | [[How much rice do we need?]] |
| [[many]] لما يُعدّ | [[How many eggs?]] | كم بيضة؟ | [[How much rice do we need?]] |
| [[a lot of]] للاثنين | [[a lot of people]] | كثير من الناس | [[There's some milk in the fridge]] |
| [[every / all / both / another]] | [[both my sisters]] | أختاي كلتاهما | [[I've got two brothers]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I've got ___ umbrella. || معي مظلة.
- an *
- a
- some
> [[umbrella]] تبدأ بصوت متحرك، فنقول [[an]].
? There isn't ___ bread. || لا يوجد خبز.
- any *
- some
- a
> في النفي [[any]]. و [[bread]] لا يُعدّ، فلا [[a]].
? How ___ eggs do we need? || كم بيضة نحتاج؟
- many *
- much
- a lot
> البيض يُعدّ: [[many]].
? ___ shoes are nice. || هذا الحذاء جميل.
- These *
- This
- That
> [[shoes]] جمع، فمعها [[These]].
~~~

## الجمع

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| [[+ s]] | [[two books]] | كتابان | [[What's this? It's a pen]] |
| [[+ es]] بعد [[s, x, z, ch, sh]] | [[three boxes]] | ثلاثة صناديق | [[What's this? It's a pen]] |
| حرف ساكن + [[y]] ← [[ies]] | [[two cities]] | مدينتان | [[What's this? It's a pen]] |
| شاذ | [[men, women, children, feet, teeth, people]] | رجال، نساء، أطفال، أقدام، أسنان، أناس | [[I've got two brothers]] |
| لا يُعدّ، دون جمع | [[some bread, some advice]] | خبز، نصائح | [[There's some milk in the fridge]] |

~~~fill Complete the sentences. (أكمل الجمل)
one box, two [boxes] || صندوق واحد، صندوقان
one city, three [cities] || مدينة واحدة، ثلاث مدن
one child, two [children] || طفل واحد، طفلان
one man, five [men] || رجل واحد، خمسة رجال
~~~

## الضمائر والملكية

| قبل الفعل | بعد الفعل | الملكية + الاسم | وحدها |
|---|---|---|---|
| [[I]] | [[me]] | [[my]] | [[mine]] |
| [[you]] | [[you]] | [[your]] | [[yours]] |
| [[he]] | [[him]] | [[his]] | [[his]] |
| [[she]] | [[her]] | [[her]] | [[hers]] |
| [[it]] | [[it]] | [[its]] | |
| [[we]] | [[us]] | [[our]] | [[ours]] |
| [[they]] | [[them]] | [[their]] | [[theirs]] |

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| العمودان الأول والثاني | [[She knows him.]] | هي تعرفه. | [[I'm from Egypt]] و [[Would you like some cake?]] |
| العمودان الثالث والرابع | [[This is my bag. It's mine.]] | هذه حقيبتي. إنها لي. | [[Is this your bag?]] |
| [['s]] للناس | [[Tom's car]] | سيارة توم | [[This is my mother]] |
| [[one / ones]] | [[the red one]] | الأحمر | [[Can I try it on?]] |
| [[some-/any-/no-/every-]] | [[Nobody is home.]] | لا أحد في البيت. | [[Is anybody home?]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This isn't your bag. It's ___. || هذه ليست حقيبتك. إنها لي.
- mine *
- my
- me
> وحدها دون اسم بعدها: [[mine]].
? Can you help ___? || هل يمكنك أن تساعدني؟
- me *
- I
- my
> بعد الفعل [[me]].
? A: Is that Sara's car? B: Yes, it's ___ car. || أ: هل تلك سيارة سارة؟ ب: نعم، إنها سيارتها.
- her *
- hers
- she
> قبل الاسم [[her]]. و [[hers]] تأتي وحدها.
? ___ is at home. The house is empty. || ___ في البيت. البيت فارغ.
- Nobody *
- Anybody
- Somebody
> البيت فارغ، إذن [[Nobody]].
~~~

## الصفات والمقارنة

| الصيغة | مثال | الترجمة | الدرس |
|---|---|---|---|
| قبل الاسم، أو بعد [[be]] | [[a big house / It's big.]] | بيت كبير / إنه كبير. | [[What colour is it?]] |
| صفة قصيرة + [[er than]] | [[cheaper than]] | أرخص من | [[This one is cheaper]] |
| [[more]] + صفة طويلة | [[more expensive than]] | أغلى من | [[This one is cheaper]] |
| [[the + est / the most]] | [[the oldest, the most famous]] | الأقدم، الأشهر | [[The best shop in town]] |
| شاذ | [[better, the best]] | أفضل، الأفضل | [[The best shop in town]] |
| [[as … as]] | [[as tall as my dad]] | طويل مثل أبي | [[This one is cheaper]] |
| [[very, really, quite, too]] | [[It's too small.]] | صغير أكثر من اللازم. | [[She's very friendly]] |
| صفة + [[ly]] = كيف | [[She speaks slowly.]] | تتكلم ببطء. | [[I can speak a little English]] |

~~~fill Complete the sentences. (أكمل الجمل)
Cairo is (big) [bigger] than Alexandria. || القاهرة أكبر من الإسكندرية.
This shirt is (expensive) [more expensive] than that one. || هذا القميص أغلى من ذلك.
It's the (good) [best] restaurant in town. || إنه أفضل مطعم في المدينة.
She drives (slow) [slowly]. || تقود السيارة ببطء.
~~~

## حروف الجر

| المجموعة | الحروف | مثال | الدرس |
|---|---|---|---|
| الوقت | [[at]] للساعة، [[on]] لليوم، [[in]] للشهر والسنة | [[at six, on Monday, in May]] | [[I get up at seven]] |
| المدة | [[from … to, until, for]] | [[from nine to five]] | [[I get up at seven]] |
| المكان | [[in, on, under, next to, between, behind]] | [[under the table]] | [[The keys are under the book]] |
| الحركة | [[to, into, up, down, through, across]] | [[across the road]] | [[Excuse me, where's the station?]] |
| المواصلات | [[by]] دون [[the]] | [[by bus]] | [[I go to work by bus]] |
| غيرها | [[with, without, about, because of]] | [[tea without sugar]] | [[I go to work by bus]] |

~~~fill Complete the sentences. (أكمل الجمل)
The film starts [at] eight. || يبدأ الفيلم في الثامنة.
My birthday is [in] May. || عيد ميلادي في مايو.
We've got English [on] Monday. || عندنا حصة إنجليزية يوم الاثنين.
I go to school [by] bus. || أذهب إلى المدرسة بالحافلة.
~~~

## السؤال وترتيب الجملة

الجملة العادية: **مَن + يفعل + ماذا + أين + متى**. مثال: [[I meet my friends in the park on Friday.]]

| كلمة السؤال | تسأل عن | مثال | الدرس |
|---|---|---|---|
| [[What]] | شيء | [[What do you do?]] | [[Do you work on Fridays?]] |
| [[Where]] | مكان | [[Where does he live?]] | [[Do you work on Fridays?]] |
| [[When / What time]] | وقت | [[What time is it?]] | [[What time is it?]] |
| [[Who / Whose]] | شخص / لمن هذا | [[Whose is this?]] | [[Is this your bag?]] |
| [[Why]] | سبب، والجواب [[because]] | [[Why are you sad?]] | [[I'm tired and hungry]] |
| [[Which]] | أيّ واحد من هذه | [[Which one?]] | [[Can I try it on?]] |
| [[How]] | كيف | [[How do you go to work?]] | [[I go to work by bus]] |
| [[How much / many / old / far / long / often]] | كم، وإلى أي حد | [[How often do you swim?]] | [[How much rice do we need?]] و [[I always have tea in the morning]] |

**السؤال غالبًا:** كلمة السؤال + فعل مساعد ([[do, does, did, is, are, can, will]]) + الشخص + الفعل. إلا إذا كنت تسأل عن الفاعل نفسه، فعندئذٍ لا يوجد فعل مساعد: [[Who works with Mr Baker?]] و [[What happened?]].

**وأدوات الربط:** [[and, but, or, so, because]] من [[I'm tired and hungry]].

~~~order Put the words in order. (رتّب الكلمات)
Where / does / your / brother / live? || أين يسكن أخوك؟
What / time / do / you / get / up? || في أي ساعة تستيقظ؟
Who / lives / in / this / house? || مَن يسكن في هذا البيت؟
How / often / do / you / play / football? || كم مرة تلعب كرة القدم؟
~~~

## أي زمن؟ خمس ثوانٍ وتختار

| الكلمة التي في الجملة | الزمن | مثال |
|---|---|---|
| [[every day, always, usually]] | المضارع البسيط | [[I walk to work every day.]] |
| [[now, at the moment, Look!]] | المضارع المستمر | [[Look! It's raining.]] |
| [[yesterday, last week, in 2020, ago]] | الماضي البسيط | [[I saw him yesterday.]] |
| [[tomorrow, next year]] + خطة | [[going to]] أو المستمر | [[I'm going to buy a car next year.]] |
| قرار الآن، عرض، وعد | [[will]] | [[I'll open the door.]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I ___ him at the station yesterday. || رأيته في المحطة أمس.
- saw *
- see
- am seeing
> [[yesterday]]: الماضي، و [[see]] شاذ.
? Look! It ___. Take your umbrella. || انظر! إنها تمطر. خذ مظلتك.
- 's raining *
- rains
- rained
> [[Look!]]: الآن.
? She usually ___ to work. || تمشي إلى العمل عادةً.
- walks *
- is walking
- walk
> [[usually]]: المضارع البسيط، ومع [[she]] نضيف [[s]].
? Next year I ___ buy a car. || في السنة القادمة سأشتري سيارة.
- 'm going to *
- buy
- bought
> خطة للمستقبل: [[going to]].
~~~

## أكثر ٢٠ خطأ

كلها أخطاء أشخاص يفكرون بالعربية. غطِّ العمود الثاني وصحّح:

| رقم | خطأ | صحيح | لماذا |
|---|---|---|---|
| ١ | [[I from Egypt.]] | [[I'm from Egypt.]] | لا جملة دون فعل |
| ٢ | [[I have twenty years.]] | [[I'm twenty.]] | العمر مع [[be]] |
| ٣ | [[She work in a bank.]] | [[She works in a bank.]] | [[he/she/it + s]] |
| ٤ | [[He doesn't works.]] | [[He doesn't work.]] | الـ [[s]] انتقلت إلى [[does]] |
| ٥ | [[You like tea?]] | [[Do you like tea?]] | السؤال يحتاج إلى [[do]] |
| ٦ | [[Where you live?]] | [[Where do you live?]] | حتى بعد كلمة السؤال |
| ٧ | [[I am agree.]] | [[I agree.]] | [[agree]] فعل وحده |
| ٨ | [[He cooking now.]] | [[He's cooking now.]] | [[-ing]] تحتاج إلى [[is]] |
| ٩ | [[I can to swim.]] | [[I can swim.]] | بعد [[can]] دون [[to]] |
| ١٠ | [[I want go.]] | [[I want to go.]] | [[want]] + [[to]] |
| ١١ | [[a car red]] | [[a red car]] | الصفة قبل الاسم |
| ١٢ | [[two blacks bags]] | [[two black bags]] | الصفة لا تُجمع |
| ١٣ | [[more cheap]] | [[cheaper]] | القصيرة = [[er]] |
| ١٤ | [[I have a good news.]] | [[I have good news.]] | لا يُعدّ |
| ١٥ | [[There is three rooms.]] | [[There are three rooms.]] | جمع |
| ١٦ | [[My father he is a doctor.]] | [[My father is a doctor.]] | الفاعل مرة واحدة |
| ١٧ | [[She is teacher.]] | [[She is a teacher.]] | المهنة قبلها [[a]] |
| ١٨ | [[I didn't went.]] | [[I didn't go.]] | الماضي انتقل إلى [[did]] |
| ١٩ | [[on the morning]] | [[in the morning]] | [[in]] مع الصباح وبعد الظهر والمساء، و [[at night]] في الليل |
| ٢٠ | [[I go to home.]] | [[I go home.]] | [[home]] دون [[to]] |

**أول عشرة منها مشكلتها في الفعل.** إذا لم تعرف من أين تبدأ، فابدأ بالأفعال.

~~~fill Complete the sentences. Avoid the common mistakes. (أكمل الجمل، وتجنّب الأخطاء الشائعة)
There (be) [are] three bedrooms in our flat. || توجد ثلاث غرف نوم في شقتنا.
I want [to] go home now. || أريد أن أذهب إلى البيت الآن.
He (not / work) [doesn't work/does not work] on Saturdays. || لا يعمل أيام السبت.
We usually have dinner [in] the evening. || نتعشّى عادةً في المساء.
~~~

## استمع: الفرق بين الأزمنة

~~~hear
m: I drink coffee every morning. || أشرب القهوة كل صباح.
? When does he drink coffee? || متى يشرب القهوة؟
- every day * || كل يوم
- now || الآن
- yesterday || أمس

f: I'm going to visit my aunt on Friday. || أنوي أن أزور خالتي يوم الجمعة.
? Is the visit finished? || هل انتهت الزيارة؟
- No, it's in the future. * || لا، إنها في المستقبل.
- Yes, it was last Friday. || نعم، كانت يوم الجمعة الماضي.
- She visits her every Friday. || تزورها كل جمعة.

m: Sorry, I can't talk. I'm driving. || آسف، لا أستطيع أن أتكلم. أنا أقود السيارة.
? What is he doing now? || ماذا يفعل الآن؟
- He's driving. * || يقود السيارة.
- He's talking to a friend. || يتكلم مع صديق.
- He's sleeping. || نائم.
~~~

## قلها بصوتك

~~~speak
She works in a bank, but today she isn't working. || تعمل في بنك، لكنها اليوم لا تعمل.
Did you have a good weekend? || هل قضيت عطلة نهاية أسبوع جميلة؟
If it rains, we'll stay at home. || إذا أمطرت سنبقى في البيت.
This one is cheaper, but that one is better. || هذا أرخص، لكن ذلك أفضل.
~~~`,
          deep: {
            why: R`قواعد مستوى A1 كله قليلة. وما يربك ليس عددها، بل أنها شُرحت متفرقة على ١٣ وحدة. عندما تراها متجاورة تلاحظ أن نصف الأخطاء من أمرين فقط: **فعل ناقص** ([[He cooking]])، و **فعل مساعد ناقص** ([[You like?]]).`,
            how: R`قبل أي جملة اسأل ٣ أسئلة بالترتيب: (١) مَن؟ لأجل الـ [[s]] و [[am/is/are]]. (٢) متى؟ لأجل الزمن. (٣) جملة مثبتة أم سؤال أم نفي؟ لأجل الفعل المساعد. والثلاثة معًا تأخذ ثانية واحدة عندما تتعوّد عليها.`,
            when: R`قبل الامتحان بأسبوع، وقبل أي درس في A2، وكلما صحّح لك أحد جملة: ابحث عن صف الخطأ هنا، وضع أمامه علامة. الصف الذي عليه ٣ علامات هو درسك القادم.`,
            mistakes: R`- أن تحفظ الجدول بدل المثال. في الكلام لا يوجد وقت لاستحضار جدول.
- أن تقرأ الصفحة كلها كل يوم. اقرأ الصفوف التي عليها علامة فقط.
- أن تصحّح الخطأ وتكتفي. اكتب بعده ٣ جمل صحيحة من عندك.
- أن تستخدم [[am/is/are]] مع كل فعل: [[I am live]]. إما [[I live]]، وإما [[I'm living]].
- أن تخلط [[mustn't]] بـ [[don't have to]]: الأولى منع، والثانية أنت حر.
- أن تترجم «سـ» و «سوف» دائمًا بـ [[will]]. الخطة = [[going to]]، والموعد = [[I'm meeting]].`
          },
          try: R`اجمع آخر ١٠ جمل كتبتها بالإنجليزية، في أي مكان. صحّحها من جدول الأخطاء العشرين، واكتب بجانب كل جملة رقم الصف. الرقم الذي تكرّر هو ما تدرسه اليوم.`,
          practice: [
            { lvl: 'سريع', t: R`**Put the verbs in the correct form. (ضع الفعل في صيغته الصحيحة)** ضع الفعل الذي بين القوسين في الزمن المناسب:

(١) [[She (work) in a hospital.]] (٢) [[Look! The baby (sleep).]] (٣) [[We (watch) a film yesterday.]] (٤) [[I (travel) to Aswan next month. I have the ticket!]] (٥) [[He (not / like) onions.]] (٦) [[(you / have) a car?]] (٧) [[They (go) to the beach last Friday.]] (٨) [[Your bag is heavy. I (help) you.]] (٩) [[What (you / do) now?]] (١٠) [[We (be) at home last night.]]`,
              done: R`١٠ أفعال، وأمام كل فعل الكلمة التي جعلتك تختاره`,
              sol: R`**الحل والدليل:**

~~~en
She works in a hospital. || (١) تعمل في مستشفى. (عملها: كل يوم)
Look! The baby is sleeping. || (٢) انظر! الطفل نائم. (Look = الآن)
We watched a film yesterday. || (٣) شاهدنا فيلمًا أمس. (yesterday)
I'm going to travel to Aswan next month. || (٤) أنوي أن أسافر إلى أسوان الشهر القادم. (خطة ومعها تذكرة)
He doesn't like onions. || (٥) لا يحب البصل. (رأي ثابت)
Do you have a car? || (٦) هل لديك سيارة؟
They went to the beach last Friday. || (٧) ذهبوا إلى الشاطئ يوم الجمعة الماضي. (last + فعل شاذ)
I'll help you. || (٨) سأساعدك. (قرار الآن)
What are you doing now? || (٩) ماذا تفعل الآن؟
We were at home last night. || (١٠) كنا في البيت ليلة أمس. (we = were)
~~~

**إجابات أخرى صحيحة:** (٤) [[I'm travelling]] لأن التذكرة محجوزة. و (٦) [[Have you got a car?]]

**أكثر خطأين هنا:** [[He doesn't likes]] في (٥)، و [[They goed]] في (٧).` },
            { lvl: 'سريع', t: R`**Put the words in order. (رتّب الكلمات)** (١) [[live / where / you / do / ?]] (٢) [[always / I / at / up / six / get]] (٣) [[is / your / car / this / ?]] (٤) [[red / she / a / has / bag]] (٥) [[don't / fish / I / like]] (٦) [[there / near / is / bank / a / here / ?]] (٧) [[on / football / they / Fridays / play]] (٨) [[you / can / me / help / ?]]`,
              done: R`٨ جمل ترتيبها صحيح، وتبدأ بحرف كبير، وفي آخرها علامة`,
              sol: R`**الترتيب:**

~~~en
Where do you live? || (١) أين تسكن؟
I always get up at six. || (٢) أستيقظ دائمًا في السادسة.
Is this your car? || (٣) هل هذه سيارتك؟
She has a red bag. || (٤) لديها حقيبة حمراء.
I don't like fish. || (٥) لا أحب السمك.
Is there a bank near here? || (٦) هل يوجد بنك قريب من هنا؟
They play football on Fridays. || (٧) يلعبون كرة القدم أيام الجمعة.
Can you help me? || (٨) هل يمكنك أن تساعدني؟
~~~

| رقم | القاعدة |
|---|---|
| (١) | كلمة السؤال + [[do]] + الشخص + الفعل |
| (٢) | [[always]] قبل الفعل، والوقت في النهاية |
| (٣) و (٦) | مع [[be]] يأتي الفعل أولًا |
| (٤) | [[a]] + الصفة + الاسم |
| (٧) | مَن + يفعل + ماذا + متى |
| (٨) | [[me]] بعد الفعل، لا [[I]] |

**في (٧) يصح ترتيب آخر:** [[On Fridays they play football.]] الوقت يمكن أن يأتي في أول الجملة أيضًا.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** في كل جملة خطأ واحد. صحّحه، واكتب رقمه من جدول الأخطاء العشرين إن وُجد فيه:

(١) [[My sister have a new job.]] (٢) [[I am not understand.]] (٣) [[There is two chairs in the room.]] (٤) [[He can plays the piano.]] (٥) [[This is the shop most expensive.]] (٦) [[I was born on May.]] (٧) [[Where did you went?]] (٨) [[I'd like book a table.]] (٩) [[We don't have some milk.]] (١٠) [[She gave I a book.]] (١١) [[If it will rain, we'll stay here.]] (١٢) [[He is engineer.]]`,
              done: R`١٢ جملة صحيحة، وأمام كل جملة سبب في كلمتين`,
              sol: R`**التصحيح:**

~~~en
My sister has a new job. || (١) أختي لديها عمل جديد. (she + has)
I don't understand. || (٢) لا أفهم. (النفي بـ don't)
There are two chairs in the room. || (٣) يوجد كرسيّان في الغرفة. (جمع)
He can play the piano. || (٤) يستطيع أن يعزف على البيانو. (can + الفعل في أصله)
This is the most expensive shop. || (٥) هذا أغلى محل. (قبل الاسم)
I was born in May. || (٦) وُلدت في مايو. (الشهر = in)
Where did you go? || (٧) أين ذهبت؟ (did + go)
I'd like to book a table. || (٨) أريد أن أحجز طاولة. (would like to)
We don't have any milk. || (٩) ليس عندنا حليب. (النفي = any)
She gave me a book. || (١٠) أعطتني كتابًا. (بعد الفعل me)
If it rains, we'll stay here. || (١١) إذا أمطرت سنبقى هنا. (بعد if مضارع)
He is an engineer. || (١٢) هو مهندس. (مهنة + صوت متحرك)
~~~

**من جدول العشرين:** (١) = ٣. و (٢) مثل ٧: [[am]] زائدة. و (٣) = ١٥. و (٧) = ١٨. و (٤) قريبة من ٩: [[can]] والفعل بعدها في أصله. و (١٢) = ١٧، وفوقها [[an]]. والباقي جديد: أضفه إلى جدولك.` },
            { lvl: 'تطبيق', t: R`**Complete with a, an, the, some, any, much, many or – (أكمل بكلمة صغيرة، أو بـ – إذا لم يلزم شيء)**

(١) [[I'd like ____ apple, please.]] (٢) [[Can you close ____ window? I'm cold.]] (٣) [[There aren't ____ eggs in the fridge.]] (٤) [[I love ____ music.]] (٥) [[How ____ brothers have you got?]] (٦) [[How ____ is this shirt?]] (٧) [[We need ____ bread and butter.]] (٨) [[She's ____ actress.]] (٩) [[He goes to work by ____ bus.]] (١٠) [[There's ____ dog in the garden. ____ dog is very big!]]`,
              done: R`١١ فراغًا، وتعرف السبب في كل واحد`,
              sol: R`**الحل:**

~~~en
I'd like an apple, please. || (١) أريد تفاحة من فضلك. (صوت متحرك)
Can you close the window? || (٢) هل يمكنك أن تغلق النافذة؟ (النافذة التي أمامنا)
There aren't any eggs in the fridge. || (٣) لا يوجد بيض في الثلاجة. (نفي. ويصح أيضًا many، بمعنى: لا يوجد بيض كثير)
I love music. || (٤) أحب الموسيقى. (كلام عام، دون أداة)
How many brothers have you got? || (٥) كم أخًا لديك؟ (يُعدّ)
How much is this shirt? || (٦) بكم هذا القميص؟ (سعر)
We need some bread and butter. || (٧) نحتاج إلى بعض الخبز والزبدة. (ودون أداة صحيح أيضًا)
She's an actress. || (٨) هي ممثلة. (مهنة وصوت متحرك)
He goes to work by bus. || (٩) يذهب إلى العمل بالحافلة. (by دون أداة)
There's a dog in the garden. The dog is very big! || (١٠) يوجد كلب في الحديقة. الكلب كبير جدًا!
~~~

**(١٠) هي القاعدة كلها في سطر:** المرة الأولى [[a]]، والمرة الثانية [[the]] لأننا صرنا نعرفه.` },
            { lvl: 'تطبيق', t: R`**Complete the text. One word in each gap. (أكمل النص: كلمة واحدة في كل فراغ)** اقرأ النص كله أولًا:

[[My name (1) ____ Nadia, and I live (2) ____ Alexandria. I've (3) ____ two brothers and a sister. I (4) ____ in a small office near (5) ____ sea. I usually go to work (6) ____ bus, but today I'm (7) ____ because the weather is beautiful. Last Friday we (8) ____ to my uncle's farm. It (9) ____ a great day! We (10) ____ see any cows, but there were a lot (11) ____ ducks. Next month I'm going (12) ____ visit Luxor.]]`,
              done: R`١٢ كلمة، والنص يُقرأ بشكل طبيعي`,
              sol: R`**النص كاملًا:**

~~~en Nadia=f
Nadia: My name is Nadia, and I live in Alexandria. || اسمي نادية، وأسكن في الإسكندرية. (١ و ٢)
Nadia: I've got two brothers and a sister. || لديّ أخوان وأخت. (٣)
Nadia: I work in a small office near the sea. || أعمل في مكتب صغير قريب من البحر. (٤ و ٥)
Nadia: I usually go to work by bus, but today I'm walking because the weather is beautiful. || أذهب إلى العمل عادةً بالحافلة، لكني اليوم أمشي لأن الجو جميل. (٦ و ٧)
Nadia: Last Friday we went to my uncle's farm. It was a great day! || يوم الجمعة الماضي ذهبنا إلى مزرعة عمي. كان يومًا رائعًا! (٨ و ٩)
Nadia: We didn't see any cows, but there were a lot of ducks. || لم نرَ أبقارًا، لكن كان هناك بطّ كثير. (١٠ و ١١)
Nadia: Next month I'm going to visit Luxor. || في الشهر القادم أنوي أن أزور الأقصر. (١٢)
~~~

| الفراغ | الدليل |
|---|---|
| (٧) | [[but today I'm]]: مرة مختلفة عن المعتاد، إذن [[-ing]]. و [[cycling]] أو [[running]] صحيحتان أيضًا: أي شيء بدل الحافلة |
| (٨) | [[Last Friday]]: ماضٍ، و [[go]] شاذ |
| (١٠) | [[any]] بعد الفعل تعني أن الجملة منفية، والزمن ماضٍ |
| (١١) | [[a lot of]] قطعة واحدة |

**(٤) لها حل آخر:** [[am]] صحيحة لغويًا ([[I am in a small office]])، لكن [[work]] أقوى: الجملة التي بعدها عن الطريق إلى العمل. و (٢) يمكن أن تكون [[near]]، لكن [[in]] هي الأكثر استعمالًا.` },
            { lvl: 'تحدي', t: R`**Rewrite the text in the past and in the future. (أعد كتابة النص في الماضي ثم في المستقبل)** أمامك ٥ جمل عن يوم عمر المعتاد. حوّلها مرة إلى أمس، ومرة إلى الغد (خطة):

[[Omar gets up at seven. He has breakfast at home. He doesn't drive to work. He meets his friends at five. They play football.]]`,
              done: R`١٠ جمل: ٥ في الماضي و ٥ بـ [[going to]]`,
              sol: R`**أمس:**

~~~en
Omar got up at seven yesterday. || استيقظ عمر في السابعة أمس.
He had breakfast at home. || تناول الفطور في البيت.
He didn't drive to work. || لم يذهب إلى العمل بالسيارة.
He met his friends at five. || قابل أصدقاءه في الخامسة.
They played football. || لعبوا كرة القدم.
~~~

**والغد:**

~~~en
Omar is going to get up at seven tomorrow. || ينوي عمر أن يستيقظ في السابعة غدًا.
He's going to have breakfast at home. || ينوي أن يتناول الفطور في البيت.
He isn't going to drive to work. || لا ينوي أن يذهب إلى العمل بالسيارة.
He's going to meet his friends at five. || ينوي أن يقابل أصدقاءه في الخامسة.
They're going to play football. || ينوون أن يلعبوا كرة القدم.
~~~

| الفعل | الماضي | بعد [[going to]] |
|---|---|---|
| [[gets up]] | [[got up]] شاذ | [[get up]] |
| [[has]] | [[had]] شاذ | [[have]] |
| [[doesn't drive]] | [[didn't drive]] | [[isn't going to drive]] |
| [[meets]] | [[met]] شاذ | [[meet]] |
| [[play]] | [[played]] | [[play]] |

**لاحظ:** الـ [[s]] تختفي في الزمنين، فهي خاصة بالمضارع البسيط فقط. و [[They're going]] لا [[They's going]].` },
            { lvl: 'تحدي', t: R`**Write ten sentences about your life. (اكتب عشر جمل عن حياتك)** صفحتك أنت: اكتب ورقة واحدة فيها ١٠ جمل عن حياتك، كل جملة تحمل قاعدة من الجداول: (١) [[be]] (٢) [[have got]] (٣) مضارع بالـ [[s]] (٤) المستمر (٥) الماضي (٦) [[going to]] (٧) [[can]] (٨) [[There is / are]] (٩) مقارنة (١٠) [[if]]`,
              done: R`١٠ جمل حقيقية عنك، ولا جملة منقولة من الدرس`,
              sol: R`**صفحة نموذجية:**

~~~en Seif=m
Seif: I'm a student at a college in Giza. || (١) أنا طالب في معهد في الجيزة.
Seif: I've got a little brother. || (٢) لديّ أخ صغير.
Seif: My dad drives a taxi. || (٣) أبي يقود سيارة أجرة.
Seif: I'm writing my grammar page now. || (٤) أكتب صفحة القواعد الخاصة بي الآن.
Seif: I bought a new phone last week. || (٥) اشتريت هاتفًا جديدًا الأسبوع الماضي.
Seif: I'm going to learn to drive this summer. || (٦) أنوي أن أتعلّم القيادة هذا الصيف.
Seif: I can cook eggs and rice. || (٧) أستطيع أن أطبخ البيض والأرز.
Seif: There are two parks near my home. || (٨) توجد حديقتان قريبتان من بيتي.
Seif: English is easier than maths! || (٩) الإنجليزية أسهل من الرياضيات!
Seif: If I pass my exam, I'll have a party. || (١٠) إذا نجحت في الامتحان سأقيم حفلة.
~~~

**لماذا جمل عنك:** ذهنك ينسى [[She works in a bank]] لأنه لا توجد [[she]] ولا يوجد بنك. لكنه لا ينسى أن أباك سائق.

**ماذا تفعل بها:** علّقها بجانب مكتبك. كل يوم غيّر جملة واحدة فقط: من المثبت إلى النفي، أو من جملة إلى سؤال. في ١٠ أيام تكون قد راجعت القواعد كلها مرتين.

**راجع صفحتك:** (١) هل في كل جملة القاعدة المطلوبة برقمها؟ (٢) هل الفعل يناسب الفاعل ([[he works]] و [[they work]])؟ (٣) هل الزمن يناسب كلمة الوقت؟ (٤) هل بدأت كل جملة بحرف كبير وأنهيتها بنقطة؟` },
          ],
          ref: [
            { t: "British Council / EAQUALS Core Inventory: قواعد مستوى A1", url: "https://www.eaquals.org/wp-content/uploads/EAQUALS_British_Council_Core_Curriculum_April2011.pdf" },
            { t: "LanguageCert ESOL handbook: قواعد Preliminary A1", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf" },
            { t: "Cambridge Grammar: British Grammar، الفهرس كامل", url: "https://dictionary.cambridge.org/grammar/british-grammar/" },
          ],
        },
        {
          cmd: "British or American?", title: "بريطانية أم أمريكية؟",
          pre: ["ena1/The sounds of English", "ena1/My birthday is in May", "ena1/My flat has got three rooms"],
          desc: R`هذه الدورة بالإنجليزية البريطانية، لكن معظم الأفلام والألعاب والمواقع أمريكية. هنا الفرق في خمسة أمور: الكلمات ([[flat / apartment]])، والإملاء ([[colour / color]])، والنطق، والتاريخ والوقت، وبعض الجمل. وفي النهاية مقطع صغير يعكس معنى الصفة: [[un-]] كما في [[unhappy]].

القاعدة الوحيدة: الاثنان صحيحان. لكن لا تخلط بينهما في الورقة نفسها.`,
          teach: R`## الموقف: الشقة نفسها باسمين

رنا من القاهرة وتعلّمت الإنجليزية البريطانية. وصديقتها إيما من بوسطن. تتحدثان عن الأشياء نفسها، وكل واحدة بكلمتها:

~~~en Rana=f Emma=f Tom=m
Rana: My new flat is on the second floor, and there's no lift! || شقتي الجديدة في الطابق الثاني، ولا يوجد مصعد!
Emma: A lift? Oh, an elevator! My apartment doesn't have one! || lift؟ آه، تقصدين elevator! شقتي ليس فيها مصعد!
Rana: Are you going on holiday this year? || هل ستسافرين في عطلة هذه السنة؟
Emma: Yes, my vacation is in July. I want to sleep and watch movies. || نعم، عطلتي في يوليو. أريد أن أنام وأشاهد الأفلام.
Rana: Films? Me too! || أفلام؟ وأنا أيضًا!
Tom: You two say the same thing in different words. || أنتما الاثنتان تقولان الشيء نفسه بكلمات مختلفة.
~~~

لخّصها توم. [[flat]] و [[apartment]] هما الشقة نفسها. الذي يتغيّر هو اسمها فقط.

## الكلمات

كلمات الدورة في العمود الأول. والعمود الثاني **تفهمه عندما تسمعه**:

| البريطانية | الأمريكية | المعنى |
|---|---|---|
| [[flat]] | [[apartment]] | شقة |
| [[film]] | [[movie]] | فيلم |
| [[holiday]] | [[vacation]] | عطلة سفر |
| [[lift]] | [[elevator]] | مصعد |
| [[shop]] | [[store]] | محل |
| [[chemist]] | [[drugstore]] أو [[pharmacy]] | صيدلية |
| [[football]] | [[soccer]] | كرة القدم |
| [[autumn]] | [[fall]] | الخريف |
| [[trousers]] | [[pants]] | بنطال |
| [[sweets]] | [[candy]] | حلوى |
| [[biscuit]] | [[cookie]] | بسكويت |
| [[chips]] | [[French fries]] | بطاطس مقلية |
| [[bill]] (في المطعم) | [[check]] | الحساب |
| [[note]] (نقود) | [[bill]] | ورقة نقدية |
| [[mobile]] | [[cell phone]] | هاتف محمول |
| [[motorway]] | [[highway]] أو [[freeway]] | طريق سريع |
| [[underground]] | [[subway]] | مترو الأنفاق |
| [[petrol]] | [[gas]] | بنزين |
| [[queue]] | [[line]] | طابور |
| [[postcode]] | [[zip code]] | الرمز البريدي |
| [[cooker]] | [[stove]] | موقد |
| [[wardrobe]] | [[closet]] | خزانة ملابس |
| [[garden]] | [[yard]] | حديقة البيت |
| [[mum]] | [[mom]] | أمي (في كلام البيت) |
| [[maths]] | [[math]] | الرياضيات |
| [[return ticket]] | [[round-trip ticket]] | تذكرة ذهاب وعودة |

**ست كلمات تسبّب مشكلة حقيقية**، لأن الكلمة موجودة في البلدين بمعنى مختلف:

| الكلمة | في بريطانيا | في أمريكا |
|---|---|---|
| [[pants]] | ملابس داخلية | بنطال |
| [[chips]] | بطاطس مقلية ساخنة | رقائق البطاطس في الكيس (في بريطانيا [[crisps]]) |
| [[football]] | كرة القدم | كرة القدم الأمريكية، باليد |
| [[first floor]] | الطابق الذي فوق الأرضي | الطابق الأرضي |
| [[bill]] | حساب المطعم | ورقة نقدية |
| [[subway]] | نفق تعبر منه الشارع | مترو الأنفاق |

أي إذا حجزت غرفة في لندن في [[first floor]]، فستصعد درجًا. وإذا كانت في نيويورك، فستدخلها من الشارع مباشرة.

~~~en Rana=f Clerk=m في نيويورك
Rana: Excuse me, where's the lift? || من فضلك، أين المصعد؟
Clerk: The elevator? You don't need it. Your room is on the first floor. || المصعد؟ لا تحتاجين إليه. غرفتك في الطابق الأول.
Rana: Yes, but I have two heavy bags! || نعم، لكن معي حقيبتان ثقيلتان!
Clerk: It's just here, next to the front door. || إنها هنا تمامًا، بجانب باب المدخل.
Rana: Oh! In Britain, that's the ground floor. || آه! في بريطانيا هذا اسمه ground floor.
~~~

~~~fill Write the British word. (اكتب الكلمة البريطانية)
pants → [trousers] || بنطال
gas → [petrol] || بنزين
line → [queue] || طابور
cookie → [biscuit] || بسكويت
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In a London restaurant: "Can I have the ___, please?" || في مطعم في لندن: «الحساب من فضلك».
- bill *
- check
- note
> في بريطانيا حساب المطعم [[bill]]. و [[check]] أمريكية، و [[note]] ورقة نقدية.
? In London, the floor at street level is the ___ floor. || في لندن، الطابق الذي على مستوى الشارع هو الطابق ___.
- ground *
- first
- second
> في بريطانيا [[ground floor]] هو الأرضي، و [[first floor]] فوقه.
~~~

## الإملاء

خمسة أنماط تغطي معظم ما ستراه:

| النمط | البريطانية | الأمريكية |
|---|---|---|
| [[-our / -or]] | [[colour, favourite, neighbour]] | [[color, favorite, neighbor]] |
| [[-re / -er]] | [[centre, theatre, metre, litre]] | [[center, theater, meter, liter]] |
| [[-ll- / -l-]] قبل [[-ing, -ed, -er]] | [[travelling, traveller]] | [[traveling, traveler]] |
| [[-ogue / -og]] | [[dialogue]] | [[dialog]] |
| كلمات منفردة | [[grey, programme, cheque, licence]] | [[gray, program, check, license]] |

و [[practise]] فعل و [[practice]] اسم في بريطانيا (من [[I can speak a little English]]). وفي أمريكا الاثنان [[practice]].

**في الامتحان:** التزم بإملاء واحد. اكتب بالإملاء الذي تعلّمته هنا من أول الورقة إلى آخرها، حتى لا تكتب [[colour]] في سطر و [[center]] في السطر الذي يليه.

~~~fill Write the British spelling. (اكتب الإملاء البريطاني)
We met in the city (center) [centre]. || تقابلنا في وسط المدينة.
He's (traveling) [travelling] to Spain next week. || سيسافر إلى إسبانيا الأسبوع القادم.
The (theater) [theatre] is near the station. || المسرح قريب من المحطة.
My (neighbor) [neighbour] is a doctor. || جاري طبيب.
~~~

## النطق

أربعة فروق ستسمعها في أي فيلم:

| الفرق | مثال | البريطانية | الأمريكية |
|---|---|---|---|
| [[r]] في آخر الكلمة | [[car]] | /kɑː/ «كاه» | /kɑːr/ «كار» |
| [[a]] في كلمات معيّنة | [[class]] | /klɑːs/ «كلاس» طويلة | /klæs/ قصيرة، مثل [[a]] في [[cat]] |
| [[t]] بين صوتين متحركين | [[water]] | /ˈwɔːtə/ بتاء واضحة | التاء قريبة من «د» |
| كلمات منفردة | [[tomato]] | /təˈmɑːtəʊ/ | /təˈmeɪtoʊ/ |

وآخر حرف في الأبجدية: [[Z]] اسمه [[zed]] في بريطانيا و [[zee]] في أمريكا. إذا كان في اسمك [[Z]] مثل زياد، فهذا يُحدث فرقًا وأنت تتهجّاه.

الأصوات المسجّلة في الدورة بريطانية. لا تقلق إذا كانت أذنك تفهم الأمريكية أسهل: هذا من الأفلام، ومع قليل من الاستماع ستفهم الاثنتين.

~~~speak بالنطق البريطاني
My car is near the park. || سيارتي قريبة من الحديقة.
Can I have a glass of water? || هل يمكنني أن آخذ كوبًا من الماء؟
We have tomatoes and bananas. || عندنا طماطم وموز.
My name is Ziad. That's Z, I, A, D. || اسمي زياد. يُكتب Z, I, A, D.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In Britain, the last letter of the alphabet is called ___. || في بريطانيا، يُسمّى آخر حرف في الأبجدية ___.
- zed *
- zee
- zet
> [[zed]] في بريطانيا، و [[zee]] في أمريكا.
? In British English, you don't hear the letter r in ___. || في البريطانية لا تسمع حرف r في ___.
- car *
- red
- rain
> الـ [[r]] في آخر الكلمة لا تُنطق في البريطانية. وفي أول الكلمة تُنطق دائمًا.
~~~

## التاريخ والوقت

هذا هو الفرق الوحيد الذي قد يُضيّع عليك طائرة. التاريخ بالأرقام:

| | بريطانيا | أمريكا |
|---|---|---|
| الترتيب | يوم / شهر / سنة | **شهر** / يوم / سنة |
| ٤ يوليو ٢٠٢٦ | [[4/7/2026]] | [[7/4/2026]] |
| كتابةً | [[4 July 2026]] | [[July 4, 2026]] |
| كلامًا | [[the fourth of July]] | [[July fourth]] |

**رأيت [[5/6/2026]]؟** في موقع بريطاني = ٥ يونيو. في موقع أمريكي = ٦ مايو. والرقم وحده لن يخبرك. الحل: اكتب الشهر **بالحروف** في أي حجز: [[5 June 2026]].

الوقت:

| | بريطانيا | أمريكا |
|---|---|---|
| ٦:١٥ | [[quarter past six]] | [[quarter after six]] أيضًا |
| عطلة نهاية الأسبوع | [[at the weekend]] | [[on the weekend]] |
| من يوم إلى يوم | [[Monday to Friday]] | [[Monday through Friday]] أيضًا |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? On a British website, 5/6/2026 is the fifth of ___. || في موقع بريطاني، 5/6/2026 هو الخامس من ___.
- June *
- May
- July
> في بريطانيا اليوم أولًا، ثم الشهر: ٦ = يونيو.
? (British English) See you ___ the weekend! || أراك في عطلة نهاية الأسبوع!
- at *
- on
- in
> البريطانية [[at the weekend]]، والأمريكية [[on the weekend]].
? (British English) It's quarter ___ six. (٦:١٥) || الساعة السادسة والربع.
- past *
- after
- to
> البريطانية [[quarter past six]]. و [[quarter to six]] تعني ٥:٤٥.
~~~

## جمل بسيطة تتغيّر

| البريطانية أكثر | الأمريكية أكثر | الترجمة |
|---|---|---|
| [[I've got a car.]] | [[I have a car.]] | عندي سيارة. |
| [[Have you got a pen?]] | [[Do you have a pen?]] | هل معك قلم؟ |
| [[I'm fine, thanks.]] | [[I'm good, thanks.]] | أنا بخير، شكرًا. |
| [[I live in Park Street.]] | [[I live on Park Street.]] | أسكن في شارع بارك. |

العمودان «أكثر» لا «فقط»: البريطاني يفهم [[I have a car]] ويقولها، والعكس.

~~~order Put the words in order. (رتّب الكلمات)
Have / you / got / a / mobile? || هل معك هاتف محمول؟
My / sister / has / got / two / children. || أختي لديها طفلان.
I / live / in / Park / Street. || أسكن في شارع بارك.
~~~

## un-: عكس الصفة

مقطع من حرفين في أول الصفة يقلب معناها. وهذا ليس بريطانيًا ولا أمريكيًا: الاثنان يستخدمانه.

| الصفة | العكس | المعنى |
|---|---|---|
| [[happy]] | [[unhappy]] | غير سعيد، حزين |
| [[usual]] | [[unusual]] | غير عادي، غريب |
| [[healthy]] | [[unhealthy]] | غير صحي |
| [[friendly]] | [[unfriendly]] | غير ودود |
| [[kind]] | [[unkind]] | قاسٍ، غير لطيف |
| [[well]] (صحته جيدة) | [[unwell]] | مريض، متوعّك |
| [[important]] | [[unimportant]] | غير مهم |

~~~en
He's unhappy because his cat is lost. || هو حزين لأن قطته ضائعة.
That's an unusual name! Where are you from? || هذا اسم غير عادي! من أين أنت؟
Chips every day? That's very unhealthy. || بطاطس مقلية كل يوم؟ هذا مضرّ جدًا بالصحة.
I'm sorry, I can't come today. I feel unwell. || آسف، لا أستطيع أن آتي اليوم. أشعر بتوعّك.
~~~

**٣ أمور انتبه إليها:**

1. **[[a]] تصير [[an]]:** [[a usual day]]، لكن [[an unusual day]]. لأن [[unusual]] تبدأ بصوت «أ»، و [[usual]] تبدأ بصوت «يو».
2. **ليست مع كل صفة:** لا توجد [[ungood]] ولا [[unbig]]. عكسهما كلمتان منفردتان: [[bad]] و [[small]].
3. **ليس كل [[un-]] عكسًا:** [[under]] و [[uncle]] و [[until]] و [[understand]] كلمات كاملة.

> كلمات أخرى عكسها بمقطع آخر: [[possible / impossible]]، و [[correct / incorrect]]. احفظها كما هي، ولا تركّبها.

إذا لم تكن متأكدًا، فـ [[not]] صحيحة دائمًا: [[He isn't happy.]]

~~~fill Complete with the opposite. (أكمل بعكس الصفة: كلمة تبدأ بـ un)
His cat is lost, so he's (not happy) [unhappy]. || قطته ضائعة، لذلك هو حزين.
Sweets every day are (not healthy) [unhealthy]. || الحلوى كل يوم غير صحية.
I can't come to work. I feel (not well) [unwell]. || لا أستطيع أن آتي إلى العمل. أشعر بتوعّك.
Snow in Cairo? That's (not usual) [unusual]! || ثلج في القاهرة؟ هذا غير عادي!
~~~

## استمع: بريطاني أم أمريكي؟

صوت الموقع بريطاني، فالكلمات هنا هي التي تخبرك:

~~~hear
m: I live in a small apartment, and I take the elevator every day. || أسكن في شقة صغيرة، وأصعد بالمصعد كل يوم.
? Where do people say it like this? || أين يقول الناس ذلك بهذه الطريقة؟
- in Britain || في بريطانيا
- in America * || في أمريكا
- in both countries || في البلدين

f: Mum, where are my grey trousers? || أمي، أين بنطالي الرمادي؟
? Where do people say it like this? || أين يقول الناس ذلك بهذه الطريقة؟
- in Britain * || في بريطانيا
- in America || في أمريكا
- in both countries || في البلدين

m: We're going on vacation in the fall. || سنسافر في عطلة في الخريف.
? When are they travelling? || متى سيسافرون؟
- in spring || في الربيع
- in autumn * || في الخريف
- in summer || في الصيف
~~~

## القرار: أيّهما أتكلم؟

| حالتك | اختر |
|---|---|
| ستدخل امتحان Pearson أو LanguageCert أو Trinity | استمر بالبريطانية كما في الدورة |
| عملك مع شركة أمريكية | تعلّم كلمات العمود الثاني، وثبّت الإملاء الأمريكي على الحاسوب |
| تشاهد فقط | افهم الاثنتين، وتكلّم بما يأتيك بسهولة |

**لن يحاسبك أحد على كلمة.** [[movie]] مفهومة في لندن، و [[film]] مفهومة في نيويورك. الذي يبدو غريبًا هو الخلط في الكتابة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? (British English, in the exam) My favourite ___ is blue. || لوني المفضّل الأزرق.
- colour *
- color
- colours
> [[favourite]] بريطانية، فيجب أن تكون [[colour]] بريطانية أيضًا. و [[colours]] جمع لا يناسب [[is]].
? (British English) We watched a ___ at the cinema last night. || شاهدنا فيلمًا في السينما ليلة أمس.
- film *
- movie
- films
> [[cinema]] بريطانية، فالكلمة المناسبة [[film]]. و [[films]] جمع لا يأتي بعد [[a]].
~~~`,
          deep: {
            why: R`انتقل الناس من بريطانيا إلى أمريكا منذ مئات السنين، واستمرت كل لغة في طريقها. وأشياء مثل المصعد والبنزين والسينما ظهرت بعد أن افترقوا، فسمّاها كل بلد باسم خاص. لذلك معظم الفروق في **الأشياء الجديدة**: المواصلات والبيت والأكل الجاهز، لا في [[mother]] و [[water]] و [[go]].`,
            how: R`لا تحفظ الجدول كأنه كلمتان جديدتان. كل كلمة عندك أصلًا في الدورة بالبريطانية، فاصنع بطاقة واحدة: على وجهها [[flat]]، وعلى ظهرها «شقة، وفي أمريكا [[apartment]]». هكذا تضيف المعلومة إلى شيء موجود.`,
            when: R`وأنت تشاهد فيلمًا، وأنت تحجز في موقع (التاريخ!)، وأنت تقرأ مقاس ملابس أو وصفة طعام، وأنت تتهجّى اسمك لشخص أمريكي. وفي الامتحان: وأنت تراجع الإملاء في النهاية.`,
            mistakes: R`- [[5/6]] في حجز دون أن تتأكد من ترتيب اليوم والشهر.
- [[I like your pants!]] لشخص في لندن. قل [[trousers]].
- الخلط في الرسالة نفسها: [[My favourite color]]. اختر واحدًا.
- أن تظن أن أحدهما خطأ. قد يصحّح معلّم بريطاني [[color]]، لكن الكلمة نفسها صحيحة في بلدها.
- [[unhappy]] بحرفي [[n]]: هي [[un + happy]]، إذن [[n]] واحدة فقط بعد [[u]].
- [[a unusual]]: الصحيح [[an unusual]].
- [[He's not unhappy]] وأنت تقصد أنه حزين. معناها «ليس حزينًا».`
          },
          try: R`شاهد ٥ دقائق من أي فيلم أو مسلسل أمريكي. اكتب ٣ كلمات سمعتها ولها كلمة أخرى في الدورة. ثم افتح إعدادات هاتفك: هل لغته [[English (UK)]] أم [[English (US)]]؟ انظر إلى شكل التاريخ فيها.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the British word. (اكتب الكلمة البريطانية)** اكتب الكلمة البريطانية أمام كل كلمة: (١) [[apartment]] (٢) [[movie]] (٣) [[vacation]] (٤) [[elevator]] (٥) [[fall]] (٦) [[candy]] (٧) [[soccer]] (٨) [[subway]] (٩) [[store]] (١٠) [[mom]]`,
              done: R`١٠ كلمات دون أن تنظر إلى الجدول`,
              sol: R`**الحل، وكل كلمة في جملة بريطانية:**

~~~en
My flat is near the park. || (١) شقتي قريبة من الحديقة.
Let's watch a film. || (٢) هيا نشاهد فيلمًا.
We're going on holiday in June. || (٣) سنسافر في عطلة في يونيو.
The lift isn't working. || (٤) المصعد لا يعمل.
It's cold in autumn. || (٥) الجو بارد في الخريف.
The children love sweets. || (٦) الأطفال يحبون الحلوى.
He plays football on Fridays. || (٧) يلعب كرة القدم أيام الجمعة.
I take the underground to work. || (٨) أذهب إلى العمل بمترو الأنفاق.
This shop is very expensive. || (٩) هذا المحل غالٍ جدًا.
My mum is a nurse. || (١٠) أمي ممرضة.
~~~

**(٥) لا علاقة لها بمعنى «يسقط»** إلا في الأصل: في أمريكا [[fall]] فصل، وفي البلدين [[fall]] فعل أيضًا.` },
            { lvl: 'سريع', t: R`**Rewrite in British spelling. (أعد الكتابة بالإملاء البريطاني)** (١) [[My favorite color is gray.]] (٢) [[The theater is in the center.]] (٣) [[She loves traveling.]] (٤) [[It's two meters long.]] (٥) [[My neighbor has a driver's license.]]`,
              done: R`٨ كلمات تغيّرت في ٥ جمل`,
              sol: R`**بالبريطانية:**

~~~en
My favourite colour is grey. || (١) لوني المفضّل الرمادي.
The theatre is in the centre. || (٢) المسرح في وسط المدينة.
She loves travelling. || (٣) تحب السفر.
It's two metres long. || (٤) طوله متران.
My neighbour has a driving licence. || (٥) جاري لديه رخصة قيادة.
~~~

| الجملة | ما تغيّر |
|---|---|
| (١) | [[favourite, colour, grey]] |
| (٢) | [[theatre, centre]] |
| (٣) | [[travelling]] بحرفي [[l]] |
| (٤) | [[metres]] |
| (٥) | [[neighbour]]، والرخصة كلها اسمها [[driving licence]] |

العدد: ٣ + ٢ + ١ + ١ + ١ = ٨ كلمات تغيّر إملاؤها، وفوقها اسم الرخصة.` },
            { lvl: 'تطبيق', t: R`**Write the date in Arabic. (اكتب التاريخ بالعربية)** أمامك ٥ مواقف. اكتب اليوم والشهر بالعربية، وإذا لم يمكن أن تعرفه فقل لماذا:

(١) حجز فندق في لندن: [[3/8/2026]] (٢) تذكرة من نيويورك: [[3/8/2026]] (٣) رسالة من صديق أمريكي: [[See you on 12/25!]] (٤) ورقة دون اسم البلد: [[25/6/2026]] (٥) ورقة دون اسم البلد: [[6/7/2026]]`,
              done: R`٤ تواريخ، وسبب واحد لـ «لا يمكن أن أعرف»`,
              sol: R`| رقم | التاريخ | لماذا |
|---|---|---|
| (١) | ٣ أغسطس | بريطانيا: اليوم أولًا |
| (٢) | ٨ مارس | أمريكا: الشهر أولًا |
| (٣) | ٢٥ ديسمبر | لا يوجد شهر ٢٥، إذن ١٢ هو الشهر |
| (٤) | ٢٥ يونيو | للسبب نفسه: ٢٥ لا بد أن يكون يومًا، إذن الترتيب بريطاني |
| (٥) | **لا يمكن أن تعرف** | الرقمان أقل من ١٣: ٦ يوليو أو ٧ يونيو |

**في (٥) اسأل، ولا تخمّن:**

~~~en You=f Clerk=m
You: Excuse me, is that the sixth of July or the seventh of June? || من فضلك، هل هذا ٦ يوليو أم ٧ يونيو؟
Clerk: It's the seventh of June. || إنه ٧ يونيو.
You: Thank you. Can you write the month in letters, please? || شكرًا. هل يمكنك أن تكتب الشهر بالحروف من فضلك؟
~~~

**القاعدة:** إذا كان أحد الرقمين أكبر من ١٢، فهو اليوم. وإذا كان الاثنان ١٢ أو أقل، فلا بد أن تعرف البلد.` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ الرسالتين، وأجب، ثم اكتب الكلمات التي كشفت كل رسالة.

~~~read الرسالة الأولى
Hi! We're here! Our apartment is small, but it's near the subway. || مرحبًا! وصلنا! شقتنا صغيرة، لكنها قريبة من مترو الأنفاق.
Yesterday we went to a big store and bought some candy for Mom. || أمس ذهبنا إلى محل كبير واشترينا حلوى لأمي.
Today we're going to the movies. See you on 10/30! || اليوم سنذهب إلى السينما. نراكم في ٣٠ أكتوبر!
? Where is the writer? || أين الكاتب؟
- in London || في لندن
- in New York * || في نيويورك
- in Cairo || في القاهرة
~~~

~~~read الرسالة الثانية
Hello from our holiday! Our flat is on the fourth floor, and the lift is broken! || تحية من عطلتنا! شقتنا في الطابق الرابع، والمصعد معطّل!
My favourite place is the old theatre in the town centre. || مكاني المفضّل المسرح القديم في وسط البلدة.
We're coming home on the thirtieth of October. || سنعود إلى البيت في ٣٠ أكتوبر.
? Where is the writer? || أين الكاتب؟
- in London * || في لندن
- in New York || في نيويورك
- in Chicago || في شيكاغو
~~~`,
              done: R`٥ كلمات على الأقل من كل رسالة`,
              sol: R`| | الأولى (أمريكا) | الثانية (بريطانيا) |
|---|---|---|
| الكلمات | [[apartment, subway, store, candy, Mom, the movies]] | [[holiday, flat, lift]] |
| الإملاء | | [[favourite, theatre, centre]] |
| التاريخ | [[10/30]]: الشهر أولًا | [[the thirtieth of October]] |

**الفخ:** [[Mom]] يفرّقها عن [[Mum]] حرف واحد فقط. و [[10/30]] وحدها كانت تكفي: لا يوجد شهر ٣٠.

**الأولى بعد تحويلها إلى البريطانية:**

~~~en
Our flat is small, but it's near the underground. || شقتنا صغيرة، لكنها قريبة من مترو الأنفاق.
Yesterday we went to a big shop and bought some sweets for Mum. || أمس ذهبنا إلى محل كبير واشترينا حلوى لأمي.
Today we're going to the cinema. || اليوم سنذهب إلى السينما.
~~~` },
            { lvl: 'تطبيق', t: R`**Write the opposite. (اكتب عكس الصفة)** اكتب عكس الصفة التي بين القوسين، بـ [[un-]] أو بكلمة أخرى: (١) [[She's very (happy) in her new job.]] (٢) [[It's (usual) to see snow in Cairo.]] (٣) [[This soup isn't good. It's (good)!]] (٤) [[The waiter was (friendly).]] (٥) [[Cola every day is (healthy).]] (٦) [[My flat isn't big. It's (big).]] (٧) [[He's at home today. He's (well).]] (٨) [[Don't say that! It's (kind).]]`,
              done: R`٨ صفات، منها ٢ دون [[un-]]`,
              sol: R`**الحل:**

~~~en
She's very unhappy in her new job. || (١) هي تعيسة جدًا في عملها الجديد.
It's unusual to see snow in Cairo. || (٢) ليس من المعتاد أن ترى الثلج في القاهرة.
This soup isn't good. It's bad! || (٣) هذا الحساء ليس جيدًا. إنه سيئ!
The waiter was unfriendly. || (٤) كان النادل غير ودود.
Cola every day is unhealthy. || (٥) الكولا كل يوم غير صحية.
My flat isn't big. It's small. || (٦) شقتي ليست كبيرة. إنها صغيرة.
He's at home today. He's unwell. || (٧) هو في البيت اليوم. إنه متوعّك.
Don't say that! It's unkind. || (٨) لا تقل ذلك! هذا قاسٍ.
~~~

**(٣) و (٦) دون [[un-]]:** عكس [[good]] و [[big]] كلمتان منفردتان.

**ويصح أيضًا:** [[sad]] في (١)، و [[ill]] في (٧).

**في النطق** لا يقع النبر على [[un-]]: /ʌnˈhæpi/. المقطع القوي هو مقطع الكلمة الأصلية.` },
            { lvl: 'تحدي', t: R`**Write one message in British and American English. (اكتب رسالة واحدة بالبريطانية ثم بالأمريكية)** اكتب رسالة من ٣٠ إلى ٤٠ كلمة لصديقك عن عطلتك: أين تسكن، وأين ذهبت، ومتى تعود. مرة بالبريطانية، ومرة بالأمريكية. ويجب أن تتغيّر ٥ كلمات على الأقل.`,
              done: R`رسالتان، و ٥ فروق تحتها خط، ولا خلط في أي منهما`,
              sol: R`**البريطانية:**

~~~en رسالة بريطانية (٣٥ كلمة)
m: Hi Paul, || مرحبًا يا بول،
m: I'm on holiday in London. My flat is in the city centre, and it has a lift! || أنا في عطلة في لندن. شقتي في وسط المدينة، وفيها مصعد!
m: Yesterday I saw a film and ate some chips. || أمس شاهدت فيلمًا وأكلت بطاطس مقلية.
m: See you on 9 October. Love, Adam || أراك في ٩ أكتوبر. مع حبي، آدم
~~~

**والأمريكية:**

~~~en رسالة أمريكية (٣٦ كلمة)
m: Hi Paul, || مرحبًا يا بول،
m: I'm on vacation in New York. My apartment is in the city center, and it has an elevator! || أنا في عطلة في نيويورك. شقتي في وسط المدينة، وفيها مصعد!
m: Yesterday I saw a movie and ate some fries. || أمس شاهدت فيلمًا وأكلت بطاطس مقلية.
m: See you on October 9. Love, Adam || أراك في ٩ أكتوبر. مع حبي، آدم
~~~

| البريطانية | الأمريكية |
|---|---|
| [[on holiday]] | [[on vacation]] |
| [[flat]] | [[apartment]] |
| [[centre]] | [[center]] |
| [[a lift]] | [[an elevator]]: و [[a]] صارت [[an]] |
| [[film]] | [[movie]] |
| [[chips]] | [[fries]] |
| [[9 October]] | [[October 9]] |

**سبعة فروق.** وقواعد الجملة هي نفسها في الاثنتين، وهذا ما يطمئن: أنت لا تتعلم لغتين.` },
          ],
          ref: [
            { t: "Cambridge Grammar: British and American English", url: "https://dictionary.cambridge.org/grammar/british-grammar/british-and-american-english" },
            { t: "Cambridge Grammar: Dates (ترتيب اليوم والشهر)", url: "https://dictionary.cambridge.org/grammar/british-grammar/dates" },
            { t: "Cambridge Grammar: Prefixes (un- وأخواتها)", url: "https://dictionary.cambridge.org/grammar/british-grammar/prefixes" },
            { t: "Cambridge Grammar: Spelling", url: "https://dictionary.cambridge.org/grammar/british-grammar/spelling" },
          ],
        },
        {
          cmd: "Mock exam 1: Pearson", title: "امتحان تجريبي كامل على نمط Pearson",
          pre: ["ena1/Exam: short messages and dictation", "ena1/Exam: people in pictures", "ena1/Exam: my day", "ena1/Exam: at the café", "ena1/Exam: find the differences", "ena1/Exam: on the road", "ena1/Exam: at the doctor's", "ena1/Exam: work and study"],
          desc: R`ورقة Pearson A1 Foundation كاملة: ٩ أقسام مكتوبة في ساعة وربع من ٧٥ درجة، ثم قسمان للكلام في ٣ دقائق ونصف من ٢٥. الترتيب نفسه، وعدد الأسئلة نفسه، والدرجات نفسها. والنصوص كلها جديدة. كل قسم تمرين، والإجابات مع السبب والفخ.

لا يوجد شرح للأقسام هنا: لكل قسم درس شرحناه فيه، واسمه مكتوب أمامه. هنا تمتحن.`,
          teach: R`## الموقف: ورقة أمامك، وسمّاعة على أذنك

هذا امتحان، لا درس. خصّص له ساعتين: ساعة وربعًا للمكتوب، ودقائق للكلام، والباقي للتصحيح. أحضر ورقة وقلمًا وساعة، وأغلق الهاتف إلا هذه الصفحة.

في أول القاعة يقول المراقب كلامًا يشبه هذا. افهمه دون أن تنظر إلى الترجمة:

~~~en Teacher=f Student=m قبل الامتحان
Teacher: Good morning, everyone. Please put your phones in your bags. || صباح الخير جميعًا. ضعوا هواتفكم في حقائبكم من فضلكم.
Teacher: Write your name on the first page. Don't open the exam now. || اكتبوا أسماءكم على الصفحة الأولى. لا تفتحوا الامتحان الآن.
Student: Excuse me, can I use a dictionary? || من فضلكِ، هل يمكنني أن أستخدم قاموسًا؟
Teacher: No, I'm sorry, you can't. You need a pen, and that's all. || لا، آسفة، لا يمكنك. تحتاج إلى قلم، وهذا كل شيء.
Student: OK. How long is the exam? || حسنًا. كم مدة الامتحان؟
Teacher: It's one hour and fifteen minutes. || ساعة وربع.
~~~

## الورقة كلها

| القسم | المهارة | المطلوب | الدرجة | شرحناه في |
|---|---|---|---|---|
| 1 | الاستماع | ١٠ تسجيلات، **مرة واحدة**، وتختار صورة من ٣ | ١٠ | [[Exam: find the differences]] |
| 2 | الاستماع والكتابة | إملاء، مرتين | ١٠ | [[Exam: short messages and dictation]] |
| 3 | الاستماع | تسجيلان، مرتين، ٥ فراغات لكل تسجيل | ١٠ | [[Exam: my day]] |
| 4 | القراءة | ٥ نصوص قصيرة، في كل منها كلمة ناقصة | ٥ | [[Exam: on the road]] |
| 5 | القراءة | ٥ نصوص، ولكل نص ٣ صور | ٥ | [[Exam: people in pictures]] |
| 6 | القراءة | نصّان، و ٤ أسئلة على كل نص | ٨ | [[Exam: work and study]] |
| 7 | القراءة | نص واحد، و ٧ فراغات في ملاحظات | ٧ | [[Exam: at the doctor's]] |
| 8 | الكتابة | رسالة عن نص القسم 7، من ٣٠ إلى ٥٠ كلمة | ١٠ | [[Exam: plans and letters]] |
| 9 | الكتابة | تكتب عن صورة من اثنتين، من ٥٠ إلى ٨٠ كلمة | ١٠ | [[Exam: people in pictures]] |
| | | **المكتوب: ساعة وربع** | **٧٥** | |
| 11 | الكلام | تصف صورة، دقيقتان | | [[Exam: people in pictures]] |
| 12 | الكلام | تمثيل أدوار ببطاقة، دقيقة ونصف | | [[Exam: at the café]] |
| | | **الكلام: ٣ دقائق ونصف** | **٢٥** | |

**أين القسم 10؟** يقول الدليل إنه غير موجود في هذا المستوى. في A1 يبدأ الكلام من القسم 11 مباشرة.

لكل مهارة من المهارات الأربع ٢٥ درجة: الاستماع ٢٥، والقراءة ٢٥، والكتابة ٢٥، والكلام ٢٥. المجموع ١٠٠.

جمل التعليمات في الورقة قصيرة، فاعرفها قبل الامتحان:

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ the correct picture. || اختر الصورة الصحيحة.
- Choose *
- Chose
- Choosing
> التعليمات أوامر، والأمر هو الفعل في أصله: [[Choose]].
? Write ___ 30 and 50 words. || اكتب ___ ٣٠ و ٥٠ كلمة.
- between *
- from
- to
> مع [[and]] نقول [[between]]. ومع [[from]] نقول [[to]]: [[from 30 to 50]].
? You will hear the recording ___. || ستسمع التسجيل مرتين.
- twice *
- two
- second
> «مرتين» = [[twice]].
~~~

## كيف تقسّم الساعة والربع

يقول الدليل ٧٥ دقيقة للمكتوب كله، ولا يقول كم لكل قسم. هذا التقسيم اقتراح منا:

| الأقسام | الوقت |
|---|---|
| الاستماع (1 و 2 و 3) | التسجيل هو الذي يحدّده. احسبه نحو ٢٥ دقيقة |
| القراءة (4 و 5 و 6 و 7) | ٢٥ دقيقة |
| الكتابة (8 و 9) | ٢٠ دقيقة |
| المراجعة | ٥ دقائق: الحروف الكبيرة، والـ [[s]]، وعدد الكلمات |

**إذا أوقفك سؤال قراءة دقيقة، فاتركه.** درجته واحدة، ودرجة الكتابة عشرون.

~~~order Put the words in order. (رتّب الكلمات)
How / long / is / the / exam? || كم مدة الامتحان؟
Don't / use / a / dictionary. || لا تستخدم قاموسًا.
You / have / twenty / minutes / for / writing. || لديك عشرون دقيقة للكتابة.
~~~

## الدرجات: ٧٥ للمكتوب و ٢٥ للكلام

**الأقسام 1 و 3 و 4 و 5 و 6 و 7:** كل إجابة صحيحة بدرجة، والإجابة إما صحيحة وإما خطأ. لا يوجد نصف درجة.

**القسم 2:** ٥ للاستماع و ٥ للكتابة.

**القسمان 8 و 9:** تُقيَّم الكتابة على خمسة أمور:

| المعيار | ماذا يسأل |
|---|---|
| [[Range]] المدى | هل عندك كلمات وجمل بسيطة عن نفسك وعن مواقف مألوفة؟ |
| [[Accuracy]] الصحة | هل القواعد البسيطة سليمة ولو كانت فيها أخطاء؟ |
| [[Coherence and cohesion]] الربط | هل تربط بكلمات مثل [[and]] و [[then]]؟ |
| [[Orthographic control]] الإملاء | هل الكلمات المألوفة والعنوان والجنسية مكتوبة صحيحة؟ |
| [[Written interaction]] التواصل | هل تطلب معلومة شخصية أو تذكرها في الرسالة؟ |

**والكلام** (القسمان 11 و 12 معًا من ٢٥) على خمسة أمور أخرى:

| المعيار | ماذا يسأل |
|---|---|
| [[Fluency]] الطلاقة | هل تخرج الجمل القصيرة، حتى لو فيها توقفات؟ |
| [[Interaction]] التفاعل | هل تسأل وتجيب عن أمور شخصية؟ |
| [[Range]] المفردات | هل عندك الكلمات الأساسية؟ |
| [[Accuracy]] الصحة | هل التراكيب البسيطة سليمة؟ |
| [[Phonological control]] النطق | هل يفهمك من أمامك؟ |

**فمن كم النجاح؟** التقديرات ثلاثة: [[Pass]] ناجح، و [[Merit]] جيد، و [[Distinction]] ممتاز. لكن Pearson **لا تنشر رقمًا ثابتًا**: الحدود تُحدَّد في كل دورة بعد التصحيح. فمن يقول لك «النجاح من كذا» يخمّن.

معيار الربط يعني أدوات مثل [[and]] و [[but]] و [[so]] و [[then]]. جرّبها:

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I like Leeds, ___ it's very cold in winter. || أحب ليدز، لكنها باردة جدًا في الشتاء.
- but *
- because
- so
> الجملة الثانية عكس الأولى: [[but]].
? First we had breakfast, ___ we went to the beach. || أولًا تناولنا الفطور، ___ ذهبنا إلى الشاطئ.
- then *
- but
- because
> ترتيب الأحداث: [[first]] ثم [[then]].
? I'm tired, ___ I'm going to bed. || أنا متعب، ___ سأذهب إلى السرير.
- so *
- but
- because
> الجملة الثانية نتيجة الأولى: [[so]].
~~~

## قبل أن تبدأ: هل الصوت يعمل؟

~~~hear جرّب الصوت
f: Open your books at page forty, please. || افتحوا كتبكم على الصفحة ٤٠ من فضلكم.
? Where are the people? || أين هؤلاء الناس؟
- in a classroom * || في فصل
- in a car || في سيارة
- in a garden || في حديقة
~~~

وسخّن صوتك بهذه الجمل. كلها ستفيدك في القسمين 11 و 12:

~~~speak
In this picture, I can see a station. || في هذه الصورة أرى محطة.
There's a man on the left. || يوجد رجل على اليسار.
I think she's talking to her friend. || أظن أنها تتكلم مع صديقتها.
Hello! I'm Tarek. What's your name? || مرحبًا! أنا طارق. ما اسمك؟
Would you like something to drink? || هل تحب أن تشرب شيئًا؟
It was nice to meet you. || سعدت بلقائك.
~~~

## قواعد اللعبة

1. **القسم 1 تسمعه مرة واحدة.** والقسمان 2 و 3 مرتين. إذا سمعت أكثر، فاحسب درجتك مما كتبته في المرة الرسمية. والعبارة التي بجانب زر الصوت «مرتين إن أردت» عامة في الموقع كله، فلا تتبعها هنا.
2. **اكتب إجاباتك في ورقة أولًا**، ثم اضغط على الاختيار في الصفحة.
3. **الحل مغلق** حتى تُنهي المكتوب كله، لا قسمًا قسمًا.
4. في القسمين 8 و 9 عُدّ الكلمات بيدك.

## ورقة درجاتك

اكتبها في دفترك، واجمع:

| القسم | من | درجتي |
|---|---|---|
| 1 | ١٠ | |
| 2 | ١٠ | |
| 3 | ١٠ | |
| 4 | ٥ | |
| 5 | ٥ | |
| 6 | ٨ | |
| 7 | ٧ | |
| 8 (تقديرك) | ١٠ | |
| 9 (تقديرك) | ١٠ | |
| **المكتوب** | **٧٥** | |
| 11 و 12 (تقديرك) | ٢٥ | |
| **المجموع** | **١٠٠** | |

~~~fill Complete the sentences. (أكمل الجمل)
I got sixty [out] of seventy-five in the written exam. || حصلت على ٦٠ من ٧٥ في الامتحان المكتوب.
My (good) [best] section was Section 4. || أفضل قسم عندي كان القسم 4.
Section 2 was (difficult) [more difficult] than Section 1. || كان القسم 2 أصعب من القسم 1.
~~~

## ماذا تعني نتيجتك

انظر إلى كل مهارة وحدها، لا إلى المجموع:

| أخطأت في | السبب غالبًا | الخطة |
|---|---|---|
| 1 | اخترت من أول كلمة سمعتها | [[Exam: find the differences]]، الجزء ١ |
| 2 | ضاعت كلمات صغيرة، أو الإملاء | [[Exam: short messages and dictation]]، وجملتا إملاء كل يوم |
| 3 | الأرقام والتهجئة | [[How do you spell that?]] و [[I'm twenty-five years old]] |
| 4 | كلمة لا تعرفها | [[You mustn't park here]] لأجل اللافتات |
| 5 | تفصيلة في آخر الجملة | [[He's tall with dark hair]] و [[The keys are under the book]] |
| 6 | أجبت بمعلومة من السطر الخطأ | [[Exam: work and study]] |
| 7 | كتبت كلمة زائدة أو ناقصة | [[Exam: at the doctor's]] |
| 8 | نسيت نقطة من المطلوب | [[Exam: plans and letters]] و [[Dear Sara]] |
| 9 | [[-ing]] أو عدد الكلمات | [[I'm cooking dinner]] و [[Exam: people in pictures]] |
| 11 و 12 | سكوت، أو كلمة واحدة | [[Exam: at the café]]، وسجّل نفسك دقيقتين كل يوم |

**إذا حصلت مهارة على أقل من نصف درجتها:** اترك أي امتحان آخر الآن، وخذ درسين من صفّها. وبعد أسبوع أعد هذا القسم فقط. **وإذا كانت المهارات الأربع فوق النصف:** انتقل إلى [[Mock exam 2: LanguageCert]]، فشكله مختلف وسيريك أمورًا أخرى. و«النصف» هنا علامة للدراسة من وضعنا، لا حدّ نجاح من Pearson.

أكثر أخطاء القسمين 6 و 9 في الفعل. صحّحها هنا:

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In the picture, a woman ___ a book. || في الصورة امرأة تقرأ كتابًا.
- is reading *
- reading
- are reading
> لوصف ما يحدث في الصورة: [[is + -ing]]. و [[a woman]] مفرد، فلا [[are]].
? Her aunt is a nurse. She ___ at night. || خالتها ممرضة. تعمل في الليل.
- works *
- work
- working
> عادة ثابتة، ومع [[she]] نضيف [[s]].
? Where ___ Rana want to meet Lucy? || أين تريد رنا أن تقابل لوسي؟
- does *
- do
- is
> [[Rana]] مفرد و [[want]] فعل عادي، فالسؤال بـ [[does]].
~~~

## البوابة الأخيرة: الامتحان الرسمي نفسه

الامتحان الذي حللته هنا من كتابتنا، على شكل الامتحان الحقيقي. أما الحكم الأخير فللجهة نفسها: تنشر **Pearson** امتحانات تجريبية مجانية ومعها ملف الصوت. لا تدخل الامتحان الحقيقي قبل أن تحل واحدًا منها كاملًا.

الملفات في «المرجع» أسفل الدرس، وأسماؤها تبدأ بكلمة «رسمي»:

- امتحانان كاملان من Level A1. في كل ملف نسخة الطالب، ونسخة المعلم وفيها الإجابات، والصوت، وورقة الكلام.

1. نزّل الملف وفك ضغطه، واطبع ورقة الأسئلة أو افتحها على شاشة، ومعك قلم وورقة للإجابات.
2. شغّل ملف الصوت من أوله إلى آخره من غير إيقاف، وافتح نسخة الطالب ([[Student Edition]]) وحدها.
3. اضبط ساعة على وقت الورقة المكتوب في أول هذا الدرس، ولا تفتح القاموس ولا ملف الإجابات.
4. للتصحيح استعمل نسخة المعلم ([[Teacher Edition]])، واكتب درجة كل جزء في جدول.
5. كل جزء خسرت فيه أكثر من ثلث درجاته: ارجع إلى الدرس الذي يدرّب عليه، ثم حل امتحانًا ثانيًا بعد أيام، لا في اليوم نفسه.`,
          deep: {
            why: R`الامتحان الكامل يقيس شيئًا لا يقيسه أي تمرين منفرد: **نفَسك**. القسمان 8 و 9 يأتيان بعد الاستماع والقراءة كلها، وأنت متعب، وعليهما وحدهما عشرون درجة. ومن يتدرّب على أقسام متفرقة فقط يتفاجأ بنصف الساعة الأخير.`,
            how: R`سِر بالترتيب، واحسب الوقت، ولا تصحّح وأنت تحلّ. بعد أن تنتهي صنّف كل خطأ: **لم أعرف** (كلمة أو قاعدة)، أو **لم أنتبه** (كانت أمامي)، أو **الوقت** (لم يكفِ). ولكل نوع علاج مختلف: الأول دراسة، والثاني طريقة حل، والثالث تدريب بالساعة.`,
            when: R`مرة بعد أن تُنهي الوحدة ١٣، ومرة قبل الامتحان الحقيقي بأسبوعين. لا قبله بيوم: إذا كانت الدرجة سيئة فلن تلحق أن تُصلح، وإذا كانت جيدة فلن تستفيد.`,
            mistakes: R`- أن تسمع القسم 1 مرتين. الامتحان الحقيقي مرة واحدة.
- أن تكتب جملة في الفراغ: المطلوب كلمة أو رقم.
- أن تكتب ٢٠ كلمة في القسم 8. المسموح من ٢٤ إلى ٥٥، وخارج ذلك قد تخسر.
- أن تصف الصورتين في القسم 9. اختر **واحدة**.
- أن تبدأ القسم 9 بشيء غير موجود في الصورة.
- أن تقرأ البطاقة في القسم 12 بصوت عالٍ بدل أن تتكلم: [[Say hello and say your name]] تعني أن تقول [[Hello, I'm …]]
- أن تترك سؤالًا فارغًا. يقول الدليل إن الإجابة إما صحيحة وإما خطأ، ولا يذكر خصمًا، فخمّن.`
          },
          try: R`بعد أن تصحّح، اختر أضعف قسم عندك. واصنع أنت نسخة منه لشخص يدرس معك: ٥ أسئلة فقط، مع إجاباتها. من يكتب السؤال يرى الفخ قبل من يحلّه.`,
          practice: [
            { lvl: 'سريع', t: R`**Section 1: Listen once and choose the picture. (استمع مرة واحدة واختر الصورة) (١٠ درجات).** انظر إلى الصور الثلاث ٥ ثوانٍ، ثم شغّل التسجيل.

~~~view 180 112 Question 1
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><rect x="35" y="74" width="60" height="6" fill="#b45309" rx="2"/><rect x="39" y="80" width="5" height="34" fill="#b45309"/><rect x="86" y="80" width="5" height="34" fill="#b45309"/><rect x="131" y="62" width="5" height="52" fill="#0d9488" rx="2"/><rect x="131" y="88" width="28" height="6" fill="#0d9488" rx="2"/><rect x="154" y="92" width="5" height="22" fill="#0d9488"/><g transform="translate(65 74)"><rect x="-6" y="-12" width="12" height="12" fill="#ef4444" rx="2"/><path d="M6 -9q6 0 6 3t-6 3" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><rect x="35" y="74" width="60" height="6" fill="#b45309" rx="2"/><rect x="39" y="80" width="5" height="34" fill="#b45309"/><rect x="86" y="80" width="5" height="34" fill="#b45309"/><rect x="131" y="62" width="5" height="52" fill="#0d9488" rx="2"/><rect x="131" y="88" width="28" height="6" fill="#0d9488" rx="2"/><rect x="154" y="92" width="5" height="22" fill="#0d9488"/><g transform="translate(147 88)"><rect x="-6" y="-12" width="12" height="12" fill="#ef4444" rx="2"/><path d="M6 -9q6 0 6 3t-6 3" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><rect x="35" y="74" width="60" height="6" fill="#b45309" rx="2"/><rect x="39" y="80" width="5" height="34" fill="#b45309"/><rect x="86" y="80" width="5" height="34" fill="#b45309"/><rect x="131" y="62" width="5" height="52" fill="#0d9488" rx="2"/><rect x="131" y="88" width="28" height="6" fill="#0d9488" rx="2"/><rect x="154" y="92" width="5" height="22" fill="#0d9488"/><g transform="translate(65 114)"><rect x="-6" y="-12" width="12" height="12" fill="#ef4444" rx="2"/><path d="M6 -9q6 0 6 3t-6 3" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 1
f: Please don't put the cup on the chair. Put it on the table. || لا تضع الكوب على الكرسي من فضلك. ضعه على الطاولة.
? Where does she want the cup? || أين تريد الكوب؟
- A *
- B
- C
~~~

~~~view 180 112 Question 2
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="104" fill="#e0f2fe"/><rect x="0" y="108" width="190" height="16" fill="#94a3b8"/><g transform="translate(95 114)"><rect x="-55" y="-50" width="110" height="42" fill="#dc2626" rx="6"/><rect x="-48" y="-43" width="20" height="16" fill="#e0f2fe" rx="2"/><rect x="-24" y="-43" width="20" height="16" fill="#e0f2fe" rx="2"/><rect x="0" y="-43" width="20" height="16" fill="#e0f2fe" rx="2"/><rect x="28" y="-43" width="18" height="32" fill="#e0f2fe" rx="2"/><circle cx="-30" cy="-7" r="9" fill="#1e293b"/><circle cx="30" cy="-7" r="9" fill="#1e293b"/><circle cx="-30" cy="-7" r="4" fill="#94a3b8"/><circle cx="30" cy="-7" r="4" fill="#94a3b8"/></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="104" fill="#e0f2fe"/><rect x="0" y="104" width="190" height="20" fill="#cbd5e1"/><g transform="translate(88 106) scale(0.95)"><rect x="-80" y="-2" width="170" height="3" fill="#78350f"/><path d="M-75 -52h118q24 4 34 30v12h-152z" fill="#1d4ed8"/><rect x="-75" y="-20" width="150" height="5" fill="#facc15"/><rect x="-66" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><rect x="-42" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><rect x="-18" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><rect x="6" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><path d="M42 -44q14 4 20 16h-20z" fill="#e0f2fe"/><circle cx="-58" cy="-6" r="6" fill="#1e293b"/><circle cx="-36" cy="-6" r="6" fill="#1e293b"/><circle cx="20" cy="-6" r="6" fill="#1e293b"/><circle cx="44" cy="-6" r="6" fill="#1e293b"/></g></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#e0f2fe"/><g transform="translate(98 64) scale(1.15)"><rect x="-60" y="-10" width="104" height="20" fill="#f8fafc" rx="10" stroke="#64748b" stroke-width="2"/><path d="M-56 -6l-14 -26h14l18 24z" fill="#2563eb"/><path d="M-8 4l-22 30h14l34 -30z" fill="#64748b"/><path d="M-6 -9l-14 -18h10l24 18z" fill="#94a3b8"/><circle cx="-34" cy="-2" r="3" fill="#0ea5e9"/><circle cx="-20" cy="-2" r="3" fill="#0ea5e9"/><circle cx="-6" cy="-2" r="3" fill="#0ea5e9"/><circle cx="8" cy="-2" r="3" fill="#0ea5e9"/><circle cx="22" cy="-2" r="3" fill="#0ea5e9"/></g><g transform="translate(40 104) scale(0.7)"><circle cx="-14" cy="0" r="12" fill="#fff"/><circle cx="2" cy="-6" r="16" fill="#fff"/><circle cx="18" cy="0" r="12" fill="#fff"/><rect x="-14" y="0" width="32" height="12" fill="#fff"/></g><g transform="translate(150 24) scale(0.7)"><circle cx="-14" cy="0" r="12" fill="#fff"/><circle cx="2" cy="-6" r="16" fill="#fff"/><circle cx="18" cy="0" r="12" fill="#fff"/><rect x="-14" y="0" width="32" height="12" fill="#fff"/></g></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 2
m: One ticket to Leeds, please. Which platform is it? || تذكرة إلى ليدز من فضلك. أي رصيف؟
? How is he travelling? || بماذا يسافر؟
- A
- B *
- C
~~~

~~~view 180 112 Question 3
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(70 114)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#16a34a" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L18.4 -51" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.4 -51L20 -44" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-44" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="84" y="88" width="40" height="24" fill="#92400e"/><rect x="130" y="20" width="40" height="34" fill="#bae6fd" rx="2" stroke="#fff" stroke-width="3"/><path d="M150 20v34M130 37h40" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="128" y="18" width="44" height="38" fill="none" rx="2" stroke="#64748b" stroke-width="1.5"/><g transform="translate(0 0)"><path d="M92 70v20" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 92h16" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(95 114)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#0ea5e9" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="44" fill="#f8fafc" rx="6"/><path d="M0 -62V-26" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -62L-17.9 -49" fill="none" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17.9 -49L-19 -40" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-19" cy="-40" r="3.2" fill="#f2c9a1"/><path d="M9 -62L18.4 -55" fill="none" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.4 -55L20 -52" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-52" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="128" y="24" width="34" height="34" fill="#fff" rx="3" stroke="#dc2626" stroke-width="2"/><rect x="141" y="29" width="8" height="24" fill="#dc2626"/><rect x="133" y="37" width="24" height="8" fill="#dc2626"/><path d="M89 52q-2 14 6 14t6 -14" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(80 114)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#fff" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L20.4 -62" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.4 -62L24 -66" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="-66" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M76 48l-5 -4v8zM76 48l5 -4v8z" fill="#1e293b"/><ellipse cx="106" cy="44" rx="18" ry="4" fill="#94a3b8"/><g transform="translate(100 42) scale(0.8)"><rect x="-6" y="-12" width="12" height="12" fill="#ef4444" rx="2"/><path d="M6 -9q6 0 6 3t-6 3" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(114 42) scale(0.8)"><rect x="-6" y="-12" width="12" height="12" fill="#f59e0b" rx="2"/><path d="M6 -9q6 0 6 3t-6 3" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="126" y="80" width="48" height="6" fill="#b45309" rx="2"/><rect x="130" y="86" width="5" height="28" fill="#b45309"/><rect x="165" y="86" width="5" height="28" fill="#b45309"/><rect x="142" y="74" width="16" height="6" fill="#fff" rx="3" stroke="#94a3b8"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 3
m: Good evening. Here's the menu. Would you like a drink first? || مساء الخير. تفضّلي قائمة الطعام. هل تحبين أن تشربي شيئًا أولًا؟
? Who is speaking? || مَن يتكلم؟
- A
- B
- C *
~~~

~~~view 180 112 Question 4
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><circle cx="95" cy="60" r="50" fill="#fff" stroke="#334155" stroke-width="4.2"/><text x="114.5" y="30.7" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">1</text><text x="128.8" y="45" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">2</text><text x="134" y="64.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">3</text><text x="128.8" y="84" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">4</text><text x="114.5" y="98.3" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">5</text><text x="95" y="103.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">6</text><text x="75.5" y="98.3" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">7</text><text x="61.2" y="84" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">8</text><text x="56" y="64.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">9</text><text x="61.2" y="45" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">10</text><text x="75.5" y="30.7" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">11</text><text x="95" y="25.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">12</text><path d="M95 60L72.5 60.0" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M95 60L95.0 27.0" fill="none" stroke="#dc2626" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="95" cy="60" r="3.125" fill="#1e293b"/></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><circle cx="95" cy="60" r="50" fill="#fff" stroke="#334155" stroke-width="4.2"/><text x="114.5" y="30.7" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">1</text><text x="128.8" y="45" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">2</text><text x="134" y="64.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">3</text><text x="128.8" y="84" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">4</text><text x="114.5" y="98.3" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">5</text><text x="95" y="103.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">6</text><text x="75.5" y="98.3" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">7</text><text x="61.2" y="84" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">8</text><text x="56" y="64.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">9</text><text x="61.2" y="45" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">10</text><text x="75.5" y="30.7" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">11</text><text x="95" y="25.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">12</text><path d="M95 60L72.8 56.1" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M95 60L123.6 76.5" fill="none" stroke="#dc2626" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="95" cy="60" r="3.125" fill="#1e293b"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><circle cx="95" cy="60" r="50" fill="#fff" stroke="#334155" stroke-width="4.2"/><text x="114.5" y="30.7" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">1</text><text x="128.8" y="45" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">2</text><text x="134" y="64.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">3</text><text x="128.8" y="84" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">4</text><text x="114.5" y="98.3" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">5</text><text x="95" y="103.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">6</text><text x="75.5" y="98.3" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">7</text><text x="61.2" y="84" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">8</text><text x="56" y="64.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">9</text><text x="61.2" y="45" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">10</text><text x="75.5" y="30.7" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">11</text><text x="95" y="25.5" font-size="12.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">12</text><path d="M95 60L72.8 63.9" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M95 60L66.4 76.5" fill="none" stroke="#dc2626" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="95" cy="60" r="3.125" fill="#1e293b"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 4
f: Hurry up! The film starts at nine, and it's twenty to nine now. || أسرِع! يبدأ الفيلم في التاسعة، والساعة الآن التاسعة إلا ثلثًا.
? What time is it now? || كم الساعة الآن؟
- A
- B
- C *
~~~

~~~view 180 112 Question 5
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(95 114) scale(1.05)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#1e293b"/><path d="M-4 -22V-3M4 -22V-3" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -2h-3M5 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -66h18l7 46h-32z" fill="#facc15"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(95 114) scale(1.05)"><path d="M-4 -22V-3M4 -22V-3" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -2h-3M5 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -66h18l7 46h-32z" fill="#facc15"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(95 114) scale(1.05)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#1e293b"/><path d="M-4 -22V-3M4 -22V-3" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -2h-3M5 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -66h18l7 46h-32z" fill="#dc2626"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 5
m: My sister has long dark hair, and she's wearing a yellow dress today. || أختي شعرها طويل وداكن، وترتدي اليوم فستانًا أصفر.
? Which is his sister? || أيّهن أخته؟
- A *
- B
- C
~~~

~~~view 180 112 Question 6
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#e0f2fe"/><rect x="0" y="92" width="190" height="32" fill="#86efac"/><g transform="translate(60 112) scale(0.8)"><rect x="-32" y="-44" width="64" height="44" fill="#fde68a"/><path d="M-38 -44L0 -72L38 -44z" fill="#b91c1c"/><rect x="-8" y="-24" width="16" height="24" fill="#7c2d12" rx="1"/><rect x="-26" y="-36" width="12" height="12" fill="#bae6fd"/><rect x="14" y="-36" width="12" height="12" fill="#bae6fd"/></g><g transform="translate(145 32) scale(1.1)"><circle cx="0" cy="0" r="12" fill="#facc15"/><path d="M0 -17v-6M0 17v6M-17 0h-6M17 0h6M-12 -12l-4 -4M12 12l4 4M-12 12l-4 4M12 -12l4 -4" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#cbd5e1"/><rect x="0" y="92" width="190" height="32" fill="#f8fafc"/><g transform="translate(60 112) scale(0.8)"><rect x="-32" y="-44" width="64" height="44" fill="#fde68a"/><path d="M-38 -44L0 -72L38 -44z" fill="#f8fafc"/><rect x="-8" y="-24" width="16" height="24" fill="#7c2d12" rx="1"/><rect x="-26" y="-36" width="12" height="12" fill="#bae6fd"/><rect x="14" y="-36" width="12" height="12" fill="#bae6fd"/></g><g transform="translate(140 24)"><circle cx="-14" cy="0" r="12" fill="#94a3b8"/><circle cx="2" cy="-6" r="16" fill="#94a3b8"/><circle cx="18" cy="0" r="12" fill="#94a3b8"/><rect x="-14" y="0" width="32" height="12" fill="#94a3b8"/></g><circle cx="20" cy="20" r="3" fill="#fff"/><circle cx="90" cy="15" r="3" fill="#fff"/><circle cx="112" cy="50" r="3" fill="#fff"/><circle cx="135" cy="52" r="3" fill="#fff"/><circle cx="160" cy="55" r="3" fill="#fff"/><circle cx="125" cy="75" r="3" fill="#fff"/><circle cx="150" cy="78" r="3" fill="#fff"/><circle cx="175" cy="80" r="3" fill="#fff"/><circle cx="20" cy="60" r="3" fill="#fff"/><circle cx="100" cy="92" r="3" fill="#fff"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#cbd5e1"/><rect x="0" y="92" width="190" height="32" fill="#86efac"/><g transform="translate(60 112) scale(0.8)"><rect x="-32" y="-44" width="64" height="44" fill="#fde68a"/><path d="M-38 -44L0 -72L38 -44z" fill="#b91c1c"/><rect x="-8" y="-24" width="16" height="24" fill="#7c2d12" rx="1"/><rect x="-26" y="-36" width="12" height="12" fill="#bae6fd"/><rect x="14" y="-36" width="12" height="12" fill="#bae6fd"/></g><g transform="translate(140 28) scale(1.1)"><circle cx="-14" cy="0" r="12" fill="#64748b"/><circle cx="2" cy="-6" r="16" fill="#64748b"/><circle cx="18" cy="0" r="12" fill="#64748b"/><rect x="-14" y="0" width="32" height="12" fill="#64748b"/></g><path d="M120 48l-5 12M135 48l-5 12M150 48l-5 12M165 48l-5 12M127 68l-5 12M142 68l-5 12M157 68l-5 12" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 6
f: It's cold and wet this morning. Take your umbrella! || الجو بارد وممطر هذا الصباح. خذ مظلتك!
? What is the weather like? || كيف الطقس؟
- A
- B
- C *
~~~

~~~view 180 112 Question 7
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="104" fill="#e0f2fe"/><rect x="0" y="108" width="190" height="16" fill="#94a3b8"/><rect x="4" y="34" width="58" height="74" fill="#fca5a5" rx="2"/><rect x="26" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="10" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="46" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="5" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="33" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">BANK</text><rect x="66" y="34" width="58" height="74" fill="#c4b5fd" rx="2"/><rect x="88" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="72" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="108" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="67" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="95" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">CINEMA</text><rect x="128" y="34" width="58" height="74" fill="#fdba74" rx="2"/><rect x="150" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="134" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="170" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="129" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="157" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">CAFE</text></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="104" fill="#e0f2fe"/><rect x="0" y="108" width="190" height="16" fill="#94a3b8"/><rect x="4" y="34" width="58" height="74" fill="#c4b5fd" rx="2"/><rect x="26" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="10" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="46" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="5" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="33" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">CINEMA</text><rect x="66" y="34" width="58" height="74" fill="#fca5a5" rx="2"/><rect x="88" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="72" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="108" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="67" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="95" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">BANK</text><rect x="128" y="34" width="58" height="74" fill="#fdba74" rx="2"/><rect x="150" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="134" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="170" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="129" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="157" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">CAFE</text></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="104" fill="#e0f2fe"/><rect x="0" y="108" width="190" height="16" fill="#94a3b8"/><rect x="4" y="34" width="58" height="74" fill="#c4b5fd" rx="2"/><rect x="26" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="10" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="46" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="5" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="33" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">CINEMA</text><rect x="66" y="34" width="58" height="74" fill="#fdba74" rx="2"/><rect x="88" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="72" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="108" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="67" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="95" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">CAFE</text><rect x="128" y="34" width="58" height="74" fill="#fca5a5" rx="2"/><rect x="150" y="88" width="14" height="20" fill="#334155" rx="1"/><rect x="134" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="170" y="60" width="10" height="10" fill="#e0f2fe"/><rect x="129" y="37" width="56" height="19" fill="#fff" rx="2"/><text x="157" y="51" font-size="13" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">BANK</text></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 7
m: The bank? It's in this street, between the cinema and the cafe. || البنك؟ في هذا الشارع، بين السينما والمقهى.
? Which street is it? || أي شارع؟
- A
- B *
- C
~~~

~~~view 180 112 Question 8
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="104" fill="#e0f2fe"/><rect x="0" y="104" width="190" height="20" fill="#86efac"/><rect x="98" y="78" width="2" height="30" fill="#475569"/><rect x="60" y="78" width="80" height="24" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/><g transform="translate(40 116)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#2563eb" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#fff" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L17.4 -58" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.4 -58L18 -58" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="-58" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#3f2a1d"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M58 58l6 -8" fill="none" stroke="#92400e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="69" cy="42" rx="7" ry="9" fill="#fef08a"/><circle cx="100" cy="40" r="4" fill="#bef264" stroke="#4d7c0f"/></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="104" fill="#e0f2fe"/><rect x="0" y="104" width="190" height="20" fill="#86efac"/><g transform="translate(70 116)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#dc2626" rx="6"/><path d="M-9 -62L-18.4 -54" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-18.4 -54L-20 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-20" cy="-50" r="3.2" fill="#f2c9a1"/><path d="M9 -62L18.4 -54" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.4 -54L20 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-50" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#3f2a1d"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(100 116) scale(1.3)"><circle cx="0" cy="-7" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/><path d="M0 -11l3 2.4 -1.2 3.8h-3.6l-1.2 -3.8z" fill="#1e293b"/></g><path d="M135 106V62h48v44M147 62v44M159 62v44M171 62v44M135 76h48M135 90h48" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M135 110V62h50" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#38bdf8"/><rect x="0" y="0" width="190" height="26" fill="#e7d3b5"/><path d="M0 44h190M0 76h190M0 108h190" fill="none" stroke="#bae6fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="100" cy="72" r="11" fill="#f2c9a1"/><path d="M89 70q0 -12 11 -12t11 12z" fill="#dc2626"/><path d="M86 80q-14 -18 -28 -2" fill="none" stroke="#f2c9a1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 84H40" fill="none" stroke="#f2c9a1" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M44 84H30" fill="none" stroke="#1d4ed8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 90q6 -5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" fill="none" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 8
f: I don't like tennis or football, but I swim every Saturday. || لا أحب التنس ولا كرة القدم، لكني أسبح كل سبت.
? What does she do on Saturdays? || ماذا تفعل أيام السبت؟
- A
- B
- C *
~~~

~~~view 180 112 Question 9
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><ellipse cx="95" cy="106" rx="80" ry="12" fill="#e2e8f0"/><circle cx="45" cy="94" r="8" fill="#dc2626"/><path d="M45 87q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="68" cy="96" r="8" fill="#dc2626"/><path d="M68 89q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="91" cy="94" r="8" fill="#dc2626"/><path d="M91 87q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M121 90q4 16 28 8q-2 8 -14 7q-16 -2 -14 -15z" fill="#facc15" stroke="#a16207" stroke-width="1"/></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><ellipse cx="95" cy="106" rx="80" ry="12" fill="#e2e8f0"/><circle cx="50" cy="94" r="8" fill="#dc2626"/><path d="M50 87q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M74 90q4 16 28 8q-2 8 -14 7q-16 -2 -14 -15z" fill="#facc15" stroke="#a16207" stroke-width="1"/><path d="M108 86q4 16 28 8q-2 8 -14 7q-16 -2 -14 -15z" fill="#facc15" stroke="#a16207" stroke-width="1"/><path d="M136 92q4 16 28 8q-2 8 -14 7q-16 -2 -14 -15z" fill="#facc15" stroke="#a16207" stroke-width="1"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><ellipse cx="95" cy="106" rx="80" ry="12" fill="#e2e8f0"/><circle cx="40" cy="94" r="8" fill="#dc2626"/><path d="M40 87q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62" cy="96" r="8" fill="#dc2626"/><path d="M62 89q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="84" cy="94" r="8" fill="#dc2626"/><path d="M84 87q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M104 92q4 16 28 8q-2 8 -14 7q-16 -2 -14 -15z" fill="#facc15" stroke="#a16207" stroke-width="1"/><path d="M134 88q4 16 28 8q-2 8 -14 7q-16 -2 -14 -15z" fill="#facc15" stroke="#a16207" stroke-width="1"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 9
f: For this fruit salad, you need three apples and one banana. || لسلطة الفاكهة هذه تحتاج إلى ثلاث تفاحات وموزة واحدة.
? What do you need? || ماذا تحتاج؟
- A *
- B
- C
~~~

~~~view 180 112 Question 10
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#f1f5f9"/><rect x="45" y="14" width="100" height="44" fill="#1e3a8a" rx="5"/><text x="95" y="45" font-size="24" text-anchor="middle" font-weight="700" fill="#facc15" font-family="system-ui,sans-serif">Gate 9</text><rect x="60" y="66" width="70" height="58" fill="#94a3b8"/><rect x="64" y="70" width="30" height="54" fill="#bae6fd"/><rect x="96" y="70" width="30" height="54" fill="#bae6fd"/></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#f1f5f9"/><rect x="45" y="14" width="100" height="44" fill="#1e3a8a" rx="5"/><text x="95" y="45" font-size="24" text-anchor="middle" font-weight="700" fill="#facc15" font-family="system-ui,sans-serif">Gate 19</text><rect x="60" y="66" width="70" height="58" fill="#94a3b8"/><rect x="64" y="70" width="30" height="54" fill="#bae6fd"/><rect x="96" y="70" width="30" height="54" fill="#bae6fd"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#f1f5f9"/><rect x="45" y="14" width="100" height="44" fill="#1e3a8a" rx="5"/><text x="95" y="45" font-size="24" text-anchor="middle" font-weight="700" fill="#facc15" font-family="system-ui,sans-serif">Gate 90</text><rect x="60" y="66" width="70" height="58" fill="#94a3b8"/><rect x="64" y="70" width="30" height="54" fill="#bae6fd"/><rect x="96" y="70" width="30" height="54" fill="#bae6fd"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear Question 10
m: This is for passengers to Cairo. Please go to gate nineteen. || هذا للركاب المسافرين إلى القاهرة. توجّهوا إلى البوابة رقم تسعة عشر من فضلكم.
? Which gate is it? || أي بوابة؟
- A
- B *
- C
~~~`,
              done: R`١٠ إجابات في ورقة، من استماع واحد`,
              sol: R`**المفتاح:** 1A، 2B، 3C، 4C، 5A، 6C، 7B، 8C، 9A، 10B. كل إجابة بدرجة.

| رقم | الكلام الذي يحسمها | الفخ |
|---|---|---|
| 1 | [[Put it on the table]] | [[chair]] قيلت أولًا، لكن قبلها [[don't]] |
| 2 | [[platform]] | [[ticket]] تصلح للثلاثة. أما الرصيف فللقطار فقط |
| 3 | [[menu]] و [[a drink first]] | لا توجد كلمة [[waiter]]. المهنة تُفهم من الكلام |
| 4 | [[twenty to nine]] | ٩:٠٠ موعد الفيلم، و ٩:٢٠ هي [[twenty past]] |
| 5 | [[long]] و [[yellow]] | كل صورة خطأ فيها تفصيلة واحدة فقط |
| 6 | [[wet]] و [[umbrella]] | [[cold]] تصلح للثلج أيضًا. [[wet]] هي التي حسمت |
| 7 | [[between the cinema and the cafe]] | المحلات الثلاثة في كل الصور، والترتيب هو السؤال |
| 8 | [[but I swim]] | ما قبل [[but]] هو ما لا تحبه |
| 9 | [[three apples and one banana]] | B عكسها، و C فيها موزتان |
| 10 | [[nineteen]] | [[nineteen]] النبر في آخرها، و [[ninety]] في أولها |

**٣ من ١٠ فيها معلومة زائدة للتمويه** (1 و 4 و 8): الكرسي، وموعد الفيلم، والتنس. هذه هي التي تفرّق بين ٧ و ١٠.` },
            { lvl: 'سريع', t: R`**Section 2: Dictation. (إملاء) (١٠ درجات).** المرة الأولى: استمع فقط، وافهم الموضوع.

~~~hear المرة الأولى
f: Welcome to Green Park swimming pool. We open at nine and we close at six. Children under eight must swim with an adult. Please don't run or eat near the water. Have a nice day! || مرحبًا بكم في مسبح غرين بارك. نفتح في التاسعة ونغلق في السادسة. الأطفال الذين أعمارهم أقل من ثماني سنوات يجب أن يسبحوا مع شخص بالغ. من فضلكم لا تركضوا ولا تأكلوا قرب الماء. نتمنى لكم يومًا سعيدًا!
? Who is this for? || لمن هذا الكلام؟
- people at a swimming pool * || أشخاص في مسبح
- people in a school || أشخاص في مدرسة
- people on a train || أشخاص في قطار
~~~

المرة الثانية: مع توقفات. اكتب كل كلمة في توقفها.

~~~dictate المرة الثانية
f: Welcome to Green Park swimming pool.
f: We open at nine and we close at six.
f: Children under eight must swim with an adult.
f: Please don't run or eat near the water.
f: Have a nice day!
~~~`,
              done: R`خمس جمل مكتوبة من استماعين فقط`,
              sol: R`**النص:**

~~~en
Welcome to Green Park swimming pool. || مرحبًا بكم في مسبح غرين بارك.
We open at nine and we close at six. || نفتح في التاسعة ونغلق في السادسة.
Children under eight must swim with an adult. || الأطفال الذين أعمارهم أقل من ثماني سنوات يجب أن يسبحوا مع شخص بالغ.
Please don't run or eat near the water. || من فضلكم لا تركضوا ولا تأكلوا قرب الماء.
Have a nice day! || نتمنى لكم يومًا سعيدًا!
~~~

**كيف تحسبها:** يقول الدليل ٥ للاستماع و ٥ للكتابة، ولا يقول كيف تُقسَّم. فاحسبها هكذا تقديرًا: لكل جملة **درجة استماع** إذا كانت كل كلماتها موجودة، و **درجة كتابة** إذا لم يكن فيها أي خطأ إملائي. ٥ جمل × ٢ = ١٠.

| الجزء | الفخ |
|---|---|
| [[Welcome]] | [[l]] واحدة، و [[e]] في الآخر |
| [[under eight]] | [[eight]] و [[ate]] لهما الصوت نفسه. بعد [[under]] يأتي عمر، إذن رقم |
| [[with an adult]] | أذنك تسمع [[with a nadult]]. والـ [[n]] من [[an]] |
| [[don't]] | الفاصلة العليا بين [[n]] و [[t]] |
| [[Green Park]] | اسم مكان، فالكلمتان بحرف كبير |` },
            { lvl: 'تطبيق', t: R`**Section 3: Complete the notes. (أكمل الملاحظات) (١٠ درجات).** تسجيلان، كل واحد مرتين. اكتب كلمة أو رقمًا في كل فراغ.

| [[Jack's birthday party]] | |
|---|---|
| [[Date]] | (١) ______ [[May]] |
| [[Starts at]] | (٢) ______ |
| [[Address]] | (٣) ______ [[River Street, second floor]] |
| [[Go by car with]] | [[Laila]] (٤) ______ |
| [[Her phone number]] | [[07700]] (٥) ______ |

~~~hear Jack=m التسجيل الأول
Jack: Hi Nadia, it's Jack. I'm having a birthday party on Saturday, the twelfth of May. || مرحبًا يا نادية، أنا جاك. سأقيم حفلة عيد ميلاد يوم السبت ١٢ مايو.
Jack: It starts at half past seven. || تبدأ في السابعة والنصف.
Jack: I've got a new flat. The address is eighteen River Street, and it's on the second floor. || عندي شقة جديدة. العنوان ١٨ شارع ريفر، وهي في الطابق الثاني.
Jack: My friend Laila Price is driving there, so you can go with her. That's P, R, I, C, E. || صديقتي ليلى برايس ستذهب بسيارتها، فيمكنكِ أن تذهبي معها. تُكتب P, R, I, C, E.
Jack: Her number is oh seven seven double oh, nine double oh, four two six. See you! || رقمها 07700 900426. أراكِ قريبًا!
? Write your five answers. || اكتب إجاباتك الخمس.
~~~

| [[Hill Farm]] | |
|---|---|
| [[Closed on]] | (٦) ______ |
| [[A child's ticket]] | [[£]] (٧) ______ |
| [[Address]] | (٨) ______ [[Road]] |
| [[Bus number]] | (٩) ______ |
| [[For school visits, call Mrs]] | (١٠) ______ |

~~~hear التسجيل الثاني
f: Thank you for calling Hill Farm. We are open from Tuesday to Sunday, and we are closed on Mondays. || شكرًا لاتصالكم بمزرعة هيل. نحن مفتوحون من الثلاثاء إلى الأحد، ومغلقون أيام الاثنين.
f: Tickets are eight pounds for adults and four pounds fifty for children. || التذاكر بثمانية جنيهات للكبار وأربعة جنيهات ونصف للأطفال.
f: The farm is on Lake Road, two miles from the town. || المزرعة في طريق ليك، على بعد ميلين من البلدة.
f: You can take bus number fourteen from the station. || يمكنكم أن تأخذوا الحافلة رقم ١٤ من المحطة.
f: Are you a teacher? For school visits, please call Mrs Gill. That's G, I, double L. || هل أنت معلّم؟ لزيارات المدارس اتصلوا بالسيدة غيل. تُكتب G, I, وحرفا L.
? Write your five answers. || اكتب إجاباتك الخمس.
~~~`,
              done: R`١٠ فراغات من استماعين لكل تسجيل`,
              sol: R`**كل إجابة بدرجة (والرقم المكتوب بالحروف صحيح أيضًا):**

| الفراغ | الإجابة | لماذا والفخ |
|---|---|---|
| (١) | [[12]] أو [[12th]] | [[twelfth]] آخرها /fθ/ وليست [[twentieth]] |
| (٢) | [[7.30]] أو [[half past seven]] | [[half past]] بعد السابعة، لا قبلها |
| (٣) | [[18]] | [[eighteen]] النبر في آخرها، لا [[eighty]] |
| (٤) | [[Price]] | تهجّاها حرفًا حرفًا، فالخطأ في حرف = صفر |
| (٥) | [[900426]] | [[double oh]] = صفران |
| (٦) | [[Monday]] أو [[Mondays]] | قيلت ٣ أيام. [[closed]] وحدها هي التي تختار |
| (٧) | [[4.50]] | [[eight]] للكبار، والسؤال عن طفل |
| (٨) | [[Lake]] | [[Road]] مكتوبة أصلًا. لا تكرّرها |
| (٩) | [[14]] | لا [[40]]. و [[two]] هنا أميال لا حافلة |
| (١٠) | [[Gill]] | [[double L]] = حرفان |

~~~en الجمل التي فيها الإجابة
I'm having a birthday party on Saturday, the twelfth of May. || (١) سأقيم حفلة عيد ميلاد يوم السبت ١٢ مايو.
The address is eighteen River Street. || (٣) العنوان ١٨ شارع ريفر.
We are closed on Mondays. || (٦) نحن مغلقون أيام الاثنين.
Tickets are eight pounds for adults and four pounds fifty for children. || (٧) التذاكر بثمانية جنيهات للكبار وأربعة جنيهات ونصف للأطفال.
You can take bus number fourteen from the station. || (٩) يمكنك أن تأخذ الحافلة رقم ١٤ من المحطة.
~~~` },
            { lvl: 'تطبيق', t: R`**Section 4: Choose the missing word. (اختر الكلمة الناقصة) (٥ درجات).** خمسة نصوص قصيرة، وكلمة واحدة فقط من الثلاث تصلح.

~~~read خمسة نصوص
Keep this medicine away from ____. || أبعِد هذا الدواء عن ____.
? 1. On a bottle || على زجاجة
- breakfast || الفطور
- children * || الأطفال
- glasses || النظارة

Please do not ____ on the grass. || من فضلك لا ____ على العشب.
? 2. In a park || في حديقة عامة
- walk * || تمشِ
- wear || تلبس
- write || تكتب

The library is ____ today because it is a holiday. || المكتبة ____ اليوم لأنه يوم عطلة.
? 3. On a door || على باب
- cheap || رخيصة
- late || متأخرة
- closed * || مغلقة

Children's menu: a small pizza, a drink and ice cream. ____ £6! || قائمة الأطفال: بيتزا صغيرة ومشروب وآيس كريم. ____ ٦ جنيهات!
? 4. In a cafe || في مقهى
- Only * || فقط
- Every || كل
- Never || أبدًا

For sale: a blue bike. It's two years old, but it looks new. ____ Omar after 6 p.m. || للبيع: دراجة زرقاء. عمرها سنتان، لكنها تبدو جديدة. ____ بعمر بعد السادسة مساءً.
? 5. In a newspaper || في جريدة
- Cook || اطبخ
- Call * || اتصل
- Open || افتح
~~~`,
              done: R`٥ إجابات في ٥ دقائق على الأكثر`,
              sol: R`**المفتاح:** 1 [[children]]، 2 [[walk]]، 3 [[closed]]، 4 [[Only]]، 5 [[Call]]. كل إجابة بدرجة.

~~~en النصوص كاملة
Keep this medicine away from children. || (١) أبعِد هذا الدواء عن الأطفال.
Please do not walk on the grass. || (٢) من فضلك لا تمشِ على العشب.
The library is closed today because it is a holiday. || (٣) المكتبة مغلقة اليوم لأنه يوم عطلة.
Only £6! || (٤) ٦ جنيهات فقط!
Call Omar after 6 p.m. || (٥) اتصل بعمر بعد السادسة مساءً.
~~~

| رقم | لماذا الباقي خطأ |
|---|---|
| (١) | لا أحد يُبعد الدواء عن الفطور أو النظارة. الخطر على الأطفال |
| (٢) | [[wear]] تحتاج إلى ملابس، و [[write]] تكون على ورق |
| (٣) | [[because it is a holiday]] تذكر السبب. المكتبة ليست رخيصة ولا متأخرة |
| (٤) | [[Every £6]] و [[Never £6]] لا معنى لهما أمام سعر |
| (٥) | [[after 6 p.m.]] وقت اتصال، و [[Omar]] شخص: لا يُفتح ولا يُطبخ |

**طريقة ثابتة:** ضع الكلمات الثلاث في الجملة واحدة بعد الأخرى واقرأها. والكلمة التي تتوقف عندها أذنك اتركها.` },
            { lvl: 'تطبيق', t: R`**Section 5: Which picture? (أي صورة يصفها النص؟) (٥ درجات).** اقرأ النص الأول، ثم انظر إلى الصور.

~~~view 180 112 Question 1
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#dcfce7"/><rect x="84" y="0" width="22" height="124" fill="#cbd5e1"/><rect x="0" y="44" width="190" height="22" fill="#cbd5e1"/><path d="M95 4V40M95 70V104" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="70" y="104" width="50" height="18" fill="#1e3a8a" rx="3"/><text x="95" y="117" font-size="10" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">STATION</text><rect x="108" y="68" width="7" height="15" fill="#1e293b" rx="2"/><circle cx="111.5" cy="71.5" r="1.9" fill="#ef4444"/><circle cx="111.5" cy="75.5" r="1.9" fill="#facc15"/><circle cx="111.5" cy="79.5" r="1.9" fill="#22c55e"/><g transform="translate(38 94) scale(0.42)"><path d="M-38 -44L0 -72L38 -44z" fill="#b91c1c"/><rect x="-32" y="-44" width="64" height="44" fill="#fde68a" stroke="#b45309" stroke-width="3"/><rect x="-8" y="-24" width="16" height="24" fill="#7c2d12"/></g><circle cx="38" cy="99" r="2.5" fill="#dc2626"/></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#dcfce7"/><rect x="84" y="0" width="22" height="124" fill="#cbd5e1"/><rect x="0" y="44" width="190" height="22" fill="#cbd5e1"/><path d="M95 4V40M95 70V104" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="70" y="104" width="50" height="18" fill="#1e3a8a" rx="3"/><text x="95" y="117" font-size="10" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">STATION</text><rect x="108" y="68" width="7" height="15" fill="#1e293b" rx="2"/><circle cx="111.5" cy="71.5" r="1.9" fill="#ef4444"/><circle cx="111.5" cy="75.5" r="1.9" fill="#facc15"/><circle cx="111.5" cy="79.5" r="1.9" fill="#22c55e"/><g transform="translate(38 34) scale(0.42)"><path d="M-38 -44L0 -72L38 -44z" fill="#b91c1c"/><rect x="-32" y="-44" width="64" height="44" fill="#fde68a" stroke="#b45309" stroke-width="3"/><rect x="-8" y="-24" width="16" height="24" fill="#7c2d12"/></g><circle cx="38" cy="39" r="2.5" fill="#dc2626"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#dcfce7"/><rect x="84" y="0" width="22" height="124" fill="#cbd5e1"/><rect x="0" y="44" width="190" height="22" fill="#cbd5e1"/><path d="M95 4V40M95 70V104" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="70" y="104" width="50" height="18" fill="#1e3a8a" rx="3"/><text x="95" y="117" font-size="10" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">STATION</text><rect x="108" y="68" width="7" height="15" fill="#1e293b" rx="2"/><circle cx="111.5" cy="71.5" r="1.9" fill="#ef4444"/><circle cx="111.5" cy="75.5" r="1.9" fill="#facc15"/><circle cx="111.5" cy="79.5" r="1.9" fill="#22c55e"/><g transform="translate(152 34) scale(0.42)"><path d="M-38 -44L0 -72L38 -44z" fill="#b91c1c"/><rect x="-32" y="-44" width="64" height="44" fill="#fde68a" stroke="#b45309" stroke-width="3"/><rect x="-8" y="-24" width="16" height="24" fill="#7c2d12"/></g><circle cx="152" cy="39" r="2.5" fill="#dc2626"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~read Question 1
Come out of the station and go straight on. Turn left at the traffic lights. My house is on the right. || اخرج من المحطة وامشِ إلى الأمام. انعطف يسارًا عند إشارة المرور. بيتي على اليمين.
? Which map is it? || أي خريطة؟
- A
- B *
- C
~~~

~~~view 180 112 Question 2
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="112" fill="#fef9c3"/><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><rect x="60" y="18" width="48" height="34" fill="#bae6fd" rx="2" stroke="#fff" stroke-width="3"/><path d="M84 18v34M60 35h48" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="58" y="16" width="52" height="38" fill="none" rx="2" stroke="#64748b" stroke-width="1.5"/><rect x="38" y="74" width="6" height="40" fill="#92400e" rx="2"/><rect x="129" y="88" width="5" height="26" fill="#92400e" rx="2"/><rect x="42" y="92" width="89" height="12" fill="#fff"/><rect x="68.72" y="88" width="59.36" height="16" fill="#60a5fa" rx="3"/><rect x="46" y="85" width="19.200000000000003" height="9" fill="#fff" rx="4" stroke="#94a3b8"/><rect x="139" y="84" width="46" height="6" fill="#a16207" rx="2"/><rect x="143" y="90" width="5" height="24" fill="#a16207"/><rect x="176" y="90" width="5" height="24" fill="#a16207"/><rect x="150" y="66" width="22" height="15" fill="#334155" rx="2"/><rect x="159" y="80" width="4" height="4" fill="#334155"/></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="112" fill="#fef9c3"/><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><rect x="128" y="18" width="40" height="34" fill="#bae6fd" rx="2" stroke="#fff" stroke-width="3"/><path d="M148 18v34M128 35h40" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="126" y="16" width="44" height="38" fill="none" rx="2" stroke="#64748b" stroke-width="1.5"/><rect x="16" y="74" width="6" height="40" fill="#92400e" rx="2"/><rect x="107" y="88" width="5" height="26" fill="#92400e" rx="2"/><rect x="20" y="92" width="89" height="12" fill="#fff"/><rect x="46.72" y="88" width="59.36" height="16" fill="#60a5fa" rx="3"/><rect x="24" y="85" width="19.200000000000003" height="9" fill="#fff" rx="4" stroke="#94a3b8"/><rect x="148.5" y="66" width="3" height="46" fill="#475569"/><rect x="141" y="111" width="18" height="3" fill="#475569" rx="1"/><path d="M143 54h14l6 16h-26z" fill="#facc15"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="112" fill="#fef9c3"/><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><rect x="60" y="18" width="48" height="34" fill="#bae6fd" rx="2" stroke="#fff" stroke-width="3"/><path d="M84 18v34M60 35h48" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="58" y="16" width="52" height="38" fill="none" rx="2" stroke="#64748b" stroke-width="1.5"/><rect x="38" y="74" width="6" height="40" fill="#92400e" rx="2"/><rect x="129" y="88" width="5" height="26" fill="#92400e" rx="2"/><rect x="42" y="92" width="89" height="12" fill="#fff"/><rect x="68.72" y="88" width="59.36" height="16" fill="#60a5fa" rx="3"/><rect x="46" y="85" width="19.200000000000003" height="9" fill="#fff" rx="4" stroke="#94a3b8"/><rect x="158.5" y="66" width="3" height="46" fill="#475569"/><rect x="151" y="111" width="18" height="3" fill="#475569" rx="1"/><path d="M153 54h14l6 16h-26z" fill="#facc15"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~read Question 2
There's a window in my bedroom, and my bed is under it. I haven't got a desk, but there's a lamp next to the bed. || توجد نافذة في غرفة نومي، وسريري تحتها. ليس عندي مكتب، لكن يوجد مصباح بجانب السرير.
? Which bedroom is it? || أي غرفة؟
- A
- B
- C *
~~~

~~~view 180 112 Question 3
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(95 114) scale(1.05)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#1e293b"/><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#0ea5e9" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="44" fill="#f8fafc" rx="6"/><path d="M0 -62V-26" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(95 114) scale(1.05)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#60a5fa" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#60a5fa" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#60a5fa" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke="#1e293b" stroke-width="1.6"><circle cx="-4.5" cy="-82" r="3.8"/><circle cx="4.5" cy="-82" r="3.8"/></g></g></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="112" width="190" height="12" fill="#e7d3b5"/><g transform="translate(95 114) scale(1.05)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#0ea5e9" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="44" fill="#f8fafc" rx="6"/><path d="M0 -62V-26" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#f8fafc" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke="#1e293b" stroke-width="1.6"><circle cx="-4.5" cy="-82" r="3.8"/><circle cx="4.5" cy="-82" r="3.8"/></g></g></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~read Question 3
Our new doctor has short dark hair and glasses. He always wears a white coat. || طبيبنا الجديد شعره قصير وداكن ويلبس نظارة. ويرتدي دائمًا معطفًا أبيض.
? Which is the doctor? || أيّهم الطبيب؟
- A
- B
- C *
~~~

~~~view 180 112 Question 4
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#fff"/><path d="M22 8V98H182" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="38" y="18" width="30" height="80" fill="#16a34a" rx="2"/><text x="53" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">tea</text><rect x="88" y="53" width="30" height="45" fill="#92400e" rx="2"/><text x="103" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">coffee</text><rect x="138" y="84" width="30" height="14" fill="#f97316" rx="2"/><text x="153" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">juice</text></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#fff"/><path d="M22 8V98H182" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="38" y="53" width="30" height="45" fill="#16a34a" rx="2"/><text x="53" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">tea</text><rect x="88" y="18" width="30" height="80" fill="#92400e" rx="2"/><text x="103" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">coffee</text><rect x="138" y="84" width="30" height="14" fill="#f97316" rx="2"/><text x="153" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">juice</text></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#fff"/><path d="M22 8V98H182" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="38" y="18" width="30" height="80" fill="#16a34a" rx="2"/><text x="53" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">tea</text><rect x="88" y="84" width="30" height="14" fill="#92400e" rx="2"/><text x="103" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">coffee</text><rect x="138" y="53" width="30" height="45" fill="#f97316" rx="2"/><text x="153" y="114" font-size="12.5" text-anchor="middle" font-weight="600" fill="#1e293b" font-family="system-ui,sans-serif">juice</text></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~read Question 4
People in our cafe drink a lot of tea and some coffee, but only a little juice. || الناس في مقهانا يشربون شايًا كثيرًا وبعض القهوة، لكن قليلًا من العصير فقط.
? Which chart is it? || أي رسم؟
- A *
- B
- C
~~~

~~~view 180 112 Question 5
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#e0f2fe"/><rect x="0" y="104" width="190" height="20" fill="#86efac"/><g transform="translate(36 116)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#2563eb" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(72 116)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><path d="M-4 -22V-3M4 -22V-3" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -2h-3M5 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -66h18l7 46h-32z" fill="#16a34a"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(106 116) scale(0.72)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#f97316" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#3f2a1d"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(134 116) scale(0.6)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#dc2626" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#e0f2fe"/><rect x="0" y="104" width="190" height="20" fill="#86efac"/><g transform="translate(36 116)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#2563eb" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(72 116)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><path d="M-4 -22V-3M4 -22V-3" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -2h-3M5 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -66h18l7 46h-32z" fill="#16a34a"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(106 116) scale(0.72)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#f97316" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#3f2a1d"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(134 116) scale(0.6)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#dc2626" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(166 116) scale(0.9)"><rect x="-16" y="-20" width="28" height="11" fill="#b45309" rx="5"/><rect x="-14" y="-12" width="4" height="12" fill="#b45309"/><rect x="6" y="-12" width="4" height="12" fill="#b45309"/><circle cx="15" cy="-24" r="7" fill="#b45309"/><path d="M12 -29l-5 7 3 2z" fill="#78350f"/><path d="M-15 -18q-7 -3 -6 -10" fill="none" stroke="#b45309" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-25" r="1.2" fill="#fff"/><circle cx="21" cy="-22" r="1.8" fill="#1e293b"/></g></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="0" y="0" width="190" height="124" fill="#e0f2fe"/><rect x="0" y="104" width="190" height="20" fill="#86efac"/><g transform="translate(36 116)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#2563eb" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(72 116)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><path d="M-4 -22V-3M4 -22V-3" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -2h-3M5 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -66h18l7 46h-32z" fill="#16a34a"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(106 116) scale(0.72)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#f97316" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#3f2a1d"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(166 116) scale(0.9)"><rect x="-16" y="-20" width="28" height="11" fill="#b45309" rx="5"/><rect x="-14" y="-12" width="4" height="12" fill="#b45309"/><rect x="6" y="-12" width="4" height="12" fill="#b45309"/><circle cx="15" cy="-24" r="7" fill="#b45309"/><path d="M12 -29l-5 7 3 2z" fill="#78350f"/><path d="M-15 -18q-7 -3 -6 -10" fill="none" stroke="#b45309" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-25" r="1.2" fill="#fff"/><circle cx="21" cy="-22" r="1.8" fill="#1e293b"/></g></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~read Question 5
This is my family: my mum and dad, my little brother and me. We've got a dog, but he isn't in the photo. || هذه عائلتي: أمي وأبي وأخي الصغير وأنا. عندنا كلب، لكنه ليس في الصورة.
? Which photo is it? || أي صورة؟
- A *
- B
- C
~~~`,
              done: R`٥ إجابات، ووضعت علامة في كل نص على الكلمة التي حسمت`,
              sol: R`**المفتاح:** 1B، 2C، 3C، 4A، 5A. كل إجابة بدرجة.

| رقم | ما حسمها | لماذا الباقي خطأ |
|---|---|---|
| 1 | [[left]] ثم [[on the right]] | في C البيت على اليمين قبل الإشارة. وفي A الشارع نفسه لكن البيت على **يسارك** |
| 2 | [[under it]] و [[a lamp]] | A فيها مكتب وليس فيها مصباح. وفي B النافذة ليست فوق السرير |
| 3 | [[short]] و [[glasses]] و [[white coat]] | A شعره طويل ودون نظارة. و B دون معطف |
| 4 | [[a lot]] ثم [[some]] ثم [[a little]] | في B القهوة أعلى. وفي C العصير أعلى من القهوة |
| 5 | [[isn't in the photo]] | في B و C الكلب. و C ينقصها شخص أيضًا |

**في (١) تخيّل نفسك تمشي.** خرجت من المحطة ووجهك إلى الأعلى. انعطفت يسارًا، فصار وجهك إلى اليسار. ويمينك الآن هو **الأعلى** في الخريطة.

~~~en
Turn left at the traffic lights. My house is on the right. || انعطف يسارًا عند إشارة المرور. بيتي على اليمين.
There's a lamp next to the bed. || يوجد مصباح بجانب السرير.
We've got a dog, but he isn't in the photo. || عندنا كلب، لكنه ليس في الصورة.
~~~` },
            { lvl: 'تطبيق', t: R`**Section 6: Answer the questions. (أجب عن الأسئلة) (٨ درجات).** أجب بكلمة أو بضع كلمات، لا بجمل طويلة.

~~~read بريد إلكتروني
Hi Lucy, I'm staying with my aunt in Edinburgh this week. It's cold here, but I love the city! || مرحبًا يا لوسي، أنا أقيم عند خالتي في إدنبرة هذا الأسبوع. الجو بارد هنا، لكني أحب المدينة!
Every morning we walk by the river, and then we have coffee in a little cafe. || كل صباح نتمشّى بجانب النهر، ثم نشرب القهوة في مقهى صغير.
My aunt is a nurse. She works at night, so she sleeps in the afternoon and I read my book. || خالتي ممرضة. تعمل في الليل، لذلك تنام بعد الظهر وأقرأ أنا كتابي.
I'm coming home on Sunday. Can you meet me at the station? Love, Rana || سأعود إلى البيت يوم الأحد. هل يمكنكِ أن تقابليني في المحطة؟ مع حبي، رنا
? 1. Who is Rana staying with? || عند مَن تقيم رنا؟
? 2. What is the weather like? || كيف الطقس؟
? 3. When does her aunt work? || متى تعمل خالتها؟
? 4. Where does Rana want to meet Lucy? || أين تريد رنا أن تقابل لوسي؟
~~~

~~~read مقالة في مجلة
A SHOP FULL OF BOOKS. Mr Baker has a small bookshop in Bath. The shop is eighty years old! || محل مليء بالكتب. لدى السيد بيكر محل كتب صغير في باث. عمر المحل ثمانون سنة!
He works there with his two daughters, and they sell old books, maps and cards. || يعمل فيه مع ابنتيه، ويبيعون كتبًا قديمة وخرائط وبطاقات.
Children love the shop because a big orange cat sits in the window all day. His name is Pepper. || الأطفال يحبون المحل لأن قطًا برتقاليًا كبيرًا يجلس في النافذة طوال اليوم. اسمه بيبر.
The shop is busy at the weekend, but it is closed on Wednesdays. || المحل مزدحم في عطلة نهاية الأسبوع، لكنه مغلق أيام الأربعاء.
? 5. How old is the shop? || كم عمر المحل؟
? 6. Who works with Mr Baker? || مَن يعمل مع السيد بيكر؟
? 7. Why do children love the shop? || لماذا يحب الأطفال المحل؟
? 8. Which day is the shop closed? || في أي يوم يُغلق المحل؟
~~~`,
              done: R`٨ إجابات، وأطولها ٥ كلمات`,
              sol: R`**كل إجابة بدرجة.** وأمام كل واحدة الجملة التي جاءت منها:

~~~en
her aunt || (١) خالتها
cold || (٢) بارد
at night || (٣) في الليل
at the station || (٤) في المحطة
eighty years old || (٥) ثمانون سنة
his two daughters || (٦) ابنتاه
because of the cat || (٧) بسبب القط
Wednesday || (٨) الأربعاء
~~~

| رقم | الفخ |
|---|---|
| (١) | [[my aunt]] في البريد كلام رنا. أنت تتكلم عنها، إذن [[her aunt]] |
| (٣) | [[in the afternoon]] وقت النوم لا العمل |
| (٤) | [[Where]] = مكان. و [[on Sunday]] جواب [[When]] |
| (٥) | [[80]] تكفي. لا تكتب [[old]] وحدها |
| (٦) | [[two daughters]] صحيحة أيضًا. أما [[Pepper]] فلا: هذا القط |
| (٧) | [[Why]] جوابها [[because]]. و [[a big orange cat]] وحدها مفهومة أيضًا |
| (٨) | [[busy at the weekend]] لا تعني مغلقًا، بل العكس |` },
            { lvl: 'تطبيق', t: R`**Section 7: Complete the notes. (أكمل الملاحظات من النص) (٧ درجات).** كلمة أو رقم في كل فراغ.

~~~read إعلان على موقع
THE WHITE HOUSE HOTEL, BRIGHTON. Do you need a holiday by the sea? || فندق وايت هاوس، برايتون. هل تحتاج إلى عطلة على البحر؟
Our small hotel has twelve rooms, and every room has a balcony. || فندقنا الصغير فيه اثنتا عشرة غرفة، ولكل غرفة شرفة.
A double room is £85 a night. Breakfast is free, but dinner isn't. || الغرفة المزدوجة بـ ٨٥ جنيهًا لليلة. الفطور مجاني، أما العشاء فلا.
You can bring your dog, but we can't have cats, sorry! || يمكنك أن تُحضر كلبك، لكن لا نستطيع أن نستقبل القطط، عذرًا!
The beach is five minutes on foot, and you can rent a bike for £10 a day. || الشاطئ على بعد خمس دقائق مشيًا، ويمكنك أن تستأجر دراجة بعشرة جنيهات في اليوم.
Our restaurant opens at seven o'clock every evening. Try the fish! || يفتح مطعمنا في السابعة كل مساء. جرّب السمك!
To book a room, email Mrs Taylor: whitehouse@mail.com || لحجز غرفة، أرسل بريدًا إلكترونيًا إلى السيدة تايلور: whitehouse@mail.com
~~~

| [[The White House Hotel]] | |
|---|---|
| [[Town]] | (١) ______ |
| [[How many rooms?]] | (٢) ______ |
| [[Price of a double room]] | [[£]] (٣) ______ [[a night]] |
| [[Free]] | (٤) ______ |
| [[Pets]] | [[only]] (٥) ______ |
| [[£10 a day]] | [[rent a]] (٦) ______ |
| [[Dinner from]] | (٧) ______ [[o'clock]] |`,
              done: R`٧ فراغات، كل فراغ كلمة أو رقم فقط`,
              sol: R`**كل فراغ بدرجة:**

| الفراغ | الإجابة | لماذا |
|---|---|---|
| (١) | [[Brighton]] | بجانب اسم الفندق، بحرف كبير |
| (٢) | [[12]] أو [[twelve]] | [[twelve rooms]] |
| (٣) | [[85]] | علامة [[£]] مكتوبة، لا تكرّرها |
| (٤) | [[breakfast]] | [[dinner isn't]] تعني أن العشاء بمقابل |
| (٥) | [[dogs]] | [[only]] + جمع. [[we can't have cats]] |
| (٦) | [[bike]] | [[rent a]] موجودة، فالكلمة وحدها |
| (٧) | [[seven]] أو [[7]] | [[five minutes]] هي المشي إلى الشاطئ |

**الملاحظات تسير بترتيب النص.** (٤) بين (٣) و (٥) في النص أيضًا. إذا تهت، فابحث بين الإجابتين اللتين حولها.

اترك النص مفتوحًا: القسم 8 عليه.` },
            { lvl: 'تحدي', t: R`**Section 8: Write an email. (اكتب رسالة عن نص القسم 7) (١٠ درجات).** تريد أن تذهب إلى الفندق مع عائلتك. أرسل بريدًا إلكترونيًا إلى السيدة تايلور:

- قل أي غرفة تريد أن تحجز، وكم ليلة، ومن أي تاريخ.
- قل مَن معك.
- اسأل سؤالًا واحدًا عن الفندق.

من ٣٠ إلى ٥٠ كلمة.`,
              done: R`من ٣٠ إلى ٥٠ كلمة عددتها، والنقاط الثلاث موجودة، وتحية وختام`,
              sol: R`**رسالة نموذجية:**

~~~en رد كامل (٤٥ كلمة)
m: Dear Mrs Taylor, || عزيزتي السيدة تايلور،
m: I'd like to book a double room for three nights, from the sixth of June. || أريد أن أحجز غرفة مزدوجة لثلاث ليالٍ، من ٦ يونيو.
m: I'm travelling with my wife and our small dog. || سأسافر مع زوجتي وكلبنا الصغير.
m: We don't have a car. How far is the hotel from the station, please? || ليست لدينا سيارة. كم يبعد الفندق عن المحطة من فضلكِ؟
m: Best wishes, Tarek Nabil || مع أطيب التمنيات، طارق نبيل
~~~

**قيّم نفسك (تقديرنا: ٥ معايير × ٢ = ١٠):**

| المعيار | ٢ | ١ | ٠ |
|---|---|---|---|
| المدى | كلمات الحجز والسفر | كلمات قليلة متكررة | لا تكفي ليُفهم |
| الصحة | خطأ أو خطآن | أخطاء كثيرة لكنه مفهوم | غير مفهوم |
| الربط | [[and, but, then]] | جمل متتالية | كلمات مفردة |
| الإملاء | الاسم والتاريخ والكلمات المألوفة صحيحة | بعض الأخطاء | أخطاء كثيرة |
| التواصل | النقاط الثلاث + سؤال | نقطتان | نقطة واحدة |

**الفخاخ:**

1. [[Hi Mrs Taylor]] لشخص لا تعرفه: [[Dear]] أفضل.
2. [[I like to book]] معناها «أحب أن أحجز» عادةً. «أريد» = [[I'd like to book]].
3. أن تسأل عن شيء مكتوب: [[Is breakfast free?]] موجودة في النص. وهذا يُظهر أنك لم تقرأ.
4. أقل من ٢٤ كلمة أو أكثر من ٥٥: قد تخسر درجات.` },
            { lvl: 'تحدي', t: R`**Section 9: Write about one picture. (اكتب عن صورة واحدة) (١٠ درجات).** اختر A أو B. اكتب وصفًا، أو قصة قصيرة، أو صفحة يوميات. من ٥٠ إلى ٨٠ كلمة.

~~~view 235 445 Section 9: اختر صورة واحدة
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}@media(max-width:520px){main{grid-template-columns:1fr}}</style>
<main>
<figure><svg viewBox="0 0 640 360" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:640px;margin:auto"><rect x="0" y="0" width="640" height="170" fill="#bae6fd"/><rect x="0" y="120" width="640" height="100" fill="#0ea5e9"/><rect x="0" y="205" width="640" height="155" fill="#fde68a"/><g transform="translate(560 52) scale(1.7)"><circle cx="0" cy="0" r="12" fill="#facc15"/><path d="M0 -17v-6M0 17v6M-17 0h-6M17 0h6M-12 -12l-4 -4M12 12l4 4M-12 12l-4 4M12 -12l4 -4" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M40 150q15 -8 30 0t30 0M250 165q15 -8 30 0t30 0M430 150q15 -8 30 0t30 0" fill="none" stroke="#e0f2fe" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(330 160)"><path d="M-60 -14h120l-18 26h-84z" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M0 -14v-78" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 -90v70h52z" fill="#dc2626"/></g><g transform="translate(150 340)"><path d="M0 0v-165" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-82 -150q82 -70 164 0z" fill="#f97316"/><path d="M-28 -150q28 -68 56 0z" fill="#fde68a"/></g><g transform="translate(205 338) scale(1.35)"><rect x="-26" y="-24" width="36" height="5" fill="#1d4ed8" rx="2"/><rect x="-26" y="-54" width="5" height="54" fill="#1d4ed8"/><rect x="8" y="-22" width="4" height="22" fill="#1d4ed8"/><g transform="translate(-2 0)"><path d="M-3 -22H16V-2" fill="none" stroke="#f8fafc" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><rect x="-11" y="-68" width="22" height="34" fill="#16a34a" rx="6"/><path d="M-9 -62L-3.3999999999999995 -51" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-3.3999999999999995 -51L10 -44" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="-44" r="3.2" fill="#f2c9a1"/><path d="M9 -62L15.399999999999999 -52" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.399999999999999 -52L14 -46" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="-46" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="-58" width="18" height="13" fill="#dc2626" rx="1"/></g></g></g><g transform="translate(440 338) scale(1.15)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#2563eb" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#facc15" rx="6"/><path d="M-9 -62L-19.4 -54" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-19.4 -54L-22 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-22" cy="-50" r="3.2" fill="#f2c9a1"/><path d="M9 -62L19.4 -58" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.4 -58L22 -58" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="-58" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(492 340) scale(1.7)"><circle cx="0" cy="-7" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/><path d="M0 -11l3 2.4 -1.2 3.8h-3.6l-1.2 -3.8z" fill="#1e293b"/></g><g transform="translate(570 342) scale(1.6)"><rect x="-16" y="-20" width="28" height="11" fill="#b45309" rx="5"/><rect x="-14" y="-12" width="4" height="12" fill="#b45309"/><rect x="6" y="-12" width="4" height="12" fill="#b45309"/><circle cx="15" cy="-24" r="7" fill="#b45309"/><path d="M12 -29l-5 7 3 2z" fill="#78350f"/><path d="M-15 -18q-7 -3 -6 -10" fill="none" stroke="#b45309" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-25" r="1.2" fill="#fff"/><circle cx="21" cy="-22" r="1.8" fill="#1e293b"/></g><circle cx="0" cy="0" r="0" fill="#fff"/></svg><figcaption dir="ltr"><b>Picture A</b></figcaption></figure>
<figure><svg viewBox="0 0 640 360" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:640px;margin:auto"><rect x="0" y="0" width="640" height="290" fill="#fef3c7"/><rect x="0" y="290" width="640" height="70" fill="#d6c1a0"/><rect x="270" y="50" width="110" height="84" fill="#bae6fd" rx="2" stroke="#fff" stroke-width="3"/><path d="M325 50v84M270 92h110" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="268" y="48" width="114" height="88" fill="none" rx="2" stroke="#64748b" stroke-width="1.5"/><circle cx="470" cy="82" r="38" fill="#fff" stroke="#334155" stroke-width="3.2"/><text x="484.8" y="59.8" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">1</text><text x="495.7" y="70.6" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">2</text><text x="499.6" y="85.4" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">3</text><text x="495.7" y="100.2" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">4</text><text x="484.8" y="111.1" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">5</text><text x="470" y="115.1" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">6</text><text x="455.2" y="111.1" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">7</text><text x="444.3" y="100.2" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">8</text><text x="440.4" y="85.4" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">9</text><text x="444.3" y="70.6" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">10</text><text x="455.2" y="59.8" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">11</text><text x="470" y="55.8" font-size="9.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">12</text><path d="M470 82L461.4 96.8" fill="none" stroke="#1e293b" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M470 82L470.0 56.9" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="470" cy="82" r="2.375" fill="#1e293b"/><rect x="20" y="190" width="220" height="120" fill="#94a3b8"/><rect x="20" y="180" width="220" height="12" fill="#475569"/><rect x="40" y="205" width="80" height="90" fill="#cbd5e1" rx="4"/><rect x="50" y="222" width="60" height="50" fill="#1e293b" rx="3"/><g transform="translate(88 180)"><rect x="-26" y="-30" width="52" height="30" fill="#dc2626" rx="4"/><path d="M-26 -20h-14M26 -20h14" fill="none" stroke="#dc2626" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -38q-6 -8 0 -16M8 -38q-6 -8 0 -16" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(175 345) scale(1.75)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#2563eb" rx="6"/><rect x="-8" y="-56" width="16" height="30" fill="#fff" rx="3"/><path d="M-9 -62L-23.4 -77" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-23.4 -77L-30 -96" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-30" cy="-96" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M124 178l-22 -28" fill="none" stroke="#92400e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="350" y="248" width="210" height="6" fill="#b45309" rx="2"/><rect x="354" y="254" width="5" height="86" fill="#b45309"/><rect x="551" y="254" width="5" height="86" fill="#b45309"/><g transform="translate(560 340)"><rect x="-14" y="-52" width="5" height="52" fill="#0d9488" rx="2"/><rect x="-14" y="-26" width="28" height="6" fill="#0d9488" rx="2"/><rect x="9" y="-22" width="5" height="22" fill="#0d9488"/></g><g transform="translate(350 340) scale(1.5)"><rect x="-18" y="-24" width="32" height="5" fill="#0d9488" rx="2"/><rect x="-18" y="-58" width="5" height="58" fill="#0d9488"/><rect x="10" y="-22" width="4" height="22" fill="#0d9488"/><g transform="translate(-4 0)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><rect x="-11" y="-68" width="22" height="34" fill="#ec4899" rx="6"/><path d="M-9 -62L2.6000000000000005 -54.5" fill="none" stroke="#ec4899" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M2.6000000000000005 -54.5L22 -51" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="-51" r="3.2" fill="#f2c9a1"/><path d="M9 -62L22.4 -54.5" fill="none" stroke="#ec4899" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M22.4 -54.5L28 -51" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="28" cy="-51" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></g></g><rect x="408" y="240" width="44" height="7" fill="#fff" rx="1" stroke="#64748b"/><path d="M402 236l10 -18" fill="none" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(480 248) scale(2)"><circle cx="0" cy="-8" r="8" fill="#dc2626"/><path d="M0 -15q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(525 248) scale(1.8)"><g transform="translate(0 0)"><rect x="-6" y="-12" width="12" height="12" fill="#2563eb" rx="2"/><path d="M6 -9q6 0 6 3t-6 3" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(470 338) scale(1.7)"><ellipse cx="0" cy="-8" rx="13" ry="8" fill="#f97316"/><path d="M-11 -9q-9 -3 -6 -13" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="-15" r="7" fill="#f97316"/><path d="M7 -19l1 -8 5 5zM17 -19l-1 -8 -4 5z" fill="#f97316"/><path d="M8.4 -16q1.4 1.6 2.8 0M13.2 -16q1.4 1.6 2.8 0" fill="none" stroke="#7c2d12" stroke-width="1" stroke-linecap="round"/></g></svg><figcaption dir="ltr"><b>Picture B</b></figcaption></figure>
</main>
~~~`,
              done: R`من ٥٠ إلى ٨٠ كلمة عن صورة واحدة، وكل ما فيها موجود في الصورة`,
              sol: R`**الصورة A، وصف:**

~~~en وصف (٦٥ كلمة)
f: This is a picture of a beach on a sunny day. || هذه صورة شاطئ في يوم مشمس.
f: A woman is sitting under a big orange umbrella. She has long brown hair, and she's reading a red book. || امرأة تجلس تحت مظلة برتقالية كبيرة. شعرها طويل وبني، وتقرأ كتابًا أحمر.
f: A boy in a yellow T-shirt is playing with a ball, and his dog is watching him. || ولد يرتدي قميصًا أصفر يلعب بكرة، وكلبه يراقبه.
f: There's a white boat on the water. || يوجد قارب أبيض على الماء.
f: I think they are happy because the weather is beautiful. || أظن أنهم سعداء لأن الجو جميل.
~~~

**الصورة B، يوميات:**

~~~en يوميات (٦٣ كلمة)
f: Dear Diary, || يومياتي العزيزة،
f: It's seven o'clock, and I'm in the kitchen with Dad. || الساعة السابعة، وأنا في المطبخ مع أبي.
f: He's cooking dinner, and it smells very good! He's wearing his white apron. || يطبخ العشاء، ورائحته طيبة جدًا! يرتدي مريلته البيضاء.
f: I'm sitting at the table, and I'm doing my homework. I have an apple and a cup of tea. || أنا أجلس إلى الطاولة وأحلّ واجبي. معي تفاحة وكوب شاي.
f: Our cat is sleeping under the table. He's always hungry, but now he's tired. || قطّنا نائم تحت الطاولة. هو جائع دائمًا، لكنه الآن متعب.
f: I love evenings at home. || أحب الأمسيات في البيت.
~~~

**قيّم نفسك (تقديرنا: المعايير الخمسة نفسها × ٢ = ١٠)** كما في القسم 8. وفي «التواصل» هنا اسأل: هل فيه شيء عن شخص أو شعور أو رأي؟

| الفخ | الصحيح |
|---|---|
| [[A woman sitting]] | [[A woman is sitting]] |
| [[The boy have a ball]] | [[The boy has a ball]] |
| قائمة أشياء: [[sea, sun, boy]] | جمل، وبينها [[and]] |
| أن تصف A و B | واحدة فقط |

**إذا توقفت عند ٤٠ كلمة:** أضف شعورًا + سببًا ([[They are happy because …]])، أو لونًا قبل كل شيء.` },
            { lvl: 'تحدي', t: R`**Section 11: Talk about a picture. (تحدّث عن صورة) دقيقتان.** يسألك الممتحِن عن الصورة، وأنت تجيب. شغّل مؤقّتًا لدقيقتين، وسجّل نفسك.

~~~view 400 212 Section 11: الصورة
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(1,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 640 360" role="img" aria-label="Picture: a station" style="display:block;width:100%;max-width:640px;margin:auto"><rect x="0" y="0" width="640" height="250" fill="#e2e8f0"/><rect x="0" y="0" width="640" height="34" fill="#475569"/><g transform="translate(250 232) scale(2.1)"><g transform="translate(0 0)"><rect x="-80" y="-2" width="170" height="3" fill="#78350f"/><path d="M-75 -52h118q24 4 34 30v12h-152z" fill="#1d4ed8"/><rect x="-75" y="-20" width="150" height="5" fill="#facc15"/><rect x="-66" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><rect x="-42" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><rect x="-18" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><rect x="6" y="-44" width="18" height="15" fill="#e0f2fe" rx="2"/><path d="M42 -44q14 4 20 16h-20z" fill="#e0f2fe"/><circle cx="-58" cy="-6" r="6" fill="#1e293b"/><circle cx="-36" cy="-6" r="6" fill="#1e293b"/><circle cx="20" cy="-6" r="6" fill="#1e293b"/><circle cx="44" cy="-6" r="6" fill="#1e293b"/></g></g><rect x="0" y="232" width="640" height="128" fill="#cbd5e1"/><rect x="0" y="232" width="640" height="6" fill="#facc15"/><circle cx="540" cy="82" r="34" fill="#fff" stroke="#334155" stroke-width="2.8"/><text x="553.3" y="62.1" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">1</text><text x="563" y="71.8" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">2</text><text x="566.5" y="85.1" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">3</text><text x="563" y="98.3" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">4</text><text x="553.3" y="108" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">5</text><text x="540" y="111.6" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">6</text><text x="526.7" y="108" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">7</text><text x="517" y="98.3" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">8</text><text x="513.5" y="85.1" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">9</text><text x="517" y="71.8" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">10</text><text x="526.7" y="62.1" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">11</text><text x="540" y="58.5" font-size="8.5" text-anchor="middle" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">12</text><path d="M540 82L529.2 71.2" fill="none" stroke="#1e293b" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M540 82L540.0 104.4" fill="none" stroke="#dc2626" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/><circle cx="540" cy="82" r="2.125" fill="#1e293b"/><rect x="390" y="50" width="80" height="56" fill="#1e3a8a" rx="4"/><text x="430" y="90" font-size="36" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">2</text><rect x="55" y="290" width="130" height="6" fill="#a16207" rx="2"/><rect x="55" y="299" width="130" height="6" fill="#a16207" rx="2"/><rect x="55" y="308" width="130" height="6" fill="#92400e" rx="2"/><rect x="61" y="310" width="5" height="20" fill="#334155"/><rect x="174" y="310" width="5" height="20" fill="#334155"/><g transform="translate(110 333) scale(1.5)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><rect x="-11" y="-68" width="22" height="34" fill="#16a34a" rx="6"/><path d="M-9 -62L-8.399999999999999 -55" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8.399999999999999 -55L0 -52" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-52" r="3.2" fill="#f2c9a1"/><path d="M9 -62L18.4 -56" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.4 -56L20 -54" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-54" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#94a3b8"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -66h14v20h-14zM8 -66h14v20h-14z" fill="#fff" stroke="#64748b" stroke-width="1"/></g></g><g transform="translate(350 345) scale(1.45)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#1e293b"/><path d="M-4 -22V-3M4 -22V-3" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 -2h-3M5 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-9 -66h18l7 46h-32z" fill="#dc2626"/><path d="M-9 -62L-14.399999999999999 -65" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-14.399999999999999 -65L-12 -72" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-12" cy="-72" r="3.2" fill="#f2c9a1"/><path d="M9 -62L20.4 -46" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.4 -46L24 -34" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="-34" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="386" y="315" width="24" height="30" fill="#2563eb" rx="4"/><path d="M393 315v-12h10v12" fill="none" stroke="#475569" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="386" y="325" width="24" height="3" fill="#fff8"/><rect x="325" y="232" width="9" height="17" fill="#1e293b" rx="2"/><g transform="translate(540 345) scale(1.05)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#facc15" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.4 -62" fill="none" stroke="#facc15" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.4 -62L16 -66" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-66" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(558 276)"><path d="M-6 0h12l-6 16z" fill="#d97706"/><circle cx="0" cy="-5" r="8" fill="#fbcfe8"/></g></svg></figure>
</main>
~~~

~~~hear Examiner=m أسئلة الممتحِن
Examiner: Look at the picture. Where are these people? || انظر إلى الصورة. أين هؤلاء الناس؟
? 1. Say your answer. || قل إجابتك.

Examiner: What can you see? || ماذا ترى؟
? 2. Say your answer. || قل إجابتك.

Examiner: Tell me about the woman. || حدّثني عن المرأة.
? 3. Say your answer. || قل إجابتك.

Examiner: What is the old man doing? || ماذا يفعل الرجل المسن؟
? 4. Say your answer. || قل إجابتك.

Examiner: And the boy? || والولد؟
? 5. Say your answer. || قل إجابتك.

Examiner: What time is it in the picture? || كم الساعة في الصورة؟
? 6. Say your answer. || قل إجابتك.

Examiner: Do you like travelling by train? Why? || هل تحب السفر بالقطار؟ لماذا؟
? 7. Say your answer. || قل إجابتك.
~~~`,
              done: R`دقيقتان من التسجيل، و ٧ إجابات، ولا سكتة أطول من ٤ ثوانٍ`,
              sol: R`**مقابلة نموذجية:**

~~~en Examiner=m Dina=f
Examiner: Look at the picture. Where are these people? || انظري إلى الصورة. أين هؤلاء الناس؟
Dina: They're at a train station. They're on platform two. || في محطة قطار. على الرصيف رقم اثنين.
Examiner: What can you see? || ماذا ترين؟
Dina: I can see a blue train. There's a clock, and there are three people. || أرى قطارًا أزرق. توجد ساعة، ويوجد ثلاثة أشخاص.
Examiner: Tell me about the woman. || حدّثيني عن المرأة.
Dina: She has long dark hair, and she's wearing a red dress. She's talking on the phone. She has a blue suitcase, so I think she's going on holiday. || شعرها طويل وداكن، وترتدي فستانًا أحمر. تتكلم في الهاتف. معها حقيبة سفر زرقاء، لذلك أظن أنها مسافرة في عطلة.
Examiner: What is the old man doing? || ماذا يفعل الرجل المسن؟
Dina: He's sitting and reading. Maybe he's waiting for his wife. || يجلس ويقرأ. ربما ينتظر زوجته.
Examiner: And the boy? || والولد؟
Dina: He's eating an ice cream. He looks happy! || يأكل آيس كريم. يبدو سعيدًا!
Examiner: What time is it in the picture? || كم الساعة في الصورة؟
Dina: It's half past ten. || العاشرة والنصف.
Examiner: Do you like travelling by train? Why? || هل تحبين السفر بالقطار؟ لماذا؟
Dina: Yes, I do, because I can read or sleep. And it's cheaper than a taxi! || نعم، لأني أستطيع أن أقرأ أو أنام. وهو أرخص من سيارة الأجرة!
~~~

**لماذا هذا جيد:** معظم الإجابات جملتان على الأقل، وفيها تخمين ([[I think, Maybe]])، وسبب ([[because, so]]). وفي السؤال الأخير تركت الصورة وتحدّثت عن نفسها، وهذا ما يطلبه الممتحِن.

**الفخ:** [[The woman has a phone in her hand]] جملة صحيحة، لكن [[She's talking on the phone]] تقول ماذا تفعل، وأكثر الأسئلة عن الصورة عن الفعل.` },
            { lvl: 'تحدي', t: R`**Section 12: Role play. (تمثيل أدوار) دقيقة ونصف.** لديك ١٥ ثانية لتقرأ البطاقة، ثم ابدأ.

> **البطاقة التي يعطيك إياها الممتحِن:** [[You are at a friend's birthday party. The examiner is another guest. You don't know him.]]
>
> 1. [[Say hello and say your name.]]
> 2. [[Ask where he lives.]]
> 3. [[Offer him something to drink.]]
> 4. [[Answer his question about your job or studies.]]
> 5. [[Say goodbye.]]

سجّل دورك أنت. ودور الممتحِن اقرأه من الحل، أو اطلب من شخص أن يقرأه.`,
              done: R`نُفّذت التعليمات الخمس في دقيقة ونصف، ولم تقرأ البطاقة بصوت عالٍ`,
              sol: R`**نسخة نموذجية:**

~~~en Examiner=m You=f
You: Hello! I'm Salma. I'm Jack's friend from college. || مرحبًا! أنا سلمى. صديقة جاك من الكلية. (١)
Examiner: Hi, Salma. I'm Paul. Nice to meet you. || مرحبًا يا سلمى. أنا بول. سعدت بلقائكِ.
You: Nice to meet you too. Where do you live, Paul? || وأنا أيضًا. أين تسكن يا بول؟ (٢)
Examiner: I live in Oxford. It's not far from here. || أسكن في أكسفورد. ليست بعيدة عن هنا.
You: That's a beautiful city! Would you like something to drink? There's tea, and there's orange juice. || مدينة جميلة! هل تحب أن تشرب شيئًا؟ يوجد شاي، ويوجد عصير برتقال. (٣)
Examiner: Orange juice, please. So, what do you do, Salma? || عصير برتقال من فضلكِ. وماذا تعملين يا سلمى؟
You: I'm a student. I study science, and I work in a shop at the weekend. Here's your juice. || أنا طالبة. أدرس العلوم، وأعمل في محل في عطلة نهاية الأسبوع. تفضّل عصيرك. (٤)
Examiner: Thank you. || شكرًا.
You: You're welcome. Oh, it's late! I have to go now. It was nice to meet you. Goodbye! || عفوًا. أوه، تأخر الوقت! يجب أن أذهب الآن. سعدت بلقائك. إلى اللقاء! (٥)
Examiner: Goodbye, Salma. || إلى اللقاء يا سلمى.
~~~

**الكلام كله من ٢٥ (القسمان 11 و 12 معًا).** لا يقول الدليل كم لكل معيار، فقيّم كل معيار من ٥ تقديرًا:

| المعيار | ٥ | ٣ | ١ |
|---|---|---|---|
| الطلاقة | جمل قصيرة متتالية | توقفات كثيرة لكنك تكمل | كلمة كلمة |
| التفاعل | تسأل وتجيب | تجيب فقط | تحتاج إلى إعادة كل مرة |
| المفردات | كلمات الصورة والموقف | الأساسي منها | تشير بيدك |
| الصحة | معظم الجمل سليمة | مفهوم مع أخطاء | صعب الفهم |
| النطق | مفهوم من أول مرة | مفهوم مع تركيز | تحتاج إلى كتابته |

**الفخاخ:** [[Where he lives?]] نقلتها من البطاقة: السؤال [[Where do you live?]]. و [[Do you want drink?]]: [[Would you like something to drink?]] أفضل وأكثر أدبًا.

**انتهيت؟** ارجع إلى ورقة الدرجات في الشرح، واملأها كلها.` },
          ],
          ref: [
            { t: "رسمي: Pearson Level A1, practice test 1 (zip, with audio)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-practice-tests/Level-A1-Foundation.zip" },
            { t: "رسمي: Pearson Level A1, practice test 2 (zip, with audio)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-practice-tests/Level-A1-Foundation-P2.zip" },
            { t: "Pearson: official practice tests with audio", url: "https://qualifications.pearson.com/en/qualifications/international-certificate/international-certificate/resources.html" },
            { t: "Pearson English International Certificate A1: دليل الامتحان المكتوب (الأقسام، والدرجات، والمعايير)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf" },
            { t: "Pearson: Functions and Notions، مستوى A1", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "CEFR Companion volume: مستوى A1 في المهارات الأربع", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ],
        },
        {
          cmd: "Mock exam 2: LanguageCert", title: "امتحان تجريبي كامل على نمط LanguageCert",
          pre: ["ena1/Exam: short messages and dictation", "ena1/Exam: at the café", "ena1/Exam: my day", "ena1/Exam: in the shop", "ena1/Exam: let's meet", "ena1/Exam: on the road", "ena1/Exam: work and study", "ena1/Exam: find the differences"],
          desc: R`ورقة LanguageCert Preliminary A1 كاملة: ٤ أجزاء للاستماع، و ٤ للقراءة، و ٢ للكتابة، والمجموع ٧٦ درجة خام، ثم ٤ أجزاء للكلام في نحو ٦ دقائق. الترتيب نفسه وعدد الأسئلة نفسه، والنصوص كلها جديدة، ومع كل إجابة السبب والفخ.

الفرق عن Pearson: لا يوجد تسجيل يُسمع مرة واحدة فقط، والمطلوب في الكتابة أقصر، وفي الكلام تبدأ أنت أيضًا.`,
          teach: R`## الموقف: السؤال الأول يُقال بصوت عالٍ

في امتحان الكلام أمامك ممتحِن وجهاز تسجيل. والممتحِن الذي معك ليس هو من يقيّمك: التسجيل يذهب إلى شخص آخر يضع الدرجة. أي تكلّم إلى الميكروفون، لا إلى ابتسامة الممتحِن.

~~~en Examiner=f Ziad=m الدقيقة الأولى
Examiner: Hello. My name is Emma Hill. What's your first name? || مرحبًا. اسمي إيما هيل. ما اسمك الأول؟
Ziad: It's Ziad. || زياد.
Examiner: Can you spell your family name, please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
Ziad: Yes. It's Saleh. S, A, L, E, H. || نعم. صالح. S, A, L, E, H.
Examiner: Thank you. Where are you from? || شكرًا. من أين أنت؟
Ziad: I'm from Egypt. I live in Giza. || أنا من مصر. أسكن في الجيزة.
Examiner: What do you like doing at the weekend? || ماذا تحب أن تفعل في عطلة نهاية الأسبوع؟
Ziad: I like cooking, and I play football with my cousins. || أحب الطبخ، وألعب كرة القدم مع أبناء عمي.
~~~

## الورقة كلها

**الاستماع: نحو ٢٠ دقيقة. كل شيء يُسمع مرتين.**

| الجزء | المطلوب | الدرجة | شرحناه في |
|---|---|---|---|
| Listening 1 | ٧ جمل قصيرة، وتختار رقمًا أو كلمة أو علامة | ٧ | [[Exam: short messages and dictation]] |
| Listening 2 | ٧ جمل، وتختار أفضل رد | ٧ | [[Exam: short messages and dictation]] |
| Listening 3 | ٦ محادثات بين شخصين | ٦ | [[Exam: at the café]] |
| Listening 4 | محادثة واستمارة من ٦ خانات | ٦ | [[Exam: my day]] |

**القراءة والكتابة: ساعة وثلث معًا.**

| الجزء | المطلوب | الدرجة | شرحناه في |
|---|---|---|---|
| Reading 1 | ٦ نصوص، في كل منها كلمة ناقصة | ٦ | [[Exam: short messages and dictation]] |
| Reading 2 | نص تنقصه ٥ جمل، وأمامك ٦ | ٥ | [[Exam: let's meet]] |
| Reading 3 | ٤ نصوص، و ٧ أسئلة توصيل | ٧ | [[Exam: in the shop]] |
| Reading 4 | ٨ جمل تصلها بـ ٨ نصوص | ٨ | [[Exam: on the road]] |
| Writing 1 | ٤ جمل عن موضوع، نحو ٣٠ كلمة | ١٢ | [[Exam: my day]] |
| Writing 2 | رسالة من ٢٠ إلى ٣٠ كلمة | ١٢ | [[Exam: work and study]] |

الاستماع ٢٦ + القراءة ٢٦ + الكتابة ٢٤ = **٧٦**.

**الكلام: نحو ٦ دقائق، ٤ أجزاء لها الأهمية نفسها.**

| الجزء | المطلوب | شرحناه في |
|---|---|---|
| Speaking 1 | تتهجّى اسم عائلتك، وبلدك، وحتى ٥ أسئلة | [[Exam: introduce yourself]] |
| Speaking 2 | موقفان أو أكثر: مرة تجيب، ومرة تبدأ | [[Exam: at the café]] |
| Speaking 3 | صورتان متشابهتان: المتشابه والمختلف | [[Exam: find the differences]] |
| Speaking 4 | ٣٠ ثانية تحضير، ونصف دقيقة كلام، ثم أسئلة | [[Exam: work and study]] |

أسئلة Speaking 1 قصيرة ومتوقّعة:

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Can you ___ your family name, please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
- spell *
- spelling
- spells
> بعد [[can]] الفعل في أصله.
? What's your ___ name? || ما اسمك الأول؟
- first *
- one
- firstly
> الاسم الأول [[first name]].
? Where ___ you from? || من أين أنت؟
- are *
- do
- is
> [[from]] ليس فعلًا، فنحتاج إلى [[be]]: [[Where are you from?]]
~~~

## الدرجات: ٧٥ من ١٥٠ نجاح

هنا رقمان مختلفان يجب أن تفرّق بينهما:

| | الدرجة الخام (التي تعدّها) | الدرجة المحوّلة (التي في الشهادة) | [[Pass]] نجاح | [[High Pass]] |
|---|---|---|---|---|
| المكتوب (استماع + قراءة + كتابة) | من ٧٦ | من ١٥٠ | ٧٥ | ١٠١ |
| الكلام | من ١٢ | من ٥٠ | ٢٥ | ٣٥ |

**كيف تصير ٧٦ إلى ١٥٠؟** LanguageCert تحوّلها، ودليلها لا يذكر المعادلة. فلا يصح أن تقول «حصلت على ٣٨ إذن نجحت». ما ستحسبه هنا **خام وتقريبي**، يريك أين أنت ضعيف.

**الكتابة** على ٤ معايير: تنفيذ المطلوب، والقواعد، والمفردات (ومعها الإملاء)، والتنظيم (ومعه علامات الترقيم).

**والكلام** على ٤ معايير، كل معيار من ٠ إلى ٣، أي ٤ × ٣ = ١٢: تنفيذ المطلوب والترابط، والقواعد، والمفردات، والنطق والتنغيم والطلاقة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I ___ the exam! I'm so happy. || نجحت في الامتحان! أنا سعيد جدًا.
- passed *
- pass
- passing
> انتهى الامتحان: الماضي [[passed]].
? She ___ pass the writing test, so she has to take it again. || لم تنجح في اختبار الكتابة، فيجب أن تعيده.
- didn't *
- not
- wasn't
> نفي الماضي مع فعل عادي: [[didn't]] + الفعل في أصله.
~~~

## كيف تقسّم الساعة والثلث

يعطيك الدليل ٨٠ دقيقة للقراءة والكتابة معًا. وهذا التقسيم اقتراح منا:

| الجزء | الوقت |
|---|---|
| Reading 1 و 2 | ٢٠ دقيقة |
| Reading 3 و 4 | ٢٥ دقيقة |
| Writing 1 و 2 | ٢٥ دقيقة |
| المراجعة | ١٠ دقائق |

~~~order Put the words in order. (رتّب الكلمات)
Write / your / answers / on / the / paper. || اكتب إجاباتك على الورقة.
Don't / stop / on / a / difficult / question. || لا تتوقف عند سؤال صعب.
Count / the / words / in / your / message. || عُدّ الكلمات في رسالتك.
~~~

## قبل أن تبدأ: الصوت وصوتك

~~~hear جرّب الصوت
f: Is there a bank near here? || هل يوجد بنك قريب من هنا؟
? What is the best answer? || ما أفضل رد؟
- Yes, there's one next to the cinema. * || نعم، يوجد واحد بجانب السينما.
- Yes, I have. || نعم، عندي.
- It's nine o'clock. || الساعة التاسعة.
~~~

~~~speak
My family name is Saleh. || اسم عائلتي صالح.
Sorry, can you say that again, please? || عذرًا، هل يمكنك أن تعيد ذلك من فضلك؟
In my picture, there's a boy on a bike. || في صورتي يوجد ولد على دراجة.
What about your picture? || وماذا عن صورتك؟
It's the same in my picture. || الشيء نفسه في صورتي.
I'd like to talk about my favourite shop. || أريد أن أتحدث عن محلي المفضّل.
~~~

## قواعد اللعبة

1. الاستماع: مرتان لكل تسجيل، ولا ثالثة.
2. إجاباتك في ورقة: رقم السؤال وحرف.
3. الكتابة بالقلم، وعُدّ الكلمات.
4. الحلول مغلقة حتى تُنهي المكتوب كله.

## ورقة درجاتك

| الجزء | من | درجتي |
|---|---|---|
| Listening 1 و 2 و 3 و 4 | ٧ + ٧ + ٦ + ٦ = **٢٦** | |
| Reading 1 و 2 و 3 و 4 | ٦ + ٥ + ٧ + ٨ = **٢٦** | |
| Writing 1 و 2 (تقديرك) | ١٢ + ١٢ = **٢٤** | |
| **المكتوب الخام** | **٧٦** | |
| **الكلام الخام** (تقديرك) | **١٢** | |

اكتب الأرقام بالحروف، كما ستكتبها في Listening 4:

~~~fill Write the numbers in words. (اكتب الأرقام بالحروف)
Listening has (26) [twenty-six] marks. || للاستماع ٢٦ درجة.
Writing has (24) [twenty-four] marks. || للكتابة ٢٤ درجة.
The written exam has (76) [seventy-six] marks. || للامتحان المكتوب ٧٦ درجة.
~~~

## ماذا تعني نتيجتك

| أخطأت في | السبب غالبًا | الخطة |
|---|---|---|
| Listening 1 | الأرقام والأوقات والحروف | [[What time is it?]] و [[How much is it?]] |
| Listening 2 | أجبت عن كلمة لا عن السؤال | [[Do you work on Fridays?]] لأجل كلمات السؤال |
| Listening 3 | فهمت الكلام ولم تفهم الموقف | [[Exam: at the café]] |
| Listening 4 | أخذت أول معلومة، ثم صُحّحت بعدها | [[Exam: my day]] |
| Reading 1 | كلمة صغيرة: [[for, any, every]] | [[There's some milk in the fridge]] و [[I get up at seven]] |
| Reading 2 | لم تربط ما قبل الفراغ بما بعده | [[Exam: let's meet]] |
| Reading 3 | خدعتك كلمة مشتركة | [[Exam: in the shop]] |
| Reading 4 | لم تفهم اللافتة | [[You mustn't park here]] |
| Writing 1 و 2 | نقطة ناقصة أو عدد الكلمات | [[Exam: my day]] و [[Exam: work and study]] |
| Speaking | أجبت ولم تسأل | [[Exam: find the differences]] |

**أكثر من خطأين في جزء** = خذ درسه قبل أي شيء آخر. **خطأ أو اثنان** = اقرأ الفخ في الحل وأكمل. وإذا شعرت أن الاستماع كله ثقيل، فارجع إلى [[The sounds of English]] وابدأ من الأصوات.

Listening 2 يختبر الرد المناسب. جرّب:

~~~quiz Choose the best answer. (اختر أفضل رد)
? A: Thank you very much! B: ___ || أ: شكرًا جزيلًا! ب: ___
- You're welcome. *
- Yes, please.
- I'm fine.
> الرد على [[Thank you]] هو [[You're welcome]].
? A: Would you like a coffee? B: ___ || أ: هل تريد قهوة؟ ب: ___
- Yes, please. *
- Yes, I would like.
- You're welcome.
> [[I would like]] تحتاج إلى شيء بعدها. والرد القصير على العرض [[Yes, please]].
? A: How are you? B: ___ || أ: كيف حالك؟ ب: ___
- Fine, thanks. *
- I'm twenty.
- By bus.
> [[I'm twenty]] جواب العمر، و [[By bus]] جواب [[How do you go…?]]
~~~

## من الحياة الحقيقية

~~~yt mNSYnSYt6Eg LanguageCert A1 (Preliminary): sample interview
- **قبل أن تشغّله:** ارسم ٤ خانات، واحدة لكل جزء من الكلام.
- **وأنت تشاهد:** قيّم الممتحَن من ٠ إلى ٣ في كل معيار من المعايير الأربعة، كما يفعل المصحّح.
- **بعده:** قيّم تسجيلك أنت بالورقة نفسها.
~~~

## البوابة الأخيرة: الامتحان الرسمي نفسه

الامتحان الذي حللته هنا من كتابتنا، على شكل الامتحان الحقيقي. أما الحكم الأخير فللجهة نفسها: تنشر **LanguageCert** امتحانات تجريبية مجانية ومعها ملفات الصوت. لا تدخل الامتحان الحقيقي قبل أن تحل واحدًا منها كاملًا.

الملفات في «المرجع» أسفل الدرس، وأسماؤها تبدأ بكلمة «رسمي»:

- الامتحان المكتوب والسمع: ملف فيه ورقة الأسئلة، وأربعة ملفات صوت، ونص التسجيلات، وجدول الإجابات.
- امتحان الكلام: الورقة التي يقرأ منها الممتحن أسئلته.
- صفحة LanguageCert: فيها أوراق أخرى للتدريب بعد الأولى.

1. نزّل الملف وفك ضغطه، واطبع ورقة الأسئلة أو افتحها على شاشة، ومعك قلم وورقة للإجابات.
2. شغّل ملفات الصوت من P1 إلى P4 بالترتيب، من غير إيقاف ولا إعادة: كل ما تحتاج إليه مسجّل فيها.
3. اضبط ساعة على وقت الورقة المكتوب في أول هذا الدرس، ولا تفتح القاموس ولا ملف الإجابات.
4. للتصحيح استعمل ملف الإجابات الذي ينتهي اسمه بـ [[Ms]] (mark scheme)، واكتب درجة كل جزء في جدول.
5. كل جزء خسرت فيه أكثر من ثلث درجاته: ارجع إلى الدرس الذي يدرّب عليه، ثم حل امتحانًا ثانيًا بعد أيام، لا في اليوم نفسه.`,
          deep: {
            why: R`يقيس LanguageCert **المواقف** أكثر من القواعد: شخص يكلّمك فتردّ، أو لافتة أمامك فتفهم المطلوب، أو صديق يريد منك ردًّا. لذلك في كثير من أجزائه «صِل» و «اختر أفضل رد»، وقليل منها «املأ الفراغ بقاعدة».`,
            how: R`في كل سؤال اختيارات اسأل: **لماذا الاختياران الآخران خطأ؟** إذا عرفت أن تقول السبب، فأنت فاهم ولا تخمّن. وهذا ما تفعله معك جداول الفخاخ في الحلول.`,
            when: R`إذا كنت ستدخل LanguageCert فعلًا، فافعل هذا مرتين: الآن، وبعد شهر. وإذا كنت ستدخل Pearson أو Trinity، فخذ من هنا الاستماع والكلام فقط: تدريب إضافي على شيء سيفيدك في الثلاثة.`,
            mistakes: R`- أن تقول «حصلت على ٥٠٪ إذن نجحت». الدرجة الخام غير المحوّلة.
- أن تكتب Writing 1 نقاطًا: المطلوب ٤ جمل كاملة.
- أن تكتب ٤٥ كلمة في Writing 2. المطلوب من ٢٠ إلى ٣٠.
- أن تنتظر في Speaking 2 أن يبدأ الممتحِن، وقد قال [[You start]].
- أن تمثّل في Speaking 2 شخصية أخرى: أنت دائمًا أنت.
- أن تصف صورتك كلها في Speaking 3 دون أي سؤال.
- أن تكتب جملًا في الثواني الثلاثين في Speaking 4: خمس كلمات تكفي.`
          },
          try: R`قل لنفسك موقفًا واحدًا كل يوم من نوع Speaking 2، وأنت تمشي: في المحل، في الحافلة، مع جارك. أنت من يبدأ، وتكمل ٤ جمل ذهابًا وإيابًا.`,
          practice: [
            { lvl: 'سريع', t: R`**Listening Part 1: Listen and choose. (استمع واختر) (٧ درجات).** جملة قصيرة، وتختار. كل جملة مرتين.

~~~hear الأسئلة من ١ إلى ٥
m: The English class is in room fifteen. || حصة الإنجليزية في الغرفة رقم خمسة عشر.
? 1. Which room? || أي غرفة؟
- 5
- 15 *
- 50

f: My family name is Evans. That's E, V, A, N, S. || اسم عائلتي إيفانز. E, V, A, N, S.
? 2. What is her name? || ما اسمها؟
- Evans * || إيفانز
- Ivans || آيفانز
- Evens || إيفنز

m: The next train to Bristol leaves at quarter past eight. || القطار التالي إلى بريستول يغادر في الثامنة والربع.
? 3. What time is the train? || في أي ساعة القطار؟
- 7:45
- 8:45
- 8:15 *

f: A small coffee is two pounds sixty. || القهوة الصغيرة بجنيهين وستين بنسًا.
? 4. How much is it? || بكم هي؟
- £2.60 *
- £2.16
- £6.20

m: The shop is closed on Thursday this week. || المحل مغلق يوم الخميس هذا الأسبوع.
? 5. Which day is it closed? || في أي يوم هو مغلق؟
- Tuesday || الثلاثاء
- Thursday * || الخميس
- Saturday || السبت
~~~

~~~view 180 112 رقم ٦
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="35" y="6" width="120" height="112" fill="#fff" rx="10" stroke="#334155" stroke-width="3"/><g transform="translate(95 96) scale(1.1)"><g transform="translate(-4 0) scale(4)"><rect x="-6" y="-12" width="12" height="12" fill="#1e293b" rx="2"/><path d="M6 -9q6 0 6 3t-6 3" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="35" y="6" width="120" height="112" fill="#fff" rx="10" stroke="#334155" stroke-width="3"/><path d="M75 40v50M66 34v16q0 8 9 8t9 -8v-16M75 34v18" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M112 92V34q12 10 10 34h-10" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><rect x="35" y="6" width="120" height="112" fill="#fff" rx="10" stroke="#334155" stroke-width="3"/><g transform="translate(95 108) scale(0.95)"><g transform="translate(0 0)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#1e293b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#1e293b" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear رقم ٦
f: You can have dinner in the restaurant on the second floor. || يمكنكم أن تتعشّوا في المطعم الذي في الطابق الثاني.
? 6. Which sign is it? || أي علامة؟
- A
- B *
- C
~~~

~~~view 180 112 رقم ٧
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:210px;margin:auto"><circle cx="95" cy="62" r="50" fill="#fff" stroke="#dc2626" stroke-width="9"/><g transform="translate(95 88) scale(1.3)"><g transform="translate(0 0)"><rect x="-16" y="-20" width="28" height="11" fill="#1e293b" rx="5"/><rect x="-14" y="-12" width="4" height="12" fill="#1e293b"/><rect x="6" y="-12" width="4" height="12" fill="#1e293b"/><circle cx="15" cy="-24" r="7" fill="#1e293b"/><path d="M12 -29l-5 7 3 2z" fill="#78350f"/><path d="M-15 -18q-7 -3 -6 -10" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-25" r="1.2" fill="#fff"/><circle cx="21" cy="-22" r="1.8" fill="#1e293b"/></g></g><path d="M61 28L129 96" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>A</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:210px;margin:auto"><circle cx="95" cy="62" r="50" fill="#fff" stroke="#dc2626" stroke-width="9"/><rect x="70" y="44" width="50" height="36" fill="#1e293b" rx="5"/><rect x="82" y="37" width="20" height="9" fill="#1e293b" rx="2"/><circle cx="95" cy="62" r="12" fill="#fff"/><circle cx="95" cy="62" r="7" fill="#1e293b"/><path d="M61 28L129 96" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>B</b></figcaption></figure>
<figure><svg viewBox="0 0 190 124" role="img" aria-label="Picture C" style="display:block;width:100%;max-width:210px;margin:auto"><circle cx="95" cy="62" r="50" fill="#fff" stroke="#dc2626" stroke-width="9"/><rect x="80" y="32" width="30" height="60" fill="#1e293b" rx="6"/><rect x="84" y="38" width="22" height="42" fill="#fff" rx="1"/><circle cx="95" cy="86" r="3" fill="#fff"/><path d="M61 28L129 96" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg><figcaption dir="ltr"><b>C</b></figcaption></figure>
</main>
~~~

~~~hear رقم ٧
m: I'm sorry, you can't use your phone here. || آسف، لا يمكنك أن تستخدم هاتفك هنا.
? 7. Which sign is it? || أي علامة؟
- A
- B
- C *
~~~`,
              done: R`٧ إجابات، ولم تسمع أي جملة أكثر من مرتين`,
              sol: R`**المفتاح:** 1 [[15]]، 2 [[Evans]]، 3 [[8:15]]، 4 [[£2.60]]، 5 [[Thursday]]، 6B، 7C. كل إجابة بدرجة.

| رقم | الفخ |
|---|---|
| 1 | [[fifteen]] النبر في آخرها. و [[fifty]] النبر في أولها |
| 2 | حرف [[E]] بالإنجليزية صوته «إي»، وحرف [[I]] صوته «آي». وبعد الـ [[v]] يأتي [[A]] لا [[E]] |
| 3 | [[past]] = بعد، إذن ٨:١٥. أما [[quarter to eight]] فهي ٧:٤٥ |
| 4 | [[sixty]] بعد الجنيهات = بنسات. و ١٦ بنسًا اسمها [[sixteen]] |
| 5 | [[Tuesday]] و [[Thursday]] أكثر يومين يختلطان. استمع إلى أول صوت: /tj/ أم /θ/ |
| 6 | [[dinner]] و [[restaurant]]: شوكة وسكين. والكوب للمقهى |
| 7 | [[can't]] + [[phone]]. العلامات الثلاث كلها «ممنوع»، والاسم هو الذي يفرّق |

~~~en
That's E, V, A, N, S. || E, V, A, N, S.
The train leaves at quarter past eight. || يغادر القطار في الثامنة والربع.
A small coffee is two pounds sixty. || القهوة الصغيرة بجنيهين وستين بنسًا.
~~~` },
            { lvl: 'سريع', t: R`**Listening Part 2: Choose the best answer. (اختر أفضل رد) (٧ درجات).** يقول شخص جملة. اختر أفضل رد.

~~~hear
m: Would you like to come to my party? || هل تحبين أن تأتي إلى حفلتي؟
? 1. Choose the best answer. || اختر أفضل رد.
- Yes, I like it. || نعم، أحبها.
- I'd love to, thanks. * || بكل سرور، شكرًا.
- It's on the table. || على الطاولة.

f: Where does your brother work? || أين يعمل أخوك؟
? 2. Choose the best answer. || اختر أفضل رد.
- In a hospital. * || في مستشفى.
- At nine o'clock. || في التاسعة.
- By bus. || بالحافلة.

m: I'm sorry I'm late. || آسف لأني تأخرت.
? 3. Choose the best answer. || اختر أفضل رد.
- You're welcome. || عفوًا.
- Yes, please. || نعم، من فضلك.
- Don't worry. * || لا تقلق.

f: How much are these shoes? || بكم هذا الحذاء؟
? 4. Choose the best answer. || اختر أفضل رد.
- They're size seven. || مقاسه سبعة.
- They're forty pounds. * || بأربعين جنيهًا.
- There are two. || يوجد اثنان.

m: Can I open the window? || هل يمكنني أن أفتح النافذة؟
? 5. Choose the best answer. || اختر أفضل رد.
- Yes, of course. * || نعم، طبعًا.
- Yes, I am. || نعم، أنا كذلك.
- No, it isn't. || لا، ليس كذلك.

f: What does your teacher look like? || كيف تبدو معلّمتك؟
? 6. Choose the best answer. || اختر أفضل رد.
- She likes music. || تحب الموسيقى.
- She's very well, thanks. || بخير جدًا، شكرًا.
- She's tall with fair hair. * || طويلة وشعرها أشقر.

m: Whose umbrella is this? || لمن هذه المظلة؟
? 7. Choose the best answer. || اختر أفضل رد.
- It's raining. || إنها تمطر.
- It's mine. * || إنها لي.
- It's black. || سوداء.
~~~`,
              done: R`٧ إجابات، وأمام كل إجابة كلمة السؤال التي بنيت عليها`,
              sol: R`**المفتاح:** كل إجابة بدرجة.

| رقم | الرد | الكلمة المفتاح | الفخ |
|---|---|---|---|
| 1 | [[I'd love to, thanks.]] | [[Would you like to]] = دعوة | [[like]] هنا لا تعني «تحب» |
| 2 | [[In a hospital.]] | [[Where]] = مكان | الباقي رد على [[When]] و [[How]] |
| 3 | [[Don't worry.]] | [[sorry]] | [[You're welcome]] رد على [[Thank you]] |
| 4 | [[They're forty pounds.]] | [[How much]] + [[are]] | رقم مقاس، ورقم عدد، ورقم سعر |
| 5 | [[Yes, of course.]] | [[Can I]] = استئذان | لا يُرد على [[Can]] بـ [[I am]] |
| 6 | [[She's tall with fair hair.]] | [[look like]] = الشكل | [[How is she?]] فقط جوابها [[very well]] |
| 7 | [[It's mine.]] | [[Whose]] = لمن | [[What colour]] جوابها [[black]] |

~~~en السؤال والرد
m: Would you like to come to my party? || هل تحبين أن تأتي إلى حفلتي؟
f: I'd love to, thanks. || بكل سرور، شكرًا.
f: What does your teacher look like? || كيف تبدو معلّمتك؟
m: She's tall with fair hair. || طويلة وشعرها أشقر.
m: Whose umbrella is this? || لمن هذه المظلة؟
f: It's mine. || إنها لي.
~~~` },
            { lvl: 'سريع', t: R`**Listening Part 3: Listen and choose. (استمع واختر) (٦ درجات).** ٦ محادثات بين شخصين، وسؤال على كل واحدة.

~~~hear Woman=f Man=m
Woman: Good morning. Some brown bread, please. || صباح الخير. خبز أسمر من فضلك.
Man: Here you are. Would you like some cakes too? They're still hot. || تفضّلي. هل تريدين بعض الكعك أيضًا؟ ما زال ساخنًا.
? 1. Where are they? || أين هما؟
- in a bakery * || في مخبز
- in a bank || في بنك
- in a library || في مكتبة

Woman: Excuse me, is this seat free? || من فضلك، هل هذا المقعد فارغ؟
Man: Yes, it is. Please sit down. This train is always full on Mondays! || نعم. تفضّلي اجلسي. هذا القطار مزدحم دائمًا أيام الاثنين!
? 2. Who are they? || مَن هما؟
- two teachers || معلّمان
- two people on a train * || شخصان في قطار
- a waiter and a customer || نادل وزبونة

Man: It has two bedrooms and a small garden. || فيه غرفتا نوم وحديقة صغيرة.
Woman: Lovely! And how much is the rent? || جميل! وكم الإيجار؟
? 3. What are they talking about? || عمّ يتحدثان؟
- a holiday || عطلة
- a hospital || مستشفى
- a house * || بيت

Woman: You look tired, Ben. What's the matter? || تبدو متعبًا يا بن. ما الأمر؟
Man: My cat is ill, and I don't know what to do. I can't sleep. || قطتي مريضة، ولا أعرف ماذا أفعل. لا أستطيع أن أنام.
? 4. How does the man feel? || بماذا يشعر الرجل؟
- worried * || قلق
- bored || ضَجِر
- excited || متحمّس

Woman: Excuse me. I like these boots, but they're too small. || من فضلك. يعجبني هذا الحذاء الطويل، لكنه صغير أكثر من اللازم.
Man: No problem. I can bring you another pair. || لا مشكلة. أستطيع أن أحضر لكِ زوجًا آخر.
? 5. What does the woman want? || ماذا تريد المرأة؟
- another colour || لونًا آخر
- a bigger size * || مقاسًا أكبر
- her money back || أن تسترد نقودها

Man: What do you think of this film? || ما رأيك في هذا الفيلم؟
Woman: The music is great, but the story is boring. || الموسيقى رائعة، لكن القصة مملة.
? 6. What does the woman like? || ماذا يعجب المرأة؟
- the story || القصة
- the actors || الممثلون
- the music * || الموسيقى
~~~`,
              done: R`٦ إجابات، وأمام كل إجابة الكلمة التي دلّتك`,
              sol: R`**كل إجابة بدرجة:**

| رقم | الإجابة | ما دلّنا | ماذا يختبر |
|---|---|---|---|
| 1 | [[in a bakery]] | [[bread, cake, still hot]] | المكان |
| 2 | [[two people on a train]] | [[seat, this train]] | العلاقة بينهما |
| 3 | [[a house]] | [[bedrooms, garden, rent]] | الموضوع |
| 4 | [[worried]] | [[I don't know what to do]] | الشعور |
| 5 | [[a bigger size]] | [[too small]] | ماذا تريد |
| 6 | [[the music]] | [[great, but]] | الرأي |

**الفخاخ:** في ٤ قيلت كلمة [[tired]]، لكنها ليست في الاختيارات: السؤال عن السبب الذي وراء التعب. وفي ٥ لم تقل [[size]] أبدًا. وفي ٦ قيلت [[story]]، لكن بعد [[but]].

~~~en Woman=f Man=m
Man: My cat is ill, and I don't know what to do. || قطتي مريضة، ولا أعرف ماذا أفعل.
Woman: I like these boots, but they're too small. || يعجبني هذا الحذاء الطويل، لكنه صغير أكثر من اللازم.
Woman: The music is great, but the story is boring. || الموسيقى رائعة، لكن القصة مملة.
~~~` },
            { lvl: 'تطبيق', t: R`**Listening Part 4: Complete the form. (أكمل الاستمارة) (٦ درجات).** رجل يحجز طاولة. استمع مرتين، واختر في كل خانة.

~~~hear Waitress=f Man=m
Waitress: Good evening. The Blue Door restaurant. || مساء الخير. مطعم بلو دور.
Man: Hello. I'd like to book a table, please. My name is Paul Reid. R, E, I, D. || مرحبًا. أريد أن أحجز طاولة من فضلكِ. اسمي بول ريد. R, E, I, D.
Waitress: Thank you, Mr Reid. Is it for this Friday? || شكرًا يا سيد ريد. هل الحجز ليوم الجمعة هذا؟
Man: No, for Saturday, please. || لا، ليوم السبت من فضلكِ.
Waitress: OK. How many people? || حسنًا. كم شخصًا؟
Man: There are six of us. Oh no, sorry, my sister is coming too. So, seven. || نحن ستة. لا، عذرًا، أختي قادمة أيضًا. إذن سبعة.
Waitress: And what time? We're full at eight o'clock. || وفي أي ساعة؟ المطعم ممتلئ في الثامنة.
Man: That's OK. Half past seven is fine. || لا بأس. السابعة والنصف مناسبة.
Waitress: Would you like to sit near the window or in the garden? || هل تحبون أن تجلسوا قرب النافذة أم في الحديقة؟
Man: In the garden, please. || في الحديقة من فضلكِ.
Waitress: Great. Is it a special day? || رائع. هل هو يوم مميّز؟
Man: Yes, it's my mother's birthday. Can you make a chocolate cake? || نعم، إنه عيد ميلاد والدتي. هل يمكنكم أن تصنعوا كعكة شوكولاتة؟
Waitress: Yes, of course! See you on Saturday. || نعم، طبعًا! نراكم يوم السبت.
? 1. Family name || اسم العائلة
- Reed || ريد (بحرفي E)
- Reid * || ريد (E وبعدها I)
- Ried || ريد (I وبعدها E)
? 2. Day || اليوم
- Friday || الجمعة
- Saturday * || السبت
- Sunday || الأحد
? 3. Number of people || عدد الأشخاص
- 6
- 7 *
- 8
? 4. Time || الساعة
- 7:30 *
- 8:00
- 8:30
? 5. Table || الطاولة
- near the window || قرب النافذة
- near the door || قرب الباب
- in the garden * || في الحديقة
? 6. Cake || الكعكة
- chocolate * || شوكولاتة
- orange || برتقال
- banana || موز
~~~`,
              done: R`٦ خانات، و ٣ و ٤ صحيحتان`,
              sol: R`**الاستمارة الصحيحة:** [[Reid]]، [[Saturday]]، [[7]]، [[7:30]]، [[in the garden]]، [[chocolate]]. كل خانة بدرجة.

| الخانة | المعلومة الأولى (الفخ) | ما صحّحها |
|---|---|---|
| 2 | [[this Friday]] (النادلة) | [[No, for Saturday]] |
| 3 | [[There are six of us]] | [[Oh no, sorry… seven]] |
| 4 | [[eight o'clock]] | [[We're full]]، أي لا يمكن |
| 5 | [[near the window]] | سؤال باختيارين، واختار هو الثاني |

**لاحظ:** في ٤ من ٦ قيل شيء خطأ أولًا. والقاعدة من [[Exam: my day]]: **الكلام الأخير هو الإجابة**، فلا تكتب بالحبر من أول مرة.

~~~en Waitress=f Man=m
Man: There are six of us. Oh no, sorry, my sister is coming too. So, seven. || نحن ستة. لا، عذرًا، أختي قادمة أيضًا. إذن سبعة.
Waitress: We're full at eight o'clock. || المطعم ممتلئ في الثامنة.
Man: Half past seven is fine. || السابعة والنصف مناسبة.
~~~` },
            { lvl: 'تطبيق', t: R`**Reading Part 1: Choose the missing word. (اختر الكلمة الناقصة) (٦ درجات).** كلمة واحدة فقط تصلح في كل فراغ.

~~~read
Dear Kate, Thank you ____ the lovely flowers! || عزيزتي كيت، شكرًا ____ الزهور الجميلة!
? 1. A card || بطاقة
- of || من
- for * || على
- at || عند

Please use the other door. This one is ____. || استخدم الباب الآخر من فضلك. هذا الباب ____.
? 2. A sign || لافتة
- hungry || جائع
- early || مبكر
- broken * || معطّل

My train is late. Can you ____ for me at the station? || قطاري متأخر. هل يمكنك أن ____ في المحطة؟
? 3. A text message || رسالة على الهاتف
- wait * || تنتظرني
- listen || تسمع
- look || تنظر

Mum, there isn't ____ milk in the fridge. Can you buy some, please? || أمي، لا يوجد ____ حليب في الثلاجة. هل يمكنكِ أن تشتري بعضه من فضلكِ؟
? 4. A note || ورقة على الثلاجة
- some || بعض
- any * || أي
- many || كثير

Learn to dance! Lessons ____ Monday evening from six to eight. || تعلّم الرقص! دروس ____ يوم اثنين مساءً من السادسة إلى الثامنة.
? 5. A poster || ملصق
- every * || كل
- always || دائمًا
- usually || عادةً

Take two tablets ____ dinner, with a glass of water. || خذ قرصين ____ العشاء مع كوب من الماء.
? 6. A medicine box || علبة دواء
- under || تحت
- behind || خلف
- after * || بعد
~~~`,
              done: R`٦ إجابات، وقرأت كل جملة كاملة مع الكلمة`,
              sol: R`**المفتاح:** 1 [[for]]، 2 [[broken]]، 3 [[wait]]، 4 [[any]]، 5 [[every]]، 6 [[after]]. كل إجابة بدرجة.

~~~en
Thank you for the lovely flowers! || (١) شكرًا على الزهور الجميلة!
This one is broken. || (٢) هذا الباب معطّل.
Can you wait for me at the station? || (٣) هل يمكنك أن تنتظرني في المحطة؟
There isn't any milk in the fridge. || (٤) لا يوجد حليب في الثلاجة.
Lessons every Monday evening from six to eight. || (٥) دروس كل يوم اثنين مساءً من السادسة إلى الثامنة.
Take two tablets after dinner. || (٦) خذ قرصين بعد العشاء.
~~~

| رقم | الفخ |
|---|---|
| 1 | [[thank you for]] + السبب. هذا يُحفظ، لا يُترجم من «على» |
| 3 | [[listen]] تأخذ [[to]]، و [[look]] تأخذ [[at]]. و [[look for me]] تعني «يبحث عني»، وهو ليس ضائعًا: القطار هو المتأخر |
| 4 | النفي = [[any]]. و [[many]] لما يُعدّ، والحليب لا يُعدّ |
| 5 | [[always]] و [[usually]] مع فعل. وقبل اليوم: [[every]] |
| 6 | [[under / behind]] للمكان، والعشاء وقت |` },
            { lvl: 'تطبيق', t: R`**Reading Part 2: Complete the text with the sentences. (أكمل النص بالجمل) (٥ درجات).** ضع جملة في كل فراغ. هناك جملة زائدة.

~~~read MY NEW JOB
Hi! I'm Lina, and I have a new job. (1) ____ The hotel is in Bath, next to the river. || مرحبًا! أنا لينا، وعندي عمل جديد. (١) ____ الفندق في باث، بجانب النهر.
I start at six in the morning, so I get up at half past four. (2) ____ || أبدأ في السادسة صباحًا، لذلك أستيقظ في الرابعة والنصف. (٢) ____
I clean the rooms with three other people. (3) ____ We have lunch together every day, and we laugh a lot. || أنظّف الغرف مع ثلاثة أشخاص آخرين. (٣) ____ نتغدّى معًا كل يوم، ونضحك كثيرًا.
The hotel is always full in summer. (4) ____ I can say hello in six languages now! || الفندق ممتلئ دائمًا في الصيف. (٤) ____ أستطيع الآن أن أقول «مرحبًا» بست لغات!
I go to work by bus, but it's slow. (5) ____ || أذهب إلى العمل بالحافلة، لكنها بطيئة. (٥) ____
? Choose five sentences: A to F. || اختر خمس جمل: من A إلى F.
~~~

والجمل:

~~~en
A. That's very early for me! || هذا مبكر جدًا بالنسبة لي!
B. He's a very good doctor. || إنه طبيب ماهر جدًا.
C. The guests come from many countries. || يأتي الضيوف من بلاد كثيرة.
D. I work in a small hotel. || أعمل في فندق صغير.
E. So I want to buy a bike. || لذلك أريد أن أشتري دراجة.
F. They're very friendly. || إنهم لطفاء جدًا.
~~~`,
              done: R`٥ حروف، وتعرف لماذا السادسة زائدة`,
              sol: R`**المفتاح:** 1D، 2A، 3F، 4C، 5E. كل إجابة بدرجة. والزائدة B.

| الفراغ | الخيط الذي قبله | الخيط الذي بعده |
|---|---|---|
| 1D | [[a new job]] | [[The hotel]] بـ [[the]]: إذن ذُكر الفندق قبلها |
| 2A | [[half past four]] | انتهت الفقرة |
| 3F | [[three other people]] = [[They]] | [[We have lunch together]] |
| 4C | [[The hotel is always full]] | [[six languages]] = بلاد كثيرة |
| 5E | [[it's slow]] و [[So]] نتيجة | آخر النص |

**لماذا B زائدة:** [[He]] تعود على رجل، ولا يوجد رجل في النص. و [[doctor]] لا علاقة لها بأي شيء.

**إذا وضعت F في (4):** «الضيوف لطفاء» معقولة، لكن (3) لن تجد جملة تصلح لها، و [[six languages]] ستبقى دون سبب.

~~~en النص كاملًا
f: I have a new job. I work in a small hotel. The hotel is in Bath, next to the river. || عندي عمل جديد. أعمل في فندق صغير. الفندق في باث، بجانب النهر.
f: I get up at half past four. That's very early for me! || أستيقظ في الرابعة والنصف. هذا مبكر جدًا بالنسبة لي!
f: I clean the rooms with three other people. They're very friendly. || أنظّف الغرف مع ثلاثة أشخاص آخرين. إنهم لطفاء جدًا.
f: The hotel is always full in summer. The guests come from many countries. || الفندق ممتلئ دائمًا في الصيف. يأتي الضيوف من بلاد كثيرة.
f: I go to work by bus, but it's slow. So I want to buy a bike. || أذهب إلى العمل بالحافلة، لكنها بطيئة. لذلك أريد أن أشتري دراجة.
~~~` },
            { lvl: 'تطبيق', t: R`**Reading Part 3: Read and choose A, B, C or D. (اقرأ واختر) (٧ درجات).** أربعة نصوص عن السوق نفسه. أجب بحرف: A أو B أو C أو D.

~~~read Text A
GREEN PARK FOOD MARKET. Every Sunday from ten to four. || سوق غرين بارك للطعام. كل أحد من العاشرة إلى الرابعة.
Food from twenty countries, live music, and games for children. You don't have to pay to come in! || طعام من عشرين بلدًا، وموسيقى حيّة، وألعاب للأطفال. لستَ مضطرًا إلى أن تدفع لتدخل!
~~~

~~~read Text B
WELCOME TO THE MARKET. Please leave your dog at home. || مرحبًا بكم في السوق. من فضلكم اتركوا كلبكم في البيت.
Don't bring glass bottles. Put your paper in the blue boxes. Thank you! || لا تُحضروا زجاجات. ضعوا الورق في الصناديق الزرقاء. شكرًا!
~~~

~~~read Text C
Hi Mia, do you want to go to the food market with me on Sunday? || مرحبًا يا ميا، هل تريدين أن تذهبي معي إلى سوق الطعام يوم الأحد؟
Let's meet at the park gate at eleven. My brother has a car, so we can take you home. Sam || لنتقابل عند بوابة الحديقة في الحادية عشرة. أخي لديه سيارة، فنستطيع أن نوصلكِ إلى البيت. سام
~~~

~~~read Text D
I love this market! The Turkish bread is the best in town, but the coffee isn't very good. || أحب هذا السوق! الخبز التركي هو الأفضل في المدينة، لكن القهوة ليست جيدة جدًا.
Go before twelve, because it's very busy at lunchtime. Vicky, 24 || اذهبوا قبل الثانية عشرة، لأنه يكون مزدحمًا جدًا وقت الغداء. فيكي، ٢٤
? 1. Which text says what you can't bring? || أي نص يقول ما لا يمكنك أن تُحضره؟
- A
- B *
- C
- D
? 2. Which text says it is free? || أي نص يقول إنه مجاني؟
- A *
- B
- C
- D
? 3. Which text is from a friend? || أي نص من صديق؟
- A
- B
- C *
- D
? 4. Which text says what the food is like? || أي نص يصف الطعام؟
- A
- B
- C
- D *
? 5. Which text gives a place to meet? || أي نص يذكر مكانًا للقاء؟
- A
- B
- C *
- D
? 6. Which text says the best time to go? || أي نص يذكر أفضل وقت للذهاب؟
- A
- B
- C
- D *
? 7. Which text has something for children? || أي نص فيه شيء للأطفال؟
- A *
- B
- C
- D
~~~`,
              done: R`٧ حروف في ١٠ دقائق على الأكثر`,
              sol: R`**كل إجابة بدرجة:**

| السؤال | الإجابة | الدليل | الفخ |
|---|---|---|---|
| 1 | B | [[Don't bring glass bottles]] | في D [[isn't very good]]: نفي، لكنه رأي |
| 2 | A | [[You don't have to pay]] | كلمة [[free]] غير موجودة. المعنى هو الذي يوصلك |
| 3 | C | [[Hi Mia]] والاسم في النهاية | في D اسم أيضًا، لكنه رأي لكل الناس |
| 4 | D | [[the best in town]] | A تقول من أين الطعام، لا هل هو جيد |
| 5 | C | [[at the park gate]] | |
| 6 | D | [[Go before twelve]] | في A مواعيد الفتح، لا أفضل وقت |
| 7 | A | [[games for children]] | |

**الغرض من كل نص:** A إعلان، و B تعليمات، و C دعوة، و D رأي. إذا عرفت الغرض أولًا، حُلّ نصف الأسئلة وحده.

~~~en
You don't have to pay to come in! || لستَ مضطرًا إلى أن تدفع لتدخل!
Don't bring glass bottles. || لا تُحضروا زجاجات.
Go before twelve, because it's very busy at lunchtime. || اذهبوا قبل الثانية عشرة، لأنه يكون مزدحمًا جدًا وقت الغداء.
~~~` },
            { lvl: 'تطبيق', t: R`**Reading Part 4: Match. (صِل) (٨ درجات).** صِل كل موقف بالإعلان المناسب له. كل إعلان لموقف واحد.

~~~read الإعلانات
A. DENTIST. Open Monday to Friday, 8 a.m. to 6 p.m. || أ. طبيب أسنان. من الاثنين إلى الجمعة، من ٨ صباحًا إلى ٦ مساءً.
B. PIANO LESSONS in your home. New students are welcome. || ب. دروس بيانو في بيتك. نرحّب بالطلاب الجدد.
C. LOST: small grey cat with white feet. Please call 07700 900318. || ج. مفقودة: قطة صغيرة رمادية أقدامها بيضاء. اتصلوا بـ 07700 900318.
D. FOR SALE: washing machine, one year old, £90. || د. للبيع: غسّالة، عمرها سنة، ٩٠ جنيهًا.
E. ROOM TO RENT near the university. £300 a month. || هـ. غرفة للإيجار قرب الجامعة. ٣٠٠ جنيه في الشهر.
F. OUTDOOR SWIMMING POOL. Open June to September. || و. مسبح مكشوف. مفتوح من يونيو إلى سبتمبر.
G. NIGHT BUS. Every thirty minutes from midnight to five. || ز. حافلة الليل. كل ثلاثين دقيقة من منتصف الليل إلى الخامسة.
H. TOWN BAKERY. Hot bread from six every morning. || ح. مخبز المدينة. خبز ساخن من السادسة كل صباح.
? 1. It's one o'clock at night, and you want to go home. || الساعة الواحدة ليلًا، وتريد أن تعود إلى البيت.
? 2. Your clothes are dirty, and your old machine is broken. || ملابسك متّسخة، وغسّالتك القديمة معطّلة.
? 3. Your tooth hurts, and it's Wednesday. || ضرسك يؤلمك، واليوم الأربعاء.
? 4. You would like to play music. || تريد أن تعزف الموسيقى.
? 5. You want breakfast before work. || تريد أن تتناول الفطور قبل العمل.
? 6. There is a cat in your garden, and it isn't yours. || توجد قطة في حديقتك، وهي ليست لك.
? 7. You are a student, and you don't have a place to live. || أنت طالب، وليس لديك مكان تسكن فيه.
? 8. It's a hot day in July, and you want to swim. || يوم حار في يوليو، وتريد أن تسبح.
~~~`,
              done: R`٨ حروف، ولا يتكرر أي حرف`,
              sol: R`**المفتاح:** 1G، 2D، 3A، 4B، 5H، 6C، 7E، 8F. كل إجابة بدرجة.

| الموقف | الكلمة في الموقف | الكلمة في الإعلان |
|---|---|---|
| 1 | [[one o'clock at night]] | [[from midnight to five]] |
| 2 | [[dirty clothes, broken machine]] | [[washing machine]] |
| 3 | [[tooth, Wednesday]] | [[dentist, Monday to Friday]] |
| 4 | [[play music]] | [[piano lessons]] |
| 5 | [[breakfast before work]] | [[hot bread from six]] |
| 6 | [[a cat… isn't yours]] | [[lost… cat]] |
| 7 | [[a place to live, student]] | [[room, university]] |
| 8 | [[hot, July, swim]] | [[swimming pool, June to September]] |

**لم تتكرر كلمة مهمة بين الموقف وإعلانه إلا [[night]] و [[machine]] و [[cat]] و [[swim]].** والباقي معنى فقط: الموقف يصف، والإعلان يعرض.

**وكلمات مشتركة تخدعك:** [[student]] في ٧ و [[students]] في B، و [[hot]] في ٨ و [[Hot bread]] في H. اقرأ الموقف كله، لا كلمة منه.

**وراجع المواعيد:** [[open]] في A و F. إذا ذكر الموقف يومًا أو شهرًا، فتأكد أن الإعلان مفتوح فيه: الأربعاء داخل [[Monday to Friday]]، ويوليو داخل [[June to September]].` },
            { lvl: 'تطبيق', t: R`**Writing Part 1: Write four sentences. (اكتب أربع جمل) (١٢ درجة).** اكتب ٤ جمل (نحو ٣٠ كلمة) عن [[a person you like]]: مَن هو، وشكله أو طباعه، وماذا يفعل، وماذا تفعلان معًا.`,
              done: R`٤ جمل كاملة، والعدد بين ٢٥ و ٣٥`,
              sol: R`**نموذج بسيط وكامل:**

~~~en أربع جمل (٣٣ كلمة)
f: I like my grandmother very much. || أحب جدتي كثيرًا.
f: She is small with grey hair, and she's always happy. || هي قصيرة وشعرها رمادي، وهي سعيدة دائمًا.
f: She lives in a village near Tanta. || تسكن في قرية قرب طنطا.
f: We cook together on Fridays, and then we drink tea. || نطبخ معًا أيام الجمعة، ثم نشرب الشاي.
~~~

**قيّم نفسك.** يذكر الدليل المعايير الأربعة، ولا يقول كم لكل معيار. وتقسيم ٤ × ٣ هذا تقدير منا:

| المعيار | ٣ | ١ إلى ٢ | ٠ |
|---|---|---|---|
| تنفيذ المطلوب | ٤ جمل عن الموضوع | ٢ أو ٣ | موضوع آخر |
| القواعد | الـ [[s]] مع [[she]]، و [[is]] موجودة | أخطاء لكنه مفهوم | غير مفهوم |
| المفردات والإملاء | كلمات الشكل والطباع صحيحة | متكررة أو فيها أخطاء | قليلة جدًا |
| التنظيم والترقيم | حرف كبير ونقطة و [[and]] | ينقصه القليل | دون نقاط |

**الفخ الأكبر:** [[She live]] و [[She have]]. جدتك [[she]]، إذن [[lives]] و [[has]].` },
            { lvl: 'تطبيق', t: R`**Writing Part 2: Write a message. (اكتب رسالة) (١٢ درجة).** دعاك صديقك سام إلى سوق الطعام يوم الأحد. أرسل إليه رسالة من ٢٠ إلى ٣٠ كلمة: (١) اعتذر واذكر السبب، (٢) واقترح يومًا آخر أو شيئًا آخر.`,
              done: R`من ٢٠ إلى ٣٠ كلمة، والأمران موجودان`,
              sol: R`**نموذج:**

~~~en رسالة (٢٨ كلمة)
f: Hi Sam, || مرحبًا يا سام،
f: I'm sorry, but I can't come on Sunday because I have to work. || آسفة، لكني لا أستطيع أن آتي يوم الأحد لأني يجب أن أعمل.
f: Are you free next Saturday? We can go to the cinema! || هل أنت متفرّغ السبت القادم؟ يمكننا أن نذهب إلى السينما!
f: Love, Mia || مع حبي، ميا
~~~

**(من ٢٠ إلى ٣٠ كلمة):** العدد يشمل التحية والاسم. إذا وصلت إلى ٣٨، فاحذف جملة شرح، لا الاعتذار ولا الاقتراح.

| قيّم نفسك (٤ × ٣ = ١٢، تقديرنا) | من ٠ إلى ٣ |
|---|---|
| الاعتذار مع سببه **و** الاقتراح | |
| القواعد: [[can't come]]، [[have to work]] | |
| كلمات الدعوة والوقت، والإملاء | |
| التحية والختام، والترقيم، و [[because]] | |

**الفخاخ:** [[I can't to come]]: بعد [[can't]] الفعل وحده. و [[I sorry]]: لا بد من [[I'm]]. ومن كتب اعتذارًا فقط خسر في المعيار الأول، حتى لو كانت إنجليزيته ممتازة.` },
            { lvl: 'تحدي', t: R`**Speaking Part 1 and Part 2: Answer, then act out two situations. (أجب، ثم مثّل موقفين)** سجّل نفسك.

**Part 1:** يسأل الممتحِن:

~~~hear Examiner=f
Examiner: Can you spell your family name, please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
? 1. Say your answer. || قل إجابتك.

Examiner: Where are you from? || من أين أنت؟
? 2. Say your answer. || قل إجابتك.

Examiner: What do you do every morning? || ماذا تفعل كل صباح؟
? 3. Say your answer. || قل إجابتك.

Examiner: What's your favourite food? || ما طعامك المفضّل؟
? 4. Say your answer. || قل إجابتك.

Examiner: How do you go to work or school? || كيف تذهب إلى العمل أو المدرسة؟
? 5. Say your answer. || قل إجابتك.
~~~

**Part 2:** موقفان، وفي كل منهما ٤ جمل ذهابًا وإيابًا:

1. أنت تجيب: [[We are in a hotel. I work at the hotel. I start.]]
2. أنت تبدأ: [[I'm your friend. It's your birthday on Saturday. You want me to come. You start.]]`,
              done: R`٥ إجابات، وموقفان في كل منهما حتى ٤ جمل منك`,
              sol: R`**Part 1:**

~~~en Examiner=f Candidate=m
Examiner: Can you spell your family name, please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
Candidate: It's Nabil. N, A, B, I, L. || نبيل. N, A, B, I, L.
Examiner: Where are you from? || من أين أنت؟
Candidate: I'm from Egypt, from Alexandria. || أنا من مصر، من الإسكندرية.
Examiner: What do you do every morning? || ماذا تفعل كل صباح؟
Candidate: I get up at seven, I have a shower, and then I make breakfast for my children. || أستيقظ في السابعة، وأستحم، ثم أعدّ الفطور لأولادي.
Examiner: What's your favourite food? || ما طعامك المفضّل؟
Candidate: I love fish, because I live near the sea. || أحب السمك، لأني أسكن قرب البحر.
Examiner: How do you go to work or school? || كيف تذهب إلى العمل أو المدرسة؟
Candidate: I go to work by bus. It takes twenty minutes. || أذهب إلى العمل بالحافلة. يستغرق ذلك عشرين دقيقة.
~~~

**Part 2، الموقف الأول (هي بدأت):**

~~~en Examiner=f Candidate=m
Examiner: Good evening. Can I help you? || مساء الخير. هل يمكنني مساعدتك؟
Candidate: Good evening. I'd like a single room, please. || مساء الخير. أريد غرفة مفردة من فضلكِ.
Examiner: For how many nights? || لكم ليلة؟
Candidate: For two nights. How much is it? || لليلتين. بكم هي؟
Examiner: It's seventy pounds a night. || بسبعين جنيهًا لليلة.
Candidate: That's fine. Is breakfast included? || حسنًا. هل الفطور مشمول؟
Examiner: Yes, it is. Here's your key. || نعم. تفضّل مفتاحك.
Candidate: Thank you very much. || شكرًا جزيلًا.
~~~

**الموقف الثاني (أنت بدأت):**

~~~en Candidate=m Examiner=f
Candidate: Hi, Emma! It's my birthday on Saturday, and I'm having a party. Would you like to come? || مرحبًا يا إيما! عيد ميلادي يوم السبت، وسأقيم حفلة. هل تحبين أن تأتي؟
Examiner: Oh, thank you! What time does it start? || أوه، شكرًا! في أي ساعة تبدأ؟
Candidate: At seven. It's at my flat. || في السابعة. في شقتي.
Examiner: Great. Can I bring something? || رائع. هل أُحضر شيئًا معي؟
Candidate: Yes, please. Can you bring some music? || نعم، من فضلكِ. هل يمكنكِ أن تُحضري بعض الموسيقى؟
Examiner: Of course. See you on Saturday! || طبعًا. أراك يوم السبت!
Candidate: See you. Bye! || أراكِ. إلى اللقاء!
~~~

**الفخاخ:**

1. في الموقف الأول أنت **النزيل**، لا الموظف. وهذا دائمًا: أنت أنت.
2. [[You start]] معناها أنك أول من يتكلم. لا تنتظر.
3. كلمات بطاقة الموقف ليست جملتك: لا تقل [[You want me to come]]. قل [[Would you like to come?]]` },
            { lvl: 'تحدي', t: R`**Speaking Part 3: Two similar pictures. (صورتان متشابهتان)** صورتك A، ومع الممتحِن B. غطِّ B بيدك. صِف واسأل حتى تعرفا الفروق والمتشابه. ثم ارفع يدك وعُدّ.

~~~view 235 445 صورتك A وصورة الممتحِن B
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}@media(max-width:520px){main{grid-template-columns:1fr}}</style>
<main>
<figure><svg viewBox="0 0 640 360" role="img" aria-label="Picture A" style="display:block;width:100%;max-width:640px;margin:auto"><rect x="0" y="0" width="640" height="230" fill="#e0f2fe"/><rect x="0" y="215" width="640" height="145" fill="#86efac"/><g transform="translate(550 56) scale(1.8)"><circle cx="0" cy="0" r="12" fill="#facc15"/><path d="M0 -17v-6M0 17v6M-17 0h-6M17 0h6M-12 -12l-4 -4M12 12l4 4M-12 12l-4 4M12 -12l4 -4" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(80 260) scale(2)"><rect x="-5" y="-34" width="10" height="34" fill="#92400e"/><circle cx="0" cy="-54" r="22" fill="#16a34a"/><circle cx="-15" cy="-42" r="15" fill="#22c55e"/><circle cx="15" cy="-42" r="15" fill="#22c55e"/></g><g transform="translate(590 255) scale(1.7)"><rect x="-5" y="-34" width="10" height="34" fill="#92400e"/><circle cx="0" cy="-54" r="22" fill="#16a34a"/><circle cx="-15" cy="-42" r="15" fill="#22c55e"/><circle cx="15" cy="-42" r="15" fill="#22c55e"/></g><rect x="140" y="285" width="150" height="6" fill="#a16207" rx="2"/><rect x="140" y="294" width="150" height="6" fill="#a16207" rx="2"/><rect x="140" y="303" width="150" height="6" fill="#92400e" rx="2"/><rect x="146" y="305" width="5" height="20" fill="#334155"/><rect x="279" y="305" width="5" height="20" fill="#334155"/><g transform="translate(190 328) scale(1.5)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><rect x="-11" y="-68" width="22" height="34" fill="#2563eb" rx="6"/><path d="M-9 -62L-7.3999999999999995 -54" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7.3999999999999995 -54L2 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2" cy="-50" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.4 -54" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.4 -54L16 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-50" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="0" y="-62" width="20" height="13" fill="#dc2626" rx="1"/></g></g><g transform="translate(400 340) scale(1.6)"><g fill="none" stroke="#1e293b" stroke-width="3"><circle cx="-20" cy="-13" r="12"/><circle cx="20" cy="-13" r="12"/></g><path d="M-20 -13L-8 -34L14 -34L0 -13L-20 -13M0 -13L-10 -38M20 -13L12 -42h8M-15 -38h10" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(394 338) scale(1.15)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><rect x="-11" y="-68" width="22" height="34" fill="#16a34a" rx="6"/><path d="M-9 -62L0.6000000000000005 -52" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.6000000000000005 -52L18 -46" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="-46" r="3.2" fill="#f2c9a1"/><path d="M9 -62L19.4 -52" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.4 -52L22 -46" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="-46" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(520 345) scale(1.7)"><rect x="-16" y="-20" width="28" height="11" fill="#b45309" rx="5"/><rect x="-14" y="-12" width="4" height="12" fill="#b45309"/><rect x="6" y="-12" width="4" height="12" fill="#b45309"/><circle cx="15" cy="-24" r="7" fill="#b45309"/><path d="M12 -29l-5 7 3 2z" fill="#78350f"/><path d="M-15 -18q-7 -3 -6 -10" fill="none" stroke="#b45309" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-25" r="1.2" fill="#fff"/><circle cx="21" cy="-22" r="1.8" fill="#1e293b"/></g></svg><figcaption dir="ltr"><b>Picture A</b></figcaption></figure>
<figure><svg viewBox="0 0 640 360" role="img" aria-label="Picture B" style="display:block;width:100%;max-width:640px;margin:auto"><rect x="0" y="0" width="640" height="230" fill="#e0f2fe"/><rect x="0" y="215" width="640" height="145" fill="#86efac"/><g transform="translate(540 58) scale(1.6)"><circle cx="-14" cy="0" r="12" fill="#94a3b8"/><circle cx="2" cy="-6" r="16" fill="#94a3b8"/><circle cx="18" cy="0" r="12" fill="#94a3b8"/><rect x="-14" y="0" width="32" height="12" fill="#94a3b8"/></g><g transform="translate(80 260) scale(2)"><rect x="-5" y="-34" width="10" height="34" fill="#92400e"/><circle cx="0" cy="-54" r="22" fill="#16a34a"/><circle cx="-15" cy="-42" r="15" fill="#22c55e"/><circle cx="15" cy="-42" r="15" fill="#22c55e"/></g><g transform="translate(590 255) scale(1.7)"><rect x="-5" y="-34" width="10" height="34" fill="#92400e"/><circle cx="0" cy="-54" r="22" fill="#16a34a"/><circle cx="-15" cy="-42" r="15" fill="#22c55e"/><circle cx="15" cy="-42" r="15" fill="#22c55e"/></g><rect x="140" y="285" width="150" height="6" fill="#a16207" rx="2"/><rect x="140" y="294" width="150" height="6" fill="#a16207" rx="2"/><rect x="140" y="303" width="150" height="6" fill="#92400e" rx="2"/><rect x="146" y="305" width="5" height="20" fill="#334155"/><rect x="279" y="305" width="5" height="20" fill="#334155"/><g transform="translate(190 328) scale(1.5)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><rect x="-11" y="-68" width="22" height="34" fill="#2563eb" rx="6"/><path d="M-9 -62L-7.3999999999999995 -54" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-7.3999999999999995 -54L2 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2" cy="-50" r="3.2" fill="#f2c9a1"/><path d="M9 -62L15.399999999999999 -67" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.399999999999999 -67L14 -76" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="-76" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="10" y="-88" width="5" height="11" fill="#1e293b" rx="1"/></g></g><g transform="translate(255 328) scale(1.5)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><rect x="-11" y="-68" width="22" height="34" fill="#f97316" rx="6"/><path d="M-9 -62L-6.3999999999999995 -51" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6.3999999999999995 -51L4 -44" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="4" cy="-44" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.4 -51" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.4 -51L16 -44" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-44" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#94a3b8"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(400 345) scale(1.15)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#16a34a" rx="6"/><path d="M-9 -62L-18.4 -54" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-18.4 -54L-20 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-20" cy="-50" r="3.2" fill="#f2c9a1"/><path d="M9 -62L18.4 -55" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.4 -55L20 -52" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-52" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(440 347) scale(1.6)"><circle cx="0" cy="-7" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/><path d="M0 -11l3 2.4 -1.2 3.8h-3.6l-1.2 -3.8z" fill="#1e293b"/></g><g transform="translate(520 345) scale(1.7)"><ellipse cx="0" cy="-8" rx="13" ry="8" fill="#f97316"/><path d="M-11 -9q-9 -3 -6 -13" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="-15" r="7" fill="#f97316"/><path d="M7 -19l1 -8 5 5zM17 -19l-1 -8 -4 5z" fill="#f97316"/><circle cx="10" cy="-16" r="1.1" fill="#fff"/><circle cx="14.5" cy="-16" r="1.1" fill="#fff"/></g></svg><figcaption dir="ltr"><b>Picture B</b></figcaption></figure>
</main>
~~~`,
              done: R`٤ أسئلة منك على الأقل، و ٥ فروق، وأمران متشابهان`,
              sol: R`**الفروق الخمسة والمتشابه:**

| | A | B |
|---|---|---|
| الطقس | [[It's sunny.]] | [[There's a cloud.]] |
| المرأة | [[She's reading a red book.]] | [[She's talking on the phone.]] |
| مَن بجانبها على المقعد | [[She's alone.]] | [[An old man is sitting next to her.]] |
| الولد | [[He's riding a bike.]] | [[He has a ball.]] |
| الحيوان | [[a dog]] | [[a cat]] |
| **المتشابه** | شجرتان، والمقعد، والمرأة ترتدي الأزرق | الأشياء نفسها |

**محادثة نموذجية:**

~~~en You=f Examiner=m
You: In my picture, there's a park, and it's a sunny day. What about your picture? || في صورتي توجد حديقة، والجو مشمس. وماذا عن صورتك؟
Examiner: It's a park too, but it isn't sunny. There's a cloud. || حديقة أيضًا، لكن الجو ليس مشمسًا. توجد سحابة.
You: OK, that's different. How many trees are there? || حسنًا، هذا فرق. كم شجرة توجد؟
Examiner: There are two trees. || توجد شجرتان.
You: It's the same. There's a woman on a bench, and she's reading. Is she reading in your picture? || الشيء نفسه. توجد امرأة على مقعد، وهي تقرأ. هل تقرأ في صورتك؟
Examiner: No, she's talking on the phone. Is she alone in your picture? || لا، تتكلم في الهاتف. هل هي وحدها في صورتك؟
You: Yes, she is. And in your picture? || نعم. وفي صورتك؟
Examiner: An old man is sitting next to her. || رجل مسن يجلس بجانبها.
You: My picture has a boy on a bike. What is the boy doing in your picture? || في صورتي ولد على دراجة. ماذا يفعل الولد في صورتك؟
Examiner: He's playing with a ball. || يلعب بكرة.
You: And there's a brown dog in my picture. What animal is in your picture? || وفي صورتي كلب بني. ما الحيوان الذي في صورتك؟
Examiner: There's an orange cat. || توجد قطة برتقالية.
You: So, there are five differences: the weather, the woman, the old man, the boy and the animal. || إذن هناك خمسة فروق: الطقس، والمرأة، والرجل المسن، والولد، والحيوان.
~~~

**القالب:** [[In my picture, …]] + [[What about your picture?]] وبعد رده [[It's the same]] أو [[That's different]]. اللغة أهم من أن تجد كل الفروق.

**الفخ:** [[In my picture has a dog]]: إما [[There's a dog in my picture]] وإما [[My picture has a dog]].` },
            { lvl: 'تحدي', t: R`**Speaking Part 4: Talk for half a minute. (تحدّث وحدك نصف دقيقة)** يختار الممتحِن موضوعًا من ثلاثة. ارمِ نردًا أو اختر وعيناك مغمضتان: (١) [[A shop I like]] (٢) [[My best friend]] (٣) [[My holidays]]

٣٠ ثانية للتحضير بورقة وقلم، ونصف دقيقة كلام، ثم سؤالان. وفي النهاية قيّم الكلام كله من ١٢.`,
              done: R`من ٢٥ إلى ٤٠ ثانية كلام، ولم تقرأ من الورقة، وأجبت عن سؤالين`,
              sol: R`**الورقة:** [[books, near home, coffee, Saturday, kind]]

~~~en Huda=f نصف دقيقة
Huda: I'd like to talk about a shop I like. It's a small bookshop near my home. || أريد أن أتحدث عن محل أحبه. إنه محل كتب صغير قريب من بيتي.
Huda: I go there every Saturday with my sister. || أذهب إليه كل سبت مع أختي.
Huda: They sell new and old books, and they have very good coffee. || يبيعون كتبًا جديدة وقديمة، وعندهم قهوة جيدة جدًا.
Huda: The woman in the shop is very kind. She always helps me. || المرأة التي في المحل لطيفة جدًا. تساعدني دائمًا.
Huda: I like this shop because it's quiet, and I can sit and read. || أحب هذا المحل لأنه هادئ، وأستطيع أن أجلس وأقرأ.
~~~

~~~en Examiner=m Huda=f الأسئلة
Examiner: What kind of books do you like? || أي نوع من الكتب تحبين؟
Huda: I like history books, and I read stories in English. || أحب كتب التاريخ، وأقرأ قصصًا بالإنجليزية.
Examiner: Are the books expensive? || هل الكتب غالية؟
Huda: No, the old books are very cheap. || لا، الكتب القديمة رخيصة جدًا.
~~~

**قيّم الأجزاء الأربعة معًا، من ١٢.** كل معيار من ٠ إلى ٣، كما في الدليل. والوصف داخل الخانات من وضعنا:

| المعيار | ٣ | ٢ | ١ |
|---|---|---|---|
| تنفيذ المطلوب والترابط | أجبت وسألت في كل جزء | جزء واحد ضعيف | تحتاج إلى مساعدة كثيرة |
| القواعد | معظم الجمل سليمة | أخطاء لكنه مفهوم | كلمات دون تركيب |
| المفردات | كلمات كل موضوع | متكررة | قليلة جدًا |
| النطق والتنغيم والطلاقة | مفهوم من أول مرة | مفهوم مع تركيز | سكتات طويلة |

**الفخ:** لا يكن موضوعك شيئًا قلته في Part 1. إذا تحدثت عن السمك هناك، فلا تختر محل سمك هنا: الممتحِن يريد كلامًا جديدًا.

**انتهيت؟** املأ ورقة الدرجات في الشرح.` },
          ],
          ref: [
            { t: "رسمي: LanguageCert A1 written, practice paper 1 (zip, with audio)", url: "https://www.languagecert.org/-/media/languagecert/product-information/preparation-material/english/languagecert-esol/esol-a1-preliminary/written-exam/a1-iesol-written-practice-paper1.ashx" },
            { t: "رسمي: LanguageCert A1 spoken, practice paper 1 (zip)", url: "https://www.languagecert.org/-/media/languagecert/product-information/preparation-material/english/languagecert-esol/esol-a1-preliminary/spoken-exam/a1-isesol-spoken-practice-paper1.ashx" },
            { t: "LanguageCert International ESOL: official practice papers", url: "https://www.languagecert.org/en/preparation/practice-material/languagecert-international-esol" },
            { t: "LanguageCert ESOL handbook: Preliminary A1، الأجزاء والدرجات (ص ١٤ و ١٥) والتقديرات (ص ٩٩ و ١٠٠)", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf" },
            { t: "LanguageCert ESOL Speaking handbook: Preliminary A1، الأجزاء الأربعة والمعايير", url: "https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
            { t: "CEFR Companion volume: مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ],
        },
        {
          cmd: "Mock exam 3: Trinity", title: "امتحان تجريبي كامل على نمط Trinity GESE 2",
          pre: ["ena1/Exam: introduce yourself", "ena1/Exam: people in pictures", "ena1/Exam: find the differences"],
          desc: R`امتحان GESE Grade 2 كامل من أوله إلى آخره: تحية، وأسئلة عنك، وصورة بيت، وصورة أشخاص يفعلون أشياء، وعشرة أرقام، وسؤال منك أنت للممتحِن. كله كلام، وكله في ٦ دقائق على الأكثر. كل جزء تمرين، ومع الحل السبب والفخ.

هذا أقصر امتحان بين الثلاثة، ولا ورقة فيه ولا قلم. لكن لا يوجد فيه أيضًا وقت للتفكير: يجب أن يكون الرد جاهزًا على لسانك.`,
          teach: R`## الموقف: يُفتح الباب

تدخل غرفة صغيرة. أمامك ممتحِنة واحدة، وطاولة عليها صور. معك ٦ دقائق على الأكثر، وأول كلمة ستسمعها ليست سؤالًا صعبًا: إنها تقول لك مرحبًا.

~~~en Examiner=f Yasmin=f بداية الامتحان
Examiner: Hello. My name is Kate. What's your name? || مرحبًا. اسمي كيت. ما اسمك؟
Yasmin: Hello, I'm Yasmin Adel. || مرحبًا، أنا ياسمين عادل.
Examiner: Nice to meet you, Yasmin. This is your Grade Two exam. How are you today? || تشرفت بمعرفتك يا ياسمين. هذا امتحانك للمستوى الثاني. كيف حالك اليوم؟
Yasmin: I'm fine, thank you. And you? || بخير، شكرًا. وأنتِ؟
Examiner: I'm very well, thanks. Do you live in Cairo? || بخير جدًا، شكرًا. هل تسكنين في القاهرة؟
Yasmin: No, I don't. I live in Tanta with my family. || لا. أسكن في طنطا مع عائلتي.
~~~

لاحظ ماذا فعلت ياسمين في آخر رد: لم تقل [[No]] ثم تسكت. قالت **لا، ثم المعلومة الصحيحة**. هذا هو الفرق بين رد قصير ورد جيد.

## الامتحان كله في جدول

| الجزء | ماذا يحدث فيه | تعلّمته في درس |
|---|---|---|
| البداية | تحية واسمك | [[Exam: introduce yourself]] |
| كلام عنك | عمرك، وعائلتك، وبيتك، وعيد ميلادك | [[I've got two brothers]] و [[My birthday is in May]] |
| صورة غرف البيت | ما هذا، وأين هو، وكم عدده | [[The keys are under the book]] |
| صورة أشخاص | هل هو يفعل كذا؟ | [[I'm cooking dinner]] |
| أرقام حتى ٥٠ | تقرأ الرقم | [[I'm twenty-five years old]] |
| سؤال منك | تسأل الممتحِن | [[What do you do in your free time?]] |

هذا الترتيب من خطة ممتحِن نموذجية نشرتها Trinity ليعرف المعلمون شكل الامتحان. أما الصور والأسئلة هنا فكلها جديدة.

في الكلام عنك يأتي رد قصير كثيرًا. الرد القصير يكرر الفعل الذي بدأ به السؤال:

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Have you got a sister? B: Yes, I ___. || أ: هل عندك أخت؟ ب: نعم.
- have *
- do
- am
> السؤال بـ [[Have you got]]، فالرد القصير [[I have]].
? A: Does your brother live with you? B: No, he ___. || أ: هل يسكن أخوك معك؟ ب: لا.
- doesn't *
- isn't
- hasn't
> السؤال بـ [[Does]]، فالرد القصير [[he doesn't]].
? A: Is your mum a teacher? B: Yes, she ___. || أ: هل أمك معلّمة؟ ب: نعم.
- is *
- does
- has
> السؤال بـ [[Is]]، فالرد القصير [[she is]].
~~~

## مرحلة واحدة: محادثة حتى ٦ دقائق

اسم الامتحان كاملًا [[Graded Examinations in Spoken English]]، ومستوى Grade 2 منه هو A1. فيه **مرحلة واحدة** اسمها [[Conversation]]، ومدته حتى ٦ دقائق. لا كتابة فيه، ولا تسجيلات تستمع إليها: الممتحِن يكلّمك وأنت ترد.

منذ يناير ٢٠٢٦ توجد ٣ نسخ، وتخبر الممتحِن في البداية أيّها تدخل:

| النسخة | لمن |
|---|---|
| [[GESE]] | أي شخص |
| [[GESE for school]] | من سن ٥ سنوات |
| [[GESE for work]] | من سن ١٤ سنة |

الأسئلة من النوع نفسه، لكن الصور تكون عن موضوع النسخة.

**الموضوعات** التي يذكرها الدليل لهذا المستوى: غرف البيت وما فيها، والعائلة والأصدقاء، والحيوانات الأليفة، وأشياؤك، والأيام والشهور، والأرقام حتى ٥٠.

~~~order Put the words in order. (رتّب الكلمات)
How / many / brothers / have / you / got? || كم أخًا عندك؟
My / sister / has / got / a / white / cat. || عند أختي قطة بيضاء.
Which / month / do / you / like? || أيّ شهر تحب؟
~~~

## الدرجة حرف واحد

لا توجد درجات من ١٠٠. يضع الممتحِن حرفًا واحدًا على الكلام كله:

| الحرف | اسمه | معناه |
|---|---|---|
| A | [[Distinction]] | أداء ممتاز |
| B | [[Merit]] | أداء جيد |
| C | [[Pass]] | أداء مُرضٍ، وهذا **نجاح** |
| D | [[Fail]] | أداء أقل من المطلوب |

ويضع الحرف على معيار واحد اسمه [[task fulfilment]]، أي: هل نفّذت المطلوب أم لا؟ وينظر فيه إلى:

- **المهارات:** أن تصف أشخاصًا وحيوانات وأماكن بجمل بسيطة جدًا، وأن تذكر حقائق بسيطة، وأن تسأل أسئلة بسيطة عن الشخص الذي أمامك.
- **القواعد والمفردات والنطق** التي يذكرها الدليل لهذا المستوى.
- **الطلاقة والسرعة:** هل يأتي ردك مباشرة أم بعد تفكير طويل؟

> التحية والوداع لا يُقيَّمان، فهما لتهدأ فقط. الدرجة على المحادثة التي في الوسط.

وصف الأماكن والأشخاص بجمل بسيطة جزء من المهارات:

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? There ___ a lamp next to my bed. || يوجد مصباح بجانب سريري.
- is *
- are
- has
> [[a lamp]] مفرد، إذن [[There is]].
? There ___ two windows in our kitchen. || توجد نافذتان في مطبخنا.
- are *
- is
- have
> العدد أكثر من واحد، إذن [[There are]].
? My grandfather ___ got a big garden. || عند جدي حديقة كبيرة.
- has *
- have
- is
> [[my grandfather]] = [[he]]، إذن [[has got]].
~~~

## النبرة والاختصارات

يذكر الدليل في النطق أمرين بالاسم: **نبرة السؤال البسيط**، و **الاختصارات** مثل [[I've]] و [[I'm]] و [[he's]].

| السؤال | الصوت في النهاية | مثال |
|---|---|---|
| ردّه [[yes]] أو [[no]] | يرتفع ⬈ | [[Have you got a pet?]] |
| يبدأ بكلمة سؤال | ينخفض ⬊ | [[Where do you live?]] |

والاختصار ليس شيئًا إضافيًا: [[I am fine]] صحيحة، لكن من يقول [[I'm fine]] يتكلم بشكل طبيعي. ردّد هذه الجمل بعد الصوت:

~~~speak
Have you got any brothers or sisters? || هل عندك إخوة أو أخوات؟ (يرتفع في النهاية)
Is she playing the piano? || هل تعزف على البيانو؟ (يرتفع)
Where is the cat? || أين القطة؟ (ينخفض)
What's your favourite month? || ما شهرك المفضّل؟ (ينخفض)
I've got two sisters and a cat. || عندي أختان وقطة.
I'm not from Cairo. I'm from Tanta. || لست من القاهرة. أنا من طنطا.
He's sleeping on the sofa. || هو نائم على الأريكة.
~~~

~~~fill Write the short forms. (اكتب الاختصارات)
(I am) [I'm] in the kitchen. || أنا في المطبخ.
(She is) [She's] my best friend. || هي أقرب صديقاتي.
(We have) [We've] got a big garden. || عندنا حديقة كبيرة.
(They are) [They're] at school. || هم في المدرسة.
~~~

## كيف تدخل هذا الامتحان وحدك

1. **الآن:** جرّب الصوت. شغّل السؤالين في الأسفل وأجب عنهما بصوت عالٍ.
2. **كل تمرين في الأسفل = جزء.** امشِ بالترتيب، وأبقِ الحل مغلقًا حتى تُنهي الجزء كله.
3. **سجّل صوتك** بالهاتف من بداية التمرين إلى نهايته، ودون توقف.
4. إذا لم تفهم السؤال فلا تسكت. لديك [[Sorry, can you say that again, please?]] وهذه الجملة من درس [[Sorry, I don't understand]].
5. افتح الحل، واستمع إلى تسجيلك، وضع علاماتك في ورقة التقييم.

~~~hear Examiner=f جرّب الصوت
Examiner: Is there a window in your bedroom? || هل توجد نافذة في غرفة نومك؟
? What is a good answer? || ما الرد الجيد؟
- Yes, there is. It's next to my bed. * || نعم، توجد. إنها بجانب سريري.
- Yes, it is. || نعم، هي كذلك.
- Yes, I have. || نعم، عندي.

Examiner: When is your birthday? || متى عيد ميلادك؟
? What is a good answer? || ما الرد الجيد؟
- It's in March. * || في مارس.
- I'm twenty. || عمري عشرون سنة.
- It's on the table. || على الطاولة.
~~~

في الأول [[Is there]] ردّها [[there is]]. وفي الثاني [[When]] تطلب وقتًا، لا عمرًا.

## ورقة التقييم

هذه ورقة **لك أنت**، وليست ورقة Trinity. الدليل لا يقول كم ردًّا صحيحًا يساوي أي حرف. لكن كل سطر فيها مأخوذ من شيء يطلبه الدليل:

| السؤال | نعم (٢) | إلى حد ما (١) | لا (٠) |
|---|---|---|---|
| هل فهمت الأسئلة من أول مرة؟ | كلها تقريبًا | طلبت إعادة بعضها | فاتني معظمها |
| هل جاء ردي مباشرة؟ | في ثانية أو اثنتين | فكرت طويلًا | سكتّ |
| هل قلت أكثر من كلمة؟ | جملة، ومعلومة إضافية | جملة | كلمة واحدة |
| هل وصفت المكان بشكل صحيح ([[in, on, under, next to, between]])؟ | كله | خطأ أو خطآن | لم أعرف |
| [[is / are + -ing]] مع الصورة؟ | صحيح | نسيت [[is]] | لم أعرف |
| الأرقام العشرة؟ | ٩ أو ١٠ | من ٦ إلى ٨ | أقل من ٦ |
| هل اختصرت ([[I'm, I've, he's]])؟ | دائمًا | أحيانًا | ولا مرة |
| هل سألت سؤالًا صحيحًا؟ | نعم، بالنبرة الصحيحة | سؤال لكن ترتيبه خطأ | لم أسأل |

المجموع من ١٦.

اكتب الأرقام بالحروف، كما ستقولها للممتحِن:

~~~fill Write the numbers in words. (اكتب الأرقام بالحروف)
I got (13) [thirteen] marks. || حصلت على ١٣ درجة.
My brother got (15) [fifteen] marks. || حصل أخي على ١٥ درجة.
My friend got (11) [eleven] marks. || حصل صديقي على ١١ درجة.
~~~

## ماذا تعني نتيجتك

| ما أخطأت فيه | ارجع إلى |
|---|---|
| فهم الأسئلة | [[Do you work on Fridays?]] لأجل كلمات السؤال، و [[Sorry, I don't understand]] |
| الرد بطيء | أعد التمرين الأخير ٣ أيام متتالية، بصوت عالٍ |
| كلمة واحدة فقط | [[Exam: introduce yourself]] و [[I'm tired and hungry]] لأجل [[because]] |
| المكان | [[The keys are under the book]] |
| [[-ing]] | [[I'm cooking dinner]] |
| الأرقام | [[I'm twenty-five years old]] |
| السؤال | [[Is this your bag?]] و [[What do you do in your free time?]] |

**١٤ أو أكثر:** احجز الامتحان وأنت مطمئن. **من ٩ إلى ١٣:** أنت قريب: ارجع إلى درسين من الجدول، وأعد الامتحان بعد أسبوع. **٨ أو أقل:** ابدأ من دروس الوحدات ١ و ٣ و ٧، وتكلّم كل يوم ٥ دقائق. هذه الأرقام تقدير منا، وليست من Trinity.

في آخر الامتحان تسأل أنت. اختر بداية السؤال الصحيحة:

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ you like football? || هل تحب كرة القدم؟
- Do *
- Are
- Have
> [[like]] فعل عادي، فالسؤال بـ [[Do]].
? What ___ your favourite colour? || ما لونك المفضّل؟
- is *
- do
- are
> [[favourite]] صفة لا فعل، و [[colour]] مفرد، فنحتاج إلى [[is]].
? ___ your sister got a bike? || هل عند أختك دراجة؟
- Has *
- Does
- Is
> بعدها [[got]]، والأخت [[she]]، فالسؤال بـ [[Has]].
~~~

## من الحياة الحقيقية

~~~yt BZ0YAnfo7Kw GESE Grade 2 (A1) Dhatri
- **قبل أن تشغّله:** هذا امتحان حقيقي نشرته Trinity. اكتب في ورقة الأجزاء الستة التي في الجدول.
- **وأنت تشاهد:** ضع علامة عند بداية كل جزء، وأوقف الفيديو بعد كل سؤال وأجب أنت أولًا.
- **بعده:** قل ردًّا واحدًا أعجبك، وردًّا واحدًا كنت ستقوله بشكل أطول.
~~~`,
          deep: {
            why: R`يقيس هذا الامتحان شيئًا واحدًا: إذا كلّمك شخص بإنجليزية بسيطة، فهل تستطيع أن تكمل معه ٦ دقائق؟ لذلك لا ورق فيه. ومن يرسب فيه ليس صاحب الكلمات القليلة، بل من يسكت أو يرد بكلمة واحدة حتى يتوقف الكلام.`,
            how: R`**رد + معلومة.** كل رد فيه جزءان: جواب السؤال، وشيء صغير من عندك. [[Yes, I have. I've got a cat. Her name is Lulu.]] هكذا يجد الممتحِن كلامًا يبني عليه، وتكون أنت من اختار الموضوع الذي تعرف كلماته.`,
            when: R`ستعيش الدقائق الست نفسها خارج الامتحان: أول مرة تجلس بجانب شخص في القطار، أو تتعرّف إلى جار جديد، أو تبدأ عملًا جديدًا. يسأل الناس الأسئلة نفسها بالترتيب نفسه تقريبًا.`,
            mistakes: R`- [[He sleeping]]: [[He's sleeping]]. دون [[is]] تكون الجملة ناقصة.
- [[Yes, I do]] على سؤال [[Have you got a pet?]]: الرد [[Yes, I have]].
- [[There is two chairs]]: [[There are two chairs]].
- [[thirty]] بدل [[thirteen]]: النبر في الأولى على المقطع الأول، وفي الثانية على المقطع الأخير.
- [[What you like?]]: [[What do you like?]] السؤال يحتاج إلى [[do]].
- أن تقول اسم الشيء فقط: [[cat]]. قل [[The cat is on the bed.]]
- أن تنتظر أن يقول لك الممتحِن «أحسنت». لن يقولها، وهذا لا يعني أنك أخطأت.`
          },
          try: R`شغّل التسجيل في هاتفك، وافتح أي صورة لغرفة في بيتكم. تكلّم عنها دقيقة: كم شيئًا فيها، وأين كل شيء. ثم اسأل نفسك ٣ أسئلة عن الصورة وأجب عنها.`,
          practice: [
            { lvl: 'سريع', t: R`**Listen and choose: up or down? (استمع واختر: ترتفع النبرة أم تنخفض؟)** تسخين قبل أن تدخل: استمع، وقل هل ترتفع النبرة في النهاية أم تنخفض. ثم قل السؤال بالنبرة نفسها.

~~~hear
f: Have you got a garden? || هل عندك حديقة؟
? Up or down? || ترتفع أم تنخفض؟
- up * || ترتفع
- down || تنخفض

m: How many rooms are there in your flat? || كم غرفة في شقتك؟
? Up or down? || ترتفع أم تنخفض؟
- up || ترتفع
- down * || تنخفض

f: Are they playing football? || هل يلعبون كرة القدم؟
? Up or down? || ترتفع أم تنخفض؟
- up * || ترتفع
- down || تنخفض

m: Who is your best friend? || مَن أقرب صديق لك؟
? Up or down? || ترتفع أم تنخفض؟
- up || ترتفع
- down * || تنخفض
~~~

ثم اختصر: (١) [[I am from Tanta.]] (٢) [[He is reading.]] (٣) [[I have got a dog.]] (٤) [[It is not my bag.]]`,
              done: R`٤ نبرات و ٤ اختصارات صحيحة، وقلتها بصوت عالٍ`,
              sol: R`**النبرة:** [[Have]] و [[Are]] ردّهما [[yes / no]]، فالصوت يرتفع. و [[How many]] و [[Who]] كلمات سؤال، فالصوت ينخفض.

~~~en الاختصارات
I'm from Tanta. || (١) أنا من طنطا.
He's reading. || (٢) هو يقرأ.
I've got a dog. || (٣) عندي كلب.
It isn't my bag. || (٤) هذه ليست حقيبتي.
~~~

**في (٤) شكلان صحيحان:** [[It isn't]] و [[It's not]]. والفخ في (٢): [[He's]] هنا تعني [[He is]]، أما في [[He's got]] فتعني [[He has]]. الكلمة التي بعدها هي التي تخبرك.` },
            { lvl: 'تطبيق', t: R`**Listen and answer. (استمع وأجب)** الجزء ١: كلام عنك. شغّل السؤال، وأجب بصوت عالٍ، ثم انتقل إلى الذي بعده. دون أن تكتب، ودون أن تفتح النص.

~~~hear Examiner=f الممتحِنة تسأل
Examiner: How old are you? || كم عمرك؟
? 1. Say your answer. || قل ردك.

Examiner: When is your birthday? || متى عيد ميلادك؟
? 2. Say your answer. || قل ردك.

Examiner: What day is it today? || أي يوم هو اليوم؟
? 3. Say your answer. || قل ردك.

Examiner: Which month comes after October? || أي شهر يأتي بعد أكتوبر؟
? 4. Say your answer. || قل ردك.

Examiner: I've got one brother. Have you got any brothers or sisters? || عندي أخ واحد. هل عندك إخوة أو أخوات؟
? 5. Say your answer. || قل ردك.

Examiner: Tell me about your best friend. || حدّثني عن أقرب صديق لك.
? 6. Say your answer. || قل ردك.

Examiner: Have you got a pet? || هل عندك حيوان أليف؟
? 7. Say your answer. || قل ردك.

Examiner: Do you live in a house or a flat? || هل تسكن في بيت أم في شقة؟
? 8. Say your answer. || قل ردك.

Examiner: What have you got in your bedroom? || ماذا يوجد عندك في غرفة نومك؟
? 9. Say your answer. || قل ردك.

Examiner: Look at this bag. It's mine. Is that bag yours? || انظر إلى هذه الحقيبة. إنها لي. هل تلك الحقيبة لك؟
? 10. Say your answer. || قل ردك.
~~~`,
              done: R`١٠ ردود مسجّلة، و ٧ منها على الأقل جملة ومعها معلومة`,
              sol: R`**ردود نموذجية.** كلامك أنت سيختلف، المهم الشكل:

~~~en ردود ياسمين
f: I'm nineteen. || (١) عمري تسعة عشر عامًا.
f: It's on the third of April. || (٢) في الثالث من أبريل.
f: It's Tuesday. I have an English lesson today. || (٣) الثلاثاء. عندي درس إنجليزي اليوم.
f: November. || (٤) نوفمبر.
f: Yes, I've got two brothers. Their names are Seif and Ziad. || (٥) نعم، عندي أخوان. اسماهما سيف وزياد.
f: Her name is Huda. She's tall, and she's very funny. || (٦) اسمها هدى. هي طويلة، ومرحة جدًا.
f: No, I haven't, but my uncle has got a dog. || (٧) لا، لكن عمي عنده كلب.
f: I live in a flat. It's small, but it's nice. || (٨) أسكن في شقة. هي صغيرة، لكنها جميلة.
f: There's a bed, a desk and a big wardrobe. || (٩) فيها سرير ومكتب وخزانة ملابس كبيرة.
f: No, it isn't. My bag is black. || (١٠) لا. حقيبتي سوداء.
~~~

| رقم | لماذا | الفخ |
|---|---|---|
| (١) | [[How old]] = العمر | [[I have nineteen]] خطأ. العمر مع [[be]] |
| (٢) | [[When]] = وقت | [[on]] مع اليوم، و [[in]] مع الشهر وحده |
| (٤) | [[after]] = بعد، أي الشهر الذي يليه | إذا سمعت [[before]] فالإجابة [[September]] |
| (٥) | [[their]] = لهم | [[there names]] النطق نفسه، لكنها خطأ في الكتابة |
| (٦) | ليس سؤالًا، بل طلب | تحتاج إلى جملتين أو ثلاث، لا اسم فقط |
| (٧) | [[Have you got]] ردّها [[haven't]] | [[No, I don't]] رد على سؤال آخر |
| (٩) | [[What have you got]] = ماذا عندك | قائمة أشياء، وقبل الأخير [[and]] |
| (١٠) | [[yours]] = لك، والرد عن الحقيبة | [[No, I'm not]] خطأ: السؤال عن الحقيبة لا عنك |` },
            { lvl: 'تطبيق', t: R`**Look and answer. (انظر وأجب)** الجزء ٢: صورة البيت. انظر إلى الصورة نصف دقيقة، ثم شغّل الأسئلة وأجب بصوت عالٍ.

~~~view 400 212 Picture 1: the house
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(1,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 640 360" role="img" aria-label="Picture 1: a house with four rooms" style="display:block;width:100%;max-width:640px;margin:auto"><rect x="3" y="4" width="316" height="172" fill="#e0e7ff" stroke="#92400e" stroke-width="5"/><rect x="321" y="4" width="316" height="172" fill="#cffafe" stroke="#92400e" stroke-width="5"/><rect x="3" y="182" width="316" height="172" fill="#fef3c7" stroke="#92400e" stroke-width="5"/><rect x="321" y="182" width="316" height="172" fill="#fce7f3" stroke="#92400e" stroke-width="5"/><rect x="18" y="52" width="62" height="120" fill="#b45309" rx="3"/><path d="M49 56v112M44 112v8M54 112v8" fill="none" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="160" y="24" width="64" height="48" fill="#bae6fd" rx="2" stroke="#fff" stroke-width="3"/><path d="M192 24v48M160 48h64" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="158" y="22" width="68" height="52" fill="none" rx="2" stroke="#64748b" stroke-width="1.5"/><g transform="translate(120 172) scale(1.55)"><rect x="0" y="-40" width="6" height="40" fill="#92400e" rx="2"/><rect x="91" y="-26" width="5" height="26" fill="#92400e" rx="2"/><rect x="4" y="-22" width="89" height="12" fill="#fff"/><rect x="30.72" y="-26" width="59.36" height="16" fill="#60a5fa" rx="3"/><rect x="8" y="-29" width="19.200000000000003" height="9" fill="#fff" rx="4" stroke="#94a3b8"/></g><rect x="291.5" y="100" width="3" height="70" fill="#475569"/><rect x="284" y="169" width="18" height="3" fill="#475569" rx="1"/><path d="M286 88h14l6 16h-26z" fill="#facc15"/><g transform="translate(225 134) scale(1.2)"><ellipse cx="0" cy="-8" rx="13" ry="8" fill="#f97316"/><path d="M-11 -9q-9 -3 -6 -13" fill="none" stroke="#f97316" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="-15" r="7" fill="#f97316"/><path d="M7 -19l1 -8 5 5zM17 -19l-1 -8 -4 5z" fill="#f97316"/><circle cx="10" cy="-16" r="1.1" fill="#fff"/><circle cx="14.5" cy="-16" r="1.1" fill="#fff"/></g><g transform="translate(345 172)"><rect x="0" y="-52" width="140" height="40" fill="#fff" rx="14" stroke="#64748b" stroke-width="3"/><rect x="14" y="-12" width="8" height="12" fill="#64748b"/><rect x="118" y="-12" width="8" height="12" fill="#64748b"/><path d="M12 -52v-26h18v8" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="520" y="60" width="46" height="54" fill="#f97316" rx="2"/><path d="M512 60h62" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(590 172)"><rect x="-4" y="-74" width="28" height="36" fill="#fff" rx="3" stroke="#64748b" stroke-width="2"/><path d="M-34 -40h58q-4 24 -18 28v12h-22v-12q-16 -6 -18 -28z" fill="#fff" stroke="#64748b" stroke-width="2"/></g><rect x="395" y="30" width="60" height="40" fill="#f8fafc" rx="3" stroke="#64748b" stroke-width="3"/><rect x="20" y="232" width="58" height="120" fill="#f8fafc" rx="4" stroke="#64748b" stroke-width="2.5"/><path d="M22 276h54M66 254v12M66 288v16" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><rect x="130" y="296" width="100" height="6" fill="#b45309" rx="2"/><rect x="134" y="302" width="5" height="50" fill="#b45309"/><rect x="221" y="302" width="5" height="50" fill="#b45309"/><g transform="translate(105 352) scale(1.25)"><rect x="-14" y="-52" width="5" height="52" fill="#2563eb" rx="2"/><rect x="-14" y="-26" width="28" height="6" fill="#2563eb" rx="2"/><rect x="9" y="-22" width="5" height="22" fill="#2563eb"/></g><g transform="translate(255 352) scale(1.25)"><g transform="scale(-1 1)"><rect x="-14" y="-52" width="5" height="52" fill="#2563eb" rx="2"/><rect x="-14" y="-26" width="28" height="6" fill="#2563eb" rx="2"/><rect x="9" y="-22" width="5" height="22" fill="#2563eb"/></g></g><g transform="translate(160 296) scale(1.2)"><circle cx="0" cy="-8" r="8" fill="#dc2626"/><path d="M0 -15q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(182 296) scale(1.2)"><circle cx="0" cy="-8" r="8" fill="#dc2626"/><path d="M0 -15q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(204 296) scale(1.2)"><circle cx="0" cy="-8" r="8" fill="#dc2626"/><path d="M0 -15q1 -4 4 -5" fill="none" stroke="#15803d" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="285" y="286" width="30" height="66" fill="#94a3b8" rx="2"/><rect x="290" y="302" width="20" height="24" fill="#1e293b" rx="2"/><circle cx="180" cy="214" r="19" fill="#fff" stroke="#334155" stroke-width="1.6"/><path d="M180 214L187.4 218.3" fill="none" stroke="#1e293b" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M180 214L180.0 201.5" fill="none" stroke="#dc2626" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="180" cy="214" r="1.1875" fill="#1e293b"/><rect x="345" y="296" width="150" height="36" fill="#0d9488" rx="8"/><rect x="351" y="320" width="138" height="16" fill="#2dd4bf" rx="4"/><rect x="337" y="310" width="16" height="34" fill="#0d9488" rx="6"/><rect x="487" y="310" width="16" height="34" fill="#0d9488" rx="6"/><rect x="345" y="334" width="150" height="10" fill="#0d9488"/><rect x="347" y="344" width="6" height="8" fill="#334155"/><rect x="487" y="344" width="6" height="8" fill="#334155"/><g transform="translate(530 354) scale(1.3)"><rect x="-16" y="-20" width="28" height="11" fill="#b45309" rx="5"/><rect x="-14" y="-12" width="4" height="12" fill="#b45309"/><rect x="6" y="-12" width="4" height="12" fill="#b45309"/><circle cx="15" cy="-24" r="7" fill="#b45309"/><path d="M12 -29l-5 7 3 2z" fill="#78350f"/><path d="M-15 -18q-7 -3 -6 -10" fill="none" stroke="#b45309" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-25" r="1.2" fill="#fff"/><circle cx="21" cy="-22" r="1.8" fill="#1e293b"/></g><rect x="562" y="312" width="64" height="6" fill="#b45309" rx="2"/><rect x="566" y="318" width="5" height="34" fill="#b45309"/><rect x="617" y="318" width="5" height="34" fill="#b45309"/><rect x="566" y="272" width="56" height="38" fill="#1e293b" rx="3"/><rect x="570" y="276" width="48" height="30" fill="#38bdf8" rx="1"/><rect x="390" y="208" width="62" height="44" fill="#fde68a" rx="2" stroke="#92400e" stroke-width="4"/><path d="M396 246l16 -22 12 14 8 -8 14 16z" fill="#16a34a"/></svg></figure>
</main>
~~~

~~~hear Examiner=f أسئلة الصورة
Examiner: How many rooms are there in this house? || كم غرفة في هذا البيت؟
? 1. Say your answer. || قل ردك.

Examiner: Look at the room with the bed. What's this room? || انظر إلى الغرفة التي فيها السرير. ما هذه الغرفة؟
? 2. Say your answer. || قل ردك.

Examiner: Where is the cat? || أين القطة؟
? 3. Say your answer. || قل ردك.

Examiner: Where is the lamp? || أين المصباح؟
? 4. Say your answer. || قل ردك.

Examiner: What can you see on the kitchen table? || ماذا ترى على طاولة المطبخ؟
? 5. Say your answer. || قل ردك.

Examiner: How many chairs are there? || كم كرسيًّا هناك؟
? 6. Say your answer. || قل ردك.

Examiner: Where is the dog? || أين الكلب؟
? 7. Say your answer. || قل ردك.

Examiner: Is there a TV in the bedroom? || هل يوجد تلفاز في غرفة النوم؟
? 8. Say your answer. || قل ردك.

Examiner: What is in the bathroom? || ماذا يوجد في الحمّام؟
? 9. Say your answer. || قل ردك.

Examiner: Which is your favourite room at home? Why? || ما غرفتك المفضّلة في البيت؟ ولماذا؟
? 10. Say your answer. || قل ردك.
~~~`,
              done: R`١٠ ردود، ومكان كل شيء صحيح في (٣) و (٤) و (٧)`,
              sol: R`**الردود من الصورة:**

~~~en
f: There are four rooms. || (١) توجد أربع غرف.
f: It's a bedroom. || (٢) غرفة نوم.
f: It's on the bed. || (٣) على السرير.
f: It's next to the bed. || (٤) بجانب السرير.
f: There are three apples. || (٥) توجد ثلاث تفاحات.
f: There are two chairs, in the kitchen. || (٦) يوجد كرسيان، في المطبخ.
f: It's between the sofa and the TV. || (٧) بين الأريكة والتلفاز.
f: No, there isn't. It's in the living room. || (٨) لا، لا يوجد. إنه في غرفة المعيشة.
f: There's a bath and an orange towel. || (٩) يوجد حوض استحمام ومنشفة برتقالية.
f: I like the living room because my family sits there every evening. || (١٠) أحب غرفة المعيشة لأن عائلتي تجلس فيها كل مساء.
~~~

| رقم | الفخ |
|---|---|
| (١) | العدد أكثر من واحد، إذن [[There are]] |
| (٣) | [[It's]] لا [[The cat is]]: الاسم قيل في السؤال |
| (٥) | [[apples]] بـ [[s]]، والرقم قبلها |
| (٧) | [[between]] تحتاج إلى شيئين بينهما [[and]] |
| (٨) | [[Is there]] ردّها [[there isn't]]، لا [[it isn't]]. والمعلومة التي بعدها هي التي ترفع درجتك |
| (١٠) | [[Why]] تحتاج إلى [[because]] |

**صحيح أيضًا في (٤):** [[It's in the bedroom.]] لكن الرد الذي يذكر بجانب أي شيء هو أدق، وإذا قلتها هكذا فغالبًا سيسألك الممتحِن مرة أخرى.` },
            { lvl: 'تطبيق', t: R`**Look at the pictures and answer. (انظر إلى الصور وأجب)** الجزء ٣: الأشخاص في الصور. ست صور، وفي كل صورة شخص أو شخصان يفعلان شيئًا. انظر، وشغّل، وأجب.

~~~view 400 212 Picture 2: free time
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(1,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 642 362" role="img" aria-label="Picture 2: six people" style="display:block;width:100%;max-width:640px;margin:auto"><g transform="translate(2 2)"><rect x="0" y="0" width="208" height="174" fill="#e0f2fe" rx="8"/><g transform="translate(104 164) scale(1.3)"><rect x="-20" y="-24" width="36" height="5" fill="#0d9488" rx="2"/><rect x="-20" y="-56" width="5" height="56" fill="#0d9488"/><rect x="12" y="-22" width="4" height="22" fill="#0d9488"/><g transform="translate(-4 0)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#1e293b"/><rect x="-11" y="-68" width="22" height="34" fill="#dc2626" rx="6"/><path d="M-9 -62L-4.3999999999999995 -52" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-4.3999999999999995 -52L8 -46" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="-46" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.4 -53" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.4 -53L16 -48" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="-48" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="4" y="-60" width="20" height="13" fill="#2563eb" rx="1"/></g></g></g><circle cx="20" cy="20" r="13" fill="#1e293b"/><text x="20" y="25.5" font-size="15" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">A</text></g><g transform="translate(216 2)"><rect x="0" y="0" width="208" height="174" fill="#fef3c7" rx="8"/><rect x="124" y="96" width="74" height="70" fill="#94a3b8"/><rect x="120" y="88" width="82" height="9" fill="#475569"/><rect x="138" y="66" width="42" height="22" fill="#dc2626" rx="3"/><path d="M152 58q-5 -6 0 -13M166 58q-5 -6 0 -13" fill="none" stroke="#94a3b8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(82 164) scale(1.35)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#fff" rx="6"/><rect x="-8" y="-56" width="16" height="30" fill="#fff" rx="3"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L25.4 -60" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M25.4 -60L34 -62" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="34" cy="-62" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="-9" y="-100" width="18" height="10" fill="#fff" rx="2" stroke="#94a3b8"/><ellipse cx="0" cy="-101" rx="12" ry="6" fill="#fff"/></g><circle cx="20" cy="20" r="13" fill="#1e293b"/><text x="20" y="25.5" font-size="15" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">B</text></g><g transform="translate(430 2)"><rect x="0" y="0" width="208" height="174" fill="#dcfce7" rx="8"/><rect x="2" y="130" width="204" height="42" fill="#86efac"/><g transform="translate(56 164) scale(1.2)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#f8fafc" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#2563eb" rx="6"/><path d="M-9 -62L-16.9 -48" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-16.9 -48L-17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-17" cy="-38" r="3.2" fill="#f2c9a1"/><path d="M9 -62L18.4 -54" fill="none" stroke="#2563eb" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.4 -54L20 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="-50" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(150 164) scale(1.2)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#f8fafc" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#dc2626" rx="6"/><path d="M-9 -62L-18.4 -54" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-18.4 -54L-20 -50" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-20" cy="-50" r="3.2" fill="#f2c9a1"/><path d="M9 -62L16.9 -48" fill="none" stroke="#dc2626" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.9 -48L17 -38" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="-38" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(102 166) scale(1.6)"><circle cx="0" cy="-7" r="7" fill="#fff" stroke="#1e293b" stroke-width="1.5"/><path d="M0 -11l3 2.4 -1.2 3.8h-3.6l-1.2 -3.8z" fill="#1e293b"/></g><circle cx="20" cy="20" r="13" fill="#1e293b"/><text x="20" y="25.5" font-size="15" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">C</text></g><g transform="translate(2 182)"><rect x="0" y="0" width="208" height="174" fill="#ede9fe" rx="8"/><g transform="translate(104 164) scale(1.35)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#16a34a" rx="6"/><path d="M-9 -62L-13.399999999999999 -49" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13.399999999999999 -49L-10 -40" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-10" cy="-40" r="3.2" fill="#f2c9a1"/><path d="M9 -62L24.4 -59" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M24.4 -59L32 -60" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="-60" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#1e293b"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(0 -44)"><g transform="rotate(-25)"><ellipse cx="-6" cy="0" rx="10" ry="8" fill="#b45309"/><ellipse cx="6" cy="0" rx="7" ry="6" fill="#b45309"/><circle cx="0" cy="0" r="3" fill="#451a03"/><rect x="10" y="-2" width="26" height="4" fill="#78350f"/><rect x="34" y="-4" width="7" height="8" fill="#451a03" rx="1"/></g></g></g><circle cx="20" cy="20" r="13" fill="#1e293b"/><text x="20" y="25.5" font-size="15" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">D</text></g><g transform="translate(216 182)"><rect x="0" y="0" width="208" height="174" fill="#ffedd5" rx="8"/><rect x="2" y="138" width="204" height="34" fill="#86efac"/><g transform="translate(100 164) scale(1.35)"><g fill="none" stroke="#1e293b" stroke-width="3"><circle cx="-20" cy="-13" r="12"/><circle cx="20" cy="-13" r="12"/></g><path d="M-20 -13L-8 -34L14 -34L0 -13L-20 -13M0 -13L-10 -38M20 -13L12 -42h8M-15 -38h10" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><g transform="translate(95 163) scale(1.05)"><path d="M-3 -22H16V-2" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 -2h5" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(-3 14)"><path d="M-12 -82q0 -14 12 -14t12 14v22h-24z" fill="#7c2d12"/><rect x="-11" y="-68" width="22" height="34" fill="#ec4899" rx="6"/><path d="M-9 -62L0.6000000000000005 -52" fill="none" stroke="#ec4899" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.6000000000000005 -52L18 -46" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="-46" r="3.2" fill="#f2c9a1"/><path d="M9 -62L19.4 -52" fill="none" stroke="#ec4899" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.4 -52L22 -46" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="-46" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-12 -82q0 -14 12 -14t12 14q-5 -7 -12 -7t-12 7z" fill="#7c2d12"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-3 -77q3 2.5 6 0" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></g><circle cx="20" cy="20" r="13" fill="#1e293b"/><text x="20" y="25.5" font-size="15" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">E</text></g><g transform="translate(430 182)"><rect x="0" y="0" width="208" height="174" fill="#e0f2fe" rx="8"/><rect x="25" y="104" width="170" height="36" fill="#7c3aed" rx="8"/><rect x="31" y="128" width="158" height="16" fill="#a78bfa" rx="4"/><rect x="17" y="118" width="16" height="34" fill="#7c3aed" rx="6"/><rect x="187" y="118" width="16" height="34" fill="#7c3aed" rx="6"/><rect x="25" y="142" width="170" height="10" fill="#7c3aed"/><rect x="27" y="152" width="6" height="8" fill="#334155"/><rect x="187" y="152" width="6" height="8" fill="#334155"/><g transform="translate(170 128) scale(1.3)"><g transform="rotate(-90)"><g transform="translate(0 0)"><path d="M-5 -36V-3M5 -36V-3" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-6 -2h-3M6 -2h3" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="-11" y="-68" width="22" height="34" fill="#f97316" rx="6"/><path d="M-9 -62L-13.399999999999999 -49" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-13.399999999999999 -49L-10 -40" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-10" cy="-40" r="3.2" fill="#f2c9a1"/><path d="M9 -62L13.399999999999999 -49" fill="none" stroke="#f97316" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M13.399999999999999 -49L10 -40" fill="none" stroke="#f2c9a1" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="-40" r="3.2" fill="#f2c9a1"/><rect x="-3" y="-74" width="6" height="8" fill="#f2c9a1"/><circle cx="0" cy="-82" r="11" fill="#f2c9a1"/><path d="M-11.5 -83q0 -12 11.5 -12t11.5 12q-4 -6 -11.5 -6t-11.5 6z" fill="#94a3b8"/><circle cx="-4" cy="-82" r="1.4" fill="#1e293b"/><circle cx="4" cy="-82" r="1.4" fill="#1e293b"/><path d="M-2 -77h4" fill="none" stroke="#9a3412" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></g></g></g><circle cx="20" cy="20" r="13" fill="#1e293b"/><text x="20" y="25.5" font-size="15" text-anchor="middle" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">F</text></g></svg></figure>
</main>
~~~

~~~hear Examiner=f أسئلة الصورة
Examiner: Look at picture A. Is she cooking? || انظر إلى الصورة A. هل هي تطبخ؟
? 1. Say your answer. || قل ردك.

Examiner: Picture B. Is he cooking? || الصورة B. هل هو يطبخ؟
? 2. Say your answer. || قل ردك.

Examiner: Picture C. Are they playing tennis? || الصورة C. هل يلعبان التنس؟
? 3. Say your answer. || قل ردك.

Examiner: Who is playing the guitar? || مَن يعزف على الجيتار؟
? 4. Say your answer. || قل ردك.

Examiner: Picture E. Is she riding a bike? || الصورة E. هل تركب دراجة؟
? 5. Say your answer. || قل ردك.

Examiner: Picture F. Is he watching TV? || الصورة F. هل يشاهد التلفاز؟
? 6. Say your answer. || قل ردك.

Examiner: What colour is his sofa? || ما لون أريكته؟
? 7. Say your answer. || قل ردك.

Examiner: When do you play sport? || متى تمارس الرياضة؟
? 8. Say your answer. || قل ردك.
~~~`,
              done: R`٨ ردود، وبعد كل [[No]] الفعل الصحيح بـ [[-ing]]`,
              sol: R`**الردود من الصورة:**

~~~en
m: No, she isn't. She's reading a book. || (١) لا. إنها تقرأ كتابًا.
m: Yes, he is. || (٢) نعم.
m: No, they aren't. They're playing football. || (٣) لا. إنهما يلعبان كرة القدم.
m: The man in picture D. || (٤) الرجل الذي في الصورة D.
m: Yes, she is. Her bike is red. || (٥) نعم. دراجتها حمراء.
m: No, he isn't. He's sleeping. || (٦) لا. إنه نائم.
m: It's purple. || (٧) بنفسجية.
m: I play football with my friends on Fridays. || (٨) ألعب كرة القدم مع أصدقائي أيام الجمعة.
~~~

| رقم | الفخ |
|---|---|
| (٣) | [[they]] أشخاص، إذن [[aren't]] و [[They're]] |
| (٤) | [[Who]] تطلب شخصًا، لا [[Yes, he is]] |
| (٧) | [[What colour]] تطلب لونًا فقط. والأريكة [[it]]، لا [[he]] |
| (٨) | عاد السؤال إلى المضارع البسيط: [[When do you]]. إذا قلت [[I'm playing]] فمعناها الآن، وأنت جالس في الامتحان! |

**الرد القصير بـ [[Yes]] ينتهي بالفعل المساعد كاملًا:** [[Yes, she is.]] لا [[Yes, she's.]] الاختصار لا يأتي في آخر الجملة. أما في النفي فالاختصار صحيح: [[No, she isn't.]]` },
            { lvl: 'تطبيق', t: R`**Say the numbers. (قل الأرقام)** الجزء ٤: عشرة أرقام. قلها متتالية بصوت عالٍ، من اليسار إلى اليمين، في أقل من ٢٠ ثانية.

~~~view 230 118 Picture 3: numbers
<style>body{margin:0;font-family:system-ui,"Segoe UI",Tahoma,sans-serif;color:#1e293b}main{display:grid;grid-template-columns:repeat(1,1fr);gap:6px;padding:6px;direction:ltr}figure{margin:0;min-width:0;padding:4px;border:1px solid #e2e8f0;border-radius:8px;text-align:center}figcaption{font-size:15px}</style>
<main>
<figure><svg viewBox="0 0 636 200" role="img" aria-label="Ten numbers" style="display:block;width:100%;max-width:640px;margin:auto"><g transform="translate(6 6)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">13</text></g><g transform="translate(132 6)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">30</text></g><g transform="translate(258 6)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">8</text></g><g transform="translate(384 6)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">45</text></g><g transform="translate(510 6)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">12</text></g><g transform="translate(6 106)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">50</text></g><g transform="translate(132 106)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">27</text></g><g transform="translate(258 106)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">19</text></g><g transform="translate(384 106)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">34</text></g><g transform="translate(510 106)"><rect x="0" y="0" width="116" height="88" fill="#fff" rx="12" stroke="#2563eb" stroke-width="4"/><text x="58" y="60" font-size="46" text-anchor="middle" font-weight="700" fill="#1e293b" font-family="system-ui,sans-serif">41</text></g></svg></figure>
</main>
~~~`,
              done: R`٩ من ١٠ على الأقل، و [[thirteen]] لا تشبه [[thirty]]`,
              sol: R`**استمع إليها وقارن بتسجيلك:**

~~~en
thirteen || ١٣
thirty || ٣٠
eight || ٨
forty-five || ٤٥
twelve || ١٢
fifty || ٥٠
twenty-seven || ٢٧
nineteen || ١٩
thirty-four || ٣٤
forty-one || ٤١
~~~

**الفخاخ الثلاثة:**

1. [[thirteen]] النبر في آخرها، و [[thirty]] النبر في أولها.
2. العشرات أولًا: ٤٥ = [[forty-five]]، لا [[five and forty]].
3. [[forty]] تُكتب دون [[u]]، مع أن [[four]] فيها هذا الحرف.

وقعت في أكثر من فخ؟ ارجع إلى [[I'm twenty-five years old]].` },
            { lvl: 'تحدي', t: R`**Write five questions. (اكتب خمسة أسئلة)** الجزء ٥: دورك لتسأل. قالت الممتحِنة [[Do you have a question for me?]] حضّر ٥ أسئلة بسيطة عنها: (١) بيتها (٢) عائلتها (٣) حيوان أليف (٤) شهر تحبه (٥) وقت فراغها. اكتبها، وقلها بالنبرة الصحيحة، وارسم ⬈ أو ⬊ أمام كل سؤال.`,
              done: R`٥ أسئلة ترتيبها صحيح، وأمام كل منها سهم النبرة`,
              sol: R`**خمسة أسئلة تصلح مع أي شخص:**

~~~en Examiner=f You=m
You: Do you live in a house or a flat? || (١) هل تسكنين في بيت أم في شقة؟
Examiner: I live in a small house. || أسكن في بيت صغير.
You: Have you got any children? || (٢) هل عندكِ أولاد؟ ⬈
Examiner: Yes, I've got a daughter. || نعم، عندي بنت.
You: Have you got a pet? || (٣) هل عندكِ حيوان أليف؟ ⬈
Examiner: No, I haven't. || لا.
You: What's your favourite month? || (٤) ما شهركِ المفضّل؟ ⬊
Examiner: I like June. || أحب يونيو.
You: What do you do in your free time? || (٥) ماذا تفعلين في وقت فراغكِ؟ ⬊
Examiner: I like swimming. || أحب السباحة.
~~~

**للنبرة في (١) شكل خاص:** ترتفع عند [[house]] وتنخفض عند [[flat]]، لأنك تخيّر بين شيئين.

| خطأ | صحيح | لماذا |
|---|---|---|
| [[You live in a house?]] | [[Do you live in a house?]] | السؤال يحتاج إلى [[do]] |
| [[What your favourite month?]] | [[What's your favourite month?]] | ينقصها [[is]] |
| [[How old are you?]] للممتحِنة | اتركه | صحيح لغويًا، لكن سؤال العمر ليس لطيفًا مع شخص كبير |

سؤال واحد يكفي في الامتحان. حضّر خمسة، لأن الممتحِنة قد تجيب عن أحدها أثناء الكلام.` },
            { lvl: 'تحدي', t: R`**Do the whole exam. (أدِّ الامتحان كاملًا)** الامتحان كله في ٦ دقائق. شغّل مؤقّتًا وجهاز تسجيل. اطلب من شخص أن يقرأ كلام الممتحِنة من الحل، أو اقرأه أنت بصوت مختلف. استخدم صورة البيت نفسها، والصور الست نفسها، والأرقام العشرة نفسها. ثم املأ ورقة التقييم التي في الشرح.`,
              done: R`تسجيل واحد من ٤ إلى ٦ دقائق، وورقة التقييم مملوءة من ١٦`,
              sol: R`**نسخة نموذجية كاملة.** الأسئلة فيها مختلفة قليلًا عن التمارين السابقة، لأن الممتحِن لا يقول الكلام نفسه أبدًا:

~~~en Examiner=f Adam=m امتحان كامل
Examiner: Hello, my name is Kate. What's your name? || مرحبًا، اسمي كيت. ما اسمك؟
Adam: Hello. My name is Adam. || مرحبًا. اسمي آدم.
Examiner: That's Adam, Grade Two? || آدم، المستوى الثاني؟
Adam: Yes, that's right. || نعم، هذا صحيح.
Examiner: Nice to meet you, Adam. How are you? || تشرفت بمعرفتك يا آدم. كيف حالك؟
Adam: I'm fine, thanks. And you? || بخير، شكرًا. وأنتِ؟
Examiner: Very well, thank you. Where do you live? || بخير جدًا، شكرًا. أين تسكن؟
Adam: I live in Mansoura, near the river. || أسكن في المنصورة، قريبًا من النهر.
Examiner: And how many people are there in your family? || وكم شخصًا في عائلتك؟
Adam: There are five people: my mum and dad, my two sisters and me. || خمسة أشخاص: أمي وأبي وأختاي وأنا.
Examiner: Tell me about one of your sisters. || حدّثني عن إحدى أختيك.
Adam: Her name is Lina. She's twelve, and she's got long brown hair. || اسمها لينا. عمرها اثنا عشر عامًا، وشعرها طويل وبنّي.
Examiner: Have you got a pet? || هل عندك حيوان أليف؟
Adam: Yes, I have. I've got a white cat. || نعم. عندي قطة بيضاء.
Examiner: What month is it now? || في أي شهر نحن الآن؟
Adam: It's December. || ديسمبر.
Examiner: Good. Now look at this picture. What's this room? || جيد. الآن انظر إلى هذه الصورة. ما هذه الغرفة؟
Adam: It's a kitchen. There's a fridge, a table and two chairs. || مطبخ. فيه ثلاجة وطاولة وكرسيان.
Examiner: And where are the apples? || وأين التفاح؟
Adam: They're on the table. || على الطاولة.
Examiner: Is the cat in the kitchen? || هل القطة في المطبخ؟
Adam: No, it isn't. It's in the bedroom, on the bed. || لا. إنها في غرفة النوم، على السرير.
Examiner: Now look at these people. Is this man eating? || الآن انظر إلى هؤلاء الأشخاص. هل هذا الرجل يأكل؟
Adam: No, he isn't. He's cooking. || لا. إنه يطبخ.
Examiner: What about this man? || وماذا عن هذا الرجل؟
Adam: He's playing the guitar. || إنه يعزف على الجيتار.
Examiner: Do you play the guitar? || هل تعزف على الجيتار؟
Adam: No, I don't, but I'd like to learn. || لا، لكني أودّ أن أتعلّم.
Examiner: Let's look at some numbers. What number is this? || لننظر إلى بعض الأرقام. ما هذا الرقم؟
Adam: Forty-five. || خمسة وأربعون.
Examiner: And this one? || وهذا؟
Adam: Thirteen. || ثلاثة عشر.
Examiner: Very good. Do you have a question for me? || جيد جدًا. هل عندك سؤال لي؟
Adam: Yes. What do you do at the weekend? || نعم. ماذا تفعلين في عطلة نهاية الأسبوع؟
Examiner: I go for a walk with my dog. Thank you, Adam. It was nice to meet you. Goodbye. || أخرج للتمشية مع كلبي. شكرًا يا آدم. سعدت بمعرفتك. مع السلامة.
Adam: Thank you. Goodbye! || شكرًا. مع السلامة!
~~~

**في هذا النموذج رقمان فقط.** في الامتحان الكامل يريك الممتحِن عشرة، وقد قلتها في الجزء ٤.

**بعد أن تنتهي، ابحث في تسجيلك عن ٣ أشياء:**

1. كم مرة أجبت بكلمة واحدة؟ كان يمكن أن تكون كل واحدة منها جملة.
2. كم سكتة أطول من ٣ ثوانٍ؟ اكتب السؤال الذي قبلها، فهذا درسك القادم.
3. هل قلت [[He's]] و [[I've]] أم [[He is]] و [[I have]]؟

**أعد الامتحان بعد أسبوع بصور أخرى:** صورة غرفتك، وصورة من مجلة فيها أشخاص، وعشرة أرقام يكتبها لك شخص آخر.` },
          ],
          ref: [
            { t: "Trinity GESE: دليل الامتحان، Grade 2 (المدة، والحروف، والموضوعات، والنطق)", url: "https://www.trinitycollege.com/resource?id=5650" },
            { t: "Trinity GESE Grade 2: خطة ممتحن نموذجية", url: "https://www.trinitycollege.com/resource?id=10988" },
            { t: "CEFR Companion volume: التفاعل في الكلام، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ],
        },
      ]
    },
]);
