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
