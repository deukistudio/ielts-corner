const fs=require('fs');
const h=fs.readFileSync('index.html','utf8');
const lines=h.split('\n');
for (const n of [58,60,76]) console.log(n+': '+lines[n-1]);
