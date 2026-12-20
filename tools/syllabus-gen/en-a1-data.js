// The typed-in inventories of the English A1 syllabus (read by en-a1.js): exam parts, speech acts, notions, themes, grammar.
// Headings, page numbers and our own Arabic summaries only: the references are «all rights reserved».
const BRK = { t: 'Breakthrough specification (Council of Europe, A1), as «Functions and Notions A1» by Pearson (V1.1, 2021)', url: 'https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf' };
const PEA = { t: 'Guide to Pearson English International Certificate, Level A1 Foundation (2021)', url: 'https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf' };
const LCW = { t: 'LanguageCert International ESOL: Qualification handbook, Listening, Reading, Writing (ver. 03.6, 2020)', url: 'https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf' };
const LCS = { t: 'LanguageCert International ESOL: Qualification handbook, Speaking (ver. 03.4, 2020)', url: 'https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx' };
const TRI = { t: 'Trinity GESE: Guide for Teachers, Initial stage, Grades 1–3 (Grade 2 = A1)', url: 'https://www.trinitycollege.com/resource?id=5650' };
const COR = { t: 'British Council / EAQUALS: Core Inventory for General English', url: 'https://www.eaquals.org/wp-content/uploads/EAQUALS_British_Council_Core_Curriculum_April2011.pdf' };
const OXF = { t: 'The Oxford 3000 by CEFR level: A1 (Oxford University Press)', url: 'https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_3000_by_CEFR_level.pdf' };
const CEFRREF = { t: 'CEFR Companion volume (Council of Europe 2020): descriptor spreadsheet', url: 'https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7', doc: 'https://rm.coe.int/16809ea0d4' };

