// كورس الإنجليزي A2. نفس شكل كورس A1 (js/tabs/ena1/01.js)، والـ fences من js/lang.js:
//   ~~~en [Lucy=f Tom=m] عنوان      سطور إنجليزي بصوت (و «Lucy: …» بصوتها، و «… || عربي» ترجمة تحت السطر)
//   ~~~words عنوان                  كروت: «a book, books | كتاب | I have a book. | لديّ كتاب.» (الخانة التانية والرابعة فصحى بسيطة)
//   ~~~quiz و ~~~fill و ~~~order عنوان  مهام من غير صوت: اختر، وأكمل، ورتّب (تتصحح لوحدها) (الشكل في tools/lang/WRITING.md)
//   ~~~dictate و ~~~speak و ~~~hear و ~~~read و ~~~yt
// الصوت تسجيلات صاحب الموقع: node tools/de/de.js export --missing --lang en. المنهج: syllabus/en-a2.md.
// التوزيع والتغطية: syllabus/en-a2-map.js و node tools/lang/syllabus.js en-a2. الفاصلة العليا دايمًا ' العادية.
// cmd لازم يفضل فريد ومايتغيّرش (التقدم محفوظ بيه)، وجوه R`...` اكتب $__{ بدل ${ و $__bt بدل الـ backtick.

