/* Le figure in moto dei quadri dell'arena del Colosseo, controllate coi numeri (stesse tabelle della pagina): navi che non si toccano e stanno nell'arena, operai e folla dell'ingresso che non si attraversano,
   belve e uomini delle cacce a distanza. Uso: node src/collaudo/passi-colosseo.mjs   (esce con 1 se qualcosa non torna) */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','..'), js=fs.readFileSync(path.join(R,'js','infografiche.js'),'utf8').replace(/\r/g,'');
const pezzo=re=>{ const m=js.match(re); if(!m) throw new Error('non trovato '+re); return m[0]; };
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,f)=>a+(b-a)*f, ctx={clamp,lerp,Math}; vm.createContext(ctx);
vm.runInContext([/^var COL_NAVI=.*$/m,/^var COL_SOLDATI=.*$/m,/^function colNaveX.*$/m,/^var COL_PORTA=[\s\S]*?\];$/m,/^var COL_TIRA=.*$/m,/^var COL_BATTE=.*$/m,/^function colPortaStato.*$/m,/^function colE\(.*$/m,/^function colIngressi.*$/m,/^function colPiazza.*$/m,/^function caso\(.*$/m].map(pezzo).join('\n'),ctx);
let male=0; const dire=(ok,t)=>{ console.log((ok?'ok    ':'NO    ')+t); if(!ok) male++; };
/* navi: 19,4 x 9,5 m coi remi (con lo sperone 23 m); arena 86 x 54 m. Si avvicinano in COL_ARR secondi, poi stanno ferme (11 secondi in tutto; in piu' i colpi di .55 m, gia' dentro HL) */
{ const N=ctx.COL_NAVI, HL=11.5+.55, HW=4.75; let minZ=1e9, fuori=0;
  for(let t=0;t<=11;t+=.02){ const X=N.map(n=>ctx.colNaveX(n,t));
    X.forEach((x,i)=>{ for(const dx of [-HL,HL]) for(const dz of [-HW,HW]){ const e=Math.hypot((x+dx)/43,(N[i].z+dz)/27); fuori=Math.max(fuori,e); } });
    for(let i=0;i<4;i++) for(let j=i+1;j<4;j++){ const gx=Math.abs(X[i]-X[j])-2*HL, gz=Math.abs(N[i].z-N[j].z)-2*HW; minZ=Math.min(minZ,Math.max(gx,gz)); } }
  dire(minZ>1,'navi: distanza minima fra due scafi (remi compresi) '+minZ.toFixed(2)+' m, per tutti gli 11 secondi');
  dire(fuori<1,'navi: il punto piu\' esterno sta a '+fuori.toFixed(3)+' del raggio dell\'arena (1 = il muro del podio)'); }
/* operai: coppie allo stesso piano (quota entro 1 m) */
{ let min=1e9, chi='', su=0; for(let s=0;s<120;s+=.05){ const P=[...ctx.COL_PORTA.map((q,i)=>Object.assign(ctx.colPortaStato(q,s),{n:'porta'+i})),...ctx.COL_TIRA.map((q,i)=>({x:q[0],y:q[1],z:q[2],n:'tira'+i})),...ctx.COL_BATTE.map((q,i)=>({x:q[0],y:q[1],z:q[2],n:'batte'+i}))];
    for(let i=0;i<P.length;i++) for(let j=i+1;j<P.length;j++){ if(Math.abs(P[i].y-P[j].y)>1) continue; const d=Math.hypot(P[i].x-P[j].x,P[i].z-P[j].z); if(d<min){ min=d; chi=P[i].n+' '+P[j].n+' a '+s.toFixed(1)+' s'; } }
    for(const p of P) if(p.y>2){ const r=Math.hypot(p.x,p.z+16*p.z/Math.hypot(p.x,p.z)); const zc=81.3*Math.sqrt(1-(p.x/97.2)**2); su=Math.max(su,Math.abs(p.z-zc)); } }
  dire(min>=1.8,'operai: distanza minima '+min.toFixed(2)+' m ('+chi+')');
  dire(su<1.4,'operai sul ponteggio: scarto massimo dalla mezzeria del tavolato '+su.toFixed(2)+' m (mezzo tavolato 1,45 m)'); }
/* ingresso da vicino: nessuno oltre l'arcata, nessuno addosso a un altro */
{ const P=ctx.colIngressi(); let min=1e9, dentro=1e9;
  for(let s=0;s<14;s+=.05){ const W=P.map(p=>{ const dx=p.a[0]-p.da[0], dz=p.a[1]-p.da[1], len=Math.hypot(dx,dz), u=((s*3.2+p.f*len)%len)/len; return [p.da[0]+dx*u,p.da[1]+dz*u]; });
    for(let i=0;i<W.length;i++){ dentro=Math.min(dentro,Math.hypot(W[i][0]/94,W[i][1]/78)); for(let j=i+1;j<W.length;j++) min=Math.min(min,Math.hypot(W[i][0]-W[j][0],W[i][1]-W[j][1])); } }
  dire(min>=1.5,'ingresso: '+P.length+' persone, distanza minima '+min.toFixed(2)+' m');
  dire(dentro>.97,'ingresso: nessuno va oltre l\'arcata (raggio minimo '+dentro.toFixed(3)+' della facciata)'); }
/* la folla sulla piazza, veduta intera: nessuno dentro l'edificio ne' sulla Meta Sudans */
{ const P=ctx.colPiazza(); let dentro=1e9, meta=1e9; for(const p of P){ const q=ctx.colE(95,p.a), fr=Math.hypot(q[0],q[1]); for(let r=fr;r<360;r+=2){ const e=r/fr, X=q[0]*e-p.lato*Math.sin(p.a), Z=q[1]*e+p.lato*Math.cos(p.a); dentro=Math.min(dentro,Math.hypot(X/94,Z/78)); meta=Math.min(meta,Math.hypot(X+103.6,Z-50.9)); } }
  dire(dentro>.97,'piazza: '+P.length+' persone, nessuna dentro l\'edificio (raggio minimo '+dentro.toFixed(3)+')'); dire(meta>8,'piazza: distanza minima dal centro della Meta Sudans '+meta.toFixed(1)+' m'); }
/* cacce: stesse curve di SCENE.cacce. Il leone occupa un corpo lungo 2,4 m tangente al giro, largo 0,5; l'orso 2,0 per 0,7; la porta ha raggio 0,86; il muro di canne ha raggio 0,6 in (-0,14; -1,9) */
vm.runInContext(pezzo(/^var COL_CACCE=.*$/m),ctx);
for(const [nome,q,qb,lato] of [['PC',0,0,5],['telefono in piedi',ctx.COL_CACCE.qL,ctx.COL_CACCE.qB,3.85]]){ const pi=Math.PI, C=[-2.12+q,-.02], pL=u=>{ const a=2*pi*u; return [C[0]+1.34*Math.cos(a),C[1]+1.42*Math.sin(a)]; }, pO=u=>{ const a=pi/2+2*pi*(u-.5); return [1.85-qb+1.9*Math.cos(a),.05+1.38*Math.sin(a)]; }, pS=u=>{ const v=u<.12?u+1:u; return [(v>=.72?lerp(3,.3,(v-.72)/.4):u<.28?.3:u<.61?lerp(.3,2.85,(u-.28)/.33):2.95)-qb,1.62]; };
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), mezzo=(f,u,L)=>{ const a=f(u), b=f(u+1e-4), n=d(a,b); return Math.abs(b[0]-a[0])/n*L/2+Math.abs(b[1]-a[1])/n*.35; }; let lo=1e9, ls=1e9, porta=1e9, canne=1e9, x0=1e9, x1=-1e9, sag=1e9;
  for(let n=0;n<48;n++){ const u=n/48, v=((n+ctx.COL_CACCE.off)%48)/48, a=pL(u), b=pO(v), s=pS(v), t=2*pi*u, tx=-1.34*Math.sin(t), tz=1.42*Math.cos(t), L=Math.hypot(tx,tz), ea=mezzo(pL,u,2.4), eb=mezzo(pO,v,2); lo=Math.min(lo,d(a,b)); ls=Math.min(ls,d(a,s)); x0=Math.min(x0,a[0]-ea,b[0]-eb); x1=Math.max(x1,a[0]+ea,b[0]+eb); if(Math.abs(a[1]-b[1])<3) sag=Math.min(sag,Math.abs(a[0]-b[0])-ea-eb);
    for(let k=-1.1;k<=1.1;k+=.1){ const p=[a[0]+tx/L*k,a[1]+tz/L*k]; porta=Math.min(porta,d(p,C)-.25-.86); canne=Math.min(canne,d(p,[-.14+q,-1.9])-.25-.6); } }
  dire(porta>.05,'cacce '+nome+': fra il corpo del leone e i battenti della porta restano '+porta.toFixed(2)+' m');
  dire(canne>0,'cacce '+nome+': fra il leone e il muro di canne restano '+canne.toFixed(2)+' m');
  dire(sag>0,'cacce '+nome+': fra le sagome di leone e orso, in larghezza, restano sempre '+sag.toFixed(2)+' m');
  dire(x0>-lato&&x1<lato,'cacce '+nome+': le belve stanno fra '+x0.toFixed(2)+' e '+x1.toFixed(2)+' m (si vede fino a '+lato+')');
  console.log('cacce '+nome+' (48 fotogrammi): centro leone-orso '+lo.toFixed(2)+' m, leone-saltatore '+ls.toFixed(2)+' m'); }
