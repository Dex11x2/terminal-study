/* Tap a German word in a lesson (a dialogue line, a reading text, the listening transcript, a card's example, a question)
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
const DE_PEOPLE = new Set('Karim Mona Ali Omar Lea Hassan Weber Sara Jonas Lina Khalil Paul Becker Mia Nora Berger Wagner Adam Nadia Anna Lisa Fatma Sami Tarek Yusuf Krüger Said Adel Tim Eva Maria Thomas Sandra Max Jan Petra Schmidt Schulz Busch Wolf Lang Klein Amira Salah Salma Hana Julia Lena Leon Tom Emma Ben Laura Felix Sophie Mustafa Layla Noor Nour Amir Saad Badawi Haddad Özdemir Yilmaz Bello Jens Krug Mansour Nasser'.split(' '));
const DE_PLACES = new Set('Berlin Bonn Hamburg Köln München Wien Kairo Alexandria Spanien Türkei Schweiz Österreich Syrien Irak Sudan Marokko England Frankreich Italien Europa Frankfurt Bremen Hannover Koblenz Lübeck Mannheim Dresden Leipzig Stuttgart Potsdam Salzburg Innsbruck Graz Zürich Mallorca Rhein Elbe Ostsee'.split(' '));
const DE_TITLES = new Set(['Frau', 'Herr', 'Herrn', 'Familie', 'Dr', 'Doktor']);
function deNumber(t){
  const w = t.toLowerCase();
  if (DE_NUM.has(w) && w !== 'ein') return {n: DE_NUM.get(w), ord: false};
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
  return null;
}
if (typeof module !== 'undefined') module.exports = {deResolve, deNumber, DE_FIX, deIndex};

/* ---------- the page: which text can be tapped, the word under the finger, the card ---------- */
/* only these: a dialogue line, a reading text line, a transcript line, a card's example, a question. Not the options (a tap
   there answers), not the Arabic, not «تمرّن» / «اختبرني» / dictation (their own markup isn't listed here) */
const DT_SEL = '.de-t, .read-t > p, .hear-t [lang="de"] > p, .de-wxt, .hq-q > [lang="de"]';
const DT_W = /[A-Za-zÄÖÜäöüß]/;
function dtWordAt(x, y){
  let node, off;
  if (document.caretPositionFromPoint){ const p = document.caretPositionFromPoint(x, y); if (!p) return null; node = p.offsetNode; off = p.offset; }
  else if (document.caretRangeFromPoint){ const r = document.caretRangeFromPoint(x, y); if (!r) return null; node = r.startContainer; off = r.startOffset; }
  if (!node || node.nodeType !== 3) return null;
  const t = node.data; let a = off, b = off;
  while (a > 0 && DT_W.test(t[a-1])) a--;
  while (b < t.length && DT_W.test(t[b])) b++;
  if (b - a < 2) return null;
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
  const tab = typeof shell !== 'undefined' ? shell : 'dea1';
  const pre = document.createRange(); pre.setStart(el, 0); pre.setEnd(hit.node, hit.a);
  const before = pre.toString(), prev = (before.match(/([A-Za-zÄÖÜäöüß]+) $/) || [])[1] || '';
  const initial = !/\S/.test(before) || /[.!?:—–]\s*["„«]?\s*$/.test(before) || /^[A-Za-zÄÖÜäöüß_]+:\s*$/.test(before.trim() + ' ');
  const r = deResolve(tab, hit.word, initial, prev), sent = dtSentenceAr(el);
  let h = '<div class="dtap-w" dir="ltr" lang="de"><b>'+esc(hit.word)+'</b>';
  if (r && r.base && r.base !== hit.word && r.how !== 'num') h += ' <span class="dtap-from">← '+(typeof deArt === 'function' ? deArt(r.base) : esc(r.base))+'</span>';
  h += '</div>';
  h += r ? '<div class="dtap-m">'+(typeof fmt === 'function' ? fmt(r.ar) : esc(r.ar))+'</div>'
         : '<div class="dtap-m dtap-none">الكلمة دي لسه مش في كروت الكورس. معنى الجملة كلها تحت.</div>';
  if (r && (r.how === 'verb' || r.how === 'adj')) h += '<div class="dtap-n">'+(r.how === 'verb' ? 'الفعل متصرّف (نهايته اتغيرت حسب مين بيعمل الحاجة)' : 'الصفة نهايتها اتغيرت حسب الكلمة اللي بعدها')+'</div>';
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
