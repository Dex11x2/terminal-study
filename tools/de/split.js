// Cuts long recordings (each one a run of lines read in the order of an export) into one mp3 per line, with the local ffmpeg.
//   node tools/de/split.js <export.json> <recordings-dir> <out-dir> [--lang en]
// The recordings are 1.*, 2.*, … (normal) and 1ء.*, 2ء.*, … (slow, «ء» from بطيء). It needs what whisper heard in them,
// word by word with times: <out>/words-normal.json and words-slow.json, written by tools/de/split.py (Docker, de-tools).
//  1. the heard words are lined up with the export's words by a fuzzy alignment (whisper mishears a lone word: «Kirsche» →
//     «Kirche», «braun» → «Brown», and a near word still marks where its line is);
//  2. a line runs from its first word to its last, and the cut between two lines goes in the pause between them, measured on
//     the audio (whisper's word times can be a few tenths off and cut a word in half);
//  3. a line nobody heard between two heard lines is placed between them (up to 3 in a row; a longer run stays missing),
//     and a weak lone match (under half its words, no good line within 3 rows) is dropped rather than trusted;
//  4. --twin: a slow line whisper missed is cut from its normal twin (same order, clip lengths stretched by the slow/normal
//     ratio). Measured on the recordings that have both it lands about a second off, so it is off by default;
//  5. <out>/fix.json sets a clip by hand, {"slow": {"0342": ["11ء.mpeg", 27.63, 29.77]}}, after reading the heard words and
//     the pauses around it (whisper heard «die Heizung» + «Die Heizung ist kaputt.» as one line). It survives a rerun.
// An export made with --parts (rows carry «part»): recording N is cut against part N's lines only.
// Output: <out>/normal/<hash>.mp3, <out>/slow/<hash>.mp3, and <kind>-report.tsv: each clip, its recording and time, how many of
// its words were heard, and the words heard inside the clip (a word cut in half or a line that slid shows up there).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const [exportJson, recDir, out] = process.argv.slice(2);
if (!out) { console.error('usage: node tools/de/split.js <export.json> <recordings-dir> <out-dir>'); process.exit(1); }
const rows = JSON.parse(fs.readFileSync(exportJson, 'utf8'));
const RATE = 16000;

