/* Costruttore: accumula solidi semplici in un'unica geometria colorata per vertice.
   Un monumento intero diventa così una sola maglia, con colonne, arcate e tetti. */
(function(){
'use strict';
var RM=window.RM; if(!RM||RM.guasto) return;

/* tavolozza (colori lineari) */
/* 21 dicembre 2026 (giro della pietra; riserva 1568): il travertino era una crema (e8dcc2, croma 15); la fotografia del fascicolo dei pavimenti dà un grigio chiaro appena caldo (circa bcbbb6).
   Ora beb7a8: un beige grigio, più scuro e più caldo del marmo, che diventa f2f1ee, quasi neutro. Forchette a schermo, al sole: in uso croma 5-13, lasciato 3-12 (lo ingrigisce la patina), da fotografie
   (src/prove/fonti-utente/colore-pietra-20261221); la sola misura con strumento letta è su un campione non romano. ?pietra=prima: i colori di prima. */
/* LUCE_PIETRA: patina e degrado riconoscono la pietra chiara dalla luce del suo colore; col travertino più scuro finirebbe fra tufi e mattoni. Il blu lo distingue (travertino 0,40,
   marmo 0,82, intonaco 0,39, tufo 0,25, mattone 0,17, in luce lineare): 1,4 volte il blu lo tiene sopra 0,56, fra le pietre chiare; per intonaco, tufo e mattone conta ancora la luce di prima. */
var LUCE_PIETRA=RM.pietraPrima?'dot(vColor,vec3(0.3,0.59,0.11))':'max(dot(vColor,vec3(0.3,0.59,0.11)),1.4*vColor.b)';
var GRIGIO_S=RM.pietraPrima?'0.5,0.7':'0.47,0.6';      // da che luce la pietra vecchia si fa grigia (ptVe, nella patina): soglia abbassata col travertino nuovo
var P=RM.P={ travertino:RM.col(RM.pietraPrima?0xe8dcc2:0xbeb7a8), marmo:RM.col(RM.pietraPrima?0xf3ede0:0xcfcecb), tufo:RM.col(RM.pietraPrima?0xc9b08a:0xa5937e), mattone:RM.col(0xb39274), intonaco:RM.col(0xe3cfa8),
  coppi:RM.col(0xb0603e), bronzo:RM.col(0x957a45), oro:RM.col(0xbf9c4e), ombra:RM.col(0x2c221b), sabbia:RM.col(0xd8c08f), arena:RM.col(0xd8c08f),
  prato:RM.col(0x747d58), chioma:RM.col(0x3f5b33), chioma2:RM.col(0x5c8a3a), tronco:RM.col(0x5a4633), legnoNudo:RM.col(0x6b5642), selce:RM.col(0xb9ad98), acqua:RM.col(0x6d9aa0), cocci:RM.col(0x9c7355), statua:RM.col(0x7a6238), granito:RM.col(0x9d9b97), granitoRosso:RM.col(0xb08a76), granitoVaticano:RM.col(0xa89280), terra:RM.col(0xae9472) };      // terra (6 dicembre 2026, giro B bis): la pista di terra battuta del circo Variano (il pannello della Soprintendenza), più scura della sabbia del Circo Massimo      // granitoVaticano (3 dicembre 2026): il granito dell'obelisco Vaticano, «red granite» per Platner e Ashby, ma nelle fotografie (Wikimedia Commons, «The Vatican obelisk at St. Peter's Square.jpg», «Vatican Obelisk St Peter's Square.jpg») un beige rosato più spento e più grigio dell'Esquilino      // granitoRosso (1 dicembre 2026): il granito rosato degli obelischi, tinta presa dalla fotografia dell'obelisco Esquilino su Wikimedia Commons («Obelisco Esquilino.jpg»)

/* LE PIETRE COLORATE (26 dicembre 2026; l'utente: «Il marmo, il travertino etc usato dal modello sono corretti?»). I fusti colorati erano una tinta piatta e troppo carica: la luce della scena alza di circa una volta e mezzo il
   contrasto dei colori (misurato: marmo 0,887 -> 0,392, granito 0,423 -> 0,127 in luce lineare). Qui il colore di partenza è quello che a schermo, accanto al marmo bianco, dà il rapporto delle fotografie. Il primo numero di ogni
   terna dice la luce, gli altri due sono verde/rosso e blu/rosso: servono anche allo shader (PIETRE_T) per riconoscere la pietra e disegnarle vene, macchie o grana. Disegno delle vene: schema */
var PIETRE_K={cipollino:[.559,1.052,.948,1], verdeantico:[.252,1.262,1.067,2], granito:[.432,1.016,1.02,3], granitorosa:[.559,.805,.712,4], giallo:[.771,.79,.476,5], pavonazzetto:[.771,.952,.97,6], africano:[.252,.81,.813,7], portasanta:[.584,.729,.721,8], granitovioletto:[.4,.868,.915,3.6]};
RM.PIETRE={}; Object.keys(PIETRE_K).forEach(function(k){ var q=PIETRE_K[k]; RM.PIETRE[k]=new THREE.Color(q[0],q[0]*q[1],q[0]*q[2]); });
P.granito=RM.PIETRE.granito;      // 26 dicembre 2026: un granito grigio solo (prima due tinte). Anche il tufo (P.tufo) scende da bcad93 ad a5937e: le mura serviane nelle fotografie stanno a L 46-63 e C 10-25, il nostro a L 71 sembrava calcare
/* I graniti al sole (26 dicembre 2026; i portici della piazza del Pantheon): in ombra stanno a un terzo del marmo come nelle fotografie, ma in pieno sole la curva dei toni li portava quasi al suo bianco
   (misurato: 211 contro 225). Qui la sola luce diretta sui graniti cala a sei decimi: al sole tornano a 160-170, come nelle fotografie del pronao */
var GRANITO_SOLE=RM.pietraPrima?'':String.fromCharCode(10)+'reflectedLight.directDiffuse*=psS;';
var PIETRE_T=['float psK=0.0; float psS=1.0; { vec2 sgK=vec2(vColor.g,vColor.b)/max(vColor.r,0.001);',
  Object.keys(PIETRE_K).map(function(k){ var q=PIETRE_K[k]; return 'psK+='+q[3].toFixed(1)+'*step(abs(sgK.x-'+q[1].toFixed(3)+'),0.006)*step(abs(sgK.y-'+q[2].toFixed(3)+'),0.006);'; }).join(' '),
  ' if(psK>2.5 && psK<4.5) psS=0.6; if(psK>0.5 && vFascia>0.5) diffuseColor.rgb=diffuse*mix(vec3(0.36,0.355,0.34),vColor,faQ);      if(psK>0.5 && vFascia<0.5){ vec2 qK=vec2(abs(vNor.x)>abs(vNor.z)?vLoc.z:vLoc.x,vLoc.y); if(abs(vNor.y)>0.7) qK=vLoc.xz; float fK=max(fwidth(qK.x),fwidth(qK.y)); float kV=1.0-smoothstep(0.005,0.02,fK); float kG=1.0-smoothstep(0.0012,0.0045,fK);',
  '  if(kV>0.0){ float n1=ptN(qK*vec2(17.0,5.0)+3.7); float n2=ptN(qK*vec2(43.0,15.0)+9.1); vec3 cK=diffuseColor.rgb;',
  '   if(psK<1.5){ float sK=sin(qK.x*150.0+qK.y*14.0+n1*11.0+n2*3.0); float lar=smoothstep(0.25,0.8,ptN(qK*vec2(23.0,2.2)+1.3)); cK*=1.0+kV*(0.16*sK*lar+0.22*(n2-0.5)); cK=mix(cK,cK*vec3(0.8,0.95,0.84),kV*0.7*smoothstep(0.1,0.9,-sK)*lar); }',      // cipollino: fasce verdi strette che ondeggiano lungo il fusto
  '   else if(psK<2.5){ float bK=ptN(qK*52.0+n1*2.0); cK*=1.0+kV*0.9*(bK-0.5); cK=mix(cK,vec3(0.55,0.57,0.52),kV*0.55*smoothstep(0.76,0.82,ptN(qK*71.0+5.0))); }',      // verde antico: breccia scura con qualche pezzo bianco
  '   else if(psK<4.5){ cK*=1.0+0.12*kV*(n1-0.5); if(kG>0.0){ float g1=ptN(qK*310.0); float g2=ptN(qK*190.0+17.0); cK*=1.0+kG*(0.75*(g1-0.5)-0.34*smoothstep(0.66,0.74,g2)); } }',      // graniti: la grana, coi grani scuri
  '   else if(psK<5.5){ float vK=abs(2.0*ptN(qK*vec2(21.0,13.0)+n1*1.5)-1.0); cK*=1.0+kV*0.3*(n1-0.5)+kV*0.14*(n2-0.5); cK=mix(cK,cK*vec3(0.72,0.5,0.4),kV*0.38*(1.0-smoothstep(0.0,0.055,vK))); }',      // giallo antico: nuvole e vene rossicce sottili
  '   else { float vK=abs(2.0*ptN(qK*vec2(33.0,27.0)+n2*1.7)-1.0); float bK=ptN(qK*vec2(38.0,31.0)+21.0); float ve=1.0-smoothstep(0.03,0.16,vK);',
  '    if(psK<6.5) cK=mix(cK,cK*vec3(0.62,0.47,0.58),kV*0.8*ve*smoothstep(0.35,0.6,bK));',      // pavonazzetto: fondo bianco, vene viola
  '    else if(psK<7.5) cK=mix(cK*(1.0+kV*0.5*(bK-0.5)),mix(vec3(0.42,0.22,0.19),vec3(0.36,0.37,0.31),step(0.5,n2)),kV*0.5*smoothstep(0.62,0.7,bK));',      // africano: pezzi rossi e grigio-verdi su fondo scuro
  '    else cK=mix(cK*(1.0+kV*0.28*(bK-0.5)),cK*vec3(1.2,1.25,1.25),kV*0.5*ve); }',      // portasanta: rosato a macchie, venature chiare
  '   diffuseColor.rgb=cK; } } }'].join(String.fromCharCode(10));
var STUCCO_T=RM.col(/[?&]stucco=prima/.test(location.search)?0xe3cfa8:0xe9e1d1);      // 23 dicembre 2026: lo stucco a finti blocchi delle terme era bianco (Platner e Ashby, p. 527; Blouet 1828, p. 9; Ricerca 13, scheda 2), prima beige come l'intonaco delle case; il tono esatto è una scelta nostra
function C(){ this.pos=[]; this.nor=[]; this.col=[]; this.tip=[]; this.fil=[]; this.fc=0; this.nFile=0; this.ultimaFila=0; this.lt=0; this.sf=null; this.conFascia=false; this.conScale=false; this.pila=[new THREE.Matrix4()]; }
/* Colonnati vicini e lontani (24 novembre 2026). Una fila di colonne più sottile di qualche pixel brulica quando la camera si muove: ogni fusto compare e sparisce
   fra un pixel e l'altro. Ora ogni fila di tre o più colonne ha anche una «fascia», un piano sull'asse della fila, colorato nello shader a strisce filtrate
   (la quota di colonna e di vuoto che cade in ogni pixel, calcolata con fwidth: da lontano diventa un tono medio fermo). Lo shader mostra le colonne finché il loro
   diametro sullo schermo supera RM.vistaU.uSogliaCol pixel, la fascia sotto quella soglia; la scelta si fa pixel per pixel, sulla distanza dall'occhio.
   Il segno sta nell'attributo «tipo»: tipo base (0-3) + 10 × (raggio in millesimi di unità + 1000 × larghezza della colonna in centesimi dell'interasse), +5 per la fascia;
   «fila» dà la posizione lungo la fila, in interassi (le colonne cadono sugli interi). Le geometrie senza fasce non portano «fila». */
/* tipo del materiale: 0 muratura, 1 copertura (coppi, bronzo, oro), 2 verde e altro che non si degrada, 3 prato (prende una grana d'erba). Serve al degrado.
   Il bronzo (tetti, porte) è bronzo brunito, non verde: prima le tegole dorate del tempio di Venere e Roma diventavano verdi una volta portate a San Pietro (23 novembre 2026). */
function tipoDi(c){ return c.tipo!==undefined?c.tipo:(c===P.coppi||c===P.oro||c===P.bronzo||c===P.legnoNudo)?1:c===P.prato?3:(c===P.chioma||c===P.chioma2||c===P.acqua||c===P.statua||c===P.arena||c===P.terra)?2:c===P.sabbia&&!RM.pietraPrima?.48:0; }      // 21 dicembre 2026 (giro della pietra, riserva 1582): la sabbia (arene, cortili delle palestre, viali) ha il tipo 0,48: resta muratura per patina, erba e crolli, ma non prende i conci (CONCI_T si ferma a 0,477), che la facevano sembrare un lastricato      // il tipo 2 non prende conci, crepe né crolli; P.arena (27 novembre 2026): la sabbia della pista del circo, che con i conci sembrava lastricata
var m4=new THREE.Matrix4(), a=new THREE.Vector3(), b=new THREE.Vector3(), c=new THREE.Vector3(), n=new THREE.Vector3(), ab=new THREE.Vector3(), ac=new THREE.Vector3();

/* sistema di riferimento locale: tutto ciò che fn costruisce è spostato e ruotato */
C.prototype.dentro=function(x,y,z,ry,fn){
  var m=new THREE.Matrix4().makeRotationY(ry||0); m.setPosition(x,y,z);
  this.pila.push(this.pila[this.pila.length-1].clone().multiply(m)); fn(this); this.pila.pop(); return this;
};
/* aggiunge una geometria di three, già posizionata in coordinate locali */
/* 26 dicembre 2026 (costruzione svelta): con l'indice (scatole, cilindri, torniti: quasi tutte) prima si faceva la copia senza indice (toNonIndexed) e la si trasformava vertice per vertice,
   anche quelli ripetuti; ora ogni vertice si trasforma una volta, con gli stessi conti di three (applyMatrix4, applyNormalMatrix) e lo stesso arrotondamento a 32 bit (GP, GN), e le terne
   si leggono dall'indice: stessi numeri nello stesso ordine. this.pos, nor, col, tip, fil restano liste vere, con lo stesso contenuto. */
var GP=new Float32Array(3072), GN=new Float32Array(3072), v3=new THREE.Vector3(), NM=new THREE.Matrix3();
C.prototype.geo=function(g,colore){
  var m=this.pila[this.pila.length-1], I=g.index?g.index.array:null, P, N, cc, i, j, k, nv, n;
  if(I){ var p=g.attributes.position.array, v=g.attributes.normal.array, L=g.attributes.position.count*3;
    if(GP.length<L){ GP=new Float32Array(L*2); GN=new Float32Array(L*2); }
    NM.getNormalMatrix(m);
    for(k=0;k<L;k+=3){ v3.set(p[k],p[k+1],p[k+2]).applyMatrix4(m); GP[k]=v3.x; GP[k+1]=v3.y; GP[k+2]=v3.z; v3.set(v[k],v[k+1],v[k+2]).applyNormalMatrix(NM); GN[k]=v3.x; GN[k+1]=v3.y; GN[k+2]=v3.z; }
    P=GP; N=GN; n=I.length; }
  else { g.applyMatrix4(m); P=g.attributes.position.array; N=g.attributes.normal.array; n=P.length/3; }
  cc=g.attributes.color?g.attributes.color.array:null;      // una geometria può portare i suoi colori, vertice per vertice (la patina delle statue)
  var tp=tipoDi(colore)+this.lt; if(this.finti&&tp===0&&colore===RM.P.intonaco){ tp=.015; colore=STUCCO_T; }
  var pos=this.pos, nor=this.nor, col=this.col, tip=this.tip, fil=this.fil, fc=this.fc, r=cc?0:colore.r, gr=cc?0:colore.g, bl=cc?0:colore.b;
  for(j=0;j<n;j++){ i=I?I[j]:j; k=i*3; pos.push(P[k],P[k+1],P[k+2]); nor.push(N[k],N[k+1],N[k+2]); if(cc) col.push(cc[k],cc[k+1],cc[k+2]); else col.push(r,gr,bl); tip.push(tp); fil.push(fc); }
  g.dispose(); return this;
};
/* triangolo in coordinate locali, normale dal verso dei vertici */
C.prototype.tri=function(p0,p1,p2,colore){
  var m=this.pila[this.pila.length-1];
  a.set(p0[0],p0[1],p0[2]).applyMatrix4(m); b.set(p1[0],p1[1],p1[2]).applyMatrix4(m); c.set(p2[0],p2[1],p2[2]).applyMatrix4(m);
  n.crossVectors(ab.subVectors(b,a),ac.subVectors(c,a)).normalize();
  this.pos.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
  var tp=tipoDi(colore)+this.lt, sf=this.sf; if(this.finti&&tp===0&&colore===P.intonaco){ tp=.015; colore=STUCCO_T; }
  var nx=n.x, ny=n.y, nz=n.z, r=colore.r, g=colore.g, bl=colore.b; this.nor.push(nx,ny,nz,nx,ny,nz,nx,ny,nz); this.col.push(r,g,bl,r,g,bl,r,g,bl); this.tip.push(tp,tp,tp); if(sf) this.fil.push(sf[0],sf[1],sf[2]); else this.fil.push(this.fc,this.fc,this.fc);      // tre vertici in un colpo (26 dicembre 2026)
  return this;
};
C.prototype.quad=function(p0,p1,p2,p3,colore){ return this.tri(p0,p1,p2,colore).tri(p0,p2,p3,colore); };
/* Le scale da lontano (5 dicembre 2026, parte 0 bis; l'utente, con una cattura della Magna Mater dall'iPhone: «Guarda l'effetto sulle scale», «Ondeggia questo effetto»).
   Gradini di 20 cm più piccoli di qualche pixel battevano con la griglia dei pixel (pedata chiara, alzata scura, contorni dalla profondità): una trama a rombi che scorreva
   col dondolio della camera. Ora ogni faccia di una scala porta in «fila» un segno (0,1) più quanto il suo vertice sale per finire sul piano dei cigli (dS): lo shader
   (LOD_V, più sotto) lo alza di dS per la quota k che va da 0, quando l'alzata è alta almeno sei pixel della parte disegnata, a 1 sotto tre pixel (le pedate salgono 2 cm di più e coprono
   il ciglio dopo). Da lontano la scala diventa un piano inclinato liscio sopra i cigli (niente righe, niente contorni; alzate e pedate con la stessa luce, quella della pedata
   un po' scurita: SCALA_N); da vicino i gradini veri; nel mezzo l'alzata si accorcia a poco a poco.
   L'ombra resta quella dei gradini veri (la mappa delle ombre non è toccata; il piano sta sopra i gradini, quindi al sole). 0,05 < fila < 0,45: i rocchi e le fasce non la usano così. */
C.prototype.quadS=function(p0,p1,p2,p3,colore,d0,d1,d2,d3,ped){ var ok=Math.max(d0,d1,d2,d3)<.14, f=function(d){ return !ok||d<=0?.1:(ped?.3:.1)+d; }; this.conScale=true;      // ped: una pedata, il cui bordo alzato sale 2 cm più del ciglio dopo (si veda LOD_V); un'alzata sale esatta e si chiude
  this.sf=[f(d0),f(d1),f(d2)]; this.tri(p0,p1,p2,colore); this.sf=[f(d0),f(d2),f(d3)]; this.tri(p0,p2,p3,colore); this.sf=null; return this; };
C.prototype.triS=function(p0,p1,p2,colore,d0,d1,d2){ var ok=Math.max(d0,d1,d2)<.14; this.conScale=true; this.sf=[.1+(ok?d0:0),.1+(ok?d1:0),.1+(ok?d2:0)]; this.tri(p0,p1,p2,colore); this.sf=null; return this; };
/* Le scale (5 dicembre 2026, giro A; l'utente: «Ci sono delle scale dove non ci si arriva, altre che sono immerse nel terreno»). Chi disegna una scala la registra qui, senza
   cambiare la geometria: punti in coordinate locali (quelle della pila di dentro), dal basso verso l'alto: il primo è il piede (il piano da cui sale il primo gradino), poi il
   piano di ogni gradino, l'ultimo è il capo (il piano dove la scala arriva). larga: la mezza larghezza. js/monumenti.js porta i punti nel mondo (RM.scale) dopo aver posato
   il monumento; il collaudo (src/collaudo/collaudo.js, classe scale) li confronta col suolo disegnato, con le vie e con i piani dei monumenti. Nessun effetto sul disegno. */
C.prototype.scala=function(punti,larga){ var m=this.pila[this.pila.length-1], v=new THREE.Vector3(); (this.scale||(this.scale=[])).push({p:punti.map(function(q){ v.set(q[0],q[1],q[2]).applyMatrix4(m); return [v.x,v.y,v.z]; }),larga:larga||.2}); return this; };
C.prototype.scalaDritta=function(x0,y0,z0,x1,y1,z1,n,larga){ var p=[], i; for(i=0;i<=n;i++) p.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,z0+(z1-z0)*i/n]); return this.scala(p,larga); };      // piede in (x0,y0,z0), capo in (x1,y1,z1), n alzate uguali
/* Giro A (5 dicembre 2026): una gradinata verso +z, larga 2*xs, dal suolo (y 0, in zF) al piano hp (in zB), con gradini di circa 20 cm: alzata e pedata di ogni gradino, un
   triangolo per fianco sotto il ciglio; nessuna alzata in zB (lì c'è la fronte del podio). Prima i templi avevano tre gradoni alti un quarto del podio (alzate fino a 1,4 m). */
C.prototype.gradinata=function(xs,hp,zB,zF,colore,capo,y0,nGf){ y0=Math.max(0,Math.min(y0||0,hp-.06)); var nG=nGf||Math.max(3,Math.round((hp-y0)/.02)), tG=(zF-zB)/nG, sp=[[0,y0,zF+.02]], g;      // capo: dove la scala arriva, oltre zB (di norma 5 cm dentro il podio); y0: dove sta il suolo davanti alla scala, sopra la base (il primo gradino parte da lì; sotto c'è lo zoccolo)
  var rS=(hp-y0)/nG;      // parte 0 bis: quanto sale un vertice per finire sul piano dei cigli (B.quadS, più sopra)
  for(g=0;g<nG;g++){ var yA=g?y0+(hp-y0)*g/nG:0, yB=y0+(hp-y0)*(g+1)/nG, za=zF-g*tG, zb=zF-(g+1)*tG, dA=g?rS:0, dB=g<nG-1?rS:0;
    this.quadS([-xs,yA,za],[xs,yA,za],[xs,yB,za],[-xs,yB,za],colore,dA,dA,0,0).quadS([-xs,yB,za],[xs,yB,za],[xs,yB,zb],[-xs,yB,zb],colore,0,0,dB,dB,true); sp.push([0,yB,(za+zb)/2]); }
  if(y0>0) this.quad([xs,0,zF],[xs,0,zB],[xs,y0,zB],[xs,y0,zF],colore).quad([-xs,0,zB],[-xs,0,zF],[-xs,y0,zF],[-xs,y0,zB],colore);      // i fianchi dello zoccolo
  this.triS([xs,y0,zF],[xs,y0,zB],[xs,hp,zB],colore,rS,0,0).triS([-xs,y0,zB],[-xs,y0,zF],[-xs,hp,zB],colore,0,rS,0);
  sp.push([0,hp,zB-(capo==null?.05:capo)]); return this.scala(sp,xs); };      // la scala per il collaudo

C.prototype.scatola=function(w,h,d,x,y,z,colore,ry){
  var g=new THREE.BoxGeometry(w,h,d); if(ry) g.rotateY(ry); g.translate(x||0,(y||0)+h/2,z||0); return this.geo(g,colore||P.travertino);
};
/* IL GRADO REMOTO (27 dicembre 2026, velocità): oltre circa 600 m (RM.GRADO_REMOTO, js/monumenti.js) una colonna di un metro e mezzo è larga meno di tre punti, e i suoi 36-300 triangoli costavano più di tutto il resto:
   lì si disegna un prisma a cinque lati, largo in media quanto il fusto vero, con lo stesso colore e lo stesso numero di fila (nelle rovine mancano le stesse colonne). Più vicino non cambia nulla. Solo nei monumenti
   (B.gradiLontani, acceso in js/monumenti.js), dove RM.dettagliVicini sceglie il grado; mai dentro un altro grado (inGrado) */
C.prototype.haRemoti=function(){ return !!(this.gradiLontani && !this.inGrado && RM.vertici && !RM.telDef && !RM.piccolo); };
C.prototype.segnaRemoto=function(a,fn){ var b=this.tip.length; if(b<=a) return this; (this.vicini||(this.vicini=[])).push(a,b); this.inGrado=(this.inGrado||0)+1; fn(this); this.inGrado--; if(this.tip.length>b) (this.remoti||(this.remoti=[])).push(b,this.tip.length); return this; };
C.prototype.cilindro=function(r,h,x,y,z,colore,r2,lati,aperto){      // aperto (21 dicembre 2026): senza i due tappi, per un pezzo chiuso sopra e sotto da altri (il capitello delle colonne grandi)
  var g=new THREE.CylinderGeometry(r2==null?r:r2,r,h,lati||28,1,!!aperto); g.translate(x||0,(y||0)+h/2,z||0);
  if((lati||28)<8 || Math.max(r,r2||0)>.08 || !this.haRemoti()) return this.geo(g,colore||P.travertino);
  var a=this.tip.length; this.geo(g,colore||P.travertino); return this.segnaRemoto(a,function(B){ B.geo(new THREE.CylinderGeometry((r2==null?r:r2)*1.05,r*1.05,h,5,1,!!aperto).translate(x||0,(y||0)+h/2,z||0),colore||P.travertino); });
};
C.prototype.cupola=function(r,x,y,z,colore,schiaccia,oculo){
  var t0=oculo?oculo:0, g=new THREE.SphereGeometry(r,28,10,0,Math.PI*2,t0,Math.PI/2-t0); g.scale(1,schiaccia||.7,1); g.translate(x||0,y||0,z||0); return this.geo(g,colore||P.travertino);
};
C.prototype.cono=function(r,h,x,y,z,colore,lati){
  var g=new THREE.ConeGeometry(r,h,lati||4); if((lati||4)===4) g.rotateY(Math.PI/4); g.translate(x||0,(y||0)+h/2,z||0); return this.geo(g,colore||P.coppi);
};
/* tetto a due falde, colmo lungo x (ry lo ruota), con i due timpani */
/* sporto (22 dicembre 2026, rassegna dei voti): di quanto il tetto sporge oltre il muro. I timpani stanno sul filo del muro e non sull'orlo del tetto: prima, caduto il tetto, restavano sospesi in aria
   un metro fuori dalla trabeazione. Sul PC il frontone ha la cornice orizzontale e le due oblique (forma di ogni frontone; misure schema). */
C.prototype.falde=function(w,h,d,x,y,z,colore,ry,timpano,sporto,col2){      // col2 (22 dicembre 2026, Ricerca 10): il colore della seconda falda, se diverso (il tetto di Giove dopo il 455)
  var col=colore||P.coppi, t=timpano||P.travertino, W=w/2, D=d/2;
  if(sporto) return this.dentro(x||0,y||0,z||0,ry||0,function(B){
    B.quad([-W,0,D],[W,0,D],[W,h,0],[-W,h,0],col).quad([W,0,-D],[-W,0,-D],[-W,h,0],[W,h,0],col2||col);
    var S=sporto, X=W-S-.012, Z=D-S, yb=h*S/D, e=.004, tel=RM.telDef||RM.piccolo, q, l, cs=Math.min(.05,h*.2), o=.035;
    function F(a,b,c,d2,n){ var ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2], vx=c[0]-a[0], vy=c[1]-a[1], vz=c[2]-a[2]; if((uy*vz-uz*vy)*n[0]+(uz*vx-ux*vz)*n[1]+(ux*vy-uy*vx)*n[2]<0) B.quad(a,d2,c,b,t); else B.quad(a,b,c,d2,t); }
    for(q=-1;q<2;q+=2){ var x0=q*X, n=[q,0,0];
      F([x0,0,-Z],[x0,0,Z],[x0,yb-e,Z],[x0,yb-e,-Z],n);
      if(q>0) B.tri([x0,yb-e,Z],[x0,yb-e,-Z],[x0,h-e,0],t); else B.tri([x0,yb-e,-Z],[x0,yb-e,Z],[x0,h-e,0],t);
      if(tel) continue; var nfT=B.tip.length;
      B.scatola(.05,.03,2*Z+.05,q*(X+.012),.002,0,t);
      for(l=-1;l<2;l+=2){ var x1=q*(X+o), a0=[l*(Z+.02),yb-e-.02*h/D], a1=[0,h-e]; F([x1,a0[1]-cs,a0[0]],[x1,a0[1],a0[0]],[x1,a1[1],0],[x1,a1[1]-cs,0],n);
        var tb=Math.max(0,Math.min(.9,(.036-a0[1]+cs)/(a1[1]-a0[1]))), zb=a0[0]*(1-tb), yc=a0[1]+(a1[1]-a0[1])*tb-cs; F([x1,yc,zb],[x0,yc,zb],[x0,a1[1]-cs,0],[x1,a1[1]-cs,0],[0,-1,0]); F([x1,a0[1],a0[0]],[x0,a0[1],a0[0]],[x0,a1[1],0],[x1,a1[1],0],[0,1,0]); F([x1,a0[1]-cs,a0[0]],[x1,a0[1],a0[0]],[x0,a0[1],a0[0]],[x0,a0[1]-cs,a0[0]],[0,0,l]); } B.segnaFini(nfT); }
  });
  return this.dentro(x||0,y||0,z||0,ry||0,function(B){
    B.quad([-W,0,D],[W,0,D],[W,h,0],[-W,h,0],col).quad([W,0,-D],[-W,0,-D],[-W,h,0],[W,h,0],col);
    B.tri([W,0,D],[W,0,-D],[W,h,0],t).tri([-W,0,-D],[-W,0,D],[-W,h,0],t);
  });
};
/* volta a botte, asse lungo x */
C.prototype.volta=function(lunga,r,x,y,z,colore,ry){
  var g=new THREE.CylinderGeometry(r,r,lunga,14,1,false,0,Math.PI); g.rotateZ(Math.PI/2); if(ry) g.rotateY(ry); g.translate(x||0,y||0,z||0); return this.geo(g,colore||P.travertino);
};
/* Fusto di una colonna coclide (Traiana, di Marco Aurelio): il fregio sale a spirale. La superficie è tagliata lungo l'elica: per ogni giro una fascia chiara (il fregio,
   con un tono diverso da un riquadro all'altro, a suggerire le figure) e un listello in ombra che la separa dal giro di sopra. r0 al piede, r1 in cima. */
C.prototype.coclide=function(r0,r1,h,x,y,z,giri,colore){
  var col=colore||P.marmo, lati=20, passo=h/giri, k, i, t, s=this, sc=col.clone().multiplyScalar(.4), toni=[col.clone().multiplyScalar(.84),col,col.clone().multiplyScalar(.93)];
  function pt(a,q){ q=Math.max(0,Math.min(h,q)); var r=r0+(r1-r0)*q/h; return [x+r*Math.cos(a),y+q,z+r*Math.sin(a)]; }
  for(k=-1;k<giri;k++) for(i=0;i<lati;i++){
    var a0=-2*Math.PI*i/lati, a1=-2*Math.PI*(i+1)/lati, q0=(k+i/lati)*passo, q1=(k+(i+1)/lati)*passo;
    if(q1+passo<=0) continue;
    t=toni[Math.abs(i*7+k*3+((i*k)%2))%3];
    s.quad(pt(a1,q1),pt(a1,q1+passo*.2),pt(a0,q0+passo*.2),pt(a0,q0),sc);      // 22 dicembre 2026: la spirale sale da sinistra a destra di chi guarda, come si legge il fregio (prima saliva al contrario)
    s.quad(pt(a1,q1+passo*.2),pt(a1,q1+passo),pt(a0,q0+passo),pt(a0,q0+passo*.2),t);
  }
  return this;
};
/* CAPITELLO CORINZIO DELLE COLONNE GRANDI (22 dicembre 2026, giorno dei monumenti da vicino; fascicolo monumenti-vicino.md §7). Vitruvio IV 1 (letto): il capitello corinzio è alto quanto il diametro del fusto; en.wikipedia
   «Corinthian order»: capitelli romani di solito con due file di foglie d'acanto, abaco con i lati concavi. Qui: la campana, due file di otto foglie (la seconda sfalsata e più alta), quattro volute d'angolo a blocchi,
   l'abaco a lati concavi; circa 150 triangoli (prima circa 35). Solo sul PC (non telefoni): ?capitelli=prima torna al capitello di prima. Forma delle foglie e delle volute: SCHEMA. */
RM.capitelliPrima=/[?&]capitelli=prima/.test(location.search);      // ?capitelli=prima: il capitello di prima, per i confronti
RM.capitelloCorinzio=function(B,x,z,r,yb,ha,ang,c){ return capitelloCorinzio(B,x,z,r,yb,ha,ang,c); };      // 23 dicembre 2026: per gli archi, dove le colonne sono piccole e la B.colonne non mette il capitello
/* 24 dicembre 2026: IL CAPITELLO CORINZIO DA VICINO. Prima, a dieci metri, si vedevano blocchi: foglie di tre facce e volute a dado. Sopra quelle, che restano per la vista da lontano, si aggiungono (solo sul PC e solo da
   vicino, B.fine) due file di foglie incurvate, con la nervatura, i lobi e la punta che si arriccia in fuori, quattro volute a spirale sotto gli spigoli dell'abaco e un fiore al centro di ogni lato. Regole generali da Vitruvio IV 1
   (due file di otto foglie, volute agli angoli, fiore sull'abaco); disegno delle foglie: SCHEMA, uguale per tutti i templi, mentre quelli veri erano diversi uno dall'altro. ?capitelli=ieri lo spegne. */
var CAP_FINI=!RM.telDef&&!RM.piccolo&&!RM.capitelliPrima&&!/[?&]capitelli=ieri/.test(location.search);
function capitelloScolpito(B,x,z,r,yb,hb,ang,c){ RM.contaScolpiti=(RM.contaScolpiti||0)+1;
  var pos=[], col=[], idx=[], N=8, col5=r>=.085, S=col5?[-1,-.55,0,.55,1]:[-1,0,1], j, k, q, row;
  function v(ro,an,y,m){ pos.push(x+ro*Math.cos(an),y,z+ro*Math.sin(an)); col.push(c.r*m,c.g*m,c.b*m); return pos.length/3-1; }
  for(row=0;row<2;row++){ var y0=yb+(row?.26:0)*hb, H=(row?.64:.55)*hb, b0=r*(row?1.0:.9), tp=r*(row?1.42:1.27), half=Math.PI/N*(row?.98:.96);
    var AN=[[b0,0,.7,.62],[b0+.07*r,.42,1,.8],[b0+.17*r,.76,.9,.93],[tp-.06*r,.985,.66,1.04],[tp,.9,.34,.96]];      // raggio, altezza, larghezza, tono: la foglia sale, si apre, esce e ricade con la punta
    for(k=0;k<N;k++){ var a=ang+(row?Math.PI/N:0)+2*Math.PI*k/N, g=[];
      AN.forEach(function(A,i){ g.push(S.map(function(s){ var rib=s===0?.055:Math.abs(s)<.8?-.03:.0, lob=Math.abs(s)>.8?(i%2?.0:-.05):0;
        return v(A[0]+(rib+lob)*r*(i<4?1:.5), a+half*A[2]*s, y0+A[1]*H-(Math.abs(s)>.8?(i>1?.07:.03)*H:0), A[3]*(s===0?1.06:Math.abs(s)<.8?.84:.94)); })); });
      for(j=0;j<4;j++) for(q=0;q<S.length-1;q++){ var A0=g[j][q],A1=g[j][q+1],B0=g[j+1][q],B1=g[j+1][q+1]; idx.push(A0,B0,B1,A0,B1,A1); }
      var n=[]; for(j=2;j<5;j++) n.push(g[j].map(function(i){ pos.push(pos[i*3],pos[i*3+1]+.0006,pos[i*3+2]); col.push(col[i*3]*.97,col[i*3+1]*.97,col[i*3+2]*.97); return pos.length/3-1; }));      // il rovescio della punta, che si vede da fuori e dall'alto
      for(j=0;j<2;j++) for(q=0;q<S.length-1;q++){ var a0=n[j][q],a1=n[j][q+1],b0_=n[j+1][q],b1=n[j+1][q+1]; idx.push(a0,b1,b0_,a0,a1,b1); } } }
  for(k=0;k<4;k++){ var d=ang+Math.PI/4+k*Math.PI/2, cx=1.5*r, cy=yb+.79*hb, R0=.2*hb, M=10, w=.15*r, path=[[1.04*r,yb+.55*hb],[1.13*r,yb+.8*hb],[1.3*r,yb+.965*hb]], tx=-Math.sin(d), tz=Math.cos(d), L=[], D=[];
    for(j=0;j<=M;j++){ var t=Math.PI/2-j/M*2*Math.PI*1.18, R=R0*(1-.72*j/M); path.push([cx+R*Math.cos(t),cy+R*Math.sin(t)]); }
    path.forEach(function(P,i){ var m=.82+.2*(i/path.length); [-1,1].forEach(function(s){ var ww=w*(i<3?.75:1)*s; pos.push(x+P[0]*Math.cos(d)+tx*ww,P[1],z+P[0]*Math.sin(d)+tz*ww); col.push(c.r*m,c.g*m,c.b*m); (s<0?L:D).push(pos.length/3-1); }); });
    for(j=0;j<path.length-1;j++) idx.push(L[j],D[j],D[j+1],L[j],D[j+1],L[j+1]);
    [-1,1].forEach(function(s){ pos.push(x+cx*Math.cos(d)+tx*w*1.35*s,cy,z+cx*Math.sin(d)+tz*w*1.35*s); col.push(c.r,c.g,c.b); var ce=pos.length/3-1, rim=[]; for(j=3;j<path.length;j++){ var i=(s<0?L:D)[j]; pos.push(pos[i*3],pos[i*3+1],pos[i*3+2]); col.push(c.r*.78,c.g*.78,c.b*.78); rim.push(pos.length/3-1); }      // i fianchi della voluta, con l'occhio che sporge
      for(j=0;j<rim.length-1;j++) if(s<0) idx.push(ce,rim[j],rim[j+1]); else idx.push(ce,rim[j+1],rim[j]); }); }
  for(k=0;k<4;k++){ var e=ang+k*Math.PI/2, fr=r*.17, yf=yb+hb*1.06, ro=r*1.17, ex=-Math.sin(e), ez=Math.cos(e), cc; pos.push(x+(ro+.13*r)*Math.cos(e),yf,z+(ro+.13*r)*Math.sin(e)); col.push(c.r,c.g,c.b); cc=pos.length/3-1; var ring=[];
    for(j=0;j<7;j++){ var f=j/7*2*Math.PI; pos.push(x+ro*Math.cos(e)+ex*Math.cos(f)*fr,yf+Math.sin(f)*fr*.8,z+ro*Math.sin(e)+ez*Math.cos(f)*fr); col.push(c.r*.8,c.g*.8,c.b*.8); ring.push(pos.length/3-1); } for(j=0;j<7;j++) idx.push(cc,ring[(j+1)%7],ring[j]); }
  var G=new THREE.BufferGeometry(); G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); G.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); G.setIndex(idx); G.computeVertexNormals(); B.geo(G,c); return B; }
