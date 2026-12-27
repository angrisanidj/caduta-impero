/* Ponti e tre archi, rifatti sulle fonti (25 dicembre 2026; fascicoli src/testi/dossier/ricerca-16-7-ponti-muro.md, ricerca-16-9-1-piu-visti.md, ricerca-16-9-2-archi.md, ricerca-16-9-4-porte.md).
   Locale come in js/mura.js: 1 unità = 10 m, origine locale al pelo dell'acqua, x lungo il ponte (verso la riva destra), z di traverso (+z a monte). Qui solo geometria: posti, storie e schede stanno in js/mura.js,
   js/monumenti.js e js/dati.js. Ciò che nessuna fonte dà (altezze, forme degli archi, torri) è schema e lo dice la scheda. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var P=RM.P, PI=Math.PI;
function tel(){ return !!(RM.telDef||RM.piccolo); }
var CHIARO=RM.col(0xcfc7b6), BASOLO=RM.col(0x515257);
var YF=-.4;      // il fondo dei pilastri, sotto il pelo dell'acqua

/* un quadrilatero con la normale n voluta: l'ordine dei vertici si gira da solo */
function qN(B,a,b,c,d,n,col){
  var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2];
  if((uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2]<0) B.quad(a,d,c,b,col); else B.quad(a,b,c,d,col); }
function lineare(K,x){ var i; if(x<=K[0][0]) return K[0][1]; for(i=1;i<K.length;i++) if(x<=K[i][0]) return K[i-1][1]+(K[i][1]-K[i-1][1])*(x-K[i-1][0])/((K[i][0]-K[i-1][0])||1); return K[K.length-1][1]; }
function yArco(a,x){ var cx=(a.a+a.b)/2, hw=(a.b-a.a)/2, t=(x-cx)/hw; return t*t>=1?a.ys:a.ys+a.rise*Math.sqrt(1-t*t); }

/* il motore comune: un ponte a archi. S: W mezza larghezza; col; arcs [{a,b,ys,rise}] da -x a +x; xs0, xs1 gli estremi della parte ad archi (gli spalloni arrivano fin lì); deck [[x,y]...] il piano
   della strada, dal piede all'altro piede (spezzata: i nodi stanno agli estremi degli archi e delle pile); finestre [{x,w,y0,y1}] aperture ad arco sopra le pile; rostri [{a,b,h,len}]: sperone a punta
   a monte e tondo a valle; fondo: quota del fondo dei fianchi delle rampe; par: {h,th,merli} i parapetti; strada: lastricato scuro */
