/* La vita della città: gente lungo le vie (chi abita un isolato cammina sulla strada più vicina) e nei luoghi affollati di ogni epoca, carri e muli, il mercato dell'Emporio,
   le ronde dei vigili nelle notti del III secolo, fumo dai tetti e dalle terme, barche sul Tevere. Aggancio per le scene degli assedi: RM.vitaAnno(anno), RM.vitaFattore, RM.vitaEvita.
   Tutto dipende dagli stessi dati della scena: quando un isolato si svuota, la sua gente e il suo fumo scompaiono. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto||!RM.isolati) return;
var D=window.RM_DATI, P=RM.P, rnd=RM.casuale(1453), isolati=RM.isolati, N=isolati.length, annoOra=235, quotaGente=1, tempo=0;

/* ---------- gente ----------
   La vita per strada (25 novembre 2026, notte; l'utente: «la città reale doveva essere un po' caotica, gente in giro… riesci a fare carri, gente che cammina… di notte invece
   poca gente»; «molta più gente nell'epoca imperiale, molta meno in quella alto medioevale»; «andrebbero disegnati anche dei mercati… fai una ipotesi di vita reale nelle varie fasi»).
   Unica fonte: src/testi/vita-roma-fonti.md, letto per intero; accanto a ogni riga la sua voce. Dalle fonti: dove la gente si raccoglieva e fino a quando (i fori; le terme fino
   al 537, Procopio V 19; l'Emporio, «mercato sul fiume», finché il modello lo tiene in uso; i mendicanti davanti a San Pietro sotto Teodorico, Procopio, Storia segreta 26; la casa
   dei poveri di Leone III ai gradini di San Pietro; lo xenodochio di Belisario sulla via Lata; le diaconie), i carri tirati da buoi o da bestie da soma (Tabula Heracleensis),
   le ronde dei vigili nel III secolo (Digesto I 15, 3), gli anni d'assedio e la città vuota del 546-547 (VITA_ANNI, più sotto).
   Ipotesi, dette nel piede della pagina: quanta gente (una figura per molte persone, in proporzione a CURVE.popolazione), dove cammina (sulle vie principali e vicino alle case
   abitate), quanti carri e bestie e la loro forma, i banchi dell'Emporio, chi stava davanti alle diaconie; che il divieto dei carri di giorno valesse ancora (la pagina lo dice).
   Mercati attestati ma non disegnati, perché il modello non ha la piazza: foro Suario (case al suo posto), mercato di Livia, mercato grande del Celio, foro Olitorio (coperto di case);
   i gradini del pane (Codice Teodosiano XIV 17) non hanno un luogo nelle fonti lette. */
var MENO_MOTO=!!(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches) && !/[?&]moto=1/.test(location.search);      // con meno animazioni la gente c'è ma sta ferma
/* 22 dicembre 2026, notte: PERSONE. ?persone=prima spegne tutto ciò che segue (figura media, vesti mosse, cadenza e andature, voltarsi, gruppi, ombra nuova, soglia a 14 pixel). */
var PERS_PRIMA=/[?&]persone=prima/.test(location.search);
RM.QUALITA.gente=[.35,1,1.3,1.6,.5];      // quanta gente per gradino (bassa, media, alta, massima, telefono), rispetto a «media»: poca nei gradini leggeri, distribuita allo stesso modo
var GMAX=1.6, rndV=RM.casuale(2604);      // rndV: i numeri a caso della vita nuova (rnd resta quello di prima per fumo e barche)
var PER_ISOLATO=RM.piccolo?2:3, NR=N*PER_ISOLATO, NV0=RM.piccolo?900:1800, NV=Math.round(NV0*GMAX), NG0=RM.piccolo?200:360, NG=Math.round(NG0*GMAX), quotaPellegrini=0;
/* Gli anni in cui la vita di tutti i giorni si ferma o si dirada: [da, a, quanta gente resta (1 = la curva della popolazione), carri e bestie (0 = nessuno)]. Fonti in src/testi/vita-roma-fonti.md, «Assedi e fame».
   Solo il fondo: i gesti degli assedi (fame, sepolture, guardie sulle mura) li mette in scena js/scene-tappe.js, che legge questa tabella con RM.vitaAnno(anno). */
var VITA_ANNI=[
  [408.7,410.6,.55,.2,'Alarico chiude le porte e il Tevere; fame, poi peste (Zosimo V 39-40)'],
  [471.8,472.6,.6,.2,'Ricimero chiude la zona del Tevere e affama chi sta dentro (Giovanni di Antiochia, fr. 209)'],
  [536.9,538.4,.5,0,'assedio dei Goti: donne, bambini e servi mandati a Napoli; mancano i viveri anche per gli animali (Procopio V 19 e 25)'],
  [545,545.6,.35,0,'fame: un medimno di grano a sette monete d\'oro; chi può esce dalla città (Procopio VII 17)'],
  [545.6,547.5,0,0,'Totila manda via gli abitanti: Roma resta vuota «quadraginta aut amplius dies» (Procopio VII 22; Marcellino Conte, 547)'],
  [592.8,593.6,.7,.3,'Agilulfo sotto le mura; le veglie di guardia (Gregorio Magno, Registrum V 36)']];
function vitaAnno(anno){
  var q=1, cb=1, nota='', k, r;
  for(k=0;k<VITA_ANNI.length;k++){ r=VITA_ANNI[k]; if(anno>=r[0]-.4 && anno<r[1]+.4){ var w=RM.sfuma(r[0]-.4,r[0],anno)*(1-RM.sfuma(r[1],r[1]+.4,anno)); q=Math.min(q,1-(1-r[2])*w); cb=Math.min(cb,1-(1-r[3])*w); if(w>.5) nota=r[4]; } }
  return {quota:q, carri:cb, assedio:q<.95, nota:nota};
}
RM.vitaAnno=vitaAnno;      // per js/scene-tappe.js: {quota, carri, assedio, nota} dell'anno
RM.vitaFattore=1;          // un altro modulo può diradare la gente per un momento (1 = nessun effetto)
RM.vitaEvita=[];           // e tenerla lontana da un luogo: {x, z, r} in unità della scena (oltre alle scene accese, che la vita evita da sola)

/* Le strade sono un nastro 1 m sopra il terreno disegnato (RM.nastro(…,.1) in js/base.js): chi cammina su una strada sta su quel nastro, se no ci affonda (24 novembre 2026) */
function hVia(x,z){ return RM.hSuolo?RM.hSuolo(x,z)+RM.VIA_SU:RM.hRapida(x,z); }      // 26 dicembre 2026: vale il suolo disegnato; RM.hRapida è una griglia larga e sui pendii stava fino a 2,5 m sopra
/* vie campionate a passo costante, con la quota del nastro in ogni punto: a ogni fotogramma basta un'interpolazione (prima due quote per persona, per fotogramma) */
var vie=RM.STRADE.map(function(s,i){
  var cv=new THREE.CatmullRomCurve3(s.map(function(p){ return new THREE.Vector3(p[0],0,p[1]); }),false,'catmullrom',.35), L=cv.getLength(), p=cv.getSpacedPoints(Math.max(2,Math.round(L/2))), y=new Float32Array(p.length), k;
  for(k=0;k<p.length;k++){ var qS=RM.quotaStrada?RM.quotaStrada(p[k].x,p[k].z):null; y[k]=qS!=null?qS:hVia(p[k].x,p[k].z); }      // 4 dicembre 2026: la quota del nastro disegnato, dove c'è (prima RM.hRapida poteva stare sopra il nastro: piedi sospesi sopra la strada)
  return {p:p, y:y, L:L, larga:((window.RM_TOPO||{}).stradeLarghe||[])[i]||.6};
});
/* 26 dicembre 2026: la quota sotto chi cammina. Prima un campione ogni 20 m, solo in mezzo alla via, e in mezzo una retta: dove il terreno fa una curva la gente restava in aria di uno o due
   metri (collaudo, gente.sospesa: 500 persone nel 235). Ora un campione ogni 2,5 m e tre attraverso la via, letti sul lastricato disegnato la prima volta che qualcuno ci passa. */
function qVia(v,i0,f,lat){ var np=v.p.length, Q=v.qf, W=v.qw, a, b, u, w, A, B, k; if(!Q){ Q=v.qf=new Float32Array(((np-1)*8+1)*3).fill(NaN); W=v.qw=Math.max(.05,.75*(v.larga||.6)); }
  a=(i0+f)*8; if(a>(np-1)*8-.001) a=(np-1)*8-.001; if(a<0) a=0; b=a|0; u=a-b; w=lat/W; w=w<-1?-1:w>1?1:w; k=w<0?0:1; w=w<0?w+1:w;
  A=qPunto(v,Q,W,b,k); B=qPunto(v,Q,W,b,k+1); A+=(B-A)*w; B=qPunto(v,Q,W,b+1,k); return A+(B+(qPunto(v,Q,W,b+1,k+1)-B)*w-A)*u; }
function qPunto(v,Q,W,s,k){ var n=s*3+k, y=Q[n]; if(y===y) return y; var i=Math.min(v.p.length-2,s>>3), f=s/8-i, a=v.p[i], b=v.p[i+1], ex=b.x-a.x, ez=b.z-a.z, el=Math.hypot(ex,ez)||1, x=a.x+ex*f, z=a.z+ez*f, q;
  if(k!==1){ var xe=x-ez/el*W*(k-1), ze=z+ex/el*W*(k-1), m1; q=RM.quotaStrada?RM.quotaStrada(xe,ze):null; if(q==null){ m1=qPunto(v,Q,W,s,1); q=RM.hSuolo?RM.hSuolo(xe,ze)+.01:m1; if(Math.abs(q-m1)>.2) q=m1; } return Q[n]=q; }      // oltre il ciglio vale il suolo, ma non sui ponti, dove sotto c'è il fiume
  q=RM.quotaStrada?RM.quotaStrada(x,z):null; return Q[n]=q!=null?q:hVia(x,z); }
/* A ogni isolato la via più vicina (entro 120 metri): la sua gente cammina lì. Le vie disegnate sono solo le principali: dove le case abitate sono fitte
   ci sono anche i vicoli fra l'una e l'altra, e lì si gira attorno a casa; attorno a una casa sola in mezzo agli orti non cammina nessuno. */
(function(){
  var CE=10, gr={};
  vie.forEach(function(v,vi){ v.p.forEach(function(q,pi){ var c=Math.floor(q.x/CE)+','+Math.floor(q.z/CE); (gr[c]||(gr[c]=[])).push(vi,pi); }); });
  isolati.forEach(function(b){
    var cx=Math.floor(b.x/CE), cz=Math.floor(b.z/CE), m=144, a, c, k, q, pt, dd; b.vv=-1;
    for(a=-1;a<=1;a++) for(c=-1;c<=1;c++){ q=gr[(cx+a)+','+(cz+c)]; if(!q) continue;
      for(k=0;k<q.length;k+=2){ pt=vie[q[k]].p[q[k+1]]; dd=(pt.x-b.x)*(pt.x-b.x)+(pt.z-b.z)*(pt.z-b.z); if(dd<m){ m=dd; b.vv=q[k]; b.vi=q[k+1]; } } }
  });
  var gi={}; isolati.forEach(function(b,n){ var c=Math.floor(b.x/CE)+','+Math.floor(b.z/CE); (gi[c]||(gi[c]=[])).push(n); });
  isolati.forEach(function(b,n){
    var cx=Math.floor(b.x/CE), cz=Math.floor(b.z/CE), a, c, k, q, o; b.vicini=[];
    for(a=-1;a<=1;a++) for(c=-1;c<=1;c++){ q=gi[(cx+a)+','+(cz+c)]; if(!q) continue; for(k=0;k<q.length;k++){ o=isolati[q[k]]; if(q[k]!==n && Math.hypot(o.x-b.x,o.z-b.z)<8.6) b.vicini.push(q[k]); } }
  });
})();
function vicoli(){ isolati.forEach(function(b){ var n=0, k; for(k=0;k<b.vicini.length;k++) if(isolati[b.vicini[k]].a0>.5) n++; b.vicoli=n>=3; }); }      // tre vicini abitati: negli anni tardi solo lì si cammina nei vicoli (il vicolo fra case lasciate sparisce: js/base.js)
/* ---------- i passanti dei vicoli (4 dicembre 2026) ----------
   L'utente: «Perchè le persone camminano al di fuori delle strade alle volte?». Prima chi abitava un isolato con dei vicini girava attorno alla casa sui quattro lati, anche dove
   non c'era un vicolo: il 28% dei piedi stava sul battuto (src/prove/tappeto-3dic, classe «gente»). Ora cammina sulla rete: dalla porta di casa, sul vicolo disegnato che corre
   lungo la casa (RM.vicoliLinee, js/citta.js), fino al capo; se il capo arriva a una via, svolta e la percorre per un tratto (da 40 a 120 m), poi torna indietro e rientra in casa:
   sulla soglia sparisce per qualche secondo. Dove il vicolo è cieco torna indietro al capo. Il percorso è fisso per persona (dal numero della persona e dalle case), e vale
   finché il vicolo c'è (fino all'anno in cui un monumento lo copre). Quale vicolo, quale capo, quanto lungo il tratto di via: schema, detto nel piede. */
var VLI=RM.vicoliLinee||[], gVL={}, gVie={}, CVL=4, CVV=8;
VLI.forEach(function(L,l){ for(var k=0;k<L.n;k++){ var c=Math.floor(L.p[k*4]/CVL)+','+Math.floor(L.p[k*4+1]/CVL); (gVL[c]||(gVL[c]=[])).push(l,k); } });
vie.forEach(function(v,vi){ v.p.forEach(function(q,pi){ var c=Math.floor(q.x/CVV)+','+Math.floor(q.z/CVV); (gVie[c]||(gVie[c]=[])).push(vi,pi); }); });
function viaVicina(x,z,dmax){ var cx=Math.floor(x/CVV), cz=Math.floor(z/CVV), m=dmax*dmax, r=null, a, c, k, q, pt, dd;      // [via, punto] della via più vicina entro dmax
  for(a=-1;a<=1;a++) for(c=-1;c<=1;c++){ q=gVie[(cx+a)+','+(cz+c)]; if(!q) continue; for(k=0;k<q.length;k+=2){ pt=vie[q[k]].p[q[k+1]]; dd=(pt.x-x)*(pt.x-x)+(pt.z-z)*(pt.z-z); if(dd<m){ m=dd; r=[q[k],q[k+1]]; } } }
  return r; }
isolati.forEach(function(b){ b.vl=[]; if(!VLI.length) return;      // i vicoli che corrono lungo la casa: per ognuno il campione più vicino (la porta)
  var ca=Math.cos(b.ry), sa=Math.sin(b.ry), r=Math.hypot(b.w,b.d)/2+.8, x0=Math.floor((b.x-r)/CVL), x1=Math.floor((b.x+r)/CVL), z0=Math.floor((b.z-r)/CVL), z1=Math.floor((b.z+r)/CVL), best={}, i, j, k, q;
  for(i=x0;i<=x1;i++) for(j=z0;j<=z1;j++){ q=gVL[i+','+j]; if(!q) continue;
    for(k=0;k<q.length;k+=2){ var L=VLI[q[k]], x=L.p[q[k+1]*4]-b.x, z=L.p[q[k+1]*4+1]-b.z, lx=x*ca-z*sa, lz=x*sa+z*ca, ex=Math.max(0,Math.abs(lx)-b.w/2), ez=Math.max(0,Math.abs(lz)-b.d/2), d=Math.hypot(ex,ez);
      if(d>0 && d<.75 && L.n>=3 && (!best[q[k]] || d<best[q[k]][1])) best[q[k]]=[q[k+1],d]; } }
  Object.keys(best).sort(function(a,c){ return a-c; }).forEach(function(l){ b.vl.push([+l,best[l][0]]); }); });
var rotte=new Array(N*PER_ISOLATO), rT=new Float32Array(N*PER_ISOLATO), rV=new Float32Array(N*PER_ISOLATO), rS=new Uint16Array(N*PER_ISOLATO), PAUSA=.7;      // rT: dove sta lungo il percorso (sotto zero: dentro casa); rV: unità al secondo
function rotta(j,b){      // il percorso della persona j, che abita b: [x, z, y, lunghezza fin lì] per punto, in unità
  var c=b.vl[Math.min(b.vl.length-1,(hh(j,11)*b.vl.length)|0)], L=VLI[c[0]], k=c[1], dir, P=[], i, lat=(hh(j,14)-.5)*.9, sx, sz, ux, uz, ul;
  if(L.c1 && !L.c0) dir=1; else if(L.c0 && !L.c1) dir=-1; else dir=hh(j,12)<.5?-1:1;
  for(i=k;i>=0 && i<L.n;i+=dir){ var a=Math.max(0,i-1), e=Math.min(L.n-1,i+1); ux=L.p[e*4]-L.p[a*4]; uz=L.p[e*4+1]-L.p[a*4+1]; ul=Math.hypot(ux,uz)||1;
    P.push(L.p[i*4]-uz/ul*lat*L.p[i*4+3], L.p[i*4+1]+ux/ul*lat*L.p[i*4+3], L.p[i*4+2]+(L.s?L.s[i]*lat*((ux*L.nz-uz*L.nx)<0?-1:1):0)); }      // un poco di qua o di là dalla mezzeria, dentro il vicolo
  if(dir>0?L.c1:L.c0){ var ex=P[P.length-3], ez=P[P.length-2], w=viaVicina(ex,ez,2.5);      // il capo sulla via: si svolta e si va avanti per un tratto
    if(w){ var v=vie[w[0]], sv=hh(j,13)<.5?-1:1, m=2+((hh(j,15)*5)|0), lv=(hh(j,16)-.5)*1.2*v.larga, p0;
      for(i=w[1], p0=0;p0<=m && i>=0 && i<v.p.length;i+=sv, p0++){ var a2=v.p[Math.max(0,i-1)], e2=v.p[Math.min(v.p.length-1,i+1)]; ux=e2.x-a2.x; uz=e2.z-a2.z; ul=Math.hypot(ux,uz)||1;
        var xn=v.p[i].x-uz/ul*lv, zn=v.p[i].z+ux/ul*lv, xo=P[P.length-3], zo=P[P.length-2], s4, yn;
        for(s4=1;s4<=8;s4++){ var xs=xo+(xn-xo)*s4/8, zs=zo+(zn-zo)*s4/8; yn=RM.quotaStrada?RM.quotaStrada(xs,zs):null; if(yn==null) yn=suVicolo(xs,zs); P.push(xs,zs,yn!=null?yn:hVia(xs,zs)); } } } }      // sulla via un punto ogni 2,5 m, sul lastricato disegnato
  var n=P.length/3, R=new Float32Array(n*4), s=0;
  for(i=0;i<n;i++){ if(i) s+=Math.hypot(P[i*3]-P[i*3-3],P[i*3+1]-P[i*3-2]); R[i*4]=P[i*3]; R[i*4+1]=P[i*3+1]; R[i*4+2]=P[i*3+2]; R[i*4+3]=s; }
  rT[j]=hh(j,17)*s; rV[j]=(hh(j,18)<.5?-1:1)*(.11+.07*hh(j,19)); rS[j]=0;
  return {p:R, n:n, L:s, fino:L.fino}; }

/* ---------- la gente nelle case (4 dicembre 2026) ----------
   L'utente: «Fai vedere anche delle persone all'interno delle case?». Persone ferme, scelte una volta per anno (genteCase, da modVita) e disegnate solo da vicino, con le
   figure dei passanti (figureVicine): nessun disegno né programma in più, nulla da lontano, nulla in «bassa» e di notte (la gente è in casa).
   Dove: sulla soglia delle botteghe al piano terra delle insulae, solo dove davanti passa una via o un vicolo (Smith, «Taberna»: la bottega aperta sulla strada); nel cortile
   dell'insula a L; nel peristilio e nell'atrio della domus; sui balconi fino al 367 (Ammiano XXVII 9, 10: Pretestato fa togliere i balconi); nei nuclei altomedievali
   nel cortile, nell'orto e sulla scala esterna della casa a due piani. Quante: secondo la gente per lotto dell'anno (popolazione divisa per i lotti abitati, rispetto a
   REF_LOTTO), scelte dal posto (RM.grana, mai rnd); stato funzione del solo anno. Numero, posti e pose sono uno schema, detto nel piede. */
var CC=false, CG={n:0, p:new Float32Array(0), g:{}}, CGC=6, REF_LOTTO=380, SOGLIA=[.055,.1,.16,.23,.31,.4];      // SOGLIA: quanto fuori dal muro si cerca il lastricato davanti a una bottega (unità)
function suVicolo(x,z,marg){ var mg=marg==null?-.03:marg, cx=Math.floor(x/CVL), cz=Math.floor(z/CVL), a, c, k, q, L, i, e, best=null, bd=1e9;      // la quota del vicolo disegnato in un punto, o null; marg: quanto oltre l'orlo (le fontane, 4 dicembre 2026; di norma 3 cm dentro)
  for(a=-1;a<=1;a++) for(c=-1;c<=1;c++){ q=trattiVL.get((cx+a)*4096+cz+c); if(!q) continue;
    for(k=0;k<q.length;k+=2){ L=VLI[q[k]]; i=q[k+1]; if(i>=L.n-1) continue; e=i+1;
      var ax=L.p[i*4], az=L.p[i*4+1], bx=L.p[e*4], bz=L.p[e*4+1], fascia=Math.max(L.p[i*4+3],L.p[e*4+3])+mg+1e-9;
      if(x<Math.min(ax,bx)-fascia || x>Math.max(ax,bx)+fascia || z<Math.min(az,bz)-fascia || z>Math.max(az,bz)+fascia) continue;
      var ux=bx-ax, uz=bz-az, l2=ux*ux+uz*uz||1e-9, t=Math.max(0,Math.min(1,((x-ax)*ux+(z-az)*uz)/l2)), d=Math.hypot(x-ax-ux*t,z-az-uz*t), hw=L.p[i*4+3]+(L.p[e*4+3]-L.p[i*4+3])*t;
      if(d<hw+mg && d<bd){ bd=d; best=L.p[i*4+2]+(L.p[e*4+2]-L.p[i*4+2])*t; } } }
  return best; }
function dentroBox(o,x,z,m){ var c2=Math.cos(o.ry), s2=Math.sin(o.ry), dx=x-o.x, dz=z-o.z; return Math.abs(dx*c2-dz*s2)<o.w/2+m && Math.abs(dx*s2+dz*c2)<o.d/2+m; }
/* Stesse nove celle e stesso ordine di visita, anche a pari distanza. La città è entro ±3400 unità, ben meno di 4096 celle per lato.
   Le zone qui comprendono anche quelle senza quota. Si conserva la finestra originale di 45 unità, inclusi i bordi. */
var trattiVL=new Map(), zoneVita=new Map(), nZoneVita=-1;
Object.keys(gVL).forEach(function(k){ var p=k.split(','); trattiVL.set(+p[0]*4096+Number(p[1]),gVL[k]); });
function indicizzaZoneVita(){
  zoneVita.clear(); nZoneVita=RM.zone.length;
  RM.zone.forEach(function(q){
    for(var a=Math.floor((q.x-45)/20)-1;a<=Math.floor((q.x+45)/20)+1;a++)
      for(var b=Math.floor((q.z-45)/20)-1;b<=Math.floor((q.z+45)/20)+1;b++){
        var k=a*4096+b, L=zoneVita.get(k); if(!L) zoneVita.set(k,L=[]); L.push(q);
      }
  });
}
function zonaFino(x,z){
  if(nZoneVita!==RM.zone.length) indicizzaZoneVita();
  var L=zoneVita.get(Math.floor(x/20)*4096+Math.floor(z/20)), fino=9999, i, q;
  if(!L) return fino;
  for(i=0;i<L.length;i++){ q=L[i]; if(Math.abs(x-q.x)>45 || Math.abs(z-q.z)>45) continue;
    if(RM.dZona(q,x,z)<q.r+(q.a?q.t||0:0)+.05){ if(!(q.dal>0)) return -1; fino=Math.min(fino,q.dal-6); } } return fino; }
function fuoriAperto(x,z){ return RM.distFiume(x,z)<2.6 || (RM.MURA && RM.distLinea(x,z,RM.MURA,true)<.5); }
function scalaEsterna(o){ var xa=o.t===0?.5:.2, x1=Math.min(xa,.5)-.06, u=.7, lx=(x1-.4*u)*o.w, lz=-.5375*o.d, c2=Math.cos(o.ry), s2=Math.sin(o.ry);      // a metà della scala di geoSolarata (js/citta.js), salendo
  return {x:o.x+lx*c2+lz*s2, z:o.z-lx*s2+lz*c2, y:o.y+.44*u*(o.h+.15+(o.dh||0)), yaw:Math.atan2(-c2,s2)}; }
function preparaCase(){ CC=true;      // i posti possibili di ogni casa, una volta sola (non dipendono dall'anno)
  isolati.forEach(function(b,n){ var L=b.cg=[], ca=Math.cos(b.ry), sa=Math.sin(b.ry), k;
    function metti(o){ o.r=RM.grana(n*17+L.length*5+3,o.k.charCodeAt(0)*7+11); L.push(o); }
    function dentro(k2,lx,lz,yf){ var lx2=lx*b.w, lz2=lz*b.d, x=b.x+lx2*ca+lz2*sa, z=b.z-lx2*sa+lz2*ca, fi=zonaFino(x,z); if(fi<0) return; metti({k:k2, x:x, z:z, yf:yf, yaw:RM.grana(n+7,L.length+41)*6.283, fino:fi}); }
    if(b.tipo<=2) (b.fm===6?[2,3]:[0,1,2,3]).forEach(function(f){      // le botteghe: sulla soglia, verso la via o il vicolo
      var a=b.ry+f*Math.PI/2, ox=Math.sin(a), oz=Math.cos(a), e0=(f%2?b.w:b.d)/2, lun=f%2?b.d:b.w, tx=Math.cos(a), tz=-Math.sin(a);
      [-.36,-.18,0,.18,.36].forEach(function(u,q){ var x, z, y=null, s;
        for(s=0;s<SOGLIA.length && y==null;s++){ x=b.x+ox*(e0+SOGLIA[s])+tx*u*lun; z=b.z+oz*(e0+SOGLIA[s])+tz*u*lun; y=RM.quotaStrada?RM.quotaStrada(x,z):null; if(y==null) y=suVicolo(x,z); }      // davanti alla bottega, sul primo lastricato entro 4 m dal muro
        if(y==null || fuoriAperto(x,z)) return;
        if(b.vicini.some(function(v){ return dentroBox(isolati[v],x,z,.03); })) return;
        var fi=zonaFino(x,z); if(fi<0) return;
        metti({k:'b', x:x, y:y, z:z, yaw:a+(RM.grana(n*7+f,q*13+5)-.5)*1.2, fino:fi}); }); });
    if(b.fm===6) [[.12,.3],[.3,.12],[.3,.32]].forEach(function(p){ dentro('c',p[0],p[1],.038); });      // il cortile dell'insula a L (forma 6)
    if(b.fm===3){ [[0,-.34],[0,-.16],[-.1,-.25],[.1,-.25]].forEach(function(p){ dentro('p',p[0],p[1],.329); }); dentro('a',0,.17,.303); }      // domus: i vialetti del peristilio, l'orlo della vasca dell'atrio
    if(b.fm===7){ [[0,-.355],[0,-.215],[-.12,-.3],[.12,-.3]].forEach(function(p){ dentro('p',p[0],p[1],.449); }); dentro('a',0,.245,.423); }
    if(b.bal) [-.3,0,.3].forEach(function(u){ var p=RM.postoBalcone&&RM.postoBalcone(b,u); if(p) metti({k:'l', x:p[0], y:p[1]+.005, z:p[2], yaw:p[3], fino:368}); });      // fino al 367 (Ammiano)
    var P=b.medP; if(P && b.medDa<=852){      // il nucleo altomedievale
      var box=P.case.concat(b.villa||[]), c0=b.cortile||[b.x,b.z];
      var libero=function(x,z){ if(box.some(function(o){ return dentroBox(o,x,z,.06); })) return false; if(P.poz && Math.hypot(x-P.poz.x,z-P.poz.z)<.15) return false; return !fuoriAperto(x,z); }
      for(k=0;k<6;k++){ var an=k*1.047+RM.grana(n,k+90)*.8, r=.12+.14*RM.grana(n+3,k+97), x=c0[0]+Math.cos(an)*r, z=c0[1]+Math.sin(an)*r;
        if(!libero(x,z) || dentroBox(P.orto,x,z,.03)) continue; var fi=zonaFino(x,z); if(fi<0) continue; metti({k:'m', x:x, y:RM.hSuolo(x,z), z:z, yaw:an+Math.PI+(RM.grana(n,k+77)-.5), fino:fi}); }
      [[-.22,.18],[.2,-.15]].forEach(function(p,q){ var o=P.orto, lx=p[0]*o.w, lz=p[1]*o.d, c2=Math.cos(o.ry), s2=Math.sin(o.ry), x=o.x+lx*c2+lz*s2, z=o.z-lx*s2+lz*c2;
        if(!libero(x,z)) return; var fi=zonaFino(x,z); if(fi<0) return; metti({k:'o', x:x, y:RM.hSuolo(x,z), z:z, yaw:RM.grana(n+q,61)*6.283, fino:fi}); });
      P.case.forEach(function(o,i){ if(o.t<2){ var s=scalaEsterna(o); metti({k:'S', x:s.x, y:s.y, z:s.z, yaw:s.yaw, fino:9999, i:i}); } });
      (b.villa||[]).forEach(function(o,i){ if(o.sol){ var s=scalaEsterna(o); metti({k:'V', x:s.x, y:s.y, z:s.z, yaw:s.yaw, fino:9999, i:i}); } }); }
    L.sort(function(p,q){ return p.r-q.r; }); }); }
var CONTA_CASE={}, CASE_Q=.12, ANELLI=[];      // ANELLI: gli spostamenti di cella attorno alla camera, dal più vicino (dx, dz, distanza)
(function(){ var a, e, L=[]; for(a=-8;a<=8;a++) for(e=-8;e<=8;e++) L.push([a,e,Math.max(0,Math.hypot(a,e)-.75)]); L.sort(function(p,q){ return p[2]-q[2]; }); L.forEach(function(p){ ANELLI.push(p[0],p[1],p[2]); }); })();
/* Un saluto sulla stessa fronte, senza spostare i piedi. Si decide solo
   quando cambia la gente della casa. Distanze e gesti a schema. */
function affacciaCoppia(p,tipi,da,b){
  if(p.length-da<10) return;
  var ca=Math.cos(b.ry), sa=Math.sin(b.ry);
  for(var i=da;i<p.length;i+=5) if(tipi[i/5]==='b'){
    for(var j=i+5;j<p.length;j+=5) if(tipi[j/5]==='b'){
      var x=p[j]-p[i], z=p[j+2]-p[i+2], d=x*x+z*z;
      if(d<.0081 || d>.64 || Math.abs(p[i+1]-p[j+1])>.035) continue;      // 14 dicembre 2026 (riserva 1306): fino a 8 m (prima 5): i posti sulla soglia distano quasi sempre più di 5 m, e in tutta la città nasceva una coppia sola
      if(Math.round((p[j+3]-b.ry)*2/Math.PI)!==Math.round((p[i+3]-b.ry)*2/Math.PI)) continue;
      var lato=Math.round((p[i+3]-b.ry)*2/Math.PI);
      if(Math.abs(lato%2?x*ca-z*sa:x*sa+z*ca)>.075) continue;
      var a=Math.atan2(x,z);
      p[i+3]=a; p[j+3]=a+Math.PI;
      return;
    }
  }
}
function genteCase(anno){ if(!CC) preparaCase();
  var pop=D.interp(D.CURVE.popolazione.punti,anno), ab=0, n, b, k, o;
  for(n=0;n<N;n++) if(isolati[n].a0>.5) ab++;
  var kq=Math.max(.3,Math.min(1.2,pop/Math.max(1,ab)/REF_LOTTO)), qVil=RM.quanteVilla?RM.quanteVilla(anno):0, bassa=1-.42*RM.sfuma(470,720,anno), out=[], ks=[], C={botteghe:0, cortili:0, domus:0, balconi:0, nuclei:0};
  for(n=0;n<N;n++){ b=isolati[n]; if(!(b.a0>.5) || !b.cg.length) continue;
    var inizioCasa=out.length;
    var med=anno>=b.medDa+1.5, rom=anno<b.medDa, Y=b.alt*(b.nasce?1:bassa)+.15, g1=RM.grana(n*3+1,501), g2=RM.grana(n*3+2,503), g3=RM.grana(n*3+5,509);
    var vuole={b:rom?Math.round((1+2*g1)*kq):0, c:rom?1+(g2<.5*kq?1:0):0, p:rom?1+(g2<.6*kq?1:0):0, a:rom&&g3<.5?1:0, l:rom&&anno<368&&g3<.35*kq?1:0, m:0, o:0};
    if(med){ var nC=b.medP.case.length+(b.villa.length?Math.min(b.villa.length,Math.max(0,qVil-b.medP.case.length)):0); vuole.m=Math.min(4,1+Math.floor(nC/4)); vuole.o=g1<.6?1:0; }
    var qV=med&&b.villa.length?Math.min(b.villa.length,Math.max(0,Math.round(qVil)-b.medP.case.length)):0;
    for(k=0;k<b.cg.length;k++){ o=b.cg[k]; if(anno>=o.fino) continue;
      if(o.k==='S'||o.k==='V'){ if(!med || (o.k==='V' && (anno<775 || o.i>=qV || (b.villa[o.i].pienaCrollo && anno>=b.villa[o.i].pienaCrollo+.25))) || RM.grana(n*5+o.i,o.k==='S'?521:523)>=.4) continue; }      // nessuno sulla scala di una casetta crollata nella piena (js/citta.js, CROLLI_PIENA)
      else { if(!(vuole[o.k]>0)) continue; vuole[o.k]--; }
      var y=o.y!=null?o.y:Math.max(b.y-.15+o.yf*Y,o.k==='c'?RM.hSuolo(o.x,o.z):-1e9);
      out.push(o.x,y,o.z,o.yaw,((n*2654435761+k*40503)>>>0)%NP0); ks.push(o.k);
      C[o.k==='b'?'botteghe':o.k==='c'?'cortili':(o.k==='p'||o.k==='a')?'domus':o.k==='l'?'balconi':'nuclei']++; }
    affacciaCoppia(out,ks,inizioCasa,b);
  }
  var p=new Float32Array(out), g={}; for(k=0;k<p.length/5;k++){ var key=(Math.floor(p[k*5]/CGC)+2000)*4096+Math.floor(p[k*5+2]/CGC)+2000; (g[key]||(g[key]=[])).push(k); }
  CG={n:p.length/5, p:p, g:g, k:ks}; C.totale=CG.n; CONTA_CASE=C; }
RM.genteCaseConta=function(posti){ return posti?CG:CONTA_CASE; };      // per le prove: quante persone ferme nelle case quest'anno, per specie di posto (con posti: l'elenco)
/* ---------- i banconi delle botteghe (4 dicembre 2026) ----------
   L'utente: «Fai un check anche sulle fontane ed i negozi per le strade». Fonti lette (src/testi/vita-roma-fonti.md, «La strada: lettighe, carri, fontane, botteghe»):
   Marziale VII 61: prima di Domiziano il bottegaio aveva preso tutta la città («Abstulerat totam temerarius institor urbem»); dopo l'editto «Tonsor, copo, cocus, lanius sua
   limina servant»: ognuno sta sulla sua soglia, e la via è sgombra. Smith, «Taberna»: l'editto confinò le botteghe «within the areas of the houses». Ostia, Caseggiato del
   Termopolio (ostia-antica.org, I,II,5): «an L-shaped bar counter», rivestito di marmo di recupero, con le mensole a gradini; banconi così si vedono nelle fotografie guardate
   di Pompei («Thermopolium with counter holes…», «Marble surfaced counter of a thermopolium, Pompeii») e di Ostia: in muratura, alti circa un metro, il piano di marmo con le
   bocche dei dolii, sulla soglia della bottega aperta sulla strada. Quindi: niente banchi, tende o merce in mezzo alla via (Marziale); il bancone sta nella soglia, dentro il
   filo del muro per due terzi, e sporge appena. Dove: le botteghe a terra delle insulae abitate (la trama dei muri, texMuri in js/citta.js, ne ha sei per lato: i banconi
   stanno davanti a una di quelle porte), solo dove davanti passa una via o un vicolo, come la gente sulla soglia (preparaCase). Quante: un bancone in un'insula su quattro,
   scelto dal posto (RM.grana): quante botteghe fossero osterie non è nelle fonti lette, SCHEMA detto nel piede. Quando: finché la casa romana è abitata e fino al 600; dopo il
   VI secolo nessuna fonte letta parla di botteghe, e nelle case altomedievali non ce ne sono. Nessun disegno in più di notte o di giorno: è una maglia ferma a istanze. */
var BANCO_U=[-.416,-.25,-.083,.083,.25,.416], BANCO_FINE=600, BC=false;
/* Botteghe, fascicolo §6 e §7 bis. Una sola soglia per insula. Le righe più
   specifiche precedono il pane diffuso. via = indice in RM.STRADE, regione = 1..14,
   seme = b.seme facoltativo. Se presenti, i vincoli valgono insieme. Per esempio
   {nome:'pane',via:6,regione:4,quota:.05}. Quota per insula, non per porta.
   Le osterie seguono sempre i banconi esistenti, con la loro quota e il loro seme. */
var MESTIERI=[
  {nome:'osteria',quota:.25},
  /* Vico Sandaliario, sito a schema. Solo la soglia visibile del 264
     indicata nel riscontro, lontano dal vano interrato del 263. */
  {nome:'libreria',presso:[34.55,-7.02,.08],quota:1,massimo:1},
  /* Vie e quote date dalla sessione principale il 13 dicembre 2026 sul fascicolo
     botteghe-mestieri, §6. presso:[x,z,raggio] (aggiunta sua) tiene la riga entro un
     cerchio. Via 16 = vico Tusco, entro 25 m dall'asse; la Subura è un quartiere, non
     una via sola: il cerchio di 150 m a cavallo dell'Argileto, a monte del foro di Nerva. Stoffe: vico Tusco (Marziale XI 27) e Subura
     (iscrizioni); ferro: Subura (CIL VI 9399, una sola); macellerie «poche, nelle vie
     di quartiere»: nessun numero letto. Quante e in quale casa: SCHEMA, detto in pagina. */
  {nome:'stoffe',via:16,entro:2.5,quota:1,massimo:3},
  {nome:'ferro',via:null,presso:[45,-28,15],quota:1,massimo:1},
  {nome:'stoffe',via:null,presso:[45,-28,15],quota:1,massimo:2},
  {nome:'macelleria',via:null,quota:1/300},
  {nome:'pane',quota:1/180},
  /* Fulloniche, fascicolo §10. All'Esquilino è attestato il collegio.
     Numero, singole soglie e permanenza dopo il 400 sono uno schema.
     Per ultime, per lasciare gli altri mestieri alle loro porte. */
  {nome:'fullonica',presso:[127,-50,14],quota:1,massimo:3},
  {nome:'fullonica',quota:1/800,massimo:2}
];
var casellaVano={osteria:0,pane:1,macelleria:2,stoffe:3,ferro:4,libreria:5,fullonica:6}, soglieScelte=[];
function conBanco(n){ return RM.grana(n*5+2,591)<MESTIERI[0].quota; }
function scegliVani(liste){
  var libere=[], larghe=(window.RM_TOPO||{}).stradeLarghe||[];
  function porta(n,p){
    var b=isolati[n], lato=Math.round((p.yaw-b.ry)*2/Math.PI);
    var u=.5+((p.x-b.x)*Math.cos(p.yaw)-(p.z-b.z)*Math.sin(p.yaw))/(lato%2?b.d:b.w);
    /* Forma 0: due corpi sfalsati. Sulle pareti corte la trama ricomincia
       dall'angolo del corpo, non da quello del lotto (scatolaMuri). */
    var inizio=0, largo=1;
    if(b.fm===0){
      if(lato===0) largo=.62;
      if(lato===1){ inizio=.08; largo=.84; }
      if(lato===2){ inizio=.38; largo=.62; }
    }
    var q=Math.floor((u-inizio)*6);
    if(q<0 || q>=6 || (35+42.7*q)/256>largo) return 0;
    return 1+lato*6+q;
  }
  /* Riserva 1297. Solo se il banco è caduto fuori trama, cercare nello
     stesso isolato la porta intera più vicina. Misure da scatolaMuri,
     forma 0: posizione lungo il lato, lunghezza, distanza dal centro.
     Il codice +192 distingue il muro arretrato da quello principale. */
  function correggiBanco(b){
    var p=b.bc, scarto=Infinity, scelta=null;
    function tratto(f,inizio,largo,piano){
      var a=b.ry+f*Math.PI/2, ox=Math.sin(a), oz=Math.cos(a);
      var d=(f%2?b.w:b.d)*piano, l=f%2?b.d:b.w;
      for(var q=0;q<6 && 35+42.7*q<=256*largo;q++){
        var u=inizio+(21.5+42.7*q)/256-.5;
        var x=b.x+ox*d+oz*u*l, z=b.z+oz*d-ox*u*l;
        var distanza=Math.hypot(x-p.x,z-p.z);
        if(distanza>=scarto) continue;
        var t=sogliaBanco(b,ox,oz,d,oz,-ox,u,l);
        if(!t || t.fino<Math.min(p.fino,BANCO_FINE)) continue;
        t.yaw=a; t.fino=p.fino; t.porta=1+6*f+q+(piano<.5?192:0);
        scarto=distanza; scelta=t;
      }
    }
    tratto(0,0,.62,.5); tratto(0,.62,.38,.42);
    tratto(1,.08,.84,.5);
    tratto(2,0,.38,.42); tratto(2,.38,.62,.5);
    tratto(3,0,1,.5);
    return scelta;
  }
  function assegna(n,p,nome){
    var id=porta(n,p);
    if(BANCHI_CORRETTI && !id && nome==='osteria' && isolati[n].fm===0){      // 13 dicembre 2026, sessione principale: SPENTA (BANCHI_CORRETTI=false, qui sotto). Dei sei banconi spostati tre sono stati guardati: due finiscono sotto una porta rialzata di un metro sulla via (isolati 311 e 850), uno ha il vano dipinto mezzo interrato (isolato 35): riserva 1304
      var nuova=correggiBanco(isolati[n]);
      if(nuova){ sedeBanco[n]=p=nuova; id=p.porta; }
    }
    var fine=nome==='fullonica'?Math.min(p.fino,537):p.fino;      // dal taglio degli acquedotti spente per scelta del modello
    if(id) soglieScelte.push({n:n,fino:fine,codice:id+24*casellaVano[nome],nome:nome,x:p.x,z:p.z,yaw:p.yaw});      // nome, x, z e yaw servono solo alle prove (RM.vaniScelti, aggiunta della sessione principale)
  }
  isolati.forEach(function(b,n){
    if(b.tipo>2) return;
    if(b.bc && conBanco(n)) assegna(n,b.bc,'osteria');
    else if(!b.nasce) libere.push(n);
  });
  var prese=new Set(), zonaFolloni=null;
  MESTIERI.slice(1).forEach(function(r){
    if(!(r.quota>0) || casellaVano[r.nome]==null) return;
    if(r.nome==='fullonica' && r.presso) zonaFolloni=r.presso;
    var scelte=[], totale=0, via=r.via==null?null:RM.STRADE[r.via];
    if(r.via!=null && !via) return;
    function sullaVia(p){
      if(r.presso && Math.hypot(p.x-r.presso[0],p.z-r.presso[1])>r.presso[2]) return false;
      if(r.nome==='fullonica' && !r.presso && zonaFolloni &&
         Math.hypot(p.x-zonaFolloni[0],p.z-zonaFolloni[1])<=zonaFolloni[2]) return false;
      if(!via) return true;
      var x=p.x+.15*Math.sin(p.yaw), z=p.z+.15*Math.cos(p.yaw);
      return RM.distLinea(x,z,via,false)<=(r.entro!=null?r.entro:(larghe[r.via]||.6)+.25);      // entro (sessione principale): le soglie candidate sono quelle dei banconi, che non stanno mai sul ciglio della via; senza un «entro» largo nessuna cade «sulla via» e la riga resta vuota
    }
    isolati.forEach(function(b){
      if(b.tipo<=2 && !b.nasce && r.via==null && ammette(b)) totale++;
    });
    function ammette(b){
      return (r.regione==null || (b.regF==null?b.reg:b.regF)+1===r.regione) &&
        (r.seme==null || b.seme===r.seme);
    }
    libere.forEach(function(n){
      var b=isolati[n]; if(prese.has(n) || !liste[n] || !ammette(b)) return;
      var p=liste[n].find(function(q){ return q.fino>235 && porta(n,q) && sullaVia(q); });
      if(!p) return;
      if(via) totale++;
      scelte.push({n:n,p:p,ordine:RM.grana(b.seme,613+casellaVano[r.nome])});
    });
    scelte.sort(function(a,b){ return a.ordine-b.ordine; });
    var quanti=Math.min(scelte.length,Math.round(totale*Math.min(1,r.quota)));
    if(r.massimo!=null) quanti=Math.min(quanti,r.massimo);
    for(var i=0;i<quanti;i++){ var s=scelte[i]; assegna(s.n,s.p,r.nome); prese.add(s.n); }
  });
}
function vaniAnno(anno){
  soglieScelte.forEach(function(s){
    var b=isolati[s.n], aperta=anno<BANCO_FINE && b.a0>.5 && anno<b.medDa && anno<s.fino;
    RM.vanoCasa(s.n,aperta?s.codice:0);
  });
}
/* Stessi controlli della ricerca ordinaria, anche al centro dei vani
   delle due ali. Non modificare la soglia conservata nel lotto. */
function sogliaBanco(b,ox,oz,e0,tx,tz,u,lun){
  var x=b.x+ox*e0+tx*u*lun, z=b.z+oz*e0+tz*u*lun;
  var y=null;
  for(var s=0;s<4 && y==null;s++){
    var xs=b.x+ox*(e0+SOGLIA[s])+tx*u*lun, zs=b.z+oz*(e0+SOGLIA[s])+tz*u*lun;
    y=RM.quotaStrada?RM.quotaStrada(xs,zs):null;
    if(y==null) y=suVicolo(xs,zs);
  }
  if(y==null || y-b.y>.25 || y-b.y<-.1 || fuoriAperto(x,z)) return null;
  if(b.vicini.some(function(v){ return dentroBox(isolati[v],x+ox*.06,z+oz*.06,.02); })) return null;
  var fi=zonaFino(x+ox*.06,z+oz*.06);
  return fi<0?null:{x:x,z:z,y:y,yaw:0,fino:fi};
}
var sedeBanco=[], BANCHI_CORRETTI=false;
function preparaBanconi(){ BC=true; var liste=[];
  isolati.forEach(function(b,n){ b.bc=null; if(b.tipo>2 || b.fm===6 || b.fm===7) return;
    var L=[], f, q;
    for(f=0;f<4;f++){ var a=b.ry+f*Math.PI/2, ox=Math.sin(a), oz=Math.cos(a), e0=(f%2?b.w:b.d)/2, lun=f%2?b.d:b.w, tx=Math.cos(a), tz=-Math.sin(a);
      for(q=0;q<BANCO_U.length;q++){
        var t=sogliaBanco(b,ox,oz,e0,tx,tz,BANCO_U[q],lun);
        if(t){ t.yaw=a; t.r=RM.grana(n*13+f*7+q,587); L.push(t); }
      }
    }
    if(L.length){ L.sort(function(p,o){ return p.r-o.r; }); b.bc=L[0]; liste[n]=L; } });
  scegliVani(liste); }
var mBanchi=null;
function faiBanchi(){ var geoBanco=(function(){ var B=new Pz(), MAR=RM.col(0xeee8dc), MUR=RM.col(0x9b8064), BOC=RM.col(0x2a1f18);      // in metri, la fronte verso +z (la strada); x lungo il muro. 4 dicembre 2026, ritocco: intonaco caldo e marmo più chiaro (prima un grigio che in ombra sembrava cemento)
  function facce(g,quali){ var q=g.toNonIndexed(), P=q.attributes.position.array, Nn=q.attributes.normal.array, p=[], nn=[];      // solo le facce che si vedono (ordine di BoxGeometry: +x, -x, +y, -y, +z, -z)
    quali.forEach(function(f){ for(var i=f*18;i<f*18+18;i++){ p.push(P[i]); nn.push(Nn[i]); } });
    var r=new THREE.BufferGeometry(); r.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); r.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3)); return r; }
  /* 4 dicembre 2026, ritocco (riserva 547): prima un blocco lungo 2,3 m che chiudeva quasi tutta la porta larga 3. Il bancone a L di Ostia (I,II,5) lascia l'ingresso: qui il braccio
     corto sulla soglia, 1,3 m contro lo stipite sinistro (da -1,45 a -0,15 m: resta libero 1,6 m del vano); il braccio lungo va dentro la bottega, che nel modello è un muro pieno,
     e non si disegna. Il piano di marmo sporge 3 cm attorno al corpo; due bocche di dolii tonde. 30 triangoli. */
  B.metti(facce(scat(1.3,.94,.62,-.8,.47,.17),[0,1]),MUR).metti(facce(scat(1.36,.06,.68,-.8,.97,.17),[0,1,2,4]),MAR);      // il corpo intonacato (fianchi e fronte) e il piano di marmo; sporge 48 cm dal muro (prima 25: il resto stava dentro il muro pieno della bottega e da vicino si vedeva una lastra); fondo e retro non si vedono
  /* Lastre di reimpiego come confronto dal Caseggiato del Termopolio a Ostia (I,II,5).
     Tagli e toni a schema. Sei triangoli sul fronte, otto per ciascuna bocca: 34 in tutto
     (13 dicembre 2026: a sei lati, da vicino e dall'alto, le bocche si leggevano come esagoni). */
  function lastra(x,w,col){ B.metti(new THREE.PlaneGeometry(w,.94).translate(x,.47,.48),RM.col(col)); }
  lastra(-1.28,.34,0xb49675); lastra(-.845,.53,0xe3d8bf); lastra(-.365,.43,0xc3b5a2);
  [-1.12,-.5].forEach(function(x){ B.metti(new THREE.CircleGeometry(.15,8).rotateX(-Math.PI/2).translate(x,1.002,.2),BOC); });      // le bocche dei dolii, fuori dal filo del muro
  return B.geometria(Math.max(1,N)); })();
  mBanchi=new THREE.InstancedMesh(geoBanco,matAn,Math.max(1,N)); mBanchi.count=0; mBanchi.visible=false; mBanchi.frustumCulled=false; mBanchi.castShadow=false; mBanchi.receiveShadow=true; mBanchi.userData.gruppo='vita'; RM.scene.add(mBanchi);
  mBanchi.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(Math.max(1,N)*3).fill(1),3); }      // fatta alla prima chiamata: Pz e il materiale degli animali stanno più sotto nel file
var CONTA_BANCHI=0;
function banconiAnno(anno){ if(!BC) preparaBanconi(); if(!mBanchi) faiBanchi();
  var o=new THREE.Object3D(), n=0, k, b;
  if(anno<BANCO_FINE) for(k=0;k<N;k++){ b=isolati[k]; if(!b.bc || !(b.a0>.5) || anno>=b.medDa || anno>=b.bc.fino) continue;
    if(!conBanco(k)) continue;      // un'insula su quattro
    var sede=sedeBanco[k]||b.bc;
    o.position.set(sede.x,sede.y,sede.z); o.rotation.set(0,sede.yaw,0); o.scale.setScalar(1); o.updateMatrix(); mBanchi.setMatrixAt(n++,o.matrix); }
  vaniAnno(anno);
  mBanchi.count=n; mBanchi.visible=n>0; mBanchi.instanceMatrix.needsUpdate=true; CONTA_BANCHI=n; }
RM.banconiConta=function(){ return CONTA_BANCHI; };      // per le prove
RM.vaniScelti=function(){ if(!BC) preparaBanconi(); return soglieScelte; };      // per le prove: le soglie col mestiere dipinto nel vano

/* ---------- i luoghi dove la gente si raccoglie ----------
   Per ogni luogo: centro e semiassi (unità della scena), n = quante figure al pieno (gradino «media», PC), anni, e se il numero segue la popolazione (di norma sì) o resta fisso
   (i poveri e i pellegrini, che crescono mentre la città cala). anello: si sta solo nella corona esterna. mon: il luogo vive finché il monumento è «in uso».
   I quattro di prima (fidato) sono piazze lastricate senza ostacoli; per gli altri i posti si provano uno per uno (liberoQui, più sotto): niente figure dentro un edificio. */
var LUOGHI=[
  {id:'foro', x:-1.26,z:1.57,ax:6.1,az:3.9, n:240, fidato:true, poli:[[0.86,0.37],[3.37,1.78],[4.31,2.57],[3.33,4.49],[2.99,5.13],[2.53,5.35],[1.45,4.83],[0.24,4.25],[-2.85,2.8],[-4.71,1.94],[-6.83,1.17],[-6.42,0.49],[-6.53,0.45],[-6.28,0],[-5.2,0.48],[-4.06,-1.94],[-3.86,-2.2],[-1.19,-0.77]]},      // il Foro Romano; 21 dicembre 2026 (giro dei Fori): solo dentro il contorno nuovo della piazza (FR_PIAZZA di js/monumenti.js portato sulla scena e ristretto del 3% verso il centro, dentro il gradino); prima l'ellisse x -1.2, z 1.6, 5.5 x 2.2
  {id:'foroTraiano', x:-.61,z:-27.27,ax:7.4,az:7.4, n:150, fidato:true, poli:[[-7.18,-28.52],[-.77,-33.95],[4.96,-27.2],[4.1,-25.43],[.44,-22.32],[-2.22,-22.68]]},                // il foro di Traiano: 24 dicembre 2026 la piazza ristretta fra le file di colonne (x +-4,2 e z da -4,35 a 5,3 in locale), contorno in coordinate del mondo; prima un'ellisse (4,5 x 3,5) attorno all'origine della voce (21 dicembre 2026: -1.158, -27.917)
  {id:'colosseo', x:58.07,z:25.72,ax:13.5,az:12, anello:.82, n:200, fidato:true, poli:[[46,15.2],[54.6,14],[61,15.6],[62.4,17],[65.9,18.3],[68.8,20],[70.6,26],[68.6,32],[62,35.8],[55,36.8],[48,34.4],[43,32],[41.5,28.6],[46,28.4],[46,25.4],[41.5,25.2],[43,20]]},             // la spianata attorno al Colosseo
  {id:'pantheon', x:-70.88,z:-76.5,ax:4,az:3, n:80, fidato:true},                           // la piazza davanti al Pantheon
  {id:'caracalla', x:61.1,z:149.75,ax:18,az:18, anello:.4, n:70, mon:'caracalla', a:537},    // terme: i nobili «con circa cinquanta servi» (Ammiano XXVIII 4, 9); i ladri di vesti nelle terme (Digesto I 15, 3, 5); chiuse dal 537 (Procopio V 19, 27); centro della voce caracalla di js/monumenti.js (11 dicembre 2026: prima (59; 150))
  {id:'diocleziano', x:99.49,z:-120.89,ax:19,az:19, anello:.4, n:70, mon:'diocleziano', a:537},      // 11 dicembre 2026 (terme, passo 2.2): segue la voce, prima (101; -122)
  {id:'termeTraiano', x:88.9,z:-.3,ax:14,az:12, anello:.4, n:60, mon:'traiano', a:537},      // 10 dicembre 2026: segue le terme portate al loro posto (riserva 908); 11 dicembre (passo a bis): il centro nuovo del recinto, 14,5 m più a est-sud-est (prima 87,7; -1,2)
  {id:'emporio', x:-102,z:131,ax:15,az:15, porto:true, n:110, mon:'emporio'},            // «mercati sul fiume»: banchine, magazzini di Galba «vino et oleo» (Platner, Emporium e Horrea Galbae); in uso finché il modello lo tiene (430)
  {id:'pietro493', x:-240.5,z:-108,ax:2.2,az:2.6, n:24, da:493, a:540, fisso:true},     // Teodorico dava ogni anno grano ai mendicanti presso San Pietro, tolto verso il 540 (Procopio, Storia segreta 26, 29-30); la forma della distribuzione non è detta: si vede solo la gente
  {id:'pietro800', x:-241,z:-112.5,ax:1.6,az:1.4, n:18, da:800, a:853, fisso:true},     // Leone III: casa e bagno «pro subsidiis Christi pauperum atque peregrinorum» a destra dei gradini dell'atrio (Liber Pontificalis, Leone III, c. LXXXIX); la casa non è nel modello
  {id:'trivio', x:-12.4,z:-92.2,ax:1.7,az:1.7, anello:.4, n:8, da:537, a:800, fisso:true}      // «fecit autem Belisarius xenodochium in via Lata» (Liber Pontificalis, Vigilio 2, in Platner, Xenodochia), presso Santa Maria in Trivio; fino a quando non è detto
];
(D.CHIESE||[]).forEach(function(c){ if(c[4]!=='diaconia') return; var p=RM.ll(c[1],c[2]), ch=(RM.CHIESE||[]).filter(function(q){ return q.nome===c[0]&&q.davanti; })[0]; if(ch) p=ch.davanti;      // davanti alla facciata della chiesa disegnata (js/nuclei.js, 28 novembre 2026)      // le diaconie (Liber Pontificalis, vita di Leone III: doni a San Giorgio, San Teodoro, Santa Maria in Cosmedin…): chi stava davanti è IPOTESI, poche figure
  LUOGHI.push({id:'diaconia '+c[0], x:p[0], z:p[1], ax:1.8, az:1.8, anello:.45, n:6, da:Math.max(600,c[3]), a:853, fisso:true}); });
var SCALA_L=RM.piccolo?.55:1, NL=0;
LUOGHI.forEach(function(L,k){ L.max=Math.ceil(L.n*SCALA_L*GMAX); L.i0=NL; NL+=L.max; L.da=L.da||0; L.a=L.a||9999; L.vis=0; L.ok=null; L.annoOk=-1e9; L.seme=901+k*37; });
/* carri e bestie da soma: quanti al massimo (gli strumenti a istanze più sotto) e chi li guida (una persona per ciascuno, tra la gente) */
var CARRI0=RM.piccolo?8:14, MULI0=RM.piccolo?16:30, NCAR=Math.round(CARRI0*GMAX*1.6)+12, NMUL=Math.round(MULI0*GMAX), NC=NCAR+NMUL, NRD=14;      // NRD: due ronde di sette vigili
var LETT0=RM.piccolo?2:4, NLET=Math.round(LETT0*GMAX), NLP=NLET*7;      // le lettighe (più sotto): sei portatori e l'anteambulo per ciascuna
var I_V=NR, I_L=I_V+NV, I_G=I_L+NL, I_C=I_G+NG, I_R=I_C+NC, NP0=I_R+NRD, I_LT=NP0, NP=NP0+NLP;      // dove comincia ogni gruppo nella fila delle persone; I_LT: i portatori delle lettighe (4 dicembre 2026), in coda, così la fila di prima non cambia (NP0)
var pos=new Float32Array(NP*3), col=new Float32Array(NP*3), giro=new Float32Array(NP), passo=new Float32Array(NP), piedi=new Float32Array(NP), forza=new Uint8Array(NP);      // piedi: la quota del suolo sotto ciascuno (le figure vicine stanno lì); forza: 1 = portatore (la veste col sacco in spalla)
var i, c;
for(i=0;i<NP;i++){ if(i<NP0){ giro[i]=rnd()*4; passo[i]=(rnd()<.5?-1:1)*(.02+.035*rnd()); } else forza[i]=2; pos[i*3+1]=-60; }      // forza 2: i portatori delle lettighe, che non prendono numeri da rnd (la sequenza resta quella di prima); passo: il giro attorno all'isolato, lento come chi cammina (prima era tre volte più svelto)
function hh(j,s){ return (((j+(s||0)*7919)*2654435761)>>>0)/4294967296; }      // un numero fisso fra 0 e 1 per ogni persona

/* I viandanti: ognuno ha un tratto di via suo (centro e lunghezza) e lo percorre avanti e indietro a passo d'uomo; uno su tre sta fermo, a coppie, a parlare.
   Il tratto si sceglie a caso, con un peso: vie larghe più delle strette, dentro le mura molto più che fuori, case abitate vicine, i luoghi affollati dell'epoca.
   Si sceglie di nuovo quando cambiano gli anni (scegliVie): chi cammina dove la città si svuota passa dove si vive ancora. */
var CAMP=[]; vie.forEach(function(v,k){ var w0=Math.pow(v.larga/.6,1.6); v.p.forEach(function(q,i){ CAMP.push(k,i,w0*(RM.dentroMura(q.x,q.z)?1:.12)); }); });      // per ogni punto: via, indice, peso fisso
var NCAMP=CAMP.length/3, cumC=new Float32Array(NCAMP), annoVie=-1e9;
var wV=new Uint16Array(NV), wC=new Float32Array(NV), wR=new Float32Array(NV), wT=new Float32Array(NV), wVel=new Float32Array(NV), wLato=new Float32Array(NV), wFermo=new Uint8Array(NV);
for(i=0;i<NV;i++){ wR[i]=3+rndV()*9; wT[i]=(rndV()*2-1); wVel[i]=(rndV()<.5?-1:1)*(.055+.035*rndV()); wLato[i]=(rndV()-.5)*1.5; wFermo[i]=(i%6<(PERS_PRIMA?2:3))?1:0; }      // wR: mezzo tratto in punti (da 60 a 240 m); wVel: punti al secondo (un punto ogni due unità: da 1,1 a 1,8 m/s)
var GX=-450, GZ=-700, GC=10, GNX=90, GNZ=140, abit=new Float32Array(GNX*GNZ);      // la griglia delle case abitate (celle di 100 m)
function pesoLuoghi(x,z){ var s=0, k, L, d2, r; for(k=0;k<LUOGHI.length;k++){ L=LUOGHI[k]; if(!L.vis || L.fisso) continue; r=Math.max(L.ax,L.az)+6; d2=(x-L.x)*(x-L.x)+(z-L.z)*(z-L.z); if(d2<9*r*r) s+=1.6*(L.n/120)*Math.exp(-d2/(r*r)); } return s; }
function scegliVie(anno){
  annoVie=anno; abit.fill(0);
  isolati.forEach(function(b){ if(b.a0<=.5) return; var i=Math.floor((b.x-GX)/GC), k=Math.floor((b.z-GZ)/GC); if(i>=0&&k>=0&&i<GNX&&k<GNZ) abit[k*GNX+i]+=1; });
  var tot=0, j, a, b2, x, z, gi, gk, s;
  for(j=0;j<NCAMP;j++){ var q=vie[CAMP[j*3]].p[CAMP[j*3+1]]; x=q.x; z=q.z; gi=Math.floor((x-GX)/GC); gk=Math.floor((z-GZ)/GC); s=0;
    for(a=-1;a<=1;a++) for(b2=-1;b2<=1;b2++){ var ii=gi+a, kk=gk+b2; if(ii>=0&&kk>=0&&ii<GNX&&kk<GNZ) s+=abit[kk*GNX+ii]; }
    tot+=CAMP[j*3+2]*(.04+Math.min(1,s/7)+pesoLuoghi(x,z)); cumC[j]=tot; }      // quasi nessuno dove non abita più nessuno
  for(j=0;j<NV;j++){ var u=hh(j,3)*tot, lo=0, hi=NCAMP-1; while(lo<hi){ var m=(lo+hi)>>1; if(cumC[m]<u) lo=m+1; else hi=m; }
    var v=CAMP[lo*3], ci=CAMP[lo*3+1], np=vie[v].p.length; wV[j]=v; wC[j]=Math.max(1,Math.min(np-2,ci)); }
}

/* ---------- posti liberi: niente figure dentro un edificio, un muro, il fiume ----------
   Un posto è libero se non cade nel Tevere, su un isolato, sotto un'arcata d'acquedotto, sulle mura, e se un raggio dall'alto non incontra un monumento più alto di 2,2 m
   sopra il terreno (il lastricato e i gradini bassi vanno bene: lì la figura sta sulla pietra). Si prova al bisogno, pochi posti per fotogramma (sono i monumenti di quell'anno). */
var IDX_VITA=RM.scene.children.length;      // tutto ciò che è stato messo in scena prima della vita (terreno, monumenti, mura, case); le scene delle tappe vengono dopo
var ray=new THREE.Raycaster(), GIU=new THREE.Vector3(0,-1,0), ORIG=new THREE.Vector3(), ost=null, ostAnno=-1e9;
function ostacoli(anno){      // i monumenti visibili di quell'anno, con la loro scatola in pianta
  if(ost && Math.abs(anno-ostAnno)<1) return ost; ostAnno=anno; ost=[];
  for(var k=0;k<IDX_VITA;k++){ var c=RM.scene.children[k], g=c.userData.gruppo; if(c.userData.mon==='settecolonne'||!c.visible||!c.isMesh||c.isInstancedMesh||g==='suolo'||g==='strade'||g==='vita'||!c.geometry) continue;
    if(!c.userData.scatolaVita){ if(!c.geometry.boundingBox) c.geometry.computeBoundingBox(); c.updateMatrixWorld(true); c.userData.scatolaVita=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld); }
    var b=c.userData.scatolaVita; if(b.max.x-b.min.x>150 && b.max.z-b.min.z>150) continue;      // le maglie che coprono mezza città (acquedotti): le arcate si provano da RM.campateAcquedotti
    ost.push(c); }
  return ost; }
var grigliaIs={}; isolati.forEach(function(b,n){ var c=Math.floor(b.x/8)+','+Math.floor(b.z/8); (grigliaIs[c]||(grigliaIs[c]=[])).push(n); });
function suIsolato(x,z){ var cx=Math.floor(x/8), cz=Math.floor(z/8), i, j, k, q, b, dx, dz, ca, sa;
  for(i=-1;i<=1;i++) for(j=-1;j<=1;j++){ q=grigliaIs[(cx+i)+','+(cz+j)]; if(!q) continue;
    for(k=0;k<q.length;k++){ b=isolati[q[k]]; if((b.nasce && annoOra<b.nasce) || (b.via && annoOra>=b.via-1)) continue;      // ogni isolato è casa, rovina o orto murato; il Borgo solo da quando nasce; le case demolite per un monumento (via) non ci sono più
      ca=Math.cos(b.ry); sa=Math.sin(b.ry); dx=x-b.x; dz=z-b.z; if(Math.abs(dx*ca-dz*sa)<b.w/2+.25 && Math.abs(dx*sa+dz*ca)<b.d/2+.25) return true; } }
  return false; }
function liberoQui(x,z,anno){      // la quota dove stare, o NaN
  if(RM.distFiume(x,z)<3.3 || suIsolato(x,z)) return NaN;
  if(RM.MURA && RM.distLinea(x,z,RM.MURA,true)<.7) return NaN;
  var k, q; for(k=0;k<RM.campateAcquedotti.length;k++){ q=RM.campateAcquedotti[k]; if(Math.abs(x-q.x)<6 && Math.hypot(x-q.x,z-q.z)<1.2+q.len*.25) return NaN; }
  var h=RM.hSuolo?RM.hSuolo(x,z):RM.h(x,z), O=ostacoli(anno), alto=h;
  for(k=0;k<O.length;k++){ var b=O[k].userData.scatolaVita; if(x<b.min.x-.1||x>b.max.x+.1||z<b.min.z-.1||z>b.max.z+.1) continue;
    ORIG.set(x,b.max.y+5,z); ray.set(ORIG,GIU); ray.far=b.max.y+20; var hit=ray.intersectObject(O[k],false);
    if(hit.length){ var y=hit[0].point.y; if(y>h+.22) return NaN; if(y>alto) alto=y; } }
  return alto; }
function quotaPiano(x,z,anno){      // la faccia più alta entro 1,2 m dal suolo: lastricato e gradini
  var h=RM.hSuolo?RM.hSuolo(x,z):RM.h(x,z), O=ostacoli(anno), alto=h, k, b, hit;
  for(k=0;k<O.length;k++){ b=O[k].userData.scatolaVita; if(x<b.min.x||x>b.max.x||z<b.min.z||z>b.max.z||b.min.y>h+.12) continue;
    ORIG.set(x,h+.12,z); ray.set(ORIG,GIU); ray.far=.12; hit=ray.intersectObject(O[k],false); if(hit.length && hit[0].point.y>alto) alto=hit[0].point.y; }
  return alto; }
/* i posti di un luogo: candidati fissi (stesso seme a ogni visita), provati a gruppi nei fotogrammi (provaLuoghi) e tenuti per trent'anni */
function stessaRiva(x0,z0,x1,z1){ for(var t=0;t<=1;t+=.05) if(RM.distFiume(x0+(x1-x0)*t,z0+(z1-z0)*t)<2.6) return false; return RM.dentroMura(x0,z0)===RM.dentroMura(x1,z1); }      // senza passare il fiume né le mura
function candidati(L){ var r=RM.casuale(L.seme), out=[], tent=0, S=Math.min(300,L.max+40);
  while(out.length<S && tent<S*25){ tent++; var a=r()*6.2832, q=L.anello?Math.sqrt(L.anello*L.anello+(1-L.anello*L.anello)*r()):Math.sqrt(r()), x=L.x+Math.cos(a)*q*L.ax, z=L.z+Math.sin(a)*q*L.az;
    if(L.porto){ var df=RM.distFiume(x,z); if(df<3.5||df>11 || !stessaRiva(L.x,L.z,x,z)) continue; }      // l'Emporio: la striscia fra la banchina e il portico, sulla riva sinistra
    if(L.poli){ var p=L.poli, dP=false, i, j; for(i=0,j=p.length-1;i<p.length;j=i++){ if(((p[i][1]>z)!==(p[j][1]>z)) && x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0]) dP=!dP; } if(!dP) continue; }      // 21 dicembre 2026: un luogo col contorno (la piazza del Foro Romano) tiene solo i posti dentro
    out.push(x,z); }
  return out; }
function provaLuoghi(anno,budget){
  var t0=performance.now(), k, L;
  for(k=0;k<LUOGHI.length;k++){ L=LUOGHI[k]; if(!L.vis) continue;
    if(L.fidato){ if(!L.ok){ L.ok=candidati(L); L.okY=null; L.nOk=L.ok.length/2; }
      if(!L.okY || Math.abs(anno-L.annoOk)>=30){ var YF=L.provaY||(L.provaY=[]);      // 26 dicembre 2026: la quota vera del lastricato, posto per posto (prima un metro fisso sopra il terreno: dal 23 dicembre, con la piazza più bassa, la gente galleggiava)
        while(YF.length<L.nOk){ var jf=YF.length*2; YF.push(quotaPiano(L.ok[jf],L.ok[jf+1],anno)); if(performance.now()-t0>budget) return; }
        L.okY=YF; L.provaY=null; L.annoOk=anno; }
      continue; }
    if(L.ok && Math.abs(anno-L.annoOk)<30 && !L.prova) continue;
    if(!L.prova){ L.prova={c:candidati(L), j:0, ok:[], y:[]}; }
    var P=L.prova;
    while(P.j<P.c.length/2){ var x=P.c[P.j*2], z=P.c[P.j*2+1], y=liberoQui(x,z,anno); P.j++; if(y===y){ P.ok.push(x,z); P.y.push(y); } if(performance.now()-t0>budget) return; }
    L.ok=P.ok; L.okY=P.y; L.nOk=P.ok.length/2; L.annoOk=anno; L.prova=null; posaBanchi(L); }
  provaPellegrini(anno);
}
/* La quota vera sotto i pellegrini (26 dicembre 2026): fino a oggi stavano un metro fisso sopra il terreno, e nell'800 quattro su cinque galleggiavano di mezzo metro. Una tavoletta di quote
   sopra l'atrio, il sagrato e il portico, un punto ogni 60 cm, si riempie una volta sola leggendo i triangoli dei monumenti rivolti in su (niente raggi: quelli, uno per punto, chiedevano molti
   secondi), a pezzi nei fotogrammi e solo quando la camera è vicina. Finché non è pronta vale il suolo. */
var TP=[{x0:-251,z0:-116,x1:-240.5,z1:-100.5},{x0:-247.5,z0:-111,x1:-179.5,z1:-103}], TP_P=.06, tpV=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];
function provaPellegrini(anno){ if(quotaPellegrini<=.01) return; var C=RM.camera.position; if(Math.min(Math.hypot(C.x+246,C.z+108),Math.hypot(C.x+210,C.z+107))>70) return;
  for(var k=0;k<2;k++){ var T=TP[k]; if(T.q && Math.abs(anno-T.anno)<30) continue; var w=T.w; if(!w){ T.nx=Math.ceil((T.x1-T.x0)/TP_P)+1; T.nz=Math.ceil((T.z1-T.z0)/TP_P)+1; w=T.w={q:new Float32Array(T.nx*T.nz), riga:0, m:0, i:0, anno:anno, M:ostacoli(anno).filter(function(o){ var b=o.userData.scatolaVita; return b.max.x>T.x0&&b.min.x<T.x1&&b.max.z>T.z0&&b.min.z<T.z1; })}; }
    if(w.riga<T.nz){ for(var r0=0;r0<24&&w.riga<T.nz;r0++,w.riga++) for(var a=0;a<T.nx;a++){ var x=T.x0+a*TP_P, z=T.z0+w.riga*TP_P; w.q[w.riga*T.nx+a]=RM.hSuolo?RM.hSuolo(x,z):RM.h(x,z); } if(w.riga>=T.nz) w.base=w.q.slice(); return; }
    var conta=0; while(w.m<w.M.length && conta<9000){ var o=w.M[w.m], g=o.geometry, P=g.attributes.position, I=g.index, n=I?I.count:P.count;
      for(;w.i<n&&conta<9000;w.i+=3,conta++){ for(var e=0;e<3;e++){ var ix=I?I.getX(w.i+e):w.i+e; tpV[e].set(P.getX(ix),P.getY(ix),P.getZ(ix)).applyMatrix4(o.matrixWorld); }
        var A=tpV[0], B=tpV[1], D=tpV[2], xa=Math.min(A.x,B.x,D.x), xb=Math.max(A.x,B.x,D.x), za=Math.min(A.z,B.z,D.z), zb=Math.max(A.z,B.z,D.z); if(xb<T.x0||xa>T.x1||zb<T.z0||za>T.z1) continue;
        var det=(B.x-A.x)*(D.z-A.z)-(D.x-A.x)*(B.z-A.z); if(det>-1e-9) continue;      // solo le facce rivolte in su
        var i0=Math.max(0,Math.ceil((xa-T.x0)/TP_P)), i1=Math.min(T.nx-1,Math.floor((xb-T.x0)/TP_P)), j0=Math.max(0,Math.ceil((za-T.z0)/TP_P)), j1=Math.min(T.nz-1,Math.floor((zb-T.z0)/TP_P));
        for(var jz=j0;jz<=j1;jz++) for(var jx=i0;jx<=i1;jx++){ var px=T.x0+jx*TP_P-A.x, pz=T.z0+jz*TP_P-A.z, u=(px*(D.z-A.z)-(D.x-A.x)*pz)/det, v=((B.x-A.x)*pz-px*(B.z-A.z))/det; if(u<-1e-6||v<-1e-6||u+v>1.000001) continue;
          var y=A.y+u*(B.y-A.y)+v*(D.y-A.y), q=jz*T.nx+jx; if(y>w.q[q] && y<w.base[q]+.16) w.q[q]=y; } }
      if(w.i>=n){ w.m++; w.i=0; } }
    if(w.m>=w.M.length){ T.q=w.q; T.anno=w.anno; T.w=null; } return; } }
function quotaPell(k,x,z){ var T=TP[k]; if(!T.q) return (RM.hSuolo?RM.hSuolo(x,z):RM.hRapida(x,z))+.02; var a=Math.round((x-T.x0)/TP_P), b=Math.round((z-T.z0)/TP_P); if(a<0||b<0||a>=T.nx||b>=T.nz) return RM.hSuolo?RM.hSuolo(x,z):RM.hRapida(x,z); return T.q[b*T.nx+a]; }
/* pellegrini a San Pietro: metà nell'atrio e sul sagrato, metà in cammino lungo il portico da ponte Elio. Crescono mentre la città cala */
var pellegrini=[]; for(i=0;i<NG;i++) pellegrini.push({s:rnd(), a:rnd()*6.283, r:Math.sqrt(rnd()), vel:(rnd()<.5?-1:1)*(.0018+.001*rnd()), lato:(rnd()-.5)*1.6});      // a passo d'uomo (prima andavano a sei-dieci metri al secondo)
/* la via che dal ponte Elio porta a San Pietro: i pellegrini in cammino la seguono, oppure stanno sotto il portico che le corre accanto */
var viaPietro=(function(){
  var meglio=-1, m=1e9; vie.forEach(function(v,k){ var a=1e9, b=1e9; v.p.forEach(function(q){ a=Math.min(a,Math.hypot(q.x+172,q.z+110)); b=Math.min(b,Math.hypot(q.x+236,q.z+108)); }); if(a+b<m){ m=a+b; meglio=k; } });
  if(meglio<0 || m>14) return null;
  var p=vie[meglio].p, ia=0, ib=0, da=1e9, db=1e9; p.forEach(function(q,k){ var d1=Math.hypot(q.x+160,q.z+107), d2=Math.hypot(q.x+243.5,q.z+108); if(d1<da){ da=d1; ia=k; } if(d2<db){ db=d2; ib=k; } });
  return {v:meglio, ia:ia, ib:ib};
})();
var PELLEGRINI_NEL_TEMPO=[[320,0],[400,.22],[500,.42],[700,.75],[800,1],[852,1]];
/* i portatori dell'Emporio: tre su cinque della sua gente, con la veste del lavoratore e il sacco in spalla */
LUOGHI.forEach(function(L){ if(!L.porto) return; for(var n=0;n<L.max;n++) if(n%5<3) forza[I_L+L.i0+n]=1; });
/* da lontano un punto, da vicino una figura: testa e mantello, con i piedi al centro del punto (che sta all'altezza del suolo) */
var texPunto=RM.tela(32,32,function(g){ g.fillStyle='#fff'; g.beginPath(); g.ellipse(16,4,2.3,2.8,0,0,6.3); g.fill(); g.fillRect(15.1,6.2,1.8,1.4);      // 25 novembre 2026, sera: una sagoma, non un birillo (testa piccola, collo, spalle spioventi, braccia, la veste che si allarga); stessa altezza e stessi piedi di prima
  g.beginPath(); [[14.2,7.2],[17.8,7.2],[20.2,9],[20.8,13],[19.9,13.4],[20.7,20],[11.3,20],[12.1,13.4],[11.2,13],[11.8,9]].forEach(function(p,i){ if(i) g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]); }); g.closePath(); g.fill(); },false);
var gGente=new THREE.BufferGeometry();
gGente.setAttribute('position',new THREE.BufferAttribute(pos,3)); gGente.setAttribute('color',new THREE.BufferAttribute(col,3));
var matGente=new THREE.PointsMaterial({size:.95,vertexColors:true,sizeAttenuation:true,transparent:true,map:texPunto,alphaTest:.4});
matGente.onBeforeCompile=function(sh){ sh.vertexShader=sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>'+String.fromCharCode(10)+'gl_PointSize=max(gl_PointSize,2.6);'); };
var gente=new THREE.Points(gGente,matGente); gente.frustumCulled=false; gente.userData.gruppo='vita'; RM.scene.add(gente);

/* ---------- figure vicine (24 novembre 2026) ----------
   L'utente: «gli omini lego… puoi fare molto di meglio». Da lontano ognuno resta un punto (il disegno sopra, alto quanto un uomo); quando la figura sullo schermo supera
   una dozzina di pixel il punto si spegne e al suo posto c'è un corpo vero, a istanze: gambe, veste, braccia, collo e testa con i capelli, sandali, e un'ombra morbida ai piedi.
   Quattro fogge, scelte una volta per tutte dal numero della persona: uomo in tunica corta (con la cintura, gambe e avambracci nudi), uomo con il mantello di lana
   (paenula o pallium), donna con la stola lunga fino ai piedi e la palla sopra il capo, qualcuno in toga bianca; e bambini in tunica.
   Le fogge seguono il quadro corrente (Sebesta e Bonfante, The World of Roman Costume, 1994, per sommi capi): la tunica per tutti, la toga solo dei cittadini e di rado
   per strada, le donne velate fuori casa. I tagli sono semplificati; l'altezza (1,65 m) è una media, non una persona. Le gambe e le braccia oscillano col passo
   nello shader (nessun lavoro per il processore). Quante, al massimo, dipende dal gradino della qualità (RM.QUALITA.figure): nessuna in «bassa», 150 nel gradino «telefono»
   (dal 24 novembre 2026, sera: anche sui telefoni, che prima non ne avevano); senza figure le maglie restano spente e non si disegnano nemmeno. */
RM.QUALITA.figure=[0,400,700,1200,150];      // quante figure vicine al massimo, per gradino (bassa, media, alta, massima, telefono; misura del 24 novembre 2026: 400 figure costano meno di mezzo millesimo sulla Radeon integrata)
var PELLE=[0xc2a088,0xa98570,0xd2b49e,0x946f5c].map(RM.col), CAPELLI=[0x2c2018,0x3e2a1c,0x1e1712,0x5a4d42].map(RM.col), LANA=RM.col(0x6b5a44), BIANCO=RM.col(0xefe9da), SANDALO=RM.col(0x4a3424), VELO=RM.col(0xe2d6bc);
function Parti(){ this.p=[]; this.n=[]; this.c=[]; this.o=[]; this.f=[]; this.s=[]; }
Parti.prototype.metti=function(g,colore,osc,fisso,fc){ var q=g.index?g.toNonIndexed():g, P=q.attributes.position.array, N=q.attributes.normal.array, S=q.attributes.ombra?q.attributes.ombra.array:null, i, cc;      // fc(x,y,z): un colore diverso in quel punto (in metri), o null
  for(i=0;i<P.length;i+=3){ cc=(fc&&fc(P[i],P[i+1],P[i+2]))||colore; this.p.push(P[i]*.1,P[i+1]*.1,P[i+2]*.1); this.n.push(N[i],N[i+1],N[i+2]); this.c.push(cc.r,cc.g,cc.b); this.o.push(osc||0);
    this.f.push(typeof fisso==='function'?(fisso(P[i],P[i+1],P[i+2])?1:0):(fisso?fatto(cc,colore):0)); this.s.push(S?S[i/3]:1); }      // fisso può essere una funzione del punto
  return this; };
/* 23 dicembre 2026: di che cosa è fatta una parte fissa, scritto nel numero stesso: 1 stoffa, 2 pelle, 3 capelli e barba, 4 cuoio, legno, ferro; lo legge lo shader (VOLTI, in matFigure). Chi guarda solo se è fissa non si accorge di nulla */
function fatto(cc,c){ return CAPELLI.indexOf(c)>=0?3:PELLE.indexOf(c)>=0?(cc!==c&&cc.r+cc.g+cc.b<.75*(c.r+c.g+c.b)?3:2):(c===SANDALO||c===LEGNO||c===FERRO||c===CUOIO||c===CRINE)?4:1; }
var SU=new THREE.Vector3(0,1,0);
function tratto(a,b,r0,r1,lati){ var d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]), L=d.length(), g=new THREE.CylinderGeometry(r1,r0,L,lati,1,true);      // un tronco di cono fra due punti, in metri
  g.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(SU,d.normalize()))); g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2); return g; }
/* Un profilo [[r, y]] girato attorno all'asse e schiacciato in pianta. f(φ, y) → [moltiplicatore del raggio, spostamento in y, ombra]: le pieghe, l'orlo in diagonale, la parte
   davanti di un manto nascosta dentro il corpo (così il manto resta aperto sul davanti senza buchi); l'ombra va nell'attributo «ombra» (cuoci, più sotto). */
function girato(prof,lati,sx,sz,f){
  var g=new THREE.LatheGeometry(prof.map(function(q){ return new THREE.Vector2(q[0],q[1]); }),lati,Math.PI), p=g.attributes.position, om=new Float32Array(p.count).fill(1), k;      // la cucitura dietro (φ=π): davanti, sul volto, la normale spezzata si vedeva come una riga
  if(f) for(k=0;k<p.count;k++){ var x=p.getX(k), y=p.getY(k), z=p.getZ(k), r=f(Math.atan2(x,z),y); p.setXYZ(k,x*r[0],y+r[1],z*r[0]); om[k]=r[2]; }
  g.scale(sx||1,1,sz||1); g.computeVertexNormals(); g.setAttribute('ombra',new THREE.BufferAttribute(om,1)); return g; }
/* le pieghe di una veste a n lati pari: le colonne di vertici vanno alternate in fuori e in dentro, di più verso l'orlo (n/2 pieghe), con il fondo più scuro; incl: l'orlo
   in diagonale (sale a destra, scende a sinistra); davanti: l'arco davanti che rientra nel corpo (manti aperti) */
function pieghe(ytop,yorlo,n,amp,incl,davanti){
  return function(fi,y){ var w=Math.max(0,Math.min(1,(ytop-y)/(ytop-yorlo))), c=Math.cos(n*fi), m=1+amp*w*c;
    if(davanti && Math.abs(fi)<davanti) m*=.5;
    return [m,(incl||0)*Math.sin(fi)*w*w,(1+.2*c*w)*(1-.16*w)]; }; }
/* Una figura in metri, i piedi a y=0, lo sguardo verso +z. foggia: 0 tunica corta, 1 tunica e mantello, 2 donna, 3 veste lunga e toga (o il clero), 4 a cavallo. Le parti «fisse»
   tengono il loro colore, le altre prendono quello della veste. d: lati dei pezzi tondi (6 per le figure dei passanti; le scene possono chiederne meno).
   Rifatta il 25 novembre 2026, sera (l'utente: «Le figure non sembrano ancora dei lego?»): prima la testa era una palla larga, le spalle un ripiano orizzontale e la veste un tubo.
   Ora: circa sette teste e mezza (1,72 m), testa ovale più stretta, collo, spalle spioventi con la spalla tonda, braccia affusolate, mani; la veste a campana dalla vita all'orlo,
   con le pieghe che si aprono verso il basso e il fondo delle pieghe più scuro; sotto la tunica corta si vedono polpacci e caviglie. Il mantello di lana ha l'orlo in diagonale,
   la palla delle donne copre il capo e ricade sulla schiena lasciando libero il volto, la toga (o la veste del clero) scende al polpaccio sopra la veste lunga.
   I tagli sono semplificati e indicativi (Sebesta e Bonfante, per sommi capi, come prima). Le convenzioni lette da js/scene-tappe.js (personaGeo) restano: spalle a 1,38 m,
   anche a 0,92 m, ginocchio a 0,5 m, le mani in MANO (RM.figuraMani), i colori BIANCO, LANA, VELO, SANDALO per riconoscere le parti. */
var MANO={'-1':[-.21,.81,.095],'1':[.206,.815,.135]};      // dove stanno le mani (m): js/scene-tappe.js le cerca qui (RM.figuraMani)
/* Le vesti per epoca (25 novembre 2026, sera; l'utente: «molta più gente nell'epoca imperiale, molta meno in quella alto medioevale. E cambia anche come si vestono»).
   Fonte: src/testi/vita-roma-fonti.md, sezione «Abiti» e tabella «Per chi disegna» (17 immagini datate guardate). Si disegna solo ciò che la tabella attesta: capi, lunghezze,
   mantelli, copricapi; i colori solo dove la fonte li dà. Dove la tabella dice IPOTESI (donne del III secolo, poveri e soldati del VII-IX, il prete) c'è una forma neutra
   in lana non tinta; lo dice il piede della pagina («Come abbiamo ricostruito la carta e la città»). Campi di una veste: orlo (quota dell'orlo della tunica, in metri),
   maniche 'lunghe' o 'corte', cintura, manto {t, col}, cappuccio, velo {t, col, fascia}, barba, elmo {cresta}, scudo {r}, lancia, corazza (colore), gambe 'lacci',
   dalmatica {col, clavi}, fasce (le due fasce della veste), tinte (i colori possibili della tunica: li sceglie chi la mette in scena). */
var LT={bianco:RM.col(0xd8d0bd), crema:RM.col(0xbfae8f), grigio:RM.col(0x878075), grigioS:RM.col(0x5c574f), bruno:RM.col(0x6a5442), brunoS:RM.col(0x493a2e), nero:RM.col(0x312a24)};      // lana non tinta: i colori naturali delle pecore, per ciò che le fonti non colorano
var ATT={bianca:RM.col(0xe6e0d2), scuro:RM.col(0x3c2e25), castagna:RM.col(0x6b3f24), rossoBruno:RM.col(0x7a3a27), brunoRossa:RM.col(0x6e3a2b), biancoGrigia:RM.col(0xc6c1b5), veloBianco:RM.col(0xeeeae1), clavi:RM.col(0x96302a)};      // i colori attestati (vedi le righe di VESTI)
var FERRO=RM.col(0x77797b), CUOIO=RM.col(0x6b4f36), CRINE=RM.col(0x3a2f27), LEGNO=RM.col(0x6e5539);      // ferro, cuoio, crine e legno: materiali, non tinture
var T_UOMO=[LT.bianco,LT.crema,LT.grigio,LT.bruno], T_DONNA=[LT.crema,LT.grigio,LT.bruno,LT.bianco];
var VESTI={
  /* III secolo (235-330) */
  uomo3:{orlo:.46, maniche:'lunghe', manto:{t:'spalle', col:LT.crema}, tinte:[ATT.bianca,LT.bianco,LT.crema,LT.grigio,LT.bruno]},      // fregio «Oratio» dell'arco di Costantino (312-315): tunica al ginocchio o poco sotto, maniche lunghe, mantello sulle spalle che cade davanti, gambe nude; bianche le tuniche donate da Aureliano (Storia Augusta, Aureliano 48)
  uomo3b:{orlo:.46, maniche:'lunghe', manto:{t:'spalle', col:LT.bruno}, tinte:[ATT.bianca,LT.bianco,LT.crema,LT.grigio]},
  tunica3:{orlo:.5, maniche:'lunghe', cintura:true, tinte:[ATT.bianca,LT.bianco,LT.crema,LT.grigio,LT.bruno]},      // senza mantello (i bambini del fregio, con la tunica più corta); la cintura è ipotesi
  toga3:{orlo:.03, maniche:'lunghe', manto:{t:'toga', col:LT.bianco}, tinte:[LT.bianco]},      // i senatori sui rostri del fregio: toga fino ai piedi con la fascia di traverso sul petto
  donna3:{orlo:.02, maniche:'lunghe', velo:{t:'palla', col:LT.crema}, tinte:T_DONNA},      // IPOTESI intera: nessuna fonte del III secolo letta; per analogia col IV secolo, veste lunga e capo coperto
  soldato3:{orlo:.6, maniche:'lunghe', cintura:true, manto:{t:'corto', col:LT.bruno}, elmo:{cresta:.06}, scudo:{r:.38}, lancia:true, tinte:[LT.crema,LT.bianco,LT.grigio]},      // fregio del ponte Milvio (312-315) e Vegezio I 20: elmo con cresta, scudo tondo con umbone, tunica corta stretta in vita, mantello corto, lancia; i colori non sono noti
  /* IV-VI secolo (331-600) */
  uomo4:{orlo:.46, maniche:'corte', manto:{t:'paenula', col:LT.bruno}, tinte:T_UOMO},      // Codice Teodosiano XIV 10, 1 (382): «colobium» (tunica a maniche corte) e «paenula» (mantello chiuso); lunghezze e colori sono ipotesi
  uomo4b:{orlo:.46, maniche:'corte', manto:{t:'paenula', col:LT.grigio}, tinte:T_UOMO},
  tunica4:{orlo:.47, maniche:'corte', cintura:true, tinte:T_UOMO},
  schiavo4:{orlo:.47, maniche:'corte', manto:{t:'paenula', col:LT.brunoS}, cappuccio:true, tinte:T_UOMO},      // Codice Teodosiano XIV 10, 1, 2: gli schiavi col «byrrus», il mantello col cappuccio
  donna4:{orlo:.02, maniche:'lunghe', velo:{t:'palla', col:ATT.scuro}, tinte:[ATT.scuro,LT.brunoS,LT.nero,LT.bruno]},      // veste lunga fino a terra, capo coperto (Ammiano XIV 6, 16); scura (Girolamo, lettere 22, 27 e 127, 13)
  donna4b:{orlo:.02, maniche:'lunghe', velo:{t:'scuro', col:ATT.scuro, fascia:LT.bianco}, tinte:[ATT.scuro,LT.brunoS]},      // la vedova Turtura (catacomba di Commodilla, 528): veste lunga, velo bruno scuro, una fascia chiara sulla fronte
  clero4:{orlo:.04, maniche:'lunghe', manto:{t:'paenula', col:LT.brunoS}, tinte:[LT.bianco,LT.crema]},      // il clero per strada vestiva come i laici (Celestino I, 428): tunica lunga e mantello
  soldato4:{orlo:.58, maniche:'lunghe', cintura:true, corazza:RM.col(0xb4ad9e), manto:{t:'polpaccio', col:LT.grigio}, elmo:{cresta:.11}, scudo:{r:.48}, lancia:true, gambe:'lacci', tinte:[LT.crema,LT.bianco]},      // Santa Maria Maggiore (circa 430) e Onorio nel 406: tunica corta, corazza chiara, mantello al polpaccio, elmo a cresta alta, grande scudo tondo, lancia, calzari a lacci; i colori del mosaico sono convenzione e non si usano
  /* VII-IX secolo (601-852) */
  uomo7:{orlo:.36, maniche:'lunghe', manto:{t:'lungo', col:ATT.castagna}, barba:true, tinte:[ATT.bianca,LT.bianco]},      // Teodoto (Santa Maria Antiqua, 741-752) e Gordiano (Giovanni Diacono IV 83): mantello lungo e chiuso sotto il ginocchio, tunica chiara, barba corta; castagna e rosso-bruno sono attestati per i ricchi
  uomo7b:{orlo:.36, maniche:'lunghe', manto:{t:'lungo', col:ATT.rossoBruno}, barba:true, tinte:[ATT.bianca,LT.bianco]},
  uomo7c:{orlo:.36, maniche:'lunghe', manto:{t:'lungo', col:LT.bruno}, barba:true, tinte:[LT.bianco,LT.crema,LT.grigio]},      // IPOTESI: la stessa forma per chi non era ricco, in lana non tinta
  tunica7:{orlo:.47, maniche:'lunghe', cintura:true, barba:true, tinte:[LT.crema,LT.grigio,LT.bruno,LT.brunoS]},      // IPOTESI intera (i poveri): una forma neutra
  donna7:{orlo:.02, maniche:'lunghe', velo:{t:'bianco', col:ATT.veloBianco}, fasce:true, tinte:[ATT.brunoRossa,ATT.biancoGrigia,LT.crema,LT.bruno]},      // Silvia (Giovanni Diacono IV 83) e Teodora (Santa Prassede, 817-824): velo bianco sul capo e attorno al viso, veste lunga con due fasce, bruno-rossa o bianco-grigia
  clero7:{orlo:.02, maniche:'lunghe', dalmatica:{col:ATT.bianca, clavi:ATT.clavi}, manto:{t:'planeta', col:ATT.castagna}, tinte:[ATT.bianca]},      // IPOTESI per il prete: come il vescovo senza pallio, «planeta» castagna (Gregorio, Giovanni Diacono IV 84) sulla dalmatica bianca coi clavi rossi (mosaici del IX secolo)
  soldato7:{orlo:.55, maniche:'lunghe', cintura:true, manto:{t:'corto', col:LT.bruno}, scudo:{r:.4}, lancia:true, barba:true, tinte:[LT.crema,LT.grigio,LT.bruno]},      // IPOTESI intera: della milizia romana nessuna fonte dice la veste; tunica, mantello, scudo e lancia, niente elmo
  /* i portatori dell'Emporio (25 novembre 2026, notte): il lavoratore del fossore dei Santi Marcellino e Pietro (tunica corta sopra il ginocchio stretta in vita, gambe nude,
     il carico in spalla; data dell'immagine non detta) con un sacco sulla spalla sinistra; lana non tinta */
  portatore3:{orlo:.56, maniche:'lunghe', cintura:true, carico:true, tinte:[LT.crema,LT.grigio,LT.bruno,LT.bianco]},
  portatore4:{orlo:.56, maniche:'corte', cintura:true, carico:true, tinte:[LT.crema,LT.grigio,LT.bruno,LT.brunoS]}
};
var VECCHIE=[{orlo:.52, maniche:'corte', cintura:true},{orlo:.36, maniche:'lunghe', manto:{t:'vecchio', col:LANA}},{orlo:.02, maniche:'lunghe', velo:{t:'palla', col:VELO}},{orlo:.02, maniche:'lunghe', manto:{t:'toga3', col:BIANCO}},{seduto:true, maniche:'corte'}];      // le cinque fogge di prima (0-4), coi colori che js/scene-tappe.js riconosce
function epoca(anno){ return anno<=330?0:anno<=600?1:2; }      // III secolo; IV-VI; VII-IX
/* i passanti di ogni epoca: [veste, quota su cento, statura] (le quote sono di comodo, come prima) */
var EPOCHE=[
  [['uomo3',26],['uomo3b',16],['tunica3',14],['tunica3',8,.62],['toga3',4],['donna3',32],['portatore3',0]],
  [['uomo4',20],['uomo4b',14],['tunica4',12],['tunica4',8,.62],['schiavo4',8],['donna4',18],['donna4b',14],['clero4',6],['portatore4',0]],
  [['uomo7',14],['uomo7b',10],['uomo7c',16],['tunica7',12],['tunica7',8,.62],['donna7',32],['clero7',8]]];
function gau(a,s){ return Math.exp(-a*a/(s*s)); }
function sm(a,b,x){ var t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); }
/* una striscia di stoffa (i clavi della dalmatica, le fasce della veste) sopra un profilo [[r,y]] girato e schiacciato di sz, all'angolo fi, larga w, k volte fuori dalla veste */
function striscia(prof,fi,w,sz,k){
  var p=[], i; for(i=0;i<prof.length-1;i++){ var A=prof[i], B2=prof[i+1];
    function pt(q,d){ var r=q[0]*k, x=Math.sin(fi)*r, z=Math.cos(fi)*r*sz, tx=Math.cos(fi), tz=-Math.sin(fi)*sz, tl=Math.hypot(tx,tz); return [x+tx/tl*d,q[1],z+tz/tl*d]; }
    var a=pt(A,-w/2), b=pt(A,w/2), c=pt(B2,w/2), d=pt(B2,-w/2); p.push.apply(p,a.concat(b,c,a,c,d)); }
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); g.computeVertexNormals(); return g; }
/* pieghe, l'orlo in diagonale (incl) e i fianchi sollevati (alza: l'orlo sale ai lati, sopra le braccia: la «planeta»; poco: l'orlo arrotondato del mantello lungo) */
function piegheM(ytop,yorlo,n,amp,incl,alza){ var f=pieghe(ytop,yorlo,n,amp,incl); return function(fi,y){ var r=f(fi,y), w=Math.max(0,Math.min(1,(ytop-y)/(ytop-yorlo))); r[1]+=(alza||0)*Math.pow(Math.sin(fi),2)*w*w; return r; }; }
/* la testa (25 novembre 2026, sera): un ovale con i volumi del volto sulla stessa pelle, la fronte e l'arcata, le orbite in ombra (niente occhi a bottone: a questa distanza
   l'occhio è un'ombra nell'orbita), il naso, gli zigomi, la bocca appena segnata, il mento, la nuca. lati: 8 da vicino, 6 sui telefoni */
function testaG(lati,fine){
  var pr=fine?[[0,1.488],[.036,1.494],[.056,1.515],[.066,1.545],[.071,1.575],[.074,1.6],[.075,1.63],[.071,1.662],[.057,1.69],[.033,1.708],[0,1.716]]:[[0,1.49],[.05,1.505],[.07,1.56],[.074,1.61],[.07,1.665],[.04,1.706],[0,1.716]];
  return girato(pr,lati,.9,1.12,function(fi,y){ var a=Math.abs(fi), m=1, om=1;
    m+=.2*gau(fi,.22)*gau(y-1.598,.018);                                   // il naso
    m+=.06*gau(fi,.4)*gau(y-1.508,.016);                                   // il mento
    m+=.05*gau(a-Math.PI,.9)*gau(y-1.64,.035);                             // la nuca
    if(fine){ m+=.045*gau(fi,.6)*gau(y-1.632,.011);                        // l'arcata delle sopracciglia
      m-=.05*gau(a-.63,.26)*gau(y-1.612,.013);                             // le orbite
      m+=.035*gau(a-1.1,.3)*gau(y-1.578,.02);                              // gli zigomi
      m-=.035*gau(a-1.6,.35)*gau(y-1.63,.03);                              // le tempie
      om-=.42*gau(a-.63,.28)*gau(y-1.612,.012);                            // l'ombra nell'orbita
      om-=.18*gau(fi,.35)*gau(y-1.537,.006); }                             // la bocca
    om-=.2*gau(y-1.49,.012)*gau(fi,1.2);                                   // sotto il mento
    return [m,0,om]; }).translate(0,0,.008); }
function scarpaG(){ var g=new THREE.SphereGeometry(1,8,4,0,Math.PI*2,0,Math.PI/2).scale(.041,.062,.118), p=g.attributes.position, i; for(i=0;i<p.count;i++){ var z=p.getZ(i); p.setY(i,p.getY(i)*(1-.42*sm(-.02,.1,z))); p.setX(i,p.getX(i)*(1-.12*sm(.02,.1,-z))); } g.computeVertexNormals(); return g; }      // 22 dicembre 2026: il piede calzato, collo alto dietro e punta bassa e tonda (prima una scatola: l'utente sulla piazza, «Non è che mi pare proprio perfetta qui...»)
function corpo(v,k,d,tf){      // tf (27 novembre 2026): i lati di una testa più fine, chiesta solo dalle scene per le figure nei primi piani (l'800 dentro San Pietro); senza, nulla cambia
  if(typeof v==='number') v=VECCHIE[v]; else if(typeof v==='string') v=VESTI[v];
  var B=new Parti(), pel=PELLE[k%PELLE.length], cap=CAPELLI[(k>>1)%CAPELLI.length], L=d||6, LL=(L+2)+((L+2)&1), n2=LL/2, LS=L>=5?12:LL, LT2=L>=5?8:6, seduto=!!v.seduto, h=v.orlo, lunga=!seduto&&h<.2, mt=v.manto&&v.manto.t, mc=v.manto&&v.manto.col, S, U;
  U=lunga?[[.153,.9],[.165,1.15],[.17,1.33],[.135,1.41],[.085,1.45],[.045,1.47]]:[[.153,.9],[.163,1.12],[.17,1.33],[.135,1.41],[.085,1.45],[.045,1.47]];      // dalla vita in su: il petto, le spalle spioventi
  if(seduto) S=[[.2,.84],[.17,.9],[.155,.97]];                                                                                          // dalla vita in giù, a campana
  else if(lunga) S=[[.215,h],[.19,.4],[.16,.82],[.153,.97]];
  else S=[[.198,h],[.184,h+.14],[.158,.88],[.153,.97]];
  var dal=v.dalmatica, tunF=dal?true:false, tunC=dal?dal.col:BIANCO;      // la dalmatica ha il suo colore; la tunica prende quello di chi la porta
  B.metti(girato(S,LS,1,.72,pieghe(.97,S[0][1],LS/2,.075,0)),tunC,0,tunF).metti(girato(U,LL,1,.72),v.corazza||tunC,0,!!v.corazza||tunF);      // la veste: le pieghe si aprono verso l'orlo; la corazza sul busto
  if(dal||v.fasce) [-.42,.42,Math.PI-.42,Math.PI+.42].forEach(function(fi){ var cs=dal?dal.clavi:BIANCO.clone().multiplyScalar(.62);      // i clavi (o le due fasce), davanti e dietro, dalle spalle all'orlo
    B.metti(striscia(S,fi,.034,.72,1.085),cs,0,!!dal).metti(striscia(U.slice(0,3),fi,.034,.72,1.03),cs,0,!!dal); });
  if(v.cintura) B.metti(girato([[.157,.93],[.159,.985]],LL,1,.73),SANDALO,0,true);                                                     // la cintura
  if(mt==='vecchio') B.metti(girato([[.245,.6],[.232,.76],[.212,1.0],[.2,1.2],[.205,1.32],[.165,1.42],[.1,1.465],[.05,1.485]],LL,1,.8,pieghe(1.3,.6,n2,.07,.09)),mc,0,true);      // il mantello di lana di prima, l'orlo in diagonale
  if(mt==='toga3'||mt==='toga') B.metti(girato([[.235,mt==='toga'?.07:.3],[.212,.5],[.186,.8],[.176,1.0],[.183,1.2],[.18,1.33],[.13,1.43],[.05,1.48]],LL,1,.78,pieghe(1.25,mt==='toga'?.07:.3,n2,.08,.12)),mc,0,true);      // la toga (o la veste di sopra del clero)
  if(mt==='toga') B.metti(tratto([.13,1.345,.122],[0,1.16,.168],.03,.032,Math.max(4,L)),mc.clone().multiplyScalar(.93),0,true).metti(tratto([0,1.16,.168],[-.125,.985,.13],.032,.03,Math.max(4,L)),mc.clone().multiplyScalar(.93),0,true);      // la fascia ripiegata di traverso sul petto
  if(mt==='spalle') B.metti(girato([[.232,.5],[.222,.7],[.206,.95],[.198,1.15],[.205,1.31],[.168,1.415],[.1,1.462],[.05,1.482]],LL,1,.8,pieghe(1.3,.5,n2,.065,0,.22*Math.PI)),mc,0,true);      // il mantello sulle spalle, aperto davanti, che cade in pieghe verticali (III secolo)
  if(mt==='paenula') B.metti(girato([[.25,.5],[.236,.68],[.218,.92],[.205,1.12],[.206,1.31],[.168,1.415],[.1,1.462],[.05,1.484]],LL,1,.8,piegheM(1.25,.5,n2,.06,0,.03)),mc,0,true);      // la «paenula», chiusa, a campana
  if(mt==='lungo') B.metti(girato([[.245,.3],[.236,.5],[.222,.78],[.208,1.05],[.206,1.31],[.168,1.415],[.1,1.462],[.05,1.484]],LL,1,.8,piegheM(1.25,.3,n2,.055,0,.07)),mc,0,true);      // il mantello lungo e chiuso, sotto il ginocchio, con l'orlo arrotondato (VII-IX secolo)
  if(mt==='planeta') B.metti(girato([[.3,.46],[.282,.62],[.25,.86],[.215,1.1],[.207,1.31],[.168,1.415],[.1,1.462],[.05,1.484]],LL,1,.82,piegheM(1.2,.46,n2,.05,0,.2)),mc,0,true);      // la «planeta» a campana, fino al ginocchio, sollevata sulle braccia
  if(mt==='corto'||mt==='polpaccio'){ var po=mt==='corto'?[[.222,.74],[.21,.95],[.202,1.15],[.206,1.31],[.168,1.415],[.1,1.462],[.05,1.482]]:[[.24,.32],[.23,.55],[.215,.85],[.204,1.1],[.206,1.31],[.168,1.415],[.1,1.462],[.05,1.482]];
    B.metti(girato(po,LL,1,.8,pieghe(1.3,po[0][1],n2,.06,.05,.3*Math.PI)),mc,0,true); }      // il mantello del soldato, sulle spalle e sulla schiena, aperto davanti
  if(v.carico) B.metti(new THREE.SphereGeometry(1,LS,5).scale(.13,.11,.27).rotateZ(-.35).translate(.13,1.5,-.03),RM.col(0xb9a98a),0,true);      // il sacco sulla spalla sinistra (i portatori)
  if(v.cappuccio) B.metti(new THREE.SphereGeometry(1,LS,4).scale(.1,.065,.075).translate(0,1.445,-.1),mc,0,true);      // il cappuccio abbassato sulla nuca
  var ve=v.velo;
  if(ve && (ve.t==='palla'||ve.t==='scuro')) B.metti(girato([[.225,.6],[.218,.9],[.215,1.25],[.19,1.42],[.118,1.5],[.115,1.62],[.094,1.716],[0,1.756]],LL,1,.85,pieghe(1.35,.6,n2,.06,.1,.3*Math.PI)),ve.col,0,true);      // la palla: sopra il capo, ricade sulla schiena, il volto libero
  if(ve && ve.t==='bianco') B.metti(girato([[.21,1.17],[.212,1.3],[.19,1.405],[.122,1.472],[.113,1.56],[.111,1.648],[.088,1.722],[0,1.757]],LL,1,.86,function(fi,y){ return [(Math.abs(fi)<.75&&y>1.5&&y<1.705)?.45:1,0,1]; }),ve.col,0,true);      // il velo bianco attorno al viso, fino alle spalle
  [-1,1].forEach(function(s){
    if(seduto){ B.metti(tratto([s*.1,.95,0],[s*.17,.9,.34],.075,.06,L),BIANCO,s,false).metti(tratto([s*.17,.9,.34],[s*.18,.48,.3],.055,.045,L),pel,s,true);      // a cavallo: le cosce in avanti, le gambe giù lungo i fianchi
      B.metti(new THREE.BoxGeometry(.08,.05,.2).translate(s*.18,.45,.36),SANDALO,s,true); }
    else {
      var lac=v.gambe==='lacci'?function(x,y){ return y<.3&&(y*90%1)<.45?CUOIO:null; }:null;      // i calzari a lacci incrociati fino a metà polpaccio (IV-V secolo)
      if(!lunga) B.metti(tratto([s*.088,.07,0],[s*.09,.33,-.012],.034,.05,L),pel,s,true,lac).metti(tratto([s*.09,.33,-.012],[s*.088,.64,0],.05,.056,L),pel,s,true);      // caviglia, polpaccio e ginocchio sotto la tunica
      B.metti(scarpaG().rotateY(s*.12).translate(s*.09,0,.045),SANDALO,s,true); }                                        // i sandali
    var vecchio=mt==='vecchio', man=vecchio?LANA:tunC, fis=vecchio||tunF, nudo=v.maniche==='corte'||seduto;
    var M=MANO[s], gz=s>0?.035:.015, LA=Math.max(4,L);      // la sinistra un poco più avanti della destra: niente braccia di soldatino
    B.metti(new THREE.SphereGeometry(1,5,3).scale(L<5?.04:.048,L<5?.042:.05,L<5?.046:.052).translate(s*(L<5?.172:.176),1.355,0),man,2*s,fis).metti(tratto([s*.186,1.35,0],[s*.198,1.1,gz],.048,.041,LA),man,2*s,fis);      // la spalla tonda e il braccio, nella manica
    B.metti(tratto([s*.199,1.13,gz-.004],[M[0]*1.005,M[1]+.032,M[2]-.012],.04,.03,LA),nudo?pel:man,2*s,nudo||fis);                         // l'avambraccio, appena piegato in avanti: nudo con le maniche corte, nella manica con quelle lunghe
    B.metti(new THREE.SphereGeometry(1,4,3).scale(.024,.042,.03).translate(M[0],M[1],M[2]),pel,2*s,true); });                        // la mano
  B.metti(tratto([0,1.42,0],[0,1.53,.008],.045,.042,tf?10:L),pel,0,true);                                                                      // il collo
  var barba=v.barba?function(x,y,z){ return (y<1.565&&z>-.01&&y>1.47)?cap.clone().lerp(pel,.25+.5*sm(1.53,1.565,y)):null; }:null;      // la barba corta (VII-IX secolo: Teodoto, Gordiano)
  var fronte=ve&&ve.fascia?function(x,y,z){ return (y>1.655&&y<1.69&&z>.02)?ve.fascia:null; }:null;      // la fascia chiara sulla fronte, sotto il velo (Turtura)
  var capo=v.elmo?null:function(x,y,z){ var b=barba?barba(x,y,z):fronte?fronte(x,y,z):null; return b||((y>1.688||(z<-.012&&y>1.565)||(z<.03&&y>1.655))?cap:null); };      // 24 dicembre 2026: anche la testa ha il colore dei capelli dove i capelli la coprono, così fra una faccia e l'altra della calotta non spunta la pelle
  B.metti(testaG(tf||LT2,!!tf||L>=6),pel,0,true,capo);      // i volumi del volto ai passanti (sei lati: si possono vedere da vicino); le figure delle scene (cinque) hanno la testa più semplice                                                                                    // la testa
  if(v.elmo){ B.metti(new THREE.SphereGeometry(.093,LS,4,0,Math.PI*2,0,Math.PI*.53).scale(.95,1,1.08).translate(0,1.618,-.004),FERRO,0,true);      // l'elmo
    B.metti(new THREE.BoxGeometry(.022,v.elmo.cresta,.2).translate(0,1.7+v.elmo.cresta/2,-.012),CRINE,0,true); }                        // la cresta
  else if(ve && ve.t!=='bianco') B.metti(new THREE.SphereGeometry(.079,tf||LL,tf?6:L>=6?4:3,0,Math.PI*2,0,Math.PI*.54).scale(.97,1,1.02).rotateX(-.34).translate(0,1.632,.006),cap,0,true);      // 24 dicembre 2026: i capelli sotto la palla (prima il capo era nudo); la palla e il velo avevano le facce al rovescio (profilo dall'alto in basso) e se ne vedeva solo la metà lontana
  else if(!ve) B.metti(new THREE.SphereGeometry(.09,tf||LL,tf?7:L>=6?4:3,0,Math.PI*2,0,Math.PI*.58).scale(.96,1.02,1.1).rotateX(-.42).translate(0,1.632,-.004),cap,0,true);      // i capelli, corti
  if(v.scudo){ var r=v.scudo.r; B.metti(new THREE.CylinderGeometry(r,r,.03,LS).rotateZ(Math.PI/2).rotateY(-.45).translate(.3,.98,.07),v.scudo.col||LEGNO,0,true);      // lo scudo tondo, al braccio sinistro (legno; nelle scene il colore che distingue le due parti)
    B.metti(new THREE.SphereGeometry(.065,6,3,0,Math.PI*2,0,Math.PI/2).rotateZ(-Math.PI/2).rotateY(-.45).translate(.3+.016*Math.cos(.45),.98,.07+.016*Math.sin(.45)),FERRO,0,true); }      // l'umbone
  if(v.lancia) B.metti(new THREE.CylinderGeometry(.013,.013,2.3,4).translate(-.24,1.15,.11),LEGNO,0,true).metti(new THREE.ConeGeometry(.026,.17,4).translate(-.24,2.38,.11),FERRO,0,true);      // la lancia, nella destra
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(B.p,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(B.n,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(B.c,3));
  g.setAttribute('oscilla',new THREE.Float32BufferAttribute(B.o,1)); g.setAttribute('fisso',new THREE.Float32BufferAttribute(B.f,1)); g.setAttribute('ombra',new THREE.Float32BufferAttribute(B.s,1)); return g;
}
/* l'ombra nelle pieghe dentro i colori (per chi non riconosce le parti dal colore: le figure dei passanti, le figure del Costruttore) */
function cuoci(g){ var c=g.attributes.color.array, s=g.attributes.ombra.array, i; for(i=0;i<s.length;i++){ c[i*3]*=s[i]; c[i*3+1]*=s[i]; c[i*3+2]*=s[i]; } g.deleteAttribute('ombra'); return g; }
RM.figuraMani=MANO; RM.figuraGeo=corpo;      // con l'attributo «ombra» a parte: js/scene-tappe.js riconosce le parti dal colore e poi lo moltiplica
RM.VESTI=VESTI; RM.epocaVesti=epoca; RM.lanaGrezza=LT;      // per js/scene-tappe.js: le vesti di ogni epoca e i toni della lana non tinta
/* Le pose (25 novembre 2026, sera; l'utente: la folla «è ancora una fila di birilli, con le braccia rigide lungo il corpo»). Tre gesti, sulla stessa figura:
   yaw: la testa girata (radianti; il collo segue piano); braccio: un avambraccio piegato in avanti attorno al gomito (-1 il destro, 1 il sinistro, 2 tutti e due: le mani
   davanti, giunte); anca: il peso su una gamba (il bacino si sposta di lato, in unità della scena, le spalle meno). v e n in unità della scena (1 = 10 m); os: «oscilla».
   La stessa cosa la fa lo shader dei passanti (matFigure, più sotto). Pose indicative. */
function posaVertice(v,n,os,P){
  var ao=Math.abs(os), s=os>0?1:-1, a, c, q, alz=Math.abs(P.braccio||0)>2.5, due=P.braccio===2||P.braccio===4, lato=P.braccio>2.5?(P.braccio>3.5?0:1):P.braccio<-2.5?-1:P.braccio;      // 4 dicembre 2026: ±3 un avambraccio alzato alla spalla (la mano sulla stanga dei portatori delle lettighe), 4 tutti e due
  if(P.braccio && ao>1.5 && (due || lato===s) && v.y<.1125){
    a=alz?-2.8:P.braccio===2?-1.3:-1.1; c=Math.cos(a); q=Math.sin(a); var y=v.y-.1115, z=v.z; v.y=y*c-z*q+.1115; v.z=y*q+z*c; if(n){ var ny=n.y, nz=n.z; n.y=ny*c-nz*q; n.z=ny*q+nz*c; }
    var b=alz?0:-s*(P.braccio===2?.55:.3), cb=Math.cos(b), sb=Math.sin(b), x=v.x-s*.0199; z=v.z; v.x=x*cb+z*sb+s*.0199; v.z=-x*sb+z*cb; if(n){ var nx=n.x; nz=n.z; n.x=nx*cb+nz*sb; n.z=-nx*sb+nz*cb; } }      // e verso il centro
  if(P.anca){ var w=v.y<.092?Math.sin(Math.PI/2*Math.max(0,v.y)/.092):1-.6*sm(.092,.145,v.y); v.x+=P.anca*w; }
  if(P.yaw){ var t=P.yaw*sm(.141,.152,v.y), ct=Math.cos(t), st=Math.sin(t), x2=v.x, z2=v.z; v.x=x2*ct+z2*st; v.z=-x2*st+z2*ct; if(n){ var n1=n.x, n2=n.z; n.x=n1*ct+n2*st; n.z=-n1*st+n2*ct; } }
}
RM.figuraPosa=posaVertice;
var POSE=[{yaw:0,braccio:0,anca:0},{yaw:.4,braccio:0,anca:.0035},{yaw:-.3,braccio:-1,anca:-.003},{yaw:.15,braccio:2,anca:0},{yaw:0,braccio:-3,anca:0}];      // le quattro pose ferme delle scene (poche: ogni posa è una maglia in più); la quinta (4 dicembre 2026), la mano destra alzata alla spalla, non la sceglie posaDi (h%4): è quella dei portatori delle lettighe
function posaDi(j,ferma){ var h=((j*2246822519)>>>0)%1000, br=h%10;      // la posa di una persona, fissa per numero: chi passa per strada ha la testa e un braccio suoi; chi sta fermo in una scena una delle quattro pose
  if(ferma) return POSE[h%4];
  return {yaw:((h*.0377)%1-.5)*(h%3?.5:1.1), braccio:br<6?0:br<8?-1:br<9?1:2, anca:0}; }
RM.figuraPosaDi=posaDi; RM.figuraPose=POSE;
/* Le stesse figure, ferme, per chi costruisce scene con il Costruttore (js/scene-tappe.js): stessi argomenti delle sue figure a blocchi, così basta che le sue uomo e cavaliere
   chiamino queste. Cinque lati invece di sei (le scene ne mettono a centinaia): un uomo sono 351 triangoli (391 con lo scudo), un cavaliere 1255 (il cavallo è quello delle statue). Le pose sono ferme e indicative.
   Dal 25 novembre 2026, sera, con la figura nuova: circa un quinto di triangoli in più (cinque figure a sei lati, una per foggia: 2204 prima, 2672 dopo). */
var CACHE_F={};
function figuraTinta(foggia,k,col){ var ch=foggia+'|'+(k&3), g=CACHE_F[ch]||(CACHE_F[ch]=cuoci(corpo(foggia,k&3,5))), q=g.clone(), c=q.attributes.color.array, f=q.attributes.fisso.array, i;
  if(col) for(i=0;i<f.length;i++) if(!f[i]){ c[i*3]*=col.r; c[i*3+1]*=col.g; c[i*3+2]*=col.b; }
  q.deleteAttribute('oscilla'); q.deleteAttribute('fisso'); return q; }
var contaF=0;
RM.figura={
  uomo:function(B,x,z,y,col,scudo,ry){ var k=contaF++, h=((k*2654435761)>>>0)%100, f=h<70?0:h<85?1:2;
    B.dentro(x,y,z,ry||0,function(B){ B.geo(figuraTinta(f,k,col),col||BIANCO); if(scudo) B.geo(new THREE.CylinderGeometry(.045,.045,.008,10).rotateZ(Math.PI/2).translate(.034,.1,.01),scudo); }); return B; },
  cavaliere:function(B,x,z,y,ry,colC,colU){ var k=contaF++;
    B.dentro(x,y,z,ry||0,function(B){ if(RM.cavalloStatua) RM.cavalloStatua(B,0,0,0,0,1,colC); B.dentro(0,.068,-.01,0,function(B){ B.geo(figuraTinta(4,k,colU),colU||BIANCO); }); }); return B; } };
var uPasso={value:0};
/* ---------- le figure in primo piano (24 dicembre 2026; due giudici separati sulle vedute della piazza: «persone rigide con facce uguali»; da terra sembravano birilli di legno) ----------
   Le quaranta persone più vicine alla camera, solo sul PC (RM.QUALITA.primi), hanno un corpo loro: vesti tese su sezioni vere con pieghe irregolari e l'orlo mosso, mantelli che coprono le braccia,
   palla e velo che girano attorno al viso, capelli con l'attaccatura, naso, labbra, orecchie, mani e piedi. Le vesti sono le stesse di VESTI (stesse fonti, stessi colori, stesse lunghezze): cambia
   il disegno, non il capo. Il modo in cui cadono le pieghe, il gesto della mano che tiene il manto e le due pettinature sono SCHEMA. Stesso materiale dei passanti: nessun programma nuovo.
   Le maglie nascono una per fotogramma, quando qualcuno si avvicina; finché non ci sono si vede la figura di sempre. ?primi=no lo spegne. */
var PRIMI=!/[?&]primi=no/.test(location.search)&&!RM.telDef&&!RM.piccolo&&!PERS_PRIMA;
RM.QUALITA.primi=[0,16,40,56,0];
function PartiF(){ this.p=[]; this.n=[]; this.c=[]; this.o=[]; this.f=[]; this.s=[]; this.i=[]; }
/* una superficie a griglia: nr righe (dal basso in alto), nc colonne (l'angolo cresce da davanti verso la sinistra della persona, x>0); fn(r,c) → [x,y,z,ombra] in metri; mat: di che cosa è fatta
   (-1 la stoffa che prende il colore di chi la porta, 1,3 stoffa col suo colore, 2 pelle, 3 capelli, 4 cuoio) */
PartiF.prototype.telo=function(nr,nc,chiuso,fn,colore,osc,mat,fc){
  var b=this.p.length/3, r, c, q, P=[], N=new Float32Array(nr*nc*3), i0=this.i.length, me=this, cc;
  for(r=0;r<nr;r++) for(c=0;c<nc;c++){ q=fn(r,c); P.push(q[0],q[1],q[2]); cc=(fc&&fc(q[0],q[1],q[2],r,c))||colore; this.c.push(cc.r,cc.g,cc.b); this.o.push(osc||0); this.f.push(fc&&cc!==colore&&cc.mat?cc.mat:mat); this.s.push(q[3]===undefined?1:q[3]); }
  function tri(a,d,e){ var ax=P[a*3], ay=P[a*3+1], az=P[a*3+2], ux=P[d*3]-ax, uy=P[d*3+1]-ay, uz=P[d*3+2]-az, vx=P[e*3]-ax, vy=P[e*3+1]-ay, vz=P[e*3+2]-az, nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
    if(nx*nx+ny*ny+nz*nz<1e-16) return; me.i.push(b+a,b+d,b+e); [a,d,e].forEach(function(k){ N[k*3]+=nx; N[k*3+1]+=ny; N[k*3+2]+=nz; }); }
  for(r=0;r<nr-1;r++) for(c=0;c<(chiuso?nc:nc-1);c++){ var c1=(c+1)%nc, A=r*nc+c, B2=r*nc+c1, C=(r+1)*nc+c1, D=(r+1)*nc+c; tri(A,B2,C); tri(A,C,D); }
  for(r=0;r<nr*nc;r++){ var l=Math.hypot(N[r*3],N[r*3+1],N[r*3+2])||1; this.p.push(P[r*3]*.1,P[r*3+1]*.1,P[r*3+2]*.1); this.n.push(N[r*3]/l,N[r*3+1]/l,N[r*3+2]/l); }
  return this; };
/* un tubo lungo una linea di punti [x,y,z,ru,rv]: ru verso il fianco, rv in avanti; f(k,θ) → [moltiplicatore, ombra] */
PartiF.prototype.tubo=function(pt,lati,colore,osc,mat,f,fc){
  var F=pt.map(function(q,k){ var a=pt[Math.max(0,k-1)], b=pt[Math.min(pt.length-1,k+1)], t=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(), u=new THREE.Vector3(1,0,0); u.addScaledVector(t,-t.x); if(u.lengthSq()<.05) u.set(0,0,-1).addScaledVector(t,t.z); u.normalize(); return [u,new THREE.Vector3().crossVectors(t,u)]; });
  return this.telo(pt.length,lati,true,function(r,c){ var q=pt[r], th=c/lati*6.2832, m=f?f(r,th):[1,1], a=Math.cos(th)*q[3]*m[0], b=Math.sin(th)*q[4]*m[0], u=F[r][0], v=F[r][1]; return [q[0]+u.x*a+v.x*b,q[1]+u.y*a+v.y*b,q[2]+u.z*a+v.z*b,m[1]]; },colore,osc,mat,fc); };
PartiF.prototype.geometria=function(){ var g=new THREE.BufferGeometry(), F=THREE.Float32BufferAttribute; g.setAttribute('position',new F(this.p,3)); g.setAttribute('normal',new F(this.n,3)); g.setAttribute('color',new F(this.c,3));
  g.setAttribute('oscilla',new F(this.o,1)); g.setAttribute('fisso',new F(this.f,1)); g.setAttribute('ombra',new F(this.s,1)); g.setIndex(this.i); return cuoci(g); };
function tabF(T,y){ var i=1, a, b, t; if(y<=T[0][0]) return T[0]; while(i<T.length-1&&T[i][0]<y) i++; a=T[i-1]; b=T[i]; t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0]))); return [y,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t]; }      // [quota, mezza larghezza, davanti, dietro]
/* le pieghe: onde a cresta, di numero intero (la veste si chiude), sfasate col seme; da -1 (il fondo) a 1 (la cresta) */
function piegaF(fi,s){ return .52*(1-2*Math.abs(Math.sin(4*fi+s)))+.33*(1-2*Math.abs(Math.sin(7*fi+2.1*s+.7)))+.3*Math.sin(3*fi+1.3*s)-.05; }
function gusc(T,fi,y,d){ var q=tabF(T,y), s=Math.sin(fi), c=Math.cos(fi), R=1+(d||0)/Math.max(.05,Math.hypot(q[1]*s,(c>0?q[2]:q[3])*c)); return [q[1]*s*R,y,(c>0?q[2]:q[3])*c*R]; }
/* la testa: davanti, dietro e di fianco hanno un profilo loro; naso, arcate, orbite, zigomi, labbra, mento. Gli occhi, le sopracciglia e le labbra li colora lo shader (VOLTI_T), alle stesse quote */
var TESTA_T=[[1.484,.012,.03,.0],[1.49,.034,.06,.028],[1.498,.046,.073,.038],[1.508,.053,.0805,.046],[1.52,.0575,.0805,.053],[1.537,.0615,.0795,.06],[1.553,.0645,.0805,.067],[1.568,.067,.0825,.074],[1.585,.0695,.0835,.082],[1.6,.0715,.082,.088],[1.611,.0725,.0795,.0915],[1.628,.0735,.0855,.095],[1.645,.074,.0855,.0965],[1.662,.0725,.0815,.0945],[1.678,.067,.073,.0875],[1.692,.057,.0595,.075],[1.704,.042,.042,.056],[1.712,.025,.024,.034],[1.7165,.0,.0,.0]];
function testaF(fi,y,naso){ var a=Math.abs(fi>Math.PI?fi-6.28318:fi), d=0;
  var nz=y>1.632?0:y>1.583?.0035+.0165*Math.pow((1.632-y)/.049,1.25):.02*Math.max(0,1-(1.583-y)/.0105); d+=nz*naso*Math.exp(-Math.pow(a/(y>1.6?.105:.165),2));      // il naso
  d+=.0032*Math.exp(-Math.pow((y-1.5415)/.0042,2))*gau(a,.26)+.0034*Math.exp(-Math.pow((y-1.531)/.0046,2))*gau(a,.22)-.0022*gau(y-1.5368,.0022)*gau(a,.3)-.003*gau(y-1.522,.005)*gau(a,.3);      // le labbra
  d-=.0065*gau(a-.36,.17)*gau(y-1.611,.0095); d+=.0035*gau(a-.42,.3)*gau(y-1.63,.007);      // le orbite e le arcate
  d+=.0035*gau(a-.75,.25)*gau(y-1.578,.014); d-=.0035*gau(a-.95,.3)*gau(y-1.54,.016);      // gli zigomi e le guance
  return gusc(TESTA_T,fi,y,d); }
var COL_T=(function(){ var o=[], k; for(k=-8;k<=8;k++) o.push(k*.108); for(k=1;k<=11;k++) o.push(.864+k*(6.28318-1.728)/12); return o.map(function(f){ return f<0?f+6.28318:f; }); })();      // le colonne della testa, fitte sul viso
COL_T.sort(function(a,b){ return a-b; });
function attaccatura(fi,p){ var a=Math.abs(fi>Math.PI?fi-6.28318:fi); return p==='donna'?1.672-.11*sm(.75,1.35,a)-.03*sm(1.6,2.6,a):1.670+.004*Math.sin(a*9)-.012*sm(.3,.62,a)-.055*sm(1.0,1.25,a)+.03*sm(1.36,1.55,a)*(1-sm(1.75,2.0,a))-.055*sm(1.8,2.3,a)-.006*Math.sin(a*7); }
function capelliF(B,p,col,nas,sem){      // i capelli: una calotta che comincia dall'attaccatura e cresce, a ciocche
  var S=[0,.05,.16,.32,.5,.68,.84,1], sp=p==='corti'?.0075:p==='donna'?.0065:.0125;
  B.telo(S.length,COL_T.length,true,function(r,c){ var fi=COL_T[c], y0=attaccatura(fi,p), y=y0+(1.7163-y0)*S[r], q=testaF(fi,Math.min(1.7163,y),0), w=r===0?-.0025:sp*(r===1?.62:1), a=fi>Math.PI?fi-6.28318:fi, ci=p==='donna'?Math.sin(y*150+Math.abs(a)*3):Math.sin(fi*11+sem+3*Math.sin(y*60))*Math.sin(y*95+fi*3), k;
      if(p==='donna'&&r>0) w*=(1-.55*gau(a,.09))*(r>4?.35:1);      // la riga in mezzo
      if(r>0) w+=sp*.32*ci; k=1+w/.078; var cy=1.62; return [q[0]*k,cy+(q[1]-cy)*(1+w/.1),q[2]*k,r===0?.7:.93+.2*ci]; },col,0,3); }
function manoF(B,s,o,pel,dx,dz){ dx=dx||0; dz=dz||0;      // la mano che pende, il pollice in avanti
  B.tubo([[s*(.205+dx),.905,.085+dz,.019,.023],[s*(.206+dx),.872,.095+dz,.0165,.026],[s*(.207+dx),.846,.103+dz,.0155,.035],[s*(.207+dx),.817,.111+dz,.0155,.0365],[s*(.205+dx),.787,.117+dz,.0135,.033],[s*(.2+dx),.757,.119+dz,.0115,.027],[s*(.196+dx),.737,.117+dz,.0065,.016],[s*(.195+dx),.731,.116+dz,.001,.002]],8,pel,o,2,function(k,t){ return [1,k>3?.86+.14*Math.abs(Math.cos(t*2)):1]; });
  B.tubo([[s*(.202+dx),.858,.121+dz,.011,.011],[s*(.196+dx),.832,.140+dz,.0105,.0105],[s*(.193+dx),.806,.148+dz,.0085,.0085],[s*(.192+dx),.797,.149+dz,.001,.001]],6,pel,o,2); }
function braccioF(B,s,v,pel,man,mm,o,sotto,sem){      // sotto: il braccio sta sotto un manto (un poco più stretto al corpo)
  var x=sotto?-.046:0, z=sotto?-.036:0, corte=v.maniche==='corte', gr=function(k,t){ return [k<2?1:1+.055*Math.sin(k*2.3+t*2+sem)+.03*Math.sin(t*5+k),.95+.09*Math.sin(k*2.3+t*2+sem)]; };
  if(corte){ B.tubo([[s*.135,1.372,0,.012,.02],[s*.165,1.352,0,.038,.048],[s*(.183+x*.3),1.315,0,.05,.058],[s*(.19+x*.6),1.26,0,.06,.064],[s*(.197+x),1.185,.002,.064,.068],[s*(.198+x),1.15,.004,.066,.07],[s*(.198+x),1.158,.004,.045,.048]],12,man,o,mm,function(k,t){ var g=gr(k,t); return k===6?[1,.45]:g; });
    B.tubo([[s*(.192+x),1.24,0,.04,.043],[s*(.198+x),1.13,0,.035,.038],[s*(.2+x),1.09,.01,.036,.039],[s*(.203+x),1.02,.036+z*.4,.035,.036],[s*(.205+x),.94,.068+z*.8,.027,.029],[s*(.205+x),.895,.088+z,.0215,.025]],9,pel,o,2); }
  else B.tubo([[s*.135,1.372,0,.012,.02],[s*.165,1.352,0,.036,.046],[s*(.182+x*.3),1.315,0,.047,.054],[s*(.189+x*.6),1.26,-.002,.048,.054],[s*(.194+x),1.19,-.004,.046,.05],[s*(.198+x),1.135,-.002,.047,.049],[s*(.2+x),1.1,.006,.045,.048],[s*(.202+x),1.03,.034+z*.4,.042,.045],[s*(.204+x),.95,.066+z*.8,.039,.041],[s*(.205+x),.892,.09+z,.036,.038],[s*(.205+x),.9,.087+z,.024,.027]],12,man,o,mm,function(k,t){ return k===10?[1,.4]:gr(k,t); });
  manoF(B,s,o,pel,x,z); }
function bracciopiegatoF(B,s,v,pel,man,mm,o,mx,my,mz){      // l'avambraccio che esce dal manto e ne tiene il lembo davanti al petto
  var ex=s*.19, ey=1.11, ez=.02, corte=v.maniche==='corte', P=[], k, t;
  for(k=0;k<=4;k++){ t=k/4; P.push([ex+(mx-ex)*t,ey+(my-ey)*t+.02*Math.sin(t*3.14),ez+(mz-ez)*t+.05*Math.sin(t*3.14),(corte?.036:.046)-.012*t,(corte?.036:.046)-.012*t]); }
  B.tubo(P,10,corte?pel:man,o,corte?2:mm,corte?null:function(k,t){ return [1+.05*Math.sin(k*2.4+t*2),.95+.08*Math.sin(k*2.4+t*2)]; });
  var d=[mx-ex,my-ey,mz-ez], l=Math.hypot(d[0],d[1],d[2]); d=d.map(function(q){ return q/l; });
  function p(a,ru,rv){ return [mx+d[0]*a,my+d[1]*a,mz+d[2]*a-.0*a,ru,rv]; }
  B.tubo([p(-.02,.02,.022),p(.015,.02,.022),p(.05,.033,.02),p(.085,.034,.021),p(.108,.027,.02),p(.12,.012,.01),p(.122,.001,.001)],8,pel,o,2); }
function gambaF(B,s,pel){ B.tubo([[s*.09,.035,-.012,.03,.036],[s*.09,.085,-.014,.031,.036],[s*.09,.13,-.016,.034,.04],[s*.091,.21,-.022,.045,.053],[s*.092,.29,-.026,.052,.06],[s*.092,.33,-.024,.052,.06],[s*.091,.4,-.012,.047,.054],[s*.091,.455,.003,.049,.057],[s*.09,.5,.006,.052,.06],[s*.088,.62,0,.064,.072]],10,pel,s,2,function(k,t){ return [1+(k>1&&k<6&&Math.sin(t)>0?-.1*Math.sin(t):0),k>7?.72:1]; }); }
function piedeF(B,s,col,alto){      // la calzatura chiusa: tallone, collo, punta; l'ultimo lato della griglia, chiusa ad anello, è la suola (si vede quando il piede dietro si stacca da terra)
  var Z=[-.068,-.062,-.04,-.01,.025,.06,.095,.125,.148,.158], W=[.004,.029,.036,.037,.036,.038,.0415,.038,.026,.006], H=[.022,.068,.096,.102,.082,.058,.043,.034,.026,.012], ca=Math.cos(s*.14), sa=Math.sin(s*.14), n=9;
  B.telo(Z.length,n+1,true,function(r,c){ var t=c/n, x, y; if(t<=.0) { x=W[r]*1.06; y=0; } else if(t>=1){ x=-W[r]*1.06; y=0; } else { var a=(t-.0)*Math.PI; x=Math.cos(a)*W[r]*(1.02-.1*Math.sin(a)); y=.008+Math.sin(a)*(H[r]-.008); } var z=Z[r]; return [s*.09+x*ca+z*sa,y,z*ca-x*sa,c===0||c===n?.55:1]; },col,s,4);
  if(alto) B.tubo([[s*.09,.05,-.012,.041,.05],[s*.09,.1,-.014,.038,.045],[s*.09,.104,-.014,.031,.036]],9,col,s,4); }
/* le vesti: [quota, mezza larghezza, davanti, dietro] */
var TUN_SU=[[1.05,.158,.121,.112],[1.12,.164,.126,.115],[1.2,.176,.129,.118],[1.27,.19,.125,.119],[1.32,.201,.112,.112],[1.355,.2,.099,.104],[1.386,.18,.087,.096],[1.413,.142,.077,.088],[1.438,.099,.069,.078],[1.458,.07,.062,.068]];
function tunicaT(v){ var h=v.orlo, c=v.cintura; if(h<.2) return [[h,.212,.185,.182],[h+.05,.208,.18,.178],[.3,.195,.163,.16],[.6,.178,.146,.142],[.85,.166,.132,.13],[.97,.158,.124,.118]].concat(TUN_SU);
  return [[h,.21,.17,.166],[h+.03,.207,.167,.163],[h+.13,.193,.155,.15],[h+.26,.177,.141,.136],[.89,.166,.13,.124]].concat(c?[[.935,.156,.12,.114],[.952,.15,.114,.107],[.985,.15,.114,.107],[.99,.166,.129,.121],[1.012,.171,.134,.125]]:[[.96,.16,.124,.117]]).concat(TUN_SU); }
var MANTO_SU=[[1.36,.226,.128,.134],[1.4,.196,.112,.122],[1.432,.15,.096,.107],[1.458,.103,.082,.092],[1.476,.076,.07,.078],[1.488,.066,.062,.07]];
function corpoFine(nome,k,var2){
  var v=VESTI[nome], mt=v.manto&&v.manto.t, ve=v.velo, B=new PartiF(), pel=PELLE[k%PELLE.length], cap=CAPELLI[(k>>1)%CAPELLI.length], h=v.orlo, lunga=h<.2, sem=k*1.7+(var2?2.3:0), dal=v.dalmatica, tc=dal?dal.col:BIANCO, tm=dal?1.3:-1, s;
  if(mt&&['spalle','paenula','lungo','planeta','toga'].indexOf(mt)<0) return null;
  var T=tunicaT(v), YT=T.map(function(q){ return q[0]; }), copre=mt&&mt!=='toga'||(ve&&ve.t!=='bianco'), nc=copre?30:44;
  function pesoT(y){ return y>.99?.3*(1-sm(1.0,1.36,y)):.32+.68*(1-sm(h,.95,y)); }
  function veste(fi,y,d){ if(copre||ve) d=(d||0)-(copre?.026:.02)*sm(copre?.55:1.08,copre?.95:1.18,y); var w=pesoT(y)*(v.cintura?1-.85*gau(y-.967,.028):1), f=piegaF(fi,sem), q=gusc(T,fi,y,(d||0)+(lunga?.026:.028)*w*f+.0055*Math.sin(5*fi*(1)+14*(y-1.2)*(Math.sin(fi)>0?1:-1)+sem)*sm(1.0,1.12,y)*(1-sm(1.33,1.41,y))); if(y<h+.04) q[1]+=.012*Math.sin(3*fi+sem)+.007*Math.sin(7*fi)-.008*f; q[3]=(1+.3*f*w)*(1-.12*sm(.95,h,y)); return q; }
  B.telo(YT.length+3,nc,true,function(r,c){ var fi=c/nc*6.28318, q; if(r===0){ q=veste(fi,h,-.05); q[1]+=.03; q[3]=.3; return q; } if(r===1){ q=veste(fi,h,-.007); q[3]*=.8; return q; } if(r===YT.length+2){ q=gusc(T,fi,1.458,-.014); q[1]=1.447; q[3]=.55; return q; } return veste(fi,YT[r-2],0); },tc,0,tm);
  if(v.cintura) B.telo(4,24,true,function(r,c){ var fi=c/24*6.28318, y=[.95,.953,.982,.985][r], q=gusc(T,fi,y,r===0||r===3?-.004:.006); q[3]=1; return q; },SANDALO,0,4);
  if(dal||v.fasce) [-.44,.44,Math.PI-.44,Math.PI+.44].forEach(function(f0){ var cs=dal?dal.clavi:BIANCO.clone().multiplyScalar(.62), Y=YT.filter(function(y){ return y<1.41; }); B.telo(Y.length,3,false,function(r,c){ var q=veste(f0+(c-1)*.095,Y[r],.0045); return q; },cs,0,dal?1.3:-1); });
  B.tubo([[0,1.4,-.012,.062,.058],[0,1.45,-.008,.052,.052],[0,1.485,-.003,.049,.05],[0,1.52,.0,.05,.052],[0,1.55,.0,.05,.052]],14,pel,0,2,function(k2,t){ return [1,k2>2?.72:.95]; });      // il collo
  /* il manto */
  if(mt==='spalle'||mt==='paenula'||mt==='lungo'||mt==='planeta'){
    var hm=mt==='lungo'?.3:mt==='planeta'?.46:.5, ap=mt==='spalle', G=mt==='planeta'?.03:0, MT=[[hm,.252+G,.196+G,.196+G],[hm+.02,.251+G,.195+G,.195+G],[hm+.12,.249+G,.19+G,.19+G],[.76,.248+G*.7,.182+G*.7,.18+G*.7],[.92,.247+G*.4,.174+G*.4,.17],[1.06,.246,.165,.16],[1.18,.241,.154,.151],[1.28,.233,.141,.143]].concat(MANTO_SU), YM=MT.map(function(q){ return q[0]; }), nm=ap?46:48;
    var bordo=function(y){ return ap?.1+.42*(1-sm(1.0,1.46,y))+.1*(1-sm(.5,1.0,y))+(var2?.07:0):0; };
    var manto=function(fi,y,d){ var w=(1-sm(1.16,1.45,y))*.8+.2*(1-sm(hm,1.0,y)), f=piegaF(fi+.12*Math.sin(y*3+sem),sem+1.1), q=gusc(MT,fi,y,(d||0)+.033*w*f+.006*Math.sin(5*fi+y*9)+(ap?0:.012*Math.max(0,Math.cos(fi))*sm(.95,1.2,y)*(1-sm(1.3,1.42,y))*Math.sin(26*(y-.12*Math.abs(Math.sin(fi)*6))))), z=1-sm(hm,hm+.3,y);
      q[1]+=z*(.018*Math.sin(2*fi+sem)-.01*f+(mt==='planeta'?.2*Math.pow(Math.sin(fi),2):mt==='lungo'?.05*Math.pow(Math.sin(fi),2):.02*Math.pow(Math.sin(fi),2))); q[3]=(1+.34*f*(.25+.75*w)); return q; };
    B.telo(YM.length+3,nm,!ap,function(r,c){ var y=r<3?hm:YM[Math.min(YM.length-1,r-2)], b=bordo(y), fi=ap?b+(6.28318-2*b)*c/(nm-1):c/nm*6.28318, d=r===0?-.045:r===1?-.006:0, q; if(ap&&(c===0||c===nm-1)) d-=.016; q=manto(fi,y,d); if(r===0){ q[1]+=.035; q[3]=.28; } if(r===1) q[3]*=.75; if(r===YM.length+2){ q=gusc(MT,fi,1.488,-.012); q[1]=1.478; q[3]=.5; } if(ap&&(c===0||c===nm-1)) q[3]*=.8; return q; },v.manto.col,0,1.3); }
  if(mt==='toga'){      // la toga: passa sotto il braccio destro e copre la spalla sinistra; il lembo a semicerchio (sinus) e la fascia di traverso
    var TT=[[.05,.235,.205,.2],[.09,.233,.203,.198],[.4,.222,.188,.182],[.8,.212,.172,.165],[1.05,.21,.16,.152],[1.2,.214,.152,.146],[1.3,.216,.14,.14]].concat(MANTO_SU), alto=function(fi){ return 1.27+.2*Math.sin(fi-.12)-.02*Math.cos(2*fi); };
    var tg=function(fi,y,d,m){ var f=piegaF(fi*1+.0,sem)*.5+.5*(1-2*Math.abs(Math.sin(2*fi+y*7+m))), q=gusc(TT,fi,y,d+.02*f*(1-.5*sm(1.0,1.4,y))); q[3]=1+.2*f; return q; };
    B.telo(11,44,true,function(r,c){ var fi=c/44*6.28318, y1=alto(fi), y=r===0?.05:.05+(y1-.05)*(r-1)/9, q=tg(fi,y,r===0?-.05:0,0); if(r===0) q[3]=.3; if(y<.1) q[1]+=.02*Math.sin(3*fi+sem); return q; },v.manto.col,0,1.3);
    B.telo(9,44,true,function(r,c){ var fi=c/44*6.28318, y1=alto(fi)+.012, y0=Math.min(y1-.05,.98-.33*Math.cos(fi+.45)+.32*Math.max(0,Math.sin(fi))), y=r===0?y0:y0+(y1-y0)*(r-1)/7, q=tg(fi,y,r===0?-.004:.024+(r>6?.012:0),1.4+3*(y-y0)); if(r===0) q[3]=.5; return q; },v.manto.col,0,1.3); }
  /* il velo e la palla: un telo aperto davanti, attorno al viso */
  if(ve){ var bi=ve.t==='bianco', V=bi?[[1.17,.236,.15,.158],[1.2,.234,.149,.157],[1.28,.226,.14,.15],[1.36,.212,.126,.138],[1.41,.18,.112,.126],[1.45,.135,.098,.114],[1.485,.104,.09,.105],[1.51,.094,.09,.104],[1.55,.088,.093,.108],[1.6,.0875,.096,.112],[1.645,.091,.101,.117],[1.675,.0865,.096,.111],[1.7,.073,.08,.094],[1.72,.052,.056,.067],[1.732,.027,.029,.036],[1.737,0,0,0]]
      :[[.6,.252,.196,.198],[.63,.251,.195,.197],[.75,.249,.188,.19],[.92,.247,.18,.18],[1.08,.246,.171,.172],[1.2,.241,.158,.162],[1.3,.231,.145,.154],[1.37,.22,.13,.144],[1.42,.182,.116,.134],[1.46,.142,.102,.124],[1.495,.114,.092,.116],[1.54,.1,.092,.114],[1.59,.096,.098,.116],[1.64,.095,.102,.117],[1.675,.0885,.096,.11],[1.7,.073,.08,.092],[1.718,.051,.055,.066],[1.731,.026,.028,.035],[1.736,0,0,0]];
    var YV=V.map(function(q){ return q[0]; }), nv=bi?36:46, hv=YV[0];
    var apre=bi?function(y){ return y>1.7?0:y>1.5?.82*sm(1.7,1.668,y)*sm(1.5,1.545,y)+.0:0; }:function(y){ return y>1.708?0:y>1.44?.86*sm(1.708,1.672,y)*(1-.42*sm(1.53,1.44,y)):.5*(1-.88*sm(1.44,1.1,y))-.02; };
    var velo=function(fi,y,d){ var w=1-sm(1.2,1.5,y), a=fi>Math.PI?fi-6.28318:fi, f=piegaF(fi+.25*Math.sin(y*2.5+sem),sem+.6), q=gusc(V,fi,y,(d||0)+(.003+.031*w)*f+.0035*Math.sin(y*46+Math.abs(a)*4)*sm(1.36,1.5,y)*(1-sm(1.66,1.7,y))), z=1-sm(hv,hv+.35,y);
      q[1]+=z*(bi?.02*Math.sin(3*fi+sem)-.012*f:-.13*Math.sin(fi)*(var2?-1:1)+.02*Math.sin(3*fi+sem)-.012*f); q[3]=1+.32*f*(.35+.65*w); return q; };
    B.telo(YV.length+2,nv,false,function(r,c){ var y=r<2?hv:YV[r-2+0], b, fi, d=r===0?-.045:0, q; if(r>=2) y=YV[r-2]; b=apre(y); fi=b+(6.28318-2*b)*c/(nv-1); if((c===0||c===nv-1)&&b>.02) d-=.011; q=velo(fi,y,d); if(r===0){ q[1]+=.035; q[3]=.3; } if((c===0||c===nv-1)&&b>.02) q[3]*=.72; return q; },ve.col,0,1.3);
    if(ve.fascia) B.telo(4,11,false,function(r,c){ var a=(c-5)*.17, fi=a<0?a+6.28318:a, y=[1.648,1.652,1.676,1.68][r], q=testaF(fi,y,0), m=1+(r===0||r===3?.02:.085); return [q[0]*m,q[1],q[2]*m,1]; },ve.fascia,0,1.3); }
  /* la testa e i capelli */
  var pet=ve?'donna':var2?'folti':'corti', nas=var2?1.12:.92, YH=[], i; for(i=0;i<TESTA_T.length;i++) YH.push(TESTA_T[i][0]); [1.5315,1.5415,1.561,1.574,1.5795,1.592,1.6195,1.637].forEach(function(y){ YH.push(y); }); YH.sort(function(a,b){ return a-b; });
  var cB=cap.clone().lerp(pel,.18), cC=cap.clone(); cB.mat=3; cC.mat=3;
  function inBarba(a,y){ return v.barba && y<1.572-.03*gau(a,.5)+.035*sm(.9,1.3,a) && a<1.75 && !(a<.24&&y>1.527&&y<1.5455) && y<1.6; }
  B.telo(YH.length,COL_T.length,true,function(r,c){ var fi=COL_T[c], y=YH[r], q=testaF(fi,y,nas), a=Math.abs(fi>Math.PI?fi-6.28318:fi), m=inBarba(a,y)?1+.07+.03*Math.sin(fi*17+y*300):1; q[0]*=m; q[2]*=m; if(m>1&&y<1.51) q[1]-=.006; q[3]=1-.25*sm(1.51,1.488,y); return q; },pel,0,2,function(x,y,z,r,c){ var fi=COL_T[c], a=Math.abs(fi>Math.PI?fi-6.28318:fi); return inBarba(a,YH[r])?cB:YH[r]>attaccatura(fi,pet)+.004?cC:null; });
  capelliF(B,pet,cap,nas,sem);
  if(!ve) [-1,1].forEach(function(s){ B.telo(6,8,true,function(r,c){ var t=r/5*Math.PI, a=-c/8*6.28318, R=Math.sin(t); return [s*(.0725+.0045)+Math.cos(a)*R*.0085+s*.006*Math.max(0,-Math.sin(a))*R,1.598-Math.cos(t)*.029,-.006+Math.sin(a)*R*.0165+.0*r-(.004*Math.cos(t)),.8+.2*Math.abs(Math.cos(a))]; },pel,0,2); });      // le orecchie
  if(v.cappuccio) B.telo(7,18,true,function(r,c){ var a=c/18*6.28318, t=r/6*Math.PI, R=.036*Math.sin(t)+.004, dietro=.5-.5*Math.cos(a); return [Math.sin(a)*(.078+R*(1+.5*dietro)),1.452-Math.cos(t)*(.022+.03*dietro)-.02*dietro,-.012+Math.cos(a)*(.066+R*(1+1.5*dietro)),.9+.15*Math.sin(a*7)]; },v.manto.col,0,1.3);      // il cappuccio abbassato, attorno al collo
  if(v.carico) B.telo(11,16,true,function(r,c){ var t=r/10*Math.PI, a=-c/16*6.28318, R=Math.pow(Math.max(0,Math.sin(t)),.55)*(1+.06*Math.sin(a*3+r)), z=-Math.cos(t)*.27*(1+.12*Math.pow(Math.abs(Math.cos(t)),6)), x=Math.sin(a)*R*.118, y=Math.cos(a)*R*.112; return [.175+x+.12*z,1.505+y-.55*Math.pow(z,2)-.9*Math.max(0,x)*Math.max(0,x)*2,-.05+z,.84+.2*Math.sin(a*3+r*1.7)]; },RM.col(0xa8987a),0,1.3);      // il sacco pieno, a cavallo della spalla sinistra
  /* braccia, gambe, piedi */
  var sotto=!!copre, os=sotto?3:2;
  [-1,1].forEach(function(s){
    if(sotto&&var2&&s<0&&(mt==='spalle'||ve)) bracciopiegatoF(B,s,v,pel,tc,tm,s*3,ve?-.045:-.03,ve?1.245:1.2,ve?.165:.172);
    else if(sotto&&(mt==='paenula'||mt==='lungo'||mt==='planeta'||(ve&&ve.t!=='bianco'&&!var2))){ if(mt==='planeta') manoF(B,s,s*3,pel,-.02,-.01); }      // le braccia restano sotto il manto chiuso
    else braccioF(B,s,v,pel,tc,tm,s*os,sotto,sem+s);
    if(!lunga) gambaF(B,s,pel);
    piedeF(B,s,SANDALO,!lunga); });
  return B.geometria(); }
RM.figuraFine=PRIMI?corpoFine:null;
/* I volti e le stoffe da vicino (23 dicembre 2026; nelle vedute da terra le figure sembravano manichini di legno). Tutto nello shader, senza geometria: occhi, sopracciglia, labbra e guance; pelle e capelli di
   tono diverso da persona a persona; pieghe della veste che si aprono verso l'orlo, trama, ombra sotto le braccia e sotto l'orlo, polvere in basso. Vale solo dove un pixel copre meno di circa 2 cm, e
   solo sul PC. Disegno nostro (SCHEMA): nessun colore nuovo delle vesti, nessun ornamento. ?volti=no lo spegne. */
var VOLTI=!/[?&]volti=no/.test(location.search)&&!RM.telDef&&!RM.piccolo;
var VOLTI_T=['{ float fgW=max(length(dFdx(vFg)),length(dFdy(vFg))); float fgV=1.0-smoothstep(0.007,0.024,fgW); vec3 fgC=diffuseColor.rgb; float fgK=vFk.x, fgO=abs(vFk.y), fgR=(fgK<-0.5||(fgK>1.2&&fgK<1.4))?1.0:0.0;',
  '  if(fgK>1.5 && fgK<2.5) fgC*=mix(0.80,1.10,fract(vFk.z*7.13));',      // la carnagione, da persona a persona
  '  if(fgK>2.5 && fgK<3.5) fgC*=mix(vec3(0.75),vec3(1.75,1.55,1.35),pow(fract(vFk.z*3.77),3.0));',
  '  vec3 fgB=fgC;',
  '  if(fgV>0.0){ vec3 q=vFg; float an=atan(q.x,q.z);',
  '    if(fgK>1.5 && fgK<2.5){',
  '      fgC*=1.0+0.14*(fgN(q.xy*vec2(55.0,55.0)+q.z*40.0)-0.5);',
  '      if(fgO<0.5 && q.y>1.49 && q.z>0.012){ float ax=abs(q.x); float sf=max(fgW,0.0012);',      // il volto
  '        fgC=mix(fgC,fgC*vec3(1.13,0.90,0.86),0.55*exp(-(pow((ax-0.036)/0.017,2.0)+pow((q.y-1.572)/0.016,2.0))));',      // le guance
  '        fgC*=1.0-0.34*exp(-(pow((ax-0.028)/0.017,2.0)+pow((q.y-1.615)/0.009,2.0)));',      // l orbita
  '        float ey=length(vec2((ax-0.028)/0.0125,(q.y-1.610)/0.0052)); float es=sf/0.0052; float eo=1.0-smoothstep(1.0-0.5*es,1.0+0.5*es,ey); fgC=mix(fgC,vec3(0.50,0.46,0.40),eo*0.85);',
  '        float ir=length(vec2(ax-0.0275,q.y-1.6105)); fgC=mix(fgC,vec3(0.045,0.028,0.018),eo*(1.0-smoothstep(0.0046-0.5*sf,0.0046+0.5*sf,ir)));',
  '        float pa=abs(q.y-1.6155+pow((ax-0.028)/0.0135,2.0)*0.0035); fgC*=1.0-0.62*(1.0-smoothstep(0.0009,0.0009+sf,pa))*step(ax,0.043)*step(0.013,ax);',      // la palpebra
  '        float so=abs(q.y-1.6300+pow((ax-0.026)/0.018,2.0)*0.0045); fgC=mix(fgC,fgC*vec3(0.30,0.26,0.24),0.8*(1.0-smoothstep(0.0020,0.0020+sf,so))*smoothstep(0.008,0.013,ax)*(1.0-smoothstep(0.040,0.047,ax)));',      // il sopracciglio
  '        float bo=length(vec2(q.x/0.0225,(q.y-1.5365)/0.0062)); fgC=mix(fgC,fgC*vec3(0.92,0.62,0.56),0.75*(1.0-smoothstep(0.7,1.15,bo)));',      // le labbra
  '        fgC*=1.0-0.55*(1.0-smoothstep(0.0006,0.0006+sf,abs(q.y-1.5368-0.35*q.x*q.x/0.022)))*(1.0-smoothstep(0.018,0.023,ax));',
  '        fgC*=1.0-0.30*exp(-(pow(q.x/0.012,2.0)+pow((q.y-1.5795)/0.0045,2.0))); }',      // sotto il naso
  '    } else if(fgK>2.5 && fgK<3.5){ fgC*=0.72+0.62*fgN(vec2(an*26.0+4.0*fgN(q.xy*14.0),q.y*22.0)); }',      // le ciocche
  '    else if(fgK<1.5){',
  '      float w=clamp((1.36-q.y)/1.1,0.0,1.0), f1, f2;',
  '      if(fgO<0.5){ float u=an*5.0+1.7*fgN(vec2(an*1.4+vFk.z,q.y*2.1))+vFk.z; f1=abs(sin(u)); f2=abs(sin(u*2.3+2.0*fgN(vec2(q.y*3.0,an*2.0)))); }',      // le pieghe che cadono
  '      else { float u=q.y*21.0+3.0*fgN(vec2(an*3.0,q.y*6.0+vFk.z)); f1=abs(sin(u)); f2=abs(sin(u*1.9+q.x*30.0)); w=0.35; }',      // le grinze della manica
  '      float pg=mix(1.0,0.66+0.44*smoothstep(0.02,0.62,f1),0.30+0.70*w)*mix(1.0,0.84+0.20*smoothstep(0.0,0.5,f2),0.35+0.65*w); fgC*=mix(pg,0.88*(1.0-0.22*(1.0-pg)),fgR);',
  '      fgC*=1.0+0.10*(fgN(vec2(an*60.0,q.y*300.0))-0.5)*(1.0-smoothstep(0.002,0.006,fgW));',      // la trama
  '      if(fgO<0.5 && fgR<0.5) fgC*=1.0-0.30*smoothstep(0.125,0.185,abs(q.x))*smoothstep(0.80,0.95,q.y)*(1.0-smoothstep(1.22,1.36,q.y));',      // l ombra del braccio sul fianco
  '      fgC=mix(fgC,fgC*vec3(0.74,0.66,0.55),0.6*(1.0-smoothstep(0.02,0.30,q.y))*(0.5+0.5*fgN(q.xz*18.0+q.y*9.0))); }',      // la polvere della strada
  '    else fgC*=0.82+0.34*fgN(vec2(an*20.0,q.y*46.0));',
  '    fgC*=1.0-0.28*(1.0-smoothstep(0.0,0.10,abs(q.y-1.475)))*step(1.5,fgK)*(1.0-step(2.5,fgK))*(1.0-step(0.5,fgO))*step(q.y,1.50); }',      // il collo sotto il mento
  '  fgC=mix(fgB,fgC,fgV); if(fgK<2.5) fgC=mix(vec3(dot(fgC,vec3(0.30,0.55,0.15))),fgC,fgK<1.5?0.70:0.84); diffuseColor.rgb=fgC; }'].join(String.fromCharCode(10));
var PASSI_VERI=!/[?&]passi=prima/.test(location.search);
function matFigure(){ var m=new THREE.MeshLambertMaterial({vertexColors:true}), A=String.fromCharCode(10);
  m.onBeforeCompile=function(sh){ sh.uniforms.uPasso=uPasso;
    sh.vertexShader=sh.vertexShader.replace('#include <common>',['#include <common>','attribute float oscilla; attribute float fisso; attribute float fase; attribute float moto; attribute vec3 posa; uniform float uPasso;',VOLTI?'varying vec3 vFg; varying vec3 vFk;':''].join(A))
      .replace('#include <color_vertex>',['#include <color_vertex>','vColor.xyz=mix(vColor.xyz,color.xyz,clamp(fisso,0.0,1.0));',VOLTI?'vFg=position*10.0; vFk=vec3(fisso,oscilla,fract(fase*0.159155));':''].join(A))
      .replace('#include <begin_vertex>',['#include <begin_vertex>',
        'float fP=uPasso*5.6+fase; float ao=abs(oscilla); float sg=sign(oscilla);',
        'float alz=step(2.5,abs(posa.y)); float due=(abs(posa.y-2.0)<0.1 || posa.y>3.5)?1.0:0.0; float lt=posa.y-2.0*sign(posa.y)*alz;',      // 4 dicembre 2026: ±3 un braccio alzato alla spalla, 4 tutti e due (posaVertice, più sopra)
        'float pg=(ao>1.5 && ao<2.5 && (due>0.5 || abs(lt-sg)<0.1))?1.0:0.0; float mw=moto*(ao>2.5?0.3:1.0);',      // questo braccio è piegato (posaVertice, più sopra)
        'if(pg>0.5 && transformed.y<0.1125){ vec3 q=transformed; q.y-=0.1115; float b=alz>0.5?-2.8:(due>0.5?-1.3:-1.1); float cb=cos(b), sb=sin(b); transformed=vec3(q.x,q.y*cb-q.z*sb+0.1115,q.y*sb+q.z*cb); }',
        'transformed.x+=posa.z*(transformed.y<0.092?sin(1.5708*max(transformed.y,0.0)/0.092):1.0-0.6*smoothstep(0.092,0.145,transformed.y));',
        'if(ao>0.5){ float br=step(1.5,ao); float pv=mix(0.092,0.138,br); float an=sin(fP)*mw*mix(0.42,-0.32,br)*sg*(1.0-mix(0.75,1.0,alz)*pg);',
        PASSI_VERI?'  if(br<0.5 && transformed.y<0.0331){ float gi=moto*(0.12+0.95*max(0.0,-cos(fP)*sg)); float cg=cos(gi), sn=sin(gi); vec3 g=transformed; g.y-=0.033; transformed=vec3(g.x,g.y*cg-g.z*sn+0.033,g.y*sn+g.z*cg); } if(br>0.5 && pg<0.5 && transformed.y<0.1115){ float gi=-mw*(0.3+0.22*sin(fP)*sg); float cg=cos(gi), sn=sin(gi); vec3 g=transformed; g.y-=0.1115; transformed=vec3(g.x,g.y*cg-g.z*sn+0.1115,g.y*sn+g.z*cg); }':'',      // 23 dicembre 2026, sera (l'utente: «devi migliorare anche il modo di camminare delle persone»): il ginocchio si piega quando la gamba passa avanti, il gomito segue il braccio
        '  vec3 q=transformed; q.y-=pv; float ca=cos(an), sa=sin(an); transformed=vec3(q.x,q.y*ca-q.z*sa,q.y*sa+q.z*ca); transformed.y+=pv; }',
        '{ float t=posa.x*smoothstep(0.141,0.152,transformed.y); float ct=cos(t), st=sin(t); transformed.xz=vec2(transformed.x*ct+transformed.z*st,-transformed.x*st+transformed.z*ct); }',      // la testa girata
        PASSI_VERI?'{ float hp=0.42*moto*sin(fP); transformed.y-=0.092*(1.0-cos(hp)); transformed.x+=0.0014*moto*cos(fP)*smoothstep(0.03,0.09,transformed.y); float tz=0.09*moto*sin(fP)*smoothstep(0.09,0.135,transformed.y)*(1.0-smoothstep(0.141,0.152,transformed.y)); transformed.xz+=vec2(transformed.z,-transformed.x)*tz; }':'transformed.y+=abs(sin(fP))*0.0035*moto;'].concat(      // il corpo si abbassa quando le gambe sono aperte (prima si alzava: i piedi si staccavano da terra), pende verso la gamba che porta, le spalle girano contro il bacino
PERS_PRIMA?[]:[
        'if(ao<0.5 && transformed.y<0.092){ float lz=(0.092-transformed.y)*sin(moto*0.42*sin(fP)); transformed.z-=lz/(1.0+abs(lz)*55.0)*clamp(transformed.x*90.0,-1.0,1.0); }',      // 24 dicembre 2026: la veste segue le gambe, ogni metà la sua (prima la coscia bucava la stoffa a ogni passo)
        'float vw=(ao<0.5)?(1.0-smoothstep(0.0,0.093,transformed.y)):0.0; float va=atan(transformed.x,transformed.z+0.00001);',      // 22 dicembre 2026: l'orlo della veste ondeggia (le pieghe si spostano in giro, l'orlo va avanti e indietro col passo) e il busto si piega un poco secondo l'andatura; nessun programma nuovo. Con moto=0 non si muove nulla. La media (6 lati) ha un lobo ogni due vertici: lì è un respiro d'insieme
        'transformed.xz*=1.0+vw*vw*moto*0.07*sin(va*3.0-fP*0.5); transformed.z+=vw*vw*0.0012*moto*sin(fP+1.2);',
        'transformed.z+=0.017*(moto-0.8)*smoothstep(0.05,0.14,transformed.y)*step(0.5,moto);']).join(A));
    if(VOLTI) sh.fragmentShader=sh.fragmentShader.replace('#include <common>',['#include <common>','varying vec3 vFg; varying vec3 vFk;','float fgH(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }',
      'float fgN(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(fgH(i),fgH(i+vec2(1.0,0.0)),f.x),mix(fgH(i+vec2(0.0,1.0)),fgH(i+vec2(1.0,1.0)),f.x),f.y); }'].join(A)).replace('#include <color_fragment>','#include <color_fragment>'+A+VOLTI_T);
  }; if(VOLTI) m.extensions={derivatives:true}; return m; }
/* I passanti per epoca (25 novembre 2026, sera): una maglia a istanze per ogni veste dell'epoca (EPOCHE, più sopra), fatte la prima volta che servono; cambiando epoca
   si spengono quelle dell'altra. Il colore della tunica (colT) e quello del punto lontano (col: il mantello o il velo, se ci sono) vengono dalle tinte della veste. */
var figure=[], ombraFig, MAXF=Math.max.apply(null,RM.QUALITA.figure), EP=-1, SET=[], TAB=[], colT=new Float32Array(NP*3);
var matF=MAXF?matFigure():null;
/* Figure che si muovono fuori dai passanti (5 dicembre 2026, giro B: gli uomini che si allenano nel Ludus Magnus e nell'anfiteatro Castrense, js/scene-tappe.js). Lo stesso
   materiale dei passanti (matF: nessun programma nuovo), con fase, moto e posa per istanza; extra: [[geometria in metri, colore, oscilla]] aggiunte al corpo (la spada di legno
   nella destra ha oscilla -2 e segue l'avambraccio, anche nelle pose piegate e alzate). n: quante istanze al più. */
RM.figureVive={ uPasso:uPasso, mat:function(){ return matF||(matF=matFigure()); },
  geo:function(veste,k,d,extra,n){ var g=corpo(veste,k,d), B=new Parti(), A=g.attributes;
    (extra||[]).forEach(function(q){ B.metti(q[0],q[1],q[2],true); });
    function unisci(nome,b,w){ var a=A[nome].array, o=new Float32Array(a.length+b.length); o.set(a); o.set(b,a.length); return new THREE.Float32BufferAttribute(o,w); }
    var q=new THREE.BufferGeometry(); q.setAttribute('position',unisci('position',B.p,3)); q.setAttribute('normal',unisci('normal',B.n,3)); q.setAttribute('color',unisci('color',B.c,3));
    q.setAttribute('oscilla',unisci('oscilla',B.o,1)); q.setAttribute('fisso',unisci('fisso',B.f,1)); q.setAttribute('ombra',unisci('ombra',B.s,1)); g.dispose(); cuoci(q);
    q.setAttribute('fase',new THREE.InstancedBufferAttribute(new Float32Array(n),1)); q.setAttribute('moto',new THREE.InstancedBufferAttribute(new Float32Array(n),1)); q.setAttribute('posa',new THREE.InstancedBufferAttribute(new Float32Array(n*3),3));
    return q; },
  ombra:function(){ return ombraFig; } };      // la macchia d'appoggio dei passanti: chi la vuole ne prende geometria e materiale (nessun programma nuovo)
function tabella(ep){ if(TAB[ep]) return TAB[ep]; var L=EPOCHE[ep], nomi=[], t=[], i, j;
  L.forEach(function(q){ if(nomi.indexOf(q[0])<0) nomi.push(q[0]); });
  for(i=0;i<L.length;i++) for(j=0;j<L[i][1];j++) t.push({f:nomi.indexOf(L[i][0]), s:L[i][2]||1, v:VESTI[L[i][0]]});
  while(t.length<100) t.push(t[t.length-1]);
  var pf=nomi.indexOf(ep===0?'portatore3':'portatore4');      // la veste di chi la porta per forza (forza[i]=1: i portatori); nel VII-IX secolo non serve
  var pl=nomi.indexOf(['tunica3','tunica4','tunica7'][ep]);      // 4 dicembre 2026: i portatori delle lettighe (forza[i]=2) in tunica corta, con la maglia della tunica dell'epoca: nessuna maglia nuova
  return (TAB[ep]={nomi:nomi, t:t, fz:pf<0?null:{f:pf, s:1, v:VESTI[nomi[pf]]}, lt:pl<0?null:{f:pl, s:1, v:VESTI[nomi[pl]]}}); }
function maglieEpoca(ep){
  if(SET[ep]) return SET[ep];
  SET[ep]=tabella(ep).nomi.map(function(nome,q){ var g=cuoci(corpo(nome,q*3+1)); g.setAttribute('fase',new THREE.InstancedBufferAttribute(new Float32Array(MAXF),1)); g.setAttribute('moto',new THREE.InstancedBufferAttribute(new Float32Array(MAXF),1));
    g.setAttribute('posa',new THREE.InstancedBufferAttribute(new Float32Array(MAXF*3),3));
    var m=new THREE.InstancedMesh(g,matF,MAXF); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(MAXF*3),3); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.count=0; m.visible=false; m.frustumCulled=false; m.receiveShadow=true; m.userData.gruppo='vita'; RM.scene.add(m); figure.push(m); return m; });
  return SET[ep]; }
/* le maglie dei primi piani: una per veste e per variante, fatte una per fotogramma quando servono */
var SETP=[], pxP=60, nPrimi=0, fattaP=-1;
function primaDi(ep,q){      // q: due volte il numero della veste, più la variante; null finché non è pronta
  var S=SETP[ep]||(SETP[ep]=[]); if(S[q]!==undefined) return S[q]; if(fattaP===FRV) return null; fattaP=FRV;
  var nome=tabella(ep).nomi[q>>1], g=corpoFine(nome,q*3+1+ep,q&1); if(!g) return (S[q]=null);
  var N=Math.max.apply(null,RM.QUALITA.primi); g.setAttribute('fase',new THREE.InstancedBufferAttribute(new Float32Array(N),1)); g.setAttribute('moto',new THREE.InstancedBufferAttribute(new Float32Array(N),1)); g.setAttribute('posa',new THREE.InstancedBufferAttribute(new Float32Array(N*3),3));
  var m=new THREE.InstancedMesh(g,matF,N); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
  m.count=0; m.visible=false; m.frustumCulled=false; m.receiveShadow=true; m.userData.gruppo='vita'; RM.scene.add(m); figure.push(m); return (S[q]=m); }
function vestiEpoca(anno){      // le tinte di tutti, per l'epoca dell'anno
  var ep=epoca(anno); if(ep===EP) return; EP=ep; var TB=tabella(ep), T=TB.t, i;
  for(i=0;i<NP;i++){ var h=((i*2654435761)>>>0)%100, v=(forza[i]===1&&TB.fz)?TB.fz.v:(forza[i]===2&&TB.lt)?TB.lt.v:T[h].v, ti=v.tinte, c=ti[((i*7919)>>>0)%ti.length], k=.9+((i*.371)%1)*.2, cp=(v.manto&&v.manto.col)||(v.velo&&v.velo.col)||c;
    colT[i*3]=c.r*k; colT[i*3+1]=c.g*k; colT[i*3+2]=c.b*k; k*=.8; col[i*3]=cp.r*k; col[i*3+1]=cp.g*k; col[i*3+2]=cp.b*k; }      // il punto lontano non ha luce né ombra: un poco più scuro, come la figura illuminata
  if(gGente) gGente.attributes.color.needsUpdate=true;
  figure.forEach(function(m){ m.count=0; m.visible=false; }); }
if(MAXF){
  var texOmbra=RM.tela(32,32,function(g){ var q=g.createRadialGradient(16,16,0,16,16,16); q.addColorStop(0,'rgba(0,0,0,.55)'); q.addColorStop(.6,'rgba(0,0,0,.25)'); q.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=q; g.fillRect(0,0,32,32); },false);
  ombraFig=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:texOmbra,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),MAXF);
  ombraFig.instanceMatrix.setUsage(THREE.DynamicDrawUsage); ombraFig.count=0; ombraFig.visible=false; ombraFig.frustumCulled=false; ombraFig.userData.gruppo='vita'; RM.scene.add(ombraFig);
}
/* ---------- la figura media, l'ombra pulita, andature e gruppi (22 dicembre 2026, notte; l'utente: «persone» da rifare, «alzare di tanto il livello») ----------
   Fra il punto lontano e la figura piena (14 pixel) c'è ora una persona vera a istanze: testa, busto a campana a sei lati, gambe e braccia a tre (da 48 a 60 triangoli, contro i circa 350
   della piena); due maglie (veste corta con le gambe nude, veste lunga: donne, toga, clero, `orlo`<.2 come in corpo) con lo stesso materiale matF (nessun programma nuovo), lo stesso passo e
   gli stessi colori (la tinta del mantello o del velo, come il punto). Tutto ciò che segue è SCHEMA, non fonte: l'andatura (tre classi: strascicata, normale, svelta; con un carico più lenta),
   la cadenza che segue la velocità vera, il voltarsi piano, i gruppi di tre che parlano (viandanti: metà ferme, a gruppi di tre; luoghi: tre su quattro), l'ombra a ellisse opposta al sole;
   nessuna fonte scritta o figurata dà passo, velocità o gruppi dei Romani. ?persone=prima toglie tutto. */
RM.QUALITA.mezze=[0,800,1500,3000,300];      // quante figure medie al più, per gradino (bassa, media, alta, massima, telefono)
var MAXM=(MAXF&&!PERS_PRIMA)?Math.max.apply(null,RM.QUALITA.mezze):0, mezze=[], ombraPass=null, kM=3, nMedie=0, nPiene=0;
var LARGO=.095, ANDATURE=[[.8,1.12],[.93,1],[1.04,.9]];      // moto e cadenza: strascicata, normale, svelta (schema)
function figuraMedia(lunga){
  var B=new Parti(), pel=PELLE[0], cap=CAPELLI[0], h=lunga?.02:.48;
  B.metti(girato([[.205,h],[.17,1.34],[.05,1.46]],6,1,.78),BIANCO,0,false);      // il busto e la veste, a campana
  [-1,1].forEach(function(s){
    if(!lunga) B.metti(tratto([s*.09,.04,0],[s*.09,.62,0],.045,.055,3),pel,s,true);      // le gambe nude, sotto la veste corta
    B.metti(tratto([s*.19,1.34,0],[s*.2,.93,.04],.045,.035,3),BIANCO,2*s,false); });      // le braccia, nella manica
  B.metti(new THREE.CylinderGeometry(.055,.07,.19,4,1,true).rotateY(Math.PI/4).translate(0,1.6,0),pel,0,true,function(x,y){ return y>1.65?cap:null; });      // la testa
  B.metti(new THREE.CircleGeometry(.055,4).rotateX(-Math.PI/2).rotateY(Math.PI/4).translate(0,1.695,0),cap,0,true);      // i capelli, sopra
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(B.p,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(B.n,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(B.c,3));
  g.setAttribute('oscilla',new THREE.Float32BufferAttribute(B.o,1)); g.setAttribute('fisso',new THREE.Float32BufferAttribute(B.f,1)); return g; }
if(MAXM){ [false,true].forEach(function(lunga){ var g=figuraMedia(lunga); g.setAttribute('fase',new THREE.InstancedBufferAttribute(new Float32Array(MAXM),1)); g.setAttribute('moto',new THREE.InstancedBufferAttribute(new Float32Array(MAXM),1));
    g.setAttribute('posa',new THREE.InstancedBufferAttribute(new Float32Array(MAXM*3),3));      // posa a zero: nessuna testa girata, nessun braccio piegato
    var m=new THREE.InstancedMesh(g,matF,MAXM); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(MAXM*3),3); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.count=0; m.visible=false; m.frustumCulled=false; m.receiveShadow=true; m.userData.gruppo='vita'; RM.scene.add(m); figure.push(m); mezze.push(m); });
  var texPass=RM.tela(64,64,function(g){ var q=g.createRadialGradient(32,32,0,32,32,32); q.addColorStop(0,'rgba(0,0,0,.62)'); q.addColorStop(.35,'rgba(0,0,0,.45)'); q.addColorStop(.7,'rgba(0,0,0,.12)'); q.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=q; g.fillRect(0,0,64,64); },false);
  ombraPass=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:texPass,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),MAXF+MAXM);
  ombraPass.instanceMatrix.setUsage(THREE.DynamicDrawUsage); ombraPass.count=0; ombraPass.visible=false; ombraPass.frustumCulled=false; ombraPass.userData.gruppo='vita'; RM.scene.add(ombraPass); }
var soleLuce=null, soleCerca=true, SOLE_FISSO=[-610,330,-170];
function direzioneSole(out){      // il sole (la prima luce direzionale con il suo bersaglio nella scena), cercata una volta sola, senza guardare castShadow (con «ombre» spente la luce c'è lo stesso)
  if(soleCerca){ soleCerca=false; var cc=RM.scene.children, q; for(q=0;q<cc.length;q++) if(cc[q].isDirectionalLight && cc[q].target){ soleLuce=cc[q]; break; } }
  if(soleLuce){ out[0]=soleLuce.position.x-soleLuce.target.position.x; out[1]=soleLuce.position.y-soleLuce.target.position.y; out[2]=soleLuce.position.z-soleLuce.target.position.z; }
  else { out[0]=SOLE_FISSO[0]; out[1]=SOLE_FISSO[1]; out[2]=SOLE_FISSO[2]; } }
var dirF=new Float32Array(NP), dirS=new Float32Array(NP).fill(1e9), ph=new Float32Array(NP), vV=new Float32Array(NP).fill(-1), grY=new Float32Array(NP), jA2=new Float32Array(NP), jB2=new Float32Array(NP), andC=new Uint8Array(NP), prima=new Float32Array(NP*2), mF=new THREE.Matrix4(), qF=new THREE.Quaternion(), vF=new THREE.Vector3(), sF=new THREE.Vector3(), eF=new THREE.Euler();
(function(){ var q, h, u1, u2, a, b; for(q=0;q<NP;q++){ h=hh(q*7+3,21); andC[q]=Math.min(2,Math.floor(h*3)); u1=(h*3)%1; u2=(h*7)%1; a=.9+.2*u1; b=.9+.2*u2; jA2[q]=a*a; jB2[q]=b*b; ph[q]=(q*.618034%1)*6.283; } })();      // UN solo seme (21) per le soglie di cambio (piena e media) e per la classe d'andatura, da bit diversi; nessuna chiamata a rnd; la fase è quella di prima
/* 28 novembre 2026, sesto giro (le prime misure dall'iPhone): si carica sulla scheda grafica solo la parte usata di un attributo, i primi k valori (le istanze disegnate),
   non tutto l'attributo, che è grande quanto il gradino più alto. Prima le figure vicine caricavano circa 300 kB a ogni fotogramma anche con poche persone in vista; su Safari ogni
   caricamento passa a un altro processo. La scheda grafica legge solo le istanze contate: l'immagine non cambia. */
if(RM.fluido) RM.fluido.parziale=!/[?&]parziale=0/.test(location.search);      // ?parziale=0 lo spegne (per le prove; anche a pagina aperta con RM.fluido.parziale=false)
function parziale(a,k){ if(RM.fluido && RM.fluido.parziale===false){ a.updateRange.count=-1; a.needsUpdate=true; return; } a.updateRange.offset=0; a.updateRange.count=Math.min(k,a.array.length); a.needsUpdate=true; }
RM.parziale=parziale;
/* Gesti per i soli passanti. La posa delle scene e le braccia che
   sorreggono le lettighe restano quelle di prima. */
var gestiSoglia=[
  {yaw:.12,braccio:-1,anca:-.004}, {yaw:-.34,braccio:0,anca:.003},
  {yaw:.08,braccio:2,anca:.001}, {yaw:-.14,braccio:1,anca:.004},
  {yaw:.41,braccio:0,anca:-.003}, {yaw:.18,braccio:1,anca:-.002},
  {yaw:-.22,braccio:-1,anca:.0035}, {yaw:0,braccio:0,anca:0}
];
var sostieneCarico={yaw:-.15,braccio:3,anca:0};
var vCull=new THREE.Vector3(), ult=new Uint32Array(NP), FRV=1, DTM=0, ombSol=[0,0,0], ombCs=0, ombSn=1, ombW=.075, ombL=.2, cmz=[0,0];
function scriviOmbra(arr,c,x,y,z,s){ var b=c*16, W=ombW*s, L=ombL*s, f=.22*L; arr[b]=ombCs*W; arr[b+1]=0; arr[b+2]=-ombSn*W; arr[b+3]=0; arr[b+4]=0; arr[b+5]=1; arr[b+6]=0; arr[b+7]=0; arr[b+8]=ombSn*L; arr[b+9]=0; arr[b+10]=ombCs*L; arr[b+11]=0;
  arr[b+12]=x+ombSn*f; arr[b+13]=y+.003; arr[b+14]=z+ombCs*f; arr[b+15]=1; }      // l'ombra pulita: un'ellisse allungata opposta al sole, a mano (12 numeri) invece di compose
function ALTI(i){ return .955+.09*((i*.7548777)%1); }
function LARGHI(i){ return .95+.11*((i*.5698403)%1); }
function figureVicine(n){
  var max=MAXF?(RM.QUALITA.figure[RM.q]||0):0, maxM=MAXM?(RM.QUALITA.mezze[RM.q]||0):0, i, k, pass=!PERS_PRIMA, OM=ombraPass||ombraFig;
  if(!max){ if(MAXF && (figure.some(function(m){ return m.count; })||ombraFig.count||ombraFig.visible||(ombraPass&&(ombraPass.count||ombraPass.visible)))){ figure.forEach(function(m){ m.count=0; m.visible=false; }); ombraFig.count=0; ombraFig.visible=false; if(ombraPass){ ombraPass.count=0; ombraPass.visible=false; } } nMedie=nPiene=0; return; }      // spente: in «bassa» non si compilano né si disegnano (né le medie né le ombre)
  if(EP<0) vestiEpoca(annoOra);
  var cam=RM.camera.position, pxs=RM.vistaU.uPxScala.value, lim=.165*pxs/(pass?14:12), lim2=lim*lim, lim12=.165*pxs/12, M=null, TB=tabella(EP), T=TB.t, conta=null, tot=0, cx=cam.x, cy=cam.y, cz=cam.z, ns=0, nm=0, dtm=DTM;      // piena: alta più di quattordici pixel sullo schermo (dodici prima, 22 dicembre 2026: sotto c'è la figura media); le persone nelle case restano a dodici
  var limM=Math.min(lim*kM,45), limM2=limM*limM, limX2=limM2*1.21;
  cmz[0]=0; cmz[1]=0; FRV++;
  var maxP=PRIMI&&pass?(RM.QUALITA.primi[RM.q]||0):0, limP=.165*pxs/pxP, limP2=maxP?limP*limP:0, contaP=[], nP=0, qP, mP;
  var cullF=false, fwx=0, fwy=0, fwz=0, cos2=0;      // chi sta dietro la camera o fuori dall'inquadratura (cono più largo della diagonale, più 11 gradi) resta un punto: prima le figure del tetto si spendevano anche dietro di noi
  if(pass){ var cc=RM.camera, ang=Math.atan(Math.tan(cc.fov*.0087266/(cc.zoom||1))*Math.sqrt(1+cc.aspect*cc.aspect))+.2; if(ang<1.5){ cc.getWorldDirection(vCull); fwx=vCull.x; fwy=vCull.y; fwz=vCull.z; cos2=Math.cos(ang); cos2*=cos2; cullF=true; } }
  if(pass){ direzioneSole(ombSol); var shz=Math.hypot(ombSol[0],ombSol[2])||1, tnz=Math.max(.2,ombSol[1]/shz); ombSn=-ombSol[0]/shz; ombCs=-ombSol[2]/shz; ombL=.075*(1+1.1/tnz); OM.material.opacity=.9*(1-.85*(RM.notte||0)); }
  for(var ii=0;ii<n;ii++){ i=ii<NLP?NP0+ii:ii-NLP; var o=i*3, y=pos[o+1]; if(y<-50) continue;      // 4 dicembre 2026: prima i portatori delle lettighe (in coda alla fila), che da vicino non hanno altro corpo che questo; poi gli altri come prima
    var dx=pos[o]-cx, dz=pos[o+2]-cz, dy=y-cy, d2=dx*dx+dy*dy+dz*dz, mx=pos[o]-prima[i*2], mz=pos[o+2]-prima[i*2+1], mv=mx*mx+mz*mz;
    if(mv>1e-8 && mv<1 && forza[i]!==2) dirF[i]=Math.atan2(mx,mz); prima[i*2]=pos[o]; prima[i*2+1]=pos[o+2];      // i portatori delle lettighe guardano dove va la lettiga (dirF scritto da muoviCarri), anche mentre gira (riserva 559)
    if(RM.cameraPiedi && d2<.09 && forza[i]!==2){ var dl=Math.sqrt(dx*dx+dz*dz); if(dl<LARGO){ var kl=dl>1e-4?LARGO/dl:0; pos[o]=cx+(kl?dx*kl:LARGO); pos[o+2]=cz+dz*kl; dx=pos[o]-cx; dz=pos[o+2]-cz; } }      // 23 dicembre 2026, sera (l'utente: «si va a finire in mezzo alle persone»): a piedi chi sta a meno di 95 cm si sposta di lato e fa largo
    var media=false;
    if(cullF && d2>4){ var dpt=dx*fwx+dy*fwy+dz*fwz; if(dpt<0 || dpt*dpt<cos2*d2) continue; }
    if(pass){ if(d2<lim2*jA2[i] && tot<max); else if(maxM && d2<limX2 && nm<maxM && d2<limM2*jB2[i]) media=true; else continue; }      // piena (soglia propria fra il 90 e il 110%), media, o resta il punto
    else if(d2>lim2 || tot>=max) continue;
    if(!media && !M){ M=maglieEpoca(EP); conta=M.map(function(){ return 0; }); }
    var fz=forza[i]===1&&TB.fz, lp=forza[i]===2&&TB.lt, fg=fz?TB.fz:lp?TB.lt:T[((i*2654435761)>>>0)%100], mo=mv>1e-8&&mv<1?1:0, gt=ANDATURE[andC[i]], mt=lp?mo:mo*(fg.v.carico?.78:(pass?gt[0]:.8+.05*((i>>2)%5))), fs, ds=dirF[i];
    if(pass){ if(FRV-ult[i]>1){ dirS[i]=1e9; vV[i]=-1; } ult[i]=FRV; }      // non vista nei fotogrammi scorsi (fuori campo): niente voltarsi né cadenza da recuperare
    if(pass && !lp){      // la cadenza segue la velocità vera (m/s), la direzione insegue quella voluta a 8 rad/s; con dtm=0 («meno animazioni») resta tutto fermo
      if(dtm>0){ var v1=mo?Math.min(3,Math.sqrt(mv)*10/dtm):0; vV[i]=vV[i]<0?v1:vV[i]+(v1-vV[i])*Math.min(1,dtm*6); ph[i]+=6.2832*vV[i]/1.5*gt[1]*dtm; }
      fs=ph[i]-uPasso.value*5.6;
      if(forza[i]!==2){ if(dirS[i]>1e8 || dtm<=0 || !mo) dirS[i]=dirF[i]; else { var dd=dirF[i]-dirS[i], st=8*dtm; dd-=6.2832*Math.round(dd/6.2832); dirS[i]+=dd>st?st:dd<-st?-st:dd; } ds=dirS[i]; } }
    else fs=lp?faseLT(i-I_LT):(i*.618034%1)*6.283;
    if(media){      // la figura media: una persona vera fra il punto e la piena
      var lunga=fg.v.orlo<.2&&!fg.v.seduto, zi=lunga?1:0, Zm=mezze[zi], Za=Zm.userData.za||(Zm.userData.za={f:Zm.geometry.attributes.fase.array, o:Zm.geometry.attributes.moto.array, c:Zm.instanceColor.array, x:Zm.instanceMatrix.array}), cz2=cmz[zi]++, sn=Math.sin(ds), cs=Math.cos(ds), s=fg.s, sLm=s*LARGHI(i), sHm=s*ALTI(i), b=cz2*16, X=Za.x;
      X[b]=cs*sLm; X[b+1]=0; X[b+2]=-sn*sLm; X[b+3]=0; X[b+4]=0; X[b+5]=sHm; X[b+6]=0; X[b+7]=0; X[b+8]=sn*sLm; X[b+9]=0; X[b+10]=cs*sLm; X[b+11]=0; X[b+12]=pos[o]; X[b+13]=piedi[i]; X[b+14]=pos[o+2]; X[b+15]=1;
      Za.c[cz2*3]=col[o]*1.25; Za.c[cz2*3+1]=col[o+1]*1.25; Za.c[cz2*3+2]=col[o+2]*1.25; Za.f[cz2]=fs; Za.o[cz2]=mt;
      scriviOmbra(OM.instanceMatrix.array,ns++,pos[o],piedi[i],pos[o+2],s); nm++; pos[o+1]=-60; continue; }
    mP=null; if(d2<limP2 && nP<maxP){ qP=fg.f*2+((i>>2)&1); mP=primaDi(EP,qP); }
    var m=mP||M[fg.f], c=mP?(contaP[qP]=(contaP[qP]||0)+1)-1:conta[fg.f]++; if(mP) nP++; var ps=lp?POSA_LT[(i-I_LT)%7]:fg.v.carico?sostieneCarico:posaDi(i,false); tot++;
    if(pass){ var sn2=Math.sin(ds), cs2=Math.cos(ds), s2=fg.s, b2=c*16, X2=m.instanceMatrix.array, sL=lp?s2:s2*LARGHI(i), sH=lp?s2:s2*ALTI(i);      // 24 dicembre 2026: alti e larghi non tutti uguali (SCHEMA)
      X2[b2]=cs2*sL; X2[b2+1]=0; X2[b2+2]=-sn2*sL; X2[b2+3]=0; X2[b2+4]=0; X2[b2+5]=sH; X2[b2+6]=0; X2[b2+7]=0; X2[b2+8]=sn2*sL; X2[b2+9]=0; X2[b2+10]=cs2*sL; X2[b2+11]=0; X2[b2+12]=pos[o]; X2[b2+13]=piedi[i]; X2[b2+14]=pos[o+2]; X2[b2+15]=1; }
    else { eF.set(0,dirF[i],0); qF.setFromEuler(eF); vF.set(pos[o],piedi[i],pos[o+2]); sF.set(fg.s,fg.s,fg.s); mF.compose(vF,qF,sF); m.setMatrixAt(c,mF); }
    m.instanceColor.setXYZ(c,colT[o],colT[o+1],colT[o+2]); m.geometry.attributes.fase.array[c]=fs; m.geometry.attributes.moto.array[c]=mt;
    m.geometry.attributes.posa.array[c*3]=(pass&&grY[i])?grY[i]:ps.yaw*(mo?.6:1); m.geometry.attributes.posa.array[c*3+1]=ps.braccio; m.geometry.attributes.posa.array[c*3+2]=mo?0:(((i>>3)%3)-1)*.0035;      // chi cammina gira meno la testa; chi sta fermo sposta il peso su una gamba; chi sta in un gruppo guarda di lato (grY)
    if(pass) scriviOmbra(OM.instanceMatrix.array,ns++,pos[o],piedi[i],pos[o+2],fg.s); else { sF.set(.075*fg.s,1,.075*fg.s); vF.y+=.003; mF.compose(vF,qF,sF); ombraFig.setMatrixAt(ns++,mF); }
    pos[o+1]=-60;                                                                                                           // il punto lontano si spegne
  }
  if(CG.n && tot<max && (RM.notte||0)<.5){      // la gente ferma nelle case (genteCase): le celle dalla più vicina alla camera, al più CASE_Q delle figure del gradino (tetto di triangoli); di notte è dentro
    var lc=lim12*.6, lc2=lc*lc, maxC=Math.min(max,tot+Math.round(max*CASE_Q)), a0=Math.floor(cx/CGC)+2000, e0=Math.floor(cz/CGC)+2000, Lc, w2, P2=CG.p, oc;
    for(oc=0;oc<ANELLI.length && tot<maxC;oc+=3){ if(ANELLI[oc+2]*CGC>lc+CGC*1.5) break; Lc=CG.g[(a0+ANELLI[oc])*4096+e0+ANELLI[oc+1]]; if(!Lc) continue;
      for(w2=0;w2<Lc.length && tot<maxC;w2++){ var u2=Lc[w2]*5, X=P2[u2], Yp=P2[u2+1], Z=P2[u2+2], ddx=X-cx, ddy=Yp-cy, ddz=Z-cz; if(ddx*ddx+ddy*ddy+ddz*ddz>lc2 || (occN && occupato(X,Z))) continue;
        if(!M){ M=maglieEpoca(EP); conta=M.map(function(){ return 0; }); }
        var pid=P2[u2+4]|0, fg2=T[((pid*2654435761)>>>0)%100]; mP=null; if(ddx*ddx+ddy*ddy+ddz*ddz<limP2 && nP<maxP){ qP=fg2.f*2+((pid>>2)&1); mP=primaDi(EP,qP); }
        var m2=mP||M[fg2.f], c2=mP?(contaP[qP]=(contaP[qP]||0)+1)-1:conta[fg2.f]++; if(mP) nP++; var ps2=fg2.v.carico?sostieneCarico:gestiSoglia[(pid*5+(pid>>4))&7]; tot++;
        eF.set(0,P2[u2+3],0); qF.setFromEuler(eF); vF.set(X,Yp,Z); sF.set(fg2.s,fg2.s,fg2.s); mF.compose(vF,qF,sF); m2.setMatrixAt(c2,mF);
        m2.instanceColor.setXYZ(c2,colT[pid*3],colT[pid*3+1],colT[pid*3+2]); m2.geometry.attributes.fase.array[c2]=0; m2.geometry.attributes.moto.array[c2]=0;
        m2.geometry.attributes.posa.array[c2*3]=ps2.yaw; m2.geometry.attributes.posa.array[c2*3+1]=ps2.braccio; m2.geometry.attributes.posa.array[c2*3+2]=ps2.anca||0;
        if(pass) scriviOmbra(OM.instanceMatrix.array,ns++,X,Yp,Z,fg2.s); else { sF.set(.075*fg2.s,1,.075*fg2.s); vF.y+=.003; mF.compose(vF,qF,sF); ombraFig.setMatrixAt(ns++,mF); } } } }
  var S2=SET[EP]||[];
  for(k=0;k<S2.length;k++){ var mm=S2[k], ck=conta?conta[k]:0; mm.count=ck; mm.visible=ck>0; if(ck){ var ga=mm.geometry.attributes; parziale(mm.instanceMatrix,ck*16); parziale(mm.instanceColor,ck*3); parziale(ga.fase,ck); parziale(ga.moto,ck); parziale(ga.posa,ck*3); } }
  var S3=SETP[EP]||[];
  for(k=0;k<S3.length;k++){ var m3=S3[k], c3=contaP[k]||0; if(!m3) continue; m3.count=c3; m3.visible=c3>0; if(c3){ var g3=m3.geometry.attributes; parziale(m3.instanceMatrix,c3*16); parziale(m3.instanceColor,c3*3); parziale(g3.fase,c3); parziale(g3.moto,c3); parziale(g3.posa,c3*3); } }
  nPrimi=nP; if(maxP){ if(nP>=maxP) pxP=Math.min(240,pxP*1.02); else if(nP<.7*maxP) pxP=Math.max(55,pxP/1.01); }      // la distanza dei primi piani si regola da sé sul numero
  for(k=0;k<mezze.length;k++){ var zk=mezze[k], cq=cmz[k]; zk.count=cq; zk.visible=cq>0; if(cq){ var gz=zk.geometry.attributes; parziale(zk.instanceMatrix,cq*16); parziale(zk.instanceColor,cq*3); parziale(gz.fase,cq); parziale(gz.moto,cq); } }
  OM.count=ns; OM.visible=ns>0; if(ns) parziale(OM.instanceMatrix,ns*16);
  nPiene=tot; nMedie=nm; if(pass && maxM){ if(nm>=maxM) kM=Math.max(1.3,kM*.98); else if(nm<.7*maxM) kM=Math.min(4,kM*1.01); }      // il raggio delle medie si regola da sé: oltre il tetto si stringe, sotto il 70% si allarga (fra 1,3 e 4 volte quello delle piene, al più 450 m)
}
RM.figureConta=function(){ return {piene:nPiene, primi:nPrimi, medie:nMedie, kM:kM, ombre:ombraPass?ombraPass.count:ombraFig.count, mezze:RM.QUALITA.mezze[RM.q]||0, piene_max:RM.QUALITA.figure[RM.q]||0}; };      // sola lettura, per le prove

/* ---------- carri, bestie da soma, banchi dell'Emporio, ronde (25 novembre 2026, notte) ----------
   Le forme sono generiche e dichiarate: nessuna fonte letta descrive un carro, un mulo o un banco di Roma. Un carro a due ruote piene tirato da una coppia di buoi
   (la Tabula Heracleensis nomina carri tirati da buoi o da bestie da soma), un mulo col basto, un banco con la tenda di tela non tinta. In metri, poi in unità (×0,1).
   Le zampe oscillano nello shader (perno: la quota dell'anca; zampa: la fase), come le gambe della gente. */
function Pz(){ this.p=[]; this.n=[]; this.c=[]; this.pe=[]; this.pz=[]; this.za=[]; this.pa=[]; this.parte=0; }      // parte: le varianti nella stessa maglia (si vede solo quella dell'istanza, attributo tipo)
Pz.prototype.metti=function(g,colore,perno,zampa,pernoZ){ var q=g.index?g.toNonIndexed():g, P=q.attributes.position.array, Nn=q.attributes.normal.array, i;      // pernoZ: dove sta la zampa lungo il corpo (la zampa gira attorno alla sua spalla, non al centro dell'animale)
  for(i=0;i<P.length;i+=3){ this.p.push(P[i]*.1,P[i+1]*.1,P[i+2]*.1); this.n.push(Nn[i],Nn[i+1],Nn[i+2]); this.c.push(colore.r,colore.g,colore.b); this.pe.push((perno||0)*.1); this.pz.push((pernoZ||0)*.1); this.za.push(zampa||0); this.pa.push(this.parte); }
  return this; };
Pz.prototype.geometria=function(nIst){ var g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
  g.setAttribute('perno',new THREE.Float32BufferAttribute(this.pe,1)); g.setAttribute('pernoZ',new THREE.Float32BufferAttribute(this.pz,1)); g.setAttribute('zampa',new THREE.Float32BufferAttribute(this.za,1)); g.setAttribute('parte',new THREE.Float32BufferAttribute(this.pa,1)); g.setAttribute('tipo',new THREE.InstancedBufferAttribute(new Float32Array(nIst),1));
  g.setAttribute('fase',new THREE.InstancedBufferAttribute(new Float32Array(nIst),1)); g.setAttribute('moto',new THREE.InstancedBufferAttribute(new Float32Array(nIst),1)); return g; };
function scat(w,h,d,x,y,z){ return new THREE.BoxGeometry(w,h,d).translate(x,y,z); }
function palla(rx,ry,rz,x,y,z,lati){ return new THREE.SphereGeometry(1,lati||8,5).scale(rx,ry,rz).translate(x,y,z); }
var C_BUE=RM.col(0x948a7c), C_MULO=RM.col(0x5e4e40), C_CORNA=RM.col(0xcfc4ae), C_ZOCCOLO=RM.col(0x2e2620), C_TUFO=RM.col(0xb09a72), C_SACCO=RM.col(0xb9a98a), C_TERRA=RM.col(0xa35f3c), C_CESTO=RM.col(0x8a6b40);
/* Il bue (26 novembre 2026, rifatto: prima erano due uova con le zampe; l'utente trova le figure «dei lego»). Superfici lisce tese su sezioni ovali (RM.pelle di js/monumenti.js),
   non scatole né sfere: tronco a botte, garrese, collo, testa bassa col muso scuro, corna, orecchie, quattro zampe col garretto piegato e lo zoccolo, coda col fiocco.
   SCHEMA: nessuna fonte letta descrive i buoi da lavoro di Roma; misure da bue da lavoro (garrese a 1,45 m, lungo 2,2 m) e mantello grigio chiaro sono scelte del modello.
   Circa 630 triangoli da vicino (fino:true), circa 330 da lontano e al gradino «bassa». La testa verso +z. */
var C_BUE2=RM.col(0xa59d8f), C_MUSO=RM.col(0x3d3731);
var finta={geo:function(g){ return g; }};      // RM.pelle consegna la superficie a B.geo: qui la si vuole indietro, per metterla nel Pz
function telo(anelli,lati){ return RM.pelle(finta,anelli,C_BUE,lati); }
function bue(B,x0,z0,opz){
  opz=opz||{}; var fino=opz.fino!==false, col=opz.col||C_BUE, nC=fino?9:6, nT=fino?7:5, nZ=fino?5:4, fs=opz.fase||0;
  function an(z,su,giu,rx){ return [x0,(su+giu)/2,z0+z,rx,(su-giu)/2]; }      // una sezione del tronco: dorso, ventre, mezza larghezza
  B.metti(telo([an(-1.08,1.3,1.12,.1),an(-.98,1.35,.86,.275),an(-.72,1.4,.69,.38),an(-.3,1.315,.61,.395),an(.12,1.35,.57,.405),an(.45,1.45,.64,.38),an(.68,1.36,.65,.29),an(.8,1.2,.78,.16)],nC),col);      // il tronco a botte, il garrese sopra le spalle
  B.metti(telo([[x0,1.15,z0+.5,.2,.25],[x0,1.16,z0+.82,.17,.24],[x0,1.15,z0+1.02,.14,.17],[x0,1.03,z0+1.16,.13,.13],[x0,.9,z0+1.3,.1,.1],[x0,.83,z0+1.39,.088,.088]],nT),col);      // il collo e la testa, bassa come sotto il giogo
  if(fino) B.metti(telo([[x0,.8,z0+.6,.05,.06],[x0,.86,z0+.84,.06,.12],[x0,.93,z0+1.02,.04,.06]],5),col);      // la giogaia sotto il collo
  B.metti(telo([[x0,.845,z0+1.37,.092,.09],[x0,.79,z0+1.45,.088,.078],[x0,.765,z0+1.49,.06,.05]],nT),C_MUSO);      // il muso scuro
  [-1,1].forEach(function(s){
    B.metti(telo([[x0+s*.09,1.2,z0+1.06,.04,.04],[x0+s*.2,1.27,z0+1.1,.032,.032],[x0+s*.26,1.41,z0+1.12,.012,.012]],fino?5:3),C_CORNA);      // le corna, in fuori e in su
    if(fino) B.metti(telo([[x0+s*.12,1.12,z0+1.01,.025,.025],[x0+s*.21,1.1,z0+.99,.05,.02],[x0+s*.29,1.07,z0+.97,.008,.008]],4),col);      // le orecchie, di lato
  });
  B.metti(tratto([x0,1.3,z0-1.06],[x0,.62,z0-1.16],.035,.02,fino?4:3),col).metti(palla(.05,.09,.05,x0,.56,z0-1.16,4),C_MUSO);      // la coda col fiocco
  [[-1,1,0],[1,1,Math.PI],[-1,-1,Math.PI],[1,-1,0]].forEach(function(g){ var x=x0+g[0]*.2, dav=g[1]>0, z=z0+(dav?.48:-.68), pe=dav?.95:1.0, fa=g[2]+fs;      // le zampe, a coppie diagonali alterne
    var A=dav?[[x,1.0,z,.12,.16],[x,.65,z-.032,.078,.092],[x,.42,z+.022,.058,.068],[x,.245,z+.012,.039,.043],[x,.09,z+.02,.045,.05]]
             :[[x,1.05,z,.15,.2],[x,.7,z+.035,.1,.132],[x,.47,z-.115,.061,.078],[x,.24,z-.048,.041,.046],[x,.09,z-.02,.045,.05]];      // davanti diritte; dietro la coscia larga e il garretto piegato indietro
    B.metti(telo(A,nZ),col,pe,fa,z).metti(tratto([x,.11,z+(dav?.02:-.02)],[x,0,z+(dav?.05:.01)],.05,.062,4),C_MUSO,pe,fa,z); });      // la zampa e lo zoccolo
}
function giogo(B,xs,z,lar){      // il giogo di legno sopra i due colli, con gli archetti che li cingono (forma: SCHEMA)
  B.metti(scat(lar,.1,.13,0,1.46,z),LEGNO);
  xs.forEach(function(x){ [-1,1].forEach(function(s){ B.metti(tratto([x+s*.19,1.44,z],[x+s*.17,.97,z],.02,.02,4),LEGNO); }); B.metti(scat(.38,.035,.04,x,.95,z),LEGNO); }); }
/* Lettura del volume sul legno delle ruote piene. Stessa corona a dodici
   lati, senza aggiungere pezzi. Il centro resta in luce sul fianco. */
function ruotaPiena(B,s){
  var inizio=B.p.length;
  B.metti(new THREE.CylinderGeometry(.56,.56,.13,12).rotateZ(Math.PI/2).translate(s*.79,.56,-1.5),LEGNO);
  for(var i=inizio;i<B.p.length;i+=3){
    var centro=Math.hypot(B.p[i+1]-.056,B.p[i+2]+.15)<.01;
    var luce=centro?1.32:Math.abs(B.n[i])>.9?.82:.55;
    for(var k=0;k<3;k++) B.c[i+k]*=luce;
  }
}
function geoCarro(){ var B=new Pz();      // una maglia sola: il carro vuoto (tipo 1), con i blocchi (2), con i sacchi (3)
  bue(B,-.46,1.45); bue(B,.46,1.45,{col:C_BUE2,fase:.5});      // la stessa forma dei buoi del traino sul Tevere
  giogo(B,[-.46,.46],2.29,1.35); B.metti(tratto([0,.98,-.42],[0,1.42,2.29],.055,.05,5),LEGNO);                                         // il giogo sul collo e il timone
  B.metti(scat(1.35,.09,2.1,0,.93,-1.5),LEGNO);                                                                                      // il pianale
  [-1,1].forEach(function(s){ B.metti(scat(.06,.32,2.1,s*.65,1.12,-1.5),LEGNO); ruotaPiena(B,s); });      // le sponde e le ruote piene
  B.metti(scat(1.35,.32,.06,0,1.12,-.47),LEGNO).metti(scat(1.35,.32,.06,0,1.12,-2.53),LEGNO);
  B.parte=2; { B.metti(scat(.55,.38,.5,-.3,1.17,-1),C_TUFO).metti(scat(.55,.38,.55,.3,1.17,-1.1),C_TUFO).metti(scat(.6,.36,.5,0,1.17,-1.9),C_TUFO).metti(scat(.5,.32,.45,0,1.52,-1.4),C_TUFO); }      // blocchi per un cantiere
  B.parte=3; { [[-.32,-.85],[.32,-.9],[-.3,-1.6],[.32,-1.65],[0,-2.2]].forEach(function(q,k){ B.metti(palla(.27,.17,.38,q[0],1.15,q[1]),C_SACCO.clone().multiplyScalar(.9+.05*(k%3))); }); B.metti(palla(.27,.17,.38,0,1.43,-1.3),C_SACCO); }      // sacchi
  B.parte=0; return B.geometria(NCAR); }
function geoMulo(){ var B=new Pz();      // un mulo col basto
  /* Profilo a schema. Tronco 56, testa 40, orecchie 8. I 24 triangoli
     recuperati vanno alle quattro zampe, da 22 a 28 ciascuna. */
  B.metti(telo([[0,1.01,-.61,.09,.14],[0,1,-.38,.245,.31],[0,.975,.22,.25,.312],[0,1.03,.54,.145,.22]],7),C_MULO);
  B.metti(tratto([0,1.08,.38],[0,1.37,.705],.153,.093,6),C_MULO);
  B.metti(telo([[0,1.36,.65,.071,.085],[0,1.376,.77,.108,.13],[0,1.29,.94,.068,.071],[0,1.22,1.06,.072,.062]],5),C_MULO);
  [-1,1].forEach(function(s){
    B.metti(new THREE.ConeGeometry(.035,.205,4,1,true).rotateZ(-s*.27).rotateX(-.18).translate(s*.061,1.545,.727),C_MULO);
  });
  B.metti(tratto([0,1.1,-.56],[0,.55,-.7],.035,.02,4),C_MULO.clone().multiplyScalar(.6));
  [[-1,1,0],[1,1,Math.PI],[-1,-1,Math.PI],[1,-1,0]].forEach(function(g){
    var x=g[0]*.14, z=g[1]*.42, avanti=g[1]>0;
    var arto=telo([[x,.93,z*.85,.09,avanti?.095:.125],
      [x,.445,z+(avanti?.018:-.072),.049,.057],[x,.087,z,.033,.039],
      [x,0,z+.023,.052,.072]],4);
    /* Il primo tappo è interno al corpo. RM.pelle accoda le due basi. */
    var ind=arto.index.array;
    arto.setIndex(Array.from(ind.slice(0,72)).concat(Array.from(ind.slice(84))));
    var inizio=B.p.length;
    B.metti(arto,C_MULO,.72,g[2],z);
    for(var i=inizio;i<B.p.length;i+=3) if(B.p[i+1]<.011){
      B.c[i]=C_ZOCCOLO.r; B.c[i+1]=C_ZOCCOLO.g; B.c[i+2]=C_ZOCCOLO.b;
    }
  });
  B.metti(scat(.5,.07,.55,0,1.29,0),CUOIO);                                                                                        // il basto
  [-1,1].forEach(function(s){ B.metti(scat(.22,.36,.52,s*.34,1.04,0),C_SACCO.clone().multiplyScalar(.85)); });                       // i due carichi ai fianchi
  return B.geometria(NMUL); }
function banco(B){      // un banco: tavola, quattro pali, una tenda di tela; sopra ceste e vasi
  B.metti(scat(2,.08,.85,0,.85,0),LEGNO);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){ B.metti(scat(.07,.85,.07,q[0]*.9,.42,q[1]*.36),LEGNO).metti(scat(.06,2.25,.06,q[0]*.95,1.12,q[1]*.4),LEGNO); });
  B.metti(new THREE.BoxGeometry(2.3,.04,1.3).rotateX(.16).translate(0,2.22,0),LT.crema);      // tela non tinta: il colore delle tende non è nelle fonti
  [-.6,0,.6].forEach(function(x,k){ B.metti(new THREE.CylinderGeometry(.2,.16,.16,8).translate(x,.97,-.1),C_CESTO).metti(palla(.17,.07,.17,x,1.06,-.1,6),k===1?LT.bruno:RM.col(0x7d7a45)); });
  B.metti(palla(.12,.2,.12,-.3,1.08,.25,6),C_TERRA).metti(palla(.12,.2,.12,.35,1.08,.25,6),C_TERRA); }
function anfora(B,x,z,inclina,ry){ var g=new THREE.LatheGeometry([[0,0],[.05,.06],[.13,.3],[.17,.55],[.15,.75],[.06,.86],[.055,.98],[.07,1.0],[0,1.0]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),7);
  g.rotateX(inclina||0).rotateY(ry||0).translate(x,.02,z); B.metti(g,C_TERRA.clone().multiplyScalar(.9+.1*Math.cos(x*9+z*7))); }
function anfore(B){ for(var k=0;k<10;k++) anfora(B,(k%4-1.5)*.36,(Math.floor(k/4)-1)*.36,.12*Math.sin(k*2.1),k); }      // vino e olio dei magazzini (Porfirione in Platner, Horrea Galbae): anfore in piedi a file
function sacchi(B){ [[-.3,0,.2],[.3,0,.25],[0,0,-.3],[-.3,.3,-.35],[.32,.3,-.32],[0,.3,.4],[0,.58,0]].forEach(function(q,k){ B.metti(new THREE.SphereGeometry(1,8,5).scale(.3,.17,.42).rotateY(k).translate(q[0],.17+q[1],q[2]),C_SACCO.clone().multiplyScalar(.88+.04*(k%3))); }); }
function geoMercato(){ var B=new Pz(); B.parte=1; banco(B); B.parte=2; anfore(B); B.parte=3; sacchi(B); B.parte=0; return B.geometria(28); }      // banco (tipo 1), anfore (2), sacchi (3) in una maglia sola: un disegno      // il grano dell'annona in sacchi
function matAnimali(){ var m=new THREE.MeshLambertMaterial({vertexColors:true}), A=String.fromCharCode(10);
  m.onBeforeCompile=function(sh){ sh.uniforms.uPasso=uPasso;
    sh.vertexShader=sh.vertexShader.replace('#include <common>',['#include <common>','attribute float perno; attribute float pernoZ; attribute float zampa; attribute float parte; attribute float tipo; attribute float fase; attribute float moto; uniform float uPasso;'].join(A))
      .replace('#include <begin_vertex>',['#include <begin_vertex>','if(parte>0.5 && abs(parte-tipo)>0.5) transformed=vec3(0.0);','if(perno>0.0){ float an=sin(uPasso*3.6+fase+zampa)*0.3*moto; vec3 q=transformed; q.y-=perno; q.z-=pernoZ; float ca=cos(an), sa=sin(an); transformed=vec3(q.x,q.y*ca-q.z*sa,q.y*sa+q.z*ca); transformed.y+=perno; transformed.z+=pernoZ; }'].join(A));      // la zampa gira attorno alla sua spalla (perno, pernoZ)
  }; return m; }
var matAn=matAnimali();
function istanze(geo,n,ombra){ var m=new THREE.InstancedMesh(geo,matAn,n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);
  m.count=0; m.visible=false; m.frustumCulled=false; m.castShadow=!!ombra; m.receiveShadow=true; m.userData.gruppo='vita'; RM.scene.add(m); return m; }
var mCarri=istanze(geoCarro(),NCAR,true), mMuli=istanze(geoMulo(),NMUL,false), mMerc=istanze(geoMercato(),28,false);      // tre disegni in tutto; muli e banchi senza ombra (piccoli: costerebbero un disegno e migliaia di triangoli in più)
mMerc.instanceMatrix.setUsage(THREE.StaticDrawUsage);
var oT=new THREE.Object3D();
/* ---------- le lettighe (4 dicembre 2026) ----------
   L'utente: «Nè le lettighe?». Fonti lette (src/testi/vita-roma-fonti.md, «La strada: lettighe, carri, fontane, botteghe»): Smith, «Lectica» (LacusCurtius): un letto col tetto
   «of skin or leather expanded over it and supported by four posts», i lati coperti da tende («vela, plagae»), portato da schiavi (lecticarii) «by means of poles (asseres)»
   che stavano «on the shoulders»; di solito due portatori, da due a otto («hexaphoron or octophoron» con sei o otto); davanti uno schiavo, l'«anteambulo», che faceva largo;
   in città la usavano soprattutto le donne, poi «every wealthy Roman kept one or more». Ammiano XIV 6, 16 (anni 350-390): matrone che corrono «through all quarters of the city
   with covered heads and in closed litters». Girolamo, lettera 22 (384): lettighe ed eunuchi davanti; polemico, e gli eunuchi non si disegnano (basta l'anteambulo di Smith).
   Anni: dal 350 al 400, quanto coprono Ammiano e Girolamo (Smith non dà notizie per il III secolo; la fine al 400 è una scelta, detta nel piede). Di giorno, non negli assedi.
   Disegno (Rich, Illustrated Companion, «Lectica», guardato su Commons): un letto con le testate, quattro montanti, tetto di cuoio ad arco, tende chiuse; sei portatori
   (l'«hexaphoron» di Smith: tre davanti e tre dietro, quello di mezzo sotto una traversa: SCHEMA), l'anteambulo quattro metri avanti. Tende di lino non tinto, tetto di cuoio:
   il colore delle tende non è nelle fonti. Quante: poche, sono dei ricchi (quattro al gradino «media», sei a «massima», uno sul telefono: numero SCHEMA). Una maglia a
   istanze, senza ombra, circa 950 triangoli per lettiga. */
var C_TENDA=RM.col(0xd9cdb2), C_TETTO=RM.col(0x6a4a30);
/* 4 dicembre 2026, ritocco (l'utente: «Quando sistemi i portatori delle lettighe…?»): da vicino i sei portatori e l'anteambulo non sono più bastoncini ma persone, le stesse figure
   della gente (corpo, la tunica corta dell'epoca, gambe che camminano nello shader), nella fila delle persone in coda (I_LT); entro la distanza a cui le altre figure sono persone
   e dentro il tetto del gradino (RM.QUALITA.figure), contati per primi. Da lontano restano i bastoncini della maglia della lettiga (parte 1, accesi dall'attributo tipo).
   La stanga poggia sulla spalla di fuori dei portatori ai lati (a 17 cm dal centro della persona, alla quota della spalla, 1,44 m); quelli di mezzo hanno la traversa sulle spalle,
   dietro il collo. Posa: l'avambraccio dal lato della stanga piegato in avanti, quella di mezzo con le due mani avanti (le pose che ci sono: posaVertice); disposizione SCHEMA. */
var X_LT=.5, LZ_LT=2.75, Y_LT=1.44;      // le stanghe: mezzo interasse, mezza lunghezza, quota del centro (m)
var POSTI_LT=[[-.33,2.33],[0,2.74],[.33,2.33],[-.33,-2.25],[0,-2.52],[.33,-2.25],[0,4.15]];      // dove stanno i sette, in metri nella lettiga (+z avanti): tre davanti, tre dietro (quello di mezzo davanti alla traversa), l'anteambulo
var POSA_LT=POSTI_LT.map(function(p,k){ return {yaw:0, braccio:k===6?0:p[0]<0?-3:p[0]>0?3:4, anca:0}; });      // 4 dicembre 2026 (riserva 558): la mano dal lato della stanga alzata alla spalla, sotto la stanga; quelli di mezzo con le due mani alla traversa (posaVertice)
function faseLT(q){ var k=(q/7)|0, s=q%7; return k*2.3+(s===6?1.1:POSTI_LT[s][1]<0?Math.PI:0); }      // al passo: i tre davanti con la stessa fase, i tre dietro mezzo passo dopo (la stanga non dondola di lato), l'anteambulo col suo
function portatore(B,x0,z0,fs,veste,braccio){      // un uomo a piedi, la testa verso +z; braccio: x della stanga sopra la spalla (o null)
  var pel=PELLE[(Math.abs(Math.round(x0*7+z0*3)))%PELLE.length];
  [-1,1].forEach(function(s){ var x=x0+s*.09, fa=(s<0?0:Math.PI)+fs;      // poche facce: circa 90 triangoli per uomo
    B.metti(tratto([x,.9,z0],[x,.42,z0],.075,.06,4),veste,.9,fa,z0).metti(tratto([x,.42,z0],[x,.02,z0+.03],.055,.045,3),pel,.9,fa,z0); });
  B.metti(tratto([x0,.78,z0],[x0,1.42,z0],.2,.16,5),veste).metti(palla(.1,.12,.11,x0,1.6,z0,5),pel);
  [-1,1].forEach(function(s){ var sx=x0+s*.19;
    if(braccio!=null && Math.sign(braccio-x0)===s) B.metti(tratto([sx,1.38,z0],[braccio,Y_LT,z0+.16],.045,.04,3),pel);      // la mano sulla stanga
    else B.metti(tratto([sx,1.38,z0],[sx+s*.03,.92,z0+.05],.045,.04,3),pel); }); }
function geoLettiga(n){ var B=new Pz(), X=X_LT, Lz=LZ_LT;
  B.metti(scat(.86,.34,2.0,0,1.12,0),LEGNO).metti(scat(.9,.06,2.04,0,1.3,0),LEGNO);      // il letto
  [-1,1].forEach(function(s){ B.metti(scat(.9,.55,.06,0,1.55,s*1.01),LEGNO);      // le testate
    [-1,1].forEach(function(t){ B.metti(scat(.06,.78,.06,t*.43,1.7,s*.98),LEGNO); }); });      // i quattro montanti
  B.metti(new THREE.CylinderGeometry(.5,.5,2.1,8,1,true,-Math.PI/2,Math.PI).rotateX(-Math.PI/2).scale(1,.42,1).translate(0,2.06,0),C_TETTO);      // il tetto di cuoio ad arco
  B.metti(scat(.02,.72,1.96,-.44,1.7,0),C_TENDA).metti(scat(.02,.72,1.96,.44,1.7,0),C_TENDA).metti(scat(.86,.6,.02,0,1.62,1.04),C_TENDA).metti(scat(.86,.6,.02,0,1.62,-1.04),C_TENDA);      // le tende chiuse
  [-1,1].forEach(function(s){ B.metti(scat(.07,.07,2*Lz,s*X,Y_LT,0),LEGNO); B.metti(scat(2*X+.07,.06,.07,0,Y_LT,s*(Lz-.12)),LEGNO); });      // le due stanghe e le traverse ai capi, all'altezza delle spalle (prima 1,47 m: con le persone vere la traversa passava nelle teste)
  var V=[LT.bianco,LT.crema,LT.grigio,LT.bianco,LT.crema,LT.grigio,LT.crema];
  B.parte=1;      // i bastoncini: solo da lontano (tipo 1); da vicino ci sono le persone (tipo 2)
  POSTI_LT.forEach(function(p,k){ portatore(B,p[0],p[1],k*.9,V[k],(k===6||p[0]===0)?null:(p[0]<0?-X:X)); });
  B.parte=0;
  return B.geometria(n); }
var mLett=istanze(geoLettiga(NLET),NLET,false);
var lV=new Uint16Array(NLET), lC=new Float32Array(NLET), lR=new Float32Array(NLET), lT=new Float32Array(NLET), lVel=new Float32Array(NLET), lDir=new Float32Array(NLET), lVira=new Float32Array(NLET);
for(i=0;i<NLET;i++){ lR[i]=6+hh(i,41)*14; lT[i]=(hh(i,42)*2-1)*lR[i]; lVel[i]=.055*(.9+.2*hh(i,43)); lDir[i]=hh(i,44)<.5?-1:1; }      // a passo d'uomo (circa 1,1 m al secondo)
var LETT_DA=350, LETT_A=400;
/* i banchi dell'Emporio sui posti liberi della striscia: banchi verso il portico, anfore e sacchi verso la banchina; i venditori dietro i banchi */
function posaBanchi(L){
  if(!L.porto) return; var riva=[], terra=[], k, x, z, df;
  for(k=0;k<L.nOk;k++){ x=L.ok[k*2]; z=L.ok[k*2+1]; df=RM.distFiume(x,z); (df<6?riva:terra).push(k); }
  var presi=[], usati={};
  function distanti(k,dmin){ for(var q=0;q<presi.length;q++){ var p=presi[q]; if(Math.hypot(L.ok[k*2]-L.ok[p*2],L.ok[k*2+1]-L.ok[p*2+1])<dmin) return false; } return true; }
  var tot=0, T=mMerc.geometry.attributes.tipo;
  function scegli(lista,quanti,dmin,tipo){ var n=0; for(var q=0;q<lista.length && n<quanti && tot<28;q++){ var s=lista[q]; if(usati[s]||!distanti(s,dmin)) continue; presi.push(s); usati[s]=1;
      oT.position.set(L.ok[s*2],L.okY[s],L.ok[s*2+1]); oT.rotation.set(0,Math.atan2(L.x-L.ok[s*2],L.z-L.ok[s*2+1])+(tipo===1?0:s),0); oT.scale.setScalar(1); oT.updateMatrix(); mMerc.setMatrixAt(tot,oT.matrix); T.array[tot]=tipo; tot++; n++; }
    return n; }
  L.banchi=[]; var nb=scegli(terra,12,1.1,1); for(k=0;k<nb;k++) L.banchi.push(presi[k]);
  scegli(riva.concat(terra),8,.9,2); scegli(riva.concat(terra),8,.9,3);
  mMerc.count=tot; mMerc.instanceMatrix.needsUpdate=true; T.needsUpdate=true;
  L.riva=riva.filter(function(s){ return !usati[s]; }); L.terra=terra.filter(function(s){ return !usati[s]; });
  if(!L.riva.length) L.riva=L.terra.slice(); if(!L.terra.length) L.terra=L.riva.slice();
}
function banchiVisibili(on){ mMerc.visible=!!on && mMerc.count>0; }

/* I carri. Di giorno pochi (la Tabula Heracleensis li vieta in città «post solem ortum neve ante horam X», salvo i materiali per i templi e le opere pubbliche, le macerie,
   i carri vuoti o del letame; che valesse ancora dopo il II secolo non è attestato, e la pagina lo dice), di notte un poco di più. Accanto ai cantieri aperti in quell'anno
   due carri di blocchi ciascuno (l'eccezione delle opere pubbliche; i cantieri sono quelli dei monumenti, CANTIERI in js/dati.js, e delle mura di Aureliano, 271-280, Zosimo I 49).
   Nessun carro negli assedi, quando mancavano i viveri anche per gli animali (Procopio V 19). Ogni carro e ogni mulo ha chi lo guida, a piedi. */
var CANT=[]; (RM.MONUMENTI||[]).forEach(function(m){ var st=D.MONUMENTI&&D.MONUMENTI[m.id]; if(m.x==null||!st||st[0][1]!=='assente'||!st[1]) return;
  CANT.push({x:m.x, z:m.z, da:(D.CANTIERI&&D.CANTIERI[m.id])||st[1][0]-6, a:st[1][0]}); });
(function(){ if(!RM.MURA) return; var k, q; for(k=0;k<RM.MURA.length;k+=Math.max(1,Math.floor(RM.MURA.length/4))){ q=RM.MURA[k]; CANT.push({x:q[0], z:q[1], da:271, a:280, mura:true}); } })();      // quattro tratti delle mura di Aureliano
var VCX=null, VCZ=null;      // 26 dicembre 2026 (costruzione svelta): le coordinate dei punti delle vie in fila, lette una volta sola (le vie non si spostano)
function puntoVicino(x,z,dmax){ var m=dmax*dmax, r=-1, j, q, d, dx, dz;
  if(!VCX){ VCX=new Float64Array(NCAMP); VCZ=new Float64Array(NCAMP); for(j=0;j<NCAMP;j++){ q=vie[CAMP[j*3]].p[CAMP[j*3+1]]; VCX[j]=q.x; VCZ[j]=q.z; } }
  for(j=0;j<NCAMP;j++){ dx=VCX[j]-x; dz=VCZ[j]-z; d=dx*dx+dz*dz; if(d<m){ m=d; r=j; } } return r; }
CANT.forEach(function(c){ c.j=puntoVicino(c.x,c.z,30); });
var cV=new Uint16Array(NC), cC=new Float32Array(NC), cR=new Float32Array(NC), cT=new Float32Array(NC), cVel=new Float32Array(NC), cDir=new Float32Array(NC), cVira=new Float32Array(NC), cTipo=new Uint8Array(NC), nCar=0, nMul=0;
for(i=0;i<NC;i++){ cR[i]=8+rndV()*22; cT[i]=(rndV()*2-1)*cR[i]; cVel[i]=(i<NCAR?.045:.06)*(.85+.3*rndV()); cDir[i]=rndV()<.5?-1:1; }      // carri a passo di bue (circa 0,9 m/s), muli un poco più svelti
function scegliCarri(anno){
  var tot=cumC[NCAMP-1]||1, k=0, j;
  CANT.forEach(function(c){ if(c.j<0 || anno<c.da || anno>=c.a) return; for(var q=0;q<2 && k<NCAR;q++,k++){ cV[k]=CAMP[c.j*3]; cC[k]=CAMP[c.j*3+1]; cR[k]=6; cTipo[k]=1; } });      // i carri dei cantieri
  RM.vitaCantieri=k/2;
  for(j=k;j<NC;j++){ var u=hh(j,11)*tot, lo=0, hi=NCAMP-1; while(lo<hi){ var m=(lo+hi)>>1; if(cumC[m]<u) lo=m+1; else hi=m; }
    cV[j]=CAMP[lo*3]; cC[j]=CAMP[lo*3+1]; if(j<NCAR){ cTipo[j]=hh(j,12)<.45?0:2; cR[j]=8+hh(j,13)*22; } }      // vuoti o con sacchi
  for(j=0;j<NLET;j++){ var u2=hh(j,45)*tot, lo2=0, hi2=NCAMP-1; while(lo2<hi2){ var m2=(lo2+hi2)>>1; if(cumC[m2]<u2) lo2=m2+1; else hi2=m2; } lV[j]=CAMP[lo2*3]; lC[j]=CAMP[lo2*3+1]; }      // le lettighe: sulle vie, come i carri
  nCarCant=k; }
var nCarCant=0;
/* Sotto un arco o in una porta (RM.strozzature di js/monumenti.js, con i loro anni) carri, muli e lettighe stanno dentro il fornice (4 dicembre 2026): prima tenevano la destra
   a 2-3 m dalla mezzeria anche dove la via si stringe a una luce di 4 m, e passavano dentro i piloni. lm: per ogni punto di ogni via, quanto ci si può scostare dalla mezzeria
   (unità); si rifà solo quando cambia l'insieme delle strettoie accese nell'anno. */
var firmaStr='';
function strettoie(anno){ var S=RM.strozzature||[], on=[], k;
  for(k=0;k<S.length;k++){ var q=S[k]; if(anno>=(q[4]==null?-1e5:q[4]) && anno<(q[5]==null?1e5:q[5])) on.push(k); }
  var f=on.join(','); if(f===firmaStr && vie[0].lm) return; firmaStr=f;
  vie.forEach(function(v){ if(!v.lm) v.lm=new Float32Array(v.p.length); v.lm.fill(9);
    if(!v.ok){ v.ok=new Uint8Array(v.p.length); for(var i=0;i<v.p.length;i++){ var c=RM.campoStrade?RM.campoStrade(v.p[i].x,v.p[i].z):null; v.ok[i]=(!c || c.c<.05)?1:0; } } });      // 4 dicembre 2026: i punti della via dove il nastro lastricato non c'è (capi tagliati agli incroci e nei fori, tratti dentro i monumenti): lì carri, muli e lettighe non passano (prima uno su dieci camminava sulla terra, fino a 16 m fuori dalla via)
  on.forEach(function(k){ var q=S[k], R=q[2]+.3, R2=R*R, lim=Math.max(0,q[3]-.1);
    vie.forEach(function(v){ for(var i=0;i<v.p.length;i++){ var dx=v.p[i].x-q[0], dz=v.p[i].z-q[1]; if(dx*dx+dz*dz<R2 && v.lm[i]>lim) v.lm[i]=lim; } }); }); }
/* Le porte a due fornici (4 dicembre 2026, ritocco; RM.porteFornici di js/mura.js, letta da FORME): un carro, un mulo o una lettiga che tiene la destra passava nel pilone di mezzo.
   Ora vicino alla porta si sposta nel centro del fornice di destra nel suo verso di marcia e dopo torna al suo posto sulla via. cx, cz: il punto sulla mezzeria; tx, tz: il verso
   di marcia; val: lo scostamento verso destra che avrebbe; torna quello da tenere. Nessun lavoro se non c'è una porta a meno di 30 m. */
var FORN=null;
function preparaFornici(){ FORN=[]; var T=RM.porteFornici||{}; (RM.portePosti||[]).forEach(function(o){ var f=T[o.id]; if(!f||o.senzaStrada) return; var c=Math.cos(o.ang), s=Math.sin(o.ang); FORN.push({x:o.x, z:o.z, wx:c, wz:-s, nx:s, nz:c, f:f}); }); }      // w: lungo la cinta (la x della porta), n: verso dentro (la z della porta)
function fornice(cx,cz,tx,tz,val){ if(!FORN) preparaFornici(); var best=0, L=0, k, q, g, a, dx, dz;
  for(k=0;k<FORN.length;k++){ g=FORN[k]; dx=cx-g.x; dz=cz-g.z; if(dx*dx+dz*dz>9) continue;
    for(q=0;q<g.f.length;q++){ a=g.f[q]; if(annoOra<a[0]||annoOra>=a[1]) continue;
      var sg=(g.wx*-tz+g.wz*tx)>0?1:-1, ux=g.x+sg*a[2]*g.wx+a[3]*g.nx-cx, uz=g.z+sg*a[2]*g.wz+a[3]*g.nz-cz, e=Math.abs(ux*tx+uz*tz);      // il centro del fornice di destra, visto dal punto della via
      if(e>=a[5]) continue; var w=1-sm(a[4],a[5],e); if(w>best){ best=w; L=ux*-tz+uz*tx; } } }
  return best>0?val+(L-val)*best:val; }
/* Le ronde dei vigili (Digesto I 15, 3: sette coorti, una ogni due regioni; il prefetto «per totam noctem vigilare»; graffiti di un posto di guardia in Trastevere dal 215 al 245,
   Platner, Cohortium Vigilum Stationes). Solo di notte e solo nel III secolo: dopo, le fonti lette non descrivono ronde per le vie di Roma. Vesti e attrezzi non sono descritti:
   la stessa veste di lana non tinta della gente comune.
   27 novembre 2026 (l'utente: vederli meglio, con un lume, in un punto preciso del centro; fonti rilette in coda a src/testi/vita-roma-fonti.md, «Le ronde dei vigili»):
   - da dove partono: Platner e Ashby, «Cohortium Vigilum Stationes», danno per certe quattro caserme (I «on the east side of the via Lata, directly opposite the Saepta»;
     II sull'Esquilino; IV sull'Aventino presso San Saba; V sul Celio accanto al Macellum Magnum) e il posto di guardia della VII coorte in Trastevere, presso San Crisogono,
     coi graffiti dal 215 al 245. La prima ronda esce dalla caserma della via Lata, scende la via fino al Campidoglio e per il clivo arriva al Foro, poi torna; la seconda
     esce dal posto di Trastevere e va lungo la via fino al fiume, verso l'isola, e torna. I punti vengono dalle coordinate di oggi (piazza dei Santi Apostoli, monte de' Fiori):
     le caserme non sono disegnate e la ronda parte dalla via davanti; il percorso è uno schema (il Digesto dice solo che il prefetto gira tutta la notte);
   - che cosa portano: il Digesto I 15, 3, 3 (Paolo) vuole il prefetto «per totam noctem vigilare … et coerrare calciatum cum hamis et dolabris»: in giro, calzato, con
     uncini e asce. Qui due uomini per ronda portano l'uncino in cima a un'asta e due l'ascia (forme e misure: schema);
   - il lume: nessuna fonte letta dà torce o lanterne ai vigili (Cassiodoro, Variae VII 7, descrive anzi un lavoro «sub profunda caligine»). Il lume che porta il primo,
     un punto caldo con l'alone a terra, c'è solo perché la ronda si veda di notte anche dalla vista d'insieme: è detto nel piede della pagina. */
var RONDE=[], PUNTI_RONDE=[{da:RM.ll(41.8987,12.4822), meta:[[-22,-37],[0,-8]], min:.75}, {da:RM.ll(41.88866,12.47432), meta:[RM.ll(41.8907,12.4776)], min:.55, max:24}];      // caserma della I coorte (via Lata) e posto di guardia della VII (Trastevere); mete: il piede della via Lata, il Foro; l'isola Tiberina. 5 dicembre 2026: la ronda della VII parte dall'excubitorium disegnato (excubitorium7 in js/monumenti.js), prima 90 m più a ovest
(function(){
  function vicinoSu(k,x,z){ var v=vie[k], m=1e9, r=0; v.p.forEach(function(q,i){ var d=(q.x-x)*(q.x-x)+(q.z-z)*(q.z-z); if(d<m){ m=d; r=i; } }); return [r,Math.sqrt(m)]; }
  function piuVicina(x,z,min,salta){ var best=-1, bd=1e9; vie.forEach(function(v,k){ if(v.larga<min || k===salta) return; var r=vicinoSu(k,x,z); if(r[1]<bd){ bd=r[1]; best=k; } }); return [best,bd]; }
  PUNTI_RONDE.forEach(function(R){
    var P=[], Y=[], k=piuVicina(R.da[0],R.da[1],R.min,-1)[0]; if(k<0) return;
    var i0=vicinoSu(k,R.da[0],R.da[1])[0], cur=k, ultima=null;
    R.meta.forEach(function(m,n){
      if(n>0){ var q=P[P.length-1], s=piuVicina(q.x,q.z,.4,cur); if(s[0]<0 || s[1]>3) return; cur=s[0]; i0=vicinoSu(cur,q.x,q.z)[0]; }      // il tratto dopo: la via che comincia dove finisce questa (al più 30 m)
      var i1=vicinoSu(cur,m[0],m[1])[0], st=i1>=i0?1:-1, i, v=vie[cur];
      if(R.max) i1=i0+st*Math.min(R.max,Math.abs(i1-i0));
      for(i=i0;;i+=st){ if(!(ultima && ultima===v.p[i])){ P.push(v.p[i]); Y.push(v.y[i]); } ultima=v.p[i]; if(i===i1) break; } });
    if(P.length>4) RONDE.push({v:{p:P, y:new Float32Array(Y), larga:.6}, t:0, fine:P.length-1.001, vel:.05, ferma:0}); });
})();
/* il lume e l'alone a terra (vedi sopra: schema per vedere la ronda) */
var texLume=RM.tela(32,32,function(g){ var q=g.createRadialGradient(16,16,0,16,16,16); q.addColorStop(0,'rgba(255,236,190,1)'); q.addColorStop(.22,'rgba(255,214,150,.95)'); q.addColorStop(.5,'rgba(255,170,80,.4)'); q.addColorStop(1,'rgba(255,140,50,0)'); g.fillStyle=q; g.fillRect(0,0,32,32); },false);
var pLume=new Float32Array(6), gLume=new THREE.BufferGeometry(); gLume.setAttribute('position',new THREE.BufferAttribute(pLume,3));
var lumiR=[new THREE.Points(gLume,new THREE.PointsMaterial({size:24,sizeAttenuation:false,map:texLume,color:0xffe8c0,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false})),      // da lontano: sempre ventiquattro pixel (il nucleo chiaro ne occupa circa la metà), più chiaro e più grande dei lumi delle finestre (11 pixel, arancio), che sono centinaia
  new THREE.Points(gLume,new THREE.PointsMaterial({size:.6,sizeAttenuation:true,map:texLume,color:0xffb060,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}))];      // da vicino: un fuoco di circa sei metri di luce
var aloneR=new THREE.InstancedMesh(new THREE.PlaneGeometry(2.4,2.4).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:texLume,color:0xffa858,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),2);      // la luce a terra, 15 m
lumiR.concat([aloneR]).forEach(function(m){ m.visible=false; m.frustumCulled=false; m.renderOrder=3; m.userData.gruppo='vita'; RM.scene.add(m); });
/* uncini e asce (Digesto I 15, 3, 3): due per ronda di ciascuno, in mano a chi segue il primo */
var geoUncino=new RM.Costruttore().scatola(.007,.25,.007,0,.03,0,RM.col(0x6b5236)).scatola(.006,.006,.03,0,.272,.012,RM.col(0x4a4a4c)).scatola(.006,.02,.006,0,.255,.025,RM.col(0x4a4a4c)).geometria();      // asta di circa 2,5 m e l'uncino di ferro
var geoAscia=new RM.Costruttore().scatola(.006,.08,.006,0,.06,0,RM.col(0x6b5236)).scatola(.005,.014,.032,0,.13,.004,RM.col(0x4a4a4c)).geometria();      // manico e testa
var attrR=[new THREE.InstancedMesh(geoUncino,RM.matPietra(),4), new THREE.InstancedMesh(geoAscia,RM.matPietra(),4)];
attrR.forEach(function(m){ m.count=0; m.visible=false; m.frustumCulled=false; m.castShadow=true; m.userData.gruppo='vita'; RM.scene.add(m); });
var oR=new THREE.Object3D();
function rondeSpente(){ lumiR.forEach(function(m){ m.visible=false; }); aloneR.visible=false; attrR.forEach(function(m){ m.visible=false; }); }

/* ---------- le scene hanno la precedenza ----------
   Le messe in scena delle tappe (js/scene-tappe.js) e gli eventi stanno dopo la vita fra i figli della scena: quelle accese segnano una griglia di celle di 20 m (i loro vertici e
   le loro figure, con un margine di 15 m), e lì la gente di tutti i giorni non c'è. Si rifà quando cambia ciò che è acceso, e ogni tre secondi se una scena si muove.
   Altri moduli possono aggiungere un luogo da tenere libero in RM.vitaEvita ({x, z, r}). */
var OX=-450, OZ=-700, OC=2, ONX=450, ONZ=700, occ=new Uint8Array(ONX*ONZ), occN=0, occFirma='', occT=0, mT=new THREE.Matrix4(), vT=new THREE.Vector3(), bT=new THREE.Box3();
function segna(x,z,r){ var i0=Math.max(0,Math.floor((x-r-OX)/OC)), i1=Math.min(ONX-1,Math.floor((x+r-OX)/OC)), k0=Math.max(0,Math.floor((z-r-OZ)/OC)), k1=Math.min(ONZ-1,Math.floor((z+r-OZ)/OC)), i, k;
  for(k=k0;k<=k1;k++) for(i=i0;i<=i1;i++) occ[k*ONX+i]=1; occN++; }
/* Le basi delle sette colonne onorarie (js/monumenti.js, 30 dicembre 2026): nessuno ci passa attraverso, né nelle botteghe addossate dal 510. */
function inBase(x,z){ var B=RM.basiPiene; if(!B || annoOra<308 || Math.abs(x+1.94)>4 || Math.abs(z-2.84)>2.2) return false;
  for(var i=0;i<B.length;i++){ var dx=x-B[i][0], dz=z-B[i][1], lx=dx*.9098+dz*.4151, lz=-dx*.4151+dz*.9098; if(Math.abs(lx)<.29 && lz<.29 && lz>(annoOra<510?-.29:-.47)) return true; } return false; }
function occupato(x,z){ if(inBase(x,z)) return true; if(!occN) return false; var i=Math.floor((x-OX)/OC), k=Math.floor((z-OZ)/OC); return i>=0&&k>=0&&i<ONX&&k<ONZ&&occ[k*ONX+i]===1; }
function segnaOggetto(o){ if(!o.visible) return;
  var g=o.geometry, P=g&&g.attributes&&g.attributes.position, j, st;
  if(P && (o.isMesh||o.isLine)){
    if(o.isInstancedMesh){ st=Math.max(1,Math.floor(o.count/1500)); for(j=0;j<o.count;j+=st){ o.getMatrixAt(j,mT); vT.setFromMatrixPosition(mT).applyMatrix4(o.matrixWorld); segna(vT.x,vT.z,1.5); } }
    else { st=Math.max(1,Math.floor(P.count/1500)); for(j=0;j<P.count;j+=st){ vT.fromBufferAttribute(P,j).applyMatrix4(o.matrixWorld); segna(vT.x,vT.z,1.5); } } }
  for(j=0;j<o.children.length;j++) segnaOggetto(o.children[j]); }
function zoneScene(forza){
  var ch=RM.scene.children, firma='', k, c;
  for(k=IDX_VITA;k<ch.length;k++){ c=ch[k]; if(c.visible && c.userData.gruppo!=='vita' && !c.isPoints && !c.userData.noZona) firma+=k+','; }      // noZona: ciò che sta dentro un edificio (l'interno di San Pietro nell'800) non toglie posto a nessuno, e si muove a ogni fotogramma
  firma+='|'+RM.vitaEvita.length;
  if(firma===occFirma && !forza) return; occFirma=firma; occ.fill(0); occN=0;
  for(k=IDX_VITA;k<ch.length;k++){ c=ch[k]; if(!c.visible || c.userData.gruppo==='vita' || c.isPoints || c.isSprite || c.isLight || c.userData.noZona) continue;
    c.updateMatrixWorld(true); bT.setFromObject(c); if(bT.isEmpty() || (bT.max.x-bT.min.x>200 && bT.max.z-bT.min.z>200)) continue;      // la piena e il velo coprono tutto: non sono scene
    segnaOggetto(c); }
  RM.vitaEvita.forEach(function(e){ if(e && e.x!=null) segna(e.x,e.z,e.r||2); });
}
/* Il rifacimento di ogni tre secondi a pezzi (28 novembre 2026, quarto giro della fluidità sul telefono; l'utente: «scatta soprattutto nelle scene avanzate alto medievali»).
   Con una scena accesa che si muove (il corteo dell'800) la griglia si rifaceva tutta in un fotogramma: centinaia di maglie, fino a 1.500 vertici l'una (sul banco da telefono
   a 4x da 20 a 43 millesimi, uno scatto ogni tre secondi, anche a camera ferma). Ora la griglia nuova si scrive a parte, al più un millesimo per fotogramma, una maglia per volta,
   con gli stessi vertici di prima; finché non è finita vale quella di prima, poi si scambiano. Al cambio di ciò che è acceso (zoneDaRifare) resta tutto in un fotogramma, come prima. */
var zP=null, occB=new Uint8Array(ONX*ONZ);
/* 22 dicembre 2026: ogni tre secondi solo mentre una scena si muove davvero (e una volta appena finita); prima si rifaceva per sempre, anche coi soli ponteggi fermi e dalla
   vista completa, dove le persone sono di un punto (lì si aspetta di tornare vicino) */
var mossaPrima=false;
function scenaMossa(){ var m=!!(RM.scenaInCorso&&RM.scenaInCorso()), era=mossaPrima; if(RM.camera && RM.controlli && RM.camera.position.distanceTo(RM.controlli.target)>220) return false; mossaPrima=m; return m||era||firmaZone()!==occFirma; }
function firmaZone(){ var ch=RM.scene.children, f='', k, c; for(k=IDX_VITA;k<ch.length;k++){ c=ch[k]; if(c.visible && c.userData.gruppo!=='vita' && !c.isPoints && !c.userData.noZona) f+=k+','; } return f+'|'+RM.vitaEvita.length; }      // che cosa è acceso adesso
function segnaUno(o){ var g=o.geometry, P=g&&g.attributes&&g.attributes.position, j, st;      // segnaOggetto senza i figli
  if(!P || !(o.isMesh||o.isLine)) return;
  if(o.isInstancedMesh){ st=Math.max(1,Math.floor(o.count/1500)); for(j=0;j<o.count;j+=st){ o.getMatrixAt(j,mT); vT.setFromMatrixPosition(mT).applyMatrix4(o.matrixWorld); segna(vT.x,vT.z,1.5); } }
  else { st=Math.max(1,Math.floor(P.count/1500)); for(j=0;j<P.count;j+=st){ vT.fromBufferAttribute(P,j).applyMatrix4(o.matrixWorld); segna(vT.x,vT.z,1.5); } } }
function raccogli(o,q){ if(!o.visible) return; q.push(o); for(var j=0;j<o.children.length;j++) raccogli(o.children[j],q); }
function zoneAvvia(){ var ch=RM.scene.children, firma='', k, c, lista=[];
  for(k=IDX_VITA;k<ch.length;k++){ c=ch[k]; if(c.visible && c.userData.gruppo!=='vita' && !c.isPoints && !c.userData.noZona) firma+=k+','; }
  occFirma=firma+'|'+RM.vitaEvita.length;
  for(k=IDX_VITA;k<ch.length;k++){ c=ch[k]; if(!c.visible || c.userData.gruppo==='vita' || c.isPoints || c.isSprite || c.isLight || c.userData.noZona) continue; lista.push(c); }
  occB.fill(0); zP={lista:lista, i:0, coda:[], n:0}; }
function zonePasso(ms){ var t0=performance.now(), vecchia=occ, vecchioN=occN, fatto=false, c; occ=occB; occN=zP.n;      // segna scrive nella griglia nuova
  while(performance.now()-t0<ms){
    if(zP.coda.length){ segnaUno(zP.coda.pop()); continue; }
    if(zP.i>=zP.lista.length){ RM.vitaEvita.forEach(function(e){ if(e && e.x!=null) segna(e.x,e.z,e.r||2); }); fatto=true; break; }
    c=zP.lista[zP.i++]; c.updateMatrixWorld(true); bT.setFromObject(c); if(bT.isEmpty() || (bT.max.x-bT.min.x>200 && bT.max.z-bT.min.z>200)) continue;
    raccogli(c,zP.coda); }
  if(fatto){ occB=vecchia; zP=null; } else { zP.n=occN; occ=vecchia; occN=vecchioN; } }
RM.zoneProva=function(confronta){ if(!confronta) return {aPezzi:!!zP, segni:occN};      // per le prove; con confronta: la griglia rifatta in un colpo e a pezzi nello stesso istante, cella per cella
  var salva=occ.slice(), sN=occN, i, n1=0, n2=0, div=0; zP=null; zoneScene(true); var A=occ.slice(), nA=occN; occ.set(salva); occN=sN;
  zoneAvvia(); while(zP) zonePasso(1e9);
  for(i=0;i<A.length;i++){ if(A[i]) n1++; if(occ[i]) n2++; if(A[i]!==occ[i]) div++; } return {celleInUnColpo:n1, celleAPezzi:n2, diverse:div, segniInUnColpo:nA, segniAPezzi:occN}; };

/* ---------- a ogni fotogramma ---------- */
var VA={quota:1,carri:1,assedio:false,nota:''}, vieDaRifare=true, zoneDaRifare=true;
function sulla(v,t,lat,o,j){      // mette la persona j sulla via v al punto t (in punti), spostata di lat unità verso destra
  var np=v.p.length; if(t<0) t=0; if(t>np-1.001) t=np-1.001; var i0=t|0, pa=v.p[i0], pb=v.p[i0+1], f=t-i0, ex=pb.x-pa.x, ez=pb.z-pa.z, el=Math.hypot(ex,ez)||1;
  tX=ex/el; tZ=ez/el; pos[o]=pa.x+ex*f-tZ*lat; pos[o+2]=pa.z+ez*f+tX*lat; piedi[j]=qVia(v,i0,f,lat); pos[o+1]=piedi[j]+.2; }
var tX=0, tZ=1;      // la direzione della via nell'ultimo punto (sulla)
/* Chi è lontano dalla camera (più di 450 m) si muove un fotogramma su tre, con un passo tre volte più lungo: a quella distanza non si vede, e il lavoro per fotogramma
   cala di quasi due terzi. lontano(o,j): 1 vicino, 3 lontano e tocca a lui, 0 lontano e non tocca a lui (la posizione resta quella di prima). */
var FC=0, CX=0, CZ=0, CY2=0;
/* La quota di chi cammina nei vicoli: dal 3 dicembre 2026 il suolo disegnato (prima la base della casa, b.y: i piedi stavano sotto il nastro del vicolo, in media 2,4 m);
   dal 4 dicembre 2026, con i percorsi sui vicoli (rotta, più sopra), la quota stessa del nastro disegnato, presa dai campioni del vicolo: il giro attorno alla casa (quotaGiro) non c'è più. */
var LAT_TARDI=1;      // negli anni tardi la via lasciata è un sentiero in mezzo (js/base.js): chi ci cammina sta più vicino alla mezzeria (modVita)
function lontano(o,j){ var dx=pos[o]-CX, dz=pos[o+2]-CZ, d2=dx*dx+dz*dz+CY2; if(d2<2025) return 1; if(d2<8100) return (j+FC)%3?0:3; return (j+FC)%6?0:6; }      // oltre 900 m un fotogramma su sei (25 novembre 2026: nel 300, con la città piena, la gente costava 6 millesimi per fotogramma; i più sono lontani)
function muoviGente(dt){
  var j=0, n, b, s, o, vp, tt, f, k, L, R;
  var fr=RM.QUALITA.gente[RM.q]||1, nt=RM.notte||0, F=(RM.vitaFattore==null?1:RM.vitaFattore)*VA.quota, dtm=MENO_MOTO?0:dt;
  var fracRes=(.1+.9*Math.pow(quotaGente,.7))*(1-.88*nt)*F, d3;      // nelle case di una città piena escono in tanti, in quella vuota dell'VIII secolo pochi
  FC++; CX=RM.camera.position.x; CZ=RM.camera.position.z; CY2=RM.camera.position.y*RM.camera.position.y;
  /* chi abita un isolato: avanti e indietro sulla via di casa, o attorno all'isolato nei vicoli; di notte quasi tutti in casa */
  for(n=0;n<N;n++){
    b=isolati[n];
    for(var q=0;q<PER_ISOLATO;q++,j++){
      o=j*3;
      if(b.a0<.5 || (q>0 && fr<.8) || hh(j,1)>=fracRes){ pos[o+1]=-60; continue; }      // casa lasciata o persona in casa: nessun conto in più (prima della rotta, che si fa solo per chi esce)
      var nelVicolo=b.vl.length>0 && (b.vv<0 || ((n+q)&1)===1) && (annoOra<560 || b.vicoli);      // metà nei vicoli, metà sulla via di casa; negli anni tardi nei vicoli solo dove attorno si abita ancora
      if(nelVicolo){ R=rotte[j]||(rotte[j]=rotta(j,b)); if(R.fino && annoOra>=R.fino) nelVicolo=false; }      // un monumento ha coperto il vicolo
      if(b.vv<0 && !nelVicolo){ pos[o+1]=-60; continue; }
      if(pos[o+1]>-50 && (d3=lontano(o,j))===0) continue;      // lontano: si muove un fotogramma su tre
      if(nelVicolo){                                                                        // dalla porta, lungo il vicolo, e per un tratto sulla via (rotta, più sopra)
        tt=rT[j]+rV[j]*dtm*(d3||1); if(tt>R.L){ tt=R.L; rV[j]=-Math.abs(rV[j]); } else if(tt<-PAUSA){ tt=-PAUSA; rV[j]=Math.abs(rV[j]); } rT[j]=tt;
        if(tt<0 || R.n<2){ pos[o+1]=-60; continue; }                                        // sulla soglia: è entrato in casa
        var Rp=R.p, si=rS[j]; while(si<R.n-2 && Rp[si*4+7]<tt) si++; while(si>0 && Rp[si*4+3]>tt) si--; rS[j]=si;
        f=(tt-Rp[si*4+3])/Math.max(1e-6,Rp[si*4+7]-Rp[si*4+3]); var yR=Rp[si*4+2]+(Rp[si*4+6]-Rp[si*4+2])*f;
        pos[o]=Rp[si*4]+(Rp[si*4+4]-Rp[si*4])*f; pos[o+2]=Rp[si*4+1]+(Rp[si*4+5]-Rp[si*4+1])*f; piedi[j]=yR; pos[o+1]=yR+.16;
      } else {
        s=giro[j]=(giro[j]+passo[j]*dtm*(d3||1)+4)%4;
        vp=vie[b.vv]; tt=b.vi+(3+2*q+(q>1?3:0))*(Math.abs(s-2)-1);                                 // avanti e indietro lungo la via di casa, per una sessantina di metri
        sulla(vp,tt,((j*.618034)%1-.5)*1.5*vp.larga*LAT_TARDI,o,j);
      }
      if(occupato(pos[o],pos[o+2])) pos[o+1]=-60;
    }
  }
  /* i viandanti */
  var nV=Math.min(NV,Math.round(NV0*fr*quotaGente*(1-.88*nt)*F));
  for(n=0;n<NV;n++,j++){
    o=j*3;
    if(n>=nV){ pos[o+1]=-60; continue; }
    if(pos[o+1]>-50 && (d3=lontano(o,j))===0) continue;
    if(!PERS_PRIMA && wFermo[n]){      // 22 dicembre 2026: i fermi sono gruppi di tre per blocco da sei (schema): il primo sta al centro, gli altri due a 1,2-1,5 m, a più e meno 120 gradi, tutti rivolti al centro, con la testa girata di lato; la via è quella del centro (prima i due di una coppia avevano ciascuno la sua)
      var c0=n-(n%6), km=n-c0, vg=vie[wV[c0]]; grY[j]=0;
      sulla(vg,wC[c0]+wT[c0],wLato[c0]*vg.larga*LAT_TARDI*.5,o,j);
      if(km===0) dirF[j]=Math.atan2(-tX,-tZ);
      else { var al=km===1?2.0944:-2.0944, rg=.12+.03*hh(c0,23), ca=Math.cos(al), sa=Math.sin(al), cx0=pos[o], cz0=pos[o+2], ox=rg*(ca*tX-sa*tZ), oz=rg*(ca*tZ+sa*tX);
        pos[o]=cx0+ox; pos[o+2]=cz0+oz; dirF[j]=Math.atan2(-ox,-oz); grY[j]=km===1?.3:-.3; }
      if(occupato(pos[o],pos[o+2])) pos[o+1]=-60;
      continue; }
    vp=vie[wV[n]]; grY[j]=0;
    if(!wFermo[n]){ wT[n]+=wVel[n]*dtm*(d3||1); if(wT[n]>wR[n]||wT[n]<-wR[n]){ wVel[n]=-wVel[n]; wT[n]=Math.max(-wR[n],Math.min(wR[n],wT[n])); } }
    var pr=wFermo[n]&&(n%6===1), lat=(pr?wLato[n-1]:wLato[n])*vp.larga*LAT_TARDI, t0=pr?wC[n-1]+wT[n-1]:wC[n]+wT[n], sg=(lat+.14>vp.larga*.75)?-1:1;
    if(pr) lat+=sg*.14;                                                                      // il compagno, a un metro e mezzo
    sulla(vp,t0,lat,o,j);
    if(wFermo[n]){ var d=pr?-sg:sg; dirF[j]=Math.atan2(-tZ*d,tX*d); }                         // fermi a coppie, l'uno davanti all'altro
    if(occupato(pos[o],pos[o+2])) pos[o+1]=-60;
  }
  /* i luoghi affollati */
  for(k=0;k<LUOGHI.length;k++){ L=LUOGHI[k];
    var nL=0; if(L.vis && L.ok && L.nOk) nL=Math.min(L.max,Math.round(L.n*SCALA_L*fr*(L.fisso?1:quotaGente)*(1-.92*nt)*F));
    if(!L.fidato && nL) nL=Math.min(nL,L.nOk+(L.porto&&L.riva&&L.riva.length?20:0));      // non più gente che posti liberi
    for(n=0;n<L.max;n++){ j=I_L+L.i0+n; o=j*3;
      if(n>=nL){ pos[o+1]=-60; continue; }
      var A, B2, x, z, y, u=0;
      if(L.porto && L.riva){
        if(forza[j]){ A=L.riva[(n*7)%L.riva.length]; B2=L.terra[(n*11+3)%L.terra.length]; }      // i portatori: dalla banchina ai magazzini e ritorno
        else if(L.banchi.length && n%4<2){ var bi=L.banchi[(n>>1)%L.banchi.length]; A=B2=bi; }  // venditori e compratori ai banchi
        else { A=B2=L.terra[(n*5+1)%L.terra.length]; }
      } else if(!PERS_PRIMA && !L.porto){ if((n&3)===0){ A=(n*7+3)%L.nOk; B2=(n*13+5)%L.nOk; } else A=B2=((n>>2)*7+3)%L.nOk; }      // 22 dicembre 2026: uno su quattro va da un posto all'altro; gli altri stanno a gruppi di tre (schema), a 120 gradi attorno a un posto
      else { A=(n*7+3)%L.nOk; B2=(n%3===0)?(n*13+5)%L.nOk:A; }                          // uno su tre va da un posto all'altro
      var xa=L.ok[A*2], za=L.ok[A*2+1], xb=L.ok[B2*2], zb=L.ok[B2*2+1];
      if(A!==B2){ var dd=Math.hypot(xb-xa,zb-za)||1; giro[j]=(giro[j]+Math.abs(passo[j])*2.4*dtm/dd)%2; u=giro[j]<1?giro[j]:2-giro[j]; x=xa+(xb-xa)*u; z=za+(zb-za)*u; }
      else if(!PERS_PRIMA && !L.porto){ var gq=n&3, ga=hh(n>>2,23)*6.2832+(gq-1)*2.0944; x=xa+Math.cos(ga)*.12; z=za+Math.sin(ga)*.12; dirF[j]=Math.atan2(xa-x,za-z); grY[j]=gq===2?.3:gq===3?-.3:0; }      // verso il centro del gruppo, senza l'angolo a caso di prima; la testa girata di lato
      else { var ang=hh(j,5)*6.2832, rr=(L.porto&&L.banchi&&L.banchi.indexOf(A)>=0)?.15+.05*(n%3):.06*hh(j,6); x=xa+Math.cos(ang)*rr; z=za+Math.sin(ang)*rr; dirF[j]=Math.atan2(xa-x,za-z)+(rr<.08?ang:0); }
      y=L.okY?(A!==B2?L.okY[A]+(L.okY[B2]-L.okY[A])*u:L.okY[A]):(RM.hSuolo?RM.hSuolo(x,z):RM.hRapida(x,z))+.05;
      pos[o]=x; pos[o+2]=z; piedi[j]=y; pos[o+1]=y+.2;
      if(occupato(x,z)) pos[o+1]=-60;
    }
  }
  j=I_G;
  var arrivati=Math.round(NG0*Math.min(GMAX,fr)*quotaPellegrini*(1-.75*nt)*F);
  for(n=0;n<NG;n++,j++){
    o=j*3; var pg=pellegrini[n];
    if(n>=arrivati){ pos[o+1]=-60; continue; }
    if(n%2){ pg.a+=pg.vel*dtm*3; pos[o]=-246.6+Math.cos(pg.a)*pg.r*3.5; pos[o+2]=-108+Math.sin(pg.a)*pg.r*2.9; }                     // nel cortile dell'atrio e sul sagrato lastricato davanti
    else{
      pg.s+=pg.vel*dtm; if(pg.s>1||pg.s<0){ pg.vel=-pg.vel; pg.s=Math.max(0,Math.min(1,pg.s)); }
      if(n%4===0 || !viaPietro){ pos[o]=-180.1-66.8*pg.s; pos[o+2]=-109+4*pg.s+pg.lato*.55; }                                        // sotto il portico, lungo il suo asse
      else{ var vq=vie[viaPietro.v]; sulla(vq,viaPietro.ia+(viaPietro.ib-viaPietro.ia)*pg.s,pg.lato*vq.larga,o,j); if(occupato(pos[o],pos[o+2])) pos[o+1]=-60; continue; }                      // sulla via, dal ponte alla basilica
    }
    piedi[j]=quotaPell(n%2?0:1,pos[o],pos[o+2])+.003; pos[o+1]=piedi[j]+.2;
    if(occupato(pos[o],pos[o+2])) pos[o+1]=-60;
  }
  muoviCarri(dtm,fr,nt);
  muoviRonde(dtm,nt);
  DTM=dtm; figureVicine(NP);
  gGente.attributes.position.needsUpdate=true;
}
/* carri e muli: avanti e indietro sul loro tratto, tenendo la destra; in fondo al tratto girano sul posto in tre secondi */
function muoviCarri(dt,fr,nt){
  var giorno=1-nt, k, o, j, v, np, t, i0, f, pa, pb, ex, ez, el, x, z, y, ang, lat;
  if(!vie[0].lm) strettoie(annoOra);
  var nCg=Math.round(CARRI0*fr*quotaGente*(giorno+1.6*nt)*VA.carri*F_());      // pochi di giorno, un poco di più di notte
  var nMu=Math.round(MULI0*fr*quotaGente*(1-.6*nt)*VA.carri*F_());
  var cm=0, cc=0;
  for(k=0;k<NC;k++){ j=I_C+k; o=j*3;
    var mulo=k>=NCAR, on=mulo?(k-NCAR<nMu):(k<nCarCant?VA.carri>.5:(k-nCarCant<nCg));
    if(!on){ pos[o+1]=-60; continue; }
    v=vie[cV[k]]; np=v.p.length;
    if(cVira[k]>0){ cVira[k]=Math.max(0,cVira[k]-dt/3); }
    else { cT[k]+=cDir[k]*cVel[k]*dt; if(cT[k]>cR[k]||cT[k]<-cR[k]){ cT[k]=Math.max(-cR[k],Math.min(cR[k],cT[k])); cDir[k]=-cDir[k]; cVira[k]=1; } }
    t=Math.max(0,Math.min(np-1.001,cC[k]+cT[k])); i0=t|0; f=t-i0; pa=v.p[i0]; pb=v.p[i0+1]; ex=pb.x-pa.x; ez=pb.z-pa.z; el=Math.hypot(ex,ez)||1;
    if(!v.ok[i0] || !v.ok[i0+1]){ pos[o+1]=-60; continue; }      // fuori dal lastricato
    lat=cDir[k]*fornice(pa.x+ex*f,pa.z+ez*f,cDir[k]*ex/el,cDir[k]*ez/el,Math.min(.12+.25*v.larga,Math.max(0,v.larga-.24),v.lm[i0],v.lm[i0+1]));      // alle porte a due fornici nel centro di quello di destra (fornice, più sopra)      // nelle vie strette resta in carreggiata (prima un mulo poteva camminare sul cordolo)                          // tiene la destra, ma sotto un arco sta nel fornice (strettoie)
    x=pa.x+ex*f-ez/el*lat; z=pa.z+ez*f+ex/el*lat; y=qVia(v,i0,f,lat);
    ang=Math.atan2(ex,ez)+(cDir[k]<0?Math.PI:0)+(cVira[k]>0?Math.PI*cVira[k]*cVira[k]*(3-2*cVira[k]):0);
    if(occupato(x,z)){ pos[o+1]=-60; continue; }
    oT.position.set(x,y,z); oT.rotation.set(0,ang,0); oT.scale.setScalar(1); oT.updateMatrix();      // 26 novembre 2026: sulla quota dei piedi di chi guida (prima 0,8 m più giù: ruote e zampe sparivano nel basolato). 4 dicembre 2026: il commento stava a metà riga e spegneva scale e updateMatrix, così dal 26 novembre tutti i carri e i muli stavano ammucchiati sull'ultimo banco dell'Emporio
    var m=mulo?mMuli:mCarri, c=mulo?cm++:cc++;
    m.setMatrixAt(c,oT.matrix); m.geometry.attributes.tipo.array[c]=mulo?0:cTipo[k]+1; m.geometry.attributes.fase.array[c]=k*1.7; m.geometry.attributes.moto.array[c]=(MENO_MOTO||cVira[k]>0)?0:1; var tn=.88+.24*hh(k,8); m.instanceColor.setXYZ(c,tn,tn,tn);
    /* chi guida: accanto ai buoi, o davanti al mulo con la cavezza */
    var sx=Math.sin(ang), sz=Math.cos(ang), av=mulo?.13:.16, la=mulo?.03:-.11;
    pos[o]=x+sx*av+sz*la; pos[o+2]=z+sz*av-sx*la; piedi[j]=y; pos[o+1]=y+.2; if(cVira[k]>0) dirF[j]=ang;
  }
  /* le lettighe: avanti e indietro sul loro tratto come i carri, tenendo la destra; solo dal 350 al 400, di giorno, non negli assedi (più sopra) */
  var nL=(annoOra>=LETT_DA && annoOra<LETT_A)?Math.round(LETT0*fr*Math.max(0,1-1.6*nt)*VA.carri*F_()):0, cl=0, qq;
  for(qq=0;qq<NLP;qq++) pos[(I_LT+qq)*3+1]=-60;      // i portatori come persone: solo per le lettighe vicine, qui sotto
  var maxFL=MAXF?(RM.QUALITA.figure[RM.q]||0):0, limL=maxFL?.9*.165*RM.vistaU.uPxScala.value/(PERS_PRIMA?12:14):0, cpL=RM.camera.position;      // la stessa distanza delle figure vicine (figureVicine), un poco più stretta perché tutti e sette ci stiano dentro
  for(k=0;k<NLET && k<nL;k++){ v=vie[lV[k]]; np=v.p.length;
    if(lVira[k]<=0){ lT[k]+=lDir[k]*lVel[k]*dt; if(lT[k]>lR[k]||lT[k]<-lR[k]){ lT[k]=Math.max(-lR[k],Math.min(lR[k],lT[k])); lDir[k]=-lDir[k]; lVira[k]=1; } }
    t=Math.max(0,Math.min(np-1.001,lC[k]+lT[k])); i0=t|0; f=t-i0; pa=v.p[i0]; pb=v.p[i0+1]; ex=pb.x-pa.x; ez=pb.z-pa.z; el=Math.hypot(ex,ez)||1;
    if(!v.ok[i0] || !v.ok[i0+1]) continue;      // fuori dal lastricato
    var lw=Math.min(.1+.2*v.larga,Math.max(0,v.larga-.24),v.lm[i0],v.lm[i0+1]), cxL=pa.x+ex*f, czL=pa.z+ez*f, ux=ex/el, uz=ez/el;
    lat=lDir[k]*fornice(cxL,czL,lDir[k]*ux,lDir[k]*uz,lw); ang=Math.atan2(ex,ez)+(lDir[k]<0?Math.PI:0);
    if(lVira[k]>0){      // 4 dicembre 2026 (riserva 559): in fondo al tratto la lettiga torna indietro su un mezzo giro dalla corsia di prima a quella nuova, al passo, guardando dove va (prima saltava di là dalla via e girava sul posto per tre secondi)
      var latO=-lDir[k]*fornice(cxL,czL,-lDir[k]*ux,-lDir[k]*uz,lw), mR=(lat+latO)/2, rR=(lat-latO)/2, aR=Math.abs(rR), ph=Math.PI*(1-lVira[k]), dO=-lDir[k];
      lVira[k]=Math.max(0,lVira[k]-dt/Math.max(2.5,Math.PI*aR*10/1.1));      // la durata dalla lunghezza del mezzo giro, a circa 1,1 m al secondo
      if(aR>.005){ var uu=dO*aR*Math.sin(ph), tu=dO*aR*Math.cos(ph), tl=rR*Math.sin(ph); lat=mR-rR*Math.cos(ph); cxL+=ux*uu; czL+=uz*uu; ang=Math.atan2(ux*tu-uz*tl,uz*tu+ux*tl); }
      else ang+=Math.PI*lVira[k];
    }
    x=cxL-uz*lat; z=czL+ux*lat; y=qVia(v,i0,f,lat);
    if(occupato(x,z)) continue;
    oT.position.set(x,y,z); oT.rotation.set(0,ang,0); oT.scale.setScalar(1); oT.updateMatrix(); mLett.setMatrixAt(cl,oT.matrix);
    var dxL=x-cpL.x, dyL=y-cpL.y, dzL=z-cpL.z, vic=limL>0 && dxL*dxL+dyL*dyL+dzL*dzL<limL*limL, cL=Math.cos(ang), sL=Math.sin(ang);
    mLett.geometry.attributes.tipo.array[cl]=vic?2:1;      // 2: da vicino i bastoncini si spengono e al loro posto ci sono le persone
    if(vic) for(qq=0;qq<7;qq++){ var jL=I_LT+k*7+qq, oL=jL*3, lx=POSTI_LT[qq][0]*.1, lz=POSTI_LT[qq][1]*.1; pos[oL]=x+lx*cL+lz*sL; pos[oL+2]=z-lx*sL+lz*cL; var qP=RM.quotaStrada?RM.quotaStrada(pos[oL],pos[oL+2]):null; piedi[jL]=qP!=null&&Math.abs(qP-y)<.06?qP:y; pos[oL+1]=piedi[jL]+.2; dirF[jL]=ang; }      // 4 dicembre 2026 (riserva 558): i piedi di ognuno sul lastricato disegnato sotto di lui (sui clivi chi sta davanti sale), non alla quota del centro della lettiga
    mLett.geometry.attributes.fase.array[cl]=k*2.3; mLett.geometry.attributes.moto.array[cl]=MENO_MOTO?0:1; cl++; }      // anche mentre gira cammina (il mezzo giro, più sopra)
  [[mCarri,cc],[mMuli,cm],[mLett,cl]].forEach(function(q){ var m=q[0], n=q[1]; m.count=n; m.visible=n>0; if(n){ parziale(m.instanceMatrix,n*16); parziale(m.instanceColor,n*3); var A=m.geometry.attributes; parziale(A.fase,n*A.fase.itemSize); parziale(A.moto,n*A.moto.itemSize); parziale(A.tipo,n*A.tipo.itemSize); } });      // solo le istanze contate (sesto giro, si veda parziale)
}
function F_(){ return RM.vitaFattore==null?1:RM.vitaFattore; }
function muoviRonde(dt,nt){
  var on=annoOra>=235 && annoOra<330 && nt>.35, g, m, j, o, nU=0, nA=0, nL=0, kL=Math.min(1,(nt-.35)/.25);
  for(g=0;g<2;g++){ var R=RONDE[g];
    for(m=0;m<7;m++){ j=I_R+g*7+m; o=j*3;
      if(!on || !R){ pos[o+1]=-60; continue; }
      if(m===0){ if(R.ferma>0) R.ferma-=dt; else { R.t+=R.vel*dt; if(R.t>R.fine||R.t<0){ R.vel=-R.vel; R.t=Math.max(0,Math.min(R.fine,R.t)); R.ferma=6; } } }      // in fondo e alla caserma si fermano qualche secondo e tornano indietro
      var v=R.v, dir=R.vel>0?1:-1, t=R.t-dir*(m?(.35+Math.floor((m-1)/2)*.32):0), lat=m?((m%2)?-.07:.07):0;      // il primo davanti, gli altri a due a due dietro (in punti della via: uno ogni 20 m circa)
      sulla(v,t,lat,o,j); if(occupato(pos[o],pos[o+2])){ pos[o+1]=-60; continue; }
      var ang=Math.atan2(tX*dir,tZ*dir), sx=Math.sin(ang), sz=Math.cos(ang);
      if(m===0){ R.dove=[pos[o],pos[o+2]]; pLume[nL*3]=pos[o]+sz*.035+sx*.02; pLume[nL*3+1]=piedi[j]+.155; pLume[nL*3+2]=pos[o+2]-sx*.035+sz*.02;      // il lume, nella mano destra all'altezza della spalla; R.dove: dov'è il primo, per le prove (RM.vitaProve.ronde)
        oR.position.set(pos[o],piedi[j]+.035,pos[o+2]); oR.rotation.set(0,0,0); oR.scale.setScalar(1); oR.updateMatrix(); aloneR.setMatrixAt(nL,oR.matrix); nL++; }
      else if(m<5){ var uc=m<3, M=uc?attrR[0]:attrR[1], c=uc?nU++:nA++;      // il secondo e il terzo l'uncino, il quarto e il quinto l'ascia
        oR.position.set(pos[o]+sz*.026,piedi[j],pos[o+2]-sx*.026); oR.rotation.set(0,ang,0); oR.updateMatrix(); M.setMatrixAt(c,oR.matrix); }
    } }
  attrR[0].count=nU; attrR[1].count=nA; attrR.forEach(function(M){ M.visible=M.count>0; if(M.count) M.instanceMatrix.needsUpdate=true; });
  gLume.setDrawRange(0,nL); gLume.attributes.position.needsUpdate=true; aloneR.count=nL; if(nL) aloneR.instanceMatrix.needsUpdate=true;
  var tr=MENO_MOTO?1:.85+.15*Math.sin(tempo*11.3)*Math.sin(tempo*4.7+1.3);      // la fiamma trema un poco; ferma con «meno animazioni»
  lumiR.forEach(function(L){ L.visible=nL>0; L.material.opacity=kL*tr; }); aloneR.visible=nL>0; aloneR.material.opacity=.7*kL*tr;
}

/* ---------- fumo ----------
   Rifatto il 27 novembre 2026 (l'utente: «per far sembrare più viva la città quando era abitata… fai apparire del fumo da qualche parte»: quello di prima, 130 nuvolette chiare
   di quattro punti grandi come un isolato, sulla città chiara non si vedeva). Ora colonne sottili, grigio chiare, che salgono diritte e poi si piegano tutte dalla stessa parte,
   come col vento: da vicino un filo, dalla vista d'insieme una riga di pochi punti. Chi fuma:
   - le case abitate, circa una su diciassette, di più nelle insulae alte e nella Suburra (fuochi per cucinare: «l'odore delle cucine» che attira la plebe, Ammiano XIV 6, 25-26
     e XXVIII 4, 34, in src/testi/vita-roma-fonti.md); quante e quali è uno schema, detto nel piede della pagina;
   - i forni del pane: i cataloghi del IV secolo danno i pistrina di ogni regione (da 15 a 25: src/testi/regioni-fonti.md, «Densità dei quartieri»); qui una colonna più densa
     ogni quattro pistrina, su un caseggiato abitato della regione scelto dal posto; dove stessero davvero non si sa;
   - le terme finché sono in uso (il modello le chiude nel 537, quando i Goti tagliano gli acquedotti, Procopio V 19): pennacchi più larghi; che fumassero è uno schema;
   - le calcare accanto ai monumenti usati come cava (Codice Teodosiano XIV 6, 1, e le vite del Liber Pontificalis: già prima).
   Tutto segue gli abitanti: una casa lasciata non fuma più, e con la popolazione che cala nell'800 restano pochi fili attorno ai nuclei vivi. Il vento ha una sola direzione
   (schema). Con «meno animazioni» le colonne restano ferme; al gradino «bassa» ne resta la metà (RM.QUALITA.fumo); col regolatore al terzo grado spariscono come prima.
   Perché prima non si vedeva: dal 26 novembre il porto dell'Emporio (più sotto) dichiara un altro NF, il numero delle navi ferme (8), e il ciclo del fumo, che legge NF
   a ogni fotogramma, muoveva solo otto punti su più di settecento. Ora il conto del fumo si chiama NFU. */
RM.QUALITA.fumo=[.5,1,1,1,.7];      // la parte delle colonne delle case e dei forni che si accende, per gradino (bassa, media, alta, massima, telefono)
var FONTI=[], i, rndF=RM.casuale(9127), VENTO=[.92,.38];
var PISTRINA=[20,15,16,15,15,16,15,20,20,20,16,25,20,24];      // regioni I-XIV, Notitia
/* calcare: accanto a ogni monumento usato come cava, un forno da calce che fuma finché dura lo smontaggio */
var forni=[], FORNO_POSTO={balbo:[-48.6,-18.3]};      // balbo (12 dicembre 2026, teatri passo 3): con la voce al suo posto il forno cadeva nel cortile e nel portico sud della Crypta; ora sta fuori, a est dell'esedra, nel vuoto lasciato dalle zone vecchie (il museo della Crypta mette la calcara dell'VIII-IX secolo nell'esedra stessa: posto vicino, non lo stesso)
(RM.MONUMENTI||[]).forEach(function(m){
  var st=D.MONUMENTI[m.id]||[]; if(m.x==null || !st.some(function(q){ return q[1]==='cava'; })) return;
  var x=m.x+(m.raggio||6)*.95+1.6, z=m.z+(m.raggio||6)*.45, fp=FORNO_POSTO[m.id]; if(fp){ x=fp[0]; z=fp[1]; }
  var f={x:x,y:RM.h(x,z)+.9,z:z,id:m.id,stato:'cava',n:18,alto:17,larg:1.2,forza:1.3,vivo:0,q:0};
  FONTI.push(f); forni.push(f);
});
for(i=0;i<130+130*4+3*16+forni.length*8;i++) rnd();      // i numeri a caso che il fumo di prima prendeva da rnd: consumati lo stesso, così le barche (che vengono dopo) restano dove erano
isolati.forEach(function(b){ var g=RM.grana(Math.round(b.x*3.7)+101,Math.round(b.z*2.9)-77), p=.06*(b.tipo<3?.5+.5*b.alt:b.tipo===3?.7:.55)*(1+1.4*(b.sub||0));      // case: fuochi di cucina
  var fx=b.x, fz=b.z; if(b.fm===6){ var cL=Math.cos(b.ry), sL=Math.sin(b.ry), lx=-.27*b.w, lz=-.27*b.d; fx=b.x+lx*cL+lz*sL; fz=b.z-lx*sL+lz*cL; }      // l'insula a L (js/citta.js, 3 dicembre 2026): il fumo esce dal colmo dell'ala, non sopra il cortile
  if(g<p) FONTI.push({x:fx,y:b.y+b.alt,z:fz,b:b,n:22,alto:7+4*(g/p),larg:.3+.08*(g/p),forza:.8,q:g/p}); });      // 27 novembre 2026: un filo largo tre metri alla bocca, non più sbuffi di tredici-sedici metri
PISTRINA.forEach(function(np,r){ var c=isolati.filter(function(b){ return b.reg===r && b.tipo<3; }).map(function(b){ return [RM.grana(Math.round(b.x*5.9)-31,Math.round(b.z*4.3)+53),b]; }).sort(function(a,b){ return a[0]-b[0]; }), quanti=Math.round(np/4);
  for(var k=0;k<Math.min(c.length,quanti);k++){ var b=c[k][1]; FONTI.push({x:b.x+.8,y:b.y+b.alt,z:b.z-.6,b:b,n:16,alto:11,larg:.42,forza:.85,q:k/quanti,forno:1}); } });      // forni del pane
['caracalla','diocleziano','traiano','tito','termecostantino','termenerone','termeagrippa'].forEach(function(id,k){ var m=(RM.MONUMENTI||[]).filter(function(o){ return o.id===id; })[0]; if(!m||m.x==null) return;
  var gr=k<3?1:.7; FONTI.push({x:m.x+1.5,y:RM.h(m.x,m.z)+3.5*gr,z:m.z+1.5,id:id,n:Math.round(26*gr),alto:24*gr,larg:1.5*gr,forza:1.2,q:0}); });      // terme: le tre grandi più delle altre
/* I nuclei di case altomedievali (27 novembre 2026; l'utente ha chiesto il fumo leggibile dall'alto): ogni nucleo ha una ventina di casette attorno al cortile (b.villa in js/citta.js),
   ma il fumo partiva solo dal lotto, una volta su diciassette, come per le insulae. Con la stessa regola di una casa su diciassette un nucleo acceso di almeno otto case fa un filo,
   dal tetto della quinta casa; si accende con le case e si spegne con loro. Messi in coda, così le fasi del fumo di prima restano le stesse. */
isolati.forEach(function(b){ if(!b.villa || b.villa.length<8) return; var o=b.villa[4];
  FONTI.push({x:o.x,y:o.y+o.h+.15+(o.dh||0),z:o.z,b:b,nucleo:1,n:14,alto:6,larg:.3,forza:.68,q:RM.grana(Math.round(b.x*4.1)-13,Math.round(b.z*3.3)+29)}); });
/* 22 dicembre 2026, notte: accanto al forno non più tre blocchi bianchi di 5 m ma un mucchio di pezzi da cuocere, marmi e travertini spezzati di 0,5-1,8 m a spigoli rotti (schema);
   un filo di numeri suo (RM.casuale), così gli altri a caso non si spostano */
/* il forno: prima un cono chiaro largo 19 m con la cupola; ora una calcara di circa 7 m, tamburo di pietrame scuro aperto in alto col fuoco dentro, bocca davanti e un argine di terra (misure di schema) */
var geoForno=(function(){ var pz=RM.col(0x7d6f60), cu=RM.col(0x4a3a31), te=RM.col(0x6b5b45), B=new RM.Costruttore().cilindro(.36,.27,0,0,0,pz,.31,14,true).cilindro(.62,.1,-.12,0,0,te,.36,12), r=RM.casuale(1390), k, i, n=RM.piccolo?9:22, a0, a1;
  for(k=0;k<14;k++){ a0=k/14*6.2832; a1=(k+1)/14*6.2832; var c0=Math.cos(a0), s0=Math.sin(a0), c1=Math.cos(a1), s1=Math.sin(a1);
    B.quad([.31*c0,.27,.31*s0],[.24*c0,.28,.24*s0],[.24*c1,.28,.24*s1],[.31*c1,.27,.31*s1],pz); B.quad([.24*c0,.28,.24*s0],[.21*c0,.14,.21*s0],[.21*c1,.14,.21*s1],[.24*c1,.28,.24*s1],cu); }      // l'orlo e la camera annerita
  B.cilindro(.215,.02,0,.13,0,RM.col(0x9a8f80),.215,12).scatola(.1,.15,.12,.33,0,0,cu);      // la pietra a cuocere e la bocca
  for(k=0;k<n;k++){ var gr=k<4?.13+.04*r():.045+.065*r(), g=new THREE.BoxGeometry(gr,gr*(.45+.35*r()),gr*(.55+.35*r())).toNonIndexed(), p=g.attributes.position, c=[], f=[], t=.62+.4*r(), base=r()<.55?P.marmo:P.travertino, a=r()*6.283, d=.36*Math.sqrt(r());
    for(i=0;i<8;i++) f.push(.74+.32*r());      // ogni spigolo rientra per conto suo
    for(i=0;i<p.count;i++){ var q=f[(p.getX(i)>0?1:0)+(p.getY(i)>0?2:0)+(p.getZ(i)>0?4:0)], su=p.getY(i)>0?1:.6; p.setXYZ(i,p.getX(i)*q,p.getY(i)*q,p.getZ(i)*q); c.push(base.r*t*su,base.g*t*su,base.b*t*.95*su); }
    g.rotateZ((r()-.5)*.7); g.rotateY(r()*6.283); g.computeVertexNormals(); g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
    g.translate(.82+Math.cos(a)*d,.02+Math.max(0,.2-d*.55)*r()*1.1,Math.sin(a)*d*1.25); B.geo(g,base); }
  return B.geometria(); })();
var magliaForni=new THREE.InstancedMesh(geoForno,RM.matPietra(),Math.max(1,forni.length)), dF=new THREE.Object3D();
magliaForni.castShadow=true; magliaForni.frustumCulled=false; magliaForni.userData.gruppo='vita'; RM.scene.add(magliaForni);
function mostraForni(){ for(var k=0;k<Math.max(1,forni.length);k++){ var f=forni[k]; dF.position.set(f?f.x:0,f?f.y-.92:-80,f?f.z:0); dF.scale.setScalar(f&&f.vivo>.05?1:0); dF.updateMatrix(); magliaForni.setMatrixAt(k,dF.matrix); } magliaForni.instanceMatrix.needsUpdate=true; }
var NFU=FONTI.reduce(function(a,f){ return a+f.n; },0), fPos=new Float32Array(NFU*3), fFase=new Float32Array(NFU), fDi=[];
FONTI.forEach(function(f){ for(var k=0;k<f.n;k++){ fFase[fDi.length]=(k+.5*rndF())/f.n; fDi.push(f); } if(f.vivo==null) f.vivo=1; });      // le fasi distribuite lungo la colonna: un filo continuo, non sbuffi
var gFumo=new THREE.BufferGeometry(), fAlfa=new Float32Array(NFU), fMis=new Float32Array(NFU);
gFumo.setAttribute('position',new THREE.BufferAttribute(fPos,3)); gFumo.setAttribute('alfa',new THREE.BufferAttribute(fAlfa,1)); gFumo.setAttribute('mis',new THREE.BufferAttribute(fMis,1));
var texFumo=RM.tela(64,64,function(g){ var q=g.createRadialGradient(32,32,0,32,32,32); [[0,.8],[.2,.66],[.4,.42],[.6,.2],[.8,.055],[1,0]].forEach(function(s){ q.addColorStop(s[0],'rgba(255,255,255,'+s[1]+')'); }); g.fillStyle=q; g.fillRect(0,0,64,64); },false);      // 27 dicembre 2026: sfumatura a campana; prima il bordo si vedeva e il filo era una fila di dischi
var NL=String.fromCharCode(10);
var matFumo=new THREE.ShaderMaterial({
  transparent:true, depthWrite:false,
  uniforms:{ map:{value:texFumo}, colore:{value:RM.col(0xd2cec7)}, lato:{value:1} },
  vertexShader:['attribute float alfa; attribute float mis; varying float vA; uniform float lato;','void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); float px=mis*projectionMatrix[1][1]*lato/-mv.z;',
    '  vA=alfa*clamp(px/2.0,0.0,1.0); gl_PointSize=clamp(px,2.0,150.0); gl_Position=projectionMatrix*mv; }'].join(NL),      // la grandezza vera in unità della scena; sotto i due pixel il punto resta di due pixel e sbiadisce
  fragmentShader:['uniform sampler2D map; uniform vec3 colore; varying float vA;','void main(){ gl_FragColor=vec4(colore,texture2D(map,gl_PointCoord).a*vA);','#include <encodings_fragment>','}'].join(NL)
});
var fumo=new THREE.Points(gFumo,matFumo); fumo.frustumCulled=false; fumo.userData.gruppo='vita'; RM.scene.add(fumo);
var fumoG=RM.col(0xaeb7c2), fumoN=RM.col(0x30343f);      // 27 novembre 2026: grigio-azzurro, il fumo di legna sottile (prima bianco sporco); colonne più sottili e più trasparenti, che si allargano e svaniscono salendo: fili di cucina, non comignoli di fabbrica. Terme e calcare restano più larghe e più dense
var NUCLEI_FUMO=.78;      // 30 novembre 2026, l'utente: «ridurre leggermente il numero di fumo che esce nella città medioevale»: fuma poco più di tre nuclei su quattro (quali, lo decide il posto: f.q); prima tutti
function vivaF(f,qf){ return f.b?(f.b.a0>.5&&f.q<qf*(f.nucleo?NUCLEI_FUMO:1)&&(!f.nucleo||f.b.qv0>=8)?1:0):f.vivo; }      // fuma? le case finché sono abitate; i nuclei con almeno otto case accese
/* Veduta dei secoli tardi (RM.vedutaU in js/base.js; come la corrente del fiume, che da lontano va più svelta): oltre 1,2 km dall'occhio, e pieno oltre 4, il filo si fa un poco più
   alto, largo e denso, e grigio più chiaro contro il bruno dei ruderi, perché dalla vista d'insieme si veda dove si vive. Da vicino e fino al 520 restano i fili sottili di prima.
   Lo stesso giorno l'utente: «Riduci leggermente il fumo della Roma alto medioevale»: larghezza da lontano da 2,8 a 2,25 volte, altezza da 1,7 a 1,55, meno denso e meno bianco, fili dei nuclei un poco più tenui. */
var fumoV=RM.col(0xd9dde0), occhioF=new THREE.Vector3();
function muoviFumo(){
  matFumo.uniforms.lato.value=(RM.altoDisegno?RM.altoDisegno():RM.renderer.domElement.height)*.5;      // 30 novembre 2026: i pixel della parte disegnata, non della tela della pagina (RM.altoDisegno in js/base.js)
  var vU=RM.vedutaU?RM.vedutaU.value:0, k, f;
  matFumo.uniforms.colore.value.copy(fumoG);
  if(vU>0){ occhioF.copy(RM.camera.position); matFumo.uniforms.colore.value.lerp(fumoV,.42*vU*RM.sfuma(120,400,occhioF.distanceTo(RM.controlli.target))); }
  matFumo.uniforms.colore.value.lerp(fumoN,RM.notte);
  for(k=0;k<FONTI.length;k++){ f=FONTI[k]; var dF1=Math.hypot(f.x-RM.camera.position.x,f.y-RM.camera.position.y,f.z-RM.camera.position.z); f.lon=vU>0?vU*RM.sfuma(120,400,dF1):0; f.vic=1-RM.sfuma(90,260,dF1); }
  var tF=MENO_MOTO?30:tempo, qf=RM.QUALITA.fumo[RM.q]||1;
  for(k=0;k<NFU;k++){
    f=fDi[k]; var o=k*3, v=vivaF(f,qf);
    if(v<=.01){ if(fAlfa[k]!==0){ fAlfa[k]=0; fPos[o+1]=-1e4; } continue; }
    var L=f.lon*Math.min(1,.4/f.larg), al=f.alto*(1+.55*L), p=(fFase[k]+tF*.05*(1+(k%5)*.08))%1, cu=al*.8*Math.pow(p,1.7), on=Math.sin(tF*.5+k*1.7)*.12*p*f.larg*3;      // sale diritta, poi il vento la piega; un poco di ondeggiare. L: i pennacchi già larghi (calcare, terme) crescono poco, sono i fili sottili delle case che si perdevano
    fPos[o]=f.x+VENTO[0]*cu+VENTO[1]*on; fPos[o+1]=f.y+Math.pow(p,1.35)*al; fPos[o+2]=f.z+VENTO[1]*cu-VENTO[0]*on;      // più fitto in basso, dove il filo è sottile
    fMis[k]=f.larg*(1.25+(3.2+4.6*f.vic)*p)*(1+1.25*L);      // si allarga salendo e si disperde (alla bocca i punti si toccano: un filo, non una fila di perle)
    fAlfa[k]=Math.min(.5+.04*L,Math.sin(Math.PI*Math.sqrt(p))*(1-.7*p)*f.forza*v*(1+.25*L)*(1.2-.62*f.vic*p));
  }
  gFumo.attributes.position.needsUpdate=true; gFumo.attributes.alfa.needsUpdate=true; gFumo.attributes.mis.needsUpdate=true;
}
RM.fumoConta=function(){ var r={fonti:FONTI.length, punti:NFU, case:0, forni:0, terme:0, calcare:0}; FONTI.forEach(function(f){ var v=vivaF(f,RM.QUALITA.fumo[RM.q]||1); if(v<=.01) return; if(f.forno) r.forni++; else if(f.nucleo) r.nuclei=(r.nuclei||0)+1; else if(f.b) r.case++; else if(f.stato==='cava') r.calcare++; else r.terme++; }); return r; };      // quante colonne fumano ora (per le prove e per il rapporto)

/* ---------- barche ----------
   Seguono il filo della corrente a velocità costante, tenendo la destra, e passano sotto i ponti fra una pila e l'altra; in fondo al tratto virano.
   Due tratti navigabili: a monte, da ponte Milvio a ponte Aurelio; a valle, da ponte Emilio verso l'Emporio e San Paolo. Fra i due ci sono l'isola e, dal 537, i mulini. */
/* Rifatte il 26 novembre 2026 (l'utente: «La qualità delle barche deve essere diversa e migliorata molto»). Fonti lette e tabella «Per chi disegna» in src/testi/vita-roma-fonti.md,
   «Le barche sul Tevere». Scritto: le chiatte (naves codicariae) fra Porto e Roma non usano né vele né remi e controcorrente sono tirate da buoi con corde legate al collo (Procopio V 26, 10-12);
   un solo albero per la corda (sintesi di ostia-antica.org dai rilievi); il timoniere a poppa e i sacchi di grano (affresco della Isis Geminiana, Musei Vaticani); barche piccole a remi
   (Procopio VI 7, 7-9, nel 538). SCHEMA: misure, forma di prua e poppa, fasciame, colori, posizione dell'albero, due buoi, la riva dei buoi, le velocità, la discesa con la corrente,
   che le barche piccole girassero anche in tempi normali. Tre corse: le chiatte tirate dai buoi dal fondo del tratto di valle fino all'Emporio e quelle che scendono con la corrente
   (a valle); a monte, fra ponte Milvio e ponte Aurelio, chiatte che scendono e barche piccole a remi. A fine corsa una barca resta ormeggiata e ricomincia solo fuori dall'inquadratura.
   Sotto i ponti la corsia passa per il centro di un'arcata (RM.ponti in js/mura.js). In metri, poi in unità (×0,1): prua verso +x. */
RM.QUALITA.barche=[0,6,10,16,3];      // quante barche vicine hanno uomini veri (bassa, media, alta, massima, telefono); le altre hanno sagome
var NB=16, quotaBarche=1, d=new THREE.Object3D(), MB=.1;
function gM(g){ return g.scale(MB,MB,MB); }      // da metri a unità
function scatM(w,h,dd,x,y,z){ return gM(new THREE.BoxGeometry(w,h,dd).translate(x,y,z)); }
/* lo scafo a guscio: sezioni lungo x (poppa -L/2, prua +L/2), ognuna dalla chiglia all'orlo; prua e poppa rialzate, fondo che risale ai capi, fasciame a corsi di tavole
   (un colore per corso, la commessura più scura). Dentro, il guscio interno più scuro e il pagliolo appena sopra il pelo dell'acqua (y=0) */
function scafoGeo(L,W,Hm,chi,alzaPr,alzaPp,NS,corsi,legno){
  var pos=[], col=[], idx=[], fil=[], k, j, S=[];
  for(j=0;j<corsi;j++){ S.push(j/corsi+.015); S.push((j+1)/corsi-.015); }
  S[0]=0; S[S.length-1]=1;
  function sez(t){ var a=Math.abs(t), pr=t>0, w=W/2*Math.sqrt(Math.max(.012,1-Math.pow(a,pr?2.2:3.2))), ysh=Hm+(pr?alzaPr:alzaPp)*Math.pow(sm(.45,1,a),1.6), yk=chi+(-chi-.05)*Math.pow(sm(.6,1,a),1.8); return [w,ysh,yk]; }
  function punto(t,s,dentro){ var q=sez(t), z=q[0]*Math.pow(1-Math.pow(1-s,3),.55), y=q[2]+(q[1]-q[2])*s; if(dentro){ z=Math.max(0,z-.07); y+=dentro*.06; } return [t*L/2,y,z]; }
  [1,-1].forEach(function(lato){ [0,1].forEach(function(dentro){
    var base=pos.length/3;
    for(k=0;k<=NS;k++){ var t=k/NS*2-1; t=Math.sign(t)*Math.pow(Math.abs(t),.8);
      for(j=0;j<S.length;j++){ var p=punto(t,S[j],dentro), corso=Math.floor(j/2), c=legno.clone().multiplyScalar(dentro?.62:(.86+.14*((corso*7)%3)/2)*(j%2===0&&j>0?.8:1)*(corso===corsi-1?.78:1));
        pos.push(p[0],p[1],p[2]*lato); col.push(c.r,c.g,c.b); } }
    var n=S.length;
    for(k=0;k<NS;k++) for(j=0;j<n-1;j++){ var a=base+k*n+j, b=a+n, c2=a+1, e=b+1, fuori=(lato>0)!==(dentro===1);
      if(fuori){ idx.push(a,b,c2, c2,b,e); } else { idx.push(a,c2,b, c2,e,b); } }
  }); });
  /* l'orlo: dal guscio esterno a quello interno, sopra */
  [1,-1].forEach(function(lato){ var base=pos.length/3;
    for(k=0;k<=NS;k++){ var t=k/NS*2-1; t=Math.sign(t)*Math.pow(Math.abs(t),.8); var a=punto(t,1,0), b=punto(t,1,1), c=legno.clone().multiplyScalar(.7);
      pos.push(a[0],a[1]+.03,a[2]*lato, b[0],b[1]+.03,b[2]*lato); col.push(c.r,c.g,c.b,c.r,c.g,c.b); }
    for(k=0;k<NS;k++){ var q=base+k*2; if(lato>0) idx.push(q,q+1,q+2, q+1,q+3,q+2); else idx.push(q,q+2,q+1, q+1,q+2,q+3); } });
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setIndex(idx); g.computeVertexNormals();
  return {g:gM(g), sez:sez}; }
var LEGNO_B=RM.col(0x7a6148);      // legno non dipinto: SCHEMA (nessuna fonte letta dà il colore)
function pagliolo(B,sc,L,y,col){ for(var k=0;k<10;k++){ var t0=-.9+k*.18, tm=t0+.09, q=sc.sez(tm), w=Math.max(.05,q[0]*Math.pow(1-Math.pow(1-Math.max(0,(y-q[2])/(q[1]-q[2])),3),.55)-.1); B.geo(scatM(.18*L/2+.02,.05,2*w,tm*L/2,y,0),col); } }      // a tratti, largo quanto lo scafo a quella quota
/* sagoma di un uomo per le barche lontane: un fuso e una testa (una ventina di triangoli) */
function sagoma(B,x,y,z,col){ B.geo(gM(new THREE.CylinderGeometry(.16,.22,1.4,5).translate(x,y+.7,z)),col); B.geo(gM(new THREE.SphereGeometry(.12,5,3).translate(x,y+1.55,z)),PELLE[1]); }
function uomoB(B,x,y,z,ry,nome,k,col,vere){ if(vere) B.dentro(x*MB,y*MB,z*MB,ry,function(B){ B.geo(figuraTinta(nome,k,col),col); }); else sagoma(B,x,y,z,col); }
/* la chiatta (navis codicaria): 18 x 4,5 m, l'albero della corda a un terzo dalla prua, il remo-timone a poppa, sacchi nella stiva, due uomini (timoniere a poppa, uno a prua) */
var LC=18, WC=4.5, ALB=LC/6, HALB=6.5;
var MARMI_B=[[-4.6,.3,2.8,1.1,1.7,.94],[-1.4,-.5,2.3,.9,1.5,.88],[1.7,.4,3,1.2,1.8,1],[-1.6,1.1,1.5,.7,1,.91]];      // i blocchi di una chiatta da marmo: [x, z, lungo, alto, largo, tinta], in metri (SCHEMA)
function geoChiatta(vere,ep,carico){ var B=new RM.Costruttore(), sc=scafoGeo(LC,WC,.7,-.9,1.3,1.0,vere?22:10,vere?5:2,LEGNO_B), q;      // carico: niente = in viaggio (sacchi e due uomini); 'sacchi', 'marmo', 'vuota' = ormeggiata all'Emporio, senza uomini
  B.geo(sc.g,P.tronco);
  pagliolo(B,sc,LC,.1,LEGNO_B.clone().multiplyScalar(.7));      // il pagliolo, sopra il pelo dell'acqua
  [-.47,.47].forEach(function(f){ q=sc.sez(f); B.geo(scatM(.32,.1,q[0]*1.86,f*LC/2,q[1]-.18,0),LEGNO_B.clone().multiplyScalar(.85)); });      // due banchi
  q=sc.sez(-.86); B.geo(scatM(1.6,.08,q[0]*1.9,-.86*LC/2,q[1]-.12,0),LEGNO_B.clone().multiplyScalar(.8));      // il ponticello del timoniere
  B.geo(gM(new THREE.CylinderGeometry(.08,.13,HALB,vere?7:4).translate(ALB,.1+HALB/2,0)),LEGNO_B.clone().multiplyScalar(.9));      // l'albero della corda, senza vela (Procopio V 26, 11)
  if(vere) [.25,.5,.75].forEach(function(f){ B.geo(scatM(.06,.06,.42,ALB,.1+HALB*f,0),LEGNO_B); });      // le piccole sporgenze dell'albero (ostia-antica.org)
  B.geo(gM(tratto([-LC/2+1.1,1.6,WC/2-.3],[-LC/2-1.6,-.5,WC/2+.35],.07,.06,vere?6:4)),LEGNO_B.clone().multiplyScalar(.8));      // il remo-timone, sul fianco destro a poppa
  B.geo(gM(new THREE.BoxGeometry(.08,1.1,.45).translate(0,-.55,0).rotateZ(.9).translate(-LC/2-1.5,-.2,WC/2+.33)),LEGNO_B.clone().multiplyScalar(.75));      // la pala
  var sacchi=[], i, j; if(!carico || carico==='sacchi') for(i=0;i<(vere?7:4);i++) for(j=0;j<3;j++) sacchi.push([-5+i*(vere?1.45:2.5),(j-1)*1.05]);
  if(carico==='marmo') MARMI_B.forEach(function(m){ B.geo(scatM(m[2],m[3],m[4],m[0],.1+m[3]/2,m[1]),P.marmo.clone().multiplyScalar(m[5])); });      // blocchi squadrati nella stiva (Lanciani 1897, p. 531: il marmo passava dalle navi a chiatte più leggere che risalivano il fiume); numero e misure: SCHEMA
  sacchi.forEach(function(s,n){ var h=((n*37)%5)/5; B.geo(gM(new THREE.SphereGeometry(1,vere?8:5,vere?5:3).scale(.62,.36,.5).rotateY(h*.6).translate(s[0],.45,s[1])),C_SACCO.clone().multiplyScalar(.85+.15*h));
    if(vere && n%3===1) B.geo(gM(new THREE.SphereGeometry(1,8,5).scale(.6,.34,.48).rotateY(-h).translate(s[0]+.3,1.05,s[1]*.6)),C_SACCO.clone().multiplyScalar(.9)); });      // sacchi di grano (Isis Geminiana)
  if(carico) return B.geometria();      // ormeggiata: nessun uomo a bordo (nessun testo letto descrive lo scarico all'Emporio)
  var nomeU=['tunica3','tunica4','tunica7'][ep], tinte=VESTI[nomeU].tinte;
  q=sc.sez(-.86); uomoB(B,-.86*LC/2,q[1]-.08,.3,Math.PI/2,nomeU,1,tinte[1%tinte.length],vere);      // il timoniere, rivolto a prua
  uomoB(B,ALB+2.2,.13,-.6,Math.PI*.35,nomeU,2,tinte[2%tinte.length],vere);      // un uomo a prua
  return B.geometria(); }
/* la barca piccola: 8 x 2 m, un rematore al centro (i remi sono a parte, si muovono), il timoniere a poppa */
var LP=8, WP=2;
function geoPiccola(vere,ep){ var B=new RM.Costruttore(), sc=scafoGeo(LP,WP,.45,-.5,.6,.45,vere?16:8,vere?4:2,LEGNO_B.clone().multiplyScalar(.92)), q;
  B.geo(sc.g,P.tronco); pagliolo(B,sc,LP,.06,LEGNO_B.clone().multiplyScalar(.7));
  [-.55,0,.45].forEach(function(f){ q=sc.sez(f); B.geo(scatM(.26,.07,q[0]*1.84,f*LP/2,q[1]-.14,0),LEGNO_B.clone().multiplyScalar(.85)); });      // i banchi (quello di mezzo è del rematore)
  B.geo(gM(tratto([-LP/2+.5,.9,WP/2-.15],[-LP/2-1,-.4,WP/2+.2],.045,.04,vere?5:4)),LEGNO_B.clone().multiplyScalar(.8));      // il remo-timone
  var nomeU=['tunica3','tunica4','tunica7'][ep], tinte=VESTI[nomeU].tinte;
  if(vere) B.dentro(0,-.054,0,-Math.PI/2,function(B){ B.geo(figuraTinta(4,3,tinte[0]),tinte[0]); });      // il rematore, seduto sul banco di mezzo (piano a 0,31 m: le anche della figura seduta stanno a 0,86), rivolto a poppa; gli scalmi gli stanno davanti
  else sagoma(B,0,-.25,0,tinte[0]);
  q=sc.sez(-.8); uomoB(B,-.8*LP/2,q[1]-.1,0,Math.PI/2,nomeU,0,tinte[3%tinte.length],vere);
  B.geo(gM(new THREE.CylinderGeometry(.18,.16,.5,6).translate(2,.32,0)),C_TERRA);      // un'anfora a bordo (SCHEMA)
  return B.geometria(); }
var matBarche=RM.matPietra(), EPB=-1, MAGLIE={};
function magliaB(chiave,fa){ var m=new THREE.InstancedMesh(new THREE.BufferGeometry(),matBarche,NB); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count=0; m.castShadow=true; m.receiveShadow=true; m.frustumCulled=false; m.userData.gruppo='vita'; m.userData.fa=fa; RM.scene.add(m); MAGLIE[chiave]=m; return m; }
var mCV=magliaB('cv',function(ep){ return geoChiatta(true,ep); }), mCL=magliaB('cl',function(ep){ return geoChiatta(false,ep); }), mPV=magliaB('pv',function(ep){ return geoPiccola(true,ep); }), mPL=magliaB('pl',function(ep){ return geoPiccola(false,ep); });
var GEOB={};      // le geometrie delle barche di ogni epoca, fatte una volta sola e tenute (27 novembre 2026, sera): prima si rifacevano a ogni passaggio di epoca, anche nel viaggio fra due tappe (circa 40 millesimi a passaggio); le tre epoche sono le stesse di epoca()
function geoBarca(k,ep){ var c=k+ep; return GEOB[c]||(GEOB[c]=MAGLIE[k].userData.fa(ep)); }
function epocaBarche(anno){ var ep=epoca(anno); if(ep===EPB) return; EPB=ep; for(var k in MAGLIE) MAGLIE[k].geometry=geoBarca(k,ep); if(typeof epocaBovaro==='function') epocaBovaro(ep); }
/* le geometrie delle altre epoche si preparano nei momenti morti dopo l'apertura, una per volta, così il primo viaggio oltre il 330 o il 600 non le costruisce lì */
(function(){ var coda=[];
  var chiedi=window.requestIdleCallback||function(f){ return setTimeout(function(){ f({timeRemaining:function(){ return 8; }}); },200); };
  function passo(sc){ while(coda.length && sc.timeRemaining()>6){ var q=coda.shift(); if(q[0]==='bovaro'){ if(typeof geoBovaroEp==='function') geoBovaroEp(q[1]); } else geoBarca(q[0],q[1]); } if(coda.length) chiedi(passo); }
  setTimeout(function(){ [0,1,2].forEach(function(ep){ for(var k in MAGLIE) coda.push([k,ep]); coda.push(['bovaro',ep]); }); chiedi(passo); },4000); })();      // qui MAGLIE ha già anche la sagoma lontana del bovaro
/* i remi della barca piccola: due per barca, a istanze, che girano attorno allo scalmo */
var geoRemo=(function(){ var B=new RM.Costruttore(); B.geo(gM(new THREE.CylinderGeometry(.035,.035,3.75,5).rotateX(Math.PI/2).translate(0,0,1.175)),LEGNO_B); B.geo(scatM(.05,.18,.75,0,0,2.9),LEGNO_B.clone().multiplyScalar(.85)); return B.geometria(); })();      // dallo scalmo: 0,7 m di manico verso le mani del rematore, la pala a 2,9 m
var mRemi=new THREE.InstancedMesh(geoRemo,new THREE.MeshLambertMaterial({vertexColors:true, side:THREE.DoubleSide}),NB*2); mRemi.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mRemi.count=0; mRemi.castShadow=true; mRemi.frustumCulled=false; mRemi.userData.gruppo='vita'; RM.scene.add(mRemi);
/* i buoi del traino: una coppia col giogo (Procopio: le corde legate al collo); le zampe camminano nello shader degli animali */
function geoCoppia(fino){ var B=new Pz(); bue(B,-.5,0,{fino:fino}); bue(B,.5,0,{fino:fino,col:C_BUE2,fase:.5}); giogo(B,[-.5,.5],.84,1.5); return B.geometria(NB); }      // la corda si lega al centro del giogo (0; 1,46; 0,84 m)
var geoBuoi=geoCoppia(true), geoBuoiL=geoCoppia(false), matBuoi=matAnimali();      // da vicino e da lontano (e al gradino «bassa»)
function magliaBuoi(g){ var m=new THREE.InstancedMesh(g,matBuoi,NB); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(NB*3).fill(1),3); m.count=0; m.castShadow=true; m.receiveShadow=true; m.frustumCulled=false; m.userData.gruppo='vita'; RM.scene.add(m); return m; }
var mBuoi=magliaBuoi(geoBuoi), mBuoiL=magliaBuoi(geoBuoiL);
/* Il bovaro (26 novembre 2026, decisione dell'utente: «Vai con bovaro»). IPOTESI: Procopio (Guerra gotica I 26, 10-12) racconta solo che le corde si legano al collo dei buoi,
   non dice chi li guida; un uomo a piedi accanto alla coppia è una scelta del modello, detta nel piede della pagina. Cammina dal lato della terra, un poco avanti alla spalla
   del bue, al passo dei buoi; in mano un bastone lungo (forma e misura: SCHEMA). Veste della gente comune dell'epoca, come i barcaioli. Persona vera da vicino (le gambe
   camminano nello shader dei passanti), sagoma da lontano e al gradino «bassa»; non c'è quando non ci sono i buoi (piene). */
var NOME_BOV=['tunica3','tunica4','tunica7'];
function geoBovaro(ep){ var g=corpo(NOME_BOV[ep],2), B=new Parti();      // la figura comune, con il bastone che segue il braccio destro (oscilla -2)
  B.metti(tratto([-.23,.06,.36],[-.2,1.62,-.1],.016,.013,4),LEGNO,-2,true);
  var A=g.attributes, n0=A.position.count, n1=B.p.length/3, g2=new THREE.BufferGeometry();
  function unisci(a,b,k){ var r=new Float32Array((n0+n1)*k); r.set(a); r.set(b,n0*k); return new THREE.Float32BufferAttribute(r,k); }
  g2.setAttribute('position',unisci(A.position.array,B.p,3)); g2.setAttribute('normal',unisci(A.normal.array,B.n,3)); g2.setAttribute('color',unisci(A.color.array,B.c,3));
  g2.setAttribute('oscilla',unisci(A.oscilla.array,B.o,1)); g2.setAttribute('fisso',unisci(A.fisso.array,B.f,1)); g2.setAttribute('ombra',unisci(A.ombra.array,B.s,1)); cuoci(g2);
  g2.setAttribute('fase',new THREE.InstancedBufferAttribute(new Float32Array(NB),1)); g2.setAttribute('moto',new THREE.InstancedBufferAttribute(new Float32Array(NB),1)); g2.setAttribute('posa',new THREE.InstancedBufferAttribute(new Float32Array(NB*3),3));
  return g2; }
var mBov=new THREE.InstancedMesh(new THREE.BufferGeometry(),matF||matFigure(),NB); mBov.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mBov.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(NB*3).fill(1),3);
mBov.count=0; mBov.visible=false; mBov.frustumCulled=false; mBov.castShadow=true; mBov.receiveShadow=true; mBov.userData.gruppo='vita'; RM.scene.add(mBov);
var mBovL=magliaB('bov',function(ep){ var B=new RM.Costruttore(), ti=VESTI[NOME_BOV[ep]].tinte; sagoma(B,0,0,0,ti[0]); B.geo(gM(tratto([-.23,.06,.36],[-.2,1.62,-.1],.03,.03,3)),LEGNO); return B.geometria(); });      // da lontano: la sagoma col bastone
var GEOBOV={}; function geoBovaroEp(ep){ return GEOBOV[ep]||(GEOBOV[ep]=geoBovaro(ep)); }      // come le barche: una geometria per epoca, tenuta (27 novembre 2026, sera)
function epocaBovaro(ep){ mBov.geometry=geoBovaroEp(ep); var c=VESTI[NOME_BOV[ep]].tinte[0]; for(var i=0;i<NB;i++) mBov.instanceColor.setXYZ(i,c.r,c.g,c.b); mBov.instanceColor.needsUpdate=true; }
var mCorde=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1).translate(0,0,.5),new THREE.MeshLambertMaterial({color:0x8d7a5c}),NB); mCorde.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mCorde.count=0; mCorde.frustumCulled=false; mCorde.userData.gruppo='vita'; RM.scene.add(mCorde);
/* la scia: un velo a istanze con una trama a V, solo dietro chi si muove rispetto all'acqua (tirate o a remi; chi scende con la corrente non ne lascia) */
var texScia=RM.tela(64,128,function(g){ g.clearRect(0,0,64,128); var y, k, j;
  for(y=0;y<128;y++){ var a=.6*Math.pow(1-y/128,1.4), w=3+y*.2;      // due bordi a V che si allargano e sbiadiscono, e la schiuma in mezzo, a chiazze
    for(j=-1;j<=1;j+=2){ var gr=g.createLinearGradient(32+j*w-3,0,32+j*w+3,0); gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(.5,'rgba(255,255,255,'+a.toFixed(3)+')'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(32+j*w-3,y,6,1); }
    for(k=0;k<3;k++){ var x=32+(Math.sin(y*1.7+k*2.1)*.5)*w*.9; g.fillStyle='rgba(255,255,255,'+(a*.28*(.5+.5*Math.sin(y*.9+k))).toFixed(3)+')'; g.fillRect(x-1.5,y,3,1); } } },false);
var matScia=new THREE.MeshBasicMaterial({map:texScia,transparent:true,depthWrite:false,opacity:.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
var mScie=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2).rotateY(-Math.PI/2).translate(-.5,0,0),matScia,NB); mScie.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mScie.count=0; mScie.frustumCulled=false; mScie.renderOrder=2; mScie.userData.gruppo='vita'; RM.scene.add(mScie);
var fiume=RM.curvaFiume; fiume.arcLengthDivisions=1200; fiume.updateArcLengths();
var lungoFiume=fiume.getLength();
function uVicino(x,z){ var m=1e9, um=0, k, q, dd; for(k=0;k<=1500;k++){ q=fiume.getPointAt(k/1500); dd=(q.x-x)*(q.x-x)+(q.z-z)*(q.z-z); if(dd<m){ m=dd; um=k/1500; } } return um; }
function normale(u){ var tg=fiume.getTangentAt(u); return [-tg.z,tg.x]; }
var uMilvio=uVicino(-152,-479)+6/lungoFiume, uAurelio=uVicino(-120,1)-5/lungoFiume, uEmilio=uVicino(-52,38)+4/lungoFiume, uFondo=uVicino(-90,400), uEmporio=uVicino(-102,131);
var pE=fiume.getPointAt(uEmporio), nE=normale(uEmporio), latoEmp=((-102-pE.x)*nE[0]+(131-pE.z)*nE[1])>0?1:-1;      // da che parte sta l'Emporio
/* le rive: per ogni punto del fiume quanto è lontana la terra asciutta, da una parte e dall'altra (per i buoi e gli ormeggi) */
var NR=500, RIVA=[new Float32Array(NR+1),new Float32Array(NR+1)];
(function(){ for(var k=0;k<=NR;k++){ var u=k/NR, p=fiume.getPointAt(u), n=normale(u);
  [1,-1].forEach(function(s,si){ var w=7; for(var r=1.5;r<14;r+=.2){ if((RM.hSuolo||RM.h)(p.x+n[0]*s*r,p.z+n[1]*s*r)>-.46){ w=r; break; } } RIVA[si][k]=Math.min(w,5.4); }); } })();      // la riva: dove il terreno supera il pelo dell'acqua (-0,5), al più all'orlo del nastro del fiume (5,6, frastagliato)
function riva(u,s){ var f=Math.max(0,Math.min(NR,u*NR)), k=Math.floor(f), t=f-k, A=RIVA[s>0?0:1]; return A[k]+(A[Math.min(NR,k+1)]-A[k])*t; }
/* dove camminano i buoi: fuori dal nastro del fiume (frastagliato fino a circa 6) e sul terreno sopra il pelo dell'acqua; prima stavano a riva+0,55 e lungo il tratto di valle,
   dove la riva è bassa (fino a -0,8), il nastro dell'acqua copriva loro le zampe */
var RIVA_B=[new Float32Array(NR+1),new Float32Array(NR+1)];
(function(){ for(var k=0;k<=NR;k++){ var u=k/NR, p=fiume.getPointAt(u), n=normale(u);
  [1,-1].forEach(function(s,si){ var r=Math.max(RIVA[si][k]+.55,6.4); while(r<9.5 && (RM.hSuolo||RM.h)(p.x+n[0]*s*r,p.z+n[1]*s*r)<=-.48) r+=.25; RIVA_B[si][k]=r; }); } })();
function rivaBuoi(u,s){ var f=Math.max(0,Math.min(NR,u*NR)), k=Math.floor(f), t=f-k, A=RIVA_B[s>0?0:1]; return A[k]+(A[Math.min(NR,k+1)]-A[k])*t; }
/* i ponti: la corsia passa per il centro dell'arcata più vicina (le arcate dei ponti comuni: centri a 0, ±2,95, ±5,18; il Sublicio di legno: stilate ogni 1,1) */
var PONTI_B=(RM.ponti||[]).filter(function(p){ return p.id!=='pontefabricio' && p.id!=='pontecestio'; }).map(function(p){ var u=uVicino(p.x,p.z), q=fiume.getPointAt(u), n=normale(u), de=(p.x-q.x)*n[0]+(p.z-q.z)*n[1];
  var archi=p.archiC?p.archiC:p.id==='pontesublicio'?[-5.55,-4.45,-3.35,-2.25,-1.15,-.05,1.05,2.15,3.25,4.35,5.45]:p.id==='ponteelio'?[-2.39,0,2.39]:[-5.18,-2.95,0,2.95,5.18];      // ponte Elio: le tre arcate grandi (24 dicembre 2026)
  return {u:u, de:de, archi:archi}; });
function corsia(u,lat){ var out=lat, limS=riva(u,1)-.6, limD=riva(u,-1)-.6;
  PONTI_B.forEach(function(p){ var ds=Math.abs(u-p.u)*lungoFiume; if(ds>3.5) return; var best=1e9, c; p.archi.forEach(function(a){ var v=a+p.de; if(Math.abs(a)<4.6 && v<limS && -v<limD && Math.abs(v-lat)<Math.abs(best-lat)) best=v; }); if(best>1e8) return;
    var w=1-sm(1.4,3.5,ds); out=out+(best-out)*w; });
  var s=out<0?-1:1, lim=riva(u,s)-.6; if(Math.abs(out)>lim) out=s*Math.max(.3,lim);      // mai addosso alla riva: mezza larghezza della chiatta (0,23) e un margine
  return out; }
/* Il traino (26 novembre 2026, secondo giro): i buoi camminano sulla riva destra (lato opposto all'Emporio), perché sulla sinistra, dall'Emporio in giù, le mura di riva stanno
   a filo dell'acqua (RM.MURA). Quale riva usassero davvero le fonti lette non lo dicono (ostia-antica.org: «most likely on both banks»): IPOTESI. Ogni anno si cerca il tratto più lungo
   in cui il posto dei buoi è libero (liberoQui: niente case, mura, monumenti, acqua) e la chiatta viaggia solo lì; nelle piene (EVENTI con piena) niente traino: le barche restano ferme. */
var SALTO_BUOI=5, PIENE=(D.EVENTI||[]).filter(function(e){ return e.piena; }), tiroOk=true, inPiena=false;
function postoBuoi(u,s){ var pa=fiume.getPointAt(u), na=normale(u), rw=rivaBuoi(u,s); return [pa.x+na[0]*s*rw, pa.z+na[1]*s*rw]; }
function trattoTiro(anno){ var C=CORSE.tira, s=Math.sign(C.lato), N=60, ok=[], k, best=[0,-1], i0=-1;
  inPiena=PIENE.some(function(e){ return anno>=e.da-.5 && anno<e.a+.5; }); tiroOk=!inPiena;
  for(k=0;k<=N;k++){ var u=uEmporio+(uFondo-uEmporio)*k/N, q=postoBuoi(u,s), lib=!isNaN(liberoQui(q[0],q[1],anno));
    if(lib){ var pb=fiume.getPointAt(Math.min(1,u+SALTO_BUOI/lungoFiume)), nb=normale(Math.min(1,u+SALTO_BUOI/lungoFiume)), bx=pb.x+nb[0]*C.lato, bz=pb.z+nb[1]*C.lato;      // la corda: dalla barca (cinque unità più a valle) ai buoi, provata a terra
      for(var j=1;j<5 && lib;j++){ var x=bx+(q[0]-bx)*j/5, z=bz+(q[1]-bz)*j/5; if((RM.hSuolo||RM.h)(x,z)>-.46 && (suIsolato(x,z) || (RM.MURA && RM.distLinea(x,z,RM.MURA,true)<.4))) lib=false; } }
    ok.push(lib); }
  for(k=0;k<=N+1;k++){ if(k<=N && ok[k]){ if(i0<0) i0=k; } else if(i0>=0){ if(k-1-i0>best[1]-best[0]) best=[i0,k-1]; i0=-1; } }
  var uO=function(k){ return uEmporio+(uFondo-uEmporio)*k/N; };
  if(best[1]-best[0]<8 || inPiena) tiroOk=false;
  C.b=Math.min(uFondo,uO(best[0])+SALTO_BUOI/lungoFiume); C.a=Math.min(uFondo,uO(best[1])+SALTO_BUOI/lungoFiume);      // la barca sta cinque unità a valle dei buoi
  RM.barcheTiro={anno:anno, ok:tiroOk, da:best[0], a:best[1], N:N}; }      // per le prove
/* le sedici barche, nell'ordine in cui compaiono quando il commercio cresce (con una sola barca: una chiatta tirata dai buoi verso l'Emporio) */
var CORSE={tira:{a:uFondo, b:uEmporio, lato:-latoEmp*2.6, vel:.07, tipo:0, traino:true}, scende:{a:uEmporio+3/lungoFiume, b:uFondo, lato:latoEmp*2.6, vel:.1, tipo:0},
  monte:{a:uMilvio, b:uAurelio, lato:2.95, vel:.1, tipo:0}, remiSu:{a:uAurelio, b:uMilvio, lato:-2.95, vel:.1, tipo:1, remi:true}, remiValle:{a:uEmilio, b:uFondo, lato:-latoEmp*1.2, vel:.15, tipo:1, remi:true}};
var ORDINE_B=['tira','monte','remiValle','tira','scende','remiSu','monte','tira','remiValle','scende','monte','tira','remiSu','scende','monte','remiValle'];
var dati=ORDINE_B.map(function(c,i){ var C=CORSE[c]; return {c:C, nome:c, f:rnd(), fermo:0, fase:rnd()*6.28, x:0, z:0, ry:0, vis:false, mov:0, i:i}; });
var frustB=new THREE.Frustum(), mPB=new THREE.Matrix4(), vB=new THREE.Vector3(), tB=0, mB2=new THREE.Matrix4(), qB=new THREE.Quaternion(), eB=new THREE.Euler(), sB=new THREE.Vector3(1,1,1), pB=new THREE.Vector3();
function muoviBarche(dt){
  var visibili=Math.round(NB*quotaBarche), cam=RM.camera.position, dtm=MENO_MOTO?0:dt, nC=0, nCL=0, nP=0, nPL=0, nR=0, nBu=0, nBv=0, nBl=0, nBo=0, nBoL=0, nS=0;
  tB+=dtm; mPB.multiplyMatrices(RM.camera.projectionMatrix,RM.camera.matrixWorldInverse); frustB.setFromProjectionMatrix(mPB);
  var maxV=RM.QUALITA.barche[RM.q]||0, vicine=[];
  dati.forEach(function(b,k){ b.vis=k<visibili; if(!b.vis) return;
    var C=b.c, L=(C.b-C.a)*lungoFiume, mosso=0;
    if(b.fermo>0){ b.fermo-=dtm; if(b.fermo<=0){ vB.set(b.x,-.4,b.z); if(frustB.containsPoint(vB)) b.fermo=5; else b.f=0; } }      // ormeggiata: ricomincia solo quando nessuno la guarda
    else if(dtm>0 && !inPiena && !(C.traino && !tiroOk)){ b.f+=C.vel*dtm/Math.abs(L); mosso=1; if(b.f>=1){ b.f=1; b.fermo=60+((k*17)%40); } }
    b.mov=mosso;
    var u=C.a+(C.b-C.a)*b.f, p=fiume.getPointAt(u), tg=fiume.getTangentAt(u), n=[-tg.z,tg.x], dirS=C.b>C.a?1:-1, lat=C.lato;
    if(C.traino){ var sv=sm(.93,1,b.f); if(sv>0) lat=lat+(Math.sign(C.lato)*(riva(u,Math.sign(C.lato))-.5)-lat)*sv; }      // a fine corsa accosta alla riva dei buoi, di fronte all'Emporio, piano (prima saltava di 23 m all'ultimo passo)
    lat=corsia(u,lat);
    b.x=p.x+n[0]*lat; b.z=p.z+n[1]*lat; b.ry=Math.atan2(-tg.z*dirS,tg.x*dirS); b.u=u; b.n=n; b.lat=lat; b.dirS=dirS; b.tg=tg;
    if(C.traino && tiroOk!==true && b.f<.999){ var sr=Math.sign(C.lato); lat=sr*(riva(u,sr)-.6); b.x=p.x+n[0]*lat; b.z=p.z+n[1]*lat; }      // senza traino: ormeggiata alla riva
    var dd=(b.x-cam.x)*(b.x-cam.x)+(-.5-cam.y)*(-.5-cam.y)+(b.z-cam.z)*(b.z-cam.z); b.d2=dd; vicine.push(b); });
  vicine.sort(function(a,b2){ return a.d2-b2.d2; });
  vicine.forEach(function(b,r){ var C=b.c, vera=r<maxV && b.d2<70*70, piccola=C.tipo===1, ampio=MENO_MOTO?0:(piccola?2:1);
    eB.set(.012*ampio*Math.sin(tB*1.1+b.fase),b.ry,.008*ampio*Math.sin(tB*.8+b.fase*1.3),'YXZ'); qB.setFromEuler(eB); pB.set(b.x,-.5+.004*ampio*Math.sin(tB*1.4+b.fase),b.z); sB.set(1,1,1); mB2.compose(pB,qB,sB);      // beccheggio appena accennato
    var m=piccola?(vera?mPV:mPL):(vera?mCV:mCL), c=piccola?(vera?nP++:nPL++):(vera?nC++:nCL++); m.setMatrixAt(c,mB2);
    if(piccola && C.remi){ var fi=tB*3.2+b.fase, sw=b.mov?.42*Math.sin(fi):0, dip=b.mov?-.15-.07*Math.cos(fi):-.13;      // i remi: avanti e indietro, la pala giù mentre tira (fermi senza animazioni)
      [1,-1].forEach(function(s){ eB.set(dip*s,0,0); var qr=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,s>0?-sw:Math.PI+sw,0)); var qd=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-dip);      // la pala scende fino all'acqua (lo scalmo a 0,42 m, la pala a 2,9 m dallo scalmo)
        var ql=qr.multiply(qd), q2=qB.clone().multiply(ql), off=new THREE.Vector3(-.4*MB,.42*MB,s*.85*MB).applyQuaternion(qB); pB.set(b.x+off.x,-.5+off.y,b.z+off.z); mB2.compose(pB,q2,sB); mRemi.setMatrixAt(nR++,mB2); }); }
    if(C.traino && b.f<.999 && tiroOk===true){      // la coppia di buoi sulla riva, una cinquantina di metri avanti, e la corda all'albero
      var sL=Math.sign(C.lato), uA=b.u+b.dirS*SALTO_BUOI/lungoFiume, pa=fiume.getPointAt(uA), na=normale(uA), ta=fiume.getTangentAt(uA), rw=rivaBuoi(uA,sL), bx=pa.x+na[0]*sL*rw, bz=pa.z+na[1]*sL*rw, by=(RM.hSuolo||RM.h)(bx,bz);
      b.bx=bx; b.bz=bz; b.by=by; eB.set(0,Math.atan2(ta.x*b.dirS,ta.z*b.dirS),0); qB.setFromEuler(eB); pB.set(bx,by,bz); mB2.compose(pB,qB,sB);
      var vic=RM.q!==0 && (bx-cam.x)*(bx-cam.x)+(by-cam.y)*(by-cam.y)+(bz-cam.z)*(bz-cam.z)<40*40, mb=vic?mBuoi:mBuoiL, nb=vic?nBv++:nBl++;      // da vicino la forma fine, da lontano e a «bassa» quella leggera
      mb.setMatrixAt(nb,mB2); mb.geometry.attributes.fase.array[nb]=b.fase; mb.geometry.attributes.moto.array[nb]=b.mov; nBu++;
      var tl=Math.hypot(ta.x,ta.z)||1, hx=bx+na[0]*sL*.12+ta.x/tl*b.dirS*.08, hz=bz+na[1]*sL*.12+ta.z/tl*b.dirS*.08;      // il bovaro: 1,2 m dal centro della coppia verso la terra, 0,8 m avanti
      pB.set(hx,(RM.hSuolo||RM.h)(hx,hz),hz); mB2.compose(pB,qB,sB);
      if(RM.QUALITA.barche[RM.q] && vic && mBov.geometry.attributes.fase){ mBov.setMatrixAt(nBo,mB2); var GA=mBov.geometry.attributes; GA.fase.array[nBo]=b.fase*1.7; GA.moto.array[nBo]=b.mov; GA.posa.array[nBo*3]=.15; nBo++; }      // vero: cammina; la testa appena girata verso i buoi
      else mBovL.setMatrixAt(nBoL++,mB2);
      var top=new THREE.Vector3(ALB*MB,(.1+HALB)*MB,0).applyEuler(new THREE.Euler(0,b.ry,0)); vB.set(b.x+top.x,-.5+top.y,b.z+top.z);
      var gio=new THREE.Vector3(0,.146,.084).applyQuaternion(qB).add(pB); d.position.copy(vB); d.lookAt(gio); d.scale.set(.006,.006,vB.distanceTo(gio)); d.updateMatrix(); mCorde.setMatrixAt(nBu-1,d.matrix); }
    if(b.mov && (C.traino||C.remi)){ var lg=piccola?2:4.2, lr=piccola?.6:1.2, ri=b.ry; eB.set(0,ri,0); qB.setFromEuler(eB); var st=new THREE.Vector3(-(piccola?LP:LC)/2*MB*.9,0,0).applyQuaternion(qB);
      pB.set(b.x+st.x,-.497,b.z+st.z); sB.set(lg,1,lr); mB2.compose(pB,qB,sB); mScie.setMatrixAt(nS++,mB2); sB.set(1,1,1); }
  });
  mCV.count=nC; mCL.count=nCL; mPV.count=nP; mPL.count=nPL; mRemi.count=nR; mBuoi.count=nBv; mBuoiL.count=nBl; mScie.count=nS; mCorde.count=nBu; mBov.count=nBo; mBovL.count=nBoL;
  [mCV,mCL,mPV,mPL,mRemi,mBuoi,mBuoiL,mScie,mCorde,mBov,mBovL].forEach(function(m){ m.visible=m.count>0; if(m.count) parziale(m.instanceMatrix,m.count*16); });
  if(nBo){ var GB=mBov.geometry.attributes; GB.fase.needsUpdate=true; GB.moto.needsUpdate=true; GB.posa.needsUpdate=true; }
  [geoBuoi,geoBuoiL].forEach(function(g){ g.attributes.fase.needsUpdate=true; g.attributes.moto.needsUpdate=true; });
  matScia.color.setScalar(1-.75*(RM.notte||0));
}
/* Il porto dell'Emporio (26 novembre 2026, sera; l'utente: «all'emporio non dovrebbero esserci navi al porto a scaricare quando era in funzione?»). Fonti lette in
   src/testi/vita-roma-fonti.md, «Il porto dell'Emporio». Scritto: l'Emporio è «the landing place and market for the merchandise that was brought up the Tiber from Ostia», con la banchina,
   «the steps and paved inclines which led down to the water to facilitate unloading» e mensole forate «for mooring rings»; dopo i grandi magazzini «largely used for unloading marble»
   (Platner e Ashby, Emporium); le banchine «did not protrude into the river» (Lanciani 1897, p. 510); i blocchi trovati alla Marmorata, squadrati o sbozzati in colonne (ivi, p. 531).
   Nel modello: chiatte ferme accostate alla banchina del monumento `emporio`, una per ogni tratto fra due scale, prua a monte, legate alla banchina con due cime; cariche di sacchi,
   di blocchi di marmo o vuote; sulla banchina accanto, blocchi e un fusto di colonna o una pila di sacchi. Quante: con la curva dei commerci, come le barche che si muovono; nessuna
   quando l'Emporio non è in uso (dal 430 nel modello, scelta già nella scheda). SCHEMA: numero, posti, carichi, cime, mucchi. Nessuno scarica: nessun testo letto descrive uomini al
   lavoro all'Emporio (i portatori sulla passerella sono descritti a Porto e a Ostia). Dopo il 271 le mura corrono dietro la banchina e nessun testo letto nomina aperture verso il fiume:
   non se ne disegnano, e la merce resta sulla banchina, fuori dal muro (come entrasse in città non si vede: limite dichiarato). */
var FERMI=[2.6,-2.6,7.8,-7.8,13,-13,18.2,-18.2], CARICHI_F=['sacchi','marmo','vuota','marmo','sacchi','vuota','marmo','sacchi'], NF=FERMI.length;      // i posti fra le scale del monumento (in unità lungo la banchina, +x verso monte), dal centro ai capi
var TIPI_F={sacchi:0, marmo:1, vuota:2}, mFermi=[[],[]];      // [vicine, lontane][tipo]
['sacchi','marmo','vuota'].forEach(function(t){ [true,false].forEach(function(v,l){ var m=new THREE.InstancedMesh(geoChiatta(v,0,t),matBarche,NF); m.count=0; m.visible=false; m.castShadow=true; m.receiveShadow=true; m.frustumCulled=false; m.userData.gruppo='vita'; RM.scene.add(m); mFermi[l].push(m); }); });
var geoMucchi=[(function(){ var B=new RM.Costruttore(); B.geo(scatM(2.6,1.1,1.6,-2.2,.55,-.2),P.marmo.clone().multiplyScalar(.93)); B.geo(scatM(2.1,.9,1.4,.6,.45,.4),P.marmo.clone().multiplyScalar(.87)); B.geo(scatM(1.6,.8,1.2,.4,1.3,.3),P.marmo);
    B.geo(gM(new THREE.CylinderGeometry(.5,.55,6,10).rotateZ(Math.PI/2).translate(.3,.52,-1.15)),P.marmo.clone().multiplyScalar(.96)); return B.geometria(); })(),      // blocchi squadrati e un fusto sbozzato a terra (Lanciani, p. 531); misure: SCHEMA
  (function(){ var B=new RM.Costruttore(), k=0; for(var i=0;i<4;i++) for(var j=0;j<2;j++){ B.geo(gM(new THREE.SphereGeometry(1,7,4).scale(.62,.36,.5).translate(-1.9+i*1.25,.34,-.5+j*1.05)),C_SACCO.clone().multiplyScalar(.85+.05*((k++)%4))); }
    for(i=0;i<3;i++) B.geo(gM(new THREE.SphereGeometry(1,7,4).scale(.62,.36,.5).translate(-1.3+i*1.25,.96,0)),C_SACCO.clone().multiplyScalar(.9)); return B.geometria(); })()];      // una pila di sacchi (SCHEMA)
var mMucchi=geoMucchi.map(function(g){ var m=new THREE.InstancedMesh(g,matBarche,NF); m.count=0; m.visible=false; m.castShadow=true; m.receiveShadow=true; m.frustumCulled=false; m.userData.gruppo='vita'; RM.scene.add(m); return m; });
var mCime=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1).translate(0,0,.5),mCorde.material,NF*2); mCime.count=0; mCime.visible=false; mCime.frustumCulled=false; mCime.userData.gruppo='vita'; RM.scene.add(mCime);
var fermi=null, nFermi=0;      // i posti provati (una volta sola) e quanti ne sono occupati quest'anno
function postiFermi(){ var m=(RM.MONUMENTI||[]).filter(function(q){ return q.id==='emporio'; })[0]; if(!m || !m.g) return [];
  var c=Math.cos(m.ry), s=Math.sin(m.ry), yQ=m.g.position.y-.25;      // la cima della banchina: il muro del monumento va da -1,75 a -0,25 sotto la sua base
  function W(lx,lz){ return [m.x+lx*c+lz*s, m.z-lx*s+lz*c]; }
  return FERMI.map(function(lx,k){ var ok=true, zM=-13.2, zB=lx<-12?-13.83:-13.48;      // 22 dicembre 2026: zM la faccia del muro (era a -14,2 fino al 27 novembre 2026), zB la chiatta accostata; dove davanti al muro c'è la banchina bassa della Marmorata (lx fra -19,6 e -12,6) sta più in fuori
    [-.95,0,.95].forEach(function(dx){ [-.25,.25].forEach(function(dz){ var p=W(lx+dx,zB+dz); if(RM.hSuolo(p[0],p[1])>-.6 || (RM.MURA && RM.distLinea(p[0],p[1],RM.MURA,true)<.5)) ok=false;
      (RM.ponti||[]).forEach(function(q){ if(Math.hypot(q.x-p[0],q.z-p[1])<4) ok=false; }); }); });      // nell'acqua, lontano da mura e ponti
    var b=W(lx,zB), q=W(lx,zM+.42);
    return {ok:ok, x:b[0], z:b[1], ry:m.ry, mx:q[0], mz:q[1], yQ:yQ, tipo:TIPI_F[CARICHI_F[k]], prua:W(lx+1.25,zM), poppa:W(lx-1.25,zM), bp:W(lx+.8,zB+.15), bq:W(lx-.8,zB+.15)}; }); }
var oF=new THREE.Object3D(), vF=new THREE.Vector3(), vG=new THREE.Vector3();
function annoFermi(anno){ if(!fermi) fermi=postiFermi(); var q=RM.statoMonumento('emporio',anno), on=q.s0==='uso' && !(q.s1!=='uso' && q.t>.5);
  var quota=Math.min(1,D.interp(D.CURVE.commerci.punti,anno)/60); nFermi=on?Math.round(NF*quota):0;      // come le barche che si muovono (quotaBarche)
  var nm=[0,0], nc=0; mMucchi.forEach(function(mm){ mm.count=0; });
  fermi.forEach(function(f,k){ f.on=k<nFermi && f.ok; if(!f.on) return;
    if(f.tipo<2){ var mm=mMucchi[f.tipo===1?0:1]; oF.position.set(f.mx,f.yQ,f.mz); oF.rotation.set(0,f.ry+(k%2?.08:-.06),0); oF.scale.setScalar(1); oF.updateMatrix(); mm.setMatrixAt(mm.count++,oF.matrix); }      // la merce sulla banchina accanto
    [[f.bp,f.prua],[f.bq,f.poppa]].forEach(function(cc){ vF.set(cc[0][0],-.43,cc[0][1]); vG.set(cc[1][0],f.yQ,cc[1][1]); oF.position.copy(vF); oF.lookAt(vG); oF.scale.set(.005,.005,vF.distanceTo(vG)); oF.updateMatrix(); mCime.setMatrixAt(nc++,oF.matrix); }); });      // due cime: dalla prua e dalla poppa a terra (gli anelli delle mensole: Platner)
  mMucchi.forEach(function(mm){ mm.visible=mm.count>0; mm.instanceMatrix.needsUpdate=true; }); mCime.count=nc; mCime.visible=nc>0; mCime.instanceMatrix.needsUpdate=true; }
function frameFermi(){ if(!fermi) return; var cam=RM.camera.position, cnt=[[0,0,0],[0,0,0]];
  fermi.forEach(function(f){ if(!f.on) return; var l=(RM.q!==0 && Math.hypot(f.x-cam.x,f.z-cam.z,-.5-cam.y)<60)?0:1, m=mFermi[l][f.tipo];
    oF.position.set(f.x,-.5,f.z); oF.rotation.set(0,f.ry,0); oF.scale.setScalar(1); oF.updateMatrix(); m.setMatrixAt(cnt[l][f.tipo]++,oF.matrix); });      // ferme: niente beccheggio, il fiume qui è calmo (SCHEMA)
  mFermi.forEach(function(L,l){ L.forEach(function(m,t){ m.count=cnt[l][t]; m.visible=m.count>0; if(m.count) parziale(m.instanceMatrix,m.count*16); }); }); }
RM.portoProva={ posti:function(){ return fermi; }, conta:function(){ return {fermi:nFermi, ok:fermi?fermi.filter(function(f){ return f.ok; }).length:0, accese:fermi?fermi.filter(function(f){ return f.on; }).length:0, mucchi:mMucchi.map(function(m){ return m.count; }), cime:mCime.count}; } };      // per le prove
RM.barcheProva={ lista:function(){ return dati.map(function(b){ return {i:b.i, x:b.x, z:b.z, ry:b.ry, tipo:b.c.tipo, corsa:b.nome, vis:b.vis, mov:b.mov, bx:b.bx, bz:b.bz, by:b.by, f:b.f}; }); },      // per le prove
  conta:function(){ return {visibili:dati.filter(function(b){ return b.vis; }).length, vere:mCV.count+mPV.count, buoi:mBuoi.count+mBuoiL.count, buoiVicini:mBuoi.count, bovari:mBov.count, bovariSagoma:mBovL.count, triBue:Math.round(geoBuoi.attributes.position.count/3/2), triBueL:Math.round(geoBuoiL.attributes.position.count/3/2)}; },
  interni:{fiume:fiume, riva:riva, normale:normale, corsia:corsia, CORSE:CORSE, uFondo:uFondo, uEmporio:uEmporio, uMilvio:uMilvio, uAurelio:uAurelio, uEmilio:uEmilio, latoEmp:latoEmp, lungo:lungoFiume, PONTI:PONTI_B} };

/* ---------- le fontane dei quartieri (27 novembre 2026) ----------
   I cataloghi del IV secolo contano i lacus, le vasche pubbliche, regione per regione: da 20 (XI) a 180 (XIV), 1.352 in tutto nel breviario (src/testi/vita-roma-fonti.md;
   src/testi/regioni-fonti.md, «Densità dei quartieri»). Qui una vasca ogni sei, all'angolo di un isolato della regione scelto dal posto, fra un lotto e l'altro: dove stessero
   e che forma avessero (una vasca di pietra di circa 2 x 1,4 m con la bocca dell'acqua, dal 4 dicembre 2026; prima 3,5 x 2) è uno schema, detto nel piede della pagina. L'acqua c'è finché il modello tiene
   in uso gli acquedotti: fino al 537, quando i Goti li tagliano (Procopio V 19); poi le vasche restano asciutte, col fondo di terra. Dal 776 il modello rimette in uso
   gli acquedotti (i restauri di Adriano I, Liber Pontificalis): l'acqua torna solo nelle vasche accanto a una casa abitata (schema). Circa 4.000 triangoli in tutto. */
var LACUS=[81,65,65,71,74,73,76,120,120,90,20,80,89,180], vasche=[];
/* Il posto (4 dicembre 2026; l'utente: «Fai un check anche sulle fontane»; riserva 530). Prima bastava che il centro stesse a più di 11 m dalla mezzeria di una via: nelle vie
   larghe 16 m la vasca finiva sul marciapiede, e niente guardava vicoli e case vicine. Ora tutta la pianta della vasca (angoli, centro, metà dei lati, con un margine di 30 cm) sta
   fuori dal nastro delle vie e dei marciapiedi (RM.campoStrade), fuori dai vicoli disegnati (suVicolo), fuori dalla casa e dalle vicine, fuori da monumenti presenti o futuri e
   lontana da fiume e mura. Si prova lo stesso angolo a distanze crescenti dal muro (SCOSTA_V), poi l'angolo dopo; se nessuno va, l'isolato dopo nell'ordine di prima.
   Niente vasche sul pendio (20 dicembre 2026, riserva 1506; l'utente, sul fianco del Campidoglio: «c'è anche una fontanella nel nulla?»). Quella vasca stava davvero all'angolo di una casa,
   ma sul lato del monte, dove il suolo sale di 50 gradi: dall'alto si vedeva sola in mezzo al pendio. Ora sotto la pianta della vasca il suolo può variare al più di 60 cm (DISL_V): oltre,
   la vasca, alta 80 cm, resta mezza sepolta da una parte e sospesa dall'altra. Il numero è una scelta di resa. */
var SCOSTA_V=[.2,.3,.42,.55], VX=.1, VZ=.07, DISL_V=.06;
function postoVasca(x,z,ry,b){ var ca=Math.cos(ry), sa=Math.sin(ry), m=.03, P=[[0,0]], a, c, hS=RM.hSuolo||RM.h, yA=1e9, yB=-1e9;
  if(vasche.some(function(v){ return Math.hypot(v.x-x,v.z-z)<.6; })) return false;      // né addosso a un'altra vasca (due case vicine possono dare lo stesso angolo)
  for(a=-1;a<=1;a++) for(c=-1;c<=1;c++) if(a||c) P.push([a*(VX+m),c*(VZ+m)]);
  for(var k=0;k<P.length;k++){ var px=x+P[k][0]*ca+P[k][1]*sa, pz=z-P[k][0]*sa+P[k][1]*ca;
    if(RM.campoStrade){ if(RM.campoStrade(px,pz).e<.02) return false; } else if(RM.distStrade(px,pz)<1.1) return false;
    if(suVicolo(px,pz,.05)!==null || fuoriAperto(px,pz)) return false;
    if(dentroBox(b,px,pz,.02) || b.vicini.some(function(v){ return dentroBox(isolati[v],px,pz,.02); })) return false;
    if(zonaFino(px,pz)!==9999) return false;
    var yS=hS(px,pz); yA=Math.min(yA,yS); yB=Math.max(yB,yS); if(yB-yA>DISL_V) return false; }
  return true; }
LACUS.forEach(function(nl,r){ var c=isolati.filter(function(b){ return b.reg===r && b.dentro && !b.via && !(b.vuoto<.45); }).map(function(b){ return [RM.grana(Math.round(b.x*4.9)+211,Math.round(b.z*6.3)-157),b]; }).sort(function(a,b){ return a[0]-b[0]; }), quante=Math.round(nl/6), k, n=0;      // 3 dicembre 2026: non all'angolo di una casa che arriva a meno di 4,5 m dal vicino (la vasca non ci sta)
  for(k=0;k<c.length && n<quante;k++){ var b=c[k][1], ca=Math.cos(b.ry), sa=Math.sin(b.ry), angoli=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]], j, s, fatto=false;      // dopo i quattro angoli, la metà di ogni lato (così il numero per regione resta quello di prima)
    for(j=0;j<8 && !fatto;j++) for(s=0;s<SCOSTA_V.length && !fatto;s++){ var lx=angoli[j][0]*(b.w/2+SCOSTA_V[s]), lz=angoli[j][1]*(b.d/2+SCOSTA_V[s]), x=b.x+lx*ca+lz*sa, z=b.z-lx*sa+lz*ca;      // l'angolo dell'isolato, fuori dai muri
      if(RM.distFiume(x,z)>12 && postoVasca(x,z,b.ry,b)){ vasche.push({x:x,z:z,y:(RM.hSuolo||RM.h)(x,z),ry:b.ry,b:b,reg:r}); n++; fatto=true; } } } });
/* 4 dicembre 2026 (l'utente: «Sugli acquedotti funzionanti fai passare l'acqua?»). La vasca era un blocco pieno alto 80 cm e lo specchio d'acqua, a 75 cm, restava chiuso dentro:
   l'acqua non si vedeva. Ora la vasca è cava (fondo di terra a 55 cm, sponde alte 80 cm e spesse 25 cm), lo specchio sta a 77 cm, quasi all'orlo (più in basso, dove una vasca
   tocca il nastro di una via, la via lo copriva). Frontinus, De aquis 103: nelle fontane
   pubbliche l'acqua deve correre «sine intermissione diebus noctibusque»; 94: l'acqua «quae ex lacu humum accidit», cioè quella che trabocca dalla vasca e cade a terra, «eam nos
   caducam vocamus»: qui un getto chiaro dalla bocca nella vasca e un velo bagnato e scuro che scende dalla sponda opposta fino a terra. Getto, velo, misure:
   uno schema (src/testi/topografia-fonti.md, «L'acqua negli acquedotti»). Un materiale coi colori per vertice, senza animazione: con le increspature (una variante dello
   shader con l'orologio del Tevere) la compilazione saliva del 14%, oltre il 10% concesso. */
/* Misure (4 dicembre 2026), dalle fotografie guardate di fontane di strada di Pompei e di Ercolano (Wikimedia Commons: «Fountain on street corner Pompeii ProWalk Tours.jpg»,
   «Fountain in Pompeii 01.jpg», «Herculaneum Cardo V fountain.jpg»; src/testi/vita-roma-fonti.md): una cassa di quattro o cinque grandi lastre, all'altezza del ginocchio
   e poco più, lunga circa una volta e mezza la larghezza, e sul lato corto un pilastrino con una testa scolpita e la bocca. Prima la vasca era di 3,6 x 2,2 m, circa il doppio
   di ciò che si vede nelle fotografie; ora 2 x 1,4 m, lastre di 20 cm, orlo a 80 cm, pilastrino di 30 x 45 cm alto 1,35 m sul lato corto. Le misure vere di Roma non si
   conoscono (nessuna fonte letta): sono prese a occhio dalle fotografie, uno schema detto nel piede. */
var geoVasca=(function(){ var B=new RM.Costruttore(), X=VX, Z=VZ, x=VX-.02, z=VZ-.02, H=.08, F=.055, T=P.travertino, k;      // una cassa aperta: 26 triangoli più la bocca, quanti la vasca piena di prima
  var fuori=[[X,Z],[-X,Z],[-X,-Z],[X,-Z]], dentro=[[x,z],[-x,z],[-x,-z],[x,-z]];
  for(k=0;k<4;k++){ var a=fuori[k], b=fuori[(k+1)%4], c=dentro[k], d=dentro[(k+1)%4];
    B.quad([b[0],0,b[1]],[a[0],0,a[1]],[a[0],H,a[1]],[b[0],H,b[1]],T);      // la sponda di fuori
    B.quad([c[0],F,c[1]],[d[0],F,d[1]],[d[0],H,d[1]],[c[0],H,c[1]],T);      // la sponda di dentro
    B.quad([a[0],H,a[1]],[c[0],H,c[1]],[d[0],H,d[1]],[b[0],H,b[1]],T); }      // l'orlo
  B.quad([x,F,z],[x,F,-z],[-x,F,-z],[-x,F,z],P.terra||P.tufo);      // il fondo
  return B.scatola(.03,.135,.045,X-.0165,0,0,T).geometria(); })();      // il pilastrino con la bocca, sul lato corto. 4 dicembre 2026, ritocco: la sua faccia di fuori stava 3 cm davanti alla sponda e le due facce quasi alla pari si contendevano i pixel (le righe e l'alone scuro dietro il pilastrino); ora sta 1,5 cm dentro la sponda e sopra l'orlo è a filo
var magliaVasche=new THREE.InstancedMesh(geoVasca,RM.matPietra(),Math.max(1,vasche.length)), matAcqua=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.08,metalness:.1,emissive:RM.col(0x0b1a20)});      // a una faccia: le lame del getto hanno le due facce nella geometria
var geoAcqua=(function(){ var P0=[], N0=[], A0=[], C0=[], TINTE=[RM.col(0x5d93a6),RM.col(0xd2e4ea),RM.col(0xe2ecec)];      // aParte: 0 lo specchio, 1 il getto (due lame incrociate), 2 la colatura che trabocca e scende fuori dalla sponda sotto la bocca
  function quad(a,b,c,d,n,k,due){ [a,b,c,a,c,d].forEach(function(p){ P0.push(p[0],p[1],p[2]); N0.push(n[0],n[1],n[2]); A0.push(k); C0.push(TINTE[k].r,TINTE[k].g,TINTE[k].b); }); if(due) quad(d,c,b,a,[-n[0],-n[1],-n[2]],k); }
  var x=VX-.02, z=VZ-.02, xb=VX-.027;      // lo specchio dentro le lastre; il getto dalla bocca del pilastrino (a 1,1 m) allo specchio
  quad([-x,.077,z],[x,.077,z],[x,.077,-z],[-x,.077,-z],[0,1,0],0);
  quad([xb,.077,0],[xb-.02,.077,0],[xb-.02,.11,0],[xb,.11,0],[0,0,-1],1,1); quad([xb-.01,.077,-.008],[xb-.01,.077,.008],[xb-.01,.11,.008],[xb-.01,.11,-.008],[-1,0,0],1,1);
  // 4 dicembre 2026, ritocco: tolto il velo che traboccava (largo 60 cm e verde scuro, da vicino sembrava una lastra); provata una colatura stretta e chiara sotto la bocca, ma i contorni la disegnavano come una riga azzurra a trattini: la sponda resta asciutta (consegna: «o si toglie»)
  var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(N0,3)); g.setAttribute('aParte',new THREE.Float32BufferAttribute(A0,1)); g.setAttribute('color',new THREE.Float32BufferAttribute(C0,3)); return g; })();
var magliaAcqua=new THREE.InstancedMesh(geoAcqua,matAcqua,Math.max(1,vasche.length)); magliaAcqua.count=0;
[magliaVasche,magliaAcqua].forEach(function(m){ m.frustumCulled=false; m.userData.gruppo='vita'; m.receiveShadow=true; RM.scene.add(m); }); magliaVasche.castShadow=true;
(function(){ var o=new THREE.Object3D(); vasche.forEach(function(v,i){ o.position.set(v.x,v.y-.01,v.z); o.rotation.set(0,v.ry,0); o.scale.setScalar(1); o.updateMatrix(); magliaVasche.setMatrixAt(i,o.matrix); }); magliaVasche.count=vasche.length; magliaVasche.instanceMatrix.needsUpdate=true; })();
function acquaVasche(anno){ var q=RM.statoMonumento?RM.statoMonumento('acquedotti',anno):null, su=q?(q.t>.5?q.s1:q.s0)==='uso':anno<537, o=new THREE.Object3D(), n=0;
  vasche.forEach(function(v){ if(!su || (anno>=537 && !(v.b.a0>.5))) return; o.position.set(v.x,v.y-.01,v.z); o.rotation.set(0,v.ry,0); o.updateMatrix(); magliaAcqua.setMatrixAt(n++,o.matrix); });
  magliaAcqua.count=n; magliaAcqua.instanceMatrix.needsUpdate=true; RM.vascheConta={vasche:vasche.length, conAcqua:n, perRegione:LACUS.map(function(l,r){ return vasche.filter(function(v){ return v.reg===r; }).length; })}; }      // per le prove

var modVita=function(anno){
  if(RM.aPezzi){ var p=modVita.anno===anno?modVita.passo:0; modVita.anno=anno;      // all'arrivo a pezzi (js/pagina.js, 28 novembre 2026): tre fotogrammi invece di uno; stessi conti, stesso ordine
    if(p===0){ modVita.passo=1; acquaVasche(anno); annoOra=anno; vestiEpoca(anno); VA=vitaAnno(anno); quotaGente=Math.min(1,D.interp(D.CURVE.popolazione.punti,anno)/900000);
      quotaBarche=Math.min(1,D.interp(D.CURVE.commerci.punti,anno)/60); epocaBarche(anno); trattoTiro(anno); annoFermi(anno); return false; }
    if(p===1){ modVita.passo=2; quotaPellegrini=D.interp(PELLEGRINI_NEL_TEMPO,anno); luoghiFonti(anno); return false; }
    modVita.anno=null; mostraForni(); vicoli(); genteCase(anno); banconiAnno(anno); return; }
  modVita.anno=null;
  acquaVasche(anno);
  annoOra=anno; vestiEpoca(anno);
  VA=vitaAnno(anno);      // assedi e città vuota (VITA_ANNI): il 546 di prima ora sta lì
  quotaGente=Math.min(1,D.interp(D.CURVE.popolazione.punti,anno)/900000);      // una figura ogni tante persone: la stessa proporzione in ogni secolo
  quotaBarche=Math.min(1,D.interp(D.CURVE.commerci.punti,anno)/60); epocaBarche(anno); trattoTiro(anno); annoFermi(anno);      // 26 novembre 2026: tolto l'aumento a 16 barche nell'846 (era per le navi saracene, che dal 23 novembre stanno in js/scene-tappe.js; le chiatte coi buoi non sono navi saracene)
  quotaPellegrini=D.interp(PELLEGRINI_NEL_TEMPO,anno);
  luoghiFonti(anno);
  mostraForni(); vicoli(); genteCase(anno); banconiAnno(anno);
};
function luoghiFonti(anno){
  LAT_TARDI=1-.75*RM.sfuma(560,640,anno);      // sulle vie lasciate si cammina sul sentiero in mezzo (js/base.js); stesso valore nei due rami di modVita
  LUOGHI.forEach(function(L){ var on=anno>=L.da && anno<L.a; if(on && L.mon){ var q=RM.statoMonumento(L.mon,anno); on=q.s0==='uso' && !(q.s1!=='uso' && q.t>.5); } L.vis=on?1:0; if(L.porto) banchiVisibili(on && !!L.ok); });
  if(Math.abs(anno-annoVie)>=2) vieDaRifare=true;
  zoneDaRifare=true; strettoie(anno);
  var bassaF=1-.42*RM.sfuma(470,720,anno); FONTI.forEach(function(f){ if(f.id){ var q=RM.statoMonumento(f.id,anno), s=f.stato||'uso'; f.vivo=(q.s0===s?1-q.t:0)+(q.s1===s?q.t:0); } else if(f.b && !f.nucleo) faiTetto(f,anno); });      // il fumo esce dal tetto, che dal V secolo si abbassa con le case
  function faiTetto(f,anno){ var b=f.b, cm=b.medP&&b.medP.case&&b.medP.case[0];      // 27 novembre 2026: sulla casa altomedievale il fumo esce dal suo tetto (alta da 5 a 10 m), non 10-17 m più in alto dove stava il tetto della casa romana
    if(f.x0==null){ f.x0=f.x; f.z0=f.z; }
    if(cm && anno>=b.medDa+1.5){ f.x=cm.x; f.z=cm.z; f.y=cm.y+cm.h+.15+(cm.dh||0); }      // la prima casa del lotto: la sua scala in altezza (o.h + 0,15) è quella di scriviMed in js/citta.js
    else { f.x=f.x0; f.z=f.z0; f.y=b.y+b.alt*(b.nasce?1:bassaF)+.15; } }
}
modVita.arrivo=0; RM.moduli.push(modVita);      // sul telefono nel viaggio fra due tappe non lavora: all'arrivo, a pezzi (js/pagina.js, 28 novembre 2026)
RM.frame.push(function(dt){
  tempo+=dt; if(!MENO_MOTO) uPasso.value=tempo;
  if(vieDaRifare){ vieDaRifare=false; scegliVie(annoOra); scegliCarri(annoOra); }
  if(zoneDaRifare){ occT=tempo; zP=null; zoneScene(false); zoneDaRifare=false; }      // le scene accese tengono libero il loro posto (e se si muovono, ogni tre secondi: a pezzi, zoneAvvia e zonePasso)
  else if(occN && tempo-occT>3){ occT=tempo; if(!zP && scenaMossa()) zoneAvvia(); }
  if(zP) zonePasso(1);
  provaLuoghi(annoOra,1.5);      // i posti liberi dei luoghi affollati, al più un millesimo e mezzo per fotogramma
  LUOGHI.forEach(function(L){ if(L.porto) banchiVisibili(L.vis && !!L.ok && !!L.banchi); });
  matGente.opacity=1-.8*RM.notte;
  if(RM.leggero){ if(gente.visible){ gente.visible=false; fumo.visible=false; figure.forEach(function(m){ m.visible=false; }); if(ombraFig) ombraFig.visible=false; if(ombraPass) ombraPass.visible=false; mCarri.visible=false; mMuli.visible=false; mLett.visible=false; rondeSpente(); } }       // regolatore al terzo grado: si rinuncia a passanti e fumo
  else { if(!gente.visible){ gente.visible=true; fumo.visible=true; }
    if(ALTERNA_V && !(RM.fluido && RM.fluido.alterna===false)){ pariV=!pariV; dtGente+=dt; if(pariV){ muoviGente(dtGente); dtGente=0; } else muoviFumo(); }
    else { muoviGente(dt); muoviFumo(); } }
  muoviBarche(dt); frameFermi();
});
/* 28 novembre 2026, notte (l'utente: «rendere più fluido tutto dal cell»): sui dispositivi al tocco i passanti e il fumo si muovono a fotogrammi alterni, ognuno trenta volte
   al secondo, i passanti col tempo di due fotogrammi: sul banco da telefono erano da 3 a 5 millesimi a fotogramma a 4x, il lavoro più grosso dei RM.frame. Un passo di
   trenta al secondo è di 5 cm per chi cammina e di meno per il fumo, che sale lento. Le barche restano a ogni fotogramma (da vicino si vedrebbero a scatti). */
var ALTERNA_V=!!RM.tocco, pariV=false, dtGente=0;
/* per le prove: ?notte=1 accende la notte all'avvio (le catture senza finestra non possono premere «Notte») */
if(/[?&]notte=1/.test(location.search)) setTimeout(function(){ var b=document.getElementById('btnNotte'); if(b && b.getAttribute('aria-pressed')!=='true') b.click(); else if(RM.applicaLuce) RM.applicaLuce(1); },1500);      // 27 novembre 2026: come il bottone, così la regia rifà anche i moduli (finestre accese di js/citta.js); prima si cambiava solo la luce
/* L'erba vera, da terra (22 dicembre 2026; l'utente: la città tarda deve sembrare «come doveva apparire ad una persona di quell'epoca»). Attorno a chi guarda da meno di 35 m d'altezza il suolo ha
   ciuffi d'erba a fili: una griglia di 14 x 14 quadri da 14 m che segue la camera, fino a 170 ciuffi per quadro, 9 fili per ciuffo (un triangolo l'uno), un solo disegno e un programma in più.
   Crescono dove lo dice il suolo: campagna, prati degli horti, città lasciata (stessa regola del colore, uErba e stato delle case), mai sulle vie, nelle case, nei monumenti in uso. Più fitti lungo
   le vie abbandonate. Specie, altezze (10-80 cm) e densità sono schema. Solo al PC, da «media» a «massima»; ?erba=no li spegne. I quadri nuovi si riempiono a pezzi, al più un millesimo e mezzo a fotogramma.
   Si disegnano solo i quadri inquadrati, compattati in testa alla lista, e lontano restano solo i ciuffi col seme più alto (si abbassano piano, senza scatti); sopra i 35 m d'altezza niente. */
(function(){
  if(!RM.VESTE || RM.telDef || RM.piccolo || /[?&]erba=no/.test(location.search) || !RM.suoloUrbe) return;
  var LQ=1.4, NQ=14, TQ=170, FILI_E=9, NI=NQ*NQ*TQ, R1=NQ*LQ/2-LQ*.6, pv=[], ix=[], i, j;
  for(i=0;i<FILI_E;i++){ pv.push(-1,0,i, 1,0,i, 0,1,i); }
  var geo=new THREE.InstancedBufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pv),3)); geo.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(pv.length),3));
  var aP=new THREE.InstancedBufferAttribute(new Float32Array(NI*4),4), aQ=new THREE.InstancedBufferAttribute(new Float32Array(NI*2),2); aP.setUsage(THREE.DynamicDrawUsage); aQ.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('aP',aP); geo.setAttribute('aQ',aQ); geo.instanceCount=NI;
  geo.instanceCount=0;
  var TP=new Float32Array(NI*4), TQU=new Float32Array(NI*2), quanti=new Uint16Array(NQ*NQ), yMed=new Float32Array(NQ*NQ), ultimi=new Uint16Array(NQ*NQ), tronco=new THREE.Frustum(), PM=new THREE.Matrix4(), palla=new THREE.Sphere(new THREE.Vector3(),LQ*.95), idx=[];      // i ciuffi di ogni quadro in memoria, in fila dal seme più alto
  function rado(d){ return 1-.72*RM.sfuma(2.2,7,d); }      // la parte dei ciuffi che resta alla distanza d: la stessa curva nello shader
  var U={uCe:{value:new THREE.Vector3()}, uR1:{value:R1}, uPx:{value:.001}, uT:RM.tempoFiume, uSec:RM.tardoU, uAlta:{value:1}};
  var mat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:0,side:THREE.DoubleSide}), A=String.fromCharCode(10);
  mat.onBeforeCompile=function(sh){ for(var k in U) sh.uniforms[k]=U[k];
    sh.vertexShader=sh.vertexShader.replace('#include <common>',['#include <common>','attribute vec4 aP; attribute vec2 aQ; uniform vec3 uCe; uniform float uR1; uniform float uPx; uniform float uT; uniform float uSec; uniform float uAlta; varying vec3 vTE;'].join(A))
      .replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.0,1.0,0.0);')
      .replace('#include <begin_vertex>',['float dE=length(aP.xz-uCe.xz); float dV=length(aP.xz-cameraPosition.xz); float raE=1.0-0.72*smoothstep(2.2,7.0,dV); float kE=(1.0-smoothstep(uR1*0.62,uR1,dE))*uAlta*smoothstep(0.0,0.1,aP.w-(1.0-raE)*1.1+0.1);',
        'float s1=fract(aP.w*17.31+position.z*0.618); float s2=fract(aP.w*91.7+position.z*0.3819); float aE=position.z*2.399+aP.w*6.283;',
        'float hE=aQ.x*(0.45+0.75*s1)*kE; float rE=0.012+aQ.x*(0.2+0.7*s2); vec2 dirE=vec2(cos(aE),sin(aE));',
        'vec3 baseE=vec3(aP.x+dirE.x*rE*0.6,aP.y-0.004,aP.z+dirE.y*rE*0.6);',
        'float dC=distance(cameraPosition,baseE); float wE=max(0.0013+0.0012*s2,dC*uPx*0.62)*step(0.001,kE); vec3 latE=normalize(cross(cameraPosition-baseE,vec3(0.0,1.0,0.0)));',
        'float veE=(sin(uT*1.7+aP.x*1.3+aP.z*0.9)+0.5*sin(uT*3.1+aP.x*3.0+s1*6.0))*0.05;',
        'vec3 transformed=baseE+latE*(position.x*wE)+position.y*vec3(dirE.x*hE*(0.25+0.65*s2)+veE*hE,hE,dirE.y*hE*(0.25+0.65*s2)+veE*hE*0.6);',
        'float secE=clamp(aQ.y+0.35*(s1-0.5),0.0,1.0); vec3 puE=mix(vec3(0.098,0.135,0.04),vec3(0.34,0.29,0.135),secE*secE*(3.0-2.0*secE)); vTE=mix(vec3(0.07,0.07,0.032),puE*(0.8+0.45*s2),0.2+0.8*position.y);'].join(A));
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+'varying vec3 vTE;').replace('#include <color_fragment>','diffuseColor.rgb=vTE;')
      .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal); vec3 geometryNormal=normal;'); };      // la normale è quella del suolo: l'erba prende la luce del prato, non fili chiari e scuri a caso
  var erba=new THREE.Mesh(geo,mat); erba.frustumCulled=false; erba.castShadow=false; erba.receiveShadow=true; erba.userData.gruppo='erba'; erba.name='erba'; erba.visible=false; erba.renderOrder=.7; RM.scene.add(erba); RM.erbaVera=erba;
  var cella=new Int32Array(NQ*NQ*2).fill(1e6), fatta=new Uint8Array(NQ*NQ), coda=[], annoE=-1, cI=1e6, cJ=1e6, ZU=[], SE=[], DIR=new THREE.Vector3();
  function caso(a,b,n){ var h=Math.imul(a*374761393+b*668265263+n*1274126177|0,1103515245); h=Math.imul(h^(h>>>13),1597334677); return ((h^(h>>>16))>>>0)/4294967296; }      // numeri dal posto: niente sequenza che sposti case o gente
  function stato(x,z){ var T=RM.statoVie.tex.value.image, B=RM.statoVie.box.value, u=Math.max(0,Math.min(T.width-1,Math.floor((x-B.x)*B.z*T.width))), v=Math.max(0,Math.min(T.height-1,Math.floor((z-B.y)*B.w*T.height))), o=(v*T.width+u)*4; return [T.data[o]/255,T.data[o+3]/255]; }
  function quanta(x,z){      // da 0 a 1: la stessa regola del colore del suolo (js/base.js, color_fragment)
    var u=RM.suoloUrbe(x,z), ur=u[0], n=u[1], s=stato(x,z), sm=RM.sfuma, t=RM.tardoU.value, cit=sm(.32-.14*t,.85-.15*t,s[1])*(1-sm(.3,.8,s[0]))*ur*(1-.8*t), g=ur*sm(.1,.5,RM.erba.value-n*.95)*(1-cit), ho=0, k, H=RM.HORTI;
    for(k=0;k<H.length;k++) ho=Math.max(ho,1-sm(H[k][2]*.7,H[k][2]*1.1,Math.hypot(x-H[k][0],z-H[k][1])));
    return Math.max(g,(1-sm(0,.3,ur))*.75,ho*.8,.05*(1-cit)); }
  function riempi(q){ var ci=cella[q*2], cj=cella[q*2+1], x0=ci*LQ, z0=cj*LQ, xm=x0+LQ/2, zm=z0+LQ/2, g=quanta(xm,zm), dv=RM.distStrade(xm,zm), vZ=ZU.filter(function(z){ return RM.dZona(z,xm,zm)<z.r+LQ; }), n, o=q*TQ, x, z, h, d, v;
    if(RM.distFiume(xm,zm)<4.5) g=0;
    var c0=0, ys=0; idx.length=0; if(g>0) for(n=0;n<TQ;n++) idx.push([caso(ci,cj,n*4+3),n]); idx.sort(function(a,b){ return b[0]-a[0]; });
    for(var m=0;m<idx.length;m++){ n=idx[m][1]; var p=(o+c0)*4;
      x=x0+caso(ci,cj,n*4)*LQ; z=z0+caso(ci,cj,n*4+1)*LQ; h=caso(ci,cj,n*4+2); v=caso(ci,cj,n*4+3); d=dv>LQ+.9?9:RM.distStrade(x,z);
      var mac=RM.rumore(x/2.3,z/2.3), folto=g*Math.max(.28,Math.min(1,(mac-.2)*2.2)); if(d<.1+.12*v || h>folto) continue;      // a macchie, non a tappeto
      var k, no=suIsolato(x,z); for(k=0;k<SE.length&&!no;k++){ var e=SE[k], ex=e[2]-e[0], ez=e[3]-e[1], et=Math.max(0,Math.min(1,((x-e[0])*ex+(z-e[1])*ez)/(ex*ex+ez*ez))); if(Math.hypot(x-e[0]-ex*et,z-e[1]-ez*et)<e[4]) no=true; }      // i vialetti tenuti puliti (RM.senzaErba, js/monumenti.js)
      for(k=0;k<vZ.length&&!no;k++) if(RM.dZona(vZ[k],x,z)<vZ[k].r+.05) no=true; if(no) continue;
      TP[p]=x; ys+=TP[p+1]=RM.hSuolo(x,z); TP[p+2]=z; TP[p+3]=v;
      TQU[(o+c0)*2]=(.02+.03*v*v+(caso(cj,ci,n)>.95?.035:0))*(.45+1.1*mac)*(d<.45?.6:1); TQU[(o+c0)*2+1]=Math.max(0,Math.min(1,.38+1.3*(RM.rumore(x/3.7+31,z/3.7)-.5)+.4*(caso(cj,ci,n+99)-.5)+.1*RM.tardoU.value)); c0++; }
    quanti[q]=c0; yMed[q]=c0?ys/c0:0;
    fatta[q]=1; }
  RM.moduli.push(function(a){ if(Math.abs(a-annoE)<.5) return; annoE=a; SE=(RM.senzaErba||[]).filter(function(e){ return RM.statoMonumento && /uso|chiuso/.test(RM.statoMonumento(e[5],a).s0||''); }); ZU=(RM.zone||[]).filter(function(q){ return q.mon && q.mon.indexOf('horti')!==0 && RM.statoMonumento && /uso|chiuso/.test(RM.statoMonumento(q.mon,a).s0||''); }); fatta.fill(0); cI=1e6; });
  function giro(tutto){ var C=RM.camera.position, T=RM.controlli.target, on=RM.q>=1 && RM.q<=3 && !RM.leggero && RM.vesteU.value>.5, y=on?C.y-RM.hSuolo(C.x,C.z):99, i, j, q, t0;
    if(y>3.5){ erba.visible=false; return; } U.uAlta.value=1-RM.sfuma(2.4,3.5,y);
    DIR.set(T.x-C.x,0,T.z-C.z); var l=DIR.length()||1, av=Math.min(l,7)/l, cx=C.x+DIR.x*av, cz=C.z+DIR.z*av; U.uCe.value.set(cx,0,cz); U.uPx.value=2*Math.tan(RM.camera.fov*Math.PI/360)/RM.altoDisegno();
    var ni=Math.floor(cx/LQ), nj=Math.floor(cz/LQ);
    if(ni!==cI || nj!==cJ){ cI=ni; cJ=nj; coda.length=0; for(i=-NQ/2;i<NQ/2;i++) for(j=-NQ/2;j<NQ/2;j++){ var a=ni+i, b=nj+j; q=((a%NQ+NQ)%NQ)*NQ+((b%NQ+NQ)%NQ); if(cella[q*2]!==a || cella[q*2+1]!==b){ cella[q*2]=a; cella[q*2+1]=b; fatta[q]=0; } if(!fatta[q]) coda.push([i*i+j*j,q]); } coda.sort(function(p,r){ return r[0]-p[0]; }); }
    var nuovi=false; if(coda.length){ nuovi=true; t0=performance.now(); do{ riempi(coda.pop()[1]); }while(coda.length && (tutto || performance.now()-t0<1.5)); }
    var K=RM.camera, tot=0, cam=false; K.updateMatrixWorld(); PM.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse); tronco.setFromProjectionMatrix(PM);
    for(q=0;q<NQ*NQ;q++){ var nq=0; if(quanti[q]&&fatta[q]){ palla.center.set((cella[q*2]+.5)*LQ,yMed[q],(cella[q*2+1]+.5)*LQ); if(tronco.intersectsSphere(palla)) nq=Math.min(quanti[q],Math.ceil(quanti[q]*Math.min(1,rado(Math.max(0,Math.hypot(palla.center.x-C.x,palla.center.z-C.z)-LQ*.75))*1.12+.06))); } if(nq>ultimi[q] || (nq===0)!==(ultimi[q]===0) || nq<ultimi[q]*.8){ ultimi[q]=nq; cam=true; } }
    if(cam||nuovi){ for(q=0;q<NQ*NQ;q++) if(ultimi[q]){ var n9=Math.min(ultimi[q],quanti[q]), o9=q*TQ; aP.array.set(TP.subarray(o9*4,(o9+n9)*4),tot*4); aQ.array.set(TQU.subarray(o9*2,(o9+n9)*2),tot*2); tot+=n9; }
      geo.instanceCount=tot; aP.updateRange.count=tot*4; aQ.updateRange.count=tot*2; aP.needsUpdate=true; aQ.needsUpdate=true; }
    erba.visible=geo.instanceCount>0; }
  RM.frame.push(function(){ giro(false); }); RM.erbaSubito=function(){ cI=1e6; giro(true); return coda.length; };      // per le prove
})();
RM.vitaProve={luoghi:LUOGHI, figure:function(){ return {pos:pos, piedi:piedi, n:NP}; }, quotaPiano:quotaPiano, ronde:RONDE, lumiRonde:lumiR, aloneRonde:aloneR, attrezziRonde:attrR, vie:vie,libero:liberoQui, suIsolato:suIsolato, ostacoli:ostacoli, occupato:occupato, carri:mCarri, muli:mMuli, lettighe:mLett, banchi:function(){ return mBanchi; },
  metti:function(quale,x,z,dir){ var best=-1, bt=0, bd=1e9; vie.forEach(function(v,k){ for(var i=0;i<v.p.length-1;i++){ var a=v.p[i], b=v.p[i+1], dx=b.x-a.x, dz=b.z-a.z, L2=dx*dx+dz*dz||1, t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/L2)), d=Math.hypot(a.x+dx*t-x,a.z+dz*t-z); if(d<bd){ bd=d; best=k; bt=i+t; } } });      // 4 dicembre 2026, per le catture: mette il primo carro libero (o la prima lettiga) sulla via più vicina al punto, fermo lì per un poco
    if(best<0) return null; if(quale==='lettiga'){ lV[0]=best; lC[0]=bt; lT[0]=0; lDir[0]=dir||1; lR[0]=6; lVira[0]=0; } else { var k=nCarCant; cV[k]=best; cC[k]=bt; cT[k]=0; cDir[k]=dir||1; cR[k]=8; cVira[k]=0; } return [best,bt,bd]; }};      // per le prove
RM.vitaConta=function(){ var c={persone:0, carri:mCarri.count, muli:mMuli.count, lettighe:mLett.count, mercato:mMerc.visible?mMerc.count:0}, k; for(k=0;k<NP;k++) if(pos[k*3+1]>-50) c.persone++;
  figure.forEach(function(m){ c.persone+=m.count; }); c.luoghi={}; LUOGHI.forEach(function(L){ if(L.vis) c.luoghi[L.id]=L.nOk||0; }); return c; };      // quante figure ci sono ora (per le prove e per il rapporto)
})();
