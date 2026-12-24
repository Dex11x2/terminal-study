// تكملة تاب next: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/next/01.js (شرح حقول الدرس في أوله)
MORE("next", [
    {
      t: "الأداء",
      l: 3,
      n: "صور وخطوط من غير ما الصفحة تتنطط، و JavaScript أقل في المتصفح",
      items: [
        {
          cmd: "next/image",
          title: "صور سريعة ومقاسها صح بـ next/image",
          desc: R`[[<Image>]] من [[next/image]] بيحوّل الصورة لـ WebP أو AVIF بالمقاس اللي الشاشة محتاجاه، ويكتب [[srcset]]، ويعمل lazy loading، ويحجز مكانها عشان الصفحة متتنططش. محتاج [[width]] و [[height]] (أو [[fill]] جوه حاوية ليها مقاس)، و [[sizes]] بيقوله الصورة هتاخد قد إيه من الشاشة.

الصور من دومين تاني لازم تسمح بيها في [[images.remotePatterns]]. وفي Next 16 [[priority]] بقت deprecated: لصورة الـ LCP استخدم [[fetchPriority="high"]] (أو [[preload]]). وتفاصيل الصور في HTML نفسه في تاب «HTML و CSS».`,
          example: R`// next.config.ts
const nextConfig: NextConfig = {
  images: { remotePatterns: [new URL("https://cdn.example.com/products/**")], formats: ["image/avif", "image/webp"] },
};
// app/page.tsx
import Image from "next/image";
import hero from "@/assets/hero.jpg";
<Image src={hero} alt="كتب على رف" placeholder="blur" fetchPriority="high" loading="eager" sizes="100vw" className="h-auto w-full" />
<Image src={p.imageUrl} alt={p.name} width={400} height={400} sizes="(max-width: 768px) 50vw, 25vw" />
<div className="relative aspect-video">
  <Image src={cover} alt="" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
</div>`,
          try: R`حط صورة منتج بـ [[<img>]] عادي وجنبها [[<Image>]] بنفس المصدر، وافتح Network: قارن الحجم والصيغة. وبعدين شيل [[sizes]] من صورة المنتج وشوف أنهي مقاس اتحمّل على موبايل (من DevTools device mode). وشغّل Lighthouse وشوف الـ LCP قبل وبعد [[fetchPriority]].`,
          flag: "script",
          deep: {
            why: "الصور غالبًا أتقل حاجة في الصفحة، وأكبر سبب إن LCP وحش و CLS عالي. صورة 4000 بكسل بـ ٣ ميجا بتتعرض 300 بكسل على موبايل معناها ثواني ضايعة. next/image بيعمل الشغل ده (مقاسات وصيغ وأبعاد) من غير ما تجهّز كل صورة بإيدك.",
            how: R`[[<Image>]] بيطلّع [[<img>]] عادي فيه [[srcset]] بمقاسات من [[deviceSizes]] و [[imageSizes]]، وكل واحد URL لـ [[/_next/image?url=...&w=640&q=75]]. أول ما مقاس يتطلب، سيرفر Next بيحوّل الصورة (بمكتبة sharp) ويكاشها على الديسك.

[[sizes]] هو اللي بيخلي المتصفح يختار صح. من غيره مع [[fill]] أو صورة responsive، المتصفح بيفترض 100vw وينزّل أكبر مقاس. و [[width]] و [[height]] للنسبة والحجز مش للمقاس المعروض: الـ CSS هو اللي بيحدد العرض الفعلي.

Next 16 غيّر defaults: [[qualities]] بقت [[[75]]] بس (أي quality تانية بتتقرب ليها إلا لو ضفتها)، و [[minimumCacheTTL]] بقى ٤ ساعات، و 16 اتشالت من [[imageSizes]]، والصور المحلية اللي فيها query string محتاجة [[localPatterns]].

على VPS الـ optimization بياخد CPU ورام. لو الموقع فيه صور كتير، CDN للصور (Cloudinary أو Cloudflare Images) بـ [[loader]] مخصص، أو [[unoptimized]] للصور اللي متظبطة أصلًا. وفي [[output: "export"]] الـ optimization مش موجود.`,
            when: R`أي صورة محتوى: منتجات، وأغلفة، وصور بروفايل. الأيقونات SVG الصغيرة مش محتاجاه. وصورة الـ LCP اللي فوق الشاشة بس هي اللي تاخد [[fetchPriority]].`,
            mistakes: R`[[fetchPriority="high"]] أو [[preload]] على كل الصور فمبقاش فيه أولوية. و [[fill]] جوه div من غير [[relative]] أو ارتفاع فالصورة تختفي. ومن غير [[sizes]] فالموبايل ينزّل صورة الديسكتوب. و [[remotePatterns: [{ hostname: "**" }]]] عشان «الصور مش ظاهرة»: كده أي حد يستخدم سيرفرك يحوّل صور من أي مكان.`
          },
          teach: R`## الفكرة: انت بتكتب [[<Image>]]، و Next بيكتب [[<img>]] أذكى

المثال إعداد في [[next.config.ts]] و ٣ صور: صورة hero محلية، وصورة منتج من سيرفر تاني، وصورة غلاف بتملا حاوية. اتشغّل في Next 16.4 بـ [[next build]] و [[next start]]. والـ CDN عملناه سيرفر صغير على [[localhost:5837]] بدل [[cdn.example.com]] (وده احتاج [[dangerouslyAllowLocalIP: true]] في [[images]]، لأن Next 16 بيرفض يجيب صور من عناوين محلية افتراضيًا). والمتصفح Chrome headless (playwright-core).

---

## ١. الإعدادات: [[images]] في [[next.config.ts]]

~~~text next.config.ts
images: { remotePatterns: [new URL("https://cdn.example.com/products/**")], formats: ["image/avif", "image/webp"] },
~~~

### [[remotePatterns]]

Next هو اللي بيحمّل الصورة من الدومين التاني ويصغّرها، فلازم تقوله «مسموح تجيب من فين». [[new URL("...")]] بيعمل object من الـ URL، و [[**]] في الآخر معناها «أي حاجة تحت [[/products/]]، بأي عمق».

جربنا نطلب صورة من دومين مش في القايمة:

~~~text الناتج
/_next/image?url=https://evil.example.org/x.jpg&w=384&q=75
"url" parameter is not allowed
~~~

### [[formats]]

الصيغ اللي يجرّبها بالترتيب. AVIF أصغر من WebP بس أبطأ في التحويل. المتصفح بيبعت في header [[Accept]] الصيغ اللي بيفهمها، و Next بيختار أول واحدة مشتركة. نفس الصورة بـ [[curl]] و [[Accept]] مختلف:

~~~text الناتج
Accept: image/avif,image/webp,*/*   →  Content-Type: image/avif
Accept: image/webp,*/*              →  Content-Type: image/webp
Accept: */*                         →  Content-Type: image/jpeg
~~~

ومن غير [[formats]] الافتراضي WebP بس.

---

## ٢. صورة الـ hero

~~~text app/page.tsx
import hero from "@/assets/hero.jpg";
<Image src={hero} alt="كتب على رف" placeholder="blur" fetchPriority="high" loading="eager" sizes="100vw" className="h-auto w-full" />
~~~

| الـ prop | بيعمل إيه |
|---|---|
| [[import hero from ...]] | صورة محلية بـ import: Next بيقرا مقاسها وقت الـ build (طلع [[width="4000" height="2667"]] لوحده) |
| [[alt]] | وصف الصورة لقارئ الشاشة وجوجل. إجباري |
| [[placeholder="blur"]] | صورة صغيرة جدًا مموهة بتظهر لحد ما الحقيقية تحمّل. Next عملها لوحده وحطها في [[style]] كـ [[background-image]] |
| [[fetchPriority="high"]] | «الصورة دي أهم من الباقي»، للصورة الكبيرة اللي فوق (LCP) |
| [[loading="eager"]] | حمّلها على طول، مش lazy |
| [[sizes="100vw"]] | الصورة بعرض الشاشة كلها. [[vw]] = viewport width، و ١٠٠vw = ١٠٠٪ من عرض الشاشة |
| [[className="h-auto w-full"]] | Tailwind: العرض ١٠٠٪ والطول بالنسبة |

### الـ HTML اللي طلع (مختصر)

~~~text الناتج
<img fetchPriority="high" loading="eager" width="4000" height="2667" sizes="100vw"
  srcSet="/_next/image?url=...hero.jpg&w=640&q=75 640w, ...&w=750 750w, ... , ...&w=3840 3840w"
  src="/_next/image?url=...hero.jpg&w=3840&q=75"/>
<link rel="preload" as="image" imageSrcSet="..." imageSizes="100vw" fetchPriority="high"/>
~~~

- [[srcSet]]: قايمة نسخ، كل واحدة URL وجنبها عرضها ([[640w]] يعني ٦٤٠ بكسل). المتصفح بيختار واحدة حسب [[sizes]] وكثافة الشاشة.
- [[/_next/image?url=...&w=640&q=75]]: سيرفر Next نفسه بيصغّر الصورة. [[w]] العرض، و [[q]] الجودة (quality).
- [[<link rel="preload">]]: Next ضافه في الـ head عشان [[fetchPriority="high"]]، فالمتصفح يبدأ ينزّلها قبل ما يوصل للـ [[<img>]].

### الأرقام دي جاية منين؟

~~~text الـ defaults في Next 16.4
deviceSizes: 640, 750, 828, 1080, 1200, 1920, 2048, 3840
imageSizes:  32, 48, 64, 96, 128, 256, 384
qualities:   75
minimumCacheTTL: 14400
~~~

- العروض المسموحة بس هي اللي في القايمتين. طلبنا [[w=500]]: [["w" parameter (width) of 500 is not allowed]].
- الجودة [[75]] بس. طلبنا [[q=50]]: [["q" parameter (quality) of 50 is not allowed]]. لو عايز غيرها ضيفها في [[qualities]].
- [[14400]] ثانية = ٤ ساعات، وظهرت في الرد: [[Cache-Control: public, max-age=14400, must-revalidate]].

---

## ٣. صورة المنتج من الـ CDN

~~~text app/page.tsx
<Image src={p.imageUrl} alt={p.name} width={400} height={400} sizes="(max-width: 768px) 50vw, 25vw" />
~~~

- صورة من URL، فـ Next ميعرفش مقاسها: [[width]] و [[height]] لازم. دول للنسبة وحجز المكان (عشان الصفحة متتنططش)، مش للحجم المعروض.
- [[sizes]] بتتقري زي if: «لو الشاشة لحد ٧٦٨ بكسل ([[max-width: 768px]])، الصورة نص العرض ([[50vw]])، غير كده ربعه ([[25vw]])».
- ومن غير [[loading]]: الافتراضي [[loading="lazy"]]، يعني متتحمّلش غير لما تقرّب من الشاشة.

---

## ٤. صورة الغلاف بـ [[fill]]

~~~text app/page.tsx
<div className="relative aspect-video">
  <Image src={cover} alt="" fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" />
</div>
~~~

- [[fill]]: من غير [[width]] و [[height]]، الصورة بتملا الأب. Next حط عليها [[style="position:absolute;height:100%;width:100%;left:0;top:0;..."]].
- عشان كده الأب لازم [[relative]] (عشان الـ absolute يتقاس منه) وليه ارتفاع. [[aspect-video]] بيدّيه نسبة ١٦:٩.
- [[object-cover]]: الصورة تقص الزيادة بدل ما تتمط.
- [[alt=""]]: فاضي عمدًا، معناه «ديكور، قارئ الشاشة يتجاهلها».

---

## ٥. المتصفح اختار إيه فعلًا

فتحنا الصفحة بمقاسين: موبايل عرضه ٣٩٠ وكثافته ٣ (DPR 3، يعني كل بكسل CSS = ٣ بكسل حقيقي)، وديسكتوب ١٤٤٠ و DPR 1. وضفنا صورتين للمقارنة بـ [[width={1200}]]: واحدة من غير [[sizes]] وواحدة بيها.

| الصورة | موبايل ٣٩٠ × ٣ | ديسكتوب ١٤٤٠ |
|---|---|---|
| hero ([[100vw]]) | [[w=1200]] | [[w=1920]] |
| المنتج ([[50vw, 25vw]]) | [[w=640]] | [[w=384]] |
| الغلاف ([[100vw, 800px]]) | [[w=1200]] | [[w=828]] |
| [[width={1200}]] من غير [[sizes]] | [[w=3840]] | [[w=1200]] |
| [[width={1200}]] و [[sizes]] | [[w=640]] | [[w=384]] |

اقرا الحسبة على الموبايل: المنتج ٥٠vw = ١٩٥ بكسل، × ٣ = ٥٨٥، فالمتصفح خد أقرب نسخة أكبر: ٦٤٠. ومن غير [[sizes]]، Next كتب [[srcSet]] فيه نسختين بس: [[w=1200 1x, w=3840 2x]]، والموبايل كثافته عالية فخد [[2x]]: صورة ٣٨٤٠ بكسل لمكان عرضه ٣٩٠.

### والحجم؟

صورة المنتج الأصلية (JPEG ٢٠٠٠×٢٠٠٠) نزلت بـ [[<img>]] عادي **405,610 byte**، ونسخة [[w=640]] نزلت AVIF أقل من كيلو. الصورة دي متولدة للتجربة (لون واحد وتشويش خفيف) فبتتضغط أكتر من صورة حقيقية، بس الفكرة واحدة: مقاس صح وصيغة حديثة.

---

## ٦. [[priority]] بقت قديمة

في تعريفات Next 16.4 نفسها:

~~~text next/dist/shared/lib/get-img-props.d.ts
preload?: boolean;
/**
 * @deprecated Use $__btpreload$__bt prop instead.
 */
priority?: boolean;
~~~

فصورة الـ LCP: [[fetchPriority="high"]] (زي المثال) أو [[preload]].

---

## الخلاصة

| عايز | اكتب |
|---|---|
| صورة محلية | [[import]] وابعتها لـ [[src]]، المقاس بيتعرف لوحده |
| صورة من دومين تاني | [[width]] و [[height]]، والدومين في [[remotePatterns]] |
| صورة تملا حاوية | [[fill]]، والأب [[relative]] وليه ارتفاع |
| المتصفح ينزّل المقاس الصح | [[sizes]] (وإلا الموبايل ياخد ٣٨٤٠) |
| صورة الـ LCP | [[fetchPriority="high"]] و [[loading="eager"]]، لصورة واحدة بس |`,
          lines: [
            "إعدادات Next.",
            "اسمح بالصور من الـ CDN ده والمسار ده بس، واطلب AVIF الأول (أصغر) وبعده WebP.",
            "قفلة.",
            "الكومبوننت.",
            R`صورة محلية بـ import: Next عارف مقاسها لوحده ويعمل منها blur صغير.`,
            R`صورة الـ hero (الـ LCP): [[fetchPriority="high"]] و [[eager]] عشان تحمّل على طول، و [[sizes="100vw"]] لأنها بعرض الشاشة.`,
            R`صورة منتج من الـ CDN: المقاس لازم يتكتب، و [[sizes]] بيقول «نص الشاشة على الموبايل، وربعها على الكبير»، فالموبايل مياخدش صورة الديسكتوب.`,
            R`حاوية ليها نسبة ثابتة و [[relative]].`,
            R`[[fill]]: الصورة تملا الحاوية، و [[object-cover]] تقص بدل ما تمط. و [[alt=""]] لأنها ديكور.`,
            "قفلة."
          ],
          sol: R`في Network: الـ [[<img>]] العادي بينزّل الملف الأصلي زي ما هو (JPEG بالحجم الكامل)، و [[<Image>]] بينزّل [[/_next/image?url=...&w=384&q=75]] بصيغة [[image/webp]] (أو AVIF لو فعّلتها في [[formats]]) وحجم أصغر بكتير. وفي الـ HTML هتلاقي [[srcset]] بمقاسات من 256 لـ 3840 والمتصفح بيختار.

من غير [[sizes]]: Next بيكتب srcset بـ [[1x]] و [[2x]] على حسب الـ [[width]]، فالموبايل اللي الـ DPR بتاعه 3 بياخد مقاس كبير. جربتها على شاشة عرضها 390: صورة [[width={1200}]] من غير sizes نزّلت [[w=3840]]، وصورة بـ [[sizes="(max-width: 768px) 50vw, 25vw"]] نزّلت [[w=640]]. وفي Lighthouse صورة الـ hero بـ [[fetchPriority="high"]] بتبدأ تحمّل قبل الباقي، والفرق في الـ LCP بيبان أكتر مع throttling. لو صورة من دومين تاني طلّعت خطأ إن الـ hostname مش configured: ضيفه في [[remotePatterns]].`
        },
        {
          cmd: "next/font",
          title: "خطوط من غير ما النص يتنطط ومن غير طلب لجوجل",
          desc: R`[[next/font/google]] بينزّل الخط وقت الـ build ويقدّمه من دومينك، فمفيش طلب لـ Google Fonts من متصفح الزائر. وبيعمل خط احتياطي بنفس المقاسات تقريبًا ([[size-adjust]])، فلما الخط الحقيقي يحمّل النص مبيتزقش (CLS).

للعربي: [[Cairo]] أو [[Tajawal]] أو [[IBM Plex Sans Arabic]] مع [[subsets: ["arabic"]]]. واستخدم [[variable]] عشان يبقى CSS variable تربطه بـ Tailwind.`,
          example: R`// app/layout.tsx
import { Cairo, Inter } from "next/font/google";
import localFont from "next/font/local";
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const brand = localFont({ src: "./fonts/Brand.woff2", variable: "--font-brand" });
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={$__bt$__{cairo.variable} $__{inter.variable} $__{brand.variable}$__bt}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
// app/globals.css (Tailwind v4):
// @theme inline { --font-sans: var(--font-cairo), var(--font-inter), sans-serif; }`,
          try: R`افتح الموقع و DevTools > Network > Font: هتلاقي الخطوط جاية من [[/_next/static/media]] مش من [[fonts.gstatic.com]]. وبعدين جرّب [[<link>]] لـ Google Fonts بالطريقة القديمة، وشغّل Network throttling على Slow 4G، وشوف النص بيتنطط لما الخط يحمّل.`,
          flag: "script",
          deep: {
            why: "الخط الخارجي معناه طلب لدومين تاني (DNS و TLS)، والنص بيظهر بخط وبعدين يتبدل بخط مقاساته مختلفة فالسطور تتزق. وجوجل فونتس بيعرف IP كل زائر، ودي مشكلة خصوصية في أوروبا (GDPR).",
            how: R`وقت الـ build، [[next/font/google]] بينزّل ملفات الخط للـ subsets المطلوبة بس ويحطها مع الـ static files، ويولّد [[@font-face]] وكلاس. والخط بيتعمله preload للصفحات اللي بتستخدمه. وكل ده من غير أي طلب لجوجل وقت التشغيل.

الخط الاحتياطي: Next بيحسب [[size-adjust]] و [[ascent-override]] لخط النظام (Arial مثلًا) عشان ياخد نفس مساحة الخط الحقيقي، فلما يتبدل مفيش قفزة.

[[subsets]] بتصغر الملف: خط كامل بكل اللغات ممكن يبقى أضعاف. والخطوط الـ variable (زي Cairo) ملف واحد لكل الأوزان، فمش محتاج [[weight]]، وغير الـ variable لازم تحدد الأوزان.

واعمل الخط مرة واحدة في ملف ([[app/fonts.ts]]) وصدّره، لأن كل استدعاء لـ [[Cairo()]] في مكان جديد بيعمل نسخة جديدة. وربطه بـ Tailwind v4 في تاب «HTML و CSS».`,
            when: "أي مشروع Next فيه خطوط مخصصة. وده الافتراضي في create-next-app (خط Geist).",
            mistakes: R`[[<link href="https://fonts.googleapis.com/...">]] في الـ layout. ونسيان [[subsets: ["arabic"]]] فالعربي يظهر بخط النظام. وتحميل ٦ أوزان مش variable ومش مستخدم غير اتنين. واستدعاء [[Cairo()]] جوه كومبوننت مش على مستوى الملف فيطلع خطأ (لازم const على مستوى الـ module).`
          },
          teach: R`## الفكرة: الخط بيتنزّل وقت الـ build ويتقدّم من دومينك

المثال root layout بيعرّف ٣ خطوط (اتنين من Google Fonts وواحد ملف عندك)، وبيحط كل واحد في CSS variable على [[<html>]]، وسطر CSS بيربطهم بـ Tailwind. اتشغّل في Next 16.4 و Tailwind v4 بـ [[next build]] و [[next start]]، وخط [[Brand.woff2]] استخدمنا مكانه ملف Geist اللي جاي مع Next. والقياس في Chrome headless.

---

## ١. الـ imports

~~~text app/layout.tsx
import { Cairo, Inter } from "next/font/google";
import localFont from "next/font/local";
~~~

- [[next/font/google]]: كل خط في Google Fonts ليه دالة باسمه، والمسافة بتبقى [[_]]: [[Cairo]] و [[Inter]] و [[IBM_Plex_Sans_Arabic]].
- [[next/font/local]]: دالة واحدة [[localFont]] لأي ملف خط عندك.

---

## ٢. تعريف الخطوط

### [[const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });]]

| الخيار | معناه |
|---|---|
| [[subsets]] | نزّل حروف اللغات دي بس. [[arabic]] للعربي و [[latin]] للإنجليزي |
| [[variable]] | اعمل CSS variable بالاسم ده. الـ [[--]] في أوله شرط في CSS لأي متغير |
| [[display: "swap"]] | اعرض النص بخط احتياطي على طول، وبدّله لما الخط يحمّل (ده الافتراضي أصلًا) |

ومفيش [[weight]] لأن Cairo خط variable: ملف واحد فيه كل الأوزان من ٢٠٠ لـ ١٠٠٠.

### [[const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });]]

نفس الفكرة، للإنجليزي بس.

### [[const brand = localFont({ src: "./fonts/Brand.woff2", variable: "--font-brand" });]]

[[src]] مسار الملف **بالنسبة للملف ده** ([[./]] يعني نفس فولدر الـ layout). و [[woff2]] صيغة خطوط مضغوطة للويب.

والتلاتة [[const]] على مستوى الملف، برا أي كومبوننت: Next بيعالجهم وقت الـ build، فلازم يكونوا قيم ثابتة في أول الملف.

---

## ٣. الـ JSX

### [[className={$__bt$__{cairo.variable} $__{inter.variable} $__{brand.variable}$__bt}]]

كل خط بيرجّع object، و [[.variable]] فيه اسم class بيعرّف الـ CSS variable. والـ template literal بيلزق التلاتة بمسافات. اللي طلع في الـ HTML:

~~~text الناتج (curl)
<html lang="ar" dir="rtl" class="pW5XIG_variable ec5Qua_variable tpJRwa_variable">
~~~

أسماء الـ classes دي Next ولّدها، ومكتوب في الـ CSS اللي اتعمل:

~~~text من ملف الـ CSS
.pW5XIG_variable { --font-cairo: "Cairo", "Cairo Fallback" }
.ec5Qua_variable { --font-inter: "Inter", "Inter Fallback" }
.tpJRwa_variable { --font-brand: "brand", "brand Fallback" }
~~~

يعني الـ class مبيغيّرش الخط، بيعرّف متغير بس. والخط بيتطبق لما حد يستخدم المتغير.

### [[<body className="font-sans">]]

[[font-sans]] class من Tailwind. وهو اللي بيستخدم المتغيرات، بالسطر اللي في [[globals.css]]:

~~~text app/globals.css
@theme inline { --font-sans: var(--font-cairo), var(--font-inter), sans-serif; }
~~~

- [[@theme]] في Tailwind v4: بيعرّف قيم التصميم. [[--font-sans]] هي اللي [[font-sans]] بيستخدمها.
- [[inline]]: حط القيمة نفسها في الـ class بدل ما تشاور على متغير، عشان [[var(--font-cairo)]] تتقري من [[<html>]] صح.
- [[var(--font-cairo)]]: هات قيمة المتغير. والترتيب: Cairo الأول، ولو حرف مش فيه (أو لسه بيحمّل) Inter، وبعدين أي خط sans.

في المثال السطر ده مكتوب كتعليق [[//]] لأنه CSS مش TypeScript، مكانه ملف [[globals.css]].

النتيجة في Chrome:

~~~text الناتج (getComputedStyle على <p>)
font-family: Cairo, "Cairo Fallback", Inter, "Inter Fallback", sans-serif
~~~

---

## ٤. الخط جه منين؟

~~~text الناتج (الطلبات في Chrome)
/_next/static/media/9ff27b8a0a8f3dc0-s.p.40_3w74kn95bo.woff2   (Cairo عربي)
/_next/static/media/d41831e24743a3c1-s.p.08tn9snzkmifr.woff2   (Cairo لاتيني)
/_next/static/media/83afe278b6a6bb3c-s.p.2bn3s6zvc0dyp.woff2   (Inter لاتيني)
/_next/static/media/Brand-s.p.3rd3ws2mg35i0.woff2
~~~

كله من [[/_next/static/media]]، وصفر طلبات لـ [[fonts.googleapis.com]] أو [[fonts.gstatic.com]]. الملفات اتنزلت من جوجل مرة واحدة وقت [[next build]] واتحطت مع ملفات الموقع.

وفي الـ HTML:

~~~text الناتج
<link rel="preload" href="/_next/static/media/9ff27b8a0a8f3dc0-s.p....woff2" as="font" crossorigin="" type="font/woff2"/>
~~~

[[preload]] معناها «نزّل ده بدري، هتحتاجه»، فالخط بيبدأ يتحمّل مع الـ HTML. و [[.p.]] في اسم الملف علامة إنه بيتعمله preload.

### ليه ٣ ملفات لـ Cairo في الـ CSS واتنين بس اتنزلوا؟

[[subsets: ["arabic", "latin"]]] طلّع ٣ ملفات: عربي، و latin-ext (حروف أوروبية زيادة)، و latin. وكل [[@font-face]] عليه [[unicode-range]]:

~~~text من ملف الـ CSS (مختصر)
@font-face{font-family:Cairo;font-weight:200 1000;font-display:swap;src:url(...9ff27b8a...woff2);unicode-range:U+6??,...}
~~~

[[U+6??]] يعني الحروف من [[U+0600]] لـ [[U+06FF]]، ودي الحروف العربي. المتصفح بينزّل الملف بس لو الصفحة فيها حرف من المدى بتاعه.

---

## ٥. الخط الاحتياطي اللي بيمنع القفزة

~~~text من ملف الـ CSS
@font-face{font-family:Cairo Fallback;src:local(Arial);ascent-override:137.65%;descent-override:60.32%;line-gap-override:0.0%;size-adjust:94.66%}
~~~

- [[local(Arial)]]: خط موجود على الجهاز أصلًا، فمش محتاج تحميل.
- [[size-adjust:94.66%]]: صغّر Arial لـ ٩٤.٦٦٪ عشان عرض الحروف يقرّب من Cairo.
- [[ascent-override]] و [[descent-override]]: المسافة فوق وتحت السطر، عشان ارتفاع السطر يبقى زي Cairo.

فلحد ما Cairo يوصل، النص بيترسم بـ Arial متظبط على مقاس Cairo، ولما يتبدل السطور متتحركش تقريبًا.

### قسناها

عملنا صفحتين بنفس النص (فقرة عربي طويلة وتحتها صندوق): واحدة بـ next/font، وواحدة بـ [[<link>]] لـ Google Fonts زي زمان، وقسنا الـ CLS (Cumulative Layout Shift: مجموع حركة العناصر وهي بتتحمّل، كل ما يقل أحسن، وجوجل بيعتبر تحت 0.1 كويس) بـ PerformanceObserver في Chrome، ومعاه تبطيء للشبكة قريب من Slow 4G:

~~~text الناتج
next/font            CLS = 0.0098
<link> Google Fonts  CLS = 0.0669
~~~

حوالي ٧ أضعاف، والسبب إن صفحة الـ [[<link>]] اترسمت بخط النظام العادي، ولما Cairo وصل من [[fonts.gstatic.com]] السطور اتغيرت والصندوق اتزق.

---

## الخلاصة

| الحاجة | ليه |
|---|---|
| [[next/font/google]] | الخط بيتنزّل وقت الـ build، فمفيش طلب لجوجل من الزائر |
| [[subsets]] | ملفات أصغر، ولازم [[arabic]] للعربي |
| [[variable]] و [[@theme inline]] | تربط الخط بـ [[font-sans]] في Tailwind |
| الخط الاحتياطي ([[size-adjust]]) | النص ميتنططش لما الخط يحمّل |
| [[const]] على مستوى الملف | Next بيعالجها وقت الـ build. عرّفها مرة وصدّرها لو هتستخدمها في أكتر من مكان |`,
          lines: [
            "خطين من Google Fonts. كل خط بيتعمله import باسمه.",
            "خط محلي (ملف عندك).",
            R`Cairo بالحروف العربي واللاتيني، و CSS variable اسمه [[--font-cairo]].`,
            "Inter للإنجليزي بس.",
            "خط الـ brand من ملف في المشروع.",
            "الـ root layout.",
            "بداية الـ JSX.",
            R`كل [[variable]] بيحط class بيعرّف الـ CSS variable على [[<html>]].`,
            R`[[font-sans]] في Tailwind متربوطة بالـ variables في globals.css (السطرين اللي تحت).`,
            "قفلة.",
            "قفلة.",
            "قفلة."
          ],
          sol: R`في Network > Font هتلاقي ملفات [[woff2]] جاية من [[/_next/static/media/...]] (عندي ملفين لـ Cairo: عربي ولاتيني)، ومفيش أي طلب لـ [[fonts.googleapis.com]] ولا [[fonts.gstatic.com]]. وفي View Source [[<link rel="preload" as="font" type="font/woff2">]] لنفس الملفات: الخط بيبدأ يتحمّل مع الـ HTML.

بالطريقة القديمة ([[<link>]] لـ Google Fonts) ومع Slow 4G: الصفحة بتظهر بخط النظام الأول، وبعد ثواني الخط يتبدل والسطور تتحرك، وفي Performance panel هتلاقي Layout Shift. مع next/font الحركة أقل بكتير لأن الخط الاحتياطي متظبط بـ [[size-adjust]]. لو لقيت الخطوط جاية من gstatic: فيه [[<link>]] أو [[@import]] قديم لسه في الـ CSS.`
        },
        {
          cmd: "next/dynamic",
          title: "تقلل الـ JavaScript اللي بيروح للمتصفح",
          desc: R`كل client component ومكتباته بيتحمّلوا مع الصفحة. [[next/dynamic]] بيفصل كومبوننت تقيل (chart، أو محرر نصوص، أو خريطة) في ملف لوحده بيتحمّل لما يترسم فعلًا، مع loading. و [[ssr: false]] للمكتبات اللي بتلمس [[window]] أول ما تتعمل import (مسموح في client components بس).

وقبل ما تحسّن، قيس: [[npx next experimental-analyze]] (Next 16.1 وأحدث مع Turbopack) بيوريك كل route فيه إيه وحجمه، أو [[@next/bundle-analyzer]] مع webpack.`,
          example: R`// app/dashboard/sales-panel.tsx
"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
const SalesChart = dynamic(() => import("./sales-chart"), {
  ssr: false,
  loading: () => <div className="h-80 animate-pulse rounded bg-gray-100" />,
});
export function SalesPanel({ data }: { data: { day: string; total: number }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <button onClick={() => setOpen(true)}>اعرض الرسم</button>
      {open && <SalesChart data={data} />}
    </section>
  );
}`,
          try: R`شغّل [[npx next experimental-analyze]] وافتح الصفحة اللي فيها الـ chart وشوف حجم المكتبة. وبعدين حوّل الـ import لـ [[import SalesChart from "./sales-chart"]] عادي وقارن حجم الـ JS بتاع الصفحة. وفي Network اتأكد إن ملف الـ chart بيتحمّل بس لما تضغط الزرار.`,
          flag: "script",
          deep: {
            why: "كل كيلوبايت JS بيتنزّل ويتحلل ويتنفذ على موبايل الزائر قبل ما الصفحة تبقى تفاعلية، وده اللي بيبوّظ INP. مكتبة charts ممكن تبقى ٢٠٠ كيلو، ولو في صفحة ٩٠٪ من الناس مبيفتحوش الرسم فيها، دول ٢٠٠ كيلو ضايعين على الكل.",
            how: R`أكبر مكسب في App Router جاي من Server Components: أي حاجة مش تفاعلية تفضل server، ومكتباتها متروحش للمتصفح أصلًا. بعد كده [[next/dynamic]] للحاجات التفاعلية التقيلة اللي مش ظاهرة أول ما الصفحة تفتح.

[[dynamic(() => import(...))]] بيعمل code splitting: ملف منفصل بيتحمّل أول ما الكومبوننت يترسم. في client component بيترسم على السيرفر عادي (SSR) إلا لو [[ssr: false]]. وفي server component، [[dynamic]] بيقسّم الـ client components اللي جواه بس، و [[ssr: false]] مش مسموح هناك.

المكتبات الكبيرة: [[optimizePackageImports]] في next.config بيخلي [[import { X } from "big-lib"]] يجيب X بس، و Next بيعمله لوحده لمكتبات مشهورة ([[lucide-react]] و [[date-fns]] وغيرهم). ولو مكتبة بتتقل الـ bundle، دوّر على بديل أصغر أو استخدمها في server component.

وفي Next 16 دعم React Compiler بقى stable ([[reactCompiler: true]])، وبيعمل memoization لوحده، بس ده بيقلل الـ re-renders مش حجم الـ JS. وقياس LCP و INP و CLS من زوار حقيقيين في تاب «بناء مشروع كامل».`,
            when: "مكونات تقيلة مش ظاهرة أول ما الصفحة تفتح: charts في تاب، ومحرر rich text، وخرايط، و modals كبيرة، ومكتبات PDF. وقيس قبل وبعد.",
            mistakes: R`[[dynamic]] لكل كومبوننت صغير فالصفحة تعمل ٣٠ طلب. و [[ssr: false]] في server component فيطلع خطأ. و [[ssr: false]] على محتوى مهم للـ SEO فجوجل ميشوفوش في الـ HTML. وتحسّن حجم JS وانت حاطط [[use client]] فوق الصفحة كلها: ابدأ من هنا.`
          },
          teach: R`## الفكرة: الرسم البياني ومكتبته في ملف لوحده، بيتحمّل لما يتطلب

المثال client component فيه زرار. الرسم البياني ([[SalesChart]]) مش بيتحمّل مع الصفحة: بيتحمّل أول ما الزرار يتداس. اتشغّل في Next 16.4 بـ [[next build]] و [[next start]]، و [[sales-chart.tsx]] عملناه رسم بـ recharts، والقياس في Chrome headless.

---

## ١. [[import dynamic from "next/dynamic";]]

[[dynamic]] دالة من Next بتلف الكومبوننت التقيل وترجّع كومبوننت جديد بيتحمّل وقت ما يترسم.

والملف كله عليه [["use client"]] في أوله، لأن جواه [[useState]] و [[onClick]]، ولأن [[ssr: false]] مسموح في client component بس.

---

## ٢. [[const SalesChart = dynamic(() => import("./sales-chart"), {...});]]

نفكّها من جوه لبرة:

### [[import("./sales-chart")]]

[[import]] بأقواس، مش اللي فوق الملف. ده dynamic import: بيحمّل الملف **وقت التشغيل** ويرجّع Promise. والـ bundler لما يشوفه بيفهم إن الملف ده ومكتباته يتحطوا في ملف JS منفصل (ده اسمه code splitting).

والملف لازم يعمل [[export default]] للكومبوننت، لأن [[dynamic]] بياخد الـ default.

### [[() => import(...)]]

دالة بترجّع الـ import، مش الـ import نفسه. الفرق: لو كتبت [[import(...)]] على طول هيتنفذ دلوقتي. الدالة بتأجله لحد ما [[dynamic]] يناديها، يعني لحد ما الكومبوننت يترسم أول مرة.

### [[ssr: false]]

SSR = Server-Side Rendering. Next عادة بيرسم الـ client components على السيرفر كمان عشان الـ HTML الأول. [[false]] معناها «متحاولش ترسمه على السيرفر خالص». مفيد لمكتبات بتلمس [[window]] أو [[document]] أول ما تتعمل import، لأن دول مش موجودين على السيرفر.

### [[loading: () => <div className="h-80 animate-pulse rounded bg-gray-100" />]]

اللي يظهر لحد ما الملف يوصل. كلاسات Tailwind: [[h-80]] ارتفاع ٢٠ rem (٣٢٠ بكسل) قد الرسم، و [[animate-pulse]] بينوّر ويطفي، و [[rounded]] حواف مدورة، و [[bg-gray-100]] رمادي فاتح. نفس الارتفاع عشان الصفحة متتنططش لما الرسم يحل مكانه.

---

## ٣. الكومبوننت

~~~text sales-panel.tsx
export function SalesPanel({ data }: { data: { day: string; total: number }[] }) {
  const [open, setOpen] = useState(false);
  ...
      <button onClick={() => setOpen(true)}>اعرض الرسم</button>
      {open && <SalesChart data={data} />}
~~~

- [[{ day: string; total: number }[]]]: الـ [[[]]] في الآخر معناها array من objects بالشكل ده.
- [[useState(false)]]: الرسم مقفول في الأول.
- [[{open && <SalesChart ... />}]]: [[&&]] في JSX معناها «لو اللي على الشمال true، اعرض اللي على اليمين». فطول ما [[open]] بـ [[false]]، [[SalesChart]] مش في الصفحة، فـ [[dynamic]] مطلبش الملف.

الـ HTML اللي جه من السيرفر:

~~~text الناتج (curl /dashboard)
<section><button>اعرض الرسم</button></section>
~~~

الزرار بس. الرسم مش موجود، ولا حتى الـ loading.

---

## ٤. القياس: قبل وبعد الضغط

عدّينا ملفات الـ JS اللي اتحمّلت في Chrome (الحجم بعد فك الضغط، و Next بيبعتها gzip):

~~~text الناتج (مع dynamic)
on load:     6 files, 136 KB transferred (gzip), 450 KB uncompressed | chart in DOM: 0
after click: 1 files,  96 KB transferred (gzip), 336 KB uncompressed
~~~

وبعدين بدّلنا السطر لـ [[import SalesChart from "./sales-chart"]] عادي، وعملنا build تاني:

~~~text الناتج (import عادي)
on load:     6 files, 230 KB transferred (gzip), 781 KB uncompressed | chart in DOM: 0
after click: 0 files,   0 KB transferred (gzip),   0 KB uncompressed
~~~

| | مع الفتح | بعد الضغط |
|---|---|---|
| [[dynamic]] | 450 KB | 336 KB (ملف واحد) |
| [[import]] عادي | 781 KB | ولا حاجة |

نفس الكود تقريبًا، بس كل زائر مبيدوسش الزرار وفّر ٣٣٦ كيلو (٩٦ كيلو على الشبكة). والـ ٤٥٠ اللي فاضلين هم React و Next نفسهم: صفحة فاضية في نفس المشروع كانت ٤٥٥,٨٠٣ byte.

الأرقام دي كمان Next بيكتبها في [[.next/diagnostics/route-bundle-stats.json]] بعد كل build:

~~~text الناتج
dynamic:      /dashboard  firstLoadUncompressedJsBytes: 460933
import عادي:  /dashboard  firstLoadUncompressedJsBytes: 799730
~~~

---

## ٥. [[ssr: false]] في server component

جربنا نحط نفس السطر في [[page.tsx]] (server component، من غير [["use client"]]):

~~~text الناتج (next build)
Error: $__btssr: false$__bt is not allowed with $__btnext/dynamic$__bt in Server Components. Please move it into a Client Component.
~~~

الـ build وقع. ده سبب إن الـ [[dynamic]] في المثال جوه [[sales-panel.tsx]] اللي عليه [["use client"]].

---

## ٦. تقيس الأول: [[next experimental-analyze]]

~~~bash
npx next experimental-analyze
~~~

بيعمل build للتحليل بس، ويفتح واجهة على بورت 4000 ([[--port]] يغيّره) فيها كل route وملفاته وأحجامها. وفي 16.4 نفس الأمر اسمه كمان [[next analyze]] (الـ help بيقول [[Usage: next analyze|experimental-analyze]]). ولو عايز الملفات بس من غير سيرفر، [[-o]]:

~~~text الناتج
✓ Analyze completed in 4.7s. Results written to ...\.next\diagnostics\analyze.
~~~

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[dynamic(() => import("./x"))]] | ملف JS منفصل بيتحمّل أول ما الكومبوننت يترسم |
| [[ssr: false]] | ميترسمش على السيرفر. client component بس |
| [[loading]] | مكان بنفس المقاس لحد ما يوصل |
| [[{open && ...}]] | طول ما مش معروض، الملف مش متطلب |
| [[next experimental-analyze]] | قيس قبل ما تحسّن |`,
          lines: [
            R`[[ssr: false]] مسموح بس في client component.`,
            R`[[dynamic]] زي [[React.lazy]] مع Suspense، وفوقهم خيارات Next.`,
            "state.",
            R`[[import()]] جوه دالة: الـ bundler بيعمل ملف JS لوحده للـ chart ومكتبته.`,
            R`متترسمش على السيرفر خالص (المكتبة بتستخدم [[window]] أو canvas).`,
            "مكان بنفس المقاس لحد ما يحمّل، فمفيش قفزة.",
            "قفلة.",
            "اللوحة.",
            "الرسم مقفول في الأول.",
            "بداية الـ JSX.",
            "section.",
            "زرار يفتحه.",
            R`أول مرة [[open]] تبقى true، ملف الـ chart يتحمّل. قبلها صفر bytes منه.`,
            "قفلة.",
            "قفلة.",
            "قفلة."
          ],
          sol: R`[[npx next experimental-analyze]] بيحلل الـ bundle ويفتح واجهة على [[localhost:4000]] (غيّر البورت بـ [[--port]] لو مشغول) بتوريك كل route وملفاتها وأحجامها، ومكتبة الـ charts هتبان من أكبر الحاجات.

قستها بـ recharts: مع [[dynamic]] الصفحة حمّلت حوالي ٤٥٠ كيلو JS (من غير ضغط) وقت الفتح، ولما دوست الزرار اتحمّل ملف تاني حوالي ٣٣٠ كيلو والرسم ظهر. ومع [[import]] العادي: حوالي ٧٨٠ كيلو كلهم مع الفتح، وصفر بعد الضغط. يعني الـ ٣٣٠ كيلو اتنقلوا لبعد الضغط بدل ما كل زائر يدفعهم. لو ملف الـ chart اتحمّل مع الصفحة رغم [[dynamic]]: فيه ملف تاني بيعمل [[import]] عادي لنفس الكومبوننت أو للمكتبة.`
        },
{
          cmd: "كلاس بيختفي وعنوان بيتأخر: data-in",
          title: "حركة ظهور العناصر: الكلاس اللي React بيمسحه، والعنوان اللي بيستنى الـ JavaScript",
          pre: ["react/useRef", "js/MutationObserver", { to: "next/use client", why: "تعرف الـ HTML بيوصل قبل الـ JavaScript" }],
          learn: ["تفسّر ليه عنصر ظهر وبعدين رجع اختفى بعد ضغطة", "تختار بين state و data attribute للحركة", "تقيس بالمللي ثانية إمتى أول الصفحة بيظهر", "تكتب فحص بيقع لو فيه كلام مخفي على أول شاشة من غير JavaScript"],
          out: "صفحة حركتها مش بتضيع مع الـ render، وعنوانها بيظهر مع أول رسمة، وفحص بيحرس ده.",
          desc: R`عناصر بتظهر بحركة لما توصلها بالسكرول. الكود شغال، وبعدين المستخدم داس زرار جوه الكارت، فالكارت اختفى. ومشكلة تانية في نفس الصفحة: العنوان اللي فوق خالص بيظهر متأخر ثانية.

المشكلتين سببهم واحد: كود الحركة بيشتغل بعد الـ HTML، ومن ورا React.`,
          example: R`"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.in = "";
      seen.disconnect();
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);
  return <div ref={box} data-reveal>{children}</div>;
}`,
          lines: [
            "بيشتغل في المتصفح، لأنه محتاج يعرف مكان العنصر على الشاشة.",
            "الأدوات من React.",
            "component بيلف أي حاجة عايزها تظهر بحركة.",
            "مسكة على الـ div الحقيقي.",
            R`الـ effect بيشتغل بعد ما الصفحة تتربط بـ React (hydration)، مش مع الـ HTML.`,
            R`علامة [[!]] بتقول لـ TypeScript: العنصر موجود هنا أكيد.`,
            "مراقب بينادي الدالة لما العنصر يدخل الشاشة أو يخرج منها.",
            "لسه برا الشاشة؟ متعملش حاجة.",
            R`بيكتب [[data-in]] على العنصر. الـ CSS بيشوفها ويظهره.`,
            "ظهر مرة، كفاية. اقفل المراقب.",
            "قفلة الدالة.",
            "ابدأ المراقبة.",
            "لو الـ component اتشال، اقفل المراقب.",
            "المصفوفة الفاضية: مرة واحدة.",
            R`[[data-reveal]] هي العلامة اللي الـ CSS بيخفي بيها في الأول.`,
            "قفلة."
          ],
          try: R`شغّل الصفحة من الشرح، ودوس «count» على الكارتين، وبعدين «details». الكارت [[a]] هيختفي. افتح DevTools › Elements وانت بتدوس، وراقب [[class]] بتتغير إزاي.`,
          teach: R`## المعمل

مشروع Next جاهز، و [[playwright-core]] للقياس. بيستخدم Chrome اللي عندك، فمش بينزّل متصفح:

~~~bash
npx create-next-app@16.5.3 web --ts --tailwind --eslint --app --src-dir --use-npm --import-alias "@/*" --turbopack --yes
cd web
npm i -D playwright-core
~~~

اتجرّب على Next 16.5.3 و React 19.3.1 و playwright-core 1.66.1 على Windows. وكل القياسات على النسخة المبنية، مش dev.

الـ CSS: العنصر مخفي وواطي شوية، ولما ياخد العلامة يظهر:

~~~css src/app/reveal.css
/* before scripts run, the element is hidden and a bit lower */
[data-reveal] { opacity: 0; translate: 0 24px; transition: opacity .5s, translate .5s; }
.in, [data-in] { opacity: 1; translate: 0 0; }
.card { border: 1px solid #999; padding: 1rem; margin: 1rem 0; }
.card--open { background: #fef3c7; }
@keyframes rise { from { opacity: 0; translate: 0 24px; } }
.rise { animation: rise .5s both; }
@keyframes slide { from { translate: 0 24px; } }
.slide { animation: slide .5s both; }
~~~

---

## الجزء الأول: الكارت اللي بيختفي

كارتين بنفس الكود. الفرق سطر واحد: [[a]] بيضيف **كلاس**، و [[b]] بيضيف **attribute**:

~~~tsx src/app/card.tsx
"use client";
import { useEffect, useRef, useState } from "react";

export function Card({ id, how }: { id: string; how: "class" | "attribute" }) {
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = box.current!;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (how === "class") el.classList.add("in");      // React does not know about this class
      else el.dataset.in = "";                          // data-in: an attribute React never wrote
      seen.disconnect();
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, [how]);

  return (
    <div id={id} ref={box} data-reveal className={open ? "card card--open" : "card"}>
      <p>{id}: {count}</p>
      <button className="count" onClick={() => setCount(count + 1)}>count</button>{" "}
      <button className="open" onClick={() => setOpen(!open)}>details</button>
    </div>
  );
}
~~~

~~~tsx src/app/page.tsx
import "./reveal.css";
import { Card } from "./card";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <Card id="a" how="class" />
      <Card id="b" how="attribute" />
    </main>
  );
}
~~~

والقياس: بيدوس الزراير ويقرا الكلاس والـ opacity الحقيقية بعد كل ضغطة:

~~~js reveal.mjs
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto("http://127.0.0.1:3418/");
const look = async (when) => {
  await page.waitForTimeout(800);                     // longer than the .5s transition
  for (const id of ["a", "b"]) {
    const s = await page.locator("#" + id).evaluate((el) =>
      $__btclass="$__{el.className}" data-in=$__{el.hasAttribute("data-in")} opacity=$__{getComputedStyle(el).opacity}$__bt);
    console.log(when.padEnd(14), id, s);
  }
};
await look("loaded");
await page.click("#a .count"); await page.click("#b .count"); await look("count + 1");
await page.locator("#a .open").click(); await page.click("#b .open"); await look("details");
await browser.close();
~~~

شغّل الموقع في terminal، والقياس في terminal تاني من نفس الفولدر:

~~~bash
npx next build
npx next start -p 3418
~~~

~~~bash
node reveal.mjs
~~~

~~~text
loaded         a class="card in" data-in=false opacity=1
loaded         b class="card" data-in=true opacity=1
count + 1      a class="card in" data-in=false opacity=1
count + 1      b class="card" data-in=true opacity=1
details        a class="card card--open" data-in=false opacity=0
details        b class="card card--open" data-in=true opacity=1
~~~

### اقرا النتيجة سطر سطر

1. بعد التحميل الاتنين ظاهرين.
2. **«count» عمل render ومحصلش حاجة.** الـ render لوحده مش بيمسح الكلاس. React بيقارن [[className]] الجديدة بالقديمة. لقاها [["card"]] في المرتين، فملمسش الـ DOM.
3. **«details» غيّر** [[className]] من [["card"]] لـ [["card card--open"]]. فـ React كتب القيمة الجديدة كلها فوق القديمة. كلمة [[in]] اللي انت ضفتها من وراه راحت، والكارت بقى [[opacity=0]].

وده اللي بيحيّر في الـ bug ده: بيشتغل مع ضغطات كتير، وبيقع مع الضغطة اللي بتغيّر الكلاس بس.

[[b]] سليم لأن React عمره ما كتب [[data-in]] في الـ JSX، فمش بيقارنها ولا بيلمسها.

### الحل: مين صاحب المعلومة؟

| الحل | إمتى |
|---|---|
| state: [[seen]] جوه [[className]] | الاختيار الأول. React عارف كل حاجة. الحل كامل في التمرين التاني |
| [[data-in]] من الـ effect | component بيلف حاجات كتير، ومش عايز render لكل عنصر بيظهر |
| [[classList.add]] | بس على عنصر React مش بيغيّر [[className]] بتاعته أبدًا. ومين يضمن بكرة؟ |

القاعدة: **كل attribute ليه صاحب واحد.** يا React بيكتبه، يا كودك. مش الاتنين.

---

## الجزء التاني: العنوان اللي بيستنى

نفس [[Reveal]] اتحط على عنوان أول الصفحة. الـ HTML وصل وفيه العنوان، بس مخفي. وهيفضل مخفي لحد ما الـ JavaScript ينزل، و React يربط الصفحة، والـ effect يشتغل.

٣ صفحات للمقارنة:

~~~tsx src/app/js-hero/page.tsx
import "../reveal.css";
import { Reveal } from "../reveal";

export default function Page() {
  return <main className="p-6"><Reveal><h1 id="hero" className="text-4xl">Clay classes this winter</h1></Reveal></main>;
}
~~~

~~~tsx src/app/css-hero/page.tsx
import "../reveal.css";

export default function Page() {
  return <main className="p-6"><div className="rise"><h1 id="hero" className="text-4xl">Clay classes this winter</h1></div></main>;
}
~~~

والتالتة [[src/app/slide-hero/page.tsx]] نسخة من [[css-hero]] بس الكلاس [[slide]]. وزوّد في آخر [[reveal.css]]:

~~~css src/app/reveal.css
@keyframes rise { from { opacity: 0; translate: 0 24px; } }
.rise { animation: rise .5s both; }
@keyframes slide { from { translate: 0 24px; } }
.slide { animation: slide .5s both; }
~~~

[[from]] لوحدها كفاية: النهاية هي شكل العنصر العادي.

### القياس

على جهازك كل حاجة سريعة، فالمشكلة مستخبية. السكربت بيبطّأ المعالج ٤ مرات والنت لـ 200 كيلوبايت في الثانية، وبيركّب مراقب **قبل** أي كود في الصفحة بـ [[addInitScript]]:

~~~js hero.mjs
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });

async function measure(path, javaScriptEnabled = true) {
  const context = await browser.newContext({ javaScriptEnabled });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions",
    { offline: false, latency: 150, downloadThroughput: 200_000, uploadThroughput: 90_000 });
  await page.addInitScript(() => {                    // runs before any script of the page
    window.shownAt = null;
    new MutationObserver(() => {
      if (window.shownAt === null && document.querySelector("[data-in]")) window.shownAt = performance.now();
    }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-in"] });
  });
  await page.goto("http://127.0.0.1:3418" + path);
  await page.waitForTimeout(2500);
  const opacity = await page.locator("#hero").evaluate((h) => getComputedStyle(h.parentElement).opacity);
  if (!javaScriptEnabled) { await context.close(); return $__btopacity=$__{opacity}$__bt; }
  const r = await page.evaluate(() => {
    const paint = performance.getEntriesByName("first-contentful-paint")[0];
    const rise = document.querySelector(".rise, .slide")?.getAnimations()[0];
    return { firstPaint: paint?.startTime, shownAt: window.shownAt, cssStart: rise ? rise.startTime : null };
  });
  await context.close();
  const ms = (x) => (x == null ? "-" : Math.round(x) + "ms");
  return $__btstarts to appear: $__{ms(r.shownAt ?? r.cssStart)}  first paint: $__{ms(r.firstPaint)}  opacity=$__{opacity}$__bt;
}
for (const path of ["/js-hero", "/css-hero", "/slide-hero"]) {
  for (let i = 0; i < 3; i++) console.log(path.padEnd(10), await measure(path));
  console.log(path.padEnd(10), "JavaScript off:", await measure(path, false));
}
await browser.close();
~~~

ابني من جديد، وشغّل، و [[node hero.mjs]]:

~~~text
/js-hero   starts to appear: 2481ms  first paint: -  opacity=1
/js-hero   starts to appear: 2550ms  first paint: -  opacity=1
/js-hero   starts to appear: 2555ms  first paint: -  opacity=1
/js-hero   JavaScript off: opacity=0
/css-hero  starts to appear: 1484ms  first paint: -  opacity=1
/css-hero  starts to appear: 1483ms  first paint: -  opacity=1
/css-hero  starts to appear: 1457ms  first paint: -  opacity=1
/css-hero  JavaScript off: opacity=1
/slide-hero starts to appear: 1476ms  first paint: 1512ms  opacity=1
/slide-hero starts to appear: 1438ms  first paint: 1472ms  opacity=1
/slide-hero starts to appear: 1466ms  first paint: 1484ms  opacity=1
/slide-hero JavaScript off: opacity=1
~~~

| الصفحة | العنوان بدأ يظهر | من غير JavaScript |
|---|---|---|
| حركة بـ JS | حوالي ٢٫٥ ثانية | مخفي للأبد |
| حركة CSS | حوالي ١٫٥ ثانية | ظاهر |

ثانية كاملة على نفس الجهاز ونفس النت. وأرقامك هتختلف، المهم الفرق.

### المفاجأة: [[first paint: -]]

[[first-contentful-paint]] هو وقت أول كلام اترسم، ومنه أدوات زي Lighthouse بتحسب سرعتك. في الصفحتين اللي بيبدأوا من [[opacity: 0]] المتصفح **مسجلوش خالص**، رغم إن العنوان ظهر. و [[largest-contentful-paint]] كمان ملهوش قيمة. الصفحة اللي بتتحرك من غير إخفاء ([[slide]]) سجّلت الاتنين.

الصفحة هنا فيها عنوان واحد بس. في صفحة حقيقية فيها كلام تاني ظاهر هيتسجّل حاجة، بس العنوان بتاعك مش هيتحسب.

### القاعدة

- **فوق خالص** (أول شاشة): حركة CSS، والأحسن من غير [[opacity: 0]].
- **تحت** (محتاج سكرول): [[Reveal]] تمام، لأن الـ JavaScript هيكون وصل.

---

## الجزء التالت: شبكة أمان

لو الـ JavaScript مش شغال، مفيش حد هيضيف [[data-in]]. وفيه ناس قافلة الحركة من إعدادات الجهاز. زوّد في آخر [[reveal.css]]:

~~~css src/app/reveal.css
@media (scripting: none) { [data-reveal] { opacity: 1; translate: 0 0; } }
@media (prefers-reduced-motion: reduce) {
  [data-reveal] { opacity: 1; translate: 0 0; transition: none; }
  .rise, .slide { animation: none; }
}
~~~

جربتها: [[/js-hero]] والـ JavaScript مقفول بقت [[opacity: 1]]، ومع [[reducedMotion: "reduce"]] عدد الحركات على العنوان بقى صفر.

> **⚠️ حدودها:** [[scripting: none]] بتشتغل لما الـ JavaScript **مقفول من المتصفح**. لو الملف فشل ينزل، أو كودك وقع بـ error، المتصفح لسه شايف إن السكربتات شغالة، والكلام هيفضل مخفي. عشان كده أول الصفحة مينفعش يعتمد على JS أصلًا.

---

## خلاصة

1. [[classList.add]] بيضيع لما [[className]] **تتغيّر**، مش مع كل render.
2. خلي [[seen]] في state، أو اكتب [[data-in]] اللي React مش بيلمسها.
3. أول شاشة: حركة بـ CSS بس، ومن غير [[opacity: 0]].
4. قِس على شبكة بطيئة، ومراقبك يتركّب بـ [[addInitScript]].`,
          deep: {
            why: "الحركة أكتر حاجة بتتكتب من ورا React، لأنها محتاجة مكان العنصر على الشاشة. وأي حاجة بتتكتب من وراه ممكن يمسحها، من غير error ومن غير تحذير.",
            how: R`React بيحتفظ بآخر [[props]] لكل عنصر، ومع كل render بيقارن القديم بالجديد، وبيكتب الفرق بس. الـ DOM نفسه مش بيتقري في المقارنة، فـ React مش عارف إن فيه كلمة زيادة. ولما [[className]] تتغير بيكتب القيمة كاملة، مش بيضيف كلمة. و [[data-in]] مش في الـ props، فبرا المقارنة. وفي Next الـ HTML بييجي من السيرفر جاهز، والـ effects بتشتغل بعد الـ hydration، فأي حاجة بتظهر من effect بتتأخر قد تحميل الـ JavaScript.`,
            when: "أي مكتبة أو كود بيعدّل DOM جوه React: حركات سكرول، sliders، tooltips. ونفس القياس لأي شكوى «الصفحة فاضية ثانية وبعدين بتيجي».",
            mistakes: R`تقول «أي render بيمسح الكلاس» وتدوّر على render زيادة؛ دوّر على مين بيغيّر [[className]]. وتزوّد [[!important]] أو [[setTimeout]] يرجّع الكلاس. وتقيس على dev server وجهاز سريع. وتلف الصفحة كلها بـ [[Reveal]] فأول شاشة تبقى فاضية لحد الـ hydration.`
          },
          sol: R`الكارت [[a]] بعد «details»: الـ class كانت [[card in]] وبقت [[card card--open]]. كلمة [[in]] راحت، فقاعدة [[[data-reveal] { opacity: 0 }]] رجعت تكسب. ودوس «details» تاني: الـ class بقت [[card]]، ولسه مخفي، لأن المراقب اتقفل بـ [[disconnect()]] ومش هيضيف الكلاس تاني.

الكارت [[b]] في Elements فيه [[data-in=""]] ثابتة مهما دوست.`,
          ref: [
            { t: "React: Manipulating the DOM with Refs", url: "https://react.dev/learn/manipulating-the-dom-with-refs" },
            { t: "MDN: Intersection Observer API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API" },
            { t: "MDN: scripting media feature", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/scripting" },
            { t: "web.dev: Largest Contentful Paint", url: "https://web.dev/articles/lcp" },
            { t: "Playwright: page.addInitScript", url: "https://playwright.dev/docs/api/class-page#page-add-init-script" }
          ],
          practice: [
            { lvl: 'سريع', t: R`**توقّع:** كود برا React ضاف على العنصر [[classList.add("shake")]]. أنهي render من دول هيمسحها؟

1. [[<div className="box">]] والـ state اللي اتغير رقم معروض جواه.
2. [[<div className={$__btbox $__{size}$__bt}>]] و [[size]] فضلت [["big"]].
3. نفس السطر و [[size]] بقت [["small"]].
4. الأب غيّر [[key]] بتاع العنصر.`, done: "٤ إجابات، وكل واحدة بسبب.", sol: R`1. لأ. [[className]] هي [["box"]] قبل وبعد.
2. لأ. النص اتحسب من جديد بس طلع نفس القيمة [["box big"]]، فمفيش فرق يتكتب.
3. **آه.** القيمة بقت [["box small"]]، و React كتبها كلها مكان [["box big shake"]].
4. **آه، ولسبب تاني.** [[key]] جديدة معناها عنصر جديد: React بيشيل القديم من الصفحة ويعمل واحد من الأول. هنا حتى [[data-in]] القديمة بتضيع، بس الـ effect بيشتغل على العنصر الجديد ويكتبها.

١ و ٣ هما «count» و «details» في المعمل. و ٤ اتجرّبت لوحدها: بعد [[key]] جديدة، [[shake]] راحت من العنصر، والـ effect اشتغل تاني وكتب [[data-in]].` },
            { lvl: 'تطبيق', t: R`**أعد الكتابة:** اعمل [[Card]] بالـ state بدل ما تلمس الـ DOM. مفيش [[classList]] ولا [[dataset]]، والكارتين يستخدموا نفس الكود من غير [[how]].`, done: "reveal.mjs بيطلّع opacity=1 في الـ ٦ سطور.", sol: R`~~~tsx src/app/card.tsx
"use client";
import { useEffect, useRef, useState } from "react";

export function Card({ id }: { id: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      watcher.disconnect();
    });
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);

  const names = ["card", open && "card--open", seen && "in"].filter(Boolean).join(" ");
  return (
    <div id={id} ref={box} data-reveal className={names}>
      <p>{id}: {count}</p>
      <button className="count" onClick={() => setCount(count + 1)}>count</button>{" "}
      <button className="open" onClick={() => setOpen(!open)}>details</button>
    </div>
  );
}
~~~

وفي [[page.tsx]] شيل [[how="class"]] و [[how="attribute"]]. ابني وشغّل و [[node reveal.mjs]]:

~~~text
loaded         a class="card in" data-in=false opacity=1
loaded         b class="card in" data-in=false opacity=1
count + 1      a class="card in" data-in=false opacity=1
count + 1      b class="card in" data-in=false opacity=1
details        a class="card card--open in" data-in=false opacity=1
details        b class="card card--open in" data-in=false opacity=1
~~~

[[seen]] بقت جزء من [[className]]، فأي قيمة جديدة React بيكتبها فيها [[in]]. مفيش حاجة من وراه.

**[[filter(Boolean)]]** بتشيل الـ [[false]] من المصفوفة قبل [[join]]. من غيرها هتلاقي كلاس اسمه [[false]].

**التمن:** render زيادة لكل عنصر لحظة ظهوره. مع ٦ كروت مش هتحس. مع مئات العناصر [[data-in]] أخف.` },
            { lvl: 'تطبيق', t: R`**فسّر واختار:** المصمم عايز العنوان الرئيسي يظهر بالتدريج (fade)، ومصمّم على [[opacity]]. وفريق التسويق بيراقب LCP. اعرض عليهم ٣ حلول من قياسات الدرس، ومعاهم تمن كل واحد.`, done: "جدول ٣ صفوف وتوصية واحدة.", sol: R`| الحل | بيظهر إمتى (في القياس) | LCP | من غير JS |
|---|---|---|---|
| [[Reveal]] بـ JS | ~٢٫٥ ث | العنوان مش بيتسجّل | مخفي |
| CSS من [[opacity: 0]] | ~١٫٥ ث | العنوان مش بيتسجّل | ظاهر |
| CSS حركة بس من غير إخفاء | ~١٫٥ ث | بيتسجّل | ظاهر |

**التوصية:** التالت للعنوان. الحركة موجودة، والكلام مقروء من أول لحظة، والرقم اللي التسويق بيراقبه صحيح. والـ fade ينفع لحاجة تانية جنب العنوان، زي الصورة اللي في الخلفية أو شارة صغيرة.

**الغلطة الشائعة:** تتجادل على «ثانية كتير ولا لأ» من غير رقم. شغّل [[hero.mjs]] على الصفحتين، ووريهم السطرين.` },
            { lvl: 'تحدي', t: R`**اعمل حارس:** سكربت [[hidden.mjs]] بياخد عناوين صفحات، ويفتحها على شاشة موبايل والـ JavaScript مقفول، ويقع (exit code 1) لو فيه عنوان أو فقرة أو زرار مخفي على أول شاشة. خد بالك: الـ [[opacity]] ممكن تكون على الأب.`, done: "بيقع على /js-hero وبينجح على التانيين، وبعد شبكة الأمان التلاتة ينجحوا.", sol: R`~~~js hidden.mjs
// node hidden.mjs <url>...   fails if text on the first screen is invisible before scripts run
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
let bad = 0;
for (const url of process.argv.slice(2)) {
  await page.goto(url);
  await page.waitForTimeout(1500);                    // let CSS animations finish
  const hidden = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("h1, h2, h3, p, a, button, li, img")) {
      const r = el.getBoundingClientRect();
      if (!r.width || r.top > innerHeight) continue;
      let shown = 1;                                  // opacity multiplies down the tree
      for (let n = el; n; n = n.parentElement) shown *= Number(getComputedStyle(n).opacity);
      if (shown < 0.1) out.push($__bt<$__{el.tagName.toLowerCase()}> $__{el.textContent.trim().slice(0, 40)}$__bt);
    }
    return out;
  });
  console.log(hidden.length ? "HIDDEN" : "ok    ", new URL(url).pathname, hidden.join(" | "));
  bad += hidden.length;
}
await browser.close();
process.exitCode = bad ? 1 : 0;
~~~

~~~bash
node hidden.mjs http://127.0.0.1:3418/js-hero http://127.0.0.1:3418/css-hero http://127.0.0.1:3418/slide-hero
~~~

قبل شبكة الأمان (exit code 1):

~~~text
HIDDEN /js-hero <h1> Clay classes this winter
ok     /css-hero 
ok     /slide-hero 
~~~

بعد [[@media (scripting: none)]] وبناء جديد: التلاتة [[ok]]، والـ exit code صفر.

- **ليه بنضرب الـ opacity لفوق؟** [[getComputedStyle(h1).opacity]] بترجّع [[1]] رغم إن العنوان مش باين، لأن الإخفاء على الـ [[div]] اللي حواليه. الـ opacity مش بتتورث كقيمة، بس تأثيرها بينزل على كل اللي جواها.
- **ليه شفناه يقع الأول؟** فحص عمره ما وقع قدامك ممكن يكون بيقول [[ok]] لأي حاجة.
- **الناقص:** مش بيمسك [[visibility: hidden]] ولا [[clip-path]] ولا لون نفس الخلفية. زوّد اللي مشروعك بيستخدمه.` }
          ]
        }]
    }
]);
