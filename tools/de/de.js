// The language courses' checks and audio (German, and English with --lang en). Reads every foreign line of the language tabs
// (LANG_INFO in js/lang.js says which tabs; the ~~~de / ~~~en, ~~~words,
// ~~~dictate, ~~~speak, ~~~hear and ~~~read fences in js/tabs/dea1/), the same way js/lang.js reads them on the page.
// Lines with no sound (the questions and options of ~~~hear, every line of ~~~read) come back with audio: false: lt checks them, audio skips them.
//   node tools/de/de.js list            every line, its voice and its audio file (and which files are missing)
//   node tools/de/de.js audio           makes the missing mp3s with Piper in Docker, has whisper write each one back, and
//                                       records what it heard in audio/de/index.json; prints every line whisper heard differently
//   node tools/de/de.js lt [04.js]      sends every line (or one file's lines) to LanguageTool (docker run -d --name lt -p 127.0.0.1:8010:8081 meyay/languagetool)
//   node tools/de/de.js audio --cb      the same with Chatterbox on the GPU (image de-cb, tools/de/chatterbox), the course voice
//   node tools/de/de.js cb start|status|collect   remakes every file with Chatterbox in a detached container (hours)
//   node tools/de/de.js prune           lists mp3s no line uses any more (deletes them with --yes)
//   node tools/de/de.js export [dir]    writes CSV/TXT/JSON/ZIP of every unique German audio clip for external TTS tools
//                                       (--missing: only the clips that have no mp3 yet)
//                                       (LANG_TAB=ena2 … export --missing --files 01.js,02.js: one course, chosen unit files)
//                                       (--parts [chars]: plain text to read aloud, whole and in parts of one unit and one voice)
//   node tools/de/de.js import <src>    imports external audio files (.mp3/.wav/.m4a/.zip) by hash or index into audio/de/
//                                       (--manifest <export>/de-audio-all.json: the numbers come from that export, e.g. an export --missing)
//   node tools/de/de.js manifest --lang en   writes audio/en.txt, the committed list of a language whose clips are not in git (tools/lang/audio.js)
//   node tools/de/de.js list --lang en     the same commands for another language: its tabs, audio/en, .cache/en, en-audio-all.*
// tools/check.js uses collect() so a line without its audio fails `npm run check`.
const fs = require('fs'), path = require('path'), vm = require('vm'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..', '..');
const li = process.argv.indexOf('--lang');
const CODE = li > 0 ? process.argv.splice(li, 2)[1] : 'de';
const AUDIO = path.join(ROOT, 'audio', CODE), INDEX = path.join(AUDIO, 'index.json');

// deHash, deLine, deSpeakers and deFile come from js/lang.js itself, so the file names can't drift apart
const ctx = { console };
vm.runInNewContext(['lang.js', 'lang-en.js'].map(f => path.join(ROOT, 'js', f)).filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n') + '\n;this.L = {deHash, deLine, deSpeakers, deFile, deExample, langOf, LANG_INFO};', ctx);
const { deLine, deSpeakers, deFile, deExample, langOf, LANG_INFO } = ctx.L;
if (!Object.values(LANG_INFO).some(i => i.code === CODE)) { console.error(`no tab speaks «${CODE}» (LANG_INFO in js/lang.js)`); process.exit(1); }
const speech = langOf(CODE).speech;
const CLIPS = require('../lang/audio.js'); // the folder, or the committed list where the folder isn't
const onHand = CLIPS.here(CODE), recorded = l => CLIPS.has(onHand, l.file);
// a language whose audio stays out of git: its list follows the folder
const relist = add => { if (CLIPS.TRACKED.includes(CODE)) return; const n = CLIPS.write(CODE, add); console.log(`audio/${CODE}.txt: ${n.normal} normal and ${n.slow} slow clips (commit it; the clips go up with tools/deploy.sh audio)`); };

function collect() {
  const lines = [];
  for (const [tab, { code }] of Object.entries(LANG_INFO)) {
    if (process.env.LANG_TAB && tab !== process.env.LANG_TAB) continue; // LANG_TAB=ena2: one course's lines only (an export for one course)
    const from = lines.length;
    const dir = path.join(ROOT, 'js', 'tabs', tab);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) {
      const src = fs.readFileSync(path.join(dir, f), 'utf8');
      // a fence can close right before the template's backtick («~~~`,»): that line ends it too
      // … and one can open right after it (sol: R`~~~hear): without that branch those lines never reach the recording list
      for (const m of src.matchAll(/^(?:[ \t]*|[^\n]*`)~~~(de|en|words|dictate|speak|hear)([^\n]*)\n([\s\S]*?)^[ \t]*~~~[ \t]*(?:`.*)?$/gm)) {
        const kind = m[1] === 'en' ? 'de' : m[1], head = m[2].trim(), sp = deSpeakers(head), at = f + ':' + (src.slice(0, m.index).split('\n').length + 1);
        for (const raw of m[3].split('\n')) {
          const l = raw.trim();
          if (!l) continue;
          if (kind === 'words') {
            const [w, ar, ex] = l.split(' | ').map(s => (s || '').trim());
            lines.push({ text: w, voice: 'm', at, kind, ar });
            const [exT, exV] = deExample(ex);
            if (exT) lines.push({ text: exT, voice: exV, at, kind, ar: '' });
          } else {
            // questions and options have no sound, and neither has a reading text; their German still goes to LanguageTool
            if (kind === 'read' || (kind === 'hear' && (l.startsWith('? ') || l.startsWith('- ')))) {
              const t = l.replace(/^[?-] /, '').split(' || ')[0].replace(/ \*$/, '').trim();
              if (t) lines.push({ text: t, voice: '', at, kind, audio: false });
              continue;
            }
            const x = deLine(l, kind === 'de' || kind === 'hear' ? sp : {});
            // a dictation line «S, A, L, A, H => Salah» sounds its left side; the right side is only the answer
            lines.push({ text: kind === 'dictate' ? x.de.split(' => ')[0] : x.de, voice: x.voice, at, kind, ar: x.ar });
          }
        }
      }
    }
    for (const l of lines.slice(from)) { l.code = code; if (l.audio !== false) l.file = deFile(l.text, l.voice, code); }
  }
  return lines;
}
const unique = lines => {
  const m = new Map();
  for (const l of lines) {
    const prev = m.get(l.file);
    if (!prev) m.set(l.file, { ...l });
    else if (!prev.ar && l.ar) prev.ar = l.ar;
  }
  return [...m.values()];
};
const readIndex = () => fs.existsSync(INDEX) ? JSON.parse(fs.readFileSync(INDEX, 'utf8')) : {};
// what whisper wrote vs the line: case, punctuation and spacing don't count, and numbers it writes as digits are fine
// whisper writes numbers as digits («dreizehn» -> «13»), so number words 0–99 become digits on both sides before comparing
const UNITS = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TENS = { zwanzig: 20, dreißig: 30, vierzig: 40, fünfzig: 50, sechzig: 60, siebzig: 70, achtzig: 80, neunzig: 90, hundert: 100 };
const numWord = w => {
  if (UNITS.includes(w)) return UNITS.indexOf(w);
  if (w === 'ein' || w === 'eine') return null;
  if (TENS[w]) return TENS[w];
  const m = w.match(/^(ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)und(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)$/);
  return m ? TENS[m[2]] + (m[1] === 'ein' ? 1 : UNITS.indexOf(m[1])) : null;
};
const norm = s => (s || '').toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim()
  .split(' ').map(w => { const n = numWord(w); return n === null ? w : String(n); }).join(' ');

// the same score as tools/de/cb.py, plus compound-split & gerne/gern normalization so valid splits aren't penalized
const NUMW = /^(null|eins?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|\p{L}*zehn|\p{L}*zig|\p{L}*ßig|hundert|\p{L}*tausend\p{L}*|\p{L}*hundert\p{L}*|\d+)$/u;
const ABBR = new Set(['cm', 'mm', 'm', 'km', 'kg', 'g', 'l', 'ml', 'qm', 'm²', 'ca', 'z', 'b']);
const toks = s => (s || '').toLowerCase().replace(/'/g, '').match(/[\p{L}\p{N}_²]+/gu) || [];
const normTok = w => (w === 'gerne' ? 'gern' : w);
function mergeCompounds(ws, refSet) {
  const out = [];
  for (let i = 0; i < ws.length; i++) {
    if (i + 1 < ws.length && !refSet.has(ws[i]) && refSet.has(ws[i] + ws[i + 1])) {
      out.push(ws[i] + ws[i + 1]);
      i++;
    } else out.push(ws[i]);
  }
  return out;
}
function scoreParts(text, heard) {
  let wt = toks(text).map(normTok).filter(w => !NUMW.test(w));
  let gt = toks(heard).map(normTok).filter(w => !NUMW.test(w) && !ABBR.has(w));
  const wSet = new Set(wt), gSet = new Set(gt);
  wt = mergeCompounds(wt, gSet);
  gt = mergeCompounds(gt, wSet);
  const count = ws => ws.reduce((m, w) => m.set(w, (m.get(w) || 0) + 1), new Map());
  const want = count(wt), got = count(gt);
  const n = wt.length;
  if (!n) return { score: 1, hit: 0, extra: 0 };
  let hit = 0, extra = 0;
  for (const [w, c] of want) hit += Math.min(c, got.get(w) || 0);
  for (const [w, c] of got) extra += Math.max(0, c - (want.get(w) || 0));
  return { score: Math.max(0, Math.round((hit - extra) / n * 100) / 100), hit, extra };
}
function score(text, heard) { return scoreParts(text, heard).score; }

// Chatterbox repeats some short lines in all 3 takes («unfreundlich, unfreundlich»), where Piper says them cleanly. So a
// Chatterbox file under 0.9 is made with Piper too, and the one whisper hears better stays (engine: "piper", and the
// Chatterbox result kept under cb, so cb start doesn't queue it again).
function piperFallback(idx) {
  const weak = Object.entries(idx).filter(([, r]) => r.engine === 'cb' && score(r.text, r.heard) < 0.9);
  if (!weak.length) return 0;
  const dir = path.join(ROOT, '.cache', 'de', 'fallback');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'jobs.json'), JSON.stringify(weak.map(([f, r]) => ({ text: speech(r.text), voice: r.voice, out: '.cache/de/fallback/' + f }))));
  console.log(`${weak.length} Chatterbox files under 0.9: trying Piper on them…`);
  const res = JSON.parse(execFileSync('docker', ['run', '--rm', '-v', ROOT + ':/w', '-w', '/w', 'de-tools', 'python', 'tools/de/tts.py', '.cache/de/fallback/jobs.json'],
    { encoding: 'utf8', maxBuffer: 64 << 20, env: { ...process.env, MSYS_NO_PATHCONV: '1' }, stdio: ['ignore', 'pipe', 'ignore'] }));
  let n = 0;
  for (const p of res) {
    const f = path.basename(p.out), r = idx[f];
    const missing = !fs.existsSync(path.join(AUDIO, f));
    const cb = scoreParts(r.text, r.heard), pi = scoreParts(r.text, p.heard);
    if (missing || pi.score > cb.score || (pi.score === cb.score && pi.hit >= cb.hit && pi.extra < cb.extra)) {
      fs.copyFileSync(path.join(ROOT, p.out), path.join(AUDIO, f));
      idx[f] = { text: r.text, voice: r.voice, heard: p.heard, score: pi.score, take: p.take, engine: 'piper', cb: { heard: r.heard, score: cb.score } };
      n++;
      console.log(`  piper ${pi.score} > cb ${cb.score}  «${r.text}»`);
    }
  }
  fs.rmSync(dir, { recursive: true, force: true });
  return n;
}

