// The typed-in inventories of the English A2 syllabus (read by en-a2.js): exam parts, speech acts, notions, themes, grammar.
// Headings, page numbers and our own Arabic summaries only: the references are «all rights reserved».
// A speech act or a notion that A1 already has is here with the wording A2 adds to it (in brackets).
const WAY = { t: 'Waystage specification (Council of Europe, A2), as «Functions and Notions Level 1» by Pearson (V1.1, 2021)', url: 'https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/functions-notions-level-1.pdf' };
const KEY = { t: 'Cambridge English: A2 Key handbook for teachers (2020)', url: 'https://www.cambridgeenglish.org/Images/504505-a2-key-handbook-2020.pdf' };
const KEV = { t: 'Cambridge English: A2 Key and Key for Schools vocabulary list (2025)', url: 'https://www.cambridgeenglish.org/Images/506886-a2-key-2020-vocabulary-list.pdf' };
const PEA = { t: 'Guide to Pearson English International Certificate, Level 1 Elementary (A2)', url: 'https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-l1.pdf' };
const LCW = { t: 'LanguageCert International ESOL: Qualification handbook, Listening, Reading, Writing (ver. 03.6, 2020)', url: 'https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf' };
const LCS = { t: 'LanguageCert International ESOL: Qualification handbook, Speaking (ver. 03.4, 2020)', url: 'https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx' };
const TRI = { t: 'Trinity GESE: Guide for Teachers, Grades 4–6 (Grade 4 = A2.2)', url: 'https://www.trinitycollege.com/resource?id=5649' };
const TR3 = { t: 'Trinity GESE: Guide for Teachers, Initial stage, Grades 1–3 (Grade 3 = A2.1)', url: 'https://www.trinitycollege.com/resource?id=5650' };
const COR = { t: 'British Council / EAQUALS: Core Inventory for General English', url: 'https://www.eaquals.org/wp-content/uploads/EAQUALS_British_Council_Core_Curriculum_April2011.pdf' };
const OXF = { t: 'The Oxford 3000 by CEFR level: A2 (Oxford University Press)', url: 'https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_3000_by_CEFR_level.pdf' };
const CEFRREF = { t: 'CEFR Companion volume (Council of Europe 2020): descriptor spreadsheet', url: 'https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7', doc: 'https://rm.coe.int/16809ea0d4' };

