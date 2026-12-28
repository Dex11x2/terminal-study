// بيجمّع الصفحة في ملف HTML واحد (للموبايل من غير نت، أو تبعته لحد):  node tools/build.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'dist', 'terminal.html');

let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

// the single file has no manifest, icons or service worker next to it, so drop those links
// it has no js/sql-worker.js or vendor/pglite either: SQL exercises there say they need the hosted site or the installed app,
// while JS exercises run from a blob Worker and work in the single file too. The live React boxes need vendor/react: their frame says so (rxPayload in js/react-live.js)
html = html.replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?/g, '');

// the fonts the stylesheets point at (url(../fonts/x.woff2)) go inside the CSS as data: addresses, since the single file has no fonts/ folder next to it;
// the preload links for them would only fetch files that are not there, so they go too
html = html.replace(/<link rel="preload" href="fonts\/[^"]+"[^>]*>\n?/g, '');
const inlineFonts = (css, f) => css.replace(/url\((['"]?)\.\.\/fonts\/([^)'"]+)\1\)/g, (_, q, name) => {
  const file = path.join(ROOT, 'fonts', name);
  if (!fs.existsSync(file)) throw new Error(f + ' بيشاور على fonts/' + name + ' ومش موجود');
  return 'url(data:font/woff2;base64,' + fs.readFileSync(file).toString('base64') + ')';
});
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, f) => '<style>\n' + inlineFonts(read(f), f) + '</style>');
if (/url\((['"]?)(\.\.\/)?fonts\//.test(html)) throw new Error('فيه خط لسه بيشاور على fonts/ في الملف الواحد، هيطلع من غير الخط');
// the page lists the tab files in an inert <template> and loads them on demand; the single file carries them all, so the list becomes plain script tags
html = html.replace(/<template id="tabfiles">\n/, '').replace(/<\/template>\n/, '');
const srcs = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
if (!srcs.length) throw new Error('مفيش <script src> في index.html');
// lessons about HTML can show </script>, which would end the inline <script>, so the < goes in as $__lt and core.js restores it
// the project pictures (img/look) go in as data: addresses right after the file that lists them; js/look.js reads LOOK.img first
const pics = fs.readdirSync(path.join(ROOT, 'img', 'look')).filter(f => f.endsWith('.jpg'));
const projPics = fs.existsSync(path.join(ROOT, 'img', 'proj')) ? fs.readdirSync(path.join(ROOT, 'img', 'proj')).filter(f => f.endsWith('.jpg')).map(f => ['proj', f]) : []; // js/proj.js reads LOOK.img['proj/…']
const picsJS = '\nLOOK.img = {' + [...pics.map(f => ['look', f]), ...projPics].map(([d, f]) => JSON.stringify((d === 'proj' ? 'proj/' : '') + f.slice(0, -4)) + ':"data:image/jpeg;base64,' + fs.readFileSync(path.join(ROOT, 'img', d, f)).toString('base64') + '"').join(',') + '};\n';
// one <script> per file, as on the page: in a single script every function is visible from the first line while a later file's const isn't ready yet,
// so app.js called syncMark() before sync.js had run and the file opened with no lessons
const parts = srcs.map(f => '/* ===== ' + f + ' ===== */\n' + (f.startsWith('js/tabs/') ? read(f).replace(/<(?=\/script)/gi, '$__lt') : read(f) + (f === 'js/look-data.js' ? picsJS : '')));
if (parts.some(p => /<\/script/i.test(p))) throw new Error('فيه </script> جوه الكود، هيكسر الملف الواحد');
html = html.replace(/(?:<script src="[^"]+"><\/script>\n?)+/, () => parts.map(p => '<script>\n' + p + '</script>\n').join(''));

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
console.log('اتعمل ' + path.relative(ROOT, OUT) + ' (' + Math.round(fs.statSync(OUT).size / 1024) + ' KB)');