function capitelloCorinzio(B,x,z,r,yb,ha,ang,c){
  var abC=Math.max(ha*.14,.0033), hb=ha-abC, N=r<.1?6:8, row, k, P=function(rr,aa,yy){ return [x+rr*Math.cos(aa),yy,z+rr*Math.sin(aa)]; };
  B.cilindro(r*.86,hb,x,yb,z,c,r*1.1,r<.1?8:12,true);
  for(row=0;row<2;row++){ var off=row?Math.PI/N:0, y0=yb+(row?.34:.02)*hb, y1=yb+(row?.86:.55)*hb, ym=y0*.4+y1*.6, r0=r*(row?.98:.88), r1=r*(CAP_FINI?(row?1.08:.97):(row?1.2:1.08)), half=Math.PI/N*.86;
    for(k=0;k<N;k++){ var a=ang+off+2*Math.PI*k/N, L0=P(r0,a-half*.6,y0), R0=P(r0,a+half*.6,y0), L1=P(r1,a-half,ym), R1=P(r1,a+half,ym), T=P(r1*1.06,a,y1);
      B.quad(L0,L1,R1,R0,c); B.tri(R1,L1,T,c); } }
  for(k=0;k<4;k++){ var av=ang+Math.PI/4+k*Math.PI/2, rv=r*1.3; B.scatola(r*(CAP_FINI?.28:.4),hb*.3,r*(CAP_FINI?.28:.4),x+rv*Math.cos(av),yb+hb*.72,z+rv*Math.sin(av),c,-av); }
  var A=r*1.375, inn=A*.16, sh=new THREE.Shape(); sh.moveTo(A,A); sh.lineTo(0,A-inn); sh.lineTo(-A,A); sh.lineTo(-A+inn,0); sh.lineTo(-A,-A); sh.lineTo(0,-A+inn); sh.lineTo(A,-A); sh.lineTo(A-inn,0);
  var g=new THREE.ExtrudeGeometry(sh,{depth:abC+.0036,bevelEnabled:false}); g.rotateX(-Math.PI/2); if(ang) g.rotateY(ang); g.translate(x,yb+hb,z);      // l'abaco entra 3,6 cm nella trave: alla stessa quota la cima sfarfallava dove il tetto è caduto
  B.geo(g,c); if(CAP_FINI&&r>=.034&&RM.capQui!==false) B.medioFine(function(B){ capitelloScolpito(B,x,z,r,yb,hb,ang,c); });
  return B; }
/* il capitello ionico (22 dicembre 2026), per i templi che la fonte dice ionici (B.ordine='ionico'): l'echino, i due cuscini con le volute sulla fronte e un abaco sottile. Proporzioni: schema. */
function capitelloIonico(B,x,z,r,yb,ha,ang,c){
  var ca=Math.cos(ang), sa=Math.sin(ang), rv=ha*.36, k; B.cilindro(r*.86,ha*.42,x,yb,z,c,r*1.12,10,true);
  for(k=-1;k<=1;k+=2){ var X=x+k*r*1.08*ca, Z=z-k*r*1.08*sa, g=new THREE.CylinderGeometry(rv,rv,r*2.15,10,1); g.rotateX(Math.PI/2); g.rotateY(ang); g.translate(X,yb+ha*.46,Z); B.geo(g,c);
    var o=new THREE.CylinderGeometry(rv*.34,rv*.34,r*2.27,6,1); o.rotateX(Math.PI/2); o.rotateY(ang); o.translate(X,yb+ha*.46,Z); B.geo(o,c); }
  return B.scatola(r*2.16,ha*.3,r*2.02,x,yb+ha*.5,z,c,ang).scatola(r*2.5,ha*.2+.0036,r*2.3,x,yb+ha*.8,z,c,ang); }
/* fila di colonne fra due punti. B.fusto (26 dicembre 2026, verifica delle pietre): la pietra dei soli fusti, un colore o una funzione del posto nella fila; base e capitello restano di «colore» */
C.prototype.colonne=function(x0,z0,x1,z1,quante,h,r,y,colore,leggere){      // leggere (13 dicembre 2026, Hecatostylum): le colonne del telefono anche sul PC (cinque lati, niente base, niente rocchi a terra); senza, tutto come prima
  var c=colore||P.marmo, fuC=this.fusto, fuF=typeof fuC==='function'?fuC:null, cf=fuF?fuF(0):fuC||c, ang=Math.atan2(-(z1-z0),x1-x0), yy=y||0, L=Math.hypot(x1-x0,z1-z0), ia=quante>1?L/(quante-1):0, fascia=quante>=3&&ia>2.2*r, prima=this.lt, k=0, wf=0, i, pic=RM.piccolo||!!leggere;
  var capCor=!RM.telDef&&!RM.piccolo&&!RM.capitelliPrima&&r>=.1&&!pic, ha=Math.min(.09,r*.7), hb=r>=.1?Math.min(.07,r*.5):0, piena=r>=.1&&!pic, prof=null, media=!pic&&!RM.telDef&&(r>=.065||r>=.055&&quante<12)&&quante<24, lati=pic?5:media?10:6, capMed=media&&r>=.055&&quante<12&&!RM.piccolo&&!RM.capitelliPrima, ION=this.ordine==='ionico';      // 22 dicembre 2026, notte: base e capitello a sagoma, a dieci lati, solo per le file corte di colonne da 1,3 m di diametro in su (pronai): su tutte le file della città erano 300.000 triangoli in più e oltre 2 ms

  RM.contaColonne=(RM.contaColonne||0)+quante;
  if(fascia){ k=Math.max(1,Math.min(999,Math.round(r*1000))); wf=Math.max(1,Math.min(99,Math.round(200*r/ia))); this.lt=10*(k+1000*wf); }
  /* Rovina (24 novembre 2026): ogni colonna di una fila ha un numero suo («fila» = numero della fila × 1000 + posto + 1), e lo shader del degrado ne toglie una parte
     sempre più grande col crescere del degrado, scelta per posizione (una colonna che manca nel 600 manca anche nell'852). Ogni due colonne c'è un rocchio a terra,
     segnato col numero negativo: si vede solo quando la sua colonna manca. Chi disegna sopra le colonne (architravi, tetti) può dare a un pezzo il numero di una
     colonna (B.fc), e il pezzo cade con lei: B.ultimaFila dice il numero della fila appena fatta (0 se la fila è troppo corta e non ha numeri). */
  if(capCor){ ha=ION?r*.95:Math.min(1.5*r,.12*h); RM.contaCapitelli=(RM.contaCapitelli||0)+quante; }
  var id0=0; if(fascia){ this.nFile++; id0=this.nFile*1000; } this.ultimaFila=id0;
  var uxR=L?(x1-x0)/L:1, uzR=L?(z1-z0)/L:0, fcPrima=this.fc;
  /* Le colonne piccole (portici, pronai minori) prima erano un fusto a sette lati con un dado in cima, senza base: da media distanza sembravano stecchi (24 novembre 2026).
     Ora sono un profilo girato a sei lati, di tre tratti: la base che si stringe sul plinto, il fusto rastremato, il capitello che si allarga fino all'abaco (36 triangoli). Proporzioni di Vitruvio: base alta mezzo diametro (III 5, 1),
     capitello corinzio alto un diametro (IV 1, 11); sui telefoni cinque lati e niente base. Plinto e abaco tondi invece che quadrati: a questa scala non si distingue. */
  if(!piena){ ha=capMed&&ION?r*.95:Math.min(h*.2,2*r); if(capMed) RM.contaCapitelli=(RM.contaCapitelli||0)+quante; hb=Math.min(h*.08,r);
    prof=(pic?[[r,0],[r*.88,h-ha],[r*1.32,h]]:RM.telDef?[[r*1.3,0],[r,hb],[r*.88,h-ha],[r*1.32,h]]:capMed&&r<.065?[[r*1.3,0],[r,hb],[r*.87,h-ha]]:media?[[r*1.38,0],[r*1.38,hb*.34],[r*1.17,hb*.5],[r*1.24,hb*.8],[r*1.02,hb],[r*.87,h-ha],[r*1.02,h-ha*.45],[r*1.38,h-ha*.1]].slice(0,capMed?6:8):[[r*1.3,0],[r,hb],[r*.88,h-ha],[r*1.32,h]]).map(function(q){ return new THREE.Vector2(q[0],q[1]); }); }
  for(i=0;i<quante;i++){
    if(fuF) cf=fuF(i); if(this.senzaCapi && quante>2 && (i===0||i===quante-1)) continue;      // B.senzaCapi (21 dicembre 2026): la prima e l'ultima colonna le ha già un'altra fila (i fianchi dei templi in B.tempio)
    var t=quante>1?i/(quante-1):.5, x=x0+(x1-x0)*t, z=z0+(z1-z0)*t;
    var remo=this.haRemoti(), aV=this.tip.length; if(remo) this.inGrado=(this.inGrado||0)+1;
    if(piena){      /* le colonne grandi (templi, pronai) hanno una base a due tori sul plinto e un capitello che si allarga sotto l'abaco: prima erano un fusto fra due dadi (23 novembre 2026) */
      if(id0) this.fc=id0+i+1;
      if(RM.telDef || r<.055) this.cilindro(r,h-ha-hb,x,yy+hb,z,cf,r*.86,12); else { var hf=h-ha-hb; this.geo(new THREE.LatheGeometry([[r,0],[r*.965,hf*.5],[r*.86,hf]].map(function(q){ return new THREE.Vector2(q[0],q[1]); }),12).translate(x,yy+hb,z),cf); }      // 22 dicembre 2026, notte: il fusto appena gonfio (entasi, misura di schema); solo le colonne da 1,1 m di diametro in su, dove si vede: su tutte costava 300.000 triangoli e più di un millisecondo
      var abC=Math.max(ha*.38,.0033), gAb=new THREE.BoxGeometry(r*2.75,abC,r*2.75), iAb=Array.prototype.slice.call(gAb.index.array);      // l'abaco alto almeno 3,3 cm e senza la faccia di sotto (21 dicembre 2026)
      gAb.setIndex(iAb.slice(0,18).concat(iAb.slice(24))); gAb.clearGroups(); if(ang) gAb.rotateY(ang); gAb.translate(x,yy+h-abC/2,z);
      if(capCor) (ION?capitelloIonico:capitelloCorinzio)(this,x,z,r,yy+h-ha,ha,ang,c); else this.cilindro(r*.86,ha-abC,x,yy+h-ha,z,c,r*1.3,12,true).geo(gAb,c);      // il capitello senza tappi e l'abaco senza fondo (21 dicembre 2026): le facce coperte stavano a 2,8-3,4 cm da quelle in vista, e il collaudo (facce.monumenti) le contava sotto le travi dei templi; il capitello al piede è largo quanto la cima del fusto (era r*.9), così da sotto non resta un anello aperto
      this.scatola(r*2.7,hb*.4,r*2.7,x,yy,z,c,ang).cilindro(r*1.3,hb*.35,x,yy+hb*.4,z,c,r*1.22,12).cilindro(r*1.15,hb*.25,x,yy+hb*.75,z,c,r*1.05,12);
    } else { if(id0) this.fc=id0+i+1; var np0=this.pos.length/3, m13=this.pila[this.pila.length-1].elements; this.geo(new THREE.LatheGeometry(prof,lati).translate(x,yy,z),cf);
      if(cf!==c && r>=.03 && !pic) for(var ib=np0;ib<this.pos.length/3;ib+=3){ var ym=((this.pos[ib*3+1]+this.pos[ib*3+4]+this.pos[ib*3+7])/3-m13[13])/m13[5]-yy; if(ym<hb||ym>h-ha) for(var iv=ib;iv<ib+3;iv++){ this.col[iv*3]=c.r; this.col[iv*3+1]=c.g; this.col[iv*3+2]=c.b; } }      // 26 dicembre 2026: base e capitello restano della loro pietra (marmo bianco) quando il fusto è colorato
      if(capMed) (ION?capitelloIonico:capitelloCorinzio)(this,x,z,r,yy+h-ha,ha,ang,c); }
    if(remo){ this.inGrado--; this.segnaRemoto(aV,function(B){ var ks=lati===6&&!piena?1.02:1.055, hs=cf===c?h:h-ha; B.geo(new THREE.CylinderGeometry(r*.88*ks,r*ks,hs,5,1,true).rotateY(ang).translate(x,yy+hs/2,z),cf); if(cf!==c) B.geo(new THREE.CylinderGeometry(r*1.3,r*.9,ha,5,1,true).rotateY(ang).translate(x,yy+h-ha/2,z),c); }); }
    if(id0 && i%2===0 && !pic){ this.fc=-(id0+i+1);      // il rocchio caduto: un pezzo di fusto lungo poco più di un quinto della colonna, steso accanto al suo posto
      this.geo(new THREE.CylinderGeometry(r*.92,r*.92,h*.22,5,1,true).rotateZ(Math.PI/2).rotateY(ang).translate(x+uxR*ia*.42-uzR*r*1.6,yy+r*.92,z+uzR*ia*.42+uxR*r*1.6),cf); }
    this.fc=fcPrima;
  }
  if(fascia){      // la fascia: dal filo esterno della prima colonna a quello dell'ultima, alta quanto le colonne
    var ux=(x1-x0)/L, uz=(z1-z0)/L, e=r/ia, s1=quante-1+e, p0=[x0-ux*r,yy,z0-uz*r], p1=[x1+ux*r,yy,z1+uz*r], p2=[x1+ux*r,yy+h,z1+uz*r], p3=[x0-ux*r,yy+h,z0-uz*r];
    this.lt=10*(k+1000*wf)+5; this.conFascia=true;
    this.sf=[-e,s1,s1]; this.tri(p0,p1,p2,cf); this.sf=[-e,s1,-e]; this.tri(p0,p2,p3,cf); this.sf=null;
  }
  this.lt=prima; return this;
};
/* un occhio tondo nel muro, chiuso come una finestra (23 dicembre 2026, Santo Stefano Rotondo): centro (cx,cy,cz), raggio r; (ux,uz) come nel vano */
C.prototype.occhio=function(cx,cy,cz,ux,uz,r){
  var N=(RM.piccolo||RM.telDef)?8:14, k, a0, a1, col=this.col, n0=col.length, S=[], p=function(s,q){ return [cx+ux*s,cy+q,cz+uz*s]; };
  for(k=0;k<N;k++){ a0=2*Math.PI*k/N; a1=2*Math.PI*(k+1)/N; this.tri(p(0,0),p(r*Math.cos(a0),r*Math.sin(a0)),p(r*Math.cos(a1),r*Math.sin(a1)),P.ombra); S.push([0,0],[r*Math.cos(a0),r*Math.sin(a0)],[r*Math.cos(a1),r*Math.sin(a1)]); }
  for(k=0;k<S.length;k++){ var j=n0+3*k; col[j]=P.ombra.r+VANO_DR*(S[k][0]+r)/(2*r); col[j+1]=P.ombra.g-VANO_G; col[j+2]=P.ombra.b+VANO_B0+VANO_DB*(S[k][1]+r)/(2*r); }
  if(this.mostra&&!RM.telDef&&!RM.piccolo){ var nf=this.tip.length, b=r+this.mostra.s, c=this.mostra.c||P.mattone, nx=-uz*.004, nz=ux*.004, D=function(s,q){ return [cx+ux*s+nx,cy+q,cz+uz*s+nz]; };
    for(k=0;k<N;k++){ a0=2*Math.PI*k/N; a1=2*Math.PI*(k+1)/N; this.quad(D(r*Math.cos(a0),r*Math.sin(a0)),D(b*Math.cos(a0),b*Math.sin(a0)),D(b*Math.cos(a1),b*Math.sin(a1)),D(r*Math.cos(a1),r*Math.sin(a1)),c); } this.segnaFini(nf); }
  return this;
};
/* file di aperture scure su una parete dritta: leggono come arcate o finestre */
C.prototype.aperture=function(x0,z0,x1,z1,quante,y,h,larga,quadra){
  var dx=x1-x0, dz=z1-z0, L=Math.hypot(dx,dz), w=larga||L/quante*.55, nx=-dz/L, nz=dx/L, sv=this.sv||.075;      // B.sv (22 dicembre 2026): di quanto il vano sta davanti alla linea data; .075 è mezzo muro di portico, dove la linea è la faccia del muro basta .025 (prima le finestre delle basiliche stavano 75 cm fuori dal muro)
  this.inFila=true; for(var i=0;i<quante;i++){ var t=(i+.5)/quante; this.vano(x0+dx*t+nx*sv,y,z0+dz*t+nz*sv,dx/L,dz/L,w,h,quadra); } this.inFila=false;
  return this;
};
/* un vano scuro sulla parete: rettangolo con l'arco a tutto sesto in cima (se è abbastanza alto, e se non è chiesto quadro). (ux,uz) è la direzione della parete */
C.prototype.vano=function(cx,y,cz,ux,uz,w,h,quadra){
  var a=w/2, arco=!quadra&&h>w*.8, hr=arco?h-a:h, k, a0, a1, N=(RM.piccolo||RM.telDef||w<.12)?6:w<.3?8:12;      // 22 dicembre 2026, notte: gli archi larghi 3 m e più sono tondi (prima sei lati ovunque)
  function p(s,q){ return [cx+ux*s,y+q,cz+uz*s]; }
  var col=this.col, n0=col.length;
  this.quad(p(-a,0),p(a,0),p(a,hr),p(-a,hr),P.ombra);
  if(arco) for(k=0;k<N;k++){ a0=Math.PI*k/N; a1=Math.PI*(k+1)/N; this.tri(p(0,hr),p(a*Math.cos(a0),hr+a*Math.sin(a0)),p(a*Math.cos(a1),hr+a*Math.sin(a1)),P.ombra); }
  /* giro 4b (6 dicembre 2026): il posto del vertice dentro il vano, scritto nel colore (rosso: attraverso, da 0 a 1 nel verso (ux,uz); blu: in altezza, dalla soglia alla cima),
     di poco, così il vano resta riconoscibile come P.ombra; lo shader (VANO_T) ne fa l'ombra dell'imbotte. Si veda VANO_T. */
  var S=[[-a,0],[a,0],[a,hr],[-a,0],[a,hr],[-a,hr]];
  if(arco) for(k=0;k<N;k++){ a0=Math.PI*k/N; a1=Math.PI*(k+1)/N; S.push([0,hr],[a*Math.cos(a0),hr+a*Math.sin(a0)],[a*Math.cos(a1),hr+a*Math.sin(a1)]); }
  /* 23 dicembre 2026, notte: che cosa chiude il vano, scritto nel verde del colore (+VANO_G un battente di porta, -VANO_G una finestra col telaio); lo disegna lo shader (INFISSI_T). La regola è la
     misura: una porta rettangolare alta almeno 2,6 m, o ad arco larga al più 3 m, coi piedi in basso; una finestra è un vano alto da terra largo al più 3 m. I vani larghi (arcate, fornici) restano
     aperti. B.infisso='porta', 'finestra' o 'no' decide da sé. */
  var tipoV=this.infisso||(h>=.26&&w>=.13&&h/w>=1.05&&!this.inFila&&y<1.3&&(quadra||(w<=.3&&y<=.3))?'porta':y>=.3&&w<=.32&&w>=.07&&h>=.1&&h/w<4.5?'finestra':'no'), gV;
  if(this.finT&&this.infisso!=='no'&&tipoV!=='porta'&&y>=.3&&h/w<4.5) tipoV='transenna';      // 26 dicembre 2026: le finestre delle chiese hanno una transenna (VANO_X), non un vano nero
  gV=tipoV==='porta'?VANO_G:tipoV==='finestra'?-VANO_G:tipoV==='transenna'?-VANO_X:0;
  for(k=0;k<S.length;k++){ var j=n0+3*k; col[j]=P.ombra.r+VANO_DR*(S[k][0]+a)/(2*a); col[j+1]=P.ombra.g+gV; col[j+2]=P.ombra.b+VANO_B0+VANO_DB*S[k][1]/h; }
  /* B.mostra (22 dicembre 2026, rassegna dei voti): {s, c, q}: attorno al vano una mostra larga s di colore c, 4 cm davanti: la ghiera di mattoni a raggiera sull'arco e gli stipiti; q: il davanzale.
     Le ghiere di bipedali sulle finestre sono di ogni muro romano di mattoni; larghezza e davanzale sono SCHEMA. Solo sul PC. */
  if(this.mostra&&!RM.telDef&&!RM.piccolo){ var nf=this.tip.length, o=this.mostra, s=o.s, c=o.c||P.mattone, nx=-uz, nz=ux, sp=.004, D=function(u,q){ return [cx+ux*u+nx*sp,y+q,cz+uz*u+nz*sp]; }, b=a+s;
    if(!o.soloArco||!arco) this.quad(D(-b,0),D(-a,0),D(-a,hr),D(-b,hr),c).quad(D(a,0),D(b,0),D(b,hr),D(a,hr),c);
    if(arco) for(k=0;k<N;k++){ a0=Math.PI*k/N; a1=Math.PI*(k+1)/N; this.quad(D(a*Math.cos(a0),hr+a*Math.sin(a0)),D(b*Math.cos(a0),hr+b*Math.sin(a0)),D(b*Math.cos(a1),hr+b*Math.sin(a1)),D(a*Math.cos(a1),hr+a*Math.sin(a1)),c); }
    else this.quad(D(-b,h),D(b,h),D(b,h+s),D(-b,h+s),c);
    if(o.q&&y>.05) this.scatola(2*b+.012,.014,.03,cx-nx*.004,y-.0185,cz-nz*.004,o.q,Math.atan2(-uz,ux)); this.segnaFini(nf); }
  return this;
};
/* lo stesso segno (posto nel vano e infisso, 'porta' o 'finestra') per i vani scritti a mano: le facce color P.ombra aggiunte a B.col dal punto n0 in poi diventano un vano solo (23 dicembre 2026) */
C.prototype.segnaVano=function(n0,tipo){
  var c=this.col, q=this.pos, I=[], k, x0=1e9, x1=-1e9, y0=1e9, y1=-1e9, z0=1e9, z1=-1e9;
  for(k=n0;k<c.length;k+=3) if(Math.abs(c[k]-P.ombra.r)+Math.abs(c[k+1]-P.ombra.g)+Math.abs(c[k+2]-P.ombra.b)<1e-5) I.push(k);
  I.forEach(function(k){ x0=Math.min(x0,q[k]); x1=Math.max(x1,q[k]); y0=Math.min(y0,q[k+1]); y1=Math.max(y1,q[k+1]); z0=Math.min(z0,q[k+2]); z1=Math.max(z1,q[k+2]); });
  var L=Math.max(x1-x0,z1-z0,1e-4), lx=x1-x0>=z1-z0, g=tipo==='porta'?VANO_G:tipo==='finestra'?-VANO_G:0;
  I.forEach(function(k){ c[k]+=VANO_DR*(lx?q[k]-x0:q[k+2]-z0)/L; c[k+1]+=g; c[k+2]+=VANO_B0+VANO_DB*(q[k+1]-y0)/Math.max(y1-y0,1e-4); });
  return this;
};
/* zoccolo e coronamento di un muro (22 dicembre 2026, rassegna dei voti: le pareti lisce da terra erano scatole): lungo L, alto H, spesso t, centro (x, z), piede y. cz e cc: i colori; hz e hc: le altezze.
   Due lastre un poco più larghe del muro: lo zoccolo a terra e la copertina in cima. Nessuna fonte per il singolo muro: SCHEMA. */
/* un anello di quattro pezzi larghi e: come una scatola vista da fuori, ma vuota dentro. Una scatola piena, dove il tetto è caduto, farebbe da coperchio alla cella */
C.prototype.anello=function(w,h,d,x,y,z,c,ry,e){ e=e||.07; if(Math.min(w,d)<4*e) return this.scatola(w,h,d,x,y,z,c,ry);
  return this.dentro(x,y,z,ry||0,function(B){ [-1,1].forEach(function(q){ B.scatola(w,h,e,0,0,q*(d/2-e/2),c).scatola(e,h,d-2*e,q*(w/2-e/2),0,0,c); }); }); };
C.prototype.fasce=function(L,H,t,x,y,z,ry,o){ o=o||{}; var hz=o.hz==null?.1:o.hz, hc=o.hc==null?.05:o.hc, s=o.s||.05, nf=this.tip.length;
  if(hz) this.anello(L+s,hz+.008,t+s,x,y-.004,z,o.cz||P.travertino,ry); if(hc) this.anello(L+s*1.4,hc,t+s*1.4,x,y+H-hc*.6,z,o.cc||P.travertino,ry); return this.segnaFini(nf); };
/* tempio: podio, cella, colonnato sulla fronte (e sui lati), tetto. Fronte verso +z. */
C.prototype.tempio=function(w,d,h,x,z,ry,opz){
  opz=opz||{}; var tetto=opz.tetto||P.coppi, nf=opz.fronte||6, nl=opz.lati||0, hp=opz.podio==null?.5:opz.podio, r=opz.r||Math.min(.16,w/nf*.22), m=opz.margine==null?.25:opz.margine;      // margine (17 dicembre 2026, templi del Foro Olitorio): di quanto il podio sporge oltre il filo delle colonne
  return this.dentro(x,0,z,ry||0,function(B){
    var PCo=opz.pc||P.travertino; B.scatola(w+2*m,hp,d+2*m,0,0,0,PCo);                                                               // podio
    if(!opz.senzaScala){ B.gradinata(w*.37,hp,d/2+m,d/2+m+.72,PCo,null,opz.piede);     // opz.piede (giro A): la quota del suolo davanti alla scala, se la base del tempio sta sotto terra                                      // gradinata sulla fronte (senzaScala, 4 dicembre 2026: la scala non sporge dal podio, il tempio di Vespasiano)
      B.scatola(.12,hp*.9,.75,-w*.37-.06,0,d/2+m+.37,PCo).scatola(.12,hp*.9,.75,w*.37+.06,0,d/2+m+.37,PCo); }   // guance della scala
    B.scatola(w*.74,h-.004,d*.66,0,hp,-d*.13,P.marmo);                                                         // cella (giro 4c bis: 4 cm più bassa della trabeazione, perché il suo piano non stia alla quota del fondo delle travi che la toccano)
    B.vano(0,hp,-d*.13+d*.33+.02,1,0,Math.min(w*.2,.9),h*.72,true);                                            // la porta
    if(!RM.telDef&&!RM.piccolo&&w>.9){ var nfC=B.tip.length, cx=w*.37, z0=-d*.46, z1=d*.2, zc=-d*.13, dw=Math.min(w*.2,.9)/2, dh=h*.72, M=P.marmo;      // 22 dicembre 2026 (rassegna dei voti): la cella era un blocco liscio. Zoccolo modanato, ante agli angoli, fascia sotto il soffitto e mostra della porta (forma d'ogni cella romana; misure schema)
      B.anello(w*.74+.05,.055,d*.66+.05,0,hp-.005,zc,M).anello(w*.74+.028,.03,d*.66+.028,0,hp+.05,zc,M).anello(w*.74+.036,.05,d*.66+.036,0,hp+h-.062,zc,M).anello(w*.74+.02,.03,d*.66+.02,0,hp+h-.115,zc,M);
      [-1,1].forEach(function(q){ [z0+.055,z1-.055].forEach(function(z){ B.scatola(.13,h-.2,.13,q*(cx-.055),hp+.08,z,M).scatola(.145,.035,.145,q*(cx-.055),hp+h-.15,z,M); });
        B.scatola(.05,dh+.05,.04,q*(dw+.025),hp,z1+.02,M); }); B.scatola(2*dw+.16,.055,.05,0,hp+dh+.05,z1+.022,M).scatola(2*dw+.2,.025,.08,0,hp+dh+.105,z1+.03,M); B.segnaFini(nfC); }
    B.colonne(-w/2+r,d/2-r,w/2-r,d/2-r,nf,h,r,hp); if(nf>4) B.colonne(-w/2+r,d/2-r*5,w/2-r,d/2-r*5,nf,h,r,hp);
    if(nl){ B.senzaCapi=true; B.colonne(-w/2+r,d/2-r,-w/2+r,-d/2+r,nl,h,r,hp); B.colonne(w/2-r,d/2-r,w/2-r,-d/2+r,nl,h,r,hp); B.senzaCapi=false; B.colonne(-w/2+r,-d/2+r,w/2-r,-d/2+r,nf,h,r,hp); }      // senzaCapi (21 dicembre 2026): le file dei fianchi non rifanno le colonne d'angolo, che ci sono già nella fronte e nel retro (erano due nello stesso posto: collaudo, facce.monumenti); numeri e fascia restano gli stessi
    B.scatola(w*.13,.216,d,-w*.435,hp+h,0,P.marmo).scatola(w*.13,.216,d,w*.435,hp+h,0,P.marmo).scatola(w*.74,.22,d*.3,0,hp+h,d*.35,P.marmo).scatola(w*.74,.22,d*.04,0,hp+h,-d*.48,P.marmo);      // la trabeazione: quattro travi attorno alla cella e il soffitto del pronao, non più una lastra piena (giro 4c bis: quando il tetto lasciato cade, si vede la cella scoperta e non un coperchio); le due laterali 4 cm più basse, perché dove si toccano non ci siano due facce alla stessa quota (sotto il tetto non si vede)
    B.falde(d+.2,w*.21,w+.2,0,hp+h+.22,0,tetto,Math.PI/2,P.marmo,.1,opz.tetto2);       // trabeazione e tetto; tetto2: la seconda falda di un altro colore (Giove dopo il 455)
  });
};
/* striscia fra due profili (liste di punti [x,z]) a due quote: pareti curve, gradinate, corone */
/* una striscia aperta di gradoni (21 dicembre 2026): il bordo P0 sale di d quando il gradone, da lontano, si chiude sul piano dei cigli (B.quadS); ped: una pedata */
C.prototype.strisciaS=function(P0,y0,P1,y1,colore,d,ped){
  for(var i=0;i<P0.length-1;i++) this.quadS([P0[i][0],y0,P0[i][1]],[P0[i+1][0],y0,P0[i+1][1]],[P1[i+1][0],y1,P1[i+1][1]],[P1[i][0],y1,P1[i][1]],colore,d,d,0,0,ped);
  return this;
};
C.prototype.striscia=function(P0,y0,P1,y1,colore,chiusa){
  var k=P0.length, fine=chiusa===false?k-1:k;
  for(var i=0;i<fine;i++){ var j=(i+1)%k; this.quad([P0[i][0],y0,P0[i][1]],[P0[j][0],y0,P0[j][1]],[P1[j][0],y1,P1[j][1]],[P1[i][0],y1,P1[i][1]],colore); }
  return this;
};
/* aperture lungo un profilo curvo, a una data quota */
C.prototype.fornici=function(prof,y,h,quota,passo,chiusa,quadra){
  var k=prof.length, fine=chiusa===false?k-1:k, inP=this.infisso, FC=this.finT&&y>=.3&&!inP; if(!inP) this.infisso='no';      // 23 dicembre 2026: i fornici di teatri e anfiteatri sono aperti; chi disegna finestre mette B.infisso='finestra'
  for(var i=0;i<fine;i+=(passo||1)){
    var j=(i+1)%k, mx=(prof[i][0]+prof[j][0])/2, mz=(prof[i][1]+prof[j][1])/2, dx=prof[j][0]-prof[i][0], dz=prof[j][1]-prof[i][1], L=Math.hypot(dx,dz), m=Math.hypot(mx,mz)||1;
    if(FC){ this.infisso='transenna'; var nF=Math.max(1,Math.round(L/.5)), qF; for(qF=0;qF<nF;qF++){ var sF=((qF+.5)/nF-.5)*L; this.vano(mx+mx/m*.085+dx/L*sF,y,mz+mz/m*.085+dz/L*sF,dx/L,dz/L,.22,h,quadra); } continue; }      // 26 dicembre 2026: nelle chiese finestre larghe 2,2 m, una ogni 5 (schema), con la transenna; prima buchi neri larghi quattro metri
    this.vano(mx+mx/m*.085,y,mz+mz/m*.085,dx/L,dz/L,L*(quota||.55),h,quadra);
  }
  this.infisso=inP; return this;
};
/* I dettagli minuti (22 dicembre 2026, giro dei voti): i triangoli aggiunti dentro B.fine(fn) finiscono in coda alla geometria (RM.vertici in js/base.js) e il monumento li disegna solo quando
   valgono almeno un pixel (RM.dettagliVicini in js/monumenti.js): stessa maglia, nessun disegno in più. Fuori dal PC non servono: lì quei pezzi non si costruiscono. */
C.prototype.fine=function(fn){ var a=this.tip.length; this.inGrado=(this.inGrado||0)+1; fn(this); this.inGrado--; this.segnaFini(a); return this; };
/* 26 dicembre 2026 (velocità): il grado di mezzo, per ciò che è largo uno o due palmi (foglie dei capitelli scolpiti, pieghe delle statue): RM.GRADI dice da che distanza si disegna ogni grado */
C.prototype.medioFine=function(fn){ var a=this.tip.length; this.inGrado=(this.inGrado||0)+1; fn(this); this.inGrado--; if(this.tip.length>a){ this.segnaFini(a); (this.medi||(this.medi=[])).push(a,this.tip.length); } return this; };
/* 26 dicembre 2026, notte: la forma che si vede SOLO da lontano (js/rovine.js): sta in testa alla geometria e sparisce quando si accendono i pezzi medi (RM.dettagliVicini) */
C.prototype.lontano=function(fn){ var a=this.tip.length; this.inGrado=(this.inGrado||0)+1; fn(this); this.inGrado--; if(this.tip.length>a) (this.lontani||(this.lontani=[])).push(a,this.tip.length); return this; };
C.prototype.segnaFini=function(a){ if(this.tip.length>a) (this.fini||(this.fini=[])).push(a,this.tip.length); return this; };
/* 26 dicembre 2026: il secondo grado, per ciò che è largo un palmo (le scanalature delle colonne): oltre un centinaio di metri vale meno di due pixel e le colonne si riempivano di chiazze a spina di pesce */
C.prototype.finissimo=function(fn){ var a=this.tip.length; this.inGrado=(this.inGrado||0)+1; fn(this); this.inGrado--; if(this.tip.length>a){ this.segnaFini(a); (this.finissimi||(this.finissimi=[])).push(a,this.tip.length); } return this; };
C.prototype.geometria=function(){
  var g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(f32(this.pos),3)); g.setAttribute('normal',new THREE.BufferAttribute(f32(this.nor),3)); g.setAttribute('color',new THREE.BufferAttribute(f32(this.col),3)); g.setAttribute('tipo',new THREE.BufferAttribute(f32(this.tip),1));
  if(this.conFascia||this.conScale||this.conStatue) g.setAttribute('fila',new THREE.BufferAttribute(f32(this.fil),1));      // solo dove ci sono fasce o scale: altrove l'attributo manca e vale zero
  if((this.fini||this.remoti)&&RM.vertici&&!RM.telDef&&!RM.piccolo){ var fa=new Float32Array(this.tip.length), fi; if(this.vicini) for(fi=0;fi<this.vicini.length;fi+=2) fa.fill(6,this.vicini[fi],this.vicini[fi+1]); if(this.fini) for(fi=0;fi<this.fini.length;fi+=2) fa.fill(1,this.fini[fi],this.fini[fi+1]); if(this.medi) for(fi=0;fi<this.medi.length;fi+=2) fa.fill(2,this.medi[fi],this.medi[fi+1]); if(this.finissimi) for(fi=0;fi<this.finissimi.length;fi+=2) fa.fill(3,this.finissimi[fi],this.finissimi[fi+1]); if(this.lontani) for(fi=0;fi<this.lontani.length;fi+=2) fa.fill(4,this.lontani[fi],this.lontani[fi+1]); if(this.remoti) for(fi=0;fi<this.remoti.length;fi+=2) fa.fill(fa[this.remoti[fi]]===0?5:7,this.remoti[fi],this.remoti[fi+1]);      // 7: il remoto di un pezzo che chi chiama ha poi segnato come fine (B.segnaFini) non si disegna mai
    g.setAttribute('fine',new THREE.Float32BufferAttribute(fa,1)); }      // segno provvisorio: RM.vertici lo toglie
  if(RM.vertici) RM.vertici.registra(g);      // i vertici doppi si tolgono a costruzione finita (js/base.js, RM.vertici)
  return g;
};
function f32(a){ var n=a.length, f=new Float32Array(n), i; for(i=0;i<n;i++) f[i]=a[i]; return f; }      // la stessa copia (arrotondata a 32 bit) di new Float32Array(lista), più svelta (26 dicembre 2026)
C.prototype.maglia=function(materiale){ if(this.conFascia&&materiale&&materiale.defines) materiale.defines.RM_LOD=''; var m=new THREE.Mesh(this.geometria(),materiale); m.castShadow=m.receiveShadow=true; return m; };

RM.Costruttore=C;
/* I fondi doppi (4 dicembre 2026, collaudo, classe facce.monumenti). Due solidi che partono dalla stessa quota (un muro posato sul prato del recinto, le celle sulla platea)
   hanno le facce di fondo, rivolte in giù, nello stesso piano: lì la scheda grafica sceglie a caso fra le due. Da sopra non si vedono, ma il collaudo le conta e,
   dove un fondo resta in vista (una piattaforma su un pendio), lampeggiano. Qui si toglie ogni faccia di fondo, orizzontale e rivolta in giù, che sta tutta dentro
   un'altra faccia di fondo più grande nello stesso piano (entro 4 mm, cioè 4 cm veri): resta la più grande, e da sotto si vede la stessa superficie. Non si tolgono
   i prati (tipo 3) né i fondi sopra ymax, perché il verde dei ruderi (js/monumenti.js) li pesca a caso per area e cambierebbe posto. Le facce rivolte in su non si toccano.
   Al piede (la quota più bassa della geometria) si toglie anche un fondo che ne tocca in parte uno più grande. L'ombra resta: la mappa delle ombre disegna le facce
   rivolte via dalla luce, e per un solido posato il fondo tolto sta sotto un altro fondo o sotto terra. */