const csvCell = v => '"' + String(v ?? '').replace(/[\r\n]+/g, ' ').replace(/"/g, '""') + '"';
const flatCell = v => String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim();
const psQuote = s => String(s).replace(/'/g, "''");
const refreshOk = idx => { for (const r of Object.values(idx)) r.ok = r.engine === 'external' && !r.heard ? true : norm(r.heard) === norm(r.text); };
const EXPORT_DIR = path.join(ROOT, '.cache', CODE, 'whatsapp-export');

/** Exports all unique sounded lines of the language to CSV, TSV (.txt), JSON, and ZIP for external TTS generation. */
function exportAudioList(all, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const rows = all.map((l, i) => ({
    num: String(i + 1).padStart(4, '0'),
    file: path.basename(l.file),
    voice: l.voice,
    tts_text: speech(l.text),
    display_text: l.text,
    ar: l.ar || '',
    kind: l.kind,
    at: l.at,
  }));
  const cols = ['num', 'file', 'voice', 'tts_text', 'display_text', 'ar', 'kind', 'at'];
  const csv = '\uFEFF' + [cols.join(','), ...rows.map(r => cols.map(k => csvCell(r[k])).join(','))].join('\r\n') + '\r\n';
  const tsv = [cols.join('\t'), ...rows.map(r => cols.map(k => flatCell(r[k])).join('\t'))].join('\n') + '\n';
  const jsonPath = path.join(outDir, CODE + '-audio-all.json');
  const csvPath = path.join(outDir, CODE + '-audio-all.csv');
  const txtPath = path.join(outDir, CODE + '-audio-all.txt');
  const zipPath = path.join(outDir, CODE + '-audio-export.zip');
  fs.writeFileSync(csvPath, csv, 'utf8');
  fs.writeFileSync(txtPath, tsv, 'utf8');
  fs.writeFileSync(jsonPath, JSON.stringify(rows, null, 2) + '\n', 'utf8');
  fs.rmSync(zipPath, { force: true });
  try {
    if (process.platform === 'win32') {
      execFileSync('powershell', ['-NoProfile', '-Command', `Compress-Archive -LiteralPath '${psQuote(csvPath)}','${psQuote(txtPath)}','${psQuote(jsonPath)}' -DestinationPath '${psQuote(zipPath)}' -Force`], { stdio: 'ignore' });
    } else {
      execFileSync('zip', ['-j', '-q', zipPath, csvPath, txtPath, jsonPath], { stdio: 'ignore' });
    }
  } catch (e) { /* zip optional; CSV and TXT already written */ }
  const m = rows.filter(r => r.voice === 'm').length, f = rows.length - m;
  console.log(`Exported ${rows.length} unique ${CODE} audio clips (${m} male m, ${f} female f) to ${outDir}:`);
  console.log('  - ' + CODE + '-audio-all.txt  (TSV plain text, WhatsApp-safe on all devices)');
  console.log('  - ' + CODE + '-audio-all.csv  (UTF-8 BOM Excel CSV)');
  console.log('  - ' + CODE + '-audio-all.json (structured JSON)');
  if (fs.existsSync(zipPath)) console.log('  - ' + CODE + '-audio-export.zip (bundle of CSV + TXT + JSON for WhatsApp)');
}

// English as it is read aloud, for the export only (a file's name still comes from the line as the page shows it): phone and order
// numbers digit by digit, a postcode by letters, a score, and no brackets or gap marks, which a voice tool would say or trip on.
const DIGIT = ['oh', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const digits = n => n.replace(/(\d)\1|\d/g, (m, twin) => ' ' + (twin ? 'double ' : '') + DIGIT[m[0]]).trim();
const aloudEn = s => s
  .replace(/\s*\(\d\) …/g, '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/ \/ /g, ' ').replace(/(\d)–0\b/g, '$1 nil')
  .replace(/\b([A-Z]{1,2})(\d) (\d)([A-Z]{2})\b/g, (m, a, b, c, e) => [...a].join(' ') + ' ' + DIGIT[b] + ', ' + DIGIT[c] + ' ' + [...e].join(' '))
  .replace(/\b\d{5,6}\b(?: \d{3,6}\b)?/g, m => m.split(' ').map(digits).join(', '))
  .replace(/ +/g, ' ').trim();

/** The same list as files to read aloud: the whole course as one plain text, and cut into parts of one unit and one voice each
 *  (a part = one long recording, named by its number). The json keeps every clip's part, in the order of the recordings. */
function exportParts(all, outDir, max, byVoice) {
  const groups = new Map(); // unit file → m, then f: a cut clip doesn't care who spoke before it, and one recording has one voice
  for (const l of all) { const u = byVoice ? 'all.js' : l.at.split(':')[0]; if (!groups.has(u)) groups.set(u, { m: [], f: [] }); groups.get(u)[l.voice].push(l); }
  const parts = [];
  for (const [u, g] of groups) for (const voice of ['m', 'f']) {
    let cur = null;
    for (const l of g[voice]) {
      // a lone word or a title gets a full stop: it makes the reader (or the voice tool) pause, and the cut goes in that pause
      const said = CODE === 'en' ? aloudEn(speech(l.text)) : speech(l.text).trim(), line = /[.!?…]["”’)]*$/.test(said) ? said : said.replace(/[,;:]$/, '') + '.';
      if (!cur || cur.size + line.length > max) parts.push(cur = { unit: u.replace('.js', ''), voice, size: 0, rows: [] });
      cur.rows.push({ ...l, line }); cur.size += line.length + 1;
    }
  }
  const dir = path.join(outDir, 'parts');
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const rows = [], whole = [];
  parts.forEach((p, i) => {
    const no = String(i + 1).padStart(3, '0');
    const text = p.rows.map(r => r.line).join('\n');
    fs.writeFileSync(path.join(dir, `${no}-${p.voice === 'f' ? 'female' : 'male'}.txt`), text + '\n', 'utf8');
    whole.push(`=== ${no} | unit ${p.unit} | ${p.voice === 'f' ? 'female' : 'male'} | ${p.rows.length} lines ===\n\n${text}`);
    for (const r of p.rows) rows.push({ num: String(rows.length + 1).padStart(4, '0'), part: i + 1, file: path.basename(r.file), voice: r.voice, tts_text: r.line, display_text: r.text, ar: r.ar || '', kind: r.kind, at: r.at });
  });
  fs.writeFileSync(path.join(outDir, CODE + '-full-text.txt'), whole.join('\n\n') + '\n', 'utf8');
  fs.writeFileSync(path.join(outDir, CODE + '-audio-all.json'), JSON.stringify(rows, null, 2) + '\n', 'utf8');
  console.log(`${rows.length} lines in ${parts.length} parts (${parts.filter(p => p.voice === 'm').length} male, ${parts.filter(p => p.voice === 'f').length} female) in ${outDir}: ${CODE}-full-text.txt, parts/, ${CODE}-audio-all.json`);
}

function walkFiles(dir, acc = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkFiles(p, acc);
    else if (e.isFile()) acc.push(p);
  }
  return acc;
}

function matchTarget(filePath, byHash, byNum) {
  const stem = path.basename(filePath, path.extname(filePath)).toLowerCase();
  if (byHash.has(stem)) return byHash.get(stem);
  const hashHit = stem.match(/(?:^|[^0-9a-f])([0-9a-f]{8})(?:$|[^0-9a-f])/);
  if (hashHit && byHash.has(hashHit[1])) return byHash.get(hashHit[1]);
  const numHit = stem.match(/^0*(\d{1,4})(?:$|[^\da-z])/) || stem.match(/(?:^|[^\da-z])0*(\d{1,4})$/);
  if (numHit && byNum.has(Number(numHit[1]))) return byNum.get(Number(numHit[1]));
  return null;
}

function hasLocalFfmpeg() {
  try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; }
}

function toNormalizedMp3(srcPath, dstPath, useLocalFfmpeg) {
  if (useLocalFfmpeg) {
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', srcPath, '-ac', '1', '-b:a', '48k', dstPath], { stdio: 'inherit' });
    return;
  }
  const stage = path.join(ROOT, '.cache', CODE, 'import-conv');
  fs.mkdirSync(stage, { recursive: true });
  const tmpIn = path.join(stage, 'in' + path.extname(srcPath).toLowerCase());
  const tmpOut = path.join(stage, 'out.mp3');
  fs.copyFileSync(srcPath, tmpIn);
  execFileSync('docker', ['run', '--rm', '-v', ROOT + ':/w', '-w', '/w', 'de-tools', 'ffmpeg', '-loglevel', 'error', '-y',
    '-i', `.cache/${CODE}/import-conv/` + path.basename(tmpIn), '-ac', '1', '-b:a', '48k', `.cache/${CODE}/import-conv/out.mp3`],
    { env: { ...process.env, MSYS_NO_PATHCONV: '1' }, stdio: 'inherit' });
  fs.copyFileSync(tmpOut, dstPath);
  fs.rmSync(stage, { recursive: true, force: true });
}

/** Imports recorded audio files from a folder or zip into audio/<code>/ (or audio/<code>/slow with --slow). */
function importAudioDir(all, srcInput, { dryRun = false, reencode = false, slow = false, manifest = null } = {}) {
  if (!srcInput || !fs.existsSync(srcInput)) {
    console.error('Usage: node tools/de/de.js import <folder-or-zip> [--dry-run] [--reencode] [--slow] [--manifest <export>/de-audio-all.json]');
    process.exit(1);
  }
  const exts = new Set(['.mp3', '.wav', '.m4a', '.aac', '.ogg', '.opus', '.flac', '.webm']);
  let scanDir = path.resolve(srcInput), tmpUnzip = null;
  if (fs.statSync(scanDir).isFile() && /\.zip$/i.test(scanDir)) {
    tmpUnzip = path.join(ROOT, '.cache', CODE, 'import-tmp');
    fs.rmSync(tmpUnzip, { recursive: true, force: true });
    fs.mkdirSync(tmpUnzip, { recursive: true });
    if (process.platform === 'win32') {
      execFileSync('powershell', ['-NoProfile', '-Command', `Expand-Archive -LiteralPath '${psQuote(scanDir)}' -DestinationPath '${psQuote(tmpUnzip)}' -Force`], { stdio: 'inherit' });
    } else {
      execFileSync('unzip', ['-q', '-o', scanDir, '-d', tmpUnzip], { stdio: 'inherit' });
    }
    scanDir = tmpUnzip;
  }
  try {
    // a file named by its number («0003.mp3») is the number in the export it was recorded from: a partial export
    // (export --missing) numbers from 1 again, so its import must name that export's json, or 0003 lands on the full list's line 3
    const manifestPath = manifest ? path.resolve(manifest) : path.join(EXPORT_DIR, CODE + '-audio-all.json');
    if (manifest && !fs.existsSync(manifestPath)) { console.error('No manifest at ' + manifestPath); process.exit(1); }
    const byHash = new Map(), byNum = new Map();
    for (const l of all) byHash.set(path.basename(l.file, '.mp3').toLowerCase(), l);
    if (fs.existsSync(manifestPath)) {
      for (const row of JSON.parse(fs.readFileSync(manifestPath, 'utf8'))) {
        const l = byHash.get(path.basename(row.file, '.mp3').toLowerCase());
        if (l) byNum.set(Number(row.num), l);
      }
    } else all.forEach((l, i) => byNum.set(i + 1, l));

    const found = walkFiles(scanDir).filter(p => exts.has(path.extname(p).toLowerCase()));
    const matched = new Map(), unmatched = [], invalid = [];
    for (const p of found) {
      if (fs.statSync(p).size < 128) { invalid.push(p); continue; }
      const target = matchTarget(p, byHash, byNum);
      if (!target) { unmatched.push(p); continue; }
      matched.set(path.basename(target.file), { src: p, target });
    }
    const needConvert = [...matched.values()].filter(m => reencode || path.extname(m.src).toLowerCase() !== '.mp3').length;
    console.log(`Found ${found.length} audio files -> ${matched.size} matched of ${all.length} expected, ${all.length - matched.size} uncovered, ${unmatched.length} unmatched, ${invalid.length} empty/tiny`);
    if (unmatched.length) console.log('  Sample unmatched:', unmatched.slice(0, 5).map(p => path.basename(p)).join(', '));
    if (dryRun) for (const [fname, { src, target }] of [...matched].slice(0, 5)) console.log(`  ${path.basename(src)} -> ${fname}  ${target.text}`);
    if (dryRun || !matched.size) return;

    const outDir = slow ? path.join(AUDIO, 'slow') : AUDIO;
    fs.mkdirSync(outDir, { recursive: true });
    const useLocalFfmpeg = needConvert ? hasLocalFfmpeg() : false;
    const idx = readIndex(), today = new Date().toISOString().slice(0, 10);
    for (const [fname, { src, target }] of matched) {
      const dst = path.join(outDir, fname);
      if (reencode || path.extname(src).toLowerCase() !== '.mp3') toNormalizedMp3(src, dst, useLocalFfmpeg);
      else fs.copyFileSync(src, dst);
      if (slow) {
        const prev = idx[fname] || { text: target.text, voice: target.voice, heard: '', ok: true, engine: 'external' };
        idx[fname] = { ...prev, slow: true, importedAt: today };
      } else {
        const prev = idx[fname] || {};
        idx[fname] = { text: target.text, voice: target.voice, heard: '', ok: true, engine: 'external', ...(prev.slow ? { slow: true } : {}), importedAt: today };
      }
    }
    fs.writeFileSync(INDEX, JSON.stringify(Object.fromEntries(Object.entries(idx).sort()), null, 1) + '\n');
    console.log(`Imported ${matched.size} files into ${path.relative(ROOT, outDir)} and updated audio/${CODE}/index.json.`);
    relist(true);
  } finally {
    if (tmpUnzip) fs.rmSync(tmpUnzip, { recursive: true, force: true });
  }
}

// the lines that need an mp3 (check.js, list, audio, prune)
const sounded = () => collect().filter(l => l.audio !== false);
module.exports = { collect, sounded };

if (require.main === module) {
  const cmd = process.argv[2] || 'list';
  // the generated voices were tuned for German; every course since then is the owner's recordings only
  if (CODE !== 'de' && ['audio', 'cb', 'fallback'].includes(cmd)) { console.error(`«${cmd}» makes German voices. ${CODE}: export --missing, record, split, import.`); process.exit(1); }
  const every = collect().filter(l => l.code === CODE), lines = every.filter(l => l.audio !== false), all = unique(lines);
  if (cmd === 'list') {
    for (const l of all) console.log((recorded(l) ? '  ' : '✗ ') + l.voice + ' ' + path.basename(l.file) + '  ' + l.text);
    console.log(`${lines.length} lines, ${all.length} audio files, ${all.filter(l => !recorded(l)).length} missing${CLIPS.folder(CODE) ? '' : ` (no audio/${CODE} here: read from audio/${CODE}.txt)`}`);
  }
  // Chatterbox downloads a 34 MB word splitter (spacy_ontonotes, for Chinese) into ~/.pkuseg the first time it runs; a
  // container made with --rm forgets it, so every run downloaded it again (and one run died when the download broke)
  const CB_KEEP = ['-v', path.join(ROOT, '.cache', 'de', 'pkuseg') + ':/root/.pkuseg'];
  if (cmd === 'audio') {
    fs.mkdirSync(AUDIO, { recursive: true });
    const idx = readIndex(), todo = all.filter(l => !fs.existsSync(path.join(ROOT, l.file)));
    if (todo.length) {
      const jobs = path.join(ROOT, '.cache', 'de', 'tts-jobs.json');
      fs.mkdirSync(path.dirname(jobs), { recursive: true });
      fs.writeFileSync(jobs, JSON.stringify(todo.map(l => ({ text: speech(l.text), voice: l.voice, out: l.file }))));
      console.log(`making ${todo.length} files…`);
      // --cb: Chatterbox on the GPU (the course voice since 25 Nov), else Piper
      const cb = process.argv.includes('--cb');
      // Chatterbox prints its own lines on stdout («loaded PerthNet…»), so its results come from a log file (one JSON line a
      // file, written as each one finishes) instead of stdout; a run that stops halfway keeps what it made.
      const cbLog = '.cache/de/tts-done.jsonl';
      if (cb) fs.rmSync(path.join(ROOT, cbLog), { force: true });
      const args = cb ? ['run', '--rm', '--gpus', 'all', ...CB_KEEP, '-v', ROOT + ':/w', '-w', '/w', 'de-cb', 'python', 'tools/de/cb.py', '.cache/de/tts-jobs.json', 'de', cbLog]
        : ['run', '--rm', '-v', ROOT + ':/w', '-w', '/w', 'de-tools', 'python', 'tools/de/tts.py', '.cache/de/tts-jobs.json'];
      let res = [], failed = null;
      try {
        const out = execFileSync('docker', args, { encoding: 'utf8', maxBuffer: 64 << 20, env: { ...process.env, MSYS_NO_PATHCONV: '1' }, stdio: ['ignore', 'pipe', 'inherit'] });
        if (!cb) res = JSON.parse(out);
      } catch (e) { failed = e; }
      if (cb && fs.existsSync(path.join(ROOT, cbLog))) res = fs.readFileSync(path.join(ROOT, cbLog), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
      if (failed) console.error(`the run stopped (${failed.message.split('\n')[0]}); the ${res.length} files it finished are kept`);
      for (const r of res) { const l = todo.find(x => x.file === r.out); idx[path.basename(r.out)] = { text: l.text, voice: l.voice, heard: r.heard, score: r.score, take: r.take, ...(cb ? { engine: 'cb' } : {}) }; }
      if (cb) console.log(`${piperFallback(idx)} files went back to Piper`);
      const sorted = Object.fromEntries(Object.entries(idx).sort());
      fs.writeFileSync(INDEX, JSON.stringify(sorted, null, 1) + '\n');
    }
    // the flags are worked out again on every run, so a change to norm() reaches the old files too
    refreshOk(idx);
    fs.writeFileSync(INDEX, JSON.stringify(Object.fromEntries(Object.entries(idx).sort()), null, 1) + '\n');
    const rows = all.map(l => idx[path.basename(l.file)]).filter(Boolean), bad = rows.filter(r => !r.ok);
    const weak = bad.filter(r => r.score !== undefined && r.score < 0.8);
    console.log(`${all.length} files; whisper heard ${rows.length - bad.length} exactly, ${bad.length} differently, ${weak.length} of them with under 80% of the words (listen to those):`);
    for (const r of bad.sort((a, b) => (a.score ?? 1) - (b.score ?? 1))) console.log(`  ${r.score ?? '-'} ${r.voice} «${r.text}»  ->  «${r.heard}»${r.take ? '  (take ' + (r.take + 1) + ')' : ''}`);
  }
  if (cmd === 'lt') {
    (async () => {
      let n = 0;
      // «lt 04.js» checks one file's lines only (a new unit), the whole course takes about 12 minutes
      const only = process.argv[3], texts = [...new Map(every.filter(l => !only || l.at.startsWith(only + ':')).map(l => [l.text, l])).values()];
      for (const l of texts) {
        const body = new URLSearchParams({ text: l.text, language: CODE === 'de' ? 'de-DE' : 'en-GB' });
        const r = await (await fetch('http://127.0.0.1:8010/v2/check', { method: 'POST', body })).json();
        for (const m of r.matches) { n++; console.log(`${l.at}  «${l.text}»\n    ${m.rule.id}: ${m.message}  -> ${m.replacements.slice(0, 3).map(x => x.value).join(' / ')}`); }
      }
      console.log(`${texts.length} lines checked, ${n} LanguageTool matches`);
    })();
  }
  // Remaking every file with Chatterbox takes hours, so it runs as a detached container (docker run -d) that survives this
  // shell, writes each finished line to .cache/de/cb-done.jsonl, and skips lines already there when started again.
  //   node tools/de/de.js cb start     every file not made by Chatterbox yet -> .cache/de/cb-jobs.json, then the container
  //   node tools/de/de.js cb status    how far it is, and the time left at the current speed
  //   node tools/de/de.js cb collect   moves the finished lines into audio/de/index.json (engine: "cb"), then piperFallback
//   node tools/de/de.js fallback     piperFallback alone, on every Chatterbox file under 0.9
  if (cmd === 'cb') {
    const sub = process.argv[3] || 'status', idx = readIndex();
    const jobsF = path.join(ROOT, '.cache', 'de', 'cb-jobs.json'), logF = path.join(ROOT, '.cache', 'de', 'cb-done.jsonl');
    const doneRows = () => fs.existsSync(logF) ? fs.readFileSync(logF, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
    if (sub === 'start') {
      const todo = all.filter(l => { const r = idx[path.basename(l.file)] || {}; return r.engine !== 'cb' && r.engine !== 'external' && !r.cb; });
      fs.mkdirSync(path.dirname(jobsF), { recursive: true });
      // rows a past run made and `collect` already took move to an archive file: left in the log, `status` counted
      // them against the new queue («398 of 213 done», 1 Dec). Rows not collected yet stay, so a restart still skips them.
      const rows = doneRows(), taken = r => { const e = idx[path.basename(r.out)]; return e && (e.engine === 'cb' || e.cb); };
      if (rows.some(taken)) {
        fs.appendFileSync(logF.replace(/\.jsonl$/, '.archive.jsonl'), rows.filter(taken).map(r => JSON.stringify(r) + '\n').join(''));
        fs.writeFileSync(logF, rows.filter(r => !taken(r)).map(r => JSON.stringify(r) + '\n').join(''));
      }
      fs.writeFileSync(jobsF, JSON.stringify(todo.map(l => ({ text: speech(l.text), voice: l.voice, out: l.file }))));
      const env = { ...process.env, MSYS_NO_PATHCONV: '1' };
      try { execFileSync('docker', ['rm', '-f', 'de-cb-run'], { env, stdio: 'ignore' }); } catch (e) { /* not there */ }
      execFileSync('docker', ['run', '-d', '--name', 'de-cb-run', '--restart', 'on-failure:40', '--gpus', 'all', ...CB_KEEP, '-v', ROOT + ':/w', '-w', '/w', 'de-cb',
        'python', 'tools/de/cb.py', '.cache/de/cb-jobs.json', 'de', '.cache/de/cb-done.jsonl'], { env, stdio: 'inherit' });
      console.log(`${todo.length} files queued; follow with: docker logs -f de-cb-run  or  node tools/de/de.js cb status`);
    }
    if (sub === 'status') {
      const jobs = fs.existsSync(jobsF) ? JSON.parse(fs.readFileSync(jobsF, 'utf8')) : [], rows = doneRows();
      const last = rows.slice(-50), sec = last.reduce((s, r) => s + r.sec, 0) / (last.length || 1), left = jobs.length - rows.length;
      console.log(`${rows.length} of ${jobs.length} done, ${left} left, about ${(left * sec / 3600).toFixed(1)} hours at ${sec.toFixed(1)}s a file`);
      console.log(`${rows.filter(r => r.score < 0.8).length} with under 80% of the words heard so far`);
    }
    if (sub === 'collect') {
      const rows = doneRows(), byFile = new Map(all.map(l => [l.file, l]));
      let n = 0;
      for (const r of rows) {
        const l = byFile.get(r.out), f = path.basename(r.out);
        if (!l || (idx[f] && idx[f].cb)) continue; // gone from the course, or Piper already won this one
        idx[f] = { text: l.text, voice: l.voice, heard: r.heard, score: r.score, take: r.take, engine: 'cb' }; n++;
      }
      console.log(`${n} files now marked as Chatterbox in audio/de/index.json`);
      if (!process.argv.includes('--no-piper')) console.log(`${piperFallback(idx)} files went back to Piper`);
      refreshOk(idx);
      fs.writeFileSync(INDEX, JSON.stringify(Object.fromEntries(Object.entries(idx).sort()), null, 1) + '\n');
    }
  }
  if (cmd === 'fallback') {
    const idx = readIndex(), n = piperFallback(idx);
    refreshOk(idx);
    fs.writeFileSync(INDEX, JSON.stringify(Object.fromEntries(Object.entries(idx).sort()), null, 1) + '\n');
    console.log(`${n} files went back to Piper`);
  }
  if (cmd === 'export') {
    // --missing: only the lines that have no mp3 yet (new cards or lines waiting for the owner's recordings)
    const dirArg = process.argv.slice(3).find((a, i, arr) => !a.startsWith('--') && !/^\d+$/.test(a) && !['--files', '--not-in'].includes(arr[i - 1])), onlyMissing = process.argv.includes('--missing');
    const outDir = dirArg ? path.resolve(dirArg) : EXPORT_DIR;
    // --files 01.js,02.js: only those unit files (a unit is exported for recording once its language review is done)
    const fi = process.argv.indexOf('--files'), files = fi > 0 ? new Set(process.argv[fi + 1].split(',')) : null;
    // --not-in <dir>: leave out the lines of every export already in that folder (handed over, not recorded yet)
    const ni = process.argv.indexOf('--not-in'), given = new Set();
    if (ni > 0) for (const f of walkFiles(process.argv[ni + 1])) if (f.endsWith('-audio-all.json')) for (const r of JSON.parse(fs.readFileSync(f, 'utf8'))) given.add(r.file);
    const list = (onlyMissing ? all.filter(l => !recorded(l)) : all).filter(l => (!files || files.has(l.at.split(':')[0])) && !given.has(path.basename(l.file))), at = process.argv.indexOf('--parts');
    // --by-voice: all units together, a few long recordings instead of two short ones per unit
    if (at > 0) exportParts(list, outDir, Number(process.argv[at + 1]) || 3000, process.argv.includes('--by-voice'));
    else exportAudioList(list, outDir);
  }
  if (cmd === 'import') {
    importAudioDir(all, process.argv[3], {
      dryRun: process.argv.includes('--dry-run'),
      reencode: process.argv.includes('--reencode'),
      slow: process.argv.includes('--slow'),
      manifest: process.argv.includes('--manifest') ? process.argv[process.argv.indexOf('--manifest') + 1] : null,
    });
  }
  if (cmd === 'manifest') relist();
  if (cmd === 'prune') {
    const used = new Set(all.map(l => path.basename(l.file)));
    const extra = fs.existsSync(AUDIO) ? fs.readdirSync(AUDIO).filter(f => f.endsWith('.mp3') && !used.has(f)) : [];
    const slowDir = path.join(AUDIO, 'slow');
    const extraSlow = fs.existsSync(slowDir) ? fs.readdirSync(slowDir).filter(f => f.endsWith('.mp3') && !used.has(f)) : [];
    for (const f of extra) { console.log(f); if (process.argv.includes('--yes')) fs.unlinkSync(path.join(AUDIO, f)); }
    for (const f of extraSlow) { console.log('slow/' + f); if (process.argv.includes('--yes')) fs.unlinkSync(path.join(slowDir, f)); }
    if (process.argv.includes('--yes')) { const idx = readIndex(); extra.forEach(f => delete idx[f]); fs.writeFileSync(INDEX, JSON.stringify(idx, null, 1) + '\n'); }
    console.log((extra.length + extraSlow.length) + ' unused');
  }
}
