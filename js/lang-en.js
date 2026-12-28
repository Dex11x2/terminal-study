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
lawnmower lawnmowers | - | جزّازة العشب
patient patients | - | صبور؛ وأيضًا (اسم): مريض عند الطبيب أو في المستشفى
break breaks | - | استراحة؛ وأيضًا (فعل): يكسر، ينكسر (break down = يتعطّل)
flat flats | - | شقة؛ وأيضًا (صفة): منبسط، مستوٍ (a flat tyre = إطار فارغ من الهواء)
present presents | - | هدية؛ وأيضًا: حاضر (غير غائب)، أو يقدّم (جائزة أو برنامجًا)، أو الحاضر (زمن المضارع)
opposite | - | مقابل، في الجهة المقابلة (the opposite = العكس)
common | - | شائع، منتشر (in common = مشترك بين اثنين أو أكثر)
comparisons | comparison | مقارنة
payday | payday | يوم الراتب
seasonal | seasonal | موسمي
Access | Access | الوصول (هنا اسم مستوى A2 في امتحان LanguageCert)
BADAWY | Badawy | تهجئة أخرى غير صحيحة هنا لاسم بدوي
BEDAWI | Bedawi | تهجئة أخرى غير صحيحة هنا لاسم بدوي
fancy | fancy | يرغب في (Do you fancy…? = هل ترغب في…؟)
fitness | fitness | اللياقة البدنية
LanguageCert | LanguageCert | اسم مؤسسة امتحانات
tumble | tumble | يتقلب (tumble dry = يجفف في آلة التجفيف)
becos | becos | إملاء خاطئ لكلمة because
cart | cart | عربة صغيرة تُدفع باليد
dictation | dictation | إملاء
pauses | pause | توقف قصير
Pearson | Pearson | اسم شركة امتحانات
Ras | Ras | رأس (من اسم المصيف رأس البر)
Riverside | riverside | ضفة النهر (هنا اسم مركز)
Tahrir | Tahrir | التحرير (اسم شارع)
cookbook | cookbook | كتاب طبخ
cookbooks | cookbook | كتاب طبخ
dive | dive | يغطس
examiners | examiner | ممتحن
snorkelling | snorkelling | السباحة بالقناع وأنبوب التنفس
tiny | tiny | صغير جدًّا
eraser | eraser | ممحاة
forever | forever | إلى الأبد
lockers | locker | خزانة صغيرة بقفل
mats | mat | حصيرة، سجادة صغيرة
renew | renew | يجدّد
wasted | waste | يضيّع، يهدر
tin | tin | علبة معدنية
kafr | Kafr | كفر (قرية)
handle | handle | مقبض
carriage | carriage | عربة قطار
carriages | carriage | عربة قطار
doorman | doorman | بوّاب
locksmith | locksmith | صانع أقفال
barrier | barrier | حاجز
bonnet | bonnet | غطاء محرك السيارة
frt | FRT | حروف في رقم لوحة السيارة
kd | KD | حروف في رقم لوحة السيارة
pc | PC | حاسوب شخصي
pipes | pipe | ماسورة، أنبوب
sockets | socket | مقبس كهرباء
strap | strap | حزام (للحقيبة أو الساعة)
tel | tel | هاتف (اختصار telephone)
airmail | airmail | البريد الجوي
balance | balance | رصيد
clerk | clerk | موظف
marital | marital | زوجي (marital status = الحالة الاجتماعية)
pin | pin | PIN = الرقم السري للبطاقة؛ و a pin = سنّ القابس، وأيضًا دبّوس
pins | pin | PIN = الرقم السري للبطاقة؛ و pins = أسنان القابس، وأيضًا دبابيس
scale | scale | ميزان
scales | scales | ميزان
status | status | حالة، وضع
lodge | lodge | نُزُل، فندق صغير
nakhla | Nakhla | نخلة (اسم)
damages | damage | يُتلف
flags | flag | علم، راية
flash | flash | فلاش الكاميرا، وميض
prayers | prayer | صلاة
praying | pray | يصلّي
cheetah | cheetah | فهد
cheetahs | cheetah | فهود
christians | Christian | المسيحيون
concrete | concrete | الخرسانة
customs | custom | عادات وتقاليد
filter | filter | فلتر، مرشّح
fitr | Fitr | (Eid al-Fitr = عيد الفطر)
fuji | Fuji | فوجي (جبل في اليابان)
grasslands | grassland | سهول عشبية
iran | Iran | إيران
koshary | koshary | الكشري
reefs | reef | شعاب (مرجانية)
spots | spot | بقع
trade | trade | التجارة
zone | zone | منطقة
felucca | felucca | فلوكة (مركب شراعي)
hibiscus | hibiscus | الكركديه
libya | Libya | ليبيا
marsa | Marsa | (مرسى مطروح)
matruh | Matruh | (مرسى مطروح)
monastery | monastery | دير
nasser | Nasser | (بحيرة ناصر)
shali | Shali | شالي (بلدة قديمة في سيوة)
sheikh | Sheikh | (شرم الشيخ)
siwi | Siwi | السيوية (لغة أهل سيوة)
alaykum | alaykum | (As-salamu alaykum = السلام عليكم)
salamu | salamu | (As-salamu alaykum = السلام عليكم)
bow | bow | ينحني
cheek | cheek | خد
chopsticks | chopsticks | عيدان الأكل
el | el | (جزء من اسم عربي: El = ال)
fanous | fanous | فانوس رمضان
host | host | مضيف
iftar | iftar | الإفطار في رمضان
interrupts | interrupt | يقاطع
khalili | Khalili | (خان الخليلي)
khan | Khan | (خان الخليلي)
kiss | kiss | يقبّل
maalesh | maalesh | معلش (لا بأس)
misunderstanding | misunderstanding | سوء فهم
muslims | Muslim | المسلمون
native | native | أصلي (native speaker = لغته الأم)
nessim | Nessim | (شم النسيم)
ramadan | Ramadan | رمضان
respect | respect | احترام
sham | Sham | (شم النسيم)
slide | slide | شريحة (في عرض)
slippers | slipper | خفّ، شبشب
standby | standby | وضع الانتظار (الجهاز مطفأ جزئيًّا)
tap | tap | صنبور الماء
tonnes | tonne | أطنان
waste | waste | يضيّع، يهدر
da | da | (جزء من الاسم Leonardo da Vinci)
clay | clay | الطين (للفخار)
damascus | Damascus | دمشق
dug | dig | حفر (التصريف الثاني والثالث من dig)
emperor | emperor | إمبراطور
granite | granite | الجرانيت (صخر صلب)
ink | ink | حبر
liberty | liberty | الحرية
lotus | lotus | اللوتس (زهرة)
mediterranean | Mediterranean | البحر الأبيض المتوسط
monument | monument | نصب تذكاري
nations | nation | أمم
penicillin | penicillin | البنسلين (دواء)
pillar | pillar | عمود
roman | Roman | روماني
statue | statue | تمثال
bay | bay | خليج صغير
chemicals | chemical | مواد كيميائية
coral | coral | الشعاب المرجانية، المرجان
dinosaurs | dinosaur | ديناصورات
eyelashes | eyelash | رموش العين
fisherman | fisherman | صياد سمك
fishermen | fisherman | صيادو السمك
pollen | pollen | حبوب اللقاح
turtle | turtle | سلحفاة
turtles | turtle | سلاحف
vet | vet | طبيب بيطري
volunteers | volunteer | متطوعون
amazon | Amazon | الأمازون (نهر وغابة)
antarctica | Antarctica | القارة القطبية الجنوبية
saudi | Saudi | السعودية (Saudi Arabia)
arabia | Arabia | (Saudi Arabia = السعودية)
brazilian | Brazilian | برازيلي
canadians | Canadian | الكنديون
centimetres | centimetre | سنتيمترات
hundredth | hundredth | المئة (ترتيبي)
kilimanjaro | Kilimanjaro | كليمنجارو (جبل)
mexican | Mexican | مكسيكي
mexico | Mexico | المكسيك
mount | mount | جبل (قبل اسم الجبل)
nepal | Nepal | نيبال
portuguese | Portuguese | البرتغالية؛ برتغالي
quebec | Quebec | كيبيك (إقليم في كندا)
rio | Rio | ريو (مدينة في البرازيل)
russia | Russia | روسيا
sahara | Sahara | الصحراء الكبرى
swahili | Swahili | السواحيلية
tacos | taco | تاكو (طعام مكسيكي)
tanzania | Tanzania | تنزانيا
wolves | wolf | ذئاب
certainty | certainty | التأكد، اليقين
chapter | chapter | فصل (في كتاب)
chapters | chapter | فصول (في كتاب)
clap | clap | يصفّق
horror | horror | رعب
phase | phase | مرحلة
retire | retire | يتقاعد
vote | vote | تصويت؛ يصوّت
voting | vote | التصويت
examiner | examiner | الممتحن
sunset | sunset | غروب الشمس
um | um | همم (صوت تردد)
clues | clue | دليل (يساعد على حل لغز)
mystery | mystery | لغز
youth | youth | الشباب
entry | entry | الدخول
clapped | clap | صفّق
episodes | episode | حلقة
cheat | cheat | يغش
clowns | clown | مهرج
kulthum | Kulthum | كلثوم (في أم كلثوم)
mazen | Mazen | مازن (اسم)
umm | Umm | أم (في الأسماء)
whatever | whatever | أي شيء
al | Al | الـ (في أسماء الأندية والأماكن)
bronze | bronze | برونزي
championship | championship | بطولة
ghana | Ghana | غانا
goalkeeper | goalkeeper | حارس المرمى
malak | Malak | ملك (اسم)
medals | medal | ميدالية
mo | Mo | مو (اختصار محمد)
olympic | Olympic | أولمبي
referee | referee | حكم (في المباراة)
referees | referee | حكام
salah | Salah | صلاح (اسم)
whistle | whistle | صفارة
zamalek | Zamalek | الزمالك
ain | Ain | عين (في أسماء الأماكن)
catherine | Catherine | كاترين (اسم)
dahab | Dahab | دهب (مدينة في سيناء)
karate | karate | الكاراتيه
retired | retired | متقاعد
rink | rink | حلبة تزلج
ropes | rope | حبل
saint | Saint | سانت (في أسماء الأماكن)
sokhna | Sokhna | السخنة (في العين السخنة)
channel | channel | قناة
fouad | Fouad | فؤاد (اسم)
kuwait | Kuwait | الكويت
ministry | ministry | وزارة
though | though | مع ذلك (في آخر الجملة)
vietnam | Vietnam | فيتنام
martin | Martin | مارتن (اسم)
measured | measure | يقيس
register | register | يسجّل (اسمه)
reminds | remind | يذكّر
soil | soil | تربة
update | update | يحدّث
announced | announce | أعلن
fragile | fragile | هش، سريع الكسر
kenya | Kenya | كينيا
organizers | organizer | منظِّم
pitch | pitch | ملعب
qena | Qena | قنا (مدينة في مصر)
salem | Salem | سالم (اسم)
tombs | tomb | مقبرة
wonder | wonder | يتساءل
loading | load | يُحمَّل، يفتح (صفحة)
medal | medal | ميدالية
jupiter | Jupiter | المشتري (كوكب)
mars | Mars | المريخ (كوكب)
solar | solar | شمسي
there'll | there will | سيكون هناك
bulb | bulb | مصباح كهربائي
carter | Carter | كارتر (اسم عائلة)
cotton | cotton | قطن
edison | Edison | إديسون (اسم عائلة)
howard | Howard | هوارد (اسم)
korea | Korea | كوريا
rollers | roller | أسطوانة
steel | steel | فولاذ، حديد صلب
textile | textile | نسيج
thomas | Thomas | توماس (اسم)
thread | thread | خيط
tomb | tomb | مقبرة
tutankhamun | Tutankhamun | توت عنخ آمون
tutankhamun's | Tutankhamun | توت عنخ آمون
woven | weave | منسوج (من يَنسج)
cable | cable | سلك، كابل
insert | insert | يُدرج، يُدخل
melts | melt | يذوب
melt | melt | يذوب
socket | socket | مقبس كهرباء
charge | charge | يشحن
charged | charge | شحن
frozen | freeze | متجمد، معلّق (جهاز)
charge, charged, charging | charge | يشحن
frozen, froze, freeze | freeze | يتجمد، يعلّق (جهاز)
log | log in | يسجّل الدخول
restart | restart | يعيد التشغيل
tech | tech | تقنية (اختصار technology)
volume | volume | مستوى الصوت
canal | canal | قناة
canteen | canteen | مقصف
gaber | Gaber | جابر (اسم)
ismailia | Ismailia | الإسماعيلية (مدينة في مصر)
jana | Jana | جنى (اسم)
practical | practical | عملي
sharm | Sharm | شرم الشيخ (مدينة في مصر)
suez | Suez | السويس (مدينة في مصر)
sunrise | sunrise | شروق الشمس
trainee | trainee | متدرب
wael | Wael | وائل (اسم)
accountant | accountant | محاسب
assiut | Assiut | أسيوط (مدينة في مصر)
hossam | Hossam | حسام (اسم)
hurghada | Hurghada | الغردقة (مدينة في مصر)
management | management | إدارة
rasha | Rasha | رشا (اسم)
sami | Sami | سامي (اسم)
silly | silly | سخيف
technical | technical | تقني
volcano | volcano | بركان
weakness | weakness | نقطة ضعف، ضعف
calm | calm | هادئ
development | development | تطوّر، تنمية
economics | economics | علم الاقتصاد
importance | importance | أهمية
kindness | kindness | لطف
learners | learner | متعلم
patience | patience | صبر
pressure | pressure | ضغط
strengths | strength | نقطة قوة، قوة
weakness, weaknesses | weakness | نقطة ضعف، ضعف
agency | agency | وكالة
application | application | طلب (للوظيفة أو الدراسة)
attach | attach | يُرفق
attached | attached | مُرفَق
bookings | booking | حجز
confirm | confirm | يؤكد
cv | cv | سيرة ذاتية
palm | palm | نخلة؛ كف اليد
client | client | عميل
summary | summary | ملخص
intermediate | intermediate | متوسط (في المستوى)
robots | robot | روبوت
calmly | calmly | بهدوء
studio | studio | استوديو
clients | client | عميل
court | court | محكمة
legal | legal | قانوني
librarian | librarian | أمين مكتبة
minister | minister | وزير
picasso | picasso | بيكاسو (رسام إسباني مشهور)
stressful | stressful | مرهق، فيه ضغط
allergic | allergic | عنده حساسية من
antibiotics | antibiotic | مضاد حيوي
challenge | challenge | تحدٍّ
infection | infection | عدوى، التهاب
shallow | shallow | ضحل، غير عميق
vitamins | vitamin | فيتامين
bedtime | bedtime | موعد النوم
marathon | marathon | ماراثون (سباق جري طويل)
bleeding | bleed | ينزف
fainted | faint | يُغمى عليه
operator | operator | موظف الاتصالات (عامل الهاتف)
surgeon | surgeon | جرّاح
ward | ward | عنبر في المستشفى
dizzy | dizzy | يشعر بدوار
junk | junk | خردة (junk food: وجبات سريعة غير صحية)
snowman | snowman | رجل الثلج
sugary | sugary | فيه سكر كثير
symptoms | symptom | عَرَض (من أعراض المرض)
needles | needle | إبرة
needn't | needn't | لا يحتاج إلى، ليس ضروريًّا
operation | operation | عملية جراحية
bandage | bandage | رباط طبي، ضمادة
suitable | suitable | مناسب
swimmers | swimmer | سبّاح
enemy | enemy | عدو
mood | mood | مزاج
beating | beat | يدق (القلب)
breathing | breathe | يتنفس
prescription | prescription | وصفة طبية
ray | ray | شعاع (X-ray: أشعة سينية)
stomachache | stomachache | ألم في المعدة
surgery | surgery | عيادة الطبيب؛ عملية جراحية
thumb | thumb | إبهام
urgent | urgent | عاجل
wrist | wrist | رسغ
aziza | aziza | عزيزة (اسم امرأة)
sherif | sherif | شريف (اسم رجل)
decorations | decoration | زينة
mecca | mecca | مكة
oud | oud | العود (آلة موسيقية)
primary | primary | ابتدائي (primary school: المدرسة الابتدائية)
sushi | sushi | سوشي (طعام ياباني)
nubian | nubian | نوبي
proud | proud | فخور
theme | theme | موضوع (theme park: مدينة ملاهٍ)
uncomfortable | uncomfortable | غير مريح
seventieth | seventieth | السبعون (الترتيبي)
humour | humour | فكاهة، دعابة (a sense of humour = روح الدعابة)
jordanian | jordanian | أردني
generation generations | generation | جيل
heliopolis | heliopolis | مصر الجديدة (حي في القاهرة)
annoyed | annoyed | منزعج، متضايق
beat beats beaten | beat | يهزم، يغلب
percent | percent | في المئة
truth | truth | الحقيقة
cave caves | cave | كهف
jealous | jealous | غيور، يشعر بالغيرة
western | western | غربي
charger chargers | charger | شاحن
citadel | citadel | قلعة (حصن قديم في مدينة)
moroccan | moroccan | مغربي
organise organises organised organising | organise | ينظّم، يرتّب
spare | spare | زائد، فارغ، احتياطي (a spare room = غرفة فارغة للضيوف)
helmet helmets | helmet | خوذة
rush | rush | اندفاع، عجلة (rush hour = ساعة الذروة)
atlantic | atlantic | الأطلسي (the Atlantic Ocean = المحيط الأطلسي)
karnak | karnak | الكرنك (معبد كبير في الأقصر)
lakeside | lakeside | جانب البحيرة (وهنا اسم بلدة)
plus | plus | زائد، بالإضافة إلى
walker walkers | walker | ماشٍ، من يمشي مسافات طويلة
hostel hostels | hostel | نُزُل رخيص (غرف مشتركة غالبًا)
aisle aisles | aisle | ممر (بين المقاعد)
baggage | baggage | أمتعة (مثل luggage)
gentleman gentlemen | gentleman | رجل مهذب، سيد (ladies and gentlemen = سيداتي وسادتي)
reclaim | reclaim | يستعيد، يستلم (baggage reclaim = مكان استلام الحقائب)
rows | row | صفوف
security | security | أمن، أمان (security check = التفتيش الأمني)
cancel cancels cancelled cancelling | cancel | يلغي
firmly | firmly | بثبات، بقوة
handlebars | handlebars | مقود الدراجة
lifeguard lifeguards | lifeguard | منقذ (على الشاطئ)
pedal pedals | pedal | دوّاسة
runway runways | runway | مدرج الطائرات
sandcastle sandcastles | sandcastle | قلعة من الرمل
damage | damage | ضرر، أضرار
firefighter firefighters | firefighter | رجل إطفاء
forecast forecasts | forecast | توقّع، نشرة (الجو)
honest | honest | أمين، صادق
whispered | whisper | همس (ماضي whisper)
collar collars | collar | طوق (الكلب)؛ ياقة
happiness | happiness | سعادة، فرح
chilly | chilly | بارد قليلًا
minus | minus | ناقص، تحت الصفر
arrest arrests arresting arrested | arrest | يقبض على (الشرطة)
block blocks blocking blocked | block | يسدّ
crash crashes crashing crashed | crash | يصطدم؛ حادث تصادم
injure injures injuring injured | injure | يُصيب، يجرح
rob robs robbing robbed | rob | يسرق (شخصًا أو مكانًا)
slip slips slipping slipped | slip | ينزلق
thief thieves | thief | لص، سارق
gently | gently | برفق، بلطف
handwriting | handwriting | خطّ اليد
limit limits | limit | حدّ (أقصى)
messy | messy | غير مرتب، فوضوي
stir stirs stirring stirred | stir | يقلّب (بملعقة)
candle candles | candle | شمعة
earthquake earthquakes | earthquake | زلزال
doorbell doorbells | doorbell | جرس الباب
shine shines shining shone | shine | يلمع، يسطع
watermelon watermelons | watermelon | بطيخ، بطيخة
path paths | path | ممرّ، طريق صغير للمشي
shade | shade | ظلّ
stall stalls | stall | كشك، طاولة بيع في سوق أو مهرجان
border borders | border | حدود (بين بلدين)
dam dams | dam | سدّ
historic | historic | تاريخي، له أهمية في التاريخ
lighthouse lighthouses | lighthouse | منارة (برج ضوء للسفن)
mud | mud | طين
oasis oases | oasis | واحة
cottage cottages | cottage | بيت ريفي صغير
delta deltas | delta | دلتا (أرض عند مصب النهر)؛ the Delta = دلتا النيل
district districts | district | منطقة، حي؛ the Lake District = منطقة البحيرات في إنجلترا
wheat | wheat | قمح
aid | aid | مساعدة؛ first aid = الإسعافات الأولية
corridor corridors | corridor | ممر (داخل مبنى)
indoor | indoor | داخلي، مغطى (قبل اسم)
ladder ladders | ladder | سلّم متنقّل
mosque mosques | mosque | مسجد
phew | phew | (تعبير عن الارتياح) أخيرًا، الحمد لله
grill grills grilling | grill | يشوي (تحت نار من فوق أو على الشوّاية)؛ الشوّاية
tablespoon tablespoons | tablespoon | ملعقة كبيرة (للطبخ)
loaf loaves | loaf | رغيف (خبز كامل)
set sets | set | يضع، يضبط؛ ثابت (set menu = قائمة طعام بسعر ثابت)
careless | careless | مهمل، غير منتبه
colourful | colourful | ملوّن، فيه ألوان كثيرة
olive olives | olive | زيتون، زيتونة
useless | useless | بلا فائدة
ahead | ahead | إلى الأمام؛ و go ahead = تفضّل، افعل
dal | dal | دال (طبق هندي من العدس)
Indian | Indian | هندي
sparkling | sparkling | فوّار، فيه غاز (للماء)
spice spices | spice | توابل، بهارات
spicy | spicy | حارّ (فيه توابل)
waitress waitresses | waitress | نادلة
clove cloves | clove | فصّ (ثوم)
flour | flour | دقيق، طحين
fry fries fried frying | fry | يقلي
kg | kilo | كيلوجرام (اختصار)
lentil lentils | lentil | عدس
lettuce | lettuce | خسّ
lid lids | lid | غطاء (قِدر أو علبة)
millilitre millilitres ml | millilitre | مليلتر
mint | mint | نعناع
pint pints | pint | باينت (مقدار للسوائل، أكثر من نصف لتر قليلًا)
pot pots | pot | إبريق، قِدر
pour pours poured pouring | pour | يصبّ
smooth | smooth | ناعم، أملس (بلا قطع)
butcher butchers | butcher | جزّار، محل الجزارة
crisps | crisps | رقائق بطاطس في كيس (في البريطانية)
coupon coupons | coupon | قسيمة خصم
packet packets | packet | علبة صغيرة، عبوة
seller sellers | seller | بائع
buyer buyers | buyer | مشترٍ
shopper shoppers | shopper | متسوّق
regards | regards | تحيات (Kind regards: مع التحية، في آخر رسالة رسمية)
standard | standard | عادي، قياسي (standard delivery: التوصيل العادي)
stock | stock | المخزون، البضاعة الموجودة (in stock: متوفّر، out of stock: نفد)
kettle kettles | kettle | غلّاية، إبريق كهربائي لغلي الماء
refund refunds | refund | استرداد المال (I'd like a refund: أريد أن أسترد مالي)
label labels | label | بطاقة صغيرة على الشيء (عليها السعر أو المعلومات)
bargain bargains | bargain | صفقة رابحة، شيء رخيص مقابل قيمته
worth | worth | يستحق (It isn't worth the money: لا يستحق ثمنه)
checkout checkouts | checkout | مكان الدفع (في السوبرماركت والمواقع)
lent | lend | أقرض، أعار (ماضي lend)
altogether | altogether | في المجموع، إجمالًا
exchange exchanges exchanged exchanging | exchange | يبدّل، يصرف (العملة)؛ the exchange rate: سعر الصرف
nought noughts | nought | صفر (في البريطانية)
value | value | قيمة (good value: يستحق ثمنه)
wrapping | wrap | تغليف (gift wrapping: تغليف الهدايا)
frame frames | frame | إطار
pancake pancakes | pancake | فطيرة مقلية رقيقة (بان كيك)
woollen | woollen | صوفي، مصنوع من الصوف
mall malls | mall | مركز تجاري كبير (مول)
sew sews sewed sewing | sew | يخيط
tight tighter | tight | ضيّق (على الجسم)
smart smarter | smart | أنيق؛ ذكي
hood hoods | hood | غطاء الرأس في المعطف أو الكنزة
plain | plain | سادة، بلا رسوم ولا نقوش
silk | silk | حرير
stripe stripes | stripe | خط عريض (على قماش)
swap swaps swapped swapping | swap | يتبادل (شيئًا بشيء)
shook | shake | هزّ، نفض (ماضي shake)

mayor mayors | mayor | عمدة، رئيس البلدية
queue queues | queue | طابور (صف من الناس ينتظرون)
shock shocks | shock | صدمة
grandad grandads | grandad | الجدّ (كلمة يناديه بها أحفاده)
lonely | lonely | يشعر بالوحدة
secondary | secondary | ثانوي (a secondary school: مدرسة ثانوية)
rang | ring | رنّ (ماضي ring)
seek | seek | يبحث عن (hide-and-seek: لعبة الغمّيضة)
stick sticks | stick | عصا
housework | housework | أعمال البيت (التنظيف والغسل والترتيب)
mess messes | mess | فوضى (a mess: مكان في فوضى كبيرة)
flatmate flatmates | flatmate | زميل السكن (شخص يسكن معك في الشقة نفسها)
broad | broad | عريض (broad shoulders = كتفان عريضان)
untidy | untidy | غير مرتّب، فوضوي
chatty | chatty | كثير الكلام، يحب الحديث
confident | confident | واثق من نفسه
confusing | confuse | مُربِك، غير واضح (confused = مرتبك)
disappointed | disappoint | محبَط، خاب أمله
disappointing | disappoint | مخيّب للأمل
frightening | frighten | مخيف (frightened = خائف)
generous | generous | كريم، يحب العطاء
ID | - | الهوية (an ID card = بطاقة الهوية)
mask masks | mask | قناع
overweight | overweight | زائد الوزن (كلمة ألطف من fat)
pharmacist pharmacists | pharmacist | صيدلي، صيدلانية
relative relatives | relative | قريب (من العائلة)
strict | strict | صارم، شديد
weigh weighs weighed | weigh | يزن (How much do you weigh? = كم وزنك؟)
kick kicks kicked kicking | kick | يركل (بالقدم)
`;
const EN_FIX = new Map();
for (const l of EN_FIX_SRC.trim().split('\n')){
  const [forms, base, ar] = l.split(' | ').map(s => s.trim());
  for (const f of forms.split(/\s+/)) if (!EN_FIX.has(enLow(f))) EN_FIX.set(enLow(f), {base: base === '-' ? f : base, ar});
}
/* names in the course: people and places */
const EN_PEOPLE = new Set('Nour Karim Mona Omar Sara Layla Tarek Hassan Amira Ali Salma Youssef Dina Adam Tom Emma Jack Lucy Ben Kate Sam Anna Peter David Maria Paul Lisa Leo Mia Brown Green White Wilson Smith Taylor Clark Evans Hill King Baker Cooper Mansour Farouk Nabil Adel Said Fathy Ibrahim Saleh Sonny Bill Jill Gill Parker Barker Vicky Zahra Emre Bakers Ahmed Reid Hughes Farida Huda Laila Lily Lina Mahmoud Marco Silva Max Mina Nadia Nadim Rana Seif Tim Yasmin Ziad Rovers Price Bell Hany George Heba Lee Rose Josh Mariam Rex Simsim Samir Ella Amy Eva Farah Fatma Hala Maged Rosa Ruth Yara Hoda Ola Ruby Hardy Hardie Dan Grace Hana Kamal Hazem Salwa Rania Alexander Fleming Leonardo da Vinci Pompey Eiffel Nada Rocky Gustave Naguib Mahfouz Fawzy Badawi'.split(' '));
const EN_PLACES = new Set('Egypt Cairo Alexandria Luxor Aswan Giza Mansoura England Britain UK London York Oxford Cambridge Manchester Liverpool Leeds Bristol Brighton Bath Scotland Edinburgh Glasgow Wales Cardiff Ireland Dublin America USA US York Boston Chicago California Canada Toronto Australia Sydney Germany Berlin France Paris Spain Madrid Italy Rome Turkey Istanbul Ankara Greece Athens China Beijing Japan Tokyo India Brazil Morocco Sudan Syria Jordan Iraq Lebanon Africa Asia Europe Nile Thames Sinai Siwa Tanta Argentina Damietta Port Finland BS XX Fayoum Dubai Minya'.split(' '));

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
/* the courses before a course: their cards (js/tabs/<tab>/words-<earlier>.js, made by tools/lang/prev-words.js) give the tap meaning
   of a word the learner met there, after the course's own cards, and the link goes to the lesson in that course */
const EN_BEFORE = {ena2: ['ena1']};
function enCards(tab){
  const own = WORDS[tab] || [], prev = typeof EN_PREV === 'undefined' ? {} : EN_PREV;
  return own.concat(...(EN_BEFORE[tab] || []).map(t => WORDS[t] && WORDS[t].length ? WORDS[t].map(c => ({...c, tab: t})) : (prev[t] || []).map(([w, ar, lesson]) => ({w, ar, lesson, tab: t}))));
}
function enIndex(tab){
  const cards = enCards(tab);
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