const EXAMS = {
  key: { name: 'Cambridge A2 Key (KET)', ref: KEY, parts: [
    ['rw-1', 'Reading', 'Reading Part 1', '٦ نصوص قصيرة من الحياة (لافتة، رسالة، إيميل): تختار المعنى الصح من ٣ (٦ درجات)', 7],
    ['rw-2', 'Reading', 'Reading Part 2', '٣ نصوص قصيرة على موضوع واحد و ٧ أسئلة: السؤال ده على أنهي نص؟ (٧ درجات)', 7],
    ['rw-3', 'Reading', 'Reading Part 3', 'نص طويل و ٥ أسئلة اختيار من ٣: التفاصيل والفكرة الأساسية (٥ درجات)', 7],
    ['rw-4', 'Reading', 'Reading Part 4', 'نص معلومات فيه ٦ فراغات، والكلمة الصح من ٣ (٦ درجات)', 7],
    ['rw-5', 'Reading', 'Reading Part 5', 'إيميل فيه ٦ فراغات، وتكتب كلمة واحدة من عندك في كل فراغ (٦ درجات)', 7],
    ['rw-6', 'Writing', 'Writing Part 6', 'إيميل أو ملاحظة ٢٥ كلمة أو أكتر، فيها ٣ نقط مطلوبة (١٥ درجة)', 7],
    ['rw-7', 'Writing', 'Writing Part 7', 'قصة قصيرة ٣٥ كلمة أو أكتر على ٣ صور (١٥ درجة)', 7],
    ['listening-1', 'Listening', 'Listening Part 1', '٥ محادثات قصيرة: تختار الصورة الصح من ٣، وكل تسجيل مرتين', 24],
    ['listening-2', 'Listening', 'Listening Part 2', 'حد بيتكلم لوحده، وتكمّل ٥ فراغات في ورقة ملاحظات', 24],
    ['listening-3', 'Listening', 'Listening Part 3', 'محادثة واحدة و ٥ أسئلة اختيار من ٣', 24],
    ['listening-4', 'Listening', 'Listening Part 4', '٥ تسجيلات قصيرة: الفكرة أو الموضوع، واختيار من ٣', 24],
    ['listening-5', 'Listening', 'Listening Part 5', 'محادثة، وتوصّل ٥ حاجات ببعض (كل واحد جاب إيه مثلًا)', 24],
    ['speaking-1', 'Speaking', 'Speaking Part 1', 'الممتحن بيسأل كل واحد عن نفسه، وبعدها عن موضوع يومي (٣ لـ ٤ دقايق)', 37],
    ['speaking-2', 'Speaking', 'Speaking Part 2', 'تتناقش مع المرشح التاني على صور: بتحب إيه ومبتحبش إيه وليه (٥ لـ ٦ دقايق)', 37],
    ['marks', 'Marks', 'Marks and results', 'من ١٢٠ لـ ١٣٩ على Cambridge Scale شهادة A2، ومن ١٤٠ لـ ١٥٠ شهادة بتقول B1، ومن ١٠٠ لـ ١١٩ شهادة A1', 5],
  ] },
  pearson: { name: 'Pearson English International Certificate Level 1 (A2)', ref: PEA, parts: [
    ['written-1', 'Listening', 'Section 1: graphical multiple choice', 'تسمع مرة واحدة وتختار الصورة الصح من ٣ (١٠ درجات)', 9],
    ['written-2', 'Listening', 'Section 2: dictation', 'إملا: تسمع مرتين وتكتب بالحرف (١٠ درجات، ٥ سمع و ٥ كتابة)', 10],
    ['written-3', 'Listening', 'Section 3: note completion', 'متكلمين لوحدهم، وتكمّل ملاحظات كل واحد (١٠ درجات)', 11],
    ['written-4', 'Reading', 'Section 4: gap fill', '٥ نصوص قصيرة، في كل واحد فراغ واختيار من ٣ (٥ درجات)', 12],
    ['written-5', 'Reading', 'Section 5: graphical multiple choice', '٥ نصوص، وتختار الصورة اللي بتوصفها (٥ درجات)', 13],
    ['written-6', 'Reading', 'Section 6: open questions', 'نصين و ٨ أسئلة بإجابات قصيرة من عندك (٨ درجات)', 14],
    ['written-7', 'Reading', 'Section 7: note completion', 'نص، وتكمّل ٧ فراغات في ملاحظات عنه (٧ درجات)', 15],
    ['written-8', 'Writing', 'Section 8: correspondence', 'رد على رسالة مبني على نص Section 7، من ٥٠ لـ ٧٠ كلمة (١٠ درجات)', 16],
    ['written-9', 'Writing', 'Section 9: text from three pictures', 'قصة أو نص من ٨٠ لـ ١٠٠ كلمة على ٣ صور (١٠ درجات)', 18],
    ['spoken-11', 'Speaking', 'Section 11: describe a picture', 'توصف صورة وترد على أسئلة الممتحن (دقيقتين)', 23],
    ['spoken-12', 'Speaking', 'Section 12: role play', 'رول بلاي بكارت مع الممتحن (دقيقة ونص)', 24],
  ] },
  languagecert: { name: 'LanguageCert International ESOL A2 (Access)', ref: LCW, parts: [
    ['listening-1', 'Listening', 'Listening Part 1', '٧ جمل مرتين: الصورة أو الرقم أو الخريطة الصح من ٣، وفي كل جملة معلومتين', 15],
    ['listening-2', 'Listening', 'Listening Part 2', '٧ جمل مرتين: أحسن رد من ٣', 15],
    ['listening-3', 'Listening', 'Listening Part 3', '٦ محادثات قصيرة مرتين: الموضوع، والغرض، والمكان، والإحساس، والرأي', 15],
    ['listening-4', 'Listening', 'Listening Part 4', 'رسالة أو إعلان مرتين: تملا ورقة ملاحظات فيها ٦ خانات', 15],
    ['reading-1', 'Reading', 'Reading Part 1', '٦ نصوص قصيرة، في كل واحد فراغ واختيار من ٣', 16],
    ['reading-2', 'Reading', 'Reading Part 2', 'نص ناقص ٦ حتت، وتختار من ٧', 16],
    ['reading-3', 'Reading', 'Reading Part 3', '٤ نصوص على موضوع واحد و ٧ أسئلة: المعلومة دي في أنهي نص؟', 16],
    ['reading-4', 'Reading', 'Reading Part 4', 'نص متصل و ٧ أسئلة اختيار من ٣', 16],
    ['writing-1', 'Writing', 'Writing Part 1', 'رد على رسالة فيها ٣ أسئلة أو طلبات، من ٣٠ لـ ٥٠ كلمة', 16],
    ['writing-2', 'Writing', 'Writing Part 2', 'نص رسمي أو عادي لقارئ محدد فيه ٣ حاجات مطلوبة، من ٣٠ لـ ٥٠ كلمة', 16],
    ['speaking-1', 'Speaking', 'Speaking Part 1', 'تتهجّى اسمك، وتقول منين، وترد على أسئلة عن نفسك', 11, LCS],
    ['speaking-2', 'Speaking', 'Speaking Part 2', 'مواقف يومية: مرة ترد، ومرة تبدأ الكلام انت', 11, LCS],
    ['speaking-3', 'Speaking', 'Speaking Part 3', 'صورتين: تسأل وتجاوب لحد ما تلاقوا المتشابه والمختلف', 11, LCS],
    ['speaking-4', 'Speaking', 'Speaking Part 4', 'تتكلم دقيقة عن موضوع، وبعدها أسئلة (٣٠ ثانية تحضير)', 11, LCS],
    ['pass', 'Marks', 'Pass mark', 'المكتوب: ٧٥ من ١٥٠ نجاح و ١٠١ High Pass', 99],
  ] },
  trinity: { name: 'Trinity GESE Grade 4 (A2.2)', ref: TRI, parts: [
    ['topic', 'Speaking', 'Discussion of a prepared topic', 'موضوع مجهّزه من بيتك في ٤ نقط على فورم: تحكي وترد لحد ٥ دقايق، وتسأل الممتحن سؤال على الأقل', 8],
    ['conversation', 'Speaking', 'Conversation on two subject areas', 'كلام لحد ٥ دقايق في موضوعين بيختارهم الممتحن من ٦: الإجازات، والشرا، والدراسة والشغل، والهوايات والرياضة، والأكل، والويك إند والمواسم', 8],
    ['phonology', 'Speaking', 'Phonology', 'النطق المطلوب: التلات طرق لنطق ed، والكلام من غير تسميع', 9],
    ['grade-3', 'Speaking', 'Grade 3 (A2.1): what it asks', 'قبلها Grade 3: الروتين، والتواريخ، والقدرة، والطريق، ووصف ناس بتعمل إيه، و was و were', 26, TR3],
  ] },
};

