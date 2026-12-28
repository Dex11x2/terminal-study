/* Tap a foreign word in a lesson of a language tab (German here; English's lookup is in js/lang-en.js: LANGS.en.resolve) (a dialogue line, a reading text, the listening transcript, a card's example, a question)
   and a small card opens: what the word means, its base form when it is a changed one (geht ← gehen), the lesson that teaches it,
   and the meaning of the whole sentence, so a word with two meanings is read in its context.
   Order of the lookup, so a guess never beats a known answer: the word cards (WORDS, from ~~~words) → the table below
   (words the cards don't hold: articles, pronouns, sein/haben, modal and irregular forms, days, months, numbers) →
   an ending taken off a card's verb or adjective (kommt → kommen, neue → neu). A capital word in mid-sentence is a noun,
   so it is never read as a verb. Nothing found: «not in the cards yet», with the sentence's meaning still there.
   Not inside answer options, «تمرّن», «اختبرني» or dictation: a tap there would give the answer away. */

/* «form form … | base | meaning» (the base is what the card would be under; «-» = the form is its own base) */
const DE_FIX_SRC = `
der | - | أداة التعريف للمذكر، وبعد حرف الجر تكون للمؤنث: mit der Mutter
die | - | أداة التعريف (للمؤنث وللجمع)
das | - | أداة التعريف (للمحايد)، أو «هذا/هذه»: Das ist mein Bruder = هذا أخي
den | der | أداة التعريف للمذكر حين يكون مفعولًا به (Akkusativ): Ich nehme den Bus
dem | der | أداة التعريف بعد حرف جر مثل mit/in/bei (Dativ): mit dem Bus
des | der | أداة التعريف للملكية (Genitiv، نادرة في A1)
ein | - | أداة النكرة للمذكر والمحايد (بمعنى: واحد): ein Kaffee = قهوة
eine | ein | أداة النكرة للمؤنث (بمعنى: واحدة): eine Tasche = حقيبة
einen | ein | أداة النكرة للمذكر حين يكون مفعولًا به (Akkusativ): Ich habe einen Bruder
einem | ein | أداة النكرة بعد حرف جر (Dativ): in einem Restaurant
einer | ein | أداة النكرة للمؤنث بعد حرف جر (Dativ): in einer Schule
kein | - | لا / ليس (نفي الاسم): kein Problem = لا مشكلة
keine keinen keinem keiner | kein | لا / ليس (نفي الاسم، بنهاية حسب الجنس والحالة): Ich habe keine Zeit = ليس لديّ وقت
ich | - | أنا
du | - | أنتَ / أنتِ (للمقرّبين)
er | - | هو
sie | - | هي، أو هم (الجمع). وإذا كُتبت Sie بحرف كبير في وسط الجملة = أنت (رسمي)
es | - | هو/هي لشيء محايد، أو لا تُترجم: Es regnet = إنها تمطر
wir | - | نحن
ihr | - | أنتم، أو «ـها» للملكية: ihr Mann = زوجها
Sie | - | أنت (رسمي، للاحترام)، وفي أول الجملة قد تعني «هي» أو «هم»
mich | ich | ـني (أنا مفعولًا به): Er sieht mich = هو يراني
mir | ich | لي (Dativ): Gib mir das = أعطني هذا
dich | du | ـكَ (أنت مفعولًا به)
dir | du | لك (Dativ): Wie geht es dir? = كيف حالك؟
ihn | er | ـه (هو مفعولًا به): Ich kenne ihn = أعرفه
ihm | er | له (Dativ)
uns | wir | ـنا / لنا
euch | ihr | ـكم / لكم
Ihnen | Sie | لك (رسمي، Dativ): Wie geht es Ihnen? = كيف حالك؟
mein meine meinen meinem meiner meins | mein | ـي (الخاص بي): mein Bruder = أخي
dein deine deinen deinem deiner | dein | ـكَ (الخاص بك): dein Handy = هاتفك المحمول
sein seine seinen seinem seiner | sein | ـه (الخاص به): sein Auto = سيارته (وsein وحدها قد تكون الفعل «يكون»)
ihre ihren ihrem ihrer | ihr | ـها أو ـهم (الخاص بها أو بهم): ihre Tochter = ابنتها
Ihr Ihre Ihren Ihrem Ihrer | Ihr | ـك (الخاص بك، رسمي): Ihr Name = اسمك
unser unsere unseren unserem unserer | unser | ـنا (الخاص بنا)
euer eure euren eurem | euer | ـكم (الخاص بكم)
bin | sein | أكون (أنا): Ich bin Karim = أنا كريم
bist | sein | تكون (أنت)
ist | sein | يكون (هو/هي)، وغالبًا لا يُترجم: Das ist gut = هذا جيد
sind | sein | يكونون، أو تكون (أنت، رسمي)
seid | sein | تكونون (أنتم)
war | sein | كان / كنتُ
warst | sein | كنتَ (أنت)
waren | sein | كانوا / كنّا
habe | haben | لديّ، عندي
hast | haben | لديك، عندك
hat | haben | لديه / لديها
habt | haben | لديكم
hatte | haben | كان لديّ / كان لديه
hatten | haben | كان لدينا / كان لديهم
hätte | haben | كنتُ أودّ (بأدب): Ich hätte gern … = أريد … من فضلك
kann | können | أستطيع / يستطيع
kannst | können | تستطيع
können | - | يستطيع، يمكن
muss | müssen | يجب (عليّ / عليه)
musst | müssen | يجب (عليك)
müssen | - | يجب
darf | dürfen | يُسمح لي / له
darfst | dürfen | يُسمح لك
dürfen | - | يُسمح
will | wollen | أريد / يريد
willst | wollen | تريد (أنت)
wollen | - | يريد، ينوي
soll | sollen | ينبغي (لي / له)
sollst | sollen | ينبغي (لك)
sollen | - | ينبغي
mag | mögen | أحب / يحب
möchte | möchten | أودّ / يودّ (بأدب)
möchtest | möchten | تودّ (أنت، بأدب)
möchten | - | نودّ، أو تودّ (أنت، رسمي)
weiß | wissen | أعرف / يعرف (معلومة)
weißt | wissen | تعرف (معلومة)
wird | werden | سيصبح / يصبح
würde | werden | كنتُ سـ… (بأدب): Ich würde gern … = أودّ …
gibt | geben | يُعطي، و es gibt = يوجد
gib | geben | أعطِ (أمر)
fährt fährst | fahren | يذهب بوسيلة مواصلات / يقود
nimmt nimmst nimm | nehmen | يأخذ
sieht siehst | sehen | يرى
isst | essen | يأكل
liest | lesen | يقرأ
spricht sprichst | sprechen | يتكلم
schläft schläfst | schlafen | ينام
trifft | treffen | يقابل
hilft | helfen | يساعد
fällt | fallen | يسقط، و fällt aus = أُلغي
fängt fängst | anfangen | يبدأ (الفعل anfangen منفصل: fängt … an)
lädt | einladen | يدعو (lädt … ein)
läuft | laufen | يجري / يمشي
tut | tun | يفعل، و tut weh = يؤلم، و tut mir leid = أنا آسف
frisst | fressen | يأكل (للحيوانات)
gefällt | gefallen | يُعجب: Das gefällt mir = هذا يعجبني
gemacht | machen | فعل (اسم المفعول: hat gemacht)
gelernt | lernen | تعلّم (hat gelernt)
gegessen | essen | أكل (hat gegessen)
gearbeitet | arbeiten | عمل (hat gearbeitet)
gelesen | lesen | قرأ (hat gelesen)
geblieben | bleiben | بقي (ist geblieben)
verstanden | verstehen | فهم (hat verstanden)
verloren | verlieren | أضاع، فقد (hat verloren)
gefunden | finden | وجد (hat gefunden)
genommen | nehmen | أخذ (hat genommen)
am | - | am = an dem: يوم (am Montag)، أو عند/على (am Fenster). جدول الكلمات المدمجة في درس «Am Montag um acht»
im | - | im = in dem: في (im Mai، im Kino)
ins | - | ins = in das: إلى (ins Kino = إلى السينما)
zum | - | zum = zu dem: إلى (zum Arzt = إلى الطبيب)
zur | - | zur = zu der: إلى (zur Arbeit = إلى العمل)
beim | - | beim = bei dem: عند (beim Arzt = عند الطبيب)
vom | - | vom = von dem: من (vom Bahnhof)
in | - | في، أو إلى الداخل
an | - | على / عند، أو آخر فعل منفصل (rufe … an)
auf | - | على (فوق)، أو آخر فعل منفصل (stehe … auf)
aus | - | من (بلد)، أو آخر فعل منفصل (fällt … aus)
bei | - | عند
mit | - | مع، أو بـ (mit dem Bus = بالحافلة)
nach | - | إلى (مدينة/بلد)، أو بعد (nach dem Essen)
von | - | من، أو للملكية
zu | - | إلى (إلى شخص)، أو «جدًا / أكثر من اللازم» قبل الصفة: zu teuer = غالٍ جدًا
für | - | من أجل / لـ: für dich = من أجلك
um | - | في الساعة (um acht)، أو حول
bis | - | حتى: bis morgen = أراك غدًا
seit | - | منذ (لمدة ما زالت مستمرة): seit zwei Jahren = منذ سنتين
ab | - | ابتداءً من: ab Montag = ابتداءً من يوم الاثنين
neben | - | بجانب
vor | - | أمام، أو قبل، أو «إلا» في الساعة: zehn vor acht = الثامنة إلا عشر دقائق
hinter | - | خلف، وراء
über | - | فوق، أو عن
unter | - | تحت، أو أقل من
zwischen | - | بين
gegenüber | - | مقابل
ohne | - | بدون
pro | - | في الـ (لكل): pro Woche = في الأسبوع
per | - | بـ (وسيلة): per E-Mail = بالبريد الإلكتروني
und | - | و
oder | - | أم / أو
aber | - | لكن
denn | - | لأنّ، وفي السؤال يلطّفه: Was ist denn los? = ماذا حدث إذن؟
sondern | - | بل (بعد نفي): nicht heute, sondern morgen = ليس اليوم، بل غدًا
dass | - | أنّ: Ich glaube, dass … = أظن أنّ …
wenn | - | إذا / عندما
weil | - | لأنّ
also | - | أي / إذن
dann | - | ثم، أو إذن
nicht | - | لا / ليس
nichts | - | لا شيء
noch | - | ما زال، أو أيضًا: noch einmal = مرة أخرى
schon | - | بالفعل / قد
auch | - | أيضًا
nur | - | فقط
sehr | - | جدًا
ganz | - | تمامًا / كله
gern | - | بسرور، عن رغبة
lieber | gern | أفضّل: Ich trinke lieber Tee = أفضّل شرب الشاي. وفي أول الرسالة: Lieber Paul = عزيزي بول
liebsten | gern | أكثر ما أحبه: am liebsten
Liebe | lieb | العزيزة/الأعزاء (في أول الرسالة): Liebe Mona = عزيزتي منى
liebe | lieb | عزيز، أو «أحب» (ich liebe)، و liebe Grüße = مع حبي
doch | - | بلى (ردًّا على سؤال منفي)، أو للتأكيد: Komm doch! = تعالَ إذن!
mal | - | مرة، أو يلطّف الأمر: Schau mal! = انظر!
ja | - | نعم، أو للتأكيد: Du weißt ja = أنت تعرف أصلًا
nein | - | لا
bitte | - | من فضلك، أو تفضّل
danke | - | شكرًا
Hallo | - | أهلًا / ألو
Tschüss | - | مع السلامة
Okay okay | - | حسنًا
Oh Ach Ah Hm Na | - | آه / همم (تعجب)
Entschuldigung | - | عفوًا / آسف
hier | - | هنا
dort da | - | هناك، و da قد تعني «موجود»: Ist er da? = هل هو موجود؟
heute | - | اليوم
morgen | - | غدًا، و Morgen بحرف كبير = الصباح
gestern | - | أمس
jetzt | - | الآن
immer | - | دائمًا
oft | - | كثيرًا (غالبًا)
manchmal | - | أحيانًا
nie | - | أبدًا
wieder | - | مرة أخرى
zusammen | - | معًا
allein | - | وحدي
alle | - | كل الناس / الجميع
alles | - | كل شيء
viel viele vielen | viel | كثير
wer | - | مَن
was | - | ماذا، ما
wo | - | أين
wohin | - | إلى أين
woher | - | من أين
wann | - | متى
wie | - | كيف، أو مثل
warum | - | لماذا
welche welcher welches welchem welchen | welch- | أيّ: Welche Farbe? = أيّ لون؟
dieser diese dieses diesen diesem | dies- | هذا / هذه (للقريب): diese Woche = هذا الأسبوع
man | - | المرء / الناس (كلام عام): Man darf hier nicht rauchen = التدخين ممنوع هنا
Herr Herrn | Herr | السيد
Frau | - | السيدة / المرأة / الزوجة
Euro | - | يورو
Cent | - | سنت (١٠٠ سنت = يورو)
Kilo | - | كيلو
Uhr | - | الساعة: um acht Uhr = في الساعة الثامنة
Tag Tage Tagen | der Tag | اليوم، و Guten Tag = طاب يومك
Jahr Jahre Jahren | das Jahr | السنة: zehn Jahre alt = عمره عشر سنوات
Woche Wochen | die Woche | الأسبوع
Monat Monate Monaten | der Monat | الشهر
Stunde Stunden | die Stunde | الساعة (مدة)
Minute Minuten | die Minute | الدقيقة
Hause | Haus | البيت: zu Hause = في البيت، nach Hause = إلى البيت
Guten | gut | Guten Tag = طاب يومك، Guten Morgen = صباح الخير
Vielen | viel | Vielen Dank = شكرًا جزيلًا
Grüße Grüßen | der Gruß | تحيات: Viele Grüße = مع تحياتي
Besserung | - | Gute Besserung = أتمنى لك الشفاء العاجل
weh | - | tut weh = يؤلم
leid | - | tut mir leid = أنا آسف
Montag | - | الاثنين
Dienstag | - | الثلاثاء
Mittwoch | - | الأربعاء
Donnerstag | - | الخميس
Freitag | - | الجمعة
Samstag | - | السبت
Sonntag | - | الأحد
Wochenende | - | عطلة نهاية الأسبوع (السبت والأحد)
Januar | - | يناير
Februar | - | فبراير
März | - | مارس
April | - | أبريل
Mai | - | مايو
Juni | - | يونيو
Juli | - | يوليو
August | - | أغسطس
September | - | سبتمبر
Oktober | - | أكتوبر
November | - | نوفمبر
Dezember | - | ديسمبر
Frühling | - | الربيع
Sommer | - | الصيف
Herbst | - | الخريف
Winter | - | الشتاء
Vormittag | - | الصباح (قبل الظهر)
Nachmittag | - | بعد الظهر
Abend | - | المساء / الليل
morgens | - | صباحًا (كل يوم)
abends | - | مساءً (كل يوم)
Deutschland | - | ألمانيا
Deutsch | - | الألمانية (اللغة)
Ägypten | - | مصر
Kairo | - | القاهرة
Wien | - | ڤيينا
Köln | - | كولونيا
München | - | ميونخ
Seite | - | الصفحة: auf Seite 34 = في صفحة ٣٤
wegen | - | بسبب
Koch | - | الطبّاخ (اسمًا). والفعل kochen = يطبخ
Halt | - | قِف! / توقّف
Café Caf | - | المقهى
online | - | عبر الإنترنت
lieb | - | عزيز / لطيف
Essen | essen | الطعام (اسمًا بحرف كبير). والفعل essen = يأكل
jeder jede jedes jeden jedem | jed- | كل: jeden Tag = كل يوم
passt passen | passen | يناسب / يصلح: Das passt = هذا مناسب
rufe rufst ruft rufen Ruf | anrufen | يتصل (anrufen فعل منفصل: Ich rufe dich an = سأتصل بك)
ziehe ziehst zieht ziehen | ziehen | يسحب / ينتقل: zieht ein = ينتقل إلى شقة، zieht aus = يترك الشقة
fern | fernsehen | fernsehen فعل منفصل: Er sieht fern = يشاهد التلفاز
los | - | Was ist los? = ماذا حدث؟
offen | - | مفتوح
schwarz | - | أسود
rot | - | أحمر
extra | - | إضافي (على الحساب)
circa | - | حوالي
natürlich | - | طبعًا
direkt | - | مباشرة
genug | - | كافٍ، بما يكفي
erst | - | لم … إلا / ليس قبل: erst um zehn = ليس قبل الساعة العاشرة
danach | - | بعد ذلك
vorne | - | في الأمام
anderen andere anderer anderes | ander- | الآخر / الآخرون
nächsten nächste nächster nächstes | nächst- | القادم: nächste Woche = الأسبوع القادم
dreimal zweimal einmal viermal | -mal | مرة/مرات: einmal = مرة، zweimal = مرتين، dreimal = ثلاث مرات
Dr | - | دكتور (لقب)
Mail | E-Mail | البريد الإلكتروني
Mo Di Mi Do Fr Sa So | - | اختصار اسم اليوم: Mo = الاثنين، Di = الثلاثاء، Mi = الأربعاء، Do = الخميس، Fr = الجمعة، Sa = السبت، So = الأحد
Verspätung Verspätungen | die Verspätung | التأخير: Der Zug hat Verspätung = القطار متأخر
Markt Märkte Markts | der Markt | السوق
Regal Regale Regalen | das Regal | الرف
Nebenkosten | die Nebenkosten | تكاليف السكن الإضافية فوق الإيجار (الماء والكهرباء والتدفئة)
Lager Lagers | das Lager | المخزن
Amt Ämter Amts | das Amt | الدائرة الحكومية
Pizza Pizzen Pizzas | die Pizza | البيتزا
Führerschein Führerscheine | der Führerschein | رخصة القيادة
Rad Räder | das Rad | الدراجة: Rad fahren = يركب الدراجة
Museum Museen | das Museum | المتحف
Ampel Ampeln | die Ampel | إشارة المرور
Gate Gates | das Gate | بوابة الطائرة في المطار
Mitarbeiter Mitarbeiterin Mitarbeiterinnen Mitarbeitern | der Mitarbeiter | الموظف / الزميل في العمل
Bürgeramt Bürgeramts | das Bürgeramt | مكتب خدمة المواطنين (تسجيل السكن والأوراق)
Gitarre Gitarren | die Gitarre | الجيتار
Krimi Krimis | der Krimi | فيلم أو رواية بوليسية
Position Positionen | die Position | المكان / الترتيب: Position zwei = المكان الثاني
Aussagesatz Aussagesätze | der Aussagesatz | الجملة الخبرية (ليست سؤالًا ولا أمرًا)
Verb Verben | das Verb | الفعل (في القواعد)
Schraube Schrauben | die Schraube | المسمار الملولب
spazieren | - | يتمشّى: spazieren gehen = يذهب للتمشية
Mitnehmen mitnehmen | mitnehmen | يأخذ معه: zum Mitnehmen = طعام يُؤخذ خارج المطعم
Kellner Kellnerin Kellnerinnen | der Kellner | النادل / النادلة
Kundin Kundinnen | der Kunde | الزبونة / الزبونات: Liebe Kundinnen und Kunden = عملاءنا الأعزاء
Kollegin Kolleginnen | der Kollege | الزميلة في العمل
Gute | gut | جيد، وفي Alles Gute = أطيب التمنيات / كل عام وأنت بخير. وGute Nacht = تصبح على خير
Flur Flure | der Flur | الممر (داخل البيت)
Mechaniker Mechanikerin | der Mechaniker | الميكانيكي
bieten bietet bietest biete | bieten | يقدّم / يعرض: Wir bieten … = نقدّم …
Deutschen Deutsche Deutscher | der/die Deutsche | الألماني / الألمان (الناس). وأيضًا صفة: die deutsche Sprache = اللغة الألمانية
füllen Füllen fülle füllt | füllen | يملأ: Füllen Sie das Formular aus = املأ الاستمارة (ausfüllen = يملأ ورقة، فعل منفصل و aus في الآخر)
Norden | der Norden | الشمال
Süden | der Süden | الجنوب
Pension Pensionen | die Pension | نُزُل (فندق صغير رخيص)
Flug Flüge Fluges | der Flug | الرحلة بالطائرة
steigen steigt steige | steigen | يصعد، ومع جزء في الآخر: umsteigen = يغيّر، einsteigen = يركب، aussteigen = ينزل: Steigen Sie in den Bus um = غيّر واركب الحافلة
dabei | - | معك / معه: Haben Sie Ihren Ausweis dabei? = هل بطاقة الهوية معك؟
PIN | die PIN | الرقم السري للبطاقة
Ball Bälle | der Ball | الكرة
WBS | der WBS | اختصار Wohnberechtigungsschein: وثيقة تسمح لك بالسكن في شقة مدعومة من الحكومة
Wohnberechtigungsschein | der Wohnberechtigungsschein | وثيقة تسمح لك بالسكن في شقة مدعومة من الحكومة (WBS)
Kabel | das Kabel | السلك / الكابل
Mama | die Mama | ماما (الأم بأسلوب عائلي)
Papa | der Papa | بابا (الأب بأسلوب عائلي)
Staat Staaten | der Staat | الدولة
Kirche Kirchen | die Kirche | الكنيسة
Kirsche Kirschen | die Kirsche | الكرز
Essig | der Essig | الخل
Liter | der Liter | لتر
lade lädt lädst laden | einladen | يدعو: Ich lade dich ein = أنا أدعوك (ein في الآخر). وبدون ein: laden = يشحن (الهاتف) / يحمّل
Hund Hunde Hunden | der Hund | الكلب / الكلاب
Brille Brillen | die Brille | النظارة
Schnell | schnell | سريع (هنا اسم شركة نقل)
Team Teams | das Team | الفريق (في العمل)
Krankmeldung Krankmeldungen | die Krankmeldung | ورقة الإجازة المرضية من الطبيب
Meeting Meetings | das Meeting | الاجتماع
starke stark starken starker | stark | قوي / شديد: starke Schmerzen = ألم شديد
hin | - | إلى هناك (اتجاه بعيد عنك): Legen Sie sich hin = استلقِ
Schlafen | schlafen | النوم: vor dem Schlafen = قبل النوم
besten beste bester | gut | الأفضل: am besten = الأفضل أن …
Notdienst | der Notdienst | خدمة الطوارئ / المناوبة (صيدلية أو طبيب يعمل ليلًا)
umsteigen | - | يغيّر (من وسيلة مواصلات إلى أخرى): Ich muss einmal umsteigen = يجب أن أغيّر مرة واحدة
Regionalexpress | der Regionalexpress | قطار إقليمي سريع (بين المدن القريبة)
wärmer | warm | أدفأ (تفضيل warm)
Bestätigung Bestätigungen | die Bestätigung | التأكيد / ورقة تُثبت شيئًا
eröffnen | - | يفتح (حسابًا أو متجرًا): ein Konto eröffnen = يفتح حسابًا
abheben | - | يسحب نقودًا من البنك
Wem | wer | لِمَن: Wem gehört das? = لِمَن هذا؟
Prepaid | - | مسبق الدفع (بطاقة هاتف تُشحن)
buchen bucht buche | buchen | يحجز
funktioniert funktionieren funktioniere | funktionieren | يعمل (جهاز أو بطاقة): Das funktioniert nicht = هذا لا يعمل
Anfänger Anfängerin | der Anfänger | المبتدئ
Gehörschutz | der Gehörschutz | واقيات الأذن (في العمل)
USA | die USA | أمريكا
Magst | mögen | تحب: Magst du Fisch? = هل تحب السمك؟
Lieblingsessen | das Lieblingsessen | الأكلة المفضلة
frisch frische frischen frisches | frisch | طازج
Zucker | der Zucker | السكر
Gurke Gurken | die Gurke | الخيار
Pfeffer | der Pfeffer | الفلفل الأسود
Pullover Pulli | der Pullover | السترة الصوفية
Cola | die Cola | الكولا
Ingenieur Ingenieurin | der Ingenieur | المهندس
braun braune braunen | braun | بنّي
wünsche wünschen wünscht | wünschen | يتمنى: Ich wünsche dir alles Gute = أتمنى لك كل خير
Versprochen versprechen | versprechen | وَعَد: Versprochen! = أعدك!
gar | - | إطلاقًا (مع النفي): gar nicht = إطلاقًا / أبدًا
allem alles alle | alles | كل شيء: mit allem = بكل شيء
Knopf Knöpfe | der Knopf | الزر
annehmen | - | يستلم / يقبل: ein Paket annehmen = يستلم طردًا
Schublade Schubladen | die Schublade | الدرج
Haustür Haustüren | die Haustür | باب العمارة / باب البيت
Hausmeister Hausmeisterin | der Hausmeister | البوّاب / المسؤول عن العمارة
Lieferung Lieferungen | die Lieferung | التوصيل
Flohmarkt Flohmärkte | der Flohmarkt | سوق الأشياء المستعملة
Umzug Umzüge Umzugs | der Umzug | الانتقال من شقة إلى أخرى
klingeln klingelt klingle | klingeln | يقرع الجرس / يرنّ
Frühschicht | die Frühschicht | المناوبة الصباحية
Spätschicht | die Spätschicht | المناوبة المتأخرة (بعد الظهر)
Nachtschicht | die Nachtschicht | المناوبة الليلية
fange fängt fängst anfangen | anfangen | يبدأ: Ich fange um acht an = أبدأ في الساعة ٨ (an في الآخر). وبدون an: fangen = يمسك / يلتقط
Karton Kartons | der Karton | الصندوق الكرتوني
nass nasse | nass | مبلول، رطب
Stopp | - | قِف! / كفى!
gesagt | sagen | قال (sagen في الماضي): Was hat er gesagt? = ماذا قال؟
Kinder Kindern | das Kind | الأطفال: mit Kindern = مع الأطفال
geschlafen | schlafen | نام (schlafen في الماضي): Ich habe lange geschlafen = نمت طويلًا
gefragt | fragen | سأل (fragen في الماضي)
Lebenslauf | der Lebenslauf | السيرة الذاتية
länger | lang | أطول / أكثر (وقتًا): nicht länger als = ليس أكثر من
Yoga | das Yoga | اليوجا
joggen | - | يجري (رياضة)
Stern Sterne | der Stern | النجمة (هنا اسم صيدلية)
ICE | der ICE | أسرع قطار في ألمانيا (بين المدن الكبيرة)
lassen lässt lasse | lassen | يترك: Wo kann ich mein Gepäck lassen? = أين يمكنني أن أترك أمتعتي؟
ans | an das | إلى / على (an + das): ans Meer = إلى البحر
Schloss Schlösser | das Schloss | القصر (وأيضًا القفل)
schnellsten | schnell | الأسرع: am schnellsten = الأسرع
teuersten | teuer | الأغلى: am teuersten = الأغلى
älter | alt | أكبر (في السن) / أقدم: älter als ich = أكبر مني
Krone | die Krone | التاج (هنا اسم فندق)
inklusive | - | شامل: Frühstück inklusive = الفطور مشمول
jüngsten jünger | jung | الأصغر: am jüngsten = الأصغر
Mantel Mäntel | der Mantel | المعطف
Berg Berge | der Berg | الجبل
Passagier Passagiere | der Passagier | الراكب (في الطائرة)
Meldebescheinigung | die Meldebescheinigung | شهادة تسجيل السكن من البلدية
Kreuzen kreuzen | ankreuzen | يضع علامة ✗: Kreuzen Sie … an = ضع علامة على … (an في الآخر)
Abholung | die Abholung | الاستلام (تذهب لتأخذ الشيء بنفسك)
Laptop Laptops | der Laptop | الحاسوب المحمول
Hülle Hüllen | die Hülle | الغلاف (غطاء الهاتف المحمول)
Vertrag Verträge | der Vertrag | العقد
blaue blau blauen blauer blaues | blau | أزرق
Ergänzen ergänzen ergänzt | ergänzen | يكمّل / يملأ: Ergänzen Sie die Lücken = املأ الفراغات
telefonisch | - | بالهاتف
Band Bands | die Band | الفرقة الموسيقية
Lesen | lesen | القراءة
Affe Affen | der Affe | القرد
Mütze Mützen | die Mütze | القبعة الصوفية
Komödie Komödien | die Komödie | فيلم كوميدي
trocken | - | جاف (جو بلا مطر)
sonnig | - | مشمس
Nord | der Norden | شمال (في اسم مكان): Hallenbad Nord = مسبح الشمال
verlassen verlässt | verlassen | يترك / يغادر مكانًا: Bitte verlassen Sie das Wasser = اخرجوا من الماء من فضلكم
meistens | - | غالبًا / في أغلب الأحيان
App Apps | die App | تطبيق على الهاتف المحمول
Original | das Original | الأصل
Tel | das Telefon | اختصار Telefon: رقم الهاتف
gilt gelten | gelten | ساري المفعول: Das Angebot gilt bis 18 Uhr = العرض سارٍ حتى الساعة ٦ مساءً
Zentrum Zentren | das Zentrum | وسط المدينة / المركز
Sorry | - | آسف (كلمة إنجليزية تُستعمل في الكلام اليومي)
Schwarzen | schwarz | أسود: das Schwarze Brett = لوحة الإعلانات
Brett Bretter | das Brett | اللوح: das Schwarze Brett = لوحة الإعلانات
Lerntreff | der Lerntreff | لقاء للدراسة الجماعية
Fehlen | fehlen | الغياب: sein Fehlen = غيابه
fangen | - | يبدأ إذا جاءت معه an في الآخر (anfangen): Wir fangen mit der Schule an = نبدأ بالمدرسة. وبدون an = يمسك / يلتقط
Mathe | die Mathe | الرياضيات (اختصار Mathematik)
Wohnen | wohnen | السكن: das Amt für Wohnen = مكتب السكن
Jobcenter | das Jobcenter | مكتب العمل (الذي يساعدك في إيجاد عمل ويصرف المساعدة)
Türkisch | - | التركية (اللغة)
Schutzhaube | die Schutzhaube | غطاء الحماية (على الآلة)
ausschalten | - | يُطفئ (جهازًا أو آلة)
Stecker | der Stecker | القابس
Klebeband | das Klebeband | شريط لاصق
Garage Garagen | die Garage | المرآب
Rolle Rollen | die Rolle | لفّة، بَكَرة
Sicherheitsschuhe Sicherheitsschuhen | der Sicherheitsschuh | حذاء الأمان (في العمل)
Gabelstapler | der Gabelstapler | الرافعة الشوكية (مركبة بشوكة ترفع المنصّات)
Techniker Technikerin | der Techniker | الفني
Lass lasst | lassen | هيّا / دعنا: Lass uns … = هيّا بنا …
Kinderabteilung | die Kinderabteilung | قسم الأطفال
Patient Patienten Patientin | der Patient | المريض / المرضى
Leine | die Leine | مِقود الكلب (الحبل الذي تمسكه به)
Getränk Getränke Getränken | das Getränk | المشروب
Treffen | das Treffen | اللقاء / المقابلة
Mailbox | die Mailbox | البريد الصوتي في الهاتف المحمول
Grüß | grüßen | سلِّم: Grüß Gott = السلام عليكم (جنوب ألمانيا والنمسا)
Gott | der Gott | الله: Grüß Gott = السلام عليكم (جنوب ألمانيا والنمسا)
Servus | - | أهلًا، وأيضًا مع السلامة (جنوب ألمانيا والنمسا، بين الأصدقاء)
Grüezi | - | السلام عليكم (سويسرا)
Ofen Öfen | der Ofen | الفرن
Französisch | - | الفرنسية (اللغة)
Länder Ländern | das Land | البلاد
zähle zählen zählt | zählen | يعدّ: Ich zähle bis hundert = أعدّ حتى مئة
gewohnt | wohnen | سكن (wohnen في الماضي): Ich habe in Kairo gewohnt = كنت أسكن في القاهرة
darüber Darüber | - | عن ذلك / في هذا الموضوع
Aufstehen | aufstehen | الاستيقاظ: nach dem Aufstehen = بعد الاستيقاظ
Kalender | der Kalender | التقويم / المفكرة
Schokolade | die Schokolade | الشوكولاتة
Koschari | - | الكشري
Nudeln | die Nudel | المعكرونة
Linsen | die Linse | العدس
Ful | - | الفول
Brezel Brezeln | die Brezel | البريتزل (خبز ملفوف على شكل عقدة)
Pommes frites | die Pommes | بطاطس مقلية
Scheibe Scheiben | die Scheibe | شريحة: in Scheiben schneiden = يقطّع شرائح
frisches | frisch | طازج
verschiedene verschieden verschiedenen | verschieden | مختلف / متنوع: Das ist verschieden = هذا يختلف
Gramm | das Gramm | جرام
Viertelkilo | das Viertelkilo | ربع كيلو
anderthalb | - | واحد ونصف: anderthalb Kilo = كيلو ونصف
Kassenbon | der Kassenbon | إيصال الدفع (الفاتورة)
Schwarz | schwarz | أسود (اللون): in Schwarz = باللون الأسود
Mittag | der Mittag | الظهر: zu Mittag essen = يتناول الغداء
geschieden | - | مطلّق
Onkel | der Onkel | العم / الخال
Tante Tanten | die Tante | العمة / الخالة
Spanisch | - | الإسبانية (اللغة)
Bekannter Bekannte Bekannten | der/die Bekannte | شخص أعرفه (من معارفي)
blond blonde | blond | أشقر
Sänger Sängerin | der Sänger | المغني / المغنية
gleichfalls | - | وأنت أيضًا (ردًّا على تمنٍّ)
Wohl | das Wohl | الصحة: Zum Wohl! = في صحتك!
schenke schenken schenkt | schenken | يُهدي
egal | - | سيّان: Das ist mir egal = هذا لا يهمّني
schaffst schaffen schafft schaffe | schaffen | ينجح في إنجاز الشيء: Das schaffst du! = ستنجح في ذلك!
ausverkauft | - | نفد بالكامل (بيع كله)
Mal | das Mal | مرة: nächstes Mal = المرة القادمة
fühlt fühlen fühle fühlst | fühlen | يشعر: Wie fühlst du dich? = بماذا تشعر؟
Kleid Kleider | das Kleid | الفستان
Kuss Küsse | der Kuss | قُبلة (في آخر رسالة بين المقرّبين)
Kaution | die Kaution | مبلغ التأمين (مال تدفعه لصاحب الشقة ويُرَدّ إليك)
aufhalten | - | يُمسك الباب مفتوحًا لشخص
Kiste Kisten | die Kiste | الصندوق
hinbringen | - | يوصل شيئًا إلى مكان
Mülltonne Mülltonnen | die Mülltonne | صندوق القمامة
trennen trennt | trennen | يفصل: den Müll trennen = يفرز القمامة (ورق وبلاستيك وغير ذلك)
parken parkt | parken | يركن السيارة
seien | sein | كن (أمر مهذب مع Sie): Seien Sie leise = اخفض صوتك من فضلك
möblierte möbliert | möbliert | مفروش (شقة أو غرفة بالأثاث)
Kraft | die Kraft | القوة (هنا اسم متجر أثاث)
Vermietung | die Vermietung | التأجير: Auto-Vermietung = تأجير السيارات
vormittags | - | صباحًا (قبل الظهر)
nachmittags | - | بعد الظهر
Freitagnachmittag | der Freitagnachmittag | الجمعة بعد الظهر
Pflegehelferin Pflegehelfer | der Pflegehelfer | مساعد / مساعدة تمريض
beruflich | - | في العمل، مهنيًّا: Was machst du beruflich? = ما عملك؟
anstrengend | - | مُتعِب
zuständig | - | المسؤول عن: Wer ist zuständig? = مَن المسؤول؟
anfassen | - | يلمس: Nicht anfassen! = لا تلمس!
erreichen erreicht | erreichen | يتصل بشخص (بالهاتف) / يلحق: Sie erreichen mich unter … = يمكنك الاتصال بي على …
wen | wer | مَن (مفعولًا به): An wen? = إلى مَن؟
Stufe Stufen | die Stufe | الدرجة (درجة السلم)
Leitung Leitungen | die Leitung | الخط (في الهاتف): Die Leitung ist besetzt = الخط مشغول
Ausbildung | die Ausbildung | التدريب المهني (دراسة وعمل معًا لتعلّم مهنة)
Kfz | das Kfz | اختصار Kraftfahrzeug: سيارة: Kfz-Werkstatt = ورشة سيارات
Sekretärin Sekretär | die Sekretärin | السكرتيرة
gesehen | sehen | رأى (sehen في الماضي): einen Film gesehen = شاهد فيلمًا
Wen | wer | مَن (مفعولًا به): Wen hat sie besucht? = مَن زارت؟
Letzte Letztes Letzten letzte letztes letzten letzter | letzt- | الماضي / الأخير: letzte Woche = الأسبوع الماضي
geglaubt | glauben | صدّق (glauben في الماضي)
gekommen | kommen | جاء (kommen في الماضي): Der Bus ist nicht gekommen = لم تأتِ الحافلة
Schicht Schichten | die Schicht | المناوبة
Schnupfen | der Schnupfen | الزكام
hohes hohe hohen hoher | hoch | عالٍ، مرتفع: hohes Fieber = حمّى شديدة
Mittwochnachmittag | der Mittwochnachmittag | الأربعاء بعد الظهر
Aaah | - | آآآه (الصوت الذي تقوله عند الطبيب وفمك مفتوح)
Atmen atmen atmet | atmen | يتنفّس: Atmen Sie tief ein = خذ نفسًا عميقًا (einatmen = يأخذ نفسًا، فعل منفصل و ein في الآخر)
tief | - | عميق
wiederkommen | - | يعود مرة أخرى
schlimmer | schlimm | أسوأ / ازداد الألم
Löffel | der Löffel | الملعقة
krankgeschrieben | krankschreiben | في إجازة مرضية بورقة من الطبيب
Alkohol | der Alkohol | الكحول
Süßigkeiten | die Süßigkeit | الحلويات
Notruf | der Notruf | رقم الطوارئ (١١٢ في ألمانيا)
Feuerwehr | die Feuerwehr | الإطفاء
Rettungsdienst | der Rettungsdienst | الإسعاف
Rot | rot | الأحمر: bei Rot = عندما تكون الإشارة حمراء
niemand | - | لا أحد
schalten | - | يشغّل أو يُطفئ حسب الجزء الذي في الآخر: ausschalten = يُطفئ، einschalten = يشغّل: Schalten Sie Ihr Handy aus = أطفئ هاتفك المحمول
nah nahe | nah | قريب
Normalerweise normalerweise | - | عادةً
hält Hält halten halte | halten | يتوقف (حافلة أو قطار): Der Bus hält hier = تتوقف الحافلة هنا
Westen | der Westen | الغرب
Osten | der Osten | الشرق
Mannschaft Mannschaften | die Mannschaft | الفريق (في الرياضة)
Bergen | der Berg | الجبال: in den Bergen = في الجبال
windig | - | عاصف، فيه رياح
schneit schneien | schneien | يتساقط الثلج: Es schneit = الثلج يتساقط
Hafen Häfen | der Hafen | الميناء
Brunnen | der Brunnen | النافورة / البئر
bewölkt | - | غائم (السماء مليئة بالسحب)
überall | - | في كل مكان
stark | - | قوي / شديد
Vergiss vergiss vergessen vergesse vergisst | vergessen | ينسى: Vergiss … nicht! = لا تنسَ …!
aufs | auf das | على (auf + das): Blick aufs Meer = إطلالة على البحر
kälter | kalt | أبرد
größer größten | groß | أكبر: am größten = الأكبر
teurer | teuer | أغلى
heißesten | heiß | الأشدّ حرارة: am heißesten = أشدّ الأوقات حرارة
heißer | heiß | أشدّ حرارة / الجو أحرّ (تفضيل heiß)
Intercity | der Intercity | قطار سريع بين المدن (IC)
gebeten | bitten | طُلب منه (bitten في الماضي): Sie werden gebeten … = يُرجى منكم …
Linie Linien | die Linie | الخط (خط الحافلة أو الترام)
Jugendherberge | die Jugendherberge | بيت الشباب (فندق رخيص للشباب والعائلات)
Mietwagen | der Mietwagen | سيارة مستأجرة
Fahrradverleih | der Fahrradverleih | تأجير الدراجات
Dom | der Dom | الكاتدرائية (كنيسة كبيرة)
gratis | - | مجانًا
eingezogen | einziehen | سكن في شقة جديدة (einziehen في الماضي)
Würden würden würde | werden | طلب مهذب أو أمنية: Würden Sie mir helfen? = هل يمكنك مساعدتي؟ / Ich würde gern … = كنت أودّ …
Unterlagen | die Unterlagen | الأوراق / المستندات
einzahlen | - | يودع مالًا في الحساب
sogar | - | أيضًا / حتى: sogar bis 18 Uhr = بل حتى الساعة ٦ مساءً
Wertvolles wertvoll | wertvoll | شيء ثمين: nichts Wertvolles = لا شيء ثمين
bereit | - | مستعد، جاهز
Werktag Werktage Werktagen | der Werktag | يوم عمل (من الاثنين إلى السبت)
darin | - | فيه / فيها
Portemonnaie | das Portemonnaie | المحفظة
gestohlen | stehlen | سُرق (stehlen في الماضي)
rote rot roten roter rotes | rot | أحمر
SIM | die SIM-Karte | الشريحة: SIM-Karte = شريحة الهاتف المحمول
Gigabyte | das Gigabyte | جيجابايت (باقة إنترنت)
Lektion Lektionen | die Lektion | الدرس (في الكتاب)
melde melden meldet | melden | يبلّغ / يتواصل، وفي sich anmelden = يسجّل نفسه: Ich melde mich an = أسجّل نفسي (an في الآخر)
bestanden | bestehen | نجح (في امتحان): Ich habe bestanden = نجحت
rechnen | - | يحسب
erfahren | - | يعرف / يعرف بالتجربة
lehren | - | يدرّس / يعلّم
Arbeiter Arbeiterin | der Arbeiter | العامل
unglücklich | - | تعيس / غير سعيد
dunkelgrün | - | أخضر داكن
Verkauf | der Verkauf | البيع
Bewerbung Bewerbungen | die Bewerbung | التقدّم لوظيفة
Hemd Hemden | das Hemd | القميص
geehrte geehrter | - | المحترم: Sehr geehrte Damen und Herren = السادة المحترمون
Herren | der Herr | السادة: Damen und Herren = السيدات والسادة
Monats | der Monat | الشهر: Ende des Monats = آخر الشهر
Fotografieren | fotografieren | التصوير
Wandern | wandern | المشي في الطبيعة / الجبال
Theater | das Theater | المسرح
Letztes | letzt- | الماضي: letztes Jahr = العام الماضي
Zuhause | das Zuhause | البيت (المكان الذي تعيش فيه): ein neues Zuhause = بيت جديد
Elefant Elefanten | der Elefant | الفيل
nervt nerven | nerven | يُضجر / يزعج
Geschichte Geschichten | die Geschichte | القصة (وأيضًا التاريخ)
Joghurt | der Joghurt | اللبن الزبادي
Erdbeere Erdbeeren | die Erdbeere | الفراولة
Verkehrsfunk | der Verkehrsfunk | أخبار المرور في الإذاعة
Tod | der Tod | الموت
Hörer Hörerin Hörerinnen | der Hörer | المستمع (في الإذاعة)
statt | - | بدلًا من: statt Tee = بدلًا من الشاي. وفي Es findet statt = يُقام / يحدث (الفعل stattfinden منفصل)
Bestätigen bestätigen | bestätigen | يؤكّد
Taste Tasten | die Taste | الزر (في لوحة المفاتيح أو الهاتف)
Neuer neuer | neu | جديد: Neuer Termin = موعد جديد
Weiter | weiter | التالي (زر في موقع إلكتروني)
Hallenbad | das Hallenbad | مسبح داخلي (مغطّى)
Freibad | das Freibad | مسبح في الهواء الطلق
dienstags montags mittwochs donnerstags freitags samstags sonntags | - | كل يوم (ثلاثاء، اثنين، …): dienstags = كل ثلاثاء
Klang | der Klang | الصوت / النغمة (هنا اسم مدرسة موسيقى)
Klavier | das Klavier | البيانو
Absprache | die Absprache | الاتفاق: nach Absprache = بالاتفاق
Astoria | - | اسم سينما
Stadttheater | das Stadttheater | مسرح المدينة
Musical Musicals | das Musical | مسرحية غنائية
Lesung Lesungen | die Lesung | قراءة (كاتب يقرأ من كتابه أمام الجمهور)
leihen leiht | leihen | يستعير / يُعير
Pünktlichkeit | die Pünktlichkeit | الالتزام بالمواعيد
Freunden | der Freund | الأصدقاء: bei Freunden = عند الأصدقاء
Chefin | der Chef | المديرة
zueinander | - | لبعضهم بعضًا
ältere älteren | alt | الأكبر سنًّا: ältere Kollegen = الزملاء الأكبر سنًّا
Liste Listen | die Liste | القائمة
trennbaren trennbar trennbare | trennbar | قابل للفصل: trennbare Verben = أفعال منفصلة (anrufen → rufe … an)
Heft Hefte | das Heft | الدفتر
Zuwanderer | der Zuwanderer | المهاجر (الذي جاء ليعيش في البلد)
Heizung Heizungen | die Heizung | التدفئة (المدفأة في البيت)
Akkusativ | der Akkusativ | حالة المفعول به (den/einen …)
Dativ | der Dativ | الحالة بعد mit/bei/zu … (dem/einer …)
dumm | - | غبي
Tabelle Tabellen | die Tabelle | الجدول
Nomen | das Nomen | الاسم (في القواعد)
auswendig | - | عن ظهر قلب (حفظ حرفي): auswendig lernen = يحفظ عن ظهر قلب
Untertitel Untertiteln | der Untertitel | الترجمة المكتوبة أسفل الفيلم
aufschreiben | - | يكتب (حتى لا ينساه)
kreuzen | ankreuzen | يضع علامة ✗: Kreuzen Sie an = ضع علامة (an في الآخر)
rein | herein | إلى الداخل: Kommen Sie rein = تفضّل بالدخول
angefangen | anfangen | بدأ (anfangen في الماضي)
aufgehört | aufhören | انتهى / توقّف (aufhören في الماضي)
mitgebracht | mitbringen | أحضر معه (mitbringen في الماضي)
Briefen | der Brief | الرسائل: bei Briefen = في الرسائل
Ämtern | das Amt | الدوائر الحكومية
Kita Kitas | die Kita | روضة الأطفال
vertraulich | - | سرّي (لن يعرفه أحد)
Lindenweg Kirchweg Rosenweg | - | اسم شارع (Weg = طريق)
Stadtwerke | die Stadtwerke | شركة المدينة للماء والكهرباء والغاز
dazu | - | عن ذلك / معه: Haben Sie Informationen dazu? = هل لديكم معلومات عن ذلك؟
Berater Beraterin | der Berater | المستشار
zurückgekommen | zurückkommen | عاد (zurückkommen في الماضي)
leer | - | فارغ
Kasten | der Kasten | الصندوق: Erste-Hilfe-Kasten = حقيبة الإسعافات الأولية
aufsetzen | - | يضع على رأسه (نظارة، خوذة، سماعات)
Händen Hände | die Hand | اليدان
laufende laufend | laufen | يعمل (آلة): die laufende Säge = المنشار وهو يعمل
greifen | - | يمدّ يده ويمسك
leisten | - | يقدّم: Erste Hilfe leisten = يقدّم الإسعافات الأولية
Meister Meisterin | der Meister | المعلّم (الحِرفي المسؤول في الورشة)
Abdeckfolie | die Abdeckfolie | غطاء بلاستيكي (وقت الطلاء)
Farbrolle Farbrollen | die Farbrolle | أسطوانة الطلاء
Pinsel | der Pinsel | الفرشاة
Material Materialien | das Material | المواد
Folie | die Folie | الغطاء البلاستيكي
abdecken | - | يغطّي
insgesamt | - | في المجموع / الإجمالي
streichen | - | يطلي (جدارًا أو بابًا)
Fast fast | fast | تقريبًا
Container | der Container | حاوية قمامة كبيرة
Bemerkung Bemerkungen | die Bemerkung | الملاحظة
kontrollieren | - | يتأكد / يراجع
sauber | - | نظيف
Schuhen Schuhe | der Schuh | الأحذية
Palette Paletten | die Palette | المنصّة الخشبية (لوح خشب تُحمل عليه البضائع)
Handschuhe Handschuhen | der Handschuh | القفازات
getrunken | trinken | شرب (trinken في الماضي)
Günstig | günstig | رخيص (هنا اسم متجر)
Gebrauchte gebraucht gebrauchte | gebraucht | مستعمل
selbst | - | بنفسك: Abholung selbst = الاستلام عليك
Rosa | - | اسم نُزُل (وأيضًا اللون الوردي)
Bürotür | die Bürotür | باب المكتب
beiden beide | beide | الاثنان: die beiden = هذان الاثنان
vorbei | vorbeibringen / vorbeikommen | يمرّ: Bringen Sie es vorbei = مُرّ وأحضره
Trinken | trinken | الشرب: Essen und Trinken = طعام وشراب
Vereinbarung | die Vereinbarung | الاتفاق: nach Vereinbarung = بالاتفاق
Sicher | sicher | أمان (هنا اسم مدرسة)
Fahrradfahren | das Fahrradfahren | ركوب الدراجات
Süd | der Süden | جنوب (في اسم مكان): Köln-Süd = جنوب كولونيا
Buchhandlung | die Buchhandlung | متجر كتب، مكتبة
Arbeitssuchende | der/die Arbeitssuchende | الباحث عن عمل
Vertretung | die Vertretung | البديل (طبيب مكان طبيب)
führen | - | يقود: an der Leine führen = يقود الكلب بالمِقود
rund | - | حول: rund um die Uhr = على مدار ٢٤ ساعة
eines | ein | أداة النكرة في حالة الملكية (Genitiv): wegen eines Unfalls = بسبب حادثة
Unfalls | der Unfall | الحادثة: wegen eines Unfalls = بسبب حادثة
Reinigung | die Reinigung | التنظيف (وأيضًا محل التنظيف الجاف)
SMS | die SMS | رسالة نصية على الهاتف المحمول
schenken | - | يُهدي
Familienzentrum | das Familienzentrum | مركز العائلة
Seniorenzentrum | das Seniorenzentrum | مركز كبار السن
Nil | der Nil | النيل
Sprachtandem | das Sprachtandem | تبادل لغوي (تعلّمه لغتك ويعلّمك لغته)
Plus | - | زائد (هنا اسم مدرسة)
Mobil | mobil | هاتف محمول (هنا اسم متجر)
Elektro | - | كهربائي / إلكترونيات: Elektro-Markt = متجر إلكترونيات
Auswahl | die Auswahl | الاختيارات
Mails | die E-Mail | رسائل البريد الإلكتروني
Kochen | kochen | الطبخ: zum Kochen = للطبخ
Stadtbad | das Stadtbad | مسبح المدينة
CHF | - | فرنك سويسري
Besichtigung | die Besichtigung | معاينة الشقة
Patientinnen | der Patient | المريضات: Liebe Patientinnen und Patienten = حضرات المرضى
Parkverwaltung | die Parkverwaltung | إدارة الحديقة العامة
Mittagsmenü | das Mittagsmenü | وجبة الغداء
Hütte Hütten | die Hütte | الكوخ
Berge | der Berg | الجبال
decken | - | يغطّي: den Tisch decken = يجهّز المائدة
Beste | gut | الأفضل / أجمل شيء: das Beste = أجمل شيء
ganze ganz ganzen | ganz | كلّه: die ganze Familie = العائلة كلها
Spaß | der Spaß | المتعة: Das macht Spaß = هذا ممتع
Herrlich herrlich | herrlich | رائع
ruf | anrufen | اتصل: Ruf mich an = اتصل بي (an في الآخر)
leiser | leise | أهدأ (صوت أخفض)
Kinderwagen | der Kinderwagen | عربة الأطفال
Stadtmuseum | das Stadtmuseum | متحف المدينة
Schulleitung | die Schulleitung | إدارة المدرسة
ideal | - | مثالي / مناسب جدًا
Nähe | die Nähe | القُرب: in der Nähe = بالقرب
Ärztlicher ärztlich | ärztlich | طبّي، خاص بالأطباء: Ärztlicher Notdienst = طوارئ الأطباء
innerhalb | - | خلال (قبل نهاية المدة): innerhalb von 7 Tagen = خلال ٧ أيام
je | - | لكل واحد: je 10 Liter = لكل واحد ١٠ لترات. وje Kilo = للكيلو
kg | das Kilogramm | كيلو (اختصار)
LH | - | رمز شركة الطيران في رقم الرحلة
DE | - | رمز ألمانيا (في أول رقم الحساب IBAN)
abgehoben | abheben | سحب نقودًا (abheben في الماضي): hat hundert Euro abgehoben = سحب ١٠٠ يورو
Absage | die Absage | الاعتذار عن موعد أو دعوة، الرفض
abschließen | - | يقفل بالمفتاح
ägyptisch ägyptische Ägyptische ägyptisches | ägyptisch | مصري: ägyptisch kochen = يطبخ طعامًا مصريًا
Akku | der Akku | البطارية (القابلة للشحن)
allgemein | - | عام، بوجه عام
Alltag | der Alltag | الحياة اليومية
Änderung | die Änderung | التغيير
angemeldet | (sich) anmelden | سجّل (anmelden في الماضي): Ich habe mich angemeldet = سجّلتُ
Angestellten | der Angestellte | الموظف
arabische | arabisch | عربي
at | - | علامة @ في البريد الإلكتروني
aufmachen | - | يفتح (بابًا أو نافذة)
Bädern | das Bad | الحمّامات (جمع Bad مع Dativ)
Badewanne | die Badewanne | حوض الاستحمام
Beamtin | die Beamtin | الموظفة الحكومية
Betreuung | die Betreuung | الرعاية (مثل رعاية الأطفال في المدرسة)
Betriebsanweisung | die Betriebsanweisung | ورقة تعليمات العمل على آلة أو بمادة خطرة
billigsten | billig | الأرخص: am billigsten = هو الأرخص
blutet | bluten | ينزف
Buchhaltung | die Buchhaltung | قسم الحسابات
darum | - | لذلك
deutschen | deutsch | ألماني
dringend | - | مستعجل، عاجل
dunkelblau | - | أزرق داكن
eineinhalb | - | واحد ونصف: eineinhalb Stunden = ساعة ونصف
eingeben | - | يُدخِل (رقمًا أو كلمة على الجهاز)
Einstellungen | die Einstellung | الإعدادات (في الهاتف أو البرنامج)
Einzel | das Einzelzimmer | Einzel- = لشخص واحد: Einzelzimmer = غرفة مفردة
esst | essen | تأكلون (ihr esst)
Eszett | das Eszett | اسم الحرف ß
Fahrerin | die Fahrerin | السائقة
Fahrradkeller | der Fahrradkeller | قبو الدراجات
Felder | das Feld | الخانات (في استمارة أو نص)
Fernbedienung | die Fernbedienung | جهاز التحكم عن بُعد
fett | - | كثير الدهون
Fieberthermometer | das Fieberthermometer | ميزان الحرارة
Fingern | der Finger | الأصابع (جمع Finger مع Dativ)
Fleck | der Fleck | البقعة
fressen | - | يأكل (للحيوان): Der Hund frisst = الكلب يأكل
Gebühr | die Gebühr | الرسوم (مبلغ تدفعه مقابل خدمة)
gefrühstückt | frühstücken | تناول الفطور (frühstücken في الماضي)
gegangen | gehen | ذهب (gehen في الماضي): ist gegangen
gelacht | lachen | ضحك (lachen في الماضي)
gelaufen | laufen | جرى، مشى (laufen في الماضي): ist gelaufen
geschickt | schicken | أرسل (schicken في الماضي)
Geschirr | das Geschirr | الأطباق والأكواب
geschwommen | schwimmen | سبح (schwimmen في الماضي): ist geschwommen
gewartet | warten | انتظر (warten في الماضي)
geweint | weinen | بكى (weinen في الماضي)
gewischt | wischen | مسح (wischen في الماضي): den Boden gewischt = مسح الأرض
gibst | geben | تُعطي (du gibst)
Gießkanne | die Gießkanne | إبريق سقي النباتات
ging | gehen | ذهب (صيغة الماضي Präteritum من gehen)
Goethe | - | اسم الأديب الألماني غوته، ومعهد غوته وامتحانه: Goethe-Zertifikat
grau | - | رمادي
grün Grün grünen grünes | grün | أخضر
hallo | - | مرحبًا
Hey | - | أهلًا (بين الأصدقاء)
höchstens | - | على الأكثر
höfliche | höflich | مهذّب
höflichsten | höflich | الأكثر تهذيبًا: am höflichsten
Hose | die Hose | البنطال
hustet | husten | يسعل
Imperativ | der Imperativ | صيغة الأمر (في القواعد)
Jänner | der Jänner | يناير (في النمسا)، وفي ألمانيا: Januar
Katzenfutter | das Katzenfutter | طعام القطط
Keller | der Keller | القبو (تحت المبنى)
Kissen | das Kissen | الوسادة
Knie | das Knie | الركبة
Köchin | die Köchin | الطبّاخة
Komma | das Komma | الفاصلة (,)
Konferenz | die Konferenz | الاجتماع (اجتماع المعلّمين مثلًا)، المؤتمر
könnte | können | هل يمكن (طلب مهذّب): Könnte ich …? = هل يمكنني …؟
Kontostand | der Kontostand | رصيد الحساب
Koshari | - | الكشري (طعام مصري)
Krankenschwester | die Krankenschwester | الممرّضة
Krankheit | die Krankheit | المرض
Kreis | der Kreis | الدائرة
Lautstärke | die Lautstärke | مستوى الصوت
Lieblingsfach | das Lieblingsfach | المادة الدراسية المفضّلة
Lindenhof | - | اسم مدرسة
Lingua | - | اسم مدرسة لغات
linken | links | الأيسر: auf der linken Seite = على الجهة اليسرى
Matte | die Matte | الممسحة أمام الباب، البساط الصغير
Messer | das Messer | السكين
Mhm | - | نعم، أنا أسمعك (صوت يقال أثناء الاستماع)
minus | - | ناقص، تحت الصفر: minus drei Grad = ٣ درجات تحت الصفر
Molokhia | - | الملوخية
mündliche | mündlich | شفوي
nachts | - | ليلًا
Neues | neu | شيء جديد: nichts Neues = لا جديد
Niveau | das Niveau | المستوى
Ordnen | zuordnen | Ordnen Sie zu = صِل كل شيء بما يناسبه
ÖSD | das ÖSD | اختصار: امتحان اللغة الألمانية النمساوي
Paketannahme | die Paketannahme | استلام الطرود
Papas | der Papa | الخاص بأبي: Papas Geburtstag = عيد ميلاد أبي
Passport | der Pass | جواز السفر (كلمة إنجليزية)
Perfekt | das Perfekt | صيغة الماضي مع haben أو sein (في القواعد)
Pfund | das Pfund | نصف كيلو (٥٠٠ جرام)
Plural | der Plural | الجمع (في القواعد)
Politik | die Politik | السياسة
Prüferin | die Prüferin | الممتحِنة
Punkten | der Punkt | النقاط (جمع Punkt مع Dativ)
Rathaus | das Rathaus | مبنى البلدية
rausbringen | - | يُخرج شيئًا إلى الخارج: den Müll rausbringen = يُخرج القمامة
rechten | rechts | الأيمن: auf der rechten Seite = على الجهة اليمنى
Regenschirm | der Regenschirm | المظلة
Schirm | der Schirm | المظلة
reicht | reichen | يكفي: Das reicht nicht = هذا لا يكفي
Reihe | die Reihe | الترتيب، الصف
rennt | rennen | يركض
Rückseite | die Rückseite | الوجه الخلفي (للورقة أو البطاقة)
Salbe | die Salbe | المرهم
Sammelstelle | die Sammelstelle | نقطة التجمّع (عند الحريق)
scharf | - | حادّ (للسكين)، حارّ (للطعام)
schlägt | vorschlagen | يقترح: schlägt … vor
Schnee | der Schnee | الثلج
schriftlichen | schriftlich | كتابي، تحريري
Sei | sein | كُن (أمر من sein مع du)
Shirts | das Shirt | القمصان: T-Shirts = قمصان قطنية
Siemens | - | اسم شركة ألمانية
Ski | der Ski | التزلّج: Ski fahren = يتزلّج على الثلج
Speicher | der Speicher | مساحة التخزين (في الهاتف)
Sprachbausteine | die Sprachbausteine | جزء القواعد والكلمات في امتحان telc
spülen | - | يغسل (الأطباق)
Start | der Start | البداية
Station | die Station | المحطة، القسم في المستشفى
stehe stehst steht Steht | stehen | يقف، يوجد، يكون مكتوبًا: Hier steht … = مكتوب هنا …. ومع الملابس: Das steht dir = هذا يليق بك
Stimmt | stimmen | هذا صحيح. وفي المطعم: Stimmt so = احتفظ بالباقي
Stift | der Stift | القلم
streiten | - | يتشاجر
TAN | die TAN | رمز سرّي لمرة واحدة لتأكيد عملية بنكية
Taschentuch | das Taschentuch | المنديل
Tasse | die Tasse | الفنجان
telc | - | اسم امتحان للغة الألمانية
Teller | der Teller | الطبق
Tennis | das Tennis | التنس
Topf Töpfe | der Topf | القِدر (للطبخ)
Treppenhaus | das Treppenhaus | بيت السُّلَّم (مكان الدرج في المبنى)
triffst | treffen | تقابل، تلتقي (du triffst)
Tüte | die Tüte | الكيس
Umschlag | der Umschlag | الظرف (للرسالة)
verlieren | - | يخسر، يفقد
verpasste | verpassen | فائت: verpasste Anrufe = مكالمات فائتة
Volkshochschule | die Volkshochschule | مركز تعليم الكبار
Vorbereitung | die Vorbereitung | التحضير
Wartebereich | der Wartebereich | منطقة الانتظار
Wecker | der Wecker | المنبّه
Weihnachten | das Weihnachten | عيد الميلاد
wem | - | لمن، مَن (مع Dativ): Wem gehört das? = لمن هذا؟
wirst | werden | تصبح (du wirst)
wisst | wissen | تعرفون (ihr wisst)
WLAN | das WLAN | الإنترنت اللاسلكي (واي فاي)
Wohngeldstelle | die Wohngeldstelle | مكتب إعانة السكن
Wohnort | der Wohnort | مكان السكن (المدينة)
wonne | wohne | كتابة خاطئة: الصحيح wohne = أسكن
Wonne | die Wonne | البهجة (كلمة أخرى غير wohne)
Zertifikat | das Zertifikat | الشهادة
zieh | ziehen | اسحب، انزع: Zieh den Stecker = انزع القابس
Zimmern | das Zimmer | الغرف (جمع Zimmer مع Dativ)
zumachen | - | يُغلق (بابًا أو نافذة)
zurückgegeben | zurückgeben | أعاد، أرجع (zurückgeben في الماضي)
zurückhaben | - | يستعيد (شيئًا له)
zweieinhalb | - | اثنان ونصف
herzlichen Herzlichen Herzliche | herzlich | قلبي، من القلب: Herzlichen Glückwunsch! = تهانينا!
Schönes | schön | جميل: Schönes Wochenende! = عطلة نهاية أسبوع سعيدة!
gehört | gehören / hören | يخصّ، مِلك لـ: Das gehört mir = هذا لي. وأيضًا hören في الماضي: Ich habe das gehört = سمعتُ هذا
Autohaus | das Autohaus | معرض السيارات
Bauarbeiten | die Bauarbeiten | أعمال البناء
Busbahnhof | der Busbahnhof | محطة الحافلات
Fahrgäste | der Fahrgast | الركّاب
Fahrpläne | der Fahrplan | جداول المواعيد (للقطار أو الحافلة)
Gasthaus | das Gasthaus | مطعم فيه غرف للنوم أحيانًا
Girokonto | das Girokonto | الحساب الجاري
Hauptbahnhof | der Hauptbahnhof | محطة القطار الرئيسية
Mitternacht | die Mitternacht | منتصف الليل
Möbelhaus | das Möbelhaus | متجر الأثاث
Parkplatz | der Parkplatz | موقف السيارات
Rollenspiel | das Rollenspiel | لعب الأدوار
Sparkasse | die Sparkasse | اسم مجموعة بنوك ألمانية
Spielplatz | der Spielplatz | ملعب الأطفال
Stadtplan | der Stadtplan | خريطة المدينة
Teilzeit | die Teilzeit | دوام جزئي
Vollzeit | die Vollzeit | دوام كامل
Vorstellungsgespräch | das Vorstellungsgespräch | مقابلة العمل
Abgemacht | - | اتفقنا! (تختم بها اتفاقًا على موعد)
Bescheid | - | الخبر، الجواب (في التركيب Bescheid sagen): Ich sage dir Bescheid = سأخبرك
geschmeckt | schmecken | الماضي من schmecken: Hat es Ihnen geschmeckt? = هل أعجبك الطعام؟
höflich | - | مهذّب، بأدب
Vegetarisches | vegetarisch | شيء نباتي: etwas Vegetarisches
Echt | - | حقًا؟ (مفاجأة، مع الأصدقاء)
paar | - | ein paar = بعض، عدد قليل من: ein paar Fragen = بعض الأسئلة
gespielt | spielen | لعب (hat gespielt)
umgezogen | umziehen | انتقل إلى سكن جديد (ist umgezogen)
gewusst | wissen | عرف (hat gewusst)
aufgestanden | aufstehen | نهض من النوم (ist aufgestanden)
gesprochen | sprechen | تكلّم (hat gesprochen)
gekauft | kaufen | اشترى (hat gekauft)
verrückter | verrückt | مجنون، عجيب: ein verrückter Tag = يوم عجيب
Armer | arm | du Armer! = يا مسكين! (للرجل)، ومع المرأة: du Arme!
Mmh | - | صوت تقوله حين يكون الطعام لذيذًا
Hatschi | - | هاتشي! (صوت العطاس)
Gesundheit | die Gesundheit | الصحة. ولمن يعطس: Gesundheit! = صحة!
Beileid | das Beileid | التعزية: Herzliches Beileid! = أحرّ التعازي!
oh | - | أوه
oje | - | يا إلهي! (أسف لخبر سيئ)
Oje | - | يا إلهي! (أسف لخبر سيئ)
herum | - | falsch herum = مقلوب، في الاتجاه المعاكس
gesucht | suchen | بحث عن (hat gesucht)
Doppel | - | مكرّر مرتين: Doppel-S = حرفا S متتاليان
Staatsangehörigkeit | die Staatsangehörigkeit | الجنسية
wäre | sein | Wie wäre es mit …? = ما رأيك في …؟ (قالب محفوظ للاقتراح)
Gleiche | gleich | das Gleiche = الشيء نفسه
Kurstag | der Kurstag | يوم الدورة
gebacken | backen | خبز (hat gebacken)
perfekt | - | ممتاز، كامل
beschreibt | beschreiben | يصف
innen | - | في الداخل
geholfen | helfen | ساعد (hat geholfen)
Fehlern | der Fehler | الخطأ (الجمع: die Fehler، وفي Dativ: den Fehlern)
angerufen | anrufen | اتصل (هاتفيًا)
gesperrt | sperren | موقوف
Patrone | Patrone | خرطوشة الحبر
`;
const DE_FIX = new Map();
for (const l of DE_FIX_SRC.trim().split('\n')){
  const [forms, base, ar] = l.split(' | ').map(s => s.trim());
  for (const f of forms.split(/\s+/)) if (!DE_FIX.has(f)) DE_FIX.set(f, {base: base === '-' ? f : base, ar});
}
/* numbers: 0–100, the -zig tens, «einundzwanzig», ordinals «zweiten / zwanzigsten / dritte»; written out once, built here */
const DE_NUM = (() => {
  const one = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const tens = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  const m = new Map(); one.forEach((w, i) => m.set(w, i));
  for (let t = 2; t < 10; t++){ m.set(tens[t], t*10); for (let u = 1; u < 10; u++) m.set((u === 1 ? 'ein' : one[u])+'und'+tens[t], t*10+u); }
  m.set('hundert', 100); m.set('einhundert', 100); m.set('tausend', 1000); m.set('ein', 1);
  return m;
})();
const DE_ORD = {erste: 1, dritte: 3, sechste: 6, siebte: 7, achte: 8};
/* names in the course: a person, or a place (city, country, street); «Frau Klein»: after a title a word is a name, not «klein» */
const DE_PEOPLE = new Set('Hasan Karin Adl Hammad Kalil Yara Karim Mona Ali Omar Lea Hassan Weber Sara Jonas Lina Khalil Paul Becker Mia Nora Berger Wagner Adam Nadia Anna Lisa Fatma Sami Tarek Yusuf Krüger Said Adel Tim Eva Maria Thomas Sandra Max Jan Petra Schmidt Schulz Busch Wolf Lang Klein Amira Salah Salma Hana Julia Lena Leon Tom Emma Ben Laura Felix Sophie Mustafa Layla Noor Nour Amir Saad Badawi Haddad Özdemir Yilmaz Bello Jens Krug Mansour Nasser Braun Ahmed Dina Hanna Nina Samir Schneider Huber Mimi Lilli Amina Amr Beck Dana Farouk Fawzi Hilde Ibrahim Lola Mahmoud Mariam Mostafa Nabil Peter Rami Rana Roth Saleh Susi Yassin'.split(' '));
const DE_PLACES = new Set('Berlin Bonn Hamburg Köln München Wien Kairo Alexandria Spanien Türkei Schweiz Österreich Syrien Irak Sudan Marokko England Frankreich Italien Europa Frankfurt Bremen Hannover Koblenz Lübeck Mannheim Dresden Leipzig Stuttgart Potsdam Salzburg Innsbruck Graz Zürich Mallorca Rhein Elbe Ostsee Aachen Nürnberg Assiut Assuan Luxor Paris Freiburg Hurghada Mainz Mansoura Offenbach Rostock Tunesien Unna'.split(' '));
const DE_TITLES = new Set(['Frau', 'Herr', 'Herrn', 'Familie', 'Dr', 'Doktor']);
function deBig(w){ // 0–9999 written as one word; null if it is not one
  if (DE_NUM.has(w) && w !== 'ein') return DE_NUM.get(w);
  let m = w.match(/^(.*?)tausend(.*)$/);
  if (m){ const a = m[1] === '' || m[1] === 'ein' ? 1 : deBig(m[1]), b = m[2] === '' ? 0 : deBig(m[2]); return a && a < 10 && b !== null && b < 1000 ? a*1000+b : null; }
  m = w.match(/^(.*?)hundert(.*)$/);
  if (m){ const a = m[1] === '' || m[1] === 'ein' ? 1 : deBig(m[1]), b = m[2] === '' ? 0 : deBig(m[2]); return a && a < 100 && b !== null && b < 100 ? a*100+b : null; }
  return null;
}
function deNumber(t){
  const w = t.toLowerCase();
  const big = deBig(w); if (big !== null) return {n: big, ord: false};
  // ordinals: erste, zweite, dritte, vierte … neunzehnte (-te), zwanzigste (-ste), with an ending -n/-r/-s/-m
  const bare = w.replace(/[nrsm]$/, '');
  if (DE_ORD[bare]) return {n: DE_ORD[bare], ord: true};
  const o = w.match(/^(.+?)(ste|te)([nrsm]?)$/);
  if (o){ const stem = o[1]; if (DE_ORD[stem+'te'] && o[2] === 'te') return {n: DE_ORD[stem+'te'], ord: true};
    if (o[2] === 'ste' && DE_NUM.has(stem)) return {n: DE_NUM.get(stem), ord: true};
    if (o[2] === 'te' && DE_NUM.has(stem) && DE_NUM.get(stem) < 20) return {n: DE_NUM.get(stem), ord: true};
    if (stem === 'ers') return {n: 1, ord: true}; }
  return null;
}
const AR_DIGITS = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