const EXAMS = {
  pearson: { name: 'Pearson English International Certificate A1 (Foundation)', ref: PEA, parts: [
    ['written-1', 'Listening', 'Section 1: graphical multiple choice', 'تسمع كلام قصير وتختار الصورة الصح من ٣ (١٠ درجات)', 8],
    ['written-2', 'Listening', 'Section 2: dictation', 'إملا: تكتب اللي سمعته بالحرف (١٠ درجات، سمع وكتابة مع بعض)', 8],
    ['written-3', 'Listening', 'Section 3: note completion', 'تكمّل ملاحظات ناقصة من كلام مسموع: أسامي وأرقام ومواعيد (١٠ درجات)', 8],
    ['written-4', 'Reading', 'Section 4: gap fill', 'نص قصير فيه فراغ، وتختار من ٣ (٥ درجات)', 8],
    ['written-5', 'Reading', 'Section 5: graphical multiple choice', 'تقرا نص وتختار الصورة اللي بتوصفه من ٣ (٥ درجات)', 8],
    ['written-6', 'Reading', 'Section 6: open questions', 'أسئلة على نص، بتجاوب عليها بكلمات قليلة من عندك (٨ درجات)', 8],
    ['written-7', 'Reading', 'Section 7: note completion', 'تكمّل ملاحظات من نص مكتوب (٧ درجات)', 8],
    ['written-8', 'Writing', 'Section 8: correspondence', 'رد على رسالة أو إيميل مبني على نص Section 7، ٣٠ لـ ٥٠ كلمة (١٠ درجات)', 8],
    ['written-9', 'Writing', 'Section 9: text from a picture', 'تكتب نص ٥٠ لـ ٨٠ كلمة على صورة (١٠ درجات)', 8],
    ['spoken-11', 'Speaking', 'Section 11: describe a picture', 'توصف صورة: الناس والمكان وبيعملوا إيه، والممتحن بيسألك (دقيقتين)', 22],
    ['spoken-12', 'Speaking', 'Section 12: role play', 'رول بلاي بكارت: تسلّم، وتطلب، وتسأل، وتعرض، وتشكر (دقيقة ونص)', 23],
    ['criteria', 'Marks', 'Marking', 'الدرجات: المكتوب ٧٥ والكلام ٢٥. الكلام بيتقاس على ٥: الطلاقة، والتفاعل، والمفردات، والصحة، والنطق', 24],
  ] },
  languagecert: { name: 'LanguageCert International ESOL A1 (Preliminary)', ref: LCW, parts: [
    ['listening-1', 'Listening', 'Listening Part 1', '٧ جمل قصيرة مرتين: توصّل كل جملة بالرقم أو الكلمة أو الرمز الصح', 14],
    ['listening-2', 'Listening', 'Listening Part 2', '٧ جمل مرتين: تختار أحسن رد على كل جملة', 14],
    ['listening-3', 'Listening', 'Listening Part 3', '٦ محادثات قصيرة مرتين: مين، وفين، وعايزين إيه', 14],
    ['listening-4', 'Listening', 'Listening Part 4', 'محادثة واحدة مرتين: تعلّم المعلومة الصح في استمارة ٦ خانات', 14],
    ['reading-1', 'Reading', 'Reading Part 1', '٦ نصوص قصيرة، كل واحد فيه فراغ، واختيار من ٣', 15],
    ['reading-2', 'Reading', 'Reading Part 2', 'نص ناقص ٥ حتت، وتحط الحتة الصح مكانها (فيه واحدة زيادة)', 15],
    ['reading-3', 'Reading', 'Reading Part 3', '٤ نصوص على موضوع واحد (إعلان، رسالة، كارت ميعاد): المعلومة دي في أنهي واحد؟', 15],
    ['reading-4', 'Reading', 'Reading Part 4', '٨ نصوص قصيرة: توصّل كل جملة بالنص بتاعها', 15],
    ['writing-1', 'Writing', 'Writing Part 1', '٤ جمل (حوالي ٣٠ كلمة) عن نفسك أو يومك أو بيتك', 15],
    ['writing-2', 'Writing', 'Writing Part 2', 'رسالة أو كارت ٢٠ لـ ٣٠ كلمة، فيها حاجتين مطلوبين منك', 15],
    ['speaking-1', 'Speaking', 'Speaking Part 1', 'تتهجّى اسمك، وتقول منين، وتجاوب على أسئلة عن نفسك', 11, LCS],
    ['speaking-2', 'Speaking', 'Speaking Part 2', 'مواقف يومية: مرة ترد، ومرة تبدأ الكلام انت', 11, LCS],
    ['speaking-3', 'Speaking', 'Speaking Part 3', 'صورتين شبه بعض: تسأل وتجاوب لحد ما تلاقوا المتشابه والمختلف', 11, LCS],
    ['speaking-4', 'Speaking', 'Speaking Part 4', 'تتكلم نص دقيقة عن موضوع، وبعدها أسئلة (٣٠ ثانية تحضير)', 11, LCS],
    ['pass', 'Marks', 'Pass mark', 'المكتوب: ٧٥ من ١٥٠ نجاح و ١٠١ High Pass. الكلام: ٢٥ من ٥٠ نجاح و ٣٥ High Pass', 99],
  ] },
  trinity: { name: 'Trinity GESE Grade 2 (A1)', ref: TRI, parts: [
    ['conversation', 'Speaking', 'Conversation with the examiner', 'كلام لحد ٦ دقايق مع الممتحن: البيت وأوضه وحاجاته، والعيلة، والحيوانات، والأيام والشهور', 19],
    ['instructions', 'Speaking', 'Instructions and pictures', 'تنفّذ تعليمات بسيطة وتقول مكان الحاجات في الصورة (in, on, under, between, next to)', 20],
    ['questions', 'Speaking', 'Asking the examiner', 'تسأل الممتحن سؤال بسيط عن حاجاته', 19],
    ['phonology', 'Speaking', 'Phonology', 'النطق المطلوب: نبرة السؤال البسيط، والاختصارات (I’ve, I’m, he’s)', 20],
    ['grades', 'Marks', 'Grades', 'التقديرات: A أداء ممتاز، و B كويس، و C مُرضي (نجاح)', null],
  ] },
};

