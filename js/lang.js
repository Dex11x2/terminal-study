/* ---------- language tabs (German, English): sound, word cards, dictation, speaking, videos ----------
   They are fences in the same mini-markdown as teach and the solutions (mdHTML in app.js calls langFence):
     ~~~de [Lena=f Tom=m] [title]     German lines (~~~en: English ones), each with ▶ and a slower ▶. «Lena: text» is spoken by Lena's voice
                                      (f = kerstin, m = thorsten), «text || عربي» shows a translation under it.
     ~~~words [title]                 word cards: «der Name, die Namen | الاسم | Wie ist Ihr Name? | اسم حضرتك إيه؟» (word | meaning | example | its translation; «m: …» for the man's voice);
                                      core.js registers them, so they join «اختبرني» and «عليك مراجعة» like the lessons.
     ~~~dictate [title]               one sentence a line («f: text» for the woman's voice): the reader hears it, types it, and it is checked here.
                                      «S, A, L, A, H => Salah» plays the left side and expects the right one.
     ~~~hear [Lena=f] [title]         listening like the exam: the sound, then «? question || عربي», then «- option * || عربي» lines (« *» marks the right one;
                                      the option's Arabic shows once it is picked, all of them once the right one is);
                                      the transcript stays closed until asked for. Several blocks in one fence.
     ~~~read [title]                  reading like the exam (a note, an e-mail): the text lines («text || عربي», the translation stays closed),
                                      then «? statement» and «- option» lines like ~~~hear. No sound: reading is the skill. Several blocks.
     ~~~speak [title]                 lines to say: ▶ the model, then record yourself and play the two one after the other.
     ~~~quiz [title]                  questions checked on the spot, no sound: «? question || عربي», «- option» lines (« *» on the right one),
                                      and «> why» (Egyptian) shown once it is answered. Several questions in one fence. Every rule ends with one.
     ~~~fill [title]                  complete the sentences: «She (be) [is] a teacher. || هي معلّمة.»; each [answer] is a gap ([is not/isn't]: either), checked on «تحقّق».
     ~~~order [title]                 put the words in order: «What / is / she / like? || هي عاملة إزاي؟» a line; the reader taps the pieces.
   After every ~~~words box the page builds a short game from its cards (the meaning of a word, and hear it and pick it): nothing to write.
     ~~~yt <id> [title]               a YouTube video (youtube-nocookie; the title says which channel), with the tasks written under it as the fence body.
   Every line has an mp3 (the owner's recordings), named by deHash below;
   tools/de/de.js uses the same function. Offline or in the single file, a missing file falls back to the hosted site (langUrls), then to the browser's own German voice. */
const DE_PAGES = 'https://learnup.cloud/';
/* The recordings are not in git (audio/<code>.txt lists them, tools/lang/audio.js): they are on the courses hosting. There they are beside
   the page; anywhere else the site opens (learnup.cloud, the app installed from it, the single file) they are fetched from the hosting,
   which allows it (.htaccess). A local copy of the site looks in its own folder first.
   German's clips from before 26 Dec 2026 are also in git, so learnup.cloud has them too: the second chance when the hosting doesn't answer. */
const LANG_HOST = {de: 'https://courses.learnup.cloud/', en: 'https://courses.learnup.cloud/'};
function langUrls(file, code){
  const host = LANG_HOST[code], here = location.origin+'/' === host;
  const urls = here || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? [file] : [];
  if (!here) urls.push(host+file);
  if (code === 'de') urls.push(DE_PAGES+file);
  return urls;
}
/* one entry per language tab. code: the lang attribute, the audio folder (audio/<code>/) and the key of its rules in LANGS below;
   name/by: «the language» and «in the language» in the page's own sentences; q: the search box's example. */
const LANG_INFO = {
  dea1: {code: 'de', name: 'الألماني', by: 'بالألمانية', q: 'Familie أو العائلة'},
  ena1: {code: 'en', name: 'الإنجليزي', by: 'بالإنجليزية', q: 'family أو العائلة'},
  ena2: {code: 'en', name: 'الإنجليزي', by: 'بالإنجليزية', q: 'flatmate أو السكن'}
};
const LANG_TABS = Object.keys(LANG_INFO);
/* the rules of each language: what its letters, endings, articles and answers need. German is here, English in js/lang-en.js.
   The functions below ask langOf(code), so a new language adds an entry and changes nothing in the others. */
