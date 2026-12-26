// الوحدة ٦ من كورس الإنجليزي A1: التسوّق والنقود. الشكل والقواعد: tools/lang/WRITING.md والوحدة ١ (01.js).
MORE("ena1", [
    {
      t: "التسوّق والنقود (Shopping)",
      l: 1,
      n: R`تسأل عن السعر وتفهم الرد، وتقيس الملابس وتقول ما مشكلة المقاس، وتقارن بين شيئين وتختار، وتشتري عبر الإنترنت وتُرجِع ما لم يكن مناسبًا. والقواعد كلها في خدمة الموقف: [[one]] حتى لا تكرّر الاسم، و [[cheaper than]] و [[the best]] حتى تختار.`,
      goal: [R`أن تفهم أي سعر من أول مرة، وتقول الأرقام حتى المليون`, R`أن تصف ملابس أي شخص بلونها ومقاسها`, R`أن تقيس قطعة وتطلب مقاسًا أو لونًا آخر بأدب`, R`أن تستخدم [[too]] و [[enough]] و [[one]] بشكل صحيح`, R`أن تقارن بين شيئين، وتقول الأفضل والأرخص بين الجميع`, R`أن تقرأ دليل المركز التجاري وإعلانات المتاجر`, R`أن تُكمل طلبًا عبر الإنترنت، وتكتب رسالة إرجاع في ٣٠ كلمة`],
      time: "نحو ١١ ساعة: ساعة وربع لكل درس، والباقي للمشاريع",
      pre: ["ena1/How much rice do we need?", "ena1/Can I have a coffee, please?"],
      projects: [
        { lvl: 'صغير', t: R`كتالوج خزانة ملابسك`, what: R`اصنع كتالوجًا بالإنجليزية لـ ٨ قطع من ملابسك: الاسم، واللون، والمقاس، والمادة، وسعرًا متخيَّلًا بالجنيه الإسترليني. واكتب تحته ٤ جمل: أغلى قطعة، وأرخص قطعة، والقطعة المفضلة، وقطعة لم تعد تلبسها ولماذا.`,
          done: R`٨ صفوف كاملة، و ٤ جمل فيها [[the most expensive]] و [[the cheapest]] و [[too]]`,
          sol: R`**نموذج:**

| [[Item]] | [[Colour]] | [[Size]] | [[Material]] | [[Price]] |
|---|---|---|---|---|
| [[coat]] | [[dark blue]] | [[L]] | [[wool]] | £90 |
| [[jacket]] | [[brown]] | [[M]] | [[leather]] | £120 |
| [[shirt]] | [[white]] | [[M]] | [[cotton]] | £25 |
| [[T-shirt]] | [[black]] | [[L]] | [[cotton]] | £8 |
| [[jeans]] | [[light blue]] | [[34]] | [[cotton]] | £40 |
| [[trousers]] | [[grey]] | [[34]] | [[cotton]] | £35 |
| [[sweater]] | [[green]] | [[S]] | [[wool]] | £30 |
| [[shoes]] | [[black]] | [[9]] | [[leather]] | £60 |

~~~en
My leather jacket is the most expensive: a hundred and twenty pounds. || سترتي الجلدية هي الأغلى: مئة وعشرون جنيهًا.
My black T-shirt is the cheapest. || قميصي الأسود القصير الأكمام هو الأرخص.
My favourite is the blue coat, because it's warm. || المفضل عندي المعطف الأزرق، لأنه دافئ.
I never wear the green sweater. It's too small for me. || لا ألبس الكنزة الخضراء أبدًا. إنها صغيرة عليّ.
~~~

**كلمتان جديدتان من الجدول:** [[wool]] صوف، و [[cotton]] قطن. ستجدهما على البطاقة الصغيرة داخل أي قطعة ملابس، فافتحها وانظر.` },
        { lvl: 'صغير', t: R`إعلان متجرك`, what: R`أنت تملك متجرًا (من أي نوع). اكتب إعلانًا بالإنجليزية: اسم المتجر، وماذا يبيع، وعرض الأسبوع بالأسعار، والمواعيد، والعنوان. ثم سجّله مثل إعلان في الإذاعة في ٢٠ ثانية.`,
          done: R`٥ معلومات، وعرض فيه سعران، ومقارنة أو [[the best]]، وتسجيل`,
          sol: R`**نموذج:**

~~~en Nile Phones
m: Nile Phones! The best prices in town! || نايل فونز! أفضل الأسعار في المدينة!
m: New phones from ninety-nine pounds. || هواتف جديدة ابتداءً من تسعة وتسعين جنيهًا.
m: This week only: buy a phone and get a case for one pound! || هذا الأسبوع فقط: اشترِ هاتفًا وخذ غطاءً بجنيه واحد!
m: We are cheaper than the big stores, and we are friendlier too! || نحن أرخص من المتاجر الكبيرة، وألطف أيضًا!
m: Open every day from ten to ten, at 15 River Street. || نفتح كل يوم من العاشرة إلى العاشرة، في ١٥ شارع ريفر.
~~~

**لماذا الأرقام محددة:** عبارة «أسعار رائعة» لا يتذكرها أحد، أما [[from ninety-nine pounds]] فتبقى في الذاكرة. والأمر نفسه في أي كتابة: الرقم أقوى من الصفة.` },
        { lvl: 'متوسط', t: R`قارن قبل أن تشتري`, what: R`اختر منتجًا تريده فعلًا، وابحث عن ٣ طرازات منه في موقع إنجليزي. اصنع جدول مقارنة (السعر، والحجم أو الوزن، والمادة، والتقييم)، واكتب ١٠ جمل: ٤ مقارنات، وجملتين بـ [[the … est / most]]، وجملة بـ [[as … as]]، وقرارك مع سببين.`,
          done: R`جدول ٣ × ٤، و ١٠ جمل بالعدد المطلوب من كل نوع، وقرار`,
          sol: R`**نموذج (حواسيب محمولة):**

| | [[A]] | [[B]] | [[C]] |
|---|---|---|---|
| [[Price]] | £300 | £550 | £900 |
| [[Weight]] | 2.1 kg | 1.4 kg | 1.4 kg |
| [[Material]] | [[plastic]] | [[metal]] | [[metal]] |
| [[Stars]] | 3.5 | 4.5 | 4.6 |

~~~en
I need a new computer for my English course. || أحتاج إلى حاسوب جديد لدورة الإنجليزية.
A is cheaper than B. || A أرخص من B.
B is lighter than A. || B أخف من A.
C is more expensive than B. || C أغلى من B.
A is heavier than the other two. || A أثقل من الاثنين الآخرين.
C is the most expensive, and it has the best rating. || C هو الأغلى، وله أفضل تقييم.
A is the cheapest, but it's plastic. || A هو الأرخص، لكنه من البلاستيك.
B is as light as C. || B خفيف مثل C.
I'd like B, because it's much cheaper than C. || أريد B، لأنه أرخص من C بكثير.
And it's almost as good as C! || وهو جيد تقريبًا مثل C!
~~~

**املأ الجدول أولًا ثم اكتب:** كل خانة فيها فرق = جملة جاهزة. كثيرون يتوقفون أمام صفحة فارغة لأنهم يبدؤون بالجمل.` },
        { lvl: 'متوسط', t: R`متجر في البيت`, what: R`اجمع ١٠ أشياء من البيت، وضع على كل منها بطاقة بسعر بالإنجليزية. فرد من العائلة زبون وأنت البائع، ثم بالعكس. يجب أن يحدث: سؤال عن سعر، وطلب مقاس أو لون آخر، وشيء غالٍ، ودفع وباقٍ. سجّل، واكتب الأخطاء وتصحيحها.`,
          done: R`تسجيلان، و ٣ عمليات بيع على الأقل بباقٍ صحيح، و ٣ أخطاء مصحَّحة`,
          sol: R`**ورقة البائع:**

~~~en
Hello! Can I help you? || أهلًا! هل يمكنني مساعدتك؟
What size are you? || ما مقاسك؟
Sorry, we don't have it in blue. || عذرًا، ليس عندنا منه باللون الأزرق.
That's fourteen pounds, please. || المجموع أربعة عشر جنيهًا من فضلك.
Here's your change and your receipt. || تفضّل الباقي والإيصال.
~~~

**وورقة الزبون:**

~~~en
I'm just looking, thanks. || أتفرّج فقط، شكرًا.
How much are these? || بكم هذه؟
Do you have a bigger one? || هل عندكم واحد أكبر؟
That's too expensive for me. || هذا غالٍ عليّ أكثر من اللازم.
I'd like this one, please. || أريد هذا من فضلك.
~~~

**أخطاء ستحدث غالبًا:**

| ما قيل | الصواب |
|---|---|
| [[How much is these shoes?]] | [[How much are these shoes?]] |
| [[I want the blue.]] | [[I'd like the blue one.]] |
| [[It's more cheap.]] | [[It's cheaper.]] |

**الحساب في ذهنك بالإنجليزية هو التمرين الحقيقي:** قل الأرقام بصوت عالٍ وأنت تحسب الباقي: [[fourteen… twenty… six pounds change]].` },
        { lvl: 'كبير', t: R`متجر كامل على الإنترنت (على الورق أو بـ HTML)`, what: R`صمّم متجرًا على الإنترنت بالإنجليزية: (١) صفحة فيها ٦ منتجات، لكل منها اسم ووصف في سطر وسعر، (٢) استمارة طلب بـ ٨ خانات، (٣) رسالة تأكيد طلب، (٤) رسالة زبون فيها مشكلة، (٥) رد المتجر، (٦) صفحة أسئلة شائعة بـ ٥ أسئلة وإجاباتها. وإن كنت تتعلم HTML في هذا الموقع، فاصنعها صفحة حقيقية.`,
          done: R`الأجزاء الستة، وكل وصف فيه صفتان، والرد يحلّ المشكلة، والأسئلة بترتيب كلمات صحيح`,
          sol: R`**(١) المنتجات**

| [[Product]] | [[Description]] | [[Price]] |
|---|---|---|
| [[City bag]] | [[A small black leather bag for work.]] | £45 |
| [[Winter hat]] | [[A warm red hat for cold days.]] | £12 |
| [[Round clock]] | [[A big round wood clock for your kitchen.]] | £30 |
| [[Nile cup]] | [[A big blue cup for your morning coffee.]] | £7 |
| [[Baby shoes]] | [[Beautiful white shoes for small feet.]] | £18 |
| [[Travel bottle]] | [[A light metal bottle for hot or cold drinks.]] | £15 |

**(٢) الاستمارة:** [[First name, Last name, Email address, Phone number, Address line 1, Town or city, Postcode, Country]]

**(٣) تأكيد الطلب**

~~~en
f: Dear Mr Nabil, thank you for your order. || عزيزي السيد نبيل، شكرًا على طلبك.
f: Order number 20517: one round clock, thirty pounds. || الطلب رقم ٢٠٥١٧: ساعة مستديرة واحدة، ثلاثون جنيهًا.
f: Delivery is free. It arrives on Monday. || التوصيل مجاني. يصل يوم الاثنين.
~~~

**(٤) المشكلة**

~~~en
m: Hello. My order number is 20517. || مرحبًا. رقم طلبي ٢٠٥١٧.
m: The clock is beautiful, but it doesn't work. || الساعة جميلة، لكنها لا تعمل.
m: Could you send me another one, please? Karim Nabil || هل يمكنكم أن ترسلوا لي واحدة أخرى من فضلكم؟ كريم نبيل
~~~

**(٥) الرد**

~~~en
f: Dear Mr Nabil, this is about order 20517. We are very sorry. || عزيزي السيد نبيل، هذه الرسالة بخصوص الطلب ٢٠٥١٧. نحن آسفون جدًا.
f: Your new clock arrives on Thursday. || تصل ساعتك الجديدة يوم الخميس.
f: You don't need to return the old one. || لا تحتاج إلى إرجاع القديمة.
~~~

**(٦) أسئلة شائعة**

~~~en
How much is delivery? It's three pounds, and it's free for orders from thirty pounds. || كم ثمن التوصيل؟ ثلاثة جنيهات، وهو مجاني للطلبات من ثلاثين جنيهًا فأكثر.
How long does it take? Two or three days. || كم يستغرق؟ يومين أو ثلاثة.
Can I return a product? Yes, you can, within thirty days. || هل يمكنني إرجاع منتج؟ نعم، خلال ثلاثين يومًا.
Can I pay by card? Yes, or online from your phone. || هل يمكنني الدفع بالبطاقة؟ نعم، أو عبر الإنترنت من هاتفك.
Do you have a shop? Yes, at 15 River Street. || هل عندكم متجر؟ نعم، في ١٥ شارع ريفر.
~~~

**ما يصنع الفرق:** رقم الطلب نفسه في ٣ رسائل، والأسعار نفسها في المنتجات والأسئلة. راجع هذا التطابق في النهاية، فهو أول ما يختلّ في المواقع الحقيقية.` },
        { lvl: 'فكرة', t: R`صيّاد الأسعار`, what: R`أسبوعًا كاملًا، كل يوم: ابحث عن سعر شيء واحد بالجنيه الإسترليني من موقع بريطاني، وسعره في بلدك، وقارن بينهما في جملتين بالإنجليزية. وفي النهاية: ما الأرخص هناك؟ وما الأرخص هنا؟`,
          done: R`٧ منتجات بسعرين، و ١٤ جملة، وخلاصة من ٣ جمل`,
          sol: R`**مثال ليوم واحد** (الأرقام للتوضيح، فابحث أنت عن الأرقام الحقيقية):

~~~en Day 1: bread
Bread is one pound twenty in London. || الخبز بجنيه وعشرين بنسًا في لندن.
It's much cheaper in Cairo. || إنه أرخص بكثير في القاهرة.
~~~

**ومثال للخلاصة:**

~~~en
Food is cheaper in Egypt. || الطعام أرخص في مصر.
Phones are more expensive here. || الهواتف أغلى هنا.
The biggest difference is in restaurants. || أكبر فرق في المطاعم.
~~~

**لماذا تنجح هذه الفكرة:** ٧ أيام × جملتا مقارنة = تصبح [[er]] و [[more]] تلقائية، دون أن تفتح تمرينًا واحدًا.` },
      ],
      items: [
        {
          cmd: "How much is it?",
          title: "الأسعار والنقود، والأرقام الكبيرة",
          pre: ["ena1/How much rice do we need?", "ena1/I'm twenty-five years old"],
          desc: R`تسأل عن السعر وتفهم الرد: [[How much is it? / It's twelve pounds fifty.]] وتدفع نقدًا أو بالبطاقة، وتنتظر الباقي والإيصال. وتُكمل الأرقام بعد المئة: [[two hundred and fifty]]، و [[three thousand]]، و [[a million]].`,
          teach: R`## الموقف

أنت في متجر هدايا في لندن. أعجبك كوب وبطاقة، وتريد أن تعرف السعر وتدفع، ومعك ورقة نقدية بعشرين جنيهًا.

## استمع: بكم؟

~~~en Karim=m Seller=f
Karim: Excuse me, how much is this cup? || من فضلكِ، بكم هذا الكوب؟
Seller: It's eight pounds fifty. || ثمانية جنيهات وخمسون بنسًا.
Karim: And how much are these cards? || وبكم هذه البطاقات؟
Seller: They're one pound twenty each. || الواحدة بجنيه وعشرين بنسًا.
Karim: OK. One cup and two cards, please. || حسنًا. كوب واحد وبطاقتان من فضلكِ.
Seller: That's ten pounds ninety. Cash or card? || المجموع عشرة جنيهات وتسعون بنسًا. نقدًا أم بالبطاقة؟
Karim: Cash. Here you are. || نقدًا. تفضّلي.
Seller: Thank you. Here's your change, nine pounds ten, and your receipt. || شكرًا. هذا الباقي، تسعة جنيهات وعشرة بنسات، وهذا الإيصال.
~~~

## استمع: غالٍ جدًا

~~~en Lisa=f Seller=m
Lisa: How much is that phone? || بكم ذلك الهاتف؟
Seller: It's a thousand and fifty pounds. || ألف وخمسون جنيهًا.
Lisa: Wow! That's very expensive. Is there a cheap one? || يا إلهي! هذا غالٍ جدًا. هل يوجد هاتف رخيص؟
Seller: Yes, this one costs two hundred and forty pounds. || نعم، هذا ثمنه مئتان وأربعون جنيهًا.
Lisa: That's a good price. Can I pay by credit card? || هذا سعر جيد. هل يمكنني الدفع ببطاقة الائتمان؟
Seller: Of course. || بالطبع.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
How much [is] this cup? || بكم هذا الكوب؟
The cards are one pound twenty [each]. || البطاقة الواحدة بجنيه وعشرين بنسًا.
That's ten pounds ninety. Cash or [card]? || المجموع عشرة جنيهات وتسعون بنسًا. نقدًا أم بالبطاقة؟
Can I pay [by] credit card? || هل يمكنني الدفع ببطاقة الائتمان؟
~~~

## الكلمات

~~~words السعر
money | المال، النقود | I don't have any money with me. | لا أحمل أي نقود معي.
a price, prices | سعر | The price is on the box. | السعر على العلبة.
cost | يكلّف، ثمنه، وأيضًا: التكلفة | How much does it cost? | كم ثمنه؟
pay | يدفع | Can I pay by card? | هل يمكنني الدفع بالبطاقة؟
cheap | رخيص | This market is very cheap. | هذا السوق رخيص جدًا.
expensive | غالٍ | That bag is too expensive for me. | تلك الحقيبة غالية أكثر من اللازم بالنسبة إليّ.
~~~

~~~words العملات
a pound, pounds | جنيه (إسترليني أو مصري) | It's five pounds. | ثمنه خمسة جنيهات.
a penny, pence | بنس (الجنيه فيه ١٠٠) | It's fifty pence. | ثمنه خمسون بنسًا.
a euro, euros | يورو | A coffee is three euros in Rome. | ثمن القهوة ثلاثة يوروهات في روما.
a dollar, dollars | دولار | It costs ten dollars. | ثمنه عشرة دولارات.
a cent, cents | سنت (الدولار أو اليورو فيه ١٠٠) | It's two dollars and fifty cents. | ثمنه دولاران وخمسون سنتًا.
~~~

~~~words كيف تدفع
cash | النقد، نقدًا | Do you take cash? | هل تقبلون الدفع نقدًا؟
a credit card, credit cards | بطاقة ائتمان | I have a credit card. | لديّ بطاقة ائتمان.
change | الباقي، النقود الصغيرة | Here's your change. | تفضّل الباقي.
a note, notes | ورقة نقدية | I only have a twenty-pound note. | لا أملك إلا ورقة بعشرين جنيهًا.
a receipt, receipts | إيصال | Can I have a receipt, please? | هل يمكنني الحصول على إيصال من فضلك؟
~~~

~~~words أرقام كبيرة
a thousand, thousands | ألف | The computer costs a thousand pounds. | ثمن الحاسوب ألف جنيه.
a million, millions | مليون | Ten million people live here. | يسكن هنا عشرة ملايين شخص.
~~~

عرفت [[a note]] من قبل: ملاحظة مكتوبة. وهنا معناها ورقة نقدية. و [[a card]] أيضًا: بطاقة تهنئة، وبطاقة مصرفية.

## القاعدة ١: تسأل عن السعر

| | شيء واحد | أكثر من شيء |
|---|---|---|
| بكم؟ | [[How much is it?]] | [[How much are they?]] |
| بكم هذا؟ | [[How much is this bag?]] | [[How much are these bags?]] |
| كم ثمنه؟ | [[How much does it cost?]] | [[How much do they cost?]] |
| الرد | [[It's ten pounds.]] | [[They're ten pounds.]] |

نسأل عن السعر بـ [[How much]] **دائمًا**، حتى لو كان الشيء مما يُعَدّ. [[How many is it?]] خطأ: [[How many]] تسأل عن العدد.

«بكم كل هذا؟» = [[How much is that?]] أو [[How much is everything?]]

~~~en
How much are the apples? || بكم التفاح؟
They're two pounds a kilo. || الكيلو بجنيهين.
They're fifty pence each. || الواحدة بخمسين بنسًا.
~~~

«الكيلو بـ …» = [[… a kilo]]، و «الواحدة بـ …» = [[… each]]، دون [[in]] أو [[for]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? How much ___ these bags? || بكم هذه الحقائب؟
- are *
- is
- do
> [[these bags]] جمع، فنقول [[are]].
? How much ___ it cost? || كم ثمنه؟
- does *
- is
- do
> مع الفعل [[cost]] نسأل بـ [[does]]، كما في أي سؤال بالمضارع البسيط مع [[it]].
? The apples are two pounds ___. || التفاح: الكيلو بجنيهين.
- a kilo *
- in a kilo
- of kilo
> «الكيلو بـ…» = [[a kilo]] بعد السعر مباشرة.
~~~

## القاعدة ٢: تقول السعر

| مكتوب | تقول |
|---|---|
| £5 | [[five pounds]] |
| £5.50 | [[five pounds fifty]] أو [[five fifty]] |
| £0.80 أو 80p | [[eighty pence]] أو [[eighty p]] (بي) |
| £1 | [[one pound]] أو [[a pound]] |
| $9.99 | [[nine ninety-nine]] |
| €3.20 | [[three euros twenty]] |

- علامة العملة ([[£]] و [[$]] و [[€]]) تُكتب **قبل** الرقم، وتُقال **بعده**. أما [[p]] فتُكتب بعد الرقم أيضًا: [[80p]].
- [[five fifty]] في الكلام السريع هي £5.50، لا ٥٥٠. وتسمعها مثلها في الساعة أيضًا: [[five fifty]] = ٥:٥٠. والموقف هو الذي يفرّق.
- جمع [[penny]] في الأسعار [[pence]]. والناس في الشارع يقولون [[p]] /piː/.
- الجنيه المصري: [[Egyptian pounds]]. وإذا قلت [[pounds]] وحدها في لندن، فسيفهم الناس أنه الإسترليني.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? £5.50 = five pounds ___ || خمسة جنيهات وخمسون بنسًا
- fifty *
- five
- fifteen
> بعد الجنيهات نقول البنسات: ٥٠ = [[fifty]].
? 80p = eighty ___ || ثمانون بنسًا
- pence *
- pounds
- penny
> جمع [[penny]] في الأسعار [[pence]]، ويقال أيضًا [[eighty p]].
? €3.20 = three ___ twenty || ثلاثة ___ وعشرون سنتًا
- euros *
- cents
- pence
> العملة الكبيرة تأتي بعد الرقم الأول: [[three euros]]، ثم السنتات.
~~~

## القاعدة ٣: الأرقام بعد المئة

| الرقم | بالحروف |
|---|---|
| 100 | [[a hundred]] أو [[one hundred]] |
| 105 | [[a hundred and five]] |
| 250 | [[two hundred and fifty]] |
| 1,000 | [[a thousand]] |
| 3,400 | [[three thousand, four hundred]] |
| 12,650 | [[twelve thousand, six hundred and fifty]] |
| 1,000,000 | [[a million]] |

ثلاث قواعد:

1. [[and]] قبل العشرات والآحاد: بعد [[hundred]] ([[two hundred and fifty]])، وبعد [[thousand]] إذا لم تأتِ بعدها مئات ([[a thousand and fifty]]). والأمريكيون يحذفونها غالبًا.
2. [[hundred, thousand, million]] دون [[s]] بعد رقم: [[three thousand]] لا [[three thousands]].
3. الفاصلة [[,]] في الأرقام للآلاف، والنقطة [[.]] للكسور. [[1,500]] ألف وخمسمئة، و [[1.500]] واحد ونصف.

~~~en
a hundred and twenty || مئة وعشرون
three hundred and sixty-five || ثلاثمئة وخمسة وستون
two thousand, five hundred || ألفان وخمسمئة
seventeen thousand || سبعة عشر ألفًا
a million pounds || مليون جنيه
~~~

~~~fill Complete the numbers. (أكمل الأرقام)
365 = three hundred [and] sixty-five || ثلاثمئة وخمسة وستون
4,000 = four [thousand] || أربعة آلاف
700 = seven [hundred] || سبعمئة
2,000,000 = two [million] || مليونان
~~~

## القاعدة ٤: الكسور والنقطة العشرية

| مكتوب | تقول |
|---|---|
| ½ | [[a half]] أو [[half]] |
| ¼ | [[a quarter]] |
| ¾ | [[three quarters]] |
| 1½ | [[one and a half]] |
| 1.5 | [[one point five]] |
| 2.75 | [[two point seven five]] |

بعد [[point]] تقرأ الأرقام **رقمًا رقمًا**: [[seven five]] لا [[seventy-five]]. أما النقود فتُقرأ عادية: £2.75 = [[two pounds seventy-five]].

~~~en
Half the price! || نصف السعر!
It's one point five kilometres from here. || على بعد كيلومتر ونصف من هنا.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
3.5 = three [point] five || ثلاثة فاصلة خمسة
¾ = three [quarters] || ثلاثة أرباع
2½ = two and a [half] || اثنان ونصف
4.25 = four point two [five] || أربعة فاصلة اثنان خمسة
~~~

## القاعدة ٥: غالٍ ورخيص

| تقول | المعنى |
|---|---|
| [[It's cheap.]] | رخيص |
| [[It's a good price.]] | سعره جيد |
| [[It's quite expensive.]] | غالٍ إلى حد ما |
| [[It's too expensive.]] | غالٍ أكثر من اللازم، لن أشتريه |

[[cheap]] أحيانًا معناها «رخيص وسيئ». فإن كنت تمدح، فـ [[It's a good price]] أفضل. والصفتان للشيء نفسه، أما السعر فهو [[high]] أو [[low]]: [[a low price]]، لا [[a cheap price]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A big cake for two pounds? That's a good ___! || كعكة كبيرة بجنيهين؟ هذا ___ جيد!
- price *
- cheap
- money
> نمدح السعر بـ [[a good price]].
? This shop has very ___ prices. Everything is cheap. || أسعار هذا المتجر ___ جدًا. كل شيء رخيص.
- low *
- short
- little
> السعر نفسه [[high]] أو [[low]].
? £900 for a hat? It's ___ expensive. I can't buy it. || قبعة بـ ٩٠٠ جنيه؟ إنها ___ غالية. لا أستطيع شراءها.
- too *
- low
- cheap
> [[too expensive]] = غالٍ أكثر من اللازم، ولذلك لن تشتريه.
~~~

## القاعدة ٦: عند الصندوق

~~~en ما ستسمعه
That's twenty-three pounds, please. || المجموع ثلاثة وعشرون جنيهًا من فضلك.
Cash or card? || نقدًا أم بالبطاقة؟
Do you need a bag? || هل تحتاج إلى كيس؟
Do you want a receipt? || هل تريد إيصالًا؟
Here's your change. || تفضّل الباقي.
~~~

[[by card]] = بالبطاقة، و [[in cash]] = نقدًا: [[I'd like to pay by card]]. ومتاجر كثيرة في بريطانيا مكتوب عليها [[Card only]]: لا تقبل النقد أبدًا.

~~~order Put the words in order. (رتّب الكلمات)
Can / I / pay / by / card? || هل يمكنني الدفع بالبطاقة؟
Here's / your / change. || تفضّل الباقي.
I'd / like / to / pay / in / cash. || أريد أن أدفع نقدًا.
~~~

## مقارنة بالعربية

- «بكم هذا؟» كلمة السؤال في الأول هنا أيضًا: [[How much is this?]]
- المساومة: في المتاجر البريطانية **لا مساومة**. السعر المكتوب هو السعر. وفي الأسواق المفتوحة يمكنك أن تسأل بأدب: [[Is that your best price?]]
- «احتفظ بالباقي» = [[Keep the change]].
- «ألف ونصف» بالعربية = ١٥٠٠، ولا تُترجم كلمة بكلمة. وبالإنجليزية نقول [[one thousand five hundred]] أو [[fifteen hundred]] (أكثر في الأمريكية).

## النطق

- **[[money]]** /ˈmʌni/ «مَني»: الـ [[o]] تُنطق «أَ».
- **[[receipt]]** /rɪˈsiːt/ «رِسيت»: الـ [[p]] صامتة.
- **[[pound]]** /paʊnd/ بـ p مع نفخة. «باوند» بالباء تُسمع كلمة أخرى.
- **[[thousand]]** /ˈθaʊzənd/ «ثاوزَند» بالثاء.
- **[[euro]]** /ˈjʊərəʊ/ «يورو»: تبدأ بصوت «ي»، ولذلك نقول [[a euro]] لا [[an euro]].
- **[[cheap]]** /tʃiːp/ بحركة طويلة، وتختلف عن [[chip]] /tʃɪp/ (قطعة بطاطس مقلية).
- الفخ القديم: [[thirteen pounds]] أم [[thirty pounds]]؟ اسأل: [[One three or three oh?]]

## قلها بصوتك

~~~speak
Excuse me, how much is this? || من فضلك، بكم هذا؟
How much are these apples? || بكم هذا التفاح؟
It's twelve pounds fifty. || اثنا عشر جنيهًا وخمسون بنسًا.
Can I pay by card, please? || هل يمكنني الدفع بالبطاقة من فضلك؟
That's too expensive for me. || هذا غالٍ عليّ أكثر من اللازم.
~~~

## إملاء

~~~dictate
How much does it cost?
f: It's three pounds twenty.
The computer is nine hundred pounds.
f: Can I have a receipt, please?
Here is your change.
~~~

## استمع وأجب

~~~hear
m: The bag is thirty pounds, and the umbrella is thirteen. || الحقيبة بثلاثين، والمظلة بثلاثة عشر.
? How much is the umbrella? || بكم المظلة؟
- £30
- £13 *
- £43

f: It's four pounds eighty, please. || أربعة جنيهات وثمانون بنسًا من فضلك.
m: Here's a five-pound note. || تفضّلي ورقة بخمسة جنيهات.
? How much is the change? || كم الباقي؟
- 20p *
- 80p
- £1.20

f: How much are the tomatoes? || بكم الطماطم؟
? Choose the answer. || اختر الرد.
- They're red. || لونها أحمر.
- There are six. || عددها ستّ.
- They're two pounds a kilo. * || الكيلو بجنيهين.
~~~`,
          deep: {
            why: R`السعر أكثر رقم ستسمعه في الخارج، ويُقال بسرعة ودون تكرار. وفي A1 معيار مكتوب: «يتعامل مع الأرقام والكميات والأسعار». ويأتي في الامتحان في ملاحظات Pearson Section 3 واستمارة LanguageCert Listening 4.`,
            how: R`عندما تسمع سعرًا، أمسك **الجنيهات** أولًا، وما بعدها بنسات: [[twelve … fifty]]. وإذا سمعت رقمًا واحدًا قصيرًا ([[eighty p]]) فهو أقل من جنيه. وإن شككت، فكرّر السعر بصيغة سؤال: [[Twelve fifty?]]`,
            when: R`[[How much is it?]] في كل مكان. [[How much does it cost?]] للخدمات والأشياء الكبيرة وفي الكتابة. و [[What's the price?]] تقال أقل، وغالبًا مع شيء سعره يتغيّر.`,
            mistakes: R`- [[How many is it?]]: [[How much is it?]]
- [[How much the bag?]]: [[How much is the bag?]]
- [[How much costs it?]]: [[How much does it cost?]]
- [[five pound]]: [[five pounds]].
- [[two hundreds pounds]]: [[two hundred pounds]].
- [[The price is expensive]]: [[It's expensive]] أو [[The price is high]].
- [[Can I pay with cash card?]]: [[by card]] أو [[in cash]].
- [[I have a receipt]] وأنت تطلب: [[Can I have a receipt, please?]]`
          },
          try: R`خذ فاتورة سوبرماركت عندك، واقرأ ١٠ أسعار منها بالإنجليزية كأنها بالجنيه الإسترليني. ثم غطِّ الورقة وقل المجموع.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the prices in words. (اكتب الأسعار بالحروف)** (١) £7 (٢) £3.45 (٣) 60p (٤) $19.99 (٥) €250 (٦) £1,200`,
              done: R`٦ أسعار، والعملة بعد الرقم في الكلام`,
              sol: R`~~~en
seven pounds || (١) سبعة جنيهات
three pounds forty-five || (٢) ثلاثة جنيهات وخمسة وأربعون بنسًا
sixty pence || (٣) ستون بنسًا
nineteen dollars ninety-nine || (٤) تسعة عشر دولارًا وتسعة وتسعون سنتًا
two hundred and fifty euros || (٥) مئتان وخمسون يورو
one thousand two hundred pounds || (٦) ألف ومئتا جنيه
~~~

**إجابات صحيحة أخرى:** (٢) [[three forty-five]] و (٤) [[nineteen ninety-nine]] في الكلام السريع، و (٣) [[sixty p]]، و (٦) [[a thousand two hundred pounds]] أو [[twelve hundred pounds]].

**لماذا:** علامة العملة تُكتب قبل الرقم وتقال بعده، و [[hundred]] و [[thousand]] بلا [[s]] بعد رقم.` },
            { lvl: 'سريع', t: R`**Choose is or are. (اختر is أو are)** (١) [[How much … this book?]] (٢) [[How much … these glasses?]] (٣) [[How much … the milk?]] (٤) [[How much … the bananas?]] (٥) [[How much … these two coffees?]]`,
              done: R`الخمسة صحيحة`,
              sol: R`~~~en
How much is this book? || (١) بكم هذا الكتاب؟
How much are these glasses? || (٢) بكم هذه النظارة؟
How much is the milk? || (٣) بكم الحليب؟
How much are the bananas? || (٤) بكم الموز؟
How much are these two coffees? || (٥) بكم هاتان القهوتان؟
~~~

**لماذا (٢) جمع:** [[glasses]] (النظارة) جمع في الشكل حتى لو كانت نظارة واحدة. **و (٣) مفرد:** [[milk]] لا يُعَدّ.` },
            { lvl: 'تطبيق', t: R`**Complete with the change. (أكمل بالباقي)** اكتب: [[Here's your change: …]] (١) الحساب £6.50 ومعك ورقة بعشرة. (٢) الحساب £14.20 ومعك ورقة بعشرين. (٣) الحساب 75p ومعك جنيه.`,
              done: R`٣ جمل بـ [[Here's your change:]] والمبلغ صحيح`,
              sol: R`~~~en
Here's your change: three pounds fifty. || (١) تفضّل الباقي: ثلاثة جنيهات وخمسون بنسًا.
Here's your change: five pounds eighty. || (٢) تفضّل الباقي: خمسة جنيهات وثمانون بنسًا.
Here's your change: twenty-five pence. || (٣) تفضّل الباقي: خمسة وعشرون بنسًا.
~~~

**الحساب:** ١٠ − ٦٫٥٠ = ٣٫٥٠، و ٢٠ − ١٤٫٢٠ = ٥٫٨٠، و ١٠٠ − ٧٥ = ٢٥ بنسًا. ويصح أيضًا [[twenty-five p]] في (٣).` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** في كل جملة خطأ واحد: (١) [[How much the shoes?]] (٢) [[It costs three hundreds pounds.]] (٣) [[How many is this phone?]] (٤) [[The price is very expensive.]] (٥) [[Can I pay by the cash?]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
How much are the shoes? || (١) بكم الحذاء؟ (ينقصها are)
It costs three hundred pounds. || (٢) ثمنه ثلاثمئة جنيه. (hundred بلا s)
How much is this phone? || (٣) بكم هذا الهاتف؟ (السعر how much)
It's very expensive. || (٤) إنه غالٍ جدًا. (الشيء غالٍ، والسعر high)
Can I pay in cash? || (٥) هل يمكنني الدفع نقدًا؟
~~~

**ويصح أيضًا:** (٤) [[The price is very high.]]، و (٥) [[Can I pay cash?]] أو [[Can I pay by cash?]]` },
            { lvl: 'تحدي', t: R`**Write a dialogue in a shop. (اكتب حوارًا في متجر)** من السؤال إلى الإيصال: اكتب حوارًا في متجر (١٢ سطرًا على الأقل): تسأل عن سعر شيئين، أحدهما غالٍ، فتختار الآخر، وتدفع نقدًا، وتأخذ باقيًا صحيحًا وإيصالًا.`,
              done: R`٣ أسعار على الأقل، والباقي محسوب بشكل صحيح، و [[is / are]] مناسبة للشيء`,
              sol: R`**نموذج:**

~~~en Seller=m Mona=f
Seller: Hello! Can I help you? || أهلًا! هل يمكنني مساعدتكِ؟
Mona: Yes, please. How much is this clock? || نعم، من فضلك. بكم هذه الساعة؟
Seller: It's forty-five pounds. || بخمسة وأربعين جنيهًا.
Mona: Oh, that's too expensive. And how much is that small one? || آه، هذه غالية أكثر من اللازم. وبكم تلك الصغيرة؟
Seller: It's eighteen pounds fifty. || بثمانية عشر جنيهًا وخمسين بنسًا.
Mona: That's a good price. And how much are these pens? || سعر جيد. وبكم هذه الأقلام؟
Seller: They're seventy-five pence each. || القلم الواحد بخمسة وسبعين بنسًا.
Mona: OK. I'd like the small clock and two pens, please. || حسنًا. أريد الساعة الصغيرة وقلمين من فضلك.
Seller: That's twenty pounds. Cash or card? || المجموع عشرون جنيهًا. نقدًا أم بالبطاقة؟
Mona: Cash. Here's a fifty-pound note. || نقدًا. تفضّل ورقة بخمسين جنيهًا.
Seller: Thank you. Here's your change: thirty pounds. || شكرًا. تفضّلي الباقي: ثلاثون جنيهًا.
Mona: Can I have a receipt, please? || هل يمكنني الحصول على إيصال من فضلك؟
Seller: Of course. Here you are. || بالطبع. تفضّلي.
~~~

**الحساب:** ١٨٫٥٠ + ٠٫٧٥ + ٠٫٧٥ = ٢٠، و ٥٠ − ٢٠ = ٣٠.

| قيّم نفسك | ✓ |
|---|---|
| [[How much are]] مع [[pens]]، و [[each]] للسعر الواحد | |
| رد على السعر الغالي: [[too expensive]] | |
| الباقي محسوب بشكل صحيح | |
| طلب الإيصال في النهاية | |

**الخطأ الشائع:** [[How much is these pens?]] والصواب [[are]]، لأن [[pens]] جمع.` },
          ],
          ref: [
            { t: "Cambridge Grammar: Money", url: "https://dictionary.cambridge.org/grammar/british-grammar/money" },
            { t: "Cambridge Grammar: Numbers", url: "https://dictionary.cambridge.org/grammar/british-grammar/numbers" },
            { t: "Functions and Notions A1 (Breakthrough): Shopping، prices", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          ]
        },
        {
          cmd: "What are you wearing?",
          title: "الملابس",
          pre: ["ena1/What colour is it?", "ena1/He's tall with dark hair"],
          desc: R`أسماء الملابس، وتصف ملابس أي شخص: [[She's wearing a blue dress and white shoes.]] وتسأل عن لون أي شيء، وتقول ماذا تلبس في العمل وماذا تلبس في البيت.

وهذا مهم في وصف الصور في الامتحان: أسهل جملة تقولها عن أي شخص في صورة هي ماذا يلبس.`,
          teach: R`## الموقف

ستقابل شخصًا لأول مرة في محطة القطار. تتكلمان في الهاتف حتى يعرف كل منكما الآخر وسط الزحام: ماذا تلبس؟

## استمع: كيف أعرفك؟

~~~en Emma=f Tarek=m
Emma: Hi, Tarek! I'm at the station. Where are you? || أهلًا يا طارق! أنا في المحطة. أين أنت؟
Tarek: I'm near the clock. What are you wearing? || أنا قرب الساعة. ماذا تلبسين؟
Emma: I'm wearing a red coat and black boots. || ألبس معطفًا أحمر وحذاءً طويلًا أسود.
Tarek: There are three red coats here! || هنا ثلاثة معاطف حمراء!
Emma: I'm wearing a white hat too. And you? || وألبس قبعة بيضاء أيضًا. وأنت؟
Tarek: Jeans, a grey sweater and a green jacket. || بنطال جينز، وكنزة رمادية، وسترة خضراء.
Emma: Oh, I can see you! Hello! || آه، أراك الآن! أهلًا!
~~~

## استمع: أول يوم في العمل

~~~en Ben=m Sara=f
Ben: Sara, what do you wear to work? || سارة، ماذا تلبسين في العمل؟
Sara: I usually wear a shirt and trousers. || عادةً ألبس قميصًا وبنطالًا.
Ben: Do I need a jacket? || هل أحتاج إلى سترة؟
Sara: No, you don't. But don't wear jeans! || لا. لكن لا تلبس الجينز!
Ben: What colour is the shirt? Is white OK? || ما لون القميص؟ هل الأبيض مناسب؟
Sara: White or light blue. Take off your hat in the office, please! || أبيض أو أزرق فاتح. واخلع قبعتك في المكتب من فضلك!
~~~

~~~fill Complete the sentences. (أكمل الجمل)
I'm wearing a red coat and black [boots]. || ألبس معطفًا أحمر وحذاءً طويلًا أسود.
I usually (wear) [wear] a shirt and trousers. || عادةً ألبس قميصًا وبنطالًا.
[Take] off your hat in the office, please! || اخلع قبعتك في المكتب من فضلك!
~~~

## الكلمات

~~~words فوق
clothes | ملابس (بصيغة الجمع دائمًا) | My clothes are in the bag. | ملابسي في الحقيبة.
a shirt, shirts | قميص | This shirt is new. | هذا القميص جديد.
a T-shirt, T-shirts | قميص قصير الأكمام | He has ten white T-shirts. | لديه عشرة قمصان بيضاء قصيرة الأكمام.
a sweater, sweaters | كنزة صوفية | m: I need a sweater in winter. | أحتاج إلى كنزة صوفية في الشتاء.
a jacket, jackets | سترة | Her jacket is green. | سترتها خضراء.
a coat, coats | معطف | It's cold. Take your coat! | الجو بارد. خذ معطفك!
a hat, hats | قبعة | My grandfather has a black hat. | لدى جدي قبعة سوداء.
~~~

~~~words تحت، والقدمان
trousers | بنطال (بصيغة الجمع دائمًا) | These trousers are too long. | هذا البنطال طويل أكثر من اللازم.
jeans | بنطال جينز (بصيغة الجمع دائمًا) | I love my old jeans. | أحب بنطالي الجينز القديم كثيرًا.
a skirt, skirts | تنّورة | She has a long black skirt. | لديها تنّورة سوداء طويلة.
a dress, dresses | فستان | It's a beautiful dress! | إنه فستان جميل!
a shoe, shoes | فردة حذاء (shoes = الحذاء) | My shoes are under the bed. | حذائي تحت السرير.
a boot, boots | فردة حذاء طويل (boots = الحذاء الطويل) | I wear boots in winter. | أرتدي حذاءً طويلًا في الشتاء.
~~~

~~~words تلبس وتخلع
wear | يرتدي، يلبس (بشكل عام) | He wears a shirt to work. | يرتدي قميصًا في العمل.
put on | يرتدي (يضعه على جسمه الآن) | Put on your coat, please. | ارتدِ معطفك من فضلك.
take off | يخلع | Take off your shoes at the door. | اخلع حذاءك عند الباب.
~~~

## القاعدة ١: ماذا تلبس الآن؟ (قالب تحفظه)

| | |
|---|---|
| أنا | [[I'm wearing a blue shirt.]] |
| هو، هي | [[He's wearing jeans. / She's wearing a dress.]] |
| هم | [[They're wearing coats.]] |
| السؤال | [[What are you wearing? / What is she wearing?]] |

[[am/is/are]] + [[wearing]]. احفظها كتلة واحدة الآن. وهذا الزمن كله ([[I'm working, I'm eating]]) ستدرسه في الوحدة ٧ «البيت والمنطقة».

**الفرق بين الجملتين:**

~~~en
I'm wearing a white shirt. || ألبس قميصًا أبيض. (الآن)
I wear a white shirt to work. || ألبس قميصًا أبيض في العمل. (عادةً)
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? She ___ wearing a long dress. || تلبس فستانًا طويلًا.
- is *
- are
- am
> مع [[she]] نقول [[is wearing]].
? What ___ you wearing today? || ماذا تلبس اليوم؟
- are *
- is
- do
> [[you]] معها [[are]]: [[What are you wearing?]]
? Look! They ___ red hats. || انظر! إنهم يلبسون قبعات حمراء.
- are wearing *
- wearing
- is wearing
> لا بد من [[are]] قبل [[wearing]]، و [[they]] معها [[are]].
~~~

## القاعدة ٢: wear و put on و get dressed

| الفعل | معناه | مثال |
|---|---|---|
| [[wear]] | الشيء **عليك** | [[She wears glasses.]] |
| [[put on]] | لحظة **وضعه** على جسمك | [[Put on your shoes.]] |
| [[take off]] | لحظة **خلعه** | [[Take off your jacket.]] |
| [[get dressed]] | تلبس ملابسك كلها | [[I get dressed at seven.]] |

في العربية «يلبس» للمعاني كلها. أما [[I wear my shoes and go out]] فتبدو غريبة: في تلك اللحظة نقول [[I put on my shoes]].

و [[wear]] أيضًا للنظارة والساعة والعطر: [[He wears a watch]].

~~~fill Complete the sentences. (أكمل الجمل)
It's cold. [Put] on your sweater. || الجو بارد. البس كنزتك.
It's hot in here. Take [off] your coat. || الجو حار هنا. اخلع معطفك.
My father (wear) [wears] glasses. || أبي يلبس نظارة.
I get [dressed] at half past seven. || ألبس ملابسي في السابعة والنصف.
~~~

## القاعدة ٣: البنطال جمع

[[trousers]] و [[jeans]] و [[glasses]] لها جزءان، فهي **جمع دائمًا**:

| خطأ | صواب |
|---|---|
| [[a trouser]] | [[trousers]] أو [[a pair of trousers]] |
| [[My jeans is new]] | [[My jeans are new]] |
| [[this trousers]] | [[these trousers]] |
| [[How much is the jeans?]] | [[How much are the jeans?]] |

و [[clothes]] أيضًا جمع دائمًا، ولا توجد [[a clothe]]. وإذا أردت «قطعة ملابس» فقل: [[a piece of clothing]].

و [[shoes]] و [[boots]] جمع لأنهما فردتان: [[My shoes are black]]. والفردة الواحدة: [[a shoe]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? My new jeans ___ very nice. || بنطال الجينز الجديد جميل جدًا.
- are *
- is
- am
> [[jeans]] جمع دائمًا.
? ___ trousers are too long for me. || هذا البنطال طويل عليّ.
- These *
- This
- A
> [[trousers]] جمع، فنقول [[these]] لا [[this]].
? All my ___ are in the big bag. || كل ملابسي في الحقيبة الكبيرة.
- clothes *
- clothe
- shirt
> [[are]] تدل على الجمع، و [[clothes]] جمع دائمًا، ولا توجد [[clothe]].
~~~

## القاعدة ٤: ترتيب الصفات: الرأي، ثم الحجم، ثم اللون

الصفات كلها قبل الاسم: **رأي + حجم + لون + الشيء**

~~~en
a long black skirt || تنّورة سوداء طويلة
a small red hat || قبعة حمراء صغيرة
beautiful white shoes || حذاء أبيض جميل
a big brown coat || معطف بني كبير
~~~

اللون **آخر صفة** من هذه قبل الاسم (أما المادة مثل [[leather]] فتأتي بعد اللون: [[a black leather bag]]، وستراها في درس المقارنة). في العربية تأتي الصفات بعد الاسم، وترتيبها لا يهم كثيرًا. أما في الإنجليزية فعبارة [[a black long skirt]] توقف أذن السامع.

والصفة لا تُجمع: [[white shoes]] لا [[whites shoes]].

~~~order Put the words in order. (رتّب الكلمات)
She / has / a / long / black / skirt. || لديها تنّورة سوداء طويلة.
He's / wearing / a / big / brown / coat. || يلبس معطفًا بنيًا كبيرًا.
I / like / your / beautiful / white / shoes. || يعجبني حذاؤك الأبيض الجميل.
~~~

## القاعدة ٥: ما لونه؟

~~~en
What colour is your coat? || ما لون معطفك؟
It's dark blue. || أزرق غامق.
What colour are her shoes? || ما لون حذائها؟
They're black and white. || أسود وأبيض.
~~~

- فاتح = [[light]]، وغامق = [[dark]]: [[light blue]] أزرق فاتح، و [[dark green]] أخضر غامق.
- لا تقل [[What is the colour of…]]: مفهومة لكنها ثقيلة.
- [[It's colour is red]] خطأ: الصحيح [[Its colour is red]] ([[its]] دون فاصلة عليا)، لكن [[It's red]] أبسط وتكفي.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? What colour ___ his shoes? || ما لون حذائه؟
- are *
- is
- does
> [[shoes]] جمع، فنقول [[are]].
? A: What colour is your hat? B: "___" || أ: ما لون قبعتك؟
- It's dark green. *
- It dark green.
- Is dark green.
> الرد [[It's]] + اللون، ولا تُحذف [[It's]].
? My jeans are ___ blue, not dark blue. || بنطالي الجينز أزرق ___، لا غامق.
- light *
- white
- heavy
> فاتح = [[light]]، وغامق = [[dark]].
~~~

## القاعدة ٦: ملابس كل مناسبة

| المكان | تلبس |
|---|---|
| عمل رسمي | [[a shirt, trousers, a jacket]] |
| البيت | [[a T-shirt, jeans]] |
| حفل زفاف | [[a dress]]، [[a suit]] (بدلة) |
| البرد | [[a coat, a sweater, boots, a hat]] |

كلمتان تُكتبان على الدعوات: [[smart]] = أنيق، و [[casual]] = عادي. [[Smart casual]] = أنيق دون بدلة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's a wedding! She's wearing a beautiful long ___. || إنه حفل زفاف! وهي تلبس ___ طويلًا جميلًا.
- dress *
- boots
- jeans
> بعد [[a]] اسم مفرد، و [[boots]] و [[jeans]] جمع. والفستان من ملابس الأفراح.
? It's very cold today. Put on your ___! || الجو بارد جدًا اليوم. البس ___!
- coat *
- T-shirt
- a coat
> في البرد نلبس المعطف. و [[your a coat]] خطأ: لا نجمع بين [[your]] و [[a]].
~~~

## مقارنة بالعربية

- في العامية في بلاد عربية كثيرة كلمات أصلها من الإنجليزية لكنها تغيّرت: «جاكيت» [[jacket]]، و «جينز» [[jeans]]، و «بوت» [[boot]]. وانتبه: «بلوفر» من [[pullover]] القديمة، والمستخدم [[sweater]] أو [[jumper]] (بريطانية).
- «البنطلون» في أمريكا [[pants]]. أما في بريطانيا فـ [[pants]] = **ملابس داخلية**! قل [[trousers]].
- «**هذا** الحذاء» مفرد بالعربية، أما بالإنجليزية فجمع: [[these shoes]].
- في بيوت بريطانية كثيرة يخلع الناس الحذاء عند الباب. اسأل: [[Shoes on or off?]]

## النطق

- **[[clothes]]** /kləʊðz/ «كلوذز»: صعبة، ومعظم الناس ينطقونها مثل [[close]] «كلوز». انطقها هكذا وستُفهم. ولا تقل «كلوزِس».
- **[[shirt]]** /ʃɜːt/ و **[[skirt]]** /skɜːt/: الـ [[ir]] مثل [[her]]، دون راء.
- **[[jeans]]** /dʒiːnz/ و **[[jacket]]** /ˈdʒækɪt/ بصوت «دج» كالجيم الفصيحة، لا مثل [[g]] في [[go]].
- **[[trousers]]** /ˈtraʊzəz/ «تراوزَز».
- **[[coat]]** /kəʊt/ «كوت»، وتختلف عن [[cot]]. و **[[boots]]** /buːts/ بحركة طويلة.
- **[[sweater]]** /ˈswetə/ «سوِتَه»: بكسرة قصيرة، لا «سويتر».
- **[[wear]]** /weə/ مثل [[where]] تمامًا.

## قلها بصوتك

~~~speak
What are you wearing? || ماذا تلبس؟
I'm wearing jeans and a white T-shirt. || ألبس جينزًا وقميصًا أبيض قصير الأكمام.
She's wearing a long black coat. || تلبس معطفًا أسود طويلًا.
What colour are your shoes? || ما لون حذائك؟
Take off your coat and sit down. || اخلع معطفك واجلس.
~~~

## إملاء

~~~dictate
He's wearing a blue shirt.
f: Her shoes are white.
I wear a jacket to work.
f: These trousers are new.
Put on your coat, please.
~~~

## استمع وأجب

~~~hear
f: My brother is near the door. He's wearing a grey jacket and brown shoes. || أخي قرب الباب. يلبس سترة رمادية وحذاءً بنيًا.
? What colour is his jacket? || ما لون سترته؟
- brown || بني
- grey * || رمادي
- black || أسود

m: I usually wear a T-shirt, but today I'm wearing a shirt. I have a job interview. || عادةً ألبس قميصًا قصير الأكمام، لكني اليوم ألبس قميصًا. عندي مقابلة عمل.
? What is he wearing now? || ماذا يلبس الآن؟
- a T-shirt || قميص قصير الأكمام
- a shirt * || قميص

f: How much are these jeans? || بكم هذا الجينز؟
? Choose the answer. || اختر الرد.
- It's thirty pounds. || سعره ثلاثون جنيهًا.
- They're thirty pounds. * || ثمنه ثلاثون جنيهًا.
- They're blue. || لونه أزرق.
~~~

## من الحياة الحقيقية

~~~yt 2mnL9jPVzsk Talking about clothes shopping: Easy English Conversations (BBC Learning English)
- **قبل التشغيل:** قل ٥ أشياء تلبسها الآن بألوانها.
- **أثناء المشاهدة:** اكتب كل قطعة ملابس تسمعها.
- **بعد المشاهدة:** أوقف الفيديو عند أي شخص، وصف ملابسه في جملتين.
~~~`,
          deep: {
            why: R`وصف الصورة موجود في Pearson Section 11 و LanguageCert Speaking 3، والملابس واللون أول ما يقال لأنهما ظاهران ولا يحتاجان إلى تخمين. ومعيار A1 يقول: يذكر لون الملابس والأشياء، ويسأل عنه.`,
            how: R`القالب: **الشخص + [[is wearing]] + [[a]] + (الحجم) + اللون + القطعة + [[and]] + القطعة الثانية**. وإذا كانت القطعة من جزأين ([[jeans, trousers, shoes]])، فاحذف [[a]].`,
            when: R`[[is wearing]] للصورة وللآن. [[wears]] للعادة. [[put on]] للحظة اللبس. و [[be in]] منتشرة أيضًا: [[the woman in the red dress]] = المرأة ذات الفستان الأحمر.`,
            mistakes: R`- [[I wearing a shirt]]: [[I'm wearing a shirt]].
- [[a trousers]] و [[a jeans]]: دون [[a]].
- [[My trousers is black]]: [[are black]].
- [[a shirt blue]]: [[a blue shirt]].
- [[I'm dressing a coat]]: [[I'm wearing a coat]].
- [[Put your shoes]]: ينقصها [[on]]: [[Put on your shoes]].
- [[cloths]] مكان [[clothes]]: [[cloths]] = قطع قماش للتنظيف.
- [[pants]] في بريطانيا: [[trousers]].`
          },
          try: R`افتح خزانة ملابسك وسمِّ ١٠ قطع بألوانها: [[a blue shirt]]، [[grey trousers]]. ثم انظر من النافذة وصف ملابس أول ٣ أشخاص يمرّون.`,
          practice: [
            { lvl: 'سريع', t: R`**Write a or – . (اكتب a أو لا شيء)** [[shirt, trousers, hat, jeans, coat, clothes, skirt, shoes]]`,
              done: R`٤ بـ [[a]] و ٤ دونها`,
              sol: R`~~~en
a shirt, a hat, a coat, a skirt || قميص، قبعة، معطف، تنّورة: قطعة واحدة تُعَدّ
trousers, jeans, clothes, shoes || بنطال، جينز، ملابس، حذاء: جمع
~~~

**لماذا:** الأربع الأخيرة جمع دائمًا، فلا تأخذ [[a]]. و [[a pair of]] تصلح مع [[trousers, jeans, shoes]]، ولا تصلح مع [[clothes]].` },
            { lvl: 'سريع', t: R`**Put the words in order. (رتّب الكلمات)** (١) [[coat / a / black / long]] (٢) [[white / shoes / new]] (٣) [[wearing / a / red / she's / small / hat]] (٤) [[are / colour / trousers / what / his / ?]]`,
              done: R`٤ ترتيبات، واللون ملاصق للاسم`,
              sol: R`~~~en
a long black coat || (١) معطف أسود طويل
new white shoes || (٢) حذاء أبيض جديد
She's wearing a small red hat. || (٣) تلبس قبعة حمراء صغيرة.
What colour are his trousers? || (٤) ما لون بنطاله؟
~~~

**لماذا:** الحجم أو الرأي أولًا، ثم اللون، ثم الاسم. وفي (٤) السؤال يبدأ بـ [[What colour]] ثم [[are]].` },
            { lvl: 'تطبيق', t: R`**Complete with wear, wearing, put on or take off. (أكمل بـ wear أو wearing أو put on أو take off)** (١) [[It's cold. … your sweater!]] (٢) [[What is she … today?]] (٣) [[I never … a hat.]] (٤) [[It's hot here. … your jacket.]] (٥) [[He's … my shirt!]]`,
              done: R`الخمسة صحيحة، وتعرف أيها عادة وأيها الآن`,
              sol: R`~~~en
It's cold. Put on your sweater! || (١) الجو بارد. البس كنزتك! (لحظة اللبس، و Wear your sweater صحيحة أيضًا)
What is she wearing today? || (٢) ماذا تلبس اليوم؟ (الآن)
I never wear a hat. || (٣) لا ألبس قبعة أبدًا. (عادة)
It's hot here. Take off your jacket. || (٤) الجو حار هنا. اخلع سترتك.
He's wearing my shirt! || (٥) إنه يلبس قميصي! (الآن)
~~~

**لماذا:** بعد [[is]] و [[He's]] تأتي [[wearing]]، ومع [[never]] للعادة [[wear]]. وفي (٤) الجو حار، فالمعنى خلع لا لبس.` },
            { lvl: 'تطبيق', t: R`**Read and answer the questions. (اقرأ وأجب عن الأسئلة)** وصف ٣ نساء في المحطة، و ٤ أسئلة.`,
              done: R`٤ إجابات صحيحة`,
              sol: R`~~~read At the station
Three women are near the clock. || ثلاث نساء قرب الساعة.
Anna has long hair. She's wearing jeans and a brown jacket. || شعر آنا طويل. تلبس جينزًا وسترة بنية.
Mia is wearing a black dress and black shoes. || ميا تلبس فستانًا أسود وحذاءً أسود.
Lucy has short hair. She's wearing a black skirt and a white sweater. || شعر لوسي قصير. تلبس تنّورة سوداء وكنزة بيضاء.
? Who is wearing trousers? || من تلبس بنطالًا؟
- Anna * || آنا
- Mia || ميا
- Lucy || لوسي
? Lucy's dress is black. || فستان لوسي أسود.
- True
- False *
? What colour are Mia's shoes? || ما لون حذاء ميا؟
- black * || أسود
- white || أبيض
- brown || بني
? Who has long hair? || من شعرها طويل؟
- Anna * || آنا
- Lucy || لوسي
~~~

**السؤال الثاني هو الفخ:** لوسي تلبس [[skirt]] لا [[dress]]. والسؤال الأول يحتاج أن تعرف أن الـ [[jeans]] نوع من [[trousers]].` },
            { lvl: 'تحدي', t: R`**Describe three people in a photo. (صف ثلاثة أشخاص في صورة)** اختر صورة فيها ٣ أشخاص (من العائلة أو من الإنترنت) واكتب ٦ جمل: أين كل شخص، وماذا يلبس، والألوان، وجملة عن ملابسه المعتادة. ثم سجّلها في دقيقة.`,
              done: R`٦ جمل أو أكثر، منها ٣ بـ [[is wearing]] وواحدة بـ [[usually wears]]، والصفات بترتيبها`,
              sol: R`**نموذج:**

~~~en
This is a photo of my family. || هذه صورة لعائلتي.
My father is on the left. He's wearing a grey jacket and black trousers. || أبي على اليسار. يلبس سترة رمادية وبنطالًا أسود.
My sister is next to him. She's wearing a long green dress. || أختي بجانبه. تلبس فستانًا أخضر طويلًا.
She usually wears jeans, but this is a special day. || عادةً تلبس الجينز، لكن هذا يوم مميز.
My little brother is on the right. He's wearing a white T-shirt. || أخي الصغير على اليمين. يلبس قميصًا أبيض قصير الأكمام.
His shoes are very big, because they are my father's shoes! || حذاؤه كبير جدًا، لأنه حذاء أبي!
~~~

| قيّم نفسك | ✓ |
|---|---|
| [[is]] موجودة قبل كل [[wearing]] | |
| اللون قبل القطعة دائمًا | |
| [[trousers, shoes, jeans]] دون [[a]] | |
| جملة العادة فيها [[wears]] بـ [[s]] | |

**في الامتحان:** ابدأ بالمكان ([[on the left]])، ثم الملابس. هكذا يعرف الممتحن عمّن تتكلم، وتكسب أنت جملتين دون تفكير.` },
          ],
          ref: [
            { t: "Cambridge Grammar: Clothes", url: "https://dictionary.cambridge.org/grammar/british-grammar/clothes" },
            { t: "Functions and Notions A1 (Breakthrough): Shopping، clothes", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "CEFR Companion volume: Information exchange، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
        {
          cmd: "Can I try it on?",
          title: "المقاس، و too و enough، و the red one",
          pre: ["ena1/How much is it?", "ena1/What are you wearing?"],
          desc: R`تقيس الملابس وتقول هل تناسبك أم لا: [[It's too small. It isn't big enough.]] وتختار دون أن تكرّر اسم الشيء: [[I prefer the red one]] = أفضّل **الأحمر**. وتطلب من البائع بأدب أن يحضر لك مقاسًا آخر.`,
          teach: R`## الموقف

أنت في متجر ملابس، ووجدت سترة أعجبتك. المقاس الذي جرّبته ضيق، ولا تعرف: هل تختار السوداء أم البنية؟

## استمع: في غرفة القياس

~~~en Omar=m Assistant=f
Omar: Excuse me, can I try this jacket on? || من فضلكِ، هل يمكنني قياس هذه السترة؟
Assistant: Of course. What size are you? || بالطبع. ما مقاسك؟
Omar: I'm a medium. || مقاسي متوسط.
Assistant: Here's a medium. Is it OK? || تفضّل، هذه بمقاس متوسط. هل هي مناسبة؟
Omar: No, it's too small. Could you bring me a large one, please? || لا، إنها صغيرة عليّ. هل يمكنكِ أن تحضري لي واحدة بمقاس كبير من فضلكِ؟
Assistant: Here you are. || تفضّل.
Omar: This one is perfect. Do you have it in black? || هذه مناسبة تمامًا. هل عندكم منها باللون الأسود؟
Assistant: Sorry, we only have brown ones. || عذرًا، عندنا البنية فقط.
~~~

## استمع: أيّها؟

~~~en Dina=f Kate=f
Dina: Which shoes do you like, the black ones or the white ones? || أيّ حذاء يعجبكِ، الأسود أم الأبيض؟
Kate: The white ones. The black ones are too big for you. || الأبيض. الأسود كبير عليكِ.
Dina: OK, and which bag? This one or that one? || حسنًا، وأيّ حقيبة؟ هذه أم تلك؟
Kate: That one. It's leather, and it's in the sale! || تلك. إنها من الجلد، وعليها تخفيض!
Dina: Great, but I need another pair of jeans too. || رائع، لكني أحتاج إلى بنطال جينز آخر أيضًا.
Kate: Do you have enough money? || هل معكِ نقود كافية؟
Dina: Good question! || سؤال في محلّه!
~~~

~~~fill Complete the sentences. (أكمل الجمل)
Excuse me, can I try this jacket [on]? || من فضلك، هل يمكنني قياس هذه السترة؟
Could you bring me a [large/big] one, please? || هل يمكنك أن تحضر لي واحدة بمقاس كبير من فضلك؟
Which shoes do you like, the black ones or the white [ones]? || أيّ حذاء يعجبك، الأسود أم الأبيض؟
~~~

## الكلمات

~~~words القياس
try | يجرّب (try on = يقيس) | Can I try this shirt on? | هل يمكنني قياس هذا القميص؟
large | كبير، مقاس كبير | m: I need a large one. | أحتاج إلى مقاس كبير.
too | أكثر من اللازم | These shoes are too big. | هذا الحذاء كبير أكثر من اللازم.
a pair, pairs | زوج | m: I need a new pair of shoes. | أحتاج إلى زوج جديد من الأحذية.
another | آخر | Can I see another colour? | هل يمكنني رؤية لون آخر؟
which | أيّ | Which shirt do you prefer? | أيّ قميص تفضّل؟
a size, sizes | مقاس | What size is this shirt? | ما مقاس هذا القميص؟
medium | متوسط | I'm a medium. | مقاسي متوسط.
~~~

~~~words المتجر
a shop, shops | متجر، وأيضًا: يتسوّق | There are many shops in this street. | توجد متاجر كثيرة في هذا الشارع.
a sale, sales | تخفيضات | There's a big sale this week. | توجد تخفيضات كبيرة هذا الأسبوع.
a style, styles | طراز، تصميم | I like this style. | يعجبني هذا الطراز.
leather | جلد | It's a brown leather bag. | إنها حقيبة جلدية بنية.
a cloth, cloths | قماش، قطعة قماش للتنظيف | The cloth is very light. | القماش خفيف جدًا.
as | كـ، مثلما | He works as a shop assistant. | يعمل بائعًا في متجر.
~~~

[[for sale]] = معروض للبيع، و [[in the sale]] = عليه تخفيض (وفي أمريكا [[on sale]]). ولافتة [[SALE]] على المتجر تعني: توجد تخفيضات.

## القاعدة ١: too = أكثر من اللازم

[[too]] + صفة = **مشكلة**، لا «جدًا».

| بالإنجليزية | بالعربية | المعنى |
|---|---|---|
| [[It's very big.]] | كبير جدًا | معلومة، وقد تكون أمرًا جيدًا |
| [[It's too big.]] | كبير أكثر من اللازم (عليّ) | لا يصلح |

~~~en
This coat is too long for me. || هذا المعطف طويل عليّ أكثر من اللازم.
These trousers are too small. || هذا البنطال ضيق أكثر من اللازم.
It's too expensive. || هذا غالٍ أكثر من اللازم.
~~~

«عليّ» = [[for me]]. وفي العربية نقول «جدًا» في المدح أيضًا: «جميل جدًا». أما في الإنجليزية فـ [[too good]] ليست مدحًا، فقل [[very good]] أو [[really good]].

و [[too]] الأخرى في آخر الجملة = **أيضًا**: [[I like it too]]. المكان هو الذي يفرّق: قبل الصفة = أكثر من اللازم، وفي آخر الجملة = أيضًا.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? These shoes are ___ small. I can't wear them. || هذا الحذاء صغير عليّ. لا أستطيع لبسه.
- too *
- enough
- much
> المشكلة (لا أستطيع لبسه) = [[too]] + الصفة.
? Your dress is ___ beautiful! I love it. || فستانك جميل ___! أحبه.
- very *
- too
- enough
> هذا مدح، فنقول [[very]]. و [[too beautiful]] تعني مشكلة.
? I like your bag, and I like your hat ___. || تعجبني حقيبتك، وتعجبني قبعتك ___.
- too *
- very
- enough
> [[too]] في آخر الجملة = أيضًا.
~~~

## القاعدة ٢: enough تأتي بعد الصفة

| | المكان | مثال |
|---|---|---|
| مع الاسم | **قبله** | [[enough money]] |
| مع الصفة | **بعدها** | [[big enough]] |

~~~en
Is it big enough? || هل هو كبير بما يكفي؟
No, it isn't. It isn't big enough for me. || لا، ليس كبيرًا بما يكفي بالنسبة إليّ.
We have enough time. || عندنا وقت كافٍ.
~~~

هاتان الجملتان معناهما واحد: [[It's too small]] = [[It isn't big enough]]. والثانية ألطف إذا كنت تتكلم عن شيء يملكه غيرك.

~~~fill Complete the sentences. (أكمل الجمل)
The jacket is too small. It isn't [big/large] enough. || السترة صغيرة أكثر من اللازم. ليست كبيرة بما يكفي.
The skirt is too short. It isn't [long] enough. || التنّورة قصيرة أكثر من اللازم. ليست طويلة بما يكفي.
I can't buy it. I don't have [enough] money. || لا أستطيع شراءه. ليس معي نقود كافية.
Is this sweater warm [enough] for winter? || هل هذه الكنزة دافئة بما يكفي للشتاء؟
~~~

## القاعدة ٣: one و ones مكان الاسم

عندما يكون الشيء معروفًا، لا تكرّره:

| | واحد | أكثر من واحد |
|---|---|---|
| مع لون أو صفة | [[the red one]] = الأحمر | [[the red ones]] = الحمراء |
| هذا / هذه | [[this one, that one]] | [[these, those]] (دون [[ones]] غالبًا) |
| أيّ | [[Which one?]] | [[Which ones?]] |
| واحد آخر | [[another one]] | |

~~~en
I like the blue shirt, but I prefer the white one. || يعجبني القميص الأزرق، لكني أفضّل الأبيض.
These shoes are old. I need new ones. || هذا الحذاء قديم. أحتاج إلى حذاء جديد.
Which one is yours? The small one. || أيّها لك؟ الصغيرة.
~~~

في العربية تقف الصفة وحدها: «الأحمر». أما في الإنجليزية فهذا **لا يصح**: [[I prefer the red]] ناقصة، والصواب [[the red one]].

ومع ما لا يُعَدّ (الحليب، الأرز) لا نستخدم [[one]]: [[I prefer the cold milk]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I don't like the black bag. I prefer the brown ___. || لا تعجبني الحقيبة السوداء. أفضّل البنية.
- one *
- ones
- it
> حقيبة واحدة، فنقول [[one]].
? My boots are very old. I need new ___. || حذائي الطويل قديم جدًا. أحتاج إلى حذاء جديد.
- ones *
- one
- it
> [[boots]] جمع، فنقول [[ones]].
? A: Which shirt do you like? B: The white ___. || أ: أيّ قميص يعجبك؟ ب: الأبيض.
- one *
- ones
- it
> [[shirt]] مفرد، والصفة لا تقف وحدها: [[the white one]].
~~~

## القاعدة ٤: تقيس: try it on

[[try on]] فعل من كلمتين. وإذا جاء معه ضمير، فالضمير **في الوسط**:

| | |
|---|---|
| [[Can I try on this jacket?]] | صحيح |
| [[Can I try this jacket on?]] | صحيح |
| [[Can I try it on?]] | صحيح |
| [[Can I try on it?]] | **خطأ** |

والقاعدة نفسها مع [[put on]] و [[take off]]: [[Put it on]]، [[Take them off]].

~~~order Put the words in order. (رتّب الكلمات)
Can / I / try / it / on? || هل يمكنني قياسه؟
Please / take / them / off. || اخلعها من فضلك.
Put / it / on, / please. || البسه من فضلك.
~~~

## القاعدة ٥: تطلب من شخص أن يفعل شيئًا

~~~en
Could you bring me another one, please? || هل يمكنك أن تحضر لي واحدًا آخر من فضلك؟
Can you help me, please? || هل يمكنك مساعدتي من فضلك؟
Could you show me the black one, please? || هل يمكنك أن تريني الأسود من فضلك؟
Do you have this in a large? || هل عندكم منه بمقاس كبير؟
~~~

[[another]] = واحد آخر (إضافي أو بديل)، وبعدها **مفرد**: [[another shirt]]. وتُكتب كلمة واحدة، لا [[an other]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Could you ___ me the blue one, please? || هل يمكنك أن ___ الأزرق من فضلك؟
- show *
- see
- look
> [[show]] = يُري شخصًا آخر. أما [[see]] و [[look]] فأنت الذي ترى.
? Can I see ___ colour? || هل يمكنني رؤية لون آخر؟
- another *
- an other
- other
> [[another]] كلمة واحدة، وبعدها مفرد.
? Do you have this jacket ___ a medium? || هل عندكم هذه السترة بمقاس متوسط؟
- in *
- on
- at
> المقاس واللون بعد [[in]]: [[in a medium]]، [[in black]].
~~~

## القاعدة ٦: المقاسات

| | |
|---|---|
| [[S, M, L, XL]] | [[small, medium, large, extra large]] |
| الحذاء | رقم: ٤٢ بالمقاس الأوروبي = ٨ في بريطانيا تقريبًا |
| السؤال | [[What size are you?]] |
| الرد | [[I'm a medium.]] أو [[I'm a size eight.]] |

مقاسه مناسب لي = [[It fits]]. يبدو جميلًا عليك = [[It looks good on you]]. وهما أمران مختلفان: قد تقول [[It fits, but I don't like it]].

~~~fill Complete the sentences. (أكمل الجمل)
A: What size [are] you? B: I'm a large. || أ: ما مقاسك؟ ب: مقاسي كبير.
A: What size is this shirt? B: It's a [medium]. || أ: ما مقاس هذا القميص؟ ب: متوسط.
That dress looks good [on] you! || هذا الفستان يبدو جميلًا عليكِ!
~~~

## القاعدة ٧: عندما لا تريد أن تشتري

يقول لك البائع [[Can I help you?]] وأنت تتفرّج فقط:

~~~en
No, thanks. I'm just looking. || لا، شكرًا. أتفرّج فقط.
I'm not sure. Thank you for your help. || لست متأكدًا. شكرًا على مساعدتك.
~~~

[[I'm just looking]] جملة ذهبية. من دونها سيبقى البائع واقفًا بجانبك.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? A: Can I help you? B: No, thanks. I'm just ___. || أ: هل يمكنني مساعدتك؟ ب: لا، شكرًا. أتفرّج فقط.
- looking *
- look
- see
> العبارة الثابتة [[I'm just looking]].
? A: Is it OK? B: I'm not ___. Thank you for your help. || أ: هل هو مناسب؟ ب: لست ___. شكرًا على مساعدتك.
- sure *
- help
- look
> [[I'm not sure]] = لست متأكدًا، وهي رد مهذب حين لا تريد أن تقرر الآن.
~~~

## مقارنة بالعربية

- «كبير **عليّ**» = [[too big for me]]، وإذا كنت تلبسه فـ [[too big on me]] صحيحة أيضًا.
- «أريد **واحدًا آخر**»: [[another one]]. و «**الآخر**» المعروف: [[the other one]].
- «زوج أحذية» = [[a pair of shoes]]. و «٣ بنطالات» = [[three pairs of trousers]].

## النطق

- **[[leather]]** /ˈleðə/ «لِذَه»: بالذال، وبكسرة قصيرة.
- **[[try it on]]** تُنطق متصلة: «تراي‌ـيتـون» /ˌtraɪ ɪt ˈɒn/.
- **[[large]]** /lɑːdʒ/ «لاج» دون راء.
- **[[cloth]]** /klɒθ/ بالثاء، وبحركة قصيرة. وتختلف عن [[clothes]].
- **[[another]]** /əˈnʌðə/ «أَنَذَه».
- **[[too]]** /tuː/ مثل [[two]] تمامًا. و [[enough]] آخرها «ف».

## قلها بصوتك

~~~speak
Can I try it on, please? || هل يمكنني قياسه من فضلك؟
It's too small for me. || إنه صغير عليّ.
Could you bring me a large one? || هل يمكنك أن تحضر لي واحدًا بمقاس كبير؟
Which one do you prefer? || أيّها تفضّل؟
No, thanks. I'm just looking. || لا، شكرًا. أتفرّج فقط.
~~~

## إملاء

~~~dictate
These shoes are too big.
f: I prefer the white one.
Is this coat long enough?
f: Can I try on another pair?
Which jacket do you like?
~~~

## استمع وأجب

~~~hear
f: The blue dress is beautiful, but it's too long. The black one is perfect. || الفستان الأزرق جميل، لكنه طويل أكثر من اللازم. الأسود مناسب تمامًا.
? Which dress is good for her? || أيّ فستان يناسبها؟
- the blue one || الأزرق
- the black one * || الأسود

m: This sweater isn't big enough. || هذه الكنزة ليست كبيرة بما يكفي.
? What does he need? || ماذا يحتاج؟
- a small one || واحدة صغيرة
- a large one * || واحدة كبيرة
- a cheap one || واحدة رخيصة

f: Can I help you? || هل يمكنني مساعدتك؟
? Choose the answer. || اختر الرد.
- No, thanks. I'm just looking. * || لا، شكرًا. أتفرّج فقط.
- Yes, I can. || نعم، أستطيع.
- It's too big. || إنه كبير أكثر من اللازم.
~~~`,
          deep: {
            why: R`[[too]] و [[enough]] و [[one]] ليست للملابس فقط: [[too hot]]، و [[early enough]]، و [[the next one]]. ثلاث كلمات تستخدمها كل يوم في أي موضوع. وترجمة [[too]] بمعنى «جدًا» من أكثر الترجمات الخاطئة شيوعًا، وهي تقلب المدح إلى شكوى.`,
            how: R`هل توجد مشكلة؟ [[too]] + الصفة، أو [[not]] + عكس الصفة + [[enough]]. وحتى لا تكرّر الاسم: احذفه وضع [[one]] للمفرد و [[ones]] للجمع، واترك كل ما قبله كما هو.`,
            when: R`[[the red one]] عندما يكون أمامك اختيار. وفي أول مرة تذكر الشيء قل اسمه. و [[Could you]] في المتاجر، و [[Can you]] مقبولة أيضًا.`,
            mistakes: R`- [[It's too beautiful!]] وأنت تمدح: [[It's very beautiful!]]
- [[It isn't enough big]]: [[It isn't big enough]].
- [[I want the blue]]: [[I want the blue one]].
- [[Can I try on it?]]: [[Can I try it on?]]
- [[Can I measure it?]] عن الملابس: [[Can I try it on?]]
- [[an another shirt]]: [[another shirt]].
- [[another shoes]]: [[another pair of shoes]].
- [[a pair shoes]]: [[a pair of shoes]].`
          },
          try: R`أمام خزانة ملابسك: أمسك كل قطعة وقل [[too]] أو [[enough]] أو [[perfect]]: [[This one is too small. That one is perfect.]] عشر قطع.`,
          practice: [
            { lvl: 'سريع', t: R`**Choose very or too. (اختر very أو too)** (١) [[This cake is … good! Can I have another piece?]] (٢) [[I can't wear these shoes. They're … small.]] (٣) [[£900 for a hat? That's … expensive! I can't buy it.]] (٤) [[My teacher is … nice.]] (٥) [[The tea is … hot. I can't drink it.]]`,
              done: R`٢ [[very]] و ٣ [[too]]`,
              sol: R`~~~en
This cake is very good! Can I have another piece? || (١) هذه الكعكة لذيذة جدًا! هل يمكنني أخذ قطعة أخرى؟
I can't wear these shoes. They're too small. || (٢) لا أستطيع لبس هذا الحذاء. إنه ضيق عليّ.
£900 for a hat? That's too expensive! I can't buy it. || (٣) قبعة بـ ٩٠٠ جنيه؟ هذا غالٍ أكثر من اللازم! لا أستطيع شراءها.
My teacher is very nice. || (٤) معلّمي لطيف جدًا.
The tea is too hot. I can't drink it. || (٥) الشاي ساخن أكثر من اللازم. لا أستطيع شربه.
~~~

**الدليل:** إذا وُجدت [[can't]] أو رفض، فالإجابة [[too]].` },
            { lvl: 'سريع', t: R`**Rewrite the sentences with one or ones. (أعد كتابة الجمل بـ one أو ones)** (١) [[I don't like the red shirt. I like the blue shirt.]] (٢) [[These apples are small. Those apples are big.]] (٣) [[My phone is old. I need a new phone.]] (٤) [[Which shoes are yours, the brown shoes or the black shoes?]]`,
              done: R`٤ جمل، والاسم يُذكر مرة واحدة فقط، وواحدة منها دون [[one]] أصلًا`,
              sol: R`~~~en
I don't like the red shirt. I like the blue one. || (١) لا يعجبني القميص الأحمر. يعجبني الأزرق.
These apples are small. Those are big. || (٢) هذا التفاح صغير. ذاك كبير. (مع those لا نحتاج ones)
My phone is old. I need a new one. || (٣) هاتفي قديم. أحتاج إلى واحد جديد.
Which shoes are yours, the brown ones or the black ones? || (٤) أيّ حذاء لك، البني أم الأسود؟
~~~

**لماذا:** المفرد [[one]] والجمع [[ones]]. و [[those]] تقف وحدها، وقد تسمع [[those ones]] في الكلام لكنها أقل.` },
            { lvl: 'تطبيق', t: R`**Rewrite the sentences. Use too or not … enough. (أعد كتابة الجمل بـ too أو not … enough)** (١) [[It's too short.]] (٢) [[It isn't cheap enough.]] (٣) [[He's too young to drive.]] (٤) [[The bag isn't small enough.]]`,
              done: R`كل [[too]] أصبحت [[not … enough]] والعكس، بالمعنى نفسه`,
              sol: R`~~~en
It isn't long enough. || (١) ليس طويلًا بما يكفي.
It's too expensive. || (٢) إنه غالٍ أكثر من اللازم.
He isn't old enough to drive. || (٣) ليس كبيرًا بما يكفي ليقود السيارة.
The bag is too big. || (٤) الحقيبة كبيرة أكثر من اللازم.
~~~

**الطريقة:** اقلب الصفة إلى عكسها ([[short / long]])، وبدّل [[too]] بـ [[not … enough]].` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[This coat is too much big.]] (٢) [[I want try on it.]] (٣) [[Can I have an another one?]] (٤) [[I like the black, not the white.]] (٥) [[I need a pair jeans.]]`,
              done: R`٥ جمل صحيحة، والثانية فيها تصحيحان`,
              sol: R`~~~en
This coat is too big. || (١) هذا المعطف كبير أكثر من اللازم. (too + الصفة مباشرة)
I want to try it on. || (٢) أريد أن أقيسه. (to، والضمير في الوسط)
Can I have another one? || (٣) هل يمكنني أخذ واحد آخر؟ (another فيها an أصلًا)
I like the black one, not the white one. || (٤) يعجبني الأسود، لا الأبيض. (لا بد من one)
I need a pair of jeans. || (٥) أحتاج إلى بنطال جينز. (of)
~~~

**ويصح أيضًا في (١):** [[This coat is much too big.]]، فـ [[much]] تأتي **قبل** [[too]] لا بعدها.` },
            { lvl: 'تحدي', t: R`**Write a dialogue in a clothes shop. (اكتب حوارًا في متجر ملابس)** جولة قياس: اكتب حوارًا (١٢ سطرًا على الأقل) بين زبون وبائع: تقيس شيئًا، والمقاس خطأ، فتطلب مقاسًا ولونًا آخر بـ [[one]]، واللون غير موجود، ثم تقرر بأدب أن تشتري أو لا.`,
              done: R`فيه [[too]] و [[enough]] و [[one]] و [[Could you]] و [[try it on]]`,
              sol: R`**نموذج:**

~~~en Assistant=m Amira=f
Assistant: Good afternoon. Can I help you? || مساء الخير. هل يمكنني مساعدتكِ؟
Amira: Yes, please. I'd like to try on this dress. || نعم، من فضلك. أريد قياس هذا الفستان.
Assistant: Of course. What size are you? || بالطبع. ما مقاسكِ؟
Amira: I'm a small, I think. || مقاسي صغير، على ما أظن.
Assistant: Here you are. Is it OK? || تفضّلي. هل هو مناسب؟
Amira: No, it isn't long enough. Could you bring me a medium one, please? || لا، ليس طويلًا بما يكفي. هل يمكنك أن تحضر لي واحدًا بمقاس متوسط من فضلك؟
Assistant: Here's a medium. Try it on. || تفضّلي، هذا بمقاس متوسط. قيسيه.
Amira: This one is perfect! Do you have it in blue? || هذا مناسب تمامًا! هل عندكم منه باللون الأزرق؟
Assistant: I'm sorry, we only have green ones and black ones. || آسف، عندنا الأخضر والأسود فقط.
Amira: The black one is beautiful. How much is it? || الأسود جميل. بكم هو؟
Assistant: It's eighty-five pounds. || بخمسة وثمانين جنيهًا.
Amira: Oh, that's too expensive for me. Thank you for your help! || آه، هذا غالٍ عليّ أكثر من اللازم. شكرًا على مساعدتك!
~~~

| قيّم نفسك | ✓ |
|---|---|
| الضمير في وسط [[try it on]] | |
| [[one]] بعد كل صفة بلا اسم | |
| [[too]] للمشكلة فقط | |
| جملة شكر في النهاية | |

**الخطأ الشائع:** [[Can I try on it?]] والصواب [[Can I try it on?]].` },
          ],
          ref: [
            { t: "Cambridge Grammar: Too", url: "https://dictionary.cambridge.org/grammar/british-grammar/too" },
            { t: "Cambridge Grammar: Enough", url: "https://dictionary.cambridge.org/grammar/british-grammar/enough" },
            { t: "Cambridge Grammar: One", url: "https://dictionary.cambridge.org/grammar/british-grammar/one" },
          ]
        },
        {
          cmd: "This one is cheaper",
          title: "المقارنة بين شيئين",
          pre: ["ena1/Can I try it on?"],
          desc: R`تقارن بين شيئين: [[This one is cheaper than that one. The red one is more expensive.]] وتقول إنهما متشابهان: [[It's as good as the new one]]. وتصف الشيء: من أي مادة صُنع، وما شكله: خشب، معدن، بلاستيك، مستدير.`,
          teach: R`## الموقف

تريد أن تشتري آلة تصوير، وأمامك طرازان. البائع يقارن بينهما، وأنت تريد أن تعرف: هل الأغلى أفضل فعلًا؟

## استمع: آلتا تصوير

~~~en Anna=f Seller=m
Anna: What's the difference between these two cameras? || ما الفرق بين هاتين الكاميرتين؟
Seller: This one is smaller and lighter. That one is bigger, but it takes better photos. || هذه أصغر وأخف. وتلك أكبر، لكن صورها أفضل.
Anna: Is the small one cheaper? || هل الصغيرة أرخص؟
Seller: Yes, it's a hundred pounds cheaper than the big one. || نعم، أرخص من الكبيرة بمئة جنيه.
Anna: Is it plastic? || هل هي من البلاستيك؟
Seller: Yes, but it's very strong. The big one is metal, so it's heavier. || نعم، لكنها متينة جدًا. الكبيرة من المعدن، ولذلك هي أثقل.
Anna: I'd like the small one. It's more useful for me. || أريد الصغيرة. إنها أنفع لي.
~~~

## استمع: طاولة قديمة أم جديدة؟

~~~en Leo=m Mona=f
Leo: Mona, which table is better? || منى، أيّ طاولة أفضل؟
Mona: The old one. It's wood, and it's more beautiful. || القديمة. إنها من الخشب، وهي أجمل.
Leo: But the new one is bigger, and it's round. || لكن الجديدة أكبر، وهي مستديرة.
Mona: The old one is as big as the new one. Look! || القديمة كبيرة مثل الجديدة. انظر!
Leo: You're right. They're the same. || معكِ حق. إنهما بالحجم نفسه.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
The small camera is a hundred pounds [cheaper] than the big one. || الكاميرا الصغيرة أرخص من الكبيرة بمئة جنيه.
The big one is metal, so it's (heavy) [heavier]. || الكبيرة من المعدن، ولذلك هي أثقل.
The old table is as big [as] the new one. || الطاولة القديمة كبيرة مثل الجديدة.
~~~

## الكلمات

~~~words المقارنة
than | من (في المقارنة) | Tea is cheaper than coffee. | الشاي أرخص من القهوة.
better | أفضل | This shop is better than that one. | هذا المتجر أفضل من ذلك.
more | أكثر | This phone is more expensive. | هذا الهاتف أغلى.
compare | يقارن | Let's compare the prices. | لنقارن الأسعار.
a difference, differences | فرق | What's the difference? | ما الفرق؟
~~~

~~~words أجهزة
a camera, cameras | كاميرا، آلة تصوير | My phone has a good camera. | في هاتفي كاميرا جيدة.
a machine, machines | آلة، جهاز | This is a coffee machine. | هذه آلة قهوة.
a model, models | طراز | This model is new. | هذا الطراز جديد.
~~~

~~~words شكله ومادته
heavy | ثقيل | This bag is very heavy. | هذه الحقيبة ثقيلة جدًا.
light | خفيف، فاتح (وأيضًا: ضوء) | My new laptop is light. | حاسوبي المحمول الجديد خفيف.
round | مستدير | We have a round table. | لدينا طاولة مستديرة.
plastic | بلاستيك | It's a plastic bottle. | إنها زجاجة بلاستيكية.
metal | معدن | The chair is metal. | الكرسي من المعدن.
wood | خشب | The door is wood. | الباب من الخشب.
~~~

لكلمة [[light]] ٣ معانٍ: خفيف (عكس [[heavy]])، وفاتح (عكس [[dark]])، والضوء ([[Turn on the light]]). والجملة توضّح المعنى.

## القاعدة ١: الصفة القصيرة + er

في العربية «أرخص، أكبر، أصغر»: الألف في الأول. أما في الإنجليزية فـ [[er]] في **الآخر**:

| الصفة | المقارنة | الإملاء |
|---|---|---|
| [[cheap, small, old, long]] | [[cheaper, smaller, older, longer]] | + [[er]] |
| [[nice, large]] | [[nicer, larger]] | آخرها [[e]]: + [[r]] فقط |
| [[big, hot, fat]] | [[bigger, hotter, fatter]] | حرف متحرك واحد + ساكن واحد في الآخر: يتكرر الأخير (في cheap حرفان متحركان فلا يتكرر، ولا يتكرر w أبدًا: new → newer) |
| [[heavy, happy, easy]] | [[heavier, happier, easier]] | [[y]] تصبح [[ier]] |

وبعدها [[than]] = من:

~~~en
The bus is cheaper than the train. || الحافلة أرخص من القطار.
My bag is heavier than your bag. || حقيبتي أثقل من حقيبتك.
Cairo is bigger than Alexandria. || القاهرة أكبر من الإسكندرية.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
My flat is (small) [smaller] than your flat. || شقتي أصغر من شقتك.
August is (hot) [hotter] than April. || أغسطس أحرّ من أبريل.
This box is (heavy) [heavier] than that one. || هذا الصندوق أثقل من ذلك.
Your cake is (nice) [nicer] than my cake. || كعكتك ألذّ من كعكتي.
~~~

## القاعدة ٢: الصفة الطويلة: more قبلها

مقطعان أو أكثر (وليس آخرها [[y]])؟ اترك الصفة كما هي، وضع [[more]] قبلها (هذه هي القاعدة الغالبة):

| الصفة | المقارنة |
|---|---|
| [[expensive]] | [[more expensive]] = أغلى |
| [[beautiful]] | [[more beautiful]] = أجمل |
| [[important]] | [[more important]] = أهم |
| [[useful]] | [[more useful]] = أنفع |

~~~en
This hotel is more expensive than that one. || هذا الفندق أغلى من ذلك.
The red dress is more beautiful. || الفستان الأحمر أجمل.
~~~

**واحدة فقط، لا الاثنتان معًا:** [[more cheaper]] خطأ، كأنك تقول «أكثر أرخص».

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? This restaurant is ___ than that one. || هذا المطعم أغلى من ذلك.
- more expensive *
- expensiver
- more expensiver
> [[expensive]] صفة طويلة، فنضع [[more]] قبلها ولا نضيف [[er]].
? The red dress is ___ beautiful than the blue one. || الفستان الأحمر أجمل من الأزرق.
- more *
- most
- much
> بين شيئين نقول [[more]] + الصفة الطويلة + [[than]].
? Bread is ___ than cake. || الخبز أرخص من الكعك.
- cheaper *
- more cheap
- more cheaper
> [[cheap]] قصيرة، فنضيف [[er]] فقط، ولا نجمع بين [[more]] و [[er]].
~~~

## القاعدة ٣: الثلاث الشاذة

| الصفة | المقارنة | |
|---|---|---|
| [[good]] | [[better]] | أفضل |
| [[bad]] | [[worse]] | أسوأ |
| [[far]] | [[further]] أو [[farther]] | أبعد |

[[gooder]] و [[more good]] كلتاهما خطأ. وستستخدم [[better]] أكثر من أي مقارنة أخرى.

~~~fill Complete the sentences. (أكمل الجمل)
This bakery is (good) [better] than the supermarket. || هذا المخبز أفضل من السوبرماركت.
This cafe is (bad) [worse] than the old one. || هذا المقهى أسوأ من القديم.
The station is (far) [further/farther] than the school. || المحطة أبعد من المدرسة.
~~~

## القاعدة ٤: متساويان: as … as

~~~en
This phone is as good as that one. || هذا الهاتف جيد مثل ذلك.
My son is as tall as me. || ابني طويل مثلي.
The old one isn't as fast as the new one. || القديم ليس سريعًا مثل الجديد.
~~~

- [[as]] + **الصفة العادية** + [[as]]. لا [[as better as]].
- النفي هو الأكثر استخدامًا: [[not as … as]]. وهو ألطف من [[worse]]: [[It isn't as good as the other one]].

| تقول | المعنى |
|---|---|
| [[It's the same.]] | هو نفسه |
| [[It's the same as my phone.]] | مثل هاتفي تمامًا |
| [[It's different from my phone.]] | مختلف عن هاتفي |
| [[It's another colour.]] | لون آخر |

[[the same]] معها [[the]] دائمًا، وبعدها [[as]]: [[same like]] خطأ.

~~~order Put the words in order. (رتّب الكلمات)
My / son / is / as / tall / as / me. || ابني طويل مثلي.
It / isn't / as / good / as / my / phone. || ليس جيدًا مثل هاتفي.
Your / bag / is / the / same / as / my / bag. || حقيبتك مثل حقيبتي تمامًا.
~~~

## القاعدة ٥: كم الفرق؟

| | |
|---|---|
| كثير | [[much cheaper]]، [[a lot bigger]] |
| قليل | [[a little cheaper]] |
| برقم | [[ten pounds cheaper]]، [[two years older]] |

~~~en
This one is much better. || هذا أفضل بكثير.
My sister is three years older than me. || أختي أكبر مني بثلاث سنوات.
~~~

[[very cheaper]] خطأ: [[very]] للصفة العادية فقط. وفي العربية نقول «أرخص **بـ**عشرة جنيهات»، أما في الإنجليزية فالرقم يأتي مباشرة قبل الصفة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? The new model is ___ better than the old one. || الطراز الجديد أفضل من القديم بكثير.
- much *
- very
- more
> قبل المقارنة نقول [[much]] أو [[a lot]]، لا [[very]].
? My brother is two years ___ than me. || أخي أكبر مني بسنتين.
- older *
- bigger
- more old
> للسنّ نقول [[older]].
? The green bag is ten pounds ___ than the blue one. || الحقيبة الخضراء أرخص من الزرقاء بعشرة جنيهات.
- cheaper *
- cheap
- more cheap
> الرقم ثم المقارنة: [[ten pounds cheaper]].
~~~

## القاعدة ٦: شكله ومادته

| السؤال | الرد |
|---|---|
| [[What's it made of?]] = من أي مادة صُنع؟ | [[It's wood. / It's made of wood.]] |
| [[What shape is it?]] = ما شكله؟ | [[It's round. / It's square.]] (مربّع) |
| [[How heavy is it?]] = كم وزنه؟ | [[It's two kilos.]] |

المادة تأتي قبل الاسم مثل اللون، وبعد اللون: [[a small black leather bag]] = الحجم + اللون + المادة + الشيء.

~~~fill Complete the sentences. (أكمل الجمل)
The table is made [of/from] wood. || الطاولة مصنوعة من الخشب.
A: Is the clock [round]? B: Yes, it is. || أ: هل الساعة مستديرة؟ ب: نعم.
A: How [heavy] is your bag? B: It's two kilos. || أ: كم وزن حقيبتك؟ ب: كيلوغرامان.
~~~

## مقارنة بالعربية

- «أرخص **من**» = [[than]]، لا [[from]] ولا [[of]]. وهذا من أكثر أخطاء المتعلمين العرب شيوعًا.
- «أفضل شيء» و «أفضل من»: الكلمة نفسها في العربية. أما بالإنجليزية فـ [[the best]] و [[better than]]. والأولى في الدرس القادم.
- «أكبر **مني**» = [[older than me]]. وفي الكلام العادي [[than me]] لا [[than I]].
- للسنّ نقول بالعربية «أكبر»، وبالإنجليزية [[older]] لا [[bigger]]. [[My brother is bigger than me]] = جسمه أضخم.

## النطق

- **[[than]]** ضعيفة في الجملة: /ðən/ «ذَن». [[cheaper than]] «تشيپَه‌ذَن».
- آخر المقارنة [[er]] يُنطق /ə/ «أَ»: [[bigger]] «بِغَه»، دون راء.
- **[[heavy]]** /ˈhevi/ «هِڤي»، و **[[leather]]** بالحركة نفسها.
- **[[machine]]** /məˈʃiːn/ «مَشين» بالشين، والضغط في الآخر.
- **[[wood]]** /wʊd/ مثل [[would]] تمامًا.
- **[[worse]]** /wɜːs/ «وِهْس».

## قلها بصوتك

~~~speak
This one is cheaper than that one. || هذا أرخص من ذلك.
The black one is more expensive. || الأسود أغلى.
Which one is better? || أيّهما أفضل؟
It isn't as big as the old one. || ليس كبيرًا مثل القديم.
My bag is heavier than your bag. || حقيبتي أثقل من حقيبتك.
~~~

## إملاء

~~~dictate
My new phone is bigger.
f: The train is more expensive than the bus.
This camera is better.
f: The chair is made of wood.
She is as tall as her mother.
~~~

## استمع وأجب

~~~hear
m: The blue bag is twenty pounds. The green one is ten pounds cheaper. || الحقيبة الزرقاء بعشرين جنيهًا. والخضراء أرخص بعشرة.
? How much is the green bag? || بكم الحقيبة الخضراء؟
- £10 *
- £20
- £30

f: My brother isn't as tall as me. || أخي ليس طويلًا مثلي.
? Who is taller? || من الأطول؟
- the woman * || هي
- her brother || أخوها

m: This machine is old, but it's better than the new model. || هذه الآلة قديمة، لكنها أفضل من الطراز الجديد.
? Which one does he like? || أيّهما يعجبه؟
- the old one * || القديمة
- the new one || الجديدة
~~~

## من الحياة الحقيقية

~~~yt 5VGtCbFclgk How to compare things in English: Easy English Conversations (BBC Learning English)
- **قبل التشغيل:** قارن بين هاتفك وهاتف شخص آخر في جملتين.
- **أثناء المشاهدة:** اكتب كل كلمة آخرها [[er]] وكل [[more]] تسمعها.
- **بعد المشاهدة:** خذ ٣ مما كتبت واصنع بها جملًا عن مدينتك.
~~~`,
          deep: {
            why: R`لا تسوّق دون مقارنة، ولا وصف لصورتين (LanguageCert Speaking 3: أوجد الفرق)، ولا كلام عن بلدك وبلد آخر. والمقارنة تكبّر جملك بسهولة: [[It's big]] تصبح [[It's bigger than my house]].`,
            how: R`عُدّ مقاطع الصفة: مقطع واحد ← [[er]]. آخرها [[y]] ← [[ier]]. أكثر من ذلك ← [[more]] في الغالب. شاذة ([[good, bad, far]])؟ احفظها. وبعدها [[than]].`,
            when: R`عندما يكون الشيئان اثنين فقط. وإذا كانت ثلاثة أو أكثر وتختار الأول بينها: [[the best, the cheapest]]، وهذا في الدرس القادم. و [[as … as]] عندما يتساويان، أو لتنفي بلطف.`,
            mistakes: R`- [[cheaper from]]: [[cheaper than]].
- [[more cheaper]]: [[cheaper]].
- [[expensiver]]: [[more expensive]].
- [[gooder]]: [[better]]، و [[badder]]: [[worse]].
- [[biger]]: [[bigger]] بحرفي [[g]].
- [[very cheaper]]: [[much cheaper]].
- [[as cheaper as]]: [[as cheap as]].
- [[the same like]]: [[the same as]].
- [[I'm bigger than my sister]] عن السنّ: [[I'm older than my sister]].`
          },
          try: R`خذ شيئين من النوع نفسه (قلمين، كوبين، هاتفين) وقارن بينهما بـ ٥ صفات بصوت عالٍ. ثم قارن بيتك ببيت شخص تعرفه.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the comparative. (اكتب صيغة المقارنة)** [[cheap, big, expensive, good, heavy, nice, beautiful, bad, hot, easy]]`,
              done: R`١٠ صفات، منها ٢ بـ [[more]] و ٢ شاذتان`,
              sol: R`| الصفة | المقارنة | القاعدة |
|---|---|---|
| [[cheap]] | [[cheaper]] | + er |
| [[big]] | [[bigger]] | تكرار الحرف الأخير |
| [[expensive]] | [[more expensive]] | طويلة |
| [[good]] | [[better]] | شاذة |
| [[heavy]] | [[heavier]] | y → ier |
| [[nice]] | [[nicer]] | + r |
| [[beautiful]] | [[more beautiful]] | طويلة |
| [[bad]] | [[worse]] | شاذة |
| [[hot]] | [[hotter]] | تكرار الحرف الأخير |
| [[easy]] | [[easier]] | y → ier |` },
            { lvl: 'سريع', t: R`**Write sentences. Use than or as … as. (اكتب جملًا بـ than أو as … as)** (١) [[bus £2 / train £5]] (٢) [[Tom 20 / Ben 25]] (٣) [[red bag 3 kg / blue bag 3 kg]] (٤) [[Cairo 35° / London 15°]]`,
              done: R`٣ جمل بـ [[than]] وواحدة بـ [[as … as]]`,
              sol: R`~~~en
The bus is cheaper than the train. || (١) الحافلة أرخص من القطار.
Ben is older than Tom. || (٢) بن أكبر من توم.
The red bag is as heavy as the blue one. || (٣) الحقيبة الحمراء ثقيلة مثل الزرقاء.
Cairo is hotter than London. || (٤) القاهرة أحرّ من لندن.
~~~

**ويصح أيضًا بالعكس:** (١) [[The train is more expensive than the bus.]] (٢) [[Tom is younger than Ben.]] (٤) [[London is colder than Cairo.]] فلكل مقارنة وجهان. و (٣) وحدها بـ [[as … as]] لأن الوزن متساوٍ.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[My phone is more better.]] (٢) [[This shop is cheaper from that one.]] (٣) [[She's very taller than me.]] (٤) [[It's as bigger as my house.]] (٥) [[Your coat is the same like my coat.]]`,
              done: R`٥ جمل صحيحة`,
              sol: R`~~~en
My phone is better. || (١) هاتفي أفضل. (better وحدها)
This shop is cheaper than that one. || (٢) هذا المتجر أرخص من ذلك. (than)
She's much taller than me. || (٣) هي أطول مني بكثير. (much)
It's as big as my house. || (٤) إنه كبير مثل بيتي. (الصفة العادية)
Your coat is the same as my coat. || (٥) معطفك مثل معطفي تمامًا. (the same as)
~~~

**ويصح أيضًا:** (٣) [[She's a lot taller than me.]]، و (٤) [[It's bigger than my house.]] إذا كان المعنى «أكبر من بيتي».` },
            { lvl: 'تطبيق', t: R`**Look at the table and complete the sentences. (انظر إلى الجدول وأكمل الجمل)**

| | [[Model A]] | [[Model B]] |
|---|---|---|
| [[Price]] | £200 | £450 |
| [[Weight]] | 180 g | 160 g |
| [[Camera]] | good | very good |
| [[Size]] | 6 inches | 6 inches |
| [[Year]] | 2024 | 2026 |

(١) [[Model A is … than Model B.]] (السعر) (٢) [[Model B is two hundred and fifty pounds … .]] (٣) [[Model B is … than Model A.]] (الوزن) (٤) [[Model B has a … camera.]] (٥) [[Model A is as … as Model B, but it's … .]] (الحجم، ثم السنة)`,
              done: R`٥ جمل كاملة، والمقارنة مناسبة للرقم في الجدول`,
              sol: R`~~~en
Model A is cheaper than Model B. || الطراز A أرخص من B.
Model B is two hundred and fifty pounds more expensive. || الطراز B أغلى بمئتين وخمسين جنيهًا.
Model B is lighter than Model A. || الطراز B أخف من A.
Model B has a better camera. || كاميرا الطراز B أفضل.
Model A is as big as Model B, but it's older. || الطراز A كبير مثل B، لكنه أقدم.
~~~

**لماذا:** ٤٥٠ − ٢٠٠ = ٢٥٠، و ١٦٠ غرامًا أقل من ١٨٠ فـ B أخف، و [[very good]] أفضل من [[good]] فنقول [[better]]، والحجم متساوٍ (٦ بوصات) فنقول [[as big as]]. وإذا كتبت [[Model A is more cheap]]، فارجع إلى القاعدة ١: الكلمة ذات المقطع الواحد تأخذ [[er]].` },
            { lvl: 'تحدي', t: R`**Compare two things and choose one. (قارن بين شيئين واختر أحدهما)** أيّهما تشتري؟ اختر شيئين تريد شراءهما فعلًا (هاتفين، حذاءين، سيارتين)، وقارن بينهما في ٨ جمل: السعر، والشكل، والمادة، والوزن، ورأيك. وفي النهاية قرار مع سبب.`,
              done: R`٨ جمل، و ٥ مقارنات مختلفة، وقرار بـ [[because]]`,
              sol: R`**نموذج:**

~~~en Hassan=m
Hassan: I need a new bag for work, and I like two bags. || أحتاج إلى حقيبة جديدة للعمل، وتعجبني حقيبتان.
Hassan: The black one is leather, and the blue one is plastic. || السوداء من الجلد، والزرقاء من البلاستيك.
Hassan: The black one is more beautiful, but it's heavier. || السوداء أجمل، لكنها أثقل.
Hassan: The blue one is much cheaper: thirty pounds, not ninety. || الزرقاء أرخص بكثير: ثلاثون جنيهًا، لا تسعون.
Hassan: It's bigger than the black one too. || وهي أكبر من السوداء أيضًا.
Hassan: But it isn't as strong as the leather one. || لكنها ليست متينة مثل الجلدية.
Hassan: I go to work by bus, so a light bag is better for me. || أذهب إلى العمل بالحافلة، ولذلك فالحقيبة الخفيفة أفضل لي.
Hassan: I'd like the blue one, because it's cheaper and lighter! || أريد الزرقاء، لأنها أرخص وأخف!
~~~

| قيّم نفسك | ✓ |
|---|---|
| [[than]] لا [[from]] | |
| [[er]] أو [[more]]، لا الاثنتان معًا | |
| [[much]] قبل المقارنة، لا [[very]] | |
| [[one]] بدل تكرار [[bag]] | |
| سبب القرار من الجمل التي قبله | |` },
          ],
          ref: [
            { t: "British Council LearnEnglish: Comparative adjectives", url: "https://learnenglish.britishcouncil.org/free-resources/grammar/a1-a2/comparative-adjectives" },
            { t: "Cambridge Grammar: Comparison, adjectives (bigger, biggest, more interesting)", url: "https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting" },
            { t: "Cambridge Grammar: As … as", url: "https://dictionary.cambridge.org/grammar/british-grammar/as-as" },
          ]
        },
        {
          cmd: "The best shop in town",
          title: "الأفضل والأرخص، والمتاجر",
          pre: ["ena1/This one is cheaper"],
          desc: R`تقول الأول بين الجميع: [[the cheapest, the best, the most expensive]]. وتعرف أسماء المتاجر وماذا يبيع كل منها، وتقرأ دليل الطوابق في المركز التجاري وتصل إلى ما تريد.`,
          teach: R`## الموقف

انتقلت حديثًا إلى مدينة، وتسأل جارتك: أين أفضل سوبرماركت؟ وأين أرخص خضار؟ والخبز الطازج؟

## استمع: جارتك تنصحك

~~~en Youssef=m Maria=f
Youssef: Maria, where's the best place for food shopping? || ماريا، أين أفضل مكان لشراء الطعام؟
Maria: The supermarket in King Street is the cheapest. || السوبرماركت الذي في شارع كينغ هو الأرخص.
Youssef: And for fruit and vegetables? || وللفاكهة والخضار؟
Maria: The market in the town centre. It's open every Saturday. || السوق الذي في وسط البلدة. يفتح كل يوم سبت.
Youssef: Is there a good bakery? || هل يوجد مخبز جيد؟
Maria: Yes, the Green Bakery. It's the most popular shop in town! || نعم، مخبز غرين. إنه أكثر متجر عليه إقبال في البلدة!
Youssef: Is it expensive? || هل هو غالٍ؟
Maria: It isn't the cheapest, but it has the best bread. || ليس الأرخص، لكن عنده أفضل خبز.
~~~

## استمع: في المركز التجاري

~~~en Woman=f Man=m
Woman: Excuse me, where are the shoes, please? || من فضلك، أين الأحذية؟
Man: Women's shoes are on the first floor. || أحذية النساء في الطابق الأول.
Woman: And where's the lift? || وأين المصعد؟
Man: It's behind the cafe. || خلف المقهى.
Woman: Thank you. Is the store open late today? || شكرًا. هل يفتح المتجر حتى وقت متأخر اليوم؟
Man: Yes, until nine. Thursday is the busiest day! || نعم، حتى التاسعة. الخميس أكثر الأيام زحامًا!
~~~

~~~fill Complete the sentences. (أكمل الجمل)
The supermarket in King Street is the (cheap) [cheapest]. || السوبرماركت الذي في شارع كينغ هو الأرخص.
The Green Bakery has the (good) [best] bread. || عند مخبز غرين أفضل خبز.
Thursday is the (busy) [busiest] day! || الخميس أكثر الأيام زحامًا!
~~~

## الكلمات

~~~words المتاجر
shopping | التسوّق، الشراء | I do my shopping on Fridays. | أتسوّق أيام الجمعة.
a supermarket, supermarkets | متجر كبير للمواد الغذائية | The supermarket is open until ten. | يفتح السوبرماركت حتى العاشرة.
a market, markets | سوق | The market is cheaper than the shops. | السوق أرخص من المتاجر.
a bakery, bakeries | مخبز | I buy bread from the bakery. | أشتري الخبز من المخبز.
a store, stores | متجر كبير (وفي أمريكا: أي متجر) | It's a big clothes store. | إنه متجر ملابس كبير.
self-service | خدمة ذاتية | This cafe is self-service. | هذا المقهى بالخدمة الذاتية.
a customer, customers | زبون | The shop has a lot of customers. | لدى المتجر زبائن كثيرون.
~~~

~~~words البلدة، والأفضل
a town, towns | مدينة صغيرة، بلدة | m: I live in a small town. | أسكن في بلدة صغيرة.
a centre, centres | وسط، مركز | The shops are in the town centre. | المتاجر في وسط البلدة.
popular | محبوب، عليه إقبال | This cafe is very popular. | هذا المقهى عليه إقبال كبير.
best | الأفضل | She's my best friend. | إنها أعزّ صديقاتي.
most | أكثر، معظم | Most shops are closed on Sunday. | معظم المتاجر مغلقة يوم الأحد.
~~~

## القاعدة ١: the + est، أو the most

المقارنة بين اثنين: [[cheaper]]. **الأول بين الجميع:** [[the cheapest]].

| الصفة | بين اثنين | الأول بين الجميع |
|---|---|---|
| [[cheap]] | [[cheaper]] | [[the cheapest]] |
| [[big]] | [[bigger]] | [[the biggest]] |
| [[busy]] | [[busier]] | [[the busiest]] |
| [[expensive]] | [[more expensive]] | [[the most expensive]] |
| [[popular]] | [[more popular]] | [[the most popular]] |
| [[good]] | [[better]] | [[the best]] |
| [[bad]] | [[worse]] | [[the worst]] |

قواعد الإملاء نفسها التي في الدرس السابق، لكن ضع [[est]] مكان [[er]]، و [[most]] مكان [[more]].

**[[the]] ضرورية**، لأن الأول واحد فقط. وتختفي إذا جاء قبلها [[my, his…]]: [[my best friend]].

~~~en
It's the cheapest shop in town. || إنه أرخص متجر في البلدة.
This is the most expensive dress. || هذا أغلى فستان.
Who is the best student in the class? || من أفضل طالب في الفصل؟
~~~

~~~fill Complete the sentences. (أكمل الجمل)
This is the (big) [biggest] supermarket in our town. || هذا أكبر سوبرماركت في بلدتنا.
It's the (expensive) [most expensive] dress in the shop. || إنه أغلى فستان في المتجر.
Friday is the (busy) [busiest] day at the market. || الجمعة أكثر الأيام زحامًا في السوق.
That cafe has the (bad) [worst] coffee in town. || في ذلك المقهى أسوأ قهوة في البلدة.
~~~

## القاعدة ٢: بعدها in، لا of

«أفضل متجر **في** البلدة» = [[the best shop in town]].

| | |
|---|---|
| مكان أو مجموعة | [[in]]: [[in the world, in Egypt, in my family]] |
| عدد | [[of]]: [[the oldest of the three]] |

~~~en
The Nile is the longest river in Africa. || النيل أطول نهر في أفريقيا.
My sister is the youngest in the family. || أختي أصغر فرد في العائلة.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? It's the best bakery ___ town. || إنه أفضل مخبز ___ البلدة.
- in *
- of
- from
> بعد المكان نقول [[in]].
? She's the youngest ___ the three sisters. || هي الصغرى بين الأخوات الثلاث.
- of *
- in
- from
> مع العدد ([[the three]]) نقول [[of]].
? He's the tallest student ___ our class. || هو أطول طالب ___ فصلنا.
- in *
- on
- at
> الفصل مجموعة، فنقول [[in]].
~~~

## القاعدة ٣: واحد من الأفضل، وثاني أكبر

قالب لا يتطلب منك أن تكون متأكدًا:

~~~en
It's one of the best restaurants in Cairo. || إنه واحد من أفضل المطاعم في القاهرة.
Alexandria is the second biggest city in Egypt. || الإسكندرية ثاني أكبر مدينة في مصر.
~~~

بعد [[one of the best]] يأتي الاسم **جمعًا**: [[restaurants]]. «واحد من أفضل المطاعم»: مثل العربية تمامًا.

~~~order Put the words in order. (رتّب الكلمات)
It's / one / of / the / best / cafes / in / town. || إنه واحد من أفضل المقاهي في البلدة.
This / is / the / second / biggest / shop / in / town. || هذا ثاني أكبر متجر في البلدة.
~~~

## القاعدة ٤: most دون the = معظم

| | |
|---|---|
| [[the most popular shop]] | أكثر متجر عليه إقبال |
| [[most shops]] | معظم المتاجر |
| [[most of my friends]] | معظم أصدقائي |

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ of my friends live in Cairo. || معظم أصدقائي يسكنون في القاهرة.
- Most *
- The most
- Most the
> «معظم» = [[most]] دون [[the]].
? ___ people in my town go shopping on Saturday. || معظم الناس في بلدتي يتسوّقون يوم السبت.
- Most *
- The most
- Most of
> [[most]] + الاسم مباشرة. و [[most of]] تحتاج [[the]] أو [[my]] بعدها.
? It's the ___ popular cafe in our street. || إنه أكثر مقهى عليه إقبال في شارعنا.
- most *
- more
- much
> الأول بين الجميع: [[the most]] + الصفة الطويلة.
~~~

## القاعدة ٥: أي متجر يبيع ماذا

| المتجر | يبيع |
|---|---|
| [[a bakery]] (أو [[the baker's]]) | خبز وكعك |
| [[a butcher's]] | لحم |
| [[a chemist's]] أو [[a pharmacy]] | دواء وشامبو |
| [[a bookshop]] | كتب |
| [[a newsagent's]] | صحف وحلويات وماء |
| [[a department store]] | كل شيء في أقسام وطوابق |
| [[a shopping centre]] | مركز تجاري |

الأسماء التي آخرها [['s]]: أصلها [[the butcher's shop]] = متجر الجزّار، ثم سقطت كلمة [[shop]].

[[go shopping]] = تخرج للتسوّق. [[do the shopping]] = تشتري ما يحتاج إليه البيت من طعام وغيره. ودون [[to]]: [[go to shopping]] خطأ.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I buy bread and cakes at the ___. || أشتري الخبز والكعك من ___.
- bakery *
- bookshop
- chemist
> الخبز والكعك من [[a bakery]].
? I need a new book. Let's go to the ___. || أحتاج إلى كتاب جديد. لنذهب إلى ___.
- bookshop *
- bakery
- chemist
> الكتب من [[a bookshop]].
? Let's go ___ on Saturday! || لنخرج للتسوّق يوم السبت!
- shopping *
- to shopping
- the shopping
> [[go shopping]] دون [[to]].
~~~

## القاعدة ٦: تقرأ دليل الطوابق

على باب المصعد في أي مركز تجاري:

| [[Floor]] | [[Departments]] |
|---|---|
| [[3]] | [[Restaurant, toilets]] |
| [[2]] | [[Men's clothes, men's shoes]] |
| [[1]] | [[Women's clothes, women's shoes, children's clothes]] |
| [[G]] | [[Food, bags, umbrellas]] |
| [[LG]] | [[Computers, phones, cameras]] |

**الفخ الكبير:** [[G]] = [[ground floor]] الطابق الأرضي. وفي بريطانيا الـ [[first floor]] هو الذي **فوقه**، كما في معظم البلاد العربية. أما في أمريكا فالـ [[first floor]] هو الأرضي نفسه. و [[LG]] = [[lower ground]] تحت الأرضي.

كلمات تُكتب على اللافتات: [[lift]] مصعد، و [[stairs]] درج، و [[exit]] مخرج، و [[toilets]] دورات مياه، و [[pay here]] ادفع هنا.

~~~en
It's on the second floor. || إنه في الطابق الثاني.
Take the lift to the third floor. || خذ المصعد إلى الطابق الثالث.
The toilets are on the third floor. || دورات المياه في الطابق الثالث.
~~~

الطوابق مع [[on]]: [[on the first floor]]، لا [[in]].

~~~fill Complete the sentences. (أكمل الجمل)
The cafe is [on] the first floor. || المقهى في الطابق الأول.
In a British shop, G is the [ground] floor. || في المتجر البريطاني، G هو الطابق الأرضي.
Take the [lift/stairs] to the second floor. || خذ المصعد (أو الدرج) إلى الطابق الثاني.
~~~

## مقارنة بالعربية

- «أكبر» في العربية كلمة واحدة لـ [[bigger]] و [[the biggest]]. فاسأل نفسك: هل بعدها «من»؟ إذن [[than]] + [[er]]. وإن لم تكن؟ فـ [[the]] + [[est]].
- «أفضل واحد» = [[the best one]].
- «مول» من [[mall]] الأمريكية. وفي بريطانيا [[a shopping centre]].
- الطابق الأول في معظم البلاد العربية وفي بريطانيا هو الذي فوق الأرضي.
- [[centre]] بريطانية، و [[center]] أمريكية.

## النطق

- **[[the]]** قبل صوت متحرك تصبح /ðiː/ «ذي»: [[the oldest]]، [[the expensive one]].
- **[[cheapest]]** /ˈtʃiːpɪst/: آخرها «إست» خفيفة.
- **[[the best shop]]**: الـ [[t]] تسقط غالبًا: «بِس شوپ».
- **[[popular]]** /ˈpɒpjʊlə/ «پوپيولَه»: حرفا p بنفخة.
- **[[supermarket]]** /ˈsuːpəmɑːkɪt/ «سوپَه‌ماكِت».
- **[[bakery]]** /ˈbeɪkəri/ «بيكَري».
- **[[town]]** /taʊn/ «تاون»، لا «تون».

## قلها بصوتك

~~~speak
Where's the best supermarket? || أين أفضل سوبرماركت؟
It's the cheapest shop in town. || إنه أرخص متجر في البلدة.
This is the most popular bakery. || هذا أكثر مخبز عليه إقبال.
Women's shoes are on the first floor. || أحذية النساء في الطابق الأول.
He's my best friend. || إنه أعزّ أصدقائي.
~~~

## إملاء

~~~dictate
This is the biggest market in town.
f: It's the most expensive shop.
Most shops open at nine.
f: She's the best teacher.
The customers are very happy.
~~~

## استمع وأجب

~~~hear
f: There are three shops. Smith's is cheap, Baker's is cheaper, but Green's is the cheapest. || توجد ثلاثة متاجر. متجر سميث رخيص، ومتجر بيكر أرخص، لكن متجر غرين هو الأرخص.
? Where are the best prices? || أين أفضل الأسعار؟
- Smith's || سميث
- Baker's || بيكر
- Green's * || غرين

m: The restaurant is on the third floor, and the computers are on the second floor. || المطعم في الطابق الثالث، والحواسيب في الطابق الثاني.
? Where can you eat? || في أي طابق يمكنك أن تأكل؟
- the second floor || الثاني
- the third floor * || الثالث

f: Most of my friends like this cafe, but I think the coffee is the worst in town. || معظم أصدقائي يحبون هذا المقهى، لكني أرى أن قهوته أسوأ قهوة في البلدة.
? Does she like the coffee? || هل تعجبها القهوة؟
- Yes, she does. || نعم.
- No, she doesn't. * || لا.
~~~

## من الحياة الحقيقية

~~~yt FAhpT7BH7GE Comparatives and superlatives: 6 Minute Grammar (BBC Learning English)
- **قبل التشغيل:** قل أفضل متجر وأسوأ متجر وأغلى متجر في منطقتك.
- **أثناء المشاهدة:** اكتب كل كلمة آخرها [[est]] وكل [[the most]].
- **بعد المشاهدة:** حوّل جملك عن المتاجر إلى [[one of the …]].
~~~`,
          deep: {
            why: R`السؤال عن «الأفضل» أول سؤال في أي مدينة: [[What's the best way…? Where's the cheapest…?]] وقراءة دليل الطوابق معيار مكتوب في CEFR لمستوى A1: «يفهم في أي طابق يوجد القسم، وأين المصعد».`,
            how: R`شيئان؟ [[er / more]] + [[than]]. الجميع؟ [[the]] + [[est / most]] + [[in]]. وإذا لم تكن متأكدًا أنه الأول فعلًا: [[one of the best]] + جمع.`,
            when: R`لا تستخدم [[the best]] لكل شيء، فتفقد قوتها. وفي الكلام مع صاحب المتجر، [[one of the best]] مدح محترم وغير مبالغ فيه.`,
            mistakes: R`- [[the most cheap]]: [[the cheapest]].
- [[the best shop of the town]]: [[in town]].
- [[cheapest shop]] دون [[the]]: [[the cheapest shop]].
- [[one of the best restaurant]]: [[restaurants]].
- [[the my best friend]]: [[my best friend]].
- [[in the second floor]]: [[on the second floor]].
- [[go to shopping]]: [[go shopping]].
- [[the most of shops]]: [[most shops]].`
          },
          try: R`اكتب دليلًا لسائح في منطقتك: أفضل مخبز، وأرخص سوبرماركت، وأكثر مقهى عليه إقبال. ٣ جمل بـ [[the]] + [[est / most]]، وبجانب كل منها سبب.`,
          practice: [
            { lvl: 'سريع', t: R`**Write the superlative. (اكتب صيغة التفضيل)** [[small, big, expensive, good, happy, popular, bad, old]]`,
              done: R`٨ كلمات، وكلها قبلها [[the]]`,
              sol: R`| الصفة | الأول |
|---|---|
| [[small]] | [[the smallest]] |
| [[big]] | [[the biggest]] |
| [[expensive]] | [[the most expensive]] |
| [[good]] | [[the best]] |
| [[happy]] | [[the happiest]] |
| [[popular]] | [[the most popular]] |
| [[bad]] | [[the worst]] |
| [[old]] | [[the oldest]] |

**لماذا:** القصيرة + [[est]] (و [[big]] يتكرر حرفها الأخير، و [[happy]] تصبح [[iest]])، والطويلة بـ [[the most]]، و [[good]] و [[bad]] شاذتان.` },
            { lvl: 'سريع', t: R`**Look at the floor guide in Rule 6. Which floor? (انظر إلى دليل الطوابق في القاعدة ٦: أي طابق؟)** اكتب جملة بـ [[on the … floor]]: (١) تريد مظلة (٢) حذاء لابنك الكبير (رجل) (٣) هاتف (٤) تريد أن تأكل (٥) فستان`,
              done: R`٥ جمل بـ [[on the … floor]]`,
              sol: R`~~~en
Umbrellas are on the ground floor. || (١) المظلات في الطابق الأرضي. (G)
Men's shoes are on the second floor. || (٢) أحذية الرجال في الطابق الثاني.
Phones are on the lower ground floor. || (٣) الهواتف في الطابق تحت الأرضي. (LG)
The restaurant is on the third floor. || (٤) المطعم في الطابق الثالث.
Women's clothes are on the first floor. || (٥) ملابس النساء في الطابق الأول.
~~~

**لماذا:** [[G]] = [[ground]] و [[LG]] = [[lower ground]]، والطوابق دائمًا مع [[on]].` },
            { lvl: 'تطبيق', t: R`**Complete with the comparative or the superlative. (أكمل بصيغة المقارنة أو التفضيل)** (١) [[This is the (big) supermarket in London.]] (٢) [[The market is (cheap) than the supermarket.]] (٣) [[It's the (popular) cafe in our street.]] (٤) [[Which is (good), tea or coffee?]] (٥) [[He's the (young) of five brothers.]]`,
              done: R`٥ جمل، وتعرف الدليل في كل منها`,
              sol: R`~~~en
This is the biggest supermarket in London. || (١) هذا أكبر سوبرماركت في لندن. (the … in)
The market is cheaper than the supermarket. || (٢) السوق أرخص من السوبرماركت. (than)
It's the most popular cafe in our street. || (٣) إنه أكثر مقهى عليه إقبال في شارعنا. (صفة طويلة)
Which is better, tea or coffee? || (٤) أيّهما أفضل، الشاي أم القهوة؟ (اثنان فقط)
He's the youngest of five brothers. || (٥) هو أصغر خمسة إخوة. (of + عدد)
~~~

**الخطأ الشائع:** [[the most big]] أو [[the most popular of our street]]. القصيرة تأخذ [[est]]، والمكان بعد [[in]].` },
            { lvl: 'تطبيق', t: R`**Read the shop signs and answer the questions. (اقرأ لافتات المتاجر وأجب عن الأسئلة)**`,
              done: R`٤ إجابات صحيحة`,
              sol: R`~~~read Shops in Green Street
Baker's: Fresh bread and cakes every morning. Open 6:00 to 2:00. || بيكر: خبز وكعك طازج كل صباح. يفتح من ٦:٠٠ إلى ٢:٠٠.
City Supermarket: The lowest prices in town! Open 24 hours. || سيتي سوبرماركت: أقل الأسعار في البلدة! يفتح ٢٤ ساعة.
Wilson's Bookshop: The oldest shop in the street. Closed on Sundays. || مكتبة ويلسون: أقدم متجر في الشارع. مغلقة أيام الأحد.
Anna's Clothes: Big sale this week. Everything is half price! || ملابس آنا: تخفيضات كبيرة هذا الأسبوع. كل شيء بنصف السعر!
? It's 11:00 at night. Which shop is open? || الساعة ١١ ليلًا. أي متجر مفتوح؟
- Baker's || بيكر
- City Supermarket * || سيتي سوبرماركت
- Wilson's Bookshop || مكتبة ويلسون
? A dress is usually £40. How much is it at Anna's this week? || سعر الفستان عادةً ٤٠ جنيهًا. بكم هو عند آنا هذا الأسبوع؟
- £20 *
- £30
- £40
? You want fresh bread at 4:00 in the afternoon. Is Baker's open? || تريد خبزًا طازجًا الساعة ٤ عصرًا. هل بيكر مفتوح؟
- Yes, it is. || نعم.
- No, it isn't. * || لا.
? Which shop is very old? || أي متجر قديم جدًا؟
- Wilson's Bookshop * || مكتبة ويلسون
- Anna's Clothes || ملابس آنا
~~~

**لماذا:** (١) [[Open 24 hours]]. (٢) [[half price]] = نصف ٤٠. (٣) بيكر يغلق الساعة ٢. (٤) [[The oldest shop in the street]].` },
            { lvl: 'تحدي', t: R`**Write a shopping guide for a visitor. (اكتب دليلًا للتسوّق لزائر)** اكتب لشخص سيزور منطقتك ١٠ جمل عن ٤ أماكن للتسوّق: الأفضل، والأرخص، والأغلى، والأكثر إقبالًا. لكل مكان: أين هو، وماذا يبيع، ومواعيده أو سبب.`,
              done: R`٤ صيغ مختلفة على الأقل من [[est / most / best]]، و [[one of the]] مرة، و [[in]] لا [[of]]`,
              sol: R`**نموذج:**

~~~en Shopping in my town
I live in a small town, but the shops are great. || أسكن في بلدة صغيرة، لكن متاجرها رائعة.
The best bakery is in Nile Street. || أفضل مخبز في شارع النيل.
Its bread is fresh, and it opens at five in the morning. || خبزه طازج، ويفتح في الخامسة صباحًا.
The cheapest place for vegetables is the market. || أرخص مكان للخضار هو السوق.
It's open every day, but Friday is the busiest day. || يفتح كل يوم، لكن الجمعة أكثر الأيام زحامًا.
The most expensive shop is the clothes store near the station. || أغلى متجر هو متجر الملابس القريب من المحطة.
I never buy clothes there! || لا أشتري ملابس من هناك أبدًا!
City Cafe is one of the most popular cafes in town. || سيتي كافيه واحد من أكثر المقاهي إقبالًا في البلدة.
It has the best coffee, and it isn't expensive. || عنده أفضل قهوة، وليس غاليًا.
Come and see my town! || تعالَ وزُر بلدتي!
~~~

| قيّم نفسك | ✓ |
|---|---|
| [[the]] قبل كل [[est / most]] | |
| المكان بعد [[in]] لا [[of]] | |
| جمع بعد [[one of the]] | |
| [[its]] دون فاصلة عليا ([[it's]] = [[it is]]) | |

**الخطأ الشائع:** [[one of the best cafe]] والصواب [[cafes]].` },
          ],
          ref: [
            { t: "Cambridge Grammar: Comparison, adjectives (bigger, biggest, more interesting)", url: "https://dictionary.cambridge.org/grammar/british-grammar/comparison-adjectives-bigger-biggest-more-interesting" },
            { t: "Functions and Notions A1 (Breakthrough): Shopping، shopping facilities", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
            { t: "CEFR Companion volume: Reading for orientation، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
        {
          cmd: "Buying online",
          title: "الشراء عبر الإنترنت والإرجاع",
          pre: ["ena1/How much is it?", "ena1/Can I try it on?"],
          desc: R`تبحث عن شيء وتضيفه إلى السلة، وتملأ استمارة الطلب (الاسم، والبريد الإلكتروني، والعنوان، والهاتف) بالإنجليزية دون خطأ في أي خانة، وترسل رسالة قصيرة عندما يصل الشيء مكسورًا أو بمقاس خاطئ.`,
          teach: R`## الموقف

وجدت آلة تصوير أرخص عبر الإنترنت. طلبتها، فوصلت مكسورة. في هذا الدرس تتعلم الطريق كله: من أول زر [[Add to basket]] إلى رسالة الإرجاع.

## استمع: من أين تشتري؟

~~~en Sam=m Lucy=f
Sam: Lucy, where do you buy your clothes? || لوسي، من أين تشترين ملابسك؟
Lucy: I usually buy them online. It's cheaper. || عادةً أشتريها عبر الإنترنت. إنه أرخص.
Sam: But you can't try them on! || لكنكِ لا تستطيعين قياسها!
Lucy: That's true. I return things sometimes. || هذا صحيح. أُرجِع أشياء أحيانًا.
Sam: Is it easy? || هل هذا سهل؟
Lucy: Yes. You send them back, and the company returns your money. || نعم. تعيدها إليهم، والشركة تُرجِع لك نقودك.
Sam: Can you help me find a good website for shoes? || هل يمكنكِ مساعدتي في إيجاد موقع جيد للأحذية؟
Lucy: Of course! || بالطبع!
~~~

## استمع: مكالمة خدمة العملاء

~~~en Agent=f Omar=m
Agent: Good morning, City Cameras. How can I help you? || صباح الخير، سيتي كاميراز. كيف يمكنني مساعدتك؟
Omar: Hello. I have a camera from your website, and it's broken. || مرحبًا. عندي كاميرا من موقعكم، وهي مكسورة.
Agent: Oh, I'm sorry. What's your order number? || آه، أنا آسفة. ما رقم الطلب؟
Omar: It's four five double two nine. || أربعة، خمسة، اثنان، اثنان، تسعة.
Agent: Thank you. Would you like a new camera or your money back? || شكرًا. هل تريد كاميرا جديدة أم استرداد نقودك؟
Omar: A new one, please. || واحدة جديدة من فضلكِ.
Agent: No problem. We can send it today. || لا مشكلة. يمكننا أن نرسلها اليوم.
~~~

~~~fill Complete the sentences. (أكمل الجمل)
I usually buy my clothes [online]. It's cheaper. || عادةً أشتري ملابسي عبر الإنترنت. إنه أرخص.
You send them [back], and the company returns your money. || تعيدها إليهم، والشركة تُرجِع لك نقودك.
The camera from your website is [broken]. || الكاميرا التي من موقعكم مكسورة.
~~~

## الكلمات

~~~words على الإنترنت
the internet | الإنترنت | I use the internet every day. | أستخدم الإنترنت كل يوم.
online | عبر الإنترنت | I buy books online. | أشتري الكتب عبر الإنترنت.
a website, websites | موقع إلكتروني | This website is in English. | هذا الموقع باللغة الإنجليزية.
a product, products | مُنتَج | This product is very popular. | هذا المنتج عليه إقبال كبير.
a company, companies | شركة | It's a small company. | إنها شركة صغيرة.
~~~

~~~words البيع والشراء
find | يجد | I can't find my size. | لا أستطيع أن أجد مقاسي.
add | يضيف | Add the shoes to your basket. | أضف الحذاء إلى السلة.
send | يرسل | They send the order in two days. | يرسلون الطلب خلال يومين.
sell | يبيع | They sell cheap phones. | يبيعون هواتف رخيصة.
return | يُرجِع، يعود | Can I return this shirt? | هل يمكنني إرجاع هذا القميص؟
broken | مكسور، معطّل | The glass is broken. | الكوب مكسور.
~~~

[[buy]] و [[sell]] متعاكستان: [[I buy]] = أدفع، و [[I sell]] = آخذ النقود. احفظهما معًا حتى لا تخلط بينهما.

## القاعدة ١: أزرار الموقع

| الزر | معناه |
|---|---|
| [[Search]] | ابحث |
| [[Add to basket]] (في أمريكا: [[cart]]) | أضف إلى السلة |
| [[Size / Colour / Quantity]] | المقاس / اللون / الكمية |
| [[Checkout]] | اذهب إلى الدفع |
| [[Delivery]] | التوصيل |
| [[Free delivery over £30]] | توصيل مجاني إذا تجاوز الطلب ٣٠ |
| [[In stock / Out of stock]] | متوفر / نفد |
| [[Sign in / Sign up]] | ادخل بحسابك / أنشئ حسابًا جديدًا |
| [[Place order]] | أكّد الطلب (وهنا تدفع فعلًا) |

الأزرار أوامر، والأمر في الإنجليزية هو الفعل وحده: [[Add]]، [[Send]]، [[Pay]].

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? ___ to basket || زر في موقع تسوّق يضع المنتج في السلة
- Add *
- Send
- Pay
> الزر أمر، والأمر هو الفعل وحده: [[Add]].
? Free delivery ___ £30 || توصيل مجاني لكل طلب ___ ٣٠ جنيهًا
- over *
- in
- on
> [[over]] هنا = أكثر من.
? It's your first time on the website. You need a new account: "Sign ___". || هذه أول مرة لك على الموقع، وتحتاج إلى حساب جديد.
- up *
- in
- to
> حساب جديد = [[Sign up]]. و [[Sign in]] لمن عنده حساب.
~~~

## القاعدة ٢: استمارة الطلب

| الخانة | ماذا تكتب | انتبه |
|---|---|---|
| [[First name / Last name]] | الاسم / اسم العائلة | |
| [[Email address]] | البريد الإلكتروني | دون مسافات |
| [[Phone number]] | الهاتف | بمفتاح الدولة إن كنت في الخارج، مثل +44 لبريطانيا |
| [[Address line 1]] | رقم البيت والشارع | الرقم **أولًا**: [[12 King Street]] |
| [[Town / City]] | المدينة | |
| [[Postcode]] | الرمز البريدي | حروف وأرقام: [[LS1 4AB]] |
| [[Country]] | الدولة | [[Egypt]] |
| [[Card number]] | رقم البطاقة | ١٦ رقمًا في الغالب |
| [[Expiry date]] | تاريخ انتهاء البطاقة | الشهر/السنة: [[09/28]] |

[[*]] بجانب الخانة تعني [[required]]: لا بد أن تملأها.

~~~en ما تقوله إذا ملأها شخص معك
What's your postcode? || ما رمزك البريدي؟
My address is 12 King Street, Leeds. || عنواني ١٢ شارع كينغ، ليدز.
Please send it to my work address. || أرسله إلى عنوان عملي من فضلك.
~~~

~~~fill Complete the form words. (أكمل كلمات الاستمارة)
First name: Omar. Last [name]: Saleh. || الاسم الأول: عمر. اسم العائلة: صالح.
Email [address]: omar@mail.com || البريد الإلكتروني: omar@mail.com
A: What's your [postcode]? B: It's LS2 7DT. || أ: ما رمزك البريدي؟ ب: LS2 7DT.
Phone [number]: 07700 900128 || رقم الهاتف: 07700 900128
~~~

## القاعدة ٣: online دون in أو on

| صواب | خطأ |
|---|---|
| [[I buy clothes online.]] | [[I buy clothes in online]] |
| [[It's an online shop.]] | |
| [[I find it on the internet.]] | [[in the internet]] |
| [[It's on their website.]] | [[in their website]] |

في [[online]] كلمة [[on]] جاهزة. ومع [[the internet]] و [[website]] حرف الجر [[on]]. وفي العربية نقول «**في** الموقع»، ولذلك يخطئ كثير من المتعلمين.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? I buy my books ___. || أشتري كتبي عبر الإنترنت.
- online *
- in online
- on online
> [[online]] فيها [[on]] أصلًا، فلا نضيف حرف جر.
? The new price is ___ their website. || السعر الجديد ___ موقعهم.
- on *
- in
- of
> مع [[website]] نقول [[on]].
? You can find cheap clothes ___ the internet. || يمكنك أن تجد ملابس رخيصة ___ الإنترنت.
- on *
- in
- at
> [[on the internet]]، لا [[in]].
~~~

## القاعدة ٤: buy from، و send to

| | القالب | مثال |
|---|---|---|
| تشتري | [[buy … from]] + الشخص أو المكان | [[I buy fruit from the market.]] |
| تبيع | [[sell … to]] + الشخص | [[He sells cars to companies.]] |
| ترسل | [[send … to]] + الشخص | [[Send the bill to me.]] |
| تُرجِع | [[return … to]] + الشخص أو المكان | [[I want to return it to the shop.]] |

ومع [[send]] يصح الترتيب الآخر الذي تعلمته مع [[give]]: [[Send me the bill]].

[[send back]] = [[return]] = يُرجِع: [[I want to send it back]]. والضمير في الوسط هنا أيضًا.

~~~fill Complete the sentences. (أكمل الجمل)
We buy our bread [from/at] the Green Bakery. || نشتري خبزنا من مخبز غرين.
She sells her old books [to] students. || تبيع كتبها القديمة للطلاب.
Please send the receipt [to] me. || أرسل الإيصال إليّ من فضلك.
The shoes are too small. I want to send them [back]. || الحذاء صغير عليّ. أريد أن أعيده إليهم.
~~~

## القاعدة ٥: رسالة إرجاع في ٥ أسطر

الترتيب: **التحية ورقم الطلب ← المشكلة ← ماذا تريد ← شكرًا ← اسمك**

~~~en Email: My order 45229
m: Hello, || مرحبًا،
m: My order number is 45229. It's a black camera. || رقم طلبي ٤٥٢٢٩. إنها كاميرا سوداء.
m: I'm sorry, but the camera is broken. || عذرًا، لكن الكاميرا مكسورة.
m: Could you send me a new one, please? || هل يمكنكم أن ترسلوا لي واحدة جديدة من فضلكم؟
m: Thank you. Omar Saleh || شكرًا. عمر صالح
~~~

رقم الطلب في البداية يوفّر رسالتين. والمشكلة في جملة واحدة، دون قصة.

| المشكلة | الجملة |
|---|---|
| مكسور | [[It's broken.]] |
| مقاس خاطئ | [[It's the wrong size.]] أو [[It's too small.]] |
| لون خاطئ | [[It's the wrong colour.]] |
| لم يصل | [[My order isn't here.]] |
| لا يعمل | [[It doesn't work.]] |

[[work]] هنا ليست «يعمل في وظيفة»، بل أن الجهاز يؤدي عمله: [[My phone doesn't work]] = هاتفي لا يعمل.

~~~order Put the words in order. (رتّب الكلمات)
My / order / number / is / 61207. || رقم طلبي ٦١٢٠٧.
It's / the / wrong / colour. || اللون خاطئ.
Could / you / send / me / a / new / one, / please? || هل يمكنكم أن ترسلوا لي واحدًا جديدًا من فضلكم؟
~~~

## القاعدة ٦: موقع أمين أم محتال؟

كلام يهمك في أي لغة:

- العنوان يبدأ بـ [[https]]، واسم الموقع مكتوب صحيحًا حرفًا حرفًا. موقع يشبه موقعًا مشهورًا لكن ينقصه حرف = محتال.
- سعر أقل من النصف في كل شيء؟ فكن حذرًا.
- بريد إلكتروني يقول لك [[Your order has a problem. Pay here]] وأنت لم تطلب شيئًا؟ احذفه.
- لا يوجد موقع محترم يطلب الرقم السري للبطاقة ([[PIN]]) في رسالة.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Never send your card ___ in an email. || لا ترسل أبدًا ___ بطاقتك في بريد إلكتروني.
- number *
- colour
- size
> رقم البطاقة ورقمها السري ([[PIN]]) لا يطلبهما أي موقع محترم في رسالة. تكتب رقم البطاقة في صفحة الدفع فقط.
? An email says "Pay here", but you have no order. What do you do? || رسالة تقول «ادفع هنا»، وليس عندك أي طلب. ماذا تفعل؟
- I don't pay. *
- I pay.
- I send my card number.
> رسالة تطلب الدفع وأنت لم تطلب شيئًا: لا تدفع ولا ترسل أي رقم، واحذفها.
~~~

## مقارنة بالعربية

- «أكّد الطلب» أو «اطلب» = [[place an order]] أو [[order]] وحدها: [[I want to order this]].
- «الموقع **متوقف**» = [[The website is down]].
- في بلاد عربية كثيرة يبدأ العنوان غالبًا بالمنطقة ثم الشارع. أما بالإنجليزية فيُكتب من الأصغر إلى الأكبر: الرقم، فالشارع، فالمدينة، فالرمز البريدي، فالدولة.
- «أعيدوا إليّ نقودي» = [[I'd like my money back, please]]. والكلمة الرسمية [[a refund]].

## النطق

- **[[website]]** /ˈwebsaɪt/ «وِبسايت»: الـ [[b]] خفيفة.
- **[[company]]** /ˈkʌmpəni/ «كَمپَني»: الـ [[o]] تُنطق «أَ»، و p بنفخة.
- **[[product]]** /ˈprɒdʌkt/ «پرودَكت»: الضغط على المقطع الأول.
- **[[return]]** /rɪˈtɜːn/ «رِتِهْن».
- **[[buy]]** /baɪ/ مثل [[by]] و [[bye]] تمامًا. الثلاث صوت واحد.
- **[[find]]** /faɪnd/ «فايند»، وتختلف عن [[fine]]: انطق الـ [[d]].

## قلها بصوتك

~~~speak
I usually buy clothes online. || عادةً أشتري الملابس عبر الإنترنت.
My order number is four five double two nine. || رقم طلبي ٤٥٢٢٩.
The camera is broken. || الكاميرا مكسورة.
Can I return this, please? || هل يمكنني إرجاع هذا من فضلك؟
Could you send me a new one? || هل يمكنك أن ترسل لي واحدًا جديدًا؟
~~~

## إملاء

~~~dictate
This website sells cheap books.
f: I can't find my order.
Please send it to my home address.
f: I want to return these shoes.
The company is in London.
~~~

## استمع وأجب

~~~hear
f: I like this website, but it doesn't sell children's clothes. || يعجبني هذا الموقع، لكنه لا يبيع ملابس الأطفال.
? What can't she buy there? || ما الذي لا تستطيع شراءه من هناك؟
- women's clothes || ملابس النساء
- children's clothes * || ملابس الأطفال

m: Delivery is three pounds, but it's free for orders from thirty pounds. || التوصيل بثلاثة جنيهات، لكنه مجاني للطلبات من ثلاثين جنيهًا فأكثر.
? Your order is £45. How much is the delivery? || طلبك بـ ٤٥ جنيهًا. كم ثمن التوصيل؟
- £0 *
- £3
- £30

f: What's the problem with your order? || ما مشكلة طلبك؟
? Choose the answer. || اختر الرد.
- It's the wrong colour. * || اللون خاطئ.
- It's three pounds. || بثلاثة جنيهات.
- I buy online. || أشتري عبر الإنترنت.
~~~

## من الحياة الحقيقية

~~~yt fUGRyWAyAPA Do you shop online often? Real Easy English (BBC Learning English)
- **قبل التشغيل:** قل ماذا تشتري عبر الإنترنت، وكم مرة.
- **أثناء المشاهدة:** اكتب سببًا واحدًا لصالح الشراء عبر الإنترنت وسببًا ضده.
- **بعد المشاهدة:** قل رأيك أنت في ٣ جمل فيها مقارنة: [[Online is … than …]].
~~~`,
          deep: {
            why: R`وضعها CEFR صراحة في A1: «يُكمل عملية شراء بسيطة جدًا عبر الإنترنت أو طلبًا بالبيانات الأساسية: الاسم، والبريد الإلكتروني، والهاتف». وملء الاستمارات يأتي في الامتحان أيضًا. والأزرار نفسها في كل موقع في العالم، فتتعلمها مرة واحدة.`,
            how: R`في الاستمارة: اقرأ اسم الخانة، واسأل نفسك «ما نوعها؟ اسم أم رقم أم عنوان؟» قبل أن تكتب. وفي الرسالة: رقم الطلب، وجملة للمشكلة، وطلب بـ [[Could you]].`,
            when: R`[[return]] عندما تُرجِع شيئًا سليمًا أو خاطئًا. [[refund]] عندما تريد النقود. [[exchange]] عندما تريد التبديل. والثلاث مكتوبة في صفحة [[Returns]] في أي موقع.`,
            mistakes: R`- [[I buy from online]]: [[I buy online]].
- [[in the website]]: [[on the website]].
- [[The camera is broke]]: [[The camera is broken]].
- [[I want return it]]: [[I want to return it]].
- [[Street King 12]]: [[12 King Street]].
- [[Send to me it]]: [[Send it to me]].
- [[My phone doesn't works]]: [[doesn't work]].
- أن تكتب كل شيء بحروف كبيرة [[SEND MY MONEY]]: تُقرأ كأنها صراخ.`
          },
          try: R`افتح أي موقع تسوّق واجعل لغته الإنجليزية. أضف شيئًا إلى السلة، وتقدّم حتى صفحة الدفع **دون أن تدفع**. واكتب كل زر ضغطته ومعناه.`,
          practice: [
            { lvl: 'سريع', t: R`**Which button do you click? (أي زر تضغط؟)** (١) تريد شراء قميص، وستكمل التسوّق (٢) انتهيت وتريد الدفع (٣) أول مرة على الموقع وتريد حسابًا (٤) تبحث عن كاميرا (٥) تريد قطعتين لا قطعة واحدة`,
              done: R`٥ أزرار بأسمائها`,
              sol: R`| تريد | الزر |
|---|---|
| (١) | [[Add to basket]] |
| (٢) | [[Checkout]] |
| (٣) | [[Sign up]] |
| (٤) | [[Search]] |
| (٥) | [[Quantity: 2]] |

**لماذا (٣):** [[Sign up]] لحساب جديد، أما [[Sign in]] فلمن عنده حساب.` },
            { lvl: 'سريع', t: R`**Fill in the form. (املأ الاستمارة)** من هذا الكلام: [[My name is Dina Farouk. I live at 8 Park Street in Leeds, LS2 7DT. My email is dina at mail dot com, and my phone number is 07700 900415.]] الخانات: [[First name, Last name, Address line 1, Town, Postcode, Email, Phone]]`,
              done: R`٧ خانات، وكل معلومة في مكانها`,
              sol: R`| الخانة | الإجابة |
|---|---|
| [[First name]] | Dina |
| [[Last name]] | Farouk |
| [[Address line 1]] | 8 Park Street |
| [[Town]] | Leeds |
| [[Postcode]] | LS2 7DT |
| [[Email]] | dina@mail.com |
| [[Phone]] | 07700 900415 |

**الخطأ الشائع:** [[Park Street 8]]. الرقم قبل الشارع. و [[at]] = @، و [[dot]] = نقطة.` },
            { lvl: 'تطبيق', t: R`**Complete with from, to or on. (أكمل بـ from أو to أو on)** (١) [[I buy bread … the bakery.]] (٢) [[Send the money … my account.]] (حسابي هو الذي يستلم النقود) (٣) [[The price is … the website.]] (٤) [[He sells old phones … his friends.]] (٥) [[I find everything … the internet.]]`,
              done: R`الخمسة صحيحة`,
              sol: R`~~~en
I buy bread from the bakery. || (١) أشتري الخبز من المخبز.
Send the money to my account. || (٢) أرسل النقود إلى حسابي.
The price is on the website. || (٣) السعر على الموقع.
He sells old phones to his friends. || (٤) يبيع هواتف قديمة لأصدقائه.
I find everything on the internet. || (٥) أجد كل شيء على الإنترنت.
~~~

**لماذا:** [[buy … from]]، و [[send … to]]، و [[sell … to]]، ومع [[website]] و [[the internet]] حرف الجر [[on]].` },
            { lvl: 'تطبيق', t: R`**Read the order confirmation and answer the questions. (اقرأ تأكيد الطلب وأجب عن الأسئلة)**`,
              done: R`٤ إجابات صحيحة`,
              sol: R`~~~read Thank you for your order!
Order number: 70318 || رقم الطلب: ٧٠٣١٨
1 black sweater, size M: £28.00 || كنزة سوداء واحدة، مقاس متوسط: ٢٨ جنيهًا
2 T-shirts, white, size M: £16.00 || قميصان أبيضان قصيرا الأكمام، مقاس متوسط: ١٦ جنيهًا
Delivery: £3.00. Total: £47.00 || التوصيل: ٣ جنيهات. المجموع: ٤٧ جنيهًا
Your order arrives on Wednesday, 14 October. || يصل طلبك يوم الأربعاء ١٤ أكتوبر.
Problem with your order? You can return it for free within 30 days. || مشكلة في طلبك؟ يمكنك إرجاعه مجانًا خلال ٣٠ يومًا.
? How much is one T-shirt? || بكم القميص الواحد؟
- £8 *
- £16
- £28
? The sweater is free. || الكنزة مجانية.
- True
- False *
? Today is 20 October. Can you return the sweater? || اليوم ٢٠ أكتوبر. هل يمكنك إرجاع الكنزة؟
- Yes, you can. * || نعم.
- No, you can't. || لا.
? What is free? || ما المجاني؟
- the delivery || التوصيل
- returning things * || الإرجاع
~~~

**لماذا:** (١) ١٦ ÷ ٢ = ٨. (٣) الطلب وصل في ١٤ أكتوبر، و ٢٠ أكتوبر ما زال داخل الـ ٣٠ يومًا. (٤) التوصيل بـ ٣ جنيهات، أما الإرجاع فـ [[for free]].` },
            { lvl: 'تحدي', t: R`**Write two emails. (اكتب رسالتين)** (١) اكتب رسالة إلى شركة (نحو ٣٠ كلمة): الحذاء الذي وصل مقاسه خاطئ، وتريد مقاسًا آخر. (٢) اكتب رد الشركة بأدب، وفيه موعد.`,
              done: R`رقم الطلب، والمشكلة، وطلب بـ [[Could you]]، والرد فيه اعتذار وموعد`,
              sol: R`**نموذج:**

~~~en رسالتك (٢٧ كلمة)
f: Hello, || مرحبًا،
f: My order number is 61840. The shoes are beautiful, but they are too small. || رقم طلبي ٦١٨٤٠. الحذاء جميل، لكنه صغير عليّ.
f: Could you send me a size six, please? || هل يمكنكم أن ترسلوا لي مقاس ستة من فضلكم؟
f: Thank you. Anna Hill || شكرًا. آنا هيل
~~~

~~~en رد الشركة
m: Dear Ms Hill, || عزيزتي السيدة هيل،
m: We are very sorry. A size six is on its way to you. || نحن آسفون جدًا. مقاس ستة في الطريق إليكِ.
m: It arrives on Friday. Please send the small ones back. It's free. || يصل يوم الجمعة. أرسلي الحذاء الصغير إلينا من فضلكِ. هذا مجاني.
m: Thank you. City Shoes || شكرًا. سيتي شوز
~~~

| قيّم نفسك | ✓ |
|---|---|
| رقم الطلب في أول جملة | |
| [[the shoes are]] جمع، و [[they]] | |
| [[too small]] لا [[very small]] | |
| طلب بـ [[Could you]] + [[please]] | |

هذا شكل LanguageCert Writing Part 2 نفسه (من ٢٠ إلى ٣٠ كلمة). وإذا تجاوزت ٣٥ كلمة، فاحذف ما لا يلزم.` },
          ],
          ref: [
            { t: "CEFR Companion volume: Goal-oriented online transactions and collaboration، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
            { t: "Functions and Notions A1 (Breakthrough): Shopping، و Free time: internet", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf" },
          ]
        },
        {
          cmd: "Real talk: Let me think",
          title: "محادثة حقيقية: كيف تكسب وقتًا للتفكير",
          pre: ["ena1/Can I try it on?", "ena1/This one is cheaper", "ena1/The best shop in town"],
          desc: R`محادثة طويلة في متجر ملابس: عمر يبحث عن هدية العيد لزوجته، والبائعة تسأله أسئلة سهلة لا يعرف جوابها. ثم يأتيه الجواب من شخص يقف خلفه.

ومهارة الدرس: ماذا تقول حين تحتاج ثانيتين لتفكر. الصمت يُقلق السامع، وعبارة مثل [[Let me think…]] تقول له: «الجواب قادم».`,
          teach: R`## الموقف

عمر في متجر ملابس. يعرف كلمة [[sweater]] وكلمة [[size]]، لكنه لا يعرف مقاس زوجته ولا لونها المفضل! كل سؤال يحتاج إلى تفكير. بعد هذا الدرس تستطيع أن تفكّر **بالإنجليزية وبصوت مسموع**، بدل أن تصمت أو تعود إلى العربية.

## استمع (١): سؤال صعب جدًا: ما مقاسها؟

استمع دون الترجمة، وعُدّ: كم مرة احتاج عمر إلى وقت ليفكر؟

~~~en Assistant=f Omar=m Dina=f
Assistant: Hello! Can I help you? || مرحبًا! هل يمكنني مساعدتك؟
Omar: Yes, please. I need a present for my wife. It's for Eid. || نعم من فضلك. أحتاج إلى هدية لزوجتي. إنها للعيد.
Assistant: How nice! What does she like? || ما أجمل ذلك! ماذا تحب؟
Omar: That's a good question. Let me think… She likes clothes. || هذا سؤال جيد. دعيني أفكر… إنها تحب الملابس.
Assistant: OK. These sweaters are very popular. What size is she? || حسنًا. هذه الكنزات مطلوبة جدًا. ما مقاسها؟
Omar: Er… I'm not sure. Let me see… She's a medium, I think. || إمم… لست متأكدًا. لنرَ… مقاسها متوسط، على ما أظن.
Assistant: And which colour? The green one or the blue one? || وأي لون؟ الخضراء أم الزرقاء؟
Omar: Well… the green one is cheaper, but the blue one is nicer. || حسنًا… الخضراء أرخص، لكن الزرقاء أجمل.
Assistant: What's her favourite colour? || ما لونها المفضل؟
Omar: Er… I don't know! I'm a bad husband! || إمم… لا أعرف! أنا زوج سيئ!
Assistant: No, you aren't! Take your time. || لا، لستَ كذلك! خذ وقتك.
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? Omar says: "Let me think…" What does he mean? || ماذا يقصد عمر بهذه العبارة؟
- I don't want to answer.
- Please help me.
- Wait a moment. My answer is coming. *
> قالها، ثم أجاب فعلًا: [[She likes clothes.]]
? The assistant says: "Take your time." What does she mean? || ماذا تقصد البائعة؟
- It's late.
- It's OK. You can think. *
- The shop is closed.
> [[Take your time]] تعني: لا داعي للعجلة. عبارة لطيفة جدًا، تحفظها كما هي.
~~~

## استمع (٢): صوت من الخلف

~~~en Assistant=f Omar=m Dina=f
Dina: The blue one is better! || الزرقاء أفضل!
Omar: Dina! Why are you here? || دينا! لماذا أنتِ هنا؟
Dina: I need an Eid present for you! || أحتاج إلى هدية عيد لك!
Omar: For me? That's very kind! What is it? || لي أنا؟ هذا لطف منك! ما هي؟
Dina: Er… let me think. Do you like green sweaters? || إمم… دعني أفكر. هل تحب الكنزات الخضراء؟
Omar: I love them! || أحبها كثيرًا!
Dina: Great! The green one is for you, and the blue one is for me. || رائع! الخضراء لك، والزرقاء لي.
Omar: Perfect! How much are they? || ممتاز! بكم هما؟
Assistant: The green one is forty pounds, and the blue one is fifty-five. || الخضراء بأربعين جنيهًا، والزرقاء بخمسة وخمسين.
Omar: Fifty-five? Hmm… let me think about it. || خمسة وخمسون؟ همم… دعيني أفكر في الأمر.
Dina: Omar! || عمر!
Omar: OK, OK! Here's my card. Happy Eid, Dina! || حسنًا، حسنًا! تفضّلي بطاقتي. عيد سعيد يا دينا!
~~~

لاحظ كلمتين غيّرتا المعنى كله، [[about it]]: [[Let me think]] تعني «ثانية واحدة»، و [[Let me think about it]] في متجر تعني غالبًا «لن أشتري الآن». لهذا صاحت دينا!

## هل فهمت القصة؟

~~~hear Assistant=f Omar=m Dina=f
Dina: I need an Eid present for you! || أحتاج إلى هدية عيد لك!
? Why are Omar and Dina in the same shop? || لماذا عمر ودينا في المتجر نفسه؟
- They both need a present. * || كلاهما يحتاج إلى هدية.
- They work there. || إنهما يعملان هناك.
- Dina wants her money back. || دينا تريد استرداد نقودها.

Omar: Er… I'm not sure. Let me see… She's a medium, I think. || إمم… لست متأكدًا. لنرَ… مقاسها متوسط، على ما أظن.
? What size is Dina? || ما مقاس دينا؟
- small || صغير
- medium * || متوسط
- large || كبير

Omar: Well… the green one is cheaper, but the blue one is nicer. || حسنًا… الخضراء أرخص، لكن الزرقاء أجمل.
? What does Omar say about the green sweater? || ماذا يقول عمر عن الكنزة الخضراء؟
- It's nicer. || إنها أجمل.
- It's too big. || إنها كبيرة أكثر من اللازم.
- It's cheaper. * || إنها أرخص.

Assistant: The green one is forty pounds, and the blue one is fifty-five. || الخضراء بأربعين جنيهًا، والزرقاء بخمسة وخمسين.
? How much is Dina's sweater? || بكم كنزة دينا؟
- £40
- £55 *
- £95
~~~

**السؤال الأخير يحتاج إلى خطوتين:** في الجملة سعران. تذكّر أولًا ما قالته دينا: [[the blue one is for me]]. إذن المطلوب هو سعر الزرقاء: £55. أسئلة الاستماع كثيرًا ما تضع أمامك رقمين، وواحد منهما فقط هو الجواب.

## المهارة: فكّر بصوت مسموع

عندما تصمت ثلاث ثوانٍ، لا يعرف الآخر: هل تفكر؟ أم لم تفهم؟ فيعيد السؤال أو يغيّره، وتضيع. الحل: **املأ الفراغ بعبارة قصيرة محفوظة**، وفكّر وأنت تقولها.

| العبارة | كم تكسب؟ | متى |
|---|---|---|
| [[Er…]] | لحظة | في أي مكان. مرة واحدة، لا خمس مرات |
| [[Well…]] | لحظة | قبل جواب فيه رأي أو «نعم ولا» |
| [[Let me see… / Let me think…]] | ثانيتان أو ثلاث | رقم، أو تاريخ، أو اختيار |
| [[That's a good question.]] | ثلاث ثوانٍ، وفيها مجاملة | سؤال لم تتوقعه، ولا تكررها |
| [[I'm not sure. … , I think.]] | تعطي جوابًا دون وعد | لست متأكدًا من المعلومة |

**من الرسمي إلى الودود:**

| مع من | قل |
|---|---|
| امتحان أو مقابلة | [[That's a good question. Let me think for a moment.]] |
| بائع أو زميل | [[Let me think… / Let me see…]] |
| صديق | [[Er… / Hmm… blue, I think.]] |

والوصفة: **عبارة + توقف قصير + جواب بسيط**. لا تبحث عن الجواب المثالي، قل ما تعرفه.

وإذا كان **الآخر** هو الذي يفكر، فأعطه الوقت: [[Take your time.]]

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? "How many people are there in your family?" You need a moment. "___" || تحتاج لحظة لتعدّ أفراد عائلتك.
- Let me see… nine! *
- Wait, wait, wait!
- No, thank you.
> [[Let me see…]] مناسبة للعدّ والأرقام. و [[Wait!]] أمر، وتبدو حادة.
? You're in a shop. The jacket is too expensive. You want to go. "___" || السترة غالية وتريد أن تخرج بأدب.
- Let me think… it's Monday.
- Take your time.
- Thank you. Let me think about it. *
> [[Let me think about it]] خروج مهذب من المتجر دون شراء.
? "What's the best shop in your town?" "___" || سؤال رأي، والاختيار صعب.
- Yes, it is.
- Well… I like the bakery in King Street. *
- I'm a medium.
> [[Well…]] تعلن أن الجواب رأي يحتاج إلى تفكير، ثم يأتي الجواب.
~~~

## كلمات جديدة

~~~words التفكير
er | إمم… (صوت التفكير) | Er… it's the third door, I think. | إمم… إنه الباب الثالث، على ما أظن.
let me see | لنرَ، دعني أرى | Let me see… it's twenty pounds. | لنرَ… إنه بعشرين جنيهًا.
let me think | دعني أفكر | Let me think… Yes, Tuesday is OK. | دعني أفكر… نعم، الثلاثاء مناسب.
take your time | خذ وقتك | Take your time. The shop is open until nine. | خذ وقتك. المتجر مفتوح حتى التاسعة.
~~~

## النغمة

- **[[Er…]]** في بريطانيا /ɜː/: صوت طويل من وسط الفم، **بلا راء**. ليس «إرررر». هو الصوت نفسه في [[shirt]] و [[first]].
- **[[Let me think…]]** لا تُنزل صوتك في آخرها. اتركه معلّقًا في المنتصف →، فيفهم السامع أن الكلام لم ينتهِ.
- **[[Well…]]** مدّ اللام قليلًا وتوقف. أما [[well]] السريعة فمعناها «جيدًا».
- [[Let me]] متصلة: /ˈlemi/ «لِمّي».

## مقارنة بالعربية، والأخطاء الشائعة

- **«يعني…»:** نملأ بها الفراغ في العربية. لا تترجمها إلى [[I mean]] في كل جملة، فمعناها «أقصد»، وتأتي لتصحيح كلامك. ضع [[Well…]] أو [[Er…]].
- **الكلمات العربية تنزلق:** في التفكير يخرج منك «آآ» أو «طيب». السامع لن يفهم. تدرّب حتى يصبح [[er]] هو الصوت التلقائي.
- **«دقيقة، دقيقة!»:** [[Minute, minute!]] ليست إنجليزية. قل [[Just a moment, please.]]
- **[[I think]] في آخر الجملة:** مثل «على ما أظن»، وتأتي بعد فاصلة: [[She's a medium, I think.]]
- **لا تعتذر عن التفكير:** [[Sorry, sorry, my English is bad]] تأخذ وقتًا أطول من [[Let me think]]، وتغيّر الموضوع إلى لغتك.

~~~fill Complete the sentences. (أكمل الجمل)
A: How old is this table? B: Let me [see/think]… about fifty years old. || أ: كم عمر هذه الطاولة؟ ب: لنرَ… نحو خمسين عامًا.
A: What time does the market open? B: At eight, I [think]. || أ: متى يفتح السوق؟ ب: في الثامنة، على ما أظن.
A: I'm sorry, I need a minute. B: No problem. Take your [time]. || أ: آسف، أحتاج إلى دقيقة. ب: لا مشكلة. خذ وقتك.
~~~

~~~order Put the words in order. (رتّب الكلمات)
That's / a / good / question || هذا سؤال جيد
Let / me / think / about / it || دعني أفكر في الأمر
~~~

## اقرأ: رسالة دينا إلى أختها

~~~read Dina's message to her sister
Hi Mona! Happy Eid! How are you all? || مرحبًا يا منى! عيد سعيد! كيف حالكم جميعًا؟
Omar never knows my size, but this year his present is perfect: a blue sweater! || عمر لا يعرف مقاسي أبدًا، لكن هديته هذا العام مثالية: كنزة زرقاء!
It's from the new shop next to the bakery. || إنها من المتجر الجديد بجانب المخبز.
It isn't the cheapest shop in town, but the clothes are beautiful. || ليس أرخص متجر في المدينة، لكن الملابس جميلة.
He's got a new sweater too. It's green, and it's bigger than my sweater, of course. || وعنده كنزة جديدة أيضًا. إنها خضراء، وأكبر من كنزتي طبعًا.
Now the children want new sweaters. What colours do they like? Er… that's a good question! || والآن يريد الأطفال كنزات جديدة. ما الألوان التي يحبونها؟ إمم… هذا سؤال جيد!
Love, Dina || مع حبي، دينا
? What's different this year? || ما المختلف هذا العام؟
- Omar's present is the right size. * || هدية عمر بالمقاس الصحيح.
- Dina hasn't got a present. || ليس عند دينا هدية.
- The shop is closed for Eid. || المتجر مغلق في العيد.
? What does Dina say about the shop? || ماذا تقول دينا عن المتجر؟
- It's the cheapest shop in town. || إنه أرخص متجر في المدينة.
- The clothes are too small. || الملابس صغيرة أكثر من اللازم.
- It isn't cheap, but it's good. * || ليس رخيصًا، لكنه جيد.
? What doesn't Dina know? || ما الذي لا تعرفه دينا؟
- Omar's size || مقاس عمر
- the children's favourite colours * || ألوان الأطفال المفضلة
- the price of the green sweater || سعر الكنزة الخضراء
~~~

## قلها بصوتك: خذ دور عمر

في أول مرة اقرأ الجمل. وفي الثانية توقف ثانية كاملة بعد كل [[…]]، وصوتك معلّق. ثم **أجب عن الأسئلة من حياتك**: ماذا تحب أمك؟ ما مقاس أخيك؟ ما أفضل متجر عندكم؟

~~~speak
m: That's a good question. Let me think… She likes clothes. || هذا سؤال جيد. دعيني أفكر… إنها تحب الملابس.
m: Er… I'm not sure. Let me see… She's a medium, I think. || إمم… لست متأكدًا. لنرَ… مقاسها متوسط، على ما أظن.
m: Well… the green one is cheaper, but the blue one is nicer. || حسنًا… الخضراء أرخص، لكن الزرقاء أجمل.
m: Fifty-five? Hmm… let me think about it. || خمسة وخمسون؟ همم… دعيني أفكر في الأمر.
~~~

## إملاء

~~~dictate
f: OK. These sweaters are very popular. What size is she?
m: Yes, please. I need a present for my wife. It's for Eid.
f: And which colour? The green one or the blue one?
f: Great! The green one is for you, and the blue one is for me.
f: No, you aren't! Take your time.
~~~

## من الشارع: كلام حقيقي

~~~yt b7WcAmzNZ88 Everyday CONVERSATIONS and VOCABULARY for Shopping (Easy English 227)
- **تنبيه صادق:** هذه الحلقة من السلسلة العادية، والكلام فيها **أسرع من مستواك**. لا تحاول أن تفهم كل كلمة.
- **قبل التشغيل:** اكتب ٦ كلمات تتوقعها في فيديو عن التسوق، مثل [[size]] و [[price]].
- **أثناء المشاهدة:** ضع علامة أمام كل كلمة سمعتها. وانتبه إلى أصوات التفكير: [[er]] و [[well]].
- **بعد المشاهدة:** أعد أول دقيقتين مع الترجمة المكتوبة، واكتب جملتين مفيدتين تستخدمهما في متجر.
~~~`,
          deep: {
            why: R`وصف الطلاقة في CEFR عند A1 صريح: «مع توقفات كثيرة للبحث عن العبارات». إذن التوقف **طبيعي** ولا أحد يحاسبك عليه. الفرق بين طالبين في المستوى نفسه أن أحدهما يملأ التوقف بالإنجليزية، فيبقى الحوار حيًا. ومعيار الطلاقة أحد معايير LanguageCert في امتحان المحادثة.`,
            how: R`اختر عبارتين فقط واجعلهما عادة: [[Let me think…]] للأسئلة، و [[Well…]] للآراء. كل يوم اسأل نفسك ٣ أسئلة بصوت عالٍ، وابدأ كل جواب بواحدة منهما.`,
            when: R`في المتجر، والامتحان، والهاتف. ولا تستخدمها حين يكون الجواب بديهيًا: [[What's your name? Let me think…]] تبدو مزحة! وإذا لم تفهم السؤال أصلًا فلا تقل [[Let me think]]، بل [[Sorry, can you say that again, please?]]`,
            mistakes: R`- الصمت الطويل: السامع يظن أنك لم تفهم.
- [[Let me to think]]: بعد [[let me]] يأتي الفعل دون [[to]].
- [[That's a good question]] بعد كل سؤال: مرة واحدة تكفي.
- [[Let me think about it]] وأنت تريد ثانيتين فقط: قد يظن البائع أنك ستغادر.
- [[Er]] براء عربية قوية: الصوت البريطاني بلا راء.`
          },
          try: R`شغّل مؤقتًا على ٥ ثوانٍ. اطرح على نفسك: [[What's your favourite food? What do you need from the shop? Which is better, a big shop or a small shop?]] وابدأ كل جواب قبل أن ينتهي المؤقت بـ [[Well…]] أو [[Let me think…]].`,
          practice: [
            { lvl: 'سريع', t: R`**Match. (صِل العبارة بمعناها)** (١) [[Let me think…]] (٢) [[Let me think about it.]] (٣) [[Take your time.]] (٤) [[I'm not sure.]] المعاني: (أ) لا تستعجل (ب) قد أكون مخطئًا (ج) الجواب بعد لحظة (د) لا أشتري الآن، شكرًا`,
              done: R`٤ أزواج، والفرق بين (١) و (٢) واضح لك`,
              sol: R`**الإجابات:** ١ ج، ٢ د، ٣ أ، ٤ ب.

**الفرق بين ١ و ٢:** كلمتا [[about it]]. بدونهما أنت تفكر **الآن** وستجيب. معهما القرار **لاحقًا**، وهذه في المتجر طريقة مهذبة للخروج.` },
            { lvl: 'سريع', t: R`**Choose the correct answer. (اختر)** (١) [[Which day is your exam?]] تحتاج أن تتذكر: [[Let me see… / Take your time.]] (٢) [[Is this shop better than that shop?]] رأي: [[Well… / Good night.]] (٣) زميلك يبحث عن كلمة بالإنجليزية: [[Hurry! / Take your time.]] (٤) السعر أعلى مما تريد: [[Let me think about it. / Er, medium.]]`,
              done: R`٤ إجابات صحيحة`,
              sol: R`**الإجابات:** (١) [[Let me see…]] تبحث عن معلومة. (٢) [[Well…]] قبل الرأي. (٣) [[Take your time.]] تقولها **أنت** لمن يفكر. (٤) [[Let me think about it.]] خروج مهذب.` },
            { lvl: 'تطبيق', t: R`**Complete the conversation. (أكمل المحادثة)** اختر من الصندوق: [[Well / I think / Let me see / good question / about it]]. [[A: What size is your son? B: ___… he's a small, ___. A: Which hat is better for him? B: That's a ___. ___… the red one is nicer. A: It's thirty pounds. B: Hmm. Let me think ___.]]`,
              done: R`كل عبارة مرة واحدة`,
              sol: R`~~~en Man=m Woman=f
Woman: What size is your son? || ما مقاس ابنك؟
Man: Let me see… he's a small, I think. || لنرَ… مقاسه صغير، على ما أظن.
Woman: Which hat is better for him? || أي قبعة أنسب له؟
Man: That's a good question. Well… the red one is nicer. || هذا سؤال جيد. حسنًا… الحمراء أجمل.
Woman: It's thirty pounds. || إنها بثلاثين جنيهًا.
Man: Hmm. Let me think about it. || همم. دعيني أفكر في الأمر.
~~~

**لماذا بهذا الترتيب؟** [[Let me see]] للمعلومة (المقاس)، و [[I think]] في آخر الجملة، و [[Well]] قبل الرأي مباشرة، و [[about it]] بعد السعر.

**يصح أيضًا** تبديل [[Let me see]] و [[Well]]، لكن الأولى أنسب للمعلومة، والثانية أنسب للرأي.` },
            { lvl: 'تطبيق', t: R`**Correct the mistakes. (صحّح الأخطاء)** (١) [[Let me to see…]] (٢) [[I'm not sure. It's cheaper than, I think.]] (٣) [[Take you time.]] (٤) [[Minute, minute! I think.]]`,
              done: R`٤ جمل صحيحة`,
              sol: R`~~~en
Let me see… || (١) لنرَ… (لا to بعد let me)
I'm not sure. It's cheaper, I think. || (٢) لست متأكدًا. إنه أرخص، على ما أظن. (than تحتاج إلى شيء بعدها)
Take your time. || (٣) خذ وقتك. (your قبل الاسم)
Just a moment, please. Let me think. || (٤) لحظة من فضلك. دعني أفكر. (عبارتان كاملتان مكان الترجمة الحرفية)
~~~` },
            { lvl: 'تحدي', t: R`**Write a conversation. (اكتب محادثة)** أنت تشتري هدية لشخص تحبه. البائع يسأل ٤ أسئلة: لمن؟ ماذا يحب؟ أي مقاس أو لون؟ الغالي أم الرخيص؟ في كل جواب اكسب وقتًا بعبارة **مختلفة**، وفي مرة واحدة قارن بين شيئين.`,
              done: R`٤ عبارات تفكير مختلفة، ومقارنة واحدة بين شيئين، ونهاية واضحة: اشتريت أم لا`,
              sol: R`**نموذج:**

~~~en Assistant=m Lina=f
Assistant: Good morning! Who is the present for? || صباح الخير! لمن الهدية؟
Lina: It's for my father. || إنها لأبي.
Assistant: What does he like? || ماذا يحب؟
Lina: That's a good question. He likes books and coffee. || هذا سؤال جيد. إنه يحب الكتب والقهوة.
Assistant: We have some beautiful cups. Which colour does he like? || عندنا أكواب جميلة. أي لون يحب؟
Lina: Let me think… He likes blue, I think. || دعني أفكر… يحب الأزرق، على ما أظن.
Assistant: This cup is twelve pounds, and that one is twenty. || هذا الكوب باثني عشر جنيهًا، وذاك بعشرين.
Lina: Well… the small one is cheaper, but the big one is better for coffee. || حسنًا… الصغير أرخص، لكن الكبير أفضل للقهوة.
Assistant: Take your time. || خذي وقتك.
Lina: Er… the big one, please. Here you are. || إمم… الكبير من فضلك. تفضّل.
~~~

**قيّم نفسك من ٥:** (١) ٤ عبارات تفكير مختلفة. (٢) بعد كل عبارة جواب حقيقي. (٣) المقارنة صحيحة: [[cheaper]] لا [[more cheap]]. (٤) [[I think]] في مكانها. (٥) قرأت العبارات بصوت معلّق لا هابط.` },
          ],
          ref: [
            { t: "CEFR Companion Volume 2020: Fluency، التوقف طبيعي في A1 (ص ١٤٢)", url: "https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4" },
            { t: "Cambridge Dictionary: let me see / let's see", url: "https://dictionary.cambridge.org/dictionary/english/let-me-see-let-s-see" },
            { t: "Cambridge Grammar: Well (للتفكير قبل الجواب)", url: "https://dictionary.cambridge.org/grammar/british-grammar/well" },
            { t: "LanguageCert ESOL Speaking handbook: معايير تقييم المحادثة", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx" },
          ]
        },
        {
          cmd: "Exam: in the shop",
          title: "تدريب الامتحان: لعب الأدوار في متجر، والإعلانات",
          pre: ["ena1/How much is it?", "ena1/What are you wearing?", "ena1/Can I try it on?", "ena1/This one is cheaper", "ena1/The best shop in town", "ena1/Buying online"],
          desc: R`**LanguageCert Reading Part 3**: ٤ نصوص قصيرة عن موضوع واحد، و ٧ أسئلة «في أي نص هذه المعلومة؟». و **لعب الأدوار في متجر** (من مواقف Pearson Section 12). ومعهما مهارة حقيقية: أن تفهم إعلانًا أو عنوان خبر من الصورة ومن الكلمات التي تعرفها فقط.`,
          teach: R`## شكل كل جزء

| الجزء | ماذا تفعل | الدرجة |
|---|---|---|
| LanguageCert Reading Part 3 | ٤ نصوص قصيرة (لافتة، رسالة، بطاقة موعد…) موضوعها واحد ولكل منها غرض، و ٧ أسئلة تختار لكل سؤال النص A أو B أو C أو D | ٧ |
| Pearson Section 12 | بطاقة وموقف، والمتجر واحد من ٥ مواقف مذكورة في الدليل | من ٢٥ درجة للمحادثة كلها |

المصدر: دليل كل امتحان، في المراجع بالأسفل.

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? In Reading Part 3, there are four texts and ___ questions. || في الجزء الثالث من القراءة أربعة نصوص و… أسئلة.
- seven *
- four
- ten
> ٧ أسئلة على ٤ نصوص، فبعض النصوص إجابة لأكثر من سؤال.
? In the shop conversation, you are the ___. || في محادثة المتجر، من أنت؟
- customer *
- seller
- teacher
> بطاقة الدور تقول إن الممتحن يعمل في المتجر، فأنت الزبون.
~~~

## الجزء ١: ٤ نصوص و ٧ أسئلة

**لا تقرأ النصوص أولًا.** الترتيب الذي يوفّر الوقت:

1. انظر إلى النصوص الأربعة **ثانيتين لكل نص**: ما هذا؟ إعلان؟ رسالة؟ بطاقة؟
2. اقرأ السؤال، وضع خطًا تحت الكلمة المهمة.
3. اسأل نفسك: أين المكان الطبيعي لهذه المعلومة؟ السعر في الإعلان، والموعد في البطاقة.
4. اذهب إلى ذلك النص وتأكّد.

النصوص:

~~~en A (إعلان في واجهة متجر)
City Shoes: Big summer sale! || سيتي شوز: تخفيضات الصيف الكبيرة!
All boots half price this week. || كل الأحذية الطويلة بنصف السعر هذا الأسبوع.
Open every day from nine to eight. || نفتح كل يوم من التاسعة إلى الثامنة.
~~~

~~~en B (رسالة على الهاتف)
f: Hi Mum, I'm in the town centre. || أهلًا يا أمي، أنا في وسط البلدة.
f: The blue boots are too small. Do you like the brown ones? || الحذاء الأزرق صغير عليّ. هل يعجبكِ البني؟
f: They're only thirty pounds. See you at six. Anna || ثمنه ثلاثون جنيهًا فقط. أراكِ في السادسة. آنا
~~~

~~~en C (بطاقة تصليح)
Smith's Shoe Repairs || سميث لتصليح الأحذية
Name: Anna King. Brown boots. || الاسم: آنا كينغ. حذاء طويل بني.
Ready on Thursday after two o'clock. Please bring this card. || جاهز يوم الخميس بعد الساعة الثانية. أحضري هذه البطاقة معكِ من فضلكِ.
~~~

~~~en D (بريد إلكتروني من موقع)
m: Dear Ms King, thank you for your order. || عزيزتي السيدة كينغ، شكرًا على طلبك.
m: We are sorry, we don't have the white boots in your size. || نأسف، ليس عندنا الحذاء الأبيض بمقاسك.
m: Would you like another colour or your money back? || هل تريدين لونًا آخر أم استرداد نقودك؟
~~~

والأسئلة: أجب عنها، ثم اقرأ الدليل تحت كل سؤال.

~~~quiz Which text (A, B, C or D)? (أي نص؟)
? Which text is from a daughter? || أي نص من ابنة؟
- A
- B *
- C
- D
> الدليل: [[Hi Mum]].
? Which text asks you to bring something? || أي نص يطلب منك أن تُحضر شيئًا؟
- A
- B
- C *
- D
> الدليل: [[bring this card]].
? Which text tells you about low prices for everyone? || أي نص يخبرك بأسعار منخفضة للجميع؟
- A *
- B
- C
- D
> الدليل: [[half price]].
? Which text is about something you can't buy? || أي نص عن شيء لا تستطيع شراءه؟
- A
- B
- C
- D *
> الدليل: [[we don't have]].
? Which text tells you the opening times? || أي نص فيه مواعيد الفتح؟
- A *
- B
- C
- D
> الدليل: [[from nine to eight]].
? Which text offers you another colour? || أي نص يعرض عليك لونًا آخر؟
- A
- B
- C
- D *
> الدليل: [[another colour or your money]].
? Which text tells you when something is ready? || أي نص يخبرك متى يكون شيء جاهزًا؟
- A
- B
- C *
- D
> الدليل: [[Ready on Thursday]].
~~~

**الفخ:** [[boots]] موجودة في النصوص الأربعة، و [[brown]] في نصين. الكلمة المشتركة **ليست دليلًا**. والسؤال السادس يربك: في B ألوان وسؤال، لكنها تسأل «هل يعجبكِ البني؟»، أما D فهي التي تعرض **لونًا آخر** بدل الأول. فإذا وجدت نصين مرشحين، فاقرأهما قبل أن تختار.

تُكتب الإجابة حرفًا واحدًا، والنص الواحد قد يكون إجابة لأكثر من سؤال: ٧ أسئلة على ٤ نصوص.

## الجزء ٢: لعب الأدوار في متجر

| [[Role card]] | بالعربية |
|---|---|
| [[You are in a clothes shop. The examiner works there.]] | أنت في متجر ملابس. الممتحن يعمل فيه. |
| [[Say hello and say what you want.]] | سلّم وقل ماذا تريد. |
| [[Ask about the size and colour.]] | اسأل عن المقاس واللون. |
| [[Ask to try it on.]] | اطلب أن تقيسه. |
| [[Ask the price.]] | اسأل عن السعر. |
| [[Buy it and say thank you.]] | اشترِه واشكره. |

~~~en Candidate=m Examiner=f
Candidate: Hello. I'd like a shirt, please. || مرحبًا. أريد قميصًا من فضلكِ.
Examiner: Of course. What colour would you like? || بالطبع. أي لون تريد؟
Candidate: Do you have a white one in a large? || هل عندكم قميص أبيض بمقاس كبير؟
Examiner: Yes, we do. Here you are. || نعم. تفضّل.
Candidate: Can I try it on, please? || هل يمكنني قياسه من فضلكِ؟
Examiner: Yes, of course. Is it OK? || نعم، بالطبع. هل هو مناسب؟
Candidate: Yes, it's perfect. How much is it? || نعم، مناسب تمامًا. بكم هو؟
Examiner: It's twenty-five pounds. || بخمسة وعشرين جنيهًا.
Candidate: Great. Here you are. Thank you very much. || رائع. تفضّلي. شكرًا جزيلًا.
Examiner: Thank you. Goodbye! || شكرًا. مع السلامة!
~~~

**أن تطلب شيئًا وأن تعطي شيئًا** معيار مستقل في A1، ويقال بكلمتين:

| الموقف | تقول |
|---|---|
| تريد شيئًا | [[Can I have that one, please?]] |
| تعطي نقودًا أو بطاقة | [[Here you are.]] |
| يأخذون منك شيئًا | [[Thank you.]] |
| تُرجِع شيئًا لا تريده | [[No, thank you. Here it is.]] |

وإذا لم تعرف اسم الشيء: أشِر إليه وقل [[That one, please]] أو [[One of those, please]]. وهذه إجابة كاملة في الامتحان وفي الحياة.

~~~order Put the words in order. (رتّب الكلمات)
Do / you / have / a / white / one / in / a / large? || هل عندكم واحد أبيض بمقاس كبير؟
Can / I / have / that / one, / please? || هل يمكنني أخذ ذلك من فضلك؟
I'd / like / a / shirt, / please. || أريد قميصًا من فضلك.
~~~

## الجزء ٣: الإعلانات وعناوين الأخبار

يطلب منك CEFR في A1 أن تعرف **موضوع** الإعلان أو الخبر، بمساعدة الصورة، لا كل كلمة:

| المكتوب | ما تعرفه | إذن هو |
|---|---|---|
| [[New phone. Better camera. Same price.]] | [[phone, camera, price]] | إعلان هاتف |
| [[Hot summer: more ice cream, less coffee]] | [[hot, ice cream]] | خبر عن الحر والبيع |
| [[Three for two on all fruit]] | [[three, two, fruit]] | عرض: خذ ٣ وادفع ثمن ٢ |
| [[Biggest supermarket in town closes today]] | [[biggest, closes]] | خبر: أكبر سوبرماركت يُغلق |

**لغة الإعلانات ناقصة عن قصد:** دون [[is]] ودون [[the]]: [[New phone]] لا [[This is a new phone]]. هذا ليس خطأ، بل أسلوب. لكن لا تكتب هكذا في الامتحان.

كلمات ستراها في كل إعلان: [[new]]، [[free]]، [[only]]، [[best]]، [[sale]]، [[half price]]، [[today only]].

~~~en إعلان في الإذاعة
f: City Supermarket! The best fruit in town, and the lowest prices! || سيتي سوبرماركت! أفضل فاكهة في البلدة، وأقل الأسعار!
f: This week only: two kilos of apples for three pounds! || هذا الأسبوع فقط: كيلوغرامان من التفاح بثلاثة جنيهات!
f: Open until midnight. Come today! || نفتح حتى منتصف الليل. تعالوا اليوم!
~~~

~~~quiz Choose the correct answer. (اختر الإجابة الصحيحة)
? "Three for two on all fruit": you take three and pay for ___. || «ثلاثة باثنين على كل الفاكهة»: تأخذ ثلاثة وتدفع ثمن…
- two *
- three
- one
> [[Three for two]] = خذ ٣ وادفع ثمن ٢.
? "Half price": a £10 bag is now ___. || «نصف السعر»: حقيبة بـ ١٠ جنيهات أصبحت الآن بـ…
- £5 *
- £10
- £20
> [[half price]] = نصف السعر.
? In the radio advert, apples are three pounds for ___. || في إعلان الإذاعة، التفاح بثلاثة جنيهات لكل…
- two kilos *
- one kilo
- three kilos
> [[two kilos of apples for three pounds]].
~~~

## قلها بصوتك

~~~speak
Do you have a white one in a large? || هل عندكم واحد أبيض بمقاس كبير؟
Can I try it on, please? || هل يمكنني قياسه من فضلك؟
That one, please. || ذلك من فضلك.
It's perfect. How much is it? || مناسب تمامًا. بكم هو؟
Here you are. Thank you very much. || تفضّل. شكرًا جزيلًا.
~~~

## إملاء

~~~dictate
All shoes are half price today.
f: The shop closes at eight o'clock.
Please bring your receipt.
f: We don't have this in your size.
~~~

## استمع وأجب

~~~hear Woman=f Man=m
Woman: Can I return these trousers, please? They're too long. || هل يمكنني إرجاع هذا البنطال من فضلك؟ إنه طويل عليّ.
Man: Of course. Do you have the receipt? || بالطبع. هل معكِ الإيصال؟
? What does the man ask for? || ماذا يطلب الرجل؟
- money || نقودًا
- the receipt * || الإيصال
- another pair || بنطالًا آخر

Man: Would you like a bag? It's ten pence. || هل تريدين كيسًا؟ ثمنه عشرة بنسات.
Woman: No, thanks. I have one. || لا، شكرًا. معي واحد.
? The woman … || المرأة…
- buys a bag || تشتري كيسًا
- has a bag * || معها كيس
- doesn't have any money || ليس معها نقود

Woman: Excuse me, how much are these? || من فضلك، بكم هذه؟
Man: The big ones are five pounds, and the small ones are three. || الكبيرة بخمسة جنيهات، والصغيرة بثلاثة.
? She wants one big one and one small one. How much is that? || تريد واحدة كبيرة وواحدة صغيرة. بكم المجموع؟
- £5
- £8 *
- £10
~~~`,
          deep: {
            why: R`قراءة النصوص القصيرة في LanguageCert لها ٢٦ درجة، وهذا الجزء ٧ منها. ومشكلته ليست في الكلمات، بل في أن الكلمات نفسها موجودة في كل النصوص. من يبحث عن **الغرض** ينهيه بسرعة، ومن يبحث عن كلمة متكررة يضيع.`,
            how: R`لكل نص سؤالان في ذهنك: **من يكلّم مَن، وماذا يريد؟** A متجر يكلّم الجميع: تعالوا واشتروا. B ابنة تكلّم أمها: ما رأيكِ؟ C متجر يكلّم زبونة: تعالي وخذي حذاءك. D شركة تكلّم زبونة: نأسف. وهكذا تجيب الأسئلة عن نفسها.`,
            when: R`الطريقة نفسها مع أي بريد حقيقي: قبل أن تقرأ الرسالة، اسأل من أرسلها وماذا يريد. توفّر نصف وقت القراءة.`,
            mistakes: R`- أن تختار نصًا لأن فيه كلمة السؤال. ابحث عن المعنى.
- أن تظن أن لكل نص سؤالين بالضبط. لا توجد قاعدة كهذه.
- أن تترك سؤالًا دون إجابة. خمّن.
- في لعب الأدوار، أن تقول [[I want]] مكان [[I'd like]].
- أن تنسى تعليمة «اشترِه»: قل [[I'd like it, please]] أو [[Great, here you are]].
- أن تكتب مثل الإعلانات دون [[is]] و [[the]].`
          },
          try: R`صوّر ٣ إعلانات من أي موقع إنجليزي. ولكل منها قل في ١٠ ثوانٍ: عمّ هو، وماذا يريد مني أن أفعل. دون قاموس.`,
          practice: [
            { lvl: 'سريع', t: R`**Match the texts with the types. (صِل كل نص بنوعه)** النصوص: (١) [[Wet floor!]] (٢) [[Hi Tom, can you buy some milk?]] (٣) [[Your appointment: Monday 3 June, 10:15]] (٤) [[Everything £1!]]، والأنواع: (أ) إعلان متجر (ب) لافتة تحذير (ج) بطاقة موعد (د) رسالة إلى صديق أو قريب`,
              done: R`٤ أزواج صحيحة، ولكل منها غرضه`,
              sol: R`| النص | النوع | الغرض |
|---|---|---|
| (١) | (ب) لافتة تحذير | انتبه، الأرض مبتلّة |
| (٢) | (د) رسالة إلى صديق أو قريب | طلب |
| (٣) | (ج) بطاقة موعد | تذكّرك بيوم وساعة |
| (٤) | (أ) إعلان متجر | تعالَ واشترِ |

**الدليل كان في الشكل:** علامة [[!]] دون اسم = لافتة أو إعلان. [[Hi Tom]] = رسالة. يوم وساعة = موعد.` },
            { lvl: 'تطبيق', t: R`**Read the texts and answer the questions. (اقرأ النصوص وأجب عن الأسئلة)** نموذج مصغّر من LanguageCert Reading 3: ٣ نصوص و ٥ أسئلة.`,
              done: R`٤ من ٥ على الأقل`,
              sol: R`~~~read Three texts about books
A: Wilson's Bookshop. Buy two books, get one free! Today only. || A: مكتبة ويلسون. اشترِ كتابين وخذ الثالث مجانًا! اليوم فقط.
B: Dear Ben, your English book is at my house. I can bring it to class tomorrow. Mia || B: عزيزي بن، كتابك للإنجليزية في بيتي. أستطيع أن أحضره إلى الفصل غدًا. ميا
C: Park Street Library. You have 3 books. Please return them before 12 May. || C: مكتبة شارع بارك. عندك ٣ كتب. أرجِعها قبل ١٢ مايو من فضلك.
? Which text is from a friend? || أي نص من صديق؟
- A
- B *
- C
? Which text wants you to buy something? || أي نص يريد منك أن تشتري شيئًا؟
- A *
- B
- C
? Which text gives you a date to do something by? || أي نص يعطيك تاريخًا أخيرًا لتفعل شيئًا؟
- A
- B
- C *
? In which text can you get a book and not pay for it? || في أي نص يمكنك أن تأخذ كتابًا دون أن تدفع ثمنه؟
- A *
- B
- C
? Which text asks you to do something with three books? || أي نص يطلب منك أن تفعل شيئًا بثلاثة كتب؟
- A
- B
- C *
~~~

**الفخ في السؤال الأخير:** في A ثلاثة كتب أيضًا (اثنان + واحد)، لكنها لا تطلب منك أن تفعل بها شيئًا. أما C فهي التي تقول [[return them]].` },
            { lvl: 'تطبيق', t: R`**Match the instructions with the sentences. (صِل كل تعليمة بالجملة المناسبة)** التعليمات: (١) [[Ask for a smaller size.]] (٢) [[Say the jacket is too expensive.]] (٣) [[Ask which one is better.]] (٤) [[Say you want to pay by card.]] (٥) [[Ask for a receipt.]]، والجمل: (أ) [[Can I have a receipt, please?]] (ب) [[Which one is better?]] (ج) [[Could I have a smaller one, please?]] (د) [[Can I pay by card, please?]] (هـ) [[I like it, but it's too expensive for me.]]`,
              done: R`٥ أزواج صحيحة`,
              sol: R`**الإجابة:** (١) ج، (٢) هـ، (٣) ب، (٤) د، (٥) أ.

~~~en
Could I have a smaller one, please? || (١) هل يمكنني أخذ واحد أصغر من فضلك؟
I like it, but it's too expensive for me. || (٢) يعجبني، لكنه غالٍ عليّ أكثر من اللازم.
Which one is better? || (٣) أيّهما أفضل؟
Can I pay by card, please? || (٤) هل يمكنني الدفع بالبطاقة من فضلك؟
Can I have a receipt, please? || (٥) هل يمكنني الحصول على إيصال من فضلك؟
~~~

**لماذا:** في الامتحان لا تكرّر التعليمة كما هي ([[I ask for a receipt]])، بل تقول الجملة نفسها لمن أمامك، وبأدب ([[please]]).` },
            { lvl: 'تطبيق', t: R`**Match the texts with the topics. (صِل كل نص بموضوعه)** النصوص: (١) [[Cheaper, faster, better: the new train to London]] (٢) [[Children eat free on Sundays]] (٣) [[Cold winter is good for coat shops]] (٤) [[Your photos. Beautiful. On a cup!]]، والمواضيع: (أ) طباعة الصور على الأكواب (ب) قطار جديد إلى لندن (ج) خبر: الشتاء البارد زاد بيع المعاطف (د) مطعم: وجبات الأطفال مجانية يوم الأحد`,
              done: R`٤ أزواج صحيحة، ومع كل منها كلمتان على الأقل دلّتاك`,
              sol: R`| النص | الموضوع | الكلمات |
|---|---|---|
| (١) | (ب) قطار جديد إلى لندن | [[cheaper, new, train]] |
| (٢) | (د) مطعم: وجبات الأطفال مجانية يوم الأحد | [[children, eat, free]] |
| (٣) | (ج) خبر: الشتاء البارد زاد بيع المعاطف | [[winter, coat, shops]] |
| (٤) | (أ) طباعة الصور على الأكواب | [[photos, cup]] |

**لم يحتج أي منها إلى قاموس.** إذا توقفت عند كلمة، فاتركها وأكمل: الموضوع يظهر من كلمتين.` },
            { lvl: 'تحدي', t: R`**Do a role play. (أدِّ role play)** لعب أدوار كامل. البطاقة: [[You are in a shop. You want a present for your mother. The examiner works in the shop. Say hello and explain. Ask for help with a colour. Say one thing is too expensive. Choose another one and pay. Say thank you and goodbye.]] ١٥ ثانية للقراءة، ودقيقة ونصف للكلام مع التسجيل.`,
              done: R`التعليمات الخمس، و [[one]] مرة على الأقل، ومقارنة واحدة`,
              sol: R`**نموذج:**

~~~en You=f Examiner=m
You: Hello! I'd like a present for my mother, please. || مرحبًا! أريد هدية لأمي من فضلك.
Examiner: Of course. What does she like? || بالطبع. ماذا تحب؟
You: She loves bags. What colour goes with a black coat? || تحب الحقائب كثيرًا. أي لون يناسب معطفًا أسود؟
Examiner: This red one is very popular. || هذه الحمراء عليها إقبال كبير.
You: It's beautiful! How much is it? || إنها جميلة! بكم هي؟
Examiner: It's ninety pounds. || بتسعين جنيهًا.
You: Oh, that's too expensive. Is there a cheaper one? || آه، هذه غالية أكثر من اللازم. هل توجد واحدة أرخص؟
Examiner: Yes, this brown one is forty pounds. || نعم، هذه البنية بأربعين جنيهًا.
You: It's smaller, but I like it. I'd like this one, please. || إنها أصغر، لكنها تعجبني. أريد هذه من فضلك.
Examiner: Great. Cash or card? || رائع. نقدًا أم بالبطاقة؟
You: Card. Here you are. Thank you for your help. Goodbye! || بالبطاقة. تفضّل. شكرًا على مساعدتك. مع السلامة!
~~~

| قيّم نفسك | ٢ | ١ | ٠ |
|---|---|---|---|
| التعليمات | الخمس | ٣ أو ٤ | أقل |
| التفاعل | سألت وأجبت | أجبت فقط | سكتّ |
| المفردات | [[cheaper, too expensive, one]] | كلمات الوحدة الأولى فقط | |
| القواعد | خطأ أو خطآن | أخطاء كثيرة لكن الكلام مفهوم | غير مفهوم |
| النطق | واضح كله | يحتاج إلى إعادة | |

هذا تقييم لنفسك، وليس الجدول الرسمي.

**إذا قال الممتحن شيئًا لم تتوقعه** ([[What does she like?]]): أجب بكلمة من حياتك وأكمل. لا توجد هنا إجابة خاطئة، يوجد سكوت فقط.` },
          ],
          ref: [
            { t: "LanguageCert ESOL handbook: Preliminary A1، Reading 3", url: "https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf" },
            { t: "Pearson English International Certificate A1: Section 12، Role play", url: "https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf" },
            { t: "CEFR Companion volume: Watching TV, film and video، و Obtaining goods and services، مستوى A1", url: "https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7" },
          ]
        },
      ]
    },
]);