function ponteArchi(B,S){
  var W=S.W, col=S.col||P.travertino, ring=S.ring||CHIARO, K=S.deck, arcs=S.arcs, T=tel(), N=T?8:16, k, sg;
  function piano(x){ return lineare(K,x); }
  var xa=K[0][0], xb=K[K.length-1][0], fondo=S.fondo==null?YF:S.fondo;
  /* gli intervalli pieni (pile e spalloni): fra un arco e il successivo, e ai due capi */
  var pieni=[], xp=xa; arcs.forEach(function(a){ pieni.push([xp,a.a]); xp=a.b; }); pieni.push([xp,xb]);
  [1,-1].forEach(function(sg){ var z=sg*W, n=[0,0,sg];
    arcs.forEach(function(a){ var cx=(a.a+a.b)/2, hw=(a.b-a.a)/2, p0=null, i;      // la facciata sopra ogni arco, a fette d'angolo
      for(i=0;i<=N;i++){ var t=PI*i/N, x=cx-hw*Math.cos(t), y=a.ys+a.rise*Math.sin(t), p=[x,y,z], q=[x,Math.max(y+.001,piano(x)),z];
        if(p0){ qN(B,p0[0],p,q,p0[1],n,col); } p0=[p,q]; } });
    pieni.forEach(function(iv){ var x0=iv[0], x1=iv[1]; if(x1-x0<.002) return;
      var fi=(S.finestre||[]).filter(function(f){ return f.x>x0&&f.x<x1; })[0];
      if(!fi){ [x0,x1].forEach(function(x,j){}); qN(B,[x0,fondo,z],[x1,fondo,z],[x1,piano(x1),z],[x0,piano(x0),z],n,col); return; }
      var wl=fi.x-fi.w/2, wr=fi.x+fi.w/2, r=fi.w/2, ya=fi.y0, yb=fi.y1;
      qN(B,[x0,fondo,z],[wl,fondo,z],[wl,piano(wl),z],[x0,piano(x0),z],n,col); qN(B,[wr,fondo,z],[x1,fondo,z],[x1,piano(x1),z],[wr,piano(wr),z],n,col);
      qN(B,[wl,fondo,z],[wr,fondo,z],[wr,ya,z],[wl,ya,z],n,col);
      var M=T?4:8, i, p0=null; for(i=0;i<=M;i++){ var t=PI*i/M, x=fi.x-r*Math.cos(t), y=yb+r*Math.sin(t), p=[x,y,z], q=[x,piano(x),z]; if(p0) qN(B,p0[0],p,q,p0[1],n,col); p0=[p,q]; }
      qN(B,[wl,ya,z],[wl,yb,z],[wl,piano(wl),z],[wl,piano(wl),z],n,col); }); });
  /* il fondo e i fianchi delle pile dentro gli archi, e l'intradosso */
  arcs.forEach(function(a){ var cx=(a.a+a.b)/2, hw=(a.b-a.a)/2, i, p0=null;
    qN(B,[a.a,fondo,-W],[a.a,fondo,W],[a.a,a.ys,W],[a.a,a.ys,-W],[1,0,0],col); qN(B,[a.b,fondo,-W],[a.b,fondo,W],[a.b,a.ys,W],[a.b,a.ys,-W],[-1,0,0],col);
    for(i=0;i<=N;i++){ var t=PI*i/N, x=cx-hw*Math.cos(t), y=a.ys+a.rise*Math.sin(t), p=[x,y,-W], q=[x,y,W]; if(p0) qN(B,p0[0],p,q,p0[1],[cx-x,a.ys-y+.01,0],col); p0=[p,q]; }
    if(!T && hw>.45){ var g=Math.min(.07,hw*.14), M=20, pp=W+.005; function pt(e,t,z){ return [cx-(hw+e)*Math.cos(t),Math.min(piano(cx-(hw+e)*Math.cos(t))-.006,a.ys+(a.rise+e)*Math.sin(t)),z]; }
      for(i=0;i<M;i++){ var t0=PI*i/M-.012, t1=PI*(i+1)/M+.012; B.quad(pt(0,t0,pp),pt(0,t1,pp),pt(g,t1,pp),pt(g,t0,pp),ring).quad(pt(0,t1,-pp),pt(0,t0,-pp),pt(g,t0,-pp),pt(g,t1,-pp),ring); } } });
  /* le finestre sopra le pile: l'interno del vano e i due pilastri */
  (S.finestre||[]).forEach(function(f){ var wl=f.x-f.w/2, wr=f.x+f.w/2, r=f.w/2, M=T?4:8, i, p0=null;
    qN(B,[wl,f.y0,-W],[wl,f.y0,W],[wl,f.y1,W],[wl,f.y1,-W],[1,0,0],col); qN(B,[wr,f.y0,-W],[wr,f.y0,W],[wr,f.y1,W],[wr,f.y1,-W],[-1,0,0],col); qN(B,[wl,f.y0,-W],[wr,f.y0,-W],[wr,f.y0,W],[wl,f.y0,W],[0,1,0],col);
    for(i=0;i<=M;i++){ var t=PI*i/M, x=f.x-r*Math.cos(t), y=f.y1+r*Math.sin(t), p=[x,y,-W], q=[x,y,W]; if(p0) qN(B,p0[0],p,q,p0[1],[f.x-x,f.y1-y-.01,0],col); p0=[p,q]; }
    if(!T) [1,-1].forEach(function(sg){ [wl-.09,wr+.09].forEach(function(px){ B.scatola(.1,f.y1+r-f.y0+.04,.06,px,f.y0-.02,sg*(W+.03),ring); B.scatola(.13,.03,.09,px,f.y1+r+.02,sg*(W+.035),ring); }); }); });
  /* speroni: a punta a monte (+z), tondi a valle (-z) */
  (S.rostri||[]).forEach(function(r){ var xm=(r.a+r.b)/2, h=r.h, L=r.len;
    qN(B,[r.a,YF,W-.01],[xm,YF,W+L],[xm,h,W+L],[r.a,h,W-.01],[-L,0,xm-r.a],col); qN(B,[xm,YF,W+L],[r.b,YF,W-.01],[r.b,h,W-.01],[xm,h,W+L],[L,0,r.b-xm],col);
    B.tri([r.a,h,W-.01],[xm,h,W+L],[r.b,h,W-.01],col); B.cilindro((r.b-r.a)/2,h-YF,xm,YF,-W,col,null,T?8:12); });
  /* il piano della strada e i fianchi dei tratti pieni; sotto il piano il solaio fra i fondi */
  var i;
  for(i=0;i<K.length-1;i++){ var a=K[i], b=K[i+1]; if(b[0]-a[0]<.001) continue;
    qN(B,[a[0],a[1],-W],[a[0],a[1],W],[b[0],b[1],W],[b[0],b[1],-W],[0,1,0],col);
    if(S.strada) qN(B,[a[0],a[1]+.004,-(W-.1)],[a[0],a[1]+.004,W-.1],[b[0],b[1]+.004,W-.1],[b[0],b[1]+.004,-(W-.1)],[0,1,0],BASOLO); }
  /* parapetti: un solido lungo la strada, sulle due fiancate */
  var pr=S.par; if(pr){ [1,-1].forEach(function(sg){ var zi=sg*(W-pr.th), zo=sg*W, j, m=[xa].concat(K.map(function(q){ return q[0]; })).filter(function(x,ix,A){ return ix===0||x>A[ix-1]; });
      m.sort(function(p,q){ return p-q; });
      for(j=0;j<m.length-1;j++){ var x0=m[j], x1=m[j+1]; if(x1-x0<.001) continue; var y0=piano(x0), y1=piano(x1);
        qN(B,[x0,y0+pr.h,zi],[x1,y1+pr.h,zi],[x1,y1+pr.h,zo],[x0,y0+pr.h,zo],[0,1,0],col); qN(B,[x0,y0,zo],[x1,y1,zo],[x1,y1+pr.h,zo],[x0,y0+pr.h,zo],[0,0,sg],col); qN(B,[x0,y0,zi],[x1,y1,zi],[x1,y1+pr.h,zi],[x0,y0+pr.h,zi],[0,0,-sg],col); }
      qN(B,[xa,piano(xa),zi],[xa,piano(xa),zo],[xa,piano(xa)+pr.h,zo],[xa,piano(xa)+pr.h,zi],[-1,0,0],col); qN(B,[xb,piano(xb),zi],[xb,piano(xb),zo],[xb,piano(xb)+pr.h,zo],[xb,piano(xb)+pr.h,zi],[1,0,0],col); });
  }
  return piano;
}
RM.ponti3d={ qN:qN, lineare:lineare, yArco:yArco, ponteArchi:ponteArchi, CHIARO:CHIARO, BASOLO:BASOLO, YF:YF };
/* PONTE EMILIO. Delbrück 1907 (pp. 12-22, fig. 19, riletto nel fascicolo ricerca-16-9-1): sei archi e cinque pile nel fiume, circa 130 m, larghezza 8,83 m. Luci dalla riva di Trastevere 13,35 - 15,90 - 16,45,
   pile 4,65 - 5,60 - 7,00 (scritte); i tre archi dell'altra parte non hanno le luci scritte: la quota 40,00 m scritta sotto l'alzato vale pila 5 + arco 5 + pila 4 + arco 4 (le pile 4 e 5, 5,60 come la 2, sono
   schema), il 9,80 l'arco di riva; la ripartizione dei 28,8 m fra i due archi (15,0 e 13,8) viene dalla pianta ricostruita, misurata sulla figura: SCHEMA. Cima degli archi maggiori 10,8 m e parapetto 13,5 sull'acqua bassa
   (misurati sul prospetto, +-0,5), arco di Trastevere più basso (8,8). Strada in salita sugli archi di riva e piana in mezzo; una finestra ad arco sopra ogni pila fra due pilastri (Dosio, Delbrück): forma e misura della finestra
   sono schema. Archi a tutto sesto. Speroni a punta a monte e tondi a valle (pianta ricostruita, fig. 19, 3). Il piede delle rampe non si sposta (le vie sono agganciate lì). */
