// node tools/lang/evidence.js [en-a2] < lines «id | regex»: writes each item's evidence into syllabus/<course>-map.js, en-a1
// when no course is named (id may be any part only one item has)
const fs=require('fs'),p='syllabus/'+(process.argv[2]||'en-a1')+'-map.js';let s=fs.readFileSync(p,'utf8');const ls=s.split('\n');
for(const l of fs.readFileSync(0,'utf8').split('\n').filter(x=>x.trim())){const i=l.indexOf(' | '),id=l.slice(0,i).trim(),ev=l.slice(i+3).trim();
 const h=ls.map((x,k)=>[x.split(' | ')[0],k]).filter(([x])=>/^[a-z]+:/.test(x)&&(x===id||(!/^[a-z]+:/.test(id)&&x.includes(id))));if(h.length!==1){console.log('?',id,h.length,h.slice(0,5).map(x=>x[0]).join(' '));continue}
 const a=ls[h[0][1]].split(' | ');ls[h[0][1]]=a[0]+' | '+a[1]+' | '+ev}
fs.writeFileSync(p,ls.join('\n'));