/* i blocchi per terra: la tavola dei restauri non ne mette dove la pagina fa passare o lavorare gli operai */
{ const O=vm.runInNewContext(fs.readFileSync(path.join(R,'src','plastico','colosseo-i.js'),'utf8').replace(/\r/g,'').match(/var OPSTA=(\[.*?\]);/)[1]), dist=(x,z)=>Math.min(...O.map(q=>{ const ax=q[0],az=q[1],dx=q.length>2?q[2]-ax:0,dz=q.length>2?q[3]-az:0,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1))); return Math.hypot(x-ax-dx*t,z-az-dz*t); }));
  const P=[...ctx.COL_PORTA.filter(q=>q.a[1]<1).flatMap(q=>[0,.25,.5,.75,1].map(f=>[q.a[0]+(q.b[0]-q.a[0])*f,q.a[2]+(q.b[2]-q.a[2])*f])),...[...ctx.COL_TIRA,...ctx.COL_BATTE.filter(q=>q[1]<1)].map(q=>[q[0],q[2]])];
  const m=Math.max(...P.map(p=>dist(p[0],p[1]))); dire(m<.5,'operai a terra: tutti su posti senza blocchi (scarto massimo dalla tabella OPSTA '+m.toFixed(2)+' m)'); }
console.log(male?male+' cose da correggere':'tutto torna'); process.exit(male?1:0);