const toks = s => (s.toLowerCase().match(/[a-zäöüß0-9]+/g) || []);
// --lang en: whisper writes numbers as digits («24», «07700900615», «31st»), the list writes them as words («twenty-four»,
// «oh seven seven double oh…», «thirty-first»): a heard number becomes the words it was read as before the lining up
const EN = process.argv.includes('--lang') && process.argv[process.argv.indexOf('--lang') + 1] === 'en';
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const ORD = { one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' };
const under100 = n => n < 20 ? [ONES[n]] : [TENS[Math.floor(n / 10)], ...(n % 10 ? [ONES[n % 10]] : [])];
const under1000 = n => n < 100 ? under100(n) : [ONES[Math.floor(n / 100)], 'hundred', ...(n % 100 ? ['and', ...under100(n % 100)] : [])];
const numWords = n => n < 1000 ? under1000(n) : n < 1e6 ? [...under1000(Math.floor(n / 1000)), 'thousand', ...(n % 1000 ? (n % 1000 < 100 ? ['and'] : []).concat(under1000(n % 1000)) : [])] : [String(n)];
function enDigits(t) {
  const ord = t.match(/^(\d+)(st|nd|rd|th)$/);
  if (ord) { const w = numWords(+ord[1]), last = w.pop(); return [...w, ORD[last] || (last.endsWith('y') ? last.slice(0, -1) + 'ieth' : last + 'th')]; }
  const plural = t.match(/^(\d+)s$/); // «100s» = hundreds
  if (plural) { const w = numWords(+plural[1]), last = w.pop(); return [...w, last.endsWith('y') ? last.slice(0, -1) + 'ies' : last + 's']; }
  if (!/^\d+$/.test(t)) return [t];
  // a phone or order number is read digit by digit, a pair of the same digit as «double»
  if (t.length >= 5 || (t.length > 1 && t[0] === '0')) return t.replace(/(\d)\1|\d/g, (m, d) => ' ' + (d ? 'double ' : '') + (m[0] === '0' ? 'oh' : ONES[m[0]])).trim().split(' ');
  const n = +t;
  if (t.length === 4 && n >= 1100 && n < 2100 && n % 100) return n >= 2000 && n < 2010 ? numWords(n) : [...under100(Math.floor(n / 100)), ...(n % 100 < 10 ? ['oh', ONES[n % 100]] : under100(n % 100))];
  return numWords(n);
}
const heardToks = w => EN ? toks(w).flatMap(enDigits) : toks(w);
function lev(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
  return d[b.length];
}
const sim = (a, b) => a === b ? 1 : 1 - lev(a, b) / Math.max(a.length, b.length);

function pcm(file) {
  const buf = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 's16le', '-ac', '1', '-ar', String(RATE), '-'], { maxBuffer: 1 << 28 });
  const a = new Float32Array(buf.length / 2);
  for (let i = 0; i < a.length; i++) a[i] = buf.readInt16LE(i * 2) / 32768;
  return a;
}
// 10 ms frame loudness in dB, and the quiet stretches of at least 0.12 s (threshold from the recording's own loudness)
function frames(a) {
  const f = 160, n = Math.floor(a.length / f), db = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = i * f; k < (i + 1) * f; k++) s += a[k] * a[k]; db[i] = 10 * Math.log10(s / f + 1e-10); }
  return db;
}
function pauses(db) {
  const sorted = Float32Array.from(db).sort(), thr = Math.min(-38, sorted[Math.floor(sorted.length * 0.95)] - 28);
  const res = [];
  for (let i = 0; i < db.length;) {
    if (db[i] < thr) { let j = i; while (j < db.length && db[j] < thr) j++; if (j - i >= 12) res.push([i / 100, j / 100]); i = j; } else i++;
  }
  return res;
}
// a cut that still lands on speech (louder than -35 dB) moves to the quietest 30 ms within half a second
function settle(db, t) {
  const i = Math.round(t * 100), lvl = k => Math.max(db[k - 1] ?? -99, db[k] ?? -99, db[k + 1] ?? -99);
  if (lvl(i) <= -35) return t;
  let best = i; for (let k = Math.max(1, i - 50); k <= Math.min(db.length - 2, i + 50); k++) if (lvl(k) < lvl(best)) best = k;
  return best / 100 + 0.005;
}
function cutBetween(ps, db, e, s) { return settle(db, cutRaw(ps, db, e, s)); }
function cutRaw(ps, db, e, s) {
  const lo = Math.min(e, s) - 0.25, hi = Math.max(e, s) + 0.25;
  let best = null, bl = -1;
  for (const p of ps) { const l = Math.min(p[1], hi) - Math.max(p[0], lo); if (l > 0 && l > bl) { bl = l; best = p; } }
  if (best) { CUTS.push(['pause', best[1] - best[0]]); return (Math.max(best[0], lo) + Math.min(best[1], hi)) / 2; }
  let at = (e + s) / 2, m = Infinity;                       // no pause: the quietest 10 ms frame between them
  for (let i = Math.floor(Math.min(e, s) * 100); i <= Math.ceil(Math.max(e, s) * 100) && i < db.length; i++) if (db[i] < m) { m = db[i]; at = i / 100 + 0.005; }
  CUTS.push(['quietest', m]); return at;
}
const CUTS = [];
// fuzzy global alignment of heard tokens R with expected tokens E → pairs [r, e, similarity]
function align(R, E) {
  const n = R.length, m = E.length, W = m + 1, GAP = -0.6;
  const S = new Float32Array((n + 1) * W), B = new Uint8Array((n + 1) * W);
  for (let i = 1; i <= n; i++) { S[i * W] = i * GAP; B[i * W] = 1; }
  for (let j = 1; j <= m; j++) { S[j] = j * GAP; B[j] = 2; }
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    const x = sim(R[i - 1], E[j - 1]), d = S[(i - 1) * W + j - 1] + (x >= 0.5 ? 2 * x : -1), u = S[(i - 1) * W + j] + GAP, l = S[i * W + j - 1] + GAP;
    if (d >= u && d >= l) { S[i * W + j] = d; B[i * W + j] = 0; } else if (u >= l) { S[i * W + j] = u; B[i * W + j] = 1; } else { S[i * W + j] = l; B[i * W + j] = 2; }
  }
  const pairs = []; let i = n, j = m;
  while (i > 0 || j > 0) { const b = B[i * W + j];
    if (i > 0 && j > 0 && b === 0) { pairs.push([i - 1, j - 1, sim(R[i - 1], E[j - 1])]); i--; j--; } else if (i > 0 && (j === 0 || b === 1)) i--; else j--; }
  return pairs.reverse();
}

const recs = kind => fs.readdirSync(recDir).filter(f => (kind === 'slow' ? /^\d+ء\.\w+$/ : /^\d+\.\w+$/).test(f)).sort((a, b) => parseInt(a) - parseInt(b));
const audioCache = {};
const load = f => audioCache[f] || (audioCache[f] = (() => { const a = pcm(path.join(recDir, f)), db = frames(a); return { a, db, ps: pauses(db), dur: a.length / RATE }; })());

