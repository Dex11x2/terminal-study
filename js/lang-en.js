/* ---------- English's entry in LANGS (js/lang.js): its articles, endings, answers, and the meaning of a tapped word ----------
   Loaded right after lang.js, by the page and by the audio tool (tools/de/de.js --lang en). Nothing here touches German.
   A card: «a book, books» (countable: a/an and the plural), «water» (uncountable: no article), «go», «go, went» (the past-tense units),
   «living room» goes as «a living room, living rooms». */

/* the forms an ending can't make, base → forms. Read both ways: goes ← go, children ← child */
const EN_IRR = Object.fromEntries(`be am is are was were been being|have has had|do does did done|go goes went gone|say said|make made|get got|see saw seen|come came|take took taken|know knew known
give gave given|find found|think thought|tell told|leave left|put|let|feel felt|bring brought|begin began begun|keep kept|hold held|write wrote written|stand stood|hear heard|mean meant|meet met|run ran|pay paid|sit sat|speak spoke spoken
read|grow grew grown|lose lost|fall fell fallen|send sent|build built|understand understood|draw drew drawn|break broke broken|spend spent|cut|drive drove driven|buy bought|wear wore worn|choose chose chosen|eat ate eaten
drink drank drunk|sleep slept|sing sang sung|swim swam swum|fly flew flown|ride rode ridden|teach taught|sell sold|win won|wake woke woken|forget forgot forgotten|hurt|cost|steal stole stolen|lie lay lying|become became|learn learnt
dream dreamt|burn burnt|spell spelt|smell smelt|show showed shown|throw threw thrown|catch caught|die dying|shut|hit|fight fought
man men|woman women|child children|person people|foot feet|tooth teeth|mouse mice|knife knives|wife wives|life lives|shelf shelves|fish|sheep|half halves|leaf leaves
good better best|bad worse worst|far farther further|little less least|many more most`.split(/[|\n]/).map(l => l.trim().split(' ')).map(([b, ...f]) => [b, f]));
const EN_TOK = /[A-Za-z]+(?:['’][A-Za-z]+)*/g;
const enLow = s => s.replace(/’/g, "'").toLowerCase();
/* every regular written form of a word, and its irregular ones: study → studies, studied, studying; big → bigger, biggest */
function enForms(w){
  const b = enLow(w), f = new Set([b, ...(EN_IRR[b] || [])]), add = (...x) => x.forEach(y => f.add(y));
  if (b.length < 2) return f;
  add(b+'s', b+"'s", b+"s'", b+'ed', b+'ing', b+'er', b+'est', b+'ly');
  if (/(s|x|z|ch|sh|o)$/.test(b)) add(b+'es');
  if (/[^aeiou]y$/.test(b)){ const r = b.slice(0, -1); add(r+'ies', r+'ied', r+'ier', r+'iest', r+'ily'); }
  if (/e$/.test(b)){ const r = b.slice(0, -1); add(b+'d', b+'r', b+'st', r+'ing'); if (/le$/.test(b)) add(r+'y'); }
  if (/(^|[^aeiou])[aeiou][^aeiouwxy]$/.test(b) || /[^aeiou]el$/.test(b)){ const d = b + b.slice(-1); add(d+'ed', d+'ing', d+'er', d+'est'); }
  return f;
}
/* a card's word in parts: "a book, books" -> {base: "a book", art: "a", noun: "book", plural: "books"}; "water", "go" have no article */
function enForm(w){
  const clean = w.replace(/\s*\([^)]*\)\s*/g, ' ').trim(), [first, second] = clean.split(/,\s*/);
  const m = first.match(/^(an?)\s+(.+)$/);
  return {base: first.trim(), art: m ? m[1] : '', noun: m ? m[2] : '', plural: m && second ? second.trim() : '', isNoun: !!m};
}
/* the card's word inside its example, whatever ending it took there; a phrase («get up», «bus stop») as its words in a row */
function enMarkIdx(ex, w){
  const toks = [...ex.matchAll(EN_TOK)].map(m => ({t: m[0], f: enLow(m[0]), i: m.index})), hit = new Set();
  for (const part of w.replace(/\s*\([^)]*\)/g, '').replace(/[.…!?]/g, '').split(/\s*[,/]\s*/)){
    const words = [...part.replace(/^(a|an|the|to)\s+(?=\S)/i, '').matchAll(EN_TOK)].map(m => enForms(m[0]));
    if (!words.length) continue;
    for (let i = 0; i + words.length <= toks.length; i++) if (words.every((f, k) => f.has(toks[i+k].f) || (words.length === 1 && f.has(toks[i+k].f.replace(/'(s|m|re|ve|ll|d)$/, ''))))) words.forEach((_, k) => hit.add(i+k));
  }
  return [...hit].sort((a, b) => a - b).map(i => [toks[i].i, toks[i].i + toks[i].t.length]);
}

/* «form form … | base | meaning» («-» = the form is its own base): what the word cards don't hold: the forms of be/have/do,
   contractions, and words that only appear inside an example or an exam text */
const EN_FIX_SRC = `
am | be | أكون (مع I): I am tired = أنا متعب
is | be | يكون (مع he و she و it): He is tired = هو متعب
are | be | يكون (مع you و we و they): You are tired = أنت متعب
was | be | كان (مع I و he و she و it)
were | be | كان (مع you و we و they)
been | be | ماضي be بعد have: I have been there = ذهبتُ إلى هناك من قبل
I'm | I am | أنا (+ صفة أو مكان أو وظيفة)
you're | you are | أنتَ، أنتِ (+ صفة أو مكان)
he's | he is / he has | هو (+ صفة أو مكان). وقبل got: لديه
she's | she is / she has | هي (+ صفة أو مكان). وقبل got: لديها
it's | it is | هو أو هي (لشيء أو للوقت)
we're | we are | نحن (+ صفة أو مكان)
they're | they are | هم (+ صفة أو مكان)
isn't | is not | ليس، ليست (مع he و she و it)
aren't | are not | لستَ، لسنا، ليسوا (مع you و we و they)
wasn't | was not | لم يكن
weren't | were not | لم يكونوا
that's | that is | هذا أو هذه، ذلك أو تلك
what's | what is | ما، ماذا
who's | who is | مَن
where's | where is | أين
how's | how is | كيف، كيف حال
when's | when is | متى
there's | there is | يوجد (شيء واحد)
here's | here is | تفضّل، ها هو
name's | name is | الاسم
let's | let us | هيا بنا
I've | I have | أنا لديّ (قبل got)
you've | you have | أنت لديك (قبل got)
we've | we have | نحن لدينا (قبل got)
they've | they have | هم لديهم (قبل got)
haven't | have not | ليس لديّ، ليس لدينا
hasn't | has not | ليس لديه، ليس لديها
got | have got | بعد have/has: لديه. ووحدها: ماضي get (أحضر، وصل)
does | do | تُستخدم للسؤال أو النفي مع he و she و it: Does he work? = هل يعمل؟
did | do | تُستخدم للسؤال أو النفي في الماضي: Did you eat? = هل أكلت؟
don't | do not | لا، لا تفعل: I don't know = لا أعرف
doesn't | does not | لا (مع he و she و it)
didn't | did not | لم (للنفي في الماضي): I didn't eat = لم آكل
can't cannot | can not | لا يستطيع، لا يمكن
couldn't | could not | لم يستطع، لم يكن ممكنًا
won't | will not | لن
wouldn't | would not | لن (بأدب أو مع «لو»)
mustn't | must not | ممنوع، يجب ألّا تفعل
shouldn't | should not | من الأفضل ألّا تفعل
I'd | I would | (قبل like) أريد بأدب: I'd like tea = أريد شايًا من فضلك
you'd | you would | (قبل like) تحب، تودّ
he'd she'd | would | (قبل like) يحب، يودّ
we'd they'd | would | (قبل like) نحب، يحبون
I'll | I will | سـ، سوف (وعد أو عرض): I'll help = سأساعد
you'll | you will | سـ، سوف (أنت)
he'll she'll it'll | will | سـ، سوف (هو أو هي)
we'll they'll | will | سـ، سوف (نحن أو هم)
mine | - | مِلكي، لي
yours | - | مِلكك، لك
hers | - | مِلكها، لها
ours | - | مِلكنا، لنا
theirs | - | مِلكهم، لهم
myself | - | نفسي
himself | - | نفسه
herself | - | نفسها
enter enters | enter | يدخل (على اللافتات والشاشات)
these | this | هؤلاء (قريبون)
those | that | أولئك (بعيدون)
an | a | مثل a، قبل صوت متحرك: an apple
whose | - | لمن، مِلك مَن
pm | - | بعد الظهر وفي الليل (من الثانية عشرة ظهرًا إلى الثانية عشرة ليلًا)
p | pence | بنس (بعد السعر: 50p)
Dr | doctor | دكتور (قبل الاسم)
etc | - | إلخ
com co | - | آخر عنوان البريد الإلكتروني أو الموقع
mail | - | بريد (هنا: جزء من عنوان البريد الإلكتروني)
sixth | six | السادس (رقم + th = ترتيب)
seventh | seven | السابع
eighth | eight | الثامن
ninth | nine | التاسع
tenth | ten | العاشر
eleventh | eleven | الحادي عشر (في الترتيب)
twelfth | twelve | الثاني عشر (في الترتيب)
thirteenth | thirteen | الثالث عشر (في الترتيب)
fourteenth | fourteen | الرابع عشر (في الترتيب)
fifteenth | fifteen | الخامس عشر (في الترتيب)
sixteenth | sixteen | السادس عشر (في الترتيب)
seventeenth | seventeen | السابع عشر (في الترتيب)
eighteenth | eighteen | الثامن عشر (في الترتيب)
nineteenth | nineteen | التاسع عشر (في الترتيب)
twentieth | twenty | العشرون (في الترتيب)
thirtieth | thirty | الثلاثون (في الترتيب)
Christmas | - | عيد الميلاد المجيد (٢٥ ديسمبر)
Eid | - | العيد (الفطر أو الأضحى)
Islam | - | الإسلام
season | - | فصل (من فصول السنة)
receptionist | - | موظف أو موظفة استقبال
inviting invite invites invited | invite | يدعو
koshari | koshari | كشري
lemon lemons | lemon | ليمون
pan pans | pan | مقلاة، قِدر
service | service | الخدمة (في المطعم)
registration | - | تسجيل (بيانات)
apron | - | مِئزر المطبخ
candy | - | حلوى (أمريكي)، وفي بريطانيا sweets
chips | - | بطاطس مقلية (بريطاني)
fries | - | بطاطس مقلية (أمريكي)
cola | - | كولا
ducks duck | duck | بطة
elevator | - | مصعد (أمريكي)، وفي بريطانيا lift
subway | - | مترو الأنفاق (أمريكي)
underground | - | مترو الأنفاق (بريطاني)
mom | - | أمّ (أمريكي)، وفي بريطانيا mum
grade | - | مستوى، وأيضًا: درجة
grammar | - | قواعد اللغة
lunchtime | - | وقت الغداء
outdoor | - | في الهواء الطلق، في الخارج
unfriendly | - | غير ودود
unhappy | - | حزين، غير سعيد
unkind | - | قاسٍ، غير لطيف
bench | - | مقعد طويل
bones bone | bone | عظم، عظمة
forgave | forgive | سامَحَ (ماضٍ)
jumped | jump | يقفز
salty | - | مالح
sand | - | رمل
staff | - | الموظفون
war | - | حرب
advert | - | إعلان
alarm | - | إنذار، ومنبّه
already | - | بالفعل، قد (حدث)
battery | - | بطارية
borrow | - | يستعير، يقترض
butterflies butterfly | butterfly | فراشة
camels camel | camel | جمل
clouds cloud | cloud | سحابة
cloudy | - | غائم
degrees degree | degree | درجة (حرارة)
faithfully | - | Yours faithfully = خاتمة الرسالة الرسمية
sincerely | - | Yours sincerely = خاتمة رسالة رسمية إلى شخص معروف الاسم
feeds feed | feed | يُطعم
grandma | - | جدّة
hit | - | يضرب، يصطدم بـ
honey | - | عسل
jump | - | يقفز
lamb | - | لحم الضأن
lucky | - | محظوظ
noise | - | صوت، ضوضاء
normal | - | عادي
offers offer | offer | يعرض، يقدّم
promise | - | يَعِد
pump | - | مضخة البنزين
pyramids pyramid | pyramid | هرم
ringing ring rings | ring | يرنّ
whole | - | كامل، كلّه (the whole sentence = الجملة كلّها)
within | - | خلال، في حدود (within thirty days = خلال ثلاثين يومًا)
rating | - | التقييم (عدد النجوم أو الدرجة)
rock | - | صخرة
save | - | يدّخر، يوفّر
scarf | - | وشاح
sky | - | السماء
smile | - | يبتسم
steps step | step | درجة سلّم، خطوة
sunglasses | - | نظارة شمسية
temples temple | temple | معبد
waterfalls waterfall | waterfall | شلّال
freezing | - | متجمّد، بارد جدًا
boiling | - | يغلي، حار جدًا
gonna | - | going to في الكلام السريع
hop | - | يقفز على رِجل واحدة
worm | - | دودة
beef | - | لحم البقر
pork | - | لحم الخنزير
anybody | - | أحد (في السؤال والنفي)، مثل anyone
somewhere | - | مكان ما
anywhere | - | أي مكان (في السؤال والنفي)
nowhere | - | لا مكان، في أي مكان (مع النفي)
everywhere | - | في كل مكان
bear | - | دبّ
billion | - | مليار
brain | - | دماغ، مخّ
care | - | يهتم (I don't care = لا يهمني)
clown | - | مهرّج
coins coin | coin | عملة معدنية
education | - | تعليم
grandpa | - | جدّ
grandson | - | حفيد
hall | - | قاعة، وأيضًا: ردهة المدخل
hmm | - | امم (صوت التفكير)
houseboats houseboat | houseboat | عوّامة (بيت على الماء)
inside | - | داخل، في الداخل
kick | - | يركل
matter | - | يهمّ (It doesn't matter = لا يهم)
neither | - | ولا (Me neither = ولا أنا)
polite | - | مهذّب
popcorn | - | فشار
recipe | - | وصفة طعام
remote | - | جهاز التحكم عن بُعد
rest | - | راحة
row | - | صف (من الكراسي)
score | - | نتيجة (مباراة)
versus | - | ضد (v في إعلان المباراة)
soccer | - | كرة القدم (أمريكي)
shall | - | (Shall we…? = هل نفعل كذا؟)
simple | - | بسيط
strange | - | غريب
surprise | - | مفاجأة
tiring | - | مُتعِب (الشيء الذي يُتعب)
tissues tissue | tissue | مناديل ورقية
view | - | منظر
yoga | - | اليوجا
ad ads | ad | إعلان
balcony balconies | balcony | شرفة
broom brooms | broom | مكنسة
crying | cry | يبكي
guide guides | guide | دليل، مرشد
hole holes | hole | ثقب
km | - | كيلومتر (kilometre)
noisy noisier noisiest | noisy | صاخب، صوته عالٍ
pharmacy pharmacies | pharmacy | صيدلية
roof roofs | roof | سطح البيت من الخارج
top | - | الأعلى، أعلى شيء (top floor = الطابق الأخير)
whisper | - | يهمس، يتكلم بصوت منخفض
gateau | - | كعكة، جاتوه (كلمة فرنسية)
gare | - | محطة قطار (كلمة فرنسية)
boss bosses | boss | المدير (الذي تعمل تحت إدارته)
brakes brake | brake | مكبح، فرامل
engineer engineers | engineer | مهندس، مهندسة
er | - | امم (صوت التفكير)
extension | - | تحويلة (هاتف)
hold | - | ينتظر على الخط، وأيضًا: يمسك
manager managers | manager | مدير، مديرة
maths | - | الرياضيات (مادة الحساب)
noon | - | الظهر، الساعة ١٢
passengers passenger | passenger | راكب
route | - | خط السير
sore | - | مؤلم، ملتهب
starving | - | يتضوّر جوعًا
throat | - | حلق
timetable | - | جدول المواعيد
torch | - | مصباح يدوي
underline | - | يضع خطًا تحت
verbs verb | verb | فعل (في القواعد)
wallet | - | محفظة
wedding | - | حفل زفاف
wishes | - | تمنيات (Best wishes = أطيب التمنيات)
alone | - | وحده
church churches | church | كنيسة
delay delays | delay | تأخير
exit exits | exit | مخرج، خروج
farthest furthest | far | الأبعد على الإطلاق
gate gates | gate | بوابة
hurry | - | يستعجل (Hurry! = أسرع!)
metro | - | مترو
public | - | عام (public transport = المواصلات العامة)
reception | - | الاستقبال (في الفندق)
sign signs | sign | لافتة
smoke | - | يدخّن
touch | - | يلمس
transport | - | مواصلات، نقل
twin | - | توأم (a twin room = غرفة بسريرين)
visa | - | تأشيرة
warning | - | تحذير، يحذّر
ache | - | ألم مستمر في جزء من الجسم (headache = صداع)
appointment appointments | appointment | موعد رسمي (طبيب، بنك)
breath | - | نَفَس
bridge bridges | bridge | جسر
brush brushes | brush | يُنظّف بالفرشاة، وأيضًا: فرشاة
cough | - | سعال
emergency | - | طوارئ
heart | - | قلب
neck | - | رقبة
pass | - | يناول (Can you pass me …?)
shh | - | صه!
smoking | - | التدخين
stairs | - | الدَّرَج، السلّم
temperature | - | درجة الحرارة، وأيضًا: الحُمّى
theft | - | سرقة
toothache | - | ألم الأسنان
unhealthy | - | غير صحي (un + healthy)
account accounts | account | حساب (في بنك أو على موقع)
almost | - | تقريبًا
assistant assistants | assistant | مساعد، بائع (shop assistant)
basket baskets | basket | سلة
bookshop bookshops | bookshop | مكتبة (تبيع الكتب)
case cases | case | غلاف، علبة
delivery | - | التوصيل
fresh | - | طازج
ground | - | الأرض (ground floor = الطابق الأرضي)
laptop laptops | laptop | حاسوب محمول
low lower lowest | low | قليل، منخفض
postcode postcodes | postcode | الرمز البريدي
self | - | ذات، نفس (self-service = خدمة ذاتية)
total | - | الإجمالي
wow | - | يا للعجب!
ah | - | آه (فهمت)
oh | - | آه، يا للعجب (شعور مفاجئ)
yet | - | بعد (not yet = ليس بعد)
classmate classmates | classmate | زميل في الفصل
queen | - | ملكة (هنا غالبًا اسم شارع)
worry | - | يقلق (Don't worry = لا تقلق)
middle | - | المنتصف، الوسط (in the middle = في المنتصف)
secret | - | سرّ، سرّي
`;
const EN_FIX = new Map();
for (const l of EN_FIX_SRC.trim().split('\n')){
  const [forms, base, ar] = l.split(' | ').map(s => s.trim());
  for (const f of forms.split(/\s+/)) if (!EN_FIX.has(enLow(f))) EN_FIX.set(enLow(f), {base: base === '-' ? f : base, ar});
}
/* names in the course: people and places */
const EN_PEOPLE = new Set('Nour Karim Mona Omar Sara Layla Tarek Hassan Amira Ali Salma Youssef Dina Adam Tom Emma Jack Lucy Ben Kate Sam Anna Peter David Maria Paul Lisa Leo Mia Brown Green White Wilson Smith Taylor Clark Evans Hill King Baker Cooper Mansour Farouk Nabil Adel Said Fathy Ibrahim Saleh Sonny Bill Jill Gill Parker Barker Vicky Zahra Emre Bakers Ahmed Reid Hughes Farida Huda Laila Lily Lina Mahmoud Marco Silva Max Mina Nadia Nadim Rana Seif Tim Yasmin Ziad Rovers Price Bell Hany George Heba Lee Rose Josh Mariam Rex Simsim Samir Ella'.split(' '));
const EN_PLACES = new Set('Egypt Cairo Alexandria Luxor Aswan Giza Mansoura England Britain UK London York Oxford Cambridge Manchester Liverpool Leeds Bristol Brighton Bath Scotland Edinburgh Glasgow Wales Cardiff Ireland Dublin America USA US York Boston Chicago California Canada Toronto Australia Sydney Germany Berlin France Paris Spain Madrid Italy Rome Turkey Istanbul Ankara Greece Athens China Beijing Japan Tokyo India Brazil Morocco Sudan Syria Jordan Iraq Lebanon Africa Asia Europe Nile Thames Sinai Siwa Tanta Argentina Damietta Port Finland BS XX Fayoum'.split(' '));

/* what an ending says about the word it was taken off, shown under the meaning */
function enNote(tok, base, isNoun){
  if (tok === base || /['’]s?$/.test(tok)) return '';
  if (isNoun) return /s$|^(men|women|children|people|feet|teeth|mice)$/.test(tok) ? 'جمع: أكثر من واحد' : '';
  if ((EN_IRR[base] || []).includes(tok) && !/ing$|s$/.test(tok)) return /^(better|worse|more|less|further|farther)$/.test(tok) ? 'صيغة المقارنة: «أكثر من»' : /^(best|worst|most|least)$/.test(tok) ? 'أعلى درجة: «الأكثر»' : 'ماضٍ شاذ (لا يأخذ ed)';
  if (/ing$/.test(tok)) return 'الفعل + ing: يحدث الآن، أو اسم للفعل (I like swimming = أحب السباحة)';
  if (/ed$/.test(tok)) return 'الفعل + ed: ماضٍ';
  if (/est$/.test(tok)) return 'الصفة + est: الأكثر بين الجميع';
  if (/er$/.test(tok)) return 'الصفة + er: أكثر من (مقارنة)';
  if (/ly$/.test(tok)) return 'الصفة + ly: كيف يحدث الشيء';
  if (/s$/.test(tok)) return 'الفعل + s مع he و she و it، أو جمع إن كانت الكلمة اسمًا';
  return '';
}
const EN_IDX = {};
/* the card index of a tab: each written form of each card → the card. The word itself wins over a form of another word */
function enIndex(tab){
  const cards = WORDS[tab] || [];
  if (EN_IDX[tab] && EN_IDX[tab].n === cards.length) return EN_IDX[tab];
  const exact = new Map(), form = new Map(), phrase = [];
  for (const c of cards){
    const noun = /^an?\s/.test(c.w);
    for (const part0 of c.w.replace(/\s*\([^)]*\)/g, '').replace(/[.…!?]/g, '').split(/\s*[,/]\s*/)){
      const part = part0.replace(/^(a|an|the|to)\s+(?=\S)/i, '').trim(), key = enLow(part);
      if (!key) continue;
      if (/\s/.test(key)){ phrase.push([key.split(/\s+/), c]); continue; }
      if (!exact.has(key)) exact.set(key, c);
      for (const f of enForms(key)) if (!form.has(f)) form.set(f, {c, key, noun});
    }
  }
  return EN_IDX[tab] = {n: cards.length, exact, form, phrase};
}
/* a token → {word, base, ar, how, note?, card?} or null. A phrase's word with no card of its own shows the phrase («living» → «a living room») */
function enResolve(tab, tok, initial, prev){
  tok = tok.replace(/^['’]+/, '').replace(/’/g, "'");
  const ix = enIndex(tab), lo = enLow(tok), cap = tok !== lo, bare = lo.replace(/'s?$/, '');
  const card = (c, how, note) => ({word: tok, base: c.w, ar: c.ar, card: c, how, note});
  const inPhrase = () => {
    const p = enLow(prev || '');
    const full = ix.phrase.find(([ws]) => ws.some((w, i) => i && enForms(w).has(bare) && enForms(ws[i-1]).has(p)));
    return full || ix.phrase.find(([ws]) => ws.some(w => w.length > 2 && enForms(w).has(bare)));
  };
  const proper = s => EN_PLACES.has(s) ? 'اسم مكان (مدينة أو بلد أو نهر أو قارة)' : EN_PEOPLE.has(s) ? 'اسم شخص' : '';
  if (cap && /^(mr|mrs|ms|miss|dr)$/i.test(prev || '')) return {word: tok, base: tok, ar: 'اسم عائلة', how: 'name'};
  if (cap && !initial && proper(tok)) return {word: tok, base: tok, ar: proper(tok), how: 'name'};
  if (EN_FIX.has(lo)) return {word: tok, ...EN_FIX.get(lo), how: 'fix'};
  if (ix.exact.has(lo)) return card(ix.exact.get(lo), 'card');
  if (cap && proper(tok)) return {word: tok, base: tok, ar: proper(tok), how: 'name'};
  if (/'s?$/.test(tok)){
    const o = tok.replace(/'s?$/, '');
    if (proper(o)) return {word: tok, base: o, ar: 'مِلك '+o+' (الاسم + \'s = له أو لها)، أو '+o+' is', how: 'name'};
  }
  const f = ix.form.get(lo) || ix.form.get(bare);
  if (f) return card(f.c, 'form', enNote(bare, f.key, f.noun) || (lo !== bare ? "الاسم + 's: للملكية (أو اختصار is)" : ''));
  const p = inPhrase();
  if (p) return card(p[1], 'form');
  if (EN_FIX.has(bare)) return {word: tok, ...EN_FIX.get(bare), how: 'fix'};
  // a name inside an email address: «nour at mail dot com»
  const up = lo[0].toUpperCase() + lo.slice(1);
  if (proper(up)) return {word: tok, base: up, ar: proper(up), how: 'name'};
  return null;
}

if (typeof LANGS !== 'undefined') LANGS.en = {
  tts: 'en-GB', ns: 'en:', adj: 'إنجليزي', keys: null,
  // the owner reads the line as it is written; nothing to respell
  speech: s => s,
  // a straight or a curly apostrophe, and commas, don't count in a dictation
  norm: s => deNorm(s.replace(/[’‘`]/g, "'").replace(/,/g, ' ')),
  // a missing apostrophe («Im») is right with a note
  ascii: s => s.replace(/'/g, ''),
  markIdx: enMarkIdx, artRe: /(^|, )(an?)(?=\s)/g, articles: ['a', 'an'],
  fixed: {True: 'صح', False: 'خطأ', Yes: 'نعم', No: 'لا'},
  form: enForm, stem: s => s.replace(/(e|y)$/, ''),
  exactNote: 'الحروف الكبيرة مهمة (I وأسماء الأشخاص والبلاد واللغات والأيام والشهور).', artNote: 'تنقصها a أو an. يُحفظ الاسم المعدود معها.',
  wordNote: 'مع a أو an وجمعها إن كانت اسمًا معدودًا', sayHint: ': مع a أو an وجمعها إن كانت اسمًا معدودًا',
  dictNote: 'الفاصلة العليا (I\'m و don\'t) جزء من الكلمة، وأول كلمة في الجملة تبدأ بحرف كبير.',
  caseNote: 'تبدأ بحرف كبير أول كلمة في الجملة، و I دائمًا، وأسماء الأشخاص والبلاد واللغات والأيام والشهور (Nour, Egypt, English, Monday, May).',
  resolve: enResolve, wordRe: /[A-Za-z'’]/, minWord: 1, strip: /^(a|an|the|to)\s+/i, prevRe: /([A-Za-z'’]+) $/, whoRe: /^[A-Za-z_]+:\s*$/,
  isPlural: parts => /^an?\s/.test(parts[0])
};
if (typeof module !== 'undefined') module.exports = {enForms, enResolve, enMarkIdx, EN_FIX, EN_PEOPLE, EN_PLACES};