RM.togliFondiDoppi=function(g,ymax,sotto,alza){
  var P=g.attributes.position, A=P.array, T=g.attributes.tipo, nt=P.count/3, F=[], SU=[], t, k, stampa=0;
  /* un indice per quota (secchi di 4 mm) e per cella di 2 unità: vicine(f,d0,d1,cb) chiama cb per le facce dei secchi da d0 a d1 attorno alla quota di f che toccano
     la sua scatola, una volta sola; si ferma se cb dà true. Le facce più larghe di 8 unità stanno in un elenco a parte per secchio */
  /* 27 dicembre 2026 (costruzione svelta): le facce piccole (entro 0,25: i ciottoli dell'Argileto sono 5.300, tutti alla stessa quota) stanno anche in celle di 0,25: una faccia piccola le cerca lì,
     una grande nelle celle di 2. Chi chiama guarda sempre che le due scatole si tocchino, quindi il risultato è lo stesso: l'indice dà solo meno candidati inutili */
  function indice(){ var c=new Map(), cp=new Map(), cf=new Map(), chiave=function(h,i,j){ return ((h+100000)*8192+i+4096)*8192+j+4096; }, metti1=function(m,k2,f){ var L=m.get(k2); if(L) L.push(f); else m.set(k2,[f]); };
    function giro(L,s,cb){ var m, q; for(m=0;m<L.length;m++){ q=L[m]; if(q._s!==s){ q._s=s; if(cb(q)) return true; } } return false; }
    return {
    metti:function(f){ var yb=Math.floor(f.y*250), i, j, m; if(f.x1-f.x0>8||f.z1-f.z0>8){ metti1(c,-1-yb-100000,f); return; }
      f._p=f.x1-f.x0<=.25&&f.z1-f.z0<=.25&&Math.abs(f.x0)<900&&Math.abs(f.z0)<900; m=f._p?cp:c;
      for(i=Math.floor(f.x0/2);i<=Math.floor(f.x1/2);i++) for(j=Math.floor(f.z0/2);j<=Math.floor(f.z1/2);j++) metti1(m,chiave(yb,i,j),f);
      if(f._p) for(i=Math.floor(f.x0*4);i<=Math.floor(f.x1*4);i++) for(j=Math.floor(f.z0*4);j<=Math.floor(f.z1*4);j++) metti1(cf,chiave(yb,i,j),f); },
    vicine:function(f,d0,d1,cb){ var yb=Math.floor(f.y*250), s=++stampa, h, i, j, L, x0=Math.floor(f.x0/2-1e-4), x1=Math.floor(f.x1/2+1e-4), z0=Math.floor(f.z0/2-1e-4), z1=Math.floor(f.z1/2+1e-4),
        X0=Math.floor(f.x0*4-8e-4), X1=Math.floor(f.x1*4+8e-4), Z0=Math.floor(f.z0*4-8e-4), Z1=Math.floor(f.z1*4+8e-4);
      for(h=yb+d0;h<=yb+d1;h++){ L=c.get(-1-h-100000); if(L && giro(L,s,cb)) return true;
        for(i=x0;i<=x1;i++) for(j=z0;j<=z1;j++){ L=c.get(chiave(h,i,j)); if(L && giro(L,s,cb)) return true; if(!f._p){ L=cp.get(chiave(h,i,j)); if(L && giro(L,s,cb)) return true; } }
        if(f._p) for(i=X0;i<=X1;i++) for(j=Z0;j<=Z1;j++){ L=cf.get(chiave(h,i,j)); if(L && giro(L,s,cb)) return true; } }
      return false; } }; }
  var IG=indice(), IU=indice();
  for(t=0;t<nt;t++){ var i=t*9, ax=A[i],ay=A[i+1],az=A[i+2],bx=A[i+3],by=A[i+4],bz=A[i+5],cx=A[i+6],cy=A[i+7],cz=A[i+8];
    var nx=(by-ay)*(cz-az)-(bz-az)*(cy-ay), ny=(bz-az)*(cx-ax)-(bx-ax)*(cz-az), nz=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax), L=Math.hypot(nx,ny,nz); if(L<1e-10) continue;
    if(ny/L>=.999 && alza){ var u={t:t, y:(ay+by+cy)/3, a:L, p:[ax,az,bx,bz,cx,cz], x0:Math.min(ax,bx,cx), x1:Math.max(ax,bx,cx), z0:Math.min(az,bz,cz), z1:Math.max(az,bz,cz)};      // le facce in su: per non alzare un fondo fino al tetto del suo solido, e per le facce in su coperte (più sotto)
      SU.push(u); IU.metti(u); }
    if(ny/L>-.999) continue;
    var f={t:t, y:(ay+by+cy)/3, a:L, p:[ax,az,bx,bz,cx,cz], x0:Math.min(ax,bx,cx), x1:Math.max(ax,bx,cx), z0:Math.min(az,bz,cz), z1:Math.max(az,bz,cz)};
    F.push(f); IG.metti(f); }
  function dentro(f,x,z){ var p=f.p, d=(p[3]-p[5])*(p[0]-p[4])+(p[4]-p[2])*(p[1]-p[5]); if(Math.abs(d)<1e-14) return false;
    var l1=((p[3]-p[5])*(x-p[4])+(p[4]-p[2])*(z-p[5]))/d, l2=((p[5]-p[1])*(x-p[4])+(p[0]-p[4])*(z-p[5]))/d; return l1>-1e-5&&l2>-1e-5&&1-l1-l2>-1e-5; }
  var via=new Uint8Array(nt), tolti=0;
  F.forEach(function(f){ if(f.y>ymax) return; if(T && Math.round(T.array[f.t*3])%10%5===3) return;
    var C=[]; IG.vicine(f,-1,1,function(q){ if(q!==f && Math.abs(q.y-f.y)<.004 && (q.a>f.a||(q.a===f.a&&q.t<f.t)) && q.x1>f.x0-1e-4 && q.x0<f.x1+1e-4 && q.z1>f.z0-1e-4 && q.z0<f.z1+1e-4) C.push(q); });
    if(!C.length) return;
    var p=f.p, mx=(p[0]+p[2]+p[4])/3, mz=(p[1]+p[3]+p[5])/3, pts=[[mx,mz]];
    for(k=0;k<3;k++){ var x=p[2*k], z=p[2*k+1], x2=p[(2*k+2)%6], z2=p[(2*k+3)%6]; pts.push([x+(mx-x)*.02,z+(mz-z)*.02],[(x+x2)/2+(mx-(x+x2)/2)*.02,(z+z2)/2+(mz-(z+z2)/2)*.02]); }
    if(pts.every(function(q){ return C.some(function(c){ return dentro(c,q[0],q[1]); }); })){ via[f.t]=1; tolti++; } });
  /* Al piede del monumento (la quota più bassa della geometria) anche i fondi che si sovrappongono solo in parte: lì nessuno li vede da sotto, e resta il più grande */
  var y0=Infinity; for(t=1;t<A.length;t+=3) if(A[t]<y0) y0=A[t];
  function punti(f){ var p=f.p, mx=(p[0]+p[2]+p[4])/3, mz=(p[1]+p[3]+p[5])/3, o=[[mx,mz]], h; for(h=0;h<3;h++){ var x=p[2*h], z=p[2*h+1], x2=p[(2*h+2)%6], z2=p[(2*h+3)%6]; o.push([x+(mx-x)*.05,z+(mz-z)*.05],[(x+x2)/2+(mx-(x+x2)/2)*.05,(z+z2)/2+(mz-(z+z2)/2)*.05]); } return o; }
  F.forEach(function(f){ if(via[f.t] || f.y>y0+.004 || f.y>ymax) return; if(T && Math.round(T.array[f.t*3])%10%5===3) return;
    var pf=punti(f);
    IG.vicine(f,-1,1,function(q){ if(q===f||via[q.t]||Math.abs(q.y-f.y)>=.004||!(q.a>f.a||(q.a===f.a&&q.t<f.t))) return false;
      if(q.x1<=f.x0||q.x0>=f.x1||q.z1<=f.z0||q.z0>=f.z1) return false;
      if(pf.some(function(z){ return dentro(q,z[0],z[1]); }) || punti(q).some(function(z){ return dentro(f,z[0],z[1]); })){ via[f.t]=1; tolti++; return true; } return false; }); });
  /* Sotto terra: un fondo che sta tutto sotto il suolo disegnato, o poco sopra (sotto(x,y,z) lo dice per un punto della geometria: la chiama js/monumenti.js con la posizione
     del monumento, e conta anche il piano del complesso su cui il monumento è posato), non si vede da nessun punto sopra il suolo; così spariscono anche i fondi doppi fra due
     monumenti vicini posati sullo stesso piano. Sopra ymax il fondo non si toglie (il verde lo pescherebbe in un altro posto): si alza (alzaFondo) */
  var alzati=0;
  /* alzaFondo: il fondo sale di alza (4 mm o più, 4 cm veri) dentro il suo solido, alla prima quota libera fra 4 e 12 mm, e solo se lì sopra non c'è una faccia in su
     dello stesso pezzo (il tetto di una lastra sottile): così due fondi dello stesso piano non tornano insieme e nulla buca la cima */
  function suVicine(f,prova){ return IU.vicine(f,-6,6,prova); }      // le facce in su entro 2,4 cm di quota (4 mm per secchio; una faccia abbassata resta nel secchio di prima)
  function alzaFondo(f){ if(!alza) return false;
    var d=alza, ok=false, h;
    while(!ok && d<.0125){ ok=!IG.vicine(f,-1,5,function(q){ return q!==f && !via[q.t] && Math.abs((q.y2!=null?q.y2:q.y)-(f.y+d))<.0035 && q.x1>f.x0 && q.x0<f.x1 && q.z1>f.z0 && q.z0<f.z1; }); if(!ok) d+=.004; }
    if(!ok || suVicine(f,function(q){ return q.y>f.y+1e-4 && q.y<f.y+d+.004 && q.x1>f.x0 && q.x0<f.x1 && q.z1>f.z0 && q.z0<f.z1; })) return false;
    f.y2=f.y+d; for(h=0;h<3;h++) A[f.t*9+3*h+1]+=d; alzati++; return true; }
  if(sotto){ var cand=[]; F.forEach(function(f){ if(via[f.t]) return; if(T && Math.round(T.array[f.t*3])%10%5===3) return;
      if(punti(f).every(function(z){ return sotto(z[0],f.y,z[1]); })) cand.push(f); });
    cand.sort(function(a,b){ return b.a-a.a||a.t-b.t; });
    cand.forEach(function(f){ if(f.y<=ymax){ via[f.t]=1; tolti++; return; } alzaFondo(f); }); }
  /* I fondi che si sovrappongono solo in parte a uno più grande dello stesso piano, a ogni quota (i viali che si incrociano, la sabbia del cortile sotto un muro):
     il più piccolo sale dentro il suo solido, come chiede il collaudo (staccati di almeno 4 cm, il più piccolo sopra) */
  if(alza) F.slice().sort(function(a,b){ return a.a-b.a||b.t-a.t; }).forEach(function(f){ if(via[f.t] || f.y2!=null) return; if(T && Math.round(T.array[f.t*3])%10%5===3) return;
    var pf=punti(f), tocca=IG.vicine(f,-1,1,function(q){ if(q===f||via[q.t]||q.y2!=null||Math.abs(q.y-f.y)>=.004||!(q.a>f.a||(q.a===f.a&&q.t<f.t))) return false;
      if(q.x1<=f.x0||q.x0>=f.x1||q.z1<=f.z0||q.z0>=f.z1) return false;
      return pf.some(function(z){ return dentro(q,z[0],z[1]); }) || punti(q).some(function(z){ return dentro(f,z[0],z[1]); }); });
    if(tocca) alzaFondo(f); });
  /* Le facce in su coperte: una faccia rivolta in su che sta tutta dentro una più grande dello stesso piano (il tetto di un pezzo che finisce a filo del piano di un altro)
     scende di 4 mm o più (4 cm veri) sotto quella che la copre: da sopra resta la stessa superficie, ferma. Non si toglie, per il verde; dalla più piccola alla più grande */
  if(alza) SU.slice().sort(function(a,b){ return a.a-b.a||b.t-a.t; }).forEach(function(f){
    var C=[], h; IU.vicine(f,-1,1,function(q){ if(q!==f && !q.giu && Math.abs(q.y-f.y)<.004 && (q.a>f.a||(q.a===f.a&&q.t<f.t)) && q.x1>f.x0-1e-4 && q.x0<f.x1+1e-4 && q.z1>f.z0-1e-4 && q.z0<f.z1+1e-4) C.push(q); });
    if(!C.length) return;
    var p=f.p, mx=(p[0]+p[2]+p[4])/3, mz=(p[1]+p[3]+p[5])/3, pts=[[mx,mz]];
    for(h=0;h<3;h++){ var x=p[2*h], z=p[2*h+1], x2=p[(2*h+2)%6], z2=p[(2*h+3)%6]; pts.push([x+(mx-x)*.02,z+(mz-z)*.02],[(x+x2)/2+(mx-(x+x2)/2)*.02,(z+z2)/2+(mz-(z+z2)/2)*.02]); }
    if(!pts.every(function(q){ return C.some(function(c){ return dentro(c,q[0],q[1]); }); })) return;
    var d=.004; while(d<.0125 && suVicine(f,function(q){ return q!==f && Math.abs(q.y-(f.y-d))<.0035 && q.x1>f.x0 && q.x0<f.x1 && q.z1>f.z0 && q.z0<f.z1; })) d+=.004;
    if(d>=.0125) return;
    for(h=0;h<3;h++) A[f.t*9+3*h+1]-=d; f.y-=d; f.giu=1; alzati++; });
  if(alzati){ P.needsUpdate=true; g.userData.fondiAlzati=alzati; }
  if(!tolti) return g;
  var n=new THREE.BufferGeometry();
  Object.keys(g.attributes).forEach(function(nome){ var at=g.attributes[nome], s=at.itemSize, src=at.array, dst=new Float32Array((nt-tolti)*3*s), j=0;
    var t1, o, e;      // i triangoli di seguito che restano si copiano insieme (26 dicembre 2026, costruzione svelta)
    for(t=0;t<nt;t=t1){ if(via[t]){ t1=t+1; continue; } for(t1=t+1;t1<nt && !via[t1];t1++); o=t*3*s; e=t1*3*s; if(e>src.length) e=src.length; if(e-o>48){ dst.set(src.subarray(o,e),j); j+=(t1-t)*3*s; } else for(k=o;k<t1*3*s;k++) dst[j++]=src[k]; }
    n.setAttribute(nome,new THREE.BufferAttribute(dst,s)); });      // dst è già a 32 bit (26 dicembre 2026)
  n.computeBoundingBox(); n.userData.fondiTolti=tolti; n.userData.fondiAlzati=alzati; g.dispose(); if(RM.vertici) RM.vertici.registra(n); return n; };      // 22 dicembre 2026: anche la geometria nuova si registra: le varianti degli anni fuori scena all'apertura restavano senza vertici riusati e coi dettagli minuti sempre accesi
/* «Che cosa sappiamo davvero»: i materiali possono prendere la tinta della loro classe di certezza
   (A: posizione e forma certe; B: posizione certa, forma ricostruita; C: ipotesi). RM.sapere.q va da 0 (colori veri) a 1 (tinta piena);
   resta la luminosità di ciò che c'è sotto, così si leggono ancora volumi, ombre e rovine. */
RM.sapere={q:{value:0}, COL:{A:RM.col(0x9a3f2f), B:RM.col(0xe2b254), C:RM.col(0xd6d1c6)}};
RM.degradoQ={value:1};      // dettaglio dell'abbandono nello shader del degrado (si veda DEGRADO); lo aggiorna js/monumenti.js col gradino
if(RM.QUALITA && !RM.QUALITA.degrado) RM.QUALITA.degrado=[0,1,1,1,.5];      // per gradino, nell'ordine delle file (bassa, media, alta, massima, telefono)
if(RM.QUALITA && !RM.QUALITA.verde) RM.QUALITA.verde=[.45,1,1,1,.7];      // quota dei cespugli sui ruderi abbandonati (js/monumenti.js)
var SAP_DICH='uniform float uSapQ; uniform vec3 uSapCol;', SAP_TINTA='diffuseColor.rgb=mix(diffuseColor.rgb,uSapCol*(0.42+0.8*dot(diffuseColor.rgb,vec3(0.3,0.59,0.11))),uSapQ);';
/* Da vicino la muratura mostra i conci: filari sfalsati e una lieve differenza di tono fra un blocco e l'altro. Sfuma con la distanza (fwidth), così da lontano non sfarfalla. */
/* 5 dicembre 2026 (archi da vicino): CK è la grandezza dei conci rispetto a quella di sempre (3,6 x 1,8 m): 1 dappertutto, uFotoP.z nei monumenti (gli archi hanno conci a misura
   d'uomo); KF toglie i conci finti dove c'è la fotografia (fwF, si veda FOTO), che ha i giunti veri */
/* 6 dicembre 2026 (giro 4a, C): conci a misura d'uomo dappertutto. La grandezza di sempre (CK 1) era 3,6 x 1,8 m, blocchi da gigante; ora CK vale 1/3 di norma
   (FOTO_P0 e conConci: blocchi di 1,2 x 0,6 m, una misura a occhio a misura d'uomo) e i giunti sono larghi 4 cm.
   Il mattone (riconosciuto dal colore: P.mattone e le sue tinte delle mura, solo sulle facce verticali; mtC) non ha conci ma filari: corsi di 5,8 cm
   (mattone di circa 4,5 cm e letto di malta), mattoni lunghi 42 cm sfalsati a caso da un corso all'altro, giunti di malta più chiari del mattone; si vedono solo
   da pochi metri e poi sfumano, come i conci (prima i muri di mattone avevano i blocchi da 3,6 m); più lontano restano macchie di mattoni di tinta diversa.
   Misure a occhio, scelta di resa (si veda il giro 4a nelle fonti). */
/* Solo nel materiale dei monumenti e nel ramo vicino della Curia (stucco 0,05).
   Passo di 1,50 m dall'imbotte esterna (2,30 m dall'asse), taglio agli estremi.
   Il disegno riparte a ogni giunto. Il rapporto fra i colori lineari conserva la luce del materiale. */
var MARMI_CURIA=[
  'if(vTipo>0.055){',
  '  float rosa=step(0.065,vTipo), lastra=(abs(qC.x)-0.23)/0.15;',
  '  float px=max(0.00001,fwC*sC.y/0.18), bordo=0.15*abs(fract(lastra+0.5)-0.5);',
  '  float fuga=(1.0-smoothstep(0.0008-px*0.5,0.0008+px*0.5,bordo))*min(1.0,0.0016/px);',
  '  vec2 pM=vec2(qC.x+0.56*qC.y,qC.y-0.31*qC.x)*vec2(23.0,32.0)+vec2(7.7,2.4)*floor(lastra)+rosa*9.3;',
  '  float fineM=1.0-smoothstep(0.004,0.023,fwC);',
  '  float grana=0.0; if(fineM>0.0){ grana=(ptN(pM*4.3)-0.5+0.38*(ptN(pM*13.8)-0.5)*fineM)*fineM; }',
  '  float vena=ptN(pM+vec2(0.53,-0.46)*grana)-0.5;',
  '  float ramo=ptN(vec2(pM.y,-pM.x)*1.6+vena*0.55+5.1)-0.5;',
  '  float larga=1.0-smoothstep(0.008,0.039,fwC);',
  '  float scura=(1.0-smoothstep(0.008,0.068,abs(vena+0.12*grana)))*larga;',
  '  float filo=(1.0-smoothstep(0.005,0.043,abs(ramo+0.1*grana)))*fineM;',
  '  vec3 fondo=vec3(1.0)+(0.09+0.43*rosa)*(vena+0.4*ramo)+grana*0.14;',
  '  vec3 pietra=mix(fondo,vec3(0.240,0.200,0.420),max(scura*0.68,filo*0.34));',      // 19 dicembre 2026, sera: vena del pavonazzetto più viola (era 0,276 0,200 0,367: al sole caldo tirava al bruno)
  '  if(rosa>0.5) pietra=mix(mix(fondo,vec3(0.470,0.400,0.450),scura*0.50),vec3(1.988,2.341,2.183),filo*0.7);',      // portasanta: macchia scura più grigia e più leggera (era 0,512 0,298 0,357 a 0,69: la fascia veniva rosa salmone; nelle fotografie guardate è grigio rosata)
  '  diffuseColor.rgb*=mix(vec3(1.0),pietra*(1.0-0.46*fuga),vicC); vicC=0.0;',
  '}else '].join(String.fromCharCode(10));
/* I pavimenti dei Fori (21 dicembre 2026, giro dei Fori; fonti al §2 di src/testi/dossier/pavimenti-fori.md). Sui piani orizzontali coi tipi da 0,29 a 0,47 (B.lt; in JS il tipo vale 0
   come ogni tipo sotto 0,5) le lastre sono disegnate qui invece dei conci, nel riferimento della voce (vLoc.xz, unità di 10 m):
   0,30 marmo bianco in griglia, lastre di 1,20 x 2,35 m col lato lungo lungo x (foro di Traiano, Packer);
   0,33 marmo bianco in griglia, 1,13 x 1,86 m col lato lungo lungo x (foro di Augusto, Kockel; la stessa misura, scelta nostra, nel cortile della colonna e fra Augusto e Traiano);
   0,36 travertino a lastre disuguali, a pezze di circa 6 m con i corsi ora per un verso ora per l'altro (piazza del Foro Romano, Giuliani e Verduchi; via fra Traiano e i Mercati);
   0,40 travertino a corsi regolari lungo z, paralleli ai portici (foro di Cesare: «ben connessi … con tessitura regolare», LTUR II);
   0,43 marmo bianco in griglia, 1,20 x 2,35 m col lato lungo lungo x (foro di Nerva: misura presa da Traiano, scelta nostra).
   Giunti sottili (marmo 0,5 cm, travertino 1 cm per parte) che spariscono sotto un pixel; tono lastra per lastra che si spegne quando la lastra è di pochi pixel (niente moiré da
   100-300 m); poche lastre di marmo più grigie con una vena. Nessuna trama né uniforme nuova: solo conti nel frammento del materiale già compilato. */
var PAV_T=[      // 21 dicembre 2026, seconda mano: tutto il conto solo dove la lastra è più di un pixel (fwP<0,05: dall'alto non si calcola nulla), numeri a caso senza seno, e sui telefoni (PAV_LIEVE) niente pezze né vene
  'if(vTipo>0.285 && vTipo<0.475 && vFascia<0.5 && abs(vNor.y)>0.7){ vec2 qP=vLoc.xz; float fwP=max(fwidth(qP.x),fwidth(qP.y))+0.00001;',
  '#ifdef PAV_LIEVE',
  ' if(fwP<0.025){',
  '#else',
  ' if(fwP<0.05 || (fwP<0.35 && min(fwidth(qP.x),fwidth(qP.y))<0.02)){',      // 27 dicembre 2026: da terra i giunti che corrono verso l'orizzonte si leggono anche lontano (prima la piazza oltre i 30 m era una nebbia chiara); li disegna solo DEGRADO, altrove il conto non cambia un pixel
  '#endif',
  '  float trP=step(0.345,vTipo)*step(vTipo,0.415); vec2 sP=vec2(0.235,0.12); float pzP=0.0; vec2 rP=qP; vec2 hqP;',
  '  if(vTipo>0.315 && vTipo<0.345) sP=vec2(0.186,0.113);',
  '#ifndef PAV_LIEVE',
  '  if(vTipo>0.345 && vTipo<0.385){ hqP=fract(floor(qP/0.62)*vec2(0.1031,0.103)); hqP+=dot(hqP,hqP.yx+33.33); pzP=0.01+0.98*fract((hqP.x+hqP.y)*hqP.x); rP=pzP>0.5?qP:vec2(qP.y,-qP.x); float jP=floor(rP.y/0.13); float aP=fract(jP*0.1031+pzP*7.13); aP=fract(aP*(aP+33.33)*2.0); sP=vec2(0.13+0.07*aP,0.13); rP.x+=fract(aP*17.31+0.13)*sP.x; }',
  '#else',
  '  if(vTipo>0.345 && vTipo<0.385){ sP=vec2(0.17,0.13); rP=vec2(qP.x+0.37*sP.x*floor(qP.y/sP.y),qP.y); }',      // sui telefoni il travertino del Foro Romano a corsi sfalsati, senza pezze
  '#endif',
  '  if(vTipo>0.385 && vTipo<0.415){ sP=vec2(0.155,0.105); rP=vec2(qP.y+0.5*sP.x*floor(qP.x/sP.y),qP.x); }',
  '  vec2 gP=rP/sP; vec2 cellP=floor(gP); vec2 fP=abs(fract(gP)-0.5); float dJ=min((0.5-fP.x)*sP.x,(0.5-fP.y)*sP.y);',
  '#ifndef PAV_LIEVE',
  '  if(pzP>0.0){ vec2 bP=abs(fract(qP/0.62)-0.5); dJ=min(dJ,(0.5-max(bP.x,bP.y))*0.62); }',      // a pezze: anche il bordo della pezza è un giunto
  '#endif',
  '  float jwP=mix(0.0005,0.001,trP); float giP=(1.0-smoothstep(jwP-fwP*0.5,jwP+fwP*0.5,dJ))*min(1.0,2.0*jwP/fwP)*(1.0-smoothstep(0.004,0.012,fwP));',
  '  hqP=fract((cellP+pzP*13.0)*vec2(0.1031,0.103)); hqP+=dot(hqP,hqP.yx+33.33); float h1P=fract((hqP.x+hqP.y)*hqP.x), h2P=fract(h1P*41.7+0.71), luP=1.0-smoothstep(0.012,0.05,fwP); pvH=h1P; vec2 qjP=(0.5-fP)*sP; vec2 wjP=fwidth(qP)+0.0001; if((pzP>0.0 && pzP<=0.5) || (vTipo>0.385 && vTipo<0.415)) wjP=wjP.yx; vec2 rjP=(1.0-smoothstep(vec2(0.013),vec2(0.017)+wjP,qjP))*min(vec2(1.0),vec2(0.032)/wjP); pvQ=rjP.x>rjP.y?vec2(qjP.x,wjP.x):vec2(qjP.y,wjP.y); pvW=fwP;',      // pv*: la lastra, per il pavimento lasciato (DEGRADO, 26 dicembre 2026)
  '  vec3 toP=vec3(1.0+mix(0.06,0.16,trP)*(h1P-0.5));',
  '#ifndef PAV_LIEVE',
  '  if(trP<0.5){ toP*=mix(vec3(1.0),vec3(0.86,0.875,0.9),step(0.93,h2P)); if(fwP<0.006){ float veP=abs(fract((rP.x*0.6+rP.y*1.3)/sP.x*0.7+h1P*3.0)-0.5); toP*=1.0-0.12*step(0.8,h1P)*(1.0-smoothstep(0.0,0.035,veP))*(1.0-smoothstep(0.002,0.006,fwP)); } }',      // marmo: una lastra su quindici più grigia, una su cinque con una vena (solo da vicino)
  '  else',
  '#endif',
  '  toP*=mix(vec3(1.0),vec3(0.9,0.89,0.86),step(0.88,h2P)*trP);',      // travertino: qualche lastra più scura, un rappezzo
  '#ifdef PAV_TRAMA',
  '  vec2 gxP=dFdx(qP)*4.16667; vec2 gyP=dFdy(qP)*4.16667; vec2 uvP=vec2(rP.x,rP.y)*4.16667+vec2(h1P,h2P); if(pzP>0.0 && pzP<=0.5){ gxP=vec2(gxP.y,-gxP.x); gyP=vec2(gyP.y,-gyP.x); } else if(vTipo>0.385 && vTipo<0.415){ gxP=gxP.yx; gyP=gyP.yx; }',      // 22 dicembre 2026, notte (l'utente, sulla piazza: «Non è che mi pare proprio perfetta qui...»): la trama della pietra anche sui pavimenti, una finestra diversa per lastra; le derivate seguono il verso della pezza
  '  float viP=1.0-smoothstep(0.004,0.014,fwP); vec4 tP=vec4(0.5); float poP=0.0; if(viP>0.0){ tP=textureGrad(tPietra,uvP,gxP,gyP); if(trP>0.0){ vec4 lP=textureGrad(tPietra,uvP,gxP*6.0+vec2(0.012,0.0),gyP*6.0+vec2(0.0,0.012)); poP=-0.5*smoothstep(0.09,0.26,lP.r-tP.r); } } vec4 mP=vec4(0.5); if(fwP<0.05) mP=textureGrad(tPietra,qP*0.31+vec2(0.37,0.11),gxP*0.0744,gyP*0.0744);',      // mP: la stessa trama stirata a 32 m, per lo sporco e il calpestio a chiazze larghe
  '  float scP=clamp((0.0045*(0.35+1.3*tP.b)-dJ)*260.0,0.0,1.0)*viP;',      // spigoli scheggiati e consumati: bordo irregolare di 1-5 cm attorno al giunto
  '  float deP=(1.0-smoothstep(0.0,0.016,dJ))*viP;',      // terra e unto che si raccolgono verso i giunti, su circa 15 cm
  '  float cavP=mix(0.25,1.0,trP);',
  '  toP*=1.0+trP*0.24*(h2P-0.5)+(1.0-trP)*0.07*(h2P-0.5);',
  '  float grP=viP*mix(0.55*(tP.g-0.5)+0.12*(tP.b-0.5),0.8*poP+0.07*(tP.b-0.5),trP);',      // la lastra è posata sul letto della pietra: si vedono i pori (poP: la trama meno la sua sfumatura), non le bande, che la facevano sembrare un'asse di legno
  '  float spP=(1.0-smoothstep(0.03,0.05,fwP))*(0.34*(mP.b-0.5)+0.22*(mP.g-0.5));',
  '  diffuseColor.rgb*=(1.0+grP)*(1.0+spP)*(1.0-cavP*0.2*deP)*mix(vec3(1.0),vec3(0.80,0.765,0.70),scP*mix(0.5,1.0,trP));',
  '  pieH=viP*(cavP*(poP*0.0011-scP*0.0005)-0.0008*(1.0-smoothstep(jwP*0.6,jwP*2.2+fwP,dJ))*(1.0-smoothstep(0.0008,0.0024,fwP))); pieT=0.05*viP*vec2(h1P-0.5,h2P-0.5); pieM=(1.0-scP)*mix(0.9,0.45,trP)*viP;',      // rilievo: pori, spigolo tondo, lastre appena inclinate; lucido da calpestio
  '#endif',
  '  diffuseColor.rgb*=mix(vec3(1.0),toP,luP)*(1.0-mix(0.3,0.5,trP)*giP);',
  ' }',
  '} else '].join(String.fromCharCode(10));
/* La trama della pietra (22 dicembre 2026, notte): una sola trama ripetibile 512 x 512 (256 sui telefoni), disegnata all'apertura, con mipmap. Ripete ogni 2,4 m; ogni concio ne prende
   una finestra diversa (sfalsata a caso, a volte capovolta), sicché due blocchi vicini non sono uguali. Canali: r travertino (letto a bande di 4-11 cm, laminazioni, pori allungati
   nel verso del letto, più fitti nelle bande scure), g marmo (vena morbida e nuvole), b grana fine comune e usura, a colature verticali. Tutti con media 0,5: il colore medio
   non cambia. Sostituisce nel ramo «vicino» dei conci lo sfondo liscio; l'altezza (r, il giunto e lo smusso) piega la normale come FOGLIE_N. Le mipmap spengono il dettaglio con la
   distanza. Il letto, i pori e le colature sono resa su fotografie (src/prove/notte/pietra.md); lo smusso degli spigoli e le colature lievi anche prima del 400 sono ipotesi (da dire nel piede). */
var SPEGNI=(location.search.match(/[?&]spegni=([a-z,]*)/)||[0,''])[1];      // solo per le prove di costo: ?spegni=conci,patina,degrado toglie un blocco dello shader
var PIE_ON=!!RM.VESTE && !RM.pietraPrima && !/[?&]trama=0/.test(location.search);
var PIE_D=PIE_ON?'uniform sampler2D tPietra; float pieH=0.0; float pieM=0.0; vec2 pieT=vec2(0.0);':'';
var PIE_A=PIE_ON?' vec2 uvT0=qC*4.16667; vec2 gxT=dFdx(uvT0); vec2 gyT=dFdy(uvT0);':'';
var PIE_B=PIE_ON?[
  '    float brC=vColor.b/max(vColor.r,0.001); float stC=step(0.62,brC)*(1.0-mtC)*step(0.2,vColor.r); float sPi=stC*smoothstep(0.2,0.6,vicC); if(sPi>0.0){ float mmC=stC*smoothstep(0.86,0.92,brC); float mtT=stC-mmC;',
  '    vec2 hC=vec2(fract(sin(dot(floor(gC),vec2(269.5,183.3)))*43758.5453),fract(sin(dot(floor(gC),vec2(113.5,271.9)))*43758.5453));',
  '    vec2 uvT=uvT0+hC; vec2 gxx=gxT; vec2 gyy=gyT; if(abs(vFila)>0.5 && mmC>0.5){ uvT=uvT.yx; gxx=gxx.yx; gyy=gyy.yx; }',      // sulle colonne la vena corre lungo il fusto
  '    vec4 tT=textureGrad(tPietra,uvT,gxx,gyy);',
  '    diffuseColor.rgb*=1.0+sPi*(mtT*(0.42*(tT.r-0.5)-0.4*smoothstep(0.34,0.2,tT.r)+0.12*(tT.b-0.5))+mmC*(mix(mix(0.36,0.85,min(1.0,uPatina*vPatI)),0.5,step(0.5,abs(vFila)))*(tT.g-0.5)+0.12*(tT.b-0.5)));',
  '    float dsC=0.35+0.65*min(1.0,uPatina*vPatI); diffuseColor.rgb*=1.0+sPi*step(abs(vNor.y),0.7)*dsC*0.5*(tT.a-0.5)*(1.0-0.5*mmC-0.25*mmC*(1.0-min(1.0,uPatina*vPatI)));',      // colature: lievi anche prima del 400 (ipotesi), piene con la patina
  '    float bvC=smoothstep(jC*0.6,max(jC*3.2,jC*0.6+fwC*1.6),dG); pieH=sPi*(mtT*(tT.r-0.5)*0.0013+(mtT+0.45*mmC)*(bvC-1.0)*0.00032+mmC*(tT.g-0.5)*0.0004); pieM=mmC; }'].join(String.fromCharCode(10)):'';
