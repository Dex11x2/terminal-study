// The plan of the English A1 course (tab ena1), and where each item of syllabus/en-a1.json is taught.
// Read by tools/lang/syllabus.js (the measure) and by whoever writes a unit (its words are shared out here first, so none is lost).
//
// units: [title, level, lessons]; a lesson: [cmd, Arabic title, «ids of its word items, without word:»].
// Every word of the syllabus sits in exactly one lesson: the tool fails on a word left out or given twice.
// A word counts as taught only when that tab really has a ~~~words card for it.
// lines: every other item, «id | lesson | evidence». lesson: 3.2 = unit 3 lesson 2, u3 = the whole unit with its projects.
// evidence: a case-insensitive regex that must really be in that lesson. No evidence yet = planned, not covered.
// «skip» instead of a lesson = doesn't apply, and the evidence says why.
const units = [
  ['تعرّف نفسك (Introducing yourself)', 1, [
    ['Hello! How are you?', 'التحية والوداع، و «كيف حالك؟»', 'hello hi hey good morning afternoon evening night goodbye bye how fine great bad thank thanks later soon welcome yes no'],
    ['My name is Nour', 'اسمك ولقبك، و I am و you are', 'my your name i-pronoun you be meet nice first last{final} x-surname x-nickname x-mr x-mrs x-ms x-miss-title x-sir x-madam title'],
    ['How do you spell that?', 'الحروف، والتهجئة، والبريد الإلكتروني', 'spell spelling letter email address x-dot x-slash write at'],
    ['The sounds of English', 'الأصوات التي تُربك المتعلّم العربي', 'sound word listen say mouth same different long short'],
    ["I'm from Egypt", 'البلد والجنسية واللغة', 'from where in country city world x-nationality live language speak he she it we they north south east west capital'],
    ["I'm twenty-five years old", 'الأرقام من ٠ إلى ١٠٠، والعمر، ورقم الهاتف', 'x-zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred number old young age phone year'],
    ["Real talk: Are you new here?", 'محادثة حقيقية: تبدأ حديثًا وتنهيه', ''],
    ['Exam: introduce yourself', 'تدريب الامتحان: التعريف بالنفس والتهجئة والاستمارة', 'x-male x-female x-single-not-married married information complete form personal introduce fill'],
  ]],
  ['في الفصل (In the classroom)', 1, [
    ["What's this? It's a pen", 'الأشياء التي حولك، و a أم an', 'what a-an thing pen pencil book bag desk chair table door window dictionary key box paper object'],
    ['What colour is it?', 'الألوان، و this و that و these و those', 'this that the colour black white red blue green yellow brown grey orange pink purple dark big small new'],
    ['Open your book, please', 'تعليمات الفصل: افعل ولا تفعل', 'open close read look sit stand turn page exercise question answer classroom class lesson student teacher teach finish quiet do not please partner ready'],
    ["Sorry, I don't understand", 'عندما لا تفهم: أعِد، وأبطئ، وما المعنى', 'sorry understand know mean meaning again repeat help ask tell explain problem slow'],
    ['Is this your bag?', "لمن هذا؟ my و his و mine و Sara's", 'his her its our their or x-glasses umbrella card photo who'],
    ["Real talk: Ah, I see!", 'محادثة حقيقية: تُظهر أنك تتابع', ''],
    ['Exam: short messages and dictation', 'تدريب الامتحان: رسائل قصيرة وإملاء', 'sentence text correct wrong choose true false picture check mistake match{contest/correspond} note'],
  ]],
  ['العائلة والناس (Family and people)', 1, [
    ['This is my mother', "العائلة، و 's للملكية", 'family mother father mum dad x-mum-and-dad parent brother sister son daughter husband wife grandmother grandfather grandparent'],
    ["I've got two brothers", 'لديّ وليس لديّ: have got', 'have uncle aunt cousin child baby boy girl man woman teenager adult friend people x-pet dog cat both all'],
    ["He's tall with dark hair", 'شكل الناس', 'tall hair eye ear nose face tooth beautiful pretty x-slim x-fair blonde fat describe like{similar}'],
    ["She's very friendly", 'طباع الناس، و very و really و quite', 'friendly x-clever x-kind-friendly x-brave famous strong very really quite person girlfriend boyfriend neighbour kind{type} type important'],
    ["I'm tired and hungry", 'مشاعرك، و why و because', 'feel feeling happy sad tired hungry thirsty bored angry afraid excited hot cold x-worried x-glad why because and'],
    ["Real talk: Really? What's he like?", 'محادثة حقيقية: تُظهر اهتمامك', ''],
    ['Exam: people in pictures', 'تدريب الامتحان: أن تصف أشخاصًا في صورة', 'description detail situation positive negative'],
  ]],
  ['اليوم والوقت (My day)', 1, [
    ['What time is it?', 'الساعة', 'time oclock half quarter past minute hour second-2{unit of time} clock midnight early late before after'],
    ['I get up at seven', 'روتين اليوم، و present simple', 'x-get-up wake x-wake-up x-get-dressed shower wash breakfast lunch dinner go home work school bed sleep day every'],
    ['She starts work at nine', 'الـ s مع he و she', 'start leave arrive take make watch study until during office drive come'],
    ['Do you work on Fridays?', 'الأيام، والسؤال والنفي بـ do', 'monday tuesday wednesday thursday friday saturday sunday week weekend today on free busy when'],
    ['I always have tea in the morning', 'دائمًا وأحيانًا: always و sometimes', 'always usually often sometimes never once routine each x-usual x-unusual also only'],
    ['My birthday is in May', 'الشهور والتواريخ والفصول والأعياد', 'january february march april may june july august september october november december month birthday date second{next after the first} third fourth fifth spring summer autumn winter festival x-religion x-god x-congratulations special'],
    ["Real talk: What about you?", 'محادثة حقيقية: تعيد السؤال إلى صاحبه', ''],
    ['Exam: my day', 'تدريب الامتحان: تسمع المواعيد، وتكتب عن يومك', 'present period'],
  ]],
  ['الأكل والشرب (Food and drink)', 1, [
    ['I like chicken', 'ما تحبه وما لا تحبه', 'like-2{find sb/sth pleasant} love hate prefer favourite food meat chicken fish rice bread cheese egg fruit vegetable apple banana carrot tomato potato onion x-sausage'],
    ["There's some milk in the fridge", 'some و any، وما لا يُعدّ', 'there some any milk water butter cream sugar salt pepper x-oil x-fridge kitchen bottle juice'],
    ['How much rice do we need?', 'كم؟ much و many', 'much many lot need few enough buy list glass piece x-gram x-kilo x-litre chocolate ice-cream cup of'],
    ['Can I have a coffee, please?', 'تطلب في المقهى', 'can coffee tea cafe sandwich drink cake x-lemonade ice beer wine bar x-pub pizza order want'],
    ['Could we have the bill, please?', 'في المطعم، من الطاولة إلى الحساب', 'restaurant waiter menu bill could meal main dish soup eat delicious x-taste x-sweet x-sour x-knife x-fork x-spoon x-plate'],
    ['Would you like some cake?', 'تدعو وتقبل وترفض بأدب', 'would x-cheers x-guest x-supper x-sweets cook cooking salad give me him us them bring'],
    ["Real talk: Could I have a tea, please?", 'محادثة حقيقية: كيف تبدو مهذبًا', ''],
    ['Exam: at the café', 'تدريب الامتحان: تقرأ قائمة طعام، وتسمع طلبات، وتؤدّي role play', 'perfect'],
  ]],
  ['التسوّق والنقود (Shopping)', 1, [
    ['How much is it?', 'الأسعار والنقود، والأرقام الكبيرة', 'money price cost pay euro dollar pound cent x-penny thousand million cheap expensive x-cash x-credit-card x-change-money{money} x-note-money{money} x-receipt'],
    ['What are you wearing?', 'الملابس', 'clothes wear shirt t-shirt skirt trousers jeans jacket coat sweater hat shoe boot dress x-put-on x-take-off'],
    ['Can I try it on?', 'المقاس، و too و enough، و the red one', 'try too large shop pair another which style x-leather x-cloth x-sale as'],
    ['This one is cheaper', 'المقارنة بين شيئين', 'than better more compare difference model machine camera x-heavy x-plastic x-metal x-wood x-round light{from the sun/a lamp}'],
    ['The best shop in town', 'الأفضل والأرخص، والمتاجر', 'best most shopping supermarket market x-bakery x-store town popular customer x-self-service centre'],
    ['Buying online', 'الشراء عبر الإنترنت والإرجاع', 'online website internet product sell send return find add company x-broken'],
    ["Real talk: Let me think", 'محادثة حقيقية: كيف تكسب وقتًا للتفكير', ''],
    ['Exam: in the shop', 'تدريب الامتحان: لعب الأدوار في متجر، والإعلانات', ''],
  ]],
  ['البيت والمنطقة (Home)', 2, [
    ['My flat has got three rooms', 'غرف البيت', 'house flat apartment room bedroom bathroom toilet x-living-room x-garage garden floor upstairs downstairs up down wall building outside'],
    ['The keys are under the book', 'أين الشيء: in و on و under وأخواتها', 'under behind next-to between above below bath x-cooker x-switch x-bedclothes x-towel put place front'],
    ['Is the flat still free?', 'تبحث عن شقة', 'still x-rent own area modern for build move share'],
    ['The heating is broken', 'مشكلة في البيت، ومن يصلحها', 'x-heating x-repair happen use useful x-dry x-wet dirty clean x-lift x-drop x-loud'],
    ["I'm cooking dinner", 'ماذا تفعل الآن: present continuous', 'now moment wait talk play x-toy x-doll together keep laugh just lie'],
    ["There's a park near my house", 'المنطقة: القريب والبعيد، والريف والمدينة', 'park near far street village farm farmer tree flower x-grass river x-hill x-field x-lake mountain high local'],
    ["Real talk: Make yourself at home", 'محادثة حقيقية: لغة الضيف والمضيف', ''],
    ['Exam: find the differences', 'تدريب الامتحان: صورتان متشابهتان', 'similar part other point'],
  ]],
  ['المواصلات والسفر (Getting around)', 2, [
    ["Excuse me, where's the station?", 'تسأل عن الطريق', 'x-excuse-me station way left right x-straight-on x-traffic-lights map follow across through into opposite around over road out'],
    ['I go to work by bus', 'المواصلات، وكم المسافة', 'by bus train plane taxi car bike bicycle x-cycle walk boat x-ship ride driver traffic fast kilometre metre mile x-motorway'],
    ['A return ticket to York, please', 'التذاكر والمواعيد والرصيف', 'ticket x-return-ticket x-platform x-bus-stop x-seat next miss change travel to quick journey'],
    ['At the airport', 'المطار والحقائب والوثائق', 'airport flight fly passport x-luggage x-suitcase carry x-foreign x-driving-licence x-insurance visitor'],
    ["I'd like a single room", 'حجز فندق', 'hotel x-single-room x-double-room x-book-reserve{reserve} stay with without pool x-tent x-camp-site holiday vacation tourist sure full x-empty'],
    ["You mustn't park here", 'اللافتات والقواعد: must و have to', 'must have-to cannot stop rule dangerous x-push x-pull x-keep-left x-careful'],
    ["Real talk: So, left at the bank?", 'محادثة حقيقية: كيف تتأكد من المعلومة', ''],
    ['Exam: on the road', 'تدريب الامتحان: إعلانات المحطة واللافتات', 'statement'],
  ]],
  ['الصحة (Health)', 2, [
    ['My back hurts', 'الجسم والألم', 'body head x-back-part-of-the-body{part of the body} x-stomach x-chest arm leg foot hand x-finger x-hurt x-pain x-headache'],
    ["I'd like to see a doctor", 'تحجز موعدًا وتزور الطبيب', 'doctor x-dentist x-clinic nurse hospital x-ill x-unwell sick x-flu x-cold-illness{illness} x-blood health see'],
    ['Take one tablet twice a day', 'الصيدلية والدواء والنصيحة', 'x-tablet x-medicine x-chemist twice should advice'],
    ['Help! Call an ambulance!', 'الطوارئ: حادث وحريق وسرقة', 'x-ambulance police fire x-accident x-burn call fall die x-dead x-awake x-asleep x-steal x-police-officer x-police-station break cut'],
    ['You need more exercise', 'تحافظ على صحتك', 'healthy diet gym swim run climb x-soap x-smell relax x-deep'],
    ["Real talk: Oh dear, poor you!", 'محادثة حقيقية: كيف تواسي شخصًا مريضًا', ''],
    ["Exam: at the doctor's", 'تدريب الامتحان: مواعيد، وتعليمات الدواء، وتمثيل أدوار', 'interview'],
  ]],
  ['العمل والدراسة (Work and study)', 2, [
    ['What do you do?', 'المهن والوظائف', 'job worker actor actress artist singer dancer scientist writer business career hard common'],
    ['I have to write a report', 'يوم في العمل', 'report x-colleague meeting team project plan prepare decide discuss computer member skill'],
    ['My favourite subject is science', 'المدرسة والمواد والامتحانات', 'subject science history geography university college exam test homework easy difficult x-quiz x-well-done'],
    ['I can speak a little English', "ماذا تستطيع أن تفعل: can و can't", 'little learn practice practise improve sing dance guitar piano quickly well yourself'],
    ['Could I speak to Sara, please?', 'الهاتف', 'telephone message back possible hear conversation'],
    ['How do you learn new words?', 'كيف تتعلّم، ولغة الكتب', 'paragraph phrase dialogue example remember forget idea course include design chart article line section'],
    ["Real talk: Is this a good time?", 'محادثة حقيقية: مكالمة عمل كاملة', ''],
    ['Exam: work and study', 'تدريب الامتحان: تكتب رسالة، وتتكلم نصف دقيقة', 'topic'],
  ]],
  ['وقت الفراغ والأصدقاء (Free time)', 2, [
    ['What do you do in your free time?', 'الهوايات، و like + ing', 'hobby interest activity game x-chess x-collect x-stamp draw x-drawing paint reading writing reader dancing swimming photograph'],
    ["Let's go to the cinema", 'تقترح وتدعو وتتفق على موعد', 'cinema film movie let x-go-out tonight agree yeah ok oh event join'],
    ['Two tickets for the match', 'المباراة والمسرح والحفل', 'sport football ball tennis player win x-stadium club concert theatre begin beginning end final action'],
    ["What's on TV?", 'التلفاز والأخبار والإنترنت', 'television tv programme news newspaper magazine radio video show fact blog even'],
    ["I think it's boring", 'رأيك، و boring أم bored', 'think believe opinion interesting interested boring exciting fun funny terrible fantastic amazing wonderful music song band painting art star'],
    ['Is anybody home?', 'أحد وشيء: someone و nothing', 'someone somebody something anyone anything no-one nobody nothing everyone everybody everything else party guess'],
    ["Real talk: I'd love to, but...", 'محادثة حقيقية: كيف تقول «لا» وتبقى صديقًا', ''],
    ["Exam: let's meet", 'تدريب الامتحان: تدعو وتتفق، والمنشورات', 'group'],
  ]],
  ['الماضي (The past)', 2, [
    ['I was at home yesterday', 'كنتُ: was و were', 'yesterday here away off ago'],
    ['We watched a film', 'الماضي بـ ed، ونطقها', 'visit enjoy'],
    ['We went to the seaside', 'الأفعال الشاذة، والبطاقة البريدية', 'beach sea x-seaside trip museum island get'],
    ['Did you have a good weekend?', 'السؤال عمّا مضى', 'spend lose x-what-a-pity result'],
    ['Then we missed the last bus', 'تحكي قصة بالترتيب', 'then so but because-of however story about reason'],
    ['She was born in 1904', 'حياة شخص: سنوات وتواريخ', 'born century life become grow create success rich poor real culture ever'],
    ["Real talk: And then what happened?", 'محادثة حقيقية: كيف تستمع إلى قصة', ''],
    ['Exam: last weekend', 'تدريب الامتحان: تكتب عن شيء حدث', ''],
  ]],
  ['الخطط والعالم (Plans and the world)', 2, [
    ["What's the weather like?", 'الطقس', 'weather sun sunny rain snow x-rainy x-snowy x-wind x-windy x-fog x-foggy x-storm x-stormy x-icy x-flood warm cool air'],
    ['Elephants live in Africa', 'الحيوانات والطبيعة، والتعميم بلا the', 'animal bird horse cow sheep pig lion elephant snake mouse x-tiger x-insect plant natural space land'],
    ["I'm going to travel next summer", 'ماذا تنوي أن تفعل؟ going to', 'future hope tomorrow'],
    ["I'll help you", 'تعرض وتَعِد وتتوقع: will', 'will maybe probably x-never-mind'],
    ["If it rains, we'll stay at home", 'الشرط: if و when', 'if imagine'],
    ['At the post office', 'مكتب البريد والبنك ومحطة الوقود والورشة', 'x-post-office post x-parcel x-envelope bank{money} library x-petrol'],
    ['Dear Sara', 'الرسائل والبريد الإلكتروني', 'dear extra'],
    ["Real talk: So, what's the plan?", 'محادثة حقيقية: ثلاثة أشخاص وخطة واحدة', ''],
    ['Exam: plans and letters', 'تدريب الامتحان: تكتب رسالة، وتتحدث عن خططك', ''],
  ]],
  ['المراجعة والامتحانات (Exams)', 3, [
    ['Grammar at a glance', 'كل القواعد في صفحة', ''],
    ['British or American?', 'بريطانية أم أمريكية؟', ''],
    ['Mock exam 1: Pearson', 'امتحان تجريبي كامل على نمط Pearson', ''],
    ['Mock exam 2: LanguageCert', 'امتحان تجريبي كامل على نمط LanguageCert', ''],
    ['Mock exam 3: Trinity', 'امتحان تجريبي كامل على نمط Trinity GESE 2', ''],
  ]],
];

