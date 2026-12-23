const fs=require('fs');
const h=fs.readFileSync('index.html','utf8');
const i=h.indexOf('View-practice');
const lines=h.split('\n');
for (const n of [52,53,54,55,56,57,58,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105]) console.log(n+': '+lines[n-1].slice(0,700));