TAB("ena2", {
  label: "إنجليزي A2",
  prompt: "",
  levels: {"1":["A2.1: حياتك وحكاياتك","الناس وطباعهم، والبيت واليوم، وحكايات الماضي، والتسوّق والملابس، والطعام والطبخ"],"2":["A2.2: العالم خارج البيت","المدينة والأماكن، والحوادث، والسفر، والتجارب، والصحة، والعمل والدراسة، والتقنية والإعلام، ووقت الفراغ والفن"],"3":["آخر A2: العالم والخدمات والامتحانات","الطبيعة والعالم، والخدمات والقواعد، والأزمنة والقواعد كلها في صفحتين، و ٤ امتحانات كاملة محلولة: Cambridge A2 Key و Pearson و LanguageCert و Trinity"]},
  categories: [
    {
      t: "الناس وحكاياتهم (People)",
      l: 1,
      pre: ["ena1/Exam: introduce yourself", "ena1/Exam: people in pictures"],
      n: R`في A1 تعلّمتَ أن تقول اسمك وبلدك وتصف شخصًا بجملة. في هذه الوحدة تصف الناس وصفًا كاملًا: طباعهم مع الدليل، وشكلهم بترتيب الصفات الصحيح، وحياتهم العادية وما يفعلونه هذه الفترة، ومشاعرهم، ولمن الأشياء، وتبدأ حديثًا مع شخص جديد وتُكمله. وفي آخرها تتدرّب على جزء «حدّثني عن نفسك» في امتحانات A2 كما يُطرح فعلًا.`,
      goal: [R`تصف طبع شخص بصفة ودليل، وتفرّق بين [[What is she like?]] و [[What does she like?]] و [[What does she look like?]]`, R`تصف الشكل بترتيب الصفات الصحيح ([[a small old wooden box]])، وتذكر الطول والوزن والمسافة بوحداتها`, R`تفرّق بين الثابت والمؤقت ([[I live…]] و [[I'm staying…]])، وتعرف الأفعال التي لا تأتي في المستمر`, R`تعبّر عن مشاعرك بأزواج [[bored]] و [[boring]]، وحروف الجر بعدها، وكلمات الدرجة`, R`تسأل لمن الشيء وتجيب ([[Whose…?]]، [[mine]]، [[a friend of mine]]، [[at the doctor's]])، وتذكر الحالة الاجتماعية`, R`تبدأ حديثًا وتُكمله بالأسئلة الذيلية والأسئلة القصيرة، وتجتاز الجزء الأول من كلام A2 Key و LanguageCert، ورسالة تعريف من ٥٠ كلمة`, R`تتابع محادثة طويلة بين ثلاثة أشخاص، وتجد المشترك بينك وبين غيرك وتقوله: [[We both…]] و [[What a coincidence!]]`],
      time: "نحو ١١ ساعة: ساعة ونصف لكل درس تقريبًا، والباقي للتمارين والمهام والتسجيل",
      projects: [
        { lvl: 'صغير', t: R`بطاقة: ثلاثة أشخاص في حياتك`, what: R`اكتب ٣ فقرات قصيرة عن ٣ أشخاص تعرفهم (أو شخصيات متخيّلة). كل فقرة ٣ جمل: (١) من هو والشكل، (٢) الطبع مع دليل، (٣) ما يفعله عادةً وما يفعله هذه الفترة.`,
          done: R`٣ فقرات، في كل فقرة صفة طبع ودليل عليها، وجملة بالبسيط وجملة بالمستمر`,
          sol: R`**نموذج** (شخصيات متخيّلة):

~~~en Three people
f: My uncle Samir is a tall, thin man with grey hair. He's very generous. He always buys presents for everyone. He normally works in a bank, but this month he's travelling in Italy. || عمّي سمير رجل طويل نحيف شعره رمادي. إنه كريم جدًّا. يشتري الهدايا للجميع دائمًا. يعمل عادةً في بنك، لكنه هذا الشهر يسافر في إيطاليا.
f: My friend Huda is short with long curly hair. She's quite shy, but she's very kind. She helps me with my homework. She lives in Tanta, but she's staying with us this week. || صديقتي هدى قصيرة وشعرها طويل مجعّد. إنها خجولة إلى حدّ ما، لكنها طيبة جدًّا. تساعدني في واجباتي. تسكن في طنطا، لكنها تقيم عندنا هذا الأسبوع.
f: Our neighbour Mr Maged is about seventy. He's a bit strict, but he's really funny. He tells great stories. He usually reads in the garden, but today he's painting his door. || جارنا الأستاذ ماجد في السبعين تقريبًا. صارم قليلًا، لكنه مرح حقًّا. يحكي قصصًا رائعة. يقرأ في الحديقة عادةً، لكنه اليوم يدهن بابه.
~~~

**لماذا هكذا:** كل فقرة فيها الأشياء الثلاثة بالترتيب نفسه، فلا تنسى شيئًا. والصفة السلبية خُفّفت بـ [[a bit]] و [[quite]] (الدرس ١.١). والفرق بين [[lives]] و [[is staying]] هو الدرس ١.٣.

**الخطأ الشائع:** صفة بلا دليل ([[She's kind.]] فقط)، أو [[He's having grey hair]]: [[have]] بمعنى الملكية لا تأتي في المستمر.` },
        { lvl: 'صغير', t: R`استمارة عضوية`, what: R`أكمل استمارة عضوية في نادٍ ببياناتك أو ببيانات شخصية متخيّلة: [[First name, Surname, Date of birth, Place of birth, Nationality, Occupation, Marital status, Address]]. ثم اكتب ٣ جمل كاملة من الاستمارة.`,
          done: R`٨ خانات صحيحة، والتاريخ بالشكل البريطاني، و ٣ جمل فيها [[was born]] و [[I'm a/an…]] والحالة الاجتماعية`,
          sol: R`**نموذج:**

| الخانة | الجواب |
|---|---|
| [[First name]] | [[Rana]] |
| [[Surname]] | [[Fouad]] |
| [[Date of birth]] | [[03/09/1997]] |
| [[Place of birth]] | [[Minya]] |
| [[Nationality]] | [[Egyptian]] |
| [[Occupation]] | [[pharmacist]] |
| [[Marital status]] | [[married]] |
| [[Address]] | [[14 Garden Street, Cairo]] |

~~~en Three sentences
f: I was born in Minya on the third of September, 1997. || وُلدتُ في المنيا في الثالث من سبتمبر ١٩٩٧.
f: I'm a pharmacist. || أنا صيدلانية.
f: I'm married, and I live in Cairo. || أنا متزوّجة، وأسكن في القاهرة.
~~~

**لماذا هكذا:** [[03/09/1997]] في الشكل البريطاني تعني ٣ سبتمبر، لا ٩ مارس. و [[Nationality]] صفة ([[Egyptian]])، والبلد مكانه العنوان.

**الخطأ الشائع:** [[I born in Minya]] بلا [[was]]، و [[I'm pharmacist]] بلا [[a]].` },
        { lvl: 'متوسط', t: R`سجّل نفسك: حدّثني عن شخص`, what: R`اختر شخصًا من عائلتك أو أصدقائك، وسجّل نفسك نصف دقيقة إلى دقيقة عنه بالخطوات الأربع من درس الامتحان: من هو، والشكل، والطبع مع دليل، والعادي والآن. استمع إلى التسجيل، واكتب ٣ ملاحظات، ثم سجّل مرة ثانية.`,
          done: R`تسجيلان، في كل منهما الخطوات الأربع، والثاني أفضل في شيء محدّد تستطيع أن تذكره`,
          sol: R`**نموذج بالصوت:**

~~~en Sami=m
Sami: I'd like to talk about my grandmother, Fatma. She's eighty years old. || أحب أن أتكلّم عن جدّتي فاطمة. عمرها ثمانون عامًا.
Sami: She's short and a bit overweight, with white hair and kind brown eyes. || قصيرة وممتلئة قليلًا، وشعرها أبيض وعيناها بنّيتان طيبتان.
Sami: She's very patient. She listens to everyone's problems for hours. || صبورة جدًّا. تستمع إلى مشكلات الجميع ساعات.
Sami: She normally lives in a village near Minya, but this winter she's staying with us in Cairo. || تسكن عادةً في قرية قرب المنيا، لكنها هذا الشتاء تقيم عندنا في القاهرة.
Sami: I love her stories. They're never boring! || أحب حكاياتها. لا تكون مملّة أبدًا!
~~~

**ابحث في تسجيلك عن:** (١) هل قلت [[She's very patient]] بلا وقفة طويلة قبل الصفة؟ (٢) [[boring]] لا [[bored]] عن الحكايات (الدرس ١.٤). (٣) نهاية [[ed]] في [[interested]] و [[excited]]: /ɪd/. (٤) هل وصلتَ إلى الخطوة الرابعة؟

**لماذا تسجيلان:** التسجيل الأول يكشف الخطأ، والثاني يثبّت الصواب.

**الخطأ الشائع:** [[She is eighty years]] بلا [[old]]، أو [[She's having white hair]].` },
        { lvl: 'متوسط', t: R`حوار: جار جديد`, what: R`اكتب حوارًا من ١٢ سطرًا على الأقل بين شخصين يلتقيان أول مرة على سلّم العمارة. لا بد أن يحتوي على: تعارف ([[This is…]] أو [[I'm…]])، وسؤالين ذيليين، وسؤال قصير ([[Are you?]] أو [[Do you?]])، و [[Whose…?]]، وصفة بـ [[ed]] وصفة بـ [[ing]]، وختام مهذّب.`,
          done: R`١٢ سطرًا، وكل العناصر السبعة موجودة، وكل سؤال ينتهي بـ [[?]]`,
          sol: R`**نموذج:**

~~~en Eva=f Hany=m
Eva: Hi! You're new here, aren't you? || مرحبًا! أنت جديد هنا، أليس كذلك؟
Hany: Yes, I am. I'm Hany. I'm in flat six. || نعم. أنا هاني. أسكن في الشقة السادسة.
Eva: Nice to meet you. I'm Eva, from flat five. || تشرّفت بمعرفتك. أنا إيفا، من الشقة الخامسة.
Hany: Nice to meet you too. Moving is so tiring! || وأنا كذلك. الانتقال متعب جدًّا!
Eva: I know! Are you living here alone? || أعرف! هل تسكن هنا وحدك؟
Hany: No, I'm not. My sister is staying with me this month. || لا. أختي تقيم معي هذا الشهر.
Eva: Is she? That's nice. Whose bike is this, by the way? || حقًّا؟ هذا جميل. بالمناسبة، لمن هذه الدرّاجة؟
Hany: It's mine. Sorry, is it in your way? || إنها لي. آسف، هل تعترض طريقك؟
Eva: No, it's fine. You like cycling, don't you? || لا، لا بأس. أنت تحب ركوب الدرّاجات، أليس كذلك؟
Hany: Yes, I do. I'm really interested in long rides. || نعم. أنا مهتم جدًّا بالرحلات الطويلة.
Eva: Are you? My husband too! You must meet him. || حقًّا؟ وزوجي كذلك! لا بد أن تقابله.
Hany: Great. Well, it was lovely to meet you. See you soon! || رائع. حسنًا، سعدتُ بلقائك. أراك قريبًا!
~~~

**أين العناصر:** التعارف ([[I'm Hany]])، والذيليان ([[aren't you?]] و [[don't you?]])، والقصيران ([[Is she?]] و [[Are you?]]: الفعل نفسه الذي في جملة الآخر)، و [[Whose bike]]، و [[tiring]] و [[interested]]، والختام [[It was lovely to meet you]].

**لماذا هكذا:** الذيل يعكس الفعل: [[You're…]] ← [[aren't you?]]، و [[You like…]] ← [[don't you?]] (الدرس ١.٦).

**الخطأ الشائع:** [[You're new here, isn't it?]]: الذيل يأخذ فعل الجملة وفاعلها.` },
        { lvl: 'كبير', test: 1, t: R`محاكاة كاملة: الكلام والكتابة`, what: R`ادخل الجزء الأول من الامتحان كاملًا مع شخص يقرأ الأسئلة (أو شغّلها وأجب): (١) ٦ أسئلة بيانات شخصية بترتيب عشوائي، (٢) «[[Tell me something about…]]» عن شخص تختاره دقيقة كاملة، (٣) سؤال تسأله أنت للممتحن. ثم اكتب في ١٥ دقيقة رسالة من ٥٠ إلى ٧٠ كلمة إلى صديق مراسلة جديد: من أنت، وعائلتك، وشخص تحبه فيها ولماذا. قيّم الاثنين بالمعايير.`,
          done: R`تسجيل كامل، ورسالة فيها النقاط الثلاث، ودرجة من ٥ لكل معيار مكتوبة، وإعادة أضعف جزء بعد ٣ أيام`,
          ext: R`أعد المحاكاة بعد أسبوع بأسئلة جديدة من جدول «تسأل أنت أيضًا»، وموضوع «[[Tell me something about…]]» مختلف (صديق، معلّم، جار). وقارن الدرجتين.`,
          sol: R`**ورقة الممتحن:**

~~~en Examiner=m
Examiner: What's your surname? How do you spell it? || ما اسم عائلتك؟ وكيف تتهجّاه؟
Examiner: Where were you born? || أين وُلدت؟
Examiner: What do you do? || ما عملك؟
Examiner: Who do you live with? || مع من تسكن؟
Examiner: What are you doing these days? || ماذا تفعل هذه الأيام؟
Examiner: Have you got any brothers or sisters? || هل لك إخوة أو أخوات؟
Examiner: Tell me something about a person in your family. || حدّثني عن شخص في عائلتك.
Examiner: Do you have any questions for me? || هل لديك أسئلة لي؟
~~~

**نموذج الرسالة (٥٦ كلمة):**

~~~en Letter
f: Hi Rosa, || مرحبًا يا روزا،
f: I'm Lina, and I'm twenty-two. I was born in Alexandria, and I'm a student. || أنا لينا، وعمري اثنان وعشرون عامًا. وُلدتُ في الإسكندرية، وأنا طالبة.
f: I live with my parents and my two brothers. || أسكن مع والديّ وأخويّ.
f: My favourite person is my aunt Farah. She's really funny, and she's very good at cooking. || أحب شخص إليّ خالتي فرح. إنها مرحة حقًّا، وماهرة جدًّا في الطبخ.
f: At the moment she's teaching me her recipes! || هذه الأيام تعلّمني وصفاتها!
f: What about your family? || وماذا عن عائلتك؟
f: Write soon, Lina || اكتبي قريبًا، لينا
~~~

**جدول التقييم** (من ٠ إلى ٥، مثل A2 Key):

| المعيار | ٥ | ٣ | ١ |
|---|---|---|---|
| القواعد والمفردات | أخطاء قليلة لا تغيّر المعنى | أخطاء تُفهم مع جهد | كلمات منفردة |
| النطق | يُفهم من أول مرة | يُطلب منك الإعادة مرة أو مرتين | صعب الفهم |
| التواصل | أجبت عن كل سؤال وأضفت معلومة | إجابات من كلمة واحدة | لم تفهم أسئلة |
| محتوى الرسالة | النقاط الثلاث | نقطتان | نقطة |
| تنظيم الرسالة | بداية وختام و [[but/because/and]] | بلا ختام | جمل متفرّقة |

**لماذا هكذا:** السؤال الخامس يختبر المستمر للفترة ([[I'm studying for an exam]])، والثامن يختبر أن تسأل أنت. والرسالة تنتهي بسؤال لأن الرسالة الأولى تنتظر ردًّا.

**الخطأ الشائع:** جواب محفوظ لا يجيب عن السؤال، أو رسالة تنسى النقطة الثالثة (لماذا تحب هذا الشخص).` },
        { lvl: 'فكرة', t: R`ملف شخصي على موقع تبادل لغات`, what: R`اكتب ملفًا شخصيًّا من ٥٠ إلى ٧٠ كلمة لموقع تبادل لغات (على ورقة، أو على موقع حقيقي إن أردت): من أنت ومن أين في الأصل، وعملك، وطبعك مع دليل، وما تفعله هذه الفترة، ونوع الشريك الذي تبحث عنه. ثم اكتب رسالة أولى من ٣ جمل إلى شخص يتعلّم العربية.`,
          done: R`ملف فيه العناصر الخمسة، ورسالة تنتهي بسؤال`,
          ext: R`اقرأ ٣ ملفات حقيقية على الموقع، واكتب لكل منها جملة: [[She's from…, she's…, and she's looking for…]].`,
          sol: R`**نموذج** (شخصية متخيّلة):

~~~en Profile
m: Hi! I'm Maged, from Aswan originally, but I live in Cairo now. || مرحبًا! أنا ماجد، أصلي من أسوان، لكني أسكن في القاهرة الآن.
m: I'm a nurse, and I work nights, so I'm free in the mornings. || أنا ممرّض، وأعمل ليلًا، لذلك أنا متفرّغ في الصباح.
m: I'm quite chatty and very patient. I never get bored with long conversations! || أنا كثير الكلام إلى حدّ ما وصبور جدًّا. لا أملّ من المحادثات الطويلة أبدًا!
m: At the moment I'm preparing for an English exam. || هذه الأيام أستعدّ لامتحان إنجليزي.
m: I'm looking for a language partner. I can help with Arabic, and I want to practise my English. || أبحث عن شريك لغة. أستطيع أن أساعد في العربية، وأريد أن أتدرّب على الإنجليزية.
~~~

~~~en First message
m: Hi, Ruth! I'm Maged from Cairo. I see you're learning Arabic. I can help you, and you can help me with English. What time are you usually free? || مرحبًا يا روث! أنا ماجد من القاهرة. أرى أنك تتعلّمين العربية. أستطيع أن أساعدك، وتستطيعين أن تساعديني في الإنجليزية. متى تكونين متفرّغة عادةً؟
~~~

**لماذا هكذا:** [[originally]] تفصل الأصل عن السكن، و [[I'm preparing]] للفترة، و [[bored]] للشعور. والرسالة فيها اسمها، وفائدة لكما معًا، وسؤال سهل الجواب.

**الأمان:** لا تكتب رقم هاتفك ولا عنوانك في الملف، وابقَ داخل الموقع حتى تعرف الشخص. ومن يطلب مالًا أو صورًا شخصية، احظره.

**الخطأ الشائع:** [[I'm looking a language partner]] بلا [[for]].` },
      ],
      items: [
        {
          cmd: "What is she like?",
          title: "الشخصية: كيف طبعه، لا كيف شكله",
          pre: ["ena1/She's very friendly", "ena1/He's tall with dark hair"],
          desc: R`تصف طباع شخص بكلمات المستوى A2: مهذّب، وقح، كسول، مبدع، مستقل، جادّ. وتخفّف العيب بأدب ([[a bit lazy]] و [[can be]])، وتُثبت كل صفة بشيء فعله الشخص. والسؤال [[What is she like?]] الذي تعلّمته في A1 ستستعمله الآن مع الناس والأماكن والأشياء، وفي الماضي أيضًا: [[What was the hotel like?]]`,
          teach: R`## الموقف

صديقتك ستسكن مع فتاة لا تعرفها، وتسألك: «كيف هي؟». لا تريد أن تعرف طولها ولا لون شعرها، بل تريد أن تعرف: هل هي هادئة أم صاخبة؟ هل تحب الترتيب؟ في A1 وصفتَ الطباع بـ [[kind]] و [[friendly]] و [[funny]]. هنا تتعلّم كلمات أدقّ، وطريقة تقول بها العيب دون أن تجرح أحدًا.

## استمع: زميلة السكن الجديدة

~~~en Mona=f Kate=f
Mona: My new flatmate is coming on Saturday. Her name is Anna. || زميلتي الجديدة في السكن ستأتي يوم السبت. اسمها آنا.
Kate: Anna Hill? I know her! We worked together last year. || آنا هيل؟ أعرفها! عملنا معًا في السنة الماضية.
Mona: Really? What is she like? || حقًّا؟ كيف طبعها؟
Kate: She's lovely. She's quiet and a bit shy at first. || لطيفة جدًّا. هادئة وخجولة قليلًا في البداية.
Mona: Is she tidy? || هل هي مرتّبة؟
Kate: Yes, very! And she's always polite. || نعم، جدًّا! وهي مهذّبة دائمًا.
Mona: Great. My old flatmate was nice, but she was so lazy! || رائع. زميلتي القديمة كانت لطيفة، لكنها كانت كسولة جدًّا!
Kate: Don't worry. Anna isn't lazy at all. || لا تقلقي. آنا ليست كسولة أبدًا.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Mona wants to know ___ Anna is like. || تريد منى أن تعرف كيف طبع آنا.
- how
- what *
- who
> منى سألت [[What is she like?]]، وأجابت كيت عن الطبع فقط: هادئة، خجولة، مرتّبة، مهذّبة. لم تقل كلمة عن الشكل.
? Anna ___ lazy at all. || آنا ليست كسولة أبدًا.
- is
- isn't *
- doesn't
> [[Anna isn't lazy at all]]. الكسولة كانت الزميلة القديمة. و [[not … at all]] تعني «أبدًا».
~~~

## استمع: أخوان مختلفان

~~~en Omar=m Lucy=f
Lucy: Are you and your brother the same? || هل أنت وأخوك متشابهان؟
Omar: Not at all! I'm serious, and he's always joking. || أبدًا! أنا جادّ، وهو يمزح طوال الوقت.
Lucy: And at work? || وفي العمل؟
Omar: He's very creative. He has ten new ideas every day. || هو مبدع جدًّا. لديه عشر أفكار جديدة كل يوم.
Omar: But I'm more independent. I like to do things on my own. || لكني أكثر استقلالًا. أحب أن أفعل الأشياء وحدي.
Lucy: So two very different characters! || إذن شخصيتان مختلفتان تمامًا!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Omar's brother is always ___. || أخو عمر … دائمًا.
- serious
- joking *
- working
> عمر قال [[I'm serious, and he's always joking]]: عمر هو الجادّ، وأخوه هو الذي يمزح.
? Omar likes to work ___. || يحب عمر أن يعمل …
- with his brother
- on his own *
- with Lucy
> [[I like to do things on my own]]. و [[on my own]] تعني «وحدي».
~~~

## الكلمات

~~~words الطباع
a character, characters | الطبع، الشخصية (وأيضًا: شخصية في قصة) | My father has a strong character. | لأبي شخصية قوية.
a personality, personalities | الشخصية (طريقة التعامل مع الناس) | She has a lovely personality. | لها شخصية لطيفة جدًّا.
shy | خجول | I was very shy at school. | كنتُ خجولة جدًّا في المدرسة.
polite | مهذّب، مؤدّب | The children are always polite. | الأطفال مهذّبون دائمًا.
rude | وقح، قليل الأدب | It's rude to shout at a waiter. | من الوقاحة أن تصرخ في وجه النادل.
intelligent | ذكي | She's very intelligent, and she reads a lot. | إنها ذكية جدًّا، وتقرأ كثيرًا.
lazy | كسول | I'm lazy on Fridays! | أكون كسولة يوم الجمعة!
creative | مبدع | He's creative: he makes toys from old boxes. | إنه مبدع: يصنع ألعابًا من صناديق قديمة.
independent | مستقل، يعتمد على نفسه | My grandmother is eighty and very independent. | جدتي في الثمانين، وتعتمد على نفسها كثيرًا.
pleasant | لطيف، مريح في التعامل | Our neighbours are very pleasant. | جيراننا لطفاء جدًّا.
serious | جادّ | He looks serious, but he's really funny. | يبدو جادًّا، لكنه مضحك حقًّا.
typical | معتاد، متوقَّع (هذه عادته) | He's late again. That's typical! | تأخّر مرة أخرى. هذه عادته!
~~~

من A1 معك: [[kind, friendly, funny, quiet, clever]]. و [[intelligent]] و [[clever]] متقاربتان، و [[clever]] أشيع في الكلام البريطاني.

~~~fill Complete the sentences. (أكمل الجمل)
He never says please or thank you. He's very [rude]. || لا يقول «من فضلك» ولا «شكرًا» أبدًا. إنه وقح جدًّا.
She doesn't like talking to new people. She's [shy]. || لا تحب الحديث مع أشخاص جدد. إنها خجولة.
He paints, and he writes songs. He's very [creative]. || يرسم ويكتب الأغاني. إنه مبدع جدًّا.
She stays in bed until twelve. She's [lazy]. || تبقى في السرير حتى الثانية عشرة. إنها كسولة.
~~~

## القاعدة ١: سؤال الطبع عن أي شيء، وفي الماضي

في A1 (درس [[She's very friendly]]) تعلّمت [[What's she like?]] للطبع، و [[What does she look like?]] للشكل. الجديد هنا ثلاثة أشياء:

| السؤال | يسأل عن | الجواب |
|---|---|---|
| [[What does she like?]] | ما تحبه ([[like]] هنا فعل) | [[She likes old films.]] |
| [[What's your new job like?]] | كيف يبدو الشيء عمومًا | [[It's interesting, but the hours are long.]] |
| [[What was the hotel like?]] | السؤال نفسه في الماضي | [[It was clean, but very noisy.]] |

**كيف تفرّق بسرعة:** انظر إلى الكلمة التي قبل الشخص. [[is]] أو [[was]] ← [[like]] معناها «كيف هو». [[does]] أو [[did]] ← [[like]] هي الفعل «يحب»، إلا إذا جاءت قبلها [[look]]: [[What does she look like?]] سؤال عن الشكل.

~~~en
m: What's your new boss like? || كيف طبع مديرتك الجديدة؟
f: She's serious, but she's fair and polite. || جادّة، لكنها عادلة ومهذّبة.
m: What was the hotel like? || كيف كان الفندق؟
f: It was clean, but very noisy. || كان نظيفًا، لكنه صاخب جدًّا.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ was the hotel like? || كيف كان الفندق؟
- How
- What *
- Which
> هذا السؤال يبدأ دائمًا بـ [[What]]. كلمة «كيف» العربية تدفعك إلى [[How]]، لكن [[How was the hotel like?]] خطأ مشهور.
? A: What is your new boss like? B: He's ___. || كيف طبع مديرك الجديد؟
- tall with short hair
- serious but fair *
- like kind
> [[is]] قبل الشخص، إذن السؤال عن الطبع. الشكل سؤاله [[What does he look like?]]، والجواب لا يضع [[like]] قبل الصفة: [[He's like kind]] خطأ.
? What ___ your sister like? She likes old films. || ماذا تحب أختك؟ تحب الأفلام القديمة.
- is
- does *
- was
> الجواب [[She likes]]، أي فعل «يحب»، فالسؤال بـ [[does]].
~~~

## القاعدة ٢: تخفيف الكلام السلبي

في A1 تعلّمت [[not very]]. والإنجليز يستعملون أيضًا طريقتين أخريين حتى لا يجرح العيب:

| الكلام المباشر | الكلام المخفَّف | ما الذي خفّفه |
|---|---|---|
| [[He's lazy.]] | [[He's a bit lazy.]] | [[a bit]] = قليلًا، **قبل** الصفة |
| [[She's rude.]] | [[She isn't very polite.]] | نفي الصفة الحسنة |
| [[He's boring.]] | [[He can be a bit boring.]] | [[can be]] = يكون أحيانًا |

~~~en
m: He can be a bit lazy in the morning. || قد يكون كسولًا قليلًا في الصباح.
f: She isn't very friendly at first. || ليست ودودة جدًّا في البداية.
m: They're nice, but they aren't very tidy. || هم لطفاء، لكنهم ليسوا مرتّبين جدًّا.
~~~

تأتي [[a bit]] غالبًا قبل الصفة السلبية: [[a bit nice]] تبدو غريبة. ومع الصفة الحسنة قل [[very]] أو [[really]]. وانتبه للعكس: حين يقول لك إنجليزي [[He isn't very friendly]]، فهو يقصد غالبًا أنه صعب فعلًا.

~~~fill Complete the sentences. (أكمل الجمل)
He's lazy. → He's [a bit/a little] lazy. || إنه كسول. ← إنه كسول قليلًا.
She's rude. → She [isn't/is not] very polite. || إنها وقحة. ← ليست مهذّبة جدًّا.
He's boring. → He [can be/is] a bit boring. || إنه ممل. ← قد يكون مملًّا قليلًا.
~~~

## القاعدة ٣: الصفة ودليلها

كلمة «مهذّب» وحدها مجرد كلام. قل الصفة، ثم قل **ماذا يفعل** الشخص ليثبتها:

| الصفة | الدليل |
|---|---|
| [[She's kind.]] | [[She always helps new people.]] |
| [[He's independent.]] | [[He lives on his own and cooks for himself.]] |
| [[I'm a bit shy.]] | [[I don't talk much at parties.]] |

هذه الطريقة تكسبك درجات في الكلام والكتابة في كل امتحان: جملة صارت جملتين، والثانية فيها فعل. ودليل A2 Key ينصح المتقدّمين بأن «يوسّعوا إجاباتهم بذكر الأسباب».

~~~order Put the words in order. (رتّب الكلمات)
She / always / helps / new / people. || هي تساعد الأشخاص الجدد دائمًا.
I / don't / talk / much / at / parties. || لا أتكلم كثيرًا في الحفلات.
He / does / everything / on / his / own. || يفعل كل شيء وحده.
~~~

## القاعدة ٤: character أم personality؟

الكلمتان تعنيان «شخصية»، والفرق بسيط:

- [[personality]]: طريقته مع الناس: مرح، خجول، اجتماعي. [[She has a great personality.]]
- [[character]]: أخلاقه وقيمه: أمين، قوي. [[He has a strong character.]] و [[a character]] أيضًا «شخصية في فيلم أو قصة».

~~~en
f: She has a great personality. Everybody likes her. || شخصيتها رائعة. الجميع يحبها.
m: Who's your favourite character in the film? || من شخصيتك المفضّلة في الفيلم؟
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Who's your favourite ___ in the film? || من شخصيتك المفضّلة في الفيلم؟
- character *
- personality
> الشخص الذي في الفيلم أو الرواية اسمه [[a character]].
? He ___ a strong character. || لديه شخصية قوية.
- has *
- have
- does
> مع [[he]] نقول [[has]]: الشخصية شيء **لديه**. ولاحظ أن [[He's a strong character.]] صحيحة أيضًا، وتعني «هو شخص قوي الطبع». أما [[He is a personality]] فتعني «هو شخص مشهور»، لا «شخصيته قوية».
~~~

## مقارنة بالعربية

- «كيف هو؟» عندنا قد تكون عن الطبع أو عن الصحة. [[How is he?]] = كيف صحته. [[What is he like?]] = كيف طبعه.
- «خفيف الظل» ← [[funny]]. و «ثقيل الظل» ليس لها ترجمة حرفية: [[He isn't very funny.]]
- «**محترم**» كلمة واسعة عندنا. إن قصدت مهذّبًا: [[polite]]. وإن قصدت أنه يعامل الناس جيدًا: [[He's good to people.]]
- **الصفة لا تُجمع:** «أناس مهذّبون» ← [[polite people]]، لا [[polites]].

## النطق

- **[[character]]** /ˈkærɪktə/: الـ [[ch]] تُنطق **k**: «كارِكتَ»، لا «تشاركتر».
- **[[lazy]]** /ˈleɪzi/: «ليزي» بحرف z. و **[[shy]]** /ʃaɪ/: «شاي» دون مدّ.
- **[[polite]]** /pəˈlaɪt/: المقطع الأول خفيف، والنبرة على [[lite]]: «پَلايت». والـ p بنفَس، لا b.
- **[[intelligent]]** /ɪnˈtelɪdʒənt/: النبرة على [[tel]].
- **[[serious]]** /ˈsɪəriəs/: «سيرِيَس»، لا «سيريوس».
- **[[independent]]** /ˌɪndɪˈpendənt/: النبرة على [[pen]].

## قل بصوتك

~~~speak
What is she like? || كيف طبعها؟
She's a bit shy, but very polite. || خجولة قليلًا، لكنها مهذّبة جدًّا.
He isn't lazy. He's just tired. || هو ليس كسولًا. إنه متعب فقط.
My brother is serious, and I'm the funny one. || أخي جادّ، وأنا المرِح بيننا.
What was your first teacher like? || كيف كان معلّمك الأول؟
~~~

## إملاء

~~~dictate
f: What is your new boss like?
m: She's intelligent and very creative.
He can be a bit lazy in the morning.
f: My son is shy, but he's always polite.
That's typical! He's late again.
~~~

## استمع وأجب

~~~hear
f: What's your sister like? || كيف طبع أختك؟
m: She's older than me. She's serious, and she works very hard. || أكبر مني. جادّة، وتعمل بجدّ كبير.
? What does the woman want to know about? || عمّ تريد المرأة أن تعرف؟
- the sister's hair || شعر الأخت
- the sister's character * || طبع الأخت
- the sister's favourite food || الطعام المفضّل للأخت

m: The people at the hotel weren't very polite. || العاملون في الفندق لم يكونوا مهذّبين جدًّا.
? What does he mean? || ماذا يقصد؟
- They were shy. || كانوا خجولين.
- They were lovely. || كانوا لطفاء.
- They were rude. * || كانوا وقحين.

f: Does he live with his parents? || هل يعيش مع والديه؟
m: No, he's very independent. He moved out when he was eighteen. || لا، إنه مستقل جدًّا. ترك البيت حين كان في الثامنة عشرة.
? What is true about him? || ما الصحيح عنه؟
- He lives on his own. * || يعيش وحده.
- He lives with his family. || يعيش مع عائلته.
- He is eighteen now. || عمره الآن ثمانية عشر عامًا.
~~~

## اقرأ: إعلانات سكن مشترك

أشخاص يكتبون عن أنفسهم ليجدوا من يسكن معهم. اقرأ، وأجب: من يناسب من؟

~~~read Looking for a flatmate
Hi, I'm Jack. I'm a student, and I'm quiet and quite serious. || مرحبًا، أنا جاك. أنا طالب، وهادئ وجادّ إلى حدّ ما.
I study every evening, so I'm looking for a tidy person. No parties, please! || أدرس كل مساء، لذلك أبحث عن شخص مرتّب. لا حفلات من فضلك!
Hello! I'm Rosa. People say I'm funny and very friendly. || مرحبًا! أنا روزا. يقول الناس إنني مرحة وودودة جدًّا.
I cook for friends every weekend. I'm a bit lazy about cleaning! || أطبخ لأصدقائي في كل عطلة نهاية أسبوع. أنا كسولة قليلًا في التنظيف!
? What is Jack like? || كيف طبع جاك؟
- funny and friendly || مرح وودود
- shy and lazy || خجول وكسول
- quiet and serious * || هادئ وجادّ
? Why isn't Rosa the right flatmate for Jack? || لماذا لا تناسب روزا جاك؟
- She's a student. || لأنها طالبة.
- She has friends at home every weekend. * || لأن أصدقاءها عندها كل عطلة أسبوع.
- She doesn't like cooking. || لأنها لا تحب الطبخ.
? What does Rosa say about cleaning? || ماذا تقول روزا عن التنظيف؟
- She does it every day. || تقوم به كل يوم.
- She doesn't like it very much. * || لا تحبه كثيرًا.
- She pays somebody to do it. || تدفع لشخص ليقوم به.
~~~

**جواب السؤال الثاني ليس مكتوبًا في النص حرفيًّا.** جاك قال [[No parties]]، وروزا قالت [[I cook for friends every weekend]]. اربط بينهما أنت. وروزا قالت عن نفسها [[a bit lazy]]: العيب المخفَّف من القاعدة ٢.

## من الحياة الحقيقية

~~~yt osDr7To4Ml4 How to talk about personality in English (BBC Learning English)
- **قبل المشاهدة:** اكتب ٣ صفات لك بالإنجليزية، واحدة منها سلبية.
- **أثناء المشاهدة:** استمع إلى السؤال الذي يبدأ به الحديث عن شخص. هل فيه [[is]] أم [[does]]؟
- **بعد المشاهدة:** صِف أقرب أصدقائك بصفتين، ومع كل صفة جملة تُثبتها.
~~~`,
          deep: {
            why: R`وصف الناس من أول بنود قوائم المستوى («describing people: looks and character» في Waystage، و «personal identification» في موضوعات LanguageCert Access). وفي الحياة: سكن مشترك، عمل جديد، شخص ستقابله أول مرة. كل ذلك سؤال واحد: [[What is he like?]]`,
            how: R`حين تسمع [[like]]، توقّف عند الكلمة التي قبل الشخص: [[is]] أم [[does]]؟ هذه الكلمة تحدد السؤال، ومعها [[look]] إن وُجدت: [[is]] أو [[was]] لـ «كيف هو»، و [[does]] للفعل «يحب»، و [[does … look like]] للشكل. وفي الجواب: صفة، ثم دليل فيه فعل. وإن كانت الصفة سلبية فخفّفها بـ [[a bit]] أو [[not very]].`,
            when: R`حين يسألك أحد عن معلّم أو مدير أو جار، أو حين تقدّم نفسك في مقابلة: [[I'm independent. I can work on my own.]] أو حين تكتب إعلانًا تبحث فيه عن شريك سكن.`,
            mistakes: R`- [[How is she like?]]: الصواب [[What is she like?]].
- [[She's like kind.]]: الصواب [[She's kind.]]
- [[She is a kind.]]: الصواب [[She's kind.]] أو [[She's a kind person.]]
- [[They are polites.]]: الصواب [[They're polite.]]
- [[He's lazy a bit.]]: الصواب [[He's a bit lazy.]]
- [[He is a personality]] بمعنى «شخصيته قوية»: الصواب [[He has a strong character]].`
          },
          try: R`اسأل نفسك بصوت عالٍ: [[What am I like?]] وأجب بـ ٣ صفات، مع جملة تُثبت كل صفة. ويجب أن تكون إحداها مخفَّفة بـ [[a bit]].`,
          practice: [
            { lvl: 'سريع', t: R`**Write the questions.** اكتب السؤال المناسب لكل جواب: (١) [[He's tall and thin.]] (٢) [[He's very funny.]] (٣) [[He likes football and pizza.]] (٤) [[It was small, but very clean.]] (عن الفندق)`,
              done: R`٤ أسئلة صحيحة: [[is / does / look]] كل منها في مكانها`,
              sol: R`~~~en
What does he look like? || (١) كيف شكله؟ (الجواب عن الشكل)
What is he like? || (٢) كيف طبعه؟ (الجواب عن الشخصية)
What does he like? || (٣) ماذا يحب؟ (like هنا فعل)
What was the hotel like? || (٤) كيف كان الفندق؟ (ماضٍ: was)
~~~

**الخطأ الشائع:** [[How is he like?]]. كلمة «كيف» العربية تدفعك إلى [[How]]، لكن السؤال الذي فيه [[like]] يبدأ بـ [[What]]. وفي (٤) [[How was the hotel?]] بلا [[like]] صحيحة أيضًا.` },
            { lvl: 'سريع', t: R`**Match.** صِل كل جملة بالصفة المناسبة: [[rude, lazy, creative, shy, independent]]. (١) [[He never says please or thank you.]] (٢) [[She stays in bed until twelve.]] (٣) [[He paints, and he writes songs.]] (٤) [[She doesn't like talking to new people.]] (٥) [[He does everything on his own.]]`,
              done: R`٥ توصيلات صحيحة، وكل صفة استُعملت مرة واحدة`,
              sol: R`~~~en
He's rude. || (١) إنه وقح. (لا يقول من فضلك ولا شكرًا)
She's lazy. || (٢) إنها كسولة. (في السرير حتى الظهر)
He's creative. || (٣) إنه مبدع. (يرسم ويكتب الأغاني)
She's shy. || (٤) إنها خجولة. (لا تحب الحديث مع الغرباء)
He's independent. || (٥) إنه مستقل. (يفعل كل شيء وحده)
~~~

**لماذا (٤) [[shy]] لا [[rude]]:** الخجول قد يحب الناس، لكنه يستحيي أن يبدأ الحديث. والوقح يسيء إليهم.` },
            { lvl: 'تطبيق', t: R`**Rewrite the sentences politely.** أعد كتابة كل جملة بطريقة ألطف، باستعمال [[a bit]] أو [[not very]] أو [[can be]]: (١) [[He's lazy.]] (٢) [[She's rude.]] (٣) [[He's boring.]] (٤) [[They're untidy.]]`,
              done: R`٤ جمل، في كل منها [[a bit]] أو [[not very]] أو [[can be]]`,
              sol: R`~~~en
He's a bit lazy. || (١) إنه كسول قليلًا.
She isn't very polite. || (٢) ليست مهذّبة جدًّا.
He can be a bit boring. || (٣) قد يكون مملًّا قليلًا.
They aren't very tidy. || (٤) ليسوا مرتّبين جدًّا.
~~~

**لكل جملة أكثر من حلّ صحيح:** [[He can be a bit lazy]] صحيحة في (١)، و [[She can be a bit rude]] صحيحة في (٢)، و [[They're a bit untidy]] صحيحة في (٤). المهم ألّا تُقال الكلمة السلبية وحدها.` },
            { lvl: 'تطبيق', t: R`**Complete the post.** أكمل الإعلان بكلمات من القائمة: [[serious, tidy, lazy, polite, looking]]. [[Hi! I'm Salma. I'm quite (١)… and I always clean the kitchen, so I'm very (٢)… . I'm a bit (٣)… at the weekend! I'm (٤)… for a (٥)…, quiet person.]]`,
              done: R`٥ فراغات صحيحة، والنص يُقرأ مفهومًا`,
              sol: R`~~~en Looking for a flatmate
f: Hi! I'm Salma. I'm quite serious, and I always clean the kitchen, so I'm very tidy. || مرحبًا! أنا سلمى. أنا جادّة إلى حدّ ما، وأنظّف المطبخ دائمًا، فأنا مرتّبة جدًّا.
f: I'm a bit lazy at the weekend! || أنا كسولة قليلًا في عطلة نهاية الأسبوع!
f: I'm looking for a polite, quiet person. || أبحث عن شخص مهذّب وهادئ.
~~~

**كيف تصل إلى الجواب:** (٢) بعد [[I always clean the kitchen, so]] تأتي نتيجة: [[tidy]]. (٣) بعد [[a bit]] صفة سلبية: [[lazy]]. (٤) [[I'm … for]] = [[I'm looking for]]. (٥) قبل [[quiet person]] صفة حسنة: [[polite]]. يبقى [[serious]] للفراغ الأول. ويصحّ أيضًا أن تبدّل (١) و (٥): [[I'm quite polite]] و [[a serious, quiet person]].` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes.** صحّح: (١) [[How is your teacher like?]] (٢) [[My sisters are very intelligents.]] (٣) [[He's like shy.]] (٤) [[She is a polite.]] (٥) [[What does your new job like?]]`,
              done: R`٥ جمل صحيحة مع سبب كل تصحيح`,
              sol: R`~~~en
What is your teacher like? || (١) كيف طبع معلّمك؟ (What لا How)
My sisters are very intelligent. || (٢) أخواتي ذكيات جدًّا. (الصفة لا تُجمع)
He's shy. || (٣) إنه خجول. (لا like في الجواب)
She's a polite person. || (٤) إنها شخص مهذّب. (a تحتاج اسمًا بعدها)
What is your new job like? || (٥) كيف عملك الجديد؟ (is لا does)
~~~

**في (٤) حلّ آخر صحيح:** [[She's polite.]] بلا [[a]].` },
            { lvl: 'تحدي', t: R`**Write about a person.** اكتب ٦ جمل عن معلّم أو قريب أو صديق قديم: من هو، وكيف طبعه (٣ صفات)، ومع كل صفة دليل من شيء فعله. وإحدى الصفات سلبية ومخفَّفة.`,
              done: R`٦ جمل، و ٣ صفات، و ٣ أدلة فيها أفعال، وصفة بـ [[a bit]]`,
              sol: R`**نموذج:**

~~~en My first teacher
f: My first English teacher was Mr Nabil. || كان أول معلّم إنجليزية لي الأستاذ نبيل.
f: He was very serious, and he never smiled in class. || كان جادًّا جدًّا، ولم يبتسم في الفصل أبدًا.
f: But he was also kind: he gave me his old dictionary. || لكنه كان طيبًا أيضًا: أعطاني قاموسه القديم.
f: He was creative. We learned new words with songs. || كان مبدعًا. كنا نتعلّم كلمات جديدة بالأغاني.
f: He was a bit untidy. His desk was full of papers! || كان غير مرتّب قليلًا. كان مكتبه مليئًا بالأوراق!
f: I was a shy child, and he helped me a lot. || كنتُ طفلة خجولة، وساعدني كثيرًا.
~~~

| راجع نفسك | |
|---|---|
| هل بعد كل صفة دليل؟ | [[kind]] ← [[he gave me his dictionary]] |
| هل الزمن واحد؟ | كله ماضٍ: [[was, gave, helped]] |
| هل الصفة السلبية مخفَّفة؟ | [[a bit untidy]] |` },
          ],
          ref: [
            { t: "Cambridge Grammar: Like", url: "https://dictionary.cambridge.org/grammar/british-grammar/like" },
            { t: "A2 Key handbook: Speaking advice, expanding answers by giving reasons", url: "https://www.cambridgeenglish.org/Images/504505-a2-key-handbook-2020.pdf" },
            { t: "Functions and Notions Level 1 (Waystage): describing people, looks and character", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/functions-notions-level-1.pdf" },
            { t: "BBC Learning English (video): How to talk about personality", url: "https://www.youtube.com/watch?v=osDr7To4Ml4" },
          ],
        },
        {
          cmd: "He's got curly hair",
          title: "الشكل، وترتيب الصفات، والمقاييس",
          pre: ["ena2/What is she like?", "ena1/He's tall with dark hair"],
          desc: R`تصف شكل شخص بتفاصيل تجعل غيرك يعرفه وسط الزحام: الطول والوزن بالأرقام، والشعر، والبشرة، والعلامة المميزة. وتكمل قاعدة ترتيب الصفات التي بدأتها في A1 بثلاث خانات جديدة: الشكل، والأصل، والمادة ([[a nice brown leather bag]]). وتتعلم المقاييس التي يستعملها البريطانيون: القدم والبوصة والميل، والكيلومتر والدرجة.`,
          teach: R`## الموقف

تستقبل ضيفًا في المطار ومعك وصفه فقط، أو ضاع ابن أختك في مركز تجاري ورجل الأمن يسألك عن شكله. «شعره أسود» لا تكفي: نصف الأطفال في المكان شعرهم أسود. تحتاج إلى الطول بالأرقام، وإلى صفات مرتّبة، وإلى علامة لا يشاركه فيها أحد.

## استمع: طفل ضائع

~~~en Officer=f Adam=m
Adam: Please help me! I can't find my son! || ساعديني من فضلك! لا أجد ابني!
Officer: Don't worry, sir. What does he look like? || لا تقلق يا سيدي. كيف شكله؟
Adam: He's six. He's small and thin, with short curly black hair. || عمره ست سنوات. صغير ونحيف، وشعره أسود قصير مجعّد.
Officer: How tall is he? || كم طوله؟
Adam: About one metre ten. || حوالي متر وعشرة سنتيمترات.
Officer: What is he wearing? || ماذا يرتدي؟
Adam: A big red coat, and he's carrying a small blue bag. || معطفًا أحمر كبيرًا، ويحمل حقيبة زرقاء صغيرة.
Officer: Wait… Is that him, behind you? || انتظر… أهذا هو، خلفك؟
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Adam's son has got short ___ hair. || شعر ابن آدم قصير و…
- straight
- curly *
- grey
> [[short curly black hair]]: قصير، مجعّد، أسود.
? The boy is about one metre ___. || طول الولد حوالي متر و…
- ten *
- six
- forty
> [[About one metre ten]]. و [[six]] هو عمره، لا طوله.
~~~

## استمع: صورة قديمة

~~~en Nour=f Sam=m
Sam: Is this your grandfather? He was very good-looking! || هل هذا جدّك؟ كان وسيمًا جدًّا!
Nour: Yes, he was twenty in this photo. || نعم، كان في العشرين في هذه الصورة.
Sam: He had beautiful dark eyes, and no beard. || كانت عيناه داكنتين جميلتين، ولم تكن له لحية.
Nour: Now he's got a long white beard and no hair! || الآن له لحية بيضاء طويلة، وليس له شعر!
Sam: And who's the attractive woman next to him? || ومن المرأة الجذّابة التي بجانبه؟
Nour: That's my grandmother. She hates this photo. || هذه جدتي. إنها تكره هذه الصورة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In the photo, the grandfather ___ a beard. || في الصورة … للجدّ لحية.
- had
- didn't have *
- has
> [[He had … no beard]]: لم تكن له لحية حين كان في العشرين. اللحية الطويلة جاءت بعد ذلك ([[Now he's got a long white beard]]).
? Now the grandfather has got ___ hair. || شعر الجدّ الآن: …
- no *
- long
- dark
> [[Now he's got a long white beard and no hair!]]
~~~

## الكلمات

~~~words الشكل
an appearance, appearances | المظهر، الشكل الخارجي | His appearance changed a lot. | تغيّر مظهره كثيرًا.
attractive | جذّاب | She has a very attractive smile. | لها ابتسامة جذّابة جدًّا.
good-looking | وسيم، حسن المظهر | Your brother is really good-looking. | أخوك وسيم حقًّا.
curly | مجعّد (للشعر) | I've got short curly hair. | شعري قصير ومجعّد.
a beard, beards | لحية | My uncle has a long grey beard. | لعمّي لحية رمادية طويلة.
thin | نحيف، رفيع | He's tall and thin. | إنه طويل ونحيف.
fat | الدهون (في الطعام)؛ وصفة: سمين | This meat has a lot of fat. | في هذا اللحم دهون كثيرة.
height | الطول، الارتفاع | We're the same height. | نحن بالطول نفسه.
weight | الوزن | He's trying to lose weight. | إنه يحاول إنقاص وزنه.
pale | شاحب؛ فاتح جدًّا (للّون والبشرة) | You look pale. Are you ill? | تبدو شاحبًا. هل أنت مريض؟
skin | البشرة، الجلد | The sun is bad for your skin. | الشمس مضرّة لبشرتك.
a neck, necks | الرقبة، العنق | I've got a pain in my neck. | أشعر بألم في رقبتي.
a shoulder, shoulders | الكتف | Her hair comes down to her shoulders. | يصل شعرها إلى كتفيها.
~~~

**انتبه لـ [[fat]]:** صفة جارحة إذا قيلت عن إنسان. يقولونها عن قطة أو عن دهون الطعام، وعن الإنسان يقولون [[a bit big]] أو لا يقولون شيئًا. و [[thin]] قد تبدو نقدًا أيضًا، والمديح [[slim]] (من A1).

## القاعدة ١: ترتيب الصفات، كاملًا

في A1 (درس [[He's tall with dark hair]]) تعلّمت أربع خانات: الرأي، ثم الحجم، ثم العمر، ثم اللون. الجديد ثلاث خانات: الشكل، ويأتي بين العمر واللون، ثم الأصل والمادة بعد اللون:

| ١ رأي | ٢ حجم | ٣ عمر | ٤ شكل | ٥ لون | ٦ أصل | ٧ مادة | الاسم |
|---|---|---|---|---|---|---|---|
| [[beautiful]] | [[long]] | | [[curly]] | [[black]] | | | [[hair]] |
| [[nice]] | [[small]] | | | | [[Italian]] | | [[car]] |
| | [[big]] | | | [[red]] | | [[plastic]] | [[bag]] |
| | [[small]] | [[old]] | [[round]] | | | | [[table]] |

~~~en
She's got long straight brown hair. || شعرها بنّي طويل ناعم.
He has lovely big green eyes. || عيناه خضراوان واسعتان وجميلتان.
I'm looking for a small old wooden box. || أبحث عن صندوق خشبي قديم صغير.
We've got a nice small Italian car. || عندنا سيارة إيطالية صغيرة لطيفة.
~~~

**كيف تحفظها؟** الرأي بعيد عن الاسم، والحقيقة الثابتة قريبة منه. «جميل» رأيك أنت، فيأتي أولًا. «أسود» و «خشبي» حقيقة في الشيء نفسه، فتلتصق بالاسم. وبعض المراجع (منها Cambridge) تضع الشكل قبل العمر: [[a small round old table]]، والترتيبان مقبولان.

وأكثر من ثلاث صفات متتالية ثقيلة على السمع. وزّعها: [[She has long black hair, and she's tall and slim.]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? She's got ___ hair. || شعرها أسود طويل مجعّد.
- black curly long
- long curly black *
- curly long black
> حجم ([[long]])، ثم شكل ([[curly]])، ثم لون ([[black]]). اللون آخر واحد قبل الاسم هنا.
? I bought a ___ bag. || اشتريت حقيبة جلدية بنية لطيفة.
- nice brown leather *
- leather brown nice
- brown nice leather
> رأي، ثم لون، ثم مادة. المادة ([[leather]]) هي الأقرب إلى الاسم دائمًا تقريبًا.
? He's a ___ man. || إنه شاب ودود.
- young friendly
- friendly young *
- friendly and young a
> الرأي ([[friendly]]) قبل العمر ([[young]]).
~~~

## القاعدة ٢: wear و have got و with

في A1 تعلّمت [[be]] للشخص كله ([[He's tall]])، و [[have got]] لجزء منه ([[She's got green eyes]]). أضف الآن:

| التركيب | مع ماذا | مثال |
|---|---|---|
| [[wear]] | الملابس والنظارة والساعة: شيء يُلبس ويُخلع | [[He wears glasses.]] |
| [[be wearing]] | ما يلبسه الآن (اليوم) | [[She's wearing a red coat.]] |
| [[with]] | تُلصق التفاصيل بالاسم | [[the man with the beard]] |

~~~en
m: She's the woman with the short grey hair. || هي المرأة ذات الشعر الرمادي القصير.
f: He's quite tall, and he's got broad shoulders. || طويل إلى حدّ ما، وكتفاه عريضتان.
m: Today he's wearing a blue shirt. || اليوم يرتدي قميصًا أزرق.
~~~

[[with]] هي التي تجعلك تشير بالكلام: [[the girl with the red bag]] = الفتاة **التي معها** الحقيبة الحمراء.

~~~fill Complete the sentences. (أكمل الجمل)
He (have got) ['s got/has got] a short beard. || له لحية قصيرة.
My father (wear) [wears] glasses for reading. || يلبس أبي نظارة للقراءة.
Look! She (wear) ['s wearing/is wearing] my red coat! || انظر! إنها ترتدي معطفي الأحمر!
Who's the man [with] the grey hair? || من الرجل ذو الشعر الرمادي؟
~~~

## القاعدة ٣: المقاييس: الطول والوزن والمسافة والسرعة والحرارة

بريطانيا تستعمل النظامين معًا. على لافتات الطرق المسافة بالميل والسرعة بالميل في الساعة، والناس يذكرون طولهم بالقدم والبوصة، أما الطعام والطقس فبالكيلو والدرجة المئوية.

| تسأل عن | السؤال | الجواب |
|---|---|---|
| الطول (للإنسان) | [[How tall are you?]] | [[I'm one metre seventy-five.]] أو [[I'm five foot nine.]] |
| الوزن | [[How much do you weigh?]] | [[I weigh about seventy kilos.]] |
| الطول (للشيء) | [[How long is the table?]] | [[It's two metres long.]] |
| المسافة | [[How far is it?]] | [[It's about ten kilometres.]] أو [[about six miles]] |
| السرعة | [[How fast can it go?]] | [[A hundred kilometres an hour.]] |
| الحرارة | [[What's the temperature?]] | [[It's thirty degrees.]] |

- **القدم** ([[a foot]]، والجمع [[feet]]) = ١٢ **بوصة** ([[inch]]) = حوالي ٣٠ سم. فـ [[six foot]] ≈ ١٨٣ سم، أي طويل. وفي الطول يقولون [[five foot nine]] بالمفرد غالبًا.
- **الميل** ([[a mile]]) ≈ ١٫٦ كيلومتر. فـ ١٠ أميال ≈ ١٦ كيلومترًا.
- في الكلام لا يقولون [[and]] في الطول: [[one metre seventy-five]] أو [[one seventy-five]] فقط.
- الوزن سؤال شخصي: يُسأل عند الطبيب أو في النادي الرياضي، لا في جلسة تعارف.

~~~en
f: How tall is your son? || كم طول ابنك؟
m: He's one metre forty. He's tall for his age. || متر وأربعون. إنه طويل بالنسبة لعمره.
f: How far is the airport? || كم يبعد المطار؟
m: About fifteen miles. That's twenty-four kilometres. || حوالي خمسة عشر ميلًا. أي أربعة وعشرون كيلومترًا.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? How ___ are you? I'm one metre sixty. || كم طولك؟ متر وستون.
- long
- tall *
- high
> للإنسان [[tall]]. و [[How long]] للأشياء والوقت: [[How long is the table?]]
? How ___ is the station? About two miles. || كم تبعد المحطة؟ حوالي ميلين.
- far *
- long
- much
> المسافة [[How far]].
? A mile is about ___ kilometres. || الميل حوالي … كيلومتر.
- 0.6
- 1.6 *
- 16
> الميل أطول من الكيلومتر: حوالي ١٫٦ كم.
? It's very hot today. It's thirty-eight ___. || الجو حار جدًّا اليوم. ثمانٍ وثلاثون درجة.
- degrees *
- miles
- kilos
> الحرارة بالدرجات: [[thirty-eight degrees]].
~~~

## مقارنة بالعربية

- «شعره أسود قصير»: الصفات عندنا بعد الاسم وترتيبها حرّ. في الإنجليزية **قبله وبترتيب**: [[short black hair]].
- «طوله متر وسبعون» ← [[He's one metre seventy]]، لا [[His tall is…]].
- «ينقص وزنه» و «يزيد وزنه» ← [[lose weight]] و [[put on weight]].
- «بشرته قمحية» ← [[He's got light brown skin.]] لا توجد كلمة «قمح» هنا.
- «يبدو متعبًا» ← [[He looks tired]] بلا [[like]]. و «يشبه أباه» ← [[He looks like his father]] (من A1).

## النطق

- **[[height]]** /haɪt/ و **[[weight]]** /weɪt/: تُكتبان بطريقة متشابهة وتُنطقان مختلفتين: «هايت» و «ويت».
- **[[beard]]** /bɪəd/: «بِيَد»، لا «بيرد». وهي غير [[bird]] /bɜːd/ (طائر)!
- **[[curly]]** /ˈkɜːli/: صوت /ɜː/ طويل مثل [[girl]].
- **[[appearance]]** /əˈpɪərəns/: النبرة على المقطع الثاني «پير».
- **[[shoulder]]** /ˈʃəʊldə/: «شولدَ» بمدّ الواو، والـ r في آخرها لا تُنطق.
- **[[kilometre]]**: البريطانيون يقولونها /ˈkɪləmiːtə/ بالنبرة على المقطع الأول غالبًا.

## قل بصوتك

~~~speak
What does he look like? || كيف شكله؟
She's got long curly brown hair. || شعرها بنّي طويل مجعّد.
He's a tall thin man with a grey beard. || رجل طويل نحيف بلحية رمادية.
You look pale. Are you OK? || تبدو شاحبًا. هل أنت بخير؟
It's about ten miles from here. || يبعد حوالي عشرة أميال من هنا.
~~~

## إملاء

~~~dictate
m: She's got beautiful big brown eyes.
f: Her brother is very good-looking.
m: My brother is thin, and he's got a short black beard.
f: What height is your daughter?
It's thirty degrees, and the beach is five miles away.
~~~

## استمع وأجب

~~~hear
f: My husband's at the station. He's tall, with curly hair and glasses. || زوجي في المحطة. إنه طويل، وشعره مجعّد، ويضع نظارة.
? Who is her husband? || من زوجها؟
- a short man with glasses || رجل قصير يضع نظارة
- a tall man with straight hair || رجل طويل شعره ناعم
- a tall man with glasses * || رجل طويل يضع نظارة

m: You look different! || شكلك تغيّر!
f: I know. I cut my hair last week. It was down to my shoulders. || أعرف. قصصت شعري الأسبوع الماضي. كان يصل إلى كتفيّ.
? What is her hair like now? || كيف شعرها الآن؟
- short * || قصير
- long || طويل
- curly || مجعّد

f: How far is the hotel from the beach? || كم يبعد الفندق عن الشاطئ؟
m: Only two miles. That's about three kilometres. || ميلان فقط. أي حوالي ثلاثة كيلومترات.
? How far is the beach? || كم يبعد الشاطئ؟
- two kilometres || كيلومتران
- about three kilometres * || حوالي ثلاثة كيلومترات
- twelve miles || اثنا عشر ميلًا
~~~

## من الحياة الحقيقية

~~~yt 9OzIMC6XCiE How to describe people in English (BBC Learning English)
- **قبل المشاهدة:** صِف نفسك في ٣ جمل: [[I'm… / I've got… / I wear…]]
- **أثناء المشاهدة:** اكتب صفتين للشعر وصفتين للطول أو الجسم.
- **بعد المشاهدة:** صِف شخصًا في صورة دون أن تذكر من هو، واطلب من أحد أن يخمّن.
~~~`,
          deep: {
            why: R`ترتيب الصفات بند مكتوب في قوائم القواعد لهذا المستوى («order of adjectives»)، والمقاييس (الطول والوزن والمسافة والسرعة والحرارة) مجموعة كلمات قائمة بذاتها في المنهج. ووصف الناس يأتي في المهارات الثلاث: صورة في الكلام، ورسالة في الكتابة، و «من منهم؟» في الاستماع.`,
            how: R`ابدأ بالعام ثم انزل إلى التفاصيل: العمر والطول، ثم الشعر، ثم شيء مميّز (لحية، نظارة، حقيبة). وحين تأتي عدة صفات، اسأل: ما رأيي وما الحقيقة؟ الرأي أولًا، والمادة آخرًا.`,
            when: R`شخص ضائع، شخص ستقابله أول مرة، رجل أمن أو شرطة يسأل، صورة في الامتحان، أو بيع شيء على الإنترنت ([[a small black leather bag]]). والمقاييس: لافتات الطرق في بريطانيا، ونشرة الطقس، والطبيب.`,
            mistakes: R`- [[She has a black long hair]]: الصواب [[She has long black hair]].
- [[He has 30 years]]: الصواب [[He's thirty]].
- [[My tall is 170]]: الصواب [[I'm one metre seventy]].
- [[How long are you?]] للطول: الصواب [[How tall are you?]]
- [[He wears a beard]] نادرة؛ الأشيع [[He's got a beard]].
- [[ten kilometre]]: الصواب [[ten kilometres]] بالجمع.`
          },
          try: R`انظر في المرآة وقل ٤ جمل: [[I'm… / I've got… hair / I've got… eyes / I'm wearing…]]، واجعل جملة الشعر فيها ٣ صفات مرتّبة. ثم قل طولك بالمتر وبالقدم.`,
          practice: [
            { lvl: 'سريع', t: R`**Put the adjectives in order.** رتّب الصفات: (١) [[eyes / brown / big]] (٢) [[hair / black / short / curly]] (٣) [[a / car / red / old / small]] (٤) [[a / man / young / friendly]] (٥) [[bag / leather / a / brown / nice]]`,
              done: R`٥ ترتيبات صحيحة: رأي، حجم، عمر، شكل، لون، مادة`,
              sol: R`~~~en
big brown eyes || (١) عينان بنّيتان واسعتان (حجم ثم لون)
short curly black hair || (٢) شعر أسود مجعّد قصير (حجم، شكل، لون)
a small old red car || (٣) سيارة حمراء قديمة صغيرة (حجم، عمر، لون)
a friendly young man || (٤) شاب ودود (رأي ثم عمر)
a nice brown leather bag || (٥) حقيبة جلدية بنية لطيفة (رأي، لون، مادة)
~~~

**الخطأ الشائع:** أن تضع اللون أولًا لأنه أول ما تراه: [[a red small car]]. اللون يأتي متأخرًا، قبل الأصل والمادة فقط.` },
            { lvl: 'سريع', t: R`**Complete with be, have got or wear.** أكمل بالشكل الصحيح: (١) [[He … a beard.]] (٢) [[She … very tall.]] (٣) [[They … glasses.]] (٤) [[I … pale skin.]] (٥) [[My father … fifty-two.]]`,
              done: R`٥ أفعال صحيحة بالشكل المناسب للفاعل`,
              sol: R`~~~en
He's got a beard. || (١) له لحية. (جزء من الجسم)
She's very tall. || (٢) إنها طويلة جدًّا. (صفة للشخص كله)
They wear glasses. || (٣) يلبسون نظارات. (شيء يُلبس ويُخلع)
I've got pale skin. || (٤) بشرتي فاتحة جدًّا. (جزء من الجسم)
My father is fifty-two. || (٥) عمر أبي اثنان وخمسون عامًا. (العمر بـ be)
~~~

**إجابات أخرى صحيحة:** في (١) و (٤) [[has]] و [[have]] صحيحتان أيضًا ([[He has a beard]]). وفي (٣) [[They've got glasses]] صحيحة كذلك، كما في A1، و [[They're wearing glasses]] صحيحة إذا كان المقصود الآن.` },
            { lvl: 'تطبيق', t: R`**Listen and choose.** استمع واختر الشخص أو المعلومة الصحيحة.`,
              done: R`٣ إجابات صحيحة من السماع الأول أو الثاني`,
              sol: R`~~~hear
m: The thief was about fifty. He was short and quite fat, with no hair. || كان اللص في الخمسين تقريبًا. كان قصيرًا وسمينًا إلى حدّ ما، وبلا شعر.
? Who do the police want? || من تبحث عنه الشرطة؟
- a short man with no hair * || رجل قصير بلا شعر
- a tall man of thirty || رجل طويل في الثلاثين
- a thin man with a beard || رجل نحيف بلحية

f: You'll see my sister at the door. She's the same height as me, but her hair is red. || سترى أختي عند الباب. طولها مثل طولي، لكن شعرها أحمر.
? How are the sisters different? || بماذا تختلف الأختان؟
- their height || الطول
- their hair * || الشعر
- their age || العمر

m: My grandson is only fourteen, but he's already one metre eighty! || حفيدي عمره أربعة عشر عامًا فقط، لكن طوله متر وثمانون!
? Why is he surprised? || لماذا هو متفاجئ؟
- The boy is very thin. || الولد نحيف جدًّا.
- The boy is eighteen. || عمر الولد ثمانية عشر عامًا.
- The boy is very tall. * || الولد طويل جدًّا.
~~~

**في الثاني:** [[the same height]] تعني أن الطول واحد، فالفرق في الشعر. وفي الثالث: [[eighteen]] ليست في الكلام؛ الرقم [[eighty]] هو الطول.` },
            { lvl: 'تطبيق', t: R`**Write the questions.** اكتب السؤال المناسب لكل جواب: (١) [[I'm one metre eighty.]] (٢) [[It's about three kilometres.]] (٣) [[I weigh sixty kilos.]] (٤) [[It's twenty-five degrees.]] (٥) [[It's two metres long.]] (عن طاولة)`,
              done: R`٥ أسئلة صحيحة، كل منها بالكلمة المناسبة: [[tall / far / much / temperature / long]]`,
              sol: R`~~~en
How tall are you? || (١) كم طولك؟
How far is it? || (٢) كم يبعد؟
How much do you weigh? || (٣) كم وزنك؟
What's the temperature? || (٤) كم درجة الحرارة؟
How long is the table? || (٥) كم طول الطاولة؟
~~~

**الخطأ الشائع:** [[How much is your weight?]] و [[How much is the temperature?]]. السؤالان الطبيعيان [[How much do you weigh?]] و [[What's the temperature?]]. وفي (١) [[What height are you?]] صحيحة أيضًا.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes.** صحّح: (١) [[He has a black short beard.]] (٢) [[She has twenty years and she is blue eyes.]] (٣) [[My brother looks like tired.]] (٤) [[His hairs are curly.]] (٥) [[The hotel is ten kilometre from here.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
He has a short black beard. || (١) له لحية سوداء قصيرة. (الحجم قبل اللون)
She's twenty, and she's got blue eyes. || (٢) عمرها عشرون عامًا وعيناها زرقاوان. (العمر بـ be والعينان بـ have got)
My brother looks tired. || (٣) يبدو أخي متعبًا. (لا like قبل الصفة)
His hair is curly. || (٤) شعره مجعّد. (hair بمعنى شعر الرأس كله لا تُجمع؛ و hairs = شعرات مفردة)
The hotel is ten kilometres from here. || (٥) الفندق على بُعد عشرة كيلومترات من هنا. (الجمع بعد الرقم)
~~~` },
            { lvl: 'تحدي', t: R`**Write a lost dog notice.** ضاع كلبك. اكتب إعلانًا من ٣٠ إلى ٤٠ كلمة: الحجم واللون، وعلامة مميزة، وأين ومتى، ورقم هاتف.`,
              done: R`٣٠ إلى ٤٠ كلمة، وفيه صفتان مرتّبتان قبل اسم مرة على الأقل`,
              sol: R`**نموذج (٣٤ كلمة):**

~~~en LOST DOG (٣٤ كلمة)
We lost our dog on Monday evening near the park. || ضاع كلبنا مساء الاثنين قرب الحديقة.
Max is a small brown dog with long white ears. He's friendly but a bit shy. || ماكس كلب بنّي صغير بأذنين بيضاوين طويلتين. ودود لكنه خجول قليلًا.
Please call Sara on 07700 900382. Thank you! || من فضلك اتصل بسارة على 07700 900382. شكرًا!
~~~

**لماذا هكذا:** [[a small brown dog]] (حجم ثم لون)، و [[with long white ears]] هي العلامة المميزة. بدونها هناك مئة كلب بنّي صغير.

| راجع نفسك | |
|---|---|
| هل يستطيع غريب أن يعرفه من الوصف؟ | يجب أن تذكر علامة لا توجد عند كل الكلاب |
| أين ومتى؟ | [[on Monday evening near the park]] |` },
          ],
          ref: [
            { t: "Cambridge Grammar: Adjectives, order", url: "https://dictionary.cambridge.org/grammar/british-grammar/adjectives-order" },
            { t: "Cambridge Grammar: Measurements", url: "https://dictionary.cambridge.org/grammar/british-grammar/measurements" },
            { t: "Functions and Notions Level 1 (Waystage): dimensions, size and length (foot, inch, mile, kilometre)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/functions-notions-level-1.pdf" },
            { t: "BBC Learning English (video): How to describe people", url: "https://www.youtube.com/watch?v=9OzIMC6XCiE" },
          ],
        },
        {
          cmd: "I live here, but I'm staying there",
          title: "المضارع البسيط والمستمر، وأفعال الحالة",
          pre: ["ena1/I'm cooking dinner", "ena1/She starts work at nine"],
          desc: R`الفرق بين حياتك العادية وما يحدث في هذه الفترة: [[I live in Giza, but I'm staying with my sister this month]]. تعلّمت الزمنين في A1، وهنا تختار بينهما في جملة واحدة، وتستعمل البسيط لوصف الأنظمة وخطوات العمل، وتعرف أفعال حالة جديدة لا تأتي في المستمر ([[seem, belong, own, mean]])، وأفعالًا لها معنيان ([[think, look]])، و [[always]] مع المستمر للشكوى.`,
          teach: R`## الموقف

صديق قديم يتصل بك: «أين تسكن الآن؟». جوابك الثابت شيء، وما يحدث هذا الشهر شيء آخر: بيتك يُطلى، وأنت تقيم عند أختك. في العربية قد نقول «أسكن» للحالتين. الإنجليزية تحتاج إلى زمنين.

## استمع: مكالمة بعد سنة

~~~en Hany=m Ruth=f
Ruth: Hany! Where are you these days? || هاني! أين أنت هذه الأيام؟
Hany: I still live in Giza, but this month I'm staying with my sister. || ما زلت أسكن في الجيزة، لكني هذا الشهر أقيم عند أختي.
Ruth: Oh, why? || لماذا؟
Hany: We're painting the flat. It smells terrible! || نطلي الشقة. رائحتها سيئة جدًّا!
Ruth: And are you working at the moment? || وهل تعمل حاليًّا؟
Hany: Yes. I normally work in an office, but this week I'm working from home. || نعم. أعمل عادةً في مكتب، لكني هذا الأسبوع أعمل من البيت.
Ruth: With your sister's three children? || مع أطفال أختك الثلاثة؟
Hany: Exactly. They're shouting all the time! || بالضبط. إنهم يصرخون طوال الوقت!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Hany ___ in Giza. || يسكن هاني في الجيزة.
- lives *
- is living
- is staying
> هذا بيته الثابت، فالفعل بسيط: [[I still live in Giza]]. الإقامة عند أخته مؤقتة: [[I'm staying with my sister]].
? This week Hany ___ from home. || هذا الأسبوع يعمل هاني من البيت.
- works
- is working *
- work
> [[this week]] فترة محدودة، فالفعل مستمر. وعمله العادي في مكتب: [[I normally work in an office]].
~~~

## استمع: لمن هذا الكلب؟

~~~en Officer=m Woman=f
Officer: Excuse me, does this dog belong to you? || عفوًا، هل هذا الكلب لكِ؟
Woman: No, I don't own a dog. || لا، لا أملك كلبًا.
Officer: But he's following you! || لكنه يمشي خلفك!
Woman: I know! He seems hungry. || أعرف! يبدو جائعًا.
Officer: What are you eating? || ماذا تأكلين؟
Woman: A chicken sandwich… Oh. Now I understand. || شطيرة دجاج… آه. الآن فهمت.
~~~

عُدّ الأفعال: [[belong, own, know, seem, understand]] كلها بسيطة. و [[following, eating]] فقط في المستمر. لماذا؟ القاعدة ٣.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The dog ___ hungry. || يبدو الكلب جائعًا.
- seems *
- is seeming
- seem
> [[seem]] فعل حالة، لا يأتي في المستمر حتى لو كان الكلام عن الآن.
? The dog ___ the woman. || الكلب يمشي خلف المرأة.
- follows
- is following *
- following
> المشي خلفها حركة تحدث الآن: [[He's following you]].
~~~

## الكلمات

~~~words العادي والمؤقت
seem | يبدو | You seem happy today. | تبدو سعيدًا اليوم.
appear | يظهر؛ يبدو | A cat appeared at the door. | ظهرت قطة عند الباب.
belong | يخصّ، يكون ملكًا لـ (belong to) | This bag belongs to my father. | هذه الحقيبة لأبي.
own | يملك | They own two shops. | يملكون متجرين.
normally | عادةً | I normally get up at six. | أستيقظ عادةً في السادسة.
normal | عادي، طبيعي | It's normal to be tired after work. | من الطبيعي أن تكون متعبًا بعد العمل.
mostly | في الغالب | I mostly work with numbers. | أعمل في الغالب بالأرقام.
all the time | طوال الوقت | My phone rings all the time. | يرنّ هاتفي طوال الوقت.
grow up, grew up | يكبر، ينشأ | I grew up in a small village. | نشأتُ في قرية صغيرة.
a stay, stays | إقامة | Enjoy your stay in Cairo! | استمتع بإقامتك في القاهرة!
everyday | يومي، عادي | These are my everyday shoes. | هذا حذائي الذي ألبسه كل يوم.
a background, backgrounds | خلفية (في صورة)؛ أصل الشخص ونشأته | There's a river in the background. | في الخلفية نهر.
~~~

[[everyday]] كلمة واحدة = صفة قبل اسم: [[everyday life]]. و [[every day]] كلمتان = كل يوم: [[I walk every day]].

~~~fill Complete the sentences. (أكمل الجمل)
This phone [belongs] to my brother. || هذا الهاتف لأخي.
I [grew up] in Aswan, but now I live in Cairo. || نشأتُ في أسوان، لكني أسكن الآن في القاهرة.
I [normally/usually/always] walk to work, but today it's raining. || أذهب إلى العمل ماشيًا عادةً، لكنها تمطر اليوم.
We wear [everyday/normal] clothes at the office. || نلبس ملابس عادية في المكتب.
~~~

## القاعدة ١: ثابت أم مؤقت؟

الزمنان من A1 (درس [[I'm cooking dinner]]). المطلوب الآن أن تختار بينهما بسرعة، وكثيرًا في الجملة نفسها:

| | المضارع البسيط | المضارع المستمر |
|---|---|---|
| الفكرة | العادة، الثابت، الحقائق | الآن، أو **هذه الفترة** فقط |
| السكن | [[I live in Giza.]] | [[I'm staying with my sister.]] |
| العمل | [[I work in an office.]] | [[I'm working from home this week.]] |
| كلمات تدلّ عليه | [[normally, usually, always, every day]] | [[now, at the moment, this week, these days]] |

~~~en
f: I normally drive to work, but this week I'm taking the bus. || أذهب إلى العمل بالسيارة عادةً، لكني هذا الأسبوع أركب الحافلة.
m: What are you doing these days? || ماذا تفعل هذه الأيام؟
f: I'm learning to swim, and I'm looking for a new flat. || أتعلّم السباحة، وأبحث عن شقة جديدة.
~~~

**المستمر للفترة، لا للحظة فقط:** [[I'm reading a great book]] تقولها وأنت تتعشى والكتاب في البيت. أنت في منتصفه هذه الأيام. **والسؤال الحاسم:** لو سُئلت السؤال نفسه بعد سنة، هل يبقى الجواب كما هو؟ نعم ← بسيط. ربما لا ← مستمر.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? She ___ in a hospital, but today she's at home. || تعمل في مستشفى، لكنها اليوم في البيت.
- works *
- is working
- working
> عملها الثابت، فالبسيط. ([[today she's at home]] هو المؤقت.)
? Be quiet! The baby ___. || اهدأ! الطفل نائم.
- sleeps
- is sleeping *
- sleep
> يحدث الآن: [[is sleeping]].
? ___ these days? I'm learning Spanish. || ماذا تفعل هذه الأيام؟ أتعلّم الإسبانية.
- What do you do
- What are you doing *
- What you are doing
> [[these days]] = هذه الفترة، فالسؤال مستمر. و [[What do you do?]] سؤال آخر: ما عملك؟
~~~

## القاعدة ٢: البسيط للحقائق والأنظمة والخطوات

المضارع البسيط لا يصف العادات فقط. يصف أيضًا **كيف يعمل شيء**: نظام، أو آلة، أو خطوات تتكرر كل مرة بالطريقة نفسها.

~~~en
m: Water boils at a hundred degrees. || يغلي الماء عند مئة درجة. (حقيقة)
f: The bus leaves every ten minutes. || تغادر الحافلة كل عشر دقائق. (نظام)
m: You put your card in, the machine checks it, and the door opens. || تُدخل بطاقتك، فتفحصها الآلة، ويُفتح الباب. (خطوات)
~~~

| النوع | مثال |
|---|---|
| حقيقة علمية | [[The sun rises in the east.]] |
| نظام أو جدول | [[The shop opens at nine and closes at ten.]] |
| خطوات عمل | [[First you choose a size, then you pay.]] |

وقارن: [[Water boils at a hundred degrees]] حقيقة دائمة، و [[The water is boiling. Do you want tea?]] شيء يحدث الآن في المطبخ.

~~~order Put the words in order. (رتّب الكلمات)
The / shop / opens / at / nine. || يفتح المتجر في التاسعة.
The / machine / checks / your / card. || تفحص الآلة بطاقتك.
The / bus / leaves / every / ten / minutes. || تغادر الحافلة كل عشر دقائق.
~~~

## القاعدة ٣: أفعال الحالة: أفعال جديدة

في A1 تعلّمت أن [[like, want, need, know, understand]] لا تأتي في المستمر. هذه أفعال حالة أخرى من هذا الدرس، وكلها تصف **حالة** أو علاقة، لا حركة تبدأ وتنتهي:

| النوع | الأفعال | صحيح | خطأ |
|---|---|---|---|
| الملكية | [[own, belong]] | [[It belongs to me.]] | [[It's belonging to me.]] |
| المظهر | [[seem, appear]] (بمعنى يبدو) | [[He seems tired.]] | [[He's seeming tired.]] |
| المعنى | [[mean]] | [[What does this word mean?]] | [[What is this word meaning?]] |
| الحواس | [[smell, taste, sound]] | [[This soup tastes wonderful!]] | [[This soup is tasting…]] |

~~~en
m: I don't remember her name. || لا أتذكر اسمها.
f: Your idea sounds great. || فكرتك تبدو رائعة.
m: Who owns this car? || من يملك هذه السيارة؟
~~~

**انتبه:** [[appear]] بمعنى «يظهر فجأة» حركة: [[A cat appeared at the door]] (ماضٍ عادي). وبمعنى «يبدو» حالة: [[She appears happy]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This bag ___ to me. || هذه الحقيبة لي.
- belongs *
- is belonging
- is belong
> [[belong]] حالة، فلا [[ing]]. و [[is belong]] خطأ مشهور: لا [[is]] قبل الفعل البسيط.
? What ___? || ماذا تعني هذه الكلمة؟
- is this word meaning
- does this word mean *
- this word means
> [[mean]] حالة، والسؤال بـ [[does]].
? You ___ sad. What's wrong? || تبدو حزينًا. ما الأمر؟
- seem *
- are seeming
- seeming
> [[seem]] حالة.
~~~

## القاعدة ٤: أفعال لها وجهان

بعض الأفعال لها معنى حالة (بسيط) ومعنى حركة (مستمر). [[have]] رأيتها في A1. أضف:

| الفعل | حالة ← بسيط | حركة ← مستمر |
|---|---|---|
| [[think]] | [[I think it's good.]] رأيي | [[I'm thinking about it.]] أفكّر فيه الآن |
| [[look]] | [[You look tired.]] تبدو | [[I'm looking at you.]] أنظر |
| [[taste]] | [[It tastes sweet.]] طعمه | [[He's tasting the soup.]] يتذوّق |

**اختبار سريع:** هل يمكن أن تقول «أفعل هذا الآن بإرادتي وسأتوقف بعد قليل»؟ إذن هي حركة وتأخذ [[ing]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I ___ it's a good idea. || أرى أنها فكرة جيدة.
- think *
- am thinking
- thinking
> هنا [[think]] = رأيي، حالة.
? Don't talk to me. I ___ about my exam. || لا تكلّمني. أفكّر في امتحاني.
- think
- am thinking *
- thinks
> هنا [[think about]] = عملية تفكير الآن، حركة.
? Why ___ at me like that? || لماذا تنظر إليّ هكذا الآن؟
- do you look
- are you looking *
- you are looking
> [[look at]] = تنظر، حركة الآن.
~~~

## القاعدة ٥: always مع المستمر للضيق

[[He always loses his keys]] معلومة. [[He's always losing his keys!]] المعلومة نفسها، لكن المتكلم **متضايق منها**.

~~~en
f: You're always looking at your phone! || أنت تنظر إلى هاتفك طوال الوقت!
m: My neighbours are always shouting. || جيراني يصرخون دائمًا.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
My brother is always (take) [taking] my pens! || أخي يأخذ أقلامي دائمًا!
You're always (talk) [talking] in class! || أنت تتكلم في الفصل دائمًا!
They (always / shout) [are always shouting/'re always shouting]. I can't sleep! || يصرخون دائمًا. لا أستطيع النوم!
~~~

## مقارنة بالعربية

- الفعل المضارع العربي يقول الأمرين: «**أعمل** في بنك» و «**أعمل** الآن». الإنجليزية تفصل بينهما: [[I work]] و [[I'm working]].
- «أعرف» و «أفهم» في العربية تُقالان عن الآن أيضًا، فتدفعانك إلى [[I'm knowing]]. لكنهما فعلا حالة، فيأتيان في البسيط: [[I know, I understand]].
- «أسكن» تتبع المدة: البيت الثابت [[I live in Giza]]، والإقامة المؤقتة [[I'm staying with my sister]].
- «هذه الحقيبة **لي**» ← [[This bag belongs to me]] أو [[It's mine]] (الدرس ١.٥).
- «**يبدو** متعبًا» ← [[He seems tired]] أو [[He looks tired]].

## النطق

- **[[own]]** /əʊn/: «أون» بمدّ، مثل [[phone]] بلا f. و [[own]] غير [[on]] /ɒn/.
- **[[belongs]]** /bɪˈlɒŋz/: النبرة على [[long]]، وآخرها z.
- **[[normally]]** /ˈnɔːməli/: الـ r لا تُسمع: «نومَلي».
- **[[seem]]** /siːm/: مدّ الـ [[ee]]، وإلا صارت مثل [[Sim]] (شريحة الهاتف).
- [[I'm]] في المستمر خفيفة: [[I'm working]] = «آيم وِهْكِنْ». إن ضاعت صارت [[I working]]، وهذا خطأ.

## قل بصوتك

~~~speak
I normally work in an office, but today I'm working from home. || أعمل عادةً في مكتب، لكني اليوم أعمل من البيت.
Where are you staying? || أين تقيم؟
This umbrella doesn't belong to me. || هذه المظلة ليست لي.
You seem tired. What's the matter? || تبدو متعبًا. ما الأمر؟
The shop opens at nine and closes at ten. || يفتح المتجر في التاسعة ويُغلق في العاشرة.
~~~

## إملاء

~~~dictate
m: I live in Cairo, but I'm staying in Luxor this week.
f: Does this car belong to you?
She normally takes the train, but today she's driving.
m: I don't understand what he wants.
f: They're always shouting. I can't sleep!
~~~

## استمع وأجب

~~~hear
f: Is Adam at work? || هل آدم في العمل؟
m: No, he usually works on Mondays, but he's looking after his son today. || لا، يعمل عادةً أيام الاثنين، لكنه يعتني بابنه اليوم.
? What is Adam doing today? || ماذا يفعل آدم اليوم؟
- looking after his son * || يعتني بابنه
- working || يعمل
- visiting his father || يزور أباه

m: Do you own this flat? || هل تملكين هذه الشقة؟
f: No, I don't. It belongs to my uncle. I'm just living here this year. || لا. إنها لعمّي. أسكن هنا هذه السنة فقط.
? Whose flat is it? || لمن الشقة؟
- the woman's || للمرأة
- her uncle's * || لعمّها
- the man's || للرجل

f: I don't normally drink coffee, but I'm drinking a lot this week. I've got an exam on Friday! || لا أشرب القهوة عادةً، لكني أشرب الكثير هذا الأسبوع. عندي امتحان يوم الجمعة!
? Why is she drinking coffee? || لماذا تشرب القهوة؟
- She always drinks it. || تشربها دائمًا.
- She can't sleep. || لا تستطيع النوم.
- She's studying for an exam. * || تدرس لامتحان.
~~~

## من الحياة الحقيقية

~~~yt xFsYrTIndhI Present Simple and Present Continuous (BBC 6 Minute Grammar)
- **قبل المشاهدة:** اكتب جملة عن عملك أو دراستك العادية، وجملة عن هذا الأسبوع بالذات.
- **أثناء المشاهدة:** اكتب كلمتين للزمن تأتيان مع البسيط، وكلمتين مع المستمر.
- **بعد المشاهدة:** راجع آخر رسالة إنجليزية كتبتها: هل فيها [[I'm wanting]] أو [[I'm knowing]]؟
~~~`,
          deep: {
            why: R`الزمنان من أول بنود قواعد المستوى («present simple or present continuous»، و «verbs not used in the continuous form»)، والخطأ فيهما من أكثر ما يظهر في كلام العرب، لأن العربية لا تفرّق بينهما في شكل الفعل.`,
            how: R`سؤالان بالترتيب: (١) هل الفعل حالة مثل [[know]] و [[belong]] و [[seem]]؟ إذن بسيط. (٢) ليس حالة؟ عادة أو حقيقة أو نظام ← بسيط، وهذه الفترة أو الآن ← مستمر.`,
            when: R`حين تحكي لصديق قديم عن حياتك، أو تشرح لماذا وضعك مختلف هذا الأسبوع، أو تجيب عن [[What are you doing these days?]]، أو تشرح كيف تعمل آلة أو خدمة.`,
            mistakes: R`- [[I'm knowing him]]: الصواب [[I know him]].
- [[I live with my sister this month]] (مؤقت): الصواب [[I'm staying with my sister this month]].
- [[This is belong to me]]: الصواب [[This belongs to me]].
- [[She is work in a bank]]: الصواب [[She works in a bank]].
- [[What is this word meaning?]]: الصواب [[What does this word mean?]]`
          },
          try: R`قل جملة واحدة فيها الزمنان عن حياتك: [[I normally … , but this week I'm …]] وكرّرها بصوت عالٍ ٣ مرات بثلاثة أشياء مختلفة.`,
          practice: [
            { lvl: 'سريع', t: R`**Put the verbs in the correct form.** ضع الفعل في الشكل الصحيح: (١) [[I (not / understand) this word.]] (٢) [[Be quiet! The baby (sleep).]] (٣) [[She (work) in a hospital, but today she (stay) at home.]] (٤) [[This coat (belong) to Sara.]]`,
              done: R`٥ أفعال صحيحة، مع سبب كل واحد`,
              sol: R`~~~en
I don't understand this word. || (١) لا أفهم هذه الكلمة. (فعل حالة: بسيط)
Be quiet! The baby is sleeping. || (٢) اهدأ! الطفل نائم. (الآن)
She works in a hospital, but today she's staying at home. || (٣) تعمل في مستشفى، لكنها اليوم تبقى في البيت. (عادة ثم مؤقت)
This coat belongs to Sara. || (٤) هذا المعطف لسارة. (ملكية: بسيط)
~~~` },
            { lvl: 'سريع', t: R`**Sort the verbs.** قسّم الأفعال إلى مجموعتين: يأتي في المستمر، ولا يأتي: [[want, run, know, cook, need, seem, wait, belong, write, own]]`,
              done: R`٤ في المجموعة الأولى و ٦ في الثانية`,
              sol: R`| يأتي في المستمر (حركة) | لا يأتي (حالة) |
|---|---|
| [[run, cook, wait, write]] | [[want, know, need, seem, belong, own]] |

~~~en
I'm waiting for a bus. || أنتظر الحافلة. (حركة لها بداية ونهاية)
I need a bus! || أحتاج إلى حافلة! (حالة)
~~~

**«أنتظر» و «أريد» تبدوان متشابهتين في العربية،** لكن [[wait]] حركة و [[want]] حالة في الإنجليزية. الحفظ هنا بالفعل نفسه، لا بإحساسك العربي.` },
            { lvl: 'تطبيق', t: R`**Complete with the present continuous.** أكمل بالمضارع المستمر من الكلمات بين القوسين: (١) [[I normally have lunch at work, but today… (have lunch / with my mother)]] (٢) [[My brother usually gets up early, but this week… (sleep / until ten)]] (٣) [[We always go to the beach in summer, but this year… (stay / at home)]] (٤) [[She doesn't normally wear glasses, but today… (wear / them)]]`,
              done: R`٤ جمل، والنصف الثاني فيه [[am / is / are + ing]] بالفاعل الصحيح`,
              sol: R`~~~en
I normally have lunch at work, but today I'm having lunch with my mother. || (١) أتغدّى عادةً في العمل، لكني اليوم أتغدّى مع أمي.
My brother usually gets up early, but this week he's sleeping until ten. || (٢) يستيقظ أخي مبكرًا عادةً، لكنه هذا الأسبوع ينام حتى العاشرة.
We always go to the beach in summer, but this year we're staying at home. || (٣) نذهب إلى الشاطئ في الصيف دائمًا، لكننا هذه السنة نبقى في البيت.
She doesn't normally wear glasses, but today she's wearing them. || (٤) لا تلبس النظارة عادةً، لكنها اليوم تلبسها.
~~~

**انتبه للفاعل:** [[my brother]] ← [[he's]]، و [[we]] ← [[we're]]. وفي (١) [[having lunch]] صحيحة رغم أن [[have]] فعل حالة: هنا معناها «يأكل»، كما في A1.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes.** صحّح: (١) [[I'm wanting a glass of water.]] (٢) [[He works on his phone at the moment.]] (٣) [[This book is belong to me.]] (٤) [[You are seeming sad.]] (٥) [[What do you do now? I'm cooking.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
I want a glass of water. || (١) أريد كوب ماء. (want حالة)
He's working on his phone at the moment. || (٢) يعمل على هاتفه الآن. (at the moment)
This book belongs to me. || (٣) هذا الكتاب لي. (لا is قبل belong)
You seem sad. || (٤) تبدو حزينًا. (seem حالة)
f: What are you doing now? || (٥) ماذا تفعل الآن؟ (السؤال بزمن الجواب)
m: I'm cooking. || أطبخ.
~~~` },
            { lvl: 'تطبيق', t: R`**Read and answer.** اقرأ رسالة ماجد وأجب: ما عادته، وما المؤقت؟`,
              done: R`٣ إجابات صحيحة`,
              sol: R`~~~read A message from Maged
Hi Ben! I'm writing this on a train. || مرحبًا بن! أكتب لك هذه الرسالة في القطار.
You know I teach maths in Tanta. Well, this month I'm teaching in Aswan! || تعرف أنني أدرّس الرياضيات في طنطا. هذا الشهر أدرّس في أسوان!
I'm staying in a small hotel near the river, and I'm learning to cook fish. || أقيم في فندق صغير قرب النهر، وأتعلّم طبخ السمك.
I miss my cat. My neighbour is looking after her. || أشتاق إلى قطتي. جارتي تعتني بها.
? Where does Maged normally work? || أين يعمل ماجد عادةً؟
- in Tanta * || في طنطا
- in Aswan || في أسوان
- on a train || في قطار
? Where is he living this month? || أين يسكن هذا الشهر؟
- in his own flat || في شقته
- with his neighbour || عند جارته
- in a hotel * || في فندق
? Who has the cat now? || مع من القطة الآن؟
- Maged || ماجد
- Ben || بن
- a neighbour * || جارة
~~~

**الكلمة التي تحل السؤال الأول:** [[normally]] في السؤال ← ابحث عن **البسيط** في النص: [[I teach maths in Tanta]]. و [[this month]] ← ابحث عن المستمر.` },
            { lvl: 'تحدي', t: R`**My normal life and my life now.** سجّل نفسك دقيقة: ٤ جمل عن حياتك العادية، و ٤ عن هذه الفترة، وجملة شكوى بـ [[always + ing]].`,
              done: R`٩ جمل، والزمنان غير مختلطين، ولا فعل حالة في المستمر`,
              sol: R`**نموذج:**

~~~en العادي
f: I live in Mansoura, and I work in a school. || أسكن في المنصورة، وأعمل في مدرسة.
f: I normally get up at six and walk to work. || أستيقظ عادةً في السادسة وأذهب إلى العمل ماشية.
f: I have two brothers. I see them every Friday. || لي أخوان. أراهما كل جمعة.
f: I don't like cold weather. || لا أحب الطقس البارد.
~~~

~~~en هذه الفترة
f: But this month I'm studying for an exam. || لكني هذا الشهر أدرس لامتحان.
f: I'm sleeping five hours a night, and I'm drinking a lot of tea. || أنام خمس ساعات في الليلة، وأشرب الكثير من الشاي.
f: My mother is cooking for me. || أمي تطبخ لي.
f: I'm not going out with my friends these days. || لا أخرج مع صديقاتي هذه الأيام.
~~~

~~~en الشكوى
f: And my little brother is always taking my pens! || وأخي الصغير يأخذ أقلامي دائمًا!
~~~

| راجع تسجيلك | |
|---|---|
| [[have]] (بمعنى «لديّ»)، [[like, know, want]] | هل كلها بسيطة؟ |
| [[this month, these days]] | هل بجانبها [[ing]]؟ |
| [[am / is / are]] | هل تُسمع قبل كل [[ing]]؟ |` },
          ],
          ref: [
            { t: "Cambridge Grammar: Present simple or present continuous?", url: "https://dictionary.cambridge.org/grammar/british-grammar/present-simple-or-present-continuous" },
            { t: "Cambridge Grammar: Present simple (I work)", url: "https://dictionary.cambridge.org/grammar/british-grammar/present-simple-i-work" },
            { t: "A2 Key handbook: language specifications, present tenses", url: "https://www.cambridgeenglish.org/Images/504505-a2-key-handbook-2020.pdf" },
            { t: "BBC Learning English (video): Present Simple and Present Continuous", url: "https://www.youtube.com/watch?v=xFsYrTIndhI" },
          ],
        },
        {
          cmd: "I'm bored! It's boring!",
          title: "صفات ed و ing: المشاعر",
          pre: ["ena1/I think it's boring", "ena1/I'm tired and hungry", "ena2/What is she like?"],
          desc: R`في A1 تعلّمت أن [[I'm bored]] تعني «أشعر بالملل» وأن [[I'm boring]] تعني «أنا شخص ممل». هنا تكمل القاعدة بأزواج جديدة ([[surprised / surprising]] و [[frightened / frightening]])، وثلاث صفات شاذة ([[scared / scary]])، وحرف الجر بعد كل شعور ([[scared of]] و [[nervous about]])، وكلمات الدرجة ([[a bit, quite, rather, really, almost]])، وكيف تسأل عن مشاعر غيرك وتعبّر عن الرضا والضيق والخوف.`,
          teach: R`## الموقف

أنت في السينما مع صديق، والفيلم طويل وبطيء. ثم تأتي بداية عمل جديد، وأنت متوتر وتخاف من المدير. ستحتاج إلى أن تقول ما تشعر به، وما سببه، وبأي درجة. حروف قليلة في آخر الصفة ([[ed]] أو [[ing]]) تفرّق بين شكوى وإهانة لنفسك.

## استمع: في السينما

~~~en Lina=f Jack=m
Jack: Are you OK? You look bored. || هل أنتِ بخير؟ يبدو عليكِ الملل.
Lina: I am! This film is so boring. || نعم! هذا الفيلم ممل جدًّا.
Jack: Really? I think it's quite interesting. || حقًّا؟ أراه ممتعًا إلى حدّ ما.
Lina: They're just talking! I want something exciting. || إنهم يتكلمون فقط! أريد شيئًا مثيرًا.
Jack: Wait. The scary part is coming. || انتظري. الجزء المخيف قادم.
Lina: I'm not scared of films. || لا أخاف من الأفلام.
Jack: Then why are you holding my arm? || إذن لماذا تمسكين ذراعي؟
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Lina thinks the film is ___. || ترى لينا أن الفيلم ممل.
- bored
- boring *
- exciting
> الفيلم سبب الملل، فهو [[boring]]. ولينا هي التي تشعر به، فهي [[bored]].
? Lina says she isn't ___, but she's holding Jack's arm. || تقول لينا إنها لا تخاف، لكنها تمسك ذراع جاك.
- scared *
- scary
- interesting
> الشخص الذي يشعر بالخوف [[scared]]، والجزء الذي يسبّبه [[scary]].
~~~

## استمع: أول يوم عمل

~~~en Mum=f Sami=m
Mum: How was your first day? Were you nervous? || كيف كان يومك الأول؟ هل كنت متوترًا؟
Sami: Very nervous! I was frightened of the manager. || متوتر جدًّا! كنت خائفًا من المدير.
Mum: And was he really so frightening? || وهل كان مخيفًا حقًّا إلى هذا الحد؟
Sami: No! He was lovely. I was really surprised. || لا! كان لطيفًا. فوجئت حقًّا.
Mum: I'm so pleased for you. || أنا مسرورة جدًّا من أجلك.
Sami: But I broke a cup, and then I was upset all morning. || لكني كسرت فنجانًا، ثم بقيت منزعجًا طوال الصباح.
Mum: Don't worry about a cup! || لا تقلق بسبب فنجان!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? On his first day, Sami was ___. || في يومه الأول كان سامي …
- nervous *
- pleased
- bored
> [[Were you nervous? Very nervous!]]
? The manager was ___. || كان المدير …
- frightening
- lovely *
- upset
> سامي ظنّه مخيفًا، لكن [[He was lovely. I was really surprised.]]
~~~

## الكلمات

~~~words المشاعر
surprised | متفاجئ | I was surprised to see him. | فوجئتُ برؤيته.
surprising | مفاجئ | The news was surprising. | كان الخبر مفاجئًا.
scared | خائف | Are you scared of dogs? | هل تخاف من الكلاب؟
scary | مخيف | It's a very scary film. | إنه فيلم مخيف جدًّا.
frightened | خائف، مذعور | The child was frightened of the noise. | كان الطفل خائفًا من الصوت.
amazed | مندهش جدًّا | I was amazed by the pyramids. | اندهشتُ كثيرًا من الأهرامات.
pleased | مسرور، راضٍ | She's pleased with her new job. | إنها راضية عن عملها الجديد.
nervous | متوتر، قلق | I'm always nervous before an exam. | أكون متوترة دائمًا قبل الامتحان.
upset | منزعج، حزين | He's upset because you forgot his birthday. | إنه منزعج لأنك نسيت عيد ميلاده.
mad | مجنون؛ وفي الأمريكية: غاضب | Are you mad? It's too cold to swim! | هل أنت مجنون؟ الجو بارد جدًّا على السباحة!
feelings | المشاعر | He doesn't talk about his feelings. | لا يتحدث عن مشاعره.
unhappy | غير سعيد، حزين | She was unhappy at her old school. | لم تكن سعيدة في مدرستها القديمة.
cry | يبكي | Babies cry when they're hungry. | يبكي الرُّضّع حين يجوعون.
disappointed | خائب الأمل، محبَط | I was disappointed with the film. | خاب أملي في الفيلم.
~~~

درجات الخوف والفرح: [[scared]] و [[frightened]] متقاربتان. و [[pleased]] أهدأ من [[happy]]، ومناسبة للعمل والرسائل: [[We are pleased to…]]

## القاعدة ١: ed الشعور، و ing سببه: أزواج جديدة

القاعدة من A1 (درس [[I think it's boring]]): الشيء الذي **يسبّب** الشعور ← [[ing]]، والشخص الذي **يشعر** به ← [[ed]]. وهذه أزواج جديدة عليها:

| السبب: [[ing]] | الشعور: [[ed]] |
|---|---|
| [[That's surprising.]] مفاجئ | [[I'm not surprised.]] لستُ متفاجئًا |
| [[Her story was amazing.]] مذهلة | [[Everybody was amazed.]] اندهش الجميع |
| [[The noise was frightening.]] مخيف | [[The child was frightened.]] خائف |
| [[It's a worrying email.]] مقلقة | [[My mother is worried.]] قلقة |
| [[The map is confusing.]] مربكة | [[I'm confused.]] مرتبك |

~~~en
m: The journey was long and tiring. We were very tired. || كانت الرحلة طويلة ومتعبة. كنا متعبين جدًّا.
f: I'm interested in art, but that museum was boring. || أنا مهتمة بالفن، لكن ذلك المتحف كان مملًّا.
m: The news was surprising, but I wasn't surprised. || كان الخبر مفاجئًا، لكني لم أتفاجأ.
~~~

**الشخص قد يأخذ الاثنتين:** [[My uncle is boring]] (كلامه ممل) و [[My uncle is bored]] (يشعر بالملل). فكّر: هل هو السبب أم هو الذي يشعر؟

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? We were ___ by the old city. || اندهشنا من المدينة القديمة.
- amazed *
- amazing
- amaze
> «نحن» الذين شعرنا، فالصفة [[amazed]].
? This map is very ___. I can't find the hotel. || هذه الخريطة مربكة جدًّا. لا أجد الفندق.
- confused
- confusing *
- confuse
> الخريطة سبب الارتباك، فهي [[confusing]]. وأنت [[confused]].
? My mother is very ___ about my brother. || أمي قلقة جدًّا على أخي.
- worrying
- worried *
- worry
> الأم هي التي تشعر بالقلق: [[worried]].
~~~

## القاعدة ٢: ثلاث صفات شاذة، وصفات بلا زوج

| الشعور | السبب الشائع |
|---|---|
| [[scared]] خائف | [[scary]] مخيف، لا [[scaring]] |
| [[pleased]] مسرور | [[pleasant]] لطيف ومريح (و [[pleasing]] موجودة لكنها نادرة في الكلام) |
| [[upset]] منزعج | [[upsetting]] مزعج، يسبّب الحزن |

و [[nervous]] و [[unhappy]] و [[afraid]] ليس لها زوج من هذا النوع: هي شعور فقط.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's a very ___ film. Don't watch it at night! || إنه فيلم مخيف جدًّا. لا تشاهده ليلًا!
- scaring
- scary *
- scared
> سبب الخوف [[scary]]، وهي شاذة: ليست [[scaring]].
? We had a very ___ evening with our new neighbours. || قضينا أمسية لطيفة جدًّا مع جيراننا الجدد.
- pleased
- pleasant *
- please
> الأمسية نفسها لطيفة: [[pleasant]]. ونحن [[pleased]].
~~~

## القاعدة ٣: حرف الجر بعد الشعور

| الصفة | الحرف | مثال |
|---|---|---|
| [[scared, frightened, afraid]] | [[of]] | [[I'm scared of spiders.]] |
| [[interested]] | [[in]] | [[She's interested in music.]] |
| [[pleased]] | [[with]] (بشيء أو شخص) | [[I'm pleased with my new phone.]] |
| [[excited, nervous, worried, upset]] | [[about]] | [[We're excited about the trip.]] |
| [[surprised, amazed]] | [[by]] أو [[at]] | [[I was surprised by the price.]] |

و [[bored]] تأتي بعدها [[with]] أو [[of]] في الكلام البريطاني: الاثنتان صحيحتان.

~~~en
f: Are you nervous about the interview? || هل أنت متوتر من المقابلة؟
m: A little. But I'm more worried about the bus! || قليلًا. لكني قلق أكثر بسبب الحافلة!
~~~

وبعد بعض هذه الصفات يأتي [[to]] + فعل: [[I'm surprised to see you.]] و [[Pleased to meet you.]] و [[I'm scared to go alone.]]

~~~fill Complete the sentences. (أكمل الجمل)
She's scared [of] flying. || تخاف من الطيران.
Are you excited [about] the party? || هل أنت متحمّس للحفلة؟
He's interested [in] old maps. || إنه مهتم بالخرائط القديمة.
We were surprised [by/at] his answer. || فاجأنا جوابه.
I'm very pleased [with/about] my exam results. || أنا راضٍ جدًّا عن نتائج امتحاني.
~~~

## القاعدة ٤: إلى أي درجة؟

من الأخفّ إلى الأقوى: [[a bit]] ← [[quite]] ← [[really]] / [[very]].

| الكلمة | مثال | ملاحظة |
|---|---|---|
| [[a bit]] | [[I'm a bit nervous.]] | غالبًا مع الشعور السلبي |
| [[quite]] | [[It's quite interesting.]] | جيد، لكن ليس جدًّا |
| [[rather]] | [[It's rather boring.]] | قريبة من [[quite]]، أكثر رسمية، وغالبًا مع السلبي |
| [[very / really]] | [[I was really upset.]] | جدًّا |
| [[almost]] | [[I almost cried.]] | «كدتُ…»: قبل الفعل |

**الصفات القوية:** [[amazing]] معناها أصلًا «رائع جدًّا»، فلا تقل [[very amazing]]. قل [[really amazing]]. ومع [[amazed]] أيضًا الأشيع [[really amazed]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The ending was ___ amazing! || كانت النهاية مذهلة حقًّا!
- very
- really *
- a bit
> [[amazing]] صفة قوية، فلا [[very]] ولا [[a bit]]. الطبيعي [[really amazing]].
? I ___ cried at the end of the film. || كدتُ أبكي في نهاية الفيلم.
- almost *
- quite
- very
> [[almost]] قبل الفعل تعني «كدتُ». ولم يحدث البكاء فعلًا.
? I'm ___ nervous, but I'm OK. || أنا متوتر قليلًا، لكني بخير.
- a bit *
- very much
- almost
> [[but I'm OK]] تعني أن الشعور خفيف: [[a bit]].
~~~

## القاعدة ٥: تسأل عن المشاعر وتعبّر عنها

| تريد أن… | تقول |
|---|---|
| تسأل عن الشعور | [[How do you feel?]] و [[What's the matter?]] و [[Are you worried about something?]] |
| تعبّر عن الرضا | [[I'm really pleased with it.]] و [[I love it!]] |
| تعبّر عن الضيق | [[I'm not happy about it.]] و [[I don't like it very much.]] |
| تعبّر عن القلق والخوف | [[I'm worried about my exam.]] و [[I'm scared of the dark.]] |
| تقول ما تحب وما تكره | [[I really like old films.]] و [[I hate waiting.]] |

~~~en
f: What's the matter? Why are you crying? || ما الأمر؟ لماذا تبكي؟
m: I'm not sad. I'm cutting onions! || لستُ حزينًا. أقطّع البصل!
f: How do you feel about your new school? || ما شعورك نحو مدرستك الجديدة؟
m: I really like it, but I'm a bit worried about the maths teacher. || أحبها كثيرًا، لكني قلق قليلًا من معلّم الرياضيات.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: What's the matter? B: ___ || ما الأمر؟
- Very well, thank you.
- I'm a bit upset. *
- It's the matter.
> [[What's the matter?]] تُقال لمن يبدو عليه الضيق، والجواب الطبيعي يذكر الشعور.
? I'm very ___ about my driving test tomorrow. || أنا قلق جدًّا من امتحان القيادة غدًا.
- worrying
- worried *
- scary
> الشعور بالقلق [[worried about]].
? I don't like it ___. || لا أحبه كثيرًا.
- very much *
- very
- much very
> النفي المهذّب [[I don't like it very much]]، و [[very much]] في آخر الجملة.
~~~

## مقارنة بالعربية

- «**مَلول/ضَجِر**» و «**ممل**» كلمتان مختلفتان عندنا، فأنت تعرف الفرق أصلًا. المشكلة في آخر الكلمة فقط: [[bored]] و [[boring]].
- «أنا **متعب**» قد تُلبس عليك: أنت [[tired]]، والعمل هو [[tiring]].
- «أخاف **من**» ← [[scared of]]، لا [[from]].
- «أنا **راضٍ عنك**» ← [[I'm pleased with you]]، لا [[from you]].

## النطق

نهاية [[ed]] في هذه الصفات تُنطق كما في الماضي تمامًا، بثلاثة أصوات:

| الصوت | الكلمات |
|---|---|
| /d/ | [[bored, scared, surprised, pleased, amazed, frightened]] |
| /ɪd/ بعد t و d | [[excited, interested, disappointed]] |
| /t/ | [[relaxed]] |

- **[[bored]]** /bɔːd/: مقطع واحد: «بورد»، لا «بوريد».
- **[[interested]]** /ˈɪntrəstɪd/: ثلاثة مقاطع، والـ e الأولى في الوسط تسقط: «إنترستِد».
- **[[scary]]** /ˈskeəri/ و **[[scared]]** /skeəd/: لا تضع «إ» في أولها: ليست «إسكيرد».
- **[[frightened]]** /ˈfraɪtənd/: الـ [[gh]] لا تُنطق.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The word "___" ends with the sound /ɪd/. || الكلمة التي تنتهي بصوت /ɪd/ هي…
- bored
- excited *
- scared
> /ɪd/ بعد t أو d فقط: [[excited]] فيها t قبل [[ed]].
? The word "bored" has ___ syllable(s). || كم مقطعًا في كلمة bored؟
- one *
- two
- three
> [[bored]] مقطع واحد. والخطأ الشائع «بوريد» بمقطعين.
~~~

## قل بصوتك

~~~speak
I'm bored because this lesson is boring. || أشعر بالملل لأن هذا الدرس ممل.
Are you scared of the dark? || هل تخاف من الظلام؟
I was really surprised by the news. || فاجأني الخبر حقًّا.
She's a bit upset about her exam. || إنها منزعجة قليلًا بسبب امتحانها.
I'm interested in old cars. || أنا مهتم بالسيارات القديمة.
~~~

## إملاء

~~~dictate
f: The film was boring, and we were bored.
m: My daughter is frightened of big dogs.
I'm quite nervous about my first day.
f: We were amazed by the old city.
m: Why is he upset? What happened?
~~~

## استمع وأجب

~~~hear
m: How was the match? || كيف كانت المباراة؟
f: The first half was boring, but the end was really exciting! || الشوط الأول كان مملًّا، لكن النهاية كانت مثيرة حقًّا!
? How did she feel at the end? || بماذا شعرت في النهاية؟
- excited * || بالحماس
- bored || بالملل
- upset || بالانزعاج

f: My son doesn't want to go to the party. He doesn't know anybody there. || ابني لا يريد الذهاب إلى الحفلة. لا يعرف أحدًا هناك.
? How does the boy feel? || بماذا يشعر الولد؟
- nervous * || بالتوتر
- pleased || بالسرور
- surprised || بالمفاجأة

m: I finished my book last night. I almost cried at the end! || أنهيت كتابي ليلة أمس. كدتُ أبكي في النهاية!
? What was the end of the book like? || كيف كانت نهاية الكتاب؟
- funny || مضحكة
- sad * || حزينة
- scary || مخيفة
~~~

## من الحياة الحقيقية

~~~yt PFlBiUa4B84 Grammar Challenge: -ed and -ing adjectives (BBC Learning English)
- **قبل المشاهدة:** اكتب ٣ أزواج من الدرس: [[bored / boring]] و… و…
- **أثناء المشاهدة:** حاول أن تجيب عن كل سؤال قبل أن تسمع الجواب.
- **بعد المشاهدة:** قل جملتين عن آخر فيلم شاهدته: [[It was …ing. I was …ed.]]
~~~`,
          deep: {
            why: R`صفات [[ed]] و [[ing]] بند صريح في قواعد المستوى، وكذلك كلمات الدرجة ([[very, really, quite, rather, almost]]). و «مشاعر المتكلم» سؤال ثابت في الاستماع: الجزء الثالث من LanguageCert Access يسأل عن «المشاعر والآراء والمواقف».`,
            how: R`قبل الصفة اسأل: من الذي يشعر؟ الذي يشعر ← [[ed]]. السبب ← [[ing]]. ثم اختر حرف الجر المناسب للشعور، ثم الدرجة: [[a bit]] أم [[really]].`,
            when: R`رأيك في فيلم أو كتاب، أو حين تطمئن على شخص، أو حين تحكي عن يومك: [[I was so tired!]] وفي الامتحان حين تُسأل [[How did you feel?]]`,
            mistakes: R`- [[I'm boring]] وأنت تقصد الملل: الصواب [[I'm bored]].
- [[I'm interesting in music]]: الصواب [[I'm interested in music]].
- [[I'm scared from dogs]]: الصواب [[I'm scared of dogs]].
- [[a scaring film]]: الصواب [[a scary film]].
- [[very amazing]]: الصواب [[really amazing]].`
          },
          try: R`تذكّر آخر ٣ أشياء شاهدتها أو قرأتها، وقل عن كل واحد جملتين: [[It was …ing. I was …ed.]]`,
          practice: [
            { lvl: 'سريع', t: R`**Choose the correct word.** اختر: (١) [[This book is (bored / boring).]] (٢) [[I'm (interested / interesting) in languages.]] (٣) [[What a (tired / tiring) day!]] (٤) [[We were (surprised / surprising) by the weather.]] (٥) [[That's a very (scared / scary) mask.]]`,
              done: R`٥ إجابات صحيحة`,
              sol: R`~~~en
This book is boring. || (١) هذا الكتاب ممل. (السبب)
I'm interested in languages. || (٢) أنا مهتم باللغات. (الذي يشعر)
What a tiring day! || (٣) يا له من يوم متعب! (السبب)
We were surprised by the weather. || (٤) فاجأنا الطقس. (الذي يشعر)
That's a very scary mask. || (٥) هذا القناع مخيف جدًّا. (السبب، وهي شاذة)
~~~` },
            { lvl: 'سريع', t: R`**Complete with of, in, about, with or by.** أكمل بحرف الجر: (١) [[She's scared … flying.]] (٢) [[Are you nervous … the interview?]] (٣) [[He's interested … old maps.]] (٤) [[I'm pleased … my new phone.]] (٥) [[We were amazed … the view.]]`,
              done: R`٥ حروف صحيحة`,
              sol: R`~~~en
She's scared of flying. || (١) تخاف من الطيران. (of لا from)
Are you nervous about the interview? || (٢) هل أنت متوتر من المقابلة؟ (about)
He's interested in old maps. || (٣) إنه مهتم بالخرائط القديمة. (in)
I'm pleased with my new phone. || (٤) أنا راضٍ عن هاتفي الجديد. (with)
We were amazed by the view. || (٥) اندهشنا من المنظر. (by)
~~~

**في (٥)** [[at]] صحيحة أيضًا: [[amazed at the view]].` },
            { lvl: 'تطبيق', t: R`**Complete with the -ed or -ing form.** أكمل بصيغة [[ed]] أو [[ing]] من الكلمة بين القوسين: (١) [[The journey was very (tire).]] (٢) [[I was (surprise) to see him there.]] (٣) [[It's a (worry) email from the bank.]] (٤) [[The children are (excite) about the holiday.]] (٥) [[The instructions are (confuse). I don't understand them.]]`,
              done: R`٥ صفات صحيحة بالإملاء الصحيح`,
              sol: R`~~~en
The journey was very tiring. || (١) كانت الرحلة متعبة جدًّا. (السبب)
I was surprised to see him there. || (٢) فوجئتُ برؤيته هناك. (الذي يشعر)
It's a worrying email from the bank. || (٣) إنها رسالة مقلقة من البنك. (السبب)
The children are excited about the holiday. || (٤) الأطفال متحمّسون للعطلة. (الذين يشعرون)
The instructions are confusing. I don't understand them. || (٥) التعليمات مربكة. لا أفهمها. (السبب)
~~~

**انتبه للإملاء:** [[tire]] ← [[tiring]] بحذف الـ e، و [[surprise]] ← [[surprised]] بـ d فقط.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes.** صحّح: (١) [[I'm boring, let's go out.]] (٢) [[The film was very amazed.]] (٣) [[He is frightened from cats.]] (٤) [[It was a tired journey.]] (٥) [[I was cried when I heard the news.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
I'm bored. Let's go out. || (١) أشعر بالملل. هيا نخرج. (الذي يشعر: ed)
The film was really amazing. || (٢) كان الفيلم مذهلًا حقًّا. (السبب: ing، وبلا very)
He's frightened of cats. || (٣) إنه يخاف من القطط. (of)
It was a tiring journey. || (٤) كانت رحلة متعبة. (السبب)
I cried when I heard the news. || (٥) بكيتُ حين سمعت الخبر. (cry فعل عادي، بلا was)
~~~` },
            { lvl: 'تطبيق', t: R`**Read and answer.** اقرأ التعليقات على فيلم، وأجب.`,
              done: R`٣ إجابات صحيحة`,
              sol: R`~~~read Film comments
Dina: I waited a year for this film, and it was so boring! I went home early. || دينا: انتظرت هذا الفيلم سنة، وكان مملًّا جدًّا! عدت إلى البيت مبكرًا.
Mark: My kids loved it, but the middle part is scary. My daughter cried. || مارك: أحبه أطفالي، لكن الجزء الأوسط مخيف. بكت ابنتي.
Yara: I don't normally like this kind of film, but the ending was amazing! || يارا: لا أحب هذا النوع من الأفلام عادةً، لكن النهاية كانت مذهلة!
? How did Dina feel? || بماذا شعرت دينا؟
- She was frightened. || كانت خائفة.
- She was excited. || كانت متحمّسة.
- She was disappointed. * || كانت محبطة.
? What does Mark say? || ماذا يقول مارك؟
- He didn't like it. || لم يعجبه.
- One part isn't good for small children. * || فيه جزء لا يناسب الأطفال الصغار.
- His children were bored. || شعر أطفاله بالملل.
? Who was surprised that the film was good? || من فوجئ بأن الفيلم جيد؟
- Dina || دينا
- Mark || مارك
- Yara * || يارا
~~~

**لم يكتب أحد شعوره بصفة [[ed]]،** وأغلب الأسئلة بها. هذا شكل الامتحان: الشعور مختبئ وراء حدث ([[went home early, cried]]).` },
            { lvl: 'تحدي', t: R`**Write about a special day.** اكتب ٦ أسطر عن يوم غير عادي في حياتك (أول يوم في المدرسة، سفر، حفل زفاف). في كل سطر شيء حدث وشعور. استعمل ٣ صفات [[ed]] و ٢ [[ing]] وكلمة درجة ([[a bit / really / almost]]).`,
              done: R`٦ أسطر، و ٣ صفات ed، و ٢ ing، وكلمة درجة`,
              sol: R`**نموذج:**

~~~en My first flight
m: Last year I flew for the first time. || في السنة الماضية ركبت الطائرة لأول مرة.
m: In the taxi I was excited, but at the airport I was worried. || في سيارة الأجرة كنت متحمّسًا، لكن في المطار كنت قلقًا.
m: The noise was a bit frightening, and I almost cried! || كان الصوت مخيفًا قليلًا، وكدتُ أبكي!
m: Then I looked out of the window, and I was amazed. || ثم نظرت من النافذة، فاندهشت.
m: The sea was so beautiful from the sky. || كان البحر جميلًا جدًّا من السماء.
m: After that the flight was boring, and I slept for two hours! || بعد ذلك صارت الرحلة مملّة، ونمت ساعتين!
~~~

| راجع نفسك | |
|---|---|
| هل صاحب كل [[ed]] شخص؟ | [[I was excited / worried / amazed]] |
| هل صاحب كل [[ing]] شيء؟ | [[the noise was frightening / the flight was boring]] |
| هل تغيّرت المشاعر خلال الحكاية؟ | متحمّس ← قلق ← مندهش ← ملل |` },
          ],
          ref: [
            { t: "British Council: Adjectives ending in -ed and -ing", url: "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/adjectives-ending-ed-ing" },
            { t: "Functions and Notions Level 1 (Waystage): emotions, expressing pleasure, displeasure, worry and fear", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/functions-notions-level-1.pdf" },
            { t: "LanguageCert ESOL Listening, Reading, Writing handbook: Access A2, Listening Part 3 (feelings and opinions)", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf" },
            { t: "BBC Learning English (video): Grammar Challenge, -ed and -ing adjectives", url: "https://www.youtube.com/watch?v=PFlBiUa4B84" },
          ],
        },
        {
          cmd: "Whose is this?",
          title: "الملكية: whose و mine و a friend of mine",
          pre: ["ena1/Is this your bag?", "ena1/This is my mother"],
          desc: R`تعرف لمن الشيء دون أن تكرّر اسمه: [[Whose is this? It's mine]]. تعلّمت في A1 [[mine]] و [[Sara's]]، وهنا تضيف الأشكال الثلاثة للضمير ([[my, mine, me]])، و [['s]] مع اسمين معًا و [[at the doctor's]]، و [[a friend of mine]] التي يخطئ فيها كثيرون. ومعها العائلة الكبيرة والحالة الاجتماعية: الأحفاد والتوأم، والمتزوّج والمطلّق.`,
          teach: R`## الموقف

بعد حفلة كبيرة: شاحن على الأريكة، وحقيبة على الكرسي، وثلاثة هواتف متشابهة. «لمن هذا؟» «ليس لي، إنه لها.» في العربية يكفي ضمير صغير: «لي، لها». وفي الإنجليزية لو كرّرت [[my phone, her phone, your phone]] صار الكلام ثقيلًا، فلها كلمات أقصر.

## استمع: بعد الحفلة

~~~en Nour=f Ben=m
Nour: Look at all these things! Whose is this jacket? || انظر إلى كل هذه الأشياء! لمن هذه السترة؟
Ben: It's not mine. Mine is black. || ليست لي. سترتي سوداء.
Nour: Maybe it's Omar's. Or is it yours, and you forgot? || ربما هي لعمر. أم أنها لك ونسيت؟
Ben: No, his is blue. Ask Lucy. I think it's hers. || لا، سترته زرقاء. اسألي لوسي. أظنها لها.
Nour: And whose phone is this? It's ringing! || ولمن هذا الهاتف؟ إنه يرنّ!
Ben: That's ours! I mean… it's my wife's. || هذا لنا! أقصد… إنه لزوجتي.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Ben's jacket is ___. || سترة بن …
- blue
- black *
- Omar's
> [[It's not mine. Mine is black.]] و [[mine]] هنا = سترتي.
? Ben thinks the jacket is ___. || يظن بن أن السترة …
- his
- hers *
- theirs
> [[Ask Lucy. I think it's hers.]] و [[hers]] = لها.
~~~

## استمع: صورة العائلة

~~~en Granny=f Sam=m
Sam: Who are all these people, Granny? || من كل هؤلاء الناس يا جدّتي؟
Granny: These are my children and my grandchildren. I've got nine grandchildren! || هؤلاء أولادي وأحفادي. عندي تسعة أحفاد!
Sam: Who are the two boys in red? || من الولدان اللذان يلبسان الأحمر؟
Granny: Your cousins, the twins. They're your uncle Karim's sons. || ابنا عمّك، التوأمان. إنهما ابنا عمّك كريم.
Sam: And the man with the beard? || والرجل ذو اللحية؟
Granny: He's an old friend of mine. We still have coffee every week. || إنه صديق قديم لي. ما زلنا نشرب القهوة معًا كل أسبوع.
Sam: And is this your wedding? || وهل هذا حفل زفافك؟
Granny: Yes. We got married in 1965. || نعم. تزوّجنا سنة ١٩٦٥.
Sam: What a lovely couple! || يا لكما من زوجين جميلين!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Granny has got nine ___. || لجدّة سام تسعة …
- children
- grandchildren *
- friends
> [[I've got nine grandchildren!]]: للجدّة تسعة أحفاد.
? The man with the beard is ___. || الرجل ذو اللحية …
- her husband
- a friend of hers *
- her son
> [[He's an old friend of mine]] تقولها الجدّة، وعنها نقول [[a friend of hers]].
~~~

## الكلمات

~~~words الملكية
whose | لِمَن؟ (للسؤال عن المالك) | Whose car is this? | لمن هذه السيارة؟
mine | مِلكي، لي | This seat is mine. | هذا المقعد لي.
yours | مِلكك، لك | Is this pen yours? | هل هذا القلم لك؟
his | مِلكه، له | My car is old, and his is new. | سيارتي قديمة، وسيارته جديدة.
hers | مِلكها، لها | That bag is hers. | تلك الحقيبة لها.
ours | مِلكنا، لنا | The house is ours now. | البيت لنا الآن.
theirs | مِلكهم، لهم | Our flat is small. Theirs is bigger. | شقتنا صغيرة. شقتهم أكبر.
~~~

~~~words العائلة الكبيرة
a grandchild, grandchildren | حفيد (ولد أو بنت) | She has three grandchildren. | لها ثلاثة أحفاد.
a grandson, grandsons | حفيد (ذكر) | My grandson is two. | حفيدي عمره سنتان.
a granddaughter, granddaughters | حفيدة | His granddaughter lives in Rome. | حفيدته تعيش في روما.
granny | جدّة (كلمة عائلية للتحبّب) | Granny makes the best soup. | جدّتي تطبخ أفضل حساء.
a twin, twins | توأم | My sister and I are twins. | أنا وأختي توأمان.
divorced | مطلَّق | My parents are divorced. | والداي مطلّقان.
get married, got married | يتزوّج | They got married last summer. | تزوّجا في الصيف الماضي.
a couple, couples | زوجان، شخصان مرتبطان | The couple next door are from Spain. | الزوجان اللذان يسكنان بجوارنا من إسبانيا.
a relationship, relationships | علاقة | I have a good relationship with my brother. | علاقتي بأخي جيدة.
~~~

[[Granny]] في الكلام داخل العائلة، و [[grandmother]] في الكلام العادي والرسمي.

## القاعدة ١: my أم mine؟ و whose

من A1 (درس [[Is this your bag?]]): **بعدها اسم ← [[my, your, her…]]. لا اسم بعدها ← [[mine, yours, hers…]].** و [[his]] لا تتغيّر. و [[Whose]] = لمن، أما [[Who's]] = [[Who is]] أو [[Who has]] (مثل [[Who's got my pen?]])، والنطق واحد /huːz/.

ثلاث ملاحظات جديدة:

- لا [[the]] قبلها: [[the mine]] خطأ.
- لا فاصلة عليا: [[your's]] و [[her's]] خطأ، حتى لو رأيتها على لافتات المحلات!
- الفعل يتبع الشيء: [[Mine is black]] (سترة [[jacket]]: مفرد)، و [[Mine are brown]] (حذاء [[shoes]]: جمع بالإنجليزية).

~~~en
m: My phone is broken. Can I use yours? || هاتفي معطّل. هل أستعمل هاتفك؟
f: Those aren't my shoes. Mine are brown. || ذلك ليس حذائي. حذائي بنّي.
m: Whose keys are these? || لمن هذه المفاتيح؟
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Is this ___ coat? || هل هذا معطفك؟
- your *
- yours
- you
> بعدها اسم ([[coat]])، فهي [[your]].
? No, ___ is red. || لا، معطفي أحمر.
- my
- mine *
- the mine
> لا اسم بعدها، فهي [[mine]]، ولا [[the]] قبلها.
? ___ keys are these? || لمن هذه المفاتيح؟
- Who's
- Whose *
- Who
> لا يمكن أن تصير [[Who is keys]]، فهي [[Whose]] (لمن).
~~~

## القاعدة ٢: ثلاثة أشكال للضمير

بعد الفعل أو حرف الجر يأتي شكل ثالث: ضمير المفعول [[me, you, him, her, us, them]].

| قبل الاسم | وحدها (ملكية) | بعد فعل أو حرف جر |
|---|---|---|
| [[my]] | [[mine]] | [[me]] |
| [[your]] | [[yours]] | [[you]] |
| [[his]] | [[his]] | [[him]] |
| [[her]] | [[hers]] | [[her]] |
| [[our]] | [[ours]] | [[us]] |
| [[their]] | [[theirs]] | [[them]] |

~~~en
f: This book is hers. Please give it to her. || هذا الكتاب لها. أعطه لها من فضلك.
m: It's our car, so come with us! || هذه سيارتنا، فتعالوا معنا!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This is Sara's pen. Please give it to ___. || هذا قلم سارة. أعطه لها من فضلك.
- her *
- hers
- she
> بعد حرف الجر [[to]] يأتي ضمير المفعول: [[her]].
? The children are in the garden. Can you see ___? || الأطفال في الحديقة. هل تراهم؟
- their
- theirs
- them *
> بعد الفعل [[see]] يأتي ضمير المفعول: [[them]].
? Your phone is better than ___. || هاتفك أفضل من هاتفي.
- my
- mine *
- me
> المقصود «هاتفي»، أي ملكية بلا اسم بعدها: [[mine]].
~~~

## القاعدة ٣: 's في حالات جديدة

القاعدة الأساسية من A1 (درس [[This is my mother]]): [[my sister's room]] و [[my sisters' room]] و [[the children's room]]. وهذه حالات جديدة:

| الحالة | القاعدة | مثال |
|---|---|---|
| شخصان يملكان شيئًا واحدًا | [['s]] على الاسم الأخير فقط | [[Ali and Mona's house]] |
| لا اسم بعدها | [['s]] وحدها تكفي | [[It's Omar's.]] = إنه لعمر |
| محل أو عيادة أو بيت شخص | [['s]] دون ذكر المكان | [[at the doctor's]]، [[at my uncle's]] |

~~~en
m: I'm at my sister's. || أنا عند أختي. (في بيتها)
f: I've got an appointment at the dentist's. || عندي موعد عند طبيب الأسنان.
m: My grandchildren's photos are on every wall! || صور أحفادي على كل جدار!
~~~

~~~fill Complete the sentences. (أكمل الجمل)
This is Ali and (Mona) [Mona's] house. || هذا بيت علي ومنى.
I can't come now. I'm at the (doctor) [doctor's]. || لا أستطيع المجيء الآن. أنا عند الطبيب.
The (children) [children's] toys are everywhere. || ألعاب الأطفال في كل مكان.
My two (sisters) [sisters'] room is upstairs. || غرفة أختيّ في الطابق العلوي.
~~~

## القاعدة ٤: a friend of mine

«صديق لي» (واحد من أصدقائي) ← [[a friend of mine]]. لا [[a friend of me]].

| خطأ | صواب | المعنى |
|---|---|---|
| [[a friend of me]] | [[a friend of mine]] | صديق من أصدقائي |
| [[a cousin of him]] | [[a cousin of his]] | ابن عمّ من أبناء عمّه |
| [[a teacher of us]] | [[a teacher of ours]] | معلّم من معلّمينا |

ومع الأسماء: [[a friend of Sara's]] و [[a friend of Sara]] صحيحتان كلتاهما.

~~~en
f: A friend of mine works in this hotel. || صديقة لي تعمل في هذا الفندق.
m: Is he a relative of yours? || هل هو من أقاربك؟
~~~

**الفرق:** [[my friend]] = صديقي المعروف في الكلام. [[a friend of mine]] = صديق من أصدقائي، تسمع عنه أول مرة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? He's a friend of ___. || إنه صديق لي.
- me
- my
- mine *
> بعد [[a friend of]] يأتي شكل الملكية الذي بلا اسم: [[mine]].
? Is she a cousin of ___? || هل هي ابنة عمّ لك؟
- you
- yours *
- your
> [[a cousin of yours]]، بالقاعدة نفسها.
~~~

## القاعدة ٥: الحالة الاجتماعية

| تريد أن تقول | بالإنجليزية |
|---|---|
| هي متزوّجة من أحمد | [[She's married to Ahmed.]] (حالة: [[be married]]) |
| تزوّجا في ٢٠٢٠ | [[They got married in 2020.]] (حدث: [[get married]]) |
| تزوّجته | [[She married him.]] (بلا حرف جر) |
| هما مطلّقان / تطلّقا | [[They're divorced.]] / [[They got divorced.]] |
| أنا أعزب | [[I'm single.]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? She's married ___ a doctor. || هي متزوّجة من طبيب.
- with
- to *
- from
> [[married to]]. و [[from]] ترجمة حرفية لـ «متزوّجة من»، و [[with]] خطأ شائع أيضًا.
? They ___ married last year. || تزوّجا في السنة الماضية.
- got *
- are
- were get
> حدث في الماضي: [[got married]]. و [[are married]] حالتهم الآن.
? My sister ___ an engineer. || تزوّجت أختي مهندسًا.
- married with
- married to
- married *
> الفعل [[married]] يأخذ المفعول مباشرة بلا حرف جر: [[She married an engineer]].
~~~

## مقارنة بالعربية

- «لي، لك، لها» ← [[mine, yours, hers]]. والسؤال «لمن هذا؟» ← [[Whose is this?]] في أول الجملة، لا [[This is for who?]].
- «صديق لي» ← [[a friend of mine]]، لا [[one my friend]].
- «تزوّجت **من** أحمد» ← [[She married Ahmed]] أو [[She got married to Ahmed]]، لا [[from]].
- «مطلّق» صفة مع [[be]]: [[He's divorced]]. و «تطلّقا» ← [[They got divorced]].

## النطق

- **[[hers]]** /hɜːz/ و **[[ours]]** /ˈaʊəz/ و **[[yours]]** /jɔːz/ و **[[theirs]]** /ðeəz/: كلها تنتهي بصوت **z** لا s.
- **[[whose]]** /huːz/: «هوز» بمدّ الواو، والـ [[w]] لا تُنطق.
- **[[theirs]]** تُنطق مثل [[there's]] تمامًا.
- **[[couple]]** /ˈkʌpəl/: «كَپِل»، بصوت p لا b.
- **[[granddaughter]]** /ˈɡrændɔːtə/: الـ [[gh]] لا تُنطق، والـ d تُنطق مرة واحدة.

## قل بصوتك

~~~speak
Whose is this umbrella? || لمن هذه المظلة؟
It's not mine. I think it's hers. || ليست لي. أظنها لها.
A friend of mine lives in London. || صديق لي يعيش في لندن.
Our house is smaller than theirs. || بيتنا أصغر من بيتهم.
My grandparents got married in 1970. || تزوّج جدّي وجدّتي سنة ١٩٧٠.
~~~

## إملاء

~~~dictate
f: Whose shoes are these? Are they yours?
m: My laptop is old, but hers is new.
f: A friend of mine has twins.
m: The big house is theirs, not ours.
f: My granddaughter got married last month.
~~~

## استمع وأجب

~~~hear
m: Is this your pen, Lucy? || هل هذا قلمك يا لوسي؟
f: No, mine's in my bag. Ask Adam. He lost his this morning. || لا، قلمي في حقيبتي. اسأل آدم. أضاع قلمه هذا الصباح.
? Whose pen is it, probably? || لمن القلم على الأرجح؟
- Adam's * || لآدم
- Lucy's || للوسي
- the man's || للرجل الذي يسأل

f: Is that your brother in the photo? || هل هذا أخوك في الصورة؟
m: No, he's a friend of my brother's. || لا، إنه صديق لأخي.
? Who is in the photo? || من في الصورة؟
- the man's brother || أخو الرجل
- the man's friend || صديق الرجل
- the brother's friend * || صديق الأخ

m: Are your parents coming to the party together? || هل سيأتي والداك إلى الحفلة معًا؟
f: No, they're divorced, but they're good friends. || لا، هما مطلّقان، لكنهما صديقان جيدان.
? What is true about her parents? || ما الصحيح عن والديها؟
- They don't talk to each other. || لا يكلّم أحدهما الآخر.
- They aren't married now. * || ليسا متزوّجين الآن.
- They got married this year. || تزوّجا هذه السنة.
~~~

## من الحياة الحقيقية

~~~yt NemqkWSivMo Stop making these apostrophe mistakes (British Council)
- **قبل المشاهدة:** اكتب «غرفة أختي» و «غرفة أخواتي» بالإنجليزية. أين الفاصلة العليا في كل منهما؟
- **أثناء المشاهدة:** راجع ما كتبته على الشرح.
- **بعد المشاهدة:** صحّح هذه اللافتة: [[Potatoe's and tomatoe's]]. ما الخطأ فيها؟
~~~

صواب اللافتة [[Potatoes and tomatoes]]: هذا **جمع** لا ملكية، فلا فاصلة عليا أصلًا.`,
          deep: {
            why: R`ضمائر الملكية و [[whose]] وضمائر المفعول و [[a friend of mine]] بنود صريحة في قواعد المستوى، و «الحالة الاجتماعية والعائلة» من موضوعات «البيانات الشخصية» في كل امتحانات A2.`,
            how: R`انظر إلى الكلمة التي بعدها: فيها اسم؟ [[my]]. لا اسم؟ [[mine]]. بعد فعل أو حرف جر؟ [[me]]. ثلاثة أسئلة فقط. ومع [[a friend of]] دائمًا الشكل الثاني: [[mine, yours, hers]].`,
            when: R`أشياء ضائعة، طلبات في مطعم ([[The fish is mine]])، مقارنات ([[Your phone is better than mine]])، تعريف الناس في صورة، واستمارات فيها [[Marital status]].`,
            mistakes: R`- [[This is my.]]: الصواب [[This is mine.]]
- [[Is it your's?]]: الصواب [[Is it yours?]]
- [[a friend of me]]: الصواب [[a friend of mine]].
- [[Who's bag is this?]]: الصواب [[Whose bag is this?]]
- [[She got married with Ali]]: الصواب [[She got married to Ali]] أو [[She married Ali]].`
          },
          try: R`انظر حولك إلى ٥ أشياء في البيت وقل عن كل واحد: [[It's mine / hers / ours / my brother's]]. وإن لم تعرف، اسأل: [[Whose is this?]]`,
          practice: [
            { lvl: 'سريع', t: R`**Choose the correct word.** اختر: (١) [[Is this (your / yours) coat?]] (٢) [[No, (my / mine) is red.]] (٣) [[That isn't their car. (Their / Theirs) is bigger.]] (٤) [[(Whose / Who's) keys are these?]] (٥) [[Give it to (she / her). It's (her / hers).]]`,
              done: R`٦ كلمات صحيحة`,
              sol: R`~~~en
Is this your coat? || (١) هل هذا معطفك؟ (بعدها اسم)
No, mine is red. || (٢) لا، معطفي أحمر. (لا اسم بعدها)
That isn't their car. Theirs is bigger. || (٣) تلك ليست سيارتهم. سيارتهم أكبر. (لا اسم بعدها)
Whose keys are these? || (٤) لمن هذه المفاتيح؟ (لا تصير who is)
Give it to her. It's hers. || (٥) أعطه لها. إنه لها. (بعد حرف جر: her، ووحدها: hers)
~~~` },
            { lvl: 'سريع', t: R`**Rewrite without repeating.** أعد كتابة الجمل بكلمة واحدة بدل الاسم المكرّر: (١) [[My bag is blue, and your bag is green.]] (٢) [[Her exam was easy, but his exam was hard.]] (٣) [[That's our table, and this is their table.]] (٤) [[Your English is better than my English.]]`,
              done: R`٤ جمل بلا تكرار`,
              sol: R`~~~en
My bag is blue, and yours is green. || (١) حقيبتي زرقاء، وحقيبتك خضراء.
Her exam was easy, but his was hard. || (٢) كان امتحانها سهلًا، لكن امتحانه كان صعبًا.
That's our table, and this is theirs. || (٣) تلك طاولتنا، وهذه طاولتهم.
Your English is better than mine. || (٤) إنجليزيتك أفضل من إنجليزيتي.
~~~

الجملة الرابعة أكثر ما ستستعمله: المقارنات كثيرًا ما تنتهي بـ [[mine, yours, his…]]` },
            { lvl: 'تطبيق', t: R`**Add the apostrophes.** ضع الفاصلة العليا حيث يلزم: (١) [[the boys room]] (غرفة ولدين) (٢) [[the childrens room]] (٣) [[Sara and Alis car]] (سيارة واحدة لهما) (٤) [[I'm at the doctors.]] (٥) [[We sell eggs.]]`,
              done: R`٥ إجابات صحيحة، وواحدة منها بلا فاصلة أصلًا`,
              sol: R`~~~en
the boys' room || (١) غرفة الولدين (جمع ينتهي بـ s: الفاصلة بعدها)
the children's room || (٢) غرفة الأطفال (جمع لا ينتهي بـ s: 's)
Sara and Ali's car || (٣) سيارة سارة وعلي (على الاسم الأخير)
I'm at the doctor's. || (٤) أنا عند الطبيب. (عيادته)
We sell eggs. || (٥) نبيع البيض. (جمع، لا ملكية)
~~~` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes.** صحّح: (١) [[He is a friend of me.]] (٢) [[This house is the ours.]] (٣) [[Who's shoes are these?]] (٤) [[My sister married with an engineer.]] (٥) [[The black car is of my uncle.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
He is a friend of mine. || (١) إنه صديق لي. (of mine)
This house is ours. || (٢) هذا البيت لنا. (بلا the)
Whose shoes are these? || (٣) لمن هذا الحذاء؟ (ملكية)
My sister married an engineer. || (٤) تزوّجت أختي مهندسًا. (بلا with)
The black car is my uncle's. || (٥) السيارة السوداء لعمّي. ('s بلا اسم بعدها)
~~~

**في (٤) حلّ آخر صحيح:** [[My sister got married to an engineer.]]` },
            { lvl: 'تطبيق', t: R`**Read and answer.** اقرأ كلام هدى عن عائلتها، وأجب.`,
              done: R`٣ إجابات صحيحة`,
              sol: R`~~~read Huda's family
I've got a twin brother, Karim. He's married to Salma, and they have a little girl, Farah. || لي أخ توأم اسمه كريم. هو متزوّج من سلمى، ولهما بنت صغيرة اسمها فرح.
My older sister is divorced. Her two sons live with her. || أختي الكبرى مطلّقة. ابناها يعيشان معها.
I'm not married, but I have a very close friend called Dina. || أنا لستُ متزوّجة، لكن لي صديقة مقرّبة جدًّا اسمها دينا.
My mother says, "Dina is my daughter too!" || تقول أمي: «دينا ابنتي أيضًا!»
? How many grandchildren does Huda's mother have? || كم حفيدًا لأم هدى؟
- one || واحد
- two || اثنان
- three * || ثلاثة
? Who is the same age as Huda? || من في عمر هدى؟
- Karim * || كريم
- Salma || سلمى
- her sister || أختها
? What does Huda's mother mean? || ماذا تقصد أم هدى؟
- Dina is her real child. || دينا ابنتها الحقيقية.
- She loves Dina like a daughter. * || تحب دينا كابنتها.
- Dina is getting married. || دينا ستتزوّج.
~~~

**حساب الأحفاد:** فرح (بنت كريم) + ولدان (ابنا الأخت) = ٣. النص لم يذكر كلمة [[grandchildren]]، وعليك أن تحسبها بنفسك. هذا نوع من أسئلة الفهم في الامتحان.` },
            { lvl: 'تحدي', t: R`**Write a dialogue.** اكتب حوارًا من ٨ أسطر في مكتب المفقودات: ٣ أشياء، وكل شيء يظهر أنه لشخص مختلف. استعمل [[whose, mine, hers, his, a friend of mine, belong]].`,
              done: R`٨ أسطر، والكلمات الست كلها موجودة`,
              sol: R`**نموذج:**

~~~en Clerk=m Dina=f
Clerk: Good morning. Is this phone yours? || صباح الخير. هل هذا الهاتف لك؟
Dina: No, mine is in my hand! I'm looking for a brown bag. || لا، هاتفي في يدي! أبحث عن حقيبة بنية.
Clerk: I've got three brown bags. Whose is this one? || عندي ثلاث حقائب بنية. لمن هذه؟
Dina: I think that belongs to a friend of mine. She was with me on the train. || أظنها لصديقة لي. كانت معي في القطار.
Clerk: Are you sure it's hers? || هل أنت متأكدة أنها لها؟
Dina: Yes! Her name is in it: Mona Saleh. || نعم! اسمها في داخلها: منى صالح.
Clerk: And this hat? A man called ten minutes ago. || وهذه القبعة؟ اتصل رجل قبل عشر دقائق.
Dina: Then it's his, not mine. Thank you for your help! || إذن هي له، لا لي. شكرًا على مساعدتك!
~~~

**[[I think that belongs to…]]:** الفعل [[belong]] من الدرس ١.٣، وبعده [[to]] دائمًا.` },
          ],
          ref: [
            { t: "Cambridge Grammar: Pronouns, possessive (my, mine, your, yours)", url: "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-possessive-my-mine-your-yours-etc" },
            { t: "Cambridge Grammar: Possession (John's car, a friend of mine)", url: "https://dictionary.cambridge.org/grammar/british-grammar/possession-john-s-car-a-friend-of-mine" },
            { t: "Cambridge Grammar: Pronouns, personal (I, me, you, him, it, they)", url: "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-personal-i-me-you-him-it-they-etc" },
            { t: "British Council (video): Stop making these apostrophe mistakes", url: "https://www.youtube.com/watch?v=NemqkWSivMo" },
          ],
        },
        {
          cmd: "You're new here, aren't you?",
          title: "كلام التعارف، والسؤال بـ isn't it?",
          pre: ["ena1/Hello! How are you?", "ena1/My name is Nour", "ena2/What is she like?"],
          desc: R`تبدأ حديثًا مع شخص لا تعرفه، وتواصله، وتنهيه دون إحراج. وأداتك الأولى هي «ذيل السؤال» (question tag): [[It's cold, isn't it?]] = «الجو بارد، أليس كذلك؟». الجملة المثبتة ذيلها منفي، والمنفية ذيلها مثبت: [[You aren't from here, are you?]] ومعه: التعريف الرسمي ([[How do you do?]])، والمجاملة بـ [[so]] و [[such]]، والسؤال القصير [[Did you?]] الذي يُظهر اهتمامك، وتنغيم الصوت في الأسئلة والقوائم والطلبات المهذّبة.`,
          teach: R`## الموقف

أول يوم في دورة تدريبية، وأنت واقف بجانب شخص عند آلة القهوة. الصمت ثقيل. في العربية قد تقول: «الجو حار اليوم، أليس كذلك؟» فيبدأ الحديث. والإنجليز يفعلون الشيء نفسه تمامًا، بل أكثر: الطقس عندهم افتتاحية شبه رسمية!

## استمع: عند آلة القهوة

~~~en Eva=f Tarek=m
Eva: Hi! You're new here, aren't you? || مرحبًا! أنت جديد هنا، أليس كذلك؟
Tarek: Yes, it's my first day. I'm Tarek. Pleased to meet you. || نعم، إنه يومي الأول. أنا طارق. سعيد بلقائك.
Eva: Pleased to meet you too. I'm Eva. It's really cold today, isn't it? || وأنا سعيدة بلقائك. أنا إيفا. الجو بارد جدًّا اليوم، أليس كذلك؟
Tarek: Yes! And I'm from Egypt, so it's very cold for me! || نعم! وأنا من مصر، فهو بارد جدًّا بالنسبة إليّ!
Eva: Oh, wow! You speak such good English! || واو! إنجليزيتك جيدة جدًّا!
Tarek: Ah, thank you. That's very kind of you. || آه، شكرًا. هذا لطف منك.
Eva: Well, the class is starting. It was nice talking to you, Tarek. || حسنًا، الدرس سيبدأ. سعدتُ بالحديث معك يا طارق.
Tarek: You too. See you later! || وأنا كذلك. أراكِ لاحقًا!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Eva starts the conversation with ___. || تبدأ إيفا الحديث بـ…
- a question tag *
- her name
- a compliment
> أول جملة [[You're new here, aren't you?]]. الاسم والمجاملة جاءا بعد ذلك.
? Tarek answers the compliment with ___. || يردّ طارق على المجاملة بـ…
- "No, my English is bad."
- "That's very kind of you." *
- "You're welcome."
> الردّ على المجاملة شكر، لا إنكار. و [[You're welcome]] ردّ على الشكر، لا على المجاملة.
~~~

## استمع: في حفل زفاف

~~~en Lady=f Guy=m
Lady: What a lovely wedding! You're a friend of the couple, aren't you? || يا له من حفل زفاف جميل! أنت صديق العروسين، أليس كذلك؟
Guy: Yes, Adam and I were classmates. You're his aunt, aren't you? || نعم، كنت أنا وآدم زميلين في الفصل. أنتِ عمّته، أليس كذلك؟
Lady: Oh dear, no! I'm his sister! || يا إلهي، لا! أنا أخته!
Guy: Oh! I'm so sorry. It's very dark in here, isn't it? || آه! أنا آسف جدًّا. المكان مظلم جدًّا هنا، أليس كذلك؟
Lady: Don't worry about it. We don't know each other, do we? || لا تقلق. نحن لا نعرف بعضنا، أليس كذلك؟
Guy: No. I'm Sam. Let me get you a drink. || لا. أنا سام. دعيني أحضر لكِ مشروبًا.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Adam and the man were ___. || كان آدم والرجل…
- brothers
- classmates *
- neighbours
> [[Adam and I were classmates]].
? The woman is Adam's ___. || المرأة … آدم.
- aunt
- sister *
- wife
> ظنّها عمّته، فقالت [[Oh dear, no! I'm his sister!]] و [[Oh dear]] هنا تعبير عن الضيق والدهشة: ظنّها أكبر من سنّها.
~~~

## الكلمات

~~~words كلام الناس
chat, a chat | يدردش؛ دردشة | We chatted for an hour. | تحادثنا ساعة كاملة.
a guy, guys | رجل، شاب (كلمة عامية) | Who's that guy next to Lucy? | من ذلك الشاب الذي بجانب لوسي؟
a kid, kids | طفل، ولد (كلمة عامية) | They've got two kids. | لهما طفلان.
a lady, ladies | سيدة (كلمة مهذّبة) | This lady wants to speak to you. | هذه السيدة تريد أن تكلّمك.
such | جدًّا (قبل صفة واسم)، كهذا | It's such a beautiful day! | إنه يوم جميل جدًّا!
wow | واو! (للإعجاب أو الدهشة) | Wow, what a view! | واو، يا له من منظر!
dear | يا إلهي (في Oh dear! للأسف أو الإحراج) | Oh dear! I forgot my wallet. | يا إلهي! نسيتُ محفظتي.
a welcome | ترحيب، استقبال | They gave us a warm welcome. | استقبلونا استقبالًا حارًّا.
a classmate, classmates | زميل الفصل | My classmates are very friendly. | زملائي في الفصل ودودون جدًّا.
each other | بعضنا بعضًا، بعضهم بعضًا | We help each other. | نساعد بعضنا بعضًا.
of course | طبعًا، بالتأكيد | Of course you can sit here. | طبعًا يمكنك أن تجلس هنا.
ah | آه (حين تفهم أو تتذكّر) | Ah, now I remember! | آه، تذكّرتُ الآن!
~~~

[[guy]] و [[kid]] للكلام مع الأصدقاء. في رسالة رسمية: [[man]] و [[child]]. و [[lady]] أكثر أدبًا من [[woman]] حين يكون الشخص أمامك.

~~~fill Complete the sentences. (أكمل الجمل)
We're good friends. We help [each other]. || نحن صديقان جيدان. نساعد بعضنا بعضًا.
Can I sit here? Yes, [of course]! || هل أجلس هنا؟ نعم، طبعًا!
[Oh dear/Oh no]! I'm late again. || يا إلهي! تأخّرت مرة أخرى.
It was [such] a lovely party! || كانت حفلة جميلة جدًّا!
~~~

## القاعدة ١: ذيل السؤال

| الجملة | الذيل | المعنى |
|---|---|---|
| [[It's cold,]] | [[isn't it?]] | الجو بارد، أليس كذلك؟ |
| [[You're new here,]] | [[aren't you?]] | أنت جديد هنا، صحيح؟ |
| [[She isn't married,]] | [[is she?]] | ليست متزوّجة، صحيح؟ |
| [[They live here,]] | [[don't they?]] | يسكنون هنا، أليس كذلك؟ |
| [[He works with you,]] | [[doesn't he?]] | يعمل معك، صحيح؟ |
| [[You don't smoke,]] | [[do you?]] | لا تدخّن، صحيح؟ |
| [[You were at the party,]] | [[weren't you?]] | كنت في الحفلة، أليس كذلك؟ |
| [[We met in Cairo,]] | [[didn't we?]] | التقينا في القاهرة، صحيح؟ |
| [[She can drive,]] | [[can't she?]] | تستطيع القيادة، أليس كذلك؟ |

**الطريقة في ٣ خطوات:**

1. خذ الفعل المساعد من الجملة ([[is, are, can, was]]). لا يوجد؟ استعمل [[do / does / did]].
2. اقلبه: المثبت يصير منفيًّا، والمنفي يصير مثبتًا.
3. ضع الضمير: [[Sara is here, isn't she?]]، لا [[isn't Sara]].

**شاذّة مهمّة:** [[I'm late, aren't I?]]، لا [[amn't I]]. وفي النفي تأتي عادية: [[I'm not late, am I?]]

~~~fill Complete the sentences. (أكمل الجمل)
She's from Spain, [isn't she]? || هي من إسبانيا، أليس كذلك؟
You don't eat meat, [do you]? || لا تأكل اللحم، صحيح؟
They arrived yesterday, [didn't they]? || وصلوا أمس، أليس كذلك؟
He can't swim, [can he]? || لا يستطيع السباحة، صحيح؟
Your brother lives in Giza, [doesn't he]? || أخوك يسكن في الجيزة، أليس كذلك؟
I'm early, [aren't I]? || جئتُ مبكرًا، أليس كذلك؟
~~~

## القاعدة ٢: الجواب حسب الحقيقة

الجواب على السؤال بذيل يتبع **الحقيقة**، لا شكل السؤال: [[Yes]] بعدها إثبات، و [[No]] بعدها نفي.

~~~en
f: You aren't from here, are you? || لستَ من هنا، صحيح؟
m: No, I'm not. I'm from Egypt. || لا، لستُ من هنا. أنا من مصر.
m: Yes, I am! I live next door. || بل أنا من هنا! أسكن في البيت المجاور.
~~~

في العربية قد تقول «نعم» بمعنى «نعم، كلامك صحيح، لستُ من هنا». في الإنجليزية [[Yes, I'm not]] خطأ دائمًا: [[Yes]] لا يأتي بعدها نفي.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: You aren't hungry, are you? B: (I'm not hungry.) ___ || لستَ جائعًا، صحيح؟ (أنت لست جائعًا.)
- Yes, I am.
- No, I'm not. *
- Yes, I'm not.
> الحقيقة نفي، فالجواب [[No, I'm not]]. و [[Yes, I'm not]] ترجمة حرفية من «نعم، لستُ جائعًا».
? A: You aren't Egyptian, are you? B: (I'm Egyptian.) ___ || لستَ مصريًّا، صحيح؟ (أنت مصري.)
- Yes, I am! *
- No, I am.
- No, I'm not.
> الحقيقة إثبات، فالجواب [[Yes, I am]]، وإن كان السؤال منفيًّا.
~~~

## القاعدة ٣: التحية والتعريف

| الموقف | تقول | الرد |
|---|---|---|
| شخص تعرفه | [[Hi, Sara! How are things?]] | [[Fine, thanks. And you?]] |
| شخص لا تعرفه | [[Hello. I don't think we've met. I'm Omar.]] | [[Hi, Omar. I'm Eva.]] |
| تعرّف شخصين أحدهما بالآخر | [[Sara, this is my colleague, Ali.]] | [[Nice to meet you, Ali.]] |
| تعريف رسمي جدًّا | [[How do you do?]] | [[How do you do?]] (الجملة نفسها) |
| بعد التعريف | [[Pleased to meet you.]] | [[Pleased to meet you too.]] |

- [[How do you do?]] تحية رسمية قديمة نوعًا ما، وليست سؤالًا عن صحتك. الرد عليها بالجملة نفسها.
- [[I don't think we've met]] جملة محفوظة. قاعدتها (المضارع التام) في الوحدة ٩.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: How do you do? B: ___ || تشرّفتُ بمعرفتك. (تحية رسمية عند التعارف، وليست سؤالًا عن الحال)
- I'm fine, thanks.
- How do you do? *
- I do it well.
> [[How do you do?]] تحية، والرد عليها بالجملة نفسها.
? Sara, ___ my colleague, Ali. || سارة، هذا زميلي علي.
- he is
- this is *
- it's
> للتعريف بشخص: [[This is…]]، كما في A1.
~~~

## القاعدة ٤: المجاملة: so و such و What a

| التركيب | بعده | مثال |
|---|---|---|
| [[so]] | صفة وحدها | [[You're so kind!]] |
| [[such (a)]] | صفة + اسم | [[You've got such a nice voice!]] |
| [[What (a)]] | (صفة +) اسم، في أول الجملة | [[What a lovely house!]] و [[What a view!]] |

مع الجمع ومع الاسم الذي لا يُعدّ لا تأتي [[a]]: [[such good kids]] و [[such nice weather]].

والرد على المجاملة **شكر**، لا إنكار: [[Thank you. That's very kind of you.]] الرد العربي المعتاد «لا أبدًا، ليس جميلًا» يربكهم.

~~~en
f: I love your shoes! || حذاؤك رائع!
m: Thanks! They were a present. || شكرًا! كان هدية.
f: You've got such a lovely home. || بيتكم جميل جدًّا.
m: That's very kind of you. || هذا لطف منك.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's ___ hot today! || الجو حار جدًّا اليوم!
- such
- so *
- such a
> صفة وحدها بلا اسم: [[so]].
? She's ___ nice lady. || إنها سيدة لطيفة جدًّا.
- so
- such a *
- such
> صفة + اسم مفرد يُعدّ: [[such a]].
? They're ___ good kids. || إنهم أطفال طيبون جدًّا.
- such *
- such a
- so
> صفة + جمع: [[such]] بلا [[a]].
~~~

## القاعدة ٥: تبدأ وتواصل وتنهي

| المرحلة | جمل جاهزة |
|---|---|
| تبدأ | [[It's a lovely day, isn't it?]] و [[Is anyone sitting here?]] و [[Hi, I don't think we know each other.]] |
| تواصل | [[And you?]] و [[What about you?]] و [[What do you do?]] و [[Did you have a nice weekend?]] |
| تنهي | [[Well, it's been nice talking to you.]] و [[I have to go now.]] و [[I'll see you next week.]] |

- موضوعات مناسبة للبداية: الطقس، والمكان، والطعام، وعطلة نهاية الأسبوع، والعمل. وموضوعات لا تبدأ بها: الراتب، والعمر، و «هل أنت متزوّج؟»، والوزن، والدين. قد تكون عادية عندنا، لكنها عندهم تدخّل في الخصوصيات.
- كلمة [[Well,]] في أول الجملة إشارة مهذّبة إلى أنك ستنهي الحديث.
- [[It's been nice talking to you]] جملة محفوظة للختام.

~~~order Put the words in order. (رتّب الكلمات)
It's / a / lovely / day, / isn't / it? || يوم جميل، أليس كذلك؟
Is / anyone / sitting / here? || هل يجلس أحد هنا؟
Well, / it's / been / nice / talking / to / you. || حسنًا، سعدتُ بالحديث معك.
~~~

## القاعدة ٦: جواب قصير وسؤال قصير

الجواب بـ [[Yes]] فقط يقتل الحديث. الطريقة: **جواب + معلومة + سؤال**.

~~~en
f: Do you live near here? || هل تسكن قريبًا من هنا؟
m: Yes, I do. I live near the park. And you? || نعم. أسكن قرب الحديقة. وأنت؟
f: I went to Alexandria at the weekend. || ذهبتُ إلى الإسكندرية في عطلة نهاية الأسبوع.
m: Did you? How was it? || حقًّا؟ كيف كانت؟
~~~

[[Did you? / Are you? / Is it?]] = «حقًّا؟». تأخذ الفعل المساعد نفسه الذي في جملة المتكلم (وإن لم يوجد فـ [[do / does / did]])، وتغيّر الضمير ([[I]] ← [[you]]، [[my sister]] ← [[she]])، وتُظهر أنك مهتم.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: I'm from Scotland. B: Oh, ___? I'd love to go there. || أنا من اسكتلندا. حقًّا؟ أودّ أن أذهب إلى هناك.
- do you
- are you *
- is it
> جملته فيها [[I'm]]، فالسؤال القصير [[Are you?]]
? A: I work in a hospital. B: ___? Are you a doctor? || أعمل في مستشفى. حقًّا؟ هل أنت طبيب؟
- Do you *
- Are you
- Did you
> جملته بفعل عادي في المضارع ([[I work]])، فالسؤال [[Do you?]]
? A: I had a terrible weekend. B: Oh dear, ___? What happened? || قضيتُ عطلة سيئة جدًّا. يا إلهي، حقًّا؟ ماذا حدث؟
- did you *
- do you
- had you
> ماضٍ بفعل عادي ([[I had]])، فالسؤال [[did you?]]
~~~

## مقارنة بالعربية

- «**أليس كذلك؟ / صحيح؟**» عبارة ثابتة عندنا. عندهم تتغيّر مع الفعل: [[isn't it, don't you, can't he]]. وفي الكلام العادي تنفع أيضًا [[right?]]: [[You're new here, right?]]
- «بعض» بمعنى المبادلة ← [[each other]]: «نحب بعضنا» [[We love each other]].
- «أنرتَ المكان» و «النور نورك» ليس لها ترجمة. أقرب شيء: [[It's lovely to see you]] ← [[You too!]]
- «يا أستاذ / يا فندم» ← [[sir / madam]] في الخدمة فقط. مع زميلك الاسم الأول مباشرة.

## النطق والتنغيم

| الجملة | الصوت | المعنى |
|---|---|---|
| [[It's cold, isn't it? ↘]] | ينزل في الذيل | متأكد، وتريد أن يوافقك (كلام الطقس والمجاملة) |
| [[You're from Italy, aren't you? ↗]] | يصعد في الذيل | غير متأكد، وتسأل فعلًا |
| [[Where do you live? ↘]] | ينزل | سؤال بكلمة استفهام |
| [[Do you live here? ↗]] | يصعد | سؤال جوابه نعم أو لا |
| [[Tea ↗, coffee ↗ or water ↘?]] | يصعد مع كل عنصر وينزل في الأخير | قائمة انتهت |
| [[Could you open the window, please?]] | يبدأ عاليًا وينتهي بنغمة ودودة | طلب مهذّب، لا أمر |

- **[[isn't it]]** /ˈɪzənt ɪt/: تلتصق الكلمتان: «إزنِتِت». و **[[aren't you]]** /ˈɑːntʃuː/: «آنتشو»: الـ t مع الـ y تصير صوت [[ch]].
- **[[don't you]]** ← «دونتشو»، و **[[didn't you]]** ← «دِدِنتشو».
- الطلب المهذّب بنغمة مستوية جافة يبدو أمرًا، حتى لو قلت [[please]].
- **[[guy]]** /ɡaɪ/: «غاي»، كالجيم المصرية.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? "You're from Italy, aren't you? ↗" The speaker is ___. || الصوت يصعد في الذيل. المتكلم…
- sure
- not sure *
- angry
> الصوت الصاعد في الذيل سؤال حقيقي: المتكلم غير متأكد.
? "Tea, coffee or water?" Your voice goes down on ___. || في هذه القائمة ينزل صوتك على…
- tea
- coffee
- water *
> الصوت يصعد مع كل عنصر، وينزل على الأخير ليقول إن القائمة انتهت.
~~~

## قل بصوتك

~~~speak
It's a beautiful day, isn't it? || يوم جميل، أليس كذلك؟
You're Sara's brother, aren't you? || أنت أخو سارة، أليس كذلك؟
You don't work here, do you? || أنت لا تعمل هنا، صحيح؟
f: Pleased to meet you. I'm Nour. || سعيدة بلقائك. أنا نور.
Would you like tea, coffee or water? || أتريد شايًا أم قهوة أم ماءً؟
Well, it's been nice talking to you. || حسنًا، سعدتُ بالحديث معك.
~~~

## إملاء

~~~dictate
f: You're from Egypt, aren't you?
m: It isn't very warm today, is it?
f: They know each other, don't they?
m: You've got such a lovely garden!
f: Of course! I'll see you next week.
~~~

## استمع وأجب

~~~hear
f: The food here isn't very good, is it? || الطعام هنا ليس جيدًا جدًّا، صحيح؟
m: No, it isn't. Let's go somewhere else tomorrow. || لا، ليس جيدًا. لنذهب إلى مكان آخر غدًا.
? What does the man think? || ما رأي الرجل؟
- The food is bad. * || الطعام سيئ.
- The food is good. || الطعام جيد.
- The food is expensive. || الطعام غالٍ.

m: You're Kate's sister, aren't you? || أنتِ أخت كيت، أليس كذلك؟
f: No, I'm her classmate, but people always say that! || لا، أنا زميلتها في الفصل، لكن الناس يقولون ذلك دائمًا!
? Who is the woman? || من المرأة؟
- Kate || كيت
- Kate's sister || أخت كيت
- a girl from Kate's class * || فتاة من فصل كيت

f: Well, it's getting late. It's been lovely talking to you. || حسنًا، لقد تأخّر الوقت. سعدتُ كثيرًا بالحديث معك.
? What is the woman doing? || ماذا تفعل المرأة؟
- starting a conversation || تبدأ حديثًا
- saying goodbye * || تودّع
- saying sorry || تعتذر
~~~

## اقرأ: رسالة من زميلة جديدة

~~~read From: Amy
Hi Omar, || مرحبًا يا عمر،
It was so nice to meet you on Monday! You're in the evening class too, aren't you? || سعدتُ كثيرًا بلقائك يوم الاثنين! أنت أيضًا في الفصل المسائي، أليس كذلك؟
Some of us are having coffee before class on Wednesday. Would you like to come? || بعضنا سيشرب القهوة قبل الدرس يوم الأربعاء. هل تحب أن تأتي؟
The cafe is next to the school. It's a bit small, but the cakes are amazing! || المقهى بجانب المدرسة. إنه صغير قليلًا، لكن الكعك رائع!
See you soon, Amy || أراك قريبًا، إيمي
? When did Amy meet Omar? || متى التقت إيمي بعمر؟
- on Wednesday || يوم الأربعاء
- last month || في الشهر الماضي
- on Monday * || يوم الاثنين
? What does Amy want to check? || ممّ تريد إيمي أن تتأكد؟
- that Omar likes coffee || أن عمر يحب القهوة
- that Omar is in the same class * || أن عمر في الفصل نفسه
- that Omar knows the cafe || أن عمر يعرف المقهى
? What does Amy say about the cafe? || ماذا تقول إيمي عن المقهى؟
- It's big. || إنه كبير.
- It's far from the school. || إنه بعيد عن المدرسة.
- The cakes are very good. * || الكعك جيد جدًّا.
~~~

**السؤال الثاني:** [[You're in the evening class too, aren't you?]] ذيل بنغمة نازلة على الأرجح: إيمي شبه متأكدة، وتريد أن يؤكّد عمر.

## من الحياة الحقيقية

~~~yt mweFfRqFLY4 You know how to use question tags... right? (British Council)
- **قبل المشاهدة:** أكمل: [[You speak Arabic, …?]] و [[She isn't here, …?]]
- **أثناء المشاهدة:** ماذا يقول عن صعود الصوت ونزوله؟
- **بعد المشاهدة:** قل [[It's hot today, isn't it?]] مرتين: مرة وأنت متأكد ↘، ومرة وأنت تسأل فعلًا ↗.
~~~`,
          deep: {
            why: R`ذيول الأسئلة والأجوبة القصيرة بنود صريحة في قواعد المستوى، و «تأكيد معلومة بذيل سؤال» وظيفة مذكورة بالنص في Waystage. ومهارة «تبدأ حديثًا وتواصله وتنهيه» بند في CEFR A2، وعليها درجة «التواصل التفاعلي» (Interactive Communication) في اختبار الكلام في A2 Key، وهي تُقيَّم في الاختبار كله، وتظهر أكثر في الجزء الثاني حين يتحاور المتقدّمان.`,
            how: R`الذيل في ٣ خطوات: الفعل المساعد، اقلبه، الضمير. والحديث كله في ٣ خطوات: جواب، معلومة، سؤال.`,
            when: R`أول يوم في أي مكان، في طابور، في حفل، في المصعد، قبل اجتماع، وحين تكون شبه متأكد من معلومة وتريد تأكيدها.`,
            mistakes: R`- [[It's cold, no?]] أو [[isn't it]] لكل جملة: الصواب [[You live here, don't you?]] لا [[isn't it?]]
- [[You're new, aren't you? Yes.]] فقط: الأفضل [[Yes, I am. And you?]]
- [[You're not married? Yes.]] (تقصد: لستُ متزوّجًا): الصواب [[No, I'm not.]]
- [[such good!]]: الصواب [[so good!]] أو [[such a good film!]]
- [[We know ourselves]] (تقصد: نعرف بعضنا): الصواب [[We know each other]].`
          },
          try: R`قل ٣ جمل عن الطقس والمكان حولك الآن، وأضف إلى كل منها ذيلًا بنغمة نازلة.`,
          practice: [
            { lvl: 'سريع', t: R`**Add the question tags.** أضف الذيل: (١) [[She's from Spain, …?]] (٢) [[You don't eat meat, …?]] (٣) [[They arrived yesterday, …?]] (٤) [[He can't swim, …?]] (٥) [[Your brother lives in Giza, …?]] (٦) [[I'm early, …?]]`,
              done: R`٦ ذيول صحيحة`,
              sol: R`~~~en
She's from Spain, isn't she? || (١) هي من إسبانيا، أليس كذلك؟ (is ← isn't)
You don't eat meat, do you? || (٢) لا تأكل اللحم، صحيح؟ (منفي ← مثبت)
They arrived yesterday, didn't they? || (٣) وصلوا أمس، أليس كذلك؟ (ماضٍ: did)
He can't swim, can he? || (٤) لا يستطيع السباحة، صحيح؟ (can't ← can)
Your brother lives in Giza, doesn't he? || (٥) أخوك يسكن في الجيزة، أليس كذلك؟ (lives ← does، و brother ← he)
I'm early, aren't I? || (٦) جئتُ مبكرًا، أليس كذلك؟ (الشاذّة)
~~~` },
            { lvl: 'سريع', t: R`**Complete with so, such or such a.** أكمل: (١) [[It's … hot!]] (٢) [[She's … nice lady.]] (٣) [[They're … good kids.]] (٤) [[You're … funny!]] (٥) [[We had … great time.]]`,
              done: R`٥ إجابات صحيحة`,
              sol: R`~~~en
It's so hot! || (١) الجو حار جدًّا! (صفة وحدها)
She's such a nice lady. || (٢) إنها سيدة لطيفة جدًّا. (a + صفة + اسم)
They're such good kids. || (٣) إنهم أطفال طيبون جدًّا. (جمع: بلا a)
You're so funny! || (٤) أنت مضحك جدًّا! (صفة وحدها)
We had such a great time. || (٥) قضينا وقتًا رائعًا جدًّا. (a great time)
~~~` },
            { lvl: 'تطبيق', t: R`**Answer with the truth.** أجب بجواب قصير صحيح. الحقيقة بين القوسين: (١) [[You aren't hungry, are you?]] (لستَ جائعًا) (٢) [[You aren't Egyptian, are you?]] (أنت مصري) (٣) [[You speak French, don't you?]] (لا تتكلم الفرنسية) (٤) [[It isn't far, is it?]] (قريب)`,
              done: R`٤ أجوبة، و [[Yes / No]] تتبع الحقيقة`,
              sol: R`~~~en
No, I'm not. || (١) لا، لستُ جائعًا. (الحقيقة نفي: No)
Yes, I am! || (٢) بل أنا مصري! (الحقيقة إثبات: Yes)
No, I don't. || (٣) لا، لا أتكلمها. (نفي: No)
No, it isn't. || (٤) لا، ليس بعيدًا. (نفي: No)
~~~

**الفخ في (١) و (٤):** لسانك سيقول [[Yes]] (أي: نعم، كلامك صحيح). انسَ شكل السؤال وقل الحقيقة: لستُ جائعًا ← [[No]].` },
            { lvl: 'تطبيق', t: R`**Reply with a short question.** ردّ بسؤال قصير (مثل [[Are you? / Do you? / Is it? / Did you?]]، وانتبه للضمير): (١) [[I'm from Scotland.]] (٢) [[This is my first time in Cairo.]] (٣) [[I work in a hospital.]] (٤) [[I had a terrible weekend.]] (٥) [[My sister lives in Canada.]]`,
              done: R`٥ أسئلة قصيرة صحيحة`,
              sol: R`~~~en
Are you? || (١) حقًّا؟ (I'm ← Are you)
Is it? || (٢) حقًّا؟ (This is ← Is it)
Do you? || (٣) حقًّا؟ (I work ← Do you)
Did you? || (٤) حقًّا؟ (I had: ماضٍ ← Did you)
Does she? || (٥) حقًّا؟ (lives ← Does she)
~~~

**الخطأ الشائع:** [[Really?]] لكل شيء. صحيحة، لكن السؤال القصير يُظهر أنك سمعت الجملة كلها. وفي (٥) الضمير [[she]] لأن الكلام عن الأخت، لا عن المتكلم.` },
            { lvl: 'تطبيق', t: R`**Match.** صِل كل جملة بمرحلتها: (أ) تبدأ الحديث، (ب) تعرّف بشخص، (ج) تنهي الحديث. (١) [[Is anyone sitting here?]] (٢) [[Sara, this is my friend Ali.]] (٣) [[Well, it's been nice talking to you.]] (٤) [[Lovely weather, isn't it?]] (٥) [[I'll see you next week.]] (٦) [[How do you do?]]`,
              done: R`٦ توصيلات صحيحة`,
              sol: R`| الجملة | المرحلة |
|---|---|
| (١) [[Is anyone sitting here?]] | (أ) تبدأ |
| (٢) [[Sara, this is my friend Ali.]] | (ب) تعرّف |
| (٣) [[Well, it's been nice talking to you.]] | (ج) تنهي |
| (٤) [[Lovely weather, isn't it?]] | (أ) تبدأ |
| (٥) [[I'll see you next week.]] | (ج) تنهي |
| (٦) [[How do you do?]] | (ب) تعرّف |

**الذي يحتاج إلى تفكير:** (٦) ليست سؤالًا عن الحال، بل تحية رسمية عند التعريف. و (٤) [[Lovely weather]] بلا [[It's]]: هكذا يختصرونها في الكلام.` },
            { lvl: 'تحدي', t: R`**Write a dialogue.** اكتب حوارًا من ١٠ أسطر في قطار أو طائرة: بداية عن الطقس أو المكان، وتعارف، وسؤالان وجوابان فيهما معلومة، ومجاملة وردّها، وختام. واجعل فيه ٣ ذيول على الأقل، ثم سجّله بصوتين.`,
              done: R`١٠ أسطر، و ٣ ذيول، ومجاملة، وختام`,
              sol: R`**نموذج:**

~~~en Nour=f Ben=m في القطار
Ben: The train is very full today, isn't it? || القطار مزدحم جدًّا اليوم، أليس كذلك؟
Nour: Yes, it is! It's the start of the holidays. || نعم! إنها بداية العطلة.
Ben: You're going to Aswan, aren't you? I saw your ticket. || أنتِ ذاهبة إلى أسوان، أليس كذلك؟ رأيتُ تذكرتك.
Nour: Yes, I am. My family lives there. What about you? || نعم. عائلتي تعيش هناك. وأنت؟
Ben: I'm visiting a friend in Luxor. I'm Ben, by the way. || أزور صديقًا في الأقصر. أنا بن، بالمناسبة.
Nour: Pleased to meet you, Ben. I'm Nour. This isn't your first time in Egypt, is it? || سعيدة بلقائك يا بن. أنا نور. ليست هذه أول مرة لك في مصر، صحيح؟
Ben: No, it's my third. I love it here. || لا، إنها الثالثة. أحب هذا البلد.
Nour: You speak such good Arabic! I heard you at the ticket office. || عربيتك جيدة جدًّا! سمعتك عند شباك التذاكر.
Ben: That's very kind of you! I only know a few words. || هذا لطف منك! أعرف كلمات قليلة فقط.
Nour: Well, this is Luxor. It's been nice talking to you! || حسنًا، هذه الأقصر. سعدتُ بالحديث معك!
~~~

| راجع حوارك | |
|---|---|
| هل في كل جواب معلومة زائدة؟ | [[Yes, I am]] + [[My family lives there]] |
| هل الذيل يناسب فعله؟ | [[isn't your first time ← is it?]] |
| هل الختام فيه [[Well]]؟ | إشارة مهذّبة إلى أنك ستنهي |` },
          ],
          ref: [
            { t: "Cambridge Grammar: Tags", url: "https://dictionary.cambridge.org/grammar/british-grammar/tags" },
            { t: "Cambridge Grammar: So and such", url: "https://dictionary.cambridge.org/grammar/british-grammar/so-and-such" },
            { t: "Cambridge Grammar: Intonation", url: "https://dictionary.cambridge.org/grammar/british-grammar/intonation" },
            { t: "British Council (video): Question tags", url: "https://www.youtube.com/watch?v=mweFfRqFLY4" },
          ],
        },
        {
          cmd: "Real talk: We've got a lot in common",
          title: "محادثة حقيقية: نجد ما يجمعنا",
          pre: ["ena2/What is she like?", "ena2/Whose is this?", "ena2/You're new here, aren't you?"],
          desc: R`محادثة طويلة كما تحدث في الحياة: عمر وإيمي في مقهى قبل الدرس، يكتشفان شيئًا مشتركًا بعد شيء، ثم مفاجأة لا يتوقعها أحد منهما.

ومعها **مهارة المحادثة**: كيف تجد المشترك بينك وبين شخص جديد وتقوله بسرعة: [[Me too!]] و [[Same here!]] و [[What a coincidence!]] و [[We both…]]، وماذا تقول حين تكون مختلفًا عنه.`,
          teach: R`## الموقف

في درس «كلام التعارف» كتبت إيمي إلى عمر رسالة تدعوه إلى القهوة قبل الدرس. الآن هما في المقهى، ولا يعرف أحدهما الآخر جيدًا. ماذا يقولان بعد «من أين أنت؟»؟ الحديث بين الغرباء يحيا حين يجدان شيئًا مشتركًا: مدينة على البحر، أو عادة، أو شخصًا يعرفانه.

بعد هذا الدرس تستطيع أن تتابع محادثة طويلة، وأن تلتقط الشيء المشترك وتقوله، فيصير الغريب زميلًا.

## استمع: في المقهى قبل الدرس

استمع مرة دون أن تقرأ، ثم مرة ثانية مع النص.

~~~en Amy=f Omar=m
Amy: Hi, Omar! You found the cafe! Everyone else is late, of course. || مرحبًا يا عمر! وجدتَ المقهى! الجميع غيرك متأخرون طبعًا.
Omar: Hi, Amy. I'm always early. I hate being late. || مرحبًا يا إيمي. أنا آتي مبكرًا دائمًا. أكره التأخر.
Amy: Me too! So, you're from Egypt, aren't you? || وأنا أيضًا! إذن، أنت من مصر، أليس كذلك؟
Omar: Yes, I am. I'm from Alexandria. I grew up by the sea. || نعم. أنا من الإسكندرية. نشأتُ قرب البحر.
Amy: No way! I grew up by the sea too, in Brighton. || غير معقول! وأنا أيضًا نشأتُ قرب البحر، في برايتون.
Omar: What a coincidence! Do you miss it? || يا لها من مصادفة! هل تشتاقين إليها؟
Amy: All the time! And where do you live now? Is it near here? || طوال الوقت! وأين تسكن الآن؟ هل هو قريب من هنا؟
Omar: Yes, it is. I share a flat in Park Street with another student. || نعم. أتقاسم شقة في شارع بارك مع طالب آخر.
Amy: Oh, what's he like? || آه، وكيف طبعه؟
Omar: Well, he's really funny, but he can be a bit lazy. || حسنًا، هو مرح جدًّا، لكنه قد يكون كسولًا بعض الشيء.
~~~

~~~hear Amy=f Omar=m The first part
Amy: No way! I grew up by the sea too, in Brighton. || غير معقول! وأنا أيضًا نشأتُ قرب البحر، في برايتون.
Omar: What a coincidence! Do you miss it? || يا لها من مصادفة! هل تشتاقين إليها؟
? What is the first part of the conversation about? || عمّ يدور الجزء الأول من المحادثة؟
- a problem in the class || مشكلة في الفصل
- two people who find the same things in their lives * || شخصان يجدان أشياء متشابهة في حياتهما
- a plan for a holiday by the sea || خطة لإجازة قرب البحر

Omar: Hi, Amy. I'm always early. I hate being late. || مرحبًا يا إيمي. أنا آتي مبكرًا دائمًا. أكره التأخر.
Amy: Me too! So, you're from Egypt, aren't you? || وأنا أيضًا! إذن، أنت من مصر، أليس كذلك؟
? What does Amy hate? || ماذا تكره إيمي؟
- being late * || التأخر
- being early || المجيء مبكرًا
- coffee || القهوة

Omar: Well, he's really funny, but he can be a bit lazy. || حسنًا، هو مرح جدًّا، لكنه قد يكون كسولًا بعض الشيء.
? Who is Omar talking about? || عمّن يتكلم عمر؟
- his brother || عن أخيه
- his teacher || عن معلّمه
- his flatmate * || عن زميله في السكن
~~~

## استمع: المفاجأة

قبل أن تستمع: ما الشيء المشترك التالي في رأيك؟ خمّن، ثم استمع.

~~~en Amy=f Omar=m Jack=m
Amy: Oh dear! My brother's the same. We're twins, but we're very different. || يا إلهي! أخي مثله تمامًا. نحن توأم، لكننا مختلفان جدًّا.
Omar: Are you? Does he look like you? || حقًّا؟ هل يشبهكِ؟
Amy: A little. He's tall and thin, with curly red hair. || قليلًا. هو طويل ونحيف، وشعره أحمر مجعّد.
Omar: That's funny. My flatmate's got curly red hair too. || هذا غريب. زميلي في السكن أيضًا شعره أحمر مجعّد.
Amy: And he never washes his cups! He always says, "Tomorrow!" || ولا يغسل أكوابه أبدًا! يقول دائمًا: «غدًا!»
Omar: Wait a minute. My flatmate always says that! || لحظة. زميلي في السكن يقول ذلك دائمًا!
Amy: Omar, what's your flatmate's name? || عمر، ما اسم زميلك في السكن؟
Omar: Jack. Jack Taylor. || جاك. جاك تايلور.
Amy: Jack Taylor is my twin brother! || جاك تايلور هو أخي التوأم!
Omar: Oh no! I'm so sorry, Amy. He isn't really lazy… || يا إلهي! أنا آسف جدًّا يا إيمي. هو ليس كسولًا في الحقيقة…
Amy: Don't worry! He is lazy! Everybody knows that. || لا تقلق! هو كسول فعلًا! الجميع يعرفون ذلك.
Omar: Phew! So, is the big green umbrella in our hall yours? || الحمد لله! إذن، هل المظلة الخضراء الكبيرة التي في مدخل شقتنا لكِ؟
Amy: Yes, it's mine! So that's where it is! || نعم، إنها لي! إذن هي هناك!
Jack: Hi, Amy! Oh, Omar! Do you two know each other? || مرحبًا يا إيمي! آه، عمر! هل يعرف أحدكما الآخر؟
Omar: We do now! And we've got a lot in common. || الآن نعم! وبيننا أشياء كثيرة مشتركة.
Amy: Yes. We've both got you! || نعم. الشيء المشترك هو أنت!
~~~

~~~hear Amy=f Omar=m Jack=m The surprise
Amy: Jack Taylor is my twin brother! || جاك تايلور هو أخي التوأم!
Omar: Oh no! I'm so sorry, Amy. He isn't really lazy… || يا إلهي! أنا آسف جدًّا يا إيمي. هو ليس كسولًا في الحقيقة…
? Why does Omar say sorry? || لماذا يعتذر عمر؟
- He said something bad about her brother. * || لأنه قال شيئًا سيئًا عن أخيها.
- He was late for the coffee. || لأنه تأخر عن موعد القهوة.
- He lost Amy's umbrella. || لأنه أضاع مظلة إيمي.

Omar: Phew! So, is the big green umbrella in our hall yours? || الحمد لله! إذن، هل المظلة الخضراء الكبيرة التي في مدخل شقتنا لكِ؟
Amy: Yes, it's mine! So that's where it is! || نعم، إنها لي! إذن هي هناك!
? Where is Amy's umbrella now? || أين مظلة إيمي الآن؟
- in the cafe || في المقهى
- in Brighton || في برايتون
- in Omar's flat * || في شقة عمر

Omar: We do now! And we've got a lot in common. || الآن نعم! وبيننا أشياء كثيرة مشتركة.
Amy: Yes. We've both got you! || نعم. الشيء المشترك هو أنت!
? What is Amy's joke? || ما نكتة إيمي؟
- She and Omar live in the same flat. || أنها تسكن مع عمر في الشقة نفسها.
- Jack is an important person in her life and in Omar's life. * || أن جاك شخص مهم في حياتها وفي حياة عمر.
- Jack is very different from Omar. || أن جاك مختلف جدًّا عن عمر.
~~~

## مهارة المحادثة: قل المشترك فورًا

حين تسمع شيئًا يشبه حياتك، لا تنتظر نهاية الحديث. الطريقة في ٣ خطوات، وقد فعلتها إيمي بالضبط:

1. **ردّ سريع:** [[No way!]]
2. **معلومتك أنت:** [[I grew up by the sea too, in Brighton.]]
3. **سؤال يُكمل الحديث.** وهنا سأل عمر: [[Do you miss it?]]

| تريد أن تقول | مع شخص جديد | مع صديق |
|---|---|---|
| وأنا أيضًا | [[I'm from Egypt too.]] | [[Me too!]] أو [[Same here!]] |
| وأنا أيضًا لا… | [[I don't like it either.]] | [[Me neither!]] |
| يا للمصادفة | [[What a coincidence!]] | [[No way!]] |
| بيننا مشترك | [[We've got a lot in common.]] | [[We're the same!]] |
| أنا عكسك | [[Really? I'm a bit different.]] | [[Really? I'm the opposite!]] |

- [[Me too]] بعد جملة مثبتة فقط، وتعرفها من A1. وبعد النفي: [[Me neither]]. احفظهما كما هما. وفي الوحدة ١٣ تجد صيغة أخرى: [[So do I]].
- **[[the opposite]]** = العكس. لا تخلطها بـ [[opposite the bank]] = مقابل البنك.
- **الاختلاف ليس مشكلة.** لا تقل [[Me too]] مجاملةً وأنت مختلف. [[I'm the opposite!]] بابتسامة تفتح حديثًا أطول.
- لا تكتفِ بـ [[Me too]] وحدها في كل مرة: أضف معلومة، كما فعلت إيمي.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: I love old films. B: ___ I watch one every Friday. || أحب الأفلام القديمة. … أشاهد واحدًا كل يوم جمعة.
- Me too! *
- Me neither!
- I'm the opposite!
> جملته مثبتة، وأنت تفعل الشيء نفسه.
? A: I don't like loud music. B: ___ I always sit in the quiet corner. || لا أحب الموسيقى الصاخبة. … أجلس دائمًا في الركن الهادئ.
- Me too!
- No, thanks!
- Me neither! *
> جملته منفية ([[don't like]])، فالموافقة [[Me neither]].
? A: My birthday is on the fifth of May. B: ___ My birthday is on the fifth of May too! || عيد ميلادي في الخامس من مايو. … وعيد ميلادي أيضًا في الخامس من مايو!
- You're welcome!
- What a coincidence! *
- Never mind!
> شيئان متشابهان دون تخطيط: [[coincidence]].
? A: I get up at five every day. B: Really? ___ I never get up before ten! || أستيقظ في الخامسة كل يوم. حقًّا؟ … لا أستيقظ أبدًا قبل العاشرة!
- I'm the opposite! *
- Same here!
- We're the same!
> الخامسة والعاشرة: مختلفان.
~~~

## both: كلانا

حين يصير المشترك واضحًا، اجمعكما في جملة واحدة بـ [[we both]]:

| الجملة | مكان both |
|---|---|
| [[We're both from the coast.]] | بعد [[am / is / are]] |
| [[We both like tea.]] | قبل الفعل العادي |
| [[We've both got twins in the family.]] | بعد [[have]] في [[have got]] |

ومعها [[the same]]: [[We're in the same class.]] و [[We went to the same school.]] لاحظ [[the]].

~~~order Put the words in order. (رتّب الكلمات)
We / both / grew / up / by / the / sea. || كلانا نشأ قرب البحر.
We're / both / in / the / evening / class. || كلانا في الفصل المسائي.
We've / got / a / lot / in / common. || بيننا أشياء كثيرة مشتركة.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
We [both] like coffee. || كلانا يحب القهوة.
My sister and I go to [the] same school. || أختي وأنا نذهب إلى المدرسة نفسها.
What a [coincidence]! My name is Omar too! || يا لها من مصادفة! اسمي عمر أيضًا!
We've got a lot in [common]. || بيننا أشياء كثيرة مشتركة.
~~~

## التنغيم

| الجملة | الصوت |
|---|---|
| [[Me TOO! ↘]] | القوة على [[too]]، والصوت ينزل |
| [[Me NEIther! ↘]] | القوة على أول [[neither]] |
| [[No WAY! ↘]] | القوة على [[way]]. دهشة سعيدة، لا رفض |
| [[What a coINcidence! ↘]] | القوة على المقطع الثاني |
| [[Really? ↗]] | يصعد: أنا مهتم، أكمل |

- **[[coincidence]]** /kəʊˈɪnsɪdəns/: أربعة مقاطع: «كو-إن-سِ-دنس». لا تنطق الـ c مثل k في آخرها.
- [[No way!]] بصوت غاضب ومستوٍ معناها «مستحيل، لن أفعل». الصوت هو الذي يفرّق بين المعنيين.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In "Me too!", your voice is strongest on ___. || في هذه الجملة تكون القوة على…
- me
- too *
- both words
> [[Me TOO!]] والصوت ينزل بعدها.
? "I grew up in Tanta." "No way! Me too!" The second speaker is ___. || المتكلم الثاني…
- happy and surprised *
- angry
- bored
> [[No way!]] هنا دهشة سعيدة، والدليل [[Me too!]] بعدها.
~~~

## مقارنة بالعربية

- «وأنا أيضًا» و «ولا أنا» ← [[Me too]] و [[Me neither]]. لا تترجم كلمة كلمة: [[I also]] وحدها ليست جوابًا.
- «نفس المدرسة» ← [[the same school]]. العربية بلا «الـ» قبل «نفس»، والإنجليزية تحتاج [[the]].
- «بيننا أشياء مشتركة» ← [[We've got a lot in common]]، لا [[between us]].
- في العربية نبحث عن المشترك بسؤال «من أي عائلة أنت؟». مع الإنجليز ابدأ بالمكان، والهوايات، والدراسة، والطعام. العائلة والراتب والدين تأتي حين تعرفه أكثر.
- الصمت بعد جملة الشخص الآخر يبدو عدم اهتمام. حتى إن لم تفهم كل شيء، قل [[Really?]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My cousin and I work in ___ office. || ابن عمي وأنا نعمل في … المكتب.
- same
- the same *
- a same
> [[the]] تأتي قبل [[same]].
? You meet a new classmate. The best first question is: "___" || تقابل زميلًا جديدًا. أفضل سؤال أول:
- How much do you earn?
- Why aren't you married?
- Do you live near here? *
> المكان بداية آمنة. الراتب والزواج أسئلة خاصة.
~~~

## الكلمات

~~~words المشترك والمختلف
a coincidence, coincidences | مصادفة | What a coincidence! We've got the same bag. | يا لها من مصادفة! عندنا الحقيبة نفسها.
in common | مشترك (بين اثنين أو أكثر) | We've got a lot in common. | بيننا أشياء كثيرة مشتركة.
No way! | غير معقول! (للدهشة)، مستحيل! (للرفض) | No way! You know my brother? | غير معقول! أنت تعرف أخي؟
Same here! | وأنا كذلك! (بين الأصدقاء) | Same here! I love chocolate too. | وأنا كذلك! أحب الشوكولاتة أيضًا.
by the sea | على البحر، قرب البحر | They live in a small house by the sea. | يسكنون في بيت صغير قرب البحر.
~~~

## اقرأ: رسالة عمر إلى أخته

~~~read From: Omar
Hi Mona, || مرحبًا يا منى،
How are things at home? I'm fine, and I've got a funny story for you. || كيف الأحوال في البيت؟ أنا بخير، وعندي لكِ قصة مضحكة.
There's a girl in my evening class. Her name is Amy, and she's very friendly. We had coffee on Wednesday, and we've got a lot in common. We both grew up by the sea, we both hate being late, and we both love old films. || في فصلي المسائي فتاة اسمها إيمي، وهي ودودة جدًّا. شربنا القهوة يوم الأربعاء، وبيننا أشياء كثيرة مشتركة. كلانا نشأ قرب البحر، وكلانا يكره التأخر، وكلانا يحب الأفلام القديمة.
Then I told her about my flatmate, Jack. I said he was funny but a bit lazy. And do you know what? Jack is her twin brother! My face went red, but Amy laughed. || ثم حدّثتها عن زميلي في السكن، جاك. قلتُ إنه مرح لكنه كسول بعض الشيء. وهل تعرفين ماذا؟ جاك أخوها التوأم! احمرّ وجهي، لكن إيمي ضحكت.
Now all three of us have coffee together every week. Amy is always early, I'm always early, and Jack is always late! || والآن نشرب القهوة نحن الثلاثة معًا كل أسبوع. إيمي تأتي مبكرًا دائمًا، وأنا آتي مبكرًا دائمًا، وجاك يتأخر دائمًا!
Write soon, Omar || اكتبي إليّ قريبًا، عمر
? What is the best title for this email? || ما أفضل عنوان لهذه الرسالة؟
- My new job || عملي الجديد
- A small world * || العالم صغير
- A bad day at school || يوم سيئ في المدرسة
? How did Amy feel about Omar's words? || كيف كان شعور إيمي من كلام عمر؟
- She thought it was funny. * || وجدته مضحكًا.
- She was upset. || انزعجت.
- She didn't understand. || لم تفهم.
? Who comes to the cafe last every week? || من يأتي إلى المقهى آخرًا كل أسبوع؟
- Amy || إيمي
- Omar || عمر
- Jack * || جاك
~~~

**السؤال الأول:** [[It's a small world!]] جملة يقولها الإنجليز حين يكتشفون أنهم يعرفون الشخص نفسه، مثل «الدنيا صغيرة» عندنا.

## قل بصوتك: أنت عمر

شغّل المحادثة، وتوقّف قبل كل جملة لعمر وقلها أنت:

~~~speak أنت عمر
m: Hi, Amy. I'm always early. I hate being late. || مرحبًا يا إيمي. أنا آتي مبكرًا دائمًا. أكره التأخر.
m: Yes, I am. I'm from Alexandria. I grew up by the sea. || نعم. أنا من الإسكندرية. نشأتُ قرب البحر.
m: What a coincidence! Do you miss it? || يا لها من مصادفة! هل تشتاقين إليها؟
m: Yes, it is. I share a flat in Park Street with another student. || نعم. أتقاسم شقة في شارع بارك مع طالب آخر.
m: Wait a minute. My flatmate always says that! || لحظة. زميلي في السكن يقول ذلك دائمًا!
m: We do now! And we've got a lot in common. || الآن نعم! وبيننا أشياء كثيرة مشتركة.
~~~

**ثم اجعلها عنك:** أعد الجمل نفسها بمعلوماتك: عادتك ([[I'm always early / late]])، ومدينتك ([[I'm from…, I grew up…]])، ومع من تسكن. غيّر المعلومات فقط، واترك الهيكل كما هو.

## إملاء

~~~dictate
m: Hi, Amy. I'm always early. I hate being late.
f: No way! I grew up by the sea too, in Brighton.
m: What a coincidence! Do you miss it?
f: A little. He's tall and thin, with curly red hair.
m: We do now! And we've got a lot in common.
~~~

## من الحياة الحقيقية

مقابلات في الشارع مع أصدقاء حقيقيين. الكلام أسرع من مستواك، وهذا طبيعي: لا تحاول أن تفهم كل كلمة، وشغّل النص المكتوب ([[subtitles]]) حين تحتاج إليه.

~~~yt fEacJtQbTko Asking FRIENDS in BRIGHTON How They Met (Easy English 182)
- **قبل المشاهدة:** خمّن ٣ أماكن يلتقي فيها الأصدقاء أول مرة، واكتبها بالإنجليزية: [[at school, at work, …]]
- **أثناء المشاهدة:** ضع علامة أمام كل عبارة تسمعها: [[me too]]، [[we both]]، [[the same]]، [[in common]]، [[really]]. قد لا تسمعها كلها.
- **بعد المشاهدة:** اكتب ٣ كلمات جديدة، ثم شاهد دقيقة واحدة مرة ثانية مع النص المكتوب. وقل عن صديق لك: [[We met at…]] و [[We both…]]
~~~`,
          deep: {
            why: R`في CEFR A2 بندان عن هذا بالضبط: أن تقيم علاقة اجتماعية (تحية وتعارف وشكر)، وأن تبدأ محادثة قصيرة وتُبقيها حيّة وتنهيها بأساليب بسيطة. وفي امتحان الكلام في A2 Key تتحاور مع متقدّم آخر، ومعيار «التواصل التفاعلي» في دليل الامتحان ينظر إلى هذا: أن تقول أكثر من الحد الأدنى ردًّا على ما قاله زميلك، أو أن تسأله سؤالًا.`,
            how: R`ردّ سريع، ثم معلومتك، ثم سؤال. [[Me too! I'm from the coast. Do you miss it?]] ثلاث جمل قصيرة، والحديث يستمر.`,
            when: R`أول يوم في فصل أو عمل، مع زميل سكن جديد، في القطار، في حفل، وفي الجزء الثاني من امتحان الكلام حين تتحدث مع زميلك.`,
            mistakes: R`- [[I also!]] جوابًا وحده: الصواب [[Me too!]]
- [[Me too]] بعد النفي ([[I don't smoke. Me too.]]): الصواب [[Me neither.]]
- [[We are both like football]]: الصواب [[We both like football.]]
- [[We are in same class]]: الصواب [[We're in the same class.]]
- [[We have many common things]]: الطبيعي [[We've got a lot in common.]]`
          },
          try: R`فكّر في صديق لك، وقل ٣ أشياء مشتركة بينكما: [[We both…]] و [[We're both…]] و [[We went to the same…]]`,
          practice: [
            { lvl: 'سريع', t: R`**Me too or Me neither?** اختر الردّ على من يقول: (١) [[I love the sea.]] (٢) [[I don't eat meat.]] (٣) [[I'm tired today.]] (٤) [[I can't swim.]] (٥) [[I hate Mondays.]]`,
              done: R`٥ ردود صحيحة`,
              sol: R`~~~en
f: I love the sea. || أحب البحر.
m: Me too! || (١) وأنا أيضًا! (جملة مثبتة)
f: I don't eat meat. || لا آكل اللحم.
m: Me neither. || (٢) ولا أنا. (جملة منفية: don't)
f: I'm tired today. || أنا متعبة اليوم.
m: Me too. || (٣) وأنا أيضًا. (مثبتة)
f: I can't swim. || لا أستطيع السباحة.
m: Me neither. || (٤) ولا أنا. (منفية: can't)
f: I hate Mondays. || أكره أيام الاثنين.
m: Me too! || (٥) وأنا أيضًا! (مثبتة)
~~~

**الفخ في (٥):** [[hate]] معناها سلبي، لكن الجملة مثبتة في شكلها: لا [[not]] فيها، فالردّ [[Me too]].` },
            { lvl: 'سريع', t: R`**Put *both* in the correct place.** ضع [[both]] في مكانها: (١) [[We are from Cairo.]] (٢) [[We like football.]] (٣) [[They have got curly hair.]] (٤) [[We work at night.]] (٥) [[My sisters are very shy.]]`,
              done: R`٥ جمل و [[both]] في المكان الصحيح`,
              sol: R`~~~en
We're both from Cairo. || (١) كلانا من القاهرة. (بعد are)
We both like football. || (٢) كلانا يحب كرة القدم. (قبل الفعل)
They've both got curly hair. || (٣) شعر كليهما مجعّد. (بعد have)
We both work at night. || (٤) كلانا يعمل ليلًا. (قبل الفعل)
My sisters are both very shy. || (٥) أختاي كلتاهما خجولتان جدًّا. (بعد are)
~~~

وتصح أيضًا [[Both my sisters are very shy.]] في (٥): هنا [[both]] مع الاسم في أول الجملة.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes.** في كل جملة خطأ واحد: (١) [[We are both like tea.]] (٢) [[He lives in same street.]] (٣) [[A: I don't drink coffee. B: Me too.]] (٤) [[We've got a lot common.]] (٥) [[What coincidence!]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
We both like tea. || (١) كلانا يحب الشاي. (فعل عادي، فلا are)
He lives in the same street. || (٢) يسكن في الشارع نفسه. (the same)
f: I don't drink coffee. || لا أشرب القهوة.
m: Me neither. || (٣) ولا أنا. (بعد النفي)
We've got a lot in common. || (٤) بيننا أشياء كثيرة مشتركة. (in common)
What a coincidence! || (٥) يا لها من مصادفة! (What a + اسم مفرد)
~~~` },
            { lvl: 'تطبيق', t: R`**Put the conversation in order.** رتّب الجمل لتصير محادثة: (A) [[In Manchester? No way! I studied there too!]] (B) [[Hi. Is anyone sitting here?]] (C) [[What a coincidence! Which year?]] (D) [[No, please sit down. Are you a student here?]] (E) [[Yes, but I studied in Manchester before.]]`,
              done: R`الترتيب: B, D, E, A, C`,
              sol: R`~~~en
m: Hi. Is anyone sitting here? || (١) مرحبًا. هل يجلس أحد هنا؟ (B)
f: No, please sit down. Are you a student here? || (٢) لا، تفضّل بالجلوس. هل أنت طالب هنا؟ (D)
m: Yes, but I studied in Manchester before. || (٣) نعم، لكنني درستُ في مانشستر من قبل. (E)
f: In Manchester? No way! I studied there too! || (٤) في مانشستر؟ غير معقول! وأنا درستُ هناك أيضًا! (A)
m: What a coincidence! Which year? || (٥) يا لها من مصادفة! في أي سنة؟ (C)
~~~

**كيف تعرف:** [[In Manchester?]] تكرّر كلمة من الجملة التي قبلها، و [[What a coincidence!]] لا تأتي إلا بعد أن يظهر التشابه.` },
            { lvl: 'تطبيق', t: R`**Read about two people and complete the sentences.** اقرأ ثم أكمل بكلمة واحدة: [[Hana: 24, teacher, from Luxor, loves cats, doesn't drink tea.]] [[Kate: 24, nurse, from Leeds, loves cats, doesn't drink tea.]] (١) [[They're … twenty-four.]] (٢) [[They … love cats.]] (٣) [[Hana doesn't drink tea. Kate doesn't …]] (٤) [[They're from … countries.]] (عكس [[the same]])`,
              done: R`[[both, both, either, different]]`,
              sol: R`~~~en
They're both twenty-four. || (١) كلتاهما في الرابعة والعشرين. (بعد are)
They both love cats. || (٢) كلتاهما تحب القطط. (قبل الفعل)
Hana doesn't drink tea. Kate doesn't either. || (٣) هناء لا تشرب الشاي. ولا كيت أيضًا. (either بعد النفي)
They're from different countries. || (٤) هما من بلدين مختلفين. (مصر وإنجلترا)
~~~

**الخطأ الشائع:** [[Kate doesn't too]]. بعد النفي [[either]]، لا [[too]].` },
            { lvl: 'تحدي', t: R`**Write a conversation.** أنت في قطار بجانب شخص لا تعرفه. اكتب محادثة من ٨ جمل على الأقل تجدان فيها **شيئين** مشتركين و**شيئًا واحدًا** مختلفًا. استعمل [[Me too / Same here]] و [[What a coincidence]] و [[both]] و [[the opposite]].`,
              done: R`٨ جمل، شيئان مشتركان وشيء مختلف، وسؤال بعد كل ردّ تقريبًا`,
              sol: R`~~~en On the train
f: Excuse me, is this the train to York? || عفوًا، هل هذا هو القطار المتجه إلى يورك؟
m: Yes, it is. I'm going to York too. || نعم. وأنا أيضًا ذاهب إلى يورك.
f: Oh, good. Do you live there? || آه، جيد. هل تسكن هناك؟
m: No, I'm visiting my grandmother. || لا، أزور جدتي.
f: What a coincidence! I'm visiting my grandmother too! || يا لها من مصادفة! وأنا أيضًا أزور جدتي!
m: No way! Does she cook too much food? || غير معقول! هل تطبخ طعامًا كثيرًا جدًّا؟
f: Always! We both need a big bag for the food! || دائمًا! كلانا يحتاج إلى حقيبة كبيرة للطعام!
m: Do you like long journeys? || هل تحبين الرحلات الطويلة؟
f: No, I get bored. And you? || لا، أشعر بالملل. وأنت؟
m: I'm the opposite! I love trains. || أنا عكسكِ! أحب القطارات.
~~~

**قيّم نفسك:** (١) هل بعد كل خبر ردّ قصير؟ (٢) هل [[both]] في مكانها؟ (٣) هل انتهى الاختلاف بلطف؟ (٤) هل في المحادثة ٣ أسئلة على الأقل؟` },
          ],
          ref: [
            { t: "CEFR Companion Volume: descriptors (Conversation, Turntaking, A2)", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
            { t: "Cambridge Grammar: Both", url: "https://dictionary.cambridge.org/grammar/british-grammar/both" },
            { t: "Cambridge Grammar: Neither, neither … nor and not … either", url: "https://dictionary.cambridge.org/grammar/british-grammar/neither-neither-nor-and-not-either" },
            { t: "A2 Key handbook for teachers: Speaking (Interactive Communication)", url: "https://www.cambridgeenglish.org/Images/504505-a2-key-handbook-2020.pdf" },
          ],
        },
        {
          cmd: "Exam: talk about yourself",
          title: "تدريب الامتحان: عن نفسك",
          pre: ["ena1/Exam: introduce yourself", "ena2/What is she like?", "ena2/I live here, but I'm staying there", "ena2/Whose is this?", "ena2/You're new here, aren't you?"],
          desc: R`الوحدة كلها بشكل الامتحان. في A1 كان المطلوب اسمك وتهجئته وبلدك. في A2 يزيد المطلوب: تاريخ الميلاد ومكانه، والمهنة، والعائلة، وحياتك اليومية، ثم «حدّثني عن…» لمدة نصف دقيقة أو أكثر، ورسالة قصيرة تعرّف فيها بنفسك.

هنا تتعرّف على شكل هذا الجزء في أربعة امتحانات (Cambridge A2 Key و LanguageCert Access و Trinity GESE و Pearson Level 1)، ونماذج إجابات، وقائمة تراجع بها نفسك، ومعايير التصحيح.`,
          teach: R`## شكل هذا الجزء في كل امتحان

| الامتحان | ماذا يحدث | الوقت |
|---|---|---|
| **Cambridge A2 Key**، Speaking Part 1 | المرحلة الأولى: اسمك، وهل تعمل أم تدرس، ومن أين أنت، وأين تسكن. المرحلة الثانية: سؤالان قصيران عن موضوع يومي، ثم «[[Tell me something about…]]» | الجزء ٣–٤ دقائق، والامتحان ٨–١٠ دقائق مع متقدّم آخر |
| **LanguageCert Access (A2)**، Speaking Part 1 | يطلب تهجئة اسم العائلة، ثم بلدك، ثم حتى ٥ أسئلة من موضوعات مثل البيانات الشخصية والعائلة والعمل | الامتحان كله ٩ دقائق؛ النجاح ٢٥ من ٥٠، والنجاح بتفوّق ٣٥ |
| **Trinity GESE Grade 3 (A2.1)** | محادثة عن عملك وبيتك والطقس ووقت فراغك والمواعيد والتواريخ | حتى ٧ دقائق |
| **Trinity GESE Grade 4 (A2.2)** | موضوع تحضّره أنت وتتكلم فيه، ثم محادثة في موضوعين يختارهما الممتحن | ١٠ دقائق (٥ + ٥) |
| **Pearson Level 1** | لا يوجد جزء «عن نفسك» في الكلام (فيه وصف صورة ودور تمثيلي). البيانات الشخصية تأتي في الكتابة: رسالة من ٥٠ إلى ٧٠ كلمة | الكلام ٣ دقائق ونصف |

المصدر: دليل كل امتحان (في المراجع أسفل الدرس). ودليل A2 Key يقول إن هذا الجزء مصمَّم ليهدّئ المتقدّمين، وإن المطلوب أن تستمع جيدًا وتعطي إجابات مناسبة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Do you work or are you a student? ___ || هل تعمل أم أنت طالب؟
- Yes, I do.
- I'm a student. I study engineering. *
- I'm working.
> سؤال فيه [[or]] لا يُجاب بـ [[Yes]]. اختر واحدًا وأضف معلومة.
? Where do you come from? I ___ from Egypt, from Tanta. || من أين أنت؟ أنا من مصر، من طنطا.
- come *
- am coming
- came
> [[come from]] هنا = أصلك، فهو بسيط لا مستمر (الدرس ١.٣). و [[I'm coming from…]] تعني أنك آتٍ الآن من مكان.
~~~

## استمع: الجزء الأول كاملًا

حوار بشكل A2 Key Part 1. لاحظ أن الإجابات قصيرة في المرحلة الأولى، وأطول بعد «[[Tell me something about…]]».

~~~en Examiner=f Karim=m
Examiner: Good morning. What's your name? || صباح الخير. ما اسمك؟
Karim: Good morning. My name is Karim Adel. || صباح الخير. اسمي كريم عادل.
Examiner: Karim, do you work or are you a student? || يا كريم، هل تعمل أم أنت طالب؟
Karim: I work. I'm a nurse in a hospital. || أعمل. أنا ممرّض في مستشفى.
Examiner: Where do you come from? || من أين أنت؟
Karim: I'm from Egypt. I was born in Tanta. || من مصر. وُلدتُ في طنطا.
Examiner: And where do you live? || وأين تسكن؟
Karim: I live in Alexandria now, near the sea. || أسكن في الإسكندرية الآن، قرب البحر.
Examiner: Now let's talk about family. Who do you live with? || لنتكلّم الآن عن العائلة. مع من تسكن؟
Karim: I live with my wife and our two kids. || أسكن مع زوجتي وطفلينا.
Examiner: What do you do with your family at the weekend? || ماذا تفعل مع عائلتك في عطلة نهاية الأسبوع؟
Karim: We normally visit my parents. My mother cooks a big lunch. || نزور والديّ عادةً. أمي تطبخ غداءً كبيرًا.
Examiner: Please tell me something about one person in your family. || من فضلك حدّثني عن شخص واحد في عائلتك.
Karim: I'd like to talk about my sister, Mona. She's thirty, and she's a teacher. || أحب أن أتكلّم عن أختي منى. عمرها ثلاثون عامًا، وهي معلّمة.
Karim: She's very creative. She makes games for her students. || إنها مبدعة جدًّا. تصنع ألعابًا لطلابها.
Karim: She's a bit serious at work, but at home she's really funny. || جادّة قليلًا في العمل، لكنها في البيت مرحة جدًّا.
Karim: This month she's staying with us, because she's painting her flat. || هذا الشهر تقيم عندنا، لأنها تطلي شقتها.
Examiner: Thank you. || شكرًا.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Karim ___ in Tanta. || كريم … في طنطا.
- lives
- was born *
- works
> [[I was born in Tanta]]، و [[I live in Alexandria now]].
? Mona is staying with Karim ___. || تقيم منى عند كريم …
- every weekend
- this month *
- all the time
> [[This month she's staying with us]]: مستمر لأنها فترة مؤقتة.
~~~

## الكلمات

~~~words البيانات الشخصية
an occupation, occupations | المهنة (في الاستمارات) | What's your occupation? | ما مهنتك؟
a first name, first names | الاسم الأول | My first name is Nour. | اسمي الأول نور.
birth | الولادة، الميلاد | Write your date of birth here. | اكتب تاريخ ميلادك هنا.
a profile, profiles | ملف تعريفي، نبذة شخصية | She wrote a short profile for the website. | كتبت نبذة قصيرة عن نفسها للموقع.
details | البيانات، التفاصيل | Please write your details on the form. | اكتب بياناتك في الاستمارة من فضلك.
an ID card, ID cards | بطاقة الهوية | Can I see your ID card, please? | هل أستطيع أن أرى بطاقة هويتك من فضلك؟
teenage | مراهق، في سنّ المراهقة | They have two teenage sons. | لهما ابنان مراهقان.
adult | بالغ، راشد | Adult tickets are ten pounds. | تذكرة البالغ بعشرة جنيهات.
identify | يتعرّف على، يحدّد هوية | Can you identify the man in this photo? | هل تستطيع أن تتعرّف على الرجل في هذه الصورة؟
a housewife, housewives | ربّة منزل | My mother is a housewife. | أمي ربّة منزل.
~~~

[[teenage]] صفة قبل اسم: [[a teenage boy]]. والشخص نفسه [[a teenager]]: من ١٣ إلى ١٩ سنة، أي الأعمار التي تنتهي بـ [[teen]].

~~~fill Complete the sentences. (أكمل الجمل)
Please write your [occupation/job] on the form: teacher, nurse, student… || من فضلك اكتب مهنتك في الاستمارة: معلّم، ممرّض، طالب…
Date of [birth]: 5 March 2001. || تاريخ الميلاد: ٥ مارس ٢٠٠١.
My mother doesn't work outside the home. She's a [housewife]. || أمي لا تعمل خارج البيت. إنها ربّة منزل.
You need an [ID card/identity card] to open a bank account. || تحتاج إلى بطاقة هوية لتفتح حسابًا في البنك.
~~~

## البيانات الشخصية: الميلاد والعمر والعنوان

| السؤال | الجواب |
|---|---|
| [[When were you born?]] | [[I was born in 1998.]] / [[I was born on the fifth of March, 2001.]] |
| [[Where were you born?]] | [[I was born in Tanta.]] |
| [[What's your date of birth?]] | [[It's the fifth of March, 2001.]] |
| [[How old are you?]] | [[I'm twenty-four.]] |
| [[What's your address?]] | [[It's 12 Nile Street, Giza.]] |
| [[What do you do?]] / [[What's your occupation?]] | [[I'm a nurse.]] / [[I'm a housewife.]] / [[I'm a student.]] |

- **«وُلدتُ» دائمًا بـ [[was born]]:** [[I born]] و [[I'm born]] خطأ.
- **حروف الجر:** [[in]] مع السنة والشهر والمدينة ([[in 1998]]، [[in March]]، [[in Tanta]])، و [[on]] مع اليوم الكامل ([[on the fifth of March]]).
- **التاريخ البريطاني:** اليوم ثم الشهر: ٥/٣/٢٠٠١ = [[the fifth of March]]. والسنة ٢٠٠١ تُقرأ [[two thousand and one]]، و ١٩٩٨ تُقرأ [[nineteen ninety-eight]].

~~~fill Complete the sentences. (أكمل الجمل)
I was born [in] 1998. || وُلدتُ سنة ١٩٩٨.
I was born [on] the fifth of March. || وُلدتُ في الخامس من مارس.
Where [were] you born? || أين وُلدت؟
My brother (be born) [was born] in Luxor. || وُلد أخي في الأقصر.
~~~

## الجنسية والأصل

| تريد أن تقول | بالإنجليزية |
|---|---|
| بلدك | [[I'm from Egypt.]] |
| جنسيتك (صفة) | [[I'm Egyptian.]] |
| أصلك غير مكان سكنك | [[I'm from Aswan originally, but I live in Cairo.]] |
| نشأتك | [[I grew up in a small village near Minya.]] |
| أصل عائلتك | [[My family is from Sudan, but I was born in Egypt.]] |

[[originally]] = في الأصل. ومكانها غالبًا قبل [[from]] ([[I'm originally from Aswan.]]) أو آخر الجملة ([[I'm from Aswan originally.]]).

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'm ___. || أنا مصري.
- Egypt
- Egyptian *
- from Egyptian
> الجنسية صفة: [[Egyptian]]. و [[from]] يأتي بعدها اسم البلد: [[from Egypt]].
? I ___ in a small village, but now I live in Cairo. || نشأتُ في قرية صغيرة، لكني أسكن الآن في القاهرة.
- grew up *
- was grow up
- growed up
> [[grow up]] ماضيه [[grew up]] (الدرس ١.٣)، بلا [[was]].
~~~

## «Tell me something about…»: نصف دقيقة متّصلة

في المرحلة الثانية من A2 Key، وفي LanguageCert و Trinity، يطلب الممتحن كلامًا أطول من جملة. هذه طريقة من ٤ خطوات تكفي لنصف دقيقة:

| الخطوة | مثال (عن صديق) |
|---|---|
| ١. من؟ | [[I'd like to talk about my friend Ali. He's my neighbour.]] |
| ٢. الشكل أو البيانات | [[He's twenty-five, and he's tall with curly hair.]] |
| ٣. الطبع مع دليل | [[He's very kind. He always helps old people in our street.]] |
| ٤. العادي والآن | [[He normally works in a bank, but this year he's studying in London.]] |

هذه الخطوات هي دروس الوحدة كلها: الطبع (١.١)، والشكل (١.٢)، والزمنان (١.٣). و [[I'd like to talk about…]] جملة محفوظة تبدأ بها (قاعدتها [[would like]] من A1).

~~~order Put the words in order. (رتّب الكلمات)
I'd / like / to / talk / about / my / sister. || أحب أن أتكلّم عن أختي.
She's / tall / with / long / curly / hair. || إنها طويلة وشعرها طويل مجعّد.
She / normally / works / in / a / bank. || تعمل عادةً في بنك.
~~~

## تسأل أنت أيضًا

في Trinity (Grade 3 و Grade 4) يجب أن تسأل الممتحن سؤالًا واحدًا على الأقل، وفي المحادثات مع زميل تتبادلان الأسئلة. هذه أسئلة البيانات الشخصية بالترتيب الصحيح:

| تريد أن تعرف | السؤال |
|---|---|
| مكان الميلاد | [[Where were you born?]] |
| السكن | [[Where do you live?]] |
| العمل | [[What do you do?]] |
| العائلة | [[Have you got any brothers or sisters?]] |
| الحالة الاجتماعية (سؤال شخصي: لا تسأل الممتحن عنه) | [[Are you married?]] |
| ما يحب | [[What do you like doing at the weekend?]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ born? || أين وُلدت؟
- Where you were
- Where were you *
- Where did you
> في السؤال يأتي [[were]] قبل [[you]]: [[Where were you born?]]
? What ___? I'm a nurse. || ما عملك؟ أنا ممرّض.
- are you doing
- do you do *
- you do
> [[What do you do?]] = ما مهنتك. و [[What are you doing?]] = ماذا تفعل الآن.
? ___ any brothers or sisters? || هل لك إخوة أو أخوات؟
- Have you got *
- Do you have got
- Are you have
> [[Have you got…?]] أو [[Do you have…?]]، ولا تجتمع [[do]] مع [[got]].
~~~

## جمل محفوظة: متى تنفع ومتى تضرّ

دليل A2 Key ينصح بألّا تحفظ فقرة كاملة: ستبدو غير طبيعية، وغالبًا لن تجيب عن السؤال المطروح. المفيد أن تحفظ **جملًا قصيرة** تبدأ بها، وتكسب بها وقتًا:

~~~en جمل تبدأ بها
I'd like to talk about my brother. || أحب أن أتكلّم عن أخي.
Let me think… || دعني أفكّر…
That's a good question. || سؤال جيد.
Sorry, can you say that again, please? || عفوًا، هل يمكنك أن تعيد ذلك من فضلك؟
~~~

وطلب الإعادة لا يُنقص الدرجة عادةً، كما يقول دليل A2 Key.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Sorry, can you ___ that again, please? || عفوًا، هل يمكنك أن تعيد ذلك من فضلك؟
- say *
- tell
- speak
> [[say that again]] هي العبارة الثابتة. و [[tell]] تحتاج شخصًا بعدها: [[tell me]].
? Let me ___… || دعني أفكّر…
- think *
- to think
- thinking
> بعد [[let me]] يأتي الفعل في أصله بلا [[to]].
~~~

## الكتابة: رسالة تعرّف فيها بنفسك

| الامتحان | المهمة | الطول |
|---|---|---|
| A2 Key، Writing Part 6 | رسالة أو ملاحظة فيها ٣ نقاط مطلوبة | ٢٥ كلمة أو أكثر |
| LanguageCert Access، Writing 1 و 2 | ردّ على رسالة فيها ٣ أسئلة، ونص لقارئ محدّد | من ٣٠ إلى ٥٠ كلمة لكل منهما |
| Pearson Level 1، Section 8 | رسالة أو بطاقة أو مدوّنة | من ٥٠ إلى ٧٠ كلمة |

**المهمة:** ستبدأ دورة إنجليزية. اكتب رسالة إلى معلّمتك الجديدة [[Ms Taylor]]: (١) من أنت ومن أين، (٢) ماذا تعمل، (٣) لماذا تتعلّم الإنجليزية.

~~~en نموذج (٥٦ كلمة)
m: Dear Ms Taylor, || عزيزتي الأستاذة تايلور،
m: My name is Karim Adel, and I'm from Egypt. I was born in Tanta, but I live in Alexandria now. || اسمي كريم عادل، وأنا من مصر. وُلدتُ في طنطا، لكني أسكن في الإسكندرية الآن.
m: I'm a nurse in a big hospital, and I usually work at night. || أنا ممرّض في مستشفى كبير، وأعمل ليلًا عادةً.
m: I'm learning English because I want to work in the UK next year. See you on Monday! || أتعلّم الإنجليزية لأنني أريد أن أعمل في المملكة المتحدة السنة القادمة. أراكِ يوم الاثنين!
m: Best wishes, Karim || مع أطيب التمنيات، كريم
~~~

**قائمة المراجعة قبل التسليم:**

| السؤال | في النموذج |
|---|---|
| هل النقاط الثلاث موجودة؟ | من أين ([[from Egypt]])، والعمل ([[a nurse]])، والسبب ([[because I want…]]) |
| هل البداية والختام مناسبان؟ | [[Dear Ms Taylor]] و [[Best wishes]] |
| هل فيه أدوات ربط غير [[and]]؟ | [[but]] و [[because]] |
| هل الأزمنة صحيحة؟ | [[I was born]] و [[I live]] و [[I'm learning]] (فترة) |
| هل الطول مناسب؟ | ٥٦ كلمة: تناسب A2 Key (٢٥+) و Pearson (٥٠–٧٠)، لكنها أطول من حدّ LanguageCert (٣٠–٥٠)، فاحذف منها هناك جملة مثل [[I was born in Tanta, but I live in Alexandria now.]] لتصبح ٤٥ كلمة |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ Ms Taylor, || عزيزتي الأستاذة تايلور،
- Dear *
- Hello dear
- To
> بداية الرسالة [[Dear]] + الاسم.
? I'm learning English ___ I want to work in the UK. || أتعلّم الإنجليزية لأنني أريد أن أعمل في المملكة المتحدة.
- so
- because *
- but
> السبب بعد [[because]]. و [[so]] للنتيجة: [[I want to work in the UK, so I'm learning English.]]
~~~

## كيف تُقيَّم

| الامتحان | المعايير |
|---|---|
| A2 Key، الكلام | القواعد والمفردات، والنطق، والتواصل التفاعلي (من ٠ إلى ٥ لكل معيار)، ودرجة عامة من الممتحن الآخر |
| A2 Key، الكتابة Part 6 | المحتوى، والتنظيم، واللغة (من ٠ إلى ٥ لكل منها، والمجموع ١٥) |
| Pearson، الكتابة | المدى، والدقة، والترابط، والإملاء |

في دليل A2 Key نموذج حصل على ١٥ من ١٥ رغم أخطاء في أدوات التعريف، لأن الأخطاء لا تؤثّر في المعنى والنقاط الثلاث موجودة. ونموذج آخر حصل على ٢ فقط لأنه كتب عن شيء غير المطلوب. **النقاط المطلوبة أهم من الكلمات الصعبة.**

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Task: say where you live. Best answer: "___" || المطلوب: قل أين تسكن. أفضل جواب:
- I live in Giza, near the zoo. *
- My city is very beautiful.
- I like my city.
> الجواب الأول يجيب عن المطلوب بالضبط ويضيف تفصيلًا. الآخران لا يقولان أين تسكن.
? Task: say what you do. Best answer: "___" || المطلوب: قل ما عملك. أفضل جواب:
- I'm doing my homework.
- I'm an engineer in a car factory. *
- I do it every day.
> [[What do you do?]] سؤال عن المهنة، والجواب [[I'm a/an + مهنة]].
~~~

## قل بصوتك

استمع إلى كل سطر، ثم قل جملة مثلها عن نفسك:

~~~speak
My name is Karim Adel. That's A, D, E, L. || اسمي كريم عادل. أ، د، إ، ل.
I was born in Tanta, but I live in Alexandria now. || وُلدتُ في طنطا، لكني أسكن الآن في الإسكندرية.
I'm a nurse. I work in a hospital. || أنا ممرّض. أعمل في مستشفى.
I'd like to talk about my sister, Mona. || أحب أن أتكلّم عن أختي منى.
Sorry, can you say that again, please? || عفوًا، هل يمكنك أن تعيد ذلك من فضلك؟
~~~

## اقرأ: ملف شخصي

~~~read A profile on a language exchange website
Hi! I'm Laila. I'm from Sudan originally, but I grew up in Cairo. || مرحبًا! أنا ليلى. أصلي من السودان، لكني نشأتُ في القاهرة.
I was born in 1999, and I work in a university library. || وُلدتُ سنة ١٩٩٩، وأعمل في مكتبة جامعة.
I'm quite shy at first, but I love chatting online. || أنا خجولة إلى حدّ ما في البداية، لكني أحب الدردشة على الإنترنت.
I'm looking for a language partner. I can help you with Arabic! || أبحث عن شريك لغة. أستطيع أن أساعدك في العربية!
? Where did Laila grow up? || أين نشأت ليلى؟
- in Cairo * || في القاهرة
- in Sudan || في السودان
- at a university || في جامعة
? Where does Laila work? || أين تعمل ليلى؟
- in a school || في مدرسة
- in a hospital || في مستشفى
- in a library * || في مكتبة
? What is Laila like? || كيف طبع ليلى؟
- She's always very confident. || واثقة جدًّا دائمًا.
- She's a bit shy with new people. * || خجولة قليلًا مع الناس الجدد.
- She doesn't like talking. || لا تحب الكلام.
~~~

**الفخ في السؤال الأول:** النص يذكر [[Sudan]] أولًا، لكن [[originally]] تعني الأصل، و [[grew up]] تعني النشأة.

## استمع واختر الجواب المناسب

شكل LanguageCert Listening Part 2: تسمع سؤالًا، وتختار أنسب جواب.

~~~hear
f: Where were you born? || أين وُلدت؟
? Choose the answer. || اختر الجواب.
- In 2001. || سنة ٢٠٠١.
- In Luxor. * || في الأقصر.
- I'm twenty. || عمري عشرون عامًا.

m: What do you do? || ما عملك؟
? Choose the answer. || اختر الجواب.
- I'm an engineer. * || أنا مهندس.
- I'm reading a book. || أقرأ كتابًا.
- I do it every day. || أفعله كل يوم.

f: Tell me something about your best friend. || حدّثني عن أعزّ أصدقائك.
? Choose the answer. || اختر الجواب.
- Yes, I have. || نعم، لي.
- Her name is Hala, and she's very funny. * || اسمها هالة، وهي مرحة جدًّا.
- Thank you very much. || شكرًا جزيلًا.

m: Are you married? || هل أنتِ متزوّجة؟
? Choose the answer. || اختر الجواب.
- No, I'm single. * || لا، أنا عزباء.
- No, I don't. || لا، لا أفعل.
- Yes, I married. || نعم، تزوّجت.
~~~

**في السؤال الأخير:** [[Are you…?]] جوابها [[I am / I'm not]]، لا [[I don't]]. و [[Yes, I married]] لا يصلح هنا: السؤال بـ [[Are]] عن حالتك الآن، فالجواب [[Yes, I am]]. وعن حدث الزواج نفسه نقول [[I got married in 2020]].

## من الحياة الحقيقية: امتحان حقيقي

~~~yt j1VyqUDUv5A A2 Key Speaking test: Sthefhany and Fayza (Cambridge English)
- **قبل المشاهدة:** جهّز جوابك عن: اسمك، وعملك أو دراستك، ومن أين أنت، وأين تسكن.
- **أثناء المشاهدة:** شاهد الجزء الأول فقط. أوقف الفيديو بعد كل سؤال وأجب **أنت** قبل المتقدّمة.
- **بعد المشاهدة:** اكتب سؤال «[[Tell me something about…]]» الذي سمعته، وأجب عنه بالخطوات الأربع.
~~~`,
          deep: {
            why: R`الجزء الأول من الكلام هو الذي يهدّئك أو يوتّرك، وأسئلته معروفة مسبقًا. والبيانات الشخصية (الاسم، والعمر، والعنوان، وتاريخ الميلاد ومكانه، والجنسية، والمهنة) موضوع ثابت في قوائم LanguageCert Access و A2 Key. وخارج الامتحان هي نفسها: استمارة، ومقابلة عمل، وملف على موقع.`,
            how: R`جهّز معلوماتك لا فقرة محفوظة: جملة لكل سؤال من جدول «تسأل أنت أيضًا»، و ٤ خطوات لـ «[[Tell me something about…]]». ثم تدرّب على الأسئلة بترتيب عشوائي، وسجّل نفسك.`,
            when: R`قبل الامتحان بأسبوع: كل يوم جولة كلام كاملة بصوت عالٍ، ورسالة واحدة من ٥٠ كلمة. وفي الامتحان: أجب بجملة كاملة ومعلومة زائدة، واطلب الإعادة إن لم تسمع.`,
            mistakes: R`- [[I born in 1998]] أو [[I'm born in 1998]]: الصواب [[I was born in 1998]].
- [[I have 24 years]]: الصواب [[I'm twenty-four]].
- [[I'm from Egyptian]]: الصواب [[I'm from Egypt]] أو [[I'm Egyptian]].
- [[What are you doing?]] بمعنى «ما مهنتك؟»: الصواب [[What do you do?]]
- تحفظ فقرة وتقولها لأي سؤال: الممتحن يلاحظ أنك لم تجب عن السؤال.
- رسالة جميلة تنسى فيها نقطة من الثلاث: تخسر درجة المحتوى.`
          },
          try: R`اكتب الأسئلة الستة من جدول «تسأل أنت أيضًا» على أوراق صغيرة واخلطها. اسحب ورقة وأجب في أقل من ٥ ثوانٍ بجملتين: جواب ومعلومة زائدة.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the questions.** اكتب السؤال لكل جواب: (١) [[I was born in 1998.]] (٢) [[In Tanta.]] (عن مكان الميلاد) (٣) [[I'm a housewife.]] (٤) [[No, I'm single.]] (٥) [[Yes, I've got two brothers.]]`,
              done: R`٥ أسئلة صحيحة، كل منها ينتهي بـ [[?]]`,
              sol: R`~~~en
When were you born? || (١) متى وُلدت؟
Where were you born? || (٢) أين وُلدت؟
What do you do? || (٣) ما عملك؟
Are you married? || (٤) هل أنت متزوّج؟
Have you got any brothers or sisters? || (٥) هل لك إخوة أو أخوات؟
~~~

**إجابات أخرى صحيحة:** في (٣) [[What's your occupation?]]، وفي (٥) [[Do you have any brothers or sisters?]]. **والخطأ الشائع:** [[When you were born?]] بلا قلب: في السؤال [[were]] قبل [[you]].` },
            { lvl: 'سريع', t: R`**Complete the form.** اقرأ النص وأكمل الاستمارة: [[Hello! I'm Hoda Saleh. I was born in Luxor on the 12th of June, 1995. I'm Egyptian, and I'm a teacher. I live at 8 River Street, Giza.]] الخانات: [[First name, Surname, Date of birth, Place of birth, Nationality, Occupation, Address]].`,
              done: R`٧ خانات صحيحة`,
              sol: R`| الخانة | الجواب |
|---|---|
| [[First name]] | [[Hoda]] |
| [[Surname]] | [[Saleh]] |
| [[Date of birth]] | [[12/06/1995]] |
| [[Place of birth]] | [[Luxor]] |
| [[Nationality]] | [[Egyptian]] |
| [[Occupation]] | [[teacher]] |
| [[Address]] | [[8 River Street, Giza]] |

**ما يحتاج إلى انتباه:** التاريخ البريطاني اليوم قبل الشهر: [[12/06/1995]]. و [[Place of birth]] الأقصر، لا الجيزة التي تسكن فيها الآن.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes.** صحّح: (١) [[I born in Aswan.]] (٢) [[I have twenty-two years.]] (٣) [[I'm from Egyptian.]] (٤) [[I was born at 2003.]] (٥) [[My mother is housewife.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
I was born in Aswan. || (١) وُلدتُ في أسوان. (was born)
I'm twenty-two. || (٢) عمري اثنان وعشرون عامًا. (العمر بـ be)
I'm from Egypt. || (٣) أنا من مصر. (بعد from اسم البلد)
I was born in 2003. || (٤) وُلدتُ سنة ٢٠٠٣. (in مع السنة)
My mother is a housewife. || (٥) أمي ربّة منزل. (a قبل المهنة)
~~~

**في (٣) حلّ آخر:** [[I'm Egyptian.]] و **في (٢):** [[I'm twenty-two years old.]] صحيحة أيضًا.` },
            { lvl: 'تطبيق', t: R`**Put the email in order.** رتّب أسطر الرسالة: (أ) [[I'm learning English because I want to study in Canada.]] (ب) [[Dear Mr Brown,]] (ج) [[Best wishes, Salma]] (د) [[My name is Salma, and I'm from Mansoura.]] (هـ) [[I'm a student at university.]]`,
              done: R`الترتيب الصحيح للأسطر الخمسة`,
              sol: R`**الترتيب:** (ب) ← (د) ← (هـ) ← (أ) ← (ج)

~~~en
f: Dear Mr Brown, || عزيزي الأستاذ براون،
f: My name is Salma, and I'm from Mansoura. || اسمي سلمى، وأنا من المنصورة.
f: I'm a student at university. || أنا طالبة في الجامعة.
f: I'm learning English because I want to study in Canada. || أتعلّم الإنجليزية لأنني أريد أن أدرس في كندا.
f: Best wishes, Salma || مع أطيب التمنيات، سلمى
~~~

**لماذا:** البداية [[Dear]] والختام [[Best wishes]] ثابتان. وبينهما الترتيب الطبيعي: من أنت، ثم ماذا تعمل، ثم السبب. و (هـ) قبل (أ) هو الترتيب الأكثر طبيعية، لكن (أ) قبل (هـ) صحيح أيضًا: المهم أن تأتي [[Dear]] أولًا و [[Best wishes]] آخرًا.` },
            { lvl: 'تطبيق', t: R`**Listen and choose.** استمع إلى كل سؤال واختر أنسب جواب.`,
              done: R`٣ إجابات صحيحة`,
              sol: R`~~~hear
m: What's your date of birth? || ما تاريخ ميلادك؟
? Choose the answer. || اختر الجواب.
- In Cairo. || في القاهرة.
- The tenth of May, 2000. * || العاشر من مايو ٢٠٠٠.
- I'm a student. || أنا طالب.

f: Who do you live with? || مع من تسكن؟
? Choose the answer. || اختر الجواب.
- With my parents and my sister. * || مع والديّ وأختي.
- In a flat. || في شقة.
- Yes, I do. || نعم.

m: Where are you from originally? || من أين أنت في الأصل؟
? Choose the answer. || اختر الجواب.
- I'm from Aswan. * || من أسوان.
- I'm going home. || أنا ذاهب إلى البيت.
- It's very old. || إنه قديم جدًّا.
~~~

**الطريقة:** اسمع أول كلمة في السؤال: [[What's your date…]] ← تاريخ، [[Who]] ← أشخاص، [[Where]] ← مكان.` },
            { lvl: 'تحدي', t: R`**Do the full exam part.** (١) سجّل نفسك وأنت تجيب عن أسئلة الممتحنة في الحل، بلا ورقة ولا إعادة. (٢) اكتب رسالة من ٥٠ كلمة إلى معلّم جديد بالنقاط الثلاث في الدرس. ثم قيّم الاثنين بالمعايير.`,
              done: R`تسجيل كامل، ورسالة فيها النقاط الثلاث، ودرجة لكل معيار مكتوبة`,
              sol: R`~~~en Examiner=f أسئلة الممتحنة
Examiner: What's your name? Can you spell your surname? || ما اسمك؟ هل تستطيع تهجئة اسم عائلتك؟
Examiner: Where were you born? || أين وُلدت؟
Examiner: Do you work or are you a student? || هل تعمل أم أنت طالب؟
Examiner: Who do you live with? || مع من تسكن؟
Examiner: What do you normally do at the weekend? || ماذا تفعل عادةً في عطلة نهاية الأسبوع؟
Examiner: Please tell me something about your best friend. || من فضلك حدّثني عن أعزّ أصدقائك.
~~~

**نموذج جواب السؤال الأخير** (شخصية متخيّلة):

~~~en Hala=f
Hala: I'd like to talk about my friend Rana. We were classmates at school. || أحب أن أتكلّم عن صديقتي رنا. كنا زميلتين في المدرسة.
Hala: She's short with long dark hair, and she wears glasses. || قصيرة وشعرها طويل داكن، وتلبس نظارة.
Hala: She's very independent. She lives on her own and does everything herself. || مستقلة جدًّا. تعيش وحدها وتفعل كل شيء بنفسها.
Hala: She normally works in Cairo, but this month she's working in Dubai. || تعمل عادةً في القاهرة، لكنها هذا الشهر تعمل في دبي.
~~~

**قيّم نفسك** (من ٠ إلى ٥، مثل معايير A2 Key): القواعد والمفردات، والنطق، والتواصل (هل أجبت عن كل سؤال بجملة ومعلومة؟). وللرسالة: المحتوى (النقاط الثلاث)، والتنظيم (البداية والختام وأدوات الربط)، واللغة. هذا تقدير لنفسك بالمعايير نفسها، لا الدرجة الرسمية. ونموذج الرسالة في قسم «الكتابة» في الدرس.

**إن تعثّرت في سؤال:** سجّل هذا السؤال وحده ٣ مرات في اليوم التالي، لا الجزء كله.` },
          ],
          ref: [
            { t: "A2 Key handbook for teachers: Speaking Part 1، و Writing Part 6 وتصحيحها، ومعايير تقييم الكلام", url: "https://www.cambridgeenglish.org/Images/504505-a2-key-handbook-2020.pdf" },
            { t: "LanguageCert ESOL Speaking handbook: Part 1 في Access (A2)، ودرجات النجاح", url: "https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
            { t: "LanguageCert ESOL Listening, Reading, Writing handbook: شكل امتحان Access (A2)", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf" },
            { t: "Trinity GESE Guide for Teachers, Grades 4–6: Grade 4", url: "https://www.trinitycollege.com/resource?id=5649" },
            { t: "Trinity GESE Guide for Teachers, Grades 1–3: Grade 3", url: "https://www.trinitycollege.com/resource?id=5650" },
            { t: "Guide to Pearson English International Certificate Level 1: شكل الامتحان و Section 8", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-l1.pdf" },
          ],
        },
      ]
    },
  ]
});
