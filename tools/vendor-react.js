// بيبني vendor/react عشان دروس React تشتغل حية جوه الدرس من غير CDN:  node tools/vendor-react.js <فولدر node_modules>
// الفولدر لازم يكون فيه react و react-dom و react-router و @tanstack/react-query و sucrase و esbuild متسطبين (في أي مكان برة الـ repo).
// بيطلّع ٣ سكريبتات عادية (مش modules):
//   react.js   React و ReactDOM (client و server) نسخة الـ development مصغّرة، و Sucrase (بيترجم JSX و TypeScript في المتصفح)
//   router.js  react-router، و query.js  @tanstack/react-query: بيتحمّلوا بس لو الكود بيستوردهم، وبيستخدموا نفس نسخة React اللي في react.js
// نسخة الـ development مقصودة: تحذيرات الـ key والـ strict mode والـ hydration جزء من اللي الدروس بتعلّمه.
const fs = require('fs'), path = require('path'), zlib = require('zlib'), vm = require('vm');
const NM = process.argv[2] && path.resolve(process.argv[2]);
if (!NM || !fs.existsSync(path.join(NM, 'react'))) { console.error('اكتب فولدر node_modules: node tools/vendor-react.js ../lab/node_modules'); process.exit(1); }
const OUT = path.join(__dirname, '..', 'vendor', 'react');
const esbuild = require(path.join(NM, 'esbuild'));
const pkg = n => JSON.parse(fs.readFileSync(path.join(NM, n, 'package.json'), 'utf8'));

// every lazy(): a package is evaluated the first time the code imports it, so react-dom/server costs nothing to who doesn't use it.
// parse and tt: the tokens of the code, for the guard js/react-live.js puts in loops (sucrase exports only transform)
const CORE = `
const lazy = {
  'react': () => require('react'),
  'react/jsx-runtime': () => require('react/jsx-runtime'),
  'react/jsx-dev-runtime': () => require('react/jsx-dev-runtime'),
  'react-dom': () => require('react-dom'),
  'react-dom/client': () => require('react-dom/client'),
  'react-dom/server.browser': () => require('react-dom/server.browser'),
};
const got = {};
globalThis.RX_LIB = {
  has: n => n in lazy, names: () => Object.keys(lazy), add: o => Object.assign(lazy, o),
  get: n => got[n] || (got[n] = lazy[n]()),
  sucrase: () => require('sucrase'),
  parse: (...a) => require('sucrase/dist/esm/parser/index.js').parse(...a),
  tt: () => require('sucrase/dist/esm/parser/tokenizer/types.js').TokenType,
};`;
const ROUTER = `globalThis.RX_LIB.add({ 'react-router': () => require('react-router'), 'react-router/dom': () => require('react-router/dom') });`;
const QUERY = `globalThis.RX_LIB.add({ '@tanstack/react-query': () => require('@tanstack/react-query') });`;

