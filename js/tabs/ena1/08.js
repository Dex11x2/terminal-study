// الوحدة ٨ من كورس الإنجليزي A1: المواصلات والسفر. الشكل والقواعد: tools/lang/WRITING.md والوحدة ١ (01.js).
MORE("ena1", [
    {
      t: "المواصلات والسفر (Getting around)",
      l: 2,
      n: R`تسأل عن الطريق وتفهم الجواب، وتركب القطار والحافلة، وتمرّ في المطار من شبّاك الحقائب حتى ختم الجواز، وتحجز غرفة، وتقرأ أي لافتة أمامك. وفي منتصف الوحدة أهم فخ فيها: [[You mustn't]] = ممنوع، و [[You don't have to]] = ليس ضروريًا.`,
      goal: [R`تسأل عن أي مكان، وتتبع إرشادات مسموعة أو مكتوبة دون أن تضيع`, R`تقول كيف تذهب وكم يستغرق الطريق: [[by bus]] و [[on foot]] و [[It takes ten minutes]]`, R`تشتري تذكرة، وتلتقط الرصيف والموعد والتأخير من مكبّر الصوت`, R`تمرّ في المطار: الحقائب والوثائق وأسئلة الموظف`, R`تحجز غرفة، وتقرأ مواعيد الفندق، وتترك رسالة تقول فيها أين أنت ومتى تعود`, R`تفرّق بين [[must]] و [[mustn't]] و [[don't have to]]، وتستأذن وترفض بأدب`, R`تقرأ أي لافتة في الشارع وتنقل معناها إلى شخص لا يعرف الإنجليزية`],
      time: "نحو ١١ ساعة: ساعة وربع لكل درس، والباقي للمشاريع",
      pre: ["ena1/What time is it?", "ena1/How much is it?", "ena1/Open your book, please"],
      projects: [
        { lvl: 'صغير', t: R`صائد اللافتات`, what: R`صوّر أو اجمع ١٠ لافتات إنجليزية (من الشارع، أو المركز التجاري، أو صور شوارع لندن في الخرائط). اصنع جدولًا: اللافتة كما هي، وجملة بـ [[You must / mustn't / can / don't have to]]، وكيف تقولها بالعربية لمن معك.`,
          done: R`١٠ صفوف، والصيغ الأربع كلها موجودة، والعربية تقول «ماذا تفعل» لا ترجمة حرفية`,
          sol: R`**نموذج:**

| [[Sign]] | [[What it means]] | بالعربية |
|---|---|---|
| [[NO SMOKING]] | [[You mustn't smoke here.]] | التدخين ممنوع هنا |
| [[PUSH]] | [[You have to push the door.]] | ادفع الباب |
| [[WAY OUT]] | [[You can leave this way.]] | اخرج من هنا |
| [[FREE WIFI]] | [[You don't have to pay for the internet.]] | الإنترنت مجاني |
| [[CARD ONLY]] | [[You can't pay in cash.]] | ادفع بالبطاقة، لا يقبلون النقود |
| [[KEEP LEFT]] | [[You must walk on the left.]] | الزم اليسار |
| [[NO DOGS]] | [[You mustn't bring your dog.]] | الكلب ينتظر في الخارج |
| [[TOILETS FOR CUSTOMERS ONLY]] | [[You have to buy something first.]] | يجب أن نشتري شيئًا أولًا |
| [[OPEN 24 HOURS]] | [[You can come at any time.]] | تعال في أي وقت |
| [[MIND THE STEP]] | [[You must be careful.]] | انتبه إلى الدرجة |

~~~en
You mustn't smoke here. || ممنوع أن تدخّن هنا.
You don't have to pay for the internet. || لا يلزمك أن تدفع مقابل الإنترنت.
You can come at any time. || يمكنك أن تأتي في أي وقت.
You have to push the door. || يجب أن تدفع الباب.
~~~

**الخطأ المتوقّع:** أن تصبح [[FREE WIFI]] عندك [[You mustn't pay]]. «مجاني» معناه أن الدفع **ليس ضروريًا**، لا أنه ممنوع.

**لماذا ثلاثة أعمدة؟** الأول للعين، والثاني للامتحان (هذا بالضبط عمل LanguageCert Reading 4)، والثالث لمن يقف بجانبك.` },
        { lvl: 'صغير', t: R`بطاقة مواصلاتك`, what: R`اصنع جدولًا بالإنجليزية لـ ٥ أماكن تذهب إليها: المكان، والوسيلة، والمسافة، والوقت، والسعر. وتحته ٦ جمل: أبعد مكان، وأسرع وسيلة، وأرخص وسيلة، وجملة بـ [[because of]]، وجملة بـ [[on foot]]، وجملة بـ [[I have to]].`,
          done: R`٥ صفوف كاملة، و ٦ جمل من الأنواع المطلوبة`,
          sol: R`**نموذج:**

| [[Place]] | [[How]] | [[Distance]] | [[Time]] | [[Price]] |
|---|---|---|---|---|
| [[work]] | [[by bus]] | 12 km | [[40 minutes]] | 10 |
| [[the market]] | [[on foot]] | 600 m | [[8 minutes]] | 0 |
| [[my aunt's house]] | [[by train]] | 30 km | [[35 minutes]] | 20 |
| [[the gym]] | [[by bike]] | 3 km | [[12 minutes]] | 0 |
| [[the airport]] | [[by taxi]] | 45 km | [[one hour]] | 300 |

(السعر بالجنيه المصري، للتوضيح.)

~~~en
The airport is the farthest place. It's forty-five kilometres from my house. || المطار أبعد مكان. إنه على بعد خمسة وأربعين كيلومترًا من بيتي.
The train is the fastest, because there's no traffic. || القطار هو الأسرع، لأنه لا يوجد ازدحام.
My bike is the cheapest. It's free! || درّاجتي هي الأرخص. إنها مجانية!
I'm sometimes late for work because of the traffic. || أتأخر أحيانًا عن العمل بسبب الازدحام.
I go to the market on foot. || أذهب إلى السوق مشيًا.
I have to leave the house at seven every day. || يجب أن أخرج من البيت في السابعة كل يوم.
~~~

**الحساب يؤكّد الجملة:** القطار ٣٠ كيلومترًا في ٣٥ دقيقة، وسيارة الأجرة ٤٥ في ٦٠ دقيقة، والحافلة ١٢ في ٤٠. فالقطار هو الأسرع فعلًا. لا تكتب [[the fastest]] قبل أن تحسب.

[[the farthest]] و [[the furthest]] كلتاهما صحيحة بمعنى «الأبعد».` },
        { lvl: 'متوسط', t: R`دليل الوصول إلى بيتك`, what: R`صديقك الأجنبي سيزورك لأول مرة. أرسل إليه: (١) خريطة مرسومة باليد بأسماء إنجليزية، (٢) إرشادات مكتوبة من أقرب محطة إلى باب البيت في ٦ إلى ٨ جمل، (٣) تسجيلًا صوتيًا بالكلام نفسه، (٤) جملتين «إذا ضعت». ثم اختبرها: يتبعها شخص على الخريطة دون أن تتكلم.`,
          done: R`خريطة، و ٦ جمل على الأقل فيها ٤ حروف جر مختلفة للحركة، وتسجيل، ومن جرّبها وصل`,
          sol: R`**(١) الخريطة:**

~~~text خريطة باليد
 [metro station]
        |
        |  Nile Street
        |
   [school] ---- [traffic lights] ---- [park]
                        |
                        |  Green Street
                  [chemist]
                        |
                  [MY HOUSE, 14]
~~~

**(٢) و (٣) الإرشادات:**

~~~en How to get to my house
m: Come out of the metro station and walk down Nile Street. || اخرج من محطة المترو وامشِ في شارع النيل.
m: Go straight on to the school. It takes five minutes. || امشِ إلى الأمام مباشرة حتى المدرسة. يستغرق ذلك خمس دقائق.
m: Turn left at the school, and walk to the traffic lights. || انعطف يسارًا عند المدرسة، وامشِ حتى إشارة المرور.
m: Turn right at the lights, into Green Street. || انعطف يمينًا عند الإشارة، إلى شارع غرين.
m: Go past the chemist. || تجاوز الصيدلية.
m: My house is number 14. It's on the right, and the door is blue. || بيتي رقم ١٤. إنه على اليمين، والباب أزرق.
~~~

**(٤) إذا ضعت:**

~~~en
Are you in the park? Go back to the traffic lights. || هل أنت في الحديقة؟ ارجع إلى إشارة المرور.
Are you lost? Call me, and I can come to the station. || هل ضعت؟ اتصل بي، ويمكنني أن آتي إلى المحطة.
~~~

**راجع الاتجاهات بجسمك:** أنت تخرج من المحطة ووجهك نحو أسفل الورقة، فالإشارة التي على **يمين الورقة** تكون على **يسارك**. وبعدها تمشي نحو اليمين، والانعطاف إلى شارع غرين يكون على **يمينك**. أكثر خطأ في هذا المشروع أن تكتب الاتجاه كما هو على الورقة.

**وأهم جملة هي رقم (٤):** العلامة التي تعني «إذا رأيتها فقد تجاوزت المكان» تنقذ أكثر من أي إرشاد آخر.` },
        { lvl: 'متوسط', t: R`أنت مكبّر صوت المحطة`, what: R`اصنع محطة: (١) لوحة مغادرة فيها ٦ قطارات (الموعد، والمدينة، والرصيف، والحالة)، منها قطار متأخر وقطار ملغى، (٢) ٤ إعلانات مسجّلة بصوتك، (٣) ٥ أسئلة عن الإعلانات وإجاباتها. شغّلها لشخص آخر ليجيب.`,
          done: R`لوحة ٦ × ٤، و ٤ إعلانات كل واحد منها أقل من ٢٠ ثانية، والموعد الجديد في إعلان التأخير محسوب بشكل صحيح`,
          sol: R`**(١) اللوحة:**

| [[Time]] | [[To]] | [[Platform]] | [[Information]] |
|---|---|---|---|
| 9:05 | [[Oxford]] | 2 | [[on time]] |
| 9:18 | [[Bath]] | 5 | [[20 minutes late]] |
| 9:30 | [[London]] | 1 | [[on time]] |
| 9:42 | [[Brighton]] | 3 | [[cancelled]] |
| 9:55 | [[Cambridge]] | 4 | [[on time]] |
| 10:12 | [[Brighton]] | 3 | [[on time]] |

**(٢) الإعلانات:**

~~~en
f: The nine oh five train to Oxford is now at platform two. || قطار التاسعة وخمس دقائق إلى أكسفورد الآن على الرصيف رقم اثنين.
f: We are sorry. The nine eighteen to Bath is twenty minutes late. It leaves at nine thirty-eight. || نعتذر. قطار التاسعة وثماني عشرة دقيقة إلى باث متأخر عشرين دقيقة. سيغادر في التاسعة وثمانٍ وثلاثين دقيقة.
f: There is no nine forty-two train to Brighton today. The next one is at twelve minutes past ten. || لا يوجد اليوم قطار التاسعة واثنتين وأربعين دقيقة إلى برايتون. القطار التالي في العاشرة واثنتي عشرة دقيقة.
f: Please don't leave your bags on the platform. || من فضلكم لا تتركوا حقائبكم على الرصيف.
~~~

**(٣) الأسئلة:**

~~~en
Which platform is the Oxford train at? Platform two. || على أي رصيف قطار أكسفورد؟ الرصيف رقم اثنين.
What time does the Bath train leave now? At nine thirty-eight. || متى يغادر قطار باث الآن؟ في التاسعة وثمانٍ وثلاثين دقيقة.
Is there a train to Brighton at nine forty-two? No, there isn't. || هل يوجد قطار إلى برايتون في التاسعة واثنتين وأربعين دقيقة؟ لا، لا يوجد.
How long do you have to wait for the next one? Thirty minutes. || كم يجب أن تنتظر القطار التالي؟ نصف ساعة.
What mustn't you leave on the platform? Your bags. || ما الذي يُمنع أن تتركه على الرصيف؟ حقائبك.
~~~

**الحساب:** 9:18 + ٢٠ = 9:38، ومن 9:42 إلى 10:12 = ٣٠ دقيقة.

**وأنت تسجّل:** تكلّم أبطأ من المعتاد، وقل الرقم المهم **مرتين**، واترك ثانية قبل اسم المدينة. هذه هي الأشياء التي تبحث عنها عندما تكون أنت المستمع.` },
        { lvl: 'كبير', t: R`رحلة كاملة على الورق`, what: R`خطّط عطلة ٣ ليالٍ في مدينة أجنبية، كلها بالإنجليزية: (١) جدول الرحلة بالأيام والمواعيد والمواصلات، (٢) حوار شراء التذكرة، (٣) رسالة بريد إلكتروني لحجز الفندق (من ٣٠ إلى ٥٠ كلمة)، (٤) قائمة الوثائق والحقيبة، (٥) الميزانية محسوبة، (٦) ٥ قواعد تقولها لصديقك المسافر معك، (٧) رسالة تتركها في الغرفة.`,
          done: R`الأجزاء السبعة، والتواريخ والأسعار نفسها في كل جزء، والمجموع صحيح، والقواعد فيها [[must]] و [[mustn't]] و [[don't have to]]`,
          ext: R`حوّلها إلى كتيّب من ٤ صفحات بالصور، أو إلى صفحة HTML إذا كنت تتعلّم HTML هنا. ثم اصنع نسخة عربية لفرد من العائلة لا يعرف الإنجليزية: المعلومات نفسها، ولكن «ماذا يفعل» لا ترجمة.`,
          sol: R`**نموذج: ٣ ليالٍ في أثينا لشخصين (الأسعار من الخيال)**

**(١) جدول الرحلة**

| [[Day]] | [[Plan]] | [[How]] |
|---|---|---|
| [[Friday 12 June]] | [[Flight at 10:00. Arrive at 12:00. Hotel.]] | [[by plane, then by train]] |
| [[Saturday 13 June]] | [[Museum from 9:00 to 12:00. Lunch. Market.]] | [[on foot]] |
| [[Sunday 14 June]] | [[Beach, 20 kilometres from the city.]] | [[by bus]] |
| [[Monday 15 June]] | [[Leave the hotel before 11:00. Flight at 15:30.]] | [[by taxi]] |

**(٢) التذكرة**

~~~en Hassan=m Clerk=f
Hassan: Hello. Two single tickets to the city centre, please. || مرحبًا. تذكرتا ذهاب إلى وسط المدينة من فضلك.
Clerk: That's eighteen euros. || المبلغ ثمانية عشر يورو.
Hassan: Here you are. Which platform is it? || تفضّلي. على أي رصيف؟
Clerk: Platform one. The next train is in eight minutes. || الرصيف رقم واحد. القطار التالي بعد ثماني دقائق.
Hassan: Do we have to change? || هل يجب أن نغيّر القطار؟
Clerk: No, you don't. It takes forty minutes. || لا، ليس ضروريًا. تستغرق الرحلة أربعين دقيقة.
~~~

**(٣) رسالة الفندق (٣٩ كلمة)**

~~~en Email to the hotel
m: Dear Sir or Madam, || السادة الكرام،
m: I'd like to book a twin room for three nights, from Friday 12 June to Monday 15 June. || أودّ أن أحجز غرفة بسريرين لثلاث ليالٍ، من الجمعة ١٢ يونيو إلى الاثنين ١٥ يونيو.
m: Is breakfast in the price? || هل الإفطار ضمن السعر؟
m: How far is the hotel from the station? || كم يبعد الفندق عن المحطة؟
m: Thank you. Hassan Adel || شكرًا. حسن عادل
~~~

**(٤) الوثائق والحقيبة**

| [[Documents]] | [[Suitcase]] |
|---|---|
| [[passport]] | [[clothes for four days]] |
| [[visa]] | [[comfortable shoes]] |
| [[tickets]] | [[a hat and a towel]] |
| [[travel insurance]] | [[a camera]] |
| [[hotel address on paper]] | [[medicine]] |

**(٥) الميزانية لشخصين**

| [[Thing]] | [[Price]] |
|---|---|
| [[Flights: 2 × €150]] | €300 |
| [[Hotel: 3 nights × €80]] | €240 |
| [[Train, bus and taxi]] | €70 |
| [[Food: 4 days × €50]] | €200 |
| [[Museum: 2 × €15]] | €30 |
| [[Total]] | €840 |

**(٦) القواعد لصديقك**

~~~en
You must bring your passport and your visa. || يجب أن تُحضر جوازك وتأشيرتك.
We have to be at the airport at eight on Friday. || يجب أن نكون في المطار في الثامنة يوم الجمعة.
You mustn't carry more than twenty-three kilos. || ممنوع أن تحمل أكثر من ثلاثة وعشرين كيلوغرامًا.
You don't have to bring a towel for the hotel. || لا يلزمك أن تُحضر منشفة للفندق.
We must leave the room before eleven on Monday. || يجب أن نترك الغرفة قبل الحادية عشرة يوم الاثنين.
~~~

**(٧) الرسالة**

~~~en Note on the table
m: Hi Adam, I'm at the market. Back at 7. || مرحبًا يا آدم، أنا في السوق. أعود في السابعة.
m: The key is at reception. Hassan || المفتاح في الاستقبال. حسن
~~~

**راجع التطابق:** الرحلة في ١٠:٠٠ والوصول إلى المطار في ٨:٠٠، أي قبلها بساعتين. و ٣ ليالٍ في الرسالة = ٣ × ٨٠ في الميزانية. والمجموع: ٣٠٠ + ٢٤٠ + ٧٠ + ٢٠٠ + ٣٠ = ٨٤٠. والخروج قبل ١١ في الجدول هو نفسه في القواعد. إذا غيّرت شيئًا في جزء، فراجع الأجزاء السبعة.

**قبل أن تسافر فعلًا:** التأشيرة وقواعد الحقائب تختلف من بلد إلى بلد ومن شركة إلى شركة. اقرأها في موقع السفارة وموقع الشركة، لا هنا.` },
        { lvl: 'فكرة', t: R`أسبوع إنجليزي لهاتفك في الطريق`, what: R`اجعل لغة الخرائط في هاتفك الإنجليزية لمدة أسبوع. في كل مرة تتنقّل فيها: استمع إلى الإرشادات، وكرّرها بصوت منخفض، واكتب جملة واحدة جديدة سمعتها. وفي آخر الأسبوع صِف طريقًا منها من ذاكرتك في دقيقة.`,
          done: R`٧ جمل من ٧ طرق، وتسجيل لوصف طريق كامل دون أن تنظر إلى الورقة`,
          ext: R`استمر شهرًا، واجعل صوت الخريطة بريطانيًا مرة وأمريكيًا مرة، واكتب ٣ فروق سمعتها.`,
          sol: R`**مثال لـ ٧ جمل** (ستسمع جملًا تشبهها، لا هي نفسها حرفيًا):

~~~en
Go straight on for two kilometres. || تابع إلى الأمام مباشرة لمسافة كيلومترين.
In two hundred metres, turn right. || بعد مئتي متر، انعطف يمينًا.
Keep left. || الزم اليسار.
Take the second exit. || اسلك المخرج الثاني. (في الدوّار)
Turn around. || استدر وارجع.
There is a lot of traffic on this road. || يوجد ازدحام كبير على هذا الطريق.
Your hotel is on the left. || فندقك على اليسار.
~~~

**ومثال للوصف من الذاكرة:**

~~~en Dina=f
Dina: I go from my house to my sister's house by car. || أذهب من بيتي إلى بيت أختي بالسيارة.
Dina: I go straight on for one kilometre, and I turn left at the hospital. || أمشي إلى الأمام مباشرة لمسافة كيلومتر، وأنعطف يسارًا عند المستشفى.
Dina: Then I go over a big bridge and past the stadium. || ثم أعبر فوق جسر كبير وأتجاوز الملعب.
Dina: Her house is on the right, opposite a school. It takes twenty minutes. || بيتها على اليمين، مقابل مدرسة. يستغرق ذلك عشرين دقيقة.
~~~

**لماذا المواصلات؟** لأن الجملة تُقال في اللحظة نفسها التي تفعلها فيها. [[turn right]] ويدك تدير المقود تثبت من أول مرة. و [[in two hundred metres]] مثل [[in ten minutes]]: **بعد**، لا «في».

**إذا كنت أنت السائق:** الإرشادات بالصوت فقط، وعينك على الطريق، والكتابة بعد أن تركن السيارة.` },
      ],
      items: [
        {
          cmd: "Excuse me, where's the station?",
          title: "تسأل عن الطريق",
          pre: ["ena1/Open your book, please", "ena1/What time is it?"],
          desc: R`توقف شخصًا في الشارع وتسأله: [[Excuse me, where's the station?]] وتفهم جوابه: [[Go straight on, and turn left at the traffic lights.]] وتعرف حروف الجر الخاصة بالحركة كلها: [[to, from, into, out of, up, down, through, across, over, around]].`,
          teach: R`## الموقف

وصلت إلى مدينة لأول مرة، وانتهى شحن هاتفك. أمامك شخص يمشي. تريد أن توقفه بأدب، وتسأله، وتفهم الجواب من أول مرة، وتصل.

## استمع: أين المحطة؟

~~~en Karim=m Woman=f
Karim: Excuse me, where's the station, please? || من فضلكِ، أين المحطة؟
Woman: Go straight on, and turn left at the traffic lights. || امشِ إلى الأمام مباشرة، وانعطف يسارًا عند إشارة المرور.
Karim: Left at the traffic lights. And then? || يسارًا عند الإشارة. ثم ماذا؟
Woman: Then walk over the bridge. The station is on the right, opposite the bank. || ثم اعبر فوق الجسر. المحطة على اليمين، مقابل البنك.
Karim: Is it far? || هل هي بعيدة؟
Woman: No, it's five minutes from here. || لا، على بعد خمس دقائق من هنا.
Karim: Thank you very much! || شكرًا جزيلًا!
Woman: You're welcome. || عفوًا.
~~~

## استمع: أنا تائهة

~~~en Emma=f Adam=m
Emma: Adam, I'm lost! || آدم، أنا تائهة!
Adam: Where are you now? || أين أنتِ الآن؟
Emma: I'm in a big park, near a river. || أنا في حديقة كبيرة، قرب نهر.
Adam: OK. Walk through the park, and come out into Green Street. || حسنًا. امشي عبر الحديقة، واخرجي إلى شارع غرين.
Emma: Green Street… OK. Left or right? || شارع غرين… حسنًا. يسارًا أم يمينًا؟
Adam: Right. Go up the road, and follow the signs to the station. || يمينًا. امشي في الشارع، واتبعي اللافتات التي تشير إلى المحطة.
Emma: I can see the station now! || أرى المحطة الآن!
Adam: Great! My house is opposite the station. || رائع! بيتي مقابل المحطة.
~~~

[[I'm lost]] = أنا تائه. احفظها كما هي، فهي جملة للطوارئ.

~~~order Put the words in order. (رتّب الكلمات)
Where / are / you / now? || أين أنت الآن؟
Is / it / far? || هل هي بعيدة؟
The / station / is / on / the / right. || المحطة على اليمين.
~~~

## الكلمات

~~~words تسأل وتجد
excuse me | من فضلك، عن إذنك | Excuse me, where's the bank? | من فضلك، أين البنك؟
a station, stations | محطة (قطار أو مترو أو حافلة) | The station is near my house. | المحطة قريبة من بيتي.
a way, ways | طريق | Is this the way to the station? | هل هذا هو الطريق إلى المحطة؟
a road, roads | طريق، شارع (للسيارات) | This road is very busy. | هذا الشارع مزدحم جدًا.
a map, maps | خريطة | I have a map on my phone. | لديّ خريطة على هاتفي.
traffic lights | إشارة المرور | Stop at the traffic lights. | قِف عند إشارة المرور.
~~~

~~~words إلى أين تتحرك
left | يسار | Turn left at the bank. | انعطف يسارًا عند البنك.
right | يمين (وعرفتها من قبل بمعنى: صحيح) | The cafe is on the right. | المقهى على اليمين.
straight on | إلى الأمام مباشرة | Go straight on for two minutes. | امشِ إلى الأمام مباشرة لمدة دقيقتين.
follow | يتبع، يسير خلف | Follow this road to the park. | اتبع هذا الطريق حتى الحديقة.
opposite | مقابل، قُبالة | The bank is opposite the hotel. | البنك مقابل الفندق.
~~~

~~~words حركة
into | إلى داخل | She goes into the shop. | تدخل المتجر.
out | خارج، إلى الخارج | They come out of the school at three. | يخرجون من المدرسة في الثالثة.
across | عَبْر (من جهة إلى أخرى) | Walk across the road here. | اعبر الشارع من هنا.
through | من خلال، عبر وسط | We walk through the park every day. | نمشي عبر الحديقة كل يوم.
over | من فوق | The train goes over the river. | يمرّ القطار فوق النهر.
around | حول | There are trees around the house. | توجد أشجار حول البيت.
~~~

## القاعدة ١: تسأل عن مكان

| تريد | تقول |
|---|---|
| مكانًا معروفًا ومحددًا | [[Excuse me, where's the station?]] |
| أيّ مكان قريب من هذا النوع | [[Is there a bank near here?]] |
| الطريق خطوة خطوة | [[How do I get to the station?]] |
| أن تتأكد أنك تسير في الطريق الصحيح | [[Is this the way to the station?]] |
| هل المكان بعيد؟ | [[Is it far?]] |

[[the]] أم [[a]]؟ محطة المدينة واحدة ومعروفة: [[the station]]. وأيّ بنك يصلح: [[a bank]].

احفظ [[How do I get to …?]] قالبًا جاهزًا. [[get]] هنا = أصل. وهناك صيغة أكثر أدبًا قليلًا: [[Can you tell me the way to …, please?]]

**ابدأ بـ [[Excuse me]] دائمًا.** من دونها يبدو السؤال كأنك تقول لشخص «أين المحطة؟» وأنت تشدّه من كمّه. و [[Sorry]] بعد الخطأ، و [[Excuse me]] قبل أن تطلب.

~~~en
Excuse me, is there a chemist near here? || من فضلك، هل توجد صيدلية قريبة من هنا؟
How do I get to King Street? || كيف أصل إلى شارع كينغ؟
I'm sorry, I don't know. I'm not from here. || آسف، لا أعرف. أنا لست من هنا.
~~~

الجملة الأخيرة جوابك عندما يسألك أحد. جملتان وتمضي، دون حرج.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Excuse me, is there ___ bank near here? || من فضلك، هل يوجد بنك قريب من هنا؟
- a *
- the
- an
> تسأل عن أي بنك، لا عن بنك معروف، فتقول [[a bank]]. و [[an]] قبل الصوت المتحرك فقط.
? ___ do I get to the museum? || ___ أصل إلى المتحف؟
- How *
- Where
- What
> الطريق خطوة خطوة: [[How do I get to …?]]
? Excuse me, ___ the way to the station? || من فضلك، هل هذا هو الطريق إلى المحطة؟
- is this *
- this
- are this
> في السؤال يأتي الفعل أولًا: [[Is this the way to …?]]
~~~

## القاعدة ٢: أربعة أفعال توصلك إلى أي مكان

الفعل وحده في البداية، مثل تعليمات الفصل تمامًا:

| الفعل | مثال | المعنى |
|---|---|---|
| [[Go]] | [[Go straight on.]] | امشِ إلى الأمام مباشرة |
| [[Turn]] | [[Turn right.]] | انعطف يمينًا |
| [[Take]] | [[Take the second left.]] | ادخل الشارع الثاني على اليسار |
| [[Follow]] | [[Follow the signs.]] | اتبع اللافتات |

**لليمين واليسار شكلان، فلا تخلط بينهما:**

| | |
|---|---|
| حركة، دون أي كلمة قبلها | [[Turn left.]] |
| مكان، بـ [[on the]] | [[It's on the left.]] |

[[Turn on the left]] خطأ، و [[It's left]] ناقصة. و «على يدك اليمنى» في العربية = [[on your right]].

[[Take the second left]]: لا تدخل الشارع الأول على اليسار، بل الذي بعده. عُدّ الشوارع، لا الإشارات.

والمكان الذي تنعطف عنده بـ [[at]]: [[at the traffic lights]]، [[at the bank]]، [[at the corner]] (الناصية).

~~~fill Complete the sentences. (أكمل الجمل)
The bank is [on] the left. || البنك على اليسار.
Turn right [at] the traffic lights. || انعطف يمينًا عند إشارة المرور.
Take the (2) [second] right. || ادخل الشارع الثاني على اليمين.
[Turn/Go] left at the corner. || انعطف يسارًا عند الناصية.
~~~

## القاعدة ٣: حروف الجر الخاصة بالحركة

هذه حروف تأتي مع فعل حركة: [[go, walk, drive, run, come]].

| الحرف | المعنى | مثال |
|---|---|---|
| [[from … to]] | من … إلى | [[from my house to the station]] |
| [[into]] | إلى الداخل | [[Go into the shop.]] |
| [[out of]] | إلى الخارج | [[Come out of the station.]] |
| [[up]] | إلى أعلى، أو على طول الشارع | [[Go up the stairs.]] |
| [[down]] | إلى أسفل، أو على طول الشارع | [[Walk down King Street.]] |
| [[through]] | من وسط شيء يحيط بك | [[Walk through the park.]] |
| [[across]] | من جهة إلى الجهة الأخرى | [[Walk across the road.]] |
| [[over]] | من فوق | [[Go over the bridge.]] |
| [[past]] | تمرّ بجانب الشيء وتتجاوزه | [[Go past the school.]] |
| [[around]] | حول، أو تدور | [[Walk around the lake.]] |

~~~en
Walk from the hotel to the beach. || امشِ من الفندق إلى الشاطئ.
Go into the station and up the stairs. || ادخل المحطة واصعد الدرج.
Go down King Street, past the bank. || امشِ في شارع كينغ، وتجاوز البنك.
Come out of the park and walk across the road. || اخرج من الحديقة واعبر الشارع.
~~~

**[[across]] أم [[through]]؟** إذا كان الشيء سطحًا تعبره (شارع، نهر، ميدان): [[across]]. وإذا كان يحيط بك من كل جهة (حديقة بأشجار، نفق، باب، زحام): [[through]].

**[[up]] و [[down]] مع الشوارع** لا تعني بالضرورة صعودًا ونزولًا. [[Go down this road]] = امشِ في هذا الشارع. يقولونها عن شارع مستوٍ، والمعنى: امشِ على طول الشارع.

~~~fill Complete the sentences. (أكمل الجمل)
Come [out of] the cinema and turn right. || اخرج من السينما وانعطف يمينًا.
Walk [across] the road at the traffic lights. || اعبر الشارع عند إشارة المرور.
Go [through] the door and up the stairs. || ادخل من الباب واصعد الدرج.
Go [past] the hotel. It's on the left. || تجاوز الفندق. إنه على اليسار.
~~~

## القاعدة ٤: إلى أين تذهب؟ أم أين أنت؟

| حركة: ذاهب إلى | مكان: موجود في |
|---|---|
| [[I go to the station.]] | [[I'm at the station.]] |
| [[She goes into the bank.]] | [[She's in the bank.]] |
| [[Come into the garden.]] | [[We're in the garden.]] |

في العامية المصرية يقال «رايح المحطة» دون حرف، فلا يتعوّد المتعلّم العربي على حرف خاص بالحركة. أما في الإنجليزية فالحرف ضروري والفرق ثابت: للحركة [[to]]، وللوجود [[at]] أو [[in]]. وجملة [[I go in the station]] تُفهم «أمشي داخل المحطة نفسها».

و [[home]] دون [[to]]، كما تعلّمتها في درس الروتين: [[I go home]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'm ___ the station now. Where are you? || أنا ___ المحطة الآن. أين أنت؟
- at *
- to
- into
> هذا مكان وجود، لا حركة: [[at the station]].
? We go ___ the park every Friday. || نذهب ___ الحديقة كل جمعة.
- to *
- at
- in
> حركة نحو مكان: [[go to]].
? I finish work and I go ___ at six. || أنهي العمل وأذهب ___ في السادسة.
- home *
- to home
- at home
> [[home]] بعد [[go]] دون [[to]].
~~~

## القاعدة ٥: الخريطة

أنت واقف عند المحطة في الأسفل، ووجهك نحو الأعلى. النجمة [[*]] هي إشارة المرور:

~~~text خريطة المدينة
              [park]
                 |
     [museum]    |    [hotel]
 [market] -------*------- [pool]      Green Street
     [bank]      |    [cafe]
                 |
     [school]    |    [library]
 [cinema] -------+------- [hospital]  Queen Street
     [chemist]   |    [supermarket]
                 |
             [station]
               YOU
~~~

الشارع الذي في الوسط اسمه [[King Street]]. تابع كل سطر بإصبعك:

~~~en
The hospital: turn right at Queen Street. || المستشفى: انعطف يمينًا عند شارع كوين.
The market: go straight on, and turn left at the traffic lights. || السوق: امشِ إلى الأمام مباشرة، وانعطف يسارًا عند إشارة المرور.
The library: go past Queen Street. It's on the right, opposite the school. || المكتبة: تجاوز شارع كوين. إنها على اليمين، مقابل المدرسة.
The park: go straight on to the end of the road. || الحديقة: امشِ إلى الأمام مباشرة حتى نهاية الشارع.
~~~

**فخ الخريطة:** اليمين واليسار ينقلبان إذا كان وجهك إلى الجهة الأخرى. إذا مشيت من الحديقة إلى المحطة، يصبح المستشفى على **يسارك**. أدِر الخريطة في يدك، لا في رأسك.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? You are at the station. Go past Queen Street. The cafe is on the ___, opposite the bank. || أنت عند المحطة. تجاوز شارع كوين. المقهى على ___، مقابل البنك.
- right *
- left
> المقهى في الجهة اليمنى من شارع كينغ، والبنك مقابله في الجهة اليسرى.
? You are at the station. Go straight on, and turn left at the traffic lights. You are at the ___. || أنت عند المحطة. امشِ إلى الأمام، وانعطف يسارًا عند الإشارة.
- market *
- pool
- hospital
> الإشارة على شارع غرين، وعلى يسارها في آخر الشارع السوق.
? The supermarket is ___ the chemist. || السوبرماركت ___ الصيدلية.
- opposite *
- next to
- behind
> بينهما شارع كينغ، كلٌّ منهما في جهة.
~~~

## القاعدة ٦: تقرأ إرشادات مكتوبة وتتبعها

رسالة من صديقك فيها الطريق. اقرأها **جملةً جملة**، ولا تنتقل إلى الجملة التالية حتى تنتهي من التي بين يديك:

~~~en How to get to my house
m: Come out of the station and walk down Park Street. || اخرج من المحطة وامشِ في شارع بارك.
m: Go past the school, and take the first right. || تجاوز المدرسة، وادخل أول شارع على اليمين.
m: Walk across the small bridge. || اعبر الجسر الصغير.
m: My house is number 12. It's opposite a bakery. || بيتي رقم ١٢. إنه مقابل مخبز.
~~~

ضع علامة في كل جملة على شيئين فقط: **الفعل** ([[walk, go past, take]]) و**العلامة المميزة** ([[school, bridge, bakery]]). بقية الكلام يربط بينهما.

~~~order Put the words in order. (رتّب الكلمات)
Go / past / the / school. || تجاوز المدرسة.
Take / the / first / right. || ادخل أول شارع على اليمين.
Walk / across / the / small / bridge. || اعبر الجسر الصغير.
~~~

## القاعدة ٧: كرّر ما يصفه لك

لا أحد يحفظ ٤ خطوات من المرة الأولى. كرّر آخر كلمتين وأنت تستمع:

~~~en Man=m You=f
Man: Go past the bank, and take the second right. || تجاوزي البنك، وادخلي الشارع الثاني على اليمين.
You: Past the bank, second right. OK. || بعد البنك، الثاني على اليمين. حسنًا.
Man: Then it's on your left. || ثم ستجدينه على يسارك.
You: On my left. Thank you! || على يساري. شكرًا!
~~~

إذا أخطأت في التكرار، فسيصحّح لك فورًا. وإذا ضعت في المنتصف: [[Sorry, can you say that again, please?]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Man: Take the second left. You: ___ OK. || الرجل: ادخل الشارع الثاني على اليسار. أنت: …، حسنًا.
- Second left. *
- Second right.
- First left.
> كرّر الكلمتين كما سمعتهما بالضبط.
? You don't understand. "Sorry, can you say that ___, please?" || لم تفهم. «آسف، هل يمكنك أن تقولها ___ من فضلك؟»
- again *
- back
- more
> [[say that again]] = قلها مرة أخرى.
~~~

## مقارنة بالعربية

- «على طول» في العامية المصرية لها معنيان: إلى الأمام مباشرة، ودائمًا. [[straight on]] للطريق فقط، و «دائمًا» [[always]].
- «انعطف يسارًا» = [[turn left]]، لا [[enter left]]. و «استدر وارجع» = [[turn around]].
- «اعبر الشارع» = [[walk across the road]] أو [[cross the road]].
- «مقابل» = [[opposite]] وحدها، دون [[to]] ولا [[of]]: [[opposite the bank]].
- «أمام» قد تخدعك: [[in front of the bank]] = أمام باب البنك، على الرصيف نفسه. [[opposite the bank]] = في الجهة الأخرى من الشارع.
- في بريطانيا تسير السيارات **على اليسار**. وأنت تعبر الشارع، تأتي السيارة الأولى من يمينك. ولهذا يُكتب على الأسفلت [[LOOK RIGHT]].

## النطق

- **[[excuse me]]** /ɪkˈskjuːz miː/ «إكسكيوز مي»: بالزاي في الآخر، لا بالسين.
- **[[right]]** /raɪt/ «رايت»: الـ [[gh]] لا تُنطق. و **[[straight]]** /streɪt/ «ستريت»: الأمر نفسه.
- **[[through]]** /θruː/ «ثرو» بالثاء. إذا قلتها «ترو» فستُسمع [[true]]، وإذا قلتها «سرو» فلن يفهمها أحد.
- **[[road]]** /rəʊd/ «رَوْد»، وانطق الـ [[d]] في الآخر. و **[[left]]** /left/: الـ [[f]] والـ [[t]] تُنطقان كلتاهما.
- **[[station]]** /ˈsteɪʃən/ «ستيشَن»، لا «إستيشن»: لا تضف «إ» في البداية. والأمر نفسه في [[straight]] و [[street]].
- **[[across]]** /əˈkrɒs/ والضغط في آخرها: «أَكْروس».

## قلها بصوتك

~~~speak
Excuse me, where's the station, please? || من فضلك، أين المحطة؟
Is there a bank near here? || هل يوجد بنك قريب من هنا؟
Turn left at the traffic lights. || انعطف يسارًا عند إشارة المرور.
It's on the right, opposite the hotel. || إنه على اليمين، مقابل الفندق.
Go straight on and walk through the park. || امشِ إلى الأمام مباشرة، واعبر الحديقة من وسطها.
~~~

## إملاء

~~~dictate
How do I get to the station?
f: Take the second road on the left.
The cafe is opposite the bank.
f: Walk across the road here.
Follow this road to the traffic lights.
~~~

## استمع وأجب

~~~hear
f: Go straight on, and take the first left. The bank is on the right. || امشِ إلى الأمام مباشرة، وادخل أول شارع على اليسار. البنك على اليمين.
? Where do you turn? || إلى أين تنعطف؟
- left * || يسارًا
- right || يمينًا
- at the bank || عند البنك

m: The cafe isn't next to the hotel. It's opposite the hotel. || المقهى ليس بجانب الفندق. إنه مقابل الفندق.
? Where is the cafe? || أين المقهى؟
- next to the hotel || بجانب الفندق
- across the road from the hotel * || في الجهة الأخرى من الشارع
- in the hotel || داخل الفندق

f: Excuse me, is this the way to the museum? || من فضلك، هل هذا هو الطريق إلى المتحف؟
? Choose the answer. || اختر الجواب.
- Yes. Go straight on. * || نعم. امشِ إلى الأمام مباشرة.
- Yes, I like museums. || نعم، أحب المتاحف.
- It opens at ten. || يفتح في العاشرة.
~~~

## من الحياة الحقيقية

~~~yt SHXPpsIJTb0 Asking for and giving directions: Easy English Conversations (BBC Learning English)
- **قبل التشغيل:** اكتب ٣ أسئلة تسأل بها عن مكان.
- **أثناء المشاهدة:** كلما سمعت [[left]] أو [[right]] أو [[straight]]، حرّك يدك في ذلك الاتجاه.
- **بعد المشاهدة:** صِف لنفسك الطريق من باب بيتك إلى أقرب متجر في ٤ جمل.
~~~

~~~yt xWa10o_FEW4 Prepositions of movement: Prepositions with Georgie (BBC Learning English)
- **قبل التشغيل:** قل الفرق بين [[across]] و [[through]].
- **أثناء المشاهدة:** اكتب كل حرف جر للحركة تسمعه. الفيديو أقل من دقيقتين، فشغّله مرتين.
- **بعد المشاهدة:** اكتب جملة عن مدينتك بكل حرف كتبته.
~~~`,
          deep: {
            why: R`الخريطة في الهاتف تخبرك بالطريق، لكنها لا تخبرك بأن المدخل في الخلف، ولا بأن الجسر مغلق. والإرشادات تأتي في الامتحان أيضًا: في دليل Pearson، ‏Section 5 فيه نصوص إرشادات تُربط بخريطة أو رسم.`,
            how: R`وأنت تستمع، كوّن سلسلة: **فعل + علامة**، **فعل + علامة**. [[straight on, lights]] ← [[left, bridge]] ← [[right, bank]]. ثلاث حلقات فقط. وعندما تصف الطريق لغيرك، استخدم السلسلة نفسها: كل خطوة جملة، وفي كل جملة علامة يراها بعينه، لا «بعد مئتي متر».`,
            when: R`[[Where's the …?]] عندما تكون قريبًا وتريد إشارة فقط. [[How do I get to …?]] عندما تكون بعيدًا وتريد خطوات. و [[Is this the way to …?]] عندما تكون في الطريق وتشكّ.`,
            mistakes: R`- [[Where the station?]]: ينقصها [[is]]: [[Where's the station?]]
- [[Turn to left]] أو [[Turn on the left]]: [[Turn left]].
- [[It's in the right]]: [[It's on the right]].
- [[opposite of the bank]]: [[opposite the bank]].
- [[Go to straight]]: [[Go straight on]].
- [[I go to home]]: [[I go home]].
- [[traffic light]] بالمفرد: الإشارة اسمها [[traffic lights]] بالجمع.
- أن تسأل [[Where is a bank?]]: عن أي بنك قل [[Is there a bank near here?]]`
          },
          try: R`وأنت تمشي اليوم، صِف طريقك لنفسك بالإنجليزية في أثناء المشي: [[I walk down my street. I turn right. I go past the school.]] من البيت إلى أول متجر.`,
          practice: [
            { lvl: 'سريع', t: R`**Complete the sentences. (أكمل الجمل)** استخدم كل كلمة مرة واحدة: [[into / out of / across / through / over / up]] (١) [[We walk … the bridge.]] (٢) [[Don't run … the road!]] (٣) [[She goes … the shop and buys some bread.]] (٤) [[The cat comes … the box.]] (٥) [[Go … the stairs to the second floor.]] (٦) [[The road goes … the village.]]`,
              done: R`٦ حروف، وكل حرف استُخدم مرة واحدة`,
              sol: R`~~~en
We walk over the bridge. || (١) نعبر من فوق الجسر. (over: من فوق)
Don't run across the road! || (٢) لا تركض وأنت تعبر الشارع! (سطح من جهة إلى أخرى)
She goes into the shop and buys some bread. || (٣) تدخل المتجر وتشتري بعض الخبز. (إلى الداخل)
The cat comes out of the box. || (٤) تخرج القطة من الصندوق. (عكس into)
Go up the stairs to the second floor. || (٥) اصعد الدرج إلى الطابق الثاني. (إلى أعلى)
The road goes through the village. || (٦) يمرّ الطريق وسط القرية. (بيوت على الجانبين)
~~~

**لماذا (١) و (٢) بهذا الترتيب؟** [[across the bridge]] صحيحة في الإنجليزية أيضًا، لكن الكلمات ستّ والجمل ستّ، وكل كلمة مرة واحدة. فالأوضح: [[across]] للشارع (من رصيف إلى رصيف)، و [[over]] للجسر (من فوق الماء).` },
            { lvl: 'سريع', t: R`**Put the words in order. (رتّب الكلمات)** (١) [[left / at / turn / the bank]] (٢) [[the station / is / where / excuse me / ? ]] (٣) [[on / is / right / the cinema / the]] (٤) [[a / there / near / is / hotel / here / ?]] (٥) [[second / the / take / right]]`,
              done: R`٥ جمل، وفي السؤالين يأتي الفعل قبل المكان`,
              sol: R`~~~en
Turn left at the bank. || (١) انعطف يسارًا عند البنك.
Excuse me, where is the station? || (٢) من فضلك، أين المحطة؟
The cinema is on the right. || (٣) السينما على اليمين.
Is there a hotel near here? || (٤) هل يوجد فندق قريب من هنا؟
Take the second right. || (٥) ادخل الشارع الثاني على اليمين.
~~~

**ترتيب آخر مقبول في (١):** [[At the bank, turn left.]] كلاهما صحيح، والأول أشهر في الكلام. وفي (٢) يمكن أن تأتي [[Excuse me]] في الآخر أيضًا، لكنها في البداية أفضل لتلفت انتباهه.` },
            { lvl: 'تطبيق', t: R`**Look at the map and answer. (انظر إلى الخريطة وأجب)** استخدم خريطة القاعدة ٥، وابدأ من المحطة. أين تصل؟ (١) [[Go straight on, and turn right at the traffic lights. It's at the end of the road.]] (٢) [[Turn left at Queen Street. It's at the end of the road.]] (٣) [[Go past Queen Street. It's on the left, opposite the library.]] (٤) [[Go straight on, past the traffic lights. It's on the right, opposite the museum.]]`,
              done: R`٤ أماكن، ووصلت دون أن تعيد قراءة الجملة أكثر من مرتين`,
              sol: R`| | المكان | كيف |
|---|---|---|
| (١) | [[the pool]] المسبح | الإشارة عند تقاطع [[Green Street]]، وفي آخره على اليمين [[pool]] |
| (٢) | [[the cinema]] السينما | أول تقاطع، وفي آخره على يسارك [[cinema]] |
| (٣) | [[the school]] المدرسة | بعد التقاطع الأول مباشرة، والمكتبة مقابلها |
| (٤) | [[the hotel]] الفندق | بعد الإشارة، والمتحف مقابله |

**إذا كان جوابك في (٣) [[chemist]]:** الصيدلية على اليسار فعلًا، لكنها **قبل** [[Queen Street]]، والجملة قالت [[Go past]]: تجاوز الشارع أولًا.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[Where the bus station?]] (٢) [[Turn on the left at the bank.]] (٣) [[The hotel is opposite of the park.]] (٤) [[I go in the station every morning.]] وهو يقصد «أذهب إلى» (٥) [[Walk across the park.]] والحديقة مليئة بالأشجار من كل جهة`,
              done: R`٥ تصحيحات، وتعرف لماذا تحتاج (٥) إلى حرف آخر`,
              sol: R`~~~en
Where's the bus station? || (١) أين محطة الحافلات؟ (ينقصها is)
Turn left at the bank. || (٢) انعطف يسارًا عند البنك. (turn + left مباشرة)
The hotel is opposite the park. || (٣) الفندق مقابل الحديقة. (دون of)
I go to the station every morning. || (٤) أذهب إلى المحطة كل صباح. (الحركة = to)
Walk through the park. || (٥) امشِ عبر الحديقة من وسطها. (تحيط بك من كل جهة)
~~~

(٥) ليست خطأً نحويًا: [[across the park]] تُقال إذا كانت الحديقة مفتوحة وتقطعها من طرف إلى طرف.` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** أرسلت إليك صديقتك الطريق. اقرأ وأجب دون أن تترجم كل كلمة.`,
              done: R`٤ إجابات صحيحة`,
              sol: R`~~~read How to get to my flat
Hi Salma! Come out of the station and turn right. || مرحبًا يا سلمى! اخرجي من المحطة وانعطفي يمينًا.
Walk down King Road for five minutes. || امشي في كينغ رود خمس دقائق.
Go past the supermarket, but don't go past the church! || تجاوزي السوبرماركت، لكن لا تتجاوزي الكنيسة!
Turn left before the church, into a small street with trees. || انعطفي يسارًا قبل الكنيسة، إلى شارع صغير فيه أشجار.
My flat is number 9. It's above a bakery. || شقتي رقم ٩. إنها فوق مخبز.
? What does Salma do first? || ماذا تفعل سلمى أولًا؟
- She turns right. * || تنعطف يمينًا.
- She turns left. || تنعطف يسارًا.
- She goes into the supermarket. || تدخل السوبرماركت.
? Salma is still in King Road, and the church is behind her. Is she going the right way? || سلمى ما زالت في كينغ رود، والكنيسة خلفها. هل تسير في الطريق الصحيح؟
- Yes, she is. || نعم.
- No, she isn't. * || لا.
? Where are the trees? || أين الأشجار؟
- in King Road || في كينغ رود
- in the small street * || في الشارع الصغير
? What is under the flat? || ماذا يوجد تحت الشقة؟
- a bakery * || مخبز
- a church || كنيسة
- a supermarket || سوبرماركت
~~~

**السؤال الثاني هو الفخ:** إذا كانت الكنيسة خلفها، فقد تجاوزتها، والرسالة قالت [[don't go past the church]]. يجب أن ترجع. العلامات التي تعني «إذا رأيتها فقد تجاوزت المكان» أهم من التي توصلك.` },
            { lvl: 'تحدي', t: R`**Describe the way. (صِف الطريق)** صِف ٣ طرق من خريطة القاعدة ٥، كل طريق في جملتين أو ثلاث: (١) من المحطة إلى المتحف (٢) من المستشفى إلى السينما (٣) من الحديقة إلى الصيدلية. ثم سجّلها، وأسمِع التسجيل لشخص معه الخريطة: هل يصل؟`,
              done: R`٣ طرق، وفي كل طريق علامة واحدة على الأقل، ومن استمع إليك وصل`,
              sol: R`**نموذج:**

~~~en (١) من المحطة إلى المتحف
Go straight on, past the school and the bank. || امشِ إلى الأمام مباشرة، وتجاوز المدرسة والبنك.
Go through the traffic lights. || تجاوز إشارة المرور.
The museum is on the left, opposite the hotel. || المتحف على اليسار، مقابل الفندق.
~~~

~~~en (٢) من المستشفى إلى السينما
Go straight on down Queen Street. || امشِ إلى الأمام مباشرة في شارع كوين.
Walk across King Street. || اعبر شارع كينغ.
The cinema is at the end of the road. || السينما في نهاية الشارع.
~~~

~~~en (٣) من الحديقة إلى الصيدلية
Go down King Street to the traffic lights. || امشِ في شارع كينغ حتى إشارة المرور.
Go straight on, and walk across Queen Street. || تابع إلى الأمام مباشرة، واعبر شارع كوين.
The chemist is on your right, opposite the supermarket. || الصيدلية على يمينك، مقابل السوبرماركت.
~~~

**الفخ في (٣):** كانت الصيدلية على **اليسار** وأنت قادم من المحطة. ومن الجهة الأخرى أصبحت على **اليمين**. إذا كتبت [[left]]، فأدِر الورقة وانظر.

| قيّم نفسك | ✓ |
|---|---|
| الأفعال في بداية الجمل: [[go, walk, turn]] | |
| [[on the left]] للمكان، و [[turn left]] للحركة | |
| علامة تُرى في كل طريق | |
| [[opposite]] دون [[of]] | |` },
          ],
          ref: [
            { t: "Cambridge Grammar: Across, over or through?", url: "https://dictionary.cambridge.org/grammar/british-grammar/across" },
            { t: "Cambridge Grammar: In, into", url: "https://dictionary.cambridge.org/grammar/british-grammar/into" },
            { t: "Functions and Notions A1 (Breakthrough): Travel، traffic and directions", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          ]
        },
        {
          cmd: "I go to work by bus",
          title: "المواصلات، وكم المسافة",
          pre: ["ena1/Excuse me, where's the station?", "ena1/I get up at seven", "ena1/This one is cheaper"],
          desc: R`تقول كيف تذهب: [[I go to work by bus. I walk to school.]] وتسأل وتجيب عن المسافة والوقت: [[How far is it? / It's two kilometres. / How long does it take? / It takes ten minutes.]] وتقارن بين وسيلتين وتختار.`,
          teach: R`## الموقف

زميلك الجديد يسألك: كيف تأتي إلى العمل؟ وبعد يومين ستذهبان معًا إلى المطار، وتحسبان: سيارة أجرة أم قطار أم حافلة؟

## استمع: كيف تأتي إلى العمل؟

~~~en Tom=m Layla=f
Tom: How do you get to work, Layla? || كيف تأتين إلى العمل يا ليلى؟
Layla: I go by bus. And you? || آتي بالحافلة. وأنت؟
Tom: I usually cycle, but today I'm on foot. My bike is broken. || عادةً آتي بالدرّاجة، لكنني اليوم آتي مشيًا. درّاجتي معطّلة.
Layla: How far is it? || كم المسافة؟
Tom: It's about two kilometres. It takes twenty-five minutes. || نحو كيلومترين. ويستغرق الطريق خمسًا وعشرين دقيقة.
Layla: I can't walk to work. It's fifteen kilometres from my house. || لا أستطيع أن أمشي إلى العمل. إنه على بعد خمسة عشر كيلومترًا من بيتي.
Tom: And how long does it take by bus? || وكم تستغرق الرحلة بالحافلة؟
Layla: Forty minutes, because of the traffic. || أربعين دقيقة، بسبب الازدحام.
~~~

## استمع: بماذا نذهب إلى المطار؟

~~~en Ben=m Nour=f
Ben: Our plane is at nine. How do we get to the airport? || طائرتنا في التاسعة. كيف نذهب إلى المطار؟
Nour: By taxi? || بسيارة أجرة؟
Ben: A taxi is fifty pounds! The train is cheaper. || سيارة الأجرة بخمسين جنيهًا! القطار أرخص.
Nour: Is it fast? || هل هو سريع؟
Ben: Yes, it's faster than a taxi. It takes half an hour. || نعم، أسرع من سيارة الأجرة. يستغرق نصف ساعة.
Nour: And the bus? || والحافلة؟
Ben: The bus is the cheapest, but it takes an hour and a half. || الحافلة هي الأرخص، لكنها تستغرق ساعة ونصفًا.
Nour: The train is best, then. || إذن القطار هو الأفضل.
~~~

~~~order Put the words in order. (رتّب الكلمات)
Our / plane / is / at / nine. || طائرتنا في التاسعة.
It / takes / half / an / hour. || يستغرق نصف ساعة.
The / bus / is / the / cheapest. || الحافلة هي الأرخص.
~~~

## الكلمات

~~~words ماذا تركب
a bus, buses | حافلة | The bus is full today. | الحافلة ممتلئة اليوم.
a train, trains | قطار | My train is at eight. | قطاري في الثامنة.
a car, cars | سيارة | My father has an old car. | لدى أبي سيارة قديمة.
a taxi, taxis | سيارة أجرة | Let's take a taxi. | هيا نأخذ سيارة أجرة.
a plane, planes | طائرة | The plane leaves at midnight. | تُقلع الطائرة في منتصف الليل.
a bike, bikes | درّاجة | This bike is too small for me. | هذه الدرّاجة صغيرة أكثر من اللازم بالنسبة إليّ.
a bicycle, bicycles | درّاجة (الكلمة الرسمية) | No bicycles, please. | ممنوع دخول الدرّاجات من فضلكم.
a boat, boats | قارب، مركب | There are boats on the Nile. | توجد قوارب في النيل.
~~~

~~~words كيف تتحرك
by | بـ (وسيلة) | We go to school by bus. | نذهب إلى المدرسة بالحافلة.
walk | يمشي | I walk to work every day. | أمشي إلى العمل كل يوم.
cycle | يركب الدرّاجة (ذاهبًا بها) | She cycles to school. | تذهب إلى المدرسة بالدرّاجة.
ride | يركب (درّاجة أو درّاجة نارية أو حصانًا) | Can you ride a bike? | هل تعرف كيف تركب الدرّاجة؟
a driver, drivers | سائق | The taxi driver is very friendly. | سائق سيارة الأجرة ودود جدًا.
~~~

~~~words الطريق والمسافة
traffic | المرور، ازدحام السيارات | There's a lot of traffic today. | يوجد ازدحام مروري كبير اليوم.
a motorway, motorways | طريق سريع | Take the motorway to Leeds. | خذ الطريق السريع إلى ليدز.
fast | سريع، وبسرعة | This train is very fast. | هذا القطار سريع جدًا.
a metre, metres | متر | The shop is fifty metres from here. | المتجر على بعد خمسين مترًا من هنا.
a kilometre, kilometres | كيلومتر | It's ten kilometres to the city. | المسافة إلى المدينة عشرة كيلومترات.
a mile, miles | ميل (١.٦ كيلومتر) | The beach is two miles away. | الشاطئ على بعد ميلين.
~~~

تعلّمت [[a ship]] في درس الأصوات: سفينة كبيرة تعبر البحر. و [[a boat]] أصغر منها.

## القاعدة ١: by + الوسيلة، دون the ولا my

~~~en
I go to work by car. || أذهب إلى العمل بالسيارة.
They go to London by train. || يذهبون إلى لندن بالقطار.
She goes to school on foot. || تذهب إلى المدرسة مشيًا.
~~~

| | |
|---|---|
| صحيح | [[by bus, by train, by car, by taxi, by plane, by boat, by bike]] |
| خطأ | [[by the bus]]، [[by my car]]، [[by a taxi]] |
| الاستثناء الوحيد | [[on foot]] = مشيًا على القدمين، لا [[by foot]] |

[[by]] هنا تصف **الطريقة**، لا حافلة بعينها. ولهذا لا تأتي معها [[the]]. وإذا أردت أن تقول «بسيارتي» أو «في حافلة الثامنة»، فاترك [[by]] وانتقل إلى القاعدة ٢.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My brother goes to university ___ train. || يذهب أخي إلى الجامعة ___ القطار.
- by *
- with
- in
> الوسيلة بـ [[by]] ودون [[the]]: [[by train]].
? We go to the beach ___. || نذهب إلى الشاطئ ___.
- on foot *
- by foot
- by the foot
> الاستثناء الوحيد: [[on foot]].
? I go to work ___. || أذهب إلى العمل ___.
- by car *
- by the car
- by my car
> بعد [[by]] لا [[the]] ولا [[my]].
~~~

## القاعدة ٢: on the bus، ولكن in the car

| داخل ماذا | الحرف | تركب | تنزل |
|---|---|---|---|
| وسيلة تقف وتمشي داخلها: حافلة، قطار، طائرة، سفينة كبيرة | [[on]] | [[get on]] | [[get off]] |
| وسيلة تبقى جالسًا فيها: سيارة، سيارة أجرة | [[in]] | [[get in]] | [[get out of]] |
| وسيلة تركب فوقها: درّاجة | [[on]] | [[get on]] | [[get off]] |

~~~en
I'm on the bus. || أنا في الحافلة.
She's in a taxi. || هي في سيارة أجرة.
Get off the bus at the museum. || انزل من الحافلة عند المتحف.
I go to work in my car. || أذهب إلى العمل بسيارتي.
~~~

**الاختبار:** هل تستطيع أن تقف وتمشي داخلها؟ إذن [[on]]. لا؟ إذن [[in]]. وفي العربية تُستعمل «في» أو «راكب» للجميع، فهذه تحتاج إلى حفظ.

~~~fill Complete the sentences. (أكمل الجمل)
Get [off] the train at York. || انزل من القطار في يورك.
We're [in] a taxi now. || نحن في سيارة أجرة الآن.
I read a book [on] the train. || أقرأ كتابًا في القطار.
Get [out of] the car here, please. || انزل من السيارة هنا من فضلك.
~~~

## القاعدة ٣: الفعل مع كل وسيلة

| الفعل | مع | المعنى |
|---|---|---|
| [[drive]] | [[a car, a bus]] | **أنت** السائق |
| [[ride]] | [[a bike, a horse]] | تركب فوقها وتتحكم فيها |
| [[take]] | [[the bus, a taxi, the train]] | راكب (زبون) |
| [[walk]] و [[cycle]] | دون كلمة بعدهما | مشيًا، بالدرّاجة |

في العربية يُقال «أركب» لكل شيء. إذا قلت [[I drive the bus to work]]، فأنت بذلك **السائق**. قل [[I take the bus to work]].

وهاتان الجملتان معناهما واحد، والثانية أكثر شيوعًا في الكلام:

~~~en
I go to work by bus. || أذهب إلى العمل بالحافلة.
I take the bus to work. || آخذ الحافلة إلى العمل.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I don't drive. I ___ the bus to work. || لا أقود السيارة. ___ الحافلة إلى العمل.
- take *
- drive
- go
> الراكب يقول [[take]]. أما [[drive the bus]] فللسائق.
? Can you ___ a horse? || هل تعرف كيف ___ الحصان؟
- ride *
- drive
- cycle
> تركب فوقه وتتحكم فيه: [[ride]].
? My father is a taxi driver. He ___ a taxi. || أبي سائق سيارة أجرة. ___ سيارة أجرة.
- drives *
- rides
- takes
> هو السائق: [[drives]]. و [[takes a taxi]] للراكب.
~~~

## القاعدة ٤: How تسأل عن الطريقة

~~~en
How do you get to school? || كيف تذهب إلى المدرسة؟
How do I open this door? || كيف أفتح هذا الباب؟
Like this. Push it, then turn the key. || هكذا. ادفعه، ثم أدِر المفتاح.
~~~

[[Like this]] = هكذا، بهذه الطريقة، وأنت تُري بيدك. وهو أسهل جواب عن سؤال [[How]].

~~~order Put the words in order. (رتّب الكلمات)
How / does / she / get / to / work? || كيف تذهب إلى العمل؟
How / do / I / open / this / window? || كيف أفتح هذه النافذة؟
~~~

## القاعدة ٥: How far و How long

| تسأل عن | السؤال | الجواب |
|---|---|---|
| المسافة | [[How far is it?]] | [[It's two kilometres.]] |
| الوقت | [[How long does it take?]] | [[It takes ten minutes.]] |

~~~en
How far is the station from here? || كم تبعد المحطة عن هنا؟
It's five hundred metres from here. || على بعد خمسمئة متر من هنا.
How long does it take by car? || كم تستغرق الرحلة بالسيارة؟
It takes an hour and a half. || تستغرق ساعة ونصفًا.
~~~

- [[It takes]] بـ [[s]]، والسؤال بـ [[does]] ودون [[s]]: [[does it take]]. القاعدة نفسها في [[she starts work]].
- المسافة بـ [[It's]]، والوقت بـ [[It takes]]. [[It's take ten minutes]] خطأ.
- إذا أردت أن تقول لمن: [[It takes me ten minutes]] = تستغرق مني عشر دقائق.
- ويمكن أن تقيس المسافة بالوقت كما في العربية: [[It's ten minutes on foot.]] أو [[It's a ten-minute walk]] (دون [[s]] هنا).

~~~fill Complete the sentences. (أكمل الجمل)
How [far] is the beach from here? || كم يبعد الشاطئ عن هنا؟
How long [does] it take by bus? || كم تستغرق الرحلة بالحافلة؟
It (take) [takes] ten minutes on foot. || تستغرق عشر دقائق مشيًا.
[It's/It is] three kilometres from my house. || المسافة ثلاثة كيلومترات من بيتي.
~~~

## القاعدة ٦: الميل والكيلومتر وبقية المقاييس

| تقيس | الوحدة | مثال |
|---|---|---|
| المسافة | [[a metre, a kilometre, a mile]] | [[It's three miles to the beach.]] |
| الوزن | [[a gram, a kilo]] | [[My bag is twenty kilos.]] |
| السوائل | [[a litre]] | [[The car needs forty litres of petrol.]] |
| الحرارة | [[a degree]] | [[It's thirty degrees today.]] |
| السرعة | [[kilometres an hour]] | [[a hundred kilometres an hour]] |

**فخ اللافتات في بريطانيا:** المسافات والسرعات على الطرق بـ **الميل**، لا بالكيلومتر. الميل نحو ١.٦ كيلومتر.

| اللافتة | المعنى |
|---|---|
| [[London 50]] | ٥٠ ميلًا = ٨٠ كيلومترًا |
| [[30]] في دائرة حمراء | أقصى سرعة ٣٠ ميلًا في الساعة = نحو ٤٨ كيلومترًا |
| [[1/2 m]] | نصف ميل، لا نصف متر |

~~~en
This train goes at two hundred kilometres an hour. || يسير هذا القطار بسرعة مئتي كيلومتر في الساعة.
My car isn't very fast. || سيارتي ليست سريعة جدًا.
Don't drive too fast! || لا تقُد بسرعة زائدة!
~~~

[[fast]] صفة وظرف بالشكل نفسه: [[a fast car]] و [[He drives fast]]. لا توجد [[fastly]]. وعكسها [[slow]]، والظرف منها [[slowly]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My suitcase is twenty ___. || حقيبتي عشرون ___.
- kilos *
- litres
- degrees
> الوزن بـ [[kilos]].
? It's thirty-five ___ in Cairo today. || الحرارة في القاهرة اليوم خمس وثلاثون ___.
- degrees *
- kilos
- metres
> الحرارة بـ [[degrees]].
? The bus goes at sixty kilometres ___. || تسير الحافلة بسرعة ستين كيلومترًا ___.
- an hour *
- a hour
- in hour
> [[hour]] تبدأ بصوت متحرك (الـ [[h]] لا تُنطق)، فتقول [[an hour]].
? She's a very ___ driver. || هي سائقة سريعة جدًا.
- fast *
- fastly
- faster
> [[fast]] بالشكل نفسه صفةً وظرفًا، ولا توجد [[fastly]]. و [[faster]] تحتاج إلى مقارنة بـ [[than]].
~~~

## القاعدة ٧: by و with و without و about و because of

خمسة حروف ستجدها في أي كلام عن الطريق:

| الحرف | المعنى | مثال |
|---|---|---|
| [[by]] | بـ (وسيلة) | [[by train]] |
| [[with]] | مع، بـ | [[I go with my sister.]] |
| [[without]] | دون، بلا | [[I go without my brother.]] |
| [[about]] | نحو، تقريبًا، أو عن | [[about ten minutes]] / [[a film about trains]] |
| [[because of]] | بسبب | [[because of the traffic]] |

~~~en
I'm late because of the traffic. || تأخرت بسبب الازدحام.
I'm late because there's a lot of traffic. || تأخرت لأن هناك ازدحامًا كبيرًا.
~~~

**[[because]]** تأتي بعدها **جملة** فيها فاعل وفعل. **[[because of]]** يأتي بعدها **اسم** فقط. [[because the traffic]] ناقصة: أضف [[of]].

~~~fill Complete the sentences. (أكمل الجمل)
The bus is slow because [of] the traffic. || الحافلة بطيئة بسبب الازدحام.
I go to the cinema [with] my friends. || أذهب إلى السينما مع أصدقائي.
She drinks her coffee [without] sugar. || تشرب قهوتها دون سكر.
It takes [about/around] twenty minutes. || تستغرق نحو عشرين دقيقة.
~~~

## القاعدة ٨: مواصلات عامة ومواصلات خاصة

| [[Public transport]] عامة | [[Private transport]] خاصة |
|---|---|
| [[bus, train, taxi, plane, ship]] | [[car, bike, motorbike]] |
| [[take, get on, get off]] | [[drive, ride, park]] |
| [[a ticket, a driver]] | [[a driving licence, petrol, a garage]] |

مترو الأنفاق في لندن اسمه [[the Underground]]، والناس يقولون [[the Tube]]. وفي أمريكا [[the subway]]. والوقود بالبريطانية [[petrol]]، وبالأمريكية [[gas]].

~~~en
Do you drive to work? || هل تذهب إلى العمل بسيارتك؟
No, I use public transport. || لا، أستخدم المواصلات العامة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In London, people take the ___ under the city. || في لندن يركب الناس ___ تحت المدينة.
- Tube *
- motorway
- garage
> مترو لندن: [[the Tube]] أو [[the Underground]].
? A bus is public transport. A car is ___ transport. || الحافلة من المواصلات العامة. والسيارة من المواصلات ___.
- private *
- public
> السيارة لك وحدك: [[private]].
? In Britain, my car needs forty litres of ___. || في بريطانيا، تحتاج سيارتي إلى أربعين لترًا من ___.
- petrol *
- gas
- traffic
> [[petrol]] بالبريطانية، و [[gas]] بالأمريكية.
~~~

## مقارنة بالعربية

- «الطريق **مزدحم**» (بالسيارات) = [[There's a lot of traffic]]. و «المتجر **مزدحم**» (بالناس) = [[The shop is very busy]]. كلمة واحدة بالعربية، وتعبيران بالإنجليزية. و [[traffic]] لا تُعدّ: لا تقل [[a traffic]] ولا [[traffics]].
- «كم تستغرق؟» للوقت، و «كم تبعد؟» للمسافة: [[How long]] و [[How far]]. [[How many time]] خطأ.
- «مشيًا على قدميّ» = [[on foot]]، و [[foot]] مفردة دائمًا هنا.
- «سائق حافلة» = [[a bus driver]]: بالعكس، الحافلة أولًا.
- في العامية المصرية تُسمّى الدرّاجة «عجلة»، لكن «العجلة» في الفصحى هي [[a wheel]] (عجلة السيارة مثلًا)، لا [[a bike]].

## النطق

- **[[walk]]** /wɔːk/ و **[[work]]** /wɜːk/: أهم زوج في الدرس. في [[walk]] شفتاك مستديرتان «ووك»، والـ [[l]] لا تُنطق. وفي [[work]] فمك منبسط «وِهْك». جملة [[I walk to work]] فيها الكلمتان، فكرّرها عشر مرات.
- **[[bus]]** /bʌs/ «بَس» بحركة قصيرة، لا «باص».
- **[[bicycle]]** /ˈbaɪsɪkəl/ «بايسِكَل»، و **[[cycle]]** /ˈsaɪkəl/ «سايكَل». الحروف نفسها، وصوت الـ [[y]] مختلف.
- **[[plane]]** /pleɪn/ بـ p مع نفخة: إذا قلت «بلين» بالباء فلن تُفهم من أول مرة.
- **[[kilometre]]** لها نطقان في بريطانيا: /ˈkɪləmiːtə/ و /kɪˈlɒmɪtə/. وكلاهما صحيح.
- **[[car]]** /kɑː/ دون راء. و [[by]] تُنطق مثل [[buy]] و [[bye]].

## قلها بصوتك

~~~speak
I go to work by bus. || أذهب إلى العمل بالحافلة.
How far is it from here? || كم يبعد عن هنا؟
It takes about twenty minutes. || يستغرق نحو عشرين دقيقة.
I walk to work every day. || أمشي إلى العمل كل يوم.
There's a lot of traffic today. || يوجد ازدحام كبير اليوم.
~~~

## إملاء

~~~dictate
My sister goes to school by bike.
f: How long does it take by train?
The airport is twenty miles from here.
f: I'm late because of the traffic.
The bus driver is very friendly.
~~~

## استمع وأجب

~~~hear
m: I have a car, but I usually take the train, because the car is slower. || عندي سيارة، لكنني عادةً آخذ القطار، لأن السيارة أبطأ.
? How does he usually travel? || كيف يسافر عادةً؟
- by car || بالسيارة
- by train * || بالقطار
- on foot || مشيًا

f: It's three kilometres. It takes ten minutes by bike and forty minutes on foot. || المسافة ثلاثة كيلومترات. تستغرق عشر دقائق بالدرّاجة وأربعين دقيقة مشيًا.
? How long does it take by bike? || كم تستغرق بالدرّاجة؟
- 3 minutes || ٣ دقائق
- 10 minutes * || ١٠ دقائق
- 40 minutes || ٤٠ دقيقة

m: How far is the hotel from the beach? || كم يبعد الفندق عن الشاطئ؟
? Choose the answer. || اختر الجواب.
- It's two hundred metres. * || مئتا متر.
- It's two hundred pounds. || مئتا جنيه.
- By taxi. || بسيارة أجرة.
~~~

## من الحياة الحقيقية

~~~yt Fxi4uYmCrPo Talking about public transport: Real Easy English (BBC Learning English)
- **قبل التشغيل:** قل أيّ المواصلات تستخدم، وكم مرة، في ٣ جمل.
- **أثناء المشاهدة:** اكتب كل وسيلة تسمعها، وضع علامة على التي جاءت معها [[by]].
- **بعد المشاهدة:** اختر وسيلة وقل شيئًا جيدًا فيها وشيئًا سيئًا، بـ [[but]].
~~~

~~~yt M-OuhgiAXcU Prepositions for transport: Prepositions with Georgie (BBC Learning English)
- **قبل التشغيل:** أكمل بسرعة: [[… foot]]، [[… a taxi]]، [[… the train]].
- **أثناء المشاهدة:** اصنع عمودين: [[on]] و [[in]]، وضع كل وسيلة في مكانها.
- **بعد المشاهدة:** قارن عموديك بجدول القاعدة ٢.
~~~`,
          deep: {
            why: R`«كيف تأتي؟» و «كم يستغرق؟» من أول ٥ أسئلة في أي مقابلة عمل أو تعارف. والمواصلات العامة واحد من ٥ مواقف مكتوبة في دليل Pearson لتمثيل الأدوار.`,
            how: R`جملة الطريق فيها ٤ خانات: **إلى أين + بماذا + كم المسافة + كم الوقت**. [[I go to work by bus. It's ten kilometres, and it takes half an hour.]] احفظ الأربع بترتيبها، وستجيب عن أي سؤال في الموضوع.`,
            when: R`[[by bus]] عندما تتكلم عن الطريقة عمومًا. [[on the bus]] عندما تكون داخلها أو تحكي شيئًا حدث فيها. و [[take the bus]] عندما تختار أو تنصح: [[Take the number 10 bus]].`,
            mistakes: R`- [[by the bus]] أو [[by my car]]: [[by bus]]، و [[in my car]].
- [[by foot]]: [[on foot]].
- [[I'm in the bus]]: [[I'm on the bus]].
- [[I ride the car]]: [[I drive]] إذا كنت السائق، و [[I go by car]] إذا كنت راكبًا.
- [[How long it takes?]]: [[How long does it take?]]
- [[It's take one hour]]: [[It takes an hour]].
- [[because the traffic]]: [[because of the traffic]].
- [[There are many traffics]]: [[There's a lot of traffic]].`
          },
          try: R`افتح خرائط غوغل وضع فيها بيتك وعملك أو كليتك. قل بصوت عالٍ المسافة والوقت بثلاث وسائل: [[It's nine kilometres. It takes twenty minutes by car, and an hour by bus.]]`,
          practice: [
            { lvl: 'سريع', t: R`**Complete with by, on or in. (أكمل بـ by أو on أو in)** (١) [[We go to Alexandria … train.]] (٢) [[She's … the bus now.]] (٣) [[He goes to school … foot.]] (٤) [[My bag is … the taxi!]] (٥) [[They travel … plane.]] (٦) [[I go to work … my car.]]`,
              done: R`٢ [[by]] و ٢ [[on]] و ٢ [[in]]`,
              sol: R`~~~en
We go to Alexandria by train. || (١) نذهب إلى الإسكندرية بالقطار. (طريقة)
She's on the bus now. || (٢) هي في الحافلة الآن. (تقف داخلها)
He goes to school on foot. || (٣) يذهب إلى المدرسة مشيًا. (الاستثناء)
My bag is in the taxi! || (٤) حقيبتي في سيارة الأجرة! (لا تقف داخلها)
They travel by plane. || (٥) يسافرون بالطائرة. (طريقة)
I go to work in my car. || (٦) أذهب إلى العمل بسيارتي. (my منعت by)
~~~` },
            { lvl: 'سريع', t: R`**Write the questions. (اكتب الأسئلة)** كل جواب يبدأ سؤاله بـ [[How]]: (١) [[It's five kilometres.]] (٢) [[It takes an hour.]] (٣) [[I come by bike.]] (٤) [[It's four pounds.]] (عن تذكرة) (٥) [[There are fifty people on the bus.]]`,
              done: R`٥ أسئلة بخمسة أشكال مختلفة لـ [[How]]`,
              sol: R`~~~en
How far is it? || (١) كم يبعد؟ (مسافة)
How long does it take? || (٢) كم يستغرق؟ (وقت)
How do you get here? || (٣) كيف تأتي إلى هنا؟ (طريقة)
How much is the ticket? || (٤) بكم التذكرة؟ (سعر)
How many people are there on the bus? || (٥) كم شخصًا في الحافلة؟ (عدد)
~~~

**ويصح أيضًا:** (٣) [[How do you come here?]]، و (٤) [[How much is it?]]، و (٥) [[How many people are on the bus?]]

[[How]] وحدها = كيف. والكلمة التي بعدها تغيّر المعنى كله. احفظ الخمسة معًا، فستجدها في كل امتحان.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[I go to work with bus.]] (٢) [[How long it takes by car?]] (٣) [[She's late because the traffic.]] (٤) [[My father drives to work by his car.]] (٥) [[It's take twenty minutes by foot.]]`,
              done: R`٥ جمل صحيحة، والأخيرة فيها تصحيحان`,
              sol: R`~~~en
I go to work by bus. || (١) أذهب إلى العمل بالحافلة. (الوسيلة بـ by، لا with)
How long does it take by car? || (٢) كم تستغرق الرحلة بالسيارة؟ (السؤال بـ does)
She's late because of the traffic. || (٣) تأخرت بسبب الازدحام. (قبل الاسم: because of)
My father drives to work in his car. || (٤) يذهب أبي إلى العمل بسيارته. (مع his: in)
It takes twenty minutes on foot. || (٥) تستغرق عشرين دقيقة مشيًا. (takes، و on foot)
~~~

في (٤) يصح أيضًا [[My father drives to work]] فقط: [[drives]] تكفي لتقول إنه بالسيارة.` },
            { lvl: 'تطبيق', t: R`**Look at the table and complete. (انظر إلى الجدول وأكمل)** المسافة من البيت إلى المكتب ١٢ كيلومترًا.

| | [[Time]] | [[Price]] |
|---|---|---|
| [[bus]] | 40 minutes | £2 |
| [[train]] | 15 minutes | £4 |
| [[taxi]] | 20 minutes | £18 |

(١) [[The office is … kilometres from my house.]] (٢) [[It takes … minutes by bus.]] (٣) [[The train is the …, and it's … than a taxi.]] (الفراغ الأول عن الوقت، والثاني عن السعر) (٤) [[The bus is the …, but it's very slow.]] (٥) [[I take the train, because I don't have a lot of … in the morning.]]`,
              done: R`٦ فراغات صحيحة، والأرقام من الجدول`,
              sol: R`~~~en
The office is twelve kilometres from my house. || (١) المكتب على بعد اثني عشر كيلومترًا من بيتي.
It takes forty minutes by bus. || (٢) تستغرق أربعين دقيقة بالحافلة.
The train is the fastest, and it's cheaper than a taxi. || (٣) القطار هو الأسرع، وهو أرخص من سيارة الأجرة.
The bus is the cheapest, but it's very slow. || (٤) الحافلة هي الأرخص، لكنها بطيئة جدًا.
I take the train, because I don't have a lot of time in the morning. || (٥) آخذ القطار، لأنه ليس لديّ وقت كثير في الصباح.
~~~

**لماذا:** (٣) القطار ١٥ دقيقة، وهو أقل وقت في الجدول، إذن [[the fastest]]. وسعره £4 وسيارة الأجرة £18، إذن [[cheaper]]. (٤) £2 أقل سعر: [[the cheapest]]. و [[fast]] مقطع واحد، فتقول [[faster]] و [[the fastest]]، لا [[more fast]]. راجع درس المقارنة.` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** ثلاثة أشخاص يحكون كيف يذهبون إلى العمل.`,
              done: R`٤ إجابات صحيحة`,
              sol: R`~~~read How do you get to work?
Maria: I work in a school. It's one kilometre from my flat, so I walk. || ماريا: أعمل في مدرسة. إنها على بعد كيلومتر من شقتي، لذلك أمشي.
David: I live in a village, and there are no buses. I drive to work. It takes an hour because of the traffic! || ديفيد: أسكن في قرية، ولا توجد حافلات. أذهب إلى العمل بسيارتي. تستغرق ساعة بسبب الازدحام!
Youssef: I cycle to the station, and then I take the train to London. I read on the train. || يوسف: أذهب إلى المحطة بالدرّاجة، ثم آخذ القطار إلى لندن. أقرأ في القطار.
? Who doesn't use a car, a bike or a train? || من لا يستخدم سيارة ولا درّاجة ولا قطارًا؟
- Maria * || ماريا
- David || ديفيد
- Youssef || يوسف
? Why does David drive? || لماذا يقود ديفيد السيارة؟
- He likes his car. || يحب سيارته.
- There are no buses in his village. * || لا توجد حافلات في قريته.
- It's fast. || لأنها سريعة.
? How many ways of travelling does Youssef use? || كم وسيلة يستخدم يوسف؟
- one || وسيلة واحدة
- two * || وسيلتان
- three || ثلاث وسائل
? Youssef drives to the station. || يذهب يوسف إلى المحطة بسيارته.
- True
- False *
~~~

**السؤال الثاني يوقع كثيرين في الخطأ:** [[It takes an hour]] تعني أنها ليست سريعة. والسبب الوحيد المكتوب هو [[there are no buses]].` },
            { lvl: 'تحدي', t: R`**Write about your way to work. (اكتب عن طريقك إلى العمل)** اكتب ٨ جمل عن طريقك إلى العمل أو الكلية أو السوق: كيف تذهب، وماذا تركب، والمسافة، والوقت، ومع من، والازدحام، ورأيك، ووسيلة بديلة ومقارنة بينهما. ثم سجّلها في دقيقة.`,
              done: R`٨ جمل، فيها [[by]] و [[It takes]] و [[about]] و [[because of]] ومقارنة`,
              sol: R`**نموذج:**

~~~en Salma=f
Salma: I go to university every day from Sunday to Thursday. || أذهب إلى الجامعة كل يوم من الأحد إلى الخميس.
Salma: It's about fourteen kilometres from my house. || إنها على بعد نحو أربعة عشر كيلومترًا من بيتي.
Salma: I walk to the station with my sister. It takes five minutes. || أمشي إلى المحطة مع أختي. يستغرق ذلك خمس دقائق.
Salma: Then I take the train, and she takes the bus. || ثم آخذ القطار، وهي تأخذ الحافلة.
Salma: The train is always full in the morning, but it's fast. || القطار ممتلئ دائمًا في الصباح، لكنه سريع.
Salma: It takes half an hour by train, and an hour by bus. || تستغرق نصف ساعة بالقطار، وساعة بالحافلة.
Salma: The bus is slower because of the traffic. || الحافلة أبطأ بسبب الازدحام.
Salma: I like the train, because I can read my English book! || أحب القطار، لأنني أستطيع أن أقرأ كتاب الإنجليزية!
~~~

| قيّم نفسك | ✓ |
|---|---|
| [[by train]] دون [[the]]، و [[take the train]] بها | |
| [[It takes]] بـ [[s]] للوقت، و [[It's]] للمسافة | |
| [[because of]] + اسم، و [[because]] + جملة | |
| مقارنة بـ [[er … than]] أو [[the … est]] | |
| [[walk]] و [[work]] تُسمعان مختلفتين في التسجيل | |` },
          ],
          ref: [
            { t: "Cambridge Grammar: By", url: "https://dictionary.cambridge.org/grammar/british-grammar/by" },
            { t: "Cambridge Grammar: At, on and in (place)", url: "https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-place" },
            { t: "Cambridge Grammar: Measurements", url: "https://dictionary.cambridge.org/grammar/british-grammar/measurements" },
            { t: "Functions and Notions A1 (Breakthrough): Travel، public and private transport", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          ]
        },
        {
          cmd: "A return ticket to York, please",
          title: "التذاكر والمواعيد والرصيف",
          pre: ["ena1/I go to work by bus", "ena1/What time is it?", "ena1/How much is it?"],
          desc: R`تشتري تذكرة ذهاب فقط أو ذهاب وعودة: [[A return ticket to York, please.]] وتسأل عن الموعد والرصيف وتغيير القطار، وتلتقط من مكبّر الصوت أن القطار تأخر: [[The train is ten minutes late.]] وتنقل هذا الكلام إلى شخص معك لا يعرف الإنجليزية.`,
          teach: R`## الموقف

شبّاك التذاكر في محطة كبيرة، وخلفك طابور. تريد أن تذهب إلى [[York]] وتعود يوم الأحد. وبعد ربع ساعة قال مكبّر الصوت شيئًا عن قطارك، فتحرّك كل من حولك إلا أنت.

## استمع: عند الشبّاك

~~~en Omar=m Clerk=f
Omar: Good morning. A return ticket to York, please. || صباح الخير. تذكرة ذهاب وعودة إلى يورك من فضلكِ.
Clerk: When do you want to come back? || متى تريد أن تعود؟
Omar: On Sunday evening. || مساء الأحد.
Clerk: That's forty-two pounds, please. || المبلغ اثنان وأربعون جنيهًا من فضلك.
Omar: Here you are. What time is the next train? || تفضّلي. متى القطار القادم؟
Clerk: It leaves at ten fifteen, from platform four. || يغادر في العاشرة والربع، من الرصيف رقم أربعة.
Omar: Do I need to change? || هل أحتاج إلى تغيير القطار؟
Clerk: Yes. Change at Leeds. The journey takes two hours. || نعم. غيّر في ليدز. تستغرق الرحلة ساعتين.
~~~

## استمع: ماذا يقول مكبّر الصوت؟

~~~en Speaker=f Sam=m Lucy=f
Speaker: The ten fifteen train to York is ten minutes late. || قطار العاشرة والربع المتجه إلى يورك متأخر عشر دقائق.
Sam: Is that our train? || هل هذا قطارنا؟
Lucy: Yes, it is. It leaves at ten twenty-five now. || نعم. أصبح يغادر في العاشرة وخمس وعشرين دقيقة.
Sam: Great! We have time for a quick coffee. || رائع! لدينا وقت لقهوة سريعة.
Lucy: No, Sam! I don't want to miss the train. || لا يا سام! لا أريد أن يفوتنا القطار.
Sam: OK, OK. Where are our seats? || حسنًا، حسنًا. أين مقعدانا؟
Lucy: Eighteen A and eighteen B, next to the window. || ثمانية عشر A وثمانية عشر B، بجانب النافذة.
~~~

~~~order Put the words in order. (رتّب الكلمات)
Is / that / our / train? || هل هذا قطارنا؟
Where / are / our / seats? || أين مقعدانا؟
I / don't / want / to / miss / the / train. || لا أريد أن يفوتني القطار.
~~~

## الكلمات

~~~words التذكرة والمحطة
a ticket, tickets | تذكرة | m: I need two tickets to London. | أحتاج إلى تذكرتين إلى لندن.
a return ticket, return tickets | تذكرة ذهاب وعودة | A return ticket is cheaper than two singles. | تذكرة الذهاب والعودة أرخص من تذكرتي ذهاب فقط.
a platform, platforms | رصيف القطار | The train is at platform six. | القطار على الرصيف رقم ستة.
a bus stop, bus stops | موقف حافلات في الشارع | The bus stop is opposite the school. | موقف الحافلات مقابل المدرسة.
a seat, seats | مقعد (في وسيلة نقل أو سينما) | Is this seat free? | هل هذا المقعد شاغر؟
a journey, journeys | رحلة (من مكان إلى مكان) | It's a long journey. | إنها رحلة طويلة.
~~~

~~~words تركب وتلحق
to | إلى، لـ | Is this the train to Leeds? | هل هذا هو القطار المتجه إلى ليدز؟
next | القادم، التالي | The next bus is at five. | الحافلة القادمة في الخامسة.
miss | يفوته (قطار، موعد) | Run! Don't miss the bus! | اركض! لا تدع الحافلة تفوتك!
change (trains) | يغيّر (القطار أو الحافلة) | We change trains at Oxford. | نغيّر القطار في أكسفورد.
travel | يسافر، يتنقّل | I travel to Aswan every winter. | أسافر إلى أسوان كل شتاء.
quick | سريع (ينتهي بسرعة) | Can I ask a quick question? | هل يمكنني أن أسأل سؤالًا سريعًا؟
~~~

## القاعدة ١: تطلب التذكرة في جملة واحدة

**النوع + [[to]] + المكان + [[please]]**

| تريد | تقول |
|---|---|
| ذهابًا فقط | [[A single to Leeds, please.]] |
| ذهابًا وعودة | [[A return to Leeds, please.]] |
| أكثر من تذكرة | [[Two returns to Leeds, please.]] |
| ليوم معيّن | [[A single to Leeds for Friday, please.]] |

الموظف يسمع هذا مئة مرة في اليوم، لذلك تُحذف كلمة [[ticket]] نفسها أحيانًا. وفي أمريكا: [[one-way]] ذهاب فقط، و [[round-trip]] ذهاب وعودة.

~~~en
A single to Oxford, please. || تذكرة ذهاب إلى أكسفورد من فضلك.
Two return tickets to Bath for Saturday, please. || تذكرتا ذهاب وعودة إلى باث ليوم السبت من فضلك.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
A [single] to Bath, please. || تذكرة ذهاب فقط إلى باث من فضلك.
Two [returns/return tickets] to York, please. || تذكرتا ذهاب وعودة إلى يورك من فضلك.
A return [to] Cambridge for Sunday, please. || تذكرة ذهاب وعودة إلى كامبريدج ليوم الأحد من فضلك.
~~~

## القاعدة ٢: أسئلة المحطة الأربعة

~~~en
What time is the next train to Bristol? || متى القطار القادم إلى بريستول؟
Which platform does it leave from? || من أي رصيف يغادر؟
Do I need to change? || هل أحتاج إلى تغيير القطار؟
What time does it arrive? || متى يصل؟
~~~

- الرصيف بـ [[from]] والقطار يتحرك، و [[at]] وهو واقف: [[It leaves from platform 2. / It's at platform 2.]]
- تغيّر القطار **في** محطة = [[change at Leeds]].
- [[to York]] متجه إلى يورك، و [[from York]] قادم منها. على اللوحة تتشابهان، ومن يركب القطار الخطأ يكتشف ذلك بعد ساعة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Which platform does the train leave ___? || يغادر القطار ___ أي رصيف؟
- from *
- to
- in
> القطار يتحرك من الرصيف: [[leave from]].
? What time ___ the train arrive? || متى يصل القطار؟
- does *
- is
- do
> سؤال بفعل عادي مع [[the train]] (مفرد): [[does]].
? Do I need ___ change? || هل أحتاج ___ تغيير القطار؟
- to *
- for
- at
> [[need to]] + الفعل.
~~~

## القاعدة ٣: المستقبل دون زمن جديد

الجداول والمواعيد الثابتة تُقال بالمضارع العادي، حتى لو كانت غدًا. والذي يدل على أنها لم تأتِ بعد هو **كلمة الوقت**:

| كلمة الوقت | المعنى | مثال |
|---|---|---|
| [[tomorrow]] | غدًا | [[Our train leaves at six tomorrow.]] |
| [[next Friday]] | الجمعة القادمة | [[She arrives next Friday.]] |
| [[in ten minutes]] | **بعد** عشر دقائق | [[The bus leaves in ten minutes.]] |
| [[this evening]] | هذا المساء | [[The shop closes early this evening.]] |
| [[the next train]] | القطار القادم | [[The next train is at nine.]] |

~~~en
The film starts in five minutes. || يبدأ الفيلم بعد خمس دقائق.
Our plane leaves at midnight tomorrow. || تُقلع طائرتنا غدًا في منتصف الليل.
I start my new job next week. || أبدأ عملي الجديد الأسبوع القادم.
~~~

**فخّان هنا:**

- [[in ten minutes]] = **بعد** عشر دقائق من الآن، لا «في» عشر دقائق. و [[after ten minutes]] لا تُقال بهذا المعنى.
- [[the next train]] بـ [[the]]، و [[next Friday]] دونها. مع الأيام والأسابيع والشهور والسنين، عندما تقصد القادم من اليوم: لا [[the]].

~~~fill Complete the sentences. (أكمل الجمل)
The bus leaves [in] five minutes. || تغادر الحافلة بعد خمس دقائق.
The new museum opens [next] Monday. || يفتح المتحف الجديد يوم الاثنين القادم.
Our plane leaves at six [tomorrow]. || تُقلع طائرتنا غدًا في السادسة.
~~~

## القاعدة ٤: التأخير

| تسمع أو تقرأ | المعنى |
|---|---|
| [[on time]] | في موعده |
| [[ten minutes late]] | متأخر عشر دقائق |
| [[delayed]] | متأخر (على اللوحة) |
| [[There's a delay of ten minutes.]] | هناك تأخير عشر دقائق |
| [[cancelled]] | أُلغي |

~~~en
Is the train on time? || هل القطار في موعده؟
No, it's twenty minutes late. || لا، إنه متأخر عشرين دقيقة.
We are sorry for the delay. || نعتذر عن التأخير.
I'm late for work because of the bus. || تأخرت عن العمل بسبب الحافلة.
~~~

الترتيب عكس العربية: **الوقت أولًا ثم [[late]]**. «متأخر عشر دقائق» = [[ten minutes late]]، لا [[late ten minutes]]. واحفظ [[delayed]] و [[cancelled]] كلمتين جاهزتين من اللوحة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The bus is twenty minutes ___. || الحافلة ___ عشرين دقيقة.
- late *
- delay
- cancelled
> الوقت ثم [[late]]: [[twenty minutes late]].
? Is the plane on ___? || هل الطائرة ___؟
- time *
- late
- hour
> [[on time]] = في الموعد.
? We are sorry for the ___. || نعتذر عن ___.
- delay *
- late
- cancelled
> بعد [[the]] نحتاج إلى اسم: [[the delay]].
~~~

## القاعدة ٥: تلتقط المعلومة من الإعلان

إعلان المحطة له القالب نفسه دائمًا: **قطار أي ساعة + إلى أين + ماذا حدث + أي رصيف**. فلا تستمع إلى كلام، بل استمع إلى **خانات**.

~~~hear
f: The nine forty train to Cardiff is now at platform three. || قطار التاسعة وأربعين دقيقة المتجه إلى كارديف الآن على الرصيف رقم ثلاثة.
? Which platform? || أي رصيف؟
- 3 *
- 9
- 40

m: The next train to Oxford leaves in fifteen minutes. || القطار القادم إلى أكسفورد يغادر بعد ربع ساعة.
? It's 8:00 now. What time does the train leave? || الساعة الآن الثامنة. متى يغادر القطار؟
- 8:15 *
- 8:50
- 15:00

f: We are sorry. The six thirty train to Bath is half an hour late. || نعتذر. قطار السادسة والنصف المتجه إلى باث متأخر نصف ساعة.
? What time does it leave now? || متى يغادر الآن؟
- 6:00
- 6:30
- 7:00 *
~~~

ورقة وقلم قبل أن يبدأ الإعلان: اكتب **قطارك أنت** (الساعة والمدينة)، وانتظر فقط ما يُقال بعد اسم مدينتك. الإعلان يُعاد غالبًا، فإذا فاتك رقم في المرة الأولى، ركّز عليه وحده في الثانية. والطريقة نفسها في المتاجر: [[All shoes are twenty pounds today]]: رقم وشيء ويوم.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The eight twenty train is fifteen minutes late. It leaves at ___. || قطار الثامنة وعشرين دقيقة متأخر ربع ساعة. يغادر في …
- 8:35 *
- 8:05
- 8:15
> ٨:٢٠ + ١٥ دقيقة = ٨:٣٥.
? It's 9:50 now. The next bus leaves in twenty minutes. It leaves at ___. || الساعة الآن ٩:٥٠. الحافلة القادمة تغادر بعد عشرين دقيقة.
- 10:10 *
- 9:30
- 10:20
> [[in twenty minutes]] = بعد عشرين دقيقة من الآن: ٩:٥٠ + ٢٠ = ١٠:١٠.
~~~

## القاعدة ٦: لوحة المغادرة

| [[Time]] | [[To]] | [[Platform]] | |
|---|---|---|---|
| 10:15 | [[York]] | 4 | [[10 minutes late]] |
| 10:20 | [[Bristol]] | 1 | [[on time]] |
| 10:32 | [[Leeds]] | 7 | [[on time]] |
| 10:45 | [[Cardiff]] | 2 | [[cancelled]] |
| 11:15 | [[York]] | 4 | [[on time]] |

- [[Departures]] = المغادرة، و [[Arrivals]] = الوصول. هل تنتظر شخصًا؟ لوحتك [[Arrivals]].
- المواعيد بنظام ٢٤ ساعة: [[14:05]] تُقال [[fourteen oh five]]، أو [[five past two]] في الكلام.
- اقرأ موعد أي قطار رقمين متتاليين: [[ten fifteen, ten thirty-two]].

~~~en
The ten twenty to Bristol is on time. || قطار العاشرة وعشرين دقيقة إلى بريستول في موعده.
There's no train to Cardiff at ten forty-five. || لا يوجد قطار إلى كارديف في العاشرة وخمس وأربعين دقيقة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The ten twenty to Bristol leaves from platform ___. || قطار العاشرة وعشرين دقيقة إلى بريستول يغادر من الرصيف رقم …
- one *
- two
- four
> في سطر [[Bristol]] عمود الرصيف فيه 1.
? The ten forty-five to Cardiff is ___. || قطار العاشرة وخمس وأربعين دقيقة إلى كارديف …
- cancelled *
- on time
- ten minutes late
> اقرأ السطر حتى آخره: [[cancelled]].
~~~

## القاعدة ٧: تنقل الموعد إلى شخص معك

أمك معك ولا تعرف الإنجليزية، وتسمع مكبّر الصوت. هي لا تريد ترجمة، بل تريد أن تعرف **ماذا تفعل**. ثلاثة أشياء فقط: **ماذا، وأين، ومتى**.

| الإعلان | تقول لها |
|---|---|
| [[The ten fifteen to York is now at platform six.]] | غيّروا رصيف قطارنا: أصبح الرصيف رقم ستة |
| [[The next bus leaves in five minutes.]] | الحافلة بعد خمس دقائق |
| [[The last train is at eleven forty.]] | آخر قطار في الحادية عشرة وأربعين دقيقة |

والعكس: هي تقول لك بالعربية وأنت تسأل الموظف:

~~~en
My mother wants to know the time of the last train. || أمي تريد أن تعرف موعد آخر قطار.
She needs a seat next to the door. || تحتاج إلى مقعد بجانب الباب.
He says the train is at platform six. || يقول إن القطار على الرصيف رقم ستة.
~~~

قل الرقم **مرتين** وأنت تنقله. رقم خطأ في النقل = قطار فاتك.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My father ___ to know the price of a return ticket. || أبي يريد أن يعرف سعر تذكرة الذهاب والعودة.
- wants *
- want
- is want
> مع [[he]] و [[she]] وأي شخص واحد: الفعل بـ [[s]].
? She ___ the bus is at stop C. || تقول إن الحافلة عند الموقف C.
- says *
- say
- tells
> [[say]] + [[s]] مع [[she]]. و [[tell]] تحتاج إلى شخص بعدها: [[tells me]].
~~~

## القاعدة ٨: كلمات متشابهة

| الكلمة | متى |
|---|---|
| [[travel]] فعل | يسافر عمومًا: [[I travel a lot.]] |
| [[a journey]] | التنقّل من مكان إلى مكان: [[a two-hour journey]] |
| [[a trip]] | رحلة تذهب فيها وتعود: [[a trip to Luxor]] |
| [[quick]] | يستغرق وقتًا قليلًا: [[a quick lunch]] |
| [[fast]] | سرعته عالية: [[a fast train]] |

[[a travel]] خطأ: [[travel]] لا تُعدّ. و «رحلة سعيدة» = [[Have a good journey!]]

و [[miss]] لها وجهان: [[miss the train]] = يفوتك القطار، و [[I miss my family]] = أشتاق إلى عائلتي. و [[Miss]] بحرف كبير لقب، تعلّمته في الوحدة الأولى.

~~~fill Complete the sentences. (أكمل الجمل)
Let's have a [quick] lunch. We don't have a lot of time. || لنتناول غداءً سريعًا. ليس لدينا وقت كثير.
This is a very [fast] train. || هذا قطار سريع جدًا.
I [miss] my family. || أشتاق إلى عائلتي.
My father (travel) [travels] a lot for his work. || يسافر أبي كثيرًا من أجل عمله.
~~~

## مقارنة بالعربية

- «الرصيف» بالعربية للقطار وللشارع. أما بالإنجليزية: [[platform]] للقطار، و [[pavement]] للشارع.
- «المحطة» بالعربية لكل شيء. بالإنجليزية [[a station]] مبنى فيه قطارات أو حافلات كثيرة، و [[a bus stop]] عمود في الشارع.
- «فاتني القطار»: القطار هو الفاعل. أما بالإنجليزية فـ **أنت** الفاعل: [[Don't miss the train!]] (لا تدع القطار يفوتك).
- «الكرسي» في البيت [[a chair]]. وفي القطار والطائرة والسيارة [[a seat]].

## النطق

- **[[journey]]** /ˈdʒɜːni/ «جِهْني»: الـ [[our]] تُنطق مثل [[her]]، لا «جورني».
- **[[change]]** /tʃeɪndʒ/: تبدأ بـ «تش» وتنتهي بـ «ج». «تشينج».
- **[[quick]]** /kwɪk/ «كويك»، بحركة قصيرة.
- **[[ticket]]** /ˈtɪkɪt/ «تيكِت». و **[[travel]]** /ˈtrævəl/ بـ v.
- **[[next train]]**: الـ [[t]] في [[next]] تسقط: «نِكس ترين».
- أرقام الأرصفة: [[platform four]] و [[platform five]] تتشابهان في الضجيج. فكرّر بصيغة سؤال: [[Four or five?]]

## قلها بصوتك

~~~speak
A return ticket to York, please. || تذكرة ذهاب وعودة إلى يورك من فضلك.
What time is the next train? || متى القطار القادم؟
Which platform does it leave from? || من أي رصيف يغادر؟
The train is ten minutes late. || القطار متأخر عشر دقائق.
Excuse me, is this seat free? || من فضلك، هل هذا المقعد شاغر؟
~~~

## إملاء

~~~dictate
The next train leaves at ten fifteen.
f: Change at Leeds, please.
The journey takes two hours.
f: I don't want to miss the bus.
Two single tickets to Oxford, please.
~~~

## استمع وأجب

~~~hear Clerk=m Woman=f
Woman: A single to Leeds, please. || تذكرة ذهاب إلى ليدز من فضلك.
Clerk: That's eighteen pounds. A return is twenty-four. || ثمانية عشر جنيهًا. والذهاب والعودة بأربعة وعشرين.
Woman: Oh! A return, then, please. || آه! إذن ذهاب وعودة من فضلك.
? How much does she pay? || كم تدفع؟
- £18
- £24 *
- £42

Woman: Is this the bus to the airport? || هل هذه حافلة المطار؟
Clerk: No, it isn't. You need the number nine. || لا. تحتاجين إلى الحافلة رقم تسعة.
? What does she need? || ماذا تحتاج؟
- another bus * || حافلة أخرى
- another ticket || تذكرة أخرى
- a taxi || سيارة أجرة

Woman: Excuse me, do I need to change? || من فضلك، هل أحتاج إلى تغيير القطار؟
? Choose the answer. || اختر الجواب.
- Yes, at Oxford. * || نعم، في أكسفورد.
- Yes, at ten fifteen. || نعم، في العاشرة والربع.
- It's at platform two. || إنه على الرصيف رقم اثنين.
~~~

## من الحياة الحقيقية

~~~yt JgB6-RWnV9M Talking about travel: Real Easy English (BBC Learning English)
- **قبل التشغيل:** اذكر مكانًا تسافر إليه كل سنة، وكيف تذهب إليه، في جملتين.
- **أثناء المشاهدة:** اكتب كل كلمة عن السفر تسمعها من الدرسين السابقين.
- **بعد المشاهدة:** اختر ٣ منها واكتب بها جملًا عن نفسك.
~~~`,
          deep: {
            why: R`يذكر دليل Pearson في أنواع تسجيلات Section 1: «إعلانات عامة، مثل مواعيد القطارات». وفي A1 معيار صريح: أن تفهم الأرقام والأسعار والمواعيد في إعلان بطيء وواضح عبر مكبّر الصوت. أي أن هذا الدرس سفر وامتحان معًا.`,
            how: R`عند الشبّاك: **النوع + المكان + اليوم**، ثم الأسئلة الأربعة. ومع مكبّر الصوت: اكتب خاناتك قبل أن يبدأ، واملأها وهو يتكلم. وإذا تأخر القطار، فاحسب الموعد الجديد فورًا بصوت عالٍ: [[ten fifteen… ten minutes late… ten twenty-five]].`,
            when: R`[[return]] إذا كنت ستعود في يوم معروف، وهي غالبًا أرخص من تذكرتي [[single]]. [[the next train]] للقطار الذي يأتي بعد قليل، و [[the 10:15]] إذا كنت تتكلم عن قطار بعينه. و [[in ten minutes]] في الكلام، و [[at 10:25]] في الكتابة.`,
            mistakes: R`- [[A ticket go and return]]: [[A return ticket]].
- [[after ten minutes]] وأنت تقصد من الآن: [[in ten minutes]].
- [[The train is late ten minutes]]: [[ten minutes late]].
- [[the next Friday]]: [[next Friday]].
- [[I lose the train]]: [[I miss the train]].
- [[Change in Leeds station]]: [[Change at Leeds]].
- [[Is this chair free?]] في القطار: [[Is this seat free?]]
- [[What time leaves the train?]]: [[What time does the train leave?]]`
          },
          try: R`افتح موقع أي سكة حديد بالإنجليزية واختر مدينتين. اقرأ أول ٣ قطارات بصوت عالٍ كأنك مكبّر الصوت: [[The nine forty to … leaves from platform …]]`,
          practice: [
            { lvl: 'سريع', t: R`**Ask for the tickets. (اطلب التذاكر)** في جملة واحدة: (١) ذهاب وعودة، ليدز (٢) ذهاب فقط، أكسفورد، يوم الاثنين (٣) ٣ تذاكر ذهاب وعودة، لندن (٤) تذكرة ذهاب، ومقعد بجانب النافذة، يورك`,
              done: R`٤ طلبات، وفي كل منها [[to]] و [[please]]`,
              sol: R`~~~en
A return to Leeds, please. || (١) تذكرة ذهاب وعودة إلى ليدز من فضلك.
A single to Oxford for Monday, please. || (٢) تذكرة ذهاب إلى أكسفورد ليوم الاثنين من فضلك.
Three returns to London, please. || (٣) ثلاث تذاكر ذهاب وعودة إلى لندن من فضلك.
A single to York, please, with a seat next to the window. || (٤) تذكرة ذهاب إلى يورك من فضلك، مع مقعد بجانب النافذة.
~~~

[[A return ticket to Leeds]] صحيحة أيضًا، و [[Three return tickets]] كذلك. والخطأ المشهور: [[a ticket return]]. النوع قبل كلمة [[ticket]].` },
            { lvl: 'سريع', t: R`**Complete the sentences. (أكمل الجمل)** استخدم كل كلمة مرة واحدة: [[in / next / late / miss / to / change]] (١) [[Is this the bus … the hospital?]] (٢) [[Hurry! We don't want to … the plane!]] (٣) [[The film starts … ten minutes.]] (٤) [[My exam is … Tuesday.]] (٥) [[Our train is half an hour … .]] (٦) [[For Bath, … at Bristol.]]`,
              done: R`٦ كلمات، وكل كلمة استُخدمت مرة واحدة`,
              sol: R`~~~en
Is this the bus to the hospital? || (١) هل هذه حافلة المستشفى؟ (متجهة إلى: to)
Hurry! We don't want to miss the plane! || (٢) أسرِع! لا نريد أن تفوتنا الطائرة! (miss)
The film starts in ten minutes. || (٣) يبدأ الفيلم بعد عشر دقائق. (in = بعد)
My exam is next Tuesday. || (٤) امتحاني يوم الثلاثاء القادم. (دون the)
Our train is half an hour late. || (٥) قطارنا متأخر نصف ساعة. (الوقت قبل late)
For Bath, change at Bristol. || (٦) للذهاب إلى باث، غيّر في بريستول. (change at)
~~~` },
            { lvl: 'تطبيق', t: R`**Look at the board and answer. (انظر إلى اللوحة وأجب)** الساعة الآن [[10:10]]. أجب من لوحة القاعدة ٦ بجملة: (١) متى يغادر القطار القادم إلى يورك فعلًا؟ (٢) تريد أن تذهب إلى ليدز: كم دقيقة أمامك؟ (٣) أنت ذاهب إلى كارديف: ما المشكلة؟ (٤) فاتك قطار يورك الأول: ما القطار الذي بعده؟`,
              done: R`٤ جمل، والحساب صحيح`,
              sol: R`~~~en
The next train to York leaves at ten twenty-five. || (١) القطار القادم إلى يورك يغادر في العاشرة وخمس وعشرين دقيقة. (10:15 + ١٠ دقائق)
The train to Leeds leaves in twenty-two minutes. || (٢) قطار ليدز يغادر بعد اثنتين وعشرين دقيقة. (10:32 − 10:10)
There's no train to Cardiff at ten forty-five. || (٣) لا يوجد قطار إلى كارديف في العاشرة وخمس وأربعين دقيقة. (cancelled = أُلغي)
The next one is at eleven fifteen, from platform four. || (٤) الذي بعده في الحادية عشرة والربع، من الرصيف رقم أربعة. (one = القطار)
~~~

**إذا كتبت 10:15 في (١):** قرأت عمود الوقت وتركت العمود الأخير. في أي لوحة، اقرأ السطر **حتى آخره**.` },
            { lvl: 'تطبيق', t: R`**Listen and answer. (استمع وأجب)** استمع إلى ٤ إعلانات واكتب لكل واحد: إلى أين، وأي رصيف أو أي ساعة. ثم أجب.`,
              done: R`٤ إجابات صحيحة بعد استماعين على الأكثر`,
              sol: R`~~~hear
m: The eleven twenty train to London is at platform eight. || قطار الحادية عشرة وعشرين دقيقة المتجه إلى لندن على الرصيف رقم ثمانية.
? Where is the London train? || أين قطار لندن؟
- platform 8 * || الرصيف ٨
- platform 11 || الرصيف ١١
- platform 20 || الرصيف ٢٠

f: We are sorry. The train to Glasgow is forty minutes late. || نعتذر. القطار المتجه إلى غلاسكو متأخر أربعين دقيقة.
? How late is the train? || كم تأخر القطار؟
- 14 minutes || ١٤ دقيقة
- 40 minutes * || ٤٠ دقيقة

m: For Brighton, please take the bus from the bus station. There are no trains today. || للذهاب إلى برايتون، خذوا الحافلة من محطة الحافلات من فضلكم. لا توجد قطارات اليوم.
? How can you get to Brighton today? || كيف تذهب إلى برايتون اليوم؟
- by train || بالقطار
- by bus * || بالحافلة
- on foot || مشيًا

f: The last train to Oxford leaves at eleven thirty-five this evening. || آخر قطار إلى أكسفورد يغادر في الحادية عشرة وخمس وثلاثين دقيقة هذا المساء.
? You are at the station at 11:40. Is there a train to Oxford? || أنت في المحطة في 11:40. هل يوجد قطار إلى أكسفورد؟
- Yes, there is. || نعم، يوجد.
- No, there isn't. * || لا، لا يوجد.
~~~

**الثاني:** في [[forty]] الضغط على أولها، وفي [[fourteen]] على آخرها. والأخير يحتاج إلى حساب: وصلت متأخرًا ٥ دقائق.` },
            { lvl: 'تطبيق', t: R`**Translate. (ترجم)** أ) قل لأبيك بالعربية، الخلاصة فقط: (١) [[The next bus to the beach leaves from stop C in five minutes.]] (٢) [[The nine fifty to Leeds is now at platform one.]] ب) أبوك يقول، وأنت تسأل الموظف بالإنجليزية: (٣) «متى آخر حافلة؟» (٤) «هل يوجد مقعدان متجاوران؟» (٥) «بكم تذكرة الذهاب والعودة؟»`,
              done: R`جملتان بالعربية تقولان ماذا تفعلان، و ٣ أسئلة بالإنجليزية`,
              sol: R`**أ) بالعربية:**

| الإعلان | تقول لأبيك |
|---|---|
| (١) | هيا، حافلة الشاطئ بعد خمس دقائق، من الموقف C |
| (٢) | قطار ليدز، قطار العاشرة إلا عشر دقائق، الآن على الرصيف رقم واحد |

**ب) بالإنجليزية:**

~~~en
What time is the last bus? || (٣) متى آخر حافلة؟
Do you have two seats together, please? || (٤) هل لديكم مقعدان متجاوران من فضلك؟
How much is a return ticket? || (٥) بكم تذكرة الذهاب والعودة؟
~~~

**ويصح أيضًا:** (٣) [[When is the last bus?]]، و (٤) [[Are there two seats together?]]، و (٥) [[How much does a return ticket cost?]]

**المهم في النقل:** الأرقام كما هي، والكلام مختصر. وإذا نسيت رقمًا، فلا تخمّن: [[Sorry, which platform?]]` },
            { lvl: 'تحدي', t: R`**Write a conversation at the station. (اكتب حوارًا في المحطة)** اكتب حوارًا (١٢ سطرًا على الأقل) عند الشبّاك: تذكرتان إلى مدينة من اختيارك، ذهاب وعودة، وموعد، ورصيف، وتغيير قطار، وسعر التذكرتين معًا، وفي الآخر يتأخر القطار وتحسب الموعد الجديد.`,
              done: R`أسئلة القاعدة ٢ الأربعة، ومجموع صحيح، وموعد جديد محسوب بشكل صحيح`,
              sol: R`**نموذج:**

~~~en Amira=f Clerk=m
Amira: Hello. Two returns to Liverpool, please. || مرحبًا. تذكرتا ذهاب وعودة إلى ليفربول من فضلك.
Clerk: For today? || لليوم؟
Amira: Yes, please. We want to come back on Monday. || نعم من فضلك. نريد أن نعود يوم الاثنين.
Clerk: OK. They're thirty-five pounds each, so that's seventy pounds. || حسنًا. كل واحدة بخمسة وثلاثين جنيهًا، فالمجموع سبعون جنيهًا.
Amira: Can I pay by card? || هل يمكنني أن أدفع بالبطاقة؟
Clerk: Of course. Here are your tickets. || طبعًا. تفضّلي التذاكر.
Amira: Thank you. What time is the next train? || شكرًا. متى القطار القادم؟
Clerk: It's at two ten. || في الثانية وعشر دقائق.
Amira: Which platform does it leave from? || من أي رصيف يغادر؟
Clerk: Platform five. || من الرصيف رقم خمسة.
Amira: Do we need to change? || هل نحتاج إلى تغيير القطار؟
Clerk: No, you don't. || لا، لا تحتاجان إلى ذلك.
Amira: And what time does it arrive? || ومتى يصل؟
Clerk: At twenty to four. || في الرابعة إلا ثلثًا.
Amira: Great. Is the train on time? || رائع. هل القطار في موعده؟
Clerk: Let me see… No, I'm sorry. It's fifteen minutes late. || دعيني أرى… لا، آسف. إنه متأخر ربع ساعة.
Amira: So it leaves at two twenty-five, and it arrives at five to four. || إذن يغادر في الثانية وخمس وعشرين دقيقة، ويصل في الرابعة إلا خمس دقائق.
Clerk: That's right. Have a good journey! || صحيح. رحلة سعيدة!
~~~

**الحساب:** ٣٥ × ٢ = ٧٠. و 2:10 + ١٥ دقيقة = 2:25، و 3:40 + ١٥ دقيقة = 3:55. التأخير يُضاف إلى المغادرة **وإلى الوصول**.

| قيّم نفسك | ✓ |
|---|---|
| [[to]] قبل المدينة | |
| [[does]] في أسئلة القطار، أو [[What time is]] | |
| [[fifteen minutes late]] بهذا الترتيب | |
| الحساب صحيح | |` },
          ],
          ref: [
            { t: "Cambridge Grammar: Next", url: "https://dictionary.cambridge.org/grammar/british-grammar/next" },
            { t: "Cambridge Grammar: Travel, trip or journey?", url: "https://dictionary.cambridge.org/grammar/british-grammar/journey" },
            { t: "Pearson English International Certificate A1: Section 1، public announcements", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf" },
            { t: "CEFR Companion volume: Understanding announcements and instructions، و Relaying specific information، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
        {
          cmd: "At the airport",
          title: "المطار والحقائب والوثائق",
          pre: ["ena1/A return ticket to York, please", "ena1/I'm from Egypt"],
          desc: R`تمرّ في المطار من أول الشبّاك حتى باب الخروج: [[Can I see your passport, please? / Can I carry this bag on the plane?]] وتجيب عن أسئلة موظف الجوازات بثقة: [[I'm here on holiday. Ten days.]] وتبلّغ إذا لم تصل حقيبتك.`,
          teach: R`## الموقف

أول سفر إلى الخارج. شبّاك الحقائب، ثم التفتيش، ثم ضابط يسألك وهو لا ينظر إلى وجهك. الأسئلة كلها معروفة قبل أن تسافر، وأجوبتها من ٣ كلمات.

## استمع: عند شبّاك الحقائب

~~~en Agent=f Hassan=m
Agent: Good morning. Can I see your passport and ticket, please? || صباح الخير. هل يمكنني أن أرى جوازك وتذكرتك من فضلك؟
Hassan: Yes, of course. Here you are. || نعم طبعًا. تفضّلي.
Agent: Thank you. How many suitcases do you have? || شكرًا. كم حقيبة سفر معك؟
Hassan: One suitcase and this small bag. || حقيبة سفر واحدة وهذه الحقيبة الصغيرة.
Agent: Put the suitcase here, please. Twenty-two kilos. That's fine. || ضع الحقيبة هنا من فضلك. اثنان وعشرون كيلوغرامًا. لا بأس.
Hassan: Can I carry this bag on the plane? || هل يمكنني أن آخذ هذه الحقيبة معي في الطائرة؟
Agent: Yes, you can. Your flight leaves at eleven forty, from gate fifteen. || نعم، يمكنك. رحلتك تُقلع في الحادية عشرة وأربعين دقيقة، من البوابة رقم خمسة عشر.
Hassan: Thank you very much. || شكرًا جزيلًا.
~~~

## استمع: عند الجوازات

~~~en Officer=m Dina=f
Officer: Good afternoon. Your passport, please. || مساء الخير. جوازك من فضلكِ.
Dina: Here it is. || تفضّل.
Officer: Where are you from? || من أين أنتِ؟
Dina: I'm from Egypt. || أنا من مصر.
Officer: Are you here for work or on holiday? || هل أنتِ هنا للعمل أم في عطلة؟
Dina: I'm on holiday. I'm a visitor. || في عطلة. أنا زائرة.
Officer: How long is your holiday? || كم مدة عطلتكِ؟
Dina: Ten days. Here's the address of my hotel. || عشرة أيام. هذا عنوان فندقي.
Officer: That's fine. Welcome! || لا بأس. أهلًا بكِ!
~~~

~~~order Put the words in order. (رتّب الكلمات)
Where / are / you / from? || من أين أنت؟
How / long / is / your / holiday? || كم مدة عطلتك؟
Here's / the / address / of / my / hotel. || هذا عنوان فندقي.
~~~

## الكلمات

~~~words المطار
an airport, airports | مطار | The airport is far from the city. | المطار بعيد عن المدينة.
a flight, flights | رحلة طيران | My flight is at six. | رحلتي في السادسة.
fly | يطير، يسافر بالطائرة | We fly to Rome on Monday. | نسافر إلى روما بالطائرة يوم الاثنين.
a visitor, visitors | زائر | The museum has a lot of visitors. | للمتحف زوّار كثيرون.
foreign | أجنبي (لغة، بلد، عملة) | Do you speak a foreign language? | هل تتكلم لغة أجنبية؟
~~~

~~~words الحقائب
luggage | الأمتعة (لا تُعدّ) | Is this your luggage? | هل هذه أمتعتك؟
a suitcase, suitcases | حقيبة سفر | My suitcase is very heavy. | حقيبة سفري ثقيلة جدًا.
carry | يحمل | Can you carry this bag for me? | هل يمكنك أن تحمل هذه الحقيبة عني؟
~~~

~~~words الوثائق
a passport, passports | جواز سفر | Keep your passport in your bag. | احتفظ بجواز سفرك في حقيبتك.
a driving licence, driving licences | رخصة قيادة | I have an Egyptian driving licence. | لديّ رخصة قيادة مصرية.
insurance | تأمين | You need insurance for the car. | تحتاج إلى تأمين للسيارة.
~~~

## القاعدة ١: لافتات المطار بالترتيب

| | اللافتة | ماذا تفعل |
|---|---|---|
| 1 | [[Departures]] | تدخل صالة السفر |
| 2 | [[Check-in]] | تسلّم الحقيبة الكبيرة وتأخذ بطاقة الصعود |
| 3 | [[Security]] | التفتيش |
| 4 | [[Passport control]] | الجوازات |
| 5 | [[Gate 15]] | بوابة طائرتك |
| 6 | [[Arrivals]] | وصلت إلى البلد الآخر |
| 7 | [[Baggage reclaim]] | تأخذ حقيبتك من السير |

وبعد الحقائب بابان: [[Nothing to declare]] (الأخضر: ليس معي شيء أصرّح به)، و [[Goods to declare]] (الأحمر: معي شيء يجب أن أصرّح به). وآخر لافتة [[Exit]] أو [[Way out]].

كلام ستسمعه في الطريق:

~~~en
Please take off your shoes and your jacket. || اخلع حذاءك وسترتك من فضلك.
Put your phone and keys in the box. || ضع هاتفك ومفاتيحك في الصندوق.
The flight to Cairo is now at gate twelve. || رحلة القاهرة الآن عند البوابة رقم اثني عشر.
Please have your passport ready. || جهّز جواز سفرك من فضلك.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Your suitcase is big. Take it to ___. || حقيبتك كبيرة. خذها إلى …
- Check-in *
- Arrivals
- Exit
> عند [[Check-in]] تسلّم الحقيبة الكبيرة.
? After the flight, you get your suitcase at ___. || بعد الرحلة تأخذ حقيبتك من …
- Baggage reclaim *
- Security
- Departures
> [[Baggage reclaim]] = استلام الأمتعة.
? You have nothing to declare. Take the ___ door. || ليس معك شيء تصرّح به. ادخل من الباب …
- green *
- red
> [[Nothing to declare]] هو الباب الأخضر.
~~~

## القاعدة ٢: luggage لا تُعدّ

| خطأ | صحيح |
|---|---|
| [[a luggage]] | [[a bag]] أو [[a suitcase]] |
| [[My luggages are heavy]] | [[My luggage is heavy]] |
| [[How many luggages?]] | [[How much luggage?]] أو [[How many bags?]] |
| [[two luggages]] | [[two pieces of luggage]] |

مثل [[money]] و [[rice]] تمامًا: الفعل معها مفرد [[is]]، والسؤال بـ [[much]]. وفي العربية «الحقائب» بالجمع، ومن هنا يأتي هذا الخطأ.

~~~en
Do you have any luggage? || هل معك أمتعة؟
Yes, I have two pieces of luggage. || نعم، معي حقيبتان.
Where is our luggage? || أين أمتعتنا؟
~~~

[[hand luggage]] = الحقيبة التي تصعد معك إلى الطائرة. وفي أمريكا الكلمة الأشهر [[baggage]].

**وزن الحقيبة:** [[It's twenty-two kilos.]] وإذا كانت زائدة: [[It's two kilos too heavy.]] = زائدة كيلوغرامين. انقل بعض الأشياء منها إلى الحقيبة الصغيرة أمام الشبّاك، فهذا أرخص من الغرامة.

~~~fill Complete the sentences. (أكمل الجمل)
Our luggage (be) [is] in the car. || أمتعتنا في السيارة.
How [much] luggage can I take? || كم من الأمتعة يمكنني أن آخذ؟
I have three [pieces] of luggage. || معي ثلاث قطع من الأمتعة.
~~~

## القاعدة ٣: الوثائق

| الوثيقة | تستخدمها في | انتبه |
|---|---|---|
| [[a passport]] | السفر إلى الخارج | انظر إلى تاريخ الانتهاء قبل أن تحجز |
| [[a visa]] | بلاد كثيرة | ليس كل البلاد: اسأل السفارة |
| [[a ticket]] | الحجز نفسه | غالبًا على الهاتف |
| [[a boarding pass]] | الصعود إلى الطائرة | فيها البوابة ورقم المقعد |
| [[a driving licence]] | استئجار سيارة | اسأل الشركة هل تقبل رخصتك |
| [[insurance]] | العلاج أو الحقيبة الضائعة | دون [[an]]: لا تُعدّ |

~~~en
Do I need a visa for Turkey? || هل أحتاج إلى تأشيرة لتركيا؟
My driving licence is in my bag. || رخصة قيادتي في حقيبتي.
I have travel insurance. || لديّ تأمين سفر.
Here are my passport and my ticket. || تفضّل جوازي وتذكرتي.
~~~

[[licence]] بحرف [[c]] في البريطانية. وفي الأمريكية [[license]] بحرف [[s]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I can drive. I have a ___. || أستطيع أن أقود السيارة. لديّ ___.
- driving licence *
- boarding pass
- visa
> رخصة القيادة: [[a driving licence]].
? I have travel ___. || لديّ تأمين سفر.
- insurance *
- an insurance
- insurances
> [[insurance]] لا تُعدّ: دون [[an]] ودون [[s]].
? Your gate and seat number are on your ___. || رقم البوابة ورقم المقعد على …
- boarding pass *
- passport
- driving licence
> بطاقة الصعود فيها البوابة والمقعد.
~~~

## القاعدة ٤: أسئلة الموظف وأجوبتها

جواب قصير وواضح، دون قصص. فهو لا يتعرّف إليك:

| السؤال | الجواب |
|---|---|
| [[Where are you from?]] | [[I'm from Egypt.]] |
| [[Why are you here?]] | [[I'm on holiday. / I'm here for work.]] |
| [[How long is your holiday?]] | [[Ten days. / Two weeks.]] |
| [[Where is your hotel?]] | [[In London. Here's the address.]] |
| [[Are you with your family?]] | [[Yes, I am. / No, I'm not.]] |
| [[Is this your bag?]] | [[Yes, it is. / No, it isn't mine.]] |

~~~en
I'm here for a meeting. || أنا هنا من أجل اجتماع.
I'm here with my brother. || أنا هنا مع أخي.
I have a return ticket for the tenth of June. || معي تذكرة عودة في العاشر من يونيو.
~~~

لم تفهم السؤال؟ [[Sorry, could you repeat that, please?]] هذا طبيعي جدًا هناك، وأفضل بكثير من [[yes]] لسؤال لم تفهمه.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Officer: Is this your bag? You: Yes, it ___. || الضابط: هل هذه حقيبتك؟ أنت: نعم.
- is *
- does
- am
> السؤال بـ [[Is this]]، والجواب [[it is]].
? Officer: Why are you here? You: I'm here ___ holiday. || الضابط: لماذا أنت هنا؟ أنت: أنا هنا ___ عطلة.
- on *
- in
- at
> [[on holiday]] = في عطلة.
? Officer: How long is your holiday? You: ___ || الضابط: كم مدة عطلتك؟
- Ten days. *
- Ten kilos.
- At ten.
> [[How long]] يسأل عن مدة.
~~~

## القاعدة ٥: fly و flight و plane

| الكلمة | نوعها | مثال |
|---|---|---|
| [[a plane]] | الطائرة نفسها | [[The plane is very big.]] |
| [[a flight]] | الرحلة | [[The flight takes four hours.]] |
| [[fly]] | الفعل | [[We fly from Cairo to Paris.]] |

- [[My flight is late]] = رحلتي متأخرة. و [[I'm on flight 204]] = أنا على الرحلة ٢٠٤.
- [[He flies]]: الـ [[y]] تصبح [[ies]]، مثل [[study]].
- «أسافر **بالطائرة**» = [[I go by plane]] أو [[I fly]]. [[I travel by flight]] خطأ.
- تصل إلى المطار بـ [[at]]، وإلى المدينة والبلد بـ [[in]]: [[We arrive at the airport at nine. / We arrive in London at two.]] ولا تقل [[arrive to]].

~~~fill Complete the sentences. (أكمل الجمل)
The [flight] takes three hours. || تستغرق رحلة الطيران ثلاث ساعات.
My sister (fly) [flies] to Dubai every month. || تسافر أختي بالطائرة إلى دبي كل شهر.
We arrive [in] Paris at six. || نصل إلى باريس في السادسة.
We arrive [at] the airport at four. || نصل إلى المطار في الرابعة.
~~~

## القاعدة ٦: carry أم wear أم bring أم take

| الفعل | الصورة |
|---|---|
| [[carry]] | تحمله في يدك أو على ظهرك: [[I carry my own bags.]] |
| [[wear]] | ترتديه: [[She wears a coat.]] |
| [[take]] | تأخذه معك وأنت ذاهب: [[Take your passport.]] |
| [[bring]] | تُحضره معك وأنت قادم: [[Bring your passport to the desk.]] |

~~~en
Can I carry that for you? || هل أحمله عنك؟
No, thanks. It's very light. || لا، شكرًا. إنه خفيف جدًا.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Your bag is very heavy. Can I ___ it for you? || حقيبتك ثقيلة جدًا. هل يمكنني أن ___ عنك؟
- carry *
- wear
- fly
> تحملها في يدك: [[carry]].
? She ___ a black dress in the photo. || ___ فستانًا أسود في الصورة.
- wears *
- carries
- flies
> ترتديه: [[wears]].
? Please ___ your passport to the desk. || من فضلك ___ جوازك إلى المكتب.
- bring *
- wear
- fly
> تُحضره معك وأنت قادم إلى المكان: [[bring]].
~~~

## القاعدة ٧: حقيبتي لم تصل

جملتان ووصف، مثل رسالة الاسترجاع:

~~~en Mona=f Clerk=m
Mona: Excuse me, my suitcase isn't here. || من فضلك، حقيبتي ليست هنا.
Clerk: I'm sorry. What does it look like? || آسف. ما شكلها؟
Mona: It's big and green, and my name is on it. || إنها كبيرة وخضراء، واسمي عليها.
Clerk: What's your flight number, please? || ما رقم رحلتكِ من فضلكِ؟
Mona: It's two oh four, from Cairo. || اثنان صفر أربعة، من القاهرة.
Clerk: Please fill in this form. Where is your hotel? || املئي هذه الاستمارة من فضلكِ. أين فندقكِ؟
~~~

[[What does it look like?]] = ما شكلها؟ والجواب بالصفات: الحجم، ثم اللون، ثم المادة: [[a big green plastic suitcase]].

~~~order Put the words in order. (رتّب الكلمات)
What / does / it / look / like? || ما شكلها؟
It's / a / big / green / plastic / suitcase. || إنها حقيبة سفر بلاستيكية خضراء كبيرة.
~~~

## مقارنة بالعربية

- «أجنبي» للشخص: [[a foreigner]] كلمة جافة قليلًا. والألطف: [[a visitor]]، أو اذكر بلده. و [[foreign]] صفة: [[a foreign language]]، [[foreign money]].
- [[strange]] = غريب (غير طبيعي)، لا أجنبي. [[a strange man]] رجل غريب أو مريب.
- «رحلة» بالعربية تقابلها ٣ كلمات: [[flight]] بالطائرة، و [[journey]] التنقّل من مكان إلى مكان، و [[trip]] الرحلة كلها ذهابًا وعودة.
- «حقيبة»: [[a bag]] أي حقيبة، و [[a suitcase]] حقيبة السفر.
- «الجمارك» = [[Customs]]، بـ [[s]] دائمًا.

## النطق

- **[[airport]]** /ˈeəpɔːt/ «إيَه‌پورت»: الـ [[r]] لا تُسمع، والـ p بنفخة.
- **[[passport]]** /ˈpɑːspɔːt/ «پاسپورت»: الحرفان p. في العامية المصرية يقال «باسبور»: إذا قلتها بالباء ودون [[t]] فسيصعب فهمها.
- **[[luggage]]** /ˈlʌɡɪdʒ/ «لَغِج»: آخرها مثل آخر [[orange]].
- **[[suitcase]]** /ˈsuːtkeɪs/: أولها مثل [[soup]]، لا «سويت».
- **[[flight]]** /flaɪt/ و **[[foreign]]** /ˈfɒrɪn/: الـ [[g]] لا تُنطق في الكلمتين. «فلايت»، «فورِن».
- **[[licence]]** /ˈlaɪsəns/ «لايسَنس»، والضغط على أولها. و **[[insurance]]** /ɪnˈʃɔːrəns/ بالشين.

## قلها بصوتك

~~~speak
Here's my passport. || تفضّل جوازي.
Can I carry this bag on the plane? || هل يمكنني أن آخذ هذه الحقيبة معي في الطائرة؟
I'm here on holiday for ten days. || أنا هنا في عطلة لعشرة أيام.
Which gate is the flight to Cairo? || من أي بوابة رحلة القاهرة؟
Excuse me, my suitcase isn't here. || من فضلك، حقيبتي ليست هنا.
~~~

## إملاء

~~~dictate
Can I see your passport, please?
f: My flight leaves at ten past seven.
She has two heavy suitcases.
f: Is this your luggage?
He speaks three foreign languages.
~~~

## استمع وأجب

~~~hear Agent=f Man=m
Agent: Is this your suitcase? || هل هذه حقيبتك؟
Man: No, it isn't. Mine is blue, and it's smaller. || لا. حقيبتي زرقاء، وهي أصغر.
? Which suitcase is the man's? || أي حقيبة للرجل؟
- the big blue one || الزرقاء الكبيرة
- the small blue one * || الزرقاء الصغيرة
- the small black one || السوداء الصغيرة

Agent: The flight to Istanbul is now at gate thirty. || رحلة إسطنبول الآن عند البوابة رقم ثلاثين.
? Which gate? || أي بوابة؟
- 3
- 13
- 30 *

Agent: How long is your holiday? || كم مدة عطلتك؟
? Choose the answer. || اختر الجواب.
- Two weeks. * || أسبوعان.
- Two suitcases. || حقيبتا سفر.
- At two o'clock. || في الساعة الثانية.
~~~

## من الحياة الحقيقية

~~~yt 0W6PymVdXVw I enjoy flying but airports are stressful: Real Easy English (BBC Learning English)
- **قبل التشغيل:** [[stressful]] = مُرهق للأعصاب. هل تحب المطارات أم لا؟ قل لماذا في جملة.
- **أثناء المشاهدة:** اكتب كل كلمة لها علاقة بالمطار تسمعها.
- **بعد المشاهدة:** انظر كم واحدة منها في بطاقات الدرس، وابحث عن معنى الباقي.
~~~`,
          deep: {
            why: R`في المطار تتكلم وأنت متوتر، ومع أناس مستعجلين. لذلك يجب أن تخرج الجمل دون تفكير. والموضوعان (الحقائب، ووثائق السفر) مكتوبان في قائمة موضوعات A1 عند Pearson و LanguageCert كليهما.`,
            how: R`لكل محطة جملة واحدة جاهزة: الشبّاك [[Here's my passport]]، والتفتيش [[Is this OK?]]، والجوازات [[I'm on holiday, ten days]]، والبوابة [[Is this the gate for Cairo?]] احفظها بترتيب المشي، لا كقائمة.`,
            when: R`[[luggage]] للحقائب كلها معًا وفي اللافتات. [[bag]] و [[suitcase]] عندما تعدّ أو تصف واحدة. و [[flight]] عندما تسأل عن موعد أو بوابة، و [[plane]] عندما تتكلم عن الطائرة نفسها.`,
            mistakes: R`- [[My luggages are heavy]]: [[My luggage is heavy]].
- [[I travel by flight]]: [[I fly]] أو [[I go by plane]].
- [[I arrive to London]]: [[I arrive in London]].
- [[I'm in holiday]]: [[I'm on holiday]].
- [[an insurance]]: [[insurance]] دون أداة.
- [[He wears two bags]]: [[He carries two bags]].
- [[my driving card]]: [[my driving licence]].
- أن تقول [[yes]] لسؤال لم تفهمه عند الجوازات. اطلب الإعادة.`
          },
          try: R`ضع حقيبة أمام الباب ومثّل الطريق: الشبّاك، والتفتيش، والجوازات، والبوابة. في كل محطة قل جملتها بصوت عالٍ وأنت تمشي.`,
          practice: [
            { lvl: 'سريع', t: R`**Put the signs in order. (رتّب اللافتات)** من دخولك المطار هنا حتى خروجك من المطار هناك: [[Baggage reclaim / Gate 7 / Check-in / Exit / Security / Passport control]]`,
              done: R`٦ لافتات بالترتيب`,
              sol: R`| | اللافتة | ماذا تفعل |
|---|---|---|
| 1 | [[Check-in]] | تسلّم الحقيبة الكبيرة |
| 2 | [[Security]] | التفتيش |
| 3 | [[Passport control]] | الجوازات |
| 4 | [[Gate 7]] | تصعد إلى الطائرة |
| 5 | [[Baggage reclaim]] | تأخذ حقيبتك في البلد الآخر |
| 6 | [[Exit]] | الخروج |

في مطارات كثيرة تأتي الجوازات **قبل** التفتيش، فإذا بدّلت ٢ و ٣ فجوابك صحيح أيضًا. المهم أن يكونا بين الشبّاك والبوابة. وفي البلد الآخر ستمرّ بالجوازات مرة أخرى قبل الحقائب.` },
            { lvl: 'سريع', t: R`**Choose much or many, is or are. (اختر much أو many، و is أو are)** (١) [[How … suitcases do you have?]] (٢) [[How … luggage do you have?]] (٣) [[My luggage … very heavy.]] (٤) [[Our bags … in the taxi.]] (٥) [[How … money do you have with you?]]`,
              done: R`الخمسة صحيحة، و [[luggage]] مفردة في المرتين`,
              sol: R`~~~en
How many suitcases do you have? || (١) كم حقيبة سفر معك؟ (تُعدّ)
How much luggage do you have? || (٢) كم من الأمتعة معك؟ (لا تُعدّ)
My luggage is very heavy. || (٣) أمتعتي ثقيلة جدًا. (luggage مفردة)
Our bags are in the taxi. || (٤) حقائبنا في سيارة الأجرة. (bags جمع)
How much money do you have with you? || (٥) كم من المال معك؟ (لا يُعدّ)
~~~` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[I want to see your luggages.]] (٢) [[We arrive to Madrid at midnight.]] (٣) [[She can't wear this heavy suitcase.]] (٤) [[I'm here in holiday.]] (٥) [[My fly is at seven.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
I want to see your luggage. || (١) أريد أن أرى أمتعتك. (دون s)
We arrive in Madrid at midnight. || (٢) نصل إلى مدريد في منتصف الليل. (مدينة: in)
She can't carry this heavy suitcase. || (٣) لا تستطيع أن تحمل حقيبة السفر الثقيلة هذه. (carry باليد)
I'm here on holiday. || (٤) أنا هنا في عطلة. (on holiday)
My flight is at seven. || (٥) رحلتي في السابعة. (الاسم flight)
~~~

وإذا كان المكان مطارًا لا مدينة، تغيّر الحرف: [[We arrive at the airport]].` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ رسالة شركة الطيران وأجب.`,
              done: R`٥ إجابات صحيحة`,
              sol: R`~~~read Your flight to Rome
Dear Mr Farouk, thank you for your booking. || عزيزي السيد فاروق، شكرًا على حجزك.
Flight 518. Cairo to Rome. Monday 8 June. || الرحلة ٥١٨. من القاهرة إلى روما. الاثنين ٨ يونيو.
Leaves: 14:30. Arrives: 17:00. || الإقلاع: ١٤:٣٠. الوصول: ١٧:٠٠.
Please be at the airport two hours before your flight. || من فضلك كن في المطار قبل رحلتك بساعتين.
Luggage: one suitcase (23 kilos) and one small bag. || الأمتعة: حقيبة سفر واحدة (٢٣ كيلوغرامًا) وحقيبة صغيرة.
Bring your passport and this email. Have a good flight! || أحضِر جوازك وهذه الرسالة. رحلة سعيدة!
? What time does he need to be at the airport? || متى يجب أن يكون في المطار؟
- 12:30 *
- 14:30
- 16:30
? How many bags can Mr Farouk take? || كم حقيبة يمكن أن يأخذ السيد فاروق؟
- one || حقيبة واحدة
- two * || حقيبتان
- three || ثلاث حقائب
? His suitcase is 25 kilos. Is that OK? || حقيبته ٢٥ كيلوغرامًا. هل هذا مقبول؟
- Yes, it is. || نعم.
- No, it's too heavy. * || لا، إنها ثقيلة أكثر من اللازم.
? What does he need to bring? || ماذا يجب أن يُحضر؟
- his passport and the email * || جوازه والرسالة
- his driving licence || رخصة قيادته
- a photo || صورة
? The flight is in the morning. || الرحلة في الصباح.
- True
- False *
~~~

**السؤال الأول يحتاج إلى حساب:** ١٤:٣٠ ناقص ساعتين = ١٢:٣٠. و 16:30 هو الفخ: أضفت بدل أن تطرح، لأنك لم تنتبه إلى [[before]].` },
            { lvl: 'تطبيق', t: R`**Complete the short answers. (أكمل الأجوبة القصيرة)** أنت أمام الموظف: (١) [[Where are you from?]] / [[I'm … Egypt.]] (٢) [[Is this your bag?]] / [[Yes, it … .]] (٣) [[Are you here for work?]] / [[No, I'm … holiday.]] (٤) [[How long is your holiday?]] / [[Two … .]] (أسبوعان) (٥) [[Do you have a return ticket?]] / [[Yes, I … . Here it is.]]`,
              done: R`٥ إجابات صحيحة، وتقولها بصوت عالٍ في أقل من ٣ ثوانٍ`,
              sol: R`~~~en
I'm from Egypt. || (١) أنا من مصر.
Yes, it is. || (٢) نعم، إنها حقيبتي.
No, I'm on holiday. || (٣) لا، أنا في عطلة.
Two weeks. || (٤) أسبوعان.
Yes, I do. Here it is. || (٥) نعم. تفضّل.
~~~

**لماذا هي قصيرة هكذا؟** السؤال بـ [[Is this]] جوابه [[it is]]، وبـ [[Are you]] جوابه [[I am]]، وبـ [[Do you]] جوابه [[I do]]. والمعلومة الزائدة تفتح سؤالًا زائدًا.` },
            { lvl: 'تحدي', t: R`**Write a conversation and fill in a form. (اكتب حوارًا واملأ استمارة)** ضاعت حقيبتك: وصلت ولم تجد حقيبتك. (١) اكتب حوارًا مع الموظف (١٠ أسطر على الأقل): الشكل، ورقم الرحلة، والعنوان، والهاتف. (٢) املأ استمارة البلاغ بـ ٦ خانات.`,
              done: R`وصف فيه حجم ولون ومادة بالترتيب، و ٦ خانات مملوءة ومطابقة للحوار`,
              sol: R`**نموذج:**

~~~en Tarek=m Clerk=f
Tarek: Excuse me. I can't find my suitcase. || من فضلكِ. لا أجد حقيبتي.
Clerk: I'm sorry. What's your flight number? || آسفة. ما رقم رحلتك؟
Tarek: It's five one eight, from Cairo. || خمسة واحد ثمانية، من القاهرة.
Clerk: What does your suitcase look like? || ما شكل حقيبتك؟
Tarek: It's a small black leather suitcase, and there's a red card on it. || حقيبة سفر جلدية سوداء صغيرة، وعليها بطاقة حمراء.
Clerk: Is your name on the card? || هل اسمك على البطاقة؟
Tarek: Yes, it is. Tarek Said. || نعم. طارق سعيد.
Clerk: Where is your hotel? || أين فندقك؟
Tarek: It's the King Hotel, 20 Park Road. || فندق كينغ، ٢٠ بارك رود.
Clerk: And your phone number, please? || ورقم هاتفك من فضلك؟
Tarek: It's 07700 900238. || 07700 900238.
Clerk: Thank you. We can bring it to your hotel tomorrow. || شكرًا. يمكننا أن نُحضرها إلى فندقك غدًا.
~~~

| [[Form]] | |
|---|---|
| [[Name]] | Tarek Said |
| [[Flight number]] | 518 |
| [[Suitcase]] | [[small, black, leather]] |
| [[Hotel]] | King Hotel |
| [[Address]] | 20 Park Road |
| [[Phone]] | 07700 900238 |

**راجع ترتيب الصفات:** الحجم ([[small]]) + اللون ([[black]]) + المادة ([[leather]]) + الشيء. و «لا أجد» = [[I can't find]]، بالمضارع، دون ماضٍ.

| قيّم نفسك | ✓ |
|---|---|
| ١٠ أسطر على الأقل، وفيها الشكل ورقم الرحلة والعنوان والهاتف | |
| الصفات بالترتيب: الحجم ثم اللون ثم المادة | |
| [[I can't find]] بالمضارع | |
| الخانات الست مطابقة لما في الحوار | |

**نصيحة حقيقية:** صوّر حقيبتك قبل أن تسافر. الصورة تجيب عن نصف هذه الأسئلة.` },
          ],
          ref: [
            { t: "Functions and Notions A1 (Breakthrough): Travel، luggage and documents", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "Cambridge Grammar: At, on and in (place)", url: "https://dictionary.cambridge.org/grammar/british-grammar/at-on-and-in-place" },
            { t: "British Council LearnEnglish: Countable and uncountable nouns", url: "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/nouns-countable-uncountable" },
          ]
        },
        {
          cmd: "I'd like a single room",
          title: "حجز فندق",
          pre: ["ena1/Could we have the bill, please?", "ena1/My birthday is in May", "ena1/At the airport"],
          desc: R`تحجز غرفة في مكالمة أو رسالة بريد إلكتروني: [[I'd like a single room for three nights, please.]] وتسأل هل الإفطار ضمن السعر: [[with breakfast / without breakfast]]. وتقرأ ورقة مواعيد الفندق، وتترك رسالة على الطاولة: [[At the market. Back at 5.]]`,
          teach: R`## الموقف

ستقيم ٣ ليالٍ في مدينة لا تعرفها. تتصل بالفندق وتحجز. وعندما وصلت، وجدت ورقة على الباب فيها مواعيد الطعام، وصديقك نائم وأنت ذاهب إلى السوق.

## استمع: أحجز بالهاتف

~~~en Receptionist=f Youssef=m
Receptionist: Good evening, River Hotel. How can I help you? || مساء الخير، فندق ريفر. كيف يمكنني مساعدتك؟
Youssef: Hello. I'd like to book a single room, please. || مرحبًا. أريد أن أحجز غرفة لشخص واحد من فضلكِ.
Receptionist: When would you like to come? || متى تودّ أن تأتي؟
Youssef: On Friday the twelfth of June, for three nights. || يوم الجمعة الثاني عشر من يونيو، لثلاث ليالٍ.
Receptionist: Yes, we have a room. It's eighty pounds a night. || نعم، لدينا غرفة. سعرها ثمانون جنيهًا لليلة.
Youssef: Is that with breakfast? || هل هذا مع الإفطار؟
Receptionist: Yes, it is. Without breakfast, it's seventy. || نعم. ودون إفطار سبعون.
Youssef: With breakfast, please. And is there a pool? || مع الإفطار من فضلكِ. وهل يوجد مسبح؟
Receptionist: Yes, there is. It's free for our guests. || نعم، يوجد. وهو مجاني لضيوفنا.
~~~

## استمع: الفندق ممتلئ

~~~en Kate=f Man=m
Kate: Hello. Do you have a double room for tonight? || مرحبًا. هل لديكم غرفة لشخصين الليلة؟
Man: I'm sorry, the hotel is full. || آسف، الفندق ممتلئ.
Kate: Are you sure? || هل أنت متأكد؟
Man: Yes, I'm sure. It's the summer holidays, and there are a lot of tourists in town. || نعم، متأكد. إنها العطلة الصيفية، وفي المدينة سيّاح كثيرون.
Kate: Is there another place near here? || هل يوجد مكان آخر قريب من هنا؟
Man: There's a camp site near the lake. It's half empty today. || يوجد مخيّم قرب البحيرة. نصفه فارغ اليوم.
Kate: But I don't have a tent! || لكن ليس لديّ خيمة!
Man: That's OK. They have tents there. || لا مشكلة. لديهم خيام هناك.
~~~

~~~order Put the words in order. (رتّب الكلمات)
Do / you / have / a / double / room? || هل لديكم غرفة لشخصين؟
I / don't / have / a / tent. || ليس لديّ خيمة.
It's / half / empty / today. || نصفه فارغ اليوم.
~~~

## الكلمات

~~~words الحجز
a hotel, hotels | فندق | Our hotel is near the beach. | فندقنا قريب من الشاطئ.
a single room, single rooms | غرفة لشخص واحد | A single room is sixty pounds. | سعر الغرفة لشخص واحد ستون جنيهًا.
a double room, double rooms | غرفة لشخصين (بسرير كبير) | We'd like a double room, please. | نريد غرفة لشخصين من فضلك.
book (a room) | يحجز | Can I book a room for two nights? | هل يمكنني حجز غرفة لليلتين؟
stay | يقيم (في فندق أو عند شخص) | We always stay at this hotel. | نقيم دائمًا في هذا الفندق.
with | بـ، مع | m: I'd like a room with a bath. | أريد غرفة فيها حوض استحمام.
without | دون، بلا | Coffee without sugar, please. | قهوة دون سكر من فضلك.
~~~

~~~words المكان والإجازة
a pool, pools | حمّام سباحة | The children are in the pool. | الأطفال في حمّام السباحة.
a tent, tents | خيمة | Our tent is big enough for four. | خيمتنا تتّسع لأربعة أشخاص.
a camp site, camp sites | مكان تخييم | The camp site is next to a river. | مكان التخييم بجانب نهر.
a holiday, holidays | إجازة، عطلة | I'm on holiday this week. | أنا في إجازة هذا الأسبوع.
a vacation, vacations | إجازة (أمريكي) | She's on vacation this week. | إنها في إجازة هذا الأسبوع.
a tourist, tourists | سائح | There are many tourists in Luxor in winter. | يوجد سيّاح كثيرون في الأقصر في الشتاء.
~~~

~~~words صفات
full | ممتلئ | The hotel is full this weekend. | الفندق ممتلئ في عطلة نهاية هذا الأسبوع.
empty | فارغ (ليس فيه شيء) | My glass is empty. | كوبي فارغ.
sure | متأكد | Are you sure about the date? | هل أنت متأكد من التاريخ؟
~~~

## القاعدة ١: جملة الحجز: غرفة + كم ليلة + من متى

| البداية | الغرفة | المدة | التاريخ |
|---|---|---|---|
| [[I'd like]] | [[a single room]] | [[for two nights]] | [[from the third of May.]] |
| [[I'd like to book]] | [[a double room]] | [[for a week]] | [[from Monday, please.]] |

~~~en
I'd like a single room for two nights, please. || أريد غرفة لشخص واحد لليلتين من فضلك.
I'd like to book a room from Monday to Thursday. || أريد أن أحجز غرفة من الاثنين إلى الخميس.
Do you have a room for tonight? || هل لديكم غرفة الليلة؟
How much is it a night? || كم سعرها لليلة؟
~~~

- المدة بـ [[for]]: [[for three nights]]. وتُعدّ **الليالي** لا الأيام: من الجمعة إلى الاثنين = ٣ ليالٍ.
- بعد [[I'd like]] يأتي اسم مباشرة، أو [[to]] + فعل: [[I'd like a room / I'd like to book a room]]. ودون [[to]] خطأ: [[I'd like book]].
- «الليلة بـ …» = [[… a night]]، مثل [[a kilo]] التي تعلّمتها في الأسعار.

أنواع الغرف:

| | |
|---|---|
| [[a single room]] | سرير واحد لشخص واحد |
| [[a double room]] | سرير كبير لشخصين |
| [[a twin room]] | سريران منفصلان |
| [[a family room]] | لأب وأم وأولاد |

**فخ:** إذا كنت أنت وصديقك، فاطلب [[a twin room]]. في [[double]] ستجدان غالبًا سريرًا واحدًا.

~~~fill Complete the sentences. (أكمل الجمل)
I'd like [to] book a double room. || أريد أن أحجز غرفة لشخصين.
We'd like a twin room [for] five nights. || نريد غرفة بسريرين لخمس ليالٍ.
The room is sixty pounds [a/per] night. || سعر الغرفة ستون جنيهًا لليلة.
From Friday to Monday is three [nights]. || من الجمعة إلى الاثنين ثلاث ليالٍ.
~~~

## القاعدة ٢: with و without: هل هو ضمن السعر أم لا؟

| | |
|---|---|
| [[a room with a bath]] | غرفة **فيها** حوض استحمام |
| [[a room without a bath]] | غرفة **دون** حوض استحمام |
| [[with breakfast]] | الإفطار ضمن السعر |
| [[without breakfast]] | الإفطار خارج السعر |

~~~en
Is that with breakfast or without breakfast? || هل هذا مع الإفطار أم دونه؟
I'd like a room with a big window. || أريد غرفة فيها نافذة كبيرة.
I never go on holiday without my camera. || لا أسافر في عطلة أبدًا دون الكاميرا.
I'm here with my wife and our two children. || أنا هنا مع زوجتي وطفلينا.
~~~

في [[without]] النفي جاهز، فلا تضف [[no]] ولا [[not]]: [[without no breakfast]] خطأ. والاسم الذي يُعدّ بعدها يأخذ [[a]]: [[without a car]]، لا [[without car]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I don't eat breakfast. A room ___ breakfast, please. || لا آكل الإفطار. غرفة ___ إفطار من فضلك.
- without *
- with
- by
> لا يريد الإفطار: [[without]].
? We want to swim. Is there a hotel ___ a pool? || نريد أن نسبح. هل يوجد فندق ___ مسبح؟
- with *
- without
- by
> يريد مسبحًا: [[with]].
? I'd like a room without ___ window. || أريد غرفة دون نافذة.
- a *
- no
- not
> [[without]] فيها النفي، والاسم الذي يُعدّ يأخذ [[a]].
~~~

## القاعدة ٣: full و empty و free

| الكلمة | المعنى | مثال |
|---|---|---|
| [[full]] | ممتلئ | [[The bus is full.]] |
| [[full of]] | ممتلئ بـ | [[The bag is full of books.]] |
| [[empty]] | ليس فيه شيء ولا أحد | [[The pool is empty.]] |
| [[half full / half empty]] | نصفه | [[The glass is half full.]] |
| [[free]] | لم يحجزه أحد | [[Is this seat free?]] |

«فاضي» في العامية المصرية لها كل هذه المعاني. **مقعد** شاغر: [[free]]. **ثلاجة** فارغة: [[empty]]. **أنا** غير مشغول: [[I'm free]]. و [[I'm full]] تعلّمتها في درس الطعام: شبعت.

~~~en
The suitcase is full of clothes. || الحقيبة ممتلئة بالملابس.
The streets are empty on Friday morning. || الشوارع فارغة صباح الجمعة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The fridge is ___. There's no food. || الثلاجة ___. لا يوجد طعام.
- empty *
- free
- full
> لا شيء فيها: [[empty]].
? The bag is full ___ books. || الحقيبة ممتلئة بالكتب.
- of *
- from
- by
> [[full of]] = ممتلئ بـ.
? I'm ___ on Saturday. Let's go to the beach. || أنا ___ يوم السبت. هيا نذهب إلى الشاطئ.
- free *
- empty
- full
> الشخص غير المشغول: [[free]].
~~~

## القاعدة ٤: stay و live و sit

| الفعل | متى |
|---|---|
| [[stay]] | تقيم مدة ثم ترحل: [[I stay at a hotel.]] |
| [[live]] | تسكن: [[I live in Cairo.]] |
| [[sit]] | تجلس على كرسي: [[Sit down, please.]] |

«أقيم في فندق» = [[staying at a hotel]]. وإذا قلت [[I'm sitting in a hotel]] فأنت جالس على كرسي في الاستقبال. و «عند»: [[I stay with my uncle]] = أقيم عند عمي. [[with]] للشخص، و [[at]] للمكان (وتصح [[in]] أيضًا: [[stay in a hotel]]).

~~~fill Complete the sentences. (أكمل الجمل)
My parents [live] in Alexandria. || يسكن والداي في الإسكندرية.
Please [sit] down. || اجلس من فضلك.
In summer I [stay] with my uncle in Aswan. || في الصيف أقيم عند عمي في أسوان.
We stay [at/in] the Sun Hotel. || نقيم في فندق الشمس.
~~~

## القاعدة ٥: الإجازات

| | |
|---|---|
| [[on holiday]] | في إجازة: [[I'm on holiday.]] |
| [[go on holiday]] | يسافر في إجازة: [[We go on holiday in July.]] |
| [[the summer holidays]] | إجازة الصيف (المدارس) |
| [[a public holiday]] | إجازة رسمية |
| [[a day off]] | يوم إجازة من العمل |

~~~en
Where do you usually go on holiday? || إلى أين تسافر عادةً في الإجازة؟
We go to the beach for a week in August. || نذهب إلى الشاطئ أسبوعًا في أغسطس.
Have a great holiday! || إجازة سعيدة!
~~~

**[[on]] لا [[in]]:** [[I'm in holiday]] خطأ يأتي من «**في** إجازة». وبالأمريكية [[on vacation]] بالحرف نفسه. و [[holiday]] ليست «العيد» بالضبط: العيد نفسه [[a festival]]، ويوم إجازته [[a public holiday]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? We go ___ holiday every summer. || نسافر ___ إجازة كل صيف.
- on *
- in
- at
> [[go on holiday]].
? I don't work on Fridays. Friday is my ___. || لا أعمل أيام الجمعة. الجمعة ___.
- day off *
- holiday
- vacation
> يوم الراحة من العمل كل أسبوع: [[a day off]]. أما [[holiday]] فإجازة أطول أو سفر.
? Schools are closed. It's the summer ___. || المدارس مغلقة. إنها ___ الصيف.
- holidays *
- day off
- tourists
> إجازة المدارس: [[the summer holidays]].
~~~

## القاعدة ٦: تقرأ ورقة الفندق

هذه الورقة على ظهر باب أي غرفة. والمعيار في A1 أن تعرف منها **مواعيد الطعام** دون أن تنزل وتسأل:

| [[River Hotel]] | |
|---|---|
| [[Breakfast]] | 7:00 – 10:00 ([[Saturday and Sunday: 8:00 – 11:00]]) |
| [[Lunch]] | 12:30 – 14:30 |
| [[Dinner]] | 18:30 – 21:30 |
| [[Pool]] | 9:00 – 20:00, [[no children without an adult]] |
| [[Check-out]] | 11:00 |
| [[Reception]] | [[24 hours. Call 0.]] |

~~~en
What time is breakfast? || متى الإفطار؟
It's from seven to ten. || من السابعة إلى العاشرة.
On Sunday, breakfast starts at eight. || يوم الأحد يبدأ الإفطار في الثامنة.
You can have dinner until half past nine. || يمكنك أن تتعشّى حتى التاسعة والنصف.
~~~

اقرأ ما بين الأقواس والسطور الصغيرة: فيها الاستثناء (السبت والأحد هنا)، وهو الذي يوقع الناس. و [[Check-out 11:00]] = تترك الغرفة قبل الحادية عشرة صباحًا، لا مساءً.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's Saturday. Breakfast starts at ___. || اليوم السبت. يبدأ الإفطار في …
- 8:00 *
- 7:00
- 10:00
> السبت والأحد بين القوسين: 8:00 – 11:00.
? You can swim until ___. || يمكنك أن تسبح حتى …
- 20:00 *
- 21:30
- 11:00
> سطر [[Pool]]: 9:00 – 20:00.
? Check-out is at ___. || موعد مغادرة الغرفة في …
- 11:00 *
- 10:00
- 14:30
> سطر [[Check-out]]: 11:00.
~~~

## القاعدة ٧: تترك رسالة: أين ذهبت ومتى تعود

صديقك نائم وأنت خارج. الرسالة شيئان: **أين أنا + متى أعود**. ويمكنك أن تحذف [[I'm]]:

~~~en رسالة على الطاولة
m: Hi Ben, || مرحبًا يا بن،
m: I'm at the market. Back at 5. || أنا في السوق. أعود في الخامسة.
m: The key is at reception. || المفتاح في الاستقبال.
m: See you later! Sam || أراك لاحقًا! سام
~~~

| تريد أن تقول | تكتب |
|---|---|
| أنا في السوق، وأعود في الخامسة | [[At the market. Back at 5.]] |
| عند المسبح | [[At the pool.]] |
| أعود بعد ساعة | [[Back in an hour.]] |
| لا تنتظرني على العشاء | [[Don't wait for me for dinner.]] |

[[Back at 5]] = أعود **في الساعة** الخامسة. و [[Back in 5 minutes]] = أعود **بعد** خمس دقائق، وهذه توضع على أبواب المتاجر. و [[I'm in the market]] مقبولة، لكن [[at]] أشهر عندما تقصد أنك ذهبت إليه لتقضي شيئًا.

~~~fill Complete the notes. (أكمل الرسائل)
Back [in] ten minutes. || أعود بعد عشر دقائق.
At the cinema. Back [at] 8. || في السينما. أعود في الثامنة.
[At] the pool with the children. || عند المسبح مع الأطفال.
~~~

## القاعدة ٨: متأكد أم لا

~~~en
Are you sure? || هل أنت متأكد؟
Yes, I'm sure. || نعم، متأكد.
I'm not sure about the time. || لست متأكدًا من الموعد.
Sure! No problem. || طبعًا! لا مشكلة.
~~~

[[Sure!]] وحدها = طبعًا، حسنًا: جواب عن طلب. و [[I'm not sure]] جواب مهذّب بدل [[I don't know]] عندما تشكّ.

~~~order Put the words in order. (رتّب الكلمات)
Are / you / sure? || هل أنت متأكد؟
I'm / not / sure / about / the / date. || لست متأكدًا من التاريخ.
~~~

## مقارنة بالعربية

- «غرفة **بـ** حمّام» = [[a room with a bathroom]]. الباء التي تعني «فيها» هي [[with]]، أما باء المواصلات فهي [[by]].
- «حمّام سباحة» = [[a pool]]. و «حمّام» = [[a bathroom]].
- «سنجل» و «دبل» مستعملتان في العربية أيضًا، لكن «دبل» في كثير من البلاد العربية قد تعني سريرين. أما في الإنجليزية فهي غالبًا سرير واحد كبير.
- «كامبنج» = [[camping]] للنشاط، و [[a camp site]] للمكان. [[a camping]] خطأ.
- [[book]] كتاب، و [[book]] يحجز. النطق نفسه، ومكان الكلمة في الجملة يوضّح: [[I'd like to book…]]

## النطق

- **[[hotel]]** /həʊˈtel/ «هَوْتِل»: الضغط على المقطع **الثاني**.
- **[[full]]** /fʊl/ قصيرة، و [[fool]] /fuːl/ طويلة ومعناها أحمق. و **[[pool]]** /puːl/ طويلة: انتبه من [[The hotel is fool]].
- **[[single]]** /ˈsɪŋɡəl/ «سِنغَل»، و **[[double]]** /ˈdʌbəl/ «دَبَل».
- **[[tourist]]** /ˈtʊərɪst/ «تورِست». و **[[sure]]** /ʃɔː/ «شو» دون راء، وبالشين لا بالسين.
- **[[empty]]** /ˈempti/: الـ p خفيفة جدًا، وبعض الناس يحذفها.
- **[[holiday]]** /ˈhɒlɪdeɪ/ «هوليداي»، والضغط على أولها.

## قلها بصوتك

~~~speak
I'd like to book a single room, please. || أريد أن أحجز غرفة لشخص واحد من فضلك.
Is that with breakfast? || هل هذا مع الإفطار؟
How much is it a night? || كم سعرها لليلة؟
I'm on holiday with my family. || أنا في إجازة مع عائلتي.
Are you sure the hotel is full? || هل أنت متأكد أن الفندق ممتلئ؟
~~~

## إملاء

~~~dictate
We'd like a double room for two nights.
f: Is there a pool in the hotel?
The camp site is full this weekend.
f: I never travel without my phone.
There are a lot of tourists in summer.
~~~

## استمع وأجب

~~~hear Woman=f Man=m
Man: A room with breakfast is ninety pounds. Without breakfast, it's eighty. || الغرفة مع الإفطار بتسعين جنيهًا. ودون إفطار بثمانين.
Woman: Without breakfast, please. || دون إفطار من فضلك.
? How much does she pay? || كم تدفع؟
- £80 *
- £90
- £170

Woman: Do you have a room for Saturday? || هل لديكم غرفة يوم السبت؟
Man: I'm sorry, we're full on Saturday, but we have a room on Sunday. || آسف، الفندق ممتلئ يوم السبت، لكن لدينا غرفة يوم الأحد.
? When is there a free room? || متى توجد غرفة شاغرة؟
- on Saturday || يوم السبت
- on Sunday * || يوم الأحد

Man: Where do you stay in Alexandria? || أين تقيمين في الإسكندرية؟
? Choose the answer. || اختر الجواب.
- With my aunt. * || عند خالتي.
- With my car. || بسيارتي.
- For two weeks. || أسبوعين.
~~~

## من الحياة الحقيقية

~~~yt 05sSUfr4NcY Booking a hotel room: English at Work (BBC Learning English)
- **قبل التشغيل:** اكتب ٤ معلومات سيسألك عنها أي فندق.
- **أثناء المشاهدة:** لا تتوقف عند كل كلمة. استمع إلى جمل الحجز فقط، واكتب اثنتين منها.
- **بعد المشاهدة:** ضع بياناتك أنت مكان التواريخ والغرفة، وقلها بصوت عالٍ.
~~~`,
          deep: {
            why: R`حجز الفندق أكثر مكالمة تخيف الناس، وهو في الحقيقة ٤ معلومات: أي غرفة، وكم ليلة، ومن متى، وباسم من. و «يفهم معلومات الفندق الأساسية، مثل مواعيد الطعام» و «يترك رسالة: إلى أين ذهب ومتى يعود» كلاهما من معايير CEFR لـ A1.`,
            how: R`قبل المكالمة اكتب ٤ أشياء على ورقة: [[single / 3 nights / 12 June / with breakfast]]. وقلها بالترتيب. وفي الآخر كرّر: [[So, a single room for three nights, from the twelfth of June.]] إذا كان هناك خطأ، فسيظهر هنا دون خسارة.`,
            when: R`[[I'd like to book]] عندما تكون قد قرّرت. [[Do you have a room for…?]] عندما لا تزال تسأل. و [[with / without]] لأي شيء قد يكون ضمن السعر: الإفطار، والحمّام، والتكييف.`,
            mistakes: R`- [[I'd like book a room]]: [[I'd like to book a room]].
- [[since three nights]] أو [[three night]]: [[for three nights]].
- [[I'm in holiday]]: [[I'm on holiday]].
- [[without car]]: [[without a car]].
- [[The hotel is complete]]: [[The hotel is full]].
- [[I sit in a hotel]] وأنت تقصد أنك تبيت فيه: [[I stay at a hotel]].
- [[Is this seat empty?]] وأنت تقصد «هل حجزه أحد؟»: [[Is this seat free?]]
- [[Back after one hour]] في رسالة: [[Back in an hour]].`
          },
          try: R`اكتب اليوم رسالة حقيقية لأهل بيتك بالإنجليزية وعلّقها على الثلاجة وأنت خارج: [[At work. Back at 6.]] وغيّر المكان والساعة كل يوم.`,
          practice: [
            { lvl: 'سريع', t: R`**Complete with with or without. (أكمل بـ with أو without)** (١) [[I can't see … my glasses.]] (٢) [[A room … a bath is nice in winter.]] (٣) [[I don't eat meat. A pizza … meat, please.]] (٤) [[She never goes out … her phone.]] (٥) [[We'd like a hotel … a pool, because the children want to swim.]]`,
              done: R`٢ [[with]] و ٣ [[without]]`,
              sol: R`~~~en
I can't see without my glasses. || (١) لا أرى دون نظارتي.
A room with a bath is nice in winter. || (٢) الغرفة التي فيها حوض استحمام جميلة في الشتاء.
I don't eat meat. A pizza without meat, please. || (٣) لا آكل اللحم. بيتزا دون لحم من فضلك.
She never goes out without her phone. || (٤) لا تخرج أبدًا دون هاتفها. (never نفي، و without كما هي)
We'd like a hotel with a pool, because the children want to swim. || (٥) نريد فندقًا فيه مسبح، لأن الأطفال يريدون أن يسبحوا.
~~~` },
            { lvl: 'سريع', t: R`**Put the words in order. (رتّب الكلمات)** (١) [[a / book / I'd / like / room / to / double]] (٢) [[nights / for / three / please]] (٣) [[breakfast / is / with / that / ?]] (٤) [[full / hotel / is / the / sorry]] (٥) [[without / a / never / map / travels / he]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
I'd like to book a double room. || (١) أريد أن أحجز غرفة لشخصين.
For three nights, please. || (٢) لثلاث ليالٍ من فضلك.
Is that with breakfast? || (٣) هل هذا مع الإفطار؟
Sorry, the hotel is full. || (٤) آسف، الفندق ممتلئ.
He never travels without a map. || (٥) لا يسافر أبدًا دون خريطة.
~~~

**ترتيبات أخرى مقبولة:** في (٢) [[Please, for three nights]] مفهومة، لكن [[please]] في الآخر أشهر. وفي (٤) [[The hotel is full, sorry]] صحيحة أيضًا.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[I'd like book a room since two nights.]] (٢) [[We are in holiday in Aswan.]] (٣) [[I want a room without no window.]] (٤) [[I sit at my grandmother in summer.]] (يقصد أنه يقيم عندها) (٥) [[The bus is full from tourists.]]`,
              done: R`٥ جمل صحيحة، والأولى فيها تصحيحان`,
              sol: R`~~~en
I'd like to book a room for two nights. || (١) أريد أن أحجز غرفة لليلتين. (to، والمدة بـ for)
We are on holiday in Aswan. || (٢) نحن في إجازة في أسوان. (on holiday)
I want a room without a window. || (٣) أريد غرفة دون نافذة. (without وحدها نفي)
I stay with my grandmother in summer. || (٤) أقيم عند جدتي في الصيف. (stay with + شخص)
The bus is full of tourists. || (٥) الحافلة ممتلئة بالسيّاح. (full of)
~~~` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ ورقة الفندق وأجب.`,
              done: R`٥ إجابات صحيحة`,
              sol: R`~~~read Lake Hotel: welcome!
Breakfast: 6:30 to 9:30. On Sunday: 8:00 to 10:30. || الإفطار: من ٦:٣٠ إلى ٩:٣٠. يوم الأحد: من ٨:٠٠ إلى ١٠:٣٠.
Dinner: 7:00 to 10:00. Please book your table before 5:00. || العشاء: من ٧:٠٠ إلى ١٠:٠٠. احجز طاولتك قبل الخامسة من فضلك.
The pool is on the fifth floor. It is closed on Monday. || المسبح في الطابق الخامس. وهو مغلق يوم الاثنين.
Please leave your room before 11:00 on your last day. || اترك غرفتك قبل ١١:٠٠ في يومك الأخير من فضلك.
Do you need a taxi? Ask at reception. || هل تحتاج إلى سيارة أجرة؟ اسأل في الاستقبال.
? It's Sunday, 7:15 in the morning. Can you have breakfast? || اليوم الأحد، والساعة ٧:١٥ صباحًا. هل يمكنك أن تتناول الإفطار؟
- Yes, you can. || نعم.
- No, you can't. * || لا.
? You want dinner at 8:00. What do you do at 4:00? || تريد العشاء في الثامنة. ماذا تفعل في الرابعة؟
- I book a table. * || أحجز طاولة.
- I go to the restaurant. || أذهب إلى المطعم.
- I leave my room. || أترك غرفتي.
? Which day is bad for swimming? || أي يوم لا يصلح للسباحة؟
- Sunday || الأحد
- Monday * || الاثنين
- Friday || الجمعة
? On your last day, you can stay in the room until 2:00 in the afternoon. || في يومك الأخير يمكنك أن تبقى في الغرفة حتى الثانية بعد الظهر.
- True
- False *
? You need a taxi. Where do you ask? || تحتاج إلى سيارة أجرة. أين تسأل؟
- at reception * || في الاستقبال
- at the pool || عند المسبح
- at the bus stop || عند موقف الحافلات
~~~

**السؤال الأول هو الفخ:** ‏7:15 داخل مواعيد الأيام العادية، لكن اليوم **الأحد**. الاستثناء يأتي دائمًا في وسط السطر أو آخره.` },
            { lvl: 'تطبيق', t: R`**Complete the notes. (أكمل الرسائل)** (١) ذاهب إلى السوق وتعود في السادسة: [[… the market. Back … 6.]] (٢) عند المسبح، والمفتاح معك: [[I'm … the pool. I … the key.]] (٣) في الصيدلية، وتعود بعد ربع ساعة: [[At the chemist. Back … fifteen minutes.]]`,
              done: R`٥ فراغات صحيحة، وتعرف الفرق بين [[at]] و [[in]] بعد [[Back]]`,
              sol: R`~~~en
At the market. Back at 6. || (١) في السوق. أعود في السادسة.
I'm at the pool. I have the key. || (٢) أنا عند المسبح. المفتاح معي.
At the chemist. Back in fifteen minutes. || (٣) في الصيدلية. أعود بعد خمس عشرة دقيقة.
~~~

**لماذا:** [[Back at 6]] ساعة، و [[Back in fifteen minutes]] مدة. إذا كتبت [[Back at fifteen minutes]] فلن يعرف القارئ متى تعود. والمكان في الرسالة بـ [[at]]: [[at the market]]، [[at the pool]].` },
            { lvl: 'تحدي', t: R`**Write an email to a hotel. (اكتب رسالة إلى فندق)** اكتب رسالة بريد إلكتروني إلى فندق (من ٣٠ إلى ٥٠ كلمة): نوع الغرفة، وكم ليلة، ومن متى، ومع الإفطار أم لا، وسؤالين عن الفندق. ثم اكتب ردّ الفندق مع السعر الكلي محسوبًا.`,
              done: R`معلومات الحجز الأربع، وسؤالان، وعدد الكلمات بين ٣٠ و ٥٠، وسعر كلي صحيح`,
              sol: R`**نموذج:**

~~~en الرسالة (٤٤ كلمة)
f: Dear Sir or Madam, || السادة الكرام،
f: I'd like to book a double room for four nights, from the second of August. || أودّ أن أحجز غرفة لشخصين لأربع ليالٍ، من الثاني من أغسطس.
f: We'd like breakfast too, please. || ونريد الإفطار أيضًا من فضلكم.
f: Is there a pool? And how far is the hotel from the beach? || هل يوجد مسبح؟ وكم يبعد الفندق عن الشاطئ؟
f: Thank you for your help. Layla Nabil || شكرًا على مساعدتكم. ليلى نبيل
~~~

~~~en ردّ الفندق
m: Dear Ms Nabil, thank you for your email. || عزيزتي السيدة نبيل، شكرًا على رسالتك.
m: We have a double room with breakfast for ninety pounds a night. || لدينا غرفة لشخصين مع الإفطار بتسعين جنيهًا لليلة.
m: That's three hundred and sixty pounds for four nights. || المجموع ثلاثمئة وستون جنيهًا لأربع ليالٍ.
m: There is a pool, and we are two hundred metres from the beach. || يوجد مسبح، ونحن على بعد مئتي متر من الشاطئ.
~~~

**الحساب:** ٩٠ × ٤ = ٣٦٠.

| قيّم نفسك | ✓ |
|---|---|
| [[I'd like to book]] بـ [[to]] | |
| [[for]] للمدة، و [[from]] للبداية | |
| التاريخ بـ [[the]] و [[of]] إذا كتبته بالحروف | |
| السؤالان بترتيب صحيح: [[Is there]]، و [[How far is]] | |
| الكلمات من ٣٠ إلى ٥٠ | |

من ٣٠ إلى ٥٠ كلمة هو طول المراسلة نفسه في Pearson Section 8.` },
          ],
          ref: [
            { t: "Cambridge Grammar: With", url: "https://dictionary.cambridge.org/grammar/british-grammar/with" },
            { t: "Cambridge Grammar: Without", url: "https://dictionary.cambridge.org/grammar/british-grammar/without" },
            { t: "Cambridge Grammar: Would like", url: "https://dictionary.cambridge.org/grammar/british-grammar/would-like" },
            { t: "CEFR Companion volume: Reading for orientation، و Notes, messages and forms، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
        {
          cmd: "You mustn't park here",
          title: "اللافتات والقواعد: must و have to",
          pre: ["ena1/Open your book, please", "ena1/Can I have a coffee, please?", "ena1/A return ticket to York, please"],
          desc: R`تقول «يجب»: [[I have to get up at six. / You must stop here.]] و «ممنوع»: [[You mustn't park here.]] و «ليس ضروريًا»: [[You don't have to pay.]] وتستأذن وتوافق وترفض بأدب، وتقرأ أي لافتة في الشارع وتشرحها لمن معك.

أهم سطر في الدرس: [[mustn't]] = **ممنوع**، و [[don't have to]] = **ليس ضروريًا**. في العامية المصرية تظهر كلمة «لازم» في الاثنين، لكنهما في الإنجليزية متعاكستان تقريبًا.`,
          teach: R`## الموقف

أوقفت السيارة ونزلت، فوجدت امرأة تشير لك إلى لافتة. وبعد ساعة في المتحف، تريد أن تصوّر ولا تعرف هل هذا مسموح أم لا. القواعد حولك في كل مكان، ومكتوبة في كلمتين.

## استمع: الوقوف ممنوع

~~~en Woman=f Leo=m
Woman: Excuse me, you mustn't park here. || من فضلك، ممنوع أن تركن هنا.
Leo: Oh, sorry! Why not? || آه، آسف! لماذا؟
Woman: Look at the sign. This is a bus stop. || انظر إلى اللافتة. هذا موقف حافلات.
Leo: Where can I park, then? || أين يمكنني أن أركن إذن؟
Woman: You can park behind the supermarket. || يمكنك أن تركن خلف السوبرماركت.
Leo: Do I have to pay? || هل يجب أن أدفع؟
Woman: You have to pay until six o'clock. After six, you don't have to pay. || يجب أن تدفع حتى الساعة السادسة. وبعد السادسة لا يلزمك أن تدفع.
Leo: Great. Thank you for your help! || رائع. شكرًا على مساعدتك!
~~~

## استمع: في المتحف

~~~en Sam=m Guide=f
Sam: Excuse me, can I take photos in here? || من فضلكِ، هل يمكنني أن أصوّر هنا؟
Guide: Yes, of course. || نعم، طبعًا.
Sam: And can I bring my coffee in? || وهل يمكنني أن أدخل بقهوتي؟
Guide: No, I'm sorry, you can't. No food or drink, please. || لا، آسفة، لا يمكنك. ممنوع الطعام والشراب من فضلك.
Sam: OK. Do I have to leave my bag here? || حسنًا. هل يجب أن أترك حقيبتي هنا؟
Guide: No, you don't. It's only a small one. || لا، ليس ضروريًا. إنها حقيبة صغيرة فقط.
Sam: Thank you. Which door do I use? || شكرًا. من أي باب أدخل؟
Guide: That one. Pull, don't push! And be careful, the floor is wet. || ذلك الباب. اسحب، لا تدفع! وانتبه، الأرض مبلّلة.
~~~

~~~order Put the words in order. (رتّب الكلمات)
Do / I / have / to / leave / my / bag / here? || هل يجب أن أترك حقيبتي هنا؟
Which / door / do / I / use? || من أي باب أدخل؟
Be / careful, / the / floor / is / wet. || انتبه، الأرض مبلّلة.
~~~

## الكلمات

~~~words القواعد
must | يجب (قاعدة، أو أمر مهم جدًا) | You must be quiet in the library. | يجب أن تلتزم الهدوء في المكتبة.
have to | يجب، مضطر إلى | I have to get up at six. | يجب أن أستيقظ في السادسة.
cannot | لا يمكن، لا يستطيع (can't بالشكل الرسمي) | You cannot take photos here. | لا يمكنك التصوير هنا.
a rule, rules | قاعدة | This is an important rule. | هذه قاعدة مهمة.
stop | يقف، يُوقِف | All cars must stop here. | يجب أن تقف كل السيارات هنا.
~~~

~~~words على اللافتات
push | يدفع | Push the door to open it. | ادفع الباب لكي يُفتح.
pull | يسحب، يشدّ | Don't push! Pull the door. | لا تدفع! اسحب الباب.
keep left | الزم اليسار | Keep left on the stairs, please. | الزم اليسار على السلّم من فضلك.
dangerous | خطير | This road is dangerous at night. | هذا الطريق خطير في الليل.
careful | حذِر، منتبه | Be careful! The floor is wet. | انتبه! الأرض مبلّلة.
~~~

## القاعدة ١: يجب: must و have to

| | مع [[I, you, we, they]] | مع [[he, she, it]] |
|---|---|---|
| [[have to]] | [[I have to work.]] | [[She has to work.]] |
| [[must]] | [[You must stop.]] | [[He must stop.]] |

- [[must]] **لا تتغيّر**: دون [[s]]، ودون [[to]] بعدها. [[He musts]] و [[You must to pay]] كلتاهما خطأ.
- [[have to]] تتصرّف مثل أي فعل: [[has to]] مع [[he]] و [[she]]. و [[to]] جزء منها، فلا تحذفها.

~~~en
I have to go now. My train leaves in ten minutes. || يجب أن أذهب الآن. قطاري يغادر بعد عشر دقائق.
She has to work on Saturday. || يجب أن تعمل يوم السبت.
You must have a ticket for this train. || يجب أن تكون معك تذكرة لهذا القطار.
We must be at the airport at seven. || يجب أن نكون في المطار في السابعة.
~~~

**أيّهما تختار؟** في الكلام العادي [[have to]] هي الأكثر: العمل يبدأ مبكرًا، والمواصلات هكذا، ولست أنا من قرّر. و [[must]] أقوى: في القواعد المكتوبة واللافتات، وعندما ترى **أنت** أن الأمر مهم: [[I must call my mother!]] وإذا تردّدت، فقل [[have to]]، فستكون صحيحة في الجملة المثبتة دائمًا.

~~~fill Complete the sentences. (أكمل الجمل)
My brother (have to) [has to] get up at five. || يجب أن يستيقظ أخي في الخامسة.
We [have/need] to go now. It's late. || يجب أن نذهب الآن. الوقت متأخر.
All cars must [stop] at the traffic lights. || يجب أن تقف كل السيارات عند إشارة المرور.
~~~

## القاعدة ٢: الفخ: mustn't ليست don't have to

| | المعنى | إذا فعلتها؟ |
|---|---|---|
| [[You mustn't pay.]] | **ممنوع** أن تدفع | مشكلة |
| [[You don't have to pay.]] | **ليس ضروريًا** أن تدفع | لا بأس، أنت حرّ |

~~~en
You mustn't park here. It's a bus stop. || ممنوع أن تركن هنا. هذا موقف حافلات.
You don't have to park here. There are many places. || لا يلزمك أن تركن هنا. هناك أماكن كثيرة.
You mustn't open this door. It's dangerous! || ممنوع أن تفتح هذا الباب. إنه خطر!
You don't have to open the window. I'm fine. || لا يلزمك أن تفتح النافذة. أنا بخير.
~~~

**لماذا يقع فيه المتعلّم العربي؟** لأن «مش لازم» في العامية المصرية فيها «لازم» + نفي، و [[mustn't]] شكلها [[must]] + [[not]]. فيترجم الذهن [[mustn't]] بـ «ليس ضروريًا». وهذا خطأ: النفي هنا على **الفعل الذي بعدها**، أي «يجب **ألّا** تفعل».

**الاختبار في ثانية:** اسأل نفسك «إذا فعلها، هل سيعترض أحد؟» نعم: [[mustn't]]. لا: [[don't have to]].

| الموقف | الصحيح |
|---|---|
| الدخول مجاني | [[You don't have to pay.]] |
| التدخين في المستشفى | [[You mustn't smoke here.]] |
| غدًا إجازة | [[I don't have to get up early.]] |
| كلب يعضّ | [[You mustn't touch the dog!]] |

ومع [[he]] و [[she]]: [[She doesn't have to work on Friday.]] [[have]] دون [[s]]، لأن الـ [[s]] ذهبت إلى [[does]]. و [[You don't need to pay]] بمعنى [[You don't have to pay]] نفسه.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The museum is free. You ___ pay. || المتحف مجاني. ___ أن تدفع.
- don't have to *
- mustn't
- must
> مجاني يعني أن الدفع ليس ضروريًا، لا أنه ممنوع.
? This is a petrol station. You ___ smoke here. || هذه محطة وقود. ___ أن تدخّن هنا.
- mustn't *
- don't have to
- must
> خطر، وسيعترض الجميع: [[mustn't]].
? Tomorrow is my day off. I ___ get up early. || غدًا يوم إجازتي. ___ أن أستيقظ مبكرًا.
- don't have to *
- mustn't
- has to
> لا أحد سيعترض إذا استيقظت مبكرًا. و [[has to]] لا تأتي مع [[I]].
? She ___ work on Friday. || لا يلزمها أن تعمل يوم الجمعة.
- doesn't have to *
- don't have to
- doesn't has to
> مع [[she]]: [[doesn't]]، وبعدها [[have]] دون [[s]].
~~~

## القاعدة ٣: تسأل: هل يجب؟

| السؤال | الجواب بنعم | الجواب بلا |
|---|---|---|
| [[Do I have to pay?]] | [[Yes, you do.]] | [[No, you don't.]] |
| [[Does he have to come?]] | [[Yes, he does.]] | [[No, he doesn't.]] |

~~~en
Do I have to change trains? || هل يجب أن أغيّر القطار؟
Do we have to book? || هل يجب أن نحجز؟
What time do we have to leave? || متى يجب أن نغادر؟
No, you don't have to book. || لا، لا يلزمك أن تحجز.
~~~

السؤال بـ [[do]] مثل أي فعل. [[Must I pay?]] موجودة لكنها أقل شيوعًا وأكثر رسمية، و [[Have I to pay?]] خطأ في إنجليزية اليوم.

~~~fill Complete the sentences. (أكمل الجمل)
[Do] I have to book a table? || هل يجب أن أحجز طاولة؟
Does she [have/need] to come? || هل يجب أن تأتي؟
A: Do I have to pay now? B: No, you [don't/do not]. || أ: هل يجب أن أدفع الآن؟ ب: لا.
Which bus [do] we have to take? || أي حافلة يجب أن نأخذ؟
~~~

## القاعدة ٤: تستأذن

تعلّمت [[Can I]] لطلب الطعام، وهي نفسها للاستئذان: **[[Can I]] + فعل**.

| السؤال | متى |
|---|---|
| [[Can I sit here?]] | العادي، مع أي أحد |
| [[Could I sit here, please?]] | أكثر أدبًا |
| [[May I sit here?]] | رسمي جدًا، ستسمعه أكثر مما تقوله |
| [[Is it OK to park here?]] | تسأل عن قاعدة المكان |

~~~en
Can I use your phone, please? || هل يمكنني أن أستخدم هاتفك من فضلك؟
Could I open the window, please? || هل يمكنني أن أفتح النافذة من فضلك؟
Can we take photos in here? || هل يمكننا أن نصوّر هنا؟
~~~

~~~order Put the words in order. (رتّب الكلمات)
Can / I / sit / here? || هل يمكنني أن أجلس هنا؟
Could / I / close / the / door, / please? || هل يمكنني أن أغلق الباب من فضلك؟
Is / it / OK / to / park / here? || هل يُسمح بالوقوف هنا؟
~~~

## القاعدة ٥: توافق

~~~en
Yes, of course. || نعم، طبعًا.
Yes, you can. || نعم، يمكنك.
Sure, no problem. || طبعًا، لا مشكلة.
You can park here after six. || يمكنك أن تركن هنا بعد السادسة.
~~~

لا تجب بـ [[Yes, you could]]. السؤال بـ [[Could I]]، لكن الموافقة [[Yes, you can]] أو [[Yes, of course]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Could I open the window? B: Yes, you ___. || أ: هل يمكنني أن أفتح النافذة؟ ب: نعم، يمكنك.
- can *
- could
- do
> الموافقة بـ [[can]] حتى لو كان السؤال بـ [[Could]].
? A: Can I sit here? B: Yes, of ___. || أ: هل يمكنني أن أجلس هنا؟ ب: نعم، طبعًا.
- course *
- sure
- OK
> [[of course]] = طبعًا.
~~~

## القاعدة ٦: ترفض دون أن تكون فظًّا

الرفض ثلاثة أشياء: **اعتذار + لا يمكن + سبب**:

| | |
|---|---|
| جاف | [[No.]] |
| عادي | [[No, you can't.]] |
| مهذّب | [[I'm sorry, you can't. It's my friend's seat.]] |
| رسمي | [[I'm afraid you can't park here.]] |

~~~en
I'm sorry, you can't sit here. This seat isn't free. || آسف، لا يمكنك الجلوس هنا. هذا المقعد محجوز.
Sorry, but you can't bring the dog in. || آسف، لكن لا يمكنك إدخال الكلب.
I'm afraid you can't park here. || للأسف لا يمكنك أن تركن هنا.
~~~

[[I'm afraid]] هنا ليست «أنا خائف»، بل «للأسف». إنها الكلمة نفسها التي تعلّمتها في درس المشاعر، بمعنى آخر.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I'm ___ you can't park here. || للأسف لا يمكنك أن تركن هنا.
- afraid *
- sorry for
- afraid of
> [[I'm afraid]] + جملة = للأسف.
? Sorry, but you ___ bring the dog in. || آسف، لكن لا يمكنك إدخال الكلب.
- can't *
- aren't
- mustn't to
> الرفض العادي: [[you can't]]. ولا تأتي [[to]] بعد [[mustn't]].
~~~

## القاعدة ٧: ٥ طرق لكلمة «ممنوع»

| الشكل | أين | مثال |
|---|---|---|
| [[No]] + فعل بـ [[ing]] أو اسم | لافتة | [[No parking. / No entry.]] |
| [[Do not …]] | لافتة، تعليمات | [[Do not touch.]] |
| [[You cannot …]] | وثيقة رسمية | [[You cannot use this ticket on Sunday.]] |
| [[You mustn't …]] | كلام قوي، قواعد | [[You mustn't run here.]] |
| [[You can't …]] | كلام عادي | [[You can't park here.]] |

لـ [[can't]] معنيان: لا أستطيع، وممنوع. [[I can't swim]] لا أستطيع، و [[You can't swim here]] ممنوع. و [[cannot]] **كلمة واحدة**، لا [[can not]].

~~~en
No dogs on the beach. || ممنوع دخول الكلاب إلى الشاطئ.
Do not open this window. || لا تفتح هذه النافذة.
You can't use your phone in the exam. || ممنوع أن تستخدم هاتفك في الامتحان.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
No (park) [parking] here after six. || ممنوع الوقوف هنا بعد السادسة.
Do [not] touch the animals. || لا تلمس الحيوانات.
You [cannot/can't/mustn't] use this ticket on Saturday. || لا يمكنك استخدام هذه التذكرة يوم السبت.
~~~

## القاعدة ٨: لافتات ستراها كل يوم

| اللافتة | المعنى |
|---|---|
| [[PUSH / PULL]] | ادفع / اسحب |
| [[KEEP LEFT]] | الزم اليسار |
| [[NO ENTRY]] | ممنوع الدخول |
| [[NO PARKING]] | ممنوع الوقوف |
| [[STOP]] و [[SLOW]] | قف، وخفّف السرعة |
| [[ROAD WORKS AHEAD]] | أعمال في الطريق أمامك |
| [[WAY OUT]] أو [[EXIT]] | خروج |
| [[MIND THE GAP]] | انتبه إلى الفراغ بين القطار والرصيف |
| [[WET FLOOR]] | الأرض مبلّلة |
| [[DANGER]] | خطر |
| [[PRIVATE]] و [[STAFF ONLY]] | خاص، وللموظفين فقط |
| [[OUT OF ORDER]] | معطّل |
| [[KEEP OFF THE GRASS]] | لا تمشِ على العشب |
| [[PLEASE QUEUE HERE]] | قف في الطابور هنا |
| [[TO LET]] | للإيجار (لا [[toilet]]!) |

اللافتة تحذف [[the]] و [[is]] و [[you]]: [[Lift out of order]] بدل [[The lift is out of order]]. ولهذا يضيع من يبحث عن جملة كاملة. ابحث عن **كلمتين**.

**[[PULL]] توقع المتعلّم العربي في الخطأ:** لا شيء في العربية يذكّر بها. فاربطها هكذا: [[push]] تدفع الشيء بعيدًا عنك، و [[pull]] فيها [[ll]] مثل حبلين تشدّهما نحوك.

### مفتوح أم مغلق؟

~~~en
The museum is open today. || المتحف مفتوح اليوم.
The bank is closed on Friday. || البنك مغلق يوم الجمعة.
The shop opens at nine and closes at eight. || يفتح المتجر في التاسعة ويغلق في الثامنة.
~~~

[[open]] صفة وفعل بالشكل نفسه. أما [[close]] ففعل، والصفة [[closed]] بـ [[d]]. و [[The bank is close]] معناها «البنك **قريب**»!

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The sign on the door says PULL. ___ the door. || اللافتة على الباب تقول PULL. ___ الباب.
- Pull *
- Push
> [[PULL]] = اسحب نحوك.
? The lift doesn't work. It's ___. || المصعد لا يعمل. إنه ___.
- out of order *
- private
- to let
> [[OUT OF ORDER]] = معطّل.
? The bank is ___ on Friday. || البنك مغلق يوم الجمعة.
- closed *
- close
- closes
> الصفة [[closed]] بـ [[d]]. و [[close]] صفة تعني «قريب».
~~~

## القاعدة ٩: تحذّر أحدًا

| الموقف | تصيح قائلًا |
|---|---|
| سيارة قادمة | [[Stop! / Look out!]] |
| الأرض مبلّلة | [[Be careful! The floor is wet.]] |
| توجد درجة | [[Mind the step!]] |
| شيء ساخن | [[Careful! It's very hot.]] |
| مكان خطر | [[Don't go in there! It's dangerous.]] |

التحذير كلمة أو كلمتان ثم السبب. [[Look out!]] = انتبه! لا «انظر إلى الخارج». وتحتاج إلى [[be]]: [[Be careful]]، لا [[Do careful]] ولا [[Take careful]].

~~~fill Complete the sentences. (أكمل الجمل)
Be [careful]! The road is dangerous. || انتبه! الطريق خطير.
[Look/Watch] out! A car! || انتبه! سيارة!
[Mind/Watch] the step! || انتبه إلى الدرجة!
~~~

## القاعدة ١٠: should: نصيحة محفوظة

[[should]] = **من الأفضل** أن تفعل كذا. وهي أخفّ من [[must]] بكثير. احفظ الآن ٣ جمل نصيحة فقط (اثنتان بـ [[should]] وواحدة بـ [[must]])، والنصائح كاملة في وحدة الصحة:

~~~en
You should take a taxi. It's late. || من الأفضل أن تأخذ سيارة أجرة. الوقت متأخر.
You must try this cake! || يجب أن تجرّب هذه الكعكة!
You should book early in summer. || من الأفضل أن تحجز مبكرًا في الصيف.
~~~

الجملة الثانية ليست أمرًا: [[You must try]] في كلام الأصدقاء معناها «رائعة، لا تفوّتها». تمامًا مثل «لا بد أن تتذوقها!» في العربية.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's late. You ___ take a taxi. || الوقت متأخر. من الأفضل أن تأخذ سيارة أجرة.
- should *
- should to
- shoulds
> [[should]] لا تتغيّر، ولا تأتي بعدها [[to]].
? This cake is great! You must ___ it! || هذه الكعكة رائعة! يجب أن تجرّبها!
- try *
- to try
- trying
> بعد [[must]] الفعل في أصله دون [[to]].
~~~

## القاعدة ١١: ملصق مليء بالكلام، وأنت تحتاج إلى ٤ أشياء

| [[Museum Night!]] | |
|---|---|
| [[Where]] | [[Town Museum, 5 Park Street]] |
| [[When]] | [[Saturday 13 June, 18:00 – 23:00]] |
| [[What]] | [[music, food, and a walk around the museum in English at 19:00]] |
| [[Price]] | [[adults £6, children free]] |
| [[Rules]] | [[You don't have to book. Children must come with an adult. No large bags.]] |

الأسئلة الأربعة: **ماذا؟ بكم؟ متى؟ أين؟** ابحث عن شكل الجواب، لا عن الكلام: السعر بجانبه £، والموعد فيه نقطتان فوق بعضهما، والمكان فيه رقم وشارع.

كم تدفع عائلة من شخصين كبيرين وطفلين؟ ٦ + ٦ = ١٢ جنيهًا. وهل يجب أن يحجزوا؟ لا: [[You don't have to book]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Two adults and one child pay £___. || شخصان كبيران وطفل واحد يدفعون …
- 12 *
- 18
- 6
> ٦ + ٦، والأطفال مجانًا: [[children free]].
? The walk around the museum in English is at ___. || الجولة في المتحف بالإنجليزية في …
- 19:00 *
- 18:00
- 23:00
> [[a walk around the museum in English at 19:00]].
? A: Do we have to book? B: No, you ___. || أ: هل يجب أن نحجز؟ ب: لا، ___.
- don't *
- mustn't
- aren't
> [[You don't have to book]]، والجواب القصير [[No, you don't]].
~~~

## القاعدة ١٢: تقول لمن معك ماذا تقول اللافتة

من معك يريد أن يعرف **ماذا يفعل**، لا كلام اللافتة. قل له **الفعل** بالعربية:

| اللافتة | لا تقل | قل |
|---|---|---|
| [[Please do not feed the animals]] | من فضلك لا تُطعم الحيوانات (حرفيًا) | لا تعطوا الحيوانات طعامًا |
| [[Cash only]] | نقود فقط | ادفع نقدًا، لا يقبلون البطاقة |
| [[Last entry 16:30]] | آخر دخول ١٦:٣٠ | يجب أن ندخل قبل الرابعة والنصف |
| [[Closed for lunch. Back at 2]] | مغلق للغداء | مغلق الآن، نعود في الثانية |
| [[Children's pool: 1 metre]] | مسبح الأطفال متر | هذا للأطفال، وعمقه متر |

ويمكنك أن تفعل ذلك دون كلمة: أشِر إلى اللافتة، وهزّ رأسك، وأرِه الساعة بأصابعك. وإذا لم تفهم كلمة، فقل ما فهمته: «مغلق اليوم، لكني لا أعرف لماذا». نصف معلومة صحيحة أفضل من معلومة مخمّنة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? CASH ONLY = You have to pay ___. || «نقدًا فقط» = يجب أن تدفع ___.
- in cash *
- by card
- nothing
> [[Cash only]]: لا يقبلون البطاقة.
? LAST ENTRY 16:30 = You must go in ___ 16:30. || «آخر دخول ١٦:٣٠» = يجب أن تدخل ___ ١٦:٣٠.
- before *
- after
> آخر دخول، فبعده لا يمكن الدخول.
~~~

## مقارنة بالعربية

- «لازم» في العامية المصرية لكل شيء. أما في الإنجليزية: القاعدة أو الظروف [[have to]]، والإحساس القوي أو اللافتة [[must]]، والنصيحة [[should]].
- «ليس ضروريًا» = [[don't have to]]. و «يجب ألّا…» و «ممنوع» = [[mustn't]].
- «ممكن؟» في العامية المصرية سؤال كامل. أما في الإنجليزية فلا بد من فعل: [[Can I sit here?]] لا [[Can?]]
- «توقّف عن…» = [[stop]] + [[ing]]: [[Stop talking!]]
- «انتبه!» = [[Look out!]] أو [[Careful!]]. وفي العامية المصرية «حاسب!» للتحذير و «الحساب» للفاتورة ([[The bill, please]]): الكلمة نفسها للاثنين.

## النطق

- **[[mustn't]]** /ˈmʌsənt/ «مَسِنت»: الـ [[t]] الأولى **لا تُنطق**. لا «مَستِنت».
- **[[have to]]** /ˈhæf tə/ «هافتَ»: الـ [[v]] تصبح f. و **[[has to]]** /ˈhæs tə/ «هاستَ».
- **[[must]]** وحدها /mʌst/، وفي وسط الجملة تسقط الـ [[t]]: [[You must stop]] «يو مَس ستوپ».
- **[[can't]]** /kɑːnt/ في بريطانيا بألف طويلة: «كانت». وهذا ما يفرّقها عن [[can]].
- **[[push]]** /pʊʃ/ و **[[pull]]** /pʊl/: الحركة القصيرة نفسها، وبـ p مع نفخة. وليست مثل [[pool]] /puːl/ المسبح.
- **[[dangerous]]** /ˈdeɪndʒərəs/ «دينجَرَس»، والضغط على أولها.
- **[[careful]]** /ˈkeəfəl/ «كيَرفُل» دون راء مسموعة.

## قلها بصوتك

~~~speak
You mustn't park here. || ممنوع أن تركن هنا.
You don't have to pay. || لا يلزمك أن تدفع.
Can I sit here, please? || هل يمكنني أن أجلس هنا من فضلك؟
I'm sorry, you can't. || آسف، لا يمكنك.
Be careful! The floor is wet. || انتبه! الأرض مبلّلة.
~~~

## إملاء

~~~dictate
You must have a ticket for this train.
f: She has to work on Saturday.
You mustn't open this door.
f: We don't have to book a table.
Do I have to pay now?
~~~

## استمع وأجب

~~~hear Woman=f Man=m
Woman: You don't have to bring any food. We have a big dinner for everyone. || لا يلزمك أن تُحضر طعامًا. لدينا عشاء كبير للجميع.
? Can he bring some food? || هل يمكنه أن يُحضر بعض الطعام؟
- Yes, but it isn't important. * || نعم، لكن هذا ليس مهمًا.
- No, he mustn't. || لا، ممنوع.
- Yes, he must. || نعم، يجب.

Man: Excuse me, can I park here? || من فضلكِ، هل يمكنني أن أركن هنا؟
Woman: I'm afraid you can't. But you can park in the next street. || للأسف لا يمكنك. لكن يمكنك أن تركن في الشارع التالي.
? Where can he park? || أين يمكنه أن يركن؟
- here || هنا
- in the next street * || في الشارع التالي
- he can't park || لا يمكنه أن يركن

Man: Look out! There's a bike! || انتبه! هناك درّاجة!
? What is the man doing? || ماذا يفعل الرجل؟
- warning someone * || يحذّر شخصًا
- asking for help || يطلب المساعدة
- selling a bike || يبيع درّاجة

Woman: Do I have to leave my coat here? || هل يجب أن أترك معطفي هنا؟
? Choose the answer. || اختر الجواب.
- No, you don't. * || لا، ليس ضروريًا.
- No, it isn't. || لا، ليس كذلك.
- Yes, it's a nice coat. || نعم، إنه معطف جميل.
~~~

## من الحياة الحقيقية

~~~yt tFirN40-6mY Mustn't vs Don't have to: English In A Minute (BBC Learning English)
- **قبل التشغيل:** قل بالعربية الفرق بين [[You mustn't come]] و [[You don't have to come]].
- **أثناء المشاهدة:** الفيديو أقل من دقيقة. اكتب مثالًا واحدًا لكلٍّ منهما.
- **بعد المشاهدة:** غطِّ الأمثلة واكتب مثالين من عندك عن عملك أو بيتك.
~~~

~~~yt HUXXgVElADg 'Have To' and 'must': 6 Minute Grammar (BBC Learning English)
- **قبل التشغيل:** اكتب ٣ أشياء يجب أن تفعلها غدًا بـ [[I have to]].
- **أثناء المشاهدة:** كلما سمعت [[have to]] أو [[must]]، اكتب الفعل الذي بعدها.
- **بعد المشاهدة:** إذا قيل شيء أعلى من مستواك، فاتركه. ارجع إلى جدول القاعدة ٢ فقط.
~~~`,
          deep: {
            why: R`الخلط بين [[mustn't]] و [[don't have to]] ليس خطأ قواعد فقط، بل يقلب المعنى: تقول لضيفك [[You mustn't eat]] وأنت تقصد «لا تُتعب نفسك». وقراءة اللافتات معيار مكتوب في A1، والاستئذان والموافقة والرفض من وظائف LanguageCert للمستوى نفسه.`,
            how: R`لكل موقف اختر واحدًا من أربعة: يجب أن أفعل ([[have to]])، يجب **ألّا** أفعل ([[mustn't]])، أنا حرّ ([[don't have to]])، مسموح ([[can]]). وعندما تقرأ لافتة، حوّلها إلى واحد من الأربعة: [[Cash only]] ← [[You have to pay in cash]].`,
            when: R`في الكلام: [[have to]] و [[can't]]. وفي اللافتات والوثائق: [[must]] و [[cannot]] و [[No …]]. ومع ضيف أو زبون: [[I'm afraid you can't]] مع السبب. واترك [[mustn't]] للأمر المهم أو الخطر، لأن نبرتها قوية.`,
            mistakes: R`- [[You mustn't pay]] وأنت تقصد «ليس ضروريًا»: [[You don't have to pay]].
- [[You must to stop]]: [[You must stop]].
- [[She have to go]]: [[She has to go]].
- [[She doesn't has to go]]: [[She doesn't have to go]].
- [[You don't must]]: [[You mustn't]] أو [[You don't have to]]، حسب قصدك.
- [[Have I to pay?]]: [[Do I have to pay?]]
- [[It's forbidden to park]] في الكلام العادي: مفهومة لكنها ثقيلة: [[You can't park here]].
- [[The shop is close]]: [[The shop is closed]].`
          },
          try: R`اليوم، كل لافتة أو تعليمات تقابلك (حتى العربية) قلها بالإنجليزية بواحدة من هذه: [[You must]]، [[You mustn't]]، [[You don't have to]]، [[You can]]. ١٠ لافتات.`,
          practice: [
            { lvl: 'سريع', t: R`**Complete with must, mustn't or don't have to. (أكمل بـ must أو mustn't أو don't have to)** (١) [[This is a hospital. You … be quiet.]] (٢) [[The bus is free today. You … buy a ticket.]] (٣) [[That water is dirty. You … drink it!]] (٤) [[It's Friday. I … go to work.]] (٥) [[It's a red light. You … stop.]] (٦) [[You … touch that. It's very hot!]]`,
              done: R`اثنتان من كل نوع، واستخدمت اختبار «هل سيعترض أحد؟»`,
              sol: R`~~~en
This is a hospital. You must be quiet. || (١) هذا مستشفى. يجب أن تلتزم الهدوء. (قاعدة)
The bus is free today. You don't have to buy a ticket. || (٢) الحافلة مجانية اليوم. لا يلزمك أن تشتري تذكرة. (أنت حرّ)
That water is dirty. You mustn't drink it! || (٣) ذلك الماء غير نظيف. ممنوع أن تشربه! (خطر)
It's Friday. I don't have to go to work. || (٤) اليوم الجمعة. لا يلزمني أن أذهب إلى العمل. (إجازة)
It's a red light. You must stop. || (٥) الإشارة حمراء. يجب أن تقف. (قانون)
You mustn't touch that. It's very hot! || (٦) ممنوع أن تلمس ذلك. إنه ساخن جدًا! (خطر)
~~~

تصلح [[have to]] مكان [[must]] في (١) و (٥). وإذا كتبت [[mustn't]] في (٢)، فأنت تقول له إن شراء التذكرة **ممنوع**.` },
            { lvl: 'سريع', t: R`**Rewrite the signs. (أعد كتابة اللافتات)** حوّل كل لافتة إلى جملة تبدأ بـ [[You]]: (١) [[NO PARKING]] (٢) [[CASH ONLY]] (٣) [[FREE ENTRY]] (٤) [[KEEP LEFT]] (٥) [[DO NOT TOUCH]] (٦) [[PHOTOS OK]]`,
              done: R`٦ جمل، فيها [[mustn't]] مرتان و [[don't have to]] مرة و [[can]] مرة`,
              sol: R`~~~en
You mustn't park here. || (١) ممنوع أن تركن هنا.
You have to pay in cash. || (٢) يجب أن تدفع نقدًا.
You don't have to pay. || (٣) لا يلزمك أن تدفع. (الدخول مجاني)
You must keep left. || (٤) يجب أن تلزم اليسار.
You mustn't touch it. || (٥) ممنوع أن تلمسه.
You can take photos here. || (٦) يمكنك أن تصوّر هنا.
~~~

[[can't]] صحيحة مكان [[mustn't]] في (١) و (٥)، وهي أخفّ في الكلام. و [[must]] تصح مكان [[have to]] في (٢)، و [[have to]] مكان [[must]] في (٤).` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[You must to have a passport.]] (٢) [[My sister have to work today.]] (٣) [[He doesn't has to come.]] (٤) [[Have I to change trains?]] (٥) [[The bank is close on Friday.]] (٦) [[You mustn't bring a present. But you can!]]`,
              done: R`٦ جمل صحيحة، وتعرف لماذا كانت (٦) متناقضة`,
              sol: R`~~~en
You must have a passport. || (١) يجب أن يكون معك جواز سفر. (must دون to)
My sister has to work today. || (٢) يجب أن تعمل أختي اليوم. (she: has to)
He doesn't have to come. || (٣) لا يلزمه أن يأتي. (بعد doesn't: have)
Do I have to change trains? || (٤) هل يجب أن أغيّر القطار؟ (السؤال بـ do)
The bank is closed on Friday. || (٥) البنك مغلق يوم الجمعة. (close = قريب)
You don't have to bring a present. But you can! || (٦) لا يلزمك أن تُحضر هدية. لكن يمكنك! (mustn't = ممنوع)
~~~` },
            { lvl: 'تطبيق', t: R`**Complete the dialogues. (أكمل الحوارات)** (١) [[Excuse me, … I sit here? Yes, of … .]] (٢) [[Can I use this, please? I'm sorry, you … . I need it now.]] (٣) [[… I open the window, please? Sure, no … .]] (٤) [[Can I park here? I'm … you can't. This is my house.]] (٥) [[Can I bring my dog in? Sorry, but you … . We sell food here.]]`,
              done: R`٧ فراغات صحيحة، وفي حالات الرفض الثلاث اعتذار وسبب`,
              sol: R`~~~en
Excuse me, can I sit here? Yes, of course. || (١) من فضلك، هل يمكنني أن أجلس هنا؟ نعم، طبعًا.
Can I use this, please? I'm sorry, you can't. I need it now. || (٢) هل يمكنني أن أستخدم هذا من فضلك؟ آسف، لا يمكنك. أحتاج إليه الآن.
Could I open the window, please? Sure, no problem. || (٣) هل يمكنني أن أفتح النافذة من فضلك؟ طبعًا، لا مشكلة.
Can I park here? I'm afraid you can't. This is my house. || (٤) هل يمكنني أن أركن هنا؟ للأسف لا يمكنك. هذا بيتي.
Can I bring my dog in? Sorry, but you can't. We sell food here. || (٥) هل يمكنني أن أُدخل كلبي؟ آسف، لكن لا يمكنك. نحن نبيع الطعام هنا.
~~~

**الإجابات:** (١) [[can]] (وتصح [[could]] و [[may]])، [[course]] (٢) [[can't]] (٣) [[Could]] (وتصح [[Can]] و [[May]])، [[problem]] (٤) [[afraid]] (٥) [[can't]].

**الرفض دون سبب** يُسمع كأنه شجار، حتى لو كان فيه [[sorry]]. وفي (٢) لا تحتاج إلى اسم الشيء: [[this]] مع الإشارة تكفي.` },
            { lvl: 'تطبيق', t: R`**Read and answer. (اقرأ وأجب)** اقرأ قواعد المسبح وأجب.`,
              done: R`٥ إجابات صحيحة`,
              sol: R`~~~read Town Pool: rules
Open every day, 7:00 to 21:00. Adults £4, children £2. || مفتوح كل يوم من ٧:٠٠ إلى ٢١:٠٠. الكبار بـ ٤ جنيهات، والأطفال بجنيهين.
You must have a shower before you swim. || يجب أن تستحمّ قبل أن تسبح.
Children under eight cannot swim without an adult. || الأطفال تحت ثماني سنوات لا يمكنهم السباحة دون شخص كبير.
Do not run or eat near the pool. || لا تركض ولا تأكل قرب المسبح.
You don't have to bring a towel. We have clean towels at reception. || لا يلزمك أن تُحضر منشفة. لدينا مناشف نظيفة في الاستقبال.
? Your son is six. Can he swim alone? || ابنك عمره ست سنوات. هل يمكنه أن يسبح وحده؟
- Yes, he can. || نعم.
- No, he can't. * || لا.
? You have a towel in your bag. Is that a problem? || معك منشفة في حقيبتك. هل هذه مشكلة؟
- Yes. You mustn't bring it. || نعم. ممنوع أن تُحضرها.
- No. You can use it. * || لا. يمكنك أن تستخدمها.
? What do you have to do first? || ماذا يجب أن تفعل أولًا؟
- have a shower * || أن تستحمّ
- eat something || أن تأكل شيئًا
- buy a towel || أن تشتري منشفة
? You can have a sandwich next to the pool. || يمكنك أن تأكل شطيرة بجانب المسبح.
- True
- False *
? One adult and two children. How much is it? || شخص كبير وطفلان. كم المبلغ؟
- £6
- £8 *
- £10
~~~

**السؤال الثاني هو فخ الدرس كله:** [[You don't have to bring a towel]] تعني أنك لا تحتاج إليها، لا أنها ممنوعة. و ٤ + ٢ + ٢ = ٨.` },
            { lvl: 'تطبيق', t: R`**Translate. (ترجم)** قل لجدّتك بالعربية ماذا تريد منها اللافتة أن تفعل: (١) [[Please wait here until a member of staff calls you]] (٢) [[Lift out of order. Please use the stairs.]] (٣) [[No entry after 17:00]] (٤) [[Take one ticket and sit down]] (٥) [[You do not have to take off your shoes]]`,
              done: R`٥ جمل عربية في كل منها فعل واضح تفعله، دون ترجمة حرفية`,
              sol: R`| اللافتة | تقول لجدّتك |
|---|---|
| (١) | انتظري هنا حتى يناديكِ أحد الموظفين |
| (٢) | المصعد معطّل، سنصعد على الدرج |
| (٣) | يجب أن ندخل قبل الساعة الخامسة |
| (٤) | خذي ورقة برقم واجلسي |
| (٥) | لا يلزمكِ أن تخلعي حذاءكِ |

**لماذا الفعل أولًا؟** جدّتك لا تحتاج أن تعرف أن [[staff]] تعني الموظفين. تحتاج إلى «انتظري» أو «ادخلي». وإذا كانت إحداها طويلة، فقلها في جملتين وأشِر.

**الفخ في (٥):** إذا قلت «ممنوع أن تخلعي حذاءكِ»، فقد قلبت المعنى. [[do not have to]] = هي حرّة.` },
            { lvl: 'تحدي', t: R`**Make a poster. (اصنع ملصقًا)** اختر مكانًا (شقة للإيجار، صالة رياضية، مكتبة، نادٍ) واصنع له ملصقًا بالإنجليزية: الاسم، والمواعيد، والسعر، و ٨ قواعد: ٢ بـ [[must]] أو [[have to]]، و ٢ بـ [[mustn't]] أو [[cannot]]، و ٢ بـ [[don't have to]]، و ٢ بـ [[can]]. ثم اكتب تحذيرًا واحدًا.`,
              done: R`٨ قواعد بالتوزيع المطلوب، ومواعيد، وسعر، وتحذير`,
              sol: R`**نموذج:**

~~~en Beach Flat: welcome!
The flat is sixty pounds a night. || الشقة بستين جنيهًا لليلة. (السعر)
You can arrive after 2:00 and leave before 11:00. || يمكنك أن تصل بعد الثانية وتغادر قبل الحادية عشرة. (can ١)
You can use the garden and the bikes. || يمكنك أن تستخدم الحديقة والدرّاجات. (can ٢)
You must close the windows at night. || يجب أن تغلق النوافذ في الليل. (must ١)
You have to pay twenty pounds for the keys. You get it back on your last day. || يجب أن تدفع عشرين جنيهًا مقابل المفاتيح. وتستعيدها في يومك الأخير. (have to ٢)
You mustn't play loud music after ten. || ممنوع أن تشغّل موسيقى عالية بعد العاشرة. (mustn't ١)
You cannot bring animals into the flat. || ممنوع إدخال الحيوانات إلى الشقة. (cannot ٢)
You don't have to bring towels. They are in the bathroom. || لا يلزمك أن تُحضر مناشف. إنها في الحمّام. (don't have to ١)
You don't have to clean the flat. || لا يلزمك أن تنظّف الشقة. (don't have to ٢)
Be careful! The stairs are dangerous in the rain. || انتبه! الدرج خطير في المطر. (تحذير)
~~~

| قيّم نفسك | ✓ |
|---|---|
| لا [[to]] بعد [[must]] و [[can]] و [[mustn't]] | |
| [[have to]] فيها [[to]] | |
| إذا بدّلت [[mustn't]] و [[don't have to]] انقلب المعنى؟ إذن وضعتهما في مكانهما الصحيح | |
| كل قاعدة جملة واحدة قصيرة | |` },
          ],
          ref: [
            { t: "Cambridge Grammar: Must", url: "https://dictionary.cambridge.org/grammar/british-grammar/must" },
            { t: "Cambridge Grammar: Have got to and have to", url: "https://dictionary.cambridge.org/grammar/british-grammar/have-to" },
            { t: "Cambridge Grammar: Can, could or may?", url: "https://dictionary.cambridge.org/grammar/british-grammar/permission" },
            { t: "CEFR Companion volume: Reading for orientation، و Processing text in speech، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
        {
          cmd: "Real talk: So, left at the bank?",
          title: "محادثة حقيقية: كيف تتأكد من المعلومة",
          pre: ["ena1/Excuse me, where's the station?", "ena1/I go to work by bus"],
          desc: R`محادثة طويلة بالهاتف: نور تسأل عن الطريق إلى بيت بن، وتتأكد من كل خطوة بطريقة ممتازة… إلا خطوة واحدة. خطأ في مقطع صوتي واحد يوصلها إلى باب آخر.

ومهارة الدرس: كيف تتأكد من معلومة سمعتها: تحوّلها إلى **سؤال قصير**، وتلخّص في النهاية، وتقول الأرقام الخطرة رقمًا رقمًا.`,
          teach: R`## الموقف

في أول درس من هذه الوحدة تعلمت أن تكرر ما يصفه لك الآخر: [[On my left. Thank you!]] اليوم تتقدم خطوة: تكرر **بصيغة سؤال**، فيقول لك الآخر «صحيح» أو يصلح لك الخطأ قبل أن تمشي نصف ساعة في الطريق الخطأ. بعد الدرس تستطيع أن تتأكد من عنوان، وموعد، ورقم، بالهاتف.

## استمع (١): كل شيء واضح؟

استمع دون الترجمة. في آخر سطر لنور معلومة خاطئة لم ينتبه إليها بن. هل انتبهت أنت؟

~~~en Nour=f Ben=m
Nour: Hi, Ben! I'm at the station. How do I get to your house? || مرحبًا يا بن! أنا في المحطة. كيف أصل إلى بيتك؟
Ben: Hi, Nour! It's easy. Go out of the station and turn left. || مرحبًا يا نور! الأمر سهل. اخرجي من المحطة وانعطفي يسارًا.
Nour: Left. OK. || يسارًا. حسنًا.
Ben: Go straight on, and turn right at the bank. || امشي على طول، وانعطفي يمينًا عند البنك.
Nour: So, right at the bank? || إذن، يمينًا عند البنك؟
Ben: That's right. Then go over the bridge and take the second street on the left. || صحيح. ثم اعبري الجسر وخذي الشارع الثاني على اليسار.
Nour: Sorry, the first street or the second? || عفوًا، الشارع الأول أم الثاني؟
Ben: The second. It's King Street. My house is number fifteen. || الثاني. إنه شارع كينغ. بيتي رقم خمسة عشر.
Nour: King Street. Is that K-I-N-G? || شارع كينغ. هل هو K-I-N-G؟
Ben: Yes, it is. || نعم.
Nour: Great. So, left, right at the bank, over the bridge, second left, number fifty. || رائع. إذن: يسارًا، ثم يمينًا عند البنك، ثم فوق الجسر، ثم ثاني شارع يسارًا، رقم خمسين.
Ben: Yes! It's ten minutes on foot. See you soon! || نعم! عشر دقائق مشيًا. أراكِ قريبًا!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Why does Nour say "So, right at the bank?" || لماذا كررت نور كلام بن بصيغة سؤال؟
- She wants to go to the bank.
- She wants to check the way. *
- She doesn't like the bank.
> كررت المعلومة بصوت يرتفع، فأجاب بن: [[That's right.]] الآن هي متأكدة.
? What's the problem in Nour's last sentence? || أين الخطأ في آخر جملة لنور؟
- the number of the house *
- the name of the street
- the bridge
> قال بن [[fifteen]] ‏(15)، وقالت نور [[fifty]] ‏(50). وبن مستعجل، فلم ينتبه.
~~~

## استمع (٢): عند الباب الخطأ

~~~en Nour=f Ben=m
Nour: Ben? I'm here, but there's a big dog in your garden! || بن؟ أنا هنا، لكن هناك كلبًا كبيرًا في حديقتك!
Ben: A dog? I haven't got a dog! || كلب؟ ليس عندي كلب!
Nour: It's brown, and it's in front of the red door. || إنه بني، وهو أمام الباب الأحمر.
Ben: The red door? But my door is green! What number is that house? || الباب الأحمر؟ لكن بابي أخضر! ما رقم ذلك البيت؟
Nour: Fifty. Five, oh. || خمسون. خمسة، صفر.
Ben: No, Nour! My house is number fifteen. One, five! || لا يا نور! بيتي رقم خمسة عشر. واحد، خمسة!
Nour: Oh no! So, fifteen, not fifty? || يا إلهي! إذن خمسة عشر، لا خمسون؟
Ben: That's it! Go back down the street. I'm opposite the bus stop. || بالضبط! ارجعي في الشارع نفسه. أنا مقابل موقف الحافلات.
Nour: Opposite the bus stop. OK… Ben, I can see you now! || مقابل موقف الحافلات. حسنًا… بن، أستطيع أن أراك الآن!
Ben: And I can see you! But, Nour… the dog is behind you! || وأنا أراكِ! لكن يا نور… الكلب خلفك!
Nour: I know! He's very friendly. Can he have lunch with us? || أعرف! إنه ودود جدًا. هل يمكنه أن يتغدى معنا؟
~~~

بعد الخطأ تغيّرت طريقة نور: لم تعد تقول الرقم فقط، بل سألت [[So, fifteen, not fifty?]] سؤال من أربع كلمات كان سيوفر عليها الطريق كله.

## هل فهمت القصة؟

~~~hear Nour=f Ben=m
Ben: No, Nour! My house is number fifteen. One, five! || لا يا نور! بيتي رقم خمسة عشر. واحد، خمسة!
? Why is Nour at the wrong house? || لماذا نور عند البيت الخطأ؟
- She's in the wrong street. || إنها في الشارع الخطأ.
- Ben doesn't know the way. || بن لا يعرف الطريق.
- She has the wrong number. * || عندها رقم خاطئ.

Ben: That's right. Then go over the bridge and take the second street on the left. || صحيح. ثم اعبري الجسر وخذي الشارع الثاني على اليسار.
? Where does Nour turn after the bridge? || أين تنعطف نور بعد الجسر؟
- first street on the left || أول شارع يسارًا
- second street on the left * || ثاني شارع يسارًا
- second street on the right || ثاني شارع يمينًا

Ben: The red door? But my door is green! What number is that house? || الباب الأحمر؟ لكن بابي أخضر! ما رقم ذلك البيت؟
? What colour is Ben's door? || ما لون باب بن؟
- green * || أخضر
- red || أحمر
- brown || بني

Nour: I know! He's very friendly. Can he have lunch with us? || أعرف! إنه ودود جدًا. هل يمكنه أن يتغدى معنا؟
? Who is "he"? || من المقصود بـ [[he]]؟
- Ben || بن
- a neighbour || أحد الجيران
- the dog * || الكلب
~~~

## المهارة: تأكّد بخمس طرق

| الطريقة | المثال | متى |
|---|---|---|
| ١. كرّر الجزء المهم بصوت سؤال | [[So, right at the bank?]] | بعد كل خطوة مهمة |
| ٢. اسأل بـ «أم» | [[The first street or the second?]] | سمعت نصف الكلام |
| ٣. اطلب الحروف | [[Is that K-I-N-G?]] | الأسماء والعناوين والبريد |
| ٤. قل الرقم رقمًا رقمًا | [[One, five?]] | الأرقام المتشابهة |
| ٥. لخّص في النهاية | [[So, left, right at the bank, number fifteen.]] | قبل أن تنهي المكالمة |

والآخر يرد عليك بواحدة من هذه:

- صحيح: [[That's right. / That's it. / Yes, it is.]]
- خطأ: [[No, fifteen. One, five.]] يعيد الجزء الخاطئ وحده، ويضغط عليه بصوته.

**من الرسمي إلى الودود:**

| مع من | قل |
|---|---|
| موظف أو شخص لا تعرفه | [[Could I check that, please? Number fifteen?]] |
| زميل أو جار | [[So, number fifteen?]] |
| صديق | [[Fifteen? One, five?]] |

لاحظ [[So]] في أول الجملة: كلمة صغيرة تقول «دعني أتأكد مما فهمت». وهي مهذبة مع أي شخص.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? "The train leaves from platform thirteen." You want to check. "___" || تريد التأكد من رقم الرصيف.
- Platform thirteen is good.
- So, platform thirteen? One, three? *
- Where's the train?
> كررت المعلومة بصيغة سؤال، ثم رقمًا رقمًا، لأن [[thirteen]] تشبه [[thirty]].
? "Turn left at the museum." "So, right at the museum?" "___" || سمعك خطأً. ماذا يقول؟
- That's right.
- See you soon.
- No, left. Left at the museum. *
> انتبه! [[That's right]] تعني «صحيح»، لا «يمينًا». هنا المعلومة خاطئة، فيعيد [[left]].
? You know the street, but you can't write its name. "___" || تعرف الشارع، لكن لا تعرف كيف تكتبه.
- How do you spell that, please? *
- What street?
- So, a street?
> أو تجرّب أنت الحروف: [[Is that K-I-N-G?]] فيقول نعم أو يصلحها.
~~~

**right لها معنيان، وهذا فخ في الشارع:** [[right]] = يمين، و = صحيح. إذا سألت [[So, left at the bank?]] وقال الآخر [[Right!]] فهل يقصد «صحيح» أم «يمينًا»؟ لهذا يقول كثيرون في الإرشادات [[That's right]] أو [[That's it]] أو [[Yes, left]]. إذا شككت، فاسأل مرة أخيرة: [[Sorry, left or right?]]

## النغمة: fifteen أم fifty؟

- **[[fifteen]]** /fɪfˈtiːn/ الضغط على **الآخر**، والياء طويلة: fif-**TEEN**.
- **[[fifty]]** /ˈfɪfti/ الضغط على **الأول**، والآخر قصير: **FIF**-ty.
- والأزواج كلها مثلها: [[thirteen]] و [[thirty]]، [[fourteen]] و [[forty]]، [[sixteen]] و [[sixty]].
- حتى الإنجليز يخطئون في سماعها بالهاتف، فيقولون الأرقام منفصلة: [[one, five]] و [[five, oh]].
- **[[So, right at the bank? ↗]]** صوتك يرتفع في الآخر. لو انخفض لسمعها بن جملة عادية، ولم يصلح لك الخطأ.

## مقارنة بالعربية، والأخطاء الشائعة

- **الأرقام في العربية** تبدأ بالآحاد: «خمسة وعشرون». في الإنجليزية العشرات أولًا: [[twenty-five]]. من يكتب بالترتيب العربي يكتب 52!
- **«تمام، تمام»:** نقولها أحيانًا دون أن نفهم. [[OK, OK]] لا تكشف خطأك، أما [[So, … ?]] فتكشفه فورًا.
- **التأكد ليس ضعفًا:** لا تعتذر عنه. الموظفون والأطباء والطيارون يفعلونه كل يوم.
- **[[Is it right?]]** للسؤال «هل هذا صحيح؟». لا تقل [[Is it true?]] عن رقم أو عنوان، فهذه عن الأخبار والقصص.
- **لا تكرر كل شيء:** كرر المعلومة التي ستضيع بسببها لو أخطأت: اتجاه، رقم، اسم، وقت.

~~~fill Complete the sentences. (أكمل الجمل)
A: It's on the third floor. B: [So], the third floor? A: Yes. || أ: إنه في الطابق الثالث. ب: إذن، الطابق الثالث؟ أ: نعم.
A: The bus is at 5:14. B: Fourteen? One, [four]? A: That's it. || أ: الحافلة في الخامسة وأربع عشرة دقيقة. ب: أربع عشرة؟ واحد، أربعة؟ أ: بالضبط.
A: Turn left here. B: Sorry, left [or] right? || أ: انعطف يسارًا هنا. ب: عفوًا، يسارًا أم يمينًا؟
~~~

## كلمات جديدة

~~~words تتأكد
that's right | صحيح | "Is this the way to the airport?" "That's right." | «هل هذا هو الطريق إلى المطار؟» «صحيح.»
that's it | بالضبط، هذا هو | "Number twelve?" "That's it!" | «رقم اثني عشر؟» «بالضبط!»
~~~

## اقرأ: رسالة بن بعد الغداء

~~~read Ben's e-mail to a friend
Hi Mona, || مرحبًا يا منى،
Here's the way to my house for Saturday. || هذا هو الطريق إلى بيتي ليوم السبت.
Take the number 40 bus from the station, not the number 14! || خذي الحافلة رقم 40 من المحطة، لا رقم 14!
Get off at King Street. The journey takes six minutes. || انزلي في شارع كينغ. الرحلة تستغرق ست دقائق.
My house is opposite the bus stop. It's number fifteen, and the door is green. || بيتي مقابل موقف الحافلات. رقمه خمسة عشر، وبابه أخضر.
Please don't go to number fifty. There's a big brown dog there. || من فضلك لا تذهبي إلى رقم خمسين. هناك كلب بني كبير.
He's very friendly, but he always wants lunch! || إنه ودود جدًا، لكنه يريد الغداء دائمًا!
See you soon, Ben || أراكِ قريبًا، بن
? Which bus does Mona need? || أي حافلة تحتاج إليها منى؟
- number 14 || رقم 14
- number 40 * || رقم 40
- number 50 || رقم 50
? Where is the bus stop? || أين موقف الحافلات؟
- behind Ben's house || خلف بيت بن
- next to number fifty || بجانب رقم خمسين
- opposite Ben's house * || مقابل بيت بن
? Why does Ben write about number fifty? || لماذا يكتب بن عن رقم خمسين؟
- It's the wrong house. * || إنه البيت الخطأ.
- He lives there. || إنه يسكن هناك.
- It's a restaurant. || إنه مطعم.
~~~

## قلها بصوتك: خذ دور نور

ارفع صوتك في آخر كل سؤال. ثم اطلب من شخص في البيت أن يصف لك طريقًا **بالعربية**، وكرر أنت كل خطوة بالإنجليزية: [[So, left at the…?]]

~~~speak
f: So, right at the bank? || إذن، يمينًا عند البنك؟
f: Sorry, the first street or the second? || عفوًا، الشارع الأول أم الثاني؟
f: King Street. Is that K-I-N-G? || شارع كينغ. هل هو K-I-N-G؟
f: Oh no! So, fifteen, not fifty? || يا إلهي! إذن خمسة عشر، لا خمسون؟
~~~

## إملاء

~~~dictate
f: Hi, Ben! I'm at the station. How do I get to your house?
m: Go straight on, and turn right at the bank.
m: The second. It's King Street. My house is number fifteen.
f: It's brown, and it's in front of the red door.
m: That's it! Go back down the street. I'm opposite the bus stop.
~~~

## من الشارع: كلام حقيقي

~~~yt v8ecvyglvJ8 Conversations in English For Tourists (Easy English 233)
- **تنبيه صادق:** هذه الحلقة من السلسلة العادية، والكلام فيها **أسرع من مستواك**. هدفك كلمات متفرقة، لا كل الجمل.
- **قبل التشغيل:** اكتب ٥ أسئلة يحتاج إليها السائح، مثل [[Where's the station?]] و [[How much is a ticket?]]
- **أثناء المشاهدة:** ضع علامة أمام كل سؤال سمعت ما يشبهه.
- **بعد المشاهدة:** اختر مقطعًا من ٣٠ ثانية، وأوقف الفيديو بعد كل جملة، وكرر المعلومة المهمة فيها بصيغة سؤال: [[So, … ?]]
~~~`,
          deep: {
            why: R`في CEFR يكفي طالب A1 أن «ينفّذ تعليمات بسيطة فيها أوقات وأماكن وأرقام». ومن B1 يُطلب منه أن «يكرر جزءًا مما قيل ليتأكد أن الطرفين فهما الشيء نفسه». أنت تأخذ هذه المهارة مبكرًا بجمل قصيرة، لأنها تحميك منذ أول رحلة: رصيف خطأ يعني قطارًا ضائعًا.`,
            how: R`اسأل نفسك بعد كل جملة: ما المعلومة التي ستضيعني لو أخطأت فيها؟ قلها وحدها، قبلها [[So]]، وفي آخرها صوت يرتفع. وفي نهاية المكالمة لخّص كل شيء في جملة واحدة وانتظر [[That's right]].`,
            when: R`العناوين، والمواعيد، وأرقام الغرف والأرصفة، والأسعار، وجرعات الدواء. ولا تحتاج إليها في الكلام العابر: لو كررت كل جملة في دردشة بدوت محققًا لا صديقًا.`,
            mistakes: R`- التكرار بصوت هابط: الآخر لا يعرف أنك تسأل.
- [[fifteen]] بضغط على أولها: تُسمع [[fifty]].
- كتابة 52 بدل 25، بسبب الترتيب العربي.
- [[That's right]] وأنت تقصد «يمينًا». للاتجاه قل [[on the right]].
- قول [[OK]] وأنت لم تفهم. قل [[Sorry, left or right?]]`
          },
          try: R`اكتب على ورقة: 13، 30، 14، 40، 15، 50، 16، 60. قلها بصوت عالٍ مرتين، ثم سجّل صوتك واسمع: هل تفرّق أنت نفسك بين كل اثنين؟`,
          practice: [
            { lvl: 'سريع', t: R`**Write the number. (اكتب الرقم)** (١) [[one, eight]] (٢) [[eight, oh]] (٣) [[number seventeen]] (٤) [[number seventy]] (٥) [[platform nineteen]] ثم ضع خطًا تحت الجزء الذي عليه الضغط في كل كلمة.`,
              done: R`٥ أرقام، والضغط في آخر الـ teen وفي أول الـ ty`,
              sol: R`**الإجابات:** (١) 18 (٢) 80 (٣) 17: seven**TEEN** (٤) 70: **SEV**enty (٥) 19: nine**TEEN**.

**القاعدة:** [[-teen]] طويلة وعليها الضغط. [[-ty]] قصيرة وبلا ضغط.` },
            { lvl: 'سريع', t: R`**Right or wrong? Answer. (صحيح أم خطأ؟ أجب)** المعلومة الأصلية: القطار إلى يورك، الساعة 6:30، رصيف 2. رد على كل سؤال: (١) [[So, the train to York?]] (٢) [[Half past six?]] (٣) [[Platform ten?]] (٤) [[So, York, six thirty, platform two?]]`,
              done: R`٣ مرات «صحيح» بعبارتين مختلفتين على الأقل، ومرة واحدة تصحيح`,
              sol: R`~~~en
That's right. || (١) صحيح.
Yes, it is. || (٢) نعم.
No, platform two. || (٣) لا، رصيف اثنين. (يعيد الجزء الخاطئ فقط)
That's it! || (٤) بالضبط! (بعد التلخيص)
~~~` },
            { lvl: 'تطبيق', t: R`**Make a checking question. (حوّل المعلومة إلى سؤال تأكد)** (١) [[Turn left at the hotel.]] (٢) [[The bus leaves at 9:40.]] (٣) [[My name is Kate.]] (٤) [[It's on the first floor.]] ولم تسمع رقم الطابق بوضوح. (٥) [[Your room is number 116.]]`,
              done: R`٥ أسئلة بأربع طرق مختلفة على الأقل`,
              sol: R`~~~en
So, left at the hotel? || (١) إذن، يسارًا عند الفندق؟ (تكرار بصوت سؤال)
Nine forty? Four, oh? || (٢) التاسعة وأربعون دقيقة؟ أربعة، صفر؟ (رقمًا رقمًا)
Kate? Is that K-A-T-E? || (٣) كيت؟ هل هو K-A-T-E؟ (الحروف)
Sorry, the first floor or the third? || (٤) عفوًا، الطابق الأول أم الثالث؟ (سؤال بـ or)
So, room one, one, six? || (٥) إذن، الغرفة واحد، واحد، ستة؟
~~~` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[So, is left at the bank?]] (٢) [[A: Room thirteen? B: No, thirty. Three, one.]] (٣) [[A: So, left? B: That's right. Turn right.]] والاتجاه الصحيح هو اليسار. (٤) [[The first street or second?]]`,
              done: R`٤ جمل صحيحة`,
              sol: R`~~~en
So, left at the bank? || (١) إذن، يسارًا عند البنك؟ (المعلومة وحدها، بلا is)
No, thirty. Three, oh. || (٢) لا، ثلاثون. ثلاثة، صفر. (30 لا 31)
That's right. Turn left. || (٣) صحيح. انعطف يسارًا. (right هنا بمعنى صحيح)
The first street or the second? || (٤) الشارع الأول أم الثاني؟ (the قبل الترتيب مرتين)
~~~` },
            { lvl: 'تحدي', t: R`**Write a phone call. (اكتب مكالمة)** صديق أجنبي يأتي إلى **بيتك الحقيقي** من أقرب محطة أو موقف. اكتب ١٠ أسطر: ٣ خطوات منك، وهو يتأكد بثلاث طرق مختلفة، ويخطئ في رقم واحد فتصححه، ثم يلخّص.`,
              done: R`٣ خطوات صحيحة، و٣ طرق تأكد، وتصحيح واحد، وتلخيص في الآخر بعده [[That's right]]`,
              sol: R`**نموذج:**

~~~en Lina=f Jack=m
Jack: Hi, Lina! I'm at the bus stop. Where's your house? || مرحبًا يا لينا! أنا في موقف الحافلات. أين بيتك؟
Lina: Go straight on and turn right at the bakery. || امشِ على طول، وانعطف يمينًا عند المخبز.
Jack: So, right at the bakery? || إذن، يمينًا عند المخبز؟
Lina: That's right. Then take the first street on the left. || صحيح. ثم خذ أول شارع يسارًا.
Jack: Sorry, the first or the third? || عفوًا، الأول أم الثالث؟
Lina: The first. It's Nile Street. || الأول. إنه شارع النيل.
Jack: Nile? Is that N-I-L-E? || نايل؟ هل هو N-I-L-E؟
Lina: Yes, it is. My house is number sixteen. || نعم. بيتي رقم ستة عشر.
Jack: So, right at the bakery, first left, number sixty. || إذن، يمينًا عند المخبز، ثم أول يسار، رقم ستين.
Lina: No, sixteen. One, six. || لا، ستة عشر. واحد، ستة.
Jack: OK! One, six. See you in five minutes! || حسنًا! واحد، ستة. أراكِ بعد خمس دقائق!
~~~

**قيّم نفسك من ٥:** (١) أفعال الاتجاه صحيحة: [[turn, take, go straight on]]. (٢) ٣ طرق تأكد مختلفة. (٣) التصحيح أعاد الجزء الخاطئ فقط. (٤) الضغط على آخر [[sixteen]] وأول [[sixty]]. (٥) كل سؤال بصوت يرتفع.` },
          ],
          ref: [
            { t: "CEFR Companion Volume 2020: Goal-oriented co-operation (ص ٧٦–٧٧)", url: "https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4" },
            { t: "Cambridge Grammar: Echo questions (تكرار الكلام بصيغة سؤال)", url: "https://dictionary.cambridge.org/grammar/british-grammar/questions-echo-questions" },
            { t: "Cambridge Grammar: So, right, okay في المحادثة", url: "https://dictionary.cambridge.org/grammar/british-grammar/discourse-markers-so-right-okay" },
          ]
        },
        {
          cmd: "Exam: on the road",
          title: "تدريب الامتحان: إعلانات المحطة واللافتات",
          pre: ["ena1/Excuse me, where's the station?", "ena1/I go to work by bus", "ena1/A return ticket to York, please", "ena1/At the airport", "ena1/I'd like a single room", "ena1/You mustn't park here"],
          desc: R`جزءان للقراءة عن موضوع السفر: **Pearson Section 4** (٥ نصوص قصيرة، في كل نص فراغ، وتختار من ٣)، و **LanguageCert Reading Part 4** (٨ نصوص قصيرة، وتصل كل جملة بالنص المناسب لها). ومعهما مهارتان من الحياة: أن تفهم مرشدًا في جولة، وأن تكتب ما سمعته.`,
          teach: R`## شكل كل جزء

| الجزء | ماذا تفعل | الدرجة |
|---|---|---|
| Pearson Section 4 | ٥ نصوص قصيرة، في كل نص فراغ، وتختار الكلمة أو العبارة الناقصة من ٣ | ٥: درجة لكل فراغ |
| LanguageCert Reading Part 4 | جدول فيه ٨ بنود: تصل كل جملة بالنص المناسب من ٨ نصوص قصيرة | ٨ |

أنواع النصوص في Section 4 مكتوبة في الدليل: ملصق على منتج، وتعليمات، ولافتات، وإعلانات معلّقة، وقوائم طعام، وإعلانات بيع، وإعلانات عامة. أي كل ما قرأته في هذه الوحدة. المصدر: دليل كل امتحان، في المراجع أدناه.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Pearson Section 4 has ___ short texts. || في Pearson Section 4 نصوص قصيرة عددها:
- five *
- eight
- three
> ٥ نصوص، في كل نص فراغ واحد، ولكل فراغ درجة.
? LanguageCert Reading Part 4 has ___ short texts. || في LanguageCert Reading Part 4 نصوص قصيرة عددها:
- eight *
- five
- three
> ٨ نصوص و ٨ جمل، وتصل كل جملة بنص. أما الاختيار من ٣ ففي Pearson، لا في LanguageCert.
~~~

## الكلمات

~~~words كلمة من ورقة الامتحان
a statement, statements | جملة خبرية، عبارة | Read the statement and choose the right text. | اقرأ العبارة واختر النص الصحيح.
~~~

[[a statement]] = جملة تقدّم معلومة، وليست سؤالًا. و [[match]] = صِل.

## الجزء ١: فراغ وثلاثة اختيارات (Pearson Section 4)

النص سطر أو سطران. هذا الترتيب ينهي السؤال في نصف دقيقة:

1. **ما هذا النص؟** لافتة؟ قائمة طعام؟ ملصق على زجاجة؟ من كتبه، ولمن؟
2. اقرأ النص كله **دون** الفراغ، وقل لنفسك المعنى العام.
3. خمّن كلمة من عندك قبل أن تنظر إلى الاختيارات.
4. جرّب الاختيارات الثلاثة داخل الجملة، واقرأها **حتى آخرها**.

مثال محلول:

| النص | الاختيارات | الإجابة | لماذا |
|---|---|---|---|
| [[We are … for lunch. Back at 2:00.]] | [[closed / open / busy]] | [[closed]] | [[Back at 2:00]] تعني أنهم ليسوا هنا الآن. و [[open]] عكس المعنى |
| [[Keep this milk in a … place.]] | [[cold / wet / quiet]] | [[cold]] | هذا ملصق على علبة حليب: الصفات الثلاث صحيحة نحويًا، والمعنى وحده يختار |
| [[Change here … the airport.]] | [[for / of / at]] | [[for]] | لافتة في محطة: بدّل القطار هنا **للذهاب إلى** المطار |

**٣ أنواع من الفراغات:** كلمة معنى ([[closed]])، وحرف جر ([[for, with, by]])، وكلمة قاعدة ([[must, don't, is]]). في النوع الأول اسأل: «ما المنطق؟»، وفي الثاني والثالث: «ما الكلمة التي تناسب الكلمة المجاورة؟»

**الفخ:** اختيار يناسب أول الجملة، ويُفسد آخرها. [[We are open for lunch]] جملة سليمة تمامًا، حتى تصل إلى [[Back at 2:00]].

~~~quiz Choose the correct word for each gap. (اختر الكلمة الصحيحة لكل فراغ)
? Sorry, we are ___ today. The shop opens again on Monday. || عذرًا، نحن ___ اليوم. يفتح المتجر مرة أخرى يوم الاثنين.
- closed *
- open
- cheap
> الدليل بعد الفراغ: [[opens again on Monday]]، إذن المتجر مغلق اليوم.
? Trains ___ the airport leave from platform 4. || القطارات ___ المطار تغادر من الرصيف ٤.
- for *
- of
- with
> في لافتات المحطة: [[for]] + المكان الذي يذهب إليه القطار.
? You ___ have to book. Just come in! || ___ أن تحجز. ادخل فقط!
- don't *
- mustn't
- aren't
> بعد الفراغ [[have to]]، والذي يسبقها في النفي [[don't]].
~~~

## الجزء ٢: ٨ جمل و ٨ نصوص (LanguageCert Reading 4)

الجملة تقول **المعنى نفسه** الذي في النص، لكن بكلمات أخرى. فالكلمات لا تتكرر غالبًا، والمعنى هو الرابط. أشهر التحويلات:

| اللافتة | الجملة التي تناسبها |
|---|---|
| [[No parking]] | [[You mustn't leave your car here.]] |
| [[Free entry]] | [[You don't have to pay.]] |
| [[Closed on Monday]] | [[You can't come in on Monday.]] |
| [[Pay here]] | [[This is where you pay.]] |
| [[Danger!]] | [[You have to be careful.]] |
| [[Every 10 minutes]] | [[You don't have to wait a long time.]] |

لاحظ: النص لافتة، والجملة تبدأ غالبًا بـ [[You]] + [[must / mustn't / can / can't / don't have to]]. كان درس اللافتات تحضيرًا لهذا الجزء.

**الطريقة:**

1. مرّ على النصوص أولًا، واكتب بجانب كل نص كلمتين بالعربية: «ممنوع الوقوف»، «مجانًا».
2. حُلّ السهل أولًا واشطبه. كلما شطبت نصًا صار الباقي أسهل.
3. إذا كانت جملتان تناسبان النص نفسه، فارجع إلى الكلمة الصغيرة: [[mustn't]] أم [[don't have to]]؟ [[before]] أم [[after]]؟
4. لا تترك خانة فارغة. إذا بقي نصان ولم تعرف، فصِلهما.

~~~quiz Choose the sentence that means the same as the sign. (اختر الجملة التي تعني ما تعنيه اللافتة)
? FREE PARKING: You ___ pay to park here. || «وقوف مجاني»: ___ أن تدفع مقابل الوقوف هنا.
- don't have to *
- mustn't
- have to
> [[Free]] = مجانًا، أي لست مضطرًا أن تدفع. أما [[mustn't]] فمنع، ولا أحد يمنعك من الدفع.
? NO PHOTOS: You ___ take photos here. || «ممنوع التصوير»: ___ أن تلتقط صورًا هنا.
- mustn't *
- don't have to
- must
> [[No]] على لافتة تعني منعًا: [[mustn't]].
? OPEN EVERY DAY: You ___ come on Sunday. || «مفتوح كل يوم»: ___ أن تأتي يوم الأحد.
- can *
- can't
- mustn't
> كل يوم يشمل الأحد، إذن [[can]].
~~~

## الجزء ٣: المرشدة في الجولة

أنت مع مجموعة في متحف، والمرشدة تتكلم ببطء وتتوقف بين الجمل. لست مطالبًا بفهم كل كلمة: المطلوب **أين، ومتى، وما الممنوع**.

~~~en Guide=f
Guide: Good morning, everyone, and welcome to the Town Museum. || صباح الخير جميعًا، ومرحبًا بكم في متحف المدينة.
Guide: This building is two hundred years old. || عمر هذا المبنى مئتا سنة.
Guide: We start in this room. Look at the old boats on your left. || نبدأ في هذه الغرفة. انظروا إلى القوارب القديمة على يساركم.
Guide: You can take photos, but you mustn't touch the boats. || يمكنكم أن تلتقطوا الصور، لكن يُمنع أن تلمسوا القوارب.
Guide: The cafe and the toilets are on the first floor. || المقهى ودورات المياه في الطابق الأول.
Guide: Please come back to this door at half past eleven. || من فضلكم ارجعوا إلى هذا الباب في الحادية عشرة والنصف.
~~~

| الإشارة | ماذا تعني |
|---|---|
| تتوقف وتنظر إليكم | الجملة التالية مهمة |
| تشير بيدها | مكان: [[on your left, over there]] |
| ترفع أصابعها | رقم أو ساعة |
| [[but you mustn't …]] | منع: استمع إلى الفعل الذي بعدها |

فاتك شيء؟ انتظر التوقف واسأل: [[Sorry, what time do we come back?]] أو اسأل أحدًا من المجموعة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The museum building is ___ years old. || عمر مبنى المتحف:
- two hundred *
- twenty
- two
> قالت المرشدة: [[two hundred years old]].
? The cafe is on the ___ floor. || المقهى في الطابق:
- first *
- second
- third
> [[The cafe and the toilets are on the first floor.]]
? The group must be at the door at ___. || يجب أن تكون المجموعة عند الباب في الساعة:
- 11:30 *
- 10:30
- 12:30
> [[half past eleven]] = ١١:٣٠.
~~~

## الجزء ٤: تكتب ما سمعته

رسالة صوتية بالإنجليزية، وزوجتك أو مديرك يريد المعلومات **مكتوبة بالعربية**. المتكلم بطيء ويكرّر، وأنت تكتب **الأسماء والأرقام والأسعار** فقط:

~~~en رسالة صوتية من شركة رحلات
f: Hello. This is Nile Trips, about your trip to Luxor. || مرحبًا. معكم «نايل تريبس»، بخصوص رحلتكم إلى الأقصر.
f: The bus leaves on Friday at six thirty in the morning. || تغادر الحافلة يوم الجمعة في السادسة والنصف صباحًا.
f: That's Friday, at six thirty. || أكرّر: الجمعة، في السادسة والنصف.
f: The price is forty pounds for adults, and twenty for children. || السعر أربعون جنيهًا للكبار، وعشرون للأطفال.
f: Please bring your passports. Our phone number is 07700 900562. || من فضلكم أحضروا جوازات سفركم. رقمنا 07700 900562.
~~~

| الخانة | الورقة التي تتركها |
|---|---|
| من | «نايل تريبس» (رحلة الأقصر) |
| متى | الجمعة ٦:٣٠ صباحًا |
| كم السعر | الكبير ٤٠، والطفل ٢٠ |
| ماذا نُحضر | جوازات السفر |
| الهاتف | 07700 900562 |

**ارسم الخانات قبل أن تشغّل الرسالة.** اكتب الأرقام بالأرقام لا بالحروف. والمرة الثانية للمراجعة، لا للكتابة من البداية. واسم لا تعرف كيف تكتبه؟ اكتبه كما سمعته وضع بجانبه علامة استفهام.

~~~fill Write the times in numbers. (اكتب الأوقات بالأرقام)
Quarter past four is [4:15/4.15]. || الرابعة والربع هي ٤:١٥.
Quarter to four is [3:45/3.45]. || الرابعة إلا ربعًا هي ٣:٤٥.
Half past eleven is [11:30/11.30]. || الحادية عشرة والنصف هي ١١:٣٠.
~~~

## قلها بصوتك

~~~speak
Change here for the airport. || بدّل القطار هنا للذهاب إلى المطار.
You mustn't leave your car here. || يُمنع أن تترك سيارتك هنا.
You don't have to wait a long time. || لست مضطرًا أن تنتظر طويلًا.
Sorry, what time do we come back? || عذرًا، في أي ساعة نعود؟
The bus leaves on Friday at six thirty. || تغادر الحافلة يوم الجمعة في السادسة والنصف.
~~~

## إملاء

~~~dictate
Please keep this door closed.
f: The last bus leaves at midnight.
You must show your ticket here.
f: The museum is closed on Monday.
~~~

## استمع وأجب

~~~hear Guide=f Man=m
Guide: We have one hour here. Please be at the bus at two o'clock. || معنا ساعة هنا. من فضلكم كونوا عند الحافلة في الساعة الثانية.
? What time is it now? || كم الساعة الآن؟
- 1:00 *
- 2:00
- 3:00

Guide: This is the oldest house in the town. You can look around, but please don't sit on the chairs. || هذا أقدم بيت في البلدة. يمكنكم أن تتجوّلوا وتنظروا، لكن من فضلكم لا تجلسوا على الكراسي.
? What mustn't they do? || ما الممنوع عليهم؟
- look around || أن يتجوّلوا وينظروا
- sit down on the chairs * || أن يجلسوا على الكراسي
- go into the house || أن يدخلوا البيت

Man: Your taxi is here at quarter past four. It's a white car, and the driver's name is Paul. || ستكون سيارة الأجرة هنا في الرابعة والربع. إنها سيارة بيضاء، واسم السائق بول.
? Which note is right? || أي ملاحظة صحيحة؟
- Paul, white car, 4:15 * || بول، سيارة بيضاء، ٤:١٥
- Paul, white car, 3:45 || بول، سيارة بيضاء، ٣:٤٥
- Mr White, 4:15 || السيد وايت، ٤:١٥
~~~`,
          deep: {
            why: R`الجزءان معًا ١٣ درجة على نصوص من سطر أو سطرين، من نوع تراه كل يوم في أي بلد. ومن يخسر فيهما يخسر لأنه اختار كلمة **تشبه** الصحيحة، لا لأنه لا يعرف الكلمة.`,
            how: R`في Section 4: خمّن الكلمة قبل أن ترى الاختيارات، ثم اقرأ الجملة حتى آخرها. في Reading 4: ترجم اللافتة إلى «ماذا أفعل؟» بالعربية، وابحث عن الجملة التي تقول الفعل نفسه. وفي الاستماع: ارسم الخانات الفارغة أولًا.`,
            when: R`ابدأ بهذه النصوص القصيرة إذا كنت متوترًا في أول الامتحان: فهي تعطيك درجات سريعة. وإذا توقفت عند نص أكثر من دقيقة، فضع عليه علامة وأكمل، ثم ارجع إليه في النهاية.`,
            mistakes: R`- تختار لأن الكلمة موجودة في الجملة وفي النص. في LanguageCert 4 هذا التكرار فخ في الغالب.
- تقرأ حتى الفراغ وتختار. والدليل غالبًا **بعده**.
- تصل [[You don't have to]] بلافتة منع. راجع درس [[mustn't]].
- تستخدم النص نفسه مرتين وتترك نصًا دون جملة: ٨ جمل و ٨ نصوص، فإذا بقي نص فهناك خطأ في مكان ما.
- في الرسالة الصوتية تكتب كل كلمة، فيفوتك الرقم.
- تكتب [[4:15]] لـ [[quarter to four]]: [[to]] قبل الساعة، و [[past]] بعدها. والصحيح ٣:٤٥.`
          },
          try: R`صوّر ٥ لافتات أو ملصقات بالإنجليزية من البيت أو الشارع، وغطِّ كلمة في كل صورة بإصبعك. هل يستطيع شخص آخر أن يخمّنها؟ إذا لم يستطع، فهذه الكلمة ليست هي الدليل.`,
          practice: [
            { lvl: 'سريع', t: R`**What is it, and where is it? (ما نوع النص، وأين تجده؟)** اكتب نوع كل نص ومكانه: (١) [[Serve cold. Best before 10 May.]] (٢) [[Mind the gap]] (٣) [[Two nights for the price of one!]] (٤) [[The train at platform 2 is for London only.]] (٥) [[Soup of the day £4]]`,
              done: R`٥ أنواع مختلفة، ومكان كل نص`,
              sol: R`| النص | النوع | المكان | الدليل |
|---|---|---|---|
| (١) | ملصق على منتج | علبة أو زجاجة | [[Best before]] = صالح حتى |
| (٢) | لافتة تحذير | رصيف القطار | [[Mind]] = انتبه إلى |
| (٣) | إعلان بيع (عرض) | فندق | [[nights, price]] |
| (٤) | إعلان عام | محطة | [[platform, train]] |
| (٥) | قائمة طعام | مطعم | [[soup]] وسعر |

هذه هي الأنواع نفسها المكتوبة في دليل Pearson لـ Section 4. عندما تعرف النوع، يُستبعد نصف الاختيارات وحده. والخطأ الشائع: أن تقرأ الكلمات واحدة واحدة دون أن تسأل أولًا «أين أرى هذا النص؟».` },
            { lvl: 'تطبيق', t: R`**Pearson Section 4: Choose the correct word. (اختر الكلمة الصحيحة)** ٥ نصوص و ٥ فراغات، في ٤ دقائق (وقت للتدريب، ليس من الدليل). خمّن الكلمة قبل أن تنظر إلى الاختيارات.`,
              done: R`٤ من ٥ على الأقل`,
              sol: R`~~~read Five short texts
Text 1: This … is out of order. Please use the stairs. || نص ١: هذا الـ … معطّل. من فضلك استخدم الدرج.
Text 2: Platform 3 is closed today. Please … platform 5. || نص ٢: الرصيف ٣ مغلق اليوم. من فضلك … الرصيف ٥.
Text 3: All our meals come … rice or salad. || نص ٣: كل وجباتنا تأتي … أرز أو سلطة.
Text 4: Children under five … have to pay. || نص ٤: الأطفال دون الخامسة … مضطرين إلى الدفع.
Text 5: Stay for three nights and only … for two! || نص ٥: أقم ثلاث ليالٍ و … ثمن ليلتين فقط!
? Text 1 || نص ١
- lift * || مصعد
- road || طريق
- flight || رحلة طيران
? Text 2 || نص ٢
- use * || استخدم
- miss || تفوّت
- follow || اتبع
? Text 3 || نص ٣
- by || بـ (للوسيلة)
- with * || مع
- to || إلى
? Text 4 || نص ٤
- mustn't || يُمنع
- don't * || لا (ليسوا مضطرين)
- aren't || ليس (قبل صفة أو مكان)
? Text 5 || نص ٥
- cost || يكلّف
- sell || يبيع
- pay * || يدفع
~~~

**لماذا؟**

- (١) الدليل **بعد** الفراغ: [[use the stairs]].
- (٣) الطعام يأتي **ومعه** شيء: [[with]]. و [[by]] للمواصلات.
- (٤) [[have to]] موجودة، فالذي قبلها [[don't]]. وتركيب [[mustn't have to]] غير موجود.
- (٥) [[cost]] للشيء لا للزبون: الغرفة [[costs]]، وأنت [[pay]].` },
            { lvl: 'تطبيق', t: R`**LanguageCert Reading 4: Match the sentences with the texts. (صِل الجمل بالنصوص)** في ٨ دقائق (وقت للتدريب أيضًا). يُستخدم كل نص مرة واحدة.

| | النص |
|---|---|
| A | [[NO ENTRY. Exit only.]] |
| B | [[Mind your head!]] |
| C | [[TAXIS. Please wait here.]] |
| D | [[Children under 5 travel free]] |
| E | [[This lift is broken]] |
| F | [[Airport trains: every 10 minutes]] |
| G | [[Ticket office closed on Sundays. Tickets online.]] |
| H | [[Quiet room. No phone calls.]] |

(١) [[You mustn't go in here.]] (٢) [[You don't have to pay for a baby.]] (٣) [[You must use the stairs.]] (٤) [[It's Sunday, so you can't buy a ticket from a person here.]] (٥) [[Be careful! The door is very low.]] (٦) [[You don't have to wait a long time.]] (٧) [[You can't talk to your friend on the phone.]] (٨) [[You can find a car to take you home.]]`,
              done: R`٧ من ٨ على الأقل، وكل حرف مرة واحدة`,
              sol: R`| الجملة | النص | الرابط |
|---|---|---|
| (١) | A | [[No entry]] = ممنوع الدخول |
| (٢) | D | الرضيع عمره أقل من ٥ سنوات، و [[free]] = لست مضطرًا أن تدفع |
| (٣) | E | المصعد معطّل، إذن الدرج |
| (٤) | G | [[closed on Sundays]]، والتذاكر عبر الإنترنت فقط |
| (٥) | B | انتبه إلى رأسك = الباب منخفض |
| (٦) | F | كل عشر دقائق = لن تنتظر طويلًا |
| (٧) | H | [[No phone calls]] |
| (٨) | C | موقف سيارات الأجرة |

~~~en الجمل ومعناها
You mustn't go in here. || (١) يُمنع أن تدخل من هنا.
You don't have to pay for a baby. || (٢) لست مضطرًا أن تدفع مقابل طفل رضيع.
You must use the stairs. || (٣) يجب أن تستخدم الدرج.
It's Sunday, so you can't buy a ticket from a person here. || (٤) اليوم الأحد، فلا يمكنك أن تشتري تذكرة من موظف هنا.
Be careful! The door is very low. || (٥) انتبه! الباب منخفض جدًا.
You don't have to wait a long time. || (٦) لست مضطرًا أن تنتظر طويلًا.
You can't talk to your friend on the phone. || (٧) لا يمكنك أن تكلّم صديقك بالهاتف.
You can find a car to take you home. || (٨) يمكنك أن تجد سيارة توصلك إلى البيت.
~~~

**الفخاخ:** [[wait]] موجودة في (٦) وفي النص C، لكنهما لا يتطابقان. و (٢) و (٦) كلتاهما [[You don't have to]]، والفرق في الموضوع: مال أم وقت. و (٨) فيها [[car]]، ولا توجد [[car]] في أي نص: سيارة الأجرة سيارة.` },
            { lvl: 'تطبيق', t: R`**Listen and answer. (استمع وأجب)** جولة مع مرشد: استمع مرة واحدة وأجب عن ٤ أسئلة، كما يحدث في الواقع.`,
              done: R`٣ من ٤ من أول استماع`,
              sol: R`~~~hear Guide=m
Guide: Hello, and welcome to the boat trip. My name is Leo. || مرحبًا، وأهلًا بكم في رحلة القارب. اسمي ليو.
Guide: The trip takes one hour. || تستغرق الرحلة ساعة واحدة.
? How long is the trip? || كم تستغرق الرحلة؟
- 1 hour * || ساعة واحدة
- 2 hours || ساعتان
- 4 hours || ٤ ساعات

Guide: On your right, you can see the old market. It opens every day at seven. || على يمينكم ترون السوق القديم. يفتح كل يوم في السابعة.
? Where is the market? || أين السوق؟
- on the left || على اليسار
- on the right * || على اليمين
- behind the boat || خلف القارب

Guide: Please don't stand up on the boat. It's dangerous. || من فضلكم لا تقفوا في القارب. هذا خطر.
? What must they do? || ماذا يجب أن يفعلوا؟
- sit down * || أن يبقوا جالسين
- stand up || أن يقفوا
- swim || أن يسبحوا

Guide: We stop here for tea. The boat leaves again at four fifteen. || نتوقف هنا لنشرب الشاي. يغادر القارب مرة أخرى في الرابعة والربع.
? What time does the boat leave? || متى يغادر القارب؟
- 4:15 *
- 4:50
- 5:15
~~~

**السؤال الثالث:** السؤال معكوس. الكلام قال ما لا يفعلونه، والسؤال يسأل عمّا يجب أن يفعلوه. [[don't stand up]] = [[sit down]].` },
            { lvl: 'تطبيق', t: R`**Listen and complete the note in Arabic. (استمع وأكمل الملاحظة بالعربية)** استمع إلى الرسالة مرتين، واملأ ٥ خانات: من المتصل، وما المشكلة، والموعد الجديد، والبوابة، والهاتف.`,
              done: R`الخانات الخمس ممتلئة بعد المرة الثانية، والأرقام دقيقة`,
              sol: R`الرسالة:

~~~hear
m: Hello, Ms Clark. This is City Air, about your flight to Athens. || مرحبًا يا سيدة كلارك. معكِ «سيتي إير»، بخصوص رحلتكِ إلى أثينا.
m: Your flight is two hours late. The new time is eight twenty this evening. || رحلتكِ متأخرة ساعتين. الموعد الجديد الثامنة وعشرون دقيقة هذا المساء.
m: That's eight twenty, from gate nineteen. || أكرّر: الثامنة وعشرون دقيقة، من البوابة رقم تسعة عشر.
m: Any questions? Please call 07700 900781. || هل لديكِ أي أسئلة؟ من فضلكِ اتصلي بالرقم 07700 900781.
? What time is on the old ticket? || ما الموعد القديم المكتوب على التذكرة؟
- 6:20 *
- 8:20
- 10:20
~~~

والملاحظة:

| الخانة | تكتب |
|---|---|
| من | «سيتي إير»، إلى السيدة كلارك |
| المشكلة | رحلة أثينا متأخرة ساعتين |
| الموعد الجديد | ٨:٢٠ مساء اليوم |
| البوابة | ١٩ (وليس ٩٠) |
| الهاتف | 07700 900781 |

**راجع الرقمين الخطرين:** في [[nineteen]] يقع الضغط على آخر الكلمة، وفي [[ninety]] على أولها. والموعد قيل **مرتين**، فإذا كتبته من المرة الأولى، فاجعل المرة الثانية للتأكد.` },
            { lvl: 'تحدي', t: R`**Role play: at the station. (لعب أدوار: في المحطة)** المواصلات العامة أحد مواقف Pearson Section 12: [[You are at a station. The examiner works there. Say hello. Ask for a ticket to the airport. Ask about the time and the platform. Answer the question. Say thank you and goodbye.]] ١٥ ثانية للقراءة، ودقيقة ونصف للكلام. سجّل الدورين وقيّم نفسك بالجدول.`,
              done: R`نفّذت كل التعليمات، والوقت بين دقيقة ودقيقة ونصف`,
              sol: R`**نسخة نموذجية:**

~~~en You=f Examiner=m
You: Hello! Can I have a ticket to the airport, please? || مرحبًا! هل يمكنني الحصول على تذكرة إلى المطار من فضلك؟
Examiner: Of course. Single or return? || بالطبع. ذهاب فقط أم ذهاب وعودة؟
You: A single, please. How much is it? || ذهاب فقط من فضلك. كم سعرها؟
Examiner: It's nine pounds fifty. || تسعة جنيهات وخمسون بنسًا.
You: Here you are. What time is the next train? || تفضّل. متى القطار التالي؟
Examiner: It's in ten minutes. What time is your flight? || بعد عشر دقائق. متى رحلتكِ؟
You: It's at five o'clock. How long does it take to get there? || في الساعة الخامسة. كم يستغرق الوصول إلى هناك؟
Examiner: It takes half an hour. || يستغرق نصف ساعة.
You: Great. Which platform is it? || رائع. أي رصيف؟
Examiner: Platform seven. Go up the stairs and turn right. || الرصيف رقم سبعة. اصعدي الدرج وانعطفي يمينًا.
You: Up the stairs, and right. Do I have to change? || أصعد الدرج، ثم يمينًا. هل يلزمني أن أبدّل القطار؟
Examiner: No, you don't. || لا، لستِ مضطرة.
You: Thank you very much. Goodbye! || شكرًا جزيلًا. مع السلامة!
~~~

| قيّم نفسك | ٢ | ١ | ٠ |
|---|---|---|---|
| التعليمات | كلها | تنقص واحدة | تنقص أكثر |
| الأسئلة | ٣ أسئلة بترتيب كلمات صحيح: [[What time is, How long does, Which]] | خطأ واحد | بكلمة واحدة |
| التفاعل | كرّرت المعلومة: [[Up the stairs, and right]] | رددت فقط | سكتّ |
| كلمات الوحدة | [[single, platform, change]] | واحدة | لا شيء |
| النطق | يفهم السامع كل شيء | يفهم أغلبه | لا يفهم |

هذا تقدير لك أنت، وليس الجدول الرسمي. ٧ من ١٠ أو أكثر: أكمل. أقل من ذلك: أعد البطاقة نفسها غدًا.

**إذا قال الممتحن رقمًا أو اتجاهًا:** كرّره بصوت عالٍ. تكسب ثانيتين للتفكير، ويظهر أنك فهمت. والخطأ الشائع: أن تسأل بكلمة واحدة ([[Time?]]) بدل سؤال كامل.` },
          ],
          ref: [
            { t: "Pearson English International Certificate A1: Section 4، Gap fill (ص ١٣)", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf" },
            { t: "LanguageCert ESOL handbook: Preliminary A1، Reading 4 (ص ١٥)", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf" },
            { t: "CEFR Companion volume: Understanding as a member of a live audience، و Relaying specific information in writing، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
      ]
    },
]);