const LANGS = {};
/* the code of the open tab (the tools and the home page have no language tab open: German, the first one) */
const langCode = tab => { const i = LANG_INFO[tab || (typeof shell !== 'undefined' ? shell : '')]; return i ? i.code : 'de'; };
const langOf = code => LANGS[code || langCode()] || LANGS.de;
const DE_VOICES = {m: 'thorsten', f: 'kerstin'};
/* FNV-1a over the code points of "voice|text": short, stable, and the same in node (tools/de/audio.js) */
function deHash(s){ let h = 0x811c9dc5; for (const ch of s){ h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
/* a letter on its own («M, A, N», «A wie Aachen», «zwei S») is spoken by its German name: Piper read «A, B, C, D» as
   «a, w, c, d» (whisper heard it back that way, 22 Nov), so it gets the names written as words. The page still shows the letters. */
const DE_LETTERS = {A:'Ah', B:'Beh', C:'Zeh', D:'Deh', E:'Eh', F:'Eff', G:'Geh', H:'Hah', I:'Ih', J:'Jott', K:'Kah', L:'Ell', M:'Emm', N:'Enn', O:'Oh', P:'Peh', Q:'Kuh', R:'Err', S:'Ess', T:'Teh', U:'Uh', V:'Fau', W:'Weh', X:'Iks', Y:'Üpsilon', Z:'Zett', 'Ä':'Äh', 'Ö':'Öh', 'Ü':'Üh', 'ß':'Eszett'};
// and a short abbreviation in capitals («USA», «DW») is spelled: Piper read «USA» as a word («Wässer», 22 Nov)
const deSpeech = s => s.replace(/(^|[\s,(])([A-ZÄÖÜ]{2,4})(?=$|[\s,.)!?])/g, (_, p, w) => p+[...w].map(l => DE_LETTERS[l]).join(' '))
  .replace(/(^|[\s,(])([A-ZÄÖÜß])(?=$|[\s,.)!?])/g, (_, p, l) => p+DE_LETTERS[l]);
/* the same words can be said in two languages («Hotel»), so the folder says which one the hash belongs to */
const deFile = (text, v, code) => 'audio/'+(code || langCode())+'/'+deHash((v || 'm')+'|'+langOf(code).speech(text))+'.mp3';
/* the German letters a keyboard without a German layout doesn't have: a row of buttons under every field the reader types
   German into (dictation, «تمرّن», the lesson note on language tabs). The owner asked for it (1 Dec). */
// small letters, then capitals: two groups, so a narrow screen wraps between them and not in the middle
const DE_KEYS = [['ä', 'ö', 'ü', 'ß'], ['Ä', 'Ö', 'Ü']];
const deKeys = () => !langOf().keys ? '' : '<div class="de-keys" role="group" aria-label="حروف ألمانية ليست على لوحة المفاتيح: اضغط على الحرف ليُكتب في الخانة" dir="ltr" lang="'+langCode()+'">'+
  langOf().keys.map(g => '<span class="de-kg">'+g.map(c => '<button type="button" class="de-key" data-ch="'+c+'" aria-label="اكتب '+c+'">'+c+'</button>').join('')+'</span>').join('')+'</div>';
/* the field a row belongs to: the input or textarea in the same box */
const deKeyField = row => row.parentElement && (row.parentElement.querySelector('.fl-g.last') || row.parentElement.querySelector('input[type="text"], textarea')); // ~~~fill: the gap typed in last
/* «Lena: Hallo! || أهلًا» -> {who, voice, de, ar} with the speakers of the fence head (Lena=f) */
function deLine(l, speakers){
  let who = '', de = l, ar = '';
  const tr = de.split(' || '); de = tr[0]; ar = tr.slice(1).join(' || ');
  const m = de.match(/^([A-ZÄÖÜa-zäöüß][\wÄÖÜäöüß.]*|[mf]):\s+(.*)$/);
  if (m && (speakers[m[1]] || m[1] === 'm' || m[1] === 'f')){ who = /^[mf]$/.test(m[1]) ? '' : m[1]; de = m[2]; }
  const voice = m ? (speakers[m[1]] || (/^[mf]$/.test(m[1]) ? m[1] : 'm')) : 'm';
  return {who, voice, de: de.trim(), ar: ar.trim()};
}
/* a word card's example is in the woman's voice; «m: …» puts it in the man's (Kerstin can't say «Hals», «Ohr», «fehlt»: whisper heard «Heiz», «Ort», «geht», 22 Nov) */
const deExample = ex => { const m = (ex || '').match(/^([mf]):\s+(.*)$/); return m ? [m[2], m[1]] : [ex || '', 'f']; };
const deSpeakers = head => { const sp = {}; head.replace(/(\S+)=([mf])\b/g, (_, n, v) => { sp[n] = v; return ''; }); return sp; };
const deTitle = head => head.replace(/\S+=[mf]\b/g, '').trim();
const sayBtns = (de, v, code = langCode()) => '<span class="say" data-de="'+esc(de)+'" data-v="'+v+'"'+(code === 'de' ? '' : ' data-l="'+code+'"')+'><button type="button" class="say-b" aria-label="'+(code === 'de' ? 'اسمع' : 'استمع')+'">▶</button><button type="button" class="say-b say-slow" aria-label="'+(code === 'de' ? 'اسمع أبطأ' : 'استمع أبطأ')+'" title="أبطأ">🐢</button></span>';
/* the article in colour (der blue, die red, das green, as most German textbooks do), so the gender is seen as well as read */
const deArt = (s, code) => esc(s).replace(langOf(code).artRe, (_, p, a) => p+'<b class="art art-'+a+'">'+a+'</b>');

/* the card's word inside its example: the tokens that are the word (its plural, a noun inside a compound, a verb with its ending
   or its own irregular form, a separable verb split in two, an adjective with its ending), so the card shows whose meaning it is.
   The owner tapped «Entschuldigung» in «Entschuldigung, ich bin fremd hier.» and read «غريب» as its meaning (10 Dec). */
const DE_FOLD = s => s.toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/é/g, 'e').replace(/ß/g, 'ss');
const DE_TOK = /[A-Za-zÄÖÜäöüßé]+/g;
const DE_SEP = ['zurück', 'zusammen', 'vorbei', 'weiter', 'kennen', 'spazieren', 'krank', 'fern', 'fest', 'statt', 'heim', 'frei', 'teil', 'rein', 'raus', 'weg', 'los', 'vor', 'nach', 'mit', 'aus', 'auf', 'ein', 'an', 'ab', 'um', 'zu', 'bei', 'her', 'hin', 'weh'].map(DE_FOLD);
/* the forms an ending can't make (folded: ä → a). A separable verb uses its last part's forms: mitnehmen → nimm … mit */
const DE_IRR = Object.fromEntries(Object.entries({
  sein: 'bin bist ist sind seid war warst waren wart gewesen sei', haben: 'habe hast hat habt hatte hattest hatten gehabt',
  werden: 'wirst wird wurde wurden geworden', tun: 'tue tust tut tun tat getan', essen: 'isst ass gegessen iss',
  mogen: 'mag magst mochte mochten gemocht', wissen: 'weiss weisst wusste wussten gewusst', konnen: 'kann kannst konnte konnten gekonnt',
  durfen: 'darf darfst durfte durften', mussen: 'muss musst musste mussten', wollen: 'will willst wollte wollten', sollen: 'soll sollst sollte sollten',
  geben: 'gib gibst gibt gab gegeben', nehmen: 'nimm nimmst nimmt nahm genommen', sehen: 'sieh siehst sieht sah gesehen',
  lesen: 'lies liest las gelesen', sprechen: 'sprich sprichst spricht sprach gesprochen', helfen: 'hilf hilfst hilft half geholfen',
  vergessen: 'vergiss vergisst vergass vergessen', gelten: 'gilt galt gegolten', treffen: 'triff triffst trifft traf getroffen',
  fahren: 'fahrst fahrt fuhr gefahren', schlafen: 'schlafst schlaft schlief geschlafen', laufen: 'laufst lauft lief gelaufen',
  tragen: 'tragst tragt trug getragen', waschen: 'waschst wascht wusch gewaschen', halten: 'haltst halt hielt gehalten',
  bleiben: 'blieb blieben geblieben', schreiben: 'schrieb geschrieben', steigen: 'stieg gestiegen', gehen: 'ging gingen gegangen',
  kommen: 'kam kamen gekommen', stehen: 'stand standen gestanden', verstehen: 'verstand verstanden', bestehen: 'bestand bestanden',
  ziehen: 'zog zogen gezogen', stehlen: 'stiehlt stahl gestohlen', finden: 'fand gefunden', trinken: 'trank getrunken',
  bringen: 'brachte gebracht', denken: 'dachte gedacht', kennen: 'kannte gekannt', rufen: 'rief gerufen', heissen: 'hiess geheissen',
  liegen: 'lag gelegen', sitzen: 'sass gesessen', beginnen: 'begann begonnen', bitten: 'bat gebeten', fallen: 'fallst fallt fiel gefallen',
  gefallen: 'gefallst gefallt gefiel', anfangen: 'fangst fangt fing angefangen', fangen: 'fangst fangt fing gefangen', lassen: 'lasst liess gelassen',
}).map(([k, v]) => [k, v.split(' ')]));
function deMarkIdx(ex, w){
  const toks = [...ex.matchAll(DE_TOK)].map(m => ({t: m[0], f: DE_FOLD(m[0]), cap: /^[A-ZÄÖÜ]/.test(m[0]), i: m.index}));
  const forms = w.replace(/\s*\([^)]*\)/g, '').split(/\s*[,/]\s*/).map(p => p.replace(/^(der|die|das|sich)\s+/i, '').trim()).filter(Boolean);
  const hit = new Set();
  const verbForms = f => {   // every token a verb can be: stem + ending, ge…t, its irregular forms, split from its front part
    const pre = DE_SEP.find(p => f.startsWith(p) && (f.length - p.length >= 4 || DE_IRR[f.slice(p.length)]));
    const rest = pre ? f.slice(pre.length) : f, stem = rest.replace(/(en|n)$/, '');
    const ends = ['', 'e', 'st', 't', 'en', 'et', 'est', 'te', 'ten', 'test', 'tet', 'end'];
    const own = new Set([...ends.map(e => stem + e), ...ends.map(e => 'ge' + stem + e), ...(DE_IRR[rest] || []), rest]);
    if (f.startsWith('be') || f.startsWith('ver') || f.startsWith('er') || f.startsWith('ent')) for (const x of [...own]) if (x.startsWith('ge') && !(DE_IRR[rest] || []).includes(x)) own.delete(x);
    return {pre, own, whole: pre ? new Set([...own].map(x => x.startsWith('ge') && x !== rest ? pre + x : pre + x).concat([pre + 'zu' + rest])) : own};
  };
  for (const form of forms){
    const words = [...form.matchAll(DE_TOK)].map(m => DE_FOLD(m[0]));
    if (!words.length) continue;
    if (words.length > 1){   // a phrase: «Zum Wohl», «Guten Tag», «U-Bahn»: every word in a row
      let found = false;
      for (let i = 0; i + words.length <= toks.length; i++) if (words.every((x, k) => toks[i+k].f === x || (k < words.length - 1 && ['n', 'en', 's', 'r', 'm'].some(e => toks[i+k].f === x + e)))){ found = true; words.forEach((_, k) => hit.add(i+k)); }
      if (found) continue;
      const last = words[words.length - 1];   // «Rad fahren», «an sein», «auswendig lernen»: the verb moves, the other word stays
      if (words.length === 2 && (/(en|ern|eln)$/.test(last) || DE_IRR[last])){
        const {own} = verbForms(last), a = toks.findIndex(x => x.f === words[0]), b = toks.findIndex(x => own.has(x.f));
        if (a >= 0 && b >= 0){ hit.add(a); hit.add(b); }
      }
      continue;
    }
    const f = words[0], noun = /^[A-ZÄÖÜ]/.test(form), sep = DE_SEP.find(p => f.startsWith(p) && f.length - p.length >= 3);
    const verb = !noun && f.length > 3 && (/(en|ern|eln)$/.test(f) || DE_IRR[f] || (sep && DE_IRR[f.slice(sep.length)]));
    toks.forEach((x, i) => {
      if (x.f === f) return hit.add(i);
      if (noun){
        if (f.length >= 4 && ['n', 'en', 's', 'e', 'es', 'er', 'r', 'ern', 'nen'].some(e => x.f === f + e)) return hit.add(i);
        // inside a compound: Zahnschmerzen, Goethestraße, Lieblingsgetränk (a capital word made of this noun and another)
        if (f.length >= 4 && x.cap && x.f.length >= f.length + 3 && (x.f.startsWith(f) || x.f.endsWith(f))) return hit.add(i);
        return;
      }
      const base = f.replace(/-$/, ''), adj = [base, base.replace(/(er|e)$/, '')];   // kalt → kalte; jeder → jeden; eure → euren
      if (adj.some(b => b.length >= 2 && ['e', 'en', 'er', 'es', 'em', 'n', 'r', 's'].some(e => x.f === b + e))) return hit.add(i);
      if (f.endsWith('-') && x.f.startsWith(base) && x.f.length > base.length + 2) return hit.add(i);   // Lieblings- → Lieblingsessen
    });
    if (!verb) continue;
    const {pre, own, whole} = verbForms(f);
    toks.forEach((x, i) => {
      if (whole.has(x.f)) return hit.add(i);
      if (pre && own.has(x.f)){ const j = toks.findIndex((y, k) => k > i && y.f === pre); if (j > 0){ hit.add(i); hit.add(j); } }
      if (!pre && own.has(x.f)) hit.add(i);
    });
  }
  return [...hit].sort((a, b) => a - b).map(i => [toks[i].i, toks[i].i + toks[i].t.length]);
}
function deMark(ex, w){
  let h = '', p = 0;
  for (const [a, b] of langOf().markIdx(ex, w)){ h += esc(ex.slice(p, a)) + '<b class="de-wk">' + esc(ex.slice(a, b)) + '</b>'; p = b; }
  return h + esc(ex.slice(p));
}

