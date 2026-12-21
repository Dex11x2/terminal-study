MORE("dea1", [
    {
      t: "المدرسة والبنك والشغل (Schule, Bank, Arbeit)",
      l: 2,
      pre: ["dea1/Ich würde gern ein Konto eröffnen", "dea1/Rufen Sie bitte an!", "dea1/Was hast du gestern gemacht?"],
      n: R`الوحدة دي عن الورق والمشاوير اللي بتقابلك كل أسبوع لما تعيش في ألمانيا. في المدرسة: تبلّغ إن ابنك عيّان، وتكتب ورقة الغياب ([[Entschuldigung]])، وتقرا جواب المدرسة وتملا الجزء اللي بيرجع. وفي مكتب الاستشارة: تعرّف بنفسك، وتحكي عن مدرسة ولادك في بلدك، وتجاوب أسئلة عنهم، وتسأل عن سكن أرخص ومساعدة في الإيجار. وفي البنك: تبلّغ بعنوانك الجديد كتابة، وتملا استمارة تحويل ([[Überweisung]])، وتطلب ورق معلومات. وفي الشغل: تفهم يافطات الأمان من لونها وشكلها، وتقرا قايمة العِدّة والخامات، وتملا checklist. والقواعد هنا: [[war]] و [[hatte]] في ورقة الغياب، و [[seit]] + Dativ، والتعليمات بالمصدر في الآخر ([[Schutzbrille tragen!]])، والكميات بعد الأرقام ([[drei Liter]] بس [[drei Flaschen]]). والوحدة بتنتهي بتدريب امتحان على المواضيع دي.`,
      goal: [R`تبلّغ المدرسة في التليفون إن ابنك عيّان، وتكتب ورقة غياب فيها مين وإمتى وليه، وتملا الجزء اللي بيرجع من جواب المدرسة`, R`تعرّف بنفسك في مكتب الاستشارة، وتحكي ببساطة عن مدرسة ابنك في بلدك، وتجاوب على أسئلة عنه`, R`تسأل عن سكن أرخص ومساعدة في الإيجار ([[Wohnberechtigungsschein]] و [[Wohngeld]])، وتعرف هتروح فين`, R`تكتب للبنك إن عنوانك اتغير، وتملا استمارة تحويل صح خانة خانة، وتطلب ورق معلومات من البنك أو التأمين`, R`تفهم يافطات الأمان في الشغل من لونها وشكلها، وتقرا قايمة العِدّة والخامات والكميات، وتملا checklist أو ورقة متابعة`, R`تحل Lesen Teil 1 و 3، و Hören Teil 3، و Schreiben Teil 2، و Sprechen Teil 3 على مواضيع المدرسة والبنك والشغل`],
      time: "حوالي ٧ ساعات",
      projects: [
        { lvl: 'صغير', t: R`ورقتين غياب لابنك`, what: R`ابنك (اسم متخيّل) في الصف التالت. اكتب ورقتين غياب للمدرّسة: (١) كان عيّان يومين (الاتنين والتلات) وعنده كحة وسخونية. (٢) بنتك كان عندها ميعاد عند دكتور السنان يوم الخميس الساعة ١٠، فراحت المدرسة الساعة ١٢. في كل ورقة: المكان والتاريخ، والتحية، ومين وفي أنهي فصل، وإمتى، وليه، وطلب إن الغياب يتعذر، والختام والإمضا.`,
          done: R`ورقتين، كل واحدة فيها الـ ٧ أجزاء بالترتيب، والتاريخ بالشكل الألماني، و [[war]] أو [[hatte]] صح، و [[sein Fehlen]] للولد و [[ihr Fehlen]] للبنت`,
          sol: R`**الورقة الأولى:**

~~~text Entschuldigung
Köln, 20.11.

Sehr geehrte Frau Becker,

mein Sohn Yusuf (Klasse 3a) war am Montag und am Dienstag krank.
Er hatte Husten und Fieber.
Bitte entschuldigen Sie sein Fehlen.

Mit freundlichen Grüßen
Mona Saleh
~~~

**الورقة التانية:**

~~~text Entschuldigung
Köln, 23.11.

Sehr geehrte Frau Becker,

meine Tochter Nour (Klasse 1b) hatte am Donnerstag um 10 Uhr einen Termin beim Zahnarzt.
Sie war erst um 12 Uhr in der Schule.
Bitte entschuldigen Sie ihr Fehlen.

Mit freundlichen Grüßen
Mona Saleh
~~~

~~~de
Mein Sohn war am Montag und am Dienstag krank. || ابني كان عيّان يوم الاتنين والتلات.
Er hatte Husten und Fieber. || كان عنده كحة وسخونية.
Meine Tochter hatte am Donnerstag einen Termin beim Zahnarzt. || بنتي كان عندها ميعاد عند دكتور السنان يوم الخميس.
Sie war erst um zwölf Uhr in der Schule. || مراحتش المدرسة غير الساعة ١٢.
~~~

**ليه كده:** الورقة بتحكي حاجة **خلصت**، فبنستخدم [[war]] (من [[sein]]) و [[hatte]] (من [[haben]]): دول الاتنين بيتقالوا كده في الماضي بدل الـ Perfekt. وبعد [[Sehr geehrte Frau Becker,]] بفاصلة، أول كلمة في السطر اللي بعده بحرف صغير ([[mein Sohn]]). و [[sein Fehlen]] لأن الكلام عن ولد، و [[ihr Fehlen]] لأنه عن بنت. و [[erst um 12 Uhr]] = مش قبل الساعة ١٢. والإمضا من حد من الأهل لازم. والأسامي والتواريخ متخيّلة.` },
        { lvl: 'صغير', t: R`كارتك لمكتب الاستشارة`, what: R`جهّز كارت تقراه قبل ما تدخل مكتب الاستشارة: ٦ جمل عن نفسك (الاسم، منين، من إمتى في ألمانيا، ساكن فين ومع مين، بتتكلم إيه، جاي ليه)، وتحتهم ٥ أسئلة ممكن تتسألها عن ابنك أو بنتك وإجابتك على كل واحد.`,
          done: R`٦ جمل تعريف فيهم [[seit]] + Dativ صح، و ٥ أسئلة بإجاباتهم، والإجابات جمل قصيرة كاملة`,
          sol: R`~~~de Ich
Mein Name ist Mona Saleh. || اسمي منى صالح.
Ich komme aus Ägypten, aus Assiut. || أنا من مصر، من أسيوط.
Ich bin seit einem Jahr in Deutschland. || أنا في ألمانيا من سنة.
Ich wohne mit meinem Mann und zwei Kindern in Köln. || ساكنة في كولونيا مع جوزي وعيلين.
Ich spreche Arabisch und ein bisschen Deutsch. || بتكلم عربي وشوية ألماني.
Ich habe eine Frage zur Schule von meiner Tochter. || عندي سؤال عن مدرسة بنتي.
~~~

~~~de Meine Tochter
Wie alt ist Ihre Tochter? Sie ist acht Jahre alt. || بنتك عندها كام سنة؟ عندها ٨ سنين.
In welche Klasse geht sie? Sie geht in die dritte Klasse. || في سنة كام؟ في تالتة.
Seit wann ist sie in Deutschland? Seit einem Jahr. || في ألمانيا من إمتى؟ من سنة.
Spricht sie schon Deutsch? Ja, sie spricht schon gut Deutsch. || بتتكلم ألماني؟ آه، بتتكلم كويس.
Geht sie gern zur Schule? Ja, sehr gern. || بتحب المدرسة؟ آه، جدًا.
~~~

**ليه كده:** [[seit]] بعدها Dativ: [[seit einem Jahr]] (مش [[seit ein Jahr]])، و [[seit acht Monaten]] (الجمع في Dativ بياخد [[-n]]). و [[mit meinem Mann und zwei Kindern]] برده Dativ بعد [[mit]]. و [[zur Schule von meiner Tochter]] = [[zu der]]. والأسئلة هي اللي بتتسأل فعلًا في الاستشارة، فلما تكون محضّر إجاباتها بتبقى مرتاح. و [[In welche Klasse geht sie?]] بـ [[in]] + Akkusativ ([[in die dritte Klasse]]) لأنها حركة لمكان.` },
        { lvl: 'متوسط', t: R`نقلت: ٣ رسايل بالعنوان الجديد`, what: R`إنت نقلت شقة جديدة (عنوانين متخيّلين). اكتب ٣ رسايل: (١) جواب للبنك فيه الـ IBAN والعنوان القديم والجديد ومن إمتى، (٢) إيميل قصير للمدير في الشغل (أقل رسمية)، (٣) رسالة للمدرسة إن عنوان ابنك ورقم التليفون اتغيروا.`,
          done: R`٣ رسايل، كل واحدة بالتحية والختام المناسبين للشخص، والعنوان الجديد ومن إمتى في كل واحدة، والجواب الرسمي فيه الـ IBAN وموضوع ([[Adressänderung]])`,
          sol: R`~~~text (1) An die Bank
Ahmed Fathy
Rosenweg 7
50667 Köln

Stadtbank Köln
Adressänderung, IBAN: DE00 1234 5678 9012 3456 78

Sehr geehrte Damen und Herren,

ab dem 1. Juni wohne ich im Rosenweg 7, 50667 Köln.
Meine alte Adresse war: Schulstraße 3, 50667 Köln.
Bitte ändern Sie meine Adresse.

Mit freundlichen Grüßen
Ahmed Fathy
~~~

~~~text (2) An den Chef
Hallo Herr Wolf,
ich habe eine neue Adresse: Rosenweg 7, 50667 Köln.
Die Telefonnummer bleibt gleich.
Viele Grüße
Ahmed Fathy
~~~

~~~text (3) An die Schule
Sehr geehrte Frau Becker,
wir sind umgezogen. Die neue Adresse von meinem Sohn Omar (Klasse 2a) ist: Rosenweg 7, 50667 Köln.
Unsere neue Telefonnummer ist 0221 987654.
Mit freundlichen Grüßen
Ahmed Fathy
~~~

**ليه كده:** البنك مؤسسة، فالتحية [[Sehr geehrte Damen und Herren]] والختام [[Mit freundlichen Grüßen]]، وفوق الجواب عنوانك وتحته سطر الموضوع، وفيه الـ IBAN عشان يلاقوا حسابك على طول. والمدير بتعرفه، فـ [[Hallo Herr Wolf]] و [[Viele Grüße]] كفاية (بس لسه [[Sie]]). و [[wir sind umgezogen]] = عزّلنا (Perfekt بـ [[sein]] عشان فيه حركة). و [[im Rosenweg]] لأن [[der Weg]] مذكر ([[in dem]] ← [[im]])، و [[in der Schulstraße]] لأن [[die Straße]] مؤنث. والعناوين والأرقام والـ IBAN متخيّلين.` },
        { lvl: 'متوسط', t: R`يافطات ورشتك وورقة القفل`, what: R`إنت مسؤول عن ورشة صغيرة (أو مطبخ مطعم). اعمل: (١) ٦ يافطات أمان: اكتب لكل يافطة لونها وشكلها والكلام اللي عليها، ومن كل نوع واحدة على الأقل (لازم، ممنوع، تحذير، طوارئ، حريق). (٢) ٥ تعليمات للمكنة بالمصدر في الآخر. (٣) checklist لآخر اليوم فيها ٥ حاجات وخانة للساعة وخانة للإمضا.`,
          done: R`٦ يافطات من الـ ٥ أنواع ولون وشكل كل واحدة صح، و ٥ تعليمات المصدر فيهم في الآخر، و checklist بـ ٥ حاجات وساعة وإمضا`,
          sol: R`**(١) اليافطات:**

| اللون والشكل | النوع | الكلام |
|---|---|---|
| دايرة زرقا | لازم | [[Schutzbrille tragen]] |
| دايرة زرقا | لازم | [[Handschuhe tragen]] |
| دايرة حمرا عليها خط | ممنوع | [[Rauchen verboten]] |
| مثلث أصفر | تحذير | [[Vorsicht, heiße Oberfläche]] |
| مستطيل أخضر | طوارئ | [[Notausgang]] |
| مربع أحمر | حريق | [[Feuerlöscher]] |

**(٢) التعليمات:**

~~~de Bedienung: Säge
Vor der Arbeit Schutzbrille aufsetzen. || قبل الشغل البس النضارة.
Die Säge nur mit Schutzhaube benutzen. || استخدم المنشار بالغطا بس.
Nicht mit den Fingern in die Maschine greifen. || متدخلش صوابعك في المكنة.
Nach der Arbeit Maschine ausschalten. || بعد الشغل اقفل المكنة.
Bei einem Unfall sofort den Meister rufen. || لو حصلت حادثة نادي المعلّم على طول.
~~~

**(٣) الـ checklist:**

~~~text Checkliste Feierabend
Datum: 14.05.                    erledigt
Maschinen ausschalten            ✓
Boden fegen                      ✓
Werkzeug in den Schrank          ✓
Fenster schließen                ✓
Tür abschließen                  ✓
Uhrzeit: 17:10    Unterschrift: A. Fathy
~~~

**ليه كده:** في ألمانيا اللون والشكل بيقولولك نوع اليافطة قبل ما تقرا: الأزرق لازم، والأحمر بخط ممنوع، والأصفر المثلث تحذير، والأخضر طوارئ ونجاة، والأحمر المربع أدوات الحريق. والتعليمات على المكن بتتكتب بالمصدر في **آخر** الجملة ([[aufsetzen]]، [[benutzen]]، [[ausschalten]]) من غير فاعل، وده أقصر من الأمر. والـ checklist فيها [[erledigt]] (خلص) وعلامة ✓، والساعة والإمضا عشان اللي بعدك يعرف مين عمل إيه وإمتى.` },
        { lvl: 'كبير', t: R`أسبوع ورق لعيلة جديدة`, what: R`اكتب «أسبوع» لعيلة متخيّلة جديدة في ألمانيا، يوم بيوم، وكل يوم فيه نص حقيقي بالألماني: الاتنين: تليفون للمدرسة إن البنت عيانة (حوار). التلات: ورقة الغياب. الأربع: جواب المدرسة عن رحلة، والجزء اللي بيرجع متملّي. الخميس: مكتب الاستشارة (تعريف بالنفس، وسؤال عن سكن أرخص). الجمعة: جواب للبنك بالعنوان الجديد، واستمارة تحويل لفلوس الرحلة. السبت: الأب في الشغل بيملا checklist.`,
          done: R`٦ أيام، كل يوم فيه النص المطلوب كامل: حوار التليفون بـ [[Auf Wiederhören]]، وورقة غياب بالـ ٧ أجزاء، والجزء اللي بيرجع متعلّم عليه ومتمضي، وتعريف في الاستشارة بـ [[seit]]، وسؤال عن [[WBS]] أو [[Wohngeld]]، وجواب للبنك بالـ IBAN، وتحويل بكل الخانات، و checklist بساعة وإمضا`,
          sol: R`**الاتنين: التليفون**

~~~de Sekretärin=f Mona=f
Sekretärin: Grundschule Lindenhof, Sekretariat, guten Morgen. || مدرسة ليندنهوف الابتدائي، السكرتارية، صباح الخير.
Mona: Guten Morgen, hier ist Mona Saleh. Meine Tochter Nour aus der Klasse 1b ist krank. || صباح الخير، أنا منى صالح. بنتي نور من فصل ١ب عيانة.
Sekretärin: Oh, gute Besserung! Was hat sie denn? || آه، ألف سلامة! عندها إيه؟
Mona: Sie hat Bauchschmerzen. Heute bleibt sie zu Hause. || عندها مغص. النهارده هتقعد في البيت.
Sekretärin: Gut, ich sage es der Klassenlehrerin. || تمام، هقول للمدرّسة.
Mona: Danke! Auf Wiederhören! || شكرًا! مع السلامة!
~~~

**التلات: ورقة الغياب**

~~~text Entschuldigung
Köln, 12.03.
Sehr geehrte Frau Becker,
meine Tochter Nour (Klasse 1b) war am Montag krank. Sie hatte Bauchschmerzen.
Bitte entschuldigen Sie ihr Fehlen.
Mit freundlichen Grüßen
Mona Saleh
~~~

**الأربع: الجزء اللي بيرجع**

~~~text Rückmeldung: Ausflug in den Zoo am 21.03.
Name des Kindes: Nour Saleh        Klasse: 1b
[X] Mein Kind nimmt am Ausflug teil. Das Geld (8 €) überweise ich.
[ ] Mein Kind nimmt nicht am Ausflug teil.
Telefon für Notfälle: 0176 1234567
Datum, Unterschrift: 13.03., Mona Saleh
~~~

**الخميس: مكتب الاستشارة**

~~~de Beraterin=f Mona=f
Mona: Guten Tag. Mein Name ist Mona Saleh. Ich bin seit einem Jahr in Deutschland. || أهلًا. اسمي منى صالح. أنا في ألمانيا من سنة.
Mona: Wir sind vier Personen, und unsere Wohnung hat nur ein Zimmer. Wir suchen eine günstige Wohnung. || إحنا ٤ أفراد، وشقتنا أوضة واحدة بس. بندوّر على شقة أرخص.
Beraterin: Haben Sie schon einen Wohnberechtigungsschein? || عندكم Wohnberechtigungsschein؟
Mona: Nein. Wo bekomme ich den? || لأ. أجيبه منين؟
Beraterin: Bei der Stadt. Ich helfe Ihnen gern mit dem Antrag. || من البلدية. وأنا أساعدك في الطلب.
~~~

**الجمعة: البنك**

~~~text Adressänderung
Sehr geehrte Damen und Herren,
ab dem 1. April wohnen wir im Lindenweg 5, 50667 Köln.
Unsere alte Adresse war: Bahnhofstraße 12, 50667 Köln.
IBAN: DE00 1234 5678 9012 3456 78
Bitte ändern Sie unsere Adresse.
Mit freundlichen Grüßen
Mona Saleh
~~~

~~~text Überweisung
Empfänger:          Grundschule Lindenhof
IBAN:               DE00 9876 5432 1098 7654 32
Betrag:             8,00
Verwendungszweck:   Ausflug Zoo, Nour Saleh, Klasse 1b
Kontoinhaber:       Mona Saleh, Köln
Datum, Unterschrift: 14.03., Mona Saleh
~~~

**السبت: الشغل**

~~~text Reinigungsplan Küche, Samstag
Aufgabe                  Uhrzeit   Kürzel
Kühlschrank: 4 °C        08:00     KS
Arbeitsflächen putzen    12:30     KS
Boden wischen            16:00     KS
Müll rausbringen         16:15     KS
Bemerkung: Seife fehlt.
~~~

**ليه كده:** كل يوم بيستخدم اللي اتعلّمته في درس من الوحدة، وده نفس ترتيب أسبوع حقيقي: المدرسة الأول عشان البنت عيانة، وبعدين الورق اللي بيجي وراها. التليفون بيبدأ بالاسم واسم الطفل والفصل، وبيخلص بـ [[Auf Wiederhören]] (في التليفون مش [[Auf Wiedersehen]]). وفي الجزء اللي بيرجع اختيار واحد بس متعلّم عليه، ورقم للطوارئ، وإمضا. وفي الاستشارة التعريف قصير والطلب واضح. والتحويل فيه سبب الدفع في [[Verwendungszweck]] (الرحلة واسم البنت والفصل) عشان المدرسة تعرف الفلوس دي بتاعة مين. وفي الـ checklist [[Kürzel]] = أول حروف اسمك (كريم صالح ← KS)، و [[Bemerkung]] = ملاحظة. وكل الأسامي والأرقام متخيّلة.` },
        { lvl: 'فكرة', t: R`ورقة الغش بتاعة الاستمارات`, what: R`اعمل ورقة واحدة (أو نوتة في الموبايل) فيها كل بياناتك وبيانات عيلتك **بالشكل الألماني** اللي بيتطلب في أي استمارة: الاسم واسم العيلة، وتاريخ الميلاد ومكانه، والعنوان (الشارع والرقم، والرقم البريدي والمدينة)، والـ IBAN، ورقم التأمين الصحي، ولكل طفل: الاسم وتاريخ الميلاد والمدرسة والفصل واسم المدرّسة. وجنب كل خانة اسمها الألماني زي ما بيتكتب في الاستمارات.`,
          done: R`كل خانة اسمها الألماني جنبها، والتواريخ يوم.شهر.سنة، والعنوان بالترتيب الألماني، والـ IBAN في مجموعات من ٤`,
          sol: R`~~~text Meine Daten (Beispiel)
Familienname:         Saleh
Vorname:              Mona
Geburtsdatum:         14.02.1990
Geburtsort:           Assiut, Ägypten
Straße, Hausnummer:   Lindenweg 5
PLZ, Ort:             50667 Köln
Telefon:              0176 1234567
IBAN:                 DE00 1234 5678 9012 3456 78
Krankenkasse:         Stadt-Krankenkasse
Kind 1:               Nour, geb. 03.09.2017, Grundschule Lindenhof, Klasse 1b, Frau Becker
Kind 2:               Yusuf, geb. 11.05.2015, Grundschule Lindenhof, Klasse 3a, Herr Klein
~~~

**ليه كده:** الاستمارات الألماني بتسأل نفس الأسئلة دايمًا وبنفس الكلمات ([[Familienname]]، [[Geburtsdatum]]، [[PLZ, Ort]])، فلما يبقى عندك ورقة جاهزة بالشكل الصح بتنقل منها وخلاص، ومبتغلطش في ترتيب التاريخ أو العنوان تحت ضغط. و [[PLZ]] = [[Postleitzahl]] (الرقم البريدي، ٥ أرقام قبل المدينة). و [[geb.]] = [[geboren]] (اتولد). والـ IBAN في مجموعات من ٤ عشان تتقرا وتتراجع بسهولة. **احفظ الورقة دي عندك بس**، متبعتهاش لحد ومتنشرهاش، لأن فيها بياناتك كلها. والبيانات هنا متخيّلة.` },
      ],
      items: [
        {
          cmd: "Mein Sohn ist heute krank",
          title: "المدرسة: تبلّغ في التليفون إن ابنك عيّان، وتكتب ورقة غياب (Entschuldigung)، وتقرا جواب المدرسة وتملا الجزء اللي بيرجع",
          pre: ["dea1/Mir geht es nicht gut", "dea1/Was hast du gestern gemacht?", "dea1/Sein Bruder, ihre Schwester"],
          desc: R`[[Mein Sohn ist heute krank.]] و [[Bitte entschuldigen Sie sein Fehlen.]] و [[Mein Kind nimmt am Ausflug teil.]]

هنا تكلّم سكرتارية المدرسة الصبح وتقول إن ابنك أو بنتك عيّان ومش هييجي. ولما يرجع، تكتب ورقة الغياب ([[Entschuldigung]]) للمدرّسة: مين، وفي أنهي فصل، وإمتى، وليه. وتقرا جواب المدرسة عن رحلة أو اجتماع أولياء الأمور، وتفهم المطلوب منك وآخر ميعاد، وتملا الجزء اللي بيرجع ([[Rückmeldung]]) وتمضيه.`,
          teach: R`## الموقف

الساعة ٧ ونص الصبح. آدم (٧ سنين) عنده سخونية. مامته فاطمة بتكلّم سكرتارية المدرسة قبل الحصة الأولى. (Rahmencurriculum 6.2: يبلّغ المدرسة إن ابنه عيّان.)

~~~de Sekretärin=f Fatma=f
Sekretärin: Grundschule am Park, Sekretariat, Schneider. Guten Morgen! || مدرسة «آم بارك» الابتدائي، السكرتارية، شنايدر. صباح الخير!
Fatma: Guten Morgen! Hier ist Fatma Ali. Ich bin die Mutter von Adam Ali, Klasse 2b. || صباح الخير! أنا فاطمة علي. أنا مامة آدم علي، فصل ٢ب.
Fatma: Adam ist heute krank. Er hat Fieber. Er kann heute nicht in die Schule kommen. || آدم عيّان النهارده. عنده سخونية. مش هيقدر ييجي المدرسة النهارده.
Sekretärin: Oh, gute Besserung! Wie lange bleibt er zu Hause? || آه، ألف سلامة! هيقعد في البيت قد إيه؟
Fatma: Das weiß ich noch nicht. Heute gehen wir zum Arzt. || لسه مش عارفة. النهارده هنروح للدكتور.
Sekretärin: Gut. Bitte geben Sie Adam dann eine Entschuldigung mit. || تمام. ابقي ابعتي مع آدم ورقة غياب.
Fatma: Ja, natürlich. Vielen Dank! Auf Wiederhören! || آه طبعًا. شكرًا جدًا! مع السلامة!
~~~

## في التليفون: بالترتيب ده

| إيه | تقول |
|---|---|
| مين إنت | [[Hier ist Fatma Ali.]] |
| مين الطفل وفي أنهي فصل | [[Ich bin die Mutter von Adam, Klasse 2b.]] / [[Ich bin der Vater von Lina, Klasse 4a.]] |
| إيه اللي حصل | [[Adam ist heute krank.]] / [[Er hat Fieber.]] / [[Sie hat Bauchschmerzen.]] |
| النتيجة | [[Er kann heute nicht kommen.]] / [[Sie bleibt heute zu Hause.]] |
| لحد إمتى | [[Er kommt morgen wieder.]] / [[Das weiß ich noch nicht.]] |
| الوداع | [[Auf Wiederhören!]] |

[[Auf Wiederhören]] = مع السلامة **في التليفون** (من [[hören]] = يسمع)، و [[Auf Wiedersehen]] وش لوش (من [[sehen]] = يشوف).

**إمتى تكلّمهم؟** قبل ما الحصة الأولى تبدأ، في نفس اليوم. مدارس كتير بتسمح بإيميل أو رسالة على تطبيق المدرسة كمان. وبعدين لما الطفل يرجع، بيجيب معاه **ورقة غياب مكتوبة**. والتفاصيل (لحد كام يوم الورقة بتاعتك كفاية، وإمتى لازم شهادة من الدكتور [[Attest]]) بتختلف من ولاية لولاية ومن مدرسة لمدرسة: هتلاقيها في جواب أول السنة أو اسأل السكرتارية.

## ورقة الغياب (Entschuldigung)

[[die Entschuldigung]] ليها معنيين: «الاعتذار» ([[Entschuldigung!]] = لا مؤاخذة)، و«ورقة الغياب» اللي بتعذر غياب الطفل. (Rahmencurriculum 6.2: يملا ورقة غياب أو مرض الطفل للمدرسة.)

~~~text Entschuldigung
Bonn, 14.03.

Sehr geehrte Frau Weber,

mein Sohn Adam (Klasse 2b) war vom 12. bis 13. März krank.
Er hatte Fieber und war zu Hause.
Bitte entschuldigen Sie sein Fehlen.

Mit freundlichen Grüßen
Fatma Ali
~~~

الورقة فيها ٧ أجزاء، دايمًا بالترتيب ده:

| الجزء | المثال | ملاحظة |
|---|---|---|
| المكان والتاريخ | [[Bonn, 14.03.]] | فوق على اليمين أو الشمال |
| التحية | [[Sehr geehrte Frau Weber,]] / [[Sehr geehrter Herr Klein,]] | بفاصلة في الآخر |
| مين وأنهي فصل | [[mein Sohn Adam (Klasse 2b)]] | بحرف صغير بعد الفاصلة |
| إمتى | [[am Montag]] / [[vom 12. bis 13. März]] / [[heute]] | |
| ليه | [[war krank]] / [[hatte Fieber]] / [[hatte einen Arzttermin]] | سبب قصير |
| الطلب | [[Bitte entschuldigen Sie sein Fehlen.]] / [[ihr Fehlen]] | [[sein]] لولد، [[ihr]] لبنت |
| الختام والإمضا | [[Mit freundlichen Grüßen]] + اسمك | إمضا حد من الأهل |

~~~de
Mein Sohn war vom zwölften bis zum dreizehnten März krank. || ابني كان عيّان من ١٢ لـ ١٣ مارس.
Er hatte Fieber und war zu Hause. || كان عنده سخونية وكان في البيت.
Meine Tochter hatte am Montag einen Termin beim Arzt. || بنتي كان عندها ميعاد عند الدكتور يوم الاتنين.
Bitte entschuldigen Sie sein Fehlen. || من فضلك اعذري غيابه.
Bitte entschuldigen Sie ihr Fehlen. || من فضلك اعذري غيابها.
~~~

**war و hatte:** الورقة بتحكي عن حاجة خلصت. ومع [[sein]] و [[haben]] الألمان بيستخدموا الماضي البسيط بدل الـ Perfekt: [[er war]] (كان) و [[er hatte]] (كان عنده). اتعلمتهم في درس «Was hast du gestern gemacht?».

**التاريخ:** بيتكتب [[vom 12. bis 13. März]] وبيتقرا [[vom zwölften bis zum dreizehnten März]]: النقطة بعد الرقم معناها إنه ترتيب (التاني عشر). و [[vom]] = [[von dem]].

## جواب المدرسة (Elternbrief)

المدرسة بتبعت جوابات كتير مع الطفل: رحلة، اجتماع أولياء أمور ([[Elternabend]])، يوم أجازة، صور الفصل. وفي آخر الجواب غالبًا جزء تقصّه ([[abtrennen]]) وتملاه وترجّعه. (Rahmencurriculum 6.2: يملا الجزء اللي بيرجع من جوابات المدرسة.)

~~~read Elternbrief: Ausflug in den Zoo
Liebe Eltern der Klasse 2b, || أولياء أمور فصل ٢ب الأعزاء،
am Freitag, 21. März, machen wir einen Ausflug in den Zoo. || يوم الجمعة ٢١ مارس، هنعمل رحلة لجنينة الحيوانات.
Wir fahren um 8.30 Uhr mit dem Bus und sind um 13 Uhr wieder in der Schule. || هنتحرك ٨ ونص بالأتوبيس، وهنرجع المدرسة الساعة ١.
Der Ausflug kostet 8 Euro. Bitte geben Sie Ihrem Kind das Geld bis Mittwoch mit. || الرحلة بـ ٨ يورو. ابعتوا الفلوس مع ولادكم لحد الأربع.
Ihr Kind braucht ein Frühstück, etwas zu trinken und feste Schuhe. || ابنكم محتاج فطار، وحاجة يشربها، وجزمة جامدة.
Bitte füllen Sie den Abschnitt unten aus und geben Sie ihn bis Mittwoch zurück. || املوا الجزء اللي تحت ورجّعوه لحد الأربع.
Viele Grüße, Sandra Weber (Klassenlehrerin) || مع التحية، ساندرا فيبر (مدرّسة الفصل)
? Die Kinder sind am Nachmittag wieder in der Schule. || الولاد هيرجعوا المدرسة بعد الضهر
- Richtig
- Falsch *
? Die Eltern bezahlen 8 Euro. || الأهل هيدفعوا ٨ يورو
- Richtig *
- Falsch
? Der Abschnitt muss am Freitag in der Schule sein. || الجزء اللي بيرجع لازم يبقى في المدرسة يوم الجمعة
- Richtig
- Falsch *
~~~

**ليه الإجابات كده:** (١) [[um 13 Uhr]] = الساعة ١ الضهر، يعني لسه مش بعد الضهر. (٢) [[kostet 8 Euro]]. (٣) [[bis Mittwoch]] = آخر ميعاد الأربع، مش يوم الرحلة.

ودي الورقة اللي تحت:

~~~text - - - ✂ - - - Bitte hier abtrennen - - - ✂ - - -
Rückmeldung: Ausflug in den Zoo am 21. März

Name des Kindes: ____________________   Klasse: ______

[ ] Mein Kind nimmt am Ausflug teil. Das Geld (8 €) gebe ich mit.
[ ] Mein Kind nimmt nicht am Ausflug teil.

Telefon für Notfälle: ____________________

Datum, Unterschrift eines Erziehungsberechtigten: ____________________
~~~

| في الورقة | معناها | تعمل إيه |
|---|---|---|
| [[Bitte hier abtrennen]] | اقطع هنا | تقص الجزء وترجّعه بس |
| [[Zutreffendes bitte ankreuzen]] | علّم على اللي ينطبق | علامة X في خانة **واحدة** |
| [[nimmt teil]] / [[nimmt nicht teil]] | هيشارك / مش هيشارك | من [[teilnehmen]]: [[teil]] بيروح الآخر |
| [[Telefon für Notfälle]] | تليفون للطوارئ | رقم بيرد عليك وقت الرحلة |
| [[Erziehungsberechtigter]] | ولي الأمر | الأب أو الأم أو اللي مسؤول عن الطفل |
| [[Unterschrift]] | الإمضا | من غيرها الورقة متتحسبش |

ونفس الشكل في عزومة الـ [[Elternabend]]:

~~~text Rückmeldung: Elternabend am 3. April, 19 Uhr
[ ] Ich komme / Wir kommen mit ___ Personen.
[ ] Ich kann leider nicht kommen.
[ ] Ich brauche eine Dolmetscherin / einen Dolmetscher für: ____________
~~~

خانة المترجم دي موجودة في مدارس كتير: لو محتاجها، علّم عليها واكتب لغتك ([[Arabisch]]). ده عادي، ومحدش هيستغرب.

## الكلمات

~~~words المدرسة والغياب
der Abschnitt, die Abschnitte | الجزء الذي يُقصّ من الورقة | Bitte geben Sie den Abschnitt zurück. | من فضلك أعِد الجزء المقصوص.
die Grundschule, die Grundschulen | المدرسة الابتدائية | Adam geht in die Grundschule am Park. | يذهب آدم إلى المدرسة الابتدائية التي عند الحديقة.
die Klasse, die Klassen | الفصل، الصف الدراسي | Er ist in der Klasse 2b. | هو في الفصل ٢ب.
die Klassenlehrerin, die Klassenlehrerinnen | معلّمة الفصل | Die Klassenlehrerin heißt Frau Weber. | اسم معلّمة الفصل السيدة ڤيبر.
das Sekretariat, die Sekretariate | السكرتارية | Ich rufe im Sekretariat an. | سأتصل بالسكرتارية.
die Entschuldigung, die Entschuldigungen | ورقة الغياب، الاعتذار | Bitte geben Sie eine Entschuldigung mit. | من فضلك أرسل معه ورقة غياب.
fehlen | يتغيّب، ينقص | Adam fehlt heute. | آدم غائب اليوم.
beginnen | يبدأ | Der Unterricht beginnt um acht Uhr. | تبدأ الحصة في الساعة الثامنة.
der Elternabend, die Elternabende | اجتماع أولياء الأمور | Der Elternabend beginnt um 19 Uhr. | يبدأ اجتماع أولياء الأمور في الساعة ٧ مساءً.
ankreuzen | يضع علامة X | Bitte kreuzen Sie an. | من فضلك ضع علامة X.
teilnehmen | يشارك | Mein Kind nimmt am Ausflug teil. | سيشارك طفلي في الرحلة.
mitgeben | يُرسل شيئًا مع شخص | Ich gebe meinem Sohn das Geld mit. | سأرسل المال مع ابني.
zurückgeben | يُعيد، يُرجع | Bitte geben Sie den Abschnitt bis Mittwoch zurück. | من فضلك أعِد الجزء المقصوص حتى يوم الأربعاء.
~~~

## قول بصوتك

~~~speak
Hier ist Fatma Ali. Ich bin die Mutter von Adam, Klasse 2b. || أنا فاطمة علي. أنا مامة آدم، فصل ٢ب.
Adam ist heute krank. Er kann nicht in die Schule kommen. || آدم عيّان النهارده. مش هيقدر ييجي المدرسة.
Er kommt morgen wieder. || هيرجع بكرة.
Bitte entschuldigen Sie sein Fehlen. || من فضلك اعذري غيابه.
Mein Kind nimmt am Ausflug teil. || ابني هيشارك في الرحلة.
~~~

## سمع: المدرسة بتقول إيه؟

~~~hear
f: Hallo, hier ist Sandra Weber, die Klassenlehrerin von Adam. Der Elternabend ist nicht am Dienstag, sondern am Donnerstag um neunzehn Uhr. || أهلا، أنا ساندرا فيبر، مدرسة فصل آدم. اجتماع أولياء الأمور مش يوم التلات، لأ يوم الخميس الساعة سبعة بالليل.
? Wann ist der Elternabend? || الاجتماع إمتى؟
- am Dienstag um neunzehn Uhr || يوم التلات الساعة سبعة بالليل (١٩)
- am Donnerstag um neunzehn Uhr * || يوم الخميس الساعة سبعة بالليل (١٩)
- am Donnerstag um neun Uhr || يوم الخميس الساعة تسعة

m: Guten Morgen, hier ist Karim Nasser, der Vater von Lina, Klasse 4a. Lina hat Bauchschmerzen. Sie kommt heute nicht. || صباح الخير، أنا كريم ناصر، والد لينا، فصل 4a. لينا عندها مغص. مش هتيجي النهارده.
? Warum ruft der Mann an? || الراجل بيتصل ليه؟
- Seine Tochter ist krank. * || بنته عيانة.
- Er hat einen Termin beim Arzt. || عنده ميعاد عند الدكتور.
- Lina kommt heute später. || لينا هتيجي متأخر النهارده.

f: Liebe Eltern, bitte geben Sie den Abschnitt für den Ausflug bis Mittwoch zurück. Das Geld bezahlen Sie bitte am Freitag. || أولياء الأمور الأعزاء، لو سمحتم رجّعوا الورقة (القسيمة) بتاعة الرحلة لحد يوم الأربع. والفلوس لو سمحتم ادفعوها يوم الجمعة.
? Was muss bis Mittwoch in der Schule sein? || إيه اللي لازم يوصل المدرسة لحد الأربع؟
- das Geld || الفلوس
- der Abschnitt * || الورقة (القسيمة)
- das Frühstück || الفطار
~~~

## إملا

~~~dictate
Mein Sohn ist heute krank.
f: Er hatte Fieber und war zu Hause.
Bitte entschuldigen Sie sein Fehlen.
f: Mein Kind nimmt am Ausflug teil.
~~~

## فيديو: يوم في المدرسة

~~~yt mxSqTdTYcxM A Day at School in Slow German (Super Easy German 266)
- **قبل ما تشغّله:** اكتب ٥ كلمات من الدرس تتوقع تسمعها ([[die Klasse]]، [[die Lehrerin]]…).
- **وإنت بتتفرج:** علّم على كل كلمة سمعتها من قايمتك، واكتب اسم مادة واحدة اتقالت.
- **بعده:** اكتب ٣ جمل عن يوم ابنك (أو يومك إنت زمان) في المدرسة: بيبدأ إمتى، وبيخلص إمتى، وبيحب أنهي مادة.
~~~`,
          deep: {
            why: R`ولادك هيروحوا مدرسة ألماني، والمدرسة بتتواصل معاك بالجوابات والورق طول السنة. ولو ابنك غاب من غير ما تبلّغ أو من غير ورقة، الغياب بيتحسب «من غير عذر» ([[unentschuldigt]]). ومنهج كورسات الاندماج بيطلب في 6.2 إنك تبلّغ إن الطفل عيّان، وتكتب ورقة الغياب، وتملا الجزء اللي بيرجع من جوابات المدرسة.`,
            how: R`التليفون: اسمك، واسم الطفل وفصله، وإيه اللي حصل، ولحد إمتى، و [[Auf Wiederhören]]. الورقة: المكان والتاريخ، والتحية، ومين وفصله، وإمتى، وليه بـ [[war]]/[[hatte]]، و [[Bitte entschuldigen Sie sein/ihr Fehlen.]]، والإمضا. الجواب: دوّر على **إيه** و**إمتى** و**بكام** و**آخر ميعاد** ([[bis …]])، وبعدين املا الجزء اللي بيرجع وعلّم على خانة واحدة وامضي.`,
            when: R`كل مرة الطفل يعيا أو عنده ميعاد دكتور وقت المدرسة، وكل ما يرجع بجواب في الشنطة: رحلة، اجتماع، صور، يوم رياضة، أجازة.`,
            mistakes: R`- تقول [[Auf Wiedersehen]] في التليفون: ← [[Auf Wiederhören]].
- [[Mein Sohn ist krank gewesen]] في الورقة: صح، بس [[war krank]] أقصر وأشهر.
- [[Bitte entschuldigen Sie ihr Fehlen]] لولد: ← [[sein Fehlen]].
- تنسى الفصل: في المدرسة ممكن يبقى فيه ٣ «آدم»، فالفصل ([[Klasse 2b]]) لازم.
- تعلّم على الخانتين في الجزء اللي بيرجع: اختار واحدة بس.
- تخلط بين [[bis Mittwoch]] (آخر ميعاد) ويوم الرحلة نفسه.
- [[Ich nehme an Ausflug teil]]: [[an + dem]] ← [[am Ausflug]]، و [[teil]] في الآخر.`
          },
          try: R`اكتب ورقة غياب لبنتك (اسم متخيّل، فصل 3a) كانت عيانة يوم الأربع وعندها صداع. وبعدين قول حوار التليفون مع السكرتارية بصوت عالي من غير ما تبص: اسمك، وبنتك، وإيه اللي حصل، و [[Auf Wiederhören]].`,
          practice: [
            { lvl: 'سريع', t: R`**رتّب ورقة الغياب:** (أ) Bitte entschuldigen Sie ihr Fehlen. (ب) Sehr geehrter Herr Klein, (ج) Mit freundlichen Grüßen, Karim Nasser (د) meine Tochter Lina (Klasse 4a) war am Montag krank. (هـ) Bonn, 18.09. (و) Sie hatte Kopfschmerzen.`,
              done: R`الترتيب صح من أوله لآخره`,
              sol: R`**الترتيب:** (هـ) ← (ب) ← (د) ← (و) ← (أ) ← (ج).

~~~text Entschuldigung
Bonn, 18.09.
Sehr geehrter Herr Klein,
meine Tochter Lina (Klasse 4a) war am Montag krank.
Sie hatte Kopfschmerzen.
Bitte entschuldigen Sie ihr Fehlen.
Mit freundlichen Grüßen
Karim Nasser
~~~

**ليه:** المكان والتاريخ فوق، وبعدين التحية ([[Sehr geehrter]] بـ [[-r]] عشان [[Herr]])، وبعدين مين وإمتى، وبعدين السبب، وبعدين الطلب، والختام في الآخر. و [[meine]] بحرف صغير لأنها بعد الفاصلة.` },
            { lvl: 'تطبيق', t: R`**كمّل بـ war ولا hatte:** (١) Mein Sohn ___ gestern krank. (٢) Er ___ Halsschmerzen. (٣) Meine Tochter ___ am Dienstag einen Termin beim Zahnarzt. (٤) Sie ___ erst um elf Uhr in der Schule. (٥) Wir ___ am Freitag nicht in Bonn.`,
              done: R`الخمسة صح، وعارف ليه كل واحدة`,
              sol: R`~~~de
Mein Sohn war gestern krank.
Er hatte Halsschmerzen.
Meine Tochter hatte am Dienstag einen Termin beim Zahnarzt.
Sie war erst um elf Uhr in der Schule.
Wir waren am Freitag nicht in Bonn.
~~~

**ليه:** [[krank sein]] و [[in der Schule sein]] و [[in Bonn sein]] ← [[war]]/[[waren]]. و [[Halsschmerzen haben]] و [[einen Termin haben]] ← [[hatte]]. ومع [[wir]] الفعل بيبقى [[waren]] (و [[hatten]]).` },
            { lvl: 'تطبيق', t: R`**اقرا وجاوب:** «Liebe Eltern, am Mittwoch, 9. Oktober, ist kein Unterricht. Die Lehrer haben eine Konferenz. Die Kinder können von 8 bis 13 Uhr in die Betreuung kommen. Bitte melden Sie Ihr Kind bis Freitag im Sekretariat an.» (١) Haben die Kinder am 9. Oktober Unterricht? (٢) Warum? (٣) Was können die Kinder machen? (٤) Was müssen die Eltern bis Freitag machen?`,
              done: R`٤ إجابات صح بجمل قصيرة`,
              sol: R`~~~de
Nein, am 9. Oktober ist kein Unterricht. || لأ، مفيش دراسة يوم ٩ أكتوبر.
Die Lehrer haben eine Konferenz. || المدرسين عندهم اجتماع.
Sie können von 8 bis 13 Uhr in die Betreuung kommen. || يقدروا ييجوا الرعاية من ٨ لـ ١.
Sie müssen das Kind im Sekretariat anmelden. || لازم يسجّلوا الطفل في السكرتارية.
~~~

**ليه:** [[kein Unterricht]] = مفيش حصص. و [[die Betreuung]] = حد بيرعى الأطفال في المدرسة من غير دراسة. و [[bis Freitag]] = آخر ميعاد، و [[anmelden]] = يسجّل (بيتقسم: [[melden … an]]).` },
            { lvl: 'تطبيق', t: R`**املا الجزء اللي بيرجع:** ابنك Yusuf (Klasse 3a) هيروح الرحلة، والفلوس هتبعتها معاه، ورقم تليفونك 0176 5551234. املا الـ Rückmeldung اللي في الدرس.`,
              done: R`الاسم والفصل، وعلامة على خانة واحدة بس، والرقم، والتاريخ والإمضا`,
              sol: R`~~~text Rückmeldung: Ausflug in den Zoo am 21. März
Name des Kindes: Yusuf Saleh            Klasse: 3a
[X] Mein Kind nimmt am Ausflug teil. Das Geld (8 €) gebe ich mit.
[ ] Mein Kind nimmt nicht am Ausflug teil.
Telefon für Notfälle: 0176 5551234
Datum, Unterschrift eines Erziehungsberechtigten: 17.03., Mona Saleh
~~~

**ليه:** اسم الطفل كامل (الاسم واسم العيلة)، والفصل زي ما هو. علامة X في الخانة الأولى بس، لأن الاختيارين عكس بعض. والتاريخ قبل آخر ميعاد (الأربع). والإمضا من الأب أو الأم، مش من الطفل. والرقم متخيّل.` },
            { lvl: 'تحدي', t: R`**اتصال وورقة:** بنتك Nour (Klasse 1b) عندها ميعاد عند الدكتور بكرة الساعة ٩، وهتيجي المدرسة الساعة ١١. (١) اكتب حوار قصير (٥ سطور) مع السكرتارية النهارده. (٢) اكتب ورقة الغياب اللي هتبعتها معاها بعد بكرة.`,
              done: R`الحوار فيه اسمك وبنتك وفصلها والسبب والساعة و [[Auf Wiederhören]]، والورقة فيها الـ ٧ أجزاء و [[hatte]] و [[war erst um … in der Schule]] و [[ihr Fehlen]]`,
              sol: R`~~~de Sekretärin=f Mona=f
Mona: Guten Tag, hier ist Mona Saleh, die Mutter von Nour, Klasse 1b. || أهلًا، أنا منى صالح، مامة نور، فصل ١ب.
Mona: Nour hat morgen um neun Uhr einen Termin beim Arzt. Sie kommt erst um elf Uhr. || نور عندها ميعاد عند الدكتور بكرة الساعة ٩. هتيجي الساعة ١١.
Sekretärin: Danke für die Information. Bitte geben Sie ihr dann eine Entschuldigung mit. || شكرًا على المعلومة. ابقي ابعتي معاها ورقة غياب.
Mona: Ja, mache ich. Auf Wiederhören! || حاضر. مع السلامة!
Sekretärin: Auf Wiederhören! || مع السلامة!
~~~

~~~text Entschuldigung
Köln, 16.10.
Sehr geehrte Frau Becker,
meine Tochter Nour (Klasse 1b) hatte am 15. Oktober um 9 Uhr einen Termin beim Arzt.
Sie war erst um 11 Uhr in der Schule.
Bitte entschuldigen Sie ihr Fehlen.
Mit freundlichen Grüßen
Mona Saleh
~~~

**ليه كده:** في التليفون الكلام عن **بكرة** فالفعل في المضارع ([[hat morgen … einen Termin]]، [[kommt erst um elf]]): في الألماني المضارع بيكفي للمستقبل لما فيه كلمة زي [[morgen]]. وفي الورقة الكلام بقى **فات**، فـ [[hatte]] و [[war]]. و [[Ja, mache ich.]] = حاضر، هعمل كده. و [[ihr]] بنت. والأسامي والتواريخ متخيّلة.` },
          ],
          ref: [
            { t: "Rahmencurriculum für Integrationskurse: 6.2 (Kinder: Kontakt mit Kita und Schule)", url: "https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf" },
            { t: "DWDS: Entschuldigung", url: "https://www.dwds.de/wb/Entschuldigung" },
            { t: "DWDS: Elternabend", url: "https://www.dwds.de/wb/Elternabend" },
            { t: "Super Easy German 266: A Day at School in Slow German", url: "https://www.youtube.com/watch?v=mxSqTdTYcxM" },
          ],
        },
        {
          cmd: "Ich komme zur Beratung",
          title: "مكتب الاستشارة: تعرّف بنفسك، وتحكي عن مدرسة ابنك في بلدك، وتجاوب على أسئلة عنه، وتسأل عن سكن أرخص ومساعدة في الإيجار",
          pre: ["dea1/Ich komme aus …", "dea1/Hast du Geschwister?", "dea1/Ist die Wohnung noch frei?"],
          desc: R`[[Mein Name ist Samir Haddad. Ich bin seit acht Monaten in Deutschland.]] و [[In welche Klasse geht Ihr Sohn?]] و [[Wir suchen eine günstige Wohnung.]]

مكتب الاستشارة ([[Beratungsstelle]]) بيساعدك ببلاش في الجوابات والمدرسة والسكن والشغل. هنا تدخل وتعرّف بنفسك وتقول جاي ليه، وتحكي ببساطة ابنك كان بيدرس إيه في بلدك، وتجاوب على أسئلة الموظفة عنه. وتسأل عن شقة أرخص ([[Sozialwohnung]] بـ [[Wohnberechtigungsschein]]) وعن مساعدة الدولة في الإيجار ([[Wohngeld]])، وتعرف تروح فين وتجيب معاك إيه.`,
          teach: R`## مكتب الاستشارة: إيه ده؟

في ألمانيا فيه مكاتب استشارة للناس اللي جت من بلاد تانية، والدولة بتصرف عليها، فهي **ببلاش**:

| المكتب | لمين |
|---|---|
| [[Migrationsberatung für Erwachsene]] (MBE) | الكبار من ٢٧ سنة وأكبر |
| [[Jugendmigrationsdienst]] (JMD) | الشباب من ١٢ لـ ٢٧ سنة |

بيساعدوك في: الجوابات اللي جاتلك من المصالح، والحضانة والمدرسة، والسكن، والشغل، وكورس الألماني. والكلام اللي بتقوله هناك **سر** ([[vertraulich]]). وكتير منهم فيه حد بيتكلم عربي أو إنجليزي، وممكن تجيب معاك حد يترجملك. وبتلاقي أقرب مكتب ليك على [[migrationsberatung.org]] أو اسأل في كورس الاندماج.

## الموقف

سمير بقاله ٨ شهور في ألمانيا. عنده ميعاد في مكتب الاستشارة الساعة ١٠. (Rahmencurriculum 1.3: يعرّف بنفسه في مكتب استشارة.)

~~~de Beraterin=f Samir=m
Beraterin: Guten Tag! Bitte kommen Sie rein. || أهلًا! اتفضل ادخل.
Samir: Guten Tag. Mein Name ist Samir Haddad. Ich habe um zehn Uhr einen Termin. || أهلًا. اسمي سمير حداد. عندي ميعاد الساعة ١٠.
Beraterin: Ah ja, Herr Haddad. Nehmen Sie bitte Platz. Was kann ich für Sie tun? || آه أيوه، أستاذ حداد. اتفضل اقعد. أقدر أساعدك إزاي؟
Samir: Ich komme aus Ägypten und bin seit acht Monaten in Deutschland. || أنا من مصر، وفي ألمانيا من ٨ شهور.
Samir: Ich wohne mit meiner Frau und zwei Kindern in Bonn. || ساكن في بون مع مراتي وعيلين.
Samir: Ich habe zwei Fragen: eine Frage zur Schule von meinem Sohn und eine Frage zur Wohnung. || عندي سؤالين: سؤال عن مدرسة ابني، وسؤال عن الشقة.
Beraterin: Gut, dann fangen wir mit der Schule an. || تمام، يبقى نبدأ بالمدرسة.
~~~

## تعرّف بنفسك وتقول جاي ليه

| إيه | تقول |
|---|---|
| اسمك والميعاد | [[Mein Name ist Samir Haddad. Ich habe um zehn Uhr einen Termin.]] |
| منين | [[Ich komme aus Ägypten.]] |
| من إمتى هنا | [[Ich bin seit acht Monaten in Deutschland.]] / [[seit einem Jahr]] / [[seit zwei Jahren]] |
| مع مين | [[Ich wohne mit meiner Frau und zwei Kindern in Bonn.]] / [[Ich wohne allein.]] |
| لغاتك | [[Ich spreche Arabisch und ein bisschen Deutsch.]] |
| جاي ليه | [[Ich habe eine Frage zur Schule.]] / [[Ich brauche Hilfe bei einem Brief.]] / [[Ich brauche Hilfe mit dem Antrag.]] |
| معاك جواب | [[Ich habe diesen Brief bekommen. Können Sie mir helfen?]] |

**seit + Dativ:** [[seit]] = «من» لحاجة لسه مستمرة. وبعدها Dativ: [[seit einem Monat]]، [[seit einer Woche]]، و في الجمع [[-n]]: [[seit acht Monaten]]، [[seit zwei Jahren]]. والفعل في المضارع ([[ich bin seit …]])، مش في الماضي، لأنك لسه هنا.

**zu + Dativ:** [[eine Frage zu …]] = سؤال عن: [[zur Schule]] ([[zu der]])، و [[zum Kindergeld]] ([[zu dem]]).

## أسئلة عن ابنك

الموظفة محتاجة تعرف الطفل عشان تساعدك تختار المدرسة أو الفصل أو الدعم. (Rahmencurriculum 6.3: يجاوب على أسئلة بسيطة في مقابلة استشارة عن ابنه.)

~~~de Beraterin=f Samir=m
Beraterin: Wie alt ist Ihr Sohn? || ابنك عنده كام سنة؟
Samir: Er ist neun Jahre alt. || عنده ٩ سنين.
Beraterin: In welche Klasse geht er? || في سنة كام؟
Samir: Er geht in die dritte Klasse, in die Grundschule am Rhein. || في تالتة، في مدرسة «آم راين» الابتدائي.
Beraterin: Spricht er schon Deutsch? || بيتكلم ألماني؟
Samir: Ja, ein bisschen. Er hat jeden Tag eine Stunde Deutsch extra. || آه، شوية. عنده ساعة ألماني زيادة كل يوم.
Beraterin: Und wie geht es ihm in der Schule? || وأحواله إيه في المدرسة؟
Samir: Gut. Er hat schon zwei Freunde. Aber Mathe ist schwer für ihn. || كويسة. عنده صاحبين. بس الرياضة صعبة عليه.
~~~

| السؤال | الإجابة |
|---|---|
| [[Wie alt ist Ihr Sohn / Ihre Tochter?]] | [[Er/Sie ist neun Jahre alt.]] |
| [[In welche Klasse geht er/sie?]] | [[Er geht in die dritte Klasse.]] |
| [[Welche Schule besucht er/sie?]] | [[Die Grundschule am Rhein.]] |
| [[Seit wann ist er in Deutschland?]] | [[Seit acht Monaten.]] |
| [[Welche Sprachen spricht er?]] | [[Arabisch, Englisch und ein bisschen Deutsch.]] |
| [[Geht er gern zur Schule?]] | [[Ja, sehr gern.]] / [[Nicht so gern.]] |
| [[Hat er Probleme in der Schule?]] | [[Mathe ist schwer für ihn.]] / [[Nein, alles gut.]] |
| [[Ist er gesund?]] | [[Ja.]] / [[Er hat Asthma.]] |

**in die dritte Klasse:** مع [[gehen]] الحركة لمكان، فـ [[in]] + Akkusativ ([[in die]]). والترتيب بيتقال بالكلمة: [[die erste]]، [[zweite]]، [[dritte]]، [[vierte]] [[Klasse]].

## المدرسة في بلدك

الموظفة بتسأل ابنك كان بيدرس إيه قبل كده. (Rahmencurriculum 6.3: يحكي ببساطة عن دراسة ابنه في بلده.)

~~~de Beraterin=f Samir=m
Beraterin: War Ihr Sohn in Ägypten schon in der Schule? || ابنك كان في مدرسة في مصر؟
Samir: Ja. In Ägypten war mein Sohn zwei Jahre in der Schule, in Kairo. || آه. في مصر ابني كان في المدرسة سنتين، في القاهرة.
Samir: Die Schule hat um acht Uhr angefangen und um eins aufgehört. || المدرسة كانت بتبدأ ٨ وبتخلص ١.
Samir: In seiner Klasse waren vierzig Kinder. || في فصله كان فيه ٤٠ طفل.
Samir: Er hat Arabisch, Englisch und Mathe gelernt. Er war gut in Englisch. || اتعلّم عربي وإنجليزي ورياضة. كان شاطر في الإنجليزي.
Beraterin: Haben Sie seine Zeugnisse aus Ägypten? || معاك شهاداته من مصر؟
Samir: Ja, ich habe sie mitgebracht. || آه، جبتهم معايا.
~~~

| عايز تقول | الجملة |
|---|---|
| كان في المدرسة كام سنة | [[Er war zwei Jahre in der Schule.]] |
| فين | [[in Kairo]] / [[in einem Dorf]] |
| المواعيد | [[Die Schule hat um acht Uhr angefangen.]] |
| كام طفل | [[In seiner Klasse waren vierzig Kinder.]] |
| اتعلّم إيه | [[Er hat Arabisch und Mathe gelernt.]] |
| كان شاطر في إيه | [[Er war gut in Englisch.]] |
| الفرق | [[Bei uns ist die Klasse größer.]] / [[Hier lernen die Kinder mehr zusammen.]] |

[[das Zeugnis, die Zeugnisse]] = الشهادة (نتيجة آخر السنة). هاتها معاك لو عندك، ولو مترجمة أحسن.

**المدرسة في ألمانيا في سطرين:** الأطفال الصغيرين بيروحوا الحضانة ([[die Kita]]). وبعدين الابتدائي ([[die Grundschule]]) غالبًا من الصف الأول للرابع (في برلين وبراندنبورج لحد السادس). وبعدها مدرسة تانية حسب الولاية ودرجات الطفل. والدراسة إجبارية ([[die Schulpflicht]]).

## سكن أرخص ومساعدة في الإيجار

(Rahmencurriculum 12.1: يسأل عن سكن رخيص أو مساعدة في الإيجار.)

~~~de Beraterin=f Samir=m
Samir: Und meine zweite Frage: Unsere Wohnung ist zu klein und zu teuer. Wir suchen eine günstige Wohnung. || وسؤالي التاني: شقتنا صغيرة وغالية. بندوّر على شقة أرخص.
Beraterin: Haben Sie schon einen Wohnberechtigungsschein, einen WBS? || عندك Wohnberechtigungsschein، WBS؟
Samir: Nein. Was ist das? || لأ. ده إيه؟
Beraterin: Mit dem WBS können Sie eine Sozialwohnung mieten. Dort ist die Miete niedriger. || بالـ WBS تقدر تأجّر Sozialwohnung. الإيجار هناك أقل.
Samir: Und wo bekomme ich den WBS? || وأجيب الـ WBS منين؟
Beraterin: Bei der Stadt, im Amt für Wohnen. || من البلدية، من مكتب السكن.
Samir: Gibt es auch Hilfe für die Miete? || فيه مساعدة في الإيجار كمان؟
Beraterin: Vielleicht bekommen Sie Wohngeld. Das ist Geld vom Staat für die Miete. || يمكن تاخد Wohngeld. ده فلوس من الدولة للإيجار.
Samir: Können Sie mir mit dem Antrag helfen? || ممكن تساعديني في الطلب؟
Beraterin: Ja, gern. Bringen Sie bitte Ihren Mietvertrag und Ihre Lohnabrechnungen mit. || آه، أكيد. هات معاك عقد الإيجار وكشوف المرتب.
~~~

| الكلمة | معناها |
|---|---|
| [[die Sozialwohnung]] | شقة إيجارها أقل، لناس دخلهم قليل |
| [[der Wohnberechtigungsschein]] ([[WBS]]) | الورقة اللي بتسمحلك تأجّر Sozialwohnung، من البلدية |
| [[das Wohngeld]] | فلوس من الدولة بتساعدك في الإيجار، بطلب مكتوب للـ [[Wohngeldstelle]] |
| [[der Antrag]] / [[einen Antrag stellen]] | الطلب / يقدّم طلب |
| [[der Mietvertrag]] | عقد الإيجار |
| [[die Lohnabrechnung]] | كشف المرتب |

| عايز | تقول |
|---|---|
| تدوّر على شقة أرخص | [[Wir suchen eine günstige Wohnung.]] |
| تسأل عن الـ WBS | [[Wo bekomme ich einen Wohnberechtigungsschein?]] |
| تسأل عن المساعدة | [[Gibt es Hilfe für die Miete?]] / [[Bekomme ich Wohngeld?]] |
| تطلب مساعدة في الطلب | [[Können Sie mir mit dem Antrag helfen?]] |
| تسأل تجيب إيه | [[Was muss ich mitbringen?]] |

**مهم:** الـ [[Wohngeld]] مش لكل الناس: بيتحسب على دخلك وعدد أفراد عيلتك وإيجارك، ولو بتاخد فلوس من الـ [[Jobcenter]] الإيجار بيتحسب هناك بطريقة تانية. والـ Wohngeld بيبدأ من الشهر اللي قدمت فيه الطلب، فمتستناش كتير. ومكتب الاستشارة هيقولك تروح فين بالظبط. والطلب بيتقدّم للمصلحة نفسها، مش لمواقع بفلوس بتقول إنها هتقدّمه عنك.

## الكلمات

~~~words الاستشارة والسكن
die Beratung, die Beratungen | الاستشارة | Die Beratung ist kostenlos. | الاستشارة مجّانية.
die Beratungsstelle, die Beratungsstellen | مكتب الاستشارات | Ich gehe zur Beratungsstelle. | أذهب إلى مكتب الاستشارات.
die Beraterin, die Beraterinnen | الموظفة المستشارة | Die Beraterin hilft mir mit dem Brief. | المستشارة تساعدني في الرسالة.
das Alter | العمر، السن | Bitte schreiben Sie hier das Alter von Ihrem Kind. | من فضلك اكتب هنا عمر طفلك.
das Zeugnis, die Zeugnisse | الشهادة (نتيجة المدرسة) | Haben Sie die Zeugnisse aus Ägypten? | هل معك الشهادات من مصر؟
der Wohnberechtigungsschein, die Wohnberechtigungsscheine | تصريح يسمح لك باستئجار Sozialwohnung (WBS) | Haben Sie schon einen Wohnberechtigungsschein? | هل لديك تصريح WBS بالفعل؟
die Lohnabrechnung, die Lohnabrechnungen | كشف الراتب | Bringen Sie bitte Ihre Lohnabrechnungen mit. | من فضلك أحضر معك كشوف الراتب.
niedrig | منخفض، قليل | In einer Sozialwohnung ist die Miete niedriger. | في الشقق المدعومة من الدولة يكون الإيجار أقل.
die Sozialwohnung, die Sozialwohnungen | شقة بإيجار منخفض تدعمها الدولة | Mit dem WBS können Sie eine Sozialwohnung mieten. | بتصريح WBS يمكنك أن تستأجر شقة مدعومة من الدولة.
das Wohngeld | إعانة السكن من الدولة | Vielleicht bekommen Sie Wohngeld. | ربما تحصل على إعانة سكن.
der Antrag, die Anträge | الطلب (ورقة رسمية) | Können Sie mir mit dem Antrag helfen? | هل يمكنك أن تساعدني في الطلب؟
der Mietvertrag, die Mietverträge | عقد الإيجار | Bringen Sie bitte den Mietvertrag mit. | من فضلك أحضر معك عقد الإيجار.
bekommen | يحصل على، يستلم | Ich habe einen Brief bekommen. | وصلتني رسالة. (حرفيًا: استلمتُ رسالة)
~~~

## كلمات زيادة: من جمل الدرس

الكلمات دي جت في جمل الدرس ومكانش ليها كارت. دوس ▶ تسمع الكلمة، و 🐢 تسمعها أبطأ.

~~~words من جمل الدرس
der WBS | تصريح يسمح لك بالسكن في شقة مدعومة (Wohnberechtigungsschein) | m: Und wo bekomme ich den WBS? | ومن أين أحصل على الـ WBS؟
die Mathe | الرياضيات (اختصار Mathematik) | m: Mathe ist mein Lieblingsfach. | الرياضيات مادتي المفضّلة.
das Jobcenter | مكتب العمل (يساعدك في إيجاد عمل ويصرف الإعانة) | m: Ich habe einen Termin beim Jobcenter. | لديّ موعد في مكتب العمل.
Türkisch | التركية (اللغة) | Meine Nachbarin spricht Türkisch. | جارتي تتحدث التركية.
reinkommen | يدخل (إلى الداخل) | Guten Tag! Bitte kommen Sie rein. | مرحبًا! تفضّل بالدخول.
die Kita | الحضانة | Mein Sohn geht in die Kita. | ابني يذهب إلى الحضانة.
vertraulich | سرّي (لن يعرف به أحد) | Die Beratung ist vertraulich. | الاستشارة سرّية.
~~~

## قول بصوتك

~~~speak
Mein Name ist Samir Haddad. Ich habe um zehn Uhr einen Termin. || اسمي سمير حداد. عندي ميعاد الساعة ١٠.
Ich bin seit acht Monaten in Deutschland. || أنا في ألمانيا من ٨ شهور.
Mein Sohn geht in die dritte Klasse. || ابني في تالتة.
In Ägypten war er zwei Jahre in der Schule. || في مصر كان في المدرسة سنتين.
Wir suchen eine günstige Wohnung. || بندوّر على شقة أرخص.
Können Sie mir mit dem Antrag helfen? || ممكن تساعديني في الطلب؟
~~~

## سمع: في مكتب الاستشارة

~~~hear
m: Guten Tag, mein Name ist Amir Saad. Ich bin seit zwei Jahren in Deutschland. Ich habe einen Brief vom Jobcenter bekommen. || نهارك سعيد، اسمي أمير سعد. أنا في ألمانيا من سنتين. جالي جواب من مكتب العمل (Jobcenter).
? Warum kommt Herr Saad? || الأستاذ سعد جاي ليه؟
- Er sucht eine Wohnung. || بيدوّر على شقة.
- Er hat eine Frage zu einem Brief. * || عنده سؤال عن جواب.
- Er möchte einen Deutschkurs machen. || عايز يعمل كورس ألماني.

f: Meine Tochter ist sieben Jahre alt. Sie geht in die erste Klasse. In Syrien war sie schon im Kindergarten. || بنتي عندها سبع سنين. في أولى ابتدائي. في سوريا كانت في الحضانة.
? In welche Klasse geht die Tochter? || البنت في سنة كام؟
- in die erste Klasse * || في أولى ابتدائي
- in die siebte Klasse || في سابعة
- in den Kindergarten || في الحضانة

f: Den Wohnberechtigungsschein bekommen Sie bei der Stadt. Bringen Sie bitte Ihren Ausweis und die Lohnabrechnungen mit. || تصريح السكن المدعوم (Wohnberechtigungsschein) بتاخده من البلدية. لو سمحت هات معاك بطاقتك وكشوف المرتب.
? Was soll der Mann mitbringen? || الراجل يجيب معاه إيه؟
- den Mietvertrag || عقد الإيجار
- den Ausweis und die Lohnabrechnungen * || البطاقة وكشوف المرتب
- die Zeugnisse || الشهادات
~~~

## إملا

~~~dictate
Ich bin seit acht Monaten in Deutschland.
f: In welche Klasse geht Ihr Sohn?
Wir suchen eine günstige Wohnung.
f: Was muss ich mitbringen?
~~~

## قراية: ورقة مكتب الاستشارة

~~~read Migrationsberatung für Erwachsene
Sie sind neu in Deutschland und haben Fragen? Wir helfen Ihnen! || إنت جديد في ألمانيا وعندك أسئلة؟ إحنا نساعدك!
Wir helfen bei: Briefen von Ämtern, Wohnung, Kita und Schule, Arbeit und Deutschkurs. || بنساعد في: جوابات المصالح، والسكن، والحضانة والمدرسة، والشغل، وكورس الألماني.
Die Beratung ist kostenlos und vertraulich. || الاستشارة ببلاش وسرية.
Sprechzeiten: Dienstag 9–12 Uhr (ohne Termin), Donnerstag 14–17 Uhr (nur mit Termin). || المواعيد: التلات ٩–١٢ (من غير ميعاد)، والخميس ٢–٥ (بميعاد بس).
Wir sprechen Deutsch, Englisch, Arabisch und Türkisch. || بنتكلم ألماني وإنجليزي وعربي وتركي.
? Die Beratung kostet zehn Euro. || الاستشارة بـ ١٠ يورو
- Richtig
- Falsch *
? Am Dienstag kann man ohne Termin kommen. || يوم التلات ممكن تيجي من غير ميعاد
- Richtig *
- Falsch
? In der Beratung spricht man nur Deutsch. || في الاستشارة بيتكلموا ألماني بس
- Richtig
- Falsch *
~~~

## فيديو: نظام المدارس في ألمانيا

~~~yt q8SKDsC-Cew The German School System (DW, Meet the Germans)
- **قبل ما تشغّله:** اكتب بالعربي ٣ أسئلة عندك عن مدرسة ولادك في ألمانيا.
- **وإنت بتتفرج:** اكتب أسامي المدارس اللي بتتقال ([[Grundschule]]…)، وكل واحدة لحد سنة كام.
- **بعده:** قارن بمدرسة في بلدك في ٣ جمل بالألماني ([[In Ägypten …]]، [[Bei uns …]]).
~~~`,
          deep: {
            why: R`مكتب الاستشارة من أهم الأماكن في أول سنين في ألمانيا: بيساعدك ببلاش في الجوابات والمدرسة والسكن. وعشان يساعدك لازم تعرف تعرّف بنفسك وتقول جاي ليه، وتجاوب على أسئلتهم عن ولادك. والإيجار من أكبر المصاريف، فلازم تعرف تسأل عن السكن الأرخص والمساعدة. ومنهج كورسات الاندماج بيطلب ده في 1.3 و 6.3 و 12.1.`,
            how: R`التعريف: الاسم والميعاد، ومنين، و [[seit]] + Dativ، ومع مين، وجاي ليه ([[Ich habe eine Frage zu …]]). عن الطفل: سنه، و [[in die … Klasse]]، ولغاته، وأحواله. عن مدرسته في بلدك: [[war]] و Perfekt ([[hat angefangen]]، [[hat gelernt]]). وللسكن: [[Wir suchen eine günstige Wohnung.]] و [[Wo bekomme ich einen WBS?]] و [[Bekomme ich Wohngeld?]] و [[Was muss ich mitbringen?]]. والترتيب مهم: عرّف نفسك وقول جاي ليه في أول دقيقة، وبعدين سيب الموظفة تسأل وجاوب بجمل قصيرة كاملة. ولو مفهمتش سؤال، اطلب تعيده أو تقوله بكلام تاني زي ما اتعلّمت في وحدة «Deutsch lernen». وهات معاك كل الجوابات والورق اللي عندك، حتى لو مش متأكد إنه مهم.`,
            when: R`لما يجيلك جواب مش فاهمه، أو تسجّل ولادك في المدرسة، أو تدوّر على شقة، أو الإيجار يبقى تقيل عليك.`,
            mistakes: R`- [[Ich bin in Deutschland seit acht Monate]]: [[seit]] + Dativ جمع ← [[seit acht Monaten]].
- [[Ich war seit acht Monaten in Deutschland]]: إنت لسه هنا، فالمضارع ← [[ich bin seit …]].
- [[Er geht in der dritten Klasse]]: حركة ← [[in die dritte Klasse]].
- تقول [[billig]] عن الشقة: مش غلط، بس [[günstig]] أحسن (billig ساعات معناها «رخيص ووحش»).
- تفتكر الـ WBS فلوس: هو ورقة بتسمحلك تأجّر شقة معينة، والفلوس هي الـ [[Wohngeld]].
- تدفع لموقع عشان يقدّم الطلب عنك: الطلب ببلاش في المصلحة، ومكتب الاستشارة بيساعدك ببلاش.`
          },
          try: R`اكتب ٦ جمل تعرّف بيهم نفسك في مكتب الاستشارة (اسم متخيّل لو حبيت)، وجملتين عن طفل (حقيقي أو متخيّل): في سنة كام، وكان بيدرس إيه في بلده. وبعدين اسأل سؤالين عن السكن. قولهم بصوت عالي.`,
          practice: [
            { lvl: 'سريع', t: R`**seit + كمّل:** (١) Ich bin seit ___ Jahr in Deutschland. (ein) (٢) Er wohnt seit drei ___ in Bonn. (Monat) (٣) Wir lernen seit zwei ___ Deutsch. (Woche) (٤) Sie arbeitet seit ___ Woche hier. (eine)`,
              done: R`الأربعة صح بالـ Dativ`,
              sol: R`~~~de
Ich bin seit einem Jahr in Deutschland.
Er wohnt seit drei Monaten in Bonn.
Wir lernen seit zwei Wochen Deutsch.
Sie arbeitet seit einer Woche hier.
~~~

**ليه:** [[seit]] دايمًا Dativ. [[das Jahr]] ← [[einem Jahr]]، و [[die Woche]] ← [[einer Woche]]. وفي الجمع الـ Dativ بيزوّد [[-n]] لو مش موجودة: [[Monate]] ← [[Monaten]]. أما [[Wochen]] فهي أصلًا بـ [[-n]]، فمفيش حاجة تتزود.` },
            { lvl: 'تطبيق', t: R`**جاوب عن ابنك:** ابنك متخيّل: Ali، ١١ سنة، في الصف الخامس، في ألمانيا من سنتين، بيتكلم عربي وألماني، بيحب الرياضة، والإنجليزي صعب عليه. جاوب على: (١) Wie alt ist Ihr Sohn? (٢) In welche Klasse geht er? (٣) Seit wann ist er in Deutschland? (٤) Welche Sprachen spricht er? (٥) Hat er Probleme in der Schule?`,
              done: R`٥ إجابات كاملة صح، و [[in die fünfte Klasse]] و [[seit zwei Jahren]]`,
              sol: R`~~~de
Er ist elf Jahre alt.
Er geht in die fünfte Klasse.
Er ist seit zwei Jahren in Deutschland.
Er spricht Arabisch und Deutsch.
Englisch ist schwer für ihn, aber er macht gern Sport.
~~~

**ليه:** [[in die fünfte Klasse]]: حركة ← Akkusativ، والترتيب [[fünfte]]. و [[seit zwei Jahren]] Dativ جمع. و [[schwer für ihn]] = صعب عليه ([[für]] + Akkusativ ← [[ihn]]). و [[aber]] بتربط جملتين والترتيب بعدها عادي.` },
            { lvl: 'تطبيق', t: R`**من المضارع للماضي:** ابنك بيحكي عن مدرسته في بلده. حوّل للماضي: (١) Ich bin in der Schule in Kairo. (٢) Die Schule fängt um acht Uhr an. (٣) In meiner Klasse sind vierzig Kinder. (٤) Ich lerne Englisch. (٥) Ich habe viele Freunde.`,
              done: R`الخمسة صح: [[war]]/[[waren]]/[[hatte]] أو Perfekt`,
              sol: R`~~~de
Ich war in der Schule in Kairo.
Die Schule hat um acht Uhr angefangen.
In meiner Klasse waren vierzig Kinder.
Ich habe Englisch gelernt.
Ich hatte viele Freunde.
~~~

**ليه:** [[sein]] و [[haben]] بيبقوا [[war]] و [[hatte]] (و [[waren]] مع الجمع: [[vierzig Kinder]]). والأفعال التانية في الكلام بتبقى Perfekt: [[hat … angefangen]] ([[anfangen]] بيتقسم، والـ [[ge]] في النص)، و [[habe … gelernt]].` },
            { lvl: 'تطبيق', t: R`**اقرا وجاوب:** «Wohngeld: Sie brauchen Hilfe für die Miete? Stellen Sie einen Antrag bei der Wohngeldstelle im Rathaus, Zimmer 104. Bringen Sie mit: Ausweis, Mietvertrag, Lohnabrechnungen der letzten drei Monate. Sprechzeiten: Mo, Mi 8–12 Uhr.» (١) Wo stellt man den Antrag? (٢) Was muss man mitbringen? (٣) Kann man am Dienstag kommen?`,
              done: R`٣ إجابات صح، والتالتة بـ [[nein]] وسبب`,
              sol: R`~~~de
Bei der Wohngeldstelle im Rathaus, in Zimmer 104. || في مكتب الـ Wohngeld في مبنى البلدية، أوضة ١٠٤.
Den Ausweis, den Mietvertrag und die Lohnabrechnungen von drei Monaten. || البطاقة، وعقد الإيجار، وكشوف المرتب بتاعة ٣ شهور.
Nein, nur am Montag und am Mittwoch. || لأ، الاتنين والأربع بس.
~~~

**ليه:** [[Stellen Sie einen Antrag bei …]] = قدّم الطلب في. و [[Bringen Sie mit:]] بعدها القايمة. و [[Mo, Mi]] = اختصار [[Montag]] و [[Mittwoch]]، فالتلات مش منهم. و [[der letzten drei Monate]] = آخر ٣ شهور.` },
            { lvl: 'تحدي', t: R`**مقابلة كاملة:** اكتب حوار (٨–١٠ سطور) في مكتب الاستشارة: إنت تعرّف بنفسك وتقول جاي ليه، والموظفة تسألك عن بنتك (السن، والفصل، والمدرسة في بلدك)، وبعدين تسأل عن سكن أرخص، وهي تقولك على الـ WBS وتجيب إيه.`,
              done: R`الحوار فيه التعريف بـ [[seit]]، وسؤالين على الأقل عن البنت بإجاباتهم، وجملة بالماضي عن مدرستها في بلدك، وسؤال عن السكن، و [[Was muss ich mitbringen?]] أو زيها`,
              sol: R`~~~de Beraterin=f Mona=f
Mona: Guten Tag. Mein Name ist Mona Saleh. Ich bin seit einem Jahr in Deutschland. || أهلًا. اسمي منى صالح. أنا في ألمانيا من سنة.
Mona: Ich habe eine Frage zur Schule und eine Frage zur Wohnung. || عندي سؤال عن المدرسة وسؤال عن الشقة.
Beraterin: Gern. Wie alt ist Ihre Tochter? || أكيد. بنتك عندها كام سنة؟
Mona: Sie ist acht Jahre alt und geht in die zweite Klasse. || عندها ٨ سنين وفي تانية.
Beraterin: War sie in Ägypten schon in der Schule? || كانت في مدرسة في مصر؟
Mona: Ja, ein Jahr. Sie hat Arabisch und Englisch gelernt. || آه، سنة. اتعلّمت عربي وإنجليزي.
Mona: Und unsere Wohnung ist sehr teuer. Gibt es günstige Wohnungen? || وشقتنا غالية جدًا. فيه شقق أرخص؟
Beraterin: Mit einem Wohnberechtigungsschein können Sie eine Sozialwohnung mieten. || بـ Wohnberechtigungsschein تقدري تأجّري Sozialwohnung.
Mona: Was muss ich mitbringen? || أجيب معايا إيه؟
Beraterin: Ihren Ausweis, den Mietvertrag und Ihre Lohnabrechnungen. || البطاقة، وعقد الإيجار، وكشوف المرتب.
~~~

**ليه كده:** الحوار ماشي بترتيب المقابلة الحقيقي: تعريف قصير وسبب الزيارة الأول، وبعدين الأسئلة واحد واحد. والكلام عن مدرسة البنت في مصر بالماضي ([[war]]، [[hat gelernt]]). و [[Gibt es günstige Wohnungen?]] سؤال عام مؤدب. و [[Was muss ich mitbringen?]] بيوفر عليك مشوار تاني. والأسامي متخيّلة.` },
          ],
          ref: [
            { t: "Rahmencurriculum für Integrationskurse: 1.3، 6.3، 12.1", url: "https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf" },
            { t: "Migrationsberatung für erwachsene Zugewanderte (MBE): unabhängig, kostenfrei, vertraulich", url: "https://www.migrationsberatung.org/" },
            { t: "Jugendmigrationsdienste (JMD)", url: "https://www.jugendmigrationsdienste.de/" },
            { t: "Familienportal: Wohngeld", url: "https://familienportal.de/familienportal/familienleistungen/weitere-leistungen/wohngeld" },
            { t: "DWDS: Wohnberechtigungsschein", url: "https://www.dwds.de/wb/Wohnberechtigungsschein" },
            { t: "DW: The German School System", url: "https://www.youtube.com/watch?v=q8SKDsC-Cew" },
          ],
        },
        {
          cmd: "Ich habe eine neue Adresse",
          title: "البنك: تكتب للبنك إن عنوانك اتغير، وتملا استمارة تحويل (Überweisung) خانة خانة، وتطلب ورق معلومات من البنك أو التأمين",
          pre: ["dea1/Ich würde gern ein Konto eröffnen", "dea1/Prüfung: formeller Brief, Hören Teil 3, Sprechen Teil 2"],
          desc: R`[[Ab dem 1. Juni wohne ich im Lindenweg 5.]] و [[Bitte ändern Sie meine Adresse.]] و [[Haben Sie Informationen zum Sparkonto?]]

لما تنقل، البنك والتأمين والشغل لازم يعرفوا عنوانك الجديد. هنا تكتب جواب قصير للبنك فيه الـ IBAN والعنوان القديم والجديد ومن إمتى. وتقرا فاتورة فيها «حوّل المبلغ ده على الحساب ده»، وتملا استمارة التحويل ([[Überweisung]]) صح خانة خانة. وتطلب من موظف البنك أو التأمين ورق معلومات ([[Flyer]]، [[Broschüre]]) وتسأل لو موجود بلغة تانية.`,
          teach: R`## الموقف

كريم نقل من شارع المحطة لشقة جديدة. مين لازم يعرف؟

| مين | ليه | إزاي |
|---|---|---|
| [[das Bürgeramt]] | التسجيل ([[ummelden]])، خلال أسبوعين | تروح بنفسك بميعاد |
| [[die Bank]] | الجوابات وكارت البنك الجديد | جواب، أو [[Online-Banking]] |
| [[die Krankenkasse]] | كارت التأمين والجوابات | جواب أو التطبيق بتاعهم |
| [[der Arbeitgeber]] | عقد الشغل وورق المرتب | إيميل أو ورقة لمكتب الموظفين |
| [[die Schule]] / [[die Kita]] | لو حصل حاجة للطفل | ورقة للمدرّسة |
| [[die Post]] | جوابات العنوان القديم توصلك الجديد ([[Nachsendeauftrag]]) | أونلاين أو في البوستة، بفلوس |

## جواب للبنك (Adressänderung)

(Rahmencurriculum 5.2: يبلّغ البنك كتابة بمعلومة مهمة زي تغيير العنوان.)

~~~text Adressänderung
Karim Hassan
Lindenweg 5
53111 Bonn

Stadtbank Bonn
Marktplatz 1
53111 Bonn

Bonn, 25.05.

Adressänderung
IBAN: DE00 1234 5678 9012 3456 78

Sehr geehrte Damen und Herren,

ab dem 1. Juni wohne ich im Lindenweg 5, 53111 Bonn.
Meine alte Adresse war: Bahnhofstraße 12, 53111 Bonn.
Bitte ändern Sie meine Adresse.

Mit freundlichen Grüßen
Karim Hassan
~~~

~~~de
Ab dem ersten Juni wohne ich im Lindenweg fünf. || من أول يونيو أنا ساكن في ليندنفيج ٥.
Meine alte Adresse war: Bahnhofstraße zwölf. || عنواني القديم كان: شارع المحطة ١٢.
Bitte ändern Sie meine Adresse. || من فضلكم غيّروا عنواني.
~~~

| الجزء | ليه |
|---|---|
| عنوانك فوق | البنك يعرف الجواب من مين |
| عنوان البنك تحته | زي أي جواب رسمي |
| المكان والتاريخ | على اليمين |
| سطر الموضوع ([[Adressänderung]]) | من غير «Betreff:»، وبالبنط العريض لو على الكمبيوتر |
| الـ IBAN | يلاقوا حسابك على طول |
| [[Sehr geehrte Damen und Herren,]] | مش عارف اسم الموظف |
| من إمتى، والقديم والجديد | ٣ جمل قصيرة |
| [[Mit freundlichen Grüßen]] + الإمضا | الختام الرسمي |

**ab dem 1. Juni:** [[ab]] = من (بداية حاجة وهتكمّل). وبيتقرا [[ab dem ersten Juni]].

**im ولا in der؟** على حسب الشارع: [[der Weg]] ← [[im Lindenweg]]، و [[die Straße]] ← [[in der Bahnhofstraße]]، و [[der Platz]] ← [[am Marktplatz]]. وفي العنوان المكتوب لوحده (فوق الجواب) من غير حروف خالص.

**أسهل طريقة:** بنوك كتير بتخليك تغيّر العنوان بنفسك في الـ [[Online-Banking]] أو التطبيق، تحت [[Persönliche Daten]] أو [[Meine Daten]]. لو مش لاقيها، الجواب ده بيمشي في أي بنك.

## استمارة التحويل (Überweisung)

جالك جواب من شركة الكهربا. فيه:

~~~read Stadtwerke Bonn: Ihre Rechnung
Rechnungsnummer: 4471-0825 || رقم الفاتورة
Betrag: 86,40 € || المبلغ: ٨٦٫٤٠ يورو
Bitte überweisen Sie den Betrag bis zum 15. Mai auf unser Konto: || من فضلك حوّل المبلغ لحد ١٥ مايو على حسابنا:
Stadtwerke Bonn, IBAN: DE00 3805 0000 0001 2345 67 || المستلم ورقم حسابه
Verwendungszweck: Rechnungsnummer 4471-0825 || سبب الدفع: رقم الفاتورة
? Karim muss 86,40 € bezahlen. || كريم لازم يدفع ٨٦٫٤٠ يورو
- Richtig *
- Falsch
? Karim kann bis Ende Mai bezahlen. || كريم يقدر يدفع لحد آخر مايو
- Richtig
- Falsch *
? Beim Verwendungszweck schreibt Karim die Rechnungsnummer. || في سبب الدفع كريم يكتب رقم الفاتورة
- Richtig *
- Falsch
~~~

ودي استمارة التحويل الورق في البنك (ونفس الخانات في الـ Online-Banking). (Rahmencurriculum 5.2: يملا استمارات الدفع المهمة.)

~~~text SEPA-Überweisung
Angaben zum Zahlungsempfänger: Name, Vorname/Firma
  S T A D T W E R K E   B O N N
IBAN
  D E 0 0 3 8 0 5 0 0 0 0 0 0 0 1 2 3 4 5 6 7
BIC des Kreditinstituts (8 oder 11 Stellen)
  (leer)
Betrag: Euro, Cent
  8 6 , 4 0
Verwendungszweck
  R E C H N U N G S N U M M E R   4 4 7 1 - 0 8 2 5
Angaben zum Kontoinhaber/Zahler: Name, Vorname/Firma, Ort
  H A S S A N ,   K A R I M ,   B O N N
IBAN
  D E 0 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8
Datum              Unterschrift(en)
  10.05.             K. Hassan
~~~

| الخانة | معناها | تكتب فيها |
|---|---|---|
| [[Zahlungsempfänger]] | اللي هياخد الفلوس | اسم الشركة أو الشخص |
| [[IBAN]] (الأولى) | حساب اللي هياخد الفلوس | من الفاتورة، حرف حرف |
| [[BIC]] | كود البنك | جوه أوروبا غالبًا مش لازم، سيبها فاضية لو الاستمارة بتقول كده |
| [[Betrag: Euro, Cent]] | المبلغ | بالفاصلة: [[86,40]] |
| [[Verwendungszweck]] | سبب الدفع | رقم الفاتورة أو رقم العميل أو [[Miete Mai]] |
| [[Kontoinhaber/Zahler]] | صاحب الحساب اللي هيدفع | إنت: الاسم والمدينة |
| [[IBAN]] (التانية) | حسابك إنت | من كارت البنك أو التطبيق |
| [[Datum, Unterschrift]] | التاريخ والإمضا | زي إمضتك في البنك |

**قواعد الاستمارة الورق:** حروف كبيرة ([[Großbuchstaben]]) وحرف واحد في كل مربع. والمبلغ بفاصلة مش نقطة: [[86,40]]. والـ IBAN الألماني ٢٢ حرف ورقم، وبيبدأ بـ [[DE]].

**خلي بالك:** راجع الـ IBAN مرتين قبل ما تمضي: التحويل بيمشي في يوم أو اتنين، ورجوعه مش سهل. وفي الـ Online-Banking بتأكّد التحويل بـ [[TAN]] (رقم بيوصلك على التطبيق). ومحدش من البنك هيطلب منك الـ TAN أو الـ PIN في التليفون أو الإيميل أبدًا.

~~~de
Ich möchte eine Rechnung bezahlen. || عايز أدفع فاتورة.
Beim Verwendungszweck schreibe ich die Rechnungsnummer. || في سبب الدفع بكتب رقم الفاتورة.
Ich überweise die Miete jeden Monat. || بحوّل الإيجار كل شهر.
Können Sie mir mit der Überweisung helfen? || ممكن تساعدني في التحويل؟
~~~

## ورق معلومات من البنك أو التأمين

(Rahmencurriculum 5.4: يطلب من موظف البنك أو التأمين ورق معلومات.)

~~~de Bankangestellter=m Karim=m
Karim: Guten Tag. Ich möchte ein Sparkonto für meine Tochter eröffnen. Haben Sie Informationen dazu? || أهلًا. عايز أفتح حساب توفير لبنتي. عندكم معلومات عنه؟
Bankangestellter: Ja, natürlich. Hier ist ein Flyer zum Sparkonto. || آه طبعًا. ده Flyer عن حساب التوفير.
Karim: Danke. Gibt es den Flyer auch auf Englisch? || شكرًا. فيه الـ Flyer ده بالإنجليزي كمان؟
Bankangestellter: Ja, hier, bitte. Auf Arabisch haben wir ihn leider nicht. || آه، اتفضل. بالعربي للأسف مش عندنا.
Karim: Kein Problem. Kann ich den Flyer mitnehmen? || مفيش مشكلة. ممكن آخد الـ Flyer معايا؟
Bankangestellter: Natürlich. Haben Sie noch Fragen? || طبعًا. عندك أسئلة تانية؟
Karim: Ja. Ich brauche auch eine Haftpflichtversicherung. Haben Sie Informationen zur Versicherung? || آه. أنا محتاج كمان تأمين Haftpflicht. عندكم معلومات عن التأمين؟
Bankangestellter: Ja, hier ist eine Broschüre. Sie können auch einen Termin bei unserem Berater machen. || آه، دي Broschüre. وممكن تاخد ميعاد مع المستشار بتاعنا.
~~~

| عايز | تقول |
|---|---|
| معلومات عن حاجة | [[Haben Sie Informationen zum Sparkonto?]] / [[zur Versicherung?]] |
| ورقة معينة | [[Haben Sie einen Flyer / eine Broschüre zu …?]] |
| بلغة تانية | [[Gibt es das auch auf Englisch / auf Arabisch?]] |
| تاخدها معاك | [[Kann ich das mitnehmen?]] |
| بالإيميل | [[Können Sie mir die Informationen per E-Mail schicken?]] |
| تقرا في البيت الأول | [[Ich lese das zu Hause und komme dann wieder.]] |

[[zum]] = [[zu dem]] (للمذكر والمحايد: [[das Konto]] ← [[zum Konto]])، و [[zur]] = [[zu der]] (للمؤنث: [[die Versicherung]] ← [[zur Versicherung]]).

[[die Haftpflichtversicherung]] = تأمين بيدفع لو إنت كسرت أو بوّظت حاجة لحد تاني (زي موبايل صاحبك أو مية نزلت عند الجيران). ده تأمين ناس كتير في ألمانيا بتعمله. و**اقرا الورق في البيت قبل ما تمضي على أي عقد**: محدش يقدر يجبرك تمضي في نفس اليوم.

## الكلمات

~~~words البنك والعنوان
die Adressänderung, die Adressänderungen | تغيير العنوان | Ich schreibe der Bank eine Adressänderung. | أكتب للبنك أنني غيّرتُ عنواني.
ändern | يغيّر | Bitte ändern Sie meine Adresse. | من فضلك غيّر عنواني.
die Überweisung, die Überweisungen | التحويل البنكي | Ich mache eine Überweisung. | أقوم بتحويل بنكي.
der Kontoinhaber, die Kontoinhaber | صاحب الحساب | Der Kontoinhaber unterschreibt die Überweisung. | صاحب الحساب يوقّع على التحويل.
die IBAN, die IBANs | رقم الحساب الدولي | Wie ist Ihre IBAN? | ما رقم حسابك الدولي؟
der Verwendungszweck, die Verwendungszwecke | سبب الدفع | Beim Verwendungszweck steht die Rechnungsnummer. | في خانة سبب الدفع يُكتب رقم الفاتورة.
die Rechnungsnummer, die Rechnungsnummern | رقم الفاتورة | Beim Verwendungszweck steht die Rechnungsnummer. | في خانة سبب الدفع يُكتب رقم الفاتورة.
die Versicherung, die Versicherungen | التأمين | Ich brauche eine Versicherung. | أحتاج إلى تأمين.
der Flyer, die Flyer | نشرة إعلانية صغيرة | Hier ist ein Flyer zum Sparkonto. | تفضّل، هذه نشرة عن حساب التوفير.
die Broschüre, die Broschüren | كتيّب معلومات | Kann ich die Broschüre mitnehmen? | هل يمكنني أن آخذ الكتيّب معي؟
~~~

## كلمات زيادة: من جمل الدرس

الكلمات دي جت في جمل الدرس ومكانش ليها كارت. دوس ▶ تسمع الكلمة، و 🐢 تسمعها أبطأ.

~~~words من جمل الدرس
die Stadtwerke | شركة المرافق في المدينة (الماء والكهرباء والغاز) | m: Die Stadtwerke schicken die Rechnung. | شركة المرافق تُرسل الفاتورة.
dazu | عن ذلك (معه) | Haben Sie Informationen dazu? | هل لديكم معلومات عن ذلك؟
der Berater | المستشار. وللمرأة: die Beraterin | m: Der Berater hilft Ihnen gern. | سيساعدك المستشار بكل سرور.
zurückkommen | يعود | m: Ich komme um sechs zurück. | سأعود في الساعة ٦.
leer | فارغ | m: Mein Akku ist leer. | بطاريتي فارغة.
~~~

## قول بصوتك

~~~speak
Ab dem ersten Juni wohne ich im Lindenweg fünf. || من أول يونيو أنا ساكن في ليندنفيج ٥.
Bitte ändern Sie meine Adresse. || من فضلكم غيّروا عنواني.
Beim Verwendungszweck schreibe ich die Rechnungsnummer. || في سبب الدفع بكتب رقم الفاتورة.
Haben Sie Informationen zum Sparkonto? || عندكم معلومات عن حساب التوفير؟
Gibt es den Flyer auch auf Englisch? || فيه الـ Flyer ده بالإنجليزي كمان؟
~~~

## سمع: البنك على التليفون

~~~hear
m: Guten Tag, Herr Hassan, hier ist die Stadtbank Bonn. Ihre neue Bankkarte ist da. Sie können sie ab Montag am Schalter abholen. Bitte bringen Sie Ihren Ausweis mit. || نهارك سعيد يا أستاذ حسن، معاك بنك مدينة بون. كارت البنك الجديد بتاعك وصل. تقدر تستلمه من يوم الإتنين من الشباك. لو سمحت هات معاك بطاقتك.
? Was soll Herr Hassan mitbringen? || الأستاذ حسن يجيب معاه إيه؟
- seine alte Karte || الكارت القديم بتاعه
- seinen Ausweis * || بطاقته
- seine PIN || الـ PIN بتاعه

f: Ihre Überweisung ist leider zurückgekommen. Die IBAN war falsch. Bitte überweisen Sie das Geld noch einmal. || التحويل بتاعك للأسف رجع. الـ IBAN كان غلط. لو سمحت حوّل الفلوس تاني.
? Was war das Problem? || المشكلة كانت إيه؟
- Der Betrag war zu hoch. || المبلغ كان كبير أوي.
- Die IBAN war falsch. * || الـ IBAN كان غلط.
- Das Konto ist leer. || الحساب فاضي.

m: Den Flyer zur Versicherung haben wir auf Deutsch, Englisch und Türkisch. Auf Arabisch gibt es ihn im Internet. || منشور التأمين عندنا بالألماني والإنجليزي والتركي. بالعربي موجود على الإنترنت.
? Wo gibt es den Flyer auf Arabisch? || الـ Flyer بالعربي فين؟
- in der Bank || في البنك
- im Internet * || على الإنترنت
- es gibt ihn nicht auf Arabisch || مش موجود بالعربي
~~~

## إملا

~~~dictate
Ich habe eine neue Adresse.
f: Bitte ändern Sie meine Adresse.
Ich überweise die Miete jeden Monat.
f: Kann ich den Flyer mitnehmen?
~~~`,
          deep: {
            why: R`أي جواب أو كارت بنك بيروح على عنوانك القديم بيضيع، ولو البنك مش عارف عنوانك ممكن الحساب يتقفل أو الجوابات المهمة متوصلش. والفواتير والإيجار والمدرسة كلهم بيتدفعوا بتحويل، فلازم تعرف تملا التحويل صح من غير غلط. ومنهج كورسات الاندماج بيطلب في 5.2 إنك تبلّغ البنك كتابة وتملا استمارة التحويل، وفي 5.4 إنك تطلب ورق معلومات.`,
            how: R`الجواب: عنوانك، والبنك، والتاريخ، و [[Adressänderung]]، والـ IBAN، و [[Sehr geehrte Damen und Herren]]، و [[ab dem …]] + الجديد، و [[Meine alte Adresse war …]]، و [[Bitte ändern Sie meine Adresse.]]. التحويل: من الفاتورة خد المستلم والـ IBAN والمبلغ ورقم الفاتورة، وحطهم في خاناتهم بحروف كبيرة، وبعدين بياناتك إنت والتاريخ والإمضا. المعلومات: [[Haben Sie Informationen zum/zur …?]] و [[Gibt es das auch auf …?]] و [[Kann ich das mitnehmen?]].`,
            when: R`لما تعزّل، ولما تيجيلك فاتورة أو تدفع الإيجار أو فلوس رحلة المدرسة، ولما تفكر تفتح حساب أو تعمل تأمين.`,
            mistakes: R`- تكتب المبلغ بنقطة [[86.40]]: في ألمانيا الفاصلة ← [[86,40]].
- تنسى الـ [[Verwendungszweck]]: الشركة مش هتعرف الفلوس دي لأنهي فاتورة.
- تحط الـ IBAN بتاعك في خانة المستلم: الأولى للي هياخد، والتانية ليك.
- [[Ab 1. Juni wohne ich in Lindenweg 5]]: [[der Weg]] ← [[im Lindenweg]].
- [[Meine alte Adresse ist …]]: خلاص مبقتش، فـ [[war]].
- [[Haben Sie Informationen zu dem Versicherung?]]: [[die Versicherung]] ← [[zur]].
- تقول الـ TAN أو الـ PIN لحد في التليفون: البنك عمره ما بيطلبهم كده.`
          },
          try: R`اكتب جواب تغيير العنوان لبنكك (بيانات متخيّلة)، واملا استمارة تحويل لفاتورة تليفون: المستلم [[Telefon Plus GmbH]]، والمبلغ ٢٩٫٩٩ يورو، ورقم العميل ٥٥٠٢١٨. وبعدين قول بصوت عالي ٣ جمل تطلب بيهم ورق معلومات.`,
          practice: [
            { lvl: 'سريع', t: R`**الخانة دي فيها إيه؟** وصّل: (١) Zahlungsempfänger (٢) Betrag (٣) Verwendungszweck (٤) Kontoinhaber (٥) Unterschrift ← (أ) Miete Juni, Wohnung 3 (ب) Karim Hassan, Bonn (ج) Hausverwaltung Meyer (د) 650,00 (هـ) K. Hassan`,
              done: R`الخمسة صح`,
              sol: R`**(١) ← (ج)، (٢) ← (د)، (٣) ← (أ)، (٤) ← (ب)، (٥) ← (هـ).**

**ليه:** [[Zahlungsempfänger]] اللي هياخد الفلوس: شركة إدارة العمارة. و [[Betrag]] المبلغ بالفاصلة. و [[Verwendungszweck]] ليه بتدفع: إيجار يونيو لشقة رقم ٣. و [[Kontoinhaber]] إنت صاحب الحساب ومدينتك. و [[Unterschrift]] إمضتك.` },
            { lvl: 'تطبيق', t: R`**im، in der ولا am؟** (١) Ich wohne ___ Gartenstraße 4. (٢) Wir wohnen ___ Rosenweg 9. (٣) Die Bank ist ___ Marktplatz. (٤) Meine Tochter wohnt ___ Bergstraße. (٥) Das Büro ist ___ Kirchweg 2.`,
              done: R`الخمسة صح وعارف ليه`,
              sol: R`~~~de
Ich wohne in der Gartenstraße 4.
Wir wohnen im Rosenweg 9.
Die Bank ist am Marktplatz.
Meine Tochter wohnt in der Bergstraße.
Das Büro ist im Kirchweg 2.
~~~

**ليه:** آخر جزء في اسم الشارع بيحدد: [[die Straße]] مؤنث ← [[in der]]، و [[der Weg]] مذكر ← [[im]] ([[in dem]]). و [[der Platz]] ميدان مفتوح، فبنقول [[am]] ([[an dem]]): على الميدان.` },
            { lvl: 'تطبيق', t: R`**املا التحويل:** فاتورة الحضانة: «Kita Sonnenschein, IBAN DE00 3705 0198 0000 1122 33. Elternbeitrag Juni: 120,00 €. Verwendungszweck: Kind Nour Saleh, Juni.» إنتِ Mona Saleh من Köln، والـ IBAN بتاعك DE00 1234 5678 9012 3456 78.`,
              done: R`كل الخانات في مكانها، والمبلغ بالفاصلة، والـ IBAN التاني بتاعك، والتاريخ والإمضا`,
              sol: R`~~~text Überweisung
Zahlungsempfänger:   KITA SONNENSCHEIN
IBAN:                DE00 3705 0198 0000 1122 33
BIC:                 (leer)
Betrag:              120,00
Verwendungszweck:    KIND NOUR SALEH, JUNI
Kontoinhaber:        SALEH, MONA, KÖLN
IBAN:                DE00 1234 5678 9012 3456 78
Datum, Unterschrift: 28.05., M. Saleh
~~~

**ليه:** كل حاجة من الفاتورة راحت في خانتها: الحضانة مستلم، والـ IBAN بتاعها في الخانة الأولى. والـ BIC فاضية لأن التحويل جوه ألمانيا. و [[120,00]] بالفاصلة. والـ [[Verwendungszweck]] زي ما الحضانة طلبته بالظبط، عشان يعرفوا الفلوس دي لأنهي طفل وأنهي شهر. وبعدين بياناتك والـ IBAN بتاعك والتاريخ قبل آخر ميعاد. والبيانات متخيّلة.` },
            { lvl: 'تطبيق', t: R`**اطلب المعلومات:** إنت في شركة تأمين. اكتب ٤ جمل: (١) عايز معلومات عن تأمين العربية ([[die Autoversicherung]]). (٢) تسأل لو فيه كتيّب بالإنجليزي. (٣) عايز تاخده البيت. (٤) عايزهم يبعتوا المعلومات بالإيميل.`,
              done: R`٤ جمل صح، و [[zur Autoversicherung]] صح`,
              sol: R`~~~de
Haben Sie Informationen zur Autoversicherung?
Gibt es die Broschüre auch auf Englisch?
Kann ich die Broschüre mitnehmen?
Können Sie mir die Informationen per E-Mail schicken?
~~~

**ليه:** [[die Autoversicherung]] مؤنث (آخر كلمة [[die Versicherung]] هي اللي بتحدد) ← [[zur]]. و [[die Broschüre]] مؤنث فـ [[die]] في السؤال والإجابة. و [[per E-Mail]] = بالإيميل، من غير أداة.` },
            { lvl: 'تحدي', t: R`**جوابين:** إنتِ Layla Farouk، عزّلتي من [[Schillerstraße 8, 04109 Leipzig]] لـ [[Am Park 3, 04105 Leipzig]] من ١ سبتمبر. (١) اكتبي جواب للبنك ([[Sparkasse Leipzig]] متخيّلة، الـ IBAN متخيّل). (٢) اكتبي جواب للتأمين الصحي (فيه رقم التأمين [[A123456789]] بدل الـ IBAN، وتطلبي كارت جديد بالعنوان الجديد).`,
              done: R`جوابين بكل الأجزاء، و [[ab dem 1. September]]، و [[war]] للقديم، وفي التاني طلب الكارت بـ [[Bitte schicken Sie mir …]]`,
              sol: R`~~~text (1) An die Bank
Layla Farouk
Am Park 3
04105 Leipzig

Sparkasse Leipzig
Leipzig, 20.08.

Adressänderung
IBAN: DE00 8605 5592 0000 4455 66

Sehr geehrte Damen und Herren,
ab dem 1. September wohne ich Am Park 3, 04105 Leipzig.
Meine alte Adresse war: Schillerstraße 8, 04109 Leipzig.
Bitte ändern Sie meine Adresse.
Mit freundlichen Grüßen
Layla Farouk
~~~

~~~text (2) An die Krankenkasse
Layla Farouk
Am Park 3
04105 Leipzig

Leipzig, 20.08.

Adressänderung
Versichertennummer: A123456789

Sehr geehrte Damen und Herren,
ab dem 1. September wohne ich Am Park 3, 04105 Leipzig.
Meine alte Adresse war: Schillerstraße 8, 04109 Leipzig.
Bitte ändern Sie meine Adresse und schicken Sie mir eine neue Versichertenkarte.
Mit freundlichen Grüßen
Layla Farouk
~~~

**ليه كده:** الجوابين نفس الهيكل، والفرق في السطر اللي تحت الموضوع: البنك بيدوّر بالـ IBAN، والتأمين بالـ [[Versichertennummer]]. وفي التاني طلب زيادة بـ [[schicken Sie mir …]] لأن الكارت عليه العنوان. و [[wohne ich Am Park 3]]: لما اسم الشارع نفسه فيه حرف جر ([[Am Park]]) بتكتبه زي ما هو ومتزودش حاجة. والبيانات كلها متخيّلة.` },
          ],
          ref: [
            { t: "Rahmencurriculum für Integrationskurse: 5.2 (Bankgeschäfte)، 5.4 (Versicherungen)", url: "https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf" },
            { t: "DWDS: Verwendungszweck", url: "https://www.dwds.de/wb/Verwendungszweck" },
            { t: "DWDS: Überweisung", url: "https://www.dwds.de/wb/%C3%9Cberweisung" },
          ],
        },
        {
          cmd: "Bitte Schutzbrille tragen!",
          title: "في الشغل: تفهم يافطات الأمان من لونها وشكلها وتعليمات المكنة، وتقرا قايمة العِدّة والخامات والكميات، وتملا checklist أو ورقة متابعة",
          pre: ["dea1/Hier darf man nicht rauchen", "dea1/Rufen Sie bitte an!", "dea1/Was kostet das?"],
          desc: R`[[Schutzbrille tragen!]] و [[Wir brauchen drei Eimer Farbe und zwei Rollen Klebeband.]] و [[Ich habe alles erledigt.]]

أول يوم في ورشة أو مخزن أو مطبخ: يافطات في كل حتة. هنا تعرف نوع اليافطة من لونها وشكلها قبل ما تقرا الكلام، وتفهم التعليمات اللي على المكن (المصدر في آخر الجملة). وتقرا قايمة الشغل: إيه العِدّة ([[Werkzeug]]) والخامات ([[Material]]) وكام من كل حاجة. وفي آخر الوردية تملا checklist أو ورقة متابعة: إيه اللي خلص، وإمتى، وإمضتك.`,
          teach: R`## الموقف

عمر أول يوم في ورشة نجارة. المعلّم ([[der Meister]]) بيلففه في المكان. (Rahmencurriculum 2.1: يفهم أهم حاجة في تعليمات الأمان في الشغل لو فيها صور.)

~~~de Meister=m Omar=m
Meister: Hier in der Werkstatt tragen Sie immer Sicherheitsschuhe. || هنا في الورشة بتلبس جزمة الأمان على طول.
Omar: Okay. Und was bedeutet das blaue Schild? || ماشي. واليافطة الزرقا دي معناها إيه؟
Meister: An der Säge brauchen Sie eine Schutzbrille und einen Gehörschutz. || عند المنشار محتاج نضارة حماية وسماعات حماية للودن.
Omar: Muss ich auch Handschuhe tragen? || لازم ألبس جوانتي كمان؟
Meister: Ja, bei der Arbeit mit Holz immer. || آه، في شغل الخشب على طول.
Meister: Hier ist der Notausgang, und dort hängt der Feuerlöscher. || هنا مخرج الطوارئ، وهناك طفاية الحريق متعلقة.
Meister: Der Erste-Hilfe-Kasten ist neben der Tür. || شنطة الإسعافات الأولية جنب الباب.
Omar: Alles klar. Und wo ist die Sammelstelle? || تمام. ونقطة التجمع فين؟
Meister: Draußen auf dem Parkplatz. || برّه في الجراج.
~~~

## اليافطات: اللون والشكل بيقولولك الأول

يافطات الأمان في ألمانيا (وفي أوروبا كلها) ليها ٥ أنواع، وكل نوع ليه لون وشكل. فلو مش فاهم الكلمة، اللون والشكل بيقولولك النوع:

| الشكل واللون | النوع | معناها | أمثلة |
|---|---|---|---|
| 🔵 دايرة زرقا | [[Gebot]] | **لازم** تعمل كده | [[Schutzbrille tragen]]، [[Gehörschutz tragen]]، [[Handschuhe tragen]]، [[Sicherheitsschuhe tragen]]، [[Helm tragen]] |
| 🚫 دايرة حمرا عليها خط | [[Verbot]] | **ممنوع** | [[Rauchen verboten]]، [[Kein Trinkwasser]]، [[Zutritt für Unbefugte verboten]] |
| ⚠️ مثلث أصفر | [[Warnung]] | **خلي بالك**، فيه خطر | [[Vorsicht, Stromschlag]]، [[Rutschgefahr]]، [[Heiße Oberfläche]] |
| 🟩 مستطيل أخضر | [[Rettung]] | **النجاة والإسعاف** | [[Notausgang]]، [[Erste Hilfe]]، [[Sammelstelle]] |
| 🟥 مربع أحمر | [[Brandschutz]] | **أدوات الحريق** | [[Feuerlöscher]]، [[Brandmelder]] |

وعلى اليافطة الزرقا الكلام الرسمي ساعات بيبقى [[Augenschutz benutzen]] بدل [[Schutzbrille tragen]]، و [[Fußschutz benutzen]] بدل [[Sicherheitsschuhe tragen]]: نفس المعنى. والقواعد دي اسمها [[ASR A1.3]] في ألمانيا، وصاحب الشغل لازم يشرحهالك ويديك أدوات الحماية.

~~~de
Hier muss ich eine Schutzbrille tragen. || هنا لازم ألبس نضارة حماية.
Hier darf man nicht rauchen. || هنا ممنوع التدخين.
Vorsicht! Der Boden ist nass. || خلي بالك! الأرض مبلولة.
Das ist kein Trinkwasser. || دي مش مية شرب.
Im Notfall gehen wir zur Sammelstelle. || في الطوارئ بنروح نقطة التجمع.
~~~

## التعليمات على المكنة: المصدر في الآخر

جنب كل مكنة ورقة تعليمات ([[Betriebsanweisung]]). والتعليمات دي مش مكتوبة بالأمر ([[Setzen Sie …]])، مكتوبة **بالمصدر في آخر الجملة** ومن غير فاعل: أقصر وأسرع في القراية. (Rahmencurriculum 2.1: يفهم تعليمات الأمان.)

~~~read Betriebsanweisung: Kreissäge
Vor der Arbeit: Schutzbrille und Gehörschutz aufsetzen. || قبل الشغل: البس النضارة وسماعات الودن.
Die Säge nur mit Schutzhaube benutzen. || استخدم المنشار بالغطا بس.
Nie mit den Händen in die laufende Säge greifen. || عمرك ما تحط إيدك في المنشار وهو شغال.
Nach der Arbeit: Säge ausschalten und Stecker ziehen. || بعد الشغل: اقفل المنشار وشيل الفيشة.
Bei einem Unfall: Säge sofort ausschalten, Erste Hilfe leisten und den Meister rufen. || لو حصلت حادثة: اقفل المنشار على طول، واعمل إسعافات أولية، ونادي المعلّم.
? Man kann ohne Schutzhaube mit der Säge arbeiten. || ممكن تشتغل بالمنشار من غير الغطا
- Richtig
- Falsch *
? Nach der Arbeit zieht man den Stecker. || بعد الشغل بتشيل الفيشة
- Richtig *
- Falsch
? Bei einem Unfall ruft man zuerst die Kollegen an. || لو حصلت حادثة أول حاجة تكلّم الزمايل
- Richtig
- Falsch *
~~~

| التعليمات (مصدر) | الأمر بـ Sie |
|---|---|
| [[Schutzbrille aufsetzen.]] | [[Setzen Sie die Schutzbrille auf.]] |
| [[Säge ausschalten.]] | [[Schalten Sie die Säge aus.]] |
| [[Nicht rauchen.]] | [[Rauchen Sie nicht.]] |

الاتنين نفس المعنى. والفعل اللي بيتقسم بيفضل **حتة واحدة** في المصدر ([[aufsetzen]]، [[ausschalten]]).

## قايمة العِدّة والخامات والكميات

عمر بيروح يدهن مكتب مع زميله. المعلّم سايبله القايمة دي. (Rahmencurriculum 2.1: يفهم معلومة مكتوبة بسيطة عن العِدّة والخامات والكميات.)

~~~read Auftrag: Büro streichen, Raum 12, Montag 8 Uhr
Material: 3 Eimer Farbe (weiß, je 10 Liter), 2 Rollen Klebeband, 1 Packung Abdeckfolie. || الخامات: ٣ جرادل بوية (أبيض، كل واحد ١٠ لتر)، و ٢ بكرة لزق، وباكو نايلون تغطية.
Werkzeug: 2 Farbrollen, 3 Pinsel, 1 Leiter. || العِدّة: ٢ رولة دهان، و ٣ فُرش، وسلّم.
Das Material ist im Lager, Regal 4. Die Leiter steht in der Garage. || الخامات في المخزن، الرف ٤. والسلّم في الجراج.
Bitte zuerst den Boden mit Folie abdecken. || غطّي الأرض بالنايلون الأول.
? Sie brauchen insgesamt 30 Liter Farbe. || محتاجين ٣٠ لتر بوية في المجموع
- Richtig *
- Falsch
? Die Leiter ist im Lager. || السلّم في المخزن
- Richtig
- Falsch *
? Zuerst streichen sie die Wände. || أول حاجة يدهنوا الحيطان
- Richtig
- Falsch *
~~~

**ليه الإجابات كده:** (١) [[3 Eimer, je 10 Liter]] = ٣ × ١٠ = ٣٠. و [[je]] = كل واحد. (٢) [[Die Leiter steht in der Garage]]. (٣) [[zuerst den Boden … abdecken]]: الأرض الأول.

**الكميات بعد الرقم:** دي قاعدة مهمة في الشغل والسوق:

| النوع | بعد رقم أكبر من ١ | أمثلة |
|---|---|---|
| وحدات القياس المذكرة والمحايدة | **مفرد** | [[zwei Liter]]، [[zehn Meter]]، [[drei Kilo]]، [[fünf Stück]] |
| العلب والأوعية المؤنثة | **جمع** | [[zwei Rollen]]، [[drei Packungen]]، [[vier Flaschen]]، [[zwei Dosen]] |
| [[der Eimer]] | الجمع زي المفرد | [[ein Eimer]]، [[drei Eimer]] |

وبعد الكمية الحاجة نفسها **من غير أداة ومن غير «من»**: [[drei Eimer Farbe]] (مش [[drei Eimer von Farbe]])، و [[zwei Rollen Klebeband]].

| العِدّة ([[das Werkzeug]]) | الخامات ([[das Material]]) |
|---|---|
| [[der Hammer]] الشاكوش | [[die Farbe]] البوية |
| [[der Schraubenzieher]] المفك | [[die Schraube]] المسمار القلاووظ |
| [[die Bohrmaschine]] الشنيور | [[der Nagel]] المسمار |
| [[die Säge]] المنشار | [[das Holz]] الخشب |
| [[die Leiter]] السلّم | [[das Kabel]] السلك |
| [[der Pinsel]] الفرشة | [[das Klebeband]] شريط اللزق |

~~~de Kollege=m Omar=m
Kollege: Haben wir alles? || معانا كل حاجة؟
Omar: Fast. Drei Eimer Farbe sind da, aber wir haben nur eine Rolle Klebeband. || تقريبًا. التلات جرادل البوية موجودين، بس معانا بكرة لزق واحدة بس.
Kollege: Wir brauchen zwei. Kannst du noch eine Rolle aus dem Lager holen? || إحنا محتاجين اتنين. ممكن تجيب بكرة كمان من المخزن؟
Omar: Klar, mache ich. || أكيد، حاضر.
~~~

## الـ checklist وورقة المتابعة

في شغل كتير بتملا ورقة كل يوم: إيه اللي اتعمل، وإمتى، ومين عمله. ده بيبقى في المطابخ (النضافة ودرجة حرارة التلاجة)، والمخازن، وشركات النضافة، والمستشفيات. (Rahmencurriculum 2.2: يملا checklist أو استمارة متابعة بسيطة.)

~~~text Reinigungsplan Küche, Woche 12
Aufgabe                    Mo      Di      Mi      Do      Fr
Kühlschrank (max. 7 °C)    4 °C    5 °C
Arbeitsflächen putzen      ✓ OH    ✓ OH
Boden wischen              ✓ OH    ✓ LM
Müll rausbringen           ✓ OH    ✗
Bemerkung: Di: Müll nicht abgeholt, Container voll. Seife fehlt.
~~~

| في الورقة | معناها | تكتب إيه |
|---|---|---|
| [[Aufgabe]] | المهمة | (مكتوبة جاهزة) |
| ✓ / [[erledigt]] | خلصت | علامة ✓ |
| ✗ / [[nicht erledigt]] | مخلصتش | علامة ✗ والسبب في الملاحظة |
| [[Kürzel]] | أول حروف اسمك | [[OH]] = Omar Hassan |
| [[Uhrzeit]] | الساعة | [[16:30]] |
| [[Temperatur]] | درجة الحرارة | [[4 °C]] (بيتقرا [[vier Grad]]) |
| [[Bemerkung]] | ملاحظة | جملة قصيرة: [[Seife fehlt.]]، [[Licht kaputt.]] |
| [[Unterschrift]] | الإمضا | في الآخر، لو مطلوبة |

**الملاحظة بتتكتب قصيرة جدًا:** من غير فاعل أو من غير فعل كتير: [[Seife fehlt.]] و [[Licht im Lager kaputt.]] و [[Container voll.]]. المهم اللي بعدك يفهم المشكلة في ثانية.

~~~de
Ich habe alles erledigt. || خلّصت كل حاجة.
Der Müll ist noch nicht erledigt, der Container ist voll. || الزبالة لسه، الصندوق مليان.
Im Kühlschrank sind vier Grad. || التلاجة أربع درجات.
Ich schreibe es in die Bemerkung. || هكتبها في الملاحظة.
~~~

## الكلمات

~~~words الأمان والعِدّة
die Werkstatt, die Werkstätten | الورشة | Ich arbeite in einer Werkstatt. | أعمل في ورشة.
der Arbeitsplatz, die Arbeitsplätze | مكان العمل | Mein Arbeitsplatz ist sauber. | مكان عملي نظيف.
die Schutzbrille, die Schutzbrillen | نظارة الحماية | An der Säge brauchen Sie eine Schutzbrille. | عند المنشار تحتاج إلى نظارة حماية.
der Handschuh, die Handschuhe | القفّاز | Bitte Handschuhe tragen! | من فضلك ارتدِ القفّازات!
tragen | يرتدي، يحمل | Hier tragen Sie immer Sicherheitsschuhe. | هنا ترتدي دائمًا حذاء الأمان.
der Notausgang, die Notausgänge | مخرج الطوارئ | Der Notausgang ist hinten links. | مخرج الطوارئ في الخلف على اليسار.
der Feuerlöscher, die Feuerlöscher | طفّاية الحريق | Dort hängt der Feuerlöscher. | طفّاية الحريق معلّقة هناك.
die Gefahr, die Gefahren | الخطر | Vorsicht, Rutschgefahr! | احذر، الأرض زلِقة! (حرفيًا: خطر الانزلاق)
die Säge, die Sägen | المنشار | An der Säge brauchen Sie einen Gehörschutz. | عند المنشار تحتاج إلى واقٍ للأذنين.
das Werkzeug, die Werkzeuge | العُدّة، الأدوات | Das Werkzeug ist im Schrank. | الأدوات في الخزانة.
die Leiter, die Leitern | السُّلَّم (المتنقّل) | Die Leiter steht in der Garage. | السُّلَّم في المرآب.
der Eimer, die Eimer | الدلو | Wir brauchen drei Eimer Farbe. | نحتاج إلى ٣ دلاء طلاء.
die Packung, die Packungen | العلبة، العبوة | Eine Packung Schrauben, bitte. | علبة براغٍ من فضلك.
erledigt | مُنجَز | Ich habe alles erledigt. | أنجزتُ كل شيء.
fertig | منتهٍ، جاهز | Bist du schon fertig? | هل انتهيتَ؟
~~~

## كلمات زيادة: من جمل الدرس

الكلمات دي جت في جمل الدرس ومكانش ليها كارت. دوس ▶ تسمع الكلمة، و 🐢 تسمعها أبطأ.

~~~words من جمل الدرس
die Schraube | البُرغي (المسمار الملولب) | Eine Packung Schrauben, bitte. | علبة براغٍ من فضلك.
das Kabel | السلك (الكابل) | Das Kabel ist zu kurz. | السلك قصير جدًا.
der Gehörschutz | واقي الأذنين (في العمل) | An der Säge brauchen Sie einen Gehörschutz. | عند المنشار تحتاج إلى واقٍ للأذنين.
ausschalten | يُطفئ (جهازًا أو آلة) | m: Nach der Arbeit Maschine ausschalten. | بعد العمل أطفئ الآلة.
der Stecker | القابس | m: Zieh bitte den Stecker. | انزع القابس من فضلك.
das Klebeband | الشريط اللاصق | m: Wir brauchen drei Eimer Farbe und zwei Rollen Klebeband. | نحتاج إلى ٣ دلاء طلاء و ٢ لفّة شريط لاصق.
die Garage | المرآب | Die Leiter steht in der Garage. | السُّلَّم في المرآب.
die Rolle | اللفّة (البكرة) | Eine Rolle reicht nicht. | لفّة واحدة لا تكفي.
der Kasten | الصندوق | m: Der Erste-Hilfe-Kasten ist neben der Tür. | صندوق الإسعافات الأولية بجانب الباب.
aufsetzen | يضع على رأسه (نظارة، خوذة، سماعات) | m: Vor der Arbeit Schutzbrille aufsetzen. | قبل العمل ضع النظارة.
greifen | يمدّ يده ويمسك | m: Nicht mit den Fingern in die Maschine greifen. | لا تُدخل أصابعك في الآلة.
Erste Hilfe leisten | يقدّم الإسعافات الأولية | Können Sie Erste Hilfe leisten? | هل تعرف كيف تقدّم الإسعافات الأولية؟
der Meister | المعلّم (رئيس العمّال المسؤول في الورشة) | m: Bei einem Unfall sofort den Meister rufen. | إذا وقع حادث فنادِ المعلّم فورًا.
der Pinsel | الفرشاة | m: Ich brauche einen kleinen Pinsel. | أحتاج إلى فرشاة صغيرة.
das Material | المواد | Das Material ist im Lager. | المواد في المخزن.
die Folie | الغطاء البلاستيكي (الذي تُغطّي به) | m: Leg die Folie auf den Boden. | ضع الغطاء البلاستيكي على الأرض.
abdecken | يغطّي | Bitte zuerst den Boden abdecken. | غطِّ الأرض أولًا من فضلك.
insgesamt | إجمالًا، في المجموع | Das kostet insgesamt fünfzig Euro. | سعره خمسون يورو إجمالًا.
streichen | يطلي (حائطًا أو بابًا) | m: Heute streichen wir die Wände. | اليوم سنطلي الجدران.
fast | تقريبًا | Ich bin fast fertig. | انتهيتُ تقريبًا.
der Container | الحاوية (صندوق قمامة كبير) | m: Der Container ist schon voll. | امتلأت الحاوية بالفعل.
die Bemerkung | الملاحظة | m: Ich schreibe es in die Bemerkung. | سأكتبه في خانة الملاحظات.
kontrollieren | يتحقّق، يراجع | Bitte kontrollieren Sie die Temperatur. | من فضلك تحقّق من درجة الحرارة.
sauber | نظيف | Mein Arbeitsplatz ist sauber. | مكان عملي نظيف.
~~~

## قول بصوتك

~~~speak
Muss ich auch Handschuhe tragen? || لازم ألبس جوانتي كمان؟
Was bedeutet das blaue Schild? || اليافطة الزرقا دي معناها إيه؟
Wir brauchen drei Eimer Farbe und zwei Rollen Klebeband. || محتاجين ٣ جرادل بوية و ٢ بكرة لزق.
Ich habe alles erledigt. || خلّصت كل حاجة.
Der Container ist voll. Ich schreibe es in die Bemerkung. || الصندوق مليان. هكتبها في الملاحظة.
~~~

## سمع: في الشغل

~~~hear
m: Achtung, Achtung! Das ist eine Übung. Bitte verlassen Sie die Halle über den Notausgang und gehen Sie zur Sammelstelle auf dem Parkplatz. || انتباه، انتباه! ده تدريب. لو سمحتم اطلعوا من الصالة من باب الطوارئ وروحوا لنقطة التجمع في الجراج.
? Wohin sollen die Leute gehen? || الناس يروحوا فين؟
- in die Halle || على الصالة
- zum Parkplatz * || على الجراج
- ins Büro || على المكتب

f: Omar, kannst du bitte zwei Packungen Schrauben und zehn Meter Kabel aus dem Lager holen? || يا عمر، ممكن تجيب علبتين مسامير قلاووظ وعشرة متر سلك من المخزن؟
? Was soll Omar holen? || عمر يجيب إيه؟
- zwei Packungen Schrauben und zehn Meter Kabel * || علبتين مسامير وعشرة متر سلك
- zehn Packungen Schrauben und zwei Meter Kabel || عشر علب مسامير ومترين سلك
- zwei Meter Kabel und eine Packung Schrauben || مترين سلك وعلبة مسامير

m: Bitte immer die Temperatur im Kühlschrank kontrollieren und in den Plan schreiben. Mehr als sieben Grad sind zu warm. || لو سمحت دايمًا اتأكد من درجة الحرارة في التلاجة واكتبها في الجدول. أكتر من سبع درجات يبقى سخن أوي.
? Was ist zu warm? || إيه اللي يعتبر سخن زيادة؟
- vier Grad || أربع درجات
- sieben Grad || سبع درجات
- mehr als sieben Grad * || أكتر من سبع درجات
~~~

## إملا

~~~dictate
Hier muss ich eine Schutzbrille tragen.
f: Wir brauchen drei Eimer Farbe.
Der Notausgang ist hinten links.
f: Ich habe alles erledigt.
~~~`,
          deep: {
            why: R`في الشغل اليدوي (ورش، مخازن، مصانع، مطابخ، مستشفيات) فهم يافطات الأمان وتعليمات المكن ممكن يحميك من حادثة، حتى لو لسه مش فاهم كل الكلام. والقوايم والـ checklists جزء من الشغل اليومي، وغلطة في الكمية أو ورقة مش متملية بتعمل مشكلة مع الزمايل والمدير. ومنهج كورسات الاندماج بيطلب في 2.1 إنك تفهم تعليمات الأمان والمعلومات المكتوبة عن العِدّة والخامات، وفي 2.2 إنك تملا checklist بسيطة.`,
            how: R`اليافطة: اللون والشكل الأول (أزرق = لازم، أحمر بخط = ممنوع، مثلث أصفر = خطر، أخضر = نجاة، مربع أحمر = حريق)، وبعدين الكلمة. التعليمات: المصدر في الآخر = اعمل كده. القايمة: [[Material]] و [[Werkzeug]]، والرقم والوحدة والحاجة ([[3 Eimer Farbe]]) و [[je]]. الـ checklist: ✓ أو ✗ لكل مهمة، والساعة، و [[Kürzel]]، وملاحظة قصيرة للمشكلة.`,
            when: R`أول يوم في أي شغل، وكل ما تقرب من مكنة جديدة، ولما المدير يسيبلك قايمة شغل، وفي آخر كل وردية.`,
            mistakes: R`- تتجاهل اليافطة الزرقا عشان مش فاهم الكلمة: اللون معناه **لازم**.
- [[drei Liters]] أو [[zwei Kilos]]: الوحدات المذكرة والمحايدة بتفضل مفرد ← [[drei Liter]]، [[zwei Kilo]].
- [[zwei Rolle Klebeband]]: [[die Rolle]] مؤنث ← [[zwei Rollen]].
- [[drei Eimer von Farbe]]: من غير [[von]] ← [[drei Eimer Farbe]].
- تعلّم ✓ على حاجة مخلصتش: علّم ✗ واكتب السبب، ده أحسن من إن حد يكتشفها بعدين.
- تفهم [[Kein Trinkwasser]] «مفيش مية»: معناها المية دي **مش للشرب**.`
          },
          try: R`ارسم (أو اكتب) ٥ يافطات من ٥ أنواع مختلفة: لون وشكل وكلام كل واحدة. وبعدين اكتب قايمة خامات لشغل صغير في البيت (تعليق رف مثلًا): ٣ خامات بكمياتهم و ٣ حاجات عِدّة. وقول القايمة بصوت عالي.`,
          practice: [
            { lvl: 'سريع', t: R`**نوع اليافطة إيه؟** (١) دايرة زرقا عليها جوانتي. (٢) مستطيل أخضر عليه راجل بيجري وباب. (٣) مثلث أصفر عليه برق. (٤) دايرة حمرا بخط على سيجارة. (٥) مربع أحمر عليه طفاية.`,
              done: R`الخمسة صح، ومعاهم الكلام الألماني اللي ممكن يبقى على كل واحدة`,
              sol: R`| | النوع | الكلام |
|---|---|---|
| (١) | لازم | [[Handschuhe tragen]] |
| (٢) | نجاة | [[Notausgang]] |
| (٣) | تحذير | [[Vorsicht, Stromschlag]] / [[Warnung vor elektrischer Spannung]] |
| (٤) | ممنوع | [[Rauchen verboten]] |
| (٥) | حريق | [[Feuerlöscher]] |

**ليه:** اللون والشكل لوحدهم بيقولوا النوع: الدايرة الزرقا دايمًا «لازم»، والأحمر بخط دايمًا «ممنوع»، والمثلث الأصفر «خطر»، والأخضر «نجاة»، والمربع الأحمر «حريق». والصورة جوّه بتقول الحاجة نفسها.` },
            { lvl: 'تطبيق', t: R`**الكمية صح:** كمّل بالشكل الصح: (١) Wir brauchen drei ___ Farbe. (Liter) (٢) Bitte zwei ___ Klebeband. (Rolle) (٣) Ich kaufe fünf ___ Holz. (Meter) (٤) Hol bitte vier ___ Wasser. (Flasche) (٥) Wir haben zwei ___ Schrauben. (Packung)`,
              done: R`الخمسة صح، وعارف ليه بعضهم مفرد وبعضهم جمع`,
              sol: R`~~~de
Wir brauchen drei Liter Farbe.
Bitte zwei Rollen Klebeband.
Ich kaufe fünf Meter Holz.
Hol bitte vier Flaschen Wasser.
Wir haben zwei Packungen Schrauben.
~~~

**ليه:** [[der Liter]] و [[der Meter]] وحدات قياس مذكرة، فبيفضلوا مفرد بعد الرقم. أما [[die Rolle]] و [[die Flasche]] و [[die Packung]] مؤنث، فبياخدوا الجمع بـ [[-n]] / [[-en]]. والحاجة بعدها على طول من غير أداة.` },
            { lvl: 'تطبيق', t: R`**من الأمر للتعليمات:** حوّل لشكل الورقة اللي جنب المكنة (المصدر في الآخر): (١) Tragen Sie Handschuhe. (٢) Schalten Sie die Maschine aus. (٣) Rufen Sie den Meister. (٤) Machen Sie die Tür zu. (٥) Rauchen Sie hier nicht.`,
              done: R`الخمسة صح، والمصدر في الآخر، والفعل اللي بيتقسم حتة واحدة`,
              sol: R`~~~de
Handschuhe tragen.
Maschine ausschalten.
Meister rufen.
Tür zumachen.
Hier nicht rauchen.
~~~

**ليه:** في التعليمات بتشيل [[Sie]] وبتحط الفعل في المصدر في **الآخر**. والأفعال اللي بتتقسم ([[schalten … aus]]، [[machen … zu]]) بترجع حتة واحدة ([[ausschalten]]، [[zumachen]]). والأداة غالبًا بتتشال كمان ([[Maschine]] بدل [[die Maschine]]) عشان الكلام يبقى أقصر.` },
            { lvl: 'تطبيق', t: R`**املا ورقة المتابعة:** إنت Lina Malik وبتشتغلي في مطبخ. النهارده الخميس: التلاجة الساعة ٨ كانت ٥ درجات، ونضفتي الترابيزات الساعة ١٢، والأرض الساعة ٤ العصر. الزبالة مطلعتهاش عشان الصندوق مليان. واللمبة في المخزن بايظة. املا عمود الخميس والملاحظة.`,
              done: R`كل مهمة ليها ✓ أو ✗ وساعة و [[Kürzel]]، والملاحظة فيها المشكلتين بكلام قصير`,
              sol: R`~~~text Reinigungsplan Küche, Donnerstag
Aufgabe                    Uhrzeit   erledigt   Kürzel
Kühlschrank (max. 7 °C)    08:00     5 °C       LM
Arbeitsflächen putzen      12:00     ✓          LM
Boden wischen              16:00     ✓          LM
Müll rausbringen           -         ✗          LM
Bemerkung: Container voll. Licht im Lager kaputt.
~~~

**ليه:** التلاجة بتتكتب بالدرجة مش بعلامة، و ٥ أقل من ٧ فتمام. والزبالة ✗ مش ✓، والسبب في الملاحظة عشان اللي بعدك يعرف. و [[LM]] أول حرفين من [[Lina Malik]]. والملاحظة كلمات قليلة من غير جمل طويلة: [[Container voll.]] و [[Licht im Lager kaputt.]]` },
            { lvl: 'تحدي', t: R`**قايمة شغل:** إنت المعلّم. بكرة زميلك هيركّب رفوف في مكتب (Raum 5، الساعة ٩). اكتب ورقة [[Auftrag]] فيها: الخامات بكمياتها (٣ حاجات على الأقل، واحدة فيها [[je]])، والعِدّة (٣ حاجات)، وفين الحاجات، وتعليمتين أمان بالمصدر في الآخر، وتعليمة «إيه الأول».`,
              done: R`الورقة فيها المكان والساعة، و [[Material]] و [[Werkzeug]] بكميات صح، و [[je]] مرة، وفين الحاجات، وتعليمتين أمان بالمصدر، و [[zuerst]]`,
              sol: R`~~~text Auftrag: Regale montieren, Raum 5, Dienstag 9 Uhr
Material:  4 Regalbretter (je 80 cm), 1 Packung Schrauben, 8 Dübel
Werkzeug:  1 Bohrmaschine, 1 Schraubenzieher, 1 Leiter
Das Material ist im Lager, Regal 2. Die Bohrmaschine ist im Schrank in der Werkstatt.
Sicherheit: Beim Bohren Schutzbrille tragen. Nach der Arbeit Bohrmaschine ausschalten und Stecker ziehen.
Bitte zuerst die Wand kontrollieren: Gibt es dort Kabel?
~~~

**ليه كده:** نفس شكل القايمة اللي في الدرس: المكان والساعة في العنوان، والخامات ([[Regalbretter]] = ألواح الرفوف، و [[Dübel]] = الخوابير) بالكميات و [[je 80 cm]] = كل لوح ٨٠ سم. و [[1 Packung Schrauben]] من غير [[von]]. وفين كل حاجة عشان زميلك ميدوّرش. والأمان بالمصدر في الآخر ([[tragen]]، [[ausschalten]]، [[ziehen]]). و [[zuerst]] للخطوة الأولى، وهنا خطوة أمان مهمة: متخرّمش الحيطة على سلك كهربا.` },
            { lvl: 'تطبيق', t: R`**انقل لزميلك (Mediation):** زميل جديد مبيعرفش ألماني شايف الورقة دي في المخزن: «Lager 2: Zutritt nur mit Helm und Sicherheitsschuhen! Paletten max. 2 Meter hoch stapeln. Gabelstapler nach Gebrauch sofort ausschalten und Schlüssel beim Meister abgeben.» انقلّه المهم بالعربي في ٤ نقط بسيطة.`,
              done: R`٤ نقط بالعربي صح: اللبس المطلوب، وحد ارتفاع الرص، وقفل الكلارك، والمفتاح يتسلّم فين`,
              sol: R`١. **الدخول بالخوذة وجزمة الأمان بس** ([[nur mit Helm und Sicherheitsschuhen]]).
٢. **الطبالي (البالتات) متترصّش أعلى من مترين** ([[max. 2 Meter]]).
٣. **بعد ما تخلّص شغل بالكلارك اقفله على طول** ([[nach Gebrauch sofort ausschalten]]).
٤. **سلّم المفتاح للمعلّم** ([[Schlüssel beim Meister abgeben]]).

**ليه:** زميلك مش محتاج ترجمة حرفية، محتاج يعرف **يعمل إيه ومتعملش إيه** عشان ميقعش في غلطة أمان.` },
          ],
          ref: [
            { t: "Rahmencurriculum für Integrationskurse: 2.1 (Arbeitsanweisungen، Sicherheit)، 2.2 (Dokumentation)", url: "https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf" },
            { t: "BAuA: ASR A1.3 Sicherheits- und Gesundheitsschutzkennzeichnung", url: "https://www.baua.de/DE/Angebote/Regelwerk/ASR/ASR-A1-3.html" },
            { t: "DWDS: Schutzbrille", url: "https://www.dwds.de/wb/Schutzbrille" },
          ],
        },
        {
          cmd: "Prüfung: Schule, Bank, Arbeit",
          title: "تدريب الامتحان: إيميل من المدرسة (Lesen Teil 1)، ويافطات في الشغل والبنك والمدرسة (Lesen Teil 3)، ورسايل على التليفون (Hören Teil 3)، وإيميل غياب للمدرّسة (Schreiben Teil 2)، وطلبات بالكروت (Sprechen Teil 3)",
          pre: ["dea1/Prüfung: Lesen Teil 1, Hören Teil 1", "dea1/Prüfung: Hören Teil 3, Schreiben Teil 2", "dea1/Prüfung: Hören Teil 1, Lesen Teil 3, Sprechen Teil 3"],
          desc: R`خمس أجزاء من الامتحان على مواضيع الوحدة: **Lesen Teil 1** بإيميل من مدرّسة الفصل (صح ولا غلط)، و **Lesen Teil 3** بيافطات في الشغل والبنك والمدرسة، و **Hören Teil 3** برسايل على التليفون من المدرسة والبنك والشغل (بتسمع **مرتين**)، و **Schreiben Teil 2** بإيميل غياب للمدرّسة بـ ٣ نقط، و **Sprechen Teil 3** بطلبات من كروت فيها صور.`,
          teach: R`## Lesen Teil 1: إيميل من المدرسة

في Lesen Teil 1 بتقرا نص قصير (إيميل أو رسالة)، وبعده جمل: صح ولا غلط. اقرا الجمل **الأول**، وبعدين دوّر في النص على المكان اللي بيتكلم عن كل واحدة.

~~~read Lesen Teil 1
Liebe Frau Ali, || مدام علي العزيزة،
morgen ist der Elternabend für die Klasse 2b. Er beginnt um 19 Uhr in Raum 14, nicht in unserem Klassenraum. || بكرة اجتماع أولياء الأمور لفصل 2b. هيبدأ الساعة ٧ بالليل في أوضة ١٤، مش في الفصل بتاعنا.
Wir sprechen über den Ausflug und die Zeugnisse. || هنتكلم عن الرحلة والشهادات.
Es gibt auch eine Dolmetscherin für Arabisch. || وفيه كمان مترجمة عربي.
Bitte bringen Sie den Abschnitt für den Ausflug mit. Das Geld bezahlen Sie bitte erst am Freitag. || لو سمحتي هاتي معاكي ورقة الرحلة. والفلوس ادفعيها يوم الجمعة مش قبل كده.
Viele Grüße || مع تحياتي
Sandra Weber || ساندرا فيبر
? Der Elternabend ist im Klassenraum. || الاجتماع في فصل الطلبة
- Richtig
- Falsch *
? Frau Ali kann Hilfe auf Arabisch bekommen. || مدام علي ممكن تاخد مساعدة بالعربي
- Richtig *
- Falsch
? Frau Ali soll morgen das Geld mitbringen. || مدام علي تجيب الفلوس بكرة
- Richtig
- Falsch *
~~~

**ليه الإجابات كده:** (١) [[in Raum 14, nicht in unserem Klassenraum]]. (٢) [[eine Dolmetscherin für Arabisch]] = مترجمة عربي. (٣) بكرة الورقة بس، والفلوس [[erst am Freitag]]. الفخ: النص بيتكلم عن الفلوس والورقة في نفس السطر، والسؤال بيبدّلهم.

## Lesen Teil 3: يافطات

~~~read Lesen Teil 3
An der Tür der Werkstatt || على باب الورشة
Zutritt nur mit Sicherheitsschuhen! || الدخول بجزمة الأمان بس!
? Man darf mit normalen Schuhen in die Werkstatt. || ممكن تدخل الورشة بجزمة عادية
- Richtig
- Falsch *
In der Bank || في البنك
Unsere Filiale ist ab 1. Juni am Marktplatz 3. Die Geldautomaten bleiben in der Bahnhofstraße. || فرعنا من ١ يونيو هيبقى في ميدان السوق ٣. مكن الصرّاف هيفضل في شارع المحطة.
? Ab Juni gibt es in der Bahnhofstraße keinen Geldautomaten mehr. || من يونيو مفيش مكنة فلوس في شارع المحطة
- Richtig
- Falsch *
Im Sekretariat der Schule || في سكرتارية المدرسة
In den Ferien ist das Sekretariat nur montags von 9 bis 12 Uhr geöffnet. || في الأجازة السكرتارية فاتحة يوم الإتنين بس من ٩ لـ ١٢.
? In den Ferien kann man am Montagvormittag ins Sekretariat gehen. || في الأجازة ممكن تروح السكرتارية يوم الاتنين الصبح
- Richtig *
- Falsch
Im Lager || في المخزن
Paletten nur mit Handschuhen tragen. Gabelstapler: nur mit Führerschein! || البالتات متتشالش غير بالجوانتي. الونش (الكلارك): برخصة بس!
? Alle Mitarbeiter dürfen den Gabelstapler fahren. || كل العمال يقدروا يسوقوا الكلارك
- Richtig
- Falsch *
~~~

**ليه الإجابات كده:** (١) [[nur mit Sicherheitsschuhen]]. (٢) [[Die Geldautomaten bleiben]] = المكن فاضل مكانه، الفرع بس اللي نقل. (٣) [[montags von 9 bis 12]] = الاتنين الصبح. (٤) [[nur mit Führerschein]] = بالرخصة بس. و [[der Gabelstapler]] = الكلارك (العربية اللي بترفع البضاعة).

## Hören Teil 3: رسايل على التليفون

في Hören Teil 3 بتسمع رسالة على الأنسر ماشين **مرتين**، وتختار من ٣. اقرا السؤال قبل ما تسمع: هو بيسأل عن **إيه** بالظبط (ساعة؟ مكان؟ حاجة؟).

~~~hear Hören Teil 3
f: Guten Tag, Frau Ali, hier ist das Sekretariat der Grundschule am Park. Ihre Tochter Lina hat Bauchschmerzen. Bitte holen Sie sie ab. Sie wartet hier im Sekretariat. Vielen Dank. || نهارك سعيد يا مدام علي، معاكي سكرتارية مدرسة «الجنينة» الابتدائي. بنتك لينا عندها مغص. لو سمحتي تعالي خديها. هي مستنية هنا في السكرتارية. شكرًا جدًا.
? Was soll Frau Ali machen? || مدام علي تعمل إيه؟
- die Schule anrufen || تتصل بالمدرسة
- ihre Tochter abholen * || تيجي تاخد بنتها
- mit Lina zum Arzt gehen || تروح مع لينا للدكتور

m: Hallo, Herr Hassan, hier ist Herr Krug von der Stadtbank. Ihre neue Bankkarte ist da. Sie können sie ab Montag am Schalter abholen. Bitte bringen Sie Ihren Ausweis mit. || أهلا يا أستاذ حسن، معاك الأستاذ كروج من بنك المدينة. كارت البنك الجديد بتاعك وصل. تقدر تستلمه من يوم الإتنين من الشباك. لو سمحت هات معاك بطاقتك.
? Ab wann kann Herr Hassan die Karte abholen? || الأستاذ حسن يقدر ياخد الكارت من إمتى؟
- ab heute || من النهارده
- ab Montag * || من يوم الإتنين
- ab Mittwoch || من يوم الأربع

m: Hallo Omar, hier ist Jens aus der Werkstatt. Morgen fangen wir schon um sechs Uhr an, nicht um sieben. Und denk bitte an die Sicherheitsschuhe! Bis morgen. || أهلا يا عمر، أنا ينس من الورشة. بكرة هنبدأ بدري الساعة ستة، مش سبعة. ومتنساش جزمة الأمان لو سمحت! أشوفك بكرة.
? Wann beginnt die Arbeit morgen? || الشغل بكرة بيبدأ إمتى؟
- um sechs Uhr * || الساعة ستة
- um sieben Uhr || الساعة سبعة
- um acht Uhr || الساعة تمانية
~~~

**الفخاخ:** في الأولى الدكتور مش متقال خالص، والمطلوب [[abholen]]. وفي التانية [[ab Montag]]. وفي التالتة الساعتين اتقالوا، بس [[nicht um sieben]] بتشيل التانية.

## Schreiben Teil 2: إيميل غياب للمدرّسة

في Schreiben Teil 2 بتكتب حوالي ٣٠ كلمة، وفيه **٣ نقط** لازم كلهم يبقوا موجودين. والدرجة على: النقط التلاتة، والتحية والختام المناسبين، والجمل المفهومة.

> Ihr Sohn Adam (Klasse 2b) ist krank. Schreiben Sie an die Klassenlehrerin, Frau Weber:
> - Warum schreiben Sie?
> - Adam kommt morgen auch nicht.
> - Fragen Sie nach den Hausaufgaben.

~~~text Modell
Liebe Frau Weber,
mein Sohn Adam ist heute krank. Er hat Fieber.
Morgen kann er leider auch nicht kommen.
Können Sie mir bitte die Hausaufgaben schicken?
Vielen Dank und viele Grüße
Fatma Ali
~~~

| المعيار | في النموذج |
|---|---|
| النقطة ١: ليه بتكتب | [[mein Sohn Adam ist heute krank. Er hat Fieber.]] |
| النقطة ٢: بكرة كمان | [[Morgen kann er leider auch nicht kommen.]] |
| النقطة ٣: الواجب | [[Können Sie mir bitte die Hausaufgaben schicken?]] |
| التحية | [[Liebe Frau Weber,]] (بتعرفها، و [[Sie]]) |
| الختام | [[Vielen Dank und viele Grüße]] + الاسم |
| الطول | ٣٣ كلمة تقريبًا |

**ليه [[Liebe]] مش [[Sehr geehrte]]؟** الاتنين ينفعوا مع المدرّسة. [[Liebe Frau Weber]] لحد بتعرفه وبتكلمه بـ [[Sie]]، و [[Sehr geehrte]] أرسمي (للبنك والمصالح). المهم التحية والختام يبقوا من نفس المستوى.

## Sprechen Teil 3: طلبات

في Sprechen Teil 3 بتسحب كارت عليه صورة، وتطلب الحاجة دي من زميلك، وهو يرد. وبعدين هو يطلب وإنت ترد.

| الصورة | الطلب | الرد |
|---|---|---|
| استمارة | [[Können Sie mir bitte das Formular geben?]] | [[Ja, hier, bitte.]] |
| قلم | [[Haben Sie einen Kuli für mich?]] | [[Natürlich, bitte schön.]] |
| جوانتي | [[Gib mir bitte die Handschuhe.]] | [[Hier sind sie.]] |
| شباك مفتوح | [[Kannst du bitte das Fenster zumachen?]] | [[Ja, gern.]] |
| ورقة معلومات | [[Ich hätte gern einen Flyer, bitte.]] | [[Hier, bitte.]] |
| سلّم | [[Kannst du mir bitte die Leiter bringen?]] | [[Moment, ich hole sie.]] |

**افتكر:** طلب، مش سؤال معلومة. [[Gibt es hier einen Kuli?]] سؤال معلومة، و [[Haben Sie einen Kuli für mich?]] طلب.

## الكلمات

~~~words الامتحان: المدرسة والبنك والشغل
die Dolmetscherin, die Dolmetscherinnen | المترجمة (الشفوية) | Es gibt eine Dolmetscherin für Arabisch. | توجد مترجمة للعربية.
die Filiale, die Filialen | الفرع (بنك أو متجر) | Die Filiale ist am Marktplatz. | الفرع في ساحة السوق.
der Geldautomat, die Geldautomaten | الصرّاف الآلي (ATM) | Der Geldautomat ist in der Bahnhofstraße. | الصرّاف الآلي في شارع المحطة.
die Ferien | العطلة (العطلة المدرسية) | In den Ferien ist die Schule geschlossen. | في العطلة تكون المدرسة مغلقة.
die Anrede, die Anreden | التحية في بداية الرسالة | Die Anrede ist „Liebe Frau Weber“. | التحية: «عزيزتي السيدة ڤيبر».
der Eingang, die Eingänge | المدخل | Der Geldautomat ist im Eingang. | الصرّاف الآلي عند المدخل.
der Zutritt | الدخول | Zutritt nur mit Sicherheitsschuhen! | الدخول بحذاء الأمان فقط!
der Kuli, die Kulis | القلم الجاف | Haben Sie einen Kuli für mich? | هل معك قلم أستعيره؟
~~~

## كلمات زيادة: من جمل الدرس

الكلمات دي جت في جمل الدرس ومكانش ليها كارت. دوس ▶ تسمع الكلمة، و 🐢 تسمعها أبطأ.

~~~words من جمل الدرس
der Sicherheitsschuh | حذاء الأمان (في العمل) | Zutritt nur mit Sicherheitsschuhen! | الدخول بحذاء الأمان فقط!
der Gabelstapler | الرافعة الشوكية (مركبة بشوكة تحمل المنصّات) | m: Ich darf den Gabelstapler fahren. | يُسمح لي بقيادة الرافعة الشوكية.
die Palette | المنصّة الخشبية (لوح خشبي تُحمَل عليه البضائع) | m: Die Paletten stehen im Lager. | المنصّات في المخزن.
~~~

## قول بصوتك

~~~speak
Mein Sohn ist heute krank. Er hat Fieber. || ابني عيّان النهارده. عنده سخونية.
Morgen kann er leider auch nicht kommen. || بكرة كمان للأسف مش هيقدر ييجي.
Können Sie mir bitte die Hausaufgaben schicken? || ممكن تبعتيلي الواجب؟
Haben Sie einen Kuli für mich? || معاك قلم ليا؟
~~~

## إملا

~~~dictate
Bitte holen Sie Ihre Tochter ab.
f: Zutritt nur mit Sicherheitsschuhen!
Die Filiale ist am Marktplatz.
f: Morgen kann er leider auch nicht kommen.
~~~`,
          deep: {
            why: R`المدرسة والبنك والشغل من المواقف اللي بتيجي كتير في امتحانات A1 (Goethe و ÖSD و telc)، وأكتر في Deutsch-Test für Zuwanderer اللي آخر كورس الاندماج، لأن الامتحان ده معمول على الحياة اليومية في ألمانيا. وإيميل الغياب بالذات من أشهر مهام Schreiben Teil 2.`,
            how: R`Lesen Teil 1: الجمل الأول، وبعدين دوّر على المكان في النص، وخلي بالك من [[nicht]] و [[erst]]. Lesen Teil 3: [[nur]] و [[bleiben]] والأيام. Hören Teil 3: اقرا السؤال، واسمع المطلوب ([[abholen]]، [[ab Montag]])، والتصحيح بـ [[nicht]]. Schreiben Teil 2: ٣ نقط في ٣ جمل، وتحية وختام من نفس المستوى. Sprechen Teil 3: طلب بـ [[Können Sie …?]] أو [[… bitte]]، ورد.`,
            when: R`في الامتحان، ولما تقرا إيميلات المدرسة ويافطات البنك والشغل، أو تسمع رسالة على تليفونك.`,
            mistakes: R`- تنسى نقطة من التلاتة في Schreiben Teil 2: كل نقطة ليها درجة.
- [[Sehr geehrte Frau Weber]] ومعاها [[Liebe Grüße]]: التحية والختام لازم من نفس المستوى.
- في Lesen Teil 3 تشوف [[Filiale … am Marktplatz]] وتفتكر المكن نقل كمان: اقرا الجملة التانية.
- في Hören Teil 3 تختار أول ساعة اتقالت: اسمع [[nicht um …]].
- في Sprechen Teil 3 تقول [[Kuli!]] بس: قول جملة طلب كاملة بـ [[bitte]].`
          },
          try: R`حل الأجزاء الخمسة بالوقت: Lesen Teil 1 و 3 (١٠ دقايق)، و Hören Teil 3 مرتين، وإيميل الغياب (١٠ دقايق)، و ٦ طلبات بصوت عالي. وبعدين قارن إجاباتك وإيميلك بالنموذج والمعايير اللي في الدرس.`,
          practice: [
            { lvl: 'سريع', t: R`**صح ولا غلط؟** (١) «Sekretariat: Krankmeldungen bitte bis 7.45 Uhr telefonisch» ← Man meldet ein krankes Kind am Nachmittag. (٢) «Kantine: Heute nur kalte Speisen» ← Heute gibt es kein warmes Essen. (٣) «Bank: Kontoauszüge am Automaten im Eingang, 24 Stunden» ← Man kann Kontoauszüge auch in der Nacht drucken.`,
              done: R`التلاتة صح ومعاهم الكلمة اللي بتثبت`,
              sol: R`**الإجابات:** (١) **Falsch**: [[bis 7.45 Uhr]] = الصبح بدري. (٢) **Richtig**: [[nur kalte Speisen]] = أكل بارد بس، يعني مفيش أكل سخن. (٣) **Richtig**: [[24 Stunden]] = طول اليوم والليل.

**ليه:** كل يافطة فيها كلمة واحدة بتحسم: الساعة، و [[nur]]، و [[24 Stunden]]. و [[die Krankmeldung]] = التبليغ إن حد عيّان، و [[telefonisch]] = بالتليفون، و [[die Kantine]] = كافيتريا الشغل.` },
            { lvl: 'تطبيق', t: R`**Hören Teil 3 مكتوب:** اقرا الرسالة واختار: «Hallo Frau Saleh, hier ist Herr Klein, der Lehrer von Yusuf. Der Elternabend ist nicht am Dienstag, er ist am Donnerstag. Wir beginnen um halb acht. Bitte bringen Sie den Abschnitt mit.» ← Wann ist der Elternabend? (a) Dienstag, 19.30 Uhr (b) Donnerstag, 19.30 Uhr (c) Donnerstag, 18.30 Uhr`,
              done: R`الإجابة صح ومعاها ليه الاتنين التانيين غلط`,
              sol: R`**الإجابة: (b) Donnerstag, 19.30 Uhr.**

**ليه:** [[nicht am Dienstag]] بتشيل (a). و [[halb acht]] = ٧ ونص (النص **قبل** ٨)، فـ [[19.30]] مش [[18.30]]. وده الفخ المشهور: [[halb acht]] مش ٨ ونص.` },
            { lvl: 'تطبيق', t: R`**Schreiben Teil 2:** إنت مش هتيجي الشغل بكرة. اكتب إيميل (حوالي ٣٠ كلمة) للمدير Herr Wolf: (١) إنت عيّان. (٢) معاك ميعاد عند الدكتور الساعة ٩. (٣) اسأل مين هيشتغل مكانك.`,
              done: R`النقط التلاتة كل واحدة في جملة، وتحية وختام من نفس المستوى، وحوالي ٣٠ كلمة`,
              sol: R`~~~text
Sehr geehrter Herr Wolf,
leider bin ich krank und kann morgen nicht zur Arbeit kommen.
Um 9 Uhr habe ich einen Termin beim Arzt.
Wer kann morgen meine Schicht machen?
Mit freundlichen Grüßen
Omar Hassan
~~~

**ليه ده بياخد الدرجة كاملة:** النقطة الأولى في الجملة الأولى ([[leider bin ich krank]]: [[leider]] في الأول فالفعل بعده على طول). والتانية ميعاد بساعة ([[Um 9 Uhr habe ich …]]، والفعل تاني). والتالتة سؤال بـ [[Wer]]. و [[Sehr geehrter]] مع [[Mit freundlichen Grüßen]] من نفس المستوى الرسمي. و [[die Schicht]] = الوردية.` },
            { lvl: 'تطبيق', t: R`**Sprechen Teil 3:** اكتب طلب ورد لكل كارت: (١) صورة ورقة تحويل (٢) صورة شنطة إسعافات (٣) صورة باب مفتوح (٤) صورة كتيّب معلومات`,
              done: R`٤ طلبات صح كلها طلب مش سؤال معلومة، و ٤ ردود مناسبة`,
              sol: R`~~~de
Können Sie mir bitte ein Überweisungsformular geben? Ja, hier, bitte. || كارت تحويل
Bring mir bitte den Erste-Hilfe-Kasten! Sofort! || كارت إسعافات
Können Sie bitte die Tür zumachen? Ja, natürlich. || كارت باب
Ich hätte gern eine Broschüre, bitte. Gern, bitte schön. || كارت كتيّب
~~~

**ليه:** كل واحدة طلب: [[Können Sie mir bitte … geben?]]، والأمر بـ [[bitte]]، و [[Ich hätte gern …]]. والرد قصير ومناسب: [[Sofort!]] للإسعافات لأنها حاجة مستعجلة. و [[das Überweisungsformular]] = استمارة التحويل.` },
            { lvl: 'تحدي', t: R`**Lesen Teil 1 بتاعك:** اكتب إيميل قصير (٥–٦ سطور) من البنك لعميل: الكارت الجديد جه، ويستلمه من الفرع الجديد (عنوان)، ومواعيد الفرع، ويجيب إيه معاه. وبعدين اكتب ٣ جمل صح ولا غلط عليه، وفيهم واحدة على الأقل فيها فخ.`,
              done: R`إيميل فيه ٤ معلومات واضحة، و ٣ جمل منهم واحدة على الأقل بتبدّل معلومتين، وإجابات صح`,
              sol: R`~~~text
Sehr geehrter Herr Hassan,
Ihre neue Bankkarte ist da.
Bitte holen Sie die Karte in unserer neuen Filiale am Marktplatz 3 ab, nicht in der Bahnhofstraße.
Die Filiale ist Montag bis Freitag von 9 bis 16 Uhr geöffnet.
Bitte bringen Sie Ihren Ausweis mit. Ihre PIN bekommen Sie mit der Post.
Mit freundlichen Grüßen
Ihre Stadtbank
~~~

| الجملة | الإجابة | ليه |
|---|---|---|
| [[Herr Hassan holt die Karte in der Bahnhofstraße ab.]] | Falsch | [[nicht in der Bahnhofstraße]] |
| [[Am Samstag ist die Filiale geschlossen.]] | Richtig | [[Montag bis Freitag]] بس |
| [[Herr Hassan bekommt die PIN in der Filiale.]] | Falsch (فخ) | الكارت في الفرع، والـ PIN [[mit der Post]] |

**ليه كده:** لما تكتب السؤال بنفسك بتفهم الفخ من جوّه: الامتحان بياخد معلومتين قريبين من بعض (الكارت والـ PIN) ويبدّل مكانهم. والإيميل فيه [[nicht in …]] زي الامتحان بالظبط. والأسامي متخيّلة.` },
          ],
          ref: [
            { t: "Goethe-Zertifikat A1: Lesen Teil 1 و 3، Hören Teil 3، Schreiben Teil 2، Sprechen Teil 3 (الوصف والمعايير)", url: "https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf" },
            { t: "Goethe-Zertifikat A1: Übungssatz 01 (شكل الأجزاء الحقيقي)", url: "https://www.goethe.de/pro/relaunch/prf/materialien/A1_sd1/sd_1_uebungssatz01.pdf" },
            { t: "Rahmencurriculum für Integrationskurse: 2.1، 5.2، 6.2", url: "https://www.goethe.de/resources/files/pdf209/rahmencurriculum-integrationskurs_20171.pdf" },
          ],
        },
      ],
    },
]);