const ACTS = {
  'Factual information': [1, 'identifying', 'reporting (describing and narrating)', 'correcting', 'asking for confirmation', 'asking for information', 'seeking identification', 'answering questions'],
  'Attitudes: agreement and knowledge': [2, 'expressing agreement', 'expressing disagreement', 'enquiring about agreement', 'denying something', 'saying you know or don’t know', 'enquiring whether someone knows'],
  'Attitudes: ability, certainty, obligation, permission': [2, 'expressing ability and inability', 'enquiring about ability', 'expressing how certain you are', 'enquiring how certain someone is', 'expressing obligation', 'saying one is not obliged', 'enquiring about obligation', 'giving permission', 'seeking permission', 'saying permission is not given'],
  'Attitudes: wants and plans': [2, 'expressing wants and desires', 'enquiring about wants', 'expressing intention', 'enquiring about intention', 'expressing preference'],
  'Emotions': [2, 'expressing emotional states', 'enquiring about emotional states', 'expressing liking', 'expressing dislike', 'enquiring about likes', 'expressing hope', 'expressing satisfaction', 'expressing dissatisfaction', 'enquiring about satisfaction', 'giving reassurance', 'expressing disappointment', 'expressing gratitude'],
  'Moral attitudes': [3, 'apologizing', 'granting forgiveness', 'expressing approval', 'expressing appreciation', 'expressing regret', 'expressing indifference'],
  'Getting things done': [3, 'suggesting a course of action', 'agreeing to a suggestion', 'requesting others to do something', 'inviting', 'accepting an offer or invitation', 'declining an offer or invitation', 'enquiring whether an offer is accepted', 'advising', 'warning', 'offering assistance', 'requesting assistance'],
  'Socialising': [3, 'attracting attention', 'greeting', 'responding to a greeting', 'addressing people', 'introducing someone', 'reacting to being introduced', 'congratulating', 'proposing a toast', 'taking leave'],
  'Structuring discourse': [4, 'opening a conversation', 'hesitating, looking for words', 'correcting oneself', 'enumerating', 'summing up', 'closing a conversation', 'telephone: opening', 'telephone: asking for an extension', 'telephone: calling back', 'letter or email: opening', 'letter or email: closing'],
  'Repairing communication': [4, 'signalling non-understanding', 'asking for overall repetition', 'asking for partial repetition', 'asking for clarification', 'asking for confirmation of understanding', 'asking for a word to be spelt out', 'asking for something to be written down', 'saying you don’t know the word', 'appealing for assistance', 'asking a speaker to slow down'],
};
const NOTIONS = {
  'Existence': [5, 'existence, non-existence (there is/are)', 'presence, absence', 'occurrence (to happen)'],
  'Space': [5, 'location', 'relative position', 'distance', 'motion', 'direction', 'origin', 'arrangement'],
  'Dimensions': [5, 'size', 'length', 'weight', 'volume', 'temperature'],
  'Time': [5, 'points of time (clock)', 'divisions of time', 'indications of time (dates, days, months, years)', 'duration', 'earliness and lateness', 'before and after', 'sequence', 'simultaneity', 'future reference', 'present reference', 'past reference', 'delay', 'speed', 'frequency', 'continuity (for, since)', 'permanence and temporariness', 'repetition', 'starting and stopping', 'stability and change'],
  'Quantity': [6, 'number: singular and plural', 'cardinal and ordinal numbers', 'fractions and decimals', 'quantity (much, many, any, some, enough)', 'containers and pieces (a cup of, a piece of)', 'degree (very, too, enough, quite)'],
  'Quality': [6, 'shape', 'wet and dry', 'sight', 'hearing', 'taste and smell', 'colour', 'age', 'physical condition', 'open and closed', 'cleanness', 'material', 'full and empty', 'value, price', 'quality (good, well)', 'acceptability and adequacy', 'correctness', 'importance', 'normality (usual)', 'easy and difficult'],
  'Mental': [7, 'reflection (know, think, hope)', 'expression (say, ask, write)'],
  'Relations': [7, 'agency and objective (subject and object)', 'dative and benefactive (to, for)', 'instrumental (with)', 'manner and means (how, by, like this)', 'equality, inequality (the same, another, as … as)', 'contrast (like, comparative + than)', 'ownership, possession', 'conjunction and disjunction (and, but, or)', 'inclusion and exclusion (with, without)', 'cause, effect and reason', 'purpose (to + verb)', 'condition (if)'],
};
const THEMES = {
  'Personal identification': [9, 'name', 'address', 'telephone and email', 'date and place of birth', 'age', 'sex, title (Mr, Mrs, Ms)', 'marital status', 'nationality', 'origin', 'occupation', 'education', 'family', 'religion', 'likes and dislikes', 'character and appearance'],
  'House, home and environment': [10, 'accommodation, rooms', 'furniture, bedclothes', 'services (heating, light)', 'equipment and amenities', 'household articles', 'flora and fauna', 'climate and weather', 'environment (town, country)'],
  'Daily life': [11, 'at home', 'at work', 'seasonal festivals'],
  'Free time, entertainment': [11, 'leisure', 'play and games', 'hobbies and interests', 'entertainment, media', 'music, books, art', 'sports', 'press', 'internet'],
  'Relations with other people': [12, 'social life', 'correspondence'],
  'Public entertainment': [12, 'cinema, theatre, shows: what is on, tickets and seats'],
  'Travel': [13, 'public transport', 'private transport', 'traffic, directions', 'holidays', 'accommodation (hotel, camp site)', 'luggage', 'documents', 'signs and notices'],
  'Health and body care': [14, 'parts of the body', 'personal well-being', 'hygiene', 'ailments, accidents', 'medical services'],
  'Shopping': [14, 'shopping facilities', 'clothes, fashion', 'prices and quality of goods', 'money and paying'],
  'Food and drink': [15, 'types of food and drink', 'eating and drinking out'],
  'Services': [15, 'post', 'telephone', 'bank', 'police, emergency', 'garage, breakdown', 'petrol station'],
  'Language and school': [34, 'first language', 'foreign language ability', 'spelling and the alphabet', 'schooling and subjects'],
};