function emilio(B,C){
  var cR=Math.cos(C.rot), sR=Math.sin(C.rot), nul={quad:function(){ return nul; }}, hq=C.suolo||RM.hSuolo||RM.h;
  var piedi=C.rampe(nul,C.q,C.rot,7.5,1.15,.65,P.travertino,C.suolo);      // i piedi di sempre: ci arrivano le strade
  function lx(p){ return (p.x-C.q.x)*cR-(p.z-C.q.z)*sR; }
  var xf0=lx(piedi[0]), xf1=lx(piedi[1]), yf0=piedi[0].y+.5, yf1=piedi[1].y+.5;
  /* da -x (Foro Boario) a +x (Trastevere), in metri dal capo est dello spallone */
  var seq=[['p',7.4],['a',9.8,4.7],['p',5.6],['a',13.8,3.9],['p',5.6],['a',15.0,3.3],['p',7.0],['a',16.45,2.58],['p',5.6],['a',15.9,2.85],['p',4.65],['a',13.35,2.1],['p',6.0]], tot=0, i;
  seq.forEach(function(e){ tot+=e[1]; }); var x=-tot/20, arcs=[], piers=[];
  seq.forEach(function(e){ var w=e[1]/10; if(e[0]==='a') arcs.push({a:x,b:x+w,ys:e[2]/10,rise:w/2}); else piers.push([x,x+w]); x+=w; });
  var xs0=-tot/20, xs1=tot/20, YD=1.24;
  var pil=[]; for(i=1;i<piers.length-1;i++) pil.push(piers[i]);      // le cinque pile nel fiume
  var knots=[[Math.min(xf0,xs0-.4),yf0],[xs0,Math.max(yf0,1.0)],[arcs[0].b,YD-.04],[pil[0][0]-.0,YD]];
  var d=[[Math.min(xf0,xs0-.6),yf0],[xs0,1.02],[arcs[0].b,YD],[arcs[arcs.length-2].b+.2,YD],[arcs[arcs.length-1].a,1.1],[arcs[arcs.length-1].b,1.0],[xs1,.95],[Math.max(xf1,xs1+.6),yf1]];
  d=d.filter(function(q,j){ return j===0||q[0]>d[j-1][0]+.001; });
  var fin=pil.map(function(p){ return {x:(p[0]+p[1])/2, w:.2, y0:.5, y1:.8}; }), ros=pil.map(function(p){ return {a:p[0],b:p[1],h:.3,len:Math.min(.9,(p[1]-p[0])*1.1)}; });
  var piano=ponteArchi(B,{W:.4415,col:P.travertino,arcs:arcs,deck:d,finestre:fin,rostri:ros,fondo:Math.min(yf0,yf1,0)-.7,par:{h:.11,th:.1},strada:true});
  return {piedi:piedi, pile:pil.map(function(p){ return [(p[0]+p[1])/2,(p[1]-p[0])/2]; }), arcs:arcs, piano:piano}; }
