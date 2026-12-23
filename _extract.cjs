const fs=require('fs');
const h=fs.readFileSync('index.html','utf8');
const vi=/[\u00C0-\u1EF9]/;
const strip=h.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'');
const seen=new Set();
const out=[];
const re=/>([^<>]+)</g;
let m;
while(m=re.exec(strip)){
  const t=m[1].replace(/\s+/g,' ').trim();
  if(t&&vi.test(t)&&!seen.has(t)){seen.add(t);out.push(t)}
}
const attr=/\s(placeholder|aria-label|title|data-toast|alt)="([^"]*)"/g;
const attrs=[];
while(m=attr.exec(strip)){
  const k=m[1]+': '+m[2];
  if(vi.test(m[2])&&!seen.has(k)){seen.add(k);attrs.push(k)}
}
fs.writeFileSync('_vi-html.json',JSON.stringify({text:out,attrs},null,1));
console.log(out.length,attrs.length);
console.log(JSON.stringify(out,null,1));
console.log(JSON.stringify(attrs,null,1));