// the union of the four grammar lists. c = Core Inventory A1, l = LanguageCert Preliminary, t = Trinity Grade 2,
// b = Breakthrough exponents, o = Oxford 3000 A1 (the word is on the A1 list, no exam list names it as grammar)
const GRAMMAR = {
  'Verbs: present': [['be: am/is/are, questions and negatives', 'clb'], ['contractions (I’m, he’s, don’t, I’ve)', 'lt'], ['have got / has got', 'clt'], ['present simple: statements, third person -s', 'cltb'], ['present simple: questions and negatives with do/does', 'cltb'], ['present continuous', 'cltb'], ['present simple or present continuous?', 'cltb'], ['present perfect (to recognise: I have bought this for you)', 'b']],
  'Verbs: past and future': [['past simple of be: was/were', 'cb'], ['past simple: regular -ed', 'cb'], ['past simple: common irregular verbs', 'cb'], ['past simple: questions and negatives with did', 'c'], ['past continuous (to recognise)', 'b'], ['going to for plans', 'c'], ['present continuous for arrangements', 'c'], ['will for intention and future', 'b']],
  'Modals and verb patterns': [['can / can’t: ability', 'clb'], ['can / could: requests and permission', 'clb'], ['would like / I’d like + noun or to + verb', 'clb'], ['have to / don’t have to', 'b'], ['must and should (to understand and use in fixed sentences)', 'o'], ['imperatives and negative imperatives', 'clb'], ['let’s + verb, why not + verb', 'lb'], ['like / love / hate + -ing', 'c'], ['to + verb for purpose', 'b']],
  'Questions and word order': [['word order in statements', 'l'], ['yes/no questions and short answers', 'clt'], ['question words: what, where, who, when, how, why, which', 'cltb'], ['how much, how many, how old, how long, how far', 'clb'], ['word order in instructions and questions', 'l'], ['there is / there are', 'cltb']],
  'Nouns': [['regular plurals and their spelling', 'lb'], ['common irregular plurals (men, children, feet)', 'l'], ['countable and uncountable nouns', 'cl'], ['possessive ’s and s’', 'cl']],
  'Pronouns and possessives': [['subject pronouns', 'clb'], ['object pronouns', 'cb'], ['possessive adjectives: my, your, his, her, its, our, their', 'cltb'], ['possessive pronouns: mine, yours, his, hers, ours, theirs', 'ctb'], ['indefinite pronouns: some-, any-, no-, every-', 'b'], ['one instead of a noun (the red one)', 'b']],
  'Articles and determiners': [['a / an and the', 'clb'], ['no article (I like music)', 'cb'], ['some, any, a lot of', 'clt'], ['much, many, a few, enough', 'cb'], ['demonstratives: this, that, these, those', 'clb'], ['another, other, the same, every, each, both, all', 'b']],
  'Adjectives and adverbs': [['adjectives before nouns and after be', 'cl'], ['comparatives and superlatives', 'cb'], ['as … as', 'b'], ['intensifiers: very, really, quite, too', 'clb'], ['adverbs of frequency and their place', 'c'], ['adverbs of manner, place and time', 'lb'], ['cardinal and ordinal numbers', 'clb']],
  'Prepositions': [['prepositions of place: in, on, at, under, next to, between, behind, near', 'cltb'], ['prepositions of time: at, on, in, from … to, for, until', 'clb'], ['prepositions of movement: to, from, into, up, down, through, across', 'lb'], ['by, with, without, about, because of', 'b']],
  'Linking and punctuation': [['and, but, or, so, because', 'cb'], ['first, then, next, after that', 'lb'], ['if and when in simple sentences', 'b'], ['capital letters and full stops', 'l'], ['question mark, comma and apostrophe', 'l']],
};
const GROUPS = {
  'Numbers': ['cardinal numbers 0–100, hundred, thousand, million', 'ordinal numbers 1st–31st', 'fractions: half, quarter; decimals: one point five'],
  'Dates': ['days of the week', 'months', 'years and how to say them', 'dates: 5 May, the fifth of May; day first in the UK, month first in the US'],
  'Time': ['o’clock, half past, quarter past and to, minutes', 'digital time: nine forty-five, am and pm', 'seasons and parts of the day'],
  'Countries': ['countries, nationalities and languages (Egypt, Egyptian, Arabic)'],
  'Colours': ['colours'],
  'Money and measures': ['pounds and pence, dollars and cents, euros', 'metre, kilometre, mile; gram, kilo; litre; degrees'],
  'Alphabet': ['the alphabet, spelling names, at / dot / slash in emails'],
  'Word building': ['-er and -or for people (teacher, actor)', '-ing and -ed adjectives (boring, bored)', 'un- (unhappy, unusual)', 'compound nouns (bus stop, bedroom)', 'British and American words (flat/apartment, film/movie, holiday/vacation)'],
};
// what an Arabic speaker needs on top of the exams' «Phonology» (Trinity) and «Phonological features» (LanguageCert)
const PRON = ['/p/ and /b/', '/v/ and /f/', '/θ/ and /ð/ (think, this)', '/ɪ/ and /iː/ (ship, sheep)', '/e/ and /æ/ (men, man)', 'schwa /ə/ (a, the, teacher)', 'silent letters (know, write, listen)', 'consonant clusters without an extra vowel (street, asked)', 'endings: -s /s z ɪz/', 'endings: -ed /t d ɪd/', 'word stress', 'question intonation'];

