/* La gente di «Come si abitava a Roma» cammina, non corre (30 dicembre 2026, segnalato dall'utente: «si vedono le figure per strada correre»).
   Legge i percorsi scritti in js/infografiche.js, li passa per la stessa funzione alPasso della pagina e dice i metri al secondo di ogni tratto, quanti camminano insieme e chi si urta (meno di 45 cm).
   node src/collaudo/passo-gente.mjs [file]    TUTTE=1 stampa ogni percorso. Senza browser. Esce con 1 se qualcuno supera MAX (1,6 m/s). */
import fs from 'node:fs'; const F=process.argv[2]||'js/infografiche.js', S=fs.readFileSync(F,'utf8'), L=S.split(/\r?\n/), a=L.findIndex(r=>/function Folla\(par,pj,rotte\)/.test(r)), MAX=+(process.env.MAX||1.6);
const i0=S.indexOf('function alPasso(rotte)'), i1=S.indexOf('function Folla(par,pj,rotte)'), alPasso=i0>0?eval('('+S.slice(i0,i1)+')'):r=>r; let mal=0, tot=0;
const gruppi=[]; let g=null;
for(let i=a+20;i<Math.min(L.length,a+175);i++){ if(/ROTTE=\[/.test(L[i])) gruppi.push(g={riga:i+1,r:[]}); const pezzi=L[i].split(/(?=Folla\()/); for(const pz of pezzi){ if(/^Folla\([^,]*,[^,]*,\[/.test(pz)) gruppi.push(g={riga:i+1,r:[]}); if(!g) continue;
  const re=/\{(?:y:([^,]*),)?t:(\d)([^{}]*?)s:(\[\[[\s\S]*?\]\])\}/g; let m; while((m=re.exec(pz))) g.r.push({y:m[1]||0,t:+m[2],qui:/qui:([.\d]+)/.test(m[3])?+RegExp.$1:null,s:eval(m[4])}); } }
const dove=(r,t)=>{ const s=r.s; if(t<s[0][0]||t>=s[s.length-1][1]) return null; const q=s.find(q=>t<q[1]); if(q.length<7) return [q[2],q[3]]; const f=(t-q[0])/(q[1]-q[0]); return [q[2]+(q[4]-q[2])*f,q[3]+(q[5]-q[3])*f]; };
for(const g of gruppi){ if(!g.r.length) continue; const D=Math.max(...g.r.map(r=>r.s[r.s.length-1][1])), P=alPasso(g.r), urti=new Set(); let min=99, max=0;
  P.forEach((r,k)=>{ tot++; const v=r.s.map(q=>q.length>6?Math.hypot(q[4]-q[2],q[5]-q[3])/((q[1]-q[0])/1000):0), x=Math.max(...v); if(x>MAX) mal++; if(x>MAX||process.env.TUTTE) console.log(String(g.riga).padStart(6),'figura',k,'tipo',r.t,v.map(q=>q.toFixed(2)).join(' '),'m/s, dal',(r.s[0][0]/1000).toFixed(1),'al',(r.s[r.s.length-1][1]/1000).toFixed(1),'s'); });
  for(let t=0;t<D;t+=100){ const Q=P.map(r=>r.y?null:dove(r,t)); const n=Q.filter(Boolean).length; min=Math.min(min,n); max=Math.max(max,n); for(let i=0;i<Q.length;i++) for(let j=i+1;j<Q.length;j++) if(Q[i]&&Q[j]&&Math.hypot(Q[i][0]-Q[j][0],Q[i][1]-Q[j][1])<.45) urti.add(i+'-'+j+' a '+(t/1000).toFixed(0)+' s'); }
  console.log('riga',g.riga,g.r.length,'persone,',min+'-'+max,'insieme in',D/1000,'s',urti.size?'URTI '+[...urti].join(', '):''); }
console.log(tot,'percorsi,',mal,'oltre',MAX,'m/s'); process.exit(mal?1:0);
