// تكملة تاب dotnet: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/dotnet/01.js (شرح حقول الدرس في أوله)
MORE("dotnet", [
    {
      t: "async و await",
      l: 1,
      n: "Task بدل Promise، و WhenAll، و CancellationToken اللي JS معندوش زيه",
      items: [
        {
          cmd: "Task و async",
          title: "Task و async و await: Promise بتاع C#",
          desc: R`[[Task<T>]] هو [[Promise<T>]]، و [[async]] و [[await]] نفس الكلمات بنفس المعنى. [[Task]] من غير نوع = [[Promise<void>]]. و [[Task.WhenAll]] = [[Promise.all]]، و [[Task.WhenAny]] = [[Promise.race]]، و [[Task.Delay]] = [[setTimeout]] في Promise.

الاسم بالعرف بيخلص بـ [[Async]]: [[GetUserAsync]]. وفي ASP.NET Core كل حاجة فيها I/O (داتابيز، HTTP، ملفات) async.

الفرق الكبير عن JS: .NET عنده threads حقيقية. الـ [[await]] بيرجّع الـ thread للـ pool وهو مستني، والكمالة ممكن تكمل على thread تاني. فالسيرفر بيخدم آلاف الـ requests بعدد threads قليل.`,
          example: R`using System.Diagnostics;
var sw = Stopwatch.StartNew();
var user = await GetUserAsync(1);
var orders = await GetOrdersAsync(1);
Console.WriteLine($"sequential: {sw.ElapsedMilliseconds}ms");
sw.Restart();
var userTask = GetUserAsync(1);
var ordersTask = GetOrdersAsync(1);
await Task.WhenAll(userTask, ordersTask);
Console.WriteLine($"parallel: {sw.ElapsedMilliseconds}ms -> {userTask.Result}, {ordersTask.Result.Length} orders");
static async Task<string> GetUserAsync(int id)
{
    await Task.Delay(300);
    return $"user{id}";
}
static async Task<int[]> GetOrdersAsync(int userId)
{
    await Task.Delay(500);
    return [1, 2, 3];
}`,
          try: R`اعمل 5 tasks بـ [[Task.Delay]] بأوقات مختلفة، واستنى أول واحدة تخلص بـ [[Task.WhenAny]]، واطبع الوقت. وبعدين اعمل دالة [[async Task<int> FailAsync()]] بترمي exception، وناديها من غير [[await]]: البرنامج هيقع؟ وبعدين بـ [[await]].`,
          flag: "script",
          deep: {
            why: R`السيرفر بيقضي أغلب وقته مستني: الداتابيز، و APIs تانية، والملفات. لو الـ thread فضل واقف مستني، هتحتاج thread لكل request والسيرفر هيقع بعد كام مية. الـ async بيخلي الـ thread يروح يخدم request تاني وهو مستني.`,
            how: R`الـ compiler بيحوّل الـ [[async]] method لـ state machine: بتشتغل عادي لحد أول [[await]] على حاجة لسه مخلصتش، فترجع Task للي ناداها، ولما العملية تخلص الكمالة بتتجدول على الـ thread pool.

لو فيه exception جوه الـ async method، مش بيترمي وقت النداء، بيتخزن في الـ Task وبيترمي لما تعمل [[await]]. عشان كده Task منسية من غير await = exception ضايع (زي unhandled rejection في JS، بس .NET مبيقعش البرنامج افتراضيًا).

[[.Result]] و [[.Wait()]] بيوقفوا الـ thread لحد ما الـ Task تخلص (blocking). بعد [[await Task.WhenAll]] استخدام [[.Result]] آمن لأنها خلصت خلاص. قبل كده ممنوع (sync over async، أسئلة الانترفيو).

[[async void]] ممنوعة إلا في event handlers: مفيش Task ترجع، فمحدش يقدر يستناها ولا يمسك الـ exception بتاعها، والـ exception بيوقع البروسيس.

و [[ValueTask<T>]] نسخة أخف لما النتيجة غالبًا جاهزة (cache hit)، وهتشوفها في APIs زي [[IExceptionHandler]].`,
            when: R`أي I/O: async من أول الـ controller لحد الـ DbContext («async all the way»). حسابات CPU بحتة متعملهاش async. ولو عندك كذا عملية مستقلة، ابدأهم الأول وبعدين [[await Task.WhenAll]].`,
            mistakes: R`[[async void]]. و [[.Result]] أو [[.Wait()]] في كود async. وتنسى [[await]] (warning CS4014) فالعملية تشتغل في الخلفية من غير ما حد يستناها. و [[await]] جوه [[foreach]] على ١٠٠ عنصر مستقلين (بطيء، استخدم WhenAll بحدود أو [[Parallel.ForEachAsync]]). و WhenAll على DbContext واحد: الـ DbContext مش thread-safe وبيرمي exception.`
          },
          teach: R`## البرنامج ده بيعمل إيه؟

فيه دالتين بيمثلوا نداءات بطيئة (زي داتابيز أو API): واحدة بتاخد ٣٠٠ ملي ثانية والتانية ٥٠٠. بنناديهم مرة **ورا بعض** ومرة **مع بعض**، ونقيس الوقت في الحالتين. الناتج كله حقيقي من [[dotnet run app.cs]] جوه [[docker run --rm mcr.microsoft.com/dotnet/sdk:10.0]] (SDK 10.0.401).

---

## ١. الدوال الـ async (آخر الملف)

~~~csharp app.cs
static async Task<string> GetUserAsync(int id)
{
    await Task.Delay(300);
    return $"user{id}";
}
static async Task<int[]> GetOrdersAsync(int userId)
{
    await Task.Delay(500);
    return [1, 2, 3];
}
~~~

### [[async Task<string>]]

- [[Task<string>]]: «وعد بـ string هييجي بعدين». ده [[Promise<string>]] بتاع JS بالظبط.
- [[async]]: بتسمحلك تكتب [[await]] جوه الدالة. وزي JS، بتكتب [[return "..."]] عادي والـ compiler بيلف القيمة في Task لوحده.
- [[Async]] في آخر الاسم عُرف (convention) مش إجباري: أي دالة بترجع Task اسمها بيخلص بـ Async.

### [[await Task.Delay(300)]]

- [[Task.Delay(300)]]: Task بتخلص بعد ٣٠٠ ملي ثانية. زي [[new Promise(r => setTimeout(r, 300))]].
- [[await]]: استنى الـ Task تخلص **من غير ما توقف الـ thread**. الـ thread بيرجع يخدم حاجة تانية، ولما الوقت يخلص الدالة بتكمل.

### [[return [1, 2, 3];]]

[[[1, 2, 3]]] اسمها collection expression، وبتبقى [[int[]]] لأن ده نوع الرجوع.

---

## ٢. ورا بعض

~~~csharp app.cs
using System.Diagnostics;
var sw = Stopwatch.StartNew();
var user = await GetUserAsync(1);
var orders = await GetOrdersAsync(1);
Console.WriteLine($"sequential: {sw.ElapsedMilliseconds}ms");
~~~

- [[using System.Diagnostics;]]: فيه [[Stopwatch]]. (هنا [[using]] معناها «استورد namespace»، مش [[using]] بتاعة Dispose.)
- [[Stopwatch.StartNew()]]: ساعة إيقاف بتبدأ تعد دلوقتي، و [[ElapsedMilliseconds]] الوقت اللي عدى بالملي ثانية.
- [[await]] على الأولى: **مش** هنبدأ التانية غير لما الأولى تخلص. فالوقت = ٣٠٠ + ٥٠٠.

~~~text الناتج
sequential: 806ms
~~~

ليه ٨٠٦ مش ٨٠٠ بالظبط؟ [[Task.Delay]] بيضمن «على الأقل» الوقت ده، والـ timer بتاع النظام بيزوّد كام ملي ثانية. شغلتها تاني طلعت [[807ms]].

---

## ٣. مع بعض: [[Task.WhenAll]]

~~~csharp app.cs
sw.Restart();
var userTask = GetUserAsync(1);
var ordersTask = GetOrdersAsync(1);
await Task.WhenAll(userTask, ordersTask);
Console.WriteLine($"parallel: {sw.ElapsedMilliseconds}ms -> {userTask.Result}, {ordersTask.Result.Length} orders");
~~~

- [[sw.Restart()]]: صفّر الساعة وابدأ تاني.
- [[GetUserAsync(1)]] **من غير** [[await]]: الدالة بتبدأ شغل وبترجع الـ Task فورًا. فالسطرين دول بيبدأوا العمليتين مع بعض في نفس اللحظة تقريبًا.
- [[await Task.WhenAll(...)]]: استنى لحد ما **كلهم** يخلصوا. ده [[Promise.all]].
- [[userTask.Result]]: القيمة اللي جوه الـ Task. آمنة هنا لأن الـ Task خلصت خلاص (تحت ليه بنخاف منها في غير كده).
- [[.Length]] عدد عناصر الـ array.

~~~text الناتج
parallel: 499ms -> user1, 3 orders
~~~

الوقت = **الأطول** بس (٥٠٠)، مش المجموع، لأن الانتظارين حصلوا في نفس الوقت.

| الطريقة | الكود | الوقت |
|---|---|---|
| ورا بعض | [[await A; await B;]] | ٣٠٠ + ٥٠٠ = حوالي ٨٠٦ |
| مع بعض | [[var a = A; var b = B; await Task.WhenAll(a, b);]] | الأطول = حوالي ٤٩٩ |

### الـ Task دي شكلها إيه وهي لسه شغالة؟

جرّبت أطبع نوع وحالة الـ Task قبل الـ await وبعده:

~~~csharp app.cs
var t = GetUserAsync(1);
Console.WriteLine(t.GetType().Name + " " + t.Status);
Console.WriteLine(await t);
Console.WriteLine(t.Status);
~~~

~~~text الناتج
AsyncStateMachineBox$__bt1 WaitingForActivation
user1
RanToCompletion
~~~

- [[AsyncStateMachineBox]]: الـ compiler حوّل الدالة الـ async لـ **state machine** (آلة حالات): بتشتغل لحد أول [[await]]، وتحفظ مكانها، وتكمل من نفس المكان بعدين.
- [[Status]] كانت [[WaitingForActivation]] (لسه شغالة)، وبعد الـ await بقت [[RanToCompletion]] (خلصت بنجاح). ولو رمت exception بتبقى [[Faulted]].

### ليه [[.Result]] خطر قبل ما الـ Task تخلص؟

لو الـ Task لسه مخلصتش، [[.Result]] (و [[.Wait()]]) بيوقفوا الـ thread لحد ما تخلص (blocking)، وده عكس فكرة async كلها، وفي بعض البيئات بيعمل deadlock (درس async deadlock في أسئلة الانترفيو). القاعدة: [[await]]، و [[.Result]] بس بعد [[WhenAll]].

---

## ٤. الحل: [[WhenAny]] والـ exception المنسي

### أول واحدة تخلص

~~~csharp app.cs
int[] delays = [400, 100, 300, 500, 200];
var tasks = delays.Select(async d => { await Task.Delay(d); return d; }).ToList();
var first = await Task.WhenAny(tasks);
Console.WriteLine($"first done after {sw.ElapsedMilliseconds}ms: delay {await first}");
~~~

- [[delays.Select(async d => ...)]]: لكل رقم اعمل lambda async بتستنى المدة دي وترجع الرقم. والـ lambda الـ async بترجع Task، فالناتج list من ٥ Tasks.
- [[.ToList()]] مهمة: [[Select]] كسول (lazy) ومش بينفذ غير لما حد يلف عليه. [[ToList]] بيلف فعلًا، فالـ ٥ Tasks بيبدأوا دلوقتي.
- [[Task.WhenAny(tasks)]]: استنى **أول واحدة** تخلص. ده [[Promise.race]]. بيرجع الـ Task اللي خلصت نفسها مش قيمتها، فعشان كده [[await first]] تاني جوه الـ string.

~~~text الناتج
first done after 111ms: delay 100
~~~

الباقيين لسه شغالين في الخلفية. عشان توقفهم محتاج CancellationToken (الدرس الجاي).

### exception من غير await

~~~csharp app.cs
_ = FailAsync();
Console.WriteLine("still running");
try { await FailAsync(); }
catch (InvalidOperationException ex) { Console.WriteLine($"caught: {ex.Message}"); }
static async Task<int> FailAsync()
{
    await Task.Delay(10);
    throw new InvalidOperationException("boom");
}
~~~

- [[_ = FailAsync();]]: نادي ومتستناش، و [[_ =]] (discard) معناها «أنا عارف إني مش عايز النتيجة».
- الـ exception اتخزن **جوه الـ Task**، ومحدش عمل await، فمحدش شافه والبرنامج كمّل.
- [[await FailAsync()]] جوه try: الـ exception بيترمي في سطر الـ await بالظبط، فالـ catch بيمسكه.

~~~text الناتج
still running
caught: boom
~~~

ولو كتبت [[FailAsync();]] من غير [[_ =]] ومن غير await، الـ compiler بيحذرك:

~~~text الناتج: dotnet run
/w/x4a/app.cs(1,1): warning CS4014: Because this call is not awaited, execution of the current method continues before the call is completed. Consider applying the 'await' operator to the result of the call.
~~~

---

## الخلاصة

| C# | JS |
|---|---|
| [[Task<T>]] | [[Promise<T>]] |
| [[Task]] | [[Promise<void>]] |
| [[async]] / [[await]] | نفس الكلام |
| [[Task.WhenAll]] | [[Promise.all]] |
| [[Task.WhenAny]] | [[Promise.race]] |
| [[Task.Delay(ms)]] | [[setTimeout]] في Promise |

- عايز عمليتين مستقلين أسرع؟ ابدأهم الاتنين الأول، وبعدين [[await Task.WhenAll]].
- الـ exception جوه async method بيترمي وقت الـ [[await]] مش وقت النداء. Task من غير await = exception ضايع (و CS4014).
- [[.Result]] و [[.Wait()]] بيوقفوا الـ thread، فمتستخدمهمش غير على Task خلصت.`,
          lines: [
            "للقياس.",
            "ابدأ الساعة.",
            R`استنى الأولى (300ms).`,
            R`وبعدها التانية (500ms).`,
            R`[[sequential: 811ms]] تقريبًا: المجموع.`,
            "صفّر.",
            R`ابدأ الأولى من غير [[await]]: الـ Task شغالة.`,
            "وابدأ التانية معاها.",
            R`استنى الاتنين = [[Promise.all]].`,
            R`[[parallel: 499ms]]: وقت الأطول بس. [[.Result]] آمن هنا لأنهم خلصوا.`,
            R`[[async Task<string>]] = [[async (): Promise<string>]].`,
            "بداية.",
            R`[[Task.Delay]]: انتظار من غير ما يحجز thread.`,
            R`بترجع string والـ compiler بيلفها في Task.`,
            "نهاية.",
            "دالة تانية.",
            "بداية.",
            "انتظار أطول.",
            "array.",
            "نهاية."
          ],
          sol: R`مع [[Task.WhenAny]] الوقت بيبقى قد أقصر delay (مثلًا [[first done after 101ms]] لو أقصرهم 100)، و [[WhenAny]] بيرجع الـ Task اللي خلصت نفسها، فتعمل [[await]] عليها تاني عشان تاخد قيمتها. الباقيين لسه شغالين في الخلفية، ولو عايز توقفهم محتاج CancellationToken (الدرس الجاي).

[[FailAsync()]] من غير [[await]]: البرنامج مش هيقع، والـ exception بيتخزن في الـ Task ومحدش بيشوفه (وفيه warning CS4014). مع [[await FailAsync()]] الـ exception بيترمي في السطر ده بالظبط وتقدر تمسكه بـ try/catch. وده الفرق بين async method والـ sync: الـ exception مش بيحصل وقت النداء، بيحصل وقت الـ await.`,
          solCode: R`using System.Diagnostics;
var sw = Stopwatch.StartNew();
int[] delays = [400, 100, 300, 500, 200];
var tasks = delays.Select(async d => { await Task.Delay(d); return d; }).ToList();
var first = await Task.WhenAny(tasks);
Console.WriteLine($"first done after {sw.ElapsedMilliseconds}ms: delay {await first}");
_ = FailAsync();
Console.WriteLine("still running");
try { await FailAsync(); }
catch (InvalidOperationException ex) { Console.WriteLine($"caught: {ex.Message}"); }
static async Task<int> FailAsync()
{
    await Task.Delay(10);
    throw new InvalidOperationException("boom");
}`
        },
        {
          cmd: "CancellationToken",
          title: "CancellationToken: توقف شغل async في النص (اللي JS معندوش زيه بسهولة)",
          desc: R`في JS عشان تلغي fetch محتاج [[AbortController]]. في .NET الفكرة دي في كل حتة: [[CancellationToken]] بيتبعت لأي method async كآخر parameter، ولما حد يلغي، العملية بتقف بـ [[OperationCanceledException]].

في ASP.NET Core كل request ليه token جاهز: لو المستخدم قفل الصفحة أو الـ client عمل timeout، الـ token بيتلغي. لو بعته لـ EF Core و HttpClient، الـ query التقيلة بتتلغي بدل ما تكمل على الفاضي.

و [[CancellationTokenSource]] هو اللي بيعمل الـ token ويلغيه، ممكن بعد وقت معين: [[new CancellationTokenSource(TimeSpan.FromSeconds(5))]] = timeout.`,
          example: R`using var cts = new CancellationTokenSource(TimeSpan.FromMilliseconds(250));
try
{
    await SlowReportAsync(cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("cancelled after 250ms");
}
static async Task SlowReportAsync(CancellationToken ct)
{
    for (var i = 1; i <= 10; i++)
    {
        ct.ThrowIfCancellationRequested();
        Console.WriteLine($"step {i}");
        await Task.Delay(100, ct);
    }
}`,
          try: R`خلي [[SlowReportAsync]] ترجع عدد الخطوات اللي خلصت، واعمل الإلغاء يدوي بـ [[cts.CancelAfter(350)]] بدل الـ constructor. وبعدين اعمل token تاني بيتلغي لما تدوس Ctrl+C ([[Console.CancelKeyPress]]) واربطه بالأول بـ [[CancellationTokenSource.CreateLinkedTokenSource]].`,
          flag: "script",
          deep: {
            why: R`من غير إلغاء، كل request المستخدم قفله بيفضل شغال لحد الآخر: query تقيلة، أو API بطيء، أو report. تحت الضغط ده بيضاعف الحمل على الداتابيز وقت ما هي أصلًا تعبانة. الـ token بيخلي الشغل يقف أول ما محدش محتاجه.`,
            how: R`الإلغاء تعاوني: الـ token مجرد علم. الكود لازم يفحصه ([[ThrowIfCancellationRequested]] أو [[IsCancellationRequested]]) أو يبعته لـ API بيفحصه ([[Task.Delay]] و [[ToListAsync]] و [[HttpClient.GetAsync]]). لو method مبتبعتش الـ token لحد، الإلغاء مش هيوصل.

[[OperationCanceledException]] (وابنه [[TaskCanceledException]]) هو الطريقة القياسية لإعلان الإلغاء. في ASP.NET Core لو الـ request اتلغى والـ exception طلع، الـ framework بيفهم إنه إلغاء ومش بيعامله كـ 500.

في minimal APIs أي parameter نوعه [[CancellationToken]] بياخد [[HttpContext.RequestAborted]] أوتوماتيك، ونفس الكلام في الـ controllers. و [[CreateLinkedTokenSource(a, b)]] بيعمل token بيتلغي لو أي واحد من الاتنين اتلغى (مثلًا request token + timeout خاص بيك).

[[CancellationTokenSource]] نفسه [[IDisposable]] عشان فيه timer لما تستخدم timeout.`,
            when: R`دايمًا خد [[CancellationToken ct = default]] كآخر parameter في أي method async عامة، وابعته لتحت. و timeout بـ [[CancelAfter]] على أي نداء لسيستم برّه. والـ background services بياخدوا [[stoppingToken]] بيتلغي لما التطبيق يقفل (المستوى ٣).`,
            mistakes: R`تاخد الـ token ومتبعتهوش لـ [[ToListAsync(ct)]]. وتمسك [[Exception]] عام فتبلع الإلغاء وتسجله كـ error. وتلغي في النص عملية كتابة مش atomic (نص الداتا اتحفظ): الإلغاء قبل الكتابة، أو الكتابة في transaction. وتستخدم [[CancellationToken.None]] في كل حتة عشان «أسهل».`
          },
          teach: R`## البرنامج ده بيعمل إيه؟

فيه «تقرير» بطيء من ١٠ خطوات، كل خطوة ١٠٠ ملي ثانية (يعني ثانية كاملة). بنديله **مهلة** ٢٥٠ ملي ثانية بس، ولما المهلة تخلص بيقف في النص بدل ما يكمل على الفاضي. الناتج كله حقيقي من [[dotnet run app.cs]] جوه [[docker run --rm mcr.microsoft.com/dotnet/sdk:10.0]] (SDK 10.0.401).

---

## ١. الطرفين: الـ source والـ token

الإلغاء في .NET ليه حاجتين:

| الحاجة | مين معاه | بيعمل إيه |
|---|---|---|
| [[CancellationTokenSource]] | اللي عايز يلغي | بيعمل الـ token، وبيلغيه ([[Cancel()]] أو بعد وقت) |
| [[CancellationToken]] | الشغل نفسه | بيسأل «اتلغيت؟» بس، ميقدرش يلغي |

ده زي [[AbortController]] (الـ source) و [[signal]] (الـ token) في JS.

---

## ٢. الـ source بمهلة

~~~csharp app.cs
using var cts = new CancellationTokenSource(TimeSpan.FromMilliseconds(250));
~~~

- [[cts]] اختصار CancellationTokenSource، اسم متعارف عليه.
- [[TimeSpan.FromMilliseconds(250)]]: مدة ٢٥٠ ملي ثانية. لما تبعتها للـ constructor، الـ source بيلغي نفسه لوحده بعدها (timeout).
- [[using var]]: الـ source جواه timer، فلازم يتقفل ([[Dispose]]) لما نخلص (درس exceptions و using).

---

## ٣. الشغل البطيء

~~~csharp app.cs
static async Task SlowReportAsync(CancellationToken ct)
{
    for (var i = 1; i <= 10; i++)
    {
        ct.ThrowIfCancellationRequested();
        Console.WriteLine($"step {i}");
        await Task.Delay(100, ct);
    }
}
~~~

- [[CancellationToken ct]]: الـ token بيتبعت كـ parameter، والعُرف إنه **آخر** parameter واسمه [[ct]] أو [[cancellationToken]].
- [[ct.ThrowIfCancellationRequested()]]: «لو اتلغيت، ارمي [[OperationCanceledException]] دلوقتي». بنعملها قبل كل خطوة.
- [[Task.Delay(100, ct)]]: بنبعت الـ token لـ [[Delay]] كمان، فلو الإلغاء حصل **في نص** الانتظار، الانتظار بيقف فورًا من غير ما يكمل الـ ١٠٠.

### الإلغاء تعاوني

الـ token مجرد علم (flag). محدش بيوقف الكود بالعافية: الكود نفسه لازم يفحص، أو يبعت الـ token لـ API بيفحص (زي [[Task.Delay]] و [[HttpClient]] و EF Core). لو method خدت الـ token ومبعتتهوش لحد، الإلغاء مش هيوصل.

---

## ٤. النداء والـ catch

~~~csharp app.cs
try
{
    await SlowReportAsync(cts.Token);
}
catch (OperationCanceledException)
{
    Console.WriteLine("cancelled after 250ms");
}
~~~

- [[cts.Token]]: الـ token اللي الـ source عمله.
- [[catch (OperationCanceledException)]]: من غير اسم متغير لأننا مش محتاجينه. الإلغاء في .NET بيطلع كـ exception من النوع ده.

~~~text الناتج
step 1
step 2
step 3
cancelled after 250ms
~~~

### بالتوقيت

| الوقت تقريبًا | اللي حصل |
|---|---|
| 0 | فحص: تمام، [[step 1]]، Delay لحد 100 |
| 100 | فحص: تمام، [[step 2]]، Delay لحد 200 |
| 200 | فحص: تمام، [[step 3]]، Delay لحد 300 |
| 250 | المهلة خلصت والـ Delay اتقطع في نصه |

### نوع الـ exception بالظبط

غيرت الـ catch لـ [[catch (OperationCanceledException ex)]] وطبعت [[ex.GetType().Name]]:

~~~text الناتج
cancelled after 250ms: TaskCanceledException
~~~

اللي اترمى فعلًا [[TaskCanceledException]] (من [[Task.Delay]])، وده **ابن** [[OperationCanceledException]]، فالـ catch مسكه. عشان كده بنمسك الأب: يغطي الاتنين، سواء الإلغاء جه من [[ThrowIfCancellationRequested]] أو من الـ Delay.

---

## ٥. الحل: إلغاء يدوي و Ctrl+C

~~~csharp app.cs
using var cts = new CancellationTokenSource();
cts.CancelAfter(350);
~~~

- source من غير مهلة، و [[CancelAfter(350)]] بيبدأ العداد بعدين. مفيد لما المهلة تتحدد بعد ما الـ source يتعمل.

~~~csharp app.cs
using var ctrlC = new CancellationTokenSource();
Console.CancelKeyPress += (_, e) => { e.Cancel = true; ctrlC.Cancel(); };
~~~

- source تاني هنلغيه بإيدنا.
- [[Console.CancelKeyPress]]: event (درس Func و Action) بيحصل لما تدوس Ctrl+C. بنشترك فيه بـ [[+=]].
- [[e.Cancel = true]]: «متقفلش البرنامج». من غيرها البرنامج بيتقفل فورًا ومش هنلحق نطبع.
- [[ctrlC.Cancel()]]: الغي الـ token بتاعه دلوقتي.

~~~csharp app.cs
using var linked = CancellationTokenSource.CreateLinkedTokenSource(cts.Token, ctrlC.Token);
~~~

[[CreateLinkedTokenSource]]: token تالت بيتلغي لو **أي واحد** من الاتنين اتلغى. ده نفس اللي هتعمله في API: token الـ request مربوط بمهلة بتاعتك.

~~~csharp app.cs
var done = 0;
try
{
    for (var i = 1; i <= 10; i++)
    {
        linked.Token.ThrowIfCancellationRequested();
        Console.WriteLine($"step {i}");
        await Task.Delay(100, linked.Token);
        done++;
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine($"cancelled, finished {done} steps");
}
~~~

- [[done]] برّه الـ try: لو كان جوه الـ for، الـ catch ميقدرش يشوفه.
- [[done++]] **بعد** الـ Delay: الخطوة متتحسبش غير لو انتظارها خلص.

~~~text الناتج
step 1
step 2
step 3
step 4
cancelled, finished 3 steps
~~~

[[step 4]] اتطبعت (الساعة ٣٠٠)، بس الـ Delay بتاعها اتقطع عند ٣٥٠ قبل [[done++]]، فالعدد ٣.

### Ctrl+C بجد

خليت المهلة ٥٠٠٠ عشان Ctrl+C يسبقها، وبعت للبرنامج إشارة [[SIGINT]] (هي نفسها اللي Ctrl+C بيبعتها على لينكس) بعد حوالي نص ثانية بـ [[timeout -s INT 0.6]]:

~~~text الناتج
step 1
step 2
step 3
step 4
step 5
step 6
cancelled, finished 5 steps
~~~

عدد الخطوات بيختلف حسب البرنامج قام في قد إيه، بس المهم إن البرنامج **مقفلش فجأة**: الـ handler لغى الـ token، والـ loop وقفت، والـ catch طبع.

---

## الخلاصة

- [[CancellationTokenSource]] بيلغي، و [[CancellationToken]] بيتسأل بس.
- مهلة: [[new CancellationTokenSource(TimeSpan)]] أو [[CancelAfter(ms)]].
- الشغل لازم يفحص ([[ThrowIfCancellationRequested]]) أو يبعت الـ token لتحت ([[Task.Delay(ms, ct)]]).
- الإلغاء = [[OperationCanceledException]] (أو ابنه [[TaskCanceledException]])، فامسك الأب.
- [[CreateLinkedTokenSource(a, b)]]: يتلغي لو أي واحد اتلغى.
- الـ token آخر parameter، وفي ASP.NET Core كل request ليه واحد جاهز.`,
          lines: [
            R`source بيلغي نفسه بعد 250ms، و [[using]] عشان يقفل الـ timer.`,
            "try.",
            "بداية.",
            R`ابعت الـ [[Token]] للـ method.`,
            "نهاية.",
            "الإلغاء بيطلع كـ exception.",
            "بداية.",
            R`[[cancelled after 250ms]].`,
            "نهاية.",
            R`الـ token آخر parameter بالعرف.`,
            "بداية.",
            "10 خطوات.",
            "بداية.",
            "افحص قبل كل خطوة.",
            R`[[step 1]] و [[step 2]] و [[step 3]] بس.`,
            R`وابعته كمان لـ [[Delay]] فيتلغي في نص الانتظار.`,
            "نهاية.",
            "نهاية."
          ],
          sol: R`مع [[CancelAfter(350)]] الناتج [[step 1]] لحد [[step 4]] وبعدين الإلغاء، وعدد الخطوات اللي خلصت ٣ (الرابعة بدأت واتلغت في نص الـ [[Delay]]). عشان ترجع العدد لازم تمسك الـ exception جوه الـ method أو تخزّن العداد برّه، لأن الـ exception بيقطع الـ return.

مع الـ linked token: [[using var linked = CancellationTokenSource.CreateLinkedTokenSource(cts.Token, ctrlC.Token);]] وابعت [[linked.Token]]. لو دست Ctrl+C قبل الـ timeout هيتلغي فورًا، وفي [[CancelKeyPress]] لازم [[e.Cancel = true]] عشان البرنامج ميتقفلش قبل ما تطبع. ده بالظبط اللي بتعمله في API: token الـ request مربوط بـ timeout بتاعك.`,
          solCode: R`using var cts = new CancellationTokenSource();
cts.CancelAfter(350);
using var ctrlC = new CancellationTokenSource();
Console.CancelKeyPress += (_, e) => { e.Cancel = true; ctrlC.Cancel(); };
using var linked = CancellationTokenSource.CreateLinkedTokenSource(cts.Token, ctrlC.Token);
var done = 0;
try
{
    for (var i = 1; i <= 10; i++)
    {
        linked.Token.ThrowIfCancellationRequested();
        Console.WriteLine($"step {i}");
        await Task.Delay(100, linked.Token);
        done++;
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine($"cancelled, finished {done} steps");
}`
        },
        {
          cmd: "شباك WinForms أسود و Not Responding",
          title: "الشباك اتعمل على thread غلط: SynchronizationContext العادي بيبعت الشغل للـ thread pool",
          desc: R`برنامج WinForms بيستنى إشارة من thread تاني (رسالة من process، أو timer، أو شبكة) ويفتح شباك. الشباك بيظهر **أسود**، ويندوز بيكتب عليه **Not Responding**، ومفيش أي exception. وبقية البرنامج شغال عادي.

السبب إن الشباك اتعمل على thread من الـ thread pool. والأغرب إن الكود كان بيستخدم [[SynchronizationContext]] مخصوص عشان ده ميحصلش. هنعيد العطل، ونكشفه بـ trace فيه رقم الـ thread، ونصلّحه بـ [[Control]] صاحبه الـ UI thread.`,
          example: R`static class Program
{
    [STAThread]
    static void Main()
    {
        ApplicationConfiguration.Initialize();
        var ui = new Control();
        _ = ui.Handle;
        new Thread(() => ui.BeginInvoke(ShowWindow)).Start();
        Application.Run();
    }

    static void ShowWindow() =>
        new Form { Text = $"thread {Environment.CurrentManagedThreadId}" }.Show();
}`,
          lines: [
            R`كلاس فيه البرنامج كله.`,
            R`القوس ده بيفتح الكلاس، وكل اللي جواه لحد آخر قوس تبعه.`,
            R`شرط الواجهات في ويندوز: الـ thread الرئيسي يبقى STA. من غيرها حاجات زي النسخ واللصق ونوافذ فتح الملفات بتقع.`,
            R`البرنامج بيبدأ من هنا، على الـ thread الرئيسي. ده اللي هيبقى الـ UI thread.`,
            R`القوس ده بيفتح [[Main]]: من هنا لقفلته كله شغال على الـ UI thread.`,
            R`إعدادات WinForms (الـ DPI والشكل) من ملف المشروع.`,
            R`[[Control]] فاضي مش هيظهر لحد. شغلته يبقى «عنوان» الـ UI thread.`,
            R`بنجبره يعمل الـ handle **دلوقتي وهنا**، فيبقى ملك الـ UI thread.`,
            R`thread تاني (مكانه في الحقيقي: رسالة من process أو شبكة) بيطلب فتح الشباك. [[BeginInvoke]] بترجّع الطلب للـ thread صاحب الـ handle.`,
            R`الـ message loop: بتستنى رسايل وتنفّذها، ومن غيرها مفيش شباك بيترسم.`,
            R`قفلة [[Main]]: مبنوصلهاش غير لما الـ loop تخلص، يعني البرنامج بيقفل.`,
            R`الدالة اللي بتعمل الشباك. [[=>]] عشان جسمها تعبير واحد من غير أقواس.`,
            R`العنوان فيه رقم الـ thread: طلع [[thread 1]]، يعني الرئيسي.`,
            R`قفلة الكلاس، ومعاها خلص الملف كله.`,
          ],
          try: R`في النسخة البايظة انقل سطر [[new ToolStripMenuItem]] تحت سطر [[var post = …]] وشغّلها: الشباك هيشتغل! نفس الكود بترتيب مختلف. ارجع للـ trace وشوف اسم الـ context اللي اتطبع في الحالتين.`,
          pre: [{ to: "dotnet/Task و async", why: R`الـ thread pool والـ await` }, { to: "dotnet/async deadlock", why: R`نفس الـ SynchronizationContext من ناحية تانية: لما الـ UI thread هو اللي يستنى` }],
          teach: R`## ١. القاعدة اللي اتكسرت

كل شباك في ويندوز ملك الـ thread اللي عمله. الـ thread ده لازم يفضل يلف في **message loop**: ياخد رسالة (ارسم، اتداس زرار، اتحرّك) وينفّذها. [[Application.Run]] هي الـ loop دي، وشغالة على الـ thread الرئيسي.

شباك اتعمل على thread من الـ pool: الـ thread خلّص شغله ورجع يستنى شغل تاني، ومفيش loop. ويندوز بيبعت «ارسم نفسك» ومحدش بيرد: أسود، وبعد كام ثانية Not Responding.

---

## ٢. المعمل

~~~xml Black.csproj
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>WinExe</OutputType>
    <TargetFramework>net8.0-windows</TargetFramework>
    <UseWindowsForms>true</UseWindowsForms>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
</Project>
~~~

~~~csharp Program.cs
static class Program
{
    static void Trace(string what) => File.AppendAllText("trace.txt",
        $"{what,-7} thread={Environment.CurrentManagedThreadId} pool={Thread.CurrentThread.IsThreadPoolThread}\n");

    [STAThread]
    static void Main(string[] args)
    {
        File.WriteAllText("trace.txt", "");
        ApplicationConfiguration.Initialize();
        Trace("main");
        var open = new ToolStripMenuItem("Open");
        var post = args.Contains("fixed") ? FixedPost() : BrokenPost();

        var menu = new ContextMenuStrip();
        menu.Items.Add(open);
        open.Click += (_, _) => ShowWindow();

        new Thread(() =>
        {
            Thread.Sleep(500);
            Trace("worker");
            post(ShowWindow);
        }) { IsBackground = true }.Start();

        Application.Run(new ApplicationContext());
    }

    static Action<Action> BrokenPost()
    {
        var ui = SynchronizationContext.Current ?? new WindowsFormsSynchronizationContext();
        Trace(ui.GetType().Name);
        return a => ui.Post(_ => a(), null);
    }

    static Action<Action> FixedPost()
    {
        var ui = new Control();
        _ = ui.Handle;
        return a => ui.BeginInvoke(a);
    }

    static void ShowWindow()
    {
        Trace("show");
        var form = new Form { Text = "Status Lab", Width = 360, Height = 200 };
        form.Controls.Add(new Label { Text = "Connected", AutoSize = true, Left = 20, Top = 20 });
        form.Show();
        Trace("shown");
    }
}
~~~

- **[[BrokenPost]] و [[FixedPost]]:** نفس الشغلة بطريقتين، والاختيار من سطر الأوامر.
- الـ [[worker]] بيستنى نص ثانية ويطلب الشباك، مكان الرسالة اللي كانت بتيجي من بره.
- **[[Trace]]** بتكتب في ملف: اسم الخطوة، ورقم الـ thread، وهل هو من الـ pool.

[[dotnet build -c Release]]، وبعدين:

~~~powershell check.ps1
param([string]$mode)
Add-Type -Namespace Win -Name User -MemberDefinition @'
[DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindowW(IntPtr c, string t);
[DllImport("user32.dll")] public static extern bool IsHungAppWindow(IntPtr h);
[DllImport("user32.dll")] public static extern uint GetWindowThreadProcessId(IntPtr h, out uint pid);
'@
$p = Start-Process .\bin\Release\net8.0-windows\Black.exe -ArgumentList $mode -PassThru
Start-Sleep 9
$h = [Win.User]::FindWindowW([IntPtr]::Zero, 'Status Lab')
$owner = 0
$null = [Win.User]::GetWindowThreadProcessId($h, [ref]$owner)
"window=$($h -ne [IntPtr]::Zero) mine=$($owner -eq $p.Id) hung=$([Win.User]::IsHungAppWindow($h))"
Get-Content trace.txt
Stop-Process -Id $p.Id
~~~

- **[[IsHungAppWindow]]:** نفس السؤال اللي ويندوز بيسأله قبل ما يكتب Not Responding. وثائقه بتقول إن الشباك بيتحسب معلّق لو مبيردش على رسايله لمدة ٥ ثواني، وعشان كده السكربت بيستنى ٩.
- **[[GetWindowThreadProcessId]]:** نتأكد إن الشباك ده بتاع البرنامج اللي شغّلناه، مش شباك تاني بنفس الاسم.
- **[[Stop-Process -Id $p.Id]]:** بنقفل اللي فتحناه بالرقم، مش بالاسم.

~~~text pwsh -File check.ps1 broken
window=True mine=True hung=True
main    thread=1 pool=False
SynchronizationContext thread=1 pool=False
worker  thread=5 pool=False
show    thread=6 pool=True
shown   thread=6 pool=True
~~~

~~~text pwsh -File check.ps1 fixed
window=True mine=True hung=False
main    thread=1 pool=False
worker  thread=5 pool=False
show    thread=1 pool=False
shown   thread=1 pool=False
~~~

---

## ٣. التضييق

| # | السؤال | إزاي | النتيجة |
|---|---|---|---|
| ١ | البرنامج كله معلّق ولا الشباك بس؟ | الأيقونة والقايمة بيردوا | الشباك بس، يعني الـ UI thread الأصلي سليم |
| ٢ | فيه exception مستخبي؟ | [[try/catch]] وملف لوج | مفيش |
| ٣ | مين اللي عمل الشباك؟ | سطر [[Trace]] فيه رقم الـ thread | [[thread=6 pool=True]]، والرئيسي [[1]] |
| ٤ | طب الـ [[Post]] راح هناك ليه؟ | نطبع **نوع** الـ context | [[SynchronizationContext]] مش [[WindowsFormsSynchronizationContext]] |

الخطوة ٣ بسطر واحد بتخلّص نص الموضوع. في أي عطل فيه «بيحصل أحيانًا» أو شباك مجمّد، **اطبع رقم الـ thread قبل ما تخمّن**. والملف أحسن من [[Console]]: برنامج [[WinExe]] ملوش console.

---

## ٤. السبب الحقيقي: مين غيّر الـ context؟

السطر ده شكله سليم، وموجود في إجابات كتير:

~~~csharp
var ui = SynchronizationContext.Current ?? new WindowsFormsSynchronizationContext();
~~~

النية: «هات بتاع WinForms، ولو مفيش اعمل واحد». طبعنا [[Current]] بعد كل سطر في بداية البرنامج:

~~~text
init                   current=null
menu item              current=SynchronizationContext
captured SC            current=SynchronizationContext
posted before run      thread=5 pool=True
ContextMenuStrip       current=WindowsFormsSynchronizationContext
~~~

- قبل أي حاجة: [[null]].
- بعد [[new ToolStripMenuItem("x")]] بس: بقى فيه [[SynchronizationContext]] **عادي**، الكلاس الأب.
- فـ [[??]] ملقتش [[null]]، وخدت العادي. و [[Post]] في الكلاس العادي بترمي الشغل على الـ thread pool.
- بعد أول [[ContextMenuStrip]] (وده [[Control]] حقيقي) بقى فيه الصح، بس إحنا كنا خدنا القديم خلاص.

عشان كده نقل سطر واحد بيخبّي الباج: لو المتغير اتاخد **قبل** عنصر القايمة، [[Current]] كان [[null]] و [[??]] عملت الصح:

~~~text نفس النسخة البايظة وعنصر القايمة بعد الـ capture
window=True mine=True hung=False
WindowsFormsSynchronizationContext thread=1 pool=False
show    thread=1 pool=False
~~~

كود صح أو غلط حسب ترتيب سطور مالهاش علاقة ببعض = كود هيقع في أول refactor.

---

## ٥. الحل

~~~csharp
readonly Control ui = new();
// في الـ constructor، على الـ UI thread:
_ = ui.Handle;
// من أي thread:
ui.BeginInvoke(ShowWindow);
~~~

- **[[BeginInvoke]]** من الوثائق: بتنفّذ على الـ thread اللي **الـ handle بتاع الـ control اتعمل عليه**. يعني النتيجة مربوطة بحاجة إحنا عملناها بإيدينا، مش بمين غيّر [[Current]].
- **[[_ = ui.Handle]]** مش سطر زيادة: الـ handle بيتعمل أول ما حد يطلبه. لو سبته، [[BeginInvoke]] بترمي exception لأنها مش لاقية handle. و [[_ =]] معناها «مش عايز القيمة، عايز الأثر».
- **[[BeginInvoke]] مش [[Invoke]]:** الأولى بتحط الشغل وتمشي. التانية بتستنى، ولو الـ UI thread مستني الـ worker الاتنين بيقفوا (درس [[async deadlock]]).

| البديل | ليه لأ |
|---|---|
| تاخد [[Current]] «بدري شوية» أو «متأخر شوية» | لسه معتمد على الترتيب |
| [[new WindowsFormsSynchronizationContext()]] من غير [[??]] على الـ UI thread | بيشتغل، بس محدش هيفهم بعد سنة ليه ممنوع تستخدم [[Current]] |
| [[Application.Run(form)]] على thread جديد STA لكل شباك | بيشتغل، بس بقى عندك كذا UI thread وكل بيانات مشتركة محتاجة lock |
| [[Control.CheckForIllegalCrossThreadCalls = false]] | بيسكّت التحذير ويسيب المشكلة |

---

## ٦. تتأكد وتمنعها

- **التأكيد:** [[hung=False]]، والـ trace فيه [[show]] على نفس thread الـ [[main]]. وبعدين اقفل الشباك وافتحه تاني: أول مرة لوحدها مش كفاية.
- **المنع:** سطرين في أول أي دالة بتعمل شباك (تمرين ٢)، فالغلط يبقى exception بسطره بدل شباك أسود.

## الخلاصة

| شفت | يعني |
|---|---|
| شباك أسود والبرنامج شغال | الشباك على thread من غير message loop |
| [[pool=True]] في الـ trace | اللي وصّل الشغل مبيوصّلش للـ UI thread |
| [[SynchronizationContext]] من غير [[WindowsForms]] | الكلاس العادي: [[Post]] = thread pool |
| بيشتغل لما تبدّل سطرين | معتمد على حالة عامة ([[Current]]) حد تاني بيغيّرها |`,
          deep: {
            why: R`WinForms و WPF ومعظم مكتبات الواجهات عندهم UI thread واحد. أي برنامج فيه شبكة أو process تاني هيحتاج يرجع له، والغلط هنا مبيرميش error، بيجمّد.`,
            how: R`[[SynchronizationContext]] كلاس فيه [[Post]] (ابعت وامشي) و [[Send]] (نفّذ واستنى). العادي بيعملهم من غير أي واجهة: [[Send]] على نفس الـ thread و [[Post]] على الـ pool. و [[WindowsFormsSynchronizationContext]] بيورث منه وبيبعت رسالة لشباك مستخبي على الـ UI thread. و [[Current]] قيمة لكل thread، وأي كود يقدر يغيّرها.`,
            when: R`برنامج tray من غير شباك رئيسي (زي هنا)، أو قراية خرج process بـ [[OutputDataReceived]]، أو [[RegisterWaitForSingleObject]]، أو [[System.Threading.Timer]]: كل دول بينادوك على thread من الـ pool. لو عندك form مفتوح طول الوقت، استخدم [[form.BeginInvoke]] على طول.`,
            mistakes: R`تفتكر [[??]] ضمان. وتنسى [[_ = ui.Handle]]. وتعمل الـ [[Control]] نفسه على الـ worker (الـ handle بقى هناك). وتستخدم [[async void]] من غير [[try]]. وتجرّب مرة واحدة والشباك كان متسخّن. وتشخّص من شكل الشباك بدل رقم الـ thread.`,
          },
          sol: R`اتشغّل على ويندوز 11 بـ .NET SDK 8.0.427. النسخة البايظة اتجمّدت كل مرة، والمتصلّحة ولا مرة. أرقام الـ threads (٥ و ٦) ممكن تختلف عندك، المهم [[pool=True]] ولا لأ.`,
          practice: [
            { lvl: 'سريع', t: R`**اقرا وتوقّع:** برنامج console فيه [[var plain = new SynchronizationContext();]] ونادينا [[plain.Send(…)]] و [[plain.Post(…)]] من الـ main. كل واحدة هتتنفّذ على أنهي thread؟`, done: R`توقعت، وبعدين شغّلته وطلع: Send على الـ main و Post على الـ pool.`, sol: R`~~~csharp Program.cs
var plain = new SynchronizationContext();
Console.WriteLine($"main: thread {Environment.CurrentManagedThreadId}");
using var done = new CountdownEvent(2);
void Where(string how)
{
    Console.WriteLine($"{how}: main={Environment.CurrentManagedThreadId == 1} pool={Thread.CurrentThread.IsThreadPoolThread}");
    done.Signal();
}
plain.Send(_ => Where("Send"), null);
plain.Post(_ => Where("Post"), null);
done.Wait();
~~~

~~~text dotnet run
main: thread 1
Send: main=True pool=False
Post: main=False pool=True
~~~

- ده كل اللي حصل في الدرس من غير أي واجهة: الكلاس العادي معندوش «مكان» يرجّع له الشغل.
- [[CountdownEvent]] عشان البرنامج ميخرجش قبل ما الـ [[Post]] يخلص: threads الـ pool كلها background.
- لو شفت [[SynchronizationContext]] من غير كلمة قبله في اللوج، ده معناه «مفيش context حقيقي».` },
            { lvl: 'تطبيق', t: R`**خلّي الغلط يصرّخ:** زوّد في أول [[ShowWindow]] فحص يرمي exception لو إحنا مش على الـ UI thread، وشغّل النسخة البايظة.`, done: R`بدل شباك أسود طلع [[InvalidOperationException]] فيه رقم الـ thread والسطر.`, sol: R`~~~csharp
if (Thread.CurrentThread.IsThreadPoolThread || Thread.CurrentThread.GetApartmentState() != ApartmentState.STA)
    throw new InvalidOperationException($"window on thread {Environment.CurrentManagedThreadId}, not the UI thread");
~~~

~~~text الناتج
Unhandled exception. System.InvalidOperationException: window on thread 6, not the UI thread
   at Program.ShowWindow() in Program.cs:line 47
   at Program.<>c__DisplayClass2_1.<BrokenPost>b__1(Object _) in Program.cs:line 33
   at System.Threading.QueueUserWorkItemCallbackDefaultContext$__bt1.Execute()
   at System.Threading.ThreadPoolWorkQueue.Dispatch()
~~~

- الـ stack نفسه بيحكي: [[ThreadPoolWorkQueue]] تحت، و [[BrokenPost]] في النص. ده تشخيص في ثانية بدل ساعة.
- [[STA]] شرط الواجهات في ويندوز، والـ attribute اللي اسمه [[STAThread]] فوق [[Main]] هي اللي بتحطه. threads الـ pool دايمًا MTA.
- ده فحص بيوقّع البرنامج بدري عن قصد. شباك أسود أوحش من crash واضح.` },
            { lvl: 'تطبيق', t: R`**اكشف الترتيب:** اطبع نوع [[SynchronizationContext.Current]] بعد كل سطر: [[Initialize]]، و [[new ToolStripMenuItem]]، و [[new ContextMenuStrip]]، وبعد ما [[Application.Run]] يخلص.`, done: R`عندك الأربع قيم، وعرفت أنهي سطر حط الكلاس العادي.`, sol: R`~~~csharp Program.cs
static class Program
{
    static void Trace(string what) => File.AppendAllText("trace.txt",
        $"{what,-22} thread={Environment.CurrentManagedThreadId} pool={Thread.CurrentThread.IsThreadPoolThread} current={SynchronizationContext.Current?.GetType().Name ?? "null"}\n");
    static SynchronizationContext? ui;

    [STAThread]
    static void Main()
    {
        File.WriteAllText("trace.txt", "");
        ApplicationConfiguration.Initialize(); Trace("init");
        var item = new ToolStripMenuItem("x"); Trace("menu item");
        ui = SynchronizationContext.Current ?? new WindowsFormsSynchronizationContext(); Trace("captured " + ui.GetType().Name.Replace("SynchronizationContext","SC"));
        ui.Post(_ => Trace("posted before run"), null);
        var menu = new ContextMenuStrip(); Trace("ContextMenuStrip");
        var icon = new NotifyIcon { ContextMenuStrip = menu, Icon = SystemIcons.Application, Visible = true }; Trace("NotifyIcon");
        new Thread(() => { Thread.Sleep(500); ui.Post(_ => Trace("posted from thread"), null); Thread.Sleep(500); Application.Exit(); }) { IsBackground = true }.Start();
        Application.Run(new ApplicationContext());
        icon.Dispose();
        Trace("after run");
    }
}
~~~

~~~text trace.txt
init                   thread=1 pool=False current=null
menu item              thread=1 pool=False current=SynchronizationContext
captured SC            thread=1 pool=False current=SynchronizationContext
posted before run      thread=5 pool=True current=null
ContextMenuStrip       thread=1 pool=False current=WindowsFormsSynchronizationContext
NotifyIcon             thread=1 pool=False current=WindowsFormsSynchronizationContext
posted from thread     thread=5 pool=True current=null
after run              thread=1 pool=False current=SynchronizationContext
~~~

- آخر سطر مهم زي الأول: **بعد** ما الـ loop تخلص بيرجع العادي. فأي [[Post]] وقت القفل بيروح للـ pool برضه.
- [[posted from thread]] راح الـ pool مع إن [[Current]] بقى الصح وقتها: المهم اللي خدته في المتغير، مش الموجود دلوقتي.
- الطريقة دي (اطبع الحالة بعد كل سطر) بتنفع لأي قيمة عامة حد بيغيّرها من وراك.` },
          ],
          ref: [
            { t: "Microsoft Learn: Control.BeginInvoke", url: "https://learn.microsoft.com/en-us/dotnet/api/system.windows.forms.control.begininvoke" },
            { t: "Microsoft Learn: Make thread-safe calls to controls", url: "https://learn.microsoft.com/en-us/dotnet/desktop/winforms/controls/how-to-make-thread-safe-calls" },
            { t: "Microsoft Learn: SynchronizationContext.Post", url: "https://learn.microsoft.com/en-us/dotnet/api/system.threading.synchronizationcontext.post" },
            { t: "Microsoft Learn: IsHungAppWindow", url: "https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-ishungappwindow" },
          ],
        }
      ]
    }
]);
