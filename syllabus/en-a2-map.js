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
    ['Exam: talk about yourself', 'تدريب الامتحان: عن نفسك', 'x-occupation x-first-name birth profile x-details x-id-card teenage adult identify x-housewife'],
  ]],
  ['البيت واليوم (Home and routine)', 1, [
    ['How often do you cook?', 'كل قد إيه: once a week و every two days', 'habit daily x-weekly x-monthly x-weekday x-lunchtime x-midday x-noon regular nearly almost x-alarm-clock per last-2'],
    ['Who does the washing-up?', 'شغل البيت، و make ولا do', 'washing wash x-washing-up x-wash-up x-washing-machine x-tidy-up tidy brush rubbish bin x-sink cupboard'],
    ['Our flat is upstairs', 'الأوض والعفش، ومكان كل حاجة', 'furniture x-accommodation x-armchair x-sofa x-bookcase x-bookshelf x-shelf x-curtain carpet x-ceiling x-dining-room x-sitting-room upstairs downstairs stair x-stairs hall'],
    ['Make yourself at home', 'myself و yourself، واستقبال الضيوف', 'myself himself herself itself ourselves themselves comfortable x-sit-down x-lie-down x-blanket x-pillow x-sheet-bed knock'],
    ['Turn it off, please', 'أفعال من كلمتين للأجهزة، ومكان it', 'x-turn-on x-turn-off electric electrical electricity gas lamp heat shut lock button light'],
    ["There's no hot water", 'حاجة بايظة في البيت: تشتكي وتطلب تصليح', 'fix x-bathtub x-drawer x-wardrobe owner matter mirror x-scissors x-comb x-toothbrush x-shampoo gate'],
    ['Exam: notes and messages', 'تدريب الامتحان: لافتات ورسايل قصيرة', 'x-write-down x-make-sure notice x-pick-up anybody sheet'],
  ]],
  ['حكايات زمان (Stories from the past)', 1, [
    ['What did you do at the weekend?', 'الماضي المنتظم، ونطق ed', 'past x-afterwards fortunately unfortunately sadly x-picnic rest rest-2 celebrate wait'],
    ['I caught the wrong bus', 'الماضي الشاذ: أشهر الأفعال', 'catch throw hide hit hold feed lost x-fall-over x-come-back x-get-back'],
    ['When I was a kid', 'there was و could و used to', 'used-to memory x-playground x-comic cartoon joke laughter little alone'],
    ['Who was she?', 'قصة حياة: أسئلة الماضي بـ Wh', 'death king queen president hero soldier army war peace fight kill prison lead leader'],
    ['First, we got lost', 'ترتيب الحكاية: first و then و finally', 'first firstly second secondly finally last x-first-of-all suddenly after before following x-till step'],
    ['He told me a secret', 'say ولا tell، وتحكي اللي اتقال', 'secret mention thought promise reporter report'],
    ['Exam: tell a story', 'تدريب الامتحان: قصة على ٣ صور', 'ending scene fiction novel author'],
  ]],
  ['الشرا واللبس (Shopping and clothes)', 1, [
    ["I'm looking for a jumper", 'الهدوم، و one و ones', 'clothing x-blouse x-jumper x-hoodie x-cap x-glove x-scarf x-raincoat x-shorts x-tights belt pants sock x-shop-assistant x-look-for x-swimsuit'],
    ["It's too tight", 'المقاس: too و enough', 'x-try-on fit suit tie size square thick narrow wide fashion x-striped pattern uniform stupid'],
    ['This one is cheaper', 'المقارنة: er و more و better و worse', 'better worse less quality average ordinary lovely top bottom x-look-at variety separate'],
    ['What is it made of?', 'الخامات والهدايا، و give me ولا give it to me', 'material gold silver wooden x-wool soft stone jewellery x-bracelet x-necklace x-earring ring gift case x-golden x-sunglasses x-handbag x-perfume x-make-up light-2'],
    ["Is there a discount?", 'الفلوس والأسعار والنسب', 'x-discount x-half-price x-for-sale save earn borrow lend pay x-wallet x-purse per-cent-noun rate amount count billion'],
    ["I'd like to return this", 'ترجيع حاجة وشكوى مهذبة', 'complain replace condition hole x-give-back x-bring-back refuse choice'],
    ['Add to basket', 'الشرا أونلاين: الطلب والتوصيل', 'available x-deliver x-pharmacy mail item option x-bookshop x-department-store review advertise advertisement advertising'],
    ['Exam: shopping and prices', 'تدريب الامتحان: نصوص الشرا والأرقام', 'advantage figure quantity exact exactly'],
  ]],
  ['الأكل والطبخ (Food and cooking)', 1, [
    ["There isn't much left", 'الكميات: much و many و a few و a little', 'least bit can several none x-slice x-mug bowl jam x-all-sorts-of x-various all half contain'],
    ['Fruit, vegetables and more', 'أصناف الأكل، و the ولا من غيرها', 'bean beef lemon nut x-garlic x-mushroom x-pasta x-pear x-grape x-mango x-melon x-strawberry x-honey x-cereal x-steak x-omelette biscuit chip x-chips x-cookie x-candy fresh'],
    ['Mix it and bake it', 'الوصفة: الأوامر والترتيب', 'recipe x-ingredient boil x-boiled x-fried x-grilled x-roast x-bake x-mix oven sauce x-toast cover'],
    ['Are you ready to order?', 'المطعم: تطلب وتسأل وتختار', 'chef cook dessert x-main-course x-mineral-water x-curry x-burger serve recommend x-tasty reception'],
    ['The soup is cold', 'شكوى في المطعم، و would you mind', 'awful mind badly completely x-horrible x-bother'],
    ['The best food in town', 'الأحسن والأسوأ: est و most', 'best worst excellent brilliant x-awesome prize x-barbecue x-snack x-fast-food'],
    ['Exam: food and restaurants', 'تدريب الامتحان: إيميل فيه فراغات وملاحظات من تسجيل', 'instead instead-of including included either'],
  ]],
  ['المدينة والأماكن (Town and places)', 2, [
    ['Go along the river', 'وصف الطريق: along و across و past و towards', 'along towards straight corner cross bridge x-crossing x-roundabout onto forward direction direct'],
    ['Buildings and places', 'مباني ومحلات، وأسامي من كلمتين', 'castle church palace tower gallery x-shopping-centre x-city-centre x-car-park x-sports-centre x-swimming-pool x-bus-station x-opera x-exhibition architecture architect parking roof'],
    ["It's as big as Cairo", 'المقارنة بـ as … as، ووصف مدينة', 'as ancient low high huge enormous crowd crowded lifestyle population community among although'],
    ['Outside the main entrance', 'جوه وبره وفوق: مكان الحاجة بالظبط', 'inside outside x-entrance x-exit between middle side x-beside ground stage x-indoors x-outdoors nowhere everywhere somewhere anywhere close closed'],
    ['In the countryside', 'الريف والمنطقة: north of و on the coast', 'x-countryside coast region valley farm farming further distance x-out-of state'],
    ['What is your town like?', 'تقارن بلدين وتقول رأيك بأسباب', 'noise noisy tradition traditional national general especially major flat bright'],
    ['Exam: maps and places', 'تدريب الامتحان: خرايط ونص طويل', 'particular site survey'],
  ]],
  ['حصل إيه؟ (What happened?)', 2, [
    ['I was sleeping', 'كان بيحصل: was و were + ing', 'sleep dream while dark moon star smile voice run'],
    ['When the lights went out', 'حاجة قطعت حاجة: when و while', 'shake disappear touch shout immediately electronic'],
    ['She spoke quietly', 'الحال: ly والشواذ، وإزاي عمل كده', 'quietly loudly slowly easily happily clearly carefully correctly differently speed rather manner behave behaviour good'],
    ['There was an accident', 'الحوادث والبوليس', 'injury thief attack gun crime criminal detective evidence vehicle lorry truck danger safe'],
    ['What was the weather doing?', 'الجو زمان، ونشرة الجو', 'x-cloudy cloud x-thunderstorm temperature degree rise blow climate extreme extremely reach likely'],
    ['Suddenly, everything stopped', 'تكتب حكاية فيها جو ومفاجأة', 'surprise fear strange missing search spider x-hurry react'],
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
    ['Exam: travel messages', 'تدريب الامتحان: إعلانات وإيميل سفر', 'suggest suggestion response respond'],
  ]],
  ['تجارب (Experiences)', 2, [
    ['Have you ever been to London?', 'المضارع التام: ever و never، و been ولا gone', 'experience adventure x-explore desert hike incredible chance have'],
    ["I've lost my keys!", 'حاجة حصلت ونتيجتها دلوقتي', 'already yet recent recently x-find-out realize recognize home'],
    ["I've just finished", 'just و already و yet', 'finish start progress whole'],
    ['How long have you lived here?', 'for و since', 'since continue develop exist later'],
    ["I've seen it. I saw it last night", 'التام ولا الماضي؟', 'actually movement sense'],
    ['Good news!', 'أخبار ومباركة ومواساة', 'wedding marry luck lucky succeed successful x-excuse x-shame x-pity wish hope fall present'],
    ['Exam: experiences', 'تدريب الامتحان: كلام ومقابلة عن تجاربك', 'opportunity achieve award'],
  ]],
  ['الصحة (Health)', 2, [
    ['Where does it hurt?', 'الجسم والألم عند الدكتور', 'ankle knee bone brain heart patient illness disease virus medical weak act'],
    ['You should rest', 'النصيحة: should و why don’t you', 'avoid stress affect effect benefit tip'],
    ['You must wear a helmet', 'must و mustn’t و have to', 'necessary protect smoke smoking cigarette drug prevent'],
    ["You don't have to, but you can", 'don’t have to و needn’t و need to', 'need allow neither'],
    ["If you exercise, you'll feel better", 'الشرط الأول: if + مضارع، و will', 'energy x-get-fit x-work-out physical level increase reduce active jump'],
    ['An emergency', 'الطوارئ والتليفون: تبلّغ وتساعد', 'x-look-out x-look-after care alive'],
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
    ['Exam: work and study', 'تدريب الامتحان: كلام دقيقة وإيميل رسمي', 'organization individual'],
  ]],
  ['التكنولوجيا والإعلام (Technology and media)', 2, [
    ['My phone has died', 'الموبايل والكمبيوتر: مشكلة وحل', 'smartphone mobile laptop screen x-battery x-keyboard printer print device x-file x-folder x-click x-password x-upload download app'],
    ['If you press this, it starts', 'الشرط الصفري، وتعليمات جهاز', 'connect connected control system digital tool equipment method simple use pocket'],
    ['It is made in China', 'المبني للمجهول في المضارع', 'produce industry factory process provide invent invention discover discovery structure'],
    ['We might live on the moon', 'may و might و will: تتوقع المستقبل', 'future predict possibility x-possibly perhaps impossible technology planet earth power human might number'],
    ['Share and follow', 'السوشيال ميديا والإنترنت', 'x-social-media social x-wifi x-web-page web link network user comment x-contact x-text-message x-selfie image media greet'],
    ['In the news', 'الأخبار: that وراي عرفت وفاكر', 'publish record source international government celebrity x-take-part audio according-to photograph'],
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
    ['Exam: free time', 'تدريب الامتحان: نقاش على صور', 'x-photography x-headphones recording talk look'],
  ]],
  ['الطبيعة والعالم (Nature and the world)', 3, [
    ['The longest river in the world', 'الجغرافيا والأرقام الكبيرة', 'continent x-rainforest forest rock nature sky wild x-wildlife'],
    ['Wild animals', 'الحيوانات، وجملة فيها that و where', 'monkey bear frog x-creature x-dolphin x-whale x-shark x-bee x-butterfly x-duck x-donkey x-goat x-camel x-rabbit x-zoo x-extinct'],
    ['It was built in 1869', 'المبني للمجهول في الماضي: مين عمل إيه', 'based column symbol united pass wave'],
    ["Let's save energy", 'البيئة: اقتراحات ونتايج', 'environment pollution recycle plant pick charity society alternative purpose'],
    ['We say it differently', 'لغات وعادات: تشرح كلمة متعرفهاش', 'communicate express expression understanding pronounce speaker speech sort shape listener'],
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
act:describing-and-narrating-describing-people-looks-and-character | 1.1
theme:personal-identification-character-and-feelings | 1.1
cefr:169 | 1.1
notion:dimensions-size-and-length-foot-inch-mile-kilometre | 1.2
theme:personal-identification-personal-appearance | 1.2
grammar:adjectives-and-adverbs-order-of-adjectives | 1.2
group:measures-height-weight-length-distance-speed-temperature | 1.2
cefr:255 | 1.2
grammar:present-present-simple-habits-facts-systems-and-processes | 1.3
grammar:present-verbs-not-used-in-the-continuous-form-know-like-want | 1.3
grammar:present-present-continuous-now-and-for-a-limited-time | 1.3
grammar:present-present-simple-or-present-continuous | 1.3
act:emotions-expressing-pleasure-and-displeasure | 1.4
act:emotions-expressing-worry-and-fear | 1.4
act:emotions-asking-about-and-describing-feelings | 1.4
theme:personal-identification-likes-and-dislikes | 1.4
grammar:adjectives-and-adverbs-ed-and-ing-adjectives-bored-boring | 1.4
grammar:adjectives-and-adverbs-very-really-quite-rather-almost | 1.4
cefr:441 | 1.4
cefr:447 | 1.4
notion:relations-possession-mine-whose-of-mine | 1.5
theme:personal-identification-marital-status-and-family | 1.5
grammar:nouns-and-articles-possessive-s-and-s-a-friend-of-mine | 1.5
grammar:pronouns-object-pronouns | 1.5
grammar:pronouns-possessive-pronouns-and-whose | 1.5
act:factual-information-asking-for-confirmation-with-a-question-tag-its-cold-isnt-it | 1.6
act:moral-attitudes-paying-compliments | 1.6
act:socialising-greeting-people-you-know-and-people-you-dont | 1.6
act:socialising-introducing-people-and-reacting-how-do-you-do-pleased-to-meet-you | 1.6
act:socialising-taking-leave-ill-see-you-its-been-nice-talking-to-you | 1.6
act:socialising-small-talk-about-the-weather-work-and-the-weekend | 1.6
act:structuring-discourse-opening-a-conversation | 1.6
act:structuring-discourse-closing-a-conversation-well-its-been-nice-talking-with-you | 1.6
theme:relations-with-other-people-social-life-friends | 1.6
grammar:sentences-and-clauses-question-tags | 1.6
grammar:sentences-and-clauses-short-questions-and-short-answers | 1.6
pron:8 | 1.6
cefr:117 | 1.6
cefr:417 | 1.6
cefr:438 | 1.6
cefr:440 | 1.6
cefr:443 | 1.6
cefr:444 | 1.6
cefr:718 | 1.6
cefr:719 | 1.6
cefr:1245 | 1.6
cefr:1270 | 1.6
cefr:1271 | 1.6
theme:personal-identification-personal-data-name-age-address-date-and-place-of-birth | 1.7
theme:personal-identification-nationality-and-origin | 1.7
cefr:231 | 1.7
cefr:571 | 1.7
cefr:643 | 1.7
cefr:1147 | 1.7
act:describing-and-narrating-describing-habits-and-routines | 2.1
notion:time-points-and-divisions-of-time-midnight-century-half-an-hour | 2.1
notion:time-frequency-daily-weekly-twice-a-month | 2.1
theme:daily-life-at-home | 2.1
grammar:adjectives-and-adverbs-adverbs-of-frequency-and-their-place | 2.1
grammar:adjectives-and-adverbs-adverbial-phrases-of-time-place-and-frequency-and-word-order | 2.1
grammar:prepositions-prepositions-of-time | 2.1
group:dates-and-time-frequency-once-twice-three-times-a-week-daily-weekly-monthly | 2.1
cefr:563 | 2.1
notion:quality-cleanness | 2.2
group:collocations-make-do-have-take-and-get-which-verb-with-which-noun | 2.2
theme:house-home-and-environment-accommodation-rooms | 2.3
theme:house-home-and-environment-furniture-bedclothes | 2.3
act:getting-things-done-offering-help-shall-i-can-i-ill | 2.4
grammar:pronouns-reflexive-pronouns-myself-yourself | 2.4
cefr:445 | 2.4
cefr:1099 | 2.4
theme:house-home-and-environment-services-electricity-gas-heating-water | 2.5
grammar:verb-patterns-common-phrasal-verbs | 2.5
pron:3 | 2.5
theme:house-home-and-environment-amenities | 2.6
theme:health-and-body-care-hygiene | 2.6
theme:shopping-household-articles | 2.6
cefr:477 | 2.6
cefr:620 | 2.7
cefr:659 | 2.7
cefr:849 | 2.7
notion:time-past-reference-last-year-two-days-ago | 3.1
grammar:past-past-simple-regular-and-common-irregular-verbs | 3.1
pron:1 | 3.1
cefr:250 | 3.1
cefr:340 | 3.1
cefr:344 | 3.1
cefr:564 | 3.1
act:describing-and-narrating-describing-states-in-the-past | 3.3
act:attitudes-ability-certainty-obligation-permission-expressing-ability-in-the-past-could-couldnt | 3.3
notion:existence-existence-in-the-past-there-was-there-were | 3.3
grammar:past-there-was-there-were | 3.3
grammar:past-used-to-to-recognise | 3.3
grammar:modals-could-and-couldnt-ability-in-the-past | 3.3
notion:quality-normality-and-strangeness-usual-strange | 3.4
grammar:past-past-simple-questions-and-negatives-wh-questions-in-the-past | 3.4
grammar:sentences-and-clauses-questions-what-time-how-often-why-which-whose-what-noun | 3.4
group:dates-and-time-years-and-centuries | 3.4
cefr:200 | 3.4
cefr:202 | 3.4
cefr:343 | 3.4
cefr:572 | 3.4
act:describing-and-narrating-telling-a-simple-story-in-the-past | 3.5
act:structuring-discourse-enumerating-first-then-finally | 3.5
notion:time-posteriority-after-afterwards-later | 3.5
grammar:sentences-and-clauses-sequence-words-in-a-story-first-then-after-that-finally | 3.5
cefr:248 | 3.5
cefr:1291 | 3.5
cefr:1307 | 3.5
act:factual-information-reporting-what-people-say-he-says-that-she-told-me | 3.6
notion:mental-expression-to-say-to-tell-to-speak-to-talk-to-ask-to-forbid-to-thank | 3.6
grammar:verb-patterns-say-and-tell | 3.6
cefr:104 | 3.7
cefr:198 | 3.7
cefr:201 | 3.7
cefr:919 | 3.7
notion:quality-colour-with-light-and-dark | 4.1
notion:pointing-and-replacing-words-one-and-ones | 4.1
theme:shopping-clothes-fashion | 4.1
grammar:pronouns-one-and-ones | 4.1
cefr:11 | 4.1
cefr:388 | 4.1
cefr:538 | 4.1
cefr:706 | 4.1
notion:quantity-degree-almost-quite-rather-much-too-enough | 4.2
notion:quality-shape-round-square | 4.2
notion:quality-adequacy-and-acceptability-enough-all-right | 4.2
grammar:adjectives-and-adverbs-too-and-enough | 4.2
act:describing-and-narrating-comparing-people-places-and-things | 4.3
notion:relations-comparison-like-er-than | 4.3
grammar:adjectives-and-adverbs-comparative-adjectives-and-than | 4.3
cefr:252 | 4.3
cefr:286 | 4.3
cefr:473 | 4.3
act:describing-and-narrating-describing-things-size-shape-material-use | 4.4
notion:quality-material-made-of-wood-gold-silver-leather-plastic-wool | 4.4
notion:relations-indirect-object-she-gave-me-she-gave-it-to | 4.4
notion:relations-instrument-and-benefit-with-a-knife-for-my-mother | 4.4
grammar:verb-patterns-verbs-with-two-objects-give-send-show | 4.4
notion:quality-price-and-value | 4.5
theme:shopping-shopping-facilities | 4.5
theme:shopping-prices-money-and-paying | 4.5
group:numbers-percent-decimals-and-prices | 4.5
cefr:542 | 4.5
act:factual-information-correcting-a-positive-and-a-negative-statement | 4.6
act:attitudes-agreement-and-knowledge-contradicting-someone | 4.6
act:getting-things-done-complaining-that-something-is-wrong | 4.6
notion:quality-correctness-right-wrong | 4.6
notion:existence-availability | 4.7
theme:shopping-online-shopping-returning-things | 4.7
cefr:75 | 4.7
cefr:120 | 4.7
cefr:137 | 4.7
cefr:703 | 4.7
cefr:705 | 4.7
notion:quantity-quantity-all-most-half-a-few-a-little-none-enough | 5.1
notion:quantity-containers-and-pieces | 5.1
notion:quality-full-empty-to-fill | 5.1
notion:relations-inclusion-and-exclusion-with-without-only-also-too | 5.1
grammar:nouns-and-articles-countable-and-uncountable-nouns-with-some-and-any | 5.1
grammar:nouns-and-articles-much-many-a-lot-of-a-few-a-little | 5.1
grammar:nouns-and-articles-all-most-none-both-every-each-other-another | 5.1
cefr:541 | 5.1
theme:shopping-foodstuffs | 5.2
theme:food-and-drink-types-of-food-and-drink | 5.2
grammar:nouns-and-articles-a-the-or-no-article | 5.2
pron:9 | 5.2
cefr:1199 | 5.2
act:getting-things-done-giving-instructions | 5.3
notion:dimensions-weight-and-volume-gram-kilo-pound-litre-pint | 5.3
theme:food-and-drink-recipes-and-cooking | 5.3
grammar:verb-patterns-imperatives-positive-and-negative | 5.3
cefr:59 | 5.3
cefr:185 | 5.3
cefr:516 | 5.3
cefr:519 | 5.3
cefr:969 | 5.3
cefr:1116 | 5.3
act:attitudes-wants-plans-and-preferences-making-a-decision-at-the-moment-of-speaking-ill-have | 5.4
act:socialising-attracting-attention | 5.4
theme:food-and-drink-eating-and-drinking-out | 5.4
cefr:543 | 5.4
cefr:1165 | 5.4
act:emotions-expressing-satisfaction-and-dissatisfaction | 5.5
act:getting-things-done-polite-requests-could-you-would-you-mind-will-you | 5.5
grammar:modals-would-polite-requests-and-would-like | 5.5
cefr:544 | 5.5
act:moral-attitudes-expressing-approval-and-appreciation | 5.6
notion:quality-taste-smell-and-touch-hard-soft-strong | 5.6
notion:quality-quality-bad-worse-worst-good-better-best | 5.6
grammar:adjectives-and-adverbs-superlative-adjectives | 5.6
group:word-building-adjectives-with-ful-less-and-y-helpful-useless-cloudy | 5.6
pron:13 | 5.6
cefr:77 | 5.7
notion:space-motion-to-leave-to-hurry-to-pass-to-lie-down | 6.1
notion:space-direction-across-through-past-along-towards | 6.1
theme:places-asking-the-way-and-giving-directions | 6.1
grammar:prepositions-prepositions-of-movement | 6.1
cefr:62 | 6.1
cefr:271 | 6.1
cefr:566 | 6.1
cefr:570 | 6.1
cefr:1218 | 6.1
theme:places-buildings-and-places-in-town | 6.2
grammar:nouns-and-articles-the-with-superlatives-and-the-with-places | 6.2
grammar:nouns-and-articles-compound-nouns-and-noun-phrases | 6.2
group:word-building-compound-nouns-washing-machine-car-park | 6.2
pron:6 | 6.2
notion:relations-equality-and-difference-the-same-as-different-from-else-other | 6.3
grammar:adjectives-and-adverbs-as-as-and-not-as-as | 6.3
pron:14 | 6.3
cefr:1200 | 6.3
notion:space-location-inside-outside-everywhere-nowhere-the-north-of | 6.4
notion:space-relative-position-against-among-at-the-end-of-in-the-centre-of-opposite | 6.4
grammar:prepositions-prepositions-of-place | 6.4
notion:space-distance-away-far-from | 6.5
theme:house-home-and-environment-the-region-town-country-hills-rivers-sea | 6.5
act:factual-information-giving-reasons-causes-and-results-because-so-then | 6.6
act:describing-and-narrating-describing-places-and-the-region-you-live-in | 6.6
act:attitudes-agreement-and-knowledge-expressing-opinions-and-giving-reasons | 6.6
notion:relations-cause-effect-and-reason-because-so | 6.6
grammar:sentences-and-clauses-conjunctions-and-but-or-and-word-order | 6.6
grammar:sentences-and-clauses-because-and-so | 6.6
cefr:165 | 6.6
cefr:249 | 6.6
cefr:321 | 6.6
cefr:339 | 6.6
cefr:1308 | 6.6
notion:time-past-continuous-for-what-was-happening | 7.1
notion:quality-sight-and-hearing-to-look-to-look-at-to-hear-noise-loud | 7.1
grammar:past-past-continuous | 7.1
pron:2 | 7.1
pron:4 | 7.1
notion:time-sequence-and-simultaneity-first-then-at-the-same-time-while | 7.2
grammar:past-past-simple-and-past-continuous-together-when-while | 7.2
grammar:sentences-and-clauses-when-before-after-and-while | 7.2
act:factual-information-describing-how-something-is-done-in-this-way-like-this-with | 7.3
notion:time-speed-kilometres-an-hour | 7.3
notion:relations-manner-badly-fast-hard-quickly-like-this | 7.3
theme:relations-with-other-people-behaviour | 7.3
grammar:adjectives-and-adverbs-adverbs-of-manner-regular-and-irregular | 7.3
grammar:adjectives-and-adverbs-comparative-and-superlative-adverbs-better-faster | 7.3
group:word-building-adverbs-with-ly-careful-carefully | 7.3
theme:health-and-body-care-ailments-accidents | 7.4
notion:dimensions-temperature-and-degrees | 7.5
notion:quality-wet-dry-light-dark | 7.5
notion:pointing-and-replacing-words-it-for-weather-time-and-distance | 7.5
theme:weather-weather-conditions-and-the-weather-forecast | 7.5
grammar:pronouns-it-and-there-as-subjects | 7.5
pron:12 | 7.5
cefr:78 | 7.5
cefr:794 | 7.5
notion:existence-occurrence-to-happen | 7.6
notion:time-change-to-become-suddenly | 7.6
cefr:79 | 7.6
cefr:341 | 7.6
cefr:345 | 7.6
act:attitudes-wants-plans-and-preferences-expressing-intention-im-going-to-ill | 8.1
notion:time-the-day-before-yesterday-the-day-after-tomorrow-ago | 8.1
notion:time-future-reference-soon-in-two-weeks-next-month | 8.1
theme:travel-holidays | 8.1
grammar:future-going-to-for-plans-and-predictions | 8.1
grammar:future-present-continuous-for-arrangements | 8.1
grammar:future-going-to-will-or-present-continuous | 8.1
cefr:251 | 8.1
cefr:257 | 8.1
cefr:565 | 8.1
notion:time-reference-without-time-focus-present-simple | 8.2
notion:time-delay-late-delay-delayed | 8.2
notion:time-beginning-and-ending-to-begin-to-end-to-stop-from-to | 8.2
theme:travel-public-transport | 8.2
grammar:present-present-simple-with-future-meaning-timetables | 8.2
grammar:prepositions-prepositional-phrases-by-car-on-holiday-for-sale | 8.2
group:collocations-phrasal-verbs-by-situation-get-on-take-off-turn-down-look-after | 8.2
cefr:60 | 8.2
cefr:63 | 8.2
cefr:138 | 8.2
cefr:539 | 8.2
theme:travel-luggage | 8.3
theme:travel-documents | 8.3
cefr:10 | 8.3
cefr:294 | 8.3
cefr:1114 | 8.3
act:attitudes-wants-plans-and-preferences-making-promises | 8.4
notion:space-carrying-and-sending-to-bring-to-carry-to-follow-to-push-to-pull | 8.4
grammar:future-will-for-decisions-offers-promises-and-predictions | 8.4
grammar:future-shall-for-offers-and-suggestions | 8.4
theme:travel-accommodation | 8.5
cefr:409 | 8.5
cefr:535 | 8.5
cefr:1146 | 8.5
cefr:1166 | 8.5
notion:relations-purpose-to-verb-for | 8.6
grammar:verb-patterns-to-infinitive-for-purpose | 8.6
cefr:48 | 8.6
cefr:136 | 8.6
cefr:166 | 8.6
cefr:537 | 8.6
cefr:567 | 8.6
act:attitudes-agreement-and-knowledge-asking-and-saying-whether-you-know-do-you-know-i-dont-know | 8.7
theme:travel-private-transport | 8.7
theme:travel-traffic | 8.7
theme:travel-signs-and-notices | 8.7
theme:services-petrol-station | 8.7
group:british-and-american-english-british-and-american-words-lift-elevator-petrol-gas-rubbish-trash | 8.7
cefr:642 | 8.8
notion:time-repetition-again-several-times-once | 9.1
grammar:present-perfect-present-perfect-form-and-past-participles | 9.1
grammar:present-perfect-present-perfect-with-ever-and-never | 9.1
grammar:present-perfect-been-or-gone | 9.1
notion:time-anteriority-already-yet-before | 9.2
notion:time-present-perfect-the-past-that-matters-now | 9.2
act:describing-and-narrating-talking-about-recent-activities-and-completed-actions | 9.3
grammar:present-perfect-present-perfect-with-just-already-and-yet | 9.3
grammar:adjectives-and-adverbs-already-just-yet-still-ago | 9.3
notion:existence-making-and-becoming-to-make-to-become | 9.4
notion:time-duration-for-since-during-until-to-take | 9.4
grammar:present-perfect-present-perfect-with-for-and-since | 9.4
grammar:present-perfect-present-perfect-or-past-simple | 9.5
act:attitudes-wants-plans-and-preferences-expressing-wishes-wants-and-needs | 9.6
act:emotions-expressing-hope-i-hope-so-i-hope-that | 9.6
act:emotions-expressing-disappointment-what-a-pity | 9.6
act:emotions-expressing-surprise-and-interest | 9.6
act:emotions-sympathising-im-sorry-to-hear-that | 9.6
act:moral-attitudes-expressing-regret-im-sorry-if-its-a-great-pity | 9.6
act:socialising-congratulating-and-giving-good-wishes | 9.6
act:socialising-proposing-a-toast-heres-to | 9.6
cefr:119 | 9.6
cefr:644 | 9.6
cefr:646 | 9.6
cefr:1100 | 9.6
cefr:1244 | 9.6
notion:quality-physical-condition-broken-dead-well | 10.1
theme:health-and-body-care-parts-of-the-body | 10.1
theme:health-and-body-care-personal-comfort | 10.1
theme:health-and-body-care-medical-services | 10.1
theme:health-and-body-care-insurance | 10.1
cefr:545 | 10.1
cefr:596 | 10.1
cefr:598 | 10.1
act:getting-things-done-advising-you-should-why-dont-you | 10.2
grammar:modals-should-and-shouldnt-advice | 10.2
act:attitudes-ability-certainty-obligation-permission-expressing-obligation-must-have-to-have-got-to-need-to | 10.3
grammar:modals-must-and-mustnt-obligation-and-prohibition | 10.3
cefr:184 | 10.3
act:attitudes-ability-certainty-obligation-permission-saying-something-is-not-necessary-dont-have-to-neednt | 10.4
notion:quality-importance | 10.4
grammar:modals-need-to-neednt-and-dont-have-to | 10.4
notion:relations-condition-if | 10.5
theme:health-and-body-care-exercise-and-healthy-food | 10.5
grammar:sentences-and-clauses-first-conditional | 10.5
act:getting-things-done-warning-look-out-be-careful-mind | 10.6
act:getting-things-done-asking-for-help | 10.6
theme:services-hospital-surgery | 10.6
theme:services-emergency | 10.6
theme:personal-identification-occupation | 11.1
group:word-building-people-with-er-or-ist-and-ian-designer-director-scientist-musician | 11.1
pron:5 | 11.1
cefr:569 | 11.1
cefr:1192 | 11.1
cefr:1209 | 11.1
theme:daily-life-at-work | 11.2
grammar:verb-patterns-verb-to-infinitive-want-hope-decide-need | 11.2
grammar:verb-patterns-verb-ing-enjoy-like-finish-go | 11.2
pron:10 | 11.2
theme:personal-identification-education | 11.3
grammar:verb-patterns-ing-after-prepositions | 11.3
grammar:prepositions-adjective-preposition-good-at-interested-in-afraid-of | 11.3
grammar:prepositions-verb-preposition-listen-to-wait-for-look-at | 11.3
cefr:256 | 11.3
grammar:modals-have-to-and-have-got-to | 11.4
cefr:500 | 11.4
cefr:501 | 11.4
cefr:502 | 11.4
cefr:568 | 11.4
act:structuring-discourse-letter-or-email-opening-and-closing-formal-and-informal | 11.5
theme:relations-with-other-people-correspondence | 11.5
cefr:118 | 11.5
cefr:222 | 11.5
act:describing-and-narrating-describing-education-and-work-experience | 11.6
grammar:nouns-and-articles-abstract-nouns | 11.6
cefr:254 | 11.6
cefr:342 | 11.6
cefr:595 | 11.6
cefr:597 | 11.6
theme:daily-life-at-school-and-university | 11.7
cefr:103 | 11.7
cefr:168 | 11.8
theme:technology-phones-computers-and-the-internet | 12.1
notion:quality-ease-and-difficulty | 12.2
grammar:verb-patterns-infinitive-after-adjectives-easy-to-use | 12.2
grammar:sentences-and-clauses-zero-conditional | 12.2
cefr:47 | 12.2
cefr:181 | 12.2
cefr:182 | 12.2
cefr:183 | 12.2
cefr:518 | 12.2
cefr:704 | 12.2
cefr:707 | 12.2
act:attitudes-ability-certainty-obligation-permission-expressing-possibility-may-might-perhaps-probably | 12.4
act:attitudes-wants-plans-and-preferences-making-predictions | 12.4
grammar:modals-may-and-might-possibility | 12.4
grammar:modals-possibly-probably-perhaps | 12.4
theme:free-time-entertainment-internet-and-social-media | 12.5
cefr:679 | 12.5
cefr:680 | 12.5
cefr:681 | 12.5
cefr:682 | 12.5
cefr:683 | 12.5
notion:mental-reflection-to-believe-to-hope-to-wonder-to-be-sure-to-think | 12.6
theme:free-time-entertainment-press-and-news | 12.6
grammar:sentences-and-clauses-that-clauses-after-think-know-hope-be-sure | 12.6
cefr:92 | 12.6
cefr:94 | 12.6
cefr:162 | 12.6
cefr:163 | 12.6
cefr:167 | 12.6
cefr:203 | 12.6
cefr:220 | 12.6
cefr:829 | 12.6
cefr:830 | 12.6
cefr:221 | 12.7
cefr:831 | 12.7
theme:free-time-entertainment-hobbies-and-interests | 13.1
grammar:verb-patterns-ing-as-a-subject-or-an-object-swimming-is-fun | 13.1
group:word-building-verb-and-noun-with-one-form-a-walk-to-walk | 13.1
pron:11 | 13.1
cefr:76 | 13.1
notion:pointing-and-replacing-words-relative-pronouns-who-which-that-where | 13.2
theme:free-time-entertainment-sports | 13.2
grammar:sentences-and-clauses-relative-clauses-with-who-which-that-and-where | 13.2
pron:7 | 13.2
cefr:1208 | 13.2
act:attitudes-wants-plans-and-preferences-expressing-preference-i-prefer-id-rather-than | 13.3
act:attitudes-wants-plans-and-preferences-enquiring-about-preference-would-you-prefer-which-do-you-like-best | 13.3
act:moral-attitudes-expressing-indifference-i-dont-mind-it-doesnt-matter | 13.3
theme:free-time-entertainment-leisure | 13.3
cefr:448 | 13.3
act:attitudes-agreement-and-knowledge-agreeing-thats-right-of-course-certainly-so-do-i | 13.4
act:attitudes-agreement-and-knowledge-disagreeing-politely-i-dont-agree-i-dont-think-so-certainly-not | 13.4
act:attitudes-agreement-and-knowledge-enquiring-about-agreement-do-you-agree-dont-you-think-so | 13.4
act:attitudes-ability-certainty-obligation-permission-saying-how-certain-you-are-im-sure-im-certain-i-suppose-i-believe | 13.4
act:attitudes-ability-certainty-obligation-permission-enquiring-how-certain-someone-is-are-you-quite-sure | 13.4
grammar:sentences-and-clauses-so-do-i-neither-do-i-me-too | 13.4
cefr:26 | 13.4
cefr:27 | 13.4
cefr:472 | 13.4
cefr:476 | 13.4
cefr:983 | 13.4
cefr:1027 | 13.4
act:emotions-expressing-likes-and-dislikes-with-reasons | 13.5
theme:free-time-entertainment-television-film-theatre-music | 13.5
theme:free-time-entertainment-reading | 13.5
cefr:93 | 13.5
cefr:253 | 13.5
cefr:287 | 13.5
cefr:367 | 13.5
cefr:479 | 13.5
cefr:901 | 13.5
cefr:902 | 13.5
cefr:903 | 13.5
act:getting-things-done-suggesting-shall-we-we-could-why-dont-we-what-about | 13.6
act:getting-things-done-responding-to-a-suggestion | 13.6
act:getting-things-done-inviting-and-responding-to-an-invitation | 13.6
act:getting-things-done-declining-politely-im-afraid-i-cant | 13.6
theme:relations-with-other-people-invitations | 13.6
group:word-building-nouns-with-tion-and-ment-invitation-advertisement | 13.6
cefr:28 | 13.6
cefr:161 | 13.6
cefr:410 | 13.6
cefr:446 | 13.6
cefr:474 | 13.6
cefr:475 | 13.6
cefr:478 | 13.6
cefr:517 | 13.6
cefr:610 | 13.6
cefr:645 | 13.6
cefr:954 | 13.6
cefr:1246 | 13.6
act:attitudes-agreement-and-knowledge-denying-something-never-nobody-nothing | 13.7
notion:pointing-and-replacing-words-somebody-anybody-nobody-everything-nothing | 13.7
grammar:pronouns-some-any-no-and-every-words | 13.7
cefr:164 | 13.8
cefr:934 | 13.8
cefr:935 | 13.8
notion:quantity-numbers-up-to-four-digits-and-large-numbers | 14.1
notion:quantity-ordinal-numbers-up-to-two-digits | 14.1
theme:travel-geography-countries-continents-sights | 14.1
group:numbers-cardinal-numbers-to-one-thousand-and-above-thousands-a-million-a-billion | 14.1
group:numbers-ordinal-numbers-up-to-a-hundredth | 14.1
group:countries-and-continents-more-countries-languages-and-nationalities | 14.1
group:countries-and-continents-the-continents-north-south-east-west | 14.1
group:measures-british-and-american-measures-miles-feet-pounds | 14.1
theme:house-home-and-environment-flora-and-fauna | 14.2
cefr:199 | 14.2
notion:relations-agent-by-and-the-passive-it-was-built-by | 14.3
grammar:verb-patterns-the-passive-present-and-past-simple | 14.3
grammar:prepositions-by-with-and-without | 14.3
theme:house-home-and-environment-the-environment-recycling-pollution-saving-energy | 14.4
act:structuring-discourse-helping-others-to-express-their-ideas | 14.5
act:structuring-discourse-hesitating-looking-for-words-whats-the-word-for-it | 14.5
act:structuring-discourse-correcting-oneself | 14.5
act:structuring-discourse-giving-an-example-for-example-like | 14.5
act:repairing-communication-asking-for-clarification-and-meaning-what-does-mean | 14.5
act:repairing-communication-saying-you-dont-know-the-word-and-describing-it | 14.5
theme:personal-identification-religion | 14.5
theme:language-ability-understanding-expression | 14.5
cefr:46 | 14.5
cefr:218 | 14.5
cefr:219 | 14.5
cefr:387 | 14.5
cefr:744 | 14.5
cefr:1000 | 14.5
cefr:1101 | 14.5
cefr:1102 | 14.5
cefr:1133 | 14.5
cefr:1134 | 14.5
cefr:1135 | 14.5
cefr:1292 | 14.5
cefr:310 | 14.6
cefr:311 | 14.6
cefr:366 | 14.6
cefr:847 | 14.6
cefr:883 | 14.6
act:structuring-discourse-summing-up-so | 14.6
act:attitudes-ability-certainty-obligation-permission-seeking-permission-may-i-do-you-mind-if | 15.1
act:attitudes-ability-certainty-obligation-permission-giving-and-refusing-permission-with-a-reason | 15.1
grammar:modals-can-and-could-ability-requests-permission | 15.1
grammar:modals-may-permission | 15.1
act:attitudes-ability-certainty-obligation-permission-stating-that-something-is-forbidden-mustnt-not-allowed | 15.2
act:getting-things-done-stating-rules-and-prohibitions | 15.2
cefr:140 | 15.2
cefr:180 | 15.2
cefr:1115 | 15.2
act:structuring-discourse-telephone-opening-asking-for-someone-leaving-a-message | 15.3
act:structuring-discourse-telephone-calling-back | 15.3
act:repairing-communication-signalling-non-understanding-i-didnt-understand-that | 15.3
act:repairing-communication-asking-for-overall-repetition-can-you-say-that-again-please | 15.3
act:repairing-communication-asking-for-partial-repetition-sorry-when | 15.3
act:repairing-communication-asking-for-confirmation-of-understanding-did-you-say | 15.3
act:repairing-communication-asking-for-spelling-and-for-something-to-be-written-down | 15.3
act:repairing-communication-asking-a-speaker-to-slow-down | 15.3
theme:services-telephone | 15.3
cefr:61 | 15.3
cefr:418 | 15.3
cefr:419 | 15.3
cefr:439 | 15.3
cefr:611 | 15.3
cefr:612 | 15.3
cefr:658 | 15.3
cefr:743 | 15.3
cefr:745 | 15.3
cefr:746 | 15.3
cefr:1148 | 15.3
theme:services-post | 15.4
theme:services-bank | 15.4
cefr:536 | 15.4
cefr:540 | 15.4
cefr:561 | 15.4
cefr:660 | 15.4
cefr:1164 | 15.4
theme:services-police | 15.5
theme:services-garage-breakdown | 15.5
cefr:139 | 15.5
act:attitudes-ability-certainty-obligation-permission-saying-you-wonder-i-wonder | 15.6
act:emotions-expressing-gratitude | 15.6
act:moral-attitudes-apologising-and-giving-an-excuse | 15.6
act:moral-attitudes-accepting-an-apology-it-doesnt-matter-never-mind | 15.6
act:getting-things-done-granting-and-refusing-a-request | 15.6
act:getting-things-done-asking-a-favour-and-offering-a-favour | 15.6
act:structuring-discourse-interrupting-politely | 15.6
group:word-building-un-in-im-and-dis-unhappy-informal-impossible-disagree | 15.6
cefr:442 | 15.6
cefr:720 | 15.6
cefr:1243 | 15.6
cefr:1272 | 15.6
act:factual-information-restating-what-has-been-said | 15.7
act:structuring-discourse-showing-that-you-are-following | 15.7
cefr:562 | 15.7
cefr:733 | 15.7
cefr:756 | 15.7
cefr:757 | 15.7
cefr:767 | 15.7
cefr:768 | 15.7
cefr:769 | 15.7
cefr:770 | 15.7
cefr:784 | 15.7
cefr:785 | 15.7
cefr:786 | 15.7
cefr:832 | 15.7
cefr:846 | 15.7
cefr:848 | 15.7
cefr:858 | 15.7
cefr:859 | 15.7
cefr:860 | 15.7
cefr:869 | 15.7
cefr:952 | 15.7
cefr:953 | 15.7
cefr:1010 | 15.7
cefr:1011 | 15.7
cefr:1049 | 15.7
group:british-and-american-english-british-and-american-spelling-colour-color-centre-center | 16.2
cefr:1145 | 16.2
cefr:1176 | 16.2
cefr:1185 | 16.2
exam:key-rw-1 | 16.3
exam:key-rw-2 | 16.3
exam:key-rw-3 | 16.3
exam:key-rw-4 | 16.3
exam:key-rw-5 | 16.3
exam:key-rw-6 | 16.3
exam:key-rw-7 | 16.3
exam:key-marks | 16.3
cefr:1078 | 16.3
exam:key-listening-1 | 16.4
exam:key-listening-2 | 16.4
exam:key-listening-3 | 16.4
exam:key-listening-4 | 16.4
exam:key-listening-5 | 16.4
exam:key-speaking-1 | 16.4
exam:key-speaking-2 | 16.4
cefr:1320 | 16.4
cefr:1330 | 16.4
cefr:1331 | 16.4
exam:pearson-written-1 | 16.5
exam:pearson-written-2 | 16.5
exam:pearson-written-3 | 16.5
exam:pearson-written-4 | 16.5
exam:pearson-written-5 | 16.5
exam:pearson-written-6 | 16.5
exam:pearson-written-7 | 16.5
exam:pearson-written-8 | 16.5
exam:pearson-written-9 | 16.5
exam:pearson-spoken-11 | 16.5
exam:pearson-spoken-12 | 16.5
cefr:1219 | 16.5
exam:languagecert-listening-1 | 16.6
exam:languagecert-listening-2 | 16.6
exam:languagecert-listening-3 | 16.6
exam:languagecert-listening-4 | 16.6
exam:languagecert-reading-1 | 16.6
exam:languagecert-reading-2 | 16.6
exam:languagecert-reading-3 | 16.6
exam:languagecert-reading-4 | 16.6
exam:languagecert-writing-1 | 16.6
exam:languagecert-writing-2 | 16.6
exam:languagecert-speaking-1 | 16.6
exam:languagecert-speaking-2 | 16.6
exam:languagecert-speaking-3 | 16.6
exam:languagecert-speaking-4 | 16.6
exam:languagecert-pass | 16.6
exam:trinity-topic | 16.7
exam:trinity-conversation | 16.7
exam:trinity-phonology | 16.7
exam:trinity-grade-3 | 16.7
cefr:312 | 16.7
cefr:313 | 16.7
cefr:376 | 16.7
cefr:1258 | 16.7
cefr:1259 | 16.7
`;
module.exports = { tab: 'ena2', units, lines };
