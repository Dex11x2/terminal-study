// الوحدة ٩ من كورس الإنجليزي A1: الصحة. الشكل والقواعد: tools/lang/WRITING.md والوحدة ١ (01.js).
MORE("ena1", [
    {
      t: "الصحة (Health)",
      l: 2,
      n: R`تقول ما الذي يؤلمك وأين، وتحجز موعدًا عند الطبيب، وتقرأ علبة الدواء قراءة صحيحة، وتطلب الإسعاف أو الشرطة إذا حدث شيء. ومعها أدوات ستستخدمها في كل مكان: [[should]] للنصيحة، و [[need to]] لما تحتاج إليه، و [[I hope]] للتمنّي، و [[twice a day]] لعدد المرات.`,
      goal: [R`تقول أي ألم بقالبين: [[My … hurts]] و [[I have a pain in my …]]`, R`تحجز موعدًا عند طبيب بالهاتف، وتكرّره تكرارًا صحيحًا`, R`تقرأ تعليمات علبة دواء وتعرف كم قرصًا، وكم مرة، وما الممنوع`, R`تنصح بـ [[should]] و [[shouldn't]]، وتتمنّى بـ [[I hope]]`, R`تجري مكالمة طوارئ في ٣ جمل: الخدمة، والمكان، والمشكلة`, R`تتكلّم نصف دقيقة عن عاداتك الصحية`, R`تحلّ Pearson Section 7 وتؤدّي تمثيل أدوار LanguageCert في عيادة وصيدلية`],
      time: "نحو ١٠ ساعات: ساعة وربع لكل درس، والباقي للمشاريع",
      pre: ["ena1/I'm tired and hungry", "ena1/Can I have a coffee, please?", "ena1/Excuse me, where's the station?"],
      projects: [
        { lvl: 'صغير', t: R`بطاقة الطوارئ الخاصة بك`, what: R`بطاقة بالإنجليزية في حجم بطاقة البنك، تضعها في محفظتك عندما تسافر: اسمك، وعمرك، وعنوان الفندق أو البيت، ورقم أحد أفراد عائلتك، وفصيلة دمك، وأي دواء تأخذه. وعلى ظهرها ٤ جمل للطوارئ.`,
          done: R`٦ معلومات على الوجه، و ٤ جمل على الظهر، وتستطيع أن تقولها دون أن تنظر`,
          sol: R`**الوجه** (شخص متخيَّل):

| | |
|---|---|
| [[Name]] | [[Youssef Mansour]] |
| [[Age]] | 34 |
| [[Address]] | [[River Hotel, 8 Bridge Street, York]] |
| [[Call my wife]] | [[Dina, 07700 900274]] |
| [[Blood type]] | [[O+]] |
| [[Medicine]] | [[one tablet a day for my heart]] |

**الظهر:**

~~~en
Help! Call an ambulance, please! || النجدة! اطلبوا الإسعاف من فضلكم!
I have a pain here. || عندي ألم هنا.
I take this medicine every day. || آخذ هذا الدواء كل يوم.
Please call this number. || من فضلكم اتصلوا بهذا الرقم.
~~~

**كلمتان جديدتان:** [[heart]] قلب، و [[blood type]] فصيلة الدم. وتُقرأ [[O+]] هكذا: [[O positive]].

**لماذا البطاقة مهمة فعلًا:** إذا مرضت فعلًا، فقد لا تستطيع الكلام. والورقة تتكلّم بدلًا منك.` },
        { lvl: 'صغير', t: R`ترجمة علبة دواء`, what: R`أحضر ٣ علب دواء من البيت عليها كلام بالإنجليزية (أو صورها من الإنترنت)، واصنع لكل واحدة جدولًا: لمن هي، وكم الجرعة، وكم مرة، ومتى، وما الممنوع. ثم اكتب التعليمات بالعربية لشخص كبير في السن. **للقراءة فقط**: مواعيد الدواء نفسها يحدّدها الطبيب.`,
          done: R`٣ جداول كاملة، وأمام كل معلومة الجملة الإنجليزية التي جاءت منها`,
          sol: R`**مثال لعلبة متخيَّلة:**

~~~read
COUGH MEDICINE FOR CHILDREN. Ages 6 to 12. || دواء للسعال للأطفال. من ٦ إلى ١٢ سنة.
Give one small spoon three times a day, after meals. || أعطِ ملعقة صغيرة ثلاث مرات في اليوم، بعد الوجبات.
Do not give with other cold medicines. Keep in the fridge. || لا تعطِه مع أدوية زكام أخرى. يُحفظ في الثلاجة.
? How many spoons is that in one day? || كم ملعقة في اليوم إذن؟
- 1
- 3 *
- 6
~~~

| المعلومة | الإجابة | الدليل |
|---|---|---|
| لمن | طفل من ٦ إلى ١٢ | [[Ages 6 to 12]] |
| كم | ملعقة صغيرة | [[one small spoon]] |
| كم مرة | ثلاث | [[three times a day]] |
| متى | بعد الأكل | [[after meals]] |
| الممنوع | مع أدوية زكام أخرى | [[Do not give with …]] |
| الحفظ | الثلاجة | [[Keep in the fridge]] |

**بالعربية لجدّتك:** «أعطيه ملعقة صغيرة بعد الفطور والغداء والعشاء، ولا تعطيه دواء زكام آخر معه، وأعيدي الزجاجة إلى الثلاجة.»

**لاحظ الفرق:** [[take]] إذا كنت أنت من سيأخذه، و [[give]] إذا كنت ستعطيه لغيرك.` },
        { lvl: 'متوسط', t: R`يوم في العيادة`, what: R`اصنع ٣ مشاهد مسجّلة متتالية للمريض نفسه: (١) مكالمة الحجز. (٢) الفحص عند الطبيب. (٣) الصيدلية. ويجب أن تتّفق المعلومات: الاسم نفسه والألم نفسه والدواء نفسه. مثّلها مع شخص آخر، أو أدِّ الصوتين وحدك.`,
          done: R`٣ مشاهد، في كل واحد ٨ أسطر على الأقل، وفيها [[appointment]] و [[hurt]] و [[should]] و [[twice a day]]`,
          sol: R`**(١) الحجز**

~~~en Clinic=f Omar=m
Clinic: Good morning, Hill Clinic. || صباح الخير، عيادة هيل.
Omar: Hello. I'd like an appointment, please. || أهلًا. أريد موعدًا من فضلك.
Clinic: What's the problem? || ما المشكلة؟
Omar: My stomach hurts after every meal. || تؤلمني معدتي بعد كل وجبة.
Clinic: Can you come today at half past four? || هل تستطيع أن تأتي اليوم في الرابعة والنصف؟
Omar: Yes, I can. || نعم، أستطيع.
Clinic: What's your name? || ما اسمك؟
Omar: Omar Saleh. S-A-L-E-H. Half past four. Thank you. || عمر صالح. S-A-L-E-H. الرابعة والنصف. شكرًا.
~~~

**(٢) الفحص**

~~~en Doctor=f Omar=m
Doctor: Hello, Omar. Where does it hurt? || أهلًا يا عمر. أين يؤلمك؟
Omar: Here. It's very bad at night. || هنا. يشتدّ كثيرًا في الليل.
Doctor: What do you eat in the evening? || ماذا تأكل في المساء؟
Omar: Pizza, or chicken with a lot of pepper. || بيتزا، أو دجاجًا بفلفل كثير.
Doctor: Do you drink coffee? || هل تشرب القهوة؟
Omar: Yes, five cups a day. || نعم، خمسة فناجين في اليوم.
Doctor: You shouldn't eat late, and you need less coffee. || لا ينبغي أن تأكل متأخرًا، وتحتاج إلى قهوة أقل.
Omar: OK, doctor. Do I need any medicine? || حسنًا يا دكتورة. هل أحتاج إلى دواء؟
Doctor: Yes. Take this to the chemist. || نعم. خذ هذه إلى الصيدلية.
~~~

**(٣) الصيدلية**

~~~en Chemist=m Omar=m
Chemist: Good evening. Can I help you? || مساء الخير. هل يمكنني مساعدتك؟
Omar: Yes, please. This is from my doctor. || نعم من فضلك. هذه من طبيبتي.
Chemist: OK. Here you are. It's for your stomach. || حسنًا. تفضّل. هذا لمعدتك.
Omar: How often should I take it? || كم مرة ينبغي أن آخذه؟
Chemist: One tablet twice a day, before meals. || قرص مرتين في اليوم، قبل الوجبات.
Omar: Twice a day, before meals. How much is it? || مرتين في اليوم، قبل الوجبات. بكم هو؟
Chemist: It's nine pounds ninety. || الثمن تسعة جنيهات وتسعون بنسًا.
Omar: Here's ten pounds. Thank you. || تفضّل عشرة جنيهات. شكرًا.
Chemist: Your change, ten pence. I hope you feel better soon! || الباقي عشرة بنسات. أتمنّى أن تتحسّن قريبًا!
~~~

**راجع الاتّساق في النهاية:** الاسم نفسه؟ الألم نفسه؟ [[before meals]] في السؤال وفي التكرار؟ هذا ما يفرّق بين ٣ حوارات وقصة واحدة.` },
        { lvl: 'متوسط', t: R`ملصق صحي للعمل أو المدرسة`, what: R`ملصق بالإنجليزية عنوانه [[Stay healthy at work]] (أو [[at school]]): ٤ أجزاء (الأكل، والحركة، والراحة، والنظافة)، وفي كل جزء نصيحة بـ [[should]]، ونصيحة بـ [[shouldn't]]، ورقم. ويجب أن يُقرأ العنوان من مسافة ٣ أمتار. وإذا كنت تتعلّم HTML هنا، فاصنعه صفحة.`,
          done: R`٨ نصائح و ٤ أرقام، ولا جملة أطول من ٨ كلمات`,
          sol: R`**نسخة نموذجية:**

| [[Stay healthy at work]] | [[You should …]] | [[You shouldn't …]] | الرقم |
|---|---|---|---|
| [[Food]] | [[You should eat fruit every day.]] | [[You shouldn't eat at your desk.]] | [[five a day]] |
| [[Exercise]] | [[You should walk every hour.]] | [[You shouldn't sit all day.]] | [[five minutes]] |
| [[Rest]] | [[You should sleep eight hours.]] | [[You shouldn't work at night.]] | [[eight hours]] |
| [[Clean hands]] | [[You should use soap.]] | [[You shouldn't share a towel.]] | [[twenty seconds]] |

~~~en واقرأه بصوتك
You should eat fruit every day. || ينبغي أن تأكل الفاكهة كل يوم.
You shouldn't sit all day. || لا ينبغي أن تجلس طوال اليوم.
You should sleep eight hours. || ينبغي أن تنام ثماني ساعات.
Wash your hands for twenty seconds. || اغسل يديك عشرين ثانية.
~~~

**إذا أردته أقوى:** الملصقات الحقيقية تستخدم الأمر: [[Walk every hour!]] أقصر من [[You should walk every hour]]. اصنع نسختين وانظر أيّهما تُقرأ أسرع.` },
        { lvl: 'كبير', t: R`موقع عيادة كامل (على الورق أو بـ HTML)`, what: R`صمّم موقعًا لعيادة متخيَّلة بالإنجليزية: (١) صفحة رئيسية: الاسم، والعنوان، والمواعيد. (٢) صفحة لـ ٣ أطباء: التخصص، والأيام، ووصف في سطرين. (٣) استمارة حجز من ٨ خانات. (٤) رسالة تأكيد موعد من ٢٠ إلى ٣٠ كلمة. (٥) صفحة نصائح: ٦ نصائح. (٦) صفحة طوارئ: متى تتصل بالإسعاف ومتى لا تتصل. (٧) تمرين Section 7 من تأليفك على الصفحة الرئيسية: ٧ فراغات مع إجاباتها.`,
          done: R`الأجزاء السبعة، والمواعيد نفسها في كل الصفحات، والفراغات تُحَلّ من الصفحة فعلًا`,
          sol: R`**(١) الصفحة الرئيسية**

~~~en
f: Welcome to Green Street Clinic. || مرحبًا بكم في عيادة شارع غرين.
f: We are at 40 Green Street, next to the library. || نحن في ٤٠ شارع غرين، بجانب المكتبة.
f: We are open from Monday to Friday, from nine to seven. || نفتح من الاثنين إلى الجمعة، من التاسعة إلى السابعة.
f: On Saturdays we close at one o'clock. || أيام السبت نغلق في الساعة الواحدة.
f: We have two doctors, one dentist and four nurses. || لدينا طبيبان، وطبيب أسنان، وأربع ممرّضات.
f: We are closed on Sundays. || نغلق أيام الأحد.
f: Please bring your passport on your first visit. || من فضلكم أحضروا جواز السفر في الزيارة الأولى.
~~~

**(٢) الأطباء**

| [[Name]] | [[Job]] | [[Days]] | [[About]] |
|---|---|---|---|
| [[Dr Emma Reid]] | [[doctor]] | [[Monday to Friday]] | [[She speaks English and French. She is very kind.]] |
| [[Dr Karim Nabil]] | [[children's doctor]] | [[Monday and Wednesday]] | [[He speaks Arabic and English. Children love him!]] |
| [[Dr Paul Clark]] | [[dentist]] | [[Tuesday and Saturday]] | [[He is quiet and careful.]] |

**(٣) استمارة الحجز:** [[First name, Last name, Age, Phone number, Email, Doctor, Day and time, What's the problem?]]

**(٤) التأكيد (٢٩ كلمة)**

~~~en
f: Dear Mr Fathy, || عزيزي السيد فتحي،
f: Your appointment with Dr Clark is on Tuesday at quarter past ten. Please arrive ten minutes early. We hope you feel better soon. || موعدك مع الدكتور كلارك يوم الثلاثاء في العاشرة والربع. من فضلك احضر قبله بعشر دقائق. نتمنّى أن تتحسّن قريبًا.
f: Green Street Clinic || عيادة شارع غرين
~~~

**(٥) النصائح**

~~~en
Drink enough water every day. || اشرب ما يكفي من الماء كل يوم.
You should sleep seven or eight hours. || ينبغي أن تنام سبع ساعات أو ثمانيًا.
Walk more and drive less. || امشِ أكثر وقُد السيارة أقل.
Eat more vegetables and less sugar. || كُل خضارًا أكثر وسكرًا أقل.
Wash your hands before you eat. || اغسل يديك قبل أن تأكل.
See a dentist once a year. || زُر طبيب الأسنان مرة في السنة.
~~~

**(٦) الطوارئ**

| [[Call an ambulance]] | [[Don't call an ambulance]] |
|---|---|
| [[a bad pain in the chest]] | [[a cold or a cough]] |
| [[someone isn't awake]] | [[a headache]] |
| [[a lot of blood]] | [[a small cut]] |

**(٧) الفراغات (من الصفحة الرئيسية)**

| [[Notes]] | الإجابة |
|---|---|
| [[The clinic is next to the (1) …]] | [[library]] |
| [[It opens at (2) … on Mondays.]] | [[nine]] |
| [[It closes at (3) … on Saturdays.]] | [[one]] |
| [[It is closed on (4) …]] | [[Sundays]] |
| [[There are two (5) … and one dentist.]] | [[doctors]] |
| [[There are (6) … nurses.]] | [[four]] |
| [[First visit: bring your (7) …]] | [[passport]] |

**قاعدة من يصنع الفراغات:** كل إجابة يجب أن تكون مكتوبة في النص، كما في امتحان Pearson الحقيقي. بعد أن تنتهي، ضع خطًا تحت الإجابات السبع في الصفحة. إجابة لم تجدها؟ غيّر السؤال.

**المراجعة الأخيرة:** الدكتور كلارك يعمل يومي الثلاثاء والسبت، والتأكيد يوم الثلاثاء. لو كتبت الأربعاء، لصار الموقع كله خطأ.` },
        { lvl: 'فكرة', t: R`أسبوع صحي بالإنجليزية`, what: R`٧ أيام، تكتب كل يوم ٣ أسطر في المساء: ما تفعله كل يوم من عاداتك (بالمضارع)، وشيئًا تحتاج أن تزيده، ورقمًا (ساعات النوم، أو أكواب الماء، أو دقائق المشي). وفي آخر الأسبوع قارن أول يوم بآخر يوم.`,
          done: R`٧ أيام × ٣ أسطر، ومقارنة بـ [[more]] أو [[less]] أو [[better]]`,
          sol: R`**مثال ليوم واحد:**

~~~en Day 1
Today is Sunday. I drink three glasses of water a day. || اليوم الأحد. أشرب ثلاثة أكواب من الماء في اليوم.
I walk for ten minutes, from the bus stop to work. || أمشي عشر دقائق، من موقف الحافلة إلى العمل.
I need to sleep more: I sleep only five hours. || أحتاج أن أنام أكثر: أنام خمس ساعات فقط.
~~~

**والمقارنة في النهاية:**

~~~en Day 7
Now I drink more water: six glasses a day. || الآن أشرب ماءً أكثر: ستة أكواب في اليوم.
I sleep better, because I drink less coffee. || أنام أفضل، لأنني أشرب قهوة أقل.
I still need more exercise! || ما زلت أحتاج إلى رياضة أكثر!
~~~

**لماذا بالمضارع:** الماضي يأتي في الوحدة ١٢. عندما تصل إليها، ارجع إلى هذه اليوميات وحوّلها: [[I drank six glasses]]. ستكون أفضل مراجعة.` },
      ],
      items: [
        {
          cmd: "My back hurts",
          title: "الجسم والألم",
          pre: ["ena1/He's tall with dark hair", "ena1/I'm tired and hungry"],
          desc: R`يؤلمك شيء وتريد أن تقوله بدقّة: [[My back hurts]] = ظهري يؤلمني، و [[I have a headache]] = عندي صداع. وتتعلّم أسماء أجزاء الجسم، وتجيب الطبيب عندما يسأل [[Where does it hurt?]]`,
          teach: R`## الموقف

استيقظت صباحًا وظهرك يؤلمك. لاحظ زميلك أنك تجلس بطريقة غريبة، فسألك ماذا بك. وبعد ذلك سيسألك الطبيب: أين بالضبط؟

## استمع: ماذا بك؟

~~~en Emma=f Karim=m في العمل
Emma: Karim, are you OK? || كريم، هل أنت بخير؟
Karim: Not really. My back hurts. || ليس تمامًا. ظهري يؤلمني.
Emma: Oh no! Is it very bad? || يا للأسف! هل الألم شديد؟
Karim: Yes, it is. And I have a headache too. || نعم. وعندي صداع أيضًا.
Emma: Sit down, please. Do you want some water? || اجلس من فضلك. هل تريد قليلًا من الماء؟
Karim: Yes, please. Thank you, Emma. || نعم من فضلك. شكرًا يا إيما.
~~~

## استمع: هل يؤلمك هنا؟

~~~en Doctor=f Adam=m عند الطبيبة
Doctor: Good morning. What's the problem? || صباح الخير. ما المشكلة؟
Adam: I have a pain in my leg. || عندي ألم في ساقي.
Doctor: Which leg? The left one or the right one? || أيّ ساق؟ اليسرى أم اليمنى؟
Adam: The right one. || اليمنى.
Doctor: Does it hurt here? || هل يؤلمك هنا؟
Adam: No, it doesn't. || لا.
Doctor: And here, near your foot? || وهنا، قرب قدمك؟
Adam: Yes! It hurts there. || نعم! يؤلمني هناك.
~~~

~~~order Put the words in order. (رتّب الكلمات)
Where / does / it / hurt? || أين يؤلمك؟
I / have / a / pain / in / my / leg. || عندي ألم في ساقي.
Is / it / very / bad? || هل الألم شديد؟
~~~

## الكلمات

~~~words فوق
a body, bodies | جسم | Your body needs water. | جسمك يحتاج إلى الماء.
a head, heads | رأس | My head hurts. | رأسي يؤلمني.
a back, backs | ظهر | His back hurts every morning. | يؤلمه ظهره كل صباح.
a chest, chests | صدر | I have a pain in my chest. | أشعر بألم في صدري.
a stomach, stomachs | معدة، بطن | My stomach hurts after lunch. | يؤلمني بطني بعد الغداء.
~~~

~~~words اليدان والرجلان
an arm, arms | ذراع | The baby is in her arms. | الرضيع بين ذراعيها.
a hand, hands | يد (الكف) | Give me your hand. | أعطني يدك.
a finger, fingers | إصبع اليد | I have ten fingers. | لديّ عشر أصابع.
a leg, legs | ساق (من أعلاها إلى أسفلها) | My legs are very tired. | ساقاي متعبتان جدًا.
a foot, feet | قدم (التي تلبس الحذاء) | My feet hurt in these shoes. | تؤلمني قدماي في هذا الحذاء.
~~~

~~~words الألم
hurt | يؤلم | Where does it hurt? | أين يؤلمك؟
a pain, pains | ألم، وجع | The pain is very bad today. | الألم شديد جدًا اليوم.
a headache, headaches | صداع | I have a bad headache. | أشعر بصداع شديد.
~~~

وعندك من الوحدة الثالثة: [[face]] و [[eye]] و [[ear]] و [[nose]] و [[tooth / teeth]] و [[hair]]، و [[mouth]] من درس الأصوات.

## القاعدة ١: My … hurts

| عضو واحد | أكثر من عضو |
|---|---|
| [[My back hurts.]] | [[My legs hurt.]] |
| [[My head hurts.]] | [[My eyes hurt.]] |
| [[My foot hurts.]] | [[My feet hurt.]] |
| [[My tooth hurts.]] | [[My teeth hurt.]] |

العضو الذي يؤلم هو **الفاعل**، وهو الذي يحدّد الـ [[s]]: [[back]] = [[it]] ← [[hurts]]. و [[legs]] = [[they]] ← [[hurt]].

~~~en
My left arm hurts. || ذراعي اليسرى تؤلمني.
His teeth hurt when he eats ice cream. || تؤلمه أسنانه عندما يأكل المثلّجات.
My back doesn't hurt today. || ظهري لا يؤلمني اليوم.
Do your eyes hurt? || هل تؤلمك عيناك؟
~~~

النفي والسؤال بـ [[do / does]] كأي فعل آخر: [[My back doesn't hurt]]، و [[Does your back hurt?]]

~~~fill Complete the sentences. (أكمل الجمل)
His back (hurt) [hurts] every morning. || يؤلمه ظهره كل صباح.
My eyes (hurt) [hurt] at night. || تؤلمني عيناي في الليل.
Her head (hurt) [hurts] after work. || يؤلمها رأسها بعد العمل.
[Does] your back hurt? || هل يؤلمك ظهرك؟
~~~

## القاعدة ٢: I have a pain in my …

| تقول | المعنى |
|---|---|
| [[I have a pain in my chest.]] | عندي ألم في صدري |
| [[I have a pain in my leg.]] | عندي ألم في ساقي |
| [[I've got a pain here.]] | عندي ألم هنا (وأنت تشير) |

[[pain]] معها [[a]] و [[in]]. ولا تقل [[I have pain my leg]]. والطريقتان توصلان المعنى نفسه: [[My chest hurts]] = [[I have a pain in my chest]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I have a pain ___ my chest. || عندي ألم ___ صدري.
- in *
- on
- at
> الألم يكون **داخل** العضو: [[a pain in my chest]].
? I have ___ pain in my arm. || عندي ألم في ذراعي.
- a *
- an
- my
> [[pain]] تبدأ بصوت ساكن، فقبلها [[a]].
~~~

## القاعدة ٣: ache = ألم مستمر

[[ache]] تلتصق بجزء من الجسم وتصنع كلمة واحدة:

| الكلمة | المعنى |
|---|---|
| [[a headache]] | صداع |
| [[a toothache]] | ألم في الأسنان |
| [[a stomach ache]] | مغص، ألم في البطن |

كلها مع [[have a]]: [[I have a headache]] = [[I've got a headache]]. وفي بريطانيا ستسمع [[toothache]] و [[stomach ache]] دون [[a]] أيضًا، أما [[headache]] فلا بد معها من [[a]]. ومع الرأس يقول الإنجليز [[a headache]] أكثر بكثير من [[my head hurts]]: الثانية غالبًا لمن اصطدم رأسه بشيء.

~~~en
I have a headache, so I'd like a quiet room. || عندي صداع، لذلك أريد غرفة هادئة.
f: My son has a stomach ache. || ابني عنده مغص.
She's got a toothache. || عندها ألم في أسنانها.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
I have [a] headache. || عندي صداع.
Do you have a (head + ache) [headache]? || هل عندك صداع؟
She's got a (tooth + ache) [toothache]. || عندها ألم في أسنانها.
~~~

## القاعدة ٤: foot → feet

| مفرد | جمع |
|---|---|
| [[a foot]] | [[two feet]] |
| [[a tooth]] | [[two teeth]] |

الـ [[oo]] تصير [[ee]]، دون [[s]]. [[foots]] و [[feets]] كلاهما خطأ.

وفي الإنجليزية تنقسم اليد والرجل إلى كلمتين لكلٍّ منهما: **[[arm]]** من الكتف إلى مكان الساعة، و **[[hand]]** الكف. و **[[leg]]** الرجل كلها، و **[[foot]]** من الكعب إلى أسفل، أي ما يدخل في الحذاء. «رجلي تؤلمني» بسبب الحذاء = [[My foot hurts]]، وبعد مشي طويل قد تقول [[My legs hurt]].

~~~fill Complete the sentences. (أكمل الجمل)
Her (foot) [feet] are very small. || قدماها صغيرتان جدًا.
My (tooth) [teeth] hurt. || تؤلمني أسناني.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My new shoes are small, and my ___ hurt. || حذائي الجديد صغير، و ___ تؤلمني.
- feet *
- hands
- arms
> ما يدخل في الحذاء هو [[foot]]، وجمعها [[feet]].
~~~

## القاعدة ٥: my، لا the

عندما تتكلّم عن جسم شخص معيّن، فالجسم في الإنجليزية **له صاحب**: [[my]] و [[your]] و [[her]]… لا [[the]]:

| الموقف | الصحيح |
|---|---|
| ظهري يؤلمني | [[My back hurts.]] |
| تغسل يديها | [[She washes her hands.]] |
| افتح فمك | [[Open your mouth, please.]] |

أما في الكلام العام عن مكان الألم، دون شخص معيّن، فتأتي [[the]]: [[a bad pain in the chest]] (ألم شديد في الصدر) في قائمة طوارئ مثلًا.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Open ___ mouth, please. || افتح فمك من فضلك.
- your *
- the
- a
> الجسم له صاحب: [[your mouth]].
? Lucy washes ___ hands. || تغسل لوسي يديها.
- her *
- the
- she
> الجسم له صاحب: [[her hands]]. و [[she]] فاعل، لا تأتي قبل الاسم.
~~~

## القاعدة ٦: لا تعرف الكلمة؟ أشِر

معيار A1 نفسه يقول إنك تستطيع أن تستخدم **الإشارة مع كلمة بسيطة**. الطبيب لا يحتاج إلى اسم العضلة:

~~~en وأنت تشير
It hurts here. || يؤلمني هنا.
Here, not there. || هنا، لا هناك.
It's bad in the morning. || يشتدّ في الصباح.
This finger, not that one. || هذا الإصبع، لا ذاك.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
My hand hurts [here]. || يدي تؤلمني هنا.
This leg, not [that] one. || هذه الساق، لا تلك.
~~~

## القاعدة ٧: ما شدّته ومتى

| السؤال | رد سهل |
|---|---|
| [[Where does it hurt?]] | [[Here, in my back.]] |
| [[Is it very bad?]] | [[Yes, very bad. / No, not very bad.]] |
| [[When does it hurt?]] | [[At night. / When I walk.]] |
| [[Does it hurt now?]] | [[Yes, it does. / No, it doesn't.]] |

وعبارة تُحفظ كما هي: [[It's a ten!]] يسأل الأطباء: كم شدّة الألم من عشرة؟ [[one]] خفيف، و [[ten]] لا يُحتمل.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Does it hurt now? B: ___ || أ: هل يؤلمك الآن؟
- Yes, it does. *
- Yes, it is.
- Yes, I have.
> السؤال بـ [[does]]، فالرد القصير بـ [[does]].
? A: When does it hurt? B: ___ || أ: متى يؤلمك؟
- When I walk. *
- In my foot.
- Yes, very bad.
> [[When]] = متى، فالجواب وقت: [[When I walk]].
? A: Where does it hurt? B: ___ || أ: أين يؤلمك؟
- Here, in my back. *
- At night.
- No, it doesn't.
> [[Where]] = أين، فالجواب مكان.
~~~

## مقارنة بالعربية

- «ظهري **يؤلمني**» فيها «ني». والإنجليزية دونها: [[My back hurts]]، لا [[My back hurts me]].
- «**عندي** صداع» مثلها تمامًا: [[I have a headache]]. لكن لا تنسَ الـ [[a]].
- «**بطني** يؤلمني» = [[my stomach]]. كلمة [[belly]] موجودة، لكنها ليست للطبيب.
- «الرِّجل» في العربية كلمة واحدة، وفي الإنجليزية [[leg]] و [[foot]]. اسأل نفسك: هل هو الجزء الذي في الحذاء أم لا؟
- «أنا متألّم» من الصداع ليست [[I am hurt]]: [[I'm hurt]] معناها مصاب أو مجروح.

## النطق

- **[[hurt]]** /hɜːt/ «هيرت» بحركة طويلة من وسط الفم، وتختلف عن **[[heart]]** /hɑːt/ «هارت» (قلب). [[My heart hurts]] جملة أخرى تمامًا، وستُخيف الطبيب!
- **[[ache]]** /eɪk/ «إيك»: الـ [[ch]] هنا تُنطق «ك». ومثلها **[[stomach]]** /ˈstʌmək/ «سطَمِك».
- **[[pain]]** /peɪn/ بـ p مع نفخة هواء، لا «بين».
- **[[chest]]** /tʃest/ «تشِست»، لا «شِست».
- **[[foot]]** /fʊt/ حركة قصيرة، و **[[feet]]** /fiːt/ طويلة.
- **[[finger]]** /ˈfɪŋɡə/: بعد الـ n صوت /g/ كما في [[go]]، أي «فِنْغَ».

## قلها بصوتك

~~~speak
My back hurts. || ظهري يؤلمني.
I have a headache. || عندي صداع.
It hurts here. || يؤلمني هنا.
My feet hurt. || قدماي تؤلمانني.
I have a pain in my chest. || عندي ألم في صدري.
~~~

## إملاء

~~~dictate
My stomach hurts.
m: I have a pain in my left arm.
f: Where does it hurt?
His feet are very big.
She has a bad headache.
~~~

## استمع وأجب

~~~hear
f: What's the problem? || ما المشكلة؟
m: I have a pain in my foot. It hurts when I walk. || عندي ألم في قدمي. تؤلمني عندما أمشي.
? When does it hurt? || متى تؤلمه؟
- at night || في الليل
- when he walks * || عندما يمشي
- when he sleeps || عندما ينام

m: Does your head hurt? || هل يؤلمك رأسك؟
f: No, it's my teeth! || لا، إنها أسناني!
? What hurts? || ما الذي يؤلمها؟
- her head || رأسها
- her ears || أذناها
- her teeth * || أسنانها

m: Where does it hurt? || أين يؤلمك؟
? Choose the answer. || اختر الرد.
- Here, in my hand. * || هنا، في يدي.
- Yes, it does. || نعم.
- At seven o'clock. || في الساعة السابعة.
~~~

## من الحياة الحقيقية

~~~yt wrjq8KsR2wk Parts of the body: A1 English Vocabulary (Test-English)
- **قبل التشغيل:** أشِر إلى جسمك من أعلى إلى أسفل، وقل كل جزء تعرفه بالإنجليزية.
- **أثناء المشاهدة:** في الفيديو ٢٠ جزءًا. اكتب ما لم تكن تعرفه منها.
- **بعد المشاهدة:** اختر ٣ أجزاء جديدة، وقل عن كل واحد [[My … hurts]].
~~~`,
          deep: {
            why: R`«يخبر الطبيب بمشكلته ببساطة، ويجيب عن سؤال: هل يؤلمك هنا؟ ولو بالإشارة» هذا نصّ معيار A1 تقريبًا. وقائمة أجزاء الجسم في منهج Pearson و LanguageCert. وخارج الامتحان، هذه أول جمل ستحتاج إليها في سفر وأنت مريض ولا تقدر على التفكير.`,
            how: R`عندك قالبان يغطّيان أي ألم: [[My … hurts]] إذا كنت تعرف اسم الجزء، و [[It hurts here]] إذا لم تكن تعرفه. ابدأ بالمكان، ثم الشدّة ([[very bad]])، ثم الوقت ([[at night]]). ٣ معلومات، والطبيب يكمل.`,
            when: R`[[My back hurts]] لأي شخص. [[I have a pain in …]] أدقّ ومناسبة للطبيب. [[headache / toothache / stomach ache]] للآلام المشهورة التي لها اسم. و [[I'm hurt]] عندما تُصاب في حادث (الدرس الرابع).`,
            mistakes: R`- [[My back hurts me]]: [[My back hurts]].
- [[I have headache]]: [[I have a headache]].
- [[My foots hurt]]: [[My feet hurt]].
- [[My legs hurts]]: [[My legs hurt]].
- [[The head hurts]]: [[My head hurts]].
- [[My back is hurt]] عن ألم عادي: [[My back hurts]].
- [[I have a pain at my leg]]: [[a pain in my leg]].
- [[Where it hurts?]]: [[Where does it hurt?]]`
          },
          try: R`قف أمام المرآة، وأشِر إلى ١٠ أجزاء من أعلى إلى أسفل، وقل أسماءها بالإنجليزية. ثم اختر ٣ منها وقل [[My … hurts]] أو [[My … hurt]].`,
          practice: [
            { lvl: 'سريع', t: R`**Complete with hurts or hurt. (أكمل بـ hurts أو hurt)** (١) [[My head …]] (٢) [[Her feet …]] (٣) [[His back …]] (٤) [[My eyes …]] (٥) [[Does your arm … ?]]`,
              done: R`الخمس صحيحة`,
              sol: R`~~~en
My head hurts. || (١) رأسي يؤلمني. (مفرد، مثل it)
Her feet hurt. || (٢) قدماها تؤلمانها. (feet جمع)
His back hurts. || (٣) ظهره يؤلمه. (مفرد)
My eyes hurt. || (٤) عيناي تؤلمانني. (جمع)
Does your arm hurt? || (٥) هل تؤلمك ذراعك؟ (الـ s انتقلت إلى does)
~~~

**لماذا:** الـ [[s]] تأتي مع عضو واحد فقط. وفي السؤال تأخذها [[does]]، فيبقى [[hurt]] دونها.` },
            { lvl: 'سريع', t: R`**Write the word. (اكتب الكلمة)** (١) تلبس فيها الحذاء. (٢) فيها خمسة أصابع وتصافح بها. (٣) تفكّر بها وتلبس عليها القبعة. (٤) يُهضم فيها الطعام. (٥) عندك منها عشرة في يديك.`,
              done: R`خمس كلمات بالإنجليزية، بإملاء صحيح`,
              sol: R`~~~en
a foot || (١) قدم (وجمعها feet)
a hand || (٢) يد
a head || (٣) رأس
a stomach || (٤) معدة
fingers || (٥) أصابع
~~~

**إملاء [[stomach]]:** آخرها [[ch]] وتُنطق «ك»، مثل [[headache]].` },
            { lvl: 'تطبيق', t: R`**Rewrite the sentences with I have. (أعد كتابة الجمل بـ I have)** (١) [[My head hurts.]] (٢) [[My tooth hurts.]] (٣) [[My chest hurts.]] (٤) [[My left leg hurts.]] (٥) [[My stomach hurts.]]`,
              done: R`٥ جمل، وفي كل واحدة [[a]]`,
              sol: R`~~~en
I have a headache. || (١) عندي صداع. (له اسم جاهز)
I have a toothache. || (٢) عندي ألم في سنّي. (اسم جاهز)
I have a pain in my chest. || (٣) عندي ألم في صدري. (لا يوجد اسم بـ ache)
I have a pain in my left leg. || (٤) عندي ألم في ساقي اليسرى. (الصفة قبل leg)
I have a stomach ache. || (٥) عندي مغص. (كلمتان)
~~~

**لماذا ليس [[a chestache]]:** الـ [[ache]] تلتصق بكلمات معيّنة فقط. وإذا لم تكن متأكدًا، فإن [[a pain in my …]] تصلح مع أي جزء.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[I have headache.]] (٢) [[My foots hurt.]] (٣) [[Where hurts it?]] (٤) [[My back hurts me.]] (٥) [[I have a pain on the hand.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
I have a headache. || (١) عندي صداع. (تنقصها a)
My feet hurt. || (٢) قدماي تؤلمانني. (جمع foot هو feet)
Where does it hurt? || (٣) أين يؤلمك؟ (السؤال بـ does)
My back hurts. || (٤) ظهري يؤلمني. (دون me)
I have a pain in my hand. || (٥) عندي ألم في يدي. (in، والجسم له صاحب: my)
~~~` },
            { lvl: 'تطبيق', t: R`**Listen and do. (استمع ونفّذ)** دون أن تقرأ. شغّل كل سطر، ونفّذه بجسمك.`,
              done: R`٦ حركات صحيحة من المرة الأولى أو الثانية`,
              sol: R`~~~en
f: Open your mouth, please. || افتح فمك من فضلك.
f: Put your left hand on your head. || ضع يدك اليسرى على رأسك.
f: Show me your right foot. || أرني قدمك اليمنى.
f: Close your eyes. || أغمض عينيك.
f: Sit down and give me your arm. || اجلس وأعطني ذراعك.
f: Turn your head. || أدِر رأسك.
~~~

**إذا توقّفت عند سطر:** السبب غالبًا هو الاتجاه ([[left / right]])، لا جزء الجسم. أعد ذلك السطر وحده ٣ مرات.` },
            { lvl: 'تحدي', t: R`**Write a dialogue at the doctor's. (اكتب حوارًا عند الطبيب)** حوار من ١٠ أسطر على الأقل: يسأل الطبيب أين ومتى وما شدّة الألم، وعندك ألمان مختلفان، ومرة واحدة لا تعرف اسم الجزء فتشير إليه.`,
              done: R`١٠ أسطر، و ٣ أسئلة من الطبيب، و [[It hurts here]] مرة واحدة`,
              sol: R`**نسخة نموذجية:**

~~~en Doctor=m Mona=f
Doctor: Good afternoon, Mona. What's the problem? || مساء الخير يا منى. ما المشكلة؟
Mona: I have a bad headache. || عندي صداع شديد.
Doctor: When does it hurt? || متى يؤلمك؟
Mona: In the evening, after work. || في المساء، بعد العمل.
Doctor: Do your eyes hurt too? || هل تؤلمك عيناك أيضًا؟
Mona: Yes, they do. I use a computer every day. || نعم. أستخدم الحاسوب كل يوم.
Doctor: I see. Is there another problem? || فهمت. هل هناك مشكلة أخرى؟
Mona: Yes. It hurts here too. || نعم. يؤلمني هنا أيضًا.
Doctor: Here? That's your neck. Is it very bad? || هنا؟ هذه رقبتك. هل الألم شديد؟
Mona: No, not very bad. || لا، ليس شديدًا جدًا.
Doctor: OK. Sit here, please. || حسنًا. اجلسي هنا من فضلك.
~~~

**قيّم نفسك:**

- هل في حوارك ١٠ أسطر على الأقل، و ٣ أسئلة من الطبيب (أين، ومتى، وما الشدّة)؟
- هل وضعت [[a]] قبل [[headache]]؟
- هل جاءت [[hurt]] دون [[s]] مع [[eyes]] أو أي جمع؟
- هل في السؤال [[does it]]؟
- هل استعملت [[It hurts here]] عندما لم تعرف اسم الجزء؟` },
          ],
          ref: [
            { t: "Cambridge Grammar: Possession (my, your, his)", url: "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-possessive-my-mine-your-yours-etc" },
            { t: "Cambridge Grammar: Have", url: "https://dictionary.cambridge.org/grammar/british-grammar/have" },
            { t: "Functions and Notions A1 (Breakthrough): Health and body care، parts of the body", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          ],
        },
        {
          cmd: "I'd like to see a doctor",
          title: "تحجز موعدًا وتزور الطبيب",
          pre: ["ena1/My back hurts", "ena1/What time is it?", "ena1/Can I have a coffee, please?"],
          desc: R`تحجز موعدًا عند الطبيب بالهاتف أو في الاستقبال: [[I'd like to see a doctor, please]]، وتقول ما بك: [[I have a cold]] = عندي زكام، وتتمنّى الشفاء لغيرك: [[I hope you feel better soon]].`,
          teach: R`## الموقف

عندك حرارة وسعال، وأنت في بلد يتكلّم الإنجليزية. عليك أن تتصل بالعيادة، وتأخذ موعدًا، وتقول اسمك وما بك. وبعد ذلك يرسل إليك صديق يطمئنّ عليك.

## استمع: الحجز

~~~en Receptionist=f Tarek=m مكالمة مع العيادة
Receptionist: Good morning, River Street Clinic. || صباح الخير، عيادة شارع ريفر.
Tarek: Hello. I'd like to see a doctor, please. || أهلًا. أريد أن أزور طبيبًا من فضلك.
Receptionist: What's the problem? || ما المشكلة؟
Tarek: I feel very ill. I think it's the flu. || أشعر أنني مريض جدًا. أظن أنها الإنفلونزا.
Receptionist: OK. Can you come today at ten past four? || حسنًا. هل تستطيع أن تأتي اليوم في الرابعة وعشر دقائق؟
Tarek: Yes, I can. || نعم، أستطيع.
Receptionist: What's your name, please? || ما اسمك من فضلك؟
Tarek: Tarek Mansour. M-A-N-S-O-U-R. || طارق منصور. M-A-N-S-O-U-R.
Receptionist: Thank you. See you at ten past four. || شكرًا. نراك في الرابعة وعشر دقائق.
~~~

## استمع: أتمنّى لك الشفاء

~~~en Sara=f Ben=m رسالة صوتية ورد
Sara: Hi Ben. You aren't at work today. Are you OK? || أهلًا يا بن. لست في العمل اليوم. هل أنت بخير؟
Ben: Hi Sara. No, I'm sick. I have a bad cold. || أهلًا يا سارة. لا، أنا مريض. عندي زكام شديد.
Sara: Oh, I'm sorry to hear that. Is it the flu? || يؤسفني سماع ذلك. هل هي الإنفلونزا؟
Ben: I hope not! || أتمنّى ألّا تكون!
Sara: Get well soon! I hope you feel better tomorrow. || أتمنّى لك الشفاء العاجل! وأتمنّى أن تكون أفضل غدًا.
Ben: Thanks. I hope so too. || شكرًا. وأنا أتمنّى ذلك أيضًا.
~~~

~~~order Put the words in order. (رتّب الكلمات)
What's / the / problem? || ما المشكلة؟
I'd / like / to / see / a / doctor. || أريد أن أزور طبيبًا.
I / have / a / bad / cold. || عندي زكام شديد.
~~~

## الكلمات

~~~words من وأين
a doctor, doctors | طبيب، طبيبة | She's a very good doctor. | إنها طبيبة ماهرة جدًا.
a dentist, dentists | طبيب أسنان | I go to the dentist once a year. | أذهب إلى طبيب الأسنان مرة في السنة.
a nurse, nurses | ممرّض، ممرّضة | The nurse is very kind. | الممرّضة طيبة جدًا.
a clinic, clinics | عيادة | The clinic opens at nine. | تفتح العيادة في التاسعة.
a hospital, hospitals | مستشفى | My aunt works in a hospital. | تعمل خالتي في مستشفى.
~~~

~~~words المرض
ill | مريض | He's ill today. | إنه مريض اليوم.
sick | مريض، وأيضًا: يشعر بالغثيان | My little brother is sick. | أخي الصغير مريض.
unwell | متوعّك (أكثر أدبًا، وفي الرسائل) | m: I'm unwell, so I can't come. | أنا متوعّك، لذلك لا أستطيع الحضور.
a cold, colds | زكام، برد (المرض) | I have a cold. | أنا مصابة بالزكام.
flu | إنفلونزا | She's at home with flu. | إنها في البيت مصابة بالإنفلونزا.
blood | دم | There's some blood on your finger. | يوجد قليل من الدم على إصبعك.
~~~

~~~words عند الطبيب
health | صحة | Walking is good for your health. | المشي مفيد لصحتك.
see | يرى، وأيضًا: يزور (الطبيب) | m: I need to see a doctor. | أحتاج إلى زيارة طبيب.
~~~

## القاعدة ١: see a doctor

«أذهب إلى الطبيب ليفحصني» = [[see a doctor]]. و [[see]] هنا ليست الرؤية بالعين: معناها أن تجلس معه ويفحصك.

~~~en
I'd like to see a doctor, please. || أريد أن أزور طبيبًا من فضلك.
You need to see a dentist. || تحتاج أن تذهب إلى طبيب أسنان.
Can I see a nurse today? || هل يمكن أن تفحصني ممرّضة اليوم؟
The doctor can see you now. || يستطيع الطبيب أن يستقبلك الآن.
~~~

[[I'd like to]] + فعل: مثل [[I'd like a coffee]] في المقهى، لكن بعدها [[to see]]. وهذه أهدأ طريقة تطلب بها أي شيء.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'd like ___ a doctor, please. || أريد أن أزور طبيبًا من فضلك.
- to see *
- see
- seeing
> بعد [[I'd like]] يأتي [[to]] + الفعل.
? The dentist can ___ you now. || طبيب الأسنان يستطيع أن يفحصك الآن.
- see *
- to see
- sees
> بعد [[can]] يأتي الفعل كما هو، دون [[to]] ودون [[s]].
~~~

## القاعدة ٢: الموعد

| تقول | المعنى |
|---|---|
| [[I'd like an appointment, please.]] | أريد موعدًا من فضلك |
| [[I have an appointment at three.]] | عندي موعد في الساعة الثالثة |
| [[Is there an appointment today?]] | هل يوجد موعد اليوم؟ |
| [[Can I change my appointment?]] | هل يمكنني أن أغيّر موعدي؟ |

[[an appointment]] موعد **رسمي**: طبيب، أو بنك، أو عمل. ومع أصدقائك لا تقول [[appointment]]، بل [[I'm meeting a friend]]. أما [[date]] فهي إمّا تاريخ وإمّا موعد غرامي، فلا تقل [[I have a date with my doctor]]!

~~~en
m: Hello, I have an appointment with Doctor Reid. || أهلًا، عندي موعد مع الدكتور ريد.
Is there an appointment on Monday morning? || هل يوجد موعد صباح الاثنين؟
Can you come at half past two? || هل تستطيع أن تأتي في الثانية والنصف؟
Sorry, I can't. Is there another time? || آسف، لا أستطيع. هل يوجد وقت آخر؟
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I have ___ appointment at three. || عندي موعد في الساعة الثالثة.
- an *
- a
- some
> [[appointment]] تبدأ بصوت متحرّك، فقبلها [[an]].
? I have an appointment ___ Doctor Clark. || عندي موعد ___ الدكتور كلارك.
- with *
- to
- in
> الموعد يكون **مع** شخص: [[with]].
? I have ___ with the dentist at five. || عندي موعد مع طبيب الأسنان في الخامسة.
- an appointment *
- a date
- a time
> موعد الطبيب [[appointment]]. و [[a date]] موعد غرامي.
~~~

## القاعدة ٣: ill و sick و unwell، وعندي زكام

| | تقول | الفرق |
|---|---|---|
| [[ill]] | [[I'm ill.]] | العادية في بريطانيا |
| [[sick]] | [[I'm sick.]] | العادية في أمريكا، وقبل اسم: [[a sick child]] |
| [[unwell]] | [[I'm unwell.]] | أكثر رسمية: رسالة إلى المدير |

هذه **صفات**، فمعها [[be]] أو [[feel]]: [[I'm ill]] أو [[I feel ill]]. أما الأمراض فهي **أسماء**، فمعها [[have]]:

~~~en
I have a cold. || عندي زكام.
She has the flu. || عندها إنفلونزا.
I have a temperature. || عندي حرارة.
He has a bad cough. || عنده سعال شديد.
~~~

الفخ الكبير: [[I'm cold]] أشعر بالبرد (أحتاج إلى سترة)، و [[I have a cold]] عندي زكام (أحتاج إلى راحة).

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I ___ a bad cold. || عندي زكام شديد.
- have *
- am
- feel
> الزكام اسم، فمعه [[have]].
? Close the window, please! I'm ___. || أغلق النافذة من فضلك! ___
- cold *
- a cold
- flu
> [[I'm cold]] = أشعر بالبرد. و [[a cold]] مرض يأتي مع [[have]].
? My sister ___ ill today. || أختي مريضة اليوم.
- is *
- has
- have
> [[ill]] صفة، فمعها [[be]].
~~~

## القاعدة ٤: feel

| السؤال | الرد |
|---|---|
| [[How do you feel?]] | [[I feel ill. / I don't feel well.]] |
| [[Do you feel better today?]] | [[Yes, much better, thanks.]] |

[[I don't feel well]] = لست على ما يرام، وتصلح في كل مكان: في العمل، وفي الطائرة، وفي الدرس. و [[better]] هنا «أفضل» من المرض، وهي [[better]] نفسها التي في المقارنة.

~~~fill Complete the sentences. (أكمل الجمل)
I don't [feel] well today. || لست على ما يرام اليوم.
How do you [feel] now? || كيف تشعر الآن؟
[Do] you feel better now? || هل تشعر بتحسّن الآن؟
~~~

## القاعدة ٥: hope = أتمنى

| تقول | المعنى |
|---|---|
| [[I hope you feel better soon.]] | أتمنّى أن تتحسّن قريبًا |
| [[I hope it isn't the flu.]] | أتمنّى ألّا تكون إنفلونزا |
| [[I hope so.]] | أتمنّى ذلك (نعم) |
| [[I hope not.]] | أتمنّى ألّا يكون (لا) |
| [[Get well soon!]] | أتمنّى لك الشفاء العاجل |

بعد [[I hope]] جملة كاملة عادية. و [[so]] و [[not]] تلخّصان الجملة السابقة كلها: [[Is it the flu? I hope not]].

~~~en
I hope you're well. || أتمنّى أن تكون بخير.
I hope the doctor is free today. || أتمنّى أن يكون الطبيب متاحًا اليوم.
Is the clinic open? I hope so! || هل العيادة مفتوحة؟ أتمنّى ذلك!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Is it the flu? B: I hope ___. || أ: هل هي الإنفلونزا؟ ب: أتمنّى ألّا تكون.
- not *
- no
- don't
> الجواب المنفي المختصر بعد [[hope]] هو [[not]].
? A: Is the dentist free today? B: I hope ___. || أ: هل طبيب الأسنان متاح اليوم؟ ب: أتمنّى ذلك.
- so *
- yes
- it
> الجواب المثبت المختصر بعد [[hope]] هو [[so]].
? I hope you ___ better tomorrow. || أتمنّى أن تكون أفضل غدًا.
- feel *
- to feel
- feeling
> بعد [[I hope]] جملة كاملة: [[you feel]].
~~~

## القاعدة ٦: في المكان

| تقول | المعنى |
|---|---|
| [[at the doctor's]] | عند الطبيب (في العيادة) |
| [[at the dentist's]] | عند طبيب الأسنان |
| [[in hospital]] | في المستشفى مريضًا |
| [[in the hospital]] | داخل المبنى (يزور أو يعمل) |

في [[the doctor's]] الـ [[s]] للملكية، والباقي محذوف: [[the doctor's (clinic)]]. والأمريكيون يقولون [[in the hospital]] في الحالتين.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My son is ___ the dentist's now. || ابني ___ طبيب الأسنان الآن.
- at *
- in
- on
> [[at the dentist's]] = في عيادة طبيب الأسنان.
? My grandfather is very ill. He's ___ hospital. || جدّي مريض جدًا. إنه ___ المستشفى.
- in *
- at
- on
> المريض الراقد في المستشفى: [[in hospital]] دون [[the]].
~~~

## مقارنة بالعربية

- «عندي موعد **عند** الطبيب» = [[with]]: [[an appointment with the doctor]].
- «سلامتك» ليس لها ترجمة واحدة: [[I'm sorry to hear that]] أولًا، ثم [[Get well soon]].
- وعبارات مثل «ألف سلامة» و «شفاك الله» تقابلها [[I hope you feel better soon]].
- «عندي حرارة» = [[I have a temperature]]. حرفيًا «عندي درجة حرارة»، لكن معناها حرارة مرتفعة.
- «أنا تعبان» في العامية تعني المرض أو الإرهاق. أما في الإنجليزية فهما كلمتان: [[I'm ill]] للمرض، و [[I'm tired]] للإرهاق. خطأ قد يضيّع عليك إجازة مرضية!

## النطق

- **[[doctor]]** /ˈdɒktə/ «دوكتَ»: الـ r الأخيرة لا تُنطق.
- **[[ill]]** /ɪl/ قصيرة مثل [[big]]، لا «إيل».
- **[[clinic]]** /ˈklɪnɪk/ النبر على المقطع الأول، وكذلك **[[hospital]]** /ˈhɒspɪtəl/: «هوسبِتل» لا «هوسبيتال».
- **[[appointment]]** /əˈpɔɪntmənt/ «أَبوينتمِنت» بـ p.
- **[[blood]]** /blʌd/ «بلَد»: الـ [[oo]] هنا تُنطق «أَ».
- **[[cough]]** /kɒf/ «كوف»: الـ [[gh]] تُنطق «ف».
- **[[nurse]]** /nɜːs/ بنفس حركة [[hurt]].

## قلها بصوتك

~~~speak
I'd like to see a doctor, please. || أريد أن أزور طبيبًا من فضلك.
I have an appointment at three. || عندي موعد في الساعة الثالثة.
I don't feel well. || لست على ما يرام.
I have a bad cold. || عندي زكام شديد.
I hope you feel better soon. || أتمنّى أن تتحسّن قريبًا.
~~~

## إملاء

~~~dictate
m: I feel ill today.
f: Can you come at half past two?
She works in a big hospital.
I hope it isn't the flu.
f: The dentist can see you now.
~~~

## استمع وأجب

~~~hear
f: Can you come on Tuesday at quarter past nine? || هل تستطيع أن تأتي يوم الثلاثاء في التاسعة والربع؟
m: Sorry, I work in the morning. || آسف، أعمل في الصباح.
f: OK. Is ten to five good for you? || حسنًا. هل الخامسة إلا عشر دقائق مناسبة لك؟
m: Yes, that's perfect. || نعم، هذا ممتاز.
? What time is his appointment? || في أيّ ساعة موعده؟
- 9:15
- 5:10
- 4:50 *

m: Are you cold? || هل تشعرين بالبرد؟
f: No, I have a cold. || لا، عندي زكام.
? What does she need? || ماذا تحتاج؟
- She needs a coat. || تحتاج إلى معطف.
- She needs to sleep. * || تحتاج أن تنام.
- She needs some ice. || تحتاج إلى قليل من الثلج.

f: Is your father in hospital? || هل أبوك في المستشفى؟
? Choose the answer. || اختر الرد.
- Yes, it's very big. || نعم، إنه كبير جدًا.
- Yes, he's very ill. * || نعم، إنه مريض جدًا.
- Yes, I have. || نعم، عندي.
~~~

## من الحياة الحقيقية

~~~yt IoSLM2s3i0Q The Vocabulary Show: At the doctor's (BBC Learning English)
- **قبل التشغيل:** اكتب ٨ كلمات من هذين الدرسين لها علاقة بالطبيب.
- **أثناء المشاهدة:** في الفيديو ٢٦ كلمة وتعبيرًا في ١٠ دقائق، وأغلبها أعلى من مستواك. ضع علامة على ما تعرفه فقط، واكتب ٣ كلمات جديدة.
- **بعد المشاهدة:** اصنع جملة بكل كلمة من الثلاث.
~~~`,
          deep: {
            why: R`في الحجز كل ما تعلّمته: الاسم بالحروف، والموعد، والساعة، والطلب بأدب. و «الخدمات الطبية» موضوع مكتوب في منهج Pearson و LanguageCert. و [[I hope]] وظيفة مطلوبة وحدها: [[expressing hope]].`,
            how: R`أي مكالمة حجز ٤ خطوات: (١) الطلب: [[I'd like to see a doctor]]. (٢) المشكلة في جملة. (٣) الموعد، وتكرّره بصوتك: [[Ten past four. Thank you]]. (٤) الاسم بالحروف. جهّزها على ورقة قبل أن تطلب الرقم.`,
            when: R`[[I'm ill]] للجميع. [[I'm unwell]] للمدير والمدرسة. [[I have a cold]] عندما تريد أن تحدّد. و [[I hope]] لشيء ممكن فعلًا؛ أما التمنّي المستحيل («ليتني أطير») فله كلمة أخرى ليست في A1.`,
            mistakes: R`- [[I want see a doctor]]: [[I'd like to see a doctor]].
- [[I have cold]]: [[I have a cold]] (المرض)، أو [[I'm cold]] (أشعر بالبرد).
- [[I have ill]]: [[I'm ill]].
- [[I have a date with the doctor]]: [[an appointment]].
- [[I hope you to feel better]]: [[I hope you feel better]].
- [[I hope no]]: [[I hope not]].
- [[I feel me bad]]: [[I don't feel well]].
- [[He's in the doctor]]: [[He's at the doctor's]].`
          },
          try: R`مثّل المكالمة وحدك بصوتين: موظّفة الاستقبال وأنت. غيّر المشكلة والموعد في كل مرة، ٣ مرات، ولا تنسَ أن تكرّر الموعد في النهاية.`,
          practice: [
            { lvl: 'سريع', t: R`**Complete with am or have. (أكمل بـ am أو have)** (١) [[I … ill.]] (٢) [[I … a cold.]] (٣) [[I … cold. Close the window!]] (٤) [[I … an appointment at six.]] (٥) [[I … unwell today.]] (٦) [[I … a temperature.]]`,
              done: R`الست صحيحة`,
              sol: R`~~~en
I am ill. || (١) أنا مريض. (صفة)
I have a cold. || (٢) عندي زكام. (اسم مرض)
I am cold. Close the window! || (٣) أشعر بالبرد. أغلق النافذة! (صفة)
I have an appointment at six. || (٤) عندي موعد في الساعة السادسة. (اسم)
I am unwell today. || (٥) أنا متوعّك اليوم. (صفة)
I have a temperature. || (٦) عندي حرارة. (اسم)
~~~

**الاختبار:** اسم المرض أو الموعد قبله [[a]] أو [[an]]، فمعه [[have]]، والصفة دونهما، فمعها [[am]]. أما المهنة فمعها [[am]] مع أنها اسم: [[I am a nurse]].` },
            { lvl: 'سريع', t: R`**Write the word. (اكتب الكلمة)** (١) أسنانك تؤلمك. إلى من تذهب؟ (٢) تساعد الطبيب في المستشفى. (٣) مكان صغير فيه طبيب أو اثنان. (٤) مكان كبير فيه أسرّة وأطباء كثيرون.`,
              done: R`٤ كلمات بالإنجليزية`,
              sol: R`~~~en
the dentist || (١) طبيب الأسنان
a nurse || (٢) ممرّضة (وللرجل الكلمة نفسها)
a clinic || (٣) عيادة
a hospital || (٤) مستشفى
~~~` },
            { lvl: 'تطبيق', t: R`**Put the conversation in order. (رتّب الحوار)** الموظّفة تعرض الموعد أولًا، ثم تسأل عن الاسم. (أ) [[Yes, ten past three is perfect.]] (ب) [[Good morning, Park Clinic.]] (ج) [[It's Dina Saleh.]] (د) [[Can you come at ten past three?]] (هـ) [[Hello. I'd like an appointment, please.]] (و) [[What's your name, please?]]`,
              done: R`٦ أسطر بترتيب منطقي`,
              sol: R`~~~en Clinic=f Dina=f
Clinic: Good morning, Park Clinic. || (ب) صباح الخير، عيادة بارك.
Dina: Hello. I'd like an appointment, please. || (هـ) أهلًا. أريد موعدًا من فضلك.
Clinic: Can you come at ten past three? || (د) هل تستطيعين أن تأتي في الثالثة وعشر دقائق؟
Dina: Yes, ten past three is perfect. || (أ) نعم، الثالثة وعشر دقائق مناسبة جدًا.
Clinic: What's your name, please? || (و) ما اسمك من فضلك؟
Dina: It's Dina Saleh. || (ج) دينا صالح.
~~~

**الإجابة:** ب، هـ، د، أ، و، ج. **لماذا:** بعد كل سؤال يأتي ردّه: (د) ثم (أ)، و (و) ثم (ج). والموعد قبل الاسم كما تقول التعليمات. وفي عيادة حقيقية قد يُسأل عن الاسم أولًا، وهذا صحيح أيضًا في الحياة.` },
            { lvl: 'تطبيق', t: R`**Complete the replies. (أكمل الردود)** (١) [[Is it the flu?]] ← [[I hope …]] (لا تريد ذلك) (٢) [[Is the doctor free today?]] ← [[I hope …]] (تريد ذلك) (٣) صديقك مريض: [[I hope you … better soon.]] (٤) خالتك في المستشفى، وتكتب لابن خالتك: [[I'm sorry to hear that. I hope she's … soon.]] (كلمة واحدة: تعود إلى بيتها)`,
              done: R`٤ ردود صحيحة`,
              sol: R`~~~en
I hope not. || (١) أتمنّى ألّا تكون. (لا I hope no)
I hope so. || (٢) أتمنّى ذلك. (لا I hope yes)
I hope you feel better soon. || (٣) أتمنّى أن تتحسّن قريبًا. (hope + جملة)
I'm sorry to hear that. I hope she's home soon. || (٤) آسف لسماع ذلك. أتمنّى أن تعود إلى البيت قريبًا.
~~~

**الإجابات:** (١) [[not]] (٢) [[so]] (٣) [[feel]]، وتصح [[get]] أيضًا (٤) [[home]]. **لماذا:** بعد [[hope]] يلخّص [[so]] الجواب المثبت و [[not]] المنفي، ولا نقول [[yes]] ولا [[no]].` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[I want to see to a doctor.]] (٢) [[I have a date at the dentist at five.]] (٣) [[She is in the doctor.]] (٤) [[I'm not feel well.]] (٥) [[He has flu and he has ill.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
I'd like to see a doctor. || (١) أريد أن أزور طبيبًا. (لا to بعد see، و I want to see a doctor صحيحة لكنها أقلّ لطفًا)
I have an appointment at the dentist's at five. || (٢) عندي موعد عند طبيب الأسنان في الخامسة. (date موعد غرامي)
She's at the doctor's. || (٣) هي عند الطبيب. (at، لا in)
I don't feel well. || (٤) لست على ما يرام. (feel فعل، فنفيه بـ don't)
He has flu and he is ill. || (٥) عنده إنفلونزا وهو مريض. (ill صفة)
~~~

**[[flu]] بـ [[the]] أو دونها:** كلاهما صحيح. الخطأ هو [[a flu]].` },
            { lvl: 'تحدي', t: R`**Write two messages. (اكتب رسالتين)** كل رسالة من ٢٠ إلى ٣٠ كلمة: (١) إلى المدير: أنت مريض، ولن تأتي اليوم، وعندك موعد عند الطبيب. (٢) إلى زميلتك المريضة: تتمنّى لها الشفاء وتعرض المساعدة.`,
              done: R`كل رسالة بين ٢٠ و ٣٠ كلمة، وفيهما [[unwell]] و [[I hope]]`,
              sol: R`**(١) إلى المدير (٢٧ كلمة):**

~~~en
m: Dear Ms Clark, || عزيزتي السيدة كلارك،
m: I'm sorry, but I'm unwell and I can't come to work today. I have an appointment with the doctor at eleven. || أعتذر، لكنني متوعّك ولا أستطيع الحضور إلى العمل اليوم. عندي موعد مع الطبيب في الحادية عشرة.
m: Thank you. Youssef || شكرًا. يوسف
~~~

**(٢) إلى الزميلة (٢٦ كلمة):**

~~~en
f: Hi Anna, || أهلًا يا آنا،
f: I'm sorry to hear you're ill. Do you need anything from the shops? I can come at six. I hope you feel better soon! || آسفة لسماع أنك مريضة. هل تحتاجين شيئًا من المحلات؟ أستطيع أن آتي في السادسة. أتمنّى أن تتحسّني قريبًا!
~~~

**الفرق بينهما:** الأولى فيها [[Dear]] و [[unwell]] وسبب وموعد. والثانية فيها [[Hi]] وسؤال وتمنٍّ. ولا تفاصيل عن المرض في رسالة المدير: لا أحد يحتاج إليها.

**قيّم نفسك:**

- هل عددت الكلمات (من ٢٠ إلى ٣٠ في كل رسالة)؟
- رسالة المدير: [[Dear]]، و [[unwell]]، وأنك لن تأتي، والموعد؟
- رسالة الزميلة: [[Hi]]، و [[I'm sorry to hear …]]، وعرض مساعدة، و [[I hope you feel better soon]]؟
- هل جاء بعد [[hope]] جملة كاملة دون [[to]]؟` },
          ],
          ref: [
            { t: "Cambridge Grammar: Hope", url: "https://dictionary.cambridge.org/grammar/british-grammar/hope" },
            { t: "Cambridge Grammar: Sick, ill", url: "https://dictionary.cambridge.org/grammar/british-grammar/sick" },
            { t: "Functions and Notions A1 (Breakthrough): expressing hope، و medical services", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          ],
        },
        {
          cmd: "Take one tablet twice a day",
          title: "الصيدلية والدواء والنصيحة",
          pre: ["ena1/I'd like to see a doctor", "ena1/Open your book, please", "ena1/Do you work on Fridays?"],
          desc: R`تدخل صيدلية وتطلب شيئًا للصداع، وتفهم المكتوب على العلبة: [[Take one tablet twice a day]] = قرص مرتين في اليوم. وتنصح غيرك وتأخذ النصيحة: [[You should rest]] و [[You shouldn't work today]].`,
          teach: R`## الموقف

في يدك علبة دواء، وعليها ٣ أسطر بالإنجليزية. هذا شيء لا يصحّ فيه التخمين: يجب أن تعرف كم قرصًا، وكم مرة، وهل تأخذه قبل الأكل أم بعده. والصيدلي أمامك، فتستطيع أن تسأله.

## استمع: في الصيدلية

~~~en Chemist=f Omar=m
Chemist: Hello. Can I help you? || أهلًا. هل يمكنني مساعدتك؟
Omar: Yes, please. I have a cough and a cold. || نعم من فضلك. عندي سعال وزكام.
Chemist: Do you have a temperature? || هل عندك حرارة؟
Omar: No, I don't. || لا.
Chemist: OK. This medicine is good for a cough. || حسنًا. هذا الدواء جيد للسعال.
Omar: How often should I take it? || كم مرة ينبغي أن آخذه؟
Chemist: Take one tablet twice a day, after food. || خذ قرصًا مرتين في اليوم، بعد الأكل.
Omar: One tablet, twice a day. Thank you. || قرص واحد، مرتين في اليوم. شكرًا.
Chemist: And you should drink a lot of water. || وينبغي أن تشرب الكثير من الماء.
~~~

## استمع: نصيحة من صديقتك

~~~en Lucy=f Hassan=m في الكلية
Lucy: You don't look well, Hassan. || لا تبدو بخير يا حسن.
Hassan: I have a bad headache, and I have an exam tomorrow. || عندي صداع شديد، وعندي امتحان غدًا.
Lucy: You shouldn't study now. You should go to bed. || لا ينبغي أن تدرس الآن. ينبغي أن تنام.
Hassan: Should I take a tablet? || هل آخذ قرصًا؟
Lucy: Ask the chemist. He can give you good advice. || اسأل الصيدلي. يستطيع أن ينصحك نصيحة جيدة.
~~~

~~~order Put the words in order. (رتّب الكلمات)
How / often / should / I / take / it? || كم مرة ينبغي أن آخذه؟
You / should / go / to / bed. || ينبغي أن تنام.
Can / I / help / you? || هل يمكنني مساعدتك؟
~~~

## الكلمات

~~~words الصيدلية
medicine | دواء | This medicine is for children. | هذا الدواء للأطفال.
a tablet, tablets | قرص، حبة دواء | There are twelve tablets in the box. | يوجد اثنا عشر قرصًا في العلبة.
a chemist, chemists | صيدلي، والصيدلية نفسها | The chemist is next to the bank. | الصيدلية بجانب البنك.
~~~

~~~words النصيحة والعدد
should | ينبغي، من الأفضل أن | You should see a doctor. | ينبغي أن تزور طبيبًا.
advice | نصيحة، نصائح | Can you give me some advice? | هل يمكنك أن تنصحني؟
twice | مرتين | I clean my teeth twice a day. | أنظّف أسناني مرتين في اليوم.
~~~

## القاعدة ١: كم مرة

| بالعربية | بالإنجليزية |
|---|---|
| مرة في اليوم | [[once a day]] |
| مرتين في اليوم | [[twice a day]] |
| ثلاث مرات في اليوم | [[three times a day]] |
| أربع مرات في الأسبوع | [[four times a week]] |
| كل ست ساعات | [[every six hours]] |

[[once]] و [[twice]] لكل منهما كلمة خاصة. ومن ثلاثة فما فوق: رقم + [[times]]. و «**في** اليوم» = [[a day]]، دون [[in]].

~~~en
I go to the gym twice a week. || أذهب إلى الصالة الرياضية مرتين في الأسبوع.
Take it three times a day. || خذه ثلاث مرات في اليوم.
She sees the dentist once a year. || تزور طبيب الأسنان مرة في السنة.
How often do I take it? Every eight hours. || كم مرة آخذه؟ كل ثماني ساعات.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
I see the dentist (1) [once] a year. || أزور طبيب الأسنان مرة في السنة.
We go to the gym (2) [twice] a week. || نذهب إلى الصالة الرياضية مرتين في الأسبوع.
Take one tablet (3) [three times/3 times] a day. || خذ قرصًا ثلاث مرات في اليوم.
Take it twice [a/per/each/every] day, after food. || خذه مرتين في اليوم، بعد الأكل.
~~~

## القاعدة ٢: تقرأ العلبة

الكلام على العلب **أوامر**: الفعل في البداية، ولا يوجد [[you]]. وهذا ما تعلّمته في أوامر الفصل.

| على العلبة | المعنى |
|---|---|
| [[Take one tablet twice a day.]] | خذ قرصًا واحدًا مرتين في اليوم |
| [[Take after food.]] | يؤخذ بعد الأكل |
| [[Take before bed.]] | يؤخذ قبل النوم |
| [[Take with water.]] | يؤخذ مع الماء |
| [[Do not take more than eight tablets a day.]] | لا تتجاوز ٨ أقراص في اليوم |
| [[Do not drive.]] | لا تقُد السيارة |
| [[Keep away from children.]] | يُحفظ بعيدًا عن الأطفال |

على العلب يكتبون [[Do not]] كاملة، لا [[Don't]]، حتى لا يفوتها أحد. وتُحذف [[it]]: [[Take after food]] = [[Take it after food]]. هذا شكل اللافتات والتعليمات، لا شكل الكلام.

**إذا لم يكن سطر واحد واضحًا، فلا تخمّن:** [[Sorry, how many tablets?]] أو [[Can you explain this, please?]] هذا ليس ضعفًا في اللغة، بل هو السلامة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? On the box: "___ drive." || على العلبة: لا تقُد السيارة.
- Do not *
- Not
- No
> النهي على العلب بـ [[Do not]] كاملة.
? Which sentence is from a medicine box? || أيّ جملة مكتوبة على علبة دواء؟
- Take with water. *
- Takes with water.
- Please you take with water.
> التعليمات أمر قصير: الفعل في أصله أولًا، دون [[s]] ودون [[you]] ودون [[please]].
~~~

## القاعدة ٣: take الدواء

«آخذ الدواء» = [[take]]. لا [[eat]] ولا [[drink]]، حتى لو كان الدواء سائلًا.

~~~en
I take this medicine every morning. || آخذ هذا الدواء كل صباح.
Do I take it before or after food? || هل آخذه قبل الأكل أم بعده؟
~~~

[[medicine]] لا تُعَدّ في الاستعمال العادي: [[some medicine]]. وما يُعَدّ هو [[a tablet]]. و [[medicine for a cough]] = دواء للسعال: [[for]] + المرض.

~~~fill Complete the sentences. (أكمل الجمل)
My father (take) [takes] a tablet every evening. || يأخذ أبي قرصًا كل مساء.
Is this medicine [for] a headache? || هل هذا الدواء للصداع؟
~~~

## القاعدة ٤: should و shouldn't

[[should]] للنصيحة: «ينبغي»، «من الأفضل». وهي أخفّ من [[must]]: ليست أمرًا، والقرار لك.

| | الشكل |
|---|---|
| تنصح | [[You should drink water.]] |
| تنصح بعدم الفعل | [[You shouldn't work today.]] |
| تسأل | [[Should I see a doctor?]] |
| الرد | [[Yes, you should. / No, you shouldn't.]] |

- شكل واحد مع الجميع: [[He should go]]، لا [[He shoulds]].
- بعدها الفعل **كما هو**، دون [[to]]: [[You should rest]].
- في السؤال تتقدّم إلى البداية، دون [[do]].

~~~en
He should go to bed early. || ينبغي أن ينام مبكرًا.
You shouldn't drink coffee at night. || لا ينبغي أن تشرب القهوة في الليل.
What should I do? || ماذا ينبغي أن أفعل؟
Should we call the doctor? || هل ينبغي أن نتصل بالطبيب؟
~~~

**مقارنة سريعة:** [[You must stop here]] قانون، و [[You should stop here]] نصيحة. و [[Why don't you …?]] نصيحة من صديق: [[Why don't you see a doctor?]] = لماذا لا تذهب إلى الطبيب؟ احفظها قالبًا.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? You should ___ today. || ينبغي أن ترتاح اليوم.
- rest *
- to rest
- rests
> بعد [[should]] الفعل كما هو، دون [[to]] ودون [[s]].
? My brother ___ go to bed early. || ينبغي أن ينام أخي مبكرًا.
- should *
- shoulds
- should to
> [[should]] شكل واحد مع الجميع.
? ___ I take it with food? || هل آخذه مع الأكل؟
- Should *
- Does
- Am
> السؤال يبدأ بـ [[should]] نفسها، دون [[do]].
? A: Should I call the doctor? B: Yes, you ___. || أ: هل ينبغي أن أتصل بالطبيب؟ ب: نعم، ينبغي ذلك.
- should *
- do
- are
> الرد القصير بالكلمة التي في السؤال: [[Yes, you should]].
~~~

## القاعدة ٥: advice لا تُعَدّ

| خطأ | صحيح |
|---|---|
| [[an advice]] | [[some advice]] |
| [[two advices]] | [[two pieces of advice]] |
| [[He adviced me]] | [[He gives me good advice]] |

الاسم [[advice]] بحرف [[c]] وآخره «س»، والفعل [[advise]] بحرف [[s]] وآخره «ز». وفي A1 يكفيك الاسم مع [[give]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Can you give me some ___? || هل يمكنك أن تنصحني؟
- advice *
- advices
- advise
> [[advice]] اسم لا يُعَدّ، فلا [[s]]. و [[advise]] فعل.
? The chemist gives me ___ advice. || الصيدلي ينصحني.
- some *
- an
- two
> [[advice]] لا تُعَدّ، فلا [[an]] ولا رقم: [[some advice]].
~~~

## القاعدة ٦: تطلب من الصيدلي

~~~en
m: Do you have anything for a headache? || هل عندكم شيء للصداع؟
f: I'd like something for my son's cough, please. || أريد شيئًا لسعال ابني من فضلك.
Can I take this with my other medicine? || هل يمكنني أن آخذ هذا مع دوائي الآخر؟
Is it OK for children? || هل يصلح للأطفال؟
Do I need to see a doctor? || هل أحتاج أن أذهب إلى الطبيب؟
~~~

الصيدلية في بريطانيا اسمها [[chemist]] أو [[pharmacy]]، وفي أمريكا [[pharmacy]] أو [[drugstore]]. وما ستراه على اللافتة غالبًا هو [[Pharmacy]].

~~~order Put the words in order. (رتّب الكلمات)
Do / you / have / anything / for / a / headache? || هل عندكم شيء للصداع؟
Is / it / OK / for / children? || هل يصلح للأطفال؟
~~~

## مقارنة بالعربية

- «**في** اليوم» ← [[a day]]. [[twice in the day]] مفهومة، لكن لا أحد يقولها.
- «**يجب** أن تذهب إلى الطبيب» بين الأصدقاء غالبًا نصيحة، فترجمتها [[You should]]، لا [[You must]]: هذه تبدو أمرًا.
- «نصيحة» تُعَدّ في العربية (نصيحة، نصيحتان)، و [[advice]] في الإنجليزية لا تُعَدّ.
- «أشرب الدواء» كما يُقال في العامية ← [[I take the medicine]]، لا [[drink]].
- «ينبغي **أن** تنام» ← [[You should sleep]]: دون «أن» ودون [[to]].

## النطق

- **[[should]]** /ʃʊd/ «شُد»: الـ [[l]] لا تُنطق. ومثلها [[would]] و [[could]].
- **[[shouldn't]]** /ˈʃʊdənt/ «شُدَنت». الـ [[t]] خفيفة، لكن «دَن» يجب أن تُسمع: هي كل الفرق بين «افعل» و «لا تفعل».
- **[[medicine]]** /ˈmedsən/ «مِدسِن»: الـ [[i]] الأولى تختفي عند أغلب الناس.
- **[[chemist]]** /ˈkemɪst/ «كِمِست»: الـ [[ch]] هنا «ك»، وهي الكلمة الثالثة بعد [[ache]] و [[stomach]].
- **[[tablet]]** /ˈtæblət/ النبر على المقطع الأول.
- **[[twice]]** /twaɪs/ آخرها «س»، لا «ز».
- **[[advice]]** /ədˈvaɪs/ النبر على المقطع الأخير، وفيها v بالأسنان والشفة.

## قلها بصوتك

~~~speak
Take one tablet twice a day. || خذ قرصًا مرتين في اليوم.
How often should I take it? || كم مرة ينبغي أن آخذه؟
You should see a doctor. || ينبغي أن تذهب إلى الطبيب.
You shouldn't work today. || لا ينبغي أن تعمل اليوم.
Do you have anything for a cough? || هل عندكم شيء للسعال؟
~~~

## إملاء

~~~dictate
Take two tablets after breakfast.
f: You should drink more water.
He shouldn't drive today.
m: Is this medicine for children?
I need some good advice.
~~~

## استمع وأجب

~~~hear
f: Take two tablets three times a day, before food. || خذ قرصين ثلاث مرات في اليوم، قبل الأكل.
? How many tablets is that in one day? || كم قرصًا في اليوم إذن؟
- 2
- 3
- 6 *

m: This one is for adults. For your daughter, take the small bottle. || هذا للكبار. لابنتك، خذي الزجاجة الصغيرة.
? Which medicine is for the girl? || أيّ دواء للبنت؟
- the tablets || الأقراص
- the small bottle * || الزجاجة الصغيرة
- the big box || العلبة الكبيرة

f: I have a toothache. What should I do? || عندي ألم في أسناني. ماذا ينبغي أن أفعل؟
? Choose the answer. || اختر الرد.
- Yes, you should. || نعم، ينبغي ذلك.
- You should see a dentist. * || ينبغي أن تذهبي إلى طبيب أسنان.
- I should go to the bank. || ينبغي أن أذهب إلى البنك.
~~~

## اقرأ العلبة

~~~read
NIGHT COLD TABLETS. For colds and flu. 16 tablets. || أقراص ليلية للزكام. للزكام والإنفلونزا. ١٦ قرصًا.
Adults: take two tablets with water before bed. Do not take more than two tablets a day. || الكبار: قرصان مع الماء قبل النوم. لا تأخذ أكثر من قرصين في اليوم.
Do not drive after you take this medicine. Not for children under 12. || لا تقُد السيارة بعد أن تأخذ هذا الدواء. لا يصلح للأطفال تحت ١٢ سنة.
? When do you take it? || متى تأخذه؟
- in the morning || في الصباح
- after lunch || بعد الغداء
- at night * || في الليل

? How many nights is one box for? || كم ليلة تكفي العلبة؟
- 16
- 8 *
- 2

? Sonny is ten. Can he take it? || سوني عمره عشر سنوات. هل يستطيع أن يأخذه؟
- No, he can't. * || لا، لا يستطيع.
- Yes, one tablet. || نعم، قرصًا واحدًا.
- Yes, with water. || نعم، مع الماء.
~~~`,
          deep: {
            why: R`منهج Pearson يكتبها نصًّا: «يقرأ ويفهم تعليمات بسيطة مثل التي على علب الدواء». والنصيحة ([[advising]]) وظيفة مطلوبة وحدها. وفي الحياة هذه أهمّ قراءة قد تقوم بها: الخطأ هنا ليس خطأ لغويًا فقط.`,
            how: R`اقرأ العلبة بـ ٤ أسئلة بالترتيب: كم قرصًا؟ كم مرة؟ متى (قبل الأكل أم بعده)؟ وما الممنوع ([[Do not]])؟ ثم اضرب: قرصان × ٣ مرات = ٦. وبعدها كرّر للصيدلي بصوتك كما فعل عمر.`,
            when: R`[[You should]] لصديقك. [[Why don't you …?]] ألطف وأقرب. [[You must]] للقوانين وأوامر الطبيب. ومع شخص لا تعرفه، اسأل أولًا: [[Can I give you some advice?]]`,
            mistakes: R`- [[You should to rest]]: [[You should rest]].
- [[He shoulds go]]: [[He should go]].
- [[Do I should go?]]: [[Should I go?]]
- [[two times a day]]: مفهومة، والأفضل [[twice a day]].
- [[I drink my medicine]]: [[I take my medicine]].
- [[an advice]]: [[some advice]].
- [[three times in day]]: [[three times a day]].
- [[medicine of cough]]: [[medicine for a cough]].`
          },
          try: R`أحضر أي علبة دواء في البيت، وابحث عن الوجه المكتوب بالإنجليزية. استخرج منه ٤ معلومات: كم، وكم مرة، ومتى، وما الممنوع. **للقراءة فقط:** الدواء نفسه يكون بكلام الطبيب أو الصيدلي.`,
          practice: [
            { lvl: 'سريع', t: R`**Write in English. (اكتب بالإنجليزية)** (١) مرة في الأسبوع (٢) مرتين في الشهر (٣) ثلاث مرات في اليوم (٤) كل أربع ساعات (٥) خمس مرات في السنة`,
              done: R`٥ تعبيرات، ولا [[in]] في أيّ منها`,
              sol: R`~~~en
once a week || (١) مرة في الأسبوع (كلمة خاصة)
twice a month || (٢) مرتين في الشهر (كلمة خاصة)
three times a day || (٣) ثلاث مرات في اليوم (رقم + times)
every four hours || (٤) كل أربع ساعات (hours جمع)
five times a year || (٥) خمس مرات في السنة (رقم + times)
~~~` },
            { lvl: 'سريع', t: R`**Complete with should or shouldn't. (أكمل بـ should أو shouldn't)** عندك زكام شديد. (١) [[You … go to bed.]] (٢) [[You … drink warm tea.]] (٣) [[You … go to the gym.]] (٤) [[You … go to a party.]] (٥) [[You … drink a lot of water.]]`,
              done: R`الخمس صحيحة`,
              sol: R`~~~en
You should go to bed. || (١) ينبغي أن تنام. (راحة)
You should drink warm tea. || (٢) ينبغي أن تشرب شايًا دافئًا. (مفيد للحلق)
You shouldn't go to the gym. || (٣) لا ينبغي أن تذهب إلى الصالة الرياضية. (مجهود)
You shouldn't go to a party. || (٤) لا ينبغي أن تذهب إلى حفلة. (ستنقل العدوى للناس)
You should drink a lot of water. || (٥) ينبغي أن تشرب الكثير من الماء. (مفيد)
~~~` },
            { lvl: 'تطبيق', t: R`**Rewrite as instructions on a box. (أعد الكتابة كتعليمات على العلبة)** كلام الطبيب: «تأخذ قرصًا واحدًا ثلاث مرات في اليوم بعد الأكل، ولا تتجاوز ثلاثة في اليوم، ولا تقود السيارة، ويُحفظ بعيدًا عن الأطفال».`,
              done: R`٤ أسطر، كلها تبدأ بفعل أو بـ [[Do not]]`,
              sol: R`~~~en
Take one tablet three times a day after food. || خذ قرصًا واحدًا ثلاث مرات في اليوم بعد الأكل.
Do not take more than three tablets a day. || لا تأخذ أكثر من ثلاثة أقراص في اليوم.
Do not drive. || لا تقُد السيارة.
Keep away from children. || يُحفظ بعيدًا عن الأطفال.
~~~

**لا [[you]] ولا [[please]]:** العلبة لا تجامل، بل تقول المطلوب.` },
            { lvl: 'تطبيق', t: R`**Match the problems and the advice. (صِل المشكلة بالنصيحة)** لكل مشكلة نصيحتان. المشكلات: (١) [[I have a toothache.]] (٢) [[I'm always tired in the morning.]] (٣) [[My back hurts. I sit at my desk all day.]] النصائح: (أ) [[You shouldn't sit all day.]] (ب) [[You should see a dentist.]] (ج) [[You should go to bed early.]] (د) [[You shouldn't eat sweets.]] (هـ) [[You should walk every hour.]] (و) [[You shouldn't drink coffee at night.]]`,
              done: R`٣ مشكلات، ونصيحتان صحيحتان لكل واحدة`,
              sol: R`~~~en
You should see a dentist. You shouldn't eat sweets. || (١) ← (ب) و (د): ينبغي أن تذهب إلى طبيب أسنان. لا ينبغي أن تأكل الحلويات.
You should go to bed early. You shouldn't drink coffee at night. || (٢) ← (ج) و (و): ينبغي أن تنام مبكرًا. لا ينبغي أن تشرب القهوة في الليل.
You should walk every hour. You shouldn't sit all day. || (٣) ← (هـ) و (أ): ينبغي أن تمشي كل ساعة. لا ينبغي أن تجلس طوال اليوم.
~~~

**إذا أردت أن تكون ألطف:** ابدأ بـ [[I'm sorry to hear that]]، ثم النصيحة. النصيحة دون تعاطف تبدو محاضرة.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[You should to see a doctor.]] (٢) [[She give me an advice.]] (٣) [[Take it three times in the day.]] (٤) [[Do I should take it with food?]] (٥) [[He drinks a tablet every night.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
You should see a doctor. || (١) ينبغي أن تذهب إلى الطبيب. (دون to)
She gives me some advice. || (٢) تنصحني. (gives مع she، و advice لا تُعَدّ)
Take it three times a day. || (٣) خذه ثلاث مرات في اليوم. (a day)
Should I take it with food? || (٤) هل آخذه مع الأكل؟ (should تتقدّم دون do)
He takes a tablet every night. || (٥) يأخذ قرصًا كل ليلة. (take مع الدواء)
~~~` },
            { lvl: 'تحدي', t: R`**Write a dialogue at the chemist's. (اكتب حوارًا في الصيدلية)** حوار من ١٢ سطرًا على الأقل. تريد دواء لابنك أو ابنتك. يسأل الصيدلي عن العمر والمشكلة، وتسأل أنت ٣ أسئلة: كم مرة، وقبل الأكل أم بعده، وهل يحتاج إلى طبيب. وكرّر التعليمات في النهاية.`,
              done: R`١٢ سطرًا، و ٣ أسئلة منك، وتكرار للتعليمات`,
              sol: R`**نسخة نموذجية:**

~~~en Chemist=m Amira=f
Chemist: Good evening. Can I help you? || مساء الخير. هل يمكنني مساعدتك؟
Amira: Yes, please. Do you have anything for a cough? || نعم من فضلك. هل عندكم شيء للسعال؟
Chemist: Is it for you? || هل هو لكِ؟
Amira: No, it's for my daughter. || لا، إنه لابنتي.
Chemist: How old is she? || كم عمرها؟
Amira: She's seven. || عمرها سبع سنوات.
Chemist: OK. This medicine is for children. || حسنًا. هذا الدواء للأطفال.
Amira: How often should she take it? || كم مرة ينبغي أن تأخذه؟
Chemist: One small spoon, twice a day. || ملعقة صغيرة، مرتين في اليوم.
Amira: Before or after food? || قبل الأكل أم بعده؟
Chemist: After food, with water. || بعد الأكل، مع الماء.
Amira: Should she see a doctor? || هل ينبغي أن تذهب إلى الطبيب؟
Chemist: Does she have a temperature? No? Then you don't need a doctor now. || هل عندها حرارة؟ لا؟ إذن لا تحتاجين إلى طبيب الآن.
Amira: One small spoon, twice a day, after food. Thank you! || ملعقة صغيرة، مرتين في اليوم، بعد الأكل. شكرًا!
~~~

**أهمّ سطر في الحوار هو الأخير:** التكرار يكشف أي سوء فهم قبل أن تخرج من الباب.

**قيّم نفسك:**

- هل في حوارك ١٢ سطرًا على الأقل، و ٣ أسئلة منك (كم مرة، وقبل الأكل أم بعده، وهل يحتاج إلى طبيب)؟
- هل في السؤال [[Should she]] أو [[Should he]] دون [[do]]؟
- هل كتبت [[twice a day]] دون [[in]]؟
- هل ذكرت العمر؟
- هل كرّرت التعليمات في آخر سطر؟` },
          ],
          ref: [
            { t: "Cambridge Grammar: Should", url: "https://dictionary.cambridge.org/grammar/british-grammar/should" },
            { t: "Cambridge Grammar: Advice or advise?", url: "https://dictionary.cambridge.org/grammar/british-grammar/advice-advise" },
            { t: "Functions and Notions A1 (Breakthrough): advising، و medical services", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          ],
        },
        {
          cmd: "Help! Call an ambulance!",
          title: "الطوارئ: حادث وحريق وسرقة",
          pre: ["ena1/My back hurts", "ena1/Excuse me, where's the station?", "ena1/How do you spell that?"],
          desc: R`أمامك شيء خطير يحدث: [[Help! Call an ambulance!]] = النجدة! اطلبوا الإسعاف! تتصل بالطوارئ وتقول ٣ أشياء: ماذا حدث، وأين، ومن يحتاج إلى المساعدة. وتبلّغ الشرطة عن سرقة.`,
          teach: R`## الموقف

سقط رجل على الدرج في الشارع ولا يتحرّك. أنت أول من وصل، والهاتف في يدك. في هذه اللحظة لن تستطيع أن تركّب الجمل؛ يجب أن تكون الجمل جاهزة.

## استمع: المكالمة

~~~en Operator=f Karim=m رقم الطوارئ
Operator: Emergency. Which service do you need? || الطوارئ. أيّ خدمة تحتاج؟
Karim: Ambulance, please! There's an accident. || الإسعاف من فضلك! هناك حادث.
Operator: Where are you? || أين أنت؟
Karim: In Station Road, near the bridge. || في شارع المحطة، قرب الجسر.
Operator: OK. Tell me, what's the problem? || حسنًا. أخبرني، ما المشكلة؟
Karim: An old man is on the ground. There's blood on his head. || رجل كبير في السن على الأرض. وعلى رأسه دم.
Operator: Is he awake? || هل هو واعٍ؟
Karim: Yes, he is, but he can't stand up. || نعم، لكنه لا يستطيع أن يقف.
Operator: Stay with him. Don't move him. The ambulance is on its way. || ابقَ معه. لا تحرّكه. سيارة الإسعاف في الطريق.
~~~

## استمع: في قسم الشرطة

~~~en Officer=m Anna=f عند الشرطة
Officer: Good evening. How can I help? || مساء الخير. كيف يمكنني المساعدة؟
Anna: My bag! Someone stole my bag! || حقيبتي! سرق أحدهم حقيبتي!
Officer: OK. Sit down, please. Where? || حسنًا. اجلسي من فضلك. أين؟
Anna: At the bus stop in Park Street. || في موقف الحافلات في شارع بارك.
Officer: What's in the bag? || ماذا في الحقيبة؟
Anna: My phone, my passport and some money. || هاتفي، وجواز سفري، وبعض المال.
Officer: I'm sorry. Please fill in this form. || يؤسفني ذلك. من فضلك املئي هذه الاستمارة.
~~~

~~~order Put the words in order. (رتّب الكلمات)
Which / service / do / you / need? || أيّ خدمة تحتاج؟
Where / are / you? || أين أنت؟
Someone / stole / my / bag! || سرق أحدهم حقيبتي!
~~~

## الكلمات

~~~words بمن تتصل
an ambulance, ambulances | سيارة إسعاف | The ambulance is here. | وصلت سيارة الإسعاف.
police | الشرطة (جمع: The police are) | The police are in our street. | الشرطة في شارعنا.
a police officer, police officers | ضابط أو ضابطة شرطة | Ask that police officer. | اسأل ضابط الشرطة ذلك.
a police station, police stations | قسم الشرطة | Where's the police station? | أين قسم الشرطة؟
a fire, fires | حريق، نار | There's a fire in the kitchen! | يوجد حريق في المطبخ!
call | يتصل، ينادي | Call the police! | اتصلوا بالشرطة!
~~~

~~~words ماذا حدث
an accident, accidents | حادث | There's an accident on the motorway. | يوجد حادث على الطريق السريع.
fall, fell | يقع، يسقط | Be careful! Don't fall. | انتبه! لا تقع.
break, broke | يكسر، ينكسر | Glasses break easily. | النظارات تنكسر بسهولة.
cut | يقطع، يجرح | Be careful, you can cut your finger. | انتبه، قد تجرح إصبعك.
burn | يحرق | Don't burn your hand! | لا تحرق يدك!
steal, stole | يسرق | Some people steal phones on the train. | بعض الناس يسرقون الهواتف في القطار.
~~~

~~~words ما حالته
awake | مستيقظ | Is the baby awake? | هل الرضيع مستيقظ؟
asleep | نائم | Shh! Your father is asleep. | صه! أبوك نائم.
die | يموت | Flowers die without water. | تموت الزهور بلا ماء.
dead | ميت، وأيضًا: البطارية فارغة | My phone is dead. | نفدت بطارية هاتفي.
~~~

## القاعدة ١: تنادي طلبًا للنجدة

~~~en بصوت عالٍ
Help! || النجدة!
Call an ambulance! || اطلبوا الإسعاف!
Call the police! || اتصلوا بالشرطة!
Fire! Get out! || حريق! اخرجوا!
Stop! || قف!
Be careful! || انتبه!
~~~

أوامر دون [[please]] ودون مجاملة. في الطوارئ الكلام القصير هو الصحيح. وانتبه: **[[an]] ambulance** (أي سيارة)، و **[[the]] police** (جهاز واحد معروف)، و **[[the]] fire brigade** = الإطفاء.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Help! Call ___ ambulance! || النجدة! اطلبوا الإسعاف!
- an *
- a
- some
> [[ambulance]] تبدأ بصوت متحرّك، وأي سيارة إسعاف تكفي: [[an ambulance]].
? Someone stole my bag! Call ___ police! || سرق أحدهم حقيبتي! اتصلوا بالشرطة!
- the *
- a
- an
> الشرطة جهاز واحد معروف: [[the police]].
~~~

## القاعدة ٢: ٣ معلومات بالترتيب

| | السؤال | القالب |
|---|---|---|
| ١ | [[Which service do you need?]] | [[Ambulance / Police / Fire, please.]] |
| ٢ | [[Where are you?]] | [[In … Street, near the …]] |
| ٣ | [[What's the problem?]] | [[There's a fire. / There's an accident.]] |

المكان أهمّ شيء: إذا انقطع الخط بعد أن تقول المكان، فسيأتون. وإذا لم تكن تعرف اسم الشارع، فقل شيئًا كبيرًا قريبًا منك: [[near the station]] أو [[opposite the park]].

**الأرقام:** في بريطانيا [[999]] (أو [[112]])، وكلاهما مجاني. والرقم [[111]] للاستشارة الطبية التي ليست طارئة. وفي أمريكا [[911]]. وتُقرأ رقمًا رقمًا: [[nine nine nine]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Operator: Which service do you need? You: ___ || الموظّفة: أيّ خدمة تحتاج؟
- Ambulance, please! *
- In Station Road.
- There's an accident.
> السؤال عن **الخدمة**، فالجواب اسم الخدمة.
? Operator: Where are you? You: ___ || الموظّفة: أين أنت؟
- In Park Street, near the bank. *
- Police, please.
- A man is on the ground.
> السؤال عن **المكان**: الشارع وشيء كبير قريب منك.
~~~

## القاعدة ٣: There's … لتصف ما أمامك

لا تحتاج إلى الماضي. صِف ما تراه **الآن**:

~~~en
There's an accident. || هناك حادث.
There's a fire on the second floor. || هناك حريق في الطابق الثاني.
There's a lot of blood. || هناك دم كثير.
A woman is on the ground. || هناك امرأة على الأرض.
She isn't awake. || إنها ليست واعية.
He can't walk. || لا يستطيع أن يمشي.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
[There's/There is] a fire in the school! || هناك حريق في المدرسة!
There's [an] accident near the bank. || هناك حادث قرب البنك.
The old man [isn't/is not] awake. || الرجل الكبير في السن ليس واعيًا.
~~~

## القاعدة ٤: ٦ جمل في الماضي، تُحفظ كما هي

الماضي كله في الوحدة ١٢. وإلى أن تصل إليها، احفظ هذه الجمل كما هي:

| الجملة | المعنى |
|---|---|
| [[I fell.]] | سقطتُ |
| [[I cut my hand.]] | جرحتُ يدي |
| [[I burned my arm.]] | احترقت ذراعي |
| [[I broke my leg.]] | انكسرت ساقي |
| [[Someone stole my phone.]] | سرق أحدهم هاتفي |
| [[I lost my passport.]] | أضعتُ جواز سفري |

~~~en
I fell and I cut my hand. || سقطتُ وجرحتُ يدي.
m: I think I broke my finger. || أظن أن إصبعي انكسر.
f: Someone stole my passport on the train. || سرق أحدهم جواز سفري في القطار.
~~~

[[cut]] شكلها واحد في الحاضر والماضي. وهذه الجمل شكلها ثابت مع أي شخص: [[My mother fell]] سقطت أمي، و [[A girl fell off her bike]] سقطت فتاة عن دراجتها. وفي «انكسرت **ساقي**» تقول الإنجليزية [[I broke my leg]]: أنا كسرتها، مع أنك لم تقصد.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Look! I ___ my finger. || انظر! جرحتُ إصبعي.
- cut *
- cutted
- cuts
> [[cut]] شكلها واحد في الحاضر والماضي، و [[cutted]] ليست كلمة.
? Help! Someone ___ my phone! || النجدة! سرق أحدهم هاتفي!
- stole *
- stealed
- stolen
> ماضي [[steal]] هو [[stole]].
? I fell, and I ___ my arm. || سقطتُ وانكسرت ذراعي.
- broke *
- breaked
- broken
> ماضي [[break]] هو [[broke]]. والإنجليزية تقول: أنا كسرتها.
~~~

## القاعدة ٥: police جمع

| خطأ | صحيح |
|---|---|
| [[The police is here.]] | [[The police are here.]] |
| [[a police]] | [[a police officer]] |

[[police]] مثل [[people]]: دون [[s]]، وفعلها جمع. والفرد منهم [[a police officer]]، رجلًا كان أو امرأة.

~~~fill Complete the sentences. (أكمل الجمل)
The police (be) [are] at the station. || الشرطة في المحطة.
My aunt is a police [officer]. || خالتي ضابطة شرطة.
~~~

## القاعدة ٦: awake و asleep لا تأتيان قبل الاسم

| تقول | ولا تقول |
|---|---|
| [[The boy is asleep.]] | [[the asleep boy]] |
| [[She's awake.]] | [[the awake woman]] |

تأتيان غالبًا بعد [[be]]، وأيضًا في تعبيرات ثابتة مثل [[fall asleep]] (يغلبه النوم) و [[stay awake]] (يبقى مستيقظًا). لكن لا تأتيان قبل الاسم أبدًا: لا [[the asleep boy]].

والفرق بين [[sleep]] و [[asleep]]: [[sleep]] فعل ([[I sleep eight hours]])، و [[asleep]] حالة ([[He's asleep]] = نائم الآن).

و [[die]] فعل، و [[dead]] حالة. [[The battery is dead]] و [[My phone is dead]] أكثر استعمال ستسمعه كل يوم، وليس فيهما أي حزن.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Shh! The children are ___. || صه! الأطفال نائمون.
- asleep *
- sleep
- sleeps
> بعد [[be]] الحالة: [[asleep]]. و [[sleep]] فعل.
? My phone is ___. Can I call from your phone? || نفدت بطارية هاتفي. هل يمكنني أن أتصل من هاتفك؟
- dead *
- die
- died
> بعد [[is]] الحالة: [[dead]]. و [[die]] فعل.
~~~

## القاعدة ٧: في قسم الشرطة

~~~en
f: I'd like to report a theft. || أريد أن أبلّغ عن سرقة.
m: Someone stole my phone. || سرق أحدهم هاتفي.
It's a black phone in a blue case. || هاتف أسود في غطاء أزرق.
I need a police report for my insurance, please. || أحتاج إلى محضر شرطة لشركة التأمين من فضلك.
~~~

الجملة الأولى رسمية: [[theft]] = سرقة. وإذا نسيتها، فـ [[Someone stole my …]] تكفي تمامًا. وسيسألونك: ماذا، وأين، ومتى، وكيف شكله. والوصف تعرفه من الوحدة الثالثة: [[a tall man with dark hair]].

~~~order Put the words in order. (رتّب الكلمات)
I'd / like / to / report / a / theft. || أريد أن أبلّغ عن سرقة.
It's / a / black / phone. || إنه هاتف أسود.
~~~

## مقارنة بالعربية

- «**النجدة**» = [[Help!]] كلمة واحدة. و [[Save me]] للأفلام.
- «اطلب **الإسعاف**» فيها «الـ»، وفي الإنجليزية [[an ambulance]].
- «**سُرقت** حقيبتي» ← [[Someone stole my bag]]: ابدأ بـ «أحدهم».
- «الشرطة **جاءت**» مفرد في العربية، وجمع في الإنجليزية: [[The police are here]].
- «حادثة» و «حادث» كلمة واحدة: [[an accident]]. أما [[by accident]] فشيء آخر: «دون قصد».

## النطق

- **[[ambulance]]** /ˈæmbjələns/ «أمبيُلَنس»: النبر على المقطع الأول.
- **[[police]]** /pəˈliːs/ النبر على المقطع **الأخير**، و p لا b.
- **[[accident]]** /ˈæksɪdənt/ «أكسِدَنت»: الـ [[cc]] تُنطق k ثم s، مثل [[x]].
- **[[fire]]** /ˈfaɪə/ «فايَ».
- **[[burn]]** /bɜːn/ بنفس حركة [[hurt]] و [[nurse]].
- **[[fall]]** /fɔːl/ طويلة، وتختلف عن [[full]] /fʊl/ ممتلئ.
- **[[awake]]** /əˈweɪk/ و **[[asleep]]** /əˈsliːp/: الـ [[a]] الأولى خفيفة، والنبر بعدها.

## قلها بصوتك

~~~speak
Help! Call an ambulance! || النجدة! اطلبوا الإسعاف!
There's a fire in the kitchen! || هناك حريق في المطبخ!
We're in Station Road, near the bridge. || نحن في شارع المحطة، قرب الجسر.
Someone stole my bag. || سرق أحدهم حقيبتي.
I think I broke my arm. || أظن أن ذراعي انكسرت.
~~~

## إملاء

~~~dictate
f: Call the police, please!
There's an accident near the hotel.
He's asleep in his room.
m: I fell and I cut my hand.
The ambulance is on its way.
~~~

## استمع وأجب

~~~hear
f: Fire, please! There's a fire in the flat above us. We're at 12 Hill Road. || الإطفاء من فضلك! هناك حريق في الشقة التي فوقنا. نحن في ١٢ شارع هيل.
? Where is the fire? || أين الحريق؟
- in her flat || في شقتها
- in the flat above * || في الشقة التي فوقها
- in the street || في الشارع

m: Is she asleep? || هل هي نائمة؟
f: No, she's awake, but her leg hurts and she can't walk. || لا، هي مستيقظة، لكن ساقها تؤلمها ولا تستطيع أن تمشي.
? What's the problem? || ما المشكلة؟
- She can't walk. * || لا تستطيع أن تمشي.
- She can't sleep. || لا تستطيع أن تنام.
- She can't talk. || لا تستطيع أن تتكلّم.

f: Emergency. Which service do you need? || الطوارئ. أيّ خدمة تحتاج؟
? Choose the answer. || اختر الرد.
- I'm in Park Street. || أنا في شارع بارك.
- Police, please. * || الشرطة من فضلك.
- My name is Tom. || اسمي توم.
~~~

## من الحياة الحقيقية

~~~yt QIy2yqsy044 Learning Circles: Useful English phrases for calling an ambulance (BBC Learning English)
- **قبل التشغيل:** مرض أخو [[Deeqa]] فجأة، وعليها أن تطلب الإسعاف. عن أي شيء تظن أنهم سيسألونها؟ اكتب ٣ أسئلة.
- **أثناء المشاهدة:** ضع علامة على أسئلتك التي جاءت صحيحة، واكتب الجملة التي تطلب بها منهم أن يتكلّموا ببطء.
- **بعد المشاهدة:** مثّل المكالمة بعنوان بيتك أنت.
~~~`,
          deep: {
            why: R`الطوارئ هي الموقف الوحيد الذي لا يصحّ فيه أن تقول «سأفكّر وأخبرك». و «يبلّغ عن حادث» و «الشرطة والطوارئ» مكتوبان في منهج A1 من Pearson. ولا أحد يفحص قواعدك في هذه المكالمة: المكان والمشكلة، وهذا يكفي.`,
            how: R`القالب الثابت: **الخدمة ← المكان ← المشكلة**. [[Ambulance, please. Station Road. A man is on the ground.]] ٣ جمل قصيرة توصل كل شيء. ثم أجب عن أسئلتهم فقط، ولا تغلق الخط حتى يطلبوا منك ذلك.`,
            when: R`[[999]] لخطر على حياة إنسان، أو حريق، أو جريمة تحدث الآن. سُرق هاتفك في الصباح؟ هذه ليست مكالمة طوارئ: اذهب إلى قسم الشرطة. وعندك صداع؟ الصيدلية.`,
            mistakes: R`- [[Call the ambulance car]]: [[Call an ambulance]].
- [[The police is coming]]: [[The police are coming]].
- [[He is a police]]: [[He's a police officer]].
- [[My leg broke itself]]: [[I broke my leg]].
- [[Someone stole me]]: [[Someone stole my bag]].
- [[There is accident]]: [[There's an accident]].
- [[He is sleep]]: [[He's asleep]].
- [[My phone died]] مفهومة وصحيحة، و [[My phone is dead]] أشهر.`
          },
          try: R`اكتب على ورقة بالإنجليزية عنوان بيتك، وشيئين كبيرين بجانبه. هذه الجملة التي ستحتاج إليها إذا اتصلت، وهي أصعب جملة يمكن أن تؤلّفها وأنت متوتّر. وقلها ٥ مرات.`,
          practice: [
            { lvl: 'سريع', t: R`**Choose ambulance, police or fire. (اختر ambulance أو police أو fire)** (١) [[There's smoke in the building.]] (٢) [[A woman is on the ground. She isn't awake.]] (٣) [[Someone is in my neighbour's house. He has a knife.]] (٤) [[My father has a bad pain in his chest.]]`,
              done: R`الأربع صحيحة، بجملة [[…, please!]]`,
              sol: R`~~~en
Fire, please! || (١) الإطفاء من فضلك! (يوجد دخان في المبنى)
Ambulance, please! || (٢) الإسعاف من فضلك! (امرأة على الأرض وليست واعية)
Police, please! || (٣) الشرطة من فضلك! (شخص معه سكين في بيت الجيران)
Ambulance, please! || (٤) الإسعاف من فضلك! (ألم الصدر الشديد طارئ دائمًا)
~~~

[[smoke]] = دخان.` },
            { lvl: 'سريع', t: R`**Complete with awake, asleep, dead, die or sleep. (أكمل بـ awake أو asleep أو dead أو die أو sleep)** (١) [[Quiet, please! The baby is …]] (٢) [[I … seven hours every night.]] (٣) [[It's midnight, but I'm …]] (٤) [[My phone is … Can I use yours?]] (٥) [[Plants … without water.]]`,
              done: R`الخمس صحيحة، وكل كلمة مرة واحدة`,
              sol: R`~~~en
Quiet, please! The baby is asleep. || (١) هدوءًا من فضلكم! الرضيع نائم. (حالة بعد is)
I sleep seven hours every night. || (٢) أنام سبع ساعات كل ليلة. (فعل)
It's midnight, but I'm awake. || (٣) الوقت منتصف الليل، لكنني مستيقظ. (but = العكس)
My phone is dead. Can I use yours? || (٤) نفدت بطارية هاتفي. هل أستطيع أن أستخدم هاتفك؟
Plants die without water. || (٥) تموت النباتات دون ماء. (فعل)
~~~` },
            { lvl: 'تطبيق', t: R`**Put the sentences in order: service, place, problem. (رتّب الجمل: الخدمة، ثم المكان، ثم المشكلة)** ثم قل كل مكالمة بصوتك في أقل من ٢٠ ثانية. (أ) [[There's a big fire in the kitchen, and there are people upstairs.]] / [[Fire, please!]] / [[The restaurant in Park Street, next to the bank.]] (ب) [[A girl fell off her bike. She can't stand up.]] / [[We're in School Road, next to the school.]] / [[Ambulance, please!]]`,
              done: R`المكالمتان بالترتيب الصحيح، وكل واحدة في أقل من ٢٠ ثانية`,
              sol: R`~~~en (أ)
m: Fire, please! || الإطفاء من فضلك!
m: The restaurant in Park Street, next to the bank. || المطعم الذي في شارع بارك، بجانب البنك.
m: There's a big fire in the kitchen, and there are people upstairs. || هناك حريق كبير في المطبخ، وهناك أناس في الطابق العلوي.
~~~

~~~en (ب)
f: Ambulance, please! || الإسعاف من فضلك!
f: We're in School Road, next to the school. || نحن في شارع المدرسة، بجانب المدرسة.
f: A girl fell off her bike. She can't stand up. || سقطت فتاة عن دراجتها. لا تستطيع أن تقف.
~~~

**لماذا هذا الترتيب:** الخدمة أولًا ليحوّلوك إلى الجهة الصحيحة، ثم المكان لأنه أهمّ معلومة. **وإذا تجاوزت ٢٠ ثانية:** فغالبًا بدأت بقصة. القصة تأتي بعد المكان، وعندما يسألونك.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[Call police! There is accident!]] (٢) [[The police is in the hotel.]] (٣) [[I broke the leg.]] (٤) [[Someone stole me in the bus.]] (٥) [[Is he sleep or awake?]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
Call the police! There's an accident! || (١) اتصلوا بالشرطة! هناك حادث! (the police، و an accident)
The police are in the hotel. || (٢) الشرطة في الفندق. (جمع)
I broke my leg. || (٣) انكسرت ساقي. (الجسم له صاحب)
Someone stole my phone on the bus. || (٤) سرق أحدهم هاتفي في الحافلة. (يسرقون الشيء لا الشخص، و on the bus)
Is he asleep or awake? || (٥) هل هو نائم أم مستيقظ؟ (asleep حالة)
~~~` },
            { lvl: 'تطبيق', t: R`**Read and complete the form. (اقرأ وأكمل الاستمارة)** قالت آنا في قسم الشرطة: [[My name is Anna Wilson, and my phone number is 07700 900318. Someone stole my bag at the bus stop in Park Street, on Thursday at 6:45 pm. It's a small leather bag, and it's dark brown. The man is tall and young, with short black hair. He has a grey jacket.]] أكمل الخانات السبع: [[Name, Phone, What, Colour, Where, Day and time, Description of the person]]`,
              done: R`٧ خانات صحيحة، والوصف فيه صفتان على الأقل`,
              sol: R`| [[Form]] | الإجابة |
|---|---|
| [[Name]] | [[Anna Wilson]] |
| [[Phone]] | [[07700 900318]] |
| [[What]] | [[a small leather bag]] |
| [[Colour]] | [[dark brown]] |
| [[Where]] | [[bus stop, Park Street]] |
| [[Day and time]] | [[Thursday, 6:45 pm]] |
| [[Description of the person]] | [[a tall young man with short black hair, in a grey jacket]] |

**لا جمل كاملة في الاستمارة:** [[a small leather bag]] تكفي، دون [[It is]]. و [[in a grey jacket]] = يلبس سترة رمادية. و [[leather]] = جلد.` },
            { lvl: 'تحدي', t: R`**Write and record an emergency call. (اكتب مكالمة طوارئ وسجّلها)** مكالمة من ١٠ أسطر على الأقل. يجب أن يسأل موظّف الطوارئ ٤ أسئلة، وألّا تفهم مرة فتقول [[Sorry, can you repeat that, please?]]`,
              done: R`١٠ أسطر، و ٤ أسئلة، والمكان يُقال مرتين`,
              sol: R`**نسخة نموذجية:**

~~~en Operator=m Layla=f
Operator: Emergency. Which service do you need? || الطوارئ. أيّ خدمة تحتاجين؟
Layla: An ambulance, please! || الإسعاف من فضلك!
Operator: Where are you? || أين أنتِ؟
Layla: At home. Flat 6, 20 River Street. || في البيت. شقة ٦، ٢٠ شارع ريفر.
Operator: 20 River Street. What's the problem? || ٢٠ شارع ريفر. ما المشكلة؟
Layla: My mother fell in the bathroom. She has a bad pain in her leg. || سقطت أمي في الحمّام. عندها ألم شديد في ساقها.
Operator: Is she awake? Is there any blood? || هل هي واعية؟ هل يوجد دم؟
Layla: Sorry, can you repeat that, please? || عفوًا، هل يمكنك أن تعيد من فضلك؟
Operator: Is she awake? || هل هي واعية؟
Layla: Yes, she's awake. There isn't any blood. || نعم، هي واعية. لا يوجد دم.
Operator: Good. Don't move her. The ambulance is on its way. || جيد. لا تحرّكيها. سيارة الإسعاف في الطريق.
Layla: Thank you. It's flat 6. The door is open. || شكرًا. إنها الشقة ٦. الباب مفتوح.
~~~

**قيّم نفسك:**

- هل كانت الخدمة أول كلمة؟
- هل جاء المكان قبل القصة، وقلته مرتين؟
- هل سأل الموظّف ٤ أسئلة؟
- هل كل جملة أقل من ١٠ كلمات؟
- هل استعملت [[Sorry, can you repeat that, please?]] بدل أن تخمّن؟` },
          ],
          ref: [
            { t: "GOV.UK: 999 and 112, the UK's national emergency numbers", url: "https://www.gov.uk/guidance/999-and-112-the-uks-national-emergency-numbers" },
            { t: "Functions and Notions A1 (Breakthrough): ailments, accidents، و services: police, emergency", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "Cambridge Grammar: Imperative clauses", url: "https://dictionary.cambridge.org/grammar/british-grammar/imperative-clauses-be-quiet" },
          ],
        },
        {
          cmd: "You need more exercise",
          title: "تحافظ على صحتك",
          pre: ["ena1/Take one tablet twice a day", "ena1/I always have tea in the morning", "ena1/How much rice do we need?"],
          desc: R`تتكلّم عن العادات الصحية: [[You need more exercise]] = تحتاج إلى رياضة أكثر، و [[You need to sleep more]] = تحتاج أن تنام أكثر. وتسأل غيرك عن أسلوب حياته، وتفهم تعليمات الصالة الرياضية والنظافة الشخصية.`,
          teach: R`## الموقف

فحص دوري. النتيجة جيدة، لكن الطبيبة عندها بعض الأسئلة عن أكلك ونومك وحركتك. وبعد ذلك ستقول لك الجملة التي يسمعها نصف سكان الأرض: تحتاج إلى رياضة أكثر.

## استمع: الفحص

~~~en Doctor=f Tom=m
Doctor: Well, Tom, your heart is good. Do you do any exercise? || حسنًا يا توم، قلبك سليم. هل تمارس أي رياضة؟
Tom: Not really. I sit at a desk all day. || ليس كثيرًا. أجلس إلى مكتب طوال اليوم.
Doctor: Do you have a healthy diet? || هل نظامك الغذائي صحي؟
Tom: I eat a lot of pizza, and I drink too much coffee. || آكل الكثير من البيتزا، وأشرب قهوة أكثر من اللازم.
Doctor: You need more vegetables and less coffee. || تحتاج إلى خضار أكثر وقهوة أقل.
Tom: And exercise? || والرياضة؟
Doctor: Yes! You need more exercise. Can you swim? || نعم! تحتاج إلى رياضة أكثر. هل تعرف السباحة؟
Tom: Yes, I can. There's a pool near my flat. || نعم. هناك مسبح قرب شقتي.
Doctor: Perfect. Go twice a week. || ممتاز. اذهب مرتين في الأسبوع.
~~~

## استمع: في الصالة الرياضية

~~~en Trainer=m Salma=f أول يوم
Trainer: Welcome to the gym! Do you run? || مرحبًا بكِ في الصالة الرياضية! هل تركضين؟
Salma: Only for the bus! || فقط لألحق بالحافلة!
Trainer: OK, start slowly. Walk for ten minutes, and then run for one. || حسنًا، ابدئي ببطء. امشي عشر دقائق، ثم اركضي دقيقة.
Salma: My legs hurt! || ساقاي تؤلمانني!
Trainer: Stop and relax. Take a deep breath. || توقّفي واسترخي. خذي نفسًا عميقًا.
Salma: That's better. || هكذا أفضل.
~~~

~~~order Put the words in order. (رتّب الكلمات)
Do / you / do / any / exercise? || هل تمارس أي رياضة؟
You / need / more / exercise. || تحتاج إلى رياضة أكثر.
Take / a / deep / breath. || خذ نفسًا عميقًا.
~~~

## الكلمات

~~~words الأكل والصحة
healthy | صحي، بصحة جيدة | Fish is very healthy. | السمك صحي جدًا.
a diet, diets | نظام غذائي، حمية | He has a healthy diet. | نظامه الغذائي صحي.
~~~

~~~words الحركة
a gym, gyms | صالة رياضية | I go to the gym on Mondays. | أذهب إلى الصالة الرياضية أيام الاثنين.
run, ran | يجري، يركض | She runs in the park. | تركض في الحديقة.
swim, swam | يسبح | I swim every summer. | أسبح كل صيف.
climb | يصعد، يتسلّق | We climb a mountain every spring. | نتسلّق جبلًا كل ربيع.
relax | يسترخي، يرتاح | I relax with a book in the evening. | أسترخي مع كتاب في المساء.
deep | عميق | Take a deep breath. | خذ نفسًا عميقًا.
~~~

~~~words النظافة
soap | صابون | Wash your hands with soap. | اغسل يديك بالصابون.
smell | يشمّ، رائحته (وأيضًا: رائحة) | This soap smells nice. | رائحة هذا الصابون جميلة.
~~~

## القاعدة ١: need + اسم، و need to + فعل

| | القالب | مثال |
|---|---|---|
| اسم | [[need + اسم]] | [[You need more exercise.]] |
| فعل | [[need to + فعل]] | [[You need to sleep.]] |
| نفي | [[don't need (to)]] | [[You don't need to run.]] |

~~~en
I need a glass of water. || أحتاج إلى كوب من الماء.
I need to drink more water. || أحتاج أن أشرب ماءً أكثر.
She needs to see a dentist. || تحتاج أن تذهب إلى طبيب أسنان.
You don't need to go to the gym every day. || لا تحتاج أن تذهب إلى الصالة الرياضية كل يوم.
~~~

**النصيحة على ٣ درجات:** [[You should walk more]] = من الأفضل أن تمشي أكثر. [[You need to walk more]] = تحتاج إلى ذلك فعلًا. [[You must walk more]] = أمر من الطبيب.

~~~fill Complete the sentences. (أكمل الجمل)
I need [to] sleep more. || أحتاج أن أنام أكثر.
My mother (need) [needs] a new diet. || أمي تحتاج إلى نظام غذائي جديد.
You [don't/do not] need to run today. || لا تحتاج أن تركض اليوم.
~~~

## القاعدة ٢: more و less و fewer

| | ما يُعَدّ | ما لا يُعَدّ |
|---|---|---|
| أكثر | [[more apples]] | [[more water]] |
| أقل | [[fewer sweets]] | [[less sugar]] |

~~~en
You need more vegetables. || تحتاج إلى خضار أكثر.
Eat less salt. || كُل ملحًا أقل.
Eat fewer sweets. || كُل حلويات أقل.
~~~

[[more]] مع النوعين. و [[less]] لما لا يُعَدّ. ستسمع كثيرًا من الناس يقولون [[less sweets]]، لكن في الامتحان [[fewer]] هي الصحيحة.

وإذا لم يأتِ بعدها اسم، صارت وصفًا للفعل، وتأتي في آخر الجملة: [[sleep more]] نَم أكثر، و [[work less]] اعمل أقل.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Eat ___ sugar. || كُل سكرًا أقل.
- less *
- fewer
- many
> [[sugar]] لا يُعَدّ، فمعه [[less]].
? Eat ___ sausages. || كُل نقانق أقل.
- fewer *
- much
- little
> [[sausages]] تُعَدّ، فمعها [[fewer]].
? I need ___ vegetables. || أحتاج إلى ___ من الخضار.
- more *
- much
- less
> [[vegetables]] تُعَدّ، فلا [[much]] ولا [[less]]. و [[more]] تصلح مع ما يُعَدّ وما لا يُعَدّ.
~~~

## القاعدة ٣: exercise بمعنيين

| المعنى | مثال |
|---|---|
| تمرين في كتاب (يُعَدّ) | [[Do exercise 3 on page 10.]] |
| الرياضة عمومًا (لا تُعَدّ) | [[I do a lot of exercise.]] |

مع المعنيين الفعل [[do]]: [[do exercise]]، لا [[make]] ولا [[play exercise]].

ومع الأنشطة التي آخرها [[ing]] الفعل [[go]]: [[go swimming]] و [[go running]] و [[go climbing]]. احفظها قالبًا: الـ [[ing]] بالتفصيل في وحدة وقت الفراغ.

~~~en
I do exercise three times a week. || أمارس الرياضة ثلاث مرات في الأسبوع.
Let's go swimming! || هيا نذهب للسباحة!
They go running before work. || يذهبون للركض قبل العمل.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My father ___ exercise every morning. || يمارس أبي الرياضة كل صباح.
- does *
- makes
- plays
> مع [[exercise]] الفعل [[do]]، ومع [[he]] يصير [[does]].
? Let's go ___ in the sea! || هيا نذهب للسباحة في البحر!
- swimming *
- swims
- to swimming
> [[go]] + نشاط آخره [[ing]]: [[go swimming]].
~~~

## القاعدة ٤: healthy

| تصف | مثال |
|---|---|
| إنسانًا | [[My grandmother is eighty and very healthy.]] |
| أكلًا أو عادة | [[a healthy breakfast]] |

عكسها [[unhealthy]]: الـ [[un]] في البداية تعكس المعنى، مثل [[usual / unusual]] و [[well / unwell]]. والصفة من [[health]] (الصحة): أضف [[y]]. والمقارنة [[healthier]]: الـ [[y]] صارت [[i]].

~~~en
Fruit is healthier than chocolate. || الفاكهة أكثر فائدة للصحة من الشوكولاتة.
Smoking is very unhealthy. || التدخين مضرّ جدًا بالصحة.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
Water is (healthy) [healthier] than coffee. || الماء أكثر فائدة للصحة من القهوة.
Pizza every day is (healthy) [unhealthy]. || البيتزا كل يوم مضرّة بالصحة.
~~~

## القاعدة ٥: smell و taste و feel و look + صفة

| الحاسّة | مثال |
|---|---|
| الأنف | [[The soup smells good.]] |
| الفم | [[The soup tastes good.]] |
| الإحساس | [[I feel good.]] |
| الشكل | [[You look good.]] |

بعدها **صفة**، كما تأتي بعد [[be]]: [[It smells bad]]، لا [[badly]]. ودون [[is]]: لا [[It is smells]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This bread ___ nice. || رائحة هذا الخبز طيبة.
- smells *
- is smells
- smell
> الفعل وحده دون [[is]]، ومع المفرد [[s]].
? This milk tastes ___. || طعم هذا الحليب سيئ.
- bad *
- badly
- is bad
> بعد [[taste]] صفة، كما بعد [[be]].
~~~

## القاعدة ٦: النظافة الشخصية

~~~en كل يوم
I have a shower every morning. || أستحمّ كل صباح.
I wash my hands before I eat. || أغسل يديّ قبل أن آكل.
I brush my teeth twice a day. || أنظّف أسناني بالفرشاة مرتين في اليوم.
I wash my hair every two days. || أغسل شعري كل يومين.
Where's the soap? And is there a clean towel? || أين الصابون؟ وهل توجد منشفة نظيفة؟
~~~

انتبه: الأسنان [[brush]] أو [[clean]]، لا [[wash]]. واللافتة التي ستراها في أي مطعم: [[Now wash your hands]] = اغسل يديك الآن.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Children should ___ their teeth before bed. || ينبغي أن ينظّف الأطفال أسنانهم قبل النوم.
- brush *
- wash
- have
> الأسنان [[brush]] أو [[clean]]، لا [[wash]].
? In Britain: "I ___ a shower after the gym." || في بريطانيا: أستحمّ بعد الصالة الرياضية.
- have *
- make
- do
> البريطانيون يقولون [[have a shower]]، والأمريكيون [[take a shower]].
~~~

## القاعدة ٧: تسأل عن العادات

| السؤال | رد |
|---|---|
| [[How often do you do exercise?]] | [[Twice a week.]] |
| [[How many hours do you sleep?]] | [[About seven.]] |
| [[What do you usually have for breakfast?]] | [[Bread and cheese.]] |
| [[Do you drink enough water?]] | [[No, I need to drink more.]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: How often do you go to the gym? B: ___ || أ: كم مرة تذهب إلى الصالة الرياضية؟
- Twice a week. *
- About seven.
- Bread and cheese.
> [[How often]] = كم مرة، فالجواب عدد المرات.
? ___ hours do you sleep? || كم ساعة تنام؟
- How many *
- How much
- How often
> الساعات تُعَدّ، فنقول [[How many]].
~~~

## مقارنة بالعربية

- «أمارس الرياضة» ← [[I do exercise]]، لا [[I play sport exercise]].
- «أتّبع حمية» = [[I'm on a diet]]. و [[a diet]] وحدها ليست «إنقاص الوزن»: هي أكلك المعتاد.
- «آخذ حمّامًا» تشبه قول الأمريكيين [[take a shower]]، وفي بريطانيا [[have a shower]].
- «أغسل أسناني» ← [[I brush my teeth]].
- «رائحة الأكل طيبة» ← [[The food smells nice]]: دون كلمة «رائحة» ودون [[is]].

## النطق

- **[[healthy]]** /ˈhelθi/ «هِلثي» بالثاء، والـ [[ea]] قصيرة.
- **[[exercise]]** /ˈeksəsaɪz/ «إكسَسايز» النبر على المقطع الأول.
- **[[climb]]** /klaɪm/ «كلايم»: الـ [[b]] لا تُنطق.
- **[[gym]]** /dʒɪm/ بجيم معطّشة مثل «جِم» في الفصحى، لا بصوت g.
- **[[run]]** /rʌn/ و **[[ran]]** /ræn/: حركتان مختلفتان.
- **[[diet]]** /ˈdaɪət/ «دايَت»: مقطعان، لا «دايت».
- **[[breath]]** /breθ/ نَفَس.

## قلها بصوتك

~~~speak
You need more exercise. || تحتاج إلى رياضة أكثر.
I need to sleep more. || أحتاج أن أنام أكثر.
I go swimming twice a week. || أذهب للسباحة مرتين في الأسبوع.
Take a deep breath and relax. || خذ نفسًا عميقًا واسترخِ.
Wash your hands with soap. || اغسل يديك بالصابون.
~~~

## إملاء

~~~dictate
She runs in the park every morning.
f: You need to eat less sugar.
Fish is healthier than sausages.
I brush my teeth twice a day.
m: Can you swim?
~~~

## استمع وأجب

~~~hear
m: How often do you go to the gym? || كم مرة تذهبين إلى الصالة الرياضية؟
f: I don't like the gym. I swim on Tuesdays and Saturdays. || لا أحب الصالة الرياضية. أسبح يومي الثلاثاء والسبت.
? What does she do? || ماذا تفعل؟
- She goes to the gym once a week. || تذهب إلى الصالة الرياضية مرة في الأسبوع.
- She swims twice a week. * || تسبح مرتين في الأسبوع.
- She runs twice a week. || تركض مرتين في الأسبوع.

f: This soup smells great, but it needs more salt. || رائحة هذا الحساء رائعة، لكنه يحتاج إلى ملح أكثر.
? What does the soup need? || ما الذي يحتاج إليه الحساء؟
- less salt || ملح أقل
- more salt * || ملح أكثر
- more water || ماء أكثر

m: I'm always tired. I sleep five hours a night. || أنا متعب دائمًا. أنام خمس ساعات في الليلة.
? Choose the best advice. || اختر أفضل نصيحة.
- You need to sleep more. * || تحتاج أن تنام أكثر.
- You need to sleep less. || تحتاج أن تنام أقل.
- You don't need to sleep. || لا تحتاج أن تنام.
~~~

## اقرأ

~~~read A healthy day
Emma is sixty-eight, and she is never ill. This is her day. || إيما عمرها ثمانية وستون عامًا، ولا تمرض أبدًا. هذا يومها.
She gets up at six and walks for an hour. She has fruit and eggs for breakfast. || تستيقظ في السادسة وتمشي ساعة. وتأكل الفاكهة والبيض في الفطور.
She doesn't have a car. She climbs the stairs to her flat on the fourth floor. || ليست عندها سيارة. تصعد الدرج إلى شقتها في الطابق الرابع.
She swims on Wednesdays with her friends. In the evening she relaxes with a book, and at ten she's asleep. || تسبح أيام الأربعاء مع صديقاتها. وفي المساء تسترخي مع كتاب، وفي العاشرة تكون نائمة.
? Emma takes the lift to her flat. || تصعد إيما إلى شقتها بالمصعد.
- True
- False *

? How often does she swim? || كم مرة تسبح؟
- once a week * || مرة في الأسبوع
- twice a week || مرتين في الأسبوع
- every day || كل يوم

? What does she do before bed? || ماذا تفعل قبل النوم؟
- She walks. || تمشي.
- She reads. * || تقرأ.
- She swims. || تسبح.
~~~`,
          deep: {
            why: R`«الراحة الشخصية والنظافة» ([[personal well-being, hygiene]]) بنود مكتوبة في منهج A1 من Pearson و LanguageCert. وسؤال [[Are you healthy?]] أو [[Do you do any sport?]] من أسهل موضوعات المحادثة في الامتحان، لأن كل ما تحتاج إليه فيه من عاداتك.`,
            how: R`أي كلام عن الصحة ٣ أجزاء: **ما أفعله** ([[I walk every day]])، و **ما لا يكفي** ([[I don't drink enough water]])، و **ما أحتاج إليه** ([[I need to sleep more]]). والثلاثة معًا تصنع إجابة امتحان كاملة.`,
            when: R`[[You need to]] لشخص قريب منك أو من الطبيب. ومع زميل [[You should]] ألطف. ولا تقل لأحد [[You need to go on a diet]]: إنها جارحة كما في العربية تمامًا.`,
            mistakes: R`- [[You need exercise more]]: [[You need more exercise]].
- [[I need sleep more]]: [[I need to sleep more]].
- [[I play the gym]]: [[I go to the gym]].
- [[I make exercise]]: [[I do exercise]].
- [[less vegetables]]: [[fewer vegetables]].
- [[It's smells good]]: [[It smells good]].
- [[I wash my teeth]]: [[I brush my teeth]].
- [[I am healthy food]]: [[I eat healthy food]].`
          },
          try: R`اكتب ٣ جمل عن أسبوعك بالأرقام: كم ساعة تنام، وكم مرة تمارس الرياضة، وكم كوبًا من الماء تشرب. ثم جملة واحدة بـ [[I need to …]] تنفّذها غدًا.`,
          practice: [
            { lvl: 'سريع', t: R`**Complete with need or need to. (أكمل بـ need أو need to)** (١) [[You … more sleep.]] (٢) [[You … sleep more.]] (٣) [[I … drink more water.]] (٤) [[She … a new diet.]] (٥) [[He … run every day.]] (بالنفي)`,
              done: R`الخمس صحيحة`,
              sol: R`~~~en
You need more sleep. || (١) تحتاج إلى نوم أكثر. (sleep هنا اسم)
You need to sleep more. || (٢) تحتاج أن تنام أكثر. (sleep فعل)
I need to drink more water. || (٣) أحتاج أن أشرب ماءً أكثر. (فعل)
She needs a new diet. || (٤) تحتاج إلى نظام غذائي جديد. (اسم، و needs مع she)
He doesn't need to run every day. || (٥) لا يحتاج أن يركض كل يوم. (doesn't + need دون s)
~~~

**(١) و (٢) الكلمة نفسها بشكلين:** انظر إلى مكان [[more]]. قبل [[sleep]] = اسم، وبعدها = فعل.` },
            { lvl: 'سريع', t: R`**Complete with more, less or fewer. (أكمل بـ more أو less أو fewer)** من أجل صحتك: (١) [[… fruit]] (٢) [[… sugar]] (٣) [[… sausages]] (٤) [[… water]] (٥) [[… hours on your phone]]`,
              done: R`الخمس صحيحة`,
              sol: R`~~~en
more fruit || (١) فاكهة أكثر
less sugar || (٢) سكر أقل (لا يُعَدّ)
fewer sausages || (٣) نقانق أقل (تُعَدّ)
more water || (٤) ماء أكثر
fewer hours on your phone || (٥) ساعات أقل على هاتفك (الساعات تُعَدّ)
~~~` },
            { lvl: 'تطبيق', t: R`**Complete the advice. (أكمل النصائح)** استخدم كل كلمة مرة واحدة: [[less / more / vegetables / walk / holiday / relax]]. (١) ينام ٤ ساعات ويشرب ٨ فناجين قهوة: [[You need … coffee. You need to sleep … .]] (٢) يأكل البرغر كل يوم ولا يتحرّك: [[You need more … . You need to … every day.]] (٣) متوتّر دائمًا ويعمل ١٢ ساعة: [[You need a … . You need to … .]]`,
              done: R`٦ فراغات صحيحة`,
              sol: R`~~~en
You need less coffee. You need to sleep more. || (١) تحتاج إلى قهوة أقل. تحتاج أن تنام أكثر.
You need more vegetables. You need to walk every day. || (٢) تحتاج إلى خضار أكثر. تحتاج أن تمشي كل يوم.
You need a holiday. You need to relax. || (٣) تحتاج إلى إجازة. تحتاج أن تسترخي.
~~~

**لماذا:** بعد [[need]] اسم ([[less coffee]]، [[a holiday]])، وبعد [[need to]] فعل ([[sleep]]، [[walk]]، [[relax]]). و [[more]] في آخر الجملة الأولى تصف الفعل [[sleep]].` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[You need exercise more.]] (٢) [[This bread is smells good.]] (٣) [[I make exercise two times in the week.]] (٤) [[Eat less eggs.]] (٥) [[I wash my teeth every night.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
You need more exercise. || (١) تحتاج إلى رياضة أكثر. (more قبل الاسم)
This bread smells good. || (٢) رائحة هذا الخبز طيبة. (smells دون is)
I do exercise twice a week. || (٣) أمارس الرياضة مرتين في الأسبوع. (do، و twice a week)
Eat fewer eggs. || (٤) كُل بيضًا أقل. (البيض يُعَدّ)
I brush my teeth every night. || (٥) أنظّف أسناني بالفرشاة كل ليلة. (brush للأسنان)
~~~` },
            { lvl: 'تطبيق', t: R`**Write the questions, then rewrite the answers with he. (اكتب الأسئلة، ثم أعد كتابة الإجابات بـ he)** (أ) الأسئلة: (١) [[you / eat fruit / every day?]] (٢) [[How many hours / you / sleep?]] (٣) [[How much water / you / drink?]] (٤) [[How often / you / do exercise?]] (٥) [[What / you / do / to relax?]] (٦) [[How often / you / brush your teeth?]] (ب) إجابات نبيل: [[I eat an apple every day. I sleep six hours. I don't drink enough water. I go to the gym once a week. I listen to music. I brush my teeth twice a day.]]`,
              done: R`٦ أسئلة صحيحة، و ٦ جمل فيها [[s]] الفعل (أو [[doesn't]] في النفي)`,
              sol: R`~~~en الأسئلة
Do you eat fruit every day? || هل تأكل الفاكهة كل يوم؟
How many hours do you sleep? || كم ساعة تنام؟
How much water do you drink? || كم من الماء تشرب؟
How often do you do exercise? || كم مرة تمارس الرياضة؟
What do you do to relax? || ماذا تفعل لتسترخي؟
How often do you brush your teeth? || كم مرة تنظّف أسنانك بالفرشاة؟
~~~

~~~en الإجابات عن نبيل
Nabil eats an apple every day. || يأكل نبيل تفاحة كل يوم.
He sleeps six hours. || ينام ست ساعات.
He doesn't drink enough water. || لا يشرب ما يكفي من الماء.
He goes to the gym once a week. || يذهب إلى الصالة الرياضية مرة في الأسبوع.
He listens to music. || يستمع إلى الموسيقى.
He brushes his teeth twice a day. || ينظّف أسنانه بالفرشاة مرتين في اليوم.
~~~

**لماذا:** كل سؤال يحتاج إلى [[do]] بعد كلمة الاستفهام. ومع [[he]] يأخذ الفعل [[s]]، وفي النفي [[doesn't]] والفعل دون [[s]]. و **[[brushes]]** بـ [[es]] لأن آخرها [[sh]]، مثل [[watches]] و [[finishes]]. و [[my]] صارت [[his]].` },
            { lvl: 'تحدي', t: R`**Talk for half a minute: Are you healthy? (تكلّم نصف دقيقة: هل صحتك جيدة؟)** حضّر ٣٠ ثانية فقط (مثل LanguageCert Speaking Part 4)، ثم سجّل: شيئين تفعلهما بشكل صحيح، وشيئين لا، وخطة واحدة. وأجب عن السؤالين: [[What's your favourite healthy food? / Do you like the gym?]]`,
              done: R`تسجيل من ٢٥ إلى ٤٠ ثانية، وفيه [[need to]] و [[enough]] وعدد مرات`,
              sol: R`**نسخة نموذجية (٥٠ كلمة، نحو نصف دقيقة):**

~~~en Hassan=m
Hassan: I think I'm quite healthy. I walk to work every day, and I eat a lot of vegetables. || أظن أن صحتي جيدة إلى حدّ ما. أمشي إلى العمل كل يوم، وآكل الكثير من الخضار.
Hassan: But I don't sleep enough. I go to bed at one in the morning. || لكنني لا أنام ما يكفي. أذهب إلى السرير في الواحدة بعد منتصف الليل.
Hassan: And I drink six cups of coffee a day! || وأشرب ستة فناجين من القهوة في اليوم!
Hassan: I need to drink less coffee and sleep more. || أحتاج أن أشرب قهوة أقل وأن أنام أكثر.
~~~

~~~en الأسئلة بعدها
f: What's your favourite healthy food? || ما أكلك الصحي المفضّل؟
m: I love fish with rice and salad. || أحب السمك مع الأرز والسلطة.
f: Do you like the gym? || هل تحب الصالة الرياضية؟
m: Not really. I prefer the pool. || ليس كثيرًا. أفضّل المسبح.
~~~

**قيّم نفسك من ٥ (نقطة لكل سطر):**

- هل ذكرت شيئين تفعلهما بشكل صحيح؟
- هل ذكرت شيئين غير صحيحين (مع [[enough]] أو عدد مرات)؟
- هل فيه خطة بـ [[need to]]؟
- هل ربطت الجمل بـ [[and / but]]؟
- هل ردّك على كل سؤال جملة كاملة لا كلمة واحدة؟` },
          ],
          ref: [
            { t: "Functions and Notions A1 (Breakthrough): personal well-being، و hygiene", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "Cambridge Grammar: Need", url: "https://dictionary.cambridge.org/grammar/british-grammar/need" },
            { t: "Cambridge Grammar: Less or fewer?", url: "https://dictionary.cambridge.org/grammar/british-grammar/less-or-fewer" },
          ],
        },
        {
          cmd: "Real talk: Oh dear, poor you!",
          title: "محادثة حقيقية: كيف تواسي شخصًا مريضًا",
          pre: ["ena1/I'd like to see a doctor", "ena1/Take one tablet twice a day"],
          desc: R`محادثتان بينهما أيام: كريم مريض في البيت، وإيما تتصل به وتواسيه. ثم يعود كريم إلى العمل، فيجد إيما هي المريضة، فيرد لها كل شيء بالكلمات نفسها.

ومهارة الدرس: الرد على خبر سيئ بثلاث خطوات: **تعاطف، ثم سؤال أو نصيحة، ثم عرض أو أمنية**.`,
          teach: R`## الموقف

زميلك مريض. تعرف كلمات [[headache]] و [[doctor]]، لكن ماذا تقول **له**؟ إذا سألته عن الأعراض فقط بدوت طبيبًا، وإذا قلت [[OK]] بدوت باردًا. بعد هذا الدرس تستطيع أن تواسي، وتعرض المساعدة، وترد أنت أيضًا حين يواسيك أحد.

## استمع (١): مكالمة إلى البيت

استمع دون الترجمة. كم مرة تعبّر إيما عن تعاطفها قبل أن تقدّم نصيحة؟

~~~en Emma=f Karim=m
Emma: Hi, Karim! How are you? || مرحبًا يا كريم! كيف حالك؟
Karim: Not very well. I've got a bad cold. || لست على ما يرام. عندي زكام شديد.
Emma: Oh dear, poor you! Does your throat hurt? || يا للأسف، مسكين! هل يؤلمك حلقك؟
Karim: Yes, it does. And I can't sleep. || نعم. ولا أستطيع النوم.
Emma: Oh no! Have you got a temperature? || يا إلهي! هل عندك حرارة؟
Karim: Yes. Thirty-nine. || نعم. تسع وثلاثون.
Emma: Thirty-nine? You should see a doctor! || تسع وثلاثون؟ ينبغي أن ترى طبيبًا!
Karim: I know. I've got an appointment at three. But we have a meeting today! || أعرف. عندي موعد في الثالثة. لكن عندنا اجتماع اليوم!
Emma: Don't worry about the meeting. I can go for you. || لا تقلق بشأن الاجتماع. يمكنني أن أذهب بدلًا منك.
Karim: Really? That's very kind of you. || حقًا؟ هذا لطف كبير منك.
Emma: Drink a lot of water and stay in bed. Get well soon! || اشرب الكثير من الماء وابقَ في السرير. أتمنى لك الشفاء العاجل!
Karim: Thank you, doctor! || شكرًا يا دكتورة!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Karim has got a bad cold. What does Emma say FIRST? || ما أول شيء تقوله إيما عندما تعرف؟
- You should see a doctor!
- Oh dear, poor you! *
- We have a meeting today!
> المشاعر أولًا، ثم السؤال، ثم النصيحة. لو بدأت بالنصيحة لبدت مستعجلة.
? Karim says: "Thank you, doctor!" Why? || لماذا قال لها هذا؟
- Emma is a doctor.
- He's talking to his doctor.
- She gives a lot of advice, like a doctor. *
> إيما زميلته في العمل، لكنها سألت ونصحت مثل طبيبة. مزحة لطيفة.
~~~

## استمع (٢): بعد ثلاثة أيام في المكتب

~~~en Emma=f Karim=m
Karim: Good morning, Emma! I'm much better today! || صباح الخير يا إيما! أنا أفضل بكثير اليوم!
Emma: Good morning. That's great. || صباح النور. هذا رائع.
Karim: Emma, you don't look well. What's wrong? || إيما، لا تبدين بخير. ما بكِ؟
Emma: I've got a headache, and my throat hurts. || عندي صداع، وحلقي يؤلمني.
Karim: Oh no, you poor thing! Is it my cold? || يا إلهي، يا مسكينة! هل هو زكامي؟
Emma: Your cold? By phone? || زكامك؟ بالهاتف؟
Karim: OK, it isn't my cold! Would you like a cup of tea? || حسنًا، ليس زكامي! هل تودّين كوبًا من الشاي؟
Emma: Yes, please. But I have a meeting at ten. || نعم من فضلك. لكن عندي اجتماع في العاشرة.
Karim: Don't worry about the meeting. I can go for you! || لا تقلقي بشأن الاجتماع. يمكنني أن أذهب بدلًا منك!
Emma: Thank you, Karim. That's very kind. || شكرًا يا كريم. هذا لطف منك.
Karim: And here's some chicken soup from my mum. It's the best medicine in the world! || وهذا حساء دجاج من أمي. إنه أفضل دواء في العالم!
Emma: Oh, thank you so much! || آه، شكرًا جزيلًا!
Karim: Now go home and relax. I hope you feel better soon! || والآن اذهبي إلى البيت واستريحي. أتمنى أن تتحسني قريبًا!
~~~

كريم يعيد لإيما جملتها نفسها: [[Don't worry about the meeting. I can go for you!]] هكذا تتعلم الناس اللغة فعلًا: تسمع جملة لطيفة، ثم تقولها لغيرك.

## هل فهمت القصة؟

~~~hear Emma=f Karim=m
Karim: Emma, you don't look well. What's wrong? || إيما، لا تبدين بخير. ما بكِ؟
? What happens in the story? || ماذا يحدث في القصة؟
- Karim is ill first, and then Emma is ill. * || يمرض كريم أولًا، ثم إيما.
- Emma and Karim are in hospital. || إيما وكريم في المستشفى.
- Karim's mum is ill. || أم كريم مريضة.

Karim: I know. I've got an appointment at three. But we have a meeting today! || أعرف. عندي موعد في الثالثة. لكن عندنا اجتماع اليوم!
? When does Karim see the doctor? || متى يرى كريم الطبيب؟
- at ten || في العاشرة
- at two || في الثانية
- at three * || في الثالثة

Emma: I've got a headache, and my throat hurts. || عندي صداع، وحلقي يؤلمني.
? What's wrong with Emma? || ما بها إيما؟
- Her back and her head hurt. || ظهرها ورأسها يؤلمانها.
- Her head and her throat hurt. * || رأسها وحلقها يؤلمانها.
- She's tired of meetings. || تعبت من الاجتماعات.

Karim: And here's some chicken soup from my mum. It's the best medicine in the world! || وهذا حساء دجاج من أمي. إنه أفضل دواء في العالم!
? What does Karim give Emma? || ماذا يعطي كريم إيما؟
- soup * || حساء
- tablets || أقراص دواء
- a cake || كعكة
~~~

## المهارة: ثلاث خطوات

| الخطوة | ماذا تقول | لماذا |
|---|---|---|
| ١. تعاطف | [[Oh dear! / Oh no! / Poor you!]] | تقول: سمعتك، وأنا أهتم |
| ٢. سؤال قصير أو نصيحة | [[Does it hurt? / You should see a doctor.]] | تُظهر أنك تتابع |
| ٣. عرض أو أمنية | [[Can I get you anything? / Get well soon!]] | تنهي بشيء مفيد |

في الوحدة ٣ تعلمت كيف تسأل من يبدو حزينًا: [[Are you OK? What's wrong?]] الجديد اليوم أن تختار **قوة** التعاطف. لو أخطأت فيها بدوت ساخرًا أو باردًا:

| الخبر | المناسب |
|---|---|
| صغير: صداع، حافلة فاتت | [[Oh dear! / Oh no!]] |
| متوسط: إنفلونزا، ليلة بلا نوم | [[Poor you! / You poor thing!]] |
| كبير: مستشفى، وفاة | [[I'm so sorry to hear that.]] |

**من الرسمي إلى الودود:**

| مع من | قل |
|---|---|
| مدير أو شخص لا تعرفه | [[I'm sorry to hear that. I hope you feel better soon.]] |
| زميل | [[Oh no! Get well soon!]] |
| صديق أو قريب | [[Oh no, you poor thing!]] |

- [[Poor you]] و [[You poor thing]] للأصدقاء والعائلة والزملاء القريبين، لا لمديرك ولا لشخص لا تعرفه.
- في الأخبار الكبيرة لا تكتفِ بـ [[Oh dear]] أو [[Poor you]]: قد تبدوان خفيفتين. ابدأ بـ [[I'm so sorry to hear that]].

**وإذا كنت أنت المريض؟** لا تكتفِ بـ [[Yes]] و [[No]]: قل [[Thanks. / That's very kind of you. / I hope so too.]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Your friend: "I've got a headache." You: "___" || صديقك عنده صداع. رد مناسب لخبر صغير:
- I'm so sorry to hear that. Which hospital?
- Oh dear! Do you want some water? *
- That's great!
> تعاطف خفيف لخبر خفيف، ثم عرض.
? Your manager: "My father is in hospital." You: "___" || مديرك يخبرك أن أباه في المستشفى.
- I'm so sorry to hear that. *
- Oh dear, poor you!
- Get well soon!
> خبر كبير، وشخص رسمي. و [[Get well soon]] تقال للمريض نفسه، لا لابنه.
? "Get well soon!" You're ill. What's your answer? || أنت المريض، وقيلت لك هذه العبارة.
- You too!
- Yes, I'm soon.
- Thanks. That's very kind of you. *
> [[You too]] تعني «وأنت أيضًا»، والآخر ليس مريضًا!
~~~

## كلمات جديدة

~~~words المواساة
poor you | مسكين! يا لك من مسكين | "I can't sleep." "Poor you!" | «لا أستطيع النوم.» «مسكين!»
you poor thing | يا مسكين (أقوى وأدفأ) | You poor thing! Sit down and relax. | يا مسكينة! اجلسي واستريحي.
a throat, throats | حلق | My throat hurts when I drink. | حلقي يؤلمني عندما أشرب.
~~~

## النغمة

- **[[Oh dear ↘]]** ابدأ عاليًا قليلًا وانزل ببطء. اللحن وحده يقول «يا للأسف».
- **[[Poor YOU! ↘]]** الضغط على [[you]]، والصوت دافئ وطويل. إذا قلتها سريعة ومسطّحة ظن السامع أنك تسخر منه.
- **[[poor]]** في بريطانيا /pɔː/ أو /pʊə/، بلا راء في الآخر.
- **[[throat]]** /θrəʊt/ تبدأ بحرف **ث** ثم راء.

## مقارنة بالعربية، والأخطاء الشائعة

- **«سلامتك!»:** لا كلمة واحدة تقابلها. عند أول الخبر [[Oh dear, poor you!]]، وعند الوداع [[Get well soon!]]
- **«ما بك؟»:** قل [[What's wrong?]] أو [[What's the matter?]]، ولا تقل [[What's wrong with you?]] فهي في كثير من المواقف تُسمع «ما مشكلتك أنت؟!»
- **[[I'm sorry]] ليست اعتذارًا هنا:** من يقول [[I'm sorry to hear that]] لم يفعل شيئًا. لا ترد بـ [[It's not your fault]]، بل بـ [[Thank you]].
- **النصائح الكثيرة:** في ثقافتنا نقدّم وصفة لكل مريض. في بريطانيا نصيحة واحدة تكفي، ثم عرض المساعدة.
- **[[Get well soon]]** للمرض، لا للحزن أو الامتحان.

~~~fill Complete the sentences. (أكمل الجمل)
A: I've got the flu. B: Oh no, poor [you/thing]! || أ: عندي إنفلونزا. ب: يا إلهي، مسكين!
A: My mother is in hospital. B: I'm so [sorry] to hear that. || أ: أمي في المستشفى. ب: يؤسفني جدًا سماع ذلك.
Bye, Sam. Stay in bed and [get] well soon! || إلى اللقاء يا سام. ابقَ في السرير، وأتمنى لك الشفاء العاجل!
~~~

~~~order Put the words in order. (رتّب الكلمات)
Don't / worry / about / the / meeting || لا تقلق بشأن الاجتماع
I / hope / you / feel / better / soon. || أتمنى أن تتحسن قريبًا
~~~

## اقرأ: رسالة إيما من البيت

~~~read Emma's e-mail to Karim
Hi Karim, || مرحبًا يا كريم،
Thank you for the soup. It's delicious, and my throat feels better now. || شكرًا على الحساء. إنه لذيذ، وحلقي أفضل الآن.
I've still got a headache, but I can sleep. || ما زال عندي صداع، لكنني أستطيع النوم.
The doctor says I should drink a lot of water and stay at home until Monday. || تقول الطبيبة إنني ينبغي أن أشرب الكثير من الماء وأبقى في البيت حتى الاثنين.
Can you help me with one thing? My keys are on my desk, next to the lamp. Please put them in the cupboard. || هل يمكنك مساعدتي في شيء واحد؟ مفاتيحي على مكتبي بجانب المصباح. ضعها في الخزانة من فضلك.
And I've got a question for your mum: what's in her soup? My sister has a cold now too! || وعندي سؤال لأمك: ماذا في حسائها؟ أختي عندها زكام الآن أيضًا!
Thanks again, Emma || شكرًا مرة أخرى، إيما
? How is Emma now? || كيف حال إيما الآن؟
- She's in hospital. || إنها في المستشفى.
- She feels a little better. * || تشعر بتحسن قليل.
- She can't sleep. || لا تستطيع النوم.
? What does Emma want Karim to do? || ماذا تريد إيما من كريم أن يفعل؟
- put her keys in the cupboard * || أن يضع مفاتيحها في الخزانة
- bring her keys to her house || أن يحضر مفاتيحها إلى بيتها
- buy a lamp || أن يشتري مصباحًا
? Why does she ask about the soup? || لماذا تسأل عن الحساء؟
- She doesn't like it. || لا يعجبها.
- The doctor wants to know. || الطبيبة تريد أن تعرف.
- She wants to make it for her sister. * || تريد أن تصنعه لأختها.
~~~

## قلها بصوتك: خذ دور كريم في اليوم الثاني

قل الجمل وصوتك دافئ وبطيء. ثم تخيّل شخصًا **تعرفه أنت** مريضًا الآن، واتصل به في خيالك: تعاطف، وسؤال، وعرض، وأمنية.

~~~speak
m: Emma, you don't look well. What's wrong? || إيما، لا تبدين بخير. ما بكِ؟
m: Oh no, you poor thing! Is it my cold? || يا إلهي، يا مسكينة! هل هو زكامي؟
m: Don't worry about the meeting. I can go for you! || لا تقلقي بشأن الاجتماع. يمكنني أن أذهب بدلًا منك!
m: Now go home and relax. I hope you feel better soon! || والآن اذهبي إلى البيت واستريحي. أتمنى أن تتحسني قريبًا!
~~~

## إملاء

~~~dictate
m: Not very well. I've got a bad cold.
f: Oh dear, poor you! Does your throat hurt?
f: Thirty-nine? You should see a doctor!
f: Drink a lot of water and stay in bed. Get well soon!
f: Yes, please. But I have a meeting at ten.
~~~

## من الشارع: كلام حقيقي

~~~yt LAYbOaKn8DY CONVERSATION at the DOCTOR and HOSPITAL (Super Easy English 25)
- **اعرف أولًا:** هذه من سلسلة [[Super Easy English]] البطيئة، فهي قريبة من مستواك. وستسمع كلمات طبية جديدة، ولا بأس إن فاتتك.
- **قبل التشغيل:** اكتب ٥ كلمات للجسم و ٣ كلمات للمرض من هذه الوحدة.
- **أثناء المشاهدة:** ضع علامة أمام كل كلمة تسمعها، واكتب أي سؤال يُطرح على المريض.
- **بعد المشاهدة:** اختر جملة قالها المريض، ورد عليها أنت بالخطوات الثلاث: [[Oh dear! … Can I…? … Get well soon!]]
~~~`,
          deep: {
            why: R`في مقياس Conversation من CEFR يستطيع طالب A1 أن «يسأل الناس عن حالهم ويتفاعل مع الأخبار». التفاعل هنا هو بالضبط الخطوة الأولى. وفي الامتحان، إذا قال لك الممتحن [[I don't feel well]]، فجملة تعاطف قبل السؤال تُظهر أنك تتفاعل معه.`,
            how: R`اربط كل خبر بحجمه: صغير، متوسط، كبير. ثم اختر الجملة، وأضف خطوة ثانية وثالثة. وإذا ارتبكت فجملة واحدة تصلح لكل خبر سيئ ولكل شخص: [[I'm sorry to hear that.]]`,
            when: R`بالهاتف والرسائل ووجهًا لوجه. في رسالة لزميل مريض ثلاث جمل تكفي: [[I'm sorry to hear you're ill. Don't worry about work. Get well soon!]] ومع من لا تعرفه جيدًا اترك [[poor you]].`,
            mistakes: R`- [[What's wrong with you?]] قد تبدو هجومًا. الصواب [[What's wrong?]]
- [[Oh dear]] لخبر وفاة: خفيفة جدًا.
- [[You too!]] ردًا على [[Get well soon]].
- [[Poor of you]]: لا [[of]]. وهي ليست عن المال هنا.
- خمس نصائح متتالية دون كلمة تعاطف.`
          },
          try: R`فكّر في آخر شخص قال لك إنه مريض. ماذا قلت له بالعربية؟ اكتب الآن الرسالة نفسها بالإنجليزية في ٣ جمل: تعاطف، ثم عرض، ثم أمنية.`,
          practice: [
            { lvl: 'سريع', t: R`**Small, medium or big? (صغير أم متوسط أم كبير؟)** اختر الرد: [[Oh dear! / You poor thing! / I'm so sorry to hear that.]] (١) [[My cat is dead.]] من زميل لا تعرفه جيدًا (٢) [[I haven't got my umbrella, and it's wet outside.]] (٣) [[I've got the flu, and I can't eat or sleep.]] من صديقتك`,
              done: R`٣ إجابات، كل عبارة مرة`,
              sol: R`**الإجابات:** (١) [[I'm so sorry to hear that.]] موت حيوان يعيش مع الأسرة خبر كبير هنا، ولا يُستهان به. (٢) [[Oh dear!]] إزعاج صغير. (٣) [[You poor thing!]] مرض متعب، وصديقة قريبة.` },
            { lvl: 'سريع', t: R`**Put in order. (رتّب المحادثة)** (أ) [[Thanks. I hope so too.]] (ب) [[Oh no, poor you! Can I get you anything?]] (ج) [[I've got a bad cough.]] (د) [[No, thanks. I've got my medicine.]] (هـ) [[OK. I hope you feel better soon.]] (و) [[Hi, Ben. What's wrong?]]`,
              done: R`٦ أسطر، تبدأ بسؤال وتنتهي بشكر`,
              sol: R`**الترتيب:** و، ج، ب، د، هـ، أ.

~~~en Mona=f Ben=m
Mona: Hi, Ben. What's wrong? || مرحبًا يا بن. ما بك؟
Ben: I've got a bad cough. || عندي سعال شديد.
Mona: Oh no, poor you! Can I get you anything? || يا إلهي، مسكين! هل أحضر لك شيئًا؟
Ben: No, thanks. I've got my medicine. || لا، شكرًا. عندي دوائي.
Mona: OK. I hope you feel better soon. || حسنًا. أتمنى أن تتحسن قريبًا.
Ben: Thanks. I hope so too. || شكرًا. أتمنى ذلك أيضًا.
~~~` },
            { lvl: 'تطبيق', t: R`**Complete with three steps. (أكمل بالخطوات الثلاث)** اكتب ردًا من ٣ جمل لكل خبر: (١) صديقك: [[I've got a headache, and I have an exam today.]] (٢) زميلتك: [[My back hurts, and I can't sit.]]`,
              done: R`في كل رد: تعاطف، ثم سؤال أو نصيحة بـ [[should]]، ثم عرض أو أمنية`,
              sol: R`~~~en
Oh dear, poor you! Have you got any tablets? Would you like some water? || (١) يا للأسف، مسكين! هل عندك أقراص دواء؟ هل تود بعض الماء؟
Oh no, you poor thing! You should see a doctor. Can I carry your bag? || (٢) يا إلهي، يا مسكينة! ينبغي أن تري طبيبًا. هل أحمل حقيبتك؟
~~~

**يصح أيضًا:** أي نصيحة وأي عرض مناسبين، بشرط أن يأتي التعاطف أولًا.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[Get well sooner!]] (٢) [[What's wrong with you?]] لزميلة حزينة (٣) [[I hope you to feel better.]] (٤) [[You should to stay in bed.]] (٥) [[A: Get well soon! B: You too!]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
Get well soon! || (١) أتمنى لك الشفاء العاجل! (عبارة ثابتة)
What's wrong? || (٢) ما بكِ؟ (بلا with you)
I hope you feel better. || (٣) أتمنى أن تتحسن. (جملة عادية بعد hope)
You should stay in bed. || (٤) ينبغي أن تبقى في السرير. (الفعل وحده بعد should)
Thanks! || (٥) شكرًا! (الآخر ليس مريضًا)
~~~` },
            { lvl: 'تحدي', t: R`**Write a voice message and a reply. (اكتب رسالة صوتية وردًا)** مدربتك في الصالة الرياضية كسرت ذراعها. اكتب لها رسالة من ٥ جمل: تحية، وتعاطف مناسب، وسؤال، وعرض، وأمنية. ثم اكتب ردها في ٣ جمل.`,
              done: R`التعاطف مناسب لخبر كبير، والعرض بـ [[can]] أو [[would you like]]، وردّها فيه شكر`,
              sol: R`**نموذج:**

~~~en You=m Trainer=f
You: Hi, Anna. This is Omar. || مرحبًا يا آنا. أنا عمر.
You: I'm so sorry to hear about your arm. || يؤسفني جدًا ما حدث لذراعك.
You: Does it hurt a lot? || هل تؤلمك كثيرًا؟
You: I can do your shopping this week. || يمكنني أن أقوم بالتسوق لك هذا الأسبوع.
You: Get well soon! || أتمنى لك الشفاء العاجل!
Trainer: Thank you, Omar. That's very kind of you. || شكرًا يا عمر. هذا لطف كبير منك.
Trainer: It hurts at night, but I'm OK. || تؤلمني في الليل، لكنني بخير.
Trainer: And I'd love some help with the shopping! || وسأكون سعيدة ببعض المساعدة في التسوق!
~~~

**قيّم نفسك من ٥:** (١) لم تكتفِ بـ [[Oh dear]] أو [[Poor you]] لذراع مكسورة. (٢) [[Get well soon]] في الآخر. (٣) العرض محدد: ماذا ستفعل؟ (٤) ردّها ليس [[You too]]. (٥) قرأت الرسالة بصوت دافئ.` },
          ],
          ref: [
            { t: "CEFR Companion Volume 2020: Conversation، يتفاعل مع الأخبار في A1 (ص ٧٣–٧٤)", url: "https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4" },
            { t: "Cambridge Dictionary: poor (you poor thing)", url: "https://dictionary.cambridge.org/dictionary/english/poor" },
            { t: "Cambridge Grammar: Oh (Oh dear, Oh no)", url: "https://dictionary.cambridge.org/grammar/british-grammar/oh" },
          ]
        },
        {
          cmd: "Exam: at the doctor's",
          title: "تدريب الامتحان: مواعيد، وتعليمات الدواء، وتمثيل أدوار",
          pre: ["ena1/My back hurts", "ena1/I'd like to see a doctor", "ena1/Take one tablet twice a day", "ena1/Help! Call an ambulance!", "ena1/You need more exercise"],
          desc: R`**Pearson Section 7**: تقرأ نصًّا وتكمل منه ٧ فراغات في ملاحظات (٧ درجات). و **LanguageCert Speaking Part 2**: تمثيل أدوار في موقفين على الأقل، واحد يبدؤه الممتحن وواحد تبدؤه أنت. والاثنان هنا في موضوع الصحة.`,
          teach: R`## شكل كل جزء

| | ماذا تفعل | الدرجات أو الوقت |
|---|---|---|
| Pearson Section 7 (قراءة) | نص واحد، وتحته ملاحظات ينقصها ٧ أجزاء | ٧ درجات، درجة لكل فراغ |
| LanguageCert Speaking Part 2 | موقفان على الأقل، ونحو ٤ تبادلات في كل واحد | جزء من مقابلة مدّتها ٦ دقائق |

في Section 7 قد يكون النص رسالة أو بريدًا إلكترونيًا أو إعلانًا أو مقالًا أو صفحة موقع. والفراغ إمّا صحيح وإمّا خطأ، ولا نصف درجة.

وقد حللت تمرينًا يشبهه في [[Exam: my day]]، لكن المصدر هناك كان **صوتًا** (Section 3). أما هنا فالمصدر أمامك، والوقت في يدك، فالخطأ فيه يكون في الإملاء أو من الاستعجال.

كلمة واحدة جديدة ستقابلها في النص:

~~~words
an interview, interviews | مقابلة (عمل)، أو لقاء صحفي | I have a job interview at ten. | لديّ مقابلة عمل في العاشرة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In Section 7, you read a text and complete the ___. || في Section 7 تقرأ نصًّا وتكمل ___ التي تحته.
- notes *
- pictures
- situations
> تحت النص ملاحظات ينقصها ٧ أجزاء، ودرجة لكل فراغ.
? In LanguageCert Speaking Part 2, there are two ___ or more. || في LanguageCert Speaking Part 2 تمثيل أدوار في اثنين أو أكثر من ___.
- situations *
- texts
- pictures
> Part 2 تمثيل أدوار في موقفين على الأقل.
~~~

## Section 7: الطريقة في ٤ خطوات

1. **اقرأ الملاحظات أولًا**، لا النص. واكتب بجانب كل فراغ نوعه: رقم؟ مكان؟ مهنة؟ وقت؟
2. اقرأ النص كله مرة واحدة، دون أن تكتب.
3. عُد إلى الفراغات بالترتيب. المعلومات في النص غالبًا بالترتيب نفسه.
4. **انقل حرفيًا**: الإملاء نفسه، والـ [[s]] نفسها. ثم اقرأ الملاحظة كلها: هل لها معنى؟

## اقرأ النص

~~~en An interview with a nurse
f: My name is Salma Fathy, and I'm a nurse at City Hospital in Leeds. || اسمي سلمى فتحي، وأنا ممرّضة في مستشفى سيتي في ليدز.
f: I work four days a week. I start at seven in the morning, and I go home at half past seven in the evening. || أعمل أربعة أيام في الأسبوع. أبدأ في السابعة صباحًا، وأعود إلى البيت في السابعة والنصف مساءً.
f: I work with children. Some of them are afraid, so I always have a toy in my bag. || أعمل مع الأطفال. بعضهم يكون خائفًا، لذلك تكون معي دائمًا لعبة في حقيبتي.
f: I walk a lot at work, and my feet often hurt. Good shoes are very important! || أمشي كثيرًا في العمل، وكثيرًا ما تؤلمني قدماي. الحذاء الجيد مهم جدًا!
f: On my free days I swim, and I cook healthy food for the week. || في أيام إجازتي أسبح، وأطبخ أكلًا صحيًا للأسبوع.
f: My advice? Wash your hands with soap, and sleep eight hours a night. || نصيحتي؟ اغسل يديك بالصابون، ونَم ثماني ساعات في الليلة.
~~~

والملاحظات:

| الملاحظة | نوع الفراغ | الإجابة |
|---|---|---|
| [[Name: Salma Fathy. Job: (1) …]] | مهنة | [[nurse]] |
| [[She works (2) … days a week.]] | رقم | [[four]] |
| [[She starts work at (3) …]] | وقت | [[seven]] |
| [[She has a (4) … in her bag for the children.]] | شيء | [[toy]] |
| [[Her (5) … often hurt.]] | جمع، جزء من الجسم | [[feet]] |
| [[In her free time she cooks and (6) …]] | فعل بـ [[s]] | [[swims]] |
| [[Her advice: use (7) … and sleep well.]] | شيء لا يُعَدّ | [[soap]] |

**٣ فخاخ في هذا النص:**

- الفراغ ٣: فيه وقتان، [[seven]] و [[half past seven]]. والملاحظة تقول **starts**.
- الفراغ ٦: النص يقول [[I swim]]، والملاحظة [[she]]. إذن يجب أن تضيف [[s]]: [[swims]]. ولهذا تأتي بعد «انقل حرفيًا» خطوة «اقرأ الملاحظة».
- الفراغ ٥: [[hurt]] دون [[s]] تخبرك أن الكلمة جمع: [[feet]] لا [[foot]].

~~~fill Complete the notes about Salma. (أكمل الملاحظات عن سلمى)
Salma works at City [Hospital] in Leeds. || تعمل سلمى في مستشفى سيتي في ليدز.
She goes home at half past [seven/7]. || تعود إلى البيت في السابعة والنصف.
Some children are [afraid]. || بعض الأطفال خائفون.
Good [shoes] are very important. || الحذاء الجيد مهم جدًا.
~~~

## Speaking Part 2: تمثيل أدوار

يقول الممتحن الموقف بصوته. وفي أحد الموقفين سيقول لك [[You start]] = ابدأ أنت.

~~~en Examiner=m Dina=f الموقف الأول: الممتحن يبدأ
Examiner: I'm a doctor. You aren't well. I'll start. Good morning. What's the problem? || أنا طبيب. وأنتِ لستِ بخير. سأبدأ أنا. صباح الخير. ما المشكلة؟
Dina: Good morning, doctor. I have a bad headache. || صباح الخير يا دكتور. عندي صداع شديد.
Examiner: Do you have a temperature? || هل عندك حرارة؟
Dina: No, I don't. But I can't sleep. || لا. لكنني لا أستطيع أن أنام.
Examiner: How much coffee do you drink? || كم من القهوة تشربين؟
Dina: Five or six cups a day. || خمسة أو ستة فناجين في اليوم.
Examiner: That's too much. Drink less coffee. || هذا أكثر من اللازم. اشربي قهوة أقل.
Dina: OK. Thank you, doctor. || حسنًا. شكرًا يا دكتور.
~~~

~~~en Examiner=m Dina=f الموقف الثاني: أنت تبدأ
Examiner: I work at a chemist's. You want something for your son. You start. || أنا أعمل في صيدلية. وأنتِ تريدين شيئًا لابنك. ابدئي أنتِ.
Dina: Hello. Do you have anything for a cough, please? It's for my son. || أهلًا. هل عندكم شيء للسعال من فضلك؟ إنه لابني.
Examiner: How old is he? || كم عمره؟
Dina: He's five. || عمره خمس سنوات.
Examiner: This one is good for children. || هذا جيد للأطفال.
Dina: How often should he take it? || كم مرة ينبغي أن يأخذه؟
Examiner: Twice a day, after food. || مرتين في اليوم، بعد الأكل.
Dina: Twice a day, after food. Great. How much is it? || مرتين في اليوم، بعد الأكل. رائع. بكم هو؟
Examiner: It's five pounds. || الثمن خمسة جنيهات.
Dina: Here you are. Thank you. Goodbye! || تفضّل. شكرًا. مع السلامة!
~~~

| ما يرفع الدرجة | أين فعلته دينا؟ |
|---|---|
| معلومة إضافية بعد الرد | [[But I can't sleep.]] |
| سؤال منك | [[How often should he take it?]] |
| تكرار ما فهمته | [[Twice a day, after food.]] |
| تحية وشكر | في أول كل موقف وآخره |

**إذا لم تفهم الموقف:** [[Sorry, can you repeat that, please?]] مقبولة تمامًا. ما يضيّع الدرجة هو السكوت.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? How ___ should he take it? || كم مرة ينبغي أن يأخذه؟
- often *
- much
- many
> عدد المرات: [[How often]].
? Sorry, can you ___ that, please? || لم تفهم ما قاله الممتحن، وتريد أن تسمعه مرة أخرى.
- repeat *
- again
- return
> [[repeat]] = يعيد الكلام.
~~~

## تطلب شيئًا وتعطي شيئًا

هذا معيار من معايير CEFR وحده، وليس للامتحان فقط: في أي عمل مع شخص آخر تقول [[Can you pass me …?]] و [[Here you are]].

~~~en
Can you pass me that towel, please? || هل يمكنك أن تناولني تلك المنشفة من فضلك؟
Here you are. || تفضّل.
Can you bring me some water? || هل يمكنك أن تحضر لي قليلًا من الماء؟
Of course. Here's your water. || بالطبع. تفضّل الماء.
Do you need a pen? || هل تحتاج إلى قلم؟
Yes, please. Thanks. || نعم من فضلك. شكرًا.
~~~

| | تطلب | تعطي |
|---|---|---|
| شيء قريب منه | [[Can you pass me …?]] | [[Here you are.]] |
| شيء بعيد | [[Can you bring me …?]] | [[Here's your …]] |
| شيء تستعمله قليلًا | [[Can I use your …?]] | [[Yes, of course.]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Can you pass me the soap, please? B: ___ || أ: هل يمكنك أن تناولني الصابون من فضلك؟
- Here you are. *
- You're welcome.
- It's a soap.
> عندما تعطي شيئًا تقول [[Here you are]].
? Can I ___ your pen for a minute? || تريد قلم زميلك دقيقة ثم تعيده إليه.
- use *
- bring
- pass
> شيء تستعمله ثم تعيده: [[Can I use your …?]]
~~~

## الوقت في الامتحان

Section 7 جزء من ٩ أجزاء في ساعة وربع. إذا توقّفت عند فراغ، فضع عليه علامة وأكمل، ثم ارجع إليه بعد أن تنتهي مما بعده. ولا تترك فراغًا دون إجابة: الإجابة الخطأ لا يُخصم بسببها شيء.

## قلها بصوتك

~~~speak
What's the problem? || ما المشكلة؟
I have a bad headache, and I can't sleep. || عندي صداع شديد، ولا أستطيع أن أنام.
Do you have anything for a cough, please? || هل عندكم شيء للسعال من فضلك؟
Can you pass me that towel, please? || هل يمكنك أن تناولني تلك المنشفة من فضلك؟
Sorry, can you repeat that, please? || عفوًا، هل يمكنك أن تعيد من فضلك؟
~~~

## إملاء

~~~dictate
She works four days a week.
f: My feet often hurt after work.
m: How often should he take it?
Can you bring me some water?
I have a job interview on Monday.
~~~

## استمع وأجب

~~~hear
f: Hello, this is River Street Clinic. Your appointment is now on Thursday at twenty to three, not on Tuesday. || أهلًا، معك عيادة شارع ريفر. موعدك الآن يوم الخميس في الثالثة إلا عشرين دقيقة، لا يوم الثلاثاء.
? When is the appointment? || متى الموعد؟
- Tuesday, 2:40 || الثلاثاء، ٢:٤٠
- Thursday, 2:40 * || الخميس، ٢:٤٠
- Thursday, 3:20 || الخميس، ٣:٢٠

m: Can you pass me that box, please? || هل يمكنك أن تناوليني تلك العلبة من فضلك؟
? Choose the answer. || اختر الرد.
- Yes, I have. || نعم، عندي.
- Here you are. * || تفضّل.
- It's a box. || إنها علبة.

f: I have an interview tomorrow, and I have a cold! || عندي مقابلة غدًا، وعندي زكام!
m: Oh no! You should go to bed early. || يا للأسف! ينبغي أن تنامي مبكرًا.
? What is the advice? || ما النصيحة؟
- Take a tablet. || خذي قرصًا.
- Change the interview. || غيّري موعد المقابلة.
- Go to bed early. * || نامي مبكرًا.
~~~`,
          deep: {
            why: R`Section 7 يقيس شيئًا ستفعله كل يوم: تستخرج من بريد إلكتروني أو ورقة المعلومة التي تحتاج إليها وتكتبها في مكان آخر. موعد، أو جرعة، أو عنوان. وتمثيل الأدوار هو ما سيحدث في عيادة حقيقية، لكن الممتحن ألطف.`,
            how: R`في القراءة: **نوع الفراغ قبل النص**. إذا عرفت أنك تبحث عن رقم، فستلتقطه عينك في ٣ ثوانٍ. وفي الكلام: قبل أن تردّ، جهّز في ذهنك سؤالًا واحدًا ستسأله. الردود وحدها تجعل الممتحن هو الذي يعمل.`,
            when: R`الطريقة نفسها لأي نص وأي استمارة: عقد شقة، أو تذكرة، أو وصفة طبية. و [[Here you are]] في كل مرة تعطي فيها شيئًا لشخص، في أي مكان في العالم.`,
            mistakes: R`- تنقل [[I swim]] كما هي بجانب [[she]]: يجب [[swims]].
- تكتب جملة كاملة في الفراغ: الكلمة الناقصة فقط.
- خطأ إملائي في كلمة أمامك في النص: هذه أغلى درجة تضيع.
- تأخذ أول رقم تراه: انظر عمّ تسأل الملاحظة.
- في تمثيل الأدوار: [[Yes.]] ثم تسكت. أضف معلومة.
- [[Give me the towel]]: [[Can you pass me the towel, please?]]
- [[Take it]] وأنت تعطي شيئًا لشخص: [[Here you are]].`
          },
          try: R`خذ أي بريد إلكتروني إنجليزي وصلك (حجز، أو متجر، أو إشعار)، واصنع منه ٥ ملاحظات ناقصة ليحلّها شخص آخر. من يصنع الفراغات يتعلّم أكثر ممن يملؤها.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the type of word for each gap. (اكتب نوع الكلمة في كل فراغ)** دون أي نص، قل عمّ ستبحث: (١) [[Doctor's name: …]] (٢) [[Take … tablets a day.]] (٣) [[The clinic is next to the …]] (٤) [[The clinic is closed on …]] (٥) [[He … football twice a week.]]`,
              done: R`٥ أنواع، ومثال لكل واحد`,
              sol: R`~~~en
Doctor's name: Reid || (١) اسم الطبيب: ريد. (اسم علم، بحرف كبير)
Take three tablets a day. || (٢) خذ ثلاثة أقراص في اليوم. (رقم)
The clinic is next to the bank. || (٣) العيادة بجانب البنك. (مكان، مفرد)
The clinic is closed on Sundays. || (٤) العيادة مغلقة أيام الأحد. (يوم، بحرف كبير)
He plays football twice a week. || (٥) يلعب كرة القدم مرتين في الأسبوع. (فعل بـ s)
~~~

**الكلمة التي قبل الفراغ تخبرك بكل شيء:** [[on]] ← يوم، و [[the]] ← اسم، و [[He]] ← فعل بـ [[s]].` },
            { lvl: 'تطبيق', t: R`**Read and complete the notes. (اقرأ وأكمل الملاحظات)** Section 7 كامل (٧ درجات، ٧ دقائق). اقرأ صفحة العيادة، وأكمل الملاحظات. كل فراغ كلمة أو رقم:

> [[Welcome to Park Clinic. We are in Hill Road, opposite the library. We have three doctors and two nurses. The clinic is open from Monday to Friday, from half past eight to six. On Saturdays we are open in the morning only. To see a doctor, call 07700 900452 or use our website. Please arrive ten minutes before your appointment, and bring your passport on your first visit. There is free parking behind the building.]]

[[Park Clinic: opposite the (1) … / Doctors: (2) … / Closes at (3) … on weekdays / On Saturdays: open in the (4) … / Arrive (5) … minutes early / First visit: bring your (6) … / Parking: (7) … the building]]`,
              done: R`٧ إجابات بإملاء صحيح في ٧ دقائق`,
              sol: R`~~~en
opposite the library || (١) مقابل المكتبة. (مكان بعد the)
three doctors || (٢) ثلاثة أطباء. (لا two: هذا عدد الممرّضات)
closes at six || (٣) تغلق في السادسة. (لا half past eight: هذا وقت الفتح)
open in the morning || (٤) مفتوحة في الصباح. (Saturdays … in the morning only)
arrive ten minutes early || (٥) تحضر قبل الموعد بعشر دقائق. (before صارت early)
bring your passport || (٦) أحضر جواز سفرك. (on your first visit)
behind the building || (٧) خلف المبنى. (حرف المكان نفسه هو المطلوب)
~~~

**الإجابات:** (١) [[library]] (٢) [[three]] (٣) [[six]] (٤) [[morning]] (٥) [[ten]] (٦) [[passport]] (٧) [[behind]].

**الترجمة إذا احتجت إليها:** «مرحبًا بكم في عيادة بارك. نحن في شارع هيل، مقابل المكتبة. لدينا ثلاثة أطباء وممرّضتان. العيادة مفتوحة من الاثنين إلى الجمعة، من الثامنة والنصف إلى السادسة. وأيام السبت نفتح في الصباح فقط. لزيارة الطبيب، اتصل بالرقم 07700 900452 أو استخدم موقعنا. من فضلك احضر قبل موعدك بعشر دقائق، وأحضر جواز سفرك في زيارتك الأولى. ويوجد موقف سيارات مجاني خلف المبنى.»

**كلمة [[weekdays]]** (أيام العمل في الأسبوع) ليست في النص: فيه [[from Monday to Friday]]. كثيرًا ما تقول الملاحظات الشيء نفسه بكلمات أخرى.` },
            { lvl: 'تطبيق', t: R`**Write the sentence. (اكتب الجملة)** اطلب أو ردّ: (١) تريد الماء الذي بجانب زميلك. (٢) طلب منك زميلك قلمًا، وأنت تعطيه إيّاه. (٣) تريد أن تستخدم هاتف شخص دقيقة. (٤) تحتاج أن يحضر لك شخص كرسيًا من الغرفة الأخرى. (٥) قال لك شخص [[Here you are]].`,
              done: R`٥ جمل، والطلبات كلها فيها [[please]]`,
              sol: R`~~~en
Can you pass me the water, please? || (١) هل يمكنك أن تناولني الماء من فضلك؟ (pass: قريب منه)
Here you are. || (٢) تفضّل. (لا Take it)
Can I use your phone for a minute, please? || (٣) هل يمكنني أن أستخدم هاتفك دقيقة من فضلك؟ (use: وسأعيده)
Can you bring me a chair, please? || (٤) هل يمكنك أن تحضر لي كرسيًا من فضلك؟ (bring: من مكان آخر)
Thank you very much. || (٥) شكرًا جزيلًا.
~~~

**في (٥):** [[Thank you]] و [[Thanks]] صحيحتان أيضًا. والخطأ أن تردّ بـ [[Here you are]] مرة أخرى: هذه يقولها من يعطي، لا من يأخذ.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** هذه ٥ إجابات لطالب في ملاحظات سلمى: (١) [[She works for days a week.]] (٢) [[She starts work at half past seven.]] (٣) [[Her foot often hurt.]] (٤) [[In her free time she cooks and swim.]] (٥) [[Her advice: use soup and sleep well.]]`,
              done: R`٥ تصحيحات، وسبب كل واحد`,
              sol: R`~~~en
She works four days a week. || (١) تعمل أربعة أيام في الأسبوع. (four رقم، و for حرف جرّ: النطق نفسه)
She starts work at seven. || (٢) تبدأ العمل في السابعة. (السابعة والنصف وقت العودة إلى البيت)
Her feet often hurt. || (٣) كثيرًا ما تؤلمها قدماها. (hurt دون s = جمع)
In her free time she cooks and swims. || (٤) في وقت فراغها تطبخ وتسبح. (she → s)
Her advice: use soap and sleep well. || (٥) نصيحتها: استخدم الصابون ونَم جيدًا. (soup حساء!)
~~~

**أربع من هذه الإجابات فهمت النص فهمًا صحيحًا**، وخسرت درجاتها بسبب الإملاء أو شكل الكلمة. والثانية وحدها أخذت الوقت الخطأ. آخر دقيقة في Section 7 للإملاء والـ [[s]] فقط.` },
            { lvl: 'تحدي', t: R`**Do a role play in two situations. (مثّل الأدوار في موقفين)** مثل LanguageCert Part 2. سجّل الدورين أو مثّلهما مع شخص آخر: (أ) الممتحن طبيب أسنان وسيبدأ: سنّك تؤلمك. (ب) أنت تبدأ: في استقبال عيادة، تريد أن تغيّر موعدك. في كل موقف ٤ تبادلات، وسؤال واحد منك على الأقل.`,
              done: R`موقفان × ٤ تبادلات، وسؤال منك في كل واحد، ولا ردّ من كلمة واحدة`,
              sol: R`~~~en Examiner=f Adam=m (أ) طبيبة الأسنان
Examiner: Good afternoon. What's the problem? || مساء الخير. ما المشكلة؟
Adam: Hello. I have a bad toothache. || أهلًا. عندي ألم شديد في سنّي.
Examiner: Where does it hurt? || أين يؤلمك؟
Adam: Here, on the left. It hurts when I drink cold water. || هنا، على اليسار. يؤلمني عندما أشرب ماءً باردًا.
Examiner: Open your mouth, please. Yes, I can see the problem. || افتح فمك من فضلك. نعم، أرى المشكلة.
Adam: Is it very bad? || هل الأمر خطير؟
Examiner: No, it isn't. But you need to come again on Friday. || لا. لكنك تحتاج أن تأتي مرة أخرى يوم الجمعة.
Adam: On Friday. OK. What time, please? || يوم الجمعة. حسنًا. في أيّ ساعة من فضلك؟
~~~

~~~en Examiner=f Adam=m (ب) الاستقبال
Adam: Hello. I have an appointment on Monday, but I can't come. || أهلًا. عندي موعد يوم الاثنين، لكنني لا أستطيع أن آتي.
Examiner: OK. What's your name, please? || حسنًا. ما اسمك من فضلك؟
Adam: Adam Said. S-A-I-D. Is there an appointment on Wednesday? || آدم سعيد. S-A-I-D. هل يوجد موعد يوم الأربعاء؟
Examiner: Yes, at quarter to ten or at five o'clock. || نعم، في العاشرة إلا ربعًا أو في الخامسة.
Adam: Five o'clock is perfect, because I work in the morning. || الخامسة مناسبة جدًا، لأنني أعمل في الصباح.
Examiner: OK. Wednesday at five. || حسنًا. الأربعاء في الخامسة.
Adam: Wednesday at five. Thank you for your help. Goodbye. || الأربعاء في الخامسة. شكرًا على مساعدتك. مع السلامة.
~~~

| قيّم نفسك (من ١٢ كما في الامتحان: ٤ معايير × ٣) | من ٠ إلى ٣ |
|---|---|
| أنجزت المهمة وربطت كلامك: قلت المشكلة وسألت | |
| القواعد: صحيحة ومتنوّعة ([[have a]] و [[does it]] و [[at / on]]) | |
| الكلمات: مناسبة للموقف ومتنوّعة | |
| النطق والسرعة: مفهوم من المرة الأولى | |

**إذا حصلت على أقل من ٢ في أي معيار:** أعد ذلك الموقف وحده غدًا، بمشكلة مختلفة.` },
          ],
          ref: [
            { t: "Pearson English International Certificate A1: Section 7، Text, note completion (ص ١٦)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf" },
            { t: "LanguageCert Spoken ESOL handbook: Preliminary A1، Speaking Part 2", url: "https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
            { t: "CEFR Companion volume: Goal-oriented co-operation، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ],
        },
      ]
    },
]);
