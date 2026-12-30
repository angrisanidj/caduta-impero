/* La gente di «Come si abitava a Roma»: gli errori trovati dall'utente il 30 dicembre 2026 («Tutti questi errori segnateli, non possono ripetersi»), provati uno per uno senza browser.
   Legge la tabella GENTE di js/infografiche.js, la passa per le stesse funzioni della pagina (alPasso, tappe, rampe) e controlla:
   1 chi corre senza motivo e chi va al rallentatore: in piano 1,0-1,6 metri al secondo; chi scappa (corre) 2,0-3,2; sulle scale 0,5-1,5;
   2 chi resta immobile: nessuna sosta con una posa sola oltre 1,7 secondi;
   3 chi si tocca: due persone sullo stesso piano a meno di 65 cm (55 sulle scale e per chi scappa);
   4 chi compare prima che la facciata o il tetto siano aperti (tabella APERTURE);
   5 chi passa dietro disegnato davanti: l'ordine viene dalla profondità, a ogni istante (si controlla che il codice sia quello).
   node src/collaudo/passo-gente.mjs [file]    TUTTE=1 stampa ogni percorso; SCRIVI=<file json> scrive le posizioni ogni 250 millesimi. Esce con 1 se qualcosa non va. Muri, tetti e pilastri si provano con percorsi-case.mjs. */
import fs from 'node:fs'; import { leggiGente, dove as posto, DURA } from './gente-case.mjs';
const F=process.argv[2]||'js/infografiche.js', X=leggiGente(F), T=X.T, HP=X.HP;
/* prima di quando nessuno può vedersi: q2 dentro la casa (la facciata finisce di alzarsi a 2,5 s), q6 tutti (tetti tolti a 5,05 s), q9 al piano di sopra (tetto via a 2,8 s) e al pianterreno (piano tolto a 11,9 s); t1, t2 e t3 la casa di Termini: ognuno solo nel suo momento */
const APERTURE={q2:r=>r.y||r.p&&r.p.some(p=>p.scala)?2000:0,q6:r=>r.s&&r.s.every(q=>q[3]>15.5)?0:5000,q9:r=>r.y?2600:r.dal?11500:0,t1:()=>4900,t2:()=>11100,t3:()=>15500};
let mal=0; const dice=(k,i,t)=>{ mal++; console.log('  NO',k,'figura',i,t); }, scritto={};
for(const k in X.GENTE){ const P=X.alPasso(X.GENTE[k]), D=DURA[k], dove=[];
  P.forEach((r,i)=>{ const da=Math.max(r.s[0][0],r.dal??-1e9,0), a=Math.min(r.s[r.s.length-1][1],r.al??1e9,D), v=[];
    for(const q of r.s){ if(q[1]<=da||q[0]>=a) continue; const cam=!q[5]?.length; if(!cam){ const u=new Set(q[5]); if(u.size===1&&q[1]-q[0]>1700) dice(k,i,'immobile per '+((q[1]-q[0])/1000).toFixed(1)+' s'); continue; }
      const w=Math.hypot(q[4]-q[2],q[5]-q[3])/((q[1]-q[0])/1000), sc=Math.abs((q[8]||0)-(q[7]||0))>.25, [mi,ma]=sc?[.5,1.5]:r.corre?[2,3.2]:[1,1.6]; v.push((sc?'s':'')+w.toFixed(2)); if((q[1]-q[0]>60)&&(w<mi||w>ma)) dice(k,i,(w<mi?'troppo lento ':'troppo svelto ')+w.toFixed(2)+' m/s'); }
    const ap=APERTURE[k]?.(X.GENTE[k][i])||0; if(da<ap&&a>0) dice(k,i,'si vede da '+(da/1000).toFixed(1)+' s, ma si apre a '+ap/1000); if(a<=0||da>=D) dice(k,i,'non si vede mai');
    if(process.env.TUTTE) console.log('  '+k,'figura',i,'tipo',r.t,v.join(' '),'dal',(da/1000).toFixed(1),'al',(a/1000).toFixed(1),'s'); });
  const vicini={}; let min=99,max=0; for(let t=0;t<D;t+=50){ const Q=P.map(r=>posto(r,t));
    const n=Q.filter(Boolean).length; min=Math.min(min,n); max=Math.max(max,n); if(t%250===0) dove.push([t,Q.map((q,i)=>q&&[i,...q.map(x=>+x.toFixed(2)),P[i].t])]);
    for(let i=0;i<Q.length;i++) for(let j=i+1;j<Q.length;j++) if(Q[i]&&Q[j]&&Math.abs(Q[i][2]-Q[j][2])<.9){ const d=Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1]), lim=P[i].corre||P[j].corre||Q[i][2]%HP>.05&&Q[i][0]>6.3?.55:.65; if(d<lim&&(!vicini[i+'-'+j]||d<vicini[i+'-'+j][0])) vicini[i+'-'+j]=[d,t]; } }
  for(const c in vicini) dice(k,c,'si toccano: '+vicini[c][0].toFixed(2)+' m a '+(vicini[c][1]/1000).toFixed(1)+' s'); scritto[k]=dove; console.log(k.padEnd(3),P.length,'persone,',min+'-'+max,'insieme'); }
if(!/F\[i\]\.str-F\[j\]\.str\|\|F\[i\]\.giu-F\[j\]\.giu/.test(X.S)) dice('Folla','','non ordina le persone per profondità');
if(process.env.SCRIVI) fs.writeFileSync(process.env.SCRIVI,JSON.stringify(scritto)); console.log(mal?mal+' COSE DA CORREGGERE':'GENTE A POSTO'); process.exit(mal?1:0);