/* line icons (24px, stroke = currentColor) for the kinds of material, so a lesson reads as its skills at a glance */
const LANG_ICON = {
  de: 'M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z',
  words: 'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z',
  dictate: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  speak: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3',
  hear: 'M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z',
  read: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8',
  yt: 'M5 3l14 9-14 9z',
  quiz: 'M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11',
  order: 'M3 6h7M3 12h11M3 18h5M17 8l3-3 3 3M20 5v14',
  fill: 'M4 20h16M6 16l9-9 3 3-9 9H6v-3z',
  play: 'M6 12h4M8 10v4M15 13h.01M18 11h.01M17.3 5H6.7a4 4 0 0 0-4 3.6L2 15a3 3 0 0 0 5.2 2.1L9 15h6l1.8 2.1A3 3 0 0 0 22 15l-.7-6.4A4 4 0 0 0 17.3 5z'
};
const langIcon = k => '<svg class="li" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+LANG_ICON[k]+'"/></svg>';
/* an answer option: «German», «German *» (the right one), «German || عربي», «German * || عربي».
   The translation shows under the option the reader picked, and under all of them once the right one is picked (.hq-ok),
   so it never gives the answer away; «Richtig/Falsch», «Ja/Nein» carry their meaning always (they frame the question, they aren't an answer). */
function hqOpt(s){
  const [d, ar = ''] = s.split(' || '), ok = / \*$/.test(d), t = d.replace(/ \*$/, '').trim();
  return {t, ok, ar: ar.trim(), fixed: !ar && langOf().fixed[t] || ''};
}
const hqBtn = o => '<button type="button" class="hq-o" dir="ltr" lang="'+langCode()+'" data-ok="'+(o.ok ? 1 : 0)+'">'+esc(o.t)+
  (o.ar || o.fixed ? '<span class="hq-oa'+(o.fixed ? ' on' : '')+'" dir="rtl" lang="ar">'+fmt(o.ar || o.fixed)+'</span>' : '')+'</button>';
