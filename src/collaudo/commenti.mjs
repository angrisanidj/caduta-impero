/* Cerca i commenti di riga che contengono codice: un «//» scritto a metà di una riga spegne tutto ciò che segue sulla stessa riga,
   e `node --check` non lo vede. È successo otto volte (tabelle di js/dati.js, js/confronto.js, js/citta.js, js/mura.js, i carri di js/vita.js,
   una scritta di js/infografiche.js). Uso: `node src/collaudo/commenti.mjs` dalla cartella del progetto, dopo ogni file toccato.
   Elenca i candidati (file, riga, testo del commento): vanno letti uno per uno. Il 4 dicembre 2026 ne dà 7, tutti falsi: non devono aumentare. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','..','js');
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')&&!/three|roma-topo|mappa-dati|ritratti/.test(f));
let tot=0;
for(const f of files){ const righe=fs.readFileSync(path.join(dir,f),'utf8').split(/\r?\n/); let inBlocco=false;
  righe.forEach((r,n)=>{ let i=0, s=null, c=-1;
    while(i<r.length){ const ch=r[i], d=r[i+1];
      if(inBlocco){ if(ch==='*'&&d==='/'){ inBlocco=false; i+=2; continue; } i++; continue; }
      if(s){ if(ch==='\\'){ i+=2; continue; } if(ch===s) s=null; i++; continue; }
      if(ch==='"'||ch==="'"||ch==='`'){ s=ch; i++; continue; }
      if(ch==='/'&&d==='*'){ inBlocco=true; i+=2; continue; }
      if(ch==='/'&&d==='/'){ c=i; break; }
      i++; }
    if(c<0) return; const t=r.slice(c+2);
    const codice=/[;}]\s*(var |if\(|for\(|return |[A-Za-z_$][\w$.]*(\[[^\]]*\])?\s*(=[^=]|\())/.test(t) || /\)\s*;\s*$/.test(t) || /;\s*\}\s*\)?\s*;?\s*$/.test(t);
    if(codice){ tot++; console.log(f+':'+(n+1)+'  //'+t.slice(0,170)); } }); }
console.log('candidati',tot);