/* the card index of a tab: every written form of a card (the word, its plural, without the article or «sich») → the card */
const DE_IDX = {};
function deIndex(tab){
  if (DE_IDX[tab] && DE_IDX[tab].n === (WORDS[tab] || []).length) return DE_IDX[tab];
  const exact = new Map(), verbs = new Map(), adjs = new Map();
  for (const c of WORDS[tab] || []){
    for (let part of c.w.replace(/\s*\([^)]*\)/g, '').split(/,\s*/)){
      part = part.replace(/^(der|die|das|sich)\s+/, '').trim();
      if (!part || part.includes(' ')) continue;
      if (!exact.has(part)) exact.set(part, c);
      if (/^[a-zäöüß]+(en|ern|eln)$/.test(part)) verbs.set(part.replace(/(en|n)$/, ''), c);   // stem → card
      else if (/^[a-zäöüß]+$/.test(part)) adjs.set(part, c);
    }
  }
  return DE_IDX[tab] = {n: (WORDS[tab] || []).length, exact, verbs, adjs};
}
/* a token → {word, base, ar, card?, how} or null. initial: the token starts its sentence (so its capital says nothing) */
function deResolve(tab, tok, initial, prev){
  const ix = deIndex(tab), lo = tok.toLowerCase(), cap = tok !== lo;
  const name = n => DE_PLACES.has(n) ? 'اسم مكان (مدينة أو بلد أو نهر أو بحر)' : 'اسم شخص';
  if (cap && !initial && DE_TITLES.has(prev || '')) return {word: tok, base: tok, ar: name(tok), how: 'name'};
  if (/s$/.test(tok) && DE_PEOPLE.has(tok.slice(0, -1))) return {word: tok, base: tok.slice(0, -1), ar: 'الخاص بـ '+tok.slice(0, -1)+' (اسم + s للملكية): Karims Auto = سيارة كريم', how: 'name'};
  const card = c => ({word: tok, base: c.w, ar: c.ar, card: c, how: 'card'});
  if (ix.exact.has(tok)) return card(ix.exact.get(tok));
  if (DE_PEOPLE.has(tok) || DE_PLACES.has(tok)) return {word: tok, base: tok, ar: name(tok), how: 'name'};
  if (DE_FIX.has(tok)) return {word: tok, ...DE_FIX.get(tok), how: 'fix'};
  if (initial && cap){
    if (ix.exact.has(lo)) return card(ix.exact.get(lo));
    if (DE_FIX.has(lo)) return {word: tok, ...DE_FIX.get(lo), how: 'fix'};
  }
  if (!cap && ix.exact.has(tok[0].toUpperCase()+tok.slice(1))) return card(ix.exact.get(tok[0].toUpperCase()+tok.slice(1)));
  const num = deNumber(tok);
  if (num) return {word: tok, base: tok, ar: num.ord ? 'الـ '+AR_DIGITS(num.n)+' (عدد ترتيبي: الأول، الثاني، …)' : AR_DIGITS(num.n), how: 'num'};
  // endings, on a word that may be a verb or an adjective: lowercase, or capital only at the start of a sentence
  if (!cap || initial){
    for (const [st, ends] of [[lo.replace(/(est|et|st|en|e|t)$/, ''), 1], [lo, 1]]){
      const c = ix.verbs.get(st);
      if (c && ends) return {...card(c), how: 'verb'};
    }
    for (const end of ['en', 'em', 'er', 'es', 'e']) if (lo.endsWith(end) && ix.adjs.has(lo.slice(0, -end.length))) return {...card(ix.adjs.get(lo.slice(0, -end.length))), how: 'adj'};
  }
  // a compound noun: its last part is a card (Bahnhofstraße → Straße, Kinderarzt → Arzt); the head word carries the meaning
  if (cap){
    let best = null;
    for (const [f, c] of ix.exact) if (/^[A-ZÄÖÜ]/.test(f) && f !== 'Ende' && f.length >= 4 && tok.length - f.length >= 3 && tok.endsWith(f.toLowerCase()) && (!best || f.length > best[0].length)) best = [f, c];
    if (best) return {word: tok, base: best[1].w, ar: 'كلمة مركّبة، آخرها '+best[0]+' = '+best[1].ar, card: best[1], how: 'compound'};
  }
  // last: a capital word nothing else knows, written capital because a heading, a «/» or a time came before it (22.00 Das Wetter)
  if (cap){ if (ix.exact.has(lo)) return card(ix.exact.get(lo)); if (DE_FIX.has(lo)) return {word: tok, ...DE_FIX.get(lo), how: 'fix'}; }
  return null;
}
if (typeof LANGS !== 'undefined') Object.assign(LANGS.de, {resolve: deResolve, wordRe: /[A-Za-zÄÖÜäöüß]/, minWord: 2, strip: /^(der|die|das|sich)\s+/, prevRe: /([A-Za-zÄÖÜäöüß]+) $/, whoRe: /^[A-Za-zÄÖÜäöüß_]+:\s*$/});
if (typeof module !== 'undefined') module.exports = {deResolve, deNumber, DE_FIX, deIndex};

