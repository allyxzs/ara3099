import {readFileSync} from 'fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const assert=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1)}};
assert(html.includes('99/99'),'counter');assert(html.includes('width=device-width'),'viewport');assert(!/Lia/.test(html),'no Lia');
const m=html.match(/const D=(\{.*?\});const NS/s);const D=JSON.parse(m[1]);
assert(D.entries.length===99,'99 entries');assert(new Set(D.entries.map(e=>e.num)).size===99,'unique');
for(const e of D.entries){assert(e.num>=3000&&e.num<=3098,'range');for(const l of ['en','pt','es'])assert(e.name[l]&&e.group[l],'i18n')}
console.log('OK ara3099: 99/99 catalog');
