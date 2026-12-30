// scale-punti.mjs <uscita.json>: ogni 100 ms, dove sta chi e' sulle scale dell'insula (quadri 2, 3, 5): [x,z,y,t,altezza,quale]
import fs from 'node:fs'; import { leggiGente, dove, DURA } from '../../ottim/case31/sito/src/collaudo/gente-case.mjs';
const Z=leggiGente('C:/Progetti/caduta-impero/src/prove/ottim/case31/sito/js/infografiche.js'), o={}, A=[1.72,1.6,1.7,1.12];
for(const k of ['q2','q3','q5']){ o[k]=[]; Z.alPasso(Z.GENTE[k]).forEach((r,i)=>{ if(!r.p||!r.p.some(p=>p.scala)) return; for(let t=Math.max(0,r.dal||0);t<(DURA[k]||15000);t+=100){ const q=dove(r,t); if(q&&q[0]>5.2) o[k].push([+q[0].toFixed(3),+q[1].toFixed(3),+((q[2]||0)+(r.y||0)).toFixed(3),t,A[r.t],i,r.o?1:0]); } }); console.log(k,DURA[k],o[k].length); }
fs.writeFileSync(process.argv[2],JSON.stringify(o));