const ACTS = {
  'Factual information': [1, 'asking for confirmation with a question tag (It’s cold, isn’t it?)', 'correcting a positive and a negative statement', 'reporting what people say (He says that …, She told me …)', 'restating what has been said', 'giving reasons, causes and results (because, so, then)', 'describing how something is done (in this way, like this, with …)'],
  'Describing and narrating': [1, 'describing people: looks and character', 'describing things: size, shape, material, use', 'describing places and the region you live in', 'describing education and work experience', 'describing habits and routines', 'telling a simple story in the past', 'talking about recent activities and completed actions', 'describing states in the past', 'comparing people, places and things'],
  'Attitudes: agreement and knowledge': [2, 'agreeing (That’s right, Of course, Certainly, So do I)', 'disagreeing politely (I don’t agree, I don’t think so, Certainly not)', 'enquiring about agreement (Do you agree?, Don’t you think so?)', 'denying something (never, nobody, nothing)', 'asking and saying whether you know (Do you know …?, I don’t know …)', 'expressing opinions and giving reasons', 'contradicting someone'],
  'Attitudes: ability, certainty, obligation, permission': [2, 'expressing ability in the past (could, couldn’t)', 'saying how certain you are (I’m sure, I’m certain, I suppose, I believe)', 'expressing possibility (may, might, perhaps, probably)', 'saying you wonder (I wonder …)', 'enquiring how certain someone is (Are you quite sure?)', 'expressing obligation (must, have to, have got to, need to)', 'saying something is not necessary (don’t have to, needn’t)', 'stating that something is forbidden (mustn’t, not allowed)', 'seeking permission (May I …?, Do you mind if …?)', 'giving and refusing permission with a reason'],
  'Attitudes: wants, plans and preferences': [3, 'expressing wishes, wants and needs', 'expressing preference (I prefer …, I’d rather … than …)', 'enquiring about preference (Would you prefer …?, Which do you like best?)', 'expressing intention (I’m going to …, I’ll …)', 'making a decision at the moment of speaking (I’ll have …)', 'making promises', 'making predictions'],
  'Emotions': [3, 'expressing pleasure and displeasure', 'expressing likes and dislikes with reasons', 'expressing hope (I hope so, I hope that …)', 'expressing satisfaction and dissatisfaction', 'expressing disappointment (What a pity!)', 'expressing surprise and interest', 'expressing worry and fear', 'expressing gratitude', 'sympathising (I’m sorry to hear that)', 'asking about and describing feelings'],
  'Moral attitudes': [3, 'apologising and giving an excuse', 'accepting an apology (It doesn’t matter, Never mind)', 'expressing approval and appreciation', 'paying compliments', 'expressing regret (I’m sorry if …, It’s a great pity)', 'expressing indifference (I don’t mind, It doesn’t matter)'],
  'Getting things done': [4, 'suggesting (Shall we …?, We could …, Why don’t we …?, What about …?)', 'responding to a suggestion', 'polite requests (Could you …?, Would you mind …?, Will you …?)', 'granting and refusing a request', 'inviting and responding to an invitation', 'declining politely (I’m afraid I can’t)', 'advising (You should …, Why don’t you …?)', 'warning (Look out!, Be careful!, Mind …!)', 'offering help (Shall I …?, Can I …?, I’ll …)', 'asking for help', 'giving instructions', 'stating rules and prohibitions', 'complaining that something is wrong', 'asking a favour and offering a favour'],
  'Socialising': [4, 'greeting people you know and people you don’t', 'introducing people and reacting (How do you do?, Pleased to meet you)', 'attracting attention', 'congratulating and giving good wishes', 'proposing a toast (Here’s to …)', 'taking leave (I’ll see you …, It’s been nice talking to you)', 'small talk about the weather, work and the weekend'],
  'Structuring discourse': [4, 'opening a conversation', 'showing that you are following', 'interrupting politely', 'helping others to express their ideas', 'hesitating, looking for words (What’s the word for it?)', 'correcting oneself', 'enumerating (First …, then …, finally …)', 'giving an example (for example, like)', 'summing up (So …)', 'closing a conversation (Well, it’s been nice talking with you)', 'telephone: opening, asking for someone, leaving a message', 'telephone: calling back', 'letter or email: opening and closing, formal and informal'],
  'Repairing communication': [5, 'signalling non-understanding (I didn’t understand that)', 'asking for overall repetition (Can you say that again, please?)', 'asking for partial repetition (Sorry, when?)', 'asking for clarification and meaning (What does … mean?)', 'asking for confirmation of understanding (Did you say …?)', 'asking for spelling and for something to be written down', 'saying you don’t know the word and describing it', 'asking a speaker to slow down'],
};
const NOTIONS = {
  'Existence': [5, 'existence in the past (there was, there were)', 'availability', 'occurrence (to happen)', 'making and becoming (to make, to become)'],
  'Space': [5, 'location: inside, outside, everywhere, nowhere, the north of', 'relative position: against, among, at the end of, in the centre of, opposite', 'distance (… away, far from)', 'motion (to leave, to hurry, to pass, to lie down)', 'direction (across, through, past, along, towards)', 'carrying and sending (to bring, to carry, to follow, to push, to pull)'],
  'Dimensions': [5, 'size and length (foot, inch, mile, kilometre)', 'weight and volume (gram, kilo, pound, litre, pint)', 'temperature and degrees'],
  'Time': [6, 'points and divisions of time (midnight, century, half an hour)', 'the day before yesterday, the day after tomorrow, ago', 'duration (for, since, during, until, to take)', 'anteriority (already, yet, before)', 'posteriority (after, afterwards, later)', 'sequence and simultaneity (first, then, at the same time, while)', 'future reference (soon, in two weeks, next month)', 'past reference (last year, two days ago)', 'past continuous for what was happening', 'present perfect: the past that matters now', 'reference without time focus (present simple)', 'delay (late, delay, delayed)', 'speed (kilometres an hour)', 'frequency (daily, weekly, twice a month)', 'repetition (again, several times, once)', 'beginning and ending (to begin, to end, to stop, from … to)', 'change (to become, suddenly)'],
  'Quantity': [7, 'numbers up to four digits and large numbers', 'ordinal numbers up to two digits', 'quantity (all, most, half, a few, a little, none, enough)', 'containers and pieces', 'degree (almost, quite, rather, much, too, enough)'],
  'Quality': [7, 'shape (round, square)', 'wet, dry, light, dark', 'sight and hearing (to look, to look at, to hear, noise, loud)', 'taste, smell and touch (hard, soft, strong)', 'colour with light and dark', 'physical condition (broken, dead, well)', 'cleanness', 'material (made of wood, gold, silver, leather, plastic, wool)', 'full, empty, to fill', 'price and value', 'quality (bad, worse, worst, good, better, best)', 'adequacy and acceptability (enough, all right)', 'correctness (right, wrong)', 'importance', 'normality and strangeness (usual, strange)', 'ease and difficulty'],
  'Mental': [7, 'reflection (to believe, to hope, to wonder, to be sure, to think)', 'expression (to say, to tell, to speak, to talk, to ask, to forbid, to thank)'],
  'Relations': [7, 'agent by and the passive (It was built by …)', 'indirect object (She gave me …, She gave it to …)', 'instrument and benefit (with a knife, for my mother)', 'manner (badly, fast, hard, quickly, like this)', 'equality and difference (the same as, different from, else, other)', 'comparison (like, -er than)', 'possession (mine, whose, of mine)', 'inclusion and exclusion (with, without, only, also, too)', 'cause, effect and reason (because, so)', 'purpose (to + verb, for)', 'condition (if)'],
  'Pointing and replacing words': [8, 'relative pronouns (who, which, that, where)', 'somebody, anybody, nobody, everything, nothing', 'one and ones', 'it for weather, time and distance'],
};
const THEMES = {
  'Personal identification': [9, 'personal data: name, age, address, date and place of birth', 'nationality and origin', 'marital status and family', 'occupation', 'education', 'religion', 'likes and dislikes', 'personal appearance', 'character and feelings'],
  'House, home and environment': [10, 'accommodation, rooms', 'furniture, bedclothes', 'services (electricity, gas, heating, water)', 'amenities', 'the region (town, country, hills, rivers, sea)', 'flora and fauna', 'the environment: recycling, pollution, saving energy'],
  'Daily life': [10, 'at home', 'at work', 'at school and university'],
  'Free time, entertainment': [11, 'leisure', 'hobbies and interests', 'television, film, theatre, music', 'reading', 'sports', 'press and news', 'internet and social media'],
  'Travel': [11, 'public transport', 'private transport', 'traffic', 'holidays', 'accommodation', 'luggage', 'documents', 'signs and notices', 'geography: countries, continents, sights'],
  'Relations with other people': [12, 'social life, friends', 'correspondence', 'invitations', 'behaviour'],
  'Health and body care': [12, 'parts of the body', 'personal comfort', 'hygiene', 'ailments, accidents', 'medical services', 'insurance', 'exercise and healthy food'],
  'Shopping': [13, 'shopping facilities', 'foodstuffs', 'clothes, fashion', 'household articles', 'prices, money and paying', 'online shopping, returning things'],
  'Food and drink': [13, 'types of food and drink', 'eating and drinking out', 'recipes and cooking'],
  'Services': [14, 'post', 'telephone', 'bank', 'police', 'hospital, surgery', 'garage, breakdown', 'petrol station', 'emergency'],
  'Places': [14, 'asking the way and giving directions', 'buildings and places in town'],
  'Language': [14, 'ability, understanding, expression'],
  'Weather': [14, 'weather conditions and the weather forecast'],
  'Technology': [51, 'phones, computers and the internet'],
};

