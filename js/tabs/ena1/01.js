// كورس الإنجليزي A1. نفس شكل كورس الألماني (js/tabs/dea1/01.js)، والـ fences من js/lang.js:
//   ~~~en [Lucy=f Tom=m] عنوان      سطور إنجليزي بصوت (و «Lucy: …» بصوتها، و «… || عربي» ترجمة تحت السطر)
//   ~~~words عنوان                  كروت: «a book, books | كتاب | I have a book. | عندي كتاب.» (العمود الرابع ترجمة المثال، وهو مطلوب)، وتدخل «اختبرني»
//   ~~~dictate و ~~~speak و ~~~hear و ~~~read و ~~~yt
// الصوت تسجيلات صاحب الموقع: node tools/de/de.js export --missing --lang en. المنهج: syllabus/en-a1.md.
// التوزيع والتغطية: syllabus/en-a1-map.js و node tools/lang/syllabus.js en-a1. الفاصلة العليا دائمًا ' العادية.
// cmd يجب أن يبقى فريدًا ولا يتغيّر (التقدم محفوظ به)، وداخل R`...` اكتب $__{ بدل ${ و $__bt بدل الـ backtick.

TAB("ena1", {
  label: "إنجليزي A1",
  prompt: "",
  levels: {"1":["A1.1: البداية","التعريف بالنفس، والفصل، والعائلة، واليوم، والطعام، والتسوّق"],"2":["A1.2: الحياة اليومية","البيت، والمواصلات، والصحة، والعمل والدراسة، ووقت الفراغ، والماضي، والخطط"],"3":["المراجعة والامتحانات","القواعد كلها في مكان واحد، وثلاثة امتحانات تجريبية كاملة: Pearson و LanguageCert و Trinity"]},
  categories: [
    {
      t: "تعرّف نفسك (Introducing yourself)",
      l: 1,
      n: R`أول خمس دقائق مع أي شخص جديد بالإنجليزية: تحيّيه، وتقول اسمك وتتهجّاه، ومن أين أنت، وأين تسكن، وما اللغات التي تتكلمها، وكم عمرك. وهذه أيضًا أول خطوة في امتحان المحادثة في LanguageCert و Trinity، وبداية الـ role play في Pearson.`,
      goal: [R`أن تحيّي وتودّع بالشكل الصحيح حسب الوقت والشخص، وتسأل «كيف حالك؟» وتجيب`, R`أن تعرّف نفسك في ٦ جمل: اسمك، وبلدك، وأين تسكن، ولغاتك، وعمرك، وعملك`, R`أن تستخدم [[am]] و [[is]] و [[are]] بشكل صحيح في الجملة المثبتة والنفي والسؤال`, R`أن تتهجّى اسمك وبريدك الإلكتروني، وتكتب اسمًا يتهجّاه لك شخص آخر`, R`أن تفرّق بأذنك وبلسانك بين [[p]] و [[b]]، و [[ship]] و [[sheep]]، و [[men]] و [[man]]`, R`أن تملأ استمارة بياناتك، وتجتاز أسئلة التعارف في امتحان المحادثة`],
      time: "نحو ٩ ساعات: ساعة لكل درس، والباقي للتمارين والمهام والتسجيل",
      projects: [
        { lvl: 'صغير', t: R`بطاقة تعريف بنفسك`, what: R`اكتب بطاقة تعريف من ٦ أسطر: اسمك، وبلدك، وجنسيتك، وأين تسكن، ولغاتك، وعمرك. اكتبها بيدك على ورقة، وعلّقها أمامك هذا الأسبوع.`,
          done: R`٦ أسطر، في كل سطر فعل، وكل اسم وبلد ولغة بحرف كبير، وقرأتها بصوت عالٍ دون توقف`,
          sol: R`**نموذج** (شخصية متخيَّلة):

~~~en About me
My name is Karim Mansour. || اسمي كريم منصور.
I'm from Egypt. || أنا من مصر.
I'm Egyptian. || أنا مصري.
I live in Alexandria. || أسكن في الإسكندرية.
I speak Arabic and a little English. || أتكلم العربية وقليلًا من الإنجليزية.
I'm twenty-four years old. || عمري ٢٤ سنة.
~~~

**لماذا هكذا:** أربعة أسطر من الستة فيها [[am]] أو [[is]]، والسطران الباقيان فيهما فعل آخر ([[live]] و [[speak]]). ولا يجتمعان أبدًا: [[I'm live]] خطأ.

**الخطأ الشائع:** [[I'm from Egyptian]]، و [[I have 24 years]]، و [[arabic]] بحرف صغير.` },
        { lvl: 'صغير', t: R`استمارة نادٍ أو مكتبة`, what: R`املأ هذه الاستمارة ببياناتك (أو ببيانات شخصية متخيَّلة) بحروف كبيرة: [[Title, First name, Surname, Age, Nationality, Address, Phone, Email]]. ثم تهجَّ بصوت عالٍ اسم العائلة والبريد الإلكتروني، وقل رقم الهاتف.`,
          done: R`٨ خانات مملوءة، والجنسية صحيحة، وتهجّيت البريد الإلكتروني بـ [[at]] و [[dot]]`,
          sol: R`**نموذج:**

| [[Title]] | [[First name]] | [[Surname]] | [[Age]] | [[Nationality]] | [[Address]] | [[Phone]] | [[Email]] |
|---|---|---|---|---|---|---|---|
| [[MS]] | [[NOUR]] | [[SAID]] | [[27]] | [[EGYPTIAN]] | [[5 HILL STREET, BATH]] | [[07700 900451]] | ‏[[nour.said@mail.com]] |

~~~en بصوت عالٍ
My surname is Said. S, A, I, D. || اسم عائلتي سعيد. إس، إيه، آي، دي.
My email is nour dot said at mail dot com. || بريدي الإلكتروني: نور دوت سعيد آت ميل دوت كوم.
My phone number is oh seven seven double oh, nine double oh, four five one. || رقم هاتفي 07700 900451.
~~~

**لماذا هكذا:** [[Nationality]] صفة ([[EGYPTIAN]])، أما البلد فمكانه العنوان. والعنوان يبدأ برقم البيت.

**الخطأ الشائع:** أن تكتب اسمك كله في [[First name]]، وتترك [[Surname]] فارغة.` },
        { lvl: 'متوسط', t: R`سجّل نفسك دقيقة`, what: R`سجّل نفسك بالهاتف دقيقة كاملة وأنت تعرّف نفسك لفصل جديد: تحية، واسمك وتهجئته، وعمرك، ومن أين أنت وفي أي جهة مدينتك، ولغاتك، ووداع. استمع إلى التسجيل، واكتب ٣ ملاحظات، ثم سجّل مرة أخرى.`,
          done: R`تسجيلان، والثاني أفضل في شيء محدد تستطيع أن تسمّيه`,
          sol: R`**نموذج بالصوت:**

~~~en Youssef=m
Youssef: Good morning! My name is Youssef Nabil. || صباح الخير! اسمي يوسف نبيل.
Youssef: My first name is Y, O, U, double S, E, F. || اسمي الأول: واي، أوه، يو، دبل إس، إي، إف.
Youssef: I'm thirty-one years old. || عمري ٣١ سنة.
Youssef: I'm from Aswan. It's a nice city in the south of Egypt. || أنا من أسوان. إنها مدينة جميلة في جنوب مصر.
Youssef: I live in Cairo now. || أسكن في القاهرة الآن.
Youssef: Arabic is my first language, and I speak a little French. || العربية لغتي الأم، وأتكلم قليلًا من الفرنسية.
Youssef: Nice to meet you! Thank you. || فرصة سعيدة! شكرًا.
~~~

**ابحث في تسجيلك عن:** (١) [[th]] في [[thirty]] و [[the]] و [[thank]]: هل خرج لسانك؟ (٢) هل [[live]] قصيرة؟ (٣) هل في كل جملة فاعل وفعل؟ (٤) هل توجد وقفة أطول من ٣ ثوانٍ؟

**لماذا تسجيلان:** التسجيل الأول يُريك الخطأ، والثاني يثبّت الصواب. من يسجّل مرة واحدة يعرف خطأه ولا يصحّحه.` },
        { lvl: 'متوسط', t: R`أول يوم في الدورة`, what: R`اكتب مشهدًا كاملًا (١٢ سطرًا على الأقل) لأول يوم في دورة: المعلّمة تسجّل الأسماء، وطالبان يتعارفان، وأحدهما يعرّف صديقه على الثالث. يجب أن يكون فيه تهجئة اسم، وسؤال عن البلد، ورقم، ووداع.`,
          done: R`١٢ سطرًا، و٣ أشخاص على الأقل، وفيه [[This is]]، وتهجئة، وكل الأسئلة بعلامة [[?]]`,
          sol: R`**نموذج:**

~~~en Ms_Clark=f Tarek=m Mia=f
Ms_Clark: Good morning! Welcome! I'm Ms Clark. || صباح الخير! أهلًا بكم! أنا الأستاذة كلارك.
Ms_Clark: What's your name, please? || ما اسمك من فضلك؟
Tarek: I'm Tarek Smith. No, sorry! Tarek Said. || أنا طارق سميث. لا، عفوًا! طارق سعيد.
Ms_Clark: How do you spell Tarek? || كيف تتهجّى «طارق»؟
Tarek: T, A, R, E, K. || تي، إيه، آر، إي، كيه.
Ms_Clark: Thank you, Tarek. You are number fifteen. || شكرًا يا طارق. رقمك ١٥.
Tarek: Fifteen or fifty? || خمسة عشر أم خمسون؟
Ms_Clark: Fifteen. One, five. || خمسة عشر. واحد، خمسة.
Mia: Hi, Tarek! I'm Mia. Where are you from? || أهلًا يا طارق! أنا ميا. من أين أنت؟
Tarek: I'm from Egypt. And you? || أنا من مصر. وأنتِ؟
Mia: I'm from Italy. This is my friend, Leo. He's from Brazil. || أنا من إيطاليا. هذا صديقي ليو. هو من البرازيل.
Tarek: Nice to meet you, Mia. Nice to meet you, Leo. || فرصة سعيدة يا ميا. فرصة سعيدة يا ليو.
Mia: See you later, Tarek! || أراك لاحقًا يا طارق!
Tarek: Bye! || إلى اللقاء!
~~~

**انظر إلى [[No, sorry!]]:** هذا اسمه تصحيح النفس، وهو مهارة مطلوبة في A1. أخطأت في كلمة؟ قل [[No, sorry]] ثم الصواب وأكمل.

**قيّم نفسك من ٦:** تحية مناسبة، تهجئة، رقم، سؤال عن البلد، [[This is]]، وداع.` },
        { lvl: 'كبير', test: 1, t: R`محاكاة امتحان المحادثة: الجزء الأول`, what: R`أدِّ الامتحان مع شخص آخر (أو وحدك بتشغيل الأسئلة): (١) ٩ أسئلة من جدول درس الامتحان بترتيب مختلط، (٢) تهجئة اسم غير اسمك، (٣) كتابة رقم هاتف وعنوان يُقالان لك، (٤) نصف دقيقة عن نفسك دون أسئلة. سجّل كل شيء، وقيّم نفسك بالمعايير الأربعة، وبعد ٣ أيام أعِد أضعف جزء.`,
          done: R`تسجيل كامل، ودرجة من ٣ مكتوبة لكل معيار، وإعادة بعد ٣ أيام بدرجة أعلى في معيار واحد على الأقل`,
          sol: R`**ورقة الممتحن** (أعطها لصديقك، أو شغّلها وأجب):

~~~en Examiner=m
Examiner: Good afternoon. How are you today? || مساء الخير. كيف حالك اليوم؟
Examiner: What languages do you speak? || ما اللغات التي تتكلمها؟
Examiner: Where do you live? || أين تسكن؟
Examiner: What's your surname? How do you spell it? || ما اسم عائلتك؟ وكيف تتهجّاه؟
Examiner: How old are you? || كم عمرك؟
Examiner: Please spell this name: Wilson. || تهجَّ هذا الاسم من فضلك: ويلسون.
Examiner: Please write: eighteen West Street. || اكتب من فضلك: ١٨ شارع ويست.
Examiner: Please write this number: oh seven seven double oh, nine double oh, seven eight three. || اكتب هذا الرقم: 07700 900783.
Examiner: Tell me about yourself. || حدّثني عن نفسك.
Examiner: Thank you. Goodbye. || شكرًا. مع السلامة.
~~~

**إجابات الأسئلة التي لها إجابة واحدة:** [[W, I, L, S, O, N]]، و [[18 West Street]]، و [[07700 900783]].

**نموذج لـ «حدّثني عن نفسك»:**

~~~en Mona=f
Mona: My name is Mona Fathy. I'm thirty-five years old. || اسمي منى فتحي. عمري ٣٥ سنة.
Mona: I'm from Luxor, in the south of Egypt. || أنا من الأقصر، في جنوب مصر.
Mona: I'm married, and I live in Cairo. || أنا متزوجة، وأسكن في القاهرة.
Mona: My first language is Arabic. I study English every day. || لغتي الأم العربية. أدرس الإنجليزية كل يوم.
~~~

**جدول التقييم:**

| المعيار | ٣ | ٢ | ١ |
|---|---|---|---|
| المطلوب | أجبت عن كل شيء | فاتك سؤال أو سؤالان | أجبت عن نصف الأسئلة فقط |
| القواعد | [[am/is/are]] صحيحة | خطآن أو ثلاثة | تجيب بكلمات منفردة |
| المفردات | البلد والجنسية واللغة صحيحة | خلطت واحدة | خلطتها كلها |
| النطق | يفهمك الغريب من أول مرة | طلب الإعادة مرة | طلبها كثيرًا |

**الوداع جزء من الامتحان:** ردّ [[Goodbye]] هو [[Goodbye. Thank you.]] لا تنصرف صامتًا.

**لماذا بعد ٣ أيام:** المراجعة المتباعدة تثبّت أكثر من ٣ مرات في يوم واحد.` },
        { lvl: 'فكرة', t: R`شريك لتبادل اللغات`, what: R`أنشئ ملفًا شخصيًا بالإنجليزية في تطبيق لتبادل اللغات: من ٤ إلى ٦ جمل عنك، وجملة تقول ما الذي تبحث عنه. ثم أرسل رسالة أولى إلى شخص يتعلم العربية.`,
          done: R`الملف الشخصي مكتوب دون مترجم، والرسالة الأولى أُرسلت، ورددت على الرد`,
          sol: R`~~~en Profile
f: Hi! I'm Dina. I'm from Egypt. || أهلًا! أنا دينا. أنا من مصر.
f: I live in Cairo. || أسكن في القاهرة.
f: My first language is Arabic, and I study English. || لغتي الأم العربية، وأدرس الإنجليزية.
f: Do you study Arabic? Write to me! || هل تدرس العربية؟ اكتب لي!
~~~

~~~en First message
f: Hi, Jack! How are you? I'm Dina from Cairo. || أهلًا يا جاك! كيف حالك؟ أنا دينا من القاهرة.
f: I speak Arabic, and you speak English. Great! || أنا أتكلم العربية، وأنت تتكلم الإنجليزية. رائع!
f: Where are you from? || من أين أنت؟
~~~

**لماذا تحصل هذه الرسالة على رد:** فيها اسمه، وسبب واضح، وتنتهي بسؤال سهل. أما [[Hi]] وحدها فلا يردّ عليها أحد.

**الأمان:** لا تكتب رقمك ولا عنوانك في الملف الشخصي، وأبقِ الحديث داخل التطبيق حتى تعرف الشخص. وإذا طلب أحد مالًا أو صورًا شخصية، فاحظره.` },
      ],
      items: [
        {
          cmd: "Hello! How are you?",
          title: "التحية والوداع، و «كيف حالك؟»",
          desc: R`التحية في الإنجليزية تتغيّر حسب **الوقت** ([[Good morning]] و [[Good afternoon]] و [[Good evening]]) وحسب **الشخص**: [[Hello]] مع أي شخص، و [[Hi]] و [[Hey]] مع من تعرفه. والوداع [[Goodbye]] أو [[Bye]] أو [[See you later]].

و «كيف حالك؟» لها صيغة واحدة للجميع: [[How are you?]]. لا فرق في الإنجليزية بين مخاطبة صديق ومخاطبة شخص تحترمه: كلاهما [[you]]. والرد [[I'm fine, thank you]]، ثم تعيد السؤال: [[And you?]]`,
          teach: R`## الموقف

أول يوم لك في دورة إنجليزية في لندن. الساعة التاسعة صباحًا، وتدخل على موظفة الاستقبال، وبعد الدرس تقابل زميلتك عند الباب. ماذا تقول لكل منهما؟

## استمع: صباحًا في الاستقبال

اضغط ▶ بجانب كل سطر، والسلحفاة 🐢 تقوله ببطء. استمع إلى الحوار مرتين: مرة وأنت تنظر إلى الترجمة، ومرة دونها. وأي كلمة تضغط عليها يظهر لك معناها.

~~~en Mrs_Brown=f Tarek=m
Mrs_Brown: Good morning! || صباح الخير!
Tarek: Good morning, Mrs Brown! || صباح الخير يا سيدة براون!
Mrs_Brown: How are you today? || كيف حالك اليوم؟
Tarek: I'm fine, thank you. And you? || بخير، شكرًا. وأنتِ؟
Mrs_Brown: I'm very well, thanks. Welcome to London! || بخير جدًا، شكرًا. أهلًا بك في لندن!
Tarek: Thank you! || شكرًا!
~~~

## استمع: بعد الدرس مع زميلتك

~~~en Lucy=f Tarek=m
Lucy: Hi, Tarek! How are you? || أهلًا يا طارق! كيف حالك؟
Tarek: Hey, Lucy! I'm great, thanks. And you? || أهلًا يا لوسي! أنا في أحسن حال، شكرًا. وأنتِ؟
Lucy: Not bad. || لا بأس.
Tarek: See you later! || أراكِ لاحقًا!
Lucy: Bye! See you soon! || إلى اللقاء! أراك قريبًا!
~~~

قارن بين الحوارين: مع السيدة براون [[Good morning]] و [[thank you]]، ومع لوسي [[Hi]] و [[thanks]] و [[Bye]]. لكن السؤال [[How are you?]] هو نفسه مع الاثنين. الأدب في الإنجليزية يأتي من **الكلمة التي تختارها** ([[Hi]] أو [[Good morning]])، لا من ضمير خاص بالاحترام.

~~~fill Complete the sentences. (أكمل الجمل)
Good [morning], Mrs Brown! || صباح الخير يا سيدة براون!
I'm fine, thank you. And [you]? || بخير، شكرًا. وأنتِ؟
See you [later]! || أراكِ لاحقًا!
~~~

## الكلمات

~~~words السلام والوداع
hello | أهلًا (مع أي شخص، في أي وقت) | Hello, Sara! | أهلًا يا سارة!
hi | أهلًا (مع من تعرفه، أو في جو غير رسمي) | Hi, Tom! How are you? | أهلًا يا توم! كيف حالك؟
hey | أهلًا، يا… (مع الأصدقاء فقط) | Hey, Adam! | أهلًا يا آدم!
good | جيد، حسن | Good morning, Mona! | صباح الخير يا منى!
a morning, mornings | الصباح | Good morning! How are you today? | صباح الخير! كيف حالك اليوم؟
an afternoon, afternoons | بعد الظهر (من الثانية عشرة ظهرًا حتى نحو السادسة مساءً) | Good afternoon, Mr Green! | مساء الخير يا سيد غرين! (بعد الظهر)
an evening, evenings | المساء (من نحو السادسة مساءً حتى النوم) | Good evening, Mrs Hill! | مساء الخير يا سيدة هيل! (في المساء)
a night, nights | الليل | Good night, Mum! | تصبحين على خير يا أمي!
goodbye | مع السلامة | Goodbye, Mr King! | مع السلامة يا سيد كينغ!
bye | إلى اللقاء (أخفّ من goodbye) | Bye, Emma! See you later! | إلى اللقاء يا إيما! أراكِ لاحقًا!
later | لاحقًا، فيما بعد | See you later! | أراك لاحقًا!
soon | قريبًا | See you soon! | أراك قريبًا!
welcome | أهلًا بك (في مكان). و You're welcome = عفوًا | Welcome to Egypt! | أهلًا بك في مصر!
~~~

~~~words السؤال عن الحال والرد
how | كيف | How are you? | كيف حالك؟ (حرفيًا: كيف أنت؟)
fine | بخير، جيد | I'm fine, thanks. | أنا بخير، شكرًا.
great | رائع، ممتاز | I'm great today! | أنا في أحسن حال اليوم!
bad | سيئ | Not bad, thanks. | حالي ليس سيئًا، شكرًا.
thank | يشكر | Thank you, Jack! | شكرًا يا جاك! (حرفيًا: أشكرك)
thanks | شكرًا (أخفّ من thank you) | Thanks, Kate! | شكرًا يا كيت!
yes | نعم | Yes, thank you. | نعم، شكرًا.
no | لا | No, thanks. | لا، شكرًا.
~~~

## القاعدة ١: التحية حسب الوقت

| الوقت | التحية | حرفيًا |
|---|---|---|
| من أول اليوم حتى الثانية عشرة ظهرًا | [[Good morning]] | صباح طيب |
| من الثانية عشرة ظهرًا حتى نحو السادسة مساءً | [[Good afternoon]] | بعد ظهر طيب |
| من نحو السادسة مساءً حتى النوم | [[Good evening]] | مساء طيب |
| أي وقت | [[Hello]] و [[Hi]] | |
| وأنت **تغادر ليلًا أو تذهب إلى النوم** | [[Good night]] | ليلة طيبة |

في العربية عبارة واحدة «مساء الخير» تبدأ من الظهر. أما في الإنجليزية فعبارتان: [[afternoon]] من الظهر حتى نحو السادسة، و [[evening]] من نحو السادسة حتى النوم، سواء كان الجو مضيئًا أم مظلمًا. والكلمة نفسها تخبرك: [[after]] = بعد، و [[noon]] = الظهر.

**[[Good night]] ليست تحية دخول.** معناها «تصبح على خير»: تقال عند المغادرة. تدخل مطعمًا الساعة التاسعة ليلًا؟ [[Good evening]]. تخرج منه عائدًا إلى البيت؟ [[Good night]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's 9 a.m. You arrive at work. "___, Mr Brown!" || الساعة التاسعة صباحًا، وأنت تصل إلى العمل.
- Good morning *
- Good evening
- Good night
> قبل الساعة الثانية عشرة ظهرًا نقول [[Good morning]].
? It's 8 p.m. You walk into a restaurant. "___!" || الساعة الثامنة مساءً، وأنت تدخل مطعمًا.
- Good night
- Good evening *
- Good afternoon
> [[Good night]] للوداع فقط. عند الدخول مساءً نقول [[Good evening]].
? It's 11 p.m. You leave a friend's house. "___!" || الساعة الحادية عشرة ليلًا، وأنت تغادر بيت صديقك.
- Good evening
- Good night *
- Good morning
> عند المغادرة ليلًا قبل النوم نقول [[Good night]]، ومعناها «تصبح على خير».
~~~

## القاعدة ٢: السؤال عن الحال

~~~en السؤال
How are you? || كيف حالكَ؟ / كيف حالكِ؟ / كيف حالكم؟
How are you today? || كيف حالك اليوم؟
~~~

[[How are you?]] تصلح لرجل واحد ولامرأة واحدة ولعدة أشخاص، في الموقف الرسمي وغير الرسمي. كلمة واحدة [[you]] مكان «أنتَ» و «أنتِ» و «أنتم» و «أنتنّ»، ومع من تحترمه أيضًا.

الردود من الأفضل إلى الأسوأ:

~~~en الرد
I'm great, thanks! || أنا في أحسن حال، شكرًا!
I'm very well, thank you. || بخير جدًا، شكرًا.
I'm fine, thanks. || بخير، شكرًا.
Not bad. || لا بأس (حرفيًا: ليس سيئًا).
Not very well. || لستُ بخير تمامًا.
~~~

وبعد الرد أعِد السؤال: [[And you?]] = وأنت؟ من دونها يتوقف الحديث، وتبدو غير مهتم.

إذا قال لك أحد إنه [[Not very well]]، فقل جملة قصيرة تُظهر اهتمامك. وإذا أخبرك بخبر سعيد، فافرح معه:

~~~en خبر سيئ وخبر سعيد
m: I'm not very well today. || لستُ بخير تمامًا اليوم.
f: Oh, I'm sorry. || آه، أنا آسفة لذلك.
m: I'm great! I have a new job! || أنا في أحسن حال! لديّ عمل جديد!
f: That's great! || هذا رائع!
~~~

[[I'm sorry]] هنا معناها «حزنت من أجلك»، لا «أنا أخطأت». والعبارة نفسها تأتي للاعتذار أيضًا.

~~~order Put the words in order. (رتّب الكلمات)
How / are / you / today? || كيف حالك اليوم؟
I'm / fine, / thanks. / And / you? || أنا بخير، شكرًا. وأنت؟
~~~

## القاعدة ٣: الشكر و «العفو»

| عندما تسمع | الرد |
|---|---|
| [[Thank you]] أو [[Thanks]] | [[You're welcome]] = عفوًا |
| عرضًا، وأنت تريده | [[Yes, please]] = نعم، من فضلك |
| عرضًا، ولا تريده | [[No, thank you]] أو [[No, thanks]] = لا، شكرًا |

لكلمة [[welcome]] معنيان: [[Welcome to London!]] = أهلًا بك في لندن، و [[You're welcome]] = عفوًا. والفرق في [[You're]].

[[Please]] في الإنجليزية أهم من «من فضلك» في العربية. إذا قلت [[Yes]] وحدها عندما يعرض عليك أحد شيئًا، تبدو جافًا. [[Yes, please]] هي الطبيعية.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Thank you! B: You're ___. || أ: شكرًا! ب: ___.
- welcome *
- fine
- great
> الرد على الشكر [[You're welcome]].
? A: Welcome to London! B: "___" || أ: أهلًا بك في لندن!
- Thank you! *
- You're welcome!
- Good night!
> [[Welcome to London]] ترحيب، فنردّ عليه بالشكر. أما [[You're welcome]] فرد على الشكر.
? A: Thanks, Kate! B: "___" || أ: شكرًا يا كيت!
- Welcome!
- You're welcome! *
- Not bad!
> [[Welcome!]] وحدها معناها «أهلًا بك». الرد على الشكر يحتاج [[You're]].
~~~

## القاعدة ٤: الوداع

| الموقف | تقول |
|---|---|
| مع أي شخص | [[Goodbye]]، وأخفّ منها [[Bye]] |
| ستراه بعد قليل | [[See you later]] |
| ستراه قريبًا | [[See you soon]] |
| ستراه غدًا | [[See you tomorrow]] |
| في آخر الليل | [[Good night]] |

~~~fill Complete the sentences. (أكمل الجمل)
How [are] you? || كيف حالك؟
I'm fine, [thanks/thank you]. And you? || أنا بخير، شكرًا. وأنت؟
A: Thank you! B: You're [welcome]. || أ: شكرًا! ب: عفوًا.
[Goodbye/Bye], Mr King! || مع السلامة يا سيد كينغ!
See you [tomorrow]! || أراك غدًا!
~~~

## مقارنة بالعربية

- «صباح الخير» نردّ عليها بـ «صباح النور». في الإنجليزية تردّ **بالجملة نفسها**: [[Good morning]] ← [[Good morning]].
- «الحمد لله» في العربية رد كامل. أما في الإنجليزية فالسامع ينتظر كلمة عن حالك: [[I'm fine, thanks]].
- [[How are you?]] في بريطانيا غالبًا تحية لا سؤال عن صحتك. الرد كلمتان ثم تعيد السؤال. وستسمع أيضًا [[You all right?]]، ومعناها «كيف حالك؟»، ولا يظن أحد أن عندك مشكلة.
- في العربية نقول «يا طارق». الإنجليزية تضع الاسم بعد فاصلة ودون «يا»: [[Hi, Tarek!]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Good morning! B: "___" || أ: صباح الخير!
- Good morning! *
- Good night!
- You're welcome!
> في الإنجليزية نردّ على التحية بالجملة نفسها.
? A: How are you? B: "___" || أ: كيف حالك؟
- I'm fine, thanks. And you? *
- I'm Tarek.
- Good afternoon.
> الرد عن الحال، ثم نعيد السؤال بـ [[And you?]].
~~~

## النطق

- **[[r]] في بريطانيا تختفي** إذا لم يأتِ بعدها حرف متحرك. [[morning]] /ˈmɔːnɪŋ/ «مونِنْ» بواو طويلة، و [[later]] /ˈleɪtə/ «ليتَه». دورتنا بالنطق البريطاني، أما الأمريكيون فينطقون الـ [[r]].
- **[[ng]] في آخر الكلمة** صوت واحد من الأنف: «مونِنْـ» ولسانك في الخلف. لا تنطق في الآخر «ج» أو «غ» أو «ك» واضحة.
- **[[night]]** /naɪt/ «نايت»: الـ [[gh]] تُكتب ولا تُنطق.
- **[[thanks]]** /θæŋks/ بحرف **ث** كما في «ثلاثة». «سانكس» و «تانكس» خطأ شائع عند كثير من المتعلّمين العرب.
- **النغمة:** في [[How are you?]] ينخفض صوتك في الآخر، وتضغط على [[are]]. وفي [[And you?]] تضغط على [[you]].

## قلها بصوتك

~~~speak
Good morning! How are you? || صباح الخير! كيف حالك؟
I'm fine, thank you. And you? || أنا بخير، شكرًا. وأنت؟
Not bad, thanks. || لا بأس، شكرًا.
You're welcome! || عفوًا!
Bye! See you later! || إلى اللقاء! أراك لاحقًا!
Good night! || تصبح على خير!
~~~

## إملاء

~~~dictate
Good afternoon!
How are you today?
f: I'm fine, thanks. And you?
See you soon!
f: Goodbye, Mr King!
~~~

## استمع وأجب

~~~hear
f: Good evening, Mr Hill! || مساء الخير يا سيد هيل!
? What time is it? || كم الساعة؟
- 9 am || التاسعة صباحًا
- 2 pm || الثانية ظهرًا
- 8 pm * || الثامنة مساءً

m: Not very well today, thanks. || لستُ بخير تمامًا اليوم، شكرًا.
? How is he? || كيف حاله؟
- great || في أحسن حال
- fine || بخير
- not well * || ليس بخير
~~~

## من الحياة الحقيقية

~~~yt bPfU_Cch1Vc How to greet someone (British Council)
- **قبل التشغيل:** اكتب من ذاكرتك ٣ طرق للتحية وطريقتين للوداع.
- **أثناء المشاهدة:** ضع علامة على كل عبارة سمعتها، واكتب أي جملة جديدة.
- **بعد المشاهدة:** قل كل جملة جديدة بصوت عالٍ ٣ مرات، وحدّد: هل هي للأصدقاء أم لأي شخص؟
~~~`,
          deep: {
            why: R`التحية أول ما يقال في أي موقف، وأول سطر في امتحان المحادثة. ومعيار CEFR في A1 ينص على أن «تتواصل اجتماعيًا بأبسط صيغ الأدب: التحية والوداع والتعارف، ومن فضلك وشكرًا وآسف». وهذا الدرس هو ذلك المعيار.`,
            how: R`اسأل نفسك سؤالين. (١) هل أعرف هذا الشخص؟ إذا كان الجواب نعم: [[Hi]] واسمه الأول، وفي النهاية [[Bye]]. وإذا كان لا: [[Hello]] أو [[Good…]]. (٢) إذا ستقول [[Good…]]، فكم الساعة؟ قبل الثانية عشرة [[morning]]، وبعدها [[afternoon]]، ومن نحو السادسة [[evening]]. و [[How are you?]] تصلح مع الجميع.`,
            when: R`[[Good morning]] و [[Good afternoon]] في العمل والمتجر والاستقبال والامتحان. [[Hello]] في أي مكان، وإذا ترددت فقلها. [[Hi]] أصبحت عادية حتى في العمل. [[Hey]] مع الأصدقاء فقط. و [[Good night]] في آخر اليوم فقط.`,
            mistakes: R`- [[Good night]] وأنت تدخل على الناس: كأنك تقول «تصبحون على خير» وتغادر.
- [[Good noon]]: لا توجد عبارة كهذه. من الثانية عشرة ظهرًا [[Good afternoon]].
- [[I'm fine]] دون [[thanks]] ولا [[And you?]]: صحيحة، لكنك تبدو منزعجًا.
- [[How is you?]]: [[you]] معها [[are]] دائمًا، حتى لو كان المخاطَب شخصًا واحدًا.
- [[Welcome]] ردًا على الشكر: الصيغة الكاملة [[You're welcome]].
- [[Thanks you]]: إمّا [[Thanks]] وحدها، وإمّا [[Thank you]].`
          },
          try: R`اليوم، كلما حيّيت أحدًا بالعربية، قل في ذهنك الجملة الإنجليزية المناسبة للوقت وللشخص. وفي النهاية سجّل نفسك في «قلها بصوتك» وقارن بالأصل.`,
          practice: [
            { lvl: 'سريع', t: R`**Choose the correct greeting. (اختر التحية الصحيحة)** (١) الثامنة صباحًا، لموظف الاستقبال: [[Good morning! / Good evening!]] (٢) الثالثة عصرًا، لطبيب: [[Good morning! / Good afternoon!]] (٣) الثامنة ليلًا، وأنت تدخل مطعمًا: [[Good evening! / Good night!]] (٤) الحادية عشرة ليلًا، وأنت تخرج من المطعم عائدًا إلى البيت: [[Good evening! / Good night!]]`,
              done: R`الإجابات الأربع مختلفة، و [[Good night]] في الرابعة فقط`,
              sol: R`~~~en
Good morning! || (١) صباح الخير! (قبل الثانية عشرة ظهرًا)
Good afternoon! || (٢) مساء الخير! (من الثانية عشرة حتى نحو السادسة)
Good evening! || (٣) مساء الخير! (في الليل وأنت تدخل)
Good night! || (٤) تصبح على خير! (في الليل وأنت تغادر)
~~~

**لماذا:** (٣) و (٤) في الليلة نفسها والمكان نفسه. الفرق أنك مرة **تدخل** ومرة **تغادر**. وكانت [[Hello]] تصلح في المواقف الثلاثة الأولى.` },
            { lvl: 'تطبيق', t: R`**Put the conversation in order. (رتّب الحوار)** هذه الأسطر مختلطة. رتّبها، وحدّد من يقول كل سطر (نور أم توم): [[I'm great, thanks. And you?]] / [[Bye, Nour!]] / [[Hi, Tom! How are you?]] / [[Not bad. See you later, Tom!]]`,
              done: R`الحوار يبدأ بتحية وينتهي بوداع، وبعد كل سؤال ردّه مباشرة`,
              sol: R`~~~en Nour=f Tom=m
Nour: Hi, Tom! How are you? || أهلًا يا توم! كيف حالك؟
Tom: I'm great, thanks. And you? || أنا في أحسن حال، شكرًا. وأنتِ؟
Nour: Not bad. See you later, Tom! || لا بأس. أراك لاحقًا يا توم!
Tom: Bye, Nour! || إلى اللقاء يا نور!
~~~

**كيف تصل إليه:** الأسماء دليلك. من يقول [[Hi, Tom]] ليس توم، إذن هي نور. وبعد [[And you?]] لا بد من رد، والرد الوحيد الباقي [[Not bad]].` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** في كل سطر خطأ واحد: (١) [[How is you?]] (٢) [[Thanks you, Emma!]] (٣) تدخل الفصل الساعة السابعة مساءً: [[Good night!]] (٤) قال لك أحد [[Thank you!]] فرددت: [[Welcome!]]`,
              done: R`صحّحت الأربعة، وعندك سبب لكل واحد`,
              sol: R`~~~en
How are you? || (١) كيف حالك؟ (you معها are)
Thank you, Emma! || (٢) شكرًا يا إيما! (Thanks وحدها، أو Thank you)
Good evening! || (٣) مساء الخير! (Good night للوداع فقط)
You're welcome! || (٤) عفوًا!
~~~

**أهمها:** (٤). [[Welcome!]] وحدها معناها «أهلًا وسهلًا»، فسيستغرب من شكرك. [[You're]] هي التي تحوّلها إلى «عفوًا».` },
            { lvl: 'تطبيق', t: R`**Choose the correct answer. (اختر الرد الصحيح)** (١) [[Good morning!]] ← [[Good morning! / Good night!]] (٢) [[How are you?]] ← [[I'm fine, thanks. And you? / I'm Tom.]] (٣) [[Thank you!]] ← [[Welcome! / You're welcome!]] (٤) [[I'm not very well today.]] ← [[That's great! / Oh, I'm sorry.]] (٥) [[See you tomorrow!]] ← [[Bye! See you tomorrow! / Good morning!]]`,
              done: R`الخمسة صحيحة، وفي (٢) اخترت الرد الذي يعيد السؤال`,
              sol: R`~~~en A=m B=f
A: Good morning! || صباح الخير!
B: Good morning! || صباح النور!
A: How are you? || كيف حالكِ؟
B: I'm fine, thanks. And you? || بخير، شكرًا. وأنت؟
A: Thank you! || شكرًا!
B: You're welcome! || عفوًا!
A: I'm not very well today. || لستُ بخير تمامًا اليوم.
B: Oh, I'm sorry. || آه، أنا آسفة لذلك.
A: See you tomorrow! || أراكِ غدًا!
B: Bye! See you tomorrow! || إلى اللقاء! أراك غدًا!
~~~

**لماذا:** (١) نردّ على التحية بمثلها. (٣) [[Welcome!]] وحدها ترحيب لا رد على الشكر. (٤) [[That's great!]] للخبر السعيد. وهذا الجزء في امتحان LanguageCert (Listening Part 2) بهذا الشكل تمامًا: جملة قصيرة، وتختار الرد المناسب.` },
            { lvl: 'تحدي', t: R`**Write two dialogues. (اكتب حوارين)** (١) ٥ أسطر مع موظفة فندق الساعة السابعة مساءً، (٢) ٥ أسطر مع صديقك في الصباح. في كل منهما: تحية، وسؤال عن الحال ورده، وشكر، ووداع. اقرأهما بصوت عالٍ.`,
              done: R`في الأول [[Good evening]] و [[thank you]]، وفي الثاني [[Hi]] أو [[Hey]] و [[Bye]]، وفي الاثنين [[And you?]]`,
              sol: R`**نموذج:**

~~~en Receptionist=f Omar=m في الفندق، السابعة مساءً
Receptionist: Good evening! Welcome! || مساء الخير! أهلًا بك!
Omar: Good evening! How are you? || مساء النور! كيف حالكِ؟
Receptionist: I'm very well, thank you. And you? || بخير جدًا، شكرًا. وأنت؟
Omar: I'm fine, thank you. Good night! || بخير، شكرًا. تصبحين على خير!
Receptionist: Good night! || وأنت من أهله!
~~~

~~~en Ben=m Omar=m مع صديقك في الصباح
Ben: Hey, Omar! How are you? || أهلًا يا عمر! كيف حالك؟
Omar: Hi, Ben! I'm great, thanks. And you? || أهلًا يا بن! في أحسن حال، شكرًا. وأنت؟
Ben: Not bad, thanks. || لا بأس، شكرًا.
Omar: See you later! || أراك لاحقًا!
Ben: Bye! || إلى اللقاء!
~~~

**قارن بما كتبت:** (١) هل التحية مناسبة للوقت؟ (٢) هل لكل سؤال رد؟ (٣) هل خلا الحوار الرسمي من [[Hey]]؟ (٤) هل بدأت كل جملة بحرف كبير، وانتهت بنقطة أو [[?]] أو [[!]]؟` },
          ],
          ref: [
            { t: "Functions and Notions A1 (Breakthrough): Socialising، greeting people و responding و taking leave (ص ٣)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "British Council / EAQUALS Core Inventory: A1، Greetings", url: "https://www.eaquals.org/wp-content/uploads/EAQUALS_British_Council_Core_Curriculum_April2011.pdf" },
            { t: "LanguageCert ESOL Speaking handbook: A1، taking leave و greeting people", url: "https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
            { t: "Cambridge Dictionary: good night", url: "https://dictionary.cambridge.org/dictionary/english/good-night" },
          ]
        },
        {
          cmd: "My name is Nour",
          title: "اسمك ولقبك، و I am و you are",
          pre: ["ena1/Hello! How are you?"],
          desc: R`تعرّف نفسك بجملتين: [[My name is Nour]] أو [[I'm Nour]]. وتسأل من أمامك: [[What's your name?]]. وعند التعارف: [[Nice to meet you]].

وأهم قاعدة في بداية الدورة: الجملة الإنجليزية **لا بد فيها من فعل**. نقول بالعربية «أنا نور» بكلمتين، ويقولون بالإنجليزية ثلاث كلمات: [[I am Nour]]. هذا الفعل اسمه [[be]]، وشكله يتغيّر: [[I am]] و [[you are]] و [[he is]].`,
          teach: R`## الموقف

ما زلت في أول يوم في الدورة. المعلّم يتعرّف على الطلاب، وزميلة بجانبك تسألك عن اسمك. تحتاج أن تقول اسمك، وتسأل عن اسمها، وتعرف كيف تنادي المعلّم.

## استمع: مع المعلّم (رسمي)

~~~en Mr_Wilson=m Nour=f
Mr_Wilson: Good morning. I'm Mr Wilson. What's your name? || صباح الخير. أنا السيد ويلسون. ما اسمكِ؟
Nour: My name is Nour. Nour Mansour. || اسمي نور. نور منصور.
Mr_Wilson: Is Mansour your surname? || هل منصور اسم عائلتكِ؟
Nour: Yes, it is. Nour is my first name. || نعم. ونور اسمي الأول.
Mr_Wilson: Nice to meet you, Nour. || فرصة سعيدة يا نور.
Nour: Nice to meet you too, Mr Wilson. || وأنا أسعد يا سيد ويلسون.
~~~

## استمع: مع زميلة جديدة

~~~en Emma=f Nour=f Ben=m
Emma: Hi! I'm Emma. What's your name? || أهلًا! أنا إيما. ما اسمكِ؟
Nour: Hi, Emma! I'm Nour. || أهلًا يا إيما! أنا نور.
Emma: Nour, this is Ben. He's my friend. || نور، هذا بن. إنه صديقي.
Nour: Hello, Ben! Nice to meet you. || أهلًا يا بن! فرصة سعيدة.
Ben: Hello! Are you a new student? || أهلًا! هل أنتِ طالبة جديدة؟
Nour: Yes, I am. || نعم.
~~~

لاحظ إيما وهي تعرّف شخصًا على آخر: [[This is Ben]] = هذا بن. لا تقول [[He is Ben]]. و [[This is]] تقال للرجل والمرأة على السواء.

~~~order Put the words in order. (رتّب الكلمات)
What's / your / name? || ما اسمك؟
This / is / my / friend, / Ben. || هذا صديقي بن.
Nice / to / meet / you / too. || وأنا أسعد.
~~~

## الكلمات

~~~words الاسم
my | ـي (للملكية: اسمي، صديقي) | My name is Nour. | اسمي نور.
your | ـكَ، ـكِ، ـكم (للملكية: اسمك، صديقك) | What's your name? | ما اسمك؟
a name, names | الاسم | Her name is Lucy. | اسمها لوسي.
first | أول | m: My first name is Omar. | اسمي الأول عمر.
last | آخر، الأخير | My last name is Saleh. | اسمي الأخير صالح.
a surname, surnames | اسم العائلة | Her surname is Clark. | اسم عائلتها كلارك.
a nickname, nicknames | اسم التدليل أو الشهرة | m: My name is Hassan, and my nickname is Sonny. | اسمي حسن، واسم تدليلي سوني.
~~~

~~~words التعارف
I | أنا (يُكتب بحرف كبير دائمًا) | I am Nour. | أنا نور.
you | أنتَ، أنتِ، أنتم، أنتنّ | Are you Tom? | هل أنت توم؟
be | يكون (am و is و are) | m: I am Omar, and you are Kate. | أنا عمر، وأنتِ كيت.
meet | يقابل، يتعرّف إلى | Nice to meet you! | فرصة سعيدة! (حرفيًا: من اللطيف أن أقابلك)
nice | لطيف، جميل | Your name is nice. | اسمك جميل.
~~~

~~~words الألقاب
a title, titles | اللقب (الذي يأتي قبل الاسم) | What's your title: Mr, Mrs or Ms? | ما لقبك: Mr أم Mrs أم Ms؟
Mr | السيد (لأي رجل، متزوجًا كان أو لا) | Good morning, Mr Evans. | صباح الخير يا سيد إيفانز.
Mrs | السيدة (للمرأة المتزوجة) | This is Mrs Taylor. | هذه السيدة تايلور.
Ms | السيدة، الأستاذة (لأي امرأة، متزوجة كانت أو لا) | Hello, Ms Baker. | أهلًا يا أستاذة بيكر.
Miss | الآنسة (للمعلّمة أو لغير المتزوجة) | Good afternoon, Miss Cooper. | مساء الخير يا آنسة كوبر.
sir | سيدي (لرجل لا تذكر اسمه) | Good evening, sir. | مساء الخير يا سيدي.
madam | سيدتي (لامرأة لا تذكر اسمها) | Can I help you, madam? | هل يمكنني مساعدتك يا سيدتي؟
~~~

## القاعدة ١: be في الجملة المثبتة

لكل جملة إنجليزية فاعل وفعل. وإذا لم يكن في الجملة العربية فعل («أنا متعب»، «هي معلّمة»)، تضع [[be]]:

| الفاعل | الصيغة الكاملة | المختصرة | بالعربية |
|---|---|---|---|
| [[I]] | [[I am]] | [[I'm]] | أنا |
| [[you]] | [[you are]] | [[you're]] | أنتَ، أنتِ، أنتم |
| [[he]] | [[he is]] | [[he's]] | هو |
| [[she]] | [[she is]] | [[she's]] | هي |
| [[it]] | [[it is]] | [[it's]] | هو أو هي لغير الإنسان |
| [[we]] | [[we are]] | [[we're]] | نحن |
| [[they]] | [[they are]] | [[they're]] | هم |

طريقة الحفظ: [[am]] مع [[I]] فقط. [[is]] مع المفرد ([[he]] و [[she]] و [[it]] وأي اسم مثل [[Tom]]). [[are]] مع الباقي.

[[My name]] شيء واحد، فمعها [[is]]: [[My name is Nour]].

~~~fill Complete the sentences. (أكمل الجمل)
I (be) [am] Nour. || أنا نور.
My surname (be) [is] Mansour. || اسم عائلتي منصور.
We (be) [are] friends. || نحن أصدقاء.
Emma (be) [is] a student. || إيما طالبة.
~~~

## القاعدة ٢: النفي بـ not

تأتي [[not]] **بعد** [[am]] و [[is]] و [[are]]:

~~~en
I'm not Tom. I'm Tarek. || لستُ توم. أنا طارق.
You aren't a teacher. || أنت لست معلّمًا.
He isn't my friend. || هو ليس صديقي.
We aren't students. || لسنا طلابًا.
~~~

الاختصار: [[is not]] ← [[isn't]]، و [[are not]] ← [[aren't]]. أما [[am not]] فليس لها [[amn't]]: تقول [[I'm not]].

~~~fill Complete the sentences. (أكمل الجمل)
I'm [not] Emma. I'm Nour. || لستُ إيما. أنا نور.
Ben [isn't/is not] a teacher. || بن ليس معلّمًا.
They [aren't/are not] my friends. || ليسوا أصدقائي.
~~~

## القاعدة ٣: السؤال بتبديل الكلمتين

| الجملة | السؤال | الرد القصير |
|---|---|---|
| [[You are Tom.]] | [[Are you Tom?]] | [[Yes, I am.]] / [[No, I'm not.]] |
| [[He is a student.]] | [[Is he a student?]] | [[Yes, he is.]] / [[No, he isn't.]] |
| [[They are friends.]] | [[Are they friends?]] | [[Yes, they are.]] / [[No, they aren't.]] |

لا توجد كلمة مثل «هل» في هذا السؤال. الفعل يتقدّم على الفاعل، وهذا هو السؤال.

**انتبه إلى الرد القصير:** مع [[Yes]] الصيغة الكاملة: [[Yes, I am]]. أما [[Yes, I'm]] فخطأ، لأن الجملة انتهت والكلمة الأخيرة يجب أن تُنطق كاملة. ومع [[No]] لا مشكلة: [[No, I'm not]].

وإذا كانت معك كلمة استفهام فضعها في البداية: [[What is your name?]]، ومختصرها [[What's your name?]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ you Tom? || هل أنت توم؟
- Are *
- Is
- Am
> مع [[you]] نقول [[are]]، وفي السؤال يأتي الفعل أولًا.
? A: Is he a student? B: Yes, he ___. || أ: هل هو طالب؟ ب: نعم.
- is *
- 's
- are
> الرد القصير مع [[Yes]] بالصيغة الكاملة: [[Yes, he is]].
? A: Are you Anna? B: No, I'm ___. || أ: هل أنتِ آنا؟ ب: لا.
- not *
- isn't
- aren't
> مع [[I]] نقول [[I'm not]].
~~~

## القاعدة ٤: الفاصلة العليا ' (الاختصار)

الفاصلة العليا [[']] اسمها apostrophe، ومكانها **حرف محذوف**:

| الكامل | المختصر | المحذوف |
|---|---|---|
| [[I am]] | [[I'm]] | a |
| [[he is]] | [[he's]] | i |
| [[do not]] | [[don't]] | o |
| [[I have]] | [[I've]] | ha |

في الكلام وفي رسائل الأصدقاء نختصر. وفي الاستمارات والرسائل الرسمية نكتب الصيغة الكاملة. [[don't]] و [[I've]] تأتيان في دروسهما، والآن يكفي أن تعرفهما عندما تراهما.

~~~fill Complete the sentences. (أكمل الجمل)
She is Emma. = [She's] Emma. || هي إيما.
You are my friend. = [You're] my friend. || أنت صديقي.
What is your name? = [What's] your name? || ما اسمك؟
~~~

## القاعدة ٥: كيف تنادي الناس

| الموقف | تقول | مثال |
|---|---|---|
| زميل أو صديق | الاسم الأول | [[Hi, Ben!]] |
| موقف رسمي، وتعرف اسمه | اللقب + **اسم العائلة** | [[Good morning, Mr Wilson.]] |
| موقف رسمي، ولا تعرف اسمه (زبون، ضيف فندق) | [[sir]] أو [[madam]] | [[Good evening, madam.]] |
| شخص لا تعرفه في الشارع | دون لقب | [[Excuse me!]] = لو سمحت |

هذا من أكثر أخطاء المتعلّم العربي. في كثير من البلاد العربية يقال «مستر أحمد» و «مس منى» بالاسم الأول. أما في الإنجليزية فاللقب مع **اسم العائلة** فقط: [[Peter Wilson]] ← [[Mr Wilson]]، ولا تقل [[Mr Peter]].

[[Ms]] تُنطق /mɪz/ «مِز»، ومعناها «أستاذة» دون أن تذكر هل هي متزوجة أم لا. إذا لم تكن تعرف، فاستخدمها. و [[Mrs]] تُنطق /ˈmɪsɪz/ «مِسِز»، و [[Miss]] /mɪs/ «مِس».

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Your teacher is Peter Wilson. "Good morning, ___!" || معلّمك اسمه Peter Wilson.
- Mr Wilson *
- Mr Peter
- Wilson
> اللقب مع اسم العائلة: [[Mr Wilson]].
? A woman at a hotel. You don't know her name. "Good evening, ___." || امرأة في فندق، ولا تعرف اسمها.
- madam *
- Mrs
- Ms
> دون اسم نقول [[madam]]. أما [[Mrs]] و [[Ms]] فيأتي بعدهما اسم العائلة.
? Lisa Taylor is a woman at work. Is she married? You don't know. "Hello, ___ Taylor." || امرأة في العمل اسمها Lisa Taylor، ولا تعرف هل هي متزوجة.
- Ms *
- Mr
- madam
> [[Ms]] لأي امرأة، متزوجة كانت أو لا. و [[madam]] لا يأتي بعدها اسم.
~~~

## مقارنة بالعربية

- «أنا نور» ← [[I am Nour]]. إذا نسيت [[am]] صارت الجملة ناقصة: [[I Nour]].
- «اسمي» كلمة واحدة، و [[my name]] كلمتان، و [[my]] أولًا. «صديقي» = [[my friend]].
- [[I]] بحرف كبير في أي مكان في الجملة، حتى في وسطها: [[Hello, I am Nour]].
- اسمك الأول [[first name]]، واسم العائلة [[surname]] أو [[last name]] أو [[family name]]. الثلاثة بمعنى واحد، وستراها في الاستمارات.

## النطق

- **[[my name]]**: /maɪ neɪm/ «ماي نيم». الـ [[e]] في آخر [[name]] لا تُنطق.
- **[[meet you]]**: في الكلام السريع يصير الـ [[t]] والـ [[y]] «تش»: «ميتشو». ستسمعها هكذا، ويمكنك أن تنطقهما منفصلتين.
- **[[first]]** /fɜːst/ و [[surname]] /ˈsɜːneɪm/: الـ [[r]] لا تُسمع في البريطانية، والصوت قبلها طويل «فـِـهست» دون راء.
- **[[What's your name?]]**: ينخفض صوتك في الآخر. **[[Are you Tom?]]**: يرتفع صوتك في الآخر. القاعدة في الغالب: السؤال بكلمة مثل [[what]] ينخفض، والسؤال الذي جوابه [[yes]] أو [[no]] يرتفع.

## قلها بصوتك

~~~speak
Hello! My name is Nour. || أهلًا! اسمي نور.
What's your name? || ما اسمك؟
Nice to meet you! || فرصة سعيدة!
This is my friend, Ben. || هذا صديقي بن.
Are you Mr Wilson? || هل أنت السيد ويلسون؟
No, I'm not. I'm Mr King. || لا. أنا السيد كينغ.
~~~

## إملاء

~~~dictate
My name is Karim.
f: What's your surname?
Nice to meet you, Mrs Taylor.
f: He isn't my friend.
Are you a student?
~~~

## استمع وأجب

~~~hear
m: Hello, I'm Jack. Jack Hill. || أهلًا، أنا جاك. جاك هيل.
? What's his surname? || ما اسم عائلته؟
- Jack || جاك
- Hill * || هيل
- Clark || كلارك

f: This is Anna. She isn't a student. || هذه آنا. هي ليست طالبة.
? Is Anna a student? || هل آنا طالبة؟
- Yes, she is. || نعم.
- No, she isn't. * || لا.

m: Good evening, madam. My name is Hill. Mr Hill. || مساء الخير يا سيدتي. اسمي هيل. السيد هيل.
? What's his title? || ما لقبه؟
- Mr * || Mr (السيد)
- Mrs || Mrs (السيدة)
~~~

## من الحياة الحقيقية

~~~yt I_tRSrPru94 How to introduce yourself (BBC Learning English)
- **قبل التشغيل:** قل بصوت عالٍ جملتين تعرّف بهما نفسك.
- **أثناء المشاهدة:** عُدّ كم مرة قيلت [[I'm]] وكم مرة [[My name]]، واكتب الرد الذي جاء بعد [[Nice to meet you]].
- **بعد المشاهدة:** شغّل الفيديو مرة أخرى، وأوقفه بعد كل سؤال، وأجب أنت.
~~~`,
          deep: {
            why: R`[[be]] أكثر فعل استخدامًا في الإنجليزية، ومن دونه لا تستطيع أن تقول اسمك ولا عمرك ولا عملك ولا أين أنت. والعربية لا تضعه في المضارع، لذلك هو أكثر ما يسقط منا في الكتابة والكلام. ثبّته من أول يوم، وستوفّر على نفسك سنة من التصحيح.`,
            how: R`كلما أردت أن تقول جملة، ابحث عن الفاعل أولًا. [[I]]؟ إذن [[am]]. شخص واحد أو شيء واحد؟ [[is]]. [[you]] أو أكثر من واحد؟ [[are]]. للنفي أضف [[not]] بعد الفعل. وللسؤال قدّم الفعل على الفاعل.`,
            when: R`[[My name is…]] في التقديم الرسمي والامتحان والهاتف. [[I'm…]] في أي تعارف عادي، وهي الأكثر استعمالًا. و [[Nice to meet you]] **في المرة الأولى فقط**. وفي المرات التالية [[Nice to see you]].`,
            mistakes: R`- [[I Nour]] و [[My name Nour]]: ينقصها [[am]] أو [[is]].
- [[My name is I'm Nour]]: اختر واحدة.
- [[Mr Peter]]: اللقب مع اسم العائلة: [[Mr Wilson]].
- [[What your name?]]: ينقصها [[is]]: [[What's your name?]]
- [[Yes, I'm]]: الرد القصير بالصيغة الكاملة: [[Yes, I am]].
- [[i am nour]] في الكتابة: [[I]] بحرف كبير دائمًا، والأسماء تبدأ بحرف كبير.
- [[He is Ben]] وأنت تعرّف شخصًا على آخر: [[This is Ben]].`
          },
          try: R`افتح جهات الاتصال في هاتفك واختر ٥ أشخاص. قل عن كل واحد جملة: [[This is …. He's my friend.]] أو [[She's my …]]. وإذا كنت تعرف اسم عائلته، فقلها مرة بصيغة رسمية بـ [[Mr]] أو [[Ms]].`,
          practice: [
            { lvl: 'سريع', t: R`**Complete with am, is or are. (أكمل بـ am أو is أو are)** (١) [[I … Karim.]] (٢) [[My surname … Adel.]] (٣) [[… you Kate?]] (٤) [[They … my friends.]] (٥) [[Mrs Green … not here.]]`,
              done: R`الخمسة صحيحة دون أن تنظر إلى الجدول`,
              sol: R`~~~en
I am Karim. || أنا كريم.
My surname is Adel. || اسم عائلتي عادل.
Are you Kate? || هل أنتِ كيت؟
They are my friends. || هم أصدقائي.
Mrs Green is not here. || السيدة غرين ليست هنا.
~~~

**لماذا:** (٢) الفاعل [[My surname]]، شيء واحد، إذن [[is]]. لا تنخدع بـ [[my]] فتضع [[am]]. (٣) سؤال، فالفعل أولًا وبحرف كبير.` },
            { lvl: 'تطبيق', t: R`**Rewrite the sentences. (أعد كتابة الجمل)** اجعل كل جملة منفية، ثم اجعلها سؤالًا: (١) [[You are a teacher.]] (٢) [[He is Mr Smith.]] (٣) [[Your name is Sam.]]`,
              done: R`٦ جمل: ٣ فيها [[not]] بعد الفعل، و ٣ تبدأ بالفعل`,
              sol: R`~~~en
You aren't a teacher. || أنت لست معلّمًا.
Are you a teacher? || هل أنت معلّم؟
He isn't Mr Smith. || هو ليس السيد سميث.
Is he Mr Smith? || هل هو السيد سميث؟
Your name isn't Sam. || اسمك ليس سام.
Is your name Sam? || هل اسمك سام؟
~~~

**لماذا (٣) أصعب قليلًا:** الفاعل كلمتان، [[your name]]. والفعل يتقدّم على **الكلمتين معًا**: [[Is your name Sam?]] لا [[Your is name Sam?]]. ويصح أيضًا النفي الكامل: [[You are not…]] و [[He is not…]].` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[Hello, i'm Dina.]] (٢) [[My name Youssef.]] (٣) المعلّم اسمه David Baker: [[Good morning, Mr David!]] (٤) [[Are you Anna? Yes, I'm.]] (٥) [[He is my friend, Leo]] وأنت تعرّف ليو على شخص آخر.`,
              done: R`٥ تصحيحات، ولكل واحد سببه`,
              sol: R`~~~en
f: Hello, I'm Dina. || (١) أهلًا، أنا دينا. (I بحرف كبير دائمًا)
My name is Youssef. || (٢) اسمي يوسف. (الجملة تحتاج إلى فعل)
Good morning, Mr Baker! || (٣) صباح الخير يا سيد بيكر! (اللقب مع اسم العائلة)
Are you Anna? Yes, I am. || (٤) هل أنتِ آنا؟ نعم. (الرد القصير بالصيغة الكاملة)
This is my friend, Leo. || (٥) هذا صديقي ليو. (التعريف بـ This is)
~~~

**أخطرها:** (٢)، لأنها تخرج من لسانك دون أن تشعر: إنها الجملة العربية بكلمات إنجليزية.` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ البطاقة التي على باب المكتب، وأجب دون أن تفتح الترجمة.`,
              done: R`الإجابات الثلاث صحيحة، وتستطيع أن تشير إلى الكلمة التي دلّتك عليها`,
              sol: R`~~~read بطاقة على باب المكتب
Name: Ms Lisa Taylor || الاسم: الأستاذة ليسا تايلور
Hello! I'm Lisa. I'm your English teacher. || أهلًا! أنا ليسا. أنا معلّمتكم للغة الإنجليزية.
My friend Paul Evans is a teacher too. || صديقي بول إيفانز معلّم أيضًا.
? What's her surname? || ما اسم عائلتها؟
- Lisa || ليسا
- Taylor * || تايلور
- Evans || إيفانز
? Is Paul a student? || هل بول طالب؟
- Yes, he is. || نعم.
- No, he isn't. * || لا.
? How do you say hello to her? || كيف تحيّيها؟
- Hello, Ms Taylor. * || أهلًا يا أستاذة تايلور.
- Hello, Ms Lisa. || أهلًا يا أستاذة ليسا.
~~~

**لماذا:** الاسم الأخير في [[Lisa Taylor]] هو اسم العائلة. و [[a teacher too]] = معلّم **أيضًا**، إذن ليس طالبًا. واللقب مع اسم العائلة.` },
            { lvl: 'تحدي', t: R`**Write a dialogue. (اكتب حوارًا)** حفلة تعارف: حوار بين ٣ أشخاص (٨ أسطر على الأقل): اثنان يعرف أحدهما الآخر، وثالث جديد. يجب أن يكون فيه: سؤال عن الاسم، وتعريف شخص على آخر، وسؤال جوابه [[Yes, I am]] أو [[No, I'm not]]، و [[Nice to meet you]].`,
              done: R`٨ أسطر، وكل جملة فيها فعل، و [[This is]] موجودة`,
              sol: R`**نموذج:**

~~~en Sara=f Adam=m Maria=f
Sara: Good evening! I'm Sara. What's your name? || مساء الخير! أنا سارة. ما اسمكِ؟
Maria: Hello, Sara! I'm Maria. || أهلًا يا سارة! أنا ماريا.
Sara: Nice to meet you, Maria. This is Adam. || فرصة سعيدة يا ماريا. هذا آدم.
Maria: Hi, Adam! Nice to meet you. || أهلًا يا آدم! فرصة سعيدة.
Adam: Nice to meet you too. Are you a teacher? || وأنا أسعد. هل أنتِ معلّمة؟
Maria: No, I'm not. I'm a student. Are you and Sara friends? || لا. أنا طالبة. هل أنت وسارة صديقان؟
Adam: Yes, we are. || نعم.
Maria: Great! See you later! || رائع! أراكما لاحقًا!
~~~

**انظر إلى:** [[Are you and Sara friends?]] جوابها [[Yes, we are]]: في السؤال [[you]] (أنتما)، وفي الجواب [[we]] (نحن).

**قيّم نفسك:** نقطة لكل عنصر موجود: سؤال الاسم، [[This is]]، سؤال يبدأ بالفعل، رد قصير كامل، [[Nice to meet you]]، كل [[I]] بحرف كبير. ٦ من ٦ ممتاز.` },
          ],
          ref: [
            { t: "Functions and Notions A1 (Breakthrough): introducing someone و addressing people (ص ٣)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "Cambridge Grammar: Be", url: "https://dictionary.cambridge.org/grammar/british-grammar/be" },
            { t: "British Council LearnEnglish: Present simple, to be", url: "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/present-simple-be" },
            { t: "Cambridge Dictionary: Ms", url: "https://dictionary.cambridge.org/dictionary/english/ms" },
          ]
        },
        {
          cmd: "How do you spell that?",
          title: "الحروف، والتهجئة، والبريد الإلكتروني",
          pre: ["ena1/My name is Nour"],
          desc: R`اسمك العربي لن يعرف أحد كيف يكتبه من السماع، لذلك أول سؤال بعد [[What's your name?]] هو [[How do you spell that?]] = كيف يُكتب؟ في هذا الدرس أسماء الحروف الـ ٢٦، وتتهجّى اسمك وبريدك الإلكتروني وعنوانك، وتكتب اسمًا يتهجّاه لك شخص آخر.

وهذا أول سؤال في امتحان المحادثة في LanguageCert: يطلب منك الممتحن أن تتهجّى اسم عائلتك.`,
          teach: R`## الموقف

تسجّل في مكتبة في لندن. سألك الموظف عن اسمك، فكتبه خطأ. تحتاج أن تتهجّاه حرفًا حرفًا، ثم تعطيه بريدك الإلكتروني.

## استمع: في المكتبة

~~~en Librarian=m Youssef=m
Librarian: What's your surname, please? || ما اسم عائلتك من فضلك؟
Youssef: It's Mansour. || منصور.
Librarian: How do you spell that? || كيف يُكتب؟
Youssef: M, A, N, S, O, U, R. || إم، إيه، إن، إس، أوه، يو، آر.
Librarian: Thank you. And what's your email address? || شكرًا. وما بريدك الإلكتروني؟
Youssef: It's youssef dot mansour at mail dot com. || يوسف دوت منصور آت ميل دوت كوم.
Librarian: Is that a double S in Youssef? || هل في «يوسف» حرف S مرتين؟
Youssef: Yes, it is. Y, O, U, double S, E, F. || نعم. واي، أوه، يو، دبل إس، إي، إف.
~~~

سؤالان بمعنى واحد: [[How do you spell that?]] (الأشيع)، و [[Can you spell that, please?]] (الألطف). و [[that]] هنا = الكلمة التي قالها للتو.

~~~fill Complete the sentences. (أكمل الجمل)
How do you [spell] that? || كيف تتهجّاه؟
It's youssef [dot] mansour [at] mail dot com. || يوسف دوت منصور آت ميل دوت كوم.
Y, O, U, [double] S, E, F. || واي، أوه، يو، دبل إس، إي، إف.
~~~

## أسماء الحروف

الحرف في العربية اسمه «جيم» وصوته «ج». والإنجليزية بالفكرة نفسها: لكل حرف **اسم** (تقوله وأنت تتهجّى) و **صوت** (داخل الكلمة). والتهجئة تكون بالأسماء.

أسهل طريقة لحفظها أنها ٧ عائلات، في أسماء كل عائلة الصوت نفسه:

| الصوت | الحروف | تقريبًا |
|---|---|---|
| /eɪ/ كما في [[name]] | [[A]] [[H]] [[J]] [[K]] | إيه، إيتش، جِيه، كِيه |
| /iː/ كما في [[meet]] | [[B]] [[C]] [[D]] [[E]] [[G]] [[P]] [[T]] [[V]] | بي، سي، دي، إي، جي، پي، تي، ڤي |
| /e/ كما في [[spell]] | [[F]] [[L]] [[M]] [[N]] [[S]] [[X]] [[Z]] | إف، إل، إم، إن، إس، إكس، زِد |
| /aɪ/ كما في [[my]] | [[I]] [[Y]] | آي، واي |
| /əʊ/ كما في [[no]] | [[O]] | أُوه |
| /uː/ كما في [[you]] | [[Q]] [[U]] [[W]] | كيو، يو، دَبَل يو |
| /ɑː/ كما في [[last]] | [[R]] | آر، والبريطانيون يقولونها «آه» دون راء |

استمع إليها عائلةً عائلةً، وردّد بعد كل سطر:

~~~en العائلات السبع
A, H, J, K || إيه، إيتش، جِيه، كِيه
B, C, D, E, G, P, T, V || بي، سي، دي، إي، جي، پي، تي، ڤي
F, L, M, N, S, X, Z || إف، إل، إم، إن، إس، إكس، زِد
I, Y || آي، واي
O || أُوه
Q, U, W || كيو، يو، دَبَل يو
R || آر
~~~

وبالترتيب، لتبحث في قاموس أو في قائمة أسماء:

~~~en بالترتيب
A, B, C, D, E, F, G || من A إلى G
H, I, J, K, L, M, N || من H إلى N
O, P, Q, R, S, T, U || من O إلى U
V, W, X, Y, Z || من V إلى Z
~~~

**[[Z]]** في بريطانيا «زِد»، وفي أمريكا «زي». كلاهما صحيح، لكن «زي» سهل أن يختلط بـ [[C]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A, H, J, ___ || أي حرف من العائلة نفسها؟
- K *
- G
- E
> [[A]] و [[H]] و [[J]] و [[K]] في أسمائها صوت /eɪ/.
? B, C, D, ___ || أي حرف من العائلة نفسها؟
- E *
- A
- F
> [[B]] و [[C]] و [[D]] و [[E]] في أسمائها صوت /iː/.
? F, L, M, ___ || أي حرف من العائلة نفسها؟
- N *
- I
- O
> [[F]] و [[L]] و [[M]] و [[N]] تبدأ أسماؤها بـ «إ».
~~~

## الحروف التي تختلط علينا

| الحرفان | الفرق |
|---|---|
| [[A]] و [[E]] و [[I]] | [[A]] = «إيه»، [[E]] = «إي»، [[I]] = «آي». ومن درس الفرنسية يخلط بينها |
| [[G]] و [[J]] | [[G]] = /dʒiː/ «جي»، [[J]] = /dʒeɪ/ «جِيه». كلاهما يبدأ بجيم معطّشة، والفرق في الصوت الذي بعدها |
| [[B]] و [[P]] | [[P]] يخرج معها هواء. ضع يدك أمام فمك: تشعر بنفخة مع [[P]] فقط |
| [[V]] و [[F]] | [[V]] فيها اهتزاز في الحلق، و [[F]] نَفَس فقط |
| [[M]] و [[N]] | [[M]] تُغلق فيها شفتيك، و [[N]] لسانك في الأعلى |

في الهاتف يقول الناس كلمة مع الحرف: [[B for book]] = ‏B كما في «كتاب»، و [[P for pen]] = ‏P كما في «قلم». احفظ هذين المثالين، فستحتاج إليهما.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The letter ___ || اسمه «جِيه».
- J *
- G
- A
> [[J]] = «جِيه»، و [[G]] = «جي».
? The letter ___ || اسمه «إي».
- I
- E *
- A
> [[E]] = «إي»، و [[I]] = «آي»، و [[A]] = «إيه».
? The letter ___ || اسمه «آي».
- E
- Y
- I *
> [[I]] = «آي»، و [[Y]] = «واي».
~~~

## الكلمات

~~~words التهجّي
spell | يتهجّى | Can you spell your name, please? | هل يمكنك أن تتهجّى اسمك من فضلك؟
spelling | التهجئة، إملاء الكلمة | The spelling is not easy. | تهجئة الكلمة ليست سهلة.
a letter, letters | حرف (وأيضًا: رسالة) | My name has four letters. | يتكوّن اسمي من أربعة أحرف.
write | يكتب | Write your name here, please. | اكتب اسمك هنا من فضلك.
~~~

~~~words البريد الإلكتروني والعنوان
an email, emails | بريد إلكتروني | What's your email address? | ما عنوان بريدك الإلكتروني؟
an address, addresses | العنوان | My address is 10 Green Street. | عنواني ١٠ شارع غرين.
at | في، وأيضًا اسم العلامة @ | It's lucy at mail dot com. | لوسي آت ميل دوت كوم.
a dot, dots | نقطة (في بريد إلكتروني أو موقع) | It's tom dot king at mail dot com. | توم دوت كينغ آت ميل دوت كوم.
a slash, slashes | الشرطة المائلة / | It's mail dot com slash help. | ميل دوت كوم سلاش هيلب.
~~~

## القاعدة ١: تهجئة اسم

- تقول كل حرف باسمه، وتتوقف وقفة قصيرة كل ٣ أو ٤ أحرف.
- حرفان متماثلان متتاليان: [[double]] ثم الحرف. [[Youssef]] = [[Y, O, U, double S, E, F]].
- الحرف الكبير: [[capital M]]. والمسافة بين كلمتين: [[new word]].

~~~fill Complete the sentences. (أكمل الجمل)
Emma: E, [double] M, A. || إيما: إي، دبل إم، إيه.
Hassan: H, A, [double] S, A, N. || حسن: إيتش، إيه، دبل إس، إيه، إن.
Jill: J, I, [double] L. || جيل: جِيه، آي، دبل إل.
~~~

## القاعدة ٢: كيف تقول بريدًا إلكترونيًا أو موقعًا

| ما تراه | ما تقوله |
|---|---|
| [[@]] | [[at]] |
| [[.]] | [[dot]] |
| [[/]] | [[slash]] |
| [[-]] | [[hyphen]] أو [[dash]] |
| [[_]] | [[underscore]] |
| [[com]] | كلمة واحدة «كوم»، دون تهجئة |
| [[uk]] | [[U, K]]، حرفًا حرفًا |

~~~en كيف يُقال البريد الإلكتروني
It's nour at mail dot com. || نور آت ميل دوت كوم.
It's kate dot smith at mail dot co dot U, K. || كيت دوت سميث آت ميل دوت كو دوت يو كيه.
~~~

النقطة في البريد الإلكتروني [[dot]]. أما النقطة التي في آخر الجملة فاسمها [[full stop]].

~~~fill Complete the sentences. (أكمل الجمل)
sara@mail.com = sara [at] mail [dot] com || سارة آت ميل دوت كوم
mail.com/help = mail [dot] com [slash] help || ميل دوت كوم سلاش هيلب
~~~

## القاعدة ٣: الحروف الكبيرة والنقطة

العربية ليس فيها حرف كبير وحرف صغير، فهذا شيء جديد علينا. الحرف الكبير [[capital letter]] يأتي في:

1. أول كل جملة: [[My name is Nour.]]
2. [[I]] (أنا) في أي مكان: [[Hello, I am Nour.]]
3. أسماء الناس والبلاد والمدن واللغات: [[Omar]] و [[Egypt]] و [[London]] و [[Arabic]].
4. الألقاب: [[Mr]] و [[Mrs]] و [[Ms]].

وفي آخر الجملة الخبرية نقطة [[.]]، وفي آخر السؤال [[?]] (اتجاهها إلى اليسار، عكس علامة الاستفهام العربية ؟). ولا توجد مسافة قبلهما.

| خطأ | صواب |
|---|---|
| [[my name is omar]] | [[My name is Omar.]] |
| [[are you mr hill]] | [[Are you Mr Hill?]] |

البريد الإلكتروني يُكتب عادةً كله بحروف صغيرة، ولا يؤثّر ذلك في وصول الرسائل.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Choose the correct sentence. || اختر الجملة الصحيحة.
- My name is Omar. *
- my name is omar.
- My name is omar
> أول الجملة بحرف كبير، والاسم بحرف كبير، وفي الآخر نقطة.
? Choose the correct sentence. || اختر الجملة الصحيحة.
- are you mr hill?
- Are you Mr Hill? *
- Are you Mr Hill.
> السؤال ينتهي بـ [[?]]، واللقب والاسم بحرف كبير.
~~~

## القاعدة ٤: عندما لا تسمع الحرف جيدًا

~~~en تطلب التهجّي أو الإعادة
How do you spell that? || كيف يُكتب؟
Can you spell your surname, please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
Sorry, is that B or P? || عفوًا، هل هذا B أم P؟
Is that G for green? || هل هذا G كما في green؟
~~~

~~~order Put the words in order. (رتّب الكلمات)
Can / you / spell / your / surname, / please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
Is / that / G / for / green? || هل هذا G كما في green؟
How / do / you / spell / that? || كيف يُكتب؟
~~~

## مقارنة بالعربية

- في العربية تكتب تقريبًا ما تسمعه. أما في الإنجليزية فلا: في [[name]] حرف [[e]] لا يُنطق، وفي [[night]] حرفا [[gh]] لا يُنطقان. لذلك حتى الإنجليز يسأل بعضهم بعضًا [[How do you spell that?]].
- ليس لاسمك شكل واحد صحيح بالإنجليزية: [[Mohamed]] و [[Muhammad]] و [[Mohammed]]. **التزم بما في جواز سفرك**، وتهجَّه هو فقط.
- العنوان يبدأ بالرقم ثم اسم الشارع: [[10 Green Street]]، عكس «شارع كذا رقم ١٠».

## قلها بصوتك

~~~speak
How do you spell that? || كيف يُكتب؟
It's K, A, R, I, M. || كيه، إيه، آر، آي، إم.
What's your email address? || ما بريدك الإلكتروني؟
It's nour at mail dot com. || نور آت ميل دوت كوم.
Sorry, is that B or P? || عفوًا، هل هذا B أم P؟
~~~

## إملاء

هذه المرة فيها تهجئة: اكتب الحروف كما تُقال.

~~~dictate
My surname is Clark.
f: Can you spell that, please?
It's C, L, A, R, K.
f: My address is 10 Hill Street.
Write your name here, please.
~~~

## استمع وأجب

~~~hear
m: My surname is Baker. B, A, K, E, R. || اسم عائلتي بيكر. بي، إيه، كيه، إي، آر.
? Which name is it? || أي اسم هو؟
- Parker || پاركر
- Baker * || بيكر
- Barker || باركر (بحرف B)

f: It's Jill. J, I, double L. || اسمي جيل. جِيه، آي، دبل إل.
? How does she spell it? || كيف تتهجّاه؟
- Gill || بحرف G في أوله
- Bill || بحرف B في أوله
- Jill * || بحرف J في أوله

m: My email is adam dot king at mail dot com. || بريدي الإلكتروني آدم دوت كينغ آت ميل دوت كوم.
? Which email is it? || أي بريد إلكتروني هو؟
- adamking@mail.com || دون نقطة
- adam.king@mail.com * || بنقطة في الوسط
- adam/king@mail.com || بشرطة مائلة
~~~

## من الحياة الحقيقية

~~~yt lMb7IF356OE How to Pronounce the Alphabet in British English
- **قبل التشغيل:** قل الحروف الـ ٢٦ بصوت عالٍ، وضع علامة على الحروف التي توقفت عندها.
- **أثناء المشاهدة:** ركّز على [[A]] و [[E]] و [[I]] و [[G]] و [[J]] و [[R]] و [[Z]]، وردّد بعد المعلّمة.
- **بعد المشاهدة:** تهجَّ اسمك كاملًا ٣ مرات دون توقف.
~~~`,
          deep: {
            why: R`التهجئة تأتي في أول نصف دقيقة من امتحان LanguageCert Speaking، وفي جزء الاستماع تكتب أسماء تُتهجّى أمامك. وفي الحياة: الفندق، والبنك، والعيادة، وأي مكالمة هاتفية. إذا قلت [[E]] مكان [[I]]، فسيُكتب اسمك خطأ في ورقة رسمية.`,
            how: R`احفظ الحروف بالعائلات لا بالترتيب: ٨ حروف تنتهي أسماؤها بـ «إي» ([[B C D E G P T V]])، و ٧ تبدأ بـ «إ» ([[F L M N S X Z]])، والباقي ٥ عائلات صغيرة. بعد ذلك تهجَّ اسمك حتى يخرج وحده، ثم أسماء أشخاص آخرين حتى لا تحفظ ترتيبًا واحدًا فقط.`,
            when: R`تتهجّى اسمك الأول واسم العائلة والبريد الإلكتروني والعنوان. وعندما يتهجّى من أمامك، اكتب وراءه مباشرة واقرأ ما كتبته مرة أخرى: [[B, A, K, E, R. Is that right?]]`,
            mistakes: R`- [[A]] تُقال «آ»، و [[E]] «إيه»، و [[I]] «إي»: هذه أسماؤها في الألمانية، وقريب منها في الفرنسية.
- [[H]] «هاش» أو «هيتش»: الصواب «إيتش» دون هاء في أولها.
- [[W]] «دبليو» كما نقولها بالعربية: الصواب «دَبَل يو»، وحاول أن تقول الـ [[u]] وحدها في الآخر.
- [[point]] في البريد الإلكتروني: الصواب [[dot]].
- الكتابة دون حروف كبيرة: [[omar hassan]] في استمارة يبدو كأن الورقة لم تكتمل.
- [[How spell your name?]]: ينقصها [[do you]]: [[How do you spell your name?]]`
          },
          try: R`تهجَّ بصوت عالٍ ٣ أشياء حولك مكتوبة بالإنجليزية: اسم الشركة المصنّعة لهاتفك، واسم شارع أو متجر، وكلمة على علبة في المطبخ. وسجّل اسمك الكامل متهجّى، واستمع إليه كأنك الموظف: هل تستطيع أن تكتبه؟`,
          practice: [
            { lvl: 'سريع', t: R`**Spell the names. (تهجَّ الأسماء)** اكتب كل اسم حرفًا حرفًا كما تقوله، ثم قله بصوت عالٍ: (١) [[Emma]] (٢) [[Jack]] (٣) [[Giza]] (٤) [[Taylor]]`,
              done: R`الأربعة صحيحة، وكتبت [[double M]] في الأول`,
              sol: R`~~~en
E, double M, A || Emma
J, A, C, K || Jack
G, I, Z, A || Giza
T, A, Y, L, O, R || Taylor
~~~

**راجع:** [[J]] «جِيه» و [[G]] «جي». و [[I]] في [[Giza]] «آي» لا «إي». وإذا قلت [[M, M]] بدل [[double M]] فسيفهمك السامع، لكن [[double]] هي المعتادة.` },
            { lvl: 'سريع', t: R`**Write how you say them. (اكتب كيف تقولها)** (١) ‏[[sara@mail.com]] (٢) ‏[[ben.hill@mail.com]] (٣) ‏[[mail.com/english]]`,
              done: R`كتبت [[at]] و [[dot]] و [[slash]] في أماكنها`,
              sol: R`~~~en
It's sara at mail dot com. || (١) سارة آت ميل دوت كوم.
It's ben dot hill at mail dot com. || (٢) بن دوت هيل آت ميل دوت كوم.
It's mail dot com slash english. || (٣) ميل دوت كوم سلاش إنجلش.
~~~

**لماذا:** إذا كان الاسم سهلًا ومعروفًا ([[ben]] و [[hill]]) فقله كلمة. وإذا كان صعبًا فتهجَّه: ‏[[Y, O, U, double S, E, F, at mail dot com]].` },
            { lvl: 'تطبيق', t: R`**Rewrite with capital letters and punctuation. (أعد الكتابة بالحروف الكبيرة وعلامات الترقيم)** (١) [[hello i am nour]] (٢) [[what is your surname]] (٣) [[this is mr green from london]] (٤) [[are you from egypt]]`,
              done: R`كل جملة تبدأ بحرف كبير وتنتهي بعلامة، وكل اسم بحرف كبير`,
              sol: R`~~~en
Hello, I am Nour. || أهلًا، أنا نور.
What is your surname? || ما اسم عائلتك؟
This is Mr Green from London. || هذا السيد غرين من لندن.
Are you from Egypt? || هل أنت من مصر؟
~~~

**عُدّ الحروف الكبيرة في (٣):** أربعة: [[T]] أول الجملة، و [[M]] في اللقب، و [[G]] اسم، و [[L]] مدينة. في امتحان الكتابة لهذه الأشياء درجات سهلة تضيع دون سبب. وفي (١) يصح أيضًا [[Hello! I am Nour.]]` },
            { lvl: 'تطبيق', t: R`**Listen and write the names. (استمع واكتب الأسماء)** شغّل كل سطر من الحل دون أن تنظر إلى الكتابة (غطّها بيدك)، واكتب الاسم. ثم قارن حرفًا حرفًا.`,
              done: R`كتبت الأربعة صحيحة، أو عرفت أي حرف يختلط عليك واستمعت إليه مرة أخرى في جدول العائلات`,
              sol: R`~~~en
f: P, E, T, E, R || Peter
m: V, I, C, K, Y || Vicky
f: B, R, I, G, H, T, O, N || Brighton
m: Z, A, H, R, A || Zahra
~~~

**إذا أخطأت:** كتبت [[P]] مكان [[B]]؟ ركّز على نفخة الهواء. خلطت [[E]] و [[I]]؟ ارجع إلى جدول «الحروف التي تختلط علينا». دوّن هذين الحرفين، وتهجَّ كل يوم كلمة فيها الاثنان.` },
            { lvl: 'تحدي', t: R`**Write a phone conversation. (اكتب مكالمة هاتفية)** أنت تسجّل في دورة بالهاتف. اكتب المكالمة (٨ أسطر على الأقل): الموظفة تأخذ اسمك الأول واسم العائلة والبريد الإلكتروني، وتطلب التهجئة، وتخطئ في حرف فتصحّحه أنت. ثم اقرأها بصوت عالٍ.`,
              done: R`فيها تهجئة مرتين، وبريد إلكتروني بـ [[at]] و [[dot]]، وتصحيح حرف بـ [[No, it's…]]`,
              sol: R`**نموذج:**

~~~en Clerk=f Hassan=m
Clerk: Good morning. What's your first name, please? || صباح الخير. ما اسمك الأول من فضلك؟
Hassan: It's Hassan. H, A, double S, A, N. || حسن. إيتش، إيه، دبل إس، إيه، إن.
Clerk: Thank you. And your surname? || شكرًا. واسم العائلة؟
Hassan: Nabil. || نبيل.
Clerk: How do you spell that? Is it M, A, P? || كيف يُكتب؟ هل هو إم، إيه، پي؟
Hassan: No, it's N for nice, A, B for book, I, L. || لا، إنه N كما في nice، إيه، B كما في book، آي، إل.
Clerk: Great. What's your email address? || ممتاز. وما بريدك الإلكتروني؟
Hassan: It's hassan dot nabil at mail dot com. || حسن دوت نبيل آت ميل دوت كوم.
Clerk: Thank you, Mr Nabil. Goodbye! || شكرًا يا سيد نبيل. مع السلامة!
~~~

**الجميل فيها:** [[N for nice]] و [[B for book]] حلّتا المشكلة في ثانية. والموظفة قالت [[Mr Nabil]]: اللقب مع اسم العائلة.

**قيّم نفسك:** هل قلت كل حرف باسمه الإنجليزي؟ هل [[double]] في مكانها؟ [[at]] و [[dot]]؟ إذا سجّلت صوتك، فأعطه لشخص يكتب الاسم منه. إذا كتبه صحيحًا، فقد نجحت.` },
          ],
          ref: [
            { t: "LanguageCert ESOL Speaking handbook: Part 1، الممتحن يطلب تهجئة اسم العائلة (ص ١٣)", url: "https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
            { t: "Functions and Notions A1 (Breakthrough): asking for a word to be spelt out (ص ٤)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "Cambridge Grammar: Punctuation (capital letters و full stops)", url: "https://dictionary.cambridge.org/grammar/british-grammar/punctuation" },
          ]
        },
        {
          cmd: "The sounds of English",
          title: "الأصوات التي تُربك المتعلّم العربي",
          pre: ["ena1/How do you spell that?"],
          desc: R`في النطق الإنجليزي ٨ أشياء غير موجودة في العربية، أو ننطقها خطأ بحكم العادة: [[p]]، و [[v]]، و [[th]]، والفرق بين [[ship]] و [[sheep]]، و [[men]] و [[man]]، والصوت الضعيف في [[a]] و [[the]]، والحروف الصامتة، وعدة حروف ساكنة متتالية مثل [[street]].

هذا الدرس لا يطلب منك لهجة بريطانية. المطلوب أن **يفهمك** الناس، وأن **تفرّق** أذنك بين الأصوات. وكل ما تحتاجه مرآة ويدك والسلحفاة 🐢.`,
          teach: R`## الموقف

قلت لشخص إنك ذاهب إلى [[park]] (حديقة)، فسمعها [[bark]] (نباح). وقلت [[I live here]] (أسكن هنا)، فسمعها [[I leave here]] (أغادر من هنا). الكلمتان صحيحتان، لكن الصوت هو الذي نقل المعنى إلى مكان آخر.

## استمع: سوء تفاهم

~~~en Ben=m Salma=f
Ben: Where are you, Salma? || أين أنتِ يا سلمى؟
Salma: I'm in the park. || أنا في الحديقة.
Ben: Sorry? Say it again, please. || عفوًا؟ قوليها مرة أخرى من فضلك.
Salma: Park. With a P. || حديقة. بحرف P.
Ben: Ah, the park! Great. || آه، الحديقة! رائع.
~~~

[[Sorry?]] بصوت مرتفع في آخرها = عفوًا؟ لم أسمع. و [[Say it again, please]] من أنفع الجمل في الدورة كلها.

~~~fill Complete the sentences. (أكمل الجمل)
I'm in the [park]. || أنا في الحديقة.
Sorry? Say it [again], please. || عفوًا؟ قوليها مرة أخرى من فضلك.
~~~

## كيف تتدرّب

١. اضغط ▶ واستمع إلى الكلمتين. ليس المهم أن تقولهما، المهم أن **تسمع الفرق**.
٢. اضغط 🐢 وانظر في المرآة: أين فمك ولسانك وشفتاك؟
٣. ردّد بعد الصوت ٣ مرات، وسجّل، وقارن.

الشرطتان في مثل /p/ معناهما «هذا هو الصوت لا الحرف». وستجد هذه الرموز نفسها في أي قاموس بجانب الكلمة.

## ١. /p/ و /b/

شفتاك تنغلقان في الصوتين. في /b/ يهتز حلقك. وفي /p/ يسكن حلقك وتخرج **نفخة هواء**. ضع ورقة خفيفة أمام فمك: مع [[pen]] تتحرك، ومع [[Ben]] لا تتحرك.

~~~en /p/ وبعدها /b/
park. bark. || حديقة. نباح.
pen. Ben. || قلم. بن (اسم).
pack. back. || يحزم (الحقيبة). ظَهر، إلى الخلف.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'm in the ___. || أنا في ___.
- park *
- bark
> [[park]] تبدأ بنفخة هواء.
? This is my ___. || هذا لي، وأكتب به.
- pen *
- Ben
> [[pen]] = قلم، و [[Ben]] اسم.
~~~

## ٢. /v/ و /f/

أسنانك العليا على شفتك السفلى في الصوتين. /f/ نَفَس فقط. و /v/ الوضع نفسه مع اهتزاز في الحلق. ضع يدك على حلقك: يجب أن تشعر باهتزاز في [[van]].

~~~en /v/ وبعدها /f/
van. fan. || شاحنة صغيرة. مروحة.
very. ferry. || جدًا. عبّارة.
leave. leaf. || يغادر. ورقة شجر.
~~~

وهناك خلط آخر: [[v]] و [[w]]. في [[W]] تستدير شفتاك كما في «و» العربية، دون أن تلمسهما الأسنان: [[west]] (غرب)، وفي [[very well]] الصوتان متتاليان.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'm ___ well, thanks. || أنا بخير ___، شكرًا.
- very *
- ferry
> [[very]] = جدًا، و [[ferry]] = عبّارة.
? This is my ___. || أقودها إلى العمل كل يوم.
- fan
- van *
> [[van]] = شاحنة صغيرة، و [[fan]] = مروحة.
~~~

## ٣. /θ/ و /ð/ (صوتا th)

هذان الصوتان موجودان في الفصحى: **ث** و **ذ**. يخرج طرف لسانك قليلًا بين أسنانك.

| الصوت | مثل | كلمات |
|---|---|---|
| /θ/ | ث في «ثلاثة» | [[think]]، [[three]]، [[thanks]]، [[mouth]] |
| /ð/ | ذ في «ذهب» | [[this]]، [[that]]، [[the]]، [[mother]] |

كثير من اللهجات العربية تقلب الثاء «تاء» أو «سينًا»، والذال «دالًا» أو «زايًا». والعادة نفسها تنتقل معنا: [[three]] تصير [[tree]]، و [[this]] تصير «زيس».

~~~en /θ/ وبعدها /ð/
three. tree. || ثلاثة. شجرة.
think. thanks. mouth. || يفكّر. شكرًا. فم.
this. that. the mother. || هذا. ذلك. الأم.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I speak ___ languages. || أتكلم ___ لغات.
- three *
- tree
> [[three]] بصوت ث، و [[tree]] = شجرة.
? Which word has /θ/? || أي كلمة فيها صوت ث؟
- thanks *
- this
- the
> [[this]] و [[the]] فيهما ذ /ð/.
? Which word has /ð/? || أي كلمة فيها صوت ذ؟
- mother *
- think
- mouth
> [[think]] و [[mouth]] فيهما ث /θ/.
~~~

## ٤. /ɪ/ و /iː/

| | /ɪ/ قصير | /iː/ طويل |
|---|---|---|
| الوصف | بين الكسرة والفتحة، وفمك مسترخٍ | «إي» طويلة، وشفتاك مشدودتان كأنك تبتسم |
| كلمات | [[ship]]، [[live]]، [[it]]، [[sit]] | [[sheep]]، [[leave]]، [[eat]]، [[seat]] |

الفرق ليس في الطول فقط. إذا أطلت [[ship]] فلن تصير [[sheep]]. الصوت نفسه مختلف: /ɪ/ أقرب إلى كسرة «مِن» وأنت مسترخٍ.

~~~en /ɪ/ وبعدها /iː/
ship. sheep. || سفينة. خروف.
live. leave. || يسكن. يغادر.
it. eat. || هو (لغير العاقل). يأكل.
~~~

الدليل في الكتابة: [[ee]] و [[ea]] غالبًا /iː/. و [[i]] وحدها بين حرفين ساكنين غالبًا /ɪ/ ([[sit]])، إلا إذا جاءت بعدهما [[e]] صامتة في آخر الكلمة ([[write]]، [[nice]]). واستثناء مهم: [[live]] فيها [[e]] صامتة، لكن الـ [[i]] قصيرة /ɪ/.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I ___ in Cairo. || ___ في القاهرة، وبيتي هناك.
- live *
- leave
> [[live]] = يسكن، بصوت قصير.
? This is a ___. || حيوان له صوف.
- sheep *
- ship
> [[sheep]] = خروف، بصوت طويل.
? I ___ at eight. || ___ في الثامنة.
- leave *
- live
> [[leave]] = يغادر، بصوت طويل.
~~~

## ٥. /e/ و /æ/

| | /e/ | /æ/ |
|---|---|---|
| الوصف | «إ» قصيرة، أوسع قليلًا من الكسرة، وفمك نصف مفتوح | بين «آ» و «إ»، وفمك **مفتوح تمامًا** |
| كلمات | [[men]]، [[bed]]، [[pen]] | [[man]]، [[bad]]، [[thanks]] |

[[man]] رجل واحد، و [[men]] رجال. الفرق بين المفرد والجمع صوت واحد.

~~~en /e/ وبعدها /æ/
men. man. || رجال. رجل.
bed. bad. || سرير. سيئ.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? He is a ___. || هو ___.
- man *
- men
> رجل واحد: [[a man]].
? They are ___. || هم ___.
- men *
- man
> أكثر من رجل: [[men]].
? It's a ___. || إنه ___.
- bed *
- bad
> [[bed]] = سرير، و [[bad]] = سيئ.
~~~

## ٦. الصوت الضعيف /ə/

أكثر صوت في الإنجليزية، واسمه schwa. فمك مسترخٍ تمامًا، وتقول «أَ» قصيرة دون أي جهد. يأتي في أي مقطع **غير مضغوط**:

| الكلمة | تُنطق | لا تُنطق |
|---|---|---|
| [[a]] | /ə/ «أَ» | «إيه» (هذا اسم الحرف) |
| [[the]] | /ðə/ «ذَ» | «ذي» |
| [[teacher]] | /ˈtiːtʃə/ «تيتشَه» | «تيتشير» |
| [[address]] | /əˈdres/ «أَدرِس» | «آدريس» |
| [[afternoon]] | /ˌɑːftəˈnuːn/ «آفتَنون» | «أفتير نون» |

~~~en استمع إلى المقطع الضعيف
a teacher || معلّم
the address || العنوان
Good afternoon, Mr Baker. || مساء الخير يا سيد بيكر.
~~~

في كل كلمة مقطع واحد قوي، والباقي ضعيف. يضع القاموس [[ˈ]] قبل المقطع القوي: في /ˈtiːtʃə/ المقطع القوي [[tea]]. أما في العربية فالمقاطع متساوية تقريبًا، ولذلك يبدو كلامنا بالإنجليزية «متقطّعًا».

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? teacher = ___ || أي مقطع هو القوي؟
- TEA-cher *
- tea-CHER
> /ˈtiːtʃə/: الضغط على [[tea]]، و [[cher]] ضعيفة «تشَه».
? address = ___ || أي مقطع هو القوي؟
- ad-DRESS *
- AD-dress
> /əˈdres/: [[a]] في أولها ضعيفة «أَ».
? afternoon = ___ || أي مقطع هو القوي؟
- af-ter-NOON *
- AF-ter-noon
> /ˌɑːftəˈnuːn/: الضغط على [[noon]].
~~~

## ٧. الحروف الصامتة

حروف تُكتب ولا تُنطق. لا توجد قاعدة كاملة، لكن هناك مجموعات تتكرر:

| المجموعة | الصامت | أمثلة |
|---|---|---|
| [[kn-]] | k | [[know]] /nəʊ/ مثل [[no]] تمامًا |
| [[wr-]] | w | [[write]] /raɪt/ مثل [[right]] |
| [[-gh-]] | gh | [[night]]، [[right]]، [[eight]] |
| [[-sten]] و [[-stle]] | t | [[listen]] /ˈlɪsən/ |
| [[e]] في الآخر | e | [[name]]، [[write]]، [[same]] |
| [[r]] في الآخر (البريطانية) | r | [[teacher]]، [[later]] |

~~~en حروف صامتة
I know your name. || أعرف اسمك.
Listen and write. || استمع واكتب.
Good night! || تصبح على خير!
~~~

~~~fill Complete the words with the silent letters. (أكمل الكلمات بالحروف الصامتة)
I [k]now your name. || أعرف اسمك.
[W]rite your name, please. || اكتب اسمك من فضلك.
Good ni[gh]t! || تصبح على خير!
Lis[t]en to the teacher. || استمع إلى المعلّم.
~~~

## ٨. حروف ساكنة متتالية

العربية لا تبدأ الكلمة بحرفين ساكنين، ولا تجمع عادةً ثلاثة حروف ساكنة متتالية، فيُقحم لساننا حركة: «إستريت» و «سِبرينغ» و «أسكِد». أما الإنجليزية فتصل الحروف ببعضها:

| خطأ | صواب |
|---|---|
| «إستريت»، «سِتريت» | [[street]] /striːt/: ابدأ بـ «سسس» طويلة ثم ادخل على «تريت» |
| «إسبِل» | [[spell]] /spel/ |
| «أسكِد» | [[asked]] /ɑːskt/: مقطع **واحد** |
| «فريندِس» | [[friends]] /frendz/ |

~~~en دون إقحام حركة
street. spell. school. || شارع. يتهجّى. مدرسة.
asked. friends. || سأل. أصدقاء.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? street = ___ || كم مقطعًا في الكلمة؟
- 1 *
- 2
> /striːt/ مقطع واحد، دون حركة قبل [[s]].
? asked = ___ || كم مقطعًا في الكلمة؟
- 1 *
- 2
> /ɑːskt/ مقطع واحد: لا تقل «أسكِد».
? friends = ___ || كم مقطعًا في الكلمة؟
- 1 *
- 2
> /frendz/ مقطع واحد: لا تقل «فريندِس».
~~~

## الكلمات

~~~words الصوت والكلام
a sound, sounds | صوت | This sound is new to me. | هذا الصوت جديد عليّ.
a word, words | كلمة | What's this word? | ما هذه الكلمة؟
listen | يستمع، ينصت | Listen to the teacher. | استمع إلى المعلّم.
say | يقول | Say it again, please. | قلها مرة أخرى من فضلك.
a mouth, mouths | فم | Open your mouth. | افتح فمك.
same | نفسه، ذاته (مثل الآخر تمامًا) | We have the same name. | لدينا الاسم نفسه.
different | مختلف | My surname is different. | اسم عائلتي مختلف.
long | طويل | It's a long word. | إنها كلمة طويلة.
short | قصير | My name is short. | اسمي قصير.
~~~

## كلمات إضافية من تمارين النطق

لا يلزمك حفظها الآن. هي هنا لتسمع الفرق.

~~~words من تمارين النطق
a ship, ships | سفينة | This is a ship. | هذه سفينة.
a sheep, sheep | خروف | This is a sheep. | هذا خروف.
a van, vans | شاحنة صغيرة | This is my van. | هذه شاحنتي الصغيرة.
a fan, fans | مروحة، وأيضًا: مشجّع | Is this a fan? | هل هذه مروحة؟
a ferry, ferries | عبّارة | This is the ferry. | هذه هي العبّارة.
a leaf, leaves | ورقة شجر | This is a leaf. | هذه ورقة شجر.
pack | يحزم (الحقيبة) | I pack my bag. | أحزم حقيبتي.
bark | ينبح، نباح | Dogs bark. | الكلاب تنبح.
~~~

## النغمة

~~~en النغمة تغيّر المعنى
Sorry. || آسف. (الصوت ينخفض)
Sorry? || عفوًا؟ لم أسمع. (الصوت يرتفع)
~~~

الكلمة نفسها، والنغمة هي التي حدّدت المعنى. والقاعدة التي تعلّمتها: في سؤال [[yes]] أو [[no]] يرتفع صوتك، وفي الجملة الخبرية وسؤال [[what]] ينخفض.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: I'm in the park. B: ___ Say it again, please. || ب: ___ (لم يسمع جيدًا) قوليها مرة أخرى من فضلك.
- Sorry? *
- Sorry.
- Thanks.
> لم يسمع جيدًا، فيسأل بصوت مرتفع: [[Sorry?]]
? A: I'm not very well today. B: Oh, I'm ___ || ب: آه، ___ (يتعاطف معه، ولا يسأل).
- sorry. *
- sorry?
> هنا ليس سؤالًا: الصوت ينخفض، وفي الكتابة نقطة.
~~~

## قلها بصوتك

~~~speak
Thank you very much. || شكرًا جزيلًا.
This is my mother. || هذه أمي.
I live in Green Street. || أسكن في شارع غرين.
The man is in the park. || الرجل في الحديقة.
Three pens, please. || ثلاثة أقلام من فضلك.
~~~

## إملاء

~~~dictate
This is a ship.
f: Listen to the sound.
The man is in the park.
f: I know this word.
Say it again, please.
~~~

## استمع وأجب

استمع إلى كل كلمة مرة واحدة، واختر. وإذا أخطأت، فشغّلها بـ 🐢 وانظر في المرآة.

~~~hear
m: sheep || خروف
? Which word is it? || أي كلمة هي؟
- ship || سفينة
- sheep * || خروف

f: man || رجل
? Which word is it? || أي كلمة هي؟
- man * || رجل
- men || رجال

m: three || ثلاثة
? Which word is it? || أي كلمة هي؟
- tree || شجرة
- three * || ثلاثة

f: live || يسكن
? Which word is it? || أي كلمة هي؟
- live * || يسكن
- leave || يغادر

m: van || شاحنة صغيرة
? Which word is it? || أي كلمة هي؟
- fan || مروحة
- van * || شاحنة صغيرة
~~~

## من الحياة الحقيقية

كل فيديو دقيقة أو دقيقتان عن صوت واحد، مع صورة قريبة للفم.

~~~yt AZRREr7DqqM The sound /p/ (BBC Learning English)
- **أثناء المشاهدة:** ضع يدك أمام فمك، واشعر بالهواء مع كل كلمة.
- **بعد المشاهدة:** قل [[pen, Ben, park, bark]] بهذا الترتيب ٣ مرات.
~~~

~~~yt b4Aj3k65HSo The sound /θ/ (BBC Learning English)
- **أثناء المشاهدة:** انظر إلى لسان المعلّم: هل يظهر بين أسنانه أم لا؟
- **بعد المشاهدة:** قل [[thanks, think, three, mouth]]. إذا بقي لسانك في الداخل، فسيخرج الصوت «س».
~~~

~~~yt wg0P0oYkniE The sound /ə/ (BBC Learning English)
- **قبل التشغيل:** خمّن المقطع الضعيف في [[teacher]] و [[address]] و [[afternoon]].
- **بعد المشاهدة:** قل الجملة [[The teacher is in the park]]، واجعل [[the]] قصيرة جدًا.
~~~`,
          deep: {
            why: R`أذنك تترجم أي صوت جديد إلى أقرب صوت تعرفه. لذلك تُسمع [[pen]] في البداية «بن». والتمرين يصنع خانة جديدة للصوت في ذهنك، وبعدها ستسمعه صحيحًا في أي حوار. ومعيار CEFR في A1 لا يطلب إلا أن يكون نطقك للكلمات المحفوظة مفهومًا، وأن تقلّد الصوت بشكل صحيح إذا وجّهك أحد.`,
            how: R`لكل صوت ٣ أسئلة: أين الشفتان؟ أين اللسان؟ هل يهتز الحلق أم لا؟ [[p]] و [[b]] الشفتان نفسهما واللسان نفسه، والفرق في الحلق. وكذلك [[f]] و [[v]]. وفي [[th]] اللسان بين الأسنان. وفي /ɪ/ و /iː/ الفرق في شدّ الشفتين.`,
            when: R`٥ دقائق كل يوم أفضل من ساعة في الأسبوع. ابدأ بالصوتين اللذين يربكانك أنت، لا بالثمانية كلها. وإذا قال لك أحد [[Sorry?]]، فقل الكلمة مرة أخرى أبطأ وافتح فمك، ولا ترفع صوتك.`,
            mistakes: R`- «بارك» و «بيبر» دون نفخة: [[park]] و [[paper]] بنفخة هواء.
- «زانك يو» أو «سانك يو»: لسانك بين أسنانك، ث.
- «إستريت» و «إسكول»: ابدأ بالـ [[s]] مباشرة.
- أن تنطق الـ [[k]] في [[know]]، والـ [[w]] في [[write]].
- أن تقول [[a]] «إيه» في وسط الجملة: هي «أَ» ضعيفة.
- أن تحفظ كلمة من كتابتها دون أن تسمعها: استمع أولًا دائمًا.`
          },
          try: R`اختر صوتًا واحدًا فقط من الثمانية، الصوت الذي تشعر أنه الأصعب عليك. سجّل كلماته من الدرس اليوم، وسجّلها مرة أخرى بعد أسبوع، واستمع إلى التسجيلين متتاليين.`,
          practice: [
            { lvl: 'سريع', t: R`**Choose the words. (اختر الكلمات)** أمسك ورقة خفيفة أمام فمك وقل: [[pen]]، [[Ben]]، [[park]]، [[bark]]، [[pack]]، [[back]]. مع أي ثلاث كلمات تحرّكت الورقة؟`,
              done: R`تحرّكت الورقة مع ٣ كلمات فقط، وكلها فيها [[p]]`,
              sol: R`~~~en
pen. park. pack. || الورقة تتحرك
Ben. bark. back. || الورقة لا تتحرك تقريبًا
~~~

**الإجابة:** [[pen]] و [[park]] و [[pack]]، لأن /p/ تخرج معها نفخة هواء.

**إذا تحرّكت مع الكلمات الست:** أنت تدفع الهواء مع [[b]] أيضًا. شغّل حلقك قبل أن تفتح شفتيك.
**إذا لم تتحرك أبدًا:** قل «پ» كأنك تطفئ شمعة بنفخة قصيرة.` },
            { lvl: 'سريع', t: R`**Find the silent letters. (أوجد الحروف الصامتة)** في كل كلمة حرف أو أكثر لا يُنطق. حدّده: [[know]]، [[write]]، [[night]]، [[listen]]، [[name]]، [[eight]]`,
              done: R`٦ كلمات، وحدّدت الحرف الصامت في كل منها`,
              sol: R`| الكلمة | الصامت | تُنطق |
|---|---|---|
| [[know]] | k | /nəʊ/ |
| [[write]] | w و e | /raɪt/ |
| [[night]] | gh | /naɪt/ |
| [[listen]] | t | /ˈlɪsən/ |
| [[name]] | e | /neɪm/ |
| [[eight]] | gh | /eɪt/ |

**الـ [[e]] الأخيرة** لا تُنطق، لكن لها وظيفة: تجعل الحرف المتحرك الذي قبل الحرف الساكن الأخير يُنطق باسمه. [[a]] في [[name]] = «إيه»، و [[i]] في [[write]] = «آي». وهذه قاعدة غالبة لا دائمة: في [[live]] مثلًا الـ [[i]] قصيرة /ɪ/.` },
            { lvl: 'تطبيق', t: R`**Sort the words. (صنّف الكلمات)** ضع كل كلمة في خانتها: [[this, thanks, three, the, mother, mouth, that, think]]. خانة /θ/ (ث) أم /ð/ (ذ)؟`,
              done: R`٤ كلمات في كل خانة، وقلت كل كلمة بصوت عالٍ`,
              sol: R`| /θ/ ث | /ð/ ذ |
|---|---|
| [[thanks]] | [[this]] |
| [[three]] | [[that]] |
| [[think]] | [[the]] |
| [[mouth]] | [[mother]] |

**كيف تعرف دون حفظ:** ضع يدك على حلقك وقل الكلمة. هل تشعر باهتزاز؟ إذن /ð/. لا اهتزاز؟ إذن /θ/. والكلمات الصغيرة التي تتكرر كثيرًا ([[the, this, that]]) كلها /ð/.` },
            { lvl: 'تطبيق', t: R`**Listen and choose. (استمع واختر)** شغّل كل سؤال مرة واحدة فقط وأجب. الكلمة هذه المرة داخل جملة، وهذا أصعب.`,
              done: R`٣ من ٤ على الأقل من المرة الأولى`,
              sol: R`~~~hear
m: The men are in the van. || الرجال في الشاحنة الصغيرة.
? One man or more? || رجل واحد أم أكثر؟
- one man || رجل واحد
- two men or more * || رجلان أو أكثر

f: I leave at eight. || أغادر في الثامنة.
? Which word is it? || أي كلمة هي؟
- live || يسكن
- leave * || يغادر

m: It's a bad bed. || إنه سرير سيئ.
? Which word is first? || أي كلمة جاءت أولًا؟
- bad * || سيئ
- bed || سرير

f: The park is very nice. || الحديقة جميلة جدًا.
? What is nice? || ما الجميل؟
- the park * || الحديقة
- the ferry || العبّارة
~~~

**للكلمة داخل الجملة دليل آخر:** [[men]] معها [[are]]، و [[I leave at eight]] فيها ساعة، فالمعنى «أغادر» لا «أسكن». أذنك وعقلك يعملان معًا.` },
            { lvl: 'تحدي', t: R`**Read aloud and record. (اقرأ بصوت عالٍ وسجّل)** سجّل هذه الفقرة كلها، ثم قيّم نفسك بالجدول الذي في الحل: [[Hello! My name is Paul. This is my mother. We live in Green Street. I think the park is very nice. Thanks! Good night!]]`,
              done: R`سجّلت مرتين: مرة قبل أن تنظر إلى الجدول، ومرة بعده`,
              sol: R`~~~en Paul=m
Paul: Hello! My name is Paul. This is my mother. || أهلًا! اسمي بول. هذه أمي.
Paul: We live in Green Street. || نسكن في شارع غرين.
Paul: I think the park is very nice. || أرى أن الحديقة جميلة جدًا.
Paul: Thanks! Good night! || شكرًا! تصبحون على خير!
~~~

| استمع في تسجيلك إلى | إذا أخطأت يُسمع |
|---|---|
| [[Paul]] و [[park]] بنفخة | «بول»، «بارك» |
| [[This]] و [[mother]] بـ ذ | «زيس»، «مازر» |
| [[think]] و [[Thanks]] بـ ث | «سينك»، «سانكس» |
| [[live]] قصيرة | «ليف» طويلة (= نغادر) |
| [[Street]] دون حركة في أولها | «إستريت» |
| [[very]] باهتزاز | «فيري» (= عبّارة) |
| [[Good night]] دون g في الوسط | «نايغت» |

**نقطة لكل سطر.** ٥ من ٧ ممتاز في الأسبوع الأول. وما أخطأت فيه هو تمرينك هذا الأسبوع، واترك الباقي.` },
          ],
          ref: [
            { t: "BBC Learning English: The Sounds of English (٤٤ صوتًا بالفيديو)", url: "https://www.bbc.co.uk/learningenglish/english/features/pronunciation" },
            { t: "Cambridge Dictionary: رموز النطق (phonetic symbols)", url: "https://dictionary.cambridge.org/help/phonetics.html" },
            { t: "Britfone: قاموس النطق البريطاني بـ IPA", url: "https://github.com/JoseLlarena/Britfone" },
            { t: "CEFR Companion volume: Phonological control، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
        {
          cmd: "I'm from Egypt",
          title: "البلد والجنسية واللغة",
          pre: ["ena1/My name is Nour"],
          desc: R`تقول من أين أنت وأين تسكن وما اللغات التي تتكلمها: [[I'm from Egypt. I live in Cairo. I speak Arabic and English.]] وتسأل: [[Where are you from?]]

انتبه إلى ٣ كلمات متشابهة: البلد [[Egypt]]، والجنسية [[Egyptian]]، واللغة [[Arabic]]. والثلاث تُكتب بحرف كبير.`,
          teach: R`## الموقف

في الاستراحة، وقفت مع أشخاص من بلاد مختلفة. كل واحد يسأل الآخر: من أين أنت؟ أين تسكن هنا؟ ما اللغات التي تتكلمها؟

## استمع: في الاستراحة

~~~en Maria=f Karim=m
Maria: Hi, Karim! Where are you from? || أهلًا يا كريم! من أين أنت؟
Karim: I'm from Egypt. And you? || أنا من مصر. وأنتِ؟
Maria: I'm from Spain. Are you from Cairo? || أنا من إسبانيا. هل أنت من القاهرة؟
Karim: No, I'm not. I'm from Aswan. It's a city in the south. || لا. أنا من أسوان. إنها مدينة في الجنوب.
Maria: Nice! Do you speak Spanish? || جميل! هل تتكلم الإسبانية؟
Karim: No, I speak Arabic and a little English. || لا، أتكلم العربية وقليلًا من الإنجليزية.
~~~

## استمع: وعن الأصدقاء

~~~en Maria=f Karim=m
Maria: Who's that? Is he English? || من هذا؟ هل هو إنجليزي؟
Karim: No, he isn't. He's Turkish. His name is Emre. || لا. إنه تركي. اسمه إمري.
Maria: And where is she from? || ومن أين هي؟
Karim: She's from China. They live in London now. || هي من الصين. يسكنان في لندن الآن.
Maria: And we live in London too! || ونحن أيضًا نسكن في لندن!
~~~

~~~fill Complete the sentences. (أكمل الجمل)
Where are you [from]? || من أين أنت؟
I speak Arabic and a [little] English. || أتكلم العربية وقليلًا من الإنجليزية.
They [live] in London now. || يسكنان في لندن الآن.
~~~

## الكلمات

~~~words من أين وأين
from | من (المكان الذي أتيت منه) | I'm from Egypt. | أنا من مصر.
where | أين، من أين | Where are you from? | من أين أنت؟
in | في | m: I live in Cairo. | أسكن في القاهرة.
live | يعيش، يسكن | We live in London. | نسكن في لندن.
a country, countries | بلد، دولة | Egypt is a big country. | مصر بلد كبير.
a city, cities | مدينة | Alexandria is a nice city. | الإسكندرية مدينة جميلة.
a capital, capitals | عاصمة (وأيضًا: حرف كبير) | Cairo is the capital of Egypt. | القاهرة عاصمة مصر.
the world | العالم، الدنيا | London is famous all over the world. | لندن مشهورة في كل أنحاء العالم.
a nationality, nationalities | جنسية | What's your nationality? | ما جنسيتك؟
~~~

~~~words اللغة
a language, languages | لغة | Arabic is my first language. | العربية لغتي الأولى.
speak | يتكلم (لغة) | I speak Arabic. | أتكلم العربية.
Arabic | العربية (اللغة) | My mother speaks Arabic. | تتكلم أمي العربية.
English | الإنجليزية (اللغة)، وأيضًا: إنجليزي (الجنسية) | I speak a little English. | أتكلم قليلًا من الإنجليزية.
~~~

~~~words هو وهي وهم
he | هو (رجل أو ولد) | He is from Turkey. | هو من تركيا.
she | هي (امرأة أو بنت) | She is from China. | هي من الصين.
it | هو أو هي (لأي شيء غير الإنسان) | Aswan is nice. It's in the south. | أسوان جميلة. إنها في الجنوب.
we | نحن | We are from Egypt. | نحن من مصر.
they | هم (أشخاص أو أشياء) | They are from Spain. | هم من إسبانيا.
~~~

~~~words الاتجاهات
north | شمال | Alexandria is in the north of Egypt. | الإسكندرية في شمال مصر.
south | جنوب | Aswan is in the south. | أسوان في الجنوب.
east | شرق | Sinai is in the east of Egypt. | سيناء في شرق مصر.
west | غرب | Siwa is in the west. | سيوة في الغرب.
~~~

## القاعدة ١: ٣ طرق لتقول من أين أنت

| الطريقة | الجملة | ملاحظة |
|---|---|---|
| البلد | [[I'm from Egypt.]] | الأشيع |
| المدينة | [[I'm from Cairo.]] | |
| الجنسية | [[I'm Egyptian.]] | دون [[from]] ودون [[a]] |

[[I'm from Egyptian]] خطأ، و [[I'm Egypt]] خطأ (كأنك تقول «أنا مصر»).

في السؤال [[Where are you from?]] تبقى [[from]] **في الآخر**. في العربية «من أين» في البداية، وفي الإنجليزية «أين… من».

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'm ___ Egypt. || أنا ___ مصر.
- from *
- of
- to
> مع اسم البلد نقول [[from]].
? I'm ___. || أنا ___.
- Egyptian *
- Egypt
- from Egyptian
> الجنسية تأتي بعد [[am]] مباشرة، دون [[from]].
? Where are you ___? || سؤال عن بلدك.
- from *
- of
- live
> [[from]] في آخر السؤال.
~~~

## القاعدة ٢: البلد والجنسية واللغة

| البلد | الجنسية | اللغة |
|---|---|---|
| [[Egypt]] مصر | [[Egyptian]] | [[Arabic]] |
| [[Sudan]] السودان | [[Sudanese]] | [[Arabic]] |
| [[England]] إنجلترا | [[English]] | [[English]] |
| [[Britain]] أو [[the UK]] بريطانيا | [[British]] | [[English]] |
| [[America]] أو [[the USA]] أمريكا | [[American]] | [[English]] |
| [[Germany]] ألمانيا | [[German]] | [[German]] |
| [[France]] فرنسا | [[French]] | [[French]] |
| [[Spain]] إسبانيا | [[Spanish]] | [[Spanish]] |
| [[Italy]] إيطاليا | [[Italian]] | [[Italian]] |
| [[Turkey]] تركيا | [[Turkish]] | [[Turkish]] |
| [[China]] الصين | [[Chinese]] | [[Chinese]] |
| [[Japan]] اليابان | [[Japanese]] | [[Japanese]] |

النهايات ٣ مجموعات: [[-an]] أو [[-ian]] ([[Egyptian, American, Italian]])، و [[-ish]] ([[English, Spanish, Turkish]])، و [[-ese]] ([[Chinese, Japanese, Sudanese]]). أما [[French]] و [[German]] فوحدهما.

الجنسية واحدة للرجل والمرأة والجمع: [[He's Egyptian. She's Egyptian. They're Egyptian.]]

~~~words الجنسيات
Egyptian | مصري | I'm Egyptian. | أنا مصرية.
Sudanese | سوداني | My friend is Sudanese. | صديقي سوداني.
British | بريطاني | Mr Wilson is British. | السيد ويلسون بريطاني.
American | أمريكي | She isn't British. She's American. | ليست بريطانية. إنها أمريكية.
German | ألماني (الجنسية واللغة) | Anna is German. | آنا ألمانية.
French | فرنسي (الجنسية واللغة) | He's French. | هو فرنسي.
Spanish | إسباني (الجنسية واللغة) | Maria is Spanish. | ماريا إسبانية.
Italian | إيطالي (الجنسية واللغة) | They are Italian. | هم إيطاليون.
Turkish | تركي (الجنسية واللغة) | She's Turkish. | هي تركية.
Chinese | صيني (الجنسية واللغة) | Are you Chinese? | هل أنت صيني؟
Japanese | ياباني (الجنسية واللغة) | I speak a little Japanese. | أتكلم قليلًا من اليابانية.
~~~

~~~en استمع إليها متتالية
I'm Egyptian. I speak Arabic. || أنا مصري. أتكلم العربية.
Anna is German. She speaks German. || آنا ألمانية. تتكلم الألمانية.
They're from Japan. They're Japanese. || هم من اليابان. هم يابانيون.
My friend is from the UK. He's British. || صديقي من المملكة المتحدة. هو بريطاني.
~~~

**لغة المصري [[Arabic]] لا [[Egyptian]].** و «عربي» لها كلمتان: [[Arabic]] للغة، و [[Arab]] للشخص. و [[the UK]] و [[the USA]] و [[the UAE]] معها [[the]]، وباقي البلاد التي في الجدول دونها.

~~~fill Complete the sentences. (أكمل الجمل)
He's from Spain. He's [Spanish]. || هو من إسبانيا. هو إسباني.
I'm from Japan. I'm [Japanese]. || أنا من اليابان. أنا ياباني.
I'm Egyptian. I speak [Arabic]. || أنا مصري. أتكلم العربية.
She's from Germany. She speaks [German]. || هي من ألمانيا. تتكلم الألمانية.
~~~

## القاعدة ٣: من يفعل ماذا (الضمائر)

| بالعربية | الضمير | لمن |
|---|---|---|
| أنا | [[I]] | |
| أنتَ، أنتِ، أنتم | [[you]] | لواحد أو أكثر |
| هو | [[he]] | رجل |
| هي | [[she]] | امرأة |
| هو أو هي لغير الإنسان | [[it]] | مدينة، قلم، اسم، حيوان |
| نحن | [[we]] | |
| هم | [[they]] | أشخاص **أو أشياء** |

في العربية كل شيء إمّا مذكر وإمّا مؤنث: «المدينة **هي**». أما في الإنجليزية فالأشياء كلها [[it]]: [[Aswan is a city. It is in the south.]] وإذا قلت [[She is in the south]] فسيظنون أنك تتكلم عن امرأة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Aswan is a city. ___ is in the south. || أسوان مدينة. ___ في الجنوب.
- It *
- She
- He
> المدينة شيء، فنقول [[it]].
? Tom and Ben are students. ___ are from London. || توم وبن طالبان. ___ من لندن.
- They *
- We
- He
> أكثر من شخص: [[they]].
? Mona is from Egypt. ___ is Egyptian. || منى من مصر. ___ مصرية.
- She *
- He
- It
> امرأة: [[she]].
~~~

## القاعدة ٤: ترتيب الجملة

للجملة الإنجليزية ترتيب ثابت: **مَن + الفعل + الباقي (ماذا، أين)**.

| مَن | الفعل | الباقي |
|---|---|---|
| [[I]] | [[live]] | [[in Cairo]] |
| [[We]] | [[speak]] | [[Arabic]] |
| [[My friend]] | [[is]] | [[from Spain]] |

وهناك فرقان عن العربية:

- في العربية يمكن أن تقول «أسكن في القاهرة» دون «أنا». أما في الإنجليزية **فلا بد** من [[I]]: [[Live in Cairo]] ناقصة.
- في العربية يمكن أن تبدأ بالفعل: «تتكلم منى العربية». أما في الإنجليزية فالشخص أولًا دائمًا: [[Mona speaks Arabic]].

انتبه إلى [[speaks]] و [[lives]]: مع [[he]] و [[she]] و [[it]] وأي اسم مفرد (مثل [[Mona]]) يأخذ الفعل [[s]]. القاعدة كاملة في وحدة «اليوم والوقت»، ويكفي الآن أن تعرفها عندما تراها:

~~~en
I live in Giza. He lives in Giza. || أنا أسكن في الجيزة. هو يسكن في الجيزة.
I speak Arabic. She speaks Arabic. || أنا أتكلم العربية. هي تتكلم العربية.
~~~

~~~order Put the words in order. (رتّب الكلمات)
I / live / in / Cairo. || أسكن في القاهرة.
My / friend / is / from / Spain. || صديقي من إسبانيا.
Mona / speaks / Arabic. || تتكلم منى العربية.
~~~

## القاعدة ٥: in مع المكان، ولغتك الأم

- تسكن **في** بلد أو مدينة أو جهة: [[in Egypt]]، [[in London]]، [[in the south]]. ومع الجهات تضيف [[the]].
- لغتك الأم: [[My first language is Arabic.]] وفي بعض الاستمارات [[mother tongue]]، بالمعنى نفسه.
- تتكلمها قليلًا: [[I speak a little English.]]

~~~fill Complete the sentences. (أكمل الجمل)
I live [in] Alexandria. || أسكن في الإسكندرية.
Aswan is in [the] south of Egypt. || أسوان في جنوب مصر.
My [first] language is Arabic. || لغتي الأم العربية.
~~~

## مقارنة بالعربية

- «من أين» كلمتان متجاورتان في العربية، ومتباعدتان في الإنجليزية: [[Where … from?]]
- «أنا مصري» = [[I'm Egyptian]] بحرف كبير. لا توجد في العربية حروف كبيرة، فهذا يسقط كثيرًا في الكتابة.
- سؤال [[Where are you from?]] عادي جدًا وليس تدخّلًا. وإذا كنت تسكن خارج بلدك، فقد تسمع بعده [[Where are you from originally?]] = من أين أصلك؟

## النطق

- **[[Egypt]]** /ˈiːdʒɪpt/ «إيجِبْت»: جيم معطّشة، وآخرها [[pt]] دون حركة بينهما.
- **[[Egyptian]]** /ɪˈdʒɪpʃən/ «إجِبْشَن»: انتقل الضغط إلى المقطع الثاني.
- **[[Chinese, Japanese]]**: الضغط على آخر مقطع «تشايـنيز». و [[China]] و [[Japan]]: [[CHIna]] و [[jaPAN]].
- **[[live]]** قصيرة /lɪv/ (درس الأصوات)، و **[[world]]** /wɜːld/ «وِهْلد» دون راء واضحة.

## قلها بصوتك

~~~speak
Where are you from? || من أين أنت؟
I'm from Egypt. I'm Egyptian. || أنا من مصر. أنا مصري.
I live in Cairo. It's the capital. || أسكن في القاهرة. إنها العاصمة.
I speak Arabic and a little English. || أتكلم العربية وقليلًا من الإنجليزية.
She's from China. She's Chinese. || هي من الصين. هي صينية.
~~~

## إملاء

~~~dictate
Where are you from?
f: I'm from Egypt.
He is Turkish.
f: We live in a big city.
My first language is Arabic.
~~~

## استمع وأجب

~~~hear
f: My name is Anna. I'm German, but I live in London. || اسمي آنا. أنا ألمانية، لكني أسكن في لندن.
? Where does she live? || أين تسكن؟
- in Germany || في ألمانيا
- in London * || في لندن
? What's her nationality? || ما جنسيتها؟
- British || بريطانية
- German * || ألمانية

m: Luxor is a famous city in the south of Egypt. || الأقصر مدينة مشهورة في جنوب مصر.
? Where is Luxor? || أين الأقصر؟
- in the south * || في الجنوب
- in the north || في الشمال
- in the east || في الشرق
~~~

## من الحياة الحقيقية

~~~yt 31y2Bq1RYQA Saying where you're from (BBC Learning English)
- **قبل التشغيل:** اكتب من ذاكرتك أسماء ٥ بلاد وجنسياتها.
- **أثناء المشاهدة:** من أين كل شخص؟ اكتب البلد والجنسية.
- **بعد المشاهدة:** قل ٣ جمل عن نفسك بالقالب نفسه: البلد، والمدينة، وأين تسكن.
~~~

~~~yt on_1sS6Ii8M How to talk about your home town (BBC Learning English)
- **قبل التشغيل:** في أي جهة مدينتك؟ هل هي كبيرة أم صغيرة؟
- **أثناء المشاهدة:** التقط أي كلمة تصف مدينة.
- **بعد المشاهدة:** صِف مدينتك في جملتين: [[It's a … city in the … of Egypt.]]
~~~`,
          deep: {
            why: R`[[Where are you from?]] ثاني سؤال في أي تعارف، وثاني ما يسأله ممتحن LanguageCert بعد التهجئة. ومنه يتفرّع كل حديث عن نفسك: بلدك، ولغتك، ومدينتك. والضمائر وترتيب الجملة اللذان هنا هما هيكل أي جملة ستقولها بعد ذلك.`,
            how: R`افصل في ذهنك بين ٣ خانات: مكان ([[Egypt]]) يأتي بعد [[from]] و [[in]]. ووصف ([[Egyptian]]) يأتي بعد [[am, is, are]] مباشرة. ولغة ([[Arabic]]) تأتي بعد [[speak]]. إذا عرفت الكلمة التي قبلها، فستعرف ماذا تختار.`,
            when: R`[[I'm from Egypt]] في الكلام العادي. و [[I'm Egyptian]] عادية أيضًا، وتجدها في الاستمارة تحت [[Nationality]]. وإذا كنت تكلّم شخصًا من بلدك فقل المدينة: [[I'm from Tanta]].`,
            mistakes: R`- [[I'm from Egyptian]]: إمّا [[from Egypt]] وإمّا [[Egyptian]].
- [[I speak Egyptian]]: اللغة [[Arabic]].
- [[From where are you?]]: الصواب [[Where are you from?]]
- [[I am live in Cairo]]: فعل واحد فقط: [[I live in Cairo]].
- [[egyptian]] و [[arabic]] و [[english]] بحرف صغير: كلها بحرف كبير.
- [[Cairo is nice. She is big.]]: المدينة [[it]].
- [[Is from Spain]]: ينقصها الشخص: [[He is from Spain]].`
          },
          try: R`اختر ٥ مشاهير من بلاد مختلفة (لاعبين أو ممثلين). قل عن كل واحد ٣ جمل: البلد، والجنسية، واللغة. مثال: [[He's from Argentina. He's Argentinian. He speaks Spanish.]]`,
          practice: [
            { lvl: 'سريع', t: R`**Complete the sentences. (أكمل الجمل)** بلد أم جنسية أم لغة؟ (١) [[I'm from …]] (مصر) (٢) [[She's …]] (إسبانية) (٣) [[We speak …]] (العربية) (٤) [[He's from …]] (فرنسا) (٥) [[They're …]] (صينيون)`,
              done: R`خمس كلمات، كلها بحرف كبير`,
              sol: R`~~~en
I'm from Egypt. || (١) أنا من مصر. (بعد from بلد)
She's Spanish. || (٢) هي إسبانية. (بعد is جنسية)
We speak Arabic. || (٣) نتكلم العربية. (بعد speak لغة)
He's from France. || (٤) هو من فرنسا. (بلد)
They're Chinese. || (٥) هم صينيون. (جنسية، ولا تُجمع)
~~~

**الخطأ الشائع:** [[She's Spain]] أو [[We speak Egyptian]]. انظر إلى الكلمة التي قبل الفراغ: بعد [[from]] بلد، وبعد [[am / is / are]] جنسية، وبعد [[speak]] لغة.` },
            { lvl: 'سريع', t: R`**Write the pronoun. (اكتب الضمير)** ضع ضميرًا مكان الاسم: (١) [[Mona]] (٢) [[Cairo]] (٣) [[Tom and Ben]] (٤) [[Mr Hill]] (٥) [[my friend and I]] (٦) [[the words]]`,
              done: R`٦ ضمائر، و [[it]] للمدينة`,
              sol: R`| الاسم | الضمير | لماذا |
|---|---|---|
| [[Mona]] | [[she]] | امرأة |
| [[Cairo]] | [[it]] | مدينة، ليست إنسانًا |
| [[Tom and Ben]] | [[they]] | أكثر من واحد |
| [[Mr Hill]] | [[he]] | رجل |
| [[my friend and I]] | [[we]] | أنا وهو = نحن |
| [[the words]] | [[they]] | الأشياء الكثيرة أيضًا [[they]] |

**الأدب في (٥):** ضع نفسك في الآخر: [[my friend and I]]، لا [[I and my friend]].` },
            { lvl: 'تطبيق', t: R`**Put the words in order. (رتّب الكلمات)** (١) [[from / you / where / are]] (٢) [[in / live / we / Alexandria]] (٣) [[is / the / Cairo / capital / Egypt / of]] (٤) [[speaks / friend / French / my]]`,
              done: R`٤ جمل، والأولى سؤال بعلامة [[?]]`,
              sol: R`~~~en
Where are you from? || من أين أنت؟
We live in Alexandria. || نسكن في الإسكندرية.
Cairo is the capital of Egypt. || القاهرة عاصمة مصر.
My friend speaks French. || صديقي يتكلم الفرنسية.
~~~

**كيف تفكّر:** ابحث عن الفعل أولًا ([[are, live, is, speaks]])، وضع قبله الشخص أو الشيء، وبعده الباقي. والسؤال وحده هو الذي يقدّم الفعل. وفي (٣) يصح أيضًا [[The capital of Egypt is Cairo.]]` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ الملفات الشخصية وأجب دون أن تفتح الترجمة.`,
              done: R`٤ إجابات صحيحة`,
              sol: R`~~~read Online friends
Hi! I'm Leo. I'm from Brazil and I live in Rome. I speak Italian and English. || أهلًا! أنا ليو. أنا من البرازيل وأسكن في روما. أتكلم الإيطالية والإنجليزية.
Hello! My name is Amira. I'm Egyptian. I live in Luxor, in the south of Egypt. My first language is Arabic. || أهلًا! اسمي أميرة. أنا مصرية. أسكن في الأقصر، في جنوب مصر. لغتي الأم العربية.
? Where does Leo live? || أين يسكن ليو؟
- in Brazil || في البرازيل
- in Italy * || في إيطاليا
? Who is from Egypt? || من منهما من مصر؟
- Leo || ليو
- Amira * || أميرة
? Is Luxor in the north? || هل الأقصر في الشمال؟
- Yes, it is. || نعم.
- No, it isn't. * || لا.
? Who speaks English? || من يتكلم الإنجليزية؟
- Leo * || ليو
- Amira || أميرة
~~~

**الفخ في السؤال الأول:** [[from Brazil]] غير [[live in Rome]]. السؤال قال [[live]]، وروما في إيطاليا.` },
            { lvl: 'تحدي', t: R`**Write about yourself and ask. (اكتب عن نفسك واسأل)** اكتب ٥ جمل عنك (الاسم، والبلد، والجنسية، وأين تسكن وفي أي جهة مدينتك، ولغاتك). ثم ٣ أسئلة تسألها لشخص جديد. سجّل كل ذلك.`,
              done: R`٥ جمل في كل منها فعل، و ٣ أسئلة مختلفة، وكل اسم بلد ولغة وجنسية بحرف كبير`,
              sol: R`**نموذج:**

~~~en Dina=f
Dina: Hello! My name is Dina. || أهلًا! اسمي دينا.
Dina: I'm from Egypt. I'm Egyptian. || أنا من مصر. أنا مصرية.
Dina: I live in Alexandria. It's a big city in the north. || أسكن في الإسكندرية. إنها مدينة كبيرة في الشمال.
Dina: My first language is Arabic. I speak a little French and English. || لغتي الأم العربية. أتكلم قليلًا من الفرنسية والإنجليزية.
Dina: Where are you from? Where do you live? What languages do you speak? || من أين أنت؟ أين تسكن؟ ما اللغات التي تتكلمها؟
~~~

**قيّم نفسك من ٥:** (١) في كل جملة شخص وفعل. (٢) بعد [[from]] بلد أو مدينة. (٣) [[it]] للمدينة. (٤) الحروف الكبيرة. (٥) الأسئلة تبدأ بـ [[Where]] أو [[What]]، وصوتك ينخفض في آخرها.` },
          ],
          ref: [
            { t: "Functions and Notions A1 (Breakthrough): Personal identification، nationality و origin", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "British Council / EAQUALS Core Inventory: A1، Nationalities and countries", url: "https://www.eaquals.org/wp-content/uploads/EAQUALS_British_Council_Core_Curriculum_April2011.pdf" },
            { t: "Cambridge Grammar: Nationalities, languages, countries and regions", url: "https://dictionary.cambridge.org/grammar/british-grammar/nationalities-languages-countries-and-regions" },
            { t: "Cambridge Grammar: Pronouns, personal", url: "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-personal-i-me-you-him-it-they-etc" },
          ]
        },
        {
          cmd: "I'm twenty-five years old",
          title: "الأرقام من ٠ إلى ١٠٠، والعمر، ورقم الهاتف",
          pre: ["ena1/My name is Nour", "ena1/The sounds of English"],
          desc: R`الأرقام من ٠ إلى ١٠٠، وبها تقول عمرك ([[I'm twenty-five]]) ورقم هاتفك رقمًا رقمًا. وأكثر ما يُربك الجميع: [[thirteen]] (١٣) و [[thirty]] (٣٠).

العمر في الإنجليزية مع **be** لا مع [[have]]: «عمري ٢٥ سنة» = [[I'm twenty-five years old]]، وحرفيًا «أنا ٢٥ سنة».`,
          teach: R`## الموقف

تشترك في نادٍ رياضي. الموظفة تريد عمرك ورقم هاتفك، وتخبرك برقم خزانتك. كل شيء أرقام، وكل شيء بسرعة.

## استمع: في النادي الرياضي

~~~en Receptionist=f Adam=m
Receptionist: Hello! What's your name, please? || أهلًا! ما اسمك من فضلك؟
Adam: Adam Fathy. || آدم فتحي.
Receptionist: And how old are you, Adam? || وكم عمرك يا آدم؟
Adam: I'm twenty-five years old. || عمري خمس وعشرون سنة.
Receptionist: Great. What's your phone number? || ممتاز. ما رقم هاتفك؟
Adam: It's oh seven seven double oh, nine double oh, one four two. || صفر سبعة سبعة صفر صفر، تسعة صفر صفر، واحد أربعة اثنان.
Receptionist: Thank you. You are number thirty. || شكرًا. رقمك ثلاثون.
Adam: Sorry, thirteen or thirty? || عفوًا، ثلاثة عشر أم ثلاثون؟
Receptionist: Thirty. Three, zero. || ثلاثون. ثلاثة، صفر.
~~~

الرقم في الحوار [[07700 900142]]. الأرقام التي تبدأ بـ [[07700 900]] محجوزة في بريطانيا للأفلام والكتب، أي أنها ليست رقم أحد.

~~~fill Complete the sentences. (أكمل الجمل)
How [old] are you? || كم عمرك؟
I'm twenty-five [years] old. || عمري خمس وعشرون سنة.
Sorry, thirteen [or] thirty? || عفوًا، ثلاثة عشر أم ثلاثون؟
~~~

## الأرقام من ٠ إلى ١٢

هذه يجب أن تحفظها واحدًا واحدًا:

~~~words من ٠ إلى ٦
zero | صفر | My number is zero. | رقمي صفر.
one | واحد | I have one name. | لديّ اسم واحد.
two | اثنان | I have two brothers. | لديّ أخوان.
three | ثلاثة | I speak three languages. | أتكلم ثلاث لغات.
four | أربعة | My name has four letters. | يتكوّن اسمي من أربعة أحرف.
five | خمسة | She is five years old. | عمرها خمس سنوات.
six | ستة | He is six today. | أتمّ ست سنوات اليوم.
~~~

~~~words من ٧ إلى ١٢
seven | سبعة | I have seven friends here. | لديّ سبعة أصدقاء هنا.
eight | ثمانية | The number is eight. | الرقم ثمانية.
nine | تسعة | They are nine years old. | عمرهم تسع سنوات.
ten | عشرة | Say ten words. | قل عشر كلمات.
eleven | أحد عشر | My address is 11 Park Street: number eleven. | عنواني ١١ شارع بارك: رقم أحد عشر.
twelve | اثنا عشر | Twelve students are here. | يوجد هنا اثنا عشر طالبًا.
~~~

## من ١٣ إلى ١٩: الرقم + teen

~~~words من ١٣ إلى ١٩
thirteen | ثلاثة عشر | He is thirteen. | عمره ثلاث عشرة سنة.
fourteen | أربعة عشر | I have fourteen emails. | لديّ أربع عشرة رسالة إلكترونية.
fifteen | خمسة عشر | She is fifteen years old. | عمرها خمس عشرة سنة.
sixteen | ستة عشر | My number is sixteen. | رقمي ستة عشر.
seventeen | سبعة عشر | They are seventeen. | عمرهم سبع عشرة سنة.
eighteen | ثمانية عشر | Are you eighteen? | هل عمرك ثماني عشرة سنة؟
nineteen | تسعة عشر | Nineteen students are here. | يوجد هنا تسعة عشر طالبًا.
~~~

مثل «عشر» في «ثلاثة عشر» في العربية. وانتبه إلى الأرقام التي تغيّر شكلها: [[three]] ← [[thirteen]]، و [[five]] ← [[fifteen]]، و [[eighteen]] بحرف [[t]] واحد.

~~~fill Complete the sentences. (أكمل الجمل)
13 = [thirteen] || ثلاثة عشر
15 = [fifteen] || خمسة عشر
18 = [eighteen] || ثمانية عشر
~~~

## العشرات: الرقم + ty

~~~words العشرات والمئة
twenty | عشرون | I'm twenty. | عمري عشرون سنة.
thirty | ثلاثون | My brother is thirty. | عمر أخي ثلاثون سنة.
forty | أربعون | Forty people live here. | يسكن هنا أربعون شخصًا.
fifty | خمسون | She is fifty years old. | عمرها خمسون سنة.
sixty | ستون | Mr Hill is sixty. | عمر السيد هيل ستون سنة.
seventy | سبعون | My address is seventy King Street. | عنواني سبعون شارع كينغ.
eighty | ثمانون | He isn't eighty! | عمره ليس ثمانين سنة!
ninety | تسعون | She is ninety today. | أتمّت تسعين سنة اليوم.
a hundred, hundreds | مئة | I know a hundred words. | أعرف مئة كلمة.
~~~

[[forty]] دون [[u]]، مع أن [[four]] و [[fourteen]] فيهما [[u]]. وهذا خطأ إملائي يقع فيه الإنجليز أنفسهم.

~~~fill Complete the sentences. (أكمل الجمل)
40 = [forty] || أربعون
30 = [thirty] || ثلاثون
50 = [fifty] || خمسون
~~~

## القاعدة ١: الأرقام المركّبة، العشرات أولًا

نقول بالعربية «خمسة وعشرون»: الآحاد أولًا. أما في الإنجليزية فبالعكس، كما تكتبها تمامًا: **20 ثم 5**.

| الرقم | بالإنجليزية | بالعربية |
|---|---|---|
| 21 | [[twenty-one]] | واحد وعشرون |
| 25 | [[twenty-five]] | خمسة وعشرون |
| 38 | [[thirty-eight]] | ثمانية وثلاثون |
| 99 | [[ninety-nine]] | تسعة وتسعون |
| 100 | [[a hundred]] أو [[one hundred]] | مئة |

لا توجد «و»، وبينهما شرطة [[-]] في الكتابة. استمع إليها:

~~~en
twenty-one, twenty-two, twenty-three || ٢١، ٢٢، ٢٣
thirty-four, forty-five, fifty-six || ٣٤، ٤٥، ٥٦
sixty-seven, seventy-eight, eighty-nine || ٦٧، ٧٨، ٨٩
ninety-nine, a hundred || ٩٩، ١٠٠
~~~

والأكبر من ذلك: [[a thousand]] = ألف، و [[a million]] = مليون. سنأخذهما مع الأسعار.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? 47 = ___ || سبعة وأربعون
- forty-seven *
- seven-forty
- seventy-four
> العشرات أولًا ثم الآحاد، وبينهما شرطة.
? 63 = ___ || ثلاثة وستون
- sixty-three *
- thirty-six
- three-sixty
> قل ما تراه من اليسار إلى اليمين: 6 ثم 3.
~~~

## القاعدة ٢: teen أم ty؟

الفرق في **الضغط** لا في الحروف فقط:

| [[-teen]] | [[-ty]] |
|---|---|
| [[thirTEEN]] /ˌθɜːˈtiːn/: آخرها طويل وقوي، وفيها [[n]] | [[THIRty]] /ˈθɜːti/: أولها قوي، وآخرها «تي» قصيرة |
| [[fifTEEN]] | [[FIFty]] |

~~~en استمع إلى الفرق
thirteen. thirty. || ١٣. ٣٠.
fourteen. forty. || ١٤. ٤٠.
fifteen. fifty. || ١٥. ٥٠.
eighteen. eighty. || ١٨. ٨٠.
~~~

غير متأكد؟ اسأل: [[Thirteen or thirty?]] وسيردّ عليك الناس برقمين منفصلين: [[One, three]] أو [[Three, zero]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'm ___ years old. (15) || عمري ١٥ سنة.
- fifteen *
- fifty
> ١٥ = [[fifteen]]، والضغط على آخرها.
? You are number ___. (30) || رقمك ٣٠.
- thirty *
- thirteen
> ٣٠ = [[thirty]]، والضغط على أولها.
? He is ___ years old. (80) || عمره ٨٠ سنة.
- eighty *
- eighteen
> ٨٠ = [[eighty]]، و ١٨ = [[eighteen]].
~~~

## القاعدة ٣: العمر

~~~en
How old are you? || كم عمرك؟
I'm twenty-five. || عمري ٢٥ سنة.
I'm twenty-five years old. || عمري ٢٥ سنة. (كاملة)
How old is your mother? || كم عمر أمك؟
She's fifty. || عمرها خمسون سنة.
~~~

- الفعل [[am / is / are]]. أما [[I have 25 years]] فترجمة حرفية وخطأ.
- إمّا أن تقول الرقم وحده، وإمّا [[years old]] كاملة. [[I'm 25 years]] دون [[old]] ناقصة.
- [[one year old]] دون [[s]]، وبعد أي رقم آخر [[years]].
- [[old]] وحدها = كبير في السن، و [[young]] = صغير في السن: [[He's young. He's only twenty.]]

~~~fill Complete the sentences. (أكمل الجمل)
How [old] is your teacher? || كم عمر معلّمك؟
I'm twenty years [old]. || عمري عشرون سنة.
My mother (be) [is] fifty. || عمر أمي خمسون سنة.
My son is one [year] old. || عمر ابني سنة واحدة.
~~~

~~~order Put the words in order. (رتّب الكلمات)
How / old / is / your / mother? || كم عمر أمك؟
I'm / twenty-five / years / old. || عمري ٢٥ سنة.
~~~

## القاعدة ٤: رقم الهاتف

- تقوله **رقمًا رقمًا**، لا «سبعة وسبعون»: [[seven seven]].
- الصفر [[oh]] (مثل حرف O)، أو [[zero]]. كلاهما صحيح، و [[oh]] أشيع في بريطانيا.
- رقمان متماثلان: [[double seven]]، تمامًا كما في الحروف.
- وقفة قصيرة بعد كل ٣ أو ٤ أرقام.

~~~en رقما هاتف
My phone number is oh one oh, double two three, four five six seven. || رقم هاتفي 010 223 4567. (رقم للتدريب)
It's oh seven seven double oh, nine double oh, three six eight. || إنه 07700 900368.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? 077 = oh, ___ seven || صفر، سبعة، سبعة
- double *
- seventy
- two
> رقمان متماثلان: [[double seven]].
? 223 = ___ two, three || اثنان، اثنان، ثلاثة
- double *
- twenty
- two and
> نقول رقمًا رقمًا، والمتماثلان [[double two]].
~~~

## القاعدة ٥: الترتيب (أول، ثانٍ، ثالث)

هذه الأرقام للعدد. أما للترتيب فلها شكل آخر: [[first]] (1st) = الأول، و [[second]] (2nd) = الثاني، و [[third]] (3rd) = الثالث، وبعدها الرقم + [[th]]: [[fourth]] و [[tenth]]. ستستخدمها في التواريخ، ولها درسها في وحدة «اليوم والوقت».

~~~fill Complete the sentences. (أكمل الجمل)
1st = [first] || الأول
2nd = [second] || الثاني
3rd = [third] || الثالث
~~~

## الكلمات

~~~words العمر والهاتف
a number, numbers | رقم، عدد | What's your phone number? | ما رقم هاتفك؟
old | كبير في السن، قديم | How old are you? | كم عمرك؟ (حرفيًا: ما مدى كِبَرك؟)
young | صغير في السن | My teacher is young. | معلّمي صغير في السن.
an age, ages | السن، العمر | Write your name and your age. | اكتب اسمك وعمرك.
a phone, phones | هاتف، هاتف محمول | This is my new phone. | هذا هاتفي الجديد.
a year, years | سنة | I'm thirty years old. | عمري ثلاثون سنة.
~~~

## مقارنة بالعربية

- «عمري ٢٥ سنة» ← [[I am 25]]. العربية تجعل العمر شيئًا تملكه، والإنجليزية تجعلك **أنت** العمر.
- «خمسة وعشرون» ← [[twenty-five]]. عندما تسمع رقمًا، اكتب العشرات فور سماعها، ولا تنتظر الآحاد.
- الأرقام التي يكتبونها [[1 2 3]] اسمها في الإنجليزية Arabic numerals. وشكل [[7]] و [[4]] مختلف عن ٧ و ٤ المستعملة في كثير من البلاد العربية، فانتبه في الاستمارات.
- سؤال العمر عادي مع الأطفال وفي الاستمارات، لكنه مع الكبار سؤال شخصي. لا تسأله في أول لقاء.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I ___ twenty-five. || عمري ٢٥ سنة.
- am *
- have
- is
> العمر مع [[be]]: [[I am 25]].
? 25 = ___ || خمسة وعشرون
- twenty-five *
- five and twenty
- five-twenty
> العشرات أولًا، ودون «و».
~~~

## النطق

- **[[three]]** و **[[thirteen]]** و **[[thirty]]** بحرف ث: «ثرِي». إذا قلت [[tree]] صارت «شجرة».
- **[[five]]** و **[[seven]]** و **[[eleven]]** و **[[twelve]]** فيها [[v]] باهتزاز. و **[[four]]** و **[[fifty]]** بـ [[f]].
- **[[two]]** /tuː/: الـ [[w]] صامتة. و **[[eight]]** /eɪt/: الـ [[gh]] صامتة.
- **[[one]]** /wʌn/ «وَن» بواو في أولها، مع أنها لا تُكتب.
- **[[sixth]]** و **[[twelfth]]** صعبتان حتى على الإنجليز. لا تقلق منهما الآن.

## قلها بصوتك

~~~speak
How old are you? || كم عمرك؟
I'm twenty-five years old. || عمري خمس وعشرون سنة.
Thirteen, not thirty. || ثلاثة عشر، لا ثلاثون.
My phone number is oh seven seven double oh. || رقم هاتفي صفر سبعة سبعة صفر صفر…
My mother is fifty-three. || عمر أمي ثلاث وخمسون سنة.
~~~

## إملاء

اكتب الأرقام بالحروف.

~~~dictate
I'm eighteen years old.
f: He is forty.
My number is twenty-seven.
f: She isn't thirty.
How old is your teacher?
~~~

## استمع وأجب

~~~hear
m: I'm fifteen. || عمري خمس عشرة سنة.
? How old is he? || كم عمره؟
- 5
- 15 *
- 50

f: My address is forty-two Hill Street. || عنواني ٤٢ شارع هيل.
? What's the number? || ما الرقم؟
- 42 *
- 24
- 14

m: My number is oh seven seven double oh, nine double oh, six one five. || رقمي 07700 900615.
? What's his phone number? || ما رقم هاتفه؟
- 07700 900615 *
- 0770 900165
- 07700 900651

f: My brother is eighty? No, eighteen! || عمر أخي ثمانون؟ لا، ثمانية عشر!
? Is her brother young? || هل أخوها صغير السن؟
- Yes, he is. * || نعم.
- No, he isn't. || لا.
~~~

## من الحياة الحقيقية

~~~yt xh4JcOLDlPg How to Pronounce Numbers in English (British accent)
- **قبل التشغيل:** عُدّ من ١٣ إلى ١٩، ثم العشرات من ٢٠ إلى ٩٠، وسجّل.
- **أثناء المشاهدة:** ركّز على الضغط في [[thirteen]] و [[thirty]].
- **بعد المشاهدة:** قل كل زوج متتاليًا: ١٣ و ٣٠، ١٤ و ٤٠، حتى ١٩ و ٩٠.
~~~`,
          deep: {
            why: R`الأرقام في كل مكان: السعر، والموعد، والعنوان، والرصيف، والجرعة. وتتكرر في الامتحان: في LanguageCert Listening Part 1 تصل كل جملة بالرقم أو الكلمة الصحيحة، وفي Pearson Section 3 تكتب أرقامًا ومواعيد مما سمعته. والخطأ في [[thirteen / thirty]] يأخذك إلى رصيف خطأ.`,
            how: R`احفظ ١٢ رقمًا و ٨ عشرات، وهذا كل شيء: الباقي تركيب. [[-teen]] = زيادة عشرة، و [[-ty]] = ضرب في عشرة. وللرقم المركّب قل ما تراه من اليسار إلى اليمين: 4 ثم 7 ← [[forty-seven]].`,
            when: R`تقول الأرقام رقمًا رقمًا في الهاتف ورقم الغرفة الطويل والرمز. وتقولها كاملة في العمر والعدد والسعر. وعندما تسمع رقمًا مهمًا فأعِده على من أمامك: [[Thirteen. One, three. Right?]]`,
            mistakes: R`- [[I have 25 years]]: الصواب [[I'm 25]].
- [[I'm 25 years]]: إمّا [[25]] وإمّا [[25 years old]].
- [[five and twenty]]: الصواب [[twenty-five]].
- [[fourty]]: الصواب [[forty]]. و [[fiveteen]]: الصواب [[fifteen]].
- [[How many years are you?]]: الصواب [[How old are you?]]
- أن تقول [[fifteen]] بالضغط على أولها: ستُسمع [[fifty]].`
          },
          try: R`قل بالإنجليزية كل رقم تراه اليوم: الطابق في المصعد، ورقم الحافلة، ونسبة شحن الهاتف. وقبل أن تنام عُدّ تنازليًا من عشرين إلى واحد.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the numbers in words. (اكتب الأرقام بالحروف)** 12، 15، 20، 40، 33، 58، 81، 100`,
              done: R`٨ أرقام، و [[forty]] دون [[u]]، والشرطة في الأرقام المركّبة`,
              sol: R`~~~en
twelve, fifteen, twenty, forty || ١٢، ١٥، ٢٠، ٤٠
thirty-three, fifty-eight, eighty-one, a hundred || ٣٣، ٥٨، ٨١، ١٠٠
~~~

**الفخاخ:** [[fifteen]] لا [[fiveteen]]. [[forty]] لا [[fourty]]. و [[eighty]] بحرف [[t]] واحد. ويصح أيضًا [[one hundred]].` },
            { lvl: 'سريع', t: R`**Listen and write the numbers. (استمع واكتب الأرقام)** شغّل كل سطر مرة واحدة، واكتب الرقم بالأرقام قبل أن تنظر إلى الترجمة.`,
              done: R`٥ من ٦ على الأقل`,
              sol: R`~~~en
m: seventeen || 17
f: seventy || 70
m: ninety-four || 94
f: forty-nine || 49
m: sixteen || 16
f: sixty-six || 66
~~~

**إذا كتبت ٤٩ مكان ٩٤:** هذا أثر العربية، فأنت تكتب ما سمعته أولًا في خانة الآحاد. تعوّد أن تكتب من اليسار إلى اليمين وأنت تسمع.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[I have twenty years.]] (٢) [[How many years is he?]] (٣) [[She's thirty years.]] (٤) [[My son is one years old.]] (٥) [[He's five-forty.]] والمقصود ٤٥.`,
              done: R`٥ جمل صحيحة، في كل منها am أو is`,
              sol: R`~~~en
I'm twenty. || (١) عمري عشرون سنة. (العمر مع be)
How old is he? || (٢) كم عمره؟ (السؤال الثابت)
She's thirty years old. || (٣) عمرها ثلاثون سنة. (أو She's thirty)
My son is one year old. || (٤) عمر ابني سنة واحدة. (سنة واحدة دون s)
He's forty-five. || (٥) عمره خمس وأربعون سنة. (العشرات أولًا)
~~~

**يصح أيضًا:** في (١) [[I'm twenty years old.]]، وفي (٥) [[He's forty-five years old.]]` },
            { lvl: 'تطبيق', t: R`**Write how you say them. (اكتب كيف تقولها)** اكتب أرقام الهاتف هذه كما تُقال، ثم قلها بصوت عالٍ: (١) ‏[[07700 900233]] (٢) ‏[[020 7946 0018]]`,
              done: R`رقمًا رقمًا، بوقفات، و [[double]] في مكانها`,
              sol: R`~~~en
oh seven seven double oh, nine double oh, two double three || 07700 900233
oh two oh, seven nine four six, double oh one eight || 020 7946 0018
~~~

**إذا كتبت [[zero]] مكان [[oh]]، أو [[three three]] مكان [[double three]]:** فهذا صحيح أيضًا. المهم الوقفات، حتى يلحق من يكتب. (الرقمان محجوزان للأمثلة، وليسا لأحد.)` },
            { lvl: 'تحدي', t: R`**Write a dialogue. (اكتب حوارًا)** استمارة بالصوت: اكتب حوارًا بين موظفة مكتبة وشخص جديد (٨ أسطر على الأقل) فيه: الاسم، والعمر، والعنوان برقم الشارع، والهاتف. ويجب أن تشكّ الموظفة في رقم مرة واحدة وتتأكد منه.`,
              done: R`فيه [[How old are you?]]، ورقم هاتف مقول بشكل صحيح، وسؤال تأكيد مثل [[Fifteen or fifty?]]`,
              sol: R`**نموذج:**

~~~en Librarian=f Leo=m
Librarian: Good afternoon. What's your name, please? || مساء الخير. ما اسمك من فضلك؟
Leo: I'm Leo King. || أنا ليو كينغ.
Librarian: How old are you, Leo? || كم عمرك يا ليو؟
Leo: I'm nineteen. || عمري تسع عشرة سنة.
Librarian: And what's your address? || وما عنوانك؟
Leo: It's fifteen Park Street. || خمسة عشر شارع بارك.
Librarian: Sorry, fifteen or fifty? || عفوًا، خمسة عشر أم خمسون؟
Leo: Fifteen. One, five. || خمسة عشر. واحد، خمسة.
Librarian: Thank you. And your phone number? || شكرًا. ورقم هاتفك؟
Leo: It's oh seven seven double oh, nine double oh, five two six. || 07700 900526.
Librarian: Great. Welcome to the library! || ممتاز. أهلًا بك في المكتبة!
~~~

**قيّم نفسك:** (١) العمر بـ [[I'm]]. (٢) سؤال التأكيد بالرقمين. (٣) الرد رقمًا رقمًا. (٤) الهاتف بوقفات. (٥) تحية في البداية وشكر في النهاية.` },
          ],
          ref: [
            { t: "Functions and Notions A1 (Breakthrough): Quantity، numbers، و Personal identification، age", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "Cambridge Grammar: Number", url: "https://dictionary.cambridge.org/grammar/british-grammar/number" },
            { t: "Ofcom: الأرقام المحجوزة للأفلام والأمثلة", url: "https://www.ofcom.org.uk/phones-and-broadband/phone-numbers/numbers-for-drama" },
            { t: "Cambridge Dictionary: old (How old are you?)", url: "https://dictionary.cambridge.org/dictionary/english/old" },
          ]
        },
        {
          cmd: "Real talk: Are you new here?",
          title: "محادثة حقيقية: تبدأ حديثًا وتنهيه",
          pre: ["ena1/Hello! How are you?", "ena1/My name is Nour", "ena1/I'm from Egypt"],
          desc: R`محادثة طويلة كاملة بين شخصين لا يعرف أحدهما الآخر، من أول [[Hi!]] إلى آخر [[Bye!]]، وفيها مفاجأة صغيرة.

ومهارة الدرس: كيف **تبدأ** حديثًا مع شخص لا تعرفه بعد التحية ([[Are you new here?]])، وكيف **تنهيه** بأدب دون أن تنصرف فجأة ([[Well, it's nine o'clock. See you in class!]]).`,
          teach: R`## الموقف

أول يوم في مدرسة لغات في لندن. الساعة التاسعة إلا عشر دقائق، وكريم يقف وحده في الممر. بجانبه امرأة تنظر إلى ورقة في يدها، ويبدو أنها جديدة هنا هي أيضًا. يقرّر كريم أن يبدأ الحديث. بعد هذا الدرس تستطيع أن تفعل مثله: تبدأ حديثًا، وتُبقيه حيًّا، وتنهيه بلطف.

## استمع (١): في الممر

استمع مرة دون أن تقرأ الترجمة. لا تحاول أن تفهم كل كلمة، وابحث عن شيء واحد: من أين جاء كل منهما؟

~~~en Karim=m Lisa=f
Karim: Hi! Are you new here? || أهلًا! هل أنتِ جديدة هنا؟
Lisa: Hello! Yes, I am. Are you new too? || أهلًا! نعم. هل أنت جديد أيضًا؟
Karim: Yes! It's my first day. I'm Karim. || نعم! إنه يومي الأول. أنا كريم.
Lisa: Nice to meet you, Karim. I'm Lisa. || فرصة سعيدة يا كريم. أنا ليزا.
Karim: Nice to meet you too, Lisa. Where are you from? || فرصة سعيدة يا ليزا. من أين أنتِ؟
Lisa: I'm from Scotland, from Edinburgh. And you? || أنا من اسكتلندا، من إدنبرة. وأنت؟
Karim: I'm from Egypt, from Aswan. || أنا من مصر، من أسوان.
Lisa: Aswan! Is it in the south? || أسوان! هل هي في الجنوب؟
Karim: Yes, it is. It's a very nice city. || نعم. إنها مدينة جميلة جدًا.
Lisa: Your English is very good, Karim! || إنجليزيتك جيدة جدًا يا كريم!
Karim: Thank you! Your English is great too! || شكرًا! وإنجليزيتكِ رائعة أيضًا!
~~~

~~~fill Complete the sentences. (أكمل الجمل)
Hi! Are you [new] here? || أهلًا! هل أنتِ جديدة هنا؟
It's my [first] day. || إنه يومي الأول.
I'm from Scotland, from Edinburgh. And [you]? || أنا من اسكتلندا، من إدنبرة. وأنت؟
~~~

**توقّع قبل أن تكمل:** كريم يقول لليزا إن إنجليزيتها رائعة. ماذا يظن كريم؟ ومن تكون ليزا في رأيك؟

## استمع (٢): المفاجأة

~~~en Karim=m Lisa=f
Lisa: Oh, thanks! What languages do you speak? || آه، شكرًا! ما اللغات التي تتكلمها؟
Karim: Arabic, English and a little French. Is Mr Wilson your teacher? || العربية والإنجليزية وقليلًا من الفرنسية. هل السيد ويلسون معلّمكِ؟
Lisa: No, he isn't. He's my friend. || لا. إنه صديقي.
Karim: Oh, OK. Who's your teacher? || آه، حسنًا. من معلّمكِ؟
Lisa: Karim, I'm not a student. I'm a teacher! || كريم، أنا لستُ طالبة. أنا معلّمة!
Karim: Sorry? You're a teacher? || عفوًا؟ أنتِ معلّمة؟
Lisa: Yes, I am. I'm Ms Clark. My class is in room twelve. || نعم. أنا الأستاذة كلارك. فصلي في الغرفة ١٢.
Karim: Room twelve? Oh no! You're my teacher! || الغرفة ١٢؟ يا إلهي! أنتِ معلّمتي!
Lisa: Really? Great! || حقًا؟ رائع!
Karim: I'm so sorry, Ms Clark! || أنا آسف جدًا يا أستاذة كلارك!
Lisa: That's OK! Well, it's nine o'clock. See you in class, Karim! || لا بأس! حسنًا، الساعة التاسعة. أراك في الفصل يا كريم!
Karim: See you in class, Ms Clark. Bye! || أراكِ في الفصل يا أستاذة كلارك. إلى اللقاء!
~~~

لم يخطئ كريم في كلمة واحدة، لكنه خمّن خطأً: ليزا جديدة هنا فعلًا، لأنها **معلّمة** جديدة. ولاحظ ماذا فعل: أعاد الجملة بصوت مرتفع في آخرها ليتأكد ([[You're a teacher?]])، ثم اعتذر، وتحوّل من [[Lisa]] إلى [[Ms Clark]].

## هل فهمت القصة؟

السؤال الأول عن الفكرة كلها، والباقي عن التفاصيل. استمع ثم أجب دون أن تعود إلى النص.

~~~hear Karim=m Lisa=f
Karim: Room twelve? Oh no! You're my teacher! || الغرفة ١٢؟ يا إلهي! أنتِ معلّمتي!
? What's the story about? || عمّ تتحدث القصة؟
- a student and his new friend from Egypt || طالب وصديقه الجديد من مصر
- two new teachers || معلّمان جديدان
- a student and his new teacher * || طالب ومعلّمته الجديدة

Lisa: I'm from Scotland, from Edinburgh. And you? || أنا من اسكتلندا، من إدنبرة. وأنت؟
? Where is Lisa from? || من أين ليزا؟
- London || لندن
- Edinburgh * || إدنبرة
- Aswan || أسوان

Karim: Arabic, English and a little French. Is Mr Wilson your teacher? || العربية والإنجليزية وقليلًا من الفرنسية. هل السيد ويلسون معلّمكِ؟
? How many languages does Karim speak? || كم لغة يتكلم كريم؟
- 3 *
- 2
- 4

Lisa: No, he isn't. He's my friend. || لا. إنه صديقي.
? Who is Mr Wilson? || من السيد ويلسون؟
- Karim's friend || صديق كريم
- Lisa's teacher || معلّم ليزا
- Lisa's friend * || صديق ليزا

Lisa: Yes, I am. I'm Ms Clark. My class is in room twelve. || نعم. أنا الأستاذة كلارك. فصلي في الغرفة ١٢.
? Where is Karim's class? || أين فصل كريم؟
- in room 20 || في الغرفة ٢٠
- in room 12 * || في الغرفة ١٢
- in room 2 || في الغرفة ٢
~~~

## المهارة: ثلاث حركات لأي حديث

تعلّمت التحية والتعارف والوداع، كل واحد وحده. والآن ضعها في حديث واحد له **باب للدخول** و **باب للخروج**:

| الحركة | ماذا تفعل | ماذا قالا في القصة |
|---|---|---|
| ١. تفتح الباب | تحية + **سؤال سهل عن المكان أو اللحظة** | [[Hi! Are you new here?]] |
| ٢. تُبقي الحديث حيًّا | تجيب، ثم تسأل | [[I'm from Edinburgh. And you?]] |
| ٣. تغلق الباب بلطف | **إشارة + سبب + لقاء قادم** | [[Well, it's nine o'clock. See you in class!]] |

**لماذا سؤال سهل؟** [[Hi!]] وحدها تحية، وينتهي بعدها الكلام. أما سؤال جوابه [[Yes]] أو [[No]] عن المكان الذي يجمعكما، فيفتح الباب دون إحراج، ومن لا يريد أن يتكلم يجيب بكلمة ويبتسم.

جمل تفتح بها الحديث (احفظها كما هي):

| من الأكثر أدبًا إلى الأخفّ | متى |
|---|---|
| [[Good morning. Is this room twelve?]] | مع شخص لا تعرفه، في مكان رسمي |
| [[Hello! Is this your first day?]] | مع أي شخص، في دورة أو عمل |
| [[Hi! Are you new here?]] | مع شخص في مثل سنّك أو موقفك |
| [[Hey! Nice day!]] | مع من تعرفه، أو في جو مرح |

وجمل تغلق بها الحديث:

| من الأكثر أدبًا إلى الأخفّ | ملاحظة |
|---|---|
| [[Well, it was nice to meet you. Goodbye.]] | قالب محفوظ لأول لقاء: «سعدت بلقائك» |
| [[OK, it's nine o'clock. See you later!]] | إشارة + سبب + لقاء قادم |
| [[Right, see you tomorrow!]] | مع زميل |
| [[OK, bye!]] | مع صديق |

أهم كلمة هي الأولى: [[Well]] أو [[OK]] أو [[Right]] في أول الجملة ليس لها معنى مستقل هنا. هي **إشارة** تقول: «سينتهي حديثنا الآن».

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? You are in a new class. You want to talk to the man next to you. You say: "Hi! ___" || أنت في فصل جديد، وتريد أن تتحدث مع الرجل الذي بجانبك.
- See you later!
- Are you new here? *
- How old are you?
> سؤال سهل عن المكان يفتح الحديث. أما العمر فسؤال شخصي لا يصلح لأول لقاء، و [[See you later]] للوداع.
? It's time for your lesson. You say to your new friend: "___ See you later!" || حان موعد درسك، وأنت تتحدث مع صديقك الجديد.
- And you?
- Nice to meet you too.
- Well, it's ten o'clock. *
> إشارة [[Well]] + سبب (الساعة) + لقاء قادم.
? A: I'm from Cairo. B: Nice! I'm from Rome. A: ___ || أ وب يتعارفان. ماذا يقول أ ليبقى الحديث حيًّا؟
- Is it a big city? *
- Goodbye!
- No, I'm not.
> سؤال عن آخر شيء قاله الطرف الآخر يُبقي الحديث حيًّا، كما سألت ليزا: [[Is it in the south?]]
~~~

## مقارنة بالعربية، والأخطاء الشائعة

- **البداية بالعربية أطول:** نسأل عن الحال والصحة والأهل قبل الموضوع. في الإنجليزية تكفي تحية واحدة، ثم سؤال واحد. تكرار السؤال عن الحال مرتين أو ثلاثًا يُربك السامع.
- **النهاية بالعكس:** المتعلّم العربي كثيرًا ما يقول [[Bye]] فجأة، لأنه لا يعرف جملة قبلها. المفاجأة تبدو كأنك غاضب. قل [[Well, …]] وسببًا قصيرًا أولًا.
- **السكوت:** سألتك ليزا [[Are you new too?]] فإذا أجبت [[Yes]] ثم سكتّ، مات الحديث. كريم قال ثلاثة أشياء: [[Yes! It's my first day. I'm Karim.]]
- **الترجمة الحرفية:** «تشرّفنا» ليست [[We are honoured]]، بل [[Nice to meet you]]. و «أستأذن» ليست [[I ask permission]]، بل [[Well, see you later!]]
- **اللقب:** [[teacher]] ليست كلمة للنداء. لا تقل [[Hello, teacher!]]، بل [[Hello, Ms Clark!]]

~~~order Put the words in order. (رتّب الكلمات)
Is / this / your / first / day? || هل هذا يومك الأول؟
Well, / it's / nine / o'clock. || حسنًا، الساعة التاسعة.
See / you / in / class, / Karim! || أراك في الفصل يا كريم!
~~~

## النغمة

- [[Are you new here? ↗]] صوتك **يرتفع** في آخرها، لأن جوابها نعم أو لا.
- [[Where are you from? ↘]] صوتك **ينخفض**، لأنها تبدأ بكلمة سؤال.
- [[And you? ↗]] تضغط على [[you]]، ويرتفع الصوت قليلًا.
- [[Well, ↘]] تُقال أطول قليلًا، وبعدها وقفة قصيرة. الوقفة نفسها جزء من الإشارة.
- [[You're a teacher? ↗]] ترتيبها ترتيب جملة عادية، والصوت وحده جعلها سؤالًا.

~~~fill Complete the sentences. (أكمل الجمل)
A: Hi! I'm Tom. B: Hi, Tom! Nice to [meet] you. || أ: أهلًا! أنا توم. ب: أهلًا يا توم! فرصة سعيدة.
[Well/OK/Right], it's ten o'clock. See you later! || حسنًا، الساعة العاشرة. أراك لاحقًا!
A: I'm from Italy. [And] you? B: I'm from Morocco. || أ: أنا من إيطاليا. وأنت؟ ب: أنا من المغرب.
~~~

## اقرأ: رسالة كريم إلى أخته

بعد الدرس كتب كريم إلى أخته أميرة. اقرأ، ثم أجب.

~~~read Karim's email to his sister
Hi, Amira! || أهلًا يا أميرة!
How are you? I'm fine, and I'm in London! Today is my first day at school. || كيف حالكِ؟ أنا بخير، وأنا في لندن! اليوم هو يومي الأول في المدرسة.
My class is great: eleven students from nine countries! Maria is from Spain, and Emre is from Turkey. || فصلي رائع: أحد عشر طالبًا من تسعة بلدان! ماريا من إسبانيا، وإمره من تركيا.
My teacher is Ms Clark. She is from Scotland, and she is new here too. She isn't old, and she is very nice. || معلّمتي هي الأستاذة كلارك. هي من اسكتلندا، وهي جديدة هنا أيضًا. ليست كبيرة في السن، وهي لطيفة جدًا.
But my first five minutes with her... Oh no! || لكن أول خمس دقائق لي معها... يا إلهي!
See you soon! Karim || أراكِ قريبًا! كريم
? How many students are in the class? || كم طالبًا في الفصل؟
- nine || تسعة
- five || خمسة
- eleven * || أحد عشر
? Who is new at the school? || من الجديد في المدرسة؟
- only Karim || كريم وحده
- Karim and Ms Clark * || كريم والأستاذة كلارك
- only Ms Clark || الأستاذة كلارك وحدها
? Karim's teacher is from Turkey. || معلّمة كريم من تركيا.
- True
- False *
~~~

## قلها بصوتك: خذ دور كريم

١. شغّل الحوار الأول، وأوقفه قبل كل سطر لكريم، وقل السطر أنت. ٢. ثم سجّل أسطره هنا وقارن. ٣. ثم **غيّرها إلى حقائقك أنت**: اسمك، وبلدك، ومدينتك، ولغاتك.

~~~speak
m: Hi! Are you new here? || أهلًا! هل أنتِ جديدة هنا؟
m: Yes! It's my first day. I'm Karim. || نعم! إنه يومي الأول. أنا كريم.
m: I'm from Egypt, from Aswan. || أنا من مصر، من أسوان.
m: Yes, it is. It's a very nice city. || نعم. إنها مدينة جميلة جدًا.
m: See you in class, Ms Clark. Bye! || أراكِ في الفصل يا أستاذة كلارك. إلى اللقاء!
~~~

## إملاء

~~~dictate
m: Hi! Are you new here?
f: Nice to meet you, Karim. I'm Lisa.
m: Nice to meet you too, Lisa. Where are you from?
f: Karim, I'm not a student. I'm a teacher!
m: I'm so sorry, Ms Clark!
~~~

## من الشارع: كلام حقيقي

~~~yt W7mkL-Oz8nI How English natives greet each other? (Super Easy English 11, Easy Languages)
- **اعرف أولًا:** هذا كلام ناس حقيقيين، وهو أسرع من مستواك الآن. لا تنتظر أن تفهم كل شيء، فمهمتك أن تلتقط التحيات فقط.
- **قبل التشغيل:** اكتب ٤ طرق للتحية تعرفها من هذه الوحدة.
- **أثناء المشاهدة:** ضع علامة أمام كل تحية من قائمتك تسمعها، واكتب ٣ كلمات أو عبارات جديدة كما سمعتها.
- **بعد المشاهدة:** شاهده مرة ثانية مع الترجمة المكتوبة على الشاشة، وصحّح ما كتبته. ثم اختر تحية واحدة جديدة، وقلها بصوت عالٍ ٣ مرات.
~~~`,
          deep: {
            why: R`أكثر المتعلمين يحفظون التحية والوداع، ثم يقفون صامتين بينهما. وفي معايير CEFR (مقياس Turntaking) أن «يبدأ محادثة قصيرة ويواصلها وينهيها بوسائل بسيطة» هدف A2+، ولا وصف في هذا المقياس لمستوى A1. أي أنك تتعلم هنا مبكرًا، بجمل محفوظة، ما ستحتاج إليه من أول يوم. ودليل LanguageCert يطلب في A1 أن تدير تبادل الأدوار في تفاعل بسيط جدًا.`,
            how: R`افتح بشيء **يجمعكما**: المكان، أو الفصل، أو اليوم. ثم أجب بأكثر من كلمة، وأعِد السؤال. وعند النهاية عُدّ على أصابعك: إشارة ([[Well]])، سبب ([[it's nine o'clock]])، لقاء قادم ([[See you in class]]).`,
            when: R`في أول يوم في دورة أو عمل، وفي الاستراحة، وفي امتحان المحادثة: الممتحن يحيّيك أولًا، وفي النهاية يقول [[Thank you. Goodbye.]] فتردّ عليه ولا تنصرف صامتًا. ومع شخص مشغول أو يتكلم في الهاتف لا تفتح حديثًا، وتكفي ابتسامة.`,
            mistakes: R`- [[Hi!]] ثم السكوت: التحية وحدها لا تفتح حديثًا. أضف سؤالًا.
- [[How old are you?]] أو [[Are you married?]] في أول لقاء: سؤالان شخصيان.
- [[Bye!]] فجأة وأنت تنصرف: قل [[Well, …]] أولًا.
- [[Nice to meet you]] في اللقاء الثاني: هي للمرة الأولى فقط. بعدها [[Nice to see you]].
- [[Hello, teacher!]]: الصواب [[Hello, Ms Clark!]]`
          },
          try: R`اليوم ابدأ حديثًا قصيرًا بالإنجليزية مع شخص واحد، أو مع نفسك أمام المرآة: سؤال سهل، وإجابتان، ونهاية من ٣ أجزاء. سجّله، واحسب: هل وصلت إلى ٦ أسطر؟`,
          practice: [
            { lvl: 'سريع', t: R`**Opening or closing? (بداية أم نهاية؟)** اكتب O (تفتح الحديث) أو C (تغلقه) أمام كل جملة: (١) [[Is this your first day?]] (٢) [[Well, it's ten o'clock.]] (٣) [[Hi! Are you new here?]] (٤) [[It was nice to meet you.]] (٥) [[See you in class!]]`,
              done: R`جملتان بحرف O وثلاث بحرف C`,
              sol: R`| الجملة | الجواب | السبب |
|---|---|---|
| (١) [[Is this your first day?]] | **O** | سؤال سهل عن اللحظة |
| (٢) [[Well, it's ten o'clock.]] | **C** | إشارة + سبب |
| (٣) [[Hi! Are you new here?]] | **O** | تحية + سؤال عن المكان |
| (٤) [[It was nice to meet you.]] | **C** | بـ [[was]]: اللقاء انتهى |
| (٥) [[See you in class!]] | **C** | لقاء قادم |

**الفخ في (٤):** [[Nice to meet you]] في أول اللقاء، و [[It was nice to meet you]] في آخره. كلمة [[was]] وحدها تنقلها من الباب الأول إلى الباب الأخير.` },
            { lvl: 'سريع', t: R`**Match. (صِل)** من يقول ماذا بعد كل جملة؟ (١) [[Hi! Are you new here?]] (٢) [[I'm from Scotland. And you?]] (٣) [[Nice to meet you.]] (٤) [[Well, see you in class!]] **الردود:** (أ) [[Nice to meet you too.]] (ب) [[See you! Bye!]] (ج) [[Yes, I am. And you?]] (د) [[I'm from Jordan.]]`,
              done: R`أربعة أزواج، وكل رد استُعمل مرة واحدة`,
              sol: R`**الإجابات:** ١ مع ج، و ٢ مع د، و ٣ مع أ، و ٤ مع ب.

**لماذا:** (١) سؤال بـ [[Are you]] جوابه [[Yes, I am]]. (٢) [[And you?]] هنا تعني «من أين أنت؟»، فالجواب بلد. (٣) الرد هو الجملة نفسها مع [[too]]. (٤) وداع، والرد عليه وداع.

**الخطأ الشائع:** الرد على [[Nice to meet you]] بـ [[Thank you]]. الصواب [[Nice to meet you too]].` },
            { lvl: 'تطبيق', t: R`**Put the conversation in order. (رتّب المحادثة)** (أ) [[OK! See you, Adam!]] (ب) [[Hi! Is this your first day?]] (ج) [[Well, it's two o'clock. See you later, Mia!]] (د) [[I'm Mia. I'm from Canada.]] (هـ) [[Yes, it is. I'm Adam. What's your name?]]`,
              done: R`الحديث يبدأ بسؤال سهل، وينتهي بوداع من الطرفين`,
              sol: R`**الترتيب:** ب، هـ، د، ج، أ.

~~~en Mia=f Adam=m
Mia: Hi! Is this your first day? || أهلًا! هل هذا يومك الأول؟
Adam: Yes, it is. I'm Adam. What's your name? || نعم. أنا آدم. ما اسمكِ؟
Mia: I'm Mia. I'm from Canada. || أنا ميا. أنا من كندا.
Adam: Well, it's two o'clock. See you later, Mia! || حسنًا، الساعة الثانية. أراكِ لاحقًا يا ميا!
Mia: OK! See you, Adam! || حسنًا! أراك لاحقًا يا آدم!
~~~

**كيف تصل إليه:** (ب) فيها سؤال دون اسم، فهي الباب. و (هـ) تجيب عن [[Is this…?]] بـ [[Yes, it is]]. و [[Well]] هنا إشارة تسبق الوداع، فالجملة (ج) قبل (أ).` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** في كل سطر خطأ في الأدب أو في اللغة: (١) تنادي معلّمتك: [[Hello, teacher!]] (٢) لقاء ثانٍ مع زميلك: [[Nice to meet you, Tom!]] (٣) أول سؤال لشخص جديد: [[Hi! How old are you?]] (٤) تنصرف وصديقك يتكلم: [[Bye!]]`,
              done: R`أربع جمل بديلة، ولكل واحدة سبب`,
              sol: R`~~~en
Hello, Ms Clark! || (١) أهلًا يا أستاذة كلارك! (اللقب واسم العائلة، لا كلمة teacher)
Nice to see you, Tom! || (٢) سعيد برؤيتك يا توم! (meet للمرة الأولى فقط)
Hi! Are you new here? || (٣) أهلًا! هل أنت جديد هنا؟ (سؤال سهل، لا سؤال شخصي)
Well, it's late. See you tomorrow! || (٤) حسنًا، الوقت متأخر. أراك غدًا! (إشارة + سبب + لقاء قادم)
~~~

**يصح أيضًا:** في (٣) [[Is this your first day?]]، وفي (٤) أي سبب قصير بعد [[Well]] أو [[OK]]. المهم ألّا تكون [[Bye]] مفاجئة.` },
            { lvl: 'تحدي', t: R`**Write a conversation. (اكتب محادثة)** اكتب محادثة من ١٠ أسطر بينك وبين شخص جديد في نادٍ أو مكتبة: باب للدخول، و٣ أسئلة على الأقل، وباب للخروج من ٣ أجزاء. ثم اقرأها بصوت عالٍ بصوتين مختلفين.`,
              done: R`١٠ أسطر، وفيها سؤال سهل في البداية، و [[And you?]] مرة على الأقل، ونهاية فيها إشارة وسبب ولقاء قادم`,
              sol: R`**نموذج:**

~~~en Omar=m Anna=f في المكتبة
Omar: Hello! Is this your first day here? || أهلًا! هل هذا يومكِ الأول هنا؟
Anna: Yes, it is. And you? || نعم. وأنت؟
Omar: No, I'm here every day! I'm Omar. || لا، أنا هنا كل يوم! أنا عمر.
Anna: Hi, Omar! I'm Anna. Nice to meet you. || أهلًا يا عمر! أنا آنا. فرصة سعيدة.
Omar: Nice to meet you too. Where are you from? || فرصة سعيدة. من أين أنتِ؟
Anna: I'm from Berlin. Do you speak German? || أنا من برلين. هل تتكلم الألمانية؟
Omar: No, I speak Arabic and English. || لا، أتكلم العربية والإنجليزية.
Anna: Arabic is a beautiful language! || العربية لغة جميلة!
Omar: Thank you! Well, it's five o'clock. See you tomorrow, Anna! || شكرًا! حسنًا، الساعة الخامسة. أراكِ غدًا يا آنا!
Anna: See you tomorrow, Omar. Bye! || أراك غدًا يا عمر. إلى اللقاء!
~~~

**قيّم نفسك من ٥:** (١) سؤال سهل في أول سطرين. (٢) كل إجابة أطول من كلمة. (٣) سؤال عن شيء قاله الآخر. (٤) إشارة قبل الوداع. (٥) الطرفان ودّعا.` },
          ],
          ref: [
            { t: "CEFR Companion Volume 2020: Interaction strategies، مقياس Turntaking (ص ٨٨)", url: "https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4" },
            { t: "Cambridge Grammar: Discourse markers (so, right, okay)، بداية المحادثة ونهايتها", url: "https://dictionary.cambridge.org/grammar/british-grammar/discourse-markers-so-right-okay" },
            { t: "Cambridge Grammar: Greetings and farewells", url: "https://dictionary.cambridge.org/grammar/british-grammar/greetings-and-farewells-hello-goodbye-happy-new-year" },
            { t: "LanguageCert ESOL Speaking handbook: A1، إدارة تبادل الأدوار (ص ١٩)", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
          ]
        },
        {
          cmd: "Exam: introduce yourself",
          title: "تدريب الامتحان: التعريف بالنفس والتهجئة والاستمارة",
          pre: ["ena1/Hello! How are you?", "ena1/My name is Nour", "ena1/How do you spell that?", "ena1/I'm from Egypt", "ena1/I'm twenty-five years old"],
          desc: R`كل ما في الوحدة بشكل الامتحان: الجزء الأول من محادثة LanguageCert (تتهجّى اسم عائلتك، وتقول من أين أنت، وتجيب عن أسئلة عنك)، وبداية محادثة Trinity، واستمارة بيانات تملؤها كتابةً.

ستتعلم هنا شكل كل جزء، وكم درجة له وبماذا يُقيَّم، وكيف تجيب دون أن تتجمّد.`,
          teach: R`## شكل هذا الجزء في كل امتحان

| الامتحان | ماذا يحدث | الوقت |
|---|---|---|
| **LanguageCert** (Preliminary A1)، Speaking Part 1 | يطلب تهجئة اسم العائلة، ثم بلدك، ثم حتى ٥ أسئلة عنك | المحادثة كلها ٦ دقائق، في ٤ أجزاء |
| **Trinity GESE** Grade 2 (A1) | يحيّيك الممتحن ويتحدث معك، ويستخدم صورًا وأشياء أمامك | حتى ٦ دقائق |
| **Pearson** (A1 Foundation) | لا يوجد جزء مستقل لـ «عرّف نفسك». التحية والوداع يُقيَّمان داخل الـ role play | المحادثة كلها ثلاث دقائق ونصف |

المصدر: دليل كل امتحان (في المراجع بالأسفل). وما زالت أمامك وحدات قبل أن تدخل امتحانًا كاملًا، لكن هذا الجزء **تستطيع أن تجتازه من الآن**.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Good afternoon. How are you today? B: ___ || أ (الممتحن): مساء الخير. كيف حالك اليوم؟
- I'm very well, thank you. *
- I'm from Egypt.
- Good night.
> سأل عن حالك، فالرد عن الحال. و [[Good night]] للوداع فقط.
? A: Can you spell your surname, please? B: ___ || أ (الممتحن): هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
- Yes. S, A, L, E, H. *
- Yes, it is.
- My surname is Saleh.
> طلب منك التهجئة، فقل الحروف واحدًا واحدًا.
~~~

## استمع: بداية المحادثة كاملة

هذا حوار بشكل LanguageCert Part 1. استمع إليه مرتين، ولاحظ أن الإجابات قصيرة لكنها كاملة.

~~~en Examiner=f Hassan=m
Examiner: Good morning. What's your name, please? || صباح الخير. ما اسمك من فضلك؟
Hassan: Good morning. My name is Hassan Farouk. || صباح النور. اسمي حسن فاروق.
Examiner: Can you spell your family name, please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
Hassan: Yes. F, A, R, O, U, K. || نعم. إف، إيه، آر، أوه، يو، كيه.
Examiner: Thank you. Where are you from? || شكرًا. من أين أنت؟
Hassan: I'm from Egypt. I'm from Giza. || أنا من مصر. من الجيزة.
Examiner: How old are you, Hassan? || كم عمرك يا حسن؟
Hassan: I'm twenty-two years old. || عمري اثنتان وعشرون سنة.
Examiner: What languages do you speak? || ما اللغات التي تتكلمها؟
Hassan: I speak Arabic and a little English. || أتكلم العربية وقليلًا من الإنجليزية.
Examiner: Are you married or single? || هل أنت متزوج أم أعزب؟
Hassan: I'm single. || أنا أعزب.
Examiner: Thank you. || شكرًا.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
Can you [spell] your family name, please? || هل يمكنك أن تتهجّى اسم عائلتك من فضلك؟
What [languages/language] do you speak? || ما اللغات التي تتكلمها؟
Are you married [or] single? || هل أنت متزوج أم أعزب؟
~~~

## الأسئلة التي ستُسأل، والرد على كل منها

| السؤال | القالب |
|---|---|
| [[What's your name?]] | [[My name is …]] |
| [[How do you spell that?]] | حروف، و [[double]] |
| [[Where are you from?]] | [[I'm from …]] |
| [[Where do you live?]] | [[I live in …]] |
| [[How old are you?]] | [[I'm … years old.]] |
| [[What's your nationality?]] | [[I'm Egyptian.]] |
| [[What languages do you speak?]] | [[I speak … and …]] |
| [[Are you a student?]] | [[Yes, I am.]] / [[No, I'm not. I'm a …]] |
| [[Are you married?]] | [[Yes, I am.]] / [[No, I'm single.]] |

**لا تجب بكلمة واحدة.** [[Where are you from?]] ← [[Egypt]] مفهومة، لكنها لا تُظهر القواعد. أما [[I'm from Egypt]] فتأخذ درجة القواعد والمعنى معًا. وإذا بقي وقت فأضف جملة: [[I'm from Egypt. I live in Cairo.]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Where are you from? B: "___" || أ: من أين أنت؟
- I'm from Egypt. *
- I'm twenty-two.
- Yes, I am.
> [[Where … from?]] جوابها البلد أو المدينة.
? A: How old are you? B: "___" || أ: كم عمرك؟
- I'm twenty-two years old. *
- I'm fine, thanks.
- I'm Egyptian.
> [[How old]] جوابها العمر.
? A: What's your nationality? B: "___" || أ: ما جنسيتك؟
- I'm Egyptian. *
- I'm from Egyptian.
- Arabic.
> الجنسية [[Egyptian]] دون [[from]]، و [[Arabic]] لغة.
? A: Are you married? B: "___" || أ: هل أنت متزوج؟
- No, I'm single. *
- Yes, I'm.
- No, I'm from Egypt.
> الرد القصير مع [[Yes]] يكون [[Yes, I am]]، و [[single]] = أعزب.
~~~

## إذا لم تسمع أو لم تفهم

الصمت أسوأ شيء. هذه جمل تكسب بها وقتًا ولا تُنقص درجتك:

~~~en جمل إنقاذ
Sorry? || عفوًا؟
Can you say that again, please? || هل يمكنك أن تقولها مرة أخرى من فضلك؟
Sorry, I don't understand. || عفوًا، لا أفهم.
~~~

معيار A1 ينص على أن التواصل «يعتمد على الإعادة والبطء وإعادة الصياغة». أي أن طلب الإعادة **متوقَّع منك** في هذا المستوى.

~~~order Put the words in order. (رتّب الكلمات)
Can / you / say / that / again, / please? || هل يمكنك أن تقولها مرة أخرى من فضلك؟
Sorry, / I / don't / understand. || عفوًا، لا أفهم.
~~~

## تتكلم عن نفسك نصف دقيقة

قد يقول لك ممتحن Trinity أو LanguageCert: [[Tell me about yourself]] = حدّثني عن نفسك. هذا ليس سؤالًا، فلا بد أن يكون عندك كلام جاهز. رتّبه هكذا: الاسم، والعمر، ومن أين أنت، وأين تسكن، واللغات، والعمل أو الدراسة.

~~~en Salma=f
Salma: My name is Salma Adel. I'm twenty-eight years old. || اسمي سلمى عادل. عمري ٢٨ سنة.
Salma: I'm from Mansoura, but I live in Cairo now. || أنا من المنصورة، لكني أسكن في القاهرة الآن.
Salma: I'm a teacher. I'm married. || أنا معلّمة. أنا متزوجة.
Salma: I speak Arabic, and I study English every day. || أتكلم العربية، وأدرس الإنجليزية كل يوم.
Salma: Thank you! || شكرًا!
~~~

## الاستمارة

يطلب منك CEFR في A1 أن تملأ استمارة (مثل استمارة الفندق): الاسم، والجنسية، والعنوان، والعمر، وتاريخ الميلاد أو الوصول. كلمات الاستمارة محفوظة لا تتغير:

| الخانة | اكتب فيها | انتبه |
|---|---|---|
| [[First name]] | اسمك الأول | |
| [[Surname]] / [[Last name]] / [[Family name]] | اسم العائلة | كما في جواز السفر |
| [[Title]] | [[Mr]] / [[Mrs]] / [[Ms]] / [[Miss]] | |
| [[Sex]]: [[male]] / [[female]] | ذكر / أنثى | تضع علامة على واحدة |
| [[Date of birth]] (DOB) | تاريخ الميلاد | يوم/شهر/سنة في بريطانيا |
| [[Nationality]] | [[Egyptian]] | لا [[Egypt]] |
| [[Marital status]] | [[single]] / [[married]] | الحالة الاجتماعية |
| [[Address]] | رقم، شارع، مدينة، بلد | الرقم أولًا |
| [[Signature]] | توقيعك | لا اسمك مطبوعًا |

تعليمات الاستمارة: [[Please complete the form]] = املأ الاستمارة من فضلك. و [[Use capital letters]] = اكتب بحروف كبيرة: [[HASSAN FAROUK]].

~~~read استمارة فندق مملوءة
Hotel registration form. Please complete in capital letters. || استمارة تسجيل في فندق. املأها بحروف كبيرة من فضلك.
Title: MR. First name: HASSAN. Surname: FAROUK. || اللقب: السيد. الاسم الأول: حسن. اسم العائلة: فاروق.
Nationality: EGYPTIAN. Age: 22. Single. || الجنسية: مصري. العمر: ٢٢. أعزب.
Address: 14 NILE STREET, GIZA, EGYPT. || العنوان: ١٤ شارع النيل، الجيزة، مصر.
Email: hassan.farouk@mail.com || البريد الإلكتروني.
? What is his surname? || ما اسم عائلته؟
- Hassan || حسن
- Farouk * || فاروق
? Is he married? || هل هو متزوج؟
- Yes, he is. || نعم.
- No, he isn't. * || لا.
? What's his house number? || ما رقم بيته؟
- 22
- 14 *
~~~

~~~fill Complete the form. (أكمل الاستمارة)
Nationality: [Egyptian] || الجنسية: مصري
Marital status: [married] || الحالة الاجتماعية: متزوج
Sex: [female] || الجنس: أنثى
Please [complete/fill in] the form. || املأ الاستمارة من فضلك.
~~~

## الكلمات

~~~words الاستمارة
a form, forms | استمارة | Can you complete this form, please? | هل يمكنك ملء هذه الاستمارة من فضلك؟
complete | يُكمل، يملأ كل الخانات | Please complete the form. | املأ الاستمارة من فضلك.
fill | يملأ (fill in = يملأ استمارة) | Fill in your name and your age. | املأ اسمك وعمرك.
information | معلومات (لا تُجمع) | m: I need some information, please. | أحتاج إلى بعض المعلومات من فضلك.
personal | شخصي | This is personal information. | هذه معلومات شخصية.
introduce | يعرّف (شخصًا بآخر، أو بنفسه) | Can you introduce your friend? | هل يمكنك أن تعرّفنا بصديقك؟
~~~

~~~words بيانات عنك
male | ذكر | Are you male or female? | هل أنت ذكر أم أنثى؟
female | أنثى | My doctor is female. | طبيبتي امرأة.
single | أعزب، غير متزوج | I'm single. | أنا عزباء.
married | متزوج | They are married. | هم متزوجون.
~~~

[[information]] لا تأخذ [[s]] ولا [[an]] أبدًا: «معلومات» = [[information]]، و «بعض المعلومات» = [[some information]].

## بماذا يُقيَّم

يقيّم LanguageCert المحادثة على ٤ معايير، لكل منها من ٠ إلى ٣، والمجموع من ١٢ يتحوّل إلى درجة من ٥٠. النجاح ٢٥ من ٥٠، و High Pass من ٣٥.

| المعيار | اسأل نفسك بعد التسجيل |
|---|---|
| تنفيذ المطلوب والترابط | هل أجبت عن كل سؤال؟ أم أجبت عن سؤال آخر؟ |
| القواعد | هل في كل جملة [[am / is / are]] أو فعل؟ |
| المفردات | هل الكلمات في أماكنها؟ ([[Egypt]] أم [[Egyptian]]؟) |
| النطق والطلاقة | هل سيفهمني شخص غريب؟ هل توقفت أكثر من ٣ ثوانٍ؟ |

**الخطأ الصغير ليس كارثة.** وصف A1 يقول «تحكّم محدود في تراكيب قليلة محفوظة» و «وقفات كثيرة». المطلوب أن تُوصل المعنى، لا أن تصبح بريطانيًا.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Where do you live? B: ___ || أ: أين تسكن؟ (أي إجابة تأخذ درجة القواعد والمفردات؟)
- I live in Cairo. *
- I live Cairo.
- I am live in Cairo.
> مع المدينة نقول [[in]]: [[live in Cairo]]. و [[I am live]] فيها فعلان، والصواب فعل واحد.
? A: What languages do you speak? B: ___ || أ: ما اللغات التي تتكلمها؟ (أي إجابة تأخذ درجة القواعد والمفردات؟)
- I speak Arabic and a little English. *
- I speak Egyptian.
- I speaking Arabic.
> اللغة [[Arabic]] لا [[Egyptian]]، والفعل بعد [[I]] هو [[speak]] وحده.
~~~

## قلها بصوتك

هذه إجابات حسن عن أسئلة الممتحن. قل كل جملة مثله، ثم قلها مرة أخرى ببياناتك أنت:

~~~speak
My name is Hassan Farouk. || اسمي حسن فاروق.
It's F, A, R, O, U, K. || إف، إيه، آر، أوه، يو، كيه.
I'm from Egypt, and I live in Giza. || أنا من مصر، وأسكن في الجيزة.
I'm twenty-two years old. || عمري ٢٢ سنة.
Can you say that again, please? || هل يمكنك أن تقولها مرة أخرى من فضلك؟
~~~

## استمع وأجب: الرد المناسب

هذا شكل LanguageCert Listening Part 2: تسمع جملة، وتختار أفضل رد.

~~~hear
f: What's your surname? || ما اسم عائلتك؟
? Choose the answer. || اختر الرد.
- I'm fine, thanks. || بخير، شكرًا.
- It's Saleh. * || صالح.
- I'm thirty. || عمري ثلاثون سنة.

m: Where are you from? || من أين أنت؟
? Choose the answer. || اختر الرد.
- I'm from Sudan. * || أنا من السودان.
- I speak Arabic. || أتكلم العربية.
- Yes, I am. || نعم.

f: Nice to meet you. || فرصة سعيدة.
? Choose the answer. || اختر الرد.
- You're welcome. || عفوًا.
- Good night. || تصبحين على خير.
- Nice to meet you too. * || وأنا أسعد.

m: How old is your son? || كم عمر ابنك؟
? Choose the answer. || اختر الرد.
- He's ten. * || عمره عشر سنوات.
- He's fine. || هو بخير.
- He's Omar. || اسمه عمر.
~~~

## من الحياة الحقيقية: امتحان حقيقي

~~~yt mNSYnSYt6Eg LanguageCert A1 (Preliminary): sample interview
- **قبل التشغيل:** جهّز ردودك عن: الاسم، والتهجئة، والبلد.
- **أثناء المشاهدة:** الجزء الأول فقط (Part 1). أوقف الفيديو بعد كل سؤال وأجب **أنت** قبل المتقدّم.
- **بعد المشاهدة:** اكتب كل سؤال سمعته في الجزء الأول. كم منها موجود في الجدول أعلاه؟
~~~`,
          deep: {
            why: R`الدقيقة الأولى هي التي تهدّئك أو توتّرك. وهذه الأسئلة معروفة مسبقًا، فلا سبب لأن تضيّع فيها درجة. وخارج الامتحان هي نفسها: أول يوم في العمل، أو التسجيل في عيادة أو فندق أو دورة.`,
            how: R`حضّر ٦ جمل عنك واحفظها حتى تخرج دون تفكير. ثم تدرّب على الأسئلة بترتيب مختلط، حتى تجيب عن السؤال لا عن الترتيب الذي حفظته. وسجّل كل مرة.`,
            when: R`قبل الامتحان بأسبوع، أدِّها مرة كل يوم بصوت عالٍ. وفي الامتحان: حيِّ، وابتسم، وأجب بجملة كاملة، وإذا لم تسمع فاطلب الإعادة. والتهجئة كلها بالكلام، فلا شيء يُكتب.`,
            mistakes: R`- أن تجيب بـ [[Yes]] عن سؤال يبدأ بـ [[Where]] أو [[How]]: استمع إلى أول كلمة في السؤال، فهي التي تحدد الرد.
- أن تحفظ فقرة وتقولها كلها عند أول سؤال: سيوقفك الممتحن، وسيظهر أنك تحفظ.
- [[Nationality: Egypt]] في الاستمارة: الصواب [[Egyptian]].
- أن تكتب بحروف صغيرة والاستمارة تطلب [[capital letters]].
- [[informations]]: دون [[s]].
- أن تترك خانة فارغة: إذا لم يكن عندك شيء لها، فاكتب [[none]] (لا يوجد) أو شرطة.`
          },
          try: R`اكتب الأسئلة التسعة التي في الجدول على أوراق صغيرة، واخلطها. اسحب ورقة وأجب في أقل من ٥ ثوانٍ، ثم الورقة التالية. كرّر ذلك حتى تجيب عن الأسئلة التسعة دون توقف.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the questions. (اكتب الأسئلة)** أمامك الإجابات، فاكتب السؤال: (١) [[I'm thirty-one.]] (٢) [[N, A, B, I, L.]] (٣) [[I'm from Sudan.]] (٤) [[No, I'm single.]] (٥) [[Arabic and French.]]`,
              done: R`٥ أسئلة، كل منها يبدأ بكلمة الاستفهام أو بالفعل، وينتهي بـ [[?]]`,
              sol: R`~~~en
How old are you? || (١) كم عمرك؟ (العمر)
How do you spell your surname? || (٢) كيف تتهجّى اسم عائلتك؟ (التهجئة)
Where are you from? || (٣) من أين أنت؟ (البلد)
Are you married? || (٤) هل أنت متزوج؟ (الرد بـ No، فالسؤال يبدأ بالفعل)
What languages do you speak? || (٥) ما اللغات التي تتكلمها؟ (اللغات)
~~~

**يصح أيضًا:** في (٢) [[Can you spell your surname, please?]] أو [[How do you spell that?]]، وفي (٤) [[Are you married or single?]]

**لماذا التمرين معكوس:** في الامتحان يجب أن تسمع السؤال وتعرفه من أول كلمة. إذا استطعت أن تكتبه، فستستطيع أن تسمعه.` },
            { lvl: 'تطبيق', t: R`**Complete the form. (املأ الاستمارة)** من هذا الكلام: [[Hello, I'm Layla Ibrahim. I'm from Luxor, in Egypt. I'm thirty-four years old and I'm married. My address is 8 Temple Street, Luxor. My email is layla at mail dot com.]] الخانات: [[Title, First name, Surname, Age, Nationality, Marital status, Address, Email]].`,
              done: R`٨ خانات مملوءة، بحروف كبيرة، والجنسية ليست اسم البلد`,
              sol: R`| الخانة | الإجابة |
|---|---|
| [[Title]] | [[MRS]] (أو [[MS]]) |
| [[First name]] | [[LAYLA]] |
| [[Surname]] | [[IBRAHIM]] |
| [[Age]] | [[34]] |
| [[Nationality]] | [[EGYPTIAN]] |
| [[Marital status]] | [[MARRIED]] |
| [[Address]] | [[8 TEMPLE STREET, LUXOR, EGYPT]] |
| [[Email]] | ‏[[layla@mail.com]] (البريد الإلكتروني يبقى بحروف صغيرة) |

**ما يحتاج إلى تفكير:** [[Title]] غير مذكور في الكلام. هي متزوجة إذن [[Mrs]]، و [[Ms]] صحيحة في كل الحالات. و [[Nationality]] استنتجتها من [[from Luxor, in Egypt]].` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** صحّح إجابات هذا المتقدّم: (١) [[Where are you from?]] ← [[I from Egyptian.]] (٢) [[How old are you?]] ← [[I have 20 years.]] (٣) [[Are you a student?]] ← [[Yes, I'm.]] (٤) [[What's your nationality?]] ← [[Arabic.]]`,
              done: R`٤ إجابات صحيحة، وكل منها جملة كاملة`,
              sol: R`~~~en
I'm from Egypt. || (١) أنا من مصر. (ينقصها am، وبعد from بلد)
I'm twenty years old. || (٢) عمري عشرون سنة. (العمر مع be)
Yes, I am. || (٣) نعم. (الرد القصير بالصيغة الكاملة)
I'm Egyptian. || (٤) أنا مصري. (Arabic لغة، لا جنسية)
~~~

**هذه أشهر ٤ أخطاء في هذا الجزء.** إذا صحّحتها دون تفكير، فهذا الجزء مضمون لك. ويصح في (٢) أيضًا [[I'm twenty.]]` },
            { lvl: 'تطبيق', t: R`**Rewrite about Ali. (أعد الكتابة عن علي)** هذا ما قاله علي عن نفسه: [[I'm Ali. I'm thirty years old. I'm from Aswan. I live in Alexandria now. I'm not married. I'm single.]] أعد كتابته بـ [[he]]، وابدأ بـ [[This is my friend, Ali.]]`,
              done: R`٦ جمل، وكل الأفعال [[is]] أو فيها [[s]]`,
              sol: R`~~~en
This is my friend, Ali. || هذا صديقي علي.
He is thirty years old. || عمره ثلاثون سنة.
He is from Aswan. || هو من أسوان.
He lives in Alexandria now. || يسكن في الإسكندرية الآن.
He isn't married. He's single. || ليس متزوجًا. هو أعزب.
~~~

**راجع الـ [[s]]:** [[I live]] لكن [[He lives]]. و [[I'm]] صارت [[He is]] أو [[He's]]، والاثنتان صحيحتان. ولو كتبت عن شخصين: [[They are… They live…]] دون [[s]].` },
            { lvl: 'تحدي', t: R`**Answer the questions. (أجب عن الأسئلة)** محاكاة Part 1 كاملة بالوقت: شغّل كل سؤال من الحل، وأوقفه، وأجب بصوت عالٍ والهاتف يسجّل. لا إعادة ولا ورقة. ثم قيّم نفسك بجدول المعايير.`,
              done: R`أجبت عن الأسئلة السبعة في أقل من دقيقة ونصف، وأعطيت نفسك درجة من ٣ في كل معيار`,
              sol: R`~~~en Examiner=f أسئلة الممتحنة
Examiner: Hello. What's your name, please? || أهلًا. ما اسمك من فضلك؟
Examiner: Can you spell your family name? || هل يمكنك أن تتهجّى اسم عائلتك؟
Examiner: Where are you from? || من أين أنت؟
Examiner: Where do you live now? || أين تسكن الآن؟
Examiner: How old are you? || كم عمرك؟
Examiner: What languages do you speak? || ما اللغات التي تتكلمها؟
Examiner: Are you a student? || هل أنت طالب؟
~~~

**إجابات نموذجية لشخصية متخيَّلة:**

~~~en Amira=f
Amira: Hello. My name is Amira Said. || أهلًا. اسمي أميرة سعيد.
Amira: S, A, I, D. || إس، إيه، آي، دي.
Amira: I'm from Egypt. || أنا من مصر.
Amira: I live in Alexandria. || أسكن في الإسكندرية.
Amira: I'm nineteen years old. || عمري ١٩ سنة.
Amira: I speak Arabic and a little English. || أتكلم العربية وقليلًا من الإنجليزية.
Amira: Yes, I am. || نعم.
~~~

**التقييم من ١٢:** لكل معيار من الأربعة: **٣** = كل الإجابات هكذا، **٢** = خطأ أو خطآن، **١** = نصف الإجابات، **٠** = لا شيء. هذا تقدير لنفسك بمعايير الامتحان نفسها، وليس الدرجة الرسمية. ٦ من ١٢ تعني أنك قريب من حد النجاح، وهدفك ٩.

**إذا توقفت عند سؤال:** سجّل هذا السؤال وحده ٣ مرات غدًا، لا المحاكاة كلها.` },
          ],
          ref: [
            { t: "LanguageCert ESOL Speaking handbook: Part 1 (ص ١٢ و ١٣)، والمعايير ودرجات النجاح (ص ٨٠)", url: "https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
            { t: "Trinity GESE Guide for Teachers: Grade 2 (A1)", url: "https://www.trinitycollege.com/resource?id=5650" },
            { t: "Pearson English International Certificate A1: Spoken test (ص ٢٢ إلى ٢٤)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf" },
            { t: "CEFR Companion volume: Notes, messages and forms، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
      ]
    },
  ]
});
