// بيبني syllabus/react.json (منهج كورس React) من الوثائق الرسمية نفسها، مش من الذاكرة (ROADMAP القاعدة ١).
//   node tools/syllabus-gen/react.js [ref-dir]      (الافتراضي .cache/react، برة git)
// <ref-dir> فيه نسخة من ريبوهات الوثائق (git clone --depth 1، والفولدر اللي قدامها بس):
//   react.dev             https://github.com/reactjs/react.dev               src/content و src/sidebarLearn.json و src/sidebarReference.json
//   react-router          https://github.com/remix-run/react-router          docs
//   query                 https://github.com/TanStack/query                  docs
//   testing-library-docs  https://github.com/testing-library/testing-library-docs  docs
//   vite                  https://github.com/vitejs/vite                      docs/guide
// البنود: كل صفحة في فهرس المرجع، وكل استخدام (Usage) ومشكلة (Troubleshooting) فيها، وكل prop لعنصر DOM، وكل هدف تعلّم («You will learn») في مسار Learn،
// وكل Deep Dive، وكل رسالة تحذير ليها صفحة. والمكتبات اللي الكورس بيستخدمها: صفحة صفحة من دليلها، والأقسام في parts.
// البند بيتحسب متغطي بـ at بس (درس وقسم اتراجعوا)، مش بمجرد إن الاسم اتذكر.
// القرارات اليدوية (at و note و skip مع manual) في الملف الموجود بتفضل لما تعيد البناء.
const fs = require('fs'), path = require('path');
const ref = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', '.cache', 'react'));
const OUT = path.join(__dirname, '..', '..', 'syllabus', 'react.json');
const rd = f => fs.readFileSync(path.join(ref, f), 'utf8').replace(/\r\n/g, '\n'); // git على ويندوز بينزّلهم CRLF
const C = 'react.dev/src/content', R = 'https://react.dev';
const unmd = s => s.replace(/\{\/\*.*?\*\/\}/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/<\/?(CanaryBadge|ExperimentalBadge|NextMajorBadge)[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/`/g, '').trim();
const anchor = h => (h.match(/\{\/\*(.*?)\*\/\}/) || [])[1];
const noCode = md => md.replace(/^```[\s\S]*?^```/gm, m => '\n'.repeat(m.split('\n').length - 1));
const items = [], add = it => { for (const k of Object.keys(it)) if (it[k] === undefined) delete it[k]; items.push(it); };
const page = p => { for (const f of [`${C}${p}.md`, `${C}${p}/index.md`]) if (fs.existsSync(path.join(ref, f))) return rd(f); throw new Error('no page ' + p); };

// ---- the reference: the sidebar is the official index
const flat = (routes, sec, out = []) => { for (const r of routes) { if (r.hasSectionHeader || r.sectionHeader) { sec = r.sectionHeader; continue; } if (r.path) out.push({ title: r.title, path: r.path, sec: String(sec).replace('@{{version}}', ''), version: r.version, parent: !!r.routes }); if (r.routes) flat(r.routes, sec, out); } return out; };
const reference = flat(JSON.parse(rd('react.dev/src/sidebarReference.json')).routes);
const INDEX = new Set(['/reference/react', '/reference/react/hooks', '/reference/react/components', '/reference/react/apis', '/reference/react-dom', '/reference/react-dom/hooks', '/reference/react-dom/components', '/reference/react-dom/client', '/reference/react-dom/server', '/reference/react-dom/static', '/reference/react-compiler/directives', '/reference/eslint-plugin-react-hooks', '/reference/rules', '/reference/rsc/directives', '/reference/react/legacy']);
// a prop that is the HTML attribute as it is (accept, alt, cols…) is taught in the HTML course; only what React changes or adds stays here
const HTML = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'syllabus', 'css.json'), 'utf8')).items.filter(i => i.kind === 'attribute').map(i => i.name.toLowerCase()));
const REACTS = new Set(['value', 'checked', 'multiple', 'autoFocus', 'disabled', 'readOnly', 'style', 'action', 'formAction', 'children', 'is', 'slot', 'contentEditable', 'hidden', 'tabIndex', 'id', 'type', 'aria-*', 'data-*', 'onError', 'onLoad']);
const EVENT_KEEP = new Set(['bubbles', 'currentTarget', 'target', 'nativeEvent', 'preventDefault()', 'stopPropagation()', 'isDefaultPrevented()', 'isPropagationStopped()', 'persist()']);
const NOT_NAMES = /^(node|cleanup function|e|options|domNode|reactNode|<img>|fetchPriority="low"|hydrateRoot\(\)|Alternatives|Component|event|listener|type|observer|otherNode|alignToTop)$/;
const propSkip = (slug, nm, sect) => {
  if (/event object|Event handler|handler function/i.test(sect) && !/^on/.test(nm)) return EVENT_KEEP.has(nm) ? undefined : 'نفس خاصية الـ event في المتصفح: متغطية في كورس JavaScript (الأحداث).';
  if (/^(deprecated)/i.test(sect)) return 'مهجور في وثائق React.';
  if (/^react-dom\/components\//.test(slug) && !REACTS.has(nm) && !/^on/.test(nm) && HTML.has(nm.toLowerCase())) return 'نفس صفة HTML من غير فرق في React: متغطية في كورس HTML.';
  if (/^on(Abort|CanPlay|CanPlayThrough|DurationChange|Emptied|Encrypted|Ended|LoadedData|LoadedMetadata|LoadStart|Pause|Play|Playing|Progress|RateChange|Resize|Seeked|Seeking|Stalled|Suspend|TimeUpdate|VolumeChange|Waiting)$/.test(nm)) return 'حدث صوت وفيديو باسم الحدث في المتصفح زي ما هو: القاعدة بتتشرح في onX، والأسماء في كورس JavaScript.';
};
// props of DOM elements and the options of the root: names that a page lists as bullets
const PROPS = /^\/reference\/react-dom\/(components\/|client\/)|^\/reference\/react\/(Suspense|Activity|ViewTransition|Profiler|Fragment)$/;
for (const p of reference) {
  const url = R + p.path, md = noCode(page(p.path)), slug = p.path.replace('/reference/', ''), name = unmd(p.title);
  const exp = p.version === 'experimental' ? 'تجريبي (experimental) في وثائق React: مش في النسخة المستقرة.' : undefined;
  if (INDEX.has(p.path)) { add({ id: 'api:' + slug, kind: 'react-api', name, group: p.sec, ref: 'react.dev', url, skip: 'صفحة فهرس: بنودها متقسمة في المنهج بند بند.' }); continue; }
  const parts = [];
  let h2 = '', h3 = '';
  const legacy = p.sec === 'Legacy APIs';
  for (const line of md.split('\n')) {
    const m = line.match(/^(#{2,4}) (.+)$/);
    if (m) {
      const t = unmd(m[2]), a = anchor(m[2]);
      if (m[1] === '##') { h2 = t; h3 = ''; if (!/^(Reference|Usage|Troubleshooting|Challenges|Recap)$/.test(t)) parts.push(t); }
      else if (m[1] === '###') {
        h3 = t;
        if (/^Usage/.test(h2)) add({ id: `use:${slug}#${a}`, kind: 'react-usage', name: t, group: name, ref: 'react.dev', url: url + '#' + a, skip: exp });
        else if (/^Troubleshooting/.test(h2)) add({ id: `fix:${slug}#${a}`, kind: 'react-trouble', name: t, group: name, ref: 'react.dev', url: url + '#' + a, skip: exp });
        else if (/^Reference/.test(h2)) parts.push(t);
      }
      continue;
    }
    const b = line.match(/^\s*\* (?:\*\*(?:optional|required)\*\* )?\[?`([^`]+)`/);
    if (b && PROPS.test(p.path) && /^Reference/.test(h2) && !/Capture$/.test(b[1])) {
      const nm = b[1].replace(/^options\./, '');
      if (NOT_NAMES.test(nm) && !(nm === 'type' && /components/.test(slug))) continue;
      if (!items.some(i => i.id === `prop:${slug}.${nm}`)) add({ id: `prop:${slug}.${nm}`, kind: 'react-prop', name: nm, group: name, ref: 'react.dev', url: url + '#reference', skip: exp || propSkip(slug, nm, h3) });
    } else if (b && legacy && /^Reference/.test(h2) && 0) { /* class members come as ### headings (parts) */ }
  }
  add({ id: 'api:' + slug, kind: p.sec === 'eslint-plugin-react-hooks' ? 'react-lint' : p.sec === 'Rules of React' ? 'react-rule' : 'react-api', name, group: p.sec, ref: 'react.dev', url, parts: parts.length ? parts : undefined, skip: exp });
  // the members of a class component are headings of the reference, each one its own item
  if (slug === 'react/Component') for (const t of parts.filter(t => !NOT_NAMES.test(t))) add({ id: 'prop:' + slug + '.' + t, kind: 'react-prop', name: t, group: 'Component', ref: 'react.dev', url, skip: /^(UNSAFE_)?componentWill(Mount|ReceiveProps|Update)/.test(t) ? 'مهجور: بيتذكر في جملة مع البديل.' : undefined });
}

// ---- Learn: the official course. «You will learn» bullets are its learning outcomes
const learn = flat(JSON.parse(rd('react.dev/src/sidebarLearn.json')).routes);
const LEARN_INDEX = { '/learn/installation': 'صفحة فهرس لصفحات التسطيب.', '/learn/setup': 'صفحة فهرس.', '/learn/react-compiler': 'صفحة فهرس.',
  '/learn/describing-the-ui': 'ملخص فصل: كل قسم فيه صفحة لوحدها في المنهج.', '/learn/adding-interactivity': 'ملخص فصل: كل قسم فيه صفحة لوحدها في المنهج.', '/learn/managing-state': 'ملخص فصل: كل قسم فيه صفحة لوحدها في المنهج.', '/learn/escape-hatches': 'ملخص فصل: كل قسم فيه صفحة لوحدها في المنهج.' };
for (const p of learn) {
  const raw = page(p.path), md = noCode(raw), url = R + p.path, slug = p.path.replace(/^\/learn\/?/, '') || 'quick-start', group = 'Learn › ' + unmd(p.title), skip = LEARN_INDEX[p.path];
  add({ id: 'learn:' + slug, kind: 'react-learn', name: unmd(p.title), group: 'Learn › ' + p.sec, ref: 'react.dev', url, skip, parts: skip ? undefined : [...md.matchAll(/^## (.+)$/gm)].map(m => unmd(m[1])).filter(t => t !== 'Recap') });
  if (skip) continue;
  const ywl = (md.match(/<YouWillLearn[^>]*>([\s\S]*?)<\/YouWillLearn>/) || [])[1];
  if (ywl) [...ywl.matchAll(/^\s*[*-] (.+)$/gm)].forEach((m, i) => add({ id: `out:${slug}/${i + 1}`, kind: 'outcome', name: unmd(m[1]), group, ref: 'react.dev', url }));
  for (const m of md.matchAll(/<DeepDive>\s*#### (.+)/g)) add({ id: `deep:${slug}#${anchor(m[1])}`, kind: 'react-deep', name: unmd(m[1]), group, ref: 'react.dev', url: url + '#' + anchor(m[1]) });
}
for (const p of reference) for (const m of noCode(page(p.path)).matchAll(/<DeepDive>\s*#### (.+)/g)) {
  const slug = p.path.replace('/reference/', '');
  add({ id: `deep:${slug}#${anchor(m[1])}`, kind: 'react-deep', name: unmd(m[1]), group: unmd(p.title), ref: 'react.dev', url: R + p.path + '#' + anchor(m[1]), skip: p.version === 'experimental' ? 'تجريبي.' : undefined });
}
// ---- the warnings that have a page of their own
for (const f of fs.readdirSync(path.join(ref, C, 'warnings')).sort()) {
  const md = rd(`${C}/warnings/${f}`), slug = f.replace(/\.md$/, '');
  add({ id: 'warn:' + slug, kind: 'react-trouble', name: unmd((md.match(/^title: (.+)$/m) || [])[1] || slug), group: 'Warnings', ref: 'react.dev', url: R + '/warnings/' + slug });
}

// ---- the libraries the course uses: their own official guide, page by page
const title = (md, f) => unmd(((md.match(/^title: (.+)$/m) || md.match(/^# (.+)$/m) || [])[1] || path.basename(f).replace(/\.mdx?$/, '')).replace(/^["']|["']$/g, ''));
const h2s = md => [...noCode(md).matchAll(/^## (.+)$/gm)].map(m => unmd(m[1]).replace(/\s*\{#.*\}$/, '')).filter(t => !/^\[?MODES/.test(t));
const lib = (dir, files, o) => { for (const f of files) { const md = rd(dir + '/' + f), slug = f.replace(/(\/index)?\.mdx?$/, ''); add({ id: o.pre + slug, kind: 'lib', name: title(md, f), group: o.group(slug), ref: o.ref, url: o.url(slug), parts: h2s(md).length ? h2s(md) : undefined, skip: o.skip && o.skip(slug, md) }); } };
const walk = (dir, d = '') => fs.readdirSync(path.join(ref, dir, d), { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(dir, d + e.name + '/') : /\.mdx?$/.test(e.name) ? [d + e.name] : []).sort();

const RR = 'react-router/docs';
lib(RR, walk(RR).filter(f => /^(start|how-to|explanation|api\/(components|hooks|data-routers|declarative-routers|utils))\//.test(f)), {
  pre: 'rr:', ref: 'React Router', group: s => 'React Router › ' + s.split('/').slice(0, -1).join('/'), url: s => 'https://reactrouter.com/' + s,
  skip: (s, md) => {
    if (/^(start|how-to|explanation|api\/[\w-]+)$/.test(s)) return 'صفحة فهرس.';
    if (/^start\/framework/.test(s)) return 'Framework mode: إطار كامل (SSR وملفات routes) بديل لـ Next، وكورس Next بيغطي الدور ده.';
    if (/unstable_|RSC/.test(s)) return 'unstable في وثائق React Router.';
    const m = md.match(/\[MODES: ([^\]]+)\]/);
    if (m && !/data|declarative/.test(m[1])) return 'لـ Framework mode بس.';
  } });
const TQ = 'query/docs/framework/react';
lib(TQ, walk(TQ).filter(f => !/^(reference|plugins)\//.test(f)), {
  pre: 'tq:', ref: 'TanStack Query', group: () => 'TanStack Query', url: s => 'https://tanstack.com/query/latest/docs/framework/react/' + s,
  skip: s => /migrating/.test(s) ? 'ترقية من نسخة قديمة.' : s === 'react-native' ? 'مكانه كورس React Native.' : s === 'comparison' ? 'جدول مقارنة بمكتبات تانية بيتغيّر كل نسخة.' : s === 'graphql' ? 'محتاج GraphQL: مكانه كورس APIs.' : undefined });
const TL = 'testing-library-docs/docs';
lib(TL, walk(TL).filter(f => /^(queries|react-testing-library|user-event)\/|^dom-testing-library\/api-|^(guide-|guides-)|^guiding-principles|^ecosystem-jest-dom|^ecosystem-eslint-plugin-testing-library/.test(f)), {
  pre: 'tl:', ref: 'Testing Library', group: s => 'Testing Library › ' + (s.includes('/') ? s.split('/')[0] : 'guides'), url: s => 'https://testing-library.com/docs/' + s,
  skip: s => /migrate-from-enzyme|v13/.test(s) ? 'ترقية من أداة أو نسخة قديمة.' : undefined });
const VG = 'vite/docs/guide';
lib(VG, walk(VG), {
  pre: 'vite:', ref: 'Vite', group: () => 'Vite', url: s => 'https://vite.dev/guide/' + s,
  skip: s => /^api-/.test(s) ? 'لكاتب plugins أو أطر، مش لمستخدم Vite.' : /migration/.test(s) ? 'ترقية من نسخة قديمة.' : s === 'ssr' ? 'بناء SSR بإيدك من غير إطار: كورس Next بيغطي الدور ده.' : s === 'backend-integration' ? 'تركيب Vite جوه سيرفر قوالب (Rails و Laravel).' : s === 'philosophy' ? 'رأي فريق Vite في التصميم، مش مهارة.' : undefined });

// ---- what the shape of the pages hides (caveats, pitfalls, release posts): found by reviewing this syllabus, each with its official link
const extra = JSON.parse(fs.readFileSync(path.join(__dirname, 'react-extra.json'), 'utf8'));
for (const x of extra.add) add({ id: x.id, kind: 'react-more', name: x.name, group: /tanstack/.test(x.url) ? 'TanStack Query' : /testing-library/.test(x.url) ? 'Testing Library' : 'react.dev › ' + (x.url.match(/react\.dev\/([\w-]+(?:\/[\w-]+)?)/) || [])[1], ref: /tanstack/.test(x.url) ? 'TanStack Query' : /testing-library/.test(x.url) ? 'Testing Library' : 'react.dev', url: x.url });
for (const x of extra.unskip) { const i = items.find(i => i.id === x.id); if (!i) throw new Error('unskip: ' + x.id); delete i.skip; }
for (const x of extra.skip) { const i = items.find(i => i.id === x.id); if (!i) throw new Error('skip: ' + x.id); i.skip = x.why; }

// ---- one id once, and keep the manual decisions
const seen = new Set(), uniq = items.filter(i => !seen.has(i.id) && seen.add(i.id));
if (fs.existsSync(OUT)) {
  const old = new Map(JSON.parse(fs.readFileSync(OUT, 'utf8')).items.map(i => [i.id, i]));
  for (const it of uniq) { const o = old.get(it.id); if (!o) continue; for (const k of ['at', 'near', 'note']) if (o[k]) it[k] = o[k]; if (o.manual) { it.manual = true; if (o.skip) it.skip = o.skip; else delete it.skip; } }
}
const commit = d => { try { return require('child_process').execFileSync('git', ['-C', path.join(ref, d), 'log', '-1', '--format=%h %cs'], { encoding: 'utf8' }).trim(); } catch { return ''; } };
const doc = { tab: 'react', course: 'React', built: new Date().toISOString().slice(0, 10),
  refs: [
    { name: 'react.dev: Reference (React 19.3)', url: R + '/reference/react', at: commit('react.dev'), used: 'فهرس المرجع كله: react و react-dom و React Compiler و قواعد eslint و Rules of React و RSC و Legacy، وكل Usage و Troubleshooting و prop' },
    { name: 'react.dev: Learn', url: R + '/learn', at: commit('react.dev'), used: 'المسار التعليمي الرسمي لفريق React: أهداف كل صفحة («You will learn») والـ Deep Dives' },
    { name: 'React Router docs', url: 'https://reactrouter.com/start/modes', at: commit('react-router'), used: 'Declarative و Data mode' },
    { name: 'TanStack Query docs (React)', url: 'https://tanstack.com/query/latest/docs/framework/react/overview', at: commit('query'), used: 'الدليل صفحة صفحة' },
    { name: 'Testing Library docs', url: 'https://testing-library.com/docs/', at: commit('testing-library-docs'), used: 'queries و React Testing Library و user-event و jest-dom' },
    { name: 'Vite guide', url: 'https://vite.dev/guide/', at: commit('vite'), used: 'الدليل صفحة صفحة' } ],
  fields: 'id, kind, name, group, ref, url | parts: أقسام الصفحة، كلها لازم تتغطى | skip: مستبعد وليه | at: «cmd الدرس» أو «cmd › عنوان القسم» (اتراجع يدوي) | near و note: أقرب مكان دلوقتي، وإيه الناقص فيه (مش محسوب متغطي) | manual: قرار يدوي' };
fs.writeFileSync(OUT, '{\n' + Object.entries(doc).map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v, null, k === 'refs' ? 1 : 0)}`).join(',\n') + ',\n "items": [\n' + uniq.map(i => '  ' + JSON.stringify(i)).join(',\n') + '\n ]\n}\n');
const by = {}; for (const i of uniq) { const k = i.kind + (i.kind === 'lib' ? ' ' + i.ref : '') + (i.skip ? ' (مستبعد)' : ''); by[k] = (by[k] || 0) + 1; }
console.log(uniq.length, 'بند، في المنهج', uniq.filter(i => !i.skip).length); console.log(by);