/* ---------- the page: which text can be tapped, the word under the finger, the card ---------- */
/* only these: a dialogue line, a reading text line, a transcript line, a card's example, a question. Not the options (a tap
   there answers), not the Arabic, not «تمرّن» / «اختبرني» / dictation (their own markup isn't listed here) */
const DT_SEL = '.de-t, .read-t > p, .hear-t [dir="ltr"] > p, .de-wxt, .hq-q > [dir="ltr"]';
function dtWordAt(x, y){
  let node, off;
  if (document.caretPositionFromPoint){ const p = document.caretPositionFromPoint(x, y); if (!p) return null; node = p.offsetNode; off = p.offset; }
  else if (document.caretRangeFromPoint){ const r = document.caretRangeFromPoint(x, y); if (!r) return null; node = r.startContainer; off = r.startOffset; }
  if (!node || node.nodeType !== 3) return null;
  const DT_W = langOf().wordRe;
  const t = node.data; let a = off, b = off;
  while (a > 0 && DT_W.test(t[a-1])) a--;
  while (b < t.length && DT_W.test(t[b])) b++;
  if (b - a < langOf().minWord) return null;
  // a link or an e-mail («www.wohnen-heute.de»): not a word to look up
  let ca = a, cb = b; while (ca > 0 && /\S/.test(t[ca-1])) ca--; while (cb < t.length && /\S/.test(t[cb])) cb++;
  if (/www|@|\.de\b|\.com\b/.test(t.slice(ca, cb))) return null;
  const range = document.createRange(); range.setStart(node, a); range.setEnd(node, b);
  // the caret lands on the nearest letter even when the finger is beside the text: the word's own box must hold the point
  if (![...range.getClientRects()].some(q => x >= q.left - 3 && x <= q.right + 3 && y >= q.top - 3 && y <= q.bottom + 3)) return null;
  return {node, a, b, word: t.slice(a, b), range};
}
/* the meaning of the sentence the word is in, wherever the renderer put it */
function dtSentenceAr(el){
  if (el.dataset.ar) return el.dataset.ar;
  const own = el.querySelector('.hear-ar'); if (own) return own.textContent;
  const sib = el.parentElement && el.parentElement.querySelector(':scope > .de-ar, :scope > .de-wxa');
  if (sib) return sib.textContent;
  const card = el.closest('.de-wi'); if (card && card.querySelector('.de-wxa')) return card.querySelector('.de-wxa').textContent;
  return '';
}
let dtAt = null;   // the word's range and where it sat when the card opened: a small scroll (a finger settling) keeps the card, a real one closes it
function dtClose(){ const p = document.querySelector('.dtap'); if (p) p.remove(); if (window.CSS && CSS.highlights) CSS.highlights.delete('dtap'); }
function dtOpen(el, hit){
  dtClose();
  const tab = typeof shell !== 'undefined' ? shell : 'dea1', L = langOf(), code = langCode();
  const pre = document.createRange(); pre.setStart(el, 0); pre.setEnd(hit.node, hit.a);
  const before = pre.toString(), prev = (before.match(L.prevRe) || [])[1] || '';
  const initial = !/\S/.test(before) || /[.!?:—–]\s*["„«]?\s*$/.test(before) || L.whoRe.test(before.trim() + ' ');
  const r = L.resolve(tab, hit.word, initial, prev), sent = dtSentenceAr(el);
  /* the word as the cards write it: «die Entschuldigung» with its plural under it, or the tapped form and the card it comes from.
     «Entschuldigung ← die Entschuldigung, die Entschuldigungen» wrapped into three lines that read as the word twice (owner, 10 Dec) */
  const art = s => typeof deArt === 'function' ? deArt(s) : esc(s);
  const parts = r && r.base && r.how !== 'num' && r.how !== 'name' ? r.base.split(/,\s*/) : [], head = parts[0] || '';
  const bare = head.replace(L.strip, '');
  let h;
  if (parts.length && (bare === hit.word || bare.toLowerCase() === hit.word.toLowerCase())){
    h = '<div class="dtap-w" dir="ltr" lang="'+code+'"><b>'+art(head)+'</b></div>';
    if (parts.length > 1) h += '<div class="dtap-from"><span>'+((L.isPlural ? L.isPlural(parts) : /^(der|die|das)\s/.test(parts[1])) ? 'الجمع:' : 'وأيضًا:')+'</span> <span dir="ltr" lang="'+code+'">'+art(parts.slice(1).join(', '))+'</span></div>';
  } else {
    h = '<div class="dtap-w" dir="ltr" lang="'+code+'"><b>'+esc(hit.word)+'</b></div>';
    if (parts.length) h += '<div class="dtap-from"><span>'+(r.how === 'compound' ? 'آخرها:' : 'أصلها في البطاقات:')+'</span> <span dir="ltr" lang="'+code+'">'+art(r.base)+'</span></div>';
  }
  h += r ? '<div class="dtap-m">'+(typeof fmt === 'function' ? fmt(r.ar) : esc(r.ar))+'</div>'
         : '<div class="dtap-m dtap-none">هذه الكلمة ليست في بطاقات الدورة بعد. معنى الجملة كلها في الأسفل.</div>';
  if (r && (r.note || r.how === 'verb' || r.how === 'adj')) h += '<div class="dtap-n">'+(r.note || (r.how === 'verb' ? 'الفعل مصرَّف (تغيّرت نهايته حسب الفاعل)' : 'تغيّرت نهاية الصفة حسب الاسم الذي بعدها'))+'</div>';
  if (r && r.card && r.card.lesson) h += '<a class="dtap-l" href="#'+(r.card.tab || tab)+'/'+encodeURIComponent(r.card.lesson)+'">'+(r.card.tab && r.card.tab !== tab ? 'تعلّمت الكلمة في درس «' : 'الكلمة في درس «')+esc(r.card.lesson)+'»'+(r.card.tab && r.card.tab !== tab ? ' (A1)' : '')+'</a>';
  if (sent) h += '<div class="dtap-s"><span>معنى الجملة:</span> '+(typeof fmt === 'function' ? fmt(sent) : esc(sent))+'</div>';
  const box = document.createElement('div');
  box.className = 'dtap'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'معنى الكلمة '+hit.word); box.dir = 'rtl';
  box.innerHTML = h + '<button type="button" class="dtap-x" aria-label="أغلق">✕</button>';
  document.body.appendChild(box);
  const q = hit.range.getBoundingClientRect(), W = innerWidth, bw = box.offsetWidth, bh = box.offsetHeight;
  let top = q.bottom + 8; if (top + bh > innerHeight - 8 && q.top - bh - 8 > 8) top = q.top - bh - 8;
  box.style.top = Math.max(8, top)+'px';
  box.style.left = Math.min(Math.max(8, q.left + q.width/2 - bw/2), W - bw - 8)+'px';
  if (window.CSS && CSS.highlights && typeof Highlight === 'function') CSS.highlights.set('dtap', new Highlight(hit.range));
  dtAt = {range: hit.range, top: q.top};
  try { store.set('dtapSeen', '1'); document.body.classList.add('dtap-seen'); } catch (e) {}
}
if (typeof document !== 'undefined'){
  document.addEventListener('click', e => {
    const t = e.target;
    if (t.closest && t.closest('.dtap')){ if (t.closest('.dtap-x') || t.closest('.dtap-l')) dtClose(); return; }
    const el = t.closest && t.closest(DT_SEL);
    if (!el || t.closest('.hear-ar, .de-ar, .say, button, a') || !document.body.classList.contains('lang')) return dtClose();
    const hit = dtWordAt(e.clientX, e.clientY);
    if (!hit) return dtClose();
    dtOpen(el, hit);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') dtClose(); });
  addEventListener('scroll', () => { if (dtAt && document.querySelector('.dtap') && Math.abs(dtAt.range.getBoundingClientRect().top - dtAt.top) > 60) dtClose(); }, {passive: true, capture: true});
  addEventListener('resize', dtClose);
  try { if (store.get('dtapSeen') === '1') document.body.classList.add('dtap-seen'); } catch (e) {}
}