var PIE_N=PIE_ON?'if(abs(pieT.x)+abs(pieT.y)>0.0) normal=normalize(normal-(viewMatrix*vec4(pieT.x,0.0,pieT.y,0.0)).xyz); float pxH=dFdx(pieH); float pyH=dFdy(pieH); vec3 psx=dFdx(-vViewPosition); vec3 psy=dFdy(-vViewPosition); if(abs(pxH)+abs(pyH)>0.0){ vec3 pr1=cross(psy,normal); vec3 pr2=cross(normal,psx); float pdt=dot(psx,pr1)*faceDirection; vec3 pg=sign(pdt)*(pxH*pr1+pyH*pr2); float pgL=length(pg); float pgM=0.26*abs(pdt); if(pgL>pgM) pg*=pgM/pgL; normal=normalize(abs(pdt)*normal-pg); }':'';
var PIE_R=PIE_ON?'roughnessFactor=mix(roughnessFactor,0.64,pieM*0.9*(1.0-min(1.0,uPatina*vPatI)));':'';      // il marmo nuovo ha un filo di lucido
var CONCI_T=[PIETRE_T,PAV_T,      // le pietre colorate per prime: PAV_T finisce con «else» e si attacca alla riga dei conci
  '',
  'if(vTipo<0.477 && vFascia<0.5 && psK<0.5){ vec3 anC=abs(vNor); vec2 qC=anC.y>0.7?vLoc.xz:vec2(anC.x>anC.z?vLoc.z:vLoc.x,vLoc.y);'+PIE_A,
  '  float rbC=vColor.g/max(vColor.r,0.001), bbC=vColor.b/max(vColor.r,0.001); float mtC=step(0.5,rbC)*step(rbC,0.7)*step(0.29,bbC)*step(bbC,0.4)*step(anC.y,0.7);'+(RM.pietraPrima?'':' diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.02*dot(diffuseColor.rgb,vec3(0.3,0.59,0.11))),0.12*mtC);'),      // 21 dicembre 2026: i muri di mattoni un poco meno carichi (croma a schermo sotto 35, come nelle fotografie). Il mattone (colori lineari: g/r 0,55-0,64, b/r 0,33-0,39; il granito rosso ha b/r 0,415 e resta pietra)
  /* 24 dicembre 2026 (Curia, Sant'Adriano): lo stucco che cade a zone e lascia vedere i mattoni (tipi 0,041 e 0,032, B.lt). Hülsen 1905: nel Cinquecento ne restavano «molti avanzi»; quanto e dove è schema: più al piede, per
     l'umidità, e sotto la cornice, meno sulla fronte. Dentro la lacuna il muro diventa mattone (mtC) e prende filari, malta e ricorsi come gli altri muri; l'orlo di sopra fa ombra. laM: 1 dove lo stucco manca; la patina lì tratta il muro da mattone (il colore del vertice è ancora quello chiaro dello stucco, e prima le lacune diventavano grigie come la pietra vecchia) */
  '#define LAN(q) (0.5*ptN((q)*vec2(2.3,3.1))+0.27*ptN((q)*vec2(7.3,9.1)+3.1)+0.15*ptN((q)*vec2(23.0,29.0)+7.7)+0.08*ptN((q)*vec2(71.0,83.0)+1.3))',
  '  if(vTipo>0.027 && vTipo<0.045 && anC.y<0.7){ float dLa=step(vTipo,0.036); float frL=step(0.7,vNor.z); vec2 qL=qC+vec2(dot(vNor,vec3(3.7,0.0,1.3)),0.0);',
  '    float sLa=0.375+0.035*dLa-0.055*frL+(0.13+0.05*dLa)*(1.0-0.5*frL)*smoothstep(0.75,0.15,vLoc.y)+0.09*smoothstep(1.9,2.27,vLoc.y); float nLa=LAN(qL);',
  '    if(nLa<sLa){ float suL=step(sLa,LAN(qL+vec2(0.0,0.005))); float gmL=ptN(qC*vec2(33.0,41.0)+5.0); float arL=1.0-smoothstep(0.022,0.03,sLa-nLa+0.026*(ptN(qC*vec2(13.0,17.0)+9.0)-0.5)); arL=max(arL,smoothstep(0.66,0.7,0.6*ptN(qC*vec2(5.0,7.0)+21.0)+0.4*gmL)); mtC=1.0-step(0.5,arL); laM=1.0; vec3 maL=vec3(0.158,0.09,0.056)*(0.62+0.5*ptN(qC*vec2(1.7,9.0)+2.0)+0.34*ptN(qC*vec2(47.0,170.0)+6.0)); diffuseColor.rgb=mix(maL,vec3(0.40,0.355,0.285)*(0.68+0.5*gmL),step(0.5,arL))*(1.0-0.5*suL); }',
  '    else { float tnL=ptN(qL*vec2(3.1,2.3)+11.0); diffuseColor.rgb*=mix(vec3(0.94,0.92,0.88),vec3(0.8,0.765,0.69),smoothstep(0.35,0.75,tnL)*(0.5+0.5*dLa))*(1.0-0.24*smoothstep(sLa+0.09,sLa,nLa)-0.12*dLa*smoothstep(0.9,0.2,vLoc.y)); } }',
  '  vec2 sC=mix(vec2(0.36,0.18)*CK*(1.0-0.51667*step(0.1,vTipo)-0.33333*step(0.025,vTipo)*step(vTipo,0.075)),vec2(0.03,0.0058),mtC);',      // 19 dicembre 2026 (giro della Curia): le facce col tipo 0,05 (lo stucco della Curia, B.lt=.05) hanno blocchi di 0,8 x 0,4 m: 30 per filare sulla fronte di 24,4 m (Giovanni Colonna, in Lanciani 1883 p. 20); l'altezza non è letta, resta la proporzione di 2 a 1; il concio o il mattone, in unità (10 m); 13 dicembre 2026 (vuoti, passo 5g): le facce col tipo 0,2 (B.lt=.2, oggi solo il lato sud del recinto dell'area Capitolina) hanno i conci a 0,4833 della misura: filari di 0,29 m e blocchi di 0,58 m coi conci di 1,2 x 0,6 (Mazzei 2019, scheda 65E); il tipo 0,2 vale 0 dappertutto (vTipo<0,5; Math.round in JS)
  '  vec2 fwD=vec2(fwidth(qC.x),fwidth(qC.y))*0.18/sC.y; float fwC=mix(max(fwD.x,fwD.y),fwD.y,max(mtC,step(anC.y,0.7))); float vrC=max(mtC,1.0-smoothstep(0.024,0.1,fwD.x)); float vicC=(1.0-smoothstep(mix(0.012,0.03,mtC),mix(0.03+0.02*vrC,0.06,mtC),fwC))*KF;',
  /* 22 dicembre 2026 (rassegna dei voti): i muri intonacati (P.intonaco: g/r 0,81, b/r 0,51 in luce lineare) erano disegnati a conci squadrati come la pietra. Un muro intonacato non ha giunti, salvo lo stucco a finti blocchi delle terme e della basilica di Massenzio (Platner e Ashby; B.finti, FINTI in js/monumenti.js, tipo 0,015): ora solo macchie larghe e una grana leggera (disegno nostro) */
  '  float inC=step(abs(rbC-0.8125),0.02)*step(abs(bbC-0.51),0.022)*step(vTipo,0.01)*step(anC.y,0.7); if(inC>0.5){ vicC=0.0; if(uPatQ>0.75){ float fwI=max(fwidth(qC.x),fwidth(qC.y)); diffuseColor.rgb*=1.0+0.13*(ptN(qC*vec2(2.3,3.1)+4.1)-0.5)*(1.0-smoothstep(0.06,0.16,fwI))+0.09*(ptN(qC*vec2(11.0,15.0)+9.3)-0.5)*(1.0-smoothstep(0.012,0.035,fwI))+0.07*(ptN(qC*vec2(70.0,64.0)+2.7)-0.5)*(1.0-smoothstep(0.002,0.006,fwI)); } }',      // pieno sopra i 15 pixel per filare, niente sotto i 3,6; i filari di mattoni (righe quasi orizzontali) contano solo il passo in verticale, pieni sopra i 6 pixel e spenti sotto i 3
  PIE_ON?'  if(mtC>0.5){ vec2 mvA=vec2(0.62,0.95); vec4 mrA=textureGrad(tPietra,uvT0*0.24*mvA+0.13,gxT*0.24*mvA,gyT*0.24*mvA); float mrP=0.4+0.6*min(1.0,uPatina*vPatI); diffuseColor.rgb*=1.0+mrP*(0.42*(mrA.b-0.5)+0.12*(mrA.r-0.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)))*vec3(1.1,1.0,0.86),0.55*mrP*smoothstep(0.52,0.66,mrA.g)); }':'',      // 22 dicembre 2026, notte: la muratura di mattoni a mezza distanza (60-300 m): fasce di filari di tono diverso, larghe da mezzo metro a tre metri, e rappezzi più grigi; prima un bruno liscio. Media invariata; resa
  RM.pietraPrima?'':'    if(vTipo>0.045 && vTipo<0.055 && uPatQ>0.75 && anC.y<0.7){ float s1=ptN(vec2(qC.x*0.55+3.1,qC.y*0.35)); float s2=ptN(vec2(qC.x*11.0,qC.y*0.9+5.7)); float fS=1.0-smoothstep(0.024,0.064,fwidth(qC.x)); diffuseColor.rgb*=1.0+0.13*(s1-0.5)-(0.07+0.07*min(1.0,uPatina*vPatI))*fS*smoothstep(0.55,0.9,s2)*smoothstep(0.25,0.7,s1+0.2); }',      // stucco dei finti blocchi (Curia, terme): larghe differenze di tono e colature sottili, che un intonaco all'aperto ha sempre (26 dicembre 2026: strette meno di un metro e più leggere finché l'edificio è in uso; larghe 2,3 m da lontano sembravano tende)
  '  if(vicC>0.0){ vec2 gC=qC/sC; gC.x*=1.0-0.5*mtC*step(mod(floor(gC.y),18.0),0.5); gC.x+=mix(0.5*floor(gC.y),fract(sin(floor(gC.y)*78.233)*43758.5453),mtC); if(abs(vFila)>0.5 && mtC<0.5) gC=vec2(floor(abs(vFila))+0.5,0.5); vec2 fC=abs(fract(gC)-0.5);',
  '    vec2 dGv=(0.5-fC)*sC*0.18/sC.y; float dG=min(dGv.x+(1.0-vrC),dGv.y); float jC=mix(0.006,0.03,mtC);',      // distanza dal giunto, in diciottesimi del filare; il giunto (metà): 2 cm fra i conci, 0,7 cm fra i mattoni
  '    float cgP=min(1.0,uPatina*vPatI)*(1.0-mtC)*(1.0-step(0.5,abs(vFila)));',      // non sulle colonne (vFila): un fusto non ha giunti verticali, e coi giunti aperti sembrava fatto di mattoncini (correzione della sessione principale, 6 dicembre 2026)
  '    #ifdef TONE_MAPPING',
  '    cgP*=floor(toneMappingExposure/8.0)/64.0;',      // solo di giorno: notte e interno dell'800 restano come prima
  '    #else',
  '    cgP=0.0;',
  '    #endif',
  '    float cgA=step(fract(sin(dot(floor(gC),vec2(269.5,183.3)))*43758.5453),0.16*cgP); jC*=1.0+cgP*(0.2+1.0*cgA);',      // giro 4b bis: col tempo gli spigoli dei conci si consumano e i giunti si aprono (fotografie del teatro di Marcello e dell'arco di Costantino, nelle fonti); in un concio su sei, nell'800, il giunto attorno è una fessura larga
  '    float giunto; if(mtC>0.5) giunto=(1.0-smoothstep(jC-fwC*0.5,jC+fwC*0.5,dG))*min(1.0,2.0*jC/fwC); else { float jS=jC*(1.0+0.6*step(0.025,vTipo)*step(vTipo,0.075)); vec2 fwJ=max(vec2(fwD.x,fwC),vec2(0.00001)); vec2 gJ=(1.0-smoothstep(vec2(jS)-fwJ*0.5,vec2(jS)+fwJ*0.5,dGv))*min(vec2(1.0),2.0*jS/fwJ); giunto=max(gJ.x*vrC,gJ.y); }',      // 23 dicembre 2026: i giunti in piedi e quelli distesi si spengono ognuno col proprio passo. Prima bastava guardare una parete di sbieco (il passo in orizzontale si stringe) perché tutta la trama dei conci sparisse di colpo e il muro restasse una lastra liscia
      // sfumato su un pixel e alleggerito quando è più sottile di un pixel: prima era largo un pixel fisso e tremolava (24 novembre 2026)
  '    if(vTipo>0.025 && vTipo<0.075){ MARMO giunto*=2.15-1.05*(1.0-smoothstep(0.003,0.02,fwC)); }',      // 26 dicembre 2026: da vicino più tenue (la riga era quasi nera sotto le volte); stucco della Curia (tipo 0,05): stessa maglia di conci, giunto più largo (1,6 volte, sopra) e marcato
  '    float tono=fract(sin(dot(floor(gC),vec2(127.1,311.7)))*43758.5453)-0.5; if(mtC<0.5) tono=mix(0.6*(fract(sin(floor(gC.y)*61.7)*43758.5453)-0.5),tono,vrC);',      // di sbieco resta il tono del filare

  '    float lisC=(1.0-mtC)*smoothstep(0.86,0.92,bbC)*(1.0-min(1.0,uPatina*vPatI));',      // 26 dicembre 2026: il marmo in uso è levigato e i conci sono quasi dello stesso tono; prima ogni blocco aveva il suo e una parete di marmo sembrava muratura rustica. Col tempo le differenze tornano
  /* 27 dicembre 2026: i blocchi di tufo non sono tutti uguali (Foro di Augusto, mura Serviane nelle fotografie: gialli, grigi, bruni uno accanto all'altro, qualcuno mangiato). Prima un muro di tufo rotto era un piano bruno a quadretti */
  '    float tuC=step(0.7,rbC)*step(rbC,0.805)*step(0.36,bbC)*step(bbC,0.66)*(1.0-mtC)*(1.0-step(0.5,abs(vFila)))*min(1.0,0.35+uPatina*vPatI); if(tuC>0.0){ float h3C=fract(sin(dot(floor(gC),vec2(53.7,197.3)))*43758.5453); diffuseColor.rgb*=mix(vec3(1.0),h3C<0.38?vec3(1.10,1.02,0.84):h3C<0.72?vec3(0.93,0.97,1.06):vec3(1.04,0.93,0.84),tuC*vicC*0.8*vrC); }',
  PIE_B,
  '    diffuseColor.rgb*=1.0+vicC*(mix(0.13,'+(RM.pietraPrima?'0.14':'0.24')+',mtC)*(1.0-0.6*lisC)*(1.0+1.5*tuC)*tono+(mix(-0.2+0.08*lisC,0.3,mtC)-cgP*(0.04+0.11*cgA))*giunto); }',      // fra i mattoni la malta è più chiara
  /* 22 dicembre 2026, notte: i ricorsi di bipedali (src/testi/dossier/muri-di-mattone.md). Da Domiziano in poi la cortina è attraversata, ogni 16-18 filari, da un filare di mattoni quadrati di due piedi (59 cm), spessi 4-5 cm e
     di norma giallo chiaro (Van Deman, AJA 16, 1912, pp. 387-432; Middleton 1892: ogni 3-5 piedi, per tutto lo spessore del muro). Qui uno ogni 18 filari, 1,04 m. Più leggeri sui muri di riuso e più in vista dove il tempo ha
     lavato la scialbatura: resa. Il tipo 0,02 (B.lt=.02) li toglie ai muri più antichi di Domiziano. */
  '  float laQ=max(fwidth(qC.x),fwidth(qC.y)); if(mtC>0.5 && laQ<0.0295 && abs(vTipo-0.02)>0.003){ float yBi=qC.y/0.1044; float fBi=max(fwidth(yBi),0.0001); float dBi=abs(fract(yBi+0.4722)-0.5); float lBi=(1.0-smoothstep(0.0278-fBi*0.5,0.0278+fBi*0.5,dBi))*min(1.0,0.0556/fBi)*(1.0-smoothstep(0.1,0.28,fBi));',
  '    lBi*=0.62+0.7*(fract(sin(dot(floor(vec2(qC.x/0.059,yBi+0.4722)),vec2(63.7,179.3)))*43758.5453)-0.5); diffuseColor.rgb=mix(diffuseColor.rgb,dot(diffuseColor.rgb,vec3(0.3,0.59,0.11))*vec3(1.62,1.32,0.86),0.8*lBi); }',
  /* 23 dicembre 2026, notte: le buche pontaie, i fori quadrati dei ponteggi, a file regolari e aperte nei muri di Massenzio (fotografia guardata, src/testi/dossier/muri-di-mattone.md, punto 5). Passo 1,7 x 1,04 m,
     lato 11 cm e posto sopra il ricorso: IPOTESI. Si vedono dove il muro ha perso la finitura (uPatina): in età imperiale quasi niente, negli anni tardi sì. */
  '  if(mtC>0.5 && laQ<0.0295 && abs(vTipo-0.02)>0.003){ vec2 buP=vec2(qC.x/0.17,qC.y/0.1044+0.3); vec2 buI=floor(buP); float buR=fract(sin(dot(buI,vec2(91.7,213.1)))*43758.5453); float buF=laQ;',
  '    vec2 buQ=(fract(buP)-vec2(0.5+0.3*(buR-0.5),0.5))*vec2(0.17,0.1044); float buD=max(abs(buQ.x),abs(buQ.y)); float buM=(1.0-smoothstep(0.0055-buF*0.5,0.0055+buF*0.5,buD))*min(1.0,0.011/buF)*(1.0-smoothstep(0.012,0.03,buF))*step(0.28,fract(buR*17.3));',
  '    diffuseColor.rgb*=1.0-(0.12+0.66*min(1.0,uPatina*vPatI))*buM*(0.8+0.2*step(0.0,buQ.y)); }',
  '  if(mtC>0.5 && uPatQ>0.75){ float f2C=max(fwidth(qC.x),fwidth(qC.y)); float v2C=KF*(1.0-0.6*vicC); float m1C=ptN(qC*vec2(7.0,15.0)+3.7)-0.5; float m2C=(ptN(qC*vec2(27.0,96.0)+9.1)-0.5)*(1.0-smoothstep(0.004,0.012,f2C)); float m0C=ptN(qC*vec2(1.7,1.1)+6.3)-0.5;',      // 26 dicembre 2026: macchie dall'orlo mosso (partite di mattoni, umido, riprese) e righe orizzontali di pochi filari al posto dei rettangoli di 80 x 35 cm, che da mezza distanza sembravano grandi blocchi      // il mattone a mezza distanza: macchie di 80 x 35 cm di mattoni di tinta diversa (partite e recuperi), dove i filari non si vedono più
  '    diffuseColor.rgb*=1.0+v2C*(0.26*m1C+0.34*m2C+0.24*m0C); float gmC=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); diffuseColor.rgb=mix(diffuseColor.rgb,gmC*vec3(1.14,0.98,0.8),v2C*0.5*smoothstep(-0.05,0.3,m1C+0.5*m0C)); } }',
  /* il calcestruzzo a vista delle rovine (tipo 0,4835, js/rovine.js): strati di 12 cm di scaglie di tufo, mattone e selce nella malta chiara; si spegne quando una scaglia vale meno di due pixel. Disegno: schema */
  "else if(vTipo>0.4825 && vTipo<0.4845){ vec3 anN=abs(vNor); vec2 qN=anN.y>0.75?vLoc.xz:vec2(anN.x>anN.z?vLoc.z:vLoc.x,vLoc.y); float fwN=max(fwidth(qN.x),fwidth(qN.y)); qN.y+=0.0035*sin(qN.x*31.0)+0.002*sin(qN.x*83.0+1.3); vec2 sN=vec2(0.0185,0.0122); float rN=floor(qN.y/sN.y); vec2 uN=vec2(qN.x/sN.x+fract(sin(rN*91.7)*437.5),qN.y/sN.y); vec2 cN=vec2(floor(uN.x),rN); float h1N=fract(sin(dot(cN,vec2(127.1,311.7)))*43758.5453); float h2N=fract(h1N*37.3+0.17);",
  "  vec2 dN=(fract(uN)-vec2(0.5+0.12*(h1N-0.5),0.5+0.14*(h2N-0.5)))/vec2(0.30+0.17*h2N,0.27+0.15*h1N); float eN=length(dN)+0.16*(h1N-0.5); float kN=1.0-smoothstep(0.003,0.0095,fwN); float aN=max(0.16,fwN*60.0); float stN=1.0-smoothstep(1.0-aN,1.0+aN,eN);",
  "  vec3 tN=h2N<0.42?vec3(0.92,0.84,0.66):h2N<0.66?vec3(0.98,0.70,0.52):h2N<0.86?vec3(0.72,0.68,0.62):vec3(1.12,1.07,0.98); float gN=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); vec3 mN=diffuseColor.rgb*(1.0-0.42*kN*smoothstep(0.75,1.05,eN)*(1.0-smoothstep(1.05,1.6,eN))); diffuseColor.rgb=mix(mN,gN*tN*(0.86+0.5*h1N),stN*kN*0.85);",
  "  float bN=ptN(vec2(qN.x*1.3+2.1,qN.y*7.0)), lN=ptN(qN*vec2(5.0,9.0)+4.7); diffuseColor.rgb*=0.80+0.26*bN+0.20*lN; }",
  RM.pietraPrima?'':'else if(vTipo>0.477 && vTipo<0.485 && uPatQ>0.75){ float fwA=max(fwidth(vLoc.x),fwidth(vLoc.z)); diffuseColor.rgb*=1.0+0.2*(ptN(vLoc.xz*2.1+3.3)-0.5)*(1.0-smoothstep(0.08,0.2,fwA))+0.16*(ptN(vLoc.xz*vec2(13.0,17.0)+7.7)-0.5)*(1.0-smoothstep(0.01,0.03,fwA)); if(vColor.r>vColor.b*1.6 && vNor.y>-0.1){ vec2 wK=vLoc.xz+vLoc.yy*vec2(0.63,-0.47); float k1=0.55*ptN(wK*0.62+1.3)+0.45*ptN(wK*1.9+8.1); float k2=ptN(wK*7.3+2.2); float mK=smoothstep(0.38,0.72,k1+0.16*(k2-0.5)*(1.0-smoothstep(0.03,0.09,fwA))); float gK=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); diffuseColor.rgb=mix(diffuseColor.rgb*1.05,mix(diffuseColor.rgb,vec3(1.0,0.97,0.9)*gK,0.55)*0.72,mK); } }'+      // 26 dicembre 2026: il cocciopesto di volte e terrazze sta all'aperto: chiazze scure di pioggia e licheni larghe 5-15 m (schema), prima un piano liscio di un colore solo

  'else if(vTipo>1.5 && vTipo<2.5 && uPatQ>0.75 && vColor.r>vColor.b*1.08 && (vNor.y>0.8 || (vNor.y>0.15 && vColor.b>0.45*vColor.r && vColor.g<1.08*vColor.r))){ float fwE=max(fwidth(vLoc.x),fwidth(vLoc.z)); if(fwE<0.12){ vec2 vE=vLoc.xz+(vNor.y>0.8?vec2(0.0):vLoc.yy*vec2(0.7,-0.6)); float e1=ptN(vE*3.1+1.7), e2=ptN(vE*vec2(19.0,23.0)+5.1), e3=ptN(vE*vec2(71.0,67.0)+2.3); float k2=1.0-smoothstep(0.01,0.035,fwE), k3=1.0-smoothstep(0.003,0.011,fwE); diffuseColor.rgb*=1.0+0.24*(e1-0.5)*(1.0-smoothstep(0.05,0.12,fwE))+0.24*(e2-0.5)*k2+0.34*(e3-0.5)*k3-0.22*k3*smoothstep(0.72,0.84,e3)*step(0.5,e2); } }'].join(      // la sabbia (tipo 0,48): macchie larghe circa 5 m e orme di 60-80 cm, che si spengono da lontano; solo da «media» in su. Disegno nostro
String.fromCharCode(10));
var CONCI=CONCI_T.replace('MARMO','').replace(/CK/g,'0.3333').replace(/KF/g,'1.0');
/* Tegole e coppi (giro 4a, 6 dicembre 2026). Prima le coperture (tipo 1: coppi, bronzo, oro) erano un colore pieno: da vicino un tetto era una lastra liscia.
   Ora da vicino si leggono le file del tetto romano: la tegola piana larga circa mezzo metro, il coppo che copre il giunto fra due tegole (un terzo del passo),
   la gola d'ombra accanto al coppo e, ogni 55 cm lungo la falda, l'orlo della tegola di sopra; un poco di differenza di tono fra una tegola e l'altra.
   Il coppo è tondo: più chiaro sul dorso, più scuro sui fianchi (nel colore; una prima versione piegava la normale, ma allungava troppo la compilazione degli shader).
   Misure a occhio su fotografie di tetti di coppi e tegole (scelta di resa, detta nelle fonti del giro). Sulle falde piane le file seguono la pendenza; sulle cupole
   (la normale cambia da un pixel all'altro) seguono gli anelli e gli spicchi: 160 file attorno e 60 corsi per un quarto di giro. Sfuma con la distanza (fwidth),
   come i conci: quando un passo scende sotto i nove pixel cala, sotto i quattro resta il colore di prima, così da lontano non sfarfalla.
   I piani orizzontali e le facce verticali non cambiano. rmMet: quanto la copertura è di metallo (bronzo, oro), per TEGOLE_M. */
/* Tetti da lontano (giro 4b, 6 dicembre 2026; riserva 701). Sotto la soglia delle file il tetto tornava un colore pieno, e di un arancio molto più saturo dei tetti veri:
   dalla mezza distanza e dall'alto le coperture dei monumenti erano lastre arancioni lisce accanto alle case, che hanno la loro trama. Ora (1) la tinta dei coppi è più spenta e
   più bruna, verso quella misurata su sei fotografie di tetti di Roma (Wikimedia Commons, elenco e misure nel file delle fonti: saturazione 0,37-0,51 contro 0,75 di prima);
   (2) su falde e cupole restano tre scale di macchie di tono, larghe circa 18, 6 e 2 metri (partite di coppi diverse, sporco, licheni), e strisce lungo la pendenza larghe un
   metro e mezzo e lunghe otto (colature, file rifatte); ogni scala si spegne quando il suo passo scende sotto i tre-quattro pixel, così da lontano non brulica; sulle cupole le
   macchie seguono spicchi e anelli; (3) col tempo (la dose della patina del tetto) le macchie crescono e si velano di licheni; sul bronzo e sull'oro le stesse macchie, più
   leggere, sono ossidazioni brune e verdastre. Gronda e colmo non si fanno: lo shader non sa dove finisce la falda. Misure e tinte sono una resa (scelta nostra, detta nelle fonti).
   Ai gradini: «bassa» e «telefono» solo la tinta (sul telefono le macchie costavano quasi un millesimo per fotogramma nel Foro dell'800); da «media» macchie e file. */
/* 26 dicembre 2026: le file di coppi restano disegnate anche da lontano. Prima si spegnevano tutte insieme quando il corso, di scorcio, scendeva sotto i quattro pixel, e il tetto di un tempio a cento metri era un foglio arancione (scarto di
   tono 2 su 255, contro 26 dei tetti delle case accanto). Ora coppi e corsi sono integrali esatti sulla larghezza del pixel (TGC, come le colonne lontane), ognuno col suo passo: sfumano da sé nel tono medio, che resta lo stesso a ogni
   distanza, e le colature lungo la falda sono più marcate. La tinta media scende verso quella delle case. Resa nostra */
var TEGOLE_T=[
  'float rmMet=0.0;',
  'if(vTipo>0.5 && vTipo<1.5 && vFascia<0.5){ float tgM=smoothstep(0.4,0.5,vColor.g/max(vColor.r,0.001)); rmMet=tgM;',
  '  vec3 tgC0=diffuseColor.rgb; float tgL0=dot(tgC0,vec3(0.3,0.59,0.11)); diffuseColor.rgb=mix(tgC0,mix(vec3(tgL0),tgC0,mix(0.5,0.6,tgM))*mix(vec3(0.74,0.7,0.66),vec3(0.66,0.6,0.52),tgM),1.0-0.55*tgM*smoothstep(0.32,0.42,tgL0));',      // giro delle basiliche civili (6 dicembre 2026): il bronzo delle coperture più bruno e spento (prima 0,82 e 0,86 0,84 0,8: da lontano un giallo senapa pieno, «di plastica»); il bronzo all'aria scurisce in pochi anni: resa, non misura; l'oro (più chiaro) no      // il coppo meno arancione e più bruno (in luce lineare: da 0,43 0,12 0,05 a 0,29 0,11 0,08); il bronzo un poco più spento (all'aria scurisce in pochi anni); l'oro (più chiaro) no
  '  if(uPatQ>0.75){',      // «bassa» e «telefono»: solo la tinta (sul banco da telefono la trama costava quasi un millesimo nel Foro dell'800: tre coppie alternate, 6 dicembre 2026)
  '  vec3 tgN=normalize(vNor); vec3 tgF=fwidth(vNor); float tgK=step(0.002,tgF.x+tgF.y+tgF.z); vec3 tgH=normalize(vec3(-tgN.z,0.0,tgN.x)+vec3(0.0001,0.0,0.0));',
  '  vec2 tgQ=tgK>0.5?vec2(atan(tgN.z,tgN.x)*25.5,asin(clamp(tgN.y,-1.0,1.0))*38.0):vec2(dot(vLoc,tgH)/0.05,dot(vLoc,cross(tgN,tgH))/0.055);',      // cupola: spicchi e anelli; falda piana: passo di 50 cm attraverso, corso di 55 cm lungo la pendenza
  '  vec2 tgD=fwidth(tgQ); float tgW=max(tgD.x,tgD.y); float tgP=min(1.0,((uPatTetto>=0.0)?uPatTetto:uPatina)*vPatI);',      // tgW: passi per pixel; tgP: quanto è vecchio il tetto (la dose della patina: zero fino al 400)
  '  float tg1=1.0-smoothstep(0.17,0.25,tgW/36.0); float tg2=1.0-smoothstep(0.17,0.25,tgW/12.0); float tg3=1.0-smoothstep(0.17,0.25,tgW/4.0); float tgS=1.0-smoothstep(0.17,0.25,tgD.x/3.0);',      // ogni scala piena sopra i sei pixel per passo, niente sotto i quattro (con quattro e tre la prova a mezzo grado saliva di un punto sul Foro a 100 m)
  '  float tgA=tg1>0.0?ptN(tgQ/36.0+3.7):0.5; float tgB=tg2>0.0?ptN(tgQ/vec2(6.0,24.0)+8.1):0.5; float tgE=tg3>0.0?ptN(tgQ/4.0+1.3):0.5; float tgR=tgS>0.0?ptN(vec2(tgQ.x/3.0,tgQ.y/16.0)+5.9):0.5;',
  '  float tgR2=tgD.x<0.34?(ptN(vec2(tgQ.x/1.35,tgQ.y/13.0)+2.3)-0.5)*(1.0-smoothstep(0.2,0.34,tgD.x)):0.0; float tgU=(1.0+0.25*tgM)*(0.7*tg1*(tgA-0.5)+0.8*tg2*(tgB-0.5)+0.4*tg3*(tgE-0.5));',      // giro delle basiliche civili (6 dicembre 2026): sul metallo le macchie più forti (prima 0,7 volte quelle dei coppi, ora 1,25) e l'ossido verde-grigio anche sul bronzo nuovo (0,25 in più qui sotto), perché da 100-300 m il bronzo dell'Ulpia era un giallo pieno; tinta del bronzo 0,6 di colore (prima 0,72). Solo dal gradino «media» in su, tranne la tinta: al gradino «telefono» nessun costo in più
  '  diffuseColor.rgb*=1.0+(0.17+0.1*tgP+0.14*tgM)*tgU+(0.34*tgS*(tgR-0.5)+0.3*tgR2)*(1.0-0.45*tgM);',      // macchie larghe e strisce lungo la falda
  '  float tgO=smoothstep(0.3,1.1,0.5+0.6*tg1*(tgA-0.5)+0.45*tg2*(tgB-0.5)+0.5*tg3*(tgE-0.5))*(0.16+0.35*tgM+0.3*tgP); float tgLu=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11));',      // dove le macchie sono più vecchie: licheni sui coppi, ossido sul metallo; crescono coi secoli
  '  diffuseColor.rgb=mix(diffuseColor.rgb,tgLu*mix(vec3(1.06,0.98,0.8),vec3(0.72,0.86,0.66),tgM),0.55*tgO);',
  '  if(uPatQ>0.75){',      // uPatQ: ai gradini «bassa» e «telefono» niente file di tegole né macchie del mattone (sul banco da telefono costavano quasi 1 ms nella veduta del Foro); il riflesso del bronzo resta
  '  float tgV=(1.0-smoothstep(0.15,0.3,tgW))*step(0.06,abs(tgN.y))*step(abs(tgN.y),mix(1.1,0.995,tgK));',      // pieno sopra i nove pixel per passo, niente sotto i quattro (con 5 e 2 la prova a mezzo grado mostrava archi di moiré)
  '#define TGC(x,w,a,b) (((floor((x)+0.5*(w))-floor((x)-0.5*(w)))*((b)-(a))+clamp(fract((x)+0.5*(w))-(a),0.0,(b)-(a))-clamp(fract((x)-0.5*(w))-(a),0.0,(b)-(a)))/(w))',
  '  float tgX=fract(tgQ.x)-0.5, tgAa=abs(tgX); float tgI=1.0-smoothstep(0.15,0.15+tgW,tgAa); float tgZ=step(0.06,abs(tgN.y))*step(abs(tgN.y),mix(1.1,0.995,tgK));',      // il coppo, al centro del passo; tgZ: solo le falde
  '  float wXt=clamp(tgD.x,0.02,2.0), wYt=clamp(tgD.y,0.02,2.0);',
  '  float tgCx=0.2*TGC(tgQ.x,wXt,0.35,0.5)-0.06*TGC(tgQ.x,wXt,0.5,0.65)-0.43*TGC(tgQ.x,wXt,0.65,0.8)-0.17*TGC(tgQ.x,wXt,0.22,0.35); tgCx=mix(-0.066,tgCx,1.0-smoothstep(0.5,0.85,wXt));',      // il dorso in luce, il fianco in ombra, la gola accanto al coppo; oltre 1,2 pixel per passo solo la media
  '  float tgCy=-0.32*TGC(tgQ.y,wYt,0.0,0.1); tgCy=mix(-0.032,tgCy,1.0-smoothstep(0.5,0.85,wYt));',      // l'ombra sotto l'orlo della tegola di sopra
  '  float tgT=fract(sin(dot(floor(tgQ),vec2(127.1,311.7)))*43758.5453)-0.5;',
  '  diffuseColor.rgb*=1.0+tgZ*(1.0-0.55*tgK)*(1.0-0.45*tgM)*(tgV*(0.34+0.22*tgP)*tgT+tgCx+tgCy*(1.0+tgCx)*(1.0-0.4*tgV*tgI)-0.3*tgV*tgI*tgX*tgX/0.0225);'+(PIE_ON?' pieH=tgV*(1.0-tgM)*(1.0-tgK)*(0.0042*tgI*sqrt(max(0.0,1.0-tgX*tgX/0.0225))+0.0014*fract(tgQ.y)*-1.0);':'')+' } } }'].join(String.fromCharCode(10));      // il coppo: +12% sul dorso, -18% sui fianchi
/* Il bronzo delle coperture (TEGOLE_M, solo nei monumenti): un poco di metallo e meno ruvido, così il sole ci fa un riflesso che si sposta con chi guarda invece di un giallo
   pieno; il metallo si spegne col piombo (uPiombo) e col bronzo brunito dall'abbandono (uVerde). Scelta di resa. */
var TEGOLE_M='if(rmMet>0.0){ float tgMm=rmMet*(1.0-uPiombo)*(1.0-0.7*min(1.0,uVerde*1.5)); metalnessFactor=0.22*tgMm; roughnessFactor=mix(roughnessFactor,0.76,tgMm); }';      // 0,22 e 0,76 (prima 0,35 e 0,62: a luce radente il tetto di San Pietro faceva una striscia quasi bianca, come plastica)
/* colonne o fascia (si veda in testa): dichiarazioni, decodifica del tipo nel vertice, scelta e colore nel frammento */
var LOD_VD=['attribute float tipo; attribute float fila; uniform vec3 uOcchio; uniform float uPxDis; varying float vScK;','varying float vTipo; varying vec3 vLoc; varying vec3 vNor; varying float vFascia; varying float vLodR; varying float vWf; varying float vFila; varying vec3 vMondo;'].join(String.fromCharCode(10));
var LOD_V=['float tq=floor(tipo/10.0+0.0001); float tr=tipo-tq*10.0; vFascia=step(4.5,tr); vTipo=tr-5.0*vFascia;',
  'float tw=floor(tq/1000.0+0.0001); vLodR=(tq-tw*1000.0)*0.001; vWf=tw*0.01; vFila=fila; vLoc=position; vNor=normal;',
  '#if defined(USE_INSTANCING) && defined(RM_PATI) && !defined(RM_PAT_MURA)','vLoc.xz*=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));','#endif',      // 26 dicembre 2026: le chiese minori (js/nuclei.js) sono una maglia larga 1 ingrandita: senza la scala mattoni, tegole e fori delle transenne si allungavano come assi di legno
  'vec4 mwL=vec4(transformed,1.0);','#ifdef USE_INSTANCING','mwL=instanceMatrix*mwL;','#endif','vMondo=(modelMatrix*mwL).xyz;',
  '#if defined(STANDARD) && !defined(FLAT_SHADED) && defined(USE_COLOR)','if(tipo>0.4875 && tipo<0.4925){ float scK=1.0-smoothstep(2.6,5.5,0.019*uPxDis/max(0.5,length(vMondo-uOcchio)));',      // le scanalature (tmScanal in js/monumenti.js): 0,019 è il passo di una gola; da 5,5 a 2,6 pixel la normale torna quella del fusto e la tinta la media delle quattro facce
  '  float scT=tipo<0.4905?(0.489-tipo)*1000.0*scK:0.0; float scC=cos(scT); float scS=sin(scT); vNormal=normalize(normalMatrix*vec3(normal.x*scC-normal.z*scS,normal.y,normal.x*scS+normal.z*scC));',
  '  vColor.rgb*=mix(1.0,tipo>0.4915?0.843:tipo>0.4905?1.171:1.004,scK); }','#endif',
  'vScK=0.0; if(fila>0.05 && fila<0.45){ float pSc=step(0.28,fila); float dSc=fila-0.1-0.2*pSc; vScK=min(1.0,1.05*(1.0-smoothstep(3.0,6.0,0.02*uPxDis/max(0.5,length(vMondo-uOcchio))))); if(dSc>0.0){ float kSc=min(1.0,1.05*(1.0-smoothstep(3.0,6.0,dSc*uPxDis/max(0.5,length(vMondo-uOcchio)))));',      // le scale da lontano (parte 0 bis, B.quadS): il vertice sale sul piano dei cigli quando l'alzata scende sotto i sei pixel (il passo del gradino, alzata più pedata, sotto i dieci circa); sotto i tre e un po' sopra è tutto su (un'alzata quasi chiusa lasciava puntini a griglia)
  '  vWf=pSc; kSc*=dSc+0.002*pSc; transformed.y+=kSc; vec4 mwS=vec4(0.0,kSc,0.0,0.0);','#ifdef USE_INSTANCING','  mwS=instanceMatrix*mwS;','#endif','  vMondo+=(modelMatrix*mwS).xyz; } }'].join(String.fromCharCode(10));      // 2 cm in più: il bordo alzato copre di poco la pedata dopo (con lo stesso punto calcolato in due modi restavano fessure di un pixel, puntini a griglia)
var LOD_FD='varying float vScK; varying float vTipo; varying vec3 vLoc; varying vec3 vNor; varying float vFascia; varying float vLodR; varying float vWf; varying float vFila; varying vec3 vMondo; uniform vec3 uOcchio; uniform float uPxScala; uniform float uSogliaCol; float faQ=1.0; float pvH=-1.0;  float pvW=1.0; vec2 pvQ=vec2(1.0); float pvS=0.0;';
var LOD_SCEGLI='if(vLodR>0.0){ float dpxL=2.0*vLodR*uPxScala/max(0.5,length(vMondo-uOcchio)); if((dpxL<uSogliaCol)!=(vFascia>0.5)) discard; }';
var LOD_SCEGLI_SE=['#ifdef RM_LOD',LOD_SCEGLI,'if(vFila<-0.5) discard;','#endif'].join(String.fromCharCode(10));      // fuori dai monumenti i rocchi non si vedono mai      // fuori dai monumenti la scelta si compila solo nei materiali che portano fasce (C.maglia): un «discard» nello shader toglie alla scheda il test di profondità anticipato
/* la fascia: quanta parte del pixel cade su una colonna (integrale della fila di impulsi su una finestra larga un pixel); fra le colonne c'è l'ombra del portico */
var LOD_COLORE=['if(vFascia>0.5){ float xs=vFila+0.5; float fwL=max(fwidth(xs),0.0001); float a0=xs-fwL*0.5; float a1=xs+fwL*0.5; float mz=0.5-vWf*0.5;',
  '  float F0=floor(a0)*vWf+clamp(fract(a0)-mz,0.0,vWf); float F1=floor(a1)*vWf+clamp(fract(a1)-mz,0.0,vWf);',
  '  faQ=clamp((F1-F0)/fwL,0.0,1.0); diffuseColor.rgb*=mix(0.45,1.0,faQ); }'].join(String.fromCharCode(10));
var LOD_OMBRA='if(vFascia>0.5 && abs(fract(vFila+0.5)-0.5)>vWf*0.5) discard;';      // nell'ombra la fascia lascia passare la luce fra le colonne
function lodUniformi(sh){ var U=RM.vistaU; sh.uniforms.uOcchio=U.uOcchio; sh.uniforms.uPxScala=U.uPxScala; sh.uniforms.uSogliaCol=U.uSogliaCol; sh.uniforms.uPxDis=U.uPxDis; }
/* PATINA (27 novembre 2026; l'utente: «Anche il bianco ha poco senso durante la rovina?»). Fino a qui una cosa in uso restava bianca come nel 235 anche nell'800: il degrado
   (COLORA, DEGRADO) parte solo quando il monumento esce dall'uso, e ponti, isola, mura e chiese non ci passano nemmeno. Ora marmo, travertino, intonaco, tufo e mattone invecchiano
   con gli anni anche se l'edificio è in uso: solo la superficie, niente crepe né crolli (quelli restano a RM.rovina). La pietra chiara ingiallisce o ingrigisce (secondo il posto),
   si scurisce un poco; sui muri colature scure verticali (da vicino a strisce, da lontano un velo medio, così non brulicano); i piani e le cime grigi di licheni; muschio sui muri
   rivolti a nord; al piede dei monumenti sporco e umido (piede); dove la pietra sta nel fiume, fino a quattro metri sopra il pelo dell'acqua del modello, scura e verdastra.
   Quanto: uPatina (per materiale) per vPatI (per istanza, dove il materiale ha il segno RM_PATI e la geometria l'attributo aPatina: mura e chiese, che hanno anni diversi
   da un'istanza all'altra). È la «dose» di RM.patinaAnno accumulata dall'anno in cui la cosa è fatta, uguale per tutti; scende solo nell'anno di un restauro che una fonte letta
   attesta (RESTAURI in js/monumenti.js; i restauri delle mura in js/mura.js). Secondo giro (27 novembre 2026): un ramo per mattone, tufo e pietre scure (ptM: più grigi e scuri,
   colature più nere), piani rivolti in su più scuri e un tetto di chiarezza per la pietra invecchiata; sulle mura (RM_PAT_MURA) colature dai merli, piede umido, verde sulle creste.
   Con il valore a zero (tutti gli anni fino al 400) lo shader salta il ramo: il 235 e il 300 restano identici. Da lontano (oltre 1,2 km dall'occhio) la patina cala di sei decimi,
   perché nella veduta d'insieme dei secoli tardi la luce delle moli (MOLE) e della veduta (RM.veduta) non torni un tappeto bruno. Varia da un edificio all'altro con due rumori
   del posto (80 e 250 m). Tinte, quantità e ritmo sono una resa, detta nel piede: nessuna fonte letta descrive il colore delle pietre di Roma nei secoli. RM_PAT_ERBA (solo il piano
   dell'isola Tiberina e le case lasciate) aggiunge l'erba fra le pietre dei piani. Costo: quattro o cinque rumori a due dimensioni per pixel, solo dove la patina c'è. */