RM.ponti3d.emilio=emilio;
/* il piede di una rampa: dall'estremo (xe, ye) la strada scende (o sale) con la pendenza pend finché incontra il terreno (hq: quota del mondo; q, rot: origine e rotazione locali); al più max unità.
   Restituisce {x, y} locali e il punto del mondo */
function piede(C,xe,ye,dir,pend,max,smin){ var cR=Math.cos(C.rot), sR=Math.sin(C.rot), hq=C.suolo||RM.hSuolo||RM.h, s, x, d, g;
  for(s=smin||0;s<=max;s+=.25){ x=xe+dir*s; d=ye-pend*s; g=hq(C.q.x+x*cR,C.q.z-x*sR)+.5; if(d<=g+.03 || s+.25>max){ var y=d<=g+.03?Math.max(d,g+.02):g+.04; return {x:x, y:y, wx:C.q.x+x*cR, wz:C.q.z-x*sR}; } } }
/* un muro merlato lungo la strada: da x0 a x1, a z, alto h sopra il piano; i merli ogni passo, 0,11 x 0,09 */
function merli(B,piano,x0,x1,z,h,col,passo){ if(tel()) return; var n=Math.max(2,Math.round((x1-x0)/(passo||.2))), k; for(k=0;k<n;k++){ var x=x0+(x1-x0)*(k+.5)/n; B.scatola(.1,.09,.13,x,piano(x)+h,z,col); } }
/* una torre quadra su una pila o su uno spalloncino: lato w, dal piano y0 a y0+h, finestre due per faccia e merli in cima */
function torre(B,x,y0,h,w,col,zc){ zc=zc||0; B.scatola(w,h,w,x,y0,zc,col); B.scatola(w+.05,.05,w+.05,x,y0+h,zc,col);
  if(tel()) return; var k, a=w/2+.003;
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ [-.17,.17].forEach(function(o){ [.4,.62].forEach(function(f){ var px=x+d[0]*a+(d[0]?0:o*w), pz=zc+d[1]*a+(d[1]?0:o*w); B.dentro(px,0,pz,d[0]?PI/2:0,function(C){ C.scatola(.05,.1,.02,0,y0+h*f,0,P.ombra); }); }); }); });
  for(k=0;k<4;k++){ [-1,1].forEach(function(sg){ B.scatola(.1,.09,.1,x-w/2+.05+k*(w-.1)/3,y0+h+.05,zc+sg*(w/2),col); B.scatola(.1,.09,.1,x+sg*(w/2),y0+h+.05,zc-w/2+.05+k*(w-.1)/3,col); }); } }
/* PONTE DI PROBO (Quilici 2014; Liverani 2020 pp. 20-24; luci e pile di Lanciani 1897, fig. 10): tre archi di 9,30 - 11,50 - 23,50 m, pile spesse 7,50 e 7,00 m e lunghe 15 e 13 m nel senso della corrente,
   fra le spalle 58,80 m; passaggio 3,7 m, torri di 7-8 m di lato sulle pile, camminamento 13 m sull'acqua. L'alzato è tutto ricostruito: le forme degli archi, l'altezza del muro, delle torri e delle finestre sono SCHEMA.
   Origine al centro della pila 1 (-128,1; -6,9), asse per le due pile e la spalla sinistra, +x verso Trastevere (ovest), +z a monte. */
function probo(B,C){
  var YD=1.3, W=.325, MAT=P.mattone, TR=P.travertino, T=tel(), k;
  /* i tre archi veri (Lanciani/Quilici); poi, fino alle rive del modello, che sono più lontane di quelle vere (il fiume del modello è largo 112 m), archi di schema di circa 14 m su pile di 3,5 m */
  var arcs=[ {a:-4.585,b:-2.235,ys:.34,rise:.68}, {a:-1.535,b:-.375,ys:.34,rise:.46}, {a:.375,b:1.305,ys:.3,rise:.44} ];
  var piersV=[[-2.235,-1.535,1.3],[-.375,.375,1.5]], extra=[];
  function banca(x0,dir){ var x=x0+dir*.35, n=0, cR=Math.cos(C.rot), sR=Math.sin(C.rot);      // prima la pila di raccordo sulla spalla, poi un arco e una pila alla volta finché il terreno non esce dall'acqua
    extra.push(dir<0?[x,x0,1.0]:[x0,x,1.0]);
    for(;n<3;n++){ var g=(RM.hSuolo||RM.h)(C.q.x+x*cR,C.q.z-x*sR); if(g>-.45) break; var xb=x+dir*1.4, xp=xb+dir*.35;
      if(dir<0){ arcs.push({a:xb,b:x,ys:.3,rise:.5}); extra.push([xp,xb,1.0]); } else { arcs.push({a:x,b:xb,ys:.3,rise:.5}); extra.push([xb,xp,1.0]); } x=xp; }
    return x; }
  var xs0=banca(-4.585,-1), xs1=banca(1.305,1);
  var fE=piede(C,xs0,YD-.15,-1,.08,12), fW=piede(C,xs1,YD-.15,1,.08,12);
  var d=[[fE.x,fE.y],[xs0,YD-.15],[xs0+.3,YD],[xs1-.3,YD],[xs1,YD-.15],[fW.x,fW.y]]; d=d.filter(function(q,j){ return j===0||q[0]>d[j-1][0]+.001; });
  arcs.sort(function(a,b){ return a.a-b.a; });
  var piano=ponteArchi(B,{W:W,col:TR,arcs:arcs,deck:d,fondo:Math.min(fE.y,fW.y,0)-.7,par:{h:.28,th:.14},strada:true});
  /* le pile vere: 7,5 e 7,0 m lungo il ponte, 15 e 13 m nel senso della corrente, con lo sperone tondo a monte */
  var pile=[];
  piersV.concat(extra).forEach(function(r){ var xm=(r[0]+r[1])/2, hw=(r[1]-r[0])/2, L=r[2]/2, top=.55; if(L<W) L=W;
    B.scatola(r[1]-r[0],top-YF,L*2-hw,xm,YF,-hw/2,TR); B.cilindro(hw,top-YF,xm,YF,L-hw,TR,null,T?10:16);
    pile.push([xm,hw]); });
  /* il muro merlato e le torri: sulle due fiancate, mattoni; torri 7,5 m sulle due pile e sulle due spalle */
  [1,-1].forEach(function(sg){ var zc=sg*(W-.07); merli(B,piano,xs0-.2,xs1+.2,zc,.28,MAT,.2); });
  [-1.885,0,-4.76,1.48].forEach(function(x){ torre(B,x,piano(x),.75,.7,MAT,0); });
  return {piedi:[{x:fE.wx,z:fE.wz,y:fE.y-.5},{x:fW.wx,z:fW.wz,y:fW.y-.5}], pile:pile, piano:piano, fE:fE, fW:fW, xs0:xs0, xs1:xs1, archiC:arcs.map(function(a){ return (a.a+a.b)/2; }), nExtra:extra.length}; }