const LANG_KIND = {de: 'حوار وجمل', words: 'كلمات', dictate: 'إملاء', speak: 'تحدّث', hear: 'استماع', read: 'قراءة', yt: 'فيديو', quiz: 'اختر', order: 'رتّب', fill: 'أكمل'};
/* what a lesson trains, counted from its teach: [[kind, n, label]] for the strip under the lesson's title and the lesson cards */
function langSkills(t){
  if (!t) return [];
  const n = {words: 0, hear: 0, dictate: 0, speak: 0, read: 0, yt: 0};
  for (const m of t.matchAll(/^~~~(words|hear|dictate|speak|read|yt)[^\n]*\n([\s\S]*?)^~~~[ \t]*$/gm)){
    const ls = m[2].split('\n').map(l => l.trim()).filter(Boolean);
    if (m[1] === 'hear' || m[1] === 'read') n[m[1]] += ls.filter(l => l.startsWith('? ')).length;
    else if (m[1] === 'yt') n.yt++;
    else n[m[1]] += ls.length;
  }
  // Arabic counting: 3 to 10 take the plural (٥ كلمات), 1, 2 and 11 up the singular (١٢ كلمة)
  const cnt = (x, one, many) => AR(x)+' '+(x >= 3 && x <= 10 ? many : one);
  const L = {words: x => cnt(x, 'كلمة', 'كلمات'), hear: x => cnt(x, 'سؤال استماع', 'أسئلة استماع'), read: x => cnt(x, 'سؤال قراءة', 'أسئلة قراءة'),
    dictate: x => cnt(x, 'جملة إملاء', 'جمل إملاء'), speak: x => cnt(x, 'جملة نطق', 'جمل نطق'), yt: () => 'فيديو'};
  return Object.keys(L).filter(k => n[k]).map(k => [k, n[k], L[k](n[k])]);
}
const skillsHTML = t => { const s = langSkills(t); return s.length ? '<div class="skills">'+s.map(([k, , l]) => '<span class="sk sk-'+k+'">'+langIcon(k)+l+'</span>').join('')+'</div>' : ''; };
function langFence(kind, lines, head){
  const code = langCode(), L = langOf(code);
  if (LANGS[kind]) kind = 'de';   // ~~~de, ~~~en: the same box, in the tab's language
  // every box says what kind of material it is (icon + name), then its own title if it has one
  const box = (cls, title, body) => '<div class="de-box '+cls+'"><div class="de-h">'+(LANG_KIND[kind] ? '<span class="de-k">'+langIcon(kind)+LANG_KIND[kind]+'</span>' : '')+(title ? '<span class="de-ttl">'+boxTitle(title, code)+'</span>' : '')+'</div>'+body+'</div>';
  if (kind === 'de'){
    const sp = deSpeakers(head), rows = lines.filter(l => l.trim()).map(l => {
      const x = deLine(l, sp);
      return '<div class="de-l'+(x.who ? ' de-who-'+x.voice : '')+'">'+sayBtns(x.de, x.voice)+(x.who ? '<b class="de-who">'+esc(x.who.replace(/_/g, ' '))+':</b> ' : '')+
        '<span class="de-t" lang="'+code+'" dir="ltr">'+esc(x.de)+'</span>'+(x.ar ? '<span class="de-ar">'+fmt(x.ar)+'</span>' : '')+'</div>';
    });
    return box('de-say', deTitle(head), '<div class="de-lines" dir="ltr">'+rows.join('')+'</div>'+(lines.some(l => l.includes(' || ')) ? '<button type="button" class="de-tr">أخفِ الترجمة</button>' : '')+'<p class="dtap-hint">اضغط على أي كلمة '+L.adj+' لترى معناها</p>');
  }
  if (kind === 'words'){
    // cards, not a table: on a phone a 3-column table pushed the meaning and the example off the screen (measured at 400px)
    const rows = lines.filter(l => l.trim()).map(l => {
      const [w, ar, ex0, exAr] = l.split(' | ').map(s => (s || '').trim()), [ex, exV] = deExample(ex0);
      const pic = langPic(w, code);
      return '<li class="de-wi">'+(pic ? '<span class="wc-pic" aria-hidden="true">'+pic+'</span>' : '')+'<div class="de-wd" dir="ltr" lang="'+code+'">'+sayBtns(w, 'm')+' <span class="de-w">'+deArt(w)+'</span></div><div class="de-wa">'+fmt(ar)+'</div>'+
        (ex ? '<div class="de-wx" dir="ltr" lang="'+code+'">'+sayBtns(ex, exV)+' <span class="de-wxt">'+deMark(ex, w)+'</span></div>' : '')+
        (ex && exAr ? '<div class="de-wxa">'+fmt(exAr)+'</div>' : '')+'</li>';
    });
    return box('de-words', head || '', '<ul class="de-wl">'+rows.join('')+'</ul>'+wordGame(lines, code, L)+
      '<p class="de-note">أُضيفت هذه الكلمات إلى «اختبرني» و«عليك مراجعة»: السؤال بالعربية، وأنت تقول الكلمة '+L.wordNote+'.</p>');
  }
  if (kind === 'dictate'){
    const items = lines.filter(l => l.trim()).map((l, i) => {
      // «S, A, L, A, H => Salah»: the sound says the left side, the answer is the right side (spelling drills)
      const x = deLine(l, {}), [say, ans] = x.de.includes(' => ') ? x.de.split(' => ') : [x.de, x.de];
      const k = 'dict:'+L.ns+deHash(x.voice+'|'+say+'|'+ans), ok = typeof store !== 'undefined' && store.get(k) === '1';
      return '<li class="dict'+(ok ? ' ok' : '')+'" data-ans="'+esc(ans)+'" data-k="'+esc(k)+'">'+sayBtns(say, x.voice)+
        '<input type="text" dir="ltr" lang="'+code+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="اكتب الجملة '+(i+1)+' التي سمعتها">'+
        '<button type="button" class="dict-go">تحقّق</button>'+deKeys()+'<div class="dict-res" role="status">'+(ok ? '✓ حللتها من قبل' : '')+'</div></li>';
    });
    return box('de-dict', head || 'استمع واكتب', '<p class="de-note">استمع إلى الجملة (مرة أو مرتين، والسلحفاة أبطأ)، واكتبها كما هي تمامًا. '+L.dictNote+'</p><ol class="dict-l">'+items.join('')+'</ol>');
  }
  if (kind === 'speak'){
    const items = lines.filter(l => l.trim()).map(l => {
      const x = deLine(l, {});
      return '<li class="spk" data-de="'+esc(x.de)+'">'+sayBtns(x.de, x.voice)+'<span class="de-t" lang="'+code+'" dir="ltr">'+esc(x.de)+'</span>'+(x.ar ? '<span class="de-ar">'+fmt(x.ar)+'</span>' : '')+
        '<span class="spk-c"><button type="button" class="spk-rec"><span class="spk-i" aria-hidden="true">'+SPK_MIC+'</span><span class="spk-tx">سجّل صوتك</span><span class="spk-time" hidden>0:00</span></button><button type="button" class="spk-me" hidden><span class="spk-i" aria-hidden="true">▶</span>صوتك</button><button type="button" class="spk-both" title="الأصل وبعده صوتك" aria-label="قارن: الأصل وبعده صوتك" hidden><span class="spk-i" aria-hidden="true">⇄</span>قارن</button></span></li>';
    });
    return box('de-speak', head || '', '<p class="de-note">استمع إلى الأصل، وسجّل صوتك وأنت تقولها، ثم استمع إليهما متتاليين بزر «قارن». يبقى التسجيل على جهازك ولا يُرسل إلى أي مكان، ويُحذف عند إغلاق الصفحة.</p><ol class="spk-l">'+items.join('')+'</ol>');
  }
  if (kind === 'yt'){
    const [id, ...t] = head.split(/\s+/), title = t.join(' ') || 'فيديو';
    if (!/^[\w-]{11}$/.test(id)) return '';
    const link = 'https://www.youtube.com/watch?v='+id;
    return box('de-yt', title, '<div class="yt-f"><iframe loading="lazy" title="'+esc(title)+'" allow="encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/'+id+'?hl='+code+'&amp;cc_lang_pref='+code+'"></iframe></div>'+
      '<p class="de-note">لا يظهر (لا يوجد اتصال أو حُذف)؟ <a href="'+link+'" target="_blank" rel="noopener">افتحه على YouTube</a>. الفيديو من YouTube (اسم القناة مكتوب تحته)، وليس من الموقع.</p>'+(lines.join('').trim() ? mdHTML(lines.join('\n')) : ''));
  }
  if (kind === 'hear'){
    // blocks: the sound (one or more lines, «f:»/«m:» or a speaker of the head), then «? question || عربي», then «- option» with « *» on the right one
    const sp = deSpeakers(head), blocks = [];
    let cur = null;
    for (const raw of lines){
      const l = raw.trim();
      if (!l) continue;
      if (l.startsWith('? ')){ if (cur) cur.qs.push({q: l.slice(2), opts: []}); continue; }
      if (l.startsWith('- ') && cur && cur.qs.length){ cur.qs[cur.qs.length-1].opts.push(hqOpt(l.slice(2))); continue; }
      if (!cur || cur.qs.length) blocks.push(cur = {say: [], qs: []});
      cur.say.push(deLine(l, sp));
    }
    const items = blocks.map((b, bi) => {
      const k = 'hear:'+L.ns+deHash(b.say.map(x => x.de).join('|'));
      const qs = b.qs.map((q, qi) => {
        const [qt, qa] = q.q.split(' || ');
        return '<div class="hq" data-k="'+esc(k+':'+qi)+'"><p class="hq-q"><span dir="ltr" lang="'+code+'">'+esc(qt)+'</span>'+(qa ? ' <span class="de-ar">'+fmt(qa)+'</span>' : '')+'</p>'+
          q.opts.map(hqBtn).join('')+'<span class="hq-r" role="status"></span></div>';
      }).join('');
      return '<li class="hear">'+b.say.map(x => sayBtns(x.de, x.voice)).join('')+' <span class="de-note">استمع (مرتين إن أردت)، ثم أجب</span>'+qs+
        '<details class="hear-t"><summary>أظهر النص</summary><div dir="ltr" lang="'+code+'">'+b.say.map(x => '<p>'+(x.who ? '<b>'+esc(x.who.replace(/_/g, ' '))+':</b> ' : '')+esc(x.de)+(x.ar ? '<span class="hear-ar" dir="rtl" lang="ar">'+fmt(x.ar)+'</span>' : '')+'</p>').join('')+'</div></details></li>';
    });
    return box('de-hear', deTitle(head) || 'استمع وأجب', '<ol class="hear-l">'+items.join('')+'</ol>');
  }
  if (kind === 'read'){
    // blocks: the text lines, then «? statement || عربي» and «- option» lines (« *» on the right one); a text line after questions starts the next text
    const blocks = [];
    let cur = null;
    for (const raw of lines){
      const l = raw.trim();
      if (!l) continue;
      if (l.startsWith('? ')){ if (cur) cur.qs.push({q: l.slice(2), opts: []}); continue; }
      if (l.startsWith('- ') && cur && cur.qs.length){ cur.qs[cur.qs.length-1].opts.push(hqOpt(l.slice(2))); continue; }
      if (!cur || cur.qs.length) blocks.push(cur = {text: [], qs: []});
      const [de, ar] = l.split(' || ');
      cur.text.push({de: de.trim(), ar: (ar || '').trim()});
    }
    const items = blocks.map(b => {
      const k = 'read:'+L.ns+deHash(b.text.map(x => x.de).join('|'));
      const qs = b.qs.map((q, qi) => {
        const [qt, qa] = q.q.split(' || ');
        return '<div class="hq" data-k="'+esc(k+':'+qi)+'"><p class="hq-q"><span dir="ltr" lang="'+code+'">'+esc(qt)+'</span>'+(qa ? ' <span class="de-ar">'+fmt(qa)+'</span>' : '')+'</p>'+
          q.opts.map(hqBtn).join('')+'<span class="hq-r" role="status"></span></div>';
      }).join('');
      const tr = b.text.filter(x => x.ar);
      return '<li class="hear read"><div class="read-t" dir="ltr" lang="'+code+'">'+b.text.map(x => '<p'+(x.ar ? ' data-ar="'+esc(x.ar)+'"' : '')+'>'+esc(x.de)+'</p>').join('')+'</div>'+qs+
        (tr.length ? '<details class="hear-t"><summary>أظهر الترجمة</summary>'+tr.map(x => '<p>'+fmt(x.ar)+'</p>').join('')+'</details>' : '')+'</li>';
    });
    return box('de-hear de-read', head || 'اقرأ وأجب', '<ol class="hear-l">'+items.join('')+'</ol>');
  }
  if (kind === 'quiz'){
    // «? question || عربي», «- option *», «> why»: like ~~~hear's questions, without the sound; the why opens once it is answered
    const qs = [];
    for (const raw of lines){
      const l = raw.trim();
      if (!l) continue;
      if (l.startsWith('? ')) qs.push({q: l.slice(2), opts: [], why: ''});
      else if (l.startsWith('- ') && qs.length) qs[qs.length-1].opts.push(hqOpt(l.slice(2)));
      else if (l.startsWith('> ') && qs.length) qs[qs.length-1].why = l.slice(2);
    }
    const items = qs.map(q => {
      const [qt, qa] = q.q.split(' || '), k = 'quiz:'+L.ns+deHash(qt+'|'+q.opts.map(o => o.t).join('|'));
      return '<div class="hq qz" data-k="'+esc(k)+'"><p class="hq-q">'+(/[\u0600-\u06FF]/.test(qt) ? '<span>'+fmt(qt)+'</span>' : '<span dir="ltr" lang="'+code+'">'+esc(qt)+'</span>')+(qa ? ' <span class="de-ar">'+fmt(qa)+'</span>' : '')+'</p>'+
        '<div class="hq-os">'+q.opts.map((o, i) => [parseInt(deHash(qt+'|'+i), 16), o]).sort((x, y) => x[0] - y[0]).map(x => hqBtn(x[1])).join('')+'</div><span class="hq-r" role="status"></span>'+(q.why ? '<div class="qz-why" hidden>'+fmt(q.why)+'</div>' : '')+'</div>';
    });
    return box('de-quiz', head || 'اختر الإجابة الصحيحة', items.join(''));
  }
  if (kind === 'order'){
    // «What / is / she / like? || عربي»: the pieces come mixed (the same mix every visit), the reader taps them into the line
    const items = lines.filter(l => l.trim()).map(l => {
      const [en, ar = ''] = l.split(' || '), parts = en.split(' / ').map(x => x.trim()).filter(Boolean), ans = parts.join(' ');
      const k = 'ord:'+L.ns+deHash(ans), mix = ordMix(parts, deHash(ans));
      return '<li class="ord" data-k="'+esc(k)+'" data-ans="'+esc(ans)+'">'+(ar ? '<p class="ord-q">'+fmt(ar.trim())+'</p>' : '')+
        '<div class="ord-a" dir="ltr" lang="'+code+'" aria-label="جملتك"></div><div class="ord-b" dir="ltr" lang="'+code+'">'+
        mix.map(x => '<button type="button" class="ord-t">'+esc(x)+'</button>').join('')+'</div><span class="hq-r" role="status"></span>'+
        '<button type="button" class="ord-show" hidden>أظهر الحل</button></li>';
    });
    return box('de-order', head || 'رتّب الكلمات', '<p class="de-note">اضغط على الكلمات بالترتيب الصحيح. وإذا أخطأت، اضغط على الكلمة في الأعلى لتعود إلى مكانها.</p><ol class="ord-l">'+items.join('')+'</ol>');
  }
  if (kind === 'fill'){
    // «She (be) [is] a teacher. || هي معلّمة.»: every [answer] is a gap the reader types into ([is not/isn't]: either is right), (hint) stays shown
    const items = lines.filter(l => l.trim()).map(l => {
      const [en, ar = ''] = l.split(' || '), parts = en.trim().split(/\[([^\]]+)\]/), k = 'fill:'+L.ns+deHash(en.trim());
      const ok = typeof store !== 'undefined' && store.get(k) === '1';
      // a gap stays on one line with what touches it («you [are]?», «ni[gh]t»), so a «?» or half a word never drops to a line of its own
      const gap = p => '<input type="text" class="fl-g" dir="ltr" lang="'+code+'" data-ans="'+esc(p)+'" size="'+Math.max(4, Math.max(...p.split('/').map(x => x.length)) + 1)+'" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="الفراغ"'+(ok ? ' value="'+esc(p.split('/')[0])+'"' : '')+'>';
      const s = parts.map((p, i) => i % 2 ? '' : esc(p)).map((t, i, a) => {
        if (i % 2) return '';
        const g = i + 1 < parts.length ? gap(parts[i + 1]) : '', nx = a[i + 2] || '', glue = (nx.match(/^[^\s]*/) || [''])[0];
        const tail = g ? (t.match(/[^\s]*$/) || [''])[0] : '';
        if (g && (glue || tail)){ a[i + 2] = nx.slice(glue.length); return t.slice(0, t.length - tail.length)+'<span class="fl-w">'+tail+g+glue+'</span>'; }
        return t+g;
      }).join('');
      return '<li class="fl'+(ok ? ' ok' : '')+'" data-k="'+esc(k)+'"><p class="fl-s" dir="ltr" lang="'+code+'">'+s+'</p>'+(ar ? '<p class="ord-q">'+fmt(ar.trim())+'</p>' : '')+
        '<button type="button" class="fl-go">تحقّق</button>'+deKeys()+'<span class="hq-r" role="status">'+(ok ? '✓ حللتها من قبل' : '')+'</span><button type="button" class="ord-show fl-show" hidden>أظهر الحل</button></li>';
    });
    return box('de-fill', head || 'أكمل', '<p class="de-note">اكتب الكلمة الناقصة في كل فراغ، ثم اضغط «تحقّق». وإذا وجدت كلمة بين قوسين فهي تساعدك.</p><ol class="ord-l">'+items.join('')+'</ol>');
  }
  return null;
}
/* a box's title: «Complete the sentences. (أكمل الجمل)» is a textbook rubric, the English left to right with the Arabic under it */
function boxTitle(t, code){
  const m = t.match(/^([^\u0600-\u06FF]+?)\s*\(([^)]*[\u0600-\u06FF][^)]*)\)\s*$/);
  if (m) return '<span class="de-rub" dir="ltr" lang="'+code+'">'+esc(m[1])+'</span><span class="de-rub-ar">'+esc(m[2])+'</span>';
  return /[\u0600-\u06FF]/.test(t) ? esc(t) : '<span dir="ltr" lang="'+code+'">'+esc(t)+'</span>';
}
/* ~~~fill: one line's gaps against their answers. Case counts in German (nouns), not in English; ’ is ', a final full stop is ignored */
function fillCheck(li){
  const L = langOf(), n = s => L.norm(s.replace(/[’‘]/g, "'")), cs = !!L.keys, r = li.querySelector('.hq-r');
  const gs = [...li.querySelectorAll('.fl-g')];
  if (gs.some(g => !g.value.trim())){ r.textContent = 'املأ كل الفراغات أولًا.'; return; }
  let note = '';
  const bad = gs.filter(g => {
    const got = n(g.value), alts = g.dataset.ans.split('/').map(n);
    if (alts.some(a => cs ? a === got : a.toLowerCase() === got.toLowerCase())) return false;
    if (cs && alts.some(a => L.ascii(a) === L.ascii(got))){ note = ' اكتب الحروف هكذا: '+g.dataset.ans.split('/')[0]; return false; }
    if (cs && alts.some(a => a.toLowerCase() === got.toLowerCase())){ note = ' انتبه للحرف الكبير: '+g.dataset.ans.split('/')[0]; }
    return true;
  });
  gs.forEach(g => g.classList.toggle('no', bad.includes(g)));
  if (!bad.length){ li.classList.add('ok'); li.classList.remove('bad'); r.textContent = '✓ صحيح.'+note; store.set(li.dataset.k, '1'); return; }
  li.classList.add('bad'); li.dataset.miss = +(li.dataset.miss || 0) + 1;
  r.textContent = '✗ ليست صحيحة. راجع القاعدة وحاول مرة أخرى.'+note;
  if (+li.dataset.miss >= 2) li.querySelector('.fl-show').hidden = false;
}
/* a picture for a card (js/lang-pics.js: LANG_PICS[code][word]): the word without its article, lower case */
function langPic(w, code){
  const m = typeof LANG_PICS !== 'undefined' && LANG_PICS[code];
  if (!m) return '';
  const k = w.split(/,\s*/)[0].replace(/\s*\([^)]*\)/g, '').replace(/^(a|an|the|to|der|die|das)\s+/i, '').trim().toLowerCase();
  return m[k] || '';
}
/* the pieces of an ~~~order line in a fixed mixed order (seeded by the line), never the right order itself */
function ordMix(parts, seed){
  let x = parseInt(seed, 16) || 1;
  const rnd = () => (x = Math.imul(x ^ (x >>> 15), 0x2c1b3c6d) >>> 0, (x >>> 8) / 16777216);
  const a = parts.slice();
  for (let n = 0; n < 6; n++){
    for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.join(' ') !== parts.join(' ') || a.length < 2) break;
  }
  return a;
}
/* the game after a word box, built from its own cards: «what does it mean?» (the word → its meaning) and «what did you hear?» (the sound → the word).
   Up to 4 questions, the other cards of the box are the wrong options. Nothing in it is new text, so nothing new to record. */
