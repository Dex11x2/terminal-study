/* React running live inside a lesson (README «React حي جوه الدرس»): the ~~~react and ~~~reactview fences, and drills with work: { react: true }.
   The learner's code runs only inside a sandboxed iframe (no same-origin). The frame starts as a tiny page that says «hi»; when it is near the screen
   the parent sends it the vendor text (vendor/react, fetched once, so the service worker makes it work offline), the frame's own runtime (rxFrame below,
   sent as source) and the code. A new run is always a new document: timers, listeners and state of the old one die with it. */

/* ---------- the fence: heights, strict, crash, title, files ---------- */
// "~~~react 320 400 strict crash title": all of them are optional; without a height the frame fits what the component draws.
// a height is where the frame starts: it still grows (up to 560) when the content is taller. scroll: the page inside is meant to scroll, so it doesn't grow
// crash: the red box is the lesson. It changes nothing on the page; tools/work-check.js --run then wants the box to crash, and any other box not to
function rxTitle(t){
  const m = String(t || '').trim().match(/^(?:(\d{2,4})(?:[ \t]+(\d{2,4}))?(?=\s|$))?\s*((?:(?:strict|crash|scroll)(?:\s+|$))*)(.*)$/), file = m[4].match(/(?:^|\s)([\w./-]+\.[jt]sx?)$/);
  return {h: m[1] ? +m[1] : 160, hm: +(m[2] || m[1] || 160), auto: !m[1], strict: /strict/.test(m[3]), crash: /crash/.test(m[3]), scroll: /scroll/.test(m[3]), name: m[4], file: file ? file[1] : 'App.jsx'};
}
// «//// use-immer.js helper» is a file the reader needn't read: the page folds it, and the editors leave it out
// a line «//// Card.jsx» starts a file; what comes before the first one is the entry (App.jsx, or the file the title ends with)
function rxSplit(code, first){
  const out = [];
  let cur = {name: first || 'App.jsx', code: []};
  for (const l of String(code).split('\n')){
    const m = l.match(/^\/\/\/\/[ \t]+([\w./-]+\.(?:[jt]sx?|css|html|svg|json))(?:[ \t]+(helper))?[ \t]*$/);
    if (!m){ cur.code.push(l); continue; }
    out.push(cur); cur = {name: m[1].replace(/^\.\//, ''), code: [], helper: !!m[2]};
  }
  out.push(cur);
  return out.map(f => ({name: f.name, code: f.code.join('\n').replace(/^\n+|\s+$/g, ''), helper: !!f.helper})).filter((f, i) => f.code || i);
}
// code as an editor shows it (rxMine), and with the helper files of `from` that it doesn't hold itself (rxFull)
const rxMine = code => /^\/\/\/\/.*[ \t]helper[ \t]*$/m.test(code) ? String(code).split(/^(?=\/\/\/\/[ \t]+[\w./-]+)/m).filter(p => !/^\/\/\/\/[^\n]*[ \t]helper[ \t]*(\n|$)/.test(p)).join('').replace(/\s+$/, '') : String(code);
function rxFull(code, from){
  const has = new Set(rxSplit(code, '').map(f => f.name));
  return code+rxSplit(from, '').filter(f => f.helper && !has.has(f.name)).map(f => '\n//// '+f.name+' helper\n'+f.code).join('');
}
// the packages a piece of code can import, and the vendor file each one lives in ('' = react.js, always loaded)
const RX_PKG = {'react': '', 'react-dom': '', 'react-dom/client': '', 'react-dom/server': '', 'react-router': 'router.js', 'react-router/dom': 'router.js', '@tanstack/react-query': 'query.js'};
const RX_FENCE = /^~~~(reactview|react)\b[ \t]*([^\n]*)\n([\s\S]*?)^~~~[ \t]*$/gm;
// the file names inside a solution's react fences (for «ابدأ إزاي» and the count on the solution's button)
const rxFileNames = sol => [...String(sol || '').matchAll(RX_FENCE)].filter(m => m[1] === 'react').flatMap(m => rxSplit(m[3], rxTitle(m[2]).file).map(f => f.name));

/* ---------- inside the frame (sent as source: it can use only what is in it, and rxSplit) ---------- */
function rxFrame(msg){
  const probe = !!msg.checks, MAX = 200, LOOP_MS = probe ? 1000 : 2000;
  const later = window.setTimeout.bind(window), now = () => performance.now();
  const send = o => parent.postMessage(Object.assign({rx: msg.id}, o), '*');
  const make = (tag, css, text) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text !== undefined) e.textContent = text; return e; };
  // :where() has no weight, so any rule in the lesson's own CSS wins over these
  const base = make('style');
  base.textContent = ':root{color-scheme:light}*,::before,::after{box-sizing:border-box}'+
    ':where(body){margin:0;padding:16px;font:16px/1.7 system-ui,"Segoe UI",Tahoma,sans-serif;color:#1d2738;background:#fff;overflow-wrap:anywhere}'+
    ':where(h1,h2,h3,h4){line-height:1.35;margin:0 0 .5em}:where(h1){font-size:1.6em}:where(h2){font-size:1.3em}:where(h3,h4){font-size:1.1em}'+
    ':where(p,ul,ol,form,table,fieldset){margin:0 0 12px}:where(ul,ol){padding-inline-start:1.4em}:where(a){color:#1450c8}:where(img,video,svg){max-width:100%}'+
    ':where(button,input,select,textarea){font:inherit;color:inherit;max-width:100%}'+
    ':where(button){padding:6px 14px;border:1px solid #bfc8d6;border-radius:8px;background:#f4f6fa;cursor:pointer;margin-inline-end:6px}:where(button:hover:not(:disabled)){background:#e6ebf4}:where(button:disabled){opacity:.55;cursor:not-allowed}'+
    ':where(input:not([type=checkbox],[type=radio],[type=range],[type=color]),select,textarea){padding:6px 10px;border:1px solid #8b97a9;border-radius:8px;background:#fff}:where(input:disabled,select:disabled,textarea:disabled){color:#5f6b7d;background:#eceff4;border-color:#ccd3de;cursor:not-allowed}'+
    ':where(label){display:inline-block;margin-block-end:6px}:where(code,pre){font-family:Consolas,Menlo,monospace;direction:ltr;unicode-bidi:isolate}'+
    ':where(th,td){border:1px solid #dce2ec;padding:6px 10px;text-align:start}:where(table){border-collapse:collapse}'+
    ':where(:focus-visible){outline:3px solid #1450c8;outline-offset:2px}';
  // a project's box draws what the reader's own Vite project will: an empty index.css, and nothing that isn't in the solution
  if (!msg.bare) document.head.append(base);
  const wait = document.getElementById('rx-wait');
  if (wait) wait.remove();
  if (msg.note){ document.body.append(make('p', 'margin:0;color:#4f5b6e', msg.note)); send({ready: 1, h: size()}); return; }

  /* --- the console: every line as text, in order --- */
  const native = Object.assign({}, console);
  let queue = [], lost = 0, flushing = 0, passed = 0, lines = [], indent = 0;
  const show = (v, d, seen) => {
    if (typeof v === 'string') return d ? JSON.stringify(v) : v;
    if (typeof v === 'function') return (/^class\b/.test(Function.prototype.toString.call(v)) ? 'class ' : 'ƒ ')+(v.name || '(anonymous)');
    if (typeof v === 'bigint') return v+'n';
    if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '-0' : String(v);
    if (v instanceof Error) return (v.name || 'Error')+': '+v.message;
    if (v instanceof Element) return '<'+v.tagName.toLowerCase()+(v.id ? ' id="'+v.id+'"' : '')+(typeof v.className === 'string' && v.className ? ' class="'+v.className+'"' : '')+'>';
    if (v instanceof Date) return isNaN(v) ? 'Invalid Date' : v.toISOString();
    if (v instanceof RegExp) return String(v);
    if (v instanceof Promise) return 'Promise {}';
    if (v.$$typeof && v.type !== undefined){ const t = v.type; return '<'+(typeof t === 'string' ? t : (t && (t.displayName || t.name)) || 'Fragment')+' />'; }
    if (seen.includes(v)) return '[Circular]';
    const S = seen.concat([v]), many = a => a.length > 30 ? a.slice(0, 30).concat('…') : a, deep = d >= 3;
    if (Array.isArray(v)) return deep ? 'Array('+v.length+')' : '['+many(v).map((x, i) => i === 30 ? x : show(x, d + 1, S)).join(', ')+']';
    if (v instanceof Map) return 'Map('+v.size+') {'+(deep ? '…' : many([...v].map(([k, x]) => show(k, d + 1, S)+' => '+show(x, d + 1, S))).join(', '))+'}';
    if (v instanceof Set) return 'Set('+v.size+') {'+(deep ? '…' : many([...v].map(x => show(x, d + 1, S))).join(', '))+'}';
    const proto = Object.getPrototypeOf(v), name = proto && proto.constructor && proto.constructor !== Object ? proto.constructor.name+' ' : '';
    if (v instanceof Event) return name+'{type: '+JSON.stringify(v.type)+'}';
    return name+(deep ? '{…}' : '{'+many(Object.keys(v)).map((k, i) => { if (i === 30) return k; let x; try{ x = show(v[k], d + 1, S); }catch(e){ x = '(…)'; } return (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k))+': '+x; }).join(', ')+'}');
  };
  // React writes its warnings with %s, so the first argument is a format when it is a string
  const text = args => {
    const a = [...args];
    let head = '';
    if (typeof a[0] === 'string') head = a.shift().replace(/%([sdifoOc%])/g, (m, k) => { if (k === '%') return '%'; if (!a.length) return m; const v = a.shift(); return k === 'c' ? '' : k === 'd' || k === 'i' ? String(parseInt(v, 10)) : k === 'f' ? String(parseFloat(v)) : k === 's' && typeof v !== 'object' ? String(v) : show(v, 0, []); });
    else if (a.length) head = show(a.shift(), 0, []);
    return [head].concat(a.map(v => show(v, 0, []))).join(' ').replace(/\s+$/, '');
  };
  const flush = () => { flushing = 0; if (queue.length || lost) send({log: queue, lost}); queue = []; lost = 0; };
  const line = (k, t, table) => {
    t = '  '.repeat(indent)+(t.length > 4000 ? t.slice(0, 4000)+'…' : t);
    lines.push({k, t}); if (lines.length > 1000) lines.shift();
    queue.push({k, t, table}); if (queue.length > MAX){ queue.shift(); lost++; }
    if (!flushing) flushing = later(flush, 30);
  };
  // the browser's own console still gets everything, up to a point: an endless loop would fill its memory
  const pass = (k, args) => { if (!probe && passed++ < 500) native[k](...args); };
  for (const k of ['log', 'info', 'debug', 'warn', 'error']) console[k] = function(...args){
    pass(k, args);
    const t = text(args);
    line(k === 'warn' || k === 'error' ? k : 'log', t);
    // an effect that sets state on every render: React only warns here and goes on for ever, so the run is stopped with its own message
    if (k === 'error' && /^Maximum update depth exceeded/.test(t)) later(() => fail({title: 'الكومبوننت بيعيد نفسه من غير ما يقف، فوقفناه', text: t.split('\n')[0]}));
  };
  console.table = function(data){
    pass('table', [data]);
    if (!data || typeof data !== 'object') return line('log', text([data]));
    const rows = Object.entries(data).slice(0, 50), obj = v => v && typeof v === 'object', cols = [...new Set(rows.flatMap(([, r]) => obj(r) ? Object.keys(r) : []))].slice(0, 12), plain = rows.some(([, r]) => !obj(r));
    const table = [['(index)'].concat(cols, plain ? ['Value'] : [])].concat(rows.map(([i, r]) => [i].concat(cols.map(c => obj(r) && c in r ? show(r[c], 1, []) : ''), plain ? [obj(r) ? '' : show(r, 1, [])] : [])));
    line('table', table.map(r => r.join(' | ')).join('\n'), table);
  };
  console.group = console.groupCollapsed = (...a) => { if (a.length) line('log', '▾ '+text(a)); indent++; };
  console.groupEnd = () => { indent = Math.max(0, indent - 1); };
  // the clocks and the counters print like Chrome's: «name: 1.23 ms», «name: 2»
  const clocks = {}, tally = {}, ms = n => n+': '+(+(performance.now() - clocks[n]).toFixed(3))+' ms';
  console.time = (n = 'default') => { if (n in clocks) return console.warn("Timer '"+n+"' already exists"); clocks[n] = performance.now(); };
  console.timeLog = (n = 'default', ...a) => { if (!(n in clocks)) return console.warn("Timer '"+n+"' does not exist"); console.log(ms(n), ...a); };
  console.timeEnd = (n = 'default') => { if (!(n in clocks)) return console.warn("Timer '"+n+"' does not exist"); console.log(ms(n)); delete clocks[n]; };
  console.count = (n = 'default') => console.log(n+': '+(tally[n] = (tally[n] || 0) + 1));
  console.countReset = (n = 'default') => { tally[n] = 0; };
  console.clear = () => { queue = []; lost = 0; lines = []; send({clear: 1}); };
  if (msg.say) line('info', msg.say);

  /* --- the red box: what went wrong, where, and the lines around it --- */
  let crash = null;   // the message of what stopped the component; an error in a click leaves the page standing, so it isn't one
  let errs = [];      // every error and who took it, for a drill's errors(): caught (an error boundary), uncaught (the code's own onUncaughtError), recoverable, event, crash (nobody)
  const took = (k, e) => errs.push({k, t: message(e)});
  const files = rxSplit(msg.code, msg.file), byName = Object.fromEntries(files.map(f => [f.name, f]));
  const where = e => {
    for (const m of String(e && e.stack || '').matchAll(/([\w./-]+\.[jt]sx?):(\d+)(?::\d+)?/g)){ const n = m[1].replace(/^.*?\/\/\//, ''); if (byName[n]) return {file: n, line: +m[2]}; }
    return null;
  };
  function fail(o){   // {title, text, at: {file, line}, stack, keep: the component is still on the page}
    if (o.keep) errs.push({k: 'event', t: o.text}); else if (!crash) errs.push({k: 'crash', t: o.text});
    if (!o.keep && !crash){ crash = o.text; const rs = [...roots]; if (!probe) later(() => rs.forEach(r => r.unmount())); }   // later: React may still be in the middle of the render that failed
    if (probe || document.getElementById('rx-err')) return;
    const host = make('div', 'all:initial;display:block;direction:rtl;margin:0 0 12px'), sh = host.attachShadow({mode: 'open'});
    host.id = 'rx-err';
    const b = make('div', 'border:1px solid #b3261e;border-inline-start-width:5px;border-radius:8px;background:#fceeec;color:#1d2738;padding:12px 14px;font:15px/1.7 system-ui,"Segoe UI",Tahoma,sans-serif');
    b.setAttribute('role', 'alert');
    const mono = 'direction:ltr;text-align:left;font:13.5px/1.6 Consolas,Menlo,monospace;white-space:pre-wrap;overflow-wrap:anywhere;margin:6px 0 0;';
    b.append(make('b', 'color:#96201a;display:block', o.title));
    if (o.at) b.append(make('div', mono+'color:#4f5b6e', o.at.file+(o.at.line ? ':'+o.at.line : '')));
    b.append(make('div', mono+'font-weight:600', o.text));
    const src = o.at && o.at.line && byName[o.at.file] && byName[o.at.file].code.split('\n');
    if (src && src[o.at.line - 1] !== undefined){
      const from = Math.max(0, o.at.line - 3), L = src.slice(from, o.at.line + 1);
      b.append(make('div', mono+'background:#fff;border-radius:6px;padding:8px 10px', L.map((l, i) => (from + i + 1 === o.at.line ? '> ' : '  ')+String(from + i + 1).padStart(3)+' | '+l).join('\n')));
    }
    if (o.stack) b.append(make('div', mono+'color:#4f5b6e', o.stack));
    sh.append(b); document.body.prepend(host);
    send({bad: 1, h: size()});
  }
  const names = s => String(s || '').split('\n').map(l => l.trim()).filter(l => /^at [A-Z]/.test(l)).slice(0, 4).map(l => l.replace(/ \(.*\)$/, ''));
  const message = e => e instanceof Error || (e && e.message) ? (e.name || 'Error')+': '+e.message : show(e, 0, []);
  // what React hands over when no error boundary caught it: the tree is gone, so the box takes its place
  const renderFail = (e, info) => {
    if (e && e.rxLoop || crash) return;
    line('error', 'Uncaught '+message(e));
    fail(e && e.rxImport ? {title: 'الاستيراد ده مش شغال', text: e.message, at: e.at || where(e)} : {title: 'الكومبوننت وقع وهو بيترسم، ومفيش error boundary يمسك الغلطة', text: message(e), at: where(e), stack: names(info && info.componentStack).join('\n')});
  };
  let compiling = null, broken = null;   // a script the browser itself refuses (Sucrase let it pass) reports here, while it is being added
  window.addEventListener('error', ev => {
    if (compiling){ broken = {file: compiling, line: ev.lineno, text: String(ev.message).replace(/^Uncaught /, '').replace(/Failed to execute '\w+' on '\w+': /, '')}; ev.preventDefault(); return; }
    if (ev.error && ev.error.rxLoop || /ResizeObserver loop/.test(ev.message)) return;
    line('error', 'Uncaught '+(ev.error ? message(ev.error) : ev.message));
    fail({title: 'فيه كود رمى error وهو شغّال (في حدث زي onClick، أو timer)', text: ev.error ? message(ev.error) : ev.message, at: where(ev.error), keep: true});
  });
  window.addEventListener('unhandledrejection', ev => {
    if (ev.reason && ev.reason.rxLoop) return;
    line('error', 'Uncaught (in promise) '+message(ev.reason));
    fail({title: 'فيه promise اترفضت ومحدش مسكها (ناقص catch أو try/catch)', text: message(ev.reason), at: where(ev.reason), keep: true});
  });

  /* --- what a sandboxed frame hasn't got: storage, alert, navigation --- */
  const memory = init => { const m = new Map(Object.entries(init || {})), save = () => send({ls: Object.fromEntries(m)});
    return {getItem: k => m.has(String(k)) ? m.get(String(k)) : null, setItem(k, v){ m.set(String(k), String(v)); save(); }, removeItem(k){ m.delete(String(k)); save(); }, clear(){ m.clear(); save(); }, key: i => [...m.keys()][i] ?? null, get length(){ return m.size; }}; };
  Object.defineProperty(window, 'localStorage', {configurable: true, value: memory(msg.ls)});
  Object.defineProperty(window, 'sessionStorage', {configurable: true, value: Object.assign(memory(), {})});
  window.alert = m => line('info', 'alert: '+show(m, 0, []));
  window.confirm = m => { line('info', 'confirm: '+show(m, 0, [])+' (رجّعت true)'); return true; };
  let reloading = false;
  // location.reload() in the learner's code: the frame itself can't be reloaded (it would ask for the code again and start for ever), so the run starts from the
  // beginning with what localStorage holds, as after a form nobody stopped. Going to another page only says so
  let again = 0;
  const gone = u => line('info', 'الكود كان هيسيب الصفحة ويفتح '+u+' (المعاينة وقفته)');
  const reload = () => {
    if (probe && ++again > 5) return line('error', 'الصفحة بتحمّل نفسها كل مرة من غير ما تقف');
    if (probe) reloading = 'الصفحة اتحمّلت من الأول'; else send({reload: 'الصفحة اتحمّلت من الأول'});
  };
  window.__rxLoc = new Proxy({}, {
    get: (_, k) => k === 'reload' ? reload : k === 'assign' || k === 'replace' ? gone : typeof location[k] === 'function' ? location[k].bind(location) : location[k],
    set: (_, k, v) => { if (k === 'hash') location.hash = v; else gone(v); return true; }
  });
  // after React's own listeners: a link or a form nobody stopped would replace the frame with another page
  window.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented) return;
    e.preventDefault();
    const h = a.getAttribute('href');
    if (h[0] === '#'){ const t = document.getElementById(decodeURIComponent(h.slice(1))); if (t) t.scrollIntoView(); }
    else line('info', 'الرابط ده كان هيسيب الصفحة ويفتح '+h+' (المعاينة وقفته)');
  });
  window.addEventListener('submit', e => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    const say = 'الفورم اتبعت بالطريقة العادية، فالمتصفح حمّل الصفحة من الأول والـ state راحت (مفيش preventDefault)';
    if (probe){ reloading = say; return; }
    send({reload: say});
  });

  /* --- focus: a component that focuses an input as it mounts must not pull the reader away from what they type or read. Until they touch
     the frame (or press «شغّل من الأول», where the parent hands the focus over when asked) the focus is played inside it: the events fire and activeElement answers, the page's own focus stays --- */
  let played = null, asking = null;
  const P = HTMLElement.prototype, focus0 = P.focus, blur0 = P.blur, active = Object.getOwnPropertyDescriptor(Document.prototype, 'activeElement').get;
  const real = () => !probe && (document.hasFocus() || !!(navigator.userActivation && navigator.userActivation.hasBeenActive));
  const fire = (el, a, b) => { el.dispatchEvent(new FocusEvent(a)); el.dispatchEvent(new FocusEvent(b, {bubbles: true})); };
  const leave = () => { const o = played; played = null; if (o && o.isConnected) fire(o, 'blur', 'focusout'); };
  P.focus = function(o){
    if (real()) return focus0.call(this, o);
    if (msg.focus && !probe){ if (!asking) send({focus: 1}); asking = this; return; }
    if (this === played || !this.isConnected || this.disabled || !this.matches('a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]')) return;
    leave(); played = this; fire(this, 'focus', 'focusin');
  };
  P.blur = function(){ if (this === played) leave(); else blur0.call(this); };
  Object.defineProperty(document, 'activeElement', {configurable: true, get(){ return played && played.isConnected ? played : active.call(document); }});
  window.addEventListener('focus', () => { const el = asking; asking = null; msg.focus = false; if (el && el.isConnected) focus0.call(el); });
  window.addEventListener('focusin', e => { if (e.isTrusted) played = null; }, true);

  /* --- the libraries, then the learner's modules --- */
  // the checking frame has no size, and Chrome 159 dies (the whole tab) drawing its «Please fill out this field» bubble there when a condition
  // submits a form with an empty required field. Cancelling the event drops the bubble only: the form still isn't sent, and onInvalid still runs
  if (probe) addEventListener('invalid', e => e.preventDefault(), true);
  if (probe){   // the DevTools' own hook, to count how many times a component rendered (renders('Row'))
    window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {renderers: new Map(), supportsFiber: true, inject: () => 1, onCommitFiberUnmount(){}, onPostCommitFiberRoot(){}, onScheduleFiberRoot(){}, onCommitFiberRoot(_, root){ walk(root.current); }};
  }
  const counts = {}, nameOf = t => !t ? '' : typeof t === 'function' ? t.displayName || t.name : typeof t === 'object' ? t.displayName || nameOf(t.type || t.render) : '';
  // every name the learner can call it by: its function's own, and the const that holds it (memo(() => …) has no name of its own). memo with a comparator is
  // two fibers, the memo (tag 14) and the function under it: only the function is counted, under both names
  const namesOf = f => {
    const same = [f.type, f.elementType, f.return && f.return.tag === 14 ? f.return.elementType : 0];
    return new Set([nameOf(f.type), ...Object.keys(known).filter(n => known[n] && same.includes(known[n]))]);
  };
  // the way React DevTools decides that a component rendered in this commit: it is new, or its fiber was replaced and is marked PerformedWork (1)
  function walk(f){
    const old = f.alternate;
    if ([0, 1, 11, 15].includes(f.tag) && (!old || f.flags & 1))namesOf(f).forEach(n => { counts[n] = (counts[n] || 0) + 1; });
    for (let c = f.child, o = old && old.child; c; c = c.sibling){ if (!old || c !== o && !same(old, c)) walk(c); if (o) o = o.sibling; }
  }
  const same = (old, c) => { for (let o = old.child; o; o = o.sibling) if (o === c) return true; return false; };
  const script = t => { const s = document.createElement('script'); s.textContent = t; document.head.append(s); s.remove(); };
  const roots = new Set();
  // the code's own onUncaughtError took the error, so there is no red box: React empties the root and what the page shows next is the code's choice, as in a real page
  const options = o => Object.assign({}, o, {
    onRecoverableError(e, i){ took('recoverable', e); if (o && o.onRecoverableError) o.onRecoverableError(e, i); else console.error(message(e)+(e && e.cause ? '\nCause: '+message(e.cause) : '')); },
    onUncaughtError(e, i){ if (o && o.onUncaughtError){ took('uncaught', e); o.onUncaughtError(e, i); } else renderFail(e, i); }});
  const keep = r => {
    roots.add(r);
    // React's own report («The above error occurred in…») stays: it is on the root when the code gives no onCaughtError
    const f = r._internalRoot, caught = f.onCaughtError;
    f.onCaughtError = (e, i) => { took('caught', e); caught(e, i); };
    return r;
  };
  // inside act() React keeps an uncaught error for itself and throws it at the end, without calling the root's onUncaughtError: it is called here, for the root that was emptied
  const owners = new WeakMap(), thrown = e => {
    const f = [...roots].map(r => r._internalRoot).find(f => f.current.memoizedState && !f.current.memoizedState.element);
    (f ? f.onUncaughtError : renderFail)(e, {componentStack: owners.get(Object(e)) || ''});
  };
  let L, R, wrapped;
  // a drill calls it again before every condition: React prints most of its warnings once in the life of its copy, so with one copy for all of them
  // only the first condition saw «class» or a missing key, and the others passed with the warning on the screen
  function libs(){
    msg.libs.forEach(script);
    L = window.RX_LIB; R = L.get('react');
    const client = L.get('react-dom/client'), kept = R.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE.thrownErrors;
    kept.push = function(e){ if (e && typeof e === 'object') owners.set(e, R.captureOwnerStack()); return Array.prototype.push.call(this, e); };
    wrapped = Object.assign({}, client, {createRoot: (c, o) => keep(client.createRoot(c, options(o))), hydrateRoot: (c, el, o) => keep(client.hydrateRoot(c, el, options(o)))});
  }
  libs();
  function unmountAll(){ for (const r of roots) try{ r.unmount(); }catch(e){} roots.clear(); }

  // an endless loop is stopped by its own condition: every while, do and for asks __rxG first, and it throws when one uninterrupted task
  // has held the page for LOOP_MS. The clock starts over whenever the browser gets its turn back, so a loop that awaits is left alone
  let t0 = 0, asked = 0, stopped = false;
  window.__rxG = () => {
    if (stopped) throw stopped;
    if (++asked & 31) return true;
    const t = now();
    if (!t0){ t0 = t; later(() => { t0 = 0; }); }
    else if (t - t0 > LOOP_MS){
      stopped = Object.assign(new Error('Infinite loop: the loop ran for '+LOOP_MS / 1000+'s without stopping'), {rxLoop: true});
      const at = where(stopped);
      line('error', stopped.message+(at ? ' ('+at.file+':'+at.line+')' : ''));
      later(() => fail({title: 'فيه loop مبتقفش، فوقفناها. راجع الشرط اللي المفروض يخلّصها', text: stopped.message, at}));
      throw stopped;
    }
    return true;
  };
  function guard(code, jsx, ts){
    const T = L.parse(code, jsx, ts, false).tokens, tt = L.tt(), add = [], open = [tt.parenL, tt.braceL, tt.bracketL, tt.dollarBraceL, tt.braceBarL], close = [tt.parenR, tt.braceR, tt.bracketR, tt.braceBarR];
    T.forEach((k, i) => {
      // import.meta exists only in modules, and this file runs inside a function (the parser has already made that import a plain name)
      if (T[i+1] && T[i+1].type === tt.dot && code.slice(k.start, k.end) === 'import') return add.push([k.start, '__rxMeta', T[i+2].end]);
      if (k.type !== tt._while && k.type !== tt._for || !T[i+1] || T[i+1].type !== tt.parenL) return;
      const semis = [];
      let j = i + 1, d = 0;
      for (; j < T.length; j++){
        if (open.includes(T[j].type)) d++;
        else if (close.includes(T[j].type)){ if (!--d) break; }
        else if (d === 1 && T[j].type === tt.semi) semis.push(T[j]);
      }
      if (!T[j]) return;
      const [a, b] = k.type === tt._while ? [T[i+1].end, T[j].start] : semis.length === 2 ? [semis[0].end, semis[1].start] : [];   // for…of ends with its list
      if (a === undefined) return;
      if (code.slice(a, b).replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '').trim()) add.push([a, '__rxG()&&('], [b, ')']); else add.push([a, '__rxG()']);
    });
    add.sort((x, y) => y[0] - x[0]).forEach(([at, t, to]) => { code = code.slice(0, at)+t+code.slice(to || at); });
    return code;
  }

  // the four values Vite always gives. A VITE_ name is undefined, as it is without an .env file
  window.__rxMeta = {env: {DEV: true, PROD: false, MODE: 'development', BASE_URL: '/', SSR: false}, url: 'http://localhost:5173/src/'+(files[0] || {}).name};
  const defs = window.__rxD = {};
  let mods = {}, styles = [], known = {};
  const syntax = (file, e) => { const m = String(e.message).replace(/^Error transforming [^:]*: /, '').replace(/ \(\d+:\d+\)$/, ''), at = {file, line: e.loc ? e.loc.line : e.line};
    line('error', 'SyntaxError: '+m+' ('+file+(at.line ? ':'+at.line : '')+')');
    fail({title: 'فيه غلطة في كتابة الكود، فمتشغّلش', text: 'SyntaxError: '+m, at}); };
  function compile(){
    for (const f of files){
      if (!isCode(f)) continue;
      const ts = /\.tsx?$/.test(f.name), jsx = !/\.ts$/.test(f.name);
      let out;
      try{ out = L.sucrase().transform(guard(f.code, jsx, ts), {transforms: ['imports'].concat(jsx ? 'jsx' : [], ts ? 'typescript' : []), jsxRuntime: 'automatic', filePath: f.name}).code; }
      catch(e){ syntax(f.name, e); return false; }
      out = out.replace(/\bwindow\.location(?=\.(?:reload|assign|replace)\(|(?:\.href)?\s*=[^=])/g, '__rxLoc');
      compiling = f.name; broken = null;
      // a drill's component('Card'): what the file defines at its own level, exported or not. A component defined inside another one isn't there
      if (probe) out += '\n;require.known({'+[...new Set([...f.code.matchAll(/^(?:export\s+(?:default\s+)?)?(?:function|class|const|let|var)\s+([A-Z]\w*)/gm)].map(m => m[1]))].map(n => n+':typeof '+n+'==="undefined"?undefined:'+n).join()+'})';
      // import * as x: Sucrase passes it through its own helper, and the last function of that name in the file wins
      script('__rxD['+JSON.stringify(f.name)+']=function(location){return function(require,module,exports){'+out+'\nfunction _interopRequireWildcard(o){return require.all(o)}}}(__rxLoc)\n//# sourceURL='+f.name);
      compiling = null;
      if (broken){ syntax(f.name, {message: broken.text.replace(/^SyntaxError: /, ''), line: broken.line}); return false; }
    }
    return true;
  }
  const importFail = (text, from, spec) => {
    const src = byName[from] ? byName[from].code.split('\n') : [], n = src.findIndex(l => l.includes("'"+spec+"'") || l.includes('"'+spec+'"')) + 1;
    return Object.assign(new Error(text), {name: 'ImportError', rxImport: true, at: {file: from, line: n || undefined}});
  };
  const EXT = ['', '.jsx', '.tsx', '.js', '.ts', '/index.jsx', '/index.tsx', '/index.js', '/index.ts'];
  function style(f){
    let css = f.code, map = {};
    // Card.module.css: every class gets the file's name added, and the import is the list of the new names (as Vite does)
    if (/\.module\.css$/.test(f.name)){
      const id = '_'+f.name.replace(/^.*\/|\.module\.css$/g, '');
      css = css.replace(/([^{}]*)\{/g, (_, s) => (s.trim()[0] === '@' ? s : s.replace(/\.(-?[_a-zA-Z][\w-]*)/g, (_, c) => { map[c] = c+id; return '.'+c+id; }))+'{');
    }
    const s = make('style'); s.textContent = css; document.head.append(s); styles.push(s);
    return {__esModule: true, default: map};
  }
  const IMG = /\.(png|jpe?g|gif|webp|avif|svg|ico)$/i, svgURL = t => 'data:image/svg+xml,'+encodeURIComponent(t);
  // a picture nobody wrote in the box: a grey one with its name on it, so it can't be taken for the real one
  const noPicture = n => svgURL('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="120" viewBox="0 0 160 120"><rect x="1" y="1" width="158" height="118" rx="8" fill="#eef1f6" stroke="#8b97a9" stroke-dasharray="5 4"/><text x="80" y="65" text-anchor="middle" font-family="Consolas,Menlo,monospace" font-size="13" fill="#4f5b6e">'+n.replace(/[<&]/g, '')+'</text></svg>');
  function load(spec, from){
    if (!/^\.{0,2}\//.test(spec)){
      const n = spec === 'react-dom/server' ? 'react-dom/server.browser' : spec;
      if (n === 'react-dom/client') return seen(wrapped, spec, from, () => true);
      if (n === 'react/jsx-dev-runtime' || n === 'react/jsx-runtime') return L.get(n);
      if (L.has(n)) return seen(L.get(n), spec, from, () => true);
      throw importFail("'"+spec+"' مش متاحة في المعاينة. "+(spec === 'react-router-dom' ? "من الإصدار 7 الاستيراد بقى من 'react-router'." : 'المتاح: '+msg.pkgs.join(' , ')), from, spec);
    }
    const path = [];
    (spec[0] === '/' ? spec : from.replace(/[^/]*$/, '')+spec).split('/').forEach(p => { if (p === '..') path.pop(); else if (p && p !== '.') path.push(p); });
    const f = EXT.map(x => byName[path.join('/')+x]).find(Boolean);
    if (!f && IMG.test(spec)) return {__esModule: true, default: noPicture(spec.replace(/^.*\//, ''))};
    if (!f) throw importFail("'"+spec+"' مش موجود. الملفات اللي هنا: "+files.map(f => f.name).join(' , '), from, spec);
    const m = mods[f.name];
    if (m) return seen(m.exports, spec, from, () => m.done);
    if (/\.css$/.test(f.name)) return (mods[f.name] = {exports: style(f), done: true}).exports;
    if (/\.svg$/.test(f.name)) return (mods[f.name] = {exports: {__esModule: true, default: svgURL(f.code)}, done: true}).exports;
    if (/\.json$/.test(f.name)){
      let v;
      try{ v = JSON.parse(f.code); }catch(e){ throw importFail("'"+spec+"' مش JSON سليم: "+e.message, from, spec); }
      return (mods[f.name] = {exports: Object.assign({}, Array.isArray(v) ? {} : v, {__esModule: true, default: v}), done: true}).exports;
    }
    const mod = mods[f.name] = {exports: {}, done: false};
    defs[f.name](Object.assign(s => load(s, f.name), {all, known: o => Object.assign(known, o)}), mod, mod.exports);
    mod.done = true;
    return seen(mod.exports, spec, from, () => true);
  }
  // import { useStat } from 'react' has to fail with its name, as real modules do, not as «undefined is not a function» somewhere else
  const plain = new WeakMap(), seen = (ex, spec, from, done) => { const p = new Proxy(ex, {get(t, k){
    if (typeof k === 'string' && !(k in t) && !['__esModule', 'then', 'toJSON', '$$typeof'].includes(k) && done()) throw importFail(k === 'default' ? "'"+spec+"' مفيهوش export default" : "'"+spec+"' مفيهوش export اسمه '"+k+"'", from, spec);
    return t[k];
  }}); plain.set(p, ex); return p; };
  // import * as x (and what import() gives) is the module itself: a name it hasn't got is undefined there, and the code goes on
  const all = p => { const m = plain.get(p) || p; return m.__esModule ? m : Object.assign({}, m, {default: m}); };
  const isCode = f => /\.[jt]sx?$/.test(f.name), base1 = f => f.name.replace(/^.*\//, '');
  let entry = files.find(f => isCode(f) && /^(main|index)\./.test(base1(f)) && /\b(createRoot|hydrateRoot)\b/.test(f.code)) || files.find(f => isCode(f) && /^App\./.test(base1(f))) || files.find(isCode);
  /* the page the code runs in: a bare #root, or the box's own index.html (a second root, a missing one, text around it). Its script says where the code starts, as in Vite;
     a main file that isn't in the box is the usual one, that draws App in #root */
  let page = null;
  if (byName['index.html']){
    page = new DOMParser().parseFromString(byName['index.html'].code, 'text/html');
    const s = page.querySelector('script[type=module][src]'), inSrc = u => u.replace(/^\.?\/?(src\/)?/, '');
    if (s) entry = byName[inSrc(s.getAttribute('src'))] || entry; else entry = 'no script';
    page.querySelectorAll('script').forEach(x => x.remove());
    page.querySelectorAll('link').forEach(l => { const f = l.relList.contains('stylesheet') && byName[inSrc(l.getAttribute('href') || '')]; if (f) l.replaceWith(make('style', '', f.code)); else l.remove(); });
  }
  function open(){
    const put = (el, from) => { while (el.attributes.length) el.removeAttribute(el.attributes[0].name); for (const a of from) el.setAttribute(a.name, a.value); };
    document.title = page ? page.title : '';
    put(document.documentElement, page ? page.documentElement.attributes : [{name: 'lang', value: 'ar'}, {name: 'dir', value: 'rtl'}]);
    put(document.body, page ? page.body.attributes : []);
    document.body.replaceChildren(...page ? page.body.cloneNode(true).childNodes : [Object.assign(document.createElement('div'), {id: 'root'})]);
    if (page) page.head.querySelectorAll('style').forEach(s => { s = s.cloneNode(true); document.head.append(s); styles.push(s); });
  }
  function start(){
    if (entry === 'no script') return fail({title: 'index.html مفيهوش سطر بيشغّل الكود، فالصفحة هتفضل زي ما هي', text: '<script type="module" src="/src/main.jsx"><\/script>', at: {file: 'index.html'}});
    if (!entry) return fail({title: 'مفيش كود يتشغّل', text: 'App.jsx is empty'});
    try{
      const ex = load('/'+entry.name, '');
      if (roots.size) return;   // the code called createRoot itself
      const C = 'default' in ex ? ex.default : undefined;
      if (!C || typeof C !== 'function' && !C.$$typeof) return fail({title: 'مفيش كومبوننت يترسم: الملف لازم يكون فيه export default', text: "export default function App() { … }", at: {file: entry.name}});
      const el = R.isValidElement(C) ? C : R.createElement(C);
      wrapped.createRoot(document.getElementById('root')).render(msg.strict ? R.createElement(R.StrictMode, null, el) : el);
    }catch(e){
      if (e && e.rxLoop) return;
      line('error', 'Uncaught '+message(e));
      fail(e && e.rxImport ? {title: 'الاستيراد ده مش شغال', text: e.message, at: e.at} : {title: 'الكود وقع قبل ما الكومبوننت يترسم', text: message(e), at: where(e)});
    }
  }
  function size(){ const b = document.body, r = document.createRange(); r.selectNodeContents(b); return Math.ceil(Math.max(b.offsetHeight, r.getBoundingClientRect().bottom + scrollY + 16)); }

  // a frame with a height of its own: taller content asks for more. When the frame got more and still isn't enough, the content follows the frame (100vh): stop asking
  let wanted = 0, never = false;
  const over = () => { const d = document.documentElement, h = d.scrollHeight; if (never || h <= innerHeight + 1) return; if (h !== wanted){ wanted = h; send({grow: h}); } };
  if (!probe){
    if (page) open();
    if (compile()) start();
    if (msg.auto && window.ResizeObserver) new ResizeObserver(() => send({h: size()})).observe(document.body);
    if (msg.grow && window.ResizeObserver){
      new ResizeObserver(over).observe(document.body);
      addEventListener('resize', () => { if (wanted && innerHeight >= wanted && document.documentElement.scrollHeight > innerHeight + 1) never = true; });
    }
    // ready = the first picture is on the screen
    requestAnimationFrame(() => later(() => send({ready: 1, h: size()})));
    return;
  }

  /* --- a drill's conditions: each one on a fresh mount, one after the other --- */
  // timers and window listeners of one condition must not live into the next one, React's own among them: the next one gets a new React
  const timers = new Set(), heard = [];
  for (const k of ['setTimeout', 'setInterval']){ const f = window[k].bind(window); window[k] = (...a) => { const id = f(...a); timers.add(id); return id; }; }
  window.requestAnimationFrame = f => window.setTimeout(() => f(now()), 16);   // the frame is invisible, and browsers stop its real one
  window.cancelAnimationFrame = id => clearTimeout(id);
  for (const o of [window, document]){ const f = o.addEventListener; o.addEventListener = function(t, h, x){ heard.push([o, t, h, x]); return f.call(o, t, h, x); }; }
  const tick = () => new Promise(r => later(() => later(r)));
  let turn = 0;
  // a helper that a timed-out condition is still waiting for never answers, so the condition can't touch the next one's page
  const mine = f => { const t = turn; return async (...a) => { const r = t === turn ? await f(...a) : null; return t === turn ? r : new Promise(() => {}); }; };
  // act() runs every update, effect and render caused inside it before it returns; outside it React schedules as it does in a real page
  const act = async f => {
    window.IS_REACT_ACT_ENVIRONMENT = true;
    try{ await R.act(async () => { f(); }); }catch(e){ (e instanceof AggregateError ? e.errors : [e]).forEach(e => { if (!(e && e.rxLoop)) thrown(e); }); }
    finally{ window.IS_REACT_ACT_ENVIRONMENT = false; }
    await tick();
    if (reloading){ const say = reloading; reloading = false; await fresh(true); line('info', say); }
  };
  async function fresh(reload){
    unmountAll();
    for (const id of timers) clearTimeout(id);
    timers.clear();
    heard.splice(0).forEach(([o, t, h, x]) => o.removeEventListener(t, h, x));
    libs();
    styles.forEach(s => s.remove()); styles = []; mods = {};
    open();
    for (const k in clocks) delete clocks[k]; for (const k in tally) delete tally[k];
    played = null; crash = null; errs = []; known = {}; stopped = false; t0 = 0; indent = 0;
    if (!reload){ lines = []; localStorage.clear(); for (const k in counts) delete counts[k]; }
    sessionStorage.clear();
    if (!reload) again = 0;
    await act(start);
  }
  const squash = s => String(s).replace(/\s+/g, ' ').trim();
  const find = s => { const el = typeof s === 'string' ? document.querySelector(s) : s; if (!el) throw new Error('مفيش عنصر '+s+' في الصفحة'); return el; };
  const mouse = (el, t) => el.dispatchEvent(new (/^pointer/.test(t) && window.PointerEvent || MouseEvent)(t, {bubbles: true, cancelable: true, view: window}));
  const setter = el => Object.getOwnPropertyDescriptor((el.tagName === 'TEXTAREA' ? HTMLTextAreaElement : el.tagName === 'SELECT' ? HTMLSelectElement : HTMLInputElement).prototype, 'value').set;
  // Enter in a field: the browser clicks the form's first submit button (so its onClick runs, and a disabled one stops everything). With no button the form is sent
  // only when one field can hold text
  const enter = f => { const b = [...f.elements].find(e => /^(submit|image)$/.test(e.type)); if (b) return b.matches(':disabled') || b.click(); if ([...f.elements].filter(e => e.tagName === 'INPUT' && !/^(checkbox|radio|file|hidden|range|color|button|reset)$/.test(e.type)).length < 2) f.requestSubmit(); };
  // the learner's component of that name, or one of the packages' (MemoryRouter, Suspense)
  const component = n => known[n] || ['react', 'react-router', '@tanstack/react-query'].filter(p => L.has(p)).map(p => L.get(p)[n]).find(Boolean);
  const el = (t, ...a) => {
    const C = typeof t !== 'string' || /^[a-z]/.test(t) ? t : component(t);
    if (!C) throw new Error('مفيش component اسمه '+t+' متعرّف في الملفات (برّه أي component تاني)');
    return R.createElement(C, ...a);
  };
  const helpers = () => ({
    component, el,
    // a component on its own, next to the app: other props, other children, its own state. set() gives the same one new props
    render: mine(async (t, props, ...kids) => {
      const node = R.isValidElement(t) ? t : el(t, props, ...kids), box = document.body.appendChild(document.createElement('div')), root = wrapped.createRoot(box);
      box.set = mine(async p => { await act(() => root.render(R.cloneElement(node, p))); return box; });
      box.unmount = mine(async () => { await act(() => root.unmount()); box.remove(); });
      await act(() => root.render(node));
      return box;
    }),
    // the app's own root draws a component that throws: who takes the error is the code's choice (onUncaughtError), as for any crash of its own
    breakApp: mine(async (m = 'غلطة للتجربة') => { const r = [...roots][0]; if (!r) throw new Error('مفيش createRoot في الصفحة'); const Broken = () => { throw new Error(m); }; await act(() => r.render(R.createElement(Broken))); }),
    // the elements a component wrote itself, not what its children drew: React keeps the owner of every element in development
    made: n => {
      const list = [];
      let on = false;
      const visit = f => { for (; f; f = f.sibling){
        if (nameOf(f.type) === n) on = true;
        const o = f._debugOwner, p = f.memoizedProps;
        if (o && nameOf(o.type) === n && f.type) list.push({type: f.elementType, name: typeof f.type === 'string' ? f.type : nameOf(f.elementType), props: p, text: [p && p.children].flat(9).filter(x => /^(string|number)$/.test(typeof x)).join('')});
        visit(f.child);
      } };
      roots.forEach(r => visit(r._internalRoot.current));
      if (!on) throw new Error('مفيش component اسمه '+n+' في الصفحة');
      return list;
    },
    exports: n => all(load(n ? '/'+n.replace(/^\.?\//, '') : '/'+entry.name, '')),
    $: s => document.querySelector(s), $$: s => [...document.querySelectorAll(s)], text: s => squash((s === undefined ? document.body : find(s)).textContent),
    click: mine(async s => { const el = find(s); if (el.matches(':disabled')) return; await act(() => { mouse(el, 'pointerdown'); if (mouse(el, 'mousedown')){ const f = el.closest('a[href],button,input,select,textarea,summary,[tabindex]'); if (f) f.focus(); else leave(); } mouse(el, 'pointerup'); mouse(el, 'mouseup'); el.click(); }); }),
    // letter by letter, with the browser's own value setter: React compares the value with the last one it saw, and ignores an event that changed nothing
    type: mine(async (s, v) => {
      const el = find(s), set = setter(el), put = (x, d) => act(() => { set.call(el, x); el.dispatchEvent(new InputEvent('input', {bubbles: true, data: d, inputType: d ? 'insertText' : 'deleteContentBackward'})); });
      if (el.matches(':disabled') || el.readOnly) return;
      if (/^(checkbox|radio)$/.test(el.type)) throw new Error('type() للنص، و checkbox بيتغيّر بـ click()');
      await act(() => el.focus());
      if (el.tagName === 'SELECT') return act(() => { set.call(el, v); el.dispatchEvent(new Event('input', {bubbles: true})); el.dispatchEvent(new Event('change', {bubbles: true})); });
      if (el.tagName !== 'TEXTAREA' && !/^(text|search|url|tel|email|password)$/.test(el.type)) return put(String(v), String(v));
      if (el.value) await put('');
      for (const ch of String(v)) await put(el.value+ch, ch);
    }),
    submit: mine(async s => { const el = find(s), f = el.tagName === 'FORM' ? el : el.form || el.closest('form'); if (!f) throw new Error('مفيش form حوالين '+s); await act(() => enter(f)); }),
    press: mine(async (s, key) => {
      const el = find(s), ev = t => el.dispatchEvent(new KeyboardEvent(t, {key, code: key === ' ' ? 'Space' : key.length === 1 ? 'Key'+key.toUpperCase() : key, bubbles: true, cancelable: true}));
      await act(() => {
        el.focus();
        const go = ev('keydown');
        // what the browser does itself when the key wasn't stopped: Enter sends the form, Enter and Space press a button, Enter alone a link, Space alone a checkbox
        if (go && key === 'Enter' && el.tagName === 'INPUT' && el.form && !/^(button|reset|submit|image)$/.test(el.type)) enter(el.form);
        else if (go && (key === 'Enter' || key === ' ') && (/^(BUTTON|SUMMARY)$/.test(el.tagName) || el.tagName === 'INPUT' && /^(button|reset|submit|image)$/.test(el.type) || key === 'Enter' && el.matches('a[href]') || key === ' ' && /^(checkbox|radio)$/.test(el.type))) el.click();
        ev('keyup');
      });
    }),
    wait: mine(async ms => { await new Promise(r => later(r, ms)); await tick(); }),
    // text('#m') throws while #m isn't there yet: that is «not yet» here, and an error only when the time is over
    until: mine(async (f, ms = 1500) => { const end = now() + ms; for (;;){ try{ if (await f()) return true; if (now() > end) return false; }catch(e){ if (now() > end) throw e; } await new Promise(r => later(r, 20)); } }),
    // the app leaves the page: every cleanup runs, and what still works after it (a timer, a listener) is a leak the condition can see
    unmount: mine(async () => { unmountAll(); await tick(); }),
    remount: mine(async () => { unmountAll(); await tick(); mods = {}; styles.forEach(s => s.remove()); styles = []; await act(start); }),
    logs: k => lines.filter(l => !k || l.k === k).map(l => l.t), errors: k => errs.filter(e => !k || e.k === k).map(e => e.t), renders: n => counts[n] || 0, src: msg.src === undefined ? msg.code : msg.src
  });
  (async () => {
    const ok = [], why = [], Fn = (async () => {}).constructor, built = compile();
    let hung = '';   // the first mount never ends: it would be the same for every condition, a second each
    for (const c of msg.checks){
      let r = false, w = '';
      const reads = /\berrors\(\s*(?:\)|(['"])crash\1)/.test(c.run);   // errors() or errors('crash'): the crash is what this condition is about. In any other one it is a failure
      turn++;
      if (!built || hung) w = hung || crash;
      else try{
        await fresh();
        if (crash && (stopped || !reads)){ if (stopped) hung = crash; throw new Error(crash); }
        const h = helpers(), f = new Fn(...Object.keys(h), 'return (async () => {'+c.run+'\n})()');   // a scope of its own: a condition may call a variable of its el or text
        r = !!await Promise.race([f(...Object.values(h)), new Promise((_, no) => later(() => no(new Error('الشرط مخلصش في ٣ ثواني')), 3000))]);
        if (crash && !(r && reads)){ r = false; w = crash; }
      }catch(e){ w = crash || (e && e.message) || String(e); }
      ok.push(r); why.push(w || '');
    }
    turn++; unmountAll();
    send({checks: ok, why, logs: lines.map(l => l.t)});
  })();
}

/* ---------- the parent: the boxes, the runs, the console under them ---------- */
const RX = [];   // the code of every react box on the page, as DRAWS does for the lazy ones
const RX_STUB = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>#rx-wait{font:15px system-ui,sans-serif;color:#4f5b6e;margin:16px;animation:w 0s .4s both}@keyframes w{from{opacity:0}}</style></head><body><p id="rx-wait">بيحمّل React…</p><div id="root"></div>'+
  '<script>onmessage=function(e){if(e.source!==parent||!e.data.boot)return;onmessage=null;(0,eval)(e.data.boot);rxFrame(e.data)};parent.postMessage({rx:"hi"},"*")<\/script></body></html>';
const rxBoot = () => rxSplit+'\n'+rxFrame;
const rxTexts = {};
function rxLib(f){
  if (!/^https?:$/.test(location.protocol)) return Promise.reject(new Error('file'));
  return rxTexts[f] || (rxTexts[f] = fetch('vendor/react/'+f).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).catch(e => { delete rxTexts[f]; throw e; }));
}
// «نزّل كل الدروس»: React goes into the offline copy too
const rxWarm = () => Promise.all(['react.js', 'router.js', 'query.js'].map(rxLib)).catch(() => {});
async function rxPayload(o, extra){
  const need = ['react.js', ...new Set(Object.keys(RX_PKG).filter(p => RX_PKG[p] && (o.code.includes("'"+p+"'") || o.code.includes('"'+p+'"'))).map(p => RX_PKG[p]))];
  const m = Object.assign({code: o.code, file: o.file, src: o.src, strict: o.strict, auto: o.auto, grow: !o.auto && !o.scroll, pkgs: Object.keys(RX_PKG)}, extra);
  try{ m.libs = await Promise.all(need.map(rxLib)); }
  catch(e){ m.note = e.message === 'file' ? 'معاينة React محتاجة النسخة الأونلاين أو التطبيق: انت فاتح الصفحة كملف من الجهاز، والمتصفح مبيسمحش يحمّل React كده. الكود والشرح كاملين قدامك.' : 'React محملتش: وصّل النت وجرّب «شغّل من الأول». بعد أول مرة بتشتغل من غير نت.'; m.libs = []; }
  return m;
}
// a whole page that needs nobody to feed it (the project's final look in its own tab). A closing script tag in one of the engine's own messages would end its script here
async function rxDoc(o){
  const m = await rxPayload(o, {id: 1, focus: true, bare: true});
  return RX_STUB.replace(/<script>[\s\S]*<\/script>/, () => '<script>'+rxBoot().replace(/<\/script/g, '<\\/script')+'\nrxFrame('+JSON.stringify(m).replace(/</g, '\\u003c')+')<\/script>');
}
let rxN = 0;
const rxOf = f => { if (f.rxCfg) return f.rxCfg; const wk = f.closest('.work'), ta = wk ? wk.querySelector('.work-code') : f.closest('.live').querySelector('.live-ed textarea'), o = RX[+f.dataset.rx]; return ta ? Object.assign({}, o, {code: rxFull(ta.value, o.code), src: ta.value}) : o; };
async function rxSend(f){
  const id = f.rxId = ++rxN, box = f.closest('.live'), o = rxOf(f), checks = f.classList.contains('rx-probe') ? o.checks : null;
  clearTimeout(f.rxTm);
  const m = await rxPayload(o, {id, checks, bare: !!f.closest('.projbox'), focus: !!f.rxFocus, say: f.rxSay, ls: checks ? null : f.rxLs});
  if (f.rxId !== id || !f.isConnected || !f.contentWindow) return;
  f.rxMay = f.rxFocus ? Date.now() + 1500 : 0; f.rxFocus = false; f.rxSay = '';
  if (checks && m.note) return rxChecked(f, checks.map(() => false), checks.map(() => m.note));
  // a condition that hangs the frame past every limit inside it: give up on it, and the next edit starts a new one
  if (checks) f.rxTm = setTimeout(() => { if (f.rxId === id){ rxChecked(f, checks.map(() => false), checks.map(() => 'الكود مخلصش')); f.rxId = 0; f.srcdoc = ''; } }, 8000 + checks.length * 5000);
  f.contentWindow.postMessage(Object.assign(m, {boot: rxBoot()}), '*');
  if (box) box.classList.remove('rx-old');
}
function rxChecked(f, ok, why, logs){
  clearTimeout(f.rxTm);
  if (f.rxDone) f.rxDone({ok, why, logs});
  const box = f.closest('.work');
  if (!box) return;
  workShow(box, ok);
  box.querySelectorAll('.work-checks li').forEach((li, i) => { // the reason under the condition: a title alone never shows on a touch screen
    li.querySelectorAll('.rx-why').forEach(x => x.remove());
    if (ok[i] || !why[i]) return;
    const s = document.createElement('small'); s.className = 'rx-why'; s.dir = 'auto'; s.textContent = why[i]; li.append(s);
  });
}
/* a new run in the same frame: a new document, which says «hi» again when it is ready */
function rxRestart(f, how){
  const box = f.closest('.live');
  f.rxId = 0; Object.assign(f, how);
  if (f.rxOwn){ f.style.setProperty('--h', f.rxOwn[0]); f.style.setProperty('--hm', f.rxOwn[1]); f.rxOwn = null; }
  if (box) rxClear(box);
  f.srcdoc = RX_STUB;
}
const rxFrames = box => box.querySelectorAll('iframe.rx');
// typing: one run after a short pause, never one per key
function rxLater(box){
  clearTimeout(box.rxT);
  box.rxT = setTimeout(() => { box.rxAt = Date.now(); rxFrames(box).forEach(f => rxRestart(f)); }, 500);
  const res = box.querySelector('.work-res');
  if (res) res.textContent = 'بيفحص…';
}
/* the console under the result */
function rxClear(box){ const c = box.querySelector('.rx-con'); if (c){ c.hidden = true; c.querySelector('.rx-log').textContent = ''; c.rxLost = 0; } }
function rxLog(box, list, lost){
  const c = box.querySelector('.rx-con'), out = c && c.querySelector('.rx-log');
  if (!c) return;
  const down = out.scrollTop + out.clientHeight > out.scrollHeight - 8, tag = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  c.hidden = false;
  for (const l of list){
    const row = tag('div', 'rx-l rx-'+(/^(log|info|warn|error|table)$/.test(l.k) ? l.k : 'log'));
    if (l.k === 'table' && Array.isArray(l.table)){ const t = tag('table'); l.table.forEach((r, i) => { const tr = tag('tr'); r.forEach(x => tr.append(tag(i ? 'td' : 'th', '', String(x)))); t.append(tr); }); row.append(t); }
    else { if (l.k === 'warn' || l.k === 'error') row.append(tag('b', '', l.k === 'warn' ? '⚠ ' : '✗ ')); row.append(tag('span', '', String(l.t))); }
    out.append(row);
  }
  // the newest 200 lines stay
  c.rxLost = (c.rxLost || 0) + (lost || 0);
  const old = out.querySelector('.rx-lost');
  if (old) old.remove();
  while (out.children.length > 200){ out.firstChild.remove(); c.rxLost++; }
  if (c.rxLost) out.prepend(tag('div', 'rx-lost', 'اتشال '+c.rxLost+' سطر أقدم'));
  if (down) out.scrollTop = out.scrollHeight;
}
if (typeof document !== 'undefined' && typeof IntersectionObserver !== 'undefined'){
  // near the screen; scrollMargin is the same margin inside a pane that scrolls on its own (the lesson player)
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ near.unobserve(e.target); e.target.rxNear = true; rxSend(e.target); } }), {rootMargin: '300px 0px', scrollMargin: '300px 0px'});
  addEventListener('message', e => {
    const d = e.data;
    if (!d || d.rx === undefined || !e.source) return;
    const f = [...document.querySelectorAll('iframe.rx')].find(x => x.contentWindow === e.source);
    if (!f) return;
    if (d.rx === 'hi' && f.rxNear) return rxSend(f);   // a run the reader asked for
    if (d.rx === 'hi'){ near.unobserve(f); near.observe(f); return; }
    if (d.rx !== f.rxId) return;   // a run that was replaced
    const box = f.closest('.live');
    if (Array.isArray(d.checks)) return rxChecked(f, d.checks.map(Boolean), (d.why || []).map(String), d.logs);
    if (d.ls && typeof d.ls === 'object') f.rxLs = d.ls;
    if (d.focus && f.rxMay > Date.now()) return f.focus({preventScroll: true});
    if (d.reload){   // one that reloads as it opens would never stop
      const t = Date.now(); f.rxRe = (f.rxRe || []).filter(x => x > t - 4000).concat(t);
      if (f.rxRe.length > 5) return box && rxLog(box, [{k: 'error', t: 'الصفحة بتحمّل نفسها كل مرة من غير ما تقف، فوقفناها'}], 0);
    }
    if (d.reload) return rxRestart(f, {rxSay: String(d.reload), rxFocus: true});
    if (box && d.clear) rxClear(box);
    if (box && Array.isArray(d.log)) rxLog(box, d.log, +d.lost || 0);
    if (typeof d.h === 'number' && f.dataset.fit){   // it grows with the component and never shrinks: the text under it shouldn't jump
      const h = Math.max(+f.dataset.fit, Math.min(560, Math.ceil(d.h) + 2));
      f.dataset.fit = h; f.style.setProperty('--h', h+'px'); f.style.setProperty('--hm', h+'px');
    }
    if (typeof d.grow === 'number' && !f.dataset.fit && d.grow > f.offsetHeight){   // the same for a frame with a height: it starts there and grows to what is inside
      f.rxOwn = null;
      const h = Math.max(f.offsetHeight, Math.min(560, Math.ceil(d.grow) + 2))+'px'; f.style.setProperty('--h', h); f.style.setProperty('--hm', h);
    }
    // an error box taller than the frame: the frame grows for this run (rxRestart puts its height back)
    if (d.bad && typeof d.h === 'number' && !f.dataset.fit && d.h > f.offsetHeight){ f.rxOwn = f.rxOwn || [f.style.getPropertyValue('--h'), f.style.getPropertyValue('--hm')]; const h = Math.min(560, Math.ceil(d.h) + 2)+'px'; f.style.setProperty('--h', h); f.style.setProperty('--hm', h); }
    if (d.ready || d.bad) f.dispatchEvent(new CustomEvent('rx-'+(d.bad ? 'bad' : 'ready'), {bubbles: true}));
  });
  // a <dialog> can still take the focus while the reader is typing its code: give it back
  document.addEventListener('focusout', e => {
    const ta = e.target.closest && e.target.closest('.work-code, .live-ed textarea'), box = ta && ta.closest('.work, .live');
    if (box && Date.now() - (box.rxAt || 0) < 1000) setTimeout(() => { const a = document.activeElement; if (a && a.matches('iframe.rx') && box.contains(a)) ta.focus({preventScroll: true}); });
  });
  document.addEventListener('click', e => {
    const go = e.target.closest('[data-rxgo]'), cl = e.target.closest('[data-rxc]');
    if (go) rxFrames(go.closest('.live')).forEach(f => rxRestart(f, {rxFocus: true}));
    else if (cl) rxClear(cl.closest('.live'));
  });
}

/* ---------- what the lessons draw ---------- */
const rxIframe = (o, name, h, hm, cls) => '<iframe class="rx'+(cls || '')+'" data-rx="'+(RX.push(o) - 1)+'" sandbox="allow-scripts allow-forms" loading="lazy" title="'+esc(name)+'"'+(o.auto ? ' data-fit="'+h+'"' : '')+' style="--h:'+h+'px;--hm:'+hm+'px" srcdoc="'+esc(RX_STUB)+'"></iframe>';
const RX_AGAIN = '<button type="button" class="rx-go" data-rxgo="1">شغّل من الأول</button>';
const RX_CON = '<div class="rx-con" hidden><div class="rx-ch"><span dir="ltr">Console</span><button type="button" data-rxc="1">امسح</button></div><div class="rx-log" role="log" dir="ltr" tabindex="0" aria-label="Console"></div></div>';
const rxWidths = list => list.map(([w, l]) => '<button type="button" data-lw="'+w+'"'+(w ? '' : ' class="on"')+'>'+l+'</button>').join('');
const RX_W = [['360', 'موبايل'], ['768', 'تابلت'], ['', 'كامل']];
// a comment is a sentence: what is after its // or between its /* */ keeps one direction, so «// السعر × الأيام» and «// صلاحيات octal» read in the order they were written
// where the box is narrow it goes down to a line of its own, and never between its two slashes (.cm-m)
const rxComment = t => t.split('\n').map(l => { const [, a, b, c] = l.match(/^([ \t]*(?:\/\/+|\/\*+|\*(?!\/))?[ \t]*)(.*?)([ \t]*(?:\*\/)?)$/); return (a.trim() ? '<wbr><span class="cm-m">'+esc(a)+'</span>' : esc(a))+(b ? mixBdi(b) : '')+esc(c); }).join('\n');
/* the code, coloured: comments, strings, tags, words of the language and numbers. Arabic inside it stays in its own direction, as in ~~~html */
function jsxHi(code, css){
  const re = css ? /(\/\*[\s\S]*?\*\/)/g : /(\/\*[\s\S]*?\*\/|(?<![:\w])\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\x60(?:[^\x60\\]|\\.)*\x60)|((?<![\w)\]])<\/?[A-Za-z][\w.]*|(?<=[\w"'}\s/])\/?>(?=\s*(?:[<{\n]|$)))|\b(import|from|export|default|function|return|const|let|var|if|else|for|while|do|switch|case|break|continue|new|await|async|try|catch|finally|throw|class|extends|typeof|instanceof|in|of|null|undefined|true|false|type|interface|as)\b(?!\s*[:=]\s*[^=>])|\b(\d[\d_.]*)\b/g;
  let out = '', at = 0;
  for (const m of code.matchAll(re)){
    const cls = m[1] ? 'cm' : m[2] ? 'rxs' : m[3] ? 'rxt' : m[4] ? 'rxk' : 'rxn';
    out += arBdi(code.slice(at, m.index))+'<span class="'+cls+'">'+(cls === 'cm' ? rxComment : arBdi)(m[0])+'</span>'; at = m.index + m[0].length;
  }
  return out+arBdi(code.slice(at));
}
const rxHelp = (f, html) => f.helper ? '<details class="fold rx-help"><summary>ملف مساعد: <bdi dir="ltr">'+esc(f.name)+'</bdi> (مش محتاج تقراه عشان تفهم المثال)</summary><div class="fold-b">'+html+'</div></details>' : html;
const rxCode = files => files.map(f => rxHelp(f, termHTML('', shell, true, f.name).replace('class="term"', 'class="term os tcode rx-code"').replace(/<pre>[\s\S]*<\/pre>/, () => '<pre class="wrap">'+(/\.(html|svg|json)$/.test(f.name) ? arBdi(f.code) : jsxHi(f.code, /\.css$/.test(f.name)))+'</pre>'))).join('');
/* ~~~react (the code, then the result) and ~~~reactview (the result only) */
function reactHTML(code, title, only){
  const o = Object.assign(rxTitle(title), {code}), name = o.name || 'النتيجة', bare = name.split('[[').join('').split(']]').join('');
  return (only ? '' : rxCode(rxSplit(code, o.file)))+
    '<div class="live rx-box"><div class="live-bar"><span>'+fmt(name)+'</span><span class="live-w">'+rxWidths(RX_W)+RX_AGAIN+'<button type="button" class="live-edit" data-le="1">عدّل وجرّب</button></span></div>'+
    '<div class="live-ed" hidden><textarea dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="كود React، عدّله وشوف النتيجة تحته" rows="'+Math.min(18, rxMine(code).split('\n').length + 1)+'">'+esc(rxMine(code))+'</textarea>'+
    '<p>غيّر أي حاجة، والنتيجة تحت بتشتغل من الأول لما توقف كتابة. التعديل هنا للتجربة بس ومبيتحفظش. <button type="button" data-lr="1">رجّع الكود الأصلي</button></p></div>'+
    '<div class="live-f">'+rxIframe(o, bare, o.h, o.hm)+'</div>'+RX_CON+'</div>';
}
/* the result in a frame of showHTML's shape («الشكل المطلوب», «الشكل النهائي») */
const reactShow = (o, name, h, hm) => '<div class="live show rx-box"><div class="live-bar"><span>'+esc(name)+'</span><span class="live-w">'+rxWidths(RX_W)+RX_AGAIN+'</span></div><div class="live-f">'+rxIframe(o, name, h, hm)+'</div>'+RX_CON+'</div>';
/* a drill solved in the page. Two frames run what is typed: the one the reader sees and uses, and an invisible one that mounts it again for every condition */
function reactWork(w, key){
  const full = w.start || '', start = rxMine(full), saved = store.get('work:'+key), code = saved !== null && saved !== undefined ? saved : start, h = w.h || 220, o = {code: rxFull(code, full), src: code, file: w.file || 'App.jsx', strict: !!w.strict, checks: w.checks.map(c => ({run: c.run}))};
  return '<div class="work" data-react="1" data-wk="'+esc(key)+'">'+
    '<div class="work-h"><b>حلّها هنا</b> <span>اكتب في المربع: لما توقف كتابة، الكومبوننت بيشتغل من الأول والشروط اللي تحته بتتفحص. شغلك بيتحفظ على جهازك.</span></div>'+
    '<textarea class="work-code" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="كود التمرين: اكتب حلّك هنا" rows="'+Math.max(6, Math.min(20, code.split('\n').length + 2))+'">'+esc(code)+'</textarea>'+
    '<textarea class="work-orig" hidden>'+esc(start)+'</textarea>'+
    '<div class="live rx-box"><div class="live-bar"><span>النتيجة دلوقتي</span><span class="live-w">'+rxWidths([RX_W[0], RX_W[2]])+RX_AGAIN+'</span></div><div class="live-f">'+rxIframe(o, 'النتيجة دلوقتي', h, h)+'</div>'+RX_CON+'</div>'+
    rxIframe(o, '', 0, 0, ' rx-probe').replace('<iframe ', '<iframe aria-hidden="true" tabindex="-1" ')+
    '<ul class="work-checks">'+w.checks.map(c => '<li class="wait">'+fmt(c.say)+'</li>').join('')+'</ul>'+
    '<p class="work-res" role="status">بيفحص…</p>'+
    '<button type="button" class="work-reset" data-wreset="1">ابدأ التمرين من الأول</button></div>';
}
/* «ابدأ إزاي» for a React project (field dir): a new Vite project, or the one an earlier project left (cont), taken to the point where the solution's files
   give the same page as the preview. The files come from the solution: the titles of its fences (src/Card.jsx, public/logo.svg) and the «//// Card.jsx» lines,
   which are inside src. What the template already has is changed, not made */
function reactStart(p){
  const ready = String(p.ready || ''), sol = ready+'\n'+String(p.sol || ''), d = p.dir, files = new Map();
  const put = (f, box, code) => files.set(/^(src|public|server|\.github)\//.test(f) || /^(index\.html|package\.json|tsconfig[\w.]*\.json|[\w.-]+\.config\.\w+)$/.test(f) && (!box || f === 'index.html') ? f : 'src/'+f, code);
  for (const m of sol.matchAll(/^~~~(?!react)\w+[ \d]*?(\.?[\w-][\w.-]*(?:\/[\w.-]+)*\.(?:[jt]sx?|css|html|svg|json|ya?ml))[ \t]*\n([\s\S]*?)^~~~[ \t]*$/gm)) put(m[1], false, m[2]);
  for (const m of sol.matchAll(RX_FENCE)) if (m[1] === 'react') rxSplit(m[3], rxTitle(m[2]).file).forEach(f => put(f.name, true, f.code));
  const all = [...files.keys()], ts = all.some(f => /^src\/.*\.tsx?$/.test(f)), x = ts ? 'tsx' : 'jsx', app = 'src/App.'+x, main = 'src/main.'+x, list = l => l.map(f => '[['+f+']]').join(' و ');
  const has = new RegExp('^(src/(App\\.[jt]sx|App\\.css|main\\.[jt]sx|index\\.css)|index\\.html|package\\.json|tsconfig[\\w.]*\\.json|(vite|eslint)\\.config\\.\\w+|public/favicon\\.svg)$');
  const make = all.filter(f => !has.test(f)), subs = [...new Set(make.filter(f => f.includes('/')).map(f => f.slice(0, f.lastIndexOf('/'))))].filter(f => f !== 'src' && f !== 'public');
  // main as the template has it only draws App; one that imports something else is written by the reader, and with no App in it App isn't used at all
  const mc = files.get(main) || '', ownMain = [...mc.matchAll(/(?:from|import)\s+['"]([^'"]+)['"]/g)].some(m => !/^(react|react-dom\/client|\.\/index\.css|\.\/App(\.\w+)?)$/.test(m[1])), noApp = mc && !/['"]\.\/App(\.\w+)?['"]/.test(mc);
  // a solution that shows only the changed lines of App, «~~~tsx src/App.tsx (اللي اتغير)», still changes it
  const partApp = new RegExp('^~~~\\w+ '+app.replace('.', '\\.')+' \\(', 'm').test(sol);
  const change = all.filter(f => /^(index\.html|package\.json|tsconfig|vite|eslint|public\/favicon)/.test(f)), libs = ['react-router', '@tanstack/react-query'].filter(l => sol.includes("'"+l+"'") || sol.includes('"'+l+'"'));
  const step = ['١', '٢', '٣', '٤', '٥', '٦', '٧'], out = [], add = (t, b) => out.push('**'+step[out.length]+'. '+t+'** '+b);
  const lib = (libs.length ? '\n\nوالمشروع ده بيستخدم '+(libs.length > 1 ? 'باكدجين زيادة' : 'باكدج زيادة')+':\n\n~~~powershell\nnpm install '+libs.join(' ')+'\n~~~' : '')+
    (all.some(f => /\.(test|spec)\.[jt]sx?$/.test(f)) ? '\n\nوالمشروع ده عليه اختبارات، فمحتاج أدواتها'+(p.cont ? ' (لو نزّلتها في مشروع قبله على نفس الفولدر، عدّي السطر ده)' : '')+':\n\n~~~powershell\nnpm install -D vitest jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom\n~~~' : '');
  if (p.cont) add('ادخل فولدر المشروع اللي عملته قبل كده.', 'المشروع ده بيكمّل على نفس الفولدر، فمتعملش مشروع جديد. افتح الترمنال في المكان اللي فيه فولدر [['+d+']] واكتب:\n\n~~~powershell\ncd '+d+'\nls\n~~~\n\n[[ls]] بيوريك ملفاتك من المرة اللي فاتت، ولازم تلاقي بينهم [[package.json]].'+lib);
  else add('اعمل مشروع React جديد.', 'محتاج Node.js متسطّب ([[node -v]] يطبع رقم). افتح الترمنال في المكان اللي بتحط فيه شغلك (مش جوه مشروع تاني)، واكتب، والأوامر دي واحدة في PowerShell و bash:\n\n~~~powershell\nnpm create vite@latest '+d+' -- --template react'+(ts ? '-ts' : '')+' --eslint --no-interactive\ncd '+d+'\nnpm install\n~~~\n\n[[npm create vite]] بينسخ قالب المشروع في فولدر جديد، و [[cd]] بيدخّلك جواه (وكل الأوامر الجاية من هناك)، و [[npm install]] بينزّل React والأدوات. لو npm سألك أول مرة [[Ok to proceed?]] اكتب [[y]]. و [[--no-interactive]] معناها «اعمله من غير أسئلة». لو شغّلته من غيرها وسألك: اختار ESLint، و No لـ Vite DevTools، و No لـ «سطّب وشغّل دلوقتي».\n\n> طبع [[Operation cancelled]]؟ يبقى فيه فولدر اسمه [['+d+']] وجواه ملفات، والأمر ملمسهاش. لو ده مشروعك من قبل كده ادخله بـ [[cd '+d+']]، أو اكتب اسم تاني.'+lib);
  add('افتح الفولدر في VS Code.', 'وانت جوه فولدر [['+d+']] (اسمه ظاهر في آخر سطر الترمنال):\n\n~~~powershell\ncode .\n~~~');
  if (!p.cont) add('نضّف القالب.', 'القالب جاي بصفحة ترحيب ليها ألوان واتجاه بتوعها، وهيلخبطوا شكل صفحتك. من VS Code:\n\n'+
    (files.has('index.html') ? '- [[index.html]]: المشروع ده ليه صفحة بتاعته. امسح اللي في الملف واكتبها، وتبدأ بـ [[<html lang="ar" dir="rtl">]].' : '- [[index.html]]: خلّي السطر التاني [[<html lang="ar" dir="rtl">]]، واكتب اسم المشروع بين [[<title>]] و [[</title>]].')+'\n'+
    (noApp ? '- [[src/index.css]]: امسح كل اللي جواه.\n- [['+app+']] و [[src/App.css]]: امسح الملفين، البداية هنا [['+main+']].'
      : '- [[src/index.css]] و [[src/App.css]]: امسح كل اللي جواهم، وسيب الملفين نفسهم ([['+main+']] بيستورد [[index.css]]).\n- [['+app+']]: امسح كل اللي جواه، ده اللي هتكتب فيه.'));
  add('اكتب الملفات.', (make.length ? (make.length > 1 ? 'اعمل الملفات الناقصة' : 'اعمل الملف الناقص')+' من الترمنال، وانت في فولدر [['+d+']] نفسه مش جوه [[src]]:\n\n~~~powershell\n'+(subs.length ? 'mkdir '+subs.join(', ')+'\n' : '')+'ni '+make.join(', ')+'\n~~~\n\n~~~bash\n'+(subs.length ? 'mkdir -p '+subs.join(' ')+'\n' : '')+'touch '+make.join(' ')+'\n~~~\n\n'+
    (p.cont ? 'اللي موجود عندك من قبل بيفضل زي ما هو: [[ni]] و [[mkdir]] بيقولوا بالأحمر [[already exists]] ويكمّلوا الباقي.\n\n' : '') : '')+
    (ready ? 'الملفات الجاهزة فوق («'+(p.readyT || 'ملفات جاهزة: انسخها وابدأ')+'»): انسخ كل واحد في الملف اللي بنفس الاسم المكتوب فوقه، واحفظه.\n\n' : '')+
    (noApp ? 'ابدأ بـ [['+main+']]: امسح اللي فيه واكتب بتاعك.' : p.cont && !files.has(app) && !partApp ? '[['+app+']] مش بيتغيّر المرة دي. افتح ملفاتك اللي المطلوب بيتكلم عنها، وغيّر فيها.' : 'ابدأ بـ [['+app+']]'+(p.cont ? '، وغيّر فيه وفي باقي ملفاتك اللي المطلوب بيقوله.' : ownMain ? '، وبعده [['+main+']]: المشروع ده بيغيّره.' : '، و [['+main+']] سيبه زي ما هو: هو اللي بيرسم App.'))+
    (change.filter(f => p.cont || f !== 'index.html').length ? ' وهتغيّر كمان '+list(change.filter(f => p.cont || f !== 'index.html'))+'.' : ''));
  add('شغّله وشوفه في Chrome.', 'من الترمنال اللي جوه VS Code (من القايمة Terminal اختار New Terminal، وبيفتح في فولدر المشروع لوحده):\n\n~~~powershell\nnpm run dev\n~~~\n\nافتح الرابط اللي بيطبعه بالظبط (غالبًا [[http://localhost:5173/]]). السيرفر بيفضل شغال لحد ما تدوس [[Ctrl+C]]، وكل ما تحفظ ملف الصفحة بتتحدّث لوحدها من غير Refresh.');
  add('افحصه زي المحترف.', 'في Chrome دوس [[F12]]: تاب Console بيوريك تحذيرات React (زي الـ key الناقص) والأخطاء برقم السطر، و [[Ctrl+Shift+M]] بيوريك الصفحة على عرض موبايل. وفي ترمنال تاني [[npm run lint]] بيفحص قواعد React في كودك. قارن اللي شايفه ببند «تعرف إنك خلصت» اللي تحت.');
  add('قارن بالحل.', 'بعد ما تخلّص نسختك، افتح زرار الحل تحت المشروع: هتلاقي الكود كامل والنتيجة شغالة، وزرار «عدّل وجرّب» بيخليك تغيّر في الحل وتشوف الفرق.');
  return '<details class="psol pstart"><summary>ابدأ إزاي: مشروع Vite، و VS Code، والمتصفح ('+step[out.length - 1]+' خطوات)</summary><div class="psol-b">'+mdHTML(out.join('\n\n'))+'</div></details>';
}
