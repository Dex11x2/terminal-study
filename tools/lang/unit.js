// Small jobs of building a language unit from lesson chunks (English, or any course that follows tools/lang/WRITING.md).
//   node tools/lang/unit.js add <unit.js> <chunk.js>…        append lessons at the end of the unit's last items: [ ]
//   node tools/lang/unit.js unbold <file>…                   drop ** inside [[code]]
//   node tools/lang/unit.js count <file>…                    blocks labelled «(٦٠ كلمة)» whose real word count differs
//   node tools/lang/unit.js gloss < lines                    «forms | base | meaning» into js/lang-en.js, skipping known forms
//   node tools/lang/unit.js names people "A B" places "C D"  names the word tap should not translate
//   node tools/lang/unit.js replace <file> <pairs.txt>       old / => / new, pairs separated by %% (each old once; **ALL** prefix = every time)
//   node tools/lang/unit.js yt "<query>"…                    id | channel | length | title from YouTube's public search page
//   node tools/lang/unit.js gate <course> <N>                every check of a written unit (npm run check, --lint, --words, missing items)
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");
const root = path.join(__dirname, "..", "..");
const EN = path.join(root, "js", "lang-en.js");
const [job, ...args] = process.argv.slice(2);
const read = (f) => fs.readFileSync(f, "utf8");

const jobs = {
  add([file, ...chunks]) {
    let s = read(file);
    for (const c of chunks) {
      const i = s.lastIndexOf("\n      ]\n    },\n");
      if (i < 0) throw new Error("end of items not found in " + file);
      s = s.slice(0, i) + "\n" + read(c).replace(/\n+$/, "") + s.slice(i);
    }
    fs.writeFileSync(file, s);
  },
  unbold(files) {
    for (const f of files) {
      let n = 0;
      const s = read(f).replace(/\[\[[^\]\n]*\]\]/g, (m) => (m.includes("**") ? (n++, m.replace(/\*\*/g, "")) : m));
      if (n) { fs.writeFileSync(f, s); console.log(f, n); }
    }
  },
  count(files) {
    const num = (x) => +x.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    for (const f of files) {
      const s = read(f);
      for (const m of s.matchAll(/~~~en([^\n]*)\n([\s\S]*?)~~~/g)) {
        const before = s.slice(Math.max(0, m.index - 160), m.index).split("\n").filter((x) => x.trim()).pop() || "";
        // «(١)» alone is a title's number, not a count
        const lab = /\(([٠-٩]+)(?: كلمة[^)]*)?\)/.exec(m[1]) || /\(([٠-٩]+) كلمة/.exec(before);
        if (!lab) continue;
        const text = m[2].split("\n").map((l) => l.split(" || ")[0].replace(/^[A-Za-z]+: /, "")).join(" ");
        const n = text.split(/\s+/).filter((x) => /[A-Za-z0-9]/.test(x)).length;
        if (n !== num(lab[1])) console.log(`${path.basename(f)}: said ${num(lab[1])}, is ${n} | ${text.trim().slice(0, 60)}`);
      }
    }
  },
  gloss() {
    const lines = read(0).trim().split("\n");
    let s = read(EN);
    const have = new Set();
    for (const l of /EN_FIX_SRC = `([\s\S]*?)`/.exec(s)[1].trim().split("\n")) for (const w of l.split(" | ")[0].split(" ")) have.add(w);
    const add = lines.filter((l) => {
      const w = l.split(" | ")[0].split(" ")[0];
      if (have.has(w)) console.log("have", w);
      return !have.has(w);
    });
    s = s.replace(/(registration \| - \|[^\n]*\n)/, (x) => x + add.map((l) => l + "\n").join(""));
    fs.writeFileSync(EN, s);
  },
  names(a) {
    let s = read(EN);
    for (let i = 0; i < a.length; i += 2) {
      const set = { people: "EN_PEOPLE", places: "EN_PLACES" }[a[i]];
      if (!set) throw new Error("people or places, not " + a[i]);
      s = s.replace(new RegExp(`(const ${set} = new Set\\(')([^']*)`), (m, p, list) => {
        const have = new Set(list.split(" "));
        return p + list + a[i + 1].split(" ").filter((x) => !have.has(x)).map((x) => " " + x).join("");
      });
    }
    fs.writeFileSync(EN, s);
  },
  replace([file, pairs]) {
    let s = read(file), bad = 0;
    for (const b of read(pairs).replace(/\r/g, "").split("\n%%\n")) {
      const [o, n] = b.replace(/\n$/, "").split("\n=>\n");
      const all = o.startsWith("**ALL**"), old = all ? o.slice(7) : o;
      const c = s.split(old).length - 1;
      if (n === undefined || c < 1 || (c > 1 && !all)) { console.log(c, "x", old.slice(0, 90)); bad++; continue; }
      s = s.split(old).join(n);
    }
    fs.writeFileSync(file, s);
    console.log("not applied:", bad);
    if (bad) process.exitCode = 1;
  },
  async yt(queries) {
    for (const q of queries) {
      const r = await fetch("https://www.youtube.com/results?hl=en&gl=GB&search_query=" + encodeURIComponent(q), { headers: { "user-agent": "Mozilla/5.0", "accept-language": "en" }, signal: AbortSignal.timeout(30000) });
      const m = (await r.text()).match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/);
      console.log("## " + q);
      if (!m) { console.log("no data", r.status); continue; }
      const out = [];
      const walk = (o) => {
        if (!o || typeof o !== "object") return;
        const v = o.videoRenderer;
        if (v) out.push([v.videoId, v.ownerText?.runs?.[0]?.text, v.lengthText?.simpleText, v.title?.runs?.map((x) => x.text).join("")].join(" | "));
        for (const k in o) walk(o[k]);
      };
      walk(JSON.parse(m[1]));
      console.log(out.slice(0, 9).join("\n"));
    }
  },
  gate([course, n]) {
    const lang = course.split("-")[0];
    const run = (cmd, env) => spawnSync(cmd, { cwd: root, shell: true, encoding: "utf8", maxBuffer: 1e9, env: { ...process.env, ...env } });
    const c = run("npm run check", { LANG_DRAFT: lang });
    console.log((c.stdout + c.stderr).trim().split("\n").filter((l) => l && !/^(>|الشرح|المراجعة)/.test(l)).slice(-25).join("\n"));
    const tool = `node tools/lang/syllabus.js ${course}`;
    if (n) console.log(run(`${tool} --lint ${n}`).stdout + run(`${tool} --words ${n}`).stdout);
    console.log(run(tool).stdout.split(/^(?=## ناقص)/m)[1] || "no missing items");
    if (c.status) process.exitCode = 1;
  },
};
if (!jobs[job]) { console.log(read(__filename).split("\n").filter((l) => l.startsWith("//")).join("\n")); process.exit(job ? 1 : 0); }
Promise.resolve(jobs[job](args)).catch((e) => { console.error(e.message); process.exit(1); });
