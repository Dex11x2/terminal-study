/* the look check: paste into the page (or page.addScriptTag), then xProb() lists what is wrong on the open view:
   low contrast (WCAG 4.5 / 3), sideways overflow, cover text outside its window, near-black surfaces */
/* pasted into the page: returns problems for the current view */
window.xProb = () => {
  const out = [], W = innerWidth, de = document.documentElement;
  if (de.scrollWidth > de.clientWidth + 1) out.push('page-overflow ' + de.scrollWidth + '>' + de.clientWidth);
  const rgb = s => { const c = document.createElement('canvas'); c.width = c.height = 1; const x = c.getContext('2d', {willReadFrequently: true}); x.fillStyle = s; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
  const memo = {}, R = s => memo[s] || (memo[s] = rgb(s));
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const bgOf = e => { const st = []; for (let n = e; n; n = n.parentElement){ const s = getComputedStyle(n); if (s.backgroundImage !== 'none' && !/gradient/.test(s.backgroundImage)) return null; if (s.backgroundImage !== 'none') return null; const c = R(s.backgroundColor); if (c[3] > 0){ st.push(c); if (c[3] === 255) break; } } let b = [255, 255, 255]; if (!st.length) return b; for (const c of st.reverse()) b = b.map((v, i) => v + (c[i] - v) * c[3] / 255); return b; };
  const seen = new Set(), vis = e => e.checkVisibility ? e.checkVisibility({checkOpacity: true, checkVisibilityCSS: true}) : !!e.offsetParent;
  let low = 0;
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = tw.nextNode());){
    if (!n.data.trim()) continue; const e = n.parentElement; if (!e || seen.has(e) || /^(SCRIPT|STYLE|TEMPLATE|OPTION)$/.test(e.tagName)) continue; seen.add(e);
    if (!vis(e) || e.closest('[aria-hidden=true],[disabled],svg,iframe')) continue;
    const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
    const s = getComputedStyle(e), b = bgOf(e); if (!b) continue;
    let f = R(s.color); f = f.slice(0, 3).map((v, i) => b[i] + (v - b[i]) * f[3] / 255);
    const a = lum(f), c = lum(b), k = (Math.max(a, c) + .05) / (Math.min(a, c) + .05), big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700);
    if (k < (big ? 3 : 4.5) - .05 && low++ < 4) out.push('contrast ' + k.toFixed(2) + ' <' + e.tagName.toLowerCase() + '.' + String(e.className).slice(0, 40) + '> ' + n.data.trim().slice(0, 30));
  }
  // covers: text must fit its window
  for (const w of document.querySelectorAll('.x-win')) if (vis(w)) { const q = w.getBoundingClientRect(); for (const t of w.querySelectorAll('*')){ const r = t.getBoundingClientRect(); if (!t.children.length && r.width && (r.right > q.right + 1 || r.left < q.left - 1 || r.bottom > q.bottom + 1)) { out.push('cover-overflow ' + (w.closest('[data-k],[data-xk],a')?.outerHTML.slice(0, 60) || '') + ' ' + t.textContent.slice(0, 40)); break; } } }
  // near-black big surfaces
  for (const e of document.querySelectorAll('body,body *')){ const r = e.getBoundingClientRect(); if (r.width * r.height < 40000 || !vis(e) || e.closest('iframe,img')) continue; const c = R(getComputedStyle(e).backgroundColor); if (c[3] > 200 && Math.max(c[0], c[1], c[2]) < 28) { out.push('near-black ' + e.tagName + '.' + String(e.className).slice(0, 40)); break; } }
  // text wider than its box, not scrollable
  let clip = 0; for (const e of document.querySelectorAll('.x *, .x-lp *')){ if (e.scrollWidth > e.clientWidth + 2 && e.clientWidth > 30 && getComputedStyle(e).overflowX === 'visible' && getComputedStyle(e).display !== 'inline' && vis(e) && !e.closest('svg,pre,.x-win,.tbl')){ const r = e.getBoundingClientRect(); if (r.left < -1 || r.right > W + 1) if (clip++ < 3) out.push('clip ' + e.tagName + '.' + String(e.className).slice(0, 40) + ' ' + e.textContent.trim().slice(0, 30)); } }
  if (/undefined|NaN|\[object/.test(document.querySelector('.x-cmain,.x-lp,#x-home')?.innerText.slice(0, 4000) || '') && !/undefined|NaN/.test(location.hash)) out.push('bad-word');
  return out;
};
