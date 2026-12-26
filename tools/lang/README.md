# مصادر كورسات اللغات (غير الألماني)

الملفات دي حقوقها محفوظة لأصحابها، فمش في الريبو: بتنزل في `.cache/<لغة>/src/` (متجاهَل في git)، والمولّد بياخد منها العناوين والمستويات والصفحات والكلمات بس. الشرح والأمثلة من عندنا. الألماني له `tools/de/README.md`.

## الإنجليزي A1

| الملف في `.cache/en/src/` | المصدر | بنستخدمه في |
|---|---|---|
| `pearson-fn2.pdf` | [Functions and Notions A1 (Breakthrough)](https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/pte-gen-functions-notions-a1.pdf) | الأفعال الكلامية والمفاهيم والمواضيع |
| `pearson-guide.pdf` | [Guide to Pearson English International Certificate A1](https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-a1.pdf) | أجزاء امتحان Pearson |
| `lc-written.pdf` | [LanguageCert ESOL: Listening, Reading, Writing](https://www.languagecert.org/-/media/languagecert/document-library/candidate-handbooks/iesol-written-qualification-handbook.pdf) | أجزاء الامتحان، والقواعد، ودرجة النجاح |
| `lc-speaking.pdf` | [LanguageCert ESOL: Speaking](https://languagecert.org/-/media/languagecert/document-library/candidate-handbooks/qualification-handbook-iesol-speakingver034.ashx) | الكلام |
| `tr5650.pdf` | [Trinity GESE, Guide for Teachers, Grades 1–3](https://www.trinitycollege.com/resource?id=5650) | Grade 2 (A1) |
| `core-inv.pdf` | [Core Inventory for General English](https://www.eaquals.org/wp-content/uploads/EAQUALS_British_Council_Core_Curriculum_April2011.pdf) | القواعد ومجموعات الكلمات |
| `ox3000.pdf` | [The Oxford 3000 by CEFR level](https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_3000_by_CEFR_level.pdf) | كلمات A1 |
| `cefr-desc.json` | [CEFR 2020 descriptors (xlsx)](https://rm.coe.int/cefr-descriptors-2020-/16809ed2c7) | المهارات (نفس ملف الألماني، `tools/de/xlsx-rows.py`) |
| `britfone.csv` | [Britfone](https://github.com/JoseLlarena/Britfone) (رخصة MIT) | النطق البريطاني بـ IPA |

نزّل كل ملف بـ `curl` ومعاه مهلة، لأن واحد من المواقع فضل واقف عشر دقايق من غيرها:

```bash
curl -L --fail -m 120 -o .cache/en/src/ox3000.pdf "<اللينك>"
pdftotext -layout .cache/en/src/ox3000.pdf .cache/en/src/ox3000.txt
```

`ox-a1.txt` هو جزء A1 من قايمة Oxford، سطر لكل كلمة. الـ PDF بأعمدة، فـ `-layout` بيلزقها في بعض، و `-raw` بيطلّعها بترتيبها:

```bash
pdftotext -raw .cache/en/src/ox3000.pdf .cache/en/src/oxraw.txt
# وبعدها السطور اللي بين عنوان A1 وعنوان A2 (من غير سطور رقم الصفحة وحقوق النشر) في .cache/en/ox-a1.txt
```

وبعدها: `node tools/syllabus-gen/en-a1.js`.

## الإنجليزي A2

نفس الطريقة، ومعاها الملفات دي (وملفات LanguageCert و Core Inventory و Oxford و CEFR هي نفسها بتاعة A1):

| الملف في `.cache/en/src/` | المصدر | بنستخدمه في |
|---|---|---|
| `a2-fn.pdf` | [Functions and Notions Level 1 (Waystage)](https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/functions-notions-level-1.pdf) | الأفعال الكلامية والمفاهيم والمواضيع |
| `a2-guide.pdf` | [Guide to Pearson English International Certificate Level 1](https://qualifications.pearson.com/content/dam/pdf/pearson-test-of-english/pte-general-guides/international-certificate-written-test-guide-l1.pdf) | أجزاء امتحان Pearson |
| `a2-key-handbook.pdf` | [A2 Key handbook for teachers](https://www.cambridgeenglish.org/Images/504505-a2-key-handbook-2020.pdf) | أجزاء امتحان Cambridge، وقوايم الوظايف والقواعد والمواضيع |
| `a2-key-vocab.pdf` | [A2 Key vocabulary list](https://www.cambridgeenglish.org/Images/506886-a2-key-2020-vocabulary-list.pdf) | الكلمات الزيادة عن Oxford |
| `tr5649.pdf` | [Trinity GESE, Guide for Teachers, Grades 4–6](https://www.trinitycollege.com/resource?id=5649) | Grade 4 (A2.2)، و Grade 3 من ملف A1 |

`ox-a2.txt` هو السطور اللي بين عنوان A2 وعنوان B1 في `oxraw.txt`. وبعدها: `node tools/syllabus-gen/en-a2.js`. الكلمة اللي كورس A1 علّمها مبتتكررش، والمولّد بيكتبها لوحدها في `syllabus/en-a2.md`.

لو لينك من Pearson اتغيّر، السيرفر بيرجّع صفحة HTML باسم `.pdf` و `curl --fail` مبيشتكيش: `head -c 5` على الملف لازم يطلّع `%PDF-`.

## أدوات تجميع الوحدة

الدرس بيتكتب في ملف لوحده، وبعدها `tools/lang/unit.js` بيجمّع ويفحص (من غير معاملات بيطبع كل الأوامر):

```bash
node tools/lang/unit.js add js/tabs/ena1/05.js l/5.1.js l/5.2.js   # ضيف الدروس آخر الوحدة
node tools/lang/unit.js count js/tabs/ena1/05.js                    # عدد كلمات كل نص مقابل الرقم المكتوب جنبه
node tools/lang/unit.js replace js/tabs/ena1/05.js fixes.txt        # تصليحات المراجعة: كل قديم لازم يظهر مرة واحدة
node tools/lang/unit.js gate en-a1 5                                # كل فحوصات الوحدة مرة واحدة
node tools/lang/evidence.js en-a1 < lines.txt                       # دليل كل بند في خريطة المنهج
```

`count` بيطلّع تنبيه كداب على عنوان فيه رقم بس زي «(١)»: ده رقم النص مش عدد كلماته.

## الصوت: برة git

التسجيلات مبتدخلش git، في أي لغة (`.gitignore` بيرفض كل فولدر جوه `audio/`). مكانها الاستضافة، `https://courses.learnup.cloud/audio/<لغة>/`، و git فيه قايمة أسامي المقاطع `audio/<لغة>.txt`: سطر لكل مقطع، و `normal` أو `slow` بعد الاسم لو ليه سرعة واحدة بس.

**الألماني:** مقاطعه القديمة (١٠٤٤٨ ملف، قبل ٢٦ ديسمبر ٢٠٢٦) موجودة في git كمان وبتفضل فيه، لأن النسخ القديمة المتسطبة من التطبيق بتجيبها من `learnup.cloud`. الجديد على الاستضافة بس زي الإنجليزي، و `audio/de.txt` فيها الاتنين. عشان كده فولدر `audio/de` في أي نسخة من الريبو ناقص، والفحص مبينبّهش على الناقص فيه (بينبّه على مقطع في الفولدر ومش في القايمة)، و `manifest --lang de` بيزوّد على القايمة وعمره ما بيشيل منها (`prune --yes` هو اللي بيشيل).

```bash
node tools/de/de.js import <فولدر> --lang en          # بيحط المقاطع في audio/en ويزوّدها في القايمة
node tools/de/de.js manifest --lang en                # يكتب القايمة من الفولدر (الفولدر لازم يكون كامل)
npm run check                                         # بيحكم بالقايمة، فالنتيجة واحدة هنا وفي GitHub Actions؛ وبينبّه لو الفولدر مختلف عنها
bash tools/deploy.sh audio                            # يرفع الناقص على الاستضافة، واللي حجمه اتغيّر (جملة اتسجّلت تاني). اتقطع في النص؟ شغّله تاني
```

- **الترتيب:** الصوت الأول، وبعده الصفحات. سطر في القايمة ومقطعه مش على الاستضافة = المتصفح بيقراه بصوته.
- **الرفع اتقطع:** بيترفع ألف ملف في المرة (`DEPLOY_BATCH`) في فولدر مؤقت جنب الموقع، وبيتنقلوا مكانهم لما الألف كلهم يوصلوا، فمفيش مقطع نصه ناقص بيتقدّم للناس. شغّل نفس الأمر تاني يكمّل من مكانه. وفي الآخر بيقارن السيرفر بكل قوايم `audio/*.txt` ويقول `complete` أو `NOT COMPLETE` والناقص.
- **في الصفحة (`langUrls` في `js/lang.js`):** على `courses.learnup.cloud` المقطع من نفس المكان، وفي أي مكان تاني (`learnup.cloud`، والتطبيق، والملف الواحد) من الاستضافة، وعلى `localhost` من فولدر النسخة نفسها الأول. `.htaccess` بيسمح بده بـ `Access-Control-Allow-Origin`. الاستضافة مردتش في ٥ ثواني أو المقطع مش عليها: الألماني بيجرّب `learnup.cloud` (فيه مقاطعه القديمة)، وبعده صوت المتصفح.
- **من غير نت:** كل مقطع اتسمع بيتحفظ في كاش لوحده (`CLIPS` في `sw.js`) مبيتمسحش مع النسخة الجديدة. **لو سجّلت تاني مقاطع منشورة غيّر اسم الكاش ده** (اسم الملف بيفضل زي ما هو)، وامسح كاش الـ CDN من لوحة الاستضافة.