/* un ponte a pile e archi dal posto delle pile: o.piers [[a,b,lunghezza]] da -x a +x, o.xE e o.xW le spalle (le facce degli spalloni), o.YD il piano, o.W mezza larghezza, o.pend la pendenza delle rampe;
   o.parti: 'tutto' o 'pile' (solo le pile con gli speroni: il cantiere, o i resti) */
function ponteLibero(B,C,o){
  var T=tel(), arcs=[], i, xp=o.xE, W=o.W, TR=o.col||P.travertino;
  o.piers.forEach(function(p){ arcs.push({a:xp,b:p[0]}); xp=p[1]; }); arcs.push({a:xp,b:o.xW});
  arcs.forEach(function(a){ var sp=a.b-a.a; a.rise=Math.min(sp/2,o.alzata||.55); a.ys=o.ys||.28; });
  var pile=o.piers.map(function(p){ return [(p[0]+p[1])/2,(p[1]-p[0])/2]; });
  var ros=o.piers.map(function(p){ return {a:p[0],b:p[1],h:(o.ys||.28)+.35,len:.5}; });
  if(o.parti==='pile'){ o.piers.forEach(function(p){ var xm=(p[0]+p[1])/2, hw=(p[1]-p[0])/2, L=Math.max(W,(p[2]||1.2)/2), top=(o.ys||.28)+.55;
      B.scatola(p[1]-p[0],top-YF,L*2-hw,xm,YF,-hw/2,TR); B.cilindro(hw,top-YF,xm,YF,L-hw,TR,null,T?10:16); }); return {pile:pile}; }
  var fE=piede(C,o.xE,o.YD-.1,-1,o.pendE||o.pend||.06,14,o.sE), fW=piede(C,o.xW,o.YD-.1,1,o.pend||.06,14);
  var d=[[fE.x,fE.y],[o.xE,o.YD-.1],[o.xE+.35,o.YD],[o.xW-.35,o.YD],[o.xW,o.YD-.1],[fW.x,fW.y]]; d=d.filter(function(q,j){ return j===0||q[0]>d[j-1][0]+.001; });
  var piano=ponteArchi(B,{W:W,col:TR,arcs:arcs,deck:d,rostri:ros,fondo:Math.min(fE.y,fW.y,0)-.7,par:{h:o.parH||.11,th:.1},strada:true});
  return {pile:pile, piano:piano, piedi:[{x:fE.wx,z:fE.wz,y:fE.y-.5},{x:fW.wx,z:fW.wz,y:fW.y-.5}], arcsC:arcs.map(function(a){ return (a.a+a.b)/2; }), fE:fE, fW:fW}; }
/* PONTE DI TEODOSIO (Liverani 2020 pp. 20-24, Simmaco; le «antiche ruine» di Nolli 1748 e la Forma Urbis di Lanciani): tre pile a (-71,9; 87,9), (-71,3; 89,0), (-69,8; 90,9). Larghezze e lunghezze delle macchie 13, 7 e 11 m: qui lunghezze
   nel senso della corrente; spessori lungo il ponte 6, 4 e 6 m, archi, altezza, larghezza e pile verso le rive: SCHEMA. Origine alla pila grande, +x verso Trastevere (nord-ovest), +z a monte. */