// an export made with --parts names the part of every line, and recording N is part N: each recording is lined up with its own
// part's lines only. One alignment over the whole list costs (heard words × list words) cells: fine for 500 lines, gigabytes for 4000.
const byPart = rows.every(r => r.part);
function alignByPart(words, want, files) {
  const pairs = [];
  for (const f of files) {
    const part = parseInt(f), wi = [], wj = [];
    words.forEach((w, i) => { if (w[1] === f) wi.push(i); });
    want.forEach((w, j) => { if (rows[w[1]].part === part) wj.push(j); });
    if (!wj.length) { console.log(`${f}: the list has no part ${part}`); continue; }
    for (const [a, b, x] of align(wi.map(i => words[i][0]), wj.map(j => want[j][0]))) pairs.push([wi[a], wj[b], x]);
  }
  return pairs;
}
// whisper's words → each line's [recording, first word time, last word time], recording by recording
function spansFromWords(kind) {
  const wp = path.join(out, `words-${kind}.json`), cache = fs.existsSync(wp) ? JSON.parse(fs.readFileSync(wp, 'utf8')) : {};
  const files = recs(kind).filter(f => cache[f + ':' + fs.statSync(path.join(recDir, f)).size]);
  const words = [];
  files.forEach(f => { for (const [w, s, e] of cache[f + ':' + fs.statSync(path.join(recDir, f)).size]) for (const t of heardToks(w)) words.push([t, f, s, e]); });
  // whisper sometimes writes one word as two («Lerntreff» → «Lern treff»): join two heard tokens that make an expected one
  const expected = new Set(rows.flatMap(r => toks(r.tts_text)));
  for (let i = 0; i + 1 < words.length; i++) if (!expected.has(words[i][0]) && expected.has(words[i][0] + words[i + 1][0]) && words[i][1] === words[i + 1][1]) { words[i] = [words[i][0] + words[i + 1][0], words[i][1], words[i][2], words[i + 1][3]]; words.splice(i + 1, 1); }
  const want = []; rows.forEach((r, ri) => toks(r.tts_text).forEach(t => want.push([t, ri])));
  const span = new Map(), good = new Map(), total = new Map();
  for (const [, ri] of want) total.set(ri, (total.get(ri) || 0) + 1);
  for (const [a, b, x] of byPart ? alignByPart(words, want, files) : align(words.map(w => w[0]), want.map(w => w[0]))) {
    if (x < 0.5) continue;
    const [, f, s, e] = words[a], ri = want[b][1];
    good.set(ri, (good.get(ri) || 0) + 1);
    const sp = span.get(ri);
    if (!sp) span.set(ri, [f, s, e]); else if (sp[0] === f) { sp[1] = Math.min(sp[1], s); sp[2] = Math.max(sp[2], e); }
  }
  // a line with no word heard sits between its neighbours when both are in the same recording
  for (const ri of [...span.keys()]) { const g = good.get(ri) / total.get(ri); let near = 0; for (let x = ri - 3; x <= ri + 3; x++) if (x !== ri && span.has(x) && good.get(x) / total.get(x) >= 0.5) near++; if (g < 0.5 && near === 0) span.delete(ri); }
  const last = Math.max(...span.keys());
  for (let ri = 0; ri <= last; ri++) if (!span.has(ri)) {
    let p = null, q = null; for (let x = ri - 1; x >= 0 && !p; x--) p = span.get(x) || null; for (let x = ri + 1; x <= last && !q; x++) q = span.get(x) || null;
    let gap = 0; for (let x = ri; x <= last && !span.has(x); x++) gap++; for (let x = ri - 1; x >= 0 && !span.has(x); x--) gap++;
    if (p && q && p[0] === q[0] && gap <= 3 && q[1] - p[2] > 0.4 * gap) span.set(ri, [p[0], p[2], q[1]]);
  }
  return { span, good, total, words, files };
}
// spans → clip times [recording, start, end] per line
function clipTimes(span) {
  const order = [...span.keys()].sort((a, b) => a - b), res = new Map();
  order.forEach((ri, n) => {
    const [f, s, e] = span.get(ri), A = load(f);
    const prev = n && span.get(order[n - 1])[0] === f ? span.get(order[n - 1]) : null;
    const next = n + 1 < order.length && span.get(order[n + 1])[0] === f ? span.get(order[n + 1]) : null;
    res.set(ri, [f, prev ? cutBetween(A.ps, A.db, prev[2], s) : 0, next ? cutBetween(A.ps, A.db, e, next[1]) : A.dur]);
  });
  return res;
}
// a slow recording without whisper's words: its lines are its normal twin's lines; pick the pauses (DP) whose clip lengths best
// match the normal clip lengths times the slow/normal ratio
function cutFromTwin(slowFile, lines, normalLens, from = null, to = null) {
  const A = load(slowFile), inside = from !== null;
  const lead = inside ? from : A.ps.length && A.ps[0][0] < 0.05 ? A.ps[0][1] : 0, tail = inside ? to : A.ps.length && A.ps[A.ps.length - 1][1] > A.dur - 0.05 ? A.ps[A.ps.length - 1][0] : A.dur;
  const cand = A.ps.filter(p => p[0] > lead + 0.05 && p[1] < tail - 0.05).map(p => (p[0] + p[1]) / 2);
  const ratio = (tail - lead) / normalLens.reduce((x, y) => x + y, 0), K = lines.length;
  const pts = [lead, ...cand, tail], P = pts.length;
  if (P - 1 < K) return null;                              // fewer pauses than lines
  const cost = (i, j, k) => Math.abs(Math.log((pts[j] - pts[i]) / (normalLens[k] * ratio)));
  const D = Array.from({ length: K + 1 }, () => new Float64Array(P).fill(Infinity)), F = Array.from({ length: K + 1 }, () => new Int32Array(P).fill(-1));
  D[0][0] = 0;
  for (let k = 1; k <= K; k++) for (let j = k; j < P; j++) for (let i = k - 1; i < j; i++) {
    if (D[k - 1][i] === Infinity) continue; const c = D[k - 1][i] + cost(i, j, k - 1); if (c < D[k][j]) { D[k][j] = c; F[k][j] = i; }
  }
  const cuts = [P - 1]; for (let k = K, j = P - 1; k > 0; k--) { j = F[k][j]; cuts.push(j); }
  cuts.reverse();
  return lines.map((ri, k) => [ri, slowFile, Math.max(0, pts[cuts[k]] - (k === 0 && !inside ? 0.3 : 0)), Math.min(A.dur, pts[cuts[k + 1]] + (k === K - 1 && !inside ? 0.4 : 0))]);
}