function wordGame(lines, code, L){
  const cards = lines.filter(l => l.trim()).map(l => { const [w, ar] = l.split(' | ').map(s => (s || '').trim()); return {w, ar, head: w.split(/,\s*/)[0]}; }).filter(c => c.w && c.ar);
  if (cards.length < 3) return '';
  const pick = (i, n) => { const o = []; for (let d = 1; o.length < n && d < cards.length; d++) o.push(cards[(i + d * 3) % cards.length]); return o.filter((c, j, a) => c !== cards[i] && a.indexOf(c) === j); };
  const order = (arr, seed) => arr.map((c, i) => [parseInt(deHash(seed+'|'+i), 16), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const step = Math.max(1, Math.floor(cards.length / 4)), qs = [];
  for (let i = 0, n = 0; i < cards.length && n < 4; i += step, n++){
    const c = cards[i], others = pick(i, 3);
    if (n % 2 === 0){
      const opts = order([c, ...others], c.w).map(o => '<button type="button" class="hq-o hq-ar" dir="rtl" lang="ar" data-ok="'+(o === c ? 1 : 0)+'">'+fmt(o.ar)+'</button>').join('');
      qs.push('<div class="hq wg" data-k="'+esc('wg:'+L.ns+deHash('m|'+c.w))+'"><p class="hq-q">ما معنى <b dir="ltr" lang="'+code+'">'+deArt(c.head)+'</b>؟ '+sayBtns(c.w, 'm')+'</p><div class="hq-os">'+opts+'</div><span class="hq-r" role="status"></span></div>');
    } else {
      const opts = order([c, ...others], c.w).map(o => '<button type="button" class="hq-o" dir="ltr" lang="'+code+'" data-ok="'+(o === c ? 1 : 0)+'">'+esc(o.head)+'</button>').join('');
      qs.push('<div class="hq wg" data-k="'+esc('wg:'+L.ns+deHash('h|'+c.w))+'"><p class="hq-q">استمع: ما الكلمة؟ '+sayBtns(c.w, 'm')+'</p><div class="hq-os">'+opts+'</div><span class="hq-r" role="status"></span></div>');
    }
  }
  return '<div class="wg-box"><div class="wg-h">'+langIcon('play')+'اختبر نفسك في هذه الكلمات</div>'+qs.join('')+'</div>';
}
const LANG_FENCES = ['de', 'en', 'words', 'dictate', 'speak', 'hear', 'read', 'yt', 'quiz', 'order', 'fill'];

/* ---------- playing ---------- */
let deAudio = null, deBtn = null, deTok = 0;
function deStop(){ deTok++; if (deAudio){ deAudio.pause(); deAudio = null; } if (deBtn){ deBtn.classList.remove('on'); deBtn = null; } if (window.speechSynthesis) speechSynthesis.cancel(); }
/* the clip is fetched and played from memory (a blob: URL), not handed to <audio> as an .mp3 link: download managers
   (IDM) catch every audio/mpeg the page loads and open their «download this file» window on each ▶ (owner, 9 Dec).
   A clip fetched once stays in memory for the visit. If fetch can't (file://, an old browser), the plain link is the fallback. */
const deBlobs = new Map();
/* one <audio> for every line, started (with a silent clip) inside the first click: a phone browser (Safari above all) only lets an element
   play if a click started it, and the clip itself arrives later, after the fetch */
const DE_SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
let deEl = null;
function deElement(){ if (!deEl){ deEl = new Audio(DE_SILENT); deEl.play().catch(() => {}); } return deEl; }
/* wait: how long the hosting has to answer (ms), and twice that for the clip itself; past it the fetch is dropped (AbortError) */
function deBlob(url, wait){
  if (!deBlobs.has(url)){
    const stop = wait ? new AbortController() : null;
    let t = stop && setTimeout(() => stop.abort(), wait);
    const got = fetch(url, stop ? {signal: stop.signal} : undefined).then(r => {
      if (!r.ok) throw new Error(r.status);
      if (stop){ clearTimeout(t); t = setTimeout(() => stop.abort(), wait * 2); }
      return r.blob();
    }).then(b => URL.createObjectURL(b));
    deBlobs.set(url, got.finally(() => clearTimeout(t)).catch(e => { deBlobs.delete(url); throw e; }));
  }
  return deBlobs.get(url);
}
/* the hosting didn't answer in time: for the next half minute a line waits one second for it, not five, before the next address or the browser's
   own voice reads it. Only the hosting has a limit: learnup.cloud, German's second address, gets the time it needs */
let langLate = 0;
const langWait = (url, code) => new URL(url, location.href).origin+'/' !== LANG_HOST[code] ? 0 : Date.now() < langLate ? 1000 : 5000;
/* plays one line; resolves when it ends (so «قارن» can play the model and then the recording) */
function deSay(de, v, slow, btn, code = langCode()){
  deStop();
  return new Promise(done => {
    const L = langOf(code), hash = deHash((v || 'm')+'|'+L.speech(de));
    const sl = slow && typeof LANG_SLOW !== 'undefined' && LANG_SLOW[code];   // {not: the few clips that have no slow one} (tools/meta.js)
    const hasSlow = !!sl && !sl.not.has(hash);
    const rate = slow && !hasSlow ? 0.7 : 1;
    const file = 'audio/'+code+(hasSlow ? '/slow/' : '/')+hash+'.mp3';
    const urls = langUrls(file, code);
    const speak = () => {
      // the last resort: the browser's own voice for the language (offline, no file). Not the course's voice, but better than silence
      if (!window.speechSynthesis) return done();
      const u = new SpeechSynthesisUtterance(L.speech(de)); u.lang = L.tts; u.rate = slow ? 0.7 : 0.95;
      u.onend = u.onerror = () => { if (btn) btn.classList.remove('on'); done(); };
      speechSynthesis.speak(u);
    };
    const tok = deTok, el = deElement();
    const play = (src, i, wait) => {
      if (tok !== deTok) return done();   // another line started (or stop) while this one was loading
      const a = deAudio = el;
      a.onended = () => { if (btn) btn.classList.remove('on'); done(); };
      // a clip that can't play says so twice (the error event and play()'s promise): only the first one moves on, or the line is read twice
      let left = false;
      const next = () => { if (left || tok !== deTok) return; left = true; tryUrl(i+1); };
      a.onerror = next;
      a.src = src; a.defaultPlaybackRate = a.playbackRate = rate; a.preservesPitch = true;
      a.play().catch(e => { if (!(e && e.name === 'AbortError')) next(); });
      // the plain link to a hosting that never answers has no error of its own
      if (wait && src === urls[i]) setTimeout(() => { if (!left && tok === deTok && a.readyState < 2){ a.onended = a.onerror = null; a.pause(); next(); } }, wait);
    };
    // a missing file (404) goes to the next address; fetch itself failing (file://, a host that doesn't allow it) falls back to the plain link;
    // a hosting that didn't answer in time (AbortError) isn't asked again
    const tryUrl = i => {
      if (i >= urls.length) return speak();
      const wait = langWait(urls[i], code);
      deBlob(urls[i], wait).then(src => play(src, i, wait), e => {
        const late = e && e.name === 'AbortError';
        if (late && wait > 1000) langLate = Date.now() + 30000;   // only a full wait says so: a host that needs 1.2 seconds gets its five back
        if (!late && !/^\d+$/.test(e && e.message)) return play(urls[i], i, wait);
        tok === deTok ? tryUrl(i+1) : done();
      });
    };
    if (btn){ btn.classList.add('on'); deBtn = btn; }
    tryUrl(0);
  });
}

/* ---------- dictation ---------- */
const deNorm = s => s.normalize('NFC').replace(/[„“”"«»]/g, '').replace(/\s+/g, ' ').trim().replace(/\s*([,.!?:;])/g, '$1').replace(/[.!?]+$/, '');
const deAscii = s => s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/Ä/g, 'Ae').replace(/Ö/g, 'Oe').replace(/Ü/g, 'Ue').replace(/ß/g, 'ss');
function dictCheck(li){
  const L = langOf(), shown = li.dataset.ans, want = L.norm(shown), got = L.norm(li.querySelector('input').value), res = li.querySelector('.dict-res');
  if (!got){ res.textContent = 'اكتب ما سمعته أولًا.'; return; }
  let ok = false, msg;
  if (got === want){ ok = true; msg = '✓ صحيح تمامًا.'; }
  else if (L.ascii(got) === L.ascii(want)){ ok = true; msg = '✓ صحيح، لكن اكتب هذه الحروف هكذا: '+shown; }
  else if (got.toLowerCase() === want.toLowerCase()) msg = '✗ الكلمات صحيحة لكن الحروف الكبيرة ليست صحيحة. '+L.caseNote+' الصحيح: '+shown;
  else {
    const w = want.split(' '), g = got.split(' '), bad = w.filter((x, i) => L.ascii(x).toLowerCase() !== L.ascii(g[i] || '').toLowerCase());
    msg = '✗ قارن كلمة بكلمة. الكلمات المختلفة: '+bad.join('، ')+'. الصحيح: '+shown;
  }
  res.textContent = msg;
  li.classList.toggle('ok', ok); li.classList.toggle('no', !ok);
  if (ok) store.set(li.dataset.k, '1');
}

/* a card's word in parts: "der Bruder, die Brüder" -> {base: "der Bruder", art: "der", noun: "Bruder", plural: "Brüder"}; "die Eltern (Plural)" -> base "die Eltern" */
function deForm(w){
  const clean = w.replace(/\s*\([^)]*\)\s*/g, ' ').trim(), [first, second] = clean.split(/,\s*/);
  const m = first.match(/^(der|die|das)\s+(.+)$/), p = second && second.match(/^(?:die\s+)?(.+)$/);
  return {base: first.trim(), art: m ? m[1] : '', noun: m ? m[2] : '', plural: p ? p[1].trim() : '', isNoun: !!m};
}
/* German's entry. artRe: the article in front of a card's word, coloured; fixed: the answers whose meaning shows before the answer;
   ns: the prefix of its saved answers ('' because German's were saved before there was a second language) */
LANGS.de = {
  tts: 'de-DE', ns: '', adj: 'ألماني', keys: DE_KEYS, speech: deSpeech, norm: deNorm, ascii: deAscii, markIdx: deMarkIdx,
  artRe: /(^|, )(der|die|das)\b/g, articles: ['der', 'die', 'das'],
  fixed: {Richtig: 'صح', Falsch: 'خطأ', Ja: 'نعم', Nein: 'لا'},
  form: deForm, stem: s => s.replace(/(en|n)$/, ''),
  exactNote: 'الحروف الكبيرة و ä ö ü ß مهمة.', artNote: 'الأداة ناقصة. يُحفظ الاسم مع أداته.',
  wordNote: 'مع أداتها وجمعها', sayHint: ': مع أداتها (der أو die أو das) وجمعها إن كانت اسمًا',
  dictNote: 'الحروف الكبيرة مهمة في الألمانية. لا يوجد ä في لوحة المفاتيح؟ اضغط على الحرف من الأزرار تحت الخانة، أو اكتب ae (و oe و ue و ss) وستُقبل مع تنبيه.',
  caseNote: 'في الألمانية يبدأ كل اسم (Name, Land, Stadt) بحرف كبير، وكذلك Sie (أنت، رسمي).'
};

/* ---------- recording (MediaRecorder; nothing leaves the device) ---------- */
const deRec = new WeakMap();
const SPK_MIC = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
const SPK_STOP = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
async function spkRecord(li, btn){
  const st = deRec.get(li) || {};
  if (st.rec && st.rec.state === 'recording'){ st.rec.stop(); return; }
  const tx = btn.querySelector('.spk-tx'), time = btn.querySelector('.spk-time'), icon = btn.querySelector('.spk-i');
  if (!navigator.mediaDevices || !window.MediaRecorder){ tx.textContent = 'هذا المتصفح لا يسجّل الصوت'; return; }
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({audio: true}); }
  catch (e){ tx.textContent = 'لا يوجد إذن للميكروفون (اسمح به من جانب شريط العنوان وحاول مرة أخرى)'; return; }
  const chunks = [], rec = new MediaRecorder(stream);
  rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
  rec.onstop = () => {
    stream.getTracks().forEach(t => t.stop());
    if (st.url) URL.revokeObjectURL(st.url);
    st.url = URL.createObjectURL(new Blob(chunks, {type: rec.mimeType}));
    clearInterval(st.tick); time.hidden = true; icon.innerHTML = SPK_MIC; tx.textContent = 'سجّل مرة أخرى'; btn.classList.remove('on');
    li.querySelector('.spk-me').hidden = li.querySelector('.spk-both').hidden = false;
  };
  st.rec = rec; deRec.set(li, st);
  rec.start(); icon.innerHTML = SPK_STOP; tx.textContent = 'أوقف'; btn.classList.add('on');
  const t0 = Date.now(); time.textContent = '0:00'; time.hidden = false;
  st.tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); time.textContent = Math.floor(s / 60)+':'+String(s % 60).padStart(2, '0'); }, 250);
}
/* a tapped piece moves between the bank and the line; when the bank is empty the line is checked */
function ordTap(t){
  const li = t.closest('.ord'), a = li.querySelector('.ord-a'), b = li.querySelector('.ord-b'), r = li.querySelector('.hq-r');
  if (li.classList.contains('ok')) return;
  (t.parentElement === a ? b : a).appendChild(t);
  li.classList.remove('bad'); r.textContent = '';
  if (b.children.length) return;
  const got = [...a.children].map(x => x.textContent).join(' ');
  if (got === li.dataset.ans){ li.classList.add('ok'); r.textContent = '✓ صحيح'; store.set(li.dataset.k, '1'); }
  else { li.classList.add('bad'); li.dataset.miss = +(li.dataset.miss || 0) + 1; r.textContent = '✗ الترتيب ليس صحيحًا. اضغط على الكلمة التي في غير مكانها لتعود، وحاول مرة أخرى.'; if (+li.dataset.miss >= 2) li.querySelector('.ord-show').hidden = false; }
}
function spkMine(li){ const st = deRec.get(li); if (!st || !st.url) return Promise.resolve(); deStop(); return new Promise(done => { const a = deAudio = new Audio(st.url); a.onended = a.onerror = done; a.play().catch(done); }); }