function teodosio(B,C,parti){
  var piers=[[-.3,.3,1.3],[-1.445,-1.045,.7],[-3.96,-3.36,1.1]];
  piers.unshift([2.0,2.4,.9]); piers.push([-6.0,-5.6,.9]); piers.sort(function(a,b){ return a[0]-b[0]; });
  return ponteLibero(B,C,{piers:piers,xE:-7.7,xW:3.85,YD:1.15,W:.4,pend:.06,pendE:-.12,sE:3,parti:parti,alzata:.6,ys:.3}); }      // pendE negativo: a est la rampa SALE, perché il modello ha lì una riva a picco di 10 m e il piano di sopra sta più in alto del ponte: sale fino all'altopiano, dove la Ostiense
/* PONTE SUBLICIO (Liverani 2020; Tucci 2011-2012; Servio Danielino): quattro pile da (-59,6; 69,3) a (-53,4; 72,9), ricostruito in marmo probabilmente nel I secolo; per Platner e Ashby restò di legno. Pile e archi di pietra chiara: SCHEMA
   (luci, altezza, larghezza). Origine al mezzo delle quattro pile, +x verso Trastevere, +z a monte. */
function sublicio(B,C,parti){
  var piers=[[-3.835,-3.335,1.0],[-1.445,-.945,1.0],[.945,1.445,1.0],[3.335,3.835,1.0]];
  return ponteLibero(B,C,{piers:piers,xE:-5.7,xW:5.7,YD:.95,W:.3,pend:.06,pendE:.1,parti:parti,alzata:.5,ys:.2,parH:.1}); }      // pendE: la rampa est scende del 10% e arriva sulla via Ostiense, che passa 9 m dopo l'ultima arcata (6% la portava 11 m oltre, sulla riva a picco dell'Aventino)
RM.ponti3d.teodosio=teodosio; RM.ponti3d.sublicio=sublicio;

/* ---- I TRE ARCHI. K: i mezzi di js/monumenti.js (arcoUno, ornaArco, muroForato, uomo). Misure in unità da 10 m. ---- */
var VIOLA=RM.PIETRE.granitovioletto, MARMO=P.marmo;
/* una colonna a tre pezzi (base, fusto rastremato, capitello) e il suo piedistallo, su y0, a (x,z) */
function colonna(B,x,y0,z,o){ var ped=o.ped, d=o.d, h=o.h;
  B.scatola(ped[0],ped[2],ped[1],x,y0,z,MARMO); B.scatola(ped[0]*.9,.012,ped[1]*.9,x,y0+ped[2],z,MARMO);
  var yb=y0+ped[2]+.012, r=d/2, b=o.base;
  if(tel()){ B.scatola(d*1.28,b,d*1.28,x,yb,z,MARMO); B.cilindro(r,h,x,yb+b,z,o.col||VIOLA,r*.9,10); }
  else{      /* 26 dicembre 2026: la base a due tori sul plinto, il fusto appena gonfio, il capitello a campana con l'abaco (prima due dadi). Profili di schema, misure come prima */
    B.scatola(d*1.34,b*.34,d*1.34,x,yb,z,MARMO);
    B.geo(new THREE.LatheGeometry([[r*1.3,b*.34],[r*1.34,b*.46],[r*1.28,b*.6],[r*1.08,b*.68],[r*1.08,b*.76],[r*1.18,b*.84],[r*1.14,b*.95],[r*1.0,b]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),18).translate(x,yb,z),MARMO);
    B.geo(new THREE.LatheGeometry([[r,0],[r*.985,h*.33],[r*.95,h*.66],[r*.9,h]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),18).translate(x,yb+b,z),o.col||VIOLA); }
  var yc=yb+o.base+h; if(!tel()) B.cilindro(d/2*1.02,.012,x,yc,z,MARMO,d/2*1.02,16); if(tel()) B.scatola(d*1.15,o.cap,d*1.15,x,yc,z,MARMO);
  else{ var cy=yc+.012, cp=o.cap, k; B.geo(new THREE.LatheGeometry([[r*.9,0],[r*.96,cp*.2],[r*1.04,cp*.5],[r*1.3,cp*.8]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),16).translate(x,cy,z),MARMO); B.scatola(d*1.42,cp*.22,d*1.42,x,cy+cp*.78,z,MARMO);
    for(k=0;k<8;k++){ var a=k*Math.PI/4, ca=Math.cos(a), sa=Math.sin(a), p=function(q,t,y){ return [x+ca*q-sa*t,cy+y,z+sa*q+ca*t]; }, w=r*.3; B.quad(p(r*1.0,w,0),p(r*1.0,-w,0),p(r*1.24,-w*.7,cp*.6),p(r*1.24,w*.7,cp*.6),MARMO); } }      // le foglie d'acqua: otto foglie lisce
  return yc+o.cap+(tel()?0:.012); }
/* ARCO DI VALENTINIANO (pianta e prospetto di Lanciani 1878, fig. 1a del fascicolo ricerca-16-9-2): un fornice di 4,4 x 7,0 m, corpo di 8,1 m, imposta a 4,8 m, cornice a 9,0 m (larga 9,2), altezza totale 11,8 m; per facciata
   due colonne staccate di granito violetto (0,73-0,65 m, fusto 4,8 m) su piedistalli di 1,45 x 1,30 x 1,62 m, base di 0,38 m, pilastro dietro, capitelli «a foglie d'acqua», volta a cassettoni, statue di bronzo dorato in cima. La profondità delle colonne è un'ipotesi. */
