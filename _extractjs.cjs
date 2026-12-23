const fs=require('fs');
const s=fs.readFileSync('app.js','utf8');
const vi=/[\u00C0-\u1EF9]/;
const seen=new Set();
const out=[];
// all single/double/backtick string literals containing Vietnamese
const re=/(['"`])((?:\\.|(?!\1)[^\\])*?)\1/g;
let m;
while(m=re.exec(s)){
  const t=m[2];
  if(vi.test(t)&&t.length<220&&!seen.has(t)){seen.add(t);out.push(t)}
}
fs.writeFileSync('_vi-js.json',JSON.stringify(out,null,1));
console.log(out.length);
console.log(JSON.stringify(out,null,1));