const lines = String.raw`
act:socialising-greeting | 1.1 | القاعدة ١: التحية حسب الوقت
act:socialising-responding-to-a-greeting | 1.1 | نردّ عليها بـ «صباح النور»
act:socialising-taking-leave | 1.1 | القاعدة ٤: الوداع
act:emotions-enquiring-about-emotional-states | 1.1 | القاعدة ٢: السؤال عن الحال
cefr:1247 | 1.1 | القاعدة ٣: الشكر
cefr:452 | 1.1 | خبر سيئ وخبر سعيد
notion:time-divisions-of-time | 1.1 | من الثانية عشرة ظهرًا حتى نحو السادسة مساءً
act:socialising-introducing-someone | 1.2 | وهي تعرّف شخصًا على آخر
act:socialising-reacting-to-being-introduced | 1.2 | Nice to meet you too
act:socialising-addressing-people | 1.2 | القاعدة ٥: كيف تنادي الناس
act:factual-information-seeking-identification | 1.2 | What's your name
cefr:451 | 1.2 | استمع: مع زميلة جديدة
cefr:1177 | 1.2 | القاعدة ١: be في الجملة المثبتة
grammar:verbs-present-be-am-is-are-questions-and-negatives | 1.2 | القاعدة ٣: السؤال بتبديل الكلمتين
grammar:verbs-present-contractions-im-hes-dont-ive | 1.2 | الفاصلة العليا ' \(الاختصار\)
theme:personal-identification-name | 1.2 | واسم العائلة \[\[surname\]\] أو
theme:personal-identification-sex-title-mr-mrs-ms | 1.2 | دون أن تذكر هل هي متزوجة أم لا
act:repairing-communication-asking-for-a-word-to-be-spelt-out | 1.3 | القاعدة ٤: عندما لا تسمع الحرف جيدًا
cefr:1221 | 1.3 | تتهجّى اسمك الأول واسم العائلة والبريد الإلكتروني والعنوان
cefr:1220 | 1.3 | ٣ أشياء حولك مكتوبة بالإنجليزية
grammar:linking-and-punctuation-capital-letters-and-full-stops | 1.3 | القاعدة ٣: الحروف الكبيرة والنقطة
group:alphabet-the-alphabet-spelling-names-at-dot-slash-in-emails | 1.3 | العائلات السبع
theme:language-and-school-spelling-and-the-alphabet | 1.3 | أسماء الحروف
theme:personal-identification-telephone-and-email | 1.3 | القاعدة ٢: كيف تقول بريدًا إلكترونيًا أو موقعًا
theme:personal-identification-address | 1.3 | العنوان يبدأ بالرقم ثم اسم الشارع
cefr:1193 | 1.4 | أن تقلّد الصوت بشكل صحيح إذا وجّهك أحد
cefr:1201 | 1.4 | لكل صوت ٣ أسئلة
cefr:1202 | 1.4 | انظر في المرآة
cefr:1210 | 1.4 | النغمة تغيّر المعنى
pron:1 | 1.4 | ## ١\. /p/ و /b/
pron:2 | 1.4 | ## ٢\. /v/ و /f/
pron:3 | 1.4 | ## ٣\. /θ/ و /ð/
pron:4 | 1.4 | ## ٤\. /ɪ/ و /iː/
pron:5 | 1.4 | ## ٥\. /e/ و /æ/
pron:6 | 1.4 | ## ٦\. الصوت الضعيف /ə/
pron:7 | 1.4 | ## ٧\. الحروف الصامتة
pron:8 | 1.4 | ## ٨\. حروف ساكنة متتالية
cefr:450 | 1.5 | استمع: في الاستراحة
cefr:576 | 4.6 | ## القاعدة ٤: الأسبوع القادم والجمعة الماضية
cefr:577 | 6.1 | one point five
grammar:pronouns-and-possessives-subject-pronouns | 1.5 | القاعدة ٣: من يفعل ماذا \(الضمائر\)
grammar:questions-and-word-order-word-order-in-statements | 1.5 | القاعدة ٤: ترتيب الجملة
group:countries-countries-nationalities-and-languages-egypt-egyptian-arabic | 1.5 | words الجنسيات
notion:space-origin | 1.5 | القاعدة ١: ٣ طرق لتقول من أين أنت
theme:personal-identification-nationality | 1.5 | القاعدة ٢: البلد والجنسية واللغة
theme:personal-identification-origin | 1.5 | Where are you from originally
theme:language-and-school-first-language | 1.5 | لغتك الأم: \[\[My first language is Arabic
cefr:578 | 6.2 | What colou?r
cefr:1103 | 4.1 | كل بلد يقولها بطريقة
group:numbers-cardinal-numbers-0-100-hundred-thousand-million | 1.6 | a thousand\]\] = ألف، و \[\[a million
notion:quantity-cardinal-and-ordinal-numbers | 1.6 | القاعدة ٥: الترتيب \(أول، ثانٍ، ثالث\)
notion:quality-age | 1.6 | القاعدة ٣: العمر
theme:personal-identification-age | 1.6 | How old are you
cefr:258 | 1.8 | تتكلم عن نفسك نصف دقيقة
cefr:599 | 1.8 | الأسئلة التي ستُسأل
cefr:661 | 1.8 | استمارة فندق مملوءة
cefr:621 | 1.8 | أن تملأ استمارة \(مثل استمارة الفندق\)
cefr:1149 | 1.8 | كلمات الاستمارة محفوظة
exam:languagecert-speaking-1 | 1.8 | LanguageCert Part 1. استمع إليه مرتين
exam:trinity-conversation | 14.5 | ## مرحلة واحدة: محادثة حتى ٦ دقائق
theme:personal-identification-marital-status | 1.8 | الحالة الاجتماعية
act:factual-information-identifying | 2.1 | ## القاعدة ١: تسأل عن شيء وتسمّيه
cefr:272 | 2.1 | ## اعرض شيئًا وتحدّث عنه
grammar:articles-and-determiners-a-an-and-the | 2.1 | ## القاعدة ٢: a أم an[\s\S]*## القاعدة ٤: a أم the
grammar:nouns-regular-plurals-and-their-spelling | 2.1 | حرف ساكن \+ \[\[y\]\]
notion:quantity-number-singular-and-plural | 2.1 | ## القاعدة ٣: أكثر من واحد
cefr:348 | 2.2 | ## تصف شيئًا بالكتابة
grammar:articles-and-determiners-demonstratives-this-that-these-those | 2.2 | القاعدة ١: this و that و these و those
grammar:adjectives-and-adverbs-adjectives-before-nouns-and-after-be | 2.2 | ## القاعدة ٣: أين تأتي الصفة
group:colours-colours | 2.2 | words الألوان
notion:quality-colour | 2.2 | القاعدة ٢: تسأل عن اللون
notion:dimensions-size | 2.2 | words الحجم والشكل
act:structuring-discourse-opening-a-conversation | 2.3 | ## تبدأ الكلام مع شخص
cefr:64 | 2.3 | ## نفّذ دون أن تترجم
cefr:421 | 2.3 | ## استمع: الممتحن يعطيك تعليمات
cefr:520 | 2.3 | ## العمل مع زميل
exam:trinity-instructions | 2.3 | ## أين الشيء: in و on و under و between و next to
grammar:modals-and-verb-patterns-imperatives-and-negative-imperatives | 2.3 | ## القاعدة ١: الأمر، الفعل وحده[\s\S]*## القاعدة ٢: النهي، Don't \+ الفعل
grammar:questions-and-word-order-word-order-in-instructions-and-questions | 2.3 | القاعدة ٣: الترتيب في الأمر وفي السؤال
act:attitudes-agreement-and-knowledge-saying-you-know-or-dont-know | 2.4 | ## ٧\. أعرف ولا أعرف، وتطلب مساعدة
act:repairing-communication-signalling-non-understanding | 2.4 | ## ١\. تقول إنك لا تفهم
act:repairing-communication-asking-for-overall-repetition | 2.4 | Can you say that again, please\?\]\]، \[\[Can you repeat that
act:repairing-communication-asking-for-partial-repetition | 2.4 | ## ٢\. أعِد الكل، أو جزءًا فقط
act:repairing-communication-asking-for-clarification | 2.4 | ## ٤\. ماذا يعني، وهل فهمت بشكل صحيح
act:repairing-communication-asking-for-confirmation-of-understanding | 2.4 | Sorry, you said
act:repairing-communication-asking-for-something-to-be-written-down | 2.4 | ## ٦\. اكتبها لي
act:repairing-communication-saying-you-dont-know-the-word | 2.4 | Sorry, I don't know the word\.
act:repairing-communication-appealing-for-assistance | 2.4 | ## ٥\. لا أعرف كيف أقولها بالإنجليزية
act:repairing-communication-asking-a-speaker-to-slow-down | 2.4 | ## ٣\. ببطء
act:getting-things-done-requesting-assistance | 2.4 | وتطلب مساعدة
cefr:747 | 2.4 | ونبرة وإشارة معًا
cefr:748 | 2.4 | ## قوالب جاهزة، دون قواعد
cefr:12 | 2.4 | ## استمع ببطء ومع وقفات
cefr:420 | 2.4 | الموظفة هنا متعاونة: تُبطئ، وتكرّر
cefr:449 | 2.4 | Ask your partner five questions\.
cefr:411 | 2.4 | الكلام معتمد على الإعادة والبطء والإصلاح
act:factual-information-asking-for-confirmation | 2.5 | القاعدة ٥: تتأكد
act:factual-information-correcting | 2.5 | اضغط بصوتك على الكلمة التي صحّحتها
exam:trinity-questions | 2.5 | ## تسأل الممتحن
grammar:pronouns-and-possessives-possessive-adjectives-my-your-his-her-its-our-their | 2.5 | القاعدة ١: my و your و his
grammar:pronouns-and-possessives-possessive-pronouns-mine-yours-his-hers-ours-theirs | 2.5 | القاعدة ٢: mine و yours
notion:relations-ownership-possession | 2.5 | ## القاعدة ٣: حقيبة سارة = Sara's bag
cefr:1222 | 2.7 | العلامات الأساسية: النقطة وعلامة الاستفهام
cefr:105 | 2.7 | \*\*جملة جملة\*\*\.
exam:pearson-written-2 | 2.7 | ## الإملاء: ماذا يُقال، وماذا تفعل
exam:languagecert-listening-1 | 2.7 | ## LanguageCert Listening 1
exam:languagecert-listening-2 | 2.7 | ## LanguageCert Listening 2
exam:languagecert-reading-1 | 2.7 | ## LanguageCert Reading 1
grammar:linking-and-punctuation-question-mark-comma-and-apostrophe | 2.7 | القاعدة: \? و , و '
cefr:322 | 3.1 | ## اكتب عن عائلتك في ٥ جمل
grammar:nouns-possessive-s-and-s | 3.1 | ## القاعدة ٢: الفاصلة العليا قبل الـ s أم بعدها؟
theme:personal-identification-family | 3.1 | words الزواج والأولاد
cefr:29 | 3.2 | ## حين يتكلم الناس عنك
grammar:verbs-present-have-got-has-got | 3.2 | ## القاعدة ١: لديّ = I've got
grammar:nouns-common-irregular-plurals-men-children-feet | 3.2 | ## القاعدة ٥: جمع دون s
grammar:articles-and-determiners-another-other-the-same-every-each-both-all | 3.2 | ## القاعدة ٦: الاثنان، والكل، وواحد آخر
act:factual-information-reporting-describing-and-narrating | 3.3 | ## القاعدة ١: is للشخص كله، و has got لجزء منه
notion:relations-contrast-like-comparative-than | 3.3 | ## القاعدة ٦: يشبه من؟ وأطول من من؟
notion:quality-sight | 3.3 | القاعدة ٧: look و see، و dark و light
pron:9 | 4.3 | القاعدة ٣: نطق الـ s
theme:personal-identification-character-and-appearance | 3.3 | ## القاعدة ٢: الصفة قبل الاسم، ولها ترتيب
act:moral-attitudes-expressing-approval | 3.4 | ## القاعدة ٦: حين يعجبك شيء من أحد
grammar:adjectives-and-adverbs-intensifiers-very-really-quite-too | 3.4 | ## القاعدة ٣: too ليست very
notion:quantity-degree-very-too-enough-quite | 3.4 | القاعدة ٢: سلّم القوة
notion:quality-importance | 3.4 | ## القاعدة ٥: مهم وغير مهم
act:emotions-expressing-emotional-states | 3.5 | ## القاعدة ١: الشعور مع be
act:emotions-giving-reassurance | 3.5 | There, there\]\] حرفيًا
act:moral-attitudes-apologizing | 3.5 | ## القاعدة ٥: sorry للاعتذار، و sorry للمواساة
cefr:1028 | 3.5 | ## القاعدة ٦: أن تلاحظ من أمامك وتطمئنه
grammar:linking-and-punctuation-and-but-or-so-because | 3.5 | ## القاعدة ٤: خمس كلمات للربط
notion:relations-cause-effect-and-reason | 3.5 | القاعدة ٣: why وبعدها because
cefr:346 | 3.7 | ## أشخاص متخيَّلون: حين يكون في الصورة شخص واحد
cefr:232 | 3.7 | ## الخطة: خمس خانات بالترتيب
exam:pearson-spoken-11 | 3.7 | ## استمع: دقيقتان أمام الصورة
exam:pearson-written-5 | 3.7 | ## Section 5: لأي صورة هذا النص؟
exam:pearson-written-9 | 3.7 | ## Section 9: الصورة نفسها مكتوبة
act:factual-information-asking-for-information | 4.1 | ## القاعدة ١: تسأل وتجيب
cefr:13 | 4.1 | What time is the train
group:time-oclock-half-past-quarter-past-and-to-minutes | 4.1 | quarter past seven
group:time-digital-time-nine-forty-five-am-and-pm | 4.1 | القاعدة ٤: am و pm
notion:time-points-of-time-clock | 4.1 | ## القاعدة ٣: الطريقة الثانية: past و to
notion:time-earliness-and-lateness | 4.1 | words مبكر ومتأخر
cefr:259 | 4.2 | يصف جوانب بسيطة من حياته اليومية
grammar:verbs-present-present-simple-statements-third-person-s | 4.2 | القاعدة ١: present simple
grammar:prepositions-prepositions-of-time-at-on-in-from-to-for-until | 4.2 | القاعدة ٤: at و on و in و from
notion:time-present-reference | 4.2 | ## القاعدة ٢: متى نستخدمه
notion:time-before-and-after | 4.2 | القاعدة ٦: ترتّب اليوم بـ before و after
theme:daily-life-at-home | 4.2 | words بقية اليوم
notion:time-duration | 4.3 | ## القاعدة ٤: البداية والنهاية والمدة
notion:time-starting-and-stopping | 4.3 | ## القاعدة ٤: البداية والنهاية والمدة
pron:10 | 12.2 | ## القاعدة ٣: نطق ed: ثلاثة أصوات
theme:daily-life-at-work | 4.3 | words في العمل
act:factual-information-answering-questions | 4.4 | الرد القصير بـ
cefr:573 | 4.4 | ## استمع: موظفة تطرح أسئلة
cefr:574 | 4.4 | ## استمع: أي يوم؟
cefr:575 | 4.4 | Where does your brother work
grammar:verbs-present-present-simple-questions-and-negatives-with-do-does | 4.4 | القاعدة ٢: النفي بـ don't و doesn't
grammar:questions-and-word-order-yes-no-questions-and-short-answers | 4.4 | القاعدة ١: السؤال بـ do و does
grammar:questions-and-word-order-question-words-what-where-who-when-how-why-which | 4.4 | القاعدة ٤: كلمات السؤال
group:dates-days-of-the-week | 4.4 | words أيام الأسبوع
grammar:adjectives-and-adverbs-adverbs-of-frequency-and-their-place | 4.5 | القاعدة ٢: مكانها
notion:time-frequency | 4.5 | القاعدة ١: السلّم
notion:time-repetition | 4.5 | ## القاعدة ٤: كم مرة؟ How often
notion:quality-normality-usual | 4.5 | القاعدة ٦: usual و usually
act:socialising-congratulating | 4.6 | ## القاعدة ٦: تهنئة شخص
cefr:314 | 4.6 | كلمة قصيرة في حفلة
grammar:adjectives-and-adverbs-cardinal-and-ordinal-numbers | 4.6 | الرقم العادي للعدد
group:dates-months | 4.6 | words الشهور
group:dates-dates-5-may-the-fifth-of-may-day-first-in-the-uk-month-first-in-the-us | 4.6 | بريطانيا وأمريكا عكس بعض
group:numbers-ordinal-numbers-1st-31st | 4.6 | القاعدة ١: الأرقام الترتيبية
group:time-seasons-and-parts-of-the-day | 4.6 | words الفصول
notion:time-indications-of-time-dates-days-months-years | 4.6 | القاعدة ٢: تكتب التاريخ وتقوله
theme:personal-identification-date-and-place-of-birth | 4.6 | ## القاعدة ٥: أين ومتى وُلدت \(قالب محفوظ\)
theme:personal-identification-religion | 4.6 | سؤال الديانة
theme:daily-life-seasonal-festivals | 4.6 | ## أعياد ستسمع عنها في بريطانيا
cefr:80 | 4.8 | رسالة من المدرسة
cefr:323 | 4.8 | نموذج كامل \(٣٠ كلمة\)
exam:pearson-written-3 | 4.8 | الجزء ١: تكمّل ملاحظات
exam:languagecert-writing-1 | 4.8 | الجزء ٣: ٤ جمل عن يومك
exam:languagecert-listening-4 | 4.8 | الجزء ٢: محادثة واستمارة
act:emotions-expressing-liking | 5.1 | القاعدة ٤: سلّم الحب
act:emotions-expressing-dislike | 5.1 | I don't like … very much
act:emotions-enquiring-about-likes | 5.1 | Do you like eggs\?
act:attitudes-wants-and-plans-expressing-preference | 5.1 | ## القاعدة ٥: أفضّل هذا على ذاك
cefr:480 | 5.1 | اسأل قبل الدعوة
grammar:articles-and-determiners-no-article-i-like-music | 5.1 | ## القاعدة ٢: الطعام عمومًا بلا the
theme:personal-identification-likes-and-dislikes | 5.1 | words تحب وتكره
theme:food-and-drink-types-of-food-and-drink | 5.1 | words الأكل الأساسي
grammar:questions-and-word-order-there-is-there-are | 5.2 | ## القاعدة ١: يوجد ولا يوجد
grammar:nouns-countable-and-uncountable-nouns | 5.2 | ## القاعدة ٢: ما يُعدّ وما لا يُعدّ
grammar:articles-and-determiners-some-any-a-lot-of | 5.2 | ## القاعدة ٥: a lot of = كثير
notion:existence-existence-non-existence-there-is-are | 5.2 | ## القاعدة ١: يوجد ولا يوجد
cefr:548 | 5.3 | القاعدة ٥: الأوزان مكتوبة
grammar:articles-and-determiners-much-many-a-few-enough | 5.3 | ## القاعدة ٣: كثير، وقليل، وكافٍ
grammar:questions-and-word-order-how-much-how-many-how-old-how-long-how-far | 5.3 | ## القاعدة ٢: عائلة How
notion:quantity-quantity-much-many-any-some-enough | 5.3 | ## القاعدة ٣: كثير، وقليل، وكافٍ
notion:quantity-containers-and-pieces-a-cup-of-a-piece-of | 5.3 | ## القاعدة ٤: تعدّ ما لا يُعدّ
notion:dimensions-weight | 5.3 | words الأوزان والمقاسات
notion:dimensions-volume | 5.3 | two litres of milk
act:attitudes-wants-and-plans-expressing-wants-and-desires | 5.4 | القاعدة ٤: want
act:attitudes-wants-and-plans-enquiring-about-wants | 5.4 | What would you like\?
cefr:547 | 5.4 | القاعدة ١: تطلب بأدب، ٣ طرق
cefr:30 | 5.4 | زبون ونادل، ببطء
grammar:modals-and-verb-patterns-can-could-requests-and-permission | 5.4 | ## القاعدة ٢: can \+ الفعل كما هو
grammar:modals-and-verb-patterns-would-like-id-like-noun-or-to-verb | 5.4 | القاعدة ٣: I'd like
act:emotions-expressing-satisfaction | 5.5 | It's delicious, thank you!
act:emotions-expressing-dissatisfaction | 5.5 | الشكوى بالإنجليزية تبدأ باعتذار
act:emotions-enquiring-about-satisfaction | 5.5 | Is everything OK\?
act:socialising-attracting-attention | 5.5 | ## القاعدة ٢: تنادي النادل
notion:quality-taste-and-smell | 5.5 | It tastes like chicken
notion:dimensions-temperature | 5.5 | ## القاعدة ٤: ساخن وبارد، وما طعمه؟
theme:food-and-drink-eating-and-drinking-out | 5.5 | ## القاعدة ٥: قائمة الطعام وترتيب الوجبة
act:getting-things-done-inviting | 5.6 | ## القاعدة ١: تعرض وتدعو
act:getting-things-done-accepting-an-offer-or-invitation | 5.6 | القاعدة ٢: تقبل
act:getting-things-done-declining-an-offer-or-invitation | 5.6 | ## القاعدة ٣: ترفض دون أن تُغضب أحدًا
act:getting-things-done-enquiring-whether-an-offer-is-accepted | 5.6 | Are you sure\?
act:socialising-proposing-a-toast | 5.6 | القاعدة ٧: شكرًا، ونخب
act:emotions-expressing-gratitude | 5.6 | Thank you very much!
grammar:pronouns-and-possessives-object-pronouns | 5.6 | ## القاعدة ٥: ضمائر المفعول
notion:relations-dative-and-benefactive-to-for | 5.6 | ## القاعدة ٦: تعطي شخصًا شيئًا
cefr:861 | 5.8 | ## الجزء ٤: تترجم قائمة طعام لمن معك
exam:pearson-spoken-12 | 5.8 | ## الجزء ١: الـ role play بالبطاقة \(Pearson Section 12\)
exam:languagecert-listening-3 | 5.8 | الجزء ٣: ٦ محادثات
exam:languagecert-speaking-2 | 5.8 | الجزء ٢: ترد مرة وتبدأ مرة
group:money-and-measures-pounds-and-pence-dollars-and-cents-euros | 6.1 | dollars and
group:numbers-fractions-half-quarter-decimals-one-point-five | 6.1 | one point five
notion:quality-value-price | 6.1 | [Ee]xpensive
notion:quantity-fractions-and-decimals | 6.1 | quarter
theme:shopping-prices-and-quality-of-goods | 6.1 | cheap
theme:shopping-money-and-paying | 6.1 | credit card
cefr:347 | 7.1 | ## القاعدة ٦: تصف غرفة في ٥ جمل
theme:shopping-clothes-fashion | 6.2 | What are you wearing
act:getting-things-done-requesting-others-to-do-something | 6.3 | (Can|Could) you (help|get|bring|find|show)
grammar:pronouns-and-possessives-one-instead-of-a-noun-the-red-one | 6.3 | the red one
notion:quality-acceptability-and-adequacy | 6.3 | big enough
grammar:adjectives-and-adverbs-as-as | 6.4 | as big as
notion:relations-equality-inequality-the-same-another-as-as | 6.4 | the same
notion:quality-material | 6.4 | made of wood
notion:quality-shape | 6.4 | [Rr]ound
cefr:142 | 6.5 | [Gg]round floor
grammar:adjectives-and-adverbs-comparatives-and-superlatives | 6.5 | [Tt]he cheapest
theme:shopping-shopping-facilities | 6.5 | self-service
cefr:708 | 6.6 | Add to basket
theme:free-time-entertainment-internet | 6.6 | website
cefr:546 | 6.8 | [Cc]an I (have|pay|try|return)
cefr:95 | 6.8 | إعلان
exam:languagecert-reading-3 | 6.8 | Reading Part 3
group:word-building-compound-nouns-bus-stop-bedroom | 7.1 | ## القاعدة ٥: كلمتان تصبحان كلمة واحدة \(compound nouns\)
notion:space-arrangement | 7.1 | الترتيب: first و then و last
theme:house-home-and-environment-accommodation-rooms | 7.1 | living room
cefr:65 | 7.2 | ## القاعدة ٧: شخص يصف لك مكان شيء
grammar:prepositions-prepositions-of-place-in-on-at-under-next-to-between-behind-near | 7.2 | القاعدة ٣: in و on و at
notion:space-relative-position | 7.2 | ## القاعدة ١: الكرة والعلبة
notion:existence-presence-absence | 7.2 | ## القاعدة ٥: السؤال والرد، وموجود أو غير موجود
theme:house-home-and-environment-furniture-bedclothes | 7.2 | words أثاث البيت
theme:house-home-and-environment-household-articles | 7.2 | في المطبخ والحمّام والسرير
grammar:modals-and-verb-patterns-to-verb-for-purpose | 7.3 | ## القاعدة ٢: لكي أفعل = to \+ فعل
notion:time-permanence-and-temporariness | 7.3 | ## القاعدة ٤: دائم أم مؤقت؟
notion:relations-purpose-to-verb | 7.3 | ## القاعدة ٣: to أم for؟
theme:house-home-and-environment-equipment-and-amenities | 7.3 | washing machine
act:moral-attitudes-expressing-regret | 7.4 | ## القاعدة ٥: sorry عندما تأسف لشيء \(ليس خطأك\)
notion:existence-occurrence-to-happen | 7.4 | القاعدة ٣: happen
notion:quality-wet-and-dry | 7.4 | القاعدة ٤: wet / dry
notion:quality-cleanness | 7.4 | clean / dirty
theme:house-home-and-environment-services-heating-light | 7.4 | heating
grammar:verbs-present-present-continuous | 7.5 | القاعدة ٢: التركيبة: am / is / are
grammar:verbs-present-present-simple-or-present-continuous | 7.5 | ## القاعدة ٦: I cook أم I'm cooking؟
notion:time-simultaneity | 7.5 | ## القاعدة ٨: شيئان في الوقت نفسه
notion:space-distance | 7.6 | ## القاعدة ٢: كم يبعد؟ \(distance\)
notion:space-location | 7.6 | ## القاعدة ٣: المكان خارج البيت: in و on و at \(location\)
theme:house-home-and-environment-environment-town-country | 7.6 | القاعدة ٥: تقارن المدينة والريف
cefr:223 | 7.8 | الجزء ٣: كلمة جديدة
exam:languagecert-speaking-3 | 7.8 | ## الجزء ٢: صورتان متشابهتان
exam:pearson-written-1 | 7.8 | الجزء ١: تسمع مرة واحدة وتختار الصورة
cefr:186 | 8.1 | ## القاعدة ٦: تقرأ إرشادات مكتوبة وتتبعها
grammar:prepositions-prepositions-of-movement-to-from-into-up-down-through-across | 8.1 | حروف الجر الخاصة بالحركة
notion:space-direction | 8.1 | ## القاعدة ٢: أربعة أفعال توصلك إلى أي مكان
notion:space-motion | 8.1 | ## القاعدة ٤: إلى أين تذهب؟ أم أين أنت؟
theme:travel-traffic-directions | 8.1 | ## القاعدة ١: تسأل عن مكان
grammar:prepositions-by-with-without-about-because-of | 8.2 | by و with و without و about و because of
group:money-and-measures-metre-kilometre-mile-gram-kilo-litre-degrees | 8.2 | ## القاعدة ٦: الميل والكيلومتر وبقية المقاييس
notion:dimensions-length | 8.2 | القاعدة ٥: How far و How long
notion:time-speed | 8.2 | kilometres an hour\]\]
notion:relations-manner-and-means-how-by-like-this | 8.2 | ## القاعدة ٤: How تسأل عن الطريقة
theme:travel-public-transport | 8.2 | مواصلات عامة ومواصلات خاصة
theme:travel-private-transport | 8.2 | Private transport\]\] خاصة
cefr:66 | 8.3 | ## القاعدة ٥: تلتقط المعلومة من الإعلان
cefr:771 | 8.3 | ## القاعدة ٧: تنقل الموعد إلى شخص معك
notion:time-delay | 8.3 | القاعدة ٤: التأخير
notion:time-future-reference | 8.3 | ## القاعدة ٣: المستقبل دون زمن جديد
theme:travel-luggage | 8.4 | ## القاعدة ٢: luggage لا تُعدّ
theme:travel-documents | 8.4 | ## القاعدة ٣: الوثائق
cefr:143 | 8.5 | ## القاعدة ٦: تقرأ ورقة الفندق
cefr:662 | 8.5 | ## القاعدة ٧: تترك رسالة: أين ذهبت ومتى تعود
notion:quality-full-and-empty | 8.5 | full و empty و free
notion:relations-inclusion-and-exclusion-with-without | 8.5 | ## القاعدة ٢: with و without: هل هو ضمن السعر أم لا؟
theme:travel-accommodation-hotel-camp-site | 8.5 | a camp site, camp sites
theme:travel-holidays | 8.5 | ## القاعدة ٥: الإجازات
act:attitudes-ability-certainty-obligation-permission-expressing-obligation | 8.6 | ## القاعدة ١: يجب: must و have to
act:attitudes-ability-certainty-obligation-permission-saying-one-is-not-obliged | 8.6 | ## القاعدة ٢: الفخ: mustn't ليست don't have to
act:attitudes-ability-certainty-obligation-permission-enquiring-about-obligation | 8.6 | ## القاعدة ٣: تسأل: هل يجب؟
act:attitudes-ability-certainty-obligation-permission-giving-permission | 8.6 | القاعدة ٥: توافق
act:attitudes-ability-certainty-obligation-permission-seeking-permission | 8.6 | القاعدة ٤: تستأذن
act:attitudes-ability-certainty-obligation-permission-saying-permission-is-not-given | 8.6 | ## القاعدة ٦: ترفض دون أن تكون فظًّا
act:getting-things-done-warning | 8.6 | ## القاعدة ٩: تحذّر أحدًا
cefr:141 | 8.6 | اللافتة تحذف \[\[the\]\]
cefr:833 | 8.6 | ## القاعدة ١٢: تقول لمن معك ماذا تقول اللافتة
cefr:758 | 8.6 | أشِر إلى اللافتة، وهزّ رأسك
cefr:144 | 8.6 | ## القاعدة ١١: ملصق مليء بالكلام، وأنت تحتاج إلى ٤ أشياء
grammar:modals-and-verb-patterns-have-to-dont-have-to | 8.6 | \[\[have to\]\] تتصرّف مثل أي فعل
grammar:modals-and-verb-patterns-must-and-should-to-understand-and-use-in-fixed-sentences | 8.6 | should: نصيحة محفوظة
notion:quality-open-and-closed | 8.6 | ### مفتوح أم مغلق؟
theme:travel-signs-and-notices | 8.6 | ## القاعدة ٨: لافتات ستراها كل يوم
cefr:787 | 8.8 | ## الجزء ٤: تكتب ما سمعته
cefr:49 | 8.8 | ## الجزء ٣: المرشدة في الجولة
exam:languagecert-reading-4 | 8.8 | ٨ جمل و ٨ نصوص \(LanguageCert Reading 4\)
exam:pearson-written-4 | 8.8 | ## الجزء ١: فراغ وثلاثة اختيارات \(Pearson Section 4\)
cefr:600 | 9.1 | Where does it hurt
cefr:389 | 9.1 | ## القاعدة ٦: لا تعرف الكلمة؟ أشِر
notion:quality-physical-condition | 9.1 | My … hurts
theme:health-and-body-care-parts-of-the-body | 9.1 | القاعدة ٤: foot
theme:health-and-body-care-ailments-accidents | 9.1 | ## القاعدة ٣: ache = ألم مستمر
act:emotions-expressing-hope | 9.2 | hope = أتمنى
theme:health-and-body-care-medical-services | 9.2 | ## القاعدة ٢: الموعد
act:getting-things-done-advising | 9.3 | should و shouldn't
theme:services-police-emergency | 9.4 | ٣ معلومات بالترتيب
theme:health-and-body-care-personal-well-being | 9.5 | ## القاعدة ١: need \+ اسم، و need to \+ فعل
theme:health-and-body-care-hygiene | 9.5 | النظافة الشخصية
cefr:522 | 9.7 | ## تطلب شيئًا وتعطي شيئًا
exam:pearson-written-7 | 9.7 | Section 7: الطريقة في ٤ خطوات
group:word-building-er-and-or-for-people-teacher-actor | 10.1 | ## القاعدة ٤: من الفعل إلى اسم المهنة
theme:personal-identification-occupation | 10.1 | القاعدة ١: What do you do
notion:quality-easy-and-difficult | 10.3 | القاعدة ٥: easy و difficult
notion:quality-correctness | 10.3 | ## القاعدة ٤: صحيح وخطأ
theme:personal-identification-education | 10.3 | school و university و class
theme:language-and-school-schooling-and-subjects | 10.3 | ## القاعدة ١: المواد دون the ودون a
act:attitudes-ability-certainty-obligation-permission-expressing-ability-and-inability | 10.4 | ## القاعدة ١: can = يعرف أو يستطيع
act:attitudes-ability-certainty-obligation-permission-enquiring-about-ability | 10.4 | Can your brother drive
grammar:modals-and-verb-patterns-can-cant-ability | 10.4 | ## القاعدة ١: can = يعرف أو يستطيع
grammar:adjectives-and-adverbs-adverbs-of-manner-place-and-time | 10.4 | القاعدة ٣: مكان الظرف
notion:quality-quality-good-well | 10.4 | ## القاعدة ٢: كيف؟ الصفة \+ ly
notion:quality-hearing | 10.4 | hear و listen
theme:language-and-school-foreign-language-ability | 10.4 | سلّم المستوى
act:structuring-discourse-telephone-opening | 10.5 | ## القاعدة ٢: This is، لا I am
act:structuring-discourse-telephone-asking-for-an-extension | 10.5 | القاعدة ٤: التحويلة
act:structuring-discourse-telephone-calling-back | 10.5 | ## القاعدة ٥: تترك رسالة وتطلب أن يعاودوا الاتصال
theme:services-telephone | 10.5 | القاعدة ١: خريطة المكالمة
act:structuring-discourse-hesitating-looking-for-words | 10.6 | القاعدة ٢: تكسب وقت
act:structuring-discourse-correcting-oneself | 10.6 | ## القاعدة ٣: تصحّح نفسك
cefr:224 | 10.6 | شبه كلمة أعرفها
cefr:1117 | 10.6 | في لغات كثيرة
cefr:1136 | 10.6 | استخدم كل لغاتك
cefr:850 | 10.6 | ## القاعدة ٥: القاموس بطريقة صحيحة
cefr:851 | 10.6 | عندما تنقل كلمة أو نصًا بيدك
cefr:870 | 10.6 | القاعدة ٦: تنقل وتترجم
cefr:1167 | 10.6 | تصف الكلمة التي نسيتها
notion:mental-expression-say-ask-write | 10.6 | say و ask و tell و write
cefr:955 | 10.8 | ## تقول فكرتك وتسأل عن أفكارهم
cefr:984 | 10.8 | أومئ برأسك، وابتسم
cefr:1332 | 10.8 | جمل قصيرة جدًا جاهزة
exam:pearson-written-6 | 10.8 | Section 6: أسئلة مفتوحة
exam:languagecert-speaking-4 | 10.8 | ## Speaking Part 4: نصف دقيقة
exam:languagecert-writing-2 | 10.8 | Writing Part 2: رسالة في ٣٠ كلمة
cefr:647 | 11.1 | تكتب عن هواياتك
grammar:modals-and-verb-patterns-like-love-hate-ing | 11.1 | القاعدة ١: like \+ ing
theme:free-time-entertainment-hobbies-and-interests | 11.1 | القاعدة ٥: تسأل عن الهواية
theme:free-time-entertainment-leisure | 11.1 | What do you do in your free time
theme:free-time-entertainment-play-and-games | 11.1 | ## القاعدة ٤: play أم go أم do؟
act:getting-things-done-suggesting-a-course-of-action | 11.2 | القاعدة ١: ٥ طرق تقترح
act:getting-things-done-agreeing-to-a-suggestion | 11.2 | القاعدة ٢: الرد
cefr:521 | 11.2 | اقرأ رسالة المجموعة ونفّذها
cefr:936 | 11.2 | ## القاعدة ٥: عندما تكونون مجموعة
grammar:modals-and-verb-patterns-lets-verb-why-not-verb | 11.2 | \[\[Why not\]\] \| الفعل وحده
grammar:verbs-past-and-future-present-continuous-for-arrangements | 11.2 | ## القاعدة ٣: المضارع المستمر لموعد متفق عليه
theme:relations-with-other-people-social-life | 11.2 | ## القاعدة ٤: تثبيت الموعد
cefr:171 | 11.3 | ## القاعدة ٥: تقرأ خبرًا عن شيء تحبه
theme:free-time-entertainment-sports | 11.3 | ## القاعدة ٣: لغة المباراة
theme:public-entertainment-cinema-theatre-shows-what-is-on-tickets-and-seats | 11.3 | القاعدة ٢: تحجز
cefr:170 | 11.4 | ## القاعدة ٦: تأخذ فكرة قبل أن تقرأ
theme:free-time-entertainment-entertainment-media | 11.4 | ## القاعدة ١: watch أم see أم look at؟
theme:free-time-entertainment-press | 11.4 | القاعدة ٣: the news مفرد
act:attitudes-agreement-and-knowledge-expressing-agreement | 11.5 | القاعدة ٢: توافق وتختلف
act:attitudes-agreement-and-knowledge-expressing-disagreement | 11.5 | مختلف بأدب
act:attitudes-agreement-and-knowledge-enquiring-about-agreement | 11.5 | تسأله هل يوافق
act:moral-attitudes-expressing-appreciation | 11.5 | القاعدة ٦: تمدح وتشكر
cefr:904 | 11.5 | ## القاعدة ٧: بماذا يجعلك عمل فني تشعر
group:word-building-ing-and-ed-adjectives-boring-bored | 11.5 | ## القاعدة ٣: boring أم bored؟
notion:mental-reflection-know-think-hope | 11.5 | I think.. و ..I know.. و ..I hope
theme:free-time-entertainment-music-books-art | 11.5 | words فن وموسيقى
act:moral-attitudes-expressing-indifference | 11.6 | ## القاعدة ٧: لا يهمني الاختيار
act:attitudes-agreement-and-knowledge-denying-something | 11.6 | ## القاعدة ٦: تنفي تهمة عنك
grammar:pronouns-and-possessives-indefinite-pronouns-some-any-no-every | 11.6 | القاعدة ١: ٤ قطع × ٤ نهايات
cefr:122 | 11.8 | اقرأ محادثة المجموعة
cefr:684 | 11.8 | أداة الترجمة مسموحة في الحياة
cefr:685 | 11.8 | ## ترد على المنشورات
cefr:649 | 11.8 | رسالة إلى صديقك
exam:languagecert-reading-2 | 11.8 | LanguageCert A1، ورقة القراءة، الجزء الثاني
grammar:verbs-past-and-future-past-simple-of-be-was-were | 12.1 | القاعدة ١: was و were
notion:time-past-reference | 12.1 | كلمات الوقت الماضي
grammar:verbs-past-and-future-past-simple-regular-ed | 12.2 | ## القاعدة ٢: كيف تكتب ed
pron:11 | 3.3 | النطق: الضغط \(word stress\)
cefr:121 | 12.3 | ## اقرأ بطاقة بريدية
cefr:648 | 12.3 | ## اكتب بطاقة بريدية
grammar:verbs-past-and-future-past-simple-common-irregular-verbs | 12.3 | القاعدة ٢: العائلات
act:emotions-expressing-disappointment | 12.4 | ## القاعدة ٥: عندما يكون الخبر سيئًا \(expressing disappointment\)
act:moral-attitudes-granting-forgiveness | 12.4 | القاعدة ٦: تسامح
grammar:verbs-past-and-future-past-simple-questions-and-negatives-with-did | 12.4 | القاعدة ١: النفي: didn't
act:structuring-discourse-enumerating | 12.5 | ## القاعدة ٢: تعداد الأشياء \(enumerating\)
act:structuring-discourse-summing-up | 12.5 | ## القاعدة ٧: تلخيص الكلام \(summing up\)
cefr:204 | 12.5 | حكاية بالصور
cefr:205 | 12.5 | الصور أدّت نصف العمل
cefr:1309 | 12.5 | يربط الكلمات بروابط بسيطة
grammar:linking-and-punctuation-first-then-next-after-that | 12.5 | القاعدة ١: الترتيب: first, then, next, after that
notion:time-sequence | 12.5 | القاعدة ١: الترتيب: first, then, next, after that
notion:relations-conjunction-and-disjunction-and-but-or | 12.5 | القاعدة ٣: and و but و or
grammar:verbs-past-and-future-past-continuous-to-recognise | 12.6 | ## ثلاثة أشكال تفهمها فقط
grammar:verbs-present-present-perfect-to-recognise-i-have-bought-this-for-you | 12.6 | ## ثلاثة أشكال تفهمها فقط
group:dates-years-and-how-to-say-them | 12.6 | ## القاعدة ١: كيف تُقال السنوات \(years\)
notion:time-continuity-for-since | 12.6 | ## القاعدة ٣: المدة: for و from … to و until
notion:time-stability-and-change | 12.6 | ## القاعدة ٤: ما تغيّر وما بقي \(stability and change\)
cefr:1150 | 12.8 | ## جملة ناقصة أفضل من خانة فارغة
cefr:1321 | 12.8 | ## معلومات أساسية عنك وعمّا تحتاجه
theme:house-home-and-environment-climate-and-weather | 13.1 | ## القاعدة ١: it بلا معنى
notion:relations-agency-and-objective-subject-and-object | 13.2 | ## القاعدة ٢: من فعل ومن وقع عليه الفعل
theme:house-home-and-environment-flora-and-fauna | 13.2 | words طبيعة
act:attitudes-wants-and-plans-expressing-intention | 13.3 | ## القاعدة ١: going to = أنوي
act:attitudes-wants-and-plans-enquiring-about-intention | 13.3 | القاعدة ٥: تسأل عن النيّة
grammar:verbs-past-and-future-going-to-for-plans | 13.3 | القطع الثلاث لا بد منها كلها
act:getting-things-done-offering-assistance | 13.4 | القاعدة ٦: تعرض مساعدة
act:attitudes-ability-certainty-obligation-permission-expressing-how-certain-you-are | 13.4 | ## القاعدة ٤: ما مدى تأكدك؟
act:attitudes-ability-certainty-obligation-permission-enquiring-how-certain-someone-is | 13.4 | وللسؤال عن التأكد
act:attitudes-agreement-and-knowledge-enquiring-whether-someone-knows | 13.4 | ## القاعدة ٥: تسأل هل يعرف أحد
grammar:verbs-past-and-future-will-for-intention-and-future | 13.4 | القاعدة ٢: ٣ استعمالات في A1
grammar:linking-and-punctuation-if-and-when-in-simple-sentences | 13.5 | ## القاعدة ٣: if أم when؟
notion:relations-condition-if | 13.5 | ## القاعدة ١: if \+ مضارع، ثم النتيجة
notion:relations-instrumental-with | 13.6 | ## القاعدة ١: with = بماذا؟
theme:services-post | 13.6 | ## القاعدة ٢: في مكتب البريد
theme:services-bank | 13.6 | القاعدة ٣: في البنك
theme:services-garage-breakdown | 13.6 | ## القاعدة ٥: عطل السيارة
theme:services-petrol-station | 13.6 | ## القاعدة ٤: محطة الوقود
act:structuring-discourse-letter-or-email-opening | 13.7 | ## القاعدة ١: الافتتاح والختام متلازمان
act:structuring-discourse-letter-or-email-closing | 13.7 | ## القاعدة ١: الافتتاح والختام متلازمان
act:structuring-discourse-closing-a-conversation | 13.7 | ## القاعدة ٤: تُنهي حديثًا أو مكالمة
pron:12 | 13.7 | القاعدة ٥: نغمة السؤال
theme:relations-with-other-people-correspondence | 13.7 | القاعدة ٣: الشكل على الورق
cefr:1012 | 13.9 | ## تنقل كلام شخص إلى آخر
cefr:1001 | 13.9 | ## تعرّف أشخاصًا من بلدين بعضهم ببعض
exam:pearson-written-8 | 13.9 | Section 7 نفسه .٧ فراغات في نص
group:word-building-british-and-american-words-flat-apartment-film-movie-holiday-vacation | 14.2 | كلمات الدورة في العمود الأول
group:word-building-un-unhappy-unusual | 14.2 | ## un-: عكس الصفة
exam:pearson-criteria | 14.3 | ## الدرجات: ٧٥ للمكتوب و ٢٥ للكلام
exam:languagecert-pass | 14.4 | ## الدرجات: ٧٥ من ١٥٠ نجاح
exam:trinity-phonology | 14.5 | ## النبرة والاختصارات
exam:trinity-grades | 14.5 | ## الدرجة حرف واحد
`;
module.exports = { tab: 'ena1', units, lines };