function valentiniano(B,K){ var T=tel();
  K.arcoUno(B,.81,.7,.9,.44,.7,0,0,0,0,MARMO); K.ornaArco(B,.81,.7,.9,.44,.7);
  B.scatola(.92,.03,.74,0,.9,0,MARMO); B.scatola(.88,.02,.72,0,.93,0,MARMO);
  var top=0; [1,-1].forEach(function(sg){ [1,-1].forEach(function(sx){ var x=sx*.305, z=sg*.415;
      top=colonna(B,x,0,z,{ped:[.145,.13,.162],d:.069,h:.48,base:.038,cap:.07});
      B.scatola(.09,top-.2,.012,x,.2,sg*.356,MARMO); B.scatola(.12,.9-top+.012,.14,x,top,sg*.4,MARMO);      // il pilastro dietro e il ressalto della trabeazione
      if(!T) K.statuaVeste(B,x,.95,sg*.4,1.45,P.bronzo,sg>0?0:Math.PI,{}); }); });
  if(!T){ var M=7, R=.2, k, j; for(j=0;j<4;j++) for(k=0;k<M;k++){ var t0=Math.PI*(k+.15)/M, t1=Math.PI*(k+.85)/M, z0=-.29+j*.16, z1=z0+.12;
      var a=function(t,z){ return [R*.98*Math.cos(t),.48+R*.98*Math.sin(t),z]; }; B.quad(a(t0,z0),a(t0,z1),a(t1,z1),a(t1,z0),RM.col(0xb4ab9b)); } }
  return B; }
/* IL CROLLO DEL 791: ciò che resta nel fiume (Lanciani 1878: pezzi e statue di bronzo nell'acqua): due fusti di granito violetto, blocchi di cornice, un pezzo d'arco e frammenti di statue. Disposizione: schema. */
function giacente(B,x0,x1,y,z,r,col,ry){ var N=tel()?6:10, k; B.dentro(0,0,0,ry||0,function(){ for(k=0;k<N;k++){ var a0=2*PI*k/N, a1=2*PI*(k+1)/N, p=function(x,a){ return [x,y+r*Math.sin(a),z+r*Math.cos(a)]; }; B.quad(p(x0,a0),p(x0,a1),p(x1,a1),p(x1,a0),col); } }); }
function valentinianoPezzi(B,K){ var O={x:-115.2,z:-8.0,ry:-.797}, c0=Math.cos(O.ry), s0=Math.sin(O.ry), g0=RM.hSuolo(O.x,O.z);      // posizione e giro del monumento (js/monumenti.js): ogni pezzo si posa sul suolo suo, la riva lì scende verso il fiume
  function dy(x,z){ return Math.max(-.15,Math.min(.1,RM.hSuolo(O.x+x*c0+z*s0,O.z-x*s0+z*c0)-g0)); }
  giacente(B,-.2,.28,.03+dy(.04,0),.0,.034,VIOLA,.2); giacente(B,-.15,.2,.03+dy(.02,.16),.16,.032,VIOLA,-.5);
  B.scatola(.2,.07,.14,.18,dy(.18,-.12),-.12,MARMO,.4); B.scatola(.16,.06,.12,-.12,dy(-.12,-.2),-.2,MARMO,-.3); B.scatola(.12,.05,.1,.3,dy(.3,.12),.12,MARMO,.9); B.scatola(.3,.08,.14,.0,.02+dy(0,.34),.34,MARMO,.1);
  if(!tel()) { [[-.3,0,.6,1.35],[.32,-.2,-.4,1.1]].forEach(function(e){ B.dentro(e[0],.035+dy(e[0],e[1]),e[1],e[2],function(){ B.pila.push(B.pila[B.pila.length-1].clone().multiply(new THREE.Matrix4().makeRotationZ(1.5708))); K.statuaVeste(B,0,0,0,e[3],P.bronzo,0,{}); B.pila.pop(); }); }); } return B; }