// the union of the grammar lists. c = Core Inventory A2, l = LanguageCert Access, k = A2 Key handbook, t = Trinity Grade 4,
// s = Trinity Grade 3, w = Waystage exponents
const GRAMMAR = {
  'Present': [['present simple: habits, facts, systems and processes', 'kclw'], ['present simple with future meaning (timetables)', 'kc'], ['verbs not used in the continuous form (know, like, want)', 'k'], ['present continuous: now and for a limited time', 'kclsw'], ['present simple or present continuous', 'kc']],
  'Past': [['past simple: regular and common irregular verbs', 'ktclw'], ['past simple: questions and negatives, Wh-questions in the past', 'ckt'], ['there was / there were', 'l'], ['past continuous', 'kcw'], ['past simple and past continuous together (when, while)', 'kc'], ['used to (to recognise)', 'c']],
  'Present perfect': [['present perfect: form and past participles', 'kcw'], ['present perfect with ever and never', 'kc'], ['present perfect with just, already and yet', 'kcw'], ['present perfect with for and since', 'kcw'], ['present perfect or past simple', 'kc'], ['been or gone', 'cw']],
  'Future': [['going to for plans and predictions', 'kctlw'], ['will for decisions, offers, promises and predictions', 'kcw'], ['shall for offers and suggestions', 'kcw'], ['present continuous for arrangements', 'kcl'], ['going to, will or present continuous', 'c']],
  'Modals': [['can and could: ability, requests, permission', 'kclw'], ['could and couldn’t: ability in the past', 'kl'], ['may and might: possibility', 'kcw'], ['may: permission', 'lw'], ['should and shouldn’t: advice', 'kcw'], ['must and mustn’t: obligation and prohibition', 'kclw'], ['have to and have got to', 'kclw'], ['need to, needn’t and don’t have to', 'k'], ['would: polite requests and would like', 'kcw'], ['possibly, probably, perhaps', 'lc']],
  'Verb patterns': [['verb + to + infinitive (want, hope, decide, need)', 'klc'], ['verb + -ing (enjoy, like, finish, go)', 'kltc'], ['-ing after prepositions', 'k'], ['-ing as a subject or an object (Swimming is fun)', 'kc'], ['infinitive after adjectives (easy to use)', 'k'], ['to + infinitive for purpose', 'cw'], ['verbs with two objects (give, send, show)', 'w'], ['common phrasal verbs', 'cl'], ['imperatives, positive and negative', 'kc'], ['say and tell', 'k'], ['the passive: present and past simple', 'kw']],
  'Sentences and clauses': [['conjunctions and, but, or and word order', 'lkt'], ['because and so', 'lkw'], ['when, before, after and while', 'lk'], ['that-clauses after think, know, hope, be sure', 'lkw'], ['zero conditional', 'c'], ['first conditional', 'ckw'], ['relative clauses with who, which, that and where', 'kw'], ['question tags', 'lw'], ['questions: what time, how often, why, which, whose, what + noun', 'lk'], ['short questions and short answers', 'k'], ['so do I, neither do I, me too', 'w'], ['sequence words in a story (first, then, after that, finally)', 'cs']],
  'Nouns and articles': [['countable and uncountable nouns with some and any', 'kcl'], ['much, many, a lot of, (a) few, (a) little', 'kcl'], ['all, most, none, both, every, each, other, another', 'klw'], ['a, the or no article', 'clk'], ['the with superlatives and the with places', 'lc'], ['possessive ’s and s’; a friend of mine', 'kc'], ['compound nouns and noun phrases', 'kl'], ['abstract nouns', 'k']],
  'Pronouns': [['object pronouns', 'kl'], ['reflexive pronouns (myself, yourself)', 'l'], ['possessive pronouns and whose', 'klcw'], ['some-, any-, no- and every- words', 'kw'], ['one and ones', 'kw'], ['it and there as subjects', 'k']],
  'Adjectives and adverbs': [['comparative adjectives and than', 'kctlw'], ['superlative adjectives', 'kctlw'], ['as … as and not as … as', 'w'], ['order of adjectives', 'kl'], ['-ed and -ing adjectives (bored, boring)', 'k'], ['adverbs of manner, regular and irregular', 'ktl'], ['comparative and superlative adverbs (better, faster)', 'k'], ['too and enough', 'kw'], ['very, really, quite, rather, almost', 'kcw'], ['adverbs of frequency and their place', 'ktc'], ['adverbial phrases of time, place and frequency and word order', 'clt'], ['already, just, yet, still, ago', 'kw']],
  'Prepositions': [['prepositions of time', 'kclsw'], ['prepositions of place', 'klsw'], ['prepositions of movement', 'lcsk'], ['by, with and without', 'kw'], ['prepositional phrases (by car, on holiday, for sale)', 'kcl'], ['adjective + preposition (good at, interested in, afraid of)', 'k'], ['verb + preposition (listen to, wait for, look at)', 'kw']],
};
const GROUPS = {
  'Numbers': ['cardinal numbers to one thousand and above: thousands, a million, a billion', 'ordinal numbers up to a hundredth', 'percent, decimals and prices'],
  'Dates and time': ['years and centuries', 'frequency: once, twice, three times a week; daily, weekly, monthly'],
  'Countries and continents': ['more countries, languages and nationalities', 'the continents; north, south, east, west'],
  'Measures': ['height, weight, length, distance, speed, temperature', 'British and American measures (miles, feet, pounds)'],
  'Word building': ['adverbs with -ly (careful, carefully)', 'nouns with -tion and -ment (invitation, advertisement)', 'people with -er, -or, -ist and -ian (designer, director, scientist, musician)', 'adjectives with -ful, -less and -y (helpful, useless, cloudy)', 'un-, in-, im- and dis- (unhappy, informal, impossible, disagree)', 'compound nouns (washing machine, car park)', 'verb and noun with one form (a walk, to walk)'],
  'Collocations': ['make, do, have, take and get: which verb with which noun', 'phrasal verbs by situation (get on, take off, turn down, look after)'],
  'British and American English': ['British and American words (lift/elevator, petrol/gas, rubbish/trash)', 'British and American spelling (colour/color, centre/center)'],
};
// what Trinity Grades 3 and 4 and LanguageCert ask for, and what an Arabic speaker needs on top of A1
const PRON = ['-ed endings /t d ɪd/ in a story', 'weak forms: can, was, were, have, to, for, of, a', 'linking one word to the next (an_apple, turn_off)', 'was and wasn’t, can and can’t: hearing the difference', 'word stress in longer words (photographer, information)', 'stress in compound nouns (ˈbus stop)', 'sentence stress: the important words', 'intonation: questions, tags, lists and polite requests', '/ɔː/ and /ɒ/, /ʌ/ and /ɑː/ (walk, hot, cup, car)', '/ɜː/ (work, first, learn)', '/ŋ/ and /ŋk/ (sing, think)', '/tʃ/ and /ʃ/, /dʒ/ and /ʒ/ (watch, wash, usually)', 'clusters in the past and in comparatives (asked, strongest, months)', 'silent letters (should, climb, castle, island)'];