function writeClip(kind, ri, f, start, end) {
  const d = path.join(out, kind); fs.mkdirSync(d, { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', start.toFixed(3), '-to', end.toFixed(3), '-i', path.join(recDir, f),
    '-af', 'afade=t=in:d=0.015,areverse,afade=t=in:d=0.03,areverse', '-ac', '1', '-b:a', '48k', path.join(d, rows[ri].file)]);
}

const N = spansFromWords('normal'), normal = clipTimes(N.span);
const cutStat = k => { const p = CUTS.filter(c => c[0] === 'pause').length; console.log(`${k} cuts: ${p} in a pause, ${CUTS.length - p} at the quietest frame (loudest of those: ${Math.max(-99, ...CUTS.filter(c => c[0] !== 'pause').map(c => c[1])).toFixed(0)} dB)`); CUTS.length = 0; };
cutStat('normal');
const S = spansFromWords('slow'), slow = clipTimes(S.span);
cutStat('slow');
const insideWords = (W, f, s, e) => W.filter(w => w[1] === f && w[2] < e && w[3] > s).map(w => w[0] + (w[2] < s - 0.05 || w[3] > e + 0.05 ? '(cut)' : '')).join(' ');
// the twin method, measured where both exist: how far its cuts land from the whisper cuts
const twinOf = f => f.replace(/^(\d+)/, '$1ء');
const byRec = kind => { const m = new Map(); for (const [ri, [f]] of (kind === 'normal' ? normal : slow)) { if (!m.has(f)) m.set(f, []); m.get(f).push(ri); } return m; };
const nRec = byRec('normal'); let diffs = [];
for (const [f, lines] of nRec) {
  const sf = twinOf(f); if (!recs('slow').includes(sf)) continue;
  const lens = lines.map(ri => normal.get(ri)[2] - normal.get(ri)[1]), tw = cutFromTwin(sf, lines, lens);
  if (!tw) { console.log(`${sf}: fewer pauses than its ${lines.length} lines, not cut from its twin`); continue; }
  if (S.files.includes(sf)) { for (const [ri, , s] of tw) if (slow.has(ri) && slow.get(ri)[0] === sf) diffs.push(Math.abs(slow.get(ri)[1] - s)); }
  else if (process.argv.includes('--twin')) for (const [ri, , s, e] of tw) slow.set(ri, [sf, s, e, 'twin']);
}
if (diffs.length) { diffs.sort((a, b) => a - b); console.log(`twin cuts vs whisper cuts on ${diffs.length} slow clips: median ${diffs[diffs.length >> 1].toFixed(2)} s, ${diffs.filter(d => d > 0.4).length} over 0.4 s`); }