if (typeof document !== 'undefined'){
  // a letter button must not take the focus from the field: the caret stays put and the phone keyboard stays open
  document.addEventListener('mousedown', e => { if (e.target.closest && e.target.closest('.de-key')) e.preventDefault(); });
  document.addEventListener('click', e => {
    const dk = e.target.closest('.de-key');
    if (dk){
      const f = deKeyField(dk.closest('.de-keys'));
      if (!f || f.disabled || f.readOnly) return;
      const a = f.selectionStart == null ? f.value.length : f.selectionStart, z = f.selectionEnd == null ? a : f.selectionEnd;
      f.setRangeText(dk.dataset.ch, a, z, 'end');
      f.focus();
      f.dispatchEvent(new Event('input', {bubbles: true})); // saves the note like typing does
      return;
    }
    const sb = e.target.closest('.say-b');
    if (sb){ const s = sb.closest('.say'); deSay(s.dataset.de, s.dataset.v, sb.classList.contains('say-slow'), sb, s.dataset.l || 'de'); return; }
    const tr = e.target.closest('.de-tr');
    if (tr){ const b = tr.closest('.de-box'), off = b.classList.toggle('no-tr'); tr.textContent = langCode() === 'de' ? (off ? 'اظهر الترجمة' : 'اخفي الترجمة') : off ? 'أظهر الترجمة' : 'أخفِ الترجمة'; return; }
    const ho = e.target.closest('.hq-o');
    if (ho){
      const q = ho.closest('.hq'), ok = ho.dataset.ok === '1';
      q.querySelectorAll('.hq-o').forEach(b => b.classList.remove('picked', 'right', 'wrong'));
      ho.classList.add('picked', ok ? 'right' : 'wrong');
      q.querySelector('.hq-r').textContent = ok ? '✓ صحيح' : q.classList.contains('qz') ? '✗ ليست صحيحة. راجع القاعدة وحاول مرة أخرى.' : q.classList.contains('wg') ? '✗ ليست صحيحة. انظر إلى البطاقة مرة أخرى وحاول.' : q.closest('.read') ? '✗ ليست صحيحة. ارجع إلى النص وابحث عن الجملة التي تتحدث عن ذلك.' : '✗ ليست صحيحة. استمع مرة أخرى، وركّز على الكلمة التي تجيب عن السؤال.';
      if (ok){ store.set(q.dataset.k, '1'); q.classList.add('hq-ok'); const w = q.querySelector('.qz-why'); if (w) w.hidden = false; }
      return;
    }
    const fg = e.target.closest('.fl-go');
    if (fg){ fillCheck(fg.closest('.fl')); return; }
    const fs = e.target.closest('.fl-show');
    if (fs){ const li = fs.closest('.fl'); li.querySelector('.hq-r').textContent = 'الحل: '+[...li.querySelectorAll('.fl-g')].map(g => g.dataset.ans.split('/').join(' أو ')).join(' | '); fs.hidden = true; return; }
    const ot = e.target.closest('.ord-t');
    if (ot){ ordTap(ot); return; }
    const os = e.target.closest('.ord-show');
    if (os){ const li = os.closest('.ord'); li.querySelector('.hq-r').textContent = 'الحل: '+li.dataset.ans; os.hidden = true; return;
    }
    const dg = e.target.closest('.dict-go');
    if (dg){ dictCheck(dg.closest('.dict')); return; }
    const rb = e.target.closest('.spk-rec');
    if (rb){ spkRecord(rb.closest('.spk'), rb); return; }
    const mb = e.target.closest('.spk-me');
    if (mb){ spkMine(mb.closest('.spk')); return; }
    const bb = e.target.closest('.spk-both');
    if (bb){ const li = bb.closest('.spk'), s = li.querySelector('.say'); deSay(s.dataset.de, s.dataset.v, false, null, s.dataset.l || 'de').then(() => spkMine(li)); return; }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches && e.target.matches('.dict input')){ e.preventDefault(); dictCheck(e.target.closest('.dict')); }
    if (e.key === 'Enter' && e.target.matches && e.target.matches('.fl-g')){ e.preventDefault(); fillCheck(e.target.closest('.fl')); }
  });
  document.addEventListener('focusin', e => { if (e.target.matches && e.target.matches('.fl-g')){ e.target.closest('.fl').querySelectorAll('.fl-g').forEach(g => g.classList.toggle('last', g === e.target)); } });
}