var PAT_VD=['#ifdef RM_PATI','attribute float aPatina;','#endif','varying float vPatI;'].join(String.fromCharCode(10));
var PAT_V=['#ifdef RM_PATI','vPatI=aPatina;','#else','vPatI=1.0;','#endif'].join(String.fromCharCode(10));
/* uPatQ: RM.degradoQ (0 «bassa», 0,5 «telefono», 1 da «media»): sotto «media» niente colature, muschio né verde sulle creste (costo misurato da vicino nell'800, secondo giro) */
var PAT_FD=['uniform float uPatina; uniform float uPatTetto; uniform float uPatQ; varying float vPatI; float laM=0.0;','float ptH(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5453); }',
  'float ptN(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(ptH(i),ptH(i+vec2(1.0,0.0)),f.x),mix(ptH(i+vec2(0.0,1.0)),ptH(i+vec2(1.0,1.0)),f.x),f.y); }'].join(String.fromCharCode(10));
function patina(o){ o=o||{}; return [
  '{ float ptP=((vTipo>0.5&&uPatTetto>=0.0)?uPatTetto:uPatina)*vPatI;',      // terzo giro (27 novembre 2026): i coppi hanno la loro dose (uPatTetto, RM.patinaTetto in js/monumenti.js): un tetto rifatto riparte pulito anche se i muri no; -1: come i muri
  o.riduci?'  float ptP0=ptP; ptP*=1.0-0.45*clamp(uVerde*1.5+uRovina*2.0+uIntonaco,0.0,1.0);':'  float ptP0=ptP;',      // ptP0: la dose intera (giro 4b bis, per il grigio della pietra lasciata a sé, ptVe)      // sui monumenti già segnati dal degrado la patina si aggiunge di meno: non si somma fino al nero
  'if(ptP>0.001 && vTipo<1.5){',
  '  float ptDay=0.0;',      // giro 4b bis: le correzioni di questo giro valgono solo di giorno (il numero nascosto nell'esposizione, si veda tonoOmbre in js/base.js): la notte e la penombra dell'interno dell'800 restano come prima
  '  #ifdef TONE_MAPPING',
  '  ptDay=floor(toneMappingExposure/8.0)/64.0;',
  '  #endif',
  '  vec3 ptNw=(gl_FrontFacing?1.0:-1.0)*normalize(vNormal)*mat3(viewMatrix); float ptSu=clamp(ptNw.y,0.0,1.0); float ptNord=smoothstep(0.0,0.8,-ptNw.z)*(1.0-ptSu);',      // la normale nel mondo, dal lato che si vede; z va a sud
  '  float ptSo=0.6;',
  '  #if NUM_DIR_LIGHTS > 0',
  '  ptSo=smoothstep(0.05,0.4,dot((gl_FrontFacing?1.0:-1.0)*normalize(vNormal),directionalLights[0].direction));',      // terzo giro: 1 sulle facce rivolte al sole, 0 su quelle nella loro ombra (la sola luce direzionale è il sole, js/base.js)
  '  #endif',
  '  float ptL=mix('+LUCE_PIETRA+',0.3,laM); float ptM=(1.0-smoothstep(0.4,0.56,ptL))*step(vTipo,0.5); { vec2 ptR=vColor.gb/max(vColor.r,0.001); ptM*=1.0-0.55*smoothstep(0.7,0.75,ptR.x)*smoothstep(0.46,0.52,ptR.y)*(1.0-smoothstep(0.62,0.7,ptR.y))*(1.0-laM); }',      // ptM: i muri scuri (mattone, tufo, peperino, granito), che hanno un ramo loro (secondo giro, 27 novembre 2026: prima cambiavano poco)
  '  float ptK=mix(0.35+0.65*smoothstep(0.35,0.75,ptL),0.85,ptM);',      // la pietra chiara più del mattone; il mattone ora quasi quanto lei, ma a modo suo (più grigio, più scuro, colature nere)
  '  if(vTipo>0.5) ptK*=0.7*(1.0-smoothstep(0.4,0.5,vColor.g/max(vColor.r,0.001)));',      // i coppi meno (terzo giro: 0,7, prima 0,45, perché un tetto vecchio si stacchi da uno rifatto), il metallo (bronzo, oro) no: lo brunisce DEGRADO quando l'edificio è lasciato
  '  float ptA=0.5; float ptB=0.5; float ptV=0.5; if(uPatQ>0.75){ ptA=ptN(vMondo.xz*0.13+7.1); ptB=ptN(vMondo.xz*0.041+2.3); if(ptSu>0.0) ptV=ptN(vMondo.xz*2.3+vMondo.y); }',      // da un edificio all'altro: quanta patina (80 m) e se ingiallisce o ingrigisce (250 m); ptV la grana dei piani. Sotto «media» un rumore solo
  '  float ptQ=clamp(ptP*ptK*(1.0-0.6*smoothstep(120.0,400.0,length(vViewPosition)))*(0.65+0.7*ptA),0.0,1.2);',
  '  vec3 ptC=diffuseColor.rgb; float ptLum=dot(ptC,vec3(0.3,0.59,0.11));',
  '  vec3 ptT=mix(ptLum*0.8*mix('+(RM.pietraPrima?'vec3(1.04,0.92,0.72)':'vec3(0.99,0.93,0.84)')+',vec3(0.92,0.92,0.88),ptB),ptLum*0.74*vec3(0.92,0.91,0.9),ptM);',      // la pietra chiara ingiallisce o ingrigisce; mattone e tufo perdono il rosso e si fanno grigi
  '  ptC=mix(ptC,ptT,mix(0.6,0.55,ptM)*min(1.0,ptQ)); ptC*=1.0-mix(0.04,0.4,ptSo)*ptQ;',      // terzo giro: nell'ombra si scurisce meno (la curva dei toni, ACES, porta gli scuri quasi al nero), al sole di più (lì li schiaccia verso il bianco)
  '  ptC=mix(ptC,ptC*vec3(1.2,1.0,0.76),0.75*(1.0-ptSo)*min(1.0,ptQ)*(1.0-0.6*ptM));',      // la pietra vecchia nell'ombra: grigio scuro caldo, non grigio freddo (la luce del cielo, azzurra, lo raffredda)      // e si scuriscono: il marmo bianco al sole arriva a circa due terzi della luce di prima
  '  #ifdef RM_PAT_MURA',
  '  float ptAl=0.55+0.9*smoothstep(0.35,0.95,vLoc.y);',      // le mura (vLoc.y: 0 al piede, 1 sotto i merli): le colature nere partono dai merli e dal cammino di ronda e scendono schiarendo
  '  #else',
  '  float ptAl=1.0;',
  '  #endif',
  '  if(ptSu<0.5 && uPatQ>0.75){ vec3 ptAn=abs(vNor); float ptX=ptAn.x>ptAn.z?vMondo.z:vMondo.x; float ptKs=1.0-smoothstep(0.012,0.05,fwidth(ptX)+fwidth(vMondo.y));',      // colature: strisce di circa un metro, lunghe dieci; si spengono sotto i tre pixel
  '    float ptS=0.34; if(ptKs>0.0) ptS=mix(0.34,smoothstep(0.42,0.95,0.6*ptN(vec2(ptX*9.0,vMondo.y*0.7+ptX*0.3))+0.4*ptN(vec2(ptX*31.0+1.7,vMondo.y*1.9)))*(0.7+0.7*ptN(vec2(ptX*17.0,vMondo.y*6.0+3.0)))*smoothstep(0.2,0.75,ptN(vec2(ptX*2.1+5.0,vMondo.y*1.6))),ptKs);',
  '    ptC*=1.0-min(0.8,(0.45+0.2*ptM)*ptAl)*ptQ*ptS*mix(0.35,1.0,ptSo); }',      // sul mattone più nere
  o.riduci?'  float ptVe=smoothstep(0.55,1.0,mix(ptP,ptP0,uPulito*ptDay))*smoothstep('+GRIGIO_S+',ptL)*step(vTipo,0.5);':'  float ptVe=smoothstep(0.55,1.0,ptP)*smoothstep('+GRIGIO_S+',ptL)*step(vTipo,0.5);',      // giro 4b bis (riserva 711): sui monumenti ripuliti al ritorno in uso (uPulito, RIUSO in js/monumenti.js: erba e muschio tolti, nessun restauro letto) il grigio prende la dose intera; prima la riduzione per il degrado rimasto lo spegneva e Antonino e Faustina restava bianco nell'800      // giro 4b (6 dicembre 2026, riserva della rassegna «marmi nuovi nell'800»): la pietra chiara rimasta in piedi senza cura per secoli (archi, piramide, colonne) prendeva solo la patina e restava chiara accanto alle rovine, che hanno anche la tinta dello stato e il degrado; ora dal 630 circa (dose oltre 0,55), piena nell'800, si fa grigia a chiazze, più scura in ombra (croste dove la pioggia non lava). Sui monumenti già segnati dal degrado ptP è ridotta (riduci) e qui arriva poco
  '  #ifdef RM_PAT_MURA',
  '  ptVe*=1.0-0.5*ptDay;',      // giro 4b bis (6 dicembre 2026): sulle mura e sulle porte la pietra chiara (i bastioni di marmo di Onorio) ingrigisce la metà; nelle fotografie di porta San Sebastiano di oggi (P. Kunec, CC BY-SA 4.0; Falk2, CC BY-SA 4.0) il marmo dei bastioni al sole è un grigio chiaro (luminanza 167-180) una volta e mezza il mattone accanto (102-129), che nel modello dell'800 era solo 1,2 volte
  '  #endif',
  '  vec3 ptAv=abs(vNor); vec2 ptW=ptSu>0.5?vMondo.xz:vec2(ptAv.x>ptAv.z?vMondo.z:vMondo.x,vMondo.y); float ptWf=fwidth(ptW.x)+fwidth(ptW.y);',      // le coordinate della faccia nel mondo (unità di 10 m), per le chiazze; la derivata fuori dal ramo
  '  if(ptVe>0.0){ float ptG=0.5; if(uPatQ>0.75){ vec2 ptS2=ptSu>0.5?vec2(1.0):vec2(1.9,0.45); ptG=0.55*ptN(ptW*0.8*ptS2+4.4)+0.45*(ptWf<0.1?mix(0.5,ptN(ptW*3.3*ptS2+9.1),1.0-smoothstep(0.05,0.1,ptWf)):0.5); ptG+=0.2*(ptN(ptW*11.0*ptS2+1.3)-0.5)*(1.0-smoothstep(0.012,0.04,ptWf)); }',      // chiazze di una dozzina di metri e di tre (blocco per blocco, come sulla piramide prima del restauro del 2015); le piccole si spengono sotto i tre pixel; sotto «media» una tinta sola
  '    ptC=mix(ptC,dot(ptC,vec3(0.3,0.59,0.11))*vec3(0.92,0.86,0.76)*mix(0.57+0.24*ptG,0.49+0.22*ptG,ptDay),ptVe*mix(mix(0.55,0.7,1.0-ptSo),mix(0.75,0.8,1.0-ptSo),ptDay)); }',      // grigio, più cupo dove le chiazze sono scure e nell'ombra
  (RM.pietraPrima?'':'  ptC=mix(ptC,vec3(dot(ptC,vec3(0.3,0.59,0.11)))*(uPatQ>0.25?mix(vec3(0.98,1.0,1.07),vec3(0.86,1.0,1.22),ptDay*ptSo*step(vColor.b,0.87*vColor.r)):vec3(1.01,1.0,0.97)),0.8*smoothstep(0.15,0.6,ptP0)*step(0.62,vColor.b/max(vColor.r,0.001))*step(vTipo,0.5)*(1.0-laM));')+      // 21 dicembre 2026, chiusura (riserva 1585): sulle sole facce al sole (ptSo) e sul solo travertino (blu su rosso sotto 0,87: il marmo sta a 0,97) un azzurro più forte, che il sole tardo si mangia. 21 dicembre 2026: la pietra chiara lasciata a sé perde il giallo (venti fotografie di travertino invecchiato: croma 3-8, mai sopra 13); il filo d'azzurro compensa la luce tarda, che ingiallisce ancora («bassa» ha un sole più chiaro e non lo prende); blu su rosso oltre 0,62 = travertino e marmo, non intonaci, tufi né mattoni
  '  float ptDu=min(1.0,ptQ)*ptSu;ptC=mix(ptC,dot(ptC,vec3(0.3,0.59,0.11))*vec3(0.98,0.93,0.84),0.45*ptDu);',      // piani, cornici e cime: polvere, licheni grigi e pietra consumata, dove l'acqua non lava
  '  ptC*=1.0-0.55*min(1.0,ptQ)*ptSu*(0.75+0.5*ptV);',      // (secondo giro: prima 0,3, e al sole il piano dei ponti e i basamenti restavano quasi bianchi)
  '  ptC*=1.0-0.32*ptDay*min(1.0,ptQ)*smoothstep(0.35,0.8,-ptNw.y)*step(vTipo,0.5);',      // giro 4b bis: le croste sotto le cornici (le facce di pietra rivolte in giù: soffitti delle cornici, sotto degli architravi), dove la pioggia non lava; misura sulle fotografie dell'arco di Costantino prima del restauro e del tempio di Adriano (nelle fonti): lì il sotto delle cornici è scuro, non nero
  '  float ptCap=min(mix(1.0,0.38,min(1.0,ptQ)*(0.55+0.45*ptSu)),mix(1.0,0.2,min(1.0,ptQ)*ptSo*(1.0-ptSu))); float ptLc=dot(ptC,vec3(0.3,0.59,0.11)); if(ptLc>ptCap) ptC*=ptCap/ptLc;',      // il tetto di chiarezza della pietra invecchiata: più basso sui piani, che il sole sbianca; terzo giro: anche sulle facce verticali al sole (ponte Elio, mausoleo, arco di Tito), che ricevono il doppio della luce dei piani: 0,2 sul colore vale al sole un poco più del piano
  '  if(uPatQ>0.75 && ptNord>0.0) ptC=mix(ptC,ptC*vec3(0.8,0.87,0.72),min(1.0,ptQ)*(0.4+0.2*ptM)*ptNord*smoothstep(0.4,0.7,ptA+0.35*ptN(vMondo.xz*0.9+vMondo.y*0.5)));',      // muschio sui muri a nord, a zone
  '  #ifdef RM_PAT_MURA',
  '  ptC=mix(ptC,ptC*vec3(0.68,0.75,0.6),min(1.0,ptQ)*0.6*(1.0-smoothstep(0.0,0.14+0.1*ptA,vLoc.y))*(1.0-ptSu));',      // al piede delle mura: umido di risalita e muschio
  '  if(ptSu>0.6 && uPatQ>0.75){ float ptCr=smoothstep(0.55,0.95,ptQ)*smoothstep(0.6,0.9,ptSu)*smoothstep(0.38,0.62,ptN(vMondo.xz*0.55+3.3)+0.3*ptA);',      // sulle creste dei tratti mai rifatti (la dose dell'istanza è alta) erba e muschio, a tratti
  '    ptC=mix(ptC,vec3(0.15,0.18,0.075)*(0.8+0.4*ptN(vMondo.xz*2.1+1.7)),0.7*ptCr); }',
  '  #endif',
  o.piede?'  float ptPi=1.0-smoothstep(0.0,0.25+0.2*ptA,vLoc.y); ptC=mix(ptC,ptC*vec3(0.72,0.75,0.66),min(1.0,ptQ)*0.6*ptPi*(1.0-ptSu));':'',      // al piede dei monumenti: sporco e umido di risalita (vLoc: coordinate del monumento, base a zero)
  '  float ptF=0.0; if(vMondo.y<0.031) ptF=1.0-smoothstep(-0.42,-0.05+0.08*(uPatQ>0.75?ptN(vMondo.xz*1.3):0.5),vMondo.y); if(ptF>0.0) ptC=mix(ptC,ptC*vec3(0.5,0.57,0.45),ptF*min(1.0,ptP*1.5)*(1.0-0.5*ptSu));',      // nel fiume: dal pelo dell'acqua (-0,5) a quattro metri sopra, scuro e verdastro, con l'orlo irregolare
  '  #ifdef RM_PAT_ERBA',
  '  if(ptSu>0.8 && vTipo<0.5){ float ptE=1.0-smoothstep(0.02,0.08,fwidth(vMondo.x)+fwidth(vMondo.z)); float ptG=0.6*ptN(vMondo.xz*1.7)+0.4*mix(0.5,ptN(vMondo.xz*7.3),ptE);',      // erba fra le pietre dei piani; la grana fine solo da vicino
  '    ptC=mix(ptC,vec3(0.2,0.23,0.1)*(0.8+0.4*ptA),min(1.0,ptP*1.3)*0.8*smoothstep(0.5-0.15*ptP,0.72,ptG)); }',
  '  #endif',
  '  if(vTipo>0.5){ float ptCo=(1.0-smoothstep(0.4,0.5,vColor.g/max(vColor.r,0.001)))*min(1.0,ptP*(0.75+0.5*ptA))*(1.0-0.5*smoothstep(120.0,400.0,length(vViewPosition)));',      // terzo giro: i coppi vecchi (non il metallo). Prima prendevano un quarto della patina e un tetto rifatto non si distingueva
  '    float ptLi=0.3; if(uPatQ>0.75){ vec3 ptTh=normalize(vec3(-vNor.z,0.0001,vNor.x)); vec2 ptTc=vec2(dot(vLoc,ptTh),dot(vLoc,cross(normalize(vNor),ptTh))); float ptTw=max(fwidth(ptTc.x),fwidth(ptTc.y));',      // 23 dicembre 2026: prima chiazze tonde di qualche metro dall'orlo netto, uguali su tutti i tetti vecchi: la tuta mimetica. Ora coordinate della falda: attraverso e lungo la pendenza
  '      float ptT1=ptN(vec2(ptTc.x*7.0,ptTc.y*0.9)+3.1); float ptT2=0.5, ptT3=0.5; if(ptTw<0.03){ float ptTk=1.0-smoothstep(0.012,0.03,ptTw); ptT2=mix(0.5,ptN(vec2(ptTc.x*20.0,ptTc.y*3.5)+7.7),ptTk); ptT3=mix(0.5,ptN(ptTc*vec2(19.0,17.0)+1.9),ptTk); }',      // colature larghe un metro e mezzo, file di coppi di mezzo metro, coppi più scuri uno per uno; le grane fini si spengono sotto i tre pixel
  '      ptLi=0.12+0.62*smoothstep(0.2,1.0,0.4*ptT1+0.32*ptT2+0.28*ptT3); }',
  '    vec3 ptCv=dot(ptC,vec3(0.3,0.59,0.11))*vec3(1.14,0.8,0.6)*0.7;',      // il coppo vecchio: bruno, spento, più scuro
  '    ptCv=mix(ptCv,vec3(0.2,0.19,0.13)*(0.8+0.4*ptA),0.5*ptLi);',      // licheni grigio-giallastri e annerimento
  '    ptC=mix(ptC,ptCv,0.9*ptCo); }',
  '  diffuseColor.rgb=ptC; } }'].join(String.fromCharCode(10)); }
/* La dose di patina accumulata fino all'anno a (0 fino al 400, 0,25 nel 500, 0,6 nel 650, 1 nell'800, poi piano): una resa. Procopio, scrivendo verso il 550, dice che i Romani
   «preserved the buildings of the city and the most of its adornments» (Guerra gotica IV 22, 6): fino al VI secolo gli edifici erano tenuti, e la patina resta lieve; dopo cresce.
   Una cosa fatta o rifatta nell'anno d prende RM.patinaAnno(a)-RM.patinaAnno(d). */
RM.patinaSpenta=/[?&]patina=0/.test(location.search);      // ?patina=0: niente patina, per le prove (vale anche per mura, chiese, isola: tutti passano di qui)
RM.patinaAnno=function(a){ if(a<=400||RM.patinaSpenta) return 0; if(a<=500){ var t=(a-400)/100; return .25*t*t; } if(a<=650) return .25+.35*(a-500)/150; if(a<=800) return .6+.4*(a-650)/150; return 1+.15*Math.min(1,(a-800)/150); };
RM.patinaMat=[];      // i materiali di pietra con la patina comune (si veda conConci); chi ha userData.patinaPropria la regola da sé
RM.moduli.push(function(anno){ var p=RM.patinaAnno(anno); RM.patinaMat.forEach(function(m){ if(!m.userData.patinaPropria) m.userData.patina.value=p; }); VERDE_P.value=p; });      // VERDE_P: il verde dei ruderi nell'ombra (si veda soloLod)
function lodVertice(sh){ sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>'+String.fromCharCode(10)+LOD_VD+String.fromCharCode(10)+PAT_VD).replace('#include <begin_vertex>','#include <begin_vertex>'+String.fromCharCode(10)+LOD_V+String.fromCharCode(10)+PAT_V);
  sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>'+String.fromCharCode(10)+SCALA_N); }
/* Da lontano la scala è un piano inclinato (parte 0 bis, B.quadS). Dal 25 dicembre 2026 il piano porta la riga di ogni gradino: vWf vale 0 sul ciglio di una pedata e 1 in fondo,
   e l'ultimo 40% del passo è l'alzata dopo, più scura. La riga è l'integrale su un pixel (come le colonne lontane, LOD_COLORE) e si spegne nella tinta media prima che il passo
   scenda a due pixel: niente trama che batte con la griglia. Dove vWf è costante (alzate, ultima pedata) resta la tinta media, quella di prima. */
var SCALA_N=['float scW=max(fwidth(vWf),0.0001);','if(vScK>0.001){ normal=normalize(mix(normal,normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz),vScK)); float scM=0.4;',
  '  if(scW>0.0002 && scW<0.46){ float sc0=vWf-0.5*scW; float sc1=vWf+0.5*scW; float scC=(floor(sc1)*0.4+max(0.0,fract(sc1)-0.6)-floor(sc0)*0.4-max(0.0,fract(sc0)-0.6))/scW; scM=mix(clamp(scC,0.0,1.0),0.4,smoothstep(0.26,0.46,scW)); }',
  '  diffuseColor.rgb*=1.0-0.35*scM*vScK; }'].join(String.fromCharCode(10));      // alzate e pedate prendono la stessa luce, quella della pedata; 0,35 x 0,4 = 0,14, la media con le alzate
var PAT_TETTO_NO={value:-1};      // senza dose propria del tetto: i coppi seguono uPatina
function conConci(mat){
  var A=String.fromCharCode(10), uP={value:0};
  mat.userData.patina=uP; RM.patinaMat.push(mat);
  mat.onBeforeCompile=function(sh){
    lodUniformi(sh); lodVertice(sh); sh.uniforms.uPatina=uP; sh.uniforms.uPatTetto=PAT_TETTO_NO; sh.uniforms.uPatQ=RM.degradoQ; if(PAT_FD3) sh.uniforms.tRum3P=RUM3; if(PIE_ON) sh.uniforms.tPietra=PIE_TEX;      // il rumore già pronto (si veda RUM3, più sotto)
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+(RM.telDef?'#define PAV_LIEVE'+A:(PIE_ON?'#define PAV_TRAMA'+A:''))+LOD_FD+A+PIE_D+A+(PAT_FD3||PAT_FD))
      .replace('#include <color_fragment>',['#include <color_fragment>',LOD_SCEGLI_SE,LOD_COLORE,/conci/.test(SPEGNI)?'':CONCI,TEGOLE_T,/patina/.test(SPEGNI)?'':patina(),SOFFITTO,PIETRA_VC,VANO_T,INFISSI_T(false)].join(A)).replace('#include <lights_fragment_begin>',LUCI_VANO).replace('#include <lights_fragment_end>','#include <lights_fragment_end>'+(/conci/.test(SPEGNI)?'':GRANITO_SOLE)).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+A+PIE_N).replace('#include <lights_physical_fragment>',PIE_R+A+'#include <lights_physical_fragment>');      // tegole e coppi (si veda TEGOLE_T); giro 4b: anche qui i vani bruni con l'ombra dell'imbotte, che non prendono il sole (riserva 699: le fessure delle tombe e delle porte erano nere piene)
  };
  return mat;
}
/* senza conci (barche, alberi, ponteggi): solo la scelta fra colonne e fascia */
/* Il verde dei ruderi nell'ombra (giro 4b bis, 6 dicembre 2026): l'edera, i rovi e i cespugli secchi sui monumenti lasciati (js/monumenti.js, «il verde sui ruderi
   abbandonati») sono fatti con questo materiale; nell'ombra l'edera scendeva al nero (Castori da terra: la metà dei pixel d'edera in ombra sotto 30 di luminanza). Qui, solo per
   quei tre colori, lo stesso pavimento morbido di PIETRA_V (7% della luce, la tinta resta verde scura), solo di giorno e solo dove c'è la patina della città (uVerdeP, zero fino
   al 400: il 300 identico). Resa nostra. Giro 4c (7 dicembre 2026): anche tutto ciò che porta il segno delle foglie (si veda FOGLIE_C, più sotto: alberi, rovi, ciuffi). */
var VERDE_P={value:0};
var VERDE_V=(function(){ var c=[0x3a4f2a,0x4c5a30,0x75744a].map(function(h){ var k=RM.col(h); return 'vec3('+k.r.toFixed(5)+','+k.g.toFixed(5)+','+k.b.toFixed(5)+')'; });      // edera, rovo, secco: i colori di js/monumenti.js
  return ['#ifdef TONE_MAPPING','{ float vdP=min(1.0,uVerdeP*1.6)*floor(toneMappingExposure/8.0)/64.0;',
    '  if(vdP>0.001 && (fgK>0.5 || min(min(distance(vColor,'+c[0]+'),distance(vColor,'+c[1]+')),distance(vColor,'+c[2]+'))<0.004)){ float vdL=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722)); float vdF=0.07*vdP;',
    '    diffuseColor.rgb*=min(3.0,(vdL+vdF*exp(-vdL/vdF))/max(vdL,0.0001)); } }','#endif'].join(String.fromCharCode(10)); })();
/* Le foglie (giro 4c, 7 dicembre 2026; la rassegna dei voti: «alberi a poliedri e cipressi a cono»). Chiome degli alberi, cespugli, edera e rovi portano nell'attributo «tipo»
   il segno 4 (B.lt in js/citta.js e js/monumenti.js). Qui, solo per loro: ciuffi di circa un metro e mezzo (un rumore nel mondo) che schiariscono e scuriscono la chioma, i vuoti
   scuri fra un ciuffo e l'altro, la normale piegata dai ciuffi (rilievo dalle derivate dello schermo, come la mappa di rilievo di three) e una tinta propria per ogni albero
   (dal punto dell'istanza). Da lontano, quando un ciuffo scende sotto i tre o quattro pixel, tutto sfuma nella tinta media: niente brulichio. Le fotografie guardate (pini,
   cipressi, lecci di Roma, in coda a src/testi/vita-roma-fonti.md, «Giro 4c») danno chiome a masse, mai lisce; misure e tinte sono una resa. Nessuna geometria in più. */
var FOGLIE_VD='varying float vAlb;';
var FOGLIE_V=['#ifdef USE_INSTANCING','vAlb=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);','vec4 fgW=instanceMatrix*vec4(transformed,1.0);','#else','vAlb=0.5;','vec4 fgW=vec4(transformed,1.0);','#endif',
  '{ float fgTr=tipo-floor(tipo/10.0+0.0001)*10.0; if(fgTr>4.15 && fgTr<4.35) transformed+=objectNormal*0.15*smoothstep(4.0,22.0,-(modelViewMatrix*fgW).z); }'].join(String.fromCharCode(10));      // giro 4c bis: le masse degli alberi (segno 4,25, js/citta.js) da 40 a 220 m si gonfiano fino a circa un metro e mezzo di sagoma e si fondono: da vicino il cielo fra l'una e l'altra, da lontano una chioma sola, che non brulica (prova a mezzo grado)
var FOGLIE_FD=['varying float vAlb;','float fgH(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }',
  'float fgN(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(fgH(i),fgH(i+vec3(1.0,0.0,0.0)),f.x),mix(fgH(i+vec3(0.0,1.0,0.0)),fgH(i+vec3(1.0,1.0,0.0)),f.x),f.y),mix(mix(fgH(i+vec3(0.0,0.0,1.0)),fgH(i+vec3(1.0,0.0,1.0)),f.x),mix(fgH(i+vec3(0.0,1.0,1.0)),fgH(i+vec3(1.0,1.0,1.0)),f.x),f.y),f.z); }'].join(String.fromCharCode(10));
var FOGLIE_C=['float fgK=step(3.5,vTipo)*step(vTipo,4.5);',      // il segno delle foglie
  'vec3 fgP=vMondo*3.6+vec3(vAlb*31.0,0.0,vAlb*17.0);',      // masse di circa tre metri, sfasate da un albero all'altro
  'float fgTe=step(4.4,vTipo)*step(vTipo,4.46); float fgL=length(fwidth(fgP));',      // 31 dicembre 2026: il segno 4,43 è la terra pestata e smossa dei campi (js/eventi.js): stesso ramo, grana sua, senza vuoti né orli
  'float fgD=1.0-smoothstep(0.07,0.24,length(fwidth(fgP)));',      // quanto una massa è grande sullo schermo: sotto i quattro-dieci pixel si spegne (prova a mezzo grado: con la soglia a due-quattro pixel, da 230 m le masse aggiungevano fino a 3 punti di pixel cambiati)
  'float fgD2=1.0-smoothstep(0.07,0.24,2.6*length(fwidth(fgP)));',      // i ciuffi piccoli (un metro), che si spengono prima
  'float fgD3=1.0-smoothstep(0.07,0.24,10.0*length(fwidth(fgP)));',      // giro 4c bis: «da vicino», entro una ventina di metri (a 1280 punti); a 50 m è già spento, perché la prova a mezzo grado non cresca
  'float fgN0=fgN(fgP); float fgF=fgN(fgP*2.6+9.1); float fgN1=mix(fgN0,0.7*fgN0+0.3*fgF,fgD2);',
  'if(fgTe>0.5){ vec2 fgA=mat2(0.8,0.6,-0.6,0.8)*vMondo.xz; vec2 fgB2=mat2(0.45,-0.893,0.893,0.45)*vMondo.xz; '+(RM.piccolo?'float fgQ1=fgN(vec3(fgA*3.3,1.3))-0.5; float fgQ2=fgN(vec3(fgB2*8.7+1.1*fgQ1,5.1))-0.5; float fgQ3=fgN(vec3(fgA*17.0+0.9*fgQ2,8.3))-0.5; float fgF2=(1.0-smoothstep(0.12,0.42,2.5*fgL)); float fgF3=(1.0-smoothstep(0.12,0.42,4.8*fgL)); fgN1=0.5+0.16*fgQ1+0.26*fgQ2*fgF2+0.34*fgQ3*fgF3; float fgSc=0.0; float fgMa=0.7*fgQ1+0.4*fgQ2*fgF2+0.45*fgQ3*fgF3;':'float fgQ1=fgN(vec3(fgA*2.3+0.7*fgN(vec3(fgB2*1.1,3.7)),1.3))-0.5; float fgQ2=fgN(vec3(fgB2*5.7+0.7*fgQ1,5.1))-0.5; float fgQ3=fgN(vec3(fgA*12.3+1.1*fgQ2,6.6))-0.5; float fgQ4=fgN(vec3(fgB2*27.0,8.3))-0.5; float fgQ5=fgN(vec3(fgA*61.0,2.9))-0.5; float fgF2=(1.0-smoothstep(0.12,0.42,1.6*fgL)); float fgF3=(1.0-smoothstep(0.12,0.42,3.4*fgL)); float fgF4=(1.0-smoothstep(0.12,0.42,7.5*fgL)); fgN1=0.5+0.16*fgQ1+0.34*fgQ2*fgF2+0.42*fgQ3*fgF3+0.5*fgQ4*fgF4+0.5*fgQ5*(1.0-smoothstep(0.12,0.42,17.0*fgL)); float fgSc=smoothstep(0.2,0.34,fgQ3)*fgF3; float fgMa=0.55*fgQ1+0.5*fgQ2*fgF2+0.5*fgQ3*fgF3+0.35*fgQ4*fgF4;')+' float fgLu=dot(diffuseColor.rgb,vec3(0.3,0.6,0.1)); float fgEr=smoothstep(0.82,0.94,diffuseColor.g/max(diffuseColor.r,0.0001)+0.62*fgMa); diffuseColor.rgb=mix(diffuseColor.rgb,fgLu*mix(vec3(1.27,0.935,0.58),vec3(1.0,1.08,0.46),fgEr),0.8)*(1.0-0.22*fgSc*(1.0-fgEr)); }',      // giro 3, 1 gennaio 2027: grana da quattro metri a diciassette centimetri, ogni passo si spegne quando scende sotto i due o tre pixel; e qui, pixel per pixel, si decide se è terra o erba: il colore dei vertici, che hanno un nodo ogni sei metri, da solo dava macchie sfocate verdi e arancioni. Sul telefono tre sole chiamate di rumore
  'float fgDn=mix(fgD,1.0,fgTe); float fgHx=dFdx(fgN1)*fgDn; float fgHy=dFdy(fgN1)*fgDn; vec3 fgSx=dFdx(-vViewPosition); vec3 fgSy=dFdy(-vViewPosition);',      // fuori dal ramo: le derivate vogliono un flusso uguale per tutti i pixel
  'if(fgTe>0.5) diffuseColor.rgb*=0.34+1.32*clamp(fgN1,0.0,1.0); else if(fgK>0.5){ float fgE=1.0-abs(dot(normalize(vNormal),normalize(vViewPosition)));',      // l'orlo della chioma vista: lì i ciuffi si staccano dal cielo (un contorno a frangia, non il poligono)
  '  if(smoothstep(0.3,0.85,fgE)*mix(fgD2,fgD3,0.6)>0.25+0.75*(0.55*fgF+0.45*fgN0)) discard;',      // i ciuffi di un metro sull'orlo; da lontano (ciuffo sotto i quattro pixel) niente buchi, che brulicherebbero; giro 4c bis: le masse separate hanno più orli, e i buchi a mezza distanza sono più deboli (sei decimi seguono fgD3)
  '  diffuseColor.rgb*=mix(vec3(0.9,0.96,0.86),vec3(1.08,1.03,1.12),vAlb);',      // la tinta di ogni albero
  '  float fgB=mix(0.5,fgN1,fgD); diffuseColor.rgb*=0.74-0.14*fgD3+(0.52+0.28*fgD3)*fgB;',      // ciuffi più chiari e più scuri; giro 4c bis: entro una ventina di metri più forti (le masse da vicino sembravano sassi lisci)
  '  diffuseColor.rgb*=1.0-(0.42*fgD+0.2*fgD3)*(1.0-smoothstep(0.1,0.34+0.08*fgD3,fgN1)); }'].join(String.fromCharCode(10));      // i vuoti fra i ciuffi; giro 4c bis: da vicino (entro una ventina di metri: fgD3) più profondi e più larghi, perché la massa non si legga come una superficie liscia
var FOGLIE_N='if(fgK>0.5){ vec3 fgR1=cross(fgSy,normal); vec3 fgR2=cross(normal,fgSx); float fgDt=dot(fgSx,fgR1)*faceDirection; vec3 fgG=sign(fgDt)*mix(0.12+0.1*fgD3,0.007,fgTe)*(fgHx*fgR1+fgHy*fgR2); normal=normalize(abs(fgDt)*normal-fgG); }';      // la normale piegata dai ciuffi (alto un decimo di unità per il valore del rumore; giro 4c bis: da vicino fino a 0,22)
function soloLod(mat){
  var A=String.fromCharCode(10);
  mat.onBeforeCompile=function(sh){
    lodUniformi(sh); lodVertice(sh); sh.uniforms.uVerdeP=VERDE_P;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>'+A+FOGLIE_VD).replace('#include <begin_vertex>','#include <begin_vertex>'+A+FOGLIE_V);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+LOD_FD+A+'uniform float uVerdeP;'+A+FOGLIE_FD).replace('#include <color_fragment>',['#include <color_fragment>',LOD_SCEGLI_SE,LOD_COLORE,FOGLIE_C,VERDE_V].join(A))
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+A+FOGLIE_N);
  };
  return mat;
}
RM.tingi=function(mat,classe){
  var u={value:(RM.sapere.COL[classe]||RM.sapere.COL.C).clone()}, sua=mat.hasOwnProperty('onBeforeCompile'), prima=mat.onBeforeCompile, A=String.fromCharCode(10);
  mat.onBeforeCompile=function(sh,r){
    if(sua) prima.call(mat,sh,r);
    sh.uniforms.uSapQ=RM.sapere.q; sh.uniforms.uSapCol=u;
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+A+SAP_DICH).replace('#include <alphamap_fragment>',SAP_TINTA+A+'#include <alphamap_fragment>');
  };
  mat.customProgramCacheKey=function(){ return 'sapere|'+(sua?prima.toString():''); };      // three riconosce i programmi dal testo di onBeforeCompile: qui è uguale per tutti, quindi si distingue da ciò che avvolge
  mat.userData.sapere=u; return mat;
};
RM.matPietra=function(classe){ var m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0,side:THREE.DoubleSide}); return classe?RM.tingi(conConci(m),classe):soloLod(m); };      // gli edifici (quelli con una classe) mostrano i conci da vicino; barche, alberi e sterpi no
/* Pietra che va in rovina. Lo shader lavora in coordinate locali del monumento:
   la muratura viene troncata sotto una quota che varia in pianta senza salti (rmCrollo; fino al 25 novembre 2026 a celle di sei metri), più bassa quanto più alto è uRovina,
   così i crolli partono dall'alto e non restano pezzi sospesi; le coperture si bucano; la pietra si macchia di muschio. */