// a run of slow lines whisper lost (missing, under 0.3 s, or far longer or shorter than its normal twin × the slow/normal ratio)
// is cut from the pauses between the good lines around it, with the normal twins' lengths: whisper drops whole stretches of a slow
// recording (a list of single words with long pauses), and the twin's lengths place the cuts in the right pauses
if (byPart) {
  const ratio = (() => { const r = []; for (const [ri, [, s, e]] of slow) if (normal.has(ri)) r.push((e - s) / (normal.get(ri)[2] - normal.get(ri)[1])); r.sort((a, b) => a - b); return r[r.length >> 1] || 1.4; })();
  const bad = ri => { const c = slow.get(ri), n = normal.get(ri); if (!n) return false; if (!c) return true; const d = c[2] - c[1], x = (n[2] - n[1]) * ratio; return d < 0.3 || d > 2.2 * x + 1 || d < 0.4 * x; };
  let filled = 0;
  for (const f of recs('slow')) {
    const part = parseInt(f), lines = rows.map((r, i) => i).filter(i => rows[i].part === part);
    for (let k = 0; k < lines.length; k++) {
      if (!bad(lines[k])) continue;
      let e = k; while (e + 1 < lines.length && bad(lines[e + 1])) e++;
      const run = lines.slice(k, e + 1), p = k ? slow.get(lines[k - 1]) : null, q = e + 1 < lines.length ? slow.get(lines[e + 1]) : null;
      const from = p && p[0] === f ? p[2] : 0, to = q && q[0] === f ? q[1] : load(f).dur;
      const tw = run.every(ri => normal.has(ri)) && to - from > 0.3 * run.length ? cutFromTwin(f, run, run.map(ri => normal.get(ri)[2] - normal.get(ri)[1]), from, to) : null;
      if (tw) { for (const [ri, sf, s0, e0] of tw) slow.set(ri, [sf, s0, e0, 'twin']); filled += run.length; }
      else console.log(`${f}: ${run.length} lines (${rows[run[0]].num}…) could not be cut from their twins`);
      k = e;
    }
  }
  console.log(`slow: ${filled} lines cut from their normal twins (slow/normal ratio ${ratio.toFixed(2)})`);
}

// <out>/fix.json: clips set by hand after looking at the words and the pauses, {"slow": {"0342": ["11ء.mpeg", 27.63, 29.77]}}
const FIX = fs.existsSync(path.join(out, 'fix.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'fix.json'), 'utf8')) : {};
for (const [kind, times] of [['normal', normal], ['slow', slow]]) for (const [num, [f, s, e]] of Object.entries(FIX[kind] || {})) { const ri = rows.findIndex(r => r.num === num); if (ri >= 0) times.set(ri, [f, s, e, 'fix']); }
for (const [kind, times, W] of [['normal', normal, N], ['slow', slow, S]]) {
  const rep = ['num\tfile\tfrom\ttime\twords heard\tline\theard inside the clip\tdB at the cuts'];
  const dbAt = (f, t) => { const d = load(f).db, i = Math.round(t * 100); let m = -99; for (let k = i - 1; k <= i + 1; k++) if (d[k] !== undefined) m = Math.max(m, d[k]); return m.toFixed(0); };
  for (const ri of [...times.keys()].sort((a, b) => a - b)) {
    const [f, s, e, how] = times.get(ri);
    if (e - s < 0.3) { rep.push([rows[ri].num, rows[ri].file, f, `${s.toFixed(2)}-${e.toFixed(2)}`, 'TOO SHORT', rows[ri].tts_text, ''].join('\t')); times.delete(ri); continue; }
    writeClip(kind, ri, f, s, e);
    rep.push([rows[ri].num, rows[ri].file, f, `${s.toFixed(2)}-${e.toFixed(2)}`, how === 'twin' || how === 'fix' ? how : `${W.good.get(ri) || 0}/${W.total.get(ri)}`, rows[ri].tts_text, how === 'twin' ? '' : insideWords(W.words, f, s, e), dbAt(f, s) + ' ' + dbAt(f, e)].join('\t'));
  }
  fs.writeFileSync(path.join(out, kind + '-report.tsv'), rep.join('\n') + '\n');
  const missing = rows.map((r, i) => i).filter(i => !times.has(i)).map(i => rows[i].num);
  console.log(`${kind}: ${times.size} clips of ${rows.length}; missing: ${missing.length ? missing.join(' ') : 'none'}`);
}
