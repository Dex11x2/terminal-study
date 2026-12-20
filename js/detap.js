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
der | - | الـ (للمذكر). وبعد حرف جر بيبقى للمؤنث: mit der Mutter
die | - | الـ (للمؤنث وللجمع)
das | - | الـ (للمحايد)، أو «ده/دي»: Das ist mein Bruder = ده أخويا
den | der | الـ للمذكر وهو مفعول (Akkusativ): Ich nehme den Bus
dem | der | الـ بعد حرف جر زي mit/in/bei (Dativ): mit dem Bus
des | der | بتاع الـ (Genitiv، نادر في A1)
ein | - | واحد / ـة (أداة النكرة للمذكر والمحايد): ein Kaffee = قهوة
eine | ein | واحدة (أداة النكرة للمؤنث): eine Tasche = شنطة
einen | ein | واحد، للمذكر وهو مفعول (Akkusativ): Ich habe einen Bruder
einem | ein | واحد بعد حرف جر (Dativ): in einem Restaurant
einer | ein | واحدة بعد حرف جر (Dativ): in einer Schule
kein | - | مفيش / مش (نفي الاسم): kein Problem = مفيش مشكلة
keine keinen keinem keiner | kein | مفيش / مش (نفي الاسم، بنهاية حسب النوع): Ich habe keine Zeit = معنديش وقت
ich | - | أنا
du | - | إنت (للقريبين)
er | - | هو
sie | - | هي، أو هما (الجمع). لو مكتوبة Sie بحرف كبير في نص الجملة = حضرتك
es | - | هو/هي لحاجة محايدة، أو مالوش ترجمة: Es regnet = بتمطر
wir | - | إحنا
ihr | - | إنتو، أو «بتاعها»: ihr Mann = جوزها
Sie | - | حضرتك (بأدب)، وفي أول الجملة ممكن تكون «هي» أو «هما»
mich | ich | ني (أنا كمفعول): Er sieht mich = بيشوفني
mir | ich | ليا (Dativ): Gib mir das = إديني ده
dich | du | ك (إنت كمفعول)
dir | du | ليك (Dativ): Wie geht es dir? = عامل إيه؟
ihn | er | ـه (هو كمفعول): Ich kenne ihn = أعرفه
ihm | er | ليه (Dativ)
uns | wir | ـنا / لينا
euch | ihr | ـكم / ليكم
Ihnen | Sie | لحضرتك (Dativ): Wie geht es Ihnen? = حضرتك عامل إيه؟
mein meine meinen meinem meiner meins | mein | بتاعي: mein Bruder = أخويا
dein deine deinen deinem deiner | dein | بتاعك: dein Handy = موبايلك
sein seine seinen seinem seiner | sein | بتاعه: sein Auto = عربيته (وsein لوحدها ممكن تكون الفعل «يكون»)
ihre ihren ihrem ihrer | ihr | بتاعها أو بتاعهم: ihre Tochter = بنتها
Ihr Ihre Ihren Ihrem Ihrer | Ihr | بتاع حضرتك: Ihr Name = اسم حضرتك
unser unsere unseren unserem unserer | unser | بتاعنا
euer eure euren eurem | euer | بتاعكم
bin | sein | أكون (أنا): Ich bin Karim = أنا كريم
bist | sein | تكون (إنت)
ist | sein | يكون (هو/هي)، وغالبًا مالوش ترجمة: Das ist gut = ده كويس
sind | sein | يكونوا، أو حضرتك تكون
seid | sein | تكونوا (إنتو)
war | sein | كان / كنت
warst | sein | كنت (إنت)
waren | sein | كانوا / كنا
habe | haben | عندي
hast | haben | عندك
hat | haben | عنده / عندها
habt | haben | عندكم
hatte | haben | كان عندي / كان عنده
hatten | haben | كان عندنا / عندهم
hätte | haben | كان نفسي في (بأدب): Ich hätte gern … = عايز … لو سمحت
kann | können | أقدر / يقدر
kannst | können | تقدر
können | - | يقدر، ممكن
muss | müssen | لازم (أنا/هو)
musst | müssen | لازم (إنت)
müssen | - | لازم
darf | dürfen | مسموح لي/له
darfst | dürfen | مسموح لك
dürfen | - | مسموح
will | wollen | عايز (أنا/هو)
willst | wollen | عايز (إنت)
wollen | - | عايز، ناوي
soll | sollen | المفروض (أنا/هو)
sollst | sollen | المفروض (إنت)
sollen | - | المفروض
mag | mögen | بحب / بيحب
möchte | möchten | عايز (بأدب)
möchtest | möchten | عايز (إنت، بأدب)
möchten | - | عايزين، أو حضرتك عايز
weiß | wissen | أعرف / يعرف (معلومة)
weißt | wissen | تعرف (معلومة)
wird | werden | هيبقى / بيبقى
würde | werden | كنت هـ… (بأدب): Ich würde gern … = حابب …
gibt | geben | يدي، و es gibt = فيه / موجود
gib | geben | إدّي (أمر)
fährt fährst | fahren | بيروح بمواصلة / بيسوق
nimmt nimmst nimm | nehmen | بياخد
sieht siehst | sehen | بيشوف
isst | essen | بياكل
liest | lesen | بيقرا
spricht sprichst | sprechen | بيتكلم
schläft schläfst | schlafen | بينام
trifft | treffen | بيقابل
hilft | helfen | بيساعد
fällt | fallen | بيقع، و fällt aus = اتلغى
fängt fängst | anfangen | بيبدأ (الفعل anfangen متقسم: fängt … an)
lädt | einladen | بيعزم (lädt … ein)
läuft | laufen | بيجري / بيمشي
tut | tun | بيعمل، و tut weh = بيوجع، و tut mir leid = آسف
frisst | fressen | بياكل (للحيوانات)
gefällt | gefallen | عاجب: Das gefällt mir = ده عاجبني
gemacht | machen | عمل (اسم المفعول: hat gemacht)
gelernt | lernen | اتعلم (hat gelernt)
gegessen | essen | أكل (hat gegessen)
gearbeitet | arbeiten | اشتغل (hat gearbeitet)
gelesen | lesen | قرا (hat gelesen)
geblieben | bleiben | فضل (ist geblieben)
verstanden | verstehen | فهم (hat verstanden)
verloren | verlieren | ضيّع (hat verloren)
gefunden | finden | لقى (hat gefunden)
genommen | nehmen | أخد (hat genommen)
am | - | am = an dem: يوم (am Montag)، أو عند/على (am Fenster). جدول الكلمات الملزوقة في درس «Am Montag um acht»
im | - | im = in dem: في (im Mai، im Kino)
ins | - | ins = in das: لـ (ins Kino = للسينما)
zum | - | zum = zu dem: لـ (zum Arzt = للدكتور)
zur | - | zur = zu der: لـ (zur Arbeit = للشغل)
beim | - | beim = bei dem: عند (beim Arzt = عند الدكتور)
vom | - | vom = von dem: من (vom Bahnhof)
in | - | في، أو لجوه
an | - | على / عند، أو آخر فعل متقسم (rufe … an)
auf | - | على (فوق)، أو آخر فعل متقسم (stehe … auf)
aus | - | من (بلد)، أو آخر فعل متقسم (fällt … aus)
bei | - | عند
mit | - | مع، أو بـ (mit dem Bus = بالأتوبيس)
nach | - | لـ (مدينة/بلد)، أو بعد (nach dem Essen)
von | - | من، أو بتاع
zu | - | لـ (لعند حد)، أو «أوي» قبل صفة: zu teuer = غالي أوي
für | - | عشان / لـ: für dich = عشانك
um | - | الساعة (um acht)، أو حوالين
bis | - | لحد: bis morgen = أشوفك بكرة
seit | - | من (مدة لسه مستمرة): seit zwei Jahren = من سنتين
ab | - | من (وطالع): ab Montag = من يوم الإتنين
neben | - | جنب
vor | - | قدام، أو قبل، أو «إلا» في الساعة: zehn vor acht = تمانية إلا عشرة
hinter | - | ورا
über | - | فوق، أو عن
unter | - | تحت، أو أقل من
zwischen | - | بين
gegenüber | - | قصاد
ohne | - | من غير
pro | - | في الـ: pro Woche = في الأسبوع
per | - | بـ (طريقة): per E-Mail = بالإيميل
und | - | و
oder | - | ولا / أو
aber | - | بس / لكن
denn | - | عشان، وفي السؤال بتلطّفه: Was ist denn los? = هو فيه إيه؟
sondern | - | لأ … (بعد نفي): nicht heute, sondern morgen = مش النهارده، لأ بكرة
dass | - | إن: Ich glaube, dass … = أظن إن …
wenn | - | لو / لما
weil | - | عشان
also | - | يعني / يبقى
dann | - | بعدين، أو يبقى
nicht | - | مش / ما…ش
nichts | - | ولا حاجة
noch | - | لسه، أو كمان: noch einmal = مرة كمان
schon | - | خلاص / بالفعل
auch | - | كمان
nur | - | بس (فقط)
sehr | - | جدًا
ganz | - | خالص / كله
gern | - | بحب، بكل سرور
lieber | gern | أفضّل: Ich trinke lieber Tee = أفضّل أشرب شاي. وفي أول جواب: Lieber Paul = بول العزيز
liebsten | gern | أكتر حاجة بحبها: am liebsten
Liebe | lieb | العزيزة/الأعزاء (أول الجواب): Liebe Mona = منى العزيزة
liebe | lieb | عزيز، أو «بحب» (ich liebe)، و liebe Grüße = مع حبي
doch | - | لأ بالعكس (رد على سؤال منفي)، أو بيأكّد: Komm doch! = ما تيجي!
mal | - | مرة، أو بتلطّف الأمر: Schau mal! = بص كده!
ja | - | أيوه، أو بتأكد: Du weißt ja = إنت عارف أصلًا
nein | - | لأ
bitte | - | لو سمحت، أو اتفضل
danke | - | شكرًا
Hallo | - | أهلًا / ألو
Tschüss | - | سلام (مع السلامة)
Okay okay | - | تمام / أوكي
Oh Ach Ah Hm Na | - | آه / امم (تعجب)
Entschuldigung | - | لو سمحت / آسف
hier | - | هنا
dort da | - | هناك، و da ممكن «موجود»: Ist er da? = هو موجود؟
heute | - | النهارده
morgen | - | بكرة، و Morgen بحرف كبير = الصبح
gestern | - | إمبارح
jetzt | - | دلوقتي
immer | - | دايمًا
oft | - | كتير (غالبًا)
manchmal | - | ساعات
nie | - | أبدًا
wieder | - | تاني
zusammen | - | مع بعض
allein | - | لوحدي
alle | - | كل الناس / الكل
alles | - | كل حاجة
viel viele vielen | viel | كتير
wer | - | مين
was | - | إيه
wo | - | فين
wohin | - | على فين
woher | - | منين
wann | - | إمتى
wie | - | إزاي، أو زي
warum | - | ليه
welche welcher welches welchem welchen | welch- | أنهي: Welche Farbe? = أنهي لون؟
dieser diese dieses diesen diesem | dies- | ده / دي (القريب): diese Woche = الأسبوع ده
man | - | الواحد / الناس (كلام عام): Man darf hier nicht rauchen = ممنوع التدخين هنا
Herr Herrn | Herr | الأستاذ / السيد
Frau | - | مدام / الست / الزوجة
Euro | - | يورو
Cent | - | سنت (١٠٠ سنت = يورو)
Kilo | - | كيلو
Uhr | - | الساعة: um acht Uhr = الساعة تمانية
Tag Tage Tagen | der Tag | اليوم، و Guten Tag = نهارك سعيد
Jahr Jahre Jahren | das Jahr | السنة: zehn Jahre alt = عنده عشر سنين
Woche Wochen | die Woche | الأسبوع
Monat Monate Monaten | der Monat | الشهر
Stunde Stunden | die Stunde | الساعة (مدة)
Minute Minuten | die Minute | الدقيقة
Hause | Haus | البيت: zu Hause = في البيت، nach Hause = للبيت
Guten | gut | Guten Tag = نهارك سعيد، Guten Morgen = صباح الخير
Vielen | viel | Vielen Dank = شكرًا جدًا
Grüße Grüßen | der Gruß | تحيات: Viele Grüße = مع تحياتي
Besserung | - | Gute Besserung = ألف سلامة
weh | - | tut weh = بيوجع
leid | - | tut mir leid = آسف
Montag | - | الإتنين
Dienstag | - | التلات
Mittwoch | - | الأربع
Donnerstag | - | الخميس
Freitag | - | الجمعة
Samstag | - | السبت
Sonntag | - | الحد
Wochenende | - | الويك إند (السبت والحد)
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
Winter | - | الشتا
Vormittag | - | الصبح (قبل الضهر)
Nachmittag | - | بعد الضهر
Abend | - | المسا / بالليل
morgens | - | الصبح (كل يوم)
abends | - | بالليل (كل يوم)
Deutschland | - | ألمانيا
Deutsch | - | ألماني (اللغة)
Ägypten | - | مصر
Kairo | - | القاهرة
Wien | - | فيينا
Köln | - | كولونيا
München | - | ميونخ
Seite | - | الصفحة: auf Seite 34 = في صفحة ٣٤
wegen | - | بسبب
Koch | - | الطباخ (كاسم). والفعل kochen = يطبخ
Halt | - | قِف! / وقفة
Café Caf | - | الكافيه
online | - | أونلاين
lieb | - | عزيز / لطيف
Essen | essen | الأكل (كاسم بحرف كبير). والفعل essen = ياكل
jeder jede jedes jeden jedem | jed- | كل: jeden Tag = كل يوم
passt passen | passen | يناسب / ينفع: Das passt = تمام، ينفع
rufe rufst ruft rufen Ruf | anrufen | يتصل (anrufen بيتقسم: Ich rufe dich an = هكلمك)
ziehe ziehst zieht ziehen | ziehen | يشد / ينقل: zieht ein = بينقل في شقة، zieht aus = بيسيب الشقة
fern | fernsehen | fernsehen بيتقسم: Er sieht fern = بيتفرج على التلفزيون
los | - | Was ist los? = فيه إيه؟
offen | - | مفتوح
schwarz | - | أسود
rot | - | أحمر
extra | - | زيادة (على الحساب)
circa | - | حوالي
natürlich | - | طبعًا
direkt | - | على طول / مباشرة
genug | - | كفاية
erst | - | لسه / مش قبل: erst um zehn = مش قبل الساعة عشرة
danach | - | بعد كده
vorne | - | قدام
anderen andere anderer anderes | ander- | التاني / التانيين
nächsten nächste nächster nächstes | nächst- | الجاي: nächste Woche = الأسبوع الجاي
dreimal zweimal einmal viermal | -mal | مرة/مرات: einmal = مرة، zweimal = مرتين، dreimal = تلات مرات
Dr | - | دكتور (لقب)
Mail | E-Mail | إيميل
Mo Di Mi Do Fr Sa So | - | اختصار يوم: Mo = الإتنين، Di = التلات، Mi = الأربع، Do = الخميس، Fr = الجمعة، Sa = السبت، So = الحد
Verspätung Verspätungen | die Verspätung | التأخير: Der Zug hat Verspätung = القطر متأخر
Markt Märkte Markts | der Markt | السوق
Regal Regale Regalen | das Regal | الرف
Nebenkosten | die Nebenkosten | مصاريف البيت فوق الإيجار (مية ونور وتدفئة)
Lager Lagers | das Lager | المخزن
Amt Ämter Amts | das Amt | المصلحة الحكومية
Pizza Pizzen Pizzas | die Pizza | بيتزا
Führerschein Führerscheine | der Führerschein | رخصة السواقة
Rad Räder | das Rad | العجلة (البسكلتة): Rad fahren = يركب عجلة
Museum Museen | das Museum | المتحف
Ampel Ampeln | die Ampel | إشارة المرور
Gate Gates | das Gate | بوابة الطيارة في المطار
Mitarbeiter Mitarbeiterin Mitarbeiterinnen Mitarbeitern | der Mitarbeiter | الموظف / الزميل في الشغل
Bürgeramt Bürgeramts | das Bürgeramt | مكتب خدمة المواطنين (تسجيل السكن والورق)
Gitarre Gitarren | die Gitarre | الجيتار
Krimi Krimis | der Krimi | فيلم أو رواية بوليسي
Position Positionen | die Position | المكان / الترتيب: Position zwei = المكان التاني
Verb Verben | das Verb | الفعل (في القواعد)
Schraube Schrauben | die Schraube | مسمار قلاووظ
spazieren | - | يتمشّى: spazieren gehen = يروح يتمشّى
Mitnehmen mitnehmen | mitnehmen | ياخد معاه: zum Mitnehmen = تيك أواي
Kellner Kellnerin Kellnerinnen | der Kellner | الجرسون / الجرسونة
Kundin Kundinnen | der Kunde | الزبونة / الزبونات: Liebe Kundinnen und Kunden = عملاءنا الأعزاء
Kollegin Kolleginnen | der Kollege | الزميلة في الشغل
Gute | gut | كويس، وفي Alles Gute = كل خير / كل سنة وإنت طيب. وGute Nacht = تصبح على خير
Flur Flure | der Flur | الطُرقة (الممر جوه البيت)
Mechaniker Mechanikerin | der Mechaniker | الميكانيكي
bieten bietet bietest biete | bieten | يقدّم / يعرض: Wir bieten … = بنقدّم …
Deutschen Deutsche Deutscher | der/die Deutsche | الألماني / الألمان (الناس). وكمان صفة: die deutsche Sprache = اللغة الألمانية
füllen Füllen fülle füllt | füllen | يملا: Füllen Sie das Formular aus = املا الاستمارة (ausfüllen = يملا ورقة، متقسم و aus في الآخر)
Norden | der Norden | الشمال
Süden | der Süden | الجنوب
Pension Pensionen | die Pension | بنسيون (فندق صغير رخيص)
Flug Flüge Fluges | der Flug | الرحلة بالطيارة
steigen steigt steige | steigen | يطلع، ومع حتة في الآخر: umsteigen = يغيّر، einsteigen = يركب، aussteigen = ينزل: Steigen Sie in den Bus um = غيّر واركب الأتوبيس
dabei | - | معاك / معاه: Haben Sie Ihren Ausweis dabei? = البطاقة معاك؟
PIN | die PIN | الرقم السري للكارت
Ball Bälle | der Ball | الكورة
WBS | der WBS | اختصار Wohnberechtigungsschein: ورقة بتسمحلك تسكن في شقة مدعومة من الحكومة
Wohnberechtigungsschein | der Wohnberechtigungsschein | ورقة بتسمحلك تسكن في شقة مدعومة من الحكومة (WBS)
Kabel | das Kabel | السلك / الكابل
Mama | die Mama | ماما
Papa | der Papa | بابا
Staat Staaten | der Staat | الدولة
Kirche Kirchen | die Kirche | الكنيسة
Kirsche Kirschen | die Kirsche | الكريز
Essig | der Essig | الخل
Liter | der Liter | لتر
lade lädt lädst laden | einladen | يعزم: Ich lade dich ein = أنا عازمك (ein في الآخر). ومن غير ein: laden = يشحن (موبايل) / يحمّل
Hund Hunde Hunden | der Hund | الكلب / الكلاب
Brille Brillen | die Brille | النضارة
Schnell | schnell | سريع (هنا اسم شركة نقل)
Team Teams | das Team | الفريق (في الشغل)
Krankmeldung Krankmeldungen | die Krankmeldung | ورقة الإجازة المرضية من الدكتور
Meeting Meetings | das Meeting | الاجتماع
starke stark starken starker | stark | قوي / شديد: starke Schmerzen = وجع شديد
hin | - | لهناك (اتجاه بعيد عنك): Legen Sie sich hin = نام / افرد جسمك
Schlafen | schlafen | النوم: vor dem Schlafen = قبل النوم
besten beste bester | gut | الأحسن: am besten = الأحسن إنك …
Notdienst | der Notdienst | خدمة الطوارئ / النبطشية (صيدلية أو دكتور فاتح بالليل)
umsteigen | - | يغيّر (من مواصلة لمواصلة): Ich muss einmal umsteigen = لازم أغيّر مرة
Regionalexpress | der Regionalexpress | قطر إقليمي سريع (بين المدن القريبة)
wärmer | warm | أدفى (مقارنة warm)
Bestätigung Bestätigungen | die Bestätigung | التأكيد / ورقة بتثبت حاجة
eröffnen | - | يفتح (حساب أو محل): ein Konto eröffnen = يفتح حساب
abheben | - | يسحب فلوس من البنك
Wem | wer | لمين / بتاع مين: Wem gehört das? = ده بتاع مين؟
Prepaid | - | مسبق الدفع (كارت موبايل بتشحنه)
buchen bucht buche | buchen | يحجز
funktioniert funktionieren funktioniere | funktionieren | يشتغل (جهاز أو كارت): Das funktioniert nicht = ده مش شغال
Anfänger Anfängerin | der Anfänger | المبتدئ
Gehörschutz | der Gehörschutz | سماعات حماية للودن (في الشغل)
USA | die USA | أمريكا
Magst | mögen | بتحب: Magst du Fisch? = بتحب السمك؟
Lieblingsessen | das Lieblingsessen | الأكلة المفضلة
frisch frische frischen frisches | frisch | طازة / فريش
Zucker | der Zucker | السكر
Gurke Gurken | die Gurke | الخيار
Pfeffer | der Pfeffer | الفلفل الأسود
Pullover Pulli | der Pullover | البلوفر
Cola | die Cola | كولا
Ingenieur Ingenieurin | der Ingenieur | المهندس
braun braune braunen | braun | بني
wünsche wünschen wünscht | wünschen | يتمنى: Ich wünsche dir alles Gute = بتمنالك كل خير
Versprochen versprechen | versprechen | وعد: Versprochen! = وعد!
gar | - | خالص (مع النفي): gar nicht = خالص / أبدًا
allem alles alle | alles | كل حاجة: mit allem = بكل حاجة
Knopf Knöpfe | der Knopf | الزرار
annehmen | - | يستلم / يقبل: ein Paket annehmen = يستلم طرد
Schublade Schubladen | die Schublade | الدرج
Haustür Haustüren | die Haustür | باب العمارة / باب البيت
Hausmeister Hausmeisterin | der Hausmeister | البوّاب / المسؤول عن العمارة
Lieferung Lieferungen | die Lieferung | التوصيل
Flohmarkt Flohmärkte | der Flohmarkt | سوق المستعمل (سوق الحاجات القديمة)
Umzug Umzüge Umzugs | der Umzug | النقل من شقة لشقة
klingeln klingelt klingle | klingeln | يضرب الجرس / يرن
Frühschicht | die Frühschicht | وردية الصبح
Spätschicht | die Spätschicht | الوردية المتأخرة (بعد الضهر)
Nachtschicht | die Nachtschicht | وردية الليل
fange fängt fängst anfangen | anfangen | يبدأ: Ich fange um acht an = ببدأ الساعة ٨ (an في الآخر). ومن غير an: fangen = يمسك / يلقف
Karton Kartons | der Karton | الكرتونة
nass nasse | nass | مبلول
Stopp | - | قِف! / بس!
gesagt | sagen | قال (sagen في الماضي): Was hat er gesagt? = قال إيه؟
Kinder Kindern | das Kind | العيال / الأطفال: mit Kindern = مع العيال
geschlafen | schlafen | نام (schlafen في الماضي): Ich habe lange geschlafen = نمت كتير
gefragt | fragen | سأل (fragen في الماضي)
Lebenslauf | der Lebenslauf | السي في (السيرة الذاتية)
länger | lang | أطول / أكتر (وقت): nicht länger als = مش أكتر من
Yoga | das Yoga | يوجا
joggen | - | يجري (رياضة)
Stern Sterne | der Stern | النجمة (هنا اسم صيدلية)
ICE | der ICE | أسرع قطر في ألمانيا (بين المدن الكبيرة)
lassen lässt lasse | lassen | يسيب: Wo kann ich mein Gepäck lassen? = أسيب شنطي فين؟
ans | an das | لـ / على (an + das): ans Meer = على البحر
Schloss Schlösser | das Schloss | القصر (وكمان القفل)
schnellsten | schnell | الأسرع: am schnellsten = الأسرع
teuersten | teuer | الأغلى: am teuersten = الأغلى
älter | alt | أكبر (في السن) / أقدم: älter als ich = أكبر مني
Krone | die Krone | التاج (هنا اسم فندق)
inklusive | - | شامل: Frühstück inklusive = الفطار شامل
jüngsten jünger | jung | الأصغر: am jüngsten = الأصغر
Mantel Mäntel | der Mantel | البالطو
Berg Berge | der Berg | الجبل
Passagier Passagiere | der Passagier | الراكب (في الطيارة)
Meldebescheinigung | die Meldebescheinigung | ورقة تسجيل السكن من البلدية
Kreuzen kreuzen | ankreuzen | يعلّم بعلامة ✗: Kreuzen Sie … an = علّم على … (an في الآخر)
Abholung | die Abholung | الاستلام (تروح تاخد الحاجة بنفسك)
Laptop Laptops | der Laptop | اللابتوب
Hülle Hüllen | die Hülle | الجراب (غطا الموبايل)
Vertrag Verträge | der Vertrag | العقد
blaue blau blauen blauer blaues | blau | أزرق
Ergänzen ergänzen ergänzt | ergänzen | يكمّل / يملا: Ergänzen Sie die Lücken = املا الفراغات
telefonisch | - | بالتليفون
Band Bands | die Band | الفرقة الموسيقية
Lesen | lesen | القراية
Affe Affen | der Affe | القرد
Mütze Mützen | die Mütze | الطاقية
Komödie Komödien | die Komödie | فيلم كوميدي
trocken | - | ناشف (جو من غير مطر)
sonnig | - | مشمس
Nord | der Norden | شمال (في اسم مكان): Hallenbad Nord = حمام سباحة الشمال
verlassen verlässt | verlassen | يسيب / يطلع من مكان: Bitte verlassen Sie das Wasser = اطلعوا من المية
meistens | - | غالبًا / في الغالب
App Apps | die App | تطبيق موبايل
Original | das Original | الأصل
Tel | das Telefon | اختصار Telefon: رقم التليفون
gilt gelten | gelten | ساري / شغال: Das Angebot gilt bis 18 Uhr = العرض لحد الساعة ٦
Zentrum Zentren | das Zentrum | وسط البلد / المركز
Sorry | - | معلش / آسف (كلمة إنجليزي بيقولوها في الكلام العادي)
Schwarzen | schwarz | أسود: das Schwarze Brett = لوحة الإعلانات
Brett Bretter | das Brett | اللوح: das Schwarze Brett = لوحة الإعلانات
Lerntreff | der Lerntreff | لقا للمذاكرة مع بعض
Fehlen | fehlen | الغياب: sein Fehlen = غيابه
fangen | - | يبدأ لو معاها an في الآخر (anfangen): Wir fangen mit der Schule an = نبدأ بالمدرسة. ومن غير an = يمسك / يلقف
Mathe | die Mathe | الرياضيات (اختصار Mathematik)
Wohnen | wohnen | السكن: das Amt für Wohnen = مكتب السكن
Jobcenter | das Jobcenter | مكتب العمل (اللي بيساعدك تلاقي شغل وبيصرف المساعدة)
Türkisch | - | تركي (اللغة)
Schutzhaube | die Schutzhaube | غطا الحماية (على المكنة)
ausschalten | - | يقفل (جهاز أو مكنة)
Stecker | der Stecker | الفيشة
Klebeband | das Klebeband | شريط لزق
Garage Garagen | die Garage | الجراج
Rolle Rollen | die Rolle | بكرة / رول
Sicherheitsschuhe Sicherheitsschuhen | der Sicherheitsschuh | جزمة الأمان (في الشغل)
Gabelstapler | der Gabelstapler | الكلارك (عربية بشوكة بتشيل البالتات)
Techniker Technikerin | der Techniker | الفني
Lass lasst | lassen | يلّا / خلّينا: Lass uns … = يلّا بينا …
Kinderabteilung | die Kinderabteilung | قسم الأطفال
Patient Patienten Patientin | der Patient | المريض / المرضى
Leine | die Leine | سلسلة الكلب (اللي بتمسكه بيها)
Getränk Getränke Getränken | das Getränk | المشروب
Treffen | das Treffen | اللقاء / المقابلة
Mailbox | die Mailbox | البريد الصوتي في الموبايل
Grüß | grüßen | سلّم: Grüß Gott = السلام عليكم (جنوب ألمانيا والنمسا)
Gott | der Gott | ربنا: Grüß Gott = السلام عليكم (جنوب ألمانيا والنمسا)
Servus | - | أهلًا، وكمان باي (جنوب ألمانيا والنمسا، مع الصحاب)
Grüezi | - | السلام عليكم (سويسرا)
Ofen Öfen | der Ofen | الفرن
Französisch | - | فرنساوي (اللغة)
Länder Ländern | das Land | البلاد
zähle zählen zählt | zählen | يعدّ: Ich zähle bis hundert = بعدّ لحد مية
gewohnt | wohnen | سكن (wohnen في الماضي): Ich habe in Kairo gewohnt = كنت ساكن في القاهرة
darüber Darüber | - | عن كده / في الموضوع ده
Aufstehen | aufstehen | الصحيان: nach dem Aufstehen = بعد ما يصحى
Kalender | der Kalender | التقويم / الأچندة
Schokolade | die Schokolade | الشوكولاتة
Koschari | - | كشري
Nudeln | die Nudel | المكرونة
Linsen | die Linse | العدس
Ful | - | فول
Brezel Brezeln | die Brezel | بريتزل (عيش ملفوف على شكل عقدة)
Pommes frites | die Pommes | بطاطس محمّرة
Scheibe Scheiben | die Scheibe | شريحة: in Scheiben schneiden = يقطّع شرايح
frisches | frisch | طازة / فريش
verschiedene verschieden verschiedenen | verschieden | مختلف / كذا نوع: Das ist verschieden = بيفرق
Gramm | das Gramm | جرام
Viertelkilo | das Viertelkilo | ربع كيلو
anderthalb | - | واحد ونص: anderthalb Kilo = كيلو ونص
Kassenbon | der Kassenbon | الفاتورة / بون الكاشير
Schwarz | schwarz | أسود (اللون): in Schwarz = باللون الأسود
Mittag | der Mittag | الضهر: zu Mittag essen = يتغدى
geschieden | - | مطلّق
Onkel | der Onkel | العم / الخال
Tante Tanten | die Tante | العمة / الخالة
Spanisch | - | إسباني (اللغة)
Bekannter Bekannte Bekannten | der/die Bekannte | واحد/واحدة أعرفه
blond blonde | blond | أشقر
Sänger Sängerin | der Sänger | المغني / المغنية
gleichfalls | - | وإنت كمان (رد على أمنية)
Wohl | das Wohl | الصحة: Zum Wohl! = في صحتك!
schenke schenken schenkt | schenken | يدّي هدية
egal | - | مش فارق: Das ist mir egal = مش فارقة معايا
schaffst schaffen schafft schaffe | schaffen | يقدر يعمل الحاجة / ينجح فيها: Das schaffst du! = هتقدر!
ausverkauft | - | خلص كله (اتباع كله)
Mal | das Mal | مرة: nächstes Mal = المرة الجاية
fühlt fühlen fühle fühlst | fühlen | يحس: Wie fühlst du dich? = حاسس بإيه؟
Kleid Kleider | das Kleid | الفستان
Kuss Küsse | der Kuss | بوسة (آخر رسالة بين القريبين)
Kaution | die Kaution | التأمين (فلوس بتدفعها لصاحب الشقة وبترجعلك)
aufhalten | - | يمسك الباب مفتوح لحد
Kiste Kisten | die Kiste | الصندوق / الكرتونة
hinbringen | - | يودّي حاجة لمكان
Mülltonne Mülltonnen | die Mülltonne | صندوق الزبالة
trennen trennt | trennen | يفصل: den Müll trennen = يفصل الزبالة (ورق وبلاستيك وغيره)
parken parkt | parken | يركن العربية
seien | sein | كن / خلّيك (أمر بأدب مع Sie): Seien Sie leise = وطّي صوتك
möblierte möbliert | möbliert | مفروش (شقة أو أوضة بالعفش)
Kraft | die Kraft | القوة (هنا اسم محل موبيليا)
Vermietung | die Vermietung | التأجير: Auto-Vermietung = تأجير عربيات
vormittags | - | الصبح (قبل الضهر)
nachmittags | - | بعد الضهر
Freitagnachmittag | der Freitagnachmittag | الجمعة بعد الضهر
Pflegehelferin Pflegehelfer | der Pflegehelfer | مساعد / مساعدة تمريض
beruflich | - | في الشغل: Was machst du beruflich? = شغلك إيه؟
anstrengend | - | مُتعب
zuständig | - | المسؤول عن: Wer ist zuständig? = مين المسؤول؟
anfassen | - | يلمس: Nicht anfassen! = متلمسش!
erreichen erreicht | erreichen | يوصل لحد (بالتليفون) / يلحق: Sie erreichen mich unter … = تقدر توصلّي على …
wen | wer | مين (كمفعول): An wen? = لمين؟
Stufe Stufen | die Stufe | السلمة (درجة السلم)
Leitung Leitungen | die Leitung | الخط (في التليفون): Die Leitung ist besetzt = الخط مشغول
Ausbildung | die Ausbildung | التدريب المهني (دراسة وشغل مع بعض عشان تتعلم مهنة)
Kfz | das Kfz | اختصار Kraftfahrzeug: عربية: Kfz-Werkstatt = ورشة عربيات
Sekretärin Sekretär | die Sekretärin | السكرتيرة
gesehen | sehen | شاف (sehen في الماضي): einen Film gesehen = اتفرج على فيلم
Wen | wer | مين (كمفعول): Wen hat sie besucht? = زارت مين؟
Letzte Letztes Letzten letzte letztes letzten letzter | letzt- | اللي فات / الأخير: letzte Woche = الأسبوع اللي فات
geglaubt | glauben | صدّق (glauben في الماضي)
gekommen | kommen | جه (kommen في الماضي): Der Bus ist nicht gekommen = الأتوبيس مجاش
Schicht Schichten | die Schicht | الوردية
Schnupfen | der Schnupfen | الرشح / الزكام
hohes hohe hohen hoher | hoch | عالي: hohes Fieber = سخونية عالية
Mittwochnachmittag | der Mittwochnachmittag | الأربع بعد الضهر
Aaah | - | آآآه (الصوت اللي بتقوله عند الدكتور وبُقك مفتوح)
Atmen atmen atmet | atmen | يتنفّس: Atmen Sie tief ein = خد نفس عميق (einatmen = ياخد نفس، الفعل بيتقسم و ein في الآخر)
tief | - | عميق / غويط
wiederkommen | - | يرجع تاني
schlimmer | schlimm | أوحش / الوجع زاد
Löffel | der Löffel | المعلقة
krankgeschrieben | krankschreiben | واخد إجازة مرضي بورقة من الدكتور
Alkohol | der Alkohol | الكحول
Süßigkeiten | die Süßigkeit | الحلويات
Notruf | der Notruf | رقم الطوارئ (١١٢ في ألمانيا)
Feuerwehr | die Feuerwehr | المطافي
Rettungsdienst | der Rettungsdienst | الإسعاف
Rot | rot | الأحمر: bei Rot = والإشارة حمرا
niemand | - | محدش
schalten | - | يشغّل أو يقفل حسب الحتة اللي في الآخر: ausschalten = يقفل، einschalten = يشغّل: Schalten Sie Ihr Handy aus = اقفل الموبايل
nah nahe | nah | قريب
Normalerweise normalerweise | - | عادةً / في العادي
hält Hält halten halte | halten | يقف (أتوبيس أو قطر): Der Bus hält hier = الأتوبيس بيقف هنا
Westen | der Westen | الغرب
Osten | der Osten | الشرق
Mannschaft Mannschaften | die Mannschaft | الفريق (في الرياضة)
Bergen | der Berg | الجبال: in den Bergen = في الجبال
windig | - | فيه هوا
schneit schneien | schneien | بتتلج: Es schneit = الدنيا بتتلج
Hafen Häfen | der Hafen | الميناء
Brunnen | der Brunnen | النافورة / البير
bewölkt | - | غيم (السما مليانة سحاب)
überall | - | في كل حتة
stark | - | قوي / شديد
Vergiss vergiss vergessen vergesse vergisst | vergessen | ينسى: Vergiss … nicht! = متنساش …!
aufs | auf das | على (auf + das): Blick aufs Meer = منظر على البحر
kälter | kalt | أبرد
größer größten | groß | أكبر: am größten = الأكبر
teurer | teuer | أغلى
heißesten | heiß | الأسخن: am heißesten = أسخن وقت
heißer | heiß | أسخن / الجو أحرّ (مقارنة heiß)
Intercity | der Intercity | قطر سريع بين المدن (IC)
gebeten | bitten | اتطلب منه (bitten في الماضي): Sie werden gebeten … = مطلوب منكم …
Linie Linien | die Linie | الخط (خط الأتوبيس أو الترام)
Jugendherberge | die Jugendherberge | بيت شباب (فندق رخيص للشباب والعيلات)
Mietwagen | der Mietwagen | عربية إيجار
Fahrradverleih | der Fahrradverleih | تأجير العجل
Dom | der Dom | الكاتدرائية (كنيسة كبيرة)
gratis | - | ببلاش
eingezogen | einziehen | سكن في شقة جديدة (einziehen في الماضي)
Würden würden würde | werden | طلب بأدب أو أمنية: Würden Sie mir helfen? = ممكن تساعدني؟ / Ich würde gern … = كنت عايز …
Unterlagen | die Unterlagen | الورق / المستندات
einzahlen | - | يحط فلوس في الحساب
sogar | - | كمان / حتى: sogar bis 18 Uhr = وكمان لحد الساعة ٦
Wertvolles wertvoll | wertvoll | حاجة غالية: nichts Wertvolles = مفيش حاجة غالية
bereit | - | جاهز
Werktag Werktage | der Werktag | يوم شغل (من الإتنين للسبت)
darin | - | جواه / جواها
Portemonnaie | das Portemonnaie | المحفظة
gestohlen | stehlen | اتسرق (stehlen في الماضي)
rote rot roten roter rotes | rot | أحمر
SIM | die SIM-Karte | الشريحة: SIM-Karte = شريحة الموبايل
Gigabyte | das Gigabyte | جيجا (باقة نت)
Lektion Lektionen | die Lektion | الدرس (في الكتاب)
melde melden meldet | melden | يبلّغ / يتواصل، وفي sich anmelden = يسجّل نفسه: Ich melde mich an = بسجّل نفسي (an في الآخر)
bestanden | bestehen | نجح (في امتحان): Ich habe bestanden = نجحت
rechnen | - | يحسب
erfahren | - | يعرف / يعرف بالتجربة
lehren | - | يدرّس / يعلّم
Arbeiter Arbeiterin | der Arbeiter | العامل
unglücklich | - | تعيس / مش مبسوط
dunkelgrün | - | أخضر غامق
Verkauf | der Verkauf | البيع
Bewerbung Bewerbungen | die Bewerbung | التقديم على شغل
Hemd Hemden | das Hemd | القميص
geehrte geehrter | - | المحترم: Sehr geehrte Damen und Herren = السادة المحترمين
Herren | der Herr | السادة: Damen und Herren = السيدات والسادة
Monats | der Monat | الشهر: Ende des Monats = آخر الشهر
Fotografieren | fotografieren | التصوير
Wandern | wandern | المشي في الطبيعة / الجبال
Theater | das Theater | المسرح
Letztes | letzt- | اللي فات: letztes Jahr = السنة اللي فاتت
Zuhause | das Zuhause | البيت (المكان اللي بتعيش فيه): ein neues Zuhause = بيت جديد
Elefant Elefanten | der Elefant | الفيل
nervt nerven | nerven | يزهّق / يضايق
Geschichte Geschichten | die Geschichte | القصة (وكمان التاريخ)
Joghurt | der Joghurt | الزبادي
Erdbeere Erdbeeren | die Erdbeere | الفراولة
Verkehrsfunk | der Verkehrsfunk | أخبار المرور في الراديو
Tod | der Tod | الموت
Hörer Hörerin Hörerinnen | der Hörer | المستمع (في الراديو)
statt | - | بدل: statt Tee = بدل الشاي. وفي Es findet statt = بيتعمل / بيحصل (الفعل stattfinden متقسم)
Bestätigen bestätigen | bestätigen | يأكّد
Taste Tasten | die Taste | الزرار (في الكيبورد أو التليفون)
Neuer neuer | neu | جديد: Neuer Termin = ميعاد جديد
Weiter | weiter | التالي / اللي بعده (زرار في موقع)
Hallenbad | das Hallenbad | حمام سباحة داخلي (مغطّى)
Freibad | das Freibad | حمام سباحة في الهوا الطلق
dienstags montags mittwochs donnerstags freitags samstags sonntags | - | كل يوم (تلات، إتنين، …): dienstags = كل تلات
Klang | der Klang | الصوت / النغمة (هنا اسم مدرسة موسيقى)
Klavier | das Klavier | البيانو
Absprache | die Absprache | الاتفاق: nach Absprache = بالاتفاق
Astoria | - | اسم سينما
Stadttheater | das Stadttheater | مسرح المدينة
Musical Musicals | das Musical | مسرحية غنائية
Lesung Lesungen | die Lesung | قراءة (كاتب بيقرا من كتابه قدام الناس)
leihen leiht | leihen | يستلف / يسلّف
Pünktlichkeit | die Pünktlichkeit | الالتزام بالمواعيد
Freunden | der Freund | الصحاب: bei Freunden = مع الصحاب
Chefin | der Chef | المديرة
zueinander | - | لبعض
ältere älteren | alt | الأكبر في السن: ältere Kollegen = الزمايل الأكبر
Liste Listen | die Liste | القايمة / الليستة
trennbaren trennbar trennbare | trennbar | بيتقسم: trennbare Verben = أفعال بتتقسم (anrufen → rufe … an)
Heft Hefte | das Heft | الكشكول
Zuwanderer | der Zuwanderer | المهاجر (اللي جه يعيش في البلد)
Heizung Heizungen | die Heizung | التدفئة (الدفاية في البيت)
Akkusativ | der Akkusativ | حالة المفعول به (den/einen …)
Dativ | der Dativ | الحالة بعد mit/bei/zu … (dem/einer …)
dumm | - | غبي
Tabelle Tabellen | die Tabelle | الجدول
Nomen | das Nomen | الاسم (في القواعد)
auswendig | - | صَم (حفظ بالحرف): auswendig lernen = يحفظ صَم
Untertitel Untertiteln | der Untertitel | الترجمة المكتوبة تحت الفيلم
aufschreiben | - | يكتب (عشان ميتنساش)
kreuzen | ankreuzen | يعلّم بعلامة ✗: Kreuzen Sie an = علّم (an في الآخر)
rein | herein | جوه: Kommen Sie rein = اتفضل ادخل
angefangen | anfangen | بدأ (anfangen في الماضي)
aufgehört | aufhören | خلص / بطّل (aufhören في الماضي)
mitgebracht | mitbringen | جاب معاه (mitbringen في الماضي)
Briefen | der Brief | الجوابات: bei Briefen = في الجوابات
Ämtern | das Amt | المصالح الحكومية
Kita Kitas | die Kita | الحضانة
vertraulich | - | سرّي (محدش هيعرف)
Lindenweg | - | اسم شارع (Weg = طريق)
Stadtwerke | die Stadtwerke | شركة المدينة للمية والكهربا والغاز
dazu | - | عن كده / معاه: Haben Sie Informationen dazu? = عندكم معلومات عن كده؟
Berater Beraterin | der Berater | المستشار
zurückgekommen | zurückkommen | رجع (zurückkommen في الماضي)
leer | - | فاضي
Kasten | der Kasten | الصندوق: Erste-Hilfe-Kasten = شنطة الإسعافات الأولية
aufsetzen | - | يلبس على راسه (نضارة، خوذة، سماعات)
Händen Hände | die Hand | الإيدين
laufende laufend | laufen | شغال (مكنة): die laufende Säge = المنشار وهو شغال
greifen | - | يمد إيده ويمسك
leisten | - | يعمل / يقدّم: Erste Hilfe leisten = يعمل إسعافات أولية
Meister Meisterin | der Meister | المعلّم (الأسطى المسؤول في الورشة)
Abdeckfolie | die Abdeckfolie | نايلون التغطية (وقت الدهان)
Farbrolle Farbrollen | die Farbrolle | رولة الدهان
Pinsel | der Pinsel | الفرشة
Material Materialien | das Material | الخامات
Folie | die Folie | النايلون (اللي بتغطي بيه)
abdecken | - | يغطّي
insgesamt | - | في المجموع / الإجمالي
streichen | - | يدهن (حيطة أو باب)
Fast fast | fast | تقريبًا
Container | der Container | صندوق زبالة كبير / حاوية
Bemerkung Bemerkungen | die Bemerkung | الملاحظة
kontrollieren | - | يتأكد / يراجع
sauber | - | نضيف
Schuhen Schuhe | der Schuh | الجزم
Palette Paletten | die Palette | البالتة (لوح خشب بيتشال عليه البضاعة)
Handschuhe Handschuhen | der Handschuh | الجوانتي
getrunken | trinken | شرب (trinken في الماضي)
Günstig | günstig | رخيص (هنا اسم محل)
Gebrauchte gebraucht gebrauchte | gebraucht | مستعمل
selbst | - | بنفسك: Abholung selbst = الاستلام عليك
Rosa | - | اسم بنسيون (وكمان روز اللون)
Bürotür | die Bürotür | باب المكتب
beiden beide | beide | الاتنين: die beiden = الاتنين دول
vorbei | vorbeibringen / vorbeikommen | يعدّي: Bringen Sie es vorbei = عدّي هاته
Trinken | trinken | الشرب: Essen und Trinken = أكل وشرب
Vereinbarung | die Vereinbarung | الاتفاق: nach Vereinbarung = بالاتفاق
Sicher | sicher | أمان (هنا اسم مدرسة)
Fahrradfahren | das Fahrradfahren | ركوب العجل
Süd | der Süden | جنوب (في اسم مكان): Köln-Süd = جنوب كولونيا
Buchhandlung | die Buchhandlung | محل كتب
Arbeitssuchende | der/die Arbeitssuchende | اللي بيدوّر على شغل
Vertretung | die Vertretung | البديل (دكتور مكان دكتور)
führen | - | يمشّي / يقود: an der Leine führen = يمشّي الكلب بالسلسلة
rund | - | حوالين: rund um die Uhr = ٢٤ ساعة
eines | ein | واحد (Genitiv): wegen eines Unfalls = بسبب حادثة
Unfalls | der Unfall | الحادثة: wegen eines Unfalls = بسبب حادثة
Reinigung | die Reinigung | التنضيف (وكمان محل التنضيف الجاف)
SMS | die SMS | رسالة موبايل
schenken | - | يدّي هدية
Familienzentrum | das Familienzentrum | مركز العيلة
Seniorenzentrum | das Seniorenzentrum | مركز كبار السن
Nil | der Nil | النيل
Sprachtandem | das Sprachtandem | تبادل لغات (تعلّمه لغتك ويعلّمك لغته)
Plus | - | زائد (هنا اسم مدرسة)
Mobil | mobil | موبايل (هنا اسم محل)
Elektro | - | كهربائي / إلكترونيات: Elektro-Markt = معرض إلكترونيات
Auswahl | die Auswahl | الاختيارات
Mails | die E-Mail | إيميلات
Kochen | kochen | الطبخ: zum Kochen = إنك تطبخ
Stadtbad | das Stadtbad | حمام سباحة المدينة
CHF | - | فرنك سويسري
Besichtigung | die Besichtigung | معاينة الشقة
Patientinnen | der Patient | المريضات: Liebe Patientinnen und Patienten = حضرات المرضى
Parkverwaltung | die Parkverwaltung | إدارة الجنينة
Mittagsmenü | das Mittagsmenü | وجبة الغدا
Hütte Hütten | die Hütte | الكوخ
Berge | der Berg | الجبال
decken | - | يغطّي: den Tisch decken = يحط السفرة
Beste | gut | الأحسن / أحلى حاجة: das Beste = أحلى حاجة
ganze ganz ganzen | ganz | كلّه: die ganze Familie = العيلة كلها
Spaß | der Spaß | المتعة: Das macht Spaß = ده بيبسط
Herrlich herrlich | herrlich | تحفة / رائع
ruf | anrufen | كلّم: Ruf mich an = كلّمني (an في الآخر)
leiser | leise | أهدى (صوت أوطى)
Kinderwagen | der Kinderwagen | عربية الأطفال
Stadtmuseum | das Stadtmuseum | متحف المدينة
Schulleitung | die Schulleitung | إدارة المدرسة
ideal | - | مثالي / مناسب جدًا
Nähe | die Nähe | القُرب: in der Nähe = قريب
Ärztlicher ärztlich | ärztlich | بتاع الدكاترة: Ärztlicher Notdienst = طوارئ الدكاترة
je | - | لكل واحد: je 10 Liter = كل واحد ١٠ لتر. وje Kilo = للكيلو
kg | das Kilogramm | كيلو (اختصار)
LH | - | كود شركة الطيران في رقم الرحلة
DE | - | كود ألمانيا (في أول رقم الحساب IBAN)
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
const DE_PEOPLE = new Set('Karim Mona Ali Omar Lea Hassan Weber Sara Jonas Lina Khalil Paul Becker Mia Nora Berger Wagner Adam Nadia Anna Lisa Fatma Sami Tarek Yusuf Krüger Said Adel Tim Eva Maria Thomas Sandra Max Jan Petra Schmidt Schulz Busch Wolf Lang Klein Amira Salah Salma Hana Julia Lena Leon Tom Emma Ben Laura Felix Sophie Mustafa Layla Noor Nour Amir Saad Badawi Haddad Özdemir Yilmaz Bello Jens Krug Mansour Nasser Braun Ahmed Dina Hanna Nina Samir Schneider Huber Mimi Lilli'.split(' '));
const DE_PLACES = new Set('Berlin Bonn Hamburg Köln München Wien Kairo Alexandria Spanien Türkei Schweiz Österreich Syrien Irak Sudan Marokko England Frankreich Italien Europa Frankfurt Bremen Hannover Koblenz Lübeck Mannheim Dresden Leipzig Stuttgart Potsdam Salzburg Innsbruck Graz Zürich Mallorca Rhein Elbe Ostsee Aachen Nürnberg Assiut Assuan Luxor Paris'.split(' '));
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
  if (/s$/.test(tok) && DE_PEOPLE.has(tok.slice(0, -1))) return {word: tok, base: tok.slice(0, -1), ar: 'بتاع '+tok.slice(0, -1)+' (اسم + s = بتاعه): Karims Auto = عربية كريم', how: 'name'};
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
  if (num) return {word: tok, base: tok, ar: num.ord ? 'الـ '+AR_DIGITS(num.n)+' (رقم ترتيبي: الأول، التاني، …)' : AR_DIGITS(num.n), how: 'num'};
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
    if (parts.length > 1) h += '<div class="dtap-from"><span>'+((L.isPlural ? L.isPlural(parts) : /^(der|die|das)\s/.test(parts[1])) ? 'الجمع:' : 'وكمان:')+'</span> <span dir="ltr" lang="'+code+'">'+art(parts.slice(1).join(', '))+'</span></div>';
  } else {
    h = '<div class="dtap-w" dir="ltr" lang="'+code+'"><b>'+esc(hit.word)+'</b></div>';
    if (parts.length) h += '<div class="dtap-from"><span>'+(r.how === 'compound' ? 'آخرها:' : 'أصلها في الكروت:')+'</span> <span dir="ltr" lang="'+code+'">'+art(r.base)+'</span></div>';
  }
  h += r ? '<div class="dtap-m">'+(typeof fmt === 'function' ? fmt(r.ar) : esc(r.ar))+'</div>'
         : '<div class="dtap-m dtap-none">الكلمة دي لسه مش في كروت الكورس. معنى الجملة كلها تحت.</div>';
  if (r && (r.how === 'verb' || r.how === 'adj')) h += '<div class="dtap-n">'+(r.note || (r.how === 'verb' ? 'الفعل متصرّف (نهايته اتغيرت حسب مين بيعمل الحاجة)' : 'الصفة نهايتها اتغيرت حسب الكلمة اللي بعدها'))+'</div>';
  if (r && r.card && r.card.lesson) h += '<a class="dtap-l" href="#'+tab+'/'+encodeURIComponent(r.card.lesson)+'">الكلمة في درس «'+esc(r.card.lesson)+'»</a>';
  if (sent) h += '<div class="dtap-s"><span>معنى الجملة:</span> '+(typeof fmt === 'function' ? fmt(sent) : esc(sent))+'</div>';
  const box = document.createElement('div');
  box.className = 'dtap'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'معنى الكلمة '+hit.word); box.dir = 'rtl';
  box.innerHTML = h + '<button type="button" class="dtap-x" aria-label="اقفل">✕</button>';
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