// the same React for everybody: inside router.js and query.js, react and react-dom come from react.js
const shared = { name: 'shared-react', setup(b) {
  b.onResolve({ filter: /^(react|react-dom)(\/.*)?$/ }, a => a.kind === 'entry-point' ? null : { path: a.path, namespace: 'shared' });
  b.onLoad({ filter: /.*/, namespace: 'shared' }, a => ({ contents: 'module.exports = globalThis.RX_LIB.get(' + JSON.stringify(a.path) + ')' }));
} };
// sucrase's own files aren't in its package exports, so the path is given to esbuild directly
const inside = { name: 'inside-sucrase', setup(b) {
  b.onResolve({ filter: /^sucrase\/dist\// }, a => ({ path: path.join(NM, a.path) }));
  b.onResolve({ filter: /^sucrase$/ }, () => ({ path: path.join(NM, 'sucrase/dist/esm/index.js') }));
} };

const V = Object.fromEntries(['react', 'react-dom', 'react-router', '@tanstack/react-query', '@tanstack/query-core', 'sucrase', 'scheduler'].map(n => [n, pkg(n).version]));
const build = (file, contents, plugins) => {
  const r = esbuild.build({
    stdin: { contents, resolveDir: path.dirname(NM), loader: 'js' }, nodePaths: [NM],
    bundle: true, write: false, metafile: true, minify: true, format: 'iife', target: 'es2020', platform: 'browser', charset: 'ascii', legalComments: 'none',
    conditions: ['development', 'browser'], define: { 'process.env.NODE_ENV': '"development"', 'process.env': '{}' }, plugins,
  });
  return r.then(r => {
    // the text goes inside the lesson frame's document: nothing in it may close or comment out a script. They only ever sit in strings, where \x3c is the same letter
    const text = r.outputFiles[0].text.replace(/<(?=\/script|!--|script)/gi, '\\x3c');
    new vm.Script(text, { filename: file });
    const ins = Object.keys(r.metafile.inputs), used = [...new Set(ins.map(f => (f.match(/.*node_modules\/((?:@[^/]+\/)?[^/]+)/) || [])[1]).filter(Boolean))].sort();
    return { file, text, used };
  });
};

(async () => {
  const parts = await Promise.all([build('react.js', CORE, [inside]), build('router.js', ROUTER, [shared]), build('query.js', QUERY, [shared])]);
  for (const p of parts.slice(1)) if (p.used.some(n => n === 'react' || n === 'react-dom')) throw new Error(p.file + ' فيه نسخة React تانية جواه، والـ hooks هتقع');

  // it has to run before it is written: one React behind the three files, the development build, and JSX that compiles
  const ctx = vm.createContext({ console, setTimeout, clearTimeout, MessageChannel, TextEncoder, TextDecoder, URL, URLSearchParams, AbortController, Headers, Request, Response, FormData, ReadableStream, performance, queueMicrotask });
  ctx.window = ctx; ctx.self = ctx;
  for (const p of parts) vm.runInContext(p.text, ctx, { filename: p.file });
  const L = ctx.RX_LIB, R = L.get('react');
  if (typeof R.act !== 'function') throw new Error('react مش نسخة الـ development');
  const { code } = L.sucrase().transform('export default () => <b>ok</b>', { transforms: ['jsx', 'imports'], jsxRuntime: 'automatic' });
  if (!/jsxDEV/.test(code)) throw new Error('sucrase مترجمش الـ JSX');
  if (L.get('react-dom/server.browser').renderToString(R.createElement('b', null, 'ok')) !== '<b>ok</b>') throw new Error('react-dom/server مش شغال');
  if (!L.get('react-router').MemoryRouter || !L.get('@tanstack/react-query').useQuery || L.parse('while(1){}', true, false, false).tokens[0].type !== L.tt()._while) throw new Error('router أو query أو parser ناقص');

  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const lic = new Map();
  for (const p of parts) {
    fs.writeFileSync(path.join(OUT, p.file), p.text);
    p.used.forEach(n => lic.set(n, (lic.get(n) || []).concat(p.file)));
  }
  // the licence of every package that ended up inside, with its version
  const licText = n => { const d = path.join(NM, n), f = fs.readdirSync(d).find(f => /^licen[cs]e/i.test(f)); return f ? fs.readFileSync(path.join(d, f), 'utf8').trim() : 'License: ' + pkg(n).license; };
  fs.writeFileSync(path.join(OUT, 'LICENSES.txt'), [...lic].sort().map(([n, fs_]) => `===== ${n} ${pkg(n).version} (${pkg(n).license}), in ${fs_.join(', ')} =====\n${licText(n)}\n`).join('\n'));
  fs.writeFileSync(path.join(OUT, 'package.json'), JSON.stringify({ name: 'react-live-vendor', private: true, license: 'MIT AND Apache-2.0', versions: V }, null, 1) + '\n');

  const kb = n => (n / 1024).toFixed(0) + ' KB';
  for (const p of parts) console.log(p.file.padEnd(10), kb(Buffer.byteLength(p.text)).padStart(8), '| gzip', kb(zlib.gzipSync(p.text, { level: 9 }).length).padStart(7), '|', p.used.map(n => n + ' ' + pkg(n).version).join('، '));
  console.log('اتحط في vendor/react. لو غيّرت نسخة أي باكدج غيّر اسم الكاش بتاعه في sw.js (VENDORS.react).');
  process.exit(0); // esbuild's service and React's MessageChannel would keep node waiting
})().catch(e => { console.error('✗ ' + e.message); process.exit(1); });