/* ARCO DI GRAZIANO (Lanciani; fig. 2a del fascicolo): tre fornici, 21,9 x 6,5 m (10,1 con le colonne); quello di mezzo 4,4 m, i due laterali 2,8, i pilastri 2,9. Le altezze non sono date: SCHEMA. */
function graziano(B,K){ var T=tel(), W=2.19, p=.65, pw=(W-.56-.44)/4, xs=.22+pw+.14, xi=.22+pw/2, xe=.22+pw+.28+pw/2, top=0;
  /* 26 dicembre 2026: la pianta di Lanciani, riguardata, ha QUATTRO colonne per fronte, una davanti a ogni pilastro, su piedistalli larghi circa 1,8 m (prima due, ai lati del fornice di mezzo).
     Zoccoli, imposte, archivolti, trabeazione che risalta sulle colonne e riquadro dell'attico: le parti di ogni arco onorario, SCHEMA. Il testo dell'iscrizione non è scritto. */
  K.muroForato(B,W,1.22,p,[[0,.44,.88],[-xs,.28,.62],[xs,.28,.62]],MARMO);
  B.scatola(W+.05,.045,p+.05,0,1.115,0,MARMO).scatola(W+.02,.05,p+.02,0,1.16,0,MARMO).scatola(W+.12,.03,p+.12,0,1.21,0,MARMO).scatola(W+.16,.022,p+.16,0,1.24,0,MARMO);
  B.scatola(W+.02,.24,p+.02,0,1.262,0,MARMO).scatola(W+.05,.0345,p+.05,0,1.2575,0,MARMO).scatola(W+.09,.026,p+.09,0,1.5,0,MARMO).scatola(W+.05,.05,p+.05,0,1.526,0,MARMO);
  [1,-1].forEach(function(sg){ var zc=sg*(p/2+.09);
    [-xe,-xi,xi,xe].forEach(function(x){ top=colonna(B,x,0,zc,{ped:[.18,.18,.2],d:.07,h:.76,base:.034,cap:.075,col:MARMO});
      B.scatola(.12,1.12-top,.2,x,top,sg*(p/2+.07),MARMO).scatola(.15,.045,.215,x,1.115,sg*(p/2+.08),MARMO).scatola(.125,.05,.2,x,1.16,sg*(p/2+.07),MARMO).scatola(.22,.03,.25,x,1.21,sg*(p/2+.08),MARMO).scatola(.255,.022,.27,x,1.24,sg*(p/2+.08),MARMO);
      B.scatola(.15,.245,.1,x,1.262,sg*(p/2+.04),MARMO).scatola(.18,.03,.13,x,1.262,sg*(p/2+.04),MARMO).scatola(.185,.026,.14,x,1.5,sg*(p/2+.04),MARMO); });
    if(!T){ var zq=sg*(p/2+.016); [[.0,.146,.5,.014],[0,-.008,.5,.014]].forEach(function(q){ B.scatola(q[2],q[3],.03,0,1.325+q[1],zq,MARMO); }); [-1,1].forEach(function(s){ B.scatola(.014,.154,.03,s*.243,1.325,zq,MARMO); }); } });      // la cornice del riquadro dell'iscrizione, fra i due risalti di mezzo
  [-xe,-xi,xi,xe].forEach(function(x){ B.scatola(pw+.04,.08,p+.05,x,0,0,MARMO).scatola(pw+.02,.022,p+.025,x,.08,0,MARMO); });
  if(!T) [[0,.44,.88],[-xs,.28,.62],[xs,.28,.62]].forEach(function(q){ var a=q[1]/2, hs=q[2]-a; [-1,1].forEach(function(s){ B.scatola(.06,.024,p+.035,q[0]+s*(a+.018),hs-.05,0,MARMO).scatola(.07,.022,p+.055,q[0]+s*(a+.018),hs-.026,0,MARMO); });
    B.dentro(q[0],0,0,0,function(B){ K.ornaArco(B,1,p,1.3,q[1],q[2],MARMO,false,true); }); });
  return B; }
/* ARCO DI ARCADIO (iscrizione: statue e trofei; Liverani 2007: via dei Banchi): nucleo di mattoni rivestito di marmo, un fornice, in cima statue e trofei. Niente rilievi (non si conoscono). */
function arcadio(B,K){ var T=tel();
  K.arcoUno(B,1.2,.56,1.25,.56,.8,0,0,0,0,P.mattone);      // il nucleo di mattoni
  [1,-1].forEach(function(sg){ B.dentro(0,0,sg*(.28+.012),0,function(C){ K.muroForato(C,1.2,1.25,.024,[[0,.56,.8]],MARMO); }); });      // il rivestimento di marmo sulle due facce
  B.scatola(1.28,.05,.62,0,.95,0,MARMO); B.scatola(1.24,.15,.58,0,1.0,0,MARMO); B.scatola(1.3,.03,.64,0,1.25,0,MARMO);
  [1,-1].forEach(function(q){ B.scatola(.8,.12,.02,0,1.01,q*.3,P.travertino); });
  if(!T){ [[-.45,0],[0,0],[.45,0]].forEach(function(e,i){ K.statuaVeste(B,e[0],1.28,0,1.4,P.bronzo,0,i===1?{scettro:1}:{}); });      // le statue, vestite, di bronzo
    [-.57,.57].forEach(function(x){ B.cilindro(.009,.19,x,1.28,0,P.bronzo,.009,6); B.cilindro(.024,.085,x,1.345,0,P.bronzo,.037,8); B.scatola(.18,.012,.012,x,1.415,0,P.bronzo);      // i trofei: il palo, la corazza stretta in vita, la traversa con due scudi tondi appesi, l'elmo con la falda
      B.cilindro(.028,.005,x,1.468,0,P.bronzo,.026,9); B.geo(new THREE.SphereGeometry(.02,8,4,0,6.2832,0,1.57).translate(x,1.473,0),P.bronzo); B.scatola(.006,.014,.034,x,1.488,0,P.bronzo);
      [-1,1].forEach(function(k){ B.geo(new THREE.CylinderGeometry(.036,.036,.008,12).rotateX(1.5708).translate(x+k*.078,1.375,0),P.bronzo); B.geo(new THREE.SphereGeometry(.011,6,3).translate(x+k*.078,1.375,.005),P.bronzo); }); }); }
  return B; }
RM.ponti3d.archi={valentiniano:valentiniano, valentinianoPezzi:valentinianoPezzi, graziano:graziano, arcadio:arcadio};

RM.ponti3d.probo=probo; RM.ponti3d.piede=piede; RM.ponti3d.torre=torre; RM.ponti3d.merli=merli;


})();