var NL=String.fromCharCode(10);
/* Sotto i coppi caduti (25 novembre 2026, l'utente: sotto i coppi mancanti «non si vedono le travi»). Prima il pixel del coppo spariva e si vedeva ciò che stava sotto
   la falda (il piano in cima alla scatola dei muri: un colore piatto). Ora dentro la chiazza dei coppi caduti resta l'orditura di legno del tetto, nel piano della falda:
   sull'orlo i listelli che reggevano i coppi, poi i travicelli lungo la pendenza, poi gli arcarecci lungo il colmo, che reggono più a lungo; nel mezzo delle chiazze
   più vecchie (dC grande) il legno è caduto anche lui e resta il vuoto. Ogni trave ha una sua durata (rmH sul suo numero), così le file non finiscono in riga.
   Passi più larghi del vero (travicelli ogni 1,2 m, arcarecci ogni 4 m: nei tetti romani i travicelli stavano più fitti), perché si leggano dalla distanza della scena.
   Da vicino il legno è pieno e fra le travi si vede attraverso (e le travi fanno ombra); quando una trave è più sottile di due pixel la chiazza si colora con la quota
   di legno e di buio che cade nel pixel (strisce filtrate, come la fascia delle colonne): da lontano un tono scuro fermo, senza brulichio.
   Le coperture che non hanno orditura di legno (la cupola del Pantheon: tegole di bronzo sul calcestruzzo, rimaste fino al 663) hanno uCoppi a zero e non perdono coppi. */
function orditura(colore){
  return [
  '    vec3 nT=normalize(vNor); vec3 rT=cross(nT,vec3(0.0,1.0,0.0)); float lT=length(rT); rT=lT>0.2?rT/lT:vec3(1.0,0.0,0.0); vec3 sT=normalize(cross(rT,nT));',      // rT lungo il colmo, sT lungo la pendenza
  '    float uT=dot(vLoc,rT); float wT=dot(vLoc,sT);',
  '    float hR=rmH(vec3(floor(uT/0.12),floor(wT/0.4),5.0)); float hA=rmH(vec3(floor(wT/0.4),9.0,5.0));',
  '    float vL=step(dC,0.035); float vR=step(dC,0.08+0.14*hR); float vA=step(dC,0.16+0.2*hA);',      // listelli, travicelli, arcarecci: quanto dentro la chiazza arriva ciascuno
  '    if(vL+vR+vA<0.5) discard;',      // nel mezzo delle chiazze vecchie: il vuoto
  colore?
  '    float cL=rmStr(wT,0.045,0.016)*vL; float cR=rmStr(uT,0.12,0.03)*vR; float cAr=rmStr(wT,0.4,0.05)*vA; float cLg=max(cAr,max(cR,cL));'+NL+
  '    float fT=max(fwidth(uT),fwidth(wT)); float kV=step(0.015,fT);'+NL+      // kV 0 da vicino (travi piene, vuoti trasparenti: un travicello largo almeno due pixel), 1 da lontano (tono medio)
  '    if(kV<0.5 && cLg<0.5) discard;'+NL+
  '    if(kV>0.5) discard;'+NL+      // 22 dicembre 2026, giorno delle rovine (Mercati di Traiano, un arco nero sopra il muro dell'esedra): secondo giro: da lontano (travi sotto i due pixel) oltre i 15 cm per pixel le travi non si disegnano (da lontano restava un filo scuro: le travi di taglio, in ombra)

  '    rmLegno=1.0+hR; rmLegnoT=kV<0.5?1.0:max(cLg,0.8);'      // legno scuro, che col tempo ingrigisce
  :
  '    if(abs(fract(wT/0.045+0.5)-0.5)*0.045>0.008*vL && abs(fract(uT/0.12+0.5)-0.5)*0.12>0.015*vR && abs(fract(wT/0.4+0.5)-0.5)*0.4>0.025*vA) discard;'      // nell'ombra: le travi piene
  ].join(NL);
}
/* Crolli (26 novembre 2026, l'utente: la basilica di Massenzio nell'850 era «una scacchiera di blocchi verdi e bruni», una tuta mimetica e non una rovina).
   Prima ogni cella di sei metri in pianta veniva troncata a un'altezza a caso (rmH su floor(vLoc.xz*1.6)): dadi alternati, con lo scalino netto fra una cella e l'altra.
   Ora la quota del taglio è un campo continuo (rmCrollo in DICHIARA): zone larghe venti-trenta metri, quanto una campata (tre onde lente, che il JavaScript sa rifare
   uguali per posare le macerie), un'ottava di undici metri, e l'orlo frastagliato di tre metri e di un metro. Il taglio scende così per campate intere e la cima dei muri
   è un profilo spezzato ma continuo, senza scalini. uCrZona e uCrPeso (CROLLI in js/monumenti.js) dicono, dove una fonte lo sa, quale parte cadde e quale restò:
   un piano in pianta (direzione, da, a) divide la parte che regge (peso x) da quella che cade (peso y); z aggiunge un taglio fisso alla parte che cade (la volta
   della navata di Massenzio, tutta), w moltiplica il taglio dei muri (0 a San Paolo, dove cadde solo il tetto). Senza voce: un solo peso, 1.
   Dove il taglio apre un solido se ne vede l'interno (facce rovesciate, rmRotto). Nel modello i solidi grandi sono sale (la navata, le campate): le pareti interne restano
   pareti, col loro paramento; il fondo, che prima prendeva l'erba come una terrazza, si dipinge del colore del nucleo dei muri caduti (calcestruzzo con scaglie di tufo
   e di mattone): il pavimento coperto di macerie, e nei muri sottili la rottura. Provata e tolta lo stesso giorno: la rottura illuminata come un piano rivolto in alto
   (le sale senza volta diventavano lastre scure). Restano fuori il fronte sud del Colosseo (uSud) e i cantieri (uCant), che non cambiano. */
/* Giro 4c bis (7 dicembre 2026, riserva 762): il campo dei coppi caduti era fatto di due ottave larghe (9 e 2,3 m) e sul tetto di Venere e Roma, nell'800, faceva chiazze
   grandi a orlo liscio, una «tuta mimetica» che si leggeva da 250 m (riserva 762). Provati e tolti, e il campo è rimasto com'era (qui raccolto in una funzione sola):
   tre ottave forti (sui tetti appena lasciati, Portuno e Castori nel 500, i buchi raddoppiavano); una terza ottava debole di 0,67 m che muoveva l'orlo a scala di tegola
   (una lettura del rumore in più: sul banco da telefono circa un millesimo in più nell'800, in tre coppie su quattro); due ottave più strette, di 5,3 e 1,9 m (buchi più piccoli,
   ma sui Castori del 500 i pixel che cambiano col mezzo grado salivano da 6,4 a 10,2 per cento: più orli, più movimento). Riserva 780. */
function campoCoppi(colore){
  return '(0.5+1.35*(0.6*rmN(vec3(vLoc.xz*1.1,2.0))+0.4*rmN(vec3(vLoc.xz*4.3,2.5))-0.5))'; }
function taglio(colore){ return [
  'float rmLegno=0.0; float rmLegnoT=1.0; float rmOrlo=0.0; float rmRotto=0.0; float rmBordo=9.0;',
  /* cantiere (uCant da 0 a 1): la muratura c'è solo fino a una certa quota, diversa da un tratto all'altro (celle di venti metri in pianta); tetti e parti alte arrivano per ultimi */
  'if(uCant<0.999){ float cn=rmH(vec3(floor(vLoc.xz*0.5+0.21),3.0)); if(vLoc.y>uAlt*uCant*(0.7+0.6*cn)+0.04) discard; }',
  'if(vTipo<1.5 && uRovina*2.0+uCrepe*uCrepe*0.2+uTetto>0.0){',      // (24 novembre 2026) le prove si fanno solo se c'è degrado: su un edificio intatto il pixel non paga il rumore
  '  float rq=clamp(vLoc.y/uAlt,0.0,1.0);',
  '  float zC=0.0; if(uRovina+uCrPeso.z>0.0){ zC=rmCrollo(vLoc.xz)*(vTipo<0.5?uCrPeso.w:1.0); float yT=vLoc.y; if(ROTTO_SI && vTipo<0.5 && abs(vNor.y)<0.7 && 0.055*uPxScala/max(0.5,length(vMondo-uOcchio))>1.5) yT=(floor(yT/0.055)+0.5)*0.055;',      // 22 dicembre 2026, notte: da vicino il taglio scende a scalini di una fila di conci (55 cm), non come una colata
  '    if(yT>uAlt*(1.0-zC)) discard;'+(colore?' if(zC>0.004) rmBordo=uAlt*(1.0-zC)-vLoc.y;':'')+' }',      // rmBordo: quanto il punto sta sotto la rottura (ROTTO)      // il taglio dei crolli: campo continuo, non più a celle
  colore?'  if(!gl_FrontFacing && vTipo<0.5 && zC>0.01 && uSud<0.001 && uCant>0.999) rmRotto=1.0;':'',      // la superficie di rottura: l'interno del solido che il taglio ha aperto
  '  if(vTipo<0.5 && uTetto>0.0 && uCoppi>0.0 && rq>0.6 && normalize(vNor).y>0.9){ float dK=(uRovina*2.0+uCrepe*uCrepe*0.2+uVerde*0.14+uTetto)*uCoppi-'+campoCoppi(colore)+'; if(dK>0.36) discard; }',      // giro 4c: dove il tetto lasciato è caduto con tutte le travi (stesso campo dei coppi, qui sotto) cade anche il piano in cima al corpo dei muri, e dall\'alto si vede l\'aula scoperta, non un terrazzo
  '  if(vTipo>0.5 && uCoppi>0.0){ float dC=(uRovina*2.0+uCrepe*uCrepe*0.2+uVerde*0.14+uTetto)*uCoppi-'+campoCoppi(colore)+';',   // coppi caduti: chiazze irregolari (prima a quadretti di due metri, da tuta mimetica digitale); sui tetti abbandonati (uVerde) ne mancano di più
  '    rmOrlo=1.0-smoothstep(0.0,0.03,-dC);',      // i coppi sull'orlo della chiazza, smossi e sporchi
  '    if(dC>0.0){',
  orditura(colore),
  '  } }',
  '}',
  /* smontaggio da un lato solo (il fronte sud del Colosseo): sparisce l'anello esterno con l'attico e la parte alta della cavea, a partire dal punto più a sud e allargandosi; resta il secondo anello, più basso */
  'if(uSud>0.001){ vec2 qs=vLoc.xz/uSudR; float ro=length(qs); if(ro>0.94 || (ro>0.74 && vLoc.y>3.09)){ float an=acos(clamp(dot(qs/ro,uSudDir),-1.0,1.0)); if(an<3.1416*uSud*(0.9+0.2*rmH(vec3(floor(vLoc.xz*0.9),6.0)))) discard; } }'].join(NL); }
/* quota del pixel coperta da strisce larghe w ogni p (integrale della fila di strisce su una finestra larga un pixel); solo nel colore, dove ci sono le derivate */
var STRISCE='float rmStr(float x,float p,float w){ float f=max(fwidth(x),0.00001)/p; float y0=x/p+0.5*w/p-0.5*f; float y1=y0+f; float k=w/p; return clamp((floor(y1)*k+min(fract(y1),k)-floor(y0)*k-min(fract(y0),k))/f,0.0,1.0); }';
var DICHIARA=['const bool ROTTO_SI='+(/[?&]rotto=prima/.test(location.search)?'false':'true')+';',SAP_DICH,'uniform float uVesteR; uniform sampler2D tMacchieR; uniform float uTardoR; uniform float uMoleR;','uniform float uRovina; uniform float uTetto; uniform float uCant; uniform float uSpoglio; uniform float uPiombo; uniform float uAlt; uniform float uCrepe; uniform float uSud; uniform vec2 uSudDir; uniform vec2 uSudR; uniform float uVerde; uniform float uIntonaco; uniform float uDegQ; uniform float uCoppi; uniform float uPulito; uniform vec4 uCrZona; uniform vec4 uCrPeso;',LOD_FD,
  'float rmH(vec3 p){ return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453); }',
  'vec2 rmH2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }',
  'float rmN(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f);',
  '  return mix(mix(mix(rmH(i),rmH(i+vec3(1.0,0.0,0.0)),f.x),mix(rmH(i+vec3(0.0,1.0,0.0)),rmH(i+vec3(1.0,1.0,0.0)),f.x),f.y),',
  '             mix(mix(rmH(i+vec3(0.0,0.0,1.0)),rmH(i+vec3(1.0,0.0,1.0)),f.x),mix(rmH(i+vec3(0.0,1.0,1.0)),rmH(i+vec3(1.0,1.0,1.0)),f.x),f.y),f.z); }',
  /* quanto della cima manca (in frazioni dell'altezza del monumento) nel punto p della pianta: si veda taglio. Le tre onde lente sono le stesse di crolloJS in js/monumenti.js */
  'float rmCrollo(vec2 p){ float zs=smoothstep(uCrZona.z,uCrZona.w,dot(p,uCrZona.xy)); float m=mix(uCrPeso.x,uCrPeso.y,zs);',
  '  float kl=0.5+0.2*sin(dot(p,vec2(0.37,0.21))+1.3)+0.16*sin(dot(p,vec2(-0.19,0.43))+4.1)+0.1*sin(dot(p,vec2(0.71,-0.53))+2.2);',      // zone larghe venti-trenta metri: campate intere
  '  float k=0.55*kl+0.25*rmN(vec3(p*0.9+0.37,1.0))+0.1; float pxC=uPxScala/max(0.5,length(vMondo-uOcchio));',      // undici metri; pxC: pixel per unità in quel punto
  '  vec2 pw=p; float w3=smoothstep(1.5,4.0,0.32*pxC); if(w3>0.0){ if(ROTTO_SI && abs(vNor.y)<0.7){ pw=p+0.9*(rmN(vec3(p*0.5,4.3))-0.5)*vec2(0.8,0.6); k+=0.16*w3*(floor(rmN(vec3(pw*2.4,1.7))*3.0)*0.3333+0.1667-0.5); } else k+=0.13*w3*(rmN(vec3(p*3.1,1.7))-0.5); }',      // 22 dicembre 2026, giorno: tratti larghi a tre quote (gradoni sull'ottava di tre metri, nei punti di una griglia deformata da un rumore lento, quindi di larghezza varia), bordi verticali; da lontano l'onda continua di prima
  '  float w9=smoothstep(1.5,4.0,0.11*pxC); if(w9>0.0){ if(ROTTO_SI && abs(vNor.y)<0.7){ float w10=smoothstep(1.5,4.0,0.06*pxC); k-=0.15*w10*step(0.94,rmH(vec3(floor(pw*16.0),1.9))); } else k+=0.07*w9*(rmN(vec3(p*9.0,1.9))-0.5); }',      // spuntoni stretti (60 cm, mezzo concio) che restano in piedi, al posto dei denti regolari di 1,2 m
  '  return uRovina*(0.1+2.0*clamp((k-0.3)/0.42,0.0,1.0))*m+uCrPeso.z*zs; }',
  /* distanza dal confine fra due celle: dove è quasi zero passa una crepa, che si dirama come quelle vere */
  'float rmCrepa(vec2 p){ vec2 n=floor(p); vec2 f=fract(p); float d1=8.0; float d2=8.0;',
  '  for(int j=-1;j<=1;j++){ for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)); float d=length(g+rmH2(n+g)-f); if(d<d1){ d2=d1; d1=d; } else if(d<d2){ d2=d; } } }',
  '  return d2-d1; }'].join(NL);
/* Colonne che mancano (24 novembre 2026): con il degrado una parte delle colonne numerate (si veda C.colonne) sparisce, e con lei i pezzi di architrave e di tetto
   che portano il suo numero; al suo posto compare il rocchio a terra. La quota cresce col degrado che lo shader già mostra (uRovina, che sale con gli anni dalla
   chiusura, con gli incendi, i crolli, la cava, e lo spoglio): 0 per un edificio in uso, circa tre quarti nell'852 per i Fori. La proporzione è una scelta, non una misura:
   delle colonne dei portici dei Fori in età carolingia non si sa quante stessero ancora in piedi; si sa che molte finirono nelle chiese come spoglio. */
/* 21 dicembre 2026 (riserva 1591): un pezzo d'architrave o di falda col numero più un quarto (più quattro decimi se è l'ultimo della fila; B.fc in portico()) cade anche quando mancano tutte e due le colonne accanto: una colonna rimasta sola
   non porta più in cima un blocco sospeso. In capo a una fila la vicina che non c'è conta come mancante. */
var MANCA='if(vFila>4999999.0){ if(uSpoglio>0.02 || uRovina>0.12 || uVerde>0.05) discard; } else if(vFascia<0.5 && abs(vFila)>0.5){ float qM=clamp(uRovina*2.8+uSpoglio*0.15,0.0,0.85); float nM=floor(abs(vFila)+0.5); bool manca=fract(sin(nM*12.9898)*43758.5453)<qM; if(!manca && vFila-nM>0.1) manca=(mod(nM,1000.0)<1.5 || fract(sin((nM-1.0)*12.9898)*43758.5453)<qM) && (vFila-nM>0.3 || fract(sin((nM+1.0)*12.9898)*43758.5453)<qM); if(manca!=(vFila<0.0)) discard; }';
/* incuria (uCrepe): crepe nella muratura, colature sotto le creste, erba fra le lastre, coppi scoloriti e mancanti.
   rovina (uRovina): muschio e crolli. Le due cose sono separate: un edificio si crepa molto prima di cadere. */
var COLORA=[
  'float rq2=clamp(vLoc.y/uAlt,0.0,1.0); vec3 dxL=dFdx(vLoc); vec3 dyL=dFdy(vLoc);',      // 26 dicembre 2026: le derivate del luogo prese una volta sola, fuori dai rami: con texture2D dentro un ramo il compilatore di Direct3D porta fuori la lettura e tutto ciò da cui dipende, e la calcola per ogni punto anche dove il ramo non serve
  'if(vTipo<0.5 && uCrepe>0.01){',
  '  vec3 an=abs(vNor); bool piano=an.y>0.7;',
  '  vec2 cp=piano?vLoc.xz:vec2(an.x>an.z?vLoc.z:vLoc.x,vLoc.y);',
  '  vec2 ce=piano?cp*1.1:vec2(cp.x*1.5,cp.y*0.45); float pe=max(fwidth(ce.x),fwidth(ce.y))+0.00001;',      // (24 novembre 2026) la larghezza del pixel si stima dalle coordinate, non dalla crepa: così la crepa si calcola solo dove può comparire; giro 4b: nelle coordinate delle celle
  '  float zona=rmN(vec3(cp*0.45+1.3,5.0)); float cv=clamp(0.006/pe,0.0,1.0); float largo=max(0.004,pe*0.8);',      // giro 4b (6 dicembre 2026): crepe di pochi centimetri (prima almeno 30 cm: righe nere grosse); cv: quanto della crepa sta in un pixel
  '  float kz=smoothstep(0.08,0.33,cv)*smoothstep(0.0,0.1,0.12+uCrepe*0.48-zona); float riga=0.0;',      // quando la crepa scende sotto un terzo di pixel sparisce (prima restava fino a pixel di due metri e da lontano faceva una rete nera)
  '  if(kz>0.0){ vec2 cT=vec2(rmN(vec3(cp*4.3,3.1)),rmN(vec3(cp*4.3,8.3)))-0.5; vec2 cT2=vec2(rmN(vec3(cp*17.0,1.7)),rmN(vec3(cp*17.0,6.1)))-0.5; float e=rmCrepa(ce+3.7+cT*vec2(0.24,0.1)+cT2*vec2(0.05,0.025)); float kb=1.0-smoothstep(0.004,0.012,pe); riga=(1.0-smoothstep(largo*0.5,largo,e))*kz*min(1.0,cv*1.5)*smoothstep(0.3,0.5,rmN(vec3(cp*2.3,7.0)))*mix(0.7,smoothstep(0.3,0.6,rmN(vec3(cp*11.0,7.6))),kb); }',      // il diagramma delle celle (nove prove) solo nelle zone crepate; da vicino la crepa si spezza in tratti di un metro
  '  diffuseColor.rgb*=1.0-0.55*riga;',
  '  if(piano){',
  '    float pxw=fwidth(vLoc.x)+fwidth(vLoc.z); float kE=1.0-smoothstep(0.015,0.045,pxw);',                                                                                // la grana fine dell'erba sfuma da lontano (24 novembre 2026)
  '    if(rq2<0.4 && uVesteR>0.5){ vec4 mg=textureGrad(tMacchieR,vLoc.xz/7.0+0.17,dxL.xz/7.0,dyL.xz/7.0); vec4 mg2=textureGrad(tMacchieR,vLoc.xz/2.2+0.61,dxL.xz/2.2,dyL.xz/2.2); float mE=0.5*mg.r+0.3*mg2.g+0.2*mg2.b+0.25*riga;',      // veste del PC: l'erba nasce nei giunti fra le lastre (22 dicembre 2026, giorno; prima chiazze tonde da tuta mimetica)
  '      float rE=clamp(uCrepe*0.8*(1.0-uPulito)*(0.7+0.6*mE)-0.1,0.0,1.0)*(1.0-0.75*step(0.001,vScK)); float wE=(0.004+0.045*rE)*(0.6+0.8*mg2.r);',
  '      vec2 sE=vec2(0.12,0.09); vec2 rE2=vLoc.xz; if(vTipo>0.285 && vTipo<0.475){ if(vTipo<0.315 || vTipo>0.415) sE=vec2(0.235,0.12); else if(vTipo<0.345) sE=vec2(0.186,0.113); else if(vTipo<0.385){ sE=vec2(0.17,0.13); rE2.x+=0.37*sE.x*floor(rE2.y/sE.y); } else { sE=vec2(0.155,0.105); rE2=vec2(vLoc.z+0.5*sE.x*floor(vLoc.x/sE.y),vLoc.x); } } else rE2.x+=rmH(vec3(floor(rE2.y/sE.y),3.0,1.0))*sE.x;',      // le lastre: le stesse misure dei pavimenti dei Fori (PAV_T, vTipo da 0,29 a 0,47: marmo 1,2 x 2,35 m, 1,13 x 1,86, travertino a corsi), altrove 1,2 x 0,9 m sfalsate per fila
  '      vec2 fE=abs(fract(rE2/sE)-0.5); float dGiu=min((0.5-fE.x)*sE.x,(0.5-fE.y)*sE.y); float mE2=1.0/sE.x+1.0/sE.y;',      // dGiu: distanza dal giunto più vicino (unità da 10 m)
  '      float kJ=1.0-smoothstep(0.02,0.07,pxw); float vivo=smoothstep(0.0,0.55,rE)*(0.6+0.4*smoothstep(0.2,0.8,mg2.g)); float mV=0.15+0.85*smoothstep(0.1,0.9,0.5*mg.r+0.3*mg2.b+0.2*mg.g);',      // 22 dicembre 2026, secondo giro: una piazza lasciata da due secoli e' un velo di terra grigio-bruna con erba bassa e rada; niente zone a orlo netto (vivo e mV sono morbidi, a due scale)
  '      float cvE=mix(0.2*mV*vivo,(1.0-smoothstep(wE*0.5,wE*1.6+0.004,dGiu))*vivo*(0.45+0.55*mV),kJ)*smoothstep(0.1,0.6,rE); float csE=mix(0.55*vivo*(0.6+0.4*mg2.r),(1.0-smoothstep(wE,wE*2.4+0.012,dGiu))*vivo*(0.6+0.4*mg2.r),kJ);',      // da lontano i giunti si spengono e resta il velo medio; da vicino il verde segue i giunti e la terra li riempie
  '      vec3 tE=diffuseColor.rgb*vec3(0.86,0.83,0.78)*(0.94+0.1*mg.b); vec3 gE=mix(diffuseColor.rgb*vec3(0.84,0.86,0.76),vec3(0.4,0.39,0.27),0.18)*(0.92+0.14*mg2.r);',      // toni vicini al fondo: terra un poco piu' scura e brunita, erba secca e spenta (scarto di chiarezza entro il 15-20%)
  '      diffuseColor.rgb=mix(mix(diffuseColor.rgb,tE,csE),gE,cvE); }',
  '    else if(rq2<0.4) diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.27,0.3,0.14),vec3(0.19,0.25,0.08),uVesteR)*(0.85+0.3*mix(0.5,rmN(vec3(vLoc.xz*9.0,8.0)),kE)),uCrepe*0.85*(1.0-uPulito)*smoothstep(0.4,0.7,0.55*rmN(vec3(vLoc.xz*1.8,9.0))+0.3*rmN(vec3(vLoc.xz*5.3,9.5))+0.15*mix(0.5,rmN(vec3(vLoc.xz*14.0,9.7)),kE)+0.3*riga));',      // erba fra le lastre: chiazze a più grane, dal bordo sfrangiato (prima erano macchie larghe e nette, da tela mimetica)
  '    else diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.34,0.29,0.23),0.6*clamp((uRovina*2.0+uCrepe*uCrepe*0.2+uTetto)*3.0,0.0,1.0));',      // sotto i tetti sfondati: il piano in cima al corpo dei muri prende il colore del calcestruzzo e delle macerie (giro 4c, riserva 731: prima si scuriva fino a metà e, in ombra sotto il tetto rimasto, diventava una chiazza nera)
  '  } else diffuseColor.rgb*=1.0-0.34*uCrepe*smoothstep(0.5,0.8,rmN(vec3(cp.x*4.0,vLoc.y*0.45,3.0)));',                                              // colature
  '}',
  'if(vTipo<1.5 && uRovina*2.4+uCrepe*0.5>0.0){ float rm=smoothstep(0.35,0.72,rmN(vLoc*2.3+0.11)); float kAb=step(0.001,uVerde)*step(0.5,uVesteR)*step(0.1,uDegQ);',      // sugli abbandonati (dove c'è lo shader DEGRADO) le macchie a caso sono deboli e grigie: il verde vero lo mette DEGRADO dove si ferma l'acqua (25 novembre 2026: queste macchie olivastre su tutte le superfici facevano la tuta mimetica)
  '  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(0.5,0.56,0.38),vec3(0.7,0.7,0.64),kAb),clamp((uRovina*2.4+uCrepe*0.5)*rm*(1.15-rq2)*(1.0-0.55*kAb)*(1.0-0.7*uPulito),0.0,1.0)); }',
  'if(vTipo>0.5 && vTipo<1.5 && rmLegno<0.5){ diffuseColor.rgb*=1.0-0.3*rmOrlo;',      // l'orlo della chiazza dei coppi caduti: coppi smossi, più scuri
  '  if(uCrepe>0.0) diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.62,0.66,0.6)+0.015,uCrepe*(0.3+0.3*rmN(vec3(vLoc.xz*0.7,4.0))));',      // coppi scoloriti: un velo quasi uniforme (25 novembre 2026: prima chiazze nette, che con le macchie del verde facevano la tuta mimetica)
  '  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.3,0.27,0.23),uSpoglio*mix(1.0,smoothstep(0.4,0.5,vColor.g/max(vColor.r,0.001)),step(0.0001,uVerde))); if(uPiombo>0.0){ float pbN=rmN(vec3(vLoc.xz*1.4,vLoc.y*0.5+7.0)); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.165,0.2,0.25),vec3(0.27,0.315,0.375),0.25+0.6*pbN),uPiombo); } }',      // sugli edifici abbandonati (uVerde) lo spoglio toglie solo le coperture di metallo (bronzo, oro: verde su rosso sopra 0,5) e i coppi restano coppi (25 novembre 2026: prima diventavano grigio chiaro, bianchi al sole, sulle terme spogliate nel 663); altrove resta com'era (con la cava le coperture si tolgono davvero); uPiombo: coperture rifatte in lastre di piombo (il Pantheon dopo Gregorio III); grigio opaco appena freddo, con chiazze più chiare: il piombo all'aria si copre di ossido e carbonato (GSA, Historic England); il sole caldo degli anni tardi lo portava al beige
  'if(vTipo>1.5 && vTipo<2.5 && uVesteR>0.5 && uCrepe>0.05){ vec3 aM=abs(vNor); bool oM=aM.y>0.55; bool lM2=aM.x>aM.z; vec2 cM=oM?vLoc.xz:(lM2?vLoc.zy:vLoc.xy); vec2 xM=oM?dxL.xz:(lM2?dxL.zy:dxL.xy); vec2 yM=oM?dyL.xz:(lM2?dyL.zy:dyL.xy); pvS=min(1.0,uCrepe*2.0); vec4 m1=textureGrad(tMacchieR,cM/0.43+0.07,xM/0.43,yM/0.43); vec4 m2=textureGrad(tMacchieR,cM/0.13+0.29,xM/0.13,yM/0.13); float lM=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); float kM=min(1.0,uCrepe*2.0);',      // 27 dicembre 2026: i mucchi di terra erano lisci come argilla: sassi, zolle e un poco d'erba
  '  diffuseColor.rgb=mix(diffuseColor.rgb,lM*vec3(1.04,1.0,0.84),0.4*kM)*(1.0-0.14*kM)*max(0.4,1.0+kM*(0.8*(m1.b-0.5)+0.9*(m2.b-0.5)+0.5*(m2.g-0.5))); diffuseColor.rgb=mix(diffuseColor.rgb,lM*vec3(0.62,0.72,0.42),kM*0.7*smoothstep(0.5,0.68,0.6*m1.r+0.4*m1.g)); }',
  'if(vTipo>2.5){ float pa=rmN(vec3(vLoc.xz*0.9,11.0)); float pb=0.5; float pc=0.5;',                    // prato: chiazze larghe, ciuffi, filo d'erba
  '  float fwP=fwidth(vLoc.x)+fwidth(vLoc.z); float kcP=1.0-smoothstep(0.012,0.035,fwP); float kbP=1.0-smoothstep(0.05,0.14,fwP); if(kbP>0.0) pb=rmN(vec3(vLoc.xz*4.3,12.0)); if(kcP>0.0) pc=rmN(vec3(vLoc.xz*17.0,13.0));',                       // ciuffi e fili si spengono quando il loro passo scende sotto i tre pixel: da lontano brulicavano (24 novembre 2026)
  '  diffuseColor.rgb*=0.82+0.22*pa+0.12*kbP*(pb-0.5)+0.1*kcP*(pc-0.5);',
  '  diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(0.36,0.34,0.17),vec3(0.2,0.21,0.1),step(0.001,uVerde))*(0.8+0.5*pb),clamp(uCrepe*1.1,0.0,0.85)*(1.0-uPulito)*mix(smoothstep(0.25,0.65,pa+0.3*pb),0.6+0.4*smoothstep(0.1,0.9,pa+0.3*pb),step(0.001,uVerde))); }',      // (27 novembre 2026) nei recinti abbandonati l'erba alta copre quasi tutto, con l'orlo morbido: sui cortili grandi delle terme le chiazze nette facevano la tuta mimetica                // lasciato a sé stesso ingiallisce e si fa incolto; nei recinti abbandonati (uVerde) erba alta e rovi, più scuri: prima paglia chiara a chiazze sul verde (25 novembre 2026)
  'if(vTipo<1.5) diffuseColor.rgb*=mix(0.74,1.0,smoothstep(0.0,0.2,rq2));'].join(NL);      // ombra d'appoggio al piede
/* abbandono (25 novembre 2026; l'utente sullo stato «abbandonato»: «Ok fai vedere erba e crepe però»): un edificio che nessuno cura più, ma che non crolla.
   uVerde (0-1): erba e muschio dove si fermano l'acqua e la terra: la coltre segue quanto la superficie guarda in su (normale nel mondo, dal lato che si vede),
   piena sulle cime dei muri, sulle terrazze, sulle cornici e sul dorso delle volte, che si dirada sui fianchi; le macchie della trama ne rompono solo l'orlo e da lontano
   (mipmap) si spengono, così resta la forma e l'insieme è calmo. Verde d'oliva spento, a zone secco. Prima (fino al 25 novembre 2026, sera) erano chiazze sparse su tutti i
   piani e le macchie olivastre di COLORA su ogni superficie: da lontano una tuta mimetica (l'utente). Sui muri: sporco, colature scure d'umido che scendono dall'alto,
   umido di risalita con un velo di muschio al piede, muschio più fitto sui muri a nord. Sui coppi niente erba (solo sui piani orizzontali: gradoni, cornici), ma un velo
   uniforme che li scolorisce e li annerisce; il bronzo si brunisce e perde la doratura; ne mancano di più (si veda taglio; sotto, l'orditura di legno).
   uIntonaco (0-1): l'intonaco e il rivestimento cadono a chiazze dal bordo scuro e sotto compare la muratura (mattone, a tratti tufo); con lui le crepe grandi, lunghe
   e verticali. Nessuno dei due toglie muratura: i crolli restano a uRovina. I valori li calcola RM.rovina (js/monumenti.js) dagli anni d'abbandono.
   Quanta parte dei muri perda l'intonaco, e dove, è una resa: nessuna fonte lo misura.
   Contro lo sfarfallio: le chiazze vengono dalla trama delle macchie della veste (RM.trameVeste, filtrata dai mipmap: da lontano sfuma invece di brulicare); i bordi
   sfrangiati e le crepe grandi, calcolati, si spengono quando il loro passo scende sotto pochi pixel (kF). Dove non c'è la veste (WebGL1) il ramo si salta.
   Scala della qualità (uDegQ, RM.QUALITA.degrado): 0 in «bassa» (il ramo si salta tutto), 0,5 sul «telefono» (erba sui piani, coppi anneriti, sporco e umido al piede, da una lettura sola della trama), 1 da «media» in su (anche seconda grana, colature, muschio,
   intonaco caduto, bordi sfrangiati, filari e crepe grandi).
   Costo misurato (scheda grafica, 1280 x 800, 852, terme di Diocleziano che riempiono lo schermo): circa un millesimo di secondo in «media»; nella vista d'insieme non si misura. */
