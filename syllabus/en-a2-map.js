// The plan of the English A2 course (tab ena2), and where each item of syllabus/en-a2.json is taught.
// Same shape and rules as syllabus/en-a1-map.js (read its head): units: [title, level, lessons]; a lesson: [cmd, Arabic title,
// «ids of its word items, without word:»]; every word in exactly one lesson; lines: «id | lesson | evidence».
const units = [
  ['ناس وحكاياتها (People)', 1, [
    ['What is she like?', 'الشخصية: طبعه إيه، مش شكله إيه', 'character personality x-shy polite rude intelligent lazy creative independent x-pleasant serious typical'],
    ["He's got curly hair", 'الشكل، وترتيب الصفات', 'appearance attractive x-good-looking curly x-beard thin fat height weight x-pale skin neck shoulder'],
    ["I live here, but I'm staying there", 'المضارع البسيط والمستمر، والأفعال اللي مبتستمرش', 'seem appear belong own normally normal mostly x-all-the-time x-grow-up stay everyday background'],
    ["I'm bored! It's boring!", 'صفات ed و ing: المشاعر', 'surprised surprising scared scary x-frightened x-amazed pleased nervous x-upset x-mad x-feelings unhappy cry'],
    ['Whose is this?', 'الملكية: whose و mine و a friend of mine', 'whose mine yours his hers x-ours x-theirs x-grandchild x-grandson x-granddaughter x-granny twin divorced x-get-married couple relationship'],
    ["You're new here, aren't you?", "كلام التعارف، والسؤال بـ isn't it?", 'chat guy kid lady such wow dear welcome x-classmate x-each-other x-of-course ah'],
    ["Real talk: We've got a lot in common", 'محادثة حقيقية: نجد ما يجمعنا', ''],
    ['Exam: talk about yourself', 'تدريب الامتحان: عن نفسك', 'x-occupation x-first-name birth profile x-details x-id-card teenage adult identify x-housewife'],
  ]],
  ['البيت واليوم (Home and routine)', 1, [
    ['How often do you cook?', 'كل قد إيه: once a week و every two days', 'habit daily x-weekly x-monthly x-weekday x-lunchtime x-midday x-noon regular nearly almost x-alarm-clock per last-2'],
    ['Who does the washing-up?', 'شغل البيت، و make ولا do', 'washing wash x-washing-up x-wash-up x-washing-machine x-tidy-up tidy brush rubbish bin x-sink cupboard'],
    ['Our flat is upstairs', 'الأوض والعفش، ومكان كل حاجة', 'furniture x-accommodation x-armchair x-sofa x-bookcase x-bookshelf x-shelf x-curtain carpet x-ceiling x-dining-room x-sitting-room upstairs downstairs stair x-stairs hall'],
    ['Make yourself at home', 'myself و yourself، واستقبال الضيوف', 'myself himself herself itself ourselves themselves comfortable x-sit-down x-lie-down x-blanket x-pillow x-sheet-bed knock'],
    ['Turn it off, please', 'أفعال من كلمتين للأجهزة، ومكان it', 'x-turn-on x-turn-off electric electrical electricity gas lamp heat shut lock button light'],
    ["There's no hot water", 'حاجة بايظة في البيت: تشتكي وتطلب تصليح', 'fix x-bathtub x-drawer x-wardrobe owner matter mirror x-scissors x-comb x-toothbrush x-shampoo gate'],
    ["Real talk: It's just a bit loud", 'محادثة حقيقية: تقول المشكلة بلطف', ''],
    ['Exam: notes and messages', 'تدريب الامتحان: لافتات ورسايل قصيرة', 'x-write-down x-make-sure notice x-pick-up anybody sheet'],
  ]],
  ['حكايات زمان (Stories from the past)', 1, [
    ['What did you do at the weekend?', 'الماضي المنتظم، ونطق ed', 'past x-afterwards fortunately unfortunately sadly x-picnic rest rest-2 celebrate wait'],
    ['I caught the wrong bus', 'الماضي الشاذ: أشهر الأفعال', 'catch throw hide hit hold feed lost x-fall-over x-come-back x-get-back'],
    ['When I was a kid', 'there was و could و used to', 'used-to memory x-playground x-comic cartoon joke laughter little alone'],
    ['Who was she?', 'قصة حياة: أسئلة الماضي بـ Wh', 'death king queen president hero soldier army war peace fight kill prison lead leader'],
    ['First, we got lost', 'ترتيب الحكاية: first و then و finally', 'first firstly second secondly finally last x-first-of-all suddenly after before following x-till step'],
    ['He told me a secret', 'say ولا tell، وتحكي اللي اتقال', 'secret mention thought promise reporter report'],
    ['Real talk: Guess what happened!', 'محادثة حقيقية: تفتح الحكاية وتختمها', ''],
    ['Exam: tell a story', 'تدريب الامتحان: قصة على ٣ صور', 'ending scene fiction novel author'],
  ]],
  ['الشراء والملابس (Shopping and clothes)', 1, [
    ["I'm looking for a jumper", 'الهدوم، و one و ones', 'clothing x-blouse x-jumper x-hoodie x-cap x-glove x-scarf x-raincoat x-shorts x-tights belt pants sock x-shop-assistant x-look-for x-swimsuit'],
    ["It's too tight", 'المقاس: too و enough', 'x-try-on fit suit tie size square thick narrow wide fashion x-striped pattern uniform stupid'],
    ['This one is cheaper', 'المقارنة: er و more و better و worse', 'better worse less quality average ordinary lovely top bottom x-look-at variety separate'],
    ['What is it made of?', 'الخامات والهدايا، و give me ولا give it to me', 'material gold silver wooden x-wool soft stone jewellery x-bracelet x-necklace x-earring ring gift case x-golden x-sunglasses x-handbag x-perfume x-make-up light-2'],
    ["Is there a discount?", 'الفلوس والأسعار والنسب', 'x-discount x-half-price x-for-sale save earn borrow lend pay x-wallet x-purse per-cent rate amount count billion'],
    ["I'd like to return this", 'ترجيع حاجة وشكوى مهذبة', 'complain replace condition hole x-give-back x-bring-back refuse choice'],
    ['Add to basket', 'الشرا أونلاين: الطلب والتوصيل', 'available x-deliver x-pharmacy mail item option x-bookshop x-department-store review advertise advertisement advertising'],
    ['Real talk: Is there anything you can do?', 'محادثة حقيقية: حين يقول المحل «لا»', ''],
    ['Exam: shopping and prices', 'تدريب الامتحان: نصوص الشرا والأرقام', 'advantage figure quantity exact exactly'],
  ]],
  ['الأكل والطبخ (Food and cooking)', 1, [
    ["There isn't much left", 'الكميات: much و many و a few و a little', 'least bit can several none x-slice x-mug bowl jam x-all-sorts-of x-various all half contain'],
    ['Fruit, vegetables and more', 'أصناف الأكل، و the ولا من غيرها', 'bean beef lemon nut x-garlic x-mushroom x-pasta x-pear x-grape x-mango x-melon x-strawberry x-honey x-cereal x-steak x-omelette biscuit chip x-chips x-cookie x-candy fresh'],
    ['Mix it and bake it', 'الوصفة: الأوامر والترتيب', 'recipe x-ingredient boil x-boiled x-fried x-grilled x-roast x-bake x-mix oven sauce x-toast cover'],
    ['Are you ready to order?', 'المطعم: تطلب وتسأل وتختار', 'chef cook dessert x-main-course x-mineral-water x-curry x-burger serve recommend x-tasty reception'],
    ['The soup is cold', 'شكوى في المطعم، و would you mind', 'awful mind badly completely x-horrible x-bother'],
    ['The best food in town', 'الأحسن والأسوأ: est و most', 'best worst excellent brilliant x-awesome prize x-barbecue x-snack x-fast-food'],
    ["Real talk: It's up to you", 'محادثة حقيقية: تنصح ولا تضغط', ''],
    ['Exam: food and restaurants', 'تدريب الامتحان: إيميل فيه فراغات وملاحظات من تسجيل', 'instead instead-of including included either'],
  ]],
  ['المدينة والأماكن (Town and places)', 2, [
    ['Go along the river', 'وصف الطريق: along و across و past و towards', 'along towards straight corner cross bridge x-crossing x-roundabout onto forward direction direct'],
    ['Buildings and places', 'مباني ومحلات، وأسامي من كلمتين', 'castle church palace tower gallery x-shopping-centre x-city-centre x-car-park x-sports-centre x-swimming-pool x-bus-station x-opera x-exhibition architecture architect parking roof'],
    ["It's as big as Cairo", 'المقارنة بـ as … as، ووصف مدينة', 'as ancient low high huge enormous crowd crowded lifestyle population community among although'],
    ['Outside the main entrance', 'جوه وبره وفوق: مكان الحاجة بالظبط', 'inside outside x-entrance x-exit between middle side x-beside ground stage x-indoors x-outdoors nowhere everywhere somewhere anywhere close closed'],
    ['In the countryside', 'الريف والمنطقة: north of و on the coast', 'x-countryside coast region valley farm farming further distance x-out-of state'],
    ['What is your town like?', 'تقارن بلدين وتقول رأيك بأسباب', 'noise noisy tradition traditional national general especially major flat bright'],
    ['Real talk: Are you with me?', 'محادثة حقيقية: تتأكد أن صاحبك يتابعك', ''],
    ['Exam: maps and places', 'تدريب الامتحان: خرايط ونص طويل', 'particular site survey'],
  ]],
  ['حصل إيه؟ (What happened?)', 2, [
    ['I was sleeping', 'كان بيحصل: was و were + ing', 'sleep dream while dark moon star smile voice run'],
    ['When the lights went out', 'حاجة قطعت حاجة: when و while', 'shake disappear touch shout immediately electronic'],
    ['She spoke quietly', 'الحال: ly والشواذ، وإزاي عمل كده', 'quietly loudly slowly easily happily clearly carefully correctly differently speed rather manner behave behaviour good'],
    ['There was an accident', 'الحوادث والبوليس', 'injury thief attack gun crime criminal detective evidence vehicle lorry truck danger safe'],
    ['What was the weather doing?', 'الجو زمان، ونشرة الجو', 'x-cloudy cloud x-thunderstorm temperature degree rise blow climate extreme extremely reach likely'],
    ['Suddenly, everything stopped', 'تكتب حكاية فيها جو ومفاجأة', 'surprise fear strange missing search spider x-hurry react'],
    ['Real talk: Anyway, where was I?', 'محادثة حقيقية: تخرج عن الحكاية وتعود إليها', ''],
    ['Exam: what happened?', 'تدريب الامتحان: قصة وخبر', 'cause disaster destroy'],
  ]],
  ['السفر (Travel)', 2, [
    ['What are your plans?', 'going to والمستمر و will: أنهي إمتى؟', 'arrange arrangement abroad definitely decision consider pack depend final'],
    ['The train leaves at 9:15', 'مواعيد المواصلات بالمضارع البسيط', 'x-timetable schedule transport railway x-tram coach passenger x-delay x-get-on x-get-off x-port'],
    ['At the airport', 'المطار: الإعلانات والأسئلة', 'airline x-aeroplane fly flying land pilot check officer x-appointment document attention'],
    ["I'll carry that for you", "عروض ووعود وقرارات: I'll و shall I", 'shall offer x-backpack double ride raise'],
    ['A room with a view', 'الفندق والمخيم: حجز وشكوى', 'view x-guest-house x-campsite camp camping x-receptionist x-staff service'],
    ['Things to see', 'السياحة: ليه رايح؟ to + فعل', 'tour tourism x-tour-guide x-guidebook x-tourist-information-centre x-sightseeing guide traveller route ocean'],
    ['On the road', 'العربية والموتوسيكل واليفط', 'x-motorbike motorcycle x-scooter x-tyre engine wheel drive driving x-licence x-petrol-station underground van x-helicopter'],
    ['Real talk: Well, let me see', 'محادثة حقيقية: تفكّر بصوت عالٍ', ''],
    ['Exam: travel messages', 'تدريب الامتحان: إعلانات وإيميل سفر', 'suggest suggestion response respond'],
  ]],
  ['تجارب (Experiences)', 2, [
    ['Have you ever been to London?', 'المضارع التام: ever و never، و been ولا gone', 'experience adventure x-explore desert hike incredible chance have'],
    ["I've lost my keys!", 'حاجة حصلت ونتيجتها دلوقتي', 'already yet recent recently x-find-out realize recognize home'],
    ["I've just finished", 'just و already و yet', 'finish start progress whole'],
    ['How long have you lived here?', 'for و since', 'since continue develop exist later'],
    ["I've seen it. I saw it last night", 'التام ولا الماضي؟', 'actually movement sense'],
    ['Good news!', 'أخبار ومباركة ومواساة', 'wedding marry luck lucky succeed successful x-excuse x-shame x-pity wish hope fall present'],
    ['Real talk: Have you really?', 'محادثة حقيقية: تتفاعل مع خبر لا يُصدَّق', ''],
    ['Exam: experiences', 'تدريب الامتحان: كلام ومقابلة عن تجاربك', 'opportunity achieve award'],
  ]],
  ['الصحة (Health)', 2, [
    ['Where does it hurt?', 'الجسم والألم عند الدكتور', 'ankle knee bone brain heart patient illness disease virus medical weak act'],
    ['You should rest', 'النصيحة: should و why don’t you', 'avoid stress affect effect benefit tip'],
    ['You must wear a helmet', 'must و mustn’t و have to', 'necessary protect smoke smoking cigarette drug prevent'],
    ["You don't have to, but you can", 'don’t have to و needn’t و need to', 'need allow neither'],
    ["If you exercise, you'll feel better", 'الشرط الأول: if + مضارع، و will', 'energy x-get-fit x-work-out physical level increase reduce active jump'],
    ['An emergency', 'الطوارئ والتليفون: تبلّغ وتساعد', 'x-look-out x-look-after care alive'],
    ["Real talk: I've already tried that", 'محادثة حقيقية: تنصح من جرّب كل شيء', ''],
    ['Exam: health advice', 'تدريب الامتحان: نص نصايح وصورة', 'research researcher expert fail'],
  ]],
  ['الشغل والدراسة (Work and study)', 2, [
    ['What does a designer do?', 'الوظايف، ومين بيعمل إيه', 'designer engineer lawyer journalist secretary x-mechanic x-cleaner businessman x-photographer painter assistant professional director'],
    ['I decided to change jobs', 'فعل + to ولا فعل + ing', 'manage manager boss employ employee employer expect apply salary training train deal'],
    ["I'm good at maths", 'صفة وفعل + حرف جر، والمواد', 'mathematics maths physics chemistry biology education knowledge x-studies x-diploma x-beginner x-advanced professor term lecture essay'],
    ["I've got to finish this", 'الالتزامات في الشغل: have got to', 'x-working-hours working conference department attend x-calendar diary organize free'],
    ['Dear Sir or Madam', 'إيميل رسمي وتقديم على شغل', 'formal informal request reply introduction x-fill-in position receive'],
    ['The job interview', 'المقابلة: عن نفسك وخبرتك', 'ability able x-break-down role solve solution trouble helpful support'],
    ['Back to school', 'الدراسة وأدواتها، والفصل', 'x-notebook x-textbook x-ruler x-rubber x-pupil x-headteacher teaching learning experiment unit instruction instructor explanation error mark task copy lab board circle'],
    ['Real talk: Let me give you an example', 'محادثة حقيقية: جواب ومثال ونتيجة', ''],
    ['Exam: work and study', 'تدريب الامتحان: كلام دقيقة وإيميل رسمي', 'organization individual'],
  ]],
  ['التكنولوجيا والإعلام (Technology and media)', 2, [
    ['My phone has died', 'الموبايل والكمبيوتر: مشكلة وحل', 'smartphone mobile laptop screen x-battery x-keyboard printer print device x-file x-folder x-click x-password x-upload download app'],
    ['If you press this, it starts', 'الشرط الصفري، وتعليمات جهاز', 'connect connected control system digital tool equipment method simple use pocket'],
    ['It is made in China', 'المبني للمجهول في المضارع', 'produce industry factory process provide invent invention discover discovery structure'],
    ['We might live on the moon', 'may و might و will: تتوقع المستقبل', 'future predict possibility x-possibly perhaps impossible technology planet earth power human might number'],
    ['Share and follow', 'السوشيال ميديا والإنترنت', 'x-social-media social x-wifi x-web-page web link network user comment x-contact x-text-message x-selfie image media greet'],
    ['In the news', 'الأخبار: that وراي عرفت وفاكر', 'publish record source international government celebrity x-take-part audio according-to photograph'],
    ['Real talk: What do you call this thing?', 'محادثة حقيقية: تبحثان عن الكلمة معًا', ''],
    ['Exam: technology', 'تدريب الامتحان: نص معلومات فيه فراغات', 'data code x-software feature specific'],
  ]],
  ['الوقت الفاضي والفن (Free time and culture)', 2, [
    ['Swimming is fun', 'الفعل بـ ing فاعل ومفعول، والرياضات', 'sailing sail skiing ski x-climbing x-diving x-riding x-skating x-skateboard x-surfing fishing fish running singing fun golf'],
    ['The team that won', 'who و which و that، والماتشات', 'athlete runner goal fair score competition compete winner race baseball basketball hockey soccer x-badminton x-table-tennis x-volleyball x-cricket x-rugby x-racket trainer against third track'],
    ["I'd rather stay in", 'التفضيل: prefer و would rather', 'crazy fan x-board-game x-puzzle x-video-game x-circus ideal'],
    ['So do I!', 'توافق وتختلف: so do I و neither do I', 'argue argument disagree discussion certain certainly sure suppose anyway x-as-well'],
    ['What is it about?', 'أفلام وكتب وموسيقى: رأيك وليه', 'film comedy drama jazz pop rock-2 classical instrument x-drum x-violin musical musician audience x-performance perform poster series original program'],
    ['Shall we meet at seven?', 'عزومة واقتراح وميعاد', 'invite invitation please accept'],
    ['Somebody is at the door', 'somebody و anything و nobody', 'any any-more x-anymore'],
    ["Real talk: I'm not so sure about that", 'محادثة حقيقية: تختلفان وتبقيان صديقين', ''],
    ['Exam: free time', 'تدريب الامتحان: نقاش على صور', 'x-photography x-headphones recording talk look'],
  ]],
  ['الطبيعة والعالم (Nature and the world)', 3, [
    ['The longest river in the world', 'الجغرافيا والأرقام الكبيرة', 'continent x-rainforest forest rock nature sky wild x-wildlife'],
    ['Wild animals', 'الحيوانات، وجملة فيها that و where', 'monkey bear frog x-creature x-dolphin x-whale x-shark x-bee x-butterfly x-duck x-donkey x-goat x-camel x-rabbit x-zoo x-extinct'],
    ['It was built in 1869', 'المبني للمجهول في الماضي: مين عمل إيه', 'based column symbol united pass wave'],
    ["Let's save energy", 'البيئة: اقتراحات ونتايج', 'environment pollution recycle plant pick charity society alternative purpose'],
    ['We say it differently', 'لغات وعادات: تشرح كلمة متعرفهاش', 'communicate express expression understanding pronounce speaker speech sort shape listener'],
    ['Real talk: That reminds me', 'محادثة حقيقية: تنتقل من موضوع إلى موضوع', ''],
    ['Exam: the world', 'تدريب الامتحان: نص عن مكان وعرض قصير', 'thinking involve'],
  ]],
  ['الخدمات والقواعد (Services and rules)', 3, [
    ['May I sit here?', 'الإذن: may و do you mind if', 'may permission question all-right enter'],
    ["You mustn't park here", 'القواعد واليفط: ممنوع ومسموح', 'sign public except law remove season'],
    ['Can I leave a message?', 'التليفون: تسيب رسالة وتاخد رسالة', 'ring-2'],
    ['At the bank and the post office', 'البنك والبوستة: فورم وحساب', 'clear credit x-cheque'],
    ["My bag was stolen", 'البوليس والجراج: توصف وتبلّغ', 'possession'],
    ["I wonder if you can help", 'تطلب خدمة وتعرض وتواسي', 'worry'],
    ['It says you need a ticket', 'توصّل لغيرك اللي مكتوب أو اتقال', 'refer'],
    ['Real talk: Is there anything else?', 'محادثة حقيقية: تنهي المكالمة كما ينبغي', ''],
    ['Exam: services', 'تدريب الامتحان: رول بلاي ومواقف', ''],
  ]],
  ['المراجعة والامتحانات (Exams)', 3, [
    ['All the tenses on one page', 'الأزمنة كلها في صفحة: أنهي إمتى', ''],
    ['The rest of the grammar', 'باقي القواعد في صفحة، والغلطات الأشهر', ''],
    ['Cambridge A2 Key: Reading and Writing', 'امتحان كامل محلول: القراية والكتابة', 'gap context'],
    ['Cambridge A2 Key: Listening and Speaking', 'امتحان كامل محلول: السمع والكلام', 'focus strategy'],
    ['Pearson Level 1: full test', 'امتحان Pearson Level 1 كامل محلول', 'target'],
    ['LanguageCert Access: full test', 'امتحان LanguageCert A2 كامل محلول', 'factor'],
    ['Trinity Grade 4: your topic', 'Trinity: تجهّز موضوعك وتتكلم فيه', ''],
  ]],
];
const lines = String.raw`
act:describing-and-narrating-describing-people-looks-and-character | 1.1 | What does she look like
theme:personal-identification-character-and-feelings | 1.1 | القاعدة ٣: الصفة ودليلها
cefr:169 | 1.1 | Looking for a flatmate
notion:dimensions-size-and-length-foot-inch-mile-kilometre | 1.2 | five foot nine
theme:personal-identification-personal-appearance | 1.2 | wear و have got و with
grammar:adjectives-and-adverbs-order-of-adjectives | 1.2 | ترتيب الصفات، كاملًا
group:measures-height-weight-length-distance-speed-temperature | 1.2 | القاعدة ٣: المقاييس
cefr:255 | 1.2 | a small old wooden box
grammar:present-present-simple-habits-facts-systems-and-processes | 1.3 | البسيط للحقائق والأنظمة والخطوات
grammar:present-verbs-not-used-in-the-continuous-form-know-like-want | 1.3 | أفعال الحالة: أفعال جديدة
grammar:present-present-continuous-now-and-for-a-limited-time | 1.3 | I'm staying with my sister this month
grammar:present-present-simple-or-present-continuous | 1.3 | ثابت أم مؤقت
act:emotions-expressing-pleasure-and-displeasure | 1.4 | تعبّر عن الرضا
act:emotions-expressing-worry-and-fear | 1.4 | I'm worried
act:emotions-asking-about-and-describing-feelings | 1.4 | تسأل عن المشاعر وتعبّر عنها
theme:personal-identification-likes-and-dislikes | 1.4 | تقول ما تحب وما تكره
grammar:adjectives-and-adverbs-ed-and-ing-adjectives-bored-boring | 1.4 | ed الشعور، و ing سببه
grammar:adjectives-and-adverbs-very-really-quite-rather-almost | 1.4 | إلى أي درجة
cefr:441 | 1.4 | I'm really pleased with it
cefr:447 | 1.4 | I'm not happy about it
notion:relations-possession-mine-whose-of-mine | 1.5 | القاعدة ١: my أم mine
theme:personal-identification-marital-status-and-family | 1.5 | القاعدة ٥: الحالة الاجتماعية
grammar:nouns-and-articles-possessive-s-and-s-a-friend-of-mine | 1.5 | 's في حالات جديدة
grammar:pronouns-object-pronouns | 1.5 | me, you, him, her, us, them
grammar:pronouns-possessive-pronouns-and-whose | 1.5 | ثلاثة أشكال للضمير
act:factual-information-asking-for-confirmation-with-a-question-tag-its-cold-isnt-it | 1.6 | It's cold, isn't it
act:moral-attitudes-paying-compliments | 1.6 | المجاملة: so و such و What a
act:socialising-greeting-people-you-know-and-people-you-dont | 1.6 | القاعدة ٣: التحية والتعريف
act:socialising-introducing-people-and-reacting-how-do-you-do-pleased-to-meet-you | 1.6 | How do you do
act:socialising-taking-leave-ill-see-you-its-been-nice-talking-to-you | 1.6 | It's been nice talking
act:socialising-small-talk-about-the-weather-work-and-the-weekend | 1.6 | Did you have a nice weekend
act:structuring-discourse-opening-a-conversation | 1.6 | تبدأ وتواصل وتنهي
act:structuring-discourse-closing-a-conversation-well-its-been-nice-talking-with-you | 1.6 | It's been nice talking
theme:relations-with-other-people-social-life-friends | 1.6 | each other
grammar:sentences-and-clauses-question-tags | 1.6 | القاعدة ١: ذيل السؤال
grammar:sentences-and-clauses-short-questions-and-short-answers | 1.6 | جواب قصير وسؤال قصير
pron:8 | 1.6 | النطق والتنغيم
cefr:117 | 1.6 | From: Amy
cefr:417 | 1.6 | استمع: عند آلة القهوة
cefr:438 | 1.6 | How do you do
cefr:440 | 1.6 | استمع: في حفل زفاف
cefr:443 | 1.6 | Reply with a short question
cefr:444 | 1.6 | Pleased to meet you
cefr:718 | 1.6 | تبدأ وتواصل وتنهي
cefr:719 | 1.6 | تبدأ وتواصل وتنهي
cefr:1245 | 1.6 | How do you do
cefr:1270 | 1.6 | تبدأ وتواصل وتنهي
cefr:1271 | 1.6 | تبدأ وتواصل وتنهي
theme:personal-identification-personal-data-name-age-address-date-and-place-of-birth | 1.8 | البيانات الشخصية: الميلاد والعمر والعنوان
theme:personal-identification-nationality-and-origin | 1.8 | الجنسية والأصل
cefr:231 | 1.8 | نصف دقيقة متّصلة
cefr:571 | 1.8 | تسأل أنت أيضًا
cefr:643 | 1.8 | رسالة تعرّف فيها بنفسك
cefr:1147 | 1.8 | جمل محفوظة
act:describing-and-narrating-describing-habits-and-routines | 2.1 | استمع: أسئلة عن يومك
notion:time-points-and-divisions-of-time-midnight-century-half-an-hour | 2.1 | القاعدة ٦: أجزاء الوقت والمدة
notion:time-frequency-daily-weekly-twice-a-month | 2.1 | daily و weekly و monthly
theme:daily-life-at-home | 2.1 | My week at home
grammar:adjectives-and-adverbs-adverbs-of-frequency-and-their-place | 2.1 | القاعدة ١: كلمات التكرار الجديدة
grammar:adjectives-and-adverbs-adverbial-phrases-of-time-place-and-frequency-and-word-order | 2.1 | القاعدة ٤: ترتيب آخر الجملة
grammar:prepositions-prepositions-of-time | 2.1 | القاعدة ٥: حروف الجر مع الوقت
group:dates-and-time-frequency-once-twice-three-times-a-week-daily-weekly-monthly | 2.1 | القاعدة ٣: every two days و once a fortnight
cefr:563 | 2.1 | القاعدة ٧: تسأل عن العادات وتجيب
notion:quality-cleanness | 2.2 | القاعدة ٢: النظافة والترتيب
group:collocations-make-do-have-take-and-get-which-verb-with-which-noun | 2.2 | القاعدة ٣: do مع أعمال البيت
theme:house-home-and-environment-accommodation-rooms | 2.3 | القاعدة ٢: أسماء الغرف
theme:house-home-and-environment-furniture-bedclothes | 2.3 | القاعدة ١: furniture و accommodation لا تُعدّان
act:getting-things-done-offering-help-shall-i-can-i-ill | 2.4 | القاعدة ٥: تعرض المساعدة
grammar:pronouns-reflexive-pronouns-myself-yourself | 2.4 | القاعدة ١: شكل الضمير المنعكس
cefr:445 | 2.4 | استمع: غرفة الضيف
cefr:1099 | 2.4 | القاعدة ٦: ضيف في بيت إنجليزي
theme:house-home-and-environment-services-electricity-gas-heating-water | 2.5 | وخدمات البيت
grammar:verb-patterns-common-phrasal-verbs | 2.5 | القاعدة ٢: ثلاثة أنواع
pron:3 | 2.5 | النطق: ربط الكلمات
theme:house-home-and-environment-amenities | 2.6 | استمع: مكالمة لمالك الشقة
theme:health-and-body-care-hygiene | 2.6 | القاعدة ٥: النظافة الشخصية
theme:shopping-household-articles | 2.6 | القاعدة ٤: المقصّ جمع
cefr:477 | 2.6 | القاعدة ٨: تتناقش مع من يسكن معك
cefr:620 | 2.8 | القاعدة ٢: خمس وظائف للملاحظة
cefr:659 | 2.8 | الكتابة: ملاحظة من ٢٥ كلمة
cefr:849 | 2.8 | انسخ البيانات دون خطأ
notion:time-past-reference-last-year-two-days-ago | 3.1 | عبارات الماضي: the day before yesterday
grammar:past-past-simple-regular-and-common-irregular-verbs | 3.1 | كتابة ed: الشروط كاملة
pron:1 | 3.1 | نطق ed في الكلام السريع
cefr:250 | 3.1 | قل بصوت عالٍ أربع جمل عن عطلة نهاية الأسبوع
cefr:340 | 3.1 | اكتب: صفحة يوميات
cefr:344 | 3.1 | Write a diary page
cefr:564 | 3.1 | تسأل عن عطلة نهاية الأسبوع وتجيب
act:describing-and-narrating-describing-states-in-the-past | 3.3 | تصف الحال في الماضي
act:attitudes-ability-certainty-obligation-permission-expressing-ability-in-the-past-could-couldnt | 3.3 | ما كنت تستطيعه
notion:existence-existence-in-the-past-there-was-there-were | 3.3 | there was و there were: النفي والسؤال
grammar:past-there-was-there-were | 3.3 | Complete with there was, there wasn
grammar:past-used-to-to-recognise | 3.3 | used to: كان يفعل، ولم يعد
grammar:modals-could-and-couldnt-ability-in-the-past | 3.3 | could و couldn
notion:quality-normality-and-strangeness-usual-strange | 3.4 | usual و unusual و strange: العادي والغريب
grammar:past-past-simple-questions-and-negatives-wh-questions-in-the-past | 3.4 | أسئلة الماضي بـ Wh: كل الأدوات
grammar:sentences-and-clauses-questions-what-time-how-often-why-which-whose-what-noun | 3.4 | Ask about the words in brackets
group:dates-and-time-years-and-centuries | 3.4 | العقود و in her twenties
cefr:200 | 3.4 | اقرأ: قصة حياة
cefr:202 | 3.4 | Hala Nabil
cefr:343 | 3.4 | اكتب: سيرة قصيرة
cefr:572 | 3.4 | كيف كان المهرجان
act:describing-and-narrating-telling-a-simple-story-in-the-past | 3.5 | هيكل الحكاية في نقاط
act:structuring-discourse-enumerating-first-then-finally | 3.5 | firstly و secondly و finally: تعدّد نقاطًا
notion:time-posteriority-after-afterwards-later | 3.5 | later و the following day و till
grammar:sentences-and-clauses-sequence-words-in-a-story-first-then-after-that-finally | 3.5 | Put the story in order
cefr:248 | 3.5 | احكِ بصوت عالٍ حكاية قصيرة
cefr:1291 | 3.5 | Write the story
cefr:1307 | 3.5 | after و before قبل جملة كاملة
act:factual-information-reporting-what-people-say-he-says-that-she-told-me | 3.6 | تنقل كلامًا قيل في الماضي
notion:mental-expression-to-say-to-tell-to-speak-to-talk-to-ask-to-forbid-to-thank | 3.6 | speak و talk و ask و thank
grammar:verb-patterns-say-and-tell | 3.6 | say أم tell
cefr:104 | 3.8 | اقرأ: قصة طويلة
cefr:198 | 3.8 | اقرأ: قصة مصوّرة
cefr:201 | 3.8 | What is the comic about
cefr:919 | 3.8 | Describe the characters
notion:quality-colour-with-light-and-dark | 4.1 | فاتح وغامق: light و dark
notion:pointing-and-replacing-words-one-and-ones | 4.1 | one و ones: ما الجديد بعد A1
theme:shopping-clothes-fashion | 4.1 | clothes و clothing و a pair of
grammar:pronouns-one-and-ones | 4.1 | ومتى لا تستعمل one و ones
cefr:11 | 4.1 | كلام واضح وبطيء عن الشراء
cefr:388 | 4.1 | تشير وتقول: I'd like this one, please
cefr:538 | 4.1 | تطلب وتسأل في محل الملابس
cefr:706 | 4.1 | Have you got this in a large
notion:quantity-degree-almost-quite-rather-much-too-enough | 4.2 | كم المقدار؟ a bit و quite و rather و almost و much too
notion:quality-shape-round-square | 4.2 | الشكل والعرض: round و square
notion:quality-adequacy-and-acceptability-enough-all-right | 4.2 | هل هو مقبول؟ all right و enough
grammar:adjectives-and-adverbs-too-and-enough | 4.2 | too و enough: ما الجديد بعد A1
act:describing-and-narrating-comparing-people-places-and-things | 4.3 | better و worse بعد الفعل
notion:relations-comparison-like-er-than | 4.3 | like: مثل
grammar:adjectives-and-adverbs-comparative-adjectives-and-than | 4.3 | كتابة المقارنة: الشروط كاملة
cefr:252 | 4.3 | صف وقارن بلغة بسيطة
cefr:286 | 4.3 | لماذا تفضّل هذا؟ قارن مقارنة مباشرة
cefr:473 | 4.3 | تتبادلان الرأي وتقارنان
act:describing-and-narrating-describing-things-size-shape-material-use | 4.4 | تصف شيئًا كاملًا: الحجم والشكل والخامة والاستعمال
notion:quality-material-made-of-wood-gold-silver-leather-plastic-wool | 4.4 | made of، والخامة صفةً
notion:relations-indirect-object-she-gave-me-she-gave-it-to | 4.4 | give it to me: حين يكون الشيء ضميرًا
notion:relations-instrument-and-benefit-with-a-knife-for-my-mother | 4.4 | with للأداة، و for لمن تفعل الشيء
grammar:verb-patterns-verbs-with-two-objects-give-send-show | 4.4 | أفعال لها مفعولان
notion:quality-price-and-value | 4.5 | السعر والقيمة: good value
theme:shopping-shopping-facilities | 4.5 | أين تدفع؟ الخدمات في المحل
theme:shopping-prices-money-and-paying | 4.5 | save و earn و spend و pay
group:numbers-percent-decimals-and-prices | 4.5 | النسبة المئوية: per cent و off
cefr:542 | 4.5 | تشتري: تقول ما تريد وتسأل عن السعر
act:factual-information-correcting-a-positive-and-a-negative-statement | 4.6 | تصحّح كلام غيرك: No, it isn't و Yes, I did
act:attitudes-agreement-and-knowledge-contradicting-someone | 4.6 | تعترض بأدب: Actually و I don't think so
act:getting-things-done-complaining-that-something-is-wrong | 4.6 | تشتكي بأدب: ما المشكلة؟
notion:quality-correctness-right-wrong | 4.6 | القاعدة ٤: right و wrong
notion:existence-availability | 4.7 | هل هو متوفّر؟ available و in stock
theme:shopping-online-shopping-returning-things | 4.7 | مشكلة في الطلب: جمل ثابتة
cefr:75 | 4.7 | إعلانات ورسائل قصيرة
cefr:120 | 4.7 | إيميل تأكيد الطلب
cefr:137 | 4.7 | تقرأ وصف المنتج والتقييمات
cefr:703 | 4.7 | مشكلة في الطلب
cefr:705 | 4.7 | تشتري وتسجّل: الاستمارة والموافقة ورفض الإضافات
notion:quantity-quantity-all-most-half-a-few-a-little-none-enough | 5.1 | القاعدة ٣: all و most و half و none و several
notion:quantity-containers-and-pieces | 5.1 | القاعدة ٥: الأوعية والقطع
notion:quality-full-empty-to-fill | 5.1 | و full و empty و fill
notion:relations-inclusion-and-exclusion-with-without-only-also-too | 5.1 | القاعدة ٦: with و without و only و also و too
grammar:nouns-and-articles-countable-and-uncountable-nouns-with-some-and-any | 5.1 | القاعدة ١: some و any و much و many: ما الجديد بعد A1
grammar:nouns-and-articles-much-many-a-lot-of-a-few-a-little | 5.1 | القاعدة ٢: a few أم few؟ a little أم little؟
grammar:nouns-and-articles-all-most-none-both-every-each-other-another | 5.1 | القاعدة ٤: both و each و every و another و other
cefr:541 | 5.1 | استمع: تسأل عن الكمية والسعر
theme:shopping-foodstuffs | 5.2 | استمع: في السوق
theme:food-and-drink-types-of-food-and-drink | 5.2 | القاعدة ١: يُعدّ أم لا يُعدّ؟ أسماء الطعام
grammar:nouns-and-articles-a-the-or-no-article | 5.2 | القاعدة ٢: a أم the أم لا شيء؟
pron:9 | 5.2 | القاعدة ٤: أربعة أصوات: walk و hot و cup و car
cefr:1199 | 5.2 | والفرق بينها يغيّر الكلمة
act:getting-things-done-giving-instructions | 5.3 | القاعدة ٢: كلمات الترتيب: كيف تعطي تعليمات خطوة خطوة
notion:dimensions-weight-and-volume-gram-kilo-pound-litre-pint | 5.3 | القاعدة ٤: الأوزان والمقادير
theme:food-and-drink-recipes-and-cooking | 5.3 | القاعدة ٣: طرق الطبخ
grammar:verb-patterns-imperatives-positive-and-negative | 5.3 | القاعدة ١: الأمر المثبت والمنفي
cefr:59 | 5.3 | استمع: درس طبخ
cefr:185 | 5.3 | اقرأ: وصفة بسيطة خطوة خطوة
cefr:516 | 5.3 | استمع: نطبخ معًا
cefr:519 | 5.3 | القاعدة ٥: حين تطبخان معًا: ماذا بعد؟
cefr:969 | 5.3 | حين تعطي تعليمات بسيطة لمجموعة
cefr:1116 | 5.3 | اقرأ: تعليمات على علبة بثلاث لغات
act:attitudes-wants-plans-and-preferences-making-a-decision-at-the-moment-of-speaking-ill-have | 5.4 | القاعدة ١: I.ll have: قرار في لحظة الكلام
act:socialising-attracting-attention | 5.4 | القاعدة ٢: تلفت الانتباه بأدب
theme:food-and-drink-eating-and-drinking-out | 5.4 | الأكل خارج البيت
cefr:543 | 5.4 | استمع: تطلب وجبة كاملة
cefr:1165 | 5.4 | كلمات تكفي لكل ما تحتاج إليه في المطعم
act:emotions-expressing-satisfaction-and-dissatisfaction | 5.5 | القاعدة ٥: راضٍ أم غير راضٍ؟
act:getting-things-done-polite-requests-could-you-would-you-mind-will-you | 5.5 | القاعدة ١: تطلب بأدب: Could you و Would you و Will you
grammar:modals-would-polite-requests-and-would-like | 5.5 | القاعدة ٣: would للطلب المهذّب، و would like
cefr:544 | 5.5 | القاعدة ٤: تقول إن شيئًا خطأ
act:moral-attitudes-expressing-approval-and-appreciation | 5.6 | القاعدة ٤: تمدح وتقدّر
notion:quality-taste-smell-and-touch-hard-soft-strong | 5.6 | القاعدة ٥: الطعم والرائحة واللمس
notion:quality-quality-bad-worse-worst-good-better-best | 5.6 | القاعدة ٢: best و worst والشاذّة
grammar:adjectives-and-adverbs-superlative-adjectives | 5.6 | القاعدة ١: صيغة التفضيل: الشروط كاملة
group:word-building-adjectives-with-ful-less-and-y-helpful-useless-cloudy | 5.6 | القاعدة ٦: صفات بـ ful و less و y
pron:13 | 5.6 | النطق: أصوات ساكنة متتالية
cefr:77 | 5.8 | استمع واكتب: مدرسة الطبخ
notion:space-motion-to-leave-to-hurry-to-pass-to-lie-down | 6.1 | القاعدة ٣: أفعال الحركة: leave و hurry و pass و lie down
notion:space-direction-across-through-past-along-towards | 6.1 | القاعدة ١: along و towards و onto
theme:places-asking-the-way-and-giving-directions | 6.1 | القاعدة ٤: تسأل عن الطريق وتتأكد
grammar:prepositions-prepositions-of-movement | 6.1 | across أم along؟ through أم past؟
cefr:62 | 6.1 | ## استمع: إلى المتحف
cefr:271 | 6.1 | القاعدة ٢: تصف الطريق خطوة خطوة
cefr:566 | 6.1 | Read and follow.
cefr:570 | 6.1 | ## على الخريطة: اسأل وصِف
cefr:1218 | 6.1 | ## انسخ وصف الطريق
theme:places-buildings-and-places-in-town | 6.2 | ## استمع: جولة في المدينة القديمة
grammar:nouns-and-articles-the-with-superlatives-and-the-with-places | 6.2 | القاعدة ١: the مع الأماكن
grammar:nouns-and-articles-compound-nouns-and-noun-phrases | 6.2 | القاعدة ٣: تصف المكان باسم وتفاصيله
group:word-building-compound-nouns-washing-machine-car-park | 6.2 | القاعدة ٢: الأسماء المركّبة: car park و bus station
pron:6 | 6.2 | النطق: النبرة في الأسماء المركّبة
notion:relations-equality-and-difference-the-same-as-different-from-else-other | 6.3 | القاعدة ٢: the same as و different from و else و other
grammar:adjectives-and-adverbs-as-as-and-not-as-as | 6.3 | القاعدة ١: as … as و not as … as
pron:14 | 6.3 | النطق: الحروف التي لا تُنطق
cefr:1200 | 6.3 | لكنتك العربية لا تمنع الفهم
notion:space-location-inside-outside-everywhere-nowhere-the-north-of | 6.4 | القاعدة ١: inside و outside و indoors و outdoors
notion:space-relative-position-against-among-at-the-end-of-in-the-centre-of-opposite | 6.4 | القاعدة ٢: المكان بالضبط
grammar:prepositions-prepositions-of-place | 6.4 | ## اقرأ: خطة المهرجان
notion:space-distance-away-far-from | 6.5 | القاعدة ٢: المسافة: away و far from و How far
theme:house-home-and-environment-the-region-town-country-hills-rivers-sea | 6.5 | القاعدة ١: أين المكان في المنطقة؟
act:factual-information-giving-reasons-causes-and-results-because-so-then | 6.6 | القاعدة ١: because و so و then
act:describing-and-narrating-describing-places-and-the-region-you-live-in | 6.6 | ## استمع: المقابلة
act:attitudes-agreement-and-knowledge-expressing-opinions-and-giving-reasons | 6.6 | القاعدة ٣: تقول رأيك وتعطي سببًا
notion:relations-cause-effect-and-reason-because-so | 6.6 | because, so or because of
grammar:sentences-and-clauses-conjunctions-and-but-or-and-word-order | 6.6 | القاعدة ٢: and و but و or، وترتيب الكلام
grammar:sentences-and-clauses-because-and-so | 6.6 | Join the sentences.
cefr:165 | 6.6 | ## اقرأ: مدينتان في مدوّنة
cefr:249 | 6.6 | أجب بصوت عالٍ في دقيقة واحدة
cefr:321 | 6.6 | Write about your town
cefr:339 | 6.6 | ## استمع: لا أحب بلدتي
cefr:1308 | 6.6 | والروابط تجعل الفقرة كلامًا واحدًا
notion:time-past-continuous-for-what-was-happening | 7.1 | القاعدة ٢: متى تستعمله؟
notion:quality-sight-and-hearing-to-look-to-look-at-to-hear-noise-loud | 7.1 | القاعدة ٣: ترى وتسمع
grammar:past-past-continuous | 7.1 | القاعدة ١: شكل الماضي المستمر
pron:2 | 7.1 | النطق: was و were الضعيفتان، و wasn't القوية
pron:4 | 7.1 | كيف تسمع الفرق؟
notion:time-sequence-and-simultaneity-first-then-at-the-same-time-while | 7.2 | القاعدة ٣: before و after و first و then
grammar:past-past-simple-and-past-continuous-together-when-while | 7.2 | القاعدة ١: حدث طويل قطعه حدث قصير
grammar:sentences-and-clauses-when-before-after-and-while | 7.2 | القاعدة ٢: when مع زمنين مختلفين، ومعنيين مختلفين
act:factual-information-describing-how-something-is-done-in-this-way-like-this-with | 7.3 | تسأل .*How do I do it
notion:time-speed-kilometres-an-hour | 7.3 | The speed limit is 50 kilometres an hour
notion:relations-manner-badly-fast-hard-quickly-like-this | 7.3 | القاعدة ٢: الكلمات الشاذة: fast و hard و well
theme:relations-with-other-people-behaviour | 7.3 | ~~~read Adam's school report
grammar:adjectives-and-adverbs-adverbs-of-manner-regular-and-irregular | 7.3 | القاعدة ١: الحال بـ ly وإملاؤه
grammar:adjectives-and-adverbs-comparative-and-superlative-adverbs-better-faster | 7.3 | القاعدة ٣: المقارنة، والطريقة، والسرعة
group:word-building-adverbs-with-ly-careful-carefully | 7.3 | ful → fully
theme:health-and-body-care-ailments-accidents | 7.4 | القاعدة ١: الحوادث والإصابات
notion:dimensions-temperature-and-degrees | 7.5 | temperatures . درجة الحرارة
notion:quality-wet-dry-light-dark | 7.5 | .مبتل، ممطر.
notion:pointing-and-replacing-words-it-for-weather-time-and-distance | 7.5 | الوقت والتاريخ
theme:weather-weather-conditions-and-the-weather-forecast | 7.5 | القاعدة ٣: نشرة الجو وخريطة الجو
grammar:pronouns-it-and-there-as-subjects | 7.5 | القاعدة ٢: it أم there في أول الجملة
pron:12 | 7.5 | النطق: /tʃ/ و /ʃ/ و /dʒ/ و /ʒ/
cefr:78 | 7.5 | استمع وأجب: نشرة الجو
cefr:794 | 7.5 | تصف خريطة جو
notion:existence-occurrence-to-happen | 7.6 | القاعدة ١: happen: ماذا حدث؟
notion:time-change-to-become-suddenly | 7.6 | القاعدة ٢: التغيّر: become و get و suddenly
cefr:79 | 7.6 | استمع وأجب: الجدة تحكي
cefr:341 | 7.6 | القاعدة ٣: بناء الحكاية
cefr:345 | 7.6 | ..Continue the story...
act:attitudes-wants-plans-and-preferences-expressing-intention-im-going-to-ill | 8.1 | القاعدة ٣: will، والاختيار بين الثلاثة
notion:time-the-day-before-yesterday-the-day-after-tomorrow-ago | 8.1 | ..كلمات الوقت:..
notion:time-future-reference-soon-in-two-weeks-next-month | 8.1 | The new cinema is opening .in. two weeks.
theme:travel-holidays | 8.1 | اقرأ: رسالة عن رحلة قادمة
grammar:future-going-to-for-plans-and-predictions | 8.1 | القاعدة ١: going to: الخطة والتوقع بدليل
grammar:future-present-continuous-for-arrangements | 8.1 | القاعدة ٢: المضارع المستمر للموعد المرتّب
grammar:future-going-to-will-or-present-continuous | 8.1 | ..Plan, arrangement or decision...
cefr:251 | 8.1 | ..Mona's diary...
cefr:257 | 8.1 | ..My next holiday...
cefr:565 | 8.1 | ..Answer the questions...
notion:time-reference-without-time-focus-present-simple | 8.2 | ..الاستعمال بلا زمن محدد:..
notion:time-delay-late-delay-delayed | 8.2 | القاعدة ٢: البداية والنهاية والتأخير
notion:time-beginning-and-ending-to-begin-to-end-to-stop-from-to | 8.2 | . من … إلى .
theme:travel-public-transport | 8.2 | ~~~words المواصلات العامة
grammar:present-present-simple-with-future-meaning-timetables | 8.2 | القاعدة ١: المضارع البسيط للمواعيد الثابتة
grammar:prepositions-prepositional-phrases-by-car-on-holiday-for-sale | 8.2 | ..عبارات أخرى بحرف ثابت:..
group:collocations-phrasal-verbs-by-situation-get-on-take-off-turn-down-look-after | 8.2 | ..أفعال من كلمتين تحتاجها في السفر:..
cefr:60 | 8.2 | استمع وأجب: إعلانات المحطة
cefr:63 | 8.2 | ..Read the timetable...
cefr:138 | 8.2 | اقرأ: جدول الحافلات
cefr:539 | 8.2 | ..At the ticket office...
theme:travel-luggage | 8.3 | ..الأمتعة:..
theme:travel-documents | 8.3 | ..الوثائق:..
cefr:10 | 8.3 | القاعدة ٢: أسئلة الضابط وإعلانات المطار
cefr:294 | 8.3 | ..Make an announcement...
cefr:1114 | 8.3 | ..كلمات تعرفها من قبل:..
act:attitudes-wants-plans-and-preferences-making-promises | 8.4 | ..الوعد بالنفي:..
notion:space-carrying-and-sending-to-bring-to-carry-to-follow-to-push-to-pull | 8.4 | القاعدة ٣: أفعال الحمل والنقل
grammar:future-will-for-decisions-offers-promises-and-predictions | 8.4 | القاعدة ١: استعمالات will الأربعة
grammar:future-shall-for-offers-and-suggestions | 8.4 | القاعدة ٢: Shall I…. و Shall we….
theme:travel-accommodation | 8.5 | ## أنواع الإقامة
cefr:409 | 8.5 | ..Book a room...
cefr:535 | 8.5 | القاعدة ٢: الطلب المهذب والشكوى
cefr:1146 | 8.5 | ..Make polite requests...
cefr:1166 | 8.5 | ..Which place...
notion:relations-purpose-to-verb-for | 8.6 | القاعدة ٢: for . اسم، و to أم for؟
grammar:verb-patterns-to-infinitive-for-purpose | 8.6 | القاعدة ١: الغرض بـ to . فعل
cefr:48 | 8.6 | استمع وأجب: المرشدة تتكلم
cefr:136 | 8.6 | ..A page for a guidebook...
cefr:166 | 8.6 | اقرأ: كتيّب المدينة
cefr:537 | 8.6 | ..At the tourist information centre...
cefr:567 | 8.6 | ..Plan the day together...
act:attitudes-agreement-and-knowledge-asking-and-saying-whether-you-know-do-you-know-i-dont-know | 8.7 | القاعدة ١: Do you know…. و I don't know…
theme:travel-private-transport | 8.7 | ..Car, motorbike or scooter...
theme:travel-traffic | 8.7 | ..الزحام:..
theme:travel-signs-and-notices | 8.7 | ..لوحات الطريق:..
theme:services-petrol-station | 8.7 | ..في محطة البنزين:..
group:british-and-american-english-british-and-american-words-lift-elevator-petrol-gas-rubbish-trash | 8.7 | القاعدة ٣: كلمات بريطانية وأمريكية
cefr:642 | 8.9 | القاعدة ٣: Writing Part 6: إيميل بثلاث نقاط
notion:time-repetition-again-several-times-once | 9.1 | القاعدة ٢: ever و never وعدد المرات
grammar:present-perfect-present-perfect-form-and-past-participles | 9.1 | القاعدة ١: تكوين المضارع التام
grammar:present-perfect-present-perfect-with-ever-and-never | 9.1 | ..Ask and answer...
grammar:present-perfect-been-or-gone | 9.1 | القاعدة ٣: been أم gone؟
notion:time-anteriority-already-yet-before | 9.2 | القاعدة ٢: already و yet و before
notion:time-present-perfect-the-past-that-matters-now | 9.2 | القاعدة ١: ماضٍ نتيجته الآن
act:describing-and-narrating-talking-about-recent-activities-and-completed-actions | 9.3 | ..A progress report...
grammar:present-perfect-present-perfect-with-just-already-and-yet | 9.3 | القاعدة ١: just = للتو
grammar:adjectives-and-adverbs-already-just-yet-still-ago | 9.3 | القاعدة ٣: الكلمات الخمس معًا، ووصف التقدم
notion:existence-making-and-becoming-to-make-to-become | 9.4 | ..أفعال التغيّر والصنع:..
notion:time-duration-for-since-during-until-to-take | 9.4 | القاعدة ٣: during و until و take، والتغيّر
grammar:present-perfect-present-perfect-with-for-and-since | 9.4 | القاعدة ١: How long…. و for و since
grammar:present-perfect-present-perfect-or-past-simple | 9.5 | القاعدة ١: الفرق الأساسي
act:attitudes-wants-plans-and-preferences-expressing-wishes-wants-and-needs | 9.6 | ..الأمل والأمنيات والحاجات:..
act:emotions-expressing-hope-i-hope-so-i-hope-that | 9.6 | ..I hope so... / ..I hope not...
act:emotions-expressing-disappointment-what-a-pity | 9.6 | . شيء مؤسف صغير .
act:emotions-expressing-surprise-and-interest | 9.6 | ..المفاجأة والاهتمام:..
act:emotions-sympathising-im-sorry-to-hear-that | 9.6 | القاعدة ٢: الأخبار المحزنة والمواساة والأسف
act:moral-attitudes-expressing-regret-im-sorry-if-its-a-great-pity | 9.6 | . تعتذر لأنك ربما ضايقت أحدًا .
act:socialising-congratulating-and-giving-good-wishes | 9.6 | القاعدة ١: الأخبار السارة والتهنئة
act:socialising-proposing-a-toast-heres-to | 9.6 | . رفع الكأس في حفل .
cefr:119 | 9.6 | اقرأ: رسائل من الأصدقاء
cefr:644 | 9.6 | ..Thank you or sorry...
cefr:646 | 9.6 | ..Write a card...
cefr:1100 | 9.6 | ## اكتب: بطاقات ورسائل قصيرة
cefr:1244 | 9.6 | ..Match the news and the reaction...
notion:quality-physical-condition-broken-dead-well | 10.1 | ## القاعدة ٣: حالة الجسم
theme:health-and-body-care-parts-of-the-body | 10.1 | ~~~words الجسم
theme:health-and-body-care-personal-comfort | 10.1 | ..Are you comfortable... / ..I'm a bit cold. Can I have a blanket...
theme:health-and-body-care-medical-services | 10.1 | ## القاعدة ٤: الخدمات الطبية والتأمين والراحة
theme:health-and-body-care-insurance | 10.1 | ..Have you got health insurance... / ..Here's my insurance card...
cefr:545 | 10.1 | ## استمع: حجز موعد بالهاتف
cefr:596 | 10.1 | ## القاعدة ٢: الأعراض ومنذ متى
cefr:598 | 10.1 | ## استمع: عند الطبيب
act:getting-things-done-advising-you-should-why-dont-you | 10.2 | ## القاعدة ٢: اقتراحات ألطف
grammar:modals-should-and-shouldnt-advice | 10.2 | ## القاعدة ١: شكل should
act:attitudes-ability-certainty-obligation-permission-expressing-obligation-must-have-to-have-got-to-need-to | 10.3 | ## القاعدة ٢: have to و have got to و need to
grammar:modals-must-and-mustnt-obligation-and-prohibition | 10.3 | ## القاعدة ١: must و mustn't
cefr:184 | 10.3 | ## القاعدة ٣: اقرأ تعليمات الدواء واللوحات
act:attitudes-ability-certainty-obligation-permission-saying-something-is-not-necessary-dont-have-to-neednt | 10.4 | ## القاعدة ١: don't have to .ليس ضروريًّا.
notion:quality-importance | 10.4 | ## القاعدة ٤: الأهمية
grammar:modals-need-to-neednt-and-dont-have-to | 10.4 | ## القاعدة ٣: need to و needn't و There's no need
notion:relations-condition-if | 10.5 | ## القاعدة ٢: النفي والسؤال
theme:health-and-body-care-exercise-and-healthy-food | 10.5 | ## القاعدة ٤: الرياضة والطعام الصحي
grammar:sentences-and-clauses-first-conditional | 10.5 | ## القاعدة ١: شكل الشرط الأول
act:getting-things-done-warning-look-out-be-careful-mind | 10.6 | ## القاعدة ١: التحذير
act:getting-things-done-asking-for-help | 10.6 | ## القاعدة ٢: طلب المساعدة
theme:services-hospital-surgery | 10.6 | ## القاعدة ٤: في المستشفى
theme:services-emergency | 10.6 | ## القاعدة ٣: الاتصال بالطوارئ
theme:personal-identification-occupation | 11.1 | ## القاعدة ١: السؤال عن العمل والجواب
group:word-building-people-with-er-or-ist-and-ian-designer-director-scientist-musician | 11.1 | ## القاعدة ٢: كيف تُصنع أسماء المهن
pron:5 | 11.1 | ## النطق: النبر في الكلمات الطويلة
cefr:569 | 11.1 | Yara: What do you do in your free time.
cefr:1192 | 11.1 | - إذا نطقت النبر خطأً فقد لا يفهمك السامع حتى لو كانت الأصوات صحيحة؛ النبر جزء من الكلمة.
cefr:1209 | 11.1 | - مع ..-ian.. و ..-ion.. و ..-ic.. النبر غالبًا على المقطع ..قبل.. النهاية مباشرة
theme:daily-life-at-work | 11.2 | ## القاعدة ٣: في مكان العمل
grammar:verb-patterns-verb-to-infinitive-want-hope-decide-need | 11.2 | ## القاعدة ١: فعل . to . فعل
grammar:verb-patterns-verb-ing-enjoy-like-finish-go | 11.2 | ## القاعدة ٢: فعل . ing
pron:10 | 11.2 | ## النطق: الصوت /ɜː/
theme:personal-identification-education | 11.3 | ## القاعدة ٤: مراحل التعليم والمستوى
grammar:verb-patterns-ing-after-prepositions | 11.3 | ## القاعدة ٣: ing بعد حرف الجر
grammar:prepositions-adjective-preposition-good-at-interested-in-afraid-of | 11.3 | ## القاعدة ١: صفة . حرف جر
grammar:prepositions-verb-preposition-listen-to-wait-for-look-at | 11.3 | ## القاعدة ٢: فعل . حرف جر
cefr:256 | 11.3 | - هذا ما يطلبه المنهج: أن تقول ما تُجيده وما لا تُجيده
grammar:modals-have-to-and-have-got-to | 11.4 | ## القاعدة ١: have to و have got to
cefr:500 | 11.4 | - كلمات تغيير الموضوع ...Moving on.. و ..next.. و ..last... إشارة لك
cefr:501 | 11.4 | - حين يسألك أحد مباشرة، أجب برأي وسبب
cefr:502 | 11.4 | ## القاعدة ٢: لغة الاجتماع
cefr:568 | 11.4 | - هذا ما يطلبه المنهج في العمل اليومي: تبادل معلومات محدودة في عمل روتيني تعرفه.
act:structuring-discourse-letter-or-email-opening-and-closing-formal-and-informal | 11.5 | ## القاعدة ١: البداية والنهاية
theme:relations-with-other-people-correspondence | 11.5 | ## القاعدة ٢: لغة رسمية ولغة غير رسمية
cefr:118 | 11.5 | ## القاعدة ٣: نوع الرسالة من أول جملة
cefr:222 | 11.5 | ## القاعدة ٤: افهم العبارة من مكانها
act:describing-and-narrating-describing-education-and-work-experience | 11.6 | I've worked as an assistant in a travel agency for two years. My role is to help customers book trips and hotels.
grammar:nouns-and-articles-abstract-nouns | 11.6 | في ..المعنى العام.. يأتي الاسم المعنوي بلا ..a.. وبلا ..the..
cefr:254 | 11.6 | I live in Cairo with my parents and my younger brother.
cefr:342 | 11.6 | ..My profile... اكتب فقرة «عن نفسي»
cefr:595 | 11.6 | Have you ever had trouble with a customer.
cefr:597 | 11.6 | ..Answer the questions... اكتب جوابًا من جملتين أو ثلاث لكل سؤال مقابلة
theme:daily-life-at-school-and-university | 11.7 | Do pupils have lessons in the lab.
cefr:103 | 11.7 | Pupils from all years worked in groups, and each group did an experiment in the lab.
cefr:168 | 11.9 | I work for a large organization in Cairo. When a computer breaks down, I fix it.
theme:technology-phones-computers-and-the-internet | 12.1 | Download the file, and then upload it to the team's app.
notion:quality-ease-and-difficulty | 12.2 | ..الصفات:.. ..easy.. و ..simple.. .سهل. و ..difficult.. و ..hard.. .صعب.
grammar:verb-patterns-infinitive-after-adjectives-easy-to-use | 12.2 | This phone is easy to use.
grammar:sentences-and-clauses-zero-conditional | 12.2 | If you press the top button, the speaker turns on.
cefr:47 | 12.2 | ## استمع: عرض في المحل
cefr:181 | 12.2 | 2. Connect the cable to the speaker and to the socket. The light goes white.
cefr:182 | 12.2 | Quick start guide: your new smart speaker
cefr:183 | 12.2 | 5. When the speaker is connected, the light goes blue.
cefr:518 | 12.2 | Sorry, where's that button.
cefr:704 | 12.2 | You do the first part, and I'll do the pictures.
cefr:707 | 12.2 | Not yet. Can you send me the link.
act:attitudes-ability-certainty-obligation-permission-expressing-possibility-may-might-perhaps-probably | 12.4 | Perhaps not every day. People might work from home most of the time.
act:attitudes-wants-plans-and-preferences-making-predictions | 12.4 | Today, I want to predict life in 2070. First, I'm sure technology will change everything.
grammar:modals-may-and-might-possibility | 12.4 | ..may.. و ..might.. . الفعل الأصلي بلا ..to..
grammar:modals-possibly-probably-perhaps | 12.4 | ## القاعدة ٢: probably و perhaps و possibly: مكانها
theme:free-time-entertainment-internet-and-social-media | 12.5 | I spend too much time on social media.
cefr:679 | 12.5 | Hi, Ben! Nice to meet you. I'm Laila, from Cairo. I'm learning English. Where are you from.
cefr:680 | 12.5 | Just arrived in Siwa! The wifi is terrible, but look at this view. I'm sitting by a salt lake, and I'm feeling so relaxed.
cefr:681 | 12.5 | Karim: Really. I didn't know there were lakes in the desert!
cefr:682 | 12.5 | ## القاعدة ٣: الرسائل القصيرة على الإنترنت
cefr:683 | 12.5 | . رأي سلبي بأدب . ..I'm not sure about this... / ..It's not really my thing... .
notion:mental-reflection-to-believe-to-hope-to-wonder-to-be-sure-to-think | 12.6 | Dad: I wonder if they'll open it to tourists.
theme:free-time-entertainment-press-and-news | 12.6 | Presenter: Good morning. Here are today's top stories.
grammar:sentences-and-clauses-that-clauses-after-think-know-hope-be-sure | 12.6 | ## القاعدة ٢: الرأي والمعرفة والتمني بـ that
cefr:92 | 12.6 | Presenter: In other news, scientists in Aswan have discovered a 3,000-year-old tomb.
cefr:94 | 12.6 | علامات الانتقال إلى خبر آخر: ..In other news….. و ..And now, sport / the weather..
cefr:162 | 12.6 | Thirty students from a secondary school in Minya have published a book about the history of their village.
cefr:163 | 12.6 | The book has 120 pages and costs 50 pounds. All the money will go to the school library.
cefr:167 | 12.6 | m: The winner was Sara Mahmoud, a twenty-two-year-old student from Qena.
cefr:203 | 12.6 | Students publish book about their village
cefr:220 | 12.6 | ## القاعدة ٣: ما نوع هذا النص؟
cefr:829 | 12.6 | ## انقل الخبر بالإنجليزية
cefr:830 | 12.6 | ..Tell the news in English... اقرأ الخبر العربي
cefr:221 | 12.8 | ## القاعدة ١: اعرف الموضوع بسرعة
cefr:831 | 12.8 | ## لخّص بالإنجليزية
theme:free-time-entertainment-hobbies-and-interests | 13.1 | Presenter: Excuse me, what do you do in your free time.
grammar:verb-patterns-ing-as-a-subject-or-an-object-swimming-is-fun | 13.1 | ## القاعدة ١: الفعل بـ ing فاعلًا
group:word-building-verb-and-noun-with-one-form-a-walk-to-walk | 13.1 | ## القاعدة ٣: فعل واسم بالشكل نفسه
pron:11 | 13.1 | ## النطق: ng و nk
cefr:76 | 13.1 | Adel: Running! I find running really boring.
notion:pointing-and-replacing-words-relative-pronouns-who-which-that-where | 13.2 | ## القاعدة ١: who و which و that
theme:free-time-entertainment-sports | 13.2 | Egypt is playing against Morocco tonight.
grammar:sentences-and-clauses-relative-clauses-with-who-which-that-and-where | 13.2 | ## القاعدة ٢: where للأماكن
pron:7 | 13.2 | ## النطق: النبر في الجملة
cefr:1208 | 13.2 | إذا نبرت كل الكلمات بالقوة نفسها صار كلامك صعب الفهم حتى لو كان صحيحًا.
act:attitudes-wants-plans-and-preferences-expressing-preference-i-prefer-id-rather-than | 13.3 | I'd rather stay in than go out.
act:attitudes-wants-plans-and-preferences-enquiring-about-preference-would-you-prefer-which-do-you-like-best | 13.3 | Sara: You're crazy about video games! What about you, Mazen. Which do you prefer.
act:moral-attitudes-expressing-indifference-i-dont-mind-it-doesnt-matter | 13.3 | Mazen: I don't mind. It doesn't matter to me. I'm happy with anything.
theme:free-time-entertainment-leisure | 13.3 | Omar: So, what shall we do tonight. Would you rather go to the cinema or stay in.
cefr:448 | 13.3 | Mazen: The circus. I'd rather not. I'm not a big fan of circuses.
act:attitudes-agreement-and-knowledge-agreeing-thats-right-of-course-certainly-so-do-i | 13.4 | Hana: So do I! And I'd like to go diving as well.
act:attitudes-agreement-and-knowledge-disagreeing-politely-i-dont-agree-i-dont-think-so-certainly-not | 13.4 | Karim: I don't agree. Dahab is too expensive in summer. I'm certain the hotels are full.
act:attitudes-agreement-and-knowledge-enquiring-about-agreement-do-you-agree-dont-you-think-so | 13.4 | Karim: I'd rather go to the White Desert. It's cooler at night. Don't you think so.
act:attitudes-ability-certainty-obligation-permission-saying-how-certain-you-are-im-sure-im-certain-i-suppose-i-believe | 13.4 | Karim: Well, I suppose some camps are cheap. But I don't like the heat.
act:attitudes-ability-certainty-obligation-permission-enquiring-how-certain-someone-is-are-you-quite-sure | 13.4 | Ali: Are you quite sure. My cousin went last July, and he found a cheap camp.
grammar:sentences-and-clauses-so-do-i-neither-do-i-me-too | 13.4 | ## القاعدة ١: so do I و neither do I
cefr:26 | 13.4 | . What are they talking about. .. عمَّ يتكلمان؟
cefr:27 | 13.4 | . Who agrees with Ali about Dahab. .. من يوافق علي على دهب؟
cefr:472 | 13.4 | ~~~hear Two colleagues talk about the office.
cefr:476 | 13.4 | I see what you mean, but I don't agree. .. أفهم ما تقصده، لكنني لا أوافق.
cefr:983 | 13.4 | Let's not argue. What do you think of this idea. .. لا نتجادل. ما رأيك في هذه الفكرة؟
cefr:1027 | 13.4 | Mona: OK, OK, let's not argue. What about this idea: two days in the desert and three days by the sea. Then everyone is happy. What do you think.
act:emotions-expressing-likes-and-dislikes-with-reasons | 13.5 | I loved it because the story was very original. .. أحببته لأن القصة كانت أصلية جدًّا.
theme:free-time-entertainment-television-film-theatre-music | 13.5 | ## القاعدة ١: عمَّ يدور؟
theme:free-time-entertainment-reading | 13.5 | ~~~read A reader's review on a school website
cefr:93 | 13.5 | ~~~hear A film trailer on the radio.
cefr:253 | 13.5 | Tarek: Really. I thought it was OK, but it was a bit too long.
cefr:287 | 13.5 | . الرأي العام . ..I loved it... / ..I really enjoyed it... / ..It was OK... / ..I didn't like it much... / ..I hated it... .
cefr:367 | 13.5 | ..Write a review...
cefr:479 | 13.5 | Tarek: That's not true. I love the drama series that's on TV now, the one about the hospital.
cefr:901 | 13.5 | . شعورك . ..It made me laugh... / ..It made me cry... / ..I felt sad when….. / ..I was bored... .
cefr:902 | 13.5 | Salma: The best part was the end, when she plays the violin in front of her father. It made me cry!
cefr:903 | 13.5 | I loved this book because the idea is very original, and I learned a lot about the history of my city.
act:getting-things-done-suggesting-shall-we-we-could-why-dont-we-what-about | 13.6 | Youssef: Your flat is a bit small. Why don't we go to the garden restaurant by the river. It's big and quiet.
act:getting-things-done-responding-to-a-suggestion | 13.6 | . ترد على الاقتراح . .
act:getting-things-done-inviting-and-responding-to-an-invitation | 13.6 | Nour: It's Hoda's birthday, and we're planning a surprise party for her. Would you like to come.
act:getting-things-done-declining-politely-im-afraid-i-cant | 13.6 | I'm afraid I can't. I have an exam on Sunday. .. للأسف لا أستطيع. عندي امتحان يوم الأحد.
theme:relations-with-other-people-invitations | 13.6 | ## القاعدة ١: الدعوة والرد عليها
group:word-building-nouns-with-tion-and-ment-invitation-advertisement | 13.6 | ## القاعدة ٣: نصنع الأسماء بـ -tion و -ment
cefr:28 | 13.6 | ~~~hear Two friends make plans for the weekend.
cefr:161 | 13.6 | ~~~read Information on a notice board
cefr:410 | 13.6 | Nour: Hi, Youssef! It's Nour. Are you free on Saturday evening.
cefr:446 | 13.6 | Hany: Thanks for the invitation! I'd love to, but I finish work at seven. Can we meet at half past seven.
cefr:474 | 13.6 | m: What shall we do this weekend. .. ماذا نفعل نهاية هذا الأسبوع؟
cefr:475 | 13.6 | f: We could go to the new museum. They say it's amazing. .. نستطيع أن نذهب إلى المتحف الجديد. يقولون إنه مذهل.
cefr:478 | 13.6 | f: Sunday is perfect. Shall we meet at the park gate at eleven. .. الأحد ممتاز. هل نلتقي عند بوابة الحديقة في الحادية عشرة؟
cefr:517 | 13.6 | ## نخطط معًا: الخطوة التالية
cefr:610 | 13.6 | Youssef: OK. What time shall we meet.
cefr:645 | 13.6 | ## رسالة قصيرة: دعوة ورد وتغيير موعد
cefr:954 | 13.6 | Nour: We don't know yet. Shall we have it at my flat.
cefr:1246 | 13.6 | . الدعوة . تقبل . تعتذر بأدب .
act:attitudes-agreement-and-knowledge-denying-something-never-nobody-nothing | 13.7 | Hazem: I don't know anything about it. I never eat cake at night!
notion:pointing-and-replacing-words-somebody-anybody-nobody-everything-nothing | 13.7 | Rana: Hazem! Did you hear that. I think somebody is at the door.
grammar:pronouns-some-any-no-and-every-words | 13.7 | ## القاعدة ١: الجدول كاملًا
cefr:164 | 13.9 | ~~~read My hobby: photography
cefr:934 | 13.9 | Omar: Take your time. Do you mean taking photos of animals. .. خذي وقتك. هل تقصدين تصوير الحيوانات؟
cefr:935 | 13.9 | ## القاعدة ٢: ساعد زميلك وتعاون معه
notion:quantity-numbers-up-to-four-digits-and-large-numbers | 14.1 | ## القاعدة ١: الأرقام الكبيرة
notion:quantity-ordinal-numbers-up-to-two-digits | 14.1 | . ٢١ و ٢٢ و ٢٣ . ..21st.. و ..22nd.. و ..23rd.. . ..twenty-first.. و ..twenty-second.. و ..twenty-third.. .
theme:travel-geography-countries-continents-sights | 14.1 | ## القاعدة ٣: القارات والجهات والبلاد، و the مع الأماكن
group:numbers-cardinal-numbers-to-one-thousand-and-above-thousands-a-million-a-billion | 14.1 | . ..8,000,000,000.. . ..eight billion.. .
group:numbers-ordinal-numbers-up-to-a-hundredth | 14.1 | . ١٠٠ . ..100th.. . ..hundredth.. / ..one hundredth.. .
group:countries-and-continents-more-countries-languages-and-nationalities | 14.1 | ..بلاد ولغات وجنسيات:..
group:countries-and-continents-the-continents-north-south-east-west | 14.1 | ..القارات السبع:..
group:measures-british-and-american-measures-miles-feet-pounds | 14.1 | ..المقاييس البريطانية والأمريكية:..
theme:house-home-and-environment-flora-and-fauna | 14.2 | ## القاعدة ٣: النباتات، والحيوانات في خطر
cefr:199 | 14.2 | ~~~read From a nature magazine: The return of the dolphins
notion:relations-agent-by-and-the-passive-it-was-built-by | 14.3 | Emma: Who was it built by.
grammar:verb-patterns-the-passive-present-and-past-simple | 14.3 | ## القاعدة ٣: المضارع أم الماضي في المجهول؟
grammar:prepositions-by-with-and-without | 14.3 | ## القاعدة ٢: by و with و without
theme:house-home-and-environment-the-environment-recycling-pollution-saving-energy | 14.4 | Omar: Why don't we put recycling bins in every corridor. If we recycle the bottles, factories will make new things from them.
act:structuring-discourse-helping-others-to-express-their-ideas | 14.5 | Karim: Do you mean the bottle opener. Here you are.
act:structuring-discourse-hesitating-looking-for-words-whats-the-word-for-it | 14.5 | Lucas: Karim, can you pass me the... er... what's the word for it. The thing that you use to open a bottle.
act:structuring-discourse-correcting-oneself | 14.5 | . تصحح نفسك . ..Sorry, I mean….. / ..No, wait, I mean….. / ..Sorry, I said Tuesday, but I meant Thursday... .
act:structuring-discourse-giving-an-example-for-example-like | 14.5 | . تعطي مثالًا . ..for example.. / ..like..: ..Some animals, like camels, can live without water... .
act:repairing-communication-asking-for-clarification-and-meaning-what-does-mean | 14.5 | What . does . this . word . mean. .. ما معنى هذه الكلمة؟
act:repairing-communication-saying-you-dont-know-the-word-and-describing-it | 14.5 | ## القاعدة ١: حين لا تعرف الكلمة
theme:personal-identification-religion | 14.5 | ..الدين والأعياد باحترام:..
theme:language-ability-understanding-expression | 14.5 | ~~~words اللغة والتواصل
cefr:46 | 14.5 | ~~~hear A student gives a short talk with slides: Greetings around the world.
cefr:218 | 14.5 | ~~~read From a student's blog: My first week in Japan
cefr:219 | 14.5 | . من كلمة تعرفها . ..teach.. ← ..teacher..، فـ ..listen.. ← ..listener.. = مستمع .
cefr:387 | 14.5 | . كلمة قريبة . ..It's a… er… a small bag.. .بدل ..pouch... . استعمل كلمة تعرفها وأشر بيدك .
cefr:744 | 14.5 | ..تسأل:..
cefr:1000 | 14.5 | ..كيف تشرح بأدب:..
cefr:1101 | 14.5 | Karim: Oh no! In Egypt, when somebody offers you food, it's polite to say no the first time. Then they offer again, and you say yes. But she only offered once!
cefr:1102 | 14.5 | ..سوء فهم شائع بين الثقافات:..
cefr:1133 | 14.5 | . من لغة أخرى . ..In Arabic, we call it….. / ..In French, it's….. . ..In Arabic, we call it .{1,2}fanous.{1,3} It's a lamp for Ramadan... .
cefr:1134 | 14.5 | فأسماء الأدوية والأطعمة والأماكن كثيرًا ما تتشابه بين اللغات
cefr:1135 | 14.5 | Karim: It means you don't eat or drink from very early in the morning until the sun goes down. For example, in Ramadan we have breakfast at sunset. Sorry, I mean, we break the fast at sunset. It's called iftar in Arabic.
cefr:1292 | 14.5 | Some animals, like camels, can live without water. .. بعض الحيوانات، مثل الجمال، تستطيع أن تعيش بلا ماء.
cefr:310 | 14.7 | ## القاعدة ١: خطة العرض القصير
cefr:311 | 14.7 | ## القاعدة ٢: أسئلة الممتحن بعد العرض
cefr:366 | 14.7 | ..Write about a place...
cefr:847 | 14.7 | ..Copy the key words...
cefr:883 | 14.7 | ## القاعدة ٣: الملاحظات، ونقل الكلمات المهمة
act:structuring-discourse-summing-up-so | 14.7 | Nada: So, for me, Siwa is the best place to relax and to forget about the city.
act:attitudes-ability-certainty-obligation-permission-seeking-permission-may-i-do-you-mind-if | 15.1 | Laila: Thank you. Do you mind if I open the window a little. It's very hot.
act:attitudes-ability-certainty-obligation-permission-giving-and-refusing-permission-with-a-reason | 15.1 | ## القاعدة ٢: تعطي الإذن أو ترفضه
grammar:modals-can-and-could-ability-requests-permission | 15.1 | ## القاعدة ٣: can و could: ثلاثة معانٍ
grammar:modals-may-permission | 15.1 | ## القاعدة ١: كيف تطلب الإذن
act:attitudes-ability-certainty-obligation-permission-stating-that-something-is-forbidden-mustnt-not-allowed | 15.2 | ## القاعدة ١: be allowed to
act:getting-things-done-stating-rules-and-prohibitions | 15.2 | ## القاعدة ٣: تشرح قواعد مكان لزائر
cefr:140 | 15.2 | ## القاعدة ٢: لغة اللافتات
cefr:180 | 15.2 | ## اقرأ: قواعد حديقة عامة
cefr:1115 | 15.2 | ## القاعدة ٤: لافتة بلغة لا تعرفها
act:structuring-discourse-telephone-opening-asking-for-someone-leaving-a-message | 15.3 | ## القاعدة ١: المكالمة خطوة بخطوة
act:structuring-discourse-telephone-calling-back | 15.3 | Rania: Sorry! Could he ring me back this afternoon.
act:repairing-communication-signalling-non-understanding-i-didnt-understand-that | 15.3 | Hazem: Sorry, I didn't understand your family name. Could you spell it, please.
act:repairing-communication-asking-for-overall-repetition-can-you-say-that-again-please | 15.3 | . تريد الجملة كلها مرة أخرى .
act:repairing-communication-asking-for-partial-repetition-sorry-when | 15.3 | Omar: Sorry, when. You're breaking up.
act:repairing-communication-asking-for-confirmation-of-understanding-did-you-say | 15.3 | Hazem: Sorry, the line is bad. Did you say fifteen or fifty.
act:repairing-communication-asking-for-spelling-and-for-something-to-be-written-down | 15.3 | . تريد أن تراه مكتوبًا .
act:repairing-communication-asking-a-speaker-to-slow-down | 15.3 | Hazem: OK. Could you speak more slowly, please. I'm writing it down.
theme:services-telephone | 15.3 | ## الكلمات
cefr:61 | 15.3 | ## اقرأ واستمع: رسالة صوتية
cefr:418 | 15.3 | ## القاعدة ٢: حين لا تفهم
cefr:419 | 15.3 | ## استمع: رسالة لسمير
cefr:439 | 15.3 | Omar: Sorry, when. You're breaking up.
cefr:611 | 15.3 | ## القاعدة ٤: مكالمة مع شخص تعرفه
cefr:612 | 15.3 | Hazem: Let me check. Rania Mansour from the Palm Hotel.
cefr:658 | 15.3 | ## القاعدة ٣: تأخذ رسالة وتبلّغها
cefr:743 | 15.3 | . الكلام سريع .
cefr:745 | 15.3 | . لم تفهم شيئًا .
cefr:746 | 15.3 | . اسم أو كلمة صعبة .
cefr:1148 | 15.3 | . الخطوة . من يرد . المتصل .
theme:services-post | 15.4 | ## القاعدة ٣: في مكتب البريد
theme:services-bank | 15.4 | ## القاعدة ١: في البنك
cefr:536 | 15.4 | ## استمع: في مكتب البريد
cefr:540 | 15.4 | ## استمع: في البنك
cefr:561 | 15.4 | ## اقرأ: رسالة من البنك
cefr:660 | 15.4 | ## القاعدة ٢: تملأ استمارة
cefr:1164 | 15.4 | ## الكلمات
theme:services-police | 15.5 | ## القاعدة ١: تبلّغ الشرطة
theme:services-garage-breakdown | 15.5 | ## القاعدة ٣: العطل والورشة
cefr:139 | 15.5 | ## اقرأ: دليل الخدمات
act:attitudes-ability-certainty-obligation-permission-saying-you-wonder-i-wonder | 15.6 | Salwa: Excuse me, sorry to bother you. I'm Salwa from number six. I wonder if you could help me.
act:emotions-expressing-gratitude | 15.6 | ## القاعدة ٣: تشكر وترد على الشكر
act:moral-attitudes-apologising-and-giving-an-excuse | 15.6 | . الاعتذار . العذر . قبول الاعتذار .
act:moral-attitudes-accepting-an-apology-it-doesnt-matter-never-mind | 15.6 | ## القاعدة ٤: تعتذر، وتقبل الاعتذار
act:getting-things-done-granting-and-refusing-a-request | 15.6 | . توافق . ترفض بأدب مع سبب .
act:getting-things-done-asking-a-favour-and-offering-a-favour | 15.6 | ## القاعدة ٢: تعرض خدمة
act:structuring-discourse-interrupting-politely | 15.6 | . تقاطع كلامًا .
group:word-building-un-in-im-and-dis-unhappy-informal-impossible-disagree | 15.6 | ## القاعدة ٦: un- و in- و im- و dis-
cefr:442 | 15.6 | ## القاعدة ١: تطلب خدمة، وترد على الطلب
cefr:720 | 15.6 | ## القاعدة ٥: تلفت الانتباه وتقاطع بأدب
cefr:1243 | 15.6 | ## استمع: الجارة
cefr:1272 | 15.6 | . تلفت انتباه شخص لا تعرفه .
act:factual-information-restating-what-has-been-said | 15.7 | ## القاعدة ٢: تنقل ما قيل
act:structuring-discourse-showing-that-you-are-following | 15.7 | ## القاعدة ٤: تُظهر أنك تتابع
cefr:562 | 15.7 | ## القاعدة ١: تنقل ما هو مكتوب
cefr:733 | 15.7 | . أفهم، أكمل .
cefr:756 | 15.7 | ## القاعدة ٥: بين شخصين
cefr:757 | 15.7 | . تسأل عن مشكلة .
cefr:767 | 15.7 | Karim: They're saying the next train is twenty minutes late because of some work on the line.
cefr:768 | 15.7 | Karim: It says you need a ticket for every trip.
cefr:769 | 15.7 | ## استمع وأجب
cefr:770 | 15.7 | m: It says you take these white tablets three times a day, after meals, for five days.
cefr:784 | 15.7 | ## اقرأ: رسالة صاحب الشقة
cefr:785 | 15.7 | ..Write notes in English...
cefr:786 | 15.7 | ~~~read Karim's English notes for Tom
cefr:832 | 15.7 | . تستعمل يديك أو ورقة .
cefr:846 | 15.7 | ..لاحظ كيف نقل كريم الرسالة:..
cefr:848 | 15.7 | Fill some bottles with water today.
cefr:858 | 15.7 | . الأصل بالعربية . تقول بالإنجليزية .
cefr:859 | 15.7 | ..What does it say...
cefr:860 | 15.7 | - انقل المعنى، لا الكلمات
cefr:869 | 15.7 | Message from your landlord:
cefr:952 | 15.7 | . تتأكد أنه فهم .
cefr:953 | 15.7 | . أتأكد أنني فهمت .
cefr:1010 | 15.7 | ..Pass it on...
cefr:1011 | 15.7 | Tom: Can you ask him how much the scarf is.
cefr:1049 | 15.7 | ## القاعدة ٣: تبسّط وتتأكد أن غيرك فهم
group:british-and-american-english-british-and-american-spelling-colour-color-centre-center | 16.2 | ## القاعدة ٢: الإملاء البريطاني والأمريكي
cefr:1145 | 16.2 | ## القاعدة ٣: كيف تكتب جملة صحيحة حين لا تعرف الكلمة؟
cefr:1176 | 16.2 | ## القاعدة ١: أشهر عشرة أخطاء
cefr:1185 | 16.2 | ## الصفحة: باقي القواعد
exam:key-rw-1 | 16.3 | Part 1: choose the sentence that says the same as the text.
exam:key-rw-2 | 16.3 | Part 2: three people write about a course they took.
exam:key-rw-3 | 16.3 | Part 3: A library on the street, by Hoda Mansour
exam:key-rw-4 | 16.3 | Part 4: The date palm
exam:key-rw-5 | 16.3 | Part 5: write one word in each gap.
exam:key-rw-6 | 16.3 | ## Part 6: رسالة قصيرة
exam:key-rw-7 | 16.3 | ## Part 7: قصة عن ثلاث صور
exam:key-marks | 16.3 | ## النتيجة: Cambridge English Scale
cefr:1078 | 16.3 | ## الاستراتيجية: خط تحت الجملة المهمة
exam:key-listening-1 | 16.4 | Part 1: five short conversations.
exam:key-listening-2 | 16.4 | Part 2: a man talks about a summer painting course.
exam:key-listening-3 | 16.4 | Part 3: Omar talks to his friend Nadia about his holiday.
exam:key-listening-4 | 16.4 | Part 4: five short recordings.
exam:key-listening-5 | 16.4 | Part 5: Laila talks to her brother Karim about presents for the family.
exam:key-speaking-1 | 16.4 | ## Speaking Part 1: عنك، ثم موضوع يومي
exam:key-speaking-2 | 16.4 | ## Speaking Part 2: تكلم مع زميلك عن الصور
cefr:1320 | 16.4 | . الموضوع غير مألوف . قل رسالة أبسط وأقصر .
cefr:1330 | 16.4 | . أخطأت وتريد أن تصحح . قل الصحيح بعد الخطأ مباشرة .
cefr:1331 | 16.4 | . موضوع مألوف . جمل جاهزة تعرفها جيدًا .
exam:pearson-written-1 | 16.5 | Section 1: listen once and choose.
exam:pearson-written-2 | 16.5 | ## Section 2: الإملاء
exam:pearson-written-3 | 16.5 | Section 3, recording 1: a phone message from a hotel.
exam:pearson-written-4 | 16.5 | Section 4: choose the word for each gap.
exam:pearson-written-5 | 16.5 | Section 5: choose the picture for each text.
exam:pearson-written-6 | 16.5 | Section 6, text 1: an email from Heba.
exam:pearson-written-7 | 16.5 | Section 7: an advert for a trip.
exam:pearson-written-8 | 16.5 | ## Section 8: رسالة من معلومات Section 7
exam:pearson-written-9 | 16.5 | ## Section 9: نص عن ثلاث صور
exam:pearson-spoken-11 | 16.5 | ## Section 11: صف الصورة
exam:pearson-spoken-12 | 16.5 | ## Section 12: الدور التمثيلي
cefr:1219 | 16.5 | ## الإملاء: الكلمات القصيرة التي تعرفها
exam:languagecert-listening-1 | 16.6 | Listening 1: choose the correct answer.
exam:languagecert-listening-2 | 16.6 | Listening 2: choose the best reply.
exam:languagecert-listening-3 | 16.6 | Listening 3: short conversations.
exam:languagecert-listening-4 | 16.6 | Listening 4: a phone message.
exam:languagecert-reading-1 | 16.6 | Reading 1: choose the word for each gap.
exam:languagecert-reading-2 | 16.6 | Reading 2: choose the missing sentence for each gap.
exam:languagecert-reading-3 | 16.6 | Reading 3: four texts about a new sports club.
exam:languagecert-reading-4 | 16.6 | Reading 4: The boy who fixed bikes
exam:languagecert-writing-1 | 16.6 | ## Writing 1: رد غير رسمي
exam:languagecert-writing-2 | 16.6 | ## Writing 2: نص لقارئ محدد
exam:languagecert-speaking-1 | 16.6 | ## Speaking Part 1: اسمك وبلدك
exam:languagecert-speaking-2 | 16.6 | ## Speaking Part 2: موقفان
exam:languagecert-speaking-3 | 16.6 | ## Speaking Part 3: المتشابه والمختلف
exam:languagecert-speaking-4 | 16.6 | ## Speaking Part 4: دقيقة عن موضوع
exam:languagecert-pass | 16.6 | ## درجة النجاح
exam:trinity-topic | 16.7 | ## ورقة الموضوع
exam:trinity-conversation | 16.7 | ## Conversation phase
exam:trinity-phonology | 16.7 | ## النطق: ثلاث طرق لـ -ed
exam:trinity-grade-3 | 16.7 | ## قبلها: Grade 3 .A2.1.
cefr:312 | 16.7 | ## استمع: Topic phase كاملة
cefr:313 | 16.7 | . حين لا تفهم . ..Sorry, could you say that again, please... و ..Do you mean…... .
cefr:376 | 16.7 | ## خطط جملك، ولا تحفظ نصًّا
cefr:1258 | 16.7 | . غيّر كلمة . ..We're going to film at the beach... . ..We're going to film in the desert... .
cefr:1259 | 16.7 | . اجمع بـ ..but.. . ..I like acting... . ..Filming is more interesting... . ..I like acting, but filming is more interesting... .
`;
module.exports = { tab: 'ena2', units, lines };
