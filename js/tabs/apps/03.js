// تكملة تاب apps: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/apps/01.js (شرح حقول الدرس في أوله)
MORE("apps", [
    {
      t: "التوقيع والنشر",
      l: 3,
      n: "مفتاح توقيع ثابت، ورقم نسخة بيزيد، و APK بيتبني ويتنشر لوحده",
      items: [
        {
          cmd: "keytool",
          title: "مفتاح توقيع للإصدارات",
          desc: R`كل APK لازم يبقى موقّع، وأندرويد مش بيقبل تحديث إلا لو موقّع بنفس المفتاح بتاع النسخة المتسطّبة. [[keytool]] (بييجي مع JDK) بيعمل المفتاح ده مرة واحدة في ملف keystore.

الملف ده أهم ملف في المشروع. لو بتوزّع الـ APK بنفسك وضاع، مش هتقدر تحدّث التطبيق عند الناس تاني. على Google Play مع Play App Signing الملف ده «مفتاح رفع» بس، ولو ضاع بتطلب واحد جديد. وفي الحالتين مينفعش يتعمله commit أبدًا: اللي معاه الملف والباسورد يقدر يوقّع باسمك.`,
          example: R`keytool -genkeypair -v -keystore release.p12 -storetype PKCS12 -alias myapp -keyalg RSA -keysize 2048 -validity 10000
keytool -list -v -keystore release.p12
echo "*.p12" >> .gitignore
echo "*.jks" >> .gitignore
git check-ignore -v release.p12
cd android && ./gradlew assembleRelease`,
          try: "اعمل keystore تجربة، واتأكد بـ [[git check-ignore]] إنه متجاهَل، وبعدين اعمل backup منه في مكانين (password manager ومكان offline).",
          deep: {
            why: "النسخة اللي بتتوزع لازم تتوقّع بمفتاح واحد ثابت طول عمر التطبيق. مفتاح debug بيختلف من جهاز للتاني، فمينفعش للإصدارات.",
            how: R`[[-genkeypair]] بيعمل مفتاح جديد. [[-storetype PKCS12]] الصيغة الحديثة (.p12)، والقديمة كانت .jks. [[-alias]] اسم المفتاح جوه الملف. [[-validity 10000]] يوم، يعني حوالي ٢٧ سنة. هيسألك على باسورد وعلى اسمك وبلدك.

[[-list -v]] بيعرض اللي في الملف وبصمة الشهادة (SHA-256)، ودي اللي بتحتاجها لـ Google Sign-In أو Firebase.

ربطه بـ Gradle: في [[android/app/build.gradle]] جوه [[signingConfigs { release { ... } }]] بتقرا القيم من متغيرات بيئة: [[storeFile file(System.getenv("RELEASE_KEYSTORE_FILE"))]] و [[storePassword System.getenv("RELEASE_STORE_PASSWORD")]] وكمان [[keyAlias System.getenv("RELEASE_KEY_ALIAS")]] و [[keyPassword System.getenv("RELEASE_KEY_PASSWORD")]] (في PKCS12 باسورد المفتاح هو نفس باسورد الـ keystore)، وبعدين في [[buildTypes { release { signingConfig signingConfigs.release } }]]. كده مفيش ولا باسورد في الكود، والـ CI بيدّي نفس المتغيرات.

[[git check-ignore -v]] بيقولك الملف متجاهَل بسبب أنهي سطر. لو مطبعش حاجة يبقى مش متجاهَل.

و [[apksigner verify --print-certs app-release.apk]] (من build-tools) بيتأكد إن الـ APK موقّع بالمفتاح اللي انت فاكره.`,
            when: "قبل أول نسخة تتوزع على أي حد.",
            mistakes: R`الـ keystore اتعمله commit في repo عام: اعتبره اتسرب، ومسحه من التاريخ مش كفاية. والباسورد مكتوب في build.gradle. ومفيش backup: الجهاز باظ والمفتاح راح، والتطبيق اللي بره Play Store مش هيتحدّث تاني غير لو الناس مسحته وسطّبته من جديد.`
          },
          teach: R`## الفكرة

كل APK لازم يبقى **موقّع** بمفتاح، وأندرويد مش بيقبل تحديث غير لو موقّع بنفس مفتاح النسخة المتسطّبة. [[keytool]] (بييجي مع أي JDK) بيعمل المفتاح ده مرة واحدة في ملف اسمه **keystore**. والأوامر التانية بتتأكد إن الملف ده عمره ما يدخل Git.

جربت الأوامر الخمسة الأولى في Docker على أوبونتو 24.04 بـ OpenJDK 21. والأخير ([[assembleRelease]]) محتاج Android SDK فمش متجرّب هنا (شوف درس [[./gradlew assembleDebug]]).

---

## ١. [[keytool -genkeypair ...]]

~~~bash
keytool -genkeypair -v -keystore release.p12 -storetype PKCS12 -alias myapp -keyalg RSA -keysize 2048 -validity 10000
~~~

| الحتة | معناها |
|---|---|
| [[-genkeypair]] | اعمل زوج مفاتيح: **private** (سري، بيوقّع) و **public** (بيتحط في الشهادة جوه كل APK) |
| [[-v]] | verbose: اطبع تفاصيل أكتر |
| [[-keystore release.p12]] | اسم الملف اللي هيتحفظ فيه |
| [[-storetype PKCS12]] | صيغة الملف. PKCS12 (امتداده [[.p12]]) هي الصيغة القياسية الحديثة، والقديمة كانت [[.jks]] (Java KeyStore) |
| [[-alias myapp]] | اسم المفتاح جوه الملف (الملف ممكن يشيل كذا مفتاح) |
| [[-keyalg RSA -keysize 2048]] | نوع التشفير وطوله بالـ bit |
| [[-validity 10000]] | الشهادة صالحة ١٠٠٠٠ يوم، يعني حوالي ٢٧ سنة |

الأمر بيسألك أسئلة:

~~~text الأسئلة
Enter keystore password:
Re-enter new password:
What is your first and last name?
  [Unknown]:
What is the name of your organizational unit?
What is the name of your organization?
What is the name of your City or Locality?
What is the name of your State or Province?
What is the two-letter country code for this unit?
Is CN=Ali Hassan, OU=Dev, O=Example, L=Cairo, ST=Cairo, C=EG correct?
  [no]:  yes
~~~

الإجابات دي اسمها **dname** (distinguished name): [[CN]] الاسم، و [[OU]] القسم، و [[O]] الشركة، و [[L]] المدينة، و [[ST]] المحافظة، و [[C]] كود البلد. وفي الآخر اكتب [[yes]]. والباسورد مش بيظهر وانت بتكتبه.

~~~text الناتج
Generating 2,048 bit RSA key pair and self-signed certificate (SHA384withRSA) with a validity of 10,000 days
	for: CN=Ali Hassan, OU=Dev, O=Example, L=Cairo, ST=Cairo, C=EG
[Storing release.p12]
~~~

[[self-signed]] يعني الشهادة موقّعة من نفسها مش من جهة رسمية، وده العادي في أندرويد: المهم إن المفتاح يفضل نفسه، مش مين اللي مضى عليه.

> في سكربت أو CI ممكن تدّي الإجابات في الأمر: [[-storepass ...]] و [[-dname "CN=..., C=EG"]]، فمش هيسأل. بس الباسورد كده بيتسجّل في history الترمنال.

## ٢. [[keytool -list -v -keystore release.p12]]

[[-list]] بيعرض اللي في الملف (وهيسألك على الباسورد):

~~~text الناتج (مختصر)
Keystore type: PKCS12
Your keystore contains 1 entry

Alias name: myapp
Entry type: PrivateKeyEntry
Owner: CN=Ali Hassan, OU=Dev, O=Example, L=Cairo, C=EG
Valid from: Wed Oct 07 13:42:25 GMT 2026 until: Sun Feb 22 13:42:25 GMT 2054
Certificate fingerprints:
	 SHA1: 9E:0B:7C:9B:...
	 SHA256: D7:AA:A3:5E:...
~~~

| السطر | معناه |
|---|---|
| [[PrivateKeyEntry]] | فيه مفتاح سري، يعني ينفع يوقّع |
| [[Valid from ... until ...]] | من النهارده لسنة ٢٠٥٤: ده الـ ١٠٠٠٠ يوم |
| [[SHA256:]] | **بصمة** الشهادة: رقم فريد ليها. Firebase و Google Sign-In بيطلبوها |

## ٣ و ٤. [[echo "*.p12" >> .gitignore]] و [[echo "*.jks" >> .gitignore]]

[[echo]] بيطبع النص، و [[>>]] بيضيفه في **آخر** الملف (أما [[>]] بيمسح الملف ويكتب من الأول، فخلي بالك). و [[*.p12]] يعني «أي ملف امتداده .p12». فبعدهم [[.gitignore]] فيه:

~~~text .gitignore
*.p12
*.jks
~~~

## ٥. [[git check-ignore -v release.p12]]

بيسأل Git: الملف ده متجاهَل؟ و [[-v]] بيقولك بسبب أنهي سطر:

~~~text الناتج
.gitignore:1:*.p12	release.p12
~~~

اقراه: ملف [[.gitignore]]، السطر رقم [[1]]، القاعدة [[*.p12]]، طابقت [[release.p12]]. وخرج بـ 0. ولما جربته على [[main.js]] مطبعش حاجة وخرج بـ 1: يعني مش متجاهَل. فلو الأمر ده مطبعش حاجة على الـ keystore، **وقّف** قبل أي commit.

## ٦. [[cd android && ./gradlew assembleRelease]]

بيبني نسخة الإصدار، و Gradle بيوقّعها بالـ keystore لو [[android/app/build.gradle]] فيه [[signingConfigs]] بيقرا المسار والباسورد من متغيرات البيئة (الكود كامل في «بيحصل إيه من جوه؟» في الدرس). الناتج [[app/build/outputs/apk/release/app-release.apk]].

---

## الخلاصة

| الخطوة | الأمر | ليه |
|---|---|---|
| ١ | [[keytool -genkeypair ...]] | المفتاح، مرة واحدة في عمر التطبيق |
| ٢ | [[keytool -list -v]] | تشوف اللي جواه والبصمة |
| ٣-٤ | [[echo ... >> .gitignore]] | Git ميشوفش الملف |
| ٥ | [[git check-ignore -v]] | تتأكد إنه متجاهَل فعلًا |
| ٦ | [[./gradlew assembleRelease]] | APK موقّع |

## لو الملف ضاع

الإجابة بتعتمد على مين ماسك المفتاح **الأخير**، اللي بيوقّع النسخة اللي بتوصل للموبايل:

| الحالة | الملف اللي عندك | لو ضاع |
|---|---|---|
| Google Play مع Play App Signing | **upload key**: بيثبت لـ Google إنك انت اللي بترفع. و Google بتوقّع النسخة النهائية بمفتاح عندها | بتطلب مفتاح رفع جديد، والتطبيق بيكمّل |
| Google Play بنظام قديم، وانت ماسك مفتاح التوقيع لوحدك | **app signing key** نفسه | مفيش تعويض. وثائق Google بتقول المفتاح ده مبيتعملوش reset لو انت اللي شايله وضيّعته |
| APK بتوزّعه بنفسك برّه المتجر | **app signing key** | مفيش تحديث: الناس تمسح التطبيق وتسطّبه من جديد، وبياناته بتروح |

أي تطبيق جديد بترفعه AAB على Google Play بيدخل في الحالة الأولى لوحده. وطلب المفتاح الجديد (من الوثائق): اعمل keystore جديد، وطلّع الشهادة بتاعته:

~~~bash
keytool -export -rfc -keystore upload-new.p12 -alias upload -file upload_certificate.pem
~~~

الـ [[.pem]] فيه الشهادة العلنية بس، مش المفتاح السري. ارفعه من Play Console: صفحة Play app signing، وبعدين [[Request upload key reset]].

> لو نسيت الباسورد، كأن الملف ضاع بالظبط. خد backup من الاتنين في مكانين، وبرّه Git.`,
          lines: [
            "اعمل مفتاح توقيع جديد في ملف release.p12 (هيسألك على باسورد).",
            "اعرض اللي في الملف وبصمته.",
            "متخليش Git يشوف ملفات .p12...",
            "...ولا .jks.",
            "اتأكد إن الملف متجاهَل فعلًا.",
            "ابني نسخة الإصدار موقّعة."
          ],
          sol: R`جربتها: [[keytool -genkeypair ...]] عمل ملف [[release.p12]] وطلب مني dname وبيانات، وطبع [[[Storing release.p12]]]. [[keytool -list -v -keystore release.p12]] طلّع [[Keystore type: PKCS12]] و [[Alias name: myapp]] و [[Entry type: PrivateKeyEntry]] و [[Valid from: ... until: ...]] (بعد ٢٧ سنة لأن [[-validity 10000]]) و بصمة [[SHA256:]].

[[git check-ignore -v release.p12]] رجع [[.gitignore:1:*.p12  release.p12]] وexit code صفر، يعني متجاهَل فعلًا. جربت [[git check-ignore main.js]] ورجع فاضي وexit 1 (مش متجاهَل)، فده الفرق اللي يأكدلك إن القاعدة شغالة.

الأهم اللي التجربة بتعلّمه: خد من الـ keystore ده backup في مكانين على الأقل، والباسورد في password manager، وبرّه Git خالص. لو بتوزّع الـ APK بنفسك فضياعه معناه مفيش تحديثات تاني. ولو على Google Play مع Play App Signing بتطلب مفتاح رفع جديد، بس ده وقت ضايع يوم ما تكون مستعجل على تصليح.`,
          ref: [
            { t: "Google Play: Play App Signing (upload key reset)", url: "https://support.google.com/googleplay/android-developer/answer/9842756?hl=en" },
            { t: "Android: Sign your app", url: "https://developer.android.com/studio/publish/app-signing" },
          ]
        },
        {
          cmd: "versionCode",
          title: "رقم النسخة اللي أندرويد بيقارن بيه",
          desc: "في build.gradle رقمين: [[versionName]] اللي المستخدم بيشوفه (1.4.0)، و [[versionCode]] رقم صحيح أندرويد بيقارن بيه. كل نسخة لازم versionCode بتاعها أكبر من اللي قبلها، وإلا التحديث مش هيتسطّب.",
          example: R`grep -n "versionCode\|versionName" android/app/build.gradle
sed -i 's/versionCode [0-9]*/versionCode 42/' android/app/build.gradle
# في CI: من رقم الـ run
sed -i "s/versionCode [0-9]*/versionCode $__{GITHUB_RUN_NUMBER}/" android/app/build.gradle
aapt dump badging app-release.apk | grep version`,
          try: "ابني APK بـ versionCode 5 وسطّبه، وبعدين ابني بـ 4 وجرّب [[adb install -r]]: هتشوف [[INSTALL_FAILED_VERSION_DOWNGRADE]].",
          deep: {
            why: "نسيت تزوّد الرقم، فالتحديث مرفوض من Play Store، أو التطبيق بيقول «فيه تحديث» ومش بيتسطّب. وتزويده بإيدك كل مرة هتنساه.",
            how: R`[[versionCode]] رقم صحيح بس (حده حوالي ٢ مليار). أندرويد بيرفض تسطيب نسخة رقمها أصغر من المتسطّبة، و Play Store بيرفض نفس الرقم مرتين.

[[versionName]] نص حر للعرض بس.

[[sed -i 's/versionCode [0-9]*/versionCode 42/']] بيدوّر على السطر ويبدّل الرقم في الملف نفسه. على الماك [[sed -i '']] بدل [[sed -i]].

في CI: [[GITHUB_RUN_NUMBER]] بيزيد ١ مع كل run، فأحسن مصدر أوتوماتيك. والـ [[$__{...}]] مع علامات تنصيص مزدوجة عشان الشيل يفك المتغير.

[[aapt dump badging]] (من Android SDK build-tools) بيقرا الـ APK نفسه ويطبع versionCode و versionName والـ package، فتتأكد من اللي اتبنى فعلًا.

ولو التطبيق بيشيك على تحديثات من سيرفرك (ملف زي latest.json)، حط فيه نفس الـ versionCode، والتطبيق يقارنه باللي عنده.`,
            when: "مع كل نسخة. والأحسن أوتوماتيك في CI.",
            mistakes: R`run_number بيبدأ من ١ لو غيّرت اسم ملف الـ workflow أو نقلت الـ repo، فالأرقام تبقى أصغر من اللي اتنشر: زوّد رقم ثابت، زي [[$((GITHUB_RUN_NUMBER + 1000))]]. وتعدّل versionName وتنسى versionCode.`
          },
          teach: R`## الفكرة

في [[android/app/build.gradle]] رقمين للنسخة: [[versionName]] اللي المستخدم بيشوفه، و [[versionCode]] اللي أندرويد بيقارن بيه. الدرس ده بيقرا الرقمين، ويغيّر [[versionCode]] من الترمنال، وفي CI يخليه يزيد لوحده.

جربت أوامر [[grep]] و [[sed]] في Docker على أوبونتو 24.04 على ملف [[build.gradle]] اللي Capacitor 8 عمله. و [[aapt]] محتاج APK متبني و Android SDK، فناتجه من دليل أندرويد.

---

## ١. [[grep -n "versionCode\|versionName" android/app/build.gradle]]

[[grep]] بيدوّر على نص جوه ملف ويطبع السطور اللي فيها. و [[-n]] بيكتب رقم السطر. و [[\|]] معناها «أو» في grep العادي، يعني سطور فيها [[versionCode]] أو [[versionName]].

~~~text الناتج
10:        versionCode 1
11:        versionName "1.0"
~~~

| الرقم | نوعه | مين بيستخدمه |
|---|---|---|
| [[versionCode 1]] | رقم صحيح بس | أندرويد والـ Play Store: النسخة الجديدة لازم رقمها **أكبر** |
| [[versionName "1.0"]] | نص حر | المستخدم بيشوفه في صفحة التطبيق |

أندرويد بيرفض تسطيب نسخة [[versionCode]] بتاعها أصغر من المتسطّبة ([[INSTALL_FAILED_VERSION_DOWNGRADE]])، و Play Store بيرفض نفس الرقم مرتين.

## ٢. [[sed -i 's/versionCode [0-9]*/versionCode 42/' android/app/build.gradle]]

[[sed]] (stream editor) بيعدّل نص. نفكّ الأمر:

| الحتة | معناها |
|---|---|
| [[-i]] | عدّل الملف نفسه (in-place) بدل ما تطبع النتيجة |
| [[s/قديم/جديد/]] | s من substitute: بدّل |
| [[versionCode [0-9]*]] | الكلمة، ومسافة، و [[[0-9]*]] يعني أي عدد من الأرقام (حتى صفر) |
| [[versionCode 42]] | اللي هيتحط مكانها |

~~~text الناتج بعدها (grep تاني)
10:        versionCode 42
~~~

> على الماك [[sed]] مختلف: [[-i]] لازم بعدها امتداد نسخة احتياطية، فاكتب [[sed -i '' 's/.../.../' ملف]] (من دليل sed على الماك).

## ٣. في CI: [[$__{GITHUB_RUN_NUMBER}]]

~~~bash
sed -i "s/versionCode [0-9]*/versionCode $__{GITHUB_RUN_NUMBER}/" android/app/build.gradle
~~~

[[GITHUB_RUN_NUMBER]] متغير بيئة بيحطه GitHub Actions: رقم مرة التشغيل دي للـ workflow ده، وبيزيد ١ كل مرة. فكل build رقمه أكبر من اللي قبله لوحده. والأقواس [[{ }]] بعد [[$]] بتحدد اسم المتغير بالظبط.

جربتها بإيدي بـ [[GITHUB_RUN_NUMBER=137]]:

~~~text الناتج
10:        versionCode 137
~~~

### ليه علامات تنصيص مزدوجة هنا؟

في bash، جوه [[" "]] المتغير بيتفك، وجوه [[' ']] بيفضل نص زي ما هو. جربت نفس الأمر بـ [[' ']]:

~~~text الناتج بعلامات مفردة
10:        versionCode $__{GITHUB_RUN_NUMBER}
~~~

يعني اتكتب الاسم نفسه في الملف، والـ build هيفشل. فأي أمر فيه متغير لازم [[" "]].

ولو الأرقام رجعت تبدأ من ١ (غيّرت اسم ملف الـ workflow مثلًا)، زوّد رقم ثابت:

~~~bash
echo $((GITHUB_RUN_NUMBER + 1000))
~~~

~~~text الناتج (مع 137)
1137
~~~

[[$(( ))]] بيحسب عملية حسابية في bash.

## ٤. [[aapt dump badging app-release.apk | grep version]]

[[aapt]] (Android Asset Packaging Tool) من Android SDK في [[build-tools]]. و [[dump badging]] بيقرا معلومات التطبيق من **الـ APK نفسه**، فتتأكد من اللي اتبنى فعلًا مش اللي في الملف. أول سطر شكله كده (من دليل أندرويد):

~~~text الناتج
package: name='com.example.myapp' versionCode='42' versionName='1.0' ...
~~~

---

## الخلاصة

| الأمر | بيعمل |
|---|---|
| [[grep -n ... build.gradle]] | شوف الرقمين |
| [[sed -i 's/versionCode [0-9]*/versionCode 42/' ...]] | غيّر الرقم |
| [[sed -i "s/.../versionCode $__{GITHUB_RUN_NUMBER}/" ...]] | في CI: رقم الـ run، بعلامات مزدوجة |
| [[aapt dump badging app.apk]] | اتأكد من الرقم جوه الـ APK |

[[versionCode]] رقم صحيح بيزيد مع كل نسخة، و [[versionName]] للعرض بس.`,
          lines: [
            "شوف الرقمين في الملف.",
            "غيّر versionCode لـ 42.",
            "في CI: خليه رقم الـ run.",
            "اتأكد من الرقم جوه الـ APK نفسه."
          ],
          sol: R`[[grep versionCode android/app/build.gradle]] بيوريك سطر زي [[versionCode 1]] و [[versionName "1.0"]]. جربت [[sed]] وغيّرته لـ [[versionCode 42]] بنجاح. الفرق بينهم: [[versionName]] نص بيشوفه المستخدم ([[1.2.3]])، و [[versionCode]] رقم صحيح بس، أندرويد بيقارن بيه أي نسخة أحدث.

لو بنيت APK بـ versionCode 5 وسطّبته، وبعدين بنيت بـ 4 وعملت [[adb install -r]]، أندرويد بيرفض بـ [[INSTALL_FAILED_VERSION_DOWNGRADE]]: مش بيسمح تنزّل لنسخة أقدم فوق أحدث. ده اللي بيخلّي كتير يزوّدوه غلط أو ينسوه فيترفض الرفع على Play.

الحل العملي في CI: خلّي [[versionCode]] من رقم الـ run زي [[$__{GITHUB_RUN_NUMBER}]]، فبيزيد لوحده مع كل build ومتنساش تزوّده. (عدّلت الملف وتأكدت من الرقم، لكن اختبار [[INSTALL_FAILED_VERSION_DOWNGRADE]] نفسه محتاج جهاز أندرويد.)`
        },
        {
          cmd: "مكتبة so و 16 KB",
          title: R`التحديث هيترفض من Google Play بسبب مكتبة انت مكتبتهاش: افحص ملف الـ APK نفسه قبل ما ترفع`,
          pre: ["apps/versionCode", { to: "apps/./gradlew assembleDebug", why: R`الـ APK بيطلع منين` }],
          learn: R`تعرف أنهي مكتبة جوه تطبيقك مبنية لصفحات ذاكرة 4 KB، وتفرّق بين مشكلة في المكتبة ومشكلة في مكانها جوه الملف، وتفحص أسامي التطبيق ونصوص الأذونات من الملفات قبل المراجعة.`,
          out: R`[[BAD lib/arm64-v8a/libscanner.so built for 4 KB pages]] و exit code 1، قبل ما تستنى رد المتجر.`,
          desc: R`تطبيق مشاتل كله JavaScript أو Dart، وفيه plugin بيقرا باركود. الـ plugin ده جواه ملف [[.so]]: كود C متبني جاهز من زمان. وده اللي بيوقّف التحديث.

أندرويد على الأجهزة الجديدة ممكن يشتغل بصفحات ذاكرة 16 KB بدل 4، والمكتبة المبنية على ٤ بس ممكن متشتغلش هناك. و Google Play بيطلب من التطبيقات اللي [[targetSdk]] بتاعها ٣٥ أو أكتر تدعم ده على الأجهزة الـ 64-bit، ومكتوب في وثائقها إن من ١ فبراير ٢٠٢٧ التحديث اللي مش بيدعمه مش هيتنشر.`,
          example: R`node check16k.mjs app-release.apk
node check16k.mjs app-release.aab
node store-check.mjs .`,
          try: R`هات أي APK بنيته قبل كده وشغّل عليه [[check16k.mjs]]. لو طلع [[no 64-bit native libraries]] تبقى خالص. لو طلع [[BAD]]، اسم المكتبة هيقولك أنهي plugin.`,
          deep: {
            why: R`انت مكتبتش C، فمش متوقع مشكلة C. بس أي plugin للكاميرا أو قاعدة بيانات أو صوت ممكن يكون شايل [[.so]]، وانت المسؤول عن كل اللي في الملف.`,
            how: R`الذاكرة بتتوزع صفحات، وكل صفحة ليها صلاحية **واحدة**: قراية، أو كتابة، أو تشغيل. المكتبة متقسّمة حتت، كل حتة بصلاحية، والمسافات بينهم اتحسبت وقت الـ build على حجم صفحة معيّن. لو الصفحة الحقيقية أكبر، حتتين بصلاحيتين مختلفتين بيقعوا في نفس الصفحة.`,
            when: R`قبل أول رفع، وبعد أي تحديث لـ plugin أو للـ NDK. والأحسن سطر في الـ CI بعد الـ build.`,
            mistakes: R`تفحص الكود بدل الملف اللي هيترفع. تعمل [[zipalign]] لمكتبة مبنية غلط: بيظبط مكانها في الـ zip ومش بيغيّر اللي جواها. تتوتر من [[armeabi-v7a]]: دي أجهزة 32-bit ومش داخلة في الشرط. وتفتكر إن تطبيقك «JavaScript بس» من غير ما تبص.`
          },
          teach: R`## شكل المشكلة جوه الملف

عملنا مكتبتين من نفس السطرين C، لمعالج [[arm64]] زي الموبايلات. الفرق رقم واحد وقت الـ build. و [[readelf]] بيطبع الحتت اللي النظام بيحمّلها ([[LOAD]]):

~~~text llvm-readelf -lW old.so (max-page-size=4096)
  Type           Offset   VirtAddr           PhysAddr           FileSiz  MemSiz   Flg Align
  LOAD           0x000000 0x0000000000000000 0x0000000000000000 0x000374 0x000374 R   0x1000
  LOAD           0x000374 0x0000000000001374 0x0000000000001374 0x000018 0x000018 R E 0x1000
  LOAD           0x000390 0x0000000000002390 0x0000000000002390 0x0000b8 0x000c70 RW  0x1000
  LOAD           0x000448 0x0000000000003448 0x0000000000003448 0x000004 0x000004 RW  0x1000
  GNU_RELRO      0x000390 0x0000000000002390 0x0000000000002390 0x0000b8 0x000c70 R   0x1
~~~

~~~text llvm-readelf -lW new.so (max-page-size=16384)
  Type           Offset   VirtAddr           PhysAddr           FileSiz  MemSiz   Flg Align
  LOAD           0x000000 0x0000000000000000 0x0000000000000000 0x000374 0x000374 R   0x4000
  LOAD           0x000374 0x0000000000004374 0x0000000000004374 0x000018 0x000018 R E 0x4000
  LOAD           0x000390 0x0000000000008390 0x0000000000008390 0x0000b8 0x000c70 RW  0x4000
  LOAD           0x000448 0x000000000000c448 0x000000000000c448 0x000004 0x000004 RW  0x4000
  GNU_RELRO      0x000390 0x0000000000008390 0x0000000000008390 0x0000b8 0x000c70 R   0x1
~~~

بص على [[VirtAddr]] و [[Flg]]:

- **القديمة:** حتة القراية عند [[0x0000]]، والتشغيل ([[R E]]) عند [[0x1374]]، والكتابة ([[RW]]) عند [[0x2390]]. كل واحدة في صفحة 4 KB لوحدها. بس صفحة 16 KB بتمتد من [[0x0000]] لـ [[0x3fff]]، يعني **الأربعة في صفحة واحدة**، والصفحة مينفعش تبقى للتشغيل بس وللكتابة بس في نفس الوقت.
- **الجديدة:** بينهم [[0x4000]] = ١٦٣٨٤. والجديدة شغالة على أجهزة 4 KB عادي، لأن ١٦ من مضاعفات ٤. مش محتاج نسختين.

العمود الأخير [[Align]] في سطور [[LOAD]] هو السؤال الأول: [[0x1000]] = 4 KB، و [[0x4000]] = 16 KB. وثائق أندرويد بتكتبه [[2**12]] و [[2**14]].

### السؤال التاني: آخر سطر

[[GNU_RELRO]] حتة من الكتابة بتتقفل وتبقى للقراية بس بعد ما المكتبة تتحمّل، حماية من التلاعب. والقفل بيتعمل بالصفحة الكاملة. فلو الحتة دي بتخلص في **نص** صفحة وبعدها بيانات عادية، البيانات بتتقفل معاها، والتطبيق بيقع أول ما يكتب فيها ([[SIGSEGV]]).

شرط الوثائق: [[VirtAddr + MemSiz]] من مضاعفات [[0x4000]]، **أو** مفيش حاجة بعدها في نفس الـ [[LOAD]]. في الجديدة: الحتة وسطر الـ [[LOAD]] بتاعها بيبدأوا عند [[0x8390]] وطولهم [[0xc70]] الاتنين، يعني مفيش بعدها حاجة. سليمة.

ودي تالتة، [[LOAD]] فيها مظبوط و [[RELRO]] لأ (بتخلص عند [[0x8400]]، والـ [[LOAD]] مكمّل لـ [[0x9000]]):

~~~text llvm-readelf -lW half.so
  Type           Offset   VirtAddr           PhysAddr           FileSiz  MemSiz   Flg Align
  LOAD           0x000000 0x0000000000000000 0x0000000000000000 0x000374 0x000374 R   0x4000
  LOAD           0x000374 0x0000000000004374 0x0000000000004374 0x000018 0x000018 R E 0x4000
  LOAD           0x000390 0x0000000000008390 0x0000000000008390 0x0000b8 0x000c70 RW  0x4000
  LOAD           0x000448 0x000000000000c448 0x000000000000c448 0x000004 0x000004 RW  0x4000
  GNU_RELRO      0x000390 0x0000000000008390 0x0000000000008390 0x0000b8 0x000070 R   0x1
~~~

عملناها بتغيير رقم واحد بإيدنا، لأن lld 23 و GNU ld 2.45 الاتنين ظبطوها لوحدهم مهما كانت الـ flags. الوثائق بتقول إنها بتيجي من NDK r27 وأقدم.

---

## الفحص على الملف اللي هيترفع

الـ APK والـ AAB ملفات zip عادية. السكريبت بيفتحه ويقرا الرقم ده من كل [[.so]] 64-bit، من غير Android SDK ومن غير مكتبات:

~~~js check16k.mjs
// node check16k.mjs app.apk | app.aab     are the 64-bit native libraries ready for 16 KB pages?
import fs from "node:fs";
import zlib from "node:zlib";

const PAGE = 16384, file = process.argv[2] ?? "", zip = fs.existsSync(file) ? fs.readFileSync(file) : Buffer.alloc(0);
const end = zip.lastIndexOf(Buffer.from("PK\x05\x06"));
if (end < 0) { console.error("not a zip file:", file); process.exit(2); }

function problemsIn(so) {
  if (so.length < 64 || so.readUInt32BE(0) !== 0x7f454c46 || so[4] !== 2) return ["not a 64-bit library file"];
  const table = Number(so.readBigUInt64LE(32)), step = so.readUInt16LE(54), count = so.readUInt16LE(56);
  const parts = Array.from({ length: count }, (_, n) => table + n * step).map((p) => ({
    type: so.readUInt32LE(p), start: Number(so.readBigUInt64LE(p + 16)), size: Number(so.readBigUInt64LE(p + 40)), align: Number(so.readBigUInt64LE(p + 48)) }));
  const loads = parts.filter((p) => p.type === 1);                          // LOAD
  if (!loads.length) return ["nothing to load inside: broken file"];
  const least = Math.min(...loads.map((p) => p.align)), problems = [];
  if (least < PAGE) problems.push($__btbuilt for $__{least / 1024} KB pages: needs a new build of this library$__bt);
  const relro = parts.find((p) => p.type === 0x6474e552);                   // GNU_RELRO: becomes read-only after loading
  if (relro && least >= PAGE) {
    const stop = relro.start + relro.size, home = loads.find((l) => relro.start >= l.start && relro.start < l.start + l.size);
    if (stop % PAGE && home && stop < home.start + home.size) problems.push("RELRO ends in the middle of a page with writable data after it: needs a new build of this library");
  }
  return problems;
}

let at = zip.readUInt32LE(end + 16), seen = 0, bad = 0;
for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {                      // one entry per file inside the package
  const method = zip.readUInt16LE(at + 10), size = zip.readUInt32LE(at + 20), nameLength = zip.readUInt16LE(at + 28), local = zip.readUInt32LE(at + 42);
  const name = zip.toString("utf8", at + 46, at + 46 + nameLength);
  at += 46 + nameLength + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  if (!/(^|\/)lib\/(arm64-v8a|x86_64)\/[^/]+\.so$/.test(name)) continue;    // the rule is for 64-bit devices
  seen++;
  const data = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28), packed = zip.subarray(data, data + size);
  const problems = problemsIn(method === 8 ? zlib.inflateRawSync(packed) : packed);
  if (file.endsWith(".apk") && method === 0 && data % PAGE) problems.push($__btstarts at byte $__{data} inside the zip: needs zipalign -P 16$__bt);
  if (problems.length) bad++;
  console.log(problems.length ? "BAD" : "ok ", name, problems.join(" | "));
}
console.log(seen ? $__bt$__{seen} libraries, $__{bad} bad$__bt : "no 64-bit native libraries: nothing to do");
process.exitCode = bad ? 1 : 0;
~~~

- **[[end]]:** فهرس الـ zip في آخر الملف، فبنبدأ من ورا.
- **[[method === 8]]:** المكتبة مضغوطة، فبنفكها. و [[0]] يعني متخزنة زي ما هي.
- **أول سطرين في [[problemsIn]]:** [[0x7f454c46]] أول ٤ بايت في أي مكتبة ([[ELF]])، والبايت الخامس [[2]] يعني 64-bit. ومن غير فحص [[loads.length]]، ملف تالف مالوش حتت كان هيطلع [[ok]]: أصغر رقم في قايمة فاضية [[Infinity]].
- **الـ [[warda-*.apk]] تحت** متعملين بـ [[make-app.sh]]، وهو كامل في حل التمرين التاني لو عايز تعيدها.
- **[[exit code]]:** ١ لو فيه مشكلة، فالـ CI يقف. و ٢ لو الملف مش zip أصلًا.

~~~text
$ node check16k.mjs warda-1.apk
ok  lib/arm64-v8a/libwarda.so 
BAD lib/arm64-v8a/libscanner.so built for 4 KB pages: needs a new build of this library
2 libraries, 1 bad
exit 1
$ node check16k.mjs warda-2.apk
BAD lib/arm64-v8a/libwarda.so starts at byte 4096 inside the zip: needs zipalign -P 16
BAD lib/arm64-v8a/libscanner.so starts at byte 8192 inside the zip: needs zipalign -P 16
2 libraries, 2 bad
exit 1
$ node check16k.mjs warda-3.apk
ok  lib/arm64-v8a/libwarda.so 
ok  lib/arm64-v8a/libscanner.so 
2 libraries, 0 bad
exit 0
$ node check16k.mjs warda-3.aab
ok  base/lib/arm64-v8a/libwarda.so 
ok  base/lib/arm64-v8a/libscanner.so 
2 libraries, 0 bad
exit 0
$ node check16k.mjs warda-4.apk
ok  lib/arm64-v8a/libwarda.so 
BAD lib/arm64-v8a/libcamera.so RELRO ends in the middle of a page with writable data after it: needs a new build of this library
2 libraries, 1 bad
exit 1
$ node check16k.mjs notes.apk
no 64-bit native libraries: nothing to do
exit 0
$ node check16k.mjs lib.c
not a zip file: lib.c
exit 2
~~~

فيه **٣ مشاكل** والحل مش واحد:

| اللي طلع | معناه | الحل (من وثائق أندرويد) |
|---|---|---|
| [[built for 4 KB pages]] | المكتبة نفسها | نسخة أحدث من الـ plugin، أو تتبني من جديد |
| [[RELRO ends in the middle]] | المكتبة نفسها، حتى لو [[Align]] سليم | نفس الحل |
| [[starts at byte 4096]] | المكتبة سليمة ومكانها في الـ APK غلط | AGP 8.5.1 أو أحدث، أو [[zipalign -P 16]] |

الـ AAB مالوش فحص مكان هنا، لأن الـ APKs لسه بتطلع منه. بس هو شايل الطلب جواه: [[bundletool dump config --bundle=app.aab | grep alignment]] لازم يقول [[PAGE_ALIGNMENT_16K]].

---

## التصليح بالترتيب

1. **مين صاحب المكتبة؟** في مشروع Capacitor أو React Native: [[find node_modules -name "libscanner.so"]]. وفي Flutter دوّر في [[~/.pub-cache]]. مطلعتش؟ يبقى جاية جوه ملف [[.aar]] (مكتبة أندرويد مضغوطة) نزّله Gradle: [[grep -rl "libscanner.so" ~/.gradle/caches --include="*.aar"]] (أسامي الملفات جوه الـ zip بتبقى مكتوبة زي ما هي، فـ [[grep]] بيشوفها من غير فك). الاسم والمسار بيقولولك الـ plugin.
2. **حدّثه.** دوّر في الـ changelog على «16 KB»، وحدّث، وبعدين **ابني وافحص تاني**. كلمة «supports 16 KB» في الـ README مش دليل على ملفك.
3. **بتبنيها انت؟** NDK r28 وأحدث بيعمل ده لوحده. قبله محتاج الاتنين: [[-Wl,-z,max-page-size=16384]] و [[-Wl,-z,common-page-size=16384]].
4. **الـ plugin ميت؟** بدّله. مفيش طريقة تصلّح [[.so]] جاهز من بره.

وبعد الفحص جرّب على محاكي 16 KB: [[adb shell getconf PAGE_SIZE]] لازم يرد [[16384]]. الفحص بيمسك شكل الملف، ومش بيمسك كود C كاتب الرقم ٤٠٩٦ بإيده.

## في الـ CI

~~~yaml
      - run: ./gradlew assembleRelease
        working-directory: android
      - run: node check16k.mjs android/app/build/outputs/apk/release/app-release.apk
~~~

(ده شكل الخطوة بس، ومتشغّلتش هنا: محتاجة مشروع أندرويد كامل.)`,
          lines: [
            R`اقرا كل [[.so]] 64-bit جوه الـ APK: مبنية لـ 16 KB؟ ومكانها في الـ zip مظبوط؟`,
            R`نفسه على الـ AAB اللي بيترفع لـ Google Play.`,
            R`فحص تاني من ملفات المشروع: أسامي التطبيق ونصوص أذونات iOS (في التمرين الأخير).`,
          ],
          sol: R`[[BAD … built for 4 KB pages]]: دوّر على اسم الملف في [[node_modules]] أو [[~/.pub-cache]] أو ملفات [[.aar]] عند Gradle، وحدّث الـ plugin صاحبه، وابني وافحص تاني.

المكتبات هنا مبنية فعلًا بـ clang و lld لمعالج arm64 جوه Docker، والـ APKs متعملة بـ Python عشان تبقى صغيرة، والفحص اتجرّب عليها بـ Node 24. شرط Google Play ومواعيده، ونسخ AGP و NDK، و [[zipalign]] و [[bundletool]]، والمحاكي: من وثائق أندرويد، ومتجرّبوش هنا. والأرقام دي بتتغيّر، فراجع الصفحة قبل ما ترفع.`,
          practice: [
            { lvl: 'سريع', t: R`زميلك شغّل [[zipalign -P 16]] على التطبيق وقال «اتحلت». الفحص لسه بيقول:

~~~text
BAD lib/arm64-v8a/libscanner.so built for 4 KB pages: needs a new build of this library
~~~

ليه؟ ومن جدول [[readelf]] بتاع القديمة: كام [[LOAD]] بيقع في أول صفحة 16 KB؟`, done: R`فرّقت بين مكان الملف في الـ zip وشكله من جوه، وعدّيت الحتت.`, sol: R`[[zipalign]] بيحرّك **بداية** الملف جوه الـ zip، زي ما تعدّل مكان كتاب على الرف. الكتاب نفسه متغيّرش: المسافات بين الحتت اتحددت وقت الـ build.

~~~text
  Type           Offset   VirtAddr           PhysAddr           FileSiz  MemSiz   Flg Align
  LOAD           0x000000 0x0000000000000000 0x0000000000000000 0x000374 0x000374 R   0x1000
  LOAD           0x000374 0x0000000000001374 0x0000000000001374 0x000018 0x000018 R E 0x1000
  LOAD           0x000390 0x0000000000002390 0x0000000000002390 0x0000b8 0x000c70 RW  0x1000
  LOAD           0x000448 0x0000000000003448 0x0000000000003448 0x000004 0x000004 RW  0x1000
  GNU_RELRO      0x000390 0x0000000000002390 0x0000000000002390 0x0000b8 0x000c70 R   0x1
~~~

أول صفحة 16 KB آخرها [[0x3fff]]. وعناوين الـ [[LOAD]]: [[0x0000]] و [[0x1374]] و [[0x2390]] و [[0x3448]] كلهم أصغر، يعني **الأربعة**، وبـ ٣ صلاحيات مختلفة ([[R]] و [[R E]] و [[RW]]).

والعكس وارد: [[warda-2.apk]] مكتباته مبنية صح ومكانها غلط، وهناك [[zipalign]] هو الحل.` },
            { lvl: 'تطبيق', t: R`**اعمل المكتبتين بنفسك:** في Docker، ابني [[old.so]] و [[new.so]]، واعمل منهم APKs، وشغّل الفحص على كل واحد. وبعدين جرّب رقم تالت: [[65536]]. هيعدّي ولا لأ؟ وليه؟`, done: R`نفس ناتج الدرس، و [[65536]] بيعدّي.`, sol: R`~~~bash make-app.sh
# runs inside python:3-alpine: builds real .so files and packs them like an APK
set -e                                            # stop at the first step that fails (no network, for example)
apk add -q clang lld llvm >/dev/null
cat > lib.c <<'C'
int counter = 1;
int next(void) { return counter++; }
C
so() { clang --target=$1 -nostdlib -shared -fPIC -fuse-ld=lld -Wl,-z,max-page-size=$2 -o $3 lib.c; }
so aarch64-linux-gnu 4096  old.so                 # what an old NDK makes
so aarch64-linux-gnu 16384 new.so
so armv7-linux-gnueabihf 4096 old32.so
python3 pack.py
for f in old new half; do echo "== $f.so"; llvm-readelf -lW $f.so | grep -E 'Type|LOAD|RELRO'; done
~~~

~~~python pack.py
import struct
import zipfile

def pack(name, files, align=16384, prefix=""):
    with zipfile.ZipFile(name, "w") as z:
        for path, source, squeeze in files:
            info = zipfile.ZipInfo(prefix + path, (2026, 1, 1, 0, 0, 0))
            if squeeze:
                info.compress_type = zipfile.ZIP_DEFLATED
            else:                                       # what zipalign does: pad the header until the data starts on a boundary
                start = z.fp.tell() + 30 + len(info.filename)
                info.extra = b"\0" * (-start % align)
            z.writestr(info, open(source, "rb").read())

# half.so: new.so with one number changed by hand, so the RELRO part stops in the middle of a page
half = bytearray(open("new.so", "rb").read())
table, step, count = struct.unpack_from("<Q", half, 32)[0], *struct.unpack_from("<HH", half, 54)
for at in range(table, table + count * step, step):
    if struct.unpack_from("<I", half, at)[0] == 0x6474E552:      # GNU_RELRO
        struct.pack_into("<Q", half, at + 40, 0x70)
open("half.so", "wb").write(half)

arm, arm32 = "lib/arm64-v8a/", "lib/armeabi-v7a/"
pack("warda-1.apk", [(arm + "libwarda.so", "new.so", False), (arm + "libscanner.so", "old.so", False), (arm32 + "libscanner.so", "old32.so", False)])
pack("warda-2.apk", [(arm + "libwarda.so", "new.so", False), (arm + "libscanner.so", "new.so", False)], align=4096)
pack("warda-3.apk", [(arm + "libwarda.so", "new.so", False), (arm + "libscanner.so", "new.so", False), (arm32 + "libscanner.so", "old32.so", False)])
pack("warda-3.aab", [(arm + "libwarda.so", "new.so", True), (arm + "libscanner.so", "new.so", True)], prefix="base/")
pack("notes.apk", [("classes.dex", "lib.c", True)])
pack("warda-4.apk", [(arm + "libwarda.so", "new.so", False), (arm + "libcamera.so", "half.so", False)])
~~~

~~~bash
docker run --rm -v "$PWD:/w" -w /w python:3-alpine sh make-app.sh
node check16k.mjs warda-1.apk
~~~

(في Git Bash على Windows حط قدام الأمر [[MSYS_NO_PATHCONV=1]] وخليها [[$(pwd -W)]] بدل [[$PWD]].)

للرقم التالت غيّر [[16384]] في سطر [[new.so]] لـ [[65536]]، وشغّل [[make-app.sh]] تاني، وافحص [[warda-3.apk]] (لأن [[warda-1.apk]] فيها [[old.so]] القديمة وهتفضل [[BAD]]):

~~~text node check16k.mjs warda-3.apk (فيه المكتبتين من new.so)
ok  lib/arm64-v8a/libwarda.so 
ok  lib/arm64-v8a/libscanner.so 
2 libraries, 0 bad
~~~

بيعدّي: ٦٤ من مضاعفات ١٦، فكل حتة لسه في صفحة لوحدها. عشان كده الشرط «**على الأقل** 16384» مش «يساوي».

و [[half.so]] متعملة من [[new.so]] جوه [[pack.py]]: بندوّر على سطر [[GNU_RELRO]] في الجدول ونكتب طول تاني مكان طوله.

و [[info.extra]] في [[pack.py]] هي نفس حيلة [[zipalign]]: بايتات فاضية في الـ header تزق البيانات لبداية صفحة.` },
            { lvl: 'تحدي', t: R`**باقي أسباب الرفض اللي بتتشاف في الملفات:** اكتب [[store-check.mjs]] بيقرا مشروع Flutter (من غير ما يعدّل) ويجاوب: اسم تطبيق أندرويد هو اللي في [[google-services.json]]؟ والـ bundle id هو اللي في [[GoogleService-Info.plist]]؟ وكل إذن في [[Info.plist]] ليه جملة بتقول **ليه**؟ وفيه background mode محتاج يتبرر؟`, done: R`على مشروع فيه ٣ أغلاط بيطلّعهم التلاتة، ومش بيشتكي من [[RunnerTests]].`, sol: R`مشروع مخترع بـ ٣ أغلاط:

~~~gradle android/app/build.gradle
android {
    namespace "com.example.warda"
    defaultConfig {
        applicationId "com.example.warda"
        versionCode 12
    }
}
~~~

~~~json android/app/google-services.json
{ "client": [{ "client_info": { "android_client_info": { "package_name": "com.example.warda.dev" } } }] }
~~~

~~~text ios/Runner.xcodeproj/project.pbxproj (السطور المهمة)
				PRODUCT_BUNDLE_IDENTIFIER = com.example.warda;
				PRODUCT_BUNDLE_IDENTIFIER = com.example.warda.RunnerTests;
				PRODUCT_BUNDLE_IDENTIFIER = com.example.warda;
~~~

~~~xml ios/Runner/GoogleService-Info.plist
<plist version="1.0"><dict>
	<key>BUNDLE_ID</key>
	<string>com.example.warda</string>
</dict></plist>
~~~

~~~xml ios/Runner/Info.plist
<plist version="1.0"><dict>
	<key>NSCameraUsageDescription</key>
	<string>Camera access</string>
	<key>NSLocationWhenInUseUsageDescription</key>
	<string>بنستعمل مكانك عشان نوريك أقرب مشتل فاتح دلوقتي</string>
	<key>NSMicrophoneUsageDescription</key>
	<string></string>
	<key>UIBackgroundModes</key>
	<array>
		<string>audio</string>
	</array>
</dict></plist>
~~~

~~~js store-check.mjs
// node store-check.mjs <flutter project>     reads files only, changes nothing
import fs from "node:fs"; import path from "node:path";
const root = process.argv[2] ?? ".";
const read = (p) => { try { return fs.readFileSync(path.join(root, p), "utf8"); } catch { return ""; } };
let bad = 0;
const say = (ok, text) => { if (!ok) bad++; console.log(ok ? "ok " : "FIX", text); };

const android = read("android/app/build.gradle").match(/applicationId\s*=?\s*["']([^"']+)/)?.[1] ?? read("android/app/build.gradle.kts").match(/applicationId\s*=?\s*["']([^"']+)/)?.[1];
const firebase = [...read("android/app/google-services.json").matchAll(/"package_name"\s*:\s*"([^"]+)"/g)].map((m) => m[1]);
if (firebase.length) say(firebase.includes(android), $__btandroid id $__{android} | google-services.json: $__{[...new Set(firebase)].join(", ")}$__bt);

const ios = [...new Set([...read("ios/Runner.xcodeproj/project.pbxproj").matchAll(/PRODUCT_BUNDLE_IDENTIFIER = "?([\w.-]+)/g)].map((m) => m[1]))].filter((id) => !id.endsWith("Tests"));
const plistId = read("ios/Runner/GoogleService-Info.plist").match(/<key>BUNDLE_ID<\/key>\s*<string>([^<]*)/)?.[1];
if (plistId) say(ios.includes(plistId), $__btios id $__{ios.join(", ")} | GoogleService-Info.plist: $__{plistId}$__bt);

const info = read("ios/Runner/Info.plist");
for (const [, key, text] of info.matchAll(/<key>(NS\w+UsageDescription)<\/key>\s*<string>([^<]*)<\/string>/g)) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  say(words >= 4, $__bt$__{key}: $__{words ? $__bt"$__{text}"$__bt : "EMPTY"}$__{words && words < 4 ? "  <- says what, not why" : ""}$__bt);
}
const modes = info.match(/<key>UIBackgroundModes<\/key>\s*<array>([\s\S]*?)<\/array>/)?.[1].match(/(?<=<string>)[^<]+/g) ?? [];
for (const mode of modes) console.log("ASK", $__btbackground mode "$__{mode}": which screen uses it while the app is closed?$__bt);
console.log($__bt\n$__{bad} to fix$__bt);
process.exitCode = bad ? 1 : 0;
~~~

~~~text node store-check.mjs warda
FIX android id com.example.warda | google-services.json: com.example.warda.dev
ok  ios id com.example.warda | GoogleService-Info.plist: com.example.warda
FIX NSCameraUsageDescription: "Camera access"  <- says what, not why
ok  NSLocationWhenInUseUsageDescription: "بنستعمل مكانك عشان نوريك أقرب مشتل فاتح دلوقتي"
FIX NSMicrophoneUsageDescription: EMPTY
ASK background mode "audio": which screen uses it while the app is closed?

3 to fix
~~~

- **اسمين مختلفين:** التطبيق بيتبني عادي، والإشعارات مبتوصلش في نسخة المتجر. حد نزّل ملف الـ [[dev]] ونسيه.
- **[[Camera access]]:** Apple بتطلب إن النص يوضّح الاستعمال بالكامل (5.1.1). «عشان تصوّر باركود النبتة ونعرفك نوعها» كويسة. والفحص بيعدّ الكلمات بس، فهو **منبّه** مش حكم.
- **[[ASK]] مش [[FIX]]:** السكريبت ميعرفش هل عندك صوت شغال في الخلفية. لو مفيش، شيل الـ mode: Apple بتقبله للغرض بتاعه بس (2.5.4).

واللي مش بيتشاف في ملفات وبيترفض كتير: بيع محتوى رقمي جوه تطبيق iOS بدفع خارجي (3.1.1، وفيه استثناءات حسب البلد)، وحساب تجربة للمراجع لو التطبيق بيبدأ بدخول. والـ privacy manifest ([[PrivacyInfo.xcprivacy]]): دوّر عليه بـ [[find ios -name "*.xcprivacy"]] واقرا وثائق Apple. البنود دي كلها من الوثائق.` },
          ],
          ref: [
            { t: "Android: Support 16 KB page sizes", url: "https://developer.android.com/guide/practices/page-sizes" },
            { t: "Android: zipalign", url: "https://developer.android.com/tools/zipalign" },
            { t: "Apple: App Review Guidelines", url: "https://developer.apple.com/app-store/review/guidelines/" },
            { t: "Apple: Privacy manifest files", url: "https://developer.apple.com/documentation/bundleresources/privacy-manifest-files" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`// two tiny ELF headers made by hand, read the same way check16k.mjs reads a real library
const make = (align) => {
  const so = Buffer.alloc(64 + 2 * 56); so.writeUInt32BE(0x7f454c46, 0);
  so.writeBigUInt64LE(64n, 32); so.writeUInt16LE(56, 54); so.writeUInt16LE(2, 56);
  for (const n of [0, 1]) { so.writeUInt32LE(1, 64 + n * 56); so.writeBigUInt64LE(BigInt(align), 64 + n * 56 + 48); }
  return so;
};
for (const [name, size] of [["old", 4096], ["new", 16384], ["bigger", 65536]]) {
  const so = make(size), table = Number(so.readBigUInt64LE(32)), step = so.readUInt16LE(54), aligns = [];
  for (let n = 0; n < so.readUInt16LE(56); n++) if (so.readUInt32LE(table + n * step) === 1) aligns.push(Number(so.readBigUInt64LE(table + n * step + 48)));
  console.log(name, Math.min(...aligns), Math.min(...aligns) < 16384 ? "BAD" : "ok");
}`, expect: ["old 4096 BAD", "new 16384 ok", "bigger 65536 ok"] },
          ],
        },
        {
          cmd: "قبل ما تضغط Submit",
          title: R`التطبيق جاهز، والمتجر لسه: كل اللي Google Play و App Store بيطلبوه، وبالترتيب اللي ميضيّعش أسابيع`,
          pre: ["apps/versionCode", "apps/keytool", { to: "apps/مكتبة so و 16 KB", why: R`فحص ملف التطبيق نفسه. هنا كل اللي حواليه` }],
          learn: R`تحسب ميعاد البداية من ميعاد النشر، وتجهّز الصفحة والإقرارات والصور قبل ما تفتح اللوحة، وتفحص من جهازك اللي ينفع يتفحص، وتعرف الـ ٥ حاجات اللي بتبوّظ أول رفعة.`,
          out: R`خطة بتواريخ، و [[0 to fix]] على ملفات صفحة المتجر، ولينك سياسة خصوصية المراجع هيفتحه ويلاقي كلام.`,
          desc: R`الكود خلص يوم ١٠. وصاحب المشتل وعد زباينه إن تطبيق [[وردة]] هينزل يوم ١٥. فتحت حساب Google Play جديد، ولقيت زرار الإنتاج مقفول: محتاج ١٢ واحد يجرّبوا التطبيق ١٤ يوم ورا بعض.

المشكلة مش في الكود. المتجر ليه طلبات بتاخد أيام، وأغلبها يتعمل والكود لسه بيتكتب.

**اللي من الوثائق واللي اتجرّب:** محدش رفع تطبيق حقيقي هنا. كل اللي عن Play Console و App Store Connect والمواعيد من وثائق Google و Apple الرسمية زي ما كانت يوم ٢٤ ديسمبر ٢٠٢٦. والسكريبتات اتشغّلت فعلًا. القواعد دي بتتغيّر كل كام شهر، فكل سطر قدامه رقم صفحته في قايمة المراجع اللي تحت الدرس: افتحها قبل ما تعتمد عليه.`,
          example: R`node plan.mjs 2027-03-15
node store-text.mjs listing
node link-check.mjs https://warda.example/privacy`,
          try: R`شغّل [[plan.mjs]] بميعاد في دماغك. لو تاريخ البداية فات، قول لصاحب الشغل النهارده مش ليلة النشر.`,
          deep: {
            why: R`كل رفض معناه مراجعة جديدة من الأول. وأغلب الأسباب ملهاش علاقة بالكود: لينك مش بيفتح، أو حساب تجربة مش شغال، أو إقرار ناقص.`,
            how: R`فيه ٣ أنواع طلبات: حاجات **بتاخد وقت** (اختبار، ومراجعة)، وحاجات **بتتكتب** (نصوص، وصور، وإقرارات)، وحاجات **في التطبيق نفسه** (مسح الحساب، والأذونات). ابدأ بالأولى.`,
            when: R`أول ما تعرف إن فيه تطبيق هينزل. ومع كل تحديث: الإقرارات لازم تفضل صادقة لو ضفت مكتبة بتجمع بيانات.`,
            mistakes: R`تفتح حساب المطوّر آخر أسبوع. تحط لينك خصوصية بيرجّع [[200]] ومفيش وراه صفحة. تنسى حساب تجربة للمراجع. تملا إقرار البيانات من دماغك وفيه مكتبة إحصائيات بتبعت. وتجرّب الدخول بـ Google على نسختك بس، مش على النسخة اللي نزلت من المتجر.`
          },
          teach: R`## ١. اللي بياخد أيام، ابدأه النهارده

| الطلب | مين | المدة في الوثائق | المرجع |
|---|---|---|---|
| اختبار مغلق: ١٢ مختبِر مشتركين ١٤ يوم من غير انقطاع | Google Play، للحسابات **الشخصية** المعمولة بعد ١٣ نوفمبر ٢٠٢٣ | ١٤ يوم على الأقل | ١ |
| Google تقرا طلب الإنتاج بعد الاختبار | نفس الحسابات | غالبًا ٧ أيام أو أقل | ١ |
| مراجعة النسخة | Google Play | من ساعات لـ ٧ أيام، وأكتر في حالات نادرة | ٢ و ١٣ |
| إقرار «تاجر ولا لأ» | **كل** حسابات Google Play، حتى لو مش بتبيع في أوروبا | الحساب الجديد: وقت ما يتعمل. الحسابات القديمة: آخرها ١ فبراير ٢٠٢٧ | ٣ |
| بيانات التاجر | App Store، لو بتوزّع في الاتحاد الأوروبي | Apple بتراجعها، فمتستناش. من غيرها التطبيق مبيظهرش هناك | ١٩ |

واحد من الـ ١٢ خرج يوم ١٠ ورجع يوم ١١؟ عدّاده بدأ من الأول، لأن الـ ١٤ لازم يبقوا ورا بعض. ضيف كام واحد زيادة.

السكريبت ده بيمشي من يوم النشر لورا:

~~~js plan.mjs
// node plan.mjs 2027-03-15     counts back from the day the app must be in the store
const DAY = 86_400_000, wanted = process.argv[2] ?? "";
const launch = Date.parse(wanted + "T00:00:00Z");
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
if (Number.isNaN(launch) || iso(launch) !== wanted) { console.error("not a date like 2027-03-15:", wanted); process.exit(2); }

const steps = [                                    // last step first
  ["second review, in case the first one is a rejection", 7],
  ["review of the release (a few hours to 7 days)", 7],
  ["Google reads the production request (usually 7 days or less)", 7],
  ["closed test: 12 testers, 14 days without a break", 14],
  ["finding the 12 people (our own guess, not from the docs)", 5],
];
let day = launch;
for (const [name, days] of steps) { day -= days * DAY; console.log(iso(day), name); }
console.log($__btstart $__{(launch - day) / DAY} days before $__{wanted}$__bt);
~~~

~~~text node plan.mjs 2027-03-15
2027-03-08 second review, in case the first one is a rejection
2027-03-01 review of the release (a few hours to 7 days)
2027-02-22 Google reads the production request (usually 7 days or less)
2027-02-08 closed test: 12 testers, 14 days without a break
2027-02-03 finding the 12 people (our own guess, not from the docs)
start 40 days before 2027-03-15
~~~

- **[[iso(launch) !== wanted]]:** جافاسكريبت بتقبل ٣١ فبراير وتحوّله لـ ٣ مارس في صمت. بنرجّع التاريخ نص ونقارنه.
- **الأسبوع الأخير لرفض واحد.** خطة من غير مكان للرفض مش خطة.
- حساب شركة، أو حساب قديم؟ شيل السطور اللي مش عليك.

---

## ٢. اللي بيتكتب: الصفحة والصور

حطه في ملفات جنب الكود، مش في خانات اللوحة على طول. كده يتراجع ويتفحص ويرجع لو اتمسح.

| الملف | الحد | المتجر | المرجع |
|---|---|---|---|
| الاسم | ٣٠ حرف | الاتنين | ٤ و ١٦ |
| وصف قصير / subtitle | ٨٠ / ٣٠ | Play / App Store | ٤ و ١٦ |
| الوصف | ٤٠٠٠ | الاتنين | ٤ و ١٧ |
| ملاحظات النسخة | ٥٠٠ / ٤٠٠٠ | Play / App Store | ٦ و ١٧ |
| keywords | ١٠٠ **بايت** مش حرف، وكل كلمة أكتر من حرفين | App Store | ١٧ |
| الأيقونة | 512×512، PNG بشفافية، لحد 1024 KB | Play | ٥ |
| الصورة العريضة | 1024×500، **من غير** شفافية | Play | ٥ |
| لقطات الموبايل | ٢ لـ ٨، كل ضلع من 320 لـ 3840 | Play | ٥ |
| لقطات الآيفون | ١ لـ ١٠ لكل مقاس مطلوب، والمقاسات بالبكسل في جدول Apple | App Store | ١٨ |

~~~js store-text.mjs
// node store-text.mjs <folder>     checks the listing files against the limits in the official docs, reads only
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2] ?? "listing";
const LIMITS = {                                   // [least, most] characters
  "play-name.txt": [1, 30], "play-short.txt": [1, 80], "play-full.txt": [1, 4000], "play-notes.txt": [1, 500],
  "ios-name.txt": [2, 30], "ios-subtitle.txt": [1, 30], "ios-description.txt": [1, 4000],
};
let bad = 0;
const say = (ok, name, text) => { if (!ok) bad++; console.log(ok ? "ok " : "FIX", name.padEnd(20), text); };
const read = (name) => { try { return fs.readFileSync(path.join(dir, name)); } catch { return null; } };

for (const [name, [least, most]] of Object.entries(LIMITS)) {
  const file = read(name);
  if (!file) { say(false, name, "missing"); continue; }
  const text = file.toString("utf8").trim();
  const placeholder = /lorem|todo|xxx|test app|اكتب هنا/i.test(text);
  say(text.length >= least && text.length <= most && !placeholder, name, $__bt$__{text.length}/$__{most}$__{placeholder ? "  still a placeholder" : ""}$__bt);
}
const keywords = read("ios-keywords.txt")?.toString("utf8").trim();
if (keywords) {
  const bytes = Buffer.byteLength(keywords), short = keywords.split(",").filter((k) => k.trim().length < 3);
  say(bytes <= 100 && !short.length, "ios-keywords.txt", $__bt$__{bytes}/100 bytes$__{short.length ? "  too short: " + short.join(" ") : ""}$__bt);
} else say(false, "ios-keywords.txt", "missing or empty");

const png = (file) => file?.length > 25 && file.readUInt32BE(0) === 0x89504e47 ? { w: file.readUInt32BE(16), h: file.readUInt32BE(20), alpha: file[25] === 6, kb: file.length / 1024 } : null;
const icon = png(read("play-icon.png"));
say(icon && icon.w === 512 && icon.h === 512 && icon.alpha && icon.kb <= 1024, "play-icon.png", icon ? $__bt$__{icon.w}x$__{icon.h}$__{icon.alpha ? " with alpha" : " no alpha"} (512x512, 32-bit)$__bt : "missing or not a PNG");
const banner = png(read("play-feature.png"));
say(banner && banner.w === 1024 && banner.h === 500 && !banner.alpha, "play-feature.png", banner ? $__bt$__{banner.w}x$__{banner.h}$__{banner.alpha ? " with alpha" : " no alpha"} (1024x500, no alpha)$__bt : "missing or not a PNG");

const shots = fs.existsSync(path.join(dir, "phone")) ? fs.readdirSync(path.join(dir, "phone")).filter((f) => f.endsWith(".png")).sort() : [];
say(shots.length >= 2 && shots.length <= 8, "phone/", $__bt$__{shots.length} screenshots (2 to 8)$__bt);
for (const f of shots) {
  const s = png(read("phone/" + f));
  if (!s || Math.min(s.w, s.h) < 320 || Math.max(s.w, s.h) > 3840 || s.kb > 8192) say(false, "phone/" + f, s ? $__bt$__{s.w}x$__{s.h} (each side 320 to 3840, up to 8 MB)$__bt : "not a PNG");
}
console.log($__bt\n$__{bad} to fix$__bt);
process.exitCode = bad ? 1 : 0;
~~~

- **[[text.length]]** بتعدّ الحرف العربي ١، والإيموجي [[🌱]] بـ ٢. فلو المتجر بيعدّها ١، السكريبت أشد منه، مش أرحم.
- **[[Buffer.byteLength]]** للـ keywords: الحرف العربي بايتين، فـ «نباتات» لوحدها ١٢ بايت. الـ ١٠٠ بتخلص على حوالي ١٠ كلمات عربي. و Apple بتطلب كل كلمة **أكتر من حرفين**، فـ «ري» مرفوضة و «سقي» ماشية.
- **الـ PNG من غير مكتبة:** أول ٨ بايت توقيع، وبعدهم العرض عند ١٦ والطول عند ٢٠ ونوع الألوان عند ٢٥ ([[6]] يعني RGB ومعاه شفافية).
- **الـ placeholder:** Apple بترفض أي نص أو لينك مؤقت (2.1).

وده بيعمل صفحة مخترعة فيها أغلاط، عشان تجرّب عليها:

~~~js make-listing.mjs
// makes a small invented listing with mistakes in it, to try store-text.mjs on
import fs from "node:fs";
import zlib from "node:zlib";
const chunk = (type, data) => {
  const body = Buffer.concat([Buffer.from(type), data]), out = Buffer.alloc(body.length + 8);
  out.writeUInt32BE(data.length, 0); body.copy(out, 4); out.writeUInt32BE(zlib.crc32(body), body.length + 4);
  return out;
};
const png = (w, h, alpha) => {
  const head = Buffer.alloc(13); head.writeUInt32BE(w, 0); head.writeUInt32BE(h, 4); head[8] = 8; head[9] = alpha ? 6 : 2;
  const pixels = Buffer.alloc(h * (1 + w * (alpha ? 4 : 3)), 120);
  for (let y = 0; y < h; y++) pixels[y * (1 + w * (alpha ? 4 : 3))] = 0;                       // the first byte of every row: no filter
  return Buffer.concat([Buffer.from("\x89PNG\r\n\x1a\n", "latin1"), chunk("IHDR", head), chunk("IDAT", zlib.deflateSync(pixels)), chunk("IEND", Buffer.alloc(0))]);
};
fs.mkdirSync("listing/phone", { recursive: true });
const files = {
  "play-name.txt": "وردة: اعرف نبتتك واسقيها في ميعادها",
  "play-short.txt": "صوّر النبتة واعرف اسمها، وهنفكّرك تسقيها إمتى.",
  "play-full.txt": "وردة بتعرّفك على نباتات بيتك.\n\nصوّر، اقرا، واسقي في الميعاد.",
  "play-notes.txt": "TODO",
  "ios-name.txt": "وردة: اعرف نبتتك",
  "ios-subtitle.txt": "صوّر، اعرف، اسقي",
  "ios-description.txt": "وردة بتعرّفك على نباتات بيتك.",
  "ios-keywords.txt": "نباتات,زرع,سقي,مشتل,ورد,حديقة,صبار,بلكونة,سماد,بذور",
  "play-icon.png": png(1024, 1024, true),
  "play-feature.png": png(1024, 500, true),
  "phone/1.png": png(1080, 1920, false),
};
for (const [name, content] of Object.entries(files)) fs.writeFileSync("listing/" + name, content);
~~~

~~~text node make-listing.mjs && node store-text.mjs listing
FIX play-name.txt        35/30
ok  play-short.txt       46/80
ok  play-full.txt        60/4000
FIX play-notes.txt       4/500  still a placeholder
ok  ios-name.txt         16/30
ok  ios-subtitle.txt     16/30
ok  ios-description.txt  29/4000
ok  ios-keywords.txt     93/100 bytes
FIX play-icon.png        1024x1024 with alpha (512x512, 32-bit)
FIX play-feature.png     1024x500 with alpha (1024x500, no alpha)
FIX phone/               1 screenshots (2 to 8)

5 to fix
~~~

---

## ٣. الإقرارات: جاوب من الكود مش من الذاكرة

**Google Play** (صفحة [[App content]]، مرجع ٧):

- **سياسة الخصوصية:** لازم حتى لو مبتجمعش حاجة، في مكانين: صفحة المتجر **وجوه التطبيق نفسه**. صفحة عامة، من غير دخول، ومش PDF، ومن كل البلاد.
- **Data safety** (مرجع ٨): إجباري من أول الاختبار المغلق. افتح [[package.json]] أو [[pubspec.yaml]] ولف على المكتبات واحدة واحدة: الإحصائيات والإعلانات وتقارير الأعطال بتبعت بيانات انت مكتبتش كودها.
- **الوصول للتطبيق:** لو فيه دخول، حط حساب تجربة وخطواته.
- الإعلانات، والفئة العمرية، والأذونات الحساسة، وحالة التاجر لكل تطبيق (ولو قلت إنك تاجر: لينك شروط الاستخدام كمان، مرجع ٣).

**App Store Connect** (مراجع ١٥ و ٢٠): لينك الخصوصية (وجوه التطبيق كمان، 5.1.1)، و App Privacy (نفس سؤال البيانات، ومنها اللي مكتبات غيرك بتجمعه)، والفئة العمرية، والتشفير (export compliance)، وحالة التاجر.

واللينك نفسه بيتفحص كده:

~~~js link-check.mjs
// node link-check.mjs <url> [url...]     would a reviewer see a real page at this address?
import { randomUUID } from "node:crypto";
if (process.argv.length < 3) { console.error("give me at least one address"); process.exit(2); }   // nothing checked is not «ok»
let bad = 0;
for (const url of process.argv.slice(2)) {
  const problems = [];
  try {
    const get = (u) => fetch(u, { signal: AbortSignal.timeout(20_000) });
    const res = await get(url), type = res.headers.get("content-type") ?? "", body = await res.text();
    if (!res.ok) problems.push("status " + res.status);
    if (!type.includes("text/html")) problems.push("not a web page: " + type);
    if (res.redirected) problems.push("redirects to " + res.url);
    const nowhere = await get(new URL("/" + randomUUID(), url));                       // a page that cannot exist
    if (res.ok && nowhere.ok && (await nowhere.text()) === body) problems.push("same HTML as a made-up address: open it in a private window and look");
  } catch (error) { problems.push("no answer: " + (error.cause?.code ?? error.name)); }
  if (problems.length) bad++;
  console.log(problems.length ? "FIX" : "ok ", url, problems.join(" | "));
}
process.exitCode = bad ? 1 : 0;
~~~

الموقعين دول عشان التجربة:

~~~js site.mjs
// two invented sites: 4410 is a single-page app that answers 200 to everything, 4411 has real pages
import http from "node:http";
const html = (res, status, text) => res.writeHead(status, { "content-type": "text/html; charset=utf-8" }).end(text);
const shell = '<!doctype html><title>وردة</title><div id="app"></div><script src="/app.js"></script>';
http.createServer((req, res) => html(res, 200, shell)).listen(4410);
http.createServer((req, res) => {
  if (req.url === "/privacy") return html(res, 200, "<!doctype html><title>الخصوصية</title><h1>سياسة خصوصية وردة</h1><p>بنحفظ صور نباتاتك على حسابك بس…</p>");
  if (req.url === "/terms") return res.writeHead(302, { location: "/login" }).end();
  if (req.url === "/login") return html(res, 200, "<!doctype html><title>دخول</title><form></form>");
  if (req.url === "/privacy.pdf") return res.writeHead(200, { "content-type": "application/pdf" }).end("%PDF-1.7");
  html(res, 404, "<!doctype html><title>404</title>");
}).listen(4411, () => console.log("4410 and 4411 ready"));
~~~

شغّل [[node site.mjs]] في ترمنال، وفي التاني:

~~~bash
node link-check.mjs http://localhost:4410/privacy http://localhost:4411/privacy http://localhost:4411/terms http://localhost:4411/privacy.pdf http://localhost:4411/privcy
~~~

~~~text الناتج
FIX http://localhost:4410/privacy same HTML as a made-up address: open it in a private window and look
ok  http://localhost:4411/privacy 
FIX http://localhost:4411/terms redirects to http://localhost:4411/login
FIX http://localhost:4411/privacy.pdf not a web page: application/pdf
FIX http://localhost:4411/privcy status 404
~~~

السطر الأول هو الفخ. موقع React أو Vue عادي بيرد [[200]] بنفس ملف الـ HTML على **أي** عنوان، حتى [[/bla-bla]]. فـ «رجّع 200» مش دليل إن فيه صفحة. السكريبت بيطلب عنوان مستحيل ويقارن، ولو طلعوا نفس الحاجة بيقولك: بص بعينك. (وممكن الصفحة تبقى موجودة وبيرسمها JavaScript، عشان كده دي «بص» مش «غلط».)

---

## ٤. اللي في التطبيق نفسه

| الطلب | البند | المرجع |
|---|---|---|
| فيه إنشاء حساب؟ لازم **مسح الحساب من جوه التطبيق**. و Google Play عايز كمان **لينك على الويب**، عشان اللي شال التطبيق من موبايله يقدر يمسح حسابه | Apple 5.1.1(v)، و Google Play | ١٥ و ٩ |
| فيه دخول بـ Google أو Facebook؟ لازم معاه بديل بيخبّي الإيميل ومبيتتبّعش (زي Sign in with Apple) | Apple 4.8، وفيها استثناءات | ١٥ |
| بتبيع محتوى رقمي؟ بنظام الشراء بتاع المتجر: In-App Purchase عند Apple، و Google Play Billing عند Google | Apple 3.1.1، و Google Payments policy. والاتنين فيهم استثناءات حسب البلد | ١٥ و ١٠ |
| الـ backend شغال وقت المراجعة، وحساب التجربة بيدخل | Apple 2.1، و Google App content | ١٥ و ٧ |
| targetSdk ٣٦ لأي تطبيق جديد أو تحديث (من ٣١ أغسطس ٢٠٢٦) | Google Play | ١١ |
| متبني بـ Xcode 26 و SDK بتاع iOS 26 (من ٢٨ أبريل ٢٠٢٦) | Apple | ١٩ |
| رقم نسخة أكبر من أي نسخة اترفعت، حتى اللي مانزلتش | درس «versionCode» | ٤ |

---

## ٥. خمس مفاجآت بعد الرفع

1. **الدخول بـ Google شغال عندك وواقف عند الناس.** (مرجع ١٢) مع Play App Signing، Google بتوقّع النسخة اللي بتنزل بمفتاح **تاني** غير مفتاحك. فالـ fingerprint اللي سجّلته في Google Cloud أو Facebook أو [[assetlinks.json]] بتاع مفتاحك انت بس. هات بصمة [[App signing key]] من Play Console وضيفها جنبها.
2. **ضاع مفتاح الرفع؟** (مرجع ١٢، والتفاصيل في درس «keytool») ده مش آخر الدنيا مع Play App Signing: بتطلب [[upload key reset]] وترفع شهادة [[.pem]]. اللي مبيتعوّضش هو مفتاح التوقيع نفسه لو انت اللي شايله.
3. **حفظت ومفيش حاجة اتبعتت.** (مرجع ١٣) التغييرات بتتجمع في [[Publishing overview]]، وانت بتدوس [[Send for review]] من هناك.
4. **[[Managed publishing]]** (مرجع ١٣) بيخلّي الموافَق عليه يستنى زرارك. حلو لميعاد إعلان. بس الزرار بينشر **كل** الجاهز مرة واحدة، فاقرا القايمة الأول. ومش متاح في أول نشر للتطبيق.
5. **غيّرت حاجة صغيرة وهي بتتراجع؟** (مرجع ١٣) الوقت بيتحسب من آخر تغيير، فممكن ترجع آخر الصف.

## لو اترفض

اقرا رقم البند، مش الجملة اللي بعده بس. صلّح **كل** اللي زيه في التطبيق، مش المكان اللي في الصورة بس. ورد في نفس المحادثة بجملتين: إيه اتغير، والمراجع يشوفه فين. وفي التحديثات بعد كده، استعمل نشر تدريجي ([[staged rollout]]): نسبة صغيرة، تبص على الأعطال، وبعدين تكبّر. (النسبة مش متاحة في أول نسخة، مرجع ١٤.)`,
          lines: [
            R`امشي لورا من يوم النشر، وشوف لازم تبدأ إمتى.`,
            R`النصوص والصور قصاد حدود المتجرين.`,
            R`لينك الخصوصية زي ما المراجع هيشوفه.`,
          ],
          sol: R`تاريخ البداية فات؟ عندك حلين صادقين: ميعاد جديد، أو إطلاق على اختبار مغلق للزباين الأوائل يوم الميعاد (وده بيعدّ الـ ١٤ يوم في نفس الوقت).

السكريبتات اتشغّلت بـ Node 24 على ملفات ومواقع مخترعة على الجهاز. كل خطوة جوه Play Console و App Store Connect، والأرقام والمواعيد: من الوثائق الرسمية (٢٤ ديسمبر ٢٠٢٦)، ومتجرّبتش هنا.`,
          practice: [
            { lvl: 'سريع', t: R`**ده يتصلّح إزاي؟** زمايلك بعتولك ٤ رسايل: (أ) «الاسم ٣٥ حرف والمتجر بياخد ٣٠». (ب) «الدخول بـ Google شغال من [[adb install]] وواقف في النسخة اللي نزلت من المتجر». (ج) «Apple رفضت: المراجع معرفش يدخل». (د) «مختبِر خرج من الاختبار يوم ١٢ ورجع تاني يوم، وعندنا ١٢ بالظبط». لكل واحدة: السبب والخطوة الجاية.`, done: R`٤ إجابات، كل واحدة فيها خطوة تتعمل النهارده.`, sol: R`- **(أ)** قصّر الاسم في [[play-name.txt]] وشغّل [[store-text.mjs]]. «وردة: اعرف نبتتك واسقيها» = ٢٤ حرف. الكلام اللي اتشال مكانه الوصف القصير (٨٠).
- **(ب)** البصمة. نسختك موقّعة بمفتاح الرفع، ونسخة المتجر بمفتاح Google. انسخ SHA-1 و SHA-256 من [[App signing key]] في Play Console، وضيفهم في Google Cloud **جنب** القدام مش بدالهم، عشان الاتنين يفضلوا شغالين.
- **(ج)** حساب تجربة. جرّبه انت من موبايل أول مرة يشوف التطبيق: ممكن يكون واقف على كود SMS أو تأكيد إيميل المراجع مش هيوصله. اكتب الخطوات في خانة الملاحظات، وابعت تاني.
- **(د)** عدّاده هو رجع للصفر، فبقى عندك ١١ مكمّلين و واحد ناقصله ١٤ يوم. ضيف ٣ أو ٤ دلوقتي. الغلطة الأصلية إن العدد كان على الحد بالظبط.

الغلط الشائع في (ب): تعمل مفتاح OAuth جديد وتغيّر الكود. الكود سليم.` },
            { lvl: 'تطبيق', t: R`**صلّح الصفحة:** [[make-listing.mjs]] عمل ٥ أغلاط. صلّحهم في السكريبت نفسه (مش في الفحص) لحد [[0 to fix]].`, done: R`[[0 to fix]] و exit code [[0]]، من غير ما تلمس [[store-text.mjs]].`, sol: R`٥ سطور في [[make-listing.mjs]]:

~~~js
  "play-name.txt": "وردة: اعرف نبتتك واسقيها",
  "play-notes.txt": "تذكير بميعاد الري، وتصليح في الكاميرا.",
  "play-icon.png": png(512, 512, true),
  "play-feature.png": png(1024, 500, false),
  "phone/1.png": png(1080, 1920, false),
  "phone/2.png": png(1080, 1920, false),
~~~

~~~text node make-listing.mjs && node store-text.mjs listing
ok  play-name.txt        24/30
ok  play-short.txt       46/80
ok  play-full.txt        60/4000
ok  play-notes.txt       38/500
ok  ios-name.txt         16/30
ok  ios-subtitle.txt     16/30
ok  ios-description.txt  29/4000
ok  ios-keywords.txt     93/100 bytes
ok  play-icon.png        512x512 with alpha (512x512, 32-bit)
ok  play-feature.png     1024x500 no alpha (1024x500, no alpha)
ok  phone/               2 screenshots (2 to 8)

0 to fix
~~~

- الأيقونة **بشفافية** والصورة العريضة **من غير**. عكس بعض، فالناس بتصدّر الاتنين بنفس الإعداد وواحدة بتترفض.
- الفحص بيعدّ ويقيس بس. ميعرفش إن الصورتين مربعين رمادي. الشكل على عينك.` },
            { lvl: 'تحدي', t: R`**الإقرار من الكود:** اكتب [[data-hints.mjs]] بياخد [[package.json]]، ويطلّع المكتبات اللي **غالبًا** بتبعت بيانات بره الجهاز، ومعاها السؤال اللي تجاوبه في Data safety و App Privacy. وأي مكتبة ميعرفهاش يقول عليها «اسأل»، ميسكتش.`, done: R`مكتبة إحصائيات طلعت بسؤالها، ومكتبة مش معروفة طلعت [[ASK]]، ومكتبة شكل بس طلعت [[ok]].`, sol: R`~~~js data-hints.mjs
// node data-hints.mjs <package.json>     which libraries should make you stop at the data questions?
import fs from "node:fs";
const ASKS = [                                     // [name pattern, the question]
  [/analytics|mixpanel|amplitude|posthog|segment/, "usage data and a device id: which events, and linked to the account?"],
  [/sentry|crashlytics|bugsnag/, "crash logs: do they carry an email or a user id?"],
  [/admob|google-mobile-ads|facebook|fbsdk|appsflyer|adjust/, "advertising id: tracking across apps?"],
  [/location|geolocation|maps/, "location: exact or approximate, and does it leave the phone?"],
  [/messaging|onesignal|push|notifications/, "push token: which server keeps it?"],
  [/contacts|camera|image-picker/, "photos or contacts: uploaded, or used on the phone only?"],
];
const QUIET = /^(react|react-dom|react-native|react-native-svg|typescript|zod|date-fns)$/;     // drawing and types only: no network of their own

const names = Object.keys(JSON.parse(fs.readFileSync(process.argv[2], "utf8")).dependencies ?? {});
let open = 0;
for (const name of names) {
  const questions = ASKS.filter(([pattern]) => pattern.test(name)).map(([, q]) => q);
  if (questions.length) { open++; console.log("DATA", name, "->", questions.join(" | ")); }
  else if (QUIET.test(name)) console.log("ok  ", name);
  else { open++; console.log("ASK ", name, "-> not in our list: read its data page"); }
}
console.log($__bt\n$__{open} of $__{names.length} need an answer from you. This list is short and names only: it is a reminder, not the answer.$__bt);
~~~

~~~json app/package.json
{
  "name": "warda",
  "dependencies": {
    "react": "19.2.0",
    "@sentry/react-native": "7.1.0",
    "@react-native-firebase/analytics": "23.1.0",
    "react-native-svg": "15.12.0",
    "expo-location": "19.0.0",
    "warda-barcode": "1.0.3"
  },
  "devDependencies": { "typescript": "5.9.0" }
}
~~~

~~~text node data-hints.mjs app/package.json
ok   react
DATA @sentry/react-native -> crash logs: do they carry an email or a user id?
DATA @react-native-firebase/analytics -> usage data and a device id: which events, and linked to the account?
ok   react-native-svg
DATA expo-location -> location: exact or approximate, and does it leave the phone?
ASK  warda-barcode -> not in our list: read its data page

4 of 6 need an answer from you. This list is short and names only: it is a reminder, not the answer.
~~~

- **٣ حالات مش ٢.** لو المكتبة اللي منعرفهاش طلعت [[ok]]، السكريبت بيطمّنك على حاجة مبصّش عليها. دي أخطر غلطة في أي أداة فحص.
- **القايمة بتاعتي ناقصة، وده مكتوب في الناتج.** الإجابة النهائية من صفحة «data disclosure» بتاعة كل مكتبة، ومنك: انت المسؤول عن الإقرار قدام المتجر حتى لو البيانات بتروح لحد غيرك.
- [[devDependencies]] مش محسوبة: دي مبتوصلش لجهاز المستخدم.` },
          ],
          ref: [
            { t: "١. Google Play: testing requirements for new personal accounts", url: "https://support.google.com/googleplay/android-developer/answer/14151465?hl=en" },
            { t: "٢. Google Play: publish your app (review times)", url: "https://support.google.com/googleplay/android-developer/answer/9859751?hl=en" },
            { t: "٣. Google Play: trader status declaration", url: "https://support.google.com/googleplay/android-developer/answer/17594752?hl=en" },
            { t: "٤. Google Play: set up your app (listing text limits)", url: "https://support.google.com/googleplay/android-developer/answer/9859152?hl=en" },
            { t: "٥. Google Play: preview assets", url: "https://support.google.com/googleplay/android-developer/answer/9866151?hl=en" },
            { t: "٦. Google Play: release notes", url: "https://support.google.com/googleplay/android-developer/answer/9859348?hl=en" },
            { t: "٧. Google Play: prepare your app for review (App content)", url: "https://support.google.com/googleplay/android-developer/answer/9859455?hl=en" },
            { t: "٨. Google Play: Data safety form", url: "https://support.google.com/googleplay/android-developer/answer/10787469?hl=en" },
            { t: "٩. Google Play: account deletion requirements", url: "https://support.google.com/googleplay/android-developer/answer/13327111?hl=en" },
            { t: "١٠. Google Play: Payments policy", url: "https://support.google.com/googleplay/android-developer/answer/9858738?hl=en" },
            { t: "١١. Google Play: target API level", url: "https://support.google.com/googleplay/android-developer/answer/11926878?hl=en" },
            { t: "١٢. Google Play: Play App Signing", url: "https://support.google.com/googleplay/android-developer/answer/9842756?hl=en" },
            { t: "١٣. Google Play: managed publishing", url: "https://support.google.com/googleplay/android-developer/answer/9859654?hl=en" },
            { t: "١٤. Google Play: staged rollouts", url: "https://support.google.com/googleplay/android-developer/answer/6346149?hl=en" },
            { t: "١٥. Apple: App Review Guidelines", url: "https://developer.apple.com/app-store/review/guidelines/" },
            { t: "١٦. Apple: app information (name, subtitle)", url: "https://developer.apple.com/help/app-store-connect/reference/app-information/app-information" },
            { t: "١٧. Apple: platform version information (description, keywords)", url: "https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information" },
            { t: "١٨. Apple: screenshot specifications", url: "https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications" },
            { t: "١٩. Apple: upcoming requirements (dates, trader status)", url: "https://developer.apple.com/news/upcoming-requirements/" },
            { t: "٢٠. Apple: submit an app", url: "https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-app" },
          ],
          ci: [
            { os: ["ubuntu", "macos", "windows"], sh: "node", run: R`const DAY = 86_400_000, iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const back = (wanted, steps) => {
  const launch = Date.parse(wanted + "T00:00:00Z");
  if (Number.isNaN(launch) || iso(launch) !== wanted) return "refused: " + wanted;
  const days = steps.reduce((a, b) => a + b, 0);
  return iso(launch - days * DAY) + " " + days + " days";
};
console.log(back("2027-03-15", [7, 7, 7, 14, 5]));
console.log(back("2027-02-31", [7]));
const word = "نباتات";
console.log($__btarabic word: $__{word.length} letters, $__{Buffer.byteLength(word)} bytes$__bt);`, expect: ["2027-02-03", "40 days", "refused: 2027-02-31", "arabic word: 6 letters, 12 bytes"] },
          ],
        },
        {
          cmd: "android.yml",
          title: "APK موقّع مع كل push",
          desc: "workflow بيعمل كل اللي فات لوحده: يبني الويب، يعمل sync، يرجّع الـ keystore من secret، يحط versionCode من رقم الـ run، ويبني APK موقّع ويرفعه كـ artifact. ولو محتاج تنشره على سيرفرك، شوف «نشر ملفات بـ scp» في تاب GitHub Actions.",
          example: R`name: Android
on:
  workflow_dispatch:
  push:
    branches: [main]
    paths: ['android/**', 'src/**', 'capacitor.config.*']
jobs:
  apk:
    runs-on: ubuntu-latest
    env:
      RELEASE_STORE_PASSWORD: $__{{ secrets.ANDROID_KEYSTORE_PASSWORD }}
      RELEASE_KEY_ALIAS: myapp
      RELEASE_KEY_PASSWORD: $__{{ secrets.ANDROID_KEYSTORE_PASSWORD }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 24, cache: npm }
      - uses: actions/setup-java@v5
        with: { distribution: temurin, java-version: 21 }
      - run: npm ci && npm run build && npx cap sync android
      - env: { KEYSTORE_BASE64: "$__{{ secrets.ANDROID_KEYSTORE_BASE64 }}" }
        run: |
          [ -n "$KEYSTORE_BASE64" ] || { echo "::error::ANDROID_KEYSTORE_BASE64 is missing"; exit 1; }
          echo "$KEYSTORE_BASE64" | base64 -d > "$RUNNER_TEMP/release.p12"
          echo "RELEASE_KEYSTORE_FILE=$RUNNER_TEMP/release.p12" >> "$GITHUB_ENV"
      - run: sed -i "s/versionCode [0-9]*/versionCode $GITHUB_RUN_NUMBER/" android/app/build.gradle
      - run: cd android && chmod +x gradlew && ./gradlew assembleRelease --no-daemon
      - uses: actions/upload-artifact@v7
        with:
          name: apk
          path: android/app/build/outputs/apk/release/app-release.apk
          if-no-files-found: error`,
          try: "حط الـ keystore بتاع التجربة في secret (base64) والباسورد في secret تاني، واعمل push، ونزّل الـ APK من صفحة الـ run وسطّبه.",
          flag: "script",
          deep: {
            why: "البناء على جهازك معناه: الـ keystore لازم يبقى عندك، والنسخة بتعتمد على اللي متسطّب على جهازك، ولازم تفتكر الخطوات. في CI كل push يطلّع APK بنفس الطريقة بالظبط.",
            how: R`[[paths]] بيشغّله بس لو اتغير حاجة في الأندرويد أو الويب أو إعدادات Capacitor، و [[workflow_dispatch]] عشان تشغّله بإيدك.

[[setup-java]] بيسطّب JDK (temurin توزيعة مجانية). و Android SDK موجود جاهز على ubuntu-latest.

الـ keystore: الـ secret فيه الملف كنص base64، والـ step بترجّعه ملف في [[$RUNNER_TEMP]] (بيتمسح مع نهاية الـ job) وتحط مساره في [[$GITHUB_ENV]]. و build.gradle بيقرا [[RELEASE_KEYSTORE_FILE]] و [[RELEASE_STORE_PASSWORD]] و [[RELEASE_KEY_ALIAS]] و [[RELEASE_KEY_PASSWORD]] من البيئة (درس keytool)؛ لو واحد منهم ناقص الـ build بيفشل. ولو الـ secret فاضي الـ job يفشل برسالة واضحة، مش يكمّل.

[[sed]] بيحط رقم الـ run كـ versionCode، فكل build رقمه أكبر من اللي قبله.

[[if-no-files-found: error]] لو الـ APK مطلعش في المسار ده، افشل بدل ما ترفع artifact فاضي وتفتكر كله تمام.

بعد كده تقدر تزوّد: رفع الـ APK على سيرفرك بـ scp مع latest.json في الآخر، أو GitHub Release.`,
            when: "أول ما التطبيق يبقى له مستخدمين بيستنوا تحديثات.",
            mistakes: R`في مشروع حقيقي الـ workflow كان لو الـ keystore secret فاضي بيبني debug بهدوء، فطلع APK أخضر بس مش بيتسطّب كتحديث. وكان بيختار الـ APK بـ [[find ... | head -1]] فممكن ياخد debug بدل release: حدد المسار بالظبط زي هنا. و paths كان فيها [[src/**]] والتطبيق كمان بيتحدّث OTA (zip للويب من غير APK جديد)، فأي تعديل CSS بيبني APK كامل. لو عندك OTA، شيل src من paths واعمل workflow خفيف للـ zip.`
          },
          teach: R`## الفكرة

ملف **workflow** لـ GitHub Actions: مع كل push، سيرفر عند GitHub بيعمل كل اللي اتعلمناه في الدروس اللي فاتت بالترتيب (يبني الويب، يعمل sync، يرجّع الـ keystore، يزوّد versionCode، يبني APK موقّع) ويرفع الـ APK تنزّله من صفحة التشغيل.

الملف بيتحط في [[.github/workflows/android.yml]]. فحصته بـ [[actionlint]] (أداة بتراجع ملفات الـ workflows، شغّلتها من Docker) وطلع من غير ولا ملاحظة، وجربت خطوة الـ keystore و sed بإيدي في bash على أوبونتو. لكن الـ workflow كامل محتاج repo على GitHub، فمتشغّلش هناك.

---

## ١. الاسم ووقت التشغيل (السطور ١ إلى ٦)

~~~text
name: Android
on:
  workflow_dispatch:
  push:
    branches: [main]
    paths: ['android/**', 'src/**', 'capacitor.config.*']
~~~

الملف مكتوب **YAML**: كل سطر [[مفتاح: قيمة]]، والمسافات في أول السطر بتقول مين جوه مين (لازم مسافات مش Tab).

| السطر | معناه |
|---|---|
| [[name: Android]] | الاسم اللي هيظهر في تاب Actions |
| [[on:]] | إمتى يشتغل |
| [[workflow_dispatch:]] | زرار «Run workflow» تشغّله بإيدك |
| [[push:]] | مع كل push... |
| [[branches]] | ...على فرع main بس. والأقواس المربعة في YAML قايمة |
| [[paths]] | ...ولو اتغير ملف في المسارات دي. و [[**]] يعني أي حاجة جوه الفولدر مهما كانت عميقة، و [[capacitor.config.*]] يمسك [[.json]] و [[.ts]] |

فتعديل في [[README.md]] مثلًا مش هيبني APK.

## ٢. الـ job والبيئة (السطور ٧ إلى ١٣)

~~~text
jobs:
  apk:
    runs-on: ubuntu-latest
    env:
      RELEASE_STORE_PASSWORD: $__{{ secrets.ANDROID_KEYSTORE_PASSWORD }}
      RELEASE_KEY_ALIAS: myapp
      RELEASE_KEY_PASSWORD: $__{{ secrets.ANDROID_KEYSTORE_PASSWORD }}
~~~

- [[jobs:]] المهام، و [[apk]] اسم المهمة بتاعتنا (اسم بتختاره).
- [[runs-on: ubuntu-latest]] شغّلها على ماكينة أوبونتو جديدة، وعليها Android SDK جاهز.
- [[env:]] متغيرات بيئة لكل خطوات المهمة. ودي نفس الأسامي اللي [[build.gradle]] بيقراها (درس [[keytool]]).
- [[$__{{ secrets.X }}]] بيجيب **secret**: قيمة سرية بتحطها في إعدادات الـ repo (Settings ثم Secrets and variables ثم Actions)، و GitHub بيخبّيها في اللوج بـ [[***]].
- الباسوردين نفس الـ secret، لأن في PKCS12 باسورد المفتاح هو باسورد الملف.

## ٣. الخطوات: تجهيز الماكينة (السطور ١٤ إلى ٢٠)

~~~text
steps:
  - uses: actions/checkout@v7
  - uses: actions/setup-node@v7
    with: { node-version: 24, cache: npm }
  - uses: actions/setup-java@v5
    with: { distribution: temurin, java-version: 21 }
  - run: npm ci && npm run build && npx cap sync android
~~~

كل [[-]] خطوة. و [[uses:]] بيستخدم **action** جاهز، و [[@v7]] نسخته الكبيرة. و [[run:]] بيشغّل أوامر ترمنال.

| الخطوة | بتعمل |
|---|---|
| [[actions/checkout]] | تنزّل الكود بتاعك على الماكينة |
| [[actions/setup-node]] | Node 24، و [[cache: npm]] بيحفظ تنزيلات npm للمرة الجاية |
| [[actions/setup-java]] | JDK 21 (Capacitor 8 عايزه). و [[temurin]] توزيعة Java مجانية |
| [[npm ci && npm run build && npx cap sync android]] | درس [[npx cap sync android]] |

و [[with: { ... }]] إعدادات الـ action، مكتوبة على سطر واحد بأقواس بدل سطور.

## ٤. الـ keystore من secret (السطور ٢١ إلى ٢٥)

~~~text
- env: { KEYSTORE_BASE64: "$__{{ secrets.ANDROID_KEYSTORE_BASE64 }}" }
  run: |
    [ -n "$KEYSTORE_BASE64" ] || { echo "::error::ANDROID_KEYSTORE_BASE64 is missing"; exit 1; }
    echo "$KEYSTORE_BASE64" | base64 -d > "$RUNNER_TEMP/release.p12"
    echo "RELEASE_KEYSTORE_FILE=$RUNNER_TEMP/release.p12" >> "$GITHUB_ENV"
~~~

الـ secret نص بس، والـ keystore ملف bytes. فبنحوّله نص بـ **base64** (طريقة بتكتب أي bytes بحروف وأرقام) على جهازك:

~~~bash
base64 -w0 release.p12
~~~

[[-w0]] يعني سطر واحد من غير كسر. جربته على keystore تجربة: طلع نص طوله ٣٥٧٢ حرف بيبدأ بـ [[MIIKcgIBAzCCChwGCSqG]]، والنص ده هو اللي بيتحط في الـ secret.

و [[run: |]] الـ [[|]] في YAML معناها «اللي جاي كذا سطر زي ما هم». والأوامر:

1. [[[ -n "$KEYSTORE_BASE64" ]]]: النص مش فاضي؟ لو فاضي اطبع [[::error::...]] (صيغة بيفهمها GitHub ويعرضها خطأ أحمر) واخرج بـ 1.
2. [[base64 -d]] بيرجّع النص bytes (d من decode)، و [[>]] بيكتبهم في ملف جوه [[$RUNNER_TEMP]]: فولدر مؤقت بيتمسح مع نهاية المهمة.
3. [[>> "$GITHUB_ENV"]]: أي سطر [[اسم=قيمة]] بيتكتب في الملف ده بيبقى متغير بيئة **للخطوات اللي بعدها**. فـ Gradle هيلاقي [[RELEASE_KEYSTORE_FILE]].

جربت الأوامر دي بإيدي في bash (حاطط [[RUNNER_TEMP]] و [[GITHUB_ENV]] بنفسي). من غير secret:

~~~text الناتج
::error::ANDROID_KEYSTORE_BASE64 is missing
exit=1
~~~

ومعاه:

~~~text الناتج
exit=0
RELEASE_KEYSTORE_FILE=/tmp/rt/release.p12
same
~~~

[[same]] من [[cmp]] (أداة بتقارن ملفين byte byte): الملف اللي رجع مطابق للأصلي بالظبط.

## ٥. versionCode والبناء (السطور ٢٦ و ٢٧)

~~~text
- run: sed -i "s/versionCode [0-9]*/versionCode $GITHUB_RUN_NUMBER/" android/app/build.gradle
- run: cd android && chmod +x gradlew && ./gradlew assembleRelease --no-daemon
~~~

الأول درس [[versionCode]]: رقم الـ run بقى رقم النسخة (جربته بـ 137 وطلع [[versionCode 137]]). والتاني درس [[./gradlew assembleDebug]]، بس نسخة الإصدار، و [[--no-daemon]] عشان Gradle ميسيبش برنامج شغال في الخلفية على ماكينة هتتمسح أصلًا.

## ٦. ارفع الـ APK (السطور ٢٨ إلى ٣٢)

~~~text
- uses: actions/upload-artifact@v7
  with:
    name: apk
    path: android/app/build/outputs/apk/release/app-release.apk
    if-no-files-found: error
~~~

**artifact** ملف بيترفع مع التشغيل، وتنزّله من صفحة الـ run تحت اسم [[apk]]. و [[path]] المسار بالظبط (مش [[find ... | head -1]] اللي ممكن يمسك APK غلط). و [[if-no-files-found: error]] يفشّل التشغيل لو الـ APK مش موجود، بدل ما يعدّي أخضر وهو فاضي.

---

## قبل أول تشغيل

| الـ secret | فيه إيه |
|---|---|
| [[ANDROID_KEYSTORE_BASE64]] | ناتج [[base64 -w0 release.p12]] |
| [[ANDROID_KEYSTORE_PASSWORD]] | باسورد الـ keystore |

و [[build.gradle]] لازم يقرا [[RELEASE_KEYSTORE_FILE]] والباسوردات من البيئة (درس [[keytool]]).

## الخلاصة

| الجزء | بيعمل |
|---|---|
| [[on:]] | push على main في الملفات المهمة، أو بإيدك |
| [[env:]] | الباسوردات من secrets |
| setup-node و setup-java | Node 24 و JDK 21 |
| [[npm ci ... cap sync]] | آخر نسخة من الويب جوه المشروع |
| خطوة الـ keystore | base64 من secret لملف في [[$RUNNER_TEMP]] |
| [[sed]] | versionCode = رقم الـ run |
| [[assembleRelease]] | APK موقّع |
| [[upload-artifact]] | الـ APK في صفحة الـ run |`,
          lines: [
            "الاسم.",
            "الأحداث.",
            "زرار تشغيل يدوي.",
            "push...",
            "...على main...",
            "...لو اتغير الأندرويد أو الويب أو إعدادات Capacitor.",
            "المهام.",
            "بناء الـ APK.",
            "ماكينة أوبونتو (فيها Android SDK جاهز).",
            "متغيرات للـ job كله.",
            "باسورد الـ keystore (Gradle بيقراه).",
            "اسم المفتاح جوه الـ keystore (الـ alias).",
            "باسورد المفتاح: في PKCS12 هو نفس باسورد الـ keystore.",
            "الخطوات.",
            "الكود.",
            "Node.",
            "بكاش npm.",
            "JDK.",
            "نسخة 21.",
            "سطّب، وابني الويب، وانقله للمشروع.",
            "الـ keystore من secret كـ base64...",
            "...أوامر:",
            "لو الـ secret فاضي افشل برسالة واضحة.",
            "رجّعه ملف في الفولدر المؤقت.",
            "وحط مساره للـ steps الجاية.",
            "versionCode = رقم الـ run.",
            "ابني نسخة الإصدار الموقّعة.",
            "ارفع الـ APK لصفحة الـ run.",
            "إعداداته.",
            "اسم الـ artifact.",
            "مسار الـ APK بالظبط.",
            "لو مش موجود افشل."
          ],
          sol: R`الـ workflow ده بيبني APK موقّع على GitHub. الفكرة الأساسية إنك مش بترفع الـ keystore على Git، بترفعه كـ secret: تعمله base64 ([[base64 -w0 release.p12]]) وتحطه في secret اسمه [[ANDROID_KEYSTORE_BASE64]]، والباسورد في secret تاني، والـ workflow بيفكّه في [[$RUNNER_TEMP]] وقت البناء بس.

بعد الـ push (أو Run workflow يدوي) هتلاقي الـ run في تاب Actions، وفي آخره artifact اسمه [[apk]] فيه [[app-release.apk]]، نزّله وسطّبه. [[if-no-files-found: error]] بيفشّل الـ run لو البناء ماطلّعش APK بدل ما يعدّي بصمت. و [[versionCode $GITHUB_RUN_NUMBER]] بيضمن رقم متزايد مع كل build.

الغلط الأشهر: نسيان أي secret. الخطوة بتتشيّك [[[ -n "$KEYSTORE_BASE64" ]]] وتطلّع [[::error::ANDROID_KEYSTORE_BASE64 is missing]] بدل ما البناء يفشل برسالة غامضة. راجع الـ actions بأرقام نسخها في «تاب GitHub Actions». (ما شغّلتش الـ workflow لأنه محتاج repo على GitHub وrunner بـ Android SDK.)`
        }
      ]
    }
]);
