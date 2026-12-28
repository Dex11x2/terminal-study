MORE("ena1", [
  {
    t: "في الفصل (In the classroom)",
    l: 1,
    n: R`أول حصة بالإنجليزية: يشير المعلّم إلى شيء ويسأل عن اسمه، ويقول لك افتح الكتاب، وأنت لم تفهم كلمة وتريد أن يعيدها. تعطيك هذه الوحدة أسماء الأشياء التي حولك وألوانها ولمن هي، والتعليمات، وجمل الإنقاذ عندما لا تفهم. هذا الكلام ينفعك في أي دورة، وفي العمل، وأمام الممتحن.`,
    goal: [R`أن تسأل عن أي شيء بـ [[What's this?]]، وتسمّيه بشكل صحيح بـ [[a]] أو [[an]] أو بالجمع`, R`أن تصف شيئًا بلونه وحجمه، قريبًا ([[this / these]]) أو بعيدًا ([[that / those]])`, R`أن تنفّذ تعليمات الفصل والامتحان، وتعطي تعليمات بسيطة بأدب`, R`ألّا تتوقف عندما لا تفهم: تطلب الإعادة، والبطء، والمعنى، والكتابة`, R`أن تقول لمن هذا الشيء بـ [[my]] و [[mine]] و [[Sara's]]`, R`أن تكتب جملة تسمعها حرفيًا، وتختار أنسب رد، كما في امتحان Pearson و LanguageCert`],
    time: "نحو ٨ ساعات: ساعة لكل درس، والباقي للتمارين والمهام والتسجيل",
    pre: ["ena1/Exam: introduce yourself"],
    projects: [
      { lvl: 'صغير', t: R`البيت بالإنجليزية`, what: R`اكتب ١٢ ورقة صغيرة والصقها على أشياء في بيتك أو مكتبك: الاسم بـ [[a]] أو [[an]]، وتحته جمعه. ثم تجوّل بينها، وقل عن كل شيء جملة بلونه أو حجمه.`,
        done: R`١٢ ورقة، فيها اثنتان على الأقل بـ [[an]]، واثنتان جمعهما بـ [[es]] أو [[ies]]، و ١٢ جملة بصوت عالٍ`,
        sol: R`**نموذج للأوراق:**

| الورقة | الجمع | الورقة | الجمع |
|---|---|---|---|
| [[a door]] | [[doors]] | [[a window]] | [[windows]] |
| [[a table]] | [[tables]] | [[a chair]] | [[chairs]] |
| [[a desk]] | [[desks]] | [[a book]] | [[books]] |
| [[a box]] | [[boxes]] | [[a dictionary]] | [[dictionaries]] |
| [[a key]] | [[keys]] | [[an umbrella]] | [[umbrellas]] |
| [[an old phone]] | [[old phones]] | [[a watch]] | [[watches]] |

~~~en وأنت تتجوّل بينها
This is a door. It's white. || هذا باب. إنه أبيض.
This is a big brown table. || هذه طاولة بنية كبيرة.
These are my keys. They're small. || هذه مفاتيحي. إنها صغيرة.
That's an old umbrella. It's dark blue. || تلك مظلة قديمة. لونها أزرق داكن.
~~~

**لماذا الأوراق:** سترى الكلمة عشرين مرة في اليوم في مكانها، دون أن تجلس لتحفظها. اتركها أسبوعًا، ثم انزع ورقة كل يوم وقل اسم الشيء دونها.

**الخطأ الشائع:** أن تكتب [[door]] وحدها. الـ [[a]] جزء من الكلمة، فاحفظهما معًا. و [[watch]] (ساعة يد) جمعها [[watches]] لأن آخرها [[ch]].` },
      { lvl: 'صغير', t: R`بطاقة الإنقاذ`, what: R`بطاقة بحجم بطاقة الهوية، تضعها في المحفظة أو خلفية للهاتف: ٨ جمل إنقاذ تختارها أنت، كل واحدة بجانبها موقفها بكلمة عربية. احفظها، ثم اطلب من شخص أن يقول لك الموقف، وأجب خلال ٣ ثوانٍ.`,
        done: R`٨ جمل مختلفة، وأجبت عن ٨ مواقف بترتيب مختلط في أقل من نصف دقيقة`,
        sol: R`~~~en البطاقة
Sorry? || عفوًا؟ (لم أسمع)
Can you say that again, please? || هل يمكنك أن تقولها مرة أخرى من فضلك؟ (أريد الجملة كلها)
Slowly, please. || ببطء من فضلك. (يتكلم بسرعة)
Sorry, what number? || عفوًا، أي رقم؟ (جزء ناقص)
What does this word mean? || ما معنى هذه الكلمة؟ (كلمة جديدة)
How do you spell that? || كيف تُكتب؟ (تهجئة)
Can you write that, please? || هل يمكنك أن تكتبها من فضلك؟ (كتابة)
Can you help me, please? || هل يمكنك أن تساعدني من فضلك؟ (مساعدة)
~~~

**لماذا ٨ فقط:** البطاقة للحظة التي يفرغ فيها ذهنك. إذا كان عليها عشرون جملة فلن تجد شيئًا.

**لماذا هذا الترتيب:** من الأقصر إلى الأطول. [[Sorry?]] تعطيك ثانيتين تفكّر فيهما في الجملة التالية.

**الخطأ الشائع:** أن تكتب [[What means…?]] على البطاقة وتحفظها خطأً. راجعها على درس [[Sorry, I don't understand]] قبل أن تطبعها.` },
      { lvl: 'متوسط', t: R`قوانين الفصل`, what: R`اصنع ورقة تُعلَّق على باب فصل أو مكتبة أو مكتب: عنوان، و ٥ أوامر، و ٥ جمل بـ [[Do not]]. ثم سجّلها بصوتك كأنك المعلّم في أول يوم، ولكن بـ [[Don't]] و [[please]].`,
        done: R`١٠ تعليمات تبدأ كلها بالفعل أو بـ [[Do not]]، ونسختان: مكتوبة رسمية، ومنطوقة بأدب`,
        sol: R`**الورقة:**

| [[PLEASE]] | [[DO NOT]] |
|---|---|
| [[Be ready at nine.]] | [[Do not open the windows.]] |
| [[Bring your book and a pen.]] | [[Do not write on the desks.]] |
| [[Close the door.]] | [[Do not use your phone.]] |
| [[Be quiet.]] | [[Do not eat in class.]] |
| [[Ask questions!]] | [[Do not sit on the tables.]] |

**وبصوت المعلّم:**

~~~en Mr_Baker=m
Mr_Baker: Good morning, class. Welcome! || صباح الخير أيها الطلاب. أهلًا بكم!
Mr_Baker: Please close the door, and sit down. || أغلقوا الباب واجلسوا من فضلكم.
Mr_Baker: Please don't write on the desks. || لا تكتبوا على المكاتب من فضلكم.
Mr_Baker: Don't open the windows, please. It's cold. || لا تفتحوا النوافذ من فضلكم. الجو بارد.
Mr_Baker: Ask questions! Say "Sorry, I don't understand". It isn't a problem. || اسألوا! قولوا «عفوًا، لا أفهم». هذه ليست مشكلة.
Mr_Baker: OK. Are you ready? || حسنًا. هل أنتم مستعدون؟
~~~

**لماذا نسختان:** الكلام نفسه، والمكان غيّر شكله. على الباب [[Do not]] كاملة ودون كلام كثير. وبالصوت [[Don't]] و [[please]]، وإلا بدوت كأنك تصرخ.

**الخطأ الشائع:** أن تخلط الأمر بالجملة العادية: [[You close the door]]. القانون يبدأ بالفعل.` },
      { lvl: 'متوسط', t: R`غرفتي في دقيقة`, what: R`اختر غرفة أو مكتبًا، واكتب عنه ٨ جمل: الأشياء، وألوانها وحجمها، وأين هي، ولمن هي. ثم أعطِ النص لشخص آخر (أو ارجع إليه بعد يومين)، وارسم الغرفة من الكلام فقط، وقارن.`,
        done: R`٨ جمل فيها ٤ ألوان، و ٣ كلمات للمكان، وجملتان للملكية، والرسم قريب من الحقيقة`,
        sol: R`**نموذج:**

~~~en Dina=f
Dina: This is our classroom. It's big and white. || هذا فصلنا. إنه كبير وأبيض.
Dina: The door is green, and the two windows are grey. || الباب أخضر، والنافذتان رماديتان.
Dina: My desk is next to the door. || مكتبي بجانب الباب.
Dina: It's a small brown desk. || إنه مكتب بني صغير.
Dina: The teacher's table is between the windows. || طاولة المعلّم بين النافذتين.
Dina: His old dictionary is on the table. || قاموسه القديم على الطاولة.
Dina: Those red chairs are ours, and the black chair is his. || تلك الكراسي الحمراء لنا، والكرسي الأسود له.
Dina: Is that box under the table yours? || هل ذلك الصندوق الذي تحت الطاولة لك؟
~~~

**لماذا الرسم:** هو الذي يكشف الناقص. إذا سألك من يرسم «أين المكتب؟»، فجملتك ينقصها المكان. والتمرين نفسه موجود في دليل Trinity: شخص يصف غرفة والآخر يرسمها.

**قيّم نفسك:** (١) الصفة قبل الاسم. (٢) الحجم ثم العمر ثم اللون. (٣) [[is]] للمفرد و [[are]] للجمع. (٤) المالك صحيح.

**الخطأ الشائع:** أن تكون كل الجمل [[It's… It's… It's…]] ولا يعرف أحد على ماذا تعود [[it]]. سمِّ الشيء أول مرة، ثم استخدم [[it]].` },
      { lvl: 'كبير', test: 1, t: R`امتحان الوحدة كاملًا`, what: R`نصف ساعة دون قاموس ودون توقف: (١) إملاء ٤ جمل. (٢) ٤ أسئلة استماع قصيرة. (٣) ٤ نصوص ناقصة. (٤) محادثة بشكل Trinity: يضع شخص أمامك ٦ أشياء، ويعطيك ٤ تعليمات، ويسألك ٥ أسئلة، وتسأله أنت سؤالًا. سجّل الجزء الرابع، وقيّم نفسك بالجدول، وأعد أضعف جزء بعد ٣ أيام.`,
        done: R`درجة مكتوبة لكل جزء من الأجزاء الأربعة، وتسجيل للمحادثة، وإعادة بعد ٣ أيام أفضل من الأولى`,
        sol: R`**الجزء ١: الإملاء** (مرة كاملة، ثم مع وقفات):

~~~en الإملاء
f: Good afternoon. This is a message for Class Two. || مساء الخير. هذه رسالة للفصل الثاني.
f: Your new teacher is Mr Evans. || معلّمكم الجديد هو السيد إيفانز.
f: His classroom is number forty, next to the green door. || فصله رقم أربعين، بجانب الباب الأخضر.
f: Please don't forget your dictionaries. || لا تنسوا قواميسكم من فضلكم.
~~~

**الجزء ٢: الاستماع**

~~~hear
m: These are Kate's keys. || هذه مفاتيح كيت.
? Whose keys are they? || لمن هذه المفاتيح؟
- his || له
- hers * || لها
- theirs || لهم

f: It's a small yellow box. || إنه صندوق أصفر صغير.
? Which box is it? || أي صندوق هو؟
- big and yellow || كبير وأصفر
- small and yellow * || صغير وأصفر
- small and green || صغير وأخضر

m: Sorry, can you speak slowly, please? || عفوًا، هل يمكنك أن تتكلم ببطء من فضلك؟
? Choose the correct answer. || اختر الرد الصحيح.
- Yes, of course. * || نعم، بالطبع.
- Yes, I am. || نعم، أنا كذلك.
- It's mine. || إنه لي.

f: Don't read the text. Look at the picture. || لا تقرأ النص. انظر إلى الصورة.
? What is correct? || ما الصحيح؟
- Read the text. || اقرأ النص.
- Look at the picture. * || انظر إلى الصورة.
- Draw a picture. || ارسم صورة.
~~~

**الجزء ٣: الكلمة الناقصة**

~~~read أربعة نصوص
Please ____ down. The teacher is here. || ____ من فضلكم. المعلّم هنا.
? 1. || ١.
- sit * || اجلسوا
- look || انظروا
- close || أغلقوا

Hi, Ben! Is ____ your umbrella? It's in my bag. Mia || أهلًا يا بن! هل ____ مظلتك؟ إنها في حقيبتي. ميا
? 2. || ٢.
- these || هؤلاء، هذه (للجمع)
- this * || هذه
- those || أولئك، تلك (للجمع البعيد)

For Tom: ____ answers are correct. Very good! || إلى توم: ____ صحيحة. جيد جدًا!
? 3. || ٣.
- You || أنت
- Yours || لك (وحدها، دون اسم بعدها)
- Your * || إجاباتك (ـك)

Library. Please ____ quiet. || مكتبة. ____ هادئين من فضلكم.
? 4. || ٤.
- are || الفعل be مع you
- be * || be في الأمر
- is || الفعل be مع it
~~~

**الجزء ٤: ورقة الممتحن.** الأشياء على الطاولة: قلم أحمر، وقلم أزرق، وكتاب، ومفتاح، وصندوق، ونظارة.

~~~en Examiner=m Salma=f
Examiner: Hello. Sit down, please. How are you? || أهلًا. اجلسي من فضلك. كيف حالك؟
Salma: I'm fine, thank you. || بخير، شكرًا.
Examiner: Show me the key. || أريني المفتاح.
Salma: This is the key. || هذا هو المفتاح.
Examiner: Open the box. What's in it? || افتحي الصندوق. ماذا فيه؟
Salma: A blue pen and a red pen. || قلم أزرق وقلم أحمر.
Examiner: Give me the blue pen, please. || أعطيني القلم الأزرق من فضلك.
Salma: Here you are. || تفضّل.
Examiner: Where is the book? || أين الكتاب؟
Salma: It's on the table, next to the glasses. || على الطاولة، بجانب النظارة.
Examiner: What colour is the book? || ما لون الكتاب؟
Salma: It's green. || أخضر.
Examiner: Are the glasses yours? || هل النظارة لكِ؟
Salma: No, they aren't mine. Are they yours? || لا، ليست لي. هل هي لك؟
Examiner: Yes, they are. Thank you, Salma. Goodbye. || نعم. شكرًا يا سلمى. مع السلامة.
Salma: Goodbye. Thank you. || مع السلامة. شكرًا.
~~~

[[Here you are]] = تفضّل، وأنت تعطي شخصًا شيئًا. تُحفظ كما هي. وسألت سلمى سؤالها في مكانه الطبيعي: [[Are they yours?]]

**التقييم** (للتدريب، وليست درجات رسمية):

| الجزء | من | كيف |
|---|---|---|
| الإملاء | ١٠ | اخصم نصف درجة لكل كلمة ناقصة أو خطأ أو علامة |
| الاستماع | ٤ | درجة لكل سؤال |
| النصوص | ٤ | درجة لكل سؤال |
| المحادثة | ١٠ | درجة لكل تعليمة نُفّذت (٤)، ولكل رد صحيح (٥)، ولسؤالك (١) |

**من ٢٨:** أكثر من ٢١، انتقل إلى الوحدة التالية مباشرة. من ١٤ إلى ٢١، أعد أضعف جزء. أقل من ١٤، ارجع إلى دروس الوحدة، درسًا كل يوم، وأعد الامتحان بعد أسبوع.

**الخطأ الشائع:** أن تقرأ الحل قبل أن تمتحن نفسك. المحاولة الأولى هي الوحيدة التي تقيس فعلًا.` },
      { lvl: 'فكرة', t: R`لعبة «ماذا في الصندوق؟»`, what: R`لعبة لاثنين أو أكثر، في البيت أو في مكالمة: يخبّئ شخص شيئًا، ويسأل الباقون أسئلة جوابها [[yes]] أو [[no]] فقط حتى يعرفوه. اكتب قوانينها بالإنجليزية في ٥ أسطر، والعبوها ٣ مرات.`,
        done: R`القوانين مكتوبة بأفعال الأمر، ولعبتم ٣ أدوار دون كلمة عربية واحدة`,
        sol: R`**القوانين:**

~~~en What's in the box?
Put one thing in the box. Don't show it! || ضع شيئًا واحدًا في الصندوق. لا تُرِه لأحد!
Ask ten questions. || اسألوا عشرة أسئلة.
Say "yes" or "no". Don't say the name. || قل «نعم» أو «لا». لا تقل الاسم.
Don't speak Arabic. || لا تتكلموا العربية.
You know the answer? Say "It's a pen!" || عرفت الإجابة؟ قل «إنه قلم!»
~~~

**دور كامل:**

~~~en Leo=m Anna=f
Anna: Is it big? || هل هو كبير؟
Leo: No, it isn't. || لا.
Anna: Is it black? || هل هو أسود؟
Leo: No, it isn't black. || لا، ليس أسود.
Anna: Is it yours? || هل هو لك؟
Leo: No. It's my teacher's. || لا. إنه لمعلّمي.
Anna: Is it for the door? || هل هو للباب؟
Leo: Yes, it is! || نعم!
Anna: It's a key! || إنه مفتاح!
Leo: Very good! || أحسنت!
~~~

**لماذا هذه اللعبة بالذات:** تجبرك أن تسأل بـ [[Is it …?]] عشر مرات متتالية، وهذا أكثر سؤال ستحتاجه. وكلمات الوحدة كلها (الألوان، والأحجام، والملكية) تتحوّل إلى أدلة.

**اجعلها أصعب:** لكل لاعب سؤال واحد فقط عن اللون. أو شيئان في الصندوق، فتكون الأسئلة كلها بـ [[Are they …?]]` },
    ],
    items: [
      {
        cmd: "What's this? It's a pen",
        title: "الأشياء التي حولك، و a أم an",
        pre: ["ena1/My name is Nour", "ena1/I'm twenty-five years old"],
        desc: R`أمامك شيء ولا تعرف اسمه: [[What's this?]] = ما هذا؟ والرد دائمًا بـ [[It's]]: [[It's a pen]] = هذا قلم.

والكلمة الصغيرة [[a]] ليست زائدة. أي شيء **واحد** يُعدّ لا بد أن تأتي قبله [[a]] أو [[an]] (إلا إذا جاءت قبله [[the]] أو [[my]] وأمثالها)، وإذا كان أكثر من واحد تأخذ الكلمة [[s]]: [[a pen]] ← [[two pens]]. ليس في العربية [[a]]، ولذلك هي أول كلمة تسقط منا.`,
        teach: R`## الموقف

أول حصة في دورة الإنجليزية. مع المعلّمة صندوق فيه أشياء، تُخرجها واحدًا بعد الآخر وتسأل: ما هذا؟ أنت تعرف الشيء، لكنك لا تعرف اسمه بالإنجليزية.

## استمع: في الفصل

~~~en Ms_Clark=f Karim=m
Ms_Clark: Good morning, everyone! What's this, Karim? || صباح الخير جميعًا! ما هذا يا كريم؟
Karim: It's a pen. || إنه قلم.
Ms_Clark: Very good! And what's this? || جيد جدًا! وما هذه؟
Karim: It's a... Sorry, what's this in English? || إنها… عفوًا، ما اسم هذه بالإنجليزية؟
Ms_Clark: It's an umbrella. || إنها مظلة.
Karim: An umbrella. Thank you. || مظلة. شكرًا.
Ms_Clark: And what's in the box? || وماذا في الصندوق؟
Karim: Three books and two keys. || ثلاثة كتب ومفتاحان.
~~~

فعل كريم أفضل شيء يمكن فعله: لم يسكت. [[What's this in English?]] تعطيك أي كلمة تنقصك في اللحظة نفسها.

~~~order Put the words in order. (رتّب الكلمات)
What's / this / in / English? || ما اسم هذا بالإنجليزية؟
It's / an / umbrella. || إنها مظلة.
What's / in / the / box? || ماذا في الصندوق؟
~~~

## استمع: الحقيبة الضائعة

نسيت سلمى حقيبتها في القطار، وذهبت إلى مكتب المفقودات في المحطة. عليها أن تقول ماذا في داخلها.

~~~en Clerk=m Salma=f
Clerk: Good evening. Can I help you? || مساء الخير. هل يمكنني مساعدتك؟
Salma: Yes, please. Where is my bag? || نعم، من فضلك. أين حقيبتي؟
Clerk: What's in your bag? || ماذا في حقيبتك؟
Salma: A dictionary, an English book and two pens. || قاموس، وكتاب إنجليزي، وقلمان.
Clerk: And what's this? || وما هذا؟
Salma: It's a box. My pencils are in the box. || إنه صندوق. أقلامي الرصاص في الصندوق.
Clerk: OK. This is your bag! || حسنًا. هذه حقيبتك!
~~~

## الكلمات

~~~words في يدك
a pen, pens | قلم (جاف أو حبر) | This is my pen. | هذا قلمي.
a pencil, pencils | قلم رصاص | It isn't a pen. It's a pencil. | ليس قلمًا جافًا. إنه قلم رصاص.
a book, books | كتاب | This is my English book. | هذا كتابي للغة الإنجليزية.
a dictionary, dictionaries | قاموس | It's an English dictionary. | إنه قاموس إنجليزي.
paper | ورق (لا يُعدّ) | A pen and paper, please. | قلم وورق من فضلك.
a key, keys | مفتاح | Where are my keys? | أين مفاتيحي؟
a bag, bags | حقيبة | What's in your bag? | ماذا يوجد في حقيبتك؟
a box, boxes | صندوق، علبة | Is this box for me? | هل هذا الصندوق لي؟
~~~

~~~words في الغرفة
a desk, desks | مكتب (طاولة الدراسة أو العمل) | My book is on the desk. | كتابي على المكتب.
a chair, chairs | كرسي | Five chairs, please. | خمسة كراسٍ من فضلك.
a table, tables | طاولة | The keys are on the table. | المفاتيح على الطاولة.
a door, doors | باب | Is this the door? | هل هذا هو الباب؟
a window, windows | نافذة | One door and two windows. | باب ونافذتان.
~~~

~~~words كلمات للسؤال والإشارة
what | ماذا، ما | What's this? | ما هذا؟
a, an | واحد من هذا النوع (لا تُترجم وحدها) | It's a chair, and it's an old chair. | إنه كرسي، وهو كرسي قديم.
a thing, things | شيء | What's this thing? | ما هذا الشيء؟
an object, objects | شيء، غرض (كلمة الكتب والامتحانات) | Write the names of five objects. | اكتب أسماء خمسة أشياء.
~~~

[[thing]] تصلح لأي شيء نسيت اسمه. و [[object]] بالمعنى نفسه، لكنها رسمية، وستجدها في ورقة الامتحان.

## القاعدة ١: تسأل عن شيء وتسمّيه

| السؤال | الرد |
|---|---|
| [[What's this?]] ما هذا؟ | [[It's a key.]] هذا مفتاح. |
| [[What's this in English?]] ما اسم هذا بالإنجليزية؟ | [[It's a window.]] |
| [[Is this a pen?]] هل هذا قلم؟ | [[Yes, it is.]] أو [[No, it isn't. It's a pencil.]] |

السؤال بـ [[this]]، والرد بـ [[it]]. الشيء صار معروفًا، فتضع مكانه [[it]]. و [[What's]] هي [[What is]]، و [[It's]] هي [[It is]]، كما تعلّمت في درس «اسمك ولقبك».

~~~en سمِّ الشيء
What's this? It's a chair. || ما هذا؟ إنه كرسي.
Is this a dictionary? Yes, it is. || هل هذا قاموس؟ نعم.
Is this a desk? No, it isn't. It's a table. || هل هذا مكتب؟ لا. إنها طاولة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: What's this? B: ___ a key. || أ: ما هذا؟ ب: إنه مفتاح.
- It's *
- This
- Is
> الرد على [[What's this?]] يبدأ بـ [[It's]]: الشيء صار معروفًا، فنقول [[it]].
? A: Is this a pen? B: No, it ___. It's a pencil. || أ: هل هذا قلم؟ ب: لا. إنه قلم رصاص.
- isn't *
- is
- not
> الرد القصير المنفي: [[No, it isn't]]. أما [[it not]] فينقصها الفعل.
? ___ this in English? || ما اسم هذا بالإنجليزية؟
- What's *
- What
- It's
> السؤال يحتاج إلى فعل: [[What's]] = [[What is]].
~~~

## القاعدة ٢: a أم an

الاثنتان بمعنى واحد: «واحد من هذا النوع». الفرق في **الصوت** الذي يأتي بعدهما:

| قبل ماذا | الأداة | أمثلة |
|---|---|---|
| صوت ساكن | [[a]] | [[a pen]]، [[a key]]، [[a window]] |
| صوت متحرك (a, e, i, o, u) | [[an]] | [[an email]]، [[an object]]، [[an umbrella]] |

السبب أن [[a umbrella]] صعبة في النطق: حركتان متتاليتان. الـ [[n]] تفصل بينهما، وتلتصق بما بعدها: «أَنَمبرِلا».

**الأذن هي التي تحكم، لا الحرف المكتوب:**

- [[an hour]] (ساعة): الـ [[h]] لا تُنطق، فأول صوت «أ».
- [[a university]] (جامعة): مكتوبة بـ [[u]]، لكن أول صوت «يو»، وهو صوت ساكن.
- [[a key]] لكن [[an old key]]: الأداة تنظر إلى الكلمة **الملاصقة** لها، حتى لو كانت صفة.

~~~en استمع إلى الأداة وهي ملتصقة بما بعدها
a pen. an old pen. || قلم. قلم قديم.
a book. an English book. || كتاب. كتاب إنجليزي.
an hour. a university. || ساعة. جامعة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's ___ umbrella. || إنها مظلة.
- an *
- a
> [[umbrella]] تبدأ بصوت متحرك، فنقول [[an]].
? It's ___ old key. || إنه مفتاح قديم.
- an *
- a
> الأداة تنظر إلى الكلمة الملاصقة لها: [[old]] تبدأ بصوت متحرك.
? It's ___ university. || إنها جامعة.
- a *
- an
> [[university]] تبدأ بصوت «يو»، وهو ساكن، فنقول [[a]].
? This is ___ English book. || هذا كتاب إنجليزي.
- an *
- a
> [[English]] تبدأ بصوت متحرك.
~~~

## القاعدة ٣: أكثر من واحد

الجمع في الإنجليزية سهل: أضف [[s]]. وتختفي [[a]]، لأن معناها «واحد»: [[a pen]] ← [[pens]]. أما [[a pens]] فخطأ.

| آخر الكلمة | ماذا تفعل | أمثلة |
|---|---|---|
| أغلب الكلمات | [[+ s]] | [[pens]]، [[chairs]]، [[tables]] |
| [[s, x, z, ch, sh]] | [[+ es]] | [[box]] ← [[boxes]]، [[address]] ← [[addresses]] |
| حرف ساكن + [[y]] | [[y]] تصير [[ies]] | [[dictionary]] ← [[dictionaries]]، [[city]] ← [[cities]] |
| حرف متحرك + [[y]] | [[+ s]] كالعادة | [[key]] ← [[keys]] |
| بعض الكلمات المنتهية بـ [[f]] أو [[fe]] | [[ves]] | [[leaf]] ← [[leaves]] |
| بعض الكلمات المنتهية بـ [[o]] | [[+ es]] | [[tomato]] ← [[tomatoes]]، لكن [[photo]] ← [[photos]] |

وهناك كلمات قديمة لها جمع خاص، مثل جمع التكسير في العربية. هذه أهمها، وستتكرر كثيرًا:

| مفرد | جمع |
|---|---|
| [[man]] رجل | [[men]] |
| [[woman]] امرأة | [[women]] |
| [[child]] طفل | [[children]] |
| [[person]] شخص | [[people]] |

والفعل يتغيّر مع الجمع: [[My key is here]] لكن [[My keys are here]].

~~~en واحد وأكثر
a box. four boxes. || صندوق. أربعة صناديق.
a dictionary. two dictionaries. || قاموس. قاموسان.
The book is new. The books are new. || الكتاب جديد. الكتب جديدة.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
one box, three [boxes] || صندوق واحد، ثلاثة صناديق
one dictionary, two [dictionaries] || قاموس واحد، قاموسان
one key, four [keys] || مفتاح واحد، أربعة مفاتيح
one man, two [men] || رجل واحد، رجلان
My keys (be) [are] on the table. || مفاتيحي على الطاولة.
~~~

## القاعدة ٤: a أم the

| الأداة | معناها | مثال |
|---|---|---|
| [[a / an]] | واحد غير محدد، أو أول مرة تذكره | [[It's a key.]] هذا مفتاح. |
| [[the]] | الـ: الشيء الذي نعرفه نحن الاثنين | [[It's the key.]] هذا هو المفتاح (مفتاح الباب الذي نتكلم عنه). |

~~~en أول مرة a، وبعدها the
This is a box. The box is for you. || هذا صندوق. الصندوق لك أنت.
Where is the door, please? || أين الباب من فضلك؟
~~~

في السطر الأول ظهر الصندوق بـ [[a]]، وعندما صار معروفًا صار [[the]]. وفي الثاني للغرفة باب واحد، فلا يوجد خلط. و [[the]] تأتي مع المفرد ومع الجمع: [[the key, the keys]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This is a dictionary. ___ dictionary is very old. || هذا قاموس. ___ قاموس قديم جدًا.
- The *
- A
- An
> ذكرنا القاموس في الجملة الأولى، فصار معروفًا: [[the]].
? This is a key, and this is a pen. ___ key is for the door. || هذا مفتاح، وهذا قلم. ___ مفتاح للباب.
- The *
- A
- An
> المفتاح ذُكر قبل ذلك بـ [[a]]، والآن نعرفه: [[the key]].
~~~

## اعرض شيئًا وتحدّث عنه

هذا تمرين معروف في أي دورة: تمسك شيئًا وتقول عنه ٣ أو ٤ جمل حضّرتها. قل اسمه، وشكله ولونه، وأين هو أو لمن هو. الألوان في الدرس القادم، فخذ واحدًا منها الآن: [[black]] = أسود.

~~~en Nour=f حقيبتي
Nour: This is my bag. || هذه حقيبتي.
Nour: It's a big bag, and it's black. || إنها حقيبة كبيرة، ولونها أسود.
Nour: My books and my keys are in the bag. || كتبي ومفاتيحي في الحقيبة.
Nour: It's an old bag, but it's very nice. || إنها حقيبة قديمة، لكنها جميلة جدًا.
~~~

## مقارنة بالعربية

- «هذا قلم» ← [[It's a pen]]. تضيف شيئين: [[is]] و [[a]]. [[It pen]] و [[It's pen]] كلتاهما ناقصة.
- في العربية نعود إلى المفرد بعد العشرة: «اثنا عشر **كتابًا**». أما في الإنجليزية فمن اثنين فما فوق كله جمع: [[twelve books]]. هذا خطأ يتكرر لأن العربية تعوّدنا العكس.
- «كتابان» كلمة واحدة، وفي الإنجليزية كلمتان: [[two books]]. لا يوجد مثنى.
- «الـ» تلتصق بالكلمة في العربية. أما [[the]] فكلمة مستقلة.
- [[my]] و [[your]] تأخذان مكان الأداة: [[my pen]]. أما [[my a pen]] و [[the my pen]] فخطأ.

## النطق

**الـ [[s]] في الجمع لها ٣ أصوات:**

| الصوت | متى | أمثلة |
|---|---|---|
| /s/ س | بعد صوت مهموس (p, t, k, f) | [[books]] /bʊks/، [[desks]] /desks/ |
| /z/ ز | بعد أي صوت مجهور أو حركة | [[pens]] /penz/، [[keys]] /kiːz/، [[chairs]] /tʃeəz/ |
| /ɪz/ «إِز» | بعد س و ز و ش و تش و ج | [[boxes]] /ˈbɒksɪz/، [[pages]] /ˈpeɪdʒɪz/ |

الأكثر هو /z/، لا /s/ كما توحي الكتابة. والثالث يضيف مقطعًا كاملًا: [[box]] مقطع واحد، و [[boxes]] مقطعان.

- **[[thing]]** /θɪŋ/: ث في أولها، ونون من الأنف في آخرها. أما [[sing]] (يغنّي) فكلمة أخرى تمامًا.
- **[[pen]] و [[pencil]] و [[paper]]** كلها بنفخة هواء مع [[p]] في أولها.
- **[[chair]]** /tʃeə/ بـ «تش»، لا «شير». و **[[desk]]** و **[[desks]]** دون أن تضيف حركة في آخرها.
- **[[a]]** /ə/ ضعيفة جدًا: «أَ بِن»، لا «إيه بِن».

~~~en الأصوات الثلاثة
books. desks. || كتب. مكاتب.
pens. keys. chairs. || أقلام. مفاتيح. كراسٍ.
boxes. addresses. || صناديق. عناوين.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? books = ___ || كيف تُنطق s في آخرها؟
- /s/ *
- /z/
- /ɪz/
> قبلها [[k]]، وهو صوت مهموس، فتُنطق «س».
? keys = ___ || كيف تُنطق s في آخرها؟
- /z/ *
- /s/
- /ɪz/
> قبلها حركة، فتُنطق «ز».
? boxes = ___ || كيف تُنطق es في آخرها؟
- /ɪz/ *
- /s/
- /z/
> بعد [[x]] نضيف مقطعًا كاملًا: «بوكسِز».
~~~

## قلها بصوتك

~~~speak
What's this in English? || ما اسم هذا بالإنجليزية؟
It's an umbrella. || إنها مظلة.
Is this a pen? No, it's a pencil. || هل هذا قلم؟ لا، إنه قلم رصاص.
Two books and three boxes. || كتابان وثلاثة صناديق.
The keys are on the table. || المفاتيح على الطاولة.
~~~

## إملاء

~~~dictate
What's in the box?
f: It's an English dictionary.
My keys are in the bag.
f: Two chairs and a table.
This is a door.
~~~

## استمع وأجب

~~~hear
m: What's this? || ما هذا؟
f: It's a key. || إنه مفتاح.
? What is it? || ما هو؟
- a book || كتاب
- a key * || مفتاح
- a desk || مكتب

f: A book, two pens and a box. || كتاب وقلمان وصندوق.
? How many pens? || كم قلمًا؟
- one || واحد
- two * || اثنان
- three || ثلاثة

m: Is this a table? No, it isn't. It's a desk. || هل هذه طاولة؟ لا. إنه مكتب.
? What is it? || ما هو؟
- a table || طاولة
- a desk * || مكتب
- a door || باب
~~~

## من الحياة الحقيقية

~~~yt 5oEhOwtp_nU Everyday objects: 10 Easy English Words (BBC Learning English)
- **قبل التشغيل:** انظر حولك واكتب أسماء ٦ أشياء بالإنجليزية، كل واحد بـ [[a]] أو [[an]].
- **أثناء المشاهدة:** في الدقيقة ٣:١٠ يوجد اختبار. أجب بصوت عالٍ قبل أن تظهر الإجابة.
- **بعد المشاهدة:** اكتب الكلمات العشر، وبجانب كل واحدة جمعها.
~~~

~~~yt SGBaNO3MjLY Pronouncing '-s' endings (BBC Learning English)
- **قبل التشغيل:** قل [[books, pens, boxes]]، وحدّد صوت الـ [[s]] في كل واحدة: س أم ز أم «إِز».
- **أثناء المشاهدة:** اكتب كلمة من الفيديو لكل صوت.
- **بعد المشاهدة:** ضع يدك على حنجرتك وقل [[pens]]: لا بد أن تشعر باهتزاز حتى آخر الكلمة.
~~~`,
        deep: {
          why: R`[[What's this in English?]] تحوّل أي مكان إلى حصة: كل شيء حولك صار كلمة تستطيع أن تسأل عنها. و [[a]] و [[an]] والجمع تظهر في كل جملة تقريبًا، فإذا ثبّتها الآن فلن تعود لتصحّحها لاحقًا. وممتحن Trinity في المستويات الأولى يستخدم أشياء وصورًا أمامك ويسألك عنها.`,
          how: R`قبل أي اسم شيء اسأل سؤالين: (١) واحد أم أكثر؟ إذا كان أكثر: [[s]] ودون [[a]]. (٢) إذا كان واحدًا: هل يعرف من أمامي أيّ واحد أقصد؟ نعم: [[the]]. لا: [[a]]، وإذا كانت الكلمة التي بعدها تبدأ بحركة: [[an]].`,
          when: R`[[a]] عندما تسمّي شيئًا ([[It's a pen]]) أو تطلب أي واحد منه ([[A pen, please]]). [[the]] عندما يكون معروفًا ([[the door]]). ودون أداة مع الأشياء التي لا تُعدّ ([[paper]])، ومع الجمع عندما تقصده بشكل عام. وأسماء الناس وأغلب البلاد دون أداة أصلًا.`,
          mistakes: R`- [[It's pen]] و [[This is book]]: ينقصها [[a]].
- [[a umbrella]] و [[a English book]]: [[an]] قبل الحركة.
- [[an university]]: أول صوت «يو»، إذن [[a university]].
- [[a books]]: إما [[a book]] وإما [[books]].
- [[twelve book]]: أي رقم أكبر من واحد يأتي معه الجمع.
- [[dictionarys]] و [[boxs]]: الصواب [[dictionaries]] و [[boxes]].
- [[the my bag]]: [[my]] وحدها تكفي.
- أن تسأل [[What's this?]] فتجيب [[This is a pen]]: مفهومة، لكن الطبيعي [[It's a pen]].`
        },
        try: R`تجوّل في غرفتك وأشر إلى ١٠ أشياء، وقل عن كل واحد [[It's a …]] أو [[It's an …]]. ما لا تعرف اسمه اكتبه بالعربية، وابحث عنه في القاموس، وضع عليه ورقة باسمه الإنجليزي أسبوعًا.`,
        practice: [
          { lvl: 'سريع', t: R`**Complete with a, an or no word. (أكمل بـ a أو an أو اترك الفراغ دون كلمة)** (١) [[It's … chair.]] (٢) [[It's … umbrella.]] (٣) [[They are … books.]] (٤) [[It's … old key.]] (٥) [[It's … university.]] (٦) [[My name is … Omar.]]`,
            done: R`٦ إجابات صحيحة، واثنتان منها دون أداة`,
            sol: R`~~~en
It's a chair. || (١) إنه كرسي. (صوت ساكن)
It's an umbrella. || (٢) إنها مظلة. (حركة)
They are books. || (٣) إنها كتب. (جمع، دون a)
It's an old key. || (٤) إنه مفتاح قديم. (الأداة تنظر إلى old)
It's a university. || (٥) إنها جامعة. (أول صوت «يو»)
My name is Omar. || (٦) اسمي عمر. (اسم شخص)
~~~

**ما يوقعك:** (٤) و (٥). أغمض عينيك وقل الكلمة التي بعد الأداة، واستمع إلى أول صوت فيها. لا تنظر إلى الحروف.` },
          { lvl: 'سريع', t: R`**Write the plurals. (اكتب الجمع)** ثم اكتب صوت الـ s في آخره: /s/ أو /z/ أو /ɪz/: [[book]]، [[key]]، [[box]]، [[dictionary]]، [[desk]]، [[window]]، [[address]]، [[man]]`,
            done: R`٨ كلمات صحيحة، وواحدة منها دون [[s]] أصلًا`,
            sol: R`| مفرد | جمع | الصوت | لماذا |
|---|---|---|---|
| [[book]] | [[books]] | /s/ | آخرها [[k]] |
| [[key]] | [[keys]] | /z/ | آخرها حركة، وقبل الـ [[y]] حرف [[e]] فلا تتغيّر |
| [[box]] | [[boxes]] | /ɪz/ | آخرها [[x]] |
| [[dictionary]] | [[dictionaries]] | /z/ | حرف ساكن + [[y]] |
| [[desk]] | [[desks]] | /s/ | آخرها [[k]] |
| [[window]] | [[windows]] | /z/ | آخرها حركة |
| [[address]] | [[addresses]] | /ɪz/ | آخرها [[s]] |
| [[man]] | [[men]] | | جمع خاص |

**الخطأ الشائع:** [[keies]]. قاعدة [[ies]] للـ [[y]] التي قبلها حرف ساكن فقط.` },
          { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** في كل سطر خطأ واحد: (١) [[It's dictionary.]] (٢) [[What this?]] (٣) [[Twelve chair, please.]] (٤) [[It's a English book.]] (٥) [[My keys is on the desk.]] (٦) [[This is the my bag.]]`,
            done: R`٦ تصحيحات، وتستطيع أن تقول القاعدة في كل واحد`,
            sol: R`~~~en
It's a dictionary. || (١) إنه قاموس. (الشيء الواحد يحتاج إلى a)
What's this? || (٢) ما هذا؟ (ينقصها is)
Twelve chairs, please. || (٣) اثنا عشر كرسيًا من فضلك. (بعد أي رقم أكبر من واحد يأتي الجمع)
It's an English book. || (٤) إنه كتاب إنجليزي. (E صوت متحرك)
My keys are on the desk. || (٥) مفاتيحي على المكتب. (الجمع معه are)
This is my bag. || (٦) هذه حقيبتي. (my مكان الأداة)
~~~

**(٣) ترجمة من العربية:** «اثنا عشر كرسيًا» مفرد في العربية. إذا عددت أشياء بالإنجليزية بصوت عالٍ اليوم، سيختفي هذا الخطأ وحده.` },
          { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** ورقة على صندوق في فصل. أجب دون أن تفتح الترجمة.`,
            done: R`٣ من ٣`,
            sol: R`~~~read ورقة على الصندوق
This box is for Classroom 5. || هذا الصندوق للفصل رقم ٥.
In the box: ten books, an old dictionary and twelve pencils. || في الصندوق: عشرة كتب، وقاموس قديم، واثنا عشر قلم رصاص.
The key is on Mr King's desk. || المفتاح على مكتب السيد كينغ.
? How many dictionaries? || كم قاموسًا؟
- one * || واحد
- ten || عشرة
- twelve || اثنا عشر
? What is on the desk? || ماذا على المكتب؟
- the box || الصندوق
- the key * || المفتاح
- a pencil || قلم رصاص
? Is the dictionary new? || هل القاموس جديد؟
- Yes, it is. || نعم.
- No, it isn't. * || لا.
~~~

**لماذا (١) واحد:** لا يوجد رقم مكتوب، لكن [[an]] معناها واحد. الأداة هنا هي الإجابة. و [[Mr King's desk]] = مكتب السيد كينغ، وستتعلّمها في درس «لمن هذا؟».` },
          { lvl: 'تطبيق', t: R`**Listen and choose. (استمع واختر)** غطِّ الحل، واستمع إلى كل سطر، وقل ما هو الشيء قبل أن تنظر إلى الاختيارات.`,
            done: R`٣ إجابات صحيحة من أول استماع`,
            sol: R`~~~hear
m: It's a book. All the words are in the book, from A to Z. || إنه كتاب. كل الكلمات فيه، من A إلى Z.
? What is it? || ما هو؟
- a dictionary * || قاموس
- a pencil || قلم رصاص
- a box || صندوق

f: It isn't a pen, but I write with it. || إنه ليس قلمًا جافًا، لكني أكتب به.
? What is it? || ما هو؟
- a key || مفتاح
- a pencil * || قلم رصاص
- a chair || كرسي

m: It's a small thing. It opens the door. || إنه شيء صغير. يفتح الباب.
? What is it? || ما هو؟
- a key * || مفتاح
- a desk || مكتب
- a window || نافذة
~~~

**الفكرة:** لا تحتاج أن تفهم كل كلمة. [[write]] و [[door]] تكفيان. في امتحان الاستماع قد تعطيك كلمة واحدة الإجابة.` },
          { lvl: 'تحدي', t: R`**Talk about your bag. (تحدّث عن حقيبتك)** حضّر ٥ جمل وأنت تمسك حقيبتك (أو أي شيء أمامك): اسمها، وشكلها، وماذا في داخلها، وشيء واحد تقول عنه [[the]]. سجّل دون أن تقرأ.`,
            done: R`٥ جمل، فيها [[a]] و [[an]] أو جمع مرتين على الأقل، و [[the]] مرة، والتسجيل أقل من نصف دقيقة`,
            sol: R`**نموذج:**

~~~en Hassan=m
Hassan: This is my bag. It's a small bag. || هذه حقيبتي. إنها حقيبة صغيرة.
Hassan: It isn't new. It's an old bag. || ليست جديدة. إنها حقيبة قديمة.
Hassan: Three things are in the bag. || في الحقيبة ثلاثة أشياء.
Hassan: A book, my keys and an umbrella. || كتاب، ومفاتيحي، ومظلة.
Hassan: The umbrella is for my friend. || المظلة لصديقي.
~~~

**انظر إلى المظلة:** في المرة الأولى [[an umbrella]]، وفي المرة الثانية [[the umbrella]].

**قيّم نفسك من ٥:** (١) في كل جملة [[is]] أو [[are]]. (٢) قبل كل شيء مفرد [[a]] أو [[an]] أو [[my]] أو [[the]]. (٣) الجمع آخره [[s]]. (٤) [[keys]] بصوت «ز». (٥) لم تقرأ من ورقة.` },
        ],
        ref: [
          { t: "Functions and Notions A1 (Breakthrough): identifying و singular/plural (ص ١ و ٦)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          { t: "Cambridge Grammar: A/an and the", url: "https://dictionary.cambridge.org/grammar/british-grammar/a-an-and-the" },
          { t: "Cambridge Grammar: Nouns, form (الجمع وإملاؤه)", url: "https://dictionary.cambridge.org/grammar/british-grammar/nouns-form" },
          { t: "CEFR Companion volume: Sustained monologue, giving information، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
        ]
      },
      {
        cmd: "What colour is it?",
        title: "الألوان، و this و that و these و those",
        pre: ["ena1/What's this? It's a pen"],
        desc: R`تصف أي شيء بلونه وحجمه: [[It's a big black bag]] = إنها حقيبة سوداء كبيرة. وتشير إليه: [[this]] للقريب منك، و [[that]] للبعيد، وجمعهما [[these]] و [[those]].

وهناك خبران جيدان. اللون والصفة **لا يتغيّران** أبدًا: [[black]] للمذكر والمؤنث والجمع. لكن **مكانهما** عكس العربية: الصفة أولًا، ثم الشيء.`,
        teach: R`## الموقف

شخص ينتظرك بسيارته في شارع مزدحم، ويكلّمك بالهاتف. تحتاج أن تعرف لون السيارة، وهل هي كبيرة أم صغيرة، وأيّها هي. دون الألوان و «هذه» و «تلك» لن تصل.

## استمع: أي سيارة؟

~~~en Anna=f Tarek=m
Tarek: Hi, Anna! Where are you? || أهلًا يا آنا! أين أنتِ؟
Anna: I'm in my car, in Park Street. || أنا في سيارتي، في شارع بارك.
Tarek: What colour is it? || ما لونها؟
Anna: It's blue. Dark blue. || زرقاء. زرقاء داكنة.
Tarek: Is it a big car? || هل هي سيارة كبيرة؟
Anna: No, it's small, and it's very old! || لا، إنها صغيرة، وقديمة جدًا!
Tarek: Is it that small blue car next to the white van? || هل هي تلك السيارة الزرقاء الصغيرة بجانب الشاحنة الصغيرة البيضاء؟
Anna: Yes, this is my car! Hello! || نعم، هذه سيارتي! أهلًا!
~~~

انظر إلى آخر سطرين. طارق بعيد، فقال [[that car]]. وآنا في داخلها، فقالت [[this]]. **السيارة نفسها**، وتغيّرت الكلمة حسب من يتكلم.

~~~order Put the words in order. (رتّب الكلمات)
What / colour / is / it? || ما لونها؟
Is / it / a / big / car? || هل هي سيارة كبيرة؟
Yes, / this / is / my / car! || نعم، هذه سيارتي!
~~~

## استمع: في سوق الأشياء المستعملة

~~~en Omar=m Seller=f
Omar: Good morning! What's that? || صباح الخير! ما ذلك؟
Seller: This? It's an old dictionary. || هذا؟ إنه قاموس قديم.
Omar: Very nice. And what are those? || جميل جدًا. وما تلك؟
Seller: These are English books. They're new. || هذه كتب إنجليزية. إنها جديدة.
Omar: And those small boxes? || وتلك الصناديق الصغيرة؟
Seller: These green boxes? They're from India. || هذه الصناديق الخضراء؟ إنها من الهند.
Omar: They're beautiful! Two green boxes, please. || إنها جميلة! صندوقان أخضران من فضلكِ.
~~~

يقف عمر أمام الطاولة فيقول [[that]] و [[those]]. والبائعة تمسك الشيء بيدها، فتردّ بـ [[this]] و [[these]].

## الكلمات

~~~words للإشارة
this, these | هذا، هذه (قريب مني)، وجمعها: هذه (للأشياء)، هؤلاء (للناس) | This is my pen, and these are my books. | هذا قلمي، وهذه كتبي.
that, those | ذلك، تلك (بعيد)، وجمعها: تلك (للأشياء)، أولئك (للناس) | That is my car. | تلك سيارتي.
the | الـ (أداة التعريف) | The red pen is new. | القلم الأحمر جديد.
~~~

~~~words الألوان
a colour, colours | لون | My favourite colour is green. | لوني المفضل هو الأخضر.
black | أسود | My bag is black. | حقيبتي سوداء.
white | أبيض | It's a white door. | إنه باب أبيض.
red | أحمر | Write in red, please. | اكتب باللون الأحمر من فضلك.
blue | أزرق | The blue pen is new. | القلم الأزرق جديد.
green | أخضر | Her car is green. | سيارتها خضراء.
yellow | أصفر | That yellow book is a dictionary. | ذلك الكتاب الأصفر قاموس.
brown | بني | It's a brown table. | إنها طاولة بنية.
grey | رمادي | The windows are grey. | النوافذ رمادية.
orange | برتقالي (وأيضًا: برتقالة) | These pencils are orange. | أقلام الرصاص هذه برتقالية.
pink | وردي | My phone is pink. | هاتفي وردي.
purple | بنفسجي | It's a purple pen. | إنه قلم بنفسجي.
~~~

~~~words الحجم والشكل
big | كبير | It's a big box. | إنه صندوق كبير.
small | صغير (في الحجم) | This desk is small. | هذا المكتب صغير.
new | جديد | Is that a new phone? | هل ذلك هاتف جديد؟
dark | داكن، وأيضًا: مظلم | It's a dark red door. | إنه باب أحمر داكن.
~~~

[[young]] و [[small]] كلتاهما «صغير» بالعربية. [[young]] للعمر فقط، و [[small]] للحجم. و [[old]] عكس الاثنتين: عكس [[young]] (للناس) وعكس [[new]] (للأشياء).

## القاعدة ١: this و that و these و those

سؤالان فقط: قريب أم بعيد؟ واحد أم أكثر؟

| | واحد | أكثر من واحد |
|---|---|---|
| **قريب** (تستطيع أن تلمسه) | [[this]] | [[these]] |
| **بعيد** (تشير إليه) | [[that]] | [[those]] |

وتأتي بطريقتين: وحدها، أو قبل الاسم مباشرة:

| الطريقة | مفرد | جمع |
|---|---|---|
| وحدها، وبعدها الفعل | [[This is my bag.]] | [[These are my bags.]] |
| قبل الاسم | [[This bag is old.]] | [[These bags are old.]] |

الثلاثة لا بد أن تتفق: [[these]] + جمع + [[are]]. إذا كان واحد منها مفردًا والباقي جمعًا، فالجملة مكسورة.

~~~en قريب وبعيد
This is a pen. That is a pencil. || هذا قلم جاف. وذلك قلم رصاص.
These are keys. Those are boxes. || هذه مفاتيح. وتلك صناديق.
This chair is red. Those chairs are black. || هذا الكرسي أحمر. وتلك الكراسي سوداء.
~~~

السؤال والرد: إذا سألت بأي واحدة منها، فالرد بـ [[it]] للمفرد و [[they]] للجمع.

~~~en سؤال ورد
What's that? It's a key. || ما ذلك؟ إنه مفتاح.
What are these? They're pencils. || ما هذه؟ إنها أقلام رصاص.
Are those your books? Yes, they are. || هل تلك كتبك؟ نعم.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ are my keys. || هذه مفاتيحي. (في يدي)
- These *
- This
- That
> المفاتيح أكثر من واحد، ومعها [[are]]: [[these]].
? ___ is my car. || تلك سيارتي. (في آخر الشارع)
- That *
- Those
- These
> سيارة واحدة بعيدة: [[that]]. أما [[those]] و [[these]] فللجمع.
? These ___ my books. || هذه كتبي.
- are *
- is
- am
> [[these]] جمع، فمعها [[are]].
? ___ pencils are new. || أقلام الرصاص هذه جديدة.
- These *
- This
- That
> [[pencils]] جمع، فقبلها [[these]].
~~~

## القاعدة ٢: تسأل عن اللون

| | السؤال | الرد |
|---|---|---|
| مفرد | [[What colour is it?]] | [[It's green.]] |
| شيء باسمه | [[What colour is your bag?]] | [[It's brown.]] |
| جمع | [[What colour are they?]] | [[They're white.]] |

[[What colour]] تأتيان معًا في البداية، ثم [[is]] أو [[are]]. ترجمة «ما لونها» كلمة كلمة تعطي [[What is colour it?]]، وهي خطأ.

والرد باللون وحده دون [[a]]: [[It's green]]. وتأتي [[a]] عندما يوجد اسم مفرد: [[It's a green bag]]. ومع الجمع دون [[a]]: [[They're green bags]].

الفاتح والداكن: [[dark blue]] = أزرق داكن، و [[light blue]] = أزرق فاتح. الكلمة قبل اللون.

| | | | |
|---|---|---|---|
| ⬛ [[black]] | ⬜ [[white]] | 🟥 [[red]] | 🟦 [[blue]] |
| 🟩 [[green]] | 🟨 [[yellow]] | 🟧 [[orange]] | 🟫 [[brown]] |
| 🟪 [[purple]] | 🩶 [[grey]] | 🩷 [[pink]] | |

~~~fill Complete the sentences. (أكمل الجمل)
What colour [is] your bag? It's brown. || ما لون حقيبتك؟ إنها بنية.
What colour [are] those chairs? They're white. || ما لون تلك الكراسي؟ إنها بيضاء.
A: What colour is your phone? B: [It's/It is] pink. || أ: ما لون هاتفك؟ ب: إنه وردي.
~~~

## القاعدة ٣: أين تأتي الصفة

للصفة (اللون، والحجم، والقديم والجديد) مكانان فقط:

| المكان | مثال | بالعربية |
|---|---|---|
| **قبل** الاسم | [[a black bag]] | حقيبة سوداء |
| **بعد** [[am, is, are]] | [[The bag is black.]] | الحقيبة سوداء. |

[[a bag black]] خطأ، وهي ترجمة «حقيبة سوداء» كما هي.

**والصفة لا تتغيّر.** لا مؤنث ولا جمع:

| بالعربية | بالإنجليزية |
|---|---|
| كتاب أحمر | [[a red book]] |
| سيارة حمراء | [[a red car]] |
| كتب حمراء | [[red books]] |

الـ [[s]] الخاصة بالجمع تكون على الاسم فقط. [[reds books]] خطأ.

~~~en قبل الاسم وبعد is
It's a new phone. The phone is new. || إنه هاتف جديد. الهاتف جديد.
They're green pens. The pens are green. || إنها أقلام خضراء. الأقلام خضراء.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My bag? It's a ___. || حقيبتي؟ إنها حقيبة سوداء.
- black bag *
- bag black
- blacks bag
> الصفة قبل الاسم، ولا تأخذ [[s]].
? My pens are ___. || أقلامي خضراء.
- green *
- greens
- a green
> الصفة لا تُجمع. وبعد [[are]] لا نضع [[a]].
? The phone ___ new. || الهاتف جديد.
- is *
- are
- a
> الصفة بعد [[is]]، و [[phone]] مفرد.
~~~

## القاعدة ٤: أكثر من صفة متتالية

الترتيب ثابت: **الحجم، ثم القديم أو الجديد، ثم اللون، ثم الاسم.**

| الحجم | العمر | اللون | الاسم |
|---|---|---|---|
| [[a big]] | [[old]] | [[brown]] | [[table]] |
| [[a small]] | | [[white]] | [[car]] |
| | [[new]] | [[black]] | [[shoes]] حذاء |

[[a black big bag]] ستُفهم، لكنها تبدو غريبة. احفظ جملة واحدة وقِس عليها: [[a big old brown table]].

إذا جاءت الصفات بعد [[is]]، فبينها [[and]]: [[The bag is big and black.]]

~~~en صفات متتالية
a big white box || صندوق أبيض كبير
a small black car || سيارة سوداء صغيرة
two old brown chairs || كرسيان بنيان قديمان
~~~

~~~order Put the words in order. (رتّب الكلمات)
It's / a / big / white / box. || إنه صندوق أبيض كبير.
It's / a / small / black / car. || إنها سيارة سوداء صغيرة.
It's / a / big / old / brown / table. || إنها طاولة بنية قديمة كبيرة.
~~~

## تصف شيئًا بالكتابة

وصف من ٤ جمل لأي شيء تستخدمه كل يوم. الترتيب: ما هو، ولونه، وحجمه، ومعلومة إضافية. هذا هو المطلوب في الكتابة في A1: كلمات بسيطة عن أشياء يومية.

~~~en Kate=f My car
Kate: This is my car. || هذه سيارتي.
Kate: It's red and white. || لونها أحمر وأبيض.
Kate: It isn't big. It's a small old car from Italy. || ليست كبيرة. إنها سيارة قديمة صغيرة من إيطاليا.
Kate: The doors are white, and the windows are dark. || الأبواب بيضاء، والنوافذ داكنة.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
My car [is] red and white. || سيارتي حمراء وبيضاء.
It [isn't/is not] big. || ليست كبيرة.
The doors [are] white. || الأبواب بيضاء.
~~~

## مقارنة بالعربية

- «حقيبة **سوداء**» ← [[a black bag]]. اقلب الترتيب: قل اللون في ذهنك أولًا.
- «الحقيبة السوداء» فيها «الـ» مرتين. وفي الإنجليزية مرة واحدة: [[the black bag]].
- «هذا» و «ذلك» في العربية مثل [[this]] و [[that]]، لكن اللهجات العامية كثيرًا ما تستعمل كلمة واحدة للقريب والبعيد. أما في الإنجليزية فالفرق لا يُترك أبدًا، وإذا قلت [[this]] عن شيء بعيد فسينظرون بجانبك.
- «هؤلاء» في العربية للناس، وللأشياء نقول «هذه». أما [[these]] و [[those]] فللناس وللأشياء معًا.
- أمريكا تكتب [[color]] و [[gray]]، وبريطانيا [[colour]] و [[grey]]. النطق واحد، ونحن نتبع البريطانية.

## النطق

- **[[this]]** /ðɪs/ و **[[these]]** /ðiːz/: بينهما فرقان، الحركة قصيرة وطويلة، والآخر س و ز. إذا نطقتهما بالطريقة نفسها ضاع الجمع. (تذكّر [[ship]] و [[sheep]].)
- **[[that]]** /ðæt/ و **[[those]]** /ðəʊz/. الأربع بصوت ذ، واللسان بين الأسنان.
- **[[colour]]** /ˈkʌlə/ «كَلَه»: لا «كولور».
- **[[white]]** /waɪt/: الـ [[h]] لا تُنطق. و **[[orange]]** /ˈɒrɪndʒ/ «أورِنج»، والضغط على أولها.
- **[[purple]]** /ˈpɜːpəl/ و **[[pink]]** /pɪŋk/: نفخة هواء مع كل [[p]].
- **[[black]]** /blæk/ وفمك مفتوح، و **[[blue]]** /bluː/. ابدأ بـ [[bl]] ملتصقتين، دون «بِلاك».

~~~en قريب وبعيد، متتاليان
this. these. || هذا. هؤلاء.
that. those. || ذلك. أولئك.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? these = ___ || كيف تُنطق؟
- /ðiːz/ *
- /ðɪs/
> [[these]] بحركة طويلة وآخرها «ز». أما /ðɪs/ فهي [[this]].
? colour = ___ || كيف تُنطق؟
- /ˈkʌlə/ *
- /ˈkɒlɔː/
> «كَلَه»، دون «و» ودون راء في آخرها.
~~~

## قلها بصوتك

~~~speak
What colour is it? || ما لونها؟
It's dark blue. || أزرق داكن.
This is my pen, and that's my bag. || هذا قلمي، وتلك حقيبتي.
These books are new. || هذه الكتب جديدة.
It's a big old brown table. || إنها طاولة بنية قديمة كبيرة.
~~~

## إملاء

~~~dictate
What colour is your bag?
f: These pens are red.
That's a small white car.
f: Those boxes are yellow.
It's a big black dictionary.
~~~

## استمع وأجب

~~~hear
f: My car is small and grey. || سيارتي صغيرة ورمادية.
? Which car is it? || أي سيارة هي؟
- a big grey car || سيارة رمادية كبيرة
- a small green car || سيارة خضراء صغيرة
- a small grey car * || سيارة رمادية صغيرة

m: These books are old. || هذه الكتب قديمة.
? One book or more? || كتاب واحد أم أكثر؟
- one book || كتاب واحد
- two books or more * || كتابان أو أكثر

f: What colour are those chairs? || ما لون تلك الكراسي؟
? Choose the answer. || اختر الرد.
- It's brown. || لونه بني.
- They're brown. * || لونها بني.
- It's a brown chair. || إنه كرسي بني.
~~~

## من الحياة الحقيقية

~~~yt 48MDYwdwMvY Colours: 10 Easy English Words (BBC Learning English)
- **قبل التشغيل:** غطِّ جدول الألوان، واكتب من ذاكرتك ٨ ألوان.
- **أثناء المشاهدة:** في الدقيقة ٣:١٠ يوجد اختبار. قل اللون قبل أن يُكتب.
- **بعد المشاهدة:** إذا ظهر لون ليس في الدرس، فاكتبه وابحث عن شيء في بيتك بهذا اللون.
~~~

~~~yt RdwhKOhT0GI 'This', 'that', 'these' and 'those' (BBC Learning English)
- **قبل التشغيل:** السؤال في الفيديو أرسله متعلّم من مصر. أجب عنه أنت أولًا بصوت عالٍ: ما الفرق بين الكلمات الأربع؟
- **أثناء المشاهدة:** اكتب من الفيديو جملة واحدة لكل كلمة من الأربع.
- **بعد المشاهدة:** أشر إلى ٤ أشياء في غرفتك: شيء لكل كلمة.
~~~

~~~yt ceOhxZjDt-g Learn how to describe things (BBC Learning English)
- **قبل التشغيل:** اكتب ٥ صفات تعلّمتها حتى الآن.
- **أثناء المشاهدة:** اكتب كل شيء وُصف، وصفة واحدة له على الأقل.
- **بعد المشاهدة:** صِف شيئًا عندك في جملتين بالطريقة نفسها.
~~~`,
        deep: {
          why: R`عندما تعرف اللون والحجم، تستطيع أن تصف أي شيء حتى لو لم تعرف اسمه: [[that small blue thing]]. ومعيار CEFR في كتابة A1 ينص على أن تصف أشياء يومية بكلمات بسيطة، مثل لون السيارة وهل هي كبيرة أم صغيرة. و [[this / that / these / those]] من القواعد التي تطلبها Trinity من أول Grade.`,
          how: R`للإشارة: أشر بيدك فعلًا. لمستْه يدك؟ [[this]]. أشرت إليه من بعيد؟ [[that]]. أكثر من واحد؟ [[these]] أو [[those]]، والفعل [[are]]. وللوصف: الحجم، ثم العمر، ثم اللون، ثم الاسم، ولا تغيّر الصفة.`,
          when: R`الصفة قبل الاسم عندما تعرّف الشيء أول مرة: [[It's a red car]]. وبعد [[is]] عندما يكون الشيء معروفًا والجديد هو اللون: [[The car is red]]. و [[this]] تعرّف بها الناس أيضًا، كما تعلّمت: [[This is my friend]].`,
          mistakes: R`- [[a bag black]]: الصواب [[a black bag]].
- [[greens pens]]: الصفة لا تُجمع: [[green pens]].
- [[It's a blue]]: إما [[It's blue]] وإما [[It's a blue pen]].
- [[This are my keys]] و [[These is]]: الصواب [[These are my keys]].
- [[this books]]: الصواب [[these books]].
- [[What's the colour it?]]: الصواب [[What colour is it?]]
- [[my small brother]] لأخيك الذي عمره ٢٠ سنة: [[small]] للحجم لا للعمر.`
        },
        try: R`وأنت في الشارع أو في المواصلات، اختر ٥ سيارات وصِف كل واحدة بجملة: [[That's a big white car.]] والقريبة منك بـ [[this]]. وإذا رأيت سيارتين متشابهتين: [[Those cars are black.]]`,
        practice: [
          { lvl: 'سريع', t: R`**Complete with this, that, these or those. (أكمل بـ this أو that أو these أو those)** (١) في يدك قلم: [[… is my pen.]] (٢) في آخر الشارع سيارة: [[… is my car.]] (٣) في يدك مفاتيح: [[… are my keys.]] (٤) كتب على طاولة بعيدة: [[… books are new.]] (٥) أنت جالس على كرسي: [[… chair is small.]]`,
            done: R`الخمس صحيحة، وعرفت الإجابة من «قريب أم بعيد» و «واحد أم أكثر»`,
            sol: R`~~~en
This is my pen. || (١) هذا قلمي. (قريب، مفرد)
That is my car. || (٢) تلك سيارتي. (بعيد، مفرد)
These are my keys. || (٣) هذه مفاتيحي. (قريب، جمع)
Those books are new. || (٤) تلك الكتب جديدة. (بعيد، جمع)
This chair is small. || (٥) هذا الكرسي صغير. (قريب، مفرد)
~~~

**الدليل داخل الجملة:** [[is]] تقول لك [[this]] أو [[that]]، و [[are]] تقول لك [[these]] أو [[those]]. يبقى فقط: قريب أم بعيد.` },
          { lvl: 'سريع', t: R`**Put the words in order. (رتّب الكلمات)** المعنى بجانب كل سطر: (١) [[black / a / bag / big]] (حقيبة سوداء كبيرة) (٢) [[is / colour / what / car / your]] (ما لون سيارتك؟) (٣) [[are / these / pens / red]] (هذه الأقلام حمراء.) (٤) [[old / chairs / two / brown]] (كرسيان بنيان قديمان) (٥) [[that / white / is / new / box / ?]] (هل ذلك الصندوق الأبيض جديد؟)`,
            done: R`٥ أسطر، وكل الصفات قبل الاسم أو بعد [[is / are]]`,
            sol: R`~~~en
a big black bag || (١) حقيبة سوداء كبيرة (الحجم قبل اللون)
What colour is your car? || (٢) ما لون سيارتك؟ (What colour في البداية)
These pens are red. || (٣) هذه الأقلام حمراء. (اللون بعد are)
two old brown chairs || (٤) كرسيان بنيان قديمان (العمر قبل اللون)
Is that white box new? || (٥) هل ذلك الصندوق الأبيض جديد؟ (سؤال، فالفعل أولًا)
~~~

**لماذا المعنى مهم في (٣):** الكلمات نفسها تعطي [[These are red pens]] = هذه أقلام حمراء. والمعنى المطلوب «هذه **الأقلام** حمراء» = [[These pens are red]]، فاللون في الآخر بعد [[are]].

**وفي (٥):** السؤال عن **الجديد**، فـ [[new]] في الآخر. أما [[Is that new box white?]] فسؤال عن اللون. الصفة التي في الآخر هي التي تسأل عنها.` },
          { lvl: 'تطبيق', t: R`**Rewrite the sentences in the plural. (أعد كتابة الجمل بالجمع)** (١) [[This is a red pen.]] (٢) [[That box is green.]] (٣) [[What's this?]] (٤) [[It's an old dictionary.]] (٥) [[Is that your key?]]`,
            done: R`كل كلمة تحتاج إلى تغيير تغيّرت، والصفات كما هي`,
            sol: R`~~~en
These are red pens. || (١) هذه أقلام حمراء. (اختفت a، و red كما هي)
Those boxes are green. || (٢) تلك الصناديق خضراء. (box تأخذ es)
What are these? || (٣) ما هذه؟ (is صارت are)
They're old dictionaries. || (٤) إنها قواميس قديمة. (It صارت They، واختفت an)
Are those your keys? || (٥) هل تلك مفاتيحك؟ (الفعل أولًا أيضًا)
~~~

**عُدّ التغييرات في (١):** أربعة: [[This]] ← [[These]]، و [[is]] ← [[are]]، واختفت [[a]]، و [[pen]] ← [[pens]]. والوحيدة التي لم تتغيّر هي الصفة.` },
          { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[It's a car red.]] (٢) [[These is my books.]] (٣) [[My bags are blacks.]] (٤) [[What is colour your phone?]] (٥) [[It's a brown big desk.]] (٦) [[This pencils are new.]]`,
            done: R`٦ تصحيحات مع أسبابها`,
            sol: R`~~~en
It's a red car. || (١) إنها سيارة حمراء. (اللون قبل الاسم)
These are my books. || (٢) هذه كتبي. (These معها are)
My bags are black. || (٣) حقائبي سوداء. (الصفة لا تُجمع)
What colour is your phone? || (٤) ما لون هاتفك؟ (What colour معًا)
It's a big brown desk. || (٥) إنه مكتب بني كبير. (الحجم ثم اللون)
These pencils are new. || (٦) أقلام الرصاص هذه جديدة. (الجمع معه These)
~~~

**(١) و (٣) من العربية مباشرة:** في العربية الصفة بعد الاسم وتتبعه في كل شيء. وهنا تسبقه ولا تتأثر به.` },
          { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ الإعلانين وأجب دون أن تفتح الترجمة.`,
            done: R`٤ من ٤، وتستطيع أن تشير إلى الكلمة التي أعطتك الإجابة`,
            sol: R`~~~read For sale
1. A big brown desk and four small chairs. The desk is old, but the chairs are new. Phone Kate. || ١. مكتب بني كبير وأربعة كراسٍ صغيرة. المكتب قديم، لكن الكراسي جديدة. اتصل بكيت.
2. Two bags: a small red bag and a big black bag. They're from Italy. Email Sam. || ٢. حقيبتان: حقيبة حمراء صغيرة وحقيبة سوداء كبيرة. إنهما من إيطاليا. راسل سام بالبريد الإلكتروني.
? What colour is the desk? || ما لون المكتب؟
- black || أسود
- brown * || بني
- red || أحمر
? Are the chairs old? || هل الكراسي قديمة؟
- Yes, they are. || نعم.
- No, they aren't. * || لا.
? Which bag is small? || أي حقيبة صغيرة؟
- the red bag * || الحمراء
- the black bag || السوداء
? Where are the bags from? || من أين الحقيبتان؟
- from Italy * || من إيطاليا
- from Egypt || من مصر
~~~

**الفخ في السؤال الثاني:** [[old]] موجودة في الإعلان، لكنها عن المكتب. و [[but]] = لكن، وبعدها دائمًا العكس.` },
          { lvl: 'تحدي', t: R`**Describe two things. (صِف شيئين)** واحدًا بجانبك وواحدًا بعيدًا عنك، ٣ جمل مكتوبة على الأقل لكل واحد. لا بد أن يكون فيها [[this]] و [[that]]، وصفتان قبل اسم واحد مرة على الأقل، ولون بعد [[is]] مرة.`,
            done: R`٦ جمل على الأقل، ولا صفة بعد اسمها، ولا صفة فيها [[s]]`,
            sol: R`**نموذج:**

~~~en Mona=f
Mona: This is my phone. It's new. || هذا هاتفي. إنه جديد.
Mona: It's a small black phone. || إنه هاتف أسود صغير.
Mona: The box is white. || العلبة لونها أبيض.
Mona: That is my desk. It's next to the window. || ذلك مكتبي. إنه بجانب النافذة.
Mona: It's a big old brown desk. || إنه مكتب بني قديم كبير.
Mona: My books are on that desk. They're English books. || كتبي على ذلك المكتب. إنها كتب إنجليزية.
~~~

**قيّم نفسك من ٥:** (١) [[this]] للقريب و [[that]] للبعيد. (٢) الحجم، ثم العمر، ثم اللون بالترتيب. (٣) الصفة قبل الاسم أو بعد [[is]]. (٤) [[a]] مع المفرد فقط. (٥) كل جملة تبدأ بحرف كبير وتنتهي بنقطة.` },
        ],
        ref: [
          { t: "Functions and Notions A1 (Breakthrough): size و colour و age (ص ٥ و ٦)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          { t: "Cambridge Grammar: This, that, these, those", url: "https://dictionary.cambridge.org/grammar/british-grammar/this-that-these-and-those" },
          { t: "Cambridge Grammar: Adjectives, order", url: "https://dictionary.cambridge.org/grammar/british-grammar/adjectives-order" },
          { t: "Trinity GESE Guide for Teachers: Grade 1 (demonstratives و colours)", url: "https://www.trinitycollege.com/resource?id=5650" },
        ]
      },
      {
        cmd: "Open your book, please",
        title: "تعليمات الفصل: افعل ولا تفعل",
        pre: ["ena1/What's this? It's a pen", "ena1/What colour is it?"],
        desc: R`يقول المعلّم أوامر طوال الحصة: افتح، اقرأ، استمع، اكتب. والممتحن أيضًا. والأمر في الإنجليزية أسهل شيء: الفعل وحده في البداية، [[Open your book]]. وللنهي «لا تفعل»: [[Don't open your book]].

لا فرق بين «افتح» و «افتحي» و «افتحوا». كلها [[open]]. والأدب يأتي من [[please]].`,
        teach: R`## الموقف

تدخل المعلّمة الفصل، وتقول ٦ أوامر متتالية في نصف دقيقة. زميلك فتح الكتاب وبدأ يكتب، وأنت ما زلت تترجم أول كلمة. هذا الدرس يجعلك تنفّذ دون ترجمة.

## استمع: أول خمس دقائق

~~~en Ms_Clark=f Karim=m
Ms_Clark: Good morning, class! Are you ready? || صباح الخير أيها الطلاب! هل أنتم مستعدون؟
Karim: Yes, Ms Clark. || نعم يا أستاذة كلارك.
Ms_Clark: OK. Sit down, please. Open your books at page twelve. || حسنًا. اجلسوا من فضلكم. افتحوا كتبكم على الصفحة ١٢.
Ms_Clark: Look at exercise three. Read the questions. Don't write! || انظروا إلى التمرين ٣. اقرؤوا الأسئلة. لا تكتبوا!
Karim: Sorry, is it page twelve or page twenty? || عفوًا، هل هي الصفحة ١٢ أم الصفحة ٢٠؟
Ms_Clark: Page twelve. One, two. || الصفحة ١٢. واحد، اثنان.
Ms_Clark: Now listen, and write the answers. Are you finished? || الآن استمعوا واكتبوا الإجابات. هل انتهيتم؟
Karim: No, not yet! || لا، ليس بعد!
~~~

[[Are you finished?]] = هل انتهيت؟ و [[Not yet]] = ليس بعد. احفظهما كما هما، فستسمعهما في كل حصة.

~~~order Put the words in order. (رتّب الكلمات)
Open / your / books / at / page / twelve. || افتحوا كتبكم على الصفحة ١٢.
Look / at / exercise / three. || انظروا إلى التمرين ٣.
Are / you / finished? || هل انتهيتم؟
~~~

## استمع: الممتحن يعطيك تعليمات

في امتحان Trinity يضع الممتحن أمامك أشياء وصورًا. وأحيانًا يكون المطلوب أن **تفعل** شيئًا، لا أن تردّ بكلام.

~~~en Examiner=m Amira=f
Examiner: Hello. Sit down, please. || أهلًا. اجلسي من فضلك.
Amira: Thank you. || شكرًا.
Examiner: Look at this picture. Point to the red bag. || انظري إلى هذه الصورة. أشيري إلى الحقيبة الحمراء.
Amira: It's here. || إنها هنا.
Examiner: Good. Where is the key? || جيد. أين المفتاح؟
Amira: It's under the chair. || تحت الكرسي.
Examiner: Very good. Give me the blue pen, please. || جيد جدًا. أعطيني القلم الأزرق من فضلك.
Amira: This pen? || هذا القلم؟
Examiner: Yes, thank you. || نعم، شكرًا.
~~~

عندما ارتبكت أميرة سألت [[This pen?]] وأمسكت القلم. سؤال من كلمتين، وحُلّت المشكلة.

## الكلمات

~~~words ماذا تفعل في الفصل
open | يفتح، وأيضًا: مفتوح | Open the window, please. | افتح النافذة من فضلك.
close | يغلق | Close your books. | أغلقوا كتبكم.
read | يقرأ | Read page ten. | اقرأ الصفحة العاشرة.
look | ينظر (look at = ينظر إلى) | Look at the picture. | انظر إلى الصورة.
sit | يجلس (sit down = اجلس) | Sit down, please. | اجلس من فضلك.
stand | يقف (stand up = قِف) | Stand up, everyone. | قفوا جميعًا.
turn | يُدير، يقلب | Turn the page. | اقلب الصفحة.
do | يفعل (ويساعد أيضًا في النفي والسؤال) | Do exercise four, please. | حُلّ التمرين الرابع من فضلك.
finish | يُنهي | Finish this page, please. | أنهِ هذه الصفحة من فضلك.
teach | يُدرّس، يُعلّم | I teach English. | أُدرّس اللغة الإنجليزية.
~~~

~~~words في الكتاب
a page, pages | صفحة | Open your book at page five. | افتح كتابك على الصفحة الخامسة.
an exercise, exercises | تمرين | This exercise is very long. | هذا التمرين طويل جدًا.
a question, questions | سؤال | Read the question again. | اقرأ السؤال مرة أخرى.
an answer, answers | إجابة، وأيضًا: يجيب | Write your answer here. | اكتب إجابتك هنا.
a lesson, lessons | درس | This is Lesson Two. | هذا هو الدرس الثاني.
~~~

~~~words الناس والمكان
a class, classes | فصل (الطلاب)، وأيضًا: حصة | Good morning, class! | صباح الخير أيها الطلاب!
a classroom, classrooms | فصل (الغرفة نفسها) | Our classroom is number four. | فصلنا رقم أربعة.
a student, students | طالب، طالبة | The students are in the classroom. | الطلاب في الفصل.
a teacher, teachers | معلّم، معلّمة | The teacher is ready. | المعلّم جاهز.
a partner, partners | شريك، زميلك في التمرين | Ask your partner a question. | اسأل زميلك سؤالًا.
ready | جاهز، مستعد | Are you ready? | هل أنت جاهز؟
quiet | هادئ، صامت | Be quiet, please. | الهدوء من فضلكم.
not | ليس، لا (وفي الأمر: لا تفعل) | Do not write on this page. | لا تكتب على هذه الصفحة.
please | من فضلك | Please sit down. | اجلس من فضلك.
~~~

## القاعدة ١: الأمر، الفعل وحده

ابدأ بالفعل مباشرة، دون [[you]] ودون أي زيادة:

| الأمر | بالعربية |
|---|---|
| [[Open your book.]] | افتح / افتحي / افتحوا الكتاب |
| [[Read the question.]] | اقرأ السؤال |
| [[Be quiet.]] | اهدأ، اسكت |

- شكل واحد للرجل وللمرأة وللفصل كله.
- أصل [[am]] و [[is]] و [[are]] هو [[be]]، وفي الأمر تعود [[be]]: [[Be ready at nine.]] = كن جاهزًا في الساعة التاسعة.
- [[You open your book]] ليست أمرًا. معناها «أنت تفتح كتابك».

~~~en أوامر كل حصة
Open your book. Close the door. || افتح الكتاب. أغلق الباب.
Listen and repeat. || استمع وكرّر.
Look at page six. || انظر إلى الصفحة السادسة.
Write your name here. || اكتب اسمك هنا.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
(sit) [Sit] down, please. || اجلس من فضلك.
(be) [Be] quiet, please. || الهدوء من فضلكم.
(be) [Be] ready at nine. || كن جاهزًا في الساعة التاسعة.
(look) [Look] at page six. || انظر إلى الصفحة السادسة.
~~~

## القاعدة ٢: النهي، Don't + الفعل

[[Don't]] قبل الفعل، والفعل كما هو. وصيغتها الكاملة [[Do not]]:

| افعل | لا تفعل |
|---|---|
| [[Open your book.]] | [[Don't open your book.]] |
| [[Look at the answer.]] | [[Don't look at the answer.]] |
| [[Be late.]] (لا يقولها أحد) | [[Don't be late!]] لا تتأخر! |

في الكلام [[Don't]]. وعلى اللافتات وورقة الامتحان [[Do not]]: [[Do not open this paper]] = لا تفتح هذه الورقة.

[[Not open]] و [[No open]] خطأ. [[not]] وحدها تأتي مع [[am / is / are]]. ومع الأفعال العادية (مثل [[open]] و [[write]]) لا بد من [[do]] قبلها.

~~~en لا تفعل
Don't write in the book. || لا تكتب في الكتاب.
Don't stand up. || لا تقف.
Please don't close the window. || من فضلك لا تغلق النافذة.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
[Don't/Do not] look at the answers. || لا تنظر إلى الإجابات.
[Don't/Do not] be late! || لا تتأخر!
Please [don't/do not] open the door. || من فضلك لا تفتح الباب.
~~~

## القاعدة ٣: الترتيب في الأمر وفي السؤال

| النوع | الترتيب | مثال |
|---|---|---|
| أمر | فعل + ماذا + أين | [[Write your name on the paper.]] |
| نهي | [[Don't]] + فعل + ماذا | [[Don't open the box.]] |
| سؤال جوابه نعم أو لا | [[is / are]] + من + الباقي | [[Are you ready?]] |
| سؤال بكلمة استفهام | كلمة السؤال + [[is / are]] + من | [[Where is your book?]] |

أي أن أول كلمة تقول لك ما المطلوب منك. فعل؟ **افعل**. [[Don't]]؟ **توقّف**. [[is / are]] أو [[What / Where / Who]]؟ **أجب**.

وفي الأمر يأتي الشيء بعد الفعل مباشرة، والمكان في الآخر: [[Write your name here]]. أما [[Write here your name]] فهو ترتيب الجملة العربية، وهو خطأ في الإنجليزية.

~~~en أمر أم سؤال؟
Read the question. || اقرأ السؤال. (أمر)
Where is the question? || أين السؤال؟ (سؤال)
Is the exercise on page nine? || هل التمرين في الصفحة التاسعة؟ (سؤال)
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Please ___. || من فضلك اكتب اسمك هنا.
- write your name here *
- write here your name
- your name write here
> الشيء بعد الفعل مباشرة، والمكان في الآخر.
? ___ you ready? || هل أنت مستعد؟
- Are *
- Is
- Do
> سؤال جوابه نعم أو لا: [[are]] قبل [[you]].
? ___ the box. || لا تفتح الصندوق.
- Don't open *
- Not open
- Open not
> النهي: [[Don't]] + الفعل كما هو.
~~~

## القاعدة ٤: الأمر بأدب

الأمر وحده عادي من المعلّم، وفي الامتحان، وفي وصفة طعام. أما منك أنت لمعلّمك أو لشخص غريب فيبدو جافًا.

| الدرجة | الجملة |
|---|---|
| جاف | [[Open the window.]] |
| مهذّب | [[Open the window, please.]] |
| الأفضل مع شخص لا تعرفه | [[Can you open the window, please?]] |

[[Can you …, please?]] قالب جاهز: ضع أي فعل مكان النقاط. وقاعدة [[can]] نفسها تأتي في وحدة العمل والدراسة.

[[please]] تأتي في البداية أو في الآخر. وفي الآخر تسبقها فاصلة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ you open the window, please? || طلب مهذّب: تريد أن يفتح النافذة.
- Can *
- Do
- Are
> القالب المحفوظ للطلب المهذّب: [[Can you …, please?]]
? Close the door, ___. || أغلق الباب (طلب بأدب).
- please *
- excuse me
- hello
> [[please]] للطلب، وتأتي في الآخر بعد فاصلة.
~~~

## تبدأ الكلام مع شخص

قبل أن تطلب أو تسأل، افتح الكلام. الدخول في الموضوع مباشرة يبدو غريبًا:

~~~en بداية الكلام
Hello! Are you my partner? || أهلًا! هل أنت زميلي في التمرين؟
Excuse me, is this Classroom 4? || لو سمحت، هل هذا الفصل ٤؟
Well, are you ready? || حسنًا، هل أنت جاهز؟
~~~

[[Excuse me]] = «لو سمحت» عندما تلفت نظر شخص. و [[please]] = «من فضلك» عندما تطلب. أما [[Please, is this Classroom 4?]] فخطأ من ترجمة «لو سمحت». و [[Well,]] = «حسنًا».

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___, is this Classroom 4? || ___، هل هذا الفصل ٤؟ (تلفت نظر شخص لا تعرفه)
- Excuse me *
- Please
- Thank you
> لتلفت نظر شخص قبل السؤال: [[Excuse me]].
~~~

## أين الشيء: in و on و under و between و next to

يسألك الممتحن عن مكان شيء في صورة. خمس كلمات تغطي أغلب الحالات، وستعود إليها بالتفصيل في وحدة «البيت والمنطقة»:

| الكلمة | المعنى | مثال |
|---|---|---|
| [[in]] | في، داخل | [[in the box]] |
| [[on]] | على، فوقه وملامس له | [[on the desk]] |
| [[under]] | تحت | [[under the chair]] |
| [[next to]] | بجانب | [[next to the door]] |
| [[between]] | بين شيئين | [[between the door and the window]] |

~~~en Examiner=f Ali=m صورة غرفة
Examiner: Where are the books? || أين الكتب؟
Ali: They're on the desk. || على المكتب.
Examiner: And the bag? || والحقيبة؟
Ali: It's under the desk, next to the box. || تحت المكتب، بجانب الصندوق.
Examiner: Where is the table? || أين الطاولة؟
Ali: It's between the two chairs. || بين الكرسيين.
~~~

الرد [[It's]] للمفرد و [[They're]] للجمع. و «تحت المكتب» ترجمتها [[under the desk]] دون أي كلمة زائدة: [[under of]] خطأ.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The table is ___ the two chairs. || كرسي على يمين الطاولة، وكرسي على يسارها.
- between *
- next
- in
> [[between]] لشيء في الوسط بين شيئين.
? The bag is next ___ the box. || الحقيبة بجانب الصندوق.
- to *
- of
- at
> [[next to]] كلمتان دائمًا.
? The keys are ___ the bag. || الحقيبة مغلقة، والمفاتيح داخلها.
- in *
- on
- under
> «في، داخل» = [[in]].
~~~

## نفّذ دون أن تترجم

شغّل الأسطر واحدًا واحدًا، و**قم بالحركة** فعلًا. لا تقل المعنى بالعربية. وإذا توقفت عند سطر، فشغّله بالسرعة البطيئة.

~~~en للتنفيذ
Stand up. || قِف.
Look at the door. || انظر إلى الباب.
Sit down. Don't write. || اجلس. لا تكتب.
Open a book at page ten. || افتح أي كتاب على الصفحة العاشرة.
Read one word. Close the book. || اقرأ كلمة واحدة. أغلق الكتاب.
~~~

في مستوى A1 يكون الكلام الذي يُطلب منك فهمه **بطيئًا** وموجّهًا إليك أنت، والتعليمات **قصيرة**. فلا تتوتر من الجملة الطويلة، وابحث عن الفعل الذي في أولها.

## العمل مع زميل

تمرين مشترك: أحدكما يعطي التعليمات والآخر ينفّذ، ثم تتبادلان.

~~~en Lucy=f Omar=m
Lucy: OK, partner. You are A, and I'm B. || حسنًا يا زميلي. أنت A، وأنا B.
Omar: Great. Read question one, please. || رائع. اقرئي السؤال الأول من فضلك.
Lucy: What colour is the teacher's car? || ما لون سيارة المعلّم؟
Omar: It's white. Write it here. || بيضاء. اكتبيها هنا.
Lucy: Now look at question two. Don't turn the page! || الآن انظر إلى السؤال الثاني. لا تقلب الصفحة!
~~~

~~~order Put the words in order. (رتّب الكلمات)
Read / question / one, / please. || اقرأ السؤال الأول من فضلك.
Don't / turn / the / page! || لا تقلب الصفحة!
~~~

## مقارنة بالعربية

- «افتح، افتحي، افتحوا» = [[open]]. ميزة كبيرة: كلمة واحدة تكفي.
- «لا تفتح» كلمتان، و [[Don't open]] كلمتان أيضًا وبالترتيب نفسه: [[Don't]] مكان «لا»، والفعل بعدها كما هو.
- في كثير من اللهجات العربية يقال «اقفل النور»، فيخرج [[close the light]]. [[open]] و [[close]] للباب والكتاب والحقيبة. أما الضوء والتلفاز فـ [[turn on]] و [[turn off]].
- «افتح على صفحة ٥» = [[Open your book at page five]] أو [[Turn to page five]].
- «فصل» في العربية للغرفة وللطلاب. أما في الإنجليزية فـ [[classroom]] للغرفة، و [[class]] للطلاب أو للحصة. و [[lesson]] الدرس.

## النطق

- **[[close]]** فعلًا تُنطق /kləʊz/ بـ ز في آخرها.
- **[[answer]]** /ˈɑːnsə/ «آنسَه»: الـ [[w]] لا تُنطق. و **[[question]]** /ˈkwestʃən/ «كوِستشَن»: الـ [[t]] صارت «تش».
- **[[quiet]]** /ˈkwaɪət/ مقطعان «كواي-أت» (هادئ). و **[[quite]]** /kwaɪt/ مقطع واحد (إلى حدّ ما). كلمتان مختلفتان.
- **[[exercise]]** /ˈeksəsaɪz/: الضغط على أولها.
- **[[sit]]** قصيرة /sɪt/. و [[seat]] (مقعد) طويلة.
- **[[Don't]]** /dəʊnt/: في الكلام السريع تضيع الـ [[t]]، «دُون أوبن». لذلك انتبه: إذا سمعت «دون» في البداية فالمعنى **لا تفعل**.
- **النغمة:** صوت الأمر ينخفض في آخره. إذا رفعته في الآخر بدا سؤالًا.

## قلها بصوتك

~~~speak
Open your books at page twelve. || افتحوا كتبكم على الصفحة ١٢.
Don't look at the answers. || لا تنظر إلى الإجابات.
Sit down, please. || اجلس من فضلك.
Can you close the door, please? || هل يمكنك أن تغلق الباب من فضلك؟
It's on the desk, next to the window. || إنه على المكتب، بجانب النافذة.
~~~

## إملاء

~~~dictate
Open your book at page ten.
f: Read the question again.
Don't write in the book.
f: The bag is under the chair.
Are you ready?
~~~

## استمع وأجب

~~~hear
f: Close your books, please. || أغلقوا كتبكم من فضلكم.
? The book is now… || الكتاب الآن…
- open || مفتوح
- closed * || مغلق

m: Don't read page eight. Read page nine. || لا تقرأ الصفحة الثامنة. اقرأ الصفحة التاسعة.
? Which page is it? || أي صفحة؟
- 8
- 9 *
- 89

f: The red pen is on the desk, and the blue pen is in the box. || القلم الأحمر على المكتب، والقلم الأزرق في الصندوق.
? Where is the blue pen? || أين القلم الأزرق؟
- on the desk || على المكتب
- in the box * || في الصندوق
- under the box || تحت الصندوق

m: Are you ready? || هل أنت جاهز؟
? Choose the answer. || اختر الرد.
- Yes, I am. * || نعم.
- Yes, it is. || نعم (عن شيء).
- Open the door. || افتح الباب.
~~~

## من الحياة الحقيقية

~~~yt nzVjElgPR9c Imperatives: giving instructions (British Council, ESOL Nexus)
- **قبل التشغيل:** قل ٥ أوامر سمعتها في الدرس، واثنين بـ [[Don't]].
- **أثناء المشاهدة:** اكتب كل فعل أمر تسمعه، وضع علامة على ما يأتي معه [[Don't]] أو [[please]].
- **بعد المشاهدة:** حوّل ٣ أوامر مما كتبت إلى نهي، وقلها بصوت عالٍ.
~~~`,
        deep: {
          why: R`أي امتحان لغة يبدأ بتعليمات، ومن لا يفهم التعليمات يخسر درجة يعرف إجابتها. ومعيار A1 ينص على أن تفهم التعليمات التي تُقال لك ببطء وعناية، وتنفّذ توجيهات قصيرة. وخارج الفصل الأمر نفسه: لافتة، ووصفة، وممرضة تقول لك [[Sit down, please]].`,
          how: R`استمع إلى **أول كلمة**. فعل؟ نفّذه. [[Don't]]؟ لا تفعله. كلمة استفهام أو [[is / are]]؟ أجب. ثم ابحث عن الاسم: [[book]]، [[page]]، [[door]]. الفعل والاسم يعطيانك أغلب المطلوب، والباقي تفهمه مما حولك.`,
          when: R`الأمر الصريح عندما يكون دورك أن توجّه: معلّم، أو لعبة، أو تمرين مع زميل، أو وصفة. و [[please]] مع أي طلب لنفسك. و [[Can you …, please?]] مع الغريب والمعلّم. و [[Do not]] الكاملة في المكتوب الرسمي فقط.`,
          mistakes: R`- [[You open the book!]]: احذف [[You]].
- [[Not write]] و [[No write]]: الصواب [[Don't write]].
- [[Don't to write]] و [[Don't writing]]: الفعل كما هو: [[Don't write]].
- [[Open the light]]: الصواب [[Turn on the light]].
- [[Look the picture]] و [[Listen me]]: الصواب [[Look at the picture]] و [[Listen to me]].
- [[Be quite]]: الصواب [[Be quiet]].
- [[Sit down]] لمعلّمك دون [[please]]: جافة.`
        },
        try: R`اليوم، كلما فعلت شيئًا في البيت، قل أمره لنفسك بالإنجليزية قبله: [[Open the door. Sit down. Close the window. Read this page.]] وإذا كنت تستخدم الهاتف، فغيّر لغته إلى الإنجليزية ساعة، وستجد [[Open]] و [[Close]] و [[Turn off]] في كل مكان.`,
        practice: [
          { lvl: 'سريع', t: R`**Match the instructions with the actions. (صِل التعليمات بالأفعال)** (١) [[Stand up.]] (٢) [[Turn the page.]] (٣) [[Don't write.]] (٤) [[Look at your partner.]] (٥) [[Be quiet.]] الأفعال: تنظر إلى زميلك، تترك القلم، تقف، تسكت، تقلب الصفحة.`,
            done: R`الخمسة صحيحة في أقل من ١٥ ثانية`,
            sol: R`| المعلّم | أنت |
|---|---|
| [[Stand up.]] | تقف |
| [[Turn the page.]] | تقلب الصفحة |
| [[Don't write.]] | تترك القلم |
| [[Look at your partner.]] | تنظر إلى زميلك |
| [[Be quiet.]] | تسكت |

**الكلمة الصغيرة تُحدث فرقًا:** [[Stand up]] = قِف (من الجلوس)، و [[Stand]] وحدها = ابقَ واقفًا. و [[Sit down]] مثلها.` },
          { lvl: 'سريع', t: R`**Rewrite the sentences in the negative. (أعد كتابة الجمل بالنهي)** (١) [[Open the window.]] (٢) [[Look at the answers.]] (٣) [[Be quiet.]] (٤) [[Please close the door.]]`,
            done: R`أربع جمل فيها [[Don't]]، والفعل بعدها كما هو`,
            sol: R`~~~en
Don't open the window. || (١) لا تفتح النافذة.
Don't look at the answers. || (٢) لا تنظر إلى الإجابات.
Don't be quiet. || (٣) لا تسكت (تكلّم!).
Please don't close the door. || (٤) من فضلك لا تغلق الباب. (please تبقى في البداية)
~~~

**(٣) الغريبة:** حتى [[be]] تأخذ [[Don't]] في النهي. [[Be not quiet]] خطأ، مع أنك تقول في الجملة العادية [[I'm not quiet]]. ويصح أيضًا [[Do not]] في الأربع.` },
          { lvl: 'تطبيق', t: R`**Put the words in order. (رتّب الكلمات)** وضع في آخر كل جملة [[.]] أو [[?]]: (١) [[page / your / open / at / book / five]] (٢) [[you / ready / are]] (سؤال: هل أنت جاهز؟) (٣) [[the / write / don't / in / book]] (٤) [[your / where / partner / is]] (٥) [[here / name / your / write]]`,
            done: R`٣ أوامر بنقطة، وسؤالان بـ [[?]]`,
            sol: R`~~~en
Open your book at page five. || (١) افتح كتابك على الصفحة الخامسة. (أمر: الفعل أولًا)
Are you ready? || (٢) هل أنت جاهز؟ (سؤال: are قبل you)
Don't write in the book. || (٣) لا تكتب في الكتاب. (نهي)
Where is your partner? || (٤) أين زميلك في التمرين؟ (كلمة الاستفهام أولًا)
Write your name here. || (٥) اكتب اسمك هنا. (الشيء، ثم المكان)
~~~

**كيف تفكّر:** إذا وُجد فعل مثل [[open]] أو [[write]] ولا يوجد شخص، فهو أمر. وإذا وُجدت [[are / is]] وشخص، فهو سؤال.` },
          { lvl: 'تطبيق', t: R`**Read and answer the questions. (اقرأ وأجب عن الأسئلة)** الصورة: غرفة مكتب. على المكتب كتاب أحمر. تحت المكتب حقيبة سوداء. في الحقيبة مفاتيح. بجانب الباب كرسي. وبين الباب والنافذة طاولة صغيرة. (١) [[Where is the red book?]] (٢) [[Where is the black bag?]] (٣) [[Where are the keys?]] (٤) [[Where is the chair?]] (٥) [[Where is the small table?]]`,
            done: R`٥ إجابات بـ ٥ كلمات مكان مختلفة`,
            sol: R`~~~en
It's on the desk. || (١) على المكتب.
It's under the desk. || (٢) تحت المكتب.
They're in the bag. || (٣) في الحقيبة.
It's next to the door. || (٤) بجانب الباب.
It's between the door and the window. || (٥) بين الباب والنافذة.
~~~

**انتبه إلى (٣):** [[keys]] جمع، فالرد [[They're]]. وهذا ما يبحث عنه ممتحن Trinity في Grade 2: مكان الشيء بكلمة صحيحة، والفعل متفق.` },
          { lvl: 'تطبيق', t: R`**Listen and do. (استمع ونفّذ)** أحضر ورقة وقلمًا. شغّل كل سطر مرتين ونفّذه دون أن تنظر إلى الترجمة. وفي النهاية قارن ورقتك بالوصف.`,
            done: R`الورقة مطابقة للوصف، دون أن تفتح الترجمة`,
            sol: R`~~~en
f: Write your name on the paper. || اكتب اسمك على الورقة.
f: Write number seven next to your name. || اكتب الرقم سبعة بجانب اسمك.
f: Under your name, write three colours. || تحت اسمك اكتب ثلاثة ألوان.
f: Don't write black. || لا تكتب «أسود».
f: Now write a small letter A between two big letters. || الآن اكتب حرف A صغيرًا بين حرفين كبيرين.
~~~

**شكل الورقة:** اسمك، وبجانبه 7. وتحت اسمك ٣ ألوان بالإنجليزية ليس بينها [[black]]. وبعدها شيء مثل: [[B a C]].

**إذا كتبت black:** التقطت أذنك الكلمة الأخيرة وفاتتها [[Don't]]. هذا أشهر خطأ في تعليمات الامتحان.` },
          { lvl: 'تحدي', t: R`**Be the teacher. (كن المعلّم)** اكتب ٩ تعليمات لزميلك (أو لشخص في البيت) بالترتيب: ٦ أوامر، واثنتين بـ [[Don't]]، وطلبًا واحدًا بـ [[Can you …, please?]]. وابدأ بجملة تفتح الكلام. قلها له وانظر ماذا ينفّذ.`,
            done: R`٩ تعليمات، وكل أمر يبدأ بالفعل، والآخر نفّذ ٦ منها على الأقل دون ترجمة`,
            sol: R`**نموذج:**

~~~en Salma=f
Salma: Hello! Are you ready? || أهلًا! هل أنت جاهز؟
Salma: Stand up, please. Look at the window. || قِف من فضلك. انظر إلى النافذة.
Salma: Open the door. Don't close the door! || افتح الباب. لا تغلق الباب!
Salma: Now sit down. Open this book at page twenty. || الآن اجلس. افتح هذا الكتاب على الصفحة العشرين.
Salma: Read the first word. Don't read it in Arabic! || اقرأ أول كلمة. لا تقرأها بالعربية!
Salma: Can you write it on this paper, please? || هل يمكنك أن تكتبها على هذه الورقة من فضلك؟
Salma: Thank you! Very good! || شكرًا! جيد جدًا!
~~~

**قيّم نفسك من ٥:** (١) بدأت بتحية وسؤال. (٢) لا [[You]] قبل الأوامر. (٣) [[Don't]] + الفعل كما هو. (٤) [[look at]] مع [[at]]. (٥) شكرته في النهاية.

**إذا لم ينفّذ:** قلها مرة أخرى أبطأ وأشر بيدك. هذا ما يفعله المعلّم، وهذا حقك عندما تكون مكانه. والدرس القادم كله عن ذلك.` },
        ],
        ref: [
          { t: "Trinity GESE Guide for Teachers: Conversation phase (ص ١١)، و Grade 1 (ص ١٣)، و prepositions في Grade 2 (ص ٢٠ و ٢١)", url: "https://www.trinitycollege.com/resource?id=5650" },
          { t: "Functions and Notions A1 (Breakthrough): opening a conversation (ص ٤)، و requesting others to do something (ص ٣)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          { t: "Cambridge Grammar: Imperative clauses (Be quiet!)", url: "https://dictionary.cambridge.org/grammar/british-grammar/imperative-clauses-be-quiet" },
          { t: "CEFR Companion volume: Understanding announcements and instructions، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
        ]
      },
      {
        cmd: "Sorry, I don't understand",
        title: "عندما لا تفهم: أعِد، وأبطئ، وما المعنى",
        pre: ["ena1/Open your book, please"],
        desc: R`أهم درس في الوحدة. ستقابل كلامًا أسرع من مستواك لسنوات، والفرق بين من يكمل الحديث ومن يسكت هو ٨ جمل: [[Sorry, I don't understand]]، و [[Can you say that again, please?]]، و [[Slowly, please]]، و [[What does it mean?]]

وطلب الإعادة لا ينقص منك في الامتحان ولا أمام الناس. معيار A1 نفسه يقول إن الكلام في هذا المستوى معتمد على الإعادة والبطء.`,
        teach: R`## الموقف

قالت موظفة الفندق ٣ جمل في ٥ ثوانٍ. التقطت كلمة [[key]] فقط. أمامك خياران: أن تهزّ رأسك كأنك فهمت وتبحث عن المفتاح نصف ساعة، أو أن تقول جملة واحدة.

## استمع: في الفندق

الموظفة هنا متعاونة: تُبطئ، وتكرّر، وتشير بيدها. وهذا ما يفعله أغلب الناس إذا طلبت منهم.

~~~en Receptionist=f Omar=m
Receptionist: Good evening! Your room is number thirty, and the key is in the box next to the lift. || مساء الخير! غرفتك رقم ٣٠، والمفتاح في الصندوق الذي بجانب المصعد.
Omar: Sorry, I don't understand. Can you speak slowly, please? || عفوًا، لا أفهم. هل يمكنك أن تتكلمي ببطء من فضلك؟
Receptionist: Of course. Your room... is number thirty. || بالطبع. غرفتك… رقم ثلاثين.
Omar: Number thirteen? || رقم ثلاثة عشر؟
Receptionist: No, thirty. Three, zero. || لا، ثلاثون. ثلاثة، صفر.
Omar: Thirty. OK. And the key? Sorry, where? || ثلاثون. حسنًا. والمفتاح؟ عفوًا، أين؟
Receptionist: In the box, next to the lift. || في الصندوق، بجانب المصعد.
Omar: What does "lift" mean? || ماذا تعني lift؟
Receptionist: Look. This is the lift. || انظر. هذا هو المصعد.
Omar: Ah, I understand! Thank you very much. || آه، فهمت! شكرًا جزيلًا.
~~~

عُدّ ماذا طلب عمر: البطء، وتأكيد الرقم، وجزءًا واحدًا فقط ([[Sorry, where?]])، ومعنى كلمة. أربعة طلبات صغيرة، ووصلت المعلومة كاملة.

~~~order Put the words in order. (رتّب الكلمات)
Can / you / speak / slowly, / please? || هل يمكنك أن تتكلم ببطء من فضلك؟
What / does / "lift" / mean? || ماذا تعني lift؟
Ah, / I / understand! || آه، فهمت!
~~~

## استمع: في الفصل

~~~en Ms_Clark=f Karim=m
Ms_Clark: Ask your partner five questions. || اسأل زميلك خمسة أسئلة.
Karim: Sorry, I don't know the word "partner". || عفوًا، لا أعرف كلمة partner.
Ms_Clark: You and Lucy are partners. She's next to you. || أنت ولوسي partners (زميلان في التمرين). إنها بجانبك.
Karim: Ah, OK. And Omar? Is he my partner? || آه، حسنًا. وعمر؟ هل هو زميلي في التمرين؟
Ms_Clark: No, Omar is your classmate. || لا، عمر زميلك في الفصل.
Karim: Can you write that, please? || هل يمكنك أن تكتبيها من فضلك؟
Ms_Clark: No problem! || لا مشكلة!
~~~

## الكلمات

~~~words تفهم ولا تفهم
sorry | آسف، عذرًا | m: Sorry, I don't understand. | آسف، لا أفهم.
understand | يفهم | m: I understand the question. | أنا أفهم السؤال.
know | يعرف | I don't know this word. | لا أعرف هذه الكلمة.
mean | يعني، يقصد | What does this word mean? | ماذا تعني هذه الكلمة؟
a meaning, meanings | معنى | What's the meaning of this sentence? | ما معنى هذه الجملة؟
a problem, problems | مشكلة | No problem! | لا مشكلة!
slow | بطيء، وببطء: slowly | Speak slowly, please. | تكلم ببطء من فضلك.
again | مرة أخرى، ثانيةً | Can you say that again, please? | هل يمكنك أن تقولها مرة أخرى من فضلك؟
~~~

~~~words تطلب من شخص
repeat | يكرّر، يعيد | Listen and repeat. | استمع وكرّر.
help | يساعد، مساعدة | Can you help me, please? | هل يمكنك مساعدتي من فضلك؟
ask | يسأل، يطلب | Ask the teacher. | اسأل المعلّم.
tell | يُخبر، يحكي | Tell me your name, please. | أخبرني باسمك من فضلك.
explain | يشرح | Can you explain this question, please? | هل يمكنك شرح هذا السؤال من فضلك؟
~~~

## قوالب جاهزة، دون قواعد

في هذه الجمل قواعد ستأتي لاحقًا ([[do, does, can]]). **احفظها كما هي**، وغيّر الكلمة التي في داخلها فقط:

| القالب | ما يتغيّر |
|---|---|
| [[I don't understand …]] | [[the question]]، [[this word]] |
| [[What does … mean?]] | أي كلمة |
| [[How do you say … in English?]] | كلمة عربية |
| [[Can you …, please?]] | أي فعل: [[repeat that]]، [[help me]] |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? What does "quiet" ___? || ماذا تعني quiet؟
- mean *
- means
- meaning
> القالب محفوظ: [[What does … mean?]]، و [[mean]] دون [[s]].
? I don't ___ the question. || لا أفهم السؤال.
- understand *
- understands
- understanding
> بعد [[don't]] يأتي الفعل كما هو.
? Can you ___ me, please? || هل يمكنك أن تساعدني من فضلك؟
- help *
- helps
- to help
> بعد [[Can you]] الفعل كما هو، دون [[to]].
~~~

## ١. تقول إنك لا تفهم

~~~en لا أفهم
Sorry? || عفوًا؟ (لم أسمع)
Sorry, I don't understand. || عفوًا، لا أفهم.
Sorry, I don't understand the question. || عفوًا، لا أفهم السؤال.
~~~

[[Sorry?]] لا بد أن **يرتفع** صوتك في آخرها، وإلا فُهمت «آسف» (درس «الأصوات التي تُربك المتعلّم العربي»). وارفع حاجبيك وأمِل رأسك إلى الأمام: كلمة ونبرة وإشارة معًا، وهذا يكفي ليفهم أي شخص أنك لا تتابع.

لا تقل [[What?]] وحدها. معناها «ماذا؟!» وتبدو قليلة الأدب. و [[Pardon?]] صحيحة، وهي رسمية قليلًا.

## ٢. أعِد الكل، أو جزءًا فقط

| تريد | تقول |
|---|---|
| الكلام كله مرة أخرى | [[Can you say that again, please?]]، [[Can you repeat that, please?]]، وأقصر: [[Again, please.]] |
| جزء واحد ينقصك | [[Sorry]] + كلمة استفهام: [[Sorry, where?]]، [[Sorry, what number?]] |

الثانية أذكى: تُظهر أنك فهمت الباقي، فيقول من أمامك الجزء الناقص فقط.

~~~en الكل أو جزء
Can you repeat that, please? || هل يمكنك أن تكرّر ذلك من فضلك؟
Again, please. || مرة أخرى من فضلك.
Sorry, what page? || عفوًا، أي صفحة؟
Sorry, where is it? || عفوًا، أين هو؟
~~~

~~~fill Complete the sentences. (أكمل الجمل)
Can you [repeat] that, please? || هل يمكنك أن تكرّر ذلك من فضلك؟
Can you say that [again], please? || هل يمكنك أن تقولها مرة أخرى من فضلك؟
Sorry, what [page]? || عفوًا، أي صفحة؟
Sorry, [where]? || عفوًا، أين؟
~~~

## ٣. ببطء

~~~en أبطأ
Slowly, please. || ببطء من فضلك.
Can you speak slowly, please? || هل يمكنك أن تتكلم ببطء من فضلك؟
~~~

إذا قلت [[again]] فقط، فسيقولها بالسرعة نفسها. وإذا كانت السرعة هي المشكلة فقل [[slowly]].

## ٤. ماذا يعني، وهل فهمت بشكل صحيح

~~~en المعنى والتأكيد
What does "quiet" mean? || ماذا تعني quiet؟
What's the meaning of this word? || ما معنى هذه الكلمة؟
Can you explain that, please? || هل يمكنك أن تشرح ذلك من فضلك؟
Sorry, you said "thirty"? || عفوًا، هل قلت «ثلاثين»؟
Page ten. Is that right? || الصفحة العاشرة. هل هذا صحيح؟
~~~

التأكيد أهم من المعنى أحيانًا. رقم، أو موعد، أو عنوان: أعِده بصوتك على من أمامك، [[Number thirty?]]، فيقول [[Yes]] أو يصحّح لك.

## ٥. لا أعرف كيف أقولها بالإنجليزية

~~~en تنقصني كلمة
Sorry, I don't know the word. || عفوًا، لا أعرف الكلمة.
What's this in English? || ما اسم هذا بالإنجليزية؟
How do you say this in English? || كيف نقول هذا بالإنجليزية؟
~~~

| معك الكلمة العربية | تقول |
|---|---|
| نافذة | [[What's]] «نافذة» [[in English?]] |
| مظلة | [[How do you say]] «مظلة» [[in English?]] |

هذه تنفع مع معلّم أو زميل يعرف العربية. وإذا كان من أمامك لا يعرف العربية، فأشر إلى الشيء بـ [[this]]، أو صِفه: [[It's a small thing. It's for the door.]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? How do you ___ this in English? || كيف نقول هذا بالإنجليزية؟
- say *
- tell
- speak
> القالب: [[How do you say … in English?]]
? Sorry, I don't know the ___. || عفوًا، لا أعرف ___.
- word *
- mean
- say
> بعد [[the]] يأتي اسم: [[the word]].
~~~

## ٦. اكتبها لي

~~~en الكتابة والتهجئة
Can you write that, please? || هل يمكنك أن تكتب ذلك من فضلك؟
Can you spell that, please? || هل يمكنك أن تتهجّاها من فضلك؟
~~~

للعناوين والأسماء والأرقام الطويلة: لا تعتمد على السمع. أعطِه ورقة أو الهاتف.

## ٧. أعرف ولا أعرف، وتطلب مساعدة

~~~en أعرف ولا أعرف
I know this word. || أعرف هذه الكلمة.
I don't know the answer. || لا أعرف الإجابة.
I don't know. || لا أعرف.
I'm not sure. || لست متأكدًا.
~~~

~~~en مساعدة
Help! || النجدة!
Can you help me, please? || هل يمكنك أن تساعدني من فضلك؟
I have a problem. || عندي مشكلة.
~~~

[[Help!]] وحدها للطوارئ: شخص يغرق مثلًا. أما في الفصل أو في المتجر فقل [[Can you help me, please?]]

**في [[I know]] فخ:** إذا شرح لك المعلّم شيئًا وقلت [[I know]]، فمعناها «أعرف هذا من قبل، ولا أحتاجك». قل [[I understand]] أو [[OK, thank you]].

## say أم tell أم ask؟

| الفعل | ماذا بعده | مثال |
|---|---|---|
| [[say]] | الكلام نفسه | [[Say your name.]] |
| [[tell]] | **الشخص** ثم الكلام | [[Tell me your name.]] |
| [[ask]] | الشخص، أو السؤال | [[Ask Lucy. Ask a question.]] |
| [[explain]] | **الشيء**، لا الشخص | [[Explain this word, please.]] |

[[Say me]] و [[Explain me]] خطأ. و [[Explain me]] بالذات خطأ شائع جدًا، يأتي من ترجمة «اشرح لي».

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ me your name, please. || قل لي اسمك من فضلك.
- Tell *
- Say
- Explain
> بعد [[tell]] يأتي الشخص: [[Tell me]].
? ___ your name. || قل اسمك.
- Say *
- Tell
- Ask
> [[say]] يأتي بعده الكلام نفسه مباشرة.
? Can you explain ___, please? || هل يمكنك أن تشرح هذه الكلمة من فضلك؟
- this word *
- me this word
- me
> بعد [[explain]] الشيء، لا الشخص.
~~~

## استمع ببطء ومع وقفات

الاستماع في A1 هكذا: كلام بطيء جدًا، وبين كل جزء وآخر وقفة طويلة لتلحق أن تفهم. شغّل كل سطر، وتوقف عند النقاط، وقل في ذهنك ماذا وصلك.

~~~en رسالة بطيئة
f: Hello... This is your teacher. || أهلًا… أنا معلّمتك.
f: Our lesson... is in Classroom five. || الدرس… في الفصل رقم خمسة.
f: Please read... page eleven. || اقرأ من فضلك… الصفحة الحادية عشرة.
f: I have a problem with my phone... Please email me. || عندي مشكلة في هاتفي… راسلني بالبريد الإلكتروني من فضلك.
~~~

هذه الوقفات حقك. وفي الحياة الحقيقية لن يعطيك إياها أحد إذا لم تطلبها.

## مقارنة بالعربية

- «لا أفهم» = [[I don't understand]]، و «لا أعرف» = [[I don't know]]: «لا» قبل الفعل في الإنجليزية هي [[don't]]. ومن يقول في العامية «أنا مش فاهم» يترجمها [[I'm not understand]]، وهي خطأ: [[understand]] فعل، ومعه [[don't]]. وكذلك [[I don't know]] لا [[I'm not know]].
- «ماذا تعني كذا؟» ترتيبها يختلف في الإنجليزية: [[What does this word mean?]] الكلمة في الوسط، و [[mean]] في الآخر. و [[What means this word?]] أشهر خطأ في هذا السؤال.
- «نعم؟» في العربية يُردّ بها على من ينادي، ويُطلب بها الإعادة أيضًا. [[Yes?]] للأولى فقط، والثانية [[Sorry?]]
- يقول بعض المتعلّمين «نعم، نعم» وهم لم يفهموا، خجلًا. ومع [[yes]] هذا خطر: سيكمل على أساس أنك موافق.

~~~fill Complete the sentences. (أكمل الجمل)
I [don't/do not] understand. || لا أفهم.
I [don't/do not] know the answer. || لا أعرف الإجابة.
What [does] this word mean? || ماذا تعني هذه الكلمة؟
~~~

## النطق

- **[[know]]** /nəʊ/ مثل [[no]] تمامًا، والـ [[k]] لا تُنطق. و [[I don't know]] في الكلام السريع «أَدُونُّو» /aɪ dəˈnəʊ/.
- **[[understand]]** /ˌʌndəˈstænd/: الضغط على آخر مقطع، وفمك مفتوح في [[stand]].
- **[[mean]]** /miːn/ طويلة. تختلف عن [[men]] و [[man]].
- **[[ask]]** /ɑːsk/: «آسك»، الـ س قبل الـ ك. و «أكس» خطأ.
- **[[explain]]** /ɪkˈspleɪn/ و **[[problem]]** /ˈprɒbləm/ بنفخة هواء مع الـ [[p]].
- **[[Can you say that again?]]**: الضغط على [[say]] و [[again]]، ويرتفع صوتك في الآخر.

## قلها بصوتك

~~~speak
Sorry, I don't understand. || عفوًا، لا أفهم.
Can you say that again, please? || هل يمكنك أن تقولها مرة أخرى من فضلك؟
Can you speak slowly, please? || هل يمكنك أن تتكلم ببطء من فضلك؟
What does this word mean? || ماذا تعني هذه الكلمة؟
I don't know the answer. || لا أعرف الإجابة.
~~~

## إملاء

~~~dictate
Sorry, I don't understand.
f: Can you repeat that, please?
What does this word mean?
f: I don't know the answer.
Can you help me, please?
~~~

## استمع وأجب

~~~hear
f: The classroom is next to the library. || الفصل بجانب المكتبة.
m: Sorry, where? || عفوًا، أين؟
? What does he want? || ماذا يريد؟
- the whole sentence again || الجملة كلها مرة أخرى
- the place again * || المكان مرة أخرى
- a word in Arabic || كلمة بالعربية

m: What does "dictionary" mean? || ماذا تعني dictionary؟
? Choose the answer. || اختر الرد.
- It's a book with words and meanings. * || إنه كتاب فيه كلمات ومعانيها.
- It's on the table. || إنه على الطاولة.
- Yes, I know. || نعم، أعرف.

f: Page fifteen. || الصفحة الخامسة عشرة.
m: Fifty? || خمسون؟
? Which answer is right? || أي رد صحيح؟
- Yes, please. || نعم، من فضلك.
- No, fifteen. One, five. * || لا، خمسة عشر. واحد، خمسة.
- I don't understand. || لا أفهم.
~~~

## من الحياة الحقيقية

~~~yt ctBCLZcWCuE Ways to say you don't understand (BBC Learning English)
- **قبل التشغيل:** نصف دقيقة فقط. اكتب ٣ جمل تطلب بها الإعادة.
- **أثناء المشاهدة:** ضع علامة على الجمل التي عندك، واكتب أي جملة جديدة.
- **بعد المشاهدة:** قل كل جملة ٣ مرات بنبرة سؤال.
~~~

~~~yt bo2okH-vD5g How to ask someone to repeat something (British Council)
- **قبل التشغيل:** كلام الرجل في الفيديو غير مفهوم عن قصد، حتى للإنجليز. لا تحاول أن تفهمه.
- **أثناء المشاهدة:** ركّز على المرأة فقط: عُدّ كم مرة قالت [[sorry]]، وكم مرة طلبت الإعادة.
- **بعد المشاهدة:** كرّر دورها بجمل هذا الدرس.
~~~`,
        deep: {
          why: R`في A1 لا يتوقع أحد منك أن تفهم كل شيء. المتوقع أن **تدير** الموقف. ووصف CEFR لهذا المستوى يقول إنك تتعامل ببساطة، والكلام معتمد على الإعادة والبطء والإصلاح. ودليل LanguageCert يضع «أن تُظهر أنك لا تفهم» و «أن تطلب توضيحًا» في قائمة ما يُختبر في A1. أي أن هذه الجمل مهارة لها مكانها، لا اعتراف بالفشل.`,
          how: R`اسأل نفسك: ماذا ينقصني بالضبط؟ السرعة؟ [[Slowly, please]]. كلمة؟ [[What does … mean?]] رقم أو مكان؟ [[Sorry, what number?]] الكلام كله؟ [[Can you say that again?]] الطلب المحدد يأتي برد أفضل من [[I don't understand]] وحدها.`,
          when: R`فورًا، في أول لحظة لا تفهم فيها. إذا انتظرت ٣ جمل فستحتاج إلى إعادة الكل. وفي الامتحان الشفوي اطلب الإعادة مرة ومرتين، فهذا عادي. أما في امتحان الاستماع المسجّل فلا يوجد من تسأله، فهناك تعتمد على الاستماع الثاني.`,
          mistakes: R`- [[I'm not understand]] و [[I no understand]]: الصواب [[I don't understand]].
- [[What means this word?]]: الصواب [[What does this word mean?]]
- [[What does it means?]]: [[mean]] دون [[s]].
- [[Explain me this]]: الصواب [[Can you explain this, please?]]
- [[Say me your name]]: الصواب [[Tell me your name]].
- [[Repeat!]] وحدها: أمر جاف. الأفضل [[Can you repeat that, please?]]
- [[More slow]]: الصواب [[Slowly, please]].
- [[How do you call this?]]: الصواب [[What's this in English?]]`
        },
        try: R`شغّل أي فيديو بالإنجليزية لمدة دقيقتين. كلما فاتتك كلمة أو جملة، أوقفه وقل بصوت عالٍ الجملة المناسبة: [[Sorry?]] أو [[Slowly, please]] أو [[What does … mean?]]. الهدف أن تخرج الجملة دون تفكير.`,
        practice: [
          { lvl: 'سريع', t: R`**Match the situations with the sentences. (صِل كل موقف بجملته)** المواقف: (١) يتكلم بسرعة. (٢) فهمت كل شيء إلا كلمة [[lift]]. (٣) لم تسمع شيئًا أبدًا. (٤) تريد العنوان مكتوبًا. (٥) تعرف الكلمة بالعربية فقط، وأنت تشير إلى كرسي. (٦) لا تعرف إجابة سؤال المعلّم. الجمل: [[Can you write that, please?]] / [[Sorry, I don't know the answer.]] / [[Can you speak slowly, please?]] / [[How do you say this in English?]] / [[What does "lift" mean?]] / [[Sorry? Can you say that again, please?]]`,
            done: R`٦ مواقف، لكل واحد جملته، دون أن تنظر إلى الحل`,
            sol: R`~~~en
Can you speak slowly, please? || (١) هل يمكنك أن تتكلم ببطء من فضلك؟ (السرعة)
What does "lift" mean? || (٢) ماذا تعني lift؟ (كلمة واحدة)
Sorry? Can you say that again, please? || (٣) عفوًا؟ هل يمكنك أن تقولها مرة أخرى من فضلك؟ (الكل)
Can you write that, please? || (٤) هل يمكنك أن تكتب ذلك من فضلك؟ (كتابة)
How do you say this in English? || (٥) كيف نقول هذا بالإنجليزية؟ (وأنت تشير إلى الكرسي)
Sorry, I don't know the answer. || (٦) عفوًا، لا أعرف الإجابة. (لا أعرف)
~~~

**إذا قلت [[I don't understand]] في المواقف الستة:** صحيحة، لكنها لا توصلك. كلما كان الطلب محددًا، كان الرد أقصر وأنفع.` },
          { lvl: 'تطبيق', t: R`**Complete the questions. (أكمل الأسئلة)** ضاع جزء من الجملة في الضجيج، فاسأل عن الجزء الناقص فقط: (١) [[Open your book at page …]] ← [[Sorry, what …?]] (٢) [[The keys are in the …]] ← [[Sorry, …?]] (٣) [[My name is …]] ← [[Sorry, what's your …?]] (٤) [[My phone number is …]] ← [[Sorry, what's the …?]] (٥) [[My bag is …]] (يقول اللون) ← [[Sorry, what … is it?]]`,
            done: R`٥ أسئلة قصيرة، كل واحد عن الجزء الضائع فقط`,
            sol: R`~~~en
Sorry, what page? || (١) عفوًا، أي صفحة؟
Sorry, where? || (٢) عفوًا، أين؟
Sorry, what's your name? || (٣) عفوًا، ما اسمك؟
Sorry, what's the number? || (٤) عفوًا، ما الرقم؟
Sorry, what colour is it? || (٥) عفوًا، ما لونها؟
~~~

**الكلمات الناقصة:** [[page]]، و [[where]]، و [[name]]، و [[number]]، و [[colour]].

**لماذا هذا أفضل من [[Can you repeat that?]]:** سيقول من أمامك كلمة واحدة بدل الجملة كلها، وفرصة أن تفهمها أعلى. وتبدو أيضًا متابعًا.` },
          { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[I'm not understand.]] (٢) [[What means "partner"?]] (٣) [[Explain me this word, please.]] (٤) [[Can you say me your name?]] (٥) [[I not know.]] (٦) [[Can you repeat slow, please?]]`,
            done: R`٦ جمل صحيحة، وقلت كل واحدة مرتين`,
            sol: R`~~~en
I don't understand. || (١) لا أفهم. (فعل، فمعه don't)
What does "partner" mean? || (٢) ماذا تعني partner؟ (القالب: What does … mean)
Can you explain this word, please? || (٣) هل يمكنك أن تشرح هذه الكلمة من فضلك؟ (بعد explain الشيء)
Can you tell me your name? || (٤) هل يمكنك أن تخبرني باسمك؟ (tell معها الشخص)
I don't know. || (٥) لا أعرف. (don't مرة أخرى)
Can you repeat slowly, please? || (٦) هل يمكنك أن تعيد ببطء من فضلك؟ (كيف يكرّر؟ slowly)
~~~

**(١) و (٥) الفكرة نفسها:** النفي مع [[am / is / are]] (وبعدها صفة أو اسم) = [[not]] بعدها. والنفي مع فعل عادي = [[don't]]. [[I'm not ready]] لكن [[I don't know]]. ويصح [[I do not understand]] و [[I do not know]] بالصيغة الكاملة.` },
          { lvl: 'تطبيق', t: R`**Listen and choose the best answer. (استمع واختر أنسب رد)** هذا شكل LanguageCert Listening Part 2: جملة قصيرة و ٣ ردود. استمع إلى كل سطر مرتين فقط.`,
            done: R`٤ من ٤، أو عرفت الكلمة التي فاتتك في كل خطأ`,
            sol: R`~~~hear
m: Sorry, can you say that again? || عفوًا، هل يمكنك أن تقولها مرة أخرى؟
? Choose the answer. || اختر الرد.
- Yes, of course. It's Kate Hill. * || نعم بالطبع. الاسم كيت هيل.
- No, I'm not. || لا، لست كذلك.
- You're welcome. || عفوًا.

f: Can you help me, please? || هل يمكنك أن تساعدني من فضلك؟
? Choose the answer. || اختر الرد.
- I'm fine, thanks. || بخير، شكرًا.
- Of course. What's the problem? * || بالطبع. ما المشكلة؟
- Nice to meet you. || فرصة سعيدة.

m: How do you spell "answer"? || كيف تُكتب answer؟
? Choose the answer. || اختر الرد.
- A, N, S, W, E, R. * || حروف الكلمة
- It's an answer. || إنها إجابة.
- I don't understand the question. || لا أفهم السؤال.

f: What does "quiet" mean? || ماذا تعني quiet؟
? Choose the answer. || اختر الرد.
- Yes, it is. || نعم.
- It's in the classroom. || إنه في الفصل.
- It means "not loud". * || تعني «ليس عالي الصوت».
~~~

**المفتاح:** أول كلمتين. [[Can you help]] تحتاج إلى موافقة. [[How do you spell]] تحتاج إلى حروف. [[What does … mean]] تحتاج إلى معنى.` },
          { lvl: 'تطبيق', t: R`**Put the chat in order. (رتّب المحادثة)** وحدّد من يكتب كل سطر (Mia أو Hassan، وميا تبدأ): [[Sorry, what does "classmate" mean?]] / [[Hi, Hassan! Are you in my class? We are classmates!]] / [[Ah, I understand! Yes, we are classmates.]] / [[You and I are in the same class. We are classmates.]]`,
            done: R`الترتيب صحيح، وتستطيع أن تقول أي كلمة ربطت كل سطر بالذي قبله`,
            sol: R`~~~en Mia=f Hassan=m
Mia: Hi, Hassan! Are you in my class? We are classmates! || أهلًا يا حسن! هل أنت في فصلي؟ نحن زميلان!
Hassan: Sorry, what does "classmate" mean? || عفوًا، ماذا تعني classmate؟
Mia: You and I are in the same class. We are classmates. || أنا وأنت في الفصل نفسه. نحن زميلان.
Hassan: Ah, I understand! Yes, we are classmates. || آه، فهمت! نعم، نحن زميلان.
~~~

**كيف تصل إليه:** التحية في السطر الأول. وسؤال المعنى لا بد أن يأتي بعده شرح. و [[Ah, I understand]] تأتي بعد الشرح مباشرة. شرحت ميا الكلمة بجملة سهلة، دون ترجمة. وهذه مهارة تتعلّمها منها.` },
          { lvl: 'تحدي', t: R`**Write a phone call. (اكتب مكالمة)** (١٠ أسطر على الأقل) مع موظفة تتكلم بسرعة، وتعطيك عنوانًا ورقمًا. لا بد أن تطلب ٤ أشياء مختلفة: البطء، وجزءًا ناقصًا، ومعنى كلمة أو تهجئتها، وتأكيدًا. ثم سجّلها بصوتين.`,
            done: R`٤ طلبات بأربع جمل مختلفة، وتأكّد العنوان والرقم في النهاية`,
            sol: R`**نموذج:**

~~~en Clerk=f Youssef=m
Clerk: Hello! The English class is at nineteen, Queen Street. || أهلًا! دورة الإنجليزية في ١٩ شارع كوين.
Youssef: Sorry, can you speak slowly, please? || عفوًا، هل يمكنك أن تتكلمي ببطء من فضلك؟
Clerk: Of course. Nineteen... Queen Street. || بالطبع. تسعة عشر… شارع كوين.
Youssef: Sorry, what street? || عفوًا، أي شارع؟
Clerk: Queen Street. || شارع كوين.
Youssef: Can you spell that, please? || هل يمكنك أن تتهجّيه من فضلك؟
Clerk: Yes. Q, U, double E, N. || نعم. كيو، يو، دبل إي، إن.
Youssef: Thank you. Number ninety, Queen Street. Is that right? || شكرًا. رقم تسعين، شارع كوين. هل هذا صحيح؟
Clerk: No, nineteen. One, nine. || لا، تسعة عشر. واحد، تسعة.
Youssef: Nineteen. I understand now. Thank you very much! || تسعة عشر. فهمت الآن. شكرًا جزيلًا!
Clerk: You're welcome. Goodbye! || عفوًا. مع السلامة!
~~~

**أهم سطر:** [[Number ninety … Is that right?]] دونه كان سيذهب إلى رقم ٩٠. التأكيد في النهاية يمسك الخطأ الذي لا تعرف أذنك أنها أخطأت فيه.

**قيّم نفسك من ٥:** البطء، وجزء ناقص بكلمة استفهام، وتهجئة أو معنى، وتأكيد بـ [[Is that right?]]، وشكر في النهاية.` },
        ],
        ref: [
          { t: "Functions and Notions A1 (Breakthrough): repair snags in communication (ص ٤)، و knowledge (ص ٢)، و requesting assistance (ص ٣)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          { t: "LanguageCert ESOL Speaking handbook: A1 functions، indicating lack of understanding (ص ٢٢)", url: "https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
          { t: "Cambridge Grammar: Mean", url: "https://dictionary.cambridge.org/grammar/british-grammar/mean" },
          { t: "CEFR Companion volume: Overall oral interaction و Asking for clarification، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
        ]
      },
      {
        cmd: "Is this your bag?",
        title: "لمن هذا؟ my و his و mine و Sara's",
        pre: ["ena1/What colour is it?", "ena1/I'm from Egypt"],
        desc: R`شيء أمامك وتريد أن تعرف لمن هو: [[Is this your bag?]] = هل هذه حقيبتك؟ والرد [[Yes, it's mine]] = نعم، إنها لي، أو [[No, it's Sara's]] = لا، إنها لسارة.

في العربية يدل آخر الكلمة على المالك: حقيبت**ي**، حقيبت**ه**، حقيبت**هم**. وفي الإنجليزية كلمة مستقلة، ومكانها **قبل** الشيء: [[my bag]]، [[his bag]]، [[their bag]].`,
        teach: R`## الموقف

انتهت الحصة وخرج الجميع، وعلى الطاولات نظارة ومظلة وهاتف. ترفع المعلّمة كل شيء وتسأل: لمن هذا؟

## استمع: بعد الحصة

~~~en Ms_Clark=f Tarek=m Lucy=f
Ms_Clark: Is this your bag, Tarek? || هل هذه حقيبتك يا طارق؟
Tarek: No, it isn't mine. My bag is black. || لا، ليست لي. حقيبتي سوداء.
Lucy: It's Sara's. || إنها لسارة.
Ms_Clark: And these glasses? Are they hers, too? || وهذه النظارة؟ هل هي لها أيضًا؟
Lucy: No, they're mine. Thank you! || لا، إنها لي. شكرًا!
Ms_Clark: And the umbrella? Is it yours or his? || والمظلة؟ هل هي لك أم له؟
Tarek: It's ours. It's the classroom umbrella! || إنها لنا جميعًا. إنها مظلة الفصل!
~~~

في [[My bag]] و [[mine]] معنى «لي». الفرق أن الأولى يأتي بعدها الشيء، والثانية تأتي وحدها، لأن الشيء معروف فلن يُذكر مرة أخرى.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The umbrella is ___. || المظلة لنا.
- ours *
- our
- we
> لا يوجد اسم بعدها، فنقول [[ours]].
? No, it isn't ___. || لا، ليست لي.
- mine *
- my
- I'm
> [[my]] يأتي بعدها الشيء: [[my bag]]. ووحدها [[mine]].
~~~

## استمع: صورة على الهاتف

~~~en Kate=f Adam=m
Kate: Who's that in the photo? || من هذا الذي في الصورة؟
Adam: That's my friend Paul, and that's his new car. || هذا صديقي بول، وهذه سيارته الجديدة.
Kate: It's very nice! And who are they? || إنها جميلة جدًا! ومن هؤلاء؟
Adam: Mia and Leo. They're in their classroom. || ميا وليو. إنهما في فصلهما.
Kate: Is Mia a teacher? || هل ميا معلّمة؟
Adam: No, she's a student. Leo is her teacher. || لا، إنها طالبة. ليو معلّمها.
Kate: And this big white house? Is it yours? || وهذا البيت الأبيض الكبير؟ هل هو لك؟
Adam: No, it isn't! It's a hotel. || لا! إنه فندق.
~~~

~~~order Put the words in order. (رتّب الكلمات)
That's / his / new / car. || تلك سيارته الجديدة.
They're / in / their / classroom. || إنهما في فصلهما.
No, / she's / a / student. || لا، إنها طالبة.
~~~

## الكلمات

~~~words قبل الشيء
his | ـه (للملكية: حقيبته) | His name is Paul. | اسمه بول.
her | ـها (للملكية: حقيبتها) | Her bag is red. | حقيبتها حمراء.
its | ـه، ـها (لشيء أو حيوان) | I like this car and its colour. | تعجبني هذه السيارة ولونها.
our | ـنا (للملكية: فصلنا) | This is our classroom. | هذا فصلنا.
their | ـهم (للملكية: كتبهم) | Their books are on the table. | كتبهم على الطاولة.
~~~

~~~words وحدها، دون الشيء
mine | مِلكي، لي | This pen is mine. | هذا القلم لي.
yours | مِلكك، لكَ، لكِ، لكم | Is this umbrella yours? | هل هذه المظلة لك؟
hers | مِلكها، لها | The red bag is hers. | الحقيبة الحمراء لها.
ours | مِلكنا، لنا | That table is ours. | تلك الطاولة لنا.
theirs | مِلكهم، لهم | The white car is theirs. | السيارة البيضاء لهم.
~~~

~~~words أشياء تضيع، وأسئلة
glasses | نظارة (بصيغة الجمع دائمًا) | Where are my glasses? | أين نظارتي؟
an umbrella, umbrellas | مظلة | Is that your umbrella? | هل تلك مظلتك؟
a card, cards | بطاقة | This is my student card. | هذه بطاقتي الطلابية.
a photo, photos | صورة (بالكاميرا) | Who's that in the photo? | من هذا الذي في الصورة؟
who | مَن | Who is your teacher? | مَن معلّمك؟
or | أم، أو | Is it blue or green? | هل هو أزرق أم أخضر؟
~~~

## القاعدة ١: my و your و his… قبل الشيء

| مَن | الضمير | لمن | مثال |
|---|---|---|---|
| أنا | [[I]] | [[my]] | [[my pen]] قلمي |
| أنتَ، أنتِ، أنتم | [[you]] | [[your]] | [[your pen]] قلمك |
| هو | [[he]] | [[his]] | [[his pen]] قلمه |
| هي | [[she]] | [[her]] | [[her pen]] قلمها |
| شيء أو حيوان | [[it]] | [[its]] | [[its colour]] لونها |
| نحن | [[we]] | [[our]] | [[our pens]] أقلامنا |
| هم | [[they]] | [[their]] | [[their pens]] أقلامهم |

- المهم **صاحب الشيء**، لا الشيء نفسه: [[his bag]] إذا كان صاحبها رجلًا، مع أن «حقيبة» مؤنثة في العربية.
- الشيء واحد أو أكثر، والكلمة كما هي: [[her key, her keys]].
- دون [[a]] ودون [[the]]: [[my bag]] فقط.

~~~en صاحب الشيء هو الذي يحدد
This is Omar, and this is his car. || هذا عمر، وهذه سيارته.
This is Mona, and this is her car. || هذه منى، وهذه سيارتها.
Tom and Kate are here. Their car is white. || توم وكيت هنا. سيارتهما بيضاء.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This is Mona, and this is ___ bag. || هذه منى، وهذه حقيبتها.
- her *
- hers
- she
> قبل الاسم [[her]]. و [[hers]] تأتي وحدها.
? We are students. ___ classroom is big. || نحن طلاب. فصلنا كبير.
- Our *
- Ours
- We
> [[we]] للفاعل، و [[our]] قبل الشيء.
? This is my umbrella. ___ colour is red. || هذه مظلتي. لونها أحمر.
- Its *
- It's
- It
> لون المظلة: [[its]] دون [[']]. أما [[It's]] فهي [[It is]].
? Tom and Kate are in Class 2. ___ classroom is small. || توم وكيت في الفصل ٢. فصلهما صغير.
- Their *
- They
- Theirs
> قبل الاسم [[their]].
~~~

## القاعدة ٢: mine و yours… وحدها

عندما يكون الشيء معروفًا، لا تحتاج أن تذكره مرة أخرى. كلمة واحدة تقوم مقام الكلمتين:

| بدل أن تقول | قل |
|---|---|
| [[It's my bag.]] | [[It's mine.]] |
| [[It's your bag.]] | [[It's yours.]] |
| [[It's his bag.]] | [[It's his.]] (كما هي) |
| [[It's her bag.]] | [[It's hers.]] |
| [[It's our bag.]] | [[It's ours.]] |
| [[It's their bag.]] | [[It's theirs.]] |

كلها تنتهي بـ [[s]] إلا [[mine]]. و [[its]] لا تأتي وحدها. ولا يأتي بعد هذه الكلمات اسم: [[mine bag]] خطأ.

~~~en مع الشيء، ووحدها
This is my phone. This phone is mine. || هذا هاتفي. هذا الهاتف لي.
Her pen is red. Mine is blue. || قلمها أحمر. وقلمي أزرق.
Are these keys yours? No, they're theirs. || هل هذه المفاتيح لك؟ لا، إنها لهم.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
This umbrella is (she) [hers]. || هذه المظلة لها.
Those chairs are (we) [ours]. || تلك الكراسي لنا.
Is this pen (you) [yours]? || هل هذا القلم لك؟
The black bag is (I) [mine]. || الحقيبة السوداء لي.
The keys are (they) [theirs]. || المفاتيح لهم.
~~~

## القاعدة ٣: حقيبة سارة = Sara's bag

مع الأسماء أضف [['s]] في آخر اسم **صاحب** الشيء، والشيء بعده:

| بالعربية | بالإنجليزية |
|---|---|
| حقيبة سارة | [[Sara's bag]] |
| سيارة السيد كينغ | [[Mr King's car]] |
| الحقيبة لسارة | [[The bag is Sara's.]] |

الترتيب معكوس: في العربية الشيء أولًا، وفي الإنجليزية صاحبه أولًا. والقاعدة كاملة، مع الجمع والعائلة، في درس [[This is my mother]].

ولـ [['s]] معنيان والشكل واحد: [[Sara's bag]] (حقيبة سارة)، و [[Sara's here]] (Sara is = سارة هنا). انظر إلى ما بعدها: إذا جاء بعدها شيء يُملك، فهي للملكية.

~~~fill Complete the sentences. (أكمل الجمل)
This is (Omar) [Omar's] phone. || هذا هاتف عمر.
The red pen is (Kate) [Kate's]. || القلم الأحمر لكيت.
Is that (Ms Clark) [Ms Clark's] umbrella? || هل تلك مظلة الأستاذة كلارك؟
~~~

## القاعدة ٤: who أم whose؟

| السؤال | تسأل عن | الرد |
|---|---|---|
| [[Who's that?]] (= Who is) | الشخص | [[That's Paul.]] |
| [[Whose is this?]] | صاحب الشيء | [[It's Paul's.]] |
| [[Whose bag is this?]] | صاحب الشيء | [[It's mine.]] |

[[Who's]] و [[whose]] نطقهما واحد تمامًا /huːz/. وعند الاستماع يفرّق بينهما الكلام الذي بعدهما.

~~~en مَن، ولمن
Who's your teacher? Ms Clark. || مَن معلّمك؟ الأستاذة كلارك.
Whose pen is this? It's Omar's. || لمن هذا القلم؟ إنه لعمر.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ umbrella is this? It's Lucy's. || لمن هذه المظلة؟ إنها للوسي.
- Whose *
- Who's
- Who
> تسأل عن صاحب الشيء، والشيء بعدها: [[Whose umbrella]].
? ___ that? That's my teacher. || من ذلك؟ إنه معلّمي.
- Who's *
- Whose
- Who
> تسأل عن شخص: [[Who is]] = [[Who's]].
? ___ bag is black? Mine. || لمن الحقيبة السوداء؟ لي.
- Whose *
- Who's
- Who
> الرد [[Mine]]، أي صاحب الشيء.
~~~

## القاعدة ٥: تتأكد، وتصحّح

**تتأكد** بطريقتين: سؤال عادي، أو جملة عادية يرتفع صوتك في آخرها:

~~~en تتأكد
Is this your card? || هل هذه بطاقتك؟
This is your card? || هذه بطاقتك؟ (جملة بنبرة سؤال)
You're Paul's friend. Is that right? || أنت صديق بول. هل هذا صحيح؟
~~~

**تصحّح:** [[No]]، ثم الصحيح مباشرة، و**اضغط بصوتك على الكلمة التي صحّحتها**:

~~~en تصحّح
No, it isn't my card. It's her card. || لا، هذه ليست بطاقتي. إنها بطاقتها هي. (الضغط على her)
Sorry, my name isn't Ben. It's Sam. || عفوًا، اسمي ليس بن. اسمي سام. (الضغط على Sam)
The bag isn't black. It's dark blue. || الحقيبة ليست سوداء. إنها زرقاء داكنة. (الضغط على blue)
~~~

هذا الضغط جزء من الجملة. ودونه لن يعرف من أمامك ما الذي تغيّر.

~~~order Put the words in order. (رتّب الكلمات)
No, / it / isn't / his / card. || لا، ليست بطاقته.
The / umbrella / isn't / black. || المظلة ليست سوداء.
Is / that / right? || هل هذا صحيح؟
~~~

## تسأل الممتحن

في Trinity Grade 2 لا بد أن تسأل **أنت** الممتحن سؤالًا بسيطًا واحدًا على الأقل، وأسهل موضوع هو الأشياء التي أمامك. حضّر سؤالين واحفظهما:

~~~en Amira=f Examiner=m
Amira: Is this your pen? || هل هذا قلمك؟
Examiner: Yes, it is. It's a nice pen. || نعم. إنه قلم جميل.
Amira: What colour is your car? || ما لون سيارتك؟
Examiner: It's grey. And yours? || رمادية. وسيارتك؟
Amira: Mine is red, and it's very small! || سيارتي حمراء، وصغيرة جدًا!
~~~

## مقارنة بالعربية

- «حقيبتي» كلمة واحدة، و [[my bag]] كلمتان، والمالك **قبل** الشيء.
- نقول بالعربية «حقيبتي» و «الحقيبة لي». وفي الإنجليزية لا بد أن تختار: هل بعدها اسم؟ [[my]]. لا يوجد اسم؟ [[mine]].
- «حقيبة سارة» ← [[Sara's bag]]. و [[bag Sara]] خطأ، و [[the bag of Sara]] مفهومة لكن لا أحد يقولها.
- «النظارة **جميلة**» مفردة في العربية. و [[glasses]] جمع: [[My glasses are nice]]. وكذلك [[These glasses]]، لا [[this glasses]].

~~~fill Complete the sentences. (أكمل الجمل)
These glasses [are] mine. || هذه النظارة لي.
(this) [These] glasses are new. || هذه النظارة جديدة.
The bag is (Sara) [Sara's]. || الحقيبة لسارة.
~~~

## كلمات نطقها واحد: its و it's

| هذه | وهذه |
|---|---|
| [[its]] لونها، بابها (للملكية) | [[it's]] = it is |
| [[your]] ـكَ، ـكِ (للملكية) | [[you're]] = you are |
| [[their]] ـهم (للملكية) | [[they're]] = they are، و [[there]] هناك |

جرّب أن تفك الاختصار: إذا كانت [[it is]] تصلح في الجملة، فضع الفاصلة العليا [[']]. [[It's red]] ← [[It is red]] تصلح. [[its colour]] ← [[it is colour]] لا تصلح، إذن تُكتب دون [[']].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This is my bag. ___ new. || هذه حقيبتي. إنها جديدة.
- It's *
- Its
- It
> [[It is new]] تصلح، إذن [[It's]].
? ___ keys are in the box. || مفاتيحهم في الصندوق.
- Their *
- They're
- There
> مفاتيح مَن؟ للملكية: [[Their]].
? ___ in Class 2. || إنهم في الفصل ٢.
- They're *
- Their
- There
> [[They are in Class 2]] تصلح، إذن [[They're]].
? Is this ___ pen? || هل هذا قلمك؟
- your *
- you're
- yours
> قبل الاسم [[your]]. و [[you're]] = [[you are]].
~~~

## النطق

- **[[his]]** /hɪz/ بالزاي وحركة قصيرة. و [[he's]] /hiːz/ طويلة.
- **[[her]]** /hɜː/ دون راء. و **[[hers]]** /hɜːz/.
- **[[our]]** /ˈaʊə/ مثل [[hour]] تمامًا. و **[[their]]** /ðeə/ بالذال.
- **[[mine]]** /maɪn/ «ماين». و **[[yours]]** /jɔːz/ بالزاي.
- **[[glasses]]** /ˈɡlɑːsɪz/ «غلاسِز»: ألف طويلة، وآخرها «إِز». و **[[photo]]** /ˈfəʊtəʊ/: الـ [[ph]] = ف.
- **[[or]]** في الاختيار: يرتفع صوتك عند الأول وينخفض عند الثاني: [[Is it yours ↗ or his? ↘]]

## قلها بصوتك

~~~speak
Is this your bag? || هل هذه حقيبتك؟
No, it isn't mine. It's Sara's. || لا، ليست لي. إنها لسارة.
These glasses are his. || هذه النظارة له.
Who's that in the photo? || من هذا الذي في الصورة؟
Is it yours or hers? || هل هي لك أم لها؟
~~~

## إملاء

~~~dictate
Is this your umbrella?
f: No, it's his.
Their car is white.
f: Who's that in the photo?
Those glasses are mine.
~~~

## استمع وأجب

~~~hear
m: Is this your pen, Anna? || هل هذا قلمك يا آنا؟
f: No, mine is red. It's Ben's. || لا، قلمي أحمر. إنه لبن.
? Whose pen is it? || لمن القلم؟
- Anna's || لآنا
- Ben's * || لبن
- the teacher's || للمعلّم

f: Who's that? || من هذا؟
? Choose the answer. || اختر الرد.
- It's mine. || إنه لي.
- That's my friend Karim. * || هذا صديقي كريم.
- It's Karim's. || إنه لكريم.

m: Their car is old, but ours is new. || سيارتهم قديمة، لكن سيارتنا جديدة.
? Which car is new? || أي سيارة جديدة؟
- our car * || سيارتنا
- their car || سيارتهم
~~~

## من الحياة الحقيقية

~~~yt ZT7B4enrn50 Possessive pronouns: mine, yours, his, hers, ours, theirs (Woodward English)
- **قبل التشغيل:** اكتب الكلمات السبع في القاعدة ١، وبجانب كل واحدة ما يقابلها في القاعدة ٢.
- **أثناء المشاهدة:** في النهاية ٨ أسئلة. أوقف الفيديو عند كل سؤال وأجب بصوت عالٍ.
- **بعد المشاهدة:** إذا أخطأت في سؤال، فاكتب جملة بالكلمة نفسها عن شيء عندك.
~~~

~~~yt NemqkWSivMo Stop making these apostrophe mistakes (British Council)
- **قبل التشغيل:** ما الخطأ هنا؟ [[The cat chased it's tail.]] (طاردت القطة ذيلها).
- **أثناء المشاهدة:** في الفيديو ٣ أخطاء مشهورة. اكتب مثالًا لكل واحد منها.
- **بعد المشاهدة:** راجع آخر ٥ جمل كتبتها بيدك، وابحث عن كل [[']] فيها.
~~~`,
        deep: {
          why: R`[[my]] و [[mine]] يفرّقان بين من يتكلم بكلمات ومن يتكلم بجمل. وفي الحياة تحتاجهما كثيرًا: شيء ضاع، أو حقيبة تشبه حقيبتك على سير الحقائب في المطار. وفي Trinity Grade 2 ضمائر الملكية ([[mine, yours, his, hers]]) مكتوبة في القواعد المطلوبة، ومعها أن تسأل الممتحن عن أشيائه.`,
          how: R`خطوتان. (١) مَن صاحب الشيء؟ رجل [[his]]، امرأة [[her]]، أنا [[my]]، مجموعة [[their]]. (٢) هل ستذكر الشيء بعدها؟ نعم: اتركها كما هي. لا: حوّلها إلى الشكل الذي يأتي وحده ([[mine, yours, hers]]). وإذا كان صاحب الشيء اسمًا: الاسم + [['s]] في الحالتين.`,
          when: R`[[mine]] عندما ترد على سؤال أو تقارن: [[Yours is new. Mine is old.]] و [[my bag]] عندما تذكر الشيء أول مرة. و [[Whose]] عندما لا تعرف صاحبه أبدًا. وإذا ظننت أنه لشخص معيّن فاسأله مباشرة: [[Is this yours?]]`,
          mistakes: R`- [[This is mine bag]]: الصواب [[my bag]]، أو [[mine]] وحدها.
- [[Mona and his friend]]: منى امرأة، إذن [[her friend]].
- [[It's the my car]]: [[my]] وحدها.
- [[the bag Sara]]: الصواب [[Sara's bag]].
- [[Who's bag is this?]]: الصواب [[Whose bag is this?]]
- [[The car and it's colour]]: [[its]] دون [[']].
- [[her's]] و [[your's]]: لا توجد [[']] في [[hers]] ولا في [[yours]].
- [[My glasses is here]]: الصواب [[are]].`
        },
        try: R`تجوّل في البيت وأشر إلى ١٠ أشياء، وقل لمن كل شيء بجملتين: [[This is my phone. It's mine.]] و [[That's Dina's bag. It's hers.]] واجعل بينها شيئًا للجميع: [[It's ours.]]`,
        practice: [
          { lvl: 'سريع', t: R`**Complete the sentences with my, your, his, her, its, our or their. (أكمل الجمل)** كل كلمة مرة واحدة على الأكثر: (١) [[This is Tom. … car is red.]] (٢) [[I'm Salma. … bag is small.]] (٣) [[Mia and Leo are here. … teacher is Ms Clark.]] (٤) [[We are in Class 3. … classroom is big.]] (٥) [[Is this … phone, Mrs Hill?]] (٦) [[I like this bag and … colour.]]`,
            done: R`٦ إجابات صحيحة بست كلمات مختلفة`,
            sol: R`~~~en
This is Tom. His car is red. || (١) هذا توم. سيارته حمراء. (توم رجل)
f: I'm Salma. My bag is small. || (٢) أنا سلمى. حقيبتي صغيرة. (أنا)
Mia and Leo are here. Their teacher is Ms Clark. || (٣) ميا وليو هنا. معلّمتهما الأستاذة كلارك. (هما)
We are in Class 3. Our classroom is big. || (٤) نحن في الفصل ٣. فصلنا كبير. (نحن)
Is this your phone, Mrs Hill? || (٥) هل هذا هاتفك يا سيدة هيل؟ (تكلّمها)
I like this bag and its colour. || (٦) تعجبني هذه الحقيبة ولونها. (لون الحقيبة)
~~~

**في (٥) فخ:** [[Mrs Hill]] امرأة، لكنك **تكلّمها**، فتقول [[your]]. ولو كنت تتكلم عنها لقلت [[her]].` },
          { lvl: 'سريع', t: R`**Rewrite the sentences with mine, yours, his, hers, ours or Nour's. (أعد كتابة الجمل دون اسم الشيء)** (١) [[It's my pen.]] (٢) [[They're her glasses.]] (٣) [[It's our table.]] (٤) [[Is it your umbrella?]] (٥) [[They're his keys.]] (٦) [[It's Nour's card.]]`,
            done: R`٦ جمل صحيحة، ليس فيها اسم الشيء`,
            sol: R`~~~en
It's mine. || (١) إنه لي.
They're hers. || (٢) إنها لها.
It's ours. || (٣) إنها لنا.
Is it yours? || (٤) هل هي لك؟
They're his. || (٥) إنها له. (الكلمة لا تتغيّر)
It's Nour's. || (٦) إنها لنور. (الاسم كما هو مع 's)
~~~

**الفعل لا يتغيّر:** [[They're her glasses]] ← [[They're hers]]، لأن النظارة ما زالت جمعًا.` },
          { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** في كل جملة خطأ واحد، وقد يحتاج تصحيحه إلى تغيير أكثر من كلمة: (١) [[This pen is my.]] (٢) [[Anna is here with his friend.]] (٣) [[Whose that? That's Adam.]] (٤) [[It's the car Mr Baker.]] (٥) [[Is this glasses yours?]] (٦) [[Its a red umbrella.]]`,
            done: R`٦ جمل صحيحة، وفرّقت بين [[who's]] و [[whose]]، وبين [[its]] و [[it's]]`,
            sol: R`~~~en
This pen is mine. || (١) هذا القلم لي. (لا يوجد اسم بعدها)
Anna is here with her friend. || (٢) آنا هنا مع صديقتها. (آنا امرأة)
Who's that? That's Adam. || (٣) من هذا؟ هذا آدم. (الرد شخص، إذن Who is)
It's Mr Baker's car. || (٤) إنها سيارة السيد بيكر. (صاحبها أولًا + 's)
Are these glasses yours? || (٥) هل هذه النظارة لك؟ (glasses جمع)
It's a red umbrella. || (٦) إنها مظلة حمراء. (It is تصلح، فالفاصلة العليا لازمة)
~~~

**(٥):** يصح أيضًا [[Are those glasses yours?]] إذا كانت النظارة بعيدة.

**(٢) من أين يأتي هذا الخطأ:** في «صديقتها» يعود الضمير «ها» إلى آنا، وهذا صحيح في العربية والإنجليزية. الخطأ يأتي من السرعة. اسأل: مَن **صاحب** الشيء؟` },
          { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ الرسائل في مجموعة الفصل وأجب عن الأسئلة.`,
            done: R`٤ من ٤ دون أن تفتح الترجمة`,
            sol: R`~~~read Class group
Ms Clark: Hello, class! These things are on my desk: a black umbrella, a blue card and glasses. || الأستاذة كلارك: أهلًا يا طلاب! هذه الأشياء على مكتبي: مظلة سوداء، وبطاقة زرقاء، ونظارة.
Omar: The card is Lucy's. Her name is on it. || عمر: البطاقة للوسي. اسمها عليها.
Lucy: Yes, it's mine! Thanks, Omar. My umbrella is red, not black. || لوسي: نعم، إنها لي! شكرًا يا عمر. مظلتي حمراء، لا سوداء.
Paul: The umbrella is mine. And the glasses are Omar's! || بول: المظلة لي. والنظارة لعمر!
? Whose is the blue card? || لمن البطاقة الزرقاء؟
- Lucy's * || للوسي
- Omar's || لعمر
- Ms Clark's || للأستاذة كلارك
? Whose is the black umbrella? || لمن المظلة السوداء؟
- Lucy's || للوسي
- Paul's * || لبول
- Omar's || لعمر
? What colour is Lucy's umbrella? || ما لون مظلة لوسي؟
- black || أسود
- blue || أزرق
- red * || أحمر
? Where are the glasses now? || أين النظارة الآن؟
- on Omar's desk || على مكتب عمر
- on Ms Clark's desk * || على مكتب الأستاذة كلارك
~~~

**انتبه للأخير:** النظارة **لعمر**، لكنها **على** مكتب المعلّمة. لمن الشيء سؤال، وأين هو سؤال آخر.` },
          { lvl: 'تطبيق', t: R`**Correct the information. (صحّح المعلومة)** يقول شخص معلومة خاطئة عنك أو عن شيء لك. اكتب الرد في جملتين: النفي، ثم الصحيح. ثم قله بصوتك واضغط على الكلمة المهمة. (١) [[Your name is Ben.]] (أنت سام) (٢) [[This is your bag.]] (لمنى) (٣) [[Your car is white.]] (رمادية) (٤) [[You're from Spain.]] (مصر)`,
            done: R`٤ ردود، كل رد جملتان، وفي كل رد كلمة واحدة أقوى من الباقي`,
            sol: R`~~~en A=m B=m
A: Your name is Ben? || اسمك بن؟
B: No, it isn't Ben. It's Sam. || لا، ليس بن. **سام**.
A: This is your bag? || هذه حقيبتك؟
B: No, it isn't mine. It's Mona's. || لا، ليست لي. إنها لـ**منى**.
A: Your car is white? || سيارتك بيضاء؟
B: No, it isn't white. It's grey. || لا، ليست بيضاء. إنها **رمادية**.
A: You're from Spain? || أنت من إسبانيا؟
B: No, I'm not from Spain. I'm from Egypt. || لا، لست من إسبانيا. أنا من **مصر**.
~~~

الكلمة الثقيلة في الترجمة هي التي يقع الضغط على ما يقابلها بالإنجليزية.

**إذا خرجت الكلمات كلها بالقوة نفسها:** سجّل مرة أخرى، وأطِل الكلمة المهمة، ولا ترفع صوتك فقط.` },
          { lvl: 'تحدي', t: R`**Write a dialogue. (اكتب حوارًا)** بعد الحفلة: حوار من ١٠ أسطر بين ٣ أشخاص، وعلى الطاولة ٤ أشياء منسية. لا بد أن يكون فيه: [[Whose]]، و [[mine]] أو [[yours]]، واسم مع [['s]]، وتصحيح معلومة خاطئة، وسؤال بـ [[or]].`,
            done: R`وجدت الأشياء الأربعة أصحابها، والطلبات الخمسة موجودة`,
            sol: R`**نسخة نموذجية:**

~~~en Dina=f Jack=m Maria=f
Dina: Whose phone is this? || لمن هذا الهاتف؟
Jack: It's mine. Thanks! || إنه لي. شكرًا!
Dina: And this umbrella? Is it yours or Maria's? || وهذه المظلة؟ هل هي لك أم لماريا؟
Jack: It's hers. || إنها لها.
Maria: No, it isn't mine. Mine is green. It's Dina's umbrella! || لا، ليست لي. مظلتي خضراء. إنها مظلة دينا!
Dina: Ah, yes! Sorry, it's mine! || آه، نعم! آسفة، إنها لي!
Maria: Are these glasses yours, Jack? || هل هذه النظارة لك يا جاك؟
Jack: Yes, they are. And who are they in this photo? || نعم. ومن هؤلاء في هذه الصورة؟
Maria: That's me and my friend Anna. The photo is ours. || هذه أنا وصديقتي آنا. الصورة لنا.
Jack: OK. Good night, Dina! || حسنًا. تصبحين على خير يا دينا!
~~~

**انظر إلى دينا:** سألت عن مظلتها هي! هذا يحدث، و [[Sorry, it's mine]] أنقذت الموقف.

**قيّم نفسك من ٥:** نقطة لكل طلب من الطلبات الخمسة. وإذا كتبت [[Who's phone]] أو [[mine phone]] فاخصم نقطة.` },
        ],
        ref: [
          { t: "Functions and Notions A1 (Breakthrough): correcting و asking for confirmation (ص ١)، و possessive relations (ص ٧)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          { t: "Cambridge Grammar: Pronouns, possessive (my, mine, your, yours)", url: "https://dictionary.cambridge.org/grammar/british-grammar/pronouns-possessive-my-mine-your-yours-etc" },
          { t: "Cambridge Grammar: Whose", url: "https://dictionary.cambridge.org/grammar/british-grammar/whose" },
          { t: "Trinity GESE Guide for Teachers: Conversation phase (ص ١١)، و Grade 2 (ص ١٩ و ٢٠)", url: "https://www.trinitycollege.com/resource?id=5650" },
        ]
      },
      {
        cmd: "Real talk: Ah, I see!",
        title: "محادثة حقيقية: تُظهر أنك تتابع",
        pre: ["ena1/Open your book, please", "ena1/Sorry, I don't understand", "ena1/Is this your bag?"],
        desc: R`محادثة طويلة في المدرسة: المعلّمة تطلب من كريم أن يحضر صندوقًا من فصل آخر، وكريم يقول «فهمت» في كل مرة. لكن هل فهم فعلًا؟

ومهارة الدرس: الكلمات القصيرة التي تقول لمن يتكلم «أنا معك، أكمل»: [[Right]] و [[I see]] و [[Got it]]. ومعها أهم قاعدة: لا تقلها إذا لم تفهم.`,
        teach: R`## الموقف

الدرس على وشك أن يبدأ، والأقلام في صندوق في فصل آخر. تعطي الأستاذة كلارك كريمًا تعليمات سريعة: أي صندوق، وفي أي فصل، وأين المفتاح. وأنت حين يشرح لك أحد شيئًا، ماذا تقول بين جملة وأخرى؟ بعد هذا الدرس لن تسكت: ستردّ بكلمة قصيرة تُظهر أنك تتابع، وستعرف متى تتوقف وتسأل.

## استمع (١): الصندوق الأحمر

استمع مرة دون الترجمة، وعُدّ على أصابعك: كم مرة قال كريم كلمة معناها «فهمت»؟

~~~en Ms_Clark=f Karim=m
Ms_Clark: Karim, can you help me, please? || كريم، هل يمكنك أن تساعدني من فضلك؟
Karim: Yes, of course. || نعم، طبعًا.
Ms_Clark: Thank you. My red box is in Classroom 6. || شكرًا. صندوقي الأحمر في الفصل ٦.
Karim: Classroom 6. OK. || الفصل ٦. حسنًا.
Ms_Clark: It's on the small table, next to the window. || إنه على الطاولة الصغيرة، بجانب النافذة.
Karim: Next to the window. I see. || بجانب النافذة. فهمت.
Ms_Clark: The pens for the class are in the box. || الأقلام الخاصة بالفصل في الصندوق.
Karim: Right. And is the door open? || حسنًا. وهل الباب مفتوح؟
Ms_Clark: No, it isn't. Here's the key. || لا. تفضّل المفتاح.
Karim: Got it. One minute! || فهمت. دقيقة واحدة!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? What's in Ms Clark's box? || ماذا في صندوق الأستاذة كلارك؟
- the keys
- the books
- the pens *
> قالت: [[The pens for the class are in the box.]] أما المفتاح فمعها هي، وأعطته لكريم.
? Karim says: "Next to the window. I see." What does "I see" mean here? || ما معنى [[I see]] هنا؟
- I can see the window.
- I understand. *
- I don't know.
> كريم ليس في الفصل ٦، فهو لا يرى نافذة. [[I see]] هنا معناها [[I understand]].
~~~

الجواب عن سؤال العدّ: أربع مرات: [[OK]] و [[I see]] و [[Right]] و [[Got it]]. وفي مرتين منها أعاد كلمة مهمة قبلها. والآن: هل سيعود بالصندوق الصحيح؟

## استمع (٢): ماذا في الصندوق؟

~~~en Karim=m Ms_Clark=f Lucy=f
Karim: Here you are, Ms Clark! Your box! || تفضّلي يا أستاذة كلارك! صندوقكِ!
Ms_Clark: Thank you, Karim! Now, open it, please. || شكرًا يا كريم! والآن افتحه من فضلك.
Karim: OK. Er... Ms Clark, what's this? || حسنًا. إممم... أستاذة كلارك، ما هذا؟
Ms_Clark: Sorry? What's in the box? || عفوًا؟ ماذا في الصندوق؟
Karim: Two apples, a sandwich and an umbrella. || تفاحتان وشطيرة ومظلة.
Ms_Clark: Oh no! That isn't my box! Whose is it? || يا إلهي! هذا ليس صندوقي! لمن هو؟
Lucy: Look, here's a name. It's Mr Wilson's box! || انظروا، هنا اسم. إنه صندوق السيد ويلسون!
Ms_Clark: Karim, my box is red. This box is orange! || كريم، صندوقي أحمر. هذا الصندوق برتقالي!
Karim: Ah, I see! Red, not orange. I'm sorry! || آه، فهمت! أحمر، لا برتقالي. أنا آسف!
Lucy: And where's Mr Wilson? || وأين السيد ويلسون؟
Ms_Clark: He's in Classroom 6, and he's very hungry! || إنه في الفصل ٦، وهو جائع جدًا!
Karim: Got it. One minute! || فهمت. دقيقة واحدة!
~~~

فهم كريم المكان والمفتاح، لكن كلمة واحدة فاتته: **اللون**. قال «فهمت» أربع مرات، ولم يُعِد كلمة [[red]] مرة واحدة. لو أعادها لصحّحتها المعلّمة فورًا.

## هل فهمت القصة؟

~~~hear Karim=m Ms_Clark=f Lucy=f
Ms_Clark: Karim, my box is red. This box is orange! || كريم، صندوقي أحمر. هذا الصندوق برتقالي!
? What's Karim's mistake? || ما خطأ كريم؟
- the wrong box * || الصندوق الخطأ
- the wrong classroom || الفصل الخطأ
- the wrong key || المفتاح الخطأ

Ms_Clark: It's on the small table, next to the window. || إنه على الطاولة الصغيرة، بجانب النافذة.
? Where is the red box? || أين الصندوق الأحمر؟
- on the desk, next to the door || على المكتب، بجانب الباب
- under the window || تحت النافذة
- on the small table * || على الطاولة الصغيرة

Karim: Two apples, a sandwich and an umbrella. || تفاحتان وشطيرة ومظلة.
? What isn't in the orange box? || ما الذي ليس في الصندوق البرتقالي؟
- an umbrella || مظلة
- pens * || أقلام
- a sandwich || شطيرة

Lucy: Look, here's a name. It's Mr Wilson's box! || انظروا، هنا اسم. إنه صندوق السيد ويلسون!
? Whose is the orange box? || لمن الصندوق البرتقالي؟
- Lucy's || للوسي
- Mr Wilson's * || للسيد ويلسون
- Karim's || لكريم
~~~

## المهارة: كلمة قصيرة تقول «أنا معك»

حين يشرح لك أحد شيئًا، ينتظر منك إشارة صغيرة كل جملة أو جملتين. والسكوت الكامل يجعله يتساءل: هل يسمعني؟ هل فهم؟

| تقول | معناها هنا | متى |
|---|---|---|
| [[I see.]] | فهمت، صارت الصورة واضحة | شرح أو سبب. مهذبة وتصلح مع الجميع |
| [[Right.]] | حسنًا، أكمل | تعليمات خطوة خطوة. في العمل وبين الزملاء |
| [[OK.]] | حسنًا | مع أي شخص، في أي وقت |
| [[Got it.]] | فهمت، سأفعل | آخر التعليمات. غير رسمية |
| [[Ah, I see!]] | آه، الآن فهمت! | بعد خطأ أو سوء فهم |

والأفضل من الكلمة وحدها: **كلمة مهمة + الإشارة**. انظر: [[Next to the window. I see.]] هكذا يعرف المتكلم **ماذا** فهمت، لا أنك فهمت فقط.

## ومتى لا تقولها؟

إذا قلت [[I see]] وأنت لم تفهم، سيكمل المتكلم، وستضيع أكثر. الإشارة وعد: «كل شيء واضح حتى الآن». وإذا لم يكن واضحًا، فاستخدم ما تعلمته في درس [[Sorry, I don't understand]]:

~~~en
f: The key is in the blue box. || المفتاح في الصندوق الأزرق.
m: Sorry, which box? || عفوًا، أي صندوق؟
f: The blue box. || الصندوق الأزرق.
m: The blue box. Got it. || الصندوق الأزرق. فهمت.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: The answers are on page 90. B: "Page 90. ___" || أ تعطي تعليمات، و ب يتابع معها.
- Got it. *
- Goodbye.
- You're welcome.
> أعاد الرقم، ثم إشارة قصيرة: [[Got it]].
? You don't understand the teacher. You say: "___" || لم تفهم المعلّم. ماذا تقول؟
- Right. I see.
- Got it, thanks!
- Sorry, can you say that again? *
> [[I see]] و [[Got it]] تعنيان «فهمت». إذا لم تفهم، فاطلب الإعادة.
? A: This isn't your book. Your book is blue! B: "___ Sorry!" || ب أخذ الكتاب الخطأ، والآن عرف السبب.
- No problem!
- Ah, I see! *
- Here you are!
> بعد سوء فهم اتضح: [[Ah, I see!]]
? "Right." The teacher is still speaking, and you say this. It means: ___ || المعلّم ما زال يتكلم، وأنت تقول هذه الكلمة.
- OK, I'm listening. *
- Turn right.
- That's the correct answer.
> [[Right]] لها معانٍ كثيرة: «يمين» و «صحيح». وفي وسط كلام شخص آخر معناها «حسنًا، أكمل».
~~~

## كلمات جديدة

~~~words إشارات المتابعة
I see | فهمت (عندما يشرح لك أحد شيئًا) | Ah, I see! It's his book, not mine. | آه، فهمت! إنه كتابه، لا كتابي.
got it | فهمت، صار الأمر واضحًا (غير رسمية) | Page nine? Got it, thanks. | الصفحة التاسعة؟ فهمت، شكرًا.
~~~

## النغمة

- **منخفضة وقصيرة:** [[Right. ↘]] و [[I see. ↘]] صوت هادئ ينخفض، كأنك تضع نقطة. قلها بصوت خافت حتى لا تقاطع المتكلم.
- **[[Ah, I see! ↘]]** مع الاكتشاف: يبدأ الصوت عاليًا على [[see]] ثم ينخفض.
- **إذا ارتفع الصوت تغيّر المعنى:** [[Right? ↗]] سؤال: «صحيح؟»، و [[OK? ↗]] سؤال: «هل هذا واضح؟». المعلّمة تقولها، وأنت تجيب بالمنخفضة.
- **لا تكرّرها بسرعة:** [[OK, OK, OK]] أو [[Yes, yes, yes]] تُسمع «كفى، أعرف!»، حتى لو كنت تقصد الأدب.

## مقارنة بالعربية، والأخطاء الشائعة

- **«نعم، نعم، نعم»:** في العربية تكرارها مجاملة لطيفة، وفي الإنجليزية نفاد صبر. كلمة واحدة تكفي.
- **الترجمة الحرفية:** «فهمت» بالماضي في العربية. أما [[I understood]] وأنت تستمع فتبدو غريبة. قل [[I see]] أو [[Got it]].
- **«تمام» و «ماشي»** ليس لهما كلمة واحدة ثابتة: في وسط الكلام [[Right]]، وفي آخره [[OK]] أو [[Got it]].
- **هزّ الرأس وحده:** يكفي وجهًا لوجه، ولا يكفي في الهاتف. هناك لا بد من صوت.
- **الخجل من السؤال:** قول «فهمت» حتى لا نُتعب المتكلم مجاملة عندنا، لكنه هنا سبب المشكلة كلها. [[Sorry, which box?]] أكثر أدبًا من صندوق خطأ.

~~~fill Complete the sentences. (أكمل الجمل)
A: It's on the table. B: On the table. I [see]. || أ: إنه على الطاولة. ب: على الطاولة. فهمت.
A: The class is in Room 9 today. B: Room 9. [Got] it. || أ: الدرس في الغرفة ٩ اليوم. ب: الغرفة ٩. فهمت.
Sorry, [which] box? The red box or the blue box? || عفوًا، أي صندوق؟ الأحمر أم الأزرق؟
~~~

## اقرأ: رسائل بين لوسي وعمر

~~~read Messages after class
Omar: Hi, Lucy! Is the English class in Classroom 6 today? || عمر: أهلًا يا لوسي! هل درس الإنجليزية في الفصل ٦ اليوم؟
Lucy: No, it isn't. It's in Classroom 4. Mr Wilson's class is in Classroom 6. || لوسي: لا. إنه في الفصل ٤. فصل السيد ويلسون في الفصل ٦.
Omar: Ah, I see. Thanks! And what's this photo? Is it a lunch box? || عمر: آه، فهمت. شكرًا! وما هذه الصورة؟ هل هو صندوق غداء؟
Lucy: Yes! It's Mr Wilson's. It's orange, and Ms Clark's box is red. Our classmate Karim... || لوسي: نعم! إنه للسيد ويلسون. لونه برتقالي، وصندوق الأستاذة كلارك أحمر. وزميلنا كريم...
Omar: Oh no! Poor Mr Wilson! || عمر: يا إلهي! مسكين السيد ويلسون!
Lucy: It's OK. His sandwich is fine. And please bring your dictionary! || لوسي: لا بأس. شطيرته بخير. ومن فضلك أحضر قاموسك!
Omar: My dictionary. Got it. See you in Classroom 4! || عمر: قاموسي. فهمت. أراكِ في الفصل ٤!
? Where is Omar's class today? || أين درس عمر اليوم؟
- in Classroom 6 || في الفصل ٦
- in Classroom 4 * || في الفصل ٤
? What colour is Ms Clark's box? || ما لون صندوق الأستاذة كلارك؟
- red * || أحمر
- orange || برتقالي
- blue || أزرق
? What does Omar need for the class? || ماذا يحتاج عمر للدرس؟
- his box || صندوقه
- his sandwich || شطيرته
- his dictionary * || قاموسه
~~~

## قلها بصوتك: خذ دور كريم

شغّل الحوار الأول. بعد كل جملة للمعلّمة أوقفه، وقل رد كريم. ثم أعِد الحوار، و**غيّر الإشارة** في كل مرة: [[OK]] مكان [[Right]]، و [[Got it]] مكان [[I see]]. وفي المرة الثالثة أصلح خطأه: أعِد كلمة [[red]] في أول رد: [[Your red box, in Classroom 6. OK.]]

~~~speak
m: Classroom 6. OK. || الفصل ٦. حسنًا.
m: Next to the window. I see. || بجانب النافذة. فهمت.
m: Right. And is the door open? || حسنًا. وهل الباب مفتوح؟
m: Got it. One minute! || فهمت. دقيقة واحدة!
m: Ah, I see! Red, not orange. I'm sorry! || آه، فهمت! أحمر، لا برتقالي. أنا آسف!
~~~

## إملاء

~~~dictate
f: Karim, can you help me, please?
f: It's on the small table, next to the window.
m: Right. And is the door open?
m: Two apples, a sandwich and an umbrella.
f: Karim, my box is red. This box is orange!
~~~

## من الشارع: كلام حقيقي

~~~yt nAEKNUt6t6s Conversations with Non-native English Speakers (Easy English 219)
- **اعرف أولًا:** عنوان الفيديو يقول إنه محادثات مع أشخاص ليست الإنجليزية لغتهم الأم، أي متعلمون مثلك. وهو أسرع من مستواك، فلا تنتظر أن تفهم كل شيء.
- **قبل التشغيل:** اكتب في ورقة: [[Right / I see / OK / Yeah / Ah]].
- **أثناء المشاهدة (أول ٣ دقائق فقط):** لا تتابع المتكلم، بل **تابع المستمع**: ضع علامة أمام كل كلمة من قائمتك تسمعها منه.
- **بعد المشاهدة:** أعِد الدقائق نفسها مع الترجمة المكتوبة، واكتب ٣ كلمات جديدة. ثم أجب: ماذا يفعل المستمع بوجهه حين لا يتكلم؟
~~~`,
        deep: {
          why: R`المحادثة عمل شخصين، حتى حين يتكلم واحد فقط. وفي معايير CEFR (مقياس Co-operating) وصف A2 هو أن «تُظهر أنك تتابع»، ولا وصف في المقياس لمستوى A1. فأنت تتعلم استراتيجية A2 مبكرًا بأربع عبارات محفوظة. وعكسها مطلوب في A1 نفسه: أن تعبّر ببساطة أنك لا تفهم.`,
          how: R`في كل جملة تسمعها اسأل نفسك: ما الكلمة التي لو ضاعت ضاع المعنى؟ (اللون، أو الرقم، أو المكان). أعِدها، ثم أضف [[OK]] أو [[I see]]. وإذا لم تجد هذه الكلمة، فأنت لم تفهم: قل [[Sorry?]]`,
          when: R`[[I see]] مع أي شخص ومع الشرح والأسباب. [[Right]] مع التعليمات. [[Got it]] مع الأصدقاء والزملاء، لا في رسالة رسمية. وفي امتحان المحادثة حين يعطيك الممتحن تعليمات: [[OK]] واحدة قبل أن تنفّذ تُظهر أنك تابعته.`,
          mistakes: R`- [[Yes, yes, yes]]: تُسمع «كفى!». الصواب مرة واحدة.
- [[I understood]] وأنت تستمع: قل [[I see]] أو [[Got it]].
- [[I see]] وأنت لم تفهم: أخطر خطأ في الدرس. قل [[Sorry, which…?]]
- [[I got it]] أو [[Got it]] ردًا على الشكر: لا. الرد على الشكر [[You're welcome]].
- السكوت التام في الهاتف: سيسألك المتكلم [[Hello? Are you there?]]`
        },
        try: R`في أي فيديو إنجليزي تعليمي اليوم، شغّله وردّ على المتكلم كأنه أمامك: بعد كل جملة أعِد كلمة واحدة وقل [[OK]] أو [[I see]] أو [[Right]]. دقيقتان تكفيان.`,
        practice: [
          { lvl: 'سريع', t: R`**What does it mean? (ما المعنى؟)** ما معنى [[right]] في كل جملة: يمين، أم صحيح، أم «حسنًا، أكمل»؟ (١) [[A: Take this box. B: Right. And then?]] (٢) [[Yes! That's the right answer!]] (٣) [[The window is on the right.]]`,
            done: R`ثلاثة معانٍ مختلفة، كل واحد مرة`,
            sol: R`| الجملة | المعنى | الدليل |
|---|---|---|
| (١) [[Right. And then?]] | **حسنًا، أكمل** | وحدها في أول الرد، والكلام مستمر |
| (٢) [[the right answer]] | **صحيح** | صفة قبل اسم |
| (٣) [[on the right]] | **يمين** | بعد [[on the]] |

**القاعدة:** انظر إلى جاراتها. إذا كانت وحدها في أول الرد، فهي إشارة متابعة لا أكثر.` },
          { lvl: 'سريع', t: R`**Choose the correct answer. (اختر الرد الصحيح)** (١) [[Open your books at page ten.]] ← [[Page ten. OK. / You're welcome.]] (٢) لم تسمع الرقم ← [[I see. / Sorry, which page?]] (٣) [[No, that's Sara's pen. Yours is here.]] ← [[Ah, I see! / Good night!]] (٤) [[The key is under the box.]] ← [[Got it. / Yes, yes, yes!]]`,
            done: R`أربع إجابات، وفي (٢) لم تقل إنك فهمت`,
            sol: R`**الإجابات:** (١) [[Page ten. OK.]] (٢) [[Sorry, which page?]] (٣) [[Ah, I see!]] (٤) [[Got it.]]

**لماذا:** (١) إعادة الرقم + إشارة. (٢) لم تسمع، و [[I see]] ستكون كذبة تضيّعك. (٣) سوء فهم اتضح. (٤) [[Yes, yes, yes!]] تبدو نفاد صبر.` },
          { lvl: 'تطبيق', t: R`**Complete the conversation. (أكمل المحادثة)** ضع: [[Got it / Sorry / I see / which]]
A: The blue books are on my desk. B: On your desk. (١)___.
A: Bring ten books, please. B: (٢)___? How many?
A: Ten. And the small dictionary. B: (٣)___ dictionary?
A: The small green one. B: The green dictionary. (٤)___!`,
            done: R`أربع كلمات، كل واحدة مرة، والكلمتان الأخيرتان في مكانهما`,
            sol: R`~~~en A=f B=m
A: The blue books are on my desk. || الكتب الزرقاء على مكتبي.
B: On your desk. I see. || (١) على مكتبكِ. فهمت.
A: Bring ten books, please. || أحضر عشرة كتب من فضلك.
B: Sorry? How many? || (٢) عفوًا؟ كم؟
A: Ten. And the small dictionary. || عشرة. والقاموس الصغير.
B: Which dictionary? || (٣) أي قاموس؟
A: The small green one. || الصغير الأخضر.
B: The green dictionary. Got it! || (٤) القاموس الأخضر. فهمت!
~~~

**يصح أيضًا** تبديل (١) و (٤): [[Got it]] في الأولى و [[I see]] في الأخيرة. لكن [[Got it]] في آخر التعليمات أقوى، لأنها تقول «فهمت كل شيء، وسأبدأ».` },
          { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** المشكلة هنا في الأدب والمعنى لا في القواعد فقط: (١) [[A: Sit here, please. B: Yes, yes, yes.]] (٢) [[A: This is your key. B: I understood.]] (٣) لم تفهم شيئًا، فقلت: [[I see, thank you.]] (٤) في الهاتف: [[A: My name is Kate Hill. B: (silence)]]`,
            done: R`٤ ردود بديلة، وفي الثالث اعتراف بأنك لم تفهم`,
            sol: R`~~~en
OK, thank you. || (١) حسنًا، شكرًا. (مرة واحدة تكفي)
Got it, thanks. || (٢) فهمت، شكرًا. (العبارة التي يقولها الناس فعلًا)
Sorry, I don't understand. || (٣) عفوًا، لا أفهم. (الصدق يوفّر الوقت)
Kate Hill. OK. || (٤) كيت هيل. حسنًا. (في الهاتف لا بد من صوت)
~~~

**يصح أيضًا:** في (٢) [[I see]] أو [[OK]]، وفي (٣) [[Sorry, can you say that again, please?]]` },
          { lvl: 'تحدي', t: R`**Write a conversation. (اكتب محادثة)** زميلك يصف لك أين حقيبته في فصل كبير. اكتب ٨ أسطر: يعطيك ٣ معلومات (لون، ومكان، ورقم فصل)، وأنت ترد بـ ٣ إشارات مختلفة، ومرة واحدة لا تفهم فتسأل.`,
            done: R`٣ إشارات مختلفة، وقبل اثنتين منها كلمة مهمة مُعادة، وسؤال واحد بـ [[Sorry]]`,
            sol: R`**نموذج:**

~~~en Emre=m Nour=f
Emre: My bag is in Classroom 5, Nour. || حقيبتي في الفصل ٥ يا نور.
Nour: Classroom 5. Right. || الفصل ٥. حسنًا.
Emre: It's a big black bag. || إنها حقيبة سوداء كبيرة.
Nour: Sorry? Black or brown? || عفوًا؟ سوداء أم بنية؟
Emre: Black. It's under the desk, next to the door. || سوداء. إنها تحت المكتب، بجانب الباب.
Nour: Under the desk. I see. Is your name on the bag? || تحت المكتب. فهمت. هل اسمك على الحقيبة؟
Emre: Yes, it is. It's on a white card. || نعم. إنه على بطاقة بيضاء.
Nour: A white card. Got it! || بطاقة بيضاء. فهمت!
~~~

**قيّم نفسك من ٤:** (١) ثلاث إشارات مختلفة. (٢) إعادة الكلمة المهمة قبل الإشارة. (٣) سؤال حين لم يكن الكلام واضحًا. (٤) لا تكرار مثل [[yes, yes]].` },
        ],
        ref: [
          { t: "CEFR Companion Volume 2020: Interaction strategies، مقياس Co-operating (ص ٨٨–٨٩)", url: "https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4" },
          { t: "Cambridge Grammar: Discourse markers (so, right, okay)", url: "https://dictionary.cambridge.org/grammar/british-grammar/discourse-markers-so-right-okay" },
          { t: "Cambridge Grammar: Okay, OK", url: "https://dictionary.cambridge.org/grammar/british-grammar/okay-ok" },
          { t: "Cambridge Dictionary: right (AGREEMENT)، لتُظهر أنك فهمت", url: "https://dictionary.cambridge.org/dictionary/english/right" },
        ]
      },
      {
        cmd: "Exam: short messages and dictation",
        title: "تدريب الامتحان: رسائل قصيرة وإملاء",
        pre: ["ena1/What's this? It's a pen", "ena1/What colour is it?", "ena1/Open your book, please", "ena1/Sorry, I don't understand", "ena1/Is this your bag?"],
        desc: R`كلام الوحدة بشكل الامتحان: إملاء Pearson (تكتب ما سمعته حرفيًا)، وأول جزأين من الاستماع في LanguageCert، وأول جزء من القراءة فيه (نص قصير تنقصه كلمة).

ومعها الأشياء التي تضيّع درجات سهلة: كلمات ورقة الأسئلة ([[choose]]، [[match]]، [[true or false]])، وعلامة الاستفهام والفاصلة والـ [[']].`,
        teach: R`## الأجزاء التي سنتدرّب عليها

| الامتحان والجزء | المطلوب | الدرجة |
|---|---|---|
| **Pearson** A1، Section 2: Dictation | نص قصير بصوت شخص واحد، يُقال مرتين، والثانية مع وقفات، وتكتبه حرفيًا | ١٠: ٥ للاستماع و ٥ للكتابة |
| **LanguageCert** A1، Listening Part 1 | ٧ جمل قصيرة، كل واحدة مرتين، وتختار لكل جملة الحرف أو الكلمة أو الصورة أو الرمز، من ٣ | ٧ |
| **LanguageCert** A1، Listening Part 2 | ٧ جمل، كل واحدة مرتين، وتختار أنسب رد من ٣ | ٧ |
| **LanguageCert** A1، Reading Part 1 | ٦ نصوص قصيرة، في كل واحد جزء ناقص، وتختار من ٣ | ٦ |

المصدر: دليل كل امتحان (في المراجع بالأسفل). امتحان Pearson المكتوب كله ساعة وربع، وعليه ٧٥ درجة. وفي LanguageCert الاستماع نحو ٢٠ دقيقة، والقراءة والكتابة معًا ساعة و ٢٠ دقيقة.

~~~fill Complete the sentences. (أكمل الجمل)
Listen and answer [seven/7] questions. || استمع وأجب عن سبعة أسئلة.
Read and answer [six/6] questions. || اقرأ وأجب عن ستة أسئلة.
~~~

## كلمات ورقة الأسئلة

إذا لم تفهم المطلوب، فلن تستطيع أن تحل سؤالًا تعرف إجابته. هذه اثنتا عشرة كلمة تتكرر في كل ورقة:

~~~words المطلوب منك
choose | يختار | Choose the correct answer. | اختر الإجابة الصحيحة.
match | يُطابق، يصل شيئًا بشيء | Match the words and the pictures. | صِل الكلمات بالصور.
check | يراجع، يتأكد | Check your answers. | راجع إجاباتك.
correct | صحيح، وأيضًا: يُصحّح | The correct answer is B. | الإجابة الصحيحة هي B.
wrong | خطأ، خاطئ | This answer is wrong. | هذه الإجابة خاطئة.
true | صحيح (عن معلومة) | Is it true or false? | صحيح أم خطأ؟
false | خطأ (عن معلومة) | The answer is false. | الإجابة «خطأ».
~~~

~~~words في الورقة
a sentence, sentences | جملة | Write one short sentence. | اكتب جملة واحدة قصيرة.
a text, texts | نص (وأيضًا: رسالة هاتف) | Read the text and answer the questions. | اقرأ النص وأجب عن الأسئلة.
a picture, pictures | صورة (مرسومة أو ملتقطة) | Look at the picture. | انظر إلى الصورة.
a note, notes | ورقة فيها كلمات قليلة، ملاحظة | This is a note from my teacher. | هذه ملاحظة من معلّمي.
a mistake, mistakes | خطأ، غلطة | This is my mistake. Sorry! | هذا خطئي. آسفة!
~~~

- [[correct / wrong]] عن إجابة. و [[true / false]] عن معلومة: هل قال النص هذا أم لا؟
- [[photo]] بالكاميرا فقط، و [[picture]] أي صورة.

~~~en اقرأ المطلوب أولًا
Listen and choose the correct answer. || استمع واختر الإجابة الصحيحة.
Match the sentences and the pictures. || صِل الجمل بالصور.
Read the text. Write true or false. || اقرأ النص. اكتب «صحيح» أو «خطأ».
Write one word. Don't write a sentence. || اكتب كلمة واحدة. لا تكتب جملة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Your answer is A. It's ___. The correct answer is B. || إجابتك A. إنها ___. الإجابة الصحيحة هي B.
- wrong *
- correct
- mistake
> عن إجابة نقول [[correct]] أو [[wrong]]. و [[mistake]] اسم: [[a mistake]].
? It's my ___. Sorry! || هذا خطئي. آسف!
- mistake *
- wrong
- false
> بعد [[my]] يأتي اسم، و [[mistake]] هي الاسم.
? Write one word. ___ write a sentence. || اكتب كلمة واحدة. لا تكتب جملة.
- Don't *
- Not
- No
> النهي: [[Don't]] + الفعل.
~~~

## القاعدة: ? و , و '

النقطة والحرف الكبير تعلّمتهما في درس «الحروف، والتهجئة، والبريد الإلكتروني». المطلوب منك في الكتابة في A1 العلامات الأساسية: النقطة وعلامة الاستفهام. والفاصلتان تكملان الصورة:

| العلامة | اسمها | متى |
|---|---|---|
| [[.]] | [[full stop]] | في آخر أي جملة أو أمر |
| [[?]] | [[question mark]] | في آخر السؤال فقط |
| [[,]] | [[comma]] | وقفة صغيرة داخل الجملة |
| [[']] | [[apostrophe]] | حرف محذوف، أو للملكية |

**الفاصلة [[,]]** في ٤ أماكن حتى الآن:

1. بعد [[Yes]] و [[No]] و [[Sorry]]: [[No, it isn't.]]
2. قبل اسم من تكلّمه: [[Hi, Lucy!]]
3. قبل [[please]] إذا جاءت في الآخر: [[Sit down, please.]]
4. بين أشياء متتالية، وقبل الأخير تأتي [[and]] بدلها: [[a pen, a book and a key]]

**الـ [[']]** لها عملان فقط: الاختصار ([[it's]] و [[don't]])، والملكية ([[Tom's pen]]). **ولا تصنع الجمع**: [[two pen's]] خطأ.

~~~en العلامة تغيّر المعنى
Is this your pen? || هل هذا قلمك؟ (سؤال)
It's Tom's pen. || إنه قلم توم. (اختصار، وملكية)
Yes, two pens, a book and a bag, please. || نعم، قلمان وكتاب وحقيبة من فضلك.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ bag is black. || حقيبة توم سوداء.
- Tom's *
- Toms
- Toms'
> للملكية: الاسم + [['s]].
? Close the door___ || أغلق الباب من فضلك.
- , please. *
- please?
- , please?
> فاصلة قبل [[please]] في الآخر، والأمر ينتهي بنقطة.
? I ___ know. || لا أعرف.
- don't *
- dont
- do'nt
> [[do not]] ← [[don't]]: الفاصلة العليا مكان الحرف المحذوف [[o]].
? Two ___, please. || قلمان من فضلك.
- pens *
- pen's
- pens'
> الجمع بـ [[s]] فقط، دون [[']].
~~~

## الإملاء: ماذا يُقال، وماذا تفعل

النص في الامتحان شيء مثل تعليمات أو إعلان أو خبر قصير. تسمعه مرتين:

| المرة | الصوت | أنت |
|---|---|---|
| الأولى | عادي، دون وقفات | لا تكتب. افهم ما الموضوع، ومن يكلّم مَن |
| الثانية | مع وقفات | اكتب كل جزء كاملًا في وقفته. فاتتك كلمة؟ اترك فراغًا وأكمل |
| بعدها | صمت | راجع بالترتيب الذي في الأسفل |

جرّب هذا بالضبط. أولًا النص كله، دون أن تنظر إلى الكتابة:

~~~en المرة الأولى
f: Good morning, class. This is Lesson Ten. || صباح الخير يا طلاب. هذا هو الدرس العاشر.
f: Please open your books at page thirty. || افتحوا كتبكم على الصفحة ٣٠ من فضلكم.
f: Look at the picture, and read the two texts. || انظروا إلى الصورة، واقرؤوا النصين.
f: Don't write in the book. || لا تكتبوا في الكتاب.
~~~

والآن اكتبه جملة جملة:

~~~dictate المرة الثانية
f: Good morning, class.
f: This is Lesson Ten.
f: Please open your books at page thirty.
f: Look at the picture, and read the two texts.
f: Don't write in the book.
~~~

**المراجعة في ٥ خطوات:** (١) هل تبدأ كل جملة بحرف كبير؟ (٢) هل تنتهي كل جملة بنقطة أو [[?]]؟ (٣) الـ [[s]]: [[books]] أم [[book]]؟ (٤) الكلمات الضعيفة التي تفوت أذنك: [[a, the, at, in]]. (٥) الـ [[']] في [[Don't]] و [[It's]].

**إذا سمعت شيئًا لا يصلح، فصدّق القاعدة لا أذنك.** سمعت [[two text]]؟ بعد [[two]] لا بد من الجمع، إذن [[two texts]].

~~~fill Complete the sentences. (أكمل الجمل)
Read the two (text) [texts]. || اقرأ النصين.
Write three (sentence) [sentences]. || اكتب ثلاث جمل.
~~~

## LanguageCert Listening 1: حرف أم رقم أم صورة

جملة واحدة، وأمامك ٣ أشياء متشابهة. قبل أن يبدأ الصوت **انظر إلى الاختيارات واسأل: ما الفرق بينها؟** إذا كان الفرق رقمًا، فانتظر الرقم فقط.

~~~hear
m: My classroom is number thirteen. || فصلي رقم ثلاثة عشر.
? What number is it? || ما الرقم؟
- 3
- 13 *
- 30

f: The correct letter is B. B for book. || الحرف الصحيح B. ‏B مثل book.
? What letter is it? || ما الحرف؟
- B *
- P
- D

m: My bag is orange. || حقيبتي برتقالية.
? Which colour is it? || أي لون؟
- 🟧 * || برتقالي
- 🟫 || بني
- 🟩 || أخضر
~~~

## LanguageCert Listening 2: أنسب رد

رأيت شكل هذا الجزء في الوحدة السابقة. الجديد هنا أن الردود الثلاثة فيها أحيانًا **كلمات السؤال نفسها**، وهذا فخ:

~~~hear
f: Is this your book? || هل هذا كتابك؟
? Choose the correct answer. || اختر الرد الصحيح.
- Yes, it's a book. || نعم، إنه كتاب.
- No, it's Adam's. * || لا، إنه لآدم.
- Open your book. || افتح كتابك.

m: Where are the keys? || أين المفاتيح؟
? Choose the correct answer. || اختر الرد الصحيح.
- They're on the table. * || على الطاولة.
- They're keys. || إنها مفاتيح.
- They're small. || إنها صغيرة.
~~~

في الأول [[your]] تسأل «لمن؟»، فلا بد أن يذكر الرد المالك. [[Yes, it's a book]] كلام صحيح، لكنه ليس ردًا على السؤال.

## LanguageCert Reading 1: الكلمة الناقصة

لافتة أو ورقة أو رسالة، فيها جزء ناقص. الاختيارات كلها كلمات تعرفها، والصحيحة واحدة فقط تصلح **في القاعدة وفي المعنى**.

كيف تقرأ نصًا أطول من جملة: **جملة جملة**. اقرأ حتى النقطة، وافهم، ثم أكمل. ولا بأس أن ترجع وتقرأ من البداية مرة أخرى، فهذا عادي ومتوقع في A1. وبعد أن تختار، اقرأ الجملة كاملة بالكلمة التي وضعتها.

~~~read ورقة على باب فصل
Classroom 6. Please be ____. Students are in an exam. || الفصل ٦. كونوا ____ من فضلكم. الطلاب في امتحان.
? Choose the correct word. || اختر الكلمة الصحيحة.
- quiet * || هادئين
- open || مفتوحين
- quick || سريعين

Hi, Sam! ____ are your glasses. They're on my desk. Nour || أهلًا يا سام! ____ نظارتك. إنها على مكتبي. نور
? Choose the correct word. || اختر الكلمة الصحيحة.
- This || هذه (للمفرد)
- These * || هذه (للجمع)
- That || تلك
~~~

الثانية قاعدة: [[are]] و [[glasses]] جمع، فلا تصلح إلا [[These]]. والأولى معنى: الامتحان يحتاج إلى هدوء.

## True or false: صحيح أم خطأ

هذا النوع يتكرر في الكتب والدورات. والسؤال دائمًا: **هل قال النص هذا؟** لا: ما الذي تتذكره أنت.

~~~read رسالة هاتف
Hi, Omar! The English class is in Classroom 12 today, not Classroom 2. Don't forget your dictionary! Lucy || أهلًا يا عمر! حصة الإنجليزية في الفصل ١٢ اليوم، لا في الفصل ٢. لا تنسَ قاموسك! لوسي
? The class is in Classroom 2. || الحصة في الفصل ٢.
- true || صحيح
- false * || خطأ
? The note is from Lucy. || الرسالة من لوسي.
- true * || صحيح
- false || خطأ
~~~

الرقم [[2]] موجود في النص، لكن قبله [[not]]. وعندما ترى رقمين، اقرأ الكلمة التي قبل كل واحد منهما.

## مقارنة بالعربية

- علامة الاستفهام اتجاهها معكوس: [[?]] لا ؟. والفاصلة في الأسفل: [[,]] لا ،. وإذا كتبت على الهاتف فغيّر لوحة المفاتيح.
- العربية تحب الجملة الطويلة بالفواصل و «و». والإنجليزية في A1 جمل قصيرة، ونقطة بعد كل واحدة.
- في العربية نسأل كثيرًا بنبرة الصوت دون أن نغيّر الترتيب، أما في الإنجليزية فيتغيّر الترتيب. وفي الإملاء قد يوقعك هذا: إذا سمعت [[is]] قبل [[this]] فهي سؤال، وآخرها [[?]].

## النطق

الكلمات التي تفوت أذنك في الإملاء:

- [[a]] و [[the]] و [[at]] و [[and]] تُنطق ضعيفة وسريعة: [[and]] تصبح /ən/ «أن»، و [[at]] /ət/ «أت».
- الكلمات تلتصق: [[look at a book]] ← «لوكَتَّ بوك». لا توجد وقفة بين الكلمات كما توحي الكتابة.
- **[[wrong]]** /rɒŋ/: الـ [[w]] صامتة، مثل [[write]].
- **[[picture]]** /ˈpɪktʃə/ «پيكتشَه»، و **[[sentence]]** /ˈsentəns/.
- **[[choose]]** /tʃuːz/ «تشووز» بالزاي. و **[[match]]** /mætʃ/ وفمك مفتوح.

## قلها بصوتك

~~~speak
Is it true or false? || هل هو صحيح أم خطأ؟
The correct answer is B. || الإجابة الصحيحة هي B.
Sorry, it's my mistake. || عفوًا، هذا خطئي.
Check your answers, please. || راجع إجاباتك من فضلك.
A pen, a book and two keys. || قلم وكتاب ومفتاحان.
~~~

## من الحياة الحقيقية: امتحان حقيقي

~~~yt rVib4e8G1hE Exploring A1 (Preliminary) Listening (LanguageCert)
- **قبل التشغيل:** قل من ذاكرتك: كم جملة في الجزء الأول، وكم في الثاني، وكم مرة تسمعها؟
- **أثناء المشاهدة:** الفيديو من LanguageCert نفسها، وفيه نماذج من أوراق التدريب. أوقفه عند كل نموذج وأجب قبل الحل.
- **بعد المشاهدة:** اكتب أسماء الأجزاء الأربعة، وبجانب كل جزء المطلوب فيه بالعربية.
~~~`,
        deep: {
          why: R`الإملاء يقيس شيئين في مرة واحدة: أذنك ويدك. لهذا يعطيه Pearson ٥ درجات للاستماع و ٥ للكتابة. وهو أفضل تمرين للمبتدئ حتى دون امتحان: يريك بالضبط أي الكلمات تفوت أذنك، وغالبًا ستجدها الكلمات الصغيرة: [[a, the, is, at]].`,
          how: R`في الاستماع: انظر إلى الاختيارات أولًا، وحدّد الفرق، وانتظره. في الاستماع الأول اختر، وفي الثاني تأكّد. في القراءة: جملة جملة، واقرأ الجملة بالكلمة التي اخترتها. في الإملاء: في المرة الأولى افهم، وفي الثانية اكتب، ثم راجع بالخطوات الخمس.`,
          when: R`إملاء ٥ جمل كل يوم أفضل من ٥٠ جملة في يوم واحد. استخدم خانة الإملاء التي في كل درس: ارجع إلى دروس الوحدة، درسًا كل يوم. وقبل الامتحان بأسبوع حلّ أجزاء كاملة مع حساب الوقت.`,
          mistakes: R`- تقف عند كلمة فاتتك فتفوتك الجملة التي بعدها: اترك فراغًا وأكمل.
- تنسى الـ [[s]]: [[two text]]، أو [[your book]] وهو قال [[books]].
- [[dont]] و [[its my]] دون [[']].
- [[pen's]] على أنها جمع: الصواب [[pens]].
- تختار الرد الذي فيه كلمة السؤال نفسها: هذا هو الفخ.
- تترك سؤالًا فارغًا: في الاختيار من ٣، أي تخمين أفضل من الفراغ.
- تكتب [[?]] بعد الأمر: [[Open your book?]]`
        },
        try: R`سجّل بصوتك ٥ جمل من أي درس في الوحدة، واتركها إلى الغد. وفي الغد اكتبها إملاءً من تسجيلك: مرة دون وقفات، ومرة مع وقفات. ستكتشف شيئين: كتابتك ونطقك.`,
        practice: [
          { lvl: 'سريع', t: R`**Punctuate the sentences. (ضع علامات الترقيم والحروف الكبيرة)** (١) [[is this your pen tom]] (٢) [[no it isnt its lucys]] (٣) [[open your book please]] (٤) [[where are your keys]] (٥) [[a pen a book and two keys]]`,
            done: R`سؤالان بـ [[?]]، وثلاث فواصل عليا [[']] في (٢)`,
            sol: R`~~~en
Is this your pen, Tom? || (١) هل هذا قلمك يا توم؟ (فاصلة قبل الاسم، وعلامة استفهام)
No, it isn't. It's Lucy's. || (٢) لا. إنه للوسي. (جملتان، وثلاث ')
Open your book, please. || (٣) افتح كتابك من فضلك. (أمر: نقطة)
Where are your keys? || (٤) أين مفاتيحك؟ (سؤال)
A pen, a book and two keys. || (٥) قلم وكتاب ومفتاحان. (فاصلة، وقبل الأخير and)
~~~

**أصعبها (٢):** في [[isn't]] حرف محذوف، وفي [[It's]] حرف محذوف، و [[Lucy's]] للملكية. العلامة نفسها بعملين في سطر واحد.` },
          { lvl: 'تطبيق', t: R`**Listen and write. (استمع واكتب)** إملاء كامل بشكل Pearson Section 2: شغّل السطور كلها متتالية مرة دون كتابة. ثم شغّلها سطرًا سطرًا، واكتب على ورقة. غطِّ الحل حتى تنتهي، ثم قيّم نفسك بالجدول.`,
            done: R`كتبت النص كله، وأعطيت نفسك درجة من ١٠`,
            sol: R`~~~en m: النص
Hello, students. Welcome to the English class. || أهلًا أيها الطلاب. مرحبًا بكم في دورة الإنجليزية.
Your teacher is Ms Green. || معلّمتكم الأستاذة غرين.
Her classroom is number fifteen, next to the library. || فصلها رقم ١٥، بجانب المكتبة.
Please write your name on your books. || اكتبوا أسماءكم على كتبكم من فضلكم.
~~~

**النص ٢٨ كلمة. وهذا جدول للتدريب، وليس مفتاح Pearson الرسمي** (الدليل يقول فقط: ٥ للاستماع و ٥ للكتابة):

| | ٥ | ٣ | ١ |
|---|---|---|---|
| **الاستماع:** هل الكلمات موجودة؟ | كلها، أو فاتتك كلمة واحدة | فاتتك من ٢ إلى ٥ | فاتك أكثر |
| **الكتابة:** الإملاء والعلامات | خطأ واحد أو لا شيء | من ٢ إلى ٤ أخطاء | أكثر |

**راجع هذه بالذات:** [[students]] و [[books]] بـ [[s]]. و [[Ms Green]] و [[English]] بحرف كبير. و [[Her]] لا [[his]]. و [[fifteen]] لا [[fifty]]. و [[the library]]: الـ [[the]] تفوتك بسهولة.` },
          { lvl: 'تطبيق', t: R`**Listen and choose. (استمع واختر)** LanguageCert Listening Part 1 كاملًا (٧ درجات): تسمع كل سطر مرتين فقط. انظر إلى الاختيارات قبل التشغيل.`,
            done: R`٥ من ٧ أو أكثر، من المحاولة الأولى`,
            sol: R`~~~hear
f: Open your book at page fifty. || افتح الكتاب على الصفحة خمسين.
? Which page is it? || أي صفحة؟
- 5
- 15
- 50 *

m: My surname is Parker. P, A, R, K, E, R. || اسم عائلتي باركر. P، A، R، K، E، R.
? Which name is it? || أي اسم؟
- Barker || باركر بحرف B
- Parker * || باركر بحرف P
- Baker || بيكر

f: My umbrella is dark blue. || مظلتي زرقاء داكنة.
? Which colour is it? || أي لون؟
- ⬛ || أسود
- 🟦 * || أزرق
- 🟫 || بني

m: The glasses are under the chair. || النظارة تحت الكرسي.
? Where are they? || أين هي؟
- on the chair || على الكرسي
- next to the chair || بجانب الكرسي
- under the chair * || تحت الكرسي

f: Please don't open the window. || لا تفتح النافذة من فضلك.
? Which picture is correct? || أي صورة صحيحة؟
- an open window || نافذة مفتوحة
- a closed window * || نافذة مغلقة
- an open door || باب مفتوح

m: My number is oh seven seven double oh, nine double oh, two one three. || رقمي 07700 900213.
? Which number is it? || أي رقم؟
- 07700 900312
- 07700 900213 *
- 07700 900123

f: My email is sam dot green at mail dot com. || بريدي الإلكتروني sam.green@mail.com.
? Which email is it? || أي بريد إلكتروني؟
- samgreen@mail.com || دون نقطة
- sam.green@mail.com * || بنقطة
- sam.green@mail.co || آخره co
~~~

**إذا أخطأت في الرقم:** فأنت تكتبه في ذهنك بدل الورقة. في الامتحان الورقة أمامك، فاكتب عليها.` },
          { lvl: 'تطبيق', t: R`**Listen and choose the correct answer. (استمع واختر الرد الصحيح)** LanguageCert Listening Part 2 كاملًا (٧ درجات): جملة، و ٣ ردود. استمع إلى كل واحدة مرتين فقط.`,
            done: R`٥ من ٧ أو أكثر، وعرفت الفخ في كل خطأ`,
            sol: R`~~~hear
m: Are you ready? || هل أنت مستعد؟
? Choose the correct answer. || اختر الرد الصحيح.
- Yes, I am. * || نعم.
- Yes, they are. || نعم (هم).
- I'm Anna. || أنا آنا.

f: Whose pen is this? || لمن هذا القلم؟
? Choose the correct answer. || اختر الرد الصحيح.
- It's a pen. || إنه قلم.
- It's mine. * || إنه لي.
- It's blue. || إنه أزرق.

m: What's this in English? || ما اسم هذا بالإنجليزية؟
? Choose the correct answer. || اختر الرد الصحيح.
- I'm English. || أنا إنجليزي.
- Yes, please. || نعم، من فضلك.
- It's an umbrella. * || إنها مظلة.

f: Sorry, I don't understand this word. || عفوًا، لا أفهم هذه الكلمة.
? Choose the correct answer. || اختر الرد الصحيح.
- Look at the picture. It means "key". * || انظر إلى الصورة. معناها «مفتاح».
- You're welcome. || عفوًا.
- It's my word. || إنها كلمتي.

m: What colour are your glasses? || ما لون نظارتك؟
? Choose the correct answer. || اختر الرد الصحيح.
- It's black. || إنه أسود. (للمفرد)
- They're black. * || إنها سوداء.
- They're mine. || إنها لي.

f: Can you close the door, please? || هل يمكنك أن تغلق الباب من فضلك؟
? Choose the correct answer. || اختر الرد الصحيح.
- It's a door. || إنه باب.
- Yes, of course. * || نعم، بالطبع.
- The door is brown. || الباب بني.

m: Who's that? || من هذا؟
? Choose the correct answer. || اختر الرد الصحيح.
- That's my teacher. * || هذا معلّمي.
- That's my dictionary. || هذا قاموسي.
- It's the teacher's. || إنه للمعلّم.
~~~

**الفخاخ السبعة نوعان:** رد فيه كلمة السؤال نفسها لكنه ليس إجابة ([[It's a pen]]، [[The door is brown]])، ورد قاعدته لا تتفق مع السؤال ([[It's black]] مع [[glasses]]، وهي جمع).` },
          { lvl: 'تطبيق', t: R`**Read and choose. (اقرأ واختر)** LanguageCert Reading Part 1 كاملًا (٦ درجات): ستة نصوص قصيرة، في كل واحد كلمة ناقصة. أمامك ٥ دقائق.`,
            done: R`٥ من ٦، وقرأت كل جملة مرة أخرى بالكلمة التي اخترتها`,
            sol: R`~~~read ستة نصوص
Please ____ the door. The room is very cold. || ____ الباب من فضلك. الغرفة باردة جدًا.
? 1. || ١.
- close * || أغلق
- read || اقرأ
- sit || اجلس

This is ____ old dictionary. Please don't write in it. || هذا ____ قاموس قديم. لا تكتب فيه من فضلك.
? 2. || ٢.
- a || أداة قبل صوت ساكن
- an * || أداة قبل صوت متحرك
- two || اثنان

Exam room. Do ____ open the door. || غرفة امتحان. ____ تفتح الباب.
? 3. || ٣.
- no || لا (في الرد)
- isn't || ليس
- not * || لا (مع do)

Hi, Kate! Your umbrella is in my bag. Sorry! My umbrella is black, and ____ is red. Mona || أهلًا يا كيت! مظلتك في حقيبتي. آسفة! مظلتي سوداء، و ____ حمراء. منى
? 4. || ٤.
- your || ـكِ (قبل اسم)
- yours * || مظلتكِ (وحدها، دون اسم)
- you || أنتِ

Hello, Ms Clark. What does "partner" ____? Can you help me, please? Ali || أهلًا يا أستاذة كلارك. ماذا ____ partner؟ هل يمكنك أن تساعديني من فضلك؟ علي
? 5. || ٥.
- know || يعرف
- say || يقول
- mean * || تعني

Lesson 4. Read the text and answer the questions. ____ your answers with a partner. || الدرس الرابع. اقرأ النص وأجب عن الأسئلة. ____ إجاباتك مع زميل.
? 6. || ٦.
- Stand || قف
- Check * || راجع
- Turn || اقلب
~~~

**صنّف أخطاءك:** (٢) و (٣) و (٤) قاعدة. و (١) و (٥) و (٦) معنى. إذا كانت أخطاؤك كلها من نوع واحد، عرفت إلى أي درس ترجع: الأداة والنهي و [[yours]]، أم الكلمات.` },
          { lvl: 'تحدي', t: R`**Write a short message. (اكتب رسالة قصيرة)** إلى زميلك (٢٠ إلى ٣٠ كلمة): نظارته معك. عرّفه بنفسك، وقل له أين النظارة وما لونها، واسأله سؤالًا واحدًا. هذا هو طول LanguageCert Writing Part 2 (رسالة أو بطاقة، ٢٠ إلى ٣٠ كلمة، ١٢ درجة).`,
            done: R`٢٠ إلى ٣٠ كلمة، وفيها تحية واسمك، وكل سؤال بـ [[?]]، وراجعتها بالخطوات الخمس`,
            sol: R`**نسخة نموذجية (٢٨ كلمة):**

~~~en Nour=f
Nour: Hi, Paul! This is Nour from your English class. || أهلًا يا بول! أنا نور من دورة الإنجليزية.
Nour: Are these black glasses yours? || هل هذه النظارة السوداء لك؟
Nour: They're in my bag now. || إنها في حقيبتي الآن.
Nour: My phone number is 07700 900264. || رقم هاتفي 07700 900264.
Nour: See you tomorrow! || أراك غدًا!
~~~

| اسأل نفسك | نقطة |
|---|---|
| التحية واسمك في البداية | ١ |
| [[glasses]] معها [[these]] و [[are]] و [[they]] | ١ |
| السؤال آخره [[?]]، والباقي نقطة | ١ |
| الأسماء و [[English]] بحرف كبير | ١ |
| عدد الكلمات بين ٢٠ و ٣٠ | ١ |

**الخطأ الشائع:** أن تكتب فقرة طويلة بـ [[and]] بين كل شيء. خمس جمل قصيرة أوضح، وأخطاؤها أقل.` },
        ],
        ref: [
          { t: "Pearson English International Certificate A1: Written test guide، Section 2 (ص ٨ و ١١)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf" },
          { t: "LanguageCert ESOL Listening, Reading, Writing handbook: Preliminary A1 (ص ١٤ و ١٥)", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf" },
          { t: "Cambridge Grammar: Punctuation", url: "https://dictionary.cambridge.org/grammar/british-grammar/punctuation" },
          { t: "Cambridge Grammar: Apostrophe", url: "https://dictionary.cambridge.org/grammar/british-grammar/apostrophe" },
        ]
      },
    ]
  },
]);