var DEGRADO=[
  'if(vTipo<1.5 && rmLegno<0.5 && uDegQ>0.0 && uVesteR>0.5 && uVerde+uIntonaco>0.001){',
  '  vec3 anA=abs(vNor); bool pianoA=anA.y>0.7;',
  '  vec2 cA=pianoA?vLoc.xz:vec2(anA.x>anA.z?vLoc.z:vLoc.x,vLoc.y);',
  '  float fwA=max(fwidth(cA.x),fwidth(cA.y))+0.0001; float kF=(1.0-smoothstep(0.008,0.03,fwA))*step(0.75,uDegQ);',
  /* 27 dicembre 2026, l'ordine conta: le schede tengono in memoria tutti i valori ancora da usare, e oltre una soglia lavorano su metà dei punti per volta (nel Foro dell'800 da 38 a 50 millesimi).
     Perciò prima i rumori e la crepa, che hanno cicli, poi le letture delle trame, e più avanti passano solo i numeri che servono. Chi aggiunge un termine lo mette dove i suoi ingressi sono già aperti */
  '  float fr=0.0; if(kF>0.0) fr=kF*(rmN(vec3(cA*11.0,23.0))-0.5);',      // bordo sfrangiato, solo da vicino (il rumore si calcola solo lì)
  '  bool laA=(pvH>=0.0 || (pianoA && vTipo>0.285 && vTipo<0.475 && vFascia<0.5)) && uVerde>0.02; float teN=1.0; if(laA && kF>0.0) teN=0.7+0.6*rmN(vec3(cA*29.0,41.0));',      // laA: è un pavimento lasciato
  '  vec3 nW=(gl_FrontFacing?1.0:-1.0)*inversesqrt(dot(vNormal,vNormal))*(vNormal*mat3(viewMatrix));',      // la normale nel mondo, dal lato che si vede (come la luce)
  '  float su=clamp(nW.y,0.0,1.0); float nord=smoothstep(0.0,0.8,-nW.z)*(1.0-su);',      // quanto guarda in su; quanto guarda a nord (z va a sud), dove il sole non asciuga
  '  vec2 gxA=pianoA?dxL.xz:vec2(anA.x>anA.z?dxL.z:dxL.x,dxL.y); vec2 gyA=pianoA?dyL.xz:vec2(anA.x>anA.z?dyL.z:dyL.x,dyL.y);',
  '  vec4 dT=vec4(0.0,0.0,0.0,1.0); if(pianoA && uDegQ>0.75){ vec3 mT=textureGrad(tMacchieR,cA/0.43+0.07,gxA/0.43,gyA/0.43).rgb-0.5; if(laA && pvH>=0.0 && pvW<0.05 && kF>0.0){ float kK=fract(pvH*41.7+0.71); if(kK>0.45){ float eR=rmCrepa(cA*3.6+3.0+0.2*mT.rg); dT.w=1.0-0.45*kF*(1.0-smoothstep(0.012,0.022+fwA*5.0,eR))*smoothstep(0.45,0.55,kK); } }',      // dT.w: la crepa delle lastre
  '    vec3 mU=textureGrad(tMacchieR,cA/0.13+0.29,gxA/0.13,gyA/0.13).rgb-0.5; dT.xyz=vec3(0.75*mT.g+0.6*mU.r+0.55*mU.b,0.9*mU.b+0.6*mT.b,0.9*mT.b+mU.b+0.6*mU.g); }',      // ciuffi e sassi da un decimetro a un metro sui piani (prima, da terra, macchie sfocate)
  '  vec4 mA=textureGrad(tMacchieR,cA/6.0+0.37,gxA/6.0,gyA/6.0); vec4 mB=mA.gbar; if(uDegQ>0.75) mB=textureGrad(tMacchieR,cA/2.1+0.81,gxA/2.1,gyA/2.1);',      // macchie da diciotto a tre metri; sul «telefono» una lettura sola
  '  float mCg=0.5, tar=min(1.0,uPatina*4.0); if(vTipo<0.5 && su<0.6 && uDegQ>0.75){ vec2 saA=textureGrad(tMacchieR,vec2(cA.x/1.3,vLoc.y/14.0)+0.53,vec2(gxA.x/1.3,dxL.y/14.0),vec2(gyA.x/1.3,dyL.y/14.0)).gb;',      // colature d'umido (da «media» in su): la trama stirata in verticale, strisce larghe un metro e lunghe otto
  '    dT=vec4(0.0); dT.x=smoothstep(0.52,0.72,0.7*saA.y+0.3*saA.x)*smoothstep(0.42,0.62,mA.r)*(anA.y<0.3?1.0:0.4);',      // a gruppi, non su tutto il muro; poche sulle volte
  '    if(tar>0.0 && uVerde>0.0) dT.y=smoothstep(0.5,0.8,textureGrad(tMacchieR,vec2(cA.x/0.62,vLoc.y/9.0)+0.21,vec2(gxA.x/0.62,dxL.y/9.0),vec2(gyA.x/0.62,dyL.y/9.0)).g)*smoothstep(0.35,0.65,mA.b);',      // colature strette di umido
  '    vec3 mC=textureGrad(tMacchieR,cA/0.47+0.19,gxA/0.47,gyA/0.47).rgb; mCg=mC.g; float nI=0.7*mA.g+0.3*mB.b+0.2*fr+0.17*(mC.r-0.5)+0.11*(mC.b-0.5); float eI=fwidth(nI)+0.006+0.07*smoothstep(0.01,0.06,fwA);',      // orlo dell'intonaco; giro 4b: chiazze più larghe e meno puntinate, e dalla mezza distanza l'orlo sfuma (prima netto: con le macchie rosse faceva la tuta mimetica)
  '    nI+=tar*(0.34*(mC.r-mC.g)+0.3*(mC.b-0.5)*(mB.r+0.3)); dT.zw=vec2(nI,mix(eI,fwidth(nI)+0.004,tar)); }',      // 25 dicembre 2026 (le chiazze tonde e tutte uguali, «mimetica»): dopo il 400 due scale di macchia sommate, con l'orlo sottile e frastagliato
  '  if(pianoA) pvS=min(1.0,uVerde*3.0)*(1.0-uPulito);',      // un piano coperto di terra e licheni non ha il riflesso radente: al sole basso velava di crema mezza piazza
  '  float nV=0.2*(mA.r-0.5)+0.38*(mB.g-0.5);',      // macchie, in media zero: rompono solo l'orlo della coltre; da lontano i mipmap le spengono e resta la forma
  '  float sV=(vTipo>0.5?smoothstep(0.97,0.995,su):su)+nV+0.12*fr+0.08*nord; float tV=1.0-0.4*uVerde;',      // sui coppi solo dove il piano è orizzontale (gradoni, cornici); le falde e le cupole di tegole no
  '  float cV=smoothstep(tV-0.1,tV+0.1,sV)*min(1.0,uVerde*2.5)*(1.0-uPulito)*(1.0-0.72*step(0.001,vScK));',      // orlo morbido: sui fianchi delle volte la coltre si dirada, non si spezza in macchie; 26 dicembre 2026: sulle scale viste da lontano (vScK) l'erba sta solo negli angoli dei gradini, prima la scalinata era un prato a chiazze
  /* 26 dicembre 2026 (i giudici, sulla piazza di Traiano: «un tappeto sfocato a chiazze, senza lastre né lacune»): un pavimento lasciato resta un pavimento. Erba e terra stanno nei giunti, che si allargano a zone,
     al posto delle lastre tolte e in qualche chiazza interrata; le altre lastre si leggono una per una. Quante ne manchino e dove: schema */
  '  if(laA){ float kL=1.0-uPulito, foP=min(1.0,uVerde*2.2), eP=0.5*mB.g+0.3*mA.r+0.2*mB.b, luA=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)), omP=1.0;',
  '    float toA=(0.84+0.32*mB.r)*(1.0-0.28*smoothstep(0.45,0.7,mA.g))*max(0.35,1.0+dT.x); float coP=kL*foP*(0.16+0.3*smoothstep(0.4,0.65,eP));',
  '    if(pvH>=0.0 && pvW<0.05){ float kP=(1.0-smoothstep(0.03,0.05,pvW))*kL, kK=fract(pvH*41.7+0.71), maP=step(pvH,0.34*foP*(0.15+1.3*smoothstep(0.35,0.65,eP))), orP=0.003+0.02*smoothstep(0.4,0.7,eP)+0.01*fr, inP=smoothstep(0.6,0.7,0.6*mA.r+0.4*mB.g+0.1*fr); float giE=(1.0-smoothstep(orP,orP+0.004+pvQ.y,pvQ.x))*min(1.0,(2.0*orP+0.006)/pvQ.y); toA*=mix(0.65,0.50+0.30*kK,kP); toA*=dT.w; coP=max(max(max(maP,inP*0.9)*kP,giE*0.85*kL)*min(1.0,foP*1.4),(1.0-kP)*coP); omP=1.0-0.45*maP*kP*(1.0-inP)*(1.0-smoothstep(0.0,0.007+pvW,pvQ.x)); cV*=(1.0-kP)*0.4; } else { toA*=0.65; cV*=0.4; }',      // 27 dicembre 2026: due secoli di piogge, terra e licheni: le lastre da quasi bianche a grigie, ognuna la sua; prima la piazza al sole era una macchia di luce senza disegno
  '    vec3 teP=mix(vec3(0.150,0.134,0.110),vec3(0.092,0.100,0.058),smoothstep(0.42,0.6,mB.b))*(0.7+0.6*mB.r)*teN;',
  '    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(luA)*vec3(1.03,1.0,0.93),0.45*kL*foP)*mix(1.0,toA,kL*foP); teP*=(1.0+dT.y)*min(1.0,0.55*luA*toA/max(0.001,dot(teP,vec3(0.3,0.59,0.11)))); diffuseColor.rgb=mix(diffuseColor.rgb,teP,coP)*omP; PIE_COPRE }',      // l'orlo della lacuna: l'ombra dello spessore delle lastre attorno
  '  vec3 gV=mix(vec3(0.1,0.13,0.05),vec3(0.2,0.18,0.09),smoothstep(0.5,0.8,mA.r))*(0.85+0.25*mB.b);',      // verde oliva spento, a zone secco
  '  if(su>0.68 && vTipo<0.5 && cV>0.0){ float pT=0.5*mA.b+0.5*mB.r+0.3*fr; float nuT=1.0-smoothstep(0.3,0.66,pT);',      // 22 dicembre 2026, notte (l’utente: «Le rovine anche vanno migliorate»): le cime piatte dei ruderi non sono un prato rasato. A chiazze affiora il calcestruzzo con le sue scaglie, e l’erba è a ciuffi scuri e zone secche. Quanta e dove: schema
  '    vec3 caT=mix(vec3(0.23,0.195,0.15),vec3(0.31,0.27,0.215),smoothstep(0.4,0.7,mB.g)); if(kF>0.0){ float scT=rmN(vec3(cA*16.0,31.0)); caT*=1.0+kF*(1.1*(scT-0.5)); gV*=1.0+kF*0.9*(rmN(vec3(cA*24.0,37.0))-0.55); }',
  '    gV*=0.72+0.75*smoothstep(0.35,0.7,mB.b); gV=mix(gV,vec3(0.26,0.215,0.115),0.55*smoothstep(0.52,0.68,mA.g)); gV=mix(gV,caT*vec3(0.96,1.0,0.86),0.4); float dtT=1.0+dT.z; gV*=max(0.3,dtT); caT*=max(0.45,1.0+0.7*(dtT-1.0)); diffuseColor.rgb=mix(diffuseColor.rgb,caT,cV*nuT*0.8); cV*=1.0-0.88*nuT; }',
  '  if(vTipo>0.5){ float lT=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); float mT=smoothstep(0.4,0.5,vColor.g/max(vColor.r,0.001));',      // coperture: coppi (mT 0) o metallo (bronzo, oro: mT 1)
  '    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(lT)*vec3(0.92,0.9,0.8),0.4*uVerde)*mix(vec3(1.0),vec3(0.74,0.77,0.68)*(0.9+0.2*mA.g),0.7*uVerde);',      // coppi scoloriti, anneriti e velati di licheni e muschio, in modo uniforme
  '    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.16,0.15,0.09)*(0.8+0.4*mA.r),mT*min(1.0,uVerde*(1.0+1.5*uPulito))*(0.45+0.25*smoothstep(0.4,0.7,mB.g))); }',      // la pulizia di un edificio tornato in uso (uPulito) non rilucida il bronzo: qui il verde-sporco ridotto da RM.rovina torna quasi quello di prima      // il bronzo lasciato alle piogge si brunisce e perde la doratura, a velature larghe
  '  diffuseColor.rgb=mix(diffuseColor.rgb,gV,cV*0.85); if(su>0.68 && vTipo<0.5 && pvH<0.0){ float lP=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); diffuseColor.rgb=mix(diffuseColor.rgb,lP*vec3(1.04,1.0,0.84),0.45*min(1.0,uVerde*2.0))*(1.0-0.14*min(1.0,uVerde*2.0)); }',      // terra e cime meno gialle e un poco più scure (croma 29 misurata contro 8-25 delle fotografie)
  '  if(abs(vFila)>0.5 && su<0.6){ float lC2=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); float sC2=1.0-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b))/max(0.001,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))); diffuseColor.rgb=mix(diffuseColor.rgb,lC2*vec3(1.1,1.0,0.76),0.72*smoothstep(0.3,0.5,sC2)*min(1.0,uVerde*4.0)); diffuseColor.rgb*=1.0-0.12*smoothstep(0.3,0.5,sC2)*min(1.0,uVerde*4.0); }',      // i fusti di marmo colorato all'aperto perdono il lucido e il colore si spegne (il giallo antico sembrava oro)
  '  if(vTipo<0.5 && su<0.6){',      // muri e fianchi delle volte
  '    diffuseColor.rgb*=1.0-0.15*uVerde;',      // sporco
  '    if(uDegQ>0.75){',
  '      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.55,0.57,0.52),uVerde*dT.x*0.85); }',
  '    float pU=1.0-smoothstep(0.0,0.12,vLoc.y-0.06-0.18*mA.g);',      // umido di risalita al piede, a orlo irregolare, con un velo di muschio
  '    diffuseColor.rgb*=mix(vec3(1.0),vec3(0.74,0.79,0.7),uVerde*pU);',
  '    if(uDegQ>0.75){',      // sul «telefono» i muri prendono solo sporco e umido al piede: il resto da «media» in su
  '    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(0.74,0.8,0.66),uVerde*0.45*(1.0-uPulito)*smoothstep(0.55,0.75,mA.g+0.1*fr)*(0.3+0.7*nord)*(1.0-0.6*rq2));',      // muschio: in basso e sui muri a nord
  '    float lV='+LUCE_PIETRA+'; float lI=smoothstep(0.38,0.55,lV)*(1.0-smoothstep(0.3,0.55,su))*(1.0-step(0.5,abs(vFila)));',      // 22 dicembre 2026, notte: orlo sfrangiato anche a mezza distanza (mC, chiazze di mezzo metro) e, sul muro nudo, via i giunti dell'intonaco (lw dal colore del muro, non da quello già disegnato): prima chiazze tonde a tuta mimetica. L'intonaco cade dai muri chiari (intonaco, marmo, travertino), non dal mattone a vista né dal dorso delle volte; giro 4b: né dalle colonne (vFila), che sono pietra piena
  '    float fwY=fwidth(vLoc.y);',      // le derivate fuori dai rami
  '    if(lI>0.0){ float nI=dT.z, eI=dT.w; float tI=0.86-0.26*uIntonaco-0.2*uSpoglio*min(1.0,uIntonaco*3.0); tI+=tar*(0.19*smoothstep(0.15,1.15,vLoc.y+0.3*(mA.r-0.5))-0.08*(1.0-smoothstep(0.03,0.35,vLoc.y)));',      // intonaco e lastre resistono in alto, sotto le cornici, e mancano in basso      // intonaco caduto: poche chiazze grandi; dove il monumento è stato spogliato (27 novembre 2026) le lastre e l'intonaco mancano di più e si vede il nucleo di mattoni
  '      float cI=smoothstep(tI-eI,tI+eI,nI); float bS=0.0; LASTRE_CADUTE cI*=lI; float bI=(1.0-smoothstep(0.0,0.02+eI,tI-nI))*step(nI,tI)*lI*(1.0-pS);',      // bI: l'orlo dell'intonaco rimasto, appena in ombra (prima più scuro: con le macchie del verde faceva la tuta mimetica)
  '      float lw=dot(vColor,diffuse*vec3(0.3,0.59,0.11))*(1.0-0.15*uVerde); vec3 mI=mix(mix(vec3(0.82,0.61,0.5),vec3(0.86,0.76,0.6),smoothstep(0.55,0.7,mA.r)),vec3(0.72,0.66,0.57),'+(RM.pietraPrima?'smoothstep(0.66,0.76,lV)':'smoothstep(0.6,0.72,vColor.b/max(vColor.r,0.001))')+')*lw*(0.64+0.22*mB.r+0.26*(mCg-0.5));',      // mattone, a tratti tufo: tinta relativa al muro (che lo stato del monumento già scurisce), più scura di lui; giro 4b: un mattone meno rosso (prima 0,95 0,5 0,34: macchie arancioni sul marmo), e sotto le lastre di marmo e travertino il nucleo di calcestruzzo grigio-bruno (opera cementizia con tufo), non il mattone
  '      float kB=(1.0-smoothstep(0.003,0.008,fwY))*kF; if(kB>0.0) mI*=1.0-0.22*kB*smoothstep(0.35,0.5,abs(fract(vLoc.y*28.0)-0.5));',      // da vicino i filari (corsi di circa 35 cm: più grossi del vero, perché si leggano)
  '      mI=mix(mI,diffuseColor.rgb*vec3(0.9,0.84,0.76),0.42*tar); diffuseColor.rgb=mix(diffuseColor.rgb,mI*(1.0-0.42*bS),cI*mix(mix(0.97,0.7,tar),0.95,pS)); diffuseColor.rgb*=1.0-mix(0.26,0.14,tar)*bI*smoothstep(0.0,0.2,uIntonaco);',      // contrasto più basso: la lacuna resta della famiglia del muro
  '      diffuseColor.rgb*=1.0-0.2*tar*dT.y*uVerde;',
  '      if(kF>0.0 && uSpoglio>0.0){ vec2 gq=cA/0.13; vec2 gf=(fract(gq)-0.5)*vec2(1.0,1.5); float gh=rmH(vec3(floor(gq),41.0)); diffuseColor.rgb*=1.0-0.6*cI*kF*uSpoglio*step(0.5,gh)*(1.0-smoothstep(0.05,0.08,length(gf))); } }',      // i fori delle grappe che tenevano le lastre, sul mattone rimasto a vista (schema: una fila ogni 1,3 m, metà dei posti; solo da vicino)
  '    if(kF>0.0 && uIntonaco>0.15){ vec2 cT=vec2(rmN(vec3(cA*4.7,2.3)),rmN(vec3(cA*4.7,7.9)))-0.5; vec2 cT2=vec2(rmN(vec3(cA*19.0,1.3)),rmN(vec3(cA*19.0,5.2)))-0.5; float eC=rmCrepa(vec2(cA.x*0.9,cA.y*0.3)+11.0+cT*vec2(0.2,0.08)+cT2*vec2(0.045,0.02)); float wC=max(0.006,fwA*0.75); float vC=min(1.0,0.008/fwA);',      // crepe grandi, quasi verticali, a tratti; giro 4b: larghe pochi centimetri (prima 12 cm almeno), più leggere quando stanno sotto il pixel
  '      float lC=(1.0-smoothstep(wC*0.5,wC,eC))*smoothstep(0.55,0.7,mA.b)*kF*vC*smoothstep(0.3,0.55,rmN(vec3(cA*6.0,9.1))); diffuseColor.rgb*=1.0-0.6*lC*min(1.0,uIntonaco*1.4); }',      // spezzate in tratti
  '    }',
  '  }',
  '}'].join(NL);
/* 26 dicembre 2026: il rivestimento di marmo o di travertino non si sfalda a macchie: si stacca una lastra per volta, e i ladri di pietra la portano via intera. Dove il muro è chiaro come la pietra la lacuna segue
   il giunto disegnato dai conci (CONCI_R: stessa misura e stesso sfalsamento), con l'ombra della lastra di sopra; sotto resta la malta. Quali lastre mancano è schema; prima macchie tonde, la «tuta mimetica» */
DEGRADO=DEGRADO.replace('PIE_COPRE',PIE_ON?'pieH*=1.0-coP; pieT*=1.0-coP;':'').replace('LASTRE_CADUTE',PIE_ON?['float pS=smoothstep(0.6,0.72,vColor.b/max(vColor.r,0.001))*(1.0-smoothstep(0.02,0.05,fwA))*step(vTipo,0.01)*(1.0-step(0.5,abs(vFila)))*step(length(fwidth(vNor)),0.05); if(pS>0.0){ vec2 sS=vec2(0.36,0.18)*uFotoP.z; vec2 gS=cA/sS; float rS=floor(gS.y); gS.x+=0.5*rS; vec2 iS=floor(gS); vec2 fS=gS-iS;',
  ' vec2 cS=(iS+0.5-vec2(0.5*rS,0.0))*sS; vec4 mS=textureLod(tMacchieR,cS/6.0+0.37,0.0); vec4 mT2=textureLod(tMacchieR,cS/2.1+0.81,0.0); float nS=0.5+1.15*(0.72*textureLod(tMacchieR,cS/11.0+0.13,0.0).g+0.28*mS.g-0.5)+0.10*(mT2.b-0.5)+0.05*(rmH(vec3(iS,3.0))-0.5); float lS=step(tI,nS);',
  ' vec2 dS=fS*sS; float suS=(1.0-fS.y)*sS.y; bS=lS*max(1.0-smoothstep(0.0,0.006+fwA,suS),0.7*(1.0-smoothstep(0.0,0.003+fwA,dS.x))); cI=mix(cI,lS,pS); }'].join(NL):'float pS=0.0;');
var LEGNO='if(rmLegno>0.5) diffuseColor.rgb=mix(vec3(0.03,0.026,0.022),vec3(0.2,0.135,0.085)*(0.45+0.35*rmLegno)*(1.0-0.3*clamp(uVerde,0.0,1.0)),rmLegnoT)*diffuse;';      // l'orditura del tetto sotto i coppi caduti (si veda orditura): tinta dello stato del monumento, non del coppo
/* uPulito (0-1, 26 novembre 2026): un edificio che torna in uso dopo un abbandono (RM.rovina, RIUSO in js/monumenti.js) viene ripulito: erba, muschio, rovi del recinto e
   macchie verdi spariscono con uPulito, mentre sporco, colature, umido, bronzo brunito e intonaco caduto restano secondo uVerde e uIntonaco, che RM.rovina abbassa
   solo in parte. Nucleo della muratura (si veda taglio): calcestruzzo grigio-bruno a zone di tre-cinque metri, più giallo dove prevale il tufo, e da vicino le scaglie
   di tufo e di mattone; la tinta dello stato del monumento lo scurisce come il resto. Il colore è una resa del calcestruzzo romano, non una misura. */
var NUCLEO=['if(rmRotto>0.5 && vNor.y<-0.6){ vec3 nuC=mix(vec3(0.4,0.37,0.32),vec3(0.52,0.45,0.34),rmN(vec3(vLoc.xz*2.0,31.0)));',      // il fondo dei solidi aperti (normale in giù vista da sopra): il pavimento della sala sotto le macerie, o la rottura del muro
  '  float fwN=fwidth(vLoc.x)+fwidth(vLoc.z); float kN=1.0-smoothstep(0.02,0.06,fwN); nuC*=0.68+0.45*mix(0.5,rmN(vec3(vLoc.xz*5.0,33.0)),1.0-smoothstep(0.05,0.15,fwN));',      // mucchi e avvallamenti di due metri; le scaglie solo da vicino: da lontano brulicherebbero
  '  if(kN>0.0){ float sN=rmN(vec3(vLoc*24.0+3.1)); nuC=mix(nuC,mix(vec3(0.3,0.27,0.23),sN>0.62?vec3(0.6,0.36,0.25):vec3(0.62,0.55,0.4),smoothstep(0.55,0.7,sN)),kN*0.6*abs(sN-0.5)*2.0); }',
  '  diffuseColor.rgb=nuC*diffuse; }'].join(NL);
/* ROTTO (22 dicembre 2026, notte; l'utente: «Le rovine anche vanno migliorate»): sotto la rottura di un muro il paramento (cortina di mattoni o blocchi) è caduto per una fascia
   a orlo frastagliato, e si vede il nucleo: calcestruzzo grigio con scaglie di tufo e di mattone, più arretrato, con l'ombra dell'orlo. Le facce interne dei muri aperti dal taglio
   mostrano il nucleo fino a quattro metri: così un muro rotto si legge pieno e non cavo. Muri romani a nucleo e paramento: tecnica nota; quanto paramento manchi e dove è una resa.
   Solo sui muri dei monumenti che crollano (uRovina); ?rotto=prima lo toglie. */
var ROTTO=/[?&]rotto=prima/.test(location.search)?'':['{ vec2 rbP=abs(vNor.x)>abs(vNor.z)?vLoc.zy:vLoc.xy; float rbF=max(fwidth(rbP.x),fwidth(rbP.y))+0.00001;',
  'if(rmBordo<0.45 && vTipo<0.5 && abs(vNor.y)<0.7 && abs(vFila)<0.5 && uCant>0.999){ float rbV=1.0-smoothstep(0.012,0.03,rbF);',
  '  float rbN=0.7*rmN(vec3(rbP*vec2(5.0,3.5),41.0))+0.3*mix(0.5,rmN(vec3(rbP*21.0,43.0)),rbV);',
  '  float rbD=(rmRotto>0.5?0.42:0.03+0.34*smoothstep(0.38,0.75,rbN))-rmBordo; float rbK=smoothstep(-rbF,rbF,rbD);',
  '  if(rbK>0.0){ float rbA=rmN(vec3(rbP.x*24.0,rbP.y*36.0,3.0)); vec3 rbC=mix(vec3(0.36,0.33,0.285),vec3(0.47,0.42,0.34),rmN(vec3(rbP*2.3,31.0)));',
  '    rbC=mix(rbC,vec3(0.5,0.29,0.2),rbV*smoothstep(0.66,0.74,rbA)); rbC=mix(rbC,vec3(0.56,0.5,0.37),rbV*smoothstep(0.34,0.27,rbA)); rbC*=0.88+0.24*rbN;',
  '    float rbS=abs(fract(rbP.y/0.075)-0.5); rbC*=1.0-0.22*rbV*smoothstep(0.42,0.5,rbS);',      // le gettate, a strati di 75 cm
  '    float rbO=rmRotto>0.5?1.0-0.45*smoothstep(0.0,0.42,rmBordo):1.0-0.5*(1.0-smoothstep(0.0,0.012+rbF,rbD));',      // dentro si fa buio scendendo; fuori, l'ombra dell'orlo del paramento
  '    diffuseColor.rgb=mix(diffuseColor.rgb,rbC*diffuse*rbO,rbK*(1.0-0.35*uVerde));'+(PIE_ON?' pieH=mix(pieH,rbV*(0.0035*rbA-0.004),rbK);':'')+' } } }'].join(NL);
/* MOLE (27 novembre 2026; l'utente: «La Roma dell'800 deve sembrare al visitatore una città magnifica in rovine»). Dalla veduta larga dell'800 le grandi moli, di mattone
   scurito e coperte di verde, avevano lo stesso tono del tappeto dei ruderi delle case e non se ne staccavano. Negli anni tardi (uTardoR, da zero nel 560 a uno nel 760) e solo
   da lontano (oltre 1,2 km dall'occhio, piene oltre 4: la vista d'insieme, non la mezza distanza) i muri dei monumenti prendono il doppio
   della luce e i piani un terzo in più: una resa da veduta, come la foschia, che non cambia né forma né stato;
   da vicino e fino al 550 nulla cambia. uMole (1) si spegne dove la cosa non è una mole di muratura (il monte Testaccio, di cocci). */
/* La pietra vecchia nell'ombra (giro 4b, 6 dicembre 2026; riserva 692). Nell'800 la tinta dello stato (TINTA in js/monumenti.js), la patina e il degrado si moltiplicano
   fino a un colore proprio quasi nero, e nelle facce in ombra la curva dei toni lo porta al nero (Castori: 35% dei pixel d'ombra sotto 30 dopo il giro 4a; nelle fotografie
   dell'arco di Severo il marmo vecchio all'ombra aperta resta a 85-90, sotto 30 solo i fondi chiusi dei fornici: misure nel file delle fonti). Qui il colore proprio dei muri
   vecchi ha un pavimento morbido (PV_F della sua luce): sotto si alza, sopra quasi nulla cambia, e la tinta resta la sua. Solo dove c'è la patina (zero fino al 400: il 300
   resta identico) e solo di giorno (rmT, il numero nascosto nell'esposizione: si veda tonoOmbre in js/base.js; zero di notte e nella penombra dell'interno dell'800).
   Il pavimento è una resa nostra regolata sulle fotografie. */
var PV_F=.07;
var PIETRA_V=['#ifdef TONE_MAPPING',
  '{ float pvP=min(1.0,uPatina*vPatI*1.6)*floor(toneMappingExposure/8.0)/64.0;',      // quanto è vecchia la pietra, per quanto è giorno
  '  if(pvP>0.001 && vTipo<0.5 && rmLegno<0.5){ float pvL=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722)); float pvF='+PV_F.toFixed(3)+'*pvP;',
  '    float pvN=pvL+pvF*exp(-pvL/pvF); diffuseColor.rgb=mix(diffuseColor.rgb*min(3.0,pvN/max(pvL,0.0001)),vec3(pvN)*vec3(1.08,1.0,0.88),smoothstep(0.5,0.0,pvL/pvF)*0.5); } }',      // pavimento morbido: a luce zero sale a pvF, a una volta pvF di poco più di un terzo, oltre quasi niente; dove il colore era quasi nero la tinta va verso un grigio caldo
  '#endif'].join(String.fromCharCode(10));
/* L'ombra dei monumenti lasciati (giro 4b bis, 6 dicembre 2026; Castori da terra). Sui monumenti segnati dal degrado (verde, rovina, intonaco caduto) le facce rivolte via dal
   sole erano scese a metà della luce del 300 (Castori: mediana 43 contro 91), mentre al sole a due terzi: il rapporto fra ombra e sole scendeva da 0,44 a 0,33, e le colonne
   in ombra erano nere. La pietra non ha un colore diverso in ombra: qui quelle facce si alzano fino a tre quinti, solo con la patina (zero fino al 400) e solo di giorno.
   Resa nostra, regolata sul rapporto del 300 e sulle fotografie dell'arco di Severo (giro 4b). */
var PIETRA_OMBRA=['#ifdef TONE_MAPPING','#if NUM_DIR_LIGHTS > 0',
  '{ float poP=min(1.0,uPatina*1.6)*floor(toneMappingExposure/8.0)/64.0*clamp(uVerde*1.5+uRovina*2.0+uIntonaco,0.0,1.0);',
  '  if(poP>0.001 && vTipo<0.5 && rmLegno<0.5){ float poS=smoothstep(0.05,0.4,dot((gl_FrontFacing?1.0:-1.0)*normalize(vNormal),directionalLights[0].direction)); diffuseColor.rgb*=1.0+0.6*poP*(1.0-poS); } }',
  '#endif','#endif'].join(String.fromCharCode(10));
/* Giro 4b bis (6 dicembre 2026): la stessa regola per mura, porte, ponti, acquedotti, tombe e chiese minori (conConci), che non hanno il legno dei monumenti (rmLegno) */
var PIETRA_VC=PIETRA_V.replace(' && rmLegno<0.5','');
/* Il sotto della gronda (giro 4b bis, 6 dicembre 2026; la «fessura sotto la cornice» dei Castori). Le falde (C.prototype.falde) sono lastre senza spessore: da terra, sotto la
   gronda, si vedeva il retro della falda col colore dei coppi vecchi rivolto in giù, cioè una riga quasi nera fra la trabeazione e il tetto. Nei templi veri lì c'è il soffitto
   della cornice, di pietra: qui il retro di una copertura rivolto verso il basso prende una tinta di pietra (con la tinta dello stato, diffuse, e un poco della patina). Resa nostra. */
var SOFFITTO=['#ifdef TONE_MAPPING',
  'if(vTipo>0.5 && vTipo<1.5 && uPatina*vPatI>0.001){ float sfY=(gl_FrontFacing?1.0:-1.0)*inversesqrt(dot(vNormal,vNormal))*dot(vNormal,viewMatrix[1].xyz);',
  '  if(sfY<-0.2) diffuseColor.rgb=mix(diffuseColor.rgb,diffuse*vec3(0.52,0.48,0.42)*(1.0-0.3*min(1.0,uPatina*vPatI)),floor(toneMappingExposure/8.0)/64.0); }',      // solo di giorno, come PIETRA_V
  '#endif'].join(NL);
var MOLE='diffuseColor.rgb*=1.0+uTardoR*uMoleR*smoothstep(120.0,400.0,length(vViewPosition))*(0.3+1.0*(1.0-smoothstep(0.3,0.7,abs(vNor.y))));';
/* VIVA (27 novembre 2026, stessa veduta; si veda RM.veduta in js/base.js): dalla vista d'insieme degli anni tardi un monumento ancora in uso (senza crolli, spoglio, verde,
   crepe né intonaco caduto: le chiese, le basiliche, il Pantheon chiesa) ha i muri un poco più chiari e il tetto intero di coppi di un rosso più pulito, così si stacca dalle
   rovine attorno. Stesse soglie di MOLE (oltre 1,2 km dall'occhio, dal 560): una resa da veduta detta nel piede; da vicino, a mezza distanza e fino al 550 nulla cambia. */
var VIVA=['{ float vvD=uTardoR*uMoleR*smoothstep(120.0,400.0,length(vViewPosition))*(1.0-smoothstep(0.02,0.1,uRovina+uSpoglio+uVerde+uCrepe+uIntonaco));',
  '  if(vvD>0.0){ vec3 vvC=diffuseColor.rgb; float vvS=smoothstep(0.35,0.65,abs(vNor.y)); float vvR=vvS*(1.0-smoothstep(0.93,0.99,abs(vNor.y)))*smoothstep(1.8,2.6,vvC.r/max(vvC.g,0.01));',      // le falde di coppi: in pendio (non i piani: l'arena del Circo, i pavimenti) e rosso mattone (non la sabbia né il marmo caldo)
  '    vec3 vvT=mix(vec3(0.8,0.71,0.55),vec3(0.5,0.085,0.035),vvR); vvT*=clamp(0.55+0.45*dot(vvC,vec3(0.3,0.59,0.11))/dot(vvT,vec3(0.3,0.59,0.11)),0.55,1.3);',      // muri color di calce chiara, coppi rosso mattone (in luce lineare)
  '    diffuseColor.rgb=mix(vvC,vvT,vvD*mix(0.35*(1.0-vvS),0.6,vvR)); } }'].join(String.fromCharCode(10));
/* IL RUMORE GIÀ PRONTO (28 novembre 2026, terzo giro della fluidità; l'utente: «prima reggeva i 60 anche in qualità massima»). Sul banco a «massima» la scheda grafica
   spendeva 4-6,6 millesimi per ciascuno dei rami del degrado dei ruderi (crepe, rovina, verde, intonaco): ogni rmN, il rumore a valori, faceva otto seni per pixel, e un
   pixel di rudere ne chiede da sei a dieci. Dove c'è WebGL2 rmN legge una trama 3D di 64 x 64 x 64 valori, fatti una volta con la stessa formula di rmH, e la sfumatura
   fra un nodo e l'altro la fa il filtro lineare della scheda grafica, letto nel punto spostato dalla stessa curva f*f*(3-2f): è lo stesso rumore (stessa grana, stessa scala,
   stessa distribuzione), con altri numeri nei nodi (i seni del JavaScript non sono quelli della scheda grafica) e che si ripete ogni 64 nodi (da 280 m in su secondo la scala
   del ramo). Le macchie restano dello stesso tipo, grandezza e quantità, in posti diversi. ?rumore=calcolo rimette il rumore calcolato (per le prove). */
var PIE_TEX=null, ROC_TEX={value:null}, MURI_NO={value:0};      // uMuri: la superficie a tufo, mattoni e terra su trama vera vale solo per i monumenti di MURI_VERI (js/monumenti.js): il colore da solo non dice il materiale (28 dicembre 2026: gli archi di Massenzio diventavano di tufo)
(function(){ var q=new THREE.DataTexture(new Uint8Array([128,128,128,255]),1,1,THREE.RGBAFormat,THREE.UnsignedByteType); q.needsUpdate=true; ROC_TEX.value=q; new THREE.TextureLoader().load(RM.piccolo?'img/roccia-512.jpg':'img/roccia.jpg',function(x){ x.wrapS=x.wrapT=THREE.RepeatWrapping; x.minFilter=THREE.LinearMipmapLinearFilter; x.anisotropy=Math.min(4,RM.renderer.capabilities.getMaxAnisotropy()); ROC_TEX.value=x; }); })();
if(PIE_ON){ (function(){
  var N=(RM.telDef||RM.piccolo)?256:512, d=new Uint8Array(N*N*4), R=new Float32Array(N*N), G=new Float32Array(N*N), B=new Float32Array(N*N), A=new Float32Array(N*N), x, y, k;
  function hs(i,j,s){ var h=(Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(s,1442695041))|0; h=Math.imul(h^(h>>>13),1274126177); return ((h^(h>>>16))>>>0)/4294967296; }
  function vn(px_,py_,PX,PY,s){ var i=Math.floor(px_), j=Math.floor(py_), fx=px_-i, fy=py_-j; fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy); var i0=((i%PX)+PX)%PX, i1=(i0+1)%PX, j0=((j%PY)+PY)%PY, j1=(j0+1)%PY;
    var a=hs(i0,j0,s), b=hs(i1,j0,s), c=hs(i0,j1,s), e=hs(i1,j1,s), t=a+(b-a)*fx; return t+((c+(e-c)*fx)-t)*fy; }
  function sm(a,b,x){ var t=Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t); }
  for(y=0;y<N;y++) for(x=0;x<N;x++){ var u=(x+.5)/N, v=(y+.5)/N; k=y*N+x;
    var b1=vn(u*2,v*22,2,22,1), b2=vn(u*5,v*60,5,60,2), b3=vn(u*3,v*140,3,140,3), nuv=vn(u*5,v*7,5,7,21), lam=0.5+0.22*(b1-.5)+0.13*(b2-.5)+0.06*(b3-.5)+0.34*(nuv-.5);      // travertino: letto a bande
    var q=0.62*vn(u*46,v*82,46,82,4)+0.38*vn(u*88,v*150,88,150,5), thr=0.75-0.16*(0.5-b1)-0.1*(0.5-nuv), pore=sm(thr,thr+0.12,q);      // pori allungati, più fitti nelle bande scure
    R[k]=lam-0.32*pore;
    var ww=v*6+u*2+2.6*vn(u*2,v*2,2,2,6)+1.1*vn(u*6,v*5,6,5,7)+0.3*vn(u*21,v*19,21,19,8), fr=Math.abs(ww-Math.floor(ww)-0.5)*2, st=hs(Math.floor(ww),0,9), zn=sm(0.25,0.75,vn(u*2,v*3,2,3,10));      // marmo: vene grigie parallele, ravvicinate, ognuna con la sua forza; a zone
    G[k]=0.5-0.3*(1-sm(0,0.05,fr))*(0.2+0.8*st)*zn-0.16*(1-sm(0,0.7,fr))*st*zn+0.42*(vn(u*4,v*4,4,4,11)-.5)+0.24*(vn(u*9,v*9,9,9,12)-.5)+0.12*(vn(u*23,v*23,23,23,22)-.5);
    B[k]=0.5+0.55*(vn(u*90,v*90,90,90,13)-.5)+0.35*(vn(u*210,v*210,210,210,14)-.5);      // grana fine e usura
    A[k]=sm(0.3,0.8,0.65*vn(u*36,v*1.5,36,2,15)+0.35*vn(u*14,v*3,14,3,16));      // colature verticali
  }
  function norm(C,sd){ var m=0, s2=0, i; for(i=0;i<C.length;i++) m+=C[i]; m/=C.length; for(i=0;i<C.length;i++) s2+=(C[i]-m)*(C[i]-m); var g=sd/Math.sqrt(s2/C.length); for(i=0;i<C.length;i++) C[i]=Math.min(1,Math.max(0,0.5+(C[i]-m)*g)); }
  norm(R,0.12); norm(G,0.11); norm(B,0.12); norm(A,0.16);
  for(k=0;k<N*N;k++){ d[k*4]=Math.round(R[k]*255); d[k*4+1]=Math.round(G[k]*255); d[k*4+2]=Math.round(B[k]*255); d[k*4+3]=Math.round(A[k]*255); }
  var t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat,THREE.UnsignedByteType); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true;
  t.anisotropy=Math.min(2,RM.renderer.capabilities.getMaxAnisotropy()); t.needsUpdate=true; PIE_TEX={value:t}; })(); }
var RUM3=null;
if(RM.VESTE && THREE.DataTexture3D && !/[?&]rumore=calcolo/.test(location.search)){
  var R3=64, d3=new Uint8Array(R3*R3*R3), x3, y3, z3;
  for(z3=0;z3<R3;z3++) for(y3=0;y3<R3;y3++) for(x3=0;x3<R3;x3++){ var s3=Math.sin(x3*127.1+y3*311.7+z3*74.7)*43758.5453; d3[(z3*R3+y3)*R3+x3]=Math.round(255*(s3-Math.floor(s3))); }
  var t3=new THREE.DataTexture3D(d3,R3,R3,R3); t3.format=THREE.RedFormat; t3.type=THREE.UnsignedByteType; t3.minFilter=t3.magFilter=THREE.LinearFilter;
  t3.wrapS=t3.wrapT=t3.wrapR=THREE.RepeatWrapping; t3.unpackAlignment=1; t3.generateMipmaps=false; t3.needsUpdate=true; RUM3={value:t3};
}
/* Archi da vicino (5 dicembre 2026; si veda «Archi da vicino» in src/testi/topografia-fonti.md). Sulle facciate degli archi che esistono ancora il chiaroscuro di una fotografia
   libera (Wikimedia Commons, elenco in src/immagini/archi.md): la foto, raddrizzata sul disegno del monumento, è divisa per la sua media locale (luce e ombre larghe se ne
   vanno, restano rilievi, giunti, scritte, macchie) e codificata attorno a 0,5; qui moltiplica il colore del modello, che resta il suo. Proiezione piana sulle facce rivolte a +z
   e -z del monumento (uFotoS e uFotoN: angolo e passo nell'atlante; uFotoBox: il riquadro del disegno coperto dalla foto); da 80 a 150 m sfuma, oltre non c'è (le mipmap
   tendono comunque a 0,5). Una trama sola per tutti (img/archi/atlante.jpg, scaricata dopo il primo disegno: fino ad allora uFotoG è zero e gli archi restano come prima). */
