/* Mura Aureliane con torri e porte, acquedotti ad arcate, ponti sul Tevere, Isola Tiberina. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;
var D=window.RM_DATI, P=RM.P, PI=Math.PI, d=new THREE.Object3D();
function classe(id){ return ((D.CERTEZZA||{})[id]||['B'])[0]; }
function istanze(geo,mat,quante){ var m=new THREE.InstancedMesh(geo,mat,quante); m.castShadow=m.receiveShadow=true; m.frustumCulled=false; RM.scene.add(m); return m; }

/* ---------- mura: 271-280, rialzate da Massenzio nel 307-312, restaurate da Onorio nel 401-403 ----------
   1 dicembre 2026 (fonti in coda a src/testi/topografia-fonti.md, «Mura e porte: correzioni dalle fonti lette (1 dicembre)»). Prima il modello dava il raddoppio dell'altezza
   a Onorio. Richmond, The City Wall of Imperial Rome (1930), pp. 250-255, e Todd, The Walls of Rome (1978), pp. 46-59, lo danno a Massenzio: l'opera di Onorio alle porte,
   datata dalle iscrizioni, è «a quite different type of stone construction» e viene dopo il rialzo; tegole bollate del primo decennio del IV secolo nel rialzo a est di porta
   Ostiense; il fossato «aperuit, sed non perfecit» del Cronografo del 354; il lavoro lasciato a mezzo. Richmond stesso scrive che per il rialzo «There is no direct evidence»,
   solo «very strong presumptive proof». Dey (2011) e Colini (1944) tornano a Onorio: letti solo l'estratto gratuito di Dey e la recensione di Bruce (BMCR 2013.12.52), che
   non rispondono ai bolli; l'appendice di Dey sul problema di Massenzio non è stata letta. Il modello segue le fonti lette, e la scheda dice la divergenza. */
var mura=(function(){
  /* 3 dicembre 2026: RM.MURA è il tracciato fine, sui resti in piedi (src/roma/genera.mjs, «il tracciato fine»). I passi si contano ancora sul tracciato di prima
     (RM_TOPO.muraPassi: stessi lati, stesso numero di passi per lato, stesso ordine, perché danni, restauri e colori vanno per numero di passo) e si posano sul tracciato fine:
     gli n passi di un lato si dividono a lunghezze uguali il pezzo di tracciato fine fra le ancore dei suoi due vertici (RM_TOPO.muraAncore); ogni passo è la corda fra i suoi due capi. */
  var T0=window.RM_TOPO||{}, F=RM.MURA, AN=T0.muraAncore, passi=[], M=(T0.muraPassi&&AN)?T0.muraPassi:RM.MURA, i, a, b, L, n, k;
  var lungoF=[0]; for(i=1;i<=F.length;i++){ a=F[i-1]; b=F[i%F.length]; lungoF.push(lungoF[i-1]+Math.hypot(b[0]-a[0],b[1]-a[1])); }
  function suFine(s){ var tot=lungoF[F.length]; s=((s%tot)+tot)%tot; var lo=0, hi=F.length; while(hi-lo>1){ var m=(lo+hi)>>1; if(lungoF[m]<=s) lo=m; else hi=m; }
    var p=F[lo], q=F[(lo+1)%F.length], t=(s-lungoF[lo])/((lungoF[lo+1]-lungoF[lo])||1); return [p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t]; }
  /* I lati della cinta che attraversano il Tevere non si disegnano (25 novembre 2026): il poligono di src/roma/genera.mjs è chiuso, e due suoi lati passavano sull'acqua, sotto il ponte
     Aurelio e poco a valle del ponte di Probo, con merli e torri sul fiume. Nessuna fonte letta parla di un muro sull'acqua: al ponte Aurelio le due cinte si univano col ponte
     (Procopio, Guerra gotica I 19, 6-10); presso il ponte di Probo come si chiudesse la cinta non è detto. Il poligono resta chiuso per dire che cosa sta dentro le mura. */
  function sulFiume(j){ var p=M[j], q=M[(j+1)%M.length]; return RM.distFiume((p[0]+q[0])/2,(p[1]+q[1])/2)<2.5; }
  for(i=0;i<M.length;i++){
    if(sulFiume(i)) continue;
    a=M[i]; b=M[(i+1)%M.length]; L=Math.hypot(b[0]-a[0],b[1]-a[1]); n=Math.max(1,Math.round(L/3));      // un passo ogni 30 m circa: tante sono le torri («every 100 feet», Platner)
    if(M!==F){ var s0=AN[i], s1=i+1<M.length?AN[i+1]:AN[0]+lungoF[F.length];
      for(k=0;k<n;k++){ var pa=suFine(s0+(s1-s0)*k/n), pb=suFine(s0+(s1-s0)*(k+1)/n);
        passi.push({x:(pa[0]+pb[0])/2, z:(pa[1]+pb[1])/2, ang:Math.atan2(-(pb[1]-pa[1]),pb[0]-pa[0]), len:Math.hypot(pb[0]-pa[0],pb[1]-pa[1])}); }
      continue; }
    for(k=0;k<n;k++) passi.push({x:a[0]+(b[0]-a[0])*(k+.5)/n, z:a[1]+(b[1]-a[1])*(k+.5)/n, ang:Math.atan2(-(b[1]-a[1]),b[0]-a[0]), len:L/n});
  }
  /* La piramide di Caio Cestio (3 dicembre 2026; l'utente: «le mura aureliane dovrebbero avere nel mezzo la Piramide Cestia»). Sui resti il muro arriva da porta Ostiense contro
     la faccia nord-est e riparte dalla faccia sud-ovest (OpenStreetMap, way 1577585156 e 1005826129, che toccano la piramide, way 432946457); Richmond (1930), p. 12: la piramide
     è fra le tombe che il muro «swallowed up», e p. 220 (Porta Ostiensis West) la dà sul filo della cinta. Dentro la piramide non c'è muro: i passi si accorciano fino alle facce,
     e un passo tutto dentro non si disegna. Pianta della piramide: la stessa di js/monumenti.js (centro -36,84, 178,38; ry 1,152; lato 30,5 m). */
  (function(){ var cx=-36.84, cz=178.38, r=1.152, h=1.525+.05, c=Math.cos(r), s=Math.sin(r);
    function loc(x,z){ var dx=x-cx, dz=z-cz; return [dx*c-dz*s, dx*s+dz*c]; }      // nel quadrato della piramide: |u|,|w| < h
    passi.forEach(function(p){ var ca=Math.cos(p.ang), sa=Math.sin(p.ang), A=[p.x-ca*p.len/2, p.z+sa*p.len/2], B=[p.x+ca*p.len/2, p.z-sa*p.len/2];
      var la=loc(A[0],A[1]), lb=loc(B[0],B[1]), t0=0, t1=1, d=[lb[0]-la[0],lb[1]-la[1]], ok=true;
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(nv){ var q=nv[0]*la[0]+nv[1]*la[1]-h, v=nv[0]*d[0]+nv[1]*d[1]; if(Math.abs(v)<1e-9){ if(q>0) ok=false; return; } var t=-q/v; if(v>0) t1=Math.min(t1,t); else t0=Math.max(t0,t); });
      if(!ok||t0>=t1){ if(Math.max(Math.abs(la[0]),Math.abs(la[1]))<h+.8){ p.piramide=true; p.senzaTorre=true; } return; }      // il passo non tocca la piramide; se il suo capo «a», dove sta la torre, è a meno di 8 m da una faccia, niente torre (nei resti non ce n'è)
      var fuori=[[0,t0],[t1,1]].filter(function(q){ return q[1]-q[0]>.02; }).sort(function(u,v){ return (v[1]-v[0])-(u[1]-u[0]); })[0];
      p.piramide=true; p.senzaTorre=true;
      if(!fuori){ p.dentroPiramide=true; return; }
      var u0=fuori[0], u1=fuori[1], P0=[A[0]+(B[0]-A[0])*u0, A[1]+(B[1]-A[1])*u0], P1=[A[0]+(B[0]-A[0])*u1, A[1]+(B[1]-A[1])*u1];
      p.x=(P0[0]+P1[0])/2; p.z=(P0[1]+P1[1])/2; p.len=p.len*(u1-u0); });
  })();
  /* tratto: cortina, cammino di ronda, merli. Spessa circa 3,5 m («about 12 feet thick», Platner); alta 7 m sul terreno nella prima fase («not more than 25 feet»), poi rialzata */
  /* Le misure (4 dicembre 2026, giro 3; Richmond 1930, pp. 10, 63 e 68, e Todd 1978, pp. 29-34, frasi in src/testi/topografia-fonti.md, «Giro 3»): il muro è spesso dodici piedi
     («It is twelve feet thick», 3,66 m; prima 3,4); il muro di Aureliano è «some twenty feet high» (6,1 m fuori terra; Todd 6,5; prima 7); il rialzo è una galleria sopra il muro
     vecchio, «a sixty-foot wall on to a base designed for one not quite half as high»: Todd «oltre 15 m, in punti quasi 20», Richmond a porta Appia «fifty-eight feet six inches»
     al cammino di ronda; qui 15,5 m fuori terra (prima 12). La base dei tratti sta 3 m sotto il suolo (fondazione): HA e HR sono la cima, in unità, sopra la base. */
  var HA=.91, HR=1.85, SP=.366;
  var T=new RM.Costruttore().scatola(1,1,SP,0,0,0,P.mattone);
  /* I merli a parte (27 novembre 2026), per toglierli dove cadono e per l'ala che Belisario aggiunge nel 536: «he constructed each merlon of the battlement with a wing, adding a sort
     of flanking wall on the left side» (Procopio, Guerra gotica I 14, 15, Dewing); la nota di Dewing: a sinistra di chi difende, in pianta ┏ ┏ ┏. Chi difende guarda fuori (-z locale): la sua sinistra è -x */
  var MP=new RM.Costruttore(), MA=new RM.Costruttore();
  for(k=0;k<4;k++){ MP.scatola(.13,.14,.1,-.375+k*.25,0,-.133,P.mattone); MA.scatola(.13,.14,.1,-.375+k*.25,0,-.133,P.mattone).scatola(.025,.14,.12,-.375+k*.25-.0525,0,-.023,P.mattone); }      // i merli stanno sul filo esterno; dal giro 3 hanno la base a y 0 e la loro matrice non si allunga col muro (prima crescevano con lui: 2 m nel muro rialzato)
  /* La cornice delle torri (30 dicembre 2026): sotto un piano inclinato, sopra una fascia dritta. Con la lastra piatta la faccia di sotto, in ombra piena, disegnava un filo nero; tutta svasata non si leggeva
     più. semplice: solo il piano inclinato, per le torri lungo la cinta, che sono centinaia. La forma è uno schema */
  function cornice(B,x,z,w,dp,y,h,sp,c,semplice){
    var a=w/2, b=dp/2, A=a+sp, D=b+sp, i, j, t=y+h, g=semplice?t:y+h*.3, u=[[-1,1],[1,1],[1,-1],[-1,-1]];
    for(i=0;i<4;i++){ j=(i+1)%4; B.quad([x+u[i][0]*a,y,z+u[i][1]*b],[x+u[j][0]*a,y,z+u[j][1]*b],[x+u[j][0]*A,g,z+u[j][1]*D],[x+u[i][0]*A,g,z+u[i][1]*D],c);
      if(!semplice) B.quad([x+u[i][0]*A,g,z+u[i][1]*D],[x+u[j][0]*A,g,z+u[j][1]*D],[x+u[j][0]*A,t,z+u[j][1]*D],[x+u[i][0]*A,t,z+u[i][1]*D],c); }
    B.quad([x-A,t,z+D],[x+A,t,z+D],[x+A,t,z-D],[x-A,t,z-D],c);
  }
  function merlo(B,x0,x1,y,h,z0,z1,ala,c,l){
    var p=[[x0,z0],[x0,z1+ala]];
    if(ala) p.push([x0+l,z1+ala],[x0+l,z1]);
    p.push([x1,z1],[x1,z0]);
    var t=y+h, k;
    function v(i,a){ return [p[i][0],a,p[i][1]]; }
    for(k=0;k<p.length;k++){ var j=(k+1)%p.length; B.quad(v(k,y),v(j,y),v(j,t),v(k,t),c); }
    if(ala){
      B.quad(v(0,t),[x0,t,z1],v(4,t),v(5,t),c);
      B.quad([x0,t,z1],v(1,t),v(2,t),v(3,t),c);
    } else B.quad(v(0,t),v(1,t),v(2,t),v(3,t),c);
  }
  /* La galleria del rialzo (giro 3): «Above this point comes a gallery, or covered rampart-walk, lit by an open arcade at the back and protected in front by a thick wall,
     pierced with a varying number of loop-holes» (Richmond p. 10); «Three types of gallery were built, the first with six or seven loop-holes (one to each bay), the second
     with two (one to every other bay), the third with only one» (p. 68). Qui un tipo solo: sette arcate verso la città e sette feritoie verso fuori per tratto. Disegnata per un
     tratto di 30 m e una galleria alta 9,4 m (HR-HA), poi scalata; vani scuri sulle due facce, come le finestre delle case. Luce e altezza delle arcate sono schema. */
  var gH=HR-HA;
  function geoGalleria(nb){ var GA=new RM.Costruttore(), k; GA.infisso='no'; for(k=0;k<nb;k++){ var gx=-1.5+(k+.5)*3/nb; GA.vano(gx,.06,SP/2+.008,1,0,.27*7/nb,.62); GA.vano(gx,.3,-SP/2-.008,-1,0,.035,.22,true); } return GA.geometria(); }      // nb arcate per tratto
  RM.QUALITA.galleria=[0,0,1,1,0];      // bassa, media, alta, massima, telefono: 1 sette arcate, 0 tre (stesse luci in tutto, meno triangoli); a «media» tre, perché nell'800 i triangoli restino entro l'1,5% in più
  var detGal=RM.QUALITA.galleria[RM.q]?1:0;
  /* Il rattoppo di Belisario (547): «Gathering stones which lay close by, he threw them one on top of the other, regardless of order, without putting anything at all between the stones,
     since he had neither lime nor anything else of the sort, but caring only that the face of the masonry should be preserved, and he set a great quantity of stakes on the outside»
     (Procopio, Guerra gotica III 24, 4, Dewing). Qui pietre di colori diversi, senza merli, la cresta irregolare; i pali davanti. Pietre, cresta e pali sono uno schema */
  var TP=new RM.Costruttore().scatola(1,.88,.36,0,0,0,RM.col(0x948a7c));
  [[-.42,.06,P.selce],[-.24,.1,P.granito],[-.05,.04,P.tufo],[.14,.09,P.selce],[.33,.05,P.granito],[.45,.08,P.tufo]].forEach(function(b){ TP.scatola(.17,b[1],.3,b[0],.88,0,b[2]); });      // la cresta, a pietre di altezza diversa
  [[-.34,.08,.2,P.selce],[.02,.3,.16,P.granito],[.3,.12,.22,P.travertino],[-.16,.55,.14,P.granito],[.22,.62,.18,P.selce],[-.4,.7,.12,P.travertino]].forEach(function(b){ TP.scatola(.2,b[2],.012,b[0],b[1],-.184,b[3]); });      // pietre diverse sulla faccia esterna
  var PA=new RM.Costruttore(); for(k=0;k<9;k++) PA.scatola(.022,.17+(k%3)*.03,.022,-.45+k*.1125,0,-.42-(k%2)*.07,P.tronco);      // i pali piantati fuori
  /* torre quadrata, sporgente circa 3 m dalla cortina («project about 10 feet», Platner); la larghezza, 7,5 m, è indicativa */
  /* Le torri sporgono verso l'esterno (24 novembre 2026): prima, su 96 lati della cinta su 99, sporgevano verso la città. Il lato esterno è il -z locale dei tratti. */
  var W=new RM.Costruttore().scatola(.75,1.42,.66,0,0,-.18,P.mattone);
  cornice(W,0,-.18,.75,.66,1.41,.07,.013,P.mattone.clone().multiplyScalar(1.09),true);
  [[-.25,.075],[.25,.075],[-.25,-.435],[.25,-.435]].forEach(function(p){
    merlo(W,p[0]-.085,p[0]+.085,1.48,.105,p[1]-.06,p[1]+.06,0,P.mattone);
  });
  incasso(W,0,1.135,.51,.035,.21,P.mattone,true);
  var mat=RM.matPietra(classe('mura')), tratti, torri, merli, galleria, toppe, pali, geoMP=MP.geometria(), geoMA=MA.geometria(), PEZZI=[];      // le maglie si fanno dopo le porte (giro 3): i pezzi di cinta accanto alle porte sono istanze dei tratti

  /* ---------- le porte, una per una (28 novembre 2026) ----------
     Fino a oggi tutte le porte erano la stessa forma ripetuta (un blocco di travertino fra due torri tonde). L'utente: ogni porta riconoscibile per ciò che le fonti dicono di lei.
     Fonte: Platner e Ashby, la voce «Muri Aureliani» e le voci delle singole porte, lette il 28 novembre 2026 (frasi e tabella «fonte / modello / scarto» in
     src/testi/topografia-fonti.md, «Le porte delle mura, una per una»). Che cosa dice la fonte, in breve: le quattro porte principali, Appia, Flaminia, Ostiense e Portuense,
     avevano due fornici, le altre uno solo («The four principal gates … had double arches; while the other gates all had single arches»); Appia e Flaminia avevano fornici di
     travertino divisi da un pilone e torri semicircolari di mattone; Onorio nel 401-403 rifà porte e torri (iscrizioni sulla Portuense, la Prenestina e la Tiburtina) e dà ad
     alcune torri quadrate rivestite di marmo e un cortile. Per ogni porta le fasi sono quelle che la voce dà per lei; dove non dà la data, la scelta è detta nella scheda (SCHEDE in
     js/dati.js). Misure di fornici, cortine e torri: la fonte non ne dà, salvo per porta Maggiore e l'altezza delle torri di porta Appia (28 m); sono uno schema, detto nelle schede.
     Ogni porta ha la sua maglia per fase (al più tre), con lo stesso materiale delle mura (stesso programma della scheda grafica); se ne vede una per volta.
     Il posto (RM.portePosti) si calcola in js/monumenti.js, prima delle strade, per stringere la strada nei fornici. Locale: x lungo la cinta, -z fuori, y da 3 m sotto il suolo. */
  var posti=(RM.portePosti||[]).slice(), MURA_PR=/[?&]mura=prima/.test(location.search);
  var MAT=MURA_PR?P.mattone:P.mattone.clone().multiply(new THREE.Color(.99,.94,.91)), TRAV=P.travertino, MARMO=P.marmo, PIET=RM.col(0xb9ad98);      // MAT: il mattone della cinta (MATTONI qui sotto), già nella geometria
  /* giro 3: le tre porte senza strada aggiunte (Chiusa, Ardeatina, Ostiense Ovest) stanno dove la cinta gira, e lì la corda dei passi passa fino a 5 m dal tracciato fine:
     la porta si posa sul passo più vicino (sulla sua linea e col suo verso), se no resterebbe dietro il muro */
  posti.forEach(function(o){ if(!/^(porta(chiusa|ardeatina|ostienseovest)|posterulacasali)$/.test(o.id||'')) return; var best=null;
    passi.forEach(function(p){ var ca=Math.cos(p.ang), sa=Math.sin(p.ang), ax=p.x-ca*p.len/2, az=p.z+sa*p.len/2, dx=ca*p.len, dz=-sa*p.len, t=Math.max(.15,Math.min(.85,((o.x-ax)*dx+(o.z-az)*dz)/(p.len*p.len))), x=ax+dx*t, z=az+dz*t, d=Math.hypot(x-o.x,z-o.z);
      if(!best||d<best.d) best={d:d,x:x,z:z,ang:p.ang}; });
    if(best){ o.x=best.x; o.z=best.z; o.ang=best.ang; } });
  var areaM=0; M.forEach(function(p,i){ var q=M[(i+1)%M.length]; areaM+=p[0]*q[1]-q[0]*p[1]; });
  if(areaM<0) posti.forEach(function(o){ o.ang+=PI; });      // -z locale sempre fuori dalla città: lo dice il verso del poligono della cinta (una prova col punto fuori sbagliava a porta Portese, che sta su uno spigolo)
  /* pezzi */
  function merli(B,x0,x1,y,z,col,n){
    if(B.sagomaMura) return merliSagoma(B,x0,x1,y,z,col,n);
    n=n||Math.max(2,Math.round((x1-x0)/.25));
    var passo=(x1-x0)/n, r=Math.min(.061,passo*.25);
    for(var k=0;k<n;k++){ var x=x0+passo*(k+.5); merlo(B,x-r,x+r,y,.12,z-.05,z+.05,0,col); }
  }
  function incasso(B,x,y,z,w,h,col,feritoia){
    if(!feritoia){      // una finestra: la ghiera segue l'arco e c'è il davanzale (B.mostra, solo sul PC); gli stipiti dritti sembravano persiane
      var mp=B.mostra, fp=B.inFila; B.mostra={s:Math.min(.02,w*.22),c:col.clone().multiplyScalar(.9),q:col.clone().multiplyScalar(1.06)}; B.inFila=true;
      B.vano(x,y,-z-.005,-1,0,w,h); B.mostra=mp; B.inFila=fp; return;
    }
    var a=w/2, sp=Math.min(.023,w*.25), u=a, d=.008, c=col.clone().multiplyScalar(.79);
    B.vano(x,y,-z-.005,-1,0,w,h,true);
    B.quad([x-a,y,-z-.005],[x-u,y-.007,-z-d],[x-u,y+h,-z-d],[x-a,y+h,-z-.005],c);
    B.quad([x+a,y+h,-z-.005],[x+u,y+h,-z-d],[x+u,y-.007,-z-d],[x+a,y,-z-.005],c.clone().multiplyScalar(1.21));
    var v=u+sp*.6, yy=y-.007;
    B.quad([x-v,yy,-z-d-.008],[x-v,y,-z-.006],[x+v,y,-z-.006],[x+v,yy,-z-d-.008],col);
    B.quad([x-v,yy-.012,-z-d-.008],[x-v,yy,-z-d-.008],[x+v,yy,-z-d-.008],[x+v,yy-.012,-z-d-.008],c);
  }
  function finestre(B,x0,x1,y,h,w,n,zf,col){      // col: il muro in cui si aprono, se non è di mattone
    if(B.sagomaMura) return finestreSagoma(B,x0,x1,y,h,w,n,zf);
    for(var k=0;k<n;k++) incasso(B,x0+(x1-x0)*(k+.5)/n,y,-zf,w,h,col||MAT,false);
  }
  function tonda(B,x,r,h,col,o){
    if(B.sagomaMura) return tondaSagoma(B,x,r,h,col,o);
    o=o||{}; var zc=o.zc!=null?o.zc:-.17, y0=o.base||0, su=o.zoc?Math.max(y0,o.zoc[1]+y0):y0;
    var N=RM.telDef||RM.piccolo||MURA_PR?16:24, sp=.026, cf=col.clone().multiplyScalar(1.13);
    if(o.zoc) B.cilindro(r+.01,o.zoc[1],x,y0,zc,o.zoc[0],null,N,true);
    if(h>su) B.cilindro(r,h-su,x,su,zc,col,null,N,true);
    var ym=su+(h-su)*.62, ci=col.clone().multiplyScalar(.96);
    B.cilindro(r,.014,x,h-.049,zc,ci,r+sp,N,true).cilindro(r+sp,.035,x,h-.035,zc,cf,null,N,true).cilindro(r+sp,.02,x,h,zc,cf,r+.016,N);      // il piano inclinato chiude la fascia di sotto: aperta, dal basso si vedeva il cielo fra lei e la torre
    if(h-su>.45) B.cilindro(r,.012,x,ym-.012,zc,ci,r+.02,N,true).cilindro(r+.02,.037,x,ym,zc,cf,r+.016,N);      // il piano di sopra è orizzontale: inclinato, visto di taglio dal basso, faceva una riga chiara a tratti
    for(var k=0;k<5;k++){
      var a=PI*(1.12+k*.19);
      B.dentro(x+Math.cos(a)*(r-.044),0,zc+Math.sin(a)*(r-.044),-a-PI/2,function(C){ merlo(C,-.049,.049,h+.02,.11,-.048,.048,0,col); });
    }
    (o.fin||[]).forEach(function(y){ [-.55,0,.55].forEach(function(a){
      B.dentro(x+Math.sin(a)*(r+.004),0,zc-Math.cos(a)*(r+.004),-a,function(C){ incasso(C,0,y,0,.07,.16,col,false); });
    }); });
  }
  /* Il rivestimento di marmo dei bastioni di Onorio (30 dicembre 2026), dalla fotografia di porta San Sebastiano vista da fuori (Wikimedia Commons, «PortSSebastian(face externe).jpg», guardata da vicino):
     zoccolo di travertino, qualche tassello mancante e, solo sul bastione di DESTRA guardando da fuori (x locale negativa), una quindicina di tondi di circa 20 cm, quasi piatti, sparsi senza griglia nella parte bassa.
     I posti sono ricopiati a occhio dalla fotografia: u da sinistra a destra di chi guarda (frazione della larghezza, -0,5..0,5), y in unità. A porta Flaminia per analogia (le fonti dicono solo che i tondi c'erano). */
  var TONDI=[[-.39,.72],[-.32,.59],[-.33,.45],[-.26,.49],[-.21,.47],[-.17,.6],[-.1,.52],[-.05,.66],[.07,.53],[.11,.5],[.12,.73],[.21,.6],[.28,.54],[.41,.72],[-.39,.43]];
  var TASSELLI=[[1,-.36,.64,.026,.05],[1,.02,.47,.035,.04],[1,.27,.82,.022,.045],[-1,-.3,.78,.035,.04],[-1,.18,.56,.028,.05],[-1,.36,.98,.03,.04]];      // [bastione (1 di destra da fuori), u, y, larghezza, altezza]
  function marmoConsumato(B,x,zc,w,dp,y0,o){
    var zm=zc-dp/2-.01, c=o.zoc[0], lato=x<0?1:-1, k, i;      // zm: la faccia del marmo
    B.scatola(w+.03,.42,dp+.03,x,0,zc,TRAV);      // lo zoccolo di travertino sporge 5 cm dal marmo
    TASSELLI.forEach(function(q){ if(q[0]!==lato) return; var cx=x-q[1]*w, a=q[3]/2, y=q[2], z=zm-.004; var y1=y+q[4]*.7, y2=y+q[4]; B.quad([cx+a,y,z],[cx-a,y,z],[cx-a,y1,z],[cx+a,y1,z],c.clone().multiplyScalar(.92)).quad([cx+a,y1,z],[cx-a,y1,z],[cx-a,y2,z],[cx+a,y2,z],c.clone().multiplyScalar(.8)); });      // il fondo, e in alto la sua ombra
    if(lato<0) return;
    TONDI.forEach(function(q,j){ var bx=x-q[0]*w, by=q[1], r=.0093*(.9+.05*(j*7%5)), n=8, P0=[], P1=[];
      for(k=0;k<n;k++){ var an=k*2*PI/n; P0.push([bx+r*Math.cos(an),by+r*Math.sin(an),zm+.001]); P1.push([bx+r*.78*Math.cos(an),by+r*.78*Math.sin(an),zm-.0045]); }
      for(k=0;k<n;k++){ i=(k+1)%n; B.quad(P0[i],P0[k],P1[k],P1[i],c.clone().multiplyScalar(k>=4?.8:1)); }      // il fianco di sotto in ombra: se no un tondo così piatto non si legge
      for(k=1;k<n-1;k++) B.tri(P1[0],P1[k+1],P1[k],c.clone().multiplyScalar(1.05)); });
  }
  function quadra(B,x,w,dp,h,col,o){
    if(B.sagomaMura) return quadraSagoma(B,x,w,dp,h,col,o);
    o=o||{}; var zc=-.17-dp/2+.12, y0=o.zoc?o.zoc[1]:0, cf=col.clone().multiplyScalar(1.12);
    if(o.zoc){
      B.scatola(w+.02,y0,dp+.02,x,0,zc,o.zoc[0]);
      if(o.bugne) marmoConsumato(B,x,zc,w,dp,y0,o);
    }
    if(h>y0) B.scatola(w,h-y0,dp,x,y0,zc,col);
    cornice(B,x,zc,w,dp,h-.045,.049,.0135,cf);      // la cima 4 mm sopra il corpo: mai due facce nello stesso piano
    if(y0>.05&&h>y0+.1) cornice(B,x,zc,w+.02,dp+.02,y0-.013,.035,.008,o.zoc[0]);      // sporge 8 cm: a 2 cm dal rivestimento faceva una riga a tratti
    else if(h>1.5) cornice(B,x,zc,w,dp,h*.62,.035,.0085,cf);
    merli(B,x-w/2,x+w/2,h,zc-dp/2+.05,col,4);
    (o.fin||[]).forEach(function(y){ finestre(B,x-w*.3,x+w*.3,y,.15,.07,2,zc-dp/2); });
  }
  function cortina(B,W,H,dc,forn,col,o){
    if(B.sagomaMura) return cortinaSagoma(B,W,H,dc,forn,col,o);
    o=o||{};
    if(o.basso){ RM.muroForato(B,W,o.basso[1],dc,forn,o.basso[0],0); if(H>o.basso[1]) B.scatola(W,H-o.basso[1],dc,0,o.basso[1],0,col); }
    else RM.muroForato(B,W,H,dc,forn,col,0);
    if(o.merli!==false) merli(B,-W/2+.06,W/2-.06,H,-dc/2+.05,o.merliCol||col);
    var telef=MURA_PR||RM.telDef||RM.piccolo, sotto=o.basso?o.basso[0]:col, top=0;
    var ghiera=sotto===TRAV?TRAV.clone().lerp(RM.col(0xcfc7b6),.45):sotto===MAT?MAT.clone().multiplyScalar(1.14):sotto.clone().multiplyScalar(1.05);      // il tono della ghiera sta vicino a quello del muro (resa)
    var cg=o.basso||col===TRAV?RM.col(0xcfc7b6):MAT.clone().multiplyScalar(.8), cc=o.basso?o.basso[0]:TRAV;
    [1,-1].forEach(function(q){ B.dentro(0,0,0,q>0?0:PI,function(C){
      forn.forEach(function(f){
        if(f[3]) return;
        var a=f[1]/2, x=f[0]*q, ys=f[2]-a, gi=Math.min(.09,a*.34);
        top=Math.max(top,f[2]+gi);
        ghieraPorta(C,W,dc,forn,f,q,ghiera,Math.min(.075,a*.3));
        if(!telef) [-1,1].forEach(function(k){ C.scatola(gi*1.25,.045,.03,x+k*(a+gi*.6),ys-.045,dc/2,cc); });      // le imposte, come in rete
      });
    }); });
    if(telef) return;      // sul telefono niente cornici né imposte, come in rete
    var y1=o.basso?Math.max(o.basso[1],top+.03):top+.05; if(o.liscia) return;
    if(y1<H-.12) B.scatola(W-.01,.045,dc+.05,0,y1,0,cc);      // la cornice sopra l'arco, come in rete (schema)
    B.scatola(W-.01,.04,dc+.04,0,H-.06,0,col===TRAV?TRAV:cg);
  }
  function ghieraPorta(B,W,dc,forn,f,q,col,g){
    var x=f[0]*q, a=f[1]/2, ys=f[2]-a, sinistra=-W/2+.004, destra=W/2-.004, telef=RM.piccolo||RM.telDef;
    var citta=q>0; if(telef&&citta) return;      // -z locale è fuori dalla città: q>0 è la faccia interna, che sul telefono non ha ghiera
    forn.forEach(function(v){
      if(v===f) return;
      var d=v[0]*q-x, mezzo=x+(d+Math.sign(d)*(a-v[1]/2))/2;      // mezzeria del pilone fra i due vani, anche se hanno luci diverse
      if(d<0) sinistra=Math.max(sinistra,mezzo+.004);
      if(d>0) destra=Math.min(destra,mezzo-.004);
    });
    var N=telef?11:citta?9:15, passo=PI/N, M=telef||citta?6:8;
    var fondo=dc/2, z=fondo+.0085, zm=fondo+.0045, giunto=.0015/a, tipo=B.lt;
    var ombra=col.clone().multiplyScalar(.72), risvolto=col.clone().multiplyScalar(.85), malta=col.clone().multiplyScalar(.72);
    B.lt=.48;      // stesso materiale delle mura, senza i filari orizzontali
    function dentro(t,r,z0){ return [x-r*Math.cos(t),ys+r*Math.sin(t),z0]; }
    function fuori(t,z0,piu){ var e=a+g+(piu||0); return [Math.max(sinistra,Math.min(destra,x-e*Math.cos(t))),ys+e*Math.sin(t),z0]; }
    function aFilo(p){ return [p[0],p[1],fondo]; }
    var k, t0, t1;
    for(k=0;k<M;k++){ t0=PI*k/M; t1=PI*(k+1)/M; B.quad(dentro(t0,a*1.022,zm),dentro(t1,a*1.022,zm),fuori(t1,zm,-.001),fuori(t0,zm,-.001),malta); }      // il letto di malta che si vede nei giunti
    for(k=0;k<N;k++){
      var chiave=k===(N-1)/2, piu=chiave?.014:0;
      t0=k*passo+(k?giunto:0); t1=(k+1)*passo-(k<N-1?giunto:0);
      var p0=dentro(t0,a,z), p1=dentro(t1,a,z), e0=fuori(t0,z,piu), e1=fuori(t1,z,piu);
      B.quad(p0,p1,e1,e0,col.clone().multiplyScalar(chiave?1.07:1+.05*Math.sin(k*2.39+.4)));
      B.quad(aFilo(p0),aFilo(p1),p1,p0,ombra).quad(e0,e1,aFilo(e1),aFilo(e0),risvolto);
    }
    B.lt=tipo;
  }
  function zoccoliSoglia(B,onorio,h){      // porta Aurelia: sotto i due piloni (il passaggio resta libero) e sotto le due torri; 10 cm più larghi del muro che portano
    var w=onorio?.8:.75, dp=onorio?.5:.46, zc=-.17-dp/2+.12, col=onorio?TRAV:MAT;
    [-1,1].forEach(function(k){ B.scatola(.31,h+.004,.47,k*.355,0,0,col); B.scatola(w+.02,h+.004,dp+.02,k*.85,0,zc,col); });
  }
  /* La sagoma di riferimento mantiene la quota e gli attacchi della cinta. I rilievi della nuova maglia non entrano nel calcolo. */
  function merliSagoma(B,x0,x1,y,z,col,n){ n=n||Math.max(2,Math.round((x1-x0)/.25)); for(var k=0;k<n;k++) B.scatola(.11,.12,.1,x0+(x1-x0)*(k+.5)/n,y,z,col); }
  function finestreSagoma(B,x0,x1,y,h,w,n,zf){ B.aperture(x1,zf+.07,x0,zf+.07,n,y,h,w); }      // vani scuri sulla faccia esterna (zf), da x0 a x1
  function tondaSagoma(B,x,r,h,col,o){ o=o||{}; var zc=o.zc!=null?o.zc:-.17, y0=o.base||0;      // torre semicircolare che sporge fuori dalla cortina; o.zoc: zoccolo [colore, altezza]; o.fin: file di finestre
    if(o.zoc) B.cilindro(r+.01,o.zoc[1],x,y0,zc,o.zoc[0],null,16);
    var LT=RM.telDef||RM.piccolo||MURA_PR?16:28; B.cilindro(r,h-y0,x,y0,zc,col,null,LT).cilindro(r+.03,.05,x,h,zc,col,null,LT); if(LT>16&&!y0&&!o.zoc) B.cilindro(r+.025,.12,x,0,zc,TRAV,r+.012,LT); if(LT>16) B.cilindro(r+.018,.035,x,y0+(h-y0)*.62,zc,col,null,LT);      // 22 dicembre 2026: zoccolo e una cornice (schema)
    for(var k=0;k<5;k++){ var a=PI*(1.12+k*.19); B.scatola(.1,.12,.1,x+Math.cos(a)*(r-.04),h+.05,zc+Math.sin(a)*(r-.04),col); }
    (o.fin||[]).forEach(function(y){ [-.55,0,.55].forEach(function(a){ var ax=x+Math.sin(a)*(r+.004), az=zc-Math.cos(a)*(r+.004); B.dentro(ax,0,az,-a,function(C){ C.vano(0,y,0,1,0,.07,.16); }); }); });
  }
  function quadraSagoma(B,x,w,dp,h,col,o){ o=o||{}; var zc=-.17-dp/2+.12, y0=0;      // torre o bastione quadrato che sporge fuori; o.zoc: rivestimento in basso [colore, altezza]
    if(o.zoc){ B.scatola(w+.02,o.zoc[1],dp+.02,x,0,zc,o.zoc[0]); y0=o.zoc[1]; if(o.bugne) for(var i=0;i<3;i++) for(var j=0;j<3;j++) B.geo(new THREE.CylinderGeometry(.04,.04,.025,8).rotateX(PI/2).translate(x-w*.3+i*w*.3,.5+j*.25,zc-dp/2-.02),o.zoc[0]); }      // i tondi in rilievo sui blocchi di marmo («circular bosses», Platner e Ashby, Porta Appia e Porta Flaminia)
    if(h>y0) B.scatola(w,h-y0,dp,x,y0,zc,col);
    merliSagoma(B,x-w/2,x+w/2,h,zc-dp/2+.05,col,4);
    (o.fin||[]).forEach(function(y){ finestreSagoma(B,x-w*.3,x+w*.3,y,.15,.07,2,zc-dp/2); });
  }
  function cortinaSagoma(B,W,H,dc,forn,col,o){ o=o||{};      // il muro della porta coi fornici aperti; o.basso: [colore, altezza] la parte bassa (travertino o marmo), il resto col
    if(o.basso){ RM.muroForato(B,W,o.basso[1],dc,forn,o.basso[0],0); if(H>o.basso[1]) B.scatola(W,H-o.basso[1],dc,0,o.basso[1],0,col); }
    else RM.muroForato(B,W,H,dc,forn,col,0);
    if(o.merli!==false) merliSagoma(B,-W/2+.06,W/2-.06,H,-dc/2+.05,o.merliCol||col);
    if(MURA_PR||RM.telDef||RM.piccolo) return;
    /* 22 dicembre 2026 (rassegna dei voti): gli archi delle porte erano fori ritagliati in un muro liscio. Ora hanno l'archivolto (conci di travertino o due giri di mattoni), le imposte, una cornice dove il paramento cambia o sopra
       l'arco e una sotto i merli, sulle due facce. Cornici e archivolti ci sono sulle porte rimaste; misure e sporti qui sono schema */
    var cg=o.basso||col===TRAV?RM.col(0xcfc7b6):MAT.clone().multiplyScalar(.8), cc=o.basso?o.basso[0]:TRAV, top=0;
    [1,-1].forEach(function(q){ B.dentro(0,0,0,q>0?0:PI,function(B){ forn.forEach(function(f){ if(f[3]) return; var x=f[0]*q, a=f[1]/2, ys=f[2]-a, g=Math.min(.09,a*.34), k, M=18, z=dc/2+.006; top=Math.max(top,f[2]+g);
        for(k=0;k<M;k++){ var t0=PI*(1-k/M)-.01, t1=PI*(1-(k+1)/M)+.01, c0=Math.cos(t0), s0=Math.sin(t0), c1=Math.cos(t1), s1=Math.sin(t1), e=a+g; B.quad([x+a*c0,ys+a*s0,z],[x+a*c1,ys+a*s1,z],[x+e*c1,ys+e*s1,z],[x+e*c0,ys+e*s0,z],cg); }
        [-1,1].forEach(function(k){ B.scatola(g*1.25,.045,.03,x+k*(a+g*.6),ys-.045,dc/2,cc); }); }); }); });      // le imposte
    var y1=o.basso?Math.max(o.basso[1],top+.03):top+.05; if(o.liscia) return; if(y1<H-.12) B.scatola(W-.01,.045,dc+.05,0,y1,0,cc);
    B.scatola(W-.01,.04,dc+.04,0,H-.06,0,col===TRAV?TRAV:cg);
  }
  function muretti(B,H){ [[-2.1,-1.55],[1.55,2.1]].forEach(function(q){ B.scatola(q[1]-q[0],H,.34,(q[0]+q[1])/2,0,0,MAT); merli(B,q[0]+.06,q[1]-.06,H,-.12,MAT); }); }      // porta Maggiore: la cinta fino ai fianchi dell'arco di Claudio
  function due(l,h,p){ return [[-(l+p)/2,l,h],[(l+p)/2,l,h]]; }      // due fornici divisi da un pilone largo p
  function uno(l,h){ return [[0,l,h]]; }
  /* giro 3 ter (5 dicembre 2026): la posterula di Vigna Casali (Richmond 1930, pp. 232-233, «Postern of Vigna Casali»): «in the eleventh curtain west of Porta Appia», messa
     dentro un ingresso più antico legato a una tomba, «a beautiful door in brickwork, flanked by pilasters with caps of terra-cotta», arco di tegole e cornice di terracotta sopra;
     i costruttori delle mura la ridussero a una posterula «nine and a half feet» (2,9 m) con spalle di travertino e architrave piatto e le misero accanto una torre «based on
     the early tomb»; dietro la porta i resti della tomba, «a high structure with travertine casing and mouldings», con il muro costruito sopra. Murata «at an early date»: qui dal
     309 come porta Ostiense Ovest (scelta: Richmond lo sospetta, non lo prova). Altezze, lato della torre, misure della tomba e dell'arco sono schema */
  /* 25 dicembre 2026 (Ricerca 16-9.4, punti 2 e 3): archi di scarico di mattoni sopra l'architrave di porta Ostiense Ovest (luce 3,60 m) e di porta Ardeatina: uno molto ribassato e uno a tutto sesto, a due ricorsi di mattoni sulla faccia esterna; i raggi sono schema */
  function scarico(B,a,ys,rise,g,col){ var N=RM.telDef||RM.piccolo?10:18, k, z=-.2-.004; for(k=0;k<N;k++){ var t0=PI*(1-k/N), t1=PI*(1-(k+1)/N), c0=Math.cos(t0), s0=Math.sin(t0), c1=Math.cos(t1), s1=Math.sin(t1);
      B.quad([a*c0,ys+rise*s0,z],[a*c1,ys+rise*s1,z],[(a+g)*c1,ys+(rise+g)*s1,z],[(a+g)*c0,ys+(rise+g)*s0,z],col); } }
  function archiScarico(B,a,ys){ var c=P.mattone.clone().multiplyScalar(1.22), d=P.mattone.clone().multiplyScalar(.62); scarico(B,a,ys,.045,.04,c); scarico(B,a+.04,ys+.03,a+.04,.03,d); }
  function casali(B,H,TH,murata){ var TER=RM.col(0xa95c3c), MB=P.mattone, N=8, k, a0, a1;
    cortina(B,.62,H,.38,[[0,.29,.66,true]],MAT,{merli:false});
    B.scatola(.035,.66,.04,-.163,0,-.205,TRAV); B.scatola(.035,.66,.04,.163,0,-.205,TRAV); B.scatola(.36,.06,.045,0,.66,-.207,TRAV);      // spalle e architrave di travertino
    [-.225,.225].forEach(function(x){ B.scatola(.055,.72,.03,x,0,-.21,MB); B.scatola(.075,.03,.04,x,.72,-.212,TER); });      // i pilastri di mattone col capitello di terracotta
    for(k=0;k<N;k++){ a0=Math.PI*k/N; a1=Math.PI*(k+1)/N;      // l'arco di tegole del vecchio ingresso, sopra l'architrave
      B.quad([.2*Math.cos(a0),.75+.2*Math.sin(a0),-.211],[.25*Math.cos(a0),.75+.25*Math.sin(a0),-.211],[.25*Math.cos(a1),.75+.25*Math.sin(a1),-.211],[.2*Math.cos(a1),.75+.2*Math.sin(a1),-.211],MB); }
    B.scatola(.56,.025,.035,0,1.005,-.21,TER);      // la cornice di terracotta sopra l'arco
    quadra(B,.66,.7,.32,TH,MAT);      // la torre «based on the early tomb»
    B.scatola(.52,.78,.36,.6,0,.37,TRAV); B.scatola(.56,.035,.4,.6,.78,.37,TRAV);      // la tomba alta rivestita di travertino, dietro la porta, sotto il muro
    if(murata) B.scatola(.29,.65,.36,0,0,0,MAT);
  }
  /* fasi tipiche: Aurelio a due fornici di travertino con torri semicircolari (Appia, Flaminia; probabile per l'Ostiense; la Portuense le somigliava) */
  function aurelioDoppia(B){ cortina(B,1.45,1.3,.45,due(.38,.85,.22),MAT,{basso:[TRAV,.98]}); tonda(B,-1.02,.4,1.5,MAT); tonda(B,1.02,.4,1.5,MAT); }
  /* 24 dicembre 2026, sera: la porta di San Pietro sta a cavallo della rampa di ponte Elio, che lì passa 8 m sopra il prato (ponteElio più sotto): prima il fornice stava alla quota del prato, sepolto dalla rampa, e i merli
     spuntavano in mezzo alla strada. Ora la cortina poggia su un basamento e il fornice si apre sul piano della rampa. Altezze: schema */
  function sulPonteElio(B,H,T){ B.scatola(1.0,1.08,.45,0,0,0,MAT); B.dentro(0,.8,0,0,function(C){ cortina(C,1.0,H,.45,uno(.44,.78),MAT); }); tonda(B,-.78,.38,T,MAT); tonda(B,.78,.38,T,MAT); }
  function aurelioSemplice(B,o){ o=o||{}; cortina(B,1.0,1.3,.45,uno(.42,.85),MAT,{basso:o.trav?[TRAV,.95]:null}); tonda(B,-.78,.38,1.5,MAT); tonda(B,.78,.38,1.5,MAT);
    if(o.tre) finestre(B,-.36,.36,.98,.22,.13,3,-.225); }
  /* porta Appia sotto Onorio (402) e dopo il terremoto del 442: un fornice fra torri quadrate rivestite di marmo, sopra mattone con due file di sette archetti; le torri tonde
     di Massenzio salgono sopra i bastioni (h: la cima; fascia: le fasce di travertino della riparazione del 442) */
  function appiaOnorio(B,h,fascia){ cortina(B,1.15,2.0,.5,uno(.44,.95),MAT,{basso:[MARMO,1.25]}); finestre(B,-.5,.5,1.36,.15,.07,7,-.25); finestre(B,-.5,.5,1.65,.15,.07,7,-.25);
    [-1,1].forEach(function(k){ quadra(B,k*1.05,.95,.85,1.9,MAT,{zoc:[MARMO,1.25],bugne:true}); tonda(B,k*1.05,.44,h,MAT,{base:1.9,fin:h>2.8?[2.15,2.6]:[2.15]});
      if(fascia) [2.05,2.45,2.75].forEach(function(y){ B.cilindro(.455,.05,k*1.05,y,-.17,TRAV,null,16); }); }); }
  function corteOstiense(B){ B.dentro(0,0,1.0,0,function(C){ cortina(C,1.4,1.2,.4,due(.4,.85,.24),TRAV,{merli:false}); }); B.scatola(.3,1.2,.85,-.85,0,.6,MAT).scatola(.3,1.2,.85,.85,0,.6,MAT); }      // il cortile dietro la porta, coi due fornici di travertino affiancati (Platner e Ashby)
  /* porta Maggiore, la forma (30 dicembre 2026, parte B2; fascicolo porte37): pianta di Richmond 1930, fig. 40. L'origine è il centro dell'arco vero (scena 247,86; 11,91), x verso sud,
     z negativo verso fuori; il suolo sta a y .3. L'arco di Claudio del modello (attico, più sotto) è fondo .95: le cortine e le torri gli si chiudono contro, nessun cortile fra
     loro e l'arco (Richmond p. 212). Aureliano (271, rialzato nel 309): cortine e torre sulla tomba di mattone, la torre semicircolare; torri semicircolari ai capi (ipotesi di
     Richmond). Onorio (402): cortine di travertino con le finestrelle ad arco (4 la Prenestina, di sbieco di 10 gradi; 5 la Labicana), la cornice, il parapetto coi merli a punta
     (probabile), l'iscrizione sotto le finestre della Labicana (righe appena accennate, nessun testo); torre di mezzo in cassa di pietra; torri dei capi quadrate fino alla cima
     dell'arco di Claudio; dentro i fornici di Claudio un passaggio più basso rivestito di blocchi, col muro merlato sopra. 537: Labicana murata (forma e materiale: ipotesi).
     Altezze: stime dalle vedute. Il muro rozzo sopra la cornice e la torretta merlata delle vedute sono medievali o moderni: non si fanno. */
  function pmGiro(B,W,dc,f,col){ if(!B.sagomaMura) B.dentro(0,0,0,PI,function(C){ ghieraPorta(C,W,dc,[f],f,-1,col,.06); }); }      // la ghiera di conci, solo sulla faccia di fuori
  function pmCortina(B,x,z,ry,W,H,dc,vx,col,fn){ B.dentro(x,0,z,ry,function(C){ var f=[vx,.36,.95]; RM.muroForato(C,W,H,dc,[f],col,0);
      pmGiro(C,W,dc,f,col===TRAV?TRAV.clone().lerp(RM.col(0xcfc7b6),.45):MAT.clone().multiplyScalar(1.14)); fn(C,-dc/2); }); }
  function pmTamburo(B,x,zc,r,h){ var LT=RM.telDef||RM.piccolo||MURA_PR?8:14, cf=MAT.clone().multiplyScalar(1.13), k;      // mezza torre tonda verso fuori; dietro, fino all'arco, è piena
    function mezzo(rr,hh,y,c){ B.geo(new THREE.CylinderGeometry(rr,rr,hh,LT,1,false,PI/2,PI).translate(x,y+hh/2,zc),c); }
    mezzo(r,h,0,MAT); mezzo(r+.022,.035,h-.035,cf); if(h>1.6) mezzo(r+.015,.03,h*.62,cf);
    B.scatola(r*2-.004,h-.004,-.44-zc,x,0,(zc-.44)/2,MAT);
    for(k=0;k<5;k++){ var a=PI*(1.12+k*.19); B.dentro(x+Math.cos(a)*(r-.044),0,zc+Math.sin(a)*(r-.044),-a-PI/2,function(C){ merlo(C,-.049,.049,h,.11,-.048,.048,0,MAT); }); } }
  function pmMerliPunta(B,x0,x1,y,z){ var n=Math.max(2,Math.round((x1-x0)/.15)), tel=RM.telDef||RM.piccolo, k, x; for(k=0;k<n;k++){ x=x0+(x1-x0)*(k+.5)/n; B.scatola(.075,.085,.058,x,y,z,TRAV); if(!tel) B.cono(.053,.045,x,y+.085,z,TRAV.clone().multiplyScalar(1.06),4); } }
  function pmCima(B,W,zf,dc,col){      // la cortina di Onorio in cima: cornice sagomata, parapetto basso e merli a punta
    cornice(B,0,0,W-.02,dc,1.44,.064,.024,col.clone().multiplyScalar(1.08)); B.scatola(W-.02,.075,.055,0,1.5,zf+.036,TRAV); pmMerliPunta(B,-W/2+.04,W/2-.04,1.575,zf+.036); }
  function pmIscrizione(B,x0,x1,y0,y1,zf){ if(B.sagomaMura) return; var chiaro=TRAV.clone().multiplyScalar(1.07), riga=TRAV.clone().multiplyScalar(.72);
    function lastra(a,b,c,d,z,col){ B.quad([b,c,z],[a,c,z],[a,d,z],[b,d,z],col); }
    lastra(x0,x1,y0,y1,zf-.005,chiaro); if(RM.telDef||RM.piccolo) return;
    [[.27,.15,.23,.19,.11],[.17,.25,.12,.28,.13],[.21,.2,.3,.1,.14]].forEach(function(q,j){ var y=y1-.028-j*.031, x=x0+.02, L=x1-x0-.04; q.forEach(function(p){ lastra(x,x+L*p-.012,y,y+.012,zf-.01,riga); x+=L*p; }); }); }
  /* il muro che chiude la Labicana, rientrato di 1 m nel vano: blocchi di riuso a corsi irregolari, quasi dello stesso tono della porta (31 dicembre 2026: prima tufo arancione e lastre grigie, che da lontano sembravano un errore; nessuna fonte dà il materiale) */
  var PM_MURO=[[0,.14,'t',.13,'v',.2,'t',.16],[.14,.23,'v',.21,'t',.1,'m',.18],[.23,.36,'t',.09,'t',.22,'v',.18],[.36,.42,'m',.3,'m',.19],[.42,.55,'v',.15,'t',.19,'v',.15],[.55,.63,'t',.22,'v',.12,'t',.15],
    [.63,.75,'v',.12,'t',.14,'t',.23],[.75,.81,'m',.17,'m',.32],[.81,1.0,'t',.2,'v',.13,'t',.16]];
  function pmMurata(B){ var cv={t:TRAV.clone().lerp(P.tufo,.3).multiplyScalar(.82),v:TRAV.clone().multiplyScalar(.86),m:TRAV.clone().multiplyScalar(.74)};
    PM_MURO.forEach(function(r,j){ var x=.31, i, w; for(i=2;i<r.length;i+=2){ w=r[i+1]; B.scatola(w-.006,r[1]-r[0]-.006,.06,x+w/2,r[0],-.431+((i*3+j*5)%7)*.0012,cv[r[i]]); x+=w; } });
    B.scatola(.49,1.0,.03,.555,0,-.415,P.ombra.clone().lerp(TRAV,.45));      // il fondo dei giunti
  }      // dalla città si vede il rovescio dei blocchi, dentro il passaggio
  /* il passaggio di blocchi dentro un fornice di Claudio (cf: il centro del fornice, d: di quanto il passaggio se ne scosta, lungo la via) */
  function pmRivestito(B,cf,d){ var f=[d,.36,1.0], W=.645, dc=.665; B.dentro(cf,0,-.1325,0,function(C){
      RM.muroForato(C,W,1.25,dc,[f],TRAV,0); merli(C,-.3,.3,1.25,dc/2-.06,TRAV,3);
      if(C.sagomaMura) return;
      ghieraPorta(C,W,dc,[f],f,1,TRAV.clone().lerp(RM.col(0xcfc7b6),.45),.055);
      if(!(RM.telDef||RM.piccolo)) [-1,1].forEach(function(k){ C.scatola(.05,.82,.022,d+k*.208,0,dc/2+.008,TRAV.clone().multiplyScalar(1.07)).scatola(.075,.04,.035,d+k*.215,.78,dc/2+.01,RM.col(0xcfc7b6)); }); }); }
  function prenestinaAurelio(B,H,ht){
    pmCortina(B,-1.08,-.535,.176,.853,H,.28,.183,MAT,function(C,zf){ C.scatola(.843,.04,.31,0,H-.055,0,MAT.clone().multiplyScalar(.82)); merli(C,-.3,.42,H,zf+.05,MAT); });
    pmCortina(B,.605,-.5,0,.89,H,.12,-.095,MAT,function(C,zf){ C.scatola(.88,.04,.15,0,H-.055,0,MAT.clone().multiplyScalar(.82)); merli(C,-.4,.35,H,zf+.05,MAT); });
    pmTamburo(B,-.25,-.77,.41,ht); pmTamburo(B,-1.81,-.54,.39,ht); pmTamburo(B,1.365,-.565,.385,ht);
  }
  function prenestinaOnorio(B,murata){ var tel=RM.telDef||RM.piccolo, inf=B.infisso; B.infisso='no';      // le finestrelle sono vani nudi: senza il telaio a vetri che lo shader mette alle finestre
    pmCortina(B,-1.08,-.535,.176,.853,1.5,.28,.183,TRAV,function(C,zf){ pmCima(C,.853,zf,.28,TRAV); finestre(C,-.29,.41,1.2,.18,.078,4,zf,TRAV); });
    pmCortina(B,.605,-.5,0,.89,1.5,.12,-.095,TRAV,function(C,zf){ pmCima(C,.89,zf,.12,TRAV); finestre(C,-.415,.285,1.2,.18,.075,5,zf,TRAV); pmIscrizione(C,-.405,.265,1.04,1.16,zf); });
    /* la torre di mezzo, chiusa in una cassa di pietra */
    B.scatola(.84,.42,.76,-.25,0,-.81,TRAV).scatola(.82,1.8,.74,-.25,0,-.81,TRAV);
    cornice(B,-.25,-.81,.82,.74,1.755,.049,.02,TRAV.clone().multiplyScalar(1.1)); if(!tel) cornice(B,-.25,-.81,.82,.74,1.2,.03,.009,TRAV.clone().multiplyScalar(1.1),true);
    pmMerliPunta(B,-.65,.15,1.8,-1.14); [-.62,.12].forEach(function(x){ B.scatola(.058,.085,.075,x,1.8,-.95,TRAV).scatola(.058,.085,.075,x,1.8,-.68,TRAV); });
    /* le torri quadrate dei capi, di mattone col piano basso di pietra, fino alla cima dell'arco di Claudio */
    quadra(B,-1.83,.88,1.0,3.25,MAT,{zoc:[TRAV,1.3],fin:[1.72,2.25,2.78]}); quadra(B,1.36,.9,1.0,3.25,MAT,{zoc:[TRAV,1.3],fin:[1.72,2.25,2.78]});
    pmRivestito(B,-.71,-.09); pmRivestito(B,.71,-.11);
    if(murata) pmMurata(B);
    B.infisso=inf;
  }
  /* il cortile dietro porta Appia (giro 3; Richmond, «The Vantage-Court»): «Behind the Gate lay a walled court», del secondo periodo (Massenzio); «The walls of the court
     joined the south-west and south-east angles of the Arch», l'arco detto di Druso, «made to serve as the back gate of the court». Le misure vengono dai due capi: la faccia
     interna della porta e gli spigoli dell'arco di Druso del modello (js/mura.js, linea dell'Antoniniano: campata larga circa 12 m, 33 m dentro la porta). Altezza: schema */
  function corteAppia(B){ [[-.78,.23,-.72,2.92],[.78,.23,.52,2.92]].forEach(function(w){ var dx=w[2]-w[0], dz=w[3]-w[1], L=Math.hypot(dx,dz);
    B.dentro((w[0]+w[2])/2,0,(w[1]+w[3])/2,Math.atan2(-dz,dx),function(C){ C.scatola(L,.95,.14,0,0,0,MAT); merli(C,-L/2+.06,L/2-.06,.95,0,MAT); }); }); }
  function corteLatina(B){ B.dentro(0,0,.95,0,function(C){ cortina(C,1.0,1.25,.4,uno(.42,.85),MAT,{merli:false}); }); B.scatola(.25,1.25,.8,-.62,0,.55,MAT).scatola(.25,1.25,.8,.62,0,.55,MAT); }      // il cortile interno di porta Latina (Todd p. 52): misure schema
  function chiusaOnorio(B,murata){ var k, x;
    cortina(B,.78,1.41,.42,uno(.411,.805),TRAV,{merli:false,liscia:true}); B.scatola(.82,.04,.46,0,1.32,0,TRAV);      // la cornice che gira sui fianchi. Le quote contano i 3 m di fondazione sotto il suolo (o.y): imposta .3+.3, chiave .3+.51, finestre da .3+.79, cima .3+1.11
    if(!murata) finestre(B,-.372,.372,1.09,.12,.056,6,-.215,TRAV);
    else { for(k=0;k<6;k++){ x=-.31+.124*k; B.scatola(.056,.12,.012,x,1.09,-.212,MAT); B.scatola(.01,.07,.016,x,1.115,-.2145,P.ombra); } B.scatola(.411,.8,.36,0,0,0,PIET); } }
  var FORME={
    /* 1 dicembre 2026: le fasi seguono Richmond 1930 e Todd 1978 (src/testi/topografia-fonti.md, «Mura e porte: correzioni dalle fonti lette (1 dicembre)»): Aureliano dal 271;
       il rialzo, che Richmond e Todd danno a Massenzio, qui nel 309 per le porte rifatte allora (Appia, Asinaria, Ostiense, Latina, Pinciana, Prenestina; l'anno dentro il
       307-312 è una scelta); le altre salgono col muro. Onorio nel 402: portali di pietra a un fornice di circa 4 m ad Appia, Flaminia, Ostiense (non alla Portuense), torri
       quadre di pietra. Le fasi dal 300 in poi sono disegnate alla loro altezza: per questo le porte di Onorio che salgono di un piano (Salaria, Pinciana, Ostiense) sono più alte
       di quelle di Aureliano rialzate con le mura. */
    portaflaminia:[[0,aurelioDoppia],[402,function(B){      // Onorio: un fornice solo, un portale di pietra (Todd, «about 4 m»), fra bastioni quadrati rivestiti di blocchi di marmo presi dalle tombe, coi tondi in rilievo (come all'Appia)
      cortina(B,1.45,1.95,.45,uno(.44,.9),MAT,{basso:[TRAV,1.0]}); quadra(B,-1.17,.9,.8,2.25,MAT,{zoc:[MARMO,1.25],bugne:true}); quadra(B,1.17,.9,.8,2.25,MAT,{zoc:[MARMO,1.25],bugne:true}); }]],
      /* Tolte (1 dicembre 2026) le macerie del 791 e la porta rifatta nel 848: la vita di Adriano I (Duchesne I, p. 513) dice che la piena «portam … a fundamenta evellens» la
         portò «usque ad arcum qui vocatur Tres Falciclas», cioè fino all'arco presso San Lorenzo in Lucina, circa un chilometro: si può portar via così un battente, non un muro;
         e i piani bassi dei bastioni rivestiti di marmo erano in piedi fino al 1877, quando le torri di Aureliano furono ritrovate dentro di loro (Richmond, pp. 191-200).
         Quindi nel modello la porta resta in piedi: che la piena portasse via i battenti è una nostra lettura, detta in scheda. Leone IV nel 849 fa battenti nuovi («lignisque privalidis»). */
    portaappia:[[0,aurelioDoppia],
      [309,function(B){      // Massenzio (Richmond, Todd p. 52): due fornici, torri a fronte tonda di quattro piani, alte 24 m e profonde 13; il cortile dietro, con l'arco di Druso come ingresso: corteAppia (giro 3)
      cortina(B,1.45,2.0,.45,due(.38,.85,.22),MAT,{basso:[TRAV,.98]});
      [-1,1].forEach(function(k){ B.scatola(.88,2.7,.6,k*1.05,0,-.3,MAT); tonda(B,k*1.05,.44,2.7,MAT,{zc:-.6,fin:[1.25,1.7,2.15]}); }); corteAppia(B); }],
      [402,function(B){ appiaOnorio(B,2.7,false); corteAppia(B); }],      // Onorio: un fornice di pietra, le torri prese in basso da bastioni quadri rivestiti di marmo (Todd p. 61)
      [442,function(B){ appiaOnorio(B,3.1,true); corteAppia(B); }]],      // dopo il terremoto del 442 (Todd p. 66; Richmond: le fasce di travertino del «periodo IV»): un piano in più e fasce di travertino; i 28 m di oggi
    portaostiense:[[0,aurelioDoppia],
      [309,function(B){      // Massenzio (Todd p. 52): fronti delle torri e piani alti rifatti, dentro un cortile con due passaggi; fuori ancora i due fornici
      cortina(B,1.45,1.95,.45,due(.38,.85,.22),MAT,{basso:[TRAV,.98]}); tonda(B,-1.15,.46,2.2,MAT); tonda(B,1.15,.46,2.2,MAT); corteOstiense(B); }],
      [402,function(B){      // Onorio (Todd p. 61): fuori un fornice solo di travertino, con una cortina molto larga fra torri semicircolari rivestite e alzate di un piano; dentro il cortile di prima
      cortina(B,1.7,1.95,.45,uno(.5,.9),MAT,{basso:[TRAV,1.0]}); tonda(B,-1.28,.48,2.55,MAT,{zoc:[TRAV,.9]}); tonda(B,1.28,.48,2.55,MAT,{zoc:[TRAV,.9]}); corteOstiense(B); }]],
    portaaurelia:[[0,function(B){ cortina(B,1.0,1.3,.45,uno(.42,.85),MAT); quadra(B,-.85,.75,.46,1.42,MAT); quadra(B,.85,.75,.46,1.42,MAT); }],      // Todd p. 44: un fornice fra torri quadre di mattone come quelle del muro (1 dicembre 2026: prima torri tonde)
      [402,function(B){ cortina(B,1.0,1.95,.45,uno(.42,.85),TRAV); quadra(B,-.85,.8,.5,2.25,MAT,{zoc:[TRAV,1.0]}); quadra(B,.85,.8,.5,2.25,MAT,{zoc:[TRAV,1.0]}); }]],      // Richmond p. 222: la porta di fuori «would appear» del terzo periodo, «with a stone curtain and Square towers», un solo arco; il cortile interno forse di Paolo III: non c'è
    portasanpietro:[[0,function(B){ sulPonteElio(B,1.02,2.0); }],[402,function(B){ sulPonteElio(B,1.3,2.35); }]],      // la forma non è nota: lo schema comune delle porte di Aureliano, detto in scheda
    portatiburtina:[[0,function(B){ tonda(B,-1.85,.4,1.5,MAT); tonda(B,1.85,.4,1.5,MAT); }],      // Aureliano affianca con due torri l'arco di Augusto dei tre acquedotti (l'arco lo disegna l'acquedotto, più sotto)
      [402,function(B){      // Onorio: l'arco esterno di pietra con l'iscrizione, l'arco interno di pietra (il cortile), forse le grandi torri quadrate fuori
      B.dentro(0,0,-.7,0,function(C){ cortina(C,1.5,1.7,.4,uno(.4,.9),TRAV);      /* 1 dicembre 2026: fornice largo 4 m (Todd p. 61, «stretta a 4 m»; prima 5) */ C.scatola(1.1,.14,.02,0,1.15,-.21,MARMO); });
      B.dentro(0,0,.85,0,function(C){ cortina(C,1.3,1.3,.4,uno(.5,.9),TRAV,{merli:false}); }); B.scatola(.25,1.3,1.2,-.66,0,.2,MAT).scatola(.25,1.3,1.2,.66,0,.2,MAT);
      quadra(B,-1.85,.95,1.1,2.05,MAT); quadra(B,1.85,.95,1.1,2.05,MAT); }]],
    /* porta Maggiore (Richmond pp. 205-216 e Todd p. 40): Aureliano costruisce la torre tonda sulla tomba di Eurisace; le torri quadrate dei capi sono di Onorio per Richmond («no
       doubt») e per Platner e Ashby, «most probably» del IV secolo per Todd: qui dal 402 (30 dicembre 2026). La Labicana è murata «not very long after Honorius' day» (Richmond,
       che propone l'assedio gotico: qui il 537, scelta). La forma sta in prenestinaAurelio e prenestinaOnorio, qui sopra. */
    portaprenestina:[[0,function(B){ muretti(B,1); prenestinaAurelio(B,1.2,1.5); }],
      [309,function(B){ muretti(B,1.5); prenestinaAurelio(B,1.5,1.85); }],
      [402,function(B){ muretti(B,1.5); prenestinaOnorio(B,false); }],
      [537,function(B){ muretti(B,1.5); prenestinaOnorio(B,true); }]],
    portanomentana:[[0,function(B){ cortina(B,1.0,1.3,.45,uno(.42,.85),MAT); tonda(B,-.78,.38,1.5,MAT); finestre(B,-.36,.36,.98,.22,.13,3,-.225); B.scatola(.8,.55,.7,-.78,0,-.3,MAT); B.scatola(.8,.55,.7,.78,0,-.3,TRAV); }],      // la torre di sinistra, di Aureliano, sulla tomba quadrata di mattone; a destra la tomba di Q. Haterius ancora scoperta: la torre che la copre è di Onorio (Platner e Ashby, Sepulcra; 29 novembre 2026: prima stava già dal 271). Se prima del 402 a destra ci fosse un'altra torre la fonte non lo dice: qui non c'è (schema). Tre finestre sopra il fornice, per analogia con la Salaria
      [402,function(B){ cortina(B,1.0,1.95,.45,uno(.42,.85),MAT); finestre(B,-.36,.36,.98,.22,.13,3,-.225); tonda(B,-.78,.38,2.25,MAT); tonda(B,.78,.38,2.25,MAT); B.scatola(.8,.55,.7,-.78,0,-.3,MAT); B.scatola(.8,.55,.7,.78,0,-.3,TRAV); }]],      // mai rivestita di pietra (Todd p. 62); dal 307-312 sale col muro, nel 402 la torre di Onorio sulla tomba di Haterio (Platner e Ashby)
    portalatina:[[0,function(B){ aurelioSemplice(B); }],
      [309,function(B){ cortina(B,1.0,1.95,.45,uno(.42,.85),MAT); tonda(B,-.85,.38,1.9,MAT); tonda(B,.85,.38,1.9,MAT); corteLatina(B); }],      // Massenzio (Todd p. 52): un cortile interno; fuori la porta sale col muro
      [402,function(B){      // Onorio: fornice di blocchi irregolari di travertino, cinque finestre e una sesta di mattone, merli di pietra; torri semicircolari che non superano la cortina (in parte lasciate a mezzo: Todd p. 63)
      cortina(B,1.15,1.95,.45,uno(.42,.98),TRAV,{merliCol:TRAV}); finestre(B,-.5,.3,1.25,.2,.08,5,-.225,TRAV); if(B.sagomaMura) finestre(B,.38,.5,1.25,.2,.08,1,-.225); B.scatola(.2,.32,.02,.44,1.2,-.23,MAT);      // l'arco più alto che largo, come nella fotografia di oggi (Wikimedia Commons, «Porta Latina de Rome»); 1 dicembre 2026: le finestre erano spente da un commento a metà riga
      tonda(B,-.85,.38,1.9,MAT); tonda(B,.85,.38,1.9,MAT); corteLatina(B); }]],
    portaportuense:[[0,aurelioDoppia],[402,function(B){ cortina(B,1.45,1.95,.45,due(.38,.85,.22),MAT,{basso:[TRAV,.98]}); tonda(B,-1.02,.4,2.25,MAT); tonda(B,1.02,.4,2.25,MAT); B.scatola(.9,.12,.02,0,1.05,-.23,MARMO); }]],      // due fornici anche dopo Onorio (Todd p. 61) e torri semicircolari; nel 403 l'iscrizione di Onorio
    portasettimiana:[[0,function(B){ cortina(B,.65,1.15,.4,uno(.32,.7),MAT); }],[402,function(B){ cortina(B,.65,1.65,.4,uno(.32,.7),MAT); }]],      // forse solo una posterula: nessuna torre (schema)
    portasalaria:[[0,function(B){ aurelioSemplice(B,{trav:true,tre:true}); B.scatola(.8,.5,.7,.78,0,-.3,MARMO); }],      // fornice di pietra, torri semicircolari di mattone; sotto la torre est la tomba di Q. Sulpicio Massimo
      [402,function(B){ cortina(B,1.0,1.95,.45,uno(.42,.85),MAT,{basso:[TRAV,.95]}); finestre(B,-.4,.4,1.15,.3,.1,4,-.225); tonda(B,-.78,.38,2.45,MAT); tonda(B,.78,.38,2.45,MAT); B.scatola(.8,.5,.7,.78,0,-.3,MARMO); }]],      // un'arcata di mattone sopra il fornice; Onorio non la riveste di pietra e la alza di un piano (Todd p. 62)
    /* porta Asinaria (1 dicembre 2026): sotto Aureliano una posterula larga 4,5 m fra due torri quadre del muro (Todd p. 37; i 30 m fra le torri qui sono 26 da centro a centro);
       Massenzio aggiunge alle due torri le grandi torri a fronte tonda di quattro piani, alte 18,5 m (Todd p. 52; Richmond: «two ordinary wall-towers were converted»). Todd p. 64
       la dice murata da Onorio «never to be reopened», ma a p. 67 scrive che Totila entrò di lì nel 546, come dice Procopio: il modello la tiene aperta, con Procopio. */
    portaasinaria:[[0,function(B){ cortina(B,2.64,1.0,.4,uno(.45,.62),MAT); quadra(B,-1.32,.75,.46,1.42,MAT); quadra(B,1.32,.75,.46,1.42,MAT); }],
      [309,function(B){      // due lunghi bastioni a fronte semicircolare con tre file di finestre, affiancati da torri quadrate delle scale; sopra il fornice la camera con due file di finestre
      cortina(B,1.0,2.05,.45,uno(.42,.85),MAT); finestre(B,-.4,.4,1.3,.15,.08,4,-.225); finestre(B,-.4,.4,1.62,.15,.08,4,-.225);
      [-1,1].forEach(function(k){ B.scatola(.62,2.2,.6,k*.84,0,-.3,MAT); tonda(B,k*.84,.31,2.2,MAT,{zc:-.6,fin:[1.05,1.45,1.85]}); quadra(B,k*1.32,.4,.55,2.35,MAT); }); }]],
    portapinciana:[[0,function(B){ cortina(B,.55,1.05,.38,uno(.3,.6),MAT,{merli:false}); }],      // in origine una posterula
      [309,function(B,o){ var w=Math.cos(o.ang)>0?-1:1; cortina(B,.55,1.5,.38,uno(.3,.6),MAT); tonda(B,w*.62,.36,1.95,MAT); }],      // Massenzio: una torre tonda a ovest (Todd p. 52); la posterula sale col muro
      [402,function(B){ cortina(B,.9,1.95,.42,uno(.4,.8),MAT,{basso:[TRAV,.9]}); tonda(B,-.7,.36,2.4,MAT); tonda(B,.7,.36,2.4,MAT); }],      // Onorio ne fa una porta: arco di travertino, a destra la torre quadrata resa semicircolare, a sinistra una torre tonda (Platner e Ashby); alzata di un piano (Todd p. 62)
      [810,function(B){ cortina(B,.9,1.95,.42,uno(.4,.8),MAT,{basso:[TRAV,.9]}); B.scatola(.4,.82,.36,0,0,0,PIET); tonda(B,-.7,.36,2.4,MAT); tonda(B,.7,.36,2.4,MAT); }]],      // chiusa nel IX secolo: 810 è una scelta
    portametronia:[[0,function(B){ cortina(B,.5,1.0,.38,uno(.28,.6),MAT,{merli:false}); }],[402,function(B){ cortina(B,.5,1.5,.38,uno(.28,.6),MAT,{merli:false}); }]],      // 23 dicembre 2026 (Ricerca 15, Richmond 1930): arco semplice di MATTONI in una cortina fra due torri della cinta (prima uno zoccolo di travertino, senza fonte); luce e altezza non trovate: schema
    /* giro 3 (4 dicembre 2026), Richmond 1930, capitoli sulle porte. Porta Chiusa: la porta più antica è sparita; quella che resta «is of Honorian type», tutta di travertino, arco
       di 13 piedi e 6 pollici (4,1 m), «six blocked windows» sopra, una cornice in cima, «a little higher than the Wall»; murata in un anno ignoto (Todd la dice murata da Onorio;
       Richmond la dice fatta allora per molto traffico: qui aperta dal 402, murata dal 600, scelta: l'elenco di Einsiedeln non la nomina). Prima del 402 una posterula (schema). */
    portachiusa:[[0,function(B){ cortina(B,.55,1.05,.38,uno(.3,.62),MAT,{merli:false,basso:[TRAV,.66]}); }],
      [309,function(B){ cortina(B,.55,1.5,.38,uno(.3,.62),MAT,{merli:false,basso:[TRAV,.66]}); }],
      [402,function(B){ chiusaOnorio(B,false); }],      // 25 dicembre 2026 (Ricerca 16-9.4 punto 1, fotografia raddrizzata sulla luce di Richmond): larga 7,8 m, alta circa 11 m senza merli, luce 4,11, sei finestrelle ad arco di 0,56 x 1,2 m alte da 7,9 a 9,1 m, una ogni 1,24 m; la cornice gira sui fianchi, un ricorso liscio in cima, né merli né torri tonde; l'altezza dei piedritti è un'ipotesi
      [600,function(B){ chiusaOnorio(B,true); }]],      // dal 600 il fornice è murato e le finestre sono tappate di mattoni con una feritoia
    /* Porta Ardeatina: sparita nel 1534 sotto il bastione del Sangallo; «not likely to have been wide», stipiti di travertino, «set between two normally placed Wall-towers»;
       «At an early but unknown date in its history the Gate was blocked»: qui dal 402, scelta. Larghezza e altezza: schema */
    portaardeatina:[[0,function(B){ cortina(B,.55,1.05,.38,uno(.3,.62),MAT,{merli:false,basso:[TRAV,.66]}); archiScarico(B,.2,.7); }],
      [309,function(B){ cortina(B,.55,1.5,.38,uno(.3,.62),MAT,{merli:false,basso:[TRAV,.66]}); archiScarico(B,.2,.7); }],
      [402,function(B){ cortina(B,.55,1.5,.38,uno(.3,.62),MAT,{merli:false,basso:[TRAV,.66]}); B.scatola(.3,.61,.34,0,0,0,PIET); archiScarico(B,.2,.7); }]],
    /* Porta Ostiense Ovest (Richmond, «Porta Ostiensis West»): «a small postern», luce di 3,60 m (Lanciani), spalle di travertino, «The Gate itself was recessed and the
       architraves were moulded»; murata «by a wall more than two metres thick» con mattoni bollati dopo il 307: «assigning it to the time of Maxentius». Qui murata dal 309 */
    portaostienseovest:[[0,function(B){ cortina(B,.6,1.05,.4,uno(.36,.62),MAT,{merli:false,basso:[TRAV,.7]}); B.scatola(.5,.06,.04,0,.64,-.2,TRAV); B.scatola(.04,.62,.04,-.2,0,-.2,TRAV); B.scatola(.04,.62,.04,.2,0,-.2,TRAV); archiScarico(B,.22,.7); }],
      [309,function(B){ cortina(B,.6,1.5,.4,uno(.36,.62),MAT,{merli:false,basso:[TRAV,.7]}); B.scatola(.5,.06,.04,0,.64,-.2,TRAV); B.scatola(.36,.61,.38,0,0,0,MAT); archiScarico(B,.22,.7); }]],
    posterulacasali:[[0,function(B){ casali(B,1.05,1.35,false); }],[309,function(B){ casali(B,1.5,1.8,true); }]]      // giro 3 ter: la posterula di Vigna Casali (casali(), qui sopra)
  };
  /* Solo lettura (4 dicembre 2026, per js/vita.js: carri, muli e lettighe passano nel centro di un fornice, non nel pilone): le fasi di FORME qui sopra con due fornici affiancati.
     [dal, al, distanza del centro di ogni fornice dall'asse, z del muro nella porta (0 la cortina di fuori; 1,0 il cortile dell'Ostiense), da dove e fin dove si scostano lungo la via (unità)].
     Numeri presi dalle stesse chiamate di FORME: due(.38,.85,.22) dà ±.30, il cortile dell'Ostiense due(.4,.85,.24) dà ±.32. Chi cambia FORME aggiorni anche questa tabella. */
  RM.porteFornici={portaflaminia:[[271,402,.30,0,.5,1.8]], portaappia:[[271,402,.30,0,.5,1.8]], portaostiense:[[271,402,.30,0,.35,.9],[309,1e5,.32,1.0,.35,.9]], portaportuense:[[271,1e5,.30,0,.5,1.8]]};
  /* le porte senza strada sono vani chiusi da un muro pieno dietro (dentro non c'è via): un fondo scuro nel fornice */
  /* Il muro della cinta passava sopra il fornice: i tratti (passi) sono scatole che attraversano la porta. Ora i passi che toccano una porta non si disegnano (p.taglio) e la porta
     porta con sé i pezzi di muro che mancano fra lei e il passo dopo, merlati, alti quanto la cinta della sua fase; le torri dei passi che cadono sulla porta non si disegnano. */
  /* 5 dicembre 2026 (archi da vicino, parte 0): le porte senza via che hanno un tratto d'accesso da dentro (ACCESSI in js/citta.js) non hanno più il riquadro scuro nel fornice, che da dentro lo chiudeva (porta Metronia a 15 m: l'apertura non si vedeva) */
  var TRATTO_DENTRO={portametronia:1, portachiusa:1, portaostienseovest:1, portapinciana:1};
  passi.forEach(function(p){ p.taglio=false; p.senzaTorre=!!p.piramide; if(p.dentroPiramide) p.taglio=true; });      // 3 dicembre 2026: il passo tutto dentro la piramide di Cestio non si disegna (come quello di una porta); accanto alla piramide niente torri
  posti.forEach(function(o,j){
    var f=FORME[o.id]||[[0,function(B){ aurelioSemplice(B); }]], hs=RM.hSuolo||RM.h, c=Math.cos(o.ang), s=Math.sin(o.ang), lo=1e9, hi=-1e9, bx=new THREE.Box3(), v3=new THREE.Vector3();
    o.fasi=[];
    function costruisci(fa,sagoma){ var B=new RM.Costruttore(); B.sagomaMura=sagoma; fa[1](B,o); if(o.senzaStrada && !TRATTO_DENTRO[o.id]) B.scatola(.36,.8,.04,0,0,.12,P.ombra); return B; }
    var BB=f.map(function(fa){ return costruisci(fa,true); });      // TRATTO_DENTRO: si veda qui sopra
    var s0=1e9, s1=-1e9, sp=[], w0=1e9, w1=-1e9;      // quanto la porta occupa lungo la cinta (i punti a meno di 60 cm dalla linea del muro): in tutte le fasi (s0, s1) e fase per fase (sp, col suo spessore)
    BB.forEach(function(B){ var a0=1e9, a1=-1e9, z0=1e9, z1=-1e9; for(var q=0;q<B.pos.length;q+=3){ v3.set(B.pos[q],B.pos[q+1],B.pos[q+2]); bx.expandByPoint(v3); if(Math.abs(v3.z)<.6){ a0=Math.min(a0,v3.x); a1=Math.max(a1,v3.x); } if(v3.y>.05){ z0=Math.min(z0,v3.z); z1=Math.max(z1,v3.z); } }
      if(o.id==='portaprenestina'||o.id==='portatiburtina'){ var mz=o.id==='portaprenestina'?1.6:1.5; a0=Math.min(a0,-mz); a1=Math.max(a1,mz); }      // l'arco dell'acquedotto: porta Maggiore 32 m, Tiburtina 30 m
      if(a0>a1){ if(sp.length){ a0=sp[sp.length-1][0]; a1=sp[sp.length-1][1]; } else { a0=0; a1=0; } }      // una fase vuota: il varco resta largo quanto la porta di prima
      if(z0>z1){ z0=-.6; z1=.6; } z0=Math.min(z0,-.17); z1=Math.max(z1,.17);
      if(o.id==='portaprenestina'){ z0=Math.min(z0,-.4); z1=Math.max(z1,.4); }      // 30 dicembre 2026: la cinta corre a 1,4 m dall'asse, dentro lo spessore dell'arco; con z1 = .17 il taglio (che si restringe di 8 cm) non la toglieva e murava i due fornici
      if(o.id==='portametronia'){ z0=Math.min(z0,-.6); z1=Math.max(z1,.6); }      // 5 dicembre 2026 (archi da vicino, parte 0): qui il tracciato fine della cinta torna su sé stesso (punti 130-133 di RM_TOPO.mura) e due tratti passano 4 m fuori e 4 m dentro la porta, chiudendo il fornice: si tagliano anche loro nel varco
      sp.push([a0,a1,z0,z1]); s0=Math.min(s0,a0); s1=Math.max(s1,a1); w0=Math.min(w0,z0); w1=Math.max(w1,z1); });
    /* 3 dicembre 2026, correzione: i pezzi di muro seguono il tratto (passo) che sostituiscono, non l'asse della porta. Dove la porta sta di sbieco sul muro (porte su un angolo
       della cinta o girate perché la strada entri nel fornice: Aurelia, Settimiana) un pezzo diritto lungo l'asse della porta lasciava un buco fra porta e muro e sporgeva dalla cinta.
       Ogni passo che entra nell'ingombro della porta è tagliato; di lui resta, fase per fase, ciò che sta fuori dal rettangolo della porta di quella fase (taglio di Liang e Barsky,
       come per la piramide), un poco dentro la porta perché non resti una fessura. */
    function inPorta(p){ var ca=Math.cos(p.ang), sa=Math.sin(p.ang), A=[p.x-ca*p.len/2, p.z+sa*p.len/2], Bp=[p.x+ca*p.len/2, p.z-sa*p.len/2];
      function lc(q){ var dx=q[0]-o.x, dz=q[1]-o.z; return [dx*c-dz*s, dx*s+dz*c]; } return [lc(A),lc(Bp)]; }
    function dentro(la,lb,r,m){ var t0=0, t1=1, d=[lb[0]-la[0],lb[1]-la[1]], ok=true;      // l'intervallo del passo (0..1) dentro il rettangolo r ristretto di m
      [[1,0,r[1]-m],[-1,0,-(r[0]+m)],[0,1,r[3]-m],[0,-1,-(r[2]+m)]].forEach(function(nv){ var q=nv[0]*la[0]+nv[1]*la[1]-nv[2], v=nv[0]*d[0]+nv[1]*d[1]; if(Math.abs(v)<1e-9){ if(q>0) ok=false; return; } var t=-q/v; if(v>0) t1=Math.min(t1,t); else t0=Math.max(t0,t); });
      return ok&&t0<t1?[t0,t1]:null; }
    var tagliati=[], tutta=[s0,s1,w0,w1];
    passi.forEach(function(p,jp){ if(p.dentroPiramide) return; var e=inPorta(p), la=e[0], lb=e[1];
      if(!dentro(la,lb,tutta,-.02)) return;
      p.taglio=true; if(la[0]>s0-.35&&la[0]<s1+.35&&la[1]>w0-.35&&la[1]<w1+.35) p.senzaTorre=true;      // la torre del passo sta al suo capo «a»
      tagliati.push([la,lb,jp]); });
    /* i pezzi di muro di ogni fase: il tratto tagliato meno ciò che la porta di quella fase occupa (una posterula è più stretta della porta che ne fa Onorio) */
    var pezziF=sp.map(function(r){ var L=[]; tagliati.forEach(function(t){ var la=t[0], lb=t[1], i=dentro(la,lb,r,.08), iv=i?[[0,i[0]],[i[1],1]]:[[0,1]];
      iv.forEach(function(q){ if(q[1]-q[0]<.005) return; var sg=[[la[0]+(lb[0]-la[0])*q[0], la[1]+(lb[1]-la[1])*q[0]],[la[0]+(lb[0]-la[0])*q[1], la[1]+(lb[1]-la[1])*q[1]]]; sg.j=t[2]; L.push(sg); }); }); return L; });
    /* la base: il punto più basso del suolo disegnato sotto la porta (tutte le fasi, senza i pezzi di muro), meno i 3 m di fondazione; così nessuna parte resta sospesa, anche sui pendii */
    function suolo(lx,lz){ return hs(o.x+lx*c+lz*s,o.z-lx*s+lz*c); }
    for(var i=0;i<=6;i++) for(var k=0;k<=4;k++){ var y=suolo(bx.min.x+(bx.max.x-bx.min.x)*i/6,bx.min.z+(bx.max.z-bx.min.z)*k/4); lo=Math.min(lo,y); hi=Math.max(hi,y); }
    o.y=lo-.3; o.dislivello=hi-lo; o.nucleo=[bx.min.x,bx.min.z,bx.max.x,bx.max.z];
    tagliati.forEach(function(q){ [q[0],q[1]].forEach(function(e){ bx.expandByPoint(v3.set(e[0],0,e[1]-.17)); bx.expandByPoint(v3.set(e[0],0,e[1]+.17)); }); }); o.ingombro=[bx.min.x,bx.min.z,bx.max.x,bx.max.z];
    /* i pezzi di cinta accanto alla porta (giro 3, 4 dicembre 2026): prima erano dentro la maglia della porta, alti 1 (Aureliano) o 1,5 (dal 309), e salivano con lei; ora sono
       istanze dei tratti (PEZZI), con l'altezza, la galleria e i merli del passo da cui vengono, fase per fase: così stanno alla quota del muro accanto in tutti gli anni */
    if(o.id==='portachiusa'){      // 25 dicembre 2026 (Richmond: la porta «a little higher than the Wall»): la torre accanto, che copriva il fornice, si sposta di lato; dal 402 le cortine fra la porta e le due torri scendono a 1 m sotto la cima della porta, senza merli
      var pT=null, eT=null; passi.forEach(function(p){ if(p.taglio||p.fiume||pT) return; var e=inPorta(p); if(Math.abs(e[0][1])<.3&&e[0][0]>s1-.2&&e[0][0]<s1+.6&&e[1][0]>e[0][0]){ pT=p; eT=e; } });
      if(pT){ var xT=1.9, jT=passi.indexOf(pT), lt=.375; pT.taglio=true; pT.torreDx=xT-eT[0][0];
        pezziF.forEach(function(L,k){ var da=f[k][0]<1?270.6:f[k][0]; L.forEach(function(q){ if(da>=402) q.bassa=1.3; });
          [[[eT[0][0]-.02,0],[xT-lt+.02,0],da>=402?1.3:0],[[xT+lt-.02,0],[eT[1][0],0],0]].forEach(function(z){ var sg=[z[0],z[1]]; sg.j=jT; if(z[2]) sg.bassa=z[2]; L.push(sg); }); }); } }
    if(o.id==='portaaurelia') pezziF.forEach(function(L){ L.forEach(function(q){ for(var e=0;e<2;e++) if(q[e][0]>-.3&&q[e][0]<0&&Math.abs(q[e][1])<.3) q[e]=[-.44,.2]; });      // 30 dicembre 2026: il tratto verso la città partiva dentro il fornice e ne tappava metà; ora parte dal pilone, fuori dal passaggio
      L.slice().forEach(function(q){ var z0=q[0][1], z1=q[1][1], Z=1.7; if(Math.max(z0,z1)<=.3||Math.min(z0,z1)>=Z) return; if(Math.max(z0,z1)<=Z){ q.cieco=true; return; } var t=(Z-z0)/(z1-z0), m=[q[0][0]+(q[1][0]-q[0][0])*t,Z], via=z0<Z?q[0]:q[1], oltre=z0<Z?q[1]:q[0], n=[via,m]; n.j=q.j; n.cieco=true; q[0]=m; q[1]=oltre; L.push(n); }); });      // nei primi 15 m dietro la porta la galleria è cieca: dall'arco si vedevano le sue aperture scure sul fianco
    pezziF.forEach(function(L,k){ var da=f[k][0]<1?270.6:f[k][0], a=f[k+1]?f[k+1][0]:1e9;
      L.forEach(function(q){ var du=q[1][0]-q[0][0], dw=q[1][1]-q[0][1], Lq=Math.hypot(du,dw); if(Lq<.02) return;
        var A=[o.x+q[0][0]*c+q[0][1]*s, o.z-q[0][0]*s+q[0][1]*c], Bq=[o.x+q[1][0]*c+q[1][1]*s, o.z-q[1][0]*s+q[1][1]*c];
        PEZZI.push({x:(A[0]+Bq[0])/2, z:(A[1]+Bq[1])/2, ang:Math.atan2(-(Bq[1]-A[1]),Bq[0]-A[0]), len:Lq+.04, j:q.j, da:da, a:a, bassa:q.bassa, cieco:q.cieco}); }); });
    /* porta Aurelia (30 dicembre 2026, riserva 1957): sta sul fianco del Gianicolo e il terreno fra i suoi due capi sale di 46 cm in unità (4,6 m): col piede al punto più basso,
       come le altre porte, il suolo nel fornice arrivava a 54 cm sopra la base e copriva il passaggio. Qui le maglie si alzano fino al suolo del passaggio (dove passa la via) e sotto
       i piloni e le torri c'è uno zoccolo che scende fino alla base. Terreno, via, pianta e sagoma restano quelli di prima. */
    var soglia=o.id==='portaaurelia'?Math.max(0,suolo(0,0)-o.y-.04):0;
    BB.forEach(function(B,k){ var fa=f[k], g=costruisci(soglia?[fa[0],function(C){ zoccoliSoglia(C,fa[0]>=402,soglia); C.dentro(0,soglia,0,0,function(E){ fa[1](E,o); }); }]:fa,false).geometria();
      var m=istanze(g,mat,1); m.setColorAt(0,new THREE.Color(1,1,1)); m.userData.porta=o.id; o.fasi.push({da:fa[0],m:m,a:f[k+1]?f[k+1][0]:1e9}); });
  });
  RM.porte=posti; RM.passiMura=passi; RM.pezziMura=PEZZI;      // 25 dicembre 2026: solo per le prove (le sonde leggono i tratti accanto alle porte)
  /* le maglie dei tratti (giro 3: qui, dopo le porte, perché tratti, merli e galleria hanno in coda le istanze dei pezzi di cinta accanto alle porte, PEZZI). I merli sono una
     maglia sola: prima del 536,9 la geometria senza l'ala, dopo con l'ala di Belisario (prima erano due maglie, una sempre vuota: il disegno risparmiato va alla galleria) */
  var NI=passi.length+PEZZI.length;
  tratti=istanze(T.geometria(),mat,NI); torri=istanze(W.geometria(),mat,passi.length); merli=istanze(geoMP,mat,NI); galleria=istanze(geoGalleria(detGal?7:3),mat,NI);
  toppe=istanze(TP.geometria(),mat,passi.length); pali=istanze(PA.geometria(),RM.matPietra(),passi.length); pali.visible=false;
  /* torri (giro 3): Richmond (p. 10) «rectangular towers project for eleven feet at an average interval of one hundred feet», 381 in tutto secondo l'elenco di Einsiedeln
     (p. 45: «The number of towers appears to be approximately right»); il modello aveva una torre per passo, 474 sul muro di terra. Qui un passo su cinque, scelto dal posto
     (RM.grana), resta senza torre: 381 circa. Quali sono, la fonte non lo dice: scelta detta nella scheda delle mura. Il passo resta, col suo numero (danni e restauri). */
  /* 5 dicembre 2026 (giro 3 bis): l'elenco di Einsiedeln dà le torri di ogni tratto da porta a porta (Richmond 1930, appendice I, sui facsimili di Hülsen): qui ogni tratto
     di terra tiene quel numero, a passo regolare fra i passi che possono avere una torre; i passi in più restano senza. Asinaria-Metronia manca nel testo letto (riga
     perduta nella scansione): 15 è ciò che resta del totale di 383 dell'elenco (Richmond, p. 45: una differenza di due fra le voci e il totale). I tratti sul Tevere
     (porta San Pietro-Flaminia 16, Tevere-Portuense 4, Tevere-San Pietro 9 e le 6 del mausoleo di Adriano) restano come prima: il muro di riva è senza torri, come in
     Procopio (si veda p.fiume). Se un tratto ha meno passi possibili del numero dell'elenco, li tiene tutti. */
  (function(){ var TRATTI=[['portaflaminia','portapinciana',29],['portapinciana','portasalaria',22],['portasalaria','portanomentana',10],['portanomentana','portatiburtina',57],['portatiburtina','portaprenestina',19],['portaprenestina','portaasinaria',26],['portaasinaria','portametronia',15],['portametronia','portalatina',20],['portalatina','portaappia',12],['portaappia','portaostiense',48],['portaostiense',null,35,'portaappia'],['portaportuense','portaaurelia',28],['portaaurelia',null,27,'portaportuense'],[null,'portaportuense',4,'portaaurelia']];      // il quarto valore: la porta vicina dall'altra parte, per sapere verso dove sta il Tevere
    var n=passi.length, PP=RM.portePosti||[]; function idx(id){ var g=PP.filter(function(o){ return o.id===id; })[0], b=-1, bd=1e9; if(!g) return -1; passi.forEach(function(p,j){ var q=Math.hypot(p.x-g.x,p.z-g.z); if(q<bd){ bd=q; b=j; } }); return b; }
    function puo(j){ var p=passi[j%n]; return RM.distFiume(p.x,p.z)>=8.5&&!p.senzaTorre; }      // 8,5: la stessa soglia di p.fiume, più sotto
    RM.torriTratti=[];
    TRATTI.forEach(function(t){ var a=t[0]?idx(t[0]):-1, b=t[1]?idx(t[1]):-1, verso=1, i, lista=[];
      if(a<0&&b<0) return;
      if(a<0||b<0){ var s=a>=0?a:b, v=idx(t[3]), dir=((v-s+n)%n)<n/2?-1:1; for(i=1;i<n;i++){ var j=(s+dir*i+n*2)%n; if(RM.distFiume(passi[j].x,passi[j].z)<8.5) break; lista.push(j); } }      // dalla porta fino al Tevere
      else { var aa=a, bb=b; if(((bb-aa+n)%n)>n/2){ var tt=aa; aa=bb; bb=tt; } for(i=1;i<((bb-aa+n)%n);i++) lista.push((aa+i)%n); }
      var ok=lista.filter(puo), keep={}; if(ok.length>t[2]) for(i=0;i<t[2];i++) keep[ok[Math.floor((i+.5)*ok.length/t[2])]]=1; else ok.forEach(function(j){ keep[j]=1; });
      ok.forEach(function(j){ if(!keep[j]) passi[j].senzaTorre=passi[j].radaTorre=true; });
      RM.torriTratti.push((t[0]||'Tevere')+'-'+(t[1]||'Tevere')+': elenco '+t[2]+', passi '+lista.length+', possibili '+ok.length+', torri '+Math.min(ok.length,t[2])); }); })();
  /* i contrafforti del 442 (Richmond 1930, p. 88): dopo il terremoto del 442 «the buttresses east of that Gate [porta Appia], where the tower at the angle of Aqua Antoniniana
     was made into an exceptionally large angle-ballistarium; the buttressing system east of Porta Latina ... the important angle there; and the buttressing of two towers,
     situated at the tips of a weak re-entrant, east and west of Porta Metrobia». Qui, per ognuno, la torre del passo che gira di più a quel lato della porta, entro 8 passi
     (6 a porta Metronia): la torre si fa più larga e più sporgente e più chiara (le fasce di travertino). Quale torre sia, la fonte la dà per numero (J 2, J 33…), che nel
     modello non c'è: scelta detta nella scheda delle mura. */
  (function(){ var n=passi.length, PP=RM.portePosti||[];
    function idx(id){ var g=PP.filter(function(o){ return o.id===id; })[0], b=-1, bd=1e9; if(!g) return -1; passi.forEach(function(p,j){ var q=Math.hypot(p.x-g.x,p.z-g.z); if(q<bd){ bd=q; b=j; } }); return b; }
    function giro(j){ var a=passi[(j+n)%n].ang-passi[(j-1+n)%n].ang; while(a>Math.PI) a-=2*Math.PI; while(a<-Math.PI) a+=2*Math.PI; return Math.abs(a); }
    function angolo(id,verso,k1){ var g=idx(id), v0=idx(verso), b=-1, bv=-1, k; if(g<0||v0<0) return -1; var dir=((v0-g+n)%n)<n/2?1:-1;      // verso: la porta vicina da quel lato (a est)
      for(k=2;k<=k1;k++){ var j=(g+dir*k+n)%n, p=passi[j]; if(p.senzaTorre||RM.distFiume(p.x,p.z)<8.5||Math.hypot(p.x-passi[g].x,p.z-passi[g].z)<5) continue; var v=giro(j); if(v>bv){ bv=v; b=j; } } if(b>=0) passi[b].contrafforte=true; return b; }      // da k=2: non la torre accanto alla porta
    RM.contrafforti442=[angolo('portaappia','portalatina',8),angolo('portalatina','portametronia',8),angolo('portametronia','portaasinaria',6),angolo('portametronia','portalatina',6)]; })();
  (function(){ var E={x:247.15, z:52.90, a:4.43+.5, b:3.9+.5, ry:1.344}, ce=Math.cos(E.ry), se=Math.sin(E.ry); passi.forEach(function(p){ var dx=p.x-Math.cos(p.ang)*p.len/2-E.x, dz=p.z+Math.sin(p.ang)*p.len/2-E.z; if(Math.hypot((dx*ce-dz*se)/E.a,(dx*se+dz*ce)/E.b)<1) p.senzaTorre=true; }); })();      // 10 dicembre 2026 (riserva 862): sull'arco dell'anfiteatro Castrense (ellisse di CAS in js/monumenti.js, 5 m più larga) niente torri: né Colini 1955 (Paterna 1996, p. 825, fig. 2) né la fig. 1 del FOLD&R 124 ne disegnano sull'arco, le torri stanno lungo i tratti di muro ai fianchi; tolte dopo la scelta delle torri per tratto, perché le altre restino dove sono
  /* settori senza galleria: «between the Porta Chiusa and Porta Tiburtina, between Porta Tiburtina and S. Croce in Gerusalemme, and between the Bastione di Sangallo and
     Porta Ostiensis East» (Richmond p. 63): lì il rialzo è pieno. Capi presi sui passi più vicini a porta Chiusa (circa, a sud dei Castra), porta Tiburtina, Santa Croce
     (accanto al Castrense), Bastione del Sangallo (fra porta Ardeatina e porta Appia, ad occhio sulla pianta) e porta Ostiense: punti scelti, detto nella scheda */
  (function(){ function vic(x,z){ var b=0, bd=1e9; passi.forEach(function(p,j){ var q=Math.hypot(p.x-x,p.z-z); if(q<bd){ bd=q; b=j; } }); return b; }
    function tra(a,b){ var n=passi.length, i0=Math.min(a,b), i1=Math.max(a,b); if(i1-i0>n/2){ var t=i0; i0=i1; i1=t+n; } for(var i=i0;i<=i1;i++) passi[i%n].senzaGalleria=true; }
    tra(vic(196,-122),vic(207.1,-55.3)); tra(vic(207.1,-55.3),vic(250,40)); tra(vic(76,229),vic(-32.2,176.3)); })();
  RM.MURA_MISURE={HA:HA,HR:HR,spessore:SP, torri:passi.filter(function(p){ return !(p.senzaTorre||RM.distFiume(p.x,p.z)<8.5); }).length};      // per le prove
  /* il nome sulla scena, come i monumenti (le etichette le mette js/monumenti.js, che legge RM.etichetteExtra); un tocco sul nome apre la scheda */
  var contEt=document.querySelector('.etichette3d'); RM.etichetteExtra=RM.etichetteExtra||[];
  posti.forEach(function(o){ if(!o.nome||!contEt) return; var dv=document.createElement('span'); dv.textContent=o.nome; contEt.appendChild(dv);
    dv.addEventListener('click',function(){ if(RM.apriScheda) RM.apriScheda(o.id); });
    RM.etichetteExtra.push({div:dv, x:o.x, z:o.z, y:o.y, ey:2.4, raggio:2, presenza:0, porta:o}); });
  /* la scheda: stato nell'anno (in uso, murata, abbattuta, non ancora costruita), letto dalle fasi */
  RM.statoPorta=function(id,anno){ var o=posti.filter(function(q){ return q.id===id; })[0]; if(!o) return 'uso';
    if(anno<270.6) return 'assente';      // 1 dicembre 2026: porta Flaminia non è più «abbattuta dalla piena» dal 791 al 848 (FORME, qui sopra)
    if(id==='portapinciana'&&anno>=810) return 'chiuso';
    if((id==='portachiusa'&&anno>=600)||(id==='portaardeatina'&&anno>=402)||(id==='portaostienseovest'&&anno>=309)||(id==='posterulacasali'&&anno>=309)) return 'chiuso';      // giro 3: gli anni in cui sono murate (FORME)
    return 'uso'; };
  RM.porteVoci={}; posti.forEach(function(o){ if(o.id) RM.porteVoci[o.id]={id:o.id, nome:o.nome, x:o.x, z:o.z, raggio:2, porta:true}; });
  /* La patina del tempo (PATINA in js/costruttore.js), istanza per istanza: un tratto rifatto riparte pulito dall'anno del restauro e invecchia da lì; i rattoppi
     di Belisario, di pietre raccolte lì attorno, sono già vecchi. Un solo attributo per cortine, torri e merli (lo stesso passo), uno per le porte.
     Restauri che ripuliscono (secondo giro, 27 novembre 2026: la regola di RESTAURI in js/monumenti.js, solo con una fonte letta): Belisario nel 536 sui tratti rovinati
     (Procopio, Guerra gotica I 14, 15), i papi da Gregorio II a Leone IV (Liber Pontificalis, più sotto), porta Flaminia nel 848; per ipotesi i tre passi di Teodorico nel 493
     (Anonimo Valesiano 66-67: quale tratto, non è detto; sono gli stessi del ponteggio). Il segno RM_PAT_MURA dà alle mura colature dai merli, piede umido e verde sulle creste. */
  mat.defines=mat.defines||{}; mat.defines.RM_PATI=''; mat.defines.RM_PAT_MURA=''; mat.userData.patinaPropria=true; mat.userData.patina.value=1;
  var patI=new THREE.InstancedBufferAttribute(new Float32Array(NI),1);
  [tratti,torri,merli,galleria].forEach(function(m){ m.geometry.setAttribute('aPatina',patI); }); geoMA.setAttribute('aPatina',patI);      // geoMA: la geometria dei merli con l'ala, scambiata nel 536,9
  var patT=new THREE.InstancedBufferAttribute(new Float32Array(passi.length),1); toppe.geometry.setAttribute('aPatina',patT);      // le toppe sono in fila fitta: la loro patina ha un attributo suo, stesso nome e tipo
  if(RM.qualita) RM.qualita.quando(function(g){ var d2=RM.QUALITA.galleria[g]?1:0; if(d2===detGal) return; detGal=d2; var vec=galleria.geometry, nuova=geoGalleria(d2?7:3);      // al cambio di gradino cambia solo il numero delle arcate della galleria
    nuova.setAttribute('aPatina',patI); galleria.geometry=nuova; vec.dispose(); });
  posti.forEach(function(o){ o.fasi.forEach(function(f){ f.pat=new THREE.InstancedBufferAttribute(new Float32Array(1),1); f.m.geometry.setAttribute('aPatina',f.pat); }); });      // la patina di ogni porta, fase per fase
  RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:tratti,id:'mura'},{maglia:torri,id:'mura'},{maglia:merli,id:'mura'},{maglia:galleria,id:'mura'},{maglia:toppe,id:'mura'}]);
  posti.forEach(function(o){ o.fasi.forEach(function(f){ RM.cliccabili.push({maglia:f.m,id:o.id||'mura'}); }); });      // ogni porta apre la sua scheda
  /* colore per istanza: le maglie condividono il materiale, quindi tutte lo devono avere (come negli acquedotti) */
  var CHIARA=new THREE.Color(), TRAV_TINTA=new THREE.Color(1.15,1.12,1.05);      // le torri rinforzate nel 442 (contrafforti, più sopra)
  var BIANCO=new THREE.Color(1,1,1), RICUPERO=new THREE.Color(.7,.6,.56),      /* terzo giro (27 novembre 2026): più scuro e grigio (prima 0,9, 0,72, 0,62), perché resti distinto dal mattone più rosso della cinta (MATTONI qui sotto) */      /* mattone di recupero: mattoni vecchi tolti dalle rovine, più scuri e spenti del mattone nuovo; la patina del tratto riparte comunque da zero (secondo giro, 27 novembre 2026: prima 1,03, 0,86, 0,76, e al sole i lati nord ed est dei Castra sembravano quasi bianchi). Tinta scelta, non misurata */ PIETRA=new THREE.Color(.95,1.04,1.22), tinta=new THREE.Color();
  /* Il mattone della cinta (27 novembre 2026, terzo giro della patina; scelta della sessione, da confermare dall'utente). Platner e Ashby, Muri Aureliani: «They are built of concrete
     faced with brick», e «The material used for the walls was largely older brick»: una cortina di laterizi in buona parte di recupero, quindi di cotture e tinte diverse. Prima la
     cinta aveva il solo P.mattone e al sole sembrava travertino (beige-ocra, circa 219, 174, 110); qui un mattone più rosso, con cinque tinte che cambiano da un tratto all'altro (a
     coppie di passi, dal posto: RM.grana) e un poco di luce in più o in meno per passo. ?mura=prima rimette il colore di prima (per le prove).
     29 novembre 2026, verifica sulle fotografie (l'utente: «le mura più rosse fai una verifica con le fonti»; tabella in src/testi/topografia-fonti.md, «Curia intonacata e
     colore delle mura»): sei riquadri di paramento antico su Wikimedia Commons (porta Ardeatina, porta San Sebastiano, porta Asinaria) danno al sole una tinta fra 24 e 33 gradi
     e una saturazione fra 0,34 e 0,41, in ombra 27-36 gradi e 0,37-0,45; il rosso del 27 novembre reso dalla scena era a 20 gradi e 0,76 (in ombra 14 e 0,67), il colore di prima a
     29 e 0,62. Quindi il rosso era sbagliato: le cinque tinte ora stanno attorno a P.mattone (che ha già la tinta delle fotografie) e ne tengono solo la varietà, che la fonte
     giustifica («largely older brick»: mattoni di cotture diverse) e le fotografie mostrano (tratti più rosati, più aranciati, più bruni). Il mattone di oggi ha 1.750 anni di
     patina: che nel 271-300 fosse della stessa tinta, solo più pulito, è una scelta, detta nel piede. */
  var MURA_PRIMA=/[?&]mura=prima/.test(location.search), MATTONI=[[1.05,1.05,1.04],[1.0,.9,.86],[1.0,.91,.95],[.88,.82,.78],[1.03,1.0,.9]];      // fulvo, aranciato, rosato, bruno, giallastro (moltiplicano P.mattone; prima, il 27 novembre: [.98,.62,.58],[.84,.56,.52],[1.0,.76,.62],[.9,.64,.6],[1.02,.66,.54])
  passi.forEach(function(p,j){ var t=MATTONI[Math.floor(RM.grana(Math.floor(j/2),77)*MATTONI.length)%MATTONI.length], l=.9+.2*RM.grana(j,78);
    p.mattone=MURA_PRIMA?BIANCO:new THREE.Color(t[0]*l,t[1]*l,t[2]*l); });
  if(MURA_PRIMA) RICUPERO.setRGB(.9,.72,.62);      // anche il mattone di recupero come prima
  [tratti,torri,merli,galleria,toppe].forEach(function(m){ for(var j=0;j<m.count;j++) m.setColorAt(j,BIANCO); });  passi.forEach(function(p,j){ p.rotto=RM.grana(Math.floor(j/10),7)<.3; p.riva791=Math.hypot(p.x+117.4,p.z+7.4)<2.4; });      /* 25 novembre 2026: la cinta di riva ora parte dalla testata del ponte (prima 50 m più a valle): il tratto del 791 sono i suoi primi due passi */      // riva791: il tratto di mura sul Tevere presso ponte Sisto che la piena del dicembre 791 abbatte («usque ad pontem Antonini, ipsum evertens murum», Liber Pontificalis, Adriano I 95; ponte Sisto per Duchesne). Lunghezza indicativa; rifatto qui nel 795, anno ignoto. p.rotto: i tratti che Totila danneggia nel 546, circa un terzo come dice Procopio, a blocchi di 300 m
  /* Il cantiere. «Rome, which before had no walls, was now surrounded with them. This work was begun in the reign of Aurelianus, and was finished by Probus» (Zosimo I 49,
     letto il 22 novembre 2026 nella traduzione del 1814, tertullian.org). L'anno della fine non è scritto: nel modello il 280, a metà del regno di Probo (276-282); che il grosso
     fosse in piedi alla morte di Aureliano (275) è l'opinione corrente, non un dato. In che ordine salissero i tratti non si sa: qui a blocchi di circa 240 m, in ordine casuale.
     Dove il lavoro non è cominciato si vede il solo filare di fondazione lungo tutto il tracciato; dove è in corso, i ponteggi di legno. */
  passi.forEach(function(p,j){ p.turno=RM.grana(Math.floor(j/8),13); });
  /* Il rialzo di Massenzio (1 dicembre 2026; prima era di Onorio, nel 401-403). Richmond, pp. 253-254: il lavoro «started on grandiose lines, which had soon to be modified»;
     poche torri nuove e grandi, molte torri vecchie adattate, «Some of the towers thus received no alteration whatever», e dove restarono com'erano «the newly-heightened Wall
     equalled them in height» (p. 250); Todd p. 53: molte torri lasciate com'erano, altre con una camera in più, lavoro non finito nel 312. Qui il muro sale a tratti di circa
     180 m fra il 307 e la morte di Massenzio (ottobre 312), coi ponteggi, e alla tappa del 312 un tratto su cinque è ancora in cantiere; una torre su tre, a gruppi di tre,
     resta all'altezza di Aureliano (pari al muro rialzato). Ordine dei tratti, quota delle torri non alzate e anni sono uno schema, detto in scheda. Il muro sul fiume non fu mai
     alzato (Richmond p. 253, da Procopio): nel modello non c'è. */
  passi.forEach(function(p,j){ p.turnoR=RM.grana(Math.floor(j/6),21); p.torreBassa=RM.grana(Math.floor(j/3),23)<.27;
    p.fiume=RM.distFiume(p.x,p.z)<8.5; });      // .27 dà circa una torre su tre (a gruppi di tre la quota oscilla)
  /* Il muro sul Tevere (1 dicembre 2026): Procopio lo dice basso e senza torri (Todd p. 44: «nessuna torre sul fronte del fiume»; l'elenco di Einsiedeln ne conta sedici, Todd
     non le colloca), e Richmond (p. 253) scrive che non fu mai alzato. Prima qui aveva una torre ogni 30 m ed era rialzato come il resto: ora i circa 150 passi a meno di 85 m
     dal centro del fiume (4,5 km di riva) restano all'altezza di Aureliano e senza torri. La soglia è nostra. */      // .27 dà circa una torre su tre (a gruppi di tre la quota oscilla)
  /* Le mura nei secoli (27 novembre 2026, l'utente: «Verifica anche se le mura crollano nel periodo in oggetto»). Fonti lette, in src/testi/topografia-fonti.md, «Mura, ponti e isola nei secoli»:
     536: Belisario trova la cinta «fallen into ruin in many places» e la ripara, coi merli ad ala (Procopio, Guerra gotica I 14, 15).
     546-547: Totila «tore down the fortifications in many places so that about one third of the defences were destroyed» (III 22, 7: Platner e Ashby, Muri Aureliani, «this is an
       exaggeration»); Belisario richiude in venticinque giorni con pietre a secco e pali (III 24, 3-6). Il terzo resta, a blocchi di 300 m (p.rotto): dove, Procopio non lo dice.
       1 dicembre 2026: Richmond (pp. 41-42) nega il terzo: «not even one mile of the original Wall has been pulled down and rebuilt since Totila's day», il danno «was confined to
       the face of the Wall»; Todd (p. 67): Totila cominciò a demolire ma «did not proceed far», e i rattoppi del 547 sono blocchi di pietra e marmo di recupero cacciati negli
       squarci e, alle torri, appoggiati contro la faccia. Quindi nel modello i tratti di Totila restano in piedi, quasi a tutta altezza: senza merli, la faccia esterna squarciata
       (più scura, un decimo più bassa); il rattoppo di Belisario è una toppa di pietre sulla faccia esterna, non più un muro nuovo. Il numero dei tratti resta quello di Procopio.
     708: Sisinnio fa cuocere la calce «pro restauratione murorum», ma muore dopo venti giorni (Liber Pontificalis, ed. Duchesne I, p. 388): nessun lavoro. Riletto il 1 dicembre
       2026: «Qui et calcarias pro restauratione murorum iussit dequoquere. Verumtamen repentina morte defunctus est»; Richmond (p. 43) lo conta fra i restauri, la vita no.
     715: Gregorio II «a portico sancti Laurenti inquoans, huius civitatis muros restaurare decreverat; et aliquam partem faciens» si ferma (Duchesne I, p. 396): qui dieci passi per parte
       da porta Tiburtina, dove comincia il portico di San Lorenzo; la lunghezza è una scelta.
     731-741: sotto Gregorio III «plurima pars murorum huius civitatis Romane restaurata est», e il papa paga la calce (Duchesne I, p. 420): qui sette danni su dieci.
     772-795: Adriano I trova «muros ... in ruinis positos et per loca plures turres usque ad terram eversas» e rifà «muros atque turres ... quae diruti erant et usque ad fundamenta
       destructi», «omnia in circuitu», con cento libbre d'oro (Duchesne I, pp. 501 e 513): qui il resto, fra il 776 e il 790 (gli anni dentro il pontificato sono una scelta).
     849: Leone IV rifà le mura «longo jam senio atque vetustate nimia fracti», le porte «novo cultu lignisque privalidis» (battenti nuovi di legno molto forte), e «quindecim ab
       ipso solo turres, quas funditus dirutas per circuitum urbis reperit» (Liber Pontificalis, ed. Vignoli III, vita di Leone IV, cc. XXXVIII-XL; anno 849 nella nota di Vignoli):
       qui nel 849. Fra l'800 e il 846 cadono circa quindici torri (una su venticinque), che Leone IV rifà. Due torri nuove sul Tevere presso porta Portuense, con la catena
       fra loro: non disegnate (riserva).
     Che cosa cade fra un restauro e l'altro, e quando, le fonti non lo dicono: sono scelte nostre, prese dal posto (RM.grana), e piccole: merli caduti su un tratto su tre, torri
     a terra su una su dieci, tratti di cortina caduti fino alla fondazione su uno su trenta, prima di Adriano. Nessun tratto lungo cade. Ciò che i papi rifanno ha il colore del
     mattone di recupero, come gli acquedotti di Adriano I. */
  var iT=0, iTorto=0, dm=1e9, dm2=1e9;
  passi.forEach(function(p,j){ var a=Math.hypot(p.x-207.1,p.z+55.3), b=Math.hypot(p.x+33.5,p.z+212); if(a<dm){ dm=a; iT=j; } if(b<dm2){ dm2=b; iTorto=j; } });      // porta Tiburtina (porta San Lorenzo) e l'angolo del Pincio
  /* Il «muro rotto»: «between this gate [la Flaminia] and the small gate next on the right, which is called the Pincian, a certain portion of the wall had split open of its own accord in
     ancient times, not clear to the ground, however, but about half way down, but still it had not fallen or been otherwise destroyed, though it leaned so to either side that one part of it
     appeared outside the rest of the wall and the other inside»; nessuno lo rifà, «up to the present day the wall there is split open in this way» (Procopio, Guerra gotica I 23, 3-8).
     Qui due passi all'angolo del Pincio, uno piegato fuori e uno dentro: il punto fra le due porte e la piega di tutto il passo sono uno schema. Compare nel 537, quando Procopio lo descrive:
     quando si fosse aperto non è detto. Dopo, nessuna fonte letta dice che fu rifatto: resta così */
  passi[iTorto].piega=-.12; if(passi[iTorto+1]) passi[iTorto+1].piega=.12;      // sette gradi: quanto pendesse non è detto
  passi.forEach(function(p,j){
    function g(k){ return RM.grana(j,40+k); }
    var greg2=Math.abs(j-iT)<=10?715.5+1.5*Math.abs(j-iT)/10:0, greg3=731.5+g(1)*9.4, adr=776+g(2)*14, leo=849+g(3)*.9, bel=536.5+g(4)*.4;
    var rip=[greg2||(g(5)<.7?greg3:adr),adr,adr,leo].filter(function(a){ return a>0; });
    function quando(da){ var a=9999; [bel<da?9999:bel].concat(rip).forEach(function(r){ if(r>da&&r<a) a=r; }); return a; }      // il primo restauro dopo il danno
    var ev=[];
    if(g(6)<.25) ev.push({tipo:'merli',da:505+g(7)*30}); if(g(8)<.04) ev.push({tipo:'torre',da:510+g(9)*25});      // prima del 536: «fallen into ruin in many places»
    if(g(10)<.33) ev.push({tipo:'merli',da:560+g(11)*170}); if(g(12)<.1) ev.push({tipo:'torre',da:580+g(13)*190}); if(g(14)<.033) ev.push({tipo:'muro',da:600+g(15)*170});      // fra Belisario e Adriano
    if(g(16)<.12) ev.push({tipo:'merli',da:796+g(17)*50}); if(g(18)<.04) ev.push({tipo:'torre',da:800+g(19)*46});      // prima di Leone IV: «longo iam senio»; una su venticinque: circa le quindici torri «funditus dirutas» della vita (prima .03)
    ev.forEach(function(e){ e.a=e.da<536.5?bel:quando(e.da); });
    if(p.rotto) ev.push({tipo:'totila',da:546.5,a:547.25},{tipo:'toppa',da:547.25,a:quando(547.3)});      // la breccia di Totila e il rattoppo di Belisario, finché un papa non lo rifà
    p.ev=ev; p.rifatto=9999; ev.forEach(function(e){ if(e.a<9999&&e.a>600&&e.a<p.rifatto) p.rifatto=e.a; });      // il primo restauro di un papa: da lì il mattone di recupero
  });
  /* 10 dicembre 2026 (riserva 866): sull'arco dell'anfiteatro Castrense il muro della cinta è l'anello stesso (Colini 1955, in Paterna 1996, p. 825, fig. 2; FOLD&R 124, fig. 1):
     i passi coi due capi sull'anello (corde dell'arco, che con lo spessore del muro uscivano dalla facciata come una scatola) non si disegnano (p.sullAnello, come p.taglio);
     il passo d'attacco che corre di sbieco lungo l'anello si accorcia fino a dove il suo spigolo più esterno arriva 20 cm dentro la faccia esterna. Qui, dopo tutte le estrazioni
     (danni, restauri, torri), perché i numeri degli altri passi non cambino. Ellisse di CAS in js/monumenti.js (orlo esterno 4,43 x 3,9). */
  (function(){ var E={x:247.15, z:52.90, a:4.43, b:3.9, ry:1.344}, ce=Math.cos(E.ry), se=Math.sin(E.ry);
    function dd(x,z){ var dx=x-E.x, dz=z-E.z, r=Math.hypot((dx*ce-dz*se)/E.a,(dx*se+dz*ce)/E.b); return Math.hypot(dx,dz)*(1-1/r); }      // distanza dall'orlo esterno dell'anello (unità; più di zero fuori)
    passi.forEach(function(p){ var ca=Math.cos(p.ang), sa=Math.sin(p.ang), A=[p.x-ca*p.len/2, p.z+sa*p.len/2], B=[p.x+ca*p.len/2, p.z-sa*p.len/2], da=dd(A[0],A[1]), db=dd(B[0],B[1]);
      if(da<.1&&db<.1){ p.sullAnello=true; return; } if(da>=0&&db>=0) return;
      var nx=sa*SP/2, nz=ca*SP/2;      // mezzo spessore, di traverso al passo
      function spig(t){ var x=A[0]+(B[0]-A[0])*t, z=A[1]+(B[1]-A[1])*t; return Math.max(dd(x,z),dd(x+nx,z+nz),dd(x-nx,z-nz)); }
      var t=da<0?0:1, s=da<0?.0005:-.0005; while(t>=0&&t<=1&&spig(t)<-.02) t+=s;
      var via=da<0?t:1-t; if(via*p.len<.1) return;      // l'attacco che entra quasi di squadra (217, est: 37 cm) resta com'è
      var P0=da<0?[A[0]+(B[0]-A[0])*t, A[1]+(B[1]-A[1])*t]:A, P1=da<0?B:[A[0]+(B[0]-A[0])*t, A[1]+(B[1]-A[1])*t];
      p.x=(P0[0]+P1[0])/2; p.z=(P0[1]+P1[1])/2; p.len=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]); p.accorciato=via*p.len/(1-via); }); })();      // p.accorciato: per le prove
  RM.muraPassi=passi;      // per le prove
  var S=new RM.Costruttore(); [-.42,-.14,.14,.42].forEach(function(x){ S.scatola(.014,1.14,.03,x,0,.3,P.tronco); }); [.3,.62,.94].forEach(function(y){ S.scatola(1,.02,.1,0,y,.27,P.tronco); });
  var ponteggi=istanze(S.geometria(),RM.matPietra(),passi.length); ponteggi.visible=false; ponteggi.receiveShadow=false;
  /* Dicembre 791: la piena porta via i battenti di porta Flaminia (lettura nostra: si veda FORME); la porta resta in piedi. */
  /* 493 (24 novembre 2026, l'utente: «anche le mura restaurate da Teodorico vanno fatte vedere»). Anonimo Valesiano 66-67, citato nella tappa: «per la riparazione delle mura della città
     si dessero ogni anno duecento libbre». 1 dicembre 2026: il posto c'è. Richmond (pp. 37-38): i bolli «REG D N THEODERICO BONO ROME» «have appeared in the sixth curtain east of
     Porta Asinaria, and at Porta Flaminia», a gruppi, quindi «slight refacing where this was needed». Qui la sesta cortina a est di porta Asinaria (contando i passi interi dalla
     porta verso est) e i due passi accanto a porta Flaminia, col ponteggio nell'anno della tappa (prima, per ipotesi, tre passi presso il teatro di Pompeo). */
  var TEOD=(function(){ var L=[];
    function porta(id){ return posti.filter(function(o){ return o.id===id; })[0]; }
    function vicino(x,z,ok){ var b=-1, bd=1e9; passi.forEach(function(p,j){ var d=Math.hypot(p.x-x,p.z-z); if(ok(p)&&d<bd){ bd=d; b=j; } }); return b; }
    var A=porta('portaasinaria'), F=porta('portaflaminia'), n=passi.length;
    if(A){ var i0=vicino(A.x,A.z,function(p){ return p.taglio; }), s=passi[(i0+1)%n].x>passi[(i0-1+n)%n].x?1:-1, k=0, j=i0;
      while(k<6&&Math.abs(j-i0)<40){ j=(j+s+n)%n; if(!passi[j].taglio) k++; } if(k===6) L.push(j); }
    if(F){ var t=passi.map(function(p,j){ return [Math.hypot(p.x-F.x,p.z-F.z),j]; }).filter(function(q){ return !passi[q[1]].taglio; }).sort(function(a,b){ return a[0]-b[0]; }); t.slice(0,2).forEach(function(q){ L.push(q[1]); }); }
    return L; })();
  RM.muraTeodorico=TEOD.slice(0,1).map(function(j){ return [passi[j].x,passi[j].z]; });      // per la regia del 493 (js/scene-tappe.js): la cortina di porta Asinaria
  var ultima=-1, ultimoCant=-1, ultimo791=-1, ultimoTeod=-1, ultimoPasso=-1;
  function zero(m,j){ d.scale.set(0,0,0); d.updateMatrix(); m.setMatrixAt(j,d.matrix); }
  var MT=new THREE.Matrix4();
  function sopra(m,j,lx,yOff,syl){ d.scale.set(lx,syl,1); d.updateMatrix(); d.matrix.multiply(MT.makeTranslation(0,yOff/syl,0)); m.setMatrixAt(j,d.matrix); }      // giro 3: merli e galleria posati sopra il muro (yOff lungo l'asse del tratto), senza allungarsi con lui
  return function(alt,anno,cant){
    var r791=anno>=790.9&&anno<795?1:0, teod=anno>=492.6&&anno<494?1:0, porteSu=alt*Math.min(1,cant/.8);      // le porte salgono con la cinta
    var qR=alt<=1?0:Math.min(1,(alt-1)/.5);      // quanto è avanti il rialzo di Massenzio (MURA_ALTE in js/dati.js: dal 307 alla fine del 312)
    var passo=anno>=500?Math.round(anno*8):0;      // dal 500 lo stato dei tratti cambia con gli anni (danni e restauri), un ottavo d'anno alla volta
    var PA=RM.patinaAnno, pAn=PA(anno); if(anno>400&&anno<500) passo=-Math.round(anno*4);      // fra il 400 e il 500 cambia solo la patina
    if(Math.abs(alt-ultima)<.002 && Math.abs(cant-ultimoCant)<.002 && r791===ultimo791 && teod===ultimoTeod && passo===ultimoPasso) return; ultima=alt; ultimoCant=cant; ultimo791=r791; ultimoTeod=teod; ultimoPasso=passo;
    /* le porte: si vede la fase dell'anno; quelle di Aureliano salgono col cantiere e col rialzo, quelle dal 309 in poi sono già alte 1,5 volte */
    posti.forEach(function(o){ o.vis=false;
      o.fasi.forEach(function(f,k){
        var su=anno>=f.da&&anno<f.a, sy=f.da<300?porteSu:Math.min(1,porteSu/1.5), nx=o.fasi[k+1];
        /* giro 3: le porte rifatte da Massenzio (fasi del 309) non compaiono di colpo: salgono in due anni e mezzo, e la porta di prima resta finché la nuova non è finita (schema) */
        if(su&&f.da>=300&&f.da<400) sy*=Math.max(.04,Math.min(1,(anno-f.da)/2.5));
        if(!su&&nx&&nx.da>=300&&nx.da<400&&anno>=nx.da&&anno<nx.da+2.5){ su=true; sy=f.da<300?porteSu:Math.min(1,porteSu/1.5); }
        f.m.visible=su&&sy>.01; if(!f.m.visible) return; o.vis=sy>.5;
        d.position.set(o.x,o.y,o.z); d.rotation.set(0,o.ang,0); d.scale.set(1,sy,1); d.updateMatrix(); f.m.setMatrixAt(0,d.matrix); f.m.instanceMatrix.needsUpdate=true;
        f.pat.array[0]=pAn; f.pat.needsUpdate=true;      // le porte invecchiano dal 271 (la patina comincia dopo il 400); 1 dicembre 2026: porta Flaminia non è più rifatta nel 848
      });
    });
    var cantPapi=false, paliSu=false, nT=0, ala=anno>=536.9;
    passi.forEach(function(p,j){
      if(p.y==null){ var cx=Math.cos(p.ang)*p.len/2, cz=-Math.sin(p.ang)*p.len/2, ya=RM.h(p.x-cx,p.z-cz), yb=RM.h(p.x+cx,p.z+cz); p.y=(ya+yb)/2-.3; p.yt=ya-.3; p.pend=Math.atan2(yb-ya,p.len); }   // sui pendii la cortina segue il terreno invece di salire a gradoni
      var c=cant>=1?1:cant<=0?0:Math.max(.1,Math.min(1,(cant-p.turno*.55)/.45));      // quanto è alto questo tratto: 0,1 sono i primi filari sopra la fondazione, lungo tutto il tracciato
      /* lo stato del passo in quest'anno: quali danni sono aperti, se c'è il rattoppo di Belisario, se un papa ci sta lavorando */
      var senzaMerli=false, torreGiu=false, muroGiu=false, breccia=0, toppa=false, lavori=false;
      p.ev.forEach(function(e){ if(anno>=e.da&&anno<e.a){ if(e.tipo==='merli') senzaMerli=true; else if(e.tipo==='torre') torreGiu=true; else if(e.tipo==='muro') muroGiu=true; else if(e.tipo==='totila') breccia=RM.sfuma(e.da,e.da+.25,anno); else if(e.tipo==='toppa') toppa=true; }
        if(e.a>600&&e.a<9999&&anno>=e.a-.9&&anno<e.a&&anno>=e.da) lavori=true; });      // il ponteggio del papa nell'anno prima della fine del restauro
      var rR=p.fiume||qR<=0?0:qR>=1?1:Math.max(0,Math.min(1,(qR-p.turnoR*.6)/.4)), altP=alt<=1?alt*HA:HA+(HR-HA)*rR, rialzoP=rR>0&&rR<1;      // il rialzo di Massenzio, tratto per tratto; il muro sul fiume non sale
      var giu=(1-.1*breccia)*(muroGiu?.25:1)*(p.riva791&&r791?.12:1);      // Totila: un decimo più basso (la cresta e i merli), non più tre quarti (1 dicembre 2026)
      var y=p.y, h=Math.max(altP*c,.0001), sy=h*giu, piega=anno>=536.9&&p.piega?p.piega:0;
      /* torri (giro 3): quella di Aureliano sale «as high as the rampart-walk» e sopra ha la camera (Richmond p. 63): la cima 4,5 m sopra il muro (Todd), TA; col rialzo una camera
         sopra il muro nuovo, TR; le torri che Massenzio non toccò (una su tre, schema) arrivano alla quota del muro nuovo («the newly-heightened Wall equalled them in height», p. 250), TB */
      var TA=.92, tgt=p.torreBassa?HR/1.48:1.59, hT=Math.max((alt<=1?alt*TA:TA+(tgt-TA)*rR)*c,.0001), syT=hT*giu;
      var galH=(!p.fiume&&!p.senzaGalleria&&!muroGiu&&rR>0)?(altP-HA)*c*giu:0;      // la galleria del rialzo: dalla cima del muro di Aureliano alla cima nuova
      d.position.set(p.x,y,p.z); d.rotation.set(piega,p.ang,p.pend,'YZX'); d.scale.set(p.len/Math.cos(p.pend)+.05,sy,1); d.updateMatrix(); tratti.setMatrixAt(j,d.matrix);
      var haToppa=toppa&&!p.taglio&&!p.sullAnello;
      if(haToppa){ d.position.set(p.x-Math.sin(p.ang)*.17,y,p.z-Math.cos(p.ang)*.17); d.scale.set((p.len/Math.cos(p.pend))*.62,sy*.8,.32); d.updateMatrix(); toppe.setMatrixAt(nT,d.matrix); d.position.set(p.x,y,p.z); }      // il rattoppo di Belisario (la toppa di pietre della rete); le toppe in fila: si disegnano solo quelle che ci sono
      var mSu=!(senzaMerli||muroGiu||toppa||breccia>.02||(p.riva791&&r791));
      p.st={y:y, sy:sy, piega:piega, merli:mSu, galH:galH, gal0:HA*c*giu};      // per i pezzi di cinta accanto alle porte (PEZZI), che prendono lo stato del loro passo
      if(mSu) sopra(merli,j,p.len/Math.cos(p.pend)+.05,sy,1); else zero(merli,j);
      if(galH>.02) sopra(galleria,j,(p.len/Math.cos(p.pend))/3,HA*c*giu,galH/gH); else zero(galleria,j);
      if(toppa&&anno<553){ paliSu=true; d.rotation.set(0,p.ang,p.pend,'YZX'); d.scale.set(p.len/Math.cos(p.pend),1,1); d.updateMatrix(); pali.setMatrixAt(j,d.matrix); } else zero(pali,j);      // i pali di Belisario: quando li si tolse non è scritto, qui con la fine della guerra
      var cf=(p.contrafforte&&anno>=442.5&&!torreGiu)?1.45:1;      // 5 dicembre 2026: le torri rinforzate dopo il terremoto del 442 (Richmond p. 88), più larghe e più sporgenti
      d.position.set(p.x-Math.cos(p.ang)*p.len/2+(p.torreDx||0)*Math.cos(p.ang),p.yt,p.z+Math.sin(p.ang)*p.len/2-(p.torreDx||0)*Math.sin(p.ang)); d.rotation.set(0,p.ang,0,'YZX'); d.scale.set(cf,torreGiu?hT*.12:syT,cf); d.updateMatrix(); torri.setMatrixAt(j,d.matrix);      // una torre a ogni passo; a terra resta il moncone
      d.rotation.order='XYZ';
      tinta.copy(anno>=p.rifatto?RICUPERO:p.mattone); if(breccia>0&&!toppa) tinta.multiplyScalar(1-.28*breccia);      // la faccia squarciata da Totila: il nucleo di calcestruzzo, più scuro del paramento (schema)
      tratti.setColorAt(j,tinta); torri.setColorAt(j,cf>1?CHIARA.copy(tinta).lerp(TRAV_TINTA,.35):tinta); merli.setColorAt(j,tinta); galleria.setColorAt(j,tinta); p.st.tinta=tinta.clone();      // le torri del 442: le fasce di travertino, rese come una tinta più chiara (schema)
      var rf=TEOD.indexOf(j)>=0&&anno>=493.5?493.5:0; p.ev.forEach(function(e){ if(e.a>530&&e.a<9999&&e.tipo!=='totila'&&anno>=e.a&&e.a>rf) rf=e.a; }); patI.array[j]=rf?pAn-PA(rf):pAn;      // patina: dall'ultimo restauro (Teodorico dove stanno i suoi bolli, Belisario nel 536, i papi); la fine della breccia di Totila non è un restauro: il rattoppo è di pietre vecchie
      if(haToppa){ toppe.setColorAt(nT,BIANCO); patT.array[nT]=patI.array[j]; nT++; }
      var suPonteggio=rialzoP||(c>.1&&c<1)||(teod&&TEOD.indexOf(j)>=0)||lavori;
      if((lavori||rialzoP)&&!p.sullAnello) cantPapi=true;      // riserva 866: il ponteggio di un passo che non si disegna non accende la maglia
      if(suPonteggio){ d.position.set(p.x,y,p.z); d.rotation.set(0,p.ang,p.pend); d.scale.set(p.len/Math.cos(p.pend),(rialzoP?HR:altP)*Math.min(1,c+.2),1); } else d.scale.set(0,0,0);      // ponteggio sui tratti che stanno salendo, un poco più alto del muro
      d.updateMatrix(); ponteggi.setMatrixAt(j,d.matrix);
      if(p.taglio||p.sullAnello){ zero(tratti,j); zero(merli,j); zero(galleria,j); zero(pali,j); zero(ponteggi,j); }      // il passo che attraversa una porta: il muro accanto sono i PEZZI (qui sotto). Riserva 866: anche il passo sull'arco del Castrense, dove il muro è l'anello
      if(p.senzaTorre||p.fiume) zero(torri,j);      // nessuna torre sul muro del Tevere (si veda p.fiume)
    });
    toppe.count=nT; patT.needsUpdate=true;
    /* i pezzi di cinta accanto alle porte: nella fase della porta dell'anno, con lo stato del passo tagliato da cui vengono */
    PEZZI.forEach(function(q,k){ var i=passi.length+k, p=passi[q.j], st=p&&p.st;
      if(q.y==null){ var cx=Math.cos(q.ang)*q.len/2, cz=-Math.sin(q.ang)*q.len/2, ya=RM.h(q.x-cx,q.z-cz), yb=RM.h(q.x+cx,q.z+cz), hs=RM.hSuolo||RM.h; q.y=Math.min((ya+yb)/2,hs(q.x-cx,q.z-cz),hs(q.x+cx,q.z+cz),hs(q.x,q.z))-.3; q.pend=Math.atan2(yb-ya,q.len); }
      if(!st||anno<q.da||anno>=q.a){ zero(tratti,i); zero(merli,i); zero(galleria,i); patI.array[i]=0; return; }
      var dy=st.y-q.y;      // il pezzo poggia più in basso del passo: sale di tanto in più
      var bs=q.bassa&&st.sy>q.bassa;      // la cortina bassa accanto alla porta Chiusa (dal 402): senza merli né galleria
      d.position.set(q.x,q.y,q.z); d.rotation.set(0,q.ang,q.pend,'YZX'); d.scale.set(q.len/Math.cos(q.pend),(bs?q.bassa:st.sy)+dy,1); d.updateMatrix(); tratti.setMatrixAt(i,d.matrix);
      if(st.merli&&!bs) sopra(merli,i,q.len/Math.cos(q.pend),st.sy+dy,1); else zero(merli,i);
      if(st.galH>.02&&!bs&&!q.cieco) sopra(galleria,i,(q.len/Math.cos(q.pend))/3,st.gal0+dy,st.galH/gH); else zero(galleria,i);
      d.rotation.order='XYZ'; tratti.setColorAt(i,st.tinta); merli.setColorAt(i,st.tinta); galleria.setColorAt(i,st.tinta); patI.array[i]=patI.array[q.j]; });
    merli.geometry=ala?geoMA:geoMP;      // i merli ad ala di Belisario dal 536,9: la stessa maglia, l'altra geometria
    var inCantiere=(cant>0&&cant<1)||teod||cantPapi;
    [tratti,torri,merli,galleria,toppe,pali,ponteggi].forEach(function(m){ m.instanceMatrix.needsUpdate=true; });
    [tratti,torri,merli,galleria,toppe].forEach(function(m){ m.instanceColor.needsUpdate=true; }); patI.needsUpdate=true;
    ponteggi.visible=inCantiere; pali.visible=paliSu;
    tratti.visible=torri.visible=merli.visible=toppe.visible=alt>.01&&cant>0; galleria.visible=tratti.visible&&alt>1;
  };
})();

/* ---------- acquedotti ----------
   Tracciati rifatti il 24 novembre 2026 sulle fonti lette quel giorno, scritte accanto a ogni linea. Il canale scende con una pendenza minima: la sommità delle
   arcate è quasi orizzontale e sono le pile ad allungarsi o ad accorciarsi col terreno. Ogni punto è [x, z, quota della sommità, tipo del tratto che parte da lui]:
   'a' arcate; 'm' muro basso che segue il suolo (la Traiana, che arrivava al Gianicolo quasi a livello del terreno); 's' sotterraneo, non si disegna; 'p' porta della città
   scavalcata dall'acquedotto (si disegnano due pile e l'attico che porta il canale; sotto, dal 271, sta la porta delle mura); 'q' arco di js/monumenti.js che porta il canale
   (nessuna campata: si aggiunge solo l'attico, se il canale sta più in alto dell'arco). Le quote sono una ricostruzione, non un rilievo: tengono l'ordine noto (la Claudia più
   alta della Marcia a porta Maggiore, la Vergine bassa sul Campo Marzio) dentro un rilievo accentuato 1,8 volte; min è l'altezza minima della sommità sul suolo dove le fonti
   dicono che c'erano arcate. Claudia e Marcia cominciano al bordo della griglia del terreno misurato (x 436).
   La rovina nel tempo. Documentati: il taglio del 537 (Procopio); i quattro condotti rifatti da Adriano I (Liber Pontificalis, vita di Adriano, cc. 59-65): Sabbatina cioè Traiana
   e Iobia, rotte da vent'anni (quindi, per Duchesne, dall'assedio di Astolfo del 756 e in funzione prima), Claudia, che serviva il Laterano e portava ormai poca acqua, Vergine,
   «piena di rovine». La Iobia qui è la Marcia: è l'identificazione di Platner e Ashby (voce Aqua Marcia, letta il 24 novembre 2026: «The supply was increased by Diocletian, from
   whom it took the name forma Iovia (Iobia, Iopia)»; «The conduit was restored by Hadrian I (LPD I.504), Sergius II (II.91) and Nicolas I»). Altri, Lanciani e Duchesne, la
   mettono sul ramo per le terme di Caracalla, l'Antoniniano. La fonte non dice gli anni del cantiere: qui i quattro sono finiti fra il 774 e il 779, prima della tappa del 780.
   Ipotesi nostre: quali tratti cadono e quando, quanto fosse stato riparato dopo il 554, che l'Antoniniano (le terme di Caracalla non riaprono) e gli archi neroniani oltre il
   Patriarchio, mai nominati dalle fonti per l'VIII secolo, non vengano più rifatti. Quei tratti, dal 537, restano in piedi senza il canale, come rovine; un tratto in piedi di
   meno di cinque arcate accanto a un crollo cade anche lui, così non restano spezzoni isolati. I tratti rifatti nell'VIII secolo hanno il colore del mattone di recupero. */
var acque=(function(){
  var LINEE=[
    /* 0. Claudia e Anio Novus. OpenStreetMap, relazioni 17803359 e 17803361 (vie 243044347, 1000800331, 998191581; la relazione dice che i luoghi sono approssimati): lungo il
       Mandrione, poi sul tracciato delle mura (entro 5 m) fino all'angolo a sud di porta Maggiore, poi sopra la porta (relazione 13394492), dove finisce il condotto principale. */
    /* 27 novembre 2026, notte (verifica linea per linea, fonti in src/testi/topografia-fonti.md, «Gli acquedotti, linea per linea»). Platner e Ashby, Horti Pallantiani: «the end of
       the Claudia and Anio novus, about 250 metres north of the porta Praenestina» stava dietro gli orti; Anio Novus: «These arches ended behind the Horti Pallantiani … where the terminal
       piscina of the two aqueducts was situated». Prima la linea finiva sopra porta Maggiore; ora prosegue 255 m verso nord, dentro le mura e a una quindicina di metri da loro, fino
       alla piscina (castello: forma e misure sono uno schema, come il punto esatto). Arcate: la voce non dà misure; si usano quelle degli archi neroniani, il ramo della stessa Claudia
       (luce 7,75 m, pila 2,30: passo di 10 m, spessore 2,3), dette in scheda; prima il passo era di 36 m e lo spessore di 8. Una sola fila: la voce non parla di due ordini. */
    /* 10 dicembre 2026 (fascicolo src/testi/dossier/claudia-mura.md, sezioni 8 e 12; misure in src/testi/topografia-fonti.md, «Claudia lungo le mura, costruzione»). Prima, dal gomito
       (316,1; 62,1) a porta Maggiore, la linea seguiva l'acquedotto Felice del 1586 (OpenStreetMap, via 1000800331) e poi una corda dentro la città. Ora, come Lanciani (Forma Urbis,
       tav. 32 e 38), Ashby 1935 (p. 241: dal punto in cui incontra le mura l'acquedotto fa da sostegno alle mura «on the inner side, being completely concealed on the outside») e
       Richmond 1930 (pp. 13-14 e 64, fig. 11: il muro «just in front of the aqueduct, with its back touching the piers»): dal gomito in linea retta alla torre d'angolo delle mura, che
       la campata d'angolo scavalca (una sola campata, da pila a pila 12 m), poi DIETRO la cortina, con l'asse delle pile 3,7 m dentro la linea delle mura del modello (passi 192-206 di
       RM.muraPassi: la faccia della pila sta 7 cm dalla faccia interna della cortina), fino alla svolta presso porta Maggiore; da lì alla porta le pile fanno la faccia della cinta
       (cortina G 1 di Richmond). Pile di 4,02 m lungo la linea e 3,60 di traverso, luci di 5,50, passo 9,52 (Ashby pp. 241-243, da Lanciani: misure «a standard»), su tutta la linea:
       pila (pila) e larghezza (larga) qui sotto; l'arcata si disegna sulla luce e il pieno della pila fra due arcate è l'istanza dei muri pieni (più sotto). La quota del canale non
       cambia (circa 38 m sul suolo del modello contro circa 18 delle fonti: riserva). */
    {passo:.952, larga:.36, pila:.402, gruppo:3, min:.8, castello:true, p:[[436,228.2,9.9,'a'],[423.5,210.9,9.89,'a'],[412.2,177.7,9.88,'a'],[397.1,139.7,9.87,'a'],[389.3,127.2,9.86,'a'],[376.9,101.4,9.85,'a'],[350.6,75,9.83,'a'],
      [336,70.6,9.82,'a'],[318,63.4,9.81,'a'],[316.1,62.1,9.8087,'a'],[279.081,37.96,9.7831,'a'],[278.009,37.421,9.7824,'a'],[273.855,35.342,9.7797,'a'],[271.132,33.849,9.7779,'a'],
      [255.586,23.737,9.7671,'a'],[252.973,22.121,9.7654,'a'],[244.812,17.718,9.76,'a'],[247.175,13.356,9.75,'p'],[248.545,10.464,9.747,'a'],[249.48,8.36,9.745,'a'],
      [246.6,4.4,9.742,'a'],[242.5,-4.5,9.74,'a'],[238.3,-14.4,9.735]]},
    /* 1. Marcia, Tepula, Giulia. Platner e Ashby, Aqua Marcia: i tre canali «are to be seen in section in the Aurelian wall, just to the right of the Porta Maior. From this point
       they have been made use of by it as far as the Porta Tiburtina», dove passano sull'arco di Augusto; poi «begin to run underground once more» fino al castello «at the north
       angle of the thermae Diocletiani» (OpenStreetMap, via 201568922). Fuori città è uno schema: lo stesso corridoio della Claudia, una quindicina di metri più a nord-est. */
    /* 10 dicembre 2026 (fascicolo src/testi/dossier/claudia-mura.md, decisione D6): Lanciani (tav. 32) mette la Marcia 19 m fuori dalla torre d'angolo, 21-25 m a nord-est della
       Claudia: (277; 39,5), che toccava le mura, diventa (279,3; 35,5) e (303; 55,6) diventa (305; 52,1) (posti a ± 10 m). Il gomito a squadra a est di porta Maggiore non si fa (riserva).
       Il decimo valore del punto (279,3; 35,5), 24, è il numero delle campate del tratto che ne parte, quante erano prima: così i numeri a caso della linea non si spostano e i crolli
       delle altre campate restano quelli di prima. */
    /* Misure (27 novembre 2026, notte): la voce non ne dà; quelle degli archi neroniani, come la Claudia (prima passo di 32 m e spessore di 8). Una sola fila. */
    /* 4 dicembre 2026 (riserva 482): dopo porta Tiburtina restavano tre campate e un muro pieno alto 18,7 m in un prato; la fonte dice che da qui i canali «begin to run underground
       once more». Ora il tratto dopo la porta va sotto terra subito (nono valore 'sotto': le campate restano nell'elenco, invisibili, perché le case non cambino posto) e la linea
       finisce sull'attico della porta. Il terreno del modello qui sta 18-20 m sotto il canale: dove la linea è sotto terra non si vede, ed è un limite del rilievo, non della fonte. */
    {passo:1, larga:.23, gruppo:3, min:.8, castello:true, p:[[436,224,9.65,'a'],[423,207,9.64,'a'],[413.5,176.5,9.63,'a'],[398.5,138.5,9.62,'a'],[390.5,126,9.61,'a'],[378,100.2,9.6,'a'],[351.6,73.8,9.58,'a'],
      [337,69.4,9.57,'a'],[319,62.2,9.56,'a'],[305,52.1,9.55,'a'],[279.3,35.5,9.53,'a',null,null,null,null,null,24],[262,21,9.5,'a'],[253.5,6.5,9.47,'a'],[247.55,2.85,9.46,'a'],[241.1,-12.3,9.45,'a'],
      [209.8,-50.8,9.44,'a'],[208.34,-53.94,9.435,'p'],[207.06,-56.66,9.43,'a',null,null,null,null,'sotto'],[205.75,-59.46,9.42,'s'],[160,-95,9.3,'s'],[107,-140,9.2]]},
    /* 2. Vergine. Platner e Ashby, Aqua Virgo: sotto terra fino al Pincio, sulle arcate dalla curva presso via Capo le Case (posizione a memoria); un arco in via del Nazareno
       (OpenStreetMap, via 1390965274); passa la via Lata sull'arco di Claudio (js/monumenti.js: l'arco porta il canale, nessuna campata fra i suoi spigoli, a 0,7 unità dal centro
       lungo la direzione del muro); le arcate finiscono «near the north-west angle of the church of S. Ignazio», dove stava il castello (coordinate della chiesa a memoria). */
    /* Rifatta il 27 novembre 2026, notte (l'utente: un gomito a spigolo sulla via Lata). Platner e Ashby, Aqua Virgo, letta per intero: sotto terra fino agli Horti Lucullani sul
       Pincio (villa Medici: OpenStreetMap, via 23442671), poi «southward along the side of the hill, and near the Via Capo le Case turned south-west and began to run on arches for 700
       paces»; l'arco di via del Nazareno (OpenStreetMap, via 1390965274: il tracciato segue l'asse lungo del suo contorno, e lo spessore delle arcate, 3,6 m, è il suo); «It passed east
       of the Campus Agrippae and then turned westward (see Vicus Capralicus)»: la svolta passa accanto all'area archeologica del Vicus Caprarius (OpenStreetMap, nodo 6908586063, 15 m);
       passa la via Lata sull'arco di Claudio e «its arches ended, after passing along the north façade of the Saepta … near the north-west angle of the church of S. Ignazio» (OpenStreetMap,
       via 23840659: l'angolo a 8 m dalla fine), dove stava il castello. Prima la linea scendeva diritta dal Nazareno a sud-ovest e piegava a spigolo a 220 m dall'arco di Claudio.
       Schema: dove esattamente si piega (le svolte sono addolcite in tratti di 25-40 gradi), il passo di 10 m (luce e pila degli archi neroniani), le quote. Le arcate del modello sono
       lunghe 810 m (prima 680) contro i 700 passi (1.036 m) della fonte: la parte che manca sta in curve che non conosciamo. L'arco del Nazareno è in piedi oggi: le sue due campate non cadono. */
    {passo:1, larga:.36, gruppo:2, min:.4, castello:true, p:[[-22,-175,4.15,'s'],[-17,-150,4.13,'s'],[-8,-131,4.12,'s'],[-5.5,-126,4.11,'a'],[-12.65,-113.2,4.09,'a',null,1],[-13.7,-111.55,4.085,'a'],
      [-13.5,-106.5,4.08,'a'],[-11.4,-99,4.07,'a'],[-10.6,-94,4.06,'a'],[-11.5,-88.5,4.05,'a'],[-17,-83.5,4.03,'a'],[-24,-79.5,4.02,'a'],[-32.7,-76.41,4.01,'a'],
      [-34.138,-75.987,4.0,'q',1.3,null,null,700],[-35.482,-75.593,4.0,'a'],[-36.92,-75.17,3.99,'a'],[-48.6,-73.9,3.97]]},
    /* 3. Traiana (Sabbatina). OpenStreetMap, vie 1331087548-1331087558 «Acquedotto Traiano» lungo l'Aurelia antica, dove oggi corre l'acqua Paola; il castello presso la porta
       Aurelia, poi San Pancrazio (it.wikipedia, «Acquedotto Traiano»): qui passa le mura una quarantina di metri a sud del fornice, che sta sull'angolo della cinta; poi giù dal Gianicolo verso i mulini e Trastevere (schema). */
    /* 27 novembre 2026, notte: Platner e Ashby, Aqua Traiana, letta per intero: «There are scanty traces of the ancient channel»; «The channel has recently been found in the
       construction of the American Academy» (OpenStreetMap, vie 254678496 e 575153648: la linea passa sul lato nord dell'edificio); il castello «in the Vigna Lais on the via Aurelia».
       Nessuna arcata nominata dentro questo riquadro: il canale trovato sotto l'Accademia era sepolto. Prima la linea era un muro alto 5 m e spesso 6 con gli archi; ora è una traccia
       bassa coperta, 1,5 m per 2,5 (schema), e finisce in un castello verso i mulini (schema: la voce non dice dove arrivava). Le «cento arcate» crollate del Liber Pontificalis
       stanno fuori città: qui non si vedono. */
    /* 4 dicembre 2026 (l'utente: una striscia bianca sul Gianicolo che sembra il cordolo di una strada). La traccia bassa coperta non viene da nessuna fonte: Platner e Ashby dice
       «scanty traces» e un canale «found in the construction of the American Academy», cioè sepolto; Ashby 1935 in città dà solo il canale sotterraneo di villa Sciarra, «1 m. wide
       and 1.90 high». Ora la Traiana dentro il riquadro corre tutta sotto terra e non si disegna (sotto:true); resta il castello, basso, dove finisce (posto e forma sono uno schema).
       Le campate restano nell'elenco, invisibili, perché le case non cambino posto sopra il tracciato. */
    {passo:1.6, suolo:.15, larga:.25, castello:true, sotto:true, p:[[-382,40.2,0,'m'],[-356.4,40.6,0,'m'],[-348.3,38.3,0,'m'],[-327.1,38.4,0,'m'],[-305.4,39.4,0,'m'],[-288.4,40.1,0,'m'],[-266.4,38.4,0,'m'],[-251,44.2,0,'m'],
      [-242.7,50.7,0,'m'],[-236.7,56,0,'m'],[-229.9,57.6,0,'m'],[-222,55.1,0,'m'],[-206,51.5,0,'m'],[-195.3,48.7,0,'m'],[-183,38,0,'m'],[-160,33,0]]},
    /* 4. Antoniniano (212-213), il ramo per le terme di Caracalla. Platner e Ashby, Aqua Marcia: l'inizio «is uncertain», forse presso il terzo miglio della via Latina; «crossed the
       via Appia by the so-called Arco di Druso and thence led to the great reservoir to the south-west of the thermae». Punti reali: i resti di piazza Galeria, dove le arcate escono
       dal terreno, e l'arco di Druso (OpenStreetMap); la quota sull'arco di Druso (fondo del canale a 41,4 m sul mare, circa otto metri sopra la strada) è misurata; il resto del
       profilo e l'arrivo alle cisterne delle terme (js/monumenti.js) sono ricostruiti. Dal 537 non torna più in uso: è un'ipotesi. */
    /* 27 novembre 2026, notte: misure degli archi neroniani (la voce non ne dà; prima passo di 15 m e spessore di 8). Sull'arco di Druso una campata sola, larga e profonda quanto il
       contorno dell'arco su OpenStreetMap (via 234894452: 12 x 7,5 m), che non cade: l'arco è in piedi oggi. Non cadono nemmeno le arcate dei resti di piazza Galeria (nodo 11495762804). */
    {passo:1, larga:.23, gruppo:2, min:0, morto:true, resti:[[175.4,200.9,3]], p:[[175.4,200.9,4.28,'a'],[134.3,207.9,4.155,'w',.75,1],[133.1,208.15,4.15,'a'],[62.53,174.83,4.01,'a'],[55.41,167.23,3.99]]},      // gli ultimi due punti seguono la voce caracalla di js/monumenti.js (11 dicembre 2026, passo 2.1: (68; 175) e (53,5; 165,7) -> (70,33; 174,664) e (55,743; 165,501); passo 2.1 bis (a): l'ultimo tratto corre FUORI dal recinto, dietro l'angolo di fondo est, e finisce sul capo est delle cisterne, portate dietro il muro di fondo; dove l'acquedotto arrivasse nessuna fonte letta lo dice: ipotesi, detta in scheda; quote sulla pendenza del tratto lungo)
    /* 5. Archi neroniani, il ramo della Claudia sul Celio, e il prolungamento di Domiziano fino al Palatino. OpenStreetMap, relazioni 13394499 «Aqua Neroniana», 1876737 e 1900744,
       vie 200350823 e 112174949 sul Celio, 131704036 e 131704118 ai piedi del Palatino; il punto 120,70, lungo via di Santo Stefano Rotondo, è un'ipotesi. Scavalca l'arco di Dolabella
       (js/monumenti.js). Fino al Patriarchio (x 156) è la Claudia che serve il Laterano e Adriano I la rifà; oltre, per ipotesi, resta in rovina dopo il 537. */
    /* Misure (27 novembre 2026, sera; Platner e Ashby, Arcus Neroniani, letta quel giorno): «The arches have a span of 7.75 metres and the piers are 2.30 long and 2.10 thick, the
       maximum height being 16 metres». Prima questa linea aveva le campate delle altre (passo 3,2: arcate di 32 m, spesse 8) e sopra l'arco di Dolabella il canale stava a 21 m
       dal suolo: la muratura sopra l'arco era alta più del doppio dell'arco e sembrava una torre. Ora: passo di 10 m (luce più pila), spessore 2,3 m (larga), e dal punto 87,1,81,7
       fino al Palatino il canale scende a 15,6 m sopra il suolo dell'arco, sotto il massimo della fonte (al Palatino il terreno del modello non lo lascia scendere di più). Altrove
       le arcate del modello restano più alte di 16 m: è il rilievo accentuato 1,8 volte. Il tracciato attorno all'arco sta sui resti di OpenStreetMap (vie 140343272, 375849541,
       375705486 a nord-ovest dell'arco, 112174949 a sud-est; grezzi/osm-celio-foro.json, query q17.txt): corre lungo l'asse dell'arco e incrocia la via di San Paolo della Croce
       sull'arco con un angolo di circa venti gradi, da nord della strada a ovest a sud della strada a est. Gruppo 3: i crolli si decidono per tratti lunghi come prima.
       fila2: una sola fila di arcate su pile alte, come i resti; la seconda fila solo dove la pila supera i 25 m (la valle fra Celio e Palatino, «with two tiers of arches»). */
    /* 4 dicembre 2026: il ramo parte 3,5 m a ovest dello spigolo della Claudia (prima dallo spigolo stesso, dove le sue prime arcate entravano in quelle della Claudia) e lì sta
       una pila sola, dal suolo al canale, per tutte e tre le arcate (PILA_NODO, qui sotto): Ashby 1935, p. 244, «The branch began where the aqueduct turned at right-angles from north
       to east immediately before reaching the Porta Maggiore», e p. 242 conta le pile della Claudia «from the pier at the turn near Porta Maggiore». Forma e misura della pila sono uno
       schema. Fra x 87 e 120 la linea passava sopra la via di Santo Stefano Rotondo (strada 20) per 120 m: ora le corre accanto, a sud, a 9-10 m dal suo asse (tre punti nuovi,
       ipotesi come il punto 120,70). Il punto 71,1,66,9 (dove la linea piega verso il Palatino) cadeva sull'asse della strada 31, con la pila sulla carreggiata: ora sta 11 m più a
       ovest, fuori dalla via (schema). */
    {passo:1, larga:.23, gruppo:3, fila2:2.5, min:.8, morto:function(x){ return x<156; }, p:[[244.56,17.33,9.74,'a'],[241,16.6,9.73,'a'],[234.6,18.1,9.71,'a'],[226,22,9.69,'a'],[220,27,9.67,'a'],[208,36.3,9.63,'a'],
      [204.5,39.3,9.62,'a'],[196.2,45.7,9.59,'a'],[186,51.3,9.56,'a'],[176.9,54.4,9.53,'a'],[156.7,57.1,9.46,'a'],[120,70,9.2,'a'],[110,73.6,8.96,'a'],[101,77.6,8.74,'a'],[94,80.4,8.57,'a'],[87.1,81.7,8.4,'a'],[82.16,76.83,8.35,'q',.65,.89,.52],
      [81.56,76.29,8.348,'a'],[76.1,71.7,8.34,'a'],[70,66.7,8.335,'a'],[37,60.4,8.32,'a'],[32,59.4,8.31,'a'],[26,54,8.3]]},
    /* 6. Il ramo dell'Aniene Nuovo per il ninfeo di Alessandro (aggiunto il 27 novembre 2026, notte, come ramo della Giulia; corretto il 1° dicembre, qui sotto). Platner e Ashby, Aqua Iulia: «a branch ran to the Nymphaeum Alexandri (q.v.) of which
       some arches still remain in the Piazza Guglielmo Pepe» (OpenStreetMap, via 97834048, «Acquedotto Julio»); la voce aggiunge che per un'altra livellazione il ramo potrebbe venire
       dalla Claudia o dall'Anio Novus. Qui parte dalla linea della Marcia, che porta anche la Giulia, sulla retta che unisce i resti di piazza Pepe ai trofei di Mario (js/monumenti.js):
       dove si staccasse, che corresse diritto e le quote sono uno schema; le misure sono quelle degli archi neroniani. Senz'acqua dal 537, come il ninfeo; le arcate di piazza Pepe
       sono in piedi oggi e non cadono. */
    /* 1° dicembre 2026: è un ramo dell'Aniene Nuovo, non della Giulia. Ashby, The Aqueducts of Ancient Rome (1935), p. 297, «(f) The Aqueduct of Piazza Guglielmo Pepe»: il ramo
       per il ninfeo di Alessandro «has been attributed to both Aquae Alexandriana and Iulia; but the question depends on levels, and these seem decisive for the Anio Novus»; il
       canale sulle arcate sta a «64.33 m.», «which makes it quite impossible that it can have conveyed any water but that of the Anio Novus» (p. 319, nota 5: la Giulia a porta
       Maggiore ha il fondo a 59,04 m, l'Alessandrina a 47,07); «thirty-four piers extending over 365 m.», pile di «2.90 by 2.95 m. at the base», rinforzate più tardi «with a
       double row of arches, at 8.47 m. and 20.73 m. from the ground». Du Pérac lo disegna «almost completely preserved between the main aqueducts and the nymphaeum». Ora il ramo
       parte dalla linea 0 (Claudia e Aniene Nuovo, che corrono sulle stesse arcate) alla piscina dietro gli orti di Pallante, dove quella linea finisce: il punto in cui si staccava
       la fonte non lo dice (schema). Il tratto da piazza Pepe al ninfeo resta quello di prima. Passo 10,7 m (365 m diviso 34 pile) e pile larghe 2,9 m, dalla fonte; prima passo 10
       e pile di 2,3. Quote: appena sotto la piscina, perché l'acqua scenda; in piazza Pepe il canale sta così circa 18 m sopra il suolo del modello, meno dei più di 20,7 m che la
       fonte lascia intendere (il ramo non può stare più in alto della linea da cui parte, e il rilievo del modello è accentuato 1,8 volte). Prima partiva dalla Marcia a 9,44-9,3.
       Acqua: come la Claudia, il ramo la perde nel 537; Adriano I rifà la Claudia per il Laterano (Liber Pontificalis), ma nessuna fonte letta dice che il ramo per il ninfeo
       fu rifatto: resta asciutto, come il ninfeo (scelta, detta in scheda). */
    /* 4 dicembre 2026: il ramo comincia sulla faccia della piscina (prima nel suo centro, dove la prima arcata entrava nell'ultima della Claudia) e finisce sulla faccia est dei trofei
       di Mario (prima 22 m prima, col canale a 18 m dal suolo nel vuoto). Il tratto da piazza Pepe in poi resta diritto: piega di due gradi per arrivare al ninfeo (schema). */
    {passo:1.07, larga:.29, gruppo:2, min:.8, morto:true, resti:[[181.5,-36.9,2.6]], p:[[237.65,-14.66,9.73,'a'],[181.5,-36.9,9.72,'a'],[153.34,-30.7,9.71]]}];
  /* 27 novembre 2026, notte: ogni linea ha il suo generatore di numeri a caso (prima solo la 5): cambiare una linea non sposta i crolli delle altre. CIMA da 0,48 a 0,52 perché
     l'arco è più largo (luce 0,775 del passo, come i 7,75 m su 10 degli archi neroniani; prima 0,6). */
  var el=[], rndN=RM.casuale(5375), GEN=LINEE.map(function(l,li){ return li===5?rndN:RM.casuale(537+li*7919); }), PEZZI=new RM.Costruttore(), ATTICI_CADUTI=[];
  /* attico sopra una porta o sopra un arco: da sopra il fornice (alto «sotto») fino alla sommità del canale; per le porte anche le due pile ai lati del passaggio */
  /* Sopra un arco che c'era già (a[5]: il suo orientamento, a[6]: la sua profondità; 27 novembre 2026, l'arco di Dolabella): la muratura sta sulla pianta dell'arco, di mattone come
     gli archi neroniani, e non più larga di lui; prima era un blocco di travertino più profondo dell'arco (0,95 contro 0,52) e girato sul tracciato, che da vicino lo copriva come
     un pilone. Platner e Ashby, Arcus Dolabellae et Silani: l'arco «is usually supposed to have been built to support a branch of the aqua Marcia …, and afterwards to have been used
     by Nero in his extension of the aqua Claudia, the arcus Neroniani»: il canale gli passava sopra. Il contorno dell'arco su OpenStreetMap (Nominatim, «Porta Caelimontana») dà
     l'orientamento del modello (0,89). Altezza e forma della muratura sopra l'arco sono uno schema. Dal 27 novembre 2026, sera, il canale sopra l'arco sta a 15,6 m dal suolo
     (prima 21): la fonte dà 16 m come altezza massima degli archi neroniani e nessuna altezza in questo punto; è la stessa delle arcate accanto. */
  /* Quote rese, in unità di scena. Il rilievo 1,8× obbliga a un compromesso fra fonti, terreno e raccordi. Le quote di simulazione restano in el. */
  function quotaResa(li,q){
    if(li===0) return 8.68+(q-9.735)*.70;
    if(li===1) return 8.56+(q-9.4325)*.62;
    if(li===5) return Math.min(q,8.53+(q-9.74)*.085);
    if(li===6) return 10.05+(q-9.73);      // Ashby p. 297: archi di rinforzo a 8,47 e 20,73 m dal suolo, dunque il canale ad almeno 21 m sul pianoro dell'Esquilino; sul rilievo del modello sta più in alto della Claudia abbassata (limite detto nel rapporto)
    return q;
  }
  function attico(a,b,sotto,pile,li){
    var mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2, L=Math.hypot(b[0]-a[0],b[1]-a[1]), y0=RM.h(mx,mz)-.3, su=(quotaResa(li,a[2])+quotaResa(li,b[2]))/2-y0, sopraArco=a[5]!=null, dp=sopraArco?a[6]:.95;
    var dove=PEZZI; if(a[7]){ dove=new RM.Costruttore(); ATTICI_CADUTI.push({B:dove,fino:a[7]}); }      // a[7]: l'anno in cui l'attico cade con l'arco (la Vergine sull'arco di Claudio)
    /* Le due porte che sono archi d'acquedotto (28 novembre 2026; Platner e Ashby, Porta Praenestina e Porta Tiburtina): prima qui c'erano due pile e un vano piatto. Porta Maggiore:
       «a double arch of the Aqua Claudia and Anio Novus … The whole structure is of travertine, 32 metres high and 24 wide, and the two principal arches are 14 metres high, 6.35
       wide»; nel pilone di mezzo un archetto basso, sopra di lui e nei piloni dei lati altre aperture ad arco con semicolonne; l'attico diviso in tre fasce. Dal 30 dicembre 2026 è al posto
       vero e lunga 32 m, con i fornici a 7,1 m dal centro (impronta OpenStreetMap, way 998191655; Richmond 1930, fig. 40). Porta Tiburtina: l'arco di Augusto dei tre acquedotti; luce e altezza non sono date (schema). */
    var forma=pile&&Math.hypot(mx-247.86,mz-11.91)<1?'claudio':pile&&Math.hypot(mx-207.7,mz+55.3)<2?'augusto':null;
    if(forma) sotto=forma==='claudio'?1.75:1.09;
    if(su<sotto+.05) return;
    dove.dentro(mx,y0,mz,sopraArco?a[5]:Math.atan2(-(b[1]-a[1]),b[0]-a[0]),function(B){
      if(forma==='claudio'){ RM.muroForato(B,L,sotto,.95,[[-.71,.635,1.7],[.71,.635,1.7]],P.travertino,0);
        B.infisso='no'; [-1,1].forEach(function(k){ [0,-(L/2-.3),L/2-.3].forEach(function(x){ B.aperture(x-k*.12,k*.48,x+k*.12,k*.48,1,1.05,.42,.18); }); }); B.infisso=null;      // le aperture con le semicolonne, sopra l'archetto e nei piloni dei lati
        [.6,1.2].forEach(function(y){ B.scatola(L+.1,.05,1.0,0,sotto+y,0,P.travertino); });      // le fasce che dividono l'attico in tre
      }
      else if(forma==='augusto') RM.muroForato(B,L,sotto,.95,[[0,.55,1.0]],P.travertino,0);
      else if(pile) B.scatola(.62,sotto,.95,-(L/2-.31),0,0,P.travertino).scatola(.62,sotto,.95,L/2-.31,0,0,P.travertino);
      if(sopraArco) B.scatola(L-.04,su-sotto-.12,dp-.06,0,sotto,0,P.mattone).scatola(L,.12,dp,0,su-.12,0,P.travertino);      // muratura neroniana appena arretrata dal filo dell'arco (20-30 cm), il canale in cima
      else B.scatola(L,su-sotto,.95,0,sotto,0,P.travertino).scatola(L+.12,.07,1.05,0,su-.07,0,P.travertino);
    });
  }
  /* castello d'acqua alla fine di una linea: posizione dalle fonti dette sopra, forma e misure indicative */
  function castello(q,ultimo,li){
    var y=RM.h(q[0],q[1])-.2, su=ultimo==='s'?1.1:ultimo==='m'?.6:Math.max(1.1,(li===0?quotaResa(6,9.73):quotaResa(li,q[2]))-y+.1);      // dopo una traccia bassa (la Traiana) un castello basso
    PEZZI.scatola(1.3,su,1.3,q[0],y,q[1],li===2?RM.col(0x9a9282):P.mattone).scatola(1.42,.08,1.42,q[0],y+su,q[1],li===2?P.travertino:P.tufo);
  }
  /* 4 dicembre 2026: una pila sta sulla carreggiata di una via? (la pianta della pila, un po' allargata, provata in nove punti con RM.quotaStrada) */
  function suVia(x,z,ux,uz,mL,mW){
    for(var i=-1;i<=1;i++) for(var j=-1;j<=1;j++){ if(RM.quotaStrada(x+ux*mL*i-uz*mW*j,z+uz*mL*i+ux*mW*j)!=null) return true; }
    return false;
  }
  /* 10 dicembre 2026: la sorte della linea 0 per POSTO. Con le pile vere (passo 9,52 invece di 10) e il tratto nuovo lungo le mura il numero delle campate cambia, e i numeri a caso
     pescati per indice avrebbero spostato i crolli del 537 e dell'incuria su tutta la linea (nel 540: 61 campate giù invece di 164). Qui si rifà, senza disegnarla, la linea 0 di prima
     (vertici, passo 10 m, pile di 2,3 m, archi larghi sopra le vie) col suo generatore, e ogni campata nuova prende i numeri della campata di prima più vicina: fuori dal tratto toccato
     i crolli restano dove erano. VECCHIA0: i vertici della linea 0 fino al 10 dicembre 2026. */
  var VECCHIA0=[[436,228.2],[423.5,210.9],[412.2,177.7],[397.1,139.7],[389.3,127.2],[376.9,101.4],[350.6,75],[336,70.6],[318,63.4],[302.1,56.8],[275.9,40.7],[264.9,29.7],[244.9,17.4],[248.12,11.04,'p'],
      [249.48,8.36],[246.6,4.4],[242.5,-4.5],[238.3,-14.4]], SORTE0=(function(){ var g=RM.casuale(537), V=[], S={}, i, kk, jj;
    for(i=0;i<VECCHIA0.length-1;i++){ var a=VECCHIA0[i], b=VECCHIA0[i+1]; if(a[2]==='p') continue;
      var L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=Math.max(1,Math.round(L)), ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L, lc=L/n, tagli=[0], s0=0;
      var pv=function(q){ var px=a[0]+(b[0]-a[0])*q/n, pz=a[1]+(b[1]-a[1])*q/n; return Math.hypot(px-248.3,pz-11.2)>3&&suVia(px,pz,ux,uz,.1425*lc,.145); };      // 30 dicembre 2026: la Prenestina spostata al fornice di porta Maggiore non deve cambiare la conta di prima (se no tutti i crolli dopo cambiano)
      for(kk=1;kk<=n;kk++){ if(RM.quotaStrada&&kk<n&&pv(kk)){ jj=kk; while(jj<n&&pv(jj)) jj++; if((jj-s0)*lc<=3.3){ tagli.push(jj); s0=jj; kk=jj; continue; } } tagli.push(kk); s0=kk; }
      for(var q=0;q<tagli.length-1;q++){ var k=tagli[q], t=(k+(tagli[q+1]-k)/2)/n; V.push({x:a[0]+(b[0]-a[0])*t, z:a[1]+(b[1]-a[1])*t, rot:g(), bl:i*100+Math.floor(k/18), bc:i*100+Math.floor(k/9)}); } }
    V.forEach(function(v){ v.b=S[v.bl]||(S[v.bl]=[g(),g(),g(),g()]); v.c=S['c'+v.bc]||(S['c'+v.bc]=[g(),g()]); });
    var f=function(x,z){ var m=null, md=1e9; V.forEach(function(v){ var dd=Math.hypot(v.x-x,v.z-z); if(dd<md){ md=dd; m=v; } }); return m; }; f.S=S; return f; })();      // f.S: i numeri dei blocchi di prima, che la linea 1 condivideva (stesse chiavi), più sotto
  LINEE.forEach(function(l,li){
    var ord=0;
    for(var i=0;i<l.p.length-1;i++){
      var a=l.p[i], b=l.p[i+1], tipo=a[3], L=Math.hypot(b[0]-a[0],b[1]-a[1]), n=a[9]||Math.max(1,Math.round(L/l.passo)), ang=Math.atan2(-(b[1]-a[1]),b[0]-a[0]), ux=(b[0]-a[0])/L, uz=(b[1]-a[1])/L;
      if(tipo==='p') attico(a,b,1.3,true,li);
      if(tipo==='q') attico(a,b,a[4],false,li);
      /* 4 dicembre 2026: sopra una porta che è un arco d'acquedotto (porta Maggiore, porta Tiburtina) il canale corre sull'attico; qui una campata finta, mai disegnata, che dice
         alle prove che la linea continua (prima il collaudo contava due capi nel vuoto per ogni porta). Non pesca numeri a caso e non tocca i crolli delle altre campate. */
      if(tipo==='p'){ var gx=(a[0]+b[0])/2, gz=(a[1]+b[1])/2;
        el.push({li:li,ord:ord+.5,perso:false,x:gx,z:gz,ang:ang,len:L,y:Math.min(RM.h(gx,gz),(RM.hSuolo||RM.h)(gx,gz))-.2,cima:(a[2]+b[2])/2,suolo:false,larga:l.larga,porta:true,fermo:true,pend:0,vis:true,rot:0,blocco:-1,blocchetto:-1}); }
      if(tipo!=='a'&&tipo!=='m'&&tipo!=='w'){ ord+=2; continue; }
      if(tipo==='w') n=1;      // 'w': una campata sola dove la linea passa una via su un arco che c'è ancora (l'arco di Druso); a[4] spessore, a[5] non cade
      /* 4 dicembre 2026: dove una pila cadrebbe sulla carreggiata di una via, le campate accanto si uniscono in un arco solo più largo, fino a 33 m (Platner e Ashby, Arcus Neroniani:
         «Where the aqueduct crossed streets, the arches were wider»). Solo dove serve: altrove le pile restano dov'erano. Se non basta, resta com'era (riserva). */
      var tagli=[0], kk, jj, s0=0, lc=L/n, mW=(a[4]||l.larga)/2+.03;
      var pilaVia=function(q){ var t=q/n; return suVia(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,ux,uz,l.pila?l.pila/2+.03:.1425*lc,mW); }      // l.pila: la pila vera della linea 0 (4,02 m)
      for(kk=1;kk<=n;kk++){
        if(tipo==='a'&&!l.sotto&&RM.quotaStrada&&kk<n&&pilaVia(kk)){ jj=kk; while(jj<n&&pilaVia(jj)) jj++; if((jj-s0)*lc<=3.3){ tagli.push(jj); s0=jj; kk=jj; continue; } }
        tagli.push(kk); s0=kk;
      }
      for(var q=0;q<tagli.length-1;q++){
        var k=tagli[q], sp=tagli[q+1]-k, t=(k+sp/2)/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t, len=L*sp/n, y=RM.h(x,z), ya=RM.h(x-ux*len/2,z-uz*len/2), yb=RM.h(x+ux*len/2,z+uz*len/2), m=tipo==='m', hsD=RM.hSuolo||RM.h, giu=m?y:Math.min(y,ya,yb,hsD(x,z),hsD(x-ux*len/2,z-uz*len/2),hsD(x+ux*len/2,z+uz*len/2));      // 3 dicembre 2026: il piede delle pile scende fino al suolo come è DISEGNATO (RM.hSuolo), non solo fino a RM.h: accanto al tempio di Claudio 49 campate degli archi neroniani restavano sospese fino a 12 m, perché lì il terreno disegnato sta più in basso di RM.h
        var cima=m?y+l.suolo:Math.max(a[2]+(b[2]-a[2])*t,y+(l.min||0)), morto=typeof l.morto==='function'?l.morto(x,z):!!l.morto;
        var gr=l.gruppo||1, cas=GEN[li];      // ogni linea il suo generatore (qui sopra)
        var fermo=!!a[5]||(l.resti||[]).some(function(r){ return Math.hypot(x-r[0],z-r[1])<r[2]; });      // in piedi oggi: non cade mai (perde solo l'acqua)
        /* 4 dicembre 2026, testate: dove il canale entra sotto terra o ne esce (accanto a un tratto 's'), la campata è un muro pieno dal suolo al canale e non un arco aperto sul vuoto
           (la Vergine dove esce dal colle a Capo le Case, la Marcia dopo porta Tiburtina); e le campate basse, che prima non si disegnavano (canale a meno di 3 m), sono un muretto pieno
           finché il canale sta sopra il suolo (l'Antoniniano a piazza Galeria): così la linea arriva a terra invece di cominciare a mezz'aria. Forma: uno schema. */
        var gmax=Math.max(hsD(x,z),hsD(x-ux*len/2,z-uz*len/2),hsD(x+ux*len/2,z+uz*len/2)), testa=!m&&((q===0&&i>0&&l.p[i-1][3]==='s')||(q===tagli.length-2&&b[3]==='s')), pieno=!m&&(testa||(cima-y<=.3&&cima-gmax>.02));
        el.push({li:li,ord:ord++,perso:morto,x:x,z:z,ang:ang,len:len,y:giu-.2,cima:cima,suolo:m,pieno:pieno,sotto:!!l.sotto||a[8]==='sotto',larga:a[4]||l.larga,pila:l.pila,fila2:l.fila2,fermo:fermo,arco:tipo==='w',pend:m?Math.atan2(yb-ya,len):0,vis:m||cima-y>.3||pieno,vec:li===0?SORTE0(x,z):null,rot:li===0?SORTE0(x,z).rot:cas(),blocco:li*1000+i*100+Math.floor(k/(6*gr)),blocchetto:li*1000+i*100+Math.floor(k/((morto?6:3)*gr))});
      }
    }
    if(l.castello) castello(l.p[l.p.length-1],l.p[l.p.length-2][3],li);
  });
  /* PILA_NODO (4 dicembre 2026): la pila allo spigolo della Claudia prima di porta Maggiore, dove comincia il ramo neroniano (linea 5); vedi il commento della linea 5 */
  (function(){ var nx=244.9, nz=17.4, ny=Math.min(RM.h(nx,nz),(RM.hSuolo||RM.h)(nx,nz))-.2, top=quotaResa(0,9.76);
    PEZZI.dentro(nx,ny,nz,Math.atan2(12.3,-20),function(B){ B.scatola(.5,top-ny-.1,.5,0,0,0,P.tufo).scatola(.56,.1,.56,0,top-ny-.1,0,P.travertino); }); })();
  /* RIPARA e INCURIA, per linea: quota dei tagli riparati dopo il 554; quota dei tratti che cedono per incuria fra VI e VIII secolo. VENTI: le linee «rotte da vent'anni» del
     Liber Pontificalis, la Marcia (Iobia) e la Sabbatina, di nuovo rotte probabilmente nell'assedio di Astolfo. I tratti in rovina (perso) non si riparano e cedono di più. */
  var sorte=Object.assign({},SORTE0.S), RIPARA=[.5,.85,.4,1,0,.5,0], INCURIA=[.3,.2,.35,.1,.2,.3,.2], VENTI={1:1,3:1};      // sorte: le chiavi dei blocchi della linea 0 di prima (1000-1699) coincidono con quelle della linea 1, che ne usava i numeri: restano
  el.forEach(function(e){
    if(e.porta){ e.taglio=e.ripara=e.cede=e.rotto756=e.rifatto=9999; return; }      // la campata finta sopra una porta non pesca numeri
    var cas=GEN[e.li], b=e.vec?e.vec.b:sorte[e.blocco]||(sorte[e.blocco]=[cas(),cas(),cas(),cas()]), c=e.vec?e.vec.c:sorte['c'+e.blocchetto]||(sorte['c'+e.blocchetto]=[cas(),cas()]);      // e.vec: la linea 0 pesca per posto (SORTE0)
    e.taglio=b[0]<.4?536.5+b[1]*.48:9999;
    e.ripara=e.taglio<9999&&!e.perso&&b[2]<RIPARA[e.li]?556+b[3]*50:9999;
    e.cede=c[0]<(e.perso?.45:INCURIA[e.li])?570+c[1]*190:9999;
    e.rotto756=VENTI[e.li]&&b[1]<.45?756+b[3]*.4:9999;
    e.rifatto=e.perso?9999:774+b[3]*5.5;
    if(e.fermo){ e.taglio=e.ripara=e.cede=e.rotto756=9999; }      // dopo le estrazioni, così i numeri delle altre campate non cambiano
  });
  /* La Vergine sulla via Lata (27 novembre 2026). Platner e Ashby, Arcus Claudii (2): l'arco «formed part of the aqua Virgo, where this aqueduct crossed the via Lata, just north
     of the Saepta. It seems to have been in ruins as early as the eighth century»; Aqua Virgo: «It was repaired by Hadrian I», e il Liber Pontificalis (vita di Adriano I, c. LXV,
     Duchesne I, p. 505) dice la forma Virginis «demolita atque a ruinis plena», tanto che «vix modica aqua in urbe Roma ingrediebat», rifatta «a noviter» fino a dissetare «poene
     totam civitatem». Prima il modello faceva crollare l'arco nel 700 e lasciava il canale intatto ai suoi lati e sopra. Ora con l'arco (700, anno scelto) cadono la campata
     che lo tocca da ogni lato e l'attico; le arcate oltre la via Lata, verso i Saepta, restano senza canale e Adriano I non le rifà, perché l'arco resta in rovina: dove portasse
     l'acqua rifatta da Adriano, la fonte non lo dice. Sono scelte, dette nella scheda dell'arco. */
  el.forEach(function(e){ if(e.li!==2) return; var dA=Math.hypot(e.x+34.81,e.z+75.79);
    if(dA<2.6){ e.cede=Math.min(e.cede,700); e.rifatto=9999; e.cadeArco=true; }
    if(e.x<-35){ e.spentaDa=700; e.rifatto=9999; } });
  el=el.filter(function(e){ return e.vis; }); RM.campateAcquedotti=el;          // sotto le arcate non si costruisce (js/citta.js)
  var tel=RM.telDef||RM.piccolo, BASE=P.tufo, r=.3875, rC=.29, c=.444, cC=.35, tetto=.52, tettoC=.69;
  var LATERIZIO=new THREE.Color(.36,.36*.59,.36*.344), MARMO_DRUSO=RM.col(0xc9c1ae);
  var PIETRA_L=[RM.col(0x958b7b),LATERIZIO,RM.col(0x9a9282),BASE,LATERIZIO,LATERIZIO,LATERIZIO];
  var TINTA=new THREE.Color(), N=el.length, DRUSO_TARDO=new RM.Costruttore(), DRUSO=new RM.Costruttore();
  var MATTONI_RIPRESA=new THREE.Color(.30,.30*.57,.30*.342), PIETRA_RIPRESA=RM.col(0x877b69);
  function tono(f,tipo){ var col=BASE.clone().multiplyScalar(f); if(tipo!=null) col.tipo=tipo; return col; }
  /* Contorno esterno dello speco e delle cornici, senza piani sovrapposti fra due corsi. */
  function fasce(B,lista){
    lista.forEach(function(a,i){
      var x=.5, y=a[0], z=a[1], b=lista[i+1];
      if(!b) return;
      var h=b[0], w=b[1], col=a[2];
      if(h>y) B.quad([-x,y,z],[x,y,z],[x,h,w],[-x,h,w],col).quad([x,y,-z],[-x,y,-z],[-x,h,-w],[x,h,-w],col);
      else if(w!==z) B.quad([-x,y,z],[x,y,z],[x,y,w],[-x,y,w],col).quad([-x,y,-w],[x,y,-w],[x,y,-z],[-x,y,-z],col);
    });
    var a=lista[lista.length-1], x=.5, y=a[0], z=a[1];
    B.quad([-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z],a[2]);
  }
  function volta(B,luce,alto,mezzo,prof,spalla,col,ghiera,negliArchi,div,continua){
    var s, n=div||(tel?12:16);
    function punto(t,d,z){ return [(luce+d)*Math.cos(t),Math.min(alto,(luce+d)*Math.sin(t)),z]; }
    function spigolo(p){ return [p[0],alto,p[2]]; }
    var ril=mezzo-luce, corona=Math.min(luce*.18,alto-luce-.007,ril*.49), g=prof*1.065;
    [-1,1].forEach(function(f){
      var x=f*(luce+corona), x1=f*mezzo;
      [-1,1].forEach(function(l){ var z=l*prof; B.quad([x,0,z],[x1,0,z],[x1,alto,z],[x,alto,z],col); });
    });
    for(s=0;s<n;s++){
      var t0=PI*(1-s/n), t1=PI*(1-(s+1)/n), a=punto(t0,0,prof), b=punto(t1,0,prof), na=punto(t0,0,-prof), nb=punto(t1,0,-prof);
      B.quad(a,na,nb,b,negliArchi);
      [-1,1].forEach(function(f){
        var z=f*prof, p0=punto(t0,corona,z), p1=punto(t1,corona,z);
        if(continua && tel){
          var meta=n/2, punta=spigolo(punto(s<meta?PI:0,corona,z));      // ogni metà del timpano lontano è piana, un ventaglio conserva tutto il contorno
          B.tri(p0,p1,punta,col);
          if(s===meta-1 && p1[1]<alto) B.tri(p1,spigolo(p1),punta,col);
          if(s===meta && p0[1]<alto) B.tri(p0,punta,spigolo(p0),col);
        } else B.quad(p0,p1,spigolo(p1),spigolo(p0),col);
        if(continua){ B.quad(punto(t0,0,z),punto(t1,0,z),p1,p0,continua); return; }      // la ghiera lontana conserva l'anello e il colore medio sul filo della luce
        var rid=Math.min(.016,.0045/luce), tA=t0-rid, tB=t1+rid, chiave=s===Math.floor(n/2), c=ghiera(s,chiave);
        var q0=punto(tA,.0025,g*f), q1=punto(tB,.0025,g*f), q2=punto(tB,corona*.96,g*f), q3=punto(tA,corona*.96,g*f);
        B.quad(punto(t0,0,z),punto(t1,0,z),p1,p0,spalla).quad(q0,q1,q2,q3,c);
        if(!tel) B.quad(punto(tA,0,z),punto(tB,0,z),q1,q0,c);
      });
    }
  }
  function arcata(claudia,canale,resti,leggera){
    var B=new RM.Costruttore(), alto=claudia?cC:c, luce=claudia?rC:r;
    var muratura=tono(1), letto=tono(.74,.49), intradosso=tono(1.14,.49);
    var conci=Array.from({length:8},function(_,i){ return tono(1.0+.12*RM.grana(i+13,36),.49); });
    volta(B,luce,alto,.5,.5,letto,muratura,function(i,k){ return k?tono(1.14,.49):conci[i%8]; },intradosso,
      leggera?8:0,leggera?tono(1.04,.49):null);      // otto spicchi come nel velo, stesse imposte, stesso raggio e stesse cornici
    var ombra=tono(.82,.49), cornice=tono(.99,.49), fine=canale?(claudia?tettoC:tetto):c+.043;      // cornici dello stesso tono della pietra: chiare sembravano nastri appoggiati
    var corso=[[alto,.5,ombra],[alto,.532,ombra],[alto+.018,.532,cornice],[alto+.028,.568,cornice],[alto+.043,.568,ombra]];
    if(canale&&claudia) corso.push([.393,.485,muratura],[.505,.485,cornice],[.505,.529,cornice],[.529,.529,ombra],[.529,.441,muratura],[.655,.441,cornice],[.655,.508,cornice]);      // lo speco di sopra è di conci, non una lastra liscia
    if(canale&&!claudia) corso.push([.487,.506,muratura]);
    if(canale) corso.push([fine,claudia?.508:.506,muratura]);      // le facce di sopra non sono chiare: al sole sembravano nastri bianchi
    fasce(B,corso);
    if(resti) strappo(B,-.5,.5,.389,.42,function(q){ return .02+.19*Math.pow(Math.abs(q-.6)*1.7,2); },.07,41,muratura);      // ciò che resta del canale di sopra caduto: spallette strappate a profilo continuo
    return B.geometria();
  }
  /* Quattro forme di pila spezzata (29 dicembre 2026): la cortina arriva a terra e finisce a quote diverse lungo il giro (gradoni di corsi per la pietra, strappo irregolare per il mattone);
     dentro, un poco più in alto, il nucleo di calcestruzzo a cupola scabra. Niente sbalzi: la sommità sta tutta dentro la base. Varianti 0 e 1 di pietra, 2 e 3 di mattone. Forme: schema. */
  function moncone(variante){
    var B=new RM.Costruttore(), pietra=variante<2, corpo=tono(.99), corpo2=tono(.9), orlo=tono(.86,.09), nucleo=tono(.74,.09), nucleo2=tono(.66,.09);
    var lato=3, N=4*lato, P0=[], h=[], i, k, a0=1.7+variante*1.9, X=.5, Z=.5;
    for(i=0;i<N;i++){ var f=(i%lato)/lato, s=Math.floor(i/lato), px=s===0?-X+2*X*f:s===1?X:s===2?X-2*X*f:-X, pz=s===0?-Z:s===1?-Z+2*Z*f:s===2?Z:Z-2*Z*f; P0.push([px,pz]); }
    for(i=0;i<N;i++){
      var an=2*PI*i/N, gr=RM.grana(i*29+3,variante*13+5), v=.68+(pietra?.07:.035)*Math.cos(an-a0)+(pietra?.16:.05)*(gr-.5);
      v=Math.max(.22,Math.min(.94,v));
      h.push(pietra?Math.round(v/.05)*.05:(i%2?v-.01-.035*RM.grana(i+4,variante+71):v+.005));      // gli scarti sono in parti dell'altezza: su pile di 40 m quelli grandi facevano lame
    }
    function P(j,y,m){ var p=P0[(j+N)%N]; m=m||1; return [p[0]*m,y,p[1]*m]; }
    var mI=pietra?.78:.84, su=[], mezzo=[];
    for(i=0;i<N;i++){ var prima=pietra?h[(i+N-1)%N]:h[i]; su.push(Math.min(.99,Math.max(prima,h[i])+.02+(pietra?.05:.02)*RM.grana(i*7+1,variante*3+11))); }
    for(i=0;i<N;i++) mezzo.push(Math.min(1,su[i]+(RM.grana(i*11+5,variante+31)-.4)*.09));
    for(i=0;i<N;i++){
      k=(i+1)%N;
      var ha=h[i], hb=pietra?h[i]:h[k], col=RM.grana(i+17,variante+2)>.6?corpo2:corpo;
      B.quad(P(i,0),P(i,ha),P(k,hb),P(k,0),col);                              // la cortina
      B.quad(P(i,ha),P(i,ha,mI),P(k,hb,mI),P(k,hb),orlo);                     // il letto di posa o lo strappo
      B.quad(P(i,ha,mI),P(i,su[i],mI),P(k,su[k],mI),P(k,hb,mI),nucleo);       // il nucleo che sporge in alto
      B.quad(P(i,su[i],mI),P(i,mezzo[i],.42),P(k,mezzo[k],.42),P(k,su[k],mI),i%3?nucleo:nucleo2);
      var cy=Math.min(1,(su[0]+su[N>>1])/2+.02*variante-.03);
      B.tri(P(k,mezzo[k],.42),P(i,mezzo[i],.42),[.06*(variante%2?1:-1),cy,.05],i%2?nucleo:nucleo2);
      if(pietra){ var hv=h[(i+N-1)%N]; if(Math.abs(hv-ha)>.01){ var lo=Math.min(hv,ha), hi=Math.max(hv,ha); if(hv>ha) B.quad(P(i,lo),P(i,hi),P(i,hi,mI),P(i,lo,mI),corpo2); else B.quad(P(i,lo),P(i,lo,mI),P(i,hi,mI),P(i,hi),corpo2); } }
    }
    return B.geometria();
  }
  /* Un masso: un parallelepipedo storto e scantonato, girato e piegato, mezzo interrato. */
  function sasso(B,cx,cy,cz,sx,sy,sz,giro,piega,col,seme){
    var co=Math.cos(giro), si=Math.sin(giro), cp=Math.cos(piega), sp=Math.sin(piega), V=[], i;
    for(i=0;i<8;i++){
      var x=((i&1)?.5:-.5)*sx*(.72+.45*RM.grana(seme+i,3)), y=((i&2)?.5:-.5)*sy*(.7+.5*RM.grana(seme+i,7)), z=((i&4)?.5:-.5)*sz*(.72+.45*RM.grana(seme+i,13));
      var x1=x*cp-y*sp, y1=x*sp+y*cp;
      V.push([cx+x1*co+z*si, cy+y1, cz-x1*si+z*co]);
    }
    [[0,1,3,2],[5,4,6,7],[4,0,2,6],[1,5,7,3],[2,3,7,6]].forEach(function(f,k){ B.quad(V[f[0]],V[f[3]],V[f[2]],V[f[1]],k===4?tono(.93*(col||1),.09):tono((k%2?.99:.9)*(col||1),.49)); });
  }
  /* Mucchio di macerie ai piedi di una rottura: blocchi per la pietra, lastroni di muratura per il mattone, di misure diverse e mezzo interrati. In unità del mucchio (x, z fra -0,5 e 0,5). */
  function mucchio(lastre){
    var B=new RM.Costruttore(), n=tel?5:7;
    for(var i=0;i<n;i++){
      var g=RM.grana(i*31+(lastre?5:2),19), g2=RM.grana(i*17+3,lastre?43:47), g3=RM.grana(i*13+1,61), rg=i<2?.12:.18+.34*g, an=i*2.4+g2;
      var s=i<2?.34:.11+.17*g3*g3+.04;
      sasso(B,Math.cos(an)*rg, i<2?.1:.02+.07*(1-rg*1.6), Math.sin(an)*rg*.9, s*(lastre?1.1:1), s*(lastre?.8:1.05)*(i<2?1:.85), s*(lastre?.85:.8), g*6.28, (g2-.5)*(lastre?.7:.55), 1.08+.14*g2, i*11+(lastre?100:0));
    }
    /* sotto i blocchi un cumulo basso di terra e pietrame, perché non stiano posati sul prato come scatole (29 dicembre 2026) */
    var m=tel?6:9, giro=[], alto=[], terra=tono(.93,.09), terra2=tono(.82,.09);
    for(var k=0;k<m;k++){ var a=2*PI*k/m, rr=.4+.14*RM.grana(k*3+1,lastre?67:71), rm=.2+.1*RM.grana(k*5+2,73); giro.push([Math.cos(a)*rr,0,-Math.sin(a)*rr*.85]); alto.push([Math.cos(a+.3)*rm,.09+.09*RM.grana(k*7+3,79),-Math.sin(a+.3)*rm*.85]); }
    for(k=0;k<m;k++){ var j=(k+1)%m; B.quad(giro[k],giro[j],alto[j],alto[k],k%2?terra:terra2).tri(alto[k],alto[j],[0,.17,0],k%3?terra2:terra); }
    return B.geometria();
  }
  /* L'avvio di un arco rimasto su una pila alta: intradosso curvo come l'arco vero, timpano e canale strappati in diagonale col nucleo in vista. Coordinate dell'arcata (x in campate, y in altezze d'arco),
     attacco sul lato -x. fine: quota della sommità strappata sopra la pila. */
  function avvio(luce,fine,cima){
    var B=new RM.Costruttore(), muratura=tono(.99), intr=tono(1.25,.49), nucleo=tono(.82,.09), nucleo2=tono(.72,.09), ghiera=tono(1.08,.49), n=tel?4:6, k, I=[], T=[], th=40*PI/180;
    for(k=0;k<=n;k++){
      var t=PI-th*k/n; I.push([luce*Math.cos(t),luce*Math.sin(t)]);
      var u=k/n, x=I[k][0];
      var alto=fine-(fine-I[k][1]-.07)*Math.pow(u,1.25)+((k&&k<n)?(RM.grana(k*7+2,Math.round(luce*100))-.5)*.09:0);
      T.push([x,Math.max(I[k][1]+.035+.06*u,Math.min(cima,alto))]);      // il capo dello strappo ha uno spessore, non una lama
    }
    var L=-.52, zF=.5, z;
    B.quad([L,0,-zF],[L,0,zF],[L,fine,zF],[L,fine,-zF],muratura);      // la faccia di testa: senza, dalla pila rotta si vedeva il cielo
    [-1,1].forEach(function(f){
      z=f*zF;
      function q4(a,b,c,d,col){ if(f>0) B.quad(a,b,c,d,col); else B.quad(a,d,c,b,col); }
      q4([L,0,z],[I[0][0],I[0][1],z],[T[0][0],T[0][1],z],[L,fine,z],muratura);
      for(k=0;k<n;k++) q4([I[k][0],I[k][1],z],[I[k+1][0],I[k+1][1],z],[T[k+1][0],T[k+1][1],z],[T[k][0],T[k][1],z],muratura);
      for(k=0;k<n-1;k++){ var a=I[k], b=I[k+1], r0=(luce+.055)/luce; q4([a[0],a[1],f*(zF+.02)],[b[0],b[1],f*(zF+.02)],[b[0]*r0,b[1]*r0,f*(zF+.02)],[a[0]*r0,a[1]*r0,f*(zF+.02)],ghiera); }
    });
    for(k=0;k<n;k++) B.quad([I[k][0],I[k][1],-zF],[I[k+1][0],I[k+1][1],-zF],[I[k+1][0],I[k+1][1],zF],[I[k][0],I[k][1],zF],intr);
    B.quad([L,fine,-zF],[L,fine,zF],[T[0][0],T[0][1],zF],[T[0][0],T[0][1],-zF],nucleo);
    for(k=0;k<n;k++){
      var mx=(T[k][0]+T[k+1][0])/2, my=Math.min(cima,(T[k][1]+T[k+1][1])/2+(k%2?.035:-.02));
      B.quad([T[k][0],T[k][1],-zF],[T[k][0],T[k][1],zF],[mx,my,zF*.55],[mx,my+.02,-zF*.6],k%2?nucleo:nucleo2);
      B.quad([mx,my+.02,-zF*.6],[mx,my,zF*.55],[T[k+1][0],T[k+1][1],zF],[T[k+1][0],T[k+1][1],-zF],k%2?nucleo2:nucleo);
    }
    var iN=I[n], tN=T[n], xm=iN[0]+.045, ym=(iN[1]+tN[1])/2;
    B.quad([iN[0],iN[1],-zF],[xm-.02,ym,-zF*.45],[xm,ym,zF*.5],[iN[0],iN[1],zF],nucleo).quad([xm-.02,ym,-zF*.45],[tN[0],tN[1],-zF],[tN[0],tN[1],zF],[xm,ym,zF*.5],nucleo2);
    B.tri([iN[0],iN[1],zF],[xm,ym,zF*.5],[tN[0],tN[1],zF],nucleo).tri([iN[0],iN[1],-zF],[tN[0],tN[1],-zF],[xm-.02,ym,-zF*.45],nucleo);
    return B.geometria();
  }
  /* Lastra a contorno irregolare per rappezzi di mattoni e colature di calcare (x, y fra -0,5 e 0,5, spessore 1). */
  function lastra(){
    /* a corsi di altezza uguale e capi diversi, come una ripresa di mattoni ammorsata a dente nel muro */
    var B=new RM.Costruttore(), n=tel?5:7, i;
    for(i=0;i<n;i++){ var y0=-.5+i/n, y1=y0+1/n, bordo=i===0||i===n-1, x0=-.5+(bordo?.22:.02)+.26*RM.grana(i*5+1,83), x1=.5-(bordo?.2:.02)-.26*RM.grana(i*11+4,89);
      B.quad([x0,y0,.5],[x1,y0,.5],[x1,y1,.5],[x0,y1,.5],BASE).quad([x1,y0,-.5],[x0,y0,-.5],[x0,y1,-.5],[x1,y1,-.5],BASE); }      // lo spessore è di pochi centimetri: bastano le due facce
    return B.geometria();
  }
  /* Pila sbrecciata: a due quote mancano dei blocchi a uno spigolo (l'incavo mostra il nucleo). Stessa impronta della pila intera. */
  function pilaRotta(){
    var B=new RM.Costruttore(), dentro=tono(.64,.09);      // l'incavo in ombra: chiaro sembrava un foro col cielo dietro
    function fascia(y0,y1,pts,colori){ for(var i=0;i<pts.length;i++){ var a=pts[i], b=pts[(i+1)%pts.length]; B.quad([a[0],y0,a[1]],[a[0],y1,a[1]],[b[0],y1,b[1]],[b[0],y0,b[1]],colori&&colori[i]?dentro:BASE); } }
    var intera=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];
    function incavo(y0,y1,sx,sz,lx,lz){
      var p=[[-.5,-.5],[.5,-.5],[.5,.5-lz],[.5-lx,.5-lz*.7],[.5-lx*.8,.5],[-.5,.5]].map(function(q){ return [q[0]*sx,q[1]*sz]; });
      if(sx*sz<0) p.reverse();
      var col=sx*sz<0?[0,1,1,0,0,0]:[0,0,1,1,0,0];
      fascia(y0,y1,p,col);
      var c=[[(.5-lx)*sx,(.5-lz*.7)*sz],[.5*sx,.5*sz],[.5*sx,(.5-lz)*sz],[(.5-lx*.8)*sx,.5*sz]];
      if(sx*sz<0) c.reverse(); B.quad([c[0][0],y0,c[0][1]],[c[3][0],y0,c[3][1]],[c[1][0],y0,c[1][1]],[c[2][0],y0,c[2][1]],dentro).quad([c[0][0],y1,c[0][1]],[c[2][0],y1,c[2][1]],[c[1][0],y1,c[1][1]],[c[3][0],y1,c[3][1]],dentro);
    }
    fascia(0,.31,intera); incavo(.31,.355,1,1,.15,.12); incavo(.355,.39,1,1,.09,.07); fascia(.39,.72,intera); incavo(.72,.75,-1,1,.08,.07); incavo(.75,.8,-1,1,.15,.12); fascia(.8,1,intera);
    B.quad([-.5,1,-.5],[-.5,1,.5],[.5,1,.5],[.5,1,-.5],BASE);
    return B.geometria();
  }
  /* Sottarco di mattoni sotto un arco della Claudia e tamponatura sotto l'imposta: rinforzi tardi (ipotesi, da dire in scheda). Coordinate dell'arcata. */
  function sottarco(){
    var B=new RM.Costruttore(), n=tel?8:12, k, R=rC-.001, r0=rC-.05, col=tono(1), sotto=tono(1.08,.49);
    for(k=0;k<n;k++){
      var a=PI*k/n, b=PI*(k+1)/n;
      B.quad([R*Math.cos(a),R*Math.sin(a),.44],[R*Math.cos(b),R*Math.sin(b),.44],[r0*Math.cos(b),r0*Math.sin(b),.44],[r0*Math.cos(a),r0*Math.sin(a),.44],col).quad([R*Math.cos(a),R*Math.sin(a),-.44],[r0*Math.cos(a),r0*Math.sin(a),-.44],[r0*Math.cos(b),r0*Math.sin(b),-.44],[R*Math.cos(b),R*Math.sin(b),-.44],col);
      B.quad([r0*Math.cos(a),r0*Math.sin(a),-.44],[r0*Math.cos(a),r0*Math.sin(a),.44],[r0*Math.cos(b),r0*Math.sin(b),.44],[r0*Math.cos(b),r0*Math.sin(b),-.44],sotto);
    }
    return B.geometria();
  }
  function box(){ return new RM.Costruttore().scatola(1,1,1,0,0,0,BASE).geometria(); }
  /* Muratura strappata in cima (29 dicembre 2026): profilo continuo a scaglioni bassi e pendenti, con le due facce e il nucleo scabro di sopra; non più dadi in fila, che da lontano erano merli.
     alto(q): l'altezza media fra 0 e 1; salto: quanto varia. Forma: schema. */
  function strappo(B,x0,x1,y0,z,alto,salto,seme,col){
    var n=tel?6:9, k, X=[], H=[], nu=tono(.8,.09), nu2=tono(.7,.09);
    for(k=0;k<=n;k++) X.push(x0+(x1-x0)*k/n+(k&&k<n?(RM.grana(k*3+1,seme+2)-.5)*(x1-x0)/n*.7:0));
    for(k=0;k<n;k++) H.push(y0+Math.max(.012,Math.round((alto((k+.5)/n)+salto*(RM.grana(k*7+3,seme)-.5))/.028)*.028)*(k===0||k===n-1?.6:1));
    for(k=0;k<n;k++){ var a=X[k], b=X[k+1], h=H[k], zb=z*(.62+.25*RM.grana(k*5+2,seme+4));
      B.quad([a,y0,z],[b,y0,z],[b,h,z],[a,h,z],col).quad([b,y0,-z],[a,y0,-z],[a,h,-z],[b,h,-z],col);
      B.quad([a,h,z],[b,h,z],[b,h+.018,zb*.4],[a,h+.018,zb*.4],k%2?nu:nu2).quad([a,h+.018,zb*.4],[b,h+.018,zb*.4],[b,h,-z],[a,h,-z],k%2?nu2:nu);
      if(k&&Math.abs(h-H[k-1])>.005) B.quad([a,Math.min(h,H[k-1]),-z],[a,Math.min(h,H[k-1]),z],[a,Math.max(h,H[k-1]),z],[a,Math.max(h,H[k-1]),-z],nu);
    }
    B.quad([x0,y0,-z],[x0,y0,z],[x0,H[0],z],[x0,H[0],-z],col).quad([x1,y0,z],[x1,y0,-z],[x1,H[n-1],-z],[x1,H[n-1],z],col);
  }
  /* L'arco della via Appia è unico. I 5,50 m della fonte sono usati come luce, conservando il contorno sul tracciato e le quote dello speco. */
  el.forEach(function(e){
    if(!e.arco) return;
    var fondazione=e.y, imp=e.cima-.44, dp=e.larga/2, L=e.len/2, luce=.275, yT=e.cima-fondazione;
    DRUSO.dentro(e.x,fondazione,e.z,e.ang,function(F){
      var piedritto=imp-fondazione, lato=(L-luce);
      [-1,1].forEach(function(f){ F.scatola(lato+.006,piedritto+.01,2*dp, f*(luce+lato/2),0,0,MARMO_DRUSO)
        .scatola(lato+.035,.075,2*dp+.055,f*(luce+lato/2),piedritto-.075,0,P.travertino); });
      F.dentro(0,piedritto,0,0,function(G){ volta(G,luce,.335,L,dp,MARMO_DRUSO.clone().multiplyScalar(.9),MARMO_DRUSO,function(i,k){ return k?RM.col(0xdcd2ba):P.travertino; },RM.col(0xbfb5a6),tel?12:16); });
      F.scatola(2*L+.038,.044,2*dp+.055,0,yT-.105,0,P.travertino)
        .scatola(2*L+.084,.052,2*dp+.108,0,yT-.061,0,MARMO_DRUSO);
      /* le testate della volta ai due capi (29 dicembre 2026: restava aperta e dal fianco si vedeva il dorso) */
      [-1,1].forEach(function(f){ F.quad([f*L,piedritto,-dp],[f*L,piedritto,dp],[f*L,piedritto+.335,dp],[f*L,piedritto+.335,-dp],MARMO_DRUSO); });
      F.fusto=RM.PIETRE.giallo; F.ordine=tel?null:'corinzio';      // sul telefono il capitello semplice: quello corinzio costava 3 ms
      [-1,1].forEach(function(k){ [-1,1].forEach(function(f){
        var x=f*(luce+lato*.55), z=k*(dp+.055), gx=e.x+Math.cos(e.ang)*x+Math.sin(e.ang)*z, gz=e.z-Math.sin(e.ang)*x+Math.cos(e.ang)*z;
        var y=(RM.hSuolo||RM.h)(gx,gz)-fondazione-.018;
        F.scatola(.153,.087,.143,x,y,z,P.travertino);
        F.colonne(x,z,x,z,1,Math.max(.25,yT-y-.205),.056,y+.087);
        F.scatola(.15,.062,.15,x,yT-.119,z-k*.012,P.travertino);      // il risalto della trabeazione sopra ogni colonna
        if(tel) F.scatola(.13,.022,.13,x,y+.087,z,P.travertino).scatola(.14,.045,.14,x,yT-.15,z,P.travertino);      // sul telefono la colonna è semplice: base e capitello a blocco
      }); }); F.fusto=null; F.ordine=null;
    });
    DRUSO_TARDO.dentro(e.x,e.cima-.009,e.z,e.ang,function(F){
      F.scatola(2*L-.065,.094,2*dp-.11,.016,0,0,LATERIZIO);
      /* La muratura più tarda sopra l'arco, rotta (29 dicembre 2026): conci di altezza diversa, pieni per tutto lo spessore, col nucleo scabro in cima; niente falde sottili. Forma: schema. */
      strappo(F,-L+.035,L-.035,.094,dp-.07,function(q){ return .05+.075*(1-Math.abs(q-.55)*1.6); },.07,131,LATERIZIO);
    });
  });
  var mat=RM.matPietra(classe('acquedotti')), maglie={}, ultimo=-1;
  /* Coordinate metriche per i filari della sola muratura a istanze. Le tombe e le parti fisse continuano a usare esattamente il materiale comune. */
  var matI=mat.clone(), prima=mat.onBeforeCompile, chiave=mat.customProgramCacheKey();
  matI.userData.patina=mat.userData.patina; matI.userData.sapere=mat.userData.sapere;
  matI.onBeforeCompile=function(sh,renderer){
    prima(sh,renderer);
    sh.vertexShader=sh.vertexShader.replace('vLoc=position; vNor=normal;',[
      'vLoc=position; vNor=normal;',
      '#ifdef USE_INSTANCING',
      'vLoc*=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));',
      'vLoc.y+=instanceMatrix[3].y;',
      'vLoc.xz+=fract(instanceMatrix[3].xz*vec2(0.2531,0.4621))*vec2(1.12,1.31);',
      '#endif'
    ].join('\n'));
    /* il bugnato dei blocchi di peperino e di tufo (Ashby p. 242 per la Claudia): solco scuro e spigolo di sopra in luce, sugli stessi filari dei conci (1,2 x 0,6 m); il mattone resta liscio; da lontano sfuma. Stesso programma di sopra */
    sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>',[
      '#include <emissivemap_fragment>',
      'if(abs(vNor.y)<0.7){ float bR=vColor.g/max(vColor.r,0.001), bB=vColor.b/max(vColor.r,0.001);',
      '  vec2 bq=vec2(abs(vNor.x)>abs(vNor.z)?vLoc.z:vLoc.x,vLoc.y); float bf=max(fwidth(bq.x),fwidth(bq.y));',
      '  vec2 bm=bq*vec2(3.1,4.3), bi=floor(bm), bs=fract(bm); bs=bs*bs*(3.0-2.0*bs);',
      '  float n00=fract(sin(dot(bi,vec2(12.9,78.2)))*43758.5), n10=fract(sin(dot(bi+vec2(1.0,0.0),vec2(12.9,78.2)))*43758.5), n01=fract(sin(dot(bi+vec2(0.0,1.0),vec2(12.9,78.2)))*43758.5), n11=fract(sin(dot(bi+vec2(1.0,1.0),vec2(12.9,78.2)))*43758.5);',
      '  float mac=mix(mix(n00,n10,bs.x),mix(n01,n11,bs.x),bs.y);',
      '  diffuseColor.rgb*=1.0+0.24*(mac-0.5)*(1.0-smoothstep(0.08,0.2,bf));',      // macchie larghe: nessuna parete è di un tono solo
      '  if(bR>0.5 && bR<0.7 && bB>0.29 && bB<0.4){ float rf=floor(bq.y/0.09), fc=fract(sin(dot(vec2(floor(bq.x/0.23+fract(rf*0.37)),rf),vec2(91.7,47.3)))*4375.5); diffuseColor.rgb*=1.0+0.14*(fc-0.5)*(1.0-smoothstep(0.012,0.03,bf)); }',      // mattone: riprese di fabbrica a fasce
      '  else if(vTipo<0.05){ float bk=1.0-smoothstep(0.006,0.022,bf);',
      '    if(bk>0.0){ float rg=floor(bq.y/0.068); float sf=fract(sin(rg*57.3)*4375.5); float bu=bq.x/0.14+sf; float cp=floor(bu*0.5); float un=step(0.6,fract(sin(dot(vec2(cp,rg),vec2(27.1,61.7)))*4375.5));',
      '      float ux=mix(bu,bu*0.5,un), lw=mix(0.14,0.28,un); float fx=fract(ux); float bx=min(fx,1.0-fx)*lw, cy=fract(bq.y/0.068), by=min(cy,1.0-cy)*0.068; float so=1.0-smoothstep(0.002,0.009,min(bx,by));',
      '      float bh=fract(sin(dot(vec2(floor(ux)+un*31.0,rg),vec2(41.3,289.1)))*43758.5453);',
      '      float lu=smoothstep(0.68,0.86,cy)*(1.0-so), om=(1.0-smoothstep(0.12,0.34,cy))*(1.0-so);',
      '      diffuseColor.rgb*=mix(1.0,(1.0-0.42*so+0.2*lu-0.14*om)*(0.82+0.36*bh),bk); } } }'
    ].join('\n'));
    /* i fianchi stretti delle pile (29 dicembre 2026): l'ombra sfumata della pila vicina li faceva sembrare colonne; hanno invece un sole fisso, un poco ridotto. Stesso programma */
    sh.fragmentShader=sh.fragmentShader.replace('#include <lights_fragment_begin>',function(){ return THREE.ShaderChunk.lights_fragment_begin; });
    var fianchi=sh.fragmentShader.replace(/getShadow\( directionalShadowMap\[ i \][^;]*: 1\.0;/g,function(m){ return m+' directLight.color=mix(directLight.color,soleA*0.55,fiancoA);'; });
    if(fianchi!==sh.fragmentShader) sh.fragmentShader=fianchi.replace(/getDirectionalDirectLightIrradiance\( directionalLight, geometry, directLight \);/g,function(m){ return m+' soleA=directLight.color;'; })
      .replace('void main() {',function(m){ return m+'\n vec3 soleA=vec3(0.0); float fiancoA=step(0.9,abs(vNor.x))*step(vTipo,0.05);'; });
  };
  matI.customProgramCacheKey=function(){ return chiave+'|misure-acquedotti'; };
  function idCampata(c){
    var e=el[c.object.userData.campate[c.instanceId]];
    return e&&e.li===4?'antoniniano':'acquedotti';
  }
  function gruppo(nome,g,capienza,clic){
    var m=istanze(g,matI,capienza); m.count=0; m.userData.campate=[];
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(capienza*3),3).setUsage(THREE.DynamicDrawUsage);
    maglie[nome]=m;
    if(clic!==false) RM.cliccabili.push({maglia:m,id:idCampata});
    return m;
  }
  var geoPila=box(), arcate=gruppo('arcate',arcata(false,true),N), spente=gruppo('spente',arcata(false,false),N), claudia=gruppo('claudia',arcata(true,true),346);
  var pile=gruppo('pile',geoPila,N+100), muri=gruppo('muri',geoPila,N), appoggi=gruppo('appoggi',geoPila,N+100,false);
  var toppe=gruppo('toppe',lastra(),N*3,false), pileR=gruppo('pileR',pilaRotta(),N);
  var mucP=gruppo('mucchiP',mucchio(false),N*2,false), mucM=gruppo('mucchiM',mucchio(true),N*2,false);
  var avvii=gruppo('avvii',avvio(r,tetto,.6),N), avviiC=gruppo('avviiC',avvio(rC,tettoC,.7),346), claudiaR=gruppo('claudiaR',arcata(true,false,true),346), sottarchi=gruppo('sottarchi',sottarco(),346,false);
  var monconi=[0,1,2,3].map(function(v){ return gruppo('monconi'+v,moncone(v),N); });
  var verde=null;
  RM.maglieAcque=maglie;
  RM.livelliArcate.aggiungi(maglie,{
    arcate:function(){ return arcata(false,true,false,true); },
    spente:function(){ return arcata(false,false,false,true); },
    claudia:function(){ return arcata(true,true,false,true); },
    claudiaR:function(){ return arcata(true,false,true,true); }
  },tel);
  function pezzo(B){ var m=B.maglia(mat); m.castShadow=m.receiveShadow=true; RM.scene.add(m); return m; }
  var pezzi=pezzo(PEZZI), druso=pezzo(DRUSO), drusoTardo=pezzo(DRUSO_TARDO); RM.matPietraAcque=mat;
  ATTICI_CADUTI.forEach(function(o){ o.m=pezzo(o.B); });
  RM.cliccabili.push({maglia:druso,id:'antoniniano'},{maglia:drusoTardo,id:'antoniniano'},{maglia:pezzi,id:function(c){
    var p=c.point, q=(RM.porte||[]).filter(function(o){ return (o.id==='portaprenestina'||o.id==='portatiburtina')&&Math.hypot(p.x-o.x,p.z-o.z)<2.2; })[0]; return q?q.id:'acquedotti';
  }});
  function larghezzaPila(e){ return e.pila||(e.li===6?.29:e.len*.225); }
  var quote=el.map(function(e){ return e.suolo?e.cima:quotaResa(e.li,e.cima); });
  var COLORE_TOPPA=new THREE.Color(MATTONI_RIPRESA.r/BASE.r,MATTONI_RIPRESA.g/BASE.g,MATTONI_RIPRESA.b/BASE.b);
  var COLORE_FODERA=new THREE.Color(.85,.76,.63), CALCARE=RM.col(0xb4a98f), COLORE_CALCARE=new THREE.Color(CALCARE.r/BASE.r,CALCARE.g/BASE.g,CALCARE.b/BASE.b), TINTA_P=new THREE.Color(), TINTA_M=new THREE.Color();
  /* Il verde sui canali e ai piedi nell'800 (ipotesi: dove e quanto). Cespugli della stessa forma di quelli della città (cespuglioBasso in js/citta.js, ricopiata perché là è privata),
     col materiale degli alberi: nessun programma nuovo. */
  function cespuglio(n,i,col){
    var punti=[], colori=[], ind=[], m=n+1, k, j;
    function vertice(a,ra,y,t){ punti.push(Math.cos(a)*ra,y,-Math.sin(a)*ra); colori.push(col.r*t,col.g*t,col.b*t); }
    for(k=0;k<n;k++){ var a=k*2*PI/n; vertice(a,.7+.6*RM.grana(i*13+k,111),-.18,.62+.2*RM.grana(k,i+113)); }
    for(k=0;k<m;k++){ var b=k*2*PI/m, al=k===0||k===Math.floor(m/2); vertice(b,al?.3+.3*RM.grana(i+k,117):.45+.6*RM.grana(i*7+k,119),al?.8+.5*RM.grana(k*3,i+121):.35+.55*RM.grana(k*5,i+123),(al?1.25:.82)+.3*RM.grana(i+k*2,127)); }      // contorno frastagliato e toni diversi: lisci sembravano sassi
    k=0; j=0;
    while(k<n||j<m){ var sotto=k%n, sopra=n+j%m; if((k+1)*m<=(j+1)*n){ ind.push(sotto,(k+1)%n,sopra); k++; } else { ind.push(sotto,n+(j+1)%m,sopra); j++; } }
    for(j=1;j<m-1;j++) ind.push(n,n+j,n+j+1);
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(punti,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(colori,3)); g.setIndex(ind); g.computeVertexNormals(); return g;
  }
  function faiVerde(lista){
    var B=new RM.Costruttore(), tinte=[RM.col(0x2c371e),RM.col(0x222e1a),RM.col(0x3a4222),RM.col(0x46472a)];
    lista.forEach(function(p,i){
      var col=tinte[i%4], rg=p[3], lati=tel?4:5;
      for(var k=0;k<(tel?3:6);k++){
        var a=k*2.3+i, d0=k?rg*(.5+.5*RM.grana(i+k,101)):0, sc=k?.34+.36*RM.grana(i*3+k,103):.66;
        var g=cespuglio(lati,i*5+k*3,col).scale(rg*sc,p[4]*sc*(.8+.6*RM.grana(k,i+107)),rg*sc*.85).rotateY(a).translate(p[0]+Math.cos(a)*d0,p[1],p[2]+Math.sin(a)*d0*.6);
        B.lt=4; B.geo(g,col); B.lt=0;
      }
    });
    verde=B.maglia(RM.matPietra()); verde.castShadow=verde.receiveShadow=true; verde.raycast=function(){}; RM.scene.add(verde);
  }
  var svolta=el.reduce(function(i,e,j){ return e.li===0&&Math.hypot(e.x-244.812,e.z-17.718)<1?j:i; },-500);
  var rilievi=el.map(function(e,j){
    var a=e.ang, co=Math.cos(a), si=Math.sin(a), x=e.x-co*e.len/2, z=e.z+si*e.len/2, h=RM.hSuolo||RM.h;
    var g=RM.grana(j*17+2,Math.round(e.x*9-e.z*7)), q=e.len, detriti=[];
    for(var k=0;k<(tel?1:2);k++){
      var u=q*(.27+.24*k)*(.75+.4*g), v=e.larga*(k%2?-.68:.65)*(g*.62+.4), dx=x+co*u+si*v, dz=z-si*u+co*v;
      detriti.push([dx,dz,h(dx,dz),g*2.7+.51*k,.115+g*.07,.078+.056*g,.108+.046*g]);
    }
    return {grana:g, piedeA:h(x,z), piedeB:h(x+co*q,z-si*q), suolo:h(e.x,e.z), cadute:detriti,
      mura:e.li===0&&e.x>244.82&&e.x<279.08&&e.z>17.72&&e.z<38, contrafforte:e.li===0&&(j===svolta-14||j===svolta-15)};
  });
  function impostaDi(e,j,spenta){
    var K=e.li===0?tettoC:spenta?c+.043:tetto;
    return quote[j]-K*Math.min(e.len,Math.max(.15,(quote[j]-rilievi[j].suolo+.025)/K));
  }
  function posa(m,j,ang,x,y,z,l,h,w,col,pend){
    var i=m.count++;
    d.rotation.set(0,ang,pend||0,'XYZ'); d.position.set(x,y,z); d.scale.set(l,h,w); d.updateMatrix();
    m.setMatrixAt(i,d.matrix);
    if(col) m.setColorAt(i,col);
    if(m.userData.campate) m.userData.campate[i]=j;
  }
  /* 21 dicembre 2026 (l'utente, con un video dal PC: «Riesci ad evitare questo effetto sugli acquedotti?»): da lontano una luce di 5-8 m vale pochi pixel, e muovendo la vista le arcate si
     sbriciolavano in puntini che cambiano. Un velo color pietra chiude ogni luce a filo della faccia che guarda la camera (a metà spessore le pile sporgevano e il tremolio restava): è trasparente (e non si disegna) finché la luce è larga almeno 5 pixel, quasi pieno sotto i 2,2; riempiendosi schiarisce verso il colore delle pile, così non resta un disegno a righe.
     Le matrici sono compatte e seguono crolli e riparazioni. Non fa ombra. ?velo=no lo spegne */
  var veli=[];
  if(!/[?&]velo=no/.test(location.search)) (function(){
    var uPx={value:800}, fa=[], fp=[-r,0,0, r,0,0, r,1,0, -r,0,0, r,1,0, -r,1,0], q;
    for(q=0;q<8;q++) fa.push(0,0,0, r*Math.cos(PI*q/8),r*Math.sin(PI*q/8),0, r*Math.cos(PI*(q+1)/8),r*Math.sin(PI*(q+1)/8),0);
    function geo(v){ var g=new THREE.BufferGeometry(), n=[]; for(var i=0;i<v.length;i+=3) n.push(0,0,1); g.setAttribute('position',new THREE.Float32BufferAttribute(v,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3)); return g; }      // una faccia sola: lo shader la porta sul lato che guarda la camera (meno triangoli)
    var m=new THREE.MeshLambertMaterial({color:0x7c6e5a,transparent:true,side:THREE.DoubleSide});
    m.onBeforeCompile=function(sh){ sh.uniforms.uPxVelo=uPx;
      sh.vertexShader='uniform float uPxVelo; varying float vVelo;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z=dot(instanceMatrix[2].xyz,cameraPosition-instanceMatrix[3].xyz)>0.0?0.5:-0.5;').replace('#include <project_vertex>','#include <project_vertex>\n { vec4 cV=modelViewMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0); float pV=length(instanceMatrix[0].xyz)*'+(2*r).toFixed(4)+'*projectionMatrix[1][1]*uPxVelo*0.5/max(0.01,-cV.z); vVelo=1.0-smoothstep(2.2,5.0,pV); if(vVelo<0.02) gl_Position=vec4(2.0,2.0,2.0,1.0); }');
      sh.fragmentShader='varying float vVelo;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n gl_FragColor.rgb*=0.8+0.4*vVelo*vVelo*vVelo*vVelo; gl_FragColor.a*=vVelo*0.93;'); };
    m.customProgramCacheKey=function(){ return 'velo-arcate'; };
    [geo(fa),geo(fp)].forEach(function(g){ var v=new THREE.InstancedMesh(g,m,N+300); v.count=0; v.castShadow=v.receiveShadow=false; v.frustumCulled=false; v.raycast=function(){}; RM.scene.add(v); veli.push(v); });
    RM.veliAcque=veli;      // per le prove: accenderli e spegnerli a camera ferma
    (RM.frame=RM.frame||[]).push(function(){ uPx.value=RM.altoDisegno?RM.altoDisegno():800; });
  })();
  function vicino(i,j){ return j>=0&&j<el.length&&el[j].li===el[i].li&&Math.abs(el[j].ord-el[i].ord)===1; }
  /* 21 dicembre 2026 (l'utente: «quando erano attivi sulla mappa fai vedere l'acqua che scorre sopra?»). Nel vero il canale era coperto (Vitruvio VIII 6, 1; Ashby 1935): l'acqua si vede solo con
     la voce «Acqua negli acquedotti» del menu Strumenti, che è uno schema e lo dice. Corre dove e quando il canale porta acqua: tutte le linee fino al 537; dal 776, come per le vasche dei
     quartieri, Claudia, Marcia e Vergine nei tratti che Adriano I rifà; fra le due date il modello non sa quali andassero. Vita, colore e velocità sono una resa. Spenta non esiste: la maglia
     nasce al primo clic. Da lontano la striscia non scende sotto i 2,6 pixel, perché la rete si legga dalla vista d'insieme. */
  var acqua=null, acquaSi=false, statoA=null, annoA=0, ATTICI_A=[], corsaA=[];
  LINEE.forEach(function(l,li){ var lungo=0; for(var i=0;i<l.p.length-1;i++){ var a=l.p[i], b=l.p[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1]);
    if(a[3]==='q') ATTICI_A.push({li:li,x:(a[0]+b[0])/2,z:(a[1]+b[1])/2,ang:Math.atan2(-(b[1]-a[1]),b[0]-a[0]),len:L,cima:(quotaResa(li,a[2])+quotaResa(li,b[2]))/2,larga:l.larga,fino:a[7]||9999});
    lungo+=L; } });
  function faiAcqua(){
    var n=N+ATTICI_A.length, v=[], g=new THREE.BufferGeometry(), lunghi=new Float32Array(n*2), corsa={};
    function f(p,q,s,t){ [p,q,s,p,s,t].forEach(function(o){ v.push(o[0],o[1],o[2]); }); }
    f([-.5,.02,.5],[.5,.02,.5],[.5,.02,-.5],[-.5,.02,-.5]);
    f([-.5,-.09,.5],[.5,-.09,.5],[.5,.02,.5],[-.5,.02,.5]);
    f([.5,-.09,-.5],[-.5,-.09,-.5],[-.5,.02,-.5],[.5,.02,-.5]);
    g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));
    el.concat(ATTICI_A).forEach(function(e,j){ corsaA[j]=corsa[e.li]||0; corsa[e.li]=(corsa[e.li]||0)+e.len; });
    g.setAttribute('aCorsa',new THREE.InstancedBufferAttribute(lunghi,2).setUsage(THREE.DynamicDrawUsage));
    var uPx={value:800}, m=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6});
    m.onBeforeCompile=function(sh){ sh.uniforms.uPxA=uPx; sh.uniforms.uTempoA=RM.tempoFiume; sh.uniforms.uNotteA=RM.notteFiume;
      sh.vertexShader='uniform float uPxA; attribute vec2 aCorsa; varying vec3 vAcq;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vAcq=vec3(aCorsa.x+(position.x+0.5)*aCorsa.y,position.z,0.0);\n { vec4 cA=modelViewMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0); float ppu=uPxA*0.5*projectionMatrix[1][1]/max(0.1,-cA.z); float kA=max(1.0,2.6/max(0.001,length(instanceMatrix[2].xyz)*ppu)); transformed.z*=kA; transformed.y*=min(kA,6.0); vAcq.z=clamp((14.0-ppu)/10.0,0.0,1.0); }');
      sh.fragmentShader='uniform float uTempoA; uniform float uNotteA; varying vec3 vAcq;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n { float s=vAcq.x; float b=0.0; float c=s-uTempoA*0.9; float p1=sin(c*8.3+2.1*sin(vAcq.y*6.0+c*1.9)+1.7*sin(c*0.83))*sin(c*3.1-vAcq.y*7.0+1.3*sin(c*1.27))+0.35*sin(c*15.0+vAcq.y*11.0); b+=(1.0-vAcq.z)*0.7*smoothstep(0.45,1.05,p1); float p2=fract((s-uTempoA*4.0)/9.0); b+=vAcq.z*smoothstep(0.35,0.75,p2)*(1.0-smoothstep(0.75,0.95,p2)); diffuseColor.rgb=mix(vec3(0.09,0.31,0.38),vec3(0.60,0.82,0.83),clamp(b,0.0,1.0))*(1.0-0.55*uNotteA); }'); };
    m.customProgramCacheKey=function(){ return 'acqua-acquedotti'; };
    acqua=new THREE.InstancedMesh(g,m,n); acqua.castShadow=acqua.receiveShadow=false; acqua.frustumCulled=false; acqua.raycast=function(){}; RM.scene.add(acqua);
    RM.frame.push(function(){ if(acqua.visible) uPx.value=RM.altoDisegno?RM.altoDisegno():800; });
  }
  function posaAcqua(){
    if(!acqua||!statoA) return;
    var tutte=annoA<537, ancora=annoA>=776, viste=0;
    acqua.visible=acquaSi&&(tutte||ancora);
    if(!acqua.visible) return;
    var o0=d.rotation.order, attributo=acqua.geometry.attributes.aCorsa;
    acqua.count=0;
    el.concat(ATTICI_A).forEach(function(e,j){
      var s=statoA[j], corre=!e.sotto&&!(s&&s.rotto)&&(tutte||(ancora&&e.li<3&&!e.perso&&annoA<(e.spentaDa||9999)))&&annoA<(e.fino||9999);
      if(!corre) return;
      attributo.setXY(viste++,corsaA[j],e.len);
      posa(acqua,j,e.ang,e.x,j<N?quote[j]:e.cima,e.z,e.len*1.01,1,(e.larga||.8)*1.14,null,e.pend||0);
    });
    d.rotation.set(0,0,0,o0);
    acqua.instanceMatrix.needsUpdate=attributo.needsUpdate=true; acqua.userData.viste=viste;
  }
  RM.acquaAcquedotti=function(si){ acquaSi=!!si; if(si&&!acqua) faiAcqua(); posaAcqua(); return acqua?{accesa:acqua.visible,campate:acqua.userData.viste||0}:null; };
  return function(anno){
    var passo=Math.round(anno*4); if(passo===ultimo) return; ultimo=passo;
    var o0=d.rotation.order;
    ATTICI_CADUTI.forEach(function(o){ o.m.visible=anno<o.fino; });
    var st=el.map(function(e){
      var riparato=e.ripara<9999, perIncuria=e.cede<9999&&!(riparato&&e.cede<e.ripara);        // un crollo precedente alla riparazione viene rimesso su con quella
      var giuTaglio=anno>=e.taglio&&!(anno>=e.ripara), giuIncuria=anno>=e.cede&&(perIncuria||anno<e.ripara), caduto=giuTaglio||giuIncuria||anno>=e.rotto756;
      var rifatto=anno>=e.rifatto;
      return {rotto:caduto&&!rifatto, da:giuTaglio?e.taglio:giuIncuria?e.cede:e.rotto756, toppa:rifatto&&((e.taglio<9999&&!riparato)||(perIncuria&&e.cede<e.rifatto)||e.rotto756<9999)};
    });
    /* niente spezzoni: un tratto in piedi di meno di cinque arcate, chiuso da un crollo almeno da un lato, cade anche lui */
    for(var i=0;i<el.length;){
      if(st[i].rotto){ i++; continue; }
      var j=i; while(vicino(j,j+1)&&!st[j+1].rotto) j++;
      var prima=vicino(i,i-1)&&st[i-1].rotto, dopo=vicino(j,j+1)&&st[j+1].rotto;
      if(j-i<4&&(prima||dopo)){ for(var q=i;q<=j;q++) if(!el[q].fermo){ st[q].rotto=true; st[q].da=prima?st[i-1].da:st[j+1].da; } }
      i=j+1;
    }
    Object.keys(maglie).forEach(function(k){ var m=maglie[k]; m.count=0; m.userData.campate.length=0; });
    veli.forEach(function(v){ v.count=0; });
    drusoTardo.visible=anno>=537;      // muratura più tarda: la data della sua forma spezzata è una scelta visiva
    function ancora(j){ return !st[j].rotto&&!el[j].porta&&!el[j].sotto&&!el[j].arco&&!el[j].pieno&&!el[j].suolo; }
    var verdi=[];
    function mozzaDi(k,an){ return el[k].li===0&&an>=756&&RM.grana(Math.floor(k/3)*7+9,51)<.34; }
    el.forEach(function(e,j){
      if(e.porta||e.sotto||e.arco) return;
      var s=st[j], rotto=s.rotto, spenta=(e.perso&&anno>=537)||anno>=(e.spentaDa||9999);
      var cl=e.li===0, R=cl?rC:r, y=quote[j], D=e.larga, y0=e.y, H=y-y0, x=e.x, z=e.z, a=e.ang, co=Math.cos(a), si=Math.sin(a);
      var dato=rilievi[j], f=e.len, dx=co*f/2, dz=-si*f/2, w=larghezzaPila(e);
      var prima=vicino(j,j-1)&&ancora(j-1), dopo=vicino(j,j+1)&&ancora(j+1), g=dato.grana;
      var colore=PIETRA_L[e.li], eta=anno>=537, usura=eta?.88+.15*g:.95+.11*g;
      var tn=RM.grana(j*37+9,e.li*7+3), pietra=cl||e.li===2, tratto=eta?.9+.2*RM.grana(Math.floor((j+2)/5)*19+1,e.li+149):1;      // tratto: i tratti di cinque campate, di riprese diverse
      TINTA.setRGB(colore.r/BASE.r,colore.g/BASE.g,colore.b/BASE.b).multiplyScalar(usura*tratto*(.93+.14*tn));      // ogni pila e campata ha il suo tono
      var hs=RM.hSuolo||RM.h;
      function macerie(px,pz,grande,seme){      // mucchio ai piedi di una rottura, mezzo interrato
        var g1=RM.grana(j*3+seme,71), g2=RM.grana(j*5+seme,73), lx=(g1-.5)*.22, lz=(g2>.5?1:-1)*(D*.4+.06+.14*g1);
        var mx=px+co*lx+si*lz, mz=pz-si*lx+co*lz;
        TINTA_M.copy(TINTA).multiplyScalar((pietra?.95:1.25)+.16*g2);      // il mattone caduto, coperto di polvere di malta, è più chiaro della parete
        posa(pietra?mucP:mucM,j,a+g1*6.28,mx,hs(mx,mz)-.035,mz,grande*(.62+.3*g2),grande*(.5+.3*g1),grande*(.5+.2*g1),TINTA_M);
      }
      if(rotto){
        /* Tre altezze: alta (la pila resta intera fino all'imposta, con l'avvio dell'arco), alla vita, ceppo. Accanto a una campata in piedi la pila c'è già: restano solo le macerie. */
        var g2=RM.grana(j*19+5,23), imp=impostaDi(e,j,spenta), piede=Math.min(dato.piedeA-.09,y0+.15), v=(pietra?0:2)+(RM.grana(j*11+1,29)>.5?1:0);
        if(!prima){
          var pieno=imp-piede, alta=g2<.27&&!e.suolo&&!e.pieno&&pieno>.6, vecchio=1-.22*RM.sfuma(0,220,anno-s.da);
          if(alta){
            var aArco=Math.min(f,Math.max(.15,(y-dato.suolo+.025)/(cl?tettoC:spenta?c+.043:tetto)));
            posa(pile,j,a,x-dx,piede,z-dz,w*1.004,imp-piede+.012,D+.014,TINTA);
            posa(cl?avviiC:avvii,j,a,x,imp-.01,z,f,aArco*(.85+.15*g),D,TINTA);
            posa(monconi[v],j,a+PI,x-dx-co*w*.18,imp-.1,z-dz+si*w*.18,w*.7,aArco*(.34+.2*g),D*.98,TINTA);
          } else {
            var altezza=g2<.68?pieno*(.36+.4*e.rot)*vecchio:pieno*(.1+.14*g)*vecchio;
            altezza=Math.max(.2,Math.min(altezza,H*.85));
            posa(monconi[v],j,a+(g>.53?0:PI),x-dx,piede,z-dz,w*(.97+.06*g),altezza,D*(.94+.08*tn),TINTA);
          }
          macerie(x-dx,z-dz,1,1);
          if(g>.5) macerie(x-dx+co*f*.3,z-dz-si*f*.3,.62,2);
        } else {
          macerie(x-dx+co*w,z-dz-si*w,.9,3);
          if(g>.5) macerie(x,z,.7,4);
        }
        if(anno>=780&&g2>.75) verdi.push([x-dx+si*(D*.55),hs(x-dx+si*(D*.55),z-dz+co*(D*.55)),z-dz+co*(D*.55),.08+.08*g,.07+.07*tn]);
        return;
      }
      if(e.suolo||e.pieno){
        posa(muri,j,a,x,y0,z,f,H,D,TINTA,e.pend||0);
        return;
      }
      var famiglia=cl?claudia:spenta?spente:arcate, K=cl?tettoC:spenta?c+.043:tetto;
      var altezzaArco=Math.min(f,Math.max(.15,(y-dato.suolo+.025)/K)), imposta=y-K*altezzaArco;
      /* l'Aniene Nuovo, sopra la Claudia, non risulta rifatto: a tratti manca (ipotesi) */
      var mozza=mozzaDi(j,anno);
      posa(mozza?claudiaR:famiglia,j,mozza&&RM.grana(j*5+3,57)<.5?a+PI:a,x,imposta,z,f,altezzaArco,D,TINTA);      // girata di mezzo giro, la rovina di sopra non si ripete uguale
      /* la testata: accanto a un crollo resta l'avvio dell'arco caduto, col timpano e il canale strappati in diagonale */
      var rottaPrima=vicino(j,j-1)&&st[j-1].rotto, rottaDopo=vicino(j,j+1)&&st[j+1].rotto;
      if(rottaDopo){ posa(cl?avviiC:avvii,j,a,x+co*f,imposta,z-si*f,f,altezzaArco,D,TINTA); macerie(x+dx+co*.2,z+dz-si*.2,1,5); }
      if(rottaPrima){ posa(cl?avviiC:avvii,j,a+PI,x-co*f,imposta,z+si*f,f,altezzaArco,D,TINTA); macerie(x-dx-co*.2,z-dz+si*.2,1,6); }
      /* rinforzi di mattoni sotto qualche arco della Claudia, e qualche luce tamponata (ipotesi) */
      if(cl&&anno>=556&&!mozza&&imposta-dato.suolo>.9){
        var sa=RM.grana(j*29+7,13);
        if(sa<.14){
          TINTA_P.copy(COLORE_TOPPA).multiplyScalar(.92+.2*tn);
          posa(sottarchi,j,a,x,imposta,z,f,altezzaArco,D,TINTA_P);
          var libera=!(RM.quotaStrada&&RM.quotaStrada(x,z)!=null)&&!dato.mura;
          if(sa<.05&&libera) posa(muri,j,a,x,dato.suolo-.08,z,f*rC*2,imposta-dato.suolo+.08,D*.62,TINTA_P);
          else [-1,1].forEach(function(q){ posa(muri,j,a,x+co*f*(rC-.028)*q,y0,z-si*f*(rC-.028)*q,f*.054,imposta-y0,D*.88,TINTA_P); });
        }
      }
      /* rappezzi di mattoni a contorno irregolare, sparsi: su pila e timpano, mai una campata intera */
      if(anno>=556&&imposta-dato.piedeA>.4){
        var p1=RM.grana(j*41+3,17), p2=RM.grana(j*43+5,31), p3=RM.grana(j*47+7,37);
        var lato=p3>.5?1:-1, zeta=lato*(D*.5+.014), alto=imposta-dato.piedeA;
        TINTA_P.copy(COLORE_TOPPA).multiplyScalar(.9+.3*p2);
        if(p1<.66){ var u=(p2-.5)*w*.3, hh=Math.min(alto*.4,.4+.9*p3), qa=RM.grana(j*53+1,41);
          posa(toppe,j,a,x-dx+co*u+si*zeta,dato.piedeA+hh*.5+(alto-hh)*qa*qa,z-dz-si*u+co*zeta,w*(.6+.3*p2),hh,.012,TINTA_P); }
        if(p2<.17) posa(toppe,j,a,x-dx+co*w*.2+si*zeta,imposta+altezzaArco*(.22+.1*p1),z-dz-si*w*.2+co*zeta,w*(.9+.4*p3),altezzaArco*(.22+.2*p1),.012,TINTA_P);
        /* colature di calcare dove il canale perde */
        var p4=RM.grana(j*59+11,43);
        if(e.li<3&&anno>=402&&p4<.17){
          var hc=Math.min(alto*.6,.45+1.6*RM.grana(j*61,47)), u2=(p3-.5)*w*.4, zc=-lato*(D*.5+.013);
          posa(toppe,j,a,x-dx+co*u2+si*zc,imposta+.02-hc*.5,z-dz-si*u2+co*zc,.035+.05*p4*3,hc,.01,COLORE_CALCARE);
          posa(toppe,j,a,x-dx+co*(u2+.04)+si*zc,imposta+.04-hc*.22,z-dz-si*(u2+.04)+co*zc,.03,hc*.45,.01,COLORE_CALCARE);
        }
      }
      if(anno>=780){
        var v1=RM.grana(j*67+13,53), v2=RM.grana(j*71+3,59);
        if(v1<.36) verdi.push([x+co*f*(v2-.5)*.7,quote[j]-(mozza?.2:.012),z-si*f*(v2-.5)*.7,.13+.13*v2,.06+.12*v1*v2]);
        if(v2<.2){ var vl=v1>.5?1:-1, vx=x-dx+si*vl*(D*.55), vz=z-dz+co*vl*(D*.55); verdi.push([vx,hs(vx,vz),vz,.09+.1*v1,.08+.1*v2*2]); }
      }
      if(veli.length){
        posa(veli[0],j,a,x,imposta,z,f*R/r,altezzaArco*R/r,D);
        var hp=imposta-y0;
        if(hp>.02) posa(veli[1],j,a,x,y0,z,f*R/r,hp,D);
      }
      function pila(xP,zP,ym,ys,ang,wP,altra){
        var da=Math.min(ym,ys-.09), a0=ang, W=wP, L=D, spigolo=.014;
        if(altra>=0){
          var q=el[altra], aq=q.ang, daq=Math.atan2(Math.sin(aq-ang),Math.cos(aq-ang));
          a0+=daq*.5; W=Math.max(wP,larghezzaPila(q)); L=Math.max(D,q.larga);
          var dismessa=(q.perso&&anno>=537)||anno>=(q.spentaDa||9999);
          spigolo+=Math.min(.10,.18*Math.abs(daq)); ym=Math.max(ym,impostaDi(q,altra,dismessa));
        }
        var sb=anno>=600&&RM.grana(j*23+4+(altra>=0?1:0),91)<.15, gw=(RM.grana(j*31+2,Math.round(xP*13))-.5)*.014;
        if(ym-da>.035) posa(sb?pileR:pile,j,a0+(sb&&tn>.5?PI:0),xP,da,zP,W+.006+gw,ym-da+.02,L+spigolo+gw,TINTA);
        if(ym-ys>.23&&(cl||e.li===2||e.li===5||e.li===6)&&!(cl&&anno>=271&&dato.mura)){
          var rialzo=cl?.19:e.li===6?.15:e.li===5?.06:.10;      // neroniani: una sottile imposta, sulla quale posano le ghiere
          posa(appoggi,j,a0,xP,ys-.07,zP,W+.065,rialzo,L+.078,TINTA);
        }
        /* il giunto: dove la linea piega o cambia quota, la pila sale fino alla copertina e chiude l'angolo, con la sua cornice */
        if(altra>=0){
          var aq2=el[altra].ang, dg=Math.abs(Math.atan2(Math.sin(aq2-ang),Math.cos(aq2-ang))), dq=Math.abs(quote[j]-quote[altra]);
          if(dg>.035||dq>.012||Math.abs(el[altra].len-f)>.12){
            var cime=Math.min(quote[j],quote[altra])+Math.min(.04,Math.abs(quote[j]-quote[altra]))-(mozzaDi(j,anno)||mozzaDi(altra,anno)?.2:0), Wg=Math.min(W,larghezzaPila(el[altra]))*.86+L*Math.sin(Math.min(dg,1))*.8, Lg=L*1.11+.012;
            posa(pile,j,a0,xP,ym-.04,zP,Wg,cime-ym+.035,Lg,TINTA);
            posa(appoggi,j,a0,xP,cime-.05,zP,Wg+.04,.042,Lg+.05,TINTA);
          }
        }
      }
      pila(x-dx,z-dz,imposta,dato.piedeA,a,w,prima?j-1:-1);
      if(!dopo) pila(x+dx,z+dz,imposta,dato.piedeB,a,w,-1);
      if(e.fila2!=null&&imposta-y0>Math.max(1.7*K*altezzaArco,e.fila2)){
        var y2=y0+(imposta-y0)*.5-.22*altezzaArco;
        posa(spente,j,a,x,y2,z,f,altezzaArco,D*.91,TINTA);
        if(veli.length) posa(veli[0],j,a,x,y2,z,f,altezzaArco,D*.91);
      }
      if(e.li===6){      // Ashby p. 297: due ordini di archi di rinforzo a 8,47 e 20,73 m dal suolo, dove entrano sotto l'arcata (la quota è quella dell'intradosso in chiave)
        [.847,2.073].forEach(function(q){ var yr=dato.suolo+q-r*f; if(yr+.5*f<imposta-.02&&yr>dato.suolo+.2) posa(spente,j,a,x,yr,z,f,f,D*.86,TINTA); });
      }
      if(dato.contrafforte&&imposta-dato.piedeA>.6){
        var bx=x-dx+si*(D/2+.135), bz=z-dz+co*(D/2+.135);
        posa(muri,j,a,bx,dato.piedeA-.12,bz,.325,(imposta-dato.piedeA)*.76,.36,TINTA);
      }
      if(cl&&anno>=402&&dato.mura&&imposta-dato.suolo>.8){
        /* Interro della cortina onoriana sul lato del muro, sotto le imposte. Altezza e scelta del raccordo sono rese locali. */
        var bx=x-si*(D*.54), bz=z-co*(D*.54);
        posa(muri,j,a,bx,y0,bz,f,imposta-y0-.092,.09,COLORE_FODERA);
      }
    });
    if(anno>=780&&!verde&&verdi.length) faiVerde(verdi);
    if(verde) verde.visible=anno>=780;
    function invia(m){
      m.visible=m.count>0;
      if(!m.visible) return;
      m.instanceMatrix.needsUpdate=true;
      if(m.instanceColor) m.instanceColor.needsUpdate=true;
    }
    Object.keys(maglie).forEach(function(k){ invia(maglie[k]); });
    veli.forEach(invia);
    d.rotation.set(0,0,0,o0);
    statoA=st; annoA=anno; if(acquaSi) posaAcqua();
  };
})();

/* ---------- ponti e Isola Tiberina ---------- */
(function(){
  /* Certezza, ponte per ponte: Elio, i due dell'isola, Emilio (ponte Rotto) e Milvio sono in piedi o lo sono le loro pile (A); dell'Aurelio si sono trovati i resti sotto ponte Sisto (B);
     il ponte di Probo è noto solo dai cataloghi, e il sito è dedotto da quello del ponte di Teodosio, le cui ultime pile furono tolte nel 1878 (C). */
  /* Ogni ponte con la sua storia (Platner e Ashby, voci Pons …, lette il 23 novembre 2026): il ponte di Probo è «a new construction of the emperor Probus (276–282)», poi rifatto da
     Teodosio (384-387): nel modello compare nel 280; l'Aurelio, rifatto da Valentiniano I nel 365-366, fu «partially destroyed in 772, hence the name ruptus»: da allora gli manca un'arcata;
     il Neroniano, subito sotto ponte Vittorio Emanuele, era in rovina «probably in the fourth [century], as it is not mentioned in Not.»: qui intero fino al 300 e poi le sole pile (l'anno
     è un'ipotesi); posizione dalla via OpenStreetMap 226257804. Il ponte di Agrippa (noto da un cippo di Claudio) e il Sublicio, di legno, «standing as late as the fifth century»
     ma in un punto discusso, non si disegnano. */
  /* 25 novembre 2026: ogni ponte con nome ha una scheda (SCHEDE in js/dati.js) e si apre col clic; l'isola ha due ponti, il Fabricio e il Cestio, con le misure di Platner e Ashby,
     al posto di un ponte di 150 m che la scavalcava; c'è il Sublicio, di legno, fino al V secolo; i cantieri attestati (Aurelio 365-366, Cestio finito nel 369, Probo-Teodosio 384-387)
     hanno i ponteggi; le testate finiscono nelle strade (VIE in src/roma/genera.mjs). Fonti e ipotesi accanto a ciascuno, più sotto, e in src/testi/scene-roma-fonti.md, «Ponti e isola Tiberina». */
  var PON=RM.ponti3d;      // 25 dicembre 2026: i ponti rifatti sono in js/ponti.js
  var PC={A:new RM.Costruttore(),B:new RM.Costruttore(),C:new RM.Costruttore()}, B, curva=RM.curvaFiume, storie=[], cantieri=[], dati=[];
  RM.ponti=[];
  function vicino(x,z){ var m=1e9, tm=0, i, q; for(i=0;i<=2400;i++){ q=curva.getPoint(i/2400); var dd=Math.hypot(q.x-x,q.z-z); if(dd<m){ m=dd; tm=i/2400; } } return tm; }
  /* d unità lungo il fiume, misurate sulla curva (a valle se d>0): la curva non va a passo costante, e presso il ponte Emilio un tratto di parametro vale la metà che altrove */
  function avanza(t,d){ var s=0, a=curva.getPoint(t), b, dt=(d<0?-1:1)*2e-5; while(s<Math.abs(d)){ t+=dt; b=curva.getPoint(t); s+=Math.hypot(b.x-a.x,b.z-a.z); a=b; } return t; }
  function asse(t){ var q=curva.getPoint(t), g=curva.getTangent(t), n=Math.hypot(g.x,g.z)||1; return {q:q, tg:[g.x/n,g.z/n], dx:[-g.z/n,g.x/n], rot:Math.atan2(-g.x,-g.z)}; }      // dx: verso la riva destra; è l'asse x locale dei ponti
  /* l'isola: il contorno (riempito più sotto), per sapere dove il terreno è il suo piano (0,35) e non il letto del fiume */
  var isolaBordo=[];
  function sullIsola(x,z){ var p=isolaBordo, d=false; for(var i=0,j=p.length-1;i<p.length;j=i++){ if((p[i][1]>z)!==(p[j][1]>z) && x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0]) d=!d; } return d; }
  function suolo(x,z){ return sullIsola(x,z)?.35:(RM.hSuolo||RM.h)(x,z); }
  /* ponteggio di un cantiere: pali e correnti sui due fianchi dell'impalcato. La forma è uno schema, come quella dei ponteggi dei monumenti */
  function impalcatura(B,mezzo,larga,alto){ var x; for(x=-mezzo;x<=mezzo+.01;x+=.75){ B.scatola(.05,alto,.05,x,0,larga+.12,P.tronco).scatola(.05,alto,.05,x,0,-larga-.12,P.tronco); }
    [.35,.7,1].forEach(function(f){ B.scatola(2*mezzo,.04,.06,0,alto*f-.04,larga+.12,P.tronco).scatola(2*mezzo,.04,.06,0,alto*f-.04,-larga-.12,P.tronco); }); }
  /* un'arcata fra due pile: i due fianchi sotto l'impalcato e l'intradosso, a mezzo ovale (23 novembre 2026: prima i ponti erano tavole posate su quattro blocchi).
     Il numero delle arcate è lo stesso per tutti e non è quello di ciascun ponte vero. */
  function arcata(B,x0,x1,ys,yc,w,col){ var N=RM.telDef||RM.piccolo?8:16, k, xa, xb, ya, yb;
    for(k=0;k<N;k++){ xa=x0+(x1-x0)*k/N; xb=x0+(x1-x0)*(k+1)/N; ya=ys+(yc-ys)*Math.sin(Math.PI*k/N); yb=ys+(yc-ys)*Math.sin(Math.PI*(k+1)/N);
      B.quad([xa,ya,w],[xb,yb,w],[xb,yc,w],[xa,yc,w],col).quad([xb,yb,-w],[xa,ya,-w],[xa,yc,-w],[xb,yc,-w],col).quad([xa,ya,-w],[xb,yb,-w],[xb,yb,w],[xa,ya,w],col); }
    if(RM.telDef||RM.piccolo||x1-x0<.5) return;
    /* 22 dicembre 2026 (rassegna dei voti): la ghiera dell'arcata, un anello di conci di 70 cm che sporge 5 cm sui due fianchi, più chiaro del muro. Le ghiere di travertino si vedono sui ponti rimasti; qui misura e sporto sono schema */
    var cx=(x0+x1)/2, a=(x1-x0)/2, h=yc-ys, g=Math.min(.07,a*.14), M=20, p=w+.005, c=RM.col(0xcfc7b6);
    function pt(e,t,z){ return [cx+(a+e)*Math.cos(t),Math.min(yc-.006,ys+(h+e)*Math.sin(t)),z]; }
    for(k=0;k<M;k++){ var t0=Math.PI*(1-k/M)-.012, t1=Math.PI*(1-(k+1)/M)+.012;
      B.quad(pt(0,t0,p),pt(0,t1,p),pt(g,t1,p),pt(g,t0,p),c).quad(pt(0,t1,-p),pt(0,t0,-p),pt(g,t0,-p),pt(g,t1,-p),c); } }
  /* PONTE ELIO, 24 dicembre 2026 (terzo giro, gruppo A; fascicolo src/testi/dossier/terzo-giro-A.md). Platner e Ashby, Pons Aelius (letta il 3 dicembre): tre arcate grandi di 18,39 m, tre minori dal lato della citta (sinistra) e due
     dal lato del mausoleo (destra), di 7,59 e 3,75 m; larghezza 10,95 m; sul lato sinistro una lunga rampa. Fonte: le tre arcate grandi, le due di destra e la larghezza. SCHEMA, detto in scheda: le luci delle tre minori di sinistra
     (qui 11,5, 9 e 7 m: la voce non le da), lo spessore delle pile (5,5 e 4 m), la freccia degli archi (a segmento, un terzo della luce), gli speroni a punta (ce n'erano: il ponte antico li aveva, la forma e un'ipotesi), la cornice a mensole e le ghiere di conci.
     L'impalcato resta a 1,15 sull'origine locale (quota 0,65 nel mondo): strade e gente non cambiano. Le barche passano sotto le tre arcate grandi, a 0 e a 2,39 (PONTI_B in js/vita.js) */
  function arcataE(B,x0,x1,ys,rise,top,w,col){ var tel=RM.telDef||RM.piccolo, N=tel?8:16, k, xa, xb, ya, yb;
    for(k=0;k<N;k++){ xa=x0+(x1-x0)*k/N; xb=x0+(x1-x0)*(k+1)/N; ya=ys+rise*Math.sin(Math.PI*k/N); yb=ys+rise*Math.sin(Math.PI*(k+1)/N);
    var ta=typeof top==='function'?top(xa):top, tb=typeof top==='function'?top(xb):top;
      B.quad([xa,ya,w],[xb,yb,w],[xb,tb,w],[xa,ta,w],col).quad([xb,yb,-w],[xa,ya,-w],[xa,ta,-w],[xb,tb,-w],col).quad([xa,ya,-w],[xb,yb,-w],[xb,yb,w],[xa,ya,w],col); }
    if(tel||x1-x0<.5) return;
    var cx=(x0+x1)/2, a=(x1-x0)/2, g=Math.min(.07,a*.14), M=20, pp=w+.005, c=RM.col(0xcfc7b6);      // la ghiera di conci di travertino, 5 cm piu fuori (schema: misura e sporto)
    function pt(e,t,z){ var px=cx+(a+e)*Math.cos(t); return [px,Math.min((typeof top==='function'?top(px):top)-.006,ys+(rise+e)*Math.sin(t)),z]; }
    for(k=0;k<M;k++){ var t0=Math.PI*(1-k/M)-.012, t1=Math.PI*(1-(k+1)/M)+.012;
      B.quad(pt(0,t0,pp),pt(0,t1,pp),pt(g,t1,pp),pt(g,t0,pp),c).quad(pt(0,t1,-pp),pt(0,t0,-pp),pt(g,t0,-pp),pt(g,t1,-pp),c); } }
  function ponteElio(B,parti,q,rot,nord){
    function qN(a,b,cc,d,n,col){ var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=cc[0]-a[0], vy=cc[1]-a[1], vz=cc[2]-a[2]; if((uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2]<0) B.quad(a,d,cc,b,col); else B.quad(a,b,cc,d,col); }
    var nN=nord||5.7, W=.5475, ys=.25, top=.87, c=P.travertino, tel=RM.telDef||RM.piccolo, i, piedi, cf=RM.col(0xcfc7b6);
    /* 25 dicembre 2026 (Ricerca 17.2, Borsari 1892 e tavola di Lanciani 1893, figura 5a): le otto arcate sono quelle misurate. Le tre grandi (luce 18,39 m) restano; i cinque archi minori hanno centri e luci dalla tavola:
       -6,56 (3,00 m), -5,29 (3,50), -4,24 (7,59) verso la citta' e +4,16 (7,59), +5,22 (3,75) verso il mausoleo; l'imposta dei minori sta piu' in alto di quella dei grandi, perche' gli archi piccoli sono sotto le rampe.
       Il tratto in piano va da -3,8 a +3,7 (Borsari: «perfettamente orizzontale»); la rampa verso la citta' sale con il 15% (40 m in tutto, Borsari; 14,5% sulla tavola), quella verso il mausoleo con il 15,5% (19,4 m).
       Il PIEDE delle rampe non si sposta (le vie e l'arco di Graziano vi sono agganciati): fra la fine della rampa vera e il piede di prima c'e' un tratto di strada piana. Carreggiata di basoli 4,75 m fra due marciapiedi di travertino
       (6,20 m in tutto) con un gradino basso; fascione alto 0,74 m che sporge 0,30; pilastrini di 1,82 m. Le mensole sotto il fascione, schema di prima, sono tolte: nessuna fonte le ha. */
    var L=[[-6.71,-6.41],[-5.465,-5.115],[-4.62,-3.86],[-3.31,-1.471],[-.9195,.9195],[1.471,3.31],[3.78,4.54],[5.03,5.41]];      // le otto arcate, da sinistra (la citta') a destra (il mausoleo)
    var XR=-3.8, FL=3.7, ZC=.2375, nul={quad:function(){ return nul; }}, cR=Math.cos(rot), sR=Math.sin(rot), basolo=RM.col(0x515257);
    piedi=rampe(nul,q,rot,[7.5,nN],1.15,W,c,suolo);      // solo per trovare i piedi, come prima: il disegno delle rampe e' qui sotto
    var pf=piedi[0], xf=(pf.x-q.x)*cR-(pf.z-q.z)*sR, yf=Math.min(1.15,pf.y+.5), pd=piedi[1], xd=(pd.x-q.x)*cR-(pd.z-q.z)*sR, yd=Math.min(1.15,pd.y+.5);
    var xfT=Math.min(XR,Math.max(xf,XR-(1.15-yf)/.15)), xdT=Math.max(FL,Math.min(xd,FL+(1.15-yd)/.155));      // dove finiscono le rampe vere; da li' al piede la strada e' piana
    function piano(x){ return x<=xfT?yf:x<=XR?yf+(1.15-yf)*(x-xfT)/((XR-xfT)||1):x<=FL?1.15:x<=xdT?1.15+(yd-1.15)*(x-FL)/((xdT-FL)||1):yd; }
    RM.ponteElioInfo={xf:xf,yf:yf,xd:xd,yd:yd,xfT:xfT,xdT:xdT};
    RM.hPonteElio=function(wx,wz){ var dx=wx-q.x, dz=wz-q.z, lx=dx*cR-dz*sR, lz=dx*sR+dz*cR; return lx<xf||lx>xd||Math.abs(lz)>W+.25?null:piano(lx)-.5; };      // il piano del ponte e delle rampe nel mondo, o null fuori
    var sottoP=function(x){ return piano(x)-.28; };
    L.forEach(function(a,k){ var w=a[1]-a[0], cx=(a[0]+a[1])/2;
      if(k>=3&&k<=5){ arcataE(B,a[0],a[1],ys,Math.min(.62,w*.34),top,W,c); return; }
      var r=w/2, y0=Math.max(ys,sottoP(cx)-r-.02);      // archi minori: a tutto sesto, la chiave subito sotto l'impalcato; sotto l'imposta la banchina piena
      arcataE(B,a[0],a[1],y0,Math.min(r,sottoP(cx)-y0-.01),sottoP,W,c); B.scatola(w,y0,2*W-.02,cx,0,0,c); });
    var P0=[-7.5].concat(L.map(function(a){ return a[1]; })), P1=L.map(function(a){ return a[0]; }).concat([nN]);      // le pile e le spalle: dal fondo dell'arcata prima all'inizio di quella dopo
    P0.forEach(function(x0,j){ var x1=P1[j]; if(x1-x0>=.02) B.scatola(x1-x0,Math.min(.9,sottoP(x0)+.03),2*W-.02,(x0+x1)/2,0,0,c); });
    for(i=1;i<P0.length-1;i++){ var xm=(P0[i]+P1[i])/2, pw=P1[i]-P0[i];      // gli speroni a punta, a monte e a valle, alti fino al piano delle pile
      [1,-1].forEach(function(s){ var z0=s*(W-.03), z1=s*(W+.02+Math.min(.45,pw*.7)), h=Math.min(.82,sottoP(xm-pw/2)-.04), a=xm-pw/2, b=xm+pw/2;
        qN([a,0,z0],[xm,0,z1],[xm,h,z1],[a,h,z0],[-s*(z1-z0),0,s*(xm-a)],c);
        qN([xm,0,z1],[b,0,z0],[b,h,z0],[xm,h,z1],[-s*(z0-z1),0,s*(b-xm)],c);
        B.tri(s>0?[a,h,z0]:[b,h,z0],[xm,h,z1],s>0?[b,h,z0]:[a,h,z0],c); }); }
    B.scatola(FL-XR,.3,2*W,(FL+XR)/2,.85,0,c);      // l'impalcato in piano, con il piano a 1,15
    B.scatola(FL-XR,.074,2*W+.06,(FL+XR)/2,1.056,0,cf);      // il fascione: alto 0,74 m, sporge 0,30
    function fascia(x0,x1,z0,z1,d0,d1,col){      // un solido lungo la rampa fra x0 e x1, da z0 a z1, da d0 a d1 sopra il piano
      if(x1-x0<.001) return; var a0=piano(x0)+d0, b0=piano(x1)+d0, a1=piano(x0)+d1, b1=piano(x1)+d1;
      qN([x0,a1,z0],[x1,b1,z0],[x1,b1,z1],[x0,a1,z1],[0,1,0],col); qN([x0,a0,z1],[x1,b0,z1],[x1,b1,z1],[x0,a1,z1],[0,0,1],col); qN([x0,a0,z0],[x1,b0,z0],[x1,b1,z0],[x0,a1,z0],[0,0,-1],col);
      qN([x0,a0,z0],[x0,a0,z1],[x0,a1,z1],[x0,a1,z0],[-1,0,0],col); }
    fascia(xf,xfT,-W,W,-.3,0,c); fascia(xfT,XR,-W,W,-.3,0,c); fascia(FL,xdT,-W,W,-.3,0,c); fascia(xdT,xd,-W,W,-.3,0,c);      // la massicciata sotto il piano: sulle rampe e sulla strada piana
    [1,-1].forEach(function(s){ var zi=s*W, fo=function(x){ return piano(x)-.29; };      // i fianchi pieni fra il piede e la spalla, da una quota sotto il terreno al piano
      qN([xf,yf-1,zi],[xfT,yf-1,zi],[xfT,fo(xfT),zi],[xf,fo(xf),zi],[0,0,s],c); qN([xfT,yf-1,zi],[-7.5,yf-1,zi],[-7.5,fo(-7.5),zi],[xfT,fo(xfT),zi],[0,0,s],c);
      qN([nN,yd-1,zi],[xd,yd-1,zi],[xd,fo(xd),zi],[nN,fo(nN),zi],[0,0,s],c); });
    [[xf,xfT],[xfT,XR],[XR,FL],[FL,xdT],[xdT,xd]].forEach(function(t){ if(t[1]-t[0]<.001) return;      // la strada: carreggiata di basoli e due marciapiedi di travertino con un gradino basso (15 cm)
      var ya=piano(t[0])+.006, yb=piano(t[1])+.006; qN([t[0],ya,-ZC],[t[1],yb,-ZC],[t[1],yb,ZC],[t[0],ya,ZC],[0,1,0],basolo);
      fascia(t[0],t[1],ZC,W-.1,0,.015,c); fascia(t[0],t[1],-W+.1,-ZC,0,.015,c); });
    [1,-1].forEach(function(s){ var za=s>0?W-.1:-W, zb=s>0?W:-W+.1, zc=s>0?W:-W-.03, zd=s>0?W+.03:-W;      // i parapetti e il fascione che scendono lungo le rampe
      [[xfT+.12,XR],[FL,xdT-.12]].forEach(function(t){ if(t[1]-t[0]<.2) return; fascia(t[0],t[1],za,zb,0,.11,c); fascia(t[0],t[1],zc,zd,-.094,-.02,cf); }); });
    parapetti(B,XR,FL,1.15,W,.1,c,.182);
    return piedi; }
  function ponte(B,parti,q,rot,nord){      // parti: 'tutto', 'rotto' (senza un'arcata), 'pile'. Restituisce i piedi delle rampe. nord: dove finisce l'impalcato dal lato +x (di norma 7,5, come dall'altro)
    var piedi=null, nN=nord||7.5;
    [-4.4,-1.5,1.5,4.4].forEach(function(x){ B.scatola(.5,parti==='pile'?.45:.6,.5,x,0,.75,P.travertino,Math.PI/4).scatola(.5,parti==='pile'?.45:.6,.5,x,0,-.75,P.travertino,Math.PI/4); });      // i rostri delle pile
    if(parti!=='pile') (parti==='rotto'?[[-5.6,-4.75],[-4.05,-1.85],[4.75,5.6]]:[[-5.6,-4.75],[-4.05,-1.85],[-1.15,1.15],[1.85,4.05],[4.75,5.6]]).forEach(function(c){ arcata(B,c[0],c[1],.25,.87,.65,P.travertino); });
    if(parti!=='pile'){ piedi=rampe(B,q,rot,nN===7.5?7.5:[7.5,nN],1.15,.65,P.travertino,suolo);
      if(parti==='rotto'){ B.scatola(6.8,.3,1.3,-4.1,.85,0,P.travertino).scatola(5.2,.3,1.3,4.9,.85,0,P.travertino); parapetti(B,-7.5,-.9,1.15,.65,.1,P.travertino); parapetti(B,2.5,7.5,1.15,.65,.1,P.travertino); }      // manca il tratto fra le due pile centrali
      else { B.scatola(7.5+nN,.3,1.3,(nN-7.5)/2,.85,0,P.travertino); parapetti(B,-7.5,nN,1.15,.65,.1,P.travertino); }
    }
    [-4.4,-1.5,1.5,4.4].forEach(function(x){ B.scatola(.7,parti==='pile'?.6:.9,1.5,x,0,0,P.travertino); });
    if(parti!=='pile') B.scatola(2,.9,1.3,-6.6,0,0,P.travertino).scatola(nN===7.5?2:nN-5.6,.9,1.3,nN===7.5?6.6:5.6+(nN-5.6)/2,0,0,P.travertino);
    return piedi;
  }
  /* Un ponte con le arcate misurate (il Fabricio e il Cestio): parti è la fila, da sinistra a destra, di [larghezza, freccia dell'arco] (freccia 0: muratura piena dal fiume
     all'impalcato); db: intradosso dell'impalcato, yTop: il piano; coordinate locali, origine a -0,5 (il pelo dell'acqua). Restituisce la metà della lunghezza */
  /* 22 dicembre 2026 (rassegna dei voti): i parapetti e, sotto, la cornice che corre lungo l'impalcato; ogni 5 m un pilastrino. Schema, uguale per tutti i ponti di pietra */
  function parapetti(B,xa,xb,y,larga,s,col,hp){ hp=hp||.17; var L=xb-xa, xc=(xa+xb)/2, c=RM.col(0xcfc7b6), k, n;
    [1,-1].forEach(function(q){ B.scatola(L,.11,s,xc,y,q*(larga-s/2),col);
      if(RM.telDef||RM.piccolo) return;
      B.scatola(L,.03,s+.024,xc,y+.11,q*(larga-s/2),c).scatola(L-.02,.045,.05,xc,y-.06,q*(larga+.02),c);
      n=Math.max(2,Math.round(L/.5)); for(k=0;k<=n;k++) B.scatola(.06,hp,s+.04,xa+.03+(L-.06)*k/n,y+.004,q*(larga-s/2),c); }); }
  function misurato(B,parti,larga,db,yTop,col){ var tot=parti.reduce(function(a,p){ return a+p[0]; },0), x=-tot/2;
    parti.forEach(function(p){ var x1=x+p[0]; if(p[1]) arcata(B,x,x1,db-p[1],db,larga,col); else B.scatola(p[0],db,2*larga,(x+x1)/2,0,0,col); x=x1; });
    B.scatola(tot,yTop-db,2*larga,0,db,0,col); parapetti(B,-tot/2,tot/2,yTop,larga,.1,col);      // impalcato e parapetti
    return tot/2; }
  /* il Sublicio, di legno: stilate di due pali con la traversa, ogni undici metri, e l'impalcato di tavole. Forma, passo e misure sono uno schema: la fonte dice solo che era di legno */
  function legname(B,mezzo,larga,yTop){ var x;
    for(x=-mezzo+.5;x<mezzo;x+=1.1){ B.scatola(.12,yTop-.1,.12,x,0,larga-.08,P.tronco).scatola(.12,yTop-.1,.12,x,0,-larga+.08,P.tronco).scatola(.14,.1,2*larga+.24,x,yTop-.32,0,P.tronco); }
    B.scatola(2*mezzo,.1,2*larga,0,yTop-.1,0,P.tronco).scatola(2*mezzo,.08,.06,0,yTop+.12,larga-.03,P.tronco).scatola(2*mezzo,.08,.06,0,yTop+.12,-larga+.03,P.tronco);
    for(x=-mezzo;x<=mezzo+.01;x+=.8){ B.scatola(.05,.2,.05,x,yTop,larga-.03,P.tronco).scatola(.05,.2,.05,x,yTop,-larga+.03,P.tronco); } }
  /* Isola Tiberina. «The present length of the island is 269 metres, and its greatest width 67 metres»; «the island itself was made to resemble a ship. A stone platform was built
     round it, and upon this a wall was erected which in shape reproduced exactly the sides of a Roman ship»; l'obelisco «is thought to have represented the mast» (Platner e Ashby,
     Insula Tiberina, letto il 23 novembre 2026). Quale capo fosse la prua la voce non lo dice in modo univoco (poppa a est nel testo, prua a est in una nota): qui i due capi sono
     a punta, quello a valle di più. Prima l'isola era un ovale di 46 x 132 m. Segue la curva del fiume; il fiume del modello è largo 112 m dappertutto, quindi i due rami
     restano più stretti del vero. Dal 25 novembre 2026 la lunghezza si misura lungo la curva (prima era in passi di parametro, e l'isola veniva più corta del vero).
     Il fiume del modello, preso dalla linea del Tevere di OpenStreetMap, qui corre nel ramo di Trastevere: l'isola vera sta 70-80 m più a nord del suo centro e il ponte Fabricio vero
     140 m a nord di quello disegnato. I due ponti stanno quindi dove li mette il fiume del modello, nell'ordine vero: il Cestio dove c'è il ponte Cestio, il Fabricio una ventina di metri
     a valle, come ponte Fabricio rispetto a ponte Cestio su OpenStreetMap (relazioni 5676411 e 5676410). */
  var tC=vicino(-66,28), tIs=avanza(tC,-3.2), MEZZA=13.45, NI=14, WI=3.35, isS=[], isD=[];      // il centro dell'isola 32 m a monte del Cestio: il capo a valle resta prima del ponte Emilio
  (function(){ for(var i=0;i<=NI*2;i++){ var u=i/NI-1, A=asse(avanza(tIs,u*MEZZA)), w=WI*Math.pow(1-Math.pow(Math.abs(u),u<0?2.6:1.7),.75), c=A.q, n=A.dx;
      isS.push([c.x-n[0]*w,c.z-n[1]*w,c.x-n[0]*w*.9,c.z-n[1]*w*.9]); isD.push([c.x+n[0]*w,c.z+n[1]*w,c.x+n[0]*w*.9,c.z+n[1]*w*.9]); }
    isolaBordo=isS.map(function(p){ return [p[0],p[1]]; }).concat(isD.slice().reverse().map(function(p){ return [p[0],p[1]]; })); })();
  RM.isolaTiberina={bordo:isolaBordo, dentro:sullIsola, piano:.35};      // per le scene e le prove
  var GENERICI=[      // [x, z, classe, dal, rotto, pile, rotazione fissa, id, nome, cantiere [da, a]]
    [-156.1,-104.37,'A',0,null,null,1.63,'ponteelio','Ponte Elio',null,null,5.7],      // il dodicesimo campo: l'impalcato verso il mausoleo finisce a 57 m dal centro (si veda sotto)
    [-120,1,'B',0,772,null,null,'ponteaurelio','Ponte Aurelio',[364.6,367]],      // «rebuilding of arch and bridge by Valentinian I in 365-366» (Platner e Ashby, Pons Aurelius, letto il 25 novembre 2026)
    [-52,38,'A',0,null,null,null,'ponteemilio','Ponte Emilio'],
    [-152,-479,'A',0,null,null,null,'pontemilvio','Ponte Milvio',null,[311.6,313]],      // l'undicesimo campo: gli anni in cui il ponte si mostra interrotto (312, Lattanzio 44, 9: si veda il blocco del 312 più sotto)
    [-173.5,-92.6,'C',0,null,300,null,'ponteneroniano','Ponte Neroniano']];
  GENERICI.forEach(function(p){     // Elio, Aurelio (ponte Sisto), Emilio, Probo, Milvio, Neroniano
    var q, A=asse(vicino(p[0],p[1])), rot=A.rot; q=A.q;            // l'asse x locale attraversa il fiume
    /* Ponte Elio (24 novembre 2026): centro e asse sono quelli di ponte Sant'Angelo su OpenStreetMap (way 25752465: 3,65 gradi da nord verso ovest), non la perpendicolare al fiume
       del modello, che lo girava di 8,4 gradi e lo faceva arrivare 15 m a ovest della porta del mausoleo. */
    if(p[6]!=null){ q=new THREE.Vector3(p[0],q.y,p[1]); rot=p[6]; RM.ponteElio={x:p[0], z:p[1], asse:[Math.cos(rot),-Math.sin(rot)]}; }
    var piedi=null, info={id:p[7], nome:p[8], x:q.x, z:q.z, rot:rot, mezzo:7.5, larga:p[7]==='ponteelio'?.5475:.65, yTop:.65, classe:p[2]};      // Ponte Elio: 10,95 m (Platner e Ashby)
    /* Ponte Elio dal lato del mausoleo (3 dicembre 2026; l'utente: «arriva il ponte va diretto all'ingresso e poi parte la strada... da dove?»). Platner e Ashby, Pons Aelius:
       tre arcate maggiori, «three smaller arches on the left» e «two on the right, 7.59 and 3.75 in diameter», «the approach on the left side was by a long ramp»: dal lato destro
       (il mausoleo) il ponte era corto. Mausoleum Hadriani: «The whole monument was enclosed by a low wall; at the entrance from the bridge were four travertine pillars».
       Prima l'impalcato andava a 75 m dal centro anche da questo lato e la rampa scendeva contro il basamento; ora finisce a 57 m e la rampa tocca terra circa dove oggi ponte
       Sant'Angelo tocca il lungotevere (OpenStreetMap, way 25752465, grezzi/osm-q26.json), e fra la rampa e il basamento resta il piazzale col recinto (adriano in js/monumenti.js).
       La lunghezza esatta del lato destro antico non è nella voce: schema */
    if(!p[3] && !p[4] && !p[5] && !p[10]){ PC[p[2]].dentro(q.x,-.5,q.z,rot,function(B){ if(p[7]==='ponteemilio'){ var E=PON.emilio(B,{q:q,rot:rot,rampe:rampe,suolo:suolo}); piedi=E.piedi; info.pile=E.pile; info.archiC=E.arcs.map(function(a){ return (a.a+a.b)/2; }); info.larga=.4415; } else piedi=(p[7]==='ponteelio'?ponteElio:ponte)(B,'tutto',q,rot,p[11]); }); info.comune=p[2]; }      // i ponti che non cambiano restano nella maglia comune
    else { var mat=RM.matPietra(p[2]), fa=function(parti){ var C=new RM.Costruttore(); C.dentro(q.x,-.5,q.z,rot,function(B){ var pp=ponte(B,parti,q,rot); if(pp) piedi=pp; }); var g=C.maglia(mat); g.visible=false; RM.scene.add(g); return g; };
      var s={dal:p[3]||0, rotto:p[4], pile:p[5], taglio:p[10], intero:fa('tutto'), mezzo:(p[4]||p[10])?fa('rotto'):null, resti:p[5]?fa('pile'):null}; storie.push(s);
      RM.cliccabili=(RM.cliccabili||[]).concat([s.intero,s.mezzo,s.resti].filter(Boolean).map(function(g){ return {maglia:g, id:p[7]}; })); }
    if(p[9]) cantieri.push({da:p[9][0], a:p[9][1], g:scaffale(q,rot,7.5,.65,1.15)});
    info.piedi=piedi; RM.ponti.push(info);
  });
  function scaffale(q,rot,mezzo,larga,yTop){ var C=new RM.Costruttore(); C.dentro(q.x,-.5,q.z,rot,function(B){ impalcatura(B,mezzo,larga,yTop+.35); }); var g=C.maglia(RM.matPietra()); g.visible=false; g.receiveShadow=false; RM.scene.add(g); return g; }
  /* I due ponti dell'isola (Platner e Ashby, Pons Fabricius e Pons Cestius, letti il 25 novembre 2026).
     Fabricio: del 62 a.C., «between the left bank of the river and the island», lungo 62 m, due arcate di circa 24,25 e 24,50 m con un'arcata piccola fra loro, tufo e peperino
     rivestiti di travertino; «the best preserved bridge in Rome, being practically the original structure»: intero per tutto il periodo. La larghezza (6 m), le spalle e la luce
     dell'arcata piccola (4 m) non sono nella voce: schema.
     Cestio: «the first stone bridge from the island to the right bank»; sostituito da «what was practically a new structure, which the Emperors Valentinian I, Valens and Gratian
     finished in 369», dedicato nel 370 come pons Gratiani: «48 metres long and 8.20 wide», un'arcata centrale di 23,65 m e una piccola per lato di 5,80. Si disegna il ponte di
     Graziano, il solo di cui si sappiano le misure; com'era il ponte di prima la voce non lo dice. Il cantiere ha i ponteggi dal 367 al 369: la fine è della fonte, l'inizio è
     un'ipotesi (Graziano è augusto dall'agosto 367). Le pile e le spalle (4 m e 2,5 m) sono schema.
     Le arcate sono a tutto sesto e partono dal pelo dell'acqua del modello: l'impalcato sta così a 8,5 m, due metri sopra quello degli altri ponti; scende al piano dell'isola
     e alle rive con le rampe. */
  var A=asse(tC), F=asse(avanza(tC,2.1)), DB=1.24, YT=1.35;
  function dueSponde(Ax,lat,mezzo,larga,parti,id,nome){
    var q={x:Ax.q.x+Ax.dx[0]*lat, z:Ax.q.z+Ax.dx[1]*lat}, piedi=null;
    PC.A.dentro(q.x,-.5,q.z,Ax.rot,function(B){ misurato(B,parti,larga,DB,YT,P.travertino); piedi=rampe(B,q,Ax.rot,mezzo,YT,larga,P.travertino,suolo); });
    var pile=[], xp=-mezzo; parti.forEach(function(p,i){ if(p[1]===0 && i>0 && i<parti.length-1) pile.push([xp+p[0]/2,p[0]/2]); xp+=p[0]; });      // centro e mezza larghezza delle pile, per la schiuma del fiume (js/base.js, pileFiume; 27 novembre 2026)
    RM.ponti.push({id:id, nome:nome, x:q.x, z:q.z, rot:Ax.rot, mezzo:mezzo, larga:larga, yTop:YT-.5, classe:'A', comune:'A', piedi:piedi, pile:pile}); return q; }
  /* il capo sull'isola sta sull'orlo di travertino; il resto, più lungo del ramo del fiume del modello (22 m), finisce sulla riva */
  function orlo(d){ var u=d/MEZZA; return WI*Math.pow(1-Math.pow(Math.abs(u),u<0?2.6:1.7),.75); }      // mezza larghezza dell'isola a d unità dal suo centro
  var qF=dueSponde(F,-(orlo(5.3)+3.11-.15),3.11,.3,[[.27,0],[2.425,1.21],[.2,0],[.4,.2],[.2,0],[2.45,1.22],[.275,0]],'pontefabricio','Ponte Fabricio');      // dalla riva sinistra (-x) all'isola
  var qC=dueSponde(A,orlo(3.2)+2.42-.15,2.42,.41,[[.26,0],[.58,.29],[.4,0],[2.365,1.18],[.4,0],[.58,.29],[.255,0]],'pontecestio','Ponte Cestio');           // dall'isola a Trastevere (+x)
  cantieri.push({da:367,a:369.9,g:scaffale(qC,A.rot,2.42,.41,YT)});
  /* PARAPETTO DEL PONTE AURELIO dal 367 (Liverani 2020, pezzi ritrovati: pilastrini 0,80 x 1,30 m, lastre 3,15 x 1,30 x 0,35 m, iscrizione sul lato sud; la disposizione è schema). Sopra il parapetto basso di ponte(): dopo il crollo (772) resta solo sui due tratti rimasti. */
  (function(){ var ap=RM.ponti.filter(function(p){ return p.id==='ponteaurelio'; })[0]; if(!ap) return;
    function fa(tratti){ var C=new RM.Costruttore(); C.dentro(ap.x,-.5,ap.z,ap.rot,function(B){ tratti.forEach(function(t){ var xa=t[0], xb=t[1], n=Math.max(1,Math.round((xb-xa)/.395)), L=(xb-xa)/n, k;
          [1,-1].forEach(function(sg){ var z=sg*.597; for(k=0;k<n;k++){ var x0=xa+k*L; B.scatola(L-.08,.13,.036,x0+L/2,1.15,z,P.travertino); }
            for(k=0;k<=n;k++) B.scatola(.08,.15,.04,xa+k*L,1.15,z,RM.P.marmo);
            if(sg<0) for(k=0;k<n;k++) B.scatola(L-.16,.045,.006,xa+k*L+L/2,1.2,z-.0215,RM.col(0x8d8575)); }); }); });      // l'iscrizione sul lato sud: una fascia sulle lastre
      var g=C.maglia(RM.matPietra('B')); g.visible=false; RM.scene.add(g); return g; }
    storie.push({dal:367, rotto:772, intero:fa([[-7.5,7.5]]), mezzo:fa([[-7.5,-.9],[2.5,7.5]])}); })();
  /* PONTE DI PROBO, rifatto il 25 dicembre 2026 (fascicolo ricerca-16-7): a monte del ponte Aurelio, sulle pile di Lanciani (-128,1; -6,9) e (-126,5; -7,9), asse per la spalla sinistra (-123,6; -9,4). Origine locale al centro della pila 1;
     +x verso Trastevere (ovest), +z a monte. Dal 280; nell'800 in piedi (nessuna notizia di un crollo: detto in scheda). */
  var qPr=new THREE.Vector3(-128.1,-.5,-6.9), rPr=Math.atan2(.485,.875)+Math.PI, PRr=null;
  (function(){ var C=new RM.Costruttore(), cx={q:qPr,rot:rPr,suolo:suolo}; C.dentro(qPr.x,-.5,qPr.z,rPr,function(B){ PRr=PON.probo(B,cx); });
    var g=C.maglia(RM.matPietra('C')); g.visible=false; RM.scene.add(g); storie.push({dal:280, intero:g});
    RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:g, id:'ponteprobo'}]);
    RM.ponti.push({id:'ponteprobo', nome:'Ponte di Probo', x:qPr.x, z:qPr.z, rot:rPr, mezzo:3.5, larga:.325, yTop:.8, classe:'C', piedi:PRr.piedi, pile:PRr.pile, dal:280, archiC:PRr.archiC}); })();
  /* Il Sublicio, di legno: «The strongest evidence indicates that it crossed from the forum Boarium just below the later pons Aemilius»; «constructed of wood without metal of any sort
     whatsoever»; «the bridge was always repaired and was standing as late as the fifth century» (Platner e Ashby, Pons Sublicius, letto il 25 novembre 2026; la posizione «has been the
     subject of much dispute»). Qui 150 m a valle del ponte Emilio, dove la riva sinistra arriva all'inizio della via Ostiense (più a monte la rampa cadeva sul tempio rotondo), fino al 500: dopo il V secolo le fonti lette tacciono, e l'anno della fine è un'ipotesi. Lunghezza, larghezza, stilate
     e altezza dell'impalcato (4,5 m) sono schema. */
  /* 25 dicembre 2026: il Sublicio di pietra chiara sulle quattro pile di Lanciani; dal 500 restano le pile (Liverani: piloni visibili fino all'Ottocento). Il ponte di Teodosio: pile dal 381 con i ponteggi, finito dopo il 387 (scelta: 388), in piedi nell'800 */
  var qSu=new THREE.Vector3(-56.5,-.5,71.1), rSu=Math.atan2(.502,-.865), SUr=null, qTe2=new THREE.Vector3(-71.9,-.5,87.9), rTe=Math.atan2(.819,-.573), TEr=null;
  (function(){ function fa(Cx,rot,q,parti,fn){ var C=new RM.Costruttore(), cx={q:q,rot:rot,suolo:suolo}, r; C.dentro(q.x,-.5,q.z,rot,function(B){ r=fn(B,cx,parti); }); var g=C.maglia(RM.matPietra('C')); g.visible=false; RM.scene.add(g); return {g:g, r:r}; }
    var s1=fa(null,rSu,qSu,'tutto',PON.sublicio), s2=fa(null,rSu,qSu,'pile',PON.sublicio); SUr=s1.r; storie.push({dal:0, pile:500, intero:s1.g, resti:s2.g});
    RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:s1.g, id:'pontesublicio'},{maglia:s2.g, id:'pontesublicio'}]);
    RM.ponti.push({id:'pontesublicio', nome:'Ponte Sublicio', x:qSu.x, z:qSu.z, rot:rSu, mezzo:5.7, larga:.3, yTop:.45, classe:'C', piedi:SUr.piedi, pile:SUr.pile, archiC:SUr.arcsC});
    var t1=fa(null,rTe,qTe2,'tutto',PON.teodosio), t2=fa(null,rTe,qTe2,'pile',PON.teodosio); TEr=t1.r; storie.push({dal:388, intero:t1.g}); storie.push({dal:381, fino:388, intero:t2.g});
    RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:t1.g, id:'ponteteodosio'},{maglia:t2.g, id:'ponteteodosio'}]);
    RM.ponti.push({id:'ponteteodosio', nome:'Ponte di Teodosio', x:qTe2.x, z:qTe2.z, rot:rTe, mezzo:5.8, larga:.4, yTop:.65, classe:'C', piedi:TEr.piedi, pile:TEr.pile, dal:381, archiC:TEr.arcsC});
    var cR=Math.cos(rTe), sR=Math.sin(rTe), qc=new THREE.Vector3(qTe2.x-1.9*cR,-.5,qTe2.z+1.9*sR); cantieri.push({da:381,a:388,g:scaffale(qc,rTe,5.8,.4,1.15)}); })();
  /* Le strade sotto i ponti (28 novembre 2026; l'utente, con una cattura di ponte Milvio: una strada lastricata passava SOTTO l'arcata di riva). Il nastro di una strada segue il
     terreno (RM.nastro in js/base.js, fatto prima che i ponti esistano): dove una via attraversa il fiume su un ponte (Flaminia su ponte Milvio, la via del Borgo su ponte Elio)
     il nastro scendeva sotto l'impalcato, nascosto dall'acqua in mezzo ma visibile sotto le arcate asciutte delle rive. Qui i triangoli del nastro che cadono fra i due piedi
     delle rampe e dentro la larghezza del ponte si annullano: sul ponte la strada è l'impalcato stesso. Nessun triangolo in più, nessun disegno in più. */
  (function(){ var M=RM.magliaStrade; if(!M||!M.geometry.index) return; var g=M.geometry, P2=g.attributes.position, I=g.index.array, tolti=0;
    var tratti=RM.ponti.filter(function(p){ return p.piedi&&p.piedi.length===2; }).map(function(p){ var a=p.piedi[0], b=p.piedi[1], dx=b.x-a.x, dz=b.z-a.z, L=Math.hypot(dx,dz); return {a:a, ux:dx/L, uz:dz/L, L:L, w:(p.larga||.5)+.25}; });
    /* 29 novembre 2026 (l'utente, dall'iPhone a ponte Milvio: la Flaminia finiva sull'erba prima della testata): il nastro ha un tratto ogni 30 m, e si toglieva ogni triangolo col
       baricentro fra i due piedi: quello a cavallo di un piede spariva intero e lasciava fino a 30 m di prato fra la strada e la rampa. Ora si toglie solo un triangolo che sta tutto
       fra i due piedi (i suoi tre vertici); quello a cavallo resta, e la strada arriva al piede e sale per un paio di metri sulla rampa, che poi la copre */
    function dentro(q,v){ var rx=P2.getX(v)-q.a.x, rz=P2.getZ(v)-q.a.z, s=rx*q.ux+rz*q.uz; return s>-.05 && s<q.L+.05 && Math.abs(rx*q.uz-rz*q.ux)<q.w+.9; }
    for(var t=0;t<I.length;t+=3){ var cx=(P2.getX(I[t])+P2.getX(I[t+1])+P2.getX(I[t+2]))/3, cz=(P2.getZ(I[t])+P2.getZ(I[t+1])+P2.getZ(I[t+2]))/3;
      for(var k=0;k<tratti.length;k++){ var q=tratti[k], rx=cx-q.a.x, rz=cz-q.a.z, s=rx*q.ux+rz*q.uz, l=Math.abs(rx*q.uz-rz*q.ux);
        if(s>.15 && s<q.L-.15 && l<q.w && dentro(q,I[t]) && dentro(q,I[t+1]) && dentro(q,I[t+2])){ I[t+1]=I[t]; I[t+2]=I[t]; tolti++; break; } } }
    if(tolti){ g.index.needsUpdate=true; } RM.stradeSottoPonti=tolti;
    /* 27 dicembre 2026: alle due testate del ponte di Probo un orlo della via saliva di colpo di 23-27 cm in poco più di un metro (collaudo, strade.gradini): entro 11 m dal piede ogni sezione prende la media fra sé e le due vicine */
    RM.ponti.filter(function(p){ return p.id==='ponteprobo'; }).forEach(function(p){ p.piedi.forEach(function(f){ var S=[], s, ns=RM.nVertStrade>>1; for(s=0;s<ns;s++) if(Math.hypot((P2.getX(2*s)+P2.getX(2*s+1))/2-f.x,(P2.getZ(2*s)+P2.getZ(2*s+1))/2-f.z)<1.1) S.push(s);
      [0,1].forEach(function(l){ var Y=S.map(function(q){ return P2.getY(2*q+l); }); S.forEach(function(q,i){ var y=Y[i], n=1; if(S[i-1]===q-1){ y+=Y[i-1]; n++; } if(S[i+1]===q+1){ y+=Y[i+1]; n++; } P2.setY(2*q+l,y/n); }); }); }); });
    (function(){ var s, ns=RM.nVertStrade>>1; for(s=0;s<ns;s++){ var xa=P2.getX(2*s), za=P2.getZ(2*s), xb=P2.getX(2*s+1), zb=P2.getZ(2*s+1), w=Math.hypot(xa-xb,za-zb), d=P2.getY(2*s)-P2.getY(2*s+1); if(w<.2||Math.hypot((xa+xb)/2+182.4,(za+zb)/2+100.4)>1.6||Math.abs(d)<=.14*w) continue; if(d<0) P2.setY(2*s,P2.getY(2*s+1)-.14*w); else P2.setY(2*s+1,P2.getY(2*s)-.14*w); } })();      // la via a sud di Castel Sant'Angelo pendeva di traverso del 16%: l'orlo basso sale di 20 cm al più
    P2.needsUpdate=true; })();
  RM.moduli.push(function(anno){ storie.forEach(function(s){
    var su=anno>=s.dal&&!(s.fino&&anno>=s.fino), r=(s.rotto&&anno>=s.rotto)||(s.taglio&&anno>=s.taglio[0]&&anno<s.taglio[1]), pi=s.pile&&anno>=s.pile;      // taglio: un varco solo in quegli anni (ponte Milvio nel 312)
    s.intero.visible=su&&!r&&!pi; if(s.mezzo) s.mezzo.visible=!!(su&&r); if(s.resti) s.resti.visible=!!pi; });      // 30 dicembre 2026: sempre un sì o un no: con «undefined» three r128 disegna, e il ponte rotto stava dentro quello intero
    cantieri.forEach(function(c){ c.g.visible=anno>=c.da&&anno<c.a; }); });
  /* l'isola: fiancate di travertino e piano.
     27 novembre 2026 (l'utente: «E l'isola Tiberina?»; voce Insula Tiberina di Platner e Ashby riletta lo stesso giorno, src/testi/topografia-fonti.md, «La patina del tempo»):
     isola, obelisco e case hanno ora maglie loro, fuori dalla maglia comune dei ponti. L'isola (scheda isolatiberina) prende la patina comune e l'erba fra le pietre del
     piano (RM_PAT_ERBA): quando smise di essere curata nessuna fonte letta lo dice, e la patina segue il ritmo di tutta la città. La voce dice che la forma di nave era di
     tutta l'isola («a wall was erected which in shape reproduced exactly the sides of a Roman ship») e che oggi ne resta una parte di travertino al capo est: la forma resta
     com'era. Lo stesso materiale delle fiancate di prima, così negli anni romani nulla cambia. */
  var IS=new RM.Costruttore(); B=IS;
  (function(){ var i;
    for(i=0;i<NI*2;i++){ var a=isS[i], b=isS[i+1], e=isD[i], f=isD[i+1];
      B.quad([b[0],-.5,b[1]],[a[0],-.5,a[1]],[a[2],.35,a[3]],[b[2],.35,b[3]],P.travertino).quad([e[0],-.5,e[1]],[f[0],-.5,f[1]],[f[2],.35,f[3]],[e[2],.35,e[3]],P.travertino);      // le fiancate di travertino
      B.quad([b[2],.35,b[3]],[a[2],.35,a[3]],[e[2],.35,e[3]],[f[2],.35,f[3]],P.selce); }                                                                                           // il piano dell'isola
    /* la strada fra le due teste, sul piano dell'isola: oggi via di Ponte Quattro Capi e piazza di San Bartolomeo (OpenStreetMap); in antico il tracciato non è noto */
    var pf=(RM.ponti.filter(function(p){ return p.id==='pontefabricio'; })[0].piedi||[])[1], pc=(RM.ponti.filter(function(p){ return p.id==='pontecestio'; })[0].piedi||[])[0];
    if(pf&&pc){ var dx=pc.x-pf.x, dz=pc.z-pf.z, l=Math.hypot(dx,dz)||1, nx=-dz/l*.32, nz=dx/l*.32, via=RM.col(0x6e685d);
      B.quad([pf.x+nx,.37,pf.z+nz],[pc.x+nx,.37,pc.z+nz],[pc.x-nx,.37,pc.z-nz],[pf.x-nx,.37,pf.z-nz],via); }
    /* L'obelisco (scheda obeliscoisola). Platner e Ashby, Insula Tiberina: «An obelisk, fragments of which are in the museum at Naples, is thought to have represented the mast».
       La voce non dà misure, né il posto, né quando cadde: qui a metà dell'isola (dove starebbe l'albero), alto 14 m sul suo basamento come prima, ed è uno schema detto nella scheda;
       resta in piedi fino all'852 («non si sa quando cadde», come gli altri obelischi). Due case a monte (indicative): nessuna fonte letta parla di case sull'isola; qui sono
       lasciate dal 550 come tante case della città, perdono il tetto nel 600 e i muri calano fino al 700 (scelte dette nella scheda dell'isola). */
    var M0=asse(tIs), rM0=Math.atan2(M0.tg[0],M0.tg[1]), OB=new RM.Costruttore(), CA=new RM.Costruttore(), CR=new RM.Costruttore();
    OB.dentro(M0.q.x,.35,M0.q.z,rM0,function(B){ var LT=B.lt, a=.07, b=.048, y0=.3, y1=1.56, y2=1.7, k;      // 22 dicembre 2026, notte: era un cilindro a quattro lati con la luce sfumata e i giunti dei conci, sembrava una ciminiera; ora un monolite squadrato con la cuspide (misure: schema, come prima)
      B.scatola(.34,.08,.34,0,0,0,P.travertino).scatola(.24,.2,.24,0,.08,0,P.marmo).scatola(.28,.02,.28,0,.28,0,P.marmo); B.lt=2;
      for(k=0;k<4;k++) B.dentro(0,0,0,k*Math.PI/2,function(B){ B.quad([-a,y0,a],[a,y0,a],[b,y1,b],[-b,y1,b],P.granito).tri([-b,y1,b],[b,y1,b],[0,y2,0],P.granito); }); B.lt=LT; });
    CA.dentro(M0.q.x,.35,M0.q.z,rM0,function(B){
      B.scatola(2.2,.9,2.2,.2,0,-4.2,P.intonaco).falde(2.4,.5,2.2,.2,.9,-4.2,P.coppi); B.scatola(1.5,.7,2.2,-.1,0,-7.3,P.intonaco).falde(2.2,.4,1.7,-.1,.7,-7.3,P.coppi,Math.PI/2); });
    CR.dentro(M0.q.x,.35,M0.q.z,rM0,function(B){      // le stesse due case senza tetto: muri sottili di altezza diversa, a pezzi
      [[2.2,.12,.2,-5.24,.9],[2.2,.12,.2,-3.16,.62],[.12,2.2,1.24,-4.2,.8],[.12,1.3,-.84,-4.75,.55],[.12,.6,-.84,-3.5,.3]].forEach(function(w){ B.scatola(w[0],w[4],w[1],w[2],0,w[3],P.intonaco); });
      [[1.5,.12,-.1,-8.34,.7],[1.5,.12,-.1,-6.26,.4],[.12,2.2,-.79,-7.3,.62],[.12,1.1,.59,-7.85,.5]].forEach(function(w){ B.scatola(w[0],w[4],w[1],w[2],0,w[3],P.intonaco); });
      B.scatola(1.1,.06,.9,.3,0,-4.4,P.tufo).scatola(.8,.05,.7,-.2,0,-7.1,P.tufo); });      // i calcinacci a terra
    var gOb=OB.maglia(RM.matPietra(classe('obeliscoisola'))), gCa=CA.maglia(RM.matPietra('C')), mCr=RM.matPietra('C'); mCr.defines={RM_PAT_ERBA:''}; var gCr=CR.maglia(mCr);
    gCr.visible=false; [gOb,gCa,gCr].forEach(function(g){ g.userData.gruppo='monumenti'; RM.scene.add(g); });
    gCr.position.y=.35; gCr.geometry.translate(0,-.35,0);      // i muri calano verso il piano dell'isola
    RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:gOb, id:'obeliscoisola'},{maglia:gCa, id:'isolatiberina'},{maglia:gCr, id:'isolatiberina'}]);
    RM.MONUMENTI.push({id:'obeliscoisola', nome:"Obelisco dell'isola Tiberina", x:M0.q.x, z:M0.q.z, raggio:1, alto:1.7});
    RM.moduli.push(function(anno){ gCa.visible=anno<600; gCr.visible=anno>=600; gCr.scale.y=1-.55*RM.sfuma(600,700,anno);
      mCr.userData.patinaPropria=true; mCr.userData.patina.value=RM.patinaSpenta?0:Math.max(RM.patinaAnno(anno),.35*RM.sfuma(600,640,anno)); });      // la casa lasciata e scoperchiata prende l'erba anche prima che la patina della città sia forte
  })();
  var mIs=RM.matPietra('A'); mIs.defines={RM_PAT_ERBA:''}; var gIs=IS.maglia(mIs); gIs.userData.gruppo='monumenti'; RM.scene.add(gIs);
  RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:gIs, id:'isolatiberina'}]);
  RM.MONUMENTI.push({id:'isolatiberina', nome:'Isola Tiberina', x:M0x(), z:M0z(), raggio:12, alto:.9});
  function M0x(){ return asse(tIs).q.x; } function M0z(){ return asse(tIs).q.z; }
  /* Il tempio di Esculapio: «probably occupied the site of the present church of S. Bartolomeo» (Platner e Ashby, Aedes Aesculapii, letto il 25 novembre 2026), che sta «toward the E end,
     or prow, of the island» (Insula Tiberina): qui a valle dei ponti, con la fronte verso di loro, come la chiesa di oggi sulla sua piazza. Forma e misure non sono nella voce
     («There are no certain remains of this temple»): il tempio è uno schema. Ha una sua maglia per avere lo stato (MONUMENTI.esculapio in js/dati.js): chiuso al culto nel 392
     come gli altri templi (scelta del modello, src/testi/audit-anacronismi.md), poi abbandonato ma in piedi, perché nessuna fonte letta dice quando cadde. */
  (function(){ var T=asse(avanza(tC,5.6)), C=new RM.Costruttore(); C.tempio(1.6,2.6,1.1,0,0,0,{fronte:4,podio:.25});
    var g=C.maglia(RM.matPietra()); g.geometry.computeBoundingBox(); var mt=RM.matRovina(g.geometry.boundingBox.max.y); g.material=mt; g.customDepthMaterial=mt.userData.ombra;
    g.position.set(T.q.x,.35,T.q.z); g.rotation.y=Math.atan2(-T.tg[0],-T.tg[1]); g.userData.gruppo='monumenti'; RM.scene.add(g);      // la fronte (+z locale) guarda a monte
    RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:g, id:'esculapio'}]);
    RM.MONUMENTI.push({id:'esculapio', nome:'Tempio di Esculapio (isola Tiberina)', x:T.q.x, z:T.q.z, raggio:5, alto:1.5});
    RM.moduli.push(function(anno){ var q=RM.statoMonumento('esculapio',anno), rv=RM.rovina('esculapio',anno), u=mt.userData.u, TN=RM.TINTA;
      mt.color.copy(TN[q.s0]||TN.uso).lerp(TN[q.s1]||TN.uso,q.t); u.uRovina.value=rv.r; u.uSpoglio.value=rv.s; u.uCrepe.value=rv.c; u.uVerde.value=rv.v; u.uIntonaco.value=rv.i; u.uPulito.value=rv.pulito||0; u.uPatina.value=RM.patinaMon('esculapio',anno); });
  })();
  ['A','B','C'].forEach(function(k){ var g=PC[k].maglia(RM.matPietra(k)); RM.scene.add(g);
    /* un clic sui ponti della maglia comune apre la scheda del ponte più vicino; sull'isola quella del tempio */
    RM.cliccabili=(RM.cliccabili||[]).concat([{maglia:g, id:function(h){ var x=h.point.x, z=h.point.z, m=1e9, id=null; if(k==='A'&&sullIsola(x,z)) return 'isolatiberina';
      RM.ponti.forEach(function(p){ if(p.comune!==k) return; var d=Math.hypot(p.x-x,p.z-z); if(d<m){ m=d; id=p.id; } }); return id; }}]); });
  RM.ponti.forEach(function(p){ RM.MONUMENTI.push({id:p.id, nome:p.nome, x:p.x, z:p.z, raggio:8, alto:1}); });
})();

/* Le testate dei ponti scendono (o salgono) fino al terreno con una rampa: prima l'impalcato finiva di colpo sopra la riva o dentro (23 novembre 2026, l'utente: «sembra che i ponti
   siano sospesi senza finire»). q, rot: centro del ponte e rotazione; mezzo: metà lunghezza; yTop: piano dell'impalcato in coordinate locali (origine a -0,5); larga: metà larghezza */
/* suolo: la quota del terreno (nel mondo) da usare; per i ponti dell'isola è il piano dell'isola. Restituisce i due piedi, [lato -x, lato +x], in coordinate del mondo (25 novembre 2026: servono a far cominciare le strade lì) */
function rampe(B,q,rot,mezzo,yTop,larga,colore,suolo){
  var c=Math.cos(rot), sn=Math.sin(rot), hq=suolo||RM.hSuolo||RM.h;
  return [-1,1].map(function(s){
    /* il terreno lungo l'asse, mezzo metro alla volta. Se arriva all'altezza dell'impalcato, la rampa (quasi piana) va fin lì; se no si prende il punto più alto trovato
       (sull'isola, oltre il suo piano, c'è di nuovo il letto del fiume) e la pendenza decide la lunghezza. Prima, quando il terreno raggiungeva l'impalcato più in là,
       la rampa non si faceva e l'impalcato finiva in aria (25 novembre 2026, ponte Sublicio) */
    var m=Array.isArray(mezzo)?mezzo[s<0?0:1]:mezzo;      // mezzo può essere [lato -x, lato +x] (ponte Elio, 3 dicembre 2026)
    var x0=s*m, k, yg=-1e9, Lf=0, g0=hq(q.x+x0*c,q.z-x0*sn)+.5;
    for(k=1;k<=12;k++){ var xl=s*(m+k*.5), yk=hq(q.x+xl*c,q.z-xl*sn)+.5; if(yk>=yTop-.08){ Lf=k*.5; break; } yg=Math.max(yg,yk); }
    var dy=Lf?0:yg-yTop; if(!Lf&&Math.abs(dy)<.05) return {x:q.x+x0*c, z:q.z-x0*sn, y:yTop-.5};
    var L=Lf||Math.min(6,Math.max(1.2,Math.abs(dy)*3)), x1=s*(m+L), y1=hq(q.x+x1*c,q.z-x1*sn)+.5+.04, fondo=Math.min(yTop,y1,g0)-.4;      // i fianchi scendono fino al terreno sotto la testata
    B.quad([x0,yTop,larga],[x1,y1,larga],[x1,y1,-larga],[x0,yTop,-larga],colore);      // il piano della rampa
    B.quad([x0,fondo,larga],[x1,fondo,larga],[x1,y1,larga],[x0,yTop,larga],colore).quad([x0,yTop,-larga],[x1,y1,-larga],[x1,fondo,-larga],[x0,fondo,-larga],colore);      // i fianchi
    return {x:q.x+x1*c, z:q.z-x1*sn, y:y1-.5};
  });
}
/* 312: il ponte provvisorio di Massenzio accanto al ponte Milvio. Zosimo II 15-16 (traduzione del 1814): un ponte di travi in due metà, unite al centro da ferri; toglierli era il piano
   di Massenzio, ma il testo non dice che furono tolti: le travi cedono sotto il peso dei fuggiaschi. Eusebio, Storia ecclesiastica IX 9, 5-7: un ponte di barche; Lattanzio 44, 9: il ponte
   alle spalle di Massenzio «viene tagliato». Nessuna fonte dice dove fosse il ponte provvisorio, né che i ponti in uso fossero due (riletti il 26 novembre 2026: src/testi/scene-roma-fonti.md):
   qui una passerella di travi su cavalletti, una trentina di metri a monte del ponte di pietra, visibile solo nella tappa del 312. È uno schema, detto nella didascalia (milvio312 in js/dati.js).
   Scelta dell'utente del 26 novembre 2026 («Pietra tagliato»): nel 312 il ponte di pietra si mostra interrotto, come in Lattanzio 44, 9 («Pons a tergo eius scinditur»; «ad pontem, qui
   interruptus erat»), con il ponte di travi di Zosimo accanto. Unire i due racconti è una ricostruzione: nessuna fonte parla di due ponti. Il varco è la forma 'rotto' di ponte()
   (manca l'arcata di mezzo, restano le pile), solo dal 311,6 al 313 (campo taglio in GENERICI): punto e forma del taglio non sono nelle fonti, nessuno lo taglia sulla scena.
   Dal 24 novembre 2026 la passerella, con le sue rampe, sta in js/scene-tappe.js (fuga312), in due metà che cedono al centro. */

/* ---------- tombe senza nome lungo le vie (giro 3, 4 dicembre 2026) ----------
   Fonti (Platner e Ashby, voci delle vie, lette il 4 dicembre 2026): via Appia «flanked with tombs and columbaria both within and without the walls»; via Latina, fra il bivio e la porta,
   «The whole triangle between the two roads was occupied by tombs»; via Flaminia: le chiese di piazza del Popolo «both stand on ancient tombs, while many other tombs were sacrificed for
   the construction of the Porta Flaminia»; via Salaria: le tombe di Sulpicio Massimo e di Lucilio Peto (voce Sepulcra). Quali tombe fossero e dove stesse ognuna le fonti non lo dicono:
   qui file di tombe senza nome, uno SCHEMA detto nel piede. Una geometria sola a istanze, col materiale degli acquedotti (nessun programma nuovo, un disegno): un dado su zoccolo con la
   cornice e il tetto a due falde; la misura fa la specie (altare basso, edicola, tomba a torre, recinto largo e basso; forme guardate sulle fotografie dei resti dell'Appia). Posti e misure
   scelti dal posto con RM.grana: mai sulla carreggiata, nell'acqua, sulle mura o a ridosso, in un lotto di casa, in una zona di monumento o di chiesa, negli horti, sotto un acquedotto,
   accanto a una porta. Funzione del solo anno: dal 550 una parte è spogliata (più bassa e più scura, schema), sempre di più fino all'800. Le tombe che la cinta del 271 tagliò non ci sono. */
var modTombe=(function(){
  var mat=RM.matPietraAcque; if(!mat) return function(){};
  RM.QUALITA.tombe=[0,1,1,1,0];
  /* Le cinque specie (5 dicembre 2026, giro 3 bis), guardate su sei fotografie di Wikimedia Commons dell'Appia Antica (sepolcro di Ilario Fusco, sepolcro di Priscilla, il «monumento
     dorico» due volte, il sepolcro di Annia Regilla, la tomba di Cecilia Metella): altare di pietra grigia col fregio e i due pulvini in cima, senza tetto; edicola di mattone col
     timpano; tomba a torre a due piani con la punta a piramide; tamburo rotondo su un dado quadrato; recinto di muri bassi. Ogni specie in misura 1 x 1 x 1, base a quota 0: la
     tomba la scala con w, h, d. Le tombe stanno in una maglia sola (un disegno, nessun programma nuovo): le specie, i posti, le tinte e lo spoglio sono scritti nei vertici. */
  var GRIGIO=RM.col(0xbdb6a6);
  var FORME=[
    function(B,r){ if(!r){ B.scatola(.9,1,.9,0,0,0,GRIGIO); return; } B.scatola(.86,.8,.86,0,0,0,GRIGIO).scatola(.94,.1,.94,0,.8,0,GRIGIO); [-1,1].forEach(function(q){ B.scatola(.18,.1,.84,q*.33,.9,0,GRIGIO); }); },      // altare, come il «monumento dorico»: dado, cornice, pulvini
    function(B,r){ if(!r){ B.scatola(.9,.8,.9,0,0,0,P.mattone).falde(.92,.2,.92,0,.8,0,P.coppi,0,P.mattone); return; } B.scatola(1,.12,1,0,0,0,P.travertino).scatola(.86,.62,.86,0,.12,0,P.mattone).scatola(.94,.06,.94,0,.74,0,P.travertino).falde(.94,.2,.94,0,.8,0,P.coppi,0,P.mattone); },      // edicola di mattone col timpano (Annia Regilla, Ilario Fusco)
    function(B,r){ if(!r){ B.scatola(.9,.55,.9,0,0,0,P.travertino).scatola(.7,.45,.7,0,.55,0,P.travertino); return; } B.scatola(1,.1,1,0,0,0,P.travertino).scatola(.9,.45,.9,0,.1,0,P.travertino).scatola(.96,.05,.96,0,.55,0,P.travertino).scatola(.7,.3,.7,0,.6,0,P.travertino).cono(.495,.1,0,.9,0,P.travertino,4); },      // tomba a torre
    function(B,r){ B.scatola(1,.35,1,0,0,0,P.travertino).cilindro(.42,r?.5:.65,0,.35,0,P.travertino,null,r?8:6); if(r) B.cono(.42,.15,0,.85,0,P.tufo,8); },      // tamburo su un dado (Priscilla, Cecilia Metella)
    function(B){ B.scatola(1,1,.07,0,0,.465,P.tufo).scatola(1,1,.07,0,0,-.465,P.tufo).scatola(.07,1,.86,.465,0,0,P.tufo).scatola(.07,1,.86,-.465,0,0,P.tufo); }      // recinto
  ];
  var KIT={};
  function kit(ricca){ if(KIT[ricca]) return KIT[ricca]; var K=[]; FORME.forEach(function(f){ var B=new RM.Costruttore(); f(B,ricca); K.push({p:B.pos.slice(),n:B.nor.slice(),c:B.col.slice(),t:B.tip.slice()}); }); return KIT[ricca]=K; }
  var TAMPONI_FERMI=!/[?&]tamponi=vecchi/.test(location.search);      // dal 15 dicembre 2026 acceso a tutti (dati identici, provato il 14; ?tamponi=vecchi torna a prima). Riserva 1334: lo spoglio riscrive i vertici dentro la geometria che c'è, senza cancellare e ricreare i tamponi della scheda grafica a ogni passo di 25 anni
  function costruisci(ricca,k,vecchia){ var K=kit(ricca), sp=.45*RM.sfuma(550,800,k), nv=0, j=0; lista.forEach(function(o){ nv+=K[o.ti].p.length/3; });
    var riuso=!!(vecchia && vecchia.attributes.position && vecchia.attributes.position.count===nv), A=riuso?vecchia.attributes:null;
    var P3=riuso?A.position.array:new Float32Array(nv*3), N3=riuso?A.normal.array:new Float32Array(nv*3), C3=riuso?A.color.array:new Float32Array(nv*3), T1=riuso?A.tipo.array:new Float32Array(nv), c=new THREE.Color();
    lista.forEach(function(o){ var q=K[o.ti], giu=k>=550&&o.sp<sp, sy=o.h*(giu?.5:1), ca=Math.cos(o.ry), sa=Math.sin(o.ry);
      c.copy(TINTE[o.t<.5?0:o.t<.8?1:2]); if(giu) c.multiply(SPOGLIA);
      for(var i=0;i<q.p.length;i+=3,j++){ var x=q.p[i]*o.w, y=q.p[i+1]*sy, z=q.p[i+2]*o.d, nx=q.n[i]/o.w, ny=q.n[i+1]/sy, nz=q.n[i+2]/o.d, L=Math.hypot(nx,ny,nz)||1;
        P3[j*3]=o.x+x*ca+z*sa; P3[j*3+1]=o.y+y; P3[j*3+2]=o.z-x*sa+z*ca;
        N3[j*3]=(nx*ca+nz*sa)/L; N3[j*3+1]=ny/L; N3[j*3+2]=(-nx*sa+nz*ca)/L;
        C3[j*3]=q.c[i]*c.r; C3[j*3+1]=q.c[i+1]*c.g; C3[j*3+2]=q.c[i+2]*c.b; T1[j]=q.t[i/3]; } });
    if(riuso){ A.position.needsUpdate=A.normal.needsUpdate=A.color.needsUpdate=true; vecchia.computeBoundingSphere(); return vecchia; }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(P3,3)); g.setAttribute('normal',new THREE.BufferAttribute(N3,3)); g.setAttribute('color',new THREE.BufferAttribute(C3,3)); g.setAttribute('tipo',new THREE.BufferAttribute(T1,1));
    g.userData.viva=true; g.computeBoundingSphere(); return g; }      // viva: lo spoglio la riscrive vertice per vertice, senza indice (RM.vertici la lascia com'è)
  /* le vie: indice in RM_TOPO.strade, il tratto [da, a] in unità lungo la via misurate dalla porta (negativo = dentro), e dentro le mura il punto da cui comincia */
  var VIE=[{s:1, porta:'portaappia', fuori:130, dentro:[118.1,174.7]}, {s:9, porta:'portalatina', fuori:110, dentro:[118.1,174.7]}, {s:0, porta:'portaflaminia', fuori:60}, {s:12, porta:'portasalaria', fuori:70}];
  var lista=null, m=null, ultimo=null, TINTE=[new THREE.Color(1,1,1), RM.col(0xf2cdb6), RM.col(0xdad6c4)], SPOGLIA=RM.col(0xb9ab98);
  function prepara(){
    lista=[]; var T=(window.RM_TOPO||{}), S=T.strade||[], LG=T.stradeLarghe||[], posti=RM.portePosti||[], case_=RM.isolati||[], zone=RM.zone||[], camp=RM.campateAcquedotti||[], hq=RM.hSuolo||RM.h;
    var RC=case_.map(function(b){ return Math.hypot(Math.max(b.w||0,b.w0||0),Math.max(b.d||0,b.d0||0))/2; });      // il raggio di ogni casa una volta sola (26 dicembre 2026, costruzione svelta)
    function occupato(x,z,r){
      if(RM.distFiume(x,z)<7) return true;
      if(RM.distLinea(x,z,RM.MURA,true)<1.3+r) return true;
      var cs=RM.campoStrade?RM.campoStrade(x,z):null; if(cs && cs.e<.12+r*.7) return true;
      for(var i=0;i<posti.length;i++) if(Math.hypot(x-posti[i].x,z-posti[i].z)<3.2) return true;
      for(i=0;i<zone.length;i++){ var q=zone[i], far=q.r+(q.a?(q.t||0)+Math.abs(q.a)+Math.abs(q.b):0)+r+1e-4; if(Math.abs(x-q.x)>far || Math.abs(z-q.z)>far) continue; if(RM.dZona(q,x,z)<q.r+(q.a?q.t||0:0)+r) return true; }      // prima la distanza dei centri (26 dicembre 2026)
      for(i=0;i<RM.HORTI.length;i++){ q=RM.HORTI[i]; if(Math.hypot(x-q[0],z-q[1])<q[2]+1) return true; }
      for(i=0;i<camp.length;i++){ q=camp[i]; if(Math.abs(x-q.x)<6 && Math.hypot(x-q.x,z-q.z)<1.2+r+q.len*.5) return true; }
      for(i=0;i<case_.length;i++){ var b=case_[i], R=RC[i]; if(Math.abs(x-b.x)<R+r+.3 && Math.hypot(x-b.x,z-b.z)<R+r+.3) return true; }
      for(i=0;i<lista.length;i++) if(Math.hypot(x-lista[i].x,z-lista[i].z)<lista[i].r+r+.25) return true;
      return false; }
    VIE.forEach(function(v,iv){
      var p=S[v.s]; if(!p) return; var lw=LG[v.s]||.6, g=posti.filter(function(o){ return o.id===v.porta; })[0]; if(!g) return;
      /* la via campionata ogni 0,25 unità con la distanza lungo la via; la porta e l'inizio del tratto dentro sono i campioni più vicini */
      var C=[], L=0, k, j; for(k=0;k<p.length-1;k++){ var a=p[k], b=p[k+1], n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.25)); for(j=0;j<n;j++){ var t=j/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t; if(C.length) L+=Math.hypot(x-C[C.length-1].x,z-C[C.length-1].z); C.push({x:x,z:z,s:L,ux:(b[0]-a[0]),uz:(b[1]-a[1])}); } }
      function vicino(q){ var bi=0, bd=1e9; C.forEach(function(c,i){ var d=Math.hypot(c.x-q[0],c.z-q[1]); if(d<bd){ bd=d; bi=i; } }); return C[bi].s; }
      var sg=vicino([g.x,g.z]), verso=C[C.length-1].s>sg?1:-1, s0=v.dentro?vicino(v.dentro):null;
      var tratti=[[sg+2.6*verso, sg+v.fuori*verso, false]]; if(s0!=null) tratti.push([s0+1.2*(sg>s0?1:-1), sg-2.6*verso, true]);
      tratti.forEach(function(tr){ var lo=Math.min(tr[0],tr[1]), hi=Math.max(tr[0],tr[1]), n=0;
        C.forEach(function(c,i){ if(c.s<lo || c.s>hi || (i%6)) return;      // un posto ogni 1,5 unità lungo la via
          var u=Math.hypot(c.ux,c.uz)||1, ux=c.ux/u, uz=c.uz/u; n++;
          [-1,1].forEach(function(lato){ var key=iv*10000+Math.round(c.s/1.5)*2+(lato>0?1:0);
            if(RM.grana(key,401)>.5) return;      // circa metà dei posti: il peso resta sotto lo 0,5% dei triangoli
            var sp=RM.grana(key,402), w, d, h;
            if(sp<.35){ w=.3+.1*RM.grana(key,404); d=w*.8; h=.28+.08*RM.grana(key,405); }       // altare
            else if(sp<.68){ w=.4+.12*RM.grana(key,404); d=w; h=.5+.2*RM.grana(key,405); }      // edicola
            else if(sp<.86){ w=.55+.15*RM.grana(key,404); d=w; h=.8+.35*RM.grana(key,405); }   // tomba a torre
            else { w=.8+.3*RM.grana(key,404); d=w*.8; h=.2+.05*RM.grana(key,405); }             // recinto
            var r=Math.hypot(w,d)/2, off=lw+.2+w/2+.6*RM.grana(key,406), x=c.x-uz*lato*off, z=c.z+ux*lato*off;
            if(tr[2]!==RM.dentroMura(x,z)) return;
            if(occupato(x,z,r)) return;
            var ry=Math.atan2(ux,uz), ca=Math.cos(ry), sa=Math.sin(ry), mn=1e9, mx=-1e9;
            [[-1,-1],[1,-1],[-1,1],[1,1],[0,0]].forEach(function(q){ var lx=q[0]*w/2, lz=q[1]*d/2, y=hq(x+lx*ca+lz*sa,z-lx*sa+lz*ca); mn=Math.min(mn,y); mx=Math.max(mx,y); });
            if(mx-mn>.3) return;      // non sui pendii forti
            var ti=sp<.35?0:sp<.52?1:sp<.68?3:sp<.86?2:4;      // altare, edicola, tamburo, torre, recinto (le misure restano quelle del 4 dicembre: posti e numero delle tombe non cambiano)
            lista.push({x:x,z:z,y:mn-.03,ry:ry,w:w,d:d,h:h+(mx-mn),r:r,t:RM.grana(key,407),sp:RM.grana(key,408),ti:ti}); }); }); }); });
    m=istanze(costruisci(RM.QUALITA.tombe[RM.q],0),mat,1); m.count=1; m.setMatrixAt(0,new THREE.Matrix4()); m.setColorAt(0,new THREE.Color(1,1,1)); m.userData.tombe=true; ultimo=0;      // una sola istanza: la maglia intera
    if(RM.qualita && RM.qualita.quando) RM.qualita.quando(function(gq){ var nuova=costruisci(RM.QUALITA.tombe[gq],ultimo||0); m.geometry.dispose(); m.geometry=nuova; });
    RM.tombeLungoLeVie=lista; }
  return function(anno){
    if(!lista) prepara();
    var k=anno<550?0:Math.floor(Math.min(anno,800)/25)*25; if(k===ultimo) return; ultimo=k;      // lo spoglio va a passi di 25 anni: la maglia si riscrive al più undici volte fra il 550 e l'800
    var nuova=costruisci(RM.QUALITA.tombe[RM.q],k,TAMPONI_FERMI?m.geometry:null); if(nuova!==m.geometry){ m.geometry.dispose(); m.geometry=nuova; } };
})();
RM.moduli.push(modTombe);

/* avanzamento del cantiere delle mura (0-1): aperto nel 271, il grosso fatto alla morte di Aureliano, finito sotto Probo (vedi sopra); alla tappa del 271 è appena cominciato */
var CANTIERE_MURA=[[270.6,0],[271,.3],[275,.85],[280,1]];
var passoMura={};      // nel viaggio fra due tappe al più otto volte al secondo; all'arrivo sempre (RM.saltaPasso in js/base.js)
var modMura=function(anno){ if(RM.saltaPasso && RM.saltaPasso(passoMura,125)) return;
  if(RM.aPezzi){ if(modMura.fatto!==anno){ modMura.fatto=anno; mura(Math.max(D.interp(D.MURA_ALTE,anno),anno>=270.6?1:0),anno,D.interp(CANTIERE_MURA,anno)); return false; }      // all'arrivo a pezzi (js/pagina.js): le mura in un fotogramma, gli acquedotti nel seguente
    modMura.fatto=null; acque(anno); return; }
  modMura.fatto=null; mura(Math.max(D.interp(D.MURA_ALTE,anno),anno>=270.6?1:0),anno,D.interp(CANTIERE_MURA,anno));   // brecce di Totila, rattoppi, danni e restauri dei papi: anno per anno nei passi (sopra)
  acque(anno);
};
modMura.arrivo=0; RM.moduli.push(modMura);      // sul telefono nel viaggio fra due tappe non lavora (28 novembre 2026)
})();
