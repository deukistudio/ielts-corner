const fs=require('fs');
const h=fs.readFileSync('index.html','utf8');
const vi=/[\u00C0-\u1EF9]/;
const strip=h.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'');
const out=[]; const re=/>([^<>]+)</g; let m; const seen=new Set();
while(m=re.exec(strip)){const t=m[1].replace(/\s+/g,' ').trim(); if(t&&!seen.has(t)){seen.add(t);const v=vi.test(t); out.push((v?'[VI] ':'[EN] ')+t);}}
console.log(out.length); console.log(out.join('\n'));
