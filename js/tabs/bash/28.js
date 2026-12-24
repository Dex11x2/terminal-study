// تكملة تاب bash: الأقسام دي بتتضاف للتاب اللي اتعرّف في js/tabs/bash/01.js (شرح حقول الدرس في أوله)
MORE("bash", [
    {
      t: "Makefile: أوامر المشروع في مكان واحد",
      l: 3,
      projects: [
        { lvl: 'صغير', t: R`Makefile لمشروع صغير`, what: R`لمشروع Python أو Node عندك: targets [[install]] و [[test]] و [[run]] و [[clean]]، كلهم في [[.PHONY]]، و [[clean]] بيمسح [[__pycache__]] أو [[dist]]. من درس «make».`, done: R`[[make -n test]] بيطبع الأمر من غير ما يشغّله، و [[make clean]] مرتين ورا بعض مبيطلّعش error في التانية، و [[cat -A Makefile]] بيبيّن [[^I]] في أول كل سطر أمر.`, sol: R`~~~make Makefile
PY ?= python3
VENV := .venv

.PHONY: install test run clean

install:
	$(PY) -m venv --system-site-packages $(VENV)
	$(VENV)/bin/pip install -q -r requirements.txt

test:
	$(VENV)/bin/python -m pytest -q

run:
	$(VENV)/bin/python -m app

clean:
	rm -rf $(VENV) .pytest_cache
	find . -name __pycache__ -type d -prune -exec rm -rf {} +
~~~

~~~python app/greet.py
def greet(name):
    return f"hello, {name}"
~~~

~~~python app/__main__.py
from app.greet import greet

print(greet("lab"))
~~~

~~~python tests/test_greet.py
from app.greet import greet


def test_greet():
    assert greet("ali") == "hello, ali"
~~~

و [[requirements.txt]] فيه سطر comment بس لحد ما تحتاج باكدج، و [[app/__init__.py]] فاضي.

**هتشوف إيه:** [[install]] بيعمل الـ venv، و [[make -n test]] بيطبع الأمر من غير ما يشغّله، و [[test]] و [[run]] شغّالين. [[make clean]] مرتين ورا بعض الاتنين بـ 0، و [[cat -A]] بيبيّن [[^I]] (tab) في أول سطور الأوامر:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3، Python 3.12 و pytest 7.4 من apt)
$ make install && make -n test && make test && make run
python3 -m venv --system-site-packages .venv
.venv/bin/pip install -q -r requirements.txt
.venv/bin/python -m pytest -q
.venv/bin/python -m pytest -q
.                                                                        [100%]
1 passed in 0.01s
.venv/bin/python -m app
hello, lab
$ make clean; echo "exit=$?"; make clean; echo "exit=$?"; ls -A
rm -rf .venv .pytest_cache
find . -name __pycache__ -type d -prune -exec rm -rf {} +
exit=0
rm -rf .venv .pytest_cache
find . -name __pycache__ -type d -prune -exec rm -rf {} +
exit=0
Makefile
app
requirements.txt
tests
$ cat -A Makefile | sed -n "6,8p"
install:$
^I$(PY) -m venv --system-site-packages $(VENV)$
^I$(VENV)/bin/pip install -q -r requirements.txt$
~~~

**كل جزء بيعمل إيه:**
- **[[PY ?= python3]]:** على Ubuntu مفيش [[python]]، و [[?=]] بتسيبك تغيّره ([[make install PY=python3.13]]).
- **[[--system-site-packages]]:** الـ venv بيشوف الباكدجات اللي متسطّبة في النظام (هنا pytest من apt) من غير ما ينزّلها تاني. في مشروع حقيقي غالبًا هتشيلها وتحط pytest في [[requirements.txt]].
- **[[$(VENV)/bin/python]]:** كل target بيستخدم بايثون الـ venv بالمسار، فمش محتاج [[source .venv/bin/activate]]، وده مهم لأن كل سطر في الـ recipe شيل جديد أصلًا.
- **[[rm -rf]] و [[find ... -prune -exec rm -rf {} +]]:** الاتنين مبيعتبروش «مش موجود» غلطة. عشان كده [[make clean]] التانية نجحت ومفيش حاجة تمسحها.
- **[[.PHONY]]:** الأربعة أوامر مش ملفات، وكده لو حد عمل فولدر اسمه [[test]] مش هيبوّظ حاجة.
- **[[^I]] في [[cat -A]]:** make بيطلب tab في أول كل سطر أمر. لو المحرر حوّلها لمسافات هتلاقي [[missing separator]] (درس «make» في الشرح).

**الغلطة الشائعة:** تكتب [[clean]] بـ [[rm .venv -r]] أو [[rm *.pyc]] من غير [[-f]]. على مشروع نضيف [[rm]] بيفشل لأن مفيش حاجة، و make بيقف بـ Error. ده بالظبط اللي الـ DONE بيختبره بـ «مرتين ورا بعض».` },
        { lvl: 'صغير', t: R`[[make backup]] بتاريخ`, what: R`target بيعمل [[mkdir -p backups]] و [[tar -czf backups/app-$$(date +%F).tar.gz src]]، و [[KEEP ?= 7]] بيمسح الأقدم من آخر 7. من درسين «make VAR=value» و «$$ في Makefile».`, done: R`[[ls backups]] فيه ملف باسم تاريخ النهارده، و [[tar -tzf]] عليه بيعرض ملفات [[src]]، ولو فيه ٣ نسخ قديمة، [[make backup KEEP=2]] بيسيب أحدث ٢ بس.`, sol: R`~~~make Makefile
KEEP ?= 7

.PHONY: backup

backup:
	@mkdir -p backups
	tar -czf backups/app-$$(date +%F).tar.gz src
	@ls -1 backups/app-*.tar.gz | sort | head -n -$(KEEP) | xargs -r rm -v --
~~~

**هتشوف إيه:** أول تشغيلة بتعمل نسخة باسم تاريخ النهارده، و [[tar -tzf]] بيعرض ملفات [[src]]. بعد ما حطينا ٣ نسخ قديمة، [[make backup KEEP=2]] ساب أحدث اتنين بس:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ النسخ القديمة اتعملت بإيدنا بتواريخ أول ديسمبر)
$ make backup; ls backups; tar -tzf backups/app-$(date +%F).tar.gz
tar -czf backups/app-$(date +%F).tar.gz src
app-2026-12-24.tar.gz
src/
src/main.py
src/README.md
$ ls backups; make backup KEEP=2; ls backups
app-2026-12-01.tar.gz
app-2026-12-08.tar.gz
app-2026-12-15.tar.gz
app-2026-12-24.tar.gz
tar -czf backups/app-$(date +%F).tar.gz src
removed 'backups/app-2026-12-01.tar.gz'
removed 'backups/app-2026-12-08.tar.gz'
app-2026-12-15.tar.gz
app-2026-12-24.tar.gz
~~~

**كل جزء بيعمل إيه:**
- **[[$$(date +%F)]]:** [[$$]] عشان الـ [[$(...)]] توصل للشيل مش لـ make. make طبع السطر بـ [[$(date +%F)]] قبل الفك، والملف نفسه اسمه بالتاريخ.
- **[[ls -1 ... | sort]]:** الأسماء فيها التاريخ بالشكل [[YYYY-MM-DD]]، فالترتيب الأبجدي هو نفسه الترتيب بالتاريخ، الأقدم الأول.
- **[[head -n -$(KEEP)]]:** كل السطور ما عدا آخر [[KEEP]]، يعني الأقدم اللي هتتمسح. [[$(KEEP)]] بدولار واحد لأنها متغيّر make.
- **[[xargs -r rm -v --]]:** [[-r]] بيمنع [[rm]] يشتغل خالص لو مفيش حاجة تتمسح (أول تشغيلة)، و [[-v]] بيطبع كل ملف اتمسح.
- **[[@]] على [[mkdir]] و [[ls]]:** سطور «تنضيف» ملهاش لازمة في الناتج. سطر [[tar]] من غير [[@]] عشان تشوف إيه اللي اتعمل.

**الغلطة الشائعة:** ترتب بـ [[ls -t]] (وقت التعديل). لو نسخة قديمة اتنسخت من سيرفر تاني أو اتلمست بـ [[touch]]، وقتها بيبقى جديد وهي قديمة، فتتمسح نسخة أحدث منها. الاسم بالتاريخ ثابت مهما حصل للملف.` },
        { lvl: 'متوسط', t: R`Makefile لـ stack بـ docker compose`, what: R`[[ENV ?= dev]] بيختار [[compose.$(ENV).yml]]، و targets [[up]] و [[down]] و [[logs]] و [[shell]] و [[migrate]] (لوب على [[db/migrations/*.sql]] بـ [[$$f]] و [[ON_ERROR_STOP=1]] و [[|| exit 1]])، و [[make help]] هو الافتراضي. من دروس الوحدة كلها.`, done: R`[[make]] لوحدها بتعرض القايمة، و [[make -n up ENV=prod]] بيطبع [[compose.prod.yml]]، و migration فيها غلطة بتوقف اللوب و [[echo $?]] بيطبع 2، والـ migrations اللي بعدها متنفّذتش.`, sol: R`~~~make Makefile
ENV ?= dev
TX ?= -1
COMPOSE := docker compose -f compose.$(ENV).yml
PSQL := $(COMPOSE) exec -T postgres psql -q $(TX) -v ON_ERROR_STOP=1 -U app -d appdb

.DEFAULT_GOAL := help
.PHONY: help up down logs shell migrate

help: ## this list
	@grep -hE '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-9s %s\n", $$1, $$2}'

up: ## start the stack (ENV=dev or ENV=prod)
	$(COMPOSE) up -d

down: ## stop the stack and remove its containers
	$(COMPOSE) down

logs: ## follow the app logs
	$(COMPOSE) logs -f --tail=100 app

shell: ## open a shell inside the app container
	$(COMPOSE) exec app sh

migrate: ## apply db/migrations/*.sql in order, each file all-or-nothing
	@for f in db/migrations/*.sql; do echo "--> $$f"; $(PSQL) -f /dev/stdin < $$f || exit 1; done
~~~

~~~yaml compose.dev.yml
name: shop-dev
services:
  app:
    build: ./app
    env_file: .env
    environment: { APP_ENV: dev }
  postgres:
    build: ./pg
~~~

[[compose.prod.yml]] نفس الشكل باسم [[shop-prod]] و [[restart: unless-stopped]]. الـ [[app]] و [[pg]] و [[db/migrations]] هما نفس اللي في أمثلة الدروس: [[003_bad.sql]] فيه سطر سليم بيزوّد عمود [[status]]، وبعده سطر على جدول اسمه غلط [[orderz]].

**هتشوف إيه:** [[make]] لوحدها بتعرض القايمة، و [[-n]] بيبيّن [[compose.prod.yml]]. الـ migration الغلط وقف اللوب بـ 2، و [[004_index.sql]] متنفذش (مفيش [[orders_user_idx]] في [[\di]])، وعمود [[status]] مش موجود رغم إن أول سطر في الملف كان سليم:

~~~text اتشغّل فعلًا (ubuntu:24.04، Docker جوه الكونتينر، Compose 2.40، postgres 17 على alpine)
$ make; make -n up ENV=prod; make -n shell
  help      this list
  up        start the stack (ENV=dev or ENV=prod)
  down      stop the stack and remove its containers
  logs      follow the app logs
  shell     open a shell inside the app container
  migrate   apply db/migrations/*.sql in order, each file all-or-nothing
docker compose -f compose.prod.yml up -d
docker compose -f compose.dev.yml exec app sh
$ make up
docker compose -f compose.dev.yml up -d
$ make migrate; echo "exit=$?"
--> db/migrations/001_users.sql
--> db/migrations/002_orders.sql
--> db/migrations/003_bad.sql
psql:/dev/stdin:2: ERROR:  relation "orderz" does not exist
make: *** [Makefile:25: migrate] Error 1
exit=2
$ docker compose -f compose.dev.yml exec -T postgres psql -U app -d appdb -c "\d orders" -c "\di"
                                Table "public.orders"
 Column  |     Type      | Collation | Nullable |              Default               
---------+---------------+-----------+----------+------------------------------------
 id      | integer       |           | not null | nextval('orders_id_seq'::regclass)
 user_id | integer       |           | not null | 
 total   | numeric(10,2) |           | not null | 
Indexes:
    "orders_pkey" PRIMARY KEY, btree (id)
Foreign-key constraints:
    "orders_user_id_fkey" FOREIGN KEY (user_id) REFERENCES users(id)

                 List of relations
 Schema |      Name       | Type  | Owner | Table  
--------+-----------------+-------+-------+--------
 public | orders_pkey     | index | app   | orders
 public | users_email_key | index | app   | users
 public | users_pkey      | index | app   | users
(3 rows)
~~~

**كل جزء بيعمل إيه:**
- **[[COMPOSE := docker compose -f compose.$(ENV).yml]]:** متغيّر واحد بيتفك في كل target. [[ENV=prod]] بيغيّر الملف في كل الأوامر مرة واحدة.
- **[[for ... || exit 1]]:** من غير [[|| exit 1]]، اللوب كان هيكمّل للـ migration اللي بعدها، والـ exit code هيبقى بتاع آخر ملف بس.
- **[[ON_ERROR_STOP=1]]:** بيخلّي psql يقف عند أول سطر غلط ويخرج بكود مش صفر. من غيرها بيكمّل للسطر اللي بعده (حسب توثيق psql، متجرّبش هنا).
- **[[-1]] (single transaction):** psql بيلف الملف كله في transaction. السطر الغلط عمل rollback للملف كله، فعمود [[status]] اتلغى معاه.
- **[[-T]] في [[exec]]:** من غير tty، عشان الـ [[< $$f]] يوصل لـ psql.
- **[[make -n shell]]:** [[shell]] أمر تفاعلي ([[exec app sh]] من غير [[-T]])، فجرّبناه بـ [[-n]] بس في المعمل.

**اللي حصل من غير [[-1]]:** نفس الـ migrations على داتابيز جديدة، بـ [[TX=]]:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ make down و make up قبلها عشان داتابيز فاضية)
$ make migrate TX=; echo "exit=$?"; docker compose -f compose.dev.yml exec -T postgres psql -U app -d appdb -c "\d orders"
--> db/migrations/001_users.sql
--> db/migrations/002_orders.sql
--> db/migrations/003_bad.sql
psql:/dev/stdin:2: ERROR:  relation "orderz" does not exist
make: *** [Makefile:25: migrate] Error 1
exit=2
                                Table "public.orders"
 Column  |     Type      | Collation | Nullable |              Default               
---------+---------------+-----------+----------+------------------------------------
 id      | integer       |           | not null | nextval('orders_id_seq'::regclass)
 user_id | integer       |           | not null | 
 total   | numeric(10,2) |           | not null | 
 status  | text          |           | not null | 'new'::text
Indexes:
    "orders_pkey" PRIMARY KEY, btree (id)
Foreign-key constraints:
    "orders_user_id_fkey" FOREIGN KEY (user_id) REFERENCES users(id)
~~~

اللوب وقف بنفس الشكل، بس عمود [[status]] **اتضاف**: نص الملف اتنفذ ونصه لأ. لو صلّحت [[orderz]] وشغّلت الملف تاني، أول سطر هيحاول يزوّد عمود موجود أصلًا. ده سبب [[-1]].` },
        { lvl: 'متوسط', t: R`Makefile بيرفض الحاجات الخطيرة`, what: R`[[deploy]] محتاج [[TAG]]، ولو [[ENV=prod]] محتاج كمان [[CONFIRM=yes]]، وأي توكن في الأوامر جاي من [[.env]] وقدامه [[@]] عشان ميتطبعش. من دروس «make VAR=value» و «$$ في Makefile».`, done: R`[[make deploy ENV=prod TAG=v1]] من غير [[CONFIRM]] بيقف برسالة واضحة و [[echo $?]] بيطبع 2، ومعاها بيكمّل. و [[make deploy ... 2>&1 | grep -c TOKEN_VALUE]] بيطبع 0.`, sol: R`~~~make Makefile
ENV ?= dev

.PHONY: deploy

deploy:
	@test -n "$(TAG)" || { echo "TAG is required: make deploy TAG=v1.2" >&2; exit 1; }
	@if [ "$(ENV)" = prod ] && [ "$(CONFIRM)" != yes ]; then echo "ENV=prod needs CONFIRM=yes" >&2; exit 1; fi
	@echo "deploying $(TAG) to $(ENV)"
	@. ./.env && curl -fsS -X POST -H "Authorization: Bearer $$DEPLOY_TOKEN" "http://127.0.0.1:8081/deploy?tag=$(TAG)&env=$(ENV)"
~~~

[[.env]] (صلاحيته 600 ومش في git) فيه سطر [[DEPLOY_TOKEN=...]]، و [[deploy-server.py]] API وهمي على 8081 بيقبل الطلب بس لو التوكن صح.

**هتشوف إيه:** من غير [[TAG]] بيقف، و [[ENV=prod]] من غير [[CONFIRM=yes]] بيقف برسالة و 2، ومعاها بيكمّل والسيرفر بيرد. و [[grep -c TOKEN_VALUE]] على كل الناتج = 0:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3، deploy-server.py على 127.0.0.1:8081)
$ make deploy; echo "exit=$?"
TAG is required: make deploy TAG=v1.2
make: *** [Makefile:6: deploy] Error 1
exit=2
$ make deploy ENV=prod TAG=v1; echo "exit=$?"
ENV=prod needs CONFIRM=yes
make: *** [Makefile:7: deploy] Error 1
exit=2
$ make deploy ENV=prod TAG=v1 CONFIRM=yes; echo "exit=$?"
deploying v1 to prod
deployed v1 to prod
exit=0
$ make deploy ENV=prod TAG=v1 CONFIRM=yes 2>&1 | grep -c TOKEN_VALUE
0
~~~

**كل جزء بيعمل إيه:**
- **أول سطرين:** كل فحص بيطلع برسالة فيها التصليح ([[make deploy TAG=v1.2]] و [[CONFIRM=yes]]) و [[exit 1]]، فـ make بيقف قبل ما يوصل للـ curl.
- **[[if [ "$(ENV)" = prod ] && [ "$(CONFIRM)" != yes ]]]:** التأكيد مطلوب على prod بس، فـ dev سريع.
- **[[. ./.env]] و [[$$DEPLOY_TOKEN]]:** التوكن بيتقري جوه الشيل وقت التشغيل. make بيشوف [[$DEPLOY_TOKEN]] كنص بس، فحتى [[make -n]] مبيطبعش قيمته.
- **[[@]] على كل السطور:** make مبيطبعش الأوامر، فالـ curl بالـ header مبيظهرش في لوجات الـ CI.
- **[[curl -fsS]]:** [[-f]] عشان 401 من السيرفر يبقى فشل والـ exit code يبقى مش صفر.

**الغلطة الشائعة:** [[include .env]] وتستخدم [[$(DEPLOY_TOKEN)]] كمتغيّر make. ساعتها make بيفك التوكن **قبل** ما يطبع السطر:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ Makefile.leaky فيه include .env والسطر من غير @)
$ make -f Makefile.leaky deploy ENV=dev TAG=v1 2>&1 | grep -c TOKEN_VALUE; make -n deploy ENV=prod TAG=v1 CONFIRM=yes | grep -c TOKEN_VALUE; make -n -f Makefile.leaky deploy ENV=dev TAG=v1 | grep -o "Bearer [A-Za-z_0-9]*"
1
0
Bearer TOKEN_VALUE_lab_7f3a
~~~

النسخة دي سرّبت التوكن في الناتج العادي (1)، والنسخة الصح مسرّبتوش حتى مع [[-n]] (0)، و [[make -n]] على النسخة دي بيطبع التوكن بالحرف. و [[@]] مكانتش هتنقذها: [[-n]] بيطبع سطور [[@]] كمان.` },
        { lvl: 'كبير', t: R`Makefile + سكربتات متينة`, what: R`الـ Makefile بيبقى واجهة رفيعة: كل target بينادي سكربت في [[scripts/]] أوله [[set -euo pipefail]] وبيكتب سطر بالوقت في [[logs/make.log]]. و [[make check]] بيعمل [[bash -n]] على كل السكربتات، و [[make ci]] = [[check]] + [[test]]، و [[make help]] الافتراضي. من الوحدة دي ومن وحدة «سكربتات السيرفر» ومن درس «مشروع — set -euo pipefail».`, done: R`سكربت فيه syntax error بيخلّي [[make check]] يفشل و [[echo $?]] يطبع 2 ومعاه اسم الملف. [[make ci]] على مشروع سليم بيرجّع 0. و [[logs/make.log]] فيه سطر لكل تشغيل بالوقت والـ target والنتيجة، وتشغيل [[make ci]] مرتين ورا بعض بيطلّع نفس النتيجة.`, ext: R`زوّد [[make doctor]] بيفحص إن docker و git والنسخ المطلوبة موجودين قبل أي حاجة، وشغّل [[make ci]] في GitHub Actions بنفس الأمر بالظبط اللي بتشغّله على جهازك.`, sol: R`~~~make Makefile
.DEFAULT_GOAL := help
.PHONY: help check test ci

help: ## this list
	@grep -hE '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-7s %s\n", $$1, $$2}'

check: ## bash -n on every script in scripts/
	@scripts/run.sh check scripts/check.sh

test: ## run the tests
	@scripts/run.sh test scripts/test.sh

ci: check test ## check, then test (the same command CI runs)
~~~

~~~bash scripts/run.sh
#!/usr/bin/env bash
# run.sh TARGET COMMAND...: run COMMAND, add "date time TARGET result" to logs/make.log, exit with COMMAND's code
set -uo pipefail
target=$1; shift
mkdir -p logs
"$@"; rc=$?
if (( rc == 0 )); then r=ok; else r="FAIL($rc)"; fi
echo "$(date '+%F %T') $target $r" >> logs/make.log
exit "$rc"
~~~

~~~bash scripts/check.sh
#!/usr/bin/env bash
# check.sh: bash -n (syntax only, nothing runs) on every scripts/*.sh; name every broken file
set -euo pipefail
fail=0
files=(scripts/*.sh)
for f in "$__{files[@]}"; do
  bash -n "$f" || { echo "syntax error in $f" >&2; fail=1; }
done
(( fail == 0 )) && echo "check: $__{#files[@]} scripts ok"
exit "$fail"
~~~

~~~bash scripts/test.sh
#!/usr/bin/env bash
# test.sh: run scripts/slug.sh on known inputs; any mismatch fails the run
set -euo pipefail
n=0
expect() { local got; got=$(scripts/slug.sh "$1"); [[ $got == "$2" ]] || { echo "FAIL: slug '$1' gave '$got', want '$2'" >&2; exit 1; }; n=$((n + 1)); }
expect "Hello Big World" hello-big-world
expect "  spaces  around " spaces-around
expect "Make & Bash!" make-bash
echo "test: $n passed"
~~~

~~~bash scripts/slug.sh
#!/usr/bin/env bash
# slug.sh TEXT: "Hello Big World" -> hello-big-world
set -euo pipefail
s=$__{1,,}
s=$(printf '%s' "$s" | tr -cs 'a-z0-9' '-')
s=$__{s#-}; s=$__{s%-}
printf '%s\n' "$s"
~~~

**هتشوف إيه:** [[make]] بتعرض الأوامر. [[make ci]] مرتين بنفس النتيجة و 0. سكربت فيه [[if]] من غير [[fi]] خلّى [[make check]] يفشل باسم الملف و 2. وبعد ما شلناه رجع 0، و [[logs/make.log]] فيه سطر لكل تشغيل:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ shellcheck نضيف على السكربتات الأربعة في أول المعمل)
$ shellcheck /labs/u29/proj/p4/scripts/*.sh && echo "shellcheck: clean"
shellcheck: clean
$ make
  help    this list
  check   bash -n on every script in scripts/
  test    run the tests
  ci      check, then test (the same command CI runs)
$ make ci; echo "exit=$?"; make ci; echo "exit=$?"
check: 4 scripts ok
test: 3 passed
exit=0
check: 4 scripts ok
test: 3 passed
exit=0
$ make check; echo "exit=$?"
scripts/broken.sh: line 4: syntax error: unexpected end of file
syntax error in scripts/broken.sh
make: *** [Makefile:8: check] Error 1
exit=2
$ make ci; echo "exit=$?"; cat logs/make.log
check: 4 scripts ok
test: 3 passed
exit=0
2026-12-24 00:43:46 check ok
2026-12-24 00:43:46 test ok
2026-12-24 00:43:46 check ok
2026-12-24 00:43:46 test ok
2026-12-24 00:43:46 check FAIL(1)
2026-12-24 00:43:46 check ok
2026-12-24 00:43:46 test ok
~~~

**التصميم وليه:**
- **الـ Makefile واجهة بس:** كل target سطر واحد بينادي سكربت. المنطق في bash عادي تقدر تشغّله وتختبره من غير make، و [[shellcheck]] بيقراه.
- **[[run.sh]]:** غلاف واحد بيشغّل أي أمر ويكتب السطر في اللوج ويرجّع نفس الـ exit code. من غير [[set -e]] عشان لو الأمر فشل يكمّل يكتب [[FAIL(1)]] قبل ما يخرج.
- **[[bash -n]]:** بيقرا السكربت ويتأكد من الـ syntax من غير ما ينفذ ولا سطر. سكربت بيمسح حاجات مش هيمسح حاجة وهو بيتفحص.
- **[[check.sh]] بيكمّل على كل الملفات:** بيجمع الفشل في [[fail]] بدل ما يقف عند أول ملف، فتشوف كل الملفات البايظة مرة واحدة.
- **[[ci: check test]]:** نفس الأمر في الـ CI وعلى جهازك. لو [[check]] فشل، [[test]] مبيشتغلش.
- **اللوج:** الوقت والـ target والنتيجة. لما حاجة تقع الصبح بتعرف آخر مرة نجحت كانت إمتى.

**الغلطة الشائعة:** تكتب منطق طويل جوه الـ Makefile نفسه (لوبات بـ [[\]] و [[$$]] في كل حتة). صعب تقراه، وصعب تختبره، و shellcheck مبيشوفهوش. لما الـ recipe يعدّي ٣ سطور، انقله لسكربت.` },
        { lvl: 'فكرة', t: R`Makefile لجهازك انت`, what: R`فولدر [[~/dotfiles]] فيه Makefile: [[make install]] بيعمل [[ln -sfn]] لملفات الإعدادات بتاعتك (bashrc، gitconfig...) وبياخد نسخة من أي ملف موجود قبل كده، و [[make update]] و [[make doctor]] بالشكل اللي تحبه. انت اللي تختار الـ targets.`, done: R`[[make -C ~/dotfiles install]] على جهاز جديد بيجهّز إعداداتك في أمر واحد، وتشغيله مرة تانية مبيغيّرش حاجة، و [[make]] لوحدها بتشرح كل target.`, ext: R`خليه يشتغل على لينكس والماك (اكتشف [[uname]] في الـ Makefile)، وحط الفولدر على GitHub عشان أي جهاز جديد يبقى جاهز في دقيقة.`, sol: R`~~~make ~/dotfiles/Makefile
DOT := $(abspath $(dir $(lastword $(MAKEFILE_LIST))))
FILES := bashrc gitconfig inputrc

.DEFAULT_GOAL := help
.PHONY: help install doctor update

help: ## this list
	@grep -hE '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-8s %s\n", $$1, $$2}'

install: ## link each file to ~/.NAME; a real file already there is kept as ~/.NAME.before-dotfiles
	@for f in $(FILES); do \
	  t="$$HOME/.$$f"; \
	  if [ "$$(readlink "$$t")" = "$(DOT)/$$f" ]; then echo "ok      $$t"; continue; fi; \
	  if [ -e "$$t" ] && [ ! -L "$$t" ] && [ ! -e "$$t.before-dotfiles" ]; then mv "$$t" "$$t.before-dotfiles"; echo "saved   $$t.before-dotfiles"; fi; \
	  ln -sfn "$(DOT)/$$f" "$$t"; echo "linked  $$t"; \
	done

doctor: ## show what is linked and what is not
	@for f in $(FILES); do t="$$HOME/.$$f"; if [ "$$(readlink "$$t")" = "$(DOT)/$$f" ]; then echo "ok      $$t"; else echo "MISSING $$t"; fi; done

update: ## pull the newest dotfiles, then install
	git -C $(DOT) pull --ff-only
	$(MAKE) -C $(DOT) install
~~~

جنبه ملفات [[bashrc]] و [[gitconfig]] و [[inputrc]] بتوعك. في المعمل جرّبناه على HOME وهمي ([[~/lab/p5/home]]) فيه [[.bashrc]] قديم جاي مع الجهاز:

**هتشوف إيه:** [[make]] لوحدها بتشرح الأوامر. [[install]] حفظ [[.bashrc]] القديم و عمل ٣ لينكات. التشغيلة التانية [[ok]] للتلاتة ومغيّرتش حاجة، والملف القديم لسه موجود:

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ HOME متغيّر لفولدر تجربة)
$ make -C /home/ali/lab/p5/dotfiles; make -C /home/ali/lab/p5/dotfiles install; ls -lA ~ | awk "NR > 1 {print \$1, \$9, \$10, \$11}"
make: Entering directory '/home/ali/lab/p5/dotfiles'
  help     this list
  install  link each file to ~/.NAME; a real file already there is kept as ~/.NAME.before-dotfiles
  doctor   show what is linked and what is not
  update   pull the newest dotfiles, then install
make: Leaving directory '/home/ali/lab/p5/dotfiles'
make: Entering directory '/home/ali/lab/p5/dotfiles'
saved   /home/ali/lab/p5/home/.bashrc.before-dotfiles
linked  /home/ali/lab/p5/home/.bashrc
linked  /home/ali/lab/p5/home/.gitconfig
linked  /home/ali/lab/p5/home/.inputrc
make: Leaving directory '/home/ali/lab/p5/dotfiles'
lrwxrwxrwx .bashrc -> /home/ali/lab/p5/dotfiles/bashrc
-rw-r--r-- .bashrc.before-dotfiles  
lrwxrwxrwx .gitconfig -> /home/ali/lab/p5/dotfiles/gitconfig
lrwxrwxrwx .inputrc -> /home/ali/lab/p5/dotfiles/inputrc
$ make -C /home/ali/lab/p5/dotfiles install; make -C /home/ali/lab/p5/dotfiles doctor; cat ~/.bashrc.before-dotfiles
make: Entering directory '/home/ali/lab/p5/dotfiles'
ok      /home/ali/lab/p5/home/.bashrc
ok      /home/ali/lab/p5/home/.gitconfig
ok      /home/ali/lab/p5/home/.inputrc
make: Leaving directory '/home/ali/lab/p5/dotfiles'
make: Entering directory '/home/ali/lab/p5/dotfiles'
ok      /home/ali/lab/p5/home/.bashrc
ok      /home/ali/lab/p5/home/.gitconfig
ok      /home/ali/lab/p5/home/.inputrc
make: Leaving directory '/home/ali/lab/p5/dotfiles'
# the old bashrc that came with the machine
~~~

**التصميم وليه:**
- **[[DOT := $(abspath $(dir $(lastword $(MAKEFILE_LIST))))]]:** مسار فولدر الـ Makefile نفسه، فاللينكات صح سواء شغّلته من جوه الفولدر أو بـ [[make -C]].
- **أول [[if]] في اللوب:** لو اللينك موجود وبيشاور على المكان الصح، [[ok]] ويكمّل. ده اللي بيخلّي التشغيلة التانية متعملش حاجة.
- **التاني:** ملف حقيقي (مش لينك) موجود ومفيش نسخة قبل كده، فبيتنقل لـ [[.NAME.before-dotfiles]]. كده مفيش إعداد بيضيع.
- **[[ln -sfn]]:** [[-f]] يبدّل أي لينك قديم، و [[-n]] ميدخلش جوه اللينك لو كان بيشاور على فولدر (حسب man ln).
- **[[update]] بـ [[$(MAKE)]]:** بينادي make تاني بنفس النسخة والخيارات. ([[update]] محتاج remote على GitHub، فمجرّبناهوش في المعمل.)

**ابني بتاعك:** ابدأ بالملفات اللي بتعدّلها فعلًا على كل جهاز جديد، وزوّد [[FILES]] واحد واحد. الأوامر اللي ممكن تضيفها: [[make packages]] بيسطّب الأدوات اللي بتستخدمها، و [[make doctor]] يشيك على النسخ. قبل ما تشغّل [[install]] على جهازك الحقيقي، جرّبه بـ [[HOME=$(mktemp -d) make install]] زي المعمل، وبص على اللي اتعمل.` },
      ],
      n: "ملف واحد فيه كل أوامر المشروع، وأي حد يكتب make help يعرفها",
      items: [
        {
          cmd: "make",
          title: "أوامر المشروع كلها في أسامي قصيرة",
          desc: R`[[Makefile]] في فولدر المشروع بيعرّف targets: اسم، ونقطتين، وتحته الأوامر. فبدل ما تفتكر [[docker compose logs -f --tail=100 app]] تكتب [[make logs]]. وأهم قاعدة: سطور الأوامر لازم تبدأ بـ Tab حقيقي مش مسافات، وإلا هيطلع «missing separator».`,
          example: R`COMPOSE := docker compose

.PHONY: up down logs build

up:
	$(COMPOSE) up -d

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f --tail=100 app

build:
	$(COMPOSE) build app
# من الترمنال:  make build && make up && make logs`,
          try: "اعمل Makefile فيه target اسمه hello بيعمل [[date]]، وشغّله بـ [[make hello]]، وبعدين حط مسافات بدل الـ Tab وشوف الـ error.",
          practice: [
            { lvl: 'سريع', t: R`اعمل Makefile فيه target اسمه [[hello]] الأول وتحته [[clean]]، وشغّل [[make]] لوحدها، وبعدين [[make nope]].`, done: R`[[make]] لوحدها شغّلت [[hello]] (أول target في الملف)، و [[make nope]] طبعت [[make: *** No rule to make target 'nope'.  Stop.]] و [[echo $?]] بعدها طبع 2.`, sol: R`~~~make Makefile
hello:
	@echo "hello from make"

clean:
	rm -f *.tmp
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3)
$ make; make nope; echo "exit=$?"
hello from make
make: *** No rule to make target 'nope'.  Stop.
exit=2
~~~

**ليه كده:**
- [[make]] من غير اسم بيشغّل أول target في الملف (اسمه «الـ default goal»). [[hello]] الأول، فهو اللي اتنفذ، و [[clean]] متلمسش.
- [[@]] قبل [[echo]] بيمنع make يطبع الأمر نفسه قبل ما يشغّله، فطلع الناتج بس.
- [[make nope]]: مفيش target بالاسم ده ولا ملف بيه، فـ make وقف بـ [[No rule to make target]].
- الـ exit code 2: ده كود make نفسه لأي فشل (target مش موجود، أو أمر في الـ recipe فشل). مش كود الأمر اللي فشل.

**الغلطة الشائعة:** تحط [[clean]] أو [[deploy]] أول target في الملف. أي حد يكتب [[make]] لوحدها عشان «يشوف» هيمسح أو يرفع. خلّي أول target حاجة آمنة ([[help]] في آخر درس في الوحدة).` },
            { lvl: 'تطبيق', t: R`في فولدر مشروع اعمل ملف فاضي اسمه [[test]] بـ [[touch test]]، وفي الـ Makefile target اسمه [[test]] بيطبع «running tests». شغّل [[make test]]، وبعدين زوّد [[.PHONY: test]] وشغّله تاني.`, done: R`من غير [[.PHONY]] طبع [[make: 'test' is up to date.]] ومنفّذش حاجة (لأن فيه ملف بنفس الاسم)، وبعد [[.PHONY: test]] طبع «running tests».`, sol: R`~~~make Makefile (الأول)
test:
	@echo "running tests"
~~~

~~~make Makefile (بعد .PHONY)
.PHONY: test

test:
	@echo "running tests"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ في الفولدر ملف فاضي اسمه test)
$ ls; make test
Makefile
test
make: 'test' is up to date.
$ head -1 Makefile; make test
.PHONY: test
running tests
~~~

**ليه كده:**
- make أصلًا أداة بتبني **ملفات**: target اسمه [[test]] معناه «الملف test». الملف موجود ومالوش dependencies أحدث منه، فـ make قال [[is up to date]] ومشغّلش الأمر.
- [[.PHONY: test]] بيقول لـ make إن [[test]] اسم أمر مش ملف، فبيشغّله كل مرة مهما كان في الفولدر.

**الغلطة الشائعة:** الـ Makefile شغّال شهور، وبعدين حد يعمل فولدر اسمه [[test]] أو [[build]] أو [[docs]] (أسماء فولدرات عادية جدًا)، والـ target يبطّل يشتغل في صمت. حط كل target مش بيعمل ملف في [[.PHONY]] من الأول.` },
            { lvl: 'تحدي', t: R`target اسمه [[ci]] بيعتمد على [[lint]] و [[test]] ([[ci: lint test]])، وخلّي [[lint]] يفشل بـ [[false]]. شغّل [[make ci]]، وشوف [[make -n ci]] قبل ما تصلّح.`, done: R`[[make ci]] وقف عند [[lint]] بسطر زي [[make: *** [Makefile:3: lint] Error 1]] ومشغّلش [[test]]، و [[echo $?]] طبع 2. و [[make -n ci]] بيطبع الأوامر من غير ما ينفّذها، وبعد ما تصلّح [[lint]] الاتنين بيشتغلوا ورا بعض.`, sol: R`~~~make Makefile
.PHONY: ci lint test

lint:
	false

test:
	@echo "running tests"

ci: lint test
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ آخر أمر بعد ما lint بقى @echo "lint ok")
$ make ci; echo "exit=$?"
false
make: *** [Makefile:4: lint] Error 1
exit=2
$ make -n ci
false
echo "running tests"
$ make ci; echo "exit=$?"
lint ok
running tests
exit=0
~~~

**ليه كده:**
- [[ci: lint test]]: الـ [[ci]] نفسه مالوش أوامر، بس قبل ما يخلص لازم [[lint]] و [[test]] يخلصوا بالترتيب.
- [[false]] رجّع 1، فـ make طبع [[Makefile:4: lint] Error 1]] (السطر ٤ عشان سطر [[.PHONY]] والسطر الفاضي فوقه)، ووقف كله. [[test]] متنفذش، والـ exit code 2.
- [[make -n ci]]: بيطبع الأوامر اللي **كان هيشغّلها** بالترتيب من غير ما يشغّل ولا واحد. لاحظ إنه طبع [[echo "running tests"]] كمان مع إن [[@]] قدامه: [[-n]] بيطبع كل حاجة.
- بعد التصليح: الاتنين اشتغلوا ورا بعض والـ exit code 0.

**الغلطة الشائعة:** تفتكر إن [[make -n]] آمن لأي Makefile. هو مش بيشغّل الـ recipes، بس أي [[$(shell ...)]] في تعريف متغيّر بيتنفذ وهو بيقرا الملف:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ أول سطر في الـ Makefile: X := $(shell date > shell-ran.txt))
$ make -n all; ls
echo "recipe ran" > recipe-ran.txt
Makefile
shell-ran.txt
~~~

الـ recipe متنفذش ([[recipe-ran.txt]] مش موجود)، بس [[shell-ran.txt]] اتعمل. و [[-n]] بيطبع سطور [[@]] كمان، يعني لو فيها توكن مكتوب جوه الـ Makefile هيظهر (المشروع التالت في الوحدة دي بيثبت ده).` },
          ],
          flag: "script",
          mac: ["both", "make بييجي مع [[xcode-select --install]]، بس نسخته قديمة (3.81)، وده بيفرق في حاجات قليلة زي [[.ONESHELL]]. وعلى ويندوز استخدمه من WSL."],
          deep: {
            why: "كل مشروع فيه أوامر طويلة بتتكرر: تشغيل الـ stack، واللوجات، والـ migrations، والتيستات. كل واحد في الفريق بيحفظها بطريقته أو بيدوّر عليها في README. [[make]] بيحوّلها لأسامي قصيرة ثابتة في ملف جوه الريبو، فأي حد يعمل [[make up]] من غير ما يعرف التفاصيل.",
            how: R`[[make]] أصلًا أداة build قديمة: كل target اسمه اسم ملف، و make بيشغّل أوامره عشان يعمل الملف ده. بس الناس بتستخدمه كتير كـ «قايمة أوامر» للمشروع، وده شغال كويس.

شكل الـ target: الاسم وبعده [[:]]، وتحته الأوامر (اسمها recipe)، كل سطر بيبدأ بـ Tab. والـ Tab ده جزء من اللغة نفسها مش تنسيق: make بيعرف إن السطر أمر من الـ Tab.

[[COMPOSE := docker compose]] متغير، وبتستخدمه بـ [[$(COMPOSE)]] (بقوسين عاديين). لو احتجت تغيّره تغيّره في سطر واحد.

[[.PHONY]] بتقول لـ make «الأسامي دي مش ملفات». من غيرها، لو فيه فولدر اسمه [[build]] في المشروع، [[make build]] هيقول «build is up to date» ومش هيعمل حاجة، لأنه شايف إن «الملف» موجود.

ولو كتبت [[make]] لوحدها، بيشغّل أول target في الملف. وكل أمر بيطبع نفسه قبل ما يتنفذ، وأي أمر يفشل make بيقف ومش بيكمّل الباقي، فـ [[make build && make up]] آمنة.

والميزة الأصلية لـ make لسه موجودة: لو الـ target اسم ملف حقيقي وليه dependencies ([[dist/index.html: src/App.jsx]])، make بيعيد البناء بس لو المصدر أحدث من الناتج. ده نفس اللي بتعمله بإيدك في bash بـ [[test src/App.jsx -nt dist/index.html]].`,
            when: "أي مشروع فيه أكتر من ٣ أوامر بتتكرر، خصوصًا مشاريع Docker Compose. وخلي README يقول «اكتب make help» بدل ما يكتب الأوامر كلها.",
            mistakes: R`مسافات بدل Tab، ودي أشهر غلطة، وبتحصل لما المحرر بيحوّل الـ Tab لمسافات لوحده. في VS Code بص تحت على اليمين على «Spaces/Tab Size»، والأحسن تحط في [[.editorconfig]] قاعدة إن Makefile يبقى Tabs. ونسيان [[.PHONY]] مع target اسمه زي فولدر في المشروع ([[test]] و [[build]] و [[docs]] أشهرهم).`
          },
          teach: R`## الفكرة

[[Makefile]] ملف اسمه كده بالظبط، في فولدر المشروع، فيه «أسامي» وتحت كل اسم الأوامر بتاعته. تكتب [[make الاسم]] فـ make ينفّذ الأوامر دي. اتجرّب كله بـ [[GNU Make 4.3]] في container أوبونتو 24.04 كيوزر عادي (اتنزّل بـ [[apt-get install make]]). ومفيش Docker جوه الـ container، فعملنا ملف [[docker]] وهمي في الـ PATH بيطبع [[[docker stub]]] واللي وصله، عشان نشوف make بيبعت إيه بالظبط.

---

## ١. المتغير: [[COMPOSE := docker compose]]

- [[COMPOSE]] اسم المتغير (عادةً بحروف كبيرة).
- [[:=]] يعني «احسب القيمة دلوقتي مرة واحدة». فيه كمان [[=]] اللي بيحسبها كل مرة تتستخدم، والفرق بيبان لو القيمة معتمدة على متغير لسه متعرّفش:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ cat Mvar; make -f Mvar
A = $(B)
C := $(B)
B = later
all:
	@echo "A=[$(A)] C=[$(C)]"
A=[later] C=[]
~~~

[[C]] اتحسبت قبل ما [[B]] يتعرّف فطلعت فاضية. للقيم الثابتة زي هنا الاتنين زي بعض، و [[:=]] أوضح.

- واستخدامه [[$(COMPOSE)]]: دولار وقوسين عاديين. make بيبدّلها بـ [[docker compose]] قبل ما يشغّل السطر.

---

## ٢. [[.PHONY: up down logs build]]

make أصلًا معمول عشان يبني **ملفات**: كل target اسم ملف، ولو الملف موجود ومفيش حاجة اتغيرت، مش بيعمل حاجة. [[.PHONY]] (phony = مزيّف) بتقوله «الأسامي دي مش ملفات، نفّذها دايمًا». جربنا من غيرها ومعانا فولدر اسمه [[build]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ make -f Mnophony build
make: 'build' is up to date.
$ make build
docker compose build app
[docker stub] compose build app
~~~

من غيرها make شاف «الملف» [[build]] موجود وقال خلاص. معاها اشتغل.

---

## ٣. الـ target: [[up:]] وتحته الـ recipe

~~~text Makefile
up:
	$(COMPOSE) up -d
~~~

- [[up]] اسم الـ target، وبعده [[:]].
- السطر اللي تحته اسمه recipe (الوصفة)، ولازم يبدأ بحرف **Tab** حقيقي. [[cat -A]] بيوريه [[^I]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ cat -A Makefile | head -6
COMPOSE := docker compose$
$
.PHONY: up down logs build$
$
up:$
^I$(COMPOSE) up -d$
~~~

([[$]] في آخر كل سطر هي علامة نهاية السطر عند [[cat -A]]، مش جزء من الملف.)

ولو حطيت مسافات بدل الـ Tab:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ cat -A M5; make -f M5; cat -A M6; make -f M6
all:$
        echo hi$
M5:2: *** missing separator (did you mean TAB instead of 8 spaces?).  Stop.
all:$
    echo hi$
M6:2: *** missing separator.  Stop.
~~~

[[M5:2]] يعني الملف M5 السطر 2. ومع ٨ مسافات بالظبط GNU make بيخمّن غلطتك.

---

## ٤. التشغيل

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ make up
docker compose up -d
[docker stub] compose up -d
~~~

السطر الأول make بيطبعه **قبل** ما ينفّذه (عشان تعرف بيعمل إيه)، والتاني ناتج الأمر نفسه. ولو كتبت [[make]] لوحدها، بيشغّل أول target في الملف (هنا [[up]]):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ make
docker compose up -d
[docker stub] compose up -d
~~~

و [[up -d]]: [[-d]] (detached) يشغّل الـ containers في الخلفية. و [[logs -f --tail=100 app]]: [[-f]] (follow) تابع اللوجات الجديدة، و [[--tail=100]] ابدأ بآخر ١٠٠ سطر، و [[app]] اسم الخدمة في compose.

---

## ٥. أكتر من target ورا بعض

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ make build && make up
docker compose build app
[docker stub] compose build app
docker compose up -d
[docker stub] compose up -d
~~~

وأي أمر يفشل، make بيقف ويطلع بفشل:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ cat M3; make -f M3; echo "exit=$?"
all:
	false
	echo after
false
make: *** [M3:2: all] Error 1
exit=2
~~~

[[echo after]] متنفذش، و exit code بتاع make كان 2. فـ [[&&]] بعده آمنة. وأمر مش موجود:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ make deploy; echo "exit=$?"
make: *** No rule to make target 'deploy'.  Stop.
exit=2
~~~

ونصيحة: [[make -n logs]] ([[-n]] = dry run) بيطبع الأوامر من غير ما ينفّذها:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ make deploy; echo "exit=$?"
make: *** No rule to make target 'deploy'.  Stop.
exit=2
~~~

---

## ٦. التمرين: [[hello:]] و [[date]]

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي في الـ PATH)
$ make hello
date
Thu Dec 24 02:58:13 UTC 2026
$ make hello
Thu Dec 24 02:58:13 UTC 2026
~~~

وبـ [[@date]] بدل [[date]] السطر الأول بيختفي ويفضل التاريخ بس.

---

## الخلاصة

| الحتة | معناها |
|---|---|
| [[NAME := value]] | متغير قيمته بتتحسب مرة واحدة، وبتستخدمه [[$(NAME)]] |
| [[.PHONY: a b]] | دول أوامر مش ملفات |
| [[target:]] | اسم تكتبه بعد make |
| سطر بيبدأ بـ Tab | أمر من الـ recipe |
| [[make]] لوحدها | أول target في الملف |
| [[make -n target]] | وريني هتعمل إيه من غير تنفيذ |

> على الماك [[make]] بييجي مع Command Line Tools ([[xcode-select --install]])، ونسخته 3.81 قديمة بس الأساسيات دي كلها شغالة فيها (من ملاحظة الماك في الدرس). وعلى ويندوز شغّله من WSL.`,
          lines: [
            R`متغير make اسمه [[COMPOSE]] فيه [[docker compose]]، فلو احتجت تغيّره (مثلًا تزوّد [[-f compose.prod.yml]]) تغيّره هنا بس. و [[:=]] يعني القيمة تتحسب مرة واحدة وقت قراية الملف.`,
            R`[[.PHONY]] بيقول لـ make إن [[up]] و [[down]] و [[logs]] و [[build]] أسامي أوامر مش ملفات. من غيره، لو فيه فولدر اسمه [[build]] في المشروع، [[make build]] يقول [[is up to date]] ومايعملش حاجة.`,
            R`target اسمه [[up]]: الاسم قبل [[:]] هو اللي بتكتبه بعد [[make]]، فـ [[make up]] بتشغّل السطور اللي تحته. ولأنه أول target في الملف، [[make]] لوحدها بتشغّله هو.`,
            R`أمر الـ target [[up]]، ولازم يبدأ بـ Tab حقيقي مش مسافات وإلا make يقول [[missing separator]]. make بيبدّل [[$(COMPOSE)]] بـ [[docker compose]] قبل ما يشغّل، و [[-d]] بتشغّل الـ containers في الخلفية فالترمنال يرجعلك. و make بيطبع السطر قبل ما يشغّله.`,
            R`target اسمه [[down]]، فـ [[make down]] بتوقف المشروع كله. كل target بيبدأ في سطر جديد من أوله (من غير Tab): اسمه وبعده [[:]].`,
            R`[[docker compose down]] بيوقف الـ containers ويمسحها هي والشبكة بتاعتها. الـ volumes (الداتا) بتفضل، إلا لو زوّدت [[-v]].`,
            R`target اسمه [[logs]]، فـ [[make logs]] بتفتح لوجات التطبيق بدل ما تفتكر الأمر الطويل كل مرة.`,
            R`[[logs -f]] تابع اللوج وهو بيتكتب لحد ما تدوس [[Ctrl+C]]، و [[--tail=100]] ابدأ بآخر ١٠٠ سطر بس بدل اللوج كله من أول ما اشتغل، و [[app]] اسم الخدمة في ملف compose.`,
            R`target اسمه [[build]]، فـ [[make build]] بتبني الصورة. ولأنه في [[.PHONY]] بيشتغل حتى لو فيه فولدر اسمه [[build]].`,
            R`[[docker compose build app]] بيبني الـ image بتاعة خدمة [[app]] من الـ Dockerfile اللي متحدد في [[build:]] جوه compose. بتحتاجه بعد ما تغيّر الـ Dockerfile أو الـ dependencies عشان الـ container الجاي يشتغل بالجديد.`,
          ],
          sol: R`[[make hello]] بيطبع الأمر نفسه الأول [[date]] وبعده الناتج، زي [[Wed Sep 30 14:05:01 EEST 2026]]. make بيطبع كل سطر قبل ما ينفّذه، ولو مش عايز ده حط [[@]] قبله ([[@date]]).

بالمسافات بدل الـ Tab: [[Makefile:2: *** missing separator.  Stop.]]، ولو المسافات 8 بالظبط، GNU make بيقولك صراحة [[missing separator (did you mean TAB instead of 8 spaces?)]]. لو الـ editor بيحوّل الـ Tab لمسافات لوحده، شغّل [[cat -A Makefile]]: الـ Tab بيظهر [[^I]].`,
          solCode: R`hello:
	date`,
          ref: [
            { t: R`GNU make manual: Rule Syntax و Phony Targets و Errors in Recipes`, url: "https://www.gnu.org/software/make/manual/make.html" },
            { t: R`make(1): -n و -C و الـ exit codes`, url: "https://man7.org/linux/man-pages/man1/make.1.html" },
          ],
          pre: [
            "bash/&& و || و ;",
            "docker/compose up / down",
          ],
        },
        {
          cmd: "make VAR=value",
          title: "مرّر قيم لـ target من سطر الأوامر",
          desc: R`[[make import FOLDER=A1]]: أي [[NAME=value]] بعد اسم الـ target بيوصل جوه الـ recipe كـ [[$(NAME)]]. و [[?=]] بيدّي قيمة افتراضية لو محدش بعتها، و [[$(if $(FOLDER),...)]] بيضيف الفلاج بس لو المتغير اتبعت.`,
          example: R`ENV ?= dev
ARGS ?=

logs:
	docker compose -f compose.$(ENV).yml logs -f --tail=100

import:
	docker compose exec -T app python -m app.importer $(if $(FOLDER),--folder "$(FOLDER)") $(ARGS)

# make logs                  -> compose.dev.yml
# make logs ENV=prod         -> compose.prod.yml
# make import FOLDER=A1 ARGS=--dry-run`,
          try: "ضيف target اسمه greet بيعمل [[echo Hello $(NAME)]] وفوقه [[NAME ?= world]]، وشغّله بـ [[make greet]] و [[make greet NAME=Ali]].",
          practice: [
            { lvl: 'سريع', t: R`[[ENV ?= dev]] و target [[show]] بيعمل [[@echo ENV=$(ENV)]]. شغّل [[make show]] و [[make show ENV=prod]] و [[ENV=staging make show]].`, done: R`التلاتة طبعوا بالترتيب [[ENV=dev]] و [[ENV=prod]] و [[ENV=staging]]: متغير البيئة كسب [[?=]] كمان، مش سطر الأوامر بس.`, sol: R`~~~make Makefile
ENV ?= dev

show:
	@echo ENV=$(ENV)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3)
$ make show; make show ENV=prod; ENV=staging make show
ENV=dev
ENV=prod
ENV=staging
~~~

**ليه كده:**
- [[?=]] معناها «حط القيمة دي **لو المتغيّر مش موجود**». في الأولى مفيش حاجة، فبقى [[dev]].
- [[ENV=prod]] **بعد** [[make]] متغيّر على سطر الأوامر، وده بيكسب أي تعريف جوه الملف.
- [[ENV=staging make show]] متغيّر بيئة. make بيشوف متغيّرات البيئة كأنها متعرّفة، فـ [[?=]] لقته موجود وسابته.

والترتيب لما الاتنين يتقابلوا:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ ENV=staging make show ENV=prod
ENV=prod
~~~

سطر الأوامر كسب البيئة.

**الغلطة الشائعة:** تكتب [[ENV = dev]] (بـ [[=]] عادي مش [[?=]]). ساعتها متغيّر البيئة مبيأثرش، لأن التعريف في الملف بيكسب البيئة، وسطر الأوامر بس هو اللي بيكسبه:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ head -1 Makefile; ENV=staging make show; make show ENV=prod
ENV = dev
ENV=dev
ENV=prod
~~~

ولو عندك [[ENV]] في الـ shell لسبب تاني خالص، [[?=]] هتاخده من غير ما تاخد بالك، فاعرف إنه ممكن ييجي من هناك.` },
            { lvl: 'تطبيق', t: R`target [[import]] بيضيف [[--dry-run]] بس لو [[DRY]] اتبعت: [[$(if $(DRY),--dry-run)]]. اتأكد من غير ما تشغّل حاجة بـ [[make -n import]] و [[make -n import DRY=1]].`, done: R`الأولى طبعت الأمر من غير [[--dry-run]]، والتانية طبعته وفي آخره [[--dry-run]]، ومفيش أمر اتنفّذ فعلًا في الحالتين.`, sol: R`~~~make Makefile
import:
	docker compose exec -T app python -m app.importer $(if $(DRY),--dry-run)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ مفيش docker compose شغّال، و -n مبيشغّلش حاجة)
$ make -n import; make -n import DRY=1
docker compose exec -T app python -m app.importer 
docker compose exec -T app python -m app.importer --dry-run
~~~

**ليه كده:**
- [[$(if COND,THEN)]] دالة في make: لو [[COND]] بعد الفك مش فاضي، بترجّع [[THEN]]، ولو فاضي بترجّع ولا حاجة.
- من غير [[DRY]]: المتغيّر فاضي، فالسطر خلص بعد [[app.importer]] (فيه مسافة زيادة في الآخر مكان الـ [[$(if)]]، ومش بتضر).
- [[DRY=1]]: مش فاضي، فاتضاف [[--dry-run]].
- [[make -n]] طبع الأمرين ومشغّلش [[docker]] خالص. ده بيخليك تتأكد من أمر خطير قبل ما تشغّله.

**الغلطة الشائعة:** تكتب [[DRY=0]] وتفتكر إنها «لأ». [[$(if)]] بتشوف النص، و [[0]] نص مش فاضي، فـ [[--dry-run]] اتضاف:

~~~text اتشغّل فعلًا (نفس الكونتينر)
$ make -n import DRY=0
docker compose exec -T app python -m app.importer --dry-run
~~~
 عشان تقفلها، متبعتش [[DRY]] خالص أو ابعتها فاضية.` },
            { lvl: 'تحدي', t: R`target [[deploy]] بيرفض يشتغل من غير [[TAG]]: أول سطر فيه [[@test -n "$(TAG)" || { echo "لازم TAG=..." >&2; exit 1; }]]. جرّب [[make deploy]] و [[make deploy TAG=]] و [[make deploy TAG=v1.2]].`, done: R`الأولى والتانية طبعوا رسالتك وسطر [[Error 1]] و [[echo $?]] طبع 2، يعني [[TAG]] الفاضي اترفض زي المش موجود. والتالتة كمّلت و [[echo $?]] طبع 0.`, sol: R`~~~make Makefile
.PHONY: deploy

deploy:
	@test -n "$(TAG)" || { echo "لازم TAG=..." >&2; exit 1; }
	@echo "deploying $(TAG)"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3)
$ make deploy; echo "exit=$?"; make deploy TAG=; echo "exit=$?"; make deploy TAG=v1.2; echo "exit=$?"
لازم TAG=...
make: *** [Makefile:4: deploy] Error 1
exit=2
لازم TAG=...
make: *** [Makefile:4: deploy] Error 1
exit=2
deploying v1.2
exit=0
~~~

**ليه كده:**
- make بيفك [[$(TAG)]] قبل ما يدّي السطر للشيل. من غير [[TAG]] السطر بقى [[test -n ""]]، وده false، فاتنفذ اللي بعد [[||]]: الرسالة على stderr و [[exit 1]].
- [[TAG=]] (فاضي) وصل لنفس السطر بالظبط، فاترفض زيه. ده الفرق عن [[ifdef]] اللي كان هيعتبر [[TAG=]] «متعرّف».
- [[exit 1]] من الشيل خلّى make يطبع [[Error 1]] ويخرج بـ 2، والسطر التاني ([[deploying]]) متنفذش.
- [[TAG=v1.2]]: [[test -n "v1.2"]] صح، فكمّل وطبع [[deploying v1.2]] و 0.
- الـ quotes حوالين [[$(TAG)]] مهمة: من غيرها السطر يبقى [[test -n]] بس، و [[test]] بـ argument واحد بيرجّع true لو الـ argument ده مش فاضي (وهو [[-n]] نفسه)، فالحماية بتعدّي:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ نفس الفحص من غير quotes)
$ grep test Makefile; make deploy; echo "exit=$?"
	@test -n $(TAG) || { echo "TAG is required" >&2; exit 1; }
deploying []
exit=0
~~~

**الغلطة الشائعة:** تحط الفحص في target لوحده وتعمل [[deploy: check-tag build push]]. لو حد شغّل [[make build push]] على طول، الفحص مش هيشتغل. خلّي الفحص أول سطر في الـ target اللي بيعمل الحاجة الخطيرة نفسه.` },
          ],
          flag: "script",
          mac: ["both", "زي ما هو."],
          deep: {
            why: "بدل ما تعمل [[logs-dev]] و [[logs-prod]] و [[import-a1]] و [[import-all]]، target واحد بياخد قيم. نفس فكرة الـ arguments في سكربت bash.",
            how: R`أي [[NAME=value]] تكتبها بعد [[make]] بتبقى متغير make، وبتغلب أي قيمة متكتبة في الملف. فـ [[ENV ?= dev]] معناها «لو محدش بعت ENV، خليه dev»، و [[make logs ENV=prod]] بتغيّره.

و [[?=]] كمان بتاخد القيمة من متغيرات البيئة لو موجودة، فـ [[ENV=prod make logs]] بتشتغل برضه.

[[$(if $(FOLDER),النص)]] دالة جوه make: لو FOLDER مش فاضي حط النص، وإلا ولا حاجة. فنفس الـ target يشتغل على فولدر واحد أو على الكل، من غير ما يبعت [[--folder ""]] فاضي للبرنامج.

و [[ARGS]] حيلة مفيدة: بتسيب باب لأي فلاجات زيادة من غير ما تعدّل الـ Makefile. والقيمة اللي فيها مسافات تتحط بين علامات تنصيص في الترمنال: [[make import ARGS="--dry-run --verbose"]].

واكتب طريقة الاستخدام جنب اسم الـ target ([[## make import FOLDER=A1]])، وهتشوف في درس help إزاي دي بتبقى documentation لوحدها.`,
            when: "target محتاج بيئة (dev أو prod)، أو اسم ملف، أو فلتر. أو عايز تسيب مكان لفلاجات تجريبية زي [[--dry-run]].",
            mistakes: R`مسافات حوالين [[=]] في الترمنال: [[make logs ENV = prod]] بتقع بـ [[empty variable name]]. و [[=]] بدل [[?=]] في الملف بتتجاهل متغيرات البيئة (سطر الأوامر بيكسب في الحالتين). ولو القيمة جاية من يوزر وبتتحط في أمر شيل، حطها بين علامات تنصيص في الـ recipe ([["$(FOLDER)"]]) عشان المسافات.`
          },
          teach: R`## الفكرة

زي arguments السكربت: تكتب [[NAME=value]] بعد اسم الـ target، فالقيمة توصل جوه الـ recipe مكان [[$(NAME)]]. اتجرّب بـ GNU Make 4.3 على أوبونتو 24.04 كيوزر عادي، و [[docker]] في الـ PATH كان ملف وهمي بيطبع [[[docker stub]]] وبعده كل argument وصله بين [[< >]]، عشان تشوف القيمة اللي فيها مسافة وصلت كلمة واحدة ولا اتقسمت.

---

## ١. [[ENV ?= dev]] و [[ARGS ?=]]

[[?=]] معناها «حط القيمة دي **لو** المتغير مش متعرّف». فـ [[ENV]] بيبقى [[dev]] لو محدش قال غير كده. و [[ARGS ?=]] من غير قيمة يعني فاضي، بس متعرّف عشان تعرف إنه موجود.

---

## ٢. [[logs:]] و [[compose.$(ENV).yml]]

~~~text Makefile
logs:
	docker compose -f compose.$(ENV).yml logs -f --tail=100
~~~

[[-f]] هنا بتاعة [[docker compose]] (file): أنهي ملف compose تستخدم. و [[$(ENV)]] بتتبدّل جوه الاسم:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ make logs
docker compose -f compose.dev.yml logs -f --tail=100
[docker stub] <compose> <-f> <compose.dev.yml> <logs> <-f> <--tail=100>
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ make logs ENV=prod
docker compose -f compose.prod.yml logs -f --tail=100
[docker stub] <compose> <-f> <compose.prod.yml> <logs> <-f> <--tail=100>
~~~

القيمة اللي في سطر الأوامر بتكسب. ومتغير البيئة كمان بيكسب [[?=]]، لأن [[?=]] شايفاه «متعرّف»:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ ENV=staging make logs
docker compose -f compose.staging.yml logs -f --tail=100
[docker stub] <compose> <-f> <compose.staging.yml> <logs> <-f> <--tail=100>
~~~

ومع [[ENV = dev]] (من غير علامة الاستفهام) في الملف: [[ENV=prod make]] طبع [[ENV=dev]] (الملف كسب البيئة)، و [[make ENV=prod]] طبع [[ENV=prod]] (سطر الأوامر كسب الملف):

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ cat Meq; ENV=prod make -f Meq; make -f Meq ENV=prod
ENV = dev
all:
	@echo ENV=$(ENV)
ENV=dev
ENV=prod
~~~

---

## ٣. [[import:]] والدالة [[$(if ...)]]

~~~text Makefile
import:
	docker compose exec -T app python -m app.importer $(if $(FOLDER),--folder "$(FOLDER)") $(ARGS)
~~~

### الحتت العادية

- [[docker compose exec app ...]] شغّل أمر جوه container خدمة [[app]].
- [[-T]] من غير terminal: مهم في السكربتات و CI، لأن مفيش ترمنال حقيقي.
- [[python -m app.importer]] شغّل الموديول [[app.importer]] كبرنامج ([[-m]] = module).

### [[$(if $(FOLDER),--folder "$(FOLDER)")]]

دالة من دوال make، شكلها [[$(if شرط,النص)]]: لو الشرط مش فاضي، حط النص، وإلا ولا حاجة. و [[FOLDER]] مش متعرّف خالص في الملف، فهو فاضي إلا لو بعته.

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ make import
docker compose exec -T app python -m app.importer  
[docker stub] <compose> <exec> <-T> <app> <python> <-m> <app.importer>
~~~

مفيش [[--folder]] خالص (والمسافتين في الآخر مكان الحاجات الفاضية، والشيل بيتجاهلهم).

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ make import FOLDER=A1 ARGS=--dry-run
docker compose exec -T app python -m app.importer --folder "A1" --dry-run
[docker stub] <compose> <exec> <-T> <app> <python> <-m> <app.importer> <--folder> <A1> <--dry-run>
~~~

### قيم فيها مسافات

حطها بين علامات تنصيص في الترمنال، والشيل بيشيلها ويوصّل الكلام كقيمة واحدة لـ make:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ make import FOLDER="My Folder" ARGS="--dry-run --verbose"
docker compose exec -T app python -m app.importer --folder "My Folder" --dry-run --verbose
[docker stub] <compose> <exec> <-T> <app> <python> <-m> <app.importer> <--folder> <My Folder> <--dry-run> <--verbose>
~~~

[[My Folder]] وصلت كلمة واحدة بفضل [["$(FOLDER)"]] في الـ recipe، و [[ARGS]] اتفردت كلمتين، وده اللي عايزه.

---

## ٤. غلطات جربناها

| اللي كتبته | اللي حصل |
|---|---|
| [[make logs ENV = prod]] | [[make: *** empty variable name.  Stop.]]: الـ [[=]] لوحدها اتفهمت تعريف متغير من غير اسم |
| [[echo Hello $NAME]] في الـ recipe | [[Hello AME]]: make قرا [[$N]] (متغير اسمه N، فاضي) وساب [[AME]] |
| متغير بيئة بنفس الاسم | [[NAME=env make greet]] طبع [[Hello env]] بسبب [[?=]] |

~~~text اتشغّل فعلًا (Mbad فيه $NAME بدل $(NAME)، و Mg هو ملف greet اللي فوق)
$ make logs ENV = prod
make: *** empty variable name.  Stop.
$ make -f Mbad greet
echo Hello AME
Hello AME
$ NAME=env make -f Mg greet
echo Hello env
Hello env
~~~

---

## ٥. التمرين

~~~text Makefile
NAME ?= world

greet:
	echo Hello $(NAME)
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، docker وهمي بيطبع كل argument بين < >)
$ make -f Mg greet; make -f Mg greet NAME=Ali
echo Hello world
Hello world
echo Hello Ali
Hello Ali
~~~

---

## الخلاصة

| الحتة | معناها |
|---|---|
| [[make target NAME=value]] | ابعت قيمة (من غير مسافات حوالين [[=]]) |
| [[NAME ?= default]] | قيمة افتراضية، والبيئة وسطر الأوامر يغلبوها |
| [[NAME = value]] | سطر الأوامر بس اللي يغلبها |
| [[$(NAME)]] | استخدام المتغير، بقوسين |
| [[$(if $(X),text)]] | ضيف النص بس لو X مش فاضي |
| [[ARGS ?=]] | باب لأي فلاجات زيادة |

> نفس الكلام على الماك (make 3.81 فيها [[?=]] و [[$(if)]]، حسب الـ GNU make manual).`,
          lines: [
            R`[[?=]] معناها «حط القيمة دي بس لو [[ENV]] مش متعرّف». فـ [[make logs]] بتستخدم [[dev]]، و [[make logs ENV=prod]] بتستخدم [[prod]]. ولو فيه متغير بيئة اسمه [[ENV]] في الشيل بتاعك هو كمان بيكسب على [[dev]]، فخلي بالك من الاسم.`,
            R`[[ARGS]] فاضي افتراضيًا: مكان تحط فيه أي فلاجات زيادة وقت التشغيل، زي [[make import ARGS="--dry-run"]]، من غير ما تعدّل الـ Makefile. وتعريفه هنا بيوضّح لأي حد بيقرا الملف إن المتغير ده متاح.`,
            R`target اسمه [[logs]]: [[make logs]] أو [[make logs ENV=prod]]، فنفس الـ target بيخدم البيئتين بدل ما تعمل [[logs-dev]] و [[logs-prod]].`,
            R`make بيبدّل [[$(ENV)]] قبل ما الشيل يشوف الأمر، فالملف بيبقى [[compose.dev.yml]] أو [[compose.prod.yml]]. أول [[-f]] بيختار ملف compose، و [[logs -f --tail=100]] تابع آخر ١٠٠ سطر (نفس الحرف [[-f]] بس هنا معناه follow، لأنه بعد [[logs]]).`,
            R`target اسمه [[import]]، بيشغّل سكربت الاستيراد جوه الـ container، وبياخد فولدر اختياري وفلاجات زيادة من سطر الأوامر.`,
            R`[[exec -T app]] شغّل الأمر جوه خدمة [[app]] الشغالة، و [[-T]] من غير terminal (مهم لما make شغال من CI أو سكربت). [[$(if $(FOLDER),...)]] دالة make: لو [[FOLDER]] مش فاضي تحط [[--folder "..."]]، ولو فاضي متحطش حاجة. والعلامات حوالين [[$(FOLDER)]] عشان فولدر اسمه فيه مسافة يوصل كلمة واحدة، وبعده [[$(ARGS)]] زي ما هي.`,
          ],
          sol: R`[[make greet]] بيطبع [[echo Hello world]] وتحته [[Hello world]]، و [[make greet NAME=Ali]] بيطبع [[Hello Ali]]. [[?=]] معناها «حط world لو محدش إدّى قيمة»، والقيمة اللي في سطر الأوامر بتكسب أي حاجة في الملف.

ومتغير البيئة كمان بيكسب [[?=]]: [[NAME=env make greet]] بيطبع [[Hello env]]، وده ممكن يفاجئك لو عندك متغير بنفس الاسم في الشيل. ولو القيمة فيها مسافة حطها بين علامات تنصيص: [[make greet NAME="Ali Hassan"]]. ولو طلعلك [[Hello AME]]، يبقى كتبت [[$NAME]] بدل [[$(NAME)]]، و make فهمها [[$N]] (فاضي) وبعدها كلمة [[AME]].`,
          solCode: R`NAME ?= world

greet:
	echo Hello $(NAME)`,
          ref: [
            { t: R`GNU make manual: Setting Variables (?=) و Overriding و Variables from the Environment و Conditional Functions`, url: "https://www.gnu.org/software/make/manual/make.html" },
            { t: R`Docker docs: docker compose exec (-T)`, url: "https://docs.docker.com/reference/cli/docker/compose/exec/" },
            { t: R`Docker docs: Multiple Compose files`, url: "https://docs.docker.com/compose/how-tos/multiple-compose-files/" },
          ],
          pre: [
            "bash/make",
            "bash/export و env",
            "bash/if",
          ],
        },
        {
          cmd: "$$ في Makefile",
          title: "مطبّات الـ recipe: الدولار، وكل سطر في شيل لوحده",
          desc: R`كل سطر في الـ recipe بيتنفذ في شيل جديد، فـ [[cd app]] أو [[source .env]] في سطر مش بيأثروا على اللي بعده، لازم يبقوا في نفس السطر بـ [[&&]]. و [[$]] لوحدها بتاعة make، فأي متغير أو [[$(...)]] للشيل يتكتب [[$$]]. و [[@]] في أول السطر بيمنع make يطبع الأمر (مهم لو فيه توكن).`,
          example: R`SHELL := /bin/bash
PSQL := docker compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb

test:
	cd app && python3 -m pytest -q

migrate:
	@for f in db/migrations/*.sql; do echo "--> $$f"; $(PSQL) -f /dev/stdin < $$f || exit 1; done

ping-api:
	@source .env && curl -sS -H "Authorization: Bearer $$API_TOKEN" http://localhost:8080/health`,
          try: "اعمل target فيه سطر [[cd /tmp]] وتحته سطر [[pwd]]، وشوف إنه طبع فولدر المشروع مش /tmp، وبعدين حطهم في سطر واحد بـ [[&&]].",
          practice: [
            { lvl: 'سريع', t: R`target فيه سطرين: [[@echo $HOME]] و [[@echo $$HOME]]. شغّله.`, done: R`الأول طبع [[OME]] (make فهمها [[$H]] فاضي وبعدها [[OME]])، والتاني طبع الـ home بتاعك زي [[/root]] أو [[/home/ali]].`, sol: R`~~~make Makefile
home:
	@echo $HOME
	@echo $$HOME
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3)
$ make
OME
/home/ali
~~~

**ليه كده:**
- في الـ Makefile، [[$]] بتاعة make. [[$H]] متغيّر make اسمه حرف واحد [[H]]، ومش متعرّف، فبقى فاضي، والباقي [[OME]] اتطبع زي ما هو.
- [[$$]] معناها «[[$]] واحدة عادية». make حوّل [[$$HOME]] لـ [[$HOME]] وادّاها للشيل، والشيل فكّها لـ [[/home/ali]].

**الغلطة الشائعة:** الحالة دي مبتطلّعش أي error، بتطلّع نص غلط بس. [[$PATH]] هتبقى [[ATH]]، و [[$f]] جوه لوب هتبقى فاضية (التمرين الجاي). كل متغيّر للشيل جوه recipe يتكتب [[$$]].` },
            { lvl: 'تطبيق', t: R`target [[count]] بيلف على كل [[*.txt]] في الفولدر ويطبع اسم الملف وعدد سطوره، بـ [[for]] و [[$$(wc -l < $$f)]] في سطر واحد.`, done: R`لو عندك [[a.txt]] فيه سطرين و [[b.txt]] فيه سطر، [[make count]] طبع [[a.txt: 2]] و [[b.txt: 1]]. ولو نسيت [[$$]] في أي حتة هتلاقي اسم فاضي أو رقم ناقص.`, sol: R`~~~make Makefile
.PHONY: count

count:
	@for f in *.txt; do echo "$$f: $$(wc -l < $$f)"; done
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ a.txt فيه سطرين و b.txt فيه سطر)
$ make count
a.txt: 2
b.txt: 1
~~~

**ليه كده:**
- اللوب كله في سطر واحد، لأن كل سطر في الـ recipe بيتنفذ في شيل لوحده. لو قسّمته على سطور من غير [[\]] اللوب هيتقطع.
- [[$$f]] بقت [[$f]] للشيل، و [[$$(wc -l < $$f)]] بقت [[$(wc -l < $f)]]، يعني command substitution في الشيل.
- [[wc -l < file]] بيطبع الرقم لوحده من غير اسم الملف، عكس [[wc -l file]].

**اللي بيحصل لو نسيت [[$$]]:** النسخة دي فيها [[$f]] و [[$(wc ...)]] بدولار واحد:

~~~text اتشغّل فعلًا (نفس الكونتينر؛ "$f: $(wc -l < $$f)" بدولار واحد في الحتتين)
$ make count
: 
: 
~~~

[[$f]] بقت فاضية، و [[$(wc -l < $$f)]] make فهمها نداء لدالة make اسمها [[wc]]، ومفيش دالة بالاسم ده، فبقت فاضية هي كمان. سطرين [[: ]] ومفيش أي error.` },
            { lvl: 'تحدي', t: R`حط [[.ONESHELL:]] و target فيه تلات سطور: [[cd sub]] و [[false]] و [[pwd]]. شغّله، وبعدين زوّد [[SHELL := /bin/bash]] و [[.SHELLFLAGS := -eu -o pipefail -c]] وشغّله تاني (GNU make 3.82 أو أحدث، مش نسخة الماك).`, done: R`في الأول طبع فولدر [[sub]] و [[echo $?]] طبع 0 رغم إن [[false]] فشل في النص (مع [[.ONESHELL]] آخر سطر بس هو اللي بيتحسب). وبعد [[.SHELLFLAGS]] وقف عند [[false]] بـ [[Error 1]] و [[echo $?]] طبع 2.`, sol: R`~~~make Makefile (الأول)
.ONESHELL:

where:
	cd sub
	false
	pwd
~~~

~~~make Makefile (بعد SHELLFLAGS)
SHELL := /bin/bash
.SHELLFLAGS := -eu -o pipefail -c
.ONESHELL:

where:
	cd sub
	false
	pwd
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ في الفولدر فولدر sub)
$ make; echo "exit=$?"
cd sub
false
pwd
/home/ali/lab/d2/sub
exit=0
$ make; echo "exit=$?"
cd sub
false
pwd
make: *** [Makefile:6: where] Error 1
exit=2
~~~

**ليه كده:**
- [[.ONESHELL:]] بيخلّي كل سطور الـ recipe تتبعت لشيل واحد. عشان كده [[cd sub]] أثّرت على [[pwd]] وطبع [[.../d2/sub]].
- بس الشيل الافتراضي [[/bin/sh -c]] مبيقفش لما أمر يفشل. [[false]] فشل، والشيل كمّل لـ [[pwd]]، والـ exit code بتاع الشيل كله هو exit code آخر أمر ([[pwd]] = 0). فـ make شاف نجاح.
- [[.SHELLFLAGS := -eu -o pipefail -c]]: الشيل بقى بيتشغّل بـ [[-e]]، فوقف عند [[false]] و make طبع [[Error 1]] وخرج بـ 2، و [[pwd]] متنفذش.
- [[SHELL := /bin/bash]] لازم معاها، لأن [[-o pipefail]] مش موجودة في كل نسخ [[sh]].

**الغلطة الشائعة:** تزوّد [[.ONESHELL]] عشان تكتب الـ recipe زي سكربت، وتنسى إنك كده شلت الحماية اللي كانت موجودة: من غيرها كل سطر في شيل لوحده، و make بيقف لو أي سطر فشل. [[.ONESHELL]] من غير [[-e]] أسوأ من الاتنين.` },
          ],
          flag: "script",
          mac: ["diff", "على أوبونتو [[/bin/sh]] هو dash ومبيعرفش [[source]]، على الماك بيعرفها. عشان كده [[SHELL := /bin/bash]]، أو استخدم [[.]] بدل source."],
          deep: {
            why: "أول ما الـ Makefile يكبر، هتكتب [[cd app]] في سطر و [[npm test]] في اللي بعده وتستغرب إنه اتنفذ في المكان الغلط، أو [[$f]] في لوب وتلاقيه فاضي. الاتنين من قواعد make مش bash.",
            how: R`make بيشغّل كل سطر من الـ recipe في شيل منفصل، زي ما تكون فتحت ترمنال جديد لكل سطر. فـ [[cd]] و [[export]] و [[source]] بيموتوا مع السطر بتاعهم. الحل تربطهم بـ [[&&]] في نفس السطر (ولو السطر طويل، [[\]] في آخره بتكمّله في اللي تحته وتفضل نفس الشيل).

make بيفك أي [[$]] الأول قبل ما يبعت السطر للشيل: [[$(PSQL)]] متغير make، و [[$f]] بالنسبة لـ make متغير اسمه f (فاضي). عشان توصّل [[$]] حقيقية للشيل تكتبها [[$$]]، فـ [[$$f]] توصل [[$f]]، و [[$$(grep ...)]] توصل [[$(grep ...)]].

[[SHELL := /bin/bash]] بيخلي الـ recipes تشتغل بـ bash بدل [[/bin/sh]]، وده محتاجه عشان [[source]] وأي حاجة bash بس.

[[@]] قبل الأمر بيخلي make ميطبعش السطر قبل ما ينفّذه. من غيرها لو السطر فيه توكن، هيطبعه في الترمنال أو في لوج الـ CI. و [[-]] قبل الأمر معناها «لو فشل كمّل».

واللوب في [[migrate]] بيعمل [[|| exit 1]] بإيده، لأن الـ for كلها سطر واحد، وفشل أمر في النص مش بيوقف اللوب لوحده.`,
            when: "أي recipe فيه أكتر من خطوة مربوطة ببعض، أو لوب، أو متغيرات من .env.",
            mistakes: R`في مشروع حقيقي، لوب الـ migrations كان بيقف عند أول ملف يفشل، بس اللي قبله اتطبق خلاص ومفيش transaction بتجمعهم، فلازم كل ملف يبقى idempotent ([[IF NOT EXISTS]]) عشان تقدر تعيده. وكان اسم يوزر قاعدة البيانات بيتجاب بـ [[$$(grep ... .env | cut ...)]] جوه متغير make، فبيتحسب من الأول في كل مرة يتستخدم. والغلطة الأشهر: [[cd app]] في سطر و [[npm test]] في اللي بعده، فالتيست يشتغل في فولدر المشروع الرئيسي.`
          },
          teach: R`## الفكرة

قاعدتين بيلخبطوا أي حد جاي من bash: كل سطر في الـ recipe بيشتغل في شيل جديد، و [[$]] بتاعة make الأول، فاللي عايزه يوصل للشيل تكتبه [[$$]]. اتجرّب بـ GNU Make 4.3 على أوبونتو 24.04 كيوزر عادي. و [[docker]] كان ملف وهمي بيطبع اللي وصله، والـ SQL اللي داخله بعلامة [[sql>]]، و [[localhost:8080/health]] سيرفر Python صغير بيرد [[{"status":"ok"}]] لو التوكن صح.

---

## ١. [[SHELL := /bin/bash]]

make بيشغّل الـ recipes بـ [[/bin/sh]]. وعلى أوبونتو [[/bin/sh]] مش bash:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ ls -l /bin/sh
lrwxrwxrwx 1 root root 4 Mar 31  2024 /bin/sh -> dash
~~~

[[dash]] شيل أصغر ومبيعرفش [[source]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ cat M2; make -f M2; echo "exit=$?"
x:
	source .env && echo $$API_TOKEN
source .env && echo $API_TOKEN
/bin/sh: 1: source: not found
make: *** [M2:2: x] Error 127
exit=2
$ cat M2dot; make -f M2dot
x:
	. ./.env && echo $$API_TOKEN
. ./.env && echo $API_TOKEN
s3cr3t
~~~

127 يعني «الأمر مش موجود». [[SHELL := /bin/bash]] بيخلي كل الـ recipes تشتغل بـ bash. أو استخدم [[. ./.env]] (النقطة هي نفس source وموجودة في أي شيل)، وجربناها مع dash وطبعت التوكن عادي.

---

## ٢. [[PSQL := docker compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb]]

متغير make فيه أمر طويل بنستخدمه بعدين بـ [[$(PSQL)]]:

| الحتة | معناها |
|---|---|
| [[exec -T postgres]] | شغّل جوه خدمة postgres من غير terminal |
| [[psql]] | برنامج الأوامر بتاع PostgreSQL |
| [[-v ON_ERROR_STOP=1]] | لو أي جملة SQL فشلت، اقف واطلع بفشل (من غيرها psql بيكمّل ويطلع بنجاح) |
| [[-U app]] | اليوزر اللي psql هيدخل بيه |
| [[-d appdb]] | اسم قاعدة البيانات اللي هيشتغل عليها |

---

## ٣. كل سطر في شيل لوحده: [[test:]]

~~~text Makefile
test:
	cd app && python3 -m pytest -q
~~~

[[cd]] والأمر في **نفس السطر** بـ [[&&]]. جربنا الفرق بالتمرين:

~~~text Makefile
where:
	cd /tmp
	pwd

where2:
	cd /tmp && pwd
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ make -f Mw where; make -f Mw where2
cd /tmp
pwd
/home/sara/lab/t29c
cd /tmp && pwd
/tmp
~~~

في [[where]] الـ [[cd]] اشتغلت في شيل، وقفل، و [[pwd]] اشتغل في شيل جديد بادئ من فولدر المشروع. و [[pytest -q]] ([[-q]] quiet) شغّل التيستات بخرج مختصر. وكتبنا [[python3]] مش [[python]]: على Ubuntu 24.04 مفيش أمر اسمه [[python]] من غير باكدج [[python-is-python3]] أو venv، والسطر بـ [[python]] وقع في المعمل:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ make -f Mpy test; echo "exit=$?"
cd app && python -m pytest -q
/bin/sh: 1: python: not found
make: *** [Mpy:2: test] Error 127
exit=2
~~~

---

## ٤. [[$$]]: [[migrate:]]

~~~text Makefile
migrate:
	@for f in db/migrations/*.sql; do echo "--> $$f"; $(PSQL) -f /dev/stdin < $$f || exit 1; done
~~~

### make بيقرا السطر الأول

قبل ما يبعت السطر للشيل، make بيبدّل كل [[$]]:
- [[$(PSQL)]] متغير make، يتبدّل بالأمر الطويل.
- [[$$f]] تبقى [[$f]] (دولار واحد) وتوصل للشيل.

ولو كتبت [[$f]] بدولار واحد، make بيفهمها متغير make اسمه [[f]]، وهو فاضي. Mone نفس الملف بـ [[$f]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ grep -o "echo .*done" Mone; make -f Mone migrate
echo "--> $f"; $(PSQL) -f /dev/stdin < $f || exit 1; done
/bin/bash: -c: line 1: syntax error near unexpected token $__bt||'
/bin/bash: -c: line 1: $__btfor f in db/migrations/*.sql; do echo "--> "; docker compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin <  || exit 1; done'
make: *** [Mone:5: migrate] Error 2
~~~

الـ [[$f]] الاتنين اتشالوا، فالسطر اللي وصل للشيل فيه [[echo "--> "]] و [[<  || exit 1]] من غير اسم ملف بعد [[<]]. bash رفض السطر كله بـ syntax error قبل ما يشغّل أي حاجة، و make طلع بـ Error 2. لو [[$f]] كانت في مكان مبيكسرش الـ syntax، كان هيشتغل ساكت بقيم فاضية، وده أوحش.

### الشيل بيشغّل اللوب

- [[db/migrations/*.sql]]: الشيل بيبدّل [[*]] بكل الملفات اللي آخرها [[.sql]]، مترتبة بالاسم (عشان كده بنسميها [[001_]] و [[002_]]).
- [[-f /dev/stdin]]: قول لـ psql «اقرا الـ SQL من الـ stdin»، و [[< $$f]] بيحط الملف في الـ stdin. ليه مش [[-f $$f]] على طول؟ لأن psql شغال **جوه** الـ container، والملف على جهازك.
- [[|| exit 1]]: لو الملف ده فشل، اقف. اللوب كله سطر واحد، والشيل مش بيقف لوحده لو أمر في النص فشل.

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ make migrate
--> db/migrations/001_init.sql
[docker stub] compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin
    sql> select 1;
--> db/migrations/002_users.sql
[docker stub] compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin
    sql> select 2;
~~~

ولما خلينا الملف التاني يفشل (الـ docker الوهمي بيفشل لما يشوف كلمة [[fail]] في الـ SQL)، وزوّدنا ملف تالت:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara، و Mnoexit نفس الملف من غير || exit 1)
$ make migrate; echo "exit=$?"
--> db/migrations/001_init.sql
[docker stub] compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin
    sql> select 1;
--> db/migrations/002_users.sql
[docker stub] compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin
    sql> select fail;
make: *** [Makefile:5: migrate] Error 1
exit=2
$ make -f Mnoexit migrate; echo "exit=$?"
--> db/migrations/001_init.sql
[docker stub] compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin
    sql> select 1;
--> db/migrations/002_users.sql
[docker stub] compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin
    sql> select fail;
--> db/migrations/003_more.sql
[docker stub] compose exec -T postgres psql -v ON_ERROR_STOP=1 -U app -d appdb -f /dev/stdin
    sql> select 3;
exit=0
~~~

مع [[|| exit 1]] وقف عند التاني وطلع بفشل. ومن غيره اللوب كمّل للتالت و make طلع بـ 0، كأن مفيش حاجة.

### [[@]] في الأول

make بيطبع كل سطر قبل ما ينفّذه، و [[@]] بتمنع ده. فاللي ظهر فوق ناتج اللوب بس، مش سطر الـ for الطويل.

---

## ٥. [[ping-api:]] والتوكن

~~~text Makefile
ping-api:
	@source .env && curl -sS -H "Authorization: Bearer $$API_TOKEN" http://localhost:8080/health
~~~

- [[source .env]] نفّذ ملف [[.env]] في نفس الشيل، فالمتغيرات اللي فيه ([[API_TOKEN=s3cr3t]] في التجربة) تبقى موجودة **في السطر ده بس**.
- [[-H]] (header) ضيف هيدر للطلب، و [[Authorization: Bearer ...]] الطريقة المعروفة لبعت توكن.
- [[$$API_TOKEN]] توصل [[$API_TOKEN]] للشيل، فالشيل يحط القيمة.

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ make ping-api
{"status":"ok"}
~~~

### طب الـ [[@]] بتحمي التوكن هنا؟

جربنا من غير [[@]]:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ make -f Mnoat ping-api
source .env && curl -sS -H "Authorization: Bearer $API_TOKEN" http://localhost:8080/health
{"status":"ok"}
~~~

make طبع السطر **قبل** ما الشيل يبدّل المتغير، فاللي ظهر اسم المتغير مش قيمته. الخطر الحقيقي لما التوكن يبقى متغير make (مثلًا [[include .env]] وبعدين [[$(API_TOKEN)]]) أو مكتوب في السطر نفسه:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، يوزر sara)
$ cat Minc; make -f Minc show
include .env
show:
	echo "Bearer $(API_TOKEN)"
echo "Bearer s3cr3t"
Bearer s3cr3t
~~~

هنا التوكن اتطبع في السطر الأول. فـ [[@]] عادة كويسة لأي سطر فيه أسرار، بس خلي بالك إن [[make -n]] بيطبع السطور حتى اللي عليها [[@]].

---

## الخلاصة

| اللي عايزه | اكتبه كده | ليه |
|---|---|---|
| متغير make | [[$(NAME)]] | make بيبدّله |
| متغير شيل أو [[$( )]] للشيل | [[$$f]] ، [[$$(date)]] | [[$$]] توصل [[$]] واحدة |
| [[cd]] أو [[source]] يأثر على أمر | [[cd app && cmd]] في نفس السطر | كل سطر شيل جديد |
| bash بدل sh | [[SHELL := /bin/bash]] | [[source]] وحاجات bash |
| متطبعش السطر | [[@cmd]] | لوجات أنضف، وأسرار مستخبية |
| لوب يقف عند أول فشل | [[cmd || exit 1]] | الشيل مش بيقف لوحده |

> على الماك [[/bin/sh]] بيعرف [[source]] (ملاحظة الماك في الدرس)، بس [[SHELL := /bin/bash]] يخلي الملف يشتغل نفس الشغل في الاتنين.`,
          lines: [
            R`make بيشغّل كل سطر في الـ recipes بـ [[/bin/sh]] افتراضيًا، وده في أوبونتو dash اللي مفيهوش [[source]]. السطر ده بيخليه bash، عشان [[source .env]] في آخر target تشتغل (من غيره يطلع [[source: not found]]).`,
            R`متغير make فيه أمر psql كامل جوه container الـ postgres: [[-v ON_ERROR_STOP=1]] بيخلي psql يقف ويطلع بفشل أول ما جملة SQL تفشل، و [[-U app]] اليوزر و [[-d appdb]] قاعدة البيانات. كده كل target يستخدم [[$(PSQL)]] بدل ما يكرر السطر الطويل.`,
            R`target اسمه [[test]]: [[make test]] بتشغّل التيستات من غير ما تفتكر تدخل أنهي فولدر وتكتب أنهي أمر.`,
            R`كل سطر في الـ recipe بيشتغل في شيل جديد، فلو [[cd app]] كانت في سطر لوحدها، السطر اللي بعده كان هيرجع لفولدر المشروع. عشان كده [[&&]] في نفس السطر، وكمان لو [[cd]] فشل pytest ميشتغلش. و [[-q]] ناتج مختصر.`,
            R`target اسمه [[migrate]]: [[make migrate]] بتطبّق ملفات SQL على قاعدة البيانات بالترتيب.`,
            R`[[@]] متطبعش السطر قبل تشغيله. اللوب على ملفات [[db/migrations/*.sql]] بالترتيب الأبجدي (عشان كده بنرقّمها [[001_]] و [[002_]]). make بيحوّل [[$$f]] لـ [[$f]] للشيل، لأن [[$]] واحدة كان make هياخدها لنفسه. و [[< $$f]] بتدخّل الملف من الجهاز لـ stdin بتاع psql اللي جوه الـ container ([[-f /dev/stdin]])، و [[|| exit 1]] بتوقف عند أول فشل، لأن اللوب لوحدها بترجّع نتيجة آخر ملف بس.`,
            R`target اسمه [[ping-api]]: [[make ping-api]] بتكلّم الـ health endpoint بالتوكن اللي في .env، فتعرف إن الـ API شغال والتوكن صح.`,
            R`[[source .env]] بيقرا المتغيرات في نفس الشيل، و [[&&]] بتشغّل curl في نفس السطر، لأن السطر الجاي شيل جديد والمتغيرات تضيع. و [[$$API_TOKEN]] بتوصل للشيل [[$API_TOKEN]] فهو اللي يحط القيمة. و [[@]] عشان السطر ميتطبعش (هنا كان هيطبع [[$API_TOKEN]] كاسم، إنما لو التوكن متغير make أو مكتوب في السطر كان هيطبع قيمته).`,
          ],
          sol: R`[[make where]] بيطبع [[cd /tmp]] ثم [[pwd]] ثم فولدر المشروع مش [[/tmp]]، لأن كل سطر في الـ recipe بيشتغل في شيل جديد، فالـ cd اتنسى مع نهاية سطره. في سطر واحد [[cd /tmp && pwd]] بيطبع [[/tmp]].

لو السطور طويلة، تقدر تكمّل بـ [[\]] في آخر السطر عشان تبقى سطر واحد منطقيًا، أو تحط [[.ONESHELL:]] في الملف (GNU make 3.82 وأحدث، مش نسخة الماك 3.81)، وساعتها الـ recipe كلها بتشتغل في شيل واحد. ولو محتاج متغير شيل زي [[$PWD]] جوه الـ recipe اكتبه [[$$PWD]].`,
          solCode: R`where:
	cd /tmp
	pwd

where2:
	cd /tmp && pwd`,
          ref: [
            { t: R`GNU make manual: Variables in Recipes و Recipe Execution و One Shell و Choosing the Shell`, url: "https://www.gnu.org/software/make/manual/make.html" },
            { t: R`PostgreSQL docs: psql (ON_ERROR_STOP و -1 و -f)`, url: "https://www.postgresql.org/docs/current/app-psql.html" },
          ],
          pre: [
            "bash/make",
            "bash/$( )",
            "bash/for",
            "bash/set -euo pipefail",
          ],
        },
        {
          cmd: "make help",
          title: "Makefile بيشرح نفسه",
          desc: R`حط [[## الشرح]] جنب اسم أي target، و target اسمه help بيدوّر على السطور دي بـ grep ويطبعها بـ awk كقايمة. فـ [[make help]] (أو [[make]] لوحدها) بتعرض كل أوامر المشروع وشرحها، ومحدش محتاج يفتح README.`,
          example: R`.DEFAULT_GOAL := help
.PHONY: help up logs migrate

help: ## القايمة دي
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

up: ## شغّل الـ stack
	docker compose up -d

logs: ## تابع لوجات التطبيق
	docker compose logs -f --tail=100 app

migrate: ## طبّق الـ migrations بالترتيب
	@./scripts/migrate.sh`,
          try: "ضيف الـ help ده لأي Makefile عندك، وحط [[##]] جنب ٣ targets، واكتب [[make]] لوحدها.",
          practice: [
            { lvl: 'سريع', t: R`ضيف الـ help لـ Makefile فيه ٣ targets جنبهم [[##]] و target رابع من غيرها، واكتب [[make]] لوحدها و [[make | wc -l]].`, done: R`القايمة فيها [[help]] والتلاتة اللي عليهم [[##]] بس، والرابع مش ظاهر، و [[make | wc -l]] طبع 4.`, sol: R`~~~make Makefile
.DEFAULT_GOAL := help
.PHONY: help up logs build secret

help: ## the list you are reading
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

up: ## start the stack
	docker compose up -d

logs: ## follow the app logs
	docker compose logs -f --tail=100 app

build: ## build the app image
	docker compose build app

secret:
	@echo "not in the list"
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ cat -v بيبيّن أكواد الألوان)
$ make | cat -v; make | wc -l
  ^[[36mhelp        ^[[0m the list you are reading
  ^[[36mup          ^[[0m start the stack
  ^[[36mlogs        ^[[0m follow the app logs
  ^[[36mbuild       ^[[0m build the app image
4
~~~

**ليه كده:**
- [[.DEFAULT_GOAL := help]]: [[make]] لوحدها بتشغّل [[help]] مهما كان ترتيبه في الملف.
- [[grep -E '^[a-zA-Z_-]+:.*?## .*$$']]: بيلاقي السطور اللي بتبدأ باسم target وبعدها [[:]] وفي آخرها [[## وصف]]. [[secret]] مفيهوش [[##]]، فمش ظاهر.
- [[$$]] في آخر النمط هي [[$]] (آخر السطر) بعد ما make يفكها.
- [[awk 'BEGIN {FS = ":.*?## "}']]: بيقسم السطر عند [[: ... ## ]]، فـ [[$$1]] الاسم و [[$$2]] الوصف. و [[%-12s]] بيخلّي الأسماء في عمود عرضه ١٢.
- [[\033[36m]] و [[\033[0m]] أكواد ألوان للترمنال (سماوي وبعدين رجوع). [[cat -v]] بيبيّن حرف الـ ESC اللي في أول كل كود كـ [[^[]]، عشان نشوف إنهم موجودين.
- [[make | wc -l]] = 4: [[help]] والتلاتة.

**الغلطة الشائعة:** أكواد الألوان بتطلع حتى لو الناتج رايح لملف أو pipe، زي ما [[cat -v]] بيّن. لو حد عمل [[make > targets.txt]] هيلاقي الأكواد جوه الملف. لو ده بيضايقك، شيل الألوان أو اطبعها بس لما [[[ -t 1 ]]] (الـ stdout ترمنال).` },
            { lvl: 'تطبيق', t: R`ضيف target اسمه [[build2]] جنبه [[## بيلد]]، وشوف هيظهر في [[make help]] ولا لأ، وصلّح النمط.`, done: R`[[build2]] مش ظاهر لأن الحروف المسموحة جوه القوسين في النمط [[a-zA-Z_-]] مفيهاش أرقام. بعد ما تخليها [[a-zA-Z0-9_-]] بقى ظاهر في القايمة.`, sol: R`~~~make Makefile
.DEFAULT_GOAL := help
.PHONY: help build build2

help: ## the list you are reading
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-12s %s\n", $$1, $$2}'

build: ## build the app image
	@echo build

build2: ## بيلد
	@echo build2
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3؛ الـ help هنا من غير ألوان عشان الناتج يتقري)
$ make
  help         the list you are reading
  build        build the app image
$ sed -i 's/a-zA-Z_-/a-zA-Z0-9_-/' Makefile; grep -o '\^\[[^]]*\]' Makefile; make
^[a-zA-Z0-9_-]
  help         the list you are reading
  build        build the app image
  build2       بيلد
~~~

**ليه كده:**
- النمط [[^[a-zA-Z_-]+:]] معناه: الاسم كله من الحروف دي، وبعده [[:]] على طول. [[build2]] فيه [[2]]، والـ [[2]] مش في القايمة، فالـ regex مطابقش السطر، و [[build2]] اختفى من غير ما حد يقول.
- [[sed -i 's/a-zA-Z_-/a-zA-Z0-9_-/']] زوّد الأرقام، و [[grep -o]] بيبيّن النمط الجديد، و [[build2]] ظهر بوصفه العربي.

**الغلطة الشائعة:** تزوّد target جديد وتختبره بـ [[make build2]] بس، وهو شغّال فعلًا، فمتاخدش بالك إنه مش في القايمة. اللي بيعتمد على [[make help]] عشان يعرف الأوامر مش هيعرف إنه موجود. بعد أي target جديد، شغّل [[make]] لوحدها وبص.` },
            { lvl: 'تحدي', t: R`قسّم الـ Makefile: حط targets الداتابيز في [[mk/db.mk]] واعمل [[include mk/db.mk]] في الملف الأساسي، وشغّل [[make help]].`, done: R`في الأول كل الأسامي في العمود الأول بقت [[Makefile]] و [[mk/db.mk]] بدل اسم الـ target، لأن [[$(MAKEFILE_LIST)]] بقى فيه ملفين و [[grep]] بيكتب اسم الملف قبل كل سطر. بعد [[grep -hE]] الأسامي رجعت صح، والـ targets من الملفين ظاهرين.`, sol: R`~~~make Makefile
.DEFAULT_GOAL := help
.PHONY: help up

help: ## the list you are reading
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-12s %s\n", $$1, $$2}'

up: ## start the stack
	docker compose up -d

include mk/db.mk
~~~

~~~make mk/db.mk
.PHONY: migrate psql

migrate: ## apply the migrations in order
	@./scripts/migrate.sh

psql: ## open psql in the db container
	docker compose exec postgres psql -U app -d appdb
~~~

~~~text اتشغّل فعلًا (ubuntu:24.04، يوزر ali، GNU Make 4.3)
$ make
  Makefile     the list you are reading
  Makefile     start the stack
  mk/db.mk     apply the migrations in order
  mk/db.mk     open psql in the db container
$ sed -i 's/grep -E/grep -hE/' Makefile; make
  help         the list you are reading
  up           start the stack
  migrate      apply the migrations in order
  psql         open psql in the db container
~~~

**ليه كده:**
- [[$(MAKEFILE_LIST)]] فيه كل الملفات اللي make قراها بالترتيب: [[Makefile]] وبعده [[mk/db.mk]] بعد الـ [[include]].
- [[grep]] لما ياخد أكتر من ملف بيكتب اسم الملف قبل كل سطر: [[Makefile:up: ## start the stack]]. الـ awk قسّم عند أول [[:]]، فبقى العمود الأول اسم الملف.
- [[grep -h]] بيمنع اسم الملف، فالسطور رجعت تبدأ باسم الـ target، والأربعة ظاهرين من الملفين.

**الغلطة الشائعة:** الـ help شغّال تمام وانت عندك ملف واحد، فمتاخدش بالك إن فيه مشكلة لحد يوم ما تقسّم. حط [[-h]] من الأول، والنسخة اللي في المشروع التاني فيها كده.` },
          ],
          flag: "script",
          mac: ["both", "شغال زي ما هو."],
          deep: {
            why: "بعد شهرين الـ Makefile فيه ٢٠ target، وانت نفسك مش فاكر [[webhook-set]] بتعمل إيه. الـ README بيتنسي يتحدّث، إنما الشرح اللي جنب الـ target بيتعدّل معاه في نفس المكان.",
            how: R`[[$(MAKEFILE_LIST)]] متغير make فيه اسم الـ Makefile نفسه (وأي ملف متضمّن)، فالـ help بيقرا الملف اللي هو فيه.

[[grep -E]] بيطلّع السطور اللي شكلها: اسم target، ونقطتين، وأي حاجة، وبعدين [[## ]] وشرح. والـ [[$$]] في آخر الـ regex هي [[$]] (آخر السطر) متكتبة بطريقة make.

[[awk]] بيقسم كل سطر عند «النقطتين لحد الـ ##»، فالعمود الأول ([[$$1]]) اسم الـ target والتاني ([[$$2]]) الشرح. و [[%-12s]] في printf بيخلي الاسم ياخد ١٢ خانة دايمًا، فالشروحات تيجي تحت بعض في عمود. و [[\033[36m]] لون سماوي للاسم.

[[.DEFAULT_GOAL := help]] بيخلي [[make]] لوحدها تشغّل help حتى لو مش أول target.

والـ targets اللي من غير [[##]] (أوامر داخلية) مش بتظهر في القايمة، وده مقصود: تخبّي اللي مش محتاج حد يشغّله بإيده.`,
            when: "أي Makefile فيه أكتر من ٥ targets، أو مشروع هيستلمه حد تاني.",
            mistakes: R`[[$]] بدل [[$$]] في الـ regex أو في [[$$1]] بتاع awk، فـ make يفكها قبل ما توصل والأمر يقع بـ syntax error: [[Unterminated quoted string]] من الشيل لو الغلطة في الـ regex، و [[awk: line 1: syntax error]] لو في [[$$1]]. وأسامي targets بالعربي: printf بيعد بايتات مش حروف فالعمود يتلخبط، فخلي الأسامي إنجليزي والشرح عربي. و targets كتير من غير [[##]]، فمحدش يعرف إنها موجودة.`
          },
          teach: R`## الفكرة

الـ Makefile بيقرا نفسه: target اسمه [[help]] بيدوّر بـ [[grep]] على السطور اللي فيها [[## شرح]] جنب اسم target، و [[awk]] يطبعهم جدول. اتجرّب بـ GNU Make 4.3 على أوبونتو 24.04 كيوزر عادي ([[awk]] هناك هو [[mawk 1.3.4]]).

---

## ١. [[.DEFAULT_GOAL := help]]

[[make]] لوحدها بتشغّل أول target في الملف. [[.DEFAULT_GOAL]] متغير خاص بيغيّر ده: «لو محدش قال target، شغّل help». فمش لازم help يبقى أول واحد.

## ٢. [[.PHONY: help up logs migrate]]

زي أي درس make: الأسامي دي أوامر مش ملفات.

## ٣. [[help: ## القايمة دي]]

بالنسبة لـ make، أي حاجة بعد [[#]] تعليق، فـ [[## القايمة دي]] مش بتأثر على الـ target. احنا بنستغلها كـ «شرح» هيتقري بـ grep.

---

## ٤. السطر الطويل، من الأول للآخر

~~~text Makefile
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'
~~~

### الخطوة ١: make بيفك الدولارات

- [[$(MAKEFILE_LIST)]] متغير make فيه أسامي ملفات الـ Makefile اللي اتقرت. جربناه في ملف اسمه M2 فطبع [[[M2]]]. فالـ help بيقرا الملف اللي هو فيه.
- كل [[$$]] تبقى [[$]] قبل ما السطر يروح للشيل.
- [[@]] متطبعش السطر نفسه.

### الخطوة ٢: [[grep -E '^[a-zA-Z_-]+:.*?## .*$']]

[[-E]] (extended regex). والنمط:

| الحتة | معناها |
|---|---|
| [[^]] | أول السطر، فالاسم لازم يبدأ من أول السطر |
| [[[a-zA-Z_-]+]] | حرف إنجليزي أو [[_]] أو [[-]]، مرة أو أكتر (ده اسم الـ target) |
| [[:]] | النقطتين اللي بعد اسم الـ target |
| [[.*?]] | أي حاجة (في grep بتشتغل زي [[.*]]) |
| [[## ]] | علامة الشرح ومسافة |
| [[.*$]] | باقي السطر لحد الآخر |

grep لوحده على الملف:

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، awk هنا mawk 1.3.4، والملف فيه كمان target اسمه internal من غير ##)
$ grep -E '^[a-zA-Z_-]+:.*?## .*$' Makefile
help: ## القايمة دي
up: ## شغّل الـ stack
logs: ## تابع لوجات التطبيق
migrate: ## طبّق الـ migrations بالترتيب
~~~

[[internal:]] (target من غير [[##]]) مظهرش، ولا السطور اللي تحت الـ targets.

### الخطوة ٣: [[awk 'BEGIN {FS = ":.*?## "}; ...']]

[[awk]] بيقرا سطر سطر ويقسم كل سطر لأعمدة. [[BEGIN { }]] بيتنفذ مرة واحدة قبل أول سطر، و [[FS]] (field separator) هو الفاصل بين الأعمدة، وهنا regex: «النقطتين وأي حاجة لحد [[## ]]». فالسطر [[up: ## شغّل الـ stack]] بيتقسم:

~~~text الأعمدة
$1  =  up
$2  =  شغّل الـ stack
~~~

### الخطوة ٤: [[printf "  \033[36m%-12s\033[0m %s\n", $1, $2]]

| الحتة | معناها |
|---|---|
| [[\033[36m]] | كود لون: [[\033]] حرف ESC، و [[36]] سماوي |
| [[%-12s]] | النص الأول ([[$1]]) في ١٢ خانة، و [[-]] يعني لزّقه شمال وكمّل مسافات |
| [[\033[0m]] | رجّع اللون العادي |
| [[%s]] | النص التاني ([[$2]]) زي ما هو |
| [[\n]] | سطر جديد بعد كل target |

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، awk هنا mawk 1.3.4)
$ make | sed 's/\x1b\[[0-9;]*m//g'
  help         القايمة دي
  up           شغّل الـ stack
  logs         تابع لوجات التطبيق
  migrate      طبّق الـ migrations بالترتيب
$ make | head -1 | cut -c1-23 | cat -v
  ^[[36mhelp        ^[[0m
~~~

(الـ [[sed]] في أول أمر شال أكواد الألوان عشان تتقري هنا، والتاني بيوريها بـ [[cat -v]]: [[^[]] هو حرف ESC قبل [[36m]] و [[0m]].)

الأسامي ملوّنة وكلها واخدة ١٢ خانة، فالشروحات جت تحت بعض.

---

## ٥. باقي الـ targets

[[up]] و [[logs]] زي درس make. و [[@./scripts/migrate.sh]] بيشغّل سكربت من فولدر المشروع ([[./]] يعني من هنا)، و [[@]] متطبعش السطر.

---

## ٦. لما حاجة متظهرش (جربناها)

| المشكلة | اللي حصل |
|---|---|
| [[$]] واحدة في آخر الـ regex ([[.*$']]) | [[/bin/sh: 1: Syntax error: Unterminated quoted string]]: make قرا [[$']] كمتغير اسمه [[']] (فاضي)، فعلامة التنصيص اللي بتقفل الـ regex اختفت |
| [[$1]] بدل [[$$1]] في awk | [[awk: line 1: syntax error at or near ,]]: make شال [[$1]] و [[$2]] (فاضيين) |
| اسم فيه رقم ([[build2]]) أو نقطة ([[db.reset]]) | مش بيظهر، لأن النمط حروف و [[_]] و [[-]] بس |

~~~text اتشغّل فعلًا (ubuntu:24.04، GNU Make 4.3، awk هنا mawk 1.3.4؛ Mdollar فيه $ واحدة في آخر الـ regex، و Mawk فيه $1 بدل $$1، وآخر أمر بعد ما زوّدنا build2 و db.reset بشرح)
$ grep -o "'\^.*\$'" Mdollar; make -f Mdollar
'^[a-zA-Z_-]+:.*?## .*$'
/bin/sh: 1: Syntax error: Unterminated quoted string
make: *** [Mdollar:5: help] Error 2
$ grep -o "%s.n\", .*}" Mawk; make -f Mawk
%s\n", $1, $2}
awk: line 1: syntax error at or near ,
make: *** [Mawk:5: help] Error 2
$ make | sed 's/\x1b\[[0-9;]*m//g'
  help         القايمة دي
  up           شغّل الـ stack
  logs         تابع لوجات التطبيق
  migrate      طبّق الـ migrations بالترتيب
~~~
| [[##]] من غير مسافة بعدها | مش بيظهر، لأن النمط مستني [[## ]] وبعدها مسافة |
| اسم عربي | [[printf]] بيعد بايتات: [[printf '%-6s|' شغل]] طلع [[شغل|]] من غير مسافات، لأن الكلمة ٦ بايت |

---

## الخلاصة

| الحتة | بتعمل إيه |
|---|---|
| [[target: ## شرح]] | الشرح جنب الـ target، وهو تعليق بالنسبة لـ make |
| [[$(MAKEFILE_LIST)]] | أسامي ملفات الـ Makefile اللي make قراها، يعني الملف نفسه |
| [[grep -E '^[a-zA-Z_-]+:.*?## .*$$']] | السطور اللي فيها شرح |
| [[BEGIN {FS = ":.*?## "}]] في awk | الاسم في [[$$1]] والشرح في [[$$2]] |
| [[%-12s]] | عمود عرضه ١٢ |
| [[.DEFAULT_GOAL := help]] | [[make]] لوحدها = help |

> على الماك [[grep -E]] و [[awk]] نسخ BSD، وملاحظة الماك في الدرس بتقول السطر ده شغال عليهم زي ما هو (متجرّبش هنا).`,
          lines: [
            R`[[.DEFAULT_GOAL]] متغير خاص بيحدد الـ target اللي [[make]] لوحدها بتشغّله. افتراضيًا ده أول target في الملف، وهنا خليناه [[help]]، فأي حد يكتب [[make]] يشوف القايمة بدل ما يشغّل حاجة بالغلط.`,
            R`[[help]] و [[up]] و [[logs]] و [[migrate]] أسامي أوامر مش ملفات، فـ make بيشغّلهم دايمًا حتى لو فيه ملف أو فولدر بنفس الاسم.`,
            R`target اسمه [[help]]، والكلام بعد [[##]] شرحه. بالنسبة لـ make أي حاجة بعد [[#]] تعليق ومش بتأثر، إنما الـ grep اللي تحت بيدوّر عليها ويطبعها.`,
            R`[[@]] متطبعش السطر. [[grep -E]] بيقرا الـ Makefile نفسه ([[$(MAKEFILE_LIST)]]) ويطلّع السطور اللي شكلها «اسم ونقطتين وبعدين [[## ]] وشرح»، والـ pipe بيدّيها لـ [[awk]] اللي بيقسم كل سطر عند النقطتين و [[## ]] لعمودين، ويطبع الاسم ملوّن في ١٢ خانة والشرح جنبه. و [[$$]] في كل حتة عشان [[$]] واحدة توصل للشيل ولـ awk.`,
            R`target اسمه [[up]] وجنبه [[## شغّل الـ stack]]، فهيظهر في [[make help]] بالشرح ده. أي target عايزه يظهر في القايمة لازم سطره يكون فيه [[## ]] كده.`,
            R`أمر [[up]] (بيبدأ بـ Tab): [[docker compose up -d]] بيشغّل كل الخدمات في الخلفية ويرجعلك الترمنال.`,
            R`target [[logs]] بشرح، فبيظهر في القايمة سطر تاني: [[logs]] وجنبه «تابع لوجات التطبيق».`,
            R`أمر [[logs]]: تابع اللوج وهو بيتكتب ([[-f]]) بادئ من آخر ١٠٠ سطر ([[--tail=100]]) لخدمة [[app]] بس، لحد ما تدوس [[Ctrl+C]].`,
            R`target [[migrate]] بشرح، فيبقى التالت في القايمة. والشرح بيقول «بالترتيب» عشان اللي بيقرا القايمة يعرف إن الأمر بيطبّق ملفات كتير ورا بعض.`,
            R`بيشغّل سكربت [[migrate.sh]] من فولدر [[scripts]] ([[./]] يعني من فولدر المشروع اللي make شغال فيه)، و [[@]] متطبعش السطر. والسكربت لازم يكون ليه صلاحية تشغيل ([[chmod +x]]) وإلا يطلع [[Permission denied]].`,
          ],
          sol: R`[[make]] لوحدها بتطبع قايمة بالـ targets اللي جنبها [[##]] بس، كل واحد في سطر: [[help]] وجنبه [[القايمة دي]]، و [[up]] وجنبه [[شغّل الـ stack]]... والأسامي ملوّنة ومحاذية في عمود. أي target من غير [[##]] مش هيظهر، ودي طريقة تخبّي بيها الـ targets الداخلية.

لو [[make]] لوحدها شغّلت target تاني بدل help، يبقى [[.DEFAULT_GOAL := help]] ناقص أو مكتوب غلط. ولو target معين مش ظاهر، غالبًا اسمه فيه رقم أو نقطة (النمط بيقبل حروف و [[_]] و [[-]] بس)، أو مفيش مسافة بعد [[##]]. ولو [[make]] طلّع [[Syntax error: Unterminated quoted string]] أو [[awk: line 1: syntax error at or near ,]]، يبقى كتبت [[$]] واحدة بدل [[$$]] في الـ grep أو الـ awk.`,
          ref: [
            { t: R`GNU make manual: Special Variables (.DEFAULT_GOAL و MAKEFILE_LIST) و Include`, url: "https://www.gnu.org/software/make/manual/make.html" },
            { t: R`grep(1): -E و -h`, url: "https://man7.org/linux/man-pages/man1/grep.1.html" },
            { t: R`awk(1p): FS و printf`, url: "https://man7.org/linux/man-pages/man1/awk.1p.html" },
          ],
          pre: [
            "bash/make",
            "bash/grep",
            "bash/awk",
          ],
        }
      ]
    }
]);
