// Which clips a language has. The recordings stay out of git, on the hosting only (tools/deploy.sh audio), and git keeps their list,
// audio/<code>.txt, so the tools answer the same with and without the folder. German's 10,448 clips from before 26 Dec 2026 are in git as
// well and stay there (older installed copies of the site fetch them from learnup.cloud); its newer ones are on the hosting like the rest.
//   audio/<code>.txt: one clip a line, sorted. «0001be04» = normal and slow recordings, «0001be04 normal» or «0001be04 slow» = only that one.
//   node tools/de/de.js manifest --lang <code>   writes it from the folder (all of it must be here; import adds its clips to the list by itself)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const TRACKED = ['de'];   // a part of the folder is in git: a checkout has that part and not the whole, so a clip missing from it says nothing
const dirOf = code => path.join(ROOT, 'audio', code), listOf = code => path.join(ROOT, 'audio', code + '.txt');
const mp3s = d => new Set(fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)) : []);

function folder(code) {
  return fs.existsSync(dirOf(code)) ? { normal: mp3s(dirOf(code)), slow: mp3s(path.join(dirOf(code), 'slow')) } : null;
}
function manifest(code) {
  if (!fs.existsSync(listOf(code))) return null;
  const r = { normal: new Set(), slow: new Set() };
  for (const l of fs.readFileSync(listOf(code), 'utf8').split(/\r?\n/)) {
    if (!l.trim() || l[0] === '#') continue;
    const m = l.match(/^([0-9a-f]{8})(?: (normal|slow))?$/);
    if (!m) throw new Error(`audio/${code}.txt: «${l}» is not a clip name (rewrite the file: node tools/de/de.js manifest --lang ${code})`);
    if (m[2] !== 'slow') r.normal.add(m[1]);
    if (m[2] !== 'normal') r.slow.add(m[1]);
  }
  return r;
}
// what the course's published clips are: the committed list when there is one (so a laptop and GitHub Actions judge the same thing), or the folder
const clips = code => manifest(code) || folder(code) || { normal: new Set(), slow: new Set() };
// every clip that was recorded, for the recording tools (list, export --missing): the list and whatever this machine's folder adds to it
const join = (a, b) => ({ normal: new Set([...a.normal, ...b.normal]), slow: new Set([...a.slow, ...b.slow]) });
const here = code => join(clips(code), folder(code) || clips(code));
const has = (c, file) => (/[\\/]slow[\\/]/.test(file) ? c.slow : c.normal).has(path.basename(file, '.mp3'));
// the languages that have clips, by folder or by list
const codes = () => [...new Set(fs.existsSync(path.join(ROOT, 'audio')) ? fs.readdirSync(path.join(ROOT, 'audio'), { withFileTypes: true }).map(e => e.isDirectory() ? e.name : e.name.endsWith('.txt') ? e.name.slice(0, -4) : '').filter(Boolean) : [])].sort();

// the folder against its list: null when they agree, or one of them is missing
function drift(code) {
  const f = folder(code), m = manifest(code);
  if (!f || !m) return null;
  const minus = (a, b) => ['normal', 'slow'].flatMap(k => [...a[k]].filter(x => !b[k].has(x)).map(x => (k === 'slow' ? 'slow/' : '') + x + '.mp3'));
  const extra = minus(f, m), missing = TRACKED.includes(code) ? [] : minus(m, f);
  return extra.length || missing.length ? { extra, missing } : null;
}
// add: keep what the list already has (an import into a worktree that holds only its own course's clips must not drop the others); always so for
// a folder that is partly in git. gone: names to take out of the list (de.js prune)
function write(code, add, gone = () => false) {
  if (!folder(code)) throw new Error(`no folder audio/${code} on this machine`);
  const f = add || TRACKED.includes(code) ? here(code) : folder(code);
  const all = [...new Set([...f.normal, ...f.slow])].filter(h => !gone(h)).sort();
  fs.writeFileSync(listOf(code), `# the recordings of «${code}» on the hosting${TRACKED.includes(code) ? ' (the older ones are in git too)' : ', not in git'}. Written by: node tools/de/de.js manifest --lang ${code}\n` +
    all.map(h => h + (!f.slow.has(h) ? ' normal' : !f.normal.has(h) ? ' slow' : '')).join('\n') + '\n');
  return { normal: all.filter(h => f.normal.has(h)).length, slow: all.filter(h => f.slow.has(h)).length };
}
module.exports = { TRACKED, codes, folder, manifest, clips, here, has, drift, write };