// words the A2 Key vocabulary list (2025) or Waystage name and neither the Oxford A1/A2 lists nor the A1 course have;
// found by comparing the lists, then cut to what an adult needs
const EXTRA = {
  'People and feelings': ['beard', 'classmate', 'grandchild', 'granddaughter', 'grandson', 'granny', 'housewife', 'good-looking', 'first name', 'frightened', 'amazed', 'shy', 'pleasant', 'upset', 'mad', 'awesome', 'horrible', 'feelings', 'shame', 'pity', 'get married', 'grow up', 'occupation'],
  'Home': ['accommodation', 'armchair', 'alarm clock', 'bathtub', 'blanket', 'bookcase', 'bookshelf', 'shelf', 'ceiling', 'curtain', 'dining room', 'sitting room', 'drawer', 'wardrobe', 'sink', 'sofa', 'pillow', 'sheet (bed)', 'washing machine', 'washing-up', 'wash up', 'tidy up', 'comb', 'toothbrush', 'shampoo', 'scissors', 'stairs', 'entrance', 'exit', 'roof'],
  'Clothes': ['blouse', 'jumper', 'hoodie', 'coat', 'cap', 'glove', 'scarf', 'raincoat', 'shorts', 'tights', 'swimsuit', 'sunglasses', 'handbag', 'purse', 'wallet', 'bracelet', 'necklace', 'earring', 'make-up', 'perfume', 'wool', 'striped', 'pale', 'golden', 'try on'],
  'Food': ['garlic', 'mushroom', 'pasta', 'pear', 'grape', 'mango', 'melon', 'strawberry', 'honey', 'cereal', 'steak', 'toast', 'omelette', 'curry', 'burger', 'chips', 'cookie', 'candy', 'snack', 'ingredient', 'slice', 'mineral water', 'main course', 'barbecue', 'boiled', 'fried', 'grilled', 'roast', 'bake', 'mix', 'mug', 'tasty', 'fast food', 'picnic'],
  'Town and services': ['bookshop', 'department store', 'shopping centre', 'city centre', 'library', 'pharmacy', 'car park', 'playground', 'roundabout', 'crossing', 'sports centre', 'swimming pool', 'petrol station', 'bus station', 'opera', 'exhibition', 'zoo', 'cheque', 'discount', 'half-price', 'for sale', 'shop assistant', 'cleaner', 'mechanic', 'receptionist', 'photographer', 'staff', 'deliver', 'licence', 'ID card'],
  'Travel and nature': ['aeroplane', 'helicopter', 'motorbike', 'scooter', 'tram', 'tyre', 'port', 'backpack', 'campsite', 'guest-house', 'guidebook', 'tour guide', 'tourist information centre', 'sightseeing', 'timetable', 'delay', 'get on', 'get off', 'countryside', 'rainforest', 'thunderstorm', 'cloudy', 'wildlife', 'creature', 'explore', 'extinct', 'dolphin', 'whale', 'shark', 'bee', 'butterfly', 'duck', 'donkey', 'goat', 'camel', 'rabbit', 'monkey'],
  'Free time and sport': ['board game', 'badminton', 'table tennis', 'volleyball', 'cricket', 'rugby', 'climbing', 'diving', 'riding', 'skating', 'skateboard', 'surfing', 'racket', 'get fit', 'work out', 'take part', 'drum', 'violin', 'headphones', 'photography', 'selfie', 'performance', 'circus', 'puzzle', 'video game', 'comic', 'lunchtime'],
  'Work, study and technology': ['appointment', 'calendar', 'details', 'diploma', 'beginner', 'advanced', 'notebook', 'textbook', 'ruler', 'rubber', 'studies', 'headteacher', 'pupil', 'working hours', 'battery', 'keyboard', 'click', 'file', 'folder', 'password', 'software', 'social media', 'web page', 'upload', 'text message', 'wifi', 'contact', 'break down'],
  'Small words and phrases': ['all sorts of', 'all the time', 'as well', 'afterwards', 'anymore', 'beside', 'each other', 'except', 'first of all', 'of course', 'out of', 'possibly', 'till', 'various', 'weekly', 'monthly', 'weekday', 'midday', 'noon', 'indoors', 'outdoors', 'theirs', 'ours', 'look after', 'look for', 'look at', 'look out', 'find out', 'fill in', 'give back', 'bring back', 'come back', 'get back', 'lie down', 'sit down', 'fall over', 'pick up', 'turn on', 'turn off', 'write down', 'make sure', 'hurry', 'bother', 'excuse'],
};

module.exports = { WAY, KEY, KEV, PEA, LCW, LCS, TRI, TR3, COR, OXF, CEFRREF, EXAMS, ACTS, NOTIONS, THEMES, GRAMMAR, GROUPS, PRON, EXTRA };