RM.fotoArchi={tex:{value:null}, g:{value:0}};
var FOTO_MODO=/[?&]archifoto=0/.test(location.search)?0:2;      // ?archifoto=0 spegne le fotografie (per le prove). Al passo 0 si sono provati anche il colore della foto (modo 1) e un rilievo dalla foto (modo 3): scartati, si veda il file delle fonti
RM.fotoArchi.modo=FOTO_MODO;
var FOTO_P0={value:new THREE.Vector4(0,1,.3333,0)};      // spenta; conci di 1,2 x 0,6 m (giro 4a: prima 1, cioè 3,6 x 1,8 m)
var FOTO_D='uniform sampler2D tFoto; uniform float uFotoG; uniform vec4 uFotoP; uniform vec4 uFotoBox; uniform vec4 uFotoS; uniform vec4 uFotoN;';      // uFotoP: accesa, forza, conci
var FOTO_W=['float fwF=0.0; vec2 uvF=vec2(0.0);',
  'if(uFotoP.x*uFotoG>0.5 && vFascia<0.5){ vec2 csF=vec2(cos(uFotoP.w),sin(uFotoP.w)); float nzF=csF.y*vNor.x+csF.x*vNor.z;',      // uFotoP.w: l'arco girato dentro il suo monumento (luogo in js/monumenti.js)
  '  vec2 stF=(vec2(csF.x*vLoc.x-csF.y*vLoc.z,vLoc.y)-uFotoBox.xy)/(uFotoBox.zw-uFotoBox.xy);',
  '  if(abs(nzF)>0.7 && stF.x>0.0 && stF.x<1.0 && stF.y>0.0 && stF.y<1.0){ vec4 tlF=csF.y*vLoc.x+csF.x*vLoc.z>0.0?uFotoS:uFotoN; uvF=tlF.xy+tlF.zw*stF;',      // la facciata si sceglie dal lato in cui sta, non dalla normale: muroForato disegna le due fronti con lo stesso verso
  '    fwF=tlF.w>0.0?1.0-smoothstep(8.0,15.0,length(vMondo-uOcchio)):0.0; } }'].join(String.fromCharCode(10));
var FOTO_C=FOTO_MODO?['if(fwF>0.0){ float cF=texture2D(tFoto,uvF).r; float soF=0.0;',
    '  #if NUM_DIR_LIGHTS > 0',
    '  soF=smoothstep(0.05,0.4,dot((gl_FrontFacing?1.0:-1.0)*normalize(vNormal),directionalLights[0].direction));',      // al sole il chiaroscuro conta di più: la curva dei toni schiaccia i chiari, e nella foto le ombre dei rilievi sono più nette
    '  #endif',
    '  diffuseColor.rgb*=max(0.05,1.0+fwF*uFotoP.y*(1.0+0.8*soF)*(cF-0.5)*2.0); }'].join(String.fromCharCode(10)):'';
if(!FOTO_MODO) FOTO_W='float fwF=0.0;';
/*TUFO*/
/* LA SUPERFICIE DELLE ROVINE DA VICINO (28 dicembre 2026): tufo a blocchi consumati, mattoni irregolari, nucleo a scaglie, terra coi sassi, pezzi caduti. Un blocco solo, verso la fine del programma, dove i valori vivi sono pochi:
   i quattro blocchi sparsi in mezzo ai conci costavano dal 21 al 30 per cento a fotogramma. Aspetto letto su fotografie (mura Serviane a Termini, Wikimedia Commons); quanto e dove è resa. */
var MURI_V=!PIE_ON?'':[
  'if(uMuri*uPatina>0.5){ vec3 aW=abs(vNor)*1.0003; vec2 qW=aW.y>0.65?vLoc.xz:(aW.x>aW.z?vLoc.zy:vLoc.xy); vec2 gxW=dFdx(qW)*4.16667; vec2 gyW=dFdy(qW)*4.16667; float viW=1.0-smoothstep(0.045,0.12,max(length(gxW),length(gyW)));',
  'if(viW>0.0 && vFascia<0.5 && abs(vFila)<0.5 && vLodR<0.0005 && (vTipo<0.045 || (vTipo>0.479 && vTipo<0.487) || abs(vTipo-2.25)<0.1)){',
  '  vec3 vcW=vColor.rgb*1.0007+0.00003; float rW=vcW.g/vcW.r; float bW=vcW.b/vcW.r; float tpW=0.0;',      // 1 tufo, 2 mattone, 3 terra, 4 nucleo, 5 pezzo caduto
  '  if(vTipo<0.045){ if(aW.y<0.65){ if(rW>0.5 && rW<0.7 && bW>0.29 && bW<0.4) tpW=2.0; else if(vTipo<0.01 && rW>0.7 && rW<0.9 && bW>0.36 && bW<0.625 && abs(rW-0.8125)+abs(bW-0.51)>0.03) tpW=1.0; } else if(rW>0.5 && rW<0.7 && bW>0.29 && bW<0.4 && vNor.y*(gl_FrontFacing?1.0:-1.0)<0.0){ tpW=2.0; qW=qW.yx; gxW=gxW.yx; gyW=gyW.yx; } else if(vTipo<0.01 && rW>0.7 && rW<0.9 && bW>0.36 && bW<0.625) tpW=3.0; }',
  '  else if(vTipo>1.0 || (vNor.y*(gl_FrontFacing?1.0:-1.0)>0.6)) tpW=vTipo>1.0||rW>0.7?3.0:5.0; else if(vTipo>0.485 && rW>0.86) tpW=0.0; else tpW=(vTipo>0.4825 && vTipo<0.4845)?4.0:5.0;',
  '  if(tpW>0.5){ float luW=mix(dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)),0.8*dot(vcW,vec3(0.299,0.588,0.113)),0.55); vec2 sW=tpW<1.5?vec2(0.12,0.06):vec2(0.03,0.0058); vec2 cW=qW/sW; vec4 hW=vec4(0.0); float dW=1.0; float fyW=0.5; float spW=0.0; float saW=0.0;',
  '    if(tpW<2.5){ float yW=floor(cW.y); if(tpW<1.5) cW.x+=0.5*yW; else { cW.x*=1.0-0.5*step(mod(yW,18.0),0.5); cW.x+=fract(sin(yW*78.233)*43758.5453); } float lW=fract(cW.x); fyW=cW.y-yW; cW=vec2(floor(cW.x),yW); dW=min((0.5-abs(lW-0.5))*sW.x,(0.5-abs(fyW-0.5))*sW.y)*0.18/sW.y;',
  '      if(tpW<1.5){ float h0=fract(sin(dot(cW,vec2(41.3,289.1)))*43758.5453); if(h0<0.3){ float stW=0.35+h0; dW=min(dW,abs(lW-stW)*0.36); cW.x+=0.5*step(stW,lW); } }',      // tre conci su dieci divisi in due: le teste fra i tagli
  '      hW=fract(sin(vec4(dot(cW,vec2(269.5,183.3)),dot(cW,vec2(113.5,271.9)),yW*61.7,yW*61.7+61.7))*43758.5453); spW=0.6*hW.x+0.45*hW.z; saW=0.6*fract(sin(dot(vec2(floor(qW.x/0.12+0.5*(yW+1.0)),yW+1.0),vec2(269.5,183.3)))*43758.5453)+0.45*hW.w; }',
  '    vec2 zW=tpW<1.5?vec2(1.0,0.41):tpW<2.5?vec2(0.8,0.33):tpW<3.5?vec2(0.8,0.27):tpW<4.5?vec2(1.15,0.29):vec2(1.3,0.45); vec3 fW=textureGrad(tRoccia,qW*4.16667*zW.x+(tpW<1.5?hW.xy*7.0:vec2(0.0)),gxW*zW.x,gyW*zW.x).rgb-0.5; vec3 lgW=textureGrad(tRoccia,qW*4.16667*zW.y+0.4+(tpW<1.5?hW.yx*3.0:vec2(0.0)),gxW*zW.y,gyW*zW.y).rgb-0.5;',
  '    float n1W=ptN(qW*vec2(3.1,4.6)+1.7)-0.5; float n2W=ptN(qW*vec2(9.0,15.0)+6.1)-0.5; vec3 kW; float hhW;',
  '    if(tpW<1.5){ float bdW=dW+0.07*lgW.r+0.016*fW.r; float toW=smoothstep(0.0,0.045,bdW); float suW=(1.0-fyW)*0.18; float diW=clamp(saW-spW,0.0,1.0);',
  '      float omW=smoothstep(0.04,0.22,diW)*(1.0-smoothstep(0.0,0.016+0.11*diW,suW+0.05*lgW.r)); float crW=0.88*smoothstep(0.40,0.62,0.55*spW+0.22*fyW+1.3*n1W+0.67*n2W+0.5*lgW.r+0.15);',      // l'ombra del concio che sporge sopra; la crosta grigio-bruna
  '      kW=mix(mix(vec3(1.5,1.24,0.82),vec3(1.34,1.18,0.92),hW.y),mix(vec3(0.60,0.53,0.41),vec3(0.80,0.69,0.52),hW.x),crW)*1.12*(1.0+0.72*fW.r+1.35*lgW.r)*(0.3+0.7*smoothstep(0.0,0.013,bdW))*(1.0-0.74*omW)*(0.75+0.25*toW)*(1.0+0.22*(1.0-omW)*(1.0-smoothstep(0.0,0.03,suW))); hhW=0.0028*toW+0.0034*lgW.r; }',
  '    else if(tpW<2.5){ float faW=max(smoothstep(0.20,0.48,length(vec2(gxW.y,gyW.y))*41.4),smoothstep(0.20,0.48,length(vec2(gxW.x,gyW.x))*8.0)); hW.y=mix(hW.y,0.5,faW); float erW=smoothstep(0.08,0.20,lgW.r+0.6*n1W+0.35*fW.r+0.2*(hW.y-0.5)); float jW=mix(smoothstep(0.051,0.021,dW+0.010*fW.r),0.42,faW)*(1.0-smoothstep(0.03,0.09,max(length(gxW),length(gyW))));',      // i mattoni mangiati, la malta: chiara dove tiene, vuota dove se n'è andata
  '      kW=mix(hW.x<0.42?vec3(1.40,0.91,0.60):hW.x<0.70?vec3(1.30,0.97,0.68):hW.x<0.88?vec3(1.24,1.04,0.72):vec3(1.00,0.86,0.72),vec3(1.295,0.944,0.658),faW)*(0.72+0.56*hW.y)*(1.0-0.35*erW); kW=mix(kW,mix(vec3(1.28,1.16,0.94),vec3(0.42,0.36,0.30),smoothstep(-0.12,0.10,n1W+0.4*lgW.r)),0.9*jW)*1.18*(1.0+0.45*fW.r+0.45*lgW.r); hhW=-0.0005*jW; }',
  '    else if(tpW<3.5){ luW=mix(clamp(luW,0.03,0.42),0.17,0.65); float veW=smoothstep(0.0,0.14,0.9*n1W+0.55*n2W+0.35*fW.g-0.03); kW=mix(vec3(1.30,1.06,0.72),vec3(0.90,1.00,0.50),0.7*veW)*(1.0+1.35*fW.g+1.2*lgW.g)*(1.0+0.6*n2W); hhW=0.0018*fW.g+0.0060*lgW.g; }',
  '    else if(tpW<4.5){ luW=0.62*mix(luW,0.22,0.5); kW=mix(vec3(1.24,1.04,0.74),vec3(1.42,1.00,0.66),smoothstep(0.05,0.25,fW.b))*(1.0+2.1*fW.b+1.0*lgW.r)*(1.0+0.5*n1W); hhW=0.0012*fW.b+0.0022*lgW.r; }',
  '    else { float mW=step(rW,0.72); float gmW=step(0.485,vTipo)*step(rW,0.85); kW=mix(diffuseColor.rgb/max(luW,0.001),mix(vec3(1.18,1.02,0.78),vec3(1.62,1.02,0.66),mW),0.75*gmW)*(1.0+mix(0.9,0.6,mW)*fW.r+mix(0.8,0.6,mW)*lgW.r); hhW=mix(0.0016,0.0009,mW)*lgW.r; }',      // i mattoni a raggio degli archi e la loro malta, della stessa pasta dei muri
  '    diffuseColor.rgb=mix(diffuseColor.rgb,luW*kW,viW); pieH=mix(pieH,hhW,viW); } } }'].join(String.fromCharCode(10));
var CONCI_R=CONCI_T.replace('MARMO',MARMI_CURIA).replace(/CK/g,'uFotoP.z').replace(/KF/g,'(1.0-0.9*fwF)');      // uFotoP.z: la grandezza dei conci finti (1 = quella di prima; gli archi 0,4, a misura d'uomo)
var DICHIARA3=RUM3?DICHIARA.replace(/float rmN\(vec3 p\)\{[^}]*\}/,'uniform highp sampler3D tRum3; float rmN(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f); return textureLod(tRum3,(i+f+0.5)*0.015625,0.0).r; }'):DICHIARA;
RM.rumorePronto=!!RUM3 && DICHIARA3!==DICHIARA;      // per le prove
RM.rumore3=RM.rumorePronto?RUM3:null;      // anche per il degrado delle case (cN in js/citta.js)
/* lo stesso per ptN, il rumore piano della patina (mura, chiese, ponti e monumenti): la fetta z=0 della stessa trama */
var PAT_FD3=RM.rumorePronto?PAT_FD.replace(/float ptN\(vec2 p\)\{[^}]*\}/,'uniform highp sampler3D tRum3P; float ptN(vec2 p){ vec2 i=floor(p); vec2 f=fract(p); f=f*f*(3.0-2.0*f); return textureLod(tRum3P,vec3((i+f+0.5)*0.015625,0.0078125),0.0).r; }'):PAT_FD;
if(PAT_FD3===PAT_FD) PAT_FD3=null;
/* I vani (6 dicembre 2026, giro 4a; la rassegna coi voti: «aperture nere senza nulla dentro»). Porte, finestre e archi disegnati come una lastra scura (P.ombra) erano di un
   nero pieno, e quelle sulle facce al sole prendevano il sole come un muro. Un vano mostra l'interno, dove il sole non entra: qui la lastra non riceve la luce diretta (il sole),
   solo quella del cielo e del suolo, ed è un bruno scuro (VANO) che resta più buio della faccia in ombra attorno ma non è un buco nero. Solo sulle facce verticali: la pietra nera
   del Lapis Niger, che è un piano, resta com'era. Dove il vano è geometria vera (un fornice aperto) non cambia nulla. */
/* I vani con profondità (giro 4b, 6 dicembre 2026; riserve 691 e 699). La lastra bruna era di una tinta sola. Ora i vani fatti con B.vano (porte, finestre, archi chiusi: quasi
   tutti) portano nel colore il posto del vertice dentro l'apertura (VANO_DR attraverso, VANO_DB in altezza: si veda C.prototype.vano) e lo shader ci dipinge l'ombra dell'imbotte:
   più buio in alto, sotto l'architrave o l'arco, più chiaro verso la soglia, che prende la luce riflessa dal suolo; e, se il sole batte sulla facciata, più buio verso il lato da cui
   viene il sole, dove lo stipite fa ombra dentro. Nessuna geometria e nessun programma in più. Le lastre scure fatte con una scatola (pochi casi) restano di una tinta sola.
   Vale anche per tombe, porte, ponti e chiese minori (conConci), che prima restavano nere piene. Di notte la tinta resta quella buia di prima moltiplicata per poco. Resa nostra. */
var VANO_DR=.012, VANO_DB=.012, VANO_B0=.003, VANO_G=.0008, VANO_X=.0013;      // VANO_X: la transenna delle chiese (INFISSI_T)

/* GLI INFISSI (23 dicembre 2026, notte). Porte e finestre dei monumenti erano lastre brune: da vicino il difetto più ripetuto della città. Ora la porta ha due battenti a riquadri con le borchie e la
   finestra un telaio di pietra a scomparti con lastrine chiuse; tutto nello shader, senza geometria né programmi in più, e da lontano sfuma nella tinta media. Sugli edifici lasciati (uVerde, uRovina)
   battenti e telai non ci sono più e resta il vano. I Romani avevano porte a riquadri, di bronzo o di legno, e finestre a transenna con lastre di vetro o di pietra trasparente: numero e misura di
   riquadri e scomparti sono uno SCHEMA uguale per tutti. ?infissi=no torna a prima. */
var INFISSI_SI=!RM.telDef&&!/[?&]infissi=no/.test(location.search);
function INFISSI_T(rov){ return !INFISSI_SI?'':[VANO_FONDO(rov),'if(rmVano>0.5 && abs(vaD.g)>0.0004 && vaD.b>0.0015){ float inU=clamp(vaD.r/'+VANO_DR.toFixed(4)+',0.0,1.0), inT=clamp((vaD.b-'+VANO_B0.toFixed(4)+')/'+VANO_DB.toFixed(4)+',0.0,1.0);',
  '  float inH=length(vec2(dFdx(vLoc.y),dFdy(vLoc.y)))/max(length(vec2(dFdx(inT),dFdy(inT))),0.000001), inW=length(vec2(length(dFdx(vLoc.xz)),length(dFdy(vLoc.xz))))/max(length(vec2(dFdx(inU),dFdy(inU))),0.000001);',
  '  inH=clamp(inH,0.05,3.0); inW=clamp(inW,0.05,2.0); float inF=max(length(vec2(length(dFdx(vLoc.xz)),length(dFdy(vLoc.xz)))),length(vec2(dFdx(vLoc.y),dFdy(vLoc.y))));',
  rov?'  float inS=1.0-smoothstep(0.1,0.35,uVerde+uRovina*1.5);':'  float inS=1.0;',
  /* 26 dicembre 2026: LE TRANSENNE DELLE CHIESE. Una lastra traforata a fori tondi con le lastrine di selenite, più chiara del muro: prima le chiese dell'800 avevano finestre nere. Fonti: Liber Pontificalis II,
     p. 10 (San Pietro sotto Leone III, lastre di gesso trasparente); Muñoz 1938, p. 33 (Santa Sabina, transenne di selenite); Rohault de Fleury (Sant'Agnese, una transenna di legno a fori tondi).
     Il disegno dei fori, la misura e l'uso in tutte le chiese e in tutti gli anni sono SCHEMA. Sta vicino al filo di fuori: riceve il sole (rmVano a zero). */
  '  vec3 inC; if(vaD.g<-0.00105){ vec2 nn=max(vec2(2.0),floor(vec2(inW,inH)/0.032+0.5)), ce=vec2(inW,inH)/nn, gg=fract(vec2(inU,inT)*nn), id=floor(vec2(inU,inT)*nn);',
  '    float rr=length((gg-0.5)*ce)/min(ce.x,ce.y), wr=inF/min(ce.x,ce.y), lo=smoothstep(0.35,0.9,wr), fo=mix(1.0-smoothstep(0.37-0.5*wr,0.37+0.5*wr,rr),0.42,lo), ri=fract(sin(dot(id,vec2(41.3,289.1)))*43758.5);',
  '    vec3 la=vec3(0.41,0.375,0.31)*(1.0-0.22*(1.0-lo)*(1.0-smoothstep(0.4,0.52,rr))*step(0.5,gg.y)); inC=mix(la,vec3(0.135,0.132,0.112)*(1.0+(0.7*ri-0.35)*(1.0-lo)),fo)*clamp(0.35+0.62*vaK,0.4,1.05); rmVano*=1.0-inS; }',
  '  else if(vaD.g<0.0){',      // la finestra: scomparti di circa 45 x 55 cm
  '    vec2 nn=max(vec2(2.0),floor(vec2(inW/0.045,inH/0.055)+0.5)), ce=vec2(inW,inH)/nn, gg=fract(vec2(inU,inT)*nn), id=floor(vec2(inU,inT)*nn); vec2 dd=(0.5-abs(gg-0.5))*ce; float hb=0.0042;',
  '    vec2 bb=1.0-smoothstep(vec2(hb-0.5*inF),vec2(hb+0.5*inF),dd); float ba=max(bb.x,bb.y), lo=smoothstep(0.3,0.8,inF/ce.x); ba=mix(ba,1.0-(1.0-2.0*hb/ce.x)*(1.0-2.0*hb/ce.y),lo);',
  '    float ri=fract(sin(dot(id,vec2(41.3,289.1)))*43758.5); vec3 ve=vec3(0.075,0.092,0.090)*(0.65+0.8*ri*(1.0-lo)+0.25*gg.y)*(1.0-0.45*smoothstep(0.62,0.95,gg.y)*(1.0-lo));',
  '    inC=mix(ve,vec3(0.36,0.335,0.29)*(0.85+0.15*vaK),ba); }',
  '  else {',      // la porta: due battenti, riquadri alti circa 1 m, telaio in rilievo, borchie agli incroci
  '    float lw=inW*0.5, u2=abs(inU-0.5)*2.0, nr=max(3.0,floor(inH/0.10+0.5)), rh=inH/nr, gy=fract(inT*nr); vec2 dd=vec2((0.5-abs(u2-0.5))*lw,(0.5-abs(gy-0.5))*rh); float d=min(dd.x,dd.y), hb=min(0.013,lw*0.16);',
  '    float te=1.0-smoothstep(hb-0.5*inF,hb+0.5*inF,d), sm=smoothstep(hb,hb+0.006,d), lo=smoothstep(0.004,0.02,inF); float su=(gy>0.5?1.0:-1.0)*step(dd.y,dd.x);',      // su: lo smusso di sotto prende luce, quello di sopra è in ombra
  '    float to=mix(1.0+0.28*te-0.12*sm-(1.0-te)*(1.0-sm)*0.45*su,1.03,lo); float fe=1.0-smoothstep(0.0012,0.0012+inF,u2*lw); to*=1.0-0.75*fe*(1.0-lo);',
  '    vec2 bo=vec2(dd.x-hb*0.5,dd.y); float rb=length(bo), bb=(1.0-smoothstep(0.0042-0.4*inF,0.0042+0.4*inF,rb))*(1.0-lo); to=mix(to,1.75-1.1*smoothstep(-0.003,0.004,(0.5-gy)*rh*0.0+rb-0.001),bb);',
  '    inC=vec3(0.155,0.098,0.052)*to*(0.55+0.45*vaK); }',
  '  diffuseColor.rgb=mix(diffuseColor.rgb,inC,inS); }'].join(String.fromCharCode(10)); }
function VANO_FONDO(rov){ return [
  /* 23 dicembre 2026, notte: il vano aperto ha una profondità. Prima era una campitura marrone. Per ogni pixel si segue lo sguardo dentro l'apertura: lo stipite di mezzo metro, il pavimento che
     prende luce vicino alla soglia e si spegne, il fondo buio. Nessun triangolo in più; quando il vano è grande pochi pixel resta la tinta di VANO_T. Che cosa ci fosse dentro è schema. */
  /[?&]vani=prima/.test(location.search)?'':['if(rmVano>0.5 && vaD.b>0.0015 && (abs(vaD.g)<=0.0004'+(rov?' || uVerde+uRovina*1.5>0.1':'')+')){ float inU=clamp(vaD.r/'+VANO_DR.toFixed(4)+',0.0,1.0), inT=clamp((vaD.b-'+VANO_B0.toFixed(4)+')/'+VANO_DB.toFixed(4)+',0.0,1.0);',
  '  float inFx=length(vec2(length(dFdx(vLoc.xz)),length(dFdy(vLoc.xz)))), inFy=length(vec2(dFdx(vLoc.y),dFdy(vLoc.y))); float inH=clamp(inFy/max(length(vec2(dFdx(inT),dFdy(inT))),0.000001),0.05,3.0), inW=clamp(inFx/max(length(vec2(dFdx(inU),dFdy(inU))),0.000001),0.05,3.0);',
  '  float loA=smoothstep(0.06,0.2,max(inFx,inFy)/inW); if(loA<1.0){ vec3 apN=normalize(vNormal), apS=normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz), apT=normalize(cross(apS,apN)), apR=normalize(-vViewPosition);',
  '  float dx=dot(apR,apT), dy=dot(apR,apS), dz=max(0.02,abs(dot(apR,apN))); float px=inU*inW, py=inT*inH;',      // lo sguardo: attraverso, in alto, verso l'interno
  '  float zx=(dx>0.0?inW-px:px)/max(0.0001,abs(dx))*dz, zy=dy<0.0?py/max(0.0001,-dy)*dz:9.0; float sp=min(0.07,0.35*inW), pr=max(0.3,1.6*inW);',      // zx: dove si incontra lo stipite; zy: dove il pavimento; sp: spessore del muro; pr: fondo
  '  vec3 inA=vec3(0.021,0.0185,0.0165)*(1.25-0.7*inT);',
  '  if(zy<pr) inA+=vec3(0.115,0.098,0.076)*exp(-6.0*zy)*(1.0-smoothstep(0.75*pr,pr,zy)); else inA+=vec3(0.018,0.0155,0.0125)*exp(-1.5*pr);',
  /* 27 dicembre 2026: il cielo entra meno di prima e di più dal basso: il vano era di un bruno uniforme, come una porta di fango */
  /* 26 dicembre 2026 (i giudici: «porte nere come adesivi»): dove il tetto non c'è più il cielo entra: il pavimento di terra e il muro di fondo prendono luce, e sulla soglia c'è un mucchio di terra e pietre. Che cosa ci fosse dentro è schema */
  rov?'  { float inL=smoothstep(0.2,0.7,max(uTetto*1.4,uRovina*1.6)); float mu=0.018+0.05*rmN(vec3(vLoc.xz*13.0,5.0))+0.012*rmN(vec3(vLoc.xz*51.0,7.0)); vec3 teR=vec3(0.235,0.196,0.142)*(0.75+0.5*rmN(vLoc*37.0));':'',
  rov?'    vec3 foR=zy<pr?vec3(0.25,0.212,0.155)*(0.6+0.55*smoothstep(0.0,0.5*pr,zy)):vec3(0.158,0.137,0.112)*(0.4+0.6*clamp((py+dy/dz*pr)/inH,0.0,1.0))*(0.62+0.76*rmN(vec3((px+dx/dz*pr)*8.0,(py+dy/dz*pr)*15.0,2.0)))*(0.74+0.52*rmN(vec3((px+dx/dz*pr)*37.0,(py+dy/dz*pr)*71.0,4.0))); inA=mix(inA,foR*(1.0-0.6*inT),inL*0.66); if(py<mu*inL*min(1.0,inH*2.0)) inA=teR*(0.7+0.5*py/mu); }':'',
  '  float zj=zy<zx?zy:zx; if(zx<sp && zx<=zy) inA=mix(vec3(0.17,0.148,0.12),vec3(0.07,0.06,0.049),zx/sp)*(0.7+0.3*vaK);',
  '  diffuseColor.rgb=mix(inA,diffuseColor.rgb,loA); } }'].join(String.fromCharCode(10))].join(String.fromCharCode(10)); }
var VANO=RM.col(/[?&]vani=prima/.test(location.search)?0x6b5240:0x3a322b), VANO_T=['vec3 vaD=vColor-vec3('+P.ombra.r.toFixed(5)+','+P.ombra.g.toFixed(5)+','+P.ombra.b.toFixed(5)+');',
  'float rmVano=step(abs(vaD.g),0.0015)*step(-0.0015,vaD.r)*step(vaD.r,'+(VANO_DR+.0015).toFixed(4)+')*step(-0.0015,vaD.b)*step(vaD.b,'+(VANO_B0+VANO_DB+.0015).toFixed(4)+')*(1.0-step(0.7,abs(vNor.y)));',
  'float vaK=1.0; if(rmVano>0.5){',
  '  if(vaD.b>'+(VANO_B0*.6).toFixed(4)+'){ float vaU=clamp(vaD.r/'+VANO_DR.toFixed(4)+',0.0,1.0); float vaT=clamp((vaD.b-'+VANO_B0.toFixed(4)+')/'+VANO_DB.toFixed(4)+',0.0,1.0);',      // vaU attraverso, vaT dalla soglia alla cima
  '    vaK=1.5-1.05*smoothstep(0.0,0.9,vaT);',      // soglia chiara, cima buia
  '    #if NUM_DIR_LIGHTS > 0',
  '    vec3 vaN=normalize(vNormal); vec3 vaTg=cross(normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz),vaN); vec3 vaSd=directionalLights[0].direction;',      // vaTg: il verso in cui cresce vaU (alto per normale geometrica, come in C.prototype.vano)
  '    float vaS=dot(vaTg,vaSd); float vaF=smoothstep(0.0,0.3,dot(vaN*(gl_FrontFacing?1.0:-1.0),vaSd));',      // vaF: quanto il sole batte sulla facciata dal lato che si vede
  '    vaK*=1.0-0.55*vaF*smoothstep(0.05,0.5,abs(vaS))*smoothstep(0.3,0.95,vaS>0.0?vaU:1.0-vaU);',      // il lato del sole: l'ombra dello stipite dentro il vano
  '    #endif',
  '  }',
  '  diffuseColor.rgb=vec3('+VANO.r.toFixed(5)+','+VANO.g.toFixed(5)+','+VANO.b.toFixed(5)+')*vaK; }'].join(String.fromCharCode(10));
var LUCI_VANO=THREE.ShaderChunk.lights_fragment_begin.split('RE_Direct( directLight, geometry, material, reflectedLight );').join('if( rmVano < 0.5 ) RE_Direct( directLight, geometry, material, reflectedLight );');
var TETTO0={value:0};      // giro 4c: il tetto di legno che nessuno ripara (uTetto, RM.rovina in js/monumenti.js); zero per chi non ce l'ha
function innesta(sh,u,colore){
  if(RM.telDef && colore) sh.vertexShader='invariant gl_Position;'+String.fromCharCode(10)+sh.vertexShader;      // 27 dicembre 2026: sui telefoni la profondità scritta prima (RM.primaProfondita) e il disegno a colori devono dare la stessa posizione fino all'ultima cifra
  if(RM.rumorePronto) sh.uniforms.tRum3=RUM3;
  if(PAT_FD3) sh.uniforms.tRum3P=RUM3;
  if(PIE_ON && colore){ sh.uniforms.tPietra=PIE_TEX; sh.uniforms.tRoccia=ROC_TEX; sh.uniforms.uMuri=u.uMuri||MURI_NO; }
  sh.uniforms.uTardoR=RM.tardoU||{value:0}; sh.uniforms.uMoleR=u.uMole||{value:1};      // la luce degli anni tardi (js/base.js, RM.tardo): si veda MOLE
  sh.uniforms.uSapQ=RM.sapere.q; sh.uniforms.uSapCol=u.uSapCol; sh.uniforms.uVesteR=RM.vesteU||{value:0}; sh.uniforms.tMacchieR={value:RM.VESTE?RM.trameVeste().macchie:null};      // veste del PC: l'erba fra le lastre prende il verde dell'erba del suolo
  sh.uniforms.uRovina=u.uRovina; sh.uniforms.uTetto=u.uTetto||TETTO0; sh.uniforms.uCant=u.uCant; sh.uniforms.uSpoglio=u.uSpoglio; sh.uniforms.uPiombo=u.uPiombo; sh.uniforms.uAlt=u.uAlt; sh.uniforms.uCrepe=u.uCrepe; sh.uniforms.uSud=u.uSud; sh.uniforms.uSudDir=u.uSudDir; sh.uniforms.uSudR=u.uSudR;
  sh.uniforms.uVerde=u.uVerde; sh.uniforms.uIntonaco=u.uIntonaco; sh.uniforms.uDegQ=RM.degradoQ; sh.uniforms.uCoppi=u.uCoppi; sh.uniforms.uPulito=u.uPulito; sh.uniforms.uCrZona=u.uCrZona; sh.uniforms.uCrPeso=u.uCrPeso;
  lodUniformi(sh); lodVertice(sh);
  var SCEGLI=LOD_SCEGLI.replace('dpxL<uSogliaCol','dpxL<uSogliaCol*(1.0-step(0.02,uRovina+uSpoglio*0.15))');      // in rovina niente fascia: il portico è senza tetto e senza muri, e fra i monconi si vede il prato, non l'ombra; giro 4c bis: anche dove le colonne mancano perché spogliate (MANCA qui sotto: prima la fascia, da lontano, le rimetteva tutte in piedi, foro di Traiano nell'800)
  SCEGLI+=NL+MANCA;      // le colonne che mancano, e i rocchi a terra
  sh.uniforms.uPatina=u.uPatina; sh.uniforms.uPatTetto=u.uPatTetto||PAT_TETTO_NO; sh.uniforms.uPatQ=RM.degradoQ;      // la patina del tempo (si veda PATINA): RM.patinaMon in js/monumenti.js
  if(colore){ sh.uniforms.uFotoP=u.uFotoP||FOTO_P0; if(FOTO_MODO){ sh.uniforms.tFoto=RM.fotoArchi.tex; sh.uniforms.uFotoG=RM.fotoArchi.g; sh.uniforms.uFotoBox=u.uFotoBox; sh.uniforms.uFotoS=u.uFotoS; sh.uniforms.uFotoN=u.uFotoN; } }      // archi da vicino: si veda FOTO
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>'+NL+(RM.telDef?'#define PAV_LIEVE'+NL:(colore&&PIE_ON?'#define PAV_TRAMA'+NL:''))+DICHIARA3+NL+(PAT_FD3||PAT_FD)+(colore?NL+PIE_D+NL+'uniform sampler2D tRoccia; uniform float uMuri;'+NL+STRISCE+NL+(FOTO_MODO?FOTO_D:'uniform vec4 uFotoP;'):''));
  if(colore) sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',['#include <color_fragment>',SCEGLI,taglio(true),LOD_COLORE,FOTO_W,FOTO_C,/conci/.test(SPEGNI)?'':CONCI_R,TEGOLE_T,/patina/.test(SPEGNI)?'':patina({riduci:true,piede:true}),SOFFITTO,/degrado/.test(SPEGNI)?'':COLORA,/degrado/.test(SPEGNI)?'':DEGRADO,LEGNO,NUCLEO,ROTTO,/muri/.test(SPEGNI)?'':MURI_V,PIETRA_OMBRA,PIETRA_V,MOLE,VIVA,SAP_TINTA,VANO_T,INFISSI_T(true)].join(NL)).replace('#include <lights_fragment_begin>',LUCI_VANO).replace('#include <lights_fragment_end>','#include <lights_fragment_end>'+(/conci/.test(SPEGNI)?'':GRANITO_SOLE)+NL+'reflectedLight.directSpecular*=1.0-pvS;')
    .replace('#include <lights_physical_fragment>',TEGOLE_M+NL+PIE_R+NL+'#include <lights_physical_fragment>').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>'+NL+PIE_N);      // VANO_T e LUCI_VANO: i vani non prendono il sole (si veda VANO); TEGOLE_T e TEGOLE_M: tegole, coppi e bronzo
  else sh.fragmentShader=sh.fragmentShader.replace('#include <clipping_planes_fragment>',[SCEGLI,LOD_OMBRA,taglio(false),'#include <clipping_planes_fragment>'].join(NL));
}
RM.matRovina=function(alt){
  var u={uMuri:{value:0},uSapCol:{value:RM.sapere.COL.C.clone()},uRovina:{value:0},uTetto:{value:0},uCant:{value:1},uSpoglio:{value:0},uPiombo:{value:0},uAlt:{value:alt||1},uCrepe:{value:0},uSud:{value:0},uSudDir:{value:new THREE.Vector2(0,1)},uSudR:{value:new THREE.Vector2(1,1)},uVerde:{value:0},uIntonaco:{value:0},uCoppi:{value:1},uPulito:{value:0},uCrZona:{value:new THREE.Vector4(0,0,-2,-1)},uCrPeso:{value:new THREE.Vector4(1,1,0,1)},uMole:{value:1},uPatina:{value:0},uPatTetto:{value:-1},uFotoP:{value:new THREE.Vector4(0,1,.3333,0)},uFotoBox:{value:new THREE.Vector4(0,0,1,1)},uFotoS:{value:new THREE.Vector4()},uFotoN:{value:new THREE.Vector4()}};      // uFotoP e seguenti: archi da vicino (si veda FOTO)      // uCrZona (0,0,-2,-1): tutto nella parte che cade, con peso 1
  var m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,metalness:0,side:THREE.DoubleSide});
  m.onBeforeCompile=function(sh){ innesta(sh,u,true); };
  m.userData.u=u;
  m.userData.ombra=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});
  m.userData.ombra.onBeforeCompile=function(sh){ innesta(sh,u,false); };
  m.userData.rovina=m.onBeforeCompile; m.userData.ombra.userData.rovina=m.userData.ombra.onBeforeCompile; m.userData.ombra.userData.u=u;      // il segno per il disegno col materiale comune (RM.unoPerTutti, qui sotto, e js/base.js): chi cambia onBeforeCompile esce da lì
  return m;
};
/* Il materiale comune dei monumenti (28 novembre 2026, notte): ogni monumento ha il suo RM.matRovina con le sue uniformi, ma lo shader è lo stesso per tutti. js/base.js disegna
   i monumenti con questo (o con la sua ombra, per la mappa delle ombre), dopo averci copiato i valori del monumento: three non ricarica a ogni monumento tutte le uniformi
   del programma, solo quelle del monumento. */
RM.unoPerTutti=function(){ if(!RM.unoPerTutti.m) RM.unoPerTutti.m=RM.matRovina(1); return RM.unoPerTutti.m; };
/* PRIMA LA PROFONDITÀ (22 dicembre 2026, notte; misura: nel Foro a 160 m la scena costava 21 ms nel 300 e 33 nell'800, ma con la profondità già pronta 11 e 17: metà del lavoro della scheda
   grafica finiva su pietra poi coperta da altra pietra dello stesso monumento). Lo stesso shader dei monumenti fermato subito dopo i tagli (colonne che mancano, crolli, cantieri): scrive solo la
   profondità, appena più lontana del vero, così il disegno a colori passa solo dove si vede. Lo usa js/base.js per i monumenti grandi sullo schermo; l'immagine non cambia. */
RM.primaProfondita=function(){ if(RM.primaProfondita.m) return RM.primaProfondita.m;
  var m=RM.matRovina(1), u=m.userData.u, C='#include <color_fragment>'; m.colorWrite=false; m.polygonOffset=true; m.polygonOffsetFactor=1; m.polygonOffsetUnits=2;
  m.onBeforeCompile=function(sh){ innesta(sh,u,true); var F=sh.fragmentShader, T=taglio(true), i=F.indexOf(T); if(i<0) throw new Error('primaProfondita: taglio non trovato'); sh.fragmentShader=F.slice(0,i+T.length)+NL+'gl_FragColor=vec4(0.0); }'; };
  m.userData.rovina=null; return RM.primaProfondita.m=m; };
/* profili */
RM.ellisse=function(rx,rz,quanti,a0,a1){
  var o=[], da=(a1==null?Math.PI*2:a1-(a0||0)), pieni=a1==null?quanti:quanti+1;
  for(var i=0;i<pieni;i++){ var t=(a0||0)+da*i/quanti; o.push([rx*Math.cos(t),rz*Math.sin(t)]); }
  return o;
};
/* circo: due rettilinei, una curva a +x, testata piatta a -x */
RM.stadio=function(L,W,lato,curva){
  var o=[], i, t, R=W/2, x0=-L/2, x1=L/2-R;
  for(i=0;i<=lato;i++) o.push([x0+(x1-x0)*i/lato,R]);
  for(i=1;i<curva;i++){ t=Math.PI/2-Math.PI*i/curva; o.push([x1+R*Math.cos(t),R*Math.sin(t)]); }
  for(i=0;i<=lato;i++) o.push([x1+(x0-x1)*i/lato,-R]);
  return o;
};
})();
