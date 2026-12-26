// Where each item of syllabus/de-a1.json is taught (read by tools/de/syllabus.js). One line per item:
//   id | lesson | evidence
// lesson: a short alias (1.3 = unit 1, lesson 3; u4 = unit 4 as a whole, with its projects) or the lesson's cmd;
// «gap» = known hole (evidence = what's missing), «skip» = doesn't apply (evidence = why).
// evidence: a case-insensitive regex that must really be in that lesson, or the item counts as missing.
const units = [
  ['Hallo! Guten Tag!', 'Ich heiße …', 'Das Alphabet', 'Die Aussprache', 'Ich komme aus …', 'Die Zahlen 0–100', 'Prüfung: Sprechen Teil 1', 'Echtes Gespräch: Ist hier noch frei?'],
  ['Wie spät ist es?', 'Am Montag um acht', 'Im Januar, im Sommer', 'Ich stehe um sieben Uhr auf', 'Hast du am Samstag Zeit?', 'Prüfung: Hören Teil 3, Schreiben Teil 2', 'Echtes Gespräch: Da kann ich leider nicht'],
  ['Ich esse gern Fisch', 'Ich möchte einen Kaffee', 'Wo finde ich Reis?', 'Was kostet das?', 'Die Rechnung, bitte!', 'Prüfung: Sprechen Teil 2 und 3, Hören Teil 2', 'Echtes Gespräch: Ist da Fleisch drin?'],
  ['Das ist meine Mutter', 'Hast du Geschwister?', 'Sein Bruder, ihre Schwester', 'Wie sieht sie aus?', 'Herzlichen Glückwunsch!', 'Das gefällt mir!', 'Ach so! Stimmt genau.', 'Prüfung: Lesen Teil 1, Hören Teil 1', 'Echtes Gespräch: Echt? Ihr seid Zwillinge?'],
  ['Meine Wohnung hat drei Zimmer', 'Das Sofa steht im Wohnzimmer', 'Ist die Wohnung noch frei?', 'Können Sie mir helfen?', 'Wohin stellen wir das Sofa?', 'Hier darf man nicht rauchen', 'Prüfung: Lesen Teil 2 und 3', 'Echtes Gespräch: Also, das Sofa bleibt hier?'],
  ['Was sind Sie von Beruf?', 'Ich arbeite von acht bis fünf', 'Rufen Sie bitte an!', 'Ich will Ärztin werden', 'Was hast du gestern gemacht?', 'Prüfung: Schreiben Teil 2, Hören Teil 3, Sprechen Teil 2', 'Echtes Gespräch: Und, wie war Ihr Wochenende?'],
  ['Mir geht es nicht gut', 'Ich brauche einen Termin', 'Seit wann haben Sie das?', 'Dreimal am Tag nach dem Essen', 'Ruf schnell einen Krankenwagen!', 'Prüfung: Hören Teil 1, Lesen Teil 3, Sprechen Teil 3', 'Echtes Gespräch: Oje, das tut mir leid!'],
  ['Wie komme ich zum Bahnhof?', 'Ich fahre mit dem Bus', 'Eine Fahrkarte nach Hamburg, bitte', 'Wohin gehst du? Ins Kino', 'Wie ist das Wetter?', 'Der Zug ist schneller als der Bus', 'Prüfung: Hören Teil 2, Lesen Teil 2, Schreiben Teil 1', 'Echtes Gespräch: Also zuerst links, dann rechts?'],
  ['Ich möchte mich anmelden', 'Ich würde gern ein Konto eröffnen', 'Dieses Paket geht nach Ägypten', 'Gehört das Ihnen?', 'Wie sagt man das auf Deutsch?', 'Wohnen, die Wohnung, der Bewohner', 'Prüfung: formeller Brief, Hören Teil 3, Sprechen Teil 2', 'Echtes Gespräch: Hassan mit Doppel-S, bitte!'],
  ['Was machst du in deiner Freizeit?', 'Hast du ein Haustier?', 'Was kommt heute im Fernsehen?', 'Ich suche das im Internet', 'Prüfung: Freizeit und Medien', 'Echtes Gespräch: Hast du Lust auf ein Picknick?'],
  ['Wollen wir uns duzen?', 'Können Sie mich bitte korrigieren?', 'So lerne ich Wörter und Grammatik', 'Ich verstehe das Wichtigste', 'Kannst du das kurz übersetzen?', 'Prüfung: Kurs und Lernen', 'Echtes Gespräch: Moment mal, wie heißt das noch?'],
  ['Mein Sohn ist heute krank', 'Ich komme zur Beratung', 'Ich habe eine neue Adresse', 'Bitte Schutzbrille tragen!', 'Prüfung: Schule, Bank, Arbeit', 'Echtes Gespräch: Meine Karte funktioniert nicht!'],
  ['Grammatik auf einen Blick', 'Modelltest 1', 'Modelltest 2', 'Modelltest 3', 'Modelltest 4: ÖSD', 'Modelltest 5: telc'],
];
const alias = {};
units.forEach((u, i) => { alias['u' + (i + 1)] = 'unit:' + (i + 1); u.forEach((c, j) => { alias[(i + 1) + '.' + (j + 1)] = c; }); });
const lines = String.raw`
# ── exam parts ──
exam:hoeren-1 | 7.6 | Hören Teil 1
exam:hoeren-2 | 8.7 | Hören Teil 2
exam:hoeren-3 | 2.6 | Hören Teil 3
exam:lesen-1 | 4.8 | Lesen Teil 1
exam:lesen-2 | 5.7 | Teil 2
exam:lesen-3 | 5.7 | Teil 3
exam:schreiben-1 | 8.7 | Schreiben Teil 1
exam:schreiben-2 | 2.6 | Schreiben Teil 2
exam:sprechen-1 | 1.7 | Sprechen Teil 1
exam:sprechen-2 | 3.6 | Teil 2
exam:sprechen-3 | 3.6 | Teil 3
exam:bewertung-schreiben | 2.6 | المعايير
exam:bewertung-sprechen | 1.7 | درج|نقط
exam:bestehen | 13.2 | ٦٠|60
exam:osd-lesen-1 | 13.5 | ÖSD Lesen Aufgabe 1
exam:osd-lesen-2 | 13.5 | ÖSD Lesen Aufgabe 2
exam:osd-lesen-3 | 13.5 | ÖSD Lesen Aufgabe 3
exam:osd-hoeren-1 | 13.5 | ÖSD Hören Aufgabe 1
exam:osd-hoeren-2 | 13.5 | ÖSD Hören Aufgabe 2
exam:osd-hoeren-3 | 13.5 | ÖSD Hören Aufgabe 3
exam:osd-schreiben-1 | 13.5 | Aufgabe 1: استمارة
exam:osd-schreiben-2 | 13.5 | Aufgabe 2: رد على إيميل|Aufgabe 2: ردّ على رسالة
exam:osd-sprechen-1 | 13.5 | ٤ مواضيع من ٦
exam:osd-sprechen-2 | 13.5 | Aufgabe 2 \(اوصف صورة\)|Aufgabe 2 \(صِف صورة\)
exam:osd-sprechen-3 | 13.5 | Aufgabe 3 \(رول بلاي\)|Aufgabe 3 \(لعب أدوار\)
exam:osd-bestehen | 13.5 | ٣٨ من ٧٥
exam:osd-plurizentrik | 13.5 | Jänner
exam:telc-sprachbausteine | 13.6 | telc Sprachbausteine
exam:telc-hoeren-a | 13.6 | telc Hören Teil A
exam:telc-hoeren-b | 13.6 | telc Hören Teil B
exam:telc-hoeren-antworten-a | 13.6 | telc Hören und antworten Teil A
exam:telc-hoeren-antworten-b | 13.6 | telc Hören und antworten Teil B
exam:telc-lesen-a | 13.6 | telc Lesen Teil A
exam:telc-lesen-b | 13.6 | telc Lesen Teil B
exam:telc-lesen-c | 13.6 | telc Lesen Teil C
exam:telc-schreiben-a | 13.6 | Teil A: استمارة لحد تاني|Teil A: استمارة لشخص آخر
exam:telc-schreiben-b | 13.6 | Teil B: إيميل|Teil B: رسالة إلكترونية
exam:telc-sprechen-a | 13.6 | Teil A \(٦ نقط\)|Teil A \(٦ نقاط\)
exam:telc-sprechen-b | 13.6 | Teil B \(٧ نقط\)|Teil B \(٧ نقاط\)
exam:telc-sprechen-c | 13.6 | Teil C \(٧ نقط\)|Teil C \(٧ نقاط\)
exam:telc-bestehen | 13.6 | ١٠٠، والنجاح ٦٠

# ── grammar ──
grammar:verb-prasens-aller-verben-der-wortliste | 1.2 | Präsens|ich heiße
grammar:verb-perfekt-arbeiten-bleiben-essen-fahren-fragen-glauben-haben-lesen-lernen-machen-schlafen-sehen-passieren-trinken-verstehen | 6.5 | Perfekt
grammar:verb-ausgewahlte-partizipien-geoffnet-geschlossen | 2.2 | geöffnet
grammar:verb-prateritum-von-haben-und-sein-1-und-3-person-hatte-war | 6.5 | hatte
grammar:verb-indikativ | 1.2 | ich heiße
grammar:verb-konjunktiv-ii-als-feste-wendung-ich-mochte-ich-wurde-gern-ich-hatte-gern | 9.2 | würde gern
grammar:verb-imperativ-du-ihr-sie | 6.3 | Imperativ
grammar:verb-modalverben-im-prasens-konnen-wollen-mussen-durfen-sollen-mochten | 6.4 | wollen
grammar:verb-verben-mit-trennbarem-prafix | 2.4 | trennbar
grammar:nomen-genus-der-die-das | 1.1 | der|die|das
grammar:nomen-singular-und-plural-der-nomen-der-wortliste | 4.2 | Plural
grammar:nomen-kasus-nominativ-akkusativ-dativ | 5.2 | Dativ
grammar:nomen-genitiv-bei-eigennamen-karls-freunde | 4.3 | Annas|Karls|Peters
grammar:nomen-genitiv-rezeptiv-die-nummer-des-wagens | 9.1 | \bdes\b
grammar:artikelworter-bestimmter-artikel-der-die-das-die | 1.1 | der|die|das
grammar:artikelworter-demonstrativartikel-dieser-diese-dieses | 9.3 | dieses
grammar:artikelworter-unbestimmter-artikel-ein-eine-ein | 3.2 | einen
grammar:artikelworter-nullartikel-ich-esse-gern-fleisch | 3.1 | Nullartikel
grammar:artikelworter-possessivartikel-mein-dein-sein-ihr-ihr-unser-euer | 4.3 | unser
grammar:artikelworter-negativartikel-kein | 3.3 | kein
grammar:pronomen-indefinitpronomen-man-etwas-nichts-mehr-alles-welch | 5.6 | \bman\b
grammar:pronomen-personalpronomen-im-nominativ | 1.2 | \bich\b
grammar:pronomen-personalpronomen-im-akkusativ-mich-dich-ihn-sie-es | 5.4 | \bihn\b
grammar:pronomen-personalpronomen-im-dativ-bei-danken-gehoren-helfen-es-geht-mir-dir-euch-ihnen | 9.4 | gehört
grammar:pronomen-reflexivpronomen-sich-uns-wir-sehen-uns-morgen | 7.2 | \bsich\b|\buns\b
grammar:pronomen-fragepronomen-wer-was-wen-wem | 9.1 | \bwem\b
grammar:adjektiv-pradikativ-das-haus-ist-modern | 5.1 | ist (groß|klein|hell|modern|teuer)
grammar:adjektiv-adverbial-ich-lese-gern | 3.1 | gern
grammar:adjektiv-komparation-gern-lieber-gut-besser | 3.1 | lieber
grammar:adjektiv-zahlworter-grund-und-ordnungszahlen | 2.3 | erste
grammar:praposition-temporal-an-dativ-am-montag | 2.2 | am Montag
grammar:praposition-temporal-ab-dativ-ab-februar | 2.3 | \bab\b
grammar:praposition-temporal-fur-akkusativ-fur-drei-wochen | 7.4 | für (drei|zwei|eine)
grammar:praposition-temporal-in-dativ-im-sommer | 2.3 | im Sommer
grammar:praposition-temporal-nach-dativ-nach-dem-essen | 7.4 | nach dem Essen
grammar:praposition-temporal-uber-uber-20-minuten | 8.2 | über zwanzig Minuten
grammar:praposition-temporal-um-um-halb-sieben | 2.1 | um halb
grammar:praposition-temporal-von-bis | 6.2 | von .{1,20} bis
grammar:praposition-temporal-vor-dativ-vor-dem-konzert | 7.4 | vor dem
grammar:praposition-lokal-an-dativ-akkusativ | 5.5 | an die Wand
grammar:praposition-lokal-auf-dativ | 5.2 | auf dem
grammar:praposition-lokal-aus-dativ-aus-italien | 1.5 | aus
grammar:praposition-lokal-bei-dativ-bei-familie-muller | 6.1 | \bbei\b
grammar:praposition-lokal-in-dativ-akkusativ-im-park-in-die-stadt | 5.5 | in die Küche
grammar:praposition-lokal-nach-landernamen-nach-paris | 8.3 | nach Hamburg
grammar:praposition-lokal-von-nach | 8.4 | von .{1,25} nach
grammar:praposition-lokal-unter-dativ-unter-der-nummer | 6.3 | unter der Nummer
grammar:praposition-lokal-zu-dativ-zur-schule | 8.1 | zum Bahnhof
grammar:praposition-modal-aus-dativ-aus-plastik | 5.2 | aus Plastik
grammar:praposition-modal-fur-akkusativ-fur-dich | 4.5 | für (dich|mich|Sie)
grammar:praposition-modal-mit-dativ-mit-dem-auto | 8.2 | mit dem
grammar:praposition-modal-ohne-akkusativ-ohne-hilfe | 3.2 | ohne Zucker
grammar:syntax-verbzweitstellung | 2.2 | Am Montag (gehe|habe|arbeite|ist|bin)
grammar:syntax-verberganzung-nominativ-akkusativ-dativ-danken-gehoren-geben-helfen-lokal-qualitativerganzung | 5.4 | helfen
grammar:syntax-satzklammer-trennbare-verben-modalverb-infinitiv-perfekt | 2.4 | Satzklammer
grammar:syntax-negation-mit-nicht-und-kein | 3.3 | nicht
grammar:syntax-entscheidungsfrage-ja-nein | 1.5 | Kommst du|Sprechen Sie
grammar:syntax-erganzungsfrage-w-fragen | 1.2 | Wie heißen
grammar:syntax-satzverbindungen-und-oder-aber-denn-dann | 9.5 | \bdenn\b
grammar:wortbildung-nomen-auf-er-arbeiter-und-ung-wohnung | 9.6 | -ung: الحاجة أو العملية|-ung: الشيء أو العملية
grammar:wortbildung-feminine-formen-auf-in-kollegin | 6.1 | -in
grammar:wortbildung-komposita-reisegruppe-zahnarzt-passfoto | 9.6 | Reisegruppe
grammar:wortbildung-partizip-als-nomen-reisender | 9.6 | der Reisende
grammar:wortbildung-adjektive-mit-un-los-bar-unbekannt-arbeitslos-erreichbar | 9.6 | arbeitslos
grammar:wortbildung-farbkomposita-hellblau-dunkelblau | 9.6 | hellblau

# ── word groups ──
group:zahlen-grundzahlen-0-100-hundert-tausend-million-milliarde | 2.3 | tausend
group:zahlen-ordnungszahlen-erste-zweite-dritte-vierte | 2.3 | erste
group:zahlen-bruchzahlen-ein-halb-ein-viertel | 3.4 | Viertel|halb
group:datum-jahreszahlen-neunzehnhundertneunundneunzig-zweitausendvierzehn | 2.3 | neunzehnhundert
group:datum-datum-der-erste-marz-am-zwolften-vierten | 2.3 | am [a-zäöü]+ten
group:uhrzeit-offizielle-uhrzeit-sieben-uhr-funfzehn-dreizehn-uhr-siebzehn | 2.1 | dreizehn Uhr|Uhr fünfzehn
group:uhrzeit-umgangssprachliche-uhrzeit-viertel-vor-zwei-halb-drei-funf-nach-eins | 2.1 | Viertel vor
group:zeitmasse-die-sekunde-die-minute-die-stunde-der-tag-die-woche-das-jahr | 2.1 | Minute
group:wochentage-montag-bis-sonntag-samstag-sonnabend-das-wochenende | 2.2 | Sonnabend
group:tageszeiten-der-morgen-der-vormittag-der-mittag-der-nachmittag-der-abend-die-nacht | 2.2 | Vormittag
group:monate-januar-bis-dezember | 2.3 | Januar
group:jahreszeiten-der-fruhling-das-fruhjahr-der-sommer-der-herbst-der-winter | 2.3 | Herbst
group:wahrungen-euro-cent | 3.4 | Cent
group:masse-und-gewichte-meter-zentimeter-kilometer-quadratmeter | 5.1 | Quadratmeter
group:masse-und-gewichte-grad-uber-unter-null-prozent | 8.5 | Grad
group:masse-und-gewichte-liter-gramm-pfund-kilo | 3.4 | Liter
group:lander-und-nationalitaten-land-bewohner-nationalitat-deutschland-der-die-deutsche-deutsch | 1.5 | Deutsch
group:lander-und-nationalitaten-angabe-der-eigenen-herkunft-agypten-agypter-agypterin-agyptisch | 1.5 | Ägypten
group:farben-schwarz-weiss-grau-rot-blau-gelb-grun-braun | 4.4 | braun
group:himmelsrichtungen-der-norden-der-suden-der-westen-der-osten | 8.5 | Norden

# ── themes ──
theme:person-name | 1.2 | Ich heiße
theme:person-adresse | 9.1 | Adresse
theme:person-telefon | 1.6 | Telefonnummer
theme:person-geburtsdatum | 9.1 | geboren am|Geburtsdatum
theme:person-geburtsort | 9.1 | Geburtsort
theme:person-alter | 1.6 | Jahre alt
theme:person-geschlecht | 9.1 | Geschlecht
theme:person-familienstand-familie | 4.2 | verheiratet
theme:person-personliche-beziehungen | 4.4 | Freund
theme:person-staatsangehorigkeit-nationalitat-herkunft | 1.5 | Ich komme aus
theme:person-aussehen | 4.4 | sieht .{0,20} aus
theme:person-gewohnheiten-tagesablauf | 2.4 | stehe .{0,20} auf
theme:wohnen-wohnung | 5.1 | Wohnung
theme:wohnen-raume | 5.1 | Zimmer
theme:wohnen-einrichtung-mobel | 5.2 | Sofa
theme:wohnen-haushalt-technische-einrichtungen | 5.2 | Kühlschrank|Waschmaschine
theme:wohnen-miete-mietverhaltnis | 5.3 | Miete
theme:wohnen-wohnungswechsel | 5.4 | umziehen|Umzug
theme:umwelt-pflanzen | 10.2 | die Pflanze
theme:umwelt-tiere | 10.2 | das Haustier
theme:umwelt-klima-wetter | 8.5 | Wetter
theme:reisen-verkehr-privater-und-offentlicher-verkehr | 8.2 | Bus
theme:reisen-verkehr-reisen | 8.3 | Fahrkarte
theme:reisen-verkehr-unterkunft | 8.5 | Hotel
theme:reisen-verkehr-gepack | 8.5 | Koffer|Gepäck
theme:essen-trinken-nahrungsmittel | 3.1 | Fisch
theme:essen-trinken-mahlzeiten | 3.1 | Frühstück
theme:essen-trinken-speisen | 3.5 | Suppe|Salat|Schnitzel
theme:essen-trinken-getranke | 3.2 | Kaffee
theme:essen-trinken-lokale-restaurant-cafe | 3.5 | Restaurant|Café
theme:einkaufen-gebrauchsartikel-geschafte | 3.3 | Supermarkt
theme:einkaufen-gebrauchsartikel-preis-bezahlen | 3.4 | kostet
theme:einkaufen-gebrauchsartikel-lebensmittel | 3.3 | Reis
theme:einkaufen-gebrauchsartikel-kleidung | 3.4 | Größe|Jacke|Hose|Schuhe
theme:dienstleistungen-post | 9.3 | Paket
theme:dienstleistungen-telekommunikation | 6.3 | anrufen|Telefon
theme:dienstleistungen-banken | 9.2 | Konto
theme:dienstleistungen-polizei | 9.4 | Polizei
theme:erziehung-ausbildung-lernen-kinderbetreuung | 4.8 | Kindergarten
theme:erziehung-ausbildung-lernen-schule | 6.1 | Schule
theme:erziehung-ausbildung-lernen-sprachen-lernen | 9.5 | Wie sagt man
theme:arbeit-beruf-arbeitsplatz | 6.1 | Beruf
theme:arbeit-beruf-urlaub | 6.2 | Urlaub
theme:freizeit-unterhaltung-interessen | 10.1 | Was machst du in deiner Freizeit
theme:freizeit-unterhaltung-sport-treiben | 7.5 | Sport
theme:freizeit-unterhaltung-radio-fernsehen | 10.3 | das Fernsehen
theme:freizeit-unterhaltung-internet | 10.4 | das Internet
theme:freizeit-unterhaltung-lekture-presse | 10.3 | die Zeitschrift

# ── speech acts ──
act:informationsaustausch-benennen-definieren-identifizieren | 4.1 | Das ist
act:informationsaustausch-beschreiben | 4.4 | sieht .{0,20} aus
act:informationsaustausch-erklaren | 9.5 | Das heißt|bedeutet
act:informationsaustausch-berichten | 6.5 | gestern
act:informationsaustausch-mitteilung-ankundigung | 2.6 | رسايل صوتية|رسائل صوتية
act:informationsaustausch-nachfrage | 1.3 | Wie bitte
act:informationsaustausch-zweck-und-bestimmung-angeben | 10.4 | Wofür
act:informationsaustausch-wissen-unwissen | 4.7 | weiß es nicht
act:bewertung-kommentar-meinung-ansicht | 4.6 | Ich finde
act:bewertung-kommentar-zufriedenheit-unzufriedenheit | 4.6 | zufrieden
act:bewertung-kommentar-gefallen-missfallen | 4.6 | gefällt mir
act:bewertung-kommentar-interesse-desinteresse | 4.6 | interessiert mich
act:bewertung-kommentar-billigung-missbilligung | 2.5 | gute Idee
act:bewertung-kommentar-zustimmung-ablehnung | 4.7 | Einverstanden
act:bewertung-kommentar-wunsch | 3.2 | möchte
act:bewertung-kommentar-vorlieben | 3.1 | lieber
act:bewertung-kommentar-wichtigkeit | 6.4 | wichtig
act:bewertung-kommentar-verneinen-widerspruch | 4.7 | Doch
act:bewertung-kommentar-beschwerde | 7.2 | Beschwerde
act:bewertung-kommentar-rechtfertigung-begrundung | 9.5 | \bdenn\b
act:gefuhlsausdruck-freude-bedauern | 2.5 | Schade
act:gefuhlsausdruck-neigung-abneigung | 3.1 | mag
act:gefuhlsausdruck-gelassenheit-gleichgultigkeit | 5.2 | egal
act:gefuhlsausdruck-mitgefuhl | 7.1 | Gute Besserung
act:gefuhlsausdruck-erstaunen-uberraschung | 9.4 | Wirklich\?
act:gefuhlsausdruck-hoffnung | 4.6 | Ich hoffe
act:gefuhlsausdruck-sorge-befurchtung | 4.6 | Sorgen
act:gefuhlsausdruck-enttauschung | 4.6 | enttäuscht
act:handlungsregulierung-bitte-aufforderung | 3.2 | bitte
act:handlungsregulierung-bestatigung | 4.7 | Stimmt
act:handlungsregulierung-hilfe-anbieten-annehmen-und-ablehnen | 5.4 | helfen
act:handlungsregulierung-bestellung-wunsch | 3.2 | hätte gern|nehme
act:handlungsregulierung-rat-empfehlung-warnung | 7.3 | sollen
act:handlungsregulierung-erlaubnis-genehmigung | 5.6 | darf
act:handlungsregulierung-vorschlag | 2.5 | Gehen wir|Wollen wir|Sollen wir
act:handlungsregulierung-versprechung | 4.6 | Versprochen
act:handlungsregulierung-einladung | 4.5 | einladen|Einladung
act:handlungsregulierung-verabredung | 2.5 | Zeit
act:soziale-konventionen-kontaktaufnahme-ansprechen | 8.1 | Entschuldigung
act:soziale-konventionen-grussen | 1.1 | Guten Tag
act:soziale-konventionen-sich-jemanden-vorstellen | 1.2 | Freut mich
act:soziale-konventionen-uber-das-befinden-sprechen | 1.1 | Wie geht
act:soziale-konventionen-gute-wunsche | 4.5 | Viel (Glück|Spaß)|Schönes Wochenende|Gute Reise
act:soziale-konventionen-gratulation | 4.5 | Glückwunsch
act:soziale-konventionen-eine-anerkennung-aussprechen-ein-kompliment-machen | 4.6 | steht dir gut
act:soziale-konventionen-dank | 1.1 | Danke
act:soziale-konventionen-entschuldigung | 3.5 | Tut mir leid|Entschuldigung
act:soziale-konventionen-verabschiedung | 1.1 | Tschüss

# ── strategies ──
strategy:redeorganisation-eine-ausserung-einleiten | 4.7 | Also, 
strategy:redeorganisation-eine-ausserung-abschliessen | 4.7 | muss jetzt los
strategy:redeorganisation-um-das-wort-bitten | 5.6 | Darf ich
strategy:redeorganisation-zuhoren-signalisieren | 4.7 | Ach so
strategy:redeorganisation-zum-sprechen-auffordern | 1.2 | Und Sie\?|Und du\?
strategy:redeorganisation-gemeinsames-wissen-andeuten | 10.2 | Weißt du noch
strategy:redeorganisation-beispiele-geben | 4.7 | zum Beispiel
strategy:redeorganisation-das-thema-wechseln | 4.7 | Übrigens
strategy:redeorganisation-etwas-hervorheben | 4.7 | besonders wichtig
strategy:redeorganisation-vermeidung | 4.7 | Darüber möchte ich nicht
strategy:redeorganisation-hoflichkeit | 9.2 | würde gern|Könnten Sie
strategy:redeorganisation-abschwachung | 1.5 | ein bisschen
strategy:verstandnissicherung-verstandnishilfen-anbieten | 4.7 | Ich sage es noch einmal
strategy:verstandnissicherung-um-verstandnishilfen-bitten | 9.5 | langsam
strategy:verstandnissicherung-kompensation | 9.5 | Wie sagt man

# ── notions ──
notion:existenz-besitz-zugehorigkeit-nicht-sein | 3.3 | Es gibt|gibt es
notion:existenz-besitz-zugehorigkeit-anwesend-abwesend-sein | 6.3 | nicht da
notion:existenz-besitz-zugehorigkeit-nicht-verfugbar-sein | 5.3 | noch frei
notion:existenz-besitz-zugehorigkeit-nicht-vorkommen | 3.3 | Es gibt|gibt es
notion:existenz-besitz-zugehorigkeit-inklusion-exklusion | 3.2 | ohne Fleisch
notion:existenz-besitz-zugehorigkeit-besitz-zugehorigkeit-ausdrucken | 9.4 | gehört
notion:raum-ort | 5.5 | Wo\? \(Dativ\)|steht an der Wand
notion:raum-herkunft | 1.5 | Ich komme aus
notion:raum-richtung | 8.1 | links|rechts
notion:raum-distanz | 8.1 | weit|nah
notion:zeit-zeitpunkt | 2.1 | \bum\b
notion:zeit-zeitangaben | 2.2 | heute|morgen
notion:zeit-dauer | 7.3 | seit
notion:zeit-haufigkeit | 7.4 | dreimal|immer|oft
notion:quantitat-zahlen-mengenangaben | 3.4 | Kilo
notion:quantitat-menge | 6.4 | die meisten
notion:quantitat-grad | 1.5 | ein bisschen|sehr
notion:quantitat-dimension-massangabe | 5.1 | Meter lang
notion:art-und-weise-physisch | 4.4 | groß|klein
notion:art-und-weise-wertung | 4.6 | Ich finde
notion:art-und-weise-vergleich | 8.6 | schneller als
notion:logische-verknupfung-grund | 9.5 | \bdenn\b
notion:logische-verknupfung-bedingung | 7.4 | Wenn Sie Fieber haben
notion:logische-verknupfung-aufzahlung-alternative | 3.2 | \boder\b
notion:modales-fahigkeit | 5.4 | können|kann
notion:modales-moglichkeit | 5.7 | kann man
notion:modales-notwendigkeit-verpflichtung | 7.2 | muss

# ── integration curriculum situations (Rahmencurriculum) ──
rc:a-1-1-1 | 1.5 | Ich komme aus
rc:a-1-1-2 | 4.7 | Darüber möchte ich nicht
rc:a-2-1-1 | 1.2 | duzen
rc:a-2-1-2 | 11.1 | Das ist in meinem Land nicht normal
rc:a-3-1-1 | 6.4 | kann
rc:a-4-1-1 | 9.5 | Wie sagt man
rc:a-4-2-1 | 1.3 | Wie bitte
rc:a-4-2-2 | 1.3 | noch einmal
rc:a-4-2-3 | 9.5 | Was bedeutet|Was heißt
rc:a-4-2-4 | 9.5 | langsam
rc:a-4-2-5 | 9.5 | richtig
rc:a-4-2-6 | 11.2 | Gibt es das Formular auch auf Arabisch
rc:a-4-2-7 | 9.1 | helfen
rc:a-4-2-8 | 11.2 | Jemand übersetzt für mich
rc:a-5-2-1 | 1.5 | spreche
rc:b-1-5-1 | 4.6 | gefällt mir
rc:b-2-1-1 | 4.6 | interessiert mich
rc:b-2-2-1 | 4.7 | Einverstanden
rc:b-2-3-1 | 3.1 | mag
rc:c-1-1-1 | 4.7 | Ich sehe das anders
rc:c-1-2-1 | 4.7 | richtig verstanden
rc:c-1-4-1 | 4.7 | das stimmt nicht
rc:c-2-4-1 | 11.1 | Das geht leider nicht
rc:d-1-1-1 | 1.1 | Guten Tag
rc:d-1-1-2 | 1.1 | Hallo
rc:d-1-2-1 | 1.2 | Ich heiße
rc:d-1-2-2 | 4.1 | Das ist
rc:d-1-2-3 | 1.2 | Freut mich
rc:d-1-2-4 | 1.2 | Wie heißen Sie
rc:d-1-3-1 | 8.1 | Entschuldigung
rc:d-1-4-1 | 11.1 | Wollen wir uns duzen
rc:d-1-4-2 | 11.1 | Ich sage lieber noch Sie
rc:d-1-4-3 | 11.1 | Mein Nachname ist Ali
rc:d-1-5-1 | 1.1 | Auf Wiedersehen
rc:d-1-6-1 | 1.1 | Tschüss
rc:d-1-6-2 | 1.1 | Bis
rc:d-2-1-1 | 1.1 | Wie geht
rc:d-2-1-2 | 1.1 | danke
rc:d-2-5-1 | 2.5 | Zeit
rc:d-2-5-2 | 2.5 | keine Zeit
rc:d-2-6-1 | 2.5 | leider
rc:d-2-7-1 | 4.6 | steht dir gut
rc:d-2-7-2 | 4.6 | nett von dir
rc:d-2-8-1 | 3.5 | Tut mir leid
rc:d-2-8-2 | 5.4 | Kein Problem|Macht nichts
rc:d-2-11-1 | 4.5 | Glückwunsch
rc:d-2-11-2 | 4.5 | Liebe
rc:d-2-11-3 | 4.5 | Danke
rc:d-2-12-1 | 7.1 | Gute Besserung
rc:d-2-12-2 | 4.5 | gleichfalls|Ebenfalls
rc:e-1-1-1 | 9.5 | richtig
rc:e-1-1-2 | 11.2 | Können Sie mich bitte korrigieren
rc:e-1-1-3 | 11.2 | Gibt es noch mehr Übungen
rc:e-1-1-4 | 10.4 | Gibt es hier in der Nähe einen Deutschkurs
rc:e-2-1-1 | 9.5 | احفظ الاسم بأداته وجمعه
rc:e-2-1-2 | 9.5 | رتّب الكلمات بمواضيع|رتّب الكلمات حسب المواضيع
rc:e-2-1-3 | 9.5 | راجع بانتظام
rc:e-2-1-4 | 9.5 | اكتب الكلمة بإيدك|اكتب الكلمة بيدك
rc:e-2-1-5 | 11.3 | قاموسك الشخصي
rc:e-2-2-1 | 11.4 | تتمرّن على السمع لوحدك|تتمرّن على الاستماع وحدك
rc:e-2-2-2 | 11.4 | امسك في الجزر|تمسّك بالجزر
rc:e-2-2-3 | 11.4 | اتوقّع قبل ما تسمع|توقّع قبل أن تستمع
rc:e-2-3-1 | 9.5 | اتفرّج بترجمة ألماني|شاهد بترجمة ألمانية
rc:e-2-3-2 | 9.5 | والصورة بتساعدك تفهم|والصورة تساعدك على الفهم
rc:e-2-3-3 | 11.4 | الفكرة العامة من الفيديو
rc:e-2-4-1 | 5.7 | Anzeige
rc:e-2-4-2 | 9.5 | خمّن من السياق والكلمات الدولية
rc:e-2-4-3 | 11.4 | شكل النص
rc:e-2-4-4 | 11.4 | كلمات الربط
rc:e-2-5-1 | 9.5 | احفظ جمل كاملة|احفظ جملًا كاملة
rc:e-2-5-2 | 11.3 | كروت التعبيرات|بطاقات العبارات
rc:e-2-5-3 | 9.5 | Wie sagt man
rc:e-2-5-4 | 8.1 | إشارة|شاور
rc:e-2-6-1 | 11.3 | انقل بإيدك|انقل بيدك
rc:e-2-6-2 | 11.3 | المدقق الإملائي
rc:e-2-7-1 | 1.2 | بالإنجليزي|زي الإنجليزي
rc:e-2-7-2 | 11.3 | ارسم القاعدة
rc:e-2-7-3 | 11.3 | اكتشف القاعدة بنفسك
rc:e-2-7-4 | 11.3 | Merkverse
rc:e-2-7-5 | 11.3 | بالحركة واللمس
rc:e-2-7-6 | 11.3 | اعمل تمرين لزميلك|اصنع تمرينًا لزميلك
rc:1-1-1-1 | 10.4 | Bürgeramt Köln Anmeldung
rc:1-2-2-1 | 9.1 | Formular
rc:1-3-1-1 | 9.1 | Stock
rc:1-3-1-2 | 9.1 | Wo ist
rc:1-3-1-3 | 9.1 | Wie ist Ihr
rc:1-3-2-1 | 9.1 | helfen
rc:1-3-4-1 | 12.2 | Ich habe um zehn Uhr einen Termin
rc:2-1-1-1 | 6.2 | Urlaub
rc:2-1-2-1 | 6.3 | Imperativ
rc:2-1-2-2 | 6.3 | Mache ich|Alles klar|In Ordnung
rc:2-1-2-3 | 6.2 | Wie bitte
rc:2-1-3-1 | 6.6 | krank
rc:2-1-3-2 | 6.6 | krank
rc:2-1-3-3 | 6.3 | Vorsicht
rc:2-1-3-4 | 12.4 | Eimer Farbe
rc:2-1-3-5 | 6.3 | Vorsicht|Achtung
rc:2-1-4-1 | 12.4 | Schutzbrille
rc:2-1-5-1 | 6.2 | Schicht
rc:2-1-5-2 | 2.5 | Zeit
rc:2-2-2-1 | 12.4 | Reinigungsplan
rc:2-2-2-2 | 6.2 | Schicht
rc:2-3-1-1 | 6.3 | anrufen|Telefon
rc:3-1-3-1 | 6.4 | gern
rc:3-2-1-1 | 10.4 | Agentur für Arbeit Beratung
rc:3-4-1-1 | 6.4 | Anzeige
rc:3-4-2-1 | 6.6 | Lebenslauf|E-Mail
rc:5-1-1-1 | 10.4 | Bei welcher Bank bist du
rc:5-1-1-2 | 10.4 | Girokonto kostenlos
rc:5-2-1-1 | 9.2 | Geldautomat
rc:5-2-1-2 | 9.2 | PIN
rc:5-2-1-3 | 9.2 | PIN
rc:5-2-2-1 | 9.2 | Kontoauszug
rc:5-2-2-2 | 12.3 | Adressänderung
rc:5-2-3-1 | 12.3 | Verwendungszweck
rc:5-4-1-1 | 12.3 | Haben Sie Informationen
rc:5-4-2-1 | 9.2 | Konto
rc:6-1-1-1 | 10.4 | In welchen Kindergarten
rc:6-1-1-2 | 10.4 | Öffnungszeiten
rc:6-2-2-1 | 12.1 | Rückmeldung
rc:6-2-2-2 | 6.6 | Sohn ist krank|Tochter ist krank|Kind ist krank
rc:6-2-3-1 | 12.1 | Bitte entschuldigen Sie sein Fehlen
rc:6-3-1-1 | 12.2 | In Ägypten war mein Sohn
rc:6-3-4-1 | 12.2 | In welche Klasse geht
rc:7-1-1-1 | 10.4 | Welche Marke ist gut
rc:7-1-1-2 | 3.4 | Angebot
rc:7-1-1-3 | 10.4 | Mindestens haltbar bis
rc:7-2-1-1 | 3.3 | Wo finde ich
rc:7-2-1-2 | 3.4 | kostet
rc:7-2-1-3 | 3.4 | Rabatt
rc:7-2-2-1 | 10.4 | Warenkorb
rc:8-1-1-1 | 7.2 | Hausarzt|Krankenkasse
rc:8-1-1-2 | 10.4 | Kennst du einen guten Kinderarzt
rc:8-1-1-3 | 10.4 | Kinderarzt Köln Sprechzeiten
rc:8-2-2-1 | 7.2 | Versichertenkarte
rc:8-2-2-2 | 7.1 | tut .{0,12}weh
rc:8-2-2-3 | 7.4 | Tablette
rc:8-2-2-4 | 7.1 | Kopf
rc:8-2-4-1 | 7.4 | Packungsbeilage|Beipackzettel
rc:8-2-4-2 | 7.4 | dreimal
rc:8-2-5-1 | 7.2 | Formular
rc:8-2-6-1 | 7.5 | 112
rc:8-3-1-1 | 7.1 | Wie geht
rc:8-3-1-2 | 7.1 | geht
rc:9-1-1-1 | 10.3 | Fernsehprogramm
rc:9-1-1-2 | 10.2 | Weißt du, wo
rc:9-1-1-3 | 8.4 | Kino
rc:9-2-1-1 | 5.7 | Anzeige
rc:9-3-1-1 | 10.4 | كلمات، مش جمل|كلمات لا جمل
rc:9-3-1-2 | 10.4 | Klicken Sie hier
rc:9-3-1-3 | 10.4 | قايمة الموبايل|قائمة الهاتف
rc:10-1-1-1 | 8.1 | Wie komme ich
rc:10-1-1-2 | 8.3 | Gleis
rc:10-1-1-3 | 8.3 | Abfahrt|Fahrplan
rc:10-2-1-1 | 8.3 | Gleis
rc:10-2-3-1 | 8.1 | geradeaus
rc:10-2-4-1 | 8.3 | Automat
rc:10-3-1-1 | 8.3 | Ist (hier|der Platz) (noch )?frei
rc:10-3-1-2 | 8.1 | Wie komme ich
rc:11-1-1-1 | 2.2 | Kurs
rc:11-1-1-2 | 11.2 | Aushänge in der Sprachschule
rc:11-1-2-1 | 9.5 | Hören Sie|Lesen Sie
rc:11-1-2-2 | 9.5 | Kreuzen Sie|Ergänzen Sie
rc:11-1-3-1 | 11.2 | شرح المدرسة|شرح المعلّمة
rc:11-1-3-2 | 9.5 | Was bedeutet
rc:11-1-3-3 | 1.3 | noch einmal
rc:11-1-4-1 | 6.6 | krank
rc:11-1-4-2 | 2.5 | zu spät|komme später|Verspätung
rc:11-2-1-1 | 9.5 | Hausaufgabe
rc:11-2-1-2 | 9.5 | Hausaufgabe
rc:11-2-2-1 | 10.1 | Wollen wir zusammen Deutsch lernen
rc:11-3-1-1 | 1.7 | Prüfer
rc:11-3-1-2 | 1.7 | Prüfer
rc:11-3-1-3 | 3.6 | noch einmal
rc:12-1-1-1 | 5.3 | Wohnung
rc:12-1-1-2 | 12.2 | Wohngeld
rc:12-3-1-1 | 5.6 | Hausverwaltung|Vermieter|Hausmeister
rc:12-3-1-2 | 5.3 | Nebenkosten
rc:12-3-2-1 | 5.6 | Hausordnung
rc:12-3-2-2 | 5.6 | verboten|nicht
rc:12-3-2-3 | 5.6 | Treppe|putzen
rc:12-3-3-1 | 9.1 | Formular
rc:12-4-1-1 | 5.4 | Nachbar
rc:12-4-2-1 | 5.6 | Nachbar
rc:12-4-3-1 | 5.4 | helfen

# ── CEFR descriptors ──
cefr:12 | 2.6 | Hören
cefr:13 | 2.6 | Hören Teil 3
cefr:29 | 4.8 | Hören Teil 1
cefr:30 | 3.6 | Hören Teil 2
cefr:49 | 8.5 | Stadtführung
cefr:64 | 6.3 | Imperativ
cefr:65 | 5.2 | neben|im Wohnzimmer
cefr:66 | 8.7 | Hören Teil 2
cefr:80 | 2.6 | Hören Teil 3
cefr:95 | 10.3 | Neu! Der Joghurt
cefr:105 | 4.8 | Lesen Teil 1
cefr:121 | 8.5 | Postkarte aus Hamburg
cefr:122 | 4.8 | إيميل|رسالة إلكترونية
cefr:141 | 5.7 | Teil 3
cefr:142 | 9.1 | Stock
cefr:143 | 8.5 | Frühstück
cefr:144 | 5.7 | Anzeige
cefr:170 | 10.3 | Bildergeschichte
cefr:171 | 10.3 | Fußball: Köln gewinnt
cefr:186 | 8.1 | geradeaus
cefr:204 | 10.3 | Bildergeschichte
cefr:205 | 10.3 | بص على الصور الأول|انظر إلى الصور أولًا
cefr:223 | 9.5 | خمّن من السياق
cefr:224 | 1.2 | بالإنجليزي|زي الإنجليزي
cefr:232 | 4.4 | sieht
cefr:258 | 1.7 | Sprechen Teil 1
cefr:259 | 2.4 | stehe
cefr:272 | 3.4 | Farbe
cefr:314 | 4.5 | كلمة قصيرة متحضّرة|كلمة قصيرة مُعدّة
cefr:322 | 6.6 | Schreiben
cefr:323 | 2.6 | Schreiben
cefr:346 | 4.3 | Sein Bruder
cefr:347 | 5.5 | Das Bett steht neben dem Fenster
cefr:348 | 5.1 | groß|klein
cefr:389 | 8.1 | إشارة|شاور
cefr:411 | 3.6 | Sprechen Teil 3|Teil 3
cefr:420 | 9.5 | langsam
cefr:421 | 6.3 | Imperativ
cefr:449 | 9.5 | langsam
cefr:450 | 4.2 | Geschwister
cefr:451 | 1.2 | Freut mich
cefr:452 | 1.1 | Wie geht
cefr:480 | 3.1 | mag
cefr:520 | 6.3 | Imperativ
cefr:521 | 7.4 | dreimal
cefr:522 | 3.6 | Teil 3
cefr:546 | 3.6 | Teil 3
cefr:547 | 3.2 | möchte
cefr:548 | 3.4 | kostet
cefr:573 | 6.3 | Imperativ
cefr:574 | 1.7 | Sprechen Teil 1
cefr:575 | 4.2 | Geschwister
cefr:576 | 6.5 | letzte|nächste
cefr:577 | 3.4 | kostet
cefr:578 | 3.4 | Farbe
cefr:599 | 9.1 | Wie ist Ihr
cefr:600 | 7.1 | tut .{0,12}weh
cefr:621 | 8.7 | Schreiben Teil 1
cefr:647 | 10.1 | Meine Hobbys sind Fotografieren
cefr:648 | 8.5 | كارت بوستال من الأجازة|بطاقة بريدية من الإجازة
cefr:649 | 2.6 | Schreiben Teil 2
cefr:661 | 8.7 | Schreiben Teil 1
cefr:662 | 10.4 | Bin im Supermarkt, zurück um fünf
cefr:684 | 10.1 | أداة الترجمة
cefr:685 | 10.1 | Tolles Foto
cefr:708 | 10.4 | In den Warenkorb
cefr:747 | 6.5 | verstehe (das )?nicht|nicht verstanden
cefr:748 | 6.5 | verstehe (das )?nicht|nicht verstanden
cefr:758 | 11.5 | Overall mediation
cefr:771 | 11.5 | مواعيد وأرقام وتنقلها|مواعيد وأرقامًا وتنقلها
cefr:787 | 11.5 | Notiz für meinen Freund
cefr:833 | 11.5 | بوستر ويافطة: انقل لصاحبك|ملصق ولافتة: انقلهما لصديقك
cefr:850 | 11.5 | بالقاموس
cefr:851 | 11.5 | تنقل نص مطبوع بإيدك|تنقل نصًا مطبوعًا بيدك
cefr:861 | 11.5 | ترجم شفوي لصاحبك|ترجم شفهيًا لصديقك
cefr:870 | 9.5 | القاموس بيكتب الكلمة كده|يكتب القاموس الكلمة
cefr:904 | 10.3 | عمل فني حسّسك بإيه|بماذا أشعرك العمل الفني
cefr:936 | 4.7 | Verstehst du
cefr:955 | 4.6 | Wie findest du
cefr:984 | 11.5 | تبيّن اهتمامك بفكرة حد|تُظهر اهتمامك بفكرة شخص
cefr:1001 | 11.5 | تسهّل التعارف بين ثقافتين
cefr:1012 | 11.5 | وسيط لصاحبك في موقف يومي|وسيط لصديقك في موقف يومي
cefr:1028 | 11.5 | Alles gut\?
cefr:1103 | 2.1 | halb
cefr:1117 | 9.5 | الكلمات الدولية
cefr:1136 | 11.5 | لما الكلام يخلص|حين تنفد الكلمات
cefr:1149 | 1.2 | Ich heiße
cefr:1150 | 2.2 | Am Montag
cefr:1167 | 3.1 | ~~~words
cefr:1177 | 1.2 | ~~~de
cefr:1193 | 1.3 | نطق
cefr:1201 | 1.3 | نطق
cefr:1202 | 1.3 | نطق
cefr:1210 | 2.4 | Betonung|نبرة|نبر|الضغط على
cefr:1220 | 1.3 | ~~~dictate
cefr:1221 | 1.3 | buchstabier
cefr:1222 | 1.3 | علامة الاستفهام|Fragezeichen|النقطة
cefr:1247 | 1.1 | Bitte|Danke
cefr:1309 | 2.4 | dann
cefr:1321 | 1.7 | Sprechen Teil 1
cefr:1332 | 1.7 | Sprechen Teil 1
`;
module.exports = { alias, lines };