// words the Breakthrough specification names; en-a1.js drops the ones the Oxford A1 list already has
const EXTRA = {
  'Personal': ['Miss (title)', 'Mr', 'Mrs', 'Ms', 'sir', 'madam', 'nationality', 'nickname', 'surname', 'male', 'female', 'single (not married)', 'religion', 'god', 'clever', 'kind (friendly)', 'brave', 'slim', 'fair', 'dot', 'slash', 'zero'],
  'Home and environment': ['living room', 'garage', 'rent', 'bedclothes', 'heating', 'switch', 'cooker', 'fridge', 'knife', 'fork', 'spoon', 'plate', 'towel', 'pet', 'grass', 'field', 'hill', 'lake', 'seaside', 'fog', 'foggy', 'rainy', 'snowy', 'windy', 'wind', 'storm', 'stormy', 'icy', 'flood', 'insect', 'tiger'],
  'Daily life and free time': ['get up', 'get dressed', 'supper', 'toy', 'doll', 'drawing', 'cycle', 'collect', 'stamp', 'chess', 'guest', 'colleague', 'envelope', 'stadium', 'seat', 'quiz', 'go out'],
  'Travel': ['motorway', 'traffic lights', 'straight on', 'platform', 'return ticket', 'bus stop', 'ship', 'petrol', 'driving licence', 'tent', 'camp site', 'single room', 'double room', 'book (reserve)', 'luggage', 'suitcase', 'foreign', 'insurance', 'accident', 'push', 'pull', 'keep left'],
  'Health': ['tablet', 'medicine', 'clinic', 'dentist', 'chemist', 'soap', 'pain', 'headache', 'stomach', 'back (part of the body)', 'chest', 'finger', 'cold (illness)', 'flu', 'ill', 'unwell', 'hurt', 'burn', 'blood', 'ambulance', 'glasses', 'asleep', 'awake', 'dead', 'careful', 'wake up'],
  'Shopping, food and services': ['store', 'bakery', 'sale', 'change (money)', 'note (money)', 'penny', 'credit card', 'receipt', 'put on', 'take off', 'litre', 'gram', 'kilo', 'sausage', 'lemonade', 'sweets', 'pub', 'self-service', 'post office', 'parcel', 'police officer', 'police station', 'steal', 'cash', 'repair', 'broken', 'oil'],
  'Describing and reacting': ['sweet', 'sour', 'plastic', 'wood', 'metal', 'leather', 'cloth', 'round', 'wet', 'dry', 'empty', 'heavy', 'loud', 'drop', 'lift', 'taste', 'smell', 'deep', 'excuse me', 'congratulations', 'well done', 'cheers', 'never mind', 'what a pity', 'usual', 'unusual', 'glad', 'worried', 'sad', 'Mum and Dad'],
};

module.exports = { BRK, PEA, LCW, LCS, TRI, COR, OXF, CEFRREF, EXAMS, ACTS, NOTIONS, THEMES, GRAMMAR, GROUPS, PRON, EXTRA };
